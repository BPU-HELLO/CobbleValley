// 동물 호감도 (썬셋 밸리 방식). 표는 startup_scripts/animals.js
//  - 동물 자료 cvA: aff 점수(100 = 1칸), pet·fed·milk·spec 마지막으로 한 날, seen 마지막으로 불러와진 날, gift 반려동물 선물 줌
//  - bribe 뇌물, clock 기계 이식, bff 우정의 목걸이, cracker 동물 과자, shear·neck 마법 가위와 목걸이 선물을 마지막으로 한 날
//  - 멀리 있거나 서버가 꺼져서 못 본 날은 굶은 날로 세지 않아요 (seen 으로 그만큼 밀어요)
const AN_BUCKETS = ['minecraft:bucket', 'meadow:wooden_bucket']
const anDay = (level) => Math.floor(Number(level.getDayTime()) / 24000)
const anSay = (pl, t) => pl.setStatusMessage(t)
const anHearts = (d) => Math.max(0, Math.min(10, Math.floor(d.getInt('aff') / 100)))
const anSound = (t, id, pitch) => t.level.server.runCommandSilent(`execute in ${t.level.dimension} run playsound ${id} neutral @a ${t.x} ${t.y} ${t.z} 0.8 ${pitch}`)
const anFx = (t, id, n) => t.level.server.runCommandSilent(`execute in ${t.level.dimension} run particle ${id} ${t.x} ${t.y + 1.2} ${t.z} 0.4 0.4 0.4 0 ${n}`)
const anGive = (pl, id, n, lv) => { for (let left = n; left > 0;) { let s = Item.of(lv > 0 ? `${id}[quality_food:quality={level:${lv},type:"quality_food:${['iron', 'gold', 'diamond'][lv - 1]}"}]` : id), k = Math.min(left, s.getMaxStackSize()); s.setCount(k); pl.give(s); left -= k } }

// 자료를 꺼내고, 못 본 날만큼 날짜를 밀어요
function anData(t, day) {
  let p = t.persistentData, d = p.getCompound('cvA')
  if (!p.contains('cvA')) {
    d.putInt('aff', 0); d.putInt('seen', day)
    for (let k of ['pet', 'fed', 'spec']) d.putInt(k, day - 1)
    d.putInt('milk', day - 9)
    p.put('cvA', d)
  }
  let gap = day - d.getInt('seen')
  if (gap < 0) { for (let k of ['pet', 'fed', 'spec', 'milk']) d.putInt(k, Math.min(d.getInt(k), day - 1)) } // 시간을 되돌렸을 때
  else if (gap > 1) for (let k of ['pet', 'fed']) d.putInt(k, d.getInt(k) + gap - 1)
  if (gap) d.putInt('seen', day)
  return d
}
const anNear = (t) => t.level.getEntitiesWithin(t.boundingBox.inflate(1.1)).filter((e) => !!global.ANIMALS[String(e.type)]).length
function anState(t, d, day) {
  let a = global.ANIMALS[String(t.type)], s = { hungry: false, cramp: false, wet: false, cold: false, hot: false, mood: 256 }
  if (!a) return s
  let lv = t.level, pos = t.blockPosition(), sky = lv.canSeeSky(pos), bad = 0
  s.hungry = day - d.getInt('fed') > 1
  s.cramp = !d.getBoolean('clock') && anNear(t) > 5
  s.wet = lv.isRaining() && sky
  if (a.cold) {
    let n = 0
    if (!lv.getBiome(pos).value().coldEnoughToSnow(pos)) for (let p of BlockPos.betweenClosed(pos.offset(-4, -2, -4), pos.offset(4, 2, 4))) { if (/ice$|snow/.test(String(lv.getBlockState(p).getBlock().id))) n++ }
    else n = 5
    s.hot = n < 5; bad += 32 - 32 * Math.min(5, n) / 5
  } else s.cold = sky && !!SB_SEASON && String(SB_SEASON.getSeasonState(lv).getSeason().name()) == 'WINTER'
  bad += (day - d.getInt('pet') > 1 ? 96 : 0) + (day - d.getInt('fed') > 2 ? 128 : 0) + (s.cramp ? 96 : 0) + (s.wet ? 32 : 0) + (s.cold ? 32 : 0)
  s.mood = Math.max(0, Math.min(256, Math.round(256 - bad * (a.tier || 1)) + (d.getBoolean('clock') ? 64 : 0)))
  return s
}
const anMilk = (t) => { let a = global.ANIMALS[String(t.type)]; return a.warped && t.nbt.getInt('Variant') == 2 ? a.warped : a.milk }
function anQuality(h, mood) {
  let m = mood > 224 ? 3 : mood > 192 ? 2 : mood > 160 ? 1 : 0
  return Math.max(0, Math.min(m, h >= 10 ? 3 : Math.floor(h / 2 - 2)))
}
const anBig = (h, mood) => Math.random() < (mood + h * 10) / 256

