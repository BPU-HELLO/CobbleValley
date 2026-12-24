// 풍선 상자: 우클릭으로도 터져요 (원래는 때리거나 화살로만)
ItemEvents.entityInteracted((event) => {
  if (String(event.target.type) != 'balloonbox:balloonbox' || event.hand != 'MAIN_HAND') return
  event.player.swing('MAIN_HAND', true)
  event.target.attack(event.player.damageSources().playerAttack(event.player), 1)
  event.cancel()
})
