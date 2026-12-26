// 경품 티켓: 우클릭하면 묶음을 비율대로 고르고, 그 안에서 하나를 뽑아요
// 묶음: [비율, [[아이템, 개수, 묶음 안 비율(안 쓰면 1)], ...]] — 치장품은 맞는 묶음에 줄만 더하면 돼요
global.CV_PRIZES = [
  [20, ['farmerbrim', 'strawberry_hat', 'flowercrown', 'udder_hat', 'sprout', 'acornhat', 'tanuki_leaf', 'eevee_ears', 'pika_ears', 'summerhat', 'bunnyhat', 'shroomcap'].map((x) => ['simplehats:' + x, 1])],
  [15, ['capybara', 'duck', 'red_panda', 'white_rabbit', 'panda', 'fennec_fox'].map((x) => [`perfectplushies:${x}_plushie`, 1])],
  [15, Object.keys(global.CV_TRAILS).map((x) => ['kubejs:trail_' + x, 1])],
  [10, Object.keys(global.CV_TITLES).filter((x) => x != 'champion' && x != 'tower').map((x) => ['kubejs:title_' + x, 1])],
  [15, [['cobblemon:ultra_ball', 5, 6], ['cobblemon:exp_candy_l', 2, 5], ['cobblemon:rare_candy', 2, 4]]],
  [10, [['simplehats:hatbag_common', 1, 10], ['simplehats:hatbag_uncommon', 1, 6], ['simplehats:hatbag_rare', 1, 3], ['simplehats:hatbag_epic', 1, 1]]],
  [10, [['numismatics:crown', 2, 3], ['numismatics:sun', 1, 1]]],
  [5, [['kubejs:book_of_stars', 1], ['kubejs:animal_cracker', 1]]]
]
StartupEvents.registry('item', (event) => { event.create('kubejs:prize_ticket').texture('kubejs:item/prize_ticket').rarity('rare') })
