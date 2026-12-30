const defaults={
  "name":"Амалия",
  "year":"2027",
  "sender":"",
  "photos":["school.webp","bows.webp"],
  "wishes":["В этом году ты впервые пошла в школу. А теперь представь, сколько сказок ты скоро сможешь прочитать сама!","Пусть в первом классе у тебя будут верные друзья, на переменах — весёлые игры, а дома — целая гора обнимашек.","Мечтай смело, задавай сто вопросов в день и помни, как сильно тебя любят!"]
}
;
(async function(){
const q=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s)),root=document.documentElement,sections=all('section')
let cfg=defaults
if(location.protocol!=='file:'){try{const res=await fetch('config.json');if(res.ok)cfg=await res.json()}catch{}}
function add(host,tag,text=''){const e=document.createElement(tag);e.textContent=text;host.append(e);return e}
const name=cfg.name.toUpperCase()
q('#name').textContent=cfg.name+'!'
q('#size').onclick=function(){let big=root.classList.toggle('big');this.textContent=big?'А−':'А+';this.setAttribute('aria-label',big?'Обычный шрифт':'Увеличить текст')}
q('#pause').onclick=function(){let stop=root.classList.toggle('still');this.setAttribute('aria-label',stop?'Включить анимацию':'Пауза');all('.confetti').forEach(e=>e.remove())}
if(matchMedia('(prefers-reduced-motion: reduce)').matches)q('#pause').click()
for(let i=0;i<55;i++){
 let s=add(q('#snow'),'i'),z=2+Math.random()*4
 s.style.cssText='left:'+Math.random()*100+'%;width:'+z+'px;height:'+z+'px;opacity:'+Math.random()*.48+';animation-delay:-'+Math.random()*19+'s;animation-duration:'+(9+Math.random()*10)+'s'
 const dot=document.createElementNS('http://www.w3.org/2000/svg','circle')
 for(let [k,v] of Object.entries({cx:Math.random()*600,cy:Math.random()*400,r:1+Math.random()*3,fill:'#fcf5ff'}))dot.setAttribute(k,v)
 q('#flakes').append(dot)
}
function party(){if(root.classList.contains('still'))return
for(let i=0;i<45;i++){let s=add(document.body,'i');s.className='confetti';s.style.cssText='left:'+Math.random()*97+'%;width:8px;height:12px;background:'+['#ffa0c3','#ffdb71','#72ebdc','#fff8cf'][i%4]+';animation-delay:'+Math.random()*.55+'s';setTimeout(()=>s.remove(),2800)}}
let step=0,prev=0,n=0,pic=0
sections.forEach(()=>add(q('#progress'),'i'))
function photo(i){pic=(i+cfg.photos.length)%cfg.photos.length;q('#pic').src=cfg.photos[pic];q('#number').textContent=(pic+1)+' из '+cfg.photos.length}
q('#prev').onclick=()=>photo(pic-1);q('#nextpic').onclick=()=>photo(pic+1)
let start=null
q('#album').ontouchstart=e=>{start=e.touches.length===1?e.touches[0]:null}
q('#album').ontouchend=e=>{if(start){let dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.4)photo(pic+(dx<0?1:-1));start=null}}
document.addEventListener('keydown',e=>{if(step===3&&e.key==='ArrowRight')photo(pic+1);if(step===3&&e.key==='ArrowLeft')photo(pic-1)})
cfg.wishes.forEach(t=>add(q('#letter'),'p',t));if(cfg.sender)add(q('#letter'),'p',cfg.sender)
function go(i){
 if(i<0||i>3)return
 if(i===3){prev=step;photo(0);party()}
 step=i;sections.forEach((s,j)=>s.hidden=i!==j);all('#progress i').forEach((v,j)=>v.classList.toggle('on',j<=i))
 q('#skip').disabled=i===3;q('#back').disabled=i===0
 sections[i].querySelector('h1,h2').focus({preventScroll:true});window.scrollTo(0,0)
}
q('#back').onclick=()=>go(step===3?prev:step-1);q('#skip').onclick=()=>go(3)
all('[data-page]').forEach(b=>b.onclick=()=>go(+b.dataset.page))
const nextLetter=q('[data-page="2"]'),nextStar=q('[data-page="3"]')
function reset(){
 n=0;q('#letters').textContent='';q('#slots').textContent='';q('#stars').textContent=''
 nextLetter.disabled=nextStar.disabled=true
 q('#tip').textContent='Начни с буквы «А».'
 q('#count').textContent='Зажжено 0 из 7'
 for(const c of name)add(q('#slots'),'span',c)
 for(const c of [name[3],name[1],name[5],name[0],name[4],name[2]]){
 const b=add(q('#letters'),'button',c)
 b.onclick=()=>{
 if(c!==name[n]){q('#tip').textContent='Попробуй найти «'+name[n]+'».';return}
 b.disabled=true;all('#slots span')[n++].classList.add('solved')
 if(n===name.length){q('#tip').textContent='Ура! Амалия, ты справилась!';nextLetter.disabled=false;party()}
 else q('#tip').textContent='Верно! Теперь буква «'+name[n]+'».'
 }
 }
 for(let i=0;i<7;i++){
 let b=add(q('#stars'),'button');b.setAttribute('aria-label','Звёздочка '+(i+1));b.setAttribute('aria-pressed','false')
 b.innerHTML='<svg viewBox="-40 -40 80 80" aria-hidden="true">'+q('#star').outerHTML.replace('id="star"','')+'</svg>'
 b.onclick=()=>{if(b.classList.contains('on'))return;b.classList.add('on');b.setAttribute('aria-pressed','true')
 let k=all('#stars .on').length;q('#count').textContent='Зажжено '+k+' из 7'
 if(k===7){q('#count').textContent='Все 7 звёздочек сияют!';nextStar.disabled=false;party()}}
 }
 go(0)
}
q('#again').onclick=reset;reset()
})()
