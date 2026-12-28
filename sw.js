const C='malam-tumbal-v4';const F=[".", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "assets/belakang.jpg", "assets/dapur.jpg", "assets/kamar.jpg", "assets/mak-lastri.jpg", "assets/mushola.jpg", "assets/pak-darman.jpg", "assets/pos-ronda.jpg", "assets/ruang-tamu.jpg", "assets/serang-genteng.jpg", "assets/serang-jendela.jpg", "assets/serang-pagar.jpg", "assets/serang-pintu.jpg", "assets/serang-sumur.jpg", "assets/teras.jpg", "assets/wajah-tumbal.jpg", "assets/sfx/bed-belakang.mp3", "assets/sfx/bed-dapur.mp3", "assets/sfx/bed-kamar.mp3", "assets/sfx/bed-mushola.mp3", "assets/sfx/bed-pos.mp3", "assets/sfx/bed-tamu.mp3", "assets/sfx/bed-teras.mp3", "assets/sfx/cekikikan.mp3", "assets/sfx/derit.mp3", "assets/sfx/hit-jeritan.mp3", "assets/sfx/hit-ketukan.mp3", "assets/sfx/hujan-seng.mp3", "assets/sfx/jantung.mp3", "assets/sfx/jeritan.mp3", "assets/sfx/ketukan.mp3", "assets/sfx/langkah.mp3", "assets/sfx/pintu.mp3"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 const navigasi=e.request.mode==='navigate'||u.pathname.endsWith('/')||u.pathname.endsWith('/index.html');
 if(navigasi){
  e.respondWith(fetch(e.request).then(r=>{
   const salin=r.clone();caches.open(C).then(c=>c.put('index.html',salin));return r;
  }).catch(()=>caches.match('index.html',{ignoreSearch:true})));
 }else{
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)));
 }
});
