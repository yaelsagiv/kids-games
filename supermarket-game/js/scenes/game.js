const $=q=>document.querySelector(q),stage=$('#stage'),bar=$('#bar'),out=$('output')
const key='shop-game-2-prototype',voice=window.speechSynthesis
let s=start(),muted=false,drag,timer,audio,busy=false
try{s=JSON.parse(localStorage.getItem(key))||s;muted=localStorage.getItem(key+'-mute')==='1'}catch{}
const pic=x=>'<img draggable="false" alt="" src="assets/'+x+(x==='coin'?'.png':'.webp')+'">'
const loc=(x,y,w,h)=>'style="left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%"'
const btn=(a,label,content,cls='',pos='',n=-1)=>'<button aria-label="'+label+'" data-a="'+a+'" data-n="'+n+'" class="'+cls+'" '+pos+'>'+content+'</button>'
const box=(pos,c,cls='')=>'<div '+pos+' class="'+cls+'">'+c+'</div>'
const product=(i,a,pos,n=i)=>btn(a,names[i],pic(goods[i]),'clear',pos,n)
if(s.phase==='veg'||s.phase==='milk'){
 if(!s.slots){s.basket=s.basket.map((id,i)=>id+i*10);s.slots=true}
}
s.slots=true
if(s.phase==='pay'){
 if(count(s,'drawer')>3)s.coins.fill('mat')
 s.coins=s.coins.map(v=>v==='tray'?'mat':v)
 if(count(s,'drawer')===3)s.phase='quiz'
}
const order='אפשר בבקשה מלפפון אחד ויוגורט אחד?'
const lines={hello:order,map:'בחרו מחלקה',veg:'ירקות',milk:'מוצרי חלב',bread:'לחם וביצים',fruit:'פירות',scan:'העבירו את המוצרים בסורק',total:'כמה עולה הכל ביחד?',get pay(){return 'הלקוח שילם '+s.paid+' מטבעות. שימו 3 מטבעות בקופה.'},quiz:'כמה עודף נשאר?',give:'החזירו את העודף ללקוח',bye:'תודה רבה! להתראות!'}
function say(t){
 voice?.cancel()
 const v=voice?.getVoices().find(v=>v.localService&&/^(he|iw)/i.test(v.lang))
 if(!v||muted)return
 let u=new SpeechSynthesisUtterance(t);u.voice=v;u.lang='he-IL';u.rate=.88;voice.speak(u)
}
function beep(freq=610){
 if(muted||!window.AudioContext)return
 audio??=new AudioContext();audio.resume()
 let osc=audio.createOscillator(),g=audio.createGain();osc.frequency.value=freq
 osc.connect(g);g.connect(audio.destination);g.gain.value=.07;g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.16);osc.start();osc.stop(audio.currentTime+.17)
}
let feedback=''
function banner(){
 out.textContent=feedback||(['scan','total','pay','quiz','give'].includes(s.phase)?lines[s.phase]:'')
}
function flash(t,ms){
 clearTimeout(timer);feedback=t;banner()
 timer=setTimeout(()=>{feedback='';banner()},ms)
}
function note(t){flash(t,3500);say(t)}



