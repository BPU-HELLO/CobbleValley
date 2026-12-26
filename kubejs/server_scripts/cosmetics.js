// 치장품: 발자국과 칭호 (목록은 startup_scripts/cosmetics.js). 들고 우클릭하면 켜고, 같은 것을 한 번 더 누르면 꺼요
//  - 발자국은 cv_trail_이름 표시로, 칭호는 마인크래프트 팀(cv_t_이름)의 앞글자로 기억해요
ItemEvents.rightClicked(Object.keys(global.CV_TRAILS).map((k) => 'kubejs:trail_' + k), (event) => {
  let pl = event.player, k = String(event.item.id).slice(13), on = !pl.stages.has('cv_trail_' + k)
  if (pl.isFake()) return
  for (let o in global.CV_TRAILS) pl.stages.remove('cv_trail_' + o)
  if (on) pl.stages.add('cv_trail_' + k)
  pl.setStatusMessage(Text.gold(`${global.CV_TRAILS[k][0]}을 ${on ? '켰어요' : '껐어요'}`))
  pl.addItemCooldown(event.item.item, 10)
})
ItemEvents.rightClicked(Object.keys(global.CV_TITLES).map((k) => 'kubejs:title_' + k), (event) => {
  let pl = event.player, k = String(event.item.id).slice(13), t = pl.getTeam(), on = !t || String(t.getName()) != 'cv_t_' + k
  if (pl.isFake()) return
  pl.server.runCommandSilent(on ? `team join cv_t_${k} ${pl.username}` : `team leave ${pl.username}`)
  pl.setStatusMessage(Text.of([Text.of(`[${global.CV_TITLES[k][0]}]`).color(global.CV_TITLES[k][1]), Text.of(on ? ' 칭호를 달았어요' : ' 칭호를 뗐어요')]))
  pl.addItemCooldown(event.item.item, 10)
})
ServerEvents.loaded((event) => {
  for (let k in global.CV_TITLES) {
    let t = global.CV_TITLES[k]
    event.server.runCommandSilent(`team add cv_t_${k}`)
    event.server.runCommandSilent(`team modify cv_t_${k} prefix ${JSON.stringify({ text: `[${t[0]}] `, color: t[1] })}`)
  }
})
// 걷는 동안 0.2초마다 발밑에 (보낸 명령을 돌려줘요)
const COS_AT = {}
function cosStep(pl, n) {
  let id = String(pl.uuid), was = COS_AT[id], x = pl.x, z = pl.z, cmd = ''
  COS_AT[id] = [x, z]
  if (!was || Math.abs(was[0] - x) + Math.abs(was[1] - z) < 0.2 || pl.isInvisible() || pl.isSpectator()) return cmd
  for (let k in global.CV_TRAILS) {
    if (!pl.stages.has('cv_trail_' + k)) continue
    let t = global.CV_TRAILS[k]
    cmd = `execute in ${pl.level.dimension} run particle ${t[1][Math.floor(n / 4) % t[1].length]} ${was[0].toFixed(2)} ${(pl.y + 0.25).toFixed(2)} ${was[1].toFixed(2)} 0.2 0.1 0.2 0.01 ${t[2]}`
    pl.server.runCommandSilent(cmd)
  }
  return cmd
}
ServerEvents.tick((event) => { if (event.server.tickCount % 4 == 0) event.server.players.forEach((pl) => { cosStep(pl, event.server.tickCount) }) })
