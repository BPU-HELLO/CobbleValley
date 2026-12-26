// 장인 기계: 재료를 들고 우클릭 → 아침마다 하루씩 → 느낌표가 뜨면 우클릭해 꺼내기
//  - 자료(be.data): out 완성품, n 개수, left 남은 날, last 마지막으로 센 날. 재료·완성품은 안쪽 칸에 있어서 부수면 나와요
//  - up: 강화 아이템을 달았는지 (global.MACH_UP, startup_scripts/automation.js)
//  - 날짜만 세니까 멀리 가 있어도 돌아오면 지난 날만큼 진행돼요
const MC_IDS = Object.keys(global.MACH).map((x) => 'kubejs:' + x)
const MC_QU = Java.loadClass('de.cadentem.quality_food.util.QualityUtils')
const MC_PERSIST = Java.loadClass('net.minecraft.world.level.block.state.properties.BlockStateProperties').PERSISTENT
const MC_BACK = { north: [0, 1, 'south'], south: [0, -1, 'north'], west: [1, 0, 'east'], east: [-1, 0, 'west'] }

const mcDay = (level) => Math.floor(Number(level.getDayTime()) / 24000)
const mcDef = (block) => global.MACH[String(block.id).split(':')[1]]
const mcIs = (block, k) => String(block.properties.get(k)) == 'true'
const mcName = (id) => Item.of(id).hoverName
const mcSay = (pl, t) => pl.setStatusMessage(t)
function mcState(block, working, mature) {
  let p = {}
  block.properties.forEach((k, v) => { p[k] = String(v) })
  p.working = String(working); p.mature = String(mature)
  block.set(block.id, p)
}
const mcSound = (b, id, pitch) => b.level.server.runCommandSilent(`execute in ${b.level.dimension} run playsound ${id} block @a ${b.x} ${b.y} ${b.z} 0.6 ${pitch}`)
function mcSave(be) { be.save(); be.sync() }
const mcUp = (be, block, id) => be.data.getBoolean('up') && String(block.id) == 'kubejs:' + id
const mcNeed = (block, be) => (mcUp(be, block, 'preserves_jar') ? 3 : mcDef(block).n)
// 완성품을 꺼내 목록으로 줘요 (강화한 기계는 덤도 함께)
function mcTake(block, be) {
  let inv = be.attachments.inventory, out = inv.getStackInSlot(0).copy(), list = [out], id = String(out.id), up = (k) => mcUp(be, block, k)
  if (up('fish_smoker') || up('recycling_machine') || (up('dehydrator') && /mushroom|fungus|shroom|agaric|roundhead/.test(id)) || (up('loom') && Math.random() < 0.25) || (up('crystalarium') && Math.random() < 0.1)) {
    let more = out.copy()
    if (up('loom') || up('crystalarium')) more.setCount(1)
    list.push(more)
  }
  if (up('mayonnaise_machine') && Math.random() < 0.05) list[0] = Item.of('kubejs:supreme_mayonnaise')
  if (up('seed_maker') && Math.random() < 0.05) list.push(Item.of('minecraft:torchflower_seeds'))
  inv.setStackInSlot(0, Item.empty)
  mcReset(block, be); mcSound(block, 'minecraft:entity.item.pickup', 1)
  if (String(block.id) == 'kubejs:tapper') mcTap(block, be)
  return list
}
// 쉬고 있는 기계에 상자(top)의 재료 넣기 (장인 호퍼)
function mcFeed(block, be, top) {
  let m = mcDef(block), n = mcNeed(block, be), have = {}
  if (String(block.id) == 'kubejs:tapper' || mcIs(block, 'working') || mcIs(block, 'mature')) return false
  for (let i = 0; i < top.getSlots(); i++) {
    let s = top.getStackInSlot(i), id = String(s.id)
    if (s.empty || !m.r[id]) continue
    have[id] = (have[id] || 0) + s.count
    if (have[id] < n) continue
    let first = s.copyWithCount(n)
    for (let k = 0, left = n; k <= i && left > 0; k++) if (String(top.getStackInSlot(k).id) == id) left -= top.extractItem(k, left, false).count
    be.attachments.inventory.setStackInSlot(0, first)
    mcStart(block, be, m.r[id]); mcSound(block, 'minecraft:block.barrel.close', 1.2)
    return true
  }
  return false
}
function mcStart(block, be, r) {
  be.data.putString('out', r[0]); be.data.putInt('n', r[1]); be.data.putInt('left', mcUp(be, block, 'aging_cask') ? Math.ceil(r[2] / 2) : r[2]); be.data.putInt('last', mcDay(block.level))
  be.data.remove('why')
  mcState(block, true, false); mcSave(be)
}
function mcFinish(block, be) {
  let inv = be.attachments.inventory, was = inv.getStackInSlot(0)
  let id = String(be.data.getString('out'))
  // 품질 별은 훈제기만 지켜요
  if (String(block.id) == 'kubejs:fish_smoker' && MC_QU.hasQuality(was)) { let q = MC_QU.getQuality(was); id += `[quality_food:quality={level:${q.level()},type:"${q.type()}"}]` }
  let out = Item.of(id, be.data.getInt('n'))
  inv.setStackInSlot(0, out)
  be.data.putInt('left', 0)
  mcState(block, false, true); mcSave(be)
}
function mcReset(block, be) {
  be.data.remove('out'); be.data.remove('n'); be.data.remove('left')
  mcState(block, false, false); mcSave(be)
}

