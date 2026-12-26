// 자동 기계 5개와 넓은 괭이. 표는 startup_scripts/automation.js
//  - 스킬은 기계를 놓은 사람 것을 써요. 그 사람이 없을 때는 마지막으로 본 스킬을 기억해 둬요 (be.data 의 sk)
//  - 실제 일은 손으로 할 때와 같은 함수를 불러요. 사람 자리에 auWorker 를 넣어서 물건은 상자로, 경험치는 없음
const AU_UUID = Java.loadClass('java.util.UUID')
const AU_SKILLS = ['shepherd', 'triple', 'mana', 'caviar', 'overfish', 'scum', 'mitosis', 'book_bull', 'book_ranch', 'book_hopper']
const auDay = (level) => Math.floor(Number(level.getDayTime()) / 24000)
function auWorker(block, be) {
  let d = be.data, pl = d.contains('own') ? block.level.server.getPlayerList().getPlayer(AU_UUID.fromString(String(d.getString('own')))) : null
  if (pl) {
    let now = AU_SKILLS.filter((k) => global.skHas(pl, k)).join(' ')
    if (now != String(d.getString('sk'))) { d.putString('sk', now); be.save() }
  }
  let sk = String(d.getString('sk')).split(' '), bag = []
  return { bag: bag, give: (s) => { bag.push(Item.of(s)) }, isFake: () => true, isCreative: () => false, setStatusMessage: () => {}, stages: { has: (k) => sk.indexOf(String(k).replace('cv_sk_', '')) >= 0 } }
}
// 상자에 빈칸이 하나는 있어야 일해요. 그래도 남는 것은 기계 위에 떨어뜨려요
const auRoom = (inv) => { for (let i = 0; i < inv.getSlots(); i++) if (inv.getStackInSlot(i).empty) return true; return false }
function auStore(block, inv, bag) { bag.splice(0).forEach((s) => { let left = inv.insertItem(s, false); if (!left.empty) block.up.popItem(left) }) }
function auElectric(block) {
  let x = block.x + 0.5, y = block.y + 0.5, z = block.z + 0.5
  return !!block.level.getEntitiesWithin(AABB.of(x - 8, y - 8, z - 8, x + 8, y + 8, z + 8)).filter((e) => String(e.type) == 'cobblemon:pokemon' && !e.getPokemon().isWild()).find((e) => {
    let hit = false
    e.getPokemon().getTypes().forEach((t) => { if (String(t.getName()).toLowerCase() == 'electric') hit = true })
    return hit
  })
}
// 연료: 상자들에서 레드스톤 가루를 찾아 하나씩 써요
function auFuel(block, invs) {
  let free = auElectric(block), at = () => { for (let v of invs) if (v) for (let i = 0; i < v.getSlots(); i++) if (String(v.getStackInSlot(i).id) == 'minecraft:redstone') return [v, i]; return null }
  return { free: free, ok: () => free || !!at(), use: () => { if (!free) { let a = at(); a[0].extractItem(a[1], 1, false) } } }
}
const AU_WHY = { chest: '아래에 상자를 놓아 주세요', top: '위에 재료 상자를 놓아 주세요', full: '아래 상자가 가득 찼어요', fuel: '레드스톤 가루를 상자에 넣어 주세요' }
function auWhy(be, why, free) {
  let d = be.data
  if (String(d.getString('why')) == why && d.getBoolean('free') == !!free) return
  d.putString('why', why); d.putBoolean('free', !!free); be.save(); be.sync()
}
const auAround = (block, r, up, fn) => { for (let y = -up; y <= up; y++) for (let x = -r; x <= r; x++) for (let z = -r; z <= r; z++) if (fn(block.offset(x, y, z)) === false) return }
const auBox = (block, r) => AABB.of(block.x - r, block.y - r, block.z - r, block.x + r + 1, block.y + r + 1, block.z + r + 1)