function anQ(pl, h) { if (h >= 5) cvQ(pl, 'cv_a_h5'); if (h >= 10) cvQ(pl, 'cv_a_h10') }
function anPet(pl, t, d, s, day, name) {
  let h = anHearts(d), first = !d.contains('met'), up = (t.isBaby() ? 20 : 10) * (d.getBoolean('bribe') ? 2 : 1) * (global.skHas(pl, 'book_pat') ? 1.5 : 1)
  d.putInt('pet', day); d.putBoolean('met', true)
  if (s.hungry) up = -15; else if (s.cramp) up = -25
  d.putInt('aff', Math.max(0, Math.min(1075, d.getInt('aff') + up)))
  anFx(t, up > 0 ? 'heart' : 'angry_villager', up > 0 ? 3 : 2)
  global.skXp(pl, 'husbandry', Math.max(5, h * 10))
  let now = anHearts(d)
  cvQ(pl, 'cv_a_pet'); anQ(pl, now)
  if (up < 0) anSay(pl, Text.red([name, s.hungry ? ' 배가 고파서 기운이 없어요. 동물 사료를 주세요' : ' 너무 좁아서 힘들어해요']))
  else if (now > h) anSay(pl, Text.green([name, ` 더 친해졌어요! (${now}칸)`]))
  else if (first) anSay(pl, Text.of([name, ' 친해지기 시작했어요']))
  let want = Math.min(200, now * 4)
  if (t.getMaxHealth() < want) { t.getAttribute('minecraft:generic.max_health').setBaseValue(want); t.setHealth(want) }
  if (up < 0) return
  if (global.skHas(pl, 'ms_husbandry') && Math.random() < 0.01) { pl.give('kubejs:animal_cracker'); pl.tell(Text.of([name, ' 동물 과자를 물어 왔어요!']).gold()) }
  let gift = global.PETS[String(t.type)]
  if (gift && now >= 10 && !d.getBoolean('gift')) {
    d.putBoolean('gift', true); let g = gift[Math.floor(Math.random() * gift.length)]
    pl.give(g); pl.tell(Text.of([name, ' 선물을 줬어요: ', Item.of(g).hoverName]).gold()); anSound(t, 'minecraft:entity.player.levelup', 1.4)
  }
  if (now < 7 || (pl.persistentData.contains('cvGift') && pl.persistentData.getInt('cvGift') == day)) return
  let a = global.ANIMALS[String(t.type)], r = Math.random()
  for (let g of global.ANIMAL_GIFTS) {
    if (now < g[2] || !(g[3] == 'all' || (a && (g[3] == 'milk' || g[3] == 'bird' ? a[g[3]] : (a.gifts || []).some((x) => x[0] == g[3]))))) continue
    r -= g[1]
    if (r >= 0) continue
    pl.persistentData.putInt('cvGift', day); pl.give(g[0])
    pl.tell(Text.of([name, ' 포켓몬 아이템을 물어 왔어요: ', Item.of(g[0]).hoverName]).gold()); anSound(t, 'minecraft:entity.item.pickup', 1)
    break
  }
}
// 특산물: 하루에 한 번
const anMore = (pl) => (global.skHas(pl, 'book_ranch') && Math.random() < 0.2 ? 1 : 0) // 책 '목장의 하루'
function anSpecial(pl, t, d, s, day) {
  let h = anHearts(d), a = global.ANIMALS[String(t.type)]
  if (!a.gifts || t.isBaby() || s.hungry || day <= d.getInt('spec')) return
  d.putInt('spec', day)
  if (s.mood < 64 && Math.random() > s.mood / 64) return
  let got = false
  a.gifts.forEach((g) => {
    if (h < g[3] || Math.random() >= g[2]) return
    let id = Array.isArray(g[0]) ? g[0][Math.floor(Math.random() * g[0].length)] : g[0]
    if (id.indexOf('large_') > 0 && !anBig(h, s.mood)) return
    anGive(pl, id, g[1] * (d.getBoolean('cracker') ? 2 : 1) * (id == 'kubejs:truffle' && global.skHas(pl, 'triple') ? 3 : 1) + anMore(pl), g[4] ? anQuality(h, s.mood) : 0)
    got = true
    global.skXp(pl, 'husbandry', 30); anSound(t, 'minecraft:entity.item.pickup', 1.2)
  })
  if (got && global.skHas(pl, 'reap') && Math.random() < 0.05) { pl.give('quark:diamond_heart'); anSay(pl, Text.gold('다이아몬드 심장을 얻었어요!')) }
}
// 우정의 목걸이: 10칸이면 하루 한 번 10%로 귀한 선물 (목걸이를 쓸 수 있는 사람이 쓰다듬을 때)
function anNeck(pl, t, d, day, name) {
  if (!d.getBoolean('bff') || day <= d.getInt('neck') || anHearts(d) < 10 || !global.skHas(pl, 'bff')) return
  d.putInt('neck', day)
  if (Math.random() >= 0.1) return
  let sum = 0
  global.NECK_GIFTS.forEach((g) => { sum += g[1] })
  let r = Math.random() * sum, got = global.NECK_GIFTS.find((g) => (r -= g[1]) < 0)[0]
  pl.give(got); pl.tell(Text.of([name, ' 소중한 선물을 줬어요: ', Item.of(got).hoverName]).lightPurple()); anSound(t, 'minecraft:entity.player.levelup', 1.4)
}
// 마법 가위: 해치지 않고 그 동물의 전리품을 한 번 뽑아요
const AN_LP = Java.loadClass('net.minecraft.world.level.storage.loot.LootParams$Builder'), AN_LC = Java.loadClass('net.minecraft.world.level.storage.loot.parameters.LootContextParams'), AN_LS = Java.loadClass('net.minecraft.world.level.storage.loot.parameters.LootContextParamSets')
function anShear(pl, t, d, s, day) {
  d.putInt('shear', day); d.putInt('aff', Math.max(0, d.getInt('aff') - 7))
  let lp = new AN_LP(t.level).withParameter(AN_LC.THIS_ENTITY, t).withParameter(AN_LC.ORIGIN, t.position()).withParameter(AN_LC.DAMAGE_SOURCE, t.level.damageSources().generic()).create(AN_LS.ENTITY)
  let lv = anQuality(anHearts(d), s.mood), n = 0
  t.level.server.reloadableRegistries().getLootTable(t.getLootTable()).getRandomItems(lp).forEach((x) => { if (!x.empty) { n += x.count; anGive(pl, String(x.id), x.count * (global.skHas(pl, 'mana') ? 2 : 1), lv) } })
  anSound(t, 'minecraft:entity.sheep.shear', 1); anFx(t, 'glow', 8)
  return n
}
// 우유통으로 짠 만큼 주기
function anDoMilk(pl, t, d, s, day) {
  let h = anHearts(d), m = anMilk(t)
  d.putInt('milk', day)
  anGive(pl, h > 5 && anBig(h, s.mood) ? m[1] : m[0], (global.skHas(pl, 'shepherd') ? 2 : 1) * (d.getBoolean('cracker') ? 2 : 1) + anMore(pl), anQuality(h, s.mood))
}
// 동물에게 쓰는 물건. 썼으면 true (안내만 해도 true 라서 다른 일은 안 일어나요)
function anItem(pl, t, d, s, day, it, name) {
  let id = String(it.id), h = anHearts(d), no = (m) => { anSay(pl, Text.red([name, ' ' + m])); return true }
  let yes = (m, eat) => { if (eat && !pl.isCreative()) it.shrink(1); anSay(pl, Text.gold([name, ' ' + m])); anFx(t, 'heart', 6); anSound(t, 'minecraft:entity.player.levelup', 1.6); return true }
  let love = () => d.putInt('aff', Math.min(1075, d.getInt('aff') + 100))
  if (id == 'kubejs:magic_shears') {
    if (t.isBaby()) return no('아직 어려요')
    if (h < 5) return no('아직 덜 친해요. 호감도 5칸부터 쓸 수 있어요')
    if (day <= d.getInt('shear')) return no('오늘은 이미 했어요')
    if (!anShear(pl, t, d, s, day)) anSay(pl, Text.of([name, ' 오늘은 나온 것이 없어요']))
    return true
  }
  if (id == 'kubejs:animal_cracker') {
    if (d.getBoolean('cracker')) return no('동물 과자를 이미 먹었어요')
    d.putBoolean('cracker', true); return yes('이제 우유와 특산물이 두 배예요!', true)
  }
  if (id == 'kubejs:friendship_necklace') {
    if (!global.skHas(pl, 'bff')) return no('목축 스킬 "영원한 친구"가 있어야 걸어 줄 수 있어요')
    if (d.getBoolean('bff')) return no('이미 목걸이를 하고 있어요')
    if (h < 10) return no('호감도 10칸이 되면 걸어 줄 수 있어요')
    if (d.getBoolean('clock')) { d.putBoolean('clock', false); pl.give('create:precision_mechanism') }
    d.putBoolean('bff', true); return yes('우정의 목걸이를 걸었어요', true)
  }
  if (id == 'minecraft:name_tag' && it.get('minecraft:custom_name') && global.skHas(pl, 'book_name') && !d.getBoolean('named')) { // 이름은 원래대로 붙게 false
    d.putBoolean('named', true); love(); anSay(pl, Text.gold([name, ' 이름이 마음에 드나 봐요! 호감도가 1칸 올랐어요'])); anFx(t, 'heart', 6)
    return false
  }
  if (id == 'numismatics:crown' && global.skHas(pl, 'bribery') && !d.getBoolean('bribe')) { d.putBoolean('bribe', true); love(); return yes('기분이 좋아졌어요. 이제 두 배로 빨리 친해져요', true) }
  if (id == 'create:precision_mechanism' && global.skHas(pl, 'clockwork') && !d.getBoolean('clock')) {
    if (d.getBoolean('bff')) { d.putBoolean('bff', false); pl.give('kubejs:friendship_necklace') }
    d.putBoolean('clock', true); return yes('이제 좁은 곳에서도 힘들어하지 않아요', true)
  }
  if (id == 'quark:diamond_heart' && global.skHas(pl, 'transplant')) {
    if (d.getInt('aff') >= 1000) return no('이미 가장 친해요')
    love(); return yes('더 친해졌어요!', true)
  }
  if (it.hasTag('c:tools/knife') && global.skHas(pl, 'biomancer')) {
    if (h < 5) return no('아직 덜 친해요. 호감도 5칸부터 돼요')
    d.putInt('aff', d.getInt('aff') - 100); pl.give('quark:diamond_heart'); anFx(t, 'angry_villager', 4); anSound(t, 'minecraft:entity.sheep.shear', 1)
    anSay(pl, Text.of([name, ' 다이아몬드 심장을 줬어요 (호감도 1칸 줄어듦)'])); return true
  }
  return false
}
const anCanMilk = (t, d, s, day) => (t.isBaby() ? '아직 어려서 젖을 짤 수 없어요' : s.hungry ? '배가 고파서 젖이 안 나와요' : day < d.getInt('milk') + anMilk(t)[2] ? '오늘은 다 짰어요' : '')

