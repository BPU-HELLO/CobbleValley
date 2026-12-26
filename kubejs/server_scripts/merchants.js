// 상인: 초대장 우클릭 → 거주지 블록 → 놓으면 상인이 오고, 캐면 떠나요
// 파는 물건과 값: data/society_trading/shops, 첫인사: data/dialog/dialogs
const MC_SHOPS = {
  pokemon: { name: '포켓몬 상인 오스카', skin: 'PROFESSOR_01', type: 'humanoid' },
  seed: { name: '씨앗 상인 마일로', skin: 'FARMER_01', type: 'humanoid' },
  general: { name: '잡화 상인 행크', skin: 'KNIGHT_01', type: 'humanoid' },
  book: { name: '책 상인 셀린', skin: 'KNIGHT_02', type: 'humanoid', hat: 'kubejs:celine_hat' }, // 그림: assets/easy_npc (gen_skins)
  carpenter: { name: '목수 상인 토비', skin: 'SECURITY_01', type: 'humanoid', hat: 'kubejs:toby_hat', selector: 'cv_carpenter' } // 도면 종류가 많아서 고르는 창부터 열어요
}
const MC_KEYS = Object.keys(MC_SHOPS)
const MC_HOMES = MC_KEYS.map((k) => `kubejs:merchant_home_${k}`)
const mcKey = (id) => String(id).replace(/^kubejs:merchant_(ticket|home)_/, '')
const mcTag = (x, y, z) => `cv_home_${x}_${y}_${z}`

// 이 거주지에 사는 상인 (밀려났을 수도 있어서 둘레 8칸까지)
function mcFind(level, b) {
  let tag = mcTag(b.x, b.y, b.z), found = []
  level.getEntitiesWithin(AABB.of(b.x - 8, b.y - 8, b.z - 8, b.x + 9, b.y + 9, b.z + 9)).forEach((e) => { if (e.tags.contains(tag)) found.push(e) })
  return found
}

// 모자를 쓰는 상인이면 씌워요 (예전에 온 상인도 나타날 때 씌워요)
function mcHat(e) {
  let k = MC_KEYS.find((x) => e.tags.contains(`cv_m_${x}`)), h = k && MC_SHOPS[k].hat
  if (h && String(e.headArmorItem.id) != h) e.setHeadArmorItem(Item.of(h))
}
EntityEvents.spawned((event) => { if (event.entity.tags.contains('cv_merchant')) mcHat(event.entity) })

function mcSummon(level, b, pl) {
  let key = mcKey(b.id), s = MC_SHOPS[key]
  let yaw = Math.round(parseFloat(String(pl.getYRot ? pl.getYRot() : pl.yaw)) + 180) || 0 // 놓은 사람을 바라보게. 서버에는 yaw 만, 싱글에는 getYRot 만 있어요
  let nbt = `{VariantType:"${s.skin}",SkinData:{Type:"DEFAULT"},CustomName:'"${s.name}"',CustomNameVisible:1b,PersistenceRequired:1b,Invulnerable:1b,` +
    `Rotation:[${yaw}f,0f],Tags:["cv_merchant","cv_m_${key}","cv_o_${pl.uuid}","${mcTag(b.x, b.y, b.z)}"],` +
    `ObjectiveData:{ObjectiveDataSet:[{Type:"LOOK_AT_RESET"},{Type:"LOOK_AT_PLAYER"}]}}`
  level.server.runCommandSilent(`execute in ${level.dimension} run summon easy_npc:${s.type} ${b.x + 0.5} ${b.y + 0.1875} ${b.z + 0.5} ${nbt}`)
  let came = mcFind(level, b).length > 0
  if (came) pl.tell(Text.gold(s.name).append(Text.white(' 님이 마을에 찾아왔어요!')))
  return came
}

MC_KEYS.forEach((key) => {
  ItemEvents.rightClicked(`kubejs:merchant_ticket_${key}`, (event) => {
    let pl = event.player
    if (!pl.isCreative()) event.item.shrink(1)
    pl.give(`kubejs:merchant_home_${key}`)
    pl.tell(Text.green('상인을 두고 싶은 곳에 거주지 블록을 놓으세요! 거주지는 언제든지 옮길 수 있어요.'))
    pl.swing('MAIN_HAND', true)
  })
})

