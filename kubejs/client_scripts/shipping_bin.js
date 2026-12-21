// 가격표에 있는 물건에 출하 가격 보여 주기
const SB_KO = { spring: '봄', summer: '여름', autumn: '가을', winter: '겨울' }
ItemEvents.modifyTooltips((event) => {
  let cfg = global.SHIP
  for (let id in cfg.prices) {
    let s = cfg.seasons[id]
    let line = [Text.gold(`출하 가격: ${cfg.prices[id]} 스퍼`)]
    if (s) line.push(Text.green(` (제철 ${s.map((x) => SB_KO[x]).join('·')} +${Math.round(cfg.bonus * 100)}%)`))
    event.add(id, [Text.of(line)])
  }
  event.add('kubejs:shipping_bin', [Text.gray('물건을 넣어 두면 다음 날 아침 6시에 팔려요.')])
})
