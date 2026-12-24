// priority: -10
// 물고기 연못: 블록 등록, 포켓몬 아이템과 손님 표. 물고기 표는 pond_data.js, 움직임은 server_scripts/pond.js
const FP_BOOL = Java.loadClass('net.minecraft.world.level.block.state.properties.BooleanProperty')
const FP_P = ['mature', 'quest', 'lava'].map((x) => FP_BOOL.create(x))
// 어란을 꺼낼 때 하루 최대 1개: [아이템, 몇 마리부터, 확률]
global.POND_ITEMS = {
  water: [['cobblemon:net_ball', 3, 0.08], ['cobblemon:exp_candy_s', 5, 0.06], ['cobblemon:mystic_water', 7, 0.02], ['cobblemon:deep_sea_scale', 7, 0.02], ['cobblemon:water_stone', 9, 0.03], ['cobblemon:prism_scale', 10, 0.01]],
  lava: [['cobblemon:net_ball', 3, 0.08], ['cobblemon:exp_candy_s', 5, 0.06], ['cobblemon:charcoal_stick', 7, 0.02], ['cobblemon:fire_stone', 9, 0.03]]
}
// 10마리를 채운 연못의 아침 손님: 확률, [비율, 최소 레벨, 최대 레벨, 포켓몬]
global.POND_SET = { guest: 0.1 }
global.GUESTS = {
  water: [[0.7, 8, 15, ['magikarp', 'poliwag', 'goldeen', 'marill', 'wooper', 'feebas']], [0.25, 15, 25, ['horsea', 'slowpoke', 'chinchou', 'lotad', 'clamperl', 'qwilfish']], [0.05, 25, 35, ['lapras', 'dratini', 'relicanth', 'mantyke']]],
  lava: [[1, 15, 30, ['slugma', 'numel', 'torkoal', 'magmar']]],
  ranch: [[0.7, 8, 15, ['mareep', 'wooloo', 'buneary', 'lechonk', 'ducklett', 'bunnelby']], [0.25, 15, 25, ['miltank', 'tauros', 'skiddo', 'farfetchd', 'swablu', 'mudbray']], [0.05, 25, 35, ['eevee', 'dubwool', 'flaaffy', 'gogoat', 'bouffalant']]],
  farm: [[0.7, 8, 15, ['oddish', 'bellsprout', 'sunkern', 'hoppip', 'bounsweet', 'smoliv']], [0.25, 15, 25, ['cherubi', 'petilil', 'roselia', 'cottonee', 'capsakid', 'applin']], [0.05, 25, 35, ['bulbasaur', 'chikorita', 'rowlet', 'sprigatito', 'leafeon']]]
}
StartupEvents.registry('block', (event) => {
  event.create('kubejs:fish_pond', 'cardinal').stoneSoundType().hardness(2).resistance(6).notSolid().tagBlock('minecraft:mineable/pickaxe').tagBlock('minecraft:mineable/axe')
    .box(0.5, 0, 0.5, 15.5, 8, 15.5).box(0.6, 8, 9.6, 15.4, 16, 15.4)
    .property(FP_P[0]).property(FP_P[1]).property(FP_P[2])
    .defaultState((s) => { FP_P.forEach((p) => s.set(p, false)) }).placementState((s) => { FP_P.forEach((p) => s.set(p, false)) })
    .rightClick(() => {}) // 손에 든 물고기를 먹거나 블록을 놓지 않게. 실제 일은 server_scripts/pond.js
    .blockEntity((be) => { be.enableSync(); be.serverTicking(); be.tickFrequency(40) })
    .parentModel('kubejs:block/machine/pond_base')
})
const FP_LAZY = {}
const FP_PROPS = { get: () => (FP_LAZY.p = FP_LAZY.p || Java.loadClass('com.cobblemon.mod.common.api.pokemon.PokemonProperties')) }
const fpPick = (a, b) => a + Math.floor(Math.random() * (b - a + 1))
// 한 사람에게 하루 한 마리만. table: global.GUESTS 모양, pos: [x, y, z], where: '연못에'
global.cvGuest = (level, pl, table, pos, where, night) => { // night: 밤에도 오고 아침 6시에 돌아가요
  let day = Math.floor(Number(level.getDayTime()) / 24000), r = Math.random(), t = null
  if (pl.persistentData.contains('cvGuest') && pl.persistentData.getInt('cvGuest') == day) return null
  for (let x of table) { t = x; r -= x[0]; if (r < 0) break }
  let e = FP_PROPS.get().Companion.parse(`species=${t[3][fpPick(0, t[3].length - 1)]} level=${fpPick(t[1], t[2])}`).createEntity(level)
  e.setPos(pos[0], pos[1], pos[2]); e.addTag('cv_guest'); e.setPersistenceRequired()
  if (night) e.persistentData.putInt('cvDay', day)
  if (!level.addFreshEntity(e)) return null
  pl.persistentData.putInt('cvGuest', day)
  let msg = [Text.gold(`${where} 손님이 찾아왔어요: `), e.getPokemon().getSpecies().getTranslatedName(), Text.gray(` Lv.${e.getPokemon().getLevel()} (${night ? '아침 6시에' : '해가 지면'} 돌아가요)`)]
  level.getPlayers().forEach((p) => { if (p.distanceToSqr(pos[0], pos[1], pos[2]) < 4096) p.tell(Text.of(msg)) })
  level.server.runCommandSilent(`execute in ${level.dimension} run playsound minecraft:block.bell.use block @a ${pos[0]} ${pos[1]} ${pos[2]} 1 1.4`)
  return e
}
