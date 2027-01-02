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
let s,muted=false,drag,timer,audio,busy=false
if(supplyDemo){
 s=start()
 s.phase='summary'
 s.wallet=76
 s.served=3
 s.daySales=[3,6,7]
 s.receipts=[[0,1],[5,5],[2,2,5]]
 s.stock[5]=1
 s.stock[2]=8
 s.stock[8]=9
}
if(milkDemo){
 s=newDay()
 s.phase='delivery'
 s.restock[5]=9
 s.stock[5]=1
}
try{s=JSON.parse(localStorage.getItem(key))||s;muted=localStorage.getItem(key+'-mute')==='1'}catch(error){}
const pic=x=>'<img draggable="false" alt="" src="'+assetPath(x+(x==='coin'?'.png':'.webp'))+'">'
const loc=(x,y,w,h)=>'style="left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%"'
const btn=(a,label,content,cls='',pos='',n=-1)=>'<button aria-label="'+label+'" data-a="'+a+'" data-n="'+n+'" class="'+cls+'" '+pos+'>'+content+'</button>'
const box=(pos,c,cls='')=>'<div '+pos+' class="'+cls+'">'+c+'</div>'
if(s)s=restore(s)
else{
 s=newDay()
 save()
}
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
const feminine=['אפס','אחת','שתיים','שלוש','ארבע','חמש','שש','שבע','שמונה','תשע','עשר']
const counted=(id,n)=>([3,4,6,7,8].includes(id)?feminine:number)[n]
const coinWords=n=>{
 if(n===1)return 'מטבע אחד'
 if(n===2)return 'שני מטבעות'
 if(n===11)return 'אחד עשר מטבעות'
 if(n===12)return 'שנים עשר מטבעות'
 if(n<20&&n>12)return number[n-10]+' עשר מטבעות'
 if(n===30)return 'שלושים מטבעות'
 if(n>=20)return 'עשרים'+(n===20?'':' ו'+number[n-20])+' מטבעות'
 return number[n]+' מטבעות'
}
function orderText(){
 const list=requestItems().map(item=>orderWords[item.id][item.want-1].replace(/ (אחד|אחת)$/,''))
 const items=list.length===1?list[0]:list.slice(0,-1).join(', ')+' ו'+list[list.length-1]
 return visitor().request(items)
}
const lines={get hello(){return orderText()},veg:'ירקות',milk:'מוצרי חלב',bread:'לחם וביצים',fruit:'פירות',
 scan:'סרוק את המוצרים',total:'כמה הכול עולה?',get pay(){return 'שים '+coinWords(totalOf(s))+' בקופה.'},
 quiz:'כמה עודף מגיע לי?',give:'החזר את העודף.',receipt:'תן את הקבלה.'}
function changeExplanation(){
 return number[s.paid]+' פחות '+number[totalOf(s)]+' שָׁוֶה '+number[s.paid-totalOf(s)]+'.'
}
let pendingVoice,finishSpeech
let speechSource,voiceTurn=0,welcomed=false
const recordings=new Map()
const characterRates={0:1.25,1:1.2,2:1.23,5:1.25}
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
const visitors=[
 {label:'טריצרטופס',greeting:'איזה כיף נועם!',bye:'תודה נועם! ביי!',request:items=>'אפשר '+items+'?'},
 {label:'סטגוזאורוס',pitch:.94,rate:1.1,greeting:'שלום נועם.',bye:'תודה רבה! יום נעים.',request:items=>'אשמח לקבל '+items+'.'},
 {label:'שועלון',pitch:1.48,rate:1.1,greeting:'היי נועם!',bye:'תודה נועם! ביי!',request:items=>'אני מחפש '+items+'.'},
 {label:'דורבן',pitch:1.22,rate:1.16,greeting:'שלום נועם.',bye:'תודה נועם! איזה כיף!',request:items=>'אפשר בבקשה '+items+'?'},
 {label:'ג׳ירפה',pitch:1.15,rate:1.14,greeting:'שלום נועם!',bye:'תודה! נתראה בקרוב.',request:items=>'אני צריכה '+items+', בבקשה.'},
 {label:'צב',pitch:.86,rate:1.1,greeting:'היי נועם.',bye:'תודה! אני יוצא לדרך.',request:items=>'אפשר '+items+', בבקשה?'}
].map((profile,index)=>({...profile,name:customerNames[index]}))
const visitorSlot=state=>state.daySales.length-(state.phase==='bye'?1:0)
const visitorIndex=state=>state.customers[visitorSlot(state)]
const visitor=()=>visitors[visitorIndex(s)]||visitors[0]
const visitorPic=index=>visitors[index].name==='triceratops'?pic('triceratops'):
 '<img draggable="false" alt="'+visitors[index].label+'" src="assets/'+visitors[index].name+'.png">'
