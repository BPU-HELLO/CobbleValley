ItemEvents.modifyTooltips((event) => {
  event.add('kubejs:prize_ticket', Text.gray('우클릭하면 경품을 하나 뽑아요.'))
  for (let k in global.CV_TRAILS) event.add('kubejs:trail_' + k, [Text.gray('우클릭하면 걸을 때 무늬가 따라와요.'), Text.gray('한 번 더 누르면 꺼져요.')])
  for (let k in global.CV_TITLES) event.add('kubejs:title_' + k, [Text.of([Text.of(`[${global.CV_TITLES[k][0]}]`).color(global.CV_TITLES[k][1]), Text.of(' 이름')]), Text.gray('우클릭하면 이름 앞에 붙고, 한 번 더 누르면 떨어져요.')])
})