// ---------- 수액 채취기 ----------
function mcLog(block) {
  let b = MC_BACK[String(block.properties.get('facing'))]
  return block.offset(b[0], 0, b[1])
}
// 저절로 자란 나뭇잎이 있는 나무인지 (통나무만 세워 둔 것은 안 돼요)
function mcTree(level, log, leaves) {
  for (let y = 1; y <= 14; y++) for (let r = 0; r <= 3; r++) for (let dx = -r; dx <= r; dx++) for (let dz = -r; dz <= r; dz++) {
    if (Math.max(Math.abs(dx), Math.abs(dz)) != r) continue
    let b = log.offset(dx, y, dz)
    if (leaves.indexOf(String(b.id)) >= 0 && String(b.properties.get('persistent')) == 'false') return true
  }
  return false
}
// 같은 나무 기둥에 이미 일하는 채취기가 있는지
function mcTapped(block, log) {
  let id = String(log.id)
  for (let d of [-1, 1]) for (let y = 1; y <= 24; y++) if (mcTapAt(block, log.offset(0, d * y, 0), id) == 1) return true; else if (String(log.offset(0, d * y, 0).id) != id) break
  return mcTapAt(block, log, id) == 1
}
function mcTapAt(block, log, id) {
  if (String(log.id) != id) return 0
  for (let k of ['north', 'south', 'west', 'east']) {
    let b = MC_BACK[k], t = log.offset(-b[0], 0, -b[1])
    if (t.x == block.x && t.y == block.y && t.z == block.z) continue
    if (String(t.id) == 'kubejs:tapper' && String(t.properties.get('facing')) == k && (mcIs(t, 'working') || mcIs(t, 'mature'))) return 1
  }
  return 0
}
function mcTap(block, be) {
  let log = mcLog(block), r = global.MACH.tapper.r[String(log.id)], why = ''
  if (!r) why = '수액이 나오는 나무 옆면에 달아 주세요'
  else if (!mcTree(block.level, log, r[3])) why = '나뭇잎이 달린 자연 나무에만 달 수 있어요'
  else if (mcTapped(block, log)) why = '이 나무에는 이미 채취기가 있어요'
  if (!why) { mcStart(block, be, r); return '' }
  if (String(be.data.getString('why')) != why) { be.data.putString('why', why); mcSave(be) }
  return why
}

BlockEvents.blockEntityTick(MC_IDS, (event) => {
  let block = event.level.getBlock(event.block.pos), be = block.entity // event.block 은 놓은 순간의 상태로 굳어 있어서 새로 읽어요
  if (!be) return
  let tap = String(block.id) == 'kubejs:tapper'
  if (!mcIs(block, 'working')) {
    if (tap && !mcIs(block, 'mature')) mcTap(block, be)
    return
  }
  if (tap && !global.MACH.tapper.r[String(mcLog(block).id)]) { mcReset(block, be); return } // 나무를 베었어요
  let day = mcDay(block.level), last = be.data.getInt('last')
  if (day == last) return
  be.data.putInt('last', day)
  let left = be.data.getInt('left') - Math.max(0, day - last) // 시간을 거꾸로 돌리면 그대로
  be.data.putInt('left', left)
  if (left <= 0) mcFinish(block, be); else mcSave(be)
})

BlockEvents.placed('kubejs:tapper', (event) => {
  // 비스듬히 달아도 나무 쪽을 등지게 돌려요
  let block = event.block, rs = global.MACH.tapper.r
  if (rs[String(mcLog(block).id)]) return
  for (let k of ['north', 'south', 'west', 'east']) {
    let b = MC_BACK[k]
    if (rs[String(block.offset(b[0], 0, b[1]).id)]) { block.set(block.id, { facing: k, working: 'false', mature: 'false' }); return }
  }
})