ItemEvents.entityInteracted((event) => {
  let t = event.target, pl = event.player, type = String(t.type), a = global.ANIMALS[type]
  if ((!a && !global.PETS[type]) || !t.isAlive()) return
  let it = event.item, id = String(it.id), bucket = !!a && !!a.milk && AN_BUCKETS.indexOf(id) >= 0
  if (String(event.hand) != 'MAIN_HAND') { if (bucket) event.cancel(); return } // 왼손 양동이로 한 번 더 짜지 못하게
  let day = anDay(t.level), d = anData(t, day), s = anState(t, d, day), name = Text.of([t.name.copy(), Text.of(':')])
  let fake = pl.isFake(), pail = id == 'kubejs:milk_pail' && !!a && !!a.milk
  if (!fake) {
    if (a) anQ(pl, anHearts(d))
    if (id == 'kubejs:animal_feed' && a) { // 먹이를 먼저 줘야 굶은 날의 벌점이 없어요
      if (day > d.getInt('fed')) {
        d.putInt('fed', day); d.putInt('aff', Math.min(1075, d.getInt('aff') + 10)); t.heal(4)
        if (!pl.isCreative()) it.shrink(1)
        global.skXp(pl, 'husbandry', 10); anSound(t, 'minecraft:entity.generic.eat', 1); anFx(t, 'happy_villager', 6)
        if (day > d.getInt('pet')) anPet(pl, t, d, anState(t, d, day), day, name); else anSay(pl, Text.green([name, ' 맛있게 먹었어요']))
      } else anSay(pl, Text.of([name, ' 오늘은 이미 먹었어요']))
      event.cancel(); return
    }
    if (day > d.getInt('pet')) { anPet(pl, t, d, s, day, name); s = anState(t, d, day) }
    if (a) {
      anSpecial(pl, t, d, s, day); anNeck(pl, t, d, day, name)
      if (anItem(pl, t, d, s, day, it, name)) { event.cancel(); return }
    }
  }
  if (!pail && !bucket) return
  let no = anCanMilk(t, d, s, day), h = anHearts(d), m = anMilk(t), two = d.getBoolean('cracker') ? 2 : 1
  if (no) {
    if (!fake) { anSay(pl, Text.red([name, ' ' + no])); pl.inventoryMenu.sendAllDataToRemote() } // 화면에만 채워진 양동이 되돌리기
    event.cancel(); return
  }
  let done = () => { d.putInt('milk', day); if (!fake) { d.putInt('aff', Math.min(1075, d.getInt('aff') + 5)); global.skXp(pl, 'husbandry', 15) } }
  if (pail) {
    anDoMilk(pl, t, d, s, day); done(); cvQ(pl, 'cv_a_milk')
    anSound(t, 'minecraft:entity.cow.milk', 1); event.cancel(); return
  }
  let had = pl.inventory.countItem(id)
  pl.server.scheduleInTicks(1, () => { // 양동이가 정말 찼을 때만 (다른 모드의 젖 짜기도 포함)
    if (!pl.isCreative() && pl.inventory.countItem(id) >= had) return
    done()
    if (!fake && anMore(pl)) anGive(pl, m[0], 1, anQuality(h, s.mood))
    if (!fake && h > 5 && anBig(h, s.mood)) anGive(pl, m[1], two, anQuality(h, s.mood)) // 친하면 큰 우유를 덤으로
  })
})

