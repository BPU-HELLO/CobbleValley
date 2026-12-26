// 스킬 트리: 후회의 수정, 레벨 알림, 포켓몬 기능 스킬. 트리 자료는 data/kubejs/puffish_skills (만든 도구: gen_skills.py)
global.SK_NAMES = { farming: '농사', mining: '채광', fishing: '낚시', husbandry: '목축', adventuring: '탐험', pokemon: '포켓몬' }
StartupEvents.registry('item', (event) => {
  for (let c of Object.keys(global.SK_NAMES)) event.create(`kubejs:regret_${c}`).texture(`kubejs:item/regret_${c}`).maxStackSize(16).rarity('rare')
})
const SK_API = Java.loadClass('net.puffish.skillsmod.api.SkillsAPI')
const SK_RL = Java.loadClass('net.minecraft.resources.ResourceLocation')
global.skCat = (c) => SK_API.getCategory(SK_RL.parse(`kubejs:${c}`)).orElse(null)
// 경험치 주기. 가짜 플레이어(기계)는 빼요
global.skXp = (pl, c, n) => {
  if (!pl || n <= 0 || pl.isFake()) return
  let cat = global.skCat(c)
  if (cat && !global.skMast(pl, c, n)) cat.getExperience().get().addTotal(pl, Math.round(n))
}
// 마스터리: 다 큰(12레벨) 스킬의 경험치가 넘어와요. 넘겼으면 true
// 낚시·번식·처치·보물 상자의 기본 경험치는 puffish_skills 자료가 줘서, 그쪽은 skill_effects.js 가 이 함수를 따로 불러요
global.skMast = (pl, c, n) => {
  if (pl.isFake() || global.skCat(c).getExperience().get().getLevel(pl) < 12) return false
  global.skMastOpen(pl)
  global.skCat('mastery').getExperience().get().addTotal(pl, Math.round(n))
  return true
}
global.skMastOpen = (pl) => {
  let cat = global.skCat('mastery')
  if (cat.isUnlocked(pl)) return
  cat.unlock(pl)
  global.skNotify(pl, '마스터리가 열렸어요!', '다 큰 스킬의 경험치가 이제 마스터리로 쌓여요 (K 키)')
}
const skHas = (pl, k) => pl && pl.stages.has('cv_sk_' + k)
const skGive = (pl, id, n) => { if (n > 0) pl.give(Item.of(id, n)) }
global.skHas = skHas
global.skNotify = (pl, a, b) => {
  try {
    pl.notify({ text: Text.of([Text.of(a).color(0xffd27a), '\n', Text.of(b).color(0xffffff)]), backgroundColor: '#2a1a0c', borderColor: '#8a5a2b', outlineColor: '#1a0f06', duration: 5000 })
  } catch (e) { pl.tell(Text.gold(`${a}: ${b}`)) }
}
// ---------- 농사: 다 자란 작물 ----------
global.SK_CROPXP = 8
const SK_BLOCKS = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries').BLOCK
const SK_NOCROP = ['minecraft:sugar_cane', 'minecraft:cactus', 'minecraft:kelp', 'minecraft:fire', 'minecraft:frosted_ice', 'minecraft:chorus_flower', 'minecraft:bamboo_sapling', 'minecraft:cave_vines', 'minecraft:weeping_vines', 'minecraft:twisting_vines']
// 나이가 있는 식물이 다 자랐는지
global.skRipe = (state) => {
  let ripe = false
  state.getProperties().forEach((p) => {
    if (String(p.getName()) != 'age') return
    let max = 0
    p.getPossibleValues().forEach((v) => { if (Number(v) > max) max = Number(v) })
    ripe = max > 1 && Number(state.getValue(p)) == max
  })
  return ripe && SK_NOCROP.indexOf(String(SK_BLOCKS.getKey(state.getBlock()))) < 0
}
const SK_BLOCK = Java.loadClass('net.minecraft.world.level.block.Block')
const SK_CROP = Java.loadClass('net.minecraft.world.level.block.CropBlock')
const skPop = (level, pos, id, n) => SK_BLOCK.popResource(level, pos, Item.of(id, n || 1))
// 다 자란 작물을 사람이 거뒀을 때: 경험치와 농사 스킬. state 는 거두기 전 모습
global.skHarvest = (pl, level, pos, state) => {
  if (pl.isFake() || pl.isCreative()) return
  global.skXp(pl, 'farming', global.SK_CROPXP)
  global.cvHarvest(pl, level, pos, state)
  let again = skHas(pl, 'collector') ? 1 : 0
  if (skHas(pl, 'bounty') && Math.random() < 0.25) again++
  for (let i = 0; i < again; i++) SK_BLOCK.getDrops(state, level, pos, null, pl, pl.mainHandItem).forEach((d) => SK_BLOCK.popResource(level, pos, d))
  if (skHas(pl, 'book_field')) { // 책 '풍요로운 밭': 씨앗이 아닌 것 하나 더
    let ds = []; SK_BLOCK.getDrops(state, level, pos, null, pl, pl.mainHandItem).forEach((d) => ds.push(d))
    let d = ds.find((x) => !Item.of(x).hasTag('c:seeds')) || ds[0]
    if (d) SK_BLOCK.popResource(level, pos, d.copyWithCount(1))
  }
  if (skHas(pl, 'ms_farming') && Math.random() < 0.03) { // 가장 좋은 별이 붙은 작물 3개
    let ds = []; SK_BLOCK.getDrops(state, level, pos, null, pl, pl.mainHandItem).forEach((d) => ds.push(d))
    let d = ds.find((x) => !Item.of(x).hasTag('c:seeds')) || ds[0]
    if (d) { SK_BLOCK.popResource(level, pos, Item.of(`${d.id}[quality_food:quality={level:3,type:"quality_food:diamond"}]`, 3)); pl.displayClientMessage(Text.gold('아주 잘 자란 작물을 거뒀어요!'), true) }
  }
  if (skHas(pl, 'soil') && Math.random() < 0.15) skPop(level, pos, 'minecraft:bone_meal')
  if (skHas(pl, 'sticky') && Math.random() < 0.1) skPop(level, pos, 'minecraft:honey_bottle')
  if (skHas(pl, 'fruit') && String(SK_BLOCKS.getKey(state.getBlock())) == 'minecraft:sweet_berry_bush') skPop(level, pos, 'minecraft:sweet_berries', 2)
  if (skHas(pl, 'bless') && Math.random() < 0.2) {
    let list = []
    for (let dx = -1; dx <= 1; dx++) for (let dz = -1; dz <= 1; dz++) {
      if (!dx && !dz) continue
      let q = pos.offset(dx, 0, dz), st = level.getBlockState(q)
      if (st.getBlock() instanceof SK_CROP && !st.getBlock().isMaxAge(st)) list.push([q, st])
    }
    if (list.length) {
      let a = list[Math.floor(Math.random() * list.length)]
      level.setBlock(a[0], a[1].getBlock().getStateForAge(a[1].getBlock().getAge(a[1]) + 1), 2)
    }
  }
}
// 우클릭 수확 (Quark, 토마토, 나무열매 등). 괭이는 주변까지 거두니 5x5를 미리 보고, 2틱 뒤 어려진 것만 세요
NativeEvents.onEvent('highest', Java.loadClass('net.neoforged.neoforge.event.entity.player.PlayerInteractEvent$RightClickBlock'), (e) => {
  let pl = e.getEntity(), level = e.getLevel()
  if (level.isClientSide() || String(e.getHand()) != 'MAIN_HAND') return
  let pos = e.getPos()
  if (!global.skRipe(level.getBlockState(pos))) return
  let was = []
  for (let dx = -2; dx <= 2; dx++) for (let dz = -2; dz <= 2; dz++) {
    let q = pos.offset(dx, 0, dz), st = level.getBlockState(q)
    if (global.skRipe(st)) was.push([q, st])
  }
  pl.server.scheduleInTicks(2, () => {
    was.forEach((w) => {
      let st = level.getBlockState(w[0])
      if (st.getBlock() == w[1].getBlock() && !global.skRipe(st)) global.skHarvest(pl, level, w[0], w[1])
    })
  })
})

