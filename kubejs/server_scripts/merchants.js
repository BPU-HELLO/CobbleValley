// 상인 초대권으로 Easy NPC 상인 소환, 놓은 사람이 웅크리고 빈손 우클릭하면 초대권으로 회수
// 가격은 스퍼 기준: 스퍼 1, 베벨 8, 스프로킷 16, 코그 64, 크라운 512
let MC_COINS = [['numismatics:crown', 512], ['numismatics:cog', 64], ['numismatics:sprocket', 16], ['numismatics:bevel', 8], ['numismatics:spur', 1]]
let MC_SHOPS = {
  pokemon: { name: '포켓몬 상인', skin: 'PROFESSOR_01', offers: [
    ['cobblemon:poke_ball', 1, 8], ['cobblemon:great_ball', 1, 24], ['cobblemon:ultra_ball', 1, 64],
    ['cobblemon:potion', 1, 8], ['cobblemon:super_potion', 1, 24], ['cobblemon:hyper_potion', 1, 64],
    ['cobblemon:revive', 1, 48], ['cobblemon:antidote', 1, 8], ['cobblemon:paralyze_heal', 1, 8],
    ['cobblemon:awakening', 1, 8], ['cobblemon:burn_heal', 1, 8], ['cobblemon:ice_heal', 1, 8],
    ['cobblemon:rare_candy', 1, 512], ['cobblemon:exp_share', 1, 512]] },
  seed: { name: '씨앗 상인', skin: 'FARMER_01', offers: [
    ['minecraft:wheat_seeds', 1, 2], ['minecraft:carrot', 1, 2], ['minecraft:potato', 1, 2], ['minecraft:beetroot_seeds', 1, 2],
    ['farmersdelight:cabbage_seeds', 1, 3], ['farmersdelight:tomato_seeds', 1, 3], ['farm_and_charm:barley_seeds', 1, 3],
    ['farm_and_charm:oat_seeds', 1, 3], ['farm_and_charm:lettuce_seeds', 1, 3], ['farm_and_charm:strawberry_seeds', 1, 3],
    ['minecraft:pumpkin_seeds', 1, 4], ['minecraft:melon_seeds', 1, 4],
    ['vinery:red_grape_seeds', 1, 8], ['vinery:white_grape_seeds', 1, 8], ['minecraft:oak_sapling', 1, 8]] },
  general: { name: '잡화 상인', skin: 'KNIGHT_01', offers: [
    ['minecraft:iron_hoe', 1, 24], ['minecraft:bucket', 1, 24], ['minecraft:shears', 1, 16], ['minecraft:bone_meal', 8, 8],
    ['minecraft:glass_bottle', 4, 4], ['minecraft:sugar', 4, 4], ['minecraft:cocoa_beans', 4, 8],
    ['minecraft:honey_bottle', 1, 8], ['minecraft:torch', 16, 4]] }
}

// 가격을 동전 묶음 1~2개로 (큰 동전부터)
function mcCost(price) {
  let out = []
  for (let i = 0; i < MC_COINS.length; i++) {
    let id = MC_COINS[i][0], v = MC_COINS[i][1]
    let n = Math.floor(price / v)
    if (n > 0) { out.push(`{id:"${id}",count:${n}}`); price -= n * v }
  }
  if (out.length > 2 || price > 0) throw new Error('가격을 동전 2묶음으로 못 나눠요: ' + price)
  return out
}

function mcNbt(key, owner, yaw) {
  let s = MC_SHOPS[key]
  let recipes = s.offers.map((o) => {
    let id = o[0], n = o[1], c = mcCost(o[2])
    return `{buy:${c[0]},${c[1] ? `buyB:${c[1]},` : ''}sell:{id:"${id}",count:${n}},maxUses:2147483647,uses:0,rewardExp:0b,xp:0,priceMultiplier:0f,specialPrice:0,demand:0}`
  })
  return `{VariantType:"${s.skin}",SkinData:{Type:"DEFAULT"},CustomName:'"${s.name}"',CustomNameVisible:1b,PersistenceRequired:1b,Invulnerable:1b,` +
    `Rotation:[${yaw}f,0f],Tags:["cv_merchant","cv_m_${key}","cv_o_${owner}"],` +
    `ActionData:{ActionEventSet:{ON_INTERACTION:[{Type:"OPEN_TRADING_SCREEN"}]}},` +
    `ObjectiveData:{ObjectiveDataSet:[{Type:"LOOK_AT_RESET"},{Type:"LOOK_AT_PLAYER"}]},` +
    `TradingData:{TradingDataSet:{Type:"ADVANCED",MaxUses:2147483647}},Offers:{Recipes:[${recipes.join(',')}]}}`
}

BlockEvents.rightClicked((event) => {
  let id = String(event.item.id)
  if (!id.startsWith('kubejs:merchant_ticket_') || event.hand != 'MAIN_HAND') return
  let key = id.substring('kubejs:merchant_ticket_'.length)
  let p = event.block.pos.relative(event.facing)
  let pl = event.player
  let yaw = Math.round(Number(pl.yRot) + 180)  // 놓은 사람을 바라보게
  let cmd = `summon easy_npc:humanoid ${p.x + 0.5} ${p.y} ${p.z + 0.5} ${mcNbt(key, pl.uuid, yaw)}`
  event.server.runCommandSilent(`execute in ${event.level.dimension} run ${cmd}`)
  if (!pl.isCreative()) event.item.shrink(1)
  pl.tell(Text.green(`${MC_SHOPS[key].name}이(가) 왔어요. 웅크리고 빈손으로 우클릭하면 다시 초대권이 돼요.`))
  event.cancel()
})

ItemEvents.entityInteracted((event) => {
  let t = event.target
  if (!t.tags.contains('cv_merchant')) return
  let pl = event.player
  if (!pl.isCrouching() || !event.item.isEmpty() || event.hand != 'MAIN_HAND') return
  if (!t.tags.contains(`cv_o_${pl.uuid}`)) { pl.tell(Text.red('이 상인을 초대한 사람만 돌려보낼 수 있어요.')); event.cancel(); return }
  let key = null
  for (let k in MC_SHOPS) if (t.tags.contains(`cv_m_${k}`)) key = k
  if (key) pl.give(`kubejs:merchant_ticket_${key}`)
  t.discard()
  event.cancel()
})
