// Check on launch and when a suspended home-screen app becomes visible again.
const runningVersion=typeof document!=='undefined'&&document.currentScript
 ?(new URL(document.currentScript.src).searchParams.get('v')||'').match(/^play[0-9]+$/)?.[0]:''
let readyVersion=''
function applyUpdate(newRound=false){
 if(supplyDemo||milkDemo||!readyVersion||readyVersion===runningVersion||document.hidden||(!newRound&&busy)||!['opening','hello'].includes(s.phase)||welcomed)return
 // Only reload a fresh greeting. A saved transaction continues on its current build.
 const target=readyVersion
 readyVersion=''
 if(new URL(location.href).searchParams.get('updated')===target)return
 location.replace('./?updated='+encodeURIComponent(target))
 return true
}
function checkForUpdates(){
 if(typeof navigator==='undefined'||!navigator.serviceWorker)return
 const workers=navigator.serviceWorker
 const script='./sw.js'+(legacyLayout?'?legacy=1':'')
 function askVersion(){
  if(workers.controller)workers.controller.postMessage('shop-version')
 }
 workers.addEventListener('controllerchange',askVersion)
 workers.addEventListener('message',event=>{
  if(event.source!==workers.controller||!event.data||!event.data.shopVersion)return
  readyVersion=event.data.shopVersion
  applyUpdate()
 })
 function check(){
  if(document.hidden)return
  askVersion()
  workers.register(script,{updateViaCache:'none'}).then(registration=>{
   if(!registration.installing)return registration.update()
  }).catch(error=>console.warn('Offline update unavailable',error))
 }
 document.addEventListener('visibilitychange',check)
 window.addEventListener('pageshow',event=>{if(event.persisted)check()})
 check()
}
const $=q=>document.querySelector(q),stage=$('#stage'),bar=$('#bar'),out=$('output')
const demo=typeof location!=='undefined'&&new URL(location.href).searchParams.get('demo')
const milkDemo=demo==='milk',supplyDemo=demo==='supply'
const key=supplyDemo?'shop-supply-demo':milkDemo?'shop-stock-milk-demo':'shop-game-2-prototype',voice=window.speechSynthesis
let s=newDay(),muted=false,drag,timer,audio,busy=false
if(supplyDemo){
 s=start()
 s.phase='summary'
 s.wallet=76
 s.served=3
 s.daySales=[3,6,7]
 s.stock[5]=1
 s.stock[2]=8
 s.stock[8]=9
}
if(milkDemo){
 s.phase='delivery'
 s.shipment=makeShipment(5,10,1)
 s.stock[5]=1
}
try{s=JSON.parse(localStorage.getItem(key))||s;muted=localStorage.getItem(key+'-mute')==='1'}catch(error){}
const pic=x=>'<img draggable="false" alt="" src="'+assetPath(x+(x==='coin'?'.png':'.webp'))+'">'
const loc=(x,y,w,h)=>'style="left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%"'
const btn=(a,label,content,cls='',pos='',n=-1)=>'<button aria-label="'+label+'" data-a="'+a+'" data-n="'+n+'" class="'+cls+'" '+pos+'>'+content+'</button>'
const box=(pos,c,cls='')=>'<div '+pos+' class="'+cls+'">'+c+'</div>'
s=restore(s)
const orderWords=[
 ['מלפפון אחד','שני מלפפונים','שלושה מלפפונים'],
 ['יוגורט אחד','שני יוגורטים','שלושה יוגורטים'],
 ['תפוח אחד','שני תפוחים','שלושה תפוחים'],
 ['בננה אחת','שתי בננות','שלוש בננות'],
 ['עגבנייה אחת','שתי עגבניות','שלוש עגבניות'],
 ['קרטון חלב אחד','שני קרטוני חלב','שלושה קרטוני חלב'],
 ['גבינה אחת','שתי גבינות','שלוש גבינות'],
 ['כיכר לחם אחת','שתי כיכרות לחם','שלוש כיכרות לחם'],
 ['ביצה אחת','שתי ביצים','שלוש ביצים']
]
const number=['אפס','אחד','שניים','שלושה','ארבעה','חמישה','שישה','שבעה','שמונה','תשעה','עשרה']
const coinWords=n=>n===1?'מטבע אחד':n===2?'שני מטבעות':number[n]+' מטבעות'
function orderText(){
 const list=requestItems().map(item=>orderWords[item.id][item.want-1])
 return 'אפשר בבקשה '+(list.length===1?list[0]:list.slice(0,-1).join(', ')+' ו'+list[list.length-1])+'?'
}
const lines={get hello(){return orderText()},map:'בחרו מחלקה',veg:'ירקות',milk:'מוצרי חלב',bread:'לחם וביצים',fruit:'פירות',scan:'העבירו את המוצרים בסורק',total:'כמה עולה הכל ביחד?',get pay(){return 'הלקוח שילם '+s.paid+' מטבעות. שימו '+totalOf(s)+' מטבעות בקופה.'},quiz:'כמה עודף נשאר?',give:'החזירו את העודף ללקוח',receipt:'לחצו על הקבלה כדי למסור אותה ללקוח',bye:'תודה רבה! להתראות!'}
function changeExplanation(state){
 const left=state.paid-count(state,'drawer')
 const result=left===0?'אפס. אין עודף.':coinWords(left)+'.'
 return coinWords(state.paid)+' פחות '+number[count(state,'drawer')]+', שָׁוֶה '+result
}
let pendingVoice
let speechSource,voiceTurn=0,welcomed=false
const recordings=new Map()
const characterRates={0:1.21,1:1.21*.94,2:1.21*.99,5:1.21}
function recording(name){
 if(!recordings.has(name)){
  const data=fetch('audio/'+name).then(response=>{
   if(!response.ok)throw Error('Missing voice recording')
   return name.endsWith('.json')?response.json():response.arrayBuffer()
  })
  recordings.set(name,data)
  data.catch(()=>recordings.delete(name))
 }
 return recordings.get(name)
}
// Each order is a complete MP3 sentence. Decode only the requested byte range.
async function characterClip(id){
 if(typeof id==='number')return (await recording(id+'.wav')).slice(0)
 const [index,pack]=await Promise.all([recording('orders-index.json'),recording('orders.bin')])
 const [start,end]=index[id]
 return pack.slice(start,end)
}
async function playVoiceClip(data,rate,turn){
 const buffer=await new Promise((resolve,reject)=>audio.decodeAudioData(data,resolve,reject))
 if(turn!==voiceTurn||document.hidden)return
 const source=speechSource=audio.createBufferSource()
 source.buffer=buffer
 source.playbackRate.value=rate
 source.connect(audio.destination)
 try{
  await new Promise(resolve=>{
   source.onended=resolve
   source.start(0)
  })
 }finally{
  source.disconnect()
  if(speechSource===source)speechSource=null
 }
}
async function characterSpeech(ids,followUp){
 stopVoice()
 if(muted)return
 const turn=voiceTurn
 const ordering=s.phase==='hello'&&(ids.includes(1)||typeof ids[ids.length-1]==='string')
 if(ordering)bar.classList.add('ordering')
 try{
  wakeAudio()
  if(!audio)throw Error('Audio unavailable')
  for(const id of ids){
   const data=await characterClip(id)
   if(turn!==voiceTurn||document.hidden)return
   const rate=typeof id==='string'?characterRates[1]:characterRates[id]
   await playVoiceClip(data,rate,turn)
   if(turn!==voiceTurn)return
  }
 }catch(error){
  if(turn===voiceTurn&&!followUp)say(ids.includes(5)?lines.bye:orderText(),false,true)
 }
 if(turn!==voiceTurn)return
 if(ordering)bar.classList.remove('ordering')
 if(followUp)say(followUp)
}
function requestOrder(){
 const first=!welcomed
 welcomed=true
 const requested=s.requested||s.order
 const id=recordedOrder({order:requested})?1:requested.slice().sort().join('')
 // Start downloading the requested sentence while the greeting plays.
 if(!muted&&AudioEngine&&typeof id==='string'){
  recording('orders-index.json')
  recording('orders.bin')
 }
 characterSpeech(first?[0,id]:[id],shortageMessage())
}
function stopVoice(){
 voiceTurn++
 guideQueue=null
 if(speechSource){
  speechSource.stop()
  speechSource=null
 }
 clearTimeout(pendingVoice)
 if(bar.classList)bar.classList.remove('ordering')
 if(voice)voice.cancel()
}
function say(t,queue=false,customer=false){
 if(!queue)stopVoice()
 if(muted)return
 if(customer)return speakOnDevice(t,true)
 return speakGuide(t,queue)
}
function speakOnDevice(t,customer){
 if(!voice)return
 const ordering=s.phase==='hello'&&t===orderText()
 if(ordering)bar.classList.add('ordering')
 function finishOrder(){bar.classList.remove('ordering')}
 function speak(attempt){
  const voices=voice.getVoices()
  const preferred=!customer&&guideProfile.preferredVoice
  const v=voices.find(v=>preferred&&v.name===preferred)||voices.find(v=>v.localService&&/^(he|iw)/i.test(v.lang))||voices.find(v=>/^(he|iw)/i.test(v.lang))
  if(!v&&attempt<20){
   pendingVoice=setTimeout(()=>speak(attempt+1),100)
   return
  }
  const u=new SpeechSynthesisUtterance(t)
  if(v)u.voice=v
  u.lang=customer?'he-IL':guideProfile.language
  u.rate=customer?1.05:guideProfile.rate
  if(customer)u.pitch=1.35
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
 try{
  if(!audio)audio=new AudioEngine()
  if(audio.state==='suspended'||audio.state==='interrupted')audio.resume()
 }catch(error){audio=null}
}
function beep(freq=610){
 if(muted||!AudioEngine)return
 wakeAudio()
 if(!audio)return
 let osc=audio.createOscillator(),g=audio.createGain();osc.frequency.value=freq
 osc.connect(g);g.connect(audio.destination);g.gain.value=.07;g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.16);osc.start();osc.stop(audio.currentTime+.17)
}
let feedback=''
function banner(){
 out.textContent=feedback||(s.phase==='hello'?shortageMessage():'')||(['scan','total','pay','quiz','give','receipt'].includes(s.phase)?lines[s.phase]:'')
}
function flash(t,ms){
 clearTimeout(timer);feedback=t;banner()
 timer=setTimeout(()=>{feedback='';banner()},ms)
}
function note(t){flash(t,3500);say(t)}

