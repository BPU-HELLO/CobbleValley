// 스킬 트리: 농사·채광·이동 경험치, 광산 스킬, 후회의 수정
// (낚시·번식·몬스터 처치 경험치는 data/kubejs/puffish_skills, 포켓몬은 startup_scripts/skills.js)
ServerEvents.tags('entity_type', (event) => {
  let reg = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries').ENTITY_TYPE
  reg.keySet().forEach((id) => { if (String(reg.get(id).getCategory().name()) == 'MONSTER') event.add('kubejs:monsters', String(id)) })
})

// 도면으로 집을 지을 때도 '캤다'는 신호가 와요. 그 자리에 정말 그 블록이 있을 때만 세요
function skReal(event) { let b = event.block; return String(event.level.getBlock(b.x, b.y, b.z).id) == String(b.id) }
// ---------- 농사 ----------
// 우클릭 수확은 startup_scripts/skills.js (Quark보다 먼저 봐야 해서)
BlockEvents.broken((event) => {
  if (!skReal(event)) return
  let b = event.block, id = String(b.id), pl = event.player
  if (id == 'minecraft:melon' || id == 'minecraft:pumpkin') {
    // 줄기에 붙어 있는 것만 (놓고 부수기 방지)
    for (let d of ['north', 'south', 'east', 'west']) if (String(b[d].id).startsWith('minecraft:attached_')) { global.skHarvest(pl, event.level, b.pos, b.blockState); return }
    return
  }
  if (global.skRipe(b.blockState)) global.skHarvest(pl, event.level, b.pos, b.blockState)
})
// 책 '나무꾼의 하루' (통째로 쓰러뜨린 나무는 startup_scripts/skill_effects.js). shortcut: 놓았다 다시 캔 원목도 세요, 악용되면 놓은 자리를 기록하기
BlockEvents.broken((event) => {
  if (!skReal(event)) return
  let b = event.block, pl = event.player
  if (!pl.isCreative() && b.id != 'treechop:chopped_log' && b.hasTag('minecraft:logs') && global.skHas(pl, 'book_wood') && Math.random() < 0.15) b.popItem(String(b.id))
})
// 요리: 요리 모드 음식 중 배가 6 이상 차는 것
const SK_COOK = ['farmersdelight', 'farm_and_charm', 'candlelight', 'bakery', 'meadow', 'vinery', 'herbalbrews', 'veggiesdelight', 'crabbersdelight', 'beachparty', 'cobblemon']
ItemEvents.foodEaten((event) => {
  let st = event.item, f = st.get('minecraft:food')
  if (!f || f.nutrition() < 6 || SK_COOK.indexOf(String(st.id).split(':')[0]) < 0) return
  let pl = event.player
  global.skXp(pl, 'farming', 20)
  if (global.skHas(pl, 'gourmet')) pl.potionEffects.add('minecraft:strength', 600, 0, true, false)
  if (global.skHas(pl, 'hearty')) pl.heal(4)
})

// ---------- 채광 ----------
// 광석 이름으로 값을 정해요 (썬셋 벨리 값). 심층암은 약 1.3배
const SK_ORE = [['iridium', 200], ['silver', 80], ['lead', 60], ['quartz', 40], ['ancient_debris', 200], ['diamond', 16], ['emerald', 16], ['gold', 7], ['redstone', 7], ['zinc', 7], ['iron', 6], ['lapis', 6], ['coal', 5], ['copper', 5]]
function skOreXp(id) {
  if (id != 'minecraft:ancient_debris' && !/_ore$/.test(id)) return 0
  let hit = SK_ORE.find((o) => id.indexOf(o[0]) >= 0)
  return (hit ? hit[1] : 5) * (id.indexOf('deepslate') >= 0 ? 1.3 : 1)
}
function skSilk(st) { return String(st.getEnchantments()).indexOf('silk_touch') >= 0 }
const SK_MINERAL = ['minecraft:coal', 'minecraft:raw_iron', 'minecraft:raw_copper', 'minecraft:redstone', 'minecraft:lapis_lazuli']
const SK_GEM = ['minecraft:amethyst_shard', 'minecraft:amethyst_shard', 'minecraft:quartz', 'minecraft:quartz', 'minecraft:emerald', 'minecraft:diamond']
const SK_STONES = ['fire', 'water', 'thunder', 'leaf', 'moon', 'sun', 'shiny', 'dusk', 'dawn', 'ice']
const SK_BLOCK = Java.loadClass('net.minecraft.world.level.block.Block')
BlockEvents.broken((event) => {
  if (!skReal(event)) return
  let b = event.block, id = String(b.id), pl = event.player
  if (pl.isCreative()) return
  let rock = /^kubejs:.*_boulder$/.test(id)
  let xp = rock ? 4 : skOreXp(id)
  if (id == 'minecraft:deepslate' && global.skHas(pl, 'filthy') && Math.random() < 0.01 && !skSilk(pl.mainHandItem)) b.popItem(SK_GEM[Math.floor(Math.random() * SK_GEM.length)])
  if (!xp || skSilk(pl.mainHandItem)) return
  global.skXp(pl, 'mining', xp)
  if (!rock) {
    if (global.skHas(pl, 'excavate') && Math.random() < 0.03) b.popItem(`cobblemon:${SK_STONES[Math.floor(Math.random() * SK_STONES.length)]}_stone`)
    let has = (k) => global.skHas(pl, k)
    if (has('book_ore')) b.popItem('minecraft:redstone')
    if (has('mineral') && Math.random() < 0.1) b.popItem(SK_MINERAL[Math.floor(Math.random() * SK_MINERAL.length)])
    if (has('chain') && Math.random() < 0.05) b.popItem(Item.of('numismatics:bevel', 1 + Math.floor(Math.random() * 4)))
    if (has('star') && Math.random() < 0.01) b.popItem('numismatics:crown')
    if (has('goldrush') && (id == 'minecraft:gold_ore' || id == 'minecraft:deepslate_gold_ore')) b.popItem('minecraft:raw_gold_block')
    return
  }
  if (String(event.level.dimension) != 'kubejs:skull_cavern') return
  if (global.skHas(pl, 'prism') && Math.random() < 0.01) b.popItem('kubejs:raw_iridium')
  if (global.skHas(pl, 'ms_mining') && Math.random() < 0.01) b.popItem('kubejs:raw_iridium')
  if (pl.stages.has('cv_sk_rope') && Math.random() < 0.15) skShowRopes(event.level, b, pl)
  if (pl.stages.has('cv_sk_vein') && Math.random() < 0.1) skVein(event.level, b, pl)
})
function skShowRopes(level, b, pl) {
  let n = 0
  for (let dx = -8; dx <= 8; dx++) for (let dz = -8; dz <= 8; dz++) for (let dy = -8; dy <= 8; dy++) {
    if (String(level.getBlock(b.x + dx, b.y + dy, b.z + dz).id) != 'farmersdelight:rope') continue
    if (String(level.getBlock(b.x + dx, b.y + dy + 1, b.z + dz).id) == 'farmersdelight:rope') continue
    n++
    pl.server.runCommandSilent(`execute in kubejs:skull_cavern run particle minecraft:glow ${b.x + dx + 0.5} ${b.y + dy + 1.8} ${b.z + dz + 0.5} 0.4 0.4 0.4 0 40 force ${pl.username}`)
  }
  if (n) {
    pl.displayClientMessage(Text.aqua('근처에 밧줄이 있어요!'), true)
    pl.server.runCommandSilent(`playsound minecraft:block.amethyst_block.chime block ${pl.username} ${pl.x} ${pl.y} ${pl.z}`)
  }
  return n
}
// 그 층의 광석 하나를 표에서 골라 캔 것처럼 떨어뜨려요
function skVein(level, b, pl) {
  let table = global.MINE_ROCKS[global.MINE_BIOME[String(b.biomeId)] || 0].filter((r) => r[0].indexOf('_boulder') < 0)
  let sum = 0
  for (let r of table) sum += r[1]
  let roll = Math.random() * sum, pick = table[0][0]
  for (let r of table) { roll -= r[1]; if (roll < 0) { pick = r[0]; break } }
  SK_BLOCK.getDrops(Block.getBlock(pick).defaultBlockState(), level, b.pos, null, pl, pl.mainHandItem).forEach((d) => b.popItem(d))
  return pick
}

