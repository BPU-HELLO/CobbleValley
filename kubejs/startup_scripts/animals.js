// priority: 90
// 동물 호감도 표 (썬셋 밸리 표). 움직임은 server_scripts/animals.js, 보이는 창은 client_scripts/animals.js
//  gifts: [아이템(여러 개면 그중 하나), 개수, 확률, 몇 칸부터, 별 품질]
//  milk: 우유통으로 짤 때 [작은 것, 큰 것, 며칠에 한 번], tier: 기분이 나빠지는 정도, cold: 추운 곳을 좋아함
const AN_TRUF = ['kubejs:truffle', 1, 0.3, 4, 1], AN_WOOL = ['kubejs:fine_wool', 1, 0.5, 4, 1]
const AN_COW = ['kubejs:milk', 'kubejs:large_milk', 1], AN_SHEEP = ['kubejs:sheep_milk', 'kubejs:large_sheep_milk', 2], AN_BUF = ['kubejs:buffalo_milk', 'kubejs:large_buffalo_milk', 1]
global.ANIMALS = {
  'minecraft:cow': { milk: AN_COW },
  'minecraft:goat': { tier: 1.5, milk: ['kubejs:goat_milk', 'kubejs:large_goat_milk', 1] },
  'minecraft:sheep': { milk: AN_SHEEP, gifts: [AN_WOOL] },
  'minecraft:pig': { tier: 1.25, gifts: [AN_TRUF] },
  'minecraft:mooshroom': { tier: 1.25, milk: AN_COW, gifts: [AN_TRUF, [['minecraft:red_mushroom_block', 'minecraft:brown_mushroom_block'], 8, 0.04, 8]] },
  'meadow:wooly_cow': { tier: 1.25, milk: AN_COW, warped: ['kubejs:warped_milk', 'kubejs:large_warped_milk', 2] },
  'meadow:water_buffalo': { tier: 1.25, milk: AN_BUF },
  'wildernature:bison': { tier: 1.25, milk: AN_BUF },
  'buzzier_bees:moobloom': { tier: 1.5, milk: ['kubejs:amethyst_milk', 'kubejs:large_amethyst_milk', 1], gifts: [['betterarcheology:growth_totem', 1, 0.05, 10]] },
  'wildernature:minisheep': { tier: 1.25, milk: AN_SHEEP, gifts: [['kubejs:fine_wool', 1, 1, 6, 1]] },
  'species:mammutilation': { tier: 1.5, cold: 1, milk: ['species:ichor_bottle', 'species:ichor_bottle', 2] },
  'windswept:frostbiter': { tier: 1.5, cold: 1, milk: AN_COW, gifts: [['windswept:frozen_branch', 1, 0.15, 5, 1], ['betterarcheology:artifact_shards', 12, 1, 10]] },
  'minecraft:squid': { milk: ['minecraft:ink_sac', 'minecraft:ink_sac', 1], gifts: [['crabbersdelight:raw_squid_tentacles', 1, 0.2, 5, 1], ['supplementaries:antique_ink', 1, 0.1, 8]] },
  'minecraft:glow_squid': { milk: ['minecraft:glow_ink_sac', 'minecraft:glow_ink_sac', 1], gifts: [['crabbersdelight:raw_glow_squid_tentacles', 1, 0.1, 5, 1], ['supplementaries:antique_ink', 2, 0.1, 8]] },
  'minecraft:chicken': { bird: 1, gifts: [['kubejs:large_egg', 1, 1, 4, 1]] },
  'untitledduckmod:duck': { bird: 1, gifts: [['kubejs:large_duck_egg', 1, 1, 4, 1]] },
  'untitledduckmod:goose': { bird: 1, tier: 1.25, gifts: [['kubejs:large_goose_egg', 1, 1, 4, 1]] },
  'autumnity:turkey': { bird: 1, tier: 1.25, gifts: [['kubejs:large_turkey_egg', 1, 1, 4, 1], ['windswept:elder_feather', 1, 0.2, 8, 1]] },
  'species:wraptor': { bird: 1, tier: 1.5, gifts: [['species:wraptor_egg', 2, 1, 2, 1]] },
  'etcetera:chapple': { bird: 1, tier: 1.5, gifts: [['minecraft:apple', 4, 1, 4, 1]] },
  'minecraft:rabbit': { tier: 1.25, gifts: [['kubejs:fine_wool', 1, 0.33, 3, 1], ['minecraft:rabbit_foot', 1, 0.16, 5, 1]] },
  'wildernature:deer': { gifts: [[['kubejs:dried_sweet_berries', 'kubejs:dried_foul_berries', 'kubejs:dried_wild_berries', 'kubejs:dried_strawberry', 'kubejs:dried_glow_berries'], 6, 0.25, 3]] },
  'wildernature:raccoon': { tier: 1.25, gifts: [[['vinery:rotten_cherry', 'farmersdelight:rotten_tomato', 'aquaculture:tin_can', 'betterarcheology:unidentified_artifact'], 1, 0.5, 3]] },
  'wildernature:squirrel': { tier: 1.25, gifts: [['minecraft:cocoa_beans', 4, 0.25, 6, 1], [['minecraft:sweet_berries', 'minecraft:glow_berries', 'windswept:wild_berries', 'autumnity:foul_berries'], 16, 1, 2, 1]] },
  'crittersandcompanions:red_panda': { tier: 1.25, gifts: [['minecraft:emerald', 3, 0.3, 3], ['minecraft:diamond', 1, 0.1, 10]] },
  'minecraft:panda': { tier: 1.25, gifts: [[['atmospheric:orange', 'minecraft:apple', 'vinery:cherry', 'minecraft:melon_slice'], 2, 0.75, 2, 1]] },
  'minecraft:frog': { gifts: [['kubejs:sap', 8, 0.3, 1], ['crabbersdelight:raw_frog_leg', 4, 0.1, 5, 1], [['minecraft:ochre_froglight', 'minecraft:verdant_froglight', 'minecraft:pearlescent_froglight'], 8, 0.25, 5]] },
  'crittersandcompanions:shima_enaga': { bird: 1, tier: 1.5, gifts: [['atmospheric:currant', 8, 1, 2, 1], ['vinery:cherry', 1, 0.65, 4, 1], ['windswept:wild_berries', 1, 0.1, 10, 1]] },
  'minecraft:bat': { gifts: [['vinery:cherry', 2, 0.15, 4, 1], ['atmospheric:passion_fruit', 2, 0.1, 8, 1], [['minecraft:apple', 'atmospheric:orange', 'minecraft:melon_slice'], 3, 1, 2, 1]] },
  'autumnity:snail': { gifts: [['autumnity:snail_shell_piece', 2, 1, 3], ['farm_and_charm:strawberry', 5, 1, 6, 1]] },
  'minecraft:turtle': { tier: 1.25, gifts: [['minecraft:turtle_egg', 2, 0.25, 5, 1], ['crittersandcompanions:dragonfly_wing', 1, 0.1, 9], ['minecraft:glow_berries', 3, 0.12, 10, 1]] },
  'minecraft:sniffer': { gifts: [['betterarcheology:artifact_shards', 6, 1, 5], ['minecraft:sniffer_egg', 1, 0.25, 5, 1]] },
  'snuffles:snuffle': { cold: 1, gifts: [AN_WOOL, ['minecraft:packed_ice', 4, 0.2, 7]] },
  'species:goober': { tier: 1.5, gifts: [['species:petrified_egg', 1, 0.25, 5, 1]] },
  'species:cruncher': { tier: 1.5, gifts: [['minecraft:bone', 4, 0.4, 1], ['etcetera:raw_bismuth', 4, 0.25, 5], ['quark:dragon_scale', 1, 0.04, 7, 1], ['species:cruncher_egg', 1, 0.15, 8, 1]] },
  'atmospheric:cochineal': { gifts: [['atmospheric:carmine_husk', 8, 1, 1], ['atmospheric:dragon_fruit', 4, 0.5, 6, 1]] }
}
// 반려동물: 먹이 걱정이 없고, 10칸이 되면 선물을 한 번 줘요
global.PETS = {
  'minecraft:wolf': ['simplehats:longfoxears', 'betterarcheology:wolf_fossil'], 'minecraft:cat': ['simplehats:nekoears', 'betterarcheology:ocelot_fossil'],
  'minecraft:horse': ['minecraft:golden_horse_armor'], 'minecraft:axolotl': ['simplehats:axolotl_on_head'], 'minecraft:allay': ['simplehats:chi_ears'], 'minecraft:polar_bear': ['simplehats:teddy_bear'],
  'quark:shiba': ['simplehats:eevee_ears'], 'quark:foxhound': ['simplehats:fireworks'], 'wildernature:hedgehog': ['simplehats:sonichood'], 'wildernature:dog': ['betterarcheology:sheep_fossil'],
  'crittersandcompanions:ferret': ['crittersandcompanions:jumping_spider_spawn_egg'], 'buzzier_bees:grizzly_bear': ['buzzier_bees:honey_lamp']
}
// 7칸부터 쓰다듬을 때 하루 최대 1개: [아이템, 확률, 몇 칸부터, 어떤 동물]
global.ANIMAL_GIFTS = [['cobblemon:friend_ball', 0.05, 7, 'all'], ['cobblemon:exp_candy_s', 0.04, 7, 'all'], ['cobblemon:moomoo_milk', 0.08, 7, 'milk'], ['cobblemon:silk_scarf', 0.02, 7, 'kubejs:fine_wool'], ['cobblemon:lucky_egg', 0.01, 7, 'bird'], ['cobblemon:soothe_bell', 0.02, 10, 'all']]
global.RANCH_GUEST = { chance: 0.1, need: 5, hearts: 7 } // 목장 손님: 확률, 친한 동물 몇 마리, 몇 칸
