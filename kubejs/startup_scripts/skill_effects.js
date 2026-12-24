// 스킬 트리: 낚시·목축·탐험 기능 스킬 (NeoForge 신호를 직접 들어요)
const FX_SP = Java.loadClass('net.minecraft.server.level.ServerPlayer')
const FX_ENEMY = Java.loadClass('net.minecraft.world.entity.monster.Enemy')
const FX_AABB = Java.loadClass('net.minecraft.world.phys.AABB')
const FX_REG = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
const FX_SEASON = Java.loadClass('sereneseasons.api.season.SeasonHelper')
const FX = 'net.neoforged.neoforge.event.'
// 여기서 난 오류가 그대로 나가면 서버가 꺼져요. 막고 기록만 남겨요
const fxOn = (cls, fn) => NativeEvents.onEvent('lowest', Java.loadClass(FX + cls), (e) => {
  try { fn(e) } catch (err) { console.error('스킬 오류 ' + cls + ': ' + err) }
})
const fxRoll = (n) => Math.random() < n
const fxPick = (l) => l[Math.floor(Math.random() * l.length)]
const fxReal = (p) => p instanceof FX_SP && !p.isFake()

// ---------- 낚시 ----------
const FX_RARE = ['aquaculture:arapaima', 'aquaculture:atlantic_halibut', 'aquaculture:bayad', 'aquaculture:capitaine', 'aquaculture:pacific_halibut', 'aquaculture:goldfish', 'unusualfishmod:raw_circus_fish', 'unusualfishmod:raw_hatchetfish']
fxOn('entity.player.ItemFishedEvent', (e) => {
  let pl = e.getEntity()
  if (!fxReal(pl)) return
  let has = (k) => global.skHas(pl, k), lv = pl.serverLevel(), fish = null
  e.getDrops().forEach((d) => { if (!fish && Item.of(d).hasTag('minecraft:fishes')) fish = d })
  if (fish) {
    let n = has('school') ? 3 : has('fisher') ? 1 : 0
    if (n) pl.give(fish.copyWithCount(n))
    if (has('hot') && fxRoll(0.25)) pl.give(fxPick(['minecraft:cooked_cod', 'minecraft:cooked_salmon']))
    if (has('mitosis')) global.skXp(pl, 'fishing', 100)
    if (has('mystic') && lv.isRaining() && fxRoll(0.2)) pl.give(fxPick(FX_RARE))
  }
  if (fxRoll(global.CRACKER.fish)) { pl.give('kubejs:animal_cracker'); pl.displayClientMessage(Text.gold('동물 과자를 낚았어요!'), true) }
  if (has('frozen') && String(FX_SEASON.getSeasonState(lv).getSeason().name()) == 'WINTER' && fxRoll(0.15)) pl.give('aquaculture:treasure_chest')
  if (has('wood') && fxRoll(0.2)) pl.give(Item.of(fxPick(['minecraft:oak_log', 'minecraft:spruce_log', 'minecraft:birch_log', 'minecraft:jungle_log']), 4))
  if (has('bounty_sea') && fxRoll(0.01)) pl.give('minecraft:heart_of_the_sea')
})

// ---------- 목축 ----------
fxOn('entity.living.BabyEntitySpawnEvent', (e) => {
  let pl = e.getCausedByPlayer(), a = e.getParentA(), b = e.getParentB()
  if (!fxReal(pl) || !e.getChild()) return
  let lv = pl.serverLevel()
  if (global.skHas(pl, 'bff') && fxRoll(0.05)) pl.give('minecraft:emerald')
  if (global.skHas(pl, 'book_animal')) global.skXp(pl, 'husbandry', 40) // 기본 40과 합쳐 두 배
  let twins = global.skHas(pl, 'twins') && fxRoll(0.25), whisper = global.skHas(pl, 'whisper')
  if (!twins && !whisper) return
  pl.server.scheduleInTicks(2, () => {
    if (whisper) [a, b].forEach((m) => { if (m.getAge() > 3000) m.setAge(3000) }) // 보통 6000틱
    if (!twins) return
    let c = a.getBreedOffspring(lv, b)
    if (!c) return
    c.setBaby(true)
    c.setPos(a.getX(), a.getY(), a.getZ())
    lv.addFreshEntityWithPassengers(c)
  })
})
fxOn('entity.living.LivingDropsEvent', (e) => {
  let pl = e.getSource().getActual()
  if (!fxReal(pl) || e.getEntity() instanceof FX_ENEMY || !global.skHas(pl, 'meat')) return
  let done = false
  e.getDrops().forEach((d) => {
    if (done || !d.getItem().hasTag('c:foods/raw_meat')) return
    d.getItem().grow(1); done = true
  })
})
// 젖 짜기와 양털 깎기: 하기 전과 1틱 뒤를 견줘요
const fxMilk = (pl) => pl.inventory.countItem('minecraft:milk_bucket')
fxOn('entity.player.PlayerInteractEvent$EntityInteract', (e) => {
  let pl = e.getEntity(), t = e.getTarget()
  if (!fxReal(pl)) return
  let id = String(e.getItemStack().id)
  if (id == 'minecraft:bucket' && (global.skHas(pl, 'shepherd') || global.skHas(pl, 'dairy'))) {
    let n = fxMilk(pl)
    pl.server.scheduleInTicks(1, () => {
      if (fxMilk(pl) <= n) return
      if (global.skHas(pl, 'shepherd')) pl.give(Item.of('farmersdelight:milk_bottle', 4))
      if (global.skHas(pl, 'dairy') && fxRoll(0.2)) pl.give(Item.of('farmersdelight:milk_bottle', 4))
    })
  }
  if (String(t.type) == 'minecraft:sheep' && e.getItemStack().hasTag('c:tools/shear') && global.skHas(pl, 'mana') && t.readyForShearing()) {
    let wool = `minecraft:${String(t.getColor().getName())}_wool`
    pl.server.scheduleInTicks(1, () => { if (t.isSheared()) t.spawnAtLocation(Item.of(wool, 2)) })
  }
})

