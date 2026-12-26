ItemEvents.modifyTooltips((event) => {
  for (let b of global.CV_BOOKS) {
    let lines = b.desc.split('\n').map((t) => Text.gray(t))
    if (b.mast) lines.push(Text.lightPurple(`${global.SK_NAMES[b.mast]} 마스터리를 찍으면 셀린에게서 살 수 있어요.`))
    lines.push(Text.darkGray(b.skill ? '우클릭해서 읽으면 효과가 계속 남아요.' : '우클릭해서 읽으면 사라져요.'))
    event.add(b.id, lines)
  }
})
