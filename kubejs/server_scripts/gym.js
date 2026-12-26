// 체육관: 도전장 → 도면, 관장 단을 누르면 관장이 와요. 이긴 뒤 보상은 startup_scripts/gym.js
const GY_KEYS = Object.keys(global.CV_GYMS)
const GY_STANDS = GY_KEYS.map((k) => 'kubejs:gym_stand_' + k)
const GY_YAW = { north: 180, south: 0, west: 90, east: -90 }

function gyFind(level, b) {
  let tag = `cv_stand_${b.x}_${b.y}_${b.z}`, found = []
  level.getEntitiesWithin(AABB.of(b.x - 8, b.y - 8, b.z - 8, b.x + 9, b.y + 9, b.z + 9)).forEach((e) => { if (e.tags.contains(tag)) found.push(e) })
  return found
}
function gySummon(level, b) {
  let k = String(b.id).slice(17), yaw = GY_YAW[String(b.properties.get('facing'))] || 0
  level.server.runCommandSilent(`execute in ${level.dimension} run rctmod trainer summon_persistent cv_${k} ${b.x} ${b.y} ${b.z} {NoAI:1b,Invulnerable:1b,PersistenceRequired:1b,Rotation:[${yaw}f,0f],Tags:["cv_leader","cv_g_${k}","cv_stand_${b.x}_${b.y}_${b.z}"]}`)
  let came = gyFind(level, b)
  came.forEach((e) => { e.teleportTo(b.x + 0.5, b.y + 0.1875, b.z + 0.5) })
  return came.length > 0
}

GY_KEYS.forEach((k) => {
  ItemEvents.rightClicked('kubejs:gym_letter_' + k, (event) => {
    let pl = event.player, g = global.CV_GYMS[k]
    if (pl.isFake()) return
    pl.addItemCooldown(event.item.item, 20)
    if (!pl.isCreative()) event.item.shrink(1)
    pl.stages.add('cv_letter_' + k)
    pl.give(g.bp ? Item.of(g.bp) : 'kubejs:gym_stand_' + k)
    pl.server.runCommandSilent(`execute as ${pl.uuid} run dialog show cv_letter_${k}`)
    pl.tell(Text.green(g.bp ? `${g.n} 체육관 도면을 받았어요! 빈 땅에 짓고, 가운데 단을 눌러 관장을 부르세요.` : '챔피언의 단을 받았어요! 원하는 곳에 놓고 눌러서 챔피언을 부르세요.'))
  })
})

BlockEvents.placed(GY_STANDS, (event) => {
  let b = event.block, pl = event.player
  if (!pl) return
  if (pl.isFake() || !b.up.blockState.canBeReplaced() || !b.up.up.blockState.canBeReplaced()) { pl.tell(Text.red('관장이 서 있을 자리가 없어요. 위로 두 칸이 비어 있어야 해요.')); event.cancel(); return }
  gySummon(event.level, b)
})
BlockEvents.broken(GY_STANDS, (event) => gyFind(event.level, event.block).forEach((e) => e.discard()))
BlockEvents.rightClicked(GY_STANDS, (event) => {
  if (event.hand != 'MAIN_HAND' || gyFind(event.level, event.block).length) return
  let g = global.CV_GYMS[String(event.block.id).slice(17)]
  event.player.tell(gySummon(event.level, event.block) ? Text.gold(`${g.n} 님이 왔어요!`) : Text.red('지금은 관장을 부를 수 없어요.'))
  event.cancel()
})

ItemEvents.entityInteracted((event) => {
  let t = event.target
  if (!t.tags.contains('cv_leader') || event.hand != 'MAIN_HAND') return
  let pl = event.player, k = GY_KEYS.find((x) => t.tags.contains('cv_g_' + x)), g = global.CV_GYMS[k], home = null, say = null
  t.tags.forEach((x) => { if (String(x).startsWith('cv_stand_')) home = String(x).substring(9).split('_').map(Number) })
  if (k == 'cynthia' && global.twTalk(pl, t, k)) { event.cancel(); return } // 배틀타워 도전 중이면 탑의 마지막 배틀
  if (home && event.level.getBlock(home[0], home[1], home[2]).id != 'kubejs:gym_stand_' + k) { t.discard(); event.cancel(); return } // 단이 없어졌으면 떠나요
  if (!pl.stages.has('cv_letter_' + k)) say = '도전장을 받은 사람만 겨룰 수 있어요. 퀘스트 14장을 봐 주세요.'
  else if (global.gymDone(pl, k)) say = g.done
  if (!say) return // 나머지(레벨 한계, 순서, 배틀)는 관장 모드가 맡아요
  pl.tell(Text.of([Text.of(g.n + ': ').color(g.col), Text.of(say)]))
  event.cancel()
})

// 배지 상자: 받은 배지는 그림으로, 못 받은 배지는 회색 유리로
ItemEvents.rightClicked('kubejs:badge_box', (event) => {
  let pl = event.player
  if (pl.isFake()) return
  let n = GY_KEYS.filter((k) => !!pl.stages.has('cv_badge_' + k)).length
  pl.openChestGUI(Text.of(`배지 상자 (${n}/9)`), 3, (gui) => {
    gui.playerSlots = false
    GY_KEYS.forEach((k, i) => {
      let g = global.CV_GYMS[k], has = pl.stages.has('cv_badge_' + k), it = Item.of(has ? 'kubejs:badge_' + k : 'minecraft:gray_stained_glass_pane')
      it.setCustomName(Text.of(has ? g.badge : `${g.badge} (아직 없어요)`).color(has ? g.col : '#A0A0A0').italic(false))
      it.setLore([Text.of(`${g.n} · ${g.type} 타입 · 레벨 ${g.lv}`).color('#C8C8C8').italic(false)])
      gui.slot(k == 'cynthia' ? 4 : i % 4 * 2 + 1, k == 'cynthia' ? 2 : Math.floor(i / 4), (s) => { s.item = it })
    })
  })
})

// 승강 발판: 누르면 같은 기둥의 다음 발판으로, 웅크리고 누르면 아래로
BlockEvents.rightClicked('kubejs:league_lift', (event) => {
  if (event.hand != 'MAIN_HAND') return
  let b = event.block, pl = event.player, step = pl.isCrouching() ? -1 : 1
  for (let i = 1; i <= 40; i++) {
    if (event.level.getBlock(b.x, b.y + i * step, b.z).id != 'kubejs:league_lift') continue
    pl.teleportTo(b.x + 0.5, b.y + i * step + 0.25, b.z + 0.5)
    pl.server.runCommandSilent(`execute in ${event.level.dimension} run playsound minecraft:entity.enderman.teleport player ${pl.username} ${b.x} ${b.y + i * step} ${b.z} 0.5 1.4`)
    event.cancel(); return
  }
  pl.setStatusMessage(Text.gray(step > 0 ? '맨 위층이에요 (웅크리고 누르면 아래로)' : '맨 아래층이에요')); event.cancel()
})

ServerEvents.recipes((event) => {
  event.remove({ id: 'rctmod:trainer_spawner' }); event.remove({ id: 'rctmod:trainer_repel_rod' })
  event.shapeless('kubejs:badge_box', ['minecraft:barrel', 'cobblemon:poke_ball']) // 배지 상자를 잃어버렸을 때
})