const hintButton=()=>btn('hint','רמז','','tile lamp'+(s.help?' call':''))
function render(){
 let p=s.phase,html='',controls='',bg={hello:'shop.webp',map:'map.png',fruit:'fruit.png',bread:'bread.png',veg:'veg.png',milk:'3.png',scan:'0.png',total:'0.png',pay:'1.png',quiz:'1.png',give:'1.png',bye:'4.png'}[p]
 if(stage.dataset.bg!==bg){stage.dataset.bg=bg;stage.style.backgroundImage='url(assets/'+bg+')';stage.style.animation='none';void stage.offsetWidth;stage.style.animation='arrive .32s'}
 const list=goods.map((g,i)=>'<span class="'+(s.hint&&!s.basket.some(id=>kind(id)===i)?'missing':'')+'">'+pic(g)+'1</span>').join('')
 if(p==='hello'){
   html+=box(loc(25,3,50,12),shopText('הסופר שלי'),'display')+box(loc(4,21,26,54),pic('seller'),'alive')+box(loc(69,25,28,51),pic('triceratops'),'alive')+box(loc(38,44,24,34),pic('basket'))
   html+=btn('again','הזמנה',shopText('אפשר בבקשה?')+list,'',loc(27,21,46,21))
   controls=btn('map','לסופר',pic('basket')+shopText('לסופר'),'ivory')
 }else if(p==='map'||departments[p]){
   const needed=goods.findIndex((g,i)=>!s.basket.some(id=>kind(id)===i))
   const map=p==='map', fridge=p==='milk'
   if(map){

    Object.keys(departments).forEach((id,i)=>html+=btn(id,lines[id],'','clear entrance'+(s.hint&&departments[id].includes(needed)?' glow':''),loc([9,31,52,72][i],14,20,48)))
   }else{
    if(!fridge)html+=departmentSign(p,lines[p])
    departments[p].forEach((type,row)=>{
     const x=fridge?43:32.5,w=fridge?5.25:7.1,h=fridge?9.3:11.4
     const y=fridge?30+row*20:31+row*30
     html+=box(loc(x-2,y-2,w*5+4,h*2+4),'','returnArea')
     for(let slot=0;slot<10;slot++){
      const id=slot*10+type
      if(!s.basket.includes(id))html+=btn('add',labels[type]+' '+(slot+1),pic(types[type]),'clear unit'+(s.hint&&needed===type?' glow':''),loc(x+slot%5*w,y+Math.floor(slot/5)*h,w,h),id)
     }
    })
   }
   html+=btn('order','רשימת קניות',list,'',map?loc(37,1,26,13):loc(73,16,26,22))
   const x=map?36:70,y=map?61:54
   html+=box(loc(x,y,29,39),'','zone basket')
   s.basket.forEach((id,j)=>{
    const i=kind(id),extra=s.hint&&(i>1||s.basket.slice(0,j).some(v=>kind(v)===i))
    html+=btn('remove','להחזיר '+labels[i],pic(types[i]),'clear packed'+(extra?' extra':''),loc(x+2+j%3*8.4,y+17-Math.floor(j/3)*14,8.4,15),id)
   })
   controls=hintButton()+(map?'':btn('map','מחלקות','','tile departments'+(s.hint&&needed>=0&&!departments[p].includes(needed)?' glow':'')))+btn('checkout','לקופה','','tile checkout')
 }else if(p==='scan'||p==='total'){
  const display=s.scan.map(i=>i+1).join(' + ')+(p==='total'?' = '+(s.answer||'?'):'')
  html+=box(loc(8,31,21,11),display||'—','display')
  html+=box(loc(35,49,31,28),'','zone scanner')
  goods.forEach((g,i)=>html+=s.scan.includes(i)?box(loc(47+i*7,26,8,13),pic(g)):product(i,'scan',loc(69+i*15,53,14,20)))
  html+=box(loc(8,45,23,34),[1,2,3,4,5,6,7,8,9].map(n=>btn('key',n,n,'','',n)).join('')+btn('erase','מחיקה','⌫')+btn('key','0','0','','',0)+btn('ok','אישור','✓','green'),'keys '+(p==='scan'?'locked" inert="':''))

  controls=p==='scan'?'':hintButton()+(s.hint?'<div class="prices">'+goods.map((g,i)=>'<div>'+pic(g)+'<div>'+pic('coin').repeat(i+1)+'</div></div>').join('<b>+</b>')+'</div>':'')
 }else if(['pay','quiz','give'].includes(p)){
  const goal=p==='pay'?'drawer':p==='give'?'tray':'mat'
  html+=box(loc(9,47,20,16),p==='pay'?count(s,'drawer')+' / 3':s.paid+' − 3 = '+(p==='quiz'?'?':s.paid-3),'display')

  for(const [z,pos] of [['drawer',loc(7,67,29,23)],['mat',loc(36,57,28,34)],['tray',loc(69,62,26,24)]]){
   let coins=''
   s.coins.forEach((v,i)=>{
    if(v!==z)return
    coins+=z==='mat'&&p!=='quiz'?btn('coin','מטבע '+(i+1),pic('coin'),'clear','',i):'<span>'+pic('coin')+'</span>'
   })
   html+='<div '+pos+' data-zone="'+z+'" class="zone '+(z===goal&&s.hint?'glow':'')+'">'+coins+'</div>'
  }
  controls=hintButton()+(p==='quiz'?(s.paid===3?[0,1,2]:[3,4,5]).map(n=>btn('choose',n,n,'choice','',n)).join(''):'')
 }else controls=btn('reset','שחקו שוב',shopText('שחקו שוב'),'ivory')
 html+=box(loc(85,2,14,10),pic('coin')+s.wallet,'tag')
 banner();stage.innerHTML=html
 bar.innerHTML=controls+btn('mute',muted?'הפעלת צליל':'השתקת צליל',muted?'<span aria-hidden="true">×</span>':'','tile speaker silence'+(muted?' muted':''))
}
function save(){
 try{localStorage.setItem(key,JSON.stringify(s));localStorage.setItem(key+'-mute',muted?'1':'0')}catch{note('השמירה אינה זמינה')}
}
function fly(src,r,to){
 if(!to)return
 const b=to.getBoundingClientRect(),im=new Image();im.src=src;im.className='fly'
 Object.assign(im.style,{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px'})
 document.body.append(im)
 const dx=b.left+b.width/2-r.left-r.width/2,dy=b.top+b.height/2-r.top-r.height/2
 const run=im.animate([{transform:'none'},{transform:'translate('+dx/2+'px,'+(dy/2-48)+'px)'},{transform:'translate('+dx+'px,'+dy+'px) scale(.6)'}],{duration:340})
 run.onfinish=()=>im.remove()
}
function act(b,z,r){
 if(busy)return
 let flight
 let a=b?.dataset.a,n=Number(b?.dataset.n),old=s.phase
 clearTimeout(timer);feedback='';banner()
 if(!a)return
 if(a==='mute'){muted=!muted;voice?.cancel();if(!muted)say(old==='map'||departments[old]?order:lines[old])}
 else if(a==='again'||a==='order'){const text=a==='order'||old==='map'||departments[old]?order:lines[old];flash(text,3500);say(text);return}
 else if(a==='wrong'){note('נחפש את המוצרים שברשימה');return}
 else if(a==='extra'){note('לחצו על המוצר המיותר בסל');return}
 else if(a==='reset'){const round=(s.round||1)+1;s=start(round%3===0?3:7);s.round=round;s.slots=true}
 else{
  if(a==='coin'&&z==='mat'){s.help=true;render();return}
  if(a==='coin'&&!z)z=old==='pay'?'drawer':'tray'
  const el=a==='coin'?$('[data-a=coin][data-n="'+n+'"] img'):b?.querySelector('img')
  const from=r||el?.getBoundingClientRect(),src=el?.src
  if(a==='add'||a==='remove'){voice?.cancel();s.hint=false;s.help=false}
  if(a==='add'&&s.basket.length>=6){flash('הסל מלא',1400);return}
  if(a==='add'||a==='remove')flight={src,from}
  let msg=change(s,a,n,z)
  
  
  if(a==='hint'){
   const missing=goods.findIndex((g,i)=>!s.basket.some(id=>kind(id)===i))
   msg={pay:'העבירו מטבע אחד בכל פעם למגירה',quiz:'ספרו את המטבעות שבאמצע',give:'העבירו את מה שנשאר למגש',total:'ספרו את המטבעות למטה'}[old]||
    (s.basket.length>2||s.basket.length>new Set(s.basket.map(kind)).size||s.basket.some(id=>kind(id)>1)?'נחזיר את המוצרים המיותרים למדף':missing<0?'אפשר לגשת לקופה':missing===0?'נחפש מלפפון בירקות':'נחפש יוגורט במוצרי החלב')
  }
  if(msg)note(msg)
  if(a==='scan'||a==='coin'&&!msg){
   if(a==='scan')stage.animate([{filter:'brightness(1.13)'},{filter:'none'}],240)
   fly(src,from,$(a==='scan'?'.scanner':a==='add'?'.basket':'[data-zone='+z+']'))
   
  }
 }
 save();beep(a==='scan'?1100:650)
 if(s.phase!==old){
  if(s.phase==='map')voice?.cancel()
  else say((old==='total'?'נכון, שלושה מטבעות! ':'')+lines[s.phase])
 }
 render()
 if(flight){
  const end=$('[data-a='+(a==='add'?'remove':'add')+'][data-n="'+n+'"]')
  if(end){
   fly(flight.src,flight.from,end)
   end.animate([{opacity:0},{opacity:0,offset:.78},{opacity:1}],370)
  }
 }
 if(s.phase==='bye'&&old!=='bye'){
  for(let i=0;i<3;i++)setTimeout(()=>fly('assets/coin.png',{left:innerWidth*.55+i*32,top:innerHeight*.6,width:60,height:60},$('.tag')),i*100)
 }
}
document.onpointerdown=e=>{
 suppress=null
 if(!e.isPrimary||e.button!==0)return
 const b=e.target.closest('button');if(!b||!['add','remove','coin','scan'].includes(b.dataset.a))return
 drag={b,x:e.clientX,y:e.clientY,id:e.pointerId};b.setPointerCapture(e.pointerId)
}
document.onpointermove=e=>{
 if(!drag||drag.id!==e.pointerId)return
 if(!drag.im&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>9){
  let im=drag.im=drag.b.querySelector('img').cloneNode();drag.b.classList.add('moving');im.className='fly';im.style.width=im.style.height='9cqw';document.body.append(im)
 }
 if(drag.im){drag.im.style.left=e.clientX-drag.im.offsetWidth/2+'px';drag.im.style.top=e.clientY-drag.im.offsetHeight/2+'px'}
}
let suppress=null
function cancel(){drag?.b.classList.remove('moving');drag?.im?.remove();drag=null}
document.onpointercancel=cancel
document.onpointerup=e=>{
 if(!drag||drag.id!==e.pointerId)return
 let {b,im}=drag,r=im?.getBoundingClientRect();cancel()
 if(!im)return
 suppress=b
 let dest=document.elementFromPoint(e.clientX,e.clientY),a=b.dataset.a
 if(!dest)return
 const zone=dest.closest('[data-zone]')?.dataset.zone
 if(a==='coin'&&zone||a==='add'&&dest.closest('.basket,[data-a=remove]')||a==='remove'&&dest.closest('.returnArea,.unit,.entrance,[data-a=map]')||a==='scan'&&dest.closest('.scanner'))act(b,zone,r)
}
document.onclick=e=>{
 if(e.detail&&e.target.closest("button")===suppress&&suppress){suppress=null;return}
 const b=e.target.closest('button')
 act(b,b?null:e.target.closest('[data-zone]')?.dataset.zone)
}
document.onvisibilitychange=()=>{cancel();voice?.cancel()}
for(const i of [0,1,3,4,'map','fruit','veg','bread'])new Image().src='assets/'+i+'.png'
render()
