import {dictionary} from './dictionary-bank.js';
import {shuffle,validDefinition,makeOptions,scoreRound,newId} from './dictionary-engine.js';
import {root,el,button,field,rounds,word,scoreboard,results} from './dictionary-ui.js';
const storage='gl-dictionary-local-v10';let s={phase:'setup',names:{},ids:[],rounds:10};try{const saved=JSON.parse(localStorage.getItem(storage));if(saved)s=saved}catch{}
let err='';
function save(){localStorage.setItem(storage,JSON.stringify(s))}
function render(){save();root.replaceChildren();if(err){el('p',err).className='online-error';err=''}if(s.phase==='setup'){el('h1','Quem vai jogar?');let i=field('input','Nome do jogador');i.maxLength=20;button('Adicionar',()=>{let n=i.value.trim();if(!n||Object.values(s.names).some(x=>x.toLowerCase()===n.toLowerCase())){err='Digite um nome diferente.';render();return}let id=newId();s.ids.push(id);s.names[id]=n;render()},root,s.ids.length>=5);s.ids.forEach(id=>{let row=el('div');row.className='rank-item';el('span',s.names[id],row);button('Remover',()=>{s.ids=s.ids.filter(x=>x!==id);delete s.names[id];render()},row)});let r=rounds(s.rounds);r.onchange=()=>{s.rounds=Number(r.value);save()};button('Começar partida',()=>{s.deck=shuffle(dictionary.map((_,i)=>i)).slice(0,s.rounds);s.round=0;s.scores=Object.fromEntries(s.ids.map(id=>[id,0]));startRound()},root,s.ids.length<3||s.ids.length>5);return}
let id=s.ids[s.turn], entry=dictionary[s.deck[s.round]];el('p','Rodada '+(Math.min(s.round+1,s.rounds))+' de '+s.rounds);
if(s.phase==='pass'){el('h2','Passe o celular a '+s.names[id]);el('p','Somente esta pessoa deve olhar a tela.');button('Estou pronto',()=>{s.phase=s.next;render()})}
else if(s.phase==='define'){word(entry[0]);let t=field('textarea','Invente uma definição');t.maxLength=240;button('Enviar definição',()=>{if(!validDefinition(t.value)){err='Digite de 5 a 240 caracteres.';render();return}s.defs[id]={id:newId(),text:t.value.trim()};if(++s.turn===s.ids.length){s.options=makeOptions(s.ids,s.defs,entry[1],newId());s.turn=0;s.next='vote'}s.phase='pass';render()})}
else if(s.phase==='vote'){word(entry[0]);el('p','Escolha o significado verdadeiro.');for(let o of s.options){let b=button(o.text,()=>{s.votes[id]=o.id;if(++s.turn===s.ids.length){s.points=scoreRound(s.ids,s.options,s.votes);for(let x of s.ids)s.scores[x]+=s.points[x];s.phase='result'}else s.phase='pass';render()},root,o.author===id);b.className='dict-option';if(o.author===id)b.textContent+=' (sua definição)'}}
else if(s.phase==='result'){word(entry[0]);results(s.options,s.votes,s.names);scoreboard(s.ids,s.names,s.scores,s.points);button(s.round+1===s.rounds?'Ver vencedor':'Próxima rodada',()=>{s.round++;if(s.round===s.rounds){s.phase='final';render()}else startRound()})}
else if(s.phase==='final'){let max=Math.max(...Object.values(s.scores));el('h2','Vencedor(es): '+s.ids.filter(id=>s.scores[id]===max).map(id=>s.names[id]).join(', '));scoreboard(s.ids,s.names,s.scores);button('Nova partida',reset)}
if(s.phase!=='final')button('Abandonar partida',()=>{if(confirm('Encerrar esta partida?'))reset()})}
function reset(){s={phase:'setup',names:s.names,ids:s.ids,rounds:s.rounds};render()}
function startRound(){Object.assign(s,{phase:'pass',next:'define',turn:0,defs:{},votes:{},options:[],points:{}});render()}
render();
