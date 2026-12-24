// 물고기 연못 (썬셋 밸리 방식): 물고기 1마리 → 아침마다 1마리씩 → 3·5·7마리에서 부탁 → 10마리
//  - 자료(be.data): fish 물고기, pop 마리 수, max 최대, own 사람이 넣은 수, quest 부탁 번호, roe 어란 있음, last 마지막으로 센 날, biscuit 바다 비스킷
//  - 부수면 자료가 아이템에 그대로 남아요 (data/kubejs/loot_table/blocks/fish_pond.json)
const FP_ID = 'kubejs:fish_pond'
const FP_BACK = { north: [0, 1], south: [0, -1], west: [1, 0], east: [-1, 0] }
const FP_KEYS = ['fish', 'pop', 'max', 'own', 'quest', 'roe', 'last', 'biscuit']
const FP_CD = Java.loadClass('net.minecraft.core.component.DataComponents').CUSTOM_DATA
const fpDay = (level) => Math.floor(Number(level.getDayTime()) / 24000)
const fpRnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1))
const fpSay = (pl, t) => pl.setStatusMessage(t)
const fpSound = (b, id, pitch) => b.level.server.runCommandSilent(`execute in ${b.level.dimension} run playsound ${id} block @a ${b.x} ${b.y} ${b.z} 0.7 ${pitch}`)
const fpFish = (d) => (d.contains('fish') ? String(d.getString('fish')) : '')
const fpQuest = (d) => (d.contains('quest') ? global.POND[fpFish(d)].q[String(d.getInt('max'))][d.getInt('quest')] : null)
const fpNeed = (pl, q) => (global.skHas(pl, 'book_pond') ? Math.max(1, Math.round(q[1] / 2)) : q[1])
function fpSave(block, be) {
  let d = be.data, f = fpFish(d), p = { facing: String(block.properties.get('facing')) }
  p.mature = String(d.getBoolean('roe')); p.quest = String(d.contains('quest')); p.lava = String(f != '' && !!global.POND[f].lava)
  let same = true
  for (let k of ['mature', 'quest', 'lava']) if (String(block.properties.get(k)) != p[k]) same = false
  if (!same) block.set(FP_ID, p)
  be.save(); be.sync()
}
// 뒤쪽 3x4칸 물(용암). 문제가 있으면 이유를 돌려줘요
function fpWater(block, lava) {
  let b = FP_BACK[String(block.properties.get('facing'))], n = 0, sx = b[1] ? 1 : 0, sz = b[0] ? 1 : 0
  if (String(block.offset(sx, 0, sz).id) == FP_ID || String(block.offset(-sx, 0, -sz).id) == FP_ID) return '연못끼리는 바로 옆에 붙일 수 없어요'
  for (let i = 1; i <= 4; i++) for (let j = -1; j <= 1; j++) {
    let w = block.offset(b[0] * i + sx * j, 0, b[1] * i + sz * j), id = String(w.id)
    if (lava ? id == 'minecraft:lava' : id == 'minecraft:water' || id == 'minecraft:ice' || String(w.properties.get('waterlogged')) == 'true') n++
  }
  return n == 12 ? '' : `연못 뒤에 ${lava ? '용암' : '물'} 3×4칸이 필요해요 (지금 ${n}칸)`
}
// 아침에 한 번. 어란을 꺼내지 않으면 거기서 멈춰요
function fpMorning(d) {
  if (d.getBoolean('roe')) return false
  let pop = d.getInt('pop'), max = d.getInt('max')
  if (pop < 1) return false
  if (pop > 1) d.putBoolean('roe', true)
  if (pop < max) d.putInt('pop', pop + 1)
  else {
    if (max < 10 && !d.contains('quest') && Math.random() < 0.75) d.putInt('quest', fpRnd(0, global.POND[fpFish(d)].q[String(max)].length - 1))
    if (d.getInt('own') > 0) d.putInt('own', d.getInt('own') - 1)
  }
  return true
}

