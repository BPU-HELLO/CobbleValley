// priority: 100
// 장인 기계 재료표 (gen_machines.py 가 만들어요). r: 재료 → [완성품, 개수, 날짜, (수액 채취기만) 나뭇잎]
global.MACH = {
  preserves_jar: { ko: '절임통', n: 5, xp: 100, need: '과일, 채소, 어란 중 5개', snd: 'glass', box: [2, 0, 2, 14, 16, 14], r: {
    'minecraft:sweet_berries': ["kubejs:sweet_berries_preserves", 1, 3],
    'autumnity:foul_berries': ["kubejs:foul_berries_preserves", 1, 3],
    'atmospheric:currant': ["kubejs:currant_preserves", 1, 3],
    'atmospheric:yucca_fruit': ["kubejs:yucca_fruit_preserves", 1, 3],
    'minecraft:apple': ["kubejs:apple_preserves", 1, 3],
    'minecraft:chorus_fruit': ["kubejs:chorus_fruit_preserves", 1, 3],
    'farm_and_charm:strawberry': ["kubejs:strawberry_preserves", 1, 3],
    'minecraft:glow_berries': ["kubejs:glow_berries_preserves", 1, 3],
    'vinery:cherry': ["kubejs:cherry_preserves", 1, 3],
    'atmospheric:orange': ["kubejs:orange_preserves", 1, 3],
    'atmospheric:passion_fruit': ["kubejs:passion_fruit_preserves", 1, 3],
    'windswept:wild_berries': ["kubejs:wild_berries_preserves", 1, 3],
    'minecraft:melon_slice': ["kubejs:melon_slice_preserves", 1, 3],
    'farmersdelight:pumpkin_slice': ["kubejs:pumpkin_preserves", 1, 3],
    'atmospheric:aloe_leaves': ["kubejs:aloe_preserves", 1, 3],
    'minecraft:carrot': ["kubejs:carrot_preserves", 1, 3],
    'minecraft:potato': ["kubejs:potato_preserves", 1, 3],
    'minecraft:beetroot': ["kubejs:beetroot_preserves", 1, 3],
    'farm_and_charm:corn': ["kubejs:corn_preserves", 1, 3],
    'farmersdelight:tomato': ["kubejs:tomato_preserves", 1, 3],
    'farm_and_charm:onion': ["kubejs:onion_preserves", 1, 3],
    'veggiesdelight:cauliflower': ["kubejs:cauliflower_preserves", 1, 3],
    'veggiesdelight:bellpepper': ["kubejs:bell_pepper_preserves", 1, 3],
    'veggiesdelight:sweet_potato': ["kubejs:sweet_potato_preserves", 1, 3],
    'veggiesdelight:garlic': ["kubejs:garlic_preserves", 1, 3],
    'veggiesdelight:turnip': ["kubejs:turnip_preserves", 1, 3],
    'veggiesdelight:broccoli': ["kubejs:broccoli_preserves", 1, 3],
    'veggiesdelight:zucchini': ["kubejs:zucchini_preserves", 1, 3],
    'vinery:red_grape': ["kubejs:red_grape_preserves", 1, 3],
    'vinery:jungle_grapes_red': ["kubejs:red_grape_preserves", 1, 3],
    'vinery:savanna_grapes_red': ["kubejs:red_grape_preserves", 1, 3],
    'vinery:taiga_grapes_red': ["kubejs:red_grape_preserves", 1, 3],
    'vinery:white_grape': ["kubejs:white_grape_preserves", 1, 3],
    'vinery:jungle_grapes_white': ["kubejs:white_grape_preserves", 1, 3],
    'vinery:savanna_grapes_white': ["kubejs:white_grape_preserves", 1, 3],
    'vinery:taiga_grapes_white': ["kubejs:white_grape_preserves", 1, 3],
    'kubejs:atlantic_herring_roe': ["kubejs:aged_atlantic_herring_roe", 1, 3],
    'kubejs:pufferfish_roe': ["kubejs:aged_pufferfish_roe", 1, 3],
    'kubejs:minnow_roe': ["kubejs:aged_minnow_roe", 1, 3],
    'kubejs:bluegill_roe': ["kubejs:aged_bluegill_roe", 1, 3],
    'kubejs:perch_roe': ["kubejs:aged_perch_roe", 1, 3],
    'kubejs:salmon_roe': ["kubejs:aged_salmon_roe", 1, 3],
    'kubejs:blackfish_roe': ["kubejs:aged_blackfish_roe", 1, 3],
    'kubejs:brown_trout_roe': ["kubejs:aged_brown_trout_roe", 1, 3],
    'kubejs:carp_roe': ["kubejs:aged_carp_roe", 1, 3],
    'kubejs:piranha_roe': ["kubejs:aged_piranha_roe", 1, 3],
    'kubejs:smallmouth_bass_roe': ["kubejs:aged_smallmouth_bass_roe", 1, 3],
    'kubejs:cod_roe': ["kubejs:aged_cod_roe", 1, 3],
    'kubejs:pollock_roe': ["kubejs:aged_pollock_roe", 1, 3],
    'kubejs:jellyfish_roe': ["kubejs:aged_jellyfish_roe", 1, 3],
    'kubejs:rainbow_trout_roe': ["kubejs:aged_rainbow_trout_roe", 1, 3],
    'kubejs:pink_salmon_roe': ["kubejs:aged_pink_salmon_roe", 1, 3],
    'kubejs:tropical_fish_roe': ["kubejs:aged_tropical_fish_roe", 1, 3],
    'kubejs:red_grouper_roe': ["kubejs:aged_red_grouper_roe", 1, 3],
    'kubejs:gar_roe': ["kubejs:aged_gar_roe", 1, 3],
    'kubejs:muskellunge_roe': ["kubejs:aged_muskellunge_roe", 1, 3],
    'kubejs:synodontis_roe': ["kubejs:aged_synodontis_roe", 1, 3],
    'kubejs:tambaqui_roe': ["kubejs:aged_tambaqui_roe", 1, 3],
    'kubejs:atlantic_cod_roe': ["kubejs:aged_atlantic_cod_roe", 1, 3],
    'kubejs:boulti_roe': ["kubejs:aged_boulti_roe", 1, 3],
    'kubejs:leech_roe': ["kubejs:aged_leech_roe", 1, 3],
    'kubejs:catfish_roe': ["kubejs:aged_catfish_roe", 1, 3],
    'kubejs:tuna_roe': ["kubejs:aged_tuna_roe", 1, 3],
    'kubejs:bayad_roe': ["kubejs:aged_bayad_roe", 1, 3],
    'kubejs:arapaima_roe': ["kubejs:aged_arapaima_roe", 1, 3],
    'kubejs:atlantic_halibut_roe': ["kubejs:aged_atlantic_halibut_roe", 1, 3],
    'kubejs:starshell_turtle_roe': ["kubejs:aged_starshell_turtle_roe", 1, 3],
    'kubejs:brown_shrooma_roe': ["kubejs:aged_brown_shrooma_roe", 1, 3],
    'kubejs:red_shrooma_roe': ["kubejs:aged_red_shrooma_roe", 1, 3],
    'kubejs:arrau_turtle_roe': ["kubejs:aged_arrau_turtle_roe", 1, 3],
    'kubejs:capitaine_roe': ["kubejs:aged_capitaine_roe", 1, 3],
    'kubejs:box_turtle_roe': ["kubejs:aged_box_turtle_roe", 1, 3],
    'kubejs:pacific_halibut_roe': ["kubejs:aged_pacific_halibut_roe", 1, 3],
    'kubejs:goldfish_roe': ["kubejs:aged_goldfish_roe", 1, 3],
    'kubejs:shrimp_roe': ["kubejs:aged_shrimp_roe", 1, 3],
    'kubejs:clawster_roe': ["kubejs:aged_clawster_roe", 1, 3],
    'kubejs:crab_roe': ["kubejs:aged_crab_roe", 1, 3],
    'kubejs:clam_roe': ["kubejs:aged_clam_roe", 1, 3],
    'kubejs:searing_cod_roe': ["kubejs:aged_searing_cod_roe", 1, 3],
    'kubejs:blazefish_roe': ["kubejs:aged_blazefish_roe", 1, 3],
    'kubejs:lava_pufferfish_roe': ["kubejs:aged_lava_pufferfish_roe", 1, 3],
    'kubejs:obsidianfish_roe': ["kubejs:aged_obsidianfish_roe", 1, 3],
    'kubejs:bonefish_roe': ["kubejs:aged_bonefish_roe", 1, 3],
    'kubejs:wither_bonefish_roe': ["kubejs:aged_wither_bonefish_roe", 1, 3],
    'kubejs:magmacubefish_roe': ["kubejs:aged_magmacubefish_roe", 1, 3],
    'kubejs:glowdine_roe': ["kubejs:aged_glowdine_roe", 1, 3],
    'kubejs:soulsucker_roe': ["kubejs:aged_soulsucker_roe", 1, 3],
    'kubejs:fortress_grouper_roe': ["kubejs:aged_fortress_grouper_roe", 1, 3],
    'kubejs:eyeball_fish_roe': ["kubejs:aged_eyeball_fish_roe", 1, 3],
    'kubejs:sneep_snorp_roe': ["kubejs:aged_sneep_snorp_roe", 1, 3],
    'kubejs:picklefish_roe': ["kubejs:aged_picklefish_roe", 1, 3],
    'kubejs:forkfish_roe': ["kubejs:aged_forkfish_roe", 1, 3],
    'kubejs:beaked_herring_roe': ["kubejs:aged_beaked_herring_roe", 1, 3],
    'kubejs:sailor_barb_roe': ["kubejs:aged_sailor_barb_roe", 1, 3],
    'kubejs:demon_herring_roe': ["kubejs:aged_demon_herring_roe", 1, 3],
    'kubejs:triple_twirl_pleco_roe': ["kubejs:aged_triple_twirl_pleco_roe", 1, 3],
    'kubejs:copperflame_anthias_roe': ["kubejs:aged_copperflame_anthias_roe", 1, 3],
    'kubejs:drooping_gourami_roe': ["kubejs:aged_drooping_gourami_roe", 1, 3],
    'kubejs:duality_damselfish_roe': ["kubejs:aged_duality_damselfish_roe", 1, 3],
    'kubejs:blind_sailfin_roe': ["kubejs:aged_blind_sailfin_roe", 1, 3],
    'kubejs:circus_fish_roe': ["kubejs:aged_circus_fish_roe", 1, 3],
    'kubejs:frosty_fin_roe': ["kubejs:aged_frosty_fin_roe", 1, 3],
    'kubejs:aero_mono_roe': ["kubejs:aged_aero_mono_roe", 1, 3],
    'kubejs:hatchetfish_roe': ["kubejs:aged_hatchetfish_roe", 1, 3],
    'kubejs:spindlefish_roe': ["kubejs:aged_spindlefish_roe", 1, 3],
    'kubejs:bark_angelfish_roe': ["kubejs:aged_bark_angelfish_roe", 1, 3],
    'kubejs:amber_goby_roe': ["kubejs:aged_amber_goby_roe", 1, 3],
    'kubejs:eyelash_roe': ["kubejs:aged_eyelash_roe", 1, 3],
    'kubejs:koi_fish_roe': ["kubejs:aged_koi_fish_roe", 1, 3],
  } },
  dehydrator: { ko: '건조기', n: 8, xp: 160, need: '과일이나 버섯 8개', snd: 'wood', box: [0, 0, 0, 16, 16, 16], r: {
    'minecraft:sweet_berries': ["kubejs:dried_sweet_berries", 1, 1],
    'autumnity:foul_berries': ["kubejs:dried_foul_berries", 1, 1],
    'atmospheric:currant': ["kubejs:dried_currant", 1, 1],
    'atmospheric:yucca_fruit': ["kubejs:dried_yucca_fruit", 1, 1],
    'minecraft:apple': ["kubejs:dried_apple", 1, 1],
    'minecraft:chorus_fruit': ["kubejs:dried_chorus_fruit", 1, 1],
    'farm_and_charm:strawberry': ["kubejs:dried_strawberry", 1, 1],
    'minecraft:glow_berries': ["kubejs:dried_glow_berries", 1, 1],
    'vinery:cherry': ["kubejs:dried_cherry", 1, 1],
    'atmospheric:orange': ["kubejs:dried_orange", 1, 1],
    'atmospheric:passion_fruit': ["kubejs:dried_passion_fruit", 1, 1],
    'windswept:wild_berries': ["kubejs:dried_wild_berries", 1, 1],
    'minecraft:melon_slice': ["kubejs:dried_melon_slice", 1, 1],
    'vinery:red_grape': ["kubejs:raisins", 1, 1],
    'vinery:jungle_grapes_red': ["kubejs:raisins", 1, 1],
    'vinery:savanna_grapes_red': ["kubejs:raisins", 1, 1],
    'vinery:taiga_grapes_red': ["kubejs:raisins", 1, 1],
    'vinery:white_grape': ["kubejs:raisins", 1, 1],
    'vinery:jungle_grapes_white': ["kubejs:raisins", 1, 1],
    'vinery:savanna_grapes_white': ["kubejs:raisins", 1, 1],
    'vinery:taiga_grapes_white': ["kubejs:raisins", 1, 1],
    'minecraft:brown_mushroom': ["kubejs:dried_brown_mushroom", 1, 1],
    'minecraft:red_mushroom': ["kubejs:dried_red_mushroom", 1, 1],
    'minecraft:crimson_fungus': ["kubejs:dried_crimson_fungus", 1, 1],
    'minecraft:warped_fungus': ["kubejs:dried_warped_fungus", 1, 1],
    'species:alphacene_mushroom': ["kubejs:dried_alphacene_mushroom", 1, 1],
    'quark:glow_shroom': ["kubejs:dried_glow_shroom", 1, 1],
    'cluttered:blue_roundhead': ["kubejs:dried_blue_roundhead", 1, 1],
    'cluttered:fly_agaric': ["kubejs:dried_fly_agaric", 1, 1],
  } },
  mayonnaise_machine: { ko: '마요네즈 기계', n: 1, xp: 60, need: '알 1개', snd: 'metal', box: [1, 0, 0.6, 16, 15, 15], r: {
    'minecraft:egg': ["kubejs:mayonnaise", 1, 1],
    'untitledduckmod:duck_egg': ["kubejs:duck_mayonnaise", 1, 1],
    'untitledduckmod:goose_egg': ["kubejs:goose_mayonnaise", 1, 1],
    'autumnity:turkey_egg': ["kubejs:turkey_mayonnaise", 1, 1],
    'minecraft:turtle_egg': ["kubejs:turtle_mayonnaise", 1, 1],
    'minecraft:sniffer_egg': ["kubejs:sniffer_mayonnaise", 1, 1],
    'minecraft:dragon_egg': ["kubejs:dragon_mayonnaise", 1, 1],
    'species:birt_egg': ["kubejs:birt_mayonnaise", 1, 1],
    'species:wraptor_egg': ["kubejs:wraptor_mayonnaise", 1, 1],
    'species:springling_egg': ["kubejs:springling_mayonnaise", 1, 1],
    'species:petrified_egg': ["kubejs:petrified_mayonnaise", 1, 1],
    'species:cruncher_egg': ["kubejs:cruncher_mayonnaise", 1, 1],
    'quark:egg_parrot_red_blue': ["kubejs:parrot_mayonnaise", 1, 1],
    'quark:egg_parrot_blue': ["kubejs:parrot_mayonnaise", 1, 1],
    'quark:egg_parrot_green': ["kubejs:parrot_mayonnaise", 1, 1],
    'quark:egg_parrot_yellow_blue': ["kubejs:parrot_mayonnaise", 1, 1],
    'quark:egg_parrot_gray': ["kubejs:parrot_mayonnaise", 1, 1],
    'kubejs:large_egg': ["kubejs:large_mayonnaise", 1, 1],
    'kubejs:large_duck_egg': ["kubejs:large_duck_mayonnaise", 1, 1],
    'kubejs:large_goose_egg': ["kubejs:large_goose_mayonnaise", 1, 1],
    'kubejs:large_turkey_egg': ["kubejs:large_turkey_mayonnaise", 1, 1],
  } },
  fish_smoker: { ko: '훈제기', n: 1, xp: 100, need: '생선 1마리', snd: 'stone', box: [1, 0, 0.6, 15, 16, 15], r: {
    'aquaculture:atlantic_herring': ["kubejs:smoked_atlantic_herring", 1, 2],
    'minecraft:pufferfish': ["kubejs:smoked_pufferfish", 1, 2],
    'aquaculture:minnow': ["kubejs:smoked_minnow", 1, 2],
    'aquaculture:bluegill': ["kubejs:smoked_bluegill", 1, 2],
    'aquaculture:perch': ["kubejs:smoked_perch", 1, 2],
    'minecraft:salmon': ["kubejs:smoked_salmon", 1, 2],
    'aquaculture:blackfish': ["kubejs:smoked_blackfish", 1, 2],
    'aquaculture:brown_trout': ["kubejs:smoked_brown_trout", 1, 2],
    'aquaculture:carp': ["kubejs:smoked_carp", 1, 2],
    'aquaculture:piranha': ["kubejs:smoked_piranha", 1, 2],
    'aquaculture:smallmouth_bass': ["kubejs:smoked_smallmouth_bass", 1, 2],
    'minecraft:cod': ["kubejs:smoked_cod", 1, 2],
    'aquaculture:pollock': ["kubejs:smoked_pollock", 1, 2],
    'aquaculture:jellyfish': ["kubejs:smoked_jellyfish", 1, 2],
    'aquaculture:rainbow_trout': ["kubejs:smoked_rainbow_trout", 1, 2],
    'aquaculture:pink_salmon': ["kubejs:smoked_pink_salmon", 1, 2],
    'minecraft:tropical_fish': ["kubejs:smoked_tropical_fish", 1, 2],
    'aquaculture:red_grouper': ["kubejs:smoked_red_grouper", 1, 2],
    'aquaculture:gar': ["kubejs:smoked_gar", 1, 2],
    'aquaculture:muskellunge': ["kubejs:smoked_muskellunge", 1, 2],
    'aquaculture:synodontis': ["kubejs:smoked_synodontis", 1, 2],
    'aquaculture:tambaqui': ["kubejs:smoked_tambaqui", 1, 2],
    'aquaculture:atlantic_cod': ["kubejs:smoked_atlantic_cod", 1, 2],
    'aquaculture:boulti': ["kubejs:smoked_boulti", 1, 2],
    'aquaculture:leech': ["kubejs:smoked_leech", 1, 2],
    'aquaculture:catfish': ["kubejs:smoked_catfish", 1, 2],
    'aquaculture:tuna': ["kubejs:smoked_tuna", 1, 2],
    'aquaculture:bayad': ["kubejs:smoked_bayad", 1, 2],
    'aquaculture:arapaima': ["kubejs:smoked_arapaima", 1, 2],
    'aquaculture:atlantic_halibut': ["kubejs:smoked_atlantic_halibut", 1, 2],
    'aquaculture:starshell_turtle': ["kubejs:smoked_starshell_turtle", 1, 2],
    'aquaculture:brown_shrooma': ["kubejs:smoked_brown_shrooma", 1, 2],
    'aquaculture:red_shrooma': ["kubejs:smoked_red_shrooma", 1, 2],
    'aquaculture:arrau_turtle': ["kubejs:smoked_arrau_turtle", 1, 2],
    'aquaculture:capitaine': ["kubejs:smoked_capitaine", 1, 2],
    'aquaculture:box_turtle': ["kubejs:smoked_box_turtle", 1, 2],
    'aquaculture:pacific_halibut': ["kubejs:smoked_pacific_halibut", 1, 2],
    'aquaculture:goldfish': ["kubejs:smoked_goldfish", 1, 2],
    'crabbersdelight:shrimp': ["kubejs:smoked_shrimp", 1, 2],
    'crabbersdelight:clawster': ["kubejs:smoked_clawster", 1, 2],
    'crabbersdelight:crab': ["kubejs:smoked_crab", 1, 2],
    'crabbersdelight:clam': ["kubejs:smoked_clam", 1, 2],
    'netherdepthsupgrade:searing_cod': ["kubejs:smoked_searing_cod", 1, 2],
    'netherdepthsupgrade:blazefish': ["kubejs:smoked_blazefish", 1, 2],
    'netherdepthsupgrade:lava_pufferfish': ["kubejs:smoked_lava_pufferfish", 1, 2],
    'netherdepthsupgrade:obsidianfish': ["kubejs:smoked_obsidianfish", 1, 2],
    'netherdepthsupgrade:bonefish': ["kubejs:smoked_bonefish", 1, 2],
    'netherdepthsupgrade:wither_bonefish': ["kubejs:smoked_wither_bonefish", 1, 2],
    'netherdepthsupgrade:magmacubefish': ["kubejs:smoked_magmacubefish", 1, 2],
    'netherdepthsupgrade:glowdine': ["kubejs:smoked_glowdine", 1, 2],
    'netherdepthsupgrade:soulsucker': ["kubejs:smoked_soulsucker", 1, 2],
    'netherdepthsupgrade:fortress_grouper': ["kubejs:smoked_fortress_grouper", 1, 2],
    'netherdepthsupgrade:eyeball_fish': ["kubejs:smoked_eyeball_fish", 1, 2],
    'unusualfishmod:raw_sneep_snorp': ["kubejs:smoked_sneep_snorp", 1, 2],
    'unusualfishmod:raw_picklefish': ["kubejs:smoked_picklefish", 1, 2],
    'unusualfishmod:raw_forkfish': ["kubejs:smoked_forkfish", 1, 2],
    'unusualfishmod:raw_beaked_herring': ["kubejs:smoked_beaked_herring", 1, 2],
    'unusualfishmod:raw_sailor_barb': ["kubejs:smoked_sailor_barb", 1, 2],
    'unusualfishmod:raw_demon_herring': ["kubejs:smoked_demon_herring", 1, 2],
    'unusualfishmod:raw_triple_twirl_pleco': ["kubejs:smoked_triple_twirl_pleco", 1, 2],
    'unusualfishmod:raw_copperflame_anthias': ["kubejs:smoked_copperflame_anthias", 1, 2],
    'unusualfishmod:raw_drooping_gourami': ["kubejs:smoked_drooping_gourami", 1, 2],
    'unusualfishmod:raw_duality_damselfish': ["kubejs:smoked_duality_damselfish", 1, 2],
    'unusualfishmod:raw_blind_sailfin': ["kubejs:smoked_blind_sailfin", 1, 2],
    'unusualfishmod:raw_circus_fish': ["kubejs:smoked_circus_fish", 1, 2],
    'unusualfishmod:raw_frosty_fin': ["kubejs:smoked_frosty_fin", 1, 2],
    'unusualfishmod:raw_aero_mono': ["kubejs:smoked_aero_mono", 1, 2],
    'unusualfishmod:raw_hatchetfish': ["kubejs:smoked_hatchetfish", 1, 2],
    'unusualfishmod:raw_spindlefish': ["kubejs:smoked_spindlefish", 1, 2],
    'unusualfishmod:raw_bark_angelfish': ["kubejs:smoked_bark_angelfish", 1, 2],
    'unusualfishmod:raw_amber_goby': ["kubejs:smoked_amber_goby", 1, 2],
    'unusualfishmod:raw_eyelash': ["kubejs:smoked_eyelash", 1, 2],
    'crittersandcompanions:koi_fish': ["kubejs:smoked_koi_fish", 1, 2],
  } },
  aging_cask: { ko: '숙성통', n: 1, xp: 200, need: '술이나 치즈 덩어리 1개', snd: 'wood', box: [1.6, 0, 0, 14.4, 14.4, 14.4], r: {
    'vinery:cristel_wine': ["kubejs:aged_cristel_wine", 1, 10],
    'vinery:creepers_crush': ["kubejs:aged_creepers_crush", 1, 10],
    'vinery:villagers_fright': ["kubejs:aged_villagers_fright", 1, 10],
    'vinery:glowing_wine': ["kubejs:aged_glowing_wine", 1, 10],
    'vinery:mead': ["kubejs:aged_mead", 1, 10],
    'vinery:bottle_mojang_noir': ["kubejs:aged_bottle_mojang_noir", 1, 10],
    'vinery:eiswein': ["kubejs:aged_eiswein", 1, 10],
    'vinery:cherry_wine': ["kubejs:aged_cherry_wine", 1, 10],
    'vinery:mellohi_wine': ["kubejs:aged_mellohi_wine", 1, 10],
    'vinery:magnetic_wine': ["kubejs:aged_magnetic_wine", 1, 10],
    'vinery:chorus_wine': ["kubejs:aged_chorus_wine", 1, 10],
    'vinery:noir_wine': ["kubejs:aged_noir_wine", 1, 10],
    'vinery:lilitu_wine': ["kubejs:aged_lilitu_wine", 1, 10],
    'vinery:stal_wine': ["kubejs:aged_stal_wine", 1, 10],
    'vinery:strad_wine': ["kubejs:aged_strad_wine", 1, 10],
    'vinery:solaris_wine': ["kubejs:aged_solaris_wine", 1, 10],
    'vinery:bolvar_wine': ["kubejs:aged_bolvar_wine", 1, 10],
    'vinery:aegis_wine': ["kubejs:aged_aegis_wine", 1, 10],
    'vinery:clark_wine': ["kubejs:aged_clark_wine", 1, 10],
    'vinery:chenet_wine': ["kubejs:aged_chenet_wine", 1, 10],
    'vinery:kelp_cider': ["kubejs:aged_kelp_cider", 1, 10],
    'vinery:apple_wine': ["kubejs:aged_apple_wine", 1, 10],
    'vinery:apple_cider': ["kubejs:aged_apple_cider", 1, 10],
    'vinery:jellie_wine': ["kubejs:aged_jellie_wine", 1, 10],
    'vinery:red_wine': ["kubejs:aged_red_wine", 1, 10],
    'vinery:jo_special_mixture': ["kubejs:aged_jo_special_mixture", 1, 10],
    'brewery:beer_wheat': ["kubejs:aged_beer_wheat", 1, 3],
    'brewery:beer_barley': ["kubejs:aged_beer_barley", 1, 3],
    'brewery:beer_hops': ["kubejs:aged_beer_hops", 1, 3],
    'brewery:beer_nettle': ["kubejs:aged_beer_nettle", 1, 3],
    'brewery:beer_oat': ["kubejs:aged_beer_oat", 1, 3],
    'brewery:beer_haley': ["kubejs:aged_beer_haley", 1, 3],
    'brewery:whiskey_jojannik': ["kubejs:aged_whiskey_jojannik", 1, 4],
    'brewery:whiskey_lilitusinglemalt': ["kubejs:aged_whiskey_lilitusinglemalt", 1, 4],
    'brewery:whiskey_cristelwalker': ["kubejs:aged_whiskey_cristelwalker", 1, 4],
    'brewery:whiskey_maggoallan': ["kubejs:aged_whiskey_maggoallan", 1, 4],
    'brewery:whiskey_carrasconlabel': ["kubejs:aged_whiskey_carrasconlabel", 1, 4],
    'brewery:whiskey_ak': ["kubejs:aged_whiskey_ak", 1, 6],
    'brewery:whiskey_highland_hearth': ["kubejs:aged_whiskey_highland_hearth", 1, 4],
    'brewery:whiskey_smokey_reverie': ["kubejs:aged_whiskey_smokey_reverie", 1, 4],
    'brewery:whiskey_jamesons_malt': ["kubejs:aged_whiskey_jamesons_malt", 1, 4],
    'brewery:dark_brew': ["kubejs:aged_dark_brew", 1, 6],
    'meadow:cheese_wheel': ["kubejs:aged_cheese_wheel", 1, 3],
    'meadow:goat_cheese_wheel': ["kubejs:aged_goat_cheese_wheel", 1, 3],
    'meadow:warped_cheese_wheel': ["kubejs:aged_warped_cheese_wheel", 1, 3],
    'meadow:sheep_cheese_wheel': ["kubejs:aged_sheep_cheese_wheel", 1, 3],
    'meadow:grain_cheese_wheel': ["kubejs:aged_grain_cheese_wheel", 1, 3],
    'meadow:amethyst_cheese_wheel': ["kubejs:aged_amethyst_cheese_wheel", 1, 3],
    'meadow:buffalo_cheese_wheel': ["kubejs:aged_buffalo_cheese_wheel", 1, 3],
  } },
  seed_maker: { ko: '씨앗 제조기', n: 3, xp: 60, need: '작물 3개', snd: 'wood', box: [2, 0, 0, 14, 15, 15], r: {
    'farm_and_charm:corn': ["farm_and_charm:kernels", 6, 1],
    'minecraft:wheat': ["minecraft:wheat_seeds", 6, 1],
    'vinery:jungle_grapes_red': ["vinery:jungle_grape_seeds_red", 6, 1],
    'vinery:jungle_grapes_white': ["vinery:jungle_grape_seeds_white", 6, 1],
    'herbalbrews:green_tea_leaf': ["herbalbrews:tea_blossom", 6, 1],
    'minecraft:pumpkin': ["minecraft:pumpkin_seeds", 6, 1],
    'minecraft:melon_slice': ["minecraft:melon_seeds", 6, 1],
    'minecraft:beetroot': ["minecraft:beetroot_seeds", 6, 1],
    'farm_and_charm:lettuce': ["farm_and_charm:lettuce_seeds", 6, 1],
    'supplementaries:flax': ["supplementaries:flax_seeds", 6, 1],
    'farm_and_charm:oat': ["farm_and_charm:oat_seeds", 6, 1],
    'farm_and_charm:barley': ["farm_and_charm:barley_seeds", 6, 1],
    'vinery:red_grape': ["vinery:red_grape_seeds", 6, 1],
    'vinery:white_grape': ["vinery:white_grape_seeds", 6, 1],
    'vinery:savanna_grapes_red': ["vinery:savanna_grape_seeds_red", 6, 1],
    'vinery:savanna_grapes_white': ["vinery:savanna_grape_seeds_white", 6, 1],
    'vinery:taiga_grapes_red': ["vinery:taiga_grape_seeds_red", 6, 1],
    'vinery:taiga_grapes_white': ["vinery:taiga_grape_seeds_white", 6, 1],
    'farmersdelight:cabbage': ["farmersdelight:cabbage_seeds", 6, 1],
    'farmersdelight:tomato': ["farmersdelight:tomato_seeds", 6, 1],
    'etcetera:cotton_flower': ["etcetera:cotton_seeds", 6, 1],
    'minecraft:pitcher_plant': ["minecraft:pitcher_pod", 6, 1],
    'minecraft:torchflower': ["minecraft:torchflower_seeds", 6, 1],
    'veggiesdelight:bellpepper': ["veggiesdelight:bellpepper_seeds", 6, 1],
    'veggiesdelight:cauliflower': ["veggiesdelight:cauliflower_seeds", 6, 1],
    'farmersdelight:rice_panicle': ["farmersdelight:rice", 6, 1],
    'atmospheric:currant': ["atmospheric:currant_seedling", 6, 1],
    'atmospheric:aloe_leaves': ["atmospheric:aloe_kernels", 6, 1],
    'veggiesdelight:turnip': ["veggiesdelight:turnip_seeds", 6, 1],
    'veggiesdelight:broccoli': ["veggiesdelight:broccoli_seeds", 6, 1],
    'veggiesdelight:zucchini': ["veggiesdelight:zucchini_seeds", 6, 1],
    'farm_and_charm:strawberry': ["farm_and_charm:strawberry_seeds", 6, 1],
  } },
  tapper: { ko: '수액 채취기', n: 0, xp: 140, need: '', snd: 'wood', box: [3.7, 0, 4.7, 12.3, 14, 16], r: {
    'minecraft:spruce_log': ["kubejs:pine_tar", 1, 5, ["minecraft:spruce_leaves"]],
    'meadow:pine_log': ["kubejs:pine_tar", 1, 5, ["meadow:pine_leaves", "meadow:yellow_pine_leaves", "windswept:pine_leaves"]],
    'windswept:pine_log': ["kubejs:pine_tar", 1, 5, ["meadow:pine_leaves", "meadow:yellow_pine_leaves", "windswept:pine_leaves"]],
    'minecraft:oak_log': ["kubejs:oak_resin", 1, 5, ["minecraft:oak_leaves"]],
    'minecraft:dark_oak_log': ["kubejs:oak_resin", 1, 5, ["minecraft:dark_oak_leaves"]],
    'autumnity:maple_log': ["kubejs:maple_syrup", 1, 4, ["autumnity:maple_leaves", "autumnity:orange_maple_leaves", "autumnity:yellow_maple_leaves", "autumnity:red_maple_leaves"]],
    'minecraft:acacia_log': ["kubejs:sap", 4, 1, ["minecraft:acacia_leaves"]],
    'cluttered:willow_log': ["kubejs:mystic_syrup", 1, 7, ["cluttered:flowering_willow_leaves", "cluttered:willow_leaves"]],
  } },
  oil_maker: { ko: '착유기', n: 1, xp: 20, need: '옥수수, 코코넛, 횃불꽃 중 1개', snd: 'stone', box: [1, 0, 0, 15, 16, 15], r: {
    'farm_and_charm:corn': ["kubejs:oil", 1, 1],
    'kubejs:truffle': ["kubejs:truffle_oil", 1, 1],
    'atmospheric:yellow_blossoms': ["kubejs:oil", 1, 1],
    'minecraft:torchflower': ["kubejs:oil", 3, 1],
    'beachparty:coconut_open': ["kubejs:coconut_oil", 1, 1],
  } },
  loom: { ko: '베틀', n: 5, xp: 100, need: '양털, 목화, 비단 중 5개', snd: 'wood', box: [1, 0, 2.4, 15, 16, 13], r: {
    'minecraft:white_wool': ["kubejs:canvas", 1, 1],
    'minecraft:light_gray_wool': ["kubejs:canvas", 1, 1],
    'minecraft:gray_wool': ["kubejs:canvas", 1, 1],
    'minecraft:black_wool': ["kubejs:canvas", 1, 1],
    'minecraft:brown_wool': ["kubejs:canvas", 1, 1],
    'minecraft:red_wool': ["kubejs:canvas", 1, 1],
    'minecraft:orange_wool': ["kubejs:canvas", 1, 1],
    'minecraft:yellow_wool': ["kubejs:canvas", 1, 1],
    'minecraft:lime_wool': ["kubejs:canvas", 1, 1],
    'minecraft:green_wool': ["kubejs:canvas", 1, 1],
    'minecraft:cyan_wool': ["kubejs:canvas", 1, 1],
    'minecraft:light_blue_wool': ["kubejs:canvas", 1, 1],
    'minecraft:blue_wool': ["kubejs:canvas", 1, 1],
    'minecraft:purple_wool': ["kubejs:canvas", 1, 1],
    'minecraft:magenta_wool': ["kubejs:canvas", 1, 1],
    'minecraft:pink_wool': ["kubejs:canvas", 1, 1],
    'etcetera:cotton_flower': ["kubejs:canvas", 1, 1],
    'crittersandcompanions:silk': ["kubejs:merino_cloth", 1, 1],
    'kubejs:fine_wool': ["kubejs:merino_cloth", 1, 1],
  } },
  recycling_machine: { ko: '재활용 기계', n: 1, xp: 20, need: '쓰레기나 광석 원석 1개', snd: 'metal', box: [1, 0, 0.3, 16, 14.6, 15], r: {
    'aquaculture:tin_can': ["numismatics:cog", 3, 1],
    'aquaculture:driftwood': ["minecraft:oak_log", 2, 1],
    'furniture:trash_bag': ["minecraft:paper", 8, 1],
    'betterarcheology:artifact_shards': ["minecraft:glowstone_dust", 6, 1],
    'aquaculture:fish_bones': ["farm_and_charm:fertilizer", 1, 1],
    'aquaculture:algae': ["farm_and_charm:fertilizer", 1, 1],
    'atmospheric:carmine_husk': ["minecraft:red_mushroom", 2, 1],
    'rehooked:red_hook': ["rehooked:diamond_hook", 1, 1],
    'rehooked:blaze_hook': ["rehooked:diamond_hook", 1, 1],
    'atmospheric:grimwood_leaves': ["atmospheric:grimwood_sapling", 4, 1],
    'kubejs:maple_syrup': ["farmersdelight:organic_compost", 4, 1],
    'simplehats:hatbag_common': ["kubejs:canvas", 1, 1],
    'simplehats:hatbag_uncommon': ["kubejs:canvas", 2, 1],
    'simplehats:hatbag_rare': ["kubejs:canvas", 3, 1],
    'simplehats:hatbag_epic': ["kubejs:canvas", 4, 1],
    'simplehats:hatbag_easter': ["kubejs:canvas", 5, 1],
    'simplehats:hatbag_summer': ["kubejs:canvas", 5, 1],
    'simplehats:hatbag_halloween': ["kubejs:canvas", 5, 1],
    'simplehats:hatbag_festive': ["kubejs:canvas", 5, 1],
    'minecraft:raw_iron': ["create:crushed_raw_iron", 2, 1],
    'minecraft:raw_copper': ["create:crushed_raw_copper", 2, 1],
    'minecraft:raw_gold': ["create:crushed_raw_gold", 2, 1],
    'create:raw_zinc': ["create:crushed_raw_zinc", 2, 1],
    'oreganized:raw_lead': ["create:crushed_raw_lead", 2, 1],
    'oreganized:raw_silver': ["create:crushed_raw_silver", 2, 1],
  } },
  crystalarium: { ko: '보석 복제기', n: 1, xp: 100, need: '보석 1개', snd: 'stone', box: [1, 0, 1, 15, 16, 15], r: {
    'minecraft:emerald': ["minecraft:emerald", 2, 2],
    'minecraft:lapis_lazuli': ["minecraft:lapis_lazuli", 2, 1],
    'minecraft:diamond': ["minecraft:diamond", 2, 4],
    'minecraft:amethyst_shard': ["minecraft:amethyst_shard", 2, 1],
    'minecraft:prismarine_crystals': ["minecraft:prismarine_crystals", 2, 1],
    'minecraft:quartz': ["minecraft:quartz", 2, 1],
  } },
  bait_maker: { ko: '미끼 제조기', n: 1, xp: 20, need: '생선 1마리', snd: 'wood', box: [1, 0, 0, 16, 16, 15.3], r: {
    'aquaculture:atlantic_herring': ["kubejs:atlantic_herring_bait", 3, 1],
    'minecraft:pufferfish': ["kubejs:pufferfish_bait", 3, 1],
    'aquaculture:minnow': ["kubejs:minnow_bait", 3, 1],
    'aquaculture:bluegill': ["kubejs:bluegill_bait", 3, 1],
    'aquaculture:perch': ["kubejs:perch_bait", 3, 1],
    'minecraft:salmon': ["kubejs:salmon_bait", 3, 1],
    'aquaculture:blackfish': ["kubejs:blackfish_bait", 3, 1],
    'aquaculture:brown_trout': ["kubejs:brown_trout_bait", 3, 1],
    'aquaculture:carp': ["kubejs:carp_bait", 3, 1],
    'aquaculture:piranha': ["kubejs:piranha_bait", 3, 1],
    'aquaculture:smallmouth_bass': ["kubejs:smallmouth_bass_bait", 3, 1],
    'minecraft:cod': ["kubejs:cod_bait", 3, 1],
    'aquaculture:pollock': ["kubejs:pollock_bait", 3, 1],
    'aquaculture:jellyfish': ["kubejs:jellyfish_bait", 3, 1],
    'aquaculture:rainbow_trout': ["kubejs:rainbow_trout_bait", 3, 1],
    'aquaculture:pink_salmon': ["kubejs:pink_salmon_bait", 3, 1],
    'minecraft:tropical_fish': ["kubejs:tropical_fish_bait", 3, 1],
    'aquaculture:red_grouper': ["kubejs:red_grouper_bait", 3, 1],
    'aquaculture:gar': ["kubejs:gar_bait", 3, 1],
    'aquaculture:muskellunge': ["kubejs:muskellunge_bait", 3, 1],
    'aquaculture:synodontis': ["kubejs:synodontis_bait", 3, 1],
    'aquaculture:tambaqui': ["kubejs:tambaqui_bait", 3, 1],
    'aquaculture:atlantic_cod': ["kubejs:atlantic_cod_bait", 3, 1],
    'aquaculture:boulti': ["kubejs:boulti_bait", 3, 1],
    'aquaculture:leech': ["kubejs:leech_bait", 3, 1],
    'aquaculture:catfish': ["kubejs:catfish_bait", 3, 1],
    'aquaculture:tuna': ["kubejs:tuna_bait", 3, 1],
    'aquaculture:bayad': ["kubejs:bayad_bait", 3, 1],
    'aquaculture:arapaima': ["kubejs:arapaima_bait", 3, 1],
    'aquaculture:atlantic_halibut': ["kubejs:atlantic_halibut_bait", 3, 1],
    'aquaculture:starshell_turtle': ["kubejs:starshell_turtle_bait", 3, 1],
    'aquaculture:brown_shrooma': ["kubejs:brown_shrooma_bait", 3, 1],
    'aquaculture:red_shrooma': ["kubejs:red_shrooma_bait", 3, 1],
    'aquaculture:arrau_turtle': ["kubejs:arrau_turtle_bait", 3, 1],
    'aquaculture:capitaine': ["kubejs:capitaine_bait", 3, 1],
    'aquaculture:box_turtle': ["kubejs:box_turtle_bait", 3, 1],
    'aquaculture:pacific_halibut': ["kubejs:pacific_halibut_bait", 3, 1],
    'aquaculture:goldfish': ["kubejs:goldfish_bait", 3, 1],
    'crabbersdelight:shrimp': ["kubejs:shrimp_bait", 3, 1],
    'crabbersdelight:clawster': ["kubejs:clawster_bait", 3, 1],
    'crabbersdelight:crab': ["kubejs:crab_bait", 3, 1],
    'crabbersdelight:clam': ["kubejs:clam_bait", 3, 1],
    'netherdepthsupgrade:searing_cod': ["kubejs:searing_cod_bait", 3, 1],
    'netherdepthsupgrade:blazefish': ["kubejs:blazefish_bait", 3, 1],
    'netherdepthsupgrade:lava_pufferfish': ["kubejs:lava_pufferfish_bait", 3, 1],
    'netherdepthsupgrade:obsidianfish': ["kubejs:obsidianfish_bait", 3, 1],
    'netherdepthsupgrade:bonefish': ["kubejs:bonefish_bait", 3, 1],
    'netherdepthsupgrade:wither_bonefish': ["kubejs:wither_bonefish_bait", 3, 1],
    'netherdepthsupgrade:magmacubefish': ["kubejs:magmacubefish_bait", 3, 1],
    'netherdepthsupgrade:glowdine': ["kubejs:glowdine_bait", 3, 1],
    'netherdepthsupgrade:soulsucker': ["kubejs:soulsucker_bait", 3, 1],
    'netherdepthsupgrade:fortress_grouper': ["kubejs:fortress_grouper_bait", 3, 1],
    'netherdepthsupgrade:eyeball_fish': ["kubejs:eyeball_fish_bait", 3, 1],
    'unusualfishmod:raw_sneep_snorp': ["kubejs:sneep_snorp_bait", 3, 1],
    'unusualfishmod:raw_picklefish': ["kubejs:picklefish_bait", 3, 1],
    'unusualfishmod:raw_forkfish': ["kubejs:forkfish_bait", 3, 1],
    'unusualfishmod:raw_beaked_herring': ["kubejs:beaked_herring_bait", 3, 1],
    'unusualfishmod:raw_sailor_barb': ["kubejs:sailor_barb_bait", 3, 1],
    'unusualfishmod:raw_demon_herring': ["kubejs:demon_herring_bait", 3, 1],
    'unusualfishmod:raw_triple_twirl_pleco': ["kubejs:triple_twirl_pleco_bait", 3, 1],
    'unusualfishmod:raw_copperflame_anthias': ["kubejs:copperflame_anthias_bait", 3, 1],
    'unusualfishmod:raw_drooping_gourami': ["kubejs:drooping_gourami_bait", 3, 1],
    'unusualfishmod:raw_duality_damselfish': ["kubejs:duality_damselfish_bait", 3, 1],
    'unusualfishmod:raw_blind_sailfin': ["kubejs:blind_sailfin_bait", 3, 1],
    'unusualfishmod:raw_circus_fish': ["kubejs:circus_fish_bait", 3, 1],
    'unusualfishmod:raw_frosty_fin': ["kubejs:frosty_fin_bait", 3, 1],
    'unusualfishmod:raw_aero_mono': ["kubejs:aero_mono_bait", 3, 1],
    'unusualfishmod:raw_hatchetfish': ["kubejs:hatchetfish_bait", 3, 1],
    'unusualfishmod:raw_spindlefish': ["kubejs:spindlefish_bait", 3, 1],
    'unusualfishmod:raw_bark_angelfish': ["kubejs:bark_angelfish_bait", 3, 1],
    'unusualfishmod:raw_amber_goby': ["kubejs:amber_goby_bait", 3, 1],
    'unusualfishmod:raw_eyelash': ["kubejs:eyelash_bait", 3, 1],
    'crittersandcompanions:koi_fish': ["kubejs:koi_fish_bait", 3, 1],
  } },
}
// 완성품: [값(스퍼), 종류]
global.MACH_ITEMS = {
  sweet_berries_preserves: [124, 'jam'], // 달콤한 열매 절임
  dried_sweet_berries: [120, 'dry'], // 말린 달콤한 열매
  foul_berries_preserves: [124, 'jam'], // 지독한 열매 절임
  dried_foul_berries: [120, 'dry'], // 말린 지독한 열매
  currant_preserves: [184, 'jam'], // 커런트 절임
  dried_currant: [176, 'dry'], // 말린 커런트
  yucca_fruit_preserves: [184, 'jam'], // 유카열매 절임
  dried_yucca_fruit: [176, 'dry'], // 말린 유카열매
  apple_preserves: [184, 'jam'], // 사과 절임
  dried_apple: [176, 'dry'], // 말린 사과
  chorus_fruit_preserves: [304, 'jam'], // 후렴과 절임
  dried_chorus_fruit: [288, 'dry'], // 말린 후렴과
  strawberry_preserves: [334, 'jam'], // 딸기 절임
  dried_strawberry: [316, 'dry'], // 말린 딸기
  glow_berries_preserves: [424, 'jam'], // 발광 열매 절임
  dried_glow_berries: [400, 'dry'], // 말린 발광 열매
  cherry_preserves: [424, 'jam'], // 체리 절임
  dried_cherry: [400, 'dry'], // 말린 체리
  orange_preserves: [1504, 'jam'], // 오렌지 절임
  dried_orange: [1408, 'dry'], // 말린 오렌지
  passion_fruit_preserves: [1984, 'jam'], // 백향과 절임
  dried_passion_fruit: [1856, 'dry'], // 말린 백향과
  wild_berries_preserves: [184, 'jam'], // 산딸기 절임
  dried_wild_berries: [176, 'dry'], // 말린 산딸기
  melon_slice_preserves: [199, 'jam'], // 수박 절임
  dried_melon_slice: [190, 'dry'], // 말린 수박
  pumpkin_preserves: [364, 'jam'], // 호박 절임
  aloe_preserves: [304, 'jam'], // 알로에 절임
  carrot_preserves: [409, 'jam'], // 당근 절임
  potato_preserves: [424, 'jam'], // 감자 절임
  beetroot_preserves: [424, 'jam'], // 비트 절임
  corn_preserves: [484, 'jam'], // 옥수수 절임
  tomato_preserves: [454, 'jam'], // 토마토 절임
  onion_preserves: [244, 'jam'], // 양파 절임
  cauliflower_preserves: [784, 'jam'], // 콜리플라워 절임
  bell_pepper_preserves: [544, 'jam'], // 피망 절임
  sweet_potato_preserves: [364, 'jam'], // 고구마 절임
  garlic_preserves: [469, 'jam'], // 마늘 절임
  turnip_preserves: [784, 'jam'], // 순무 절임
  broccoli_preserves: [1080, 'jam'], // 브로콜리 절임
  zucchini_preserves: [1440, 'jam'], // 주키니 절임
  red_grape_preserves: [124, 'jam'], // 적포도 절임
  raisins: [360, 'dry'], // 건포도
  white_grape_preserves: [123, 'jam'], // 백포도 절임
  dried_brown_mushroom: [128, 'dry'], // 말린 갈색 버섯
  dried_red_mushroom: [128, 'dry'], // 말린 빨간색 버섯
  dried_crimson_fungus: [224, 'dry'], // 말린 진홍빛 균
  dried_warped_fungus: [224, 'dry'], // 말린 뒤틀린 균
  dried_alphacene_mushroom: [416, 'dry'], // 말린 알파세네 버섯
  dried_glow_shroom: [320, 'dry'], // 말린 발광 버섯
  dried_blue_roundhead: [1712, 'dry'], // 말린 푸른 둥근머리버섯
  dried_fly_agaric: [1712, 'dry'], // 말린 광대버섯
  mayonnaise: [16, 'mayo'], // 마요네즈
  duck_mayonnaise: [16, 'mayo'], // 오리알 마요네즈
  goose_mayonnaise: [32, 'mayo'], // 거위알 마요네즈
  turkey_mayonnaise: [64, 'mayo'], // 칠면조알 마요네즈
  turtle_mayonnaise: [256, 'mayo'], // 거북알 마요네즈
  sniffer_mayonnaise: [384, 'mayo'], // 스니퍼알 마요네즈
  dragon_mayonnaise: [6144, 'mayo'], // 드래곤알 마요네즈
  birt_mayonnaise: [24, 'mayo'], // 버트알 마요네즈
  wraptor_mayonnaise: [80, 'mayo'], // 랩터알 마요네즈
  springling_mayonnaise: [256, 'mayo'], // 스프링링알 마요네즈
  petrified_mayonnaise: [512, 'mayo'], // 화석알 마요네즈
  cruncher_mayonnaise: [1024, 'mayo'], // 크런처알 마요네즈
  parrot_mayonnaise: [128, 'mayo'], // 앵무알 마요네즈
  smoked_atlantic_herring: [64, 'smoke'], // 훈제 대서양청어
  atlantic_herring_bait: [0, 'bait'], // 대서양청어 미끼
  atlantic_herring_roe: [21, 'roe'], // 대서양청어 어란
  aged_atlantic_herring_roe: [315, 'aroe'], // 숙성 대서양청어 어란
  smoked_pufferfish: [64, 'smoke'], // 훈제 복어
  pufferfish_bait: [0, 'bait'], // 복어 미끼
  pufferfish_roe: [21, 'roe'], // 복어 어란
  aged_pufferfish_roe: [315, 'aroe'], // 숙성 복어 어란
  smoked_minnow: [64, 'smoke'], // 훈제 피라미
  minnow_bait: [0, 'bait'], // 피라미 미끼
  minnow_roe: [21, 'roe'], // 피라미 어란
  aged_minnow_roe: [315, 'aroe'], // 숙성 피라미 어란
  smoked_bluegill: [64, 'smoke'], // 훈제 블루길
  bluegill_bait: [0, 'bait'], // 블루길 미끼
  bluegill_roe: [21, 'roe'], // 블루길 어란
  aged_bluegill_roe: [315, 'aroe'], // 숙성 블루길 어란
  smoked_perch: [64, 'smoke'], // 훈제 퍼치
  perch_bait: [0, 'bait'], // 퍼치 미끼
  perch_roe: [21, 'roe'], // 퍼치 어란
  aged_perch_roe: [315, 'aroe'], // 숙성 퍼치 어란
  smoked_salmon: [96, 'smoke'], // 훈제 연어
  salmon_bait: [0, 'bait'], // 연어 미끼
  salmon_roe: [24, 'roe'], // 연어 어란
  aged_salmon_roe: [360, 'aroe'], // 숙성 연어 어란
  smoked_blackfish: [96, 'smoke'], // 훈제 지느러미고래
  blackfish_bait: [0, 'bait'], // 지느러미고래 미끼
  blackfish_roe: [24, 'roe'], // 지느러미고래 어란
  aged_blackfish_roe: [360, 'aroe'], // 숙성 지느러미고래 어란
  smoked_brown_trout: [160, 'smoke'], // 훈제 갈색송어
  brown_trout_bait: [0, 'bait'], // 갈색송어 미끼
  brown_trout_roe: [29, 'roe'], // 갈색송어 어란
  aged_brown_trout_roe: [435, 'aroe'], // 숙성 갈색송어 어란
  smoked_carp: [160, 'smoke'], // 훈제 잉어
  carp_bait: [0, 'bait'], // 잉어 미끼
  carp_roe: [29, 'roe'], // 잉어 어란
  aged_carp_roe: [435, 'aroe'], // 숙성 잉어 어란
  smoked_piranha: [192, 'smoke'], // 훈제 피라냐
  piranha_bait: [0, 'bait'], // 피라냐 미끼
  piranha_roe: [32, 'roe'], // 피라냐 어란
  aged_piranha_roe: [480, 'aroe'], // 숙성 피라냐 어란
  smoked_smallmouth_bass: [160, 'smoke'], // 훈제 작은입배스
  smallmouth_bass_bait: [0, 'bait'], // 작은입배스 미끼
  smallmouth_bass_roe: [29, 'roe'], // 작은입배스 어란
  aged_smallmouth_bass_roe: [435, 'aroe'], // 숙성 작은입배스 어란
  smoked_cod: [64, 'smoke'], // 훈제 대구
  cod_bait: [0, 'bait'], // 대구 미끼
  cod_roe: [21, 'roe'], // 대구 어란
  aged_cod_roe: [315, 'aroe'], // 숙성 대구 어란
  smoked_pollock: [224, 'smoke'], // 훈제 명태
  pollock_bait: [0, 'bait'], // 명태 미끼
  pollock_roe: [34, 'roe'], // 명태 어란
  aged_pollock_roe: [510, 'aroe'], // 숙성 명태 어란
  smoked_jellyfish: [224, 'smoke'], // 훈제 해파리
  jellyfish_bait: [0, 'bait'], // 해파리 미끼
  jellyfish_roe: [34, 'roe'], // 해파리 어란
  aged_jellyfish_roe: [510, 'aroe'], // 숙성 해파리 어란
  smoked_rainbow_trout: [256, 'smoke'], // 훈제 무지개송어
  rainbow_trout_bait: [0, 'bait'], // 무지개송어 미끼
  rainbow_trout_roe: [37, 'roe'], // 무지개송어 어란
  aged_rainbow_trout_roe: [555, 'aroe'], // 숙성 무지개송어 어란
  smoked_pink_salmon: [256, 'smoke'], // 훈제 곱사송어
  pink_salmon_bait: [0, 'bait'], // 곱사송어 미끼
  pink_salmon_roe: [37, 'roe'], // 곱사송어 어란
  aged_pink_salmon_roe: [555, 'aroe'], // 숙성 곱사송어 어란
  smoked_tropical_fish: [288, 'smoke'], // 훈제 열대어
  tropical_fish_bait: [0, 'bait'], // 열대어 미끼
  tropical_fish_roe: [40, 'roe'], // 열대어 어란
  aged_tropical_fish_roe: [600, 'aroe'], // 숙성 열대어 어란
  smoked_red_grouper: [320, 'smoke'], // 훈제 붉바리
  red_grouper_bait: [0, 'bait'], // 붉바리 미끼
  red_grouper_roe: [42, 'roe'], // 붉바리 어란
  aged_red_grouper_roe: [630, 'aroe'], // 숙성 붉바리 어란
  smoked_gar: [352, 'smoke'], // 훈제 동갈치
  gar_bait: [0, 'bait'], // 동갈치 미끼
  gar_roe: [45, 'roe'], // 동갈치 어란
  aged_gar_roe: [675, 'aroe'], // 숙성 동갈치 어란
  smoked_muskellunge: [384, 'smoke'], // 훈제 강늉치
  muskellunge_bait: [0, 'bait'], // 강늉치 미끼
  muskellunge_roe: [48, 'roe'], // 강늉치 어란
  aged_muskellunge_roe: [720, 'aroe'], // 숙성 강늉치 어란
  smoked_synodontis: [448, 'smoke'], // 훈제 사이노돈티스
  synodontis_bait: [0, 'bait'], // 사이노돈티스 미끼
  synodontis_roe: [53, 'roe'], // 사이노돈티스 어란
  aged_synodontis_roe: [795, 'aroe'], // 숙성 사이노돈티스 어란
  smoked_tambaqui: [448, 'smoke'], // 훈제 탐바퀴
  tambaqui_bait: [0, 'bait'], // 탐바퀴 미끼
  tambaqui_roe: [53, 'roe'], // 탐바퀴 어란
  aged_tambaqui_roe: [795, 'aroe'], // 숙성 탐바퀴 어란
  smoked_atlantic_cod: [480, 'smoke'], // 훈제 대서양대구
  atlantic_cod_bait: [0, 'bait'], // 대서양대구 미끼
  atlantic_cod_roe: [56, 'roe'], // 대서양대구 어란
  aged_atlantic_cod_roe: [840, 'aroe'], // 숙성 대서양대구 어란
  smoked_boulti: [512, 'smoke'], // 훈제 불티
  boulti_bait: [0, 'bait'], // 불티 미끼
  boulti_roe: [58, 'roe'], // 불티 어란
  aged_boulti_roe: [870, 'aroe'], // 숙성 불티 어란
  smoked_leech: [544, 'smoke'], // 훈제 거머리
  leech_bait: [0, 'bait'], // 거머리 미끼
  leech_roe: [61, 'roe'], // 거머리 어란
  aged_leech_roe: [915, 'aroe'], // 숙성 거머리 어란
  smoked_catfish: [576, 'smoke'], // 훈제 메기
  catfish_bait: [0, 'bait'], // 메기 미끼
  catfish_roe: [64, 'roe'], // 메기 어란
  aged_catfish_roe: [960, 'aroe'], // 숙성 메기 어란
  smoked_tuna: [768, 'smoke'], // 훈제 참치
  tuna_bait: [0, 'bait'], // 참치 미끼
  tuna_roe: [80, 'roe'], // 참치 어란
  aged_tuna_roe: [1200, 'aroe'], // 숙성 참치 어란
  smoked_bayad: [832, 'smoke'], // 훈제 바야드
  bayad_bait: [0, 'bait'], // 바야드 미끼
  bayad_roe: [85, 'roe'], // 바야드 어란
  aged_bayad_roe: [1275, 'aroe'], // 숙성 바야드 어란
  smoked_arapaima: [896, 'smoke'], // 훈제 아라파이마
  arapaima_bait: [0, 'bait'], // 아라파이마 미끼
  arapaima_roe: [90, 'roe'], // 아라파이마 어란
  aged_arapaima_roe: [1350, 'aroe'], // 숙성 아라파이마 어란
  smoked_atlantic_halibut: [928, 'smoke'], // 훈제 대서양가자미
  atlantic_halibut_bait: [0, 'bait'], // 대서양가자미 미끼
  atlantic_halibut_roe: [93, 'roe'], // 대서양가자미 어란
  aged_atlantic_halibut_roe: [1395, 'aroe'], // 숙성 대서양가자미 어란
  smoked_starshell_turtle: [960, 'smoke'], // 훈제 스타셀거북
  starshell_turtle_bait: [0, 'bait'], // 스타셀거북 미끼
  starshell_turtle_roe: [96, 'roe'], // 스타셀거북 어란
  aged_starshell_turtle_roe: [1440, 'aroe'], // 숙성 스타셀거북 어란
  smoked_brown_shrooma: [1056, 'smoke'], // 훈제 갈색시루마
  brown_shrooma_bait: [0, 'bait'], // 갈색시루마 미끼
  brown_shrooma_roe: [104, 'roe'], // 갈색시루마 어란
  aged_brown_shrooma_roe: [1560, 'aroe'], // 숙성 갈색시루마 어란
  smoked_red_shrooma: [1056, 'smoke'], // 훈제 적색시루마
  red_shrooma_bait: [0, 'bait'], // 적색시루마 미끼
  red_shrooma_roe: [104, 'roe'], // 적색시루마 어란
  aged_red_shrooma_roe: [1560, 'aroe'], // 숙성 적색시루마 어란
  smoked_arrau_turtle: [1120, 'smoke'], // 훈제 아라우거북
  arrau_turtle_bait: [0, 'bait'], // 아라우거북 미끼
  arrau_turtle_roe: [109, 'roe'], // 아라우거북 어란
  aged_arrau_turtle_roe: [1635, 'aroe'], // 숙성 아라우거북 어란
  smoked_capitaine: [1152, 'smoke'], // 훈제 카피테인
  capitaine_bait: [0, 'bait'], // 카피테인 미끼
  capitaine_roe: [112, 'roe'], // 카피테인 어란
  aged_capitaine_roe: [1680, 'aroe'], // 숙성 카피테인 어란
  smoked_box_turtle: [1280, 'smoke'], // 훈제 상자거북
  box_turtle_bait: [0, 'bait'], // 상자거북 미끼
  box_turtle_roe: [122, 'roe'], // 상자거북 어란
  aged_box_turtle_roe: [1830, 'aroe'], // 숙성 상자거북 어란
  smoked_pacific_halibut: [1600, 'smoke'], // 훈제 태평양가자미
  pacific_halibut_bait: [0, 'bait'], // 태평양가자미 미끼
  pacific_halibut_roe: [149, 'roe'], // 태평양가자미 어란
  aged_pacific_halibut_roe: [2235, 'aroe'], // 숙성 태평양가자미 어란
  smoked_goldfish: [2048, 'smoke'], // 훈제 금붕어
  goldfish_bait: [0, 'bait'], // 금붕어 미끼
  goldfish_roe: [186, 'roe'], // 금붕어 어란
  aged_goldfish_roe: [2790, 'aroe'], // 숙성 금붕어 어란
  smoked_shrimp: [16, 'smoke'], // 훈제 새우
  shrimp_bait: [0, 'bait'], // 새우 미끼
  shrimp_roe: [17, 'roe'], // 새우 어란
  aged_shrimp_roe: [255, 'aroe'], // 숙성 새우 어란
  smoked_clawster: [64, 'smoke'], // 훈제 클로스터
  clawster_bait: [0, 'bait'], // 클로스터 미끼
  clawster_roe: [21, 'roe'], // 클로스터 어란
  aged_clawster_roe: [315, 'aroe'], // 숙성 클로스터 어란
  smoked_crab: [32, 'smoke'], // 훈제 게
  crab_bait: [0, 'bait'], // 게 미끼
  crab_roe: [18, 'roe'], // 게 어란
  aged_crab_roe: [270, 'aroe'], // 숙성 게 어란
  smoked_clam: [16, 'smoke'], // 훈제 조개
  clam_bait: [0, 'bait'], // 조개 미끼
  clam_roe: [17, 'roe'], // 조개 어란
  aged_clam_roe: [255, 'aroe'], // 숙성 조개 어란
  smoked_searing_cod: [1056, 'smoke'], // 훈제 불타는 대구
  searing_cod_bait: [0, 'bait'], // 불타는 대구 미끼
  searing_cod_roe: [104, 'roe'], // 불타는 대구 어란
  aged_searing_cod_roe: [1560, 'aroe'], // 숙성 불타는 대구 어란
  smoked_blazefish: [1632, 'smoke'], // 훈제 블레이즈피시
  blazefish_bait: [0, 'bait'], // 블레이즈피시 미끼
  blazefish_roe: [152, 'roe'], // 블레이즈피시 어란
  aged_blazefish_roe: [2280, 'aroe'], // 숙성 블레이즈피시 어란
  smoked_lava_pufferfish: [1056, 'smoke'], // 훈제 용암 복어
  lava_pufferfish_bait: [0, 'bait'], // 용암 복어 미끼
  lava_pufferfish_roe: [104, 'roe'], // 용암 복어 어란
  aged_lava_pufferfish_roe: [1560, 'aroe'], // 숙성 용암 복어 어란
  smoked_obsidianfish: [2048, 'smoke'], // 훈제 흑요석고기
  obsidianfish_bait: [0, 'bait'], // 흑요석고기 미끼
  obsidianfish_roe: [186, 'roe'], // 흑요석고기 어란
  aged_obsidianfish_roe: [2790, 'aroe'], // 숙성 흑요석고기 어란
  smoked_bonefish: [1456, 'smoke'], // 훈제 뼈고기
  bonefish_bait: [0, 'bait'], // 뼈고기 미끼
  bonefish_roe: [137, 'roe'], // 뼈고기 어란
  aged_bonefish_roe: [2055, 'aroe'], // 숙성 뼈고기 어란
  smoked_wither_bonefish: [1648, 'smoke'], // 훈제 위더 뼈고기
  wither_bonefish_bait: [0, 'bait'], // 위더 뼈고기 미끼
  wither_bonefish_roe: [153, 'roe'], // 위더 뼈고기 어란
  aged_wither_bonefish_roe: [2295, 'aroe'], // 숙성 위더 뼈고기 어란
  smoked_magmacubefish: [2480, 'smoke'], // 훈제 마그마 큐브 물고기
  magmacubefish_bait: [0, 'bait'], // 마그마 큐브 물고기 미끼
  magmacubefish_roe: [222, 'roe'], // 마그마 큐브 물고기 어란
  aged_magmacubefish_roe: [3330, 'aroe'], // 숙성 마그마 큐브 물고기 어란
  smoked_glowdine: [1792, 'smoke'], // 훈제 발광정어리
  glowdine_bait: [0, 'bait'], // 발광정어리 미끼
  glowdine_roe: [165, 'roe'], // 발광정어리 어란
  aged_glowdine_roe: [2475, 'aroe'], // 숙성 발광정어리 어란
  smoked_soulsucker: [1248, 'smoke'], // 훈제 영혼빨이
  soulsucker_bait: [0, 'bait'], // 영혼빨이 미끼
  soulsucker_roe: [120, 'roe'], // 영혼빨이 어란
  aged_soulsucker_roe: [1800, 'aroe'], // 숙성 영혼빨이 어란
  smoked_fortress_grouper: [2664, 'smoke'], // 훈제 요새 그루퍼
  fortress_grouper_bait: [0, 'bait'], // 요새 그루퍼 미끼
  fortress_grouper_roe: [238, 'roe'], // 요새 그루퍼 어란
  aged_fortress_grouper_roe: [3570, 'aroe'], // 숙성 요새 그루퍼 어란
  smoked_eyeball_fish: [1632, 'smoke'], // 훈제 눈알고기
  eyeball_fish_bait: [0, 'bait'], // 눈알고기 미끼
  eyeball_fish_roe: [152, 'roe'], // 눈알고기 어란
  aged_eyeball_fish_roe: [2280, 'aroe'], // 숙성 눈알고기 어란
  smoked_sneep_snorp: [64, 'smoke'], // 훈제 스니프 스노프
  sneep_snorp_bait: [0, 'bait'], // 스니프 스노프 미끼
  sneep_snorp_roe: [21, 'roe'], // 스니프 스노프 어란
  aged_sneep_snorp_roe: [315, 'aroe'], // 숙성 스니프 스노프 어란
  smoked_picklefish: [192, 'smoke'], // 훈제 피클고기
  picklefish_bait: [0, 'bait'], // 피클고기 미끼
  picklefish_roe: [32, 'roe'], // 피클고기 어란
  aged_picklefish_roe: [480, 'aroe'], // 숙성 피클고기 어란
  smoked_forkfish: [384, 'smoke'], // 훈제 포크고기
  forkfish_bait: [0, 'bait'], // 포크고기 미끼
  forkfish_roe: [48, 'roe'], // 포크고기 어란
  aged_forkfish_roe: [720, 'aroe'], // 숙성 포크고기 어란
  smoked_beaked_herring: [128, 'smoke'], // 훈제 부리청어
  beaked_herring_bait: [0, 'bait'], // 부리청어 미끼
  beaked_herring_roe: [26, 'roe'], // 부리청어 어란
  aged_beaked_herring_roe: [390, 'aroe'], // 숙성 부리청어 어란
  smoked_sailor_barb: [448, 'smoke'], // 훈제 돛미늘고기
  sailor_barb_bait: [0, 'bait'], // 돛미늘고기 미끼
  sailor_barb_roe: [53, 'roe'], // 돛미늘고기 어란
  aged_sailor_barb_roe: [795, 'aroe'], // 숙성 돛미늘고기 어란
  smoked_demon_herring: [768, 'smoke'], // 훈제 악마청어
  demon_herring_bait: [0, 'bait'], // 악마청어 미끼
  demon_herring_roe: [80, 'roe'], // 악마청어 어란
  aged_demon_herring_roe: [1200, 'aroe'], // 숙성 악마청어 어란
  smoked_triple_twirl_pleco: [832, 'smoke'], // 훈제 삼중 나선주름고기
  triple_twirl_pleco_bait: [0, 'bait'], // 삼중 나선주름고기 미끼
  triple_twirl_pleco_roe: [85, 'roe'], // 삼중 나선주름고기 어란
  aged_triple_twirl_pleco_roe: [1275, 'aroe'], // 숙성 삼중 나선주름고기 어란
  smoked_copperflame_anthias: [1280, 'smoke'], // 훈제 구릿빛 화염고기
  copperflame_anthias_bait: [0, 'bait'], // 구릿빛 화염고기 미끼
  copperflame_anthias_roe: [122, 'roe'], // 구릿빛 화염고기 어란
  aged_copperflame_anthias_roe: [1830, 'aroe'], // 숙성 구릿빛 화염고기 어란
  smoked_drooping_gourami: [704, 'smoke'], // 훈제 늘어진구라미
  drooping_gourami_bait: [0, 'bait'], // 늘어진구라미 미끼
  drooping_gourami_roe: [74, 'roe'], // 늘어진구라미 어란
  aged_drooping_gourami_roe: [1110, 'aroe'], // 숙성 늘어진구라미 어란
  smoked_duality_damselfish: [1792, 'smoke'], // 훈제 음양고기
  duality_damselfish_bait: [0, 'bait'], // 음양고기 미끼
  duality_damselfish_roe: [165, 'roe'], // 음양고기 어란
  aged_duality_damselfish_roe: [2475, 'aroe'], // 숙성 음양고기 어란
  smoked_blind_sailfin: [896, 'smoke'], // 훈제 눈 먼 돛지느러미고기
  blind_sailfin_bait: [0, 'bait'], // 눈 먼 돛지느러미고기 미끼
  blind_sailfin_roe: [90, 'roe'], // 눈 먼 돛지느러미고기 어란
  aged_blind_sailfin_roe: [1350, 'aroe'], // 숙성 눈 먼 돛지느러미고기 어란
  smoked_circus_fish: [1280, 'smoke'], // 훈제 서커스고기
  circus_fish_bait: [0, 'bait'], // 서커스고기 미끼
  circus_fish_roe: [122, 'roe'], // 서커스고기 어란
  aged_circus_fish_roe: [1830, 'aroe'], // 숙성 서커스고기 어란
  smoked_frosty_fin: [640, 'smoke'], // 훈제 눈송이 지느러미고기
  frosty_fin_bait: [0, 'bait'], // 눈송이 지느러미고기 미끼
  frosty_fin_roe: [69, 'roe'], // 눈송이 지느러미고기 어란
  aged_frosty_fin_roe: [1035, 'aroe'], // 숙성 눈송이 지느러미고기 어란
  smoked_aero_mono: [512, 'smoke'], // 훈제 에어로모노
  aero_mono_bait: [0, 'bait'], // 에어로모노 미끼
  aero_mono_roe: [58, 'roe'], // 에어로모노 어란
  aged_aero_mono_roe: [870, 'aroe'], // 숙성 에어로모노 어란
  smoked_hatchetfish: [1408, 'smoke'], // 훈제 손도끼고기
  hatchetfish_bait: [0, 'bait'], // 손도끼고기 미끼
  hatchetfish_roe: [133, 'roe'], // 손도끼고기 어란
  aged_hatchetfish_roe: [1995, 'aroe'], // 숙성 손도끼고기 어란
  smoked_spindlefish: [1472, 'smoke'], // 훈제 방추고기
  spindlefish_bait: [0, 'bait'], // 방추고기 미끼
  spindlefish_roe: [138, 'roe'], // 방추고기 어란
  aged_spindlefish_roe: [2070, 'aroe'], // 숙성 방추고기 어란
  smoked_bark_angelfish: [576, 'smoke'], // 훈제 껍질천사고기
  bark_angelfish_bait: [0, 'bait'], // 껍질천사고기 미끼
  bark_angelfish_roe: [64, 'roe'], // 껍질천사고기 어란
  aged_bark_angelfish_roe: [960, 'aroe'], // 숙성 껍질천사고기 어란
  smoked_amber_goby: [1152, 'smoke'], // 훈제 호박고비
  amber_goby_bait: [0, 'bait'], // 호박고비 미끼
  amber_goby_roe: [112, 'roe'], // 호박고비 어란
  aged_amber_goby_roe: [1680, 'aroe'], // 숙성 호박고비 어란
  smoked_eyelash: [1920, 'smoke'], // 훈제 속눈썹고기
  eyelash_bait: [0, 'bait'], // 속눈썹고기 미끼
  eyelash_roe: [176, 'roe'], // 속눈썹고기 어란
  aged_eyelash_roe: [2640, 'aroe'], // 숙성 속눈썹고기 어란
  smoked_koi_fish: [1360, 'smoke'], // 훈제 비단잉어
  koi_fish_bait: [0, 'bait'], // 비단잉어 미끼
  koi_fish_roe: [129, 'roe'], // 비단잉어 어란
  aged_koi_fish_roe: [1935, 'aroe'], // 숙성 비단잉어 어란
  aged_cristel_wine: [2304, 'aged'], // 숙성 크리스텔 와인
  aged_creepers_crush: [1344, 'aged'], // 숙성 '크리퍼의 짓밟음'의 병
  aged_villagers_fright: [1536, 'aged'], // 숙성 '마을주민들의 공포'의 병
  aged_glowing_wine: [5760, 'aged'], // 숙성 태양의 키스 와인
  aged_mead: [2304, 'aged'], // 숙성 미드
  aged_bottle_mojang_noir: [1920, 'aged'], // 숙성 '모장 느와르'의 병
  aged_eiswein: [7296, 'aged'], // 숙성 아이스 와인
  aged_cherry_wine: [1728, 'aged'], // 숙성 체리 와인
  aged_mellohi_wine: [17536, 'aged'], // 숙성 멜로하이 와인
  aged_magnetic_wine: [1536, 'aged'], // 숙성 마그네틱 와인
  aged_chorus_wine: [1920, 'aged'], // 숙성 코러스 와인
  aged_noir_wine: [5760, 'aged'], // 숙성 느와르 와인
  aged_lilitu_wine: [7296, 'aged'], // 숙성 미스릴리투스 와인
  aged_stal_wine: [2400, 'aged'], // 숙성 스탈 와인
  aged_strad_wine: [1344, 'aged'], // 숙성 스트래드 와인
  aged_solaris_wine: [2304, 'aged'], // 숙성 솔라리스 와인
  aged_bolvar_wine: [2016, 'aged'], // 숙성 볼바르 와인
  aged_aegis_wine: [4224, 'aged'], // 숙성 에이지스 와인
  aged_clark_wine: [1920, 'aged'], // 숙성 클락 와인
  aged_chenet_wine: [4224, 'aged'], // 숙성 체네 와인
  aged_kelp_cider: [5040, 'aged'], // 숙성 켈프 사이다
  aged_apple_wine: [1536, 'aged'], // 숙성 사과 와인
  aged_apple_cider: [10368, 'aged'], // 숙성 사이다
  aged_jellie_wine: [24192, 'aged'], // 숙성 젤리 와인
  aged_red_wine: [1344, 'aged'], // 숙성 레드 와인
  aged_jo_special_mixture: [6528, 'aged'], // 숙성 조의 특별 혼합물
  aged_beer_wheat: [1128, 'aged'], // 숙성 밀 맥주
  aged_beer_barley: [504, 'aged'], // 숙성 보리 맥주
  aged_beer_hops: [552, 'aged'], // 숙성 홉 맥주
  aged_beer_nettle: [588, 'aged'], // 숙성 쐐기풀 맥주
  aged_beer_oat: [912, 'aged'], // 숙성 귀리 맥주
  aged_beer_haley: [588, 'aged'], // 숙성 헤일리 맥주
  aged_whiskey_jojannik: [456, 'aged'], // 숙성 JoJannik 셀렉트
  aged_whiskey_lilitusinglemalt: [1080, 'aged'], // 숙성 Lilitu 싱글 몰트
  aged_whiskey_cristelwalker: [1056, 'aged'], // 숙성 크리스텔워커 오리지널
  aged_whiskey_maggoallan: [1704, 'aged'], // 이중 숙성 MaggoAllan
  aged_whiskey_carrasconlabel: [1380, 'aged'], // 숙성 카라스콘레이블 헤리티지
  aged_whiskey_ak: [1164, 'aged'], // 숙성 AK 리저브
  aged_whiskey_highland_hearth: [1488, 'aged'], // 숙성 하이랜드 허스 시그니처
  aged_whiskey_smokey_reverie: [1272, 'aged'], // 이중 숙성 Smokey Reverie
  aged_whiskey_jamesons_malt: [864, 'aged'], // 숙성 제임슨 몰트 위스키
  aged_dark_brew: [9720, 'aged'], // 숙성 다크 브루
  aged_cheese_wheel: [1600, 'aged'], // 숙성 치즈 덩어리
  aged_goat_cheese_wheel: [1920, 'aged'], // 숙성 염소 치즈 덩어리
  aged_warped_cheese_wheel: [2240, 'aged'], // 숙성 뒤틀린 치즈 덩어리
  aged_sheep_cheese_wheel: [1920, 'aged'], // 숙성 양 치즈 덩어리
  aged_grain_cheese_wheel: [1280, 'aged'], // 숙성 곡물 치즈 덩어리
  aged_amethyst_cheese_wheel: [2240, 'aged'], // 숙성 자수정 치즈 덩어리
  aged_buffalo_cheese_wheel: [2240, 'aged'], // 숙성 물소 치즈 덩어리
  milk: [16, 'milk'], // 우유
  large_milk: [64, 'milk'], // 큰 우유
  goat_milk: [96, 'milk'], // 염소 우유
  large_goat_milk: [384, 'milk'], // 큰 염소 우유
  sheep_milk: [8, 'milk'], // 양젖
  large_sheep_milk: [32, 'milk'], // 큰 양젖
  buffalo_milk: [64, 'milk'], // 물소 우유
  large_buffalo_milk: [256, 'milk'], // 큰 물소 우유
  amethyst_milk: [80, 'milk'], // 자수정 우유
  large_amethyst_milk: [320, 'milk'], // 큰 자수정 우유
  warped_milk: [96, 'milk'], // 뒤틀린 우유
  large_warped_milk: [384, 'milk'], // 큰 뒤틀린 우유
  large_egg: [32, 'egg'], // 큰 달걀
  large_mayonnaise: [64, 'mayo'], // 큰 마요네즈
  large_duck_egg: [48, 'egg'], // 큰 오리알
  large_duck_mayonnaise: [96, 'mayo'], // 큰 오리알 마요네즈
  large_goose_egg: [64, 'egg'], // 큰 거위알
  large_goose_mayonnaise: [128, 'mayo'], // 큰 거위알 마요네즈
  large_turkey_egg: [96, 'egg'], // 큰 칠면조알
  large_turkey_mayonnaise: [192, 'mayo'], // 큰 칠면조알 마요네즈
  truffle: [512, 'mat'], // 트러플
  fine_wool: [256, 'mat'], // 고급 양털
  animal_feed: [0, 'mat'], // 동물 사료
  milk_pail: [0, 'tool'], // 전용 우유통
  canvas: [80, ''], // 천
  merino_cloth: [4096, ''], // 메리노 천
  oil: [112, ''], // 기름
  coconut_oil: [64, ''], // 코코넛 기름
  truffle_oil: [1536, ''], // 트러플 기름
  oak_resin: [128, ''], // 참나무 수지
  pine_tar: [128, ''], // 솔 타르
  maple_syrup: [192, ''], // 메이플 시럽
  mystic_syrup: [1000, ''], // 신비한 시럽
  sap: [4, ''], // 수액
  sea_biscuit: [0, 'plain'], // 바다 비스킷
}
