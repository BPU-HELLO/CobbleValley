// 그림 도움말: I 로 열어요. 한 쪽 = [그림, 제목, 줄, 줄]. 그림은 assets/kubejs/textures/gui/help (416x240)
const HP_W = 300, HP_H = 214
const HP = [
  ['처음이에요', [
    ['첫날 할 일', [['starter', '첫 포켓몬을 골라요', 'M 을 누르면 고르는 창이 나와요.', 'R 을 누르면 포켓몬이 볼에서 나와요.'], ['farm', '밭을 갈고 씨앗을 심어요', '괭이로 땅을 갈고 씨앗을 심어요.', '다 자라면 우클릭해서 거둬요.'], ['quest', '1장 퀘스트를 따라가요', '1장을 끝내면 다른 장이 모두 열려요.', '마지막은 침대에서 하룻밤 자기예요.']]],
    ['퀘스트 보기', [['questlist', 'J 를 누르면 퀘스트가 나와요', '퀘스트북을 우클릭해도 돼요.', '화살표에 마우스를 올려 장을 골라요.'], ['questview', '동그라미를 눌러 보세요', '할 일과 보상이 나와요.', '다 하면 보상을 눌러서 받아요.']]],
    ['돈 벌기', [['bin', '출하함에 넣으면 팔려요', '팔 물건을 출하함에 넣어 두세요.', '다음 날 아침 6시에 동전을 받아요.'], ['season', '제철 작물이 더 비싸요', '제철 작물은 값을 50% 더 받아요.', '동전 64개를 들고 우클릭하면 합쳐져요.']]],
    ['상인 부르기', [['ticket', '퀘스트에서 초대장을 받아요', '포켓몬 5마리를 잡으면 오스카가 와요.', '초대장을 우클릭하면 거주지가 나와요.'], ['merchant', '거주지를 놓으면 상인이 와요', '상인을 우클릭하면 물건을 살 수 있어요.', '거주지를 캐면 다른 곳으로 옮겨요.']]],
    ['마을 게시판', [['board', '상인들의 부탁을 들어줘요', '게시판은 잡화 상인 행크가 팔아요.', '우클릭하면 오늘 부탁 세 개가 나와요.'], ['ask', '가져다주면 친해져요', '물건이 있으면 "주기"가 초록색이 돼요.', '하트가 찰 때마다 선물을 받아요.']]]
  ]],
  ['마을 살이', [
    ['농사와 계절', [['season', '작물마다 좋은 계절이 있어요', '달력을 만들면 지금 계절을 알 수 있어요.', '철이 아니면 천천히 자라요.'], ['water', '스프링클러가 물을 줘요', '주변 밭에 알아서 물을 줘요.', '만드는 법은 E 를 누르고 찾아보세요.']]],
    ['동물 키우기', [['animal', '하루에 한 번 쓰다듬어요', '빈손으로 우클릭하면 친해져요.', '친할수록 좋은 것이 나와요.'], ['trough', '먹이를 챙겨 주세요', '동물 사료를 하루에 한 번 주세요.', '먹이통에 넣어 두면 알아서 먹어요.']]],
    ['장인 기계', [['machine', '재료를 들고 우클릭해요', '아침이 올 때마다 하루씩 지나요.', '남은 날은 기계를 바라보면 나와요.'], ['machdone', '느낌표가 뜨면 다 됐어요', '우클릭해서 꺼내세요.', '그냥 파는 것보다 비싸게 팔려요.']]]
  ]],
  ['포켓몬', [
    ['체육관 순서', [['letter', '퀘스트를 하면 도전장이 와요', '2장을 절반 하면 첫 관장 웅이 불러요.', '도전장을 우클릭하면 도면을 받아요.'], ['gym', '관장 여덟 명, 그다음 챔피언', '이기면 배지를 받아요.', '키울 수 있는 레벨도 올라가요.'], ['chart', '배틀 중에 H 를 눌러 보세요', '어떤 타입이 잘 통하는지 나와요.', '한 번 더 누르면 사라져요.']]],
    ['배틀타워', [['tower', '챔피언을 이기면 갈 수 있어요', '챔피언 탑 1층으로 가세요.', '접수원에게 말을 걸면 돼요.'], ['towerwin', '아홉 명과 이어서 싸워요', '모두 레벨 50으로 싸워요.', '층 보상은 하루에 한 번 받아요.']]],
    ['파티 바꾸기', [['pc', '웅크리고 PC를 우클릭해요', '지금 파티를 다섯 개까지 적어 둬요.', '그냥 우클릭하면 원래 PC가 나와요.'], ['preset', '불러오기 한 번이면 끝', '지금 파티는 PC로 들어가요.', '배틀타워 도전 중에는 못 바꿔요.']]]
  ]]
]
// 왼쪽 목록의 자리: [글, y, 쪽들]. 쪽들이 없으면 묶음 이름
const HP_ROWS = (() => { let r = [], y = 20; HP.forEach((s) => { r.push([s[0], y + 1, null]); y += 11; s[1].forEach((t) => { r.push([t[0], y, t[1]]); y += 14 }); y += 2 }); return r })()
let hpWin = null, hpT = 1, hpP = 0

