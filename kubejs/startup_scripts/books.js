// 서적: 읽으면 계속 남는 효과 책과 경험치 잡지. 이 파일은 gen_skills.py 가 만들어요. 읽기는 server_scripts/books.js
// sun = 책 상인 값(썬), skill = 서적 탭의 칸, xp·cats = 잡지가 주는 경험치
global.CV_BOOKS = [
  {"id": "kubejs:book_field", "name": "풍요로운 밭", "desc": "작물을 직접 수확하면 하나 더 나와요.", "sun": 20, "skill": "bo_field"},
  {"id": "kubejs:book_wood", "name": "나무꾼의 하루", "desc": "나무를 베면 15% 확률로 원목이 하나 더 나와요.", "sun": 4, "skill": "bo_wood"},
  {"id": "kubejs:book_ore", "name": "반짝이는 광석", "desc": "광석을 캐면 레드스톤이 하나 더 나와요.", "sun": 20, "skill": "bo_ore"},
  {"id": "kubejs:book_fish", "name": "물고기 백과", "desc": "물고기·해산물 출하 가격 +25%\n(낚시 스킬과 함께 적용돼요)", "sun": 12, "skill": "bo_fish"},
  {"id": "kubejs:book_animal", "name": "동물과 친해지기", "desc": "동물을 번식시킬 때 목축 경험치를 두 배로 받아요.", "sun": 4, "skill": "bo_animal"},
  {"id": "kubejs:book_melee", "name": "강하게 때리는 법", "desc": "근접 피해 +4", "sun": 4, "skill": "bo_melee"},
  {"id": "kubejs:book_loot", "name": "보물 보는 눈", "desc": "탐험 전리품 출하 가격 +25%\n(탐험 스킬과 함께 적용돼요)", "sun": 8, "skill": "bo_loot"},
  {"id": "kubejs:book_pokemon", "name": "포켓몬 연구 노트", "desc": "내 포켓몬이 받는 경험치 +10%\n(훈련 스킬과 함께 적용돼요)", "sun": 8, "skill": "bo_pokemon"},
  {"id": "kubejs:book_pond", "name": "제5연못", "desc": "물고기 연못이 부탁하는 아이템 개수가 절반이 돼요.", "sun": 8, "skill": "bo_pond"},
  {"id": "kubejs:book_bull", "name": "황소물고기 수첩", "desc": "연못에서 꺼내는 물고기에 품질 별이 붙어요.\n(연못에 물고기가 많을수록 좋은 별)", "sun": 8, "skill": "bo_bull"},
  {"id": "kubejs:magazine_farming", "name": "농사 잡지", "desc": "농사 경험치 +1000", "sun": 2, "xp": 1000, "cats": ["farming"]},
  {"id": "kubejs:magazine_mining", "name": "채광 잡지", "desc": "채광 경험치 +1000", "sun": 2, "xp": 1000, "cats": ["mining"]},
  {"id": "kubejs:magazine_fishing", "name": "낚시 잡지", "desc": "낚시 경험치 +1000", "sun": 2, "xp": 1000, "cats": ["fishing"]},
  {"id": "kubejs:magazine_husbandry", "name": "목축 잡지", "desc": "목축 경험치 +1000", "sun": 2, "xp": 1000, "cats": ["husbandry"]},
  {"id": "kubejs:magazine_adventuring", "name": "탐험 잡지", "desc": "탐험 경험치 +1000", "sun": 2, "xp": 1000, "cats": ["adventuring"]},
  {"id": "kubejs:magazine_pokemon", "name": "포켓몬 잡지", "desc": "포켓몬 경험치 +1000", "sun": 2, "xp": 1000, "cats": ["pokemon"]},
  {"id": "kubejs:book_of_stars", "name": "별의 책", "desc": "여섯 가지 스킬 경험치 +750", "sun": 4, "xp": 750, "cats": ["farming", "mining", "fishing", "husbandry", "adventuring", "pokemon"]},
]
StartupEvents.registry('item', (event) => {
  for (let b of global.CV_BOOKS) {
    let it = event.create(b.id).texture(b.id.replace(':', ':item/')).maxStackSize(b.skill ? 1 : 16).rarity(b.skill ? 'rare' : 'uncommon')
    if (b.id == 'kubejs:book_of_stars') it.glow(true)
  }
})
