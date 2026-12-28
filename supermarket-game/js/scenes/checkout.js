function equation(state){
 const prices=state.scan.map(index=>index+1).join(' + ')
 return state.phase==='total'?prices+' = '+(state.answer||'?'):prices
}
function receipt(state){
 const price=value=>'<span class="receiptPrice">'+pic('coin')+value+'</span>'
 const rows=state.scan.map(index=>'<div>'+pic(goods[index])+price(index+1)+'</div>')
 const total=state.scan.reduce((sum,index)=>sum+index+1,0)
 const label=state.scan.map(index=>names[index]+', '+(index===0?'מטבע אחד':'שני מטבעות')).join('. ')
 const paper='<span class="paper"><span class="brand">'+pic('triceratops')+shopText('קבלה')+'</span>'+
  rows.join('')+'<div><span class="totalLabel">'+shopText('סה')+'״'+shopText('כ')+'</span>'+price(total)+'</div></span>'

 return btn('deliver','מסירת קבלה. '+label+'. סך הכל '+total+' מטבעות',paper,'receipt')
}
async function scanItem(button,from,i){
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 const scanner=$('.scanner')
 const area=stage.getBoundingClientRect()
 const item=button.querySelector('img').cloneNode()
 item.className='reading'
 stage.append(item)
 const left=(from.left+from.width/2-area.left)*100/area.width
 const top=(from.top+from.height/2-area.top)*100/area.height
 button.style.visibility='hidden'
 const move=async(frames,duration)=>{
  if(!reduced&&item.animate)await item.animate(frames,{duration,fill:'forwards',easing:'ease-in-out'}).finished.catch(()=>{})
 }
 const center={left:'50%',top:'61%',transform:'translate(-50%,-50%) scale(1.18)'}
 try{
  await move([{left:left+'%',top:top+'%',transform:'translate(-50%,-50%)'},center],left>67?430:150)
  scanner.classList.add('readingNow')
  beep(1320)
  if(!reduced)setTimeout(()=>{if(scanner.isConnected&&!document.hidden)beep(1760)},85)
  const price=document.createElement('div')
  price.className='pricePop'
  price.innerHTML=pic('coin')+(i+1)
  scanner.append(price)
  await move([center,center],480)
  scanner.classList.remove('readingNow')
  await move([center,{left:'50%',top:'41%',transform:'translate(-50%,-50%) scale(.94)'},{left:(51+7*i)+'%',top:'33%',transform:'translate(-50%,-50%) scale(.64)'}],350)
 }finally{
  item.remove()
  scanner.textContent=''
  scanner.classList.remove('readingNow')
  button.style.visibility=''
 }
}

function printReceipt(){
 const paper=$('.receipt')
 if(!paper||!paper.animate||matchMedia('(prefers-reduced-motion: reduce)').matches)return
 const print=paper.animate([
  {clipPath:'inset(0 0 100%)',transform:'translateY(100%) rotate(0deg)'},
  {clipPath:'inset(0 0 0)',transform:'translateY(0) rotate(-4deg)'}
 ],{duration:950,easing:'ease-out'})
 for(let tick=0;tick<7;tick++){
  setTimeout(()=>{
   if(paper.isConnected&&s.phase==='receipt'&&!document.hidden)beep(230+tick%2*60)
  },tick*110)
 }
 print.finished.catch(()=>{})
}
function receiptStub(){
 return '<div class="basketReceipt" role="img" aria-label="קבלה בסל"></div><div class="customerRim"></div>'
}
async function handOver(paper){
 const motion=paper.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches
 if(motion){
  for(const animation of paper.getAnimations())animation.finish()
  const delivery=paper.animate([
   {transform:'rotate(-4deg)'},
   {transform:'translate(23rem,-13rem) rotate(6deg) scale(.65)',offset:.52},
   {transform:'translate(41.3rem,-9.6rem) rotate(9deg) scale(.25)'}
  ],{duration:800,easing:'ease-in-out',fill:'forwards'})
  await delivery.finished.catch(()=>{})
 }
 paper.remove()
 stage.insertAdjacentHTML('beforeend',receiptStub())
 if(motion){
  const tuck=stage.querySelector('.basketReceipt').animate([
   {transform:'translateY(-3rem) rotate(9deg)'},{transform:'rotate(9deg)'}
  ],{duration:330,easing:'ease-out'})
  await tuck.finished.catch(()=>{})
 }
 await new Promise(resolve=>setTimeout(resolve,650))
}
async function creditShop(balance){
 const tag=$('.tag')
 if(!tag||!tag.animate||matchMedia('(prefers-reduced-motion: reduce)').matches)return
 const value=tag.querySelector('span')
 const target=tag.querySelector('img').getBoundingClientRect()
 const area=stage.getBoundingClientRect()
 const count=3
 value.textContent=balance-count
 const flights=Array.from({length:count},async(_,index)=>{
  const coin=tag.querySelector('img').cloneNode()
  coin.className='earning'
  stage.append(coin)
  const start=coin.getBoundingClientRect()
  const dx=target.left+target.width/2-start.left-start.width/2
  const dy=target.top+target.height/2-start.top-start.height/2
  const motion=coin.animate([
   {transform:'translate(0,0) scale(.6)',opacity:0},
   {transform:'translate(15rem,-15rem) scale(1.12)',opacity:1,offset:.32},
   {transform:'translate('+dx+'px,'+dy+'px) scale(.85)',opacity:1}
  ],{delay:index*230,duration:680,fill:'both',easing:'ease-in-out'})
  await motion.finished.catch(()=>{})
  coin.remove()
  value.textContent=balance-count+index+1
  tag.animate([{scale:1},{scale:1.08},{scale:1}],{duration:190})
  if(!document.hidden)beep(640+index*155)
 })
 await Promise.all(flights)
 value.textContent=balance
}
