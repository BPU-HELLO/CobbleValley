// 경품 티켓 뽑기 (목록은 startup_scripts/prizes.js)
function pzPick(list, w) {
  let sum = 0
  list.forEach((x) => { sum += w(x) })
  let r = Math.random() * sum
  return list.find((x) => (r -= w(x)) < 0) || list[0]
}
ItemEvents.rightClicked('kubejs:prize_ticket', (event) => {
  let pl = event.player
  if (pl.isFake()) return
  pl.addItemCooldown(event.item.item, 10)
  let p = pzPick(pzPick(global.CV_PRIZES, (g) => g[0])[1], (x) => x[2] || 1), it = Item.of(p[0], p[1])
  if (!pl.isCreative()) event.item.shrink(1)
  pl.tell(Text.of([Text.gold('경품 당첨! '), it.hoverName, Text.of(` ${p[1]}개`)]))
  pl.give(it)
  pl.server.runCommandSilent(`playsound minecraft:entity.player.levelup player ${pl.username} ${pl.x} ${pl.y} ${pl.z} 0.7 1.5`)
})
// 퀘스트 한 장을 다 끝내면 1장. 5초마다 살펴봐서, 이 기능이 생기기 전에 끝낸 장도 받아요 (받은 장은 cv_ch_ 로 표시)
const PZ_FILE = Java.loadClass('dev.ftb.mods.ftbquests.quest.ServerQuestFile')
function pzChapters(pl) {
  let file = PZ_FILE.INSTANCE, team = file && file.getTeamData(pl).orElse(null)
  if (!team) return
  file.getAllChapters().forEach((ch) => {
    let k = 'cv_ch_' + ch.getCodeString()
    if (pl.stages.has(k) || ch.getQuests().isEmpty() || !team.isCompleted(ch)) return
    pl.stages.add(k)
    pl.give('kubejs:prize_ticket')
    pl.tell(Text.of([Text.gold('퀘스트 장 완성! '), ch.getTitle(), Text.of(' · 경품 티켓 1장을 받았어요')]))
  })
}
ServerEvents.tick((event) => { if (event.server.tickCount % 100 == 0) event.server.players.forEach((pl) => pzChapters(pl)) })