const hintButton=()=>btn('hint','רמז','','tile lamp'+(s.help?' call':''))
function settle(item,from,dragged){
 if(!canMove(item)||!from)return
 const dest=item.getBoundingClientRect()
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
  'shoppingNote'+(items.length===3?' many':'')+(complete?' allDone':''),map?loc(36,1,28,13):loc(73,16,26,19))
}
// Centers follow the three sloping compartments, relative to the drawer zone.
function drawerSlot(index,total){
 const column=index%3
 const row=Math.floor(index/3)
 const rows=Math.ceil(total/3)
 const offset=(row-(rows-1)/2)*(rows===3?19.5:28)
 const left=17.5+28*column+offset*.18
 const top=44-5*column+offset
 return 'style="left:'+left+'%;top:'+top+'%"'
}
const stockNames=['מלפפונים','גביעי יוגורט','תפוחים','בננות','עגבניות','קרטוני חלב','גבינות','כיכרות לחם','ביצים']
function stockPrompt(){
 const {id,capacity,answered,remaining}=s.shipment
 if(!answered)return 'כמה '+stockNames[id]+' צריך להוסיף כדי שיהיו '+capacity+'?'
 if(!remaining.length)return 'המדף מלא!'
 return 'העבירו את המוצרים למדף'
}
function stockSpeech(){
 const {id,capacity,answered,remaining}=s.shipment
 const target=capacity===5?'חמישה':'עשרה'
 if(!answered)return 'כמה '+stockNames[id]+' צריך להוסיף כדי שיהיו '+target+' על המדף?'
 if(!remaining.length)return 'המדף מלא!'
 return 'העבירו את המוצרים למדף'
}
function deliveryMarkup(){
 const {id,capacity,quantity,answered,remaining,slots}=s.shipment
 const product=types[id]
 const name=labels[id]
 const centers=[68.75,74.55,80.3,86.3,92.35]
 const twoRows=capacity===limit
 const shelf=slots.map((occupied,index)=>{
  const upper=twoRows&&index<shelfSize
  const pos=loc(centers[index%shelfSize]-2.95,upper?16.5:28.25,5.9,upper?11.25:12.5)
  const hint=!occupied&&s.hint?' counted':''
  return '<div '+pos+' data-zone="'+(occupied?'occupied':'shelf')+'" data-slot="'+index+
   '" class="stockSlot'+(occupied?' stocked':' emptySlot')+hint+'">'+(occupied?pic(product):'')+'</div>'
 }).join('')
 // Show at most three items at once so each one has its own touch area.
 const batch=answered?remaining.slice(0,3):[]
 const crate=batch.map((unit,index)=>{
  const x=41.5+(index-(batch.length-1)/2)*4.85
  const y=59.5+(x-36)*.34
  return btn('stock','להעביר '+name+' למדף, '+(unit+1),pic(product),'clear cargo',loc(x-2.775,y,5.55,11.6),unit)
 }).join('')
 const equation=(capacity-quantity)+' + '+(answered?quantity:'?')+' = '+capacity
 const arrow=batch.length?'<div class="stockArrow" aria-hidden="true"></div>':''
 const upperShelf=twoRows?box('','','extraShelf'):''
 return box(loc(63,15,34,30),'','zone deliveryShelf')+upperShelf+shelf+crate+box('','','crateEdge')+arrow+
  box(loc(62,45,36,8),pic(product)+'<b dir="ltr">'+equation+'</b>','stockEquation')+
  box(loc(12,2,69,7),stockPrompt(),'stockMessage')
}
function deliveryControls(){
 const cargo=s.shipment
 const done=!cargo.remaining.length
 const back=done?'לפתיחה':'חזרה'
 const leave=btn('back',back,shopText(back),'ivory'+(done?' orderReady':''))
 if(cargo.answered)return leave
 return hintButton()+stockChoices(cargo).map(n=>btn('stockAnswer',n,n,'choice','',n)).join('')+leave
}
function dayOpening(){
 const sign='<span class="signRope"></span><span class="signFace closed">'+shopText('סגור')+'</span>'+
  '<span class="signFace opened">'+shopText('פתוח')+'</span>'
 const doors=box('','','doorLeaf doorLeft')+box('','','doorLeaf doorRight')
 return doors+btn('open','פתיחת הסופר',sign,'clear daySign',loc(42.8,42.6,21.3,18.5))
}
function restockBoard(){
 const items=missingItems(s)
 const cards=items.map(({id,have,missing})=>{
  const amount=s.restock[id]
  const control=(action,symbol,title,disabled)=>btn(action,title+' '+labels[id],symbol,'stockStep','',id)
   .replace('<button ',disabled?'<button disabled ':'<button ')
  const full=amount===missing
  const meter=Array.from({length:limit},(_,slot)=>{
   const kind=slot<have?'inStock':slot<have+amount?'incoming':'vacant'
   return '<i class="'+kind+'"></i>'
  }).join('')
  return '<div class="supplyCard'+(full?' supplied':'')+'" data-item="'+id+'">'+
   '<div class="supplyProduct">'+pic(types[id])+'<b dir="ltr">'+have+' + '+amount+' = '+(have+amount)+'</b></div>'+
   '<div class="supplyMeter" aria-hidden="true">'+meter+'</div>'+
   '<div class="supplyCount">'+control('less','−','להזמין פחות',amount===0)+
   '<b>'+amount+'</b>'+control('more','+','להזמין עוד',full)+'</div></div>'
 }).join('')
 const heading='הזמנה למחר'
 const message=items.length?'כמה להזמין מכל מוצר? מדף מלא מכיל 10.':'כל המדפים מלאים!'
 return box(loc(8,14,84,82),'<div class="supplyTitle">'+shopText(heading)+'</div>'+
  '<div class="supplyGuide">'+message+'</div><div class="supplyGrid">'+cards+'</div>','supplyBoard')
}
function summarySpeech(){
 const amount=n=>n<=10?coinWords(n):n+' מטבעות'
 return 'היום הרווחתם '+amount(dayIncome(s))+'. '+(s.dayMissed?'אילו היו עוד מוצרים, יכולתם להרוויח עוד '+amount(s.dayMissed)+'.':'היה מספיק מלאי לכל הלקוחות.')
}
function shortageMessage(){
 if(!s.unavailable.length)return ''
 if(!s.order.length)return 'המוצרים שביקש הלקוח אזלו. נעבור ללקוח הבא.'
 const missing=Array.from(new Set(s.unavailable)).map(id=>orderWords[id][s.unavailable.filter(x=>x===id).length-1])
 return 'חסר במלאי: '+missing.join(', ')+'. הלקוח יקנה את מה שיש.'
}
function requestItems(){
 return shoppingProgress({order:s.requested||s.order,basket:[]})
}
function daySummary(){
 const amounts=s.daySales.map((sale,index)=>box(loc([29,50.7,73.1][index]-6,63.5,12,10.7),
  pic('coin')+'<b>'+sale+'</b>','saleAmount')).join('')
 const equation=s.daySales.join(' + ')+' = '+dayIncome(s)
 const result=box(loc(25.7,77.1,48.6,10.5),equation,'dayIncome')
 const extra=box(loc(26.2,87.4,47.6,8.8),'היה אפשר להרוויח עוד '+pic('coin')+'<b>'+s.dayMissed+'</b>','missedIncome')
 return amounts+result+extra
}
function ringBell(){
 if(muted||!AudioEngine)return
 wakeAudio()
 if(!audio)return
 const now=audio.currentTime
 for(const [frequency,delay,level] of [[880,0,.07],[1320,0,.026],[659,.14,.054],[1318,.14,.015]]){
  const tone=audio.createOscillator(),gain=audio.createGain()
  const start=now+delay
  tone.frequency.value=frequency
  gain.gain.setValueAtTime(level,start)
  gain.gain.exponentialRampToValueAtTime(.001,start+.55)
  tone.connect(gain)
  gain.connect(audio.destination)
  tone.start(start)
  tone.stop(start+.56)
 }
}
async function openDoors(view){
 const sign=$('.daySign')
 sign.classList.add('flipped')
 ringBell()
 if(!canMove(sign))return
 const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms))
 const portal=document.createElement('div')
 const interior=document.createElement('div')
 portal.className='entryPortal'
 interior.className='entryInterior'
 interior.style.backgroundImage='url("'+view.pictures.get(assetPath(view.bg)).src+'")'
 portal.setAttribute('aria-hidden','true')
 portal.appendChild(interior)
 // The arriving room is the very same prepared scene that becomes interactive.
 interior.appendChild(view.panel)
 await wait(500)
 stage.prepend(portal)
 stage.classList.add('doorsOpening')
 await wait(800)
 stage.classList.add('enteringShop')
 try{
  await new Promise(resolve=>{
   const finish=()=>{
    clearTimeout(timeout)
    portal.removeEventListener('animationend',onEnd)
    resolve()
   }
   const onEnd=event=>{if(event.target===portal&&event.animationName==='enterShop')finish()}
   const timeout=setTimeout(finish,1450)
   portal.addEventListener('animationend',onEnd)
  })
 }finally{
  while(interior.firstChild)view.panel.appendChild(interior.firstChild)
  portal.remove()
  stage.classList.remove('doorsOpening','enteringShop')
 }
}
function sceneMarkup(displayBalance=s.wallet){
 let p=s.phase,html='',controls='',bg=scenery[p]
 const items=shoppingProgress(s)
 const list=(p==='hello'?requestItems():items).map(item=>'<span>'+pic(item.product)+item.want+'</span>').join('')
 if(p==='opening'){
   html+=dayOpening()
   if(s.shipment)controls=btn('shipment','משלוח',pic('truck')+shopText('משלוח'),'ivory shipmentButton')
 }else if(p==='delivery'){
   html+=deliveryMarkup()
   controls=deliveryControls()
 }else if(p==='summary'){
   html+=daySummary()
   controls=btn('plan','הזמנה למחר',pic('truck')+shopText('הזמנה למחר'),'ivory shipmentButton orderReady')
 }else if(p==='supplies'){
   html+=restockBoard()
   controls=btn('reviewDay','חזרה',shopText('חזרה'),'ivory')+
    btn('newDay','יום חדש',shopText('יום חדש'),'ivory orderReady')
 }else if(p==='hello'){
   if(runningVersion)html+='<small class="shopVersion" dir="ltr">'+runningVersion+'</small>'
   html+=box(loc(33,3,36,11),woodTitle('הסופר שלי'),'woodTitle')+box(loc(4,21,26,54),pic('seller'),'alive')+box(loc(69,25,28,51),pic('triceratops'),'alive')+box(loc(38,44,24,34),pic('basket'))
   html+=btn('again','הזמנה',speechShape+'<span class="orderPics">'+list+'</span>','clear greeting'+(items.length===3?' many':''),loc(34,16,35,27))
   if(s.unavailable.length){
    const items=shoppingProgress(s)
    const available=items.map(item=>'<span>'+pic(item.product)+item.want+'</span>').join('')
    html+=box(loc(34,78,34,15),available||'אזל מהמלאי','availableOrder')
   }
   const next=s.daySales.length===customersPerDay-1?'סיכום היום':'לקוח נוסף'
   controls=s.order.length?btn('map','לסופר',pic('basket')+shopText('לסופר'),'ivory orderReady'):
    btn('noSale',next,shopText(next),'ivory orderReady')
 }else if(p==='map'||departments[p]){
   const missing=items.find(item=>item.have<item.want)
   const needed=missing?missing.id:-1
   const map=p==='map', fridge=p==='milk'
   if(map){

    Object.keys(departments).forEach((id,i)=>html+=btn(id,lines[id],'','clear entrance'+(s.hint&&departments[id].includes(needed)?' glow':''),loc([9,31,52,72][i],14,20,48)))
   }else{
    html+=departmentSign(p,lines[p])
    departments[p].forEach((type,row)=>{
     const x=fridge?43:32.5,w=fridge?5.25:7.1,h=fridge?9.3:11.4
     const y=fridge?30+row*20:31+row*30
     html+=box(loc(x-2,y-2,w*5+4,h*2+4),'','returnArea')
     for(let slot=0;slot<s.stock[type];slot++){
      const id=slot*10+type
      if(!s.basket.includes(id))html+=btn('add',labels[type]+' '+(slot+1),pic(types[type]),'clear unit'+(s.hint&&needed===type?' glow':''),loc(x+slot%5*w,y+Math.floor(slot/5)*h,w,h),id)
     }
    })
   }

   html+=shoppingNote(map)
   const x=map?36:70,y=map?61:54
   html+=box(loc(x,y,29,39),'','zone basket')
   s.basket.forEach((id,j)=>{
    const i=kind(id),extra=s.hint&&extraItem(s,j)
    html+=btn('remove','להחזיר '+labels[i],pic(types[i]),'clear packed'+(j<3?' front':'')+(extra?' extra':''),loc((map?37.6:72.1)+[1,0,2][j%3]*7.4,(map?76:71.5)-(j>=3?10:0)-(j%3?1.4:0),8,15),id)
   })
   if(s.basket.length)html+=box('','','rim '+(map?'mapRim':'shopRim'))
   controls=hintButton()+(map?'':btn('map','לסופר',pic('basket')+shopText('לסופר'),'ivory'+(s.hint&&needed>=0&&!departments[p].includes(needed)?' glow':'')))+btn('checkout','לקופה','','tile checkout'+(ready(s)?' checkoutReady':''))
 }else if(p==='scan'||p==='total'){
  html+=box(loc(8,31,21,11),equation(s)||'—','display equation'+(s.order.length===3?' long':''))
  html+=box(loc(35,49,31,28),'','zone scanner')
  if(p==='scan')html+=box(loc(67,51,33,19),'','belt')
  s.order.forEach((id,i)=>{
   const position=s.order.length===3
    ?loc(71.5+i*9.4,52.5,9.4,16.8)
    :loc(72.2+i*13.8,52.5,12.8,16.8)
   const name=labels[id]+(s.order.indexOf(id)===s.order.lastIndexOf(id)?'':' '+(i+1))
   html+=s.scan.includes(i)?box(scanSlot(s,i),pic(types[id])):btn('scan',name,pic(types[id]),'clear',position,i)
  })
  html+=box(loc(8.8,45.6,21.2,32.3),[1,2,3,4,5,6,7,8,9].map(n=>btn('key',n,n,'','',n)).join('')+btn('erase','מחיקה','⌫')+btn('key','0','0','','',0)+btn('ok','אישור','✓','green'),'keys '+(p==='scan'?'locked" inert="':''))

  controls=p==='scan'?'':hintButton()+(s.hint?'<div class="prices">'+s.scan.map(i=>'<div>'+pic(types[s.order[i]])+'<div>'+pic('coin').repeat(priceOf(s,i))+'</div></div>').join('<b>+</b>')+'</div>':'')
 }else if(['pay','quiz','give','receipt'].includes(p)){
  html+=customerBasket(s)
  const goal=p==='pay'?'drawer':p==='give'?'tray':'mat'
  html+=box(loc(9,47,20,16),p==='pay'?count(s,'drawer')+' / '+totalOf(s):s.paid+' − '+totalOf(s)+' = '+(p==='quiz'?'?':s.paid-totalOf(s)),'display')

  for(const [z,pos] of [['drawer',loc(7,67,29,23)],['mat',loc(36,57,28,34)],['tray',loc(69,62,26,24)]]){
   const amount=count(s,z)
   let coins='',index=0
   s.coins.forEach((v,i)=>{
    if(v!==z)return
    coins+=z==='mat'&&p!=='quiz'?btn('coin','מטבע '+(i+1),pic('coin'),'clear','',i):
     '<span data-coin="'+i+'" '+(z==='drawer'?drawerSlot(index++,amount):'')+'>'+pic('coin')+'</span>'
   })
   html+='<div '+pos+' data-zone="'+z+'" class="zone '+(z==='drawer'?'rows-'+Math.ceil(amount/3)+' ':amount>8?'crowded ':'')+(z===goal&&s.hint?'glow':'')+'">'+coins+'</div>'
  }
  controls=hintButton()+(p==='quiz'?choices(s).map(n=>btn('choose',n,n,'choice','',n)).join(''):'')
  if(p==='receipt'){
   html+=box('','','printerSlot')+receipt(s)
   controls=''
  }
 }else{
  if(s.order.length)html+=customerBasket(s)+receiptStub()
  const next=s.daySales.length===customersPerDay?'סיכום היום':'לקוח נוסף'
  controls=btn('reset',next,shopText(next),'ivory orderReady')
 }
 html+=box(p==='summary'?loc(81,3,16,11):loc(85,2,14,10),pic('coin')+'<span>'+displayBalance+'</span>','tag')
 return {html,controls,bg}
}
function controlMarkup(controls){
 return controls+btn('mute',muted?'הפעלת צליל':'השתקת צליל',muted?'<span aria-hidden="true">×</span>':'','tile speaker silence'+(muted?' muted':''))
}
function fragment(html){
 const template=document.createElement('template')
 template.innerHTML=html
 return template.content
}
async function prepareScene(balance){
 const view=sceneMarkup(balance)
 const panel=fragment(view.html),buttons=fragment(controlMarkup(view.controls))
 const images=[...panel.querySelectorAll('img'),...buttons.querySelectorAll('img')]
 const urls=images.map(image=>image.getAttribute('src'))
 // Include CSS artwork and images that appear later on this same background.
 if(panel.querySelector('.emptyBasket'))urls.push('assets/basket-'+(s.phase==='bye'?'bye':'pay')+'.png')
 if(view.bg===scenery.pay)urls.push(assetPath('triceratops.webp'))
 view.pictures=await preparePictures(s.phase,urls)
 // Adopt only after preloading unique URLs. Shelf copies share one decoded resource.
 view.panel=document.adoptNode(panel)
 view.buttons=document.adoptNode(buttons)
 await Promise.all(images.map(image=>{
  const url=image.getAttribute('src')
  if(!image.complete||!image.naturalWidth)image.src=url
  return image.complete&&image.naturalWidth?null:loadPicture(url,image,false)
 }))
 await new Promise(resolve=>requestAnimationFrame(resolve))
 return view
}
// Keep unchanged shelf slots, buttons and basket layers mounted across taps.
function patchChildren(parent,html){
 const old=new Set(Array.from(parent.children))
 const desired=Array.from(fragment(html).children,node=>{
  for(const child of old){
   if(child.isEqualNode(node)){
    old.delete(child)
    return child
   }
  }
  return node
 })
 for(const child of old){
  finishMotion(child)
  child.remove()
 }
 desired.forEach((node,i)=>{
  if(parent.children[i]!==node)parent.insertBefore(node,parent.children[i]||null)
 })
}
let lastControls
function renderControls(controls,prepared){
 const markup=controlMarkup(controls)
 if(markup===lastControls)return
 lastControls=markup
 if(prepared){
  bar.textContent=''
  bar.appendChild(prepared)
 }else if(bar.children)patchChildren(bar,markup)
 else bar.innerHTML=markup
}
function render(displayBalance=s.wallet,prepared){
 const view=prepared||sceneMarkup(displayBalance)
 if(prepared){
  activePictures=view.pictures
  stage.style.backgroundImage='url("'+activePictures.get(assetPath(view.bg)).src+'")'
  stage.textContent=''
  stage.appendChild(view.panel)
 }else if(stage.children)patchChildren(stage,view.html)
 else stage.innerHTML=view.html
 stage.dataset.bg=view.bg
 renderControls(view.controls,view.buttons)
 banner()
}
function save(){
 try{localStorage.setItem(key,JSON.stringify(s));localStorage.setItem(key+'-mute',muted?'1':'0')}catch(error){note('השמירה אינה זמינה')}
}
function fly(from,coin){
 if(!from||!canMove(coin))return
 const dest=coin.getBoundingClientRect()
 const dx=from.left+from.width/2-dest.left-dest.width/2
 const dy=from.top+from.height/2-dest.top-dest.height/2
 const scale=Math.min(from.width,from.height)/Math.min(dest.width,dest.height)
 playMotion(coin,[
  {transform:'translate('+dx+'px,'+dy+'px) scale('+scale+')'},
  {transform:'translate('+dx/2+'px,'+(dy/2-stage.clientHeight*.12)+'px) scale('+((scale+1)/2)+')'},
  {transform:'none'}
 ],{duration:340})
}
const queuedScans=[]
async function act(b,z,r){
 if(busy){
  if(b&&b.dataset.a==='scan'&&b.style.visibility!=='hidden'&&$('.reading')){
   const line=Number(b.dataset.n)
   if(!queuedScans.includes(line))queuedScans.push(line)
  }
  if(b&&stage.parentNode.querySelector('.previousRoom')){
   for(const el of [stage,...stage.parentNode.querySelectorAll('.previousRoom')]){
    finishMotion(el)
   }
   const retry=()=>{
    if(!b.isConnected)return
    if(!busy)act(b,z,r)
    else if(stage.parentNode.querySelector('.previousRoom'))requestAnimationFrame(retry)
   }
   requestAnimationFrame(retry)
  }
  return
 }
 const before=JSON.stringify(s)
 let flight,coinFlight
 let a=b&&b.dataset.a,n=Number(b&&b.dataset.n),old=s.phase
 clearTimeout(timer);feedback='';banner()
 if(!a||b.isConnected===false)return

 if(a==='mute'){muted=!muted;stopVoice();
  if(old==='receipt'){
   if(!muted)say(lines.receipt)
   save()
   renderControls('')
   return
  }
  if(!muted){
   if(old==='summary')say(summarySpeech())
   else if(old==='supplies')say('בחרו כמה להזמין מכל מוצר למחר')
   else if(old==='give')speakChange()
   else if(old==='hello'||old==='map'||departments[old])requestOrder()
   else if(old==='delivery')say(stockSpeech())
   else if(old==='bye')characterSpeech([5])
   else if(lines[old])say(lines[old])
  }
 }
 else if(a==='order'&&ready(s)){say('כל המוצרים בסל. אפשר לגשת לקופה!');return}
 else if(a==='again'||a==='order'){
  if(old!=='hello')flash(orderText(),3500)
  requestOrder()
  return
 }
 else if(a==='wrong'){note('נחפש את המוצרים שברשימה');return}
 else if(a==='extra'){note('לחצו על המוצר המיותר בסל');return}
 else if(old==='delivery'&&a==='hint'){
  s.hint=true
  s.help=false
  save()
  render()
  say('ספרו את המקומות הריקים על המדף')
  return
 }
 else if(old==='delivery'&&a==='stockAnswer'){
  if(!b.isConnected||s.shipment.answered)return
  const correct=answerShipment(s,n)
  save()
  render()
  if(correct){
   beep(780)
   say('נכון! '+stockSpeech())
  }else say('נסו שוב. ספרו את המקומות הריקים על המדף')
  return
 }
 else if(a==='stock'){
  if(old!=='delivery'||!b.isConnected)return
  const from=r||b.querySelector('img').getBoundingClientRect()
  const slot=typeof z==='number'?z:s.shipment.slots.indexOf(false)
  if(!placeStock(s,n,slot))return
  save()
  render()
  settle($('[data-slot="'+slot+'"] img'),from,!!r)
  beep(490+slot*55)
  return
 }
 else if(a==='more'||a==='less'){
  if(!adjustRestock(s,n,a==='more'?1:-1))return
  save()
  render()
  beep(480+s.restock[n]*30)
  return
 }
 else if(['reset','newDay','open','shipment','back','plan','reviewDay'].includes(a)){
  s=advanceDay(s,a)
  if(s.phase===old)return
  if(supplyDemo&&a==='newDay'&&s.served===3){
   allocateOrder(s,[5,5,5])
   s.paid=totalOf(s)
   s.coins=Array(s.paid).fill('mat')
  }
  stopVoice()
 }
 else{
  if(a==='coin'&&z==='mat'){s.help=true;render();return}
  if(a==='coin'&&!z)z=old==='pay'?'drawer':'tray'
  const el=a==='coin'?$('[data-a=coin][data-n="'+n+'"] img'):b&&b.querySelector('img')
  const from=r||el&&el.getBoundingClientRect(),src=el&&el.src
  if(a==='add'||a==='remove'){stopVoice();s.hint=false;s.help=false}
  if(a==='add'&&s.basket.length>=6){if(r)settle(b,r,true);flash('הסל מלא',1400);return}
  if(a==='add'||a==='remove')flight={src,from}
  if(a==='scan'){
   if(old!=='scan'||s.scan.includes(n)||b.isConnected===false)return
   if(!muted)wakeAudio()
   busy=true
   stopVoice()
   try{await scanItem(b,from,n)}finally{busy=false}
  }
  let msg=change(s,a,n,z)
  if(a==='noSale'&&s.phase==='bye')s=advanceDay(s,'reset')


  if(a==='hint'){
   const missing=shoppingProgress(s).find(item=>item.have<item.want)
   msg={pay:'העבירו מטבע אחד בכל פעם למגירה',quiz:'ספרו את המטבעות שבאמצע',give:'העבירו את מה שנשאר למגש',total:'ספרו את המטבעות למטה'}[old]
   if(!msg){
    if(s.basket.some((_,i)=>extraItem(s,i)))msg='נחזיר את המוצרים המיותרים למדף'
    else if(!missing)msg='אפשר לגשת לקופה'
    else{
     const dept=Object.keys(departments).find(key=>departments[key].includes(missing.id))
     msg='נחפש '+missing.name+' במחלקת '+lines[dept]
    }
   }
  }
  if(msg&&a==='checkout'){
   flash(msg,4500)
   characterSpeech([2],msg)
  }else if(msg)note(msg)
  if(a==='coin'&&!msg)coinFlight={from,index:n}
 }
 const travelling=scenery[old]!==scenery[s.phase]
 const animateCredit=old==='receipt'&&s.phase==='bye'&&canMove(stage)
 const balance=animateCredit?s.wallet-totalOf(s):s.wallet
 let motion,prepared
 if(travelling){
  busy=true
  cancel()
  const main=stage.parentNode
  main.setAttribute('aria-busy','true')
  const waiting=setTimeout(()=>{out.textContent='טוענים…'},650)
  try{
   prepared=await prepareScene(balance)
  }catch(error){
   console.warn('Cannot prepare scene',error)
   s=JSON.parse(before)
   busy=false
   note('לא הצלחנו לפתוח את התמונה. נסו שוב')
   return
  }finally{
   clearTimeout(waiting)
   main.removeAttribute('aria-busy')
  }
  if(old==='receipt'&&b.dataset.a==='deliver'){
   out.textContent=''
   await handOver(b)
  }
  if(old==='opening'&&s.phase==='hello')await openDoors(prepared)
  else motion=camera(stage,old,s.phase)
 }
 save();if(!flight&&a!=='open'&&a!=='scan'&&s.phase!=='receipt'&&old!=='receipt')beep(650)
 if(s.phase!==old||a==='noSale'){
  if(s.phase==='map'){
   if(old==='hello'&&!welcomed)requestOrder()
   else if(old!=='hello')stopVoice()
  }
  else if(s.phase==='hello'){
   welcomed=false
   if(!applyUpdate(true))requestOrder()
  }
  else if(s.phase==='opening'){welcomed=false;applyUpdate(true)}
  else if(s.phase==='delivery')say(stockSpeech())
  else if(s.phase==='summary')say(summarySpeech())
  else if(s.phase==='supplies')say('בחרו כמה להזמין מכל מוצר למחר')
  else if(s.phase==='bye')characterSpeech([5])
  else if(old==='quiz')speakChange()
  else if(old==='give'&&s.phase==='receipt')say(lines.receipt,true)
  else if(s.phase==='pay')say('נכון, '+coinWords(totalOf(s))+'! הלקוח שילם '+coinWords(s.paid)+'. שימו '+coinWords(totalOf(s))+' בקופה.')
  else say(lines[s.phase])
 }
 render(balance,prepared)
 if(travelling)warmRooms(s.phase)
 if(coinFlight)fly(coinFlight.from,$('[data-coin="'+coinFlight.index+'"] img'))
 if(s.phase==='receipt'&&old!==s.phase)printReceipt()
 if(old==='scan'&&queuedScans.length){
  const next=$('[data-a=scan][data-n="'+queuedScans.shift()+'"]')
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
  if(animateCredit)await creditShop(s.wallet,totalOf(s))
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
 if(!b||!['add','remove','coin','scan','stock'].includes(b.dataset.a))return
 drag={b,x:e.clientX,y:e.clientY,id:e.pointerId};if(b.setPointerCapture)b.setPointerCapture(e.pointerId)
}
document.onpointermove=e=>{
 if(!drag||drag.id!==e.pointerId)return

 if(!drag.im&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>Math.max(7,stage.clientWidth*.012)){
  let im=drag.im=drag.b.querySelector('img').cloneNode();drag.b.classList.add('moving');im.className='fly';im.style.width=im.style.height=stage.clientWidth*.095+'px';document.body.append(im)
 }
 if(drag.im&&drag.b.dataset.a==='scan'){
  const rect=$('.scanner').getBoundingClientRect()
  if(e.clientX>=rect.left&&e.clientX<=rect.right&&e.clientY>=rect.top&&e.clientY<=rect.bottom){
   const b=drag.b
   const r={left:e.clientX-drag.im.offsetWidth/2,top:e.clientY-drag.im.offsetHeight/2,width:drag.im.offsetWidth,height:drag.im.offsetHeight}
   cancel();suppress=b;act(b,null,r);return
  }
 }
 if(drag.im){drag.im.style.left=e.clientX-drag.im.offsetWidth/2+'px';drag.im.style.top=e.clientY-drag.im.offsetHeight/2+'px'}
}
let suppress=null
function cancel(){if(!drag)return;drag.b.classList.remove('moving');if(drag.im)drag.im.remove();drag=null}
document.onpointercancel=cancel
document.onpointerup=e=>{
 if(!drag||drag.id!==e.pointerId)return
 let {b,im}=drag,r=im&&im.getBoundingClientRect();cancel()
 if(!im)return
 suppress=b
 let dest=document.elementFromPoint(e.clientX,e.clientY),a=b.dataset.a
 if(!dest){settle(b,r,true);return}
 const zone=zoneAt(dest)
 if(a==='stock'){
  const slot=dest.closest('[data-slot]')
  if(zone==='shelf')act(b,slot?Number(slot.dataset.slot):null,r)
  else settle(b,r,true)
  return
 }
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
  const touch=event.changedTouches[0]
  if(!touch||event.touches.length>1)return
  if(drag&&drag.im){
   event.preventDefault()
   document.onpointerup(touchPoint(touch))
   return
  }
  if(drag)document.onpointerup(touchPoint(touch))
  // Keep both taps for the game, without leaving a native double tap to Safari.
  if(!event.cancelable||!touch.target.closest('main'))return
  event.preventDefault()
  const button=touch.target.closest('button')
  if(button&&button.isConnected)button.click()
 },{passive:false})
 document.addEventListener('touchcancel',cancel)
}
document.onclick=e=>{
 if(e.target.id==='startup'||e.target.closest('main[hidden]'))return
 wakeAudio()
 if(e.detail&&e.target.closest("button")===suppress&&suppress){suppress=null;return}
 const b=e.target.closest('button')
 act(b,b?null:zoneAt(e.target))
}
document.onvisibilitychange=()=>{queuedScans.length=0;cancel();stopVoice()}
if(legacyLayout)document.documentElement.classList.add('legacy')
if(typeof window.addEventListener==='function'){
 const main=$('main'),turn=$('#turn')
 let previousWidth=0,previousHeight=0,resizeFrame
 const standaloneTablet=legacyLayout&&window.navigator&&window.navigator.standalone&&
  /iPad/.test(window.navigator.userAgent)
 function correctTabletViewport(){
  if(!standaloneTablet||typeof window.orientation!=='number')return
  const landscape=Math.abs(window.orientation)===90
  const screenWidth=window.screen.width,screenHeight=window.screen.height
  const expected=landscape?Math.max(screenWidth,screenHeight):Math.min(screenWidth,screenHeight)
  const other=landscape?Math.min(screenWidth,screenHeight):Math.max(screenWidth,screenHeight)
  // Some home-screen launches report the portrait width until the next rotation.
  const meta=$('meta[name=viewport]')
  const actual=document.documentElement.clientWidth
  if(!meta||!actual||expected===other)return
  const locked=meta.content.match(/width=(\d+)/)
  if(!locked&&Math.abs(actual-other)>2)return
  const next=meta.content.replace(/width=(device-width|\d+)/,'width='+expected)
  if(meta.content!==next)meta.content=next
 }
 function fitScreen(){
  correctTabletViewport()
  const bounds=document.body.getBoundingClientRect()
  const style=getComputedStyle(document.body)
  const inset=side=>parseFloat(style['padding'+side])||0
  const layoutWidth=document.documentElement.clientWidth||bounds.width
  const width=(standaloneTablet?layoutWidth:Math.min(window.innerWidth,bounds.width))-inset('Left')-inset('Right')
  let height=Math.min(window.innerHeight,bounds.height)-inset('Top')-inset('Bottom')
  if(width<=0||height<=0)return
  // A collapsing browser bar can add height without a change of orientation.
  if(legacyLayout&&!standaloneTablet&&width===previousWidth&&height>previousHeight&&width>=height&&width>=previousHeight)height=previousHeight
  if(width===previousWidth&&height===previousHeight)return
  previousWidth=width
  previousHeight=height
  cancel()
  const portrait=height>width
  main.hidden=portrait
  turn.hidden=!portrait
  if(portrait){
   queuedScans.length=0
   stopVoice()
   return
  }
  document.documentElement.style.fontSize=Math.min(width/100,height/66.25)+'px'
 }
 function resize(){
  cancelAnimationFrame(resizeFrame)
  resizeFrame=requestAnimationFrame(fitScreen)
 }
 fitScreen()
 window.addEventListener('load',resize)
 window.addEventListener('resize',resize)
 window.addEventListener('orientationchange',resize)
 window.addEventListener('pageshow',resize)
 if(standaloneTablet)document.addEventListener('visibilitychange',resize)
 const prevent=event=>{if(event.cancelable)event.preventDefault()}
 for(const name of ['gesturestart','gesturechange','gestureend','touchmove','dblclick','dragstart']){
  document.addEventListener(name,prevent,{passive:false})
 }
 document.addEventListener('touchstart',event=>{
  if(event.touches.length>1){cancel();prevent(event)}
 },{passive:false})
}
async function openShop(){
 busy=true
 const status=$('#startup')
 if(status)status.disabled=true
 try{
  const prepared=await prepareScene(s.wallet)
  render(s.wallet,prepared)
  if(status)status.hidden=true
  if(!milkDemo&&!supplyDemo)checkForUpdates()
  warmRooms(s.phase)
  if(!legacyLayout&&typeof fetch==='function'&&AudioEngine){
   for(const name of ['0.wav','1.wav','2.wav','5.wav'])recording(name)
  }
 }catch(error){
  console.error('Cannot open shop',error)
  if(status){
   status.disabled=false
   status.hidden=false
   status.textContent='נסו שוב · מסך המשחק'
   status.onclick=()=>{status.textContent='טוענים את הסופר…';openShop()}
  }
 }finally{busy=false}
 applyUpdate()
}
openShop()