// ---------- 포켓몬 손님 (연못 말고도 써요) ----------
// 부르는 함수 global.cvGuest 는 startup_scripts/pond.js 에 있어요
// 해가 지면 손님이 돌아가요 (배틀 중이면 끝난 뒤)
ServerEvents.tick((event) => {
  if (event.server.tickCount % 200) return
  event.server.getAllLevels().forEach((level) => {
    let t = Number(level.getDayTime()), night = t % 24000 >= 12500, day = Math.floor(t / 24000)
    if (!night && String(level.dimension) != 'kubejs:skull_cavern') return
    let out = []
    level.getAllEntities().forEach((e) => { if (e && e.getTags().contains('cv_guest') && (e.persistentData.contains('cvDay') ? e.persistentData.getInt('cvDay') != day : night) && !e.isBattling() && !e.getPokemon().getOwnerUUID()) out.push(e) })
    out.forEach((e) => e.discard())
  })
})
function fpVisit(block, d) {
  if (d.getInt('pop') < 10 || Math.random() >= global.POND_SET.guest) return
  let near = block.level.getNearestPlayer(block.x + 0.5, block.y + 0.5, block.z + 0.5, 64, false)
  if (!near || near.isFake()) return
  let lava = !!global.POND[fpFish(d)].lava, b = FP_BACK[String(block.properties.get('facing'))], s = lava ? -1.5 : 2.5 // 용암 손님은 연못 앞에
  global.cvGuest(block.level, near, lava ? global.GUESTS.lava : global.GUESTS.water, [block.x + 0.5 + b[0] * s, block.y + (lava ? 0.1 : 0), block.z + 0.5 + b[1] * s], '물고기 연못에')
}

BlockEvents.blockEntityTick(FP_ID, (event) => {
  let block = event.level.getBlock(event.block.pos), be = block.entity // event.block 은 놓은 순간의 상태로 굳어 있어서 새로 읽어요
  if (!be || !be.data.contains('fish')) return
  let d = be.data, day = fpDay(block.level), last = d.getInt('last')
  let bad = fpWater(block, !!global.POND[fpFish(d)].lava), n = Math.min(12, day - last)
  if (day == last && bad == String(d.getString('bad'))) return
  d.putInt('last', day)
  if (!bad) {
    for (let i = 0; i < n; i++) if (!fpMorning(d)) break
    if (n > 0 && Number(block.level.getDayTime()) % 24000 < 6000) fpVisit(block, d)
  }
  if (bad) d.putString('bad', bad); else d.remove('bad')
  fpSave(block, be)
})

BlockEvents.placed(FP_ID, (event) => {
  let pl = event.player, block = event.block, be = block.entity
  if (!be || !pl) return
  for (let st of [pl.mainHandItem, pl.offHandItem]) {
    let c = st.id == FP_ID ? st.get(FP_CD) : null
    if (!c || !c.copyTag().contains('pond')) continue
    let t = c.copyTag().getCompound('pond')
    FP_KEYS.forEach((k) => { if (t.contains(k)) be.data.put(k, t.get(k)) })
    if (fpFish(be.data) && !global.POND[fpFish(be.data)]) be.data.remove('fish')
    fpSave(block, be); break
  }
  let bad = fpWater(block, false)
  if (bad && fpWater(block, true)) fpSay(pl, Text.of(bad))
})