const AU_WORK = {
  // 먹이통: 오늘 안 먹은 가축에게 사료 1개씩
  feeding_trough: (block, be) => {
    let inv = be.attachments.inventory, day = auDay(block.level), has = () => { for (let i = 0; i < inv.getSlots(); i++) if (!inv.getStackInSlot(i).empty) return i; return -1 }
    block.level.getEntitiesWithin(auBox(block, global.AUTO.feeding_trough.r)).forEach((t) => {
      if (!global.ANIMALS[String(t.type)] || !t.isAlive()) return
      let d = anData(t, day), i = has()
      if (i < 0 || day <= d.getInt('fed')) return
      inv.extractItem(i, 1, false); d.putInt('fed', day); t.heal(4)
      anFx(t, 'happy_villager', 4)
    })
    let on = String(has() >= 0)
    if (String(block.properties.get('on')) != on) block.set(block.id, { facing: String(block.properties.get('facing')), on: on })
  },
  // 쓰다듬기: 아침 7시(1000틱)부터
  auto_petter: (block, be) => {
    let level = block.level, day = auDay(level)
    if (Number(level.getDayTime()) % 24000 < 1000) return
    block.level.getEntitiesWithin(auBox(block, global.AUTO.auto_petter.r)).forEach((t) => {
      if ((!global.ANIMALS[String(t.type)] && !global.PETS[String(t.type)]) || !t.isAlive()) return
      let d = anData(t, day)
      if (day <= d.getInt('pet')) return
      let s = anState(t, d, day)
      d.putInt('pet', day); d.putBoolean('met', true)
      if (s.hungry || s.cramp) return
      d.putInt('aff', Math.min(1075, d.getInt('aff') + (t.isBaby() ? 10 : 5) * (d.getBoolean('bribe') ? 2 : 1)))
      anFx(t, 'heart', 1)
    })
  },
  // 채집기: 우유, 특산물, (마법 가위를 달면) 고기와 가죽
  auto_grabber: (block, be) => {
    let inv = block.down.inventory, level = block.level, day = auDay(level), noon = Number(level.getDayTime()) % 24000 >= 6000
    if (!inv) { auWhy(be, 'chest'); return }
    let fuel = auFuel(block, [inv]), w = auWorker(block, be), why = ''
    level.getEntitiesWithin(auBox(block, global.AUTO.auto_grabber.r)).forEach((t) => {
      let a = global.ANIMALS[String(t.type)]
      if (why || !a || !t.isAlive() || t.isBaby()) return
      let d = anData(t, day)
      if (!noon && day > d.getInt('pet')) return
      let s = anState(t, d, day)
      if (s.hungry) return
      let jobs = []
      if (a.gifts && day > d.getInt('spec')) jobs.push(() => anSpecial(w, t, d, s, day))
      if (a.milk && !anCanMilk(t, d, s, day)) jobs.push(() => anDoMilk(w, t, d, s, day))
      if (be.data.getBoolean('up') && anHearts(d) >= 5 && day > d.getInt('shear')) jobs.push(() => anShear(w, t, d, s, day))
      for (let job of jobs) {
        if (!auRoom(inv)) { why = 'full'; return }
        if (!fuel.ok()) { why = 'fuel'; return }
        job()
        if (!w.bag.length) continue // 오늘은 나온 것이 없으면 연료도 안 써요
        fuel.use(); auStore(block, inv, w.bag)
        if (s.cramp) d.putInt('aff', Math.max(0, d.getInt('aff') - 50))
      }
    })
    auWhy(be, why || (fuel.ok() ? '' : 'fuel'), fuel.free)
  },
  // 연못 바구니: 어란, (양동이를 달면) 가득 찬 연못의 물고기
  fish_pond_basket: (block, be) => {
    let inv = block.down.inventory
    if (!inv) { auWhy(be, 'chest'); return }
    let fuel = auFuel(block, [inv]), w = auWorker(block, be), why = ''
    auAround(block, global.AUTO.fish_pond_basket.r, 1, (b) => {
      if (String(b.id) != 'kubejs:fish_pond') return
      let e = b.entity, d = e ? e.data : null
      if (!d || !d.contains('fish')) return
      for (let job of ['roe', 'fish']) {
        if (job == 'roe' ? !d.getBoolean('roe') : !be.data.getBoolean('up') || d.getInt('pop') < 10) continue
        if (!auRoom(inv)) { why = 'full'; return false }
        if (!fuel.ok()) { why = 'fuel'; return false }
        if (job == 'roe') fpHarvest(b, e, w); else fpTake(b, e, w)
        fuel.use(); auStore(block, inv, w.bag)
      }
    })
    auWhy(be, why || (fuel.ok() ? '' : 'fuel'), fuel.free)
  },
  // 장인 호퍼: 위 상자 → 장인 기계 → 아래 상자. 완성품을 꺼낼 때 연료 1개
  artisan_hopper: (block, be) => {
    let top = block.up.inventory, inv = block.down.inventory
    if (!inv) { auWhy(be, 'chest'); return }
    if (!top) { auWhy(be, 'top'); return }
    let fuel = auFuel(block, [inv, top]), w = auWorker(block, be), why = '', bag = []
    if (!fuel.ok()) { auWhy(be, 'fuel'); return }
    auAround(block, global.AUTO.artisan_hopper.r, global.AUTO.artisan_hopper.r, (b) => {
      let id = String(b.id)
      if (id.indexOf('kubejs:') != 0 || !global.MACH[id.slice(7)]) return
      let e = b.entity
      if (!e) return
      if (String(b.properties.get('mature')) == 'true') {
        if (!auRoom(inv)) { why = 'full'; return false }
        if (!fuel.ok()) { why = 'fuel'; return false }
        mcTake(b, e).forEach((s) => bag.push(s))
        if (!global.skHas(w, 'book_hopper') || Math.random() >= 0.25) fuel.use()
        auStore(block, inv, bag)
      }
      mcFeed(b, e, top)
    })
    auWhy(be, why, fuel.free)
  }
}
const AU_IDS = Object.keys(global.AUTO).map((x) => 'kubejs:' + x)
BlockEvents.blockEntityTick(AU_IDS, (event) => { let b = event.level.getBlock(event.block.pos); if (b.entity) AU_WORK[String(b.id).split(':')[1]](b, b.entity) })
BlockEvents.placed(AU_IDS, (event) => {
  let be = event.block.entity, pl = event.player
  if (!be || !pl) return
  be.data.putString('own', String(pl.uuid)); auWorker(event.block, be); be.save(); be.sync()
})
// 강화 달기와 지금 상태 보기 (먹이통은 칸이 열려요)
BlockEvents.rightClicked(AU_IDS.slice(1), (event) => {
  if (String(event.hand) != 'MAIN_HAND') return
  let pl = event.player, block = event.block, be = block.entity, a = global.AUTO[String(block.id).split(':')[1]], it = event.item
  if (!be || pl.isFake() || (pl.isShiftKeyDown() && !it.empty)) return
  if (a.up && String(it.id) == a.up && !be.data.getBoolean('up')) {
    let n = it.hoverName.copy()
    be.data.putBoolean('up', true); if (!pl.isCreative()) it.shrink(1)
    block.set(block.id, { facing: String(block.properties.get('facing')), on: 'true' }); be.save(); be.sync()
    pl.setStatusMessage(Text.gold(['', n, Text.of('을(를) 달았어요')]))
    mcSound(block, 'minecraft:block.smithing_table.use', 1.2)
  } else {
    AU_WORK[String(block.id).split(':')[1]](block, be)
    let why = String(be.data.getString('why'))
    pl.setStatusMessage(why ? Text.red(AU_WHY[why]) : Text.green(!a.fuel ? '잘 돌아가고 있어요' : be.data.getBoolean('free') ? '전기 포켓몬 덕분에 연료 없이 돌아가요!' : '잘 돌아가고 있어요'))
  }
  event.cancel()
})
// 부수면 달아 둔 강화도 돌려줘요 (장인 기계 포함)
BlockEvents.broken(AU_IDS.concat(Object.keys(global.MACH_UP).map((x) => 'kubejs:' + x)), (event) => {
  let b = event.block, k = String(b.id).split(':')[1], be = b.entity
  if (!be || !be.data.getBoolean('up') || event.player.isCreative()) return
  b.popItem(global.AUTO[k] ? global.AUTO[k].up : global.MACH_UP[k][0])
})

