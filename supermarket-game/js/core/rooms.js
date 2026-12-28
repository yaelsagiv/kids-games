const scenery={hello:'shop.webp',map:'map.png',fruit:'fruit.png',bread:'bread.png',veg:'veg.png',milk:'3.png',scan:'0.png',total:'0.png',pay:'1.png',quiz:'1.png',give:'1.png',receipt:'1.png',bye:'4.png'}
const nextRooms={hello:['map'],map:['veg','milk','fruit','bread','scan'],veg:['map','scan'],milk:['map','scan'],bread:['map','scan'],fruit:['map','scan'],scan:['pay'],pay:['bye'],bye:['hello']}
// Older Safari needs PNG artwork and cannot use container query units.
const legacyLayout=typeof CSS!=='undefined'&&!CSS.supports('width','1cqw')
function assetPath(file){
 if(legacyLayout&&file.endsWith('.webp'))return 'assets/legacy/'+file.replace('.webp','.png')
 return 'assets/'+file
}
const frames=new Map()
function prepareRoom(room){
 const file=scenery[room]
 if(frames.has(file))return frames.get(file)
 const image=new Image()
 const loaded=new Promise((resolve,reject)=>{
  const timeout=setTimeout(reject,8000)
  image.onerror=()=>{clearTimeout(timeout);reject()}
  image.onload=async()=>{
   try{if(image.decode)await image.decode();resolve(image)}catch{reject()}finally{clearTimeout(timeout)}
  }
  image.src=assetPath(file)
 })
 frames.set(file,loaded)
 loaded.catch(()=>frames.delete(file))
 return loaded
}
function warmRooms(room){
 for(const next of nextRooms[room]||[])prepareRoom(next)
}
function camera(stage,from,to){
 if(matchMedia('(prefers-reduced-motion: reduce)').matches||!stage.animate)return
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
 stage.animate([{transform:'scale('+(returning?1.38:1.065)+')'},{transform:'scale(1)'}],timing)
 const movement=layer.animate([
  {opacity:1,transform:'scale(1)'},
  {opacity:.96,offset:.27},
  {opacity:0,transform:'scale('+(returning?1.03:1.42)+')'}
 ],timing)
 return movement.finished.catch(()=>{}).finally(()=>{
  layer.remove()

  stage.style.transformOrigin=''
 })
}
