// Rhino 는 반복문 안의 const 를 다시 선언으로 봐서 오류가 나요 → 안에서는 let 만 써요
// 출하함 판매 (썬셋 벨리 방식)
//  - 기본 출하함: 날이 바뀌면(아침 6시, 잠을 자서 넘어간 것 포함) 팔아요
//  - 스마트 출하함: 약 3분(4000틱)마다 팔아요
//  - 값 = 가격표 x 품질 별 x 제철 x 주인 스킬(분류별). 주인은 출하함을 놓은 사람이에요.
const SB_COINS = [['numismatics:prismatic_coin', 16777216], ['numismatics:ancient_coin', 262144], ['numismatics:neptunium_coin', 32768], ['numismatics:sun', 4096], ['numismatics:crown', 512], ['numismatics:cog', 64], ['numismatics:sprocket', 16], ['numismatics:bevel', 8], ['numismatics:spur', 1]]
const SB_SEASON = (() => { try { return Java.loadClass('sereneseasons.api.season.SeasonHelper') } catch (e) { console.warn('출하함: Serene Seasons 를 못 불러와서 제철 보너스 없음'); return null } })()
const SB_SMART_TICKS = 4000
const SB_UUID = Java.loadClass('java.util.UUID')
// 스킬 판매가 보너스: 분류 → [스테이지, 배수]. 여러 개면 가장 큰 것 하나만 (썬셋 벨리처럼 중첩 안 됨)
const SB_SKILL = {
  crop: [['cv_sk_tiller', 1.15]],
  artisan: [['cv_sk_artisan', 1.2], ['cv_sk_artful_tycoon', 1.8]],
  gem: [['cv_sk_gem_seller', 1.25], ['cv_sk_gem_tycoon', 1.5]],
  explore: [['cv_sk_fence', 1.5], ['cv_sk_looting_tycoon', 2]],
  berry: [['cv_sk_berry_1', 1.2], ['cv_sk_berry_2', 1.5]],
  fish: [['cv_sk_fish_seller', 1.25], ['cv_sk_fish_tycoon', 1.5]],
  animal: [['cv_sk_animal_seller', 1.25]],
}
const SB_BOOK = { fish: 'cv_sk_book_fish', explore: 'cv_sk_book_loot', gem: 'cv_sk_book_gems' } // 책은 스킬에 곱해져요
// 5장 "제철 보너스 받기" / "한 번에 5000 스퍼" 퀘스트 번호 (qgen/gen.js 의 money:7, money:8)
const SB_Q_SEASON = '752B84FA2944CAE4', SB_Q_BIG = '5F5CB5D5D1B7AF2A'
const SB_BIG = 5000

