// Coordinates follow the 400 x 225 painted department backgrounds.
const engravings={
 milk:[
 'M1 12L17 2L24 10V22H1ZM1 12L24 10M6 16h1M16 15h1M12 19h1M14 7h1',
 'M7 1H19V5H7ZM8 5V9Q4 11 4 15V23H22V15Q22 11 18 9V5M5 14H21'],

 fruit:[
 'M1 16Q16 19 21 3L20 0L23 -1L24 3C27 23 5 28 1 16ZM6 19Q17 21 22 9',
 'M13 7C-2 -2 -3 25 9 23Q12 21 15 23C26 25 30 0 13 7ZM13 8L10 0M13 5Q15 -2 23 0Q20 6 13 5M6 11L5 14'],
 veg:[
 'M2 16Q6 10 17 3C24 -1 28 7 22 12Q15 20 6 22Q-1 22 2 16ZM6 17Q13 14 20 7M11 10L12 10M15 15L16 15',
 'M8 6C-3 7 -1 23 12 23C27 23 27 6 17 6ZM12 6L14 0M12 6L5 3L8 7L5 10L12 8L18 11L17 7L21 4Z'],
 bread:[
 'M2 15C3 7 17 -3 23 5Q30 14 12 22Q0 26 2 15ZM7 9Q11 9 13 14M12 5Q16 5 18 10M3 14Q7 14 8 18',
 'M13 10C10 -5 0 5 1 16Q2 23 11 20M11 16C13 3 23 0 24 15C25 26 9 26 11 16Z']
}
function departmentSign(id,title){
 const [left,right]=engravings[id]
 const board='M119 10Q200 -5 281 10Q290 11 288 21L285 36Q284 45 273 43Q200 31 127 43Q116 45 115 35L112 20Q110 12 119 10Z'
 const label=shopText(title,true).replace('class="shopText"','class="woodLabel"').replace(/width="\d+" height="77"/,'x="154" y="4" width="92" height="29"')
 return `<svg class="sign sign-${id}" viewBox="0 0 400 225" aria-label="${title}" role="img">
 <defs>
 <linearGradient id="timber" x2="0" y2="1"><stop stop-color="#f8ac62"/><stop offset=".24" stop-color="#ed9149"/><stop offset=".63" stop-color="#ffca79"/><stop offset="1" stop-color="#da7732"/></linearGradient>
 <linearGradient id="shine"><stop stop-color="#a2420d" stop-opacity=".3"/><stop offset=".48" stop-color="#fff4c3" stop-opacity=".32"/><stop offset="1" stop-color="#ad491c" stop-opacity=".32"/></linearGradient>
 <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".048 .83" numOctaves="3"/></filter>
 <clipPath id="edge"><path d="${board}"/></clipPath>
 </defs>
 <path d="${board}" transform="translate(0 2)" fill="#8b350e" stroke="#652707"/>
 <path d="${board}" fill="url(#timber)" stroke="#b6531b" stroke-width="1.2"/>
 <g clip-path="url(#edge)">
 <path d="${board}" fill="url(#shine)"/>
 <path d="${board}" fill="none" stroke="#ffdd97" stroke-width="2"/>
 <path d="${board}" filter="url(#grain)" opacity=".21"/>
 <path d="M114 18Q196 2 288 17M112 34Q149 26 176 30T288 32M120 23Q153 17 166 19M231 12Q250 12 285 21" stroke="#ab4810" opacity=".15" fill="none" stroke-width=".6"/>
 </g>
 ${[133,268].map(x=>`<g transform="translate(${x} 0)"><circle cy="10" r="3.1" fill="#672604"/><path d="M0 -2V10" stroke="#713516" stroke-width="4" stroke-linecap="round"/><path d="M-.7 0V9" stroke="#d08a47" stroke-width="1.1"/></g>`).join('')}
 <g fill="#ffcd79" fill-opacity=".48" stroke="#80350e" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round">
 <path transform="translate(121 16) rotate(-9) scale(.95)" d="${left}"/>
 <path transform="translate(254 12) rotate(9) scale(.95)" d="${right}"/>
 </g>${label}</svg>`
}