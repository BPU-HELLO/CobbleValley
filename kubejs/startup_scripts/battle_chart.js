// 배틀 중 상성표(H)와 그림 도움말(I)의 키와 타입 자료. 그리는 곳: client_scripts/battle_chart.js, help.js
global.CV_UI = {} // 화면 쪽 파일이 key, draw 를 넣어 둬요
// 공격 타입 -> [2배, 반, 0]
global.CV_TYPES = {
  normal: ['', 'rock steel', 'ghost'], fire: ['grass ice bug steel', 'fire water rock dragon', ''], water: ['fire ground rock', 'water grass dragon', ''],
  grass: ['water ground rock', 'fire grass poison flying bug dragon steel', ''], electric: ['water flying', 'grass electric dragon', 'ground'], ice: ['grass ground flying dragon', 'fire water ice steel', ''],
  fighting: ['normal ice rock dark steel', 'poison flying psychic bug fairy', 'ghost'], poison: ['grass fairy', 'poison ground rock ghost', 'steel'], ground: ['fire electric poison rock steel', 'grass bug', 'flying'],
  flying: ['grass fighting bug', 'electric rock steel', ''], psychic: ['fighting poison', 'psychic steel', 'dark'], bug: ['grass psychic dark', 'fire fighting poison flying ghost steel fairy', ''],
  rock: ['fire ice flying bug', 'fighting ground steel', ''], ghost: ['psychic ghost', 'dark', 'normal'], dragon: ['dragon', 'steel', 'fairy'],
  dark: ['psychic ghost', 'fighting dark fairy', ''], steel: ['ice rock fairy', 'fire water electric steel', ''], fairy: ['fighting dragon dark', 'fire poison steel', '']
}
global.cvEff = (a, types) => {
  let m = 1, has = (i, t) => global.CV_TYPES[a][i].split(' ').indexOf(t) >= 0
  types.forEach((t) => { m *= has(0, t) ? 2 : has(1, t) ? 0.5 : has(2, t) ? 0 : 1 })
  return m
}
if (Platform.isClientEnvironment()) {
  let bad = 0, safe = (f) => { try { f() } catch (x) { if (!bad++) console.error('상성표/도움말 오류: ' + x) } } // 화면마다 도는 코드라 한 번만 적어요
  NativeEvents.onEvent('net.neoforged.neoforge.client.event.InputEvent$Key', (e) => { if (e.getAction() == 1 && global.CV_UI.key) safe(() => global.CV_UI.key(e.getKey())) })
  NativeEvents.onEvent('net.neoforged.neoforge.client.event.ScreenEvent$Render$Post', (e) => { if (global.CV_UI.draw) safe(() => global.CV_UI.draw(e.getScreen(), e.getGuiGraphics(), e.getMouseX(), e.getMouseY())) })
}
