// 처음 들어온 사람에게 퀘스트북을 한 번 줘요 (우클릭하면 퀘스트 창이 열려요)
PlayerEvents.loggedIn((event) => {
  let pl = event.player
  // 들어오자마자 보내면 불러오는 동안 글이 사라져서 10초 뒤에 알려요
  if (!pl.stages.has('cv_help')) event.server.scheduleInTicks(200, () => { pl.stages.add('cv_help'); pl.tell(Text.gold('I 를 누르면 그림 도움말이 나와요.')) })
  if (!pl.stages.has('cv_quest_book')) {
    pl.stages.add('cv_quest_book')
    if (pl.inventory.countItem('ftbquests:book') == 0) pl.give('ftbquests:book')
  }
  // 배낭이 만들어진 다음에 표시해요 (실패하면 다음에 들어올 때 다시 줘요)
  if (!pl.stages.has('cv_start_gift')) {
    let bag = cvStartBag()
    pl.stages.add('cv_start_gift')
    pl.give(bag)
    event.server.scheduleInTicks(200, () => pl.tell(Text.gold('시작 선물로 배낭을 받았어요. B 를 누르면 열려요.')))
  }
})

// 시작 선물: 줍기 업그레이드를 끼운 배낭
const CV_START = [['cobblemon:poke_ball', 10], ['cobblemon:potion', 5], ['cobblemon:revive', 2], ['minecraft:bread', 16], ['minecraft:torch', 16]]
const CV_BAG = Java.loadClass('net.p3pp3rf1y.sophisticatedbackpacks.backpack.wrapper.BackpackWrapper')
function cvStartBag() {
  let bag = Item.of('sophisticatedbackpacks:backpack'), w = CV_BAG.fromStack(bag)
  CV_START.forEach((x, i) => w.getInventoryHandler().setStackInSlot(i, Item.of(x[0], x[1])))
  w.getUpgradeHandler().setStackInSlot(0, Item.of('sophisticatedbackpacks:pickup_upgrade'))
  return bag
}

// 퀘스트북이 알아보는 표시 (퀘스트의 stage 와 같은 이름). 기계가 대신한 일은 안 세요
function cvQ(pl, st) { if (pl && !pl.isFake() && !pl.stages.has(st)) pl.stages.add(st) }
function cvQMach(pl, id) {
  cvQ(pl, 'cv_m_' + id)
  let n = Object.keys(global.MACH).filter((k) => !!pl.stages.has('cv_m_' + k)).length
  if (n >= 5) cvQ(pl, 'cv_m5')
  if (n >= 12) cvQ(pl, 'cv_m12')
}

// 나무만 다른 물건도 퀘스트에서 인정해요 (단풍나무 상자 등). 5초마다 가방을 봐요
const CV_SAME = {
  'minecraft:chest': (q) => q.hasTag('c:chests/wooden'),
  'vinery:oak_wine_rack_small': (q) => String(q.id).startsWith('vinery:') && String(q.id).endsWith('_wine_rack_small')
}
const CV_FTBQ = Java.loadClass('dev.ftb.mods.ftbquests.quest.ServerQuestFile'), CV_TEAM = Java.loadClass('dev.ftb.mods.ftbquests.quest.TeamData')
// 스타팅은 한 번만 고를 수 있어서, 퀘스트가 열리기 전에 골랐어도 인정해요 ('첫 포켓몬 받기'의 할 일 번호)
const CV_STARTER = '49A148BCFA119F3D', CV_MON = Java.loadClass('com.cobblemon.mod.common.Cobblemon').INSTANCE
PlayerEvents.tick((event) => {
  let pl = event.player, f = CV_FTBQ.INSTANCE
  if (pl.tickCount % 100 || !f || pl.isFake()) return
  let data = CV_TEAM.get(pl)
  let has = (ok) => { for (let i = 0; i < 36; i++) { let q = pl.inventory.getItem(i); if (!q.isEmpty() && ok(q)) return true } return false }
  f.getAllTasks().forEach((t) => {
    let st = String(t.getCodeString()) == CV_STARTER, ok = !st && t.getItemStack && CV_SAME[String(t.getItemStack().id)]
    if (!(st || ok) || data.isCompleted(t) || !data.canStartTasks(t.getQuest())) return
    if (st ? CV_MON.getPlayerDataManager()['getGenericData(java.util.UUID)'](pl.uuid).getStarterSelected() : has(ok)) data.setProgress(t, t.getMaxProgress())
  })
})