const visitorScenes={map:'map',scan:'scan',total:'scan',pay:'pay',quiz:'pay',give:'pay',receipt:'pay',bye:'bye'}
function visitorArt(phase){
 const index=visitorIndex(s)
 if(!index)return ''
 const scene=visitorScenes[phase]
 if(!scene)return ''
 const art='<img class="visitorBackdrop" src="assets/visitor-'+scene+'.png" alt="">'
 return art+box('',visitorPic(index),'visitor visitor-'+scene+' '+visitor().name)
}
// Each step belongs to one turn. A new action cancels playback and pending downloads.
const customerLine=(text,id)=>({text,id,profile:visitor()})
function characterSpeech(ids,followUp){
 const profile=visitor()
 const steps=ids.map(id=>customerLine(id===0?profile.greeting:id===5?profile.bye:
  id===2?(profile===visitors[0]?'רגע, מה זה?':'רגע, יש פה משהו נוסף.'):orderText(),id))
 if(followUp)steps.push(customerLine(followUp))
 return speakSteps(steps,s.phase==='hello')
}
async function speakSteps(steps,ordering=false){
 stopVoice()
 if(muted||document.hidden)return
 const turn=voiceTurn
 if(ordering)bar.classList.add('ordering')
 try{
  for(const step of steps){
   if(turn!==voiceTurn||document.hidden)return
   if(s.phase==='pay'&&stage.dataset){
    stage.dataset.speaking=typeof step==='string'?'price':'payment'
   }
   if(typeof step==='string')await speakGuide(step,turn)
   else await speakCustomer(step,turn)
  }
 }finally{
  if(turn===voiceTurn&&stage.dataset)delete stage.dataset.speaking
  if(ordering&&turn===voiceTurn)bar.classList.remove('ordering')
 }
}
async function speakCustomer({text,id,profile},turn){
 if(profile===visitors[0]&&id!==undefined&&AudioEngine){
  try{
   wakeAudio()
   if(audio){
    const data=await characterClip(id)
    if(turn!==voiceTurn||document.hidden)return
    return await playVoiceClip(data,characterRates[id]||characterRates[1],turn)
   }
  }catch(error){
   if(turn!==voiceTurn||document.hidden)return
  }
 }
 return speakOnDevice(text,true,profile)
}
function requestOrder(){
 const first=!welcomed&&s.phase==='hello'
 welcomed=true
 const requested=s.requested||s.order
 const id=recordedOrder({order:requested})?1:requested.slice().sort().join('')
 // Start downloading the requested sentence while the greeting plays.
 if(visitor()===visitors[0]&&!muted&&AudioEngine&&typeof id==='string'){
  recording('orders-index.json')
  recording('orders.bin')
 }
 characterSpeech(first?[0,id]:[id],shortageMessage())
}
function stopVoice(){
 voiceTurn++
 if(stage.dataset)delete stage.dataset.speaking
 if(finishSpeech)finishSpeech()
 if(speechSource){
  speechSource.stop()
  speechSource=null
 }
 clearTimeout(pendingVoice)
 if(bar.classList)bar.classList.remove('ordering')
 if(voice)voice.cancel()
}
function say(t,customer=false){
 return speakSteps([customer?{text:t}:t])
}
// Keep the fox on the familiar voice. A device may expose several Hebrew voices.
function customerVoice(voices,profile){
 if(!profile||!voices.length)return
 const preferred=voices.find(v=>v.name===profile.voiceName)
 if(preferred)return preferred
 const female=voices.find(v=>/carmit|karmit|hila|female|כרמית|הילה/i.test(v.name+' '+v.voiceURI))
 if(profile.name==='giraffe')return female||voices.find(v=>v!==voices[0])
 const primary=voices.find(v=>v.localService)||voices[0]
 if(profile.name==='fox')return primary
 const alternatives=voices.filter(v=>v!==primary&&v!==female)
 const index=['stegosaurus','porcupine','turtle','triceratops'].indexOf(profile.name)
 return alternatives[index]
}
function speakOnDevice(t,customer,profile){
 if(!voice)return
 const turn=voiceTurn
 return new Promise(resolve=>{
  const finish=()=>{
   if(finishSpeech===finish)finishSpeech=null
   resolve()
  }
  finishSpeech=finish
  function speak(attempt){
   if(turn!==voiceTurn||document.hidden)return finish()
   const voices=voice.getVoices()
   const preferred=!customer&&guideProfile.preferredVoice
   const hebrew=voices.filter(v=>/^(he|iw)/i.test(v.lang))
   const defaultVoice=hebrew.find(v=>v.localService)||hebrew[0]
   const selected=customer?customerVoice(hebrew,profile):null
   const v=voices.find(v=>preferred&&v.name===preferred)||selected||defaultVoice
   if(!v&&attempt<20){
    pendingVoice=setTimeout(()=>speak(attempt+1),100)
    return
   }
   const spoken=t.replace(/סופר/g,'סוּפֶּר')
    .replace(/(ו?)בננ(ה|ות)/g,(_,prefix,end)=>(prefix?'וּ':'')+'בָּנָנ'+(end==='ה'?'ָה':'וֹת'))
   const u=new SpeechSynthesisUtterance(spoken)
   if(v)u.voice=v
   u.lang=customer?'he-IL':guideProfile.language
   u.rate=customer?1.14:guideProfile.rate
   if(customer)u.pitch=1.35
   if(profile&&profile.pitch){
    u.pitch=profile.name==='giraffe'&&!selected?1.32:profile.pitch
    u.rate=profile.rate
   }
   u.onend=u.onerror=finish
   voice.speak(u)
  }
  speak(0)
 })
}
async function celebrateTotal(){
 busy=true
 const text='נכון! הכול עולה '+coinWords(totalOf(s))+'.'
 const display=$('.equation')
 if(display&&display.classList)display.classList.add('solved')
 out.textContent=text
 try{
  // Keep the answer visible until the guide finishes. Silent play gets a short visual cue.
  if(muted||(!voice&&!guideProfile.clips[text]))await sleep(750)
  else {
   const speech=say(text)
   const turn=voiceTurn
   const timeout=setTimeout(()=>{if(turn===voiceTurn)stopVoice()},8000)
   try{await speech}finally{clearTimeout(timeout)}
  }
 }finally{
  if(display&&display.classList)display.classList.remove('solved')
  busy=false
 }
}
function payPrompt(){
 const steps=[]
 if(!count(s,'drawer'))steps.push(customerLine('הנה '+coinWords(s.paid)+'!','paid'+s.paid))
 const missing=totalOf(s)-count(s,'drawer')
 steps.push(missing===totalOf(s)?lines.pay:'עוד '+coinWords(missing)+' לקופה.')
 return speakSteps(steps)
}
function repeatCheckout(){
 if(s.phase==='pay')return payPrompt()
 if(s.phase==='quiz')return speakSteps([number[s.paid]+' פחות '+number[totalOf(s)]+'.',customerLine(lines.quiz,'change')])
 if(s.phase==='total')return speakSteps([s.scan.map(i=>number[priceOf(s,i)]).join(' ועוד ')+'.',lines.total])
 if(s.phase==='give'||s.phase==='receipt')return speakSteps([changeExplanation(),lines[s.phase]])
 if(s.phase==='scan')return say(lines.scan)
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
 out.textContent=feedback||(['scan','total','pay','quiz','give','receipt'].includes(s.phase)?lines[s.phase]:'')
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
const vanImage=()=>'<img draggable="false" alt="" src="assets/delivery-van.png">'
const dayButton=(action,title,icon='',cls='')=>btn(action,title,icon+shopText(title),'ivory '+cls)
const dayPhases=['summary','supplies','dispatch','evening','closed','arrival','delivery','opening']
const dayScreen=phase=>dayPhases.includes(phase)||isPlan(phase)||isReceiving(phase)
const missingIn=room=>departments[room].filter(id=>s.stock[id]<limit)
const stockLeft=id=>limit-s.stock[id]-s.restock[id]
const allOrdered=()=>s.stock.every((_,id)=>stockLeft(id)===0)
function shelfPrompt(){
 const id=s.focus
 if(allOrdered())return 'ההזמנה מוכנה!'
 if(!stockLeft(id))return 'הזמנו הכול למדף הזה.'
 return s.stock[id]===0?'המדף ריק. מה נזמין?':'מה חסר כאן?'
}
const shortagePrompt=()=>s.shortages.length?'הלקוח רצה גם '+labels[s.shortages[0]]+'.':''
const celebration=()=>dayIncome(s)?'הרווחת היום '+coinWords(dayIncome(s))+'!':'סיימנו להיום.'
function dayPrompt(){
 if(isPlan(s.phase))return shelfPrompt()
 if(s.phase==='supplies')return allOrdered()?'ההזמנה מוכנה!':'מה חסר לנו במדפים?'
 return {opening:'בוקר טוב! בוא נפתח את הסופר.',summary:celebration(),dispatch:'תן את ההזמנה לפילון.',
  evening:'בוא נסגור את הסופר.',closed:'לילה טוב!',arrival:'המשלוח הגיע!',delivery:s.cargo&&s.cargo.length===s.restock.reduce((sum,n)=>sum+n,0)?'בוא נכניס את העגלה.':'גע במוצר כדי להעביר אותו לעגלה.'}[s.phase]
}
function shortageMessage(){
 if(!s.unavailable.length)return ''
 return s.order.length?'ניקח את מה שיש.':'נתראה בפעם הבאה!'
}
function requestItems(){
 return shoppingProgress({order:s.requested||s.order,basket:[]})
}
function nextCustomerButton(action,title){
 const icon=title==='סיכום היום'?pic('coin'):visitorPic(s.customers[visitorSlot(s)+1])
 return dayButton(action,title,icon,'orderReady')
}
function customerProgress(){
 const marks=Array.from({length:customersPerDay},(_,i)=>{
  const served=i<s.daySales.length
  return '<span class="portrait'+(served?' served':'')+'">'+visitorPic(s.customers[i])+(served?'<b>✓</b>':'')+'</span>'
 }).join('')
 return box(loc(1.6,2.4,18,10.5),marks,'customerProgress')
}
function daySummary(){
 const tickets=s.daySales.map((sale,i)=>{
  const products=(s.receipts[i]||[]).map(id=>pic(types[id])).join('')
  const paper='<span class="brand">'+visitorPic(s.customers[i])+shopText('קבלה')+'</span>'+
   '<span class="ticketItems">'+products+'</span><span class="ticketTotal">'+pic('coin')+sale+'</span>'
  return box(loc([61.6,42.3,23][i],33.5,15.4,36.6),paper,'paper dayTicket ticket'+i)
 }).join('')
 const amount=box(loc(36,18,28,12),shopText('היום')+pic('coin')+'<b>'+ (s.summaryDone?dayIncome(s):0)+'</b>','paper earned')
 const coinCount=dayIncome(s)
 const rows=Math.ceil(coinCount/10)
 const size=rows===1?4.15:rows===2?3.25:2.12
 const step=rows===1?4.55:rows===2?3.65:2.55
 const slots=rows?Math.ceil(coinCount/rows):0
 const pile=Array.from({length:coinCount},(_,i)=>{
  const row=Math.floor(i/slots),col=i%slots
  const count=Math.min(slots,coinCount-row*slots)
  const x=50+(col-(count-1)/2)*step-size/2
  const y=85.6+((row-(rows-1)/2)*step-size/2)*100/56.25
  return box(loc(x,y,size,size*100/56.25),pic('coin'),'trayCoin'+(s.summaryDone?' landed':''))
 }).join('')
 const reminder=s.shortages.length?box(loc(36,18,28,12),pic(types[s.shortages[0]])+shopText('למחר'),'paper reminder'+(s.summaryDone?' shown':'')):''
 return tickets+amount+pile+reminder
}
function orderSlip(page){
 const itemsOnOrder=pendingItems(s)
 const ids=page===undefined?itemsOnOrder:itemsOnOrder.slice(page*pageSize,(page+1)*pageSize)
 const items=ids.map(id=>{
  const count=s.restock[id]
  return '<span>'+pic(types[id])+'<b>'+count+'</b></span>'
 }).join('')
 const layout=ids.length<=3?'singleColumn':ids.length===4?'cols2 rows2':'compact'
 return '<span class="heldBoard"><span class="boardItems '+layout+'">'+items+'</span></span>'
}
function supplyMap(){
 let html=box('','<img alt="נועם" src="assets/day-boy.png">'+orderSlip(),'stockBoy')
 Object.keys(departments).forEach((room,i)=>{
  const missing=missingIn(room)
  const left=missing.filter(id=>stockLeft(id)>0)
  const id=left.length?left[0]:missing[0]
  const pos=loc([9,31,52,72][i],11,20,55)
  const marker=left.length?'':'<span class="roomMark complete"><b>✓</b></span>'
  if(left.length)html+=box('style="left:'+[9,31,52,72][i]+'%"','','glint')
  html+=missing.length?btn('selectProduct',lines[room],marker,'clear planEntrance'+(s.hint&&left.length?' glow':''),pos,id):box(pos,marker,'planEntrance')
 })
 return html
}
function shelfPosition(room,row,slot){
 const fridge=room==='milk'
 const x=fridge?43.2:32.5,w=fridge?5.18:7.1,h=fridge?9.1:11.4
 const y=fridge?30.5+row*20:31+row*30
 return loc(x+slot%5*w,y+Math.floor(slot/5)*h,w,h)
}
function stockShelf(room,planning){
 let html=room==='milk'?'':departmentSign(room,lines[room])
 departments[room].forEach((id,row)=>{
  for(let slot=0;slot<limit;slot++){
   const pos=shelfPosition(room,row,slot)
   const product=pic(types[id])
   if(slot<s.stock[id]){
    html+=box(pos,product,'unit stockUnit')
    continue
   }
   const selected=planning&&s.reserved[id].includes(slot)
   const active=planning&&id===s.focus
   const content=selected?product+'<b>✓</b>':''
   const cls='clear stockSpace'+(selected?' reserved':'')+(active?' focused':'')+(active&&s.hint&&!selected?' counted':'')
   const name=(selected?'ביטול הזמנה של ':'הזמנת ')+labels[id]+' '+(slot+1)
   html+=planning?btn('reserve',name,content,cls,pos,slot*10+id):box(pos+' data-location="'+id+'-'+slot+'"','','stockSpace')
  }
 })
 if(!planning)return html
 const label=departments[room].map(id=>'<span class="'+(stockLeft(id)?'':'filled')+'">'+pic(types[id])+'<b>'+s.restock[id]+'</b></span>').join('')
 if(room!=='milk')html+=box(loc(68,36,31,56),'','boardArt')
 html+=btn('repeatGuide','האזנה חוזרת',label,'clear orderBoard',loc(74.2,49,15.8,39))
 return html
}
function shelfControls(){
 return dayButton('departments','לסופר',pic('basket'))+hintButton()
}
function signFaces(){
 return '<span class="signRope"></span><span class="signFace closed">'+shopText('סגור')+'</span>'+
  '<span class="signFace opened">'+shopText('פתוח')+'</span>'
}
function dayOpening(){
 return btn('open','פתיחת הסופר',signFaces(),'clear daySign',loc(42.8,42.6,21.3,18.5))
}
const boyPose=wave=>box('','<i></i>','walker'+(wave?' wave':''))
function truckScene(){
 const truck=box('',vanImage(),'van')
 const friend=box('','<img alt="פילון" src="assets/elephant.png">','friend')
 return truck+boyPose(false)+friend+btn('send','מסירת ההזמנה לפילון',orderSlip(),'clear handoffNote')
}
function closeSign(){
 const content=signFaces()
 return s.phase==='closed'?box(loc(42.8,42.6,21.3,18.5),content,'daySign'):
  btn('closeShop','סגירת הסופר',content,'clear daySign flipped',loc(42.8,42.6,21.3,18.5))
}
function crateMarkup(crate,slot){
 const cls='crate'+(slot?' second':'')
 if(!crate)return box('','',cls)
 const {id,count}=crate
 const product=pic(types[id]).replace('<img ','<img data-kind="'+types[id]+'" ')
 const items=Array.from({length:count},()=>btn('cargo','העברת '+labels[id]+' לעגלה',product,'clear piece','data-slot="'+slot+'"',id)).join('')
 return box('','<span class="goods">'+items+'</span>',cls)
}
function progressStrip(received,page){
 const ids=pendingItems(s).slice(page*pageSize,(page+1)*pageSize)
 const groups=ids.map(id=>{
  const checks=Array.from({length:s.restock[id]},(_,i)=>'<i>'+(i<received[id]?'✓':'')+'</i>').join('')
  return '<span>'+pic(types[id])+'<b>'+checks+'</b></span>'
 }).join('')
 return box('',groups,'unloadProgress')
}

function deliveryMarkup(){
 const {received,slots,page}=deliveryCrates(s)
 const total=s.restock.reduce((sum,n)=>sum+n,0)
 const ready=s.cargo.length===total
 const cargo=slots.map(crateMarkup).join('')
 const van=box('','<img src="assets/day-truck.png" alt="">'+cargo,'van')
 const friend=box('','<img alt="פילון" src="assets/day-helper.png">','friend')
 const board=box('',orderSlip(page),'handoffNote')
 const products=s.cargo.slice(-6).map(id=>pic(types[id]).replace('<img ','<img data-kind="'+types[id]+'" ')).join('')
 const goods=box('',products,'goods')
 const cart=ready?btn('unload','הכנסת העגלה לסופר',goods,'clear cart ready'):box('',goods,'cart')
 return boyPose(false)+board+progressStrip(received,page)+cart+(ready?'':van+friend)
}
function dayScene(){
 const phase=s.phase
 let html='',controls=''
 if(phase==='opening')html=dayOpening()
 if(phase==='summary'){
  html=daySummary()
  controls=dayButton('plan','ספירת מלאי','<img alt="" src="assets/clipboard.png">','forward')
 }
 if(phase==='supplies'){
  html=supplyMap()
  controls=dayButton('reviewOrder',pendingItems(s).length?'למשאית':'סיום',pendingItems(s).length?vanImage():'<span class="moon"></span>','forward')+hintButton()
 }
 if(isPlan(phase)||isReceiving(phase)){
  html=stockShelf(phase.split('-')[1],isPlan(phase))
  if(isPlan(phase))controls=shelfControls()
 }
 if(phase==='dispatch'){
  html=truckScene()
  controls=dayButton('editOrder','לסופר',pic('basket'))
 }
 if(phase==='delivery')html=deliveryMarkup()
 if(phase==='evening'||phase==='closed'){
  html=(phase==='evening'?boyPose(true):'')+closeSign()
  if(phase==='closed')controls=dayButton('newDay','יום חדש','<span class="sunrise">☀</span>')
 }
 return {html,controls}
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
async function openDoors(){
 const sign=$('.daySign')
 sign.classList.add('flipped')
 ringBell()
 if(!canMove(sign))return
 await sleep(360)
 stage.style.transformOrigin='54% 52%'
 await playMotion(stage,[{transform:'scale(1)'},{transform:'scale(1.18)',opacity:'.2'}],{duration:620,easing:'ease-in'})
 stage.style.transformOrigin=''
}
// The character is part of the painted scene. Move just the head, anchored at the neck.
function paintedCharacters(phase){
 const scene=visitorScenes[phase]
 const room=phase==='milk'||phase.endsWith('-milk')?'milk':scene||'shelf'
 const guest=scene&&visitorIndex(s)
 const backdrop=guest?'style="background-image:url(assets/visitor-'+scene+'.png)"':''
 const eyes=name=>phase==='map'?'<div class="mapBlink '+name+'Blink"><i></i><i></i></div>':''
 const portrait=(name,source)=>'<div aria-hidden="true" class="paintedHead '+name+'Motion '+room+'Head" '+source+'>'+eyes(name)+'</div>'
 return portrait('noam',backdrop)+(scene&&!guest?portrait('dino',''):'')
}
function sceneMarkup(displayBalance=s.wallet){
 let p=s.phase,html='',controls='',bg=scenery[p]
 const items=shoppingProgress(s)
 const list=(p==='hello'?requestItems():items).map(item=>{
  const missed=p==='hello'&&s.unavailable.includes(item.id)
  return '<span'+(missed?' class="missingRequest"':'')+'>'+pic(item.product)+item.want+'</span>'
 }).join('')
 if(dayScreen(p)){
  const view=dayScene()
  html=view.html
  controls=view.controls
 }else if(p==='hello'){
   if(runningVersion)html+='<small class="shopVersion" dir="ltr">'+runningVersion+'</small>'
   html+=box(loc(33,3,36,11),woodTitle('הסופר שלי'),'woodTitle')+box(loc(4,21,26,54),pic('seller'),'alive')+box(loc(69,25,28,51),visitorPic(visitorIndex(s)),'alive greetingVisitor '+visitor().name)+box(loc(38,44,24,34),pic('basket'))
   html+=btn('again','הזמנה',speechShape+'<span class="orderPics">'+list+'</span>','clear greeting'+(items.length===3?' many':''),loc(34,16,35,27))
   if(s.unavailable.length){
    const items=shoppingProgress(s)
    const available=items.map(item=>'<span>'+pic(item.product)+item.want+'</span>').join('')
    html+=box(loc(34,78,34,15),available||shopText('להתראות!'),'availableOrder')
   }
   const next=s.daySales.length===customersPerDay-1?'סיכום היום':'לקוח נוסף'
   controls=s.order.length?btn('map','לסופר',pic('basket')+shopText('לסופר'),'ivory orderReady'):
    nextCustomerButton('noSale',next)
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
   controls=hintButton()+(ready(s)?btn('checkout','לקופה','','tile checkout checkoutReady'):'')+
    (map?'':btn('map','לסופר',pic('basket')+shopText('לסופר'),'ivory'+(s.hint&&needed>=0&&!departments[p].includes(needed)?' glow':'')))
 }else if(p==='scan'||p==='total'){
  html+=box(loc(8,31,21,11),equation(s)||'—','display equation'+(s.order.length===3?' long':''))
  html+=box(loc(35,49,31,28),'','zone scanner')
  if(p==='scan')html+=box(loc(67,51,33,19),'','belt')
  let beltIndex=0
  s.order.forEach((id,i)=>{
   if(s.scan.includes(i)){
    html+=box(scanSlot(s,i),pic(types[id]))
    return
   }
   const position=s.order.length===3
    ?loc(71.5+beltIndex*9.4,52.5,9.4,16.8)
    :loc(72.2+beltIndex*13.8,52.5,12.8,16.8)
   const name=labels[id]+(s.order.indexOf(id)===s.order.lastIndexOf(id)?'':' '+(i+1))
   html+=btn('scan',name,pic(types[id]),'clear',position,i)
   beltIndex++
  })
  html+=box(loc(8.8,45.6,21.2,32.3),[1,2,3,4,5,6,7,8,9].map(n=>btn('key',n,n,'','',n)).join('')+btn('erase','מחיקה','⌫')+btn('key','0','0','','',0)+btn('ok','אישור','✓','green'),'keys '+(p==='scan'?'locked" inert="':''))

  controls=p==='scan'?'':hintButton()+(s.hint?'<div class="prices">'+s.scan.map(i=>'<div>'+pic(types[s.order[i]])+'<div>'+pic('coin').repeat(priceOf(s,i))+'</div></div>').join('<b>+</b>')+'</div>':'')
 }else if(['pay','quiz','give','receipt'].includes(p)){
  html+=customerBasket(s)
  const goal=p==='pay'?'drawer':p==='give'?'tray':'mat'
  const result=p==='pay'||p==='quiz'?'?':s.paid-totalOf(s)
  const amounts='<span><span class="paidValue">'+s.paid+'</span> − <span class="priceValue">'+totalOf(s)+'</span> = '+result+'</span>'
  html+=btn('repeatCheckout','השמעה חוזרת',amounts,'display',loc(9,47,20,16))

  for(const [z,pos] of [['drawer',loc(7,67,29,23)],['mat',loc(36,57,28,34)],['tray',loc(69,62,26,24)]]){
   const amount=count(s,z)
   let coins='',index=0
   s.coins.forEach((v,i)=>{
    if(v!==z){
     if(z==='mat')coins+='<span aria-hidden="true"></span>'
     return
    }
    coins+=z==='mat'&&p!=='quiz'?btn('coin','מטבע '+(i+1),pic('coin'),'clear','',i):
     '<span data-coin="'+i+'" '+(z==='drawer'?drawerSlot(index++,amount):'')+'>'+pic('coin')+'</span>'
   })
   html+='<div '+pos+' data-zone="'+z+'" class="zone '+(z==='drawer'?'rows-'+Math.ceil(amount/3)+' ':(z==='mat'?s.paid:amount)>8?'crowded ':'')+(z===goal&&s.hint?'glow':'')+'">'+coins+'</div>'
  }
  controls=hintButton()+(p==='quiz'?choices(s).map(n=>btn('choose',n,n,'choice','',n)).join(''):'')
  if(p==='receipt'){
   html+=box('','','printerSlot')+receipt(s)
   controls=''
  }
 }else{
  html+=customerProgress()
  if(s.order.length)html+=customerBasket(s)+receiptStub()
  const next=s.daySales.length===customersPerDay?'סיכום היום':'לקוח נוסף'
  controls=nextCustomerButton('reset',next)
 }
 if(visitorScenes[p]||departments[p]||isPlan(p)||isReceiving(p))html=visitorArt(p)+paintedCharacters(p)+html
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
 if(isReceiving(s.phase))for(const id of departments[s.phase.slice(8)])urls.push(assetPath(types[id]+'.webp'))
 if(panel.querySelector('.walker')||s.phase==='closed')urls.push('assets/day-poses.png')
 if(s.phase==='delivery')urls.push('assets/day-cart.png','assets/elephant.png')
 if(panel.querySelector('.boardArt,.heldBoard'))urls.push('assets/clipboard.png')
 if(panel.querySelector('.emptyBasket'))urls.push(visitorIndex(s)?assetPath('basket.webp'):'assets/basket-'+(s.phase==='bye'?'bye':'pay')+'.png')
 if(view.bg===scenery.pay&&!visitorIndex(s))urls.push(assetPath('triceratops.webp'))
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
 stage.dataset.phase=s.phase
 stage.classList.toggle('guest',!dayScreen(s.phase)&&visitorIndex(s)>0)
 stage.classList.toggle('unloading',s.phase==='delivery')
 stage.classList.toggle('counted',s.phase==='summary'&&!!s.summaryDone)
 if(s.phase!=='summary')stage.classList.remove('celebrate')
 renderControls(view.controls,view.buttons)
 banner()
}
function save(){
 try{localStorage.setItem(key,JSON.stringify(s));localStorage.setItem(key+'-mute',muted?'1':'0')}catch(error){note('המשחק לא נשמר.')}
}
function fly(from,coin){
 if(!from||!canMove(coin))return
 const dest=coin.getBoundingClientRect()
 const dx=from.left+from.width/2-dest.left-dest.width/2
 const dy=from.top+from.height/2-dest.top-dest.height/2
 const scale=Math.min(from.width,from.height)/Math.min(dest.width,dest.height)
 return playMotion(coin,[
  {transform:'translate('+dx+'px,'+dy+'px) scale('+scale+')'},
  {transform:'translate('+dx/2+'px,'+(dy/2-stage.clientHeight*.12)+'px) scale('+((scale+1)/2)+')'},
  {transform:'none'}
 ],{duration:340})
}
const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms))
async function summarizeDay(){
 if(s.summaryDone)return
 busy=true
 const reduced=!canMove(stage)
 const earned=$('.earned b')
 const coins=stage.querySelectorAll('.trayCoin')
 let count=0
 try{
  for(const [index,sale] of s.daySales.entries()){
   const ticket=$('.ticket'+index)
   ticket.classList.add('lit')
   const source=ticket.querySelector('.ticketTotal img')
   if(!reduced)await sleep(180)
   const start=count
   for(let i=0;i<sale;i++){
    const coin=coins[start+i]
    const from=source.getBoundingClientRect(),to=coin.getBoundingClientRect()
    const x=from.left-to.left,y=from.top-to.top
    playMotion(coin,[{transform:'translate('+x+'px,'+y+'px) scale(.7)'},{transform:'translateY(-.5rem)'},{transform:'none'}],{duration:280})
    coin.classList.add('landed')
    if(!reduced)await sleep(80)
   }
   if(!reduced)await sleep(190)
   count+=sale
   earned.textContent=count
   ticket.classList.remove('lit')
   beep(600+index*130)
  }
  stage.classList.add('celebrate')
  const celebrationSpeech=say(celebration())
  if(!reduced)await sleep(1200)
  if(s.shortages.length){
   $('.reminder').classList.add('shown')
   const turn=voiceTurn
   celebrationSpeech.then(()=>{if(turn===voiceTurn)say(shortagePrompt())})
  }
  s.summaryDone=true
  stage.classList.add('counted')
  save()
 }finally{busy=false}
}
async function receiveDelivery(){
 busy=true
 const reduced=!canMove(stage)
 try{
  while(isReceiving(s.phase)){
   const room=s.phase.slice(8)
   for(const id of departments[room]){
    while(s.restock[id]){
     const slot=s.stock[id]
     const target=stage.querySelector('[data-location="'+id+'-'+slot+'"]')
     if(!target)throw Error('Missing shelf')
     const product=fragment(pic(types[id])).firstChild
     target.appendChild(product)
     const rect=target.getBoundingClientRect()
     const dx=stage.clientWidth*.8-(rect.left+rect.width/2-stage.getBoundingClientRect().left)
     const dy=stage.clientHeight*.65-(rect.top+rect.height/2-stage.getBoundingClientRect().top)
     await playMotion(product,[{transform:'translate('+dx+'px,'+dy+'px) scale(1.3)',opacity:'0'},
      {transform:'translate('+dx*.45+'px,'+(dy*.45-stage.clientHeight*.1)+'px)',opacity:'1'},
      {transform:'none',opacity:'1'}],{duration:290})
     if(receiveUnit(s,id)){
      target.className='unit stockUnit arrived'
      save()
      beep(435+slot*36)
     }
    }
   }
   if(!reduced)await sleep(420)
   const previous=s.phase
   const saved=s
   s=advanceDay(s,'received')
   try{
    const prepared=await prepareScene(s.wallet)
    save()
    render(s.wallet,prepared)
   }catch(error){
    console.warn('Cannot prepare delivery',error)
    s=saved
    s.phase=previous
    note('בוא ננסה שוב.')
    return
   }
  }
  say('אפשר לפתוח את הסופר!')
  warmRooms(s.phase)
 }finally{busy=false}
}
async function dayTransition(action){
 const reduced=!canMove(stage)
 if(action==='send'){
  const board=$('.handoffNote')
  $('.walker').classList.add('wave')
  board.classList.add('released')
  await playMotion(board,[{transform:'none'},{transform:'translate(6rem,-2rem) scale(.88)'},{transform:'translate(7.45rem,11rem) scale(.65)'}],{duration:690,fill:'forwards'})
  beep(610)
  say('תודה! מחר אביא הכול.',true)
  await leaveTruck(board)
 }
 if(action==='closeShop'){
  $('.daySign').classList.remove('flipped')
  beep(480)
  if(!reduced)await sleep(370)
  await walk(false)
 }
 if(action==='unload'){
  beep(490)
  await playMotion($('.cart'),[{transform:'none'},{transform:'translate(-33rem,-8rem) scale(.55)',opacity:0}],{duration:620,fill:'forwards'})
 }
 if(action==='newDay'){
  $('.daySign').classList.add('leaving')
  await playMotion(stage,[{filter:'brightness(.65)'},{filter:'none'}],{duration:740,easing:'ease-out'})
 }
}
function walk(enter){
 const actor=$('.walker')
 if(!actor)return
 const frames=enter?[{opacity:0,transform:'translateX(-8rem)'},{opacity:1,transform:'none'}]:[{opacity:1},{opacity:0}]
 return playMotion(actor,frames,{duration:740,easing:'ease-in-out',fill:'forwards'})
}
async function leaveTruck(board){
 const van=$('.van'),friend=$('.friend')
 if(!van||!friend)return
 const options={duration:620,fill:'forwards',easing:'ease-in-out'}
 await Promise.all([
  playMotion(friend,[{transform:'none'},{transform:'translate(11rem,-10rem) scale(.48)',opacity:0}],options),
  board&&playMotion(board,[{opacity:1},{opacity:0}],{duration:360,fill:'forwards'})
 ])
 friend.remove()
 van.insertAdjacentHTML('beforeend','<img class="driver" src="assets/elephant.png" alt="פילון">')
 horn()
 await playMotion(van,[{transform:'none'},{transform:'translateX(-110rem)'}],{duration:1050,easing:'ease-in',fill:'forwards'})
 van.remove()
}
function horn(){
 if(muted||!AudioEngine)return
 wakeAudio()
 if(!audio)return
 const start=audio.currentTime
 for(const delay of [0,.25]){
  const t=start+delay
  const osc=audio.createOscillator(),gain=audio.createGain()
  osc.type='triangle'
  osc.frequency.setValueAtTime(493,t)
  osc.frequency.linearRampToValueAtTime(466,t+.13)
  gain.gain.setValueAtTime(.001,t)
  gain.gain.linearRampToValueAtTime(.15,t+.018)
  gain.gain.setValueAtTime(.15,t+.11)
  gain.gain.exponentialRampToValueAtTime(.001,t+.16)
  osc.connect(gain);gain.connect(audio.destination)
  osc.start(t);osc.stop(t+.17)
 }
}
async function arrive(){
 const move=(node,frames,duration)=>playMotion(node,frames,{duration,fill:'forwards',easing:'ease-in-out'})
 const board=$('.handoffNote'),van=$('.van'),helper=$('.friend'),cart=$('.cart')
 if(canMove(van)){
  helper.style.visibility=cart.style.visibility='hidden'
  van.style.visibility='hidden'
  van.insertAdjacentHTML('beforeend','<div class="cabInside"></div><div class="cabDoor"></div><img class="driver" src="assets/day-helper.png" alt=""><div class="cargoCover"><div></div></div>')
  await Promise.all([walk(true),move(board,[{opacity:0,transform:'translateX(-8rem)'},{opacity:1,transform:'none'}],740)])
  van.style.visibility=''
  await move(van,[{transform:'translateX(63rem)'},{transform:'none'}],1050)
  horn()
  const door=$('.cabDoor'),driver=$('.driver')
  const swing=[{transform:'none'},{transform:'perspective(48rem) rotateY(-68deg)'}]
  await move(driver,[{opacity:1},{opacity:0,transform:'translateY(1rem)'}],150)
  driver.remove()
  helper.style.visibility=''
  const land=move(helper,[
   {transform:'translate(9.8rem,-9.4rem) scale(.63)',opacity:0},
   {transform:'translate(9.8rem,-9.4rem) scale(.63)',opacity:0,offset:.12},
   {transform:'translate(9.6rem,-9.2rem) scale(.66)',opacity:1,offset:.29},
   {transform:'translate(8rem,-8rem) scale(.8)',offset:.48},
   {transform:'translate(5rem,.32rem) scale(.98)',offset:.88},
   {transform:'translate(5rem,0)'}],850)
  await Promise.all([land,move(door,swing,360)])
  cart.style.visibility=''
  await Promise.all([
   move(door,swing.reverse(),350),
   move($('.cargoCover div'),[{transform:'none'},{transform:'translateY(-101%)'}],740),
   move(cart,[{transform:'translateX(7rem)',opacity:0},{transform:'translateX(5rem)',opacity:1,offset:.24},{transform:'translateX(5rem)'}],260).then(()=>move(cart,[{transform:'translateX(5rem)'},{transform:'none'}],540)),
   sleep(260).then(()=>move(helper,[{transform:'translate(5rem,0)'},{transform:'translate(3.7rem,-.46rem) rotate(-2deg)'},{transform:'translate(2.5rem,0)'},{transform:'translate(1.2rem,-.4rem) rotate(2deg)'},{transform:'none'}],540))
  ])
  for(const node of van.querySelectorAll('.cabInside,.cabDoor,.cargoCover'))node.remove()
 }

 speakSteps(['המשלוח הגיע!',dayPrompt()])
}
async function transferCargo(button,id){
 const slot=Number(button.dataset.slot)
 const {page:previousPage,slots}=deliveryCrates(s)
 if(!slots[slot]||slots[slot].id!==id)return
 busy=true
 try{
  const cart=$('.cart .goods')
  const board=$('.handoffNote')
  const source=button.querySelector('img')
  const start=source.getBoundingClientRect()
  stopVoice()
  const item=source.cloneNode(true)
  source.style.visibility='hidden'
  if(cart.children.length===6)cart.firstElementChild.remove()
  cart.appendChild(item)
  const target=item.getBoundingClientRect()
  const dx=start.left+start.width/2-target.left-target.width/2
  const dy=start.bottom-target.bottom
  const scale=Math.min(start.width/target.width,start.height/target.height)
  await playMotion(item,[{transform:'translate('+dx+'px,'+dy+'px) scale('+scale+')'},{transform:'none'}],{duration:410,easing:'ease-in-out'})
  takeCargo(s,id,slot)
  save()
  const {received,page}=deliveryCrates(s)
  const count=received[id]
  const ready=s.cargo.length===s.restock.reduce((sum,n)=>sum+n,0)
  beep(480+count*35)
  const steps=[counted(id,count)]
  if(ready)steps.push({text:'הכול הגיע!'},'בוא נכניס את העגלה.')
  else if(count===s.restock[id])steps.push('יופי!')
  speakSteps(steps)
  $('.unloadProgress').outerHTML=progressStrip(received,previousPage)
  if(page!==previousPage){
   const paper=board.querySelector('.boardItems')
   await playMotion(paper,[{transform:'skewX(-4deg)'},{transform:'skewX(-4deg) scaleY(.05)',opacity:0}],{duration:320,easing:'ease-in'})
   board.innerHTML=orderSlip(page)
   $('.unloadProgress').outerHTML=progressStrip(received,page)
   await playMotion(board.querySelector('.boardItems'),[{opacity:0},{opacity:1}],{duration:180})
  }
  if(ready)stage.querySelectorAll('.crate').forEach(crate=>crate.remove())
  if(ready){
   if(canMove(stage))await sleep(390)
   await leaveTruck()
  }
  render()
 }finally{busy=false}
}
function guideDay(){
 if(s.phase==='summary'&&s.summaryDone&&s.shortages.length)say(shortagePrompt())
 else if(dayPrompt())say(dayPrompt())
}
function orderSlot(n){
 const id=kind(n),slot=Math.floor(n/10)
 if(!isPlan(s.phase)||!departments[s.phase.slice(5)].includes(id))return
 const step=s.reserved[id].includes(slot)?-1:1
 if(!adjustRestock(s,id,step,slot))return
 s.focus=id
 s.hint=false
 save()
 render()
 beep(step===1?570+s.restock[id]*38:340)
 const amount=s.restock[id]
 const quantity=amount===0?'אפס':amount<=3?orderWords[id][amount-1]:counted(id,amount)+' '+stockNames[id]
 speakSteps(stockLeft(id)?[quantity]:[quantity,allOrdered()?'ההזמנה מוכנה!':'המדף יהיה מלא!'])
}

