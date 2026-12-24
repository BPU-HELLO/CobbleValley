// 코블몬 1.8.4 오류 막기: 포켓몬을 꺼낸 채 나가거나 다른 차원으로 가거나 쓰러지면 가끔 서버가 튕겨요.
// (플레이어를 지우는 도중에 포켓몬도 지워져서) 그 직전에 미리 볼에 넣어요. 원래도 이때 볼로 돌아가요.
// shortcut: 같은 차원 안의 먼 순간이동은 못 막아요, 코블몬이 고치면 이 파일을 지워요.
global.cvRecall = (pl) => {
  let CB = Java.loadClass('com.cobblemon.mod.common.Cobblemon')
  let list = CB.INSTANCE.getStorage().getParty(pl).toGappyList().toArray()
  for (let i = 0; i < list.length; i++) if (list[i] && list[i].getEntity()) list[i].recall()
}
let cvRecallOn = (e) => { try { if (e.entity.isPlayer() && !e.entity.level.isClientSide()) global.cvRecall(e.entity) } catch (x) { console.error('포켓몬 미리 넣기 실패: ' + x) } }
NativeEvents.onEvent('net.neoforged.neoforge.event.entity.player.PlayerEvent$PlayerLoggedOutEvent', cvRecallOn)
NativeEvents.onEvent('net.neoforged.neoforge.event.entity.EntityTravelToDimensionEvent', cvRecallOn)
NativeEvents.onEvent('net.neoforged.neoforge.event.entity.living.LivingDeathEvent', cvRecallOn)