BlockEvents.placed(MC_HOMES, (event) => {
  let b = event.block, pl = event.player
  if (!pl || pl.isFake()) { event.cancel(); return }
  if (!b.up.blockState.canBeReplaced() || !b.up.up.blockState.canBeReplaced()) {
    pl.tell(Text.red('상인이 서 있을 자리가 없어요. 위로 두 칸이 비어 있어야 해요.'))
    event.cancel(); return
  }
  if (!mcSummon(event.level, b, pl)) {
    pl.tell(Text.red('여기에는 상인을 부를 수 없어요. 다른 자리에 놓아 주세요.'))
    event.cancel()
  }
})

BlockEvents.broken(MC_HOMES, (event) => {
  let pl = event.player, npcs = mcFind(event.level, event.block)
  if (npcs.length && !pl.isCreative() && !npcs[0].tags.contains(`cv_o_${pl.uuid}`)) {
    pl.tell(Text.red('이 상인을 초대한 사람만 거주지를 옮길 수 있어요.'))
    event.cancel(); return
  }
  npcs.forEach((e) => e.discard())
})

// 상인이 사라졌으면 거주지를 눌러 다시 불러요
BlockEvents.rightClicked(MC_HOMES, (event) => {
  if (event.hand != 'MAIN_HAND' || mcFind(event.level, event.block).length) return
  mcSummon(event.level, event.block, event.player)
  event.cancel()
})

ItemEvents.entityInteracted((event) => {
  let t = event.target
  if (!t.tags.contains('cv_merchant')) return
  let pl = event.player, key = MC_KEYS.find((k) => t.tags.contains(`cv_m_${k}`)), home = null
  if (event.hand != 'MAIN_HAND' || !key) { event.cancel(); return }
  if (String(t.customName ? t.customName.string : '') != MC_SHOPS[key].name) t.customName = Text.of(MC_SHOPS[key].name) // 이름이 생기기 전에 온 상인
  t.tags.forEach((g) => { if (String(g).startsWith('cv_home_')) home = String(g).substring(8).split('_').map(Number) })
  if (home) {
    // 거주지가 폭발·기계 등으로 없어졌으면 상인도 떠나요
    if (event.level.getBlock(home[0], home[1], home[2]).id != `kubejs:merchant_home_${key}`) {
      pl.tell(Text.gray(`거주지가 없어져서 ${MC_SHOPS[key].name} 님이 떠났어요.`))
      t.discard(); event.cancel(); return
    }
  } else if (pl.isCrouching() && event.item.isEmpty()) {
    // 예전 방식(거주지 없이 소환한 상인): 초대장으로 돌려받기
    if (!t.tags.contains(`cv_o_${pl.uuid}`)) { pl.tell(Text.red('이 상인을 초대한 사람만 돌려보낼 수 있어요.')); event.cancel(); return }
    pl.give(`kubejs:merchant_ticket_${key}`)
    t.discard(); event.cancel(); return
  }
  if (!pl.stages.has(`cv_met_${key}`)) {
    pl.stages.add(`cv_met_${key}`)
    pl.server.runCommandSilent(`execute as ${pl.uuid} run dialog show cv_${key}_intro`)
  } else {
    pl.server.runCommandSilent(`execute as ${pl.uuid} run ${MC_SHOPS[key].selector ? 'openselector @s ' + MC_SHOPS[key].selector : 'openshop @s ' + key}`)
  }
  event.cancel()
})

// 도면은 토비한테서만: 블록을 복사하는 도구는 만들 수 없게, 땅을 대신 치우는 주민도 오지 않게 해요
ServerEvents.recipes((event) => event.remove({ mod: 'portable_blueprints' }))
ServerEvents.loaded((event) => event.server.runCommandSilent('gamerule businessVillagerEnabled false'))

// 자동 거래기는 우리 상점과 연결돼 있지 않아서 숨겨요
ServerEvents.recipes((event) => event.remove({ id: 'society_trading:auto_trader' }))
