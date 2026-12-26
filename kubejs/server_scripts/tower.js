// 배틀타워: 접수대, 단, 관장 누르기 (규칙과 보상은 startup_scripts/tower.js)
const twDesk = (b) => global.twAt(b.level, b.x, b.y - 2 + global.CV_TW.floors[0].y, b.z - 24)

BlockEvents.rightClicked('kubejs:tower_desk', (event) => {
  let pl = event.player, o = twDesk(event.block)
  if (event.hand != 'MAIN_HAND' || pl.isFake()) return
  global.twStaff(event.level, o)
  global.twOpen(pl, o)
  event.cancel()
})
BlockEvents.broken('kubejs:tower_desk', (event) => { let b = event.block; event.level.getEntitiesWithin(AABB.of(b.x - 4, b.y - 3, b.z - 4, b.x + 5, b.y + 3, b.z + 5)).forEach((e) => { if (e.tags.contains('cv_tw_desk')) e.discard() }) })
NetworkEvents.dataReceived('cv_tower', (event) => global.twPress(event.player, String(event.data.getString('a'))))
BlockEvents.rightClicked('kubejs:tower_stand', (event) => {
  let pl = event.player, b = event.block, o = global.twAt(event.level, b.x, b.y, b.z)
  if (event.hand != 'MAIN_HAND' || pl.isFake() || !o) return
  let s = global.twLoad(pl), other = global.twOther(pl, o), f = s.getInt('on') ? global.twFloor(global.CV_TW.ks[s.getInt('n')]) : null
  if (other) pl.tell(Text.red(`지금은 ${other.username} 님이 도전하고 있어요.`))
  else if (!f) pl.tell(Text.gold('1층 접수대에서 도전을 시작해 주세요.'))
  else if (f.n != o.floor.n) pl.tell(Text.gold(f.n == 6 ? '다음 상대는 꼭대기에 있어요.' : `다음 상대는 ${f.n}층에 있어요.`))
  else { global.CV_TW_USE[o.key] = String(pl.uuid); if (!global.twBattle(pl)) global.twCall(pl, o) }
  event.cancel()
})
BlockEvents.broken('kubejs:tower_stand', (event) => { let b = event.block; event.level.getEntitiesWithin(AABB.of(b.x - 4, b.y - 4, b.z - 4, b.x + 5, b.y + 5, b.z + 5)).forEach((e) => { if (e.tags.contains('cv_tl')) e.discard() }) })
ItemEvents.entityInteracted((event) => {
  let t = event.target
  if (t.tags.contains('cv_tw_desk')) {
    if (event.hand == 'MAIN_HAND' && !event.player.isFake()) {
      let x = Math.floor(t.x), y = Math.floor(t.y), z = Math.floor(t.z), desk = null
      for (let i = -3; i < 4; i++) for (let j = 0; j < 3; j++) for (let k = -3; k < 4; k++) { let b = event.level.getBlock(x + i, y + j, z + k); if (b.id == 'kubejs:tower_desk') desk = b }
      if (desk) global.twOpen(event.player, twDesk(desk)); else t.discard() // 접수대가 없어졌으면 떠나요
    }
    event.cancel(); return
  }
  if (!t.tags.contains('cv_tl')) return
  if (event.hand == 'MAIN_HAND') global.twTalk(event.player, t, global.CV_TW.ks.find((k) => t.tags.contains('cv_tl_' + k)))
  event.cancel()
})
