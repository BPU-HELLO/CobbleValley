// 자동 기계와 강화 아이템: 설명과 바라볼 때 뜨는 창(Jade)
const AUC_WHY = { chest: '아래에 상자를 놓아 주세요', top: '위에 재료 상자를 놓아 주세요', full: '아래 상자가 가득 찼어요', fuel: '레드스톤 가루를 상자에 넣어 주세요' }
ItemEvents.modifyTooltips((event) => {
  let add = (id, l) => event.add(id, l.map((x) => Text.gray(x)))
  for (let id of Object.keys(global.AUTO)) {
    let a = global.AUTO[id]
    add(`kubejs:${id}`, a.fuel ? a.say.concat(['한 번 일할 때 레드스톤 가루 1개를 써요. (상자에 넣어 두기)', '전기 타입 포켓몬이 8칸 안에 있으면 공짜예요!']) : a.say)
  }
  for (let id of Object.keys(global.MACH_UP)) add(global.MACH_UP[id][0], [`${global.MACH[id].ko} 강화: ${global.MACH_UP[id][3]}`, '쉬고 있는 기계에 우클릭해서 달아요.'])
  add('kubejs:magic_shears', ['동물을 해치지 않고 고기나 가죽을 얻어요.', '호감도 5칸부터, 한 마리에 하루 한 번.', '자동 채집기에 달 수도 있어요.'])
  add('kubejs:friendship_necklace', ['호감도 10칸인 동물에게 걸어 주면', '쓰다듬을 때 10% 확률로 귀한 선물을 줘요. (하루 한 번)', '목축 스킬 "영원한 친구"가 필요해요.'])
  add('kubejs:animal_cracker', ['먹인 동물의 우유와 특산물이 평생 두 배가 돼요.', '연못의 부탁, 낚시, 농사에서 아주 가끔 나와요.'])
  for (let n of [1, 2]) add(`kubejs:wide_hoe_${n}`, [`괭이와 함께 제작대에 넣으면 한 번에 ${n * 2 + 1}×${n * 2 + 1}칸을 갈아요.`, '웅크리면 1칸만 갈아요.'])
  add('kubejs:supreme_mayonnaise', ['엔케팔린을 단 마요네즈 기계에서 아주 가끔 나와요.'])
})
ClientEvents.loggedIn(() => {
  if (global.MACH_ONCE.auto) return
  global.MACH_ONCE.auto = 1
  try {
    let reg = Java.loadClass('snownee.jade.impl.WailaClientRegistration').instance(), BA = Java.loadClass('snownee.jade.api.BlockAccessor'), REG = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries').BLOCK
    reg.addTooltipCollectedCallback(0, (box, acc) => {
      if (!(acc instanceof BA)) return
      let be = acc.getBlockEntity(), id = String(REG.getKey(acc.getBlock()))
      if (!be || id.indexOf('kubejs:') != 0 || !global.AUTO[id.slice(7)]) return
      let a = global.AUTO[id.slice(7)], d = be.data, why = String(d.getString('why')), l = []
      if (d.getBoolean('up')) l.push(Text.gold(a.up == 'minecraft:bucket' ? '양동이를 달았어요' : '마법 가위를 달았어요'))
      if (AUC_WHY[why]) l.push(Text.red(AUC_WHY[why])); else if (d.getBoolean('free')) l.push(Text.yellow('전기 포켓몬 덕분에 연료가 공짜예요'))
      if (l.length) box.getTooltip().addAll(l)
    })
    reg.tooltipCollectedCallback.sort()
  } catch (e) { console.error('자동 기계 안내 창: ' + e) }
})
