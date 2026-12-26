// 배틀 중 상성표: 배틀 화면에서 H 로 켜고 꺼요 (자료: startup_scripts/battle_chart.js)
// shortcut: 특성과 테라스탈은 계산하지 않고, 여러 마리가 나오면 첫째만 보여요
const CH_KO = { normal: '노말', fire: '불꽃', water: '물', grass: '풀', electric: '전기', ice: '얼음', fighting: '격투', poison: '독', ground: '땅', flying: '비행', psychic: '에스퍼', bug: '벌레', rock: '바위', ghost: '고스트', dragon: '드래곤', dark: '악', steel: '강철', fairy: '페어리' }
const CH_KEYS = Object.keys(CH_KO) // types.png 의 순서와 같아요
// 창 색: 나무판. 배틀타워와 게시판도 이 색을 써요
const CV_C = { gold: 0xFFFFDC8A | 0, trim: 0xFFE0A050 | 0, bg: 0xFF6B4527 | 0, head: 0xFF85562F | 0, dark: 0xFF2E1B0E | 0, row: 0xFF5A381F | 0, on: 0xFF7E5028 | 0, white: 0xFFFFF4DC | 0, gray: 0xFFD8BC94 | 0, green: 0xFFB4F08C | 0, red: 0xFFFF9C8C | 0 }
let chOn = false, chItems = {}

// 새 창들이 같이 쓰는 그리기 도구 (상성표, 파티 프리셋, 도움말)
function cvPen(g, X, Y, mx, my) {
  const F = Client.font, RL = Java.loadClass('net.minecraft.resources.ResourceLocation')
  let p = { tip: null }
  p.box = (x, y, w, h, c, line) => { if (line) g['fill(int,int,int,int,int)'](X + x, Y + y, X + x + w, Y + y + h, line); let o = line ? 1 : 0; g['fill(int,int,int,int,int)'](X + x + o, Y + y + o, X + x + w - o, Y + y + h - o, c) }
  p.wd = (t) => F['width(java.lang.String)'](t)
  p.txt = (x, y, t, c) => g['drawString(net.minecraft.client.gui.Font,java.lang.String,int,int,int,boolean)'](F, t, X + x, Y + y, c, true)
  p.mid = (x, y, t, c) => p.txt(x - Math.floor(p.wd(t) / 2), y, t, c)
  p.cut = (t, w) => F['plainSubstrByWidth(java.lang.String,int)'](t, w)
  p.hit = (x, y, w, h) => mx >= X + x && mx < X + x + w && my >= Y + y && my < Y + y + h
  p.img = (id, x, y, w, h, u, uw, uh, tw, th) => g['blit(net.minecraft.resources.ResourceLocation,int,int,int,int,float,float,int,int,int,int)'](RL.parse(id), X + x, Y + y, w, h, u, 0, uw, uh, tw, th)
  p.item = (it, x, y, z) => { let s = g.pose(); s.pushPose(); s.translate(X + x, Y + y, 0); s.scale(z / 16, z / 16, z / 16); g['renderItem(net.minecraft.world.item.ItemStack,int,int)'](it, 0, 0); s.popPose() }
  p.frame = (w, h, t, r, rc) => { p.box(0, 0, w, h, CV_C.trim, CV_C.dark); p.box(2, 2, w - 4, h - 4, CV_C.bg); p.box(2, 2, w - 4, 14, CV_C.head); p.box(2, 16, w - 4, 1, CV_C.trim); p.txt(8, 5, t, CV_C.gold); p.txt(w - 7 - p.wd(r), 5, r, rc) }
  p.btn = (x, y, w, h, t, c, hot, line, off) => { p.box(x, y, w, h, off ? CV_C.row : p.hit(x, y, w, h) ? hot : c, off ? CV_C.gray : line); p.mid(x + Math.floor(w / 2), y + Math.floor((h - 8) / 2), t, off ? CV_C.gray : CV_C.white) }
  p.end = () => { if (p.tip) g['renderComponentTooltip(net.minecraft.client.gui.Font,java.util.List,int,int)'](F, p.tip, mx, my) }
  return p
}
// 포켓몬 그림이 되는 아이템. s = 'cobblemon:pikachu|shiny,male'
function cvMon(s) {
  if (!chItems[s]) { let a = s.split('|'); chItems[s] = Item.of(`cobblemon:pokemon_model[cobblemon:pokemon_item={species:"${a[0]}",aspects:[${a[1].split(',').filter((x) => x).map((x) => `"${x}"`).join()}]}]`) }
  return chItems[s]
}

