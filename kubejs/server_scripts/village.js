// 마을 게시판: 부탁 고르기, 주기, 호감도와 선물 (부탁 목록과 숫자: startup_scripts/village.js)
const VB_AT = {} // 게시판 창을 연 사람과 그 게시판 자리
const vbGet = (pl) => pl.persistentData.getCompound('cvAsk') // day 부탁 받은 날+1, l 부탁들(상인|번호), done 끝낸 부탁 번호들, h_상인 들어준 부탁 수
const vbList = (s) => String(s.getString('l')).split(',').filter((x) => x).map((x) => { let q = x.split('|'); return { k: q[0], r: global.CV_ASK[q[0]] && global.CV_ASK[q[0]].l[+q[1]] } })
const vbDone = (s, i) => String(s.getString('done')).indexOf(String(i)) >= 0

// 오늘의 부탁: 상인을 골고루 돌아가며 고르고, 철이 아닌 작물은 부탁하지 않아요
function vbToday(pl) {
  let s = vbGet(pl), day = global.gymDay(pl) + 1, l = vbList(s)
  if (s.getInt('day') == day && l.length && l.every((q) => q.r)) return s
  let keys = global.vbKeys(pl), sea = null, out = []
  if (!keys.length) return s
  try { sea = String(Java.loadClass('sereneseasons.api.season.SeasonHelper').getSeasonState(pl.level).getSeason().name()).toLowerCase() } catch (e) { }
  let mix = (a) => { for (let i = a.length - 1; i > 0; i--) { let j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t } return a }
  mix(keys)
  for (let i = 0; i < global.CV_ASK_N; i++) {
    let k = keys[i % keys.length], ask = global.CV_ASK[k].l, can = ask.map((r, j) => j).filter((j) => out.indexOf(k + '|' + j) < 0)
    let inSea = can.filter((j) => { let t = global.SHIP.seasons[ask[j][0]]; return !sea || !t || t.indexOf(sea) >= 0 })
    out.push(k + '|' + mix(inSea.length ? inSea : can)[0])
  }
  s.putInt('day', day); s.putString('l', out.join(',')); s.putString('done', '')
  pl.persistentData.put('cvAsk', s)
  return s
}
// 가방에 든 그 물건들. 품질 별이 없는 것부터 써요
function vbStacks(pl, id) {
  let l = [], good = (i) => String(i.getComponentsPatch()).indexOf('quality_food') >= 0 ? 1 : 0
  pl.inventory.allItems.forEach((i) => { if (String(i.id) == id) l.push(i) })
  return l.sort((a, b) => good(a) - good(b))
}
const vbCount = (pl, id) => vbStacks(pl, id).reduce((n, i) => n + i.count, 0)
function vbShow(pl, type) {
  let party = Java.loadClass('com.cobblemon.mod.common.Cobblemon').INSTANCE.getStorage().getParty(pl)
  for (let i = 0; i < 6; i++) { let p = party['get(int)'](i), ok = false; if (p) p.getTypes().forEach((t) => { if (String(t.getName()).toLowerCase() == type) ok = true }); if (ok) return p }
  return null
}
const vbHave = (pl, r) => r[0].startsWith('type:') ? (vbShow(pl, r[0].substring(5)) ? 1 : 0) : vbCount(pl, r[0])
function vbSend(pl) {
  let s = vbToday(pl)
  // 한 줄 = 상인|물건|개수|가진 수|코그|끝냄|들어준 수
  pl.sendData('cv_village', { l: vbList(s).map((q, i) => [q.k, q.r[0], q.r[1], vbHave(pl, q.r), global.vbCog(q.r), vbDone(s, i) ? 1 : 0, s.getInt('h_' + q.k)].join('|')).join(',') })
}
BlockEvents.rightClicked('kubejs:village_board', (event) => {
  let pl = event.player, b = event.block
  if (event.hand != 'MAIN_HAND' || pl.isFake()) return
  if (!global.vbKeys(pl).length) pl.tell(Text.gold('아직 부탁이 없어요. 상인을 마을에 초대하고 먼저 인사해 주세요.'))
  else { VB_AT[String(pl.uuid)] = [b.x, b.y, b.z, String(event.level.dimension)]; vbSend(pl) }
  event.cancel()
})
// 창에서 "주기"를 눌렀을 때. 게시판 옆에 있고, 오늘 부탁이고, 정말 가지고 있을 때만 받아요
function vbGive(pl, i) {
  let at = VB_AT[String(pl.uuid)], s = vbGet(pl)
  if (!at || at[3] != String(pl.level.dimension) || Math.abs(pl.x - at[0]) > 8 || Math.abs(pl.y - at[1]) > 8 || Math.abs(pl.z - at[2]) > 8 || pl.level.getBlock(at[0], at[1], at[2]).id != 'kubejs:village_board') return
  if (s.getInt('day') != global.gymDay(pl) + 1) { pl.tell(Text.gold('날이 바뀌어서 새 부탁이 왔어요.')); vbSend(pl); return }
  let q = vbList(s)[i], show = q && q.r && q.r[0].startsWith('type:')
  if (!q || !q.r || vbDone(s, i)) return
  let ask = global.CV_ASK[q.k], say = (t) => pl.tell(Text.of([Text.gold(ask.n + ': '), Text.of(t)]))
  if (vbHave(pl, q.r) < (show ? 1 : q.r[1])) { say(show ? '데리고 있는 포켓몬 중에는 안 보이네요.' : '아직 조금 모자라요.'); vbSend(pl); return }
  let who = show ? vbShow(pl, q.r[0].substring(5)) : null
  if (!show) { let left = q.r[1]; vbStacks(pl, q.r[0]).forEach((it) => { let n = Math.min(left, it.count); if (n > 0) { it.shrink(n); left -= n } }) }
  let cog = global.vbCog(q.r), n = s.getInt('h_' + q.k) + 1
  s.putString('done', String(s.getString('done')) + i); s.putInt('h_' + q.k, n)
  pl.persistentData.put('cvAsk', s)
  pl.give(Item.of('numismatics:cog', cog))
  say(show ? `${who.getDisplayName(false).string}! 정말 멋지네요. 고마워요!` : '정말 고마워요! 잘 쓸게요.')
  pl.tell(Text.green(`보상: 코그 ${cog}개`))
  if (n % global.CV_ASK_HEART == 0 && n <= 5 * global.CV_ASK_HEART) {
    let h = n / global.CV_ASK_HEART, gift = h == 5 ? [['kubejs:prize_ticket', 5], ask.big] : [['kubejs:prize_ticket', 1], ask.small]
    global.skNotify(pl, `${ask.n} 하트 ${h}개!`, h == 5 ? '아주 친해졌어요 · 큰 선물을 받았어요' : '조금 더 친해졌어요 · 선물을 받았어요')
    pl.tell(Text.gold(`${ask.n}의 선물: ${global.twGive(pl, gift)}`))
  }
  vbSend(pl)
}
NetworkEvents.dataReceived('cv_village', (event) => vbGive(event.player, event.data.getInt('i')))
