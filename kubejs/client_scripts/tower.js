// 배틀타워 접수대 창. 서버가 보낸 기록을 그리고, 누른 단추만 서버에 알려요 (규칙: startup_scripts/tower.js)
const TW_W = 200, TW_H = 240, TW_TOP = 18 // 위쪽 칸(도전·순위) 높이
const TW_C = { gold: 0xFFFFD682 | 0, trim: 0xFFCE9646 | 0, bg: 0xFF2C1E3E | 0, head: 0xFF3E2A56 | 0, dark: 0xFF1C122A | 0, row: 0xFF342448 | 0, on: 0xFF5C3E7C | 0, white: 0xFFF4ECDC | 0, gray: 0xFFA898BE | 0, green: 0xFF96E678 | 0 }
let twS = null, twWin = null, twTab = 0

function twDraw(g, mx, my) {
  const F = Client.font, RL = Java.loadClass('net.minecraft.resources.ResourceLocation')
  let ks = global.CV_TW.ks, d = twS, cur = ks[d.n], pose = g.pose(), tip = null, X = Math.floor((g.guiWidth() - TW_W) / 2), Y = Math.floor((g.guiHeight() - TW_H) / 2)
  let box = (x, y, w, h, c, line) => { if (line) g['fill(int,int,int,int,int)'](X + x, Y + y, X + x + w, Y + y + h, line); let o = line ? 1 : 0; g['fill(int,int,int,int,int)'](X + x + o, Y + y + o, X + x + w - o, Y + y + h - o, c) }
  let wd = (t) => F['width(java.lang.String)'](t)
  let txt = (x, y, t, c) => g['drawString(net.minecraft.client.gui.Font,java.lang.String,int,int,int,boolean)'](F, t, X + x, Y + y, c, true)
  let hit = (x, y, w, h) => mx >= X + x && mx < X + x + w && my >= Y + y && my < Y + y + h
  let face = (k, x, y, z, u, s) => g['blit(net.minecraft.resources.ResourceLocation,int,int,int,int,float,float,int,int,int,int)'](RL.parse('dialog:textures/portraits/cv_gym_' + k + '.png'), X + x, Y + y, z, z, u, u, s, s, 75, 75)
  let item = (r, x, y, dim) => {
    let it = Item.of(r[0], r[1])
    g['renderItem(net.minecraft.world.item.ItemStack,int,int)'](it, X + x, Y + y)
    g['renderItemDecorations(net.minecraft.client.gui.Font,net.minecraft.world.item.ItemStack,int,int)'](F, it, X + x, Y + y)
    if (dim) { pose.pushPose(); pose.translate(0, 0, 250); box(x, y, 16, 16, 0x90342448 | 0); pose.popPose() }
    if (hit(x, y, 16, 16)) tip = [Text.of(`${it.hoverName.string} ${r[1]}개`)].concat(dim ? [Text.gray('오늘은 받았어요. 내일 또 받을 수 있어요.')] : [])
  }
  g['fill(int,int,int,int,int)'](0, 0, g.guiWidth(), g.guiHeight(), 0x90000000 | 0)
  box(0, 0, TW_W, TW_H, TW_C.trim, TW_C.dark); box(2, 2, TW_W - 4, TW_H - 4, TW_C.bg); box(2, 2, TW_W - 4, 14, TW_C.head); box(2, 16, TW_W - 4, 1, TW_C.trim)
  let top = `최고 ${d.best}명 · 완주 ${d.clears}번`
  txt(8, 5, '배틀타워', TW_C.gold); txt(TW_W - 7 - wd(top), 5, top, TW_C.gray)
  ;['도전', '순위'].forEach((t, i) => { let x = 5 + i * 96, on = twTab == i; box(x, 18, 94, 16, on ? TW_C.on : hit(x, 18, 94, 16) ? TW_C.row : TW_C.dark, on ? TW_C.gold : TW_C.trim); txt(x + 47 - Math.floor(wd(t) / 2), 22, t, on ? TW_C.gold : TW_C.gray) })
  Y += TW_TOP
  if (twTab == 1) {
    let rt = (x, y, t, c) => txt(x - wd(t), y, t, c)
    txt(9, 22, '순위', TW_C.gray); txt(38, 22, '이름', TW_C.gray); rt(132, 22, '최고', TW_C.gray); rt(191, 22, '완주', TW_C.gray)
    d.rank.forEach((r, i) => {
      let y = 33 + 21 * i, me = r[4] == '1', col = [TW_C.gold, 0xFFD6DAE2 | 0, 0xFFD69668 | 0][r[0] - 1] || TW_C.gray
      box(5, y, TW_W - 10, 19, me ? TW_C.on : TW_C.row, me ? TW_C.gold : 0)
      txt(17 - Math.floor(wd(r[0]) / 2), y + 6, r[0], col); txt(38, y + 6, F['plainSubstrByWidth(java.lang.String,int)'](r[1], 74), me ? TW_C.gold : TW_C.white); rt(132, y + 6, r[2] + '명', r[2] == ks.length ? TW_C.green : TW_C.white); rt(191, y + 6, r[3] + '번', TW_C.white)
    })
    if (!d.rank.length) txt(TW_W / 2 - Math.floor(wd('아직 기록이 없어요') / 2), 68, '아직 기록이 없어요', TW_C.gray)
    box(5, 123, TW_W - 10, 51, TW_C.dark, TW_C.trim); txt(11, 129, '완주가 많은 사람이 위예요.', TW_C.white); txt(11, 143, '완주가 같으면 최고 기록으로 정해요.', TW_C.gray); txt(11, 157, '접속 안 한 친구의 기록도 남아요.', TW_C.gray)
  } else {
  // 층: 꼭대기가 맨 위
  global.CV_TW.floors.slice().reverse().forEach((f, i) => {
    let y = 18 + 18 * i, now = f.ks.indexOf(cur) >= 0, done = ks.indexOf(f.ks[f.ks.length - 1]) < d.n, got = d.got.indexOf(String(f.n)) >= 0
    box(5, y, TW_W - 10, 17, now ? TW_C.on : TW_C.row, now ? TW_C.gold : 0)
    txt(8, y + 5, f.n == 6 ? '꼭대기' : f.n + '층', now ? TW_C.gold : done ? TW_C.white : TW_C.gray)
    f.ks.forEach((k, j) => {
      let x = 38 + j * 46, won = ks.indexOf(k) < d.n, a = global.CV_GYMS[k]
      face(k, x, y + 1, 15, 8, 59)
      if (!won && k != cur) box(x, y + 1, 15, 15, 0xA0342448 | 0)
      txt(x + 17, y + 5, a.n, won ? TW_C.green : k == cur ? TW_C.gold : TW_C.gray)
      if (hit(x, y, 45, 17)) tip = [Text.of(`${ks.indexOf(k) + 1}. ${a.n}`).color(a.col), Text.of(f.n == 6 ? '꼭대기' : `${f.n}층 ${f.name}`), Text.gray(won ? '이겼어요' : k == cur ? '다음 상대예요' : '아직이에요')]
    })
    let x = TW_W - 6
    f.rw.slice().reverse().forEach((r) => { x -= 18; item(r, x, y, got) })
    if (got) txt(x - 2 - wd('받음'), y + 5, '받음', TW_C.green)
  })
  // 다음 상대와 다음 완주 보상
  let a = global.CV_GYMS[cur], c = d.clears, next = c < 1 ? 1 : c < 3 ? 3 : (Math.floor(c / 5) + 1) * 5
  box(5, 111, TW_W - 10, 81, TW_C.dark, TW_C.trim); box(8, 114, 50, 50, TW_C.head, TW_C.gold); face(cur, 9, 115, 48, 0, 75)
  txt(63, 115, `${d.n + 1}번째 상대`, TW_C.gray); txt(63, 145, `${a.type} 타입 · 모두 레벨 50`, TW_C.gold); txt(63, 156, '지면 웅부터 다시 해요', TW_C.gray)
  pose.pushPose(); pose.translate(X + 63, Y + 126, 0); pose.scale(2, 2, 1); g['drawString(net.minecraft.client.gui.Font,java.lang.String,int,int,int,boolean)'](F, a.n, 0, 0, TW_C.white, true); pose.popPose()
  if (hit(8, 114, 50, 50)) tip = [Text.of('배틀마다 모두 회복돼요.'), Text.of('배틀 중에는 가방을 못 써요.'), Text.of('지닌 도구는 쓸 수 있어요.')]
  box(8, 167, TW_W - 16, 22, TW_C.row)
  txt(12, 169, next == 1 ? '처음 완주하면' : `${next}번째 완주하면`, TW_C.white); txt(12, 179, `지금은 ${c}번 했어요`, TW_C.gray)
  global.twMore(next).forEach((r, i, l) => item(r, TW_W - 11 - 18 * (l.length - i), 170, false))
  }
  // 단추
  twButtons().forEach((b) => { let h = hit(b.x, 196, b.w, 20); box(b.x, 196, b.w, 20, h ? b.hot : b.c, b.line); txt(b.x + Math.floor((b.w - wd(b.t)) / 2), 202, b.t, TW_C.white); if (h && b.a == 'quit') tip = [Text.of('지금까지 이긴 기록을 지우고'), Text.of('다음에 웅부터 다시 해요.')] })
  if (tip) g['renderComponentTooltip(net.minecraft.client.gui.Font,java.util.List,int,int)'](F, tip, mx, my)
}
const twButtons = () => {
  let go = { a: 'start', t: twS.on ? '이어서 도전' : '도전 시작', x: 5, w: twS.on ? 126 : TW_W - 10, c: 0xFF468C3C | 0, hot: 0xFF5AAA4C | 0, line: TW_C.green }
  return twS.on ? [go, { a: 'quit', t: '그만두기', x: 137, w: TW_W - 142, c: 0xFF783038 | 0, hot: 0xFF984048 | 0, line: 0xFFF07878 | 0 }] : [go]
}
function twClick(mx, my) {
  let X = Math.floor((Client.window.guiScaledWidth - TW_W) / 2), Y = Math.floor((Client.window.guiScaledHeight - TW_H) / 2)
  let tab = my >= Y + 18 && my < Y + 34 ? [0, 1].find((i) => mx >= X + 5 + i * 96 && mx < X + 99 + i * 96) : undefined
  if (tab !== undefined) { twTab = tab; Client.player.playSound('ui.button.click', 0.4, 1); return true }
  Y += TW_TOP
  let b = twButtons().find((q) => mx >= X + q.x && mx < X + q.x + q.w && my >= Y + 196 && my < Y + 216)
  if (!b) return false
  Client.player.playSound('ui.button.click', 0.4, 1)
  Client.setScreen(null)
  Client.player.sendData('cv_tower', { a: b.a })
  return true
}
NetworkEvents.dataReceived('cv_tower', (event) => {
  let d = event.data
  twTab = 0
  twS = { rank: String(d.getString('rank')).split(',').filter((r) => r).map((r) => r.split('|')), n: d.getInt('n'), on: d.getInt('on'), best: d.getInt('best'), clears: d.getInt('clears'), got: String(d.getString('got')).split(',') }
  twWin = new JavaAdapter(Java.loadClass('net.minecraft.client.gui.screens.Screen'), {
    render: (g, mx, my, t) => twDraw(g, mx, my),
    mouseClicked: (mx, my, b) => b == 0 && twClick(mx, my),
    isPauseScreen: () => false
  }, Text.of('배틀타워'))
  Client.setScreen(twWin)
})
