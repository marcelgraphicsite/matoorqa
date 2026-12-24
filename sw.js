const C='mq-696b82efd7fd';
// skorupa apki (z tą samą wersją co sw.js): pobierana w tle przy instalacji, potem podawana od razu z pamięci,
// więc start nie czeka na sieć. Nowa wersja instaluje się w tle przy wejściu i działa od następnego otwarcia.
const CORE=['index.html?v=696b82efd7fd','app.bin?v=696b82efd7fd','fb.js?v=696b82efd7fd','gz.js?v=696b82efd7fd','manifest.webmanifest','icons/ikona-192.png','icons/apple-180.png','icons/badge-96.png'];
const AC='mq-ark-1',FC='mq-font-1',XC='mq-snd-1';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C&&k!==AC&&k!==FC&&k!==XC&&k!=='mq-set').map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
const fromCache=(name,r)=>caches.open(name).then(c=>c.match(r,{ignoreSearch:true}).then(m=>m||fetch(r).then(res=>{if(res&&res.ok)c.put(r,res.clone());return res})));
const shell=u=>/\/(?:app\.bin|fb\.js|gz\.js|manifest\.webmanifest)$/.test(u.pathname)||/\/icons\/[^/]+$/.test(u.pathname);
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
  if(u.pathname.includes('/tts/'))return; // nagrania lektora: przeglądarka sama obsługuje zakresy (Range), Safari tego wymaga
  if(/\/ark\/[a-z0-9]+\/(?:k\/)?\d+\.webp$/.test(u.pathname)||/\/geo\/[a-z0-9-]+\.webp$/.test(u.pathname)){e.respondWith(fromCache(AC,r));return}
  if(/\/fonts\/[a-z0-9-]+\.woff2$/.test(u.pathname)){e.respondWith(fromCache(FC,r));return}
  // efekty dźwiękowe: nazwa pliku zawiera wersję, więc raz pobrany plik jest dobry na zawsze
  if(/\/snd\/fx-[a-f0-9]+\.mp3$/.test(u.pathname)){e.respondWith(fromCache(XC,r));return}
  if(r.mode==='navigate'){e.respondWith(caches.open(C).then(c=>c.match('index.html',{ignoreSearch:true})).then(m=>m||net(r)));return}
  if(shell(u)){e.respondWith(caches.open(C).then(c=>c.match(r,{ignoreSearch:true})).then(m=>m||net(r)));return}
  e.respondWith(net(r))});
// reszta: najpierw sieć, bez sieci kopia
function net(r){const u=new URL(r.url);const key=u.pathname.endsWith('app.bin')?new Request(u.origin+u.pathname):r;
  return(r.mode==='navigate'?fetch(r):fetch(r,{cache:'no-cache'})).then(res=>{if(res&&res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(key,cp))}return res})
    .catch(()=>caches.match(key,{ignoreSearch:true}).then(m=>m||caches.match('index.html',{ignoreSearch:true})))}

// powiadomienia: i = emotka po prawej (push/<nazwa>-128.png albo 192 na gęstych ekranach; -c = białe oczy na ciemny telefon), p = przycisk „Przypomnij później”,
// l = inna treść dla kogoś, kto go stuknął. Pamięć (gęstość ekranu, motyw telefonu, chwila stuknięcia) leży w osobnym schowku, bo worker nie ma localStorage.
const PC='mq-set',PNP=8*36e5;
const pamZ=(k,v)=>caches.open(PC).then(c=>c.put('mq-set/'+k,new Response(JSON.stringify(v)))).catch(()=>{});
const pamC=k=>caches.open(PC).then(c=>c.match('mq-set/'+k)).then(r=>r?r.json():0).catch(()=>0);
const emotka=(i,g,c)=>'push/'+(/^[a-z][a-z0-9_]{1,19}$/.test(i||'')?i:'oczko')+(c?'-c':'')+'-'+(g>=3?192:128)+'.png';
// worker nie widzi motywu telefonu, więc podaje go strona przy każdym wejściu: d = widziany w dzień, w = wieczorem (telefony przełączają się same), o = ostatnio.
// Nietrafiony motyw niczego nie psuje: każda emotka ma pod oczami cienki podkład w kolorze przeciwnym
const ciemno=async()=>{const m=await pamC('motyw');if(!m)return 0;const h=new Date().getHours(),v=m[h>=7&&h<18?'d':'w'];return v==null?m.o:v};
async function pokaz(d){const g=await pamC('gestosc'),c=await ciemno(),p=d.l?await pamC('pozniej'):0;
  if(p&&Date.now()-p<PNP)d=Object.assign({},d,d.l);
  return self.registration.showNotification(d.t||'matoorqa',{body:d.b||'',icon:emotka(d.i,g,c),badge:'icons/badge-96.png',tag:d.g||'mq',renotify:!!d.g,data:{u:d.u||''},actions:d.p?[{action:'pozniej',title:'Przypomnij później'}]:[]})}
// strona pyta, jaką wersję podaje worker (komunikat „Nowa wersja gotowa”), podaje gęstość ekranu i prosi o przykładowe powiadomienie
self.addEventListener('message',e=>{const m=e.data||{};
  if(m.q==='ver'&&e.source)e.source.postMessage({ver:C});
  else if(m.q==='gestosc'&&+m.v>0)e.waitUntil(pamZ('gestosc',+m.v));
  else if(m.q==='motyw'&&m.v)e.waitUntil(pamZ('motyw',m.v));
  else if(m.q==='pokaz'&&m.d)e.waitUntil(pokaz(m.d))});
self.addEventListener('push',e=>{let d={};try{d=e.data?e.data.json():{}}catch(x){d={b:e.data?e.data.text():''}}e.waitUntil(pokaz(d||{}))});
self.addEventListener('notificationclick',e=>{e.notification.close();
  if(e.action==='pozniej'){e.waitUntil(pamZ('pozniej',Date.now()));return}
  const go=(e.notification.data&&e.notification.data.u)||'';
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{const c=l.find(x=>'focus' in x);if(c){if(go)c.postMessage({go});return c.focus()}return self.clients.openWindow('./'+go)}))});
