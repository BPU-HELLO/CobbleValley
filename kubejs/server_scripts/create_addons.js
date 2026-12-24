// 8번 묶음(Create 확장) 규칙 — 썬셋 밸리와 같게
// 공허 상자·배터리: 못 만들어요.  인쇄기·기계식 숫돌(마법 해제기): 제작 대신 책 상인이 팔아요.
ServerEvents.recipes((event) => {
  for (let id of ['createutilities:void_chest', 'createutilities:void_battery', 'create_enchantment_industry:printer', 'create_enchantment_industry:mechanical_grindstone']) event.remove({ output: id })
  event.remove({ id: 'create_factory_logistics:network_link_qualification_create_factory_logistics_chemical' }) // 화학 물질 모드가 없어서 오류만 남는 조합법
})
