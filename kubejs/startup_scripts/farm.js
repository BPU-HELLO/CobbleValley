// 농사 포켓몬 보너스: 다 자란 작물을 사람이 거둘 때 (startup_scripts/skills.js 의 skHarvest 가 불러요)
// 수확의 선물, 작물 1칸마다: [아이템, 개수, 확률]
global.FARM_GIFTS = [['cobblemon:nest_ball', 1, 0.003], ['cobblemon:growth_mulch', 3, 0.003], ['cobblemon:exp_candy_s', 1, 0.002], ['cobblemon:miracle_seed', 1, 0.0007], ['cobblemon:leaf_stone', 1, 0.0007], ['cobblemon:sun_stone', 1, 0.00035]]
// 밭 손님: 몇 칸 거둘 때마다, 확률 (포켓몬 표는 pond.js 의 GUESTS.farm)
global.FARM_GUEST = { every: 30, chance: 0.1 }
const FM_BLOCK = Java.loadClass('net.minecraft.world.level.block.Block'), FM_REG = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries').BLOCK
const FM_SKIP = /melon|pumpkin|bush|cocoa|apricorn|berry$/ // 호박, 수박, 덤불, 나무 열매는 빼요
global.cvHarvest = (pl, level, pos, state) => {
  if (FM_SKIP.test(String(FM_REG.getKey(state.getBlock())))) return
  let r = Math.random()
  for (let g of global.FARM_GIFTS) {
    r -= g[2]
    if (r >= 0) continue
    let it = Item.of(g[0], g[1])
    pl.tell(Text.of([Text.gold('수확의 선물을 찾았어요: '), it.hoverName]))
    FM_BLOCK.popResource(level, pos, it)
    level.server.runCommandSilent(`execute in ${level.dimension} run playsound minecraft:entity.experience_orb.pickup player @a ${pos.x} ${pos.y} ${pos.z} 0.8 1.4`)
    break
  }
  let n = pl.persistentData.getInt('cvFarm') + 1, roll = n >= global.FARM_GUEST.every && Number(level.getDayTime()) % 24000 < 12000 // 밤에는 모아 뒀다가 낮에 뽑아요
  pl.persistentData.putInt('cvFarm', roll ? 0 : n)
  if (roll && Math.random() < global.FARM_GUEST.chance) global.cvGuest(level, pl, global.GUESTS.farm, [pos.x + 0.5, pos.y + 0.1, pos.z + 0.5], '밭에')
}
// 손님은 밭을 밟아도 망가뜨리지 않아요
NativeEvents.onEvent('net.neoforged.neoforge.event.level.BlockEvent$FarmlandTrampleEvent', (event) => { if (event.getEntity().getTags().contains('cv_guest')) event.setCanceled(true) })
