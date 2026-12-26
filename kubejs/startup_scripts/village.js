// 마을 게시판: 만난 상인들이 아침마다 부탁 세 개를 해요. 들어주면 돈과 호감도를 받고, 하트가 찰 때마다 선물을 받아요
// 누르기: server_scripts/village.js, 창 그림: client_scripts/village.js
StartupEvents.registry('block', (event) => {
  event.create('kubejs:village_board', 'cardinal').woodSoundType().mapColor('wood').hardness(1.5).box(0, 0, 6, 16, 16, 10).notSolid()
})
// 부탁: [물건, 개수, 코그(안 적으면 출하 값의 1.3배)] 또는 ['type:타입', 0, 코그] = 그 타입 포켓몬 보여 주기. 줄을 더하거나 빼도 돼요
global.CV_ASK = {
  seed: { n: '씨앗 상인 마일로', small: ['minecraft:bone_meal', 16], big: ['numismatics:sun', 3], l: [['minecraft:wheat', 10], ['minecraft:carrot', 15], ['minecraft:potato', 15], ['minecraft:beetroot', 12], ['minecraft:pumpkin', 5], ['farm_and_charm:corn', 10], ['farm_and_charm:strawberry', 12], ['farm_and_charm:lettuce', 10], ['farmersdelight:tomato', 10], ['farmersdelight:cabbage', 6], ['farmersdelight:rice', 15], ['farm_and_charm:oat', 8]] },
  pokemon: { n: '포켓몬 상인 오스카', small: ['cobblemon:ultra_ball', 3], big: ['cobblemon:master_ball', 1], l: ['water', 'fire', 'grass', 'electric', 'ground', 'rock', 'bug', 'normal', 'flying', 'poison'].map((t) => ['type:' + t, 0, 3]).concat([['cobblemon:oran_berry', 6], ['cobblemon:sitrus_berry', 4], ['cobblemon:red_apricorn', 5], ['cobblemon:blue_apricorn', 5], ['cobblemon:yellow_apricorn', 5]]) },
  general: { n: '잡화 상인 행크', small: ['numismatics:crown', 1], big: ['numismatics:sun', 3], l: [['farm_and_charm:butter', 3], ['minecraft:egg', 10], ['minecraft:honey_bottle', 4], ['minecraft:cod', 6], ['minecraft:salmon', 5], ['minecraft:coal', 20], ['minecraft:redstone', 16], ['minecraft:bread', 6], ['minecraft:apple', 10]] },
  book: { n: '책 상인 셀린', small: ['minecraft:experience_bottle', 8], big: ['numismatics:sun', 3], l: [['minecraft:amethyst_shard', 12], ['minecraft:lapis_lazuli', 16], ['minecraft:feather', 8], ['minecraft:leather', 8], ['minecraft:quartz', 12], ['minecraft:paper', 16, 3], ['minecraft:ink_sac', 6, 3]] },
  carpenter: { n: '목수 상인 토비', small: ['numismatics:crown', 1], big: ['numismatics:sun', 3], l: [['minecraft:oak_log', 32, 4], ['minecraft:spruce_log', 32, 4], ['minecraft:birch_log', 32, 4], ['minecraft:stone_bricks', 32, 4], ['minecraft:bricks', 16, 4], ['minecraft:glass', 16, 3], ['minecraft:iron_ingot', 8, 4], ['minecraft:clay_ball', 24, 3]] }
}
global.CV_TYPE_KO = { water: '물', fire: '불꽃', grass: '풀', electric: '전기', ground: '땅', rock: '바위', bug: '벌레', normal: '노말', flying: '비행', poison: '독' }
global.CV_ASK_N = 3 // 하루 부탁 수
global.CV_ASK_HEART = 2 // 하트 하나에 필요한 부탁 수 (하트는 다섯 개)
global.vbCog = (r) => r[2] || Math.max(2, Math.ceil((global.SHIP.prices[r[0]] || 0) * r[1] * 1.3 / 64))
global.vbKeys = (pl) => Object.keys(global.CV_ASK).filter((k) => !!pl.stages.has('cv_met_' + k))
