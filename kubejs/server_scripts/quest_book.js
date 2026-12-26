// 처음 들어온 사람에게 퀘스트북을 한 번 줘요 (우클릭하면 퀘스트 창이 열려요)
PlayerEvents.loggedIn((event) => {
  let pl = event.player
  // 들어오자마자 보내면 불러오는 동안 글이 사라져서 10초 뒤에 알려요
  if (!pl.stages.has('cv_help')) event.server.scheduleInTicks(200, () => { pl.stages.add('cv_help'); pl.tell(Text.gold('I 를 누르면 그림 도움말이 나와요.')) })
  if (pl.stages.has('cv_quest_book')) return
  pl.stages.add('cv_quest_book')
  if (pl.inventory.countItem('ftbquests:book') == 0) pl.give('ftbquests:book')
})

// 퀘스트북이 알아보는 표시 (퀘스트의 stage 와 같은 이름). 기계가 대신한 일은 안 세요
function cvQ(pl, st) { if (pl && !pl.isFake() && !pl.stages.has(st)) pl.stages.add(st) }
function cvQMach(pl, id) {
  cvQ(pl, 'cv_m_' + id)
  let n = Object.keys(global.MACH).filter((k) => !!pl.stages.has('cv_m_' + k)).length
  if (n >= 5) cvQ(pl, 'cv_m5')
  if (n >= 12) cvQ(pl, 'cv_m12')
}
