// 서적: 책 읽기 (목록은 startup_scripts/books.js, 효과는 cv_sk_book_* 스테이지를 보는 곳들)
for (let i = 0; i < global.CV_BOOKS.length; i++) bkRead(global.CV_BOOKS[i])
function bkRead(b) {
  ItemEvents.rightClicked(b.id, (event) => {
    let pl = event.player
    if (pl.isFake()) return
    pl.addItemCooldown(event.item.item, 20)
    if (b.skill) {
      let sk = global.skCat('books').getSkill(b.skill).get()
      if (String(sk.getState(pl)) == 'UNLOCKED') { pl.displayClientMessage(Text.red('이미 읽은 책이에요.'), true); return }
      sk.unlock(pl)
      global.skNotify(pl, `${b.name} 읽음`, 'K 키 → 서적 탭에서 볼 수 있어요')
    } else {
      // 다 큰 스킬만 남았으면 책을 아껴요
      let list = b.cats.filter((c) => global.skCat(c).getExperience().get().getLevel(pl) < 12)
      if (!list.length) { pl.displayClientMessage(Text.red('이미 최고 레벨이에요.'), true); return }
      list.forEach((c) => global.skXp(pl, c, b.xp))
      pl.displayClientMessage(Text.gold(b.desc), true)
    }
    if (!pl.isCreative()) event.item.shrink(1)
    pl.server.runCommandSilent(`playsound minecraft:block.enchantment_table.use player ${pl.username} ${pl.x} ${pl.y} ${pl.z}`)
  })
}
