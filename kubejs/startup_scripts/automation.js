// priority: -20
// 자동 기계 5개, 동물 아이템 3개, 장인 기계 강화 9개, 넓은 괭이 강화서 등록. 움직임은 server_scripts/automation.js
// 범위(칸), 몇 틱마다 일하는지. fuel: 한 번 일할 때 레드스톤 가루 1개 (전기 타입 포켓몬이 8칸 안에 있으면 공짜)
global.AUTO = {
  feeding_trough: { ko: '먹이통', r: 6, tick: 300, box: [0, 0, 3, 16, 12, 13], say: ['동물 사료를 넣어 두면 13×13칸 안의 가축을 매일 먹여요.', '우클릭하면 사료 칸이 열려요. 호퍼로도 채울 수 있어요.'] },
  auto_grabber: { ko: '자동 채집기', r: 5, tick: 200, fuel: 1, up: 'kubejs:magic_shears', box: [1, 0, 1, 15, 16, 15], say: ['11×11칸 안의 가축에게서 우유와 특산물을 거둬요.', '오늘 쓰다듬은 동물부터 거두고, 낮 12시가 지나면 모두 거둬요.', '마법 가위를 달면 고기와 가죽도 거둬요.'] },
  auto_petter: { ko: '자동 쓰다듬기 기계', r: 2, tick: 200, box: [2, 0, 2, 14, 16, 14], say: ['아침 7시에 5×5칸 안의 동물을 쓰다듬어요.', '호감도는 손으로 할 때의 절반만 올라요.'] },
  fish_pond_basket: { ko: '물고기 연못 바구니', r: 1, tick: 300, fuel: 1, up: 'minecraft:bucket', box: [1, 0, 1, 15, 10, 15], say: ['바로 둘레(3×3칸)의 연못에서 어란을 거둬요.', '양동이를 달면 10마리가 찬 연못에서 물고기도 한 마리씩 꺼내요.'] },
  artisan_hopper: { ko: '장인 호퍼', r: 3, tick: 100, fuel: 1, box: [0, 0, 0, 16, 16, 16], say: ['7×7칸 안의 장인 기계에 위 상자의 재료를 넣어요.', '다 된 물건은 아래 상자에 모아요.'] }
}
// 장인 기계 강화: 기계 → [아이템, 이름, 값(썬), 설명]
global.MACH_UP = {
  preserves_jar: ['kubejs:stone_hand', '석재 손', 8, '재료가 5개에서 3개로 줄어요.'],
  dehydrator: ['kubejs:cordyceps', '동충하초', 8, '말린 버섯이 두 배로 나와요.'],
  mayonnaise_machine: ['kubejs:enkephalin', '엔케팔린', 8, '5% 확률로 천상의 마요네즈가 나와요.'],
  seed_maker: ['kubejs:ancient_cog', '고대 톱니바퀴', 8, '5% 확률로 횃불꽃 씨앗을 더 줘요.'],
  loom: ['kubejs:tiny_gnome', '작은 노움', 8, '25% 확률로 천을 하나 더 줘요.'],
  crystalarium: ['kubejs:black_opal', '검은 오팔', 16, '10% 확률로 보석을 하나 더 줘요.'],
  fish_smoker: ['kubejs:ancient_roe', '고대 어란', 24, '훈제 생선이 두 배로 나와요.'],
  aging_cask: ['kubejs:broken_clock', '고장난 시계', 24, '숙성 시간이 절반으로 줄어요.'],
  recycling_machine: ['kubejs:recycled_core', '재활용된 코어', 24, '나오는 물건이 두 배가 돼요.']
}
// 우정의 목걸이 선물: [아이템, 비율]
global.NECK_GIFTS = [['cobblemon:rare_candy', 5], ['cobblemon:fire_stone', 1], ['cobblemon:water_stone', 1], ['cobblemon:thunder_stone', 1], ['cobblemon:leaf_stone', 1], ['numismatics:neptunium_coin', 1]]
// 동물 과자가 나오는 확률: 연못 부탁, 낚시, 다 자란 작물 1칸
global.CRACKER = { pond: 0.05, fish: 0.005, farm: 0.0005 }
global.FARM_GIFTS.push(['kubejs:animal_cracker', 1, global.CRACKER.farm])
global.MINE_UPGRADE = 0.15 // 해골 광산 보물 상자에서 기계 강화 아이템이 나올 확률

const AU_BOOL = Java.loadClass('net.minecraft.world.level.block.state.properties.BooleanProperty'), AU_ON = AU_BOOL.create('on')
StartupEvents.registry('block', (event) => {
  for (let id of Object.keys(global.AUTO)) {
    let a = global.AUTO[id], b = event.create(`kubejs:${id}`, 'cardinal')
    if (id == 'feeding_trough' || id == 'fish_pond_basket') b.woodSoundType(); else b.soundType('copper')
    b.hardness(2).resistance(6).notSolid().tagBlock('minecraft:mineable/axe').tagBlock('minecraft:mineable/pickaxe').box(a.box[0], a.box[1], a.box[2], a.box[3], a.box[4], a.box[5])
    b.property(AU_ON).defaultState((s) => { s.set(AU_ON, false) }).placementState((s) => { s.set(AU_ON, false) })
    if (id != 'feeding_trough') b.rightClick(() => {})
    b.blockEntity((be) => {
      if (id == 'feeding_trough') { be.inventory('inventory', ['up', 'down', 'north', 'south', 'west', 'east'], 9, 1, (st) => String(st.id) == 'kubejs:animal_feed'); be.rightClickOpensInventory('inventory') }
      be.enableSync(); be.serverTicking(); be.tickFrequency(a.tick)
    })
    b.parentModel(`kubejs:block/machine/${id}`)
  }
})
StartupEvents.registry('item', (event) => {
  let add = (id, rare) => event.create(id).texture(id.replace(':', ':item/')).rarity(rare)
  add('kubejs:magic_shears', 'rare').unstackable()
  add('kubejs:friendship_necklace', 'epic').maxStackSize(16)
  add('kubejs:animal_cracker', 'rare')
  for (let k of Object.keys(global.MACH_UP)) add(global.MACH_UP[k][0], 'rare').maxStackSize(16)
  for (let n of [1, 2]) add(`kubejs:wide_hoe_${n}`, 'rare').maxStackSize(16)
  add('kubejs:supreme_mayonnaise', 'epic').food((f) => f.nutrition(12).saturation(1).alwaysEdible().effect('farmersdelight:nourishment', 12000, 0, 1)).useAnimation('drink')
})
global.SHIP.cats.artisan['kubejs:supreme_mayonnaise'] = 9999; global.SHIP.prices['kubejs:supreme_mayonnaise'] = 9999; global.SHIP.catOf['kubejs:supreme_mayonnaise'] = 'artisan'
