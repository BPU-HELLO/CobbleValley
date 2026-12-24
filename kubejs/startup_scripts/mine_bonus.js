// 해골 광산 포켓몬 보너스: 광산에서 바위나 광석을 사람이 캘 때 (server_scripts/skull_mine.js 가 불러요)
// 광산의 선물, 바위 1개마다: [아이템, 확률]. any 는 어느 층에서나, floor 는 바위·얼음·모래·흑암·엔드층 차례
global.MINE_GIFTS = {
  any: [['cobblemon:heavy_ball', 0.003], ['cobblemon:dusk_ball', 0.003], ['cobblemon:exp_candy_s', 0.002]],
  floor: [
    [['cobblemon:hard_stone', 0.001], ['cobblemon:moon_stone', 0.001]],
    [['cobblemon:never_melt_ice', 0.001], ['cobblemon:ice_stone', 0.001]],
    [['cobblemon:soft_sand', 0.001], ['cobblemon:thunder_stone', 0.0012]],
    [['cobblemon:fire_stone', 0.0015], ['cobblemon:dusk_stone', 0.0015]],
    [['cobblemon:shiny_stone', 0.0015], ['cobblemon:dawn_stone', 0.0015]]
  ]
}
// 광산 손님: 바위 몇 개마다, 확률, 층마다 [비율, 최소 레벨, 최대 레벨, 포켓몬]
global.MINE_GUEST = { every: 30, chance: 0.1 }
global.MINE_GUESTS = [
  [[0.9, 12, 20, ['geodude', 'roggenrola', 'zubat']], [0.1, 12, 20, ['larvitar']]],
  [[0.9, 18, 26, ['swinub', 'snorunt', 'bergmite']], [0.1, 18, 26, ['cryogonal']]],
  [[0.9, 24, 32, ['sandile', 'hippopotas', 'yamask']], [0.1, 24, 32, ['gible']]],
  [[0.9, 30, 40, ['slugma', 'rolycoly', 'litwick']], [0.1, 30, 40, ['charcadet']]],
  [[0.9, 30, 40, ['gastly', 'elgyem', 'sableye']], [0.1, 30, 40, ['dreepy']]]
]
const MB_BLOCK = Java.loadClass('net.minecraft.world.level.block.Block')
global.cvMine = (pl, level, pos, floor) => {
  let r = Math.random()
  for (let g of global.MINE_GIFTS.any.concat(global.MINE_GIFTS.floor[floor])) {
    r -= g[1]
    if (r >= 0) continue
    let it = Item.of(g[0])
    pl.tell(Text.of([Text.gold('광산의 선물을 찾았어요: '), it.hoverName]))
    MB_BLOCK.popResource(level, pos, it)
    level.server.runCommandSilent(`execute in ${level.dimension} run playsound minecraft:entity.experience_orb.pickup player @a ${pos.x} ${pos.y} ${pos.z} 0.8 1.4`)
    break
  }
  let n = pl.persistentData.getInt('cvMine') + 1, roll = n >= global.MINE_GUEST.every
  pl.persistentData.putInt('cvMine', roll ? 0 : n)
  if (roll && Math.random() < global.MINE_GUEST.chance) global.cvGuest(level, pl, global.MINE_GUESTS[floor], [pos.x + 0.5, pos.y + 0.1, pos.z + 0.5], '광산에', true)
}
