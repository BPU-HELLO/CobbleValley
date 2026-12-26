// 체육관: 배지, 도전장, 관장 단, 이겼을 때 보상 (자료: gym_data.js, 동작: server_scripts/gym.js, 관장 팀과 대사: data/rctmod)
StartupEvents.registry('item', (event) => {
  Object.keys(global.CV_GYMS).forEach((k) => {
    event.create('kubejs:badge_' + k).texture('kubejs:item/badge_' + k).maxStackSize(1).rarity(k == 'cynthia' ? 'epic' : 'uncommon')
    event.create('kubejs:gym_letter_' + k).texture('kubejs:item/gym_letter_' + k).maxStackSize(1)
  })
  event.create('kubejs:badge_box').texture('kubejs:item/badge_box').maxStackSize(1)
})
StartupEvents.registry('block', (event) => {
  Object.keys(global.CV_GYMS).forEach((k) => event.create('kubejs:gym_stand_' + k, 'cardinal').soundType('stone').mapColor('stone').hardness(1).resistance(3600000).lightLevel(10 / 15).box(1, 0, 1, 15, 3, 15).notSolid().item((i) => i.maxStackSize(1)))
  event.create('kubejs:league_lift').soundType('stone').mapColor('stone').hardness(2).resistance(3600000).lightLevel(10 / 15).box(1, 0, 1, 15, 3, 15).notSolid()
})
// 관장과는 하루(게임 속)에 한 번만 이길 수 있어요
global.gymDay = (pl) => Math.floor(parseFloat(String(pl.server.overworld().getDayTime())) / 24000)
global.gymDone = (pl, k) => pl.persistentData.getCompound('cvGym').getInt(k) == global.gymDay(pl) + 1
global.gymReward = (pl, k) => {
  let g = global.CV_GYMS[k], champ = k == 'cynthia', days = pl.persistentData.getCompound('cvGym'), first = !pl.stages.has('cv_badge_' + k)
  if (global.gymDone(pl, k)) return
  days.putInt(k, global.gymDay(pl) + 1); pl.persistentData.put('cvGym', days)
  if (!first) { if (champ) { pl.give('kubejs:prize_ticket'); pl.tell(Text.gold('챔피언을 또 이겼어요! 경품 티켓 1장을 받았어요')) } return }
  pl.stages.add('cv_badge_' + k)
  if (!pl.stages.has('cv_badge_box')) { pl.stages.add('cv_badge_box'); pl.give('kubejs:badge_box') }
  pl.give(Item.of('kubejs:prize_ticket', 2))
  if (champ) { pl.give('kubejs:badge_cynthia'); pl.give('kubejs:title_champion') }
  global.skNotify(pl, champ ? '밸리 챔피언이 됐어요!' : `${g.badge}를 받았어요!`, champ ? '칭호와 메달 · 레벨 한계가 없어졌어요' : `이제 레벨 ${g.cap}까지 키울 수 있어요`)
  pl.server.tell(Text.of([pl.displayName, Text.of(champ ? ' 님이 밸리 챔피언이 됐어요!' : ` 님이 ${g.badge}를 받았어요!`).color(g.col)]))
}
StartupEvents.postInit(() => {
  const EV = Java.loadClass('com.cobblemon.mod.common.api.events.CobblemonEvents'), ACTOR = Java.loadClass('com.cobblemon.mod.common.battles.actor.PlayerBattleActor')
  const BACKED = Java.loadClass('com.cobblemon.mod.common.api.battles.model.actor.EntityBackedBattleActor')
  global.gymWin = (e) => {
    let k = null, tower = false
    ;[[e.getWinners(), true], [e.getLosers(), false]].forEach((q) => q[0].forEach((a) => {
      let pl = a instanceof ACTOR ? a.getEntity() : null
      if (pl && global.twEnd(pl, e.getBattle(), q[1])) { tower = true; if (q[1]) global.twNext(pl) }
    }))
    if (tower) return // 배틀타워 배틀은 체육관 보상을 안 줘요
    e.getLosers().forEach((a) => {
      let t = !(a instanceof ACTOR) && a instanceof BACKED ? a.getEntity() : null
      if (t && t.tags.contains('cv_leader')) k = Object.keys(global.CV_GYMS).find((x) => t.tags.contains('cv_g_' + x))
    })
    if (k) e.getWinners().forEach((a) => { if (a instanceof ACTOR && a.getEntity()) global.gymReward(a.getEntity(), k) })
  }
  EV.BATTLE_VICTORY['subscribe(com.cobblemon.mod.common.api.Priority,java.util.function.Consumer)'](Java.loadClass('com.cobblemon.mod.common.api.Priority').NORMAL, (e) => global.gymWin(e))
})