function hpDraw(g, mx, my) {
  let p = cvPen(g, Math.floor((g.guiWidth() - HP_W) / 2), Math.floor((g.guiHeight() - HP_H) / 2), mx, my), pages = HP_ROWS[hpT][2], q = pages[hpP]
  g['fill(int,int,int,int,int)'](0, 0, g.guiWidth(), g.guiHeight(), 0x90000000 | 0)
  p.frame(HP_W, HP_H, '도움말', `${hpP + 1}/${pages.length}`, CV_C.gray)
  HP_ROWS.forEach((r, i) => {
    if (!r[2]) { p.txt(8, r[1], r[0], CV_C.gray); return }
    let on = i == hpT
    p.box(5, r[1], 76, 13, on ? CV_C.on : p.hit(5, r[1], 76, 13) ? CV_C.head : CV_C.row, on ? CV_C.gold : 0); p.txt(10, r[1] + 3, r[0], on ? CV_C.gold : CV_C.white)
  })
  p.box(85, 20, 210, 122, CV_C.dark, CV_C.trim); p.img(`kubejs:textures/gui/help/${q[0]}.png`, 86, 21, 208, 120, 0, 416, 240, 416, 240)
  p.mid(190, 148, q[1], CV_C.gold); p.mid(190, 161, q[2], CV_C.white); p.mid(190, 173, q[3], CV_C.white)
  p.btn(85, 190, 60, 18, '이전', CV_C.head, CV_C.on, CV_C.trim, hpP == 0); p.btn(235, 190, 60, 18, '다음', 0xFF468C3C | 0, 0xFF5AAA4C | 0, CV_C.green, hpP == pages.length - 1)
}
function hpClick(mx, my) {
  mx -= Math.floor((Client.window.guiScaledWidth - HP_W) / 2); my -= Math.floor((Client.window.guiScaledHeight - HP_H) / 2)
  let t = HP_ROWS.findIndex((r) => r[2] && mx >= 5 && mx < 81 && my >= r[1] && my < r[1] + 13), low = my >= 190 && my < 208, to = low && mx >= 85 && mx < 145 ? hpP - 1 : low && mx >= 235 && mx < 295 ? hpP + 1 : -1
  if (t >= 0) { hpT = t; hpP = 0 } else if (to >= 0 && to < HP_ROWS[hpT][2].length) hpP = to; else return false
  Client.player.playSound('ui.button.click', 0.4, 1)
  return true
}
// I: 열려 있으면 닫고, 아무 창도 없을 때만 열어요 (보던 쪽은 그대로)
function hpKey() {
  if (hpWin && Client.screen == hpWin) { Client.setScreen(null); return }
  if (Client.screen || !Client.player) return
  hpWin = new JavaAdapter(Java.loadClass('net.minecraft.client.gui.screens.Screen'), {
    render: (g, mx, my, t) => hpDraw(g, mx, my),
    mouseClicked: (mx, my, b) => b == 0 && hpClick(mx, my),
    isPauseScreen: () => false
  }, Text.of('도움말'))
  Client.setScreen(hpWin)
}
