// priority: -10
// 장인 기계 12개: 블록과 완성품 등록, 출하함 값. 재료표는 machines_data.js, 움직임은 server_scripts/machines.js
const MC_BOOL = Java.loadClass('net.minecraft.world.level.block.state.properties.BooleanProperty')
const MC_W = MC_BOOL.create('working'), MC_M = MC_BOOL.create('mature')
global.MACH_ONCE = {} // client_scripts/machines.js 가 한 번만 등록하려고 써요
StartupEvents.registry('block', (event) => {
  for (let id of Object.keys(global.MACH)) {
    let m = global.MACH[id], b = event.create(`kubejs:${id}`, 'cardinal')
    if (m.snd == 'wood') b.woodSoundType(); else if (m.snd == 'metal') b.soundType('copper'); else if (m.snd == 'glass') b.glassSoundType(); else b.stoneSoundType()
    b.hardness(2).resistance(3).notSolid().tagBlock('minecraft:mineable/axe').tagBlock('minecraft:mineable/pickaxe')
    b.box(m.box[0], m.box[1], m.box[2], m.box[3], m.box[4], m.box[5])
    b.property(MC_W).property(MC_M).defaultState((s) => { s.set(MC_W, false).set(MC_M, false) }).placementState((s) => { s.set(MC_W, false).set(MC_M, false) })
    b.rightClick(() => {}) // 손에 든 블록이 놓이거나 음식을 먹지 않게. 실제 일은 server_scripts 의 BlockEvents.rightClicked
    b.blockEntity((be) => {
      be.inventory('inventory', [], 1, 1) // 넣은 재료나 완성품. 부수면 저절로 나와요
      be.enableSync() // 남은 날을 화면(Jade)에 보여 주려고
      be.serverTicking()
      be.tickFrequency(id == 'tapper' ? 100 : 40)
    })
    b.parentModel(`kubejs:block/machine/${id}`)
  }
})
// 훈제 생선은 원래 생선 그림을 불러와 갈색만 입혀요. 생선 이름과 그림 이름이 다른 것만 적어요
const MC_RAW = {}, MC_TEX = { 'unusualfishmod:raw_frosty_fin': 'raw_frosty_fin_fish', 'unusualfishmod:raw_bark_angelfish': 'raw_bark_angel', 'unusualfishmod:raw_eyelash': 'raw_eyelash_fish' }
for (let f in global.MACH.fish_smoker.r) MC_RAW[global.MACH.fish_smoker.r[f][0]] = f.split(':')[0] + ':item/' + (MC_TEX[f] || f.split(':')[1])
StartupEvents.registry('item', (event) => {
  for (let id of Object.keys(global.MACH_ITEMS)) {
    let kind = global.MACH_ITEMS[id][1], it = event.create(`kubejs:${id}`).texture(`kubejs:item/machine/${id}`)
    if (kind == 'jam') it.food((f) => f.nutrition(5).saturation(1).fastToEat().effect('farm_and_charm:grandmas_blessing', 6000, 0, 1))
    else if (kind == 'dry') it.food((f) => f.nutrition(9).saturation(0.5).fastToEat())
    else if (kind == 'mayo') it.food((f) => f.nutrition(4).saturation(1).effect('farmersdelight:nourishment', 600, 0, 1)).useAnimation('drink')
    else if (kind == 'smoke') it.texture(MC_RAW[`kubejs:${id}`]).color(0, '#ECA468').food((f) => f.nutrition(3).saturation(2)).tag('c:foods/cooked_fish')
    else if (kind == 'aged') it.glow(true)
    else if (kind == 'roe') it.food((f) => f.nutrition(2).saturation(0.5).fastToEat())
    else if (kind == 'aroe') it.glow(true).food((f) => f.nutrition(4).saturation(1).fastToEat().effect('minecraft:luck', 6000, 0, 1))
    else if (kind == 'milk') it.food((f) => f.nutrition(id.startsWith('large') ? 6 : 3).saturation(0.6).alwaysEdible()).useAnimation('drink').tag('c:drinks/milk').tag('c:milk').tag('c:milks')
    else if (kind == 'egg') it.tag('c:eggs')
    else if (kind == 'tool') it.unstackable()
    else if (kind == 'bait') it.tag('crabbersdelight:crab_trap_bait')
  }
})
for (let id in global.MACH_ITEMS) {
  let p = global.MACH_ITEMS[id][0]
  if (!p) continue
  let c = { roe: 'fish', milk: 'animal', egg: 'animal', mat: 'animal' }[global.MACH_ITEMS[id][1]] || 'artisan' // 어란은 물고기 스킬 값을 받아요
  if (!global.SHIP.cats[c]) global.SHIP.cats[c] = {}
  global.SHIP.cats[c]['kubejs:' + id] = p; global.SHIP.prices['kubejs:' + id] = p; global.SHIP.catOf['kubejs:' + id] = c
}
