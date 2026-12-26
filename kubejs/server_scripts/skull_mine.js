// 해골 광산 (썬셋 벨리 방식): 바위를 캐며 밑에 숨은 밧줄을 찾아 내려가요
//  - 들어가기: 자정 전까지. 밤 11시부터 느려지고, 새벽 2시부터 심장 소리, 아침 6시 직전에 집으로 보내요
//  - 캔 자리는 kubejs:mine_air 가 되고, 날이 바뀌면 바위·광석이 다시 생겨요
const SM_DIM = 'kubejs:skull_cavern'
const SM_TP = 'kubejs:skull_teleporter'
const SM_TOP = 484 // 도착하는 땅 높이
const SM_ROCKS = {}
for (let t of global.MINE_ROCKS) for (let r of t) SM_ROCKS[r[0]] = 1
// 겉에 깔린 것: 캐도 5초 뒤 돌아와요
const SM_SKIN = ['minecraft:snow_block', 'minecraft:packed_ice', 'minecraft:sand', 'minecraft:basalt', 'minecraft:magma_block', 'minecraft:end_stone', 'minecraft:moss_block']
const SM_AIR = ['minecraft:air', 'minecraft:cave_air', 'minecraft:void_air']

function smIn(level) { return String(level.dimension) == SM_DIM }
function smDay(level) { return Math.floor(Number(level.getDayTime()) / 24000) }
function smTime(level) { return Number(level.getDayTime()) % 24000 }

function smRegrow(level, block) {
  if (!smIn(level) || String(block.id) != 'kubejs:mine_air') return
  let p = block.properties
  if (Number(p.get('day')) == smDay(level) % 8) return
  let table = global.MINE_ROCKS[Number(p.get('rock'))]
  let sum = 0
  for (let r of table) sum += r[1]
  let roll = Math.random() * sum
  for (let r of table) {
    roll -= r[1]
    if (roll < 0) { block.set(r[0]); return }
  }
}
BlockEvents.randomTick('kubejs:mine_air', (event) => smRegrow(event.level, event.block))
// 바위가 없어진 뒤(5틱) 빈 자리면 mine_air 를 놓아요
function smLeaveAir(level, block) {
  let x = block.x, y = block.y, z = block.z
  let rock = global.MINE_BIOME[String(block.biomeId)] || 0
  level.server.scheduleInTicks(5, () => {
    let b = level.getBlock(x, y, z)
    if (SM_AIR.indexOf(String(b.id)) >= 0) b.set('kubejs:mine_air', { rock: String(rock), day: String(smDay(level) % 8) })
  })
}

BlockEvents.broken((event) => {
  if (!smIn(event.level)) return
  let b = event.block, id = String(b.id)
  if (id == SM_TP) { event.cancel(); return }
  if (SM_ROCKS[id]) {
    smLeaveAir(event.level, b)
    if (event.player && !event.player.isFake() && !event.player.isCreative()) global.cvMine(event.player, event.level, b.pos, global.MINE_BIOME[String(b.biomeId)] || 0)
  } else if (SM_SKIN.indexOf(id) >= 0) {
    let level = event.level, x = b.x, y = b.y, z = b.z
    level.server.scheduleInTicks(100, () => { let n = level.getBlock(x, y, z); if (SM_AIR.indexOf(String(n.id)) >= 0) n.set(id) })
  }
})
BlockEvents.placed((event) => {
  if (!smIn(event.level)) return
  let id = String(event.block.id)
  if (id != SM_TP && !SM_ROCKS[id] && SM_SKIN.indexOf(id) < 0) return
  if (event.player) event.player.displayClientMessage(Text.gray('신비한 힘이 설치를 막고 있어요...'), true)
  event.cancel()
})
LevelEvents.afterExplosion(SM_DIM, (event) => {
  event.affectedBlocks.forEach((b) => {
    let id = String(b.id)
    if (SM_ROCKS[id]) smLeaveAir(event.level, b)
    else if (id == SM_TP || SM_SKIN.indexOf(id) >= 0) event.removeAffectedBlock(b)
  })
})

