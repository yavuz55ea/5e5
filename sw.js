// Önce internet, yoksa kayıtlı kopya
const AD='5e5-v23',DOSYA=["./", "index.html", "manifest.webmanifest", "css/style.css", "simge/192.png", "data/ahlak.js", "data/icerik.js", "data/kuran.js", "data/rehber.js", "data/sorular.js", "js/ana.js", "js/app.js", "js/dualar.js", "js/ayar.js", "js/icons.js", "js/resim.js", "js/sunucu.js", "js/vakit.js", "js/yeni.js", "js/ek.js", "data/ek.js", "js/gelisim.js", "data/gelisim.js", "js/meydan.js", "js/ek3.js", "js/bugun.js", "data/ek3.js", "js/duzen.js", "js/android.js", "js/yenilikler.js", "js/cocuk.js", "js/devam.js", "data/arapca.js", "apk/liste.js"];
addEventListener('install',e=>e.waitUntil(caches.open(AD).then(c=>c.addAll(DOSYA)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==AD).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin||r.url.endsWith('.apk'))return;
 e.respondWith(fetch(r).then(y=>{if(y.ok){const k=y.clone();caches.open(AD).then(c=>c.put(r,k))}return y}).catch(()=>caches.match(r,{ignoreSearch:true})))});
