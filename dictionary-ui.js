export let root=document.querySelector('#dict-app');
export function setRoot(element){root=element}
export function el(tag,text='',parent=root){let e=document.createElement(tag);e.textContent=text;parent.append(e);return e}
export function button(text,fn,parent=root,disabled=false){let e=el('button',text,parent);e.type='button';e.disabled=disabled;e.onclick=fn;return e}
export function field(tag,label,value='',parent=root){let l=el('label',label,parent),e=el(tag,'',l);e.value=value;return e}
export function rounds(value=10,parent=root){let s=field('select','Rodadas', '',parent);[5,10,15,20].forEach(n=>{let o=el('option',String(n),s);o.value=n});s.value=value;return s}
export function word(w){let e=el('h2',w.toUpperCase());e.className='dict-word'}
export function scoreboard(ids,names,scores,points={}){el('h3','Placar geral');for(let id of [...ids].sort((a,b)=>scores[b]-scores[a]))el('p',names[id]+' — '+scores[id]+' pontos'+(points[id]!==undefined?' (+'+points[id]+')':''))}
export function results(options,votes,names){for(let o of options){let e=el('div');e.className='dict-option'+(o.author===null?' dict-correct':'');el('strong',o.text,e);el('p',o.author===null?'Significado do dicionário':'Autor: '+names[o.author],e);el('p','Votos: '+Object.keys(votes).filter(id=>votes[id]===o.id).map(id=>names[id]).join(', ').replace(/^$/,'nenhum'),e)}}