// ---------- 넓은 괭이 ----------
const AU_CD = Java.loadClass('net.minecraft.core.component.DataComponents')
const auWide = (it) => { let c = it.get(AU_CD.CUSTOM_DATA); return c ? c.copyTag().getInt('cv_wide') : 0 }
const AU_SOIL = { 'minecraft:grass_block': 'minecraft:farmland', 'minecraft:dirt': 'minecraft:farmland', 'minecraft:dirt_path': 'minecraft:farmland', 'minecraft:coarse_dirt': 'minecraft:dirt' }
BlockEvents.rightClicked(Object.keys(AU_SOIL), (event) => {
  let pl = event.player, b = event.block, it = event.item, w = auWide(it)
  if (!w || String(event.hand) != 'MAIN_HAND' || pl.isShiftKeyDown() || String(event.facing) == 'down' || !it.hasTag('minecraft:hoes') || !b.up.blockState.isAir()) return
  cvQ(pl, 'cv_hoe')
  for (let x = -w; x <= w; x++) for (let z = -w; z <= w; z++) { // 가운데 칸은 원래 괭이질이 해요
    let q = b.offset(x, 0, z), to = AU_SOIL[String(q.id)]
    if ((x || z) && to && q.up.blockState.isAir()) q.set(to)
  }
})
ServerEvents.modifyRecipeResult('kubejs:wide_hoe', (event) => {
  let hoe = null, n = 0
  for (let i = 0; i < event.grid.size(); i++) {
    let s = event.grid.getItem(i), id = String(s.id)
    if (id.indexOf('kubejs:wide_hoe_') == 0) n = Number(id.slice(-1)); else if (!s.empty) hoe = s
  }
  let out = hoe.copyWithCount(1)
  out.setCustomData({ cv_wide: Math.max(n, auWide(hoe)) })
  let k = Math.max(n, auWide(hoe)) * 2 + 1
  out.setLore([Text.gold(`넓은 괭이: 한 번에 ${k}×${k}칸`)])
  event.success(out)
})

ServerEvents.recipes((event) => {
  let K = { A: 'numismatics:ancient_coin', N: 'minecraft:netherite_ingot', R: 'minecraft:redstone_block', h: 'minecraft:hopper' }
  let add = (id, mid) => event.shaped(`kubejs:${id}`, [' A ', 'NmN', 'RhR'], { A: K.A, N: K.N, R: K.R, h: K.h, m: mid }).id(`kubejs:machine/${id}`)
  add('auto_grabber', 'kubejs:animal_feed'); add('fish_pond_basket', 'crabbersdelight:crab_trap'); add('artisan_hopper', 'minecraft:barrel')
  for (let n of [1, 2]) event.shapeless('minecraft:iron_hoe', ['#minecraft:hoes', `kubejs:wide_hoe_${n}`]).modifyResult('kubejs:wide_hoe').id(`kubejs:machine/wide_hoe_${n}`)
})
