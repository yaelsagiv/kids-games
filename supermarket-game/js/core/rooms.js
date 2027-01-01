const scenery={supplies:'evening.jpg',delivery:'delivery.jpg',opening:'opening.jpg',summary:'sunset.jpg',dispatch:'opening.jpg',evening:'facade.png',closed:'facade.png',arrival:'facade.png',hello:'shop.webp',map:'map.png',fruit:'fruit.png',bread:'bread.png',veg:'veg.png',milk:'3.png',scan:'0.png',total:'0.png',pay:'1.png',quiz:'1.png',give:'1.png',receipt:'1.png',bye:'4.png'}
for(const room of Object.keys(departments)){
 scenery[planRoom(room)]=room==='milk'?'order-board.jpg':scenery[room]
 scenery[receiveRoom(room)]=scenery[room]
}
const nextRooms={supplies:['dispatch'],dispatch:['evening'],evening:['closed'],closed:['arrival','opening'],arrival:['delivery'],opening:['hello'],summary:['supplies'],hello:['map'],map:['veg','milk','fruit','bread','scan'],veg:['map','scan'],milk:['map','scan'],bread:['map','scan'],fruit:['map','scan'],scan:['pay'],pay:['bye'],bye:['hello']}
// Older Safari needs PNG artwork and cannot use container query units.
const legacyLayout=typeof CSS!=='undefined'&&!CSS.supports('width','1cqw')
function assetPath(file){
 if(legacyLayout&&/^(opening|summary|delivery)\.jpg$/.test(file))return 'assets/legacy/'+file
 if(legacyLayout&&/^(map|bread|fruit|veg|[0134])\.png$/.test(file))return 'assets/legacy/'+file.replace('.png','.jpg')
 if(legacyLayout&&file==='shop.webp')return 'assets/legacy/shop.jpg'
 if(legacyLayout&&file.endsWith('.webp'))return 'assets/legacy/'+file.replace('.webp','.png')
 return 'assets/'+file
}
// iOS 12 runs CSS animations but has no Web Animations API.
const activeMotion=new WeakMap()
let motionNumber=0
function canMove(element){
 return !!element&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&
  (typeof element.animate==='function'||typeof document!=='undefined'&&!!document.head)
}
function finishMotion(element){
 const finish=activeMotion.get(element)
 if(finish)finish()
}
function playMotion(element,frames,options){
 finishMotion(element)
 if(!canMove(element))return Promise.resolve()
 if(element.animate&&!legacyLayout){
  const animation=element.animate(frames,options)
  if(animation.finished){
   const finish=()=>animation.finish()
   activeMotion.set(element,finish)
   return animation.finished.catch(()=>{}).then(()=>{
    if(activeMotion.get(element)===finish)activeMotion.delete(element)
   })
  }
  animation.cancel()
 }
 const name='gameMotion'+(++motionNumber)
 const sheet=document.createElement('style')
 const rules=frames.map((frame,index)=>{
  const pct=100*(frame.offset===undefined?index/(frames.length-1):frame.offset)
  const properties=Object.keys(frame).filter(key=>key!=='offset').map(key=>{
   const prop=key==='easing'?'animation-timing-function':key
   return prop+':'+frame[key]
  })
  return pct+'%{'+properties.join(';')+'}'
 })
 sheet.textContent='@keyframes '+name+'{'+rules.join('')+'}'
 document.head.appendChild(sheet)
 return new Promise(resolve=>{
  const previous=element.style.animation
  const finish=event=>{
   if(event&&event.animationName!==name)return
   clearTimeout(timeout)
   element.removeEventListener('animationend',finish)
   if(options.fill==='forwards'){
    const last=frames[frames.length-1]
    for(const key of Object.keys(last))if(key!=='offset'&&key!=='easing')element.style[key]=last[key]
   }
   element.style.animation=previous
   sheet.remove()
   activeMotion.delete(element)
   resolve()
  }
  const delay=options.delay||0
  const timeout=setTimeout(finish,options.duration+delay+120)
  activeMotion.set(element,finish)
  element.addEventListener('animationend',finish)
  element.style.animation=name+' '+options.duration+'ms '+(options.easing||'ease')+' '+delay+'ms both'
 })
}
// Only keep the current scene and one likely destination on older devices.
const roomFrames=new Map()
let activePictures=new Map()
const toolbarPath=legacyLayout?'assets/legacy/toolbar.jpg':'assets/toolbar.png'
function loadPicture(url,image=new Image(),decode=true){
 return new Promise((resolve,reject)=>{
  let decoding=false,finished=false,fallback
  function finish(error){
   if(finished)return
   finished=true
   clearTimeout(timeout)
   clearTimeout(fallback)
   if(check!==null)clearInterval(check)
   image.onload=image.onerror=null
   if(error)reject(error)
   else resolve(image)
  }
  function loaded(){
   if(decoding||finished)return
   decoding=true
   if(!decode)return finish()
   // Safari 12 may not implement decode(), or may never settle its promise.
   function drawSample(){
    if(finished)return
    try{
     const sample=document.createElement('canvas')
     sample.width=sample.height=1
     sample.getContext('2d').drawImage(image,0,0,1,1)
     finish()
    }catch(error){finish(error)}
   }
   if(typeof image.decode==='function'){
    if(legacyLayout)fallback=setTimeout(drawSample,700)
    image.decode().then(()=>finish(),()=>legacyLayout?drawSample():finish(new Error('Cannot decode '+url)))
   }else if(legacyLayout)drawSample()
   else finish()
  }
  function checkSize(){
   // Some WebKit cache hits do not dispatch another load event.
   if(image.complete&&image.naturalWidth>0)loaded()
  }
  const timeout=setTimeout(()=>finish(new Error('Timed out loading '+url)),15000)
  const check=typeof setInterval==='function'?setInterval(checkSize,150):null
  image.onload=loaded
  image.onerror=()=>finish(new Error('Cannot load '+url))
  if(!image.getAttribute||image.getAttribute('src')!==url)image.src=url
  checkSize()
 })
}
function prepareRoom(room){
 const file=scenery[room]
 if(roomFrames.has(file)){
  const cached=roomFrames.get(file)
  roomFrames.delete(file)
  roomFrames.set(file,cached)
  return cached
 }
 const url=assetPath(file)
 const loading=loadPicture(url).catch(error=>{
  if(legacyLayout&&file.endsWith('.png'))return loadPicture('assets/'+file)
  if(legacyLayout&&room==='hello')return loadPicture('assets/legacy/shop.png')
  throw error
 })
 roomFrames.set(file,loading)
 if(roomFrames.size>(legacyLayout?2:4))roomFrames.delete(roomFrames.keys().next().value)
 loading.catch(()=>{if(roomFrames.get(file)===loading)roomFrames.delete(file)})
 return loading
}
function warmRooms(room){
 const next=nextRooms[room]||[]
 // On the map the destination is unknown until the child chooses a shelf.
 if(room==='map')return
 if(room==='bye'&&typeof s!=='undefined'&&s.daySales.length===customersPerDay){prepareRoom('summary');return}
 if(room==='delivery'&&typeof s!=='undefined'&&pendingItems(s).length)prepareRoom(receiveRoom(departmentFor(pendingItems(s)[0])))
 if(next.length)prepareRoom(next[0])
}
async function preparePictures(room,urls){
 const pictures=new Map()
 const pending=Array.from(new Set([toolbarPath,...urls]))
 const background=await prepareRoom(room)
 pictures.set(assetPath(scenery[room]),background)
 async function loadNext(){
  while(pending.length){
   const url=pending.shift()
   const cached=activePictures.get(url)
   const image=cached&&cached.complete&&cached.naturalWidth?cached:await loadPicture(url)
   pictures.set(url,image)
  }
 }
 await Promise.all(Array.from({length:legacyLayout?2:4},loadNext))
 return pictures
}
function camera(stage,from,to){
 // Never composite two full-screen surfaces on older WebKit.
 if(legacyLayout||!canMove(stage))return
 const origin={fruit:19,veg:41,milk:62,bread:82}
 const returning=to==='map'&&origin[from]
 const focus=origin[to]||returning||(to==='scan'?22:50)
 const layer=stage.cloneNode(true)
 layer.removeAttribute('id')
 layer.className='previousRoom'
 layer.setAttribute('aria-hidden','true')
 layer.inert=true
 stage.after(layer)
 const timing={duration:returning?730:850,easing:'cubic-bezier(.32,.05,.18,1)'}
 layer.style.transformOrigin=stage.style.transformOrigin=focus+'% 38%'
 playMotion(stage,[{transform:'scale('+(returning?1.38:1.065)+')'},{transform:'scale(1)'}],timing)
 const movement=playMotion(layer,[
  {opacity:1,transform:'scale(1)'},
  {opacity:.96,offset:.27},
  {opacity:0,transform:'scale('+(returning?1.03:1.42)+')'}
 ],timing)
 return movement.then(()=>{
  layer.remove()
  stage.style.transformOrigin=''
 })
}
