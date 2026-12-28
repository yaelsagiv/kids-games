const departments={fruit:[2,3],veg:[4,0],milk:[5,1,6],bread:[7,8]}
const types=['cucumber','yogurt','apple','banana','tomato','milk','cheese','bread','eggs']
const labels=['מלפפון','יוגורט','תפוח','בננה','עגבנייה','חלב','גבינה','לחם','ביצים']
const kind=id=>id%10
const goods=['cucumber','yogurt'], names=['מלפפון','יוגורט']
function start(paid=7){return {paid,phase:'hello',basket:[],scan:[],answer:'',coins:Array(paid).fill('mat'),wallet:60,stock:[10,10],served:0,hint:false}}
function shoppingProgress(s){
 return goods.map((product,i)=>({
  product,name:names[i],want:1,have:s.basket.filter(id=>kind(id)===i).length
 }))
}
function ready(s){
 const items=shoppingProgress(s)
 return items.every(item=>item.have===item.want)&&s.basket.length===items.reduce((sum,item)=>sum+item.want,0)
}
function count(s,place){return s.coins.filter(x=>x===place).length}
function change(s,action,n,target){
 const p=s.phase, shopping=p==='map'||!!departments[p]
 if((p==='hello'||shopping)&&action==='map')s.phase='map'
 if(p==='map'&&Object.prototype.hasOwnProperty.call(departments,action))s.phase=action
 if(action==='add'&&departments[p]&&departments[p].includes(kind(n))&&Number.isInteger(n)&&n>=0&&n<100&&!s.basket.includes(n)&&s.basket.length<6){
  s.basket.push(n);s.review=false
 }
 if(shopping&&action==='remove'&&s.basket.includes(n)){
  s.basket.splice(s.basket.indexOf(n),1);s.review=false
 }
 if(shopping&&action==='checkout'){
  if(ready(s))s.phase='scan'
  else{
   s.review=true;s.help=true;s.hint=false
   if(s.basket.some((id,i)=>kind(id)>1||s.basket.slice(0,i).some(other=>kind(other)===kind(id))))return 'אוי, יש בסל מוצר שהלקוח לא ביקש. בואו נבדוק את הסל.'
   return 'משהו חסר בסל. בואו נבדוק את הרשימה.'
  }
 }
 if(action==='scan'&&p==='scan'&&[0,1].includes(n)&&!s.scan.includes(n)){
   s.scan.push(n)
   if(s.scan.length===2)s.phase='total'
 }
 if(action==='hint'){s.hint=true;s.help=false}
 if(p==='total'){
  if(action==='key')s.answer=s.answer==='1'&&n===0?'10':String(n)
  if(action==='erase')s.answer=''
  if(action==='ok'){
    if(s.answer!=='3'){s.answer='';s.help=true;return s.scan[0]===1?'נסו שוב. כמה זה שתיים ועוד אחד?':'נסו שוב. כמה זה אחד ועוד שתיים?'}
    s.phase='pay'
  }
 }

 if((p==='pay'||p==='give')&&action==='coin'&&s.coins[n]==='mat'){
  const goal=p==='pay'?'drawer':'tray'
  if(target!==goal){s.help=true;return goal==='drawer'?'קודם נשים מטבעות בקופה':'את העודף מחזירים ללקוח'}
  s.coins[n]=goal
  if(p==='pay'&&count(s,'drawer')===3)s.phase='quiz'
  if(p==='give'&&!count(s,'mat'))s.phase='receipt'
 }
 if(p==='quiz'&&action==='choose'){
  if(n!==count(s,'mat')){s.help=true;return 'נספור שוב את המטבעות שנשארו'}
  s.phase=n===0?'receipt':'give'
 }
 if(p==='receipt'&&action==='deliver')s.phase='bye'
 if(p!==s.phase){
  s.hint=false;s.help=false
  if(s.phase==='bye'){s.wallet+=3;s.stock=s.stock.map(x=>x-1);s.served++}
 }
}
if(typeof module!=='undefined')module.exports={start,change,ready,count,shoppingProgress}