// 지금 나와 있는 [상대, 나]. 구경할 때는 첫째 편을 나로 봐요
function chMons() {
  let b = Java.loadClass('com.cobblemon.mod.common.client.CobblemonClient').INSTANCE.getBattle(), me = String(Client.player.uuid)
  if (!b) return null
  let mine = (s) => { let r = false; s.getActors().forEach((a) => { if (String(a.getUuid()) == me) r = true }); return r }
  let first = (s) => {
    let r = null
    s.getActors().forEach((a) => a.getActivePokemon().forEach((x) => {
      let q = x.getBattlePokemon(); if (r || !q) return
      let sp = q.getSpecies(), as = q.getProperties().getAspects(), types = [], al = []
      sp.getForm(as).getTypes().forEach((t) => types.push(String(t.getName()).toLowerCase())); as.forEach((v) => al.push(String(v)))
      r = { n: q.getDisplayName().string, t: types.filter((t) => CH_KO[t]), s: `${sp.getResourceIdentifier()}|${al.join()}` }
    }))
    return r
  }
  let s1 = b.getSide1(), s2 = b.getSide2()
  return mine(s2) ? [first(s1), first(s2)] : [first(s2), first(s1)]
}
function chDraw(g, mx, my) {
  let L = chMons(); if (!L) return
  let p = cvPen(g, Math.floor((g.guiWidth() - 250) / 2), Math.max(2, Math.min(52, Math.floor((g.guiHeight() - 150) / 2))), mx, my)
  let icon = (t, x, y, z) => { p.img('cobblemon:textures/gui/types.png', x, y, z, z, CH_KEYS.indexOf(t) * 36, 36, 36, 648, 36); if (p.hit(x, y, z, z)) p.tip = [Text.of(CH_KO[t])] }
  p.box(0, 0, 250, 150, CV_C.dark, CV_C.trim); p.box(2, 2, 246, 146, CV_C.bg)
  L.forEach((m, k) => {
    let y = 4 + k * 72
    p.box(4, y, 242, 70, CV_C.row); p.box(7, y + 3, 62, 64, CV_C.dark, CV_C.trim)
    if (!m) { p.txt(80, y + 30, '아직 나오지 않았어요', CV_C.gray); return }
    p.item(cvMon(m.s), 20, y + 6, 36); p.mid(38, y + 44, p.cut(m.n, 58), CV_C.white)
    m.t.forEach((t, j) => icon(t, 38 - m.t.length * 7 + j * 14, y + 53, 12))
    ;[[k ? '조심해요' : '잘 통해요', k ? CV_C.red : CV_C.green, (v) => v > 1], [k ? '덜 아파요' : '덜 통해요', CV_C.gold, (v) => v > 0 && v < 1], [k ? '안 아파요' : '안 통해요', CV_C.gray, (v) => v == 0]].forEach((r, i) => {
      let yy = y + 4 + i * 22, l = CH_KEYS.map((a) => [global.cvEff(a, m.t), a]).filter((q) => r[2](q[0]))
      l.sort((a, b) => i ? a[0] - b[0] : b[0] - a[0]) // 4배와 ¼이 맨 앞
      let st = Math.min(17, Math.floor(128 / Math.max(l.length, 1))), z = st < 14 ? 11 : 13
      p.txt(74, yy + 5, r[0], r[1])
      l.forEach((q, j) => { icon(q[1], 113 + j * st, yy + 1, z); if (q[0] == 4 || q[0] == 0.25) p.mid(119 + j * st, yy + 12, q[0] == 4 ? '4배' : '¼', CV_C.white) })
      if (!l.length) p.txt(113, yy + 5, '없어요', CV_C.gray)
    })
  })
  p.end()
}
const chBattle = (s) => s instanceof Java.loadClass('com.cobblemon.mod.common.client.gui.battle.BattleGUI')
global.CV_UI.draw = (s, g, mx, my) => { if (chOn && chBattle(s)) chDraw(g, mx, my) }
global.CV_UI.key = (k) => {
  if (k == 72 && chBattle(Client.screen)) { chOn = !chOn; Client.player.playSound('ui.button.click', 0.4, 1) }
  if (k == 73) hpKey()
}
