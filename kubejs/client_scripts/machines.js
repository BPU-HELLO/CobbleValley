// 장인 기계: 설명, 조합법 창(EMI·JEI) 안내, 바라볼 때 뜨는 창(Jade)에 남은 날 보여 주기
const MCC_USE = { tapper: '큰 나무 옆면에 달면 수액이나 시럽을 모아요.', bait_maker: '생선 1마리로 게 통발용 미끼 3개를 만들어요.', crystalarium: '보석 1개를 2개로 늘려요.', aging_cask: '술과 치즈를 오래 숙성해서 비싸게 만들어요.', fish_smoker: '생선을 훈제해요. 품질 별이 그대로 남아요.', seed_maker: '작물 3개를 씨앗으로 바꿔요.', recycling_machine: '쓰레기를 쓸 만한 재료로 바꿔요.' }
ItemEvents.modifyTooltips((event) => {
  for (let id of Object.keys(global.MACH)) {
    let m = global.MACH[id]
    event.add(`kubejs:${id}`, [Text.gray(MCC_USE[id] || `${m.need}를 넣으면 가공품이 돼요.`), Text.gray(id == 'tapper' ? '느낌표가 뜨면 우클릭해 꺼내요.' : '들고 우클릭해 넣고, 느낌표가 뜨면 꺼내요.')])
  }
  for (let id of Object.keys(global.MACH_ITEMS)) if (global.MACH_ITEMS[id][1] == 'bait') event.add(`kubejs:${id}`, Text.gray('게 통발에 넣으면 이 생선만 잡혀요.'))
})
RecipeViewerEvents.addInformation('item', (event) => {
  let made = {}
  for (let id of Object.keys(global.MACH)) {
    let m = global.MACH[id]
    for (let i of Object.keys(m.r)) {
      let r = m.r[i], line = [Item.of(i).hoverName, Text.of(id == 'tapper' ? '에 ' : ` ${m.n}개 → `), Text.of(`${m.ko} `), Text.of(`${r[2]}일 → `), Item.of(r[0]).hoverName, Text.of(` ${r[1]}개`)]
      if (!made[r[0]]) made[r[0]] = []
      made[r[0]].push(Text.of(line))
      event.add(i, [Text.of(line)])
    }
  }
  for (let o of Object.keys(made)) event.add(o, made[o])
})
// Jade: 다 불러온 뒤 한 번만 끼워 넣어요 (Jade 가 정식으로 받는 때는 스크립트보다 빨라요)
ClientEvents.loggedIn(() => {
  if (global.MACH_ONCE.jade) return
  global.MACH_ONCE.jade = 1
  try {
    let reg = Java.loadClass('snownee.jade.impl.WailaClientRegistration').instance(), EL = Java.loadClass('snownee.jade.api.ui.IElementHelper')
    let BA = Java.loadClass('snownee.jade.api.BlockAccessor'), REG = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries').BLOCK
    reg.addTooltipCollectedCallback(0, (box, acc) => {
      if (!(acc instanceof BA)) return
      let be = acc.getBlockEntity(), id = String(REG.getKey(acc.getBlock()))
      if (!be || id.indexOf('kubejs:') != 0 || !global.MACH[id.slice(7)]) return
      let m = global.MACH[id.slice(7)], d = be.data, tip = box.getTooltip()
      if (d.getBoolean('up') && global.MACH_UP[id.slice(7)]) tip.addAll([Text.gold(`${global.MACH_UP[id.slice(7)][1]}: ${global.MACH_UP[id.slice(7)][3]}`)])
      if (!d.contains('out')) { tip.addAll([Text.gray(m.need ? `${m.need}를 넣어 주세요` : d.contains('why') ? String(d.getString('why')) : '나무를 살펴보는 중이에요')]); return }
      let st = Item.of(String(d.getString('out')), d.getInt('n')), left = d.getInt('left')
      tip['add(snownee.jade.api.ui.IElement)'](EL.get().smallItem(st)); tip['append(net.minecraft.network.chat.Component)'](Text.of([' ', st.hoverName, st.count > 1 ? ` ${st.count}개` : '']))
      tip.addAll([left > 0 ? Text.aqua(`${left}일 남았어요`) : Text.green('다 됐어요! 우클릭해서 꺼내세요')])
    })
    reg.tooltipCollectedCallback.sort()
  } catch (e) { console.error('장인 기계 안내 창: ' + e) }
})
