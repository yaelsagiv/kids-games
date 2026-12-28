const $=q=>document.querySelector(q),stage=$('#stage'),bar=$('#bar'),out=$('output'),screenArea=$('main')
const key='shop-game-2-prototype',voice=window.speechSynthesis
let s=start(),muted=false,drag,timer,audio,busy=false
try{s=JSON.parse(localStorage.getItem(key))||s;muted=localStorage.getItem(key+'-mute')==='1'}catch{}
const pic=x=>'<img draggable="false" alt="" src="'+assetPath(x+(x==='coin'?'.png':'.webp'))+'">'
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
const lines={hello:order,map:'בחרו מחלקה',veg:'ירקות',milk:'מוצרי חלב',bread:'לחם וביצים',fruit:'פירות',scan:'העבירו את המוצרים בסורק',total:'כמה עולה הכל ביחד?',get pay(){return 'הלקוח שילם '+s.paid+' מטבעות. שימו 3 מטבעות בקופה.'},quiz:'כמה עודף נשאר?',give:'החזירו את העודף ללקוח',receipt:'לחצו על הקבלה כדי למסור אותה ללקוח',bye:'תודה רבה! להתראות!'}
function changeExplanation(state){
 const number=['אפס','אחד','שניים','שלושה','ארבעה','חמישה','שישה','שבעה','שמונה','תשעה','עשרה']
 const left=state.paid-count(state,'drawer')
 const result=left===0?'אפס. אין עודף.':left===1?'מטבע אחד.':number[left]+' מטבעות.'
 return number[state.paid]+' מטבעות פחות '+number[count(state,'drawer')]+', שָׁוֶה '+result
}
let pendingVoice
let characterSource,voiceTurn=0,welcomed=false
const recordings=new Map()
const characterRates={0:1.21,1:1.21*.94,2:1.21*.99,5:1.21}
function recording(id){
 if(!recordings.has(id)){
  const data=fetch('audio/'+id+'.wav').then(response=>{
   if(!response.ok)throw Error('Missing character recording')
   return response.arrayBuffer()
  })
  recordings.set(id,data)
  data.catch(()=>recordings.delete(id))
 }
 return recordings.get(id)
}
async function characterSpeech(ids,followUp){
 stopVoice()
 if(muted)return
 const turn=voiceTurn
 const ordering=ids.includes(1)&&s.phase==='hello'
 if(ordering)bar.classList.add('ordering')
 try{
  wakeAudio()
  if(!audio)throw Error('Audio unavailable')
  for(const id of ids){
   const data=await recording(id)
   if(turn!==voiceTurn||document.hidden)return
   const buffer=await new Promise((resolve,reject)=>audio.decodeAudioData(data.slice(0),resolve,reject))
   if(turn!==voiceTurn||document.hidden)return
   const source=characterSource=audio.createBufferSource()
   source.buffer=buffer
   source.playbackRate.value=characterRates[id]
   source.connect(audio.destination)
   await new Promise(resolve=>{
    source.onended=resolve
    source.start(0)
   })
   source.disconnect()
   if(turn!==voiceTurn)return
   characterSource=null
  }
 }catch{
  if(turn===voiceTurn&&!followUp)say(ids.includes(5)?lines.bye:order)
 }
 if(turn!==voiceTurn)return
 if(ordering)bar.classList.remove('ordering')
 if(followUp)say(followUp)
}
function requestOrder(){
 const first=!welcomed
 welcomed=true
 characterSpeech(first?[0,1]:[1])
}
function stopVoice(){
 voiceTurn++
 if(characterSource){
  characterSource.stop()
  characterSource=null
 }
 clearTimeout(pendingVoice)
 if(bar.classList)bar.classList.remove('ordering')
 if(voice)voice.cancel()
}
function say(t,queue=false){
 if(!queue)stopVoice()
 if(muted||!voice)return
 const ordering=s.phase==='hello'&&t===order
 if(ordering)bar.classList.add('ordering')
 function finishOrder(){bar.classList.remove('ordering')}
 function speak(attempt){
  const v=voice.getVoices().find(v=>v.localService&&/^(he|iw)/i.test(v.lang))
  if(!v){
   if(attempt<20)pendingVoice=setTimeout(()=>speak(attempt+1),100)
   else if(ordering)finishOrder()
   return
  }
  const u=new SpeechSynthesisUtterance(t)
  u.voice=v
  u.lang='he-IL'
  u.rate=.88
  if(ordering)u.onend=u.onerror=finishOrder
  voice.speak(u)
 }
 speak(0)
}
function speakChange(){
 say(changeExplanation(s)+' '+lines[s.phase])
}
const AudioEngine=window.AudioContext||window.webkitAudioContext
function wakeAudio(){
 if(muted||!AudioEngine)return
 if(!audio)audio=new AudioEngine()
 if(audio.state==='suspended'||audio.state==='interrupted')audio.resume()
}
function beep(freq=610){
 if(muted||!AudioEngine)return
 wakeAudio()
 let osc=audio.createOscillator(),g=audio.createGain();osc.frequency.value=freq
 osc.connect(g);g.connect(audio.destination);g.gain.value=.07;g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.16);osc.start();osc.stop(audio.currentTime+.17)
}
let feedback=''
function banner(){
 out.textContent=feedback||(['scan','total','pay','quiz','give','receipt'].includes(s.phase)?lines[s.phase]:'')
}
function flash(t,ms){
 clearTimeout(timer);feedback=t;banner()
 timer=setTimeout(()=>{feedback='';banner()},ms)
}
function note(t){flash(t,3500);say(t)}