// 바라보는 동물의 자료를 화면(Jade)에 보내 줘요
NetworkEvents.dataReceived('cv_animal', (event) => {
  let pl = event.player, t = pl.level.getEntity(event.data.getInt('id'))
  if (!t || !t.isAlive() || pl.distanceToSqr(t) > 400) return
  let type = String(t.type), a = global.ANIMALS[type]
  if (!a && !global.PETS[type]) return
  let day = anDay(t.level), d = anData(t, day), s = anState(t, d, day)
  pl.sendData('cv_animal', { id: t.getId(), aff: d.getInt('aff'), mood: s.mood, hungry: s.hungry, cramp: s.cramp, wet: s.wet, cold: s.cold, hot: s.hot, pet: d.getInt('pet') >= day, fed: d.getInt('fed') >= day, farm: !!a, marks: [['cracker', '동물 과자'], ['bff', '우정의 목걸이'], ['clock', '기계 이식'], ['bribe', '뇌물']].filter((x) => d.getBoolean(x[0])).map((x) => x[1]).join(', '), milk: a && a.milk ? (anCanMilk(t, d, s, day) ? 2 : 1) : 0 })
})

// 10초마다: 불러와진 동물의 날짜를 세고, 아침에는 목장 손님
ServerEvents.tick((event) => {
  if (event.server.tickCount % 200 != 100) return
  event.server.getAllLevels().forEach((level) => {
    let day = anDay(level), good = []
    level.getAllEntities().forEach((e) => {
      if (!e || !e.persistentData.contains('cvA')) return
      let d = anData(e, day)
      if (d.getInt('aff') >= global.RANCH_GUEST.hearts * 100 && global.ANIMALS[String(e.type)]) good.push(e)
    })
    if (good.length < global.RANCH_GUEST.need || Number(level.getDayTime()) % 24000 >= 6000) return
    level.getPlayers().forEach((pl) => {
      if (pl.isFake() || pl.isSpectator() || (pl.persistentData.contains('cvRanch') && pl.persistentData.getInt('cvRanch') == day)) return
      let near = good.filter((e) => e.distanceToSqr(pl) < 2304)
      if (near.length < global.RANCH_GUEST.need) return
      pl.persistentData.putInt('cvRanch', day)
      if (Math.random() >= global.RANCH_GUEST.chance) return
      let e = near[Math.floor(Math.random() * near.length)]
      global.cvGuest(level, pl, global.GUESTS.ranch, [e.x, e.y + 0.1, e.z], '목장에')
    })
  })
})

ServerEvents.recipes((event) => {
  for (let f of [['minecraft:wheat', 8], ['farm_and_charm:oat', 6], ['farm_and_charm:barley', 2]]) event.shapeless(Item.of('kubejs:animal_feed', f[1]), [f[0]]).id('kubejs:animal/feed_' + f[0].split(':')[1])
  event.shapeless(Item.of('kubejs:animal_feed', 8), ['2x farm_and_charm:corn']).id('kubejs:animal/feed_corn') // 1개는 씨앗 제작법이라 2개
  for (let k of ['', 'goat_', 'sheep_', 'buffalo_', 'amethyst_', 'warped_']) {
    event.shapeless(Item.of(`kubejs:${k}milk`, 4), [`kubejs:large_${k}milk`]).id(`kubejs:animal/${k}milk`)
    event.shapeless('minecraft:milk_bucket', ['minecraft:bucket', `kubejs:${k}milk`]).id(`kubejs:animal/${k}milk_bucket`)
  }
})
