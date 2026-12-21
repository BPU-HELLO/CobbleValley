// 모든 아이템 툴팁을 Let's Do(Foundation) 테두리로: 원래 등급(흔함·고급·희귀·영웅)에 맞는 테두리를 붙여요.
// Let's Do 가 직접 정한 아이템(치즈·완주 깃발 등)은 그대로 둬요.
let FR_MAP = Java.loadClass('net.satisfy.foundation.rarity.FoundationRarities')
let FR = Java.loadClass('net.satisfy.foundation.rarity.FoundationRarity')
let FR_ITEMS = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries').ITEM
let FR_BY = { COMMON: FR.COMMON, UNCOMMON: FR.UNCOMMON, RARE: FR.RARE, EPIC: FR.EPIC }
let FR_STACK = Java.loadClass('net.minecraft.world.item.ItemStack')

function frApply() {
  let n = 0
  FR_ITEMS.forEach((item) => {
    let st = new FR_STACK(item)
    if (st.isEmpty() || FR_MAP.get(st) != null) return
    let r = FR_BY[String(st.getRarity().name())] || FR.COMMON
    FR_MAP.register(item, r)
    n++
  })
  console.info(`툴팁 테두리: 아이템 ${n}개에 붙였어요`)
}
// 스크립트가 처음 읽힐 때는 모드 아이템이 아직 등록 전이라, 월드에 들어갈 때 한 번 더 붙여요 (이미 붙은 건 건너뜀)
let frRun = () => { try { frApply() } catch (e) { console.error('툴팁 테두리 실패: ' + e) } }
frRun()
ClientEvents.loggedIn(() => frRun())