// 도착할 자리: 바닥 5x5를 깔고 위를 비워요
function smLanding(mine, x, z) {
  if (String(mine.getBlock(x, SM_TOP, z).id) == SM_TP) return
  for (let dx = -2; dx <= 2; dx++) for (let dz = -2; dz <= 2; dz++) {
    mine.getBlock(x + dx, SM_TOP, z + dz).set('kubejs:skull_stone')
    for (let dy = 1; dy <= 6; dy++) mine.getBlock(x + dx, SM_TOP + dy, z + dz).set('minecraft:air')
  }
  mine.getBlock(x, SM_TOP, z).set(SM_TP)
}
function smHome(pl) {
  let d = pl.persistentData
  if (d.contains('smFrom')) pl.teleportTo(String(d.getString('smFrom')), d.getDouble('smX'), d.getDouble('smY'), d.getDouble('smZ'), 0, 0)
  else {
    let w = pl.server.overworld(), s = w.getSharedSpawnPos()
    pl.teleportTo('minecraft:overworld', s.x + 0.5, w.getHeight('MOTION_BLOCKING', s.x, s.z), s.z + 0.5, 0, 0)
  }
  d.remove('smDay')
}
// event.cancel() 은 그 자리에서 함수를 끝내므로 항상 맨 마지막에 불러요
BlockEvents.rightClicked(SM_TP, (event) => {
  if (String(event.hand) == 'MAIN_HAND') smUse(event.player, event.level, event.block)
  event.cancel()
})
function smUse(pl, level, b) {
  if (smIn(level)) { smHome(pl); cvQ(pl, 'cv_mine_home'); return }
  if (smTime(level) > 18000) { pl.displayClientMessage(Text.red('해골 광산에 들어가기에는 너무 늦었어요...'), true); return }
  let d = pl.persistentData
  d.putString('smFrom', String(level.dimension)); d.putDouble('smX', pl.x); d.putDouble('smY', pl.y); d.putDouble('smZ', pl.z)
  d.putLong('smDay', smDay(level))
  smLanding(pl.server.getLevel(SM_DIM), b.x, b.z)
  pl.teleportTo(SM_DIM, b.x + 0.5, SM_TOP + 1, b.z + 0.5, 0, 0)
  if (!pl.stages.has('cv_mine_intro')) {
    pl.stages.add('cv_mine_intro')
    pl.give('gag:escape_rope')
    pl.tell(Text.gold('낯선 사람이 탈출 밧줄과 쪽지를 건네고 사라졌어요.'))
    pl.tell(Text.gray('"바위와 광석을 캐면 밑에 밧줄이 숨어 있기도 해. 그걸 타고 내려가. 깊을수록 좋은 게 많지만 몬스터도 강해져. 아침 6시 전에 탈출 밧줄이나 텔레포터로 나와."'))
  }
}
// 탈출 밧줄: 광산에서는 3초 뒤 집으로 가요
ItemEvents.rightClicked('gag:escape_rope', (event) => {
  let pl = event.player
  if (!smIn(event.level)) return
  if (!pl.persistentData.getBoolean('smRope')) smRope(pl, event.item)
  event.cancel()
})
function smRope(pl, item) {
  pl.persistentData.putBoolean('smRope', true)
  pl.displayClientMessage(Text.gold('밧줄을 잡았어요. 3초 뒤에 나가요!'), true)
  item.damageValue = item.damageValue + 1
  if (item.damageValue >= item.maxDamage) item.count = 0
  pl.server.scheduleInTicks(60, () => {
    pl.persistentData.remove('smRope')
    if (pl.isAlive() && smIn(pl.level)) { smHome(pl); cvQ(pl, 'cv_mine_home') }
  })
}

