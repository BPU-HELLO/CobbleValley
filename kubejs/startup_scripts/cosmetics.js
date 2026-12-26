// 치장품 목록. 더 넣을 때: 발자국·칭호는 여기에 한 줄 + 그림 kubejs/assets/kubejs/textures/item/(trail_ 또는 title_ + 이름).png + 이름은 lang/ko_kr.json, en_us.json
// 다른 모드의 모자·인형 같은 물건은 prizes.js 의 목록에만 더하면 돼요
// 발자국: [이름, 입자들(여러 개면 번갈아), 한 번에 나오는 수]
global.CV_TRAILS = {
  petal: ['꽃잎 발자국', ['cherry_leaves'], 2],
  heart: ['하트 발자국', ['heart'], 1],
  star: ['반짝별 발자국', ['end_rod'], 2],
  note: ['음표 발자국', ['note'], 1],
  snow: ['눈송이 발자국', ['snowflake'], 3],
  rainbow: ['무지개 발자국', ['1.0,0.3,0.3', '1.0,0.6,0.2', '1.0,0.9,0.3', '0.4,0.9,0.4', '0.3,0.6,1.0', '0.7,0.4,1.0'].map((c) => `dust{color:[${c}],scale:2.0}`), 4]
}
// 칭호: [글자, 색]
global.CV_TITLES = {
  sprout: ['새싹 농부', '#96F078'],
  berry: ['딸기 농부', '#FF96BE'],
  ranch: ['목장 친구', '#FFC878'],
  angler: ['강태공', '#82C8FF'],
  miner: ['광산 대장', '#D2D6DC'],
  star: ['별 수집가', '#D6AAFF'],
  champion: ['밸리 챔피언', '#FFD682'], // 챔피언을 이겨야 받아요 (경품에는 안 나와요)
  tower: ['탑의 주인', '#C88CFF'] // 배틀타워를 처음 완주하면 받아요 (경품에는 안 나와요)
}
StartupEvents.registry('item', (event) => {
  for (let k in global.CV_TRAILS) event.create('kubejs:trail_' + k).texture('kubejs:item/trail_' + k).rarity('uncommon').maxStackSize(16)
  for (let k in global.CV_TITLES) event.create('kubejs:title_' + k).texture('kubejs:item/title_' + k).rarity('uncommon').maxStackSize(16)
})
