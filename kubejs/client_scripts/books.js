ItemEvents.modifyTooltips((event) => {
  for (let b of global.CV_BOOKS) {
    let lines = b.desc.split('\n').map((t) => Text.gray(t))
    lines.push(Text.darkGray(b.skill ? '우클릭해서 읽으면 효과가 계속 남아요.' : '우클릭해서 읽으면 사라져요.'))
    event.add(b.id, lines)
  }
})
