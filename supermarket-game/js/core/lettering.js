// Display alphabet measured from the checkout and department artwork.
// 46 units cap height, 12 units for ascenders and 14 for descenders.
const shopLetters={
 'א':[43,'M1 1H13L28 21Q33 17 31 1H42Q44 23 34 28L43 45H31L15 23Q10 27 12 45H1Q-1 21 9 16Z'],
 'ב':[42,'M2 1H21Q37 1 37 18V36H42V45H1V36H26V18Q26 10 19 10H2Z'],
 'ג':[31,'M7 1H17Q25 1 25 11L30 45H19L17 34Q12 44 1 45V34Q17 31 14 15Q14 10 10 10H7Z'],
 'ד':[41,'M1 1H40V10H35V45H24V10H1Z'],
 'ה':[43,'M1 1H23Q42 1 42 19V45H31V19Q31 10 22 10H1ZM2 22H13V45H2Z'],
 'ו':[15,'M1 1Q14 -2 14 10V45H3V14Q3 9 1 9Z'],
 'ז':[28,'M1 1H27V10H19Q14 20 22 45H10Q3 24 8 10H1Z'],
 'ח':[42,'M1 1H23Q41 1 41 19V45H30V19Q30 10 21 10H12V45H1Z'],
 'ט':[44,'M1 1H12V25Q12 36 22 36Q32 36 32 22Q32 5 19 12V2Q43 -6 43 21Q43 46 21 46Q1 46 1 26Z'],
 'י':[15,'M1 1Q14 -2 14 10V21H3V13Q3 9 1 9Z'],
 'כ':[37,'M1 1H15Q36 1 36 23T15 45H1V35H14Q25 35 25 23T14 11H1Z'],
 'ך':[37,'M1 1H19Q36 1 36 19V59H25V19Q25 10 17 10H1Z'],
 'ל':[37,'M1 -11H12V1H28Q40 1 35 17L19 45L9 41L24 14Q26 10 21 10H1Z'],
 'מ':[46,'M0 2Q11 -3 13 9Q17 0 28 0Q45 0 45 23Q45 45 29 45H20V36H26Q34 36 34 23Q34 10 26 10Q19 10 17 22L12 45H1L7 18Z'],
 'ם':[43,'M1 1H24Q42 1 42 18V45H1ZM12 10V36H31V19Q31 10 22 10Z'],
 'נ':[28,'M7 1H15Q26 1 26 14V45H1V36H15V16Q15 10 10 10H7Z'],
 'ן':[15,'M1 1Q14 -2 14 10V59H3V14Q3 9 1 9Z'],
 'ס':[43,'M1 1H23Q42 1 42 22Q42 46 21 46Q1 46 1 24ZM12 10V24Q12 36 21 36Q31 36 31 22Q31 10 22 10Z'],
 'ע':[42,'M1 1H13L20 33Q30 31 30 1H41Q41 37 24 41L1 46V36L9 35Z'],
 'פ':[44,'M2 35Q32 42 32 22Q32 10 20 9Q11 9 12 17Q12 21 19 20V27Q1 31 1 15Q1 -1 20 0Q43 0 43 22Q43 51 2 45Z'],
 'ף':[43,'M19 27Q1 31 1 15Q1 0 20 0Q42 0 42 22V59H31V22Q31 9 20 9Q12 9 12 16Q12 21 19 20Z'],
 'צ':[41,'M1 1H13L24 20Q31 17 29 1H40Q42 20 30 27L39 38V45H1V36H24Z'],
 'ץ':[41,'M1 1H13L24 20Q31 17 29 1H40Q42 20 30 27L35 34V59H24V36Z'],
 'ק':[42,'M1 1H29Q52 1 30 42L20 38Q35 10 26 10H1ZM1 21H12V59H1Z'],
 'ר':[37,'M1 1H17Q36 1 36 19V45H25V19Q25 10 16 10H1Z'],
 'ש':[52,'M1 1H11V21Q21 21 21 11V1H31V12Q31 28 12 29Q13 37 25 37Q41 37 41 20V1H51V21Q51 46 25 46Q1 46 1 23Z'],
 'ת':[47,'M2 1H27Q46 1 46 19V45H35V19Q35 10 26 10H18V34Q18 48 1 45V36Q7 37 7 31V10H2Z'],
 '?':[31,'M1 5Q6 0 16 0Q30 0 30 12Q30 19 23 23Q18 26 18 30H9Q9 21 15 17Q24 9 15 9Q10 9 5 13ZM9 36H19V45H9Z'],
 '!':[14,'M1 1H13L11 30H3ZM2 36H12V45H2Z'],
 ' ':[14,'']
}
function shopText(text,arch=false){
 const shapes=Array.from(text,ch=>shopLetters[ch])
 if(shapes.some(g=>!g))return text
 const width=shapes.reduce((v,[w])=>v+w+7,3)
 let x=3
 const paths=shapes.reverse().map(([w,d])=>{
  const u=(x+w/2)/width-.5
  const rise=arch?width*.17*(u*u-.071):0
  const tilt=arch?Math.atan(.34*u)*180/Math.PI:0
  const path=d?'<path transform="translate('+x+' '+rise+') rotate('+tilt+' '+w/2+' 23)" d="'+d+'"/>':''
  x+=w+7
  return path
 }).join('')
 return '<svg class="shopText" role="img" aria-label="'+text+'" viewBox="0 -15 '+x+' 77" width="'+x+'" height="77" fill="currentColor" fill-rule="evenodd" stroke="currentColor" stroke-width="3.35" stroke-linejoin="round">'+paths+'</svg>'
}
function woodTitle(text){
 const track='<svg class="track" viewBox="0 0 60 60" aria-hidden="true"><path fill="currentColor" d="M29 54C18 52 1 31 5 25Q9 18 24 33C21 21 21 4 28 4Q37 3 36 32C42 23 52 12 56 19Q60 28 41 49Q36 55 29 54"/></svg>'
 return track+shopText(text,true)+track
}
const speechShape='<svg class="cloud" viewBox="0 0 420 232" preserveAspectRatio="none" aria-hidden="true"><defs><radialGradient id="paper" cx=".42" cy=".38" r=".74"><stop stop-color="#fffef9"/><stop offset=".76" stop-color="#fff8ee"/><stop offset="1" stop-color="#f7e7ce"/></radialGradient></defs><path fill="url(#paper)" stroke="#80432a" stroke-width="2.6" d="M300 198C258 209 211 211 162 208C65 202 7 168 7 108C7 41 82 7 195 6C309 3 387 36 389 103Q391 148 348 178Q351 204 407 224Q337 225 300 198Z"/></svg>'
