// 물고기 연못: 설명과 바라볼 때 뜨는 창(Jade)
const FPC_NAME = (id) => Item.of(id).hoverName
ItemEvents.modifyTooltips((event) => {
  event.add('kubejs:fish_pond', [Text.gray('물고기를 넣으면 늘어나고 어란을 줘요.'), Text.gray('뒤쪽에 물 3×4칸이 필요해요. (네더 물고기는 용암)'), Text.gray('빈손으로 웅크리고 우클릭하면 물고기를 꺼내요.'), Text.gray('부탁이 어려우면 망원경으로 우클릭해 바꿔요. (하루 1번)')])
  event.modify('kubejs:fish_pond', (t) => t.dynamic('cv_pond'))
  event.add('kubejs:sea_biscuit', Text.gray('물고기 연못에 우클릭하면 덤이 두 배로 자주 나와요.'))
})
const FPC_CD = Java.loadClass('net.minecraft.core.component.DataComponents').CUSTOM_DATA
ItemEvents.dynamicTooltips('cv_pond', (event) => {
  let c = event.item.get(FPC_CD)
  if (!c || !c.copyTag().contains('pond')) return
  let t = c.copyTag().getCompound('pond')
  if (t.contains('fish')) event.add(Text.of([FPC_NAME(String(t.getString('fish'))), Text.of(` ${t.getInt('pop')} / ${t.getInt('max')}마리`)]).aqua())
})
RecipeViewerEvents.addInformation('item', (event) => {
  for (let i of Object.keys(global.POND)) {
    let p = global.POND[i], l = [Text.of([FPC_NAME(i), Text.of(` → 물고기 연못(${p.lava ? '용암' : '물'}) → `), FPC_NAME(p.roe)])]
    event.add(p.roe, l)
    for (let r of p.r) l.push(Text.of([Text.of(`${r[2]}마리부터 ${Math.round(r[3] * 100)}%: `), FPC_NAME(r[0])]))
    event.add(i, l)
  }
})
ClientEvents.loggedIn(() => {
  if (global.MACH_ONCE.pond) return
  global.MACH_ONCE.pond = 1
  try {
    let reg = Java.loadClass('snownee.jade.impl.WailaClientRegistration').instance(), BA = Java.loadClass('snownee.jade.api.BlockAccessor'), REG = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries').BLOCK
    reg.addTooltipCollectedCallback(0, (box, acc) => {
      if (!(acc instanceof BA) || String(REG.getKey(acc.getBlock())) != 'kubejs:fish_pond' || !acc.getBlockEntity()) return
      let d = acc.getBlockEntity().data, f = d.contains('fish') ? String(d.getString('fish')) : '', l = []
      if (!f || !global.POND[f]) l.push(Text.gray('물고기를 들고 우클릭하세요'))
      else {
        l.push(Text.of([FPC_NAME(f), Text.of(` ${d.getInt('pop')} / ${d.getInt('max')}마리`)]))
        if (d.contains('bad')) l.push(Text.red(String(d.getString('bad'))))
        if (d.getBoolean('roe')) l.push(Text.green('어란이 나왔어요! 우클릭해서 꺼내세요'))
        if (d.contains('quest')) {
          let q = global.POND[f].q[String(d.getInt('max'))][d.getInt('quest')], half = Client.player.stages.has('cv_sk_book_pond')
          l.push(Text.of([Text.gold('부탁: '), FPC_NAME(q[0]), Text.of(` ${half ? Math.max(1, Math.round(q[1] / 2)) : q[1]}개`)]))
        } else if (!d.contains('bad') && !d.getBoolean('roe')) l.push(Text.aqua(d.getInt('pop') < 1 ? '비었어요 (낚싯대로 우클릭하면 물고기를 바꿔요)' : d.getInt('pop') < d.getInt('max') ? '매일 아침 1마리씩 늘어요' : d.getInt('max') < 10 ? '곧 부탁을 할 것 같아요' : '연못이 가득 찼어요'))
        if (d.getBoolean('biscuit')) l.push(Text.gold('바다 비스킷: 덤 두 배'))
      }
      box.getTooltip().addAll(l)
    })
    reg.tooltipCollectedCallback.sort()
  } catch (e) { console.error('물고기 연못 안내 창: ' + e) }
})
