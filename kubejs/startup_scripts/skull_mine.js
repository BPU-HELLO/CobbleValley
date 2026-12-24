// 해골 광산 블록·물건과 새 동전. 규칙은 server_scripts/skull_mine.js
const SM_INT = Java.loadClass('net.minecraft.world.level.block.state.properties.IntegerProperty')
const SM_ROCK = SM_INT.create('rock', 0, 4), SM_DAY = SM_INT.create('day', 0, 7)
StartupEvents.registry('block', (event) => {
  event.create('kubejs:skull_teleporter').stoneSoundType().hardness(3).resistance(1200).lightLevel(0.6).tagBlock('minecraft:mineable/pickaxe').parentModel('kubejs:block/skull_teleporter')
  for (let n of ['stone', 'ice', 'sandstone', 'blackstone', 'end_stone']) {
    event.create(`kubejs:${n}_boulder`).stoneSoundType().hardness(2).resistance(1).requiresTool(true).notSolid().tagBlock('minecraft:mineable/pickaxe').parentModel(`kubejs:block/${n}_boulder`)
  }
  // 못 부수는 동굴 벽
  let walls = { skull_stone: 'stone', skull_ice: 'packed_ice', skull_sandstone: 'sandstone_top', skull_blackstone: 'blackstone', skull_end_stone: 'end_stone' }
  for (let n of Object.keys(walls)) event.create(`kubejs:${n}`).stoneSoundType().unbreakable().noDrops().tagBlock('kubejs:skull_block').texture(`minecraft:block/${walls[n]}`)
  for (let n of ['iridium_ore', 'deepslate_iridium_ore']) {
    event.create(`kubejs:${n}`).stoneSoundType().hardness(3).resistance(3).requiresTool(true).tagBlock('minecraft:mineable/pickaxe').tagBlock('minecraft:needs_diamond_tool').tagBlock('c:ores').parentModel(`kubejs:block/${n}`)
  }
  // 캔 자리에 남는 보이지 않는 블록: 날이 바뀌면 바위로 다시 자라요
  event.create('kubejs:mine_air').noItem().noDrops().noCollision().notSolid().unbreakable().box(0, 0, 0, 0, 0, 0)
    .canBeReplaced(() => true)
    .property(SM_ROCK).property(SM_DAY)
    .defaultState((s) => { s.set(SM_ROCK, 0).set(SM_DAY, 0) })
    .parentModel('minecraft:block/air')
    .randomTick(() => {}) // 켜 두기만: 실제 일은 server_scripts 의 BlockEvents.randomTick
})
StartupEvents.registry('item', (event) => {
  event.create('kubejs:raw_iridium').texture('kubejs:item/raw_iridium').rarity('rare').tag('c:raw_materials')
  event.create('kubejs:iridium_ingot').texture('kubejs:item/iridium_ingot').rarity('rare').tag('c:ingots')
  // 썬 위의 동전 (썬셋 벨리와 같은 값: 32,768 / 262,144 / 16,777,216). numismatics:coins 태그는 은행 화면이 모르는 동전이라 안 붙여요
  event.create('numismatics:neptunium_coin').texture('kubejs:item/neptunium_coin').rarity('rare')
  event.create('numismatics:ancient_coin').texture('kubejs:item/ancient_coin').rarity('epic')
  event.create('numismatics:prismatic_coin').texture('kubejs:item/prismatic_coin').rarity('epic').glow(true)
})
// 허스크·스트레이는 원래 하늘이 보여야 나와서, 광산에서는 어두우면 나오게 해요
const SM_SKY = ['entity.minecraft.husk', 'entity.minecraft.stray', 'entity.windswept.chilled']
NativeEvents.onEvent(Java.loadClass('net.neoforged.neoforge.event.entity.living.MobSpawnEvent$SpawnPlacementCheck'), (event) => {
  if (SM_SKY.indexOf(String(event.getEntityType().getDescriptionId())) < 0) return
  let level = event.getLevel().getLevel()
  if (String(level.dimension) != 'kubejs:skull_cavern') return
  if (level.getMaxLocalRawBrightness(event.getPos()) <= 7) event.setResult('SUCCEED')
})
// 광산에 사람이 있으면 못 자요 (자면 시간이 넘어가 버려서)
NativeEvents.onEvent(Java.loadClass('net.neoforged.neoforge.event.entity.player.CanPlayerSleepEvent'), (event) => {
  let pl = event.getEntity()
  let who = null
  pl.server.players.forEach((p) => { if (String(p.level.dimension) == 'kubejs:skull_cavern') who = p.username })
  if (!who) return
  pl.tell(Text.red(`해골 광산에 ${who} 님이 있어서 잘 수 없어요.`))
  event.setProblem('OTHER_PROBLEM')
})
