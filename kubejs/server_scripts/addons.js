// 애드온 조합법: 포케내비·포케파인더·낚시내비에 드는 에레키부스터와 업그레이드는 구하기 어려워서 쉬운 재료로 바꿔요
ServerEvents.recipes((event) => {
  event.replaceInput({ mod: 'cobblenav' }, 'cobblemon:electirizer', 'minecraft:redstone_block')
  event.replaceInput({ mod: 'cobblenav' }, 'cobblemon:upgrade', 'minecraft:gold_ingot')
})
