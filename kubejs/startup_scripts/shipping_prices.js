// 출하함 가격표 — 숫자만 고치면 돼요. 단위: 스퍼 (동전: 스퍼 1 · 베벨 8 · 스프로킷 16 · 코그 64 · 크라운 512 · 썬 4096)
// 여기 없는 물건은 안 팔리고 출하함에 그대로 남아요.
// 고친 뒤: 서버 관리자 친구 팩 탭에서 올리고, 서버 kubejs 폴더에도 같은 파일을 넣고 서버를 다시 켜요.
global.SHIP = {
  bonus: 0.5, // 제철이면 +50%
  prices: {
    // 기본 작물
    'minecraft:wheat': 1, 'minecraft:carrot': 1, 'minecraft:potato': 1, 'minecraft:beetroot': 1,
    'minecraft:melon_slice': 1, 'minecraft:pumpkin': 4, 'minecraft:sugar_cane': 1, 'minecraft:cocoa_beans': 2,
    'minecraft:sweet_berries': 1, 'minecraft:glow_berries': 2, 'minecraft:apple': 2, 'minecraft:egg': 1,
    'farmersdelight:tomato': 2, 'farmersdelight:cabbage': 3, 'farmersdelight:onion': 2, 'farmersdelight:rice': 1,
    'farm_and_charm:barley': 1, 'farm_and_charm:oat': 1, 'farm_and_charm:corn': 2, 'farm_and_charm:lettuce': 2,
    'farm_and_charm:strawberry': 3, 'farm_and_charm:tomato': 2, 'farm_and_charm:onion': 2,
    'vinery:red_grape': 2, 'vinery:white_grape': 2, 'vinery:cherry': 2,
    'vinery:jungle_grapes_red': 3, 'vinery:jungle_grapes_white': 3, 'vinery:savanna_grapes_red': 3,
    'vinery:savanna_grapes_white': 3, 'vinery:taiga_grapes_red': 3, 'vinery:taiga_grapes_white': 3,
    // 포켓몬 열매·규토리
    'cobblemon:oran_berry': 3, 'cobblemon:cheri_berry': 3, 'cobblemon:chesto_berry': 3, 'cobblemon:pecha_berry': 3,
    'cobblemon:rawst_berry': 3, 'cobblemon:aspear_berry': 3, 'cobblemon:persim_berry': 3, 'cobblemon:leppa_berry': 4,
    'cobblemon:sitrus_berry': 6, 'cobblemon:lum_berry': 8,
    'cobblemon:red_apricorn': 4, 'cobblemon:yellow_apricorn': 4, 'cobblemon:green_apricorn': 4, 'cobblemon:blue_apricorn': 4,
    'cobblemon:pink_apricorn': 4, 'cobblemon:black_apricorn': 4, 'cobblemon:white_apricorn': 4,
    // 요리
    'farmersdelight:cooked_rice': 4, 'farmersdelight:tomato_sauce': 6, 'farmersdelight:mixed_salad': 10,
    'farmersdelight:vegetable_soup': 12, 'farmersdelight:pumpkin_soup': 12, 'farmersdelight:fried_rice': 12,
    'farmersdelight:beef_stew': 14, 'farmersdelight:chicken_soup': 14, 'farmersdelight:hamburger': 16,
    'farmersdelight:ratatouille': 18, 'farmersdelight:stuffed_pumpkin': 24, 'farmersdelight:shepherds_pie': 24,
    'farm_and_charm:farmer_salad': 10, 'farm_and_charm:potato_soup': 10, 'farm_and_charm:goulash': 16,
    'farm_and_charm:oatmeal_with_strawberries': 12, 'farm_and_charm:barley_soup': 10,
    // 가공품 (치즈·포도주)
    'meadow:cheese_slice': 6, 'meadow:goat_cheese_slice': 7, 'meadow:sheep_cheese_slice': 7, 'meadow:buffalo_cheese_slice': 8,
    'meadow:cheese_wheel': 40, 'meadow:goat_cheese_wheel': 48, 'meadow:sheep_cheese_wheel': 48, 'meadow:buffalo_cheese_wheel': 56,
    'vinery:apple_cider': 24, 'vinery:apple_wine': 32, 'vinery:red_wine': 48, 'vinery:cherry_wine': 48, 'vinery:mead': 40,
    'vinery:noir_wine': 64, 'vinery:clark_wine': 64, 'vinery:bolvar_wine': 64, 'vinery:chenet_wine': 64,
    'vinery:solaris_wine': 80, 'vinery:eiswein': 96,
  },
  // 제철 (봄 spring · 여름 summer · 가을 autumn · 겨울 winter). Serene Seasons 씨앗 태그 기준, Let's Do 작물은 직접 정함
  seasons: {
    'minecraft:wheat': ['summer', 'autumn'], 'minecraft:carrot': ['spring', 'autumn'], 'minecraft:potato': ['spring'],
    'minecraft:beetroot': ['autumn'], 'minecraft:melon_slice': ['summer'], 'minecraft:pumpkin': ['autumn'],
    'minecraft:sugar_cane': ['summer'], 'minecraft:cocoa_beans': ['summer'], 'minecraft:sweet_berries': ['spring', 'winter'],
    'farmersdelight:tomato': ['summer'], 'farmersdelight:cabbage': ['autumn', 'winter'], 'farmersdelight:onion': ['spring', 'autumn'],
    'farmersdelight:rice': ['summer', 'autumn'],
    'farm_and_charm:barley': ['summer', 'autumn'], 'farm_and_charm:oat': ['spring', 'autumn'], 'farm_and_charm:corn': ['summer'],
    'farm_and_charm:lettuce': ['spring', 'autumn'], 'farm_and_charm:strawberry': ['spring', 'summer'],
    'farm_and_charm:tomato': ['summer'], 'farm_and_charm:onion': ['spring', 'autumn'],
    'vinery:red_grape': ['autumn'], 'vinery:white_grape': ['autumn'], 'vinery:cherry': ['spring'],
  },
};