function sbSeason(level) {
  if (!SB_SEASON) return null
  try { return String(SB_SEASON.getSeasonState(level).getSeason().name()).toLowerCase() } catch (e) { return null }
}
function sbQuest(pl, stage, qid) {
  if (pl.stages.has(stage)) return
  pl.stages.add(stage)
  pl.server.runCommandSilent(`ftbquests change_progress ${pl.username} complete ${qid}`)
}
// 품질 별: Quality Food 가 붙인 정보에서 iron/gold/diamond 를 찾아요
function sbQuality(st) {
  let s
  try { s = String(st.getComponentsPatch()) } catch (e) { return null }
  if (s.indexOf('quality_food') < 0) return null
  let m = s.match(/quality_food:(iron|gold|diamond)/)
  return m ? m[1] : null
}
// 주인의 스테이지: 접속 중이면 바로 읽고 저장, 아니면 저장해 둔 것
function sbOwnerStages(server, uuid) {
  let store = server.persistentData.getCompound('cvStages')
  let pl = uuid ? server.getPlayerList().getPlayer(SB_UUID.fromString(uuid)) : null
  if (pl) {
    let list = []
    pl.stages.getAll().forEach((x) => list.push(String(x)))
    store.putString(uuid, list.join(','))
    server.persistentData.put('cvStages', store)
    return { list: list, player: pl }
  }
  let saved = uuid && store.contains(uuid) ? String(store.getString(uuid)).split(',') : []
  return { list: saved, player: null }
}
function sbSkillMult(stages, cat) {
  let best = 1
  let rows = SB_SKILL[cat] || []
  for (let i = 0; i < rows.length; i++) if (stages.indexOf(rows[i][0]) >= 0 && rows[i][1] > best) best = rows[i][1]
  if (SB_BOOK[cat] && stages.indexOf(SB_BOOK[cat]) >= 0) best *= 1.25
  return best
}
// 물건 하나하나를 보는 책: 절임, 어란, 작물의 별
function sbBookMult(stages, id, q) {
  let has = (k) => stages.indexOf('cv_sk_book_' + k) >= 0, m = 1
  if (/^kubejs:.*_preserves$/.test(id) && has('pickle')) m *= 2
  if (/_roe$/.test(id) && has('roe')) m *= 1.5
  if (q && global.SHIP.catOf[id] == 'crop' && has('soil')) m *= (global.SHIP.quality[q] * 2 - 1) / global.SHIP.quality[q]
  return m
}
function sbNotify(pl, sold, earned) {
  // 알림 칸이 좁아서 두 줄로: "출하함 · N개 판매" / "+돈 스퍼"
  let text = Text.of([Text.of(`출하함 · ${sold}개 판매`).color(0xffd27a), '\n', Text.of(`+${earned} 스퍼`).color(0xffffff)])
  try {
    pl.notify({ text: text, backgroundColor: '#2a1a0c', borderColor: '#8a5a2b', outlineColor: '#1a0f06', duration: 5000 })
  } catch (e) { pl.tell(Text.gold(`[출하함] ${sold}개를 팔아서 ${earned} 스퍼를 벌었어요.`)) }
}
// 실제 판매. 판 개수와 번 돈을 돌려줘요
function sbSell(event) {
  let level = event.level
  let be = event.block.entity
  let inv = be.attachments.inventory
  let cfg = global.SHIP
  let season = sbSeason(level)
  let owner = be.data.contains('owner') ? String(be.data.getString('owner')) : ''
  let os = sbOwnerStages(level.server, owner)
  let total = be.data.getDouble('rest') // 소수점 남은 것
  let sold = 0
  let inSeason = false
  for (let i = 0; i < inv.slots; i++) {
    let st = inv.getStackInSlot(i)
    if (st.empty) continue
    let id = String(st.id)
    let p = cfg.prices[id]
    if (!p) continue
    let s = cfg.seasons[id]
    let bonus = season && s && s.indexOf(season) >= 0
    if (bonus) inSeason = true
    let q = sbQuality(st)
    let v = p * (q ? cfg.quality[q] : 1) * (bonus ? 1 + cfg.bonus : 1) * sbSkillMult(os.list, cfg.catOf[id]) * sbBookMult(os.list, id, q)
    total += v * st.count
    sold += st.count
    inv.setStackInSlot(i, Item.empty)
  }
  if (!sold) return null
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
  // 알림: 주인이 접속 중이면 주인에게, 주인이 없으면 근처 사람에게
  let told = os.player ? [os.player] : event.block.getPlayersInRadius(48)
  told.forEach((pl) => {
    sbNotify(pl, sold, earned)
    if (inSeason) sbQuest(pl, 'cv_season_sale', SB_Q_SEASON)
    if (earned >= SB_BIG) sbQuest(pl, 'cv_big_sale', SB_Q_BIG)
  })
  return earned
}

BlockEvents.blockEntityTick('kubejs:shipping_bin', (event) => {
  let be = event.block.entity
  let day = Math.floor(Number(event.level.getDayTime()) / 24000)
  if (!be.data.contains('day')) { be.data.putLong('day', day); be.save(); return }
  if (be.data.getLong('day') >= day) return
  be.data.putLong('day', day)
  sbSell(event)
  be.save()
})
BlockEvents.blockEntityTick('kubejs:smart_shipping_bin', (event) => {
  let be = event.block.entity
  let now = Number(event.level.levelData.getGameTime())
  if (!be.data.contains('next')) { be.data.putLong('next', now + SB_SMART_TICKS); be.save(); return }
  if (now < be.data.getLong('next')) return
  be.data.putLong('next', now + SB_SMART_TICKS)
  sbSell(event)
  be.save()
})
// 놓은 사람을 주인으로 기록해요
BlockEvents.placed(['kubejs:shipping_bin', 'kubejs:smart_shipping_bin'], (event) => {
  if (!event.player) return
  let be = event.block.entity
  if (!be) return
  be.data.putString('owner', String(event.player.uuid))
  be.data.putString('ownerName', String(event.player.username))
  be.save()
  event.player.tell(Text.gray('이 출하함의 주인이 됐어요. 판매가에 내 스킬이 적용돼요.'))
})
// 접속할 때 스테이지를 저장해 둬요 (꺼져 있을 때 판매용)
PlayerEvents.loggedIn((event) => sbOwnerStages(event.server, String(event.player.uuid)))

ServerEvents.recipes((event) => {
  event.shaped('kubejs:shipping_bin', ['PSP', 'PCP', 'PPP'], { P: '#minecraft:planks', S: '#minecraft:wooden_slabs', C: 'minecraft:chest' })
})
