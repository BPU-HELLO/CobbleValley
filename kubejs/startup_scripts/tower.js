// 배틀타워: 챔피언 탑 1층 접수대에서 시작해 관장 9명과 레벨 50으로 이어서 싸워요 (자료: tower_data.js, 누르기: server_scripts/tower.js, 팀: data/rctmod/trainers/cv_t_*)
// 탑의 자리는 접수대를 기준으로 재요. shortcut: 돌려서 세운 탑은 안 돼요, /place 에 회전을 쓰게 되면 고치기
StartupEvents.registry('block', (event) => {
  event.create('kubejs:tower_desk', 'cardinal').soundType('stone').mapColor('stone').hardness(3).resistance(3600000).lightLevel(10 / 15).box(2, 0, 3, 14, 4, 13).notSolid()
  event.create('kubejs:tower_stand').soundType('stone').mapColor('stone').hardness(3).resistance(3600000).lightLevel(10 / 15).box(1, 0, 1, 15, 3, 15).notSolid()
})
global.CV_TW_DESK = {} // 접수대 창을 연 사람과 그 탑
global.CV_TW_USE = {} // 탑마다 지금 도전하는 사람 (서버를 끄면 비워져요)
global.twSt = (pl) => pl.persistentData.getCompound('cvTower') // on 도전 중, n 이긴 수, best 최고, clears 완주, f 싸우는 배틀, d2~d6 층 보상 받은 날+1
global.twSave = (pl, s) => pl.persistentData.put('cvTower', s)
global.twFloor = (k) => global.CV_TW.floors.find((f) => f.ks.indexOf(k) >= 0)
global.twBattle = (pl) => Java.loadClass('com.cobblemon.mod.common.battles.BattleRegistry').getBattleByParticipatingPlayer(pl)
global.twSay = (pl, k, t) => pl.tell(Text.of([Text.of(global.CV_GYMS[k].n + ': ').color(global.CV_GYMS[k].col), Text.of(t)]))
// 싸우다가 접속을 끊으면 진 것으로 해요 (지기 직전에 나가는 것을 막아요)
global.twLoad = (pl) => {
  let s = global.twSt(pl)
  if (String(s.getString('f')) && !global.twBattle(pl)) { s.putString('f', ''); s.putInt('on', 0); s.putInt('n', 0); global.twSave(pl, s); pl.tell(Text.gray('지난 배틀타워 배틀을 끝내지 못해서 진 것으로 했어요. 처음부터 다시 도전해요.')) }
  return s
}
// 단이나 관장의 자리에서 탑 찾기: 접수대가 제자리에 있어야 탑이에요
global.twAt = (level, x, y, z) => {
  for (let i = 0; i < global.CV_TW.floors.length; i++) {
    let o = { x: x - 36, y: y - global.CV_TW.floors[i].y, z: z - 36 }
    if (level.getBlock(o.x + 36, o.y + 2, o.z + 60).id == 'kubejs:tower_desk') { o.key = `${level.dimension} ${o.x} ${o.y} ${o.z}`; o.floor = global.CV_TW.floors[i]; return o }
  }
  return null
}
// 접수원: 새 탑에는 구조물에 같이 들어 있고, 없으면 접수대를 누를 때 와요
global.twStaff = (level, o) => {
  let x = o.x + 36, y = o.y + 1, z = o.z + 60, here = false
  level.getEntitiesWithin(AABB.of(x - 4, y - 2, z - 4, x + 5, y + 4, z + 5)).forEach((e) => { if (e.tags.contains('cv_tw_desk')) here = true })
  if (!here) level.server.runCommandSilent(`execute in ${level.dimension} run summon easy_npc:humanoid ${x + 1.5} ${y} ${z + 1.6} ${global.CV_TW.staff}`)
}
// 순위와 퀘스트 표시. 순위는 월드에 적어서 접속 안 한 사람도 보여요 (예전 기록은 접수대 창을 열 때 올라가요)
global.twMark = (pl, s) => {
  let all = pl.server.persistentData.getCompound('cvTowerRank'), id = String(pl.uuid), r = all.getCompound(id), best = s.getInt('best'), c = s.getInt('clears')
  if (best > 0) { r.putString('name', pl.username); r.putInt('best', best); r.putInt('clears', c); all.put(id, r); pl.server.persistentData.put('cvTowerRank', all) }
  ;[['cv_tw_start', s.getInt('on') || best > 0], ['cv_tw_5', best >= 5], ['cv_tw_clear', c >= 1], ['cv_tw_clear5', c >= 5]].forEach((q) => { if (q[1] && !pl.stages.has(q[0])) pl.stages.add(q[0]) })
}
// 창에 보여 줄 네 줄: 완주, 최고 기록 순서. 내가 네 줄 밖이면 마지막 줄이 나예요. 한 줄 = 순위|이름|최고|완주|나인지
global.twRank = (pl) => {
  let all = pl.server.persistentData.getCompound('cvTowerRank'), me = String(pl.uuid), l = []
  all.getAllKeys().forEach((k) => { let r = all.getCompound(k); l.push({ id: String(k), n: String(r.getString('name')), b: r.getInt('best'), c: r.getInt('clears') }) })
  l.sort((a, b) => b.c - a.c || b.b - a.b || (a.n < b.n ? -1 : 1))
  let i = l.findIndex((r) => r.id == me), show = l.map((r, j) => j).filter((j) => j < 4)
  if (i > 3) show[3] = i
  return show.map((j) => [j + 1, l[j].n, l[j].b, l[j].c, j == i ? 1 : 0].join('|')).join(',')
}
global.twOpen = (pl, o) => {
  if (!pl.stages.has('cv_badge_cynthia')) { pl.tell(Text.gold('배틀타워예요. 챔피언 난천을 이긴 사람만 도전할 수 있어요.')); return }
  let s = global.twLoad(pl), day = global.gymDay(pl) + 1
  global.CV_TW_DESK[String(pl.uuid)] = o
  global.twMark(pl, s)
  pl.sendData('cv_tower', { rank: global.twRank(pl), n: s.getInt('n'), on: s.getInt('on'), best: s.getInt('best'), clears: s.getInt('clears'), got: global.CV_TW.floors.filter((f) => s.getInt('d' + f.n) == day).map((f) => f.n).join(',') })
}
// 창에서 누른 단추. 접수대를 연 사람이 그 탑에 있을 때만 받아요
global.twPress = (pl, a) => {
  let o = global.CV_TW_DESK[String(pl.uuid)]
  delete global.CV_TW_DESK[String(pl.uuid)]
  if (!o || !global.twNear(pl, o)) return
  if (a == 'start') global.twStart(pl, o)
  else if (a == 'quit') global.twQuit(pl, o)
}
global.twNear = (pl, o) => o.key.startsWith(String(pl.level.dimension) + ' ') && Math.abs(pl.x - o.x - 36) < 45 && Math.abs(pl.z - o.z - 36) < 50 && pl.y > o.y - 5 && pl.y < o.y + 175
// 지금 이 탑을 쓰는 다른 사람 (나갔거나 멀리 갔으면 없는 것으로 봐요)
global.twOther = (pl, o) => {
  let id = global.CV_TW_USE[o.key], r = null
  if (id && id != String(pl.uuid)) pl.server.players.forEach((p) => { if (String(p.uuid) == id && global.twNear(p, o) && global.twSt(p).getInt('on')) r = p })
  return r
}
global.twMobs = (level, o, f) => {
  let x = o.x + 36, y = o.y + f.y, z = o.z + 36, r = []
  level.getEntitiesWithin(AABB.of(x - 4, y - 4, z - 4, x + 5, y + 5, z + 5)).forEach((e) => { if (e.tags.contains('cv_tl')) r.push(e) })
  return r
}
// 도전하는 사람의 다음 관장을 그 층의 단에 불러요. 꼭대기는 챔피언의 단에 있는 난천이 그대로 맡아요
global.twCall = (pl, o) => {
  let k = global.CV_TW.ks[global.twSt(pl).getInt('n')], f = global.twFloor(k), level = pl.level, x = o.x + 36, y = o.y + f.y, z = o.z + 36, top = k == 'cynthia', here = false
  if (top) { level.getEntitiesWithin(AABB.of(x - 4, y - 4, z - 4, x + 5, y + 5, z + 5)).forEach((e) => { if (e.tags.contains('cv_g_cynthia')) here = true }) }
  else global.twMobs(level, o, f).forEach((e) => { if (e.tags.contains('cv_tl_' + k)) here = true; else e.discard() })
  if (here) return true
  let tags = top ? `"cv_leader","cv_g_cynthia","cv_stand_${x}_${y}_${z}"` : `"cv_tl","cv_tl_${k}"`
  level.server.runCommandSilent(`execute in ${level.dimension} run rctmod trainer summon_persistent cv_${k} ${x} ${y} ${z} {NoAI:1b,Invulnerable:1b,PersistenceRequired:1b,Rotation:[${top ? 180 : 0}f,0f],Tags:[${tags}]}`)
  level.getEntitiesWithin(AABB.of(x - 4, y - 4, z - 4, x + 5, y + 5, z + 5)).forEach((e) => { if (e.tags.contains(top ? 'cv_g_cynthia' : 'cv_tl_' + k)) { e.teleportTo(x + 0.5, y + 0.1875, z + 0.5); here = true } })
  return here
}
// 다음 관장의 층으로 보내고 관장을 불러요
global.twGo = (pl, o) => {
  let k = global.CV_TW.ks[global.twSt(pl).getInt('n')], f = global.twFloor(k), top = k == 'cynthia', x = o.x + 36, z = o.z + (top ? 31 : 41), y = o.y + f.y + 2
  for (let i = 0; i < 6 && pl.level.getBlock(x, y - 1, z).blockState.canBeReplaced(); i++) y--
  let ok = global.twCall(pl, o)
  pl.server.runCommandSilent(`execute in ${pl.level.dimension} run tp ${pl.username} ${x + 0.5} ${y} ${z + 0.5} ${top ? 0 : 180} 0`)
  if (!ok) { pl.tell(Text.red('관장이 오지 못했어요. 단을 눌러 다시 불러 주세요.')); return }
  pl.tell(Text.of([Text.gold(f.n == 6 ? '꼭대기 · ' : `${f.n}층 ${f.name} · `), Text.of(`${global.CV_TW.ks.indexOf(k) + 1}번째 상대는 ${global.CV_GYMS[k].n} 님이에요. 준비되면 말을 거세요.`)]))
}
global.twStart = (pl, o) => {
  let s = global.twLoad(pl), other = global.twOther(pl, o)
  if (!pl.stages.has('cv_badge_cynthia')) { pl.tell(Text.red('챔피언 난천을 이긴 사람만 도전할 수 있어요.')); return }
  if (global.twBattle(pl)) { pl.tell(Text.red('지금은 배틀 중이에요.')); return }
  if (other) { pl.tell(Text.red(`지금은 ${other.username} 님이 도전하고 있어요. 끝나면 다시 와 주세요.`)); return }
  if (!s.getInt('on')) { s.putInt('on', 1); s.putInt('n', 0); global.twSave(pl, s) }
  global.twMark(pl, s)
  global.CV_TW_USE[o.key] = String(pl.uuid)
  global.twGo(pl, o)
}
global.twQuit = (pl, o) => {
  let s = global.twLoad(pl)
  if (!s.getInt('on') || global.twBattle(pl)) return
  s.putInt('on', 0); s.putInt('n', 0); global.twSave(pl, s)
  if (global.CV_TW_USE[o.key] == String(pl.uuid)) { delete global.CV_TW_USE[o.key]; global.CV_TW.floors.forEach((f) => global.twMobs(pl.level, o, f).forEach((e) => e.discard())) }
  pl.tell(Text.gray('도전을 그만뒀어요. 다음에는 웅부터 다시 시작해요.'))
}
// 관장에게 말 걸기. 돌려주는 값: 탑에서 처리했으면 true
global.twTalk = (pl, e, k) => {
  let o = global.twAt(pl.level, Math.floor(e.x), Math.floor(e.y), Math.floor(e.z)), top = k == 'cynthia'
  if (!o) { if (top) return false; e.discard(); return true } // 탑이 없어졌으면 떠나요
  let s = global.twLoad(pl), other = global.twOther(pl, o), mine = s.getInt('on') && global.CV_TW.ks[s.getInt('n')] == k
  if (top && !mine) return false // 도전 중이 아니면 보통 챔피언전
  if (other) { pl.tell(Text.red(`지금은 ${other.username} 님이 도전하고 있어요.`)); return true }
  if (!mine) { pl.tell(Text.red('1층 접수대에서 도전을 시작해 주세요.')); return true }
  global.CV_TW_USE[o.key] = String(pl.uuid)
  if (!global.twBattle(pl)) global.twFight(pl, e, k)
  return true
}
global.twFight = (pl, e, k) => {
  const RCT = Java.loadClass('com.gitlab.srcmc.rctmod.ModCommon').RCT, MOD = Java.loadClass('com.gitlab.srcmc.rctmod.api.RCTMod').getInstance(), CF = Java.loadClass('com.cobblemon.mod.common.battles.BattleFormat')
  const RULES = Java.loadClass('com.gitlab.srcmc.rctapi.api.battle.BattleRules$Builder'), List = Java.loadClass('java.util.List'), HOW = Java.loadClass('com.gitlab.srcmc.rctapi.api.battle.BattleFormatProvider')
  let party = Java.loadClass('com.cobblemon.mod.common.Cobblemon').INSTANCE.getStorage().getParty(pl)
  if (!party.occupied()) { pl.tell(Text.red('포켓몬을 데리고 와 주세요.')); return false }
  party.heal()
  let reg = RCT.getTrainerRegistry(), me = reg['getById(java.lang.String)'](MOD.getTrainerManager()['getTrainerId(net.minecraft.world.entity.player.Player)'](pl)), foe = reg['getById(java.lang.String)']('cv_t_' + k)
  if (!me || !foe) { pl.tell(Text.red('지금은 겨룰 수 없어요.')); console.error(`배틀타워: 트레이너 없음 ${k} ${!!me} ${!!foe}`); return false }
  foe.setEntity(e)
  // 레벨 50 고정: 모드가 두 쪽 포켓몬의 복사본을 만들어 50으로 맞춰요 (원래 포켓몬은 그대로)
  let g = CF.Companion.getGEN_9_SINGLES(), f50 = new CF(g.getMod(), g.getBattleType(), g.getRuleSet(), g.getGen(), 50)
  let how = new JavaAdapter(HOW, { getCobblemonBattleFormat: () => f50 })
  let rules = new RULES().withMaxItemUses(0).withHealPlayers(true).withAdjustPlayerLevels(true).withAdjustNPCLevels(true).build()
  let id = RCT.getBattleManager()['startBattle(java.util.List,java.util.List,com.gitlab.srcmc.rctapi.api.battle.BattleFormatProvider,com.gitlab.srcmc.rctapi.api.battle.BattleRules)'](List.of(me), List.of(foe), how, rules)
  if (!id) { pl.tell(Text.gray('아직 준비 중이에요. 잠깐 뒤에 다시 말을 걸어 주세요.')); return false }
  let s = global.twSt(pl); s.putString('f', String(id)); global.twSave(pl, s)
  global.twSay(pl, k, global.CV_TW.say[k].start)
  return true
}
// 이긴 뒤 3초쯤 있다가 다음 관장에게 (그사이 탑을 떠났으면 접수대에서 이어서 해요)
global.twNext = (pl) => pl.server.scheduleInTicks(60, () => {
  let o = null
  for (let key in global.CV_TW_USE) if (global.CV_TW_USE[key] == String(pl.uuid)) { let q = key.split(' '); o = { x: +q[1], y: +q[2], z: +q[3], key: key } }
  if (!o || pl.hasDisconnected() || !global.twNear(pl, o) || global.twBattle(pl)) return
  global.CV_TW.floors.forEach((f) => global.twMobs(pl.level, o, f).forEach((e) => e.discard()))
  if (global.twSt(pl).getInt('on')) global.twGo(pl, o)
  else delete global.CV_TW_USE[o.key]
})
// c번째 완주 보상 (창에서도 보여 줘요)
global.twMore = (c) => c == 1 ? [['kubejs:title_tower', 1], ['cobblemon:master_ball', 1], ['numismatics:sun', 5]] : c == 3 ? [['cobblemon:ability_patch', 1]] : c % 5 == 0 ? [['cobblemon:master_ball', 1], ['cobblemon:ability_patch', 1]] : []
global.twGive = (pl, list) => list.map((r) => { let it = Item.of(r[0], r[1]), t = `${it.hoverName.string} ${r[1]}개`; pl.give(it); return t }).join(', ')
// 배틀이 끝났을 때 (startup_scripts/gym.js 의 이김 알림에서 불러요). 탑 배틀이었으면 true
global.twEnd = (pl, battle, won) => {
  let s = global.twSt(pl)
  if (!String(s.getString('f')) || String(s.getString('f')) != String(battle.getBattleId())) return false
  let n = s.getInt('n'), k = global.CV_TW.ks[n], f = global.twFloor(k)
  s.putString('f', '')
  if (!won) { s.putInt('on', 0); s.putInt('n', 0); global.twSave(pl, s); global.twSay(pl, k, global.CV_TW.say[k].win); pl.tell(Text.red(`${n}명까지 이겼어요. 다음에는 웅부터 다시 도전해요.`)); return true }
  n++; s.putInt('n', n); if (n > s.getInt('best')) s.putInt('best', n)
  let end = n == global.CV_TW.ks.length, day = global.gymDay(pl) + 1, gift = f.ks[f.ks.length - 1] == k && s.getInt('d' + f.n) != day
  if (gift) s.putInt('d' + f.n, day)
  if (end) { s.putInt('on', 0); s.putInt('n', 0); s.putInt('clears', s.getInt('clears') + 1) }
  global.twSave(pl, s)
  global.twMark(pl, s)
  global.twSay(pl, k, global.CV_TW.say[k].lose)
  if (gift) pl.tell(Text.green(`${f.n == 6 ? '꼭대기' : f.n + '층'} 보상: ${global.twGive(pl, f.rw)}`))
  if (!end) return true
  let c = s.getInt('clears'), more = global.twMore(c)
  global.skNotify(pl, '배틀타워를 완주했어요!', `${c}번째 완주` + (more.length ? ' · 완주 보상을 받았어요' : ''))
  if (more.length) pl.tell(Text.gold(`${c}번째 완주 보상: ${global.twGive(pl, more)}`))
  if (c == 1) pl.server.tell(Text.of([pl.displayName, Text.of(' 님이 배틀타워를 완주했어요!').color('#FFD682')]))
  return true
}