function fpGive(pl, id, n) { for (let left = n; left > 0;) { let s = Item.of(id), k = Math.min(left, s.getMaxStackSize()); pl.give(Item.of(id, k)); left -= k } }
function fpHarvest(block, be, pl) {
  let d = be.data, f = global.POND[fpFish(d)], pop = d.getInt('pop')
  let more = (global.skHas(pl, 'caviar') ? 2 : 0) + (global.skHas(pl, 'overfish') ? 3 : 0)
  let n = Math.max(1, fpRnd(Math.floor(pop / 4), Math.floor(pop / 2) + more))
  fpGive(pl, f.roe, n); cvQ(pl, 'cv_p_roe')
  let up = (d.getBoolean('biscuit') ? 2 : 1) * (global.skHas(pl, 'scum') ? 2 : 1)
  f.r.forEach((r) => { if (pop >= r[2] && Math.random() < r[3] * up) fpGive(pl, r[0], pop >= 10 ? r[1] : Math.max(1, Math.floor(r[1] * (pop - r[2]) / (10 - r[2])))) })
  let roll = Math.random(), got = null
  for (let p of f.lava ? global.POND_ITEMS.lava : global.POND_ITEMS.water) { if (pop < p[1]) continue; roll -= p[2]; if (roll < 0) { got = p[0]; break } }
  if (got) { pl.give(got); fpSay(pl, Text.of([Text.gold('연못에서 포켓몬 아이템이 나왔어요: '), Item.of(got).hoverName])) }
  d.remove('roe')
  fpSave(block, be)
  global.skXp(pl, 'fishing', n * 20)
  fpSound(block, 'minecraft:entity.fishing_bobber.splash', 1.2)
}
function fpStatus(block, d, pl) {
  let f = fpFish(d)
  if (!f) { fpSay(pl, Text.of('물고기를 들고 우클릭하면 넣을 수 있어요')); return }
  let bad = fpWater(block, !!global.POND[f].lava), q = fpQuest(d)
  if (bad) fpSay(pl, Text.red(bad))
  else if (d.getInt('pop') < 1) fpSay(pl, Text.of('비었어요. 같은 물고기를 넣거나, 낚싯대로 우클릭하면 물고기를 바꿀 수 있어요'))
  else if (q) fpSay(pl, Text.of([Text.gold('물고기의 부탁: '), Item.of(q[0]).hoverName, Text.of(` ${fpNeed(pl, q)}개`)]))
  else fpSay(pl, Text.of([Item.of(f).hoverName, Text.of(` ${d.getInt('pop')} / ${d.getInt('max')}마리`)]))
}
// 한 마리 꺼내기 (연못 바구니도 써요)
function fpTake(block, be, pl) {
  let d = be.data, f = fpFish(d), pop = d.getInt('pop')
  let own = d.getInt('own'), wild = pop - own > 0, n = wild && global.skHas(pl, 'mitosis') ? 2 : 1, lv = wild && global.skHas(pl, 'book_bull') ? Math.min(3, Math.floor((pop - 3) / 2)) : 0
  d.putInt('pop', pop - 1)
  if (!wild) d.putInt('own', Math.max(0, own - 1))
  pl.give(Item.of(lv > 0 ? `${f}[quality_food:quality={level:${lv},type:"quality_food:${['iron', 'gold', 'diamond'][lv - 1]}"}]` : f, n))
  fpSave(block, be); fpSound(block, 'minecraft:entity.fishing_bobber.retrieve', 1)
}
BlockEvents.rightClicked(FP_ID, (event) => {
  if (String(event.hand) != 'MAIN_HAND') return
  let pl = event.player, block = event.block, be = block.entity, it = event.item
  if (!be || pl.isFake() || (pl.isShiftKeyDown() && !it.empty)) return
  let d = be.data, f = fpFish(d), id = String(it.id), pay = (n) => { if (!pl.isCreative()) it.shrink(n) }
  if (!f) {
    let p = global.POND[id]
    if (!p) { fpStatus(block, d, pl); event.cancel(); return }
    d.putString('fish', id); d.putInt('pop', 1); d.putInt('max', 3); d.putInt('own', 1); d.putInt('last', fpDay(block.level))
    let bad = fpWater(block, !!p.lava)
    if (bad) d.putString('bad', bad); else d.remove('bad')
    fpSay(pl, bad ? Text.red(bad) : Text.of([it.hoverName.copy(), Text.of('이(가) 살기 시작했어요. 아침마다 1마리씩 늘어요')]))
    pay(1); fpSave(block, be); fpSound(block, 'minecraft:entity.fish.swim', 1); cvQ(pl, 'cv_p_fish')
    event.cancel(); return
  }
  let pop = d.getInt('pop')
  if (pop >= 10) cvQ(pl, 'cv_p_full')
  if (pl.isShiftKeyDown()) { // 한 마리 꺼내기
    if (pop > 0) fpTake(block, be, pl)
    if (pop <= 1) fpStatus(block, d, pl)
  } else if (id == 'kubejs:sea_biscuit' && !d.getBoolean('biscuit')) {
    pay(1); d.putBoolean('biscuit', true); fpSave(block, be); fpSay(pl, Text.gold('이제 덤이 두 배로 자주 나와요')); fpSound(block, 'minecraft:entity.generic.eat', 1)
  } else if (d.getBoolean('roe')) fpHarvest(block, be, pl)
  else if (pop < 1 && it.hasTag('c:tools/fishing_rod')) {
    for (let k of FP_KEYS) if (k != 'biscuit') d.remove(k)
    d.remove('bad'); fpSave(block, be); fpSay(pl, Text.of('연못을 비웠어요. 다른 물고기를 넣을 수 있어요'))
  } else if (fpQuest(d) && fpQuest(d)[0] == id) {
    let need = fpNeed(pl, fpQuest(d)), inv = pl.inventory, have = 0
    for (let i = 0; i < inv.getContainerSize(); i++) if (String(inv.getItem(i).id) == id) have += inv.getItem(i).count
    if (have < need && !pl.isCreative()) fpSay(pl, Text.red(`${need - have}개가 더 필요해요`))
    else {
      if (!pl.isCreative()) for (let i = 0, left = need; i < inv.getContainerSize() && left > 0; i++) { let s = inv.getItem(i); if (String(s.id) == id) { let k = Math.min(left, s.count); s.shrink(k); left -= k } }
      let max = d.getInt('max') == 7 ? 10 : d.getInt('max') + 2
      d.putInt('max', max); d.remove('quest'); fpSave(block, be); cvQ(pl, 'cv_p_quest')
      fpSay(pl, Text.green(`고마워요! 이제 ${max}마리까지 살 수 있어요`)); global.skXp(pl, 'fishing', 200); if (Math.random() < global.CRACKER.pond) { pl.give('kubejs:animal_cracker'); pl.tell(Text.gold('물고기가 동물 과자를 물어다 줬어요!')) }; fpSound(block, 'minecraft:entity.player.levelup', 1.4)
    }
  } else if (fpQuest(d) && id == 'minecraft:spyglass') { // 부탁이 어려우면 하루 한 번 바꾸기
    let l = global.POND[f].q[String(d.getInt('max'))], day = fpDay(block.level)
    if (l.length < 2) fpSay(pl, Text.of('물고기가 이것만 갖고 싶어 해요'))
    else if (d.contains('swap') && d.getInt('swap') == day) fpSay(pl, Text.of('부탁은 하루에 한 번만 바꿀 수 있어요'))
    else { d.putInt('swap', day); d.putInt('quest', (d.getInt('quest') + 1) % l.length); fpSave(block, be); fpStatus(block, d, pl) }
  } else if (id == f && pop < d.getInt('max')) {
    pay(1); d.putInt('pop', pop + 1); d.putInt('own', d.getInt('own') + 1); fpSave(block, be); fpSound(block, 'minecraft:entity.fish.swim', 1); fpStatus(block, d, pl)
  } else fpStatus(block, d, pl)
  event.cancel()
})
ServerEvents.recipes((event) => {
  event.shaped(FP_ID, [' j ', 'PwP', 'rNr'], { j: 'minecraft:lily_pad', P: 'crabbersdelight:pearl', w: 'meadow:wooden_bucket', r: 'kubejs:oak_resin', N: 'aquaculture:neptunium_ingot' }).id('kubejs:machine/fish_pond')
  event.shapeless('kubejs:sea_biscuit', ['minecraft:heart_of_the_sea', 'minecraft:cookie', 'crabbersdelight:pearl']).id('kubejs:machine/sea_biscuit')
})