BlockEvents.rightClicked(MC_IDS, (event) => {
  if (String(event.hand) != 'MAIN_HAND') return
  let pl = event.player, block = event.block, be = block.entity, m = mcDef(block)
  if (!be || !m || pl.isFake() || (pl.isCrouching() && !event.item.empty)) return
  let inv = be.attachments.inventory, tap = String(block.id) == 'kubejs:tapper', took = mcIs(block, 'mature')
  let empty = event.item.empty // 꺼낸 물건이 빈손에 들어와도 다시 넣지 않게
  if (took) {
    let list = mcTake(block, be)
    if (tap && global.skHas(pl, 'book_syrup')) list.push(list[0].copy())
    if (String(block.id) == 'kubejs:aging_cask' && global.skHas(pl, 'aged') && Math.random() < 0.05) { list.push(Item.of('cobblemon:rare_candy'), Item.of('kubejs:prize_ticket')); pl.tell(Text.gold('숙성통 바닥에서 이상한사탕과 경품 티켓을 찾았어요!')) }
    list.forEach((s) => { if (/^kubejs:aged_.*_roe$/.test(String(s.id))) cvQ(pl, 'cv_p_aged'); pl.give(s) })
    cvQMach(pl, String(block.id).split(':')[1])
    global.skXp(pl, 'farming', m.xp)
    if (tap || empty) { event.cancel(); return }
  } else if (mcIs(block, 'working')) {
    mcSay(pl, Text.of([mcName(be.data.getString('out')), Text.of(` · ${be.data.getInt('left')}일 남았어요`)]))
    event.cancel(); return
  } else if (tap) {
    let why = mcTap(block, be)
    mcSay(pl, Text.of(why || '수액을 모으기 시작했어요'))
    event.cancel(); return
  }
  let it = event.item, r = m.r[String(it.id)], u = global.MACH_UP[String(block.id).split(':')[1]], n = mcNeed(block, be)
  if (u && String(it.id) == u[0] && !took) {
    if (be.data.getBoolean('up')) mcSay(pl, Text.of('이미 강화한 기계예요'))
    else { be.data.putBoolean('up', true); mcSave(be); cvQ(pl, 'cv_m_up'); if (!pl.isCreative()) it.shrink(1); mcSay(pl, Text.gold(`기계를 강화했어요! ${u[3]}`)); mcSound(block, 'minecraft:block.smithing_table.use', 1.2) }
    event.cancel(); return
  }
  if (!r) { if (!took) mcSay(pl, Text.of(`${m.need}를 넣어 주세요`)); event.cancel(); return }
  if (it.count < n) { if (!took) mcSay(pl, Text.of([mcName(it.id), Text.of(` ${n}개가 필요해요 (지금 ${it.count}개)`)])); event.cancel(); return }
  inv.setStackInSlot(0, it.copyWithCount(n))
  if (!pl.isCreative()) it.shrink(n)
  mcStart(block, be, r)
  mcSound(block, 'minecraft:block.barrel.close', 1.2)
  mcSay(pl, Text.of([mcName(r[0]), Text.of(` · ${be.data.getInt('left')}일 걸려요`)]))
  event.cancel()
})

ServerEvents.recipes((event) => {
  const K = { l: '#minecraft:logs', b: 'minecraft:barrel', C: 'minecraft:copper_block', p: 'kubejs:pine_tar', a: 'minecraft:amethyst_shard', c: 'minecraft:composter', e: 'minecraft:emerald', g: 'minecraft:gold_block', r: 'minecraft:redstone_block', n: 'minecraft:nautilus_shell', N: 'aquaculture:neptunium_ingot', L: 'oreganized:lead_block' }
  let add = (id, rows, own) => {
    let key = {}
    for (let ch of rows.join('')) if (ch != ' ') key[ch] = own && own[ch] ? own[ch] : K[ch]
    event.shaped(`kubejs:${id}`, rows, key).id(`kubejs:machine/${id}`)
  }
  add('tapper', [' C ', 'lwl', ' a '], { w: 'minecraft:bucket' })
  add('preserves_jar', ['lll', 'lbl', 'oCo'], { o: 'minecraft:coal_block' })
  add('mayonnaise_machine', [' p ', 'lcl', 'CaC'])
  add('dehydrator', ['lGl', 'pbp', 'lrl'], { G: 'minecraft:glass' })
  add('loom', ['l  ', 'l  ', 'ltl'], { t: 'minecraft:loom' })
  add('seed_maker', [' a ', 'pcp', 'lgl'])
  add('oil_maker', ['CCe', 'CCj', 'lgl'], { j: 'supplementaries:jar' })
  add('recycling_machine', ['lIl', 'qbq', 'lIl'], { I: 'minecraft:iron_block', q: 'minecraft:quartz' })
  add('aging_cask', [' e ', 'pbp', 'LpL'])
  add('fish_smoker', ['lnl', 'PsP', 'lNl'], { P: 'minecraft:prismarine_crystals', s: 'minecraft:smoker' })
  add('bait_maker', [' n ', 'NmN', 'zzz'], { m: 'kubejs:seed_maker', z: 'create:zinc_ingot' })
  add('crystalarium', ['iii', 'SDS', 'LrL'], { i: 'oreganized:lead_ingot', S: 'minecraft:netherite_ingot', D: 'minecraft:diamond_block' })
  // 판매용 → 쓰는 물건 (거꾸로는 안 돼요)
  event.shapeless('farmersdelight:canvas', ['kubejs:canvas']).id('kubejs:machine/canvas')
  event.shapeless('autumnity:syrup_bottle', ['kubejs:maple_syrup']).id('kubejs:machine/syrup')
})
