// 마을 게시판 창. 서버가 보낸 부탁을 그리고, 누른 줄만 서버에 알려요 (규칙: server_scripts/village.js)
const VB_W = 236, VB_H = 206, VB_X = 182, VB_BW = 44
const VB_C = { trim: 0xFFB07C48 | 0, bg: 0xFF3E2A1C | 0, head: 0xFF543A26 | 0, dark: 0xFF2E1B0E | 0, paper: 0xFFF0E2C4 | 0, old: 0xFFD6C29C | 0, ink: 0xFF463020 | 0, ink2: 0xFF806246 | 0, red: 0xFFC8414F | 0, off: 0xFFA8947C | 0, gold: 0xFFFFD682 | 0, white: 0xFFF4ECDC | 0, gray: 0xFFD8BC94 | 0, green: 0xFF3C7832 | 0 }
const VB_HEART = [[1, 2, 4, 5], [0, 1, 2, 3, 4, 5, 6], [0, 1, 2, 3, 4, 5, 6], [1, 2, 3, 4, 5], [2, 3, 4], [3]]
let vbL = null, vbWin = null
const vbOk = (q) => q.n ? q.have >= q.n : q.have > 0

function vbDraw(g, mx, my) {
  const F = Client.font, RL = Java.loadClass('net.minecraft.resources.ResourceLocation')
  let X = Math.floor((g.guiWidth() - VB_W) / 2), Y = Math.floor((g.guiHeight() - VB_H) / 2), tip = null
  let box = (x, y, w, h, c, line) => { if (line) g['fill(int,int,int,int,int)'](X + x, Y + y, X + x + w, Y + y + h, line); let o = line ? 1 : 0; g['fill(int,int,int,int,int)'](X + x + o, Y + y + o, X + x + w - o, Y + y + h - o, c) }
  let wd = (t) => F['width(java.lang.String)'](t), hit = (x, y, w, h) => mx >= X + x && mx < X + x + w && my >= Y + y && my < Y + y + h
  let txt = (x, y, t, c, sh) => g['drawString(net.minecraft.client.gui.Font,java.lang.String,int,int,int,boolean)'](F, t, X + x, Y + y, c, !!sh)
  let item = (id, x, y) => { let it = Item.of(id); g['renderItem(net.minecraft.world.item.ItemStack,int,int)'](it, X + x, Y + y); if (hit(x, y, 16, 16)) tip = [Text.of(it.hoverName.string)] }
  g['fill(int,int,int,int,int)'](0, 0, g.guiWidth(), g.guiHeight(), 0x90000000 | 0)
  box(0, 0, VB_W, VB_H, VB_C.dark, VB_C.trim); box(2, 2, VB_W - 4, VB_H - 4, VB_C.bg); box(2, 2, VB_W - 4, 14, VB_C.head); box(2, 16, VB_W - 4, 1, VB_C.trim)
  let top = `오늘 끝낸 부탁 ${vbL.filter((q) => q.done).length}/${vbL.length}`
  txt(8, 5, '마을 게시판', VB_C.gold, true); txt(VB_W - 7 - wd(top), 5, top, VB_C.white, true)
  vbL.forEach((q, i) => {
    let y = 20 + 45 * i, ask = global.CV_ASK[q.k], hearts = Math.min(5, Math.floor(q.h / global.CV_ASK_HEART)), type = q.n ? null : global.CV_TYPE_KO[q.id.substring(5)]
    box(6, y, 224, 42, q.done ? VB_C.old : VB_C.paper, VB_C.ink2)
    g['blit(net.minecraft.resources.ResourceLocation,int,int,int,int,float,float,int,int,int,int)'](RL.parse('dialog:textures/portraits/cv_' + q.k + '.png'), X + 10, Y + y + 4, 34, 34, 0, 0, 75, 75, 75, 75)
    txt(49, y + 4, ask.n, VB_C.ink2)
    for (let j = 0; j < 5; j++) VB_HEART.forEach((r, v) => r.forEach((u) => box(134 + j * 9 + u, y + 5 + v, 1, 1, j < hearts ? VB_C.red : VB_C.off)))
    if (hit(133, y + 3, 46, 10)) tip = hearts == 5 ? [Text.of('아주 친한 사이예요')] : [Text.of(`부탁 ${global.CV_ASK_HEART}개마다 하트 하나`), Text.gray(`다음 하트까지 ${global.CV_ASK_HEART - q.h % global.CV_ASK_HEART}개`)]
    txt(49, y + 16, type ? `${type} 타입 포켓몬을 보여 주세요` : `${Item.of(q.id).hoverName.string} ${q.n}개`, VB_C.ink)
    item(type ? 'cobblemon:poke_ball' : q.id, 48, y + 24)
    if (q.done) txt(VB_X + VB_BW / 2 - Math.floor(wd('고마워요!') / 2), y + 17, '고마워요!', VB_C.green)
    else {
      txt(67, y + 29, type ? (vbOk(q) ? '있어요' : '없어요') : `${Math.min(q.have, q.n)}/${q.n}`, vbOk(q) ? VB_C.green : VB_C.red)
      let t = type ? '보여 주기' : '주기', ok = vbOk(q)
      box(VB_X, y + 12, VB_BW, 18, ok ? (hit(VB_X, y + 12, VB_BW, 18) ? 0xFF5AAA4C | 0 : 0xFF468C3C | 0) : 0xFF8C8070 | 0, ok ? 0xFF96E678 | 0 : VB_C.off); txt(VB_X + VB_BW / 2 - Math.floor(wd(t) / 2), y + 17, t, VB_C.white, true)
    }
    txt(100, y + 29, '보상', VB_C.ink2); item('numismatics:cog', 119, y + 24); txt(136, y + 29, String(q.cog), VB_C.ink); txt(150, y + 29, '+호감', VB_C.red)
  })
  box(6, 157, 224, 42, VB_C.dark, VB_C.trim)
  txt(12, 162, '하트가 하나 찰 때마다 선물', VB_C.white, true); txt(12, 174, '다섯 개가 다 차면 큰 선물이에요', VB_C.gray, true); txt(12, 186, '새 부탁은 아침마다 와요', VB_C.gray, true)
  item('kubejs:prize_ticket', 206, 170)
  if (tip) g['renderComponentTooltip(net.minecraft.client.gui.Font,java.util.List,int,int)'](F, tip, mx, my)
}
function vbClick(mx, my) {
  let X = Math.floor((Client.window.guiScaledWidth - VB_W) / 2), Y = Math.floor((Client.window.guiScaledHeight - VB_H) / 2)
  let i = vbL.findIndex((q, j) => !q.done && vbOk(q) && mx >= X + VB_X && mx < X + VB_X + VB_BW && my >= Y + 32 + 45 * j && my < Y + 50 + 45 * j)
  if (i < 0) return false
  Client.player.playSound('ui.button.click', 0.4, 1)
  Client.player.sendData('cv_village', { i: i })
  return true
}
NetworkEvents.dataReceived('cv_village', (event) => {
  vbL = String(event.data.getString('l')).split(',').filter((x) => x).map((x) => { let q = x.split('|'); return { k: q[0], id: q[1], n: +q[2], have: +q[3], cog: +q[4], done: q[5] == '1', h: +q[6] } })
  if (vbWin && Client.screen == vbWin) return // 이미 열려 있으면 내용만 바꿔요
  vbWin = new JavaAdapter(Java.loadClass('net.minecraft.client.gui.screens.Screen'), {
    render: (g, mx, my, t) => vbDraw(g, mx, my),
    mouseClicked: (mx, my, b) => b == 0 && vbClick(mx, my),
    isPauseScreen: () => false
  }, Text.of('마을 게시판'))
  Client.setScreen(vbWin)
})
