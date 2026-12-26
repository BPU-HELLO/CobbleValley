// 파티 프리셋 창. 서버가 보낸 목록을 그리고, 누른 단추만 서버에 알려요 (규칙: server_scripts/preset.js)
const PS_W = 260, PS_H = 196
let psS = null, psWin = null, psI = 0
const PS_BTN = [{ a: 'save', x: 105, w: 58 }, { a: 'clear', x: 166, w: 34 }, { a: 'load', x: 203, w: 52 }]

function psDraw(g, mx, my) {
  let p = cvPen(g, Math.floor((g.guiWidth() - PS_W) / 2), Math.floor((g.guiHeight() - PS_H) / 2), mx, my), cur = psS.l[psI]
  g['fill(int,int,int,int,int)'](0, 0, g.guiWidth(), g.guiHeight(), 0x90000000 | 0)
  p.frame(PS_W, PS_H, '파티 프리셋', psS.m || 'PC 앞에서만 바꿀 수 있어요', psS.m ? (psS.ok ? CV_C.green : CV_C.red) : CV_C.gray)
  psS.l.forEach((l, i) => {
    let y = 20 + i * 34, on = i == psI
    p.box(5, y, 96, 32, on ? CV_C.on : p.hit(5, y, 96, 32) ? CV_C.head : CV_C.row, on ? CV_C.gold : 0)
    p.txt(9, y + 4, l.length ? `프리셋 ${i + 1}` : '비어 있음', on ? CV_C.gold : l.length ? CV_C.white : CV_C.gray)
    l.forEach((m, j) => { if (m) p.item(cvMon(m.s), 8 + j * 15, y + 15, 14) })
  })
  p.box(105, 20, 150, 142, CV_C.dark, CV_C.trim)
  for (let j = 0; j < 6; j++) {
    let x = 108 + (j % 3) * 48, y = 24 + Math.floor(j / 3) * 68, m = cur[j]
    p.box(x, y, 47, 66, CV_C.row)
    if (m) { p.item(cvMon(m.s), x + 8, y + 5, 30); p.mid(x + 23, y + 41, p.cut(m.n, 46), CV_C.white); p.mid(x + 23, y + 52, m.away ? '목장에' : `레벨 ${m.l}`, m.away ? CV_C.red : CV_C.gray); if (m.away && p.hit(x, y, 47, 66)) p.tip = [Text.of('목장에 맡긴 포켓몬이에요'), Text.gray('데려오려면 목장에서 먼저 꺼내 주세요')] }
    else if (cur.length > j) { p.mid(x + 23, y + 30, '없어요', CV_C.gray); if (p.hit(x, y, 47, 66)) p.tip = [Text.of('이 포켓몬은 파티와 PC에 없어요')] }
  }
  let off = !cur.length
  p.btn(105, 168, 58, 20, '파티 저장', CV_C.head, CV_C.on, CV_C.trim); p.btn(166, 168, 34, 20, '비우기', 0xFF783038 | 0, 0xFF984048 | 0, CV_C.red, off); p.btn(203, 168, 52, 20, '불러오기', 0xFF468C3C | 0, 0xFF5AAA4C | 0, CV_C.green, off)
  p.end()
}
function psClick(mx, my) {
  mx -= Math.floor((Client.window.guiScaledWidth - PS_W) / 2); my -= Math.floor((Client.window.guiScaledHeight - PS_H) / 2)
  let i = [0, 1, 2, 3, 4].find((k) => mx >= 5 && mx < 101 && my >= 20 + k * 34 && my < 52 + k * 34), b = PS_BTN.find((q) => mx >= q.x && mx < q.x + q.w && my >= 168 && my < 188)
  if (i === undefined && (!b || (b.a != 'save' && !psS.l[psI].length))) return false
  Client.player.playSound('ui.button.click', 0.4, 1)
  if (b) Client.player.sendData('cv_preset', { a: b.a, i: psI }); else { psI = i; psS.m = '' }
  return true
}
NetworkEvents.dataReceived('cv_preset', (event) => {
  let d = event.data
  psS = { l: JSON.parse(String(d.getString('l'))), m: String(d.getString('m')), ok: d.getInt('ok') }
  if (psWin && Client.screen == psWin) return // 이미 열려 있으면 내용만 바꿔요
  psI = 0
  psWin = new JavaAdapter(Java.loadClass('net.minecraft.client.gui.screens.Screen'), {
    render: (g, mx, my, t) => psDraw(g, mx, my),
    mouseClicked: (mx, my, b) => b == 0 && psClick(mx, my),
    isPauseScreen: () => false
  }, Text.of('파티 프리셋'))
  Client.setScreen(psWin)
})
