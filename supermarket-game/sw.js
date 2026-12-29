const version='supermarket-play10'
const files=[
 './',
 'icon-180.png',
 'icon-192.png',
 'manifest.webmanifest',
 'styles/game.css?v=play10',
 'js/core/lettering.js?v=play10',
 'js/core/signs.js?v=play10',
 'js/core/order.js?v=play10',
 'js/core/rooms.js?v=play10',
 'js/scenes/checkout.js?v=play10',
 'js/scenes/game.js?v=play10',
 'icon-512.png',
 'audio/0.wav',
 'audio/1.wav',
 'audio/2.wav',
 'audio/5.wav',
 'audio/orders-index.json',
 'audio/orders.bin',
 'assets/0.png',
 'assets/1.png',
 'assets/3.png',
 'assets/4.png',
 'assets/apple.webp',
 'assets/legacy/apple.png',
 'assets/banana.webp',
 'assets/legacy/banana.png',
 'assets/basket-pay.png',
 'assets/basket-bye.png',
 'assets/basket.webp',
 'assets/legacy/basket.png',
 'assets/bread.png',
 'assets/bread.webp',
 'assets/legacy/bread.png',
 'assets/cheese.webp',
 'assets/legacy/cheese.png',
 'assets/coin.png',
 'assets/cucumber.webp',
 'assets/legacy/cucumber.png',
 'assets/eggs.webp',
 'assets/legacy/eggs.png',
 'assets/fruit.png',
 'assets/map.png',
 'assets/milk.webp',
 'assets/legacy/milk.png',
 'assets/seller.webp',
 'assets/legacy/seller.png',
 'assets/shop.webp',
 'assets/legacy/shop.png',
 'assets/tomato.webp',
 'assets/legacy/tomato.png',
 'assets/toolbar.png',
 'assets/triceratops.webp',
 'assets/legacy/triceratops.png',
 'assets/veg.png',
 'assets/yogurt.webp',
 'assets/legacy/yogurt.png'
]
// The home-screen app has a separate offline cache on older iPads.
const root=new URL('./',self.location.href).href
const assets=new Set(files.map(file=>new URL(file,root).href))
self.addEventListener('install',event=>{
 event.waitUntil(caches.open(version).then(async cache=>{
  // Keep concurrent downloads low on older tablets.
  for(let i=0;i<files.length;i+=3){
   await cache.addAll(files.slice(i,i+3))
  }
  await self.skipWaiting()
 }))
})
self.addEventListener('activate',event=>{
 event.waitUntil(caches.keys().then(keys=>Promise.all(keys
  .filter(key=>key.startsWith('supermarket-')&&key!==version)
  .map(key=>caches.delete(key)))).then(()=>self.clients.claim()))
})
self.addEventListener('fetch',event=>{
 const request=event.request
 if(request.method!=='GET'||!request.url.startsWith(root))return
 const url=new URL(request.url)
 const home=url.pathname===new URL(root).pathname||url.pathname===new URL('index.html',root).pathname
 if(home&&request.mode==='navigate'){
  event.respondWith(fetch(request).catch(()=>caches.open(version).then(cache=>cache.match(root))))
  return
 }
 if(!assets.has(request.url))return
 event.respondWith(caches.open(version).then(cache=>cache.match(request)).then(hit=>hit||fetch(request)))
})
