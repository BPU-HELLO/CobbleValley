// 동물 호감도: 바라볼 때 뜨는 창(Jade)과 설명
let anSeen = null, anAsk = 0
NetworkEvents.dataReceived('cv_animal', (event) => { anSeen = event.data })
ItemEvents.modifyTooltips((event) => {
  event.add('kubejs:milk_pail', [Text.gray('소, 염소, 양 같은 동물에 우클릭하면 우유가 나와요.'), Text.gray('하루에 한 번. 친할수록 큰 우유와 별 품질이 나와요.')])
  event.add('kubejs:animal_feed', Text.gray('가축에게 하루에 한 번 주세요. 굶으면 젖과 특산물이 안 나와요.'))
})
RecipeViewerEvents.addInformation('item', (event) => {
  let by = {}
  for (let i of Object.keys(global.ANIMALS)) {
    let a = global.ANIMALS[i], who = Text.translatable('entity.' + i.replace(':', '.'))
    let put = (id, t) => { (by[id] = by[id] || []).push(Text.of([who, Text.of(t)])) }
    ;(a.gifts || []).forEach((g) => [].concat(g[0]).forEach((id) => put(id, `: 호감도 ${g[3]}칸부터 하루에 한 번 ${Math.round(g[2] * 100)}%`)))
    ;[a.milk, a.warped].forEach((m) => { if (m) { put(m[0], ': 전용 우유통으로 젖 짜기'); if (m[1] != m[0]) put(m[1], ': 호감도 6칸부터 젖 짜기') } })
  }
  for (let id of Object.keys(by)) event.add(id, by[id])
})
ClientEvents.loggedIn(() => {
  if (global.MACH_ONCE.animal) return
  global.MACH_ONCE.animal = 1
  try {
    let reg = Java.loadClass('snownee.jade.impl.WailaClientRegistration').instance(), EA = Java.loadClass('snownee.jade.api.EntityAccessor'), REG = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries').ENTITY_TYPE
    reg.addTooltipCollectedCallback(0, (box, acc) => {
      if (!(acc instanceof EA)) return
      let e = acc.getEntity(), type = String(REG.getKey(e.getType()))
      if (!global.ANIMALS[type] && !global.PETS[type]) return
      let now = Date.now()
      if (now - anAsk > 500 || (!anSeen && now - anAsk > 200)) { anAsk = now; Client.player.sendData('cv_animal', { id: e.getId() }) }
      let d = anSeen
      if (!d || d.getInt('id') != e.getId()) return
      let h = Math.max(0, Math.min(10, Math.floor(d.getInt('aff') / 100))), l = [Text.of([Text.of('호감도 '), Text.lightPurple('❤'.repeat(h)), Text.darkGray('❤'.repeat(10 - h))])]
      if (d.getBoolean('farm')) {
        if (d.getBoolean('hungry')) l.push(Text.red('배고파요! 동물 사료를 주세요'))
        if (d.getBoolean('cramp')) l.push(Text.red('너무 좁아요! (둘레에 6마리 이상)'))
        if (d.getBoolean('wet')) l.push(Text.yellow('비를 맞고 있어요'))
        if (d.getBoolean('cold')) l.push(Text.yellow('겨울이라 밖은 추워요'))
        if (d.getBoolean('hot')) l.push(Text.yellow('더워요. 둘레에 얼음이나 눈이 필요해요'))
        let m = d.getInt('mood')
        l.push(m > 224 ? Text.green('기분: 아주 좋음') : m > 160 ? Text.green('기분: 좋음') : m >= 64 ? Text.of('기분: 보통') : Text.gold('기분: 나쁨'))
        if (d.getInt('milk') == 1) l.push(Text.aqua('젖을 짤 수 있어요'))
      }
      if (d.getBoolean('farm') && String(d.getString('marks'))) l.push(Text.gold('받은 것: ' + String(d.getString('marks'))))
      let todo = []
      if (!d.getBoolean('pet')) todo.push('쓰다듬기')
      if (d.getBoolean('farm') && !d.getBoolean('fed')) todo.push('먹이')
      l.push(todo.length ? Text.of('오늘 할 일: ' + todo.join(', ')) : Text.gray('오늘 할 일을 다 했어요'))
      box.getTooltip().addAll(l)
    })
    reg.tooltipCollectedCallback.sort()
  } catch (e) { console.error('동물 안내 창: ' + e) }
})