// ---------- 탐험: 이동 거리 (10초마다, 10칸에 1) ----------
PlayerEvents.tick((event) => {
  let pl = event.player
  if (pl.tickCount % 200 != 0) return
  let d = pl.persistentData, w = String(pl.level.dimension)
  if (d.getString('skW') == w) {
    let m = Math.hypot(pl.x - d.getDouble('skX'), pl.z - d.getDouble('skZ'))
    if (m >= 10 && m < 500) global.skXp(pl, 'adventuring', m / 10) // 500칸 넘으면 순간이동
  }
  d.putString('skW', w); d.putDouble('skX', pl.x); d.putDouble('skZ', pl.z)
})

// ---------- 10초마다: 물때, 닭장의 달인, 끈끈한 정 ----------
const SK_AREA = 12
PlayerEvents.tick((event) => {
  let pl = event.player
  if (pl.tickCount % 200 != 100) return
  let t = Number(pl.level.getDayTime()) % 24000
  let lure = pl.getAttribute('additional_attributes:fishing_lure')
  if (lure) {
    pl.removeAttribute('additional_attributes:fishing_lure', 'kubejs:sk_tide')
    if (global.skHas(pl, 'tide') && (t >= 22500 || t < 2000 || (t >= 11000 && t < 14000))) pl.modifyAttribute('additional_attributes:fishing_lure', 'kubejs:sk_tide', 2, 'add_value')
  }
  let coop = global.skHas(pl, 'coop'), bond = global.skHas(pl, 'bond')
  if (!coop && !bond) return
  pl.level.getEntitiesWithin(AABB.of(pl.x - SK_AREA, pl.y - 6, pl.z - SK_AREA, pl.x + SK_AREA, pl.y + 6, pl.z + SK_AREA)).forEach((m) => {
    if (coop && String(m.type) == 'minecraft:chicken' && !m.isBaby()) m.eggTime = Math.max(1, m.eggTime - 200)
    if (bond && m.getOwnerUUID && String(m.getOwnerUUID()) == String(pl.uuid) && m.isAlive() && m.getHealth() < m.getMaxHealth()) m.heal(1)
  })
})

// ---------- 후회의 수정 ----------
for (let c of Object.keys(global.SK_NAMES)) skRegret(c)
function skRegret(c) {
  ItemEvents.rightClicked(`kubejs:regret_${c}`, (event) => {
    let pl = event.player, cat = global.skCat(c)
    if (!cat || cat.getSpentPoints(pl) <= 0) { pl.displayClientMessage(Text.red(`아직 찍은 ${global.SK_NAMES[c]} 스킬이 없어요.`), true); return }
    let n = cat.getSpentPoints(pl)
    cat.resetSkills(pl)
    if (!pl.isCreative()) event.item.shrink(1)
    global.skNotify(pl, `${global.SK_NAMES[c]} 스킬 초기화`, `포인트 ${n}점을 돌려받았어요`)
  })
}
// 레벨 알림은 나무 액자로 하니까 모드의 채팅 알림은 꺼요
ServerEvents.loaded((event) => event.server.runCommandSilent('gamerule puffish_skills:announceNewPoints false'))
