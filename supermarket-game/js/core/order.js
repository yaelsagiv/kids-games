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
  wallet:60,stock:types.map(()=>10),served:0,hint:false,slots:true,history:[]}
}
function restore(state){
 if(!state||typeof state!=='object')return start()
 const validPhase=['hello','map','scan','total','pay','quiz','give','receipt','bye'].includes(state.phase)||
  Object.prototype.hasOwnProperty.call(departments,state.phase)
 const validOrder=!state.order||Array.isArray(state.order)&&state.order.length>=2&&state.order.length<=3&&
  state.order.every(id=>Number.isInteger(id)&&id>=0&&id<types.length)
 if(!validPhase||!validOrder||!Array.isArray(state.basket)||!Array.isArray(state.coins)){
  // Recover an unreadable transaction without discarding the shop balance.
  const fresh=start()
  if(Number.isInteger(state.wallet)&&state.wallet>=0)fresh.wallet=state.wallet
  if(Number.isInteger(state.served)&&state.served>=0)fresh.served=state.served
  return fresh
 }
 if(!Array.isArray(state.scan))state.scan=[]
 if(!state.order)state.order=[0,1]
 if(!state.slots)state.basket=state.basket.map((id,i)=>id+i*10)
 state.slots=true
 state.history=Array.isArray(state.history)?state.history:[]
 const stock=state.stock||[]
 state.stock=types.map((_,i)=>Number.isInteger(stock[i])?Math.max(0,stock[i]):10)
 if(state.phase==='pay'){
  state.coins=state.coins.map(v=>v==='tray'?'mat':v)
  if(count(state,'drawer')>totalOf(state))state.coins.fill('mat')
  if(count(state,'drawer')===totalOf(state))state.phase='quiz'
 }
 return state
}
function nextRound(previous){
 const stock=previous.stock.slice()
 const history=[signature(previous.order),...previous.history].slice(0,6)
 // Generate multisets once per round. Two and three units fit the existing scanner and receipt.
 function available(){
  const orders=[]
  function extend(items,first,sum){
   if(items.length>=2&&signature(items)!==history[0])orders.push(items)
   if(items.length===3)return
   for(let id=first;id<types.length;id++){
    if(sum+prices[id]>limit||items.filter(x=>x===id).length>=stock[id])continue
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
 const total=order.reduce((sum,id)=>sum+prices[id],0)
 const payments=[]
 for(let paid=total;paid<=limit;paid++)if(paid!==previous.paid||total===limit)payments.push(paid)
 const paid=previous.served%5===3?total:pick(payments)
 return Object.assign(start(paid,order),{stock,history,wallet:previous.wallet,served:previous.served})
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
 if((p==='hello'||shopping)&&action==='map')s.phase='map'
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
   for(const id of s.order)s.stock[id]--
   s.served++
  }
 }
}
if(typeof module!=='undefined')module.exports={start,restore,nextRound,change,ready,count,shoppingProgress,choices,priceOf,totalOf,types,prices,departments,limit}
