const legacy=new URL(self.location.href).searchParams.has('legacy')
const build='play30'
const version='supermarket-'+build+(legacy?'-legacy':'')
const files=[
 './',
 'icon-180.png',
 'icon-192.png',
 'manifest.webmanifest',
 'styles/game.css?v=play30',
 'js/shop.js?v=play30',
 'icon-512.png',
 'audio/0.wav',
 'audio/1.wav',
 'audio/2.wav',
 'audio/5.wav',
 'audio/orders-index.json',
 'audio/orders.bin',
 'assets/delivery.jpg',
 'assets/legacy/delivery.jpg',
 'assets/delivery-van.png',
 ...['boy','cart','helper','poses','truck','map'].map(name=>'assets/day-'+name+'.png'),
 'assets/elephant.png',
 ...['fox','stegosaurus','porcupine','giraffe','turtle','visitor-scan','visitor-map','visitor-pay','visitor-bye'].map(name=>'assets/'+name+'.png'),
 'assets/facade.png',
 'assets/opening.jpg',
 'assets/legacy/opening.jpg',
 'assets/sunset.jpg',
 'assets/evening.jpg',
 'assets/order-board.jpg',
 'assets/clipboard.png',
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
 'assets/legacy/shop.jpg',
 'assets/tomato.webp',
 'assets/legacy/tomato.png',
 'assets/toolbar.png',
 'assets/triceratops.webp',
 'assets/legacy/triceratops.png',
 'assets/veg.png',
 'assets/yogurt.webp',
 'assets/legacy/yogurt.png',
 ...['0','1','3','4','map','veg','fruit','bread','toolbar'].map(name=>'assets/legacy/'+name+'.jpg')
].filter(file=>{
 if(!legacy)return !file.startsWith('assets/legacy/')
 return !/^assets\/(opening|delivery)\.jpg$/.test(file)&&!file.endsWith('.webp')&&!/^assets\/(0|1|3|4|map|veg|fruit|bread|toolbar)\.png$/.test(file)
})
// The home-screen app has a separate offline cache on older iPads.
const root=new URL('./',self.location.href).href
const assets=new Set(files.map(file=>new URL(file,root).href))
self.addEventListener('install',event=>{
 event.waitUntil(caches.open(version).then(async cache=>{
  // Activate only when the cached entry point and its assets belong to the same build.
  const home=await fetch(root,{cache:'reload'})
  if(!home.ok)throw Error('Missing shop entry point')
  const html=await home.clone().text()
  if(!html.includes('js/shop.js?v='+build)||!html.includes('styles/game.css?v='+build)){
   throw Error('Shop deployment still in progress')
  }
  await cache.put(root,home)
  // Keep concurrent downloads low on older tablets.
  for(let i=1;i<files.length;i+=2){
   await cache.addAll(files.slice(i,i+2).map(file=>new Request(new URL(file,root),{cache:'reload'})))
  }
  await self.skipWaiting()
 }))
})
self.addEventListener('activate',event=>{
 event.waitUntil(caches.keys().then(keys=>Promise.all(keys
  .filter(key=>key.startsWith('supermarket-')&&key!==version)
  .map(key=>caches.delete(key)))).then(()=>self.clients.claim()))
})
self.addEventListener('message',event=>{
 if(event.data==='shop-version'&&event.source)event.source.postMessage({shopVersion:build})
})
self.addEventListener('fetch',event=>{
 const request=event.request
 if(request.method!=='GET'||!request.url.startsWith(root))return
 const url=new URL(request.url)
 const home=url.pathname===new URL(root).pathname||url.pathname===new URL('index.html',root).pathname
 if(home&&request.mode==='navigate'){
  event.respondWith(caches.open(version).then(cache=>cache.match(root)).catch(()=>null).then(hit=>hit||fetch(request)))
  return
 }
 if(!assets.has(request.url))return
 event.respondWith(caches.open(version).then(cache=>cache.match(request)).catch(()=>null).then(hit=>hit||fetch(request)))
})
