// 가격표에 있는 물건에 출하 가격·분류·제철·품질 보여 주기 (값은 startup_scripts/shipping_prices.js)
const SB_KO = { spring: '봄', summer: '여름', autumn: '가을', winter: '겨울' }
const SB_QKO = { iron: '은 별', gold: '금 별', diamond: '이리듐 별' }
function sbQualityC(st) {
  let s
  try { s = String(st.getComponentsPatch()) } catch (e) { return null }
  if (s.indexOf('quality_food') < 0) return null
  let m = s.match(/quality_food:(iron|gold|diamond)/)
  return m ? m[1] : null
}
// 25600 → 25,600 (개당 값의 소수점은 한 자리까지)
function sbComma(v) {
  let a = String(Math.round(v * 10) / 10).split('.')
  return a[0].replace(/\B(?=(\d{3})+$)/g, ',') + (a[1] && a[1] != '0' ? '.' + a[1] : '')
}
ItemEvents.modifyTooltips((event) => {
  event.modify(Object.keys(global.SHIP.prices), (t) => t.dynamic('cv_ship_price'))
  for (let k of ['pokemon', 'seed', 'general', 'book', 'carpenter']) {
    event.add(`kubejs:merchant_ticket_${k}`, Text.green('우클릭하면 마을에 상인을 초대할 수 있어요.'))
    event.add(`kubejs:merchant_home_${k}`, [Text.gray('놓으면 상인이 찾아와요. 위로 두 칸이 비어 있어야 해요.'), Text.gray('캐면 상인이 떠나고 다시 가져갈 수 있어요.')])
  }
  event.add('kubejs:shipping_bin', [Text.gray('물건을 넣어 두면 다음 날 아침 6시에 팔려요.'), Text.gray('놓은 사람의 스킬이 판매가에 적용돼요.')])
  event.add('kubejs:smart_shipping_bin', [Text.gray('물건을 넣어 두면 약 3분마다 팔려요.'), Text.gray('호퍼나 Create로 넣어도 돼요.')])
})
ItemEvents.dynamicTooltips('cv_ship_price', (event) => {
  let cfg = global.SHIP
  let id = String(event.item.id)
  let p = cfg.prices[id]
  if (!p) return
  let q = sbQualityC(event.item)
  let one = p * (q ? cfg.quality[q] : 1)
  let n = event.item.count
  let line = [Text.gold(`출하 가격: ${sbComma(one * n)} 스퍼`)]
  if (n > 1) line.push(Text.gray(` (${sbComma(one)} x ${n}개)`))
  if (q) line.push(Text.lightPurple(` (${SB_QKO[q]} x${cfg.quality[q]})`))
  event.add(Text.of(line))
  let s = cfg.seasons[id]
  let sub = [Text.aqua(`분류: ${cfg.catNames[cfg.catOf[id]]}`)]
  if (s) sub.push(Text.green(`  제철 ${s.map((x) => SB_KO[x]).join('·')} +${Math.round(cfg.bonus * 100)}%`))
  event.add(Text.of(sub))
})
// 동전을 여러 개 겹치면 합친 값도 보여 주기
const SB_COIN = { 'numismatics:spur': 1, 'numismatics:bevel': 8, 'numismatics:sprocket': 16, 'numismatics:cog': 64, 'numismatics:crown': 512, 'numismatics:sun': 4096, 'numismatics:neptunium_coin': 32768, 'numismatics:ancient_coin': 262144, 'numismatics:prismatic_coin': 16777216 }
ItemEvents.modifyTooltips((event) => {
  event.modify(Object.keys(SB_COIN), (t) => t.dynamic('cv_coin_sum'))
  let up = { spur: '코그 1개가', bevel: '크라운 1개가', sprocket: '크라운 2개가', cog: '썬 1개가', crown: '넵튜늄 동전 1개가', sun: '고대 동전 1개가', neptunium_coin: '고대 동전 8개가' }
  for (let k in up) event.add('numismatics:' + k, Text.gray(`64개를 들고 우클릭하면 ${up[k]} 돼요.`))
})
ItemEvents.dynamicTooltips('cv_coin_sum', (event) => {
  let n = event.item.count, one = SB_COIN[String(event.item.id)]
  if (one && n > 1) event.add(Text.of([Text.gold(`합계: ${sbComma(one * n)} 스퍼`), Text.gray(` (${sbComma(one)} x ${n}개)`)]))
})
