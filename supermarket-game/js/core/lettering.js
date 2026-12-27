// Rounded Hebrew display lettering. Coordinates are relative to a 40-unit body.
const shopLetters={
 'א':[39,'M4 3L35 37M4 37V26Q4 18 12 14M35 3V11Q35 20 27 23'],
 'ב':[37,'M5 3H20Q30 3 30 14V36M3 37H35'],
 'ג':[28,'M8 3H16L24 37M19 21L4 37'],
 'ד':[36,'M3 3H33M27 4V37'],
 'ה':[39,'M4 3H23Q35 3 35 15V37M5 21V37'],
 'ו':[11,'M5 3V37'],
 'ז':[25,'M3 3H22M14 4Q9 14 15 37'],
 'ח':[39,'M4 37V3H23Q35 3 35 15V37'],
 'ט':[40,'M4 3V22Q4 37 20 37Q36 37 36 21V13Q36 2 25 3H21'],
 'י':[12,'M6 3V15'],
 'כ':[34,'M4 3H15Q30 3 30 20T15 37H4'],
 'ך':[34,'M3 3H20Q30 3 30 14V52'],
 'ל':[34,'M4 -10V3H30V8C30 21 15 22 15 37'],
 'מ':[42,'M4 37L9 16Q12 2 24 3Q38 3 38 17V37H21M4 3L10 13'],
 'ם':[40,'M4 3H24Q36 3 36 15V37H4Z'],
 'נ':[25,'M9 3H15Q21 3 21 12V37H3'],
 'ן':[11,'M5 3V52'],
 'ס':[40,'M4 3H23Q36 3 36 19Q36 37 20 37Q4 37 4 20Z'],
 'ע':[39,'M5 3L13 32M35 3L32 20Q30 32 19 34L4 38'],
 'פ':[39,'M14 20H5V3H22Q35 3 35 20Q35 37 21 37H5'],
 'ף':[38,'M13 20H4V3H21Q34 3 34 17V52'],
 'צ':[37,'M4 3L33 37H4M33 3Q33 18 20 21'],
 'ץ':[37,'M4 3L28 28V52M33 3Q33 18 20 21'],
 'ק':[39,'M4 3H35V9C35 23 24 23 24 37M5 21V52'],
 'ר':[34,'M3 3H16Q30 3 30 17V37'],
 'ש':[48,'M4 3V22Q4 37 21 37H25Q44 37 44 19V3M24 3V11Q24 23 6 23'],
 'ת':[43,'M4 3H25Q39 3 39 16V37M10 5V37H2'],
 '?':[30,'M3 5Q6 -1 15 -1Q27 -1 27 9C27 18 15 16 15 24M15 37V37.1'],
 ' ':[15,'']
}
function shopText(text){
 const shapes=Array.from(text,ch=>shopLetters[ch])
 if(shapes.some(g=>!g))return text
 let x=4
 const paths=shapes.reverse().map(([w,d])=>{
  const path=d?'<path transform="translate('+x+' 0)" d="'+d+'"/>':''
  x+=w+11
  return path
 }).join('')
 return '<svg class="shopText" role="img" aria-label="'+text+'" viewBox="0 -17 '+x+' 77" width="'+x+'" height="77" fill="none" stroke="currentColor" stroke-width="11.5" stroke-linecap="round" stroke-linejoin="round">'+paths+'</svg>'
}
