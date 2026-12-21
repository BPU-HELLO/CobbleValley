// 상인 초대권: 땅에 대고 쓰면 상인 NPC가 나와요 (소환·회수는 server_scripts/merchants.js)
StartupEvents.registry('item', (event) => {
  for (let k of ['pokemon', 'seed', 'general']) {
    event.create(`kubejs:merchant_ticket_${k}`).texture('easy_npc:item/easy_npc_preset').maxStackSize(1).glow(true)
  }
})