const queuedScans=[]
async function act(b,z,r){
 if(busy){
  if(b&&b.dataset.a==='mute'){muted=!muted;stopVoice();save();renderControls(sceneMarkup().controls);return}
  if(b&&b.dataset.a==='scan'&&b.style.visibility!=='hidden'&&($('.reading')||$('.belt.advancing'))){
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
 let flight,coinFlight,beltPositions
 let a=b&&b.dataset.a,n=Number(b&&b.dataset.n),old=s.phase
 clearTimeout(timer);feedback='';banner()
 if(!a||b.isConnected===false)return

 if(a==='mute'){muted=!muted;stopVoice();
  if(old==='receipt'){
   if(!muted)repeatCheckout()
   save()
   renderControls('')
   return
  }
  if(!muted){
   if(dayScreen(old))guideDay()
   else if(old==='hello'||old==='map'||departments[old])requestOrder()
   else if(old==='bye')characterSpeech([5])
   else repeatCheckout()
  }
 }
 else if(a==='order'&&ready(s)){say('מעולה! לקופה.');return}
 else if(a==='again'||a==='order'){
  if(old!=='hello')flash(orderText(),3500)
  requestOrder()
  return
 }
 else if(a==='wrong'){note('בוא נסתכל ברשימה.');return}
 else if(a==='extra'){note('גע במוצר המיותר.');return}
 else if(a==='cargo')return transferCargo(b,n)
 else if(a==='reserve')return orderSlot(n)
 else if(a==='repeatGuide')return guideDay()
 else if(a==='repeatCheckout')return repeatCheckout()
 else if(a==='hint'&&(old==='supplies'||isPlan(old))){
  s.hint=true
  save()
  render()
  say(isPlan(old)?'ספור את המקומות הריקים.':dayPrompt())
  return
 }
 else if(['reset','newDay','open','plan','selectProduct','departments','reviewOrder','editOrder','send','closeShop','shipment','unload'].includes(a)){
  const focus=s.focus
  s=advanceDay(s,a,n)
  if(s.phase===old&&focus===s.focus)return
  stopVoice()
 }
 else{
  if(a==='coin'&&z==='mat'){s.help=true;render();return}
  if(a==='coin'&&!z)z=old==='pay'?'drawer':'tray'
  const el=a==='coin'?$('[data-a=coin][data-n="'+n+'"] img'):b&&b.querySelector('img')
  const from=r||el&&el.getBoundingClientRect(),src=el&&el.src
  if(a==='add'||a==='remove'||a==='map'||departments[a]||a==='checkout')stopVoice()
  if(a==='add'||a==='remove'){s.hint=false;s.help=false}
  if(a==='add'&&s.basket.length>=6){if(r)settle(b,r,true);flash('הסל מלא',1400);return}
  if(a==='add'||a==='remove')flight={src,from}
  if(a==='scan'){
   if(old!=='scan'||s.scan.includes(n)||b.isConnected===false)return
   if(!muted)wakeAudio()
   busy=true
   stopVoice()
   try{
    await scanItem(b,from,n)
    beltPositions=new Map(Array.from(stage.querySelectorAll('[data-a=scan]'),item=>[item.dataset.n,item.getBoundingClientRect()]))
   }finally{busy=false}
  }
  if(old==='total'&&a==='ok'&&correctTotal(s))await celebrateTotal()
  let msg=change(s,a,n,z)
  if(a==='noSale'&&s.phase==='bye')s=advanceDay(s,'reset')


  if(a==='hint'){
   const missing=shoppingProgress(s).find(item=>item.have<item.want)
   msg={pay:'מטבע אחד בכל פעם.',quiz:'ספור מה נשאר.',give:'שים את העודף במגש.',total:'ספור את המטבעות.'}[old]
   if(!msg){
    if(s.basket.some((_,i)=>extraItem(s,i)))msg='בוא נחזיר את זה.'
    else if(!missing)msg='לקופה!'
    else{
     const dept=Object.keys(departments).find(key=>departments[key].includes(missing.id))
     msg='נחפש '+missing.name+' ב'+lines[dept]+'.'
    }
   }
  }
  if(msg&&a==='checkout'&&s.basket.some((_,i)=>extraItem(s,i))){
   flash(msg,4500)
   characterSpeech([2])
  }else if(msg)note(msg)
  if(a==='add'&&ready(s))say('מעולה! לקופה.')
  if(a==='coin'&&!msg){
   stopVoice()
   coinFlight={from,index:n}
  }
  if(a==='key'||a==='erase')stopVoice()
 }
 const travelling=scenery[old]!==scenery[s.phase]||old!==s.phase&&dayScreen(s.phase)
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
   note('בוא ננסה שוב.')
   return
  }finally{
   clearTimeout(waiting)
   main.removeAttribute('aria-busy')
  }
  if(old==='receipt'&&b.dataset.a==='deliver'){
   out.textContent=''
   await handOver(b)
  }
  if(old==='opening'&&s.phase==='hello')await openDoors()
  else if(dayScreen(old)||dayScreen(s.phase))await dayTransition(a)
  else motion=camera(stage,old,s.phase)
 }
 save();if(!flight&&!dayScreen(s.phase)&&a!=='open'&&a!=='scan'&&s.phase!=='receipt'&&old!=='receipt')beep(650)
 if(s.phase!==old||a==='noSale'||a==='selectProduct'){
  if(s.phase==='map'){
   stopVoice()
  }
  else if(s.phase==='hello'){
   welcomed=false
   if(!applyUpdate(true))requestOrder()
  }
  else if(dayScreen(s.phase)){
   if(s.phase==='opening'){welcomed=false;applyUpdate(true)}
   if(s.phase!=='summary'&&s.phase!=='delivery'&&!isReceiving(s.phase)&&a!=='send')guideDay()
  }
  else if(s.phase==='bye')characterSpeech([5])
  else if(s.phase==='pay')payPrompt()
  else if(s.phase==='give')speakSteps([changeExplanation(),lines.give])
  else if(s.phase==='receipt')speakSteps(old==='quiz'?[changeExplanation(),'אין עודף.',lines.receipt]:[lines.receipt])
  else if(s.phase==='total'||s.phase==='scan')say(lines[s.phase])
 }
 render(balance,prepared)
 if(a==='newDay'&&s.phase==='delivery')await arrive()
 if(travelling)warmRooms(s.phase)
 if(s.phase==='summary'&&!s.summaryDone)return summarizeDay()
 if(isReceiving(s.phase))return receiveDelivery()
 if(coinFlight){
  const turn=voiceTurn
  const flight=fly(coinFlight.from,$('[data-coin="'+coinFlight.index+'"] img'))
  if(s.phase==='quiz')Promise.resolve(flight).then(()=>{
   if(turn===voiceTurn&&s.phase==='quiz')speakSteps([customerLine(lines.quiz,'change')])
  })
 }
 if(s.phase==='receipt'&&old!==s.phase)printReceipt()
 if(beltPositions&&s.phase==='scan'){
  busy=true
  try{await advanceBelt(beltPositions)}finally{busy=false}
 }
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
 if(!b||!['add','remove','coin','scan'].includes(b.dataset.a))return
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
  else if(!busy&&touch.target.closest('.dayPrompt,.earned,.reminder,.dayTicket'))guideDay()
  else if(!busy&&touch.target.closest('.display,output'))repeatCheckout()
 },{passive:false})
 document.addEventListener('touchcancel',cancel)
}
document.onclick=e=>{
 if(e.target.id==='startup'||e.target.closest('main[hidden]'))return
 wakeAudio()
 if(e.detail&&e.target.closest("button")===suppress&&suppress){suppress=null;return}
 const b=e.target.closest('button')
 if(!b&&!busy&&e.target.closest('.dayPrompt,.earned,.reminder,.dayTicket'))return guideDay()
 if(!b&&!busy&&e.target.closest('.display,output'))return repeatCheckout()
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
  if(s.phase==='summary'&&!s.summaryDone)await summarizeDay()
  if(s.phase==='delivery')guideDay()
  if(isReceiving(s.phase))await receiveDelivery()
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
