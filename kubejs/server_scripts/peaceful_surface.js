// 오버월드에는 (땅 위든 지하든) 몬스터가 저절로 안 나와요. 몬스터는 해골 광산에서만!
// 스포너·네더·엔드는 그대로예요.
const PS_TYPES = ['NATURAL', 'PATROL']
EntityEvents.checkSpawn((event) => {
  if (String(event.level.dimension) != 'minecraft:overworld') return
  if (PS_TYPES.indexOf(String(event.type.name())) < 0) return
  if (String(event.entity.entityType.getCategory().name()) == 'MONSTER') event.cancel()
})
