function equation(state){
 const prices=state.scan.map(index=>priceOf(state,index)).join(' + ')
 return state.phase==='total'?prices+' = '+(state.answer||'?'):prices
}
function receipt(state){
 const price=value=>'<span class="receiptPrice">'+pic('coin')+value+'</span>'
 const rows=state.scan.map(index=>'<div>'+pic(types[state.order[index]])+price(priceOf(state,index))+'</div>')
 const total=totalOf(state)
 const label=state.scan.map(index=>labels[state.order[index]]+', '+coinWords(priceOf(state,index))).join('. ')
 const paper='<span class="paper'+(state.order.length===3?' three':'')+'"><span class="brand">'+visitorPic(visitorIndex(state))+shopText('קבלה')+'</span>'+
  rows.join('')+'<div><span class="totalLabel">'+shopText('סה')+'״'+shopText('כ')+'</span>'+price(total)+'</div></span>'

 return btn('deliver','מסירת קבלה. '+label+'. סך הכל '+total+' מטבעות',paper,'receipt')
}
function scanSlot(state,i){
 const three=state.order.length===3
 return loc(three?46+i*5.3:47+i*7,26,three?6.3:8,13)
}
async function advanceBelt(positions){
 const belt=$('.belt')
 if(!canMove(belt))return
 const slides=[]
 for(const item of stage.querySelectorAll('[data-a=scan]')){
  const previous=positions.get(item.dataset.n)
  if(!previous)continue
  const dx=previous.left-item.getBoundingClientRect().left
  if(dx>0)slides.push([item,dx])
 }
 if(!slides.length)return
 belt.classList.add('advancing')
 const options={duration:420,easing:'ease-in-out'}
 try{
  await Promise.all(slides.map(([item,dx])=>playMotion(item,[
   {transform:'translateX('+dx+'px)'},{transform:'none'}
  ],options)))
 }finally{belt.classList.remove('advancing')}
}
async function scanItem(button,from,i){
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 const scanner=$('.scanner')
 const area=stage.getBoundingClientRect()
 const item=button.querySelector('img').cloneNode()
 item.className='reading'
 stage.append(item)
 const left=from.left+from.width/2-area.left
 const top=from.top+from.height/2-area.top
 // Animate only the product's transform, so each frame avoids a layout pass.
 const at=(x,y,scale)=>({
  transform:'translate(-50%,-50%) translate('+(x-area.width*.5)+'px,'+(y-area.height*.61)+'px) scale('+scale+')'
 })
 button.style.visibility='hidden'
 const move=async(frames,duration)=>{
  if(!reduced)await playMotion(item,frames,{duration,fill:'forwards',easing:'ease-in-out'})
 }
 const center=at(area.width*.5,area.height*.61,1.18)
 try{
  await move([at(left,top,1),center],left>area.width*.67?430:150)
  scanner.classList.add('readingNow')
  beep(1320)
  if(!reduced)setTimeout(()=>{if(scanner.isConnected&&!document.hidden)beep(1760)},85)
  const price=document.createElement('div')
  price.className='pricePop'
  price.innerHTML=pic('coin')+priceOf(s,i)
  scanner.append(price)
  await move([center,center],480)
  scanner.classList.remove('readingNow')
  await move([center,at(area.width*.5,area.height*.41,.94),at(area.width*(s.order.length===3 ? .4915+.053*i : .51+.07*i),area.height*.33,.64)],350)
 }finally{
  item.remove()
  scanner.textContent=''
  scanner.classList.remove('readingNow')
  button.style.visibility=''
 }
}

function printReceipt(){
 const paper=$('.receipt')
 if(!canMove(paper))return
 // The paper slides through a clipped window instead of animating clip-path.
 paper.style.overflow='hidden'
 playMotion(paper.firstElementChild,[
  {transform:'translateY(100%)'},{transform:'translateY(0)'}
 ],{duration:950,easing:'ease-out'}).then(()=>{paper.style.overflow=''})
 for(let tick=0;tick<7;tick++){
  setTimeout(()=>{
   if(paper.isConnected&&s.phase==='receipt'&&!document.hidden)beep(230+tick%2*60)
  },tick*110)
 }
}
function customerBasket(state){
 const rim='<div class="customerRim"></div>'
 if(!visitorIndex(state)&&recordedOrder(state))return rim
 const goods=state.order.map(id=>pic(types[id])).join('')
 return '<div class="emptyBasket"></div><div class="customerGoods">'+goods+'</div>'+rim
}
function receiptStub(){
 return '<div class="basketReceipt" role="img" aria-label="קבלה בסל"></div>'
}
async function handOver(paper){
 const motion=canMove(paper)
 if(motion){
  finishMotion(paper.firstElementChild)
  paper.style.overflow=''
  const destination=visitorIndex(s)?'translate(38rem,-9.6rem) rotate(9deg) scale(.25)':'translate(41.3rem,-9.6rem) rotate(9deg) scale(.25)'
  await playMotion(paper,[
   {transform:'rotate(-4deg)'},
   {transform:'translate(23rem,-13rem) rotate(6deg) scale(.65)',offset:.52},
   {transform:destination}
  ],{duration:800,easing:'ease-in-out',fill:'forwards'})
 }
 paper.remove()
 stage.insertAdjacentHTML('beforeend',receiptStub())
 if(motion){
  await playMotion(stage.querySelector('.basketReceipt'),[
   {transform:'translateY(-3rem) rotate(9deg)'},{transform:'rotate(9deg)'}
  ],{duration:330,easing:'ease-out'})
 }
 if(motion)await new Promise(resolve=>setTimeout(resolve,legacyLayout?280:650))
}
async function creditShop(balance,count){
 const tag=$('.tag')
 if(!canMove(tag))return
 const value=tag.querySelector('span')
 const target=tag.querySelector('img').getBoundingClientRect()
 value.textContent=balance-count
 const flights=Array.from({length:count},async(_,index)=>{
  const coin=tag.querySelector('img').cloneNode()
  coin.className='earning'
  stage.append(coin)
  const start=coin.getBoundingClientRect()
  const dx=target.left+target.width/2-start.left-start.width/2
  const dy=target.top+target.height/2-start.top-start.height/2
  await playMotion(coin,[
   {transform:'translate(0,0) scale(.6)',opacity:0},
   {transform:'translate(15rem,-15rem) scale(1.12)',opacity:1,offset:.32},
   {transform:'translate('+dx+'px,'+dy+'px) scale(.85)',opacity:1}
  ],{delay:index*Math.min(230,650/count),duration:680,fill:'both',easing:'ease-in-out'})

  coin.remove()
  if(!tag.isConnected)return
  value.textContent=balance-count+index+1
  playMotion(tag,[{transform:'scale(1)'},{transform:'scale(1.08)'},{transform:'scale(1)'}],{duration:190})
  if(!document.hidden)beep(640+index*155)
 })
 await Promise.all(flights)
 value.textContent=balance
}
