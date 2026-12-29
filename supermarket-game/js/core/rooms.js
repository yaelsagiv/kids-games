const scenery={hello:'shop.webp',map:'map.png',fruit:'fruit.png',bread:'bread.png',veg:'veg.png',milk:'3.png',scan:'0.png',total:'0.png',pay:'1.png',quiz:'1.png',give:'1.png',receipt:'1.png',bye:'4.png'}
const nextRooms={hello:['map'],map:['veg','milk','fruit','bread','scan'],veg:['map','scan'],milk:['map','scan'],bread:['map','scan'],fruit:['map','scan'],scan:['pay'],pay:['bye'],bye:['hello']}
// Older Safari needs PNG artwork and cannot use container query units.
const legacyLayout=typeof CSS!=='undefined'&&!CSS.supports('width','1cqw')
function assetPath(file){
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
const roomFrames=new Map()
function prepareRoom(room){
 const file=scenery[room]
 if(roomFrames.has(file))return roomFrames.get(file)
 const image=new Image()
 const loaded=new Promise((resolve,reject)=>{
  const timeout=setTimeout(reject,8000)
  image.onerror=()=>{clearTimeout(timeout);reject()}
  image.onload=async()=>{
   try{if(!legacyLayout&&image.decode)await image.decode();resolve(legacyLayout?true:image)}catch(error){reject(error)}finally{clearTimeout(timeout)}
  }
  image.src=assetPath(file)
 })
 roomFrames.set(file,loaded)
 loaded.catch(()=>roomFrames.delete(file))
 return loaded
}
function warmRooms(room){
 const rooms=nextRooms[room]||[]
 // Avoid decoding four large backgrounds at once on older iPads.
 if(legacyLayout)return
 for(const next of rooms)prepareRoom(next)
}
function camera(stage,from,to){
 if(!canMove(stage))return
 const origin={fruit:19,veg:41,milk:62,bread:82}
 const returning=to==='map'&&origin[from]
 const focus=origin[to]||returning||(to==='scan'?22:50)
 const layer=stage.cloneNode(!legacyLayout)
 layer.removeAttribute('id')
 layer.className='previousRoom'
 layer.setAttribute('aria-hidden','true')
 layer.inert=true
 stage.after(layer)
 const timing={duration:legacyLayout?(returning?480:570):(returning?730:850),easing:'cubic-bezier(.32,.05,.18,1)'}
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