// ---------- 탐험 ----------
fxOn('entity.living.LivingIncomingDamageEvent', (e) => {
  let pl = e.getSource().getActual()
  if (fxReal(pl) && e.getEntity() instanceof FX_ENEMY && global.skHas(pl, 'hunter')) e.setAmount(e.getAmount() * 1.1)
})
let fxSmash = false // 옆 몬스터에게 준 피해가 다시 번지지 않게
fxOn('entity.living.LivingDamageEvent$Post', (e) => {
  let hurt = e.getEntity(), src = e.getSource(), pl = src.getActual()
  if (fxReal(hurt) && e.getNewDamage() > 0 && hurt.isAlive() && global.skHas(hurt, 'steadfast') && fxRoll(0.2)) hurt.heal(2)
  if (fxSmash || !fxReal(pl) || src.getImmediate() != pl || !(hurt instanceof FX_ENEMY)) return
  if (!global.skHas(pl, 'galaxy') || !pl.mainHandItem.hasTag('minecraft:axes')) return
  let x = hurt.getX(), y = hurt.getY(), z = hurt.getZ(), n = e.getNewDamage() * 0.5
  fxSmash = true
  try {
    pl.serverLevel().getEntities(hurt, new FX_AABB(x - 3, y - 1.5, z - 3, x + 3, y + 2.5, z + 3)).forEach((m) => { if (m instanceof FX_ENEMY && m.isAlive()) m.attack(src, n) })
  } finally { fxSmash = false }
})
fxOn('entity.living.LivingDeathEvent', (e) => {
  let pl = e.getSource().getActual()
  if (fxReal(pl) && e.getEntity() instanceof FX_ENEMY && global.skHas(pl, 'wanted') && fxRoll(0.1)) pl.give(Item.of('numismatics:bevel', 1 + Math.floor(Math.random() * 3)))
})
// 보물 상자(Lootr): 사람마다 처음 여는 상자면 "연 상자" 기록이 1 올라가요
const fxLooted = (pl) => pl.stats.get(Java.loadClass('net.minecraft.stats.Stats').CUSTOM.get(FX_REG.CUSTOM_STAT.get(Java.loadClass('net.minecraft.resources.ResourceLocation').parse('lootr:looted_stat'))))
global.fxChest = (pl) => {
  let has = (k) => global.skHas(pl, k)
  if (has('relic') && fxRoll(0.25)) pl.give(fxPick(['minecraft:diamond', 'minecraft:emerald', 'minecraft:golden_apple', 'minecraft:ender_pearl', 'minecraft:name_tag', 'minecraft:saddle']))
  if (has('loot') && fxRoll(0.4)) pl.give(Item.of('numismatics:sprocket', 1 + Math.floor(Math.random() * 4)))
  if (has('realm') && fxRoll(0.04)) pl.give('kubejs:iridium_ingot')
  if (String(pl.level.dimension) == 'kubejs:skull_cavern' && fxRoll(global.MINE_UPGRADE)) {
    pl.give(global.MACH_UP[fxPick(Object.keys(global.MACH_UP))][0])
    pl.displayClientMessage(Text.gold('상자에서 기계 강화 아이템을 찾았어요!'), true)
  }
  if (fxRoll(0.1)) { // 잡지는 스킬이 없어도 나와요
    pl.give(`kubejs:magazine_${fxPick(Object.keys(global.SK_NAMES))}`)
    pl.displayClientMessage(Text.gold('상자에서 잡지를 찾았어요!'), true)
  }
}
fxOn('entity.player.PlayerContainerEvent$Open', (e) => {
  let pl = e.getEntity()
  if (!fxReal(pl)) return
  pl.server.scheduleInTicks(1, () => {
    let n = fxLooted(pl), d = pl.persistentData, old = d.getInt('cvLooted')
    d.putInt('cvLooted', n)
    if (n > old) global.fxChest(pl)
  })
})

// ---------- 나무 쓰러뜨리기 (TreeChop) ----------
// 책 '나무꾼의 하루': 쓰러진 나무의 원목마다 15%로 하나 더
NativeEvents.onEvent('lowest', Java.loadClass('ht.treechop.api.ChopEvent$BeforeFellEvent'), (e) => {
  try {
    let pl = e.getPlayer(), lv = e.getLevel(), at = e.getChoppedBlockPos(), n = 0, log = null
    if (e.isCanceled() || !fxReal(pl) || pl.isCreative() || !global.skHas(pl, 'book_wood')) return
    e.getFellData().getTree().streamLogs().forEach((p) => {
      let id = String(lv.getBlock(p).id)
      if (id != 'treechop:chopped_log') log = id // 찍힌 밑동은 원래 나무 이름이 없어요
      if (fxRoll(0.15)) n++
    })
    if (log) for (let i = 0; i < n; i++) lv.getBlock(at).popItem(log)
  } catch (err) { console.error('스킬 오류 나무: ' + err) }
})
