ItemEvents.modifyTooltips((event) => {
  for (let c of Object.keys(global.SK_NAMES)) event.add(`kubejs:regret_${c}`, [Text.gray(`우클릭하면 ${global.SK_NAMES[c]} 스킬을 모두 되돌리고 포인트를 돌려받아요.`)])
})
