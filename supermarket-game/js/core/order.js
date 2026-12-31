const departments={fruit:[2,3],veg:[4,0],milk:[5,1,6],bread:[7,8]}
const types=['cucumber','yogurt','apple','banana','tomato','milk','cheese','bread','eggs']
const labels=['מלפפון','יוגורט','תפוח','בננה','עגבנייה','חלב','גבינה','לחם','ביצים']
const prices=[1,2,2,1,1,3,3,2,1]
const limit=10
const kind=id=>id%10
const priceOf=(state,line)=>prices[state.order[line]]
const totalOf=state=>state.order.reduce((sum,id)=>sum+prices[id],0)
const signature=items=>items.slice().sort().join(',')
const recordedOrder=state=>signature(state.order)==='0,1'
const pick=items=>items[Math.floor(Math.random()*items.length)]

function start(paid=7,order=[0,1]){
 return {paid,order,phase:'hello',basket:[],scan:[],answer:'',coins:Array(paid).fill('mat'),
  wallet:60,stock:types.map(()=>10),served:0,daySales:[],dayMissed:0,unavailable:[],managed:false,restock:types.map(()=>0),soldToday:types.map(()=>0),shipment:null,hint:false,slots:true,history:[]}
}
// The lifetime counter is independent of the three sales in a working day.
const customersPerDay=3
const shelfSize=5
function makeShipment(id,capacity,available){
 const quantity=capacity-available
 return {
  id,capacity,quantity,answered:false,
  remaining:Array.from({length:quantity},(_,index)=>index),
  slots:Array.from({length:capacity},(_,index)=>index<available)
 }
}
function newDay(previous){
 if(!previous){
  const day=start()
  day.phase='opening'
  day.shipment=makeShipment(2,shelfSize,2)
  day.stock[2]=2
  return day
 }
 const stock=previous.stock.map((have,id)=>have+previous.restock[id])
 const day=nextRound({...previous,stock,managed:true})
 day.phase='opening'
 return day
}
function missingItems(state){
 return state.stock.map((have,id)=>({id,have,missing:limit-have})).filter(item=>item.missing>0)
}
function adjustRestock(state,id,step){
 if(state.phase!=='supplies'||!Number.isInteger(id)||id<0||id>=types.length||![1,-1].includes(step))return false
 const amount=state.restock[id]+step
 if(amount<0||amount>limit-state.stock[id])return false
 state.restock[id]=amount
 return true
}
// Demand is independent of stock. Reserve only the units the shop can sell.
function allocateOrder(round,requested){
 const available=round.stock.slice()
 round.requested=requested.slice()
 round.order=[]
 round.unavailable=[]
 for(const id of requested){
  if(available[id]>0){
   available[id]--
   round.order.push(id)
  }else round.unavailable.push(id)
 }
 return round
}
function missedValue(state){
 return state.unavailable.reduce((sum,id)=>sum+prices[id],0)
}
function stockChoices(shipment){
 const first=Math.max(0,Math.min(shipment.quantity-1,shipment.capacity-2))
 return [first,first+1,first+2]
}
function answerShipment(state,value){
 if(state.phase!=='delivery'||!state.shipment||state.shipment.answered)return false
 if(value!==state.shipment.quantity){
  state.help=true
  return false
 }
 state.shipment.answered=true
 state.help=false
 state.hint=false
 return true
}
function placeStock(state,unit,slot){
 const cargo=state.shipment
 if(state.phase!=='delivery'||!cargo||!cargo.answered||!cargo.remaining.includes(unit))return false
 const dest=slot==null?cargo.slots.indexOf(false):slot
 if(!Number.isInteger(dest)||cargo.slots[dest]!==false)return false
 cargo.remaining.splice(cargo.remaining.indexOf(unit),1)
 cargo.slots[dest]=true
 state.stock[cargo.id]++
 return true
}
function validShipment(cargo){
 return cargo&&Number.isInteger(cargo.id)&&types[cargo.id]&&
  (cargo.capacity===shelfSize||cargo.capacity===10)&&
  Number.isInteger(cargo.quantity)&&cargo.quantity>0&&cargo.quantity<=cargo.capacity&&
  Array.isArray(cargo.remaining)&&new Set(cargo.remaining).size===cargo.remaining.length&&
  cargo.remaining.every(i=>Number.isInteger(i)&&i>=0&&i<cargo.quantity)&&
  Array.isArray(cargo.slots)&&cargo.slots.length===cargo.capacity&&
  cargo.slots.every(slot=>typeof slot==='boolean')&&
  cargo.slots.filter(slot=>!slot).length===cargo.remaining.length
}
function advanceDay(state,action){
 if(action==='shipment'&&state.phase==='opening'&&state.shipment){
  state.phase='delivery'
  return state
 }
 if(action==='back'&&state.phase==='delivery'){
  if(!state.shipment.remaining.length)state.shipment=null
  state.phase='opening'
  return state
 }
 if(action==='open'&&state.phase==='opening'){
  // Skipping the optional task replenishes the same stock as manual placement.
  if(state.shipment)state.stock[state.shipment.id]=state.shipment.capacity
  state.shipment=null
  state.phase='hello'
  return state
 }
 if(action==='reset'&&state.phase==='bye'){
  if(state.daySales.length<customersPerDay)return nextRound(state)
  state.phase='summary'
  return state
 }
 if(action==='plan'&&state.phase==='summary'){
  state.phase='supplies'
  return state
 }
 if(action==='reviewDay'&&state.phase==='supplies'){
  state.phase='summary'
  return state
 }
 if(action==='newDay'&&state.phase==='supplies')return newDay(state)
 return state
}
function dayIncome(state){
 return state.daySales.reduce((sum,sale)=>sum+sale,0)
}
function restore(state){
 if(!state||typeof state!=='object')return newDay()
 const validPhase=['opening','delivery','summary','supplies','hello','map','scan','total','pay','quiz','give','receipt','bye'].includes(state.phase)||
  Object.prototype.hasOwnProperty.call(departments,state.phase)
 const validOrder=!state.order||Array.isArray(state.order)&&state.order.length<=3&&(state.order.length>0||['opening','hello','bye','summary','supplies'].includes(state.phase))&&
  state.order.every(id=>Number.isInteger(id)&&id>=0&&id<types.length)
 if(!validPhase||!validOrder||!Array.isArray(state.basket)||!Array.isArray(state.coins)){
  // Recover an unreadable transaction without discarding the shop balance.
  const fresh=newDay()
  if(Number.isInteger(state.wallet)&&state.wallet>=0)fresh.wallet=state.wallet
  if(Number.isInteger(state.served)&&state.served>=0)fresh.served=state.served
  return fresh
 }
 if(!Array.isArray(state.scan))state.scan=[]
 if(!state.order)state.order=[0,1]
 if(!state.slots)state.basket=state.basket.map((id,i)=>id+i*10)
 state.slots=true
 // A pre-day save has no daily totals. Carry forward only a confirmed last sale.
 const validSales=Array.isArray(state.daySales)&&state.daySales.length<=customersPerDay&&
  state.daySales.every(value=>Number.isInteger(value)&&value>=0&&value<=limit)
 if(!validSales)state.daySales=state.phase==='bye'?[totalOf(state)]:[]

 state.history=Array.isArray(state.history)?state.history:[]
 const stock=state.stock||[]
 state.stock=types.map((_,i)=>Number.isInteger(stock[i])?Math.min(limit,Math.max(0,stock[i])):10)
 state.managed=state.managed===true
 state.restock=types.map((_,id)=>{
  const amount=state.restock&&state.restock[id]
  return Number.isInteger(amount)?Math.max(0,Math.min(limit-state.stock[id],amount)):0
 })
 if(!Number.isInteger(state.dayMissed)||state.dayMissed<0)state.dayMissed=0
 const isProduct=id=>Number.isInteger(id)&&id>=0&&id<types.length
 if(!Array.isArray(state.unavailable)||!state.unavailable.every(isProduct))state.unavailable=[]
 if(!Array.isArray(state.requested)||!state.requested.every(isProduct)||state.requested.length>3||
  signature(state.requested)!==signature(state.order.concat(state.unavailable))){
  state.requested=state.order.concat(state.unavailable)
 }
 if(!Array.isArray(state.soldToday)||state.soldToday.length!==types.length||
  !state.soldToday.every(n=>Number.isInteger(n)&&n>=0&&n<=9)){
  state.soldToday=types.map(()=>0)
  if(state.phase==='summary'||state.phase==='bye')for(const id of state.order)state.soldToday[id]++
 }
 if(state.phase==='opening'&&state.shipment===undefined&&!state.served){
  const initial=newDay()
  state.shipment=initial.shipment
 }
 const cargo=state.shipment
 if(cargo&&Array.isArray(cargo.slots)&&cargo.slots.length===shelfSize&&cargo.capacity===limit){
  cargo.slots=Array(shelfSize).fill(true).concat(cargo.slots)
 }
 if(!validShipment(state.shipment)||!['opening','delivery'].includes(state.phase)){
  state.shipment=null
  if(state.phase==='delivery')state.phase='opening'
 }else{
  // A delivery already in progress in play18 must stay playable after upgrade.
  if(typeof cargo.answered!=='boolean')cargo.answered=cargo.remaining.length<cargo.quantity
  state.stock[cargo.id]=cargo.capacity-cargo.remaining.length
 }
 if(['summary','supplies'].includes(state.phase)&&state.daySales.length!==customersPerDay){
  state.phase='opening'
  state.daySales=[]
  state.dayMissed=0
 }
 if(!state.order.length&&!state.unavailable.length){
  state.order=[0,1]
  state.requested=state.order.slice()
 }
 if(state.phase==='pay'){
  state.coins=state.coins.map(v=>v==='tray'?'mat':v)
  if(count(state,'drawer')>totalOf(state))state.coins.fill('mat')
  if(count(state,'drawer')===totalOf(state))state.phase='quiz'
 }
 return state
}
function nextRound(previous){
 const stock=previous.stock.slice()
 const history=[signature(previous.requested||previous.order),...previous.history].slice(0,6)
 // Generate multisets once per round. Two and three units fit the existing scanner and receipt.
 function available(){
  const orders=[]
  function extend(items,first,sum){
   if(items.length>=2&&signature(items)!==history[0])orders.push(items)
   if(items.length===3)return
   for(let id=first;id<types.length;id++){
    if(sum+prices[id]>limit||!previous.managed&&items.filter(x=>x===id).length>=stock[id])continue
    extend(items.concat(id),id,sum+prices[id])
   }
  }
  extend([],0,0)
  return orders
 }
 let orders=available()
 // A new practice batch starts only when the shelves cannot supply a different order.
 if(!orders.length){stock.fill(10);orders=available()}
 const fresh=orders.filter(items=>!history.includes(signature(items)))
 if(fresh.length)orders=fresh
 const size=previous.served%3===2?3:2
 const same=previous.served%4===1
 const preferred=orders.filter(items=>items.length===size&&(new Set(items).size===1)===same)
 const order=pick(preferred.length?preferred:orders)
 const round=Object.assign(start(0,order),{stock,history,wallet:previous.wallet,served:previous.served,managed:previous.managed})
 if(round.managed)allocateOrder(round,order)
 const total=totalOf(round)
 const payments=[]
 for(let paid=total;paid<=limit;paid++)if(paid!==previous.paid||total===limit)payments.push(paid)
 const paid=!total||previous.served%5===3?total:pick(payments)
 const continuing=previous.daySales.length<customersPerDay
 round.paid=paid
 round.coins=Array(paid).fill('mat')
 if(continuing){
  round.daySales=previous.daySales.slice()
  round.dayMissed=previous.dayMissed||0
  round.soldToday=previous.soldToday.slice()
 }
 return round
}
function shoppingProgress(s){
 return Array.from(new Set(s.order),id=>({
  id,product:types[id],name:labels[id],want:s.order.filter(x=>x===id).length,
  have:s.basket.filter(slot=>kind(slot)===id).length
 }))
}
function extraItem(s,index){
 const id=kind(s.basket[index])
 return s.basket.slice(0,index+1).filter(slot=>kind(slot)===id).length>s.order.filter(x=>x===id).length
}
function ready(s){
 return s.basket.length===s.order.length&&shoppingProgress(s).every(item=>item.have===item.want)
}
function count(s,place){return s.coins.filter(x=>x===place).length}
function choices(s){
 const answer=s.paid-totalOf(s)
 const first=Math.max(0,Math.min(answer-1,limit-2))
 return [first,first+1,first+2]
}
function change(s,action,n,target){
 const p=s.phase,shopping=p==='map'||!!departments[p]
 const total=totalOf(s)
 if(p==='hello'&&!s.order.length&&action==='noSale')s.phase='bye'
 if((p==='hello'&&s.order.length||shopping)&&action==='map')s.phase='map'
 if(p==='map'&&Object.prototype.hasOwnProperty.call(departments,action))s.phase=action
 if(action==='add'&&departments[p]&&Number.isInteger(n)&&n>=0&&departments[p].includes(kind(n))&&
    Math.floor(n/10)<s.stock[kind(n)]&&!s.basket.includes(n)&&s.basket.length<6){
  s.basket.push(n);s.review=false
 }
 if(shopping&&action==='remove'&&s.basket.includes(n)){
  s.basket.splice(s.basket.indexOf(n),1);s.review=false
 }
 if(shopping&&action==='checkout'){
  if(ready(s))s.phase='scan'
  else{
   s.review=true;s.help=true;s.hint=false
   if(s.basket.some((_,i)=>extraItem(s,i)))return 'אוי, יש בסל מוצר שהלקוח לא ביקש. בואו נבדוק את הסל.'
   return 'משהו חסר בסל. בואו נבדוק את הרשימה.'
  }
 }
 if(action==='scan'&&p==='scan'&&Number.isInteger(n)&&n>=0&&n<s.order.length&&!s.scan.includes(n)){
  s.scan.push(n)
  if(s.scan.length===s.order.length)s.phase='total'
 }
 if(action==='hint'){s.hint=true;s.help=false}
 if(p==='total'){
  if(action==='key'&&Number.isInteger(n)&&n>=0&&n<=9)s.answer=s.answer==='1'&&n===0?'10':String(n)
  if(action==='erase')s.answer=''
  if(action==='ok'){
   if(s.answer!==String(total)){
    s.answer='';s.help=true
    const words=['אפס','אחד','שתיים','שלוש']
    return 'נסו שוב. כמה זה '+s.scan.map(i=>words[priceOf(s,i)]).join(' ועוד ')+'?'
   }
   s.phase='pay'
  }
 }
 if((p==='pay'||p==='give')&&action==='coin'&&s.coins[n]==='mat'){
  const goal=p==='pay'?'drawer':'tray'
  if(target!==goal){s.help=true;return goal==='drawer'?'קודם נשים מטבעות בקופה':'את העודף מחזירים ללקוח'}
  s.coins[n]=goal
  if(p==='pay'&&count(s,'drawer')===total)s.phase='quiz'
  if(p==='give'&&!count(s,'mat'))s.phase='receipt'
 }
 if(p==='quiz'&&action==='choose'){
  if(n!==count(s,'mat')){s.help=true;return 'נספור שוב את המטבעות שנשארו'}
  s.phase=n===0?'receipt':'give'
 }
 if(p==='receipt'&&action==='deliver')s.phase='bye'
 if(p!==s.phase){
  s.hint=false;s.help=false
  if(s.phase==='bye'){
   s.wallet+=total
   s.daySales.push(total)
   s.dayMissed+=missedValue(s)
   for(const id of s.order){
    s.stock[id]--
    s.soldToday[id]++
   }
   s.served++
  }
 }
}
if(typeof module!=='undefined')module.exports={allocateOrder,missingItems,adjustRestock,missedValue,makeShipment,stockChoices,answerShipment,placeStock,shelfSize,newDay,advanceDay,dayIncome,customersPerDay,start,restore,nextRound,change,ready,count,shoppingProgress,choices,priceOf,totalOf,types,prices,departments,limit}
