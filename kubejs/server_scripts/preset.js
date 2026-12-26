// 파티 프리셋: 웅크리고 PC 를 우클릭하면 창이 열려요. 포켓몬 번호만 적어 두고, 불러올 때 파티와 PC 에서 찾아요 (창: client_scripts/preset.js)
const PS_AT = {} // 창을 연 사람과 그 PC
const psStore = (pl) => { let s = Java.loadClass('com.cobblemon.mod.common.Cobblemon').INSTANCE.getStorage(); return { party: s.getParty(pl), pc: s['getPC(net.minecraft.server.level.ServerPlayer)'](pl) } }
const psParty = (st) => [0, 1, 2, 3, 4, 5].map((i) => st.party['get(int)'](i)).filter((p) => p)
const psIds = (pl, i) => String(pl.persistentData.getCompound('cvPreset').getString('' + i)).split(',').filter((x) => x)
const psMonsAll = (st) => { let m = {}; st.pc.iterator().forEachRemaining((p) => { m[String(p.getUuid())] = p }); psParty(st).forEach((p) => { m[String(p.getUuid())] = p }); return m }

function psOpen(pl, msg, ok) {
  let all = psMonsAll(psStore(pl))
  let list = [0, 1, 2, 3, 4].map((i) => psIds(pl, i).map((id) => {
    let p = all[id], a = []
    if (!p) return null
    p.getAspects().forEach((x) => a.push(String(x)))
    return { n: p.getDisplayName(false).string, l: p.getLevel(), s: `${p.getSpecies().getResourceIdentifier()}|${a.join()}`, away: p.getTetheringId() ? 1 : 0 }
  }))
  pl.sendData('cv_preset', { l: JSON.stringify(list), m: msg || '', ok: ok ? 1 : 0 })
}
// 옮기는 도중 문제가 생겨도 포켓몬이 사라지지 않게, 끝에 자리가 없는 포켓몬을 다시 넣어요
function psLoad(pl, ids) {
  let st = psStore(pl), all = psMonsAll(st), now = psParty(st), id = (p) => String(p.getUuid()), nowIds = now.map(id)
  let want = ids.map((x) => all[x]).filter((p) => p && !p.getTetheringId()), wantIds = want.map(id)
  if (!want.length) return '데려올 포켓몬이 없어요'
  let out = now.filter((p) => wantIds.indexOf(id(p)) < 0), come = want.filter((p) => nowIds.indexOf(id(p)) < 0), free = 0
  st.pc.getBoxes().forEach((b) => { free += b.getUnoccupiedSlots() })
  if (out.length > free + come.length) return 'PC에 빈자리가 없어요'
  out.forEach((p) => p.recall())
  try {
    now.forEach((p) => st.party['remove(com.cobblemon.mod.common.pokemon.Pokemon)'](p))
    come.forEach((p) => st.pc['remove(com.cobblemon.mod.common.pokemon.Pokemon)'](p))
    want.forEach((p) => st.party['add(com.cobblemon.mod.common.pokemon.Pokemon)'](p))
    out.forEach((p) => st.pc['add(com.cobblemon.mod.common.pokemon.Pokemon)'](p))
  } finally {
    let safe = psMonsAll(st)
    now.concat(come).forEach((p) => { if (!safe[id(p)] && !st.party['add(com.cobblemon.mod.common.pokemon.Pokemon)'](p)) st.pc['add(com.cobblemon.mod.common.pokemon.Pokemon)'](p) })
  }
  return ''
}
function psPress(pl, a, i) {
  let at = PS_AT[String(pl.uuid)]
  if (!at || [0, 1, 2, 3, 4].indexOf(i) < 0) return
  if (at.dim != String(pl.level.dimension) || Math.abs(pl.x - at.x) > 8 || Math.abs(pl.y - at.y) > 8 || Math.abs(pl.z - at.z) > 8 || pl.level.getBlock(at.x, at.y, at.z).id != 'cobblemon:pc') { pl.tell(Text.red('PC 앞에서만 바꿀 수 있어요.')); return }
  if (global.twBattle(pl)) return psOpen(pl, '배틀 중에는 못 바꿔요', false)
  let d = pl.persistentData.getCompound('cvPreset'), put = (v) => { d.putString('' + i, v); pl.persistentData.put('cvPreset', d) }
  if (a == 'save') {
    let ids = psParty(psStore(pl)).map((p) => String(p.getUuid()))
    if (!ids.length) return psOpen(pl, '파티가 비어 있어요', false)
    put(ids.join()); return psOpen(pl, '저장했어요', true)
  }
  if (a == 'clear') { put(''); return psOpen(pl, '비웠어요', true) }
  if (a != 'load') return
  if (global.twSt(pl).getInt('on')) return psOpen(pl, '배틀타워 도전 중이에요', false)
  let why = psLoad(pl, psIds(pl, i))
  psOpen(pl, why || '파티를 바꿨어요', !why)
}
BlockEvents.rightClicked('cobblemon:pc', (event) => {
  let pl = event.player, b = event.block
  if (event.hand != 'MAIN_HAND' || pl.isFake() || !pl.isShiftKeyDown()) return
  if (global.twBattle(pl)) pl.tell(Text.red('배틀 중에는 못 바꿔요.'))
  else { PS_AT[String(pl.uuid)] = { dim: String(event.level.dimension), x: b.x, y: b.y, z: b.z }; psOpen(pl) }
  event.cancel()
})
NetworkEvents.dataReceived('cv_preset', (event) => psPress(event.player, String(event.data.getString('a')), event.data.getInt('i')))
