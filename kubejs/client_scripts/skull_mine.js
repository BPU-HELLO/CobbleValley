// 해골 광산 물건과 새 동전 설명
ItemEvents.modifyTooltips((event) => {
  event.add('kubejs:skull_teleporter', [Text.gray('땅에 놓고 우클릭하면 해골 광산으로 가요.'), Text.gray('자정 전까지만 들어갈 수 있어요.')])
  event.add('numismatics:neptunium_coin', [Text.gray('가치: 32,768 스퍼 (썬 8개)')])
  event.add('numismatics:ancient_coin', [Text.gray('가치: 262,144 스퍼 (넵튜늄 동전 8개)'), Text.gray('64개를 들고 우클릭하면 무지갯빛 동전이 돼요.')])
  event.add('numismatics:prismatic_coin', [Text.gray('가치: 16,777,216 스퍼 (고대 동전 64개)')])
})
