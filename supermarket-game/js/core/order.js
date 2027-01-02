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
 return {paid,order,customers:[0,1,2],phase:'hello',basket:[],scan:[],answer:'',coins:Array(paid).fill('mat'),
  wallet:60,stock:types.map(()=>10),served:0,daySales:[],receipts:[],shortages:[],dayMissed:0,unavailable:[],managed:false,restock:types.map(()=>0),reserved:types.map(()=>[]),soldToday:types.map(()=>0),hint:false,slots:true,history:[]}
}
// The lifetime counter is independent of the three sales in a working day.
const customersPerDay=3
const customerNames=['triceratops','stegosaurus','fox','porcupine','giraffe','turtle']
function drawCustomers(){
 const pool=customerNames.map((_,index)=>index)
 const selected=[]
 while(selected.length<customersPerDay){
  const index=Math.floor(Math.random()*pool.length)
  selected.push(pool.splice(index,1)[0])
 }
 return selected
}
function validCustomers(ids){
 return Array.isArray(ids)&&ids.length===customersPerDay&&new Set(ids).size===customersPerDay&&
  ids.every(id=>Number.isInteger(id)&&id>=0&&id<customerNames.length)
}
const shelfSize=5
const departmentFor=id=>Object.keys(departments).find(room=>departments[room].includes(id))
const planRoom=room=>'plan-'+room
const receiveRoom=room=>'receive-'+room
const isPlan=phase=>phase.startsWith('plan-')
const isReceiving=phase=>phase.startsWith('receive-')
const pendingItems=state=>types.map((_,id)=>id).filter(id=>state.restock[id]>0)
// The cart is separate from the shelves until the child brings it inside.
const pageSize=3
const crateCapacity=3
function deliveryCrates(state){
 const received=types.map(()=>0)
 let priorCount=0
 while(state.cargoSlots&&state.cargoSlots[priorCount]===-1){
  received[state.cargo[priorCount]]++
  priorCount++
 }
 const items=pendingItems(state)
 const slots=[null,null]
 let page=0
 let waiting=[]
 function fillCrates(){
  const ids=items.slice(page*pageSize,(page+1)*pageSize)
  for(const id of ids){
   for(let count=state.restock[id]-received[id];count>0;count-=crateCapacity){
    waiting.push({id,count:Math.min(crateCapacity,count)})
   }
  }
  slots[0]=waiting.shift()||null
  slots[1]=waiting.shift()||null
 }
 while((page+1)*pageSize<items.length&&items.slice(page*pageSize,(page+1)*pageSize).every(id=>received[id]===state.restock[id]))page++
 fillCrates()
 // Replay the actual crate selections so reloading preserves both positions.
 for(const [index,id] of (state.cargo||[]).entries()){
  if(index<priorCount)continue
  const slot=state.cargoSlots&&state.cargoSlots[index]
  const crate=slots[slot]
  if(!crate||crate.id!==id)break
  received[id]++
  if(--crate.count===0)slots[slot]=waiting.shift()||null
  if(!slots[0]&&!slots[1]&&(page+1)*pageSize<items.length){
   page++
   fillCrates()
  }
 }
 return {received,page,slots,crates:slots.map(crate=>crate?crate.id:undefined)}
}
function takeCargo(state,id,slot){
 if(state.phase!=='delivery'||!Number.isInteger(id))return 0
 const {slots,crates}=deliveryCrates(state)
 if(slot===undefined)slot=crates.indexOf(id)
 const crate=slots[slot]
 if(!crate||crate.id!==id)return 0
 if(!state.cargo)state.cargo=[]
 if(!state.cargoSlots)state.cargoSlots=[]
 state.cargo.push(id)
 state.cargoSlots.push(slot)
 return 1
}
function newDay(previous){
 if(!previous)previous={...start(0,[]),customers:drawCustomers()}
 // Prepare the first visitor only after the ordered units have reached their shelves.
 const day=nextRound({...previous,managed:true})
 day.phase='opening'
 return day
}
function missingItems(state){
 return state.stock.map((have,id)=>({id,have,missing:limit-have})).filter(item=>item.missing>0)
}
function adjustRestock(state,id,step,slot){
 if(!isPlan(state.phase)||state.phase!==planRoom(departmentFor(id))||!Number.isInteger(id)||id<0||id>=types.length||![1,-1].includes(step))return false
 const amount=state.restock[id]+step
 if(amount<0||amount>limit-state.stock[id])return false
 const slots=state.reserved[id]
 if(slot===undefined)slot=step===1?state.stock[id]+amount-1:slots[slots.length-1]
 if(!Number.isInteger(slot)||slot<state.stock[id]||slot>=limit||slots.includes(slot)!==(step===-1))return false
 if(step===1)slots.push(slot)
 else slots.splice(slots.indexOf(slot),1)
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
function receiveNext(state){
 const id=pendingItems(state)[0]
 if(id===undefined)return newDay(state)
 state.phase=receiveRoom(departmentFor(id))
 return state
}
function receiveUnit(state,id){
 if(!isReceiving(state.phase)||state.phase!==receiveRoom(departmentFor(id))||
    !state.restock[id]||state.stock[id]>=limit)return false
 state.stock[id]++
 state.restock[id]--
 state.reserved[id]=Array.from({length:state.restock[id]},(_,i)=>state.stock[id]+i)
 return true
}
function chooseProduct(state,id){
 if(!Number.isInteger(id)||!types[id]||state.stock[id]>=limit)return
 state.focus=id
 state.phase=planRoom(departmentFor(id))
 state.hint=false
}
function advanceDay(state,action,id){
 const phase=state.phase
 if(phase==='opening'&&action==='open')state.phase='hello'
 if(phase==='bye'&&action==='reset'){
  if(state.daySales.length<customersPerDay)return nextRound(state)
  state.phase='summary'
 }
 if(phase==='summary'&&action==='plan')state.phase='supplies'
 if(phase==='supplies'||isPlan(phase)){
  if(action==='selectProduct')chooseProduct(state,id)
  if(action==='departments')state.phase='supplies'
  if(action==='reviewOrder')state.phase=pendingItems(state).length?'dispatch':'evening'
 }
 if(phase==='dispatch'&&action==='editOrder')state.phase='supplies'
 if(phase==='dispatch'&&action==='send')state.phase='evening'
 if(phase==='evening'&&action==='closeShop')state.phase='closed'
 if(phase==='closed'&&action==='newDay'){
  if(!pendingItems(state).length)return newDay(state)
  state.phase='delivery'
  state.cargo=[]
  state.cargoSlots=[]
 }
 if(phase==='delivery'&&action==='unload'&&state.cargo&&state.cargo.length===state.restock.reduce((sum,n)=>sum+n,0)){
  delete state.cargo
  delete state.cargoSlots
  return receiveNext(state)
 }
 if(isReceiving(phase)&&action==='received'&&!departments[phase.slice(8)].some(i=>state.restock[i]))return receiveNext(state)
 if(phase!==state.phase)state.hint=false
 return state
}
function dayIncome(state){
 return state.daySales.reduce((sum,sale)=>sum+sale,0)
}
function restore(state){
 if(!state||typeof state!=='object')return newDay()
 const phase=typeof state.phase==='string'?state.phase:''
 const dayPhase=['opening','arrival','delivery','summary','supplies','dispatch','evening','closed','paused'].includes(phase)||
  (isPlan(phase)||isReceiving(phase))&&Object.prototype.hasOwnProperty.call(departments,phase.split('-')[1])
 const validPhase=dayPhase||['hello','map','scan','total','pay','quiz','give','receipt','bye'].includes(phase)||
  Object.prototype.hasOwnProperty.call(departments,phase)
 const validOrder=!state.order||Array.isArray(state.order)&&state.order.length<=3&&(state.order.length>0||dayPhase||['hello','bye'].includes(phase))&&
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

 // Preserve the original lineup for a day already underway in play25.
 if(!validCustomers(state.customers))state.customers=[0,1,2]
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
 // Old saves contain only the amounts. Never invent missing receipt lines.
 const receipts=Array.isArray(state.receipts)?state.receipts:[]
 state.receipts=state.daySales.map((total,i)=>{
  const lines=receipts[i]
  return Array.isArray(lines)&&lines.length<=3&&lines.every(isProduct)&&totalOf({order:lines})===total?lines:null
 })
 state.shortages=Array.isArray(state.shortages)?Array.from(new Set(state.shortages.filter(isProduct))):[]
 if(!state.shortages.length&&state.dayMissed&&state.phase!=='hello')state.shortages=Array.from(new Set(state.unavailable))
 // A play20 shipment may already have been partly put on the shelf.
 const cargo=state.shipment
 if(cargo&&isProduct(cargo.id)&&Array.isArray(cargo.remaining)&&['opening','delivery'].includes(phase)){
  state.restock[cargo.id]=Math.min(limit-state.stock[cargo.id],cargo.remaining.length)
  if(state.restock[cargo.id])state.phase=phase==='delivery'?'delivery':'arrival'
 }
 delete state.shipment
 const reserved=state.reserved||[]
 state.reserved=types.map((_,id)=>{
  const slots=reserved[id]
  if(Array.isArray(slots)&&slots.length===state.restock[id]&&new Set(slots).size===slots.length&&
    slots.every(n=>Number.isInteger(n)&&n>=state.stock[id]&&n<limit))return slots
  return Array.from({length:state.restock[id]},(_,i)=>state.stock[id]+i)
 })
 if(isPlan(state.phase)&&(!isProduct(state.focus)||state.phase!==planRoom(departmentFor(state.focus))||state.stock[state.focus]===limit))state.phase='supplies'
 if(state.phase==='dispatch'&&!pendingItems(state).length)state.phase='evening'
 if(state.phase==='paused')state.phase='closed'
 if(state.phase==='arrival')state.phase='delivery'
 if(state.phase==='delivery'){
  const saved=Array.isArray(state.cargo)?state.cargo:[]
  const slots=state.cargoSlots
  state.cargo=[]
  state.cargoSlots=[]
  // play24 saved only product IDs. Keep those units as an already unloaded prefix.
  const counts=types.map(()=>0)
  for(const [index,id] of saved.entries()){
   if(!isProduct(id)||counts[id]>=state.restock[id])continue
   if(!slots||slots[index]===-1){
    state.cargo.push(id)
    state.cargoSlots.push(-1)
   }else if(!takeCargo(state,id,slots[index]))break
   counts[id]++
  }
 }
 if(state.phase==='delivery'&&!pendingItems(state).length)state.phase='opening'
 if(isReceiving(state.phase)&&!departments[state.phase.slice(8)].some(id=>state.restock[id]))return receiveNext(state)
 if(!state.order.length&&!state.unavailable.length&&state.phase!=='bye'){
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
 const last=previous.requested||previous.order
 const history=last.length?[signature(last),...previous.history].slice(0,6):[]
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
 // Draw from every eligible combination, including the first order.
 const order=pick(orders)
 const round=Object.assign(start(0,order),{stock,history,wallet:previous.wallet,served:previous.served,managed:previous.managed})
 if(round.managed)allocateOrder(round,order)
 const total=totalOf(round)
 const payments=[]
 for(let paid=total;paid<=limit;paid++)if(paid!==previous.paid||total===limit)payments.push(paid)
 const paid=!total||previous.served%5===3?total:pick(payments)
 const continuing=previous.daySales.length<customersPerDay
 round.customers=continuing&&validCustomers(previous.customers)?previous.customers.slice():drawCustomers()
 round.paid=paid
 round.coins=Array(paid).fill('mat')
 if(continuing){
  round.daySales=previous.daySales.slice()
  round.receipts=previous.receipts.slice()
  round.shortages=previous.shortages.slice()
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
const correctTotal=s=>s.answer===String(totalOf(s))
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
   if(s.basket.some((_,i)=>extraItem(s,i)))return 'בוא נבדוק את הסל.'
   return 'בוא נבדוק את הרשימה.'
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
   if(!correctTotal(s)){
    s.answer='';s.help=true
    return 'בוא נספור יחד!'
   }
   s.phase='pay'
  }
 }
 if((p==='pay'||p==='give')&&action==='coin'&&s.coins[n]==='mat'){
  const goal=p==='pay'?'drawer':'tray'
  if(target!==goal){s.help=true;return goal==='drawer'?'קודם לקופה.':'העודף למגש.'}
  s.coins[n]=goal
  if(p==='pay'&&count(s,'drawer')===total)s.phase='quiz'
  if(p==='give'&&!count(s,'mat'))s.phase='receipt'
 }
 if(p==='quiz'&&action==='choose'){
  if(n!==count(s,'mat')){s.help=true;return 'בוא נספור שוב.'}
  s.phase=n===0?'receipt':'give'
 }
 if(p==='receipt'&&action==='deliver')s.phase='bye'
 if(p!==s.phase){
  s.hint=false;s.help=false
  if(s.phase==='bye'){
   s.wallet+=total
   s.daySales.push(total)
   s.receipts.push(s.order.slice())
   s.shortages=Array.from(new Set(s.shortages.concat(s.unavailable)))
   s.dayMissed+=missedValue(s)
   for(const id of s.order){
    s.stock[id]--
    s.soldToday[id]++
   }
   s.served++
  }
 }
}
if(typeof module!=='undefined')module.exports={customerNames,drawCustomers,deliveryCrates,takeCargo,allocateOrder,missingItems,adjustRestock,missedValue,departmentFor,planRoom,receiveRoom,receiveUnit,pendingItems,shelfSize,newDay,advanceDay,dayIncome,customersPerDay,start,restore,nextRound,change,ready,count,shoppingProgress,choices,priceOf,totalOf,types,prices,departments,limit}
