// 상인 초대장과 거주지 (동작은 server_scripts/merchants.js, 그림·모델은 assets/kubejs)
const MC_TYPES = ['pokemon', 'seed', 'general', 'book', 'carpenter']
StartupEvents.registry('item', (event) => {
  for (let k of MC_TYPES) event.create(`kubejs:merchant_ticket_${k}`).texture(`kubejs:item/merchant_ticket_${k}`).maxStackSize(1)
  event.create('kubejs:celine_hat').maxStackSize(1) // 책 상인이 쓰는 모자 (모델: assets, gen_hat)
  event.create('kubejs:toby_hat').maxStackSize(1) // 목수 상인의 털모자와 귀에 꽂은 연필
  // 마을 회관 "완벽" 퀘스트 보상
  event.create('kubejs:valley_medal').texture('kubejs:item/valley_medal').maxStackSize(1).glow(true).rarity('epic')
})
StartupEvents.registry('block', (event) => {
  for (let k of MC_TYPES) event.create(`kubejs:merchant_home_${k}`).woodSoundType().mapColor('wood').hardness(1).resistance(3600000).box(1, 0, 1, 15, 3, 15).notSolid().item((i) => i.maxStackSize(1))
})