PlayerEvents.tick((event) => {
  let pl = event.player
  if (pl.tickCount % 200 != 0 || !smIn(pl.level)) return
  let level = pl.level, t = smTime(level), d = pl.persistentData
  if (pl.y <= SM_DEPTH[0][0]) cvQ(pl, 'cv_mine_deep')
  if (d.contains('smRope')) d.remove('smRope') // 접속이 끊겨 남은 표시 지우기
  if (!d.contains('smDay')) d.putLong('smDay', smDay(level))
  if (t >= 23800 || smDay(level) > d.getLong('smDay')) {
    smHome(pl)
    pl.displayClientMessage(Text.gray('해골 광산에서 쓰러졌어요...'), true)
    pl.potionEffects.add('minecraft:slowness', 310, 3, true, false)
    pl.potionEffects.add('minecraft:darkness', 310, 0, true, false)
    return
  }
  if (t < 17000) return
  if (!pl.stages.has('cv_sk_night')) pl.potionEffects.add('minecraft:slowness', 210, 0, true, false) // 채광 스킬 "밤눈"
  if (t < 17200) pl.displayClientMessage(Text.gray('늦어지고 있어요...'), true)
  if (t >= 20000) {
    pl.server.runCommandSilent(`playsound minecraft:entity.warden.heartbeat block ${pl.username} ${pl.x} ${pl.y} ${pl.z}`)
    if (t < 20200) pl.displayClientMessage(Text.gray('이제 집에 가고 싶어...'), true)
  }
})

// 깊을수록 센 몬스터 [높이까지, 체력 배수, 공격 배수]. 야생 포켓몬은 광산에 안 나와요
const SM_DEPTH = [[142, 2.5, 2], [282, 2, 1.5], [425, 1.5, 1.3], [512, 1.2, 1.2]]
EntityEvents.spawned((event) => {
  if (!smIn(event.level)) return
  let e = event.entity
  if (String(e.type) == 'cobblemon:pokemon') { if (e.pokemon.isWild() && !e.getTags().contains('cv_guest')) event.cancel(); return }
  if (String(e.entityType.getCategory().name()) != 'MONSTER' || e.persistentData.getBoolean('smBuff')) return
  let r = SM_DEPTH.find((a) => e.y <= a[0]) || SM_DEPTH[3]
  e.persistentData.putBoolean('smBuff', true)
  e.modifyAttribute('minecraft:generic.max_health', 'kubejs:mine_health', r[1] - 1, 'add_multiplied_base')
  if (e.getAttribute('minecraft:generic.attack_damage')) e.modifyAttribute('minecraft:generic.attack_damage', 'kubejs:mine_damage', r[2] - 1, 'add_multiplied_base')
  e.health = e.maxHealth
})

// 이리듐 굽기, 큰 동전 바꾸기
ServerEvents.recipes((event) => {
  event.smelting('kubejs:iridium_ingot', 'kubejs:raw_iridium').xp(1)
  event.blasting('kubejs:iridium_ingot', 'kubejs:raw_iridium').xp(1)
  for (let c of [['sun', 'crown', 8], ['crown', 'cog', 8], ['cog', 'sprocket', 4], ['sprocket', 'bevel', 2], ['bevel', 'spur', 8]]) event.shapeless(`${c[2]}x numismatics:${c[1]}`, ['numismatics:' + c[0]]) // 작은 동전으로 나누기
  event.shapeless('8x numismatics:sun', ['numismatics:neptunium_coin'])
  event.shapeless('numismatics:neptunium_coin', ['8x numismatics:sun'])
  event.shapeless('8x numismatics:neptunium_coin', ['numismatics:ancient_coin'])
  event.shapeless('numismatics:ancient_coin', ['8x numismatics:neptunium_coin'])
  event.shapeless('64x numismatics:ancient_coin', ['numismatics:prismatic_coin'])
})
// 동전 64개를 들고 우클릭하면 값이 같은 윗동전으로 (조합 칸에는 64개가 안 들어가서). [윗동전, 개수]
const SM_UP = { 'numismatics:spur': ['numismatics:cog', 1], 'numismatics:bevel': ['numismatics:crown', 1], 'numismatics:sprocket': ['numismatics:crown', 2], 'numismatics:cog': ['numismatics:sun', 1], 'numismatics:crown': ['numismatics:neptunium_coin', 1], 'numismatics:sun': ['numismatics:ancient_coin', 1], 'numismatics:neptunium_coin': ['numismatics:ancient_coin', 8], 'numismatics:ancient_coin': ['numismatics:prismatic_coin', 1] }
ItemEvents.rightClicked(Object.keys(SM_UP), (event) => {
  if (event.item.count < 64) return
  let up = SM_UP[String(event.item.id)]
  event.item.count = 0
  event.player.give(Item.of(up[0], up[1]))
})
