// Rhino 는 반복문 안의 const 를 다시 선언으로 봐서 오류가 나요 → 안에서는 let 만 써요
// 출하함 판매: 날이 바뀌면(아침 6시, 잠을 자서 넘어간 것 포함) 안에 든 물건을 가격표대로 팔고 동전을 넣어 줘요
const SB_COINS = [['numismatics:sun', 4096], ['numismatics:crown', 512], ['numismatics:cog', 64], ['numismatics:sprocket', 16], ['numismatics:bevel', 8], ['numismatics:spur', 1]]
const SB_SEASON = (() => { try { return Java.loadClass('sereneseasons.api.season.SeasonHelper') } catch (e) { console.warn('출하함: Serene Seasons 를 못 불러와서 제철 보너스 없음'); return null } })()

function sbSeason(level) {
  if (!SB_SEASON) return null
  try { return String(SB_SEASON.getSeasonState(level).getSeason().name()).toLowerCase() } catch (e) { return null }
}

BlockEvents.blockEntityTick('kubejs:shipping_bin', (event) => {
  let level = event.level
  let be = event.block.entity
  let day = Math.floor(Number(level.getDayTime()) / 24000)
  if (!be.data.contains('day')) { be.data.putLong('day', day); be.save(); return }
  if (be.data.getLong('day') >= day) return
  be.data.putLong('day', day)

  let inv = be.attachments.inventory
  let cfg = global.SHIP
  let season = sbSeason(level)
  let total = be.data.getDouble('rest') // 소수점 남은 것
  let sold = 0
  for (let i = 0; i < inv.slots; i++) {
    let st = inv.getStackInSlot(i)
    if (st.empty) continue
    let id = String(st.id)
    let p = cfg.prices[id]
    if (!p) continue
    let s = cfg.seasons[id]
    total += p * st.count * (season && s && s.indexOf(season) >= 0 ? 1 + cfg.bonus : 1)
    sold += st.count
    inv.setStackInSlot(i, Item.empty)
  }
  if (!sold) { be.save(); return }
  let left = Math.floor(total)
  be.data.putDouble('rest', total - left)
  let earned = left
  for (let k = 0; k < SB_COINS.length; k++) {
    let coin = SB_COINS[k][0], v = SB_COINS[k][1]
    let n = Math.floor(left / v)
    left -= n * v
    while (n > 0) {
      let take = Math.min(n, 64)
      n -= take
      let rest = Item.of(coin, take)
      for (let i = 0; i < inv.slots && !rest.empty; i++) rest = inv.insertItem(i, rest, false)
      if (!rest.empty) event.block.popItemFromFace(rest, 'up') // 자리가 없으면 위로 튀어나옴
    }
  }
  be.save()
  event.block.getPlayersInRadius(48).forEach((pl) => pl.tell(Text.gold(`[출하함] ${sold}개를 팔아서 ${earned} 스퍼를 벌었어요.`)))
})

ServerEvents.recipes((event) => {
  event.shaped('kubejs:shipping_bin', ['PSP', 'PCP', 'PPP'], { P: '#minecraft:planks', S: '#minecraft:wooden_slabs', C: 'minecraft:chest' })
})