StartupEvents.postInit(() => {
  SK_API.registerNewPointEvent((pl, id) => {
    if (String(id.getNamespace()) != 'kubejs') return
    let c = String(id.getPath()), cat = global.skCat(c)
    if (c == 'mastery') { pl.give(Item.of('kubejs:prize_ticket', 2)); global.skNotify(pl, `마스터리 레벨 ${cat.getExperience().get().getLevel(pl)}!`, '마스터리 하나 찍기 (K 키) · 경품 티켓 +2'); return }
    if (!global.SK_NAMES[c]) return // 서적 탭은 레벨이 없어요
    global.skNotify(pl, `${global.SK_NAMES[c]} 레벨 ${cat.getExperience().get().getLevel(pl)}!`, '스킬 포인트 +1 (K 키)')
    if (cat.getExperience().get().getLevel(pl) >= 12) global.skMastOpen(pl)
  })
  // 포켓몬 신호. 같은 이름의 함수가 두 개라 어떤 것인지 적어 줘야 해요
  const EV = Java.loadClass('com.cobblemon.mod.common.api.events.CobblemonEvents')
  const NORMAL = Java.loadClass('com.cobblemon.mod.common.api.Priority').NORMAL
  const SIG = 'subscribe(com.cobblemon.mod.common.api.Priority,java.util.function.Consumer)'
  const PLAYER = Java.loadClass('net.minecraft.server.level.ServerPlayer')
  const COBBLEMON = Java.loadClass('com.cobblemon.mod.common.Cobblemon')
  const POKE = Java.loadClass('com.cobblemon.mod.common.entity.pokemon.PokemonEntity')
  const ACTOR = Java.loadClass('com.cobblemon.mod.common.battles.actor.PlayerBattleActor')
  EV.EXPERIENCE_GAINED_EVENT_PRE[SIG](NORMAL, (e) => {
    let pl = e.getPokemon().getOwnerPlayer()
    if (!pl) return
    let m = pl.stages.has('cv_sk_train_2') ? 1.2 : pl.stages.has('cv_sk_train_1') ? 1.1 : 1
    if (skHas(pl, 'book_pokemon')) m *= 1.1
    if (m > 1) e.setExperience(Math.ceil(e.getExperience() * m - 0.001))
  })
  EV.POKEMON_CATCH_RATE[SIG](NORMAL, (e) => {
    let pl = e.getThrower()
    if (pl instanceof PLAYER && pl.stages.has('cv_sk_catch')) e.setCatchRate(e.getCatchRate() * 1.1)
  })
  EV.POKEMON_CAPTURED[SIG](NORMAL, (e) => {
    let pl = e.getPlayer(), ball = e.getPokeBallEntity().getPokeBall()
    // 처음 잡은 종류는 도감 보너스 +100
    let dex = pl.persistentData.getCompound('cvDex'), sp = String(e.getPokemon().getSpecies().getResourceIdentifier())
    let fresh = !dex.contains(sp)
    if (fresh) {
      dex.putBoolean(sp, true); pl.persistentData.put('cvDex', dex)
      if (skHas(pl, 'dex')) { pl.give(Item.of('numismatics:sprocket', 8)); pl.displayClientMessage(Text.gold('새 포켓몬 상금 128스퍼!'), true) }
    }
    if (skHas(pl, 'book_shinydex') && Math.random() < 0.05) { pl.give('cobblemon:rare_candy'); pl.displayClientMessage(Text.gold('이상한사탕을 찾았어요!'), true) }
    global.skXp(pl, 'pokemon', (fresh ? 160 : 60) * (skHas(pl, 'lucky') ? 2 : 1))
    if (pl.stages.has('cv_sk_ball') && String(ball.getName().getPath()) != 'master_ball' && Math.random() < 0.25) {
      pl.give(ball.stack(1))
      pl.displayClientMessage(Text.gold('볼이 돌아왔어요!'), true)
    }
  })
  // 이로치 사냥꾼 +50%, 포켓몬 마스터리 +100%: 야생 계산에는 사람 정보가 없어서, 나타나는 순간 늘어난 만큼 한 번 더 뽑아요
  global.skShiny = (pl) => (skHas(pl, 'shiny') ? 0.5 : 0) + (skHas(pl, 'ms_pokemon') ? 1 : 0)
  EV.ENTITY_SPAWN[SIG](NORMAL, (e) => {
    let who = e.getCause().getEntity(), t = e.getEntity()
    if (!(who instanceof PLAYER) || !(t instanceof POKE)) return
    let more = global.skShiny(who), rate = COBBLEMON.INSTANCE.getConfig().getShinyRate()
    if (more && rate >= 1 && !t.getPokemon().getShiny() && Math.random() < more / rate) t.getPokemon().setShiny(true)
  })
  global.skWin = (e) => {
    if (e.getWasWildCapture()) return
    let pvp = false
    e.getLosers().forEach((a) => { if (a instanceof ACTOR) pvp = true })
    if (pvp) return // 친구끼리 져 주며 쌓지 못하게
    e.getWinners().forEach((a) => {
      if (!(a instanceof ACTOR) || !a.getEntity()) return
      let pl = a.getEntity()
      global.skXp(pl, 'pokemon', 40)
      if (skHas(pl, 'aid') && Math.random() < 0.25) {
        COBBLEMON.INSTANCE.getStorage().getParty(pl).heal()
        pl.displayClientMessage(Text.green('포켓몬들이 기운을 차렸어요!'), true)
      }
      if (pl.stages.has('cv_sk_prize') && Math.random() < 0.2) {
        let n = (16 + Math.floor(Math.random() * 49)) * (skHas(pl, 'champ') ? 2 : 1)
        skGive(pl, 'numismatics:cog', Math.floor(n / 64)); skGive(pl, 'numismatics:spur', n % 64)
        pl.displayClientMessage(Text.gold(`승리 상금 ${n}스퍼!`), true)
      }
    })
  }
  EV.BATTLE_VICTORY[SIG](NORMAL, (e) => global.skWin(e))
  EV.LEVEL_UP_EVENT[SIG](NORMAL, (e) => {
    let pl = e.getPokemon().getOwnerPlayer()
    if (pl && skHas(pl, 'cheer')) pl.heal(4)
  })
  // 나무의 속삭임: 포켓몬 열매와 규토리 2개 더
  EV.BERRY_HARVEST[SIG](NORMAL, (e) => {
    let d = e.getDrops()
    if (skHas(e.getPlayer(), 'fruit') && d.size() > 0) e.getPlayer().give(Item.of(String(d.get(0).id), 2))
  })
  EV.APRICORN_HARVESTED[SIG](NORMAL, (e) => {
    if (skHas(e.getPlayer(), 'fruit')) e.getPlayer().give(Item.of(`cobblemon:${String(e.getApricorn().getSerializedName())}_apricorn`, 2))
  })
  EV.EVOLUTION_COMPLETE[SIG](NORMAL, (e) => global.skXp(e.getPokemon().getOwnerPlayer(), 'pokemon', 150))
  EV.HATCH_EGG_POST[SIG](NORMAL, (e) => global.skXp(e.getPlayer(), 'pokemon', 80))
})