const hintButton=()=>btn('hint','רמז','','tile lamp'+(s.help?' call':''))
function settle(item,from,dragged){
 if(!canMove(item))return
 const dest=gameRect(item)
 const dx=from.left+from.width/2-dest.left-dest.width/2
 const dy=from.top+from.height/2-dest.top-dest.height/2
 const arc=Math.min(stage.clientHeight*.21,Math.hypot(dx,dy)*.31)
 const start=Math.min(from.width,from.height)/Math.min(dest.width,dest.height)
 const at=(x,y,scale,angle)=>'translate('+x+'px,'+y+'px) rotate('+angle+'deg) scale('+scale+')'
 playMotion(item,[
  {transform:at(dx,dy,start,0),easing:'ease-out'},
  {transform:at(dx*.52,dy*.52-arc,1.09,dx>0?-8:8),offset:.42,easing:'ease-in'},
  {transform:'scale(1.05,.93)',offset:.76,easing:'ease-out'},
  {transform:'translateY(-5%) scale(.98,1.02)',offset:.88},
  {transform:'none'}
 ],{duration:dragged?320:530})

}
function shoppingNote(map){
 const items=shoppingProgress(s)
 const complete=ready(s)
 const description=items.map(i=>i.want+' '+i.name+(i.have===i.want?' נאסף':'')).join(', ')
 const cards=items.map(({product,have,want})=>{
  const done=have===want
  const mark=done?'<svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-11" fill="none" stroke="white" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>':''
  return '<span class="requestItem'+(done?' collected':!have&&s.hint?' missing':'')+'">'+
   '<i>'+pic(product)+''+(done?'<em>'+mark+'</em>':'')+'</i><b dir="ltr">'+want+'</b></span>'
 }).join('')
 return btn('order','רשימת קניות, '+description+(complete?', ההזמנה מוכנה':''),cards,
  'shoppingNote'+(complete?' allDone':''),map?loc(36,1,28,13):loc(73,16,26,19))
}
function render(displayBalance=s.wallet){
 let p=s.phase,html='',controls='',bg=scenery[p]
 if(stage.dataset.bg!==bg){
  stage.dataset.bg=bg
  stage.style.backgroundImage='url('+assetPath(bg)+')'
  if(screenArea.style.setProperty){
   const url=new URL(assetPath(bg),document.baseURI)
   screenArea.style.setProperty('--room-art','url("'+url.href+'")')
  }
 }
 const list=goods.map((g,i)=>'<span class="'+(s.hint&&!s.basket.some(id=>kind(id)===i)?'missing':'')+'">'+pic(g)+'1</span>').join('')
 if(p==='hello'){
   html+=box(loc(33,3,36,11),woodTitle('הסופר שלי'),'woodTitle')+box(loc(4,21,26,54),pic('seller'),'alive')+box(loc(69,25,28,51),pic('triceratops'),'alive')+box(loc(38,44,24,34),pic('basket'))
   html+=btn('again','הזמנה',speechShape+'<span class="orderPics">'+list+'</span>','clear greeting',loc(34,16,35,27))
   controls=btn('map','לסופר',pic('basket')+shopText('לסופר'),'ivory orderReady')
 }else if(p==='map'||departments[p]){
   const needed=goods.findIndex((g,i)=>!s.basket.some(id=>kind(id)===i))
   const map=p==='map', fridge=p==='milk'
   if(map){

    Object.keys(departments).forEach((id,i)=>html+=btn(id,lines[id],'','clear entrance'+(s.hint&&departments[id].includes(needed)?' glow':''),loc([9,31,52,72][i],14,20,48)))
   }else{
    html+=departmentSign(p,lines[p])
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

   html+=shoppingNote(map)
   const x=map?36:70,y=map?61:54
   html+=box(loc(x,y,29,39),'','zone basket')
   s.basket.forEach((id,j)=>{
    const i=kind(id),extra=s.hint&&(i>1||s.basket.slice(0,j).some(v=>kind(v)===i))
    html+=btn('remove','להחזיר '+labels[i],pic(types[i]),'clear packed'+(j<3?' front':'')+(extra?' extra':''),loc((map?37.6:72.1)+[1,0,2][j%3]*7.4,(map?76:71.5)-(j>=3?10:0)-(j%3?1.4:0),8,15),id)
   })
   if(s.basket.length)html+=box('','','rim '+(map?'mapRim':'shopRim'))
   controls=hintButton()+(map?'':btn('map','לסופר',pic('basket')+shopText('לסופר'),'ivory'+(s.hint&&needed>=0&&!departments[p].includes(needed)?' glow':'')))+btn('checkout','לקופה','','tile checkout'+(ready(s)?' checkoutReady':''))
 }else if(p==='scan'||p==='total'){
  html+=box(loc(8,31,21,11),equation(s)||'—','display equation')
  html+=box(loc(35,49,31,28),'','zone scanner')
  if(p==='scan')html+=box(loc(67,51,33,19),'','belt')
  goods.forEach((g,i)=>html+=s.scan.includes(i)?box(loc(47+i*7,26,8,13),pic(g)):product(i,'scan',loc(69+i*15,53,14,20)))
  html+=box(loc(8.8,45.6,21.2,32.3),[1,2,3,4,5,6,7,8,9].map(n=>btn('key',n,n,'','',n)).join('')+btn('erase','מחיקה','⌫')+btn('key','0','0','','',0)+btn('ok','אישור','✓','green'),'keys '+(p==='scan'?'locked" inert="':''))

  controls=p==='scan'?'':hintButton()+(s.hint?'<div class="prices">'+s.scan.map(i=>'<div>'+pic(goods[i])+'<div>'+pic('coin').repeat(i+1)+'</div></div>').join('<b>+</b>')+'</div>':'')
 }else if(['pay','quiz','give','receipt'].includes(p)){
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
  if(p==='receipt'){
   html+=box('','','printerSlot')+receipt(s)
   controls=''
  }
 }else{
  html+=receiptStub()
  controls=btn('reset','שחקו שוב',shopText('שחקו שוב'),'ivory')
 }
 html+=box(loc(85,2,14,10),pic('coin')+'<span>'+displayBalance+'</span>','tag')
 banner();stage.innerHTML=html

 renderControls(controls)
}
function renderControls(controls){
 bar.innerHTML=controls+btn('mute',muted?'הפעלת צליל':'השתקת צליל',muted?'<span aria-hidden="true">×</span>':'','tile speaker silence'+(muted?' muted':''))
}
function save(){
 try{localStorage.setItem(key,JSON.stringify(s));localStorage.setItem(key+'-mute',muted?'1':'0')}catch{note('השמירה אינה זמינה')}
}
function fly(src,r,to){
 if(!canMove(to))return
 const b=gameRect(to),im=new Image();im.src=src;im.className='fly'
 Object.assign(im.style,{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px'})
 screenArea.append(im)
 const dx=b.left+b.width/2-r.left-r.width/2,dy=b.top+b.height/2-r.top-r.height/2
 playMotion(im,[{transform:'none'},{transform:'translate('+dx/2+'px,'+(dy/2-48)+'px)'},{transform:'translate('+dx+'px,'+dy+'px) scale(.6)'}],{duration:340}).then(()=>im.remove())

}
let nextScan=null
async function act(b,z,r){
 if(busy){
  if(b&&b.dataset.a==='scan'&&b.style.visibility!=='hidden'&&$('.reading'))nextScan=Number(b.dataset.n)
  if(b&&stage.parentNode.querySelector('.previousRoom')){
   for(const el of [stage,...stage.parentNode.querySelectorAll('.previousRoom')]){
    finishMotion(el)
   }
   setTimeout(()=>{if(b.isConnected&&!busy)act(b,z,r)},0)
  }
  return
 }
 const before=JSON.stringify(s)
 let flight
 let a=b&&b.dataset.a,n=Number(b&&b.dataset.n),old=s.phase
 clearTimeout(timer);feedback='';banner()
 if(!a)return

 if(a==='mute'){muted=!muted;stopVoice();
  if(old==='receipt'){
   if(!muted)say(lines.receipt)
   save()
   renderControls('')
   return
  }
  if(!muted){
   if(old==='give')speakChange()
   else if(old==='hello'||old==='map'||departments[old])requestOrder()
   else if(old==='bye')characterSpeech([5])
   else say(lines[old])
  }
 }
 else if(a==='order'&&ready(s)){say('כל המוצרים בסל. אפשר לגשת לקופה!');return}
 else if(a==='again'||a==='order'){
  if(old!=='hello')flash(order,3500)
  requestOrder()
  return
 }
 else if(a==='wrong'){note('נחפש את המוצרים שברשימה');return}
 else if(a==='extra'){note('לחצו על המוצר המיותר בסל');return}
 else if(a==='reset'){
  const round=(s.round||1)+1
  const {wallet,served}=s
  s=start(round%3===0?3:7)
  Object.assign(s,{round,wallet,served,slots:true})
 }
 else{
  if(a==='coin'&&z==='mat'){s.help=true;render();return}
  if(a==='coin'&&!z)z=old==='pay'?'drawer':'tray'
  const el=a==='coin'?$('[data-a=coin][data-n="'+n+'"] img'):b&&b.querySelector('img')
  const from=r||el&&gameRect(el),src=el&&el.src
  if(a==='add'||a==='remove'){stopVoice();s.hint=false;s.help=false}
  if(a==='add'&&s.basket.length>=6){if(r)settle(b,r,true);flash('הסל מלא',1400);return}
  if(a==='add'||a==='remove')flight={src,from}
  if(a==='scan'){
   if(old!=='scan'||s.scan.includes(n))return
   if(!muted)wakeAudio()
   busy=true
   stopVoice()
   try{await scanItem(b,from,n)}finally{busy=false}
  }
  let msg=change(s,a,n,z)


  if(a==='hint'){
   const missing=goods.findIndex((g,i)=>!s.basket.some(id=>kind(id)===i))
   msg={pay:'העבירו מטבע אחד בכל פעם למגירה',quiz:'ספרו את המטבעות שבאמצע',give:'העבירו את מה שנשאר למגש',total:'ספרו את המטבעות למטה'}[old]||
    (s.basket.length>2||s.basket.length>new Set(s.basket.map(kind)).size||s.basket.some(id=>kind(id)>1)?'נחזיר את המוצרים המיותרים למדף':missing<0?'אפשר לגשת לקופה':missing===0?'נחפש מלפפון בירקות':'נחפש יוגורט במוצרי החלב')
  }
  if(msg&&a==='checkout'){
   flash(msg,4500)
   characterSpeech([2],msg)
  }else if(msg)note(msg)
  if(a==='coin'&&!msg)fly(src,from,$('[data-zone='+z+']'))
 }
 const travelling=scenery[old]!==scenery[s.phase]
 let motion
 if(travelling){
  busy=true
  cancel()
  try{await prepareRoom(s.phase)}
  catch{
   s=JSON.parse(before)
   busy=false
   note('לא הצלחנו לפתוח את התמונה. נסו שוב')
   return
  }

  if(old==='receipt'&&b.dataset.a==='deliver')await handOver(b)
  motion=camera(stage,old,s.phase)
  warmRooms(s.phase)
 }
 save();if(!flight&&a!=='scan'&&s.phase!=='receipt'&&old!=='receipt')beep(650)
 if(s.phase!==old){
  if(s.phase==='map'){
   if(old==='hello'&&!welcomed)requestOrder()
   else if(old!=='hello')stopVoice()
  }
  else if(s.phase==='hello'){
   welcomed=false
   requestOrder()
  }
  else if(s.phase==='bye')characterSpeech([5])
  else if(old==='quiz')speakChange()
  else if(old==='give'&&s.phase==='receipt')say(lines.receipt,true)
  else say((old==='total'?'נכון, שלושה מטבעות! ':'')+lines[s.phase])
 }
 const animateCredit=old==='receipt'&&s.phase==='bye'&&canMove(stage)
 render(animateCredit?s.wallet-3:s.wallet)
 if(s.phase==='receipt'&&old!==s.phase)printReceipt()
 if(old==='scan'&&nextScan!==null){
  const next=$('[data-a=scan][data-n="'+nextScan+'"]')
  nextScan=null
  if(next)return act(next)
 }
 if(old==='scan'&&s.phase==='total')$('.keys').classList.add('yourTurn')
 if(old==='total'&&s.phase==='pay'&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const drawer=document.createElement('div')
  drawer.className='openingDrawer'
  stage.append(drawer)
  drawer.addEventListener('animationend',()=>drawer.remove(),{once:true})
  setTimeout(()=>drawer.remove(),1350)
 }
 if(travelling){
  await motion
  busy=false
  if(animateCredit)await creditShop(s.wallet)
  return
 }
 if(flight){
  const end=$('[data-a='+(a==='add'?'remove':'add')+'][data-n="'+n+'"]')
  settle(end,flight.from,!!r)
  if(!muted){
   wakeAudio()
   const delay=end&&!matchMedia('(prefers-reduced-motion: reduce)').matches?(r?243:403):0
   setTimeout(()=>{if(!document.hidden&&s.phase===old)beep(a==='add'?445:330)},delay)
  }
 }

}
function zoneAt(element){
 const zone=element.closest('[data-zone]')
 return zone&&zone.dataset.zone
}
document.onpointerdown=e=>{
 suppress=null
 if(busy||!e.isPrimary||e.button!==0)return
 const b=e.target.closest('button');
 if(!b||!['add','remove','coin','scan'].includes(b.dataset.a))return
 drag={b,x:e.clientX,y:e.clientY,id:e.pointerId};if(b.setPointerCapture)b.setPointerCapture(e.pointerId)
}
document.onpointermove=e=>{
 if(!drag||drag.id!==e.pointerId)return

 if(!drag.im&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>9){
  let im=drag.im=drag.b.querySelector('img').cloneNode();drag.b.classList.add('moving');im.className='fly';im.style.width=im.style.height=stage.clientWidth*.095+'px';screenArea.append(im)
 }
 if(!drag.im)return
 const point=gamePoint(e.clientX,e.clientY)
 const r={left:point.x-drag.im.offsetWidth/2,top:point.y-drag.im.offsetHeight/2,width:drag.im.offsetWidth,height:drag.im.offsetHeight}
 if(drag.b.dataset.a==='scan'){
  const rect=$('.scanner').getBoundingClientRect()
  if(e.clientX>=rect.left&&e.clientX<=rect.right&&e.clientY>=rect.top&&e.clientY<=rect.bottom){
   const b=drag.b
   cancel();suppress=b;act(b,null,r);return
  }
 }
 drag.im.style.left=r.left+'px'
 drag.im.style.top=r.top+'px'
}
let suppress=null
function cancel(){if(!drag)return;drag.b.classList.remove('moving');if(drag.im)drag.im.remove();drag=null}
document.onpointercancel=cancel
document.onpointerup=e=>{
 if(!drag||drag.id!==e.pointerId)return

 let {b,im}=drag,r=im&&gameRect(im);cancel()
 if(!im)return
 suppress=b
 let dest=document.elementFromPoint(e.clientX,e.clientY),a=b.dataset.a
 if(!dest){settle(b,r,true);return}
 const zone=zoneAt(dest)
 if(a==='coin'&&zone||a==='add'&&dest.closest('.basket,[data-a=remove]')||a==='remove'&&dest.closest('.returnArea,.unit,.entrance,[data-a=map]')||a==='scan'&&dest.closest('.scanner'))act(b,zone,r)
 else if(a==='add'||a==='remove'||a==='scan')settle(b,r,true)
}
// iOS 12 exposes touch events but no pointer events.
if(typeof document.addEventListener==='function'&&!window.PointerEvent){
 const touchPoint=touch=>({
  target:touch.target,clientX:touch.clientX,clientY:touch.clientY,
  pointerId:touch.identifier,isPrimary:true,button:0
 })
 document.addEventListener('touchstart',event=>{
  if(event.touches.length!==1)return
  wakeAudio()
  document.onpointerdown(touchPoint(event.changedTouches[0]))
 },{passive:true})
 document.addEventListener('touchmove',event=>{
  if(!drag)return
  event.preventDefault()
  document.onpointermove(touchPoint(event.changedTouches[0]))
 },{passive:false})
 document.addEventListener('touchend',event=>{
  if(!drag)return
  if(drag.im)event.preventDefault()
  document.onpointerup(touchPoint(event.changedTouches[0]))
 },{passive:false})
 document.addEventListener('touchcancel',cancel)
}
document.onclick=e=>{
 wakeAudio()
 if(e.detail&&e.target.closest("button")===suppress&&suppress){suppress=null;return}
 const b=e.target.closest('button')
 act(b,b?null:zoneAt(e.target))
}
document.onvisibilitychange=()=>{nextScan=null;cancel();stopVoice()}
let rotated=false
function fitScreen(){
 const viewportWidth=window.innerWidth,viewportHeight=window.innerHeight
 if(!viewportWidth||!viewportHeight)return
 const width=Math.max(viewportWidth,viewportHeight)
 const height=Math.min(viewportWidth,viewportHeight)
 rotated=viewportHeight>viewportWidth
 const unit=Math.min(width/100,height/56.25)
 const toolbar=Math.min(12.5*unit,Math.max(10*unit,height-62.5*unit))
 const sceneHeight=Math.min(height-toolbar,unit*62.5)
 const top=(height-toolbar-sceneHeight)/2
 document.documentElement.style.fontSize=unit+'px'
 screenArea.style.width=width+'px'
 screenArea.style.height=height+'px'
 screenArea.style.setProperty('--bar-height',toolbar+'px')
 screenArea.style.setProperty('--scene-height',sceneHeight+'px')
 screenArea.style.setProperty('--scene-top',top+'px')
 screenArea.classList.toggle('portrait',rotated)
 screenArea.classList.toggle('extended',width>100*unit+1||top>1)
 cancel()
}
// Transform pointer and element coordinates back to the game's landscape axes.
function gamePoint(x,y){
 const bounds=screenArea.getBoundingClientRect()
 return rotated?{x:y-bounds.top,y:bounds.right-x}:{x:x-bounds.left,y:y-bounds.top}
}
function gameRect(element){
 const r=element.getBoundingClientRect()
 const p=gamePoint(rotated?r.right:r.left,r.top)
 return {left:p.x,top:p.y,width:rotated?r.height:r.width,height:rotated?r.width:r.height}
}
// Browsers require a user gesture before entering full screen.
function enterFullscreen(){
 const root=document.documentElement
 const orientation=window.screen&&window.screen.orientation
 const lock=()=>{
  if(orientation&&orientation.lock)orientation.lock('landscape').catch(()=>{})
 }
 if(window.navigator.standalone||matchMedia('(display-mode: standalone)').matches){
  lock()
  return
 }
 const request=root.requestFullscreen||root.webkitRequestFullscreen
 if(!request||document.fullscreenElement||document.webkitFullscreenElement)return
 try{
  const result=request.call(root)
  if(result&&result.then)result.then(lock).catch(()=>{})
 }catch{}
}
if(legacyLayout)document.documentElement.classList.add('legacy')
if(typeof window.addEventListener==='function'){
 fitScreen()
 window.addEventListener('resize',fitScreen)
 document.addEventListener('click',enterFullscreen,{once:true})
 window.addEventListener('orientationchange',()=>requestAnimationFrame(fitScreen))
 const prevent=event=>{if(event.cancelable)event.preventDefault()}
 for(const name of ['gesturestart','gesturechange','gestureend','touchmove','dblclick','wheel']){
  document.addEventListener(name,prevent,{passive:false})
 }
 document.addEventListener('touchstart',event=>{
  if(event.touches.length>1){cancel();prevent(event)}
 },{passive:false})
 document.addEventListener('keydown',event=>{
  if((event.ctrlKey||event.metaKey)&&['+','=','-','0'].includes(event.key))prevent(event)
 })
}
async function openShop(){
 busy=true
 try{
  await prepareRoom(s.phase)
  render()
  warmRooms(s.phase)
  if(typeof fetch==='function'&&AudioEngine){
   for(const id of [0,1,2,5])recording(id)
  }
 }catch{
  bar.innerHTML=btn('retry','נסו שוב',shopText('נסו שוב'))
  bar.firstChild.onclick=e=>{e.stopPropagation();openShop()}
 }
 busy=false
}
openShop()

