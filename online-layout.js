// Shared online navigation. Room controls never occupy the match view.
export function onlineLayout(container,{phase,roomCode,view,onView,previous}) {
  const active=!!phase&&!['lobby','closed'].includes(phase);
  const priorActive=!!previous&&!['lobby','closed'].includes(previous);
  if(active&&(!priorActive||phase!==previous))view='match';
  if(!active)view='room';
  const nav=document.createElement('nav');nav.className='online-tabs';nav.setAttribute('aria-label','Navegação da sala');
  const room=document.createElement('section'),match=document.createElement('section');
  room.className=match.className='online-screen';room.id='screen-room';match.id='screen-match';
  const status=document.createElement('div');status.className='online-room-caption';
  status.textContent='Sala '+roomCode;
  container.append(status,nav,room,match);
  for(const [id,label] of [['room','Sala'],['match','Partida']]){
    const b=document.createElement('button');b.type='button';b.textContent=label;b.className='online-tab';
    b.setAttribute('aria-pressed',String(view===id));b.setAttribute('aria-controls','screen-'+id);
    b.disabled=id==='match'&&!active;b.onclick=()=>onView(id);nav.append(b);
  }
  room.hidden=view!=='room';match.hidden=view!=='match';
  return {room,match,view};
}
// Firebase events can arrive while a player is typing or moving the board.
export function rememberUI(container){
 const a=document.activeElement;
 const fields=[...container.querySelectorAll('input,textarea,select')];
 const field=fields.indexOf(a);
 const start=a?.selectionStart,end=a?.selectionEnd;
 const scroll=container.querySelector('.color-scroll')?.scrollLeft||0;
 return ()=>{
   const next=[...container.querySelectorAll('input,textarea,select')][field];
   if(field>=0&&next&&!next.closest('[hidden]')){next.focus({preventScroll:true});if(start!==null&&start!==undefined&&next.setSelectionRange)try{next.setSelectionRange(start,end)}catch{}}
   const grid=container.querySelector('.color-scroll');if(grid)grid.scrollLeft=scroll;
 };
}
