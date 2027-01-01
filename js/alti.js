// Davet bağlantısı, okunmamış rozeti, hicri tarih, internetsiz ses, bildirim rehberi, titreşim, yeni sürüm uyarısı, ilk ipucu
(function(){
const TOKEN=/^([0-9A-Fa-f]{8})-([0-9a-fA-F]{32})$/;
const davet=()=>{const m=TOKEN.exec(oku('davet',''));return m?m:null};

// ---------- Davet bağlantısı (#davet-KOD-ANAHTAR; # sonrası sunucuya gitmez) ----------
function davetGeldi(){const m=/^#davet-([0-9A-Fa-f]{8}-[0-9a-fA-F]{32})$/.exec(location.hash);if(!m)return;
 yaz('davet',m[1]);history.replaceState(null,'','#davet');ciz()}
SAYFA.davet=()=>{const d=davet();if(!d)return baslik('farz','Gruba katıl')+'<div class="kutu">Açık bir davet yok. <a href="#aile"><u>Aile sayfası</u></a></div>';
 return baslik('farz','Gruba katıl')+`<form id="ailegir" class="kutu"><b>Bir gruba davet edildin</b><input type="hidden" name="kod" value="${d[0]}"><label>Sana ne diyelim?<input name="rumuz" maxlength="20" required></label><button>Gruba katıl</button></form><p id="ailehata" role="alert"></p><button type="button" data-davetsil>Vazgeç</button>`};
function davetKontrol(){const d=davet();if(d&&jOku('aile',null)?.kod===d[1].toUpperCase())yaz('davet','')}
addEventListener('hashchange',()=>{davetGeldi();davetKontrol()});

// ---------- Okunmamış mesaj ----------
window.rozetCiz=()=>{const a=jOku('aile',null),z=jOku('aileozet',null),n=a&&!a.sessiz&&z?.kod===a.kod?z.yeni||0:0;
 document.querySelectorAll('.rozet').forEach(x=>x.remove());if(!n)return;
 const r=`<em class="rozet" aria-label="${n} okunmamış mesaj">${n>99?'99+':n}</em>`;
 document.querySelector('#alt a[href="#birlikte"]')?.insertAdjacentHTML('beforeend',r);
 document.querySelector('#ailekart > b')?.insertAdjacentHTML('beforeend',r);
 document.querySelector('a.buyukbag[href="#aile-1"]')?.insertAdjacentHTML('beforeend',r)};
const eskiKart=window.aileKartCiz;window.aileKartCiz=()=>{eskiKart?.();rozetCiz()};

// ---------- Hicri tarih ve sıradaki mübarek gün ----------
function hicri(){const b=gunStr();let h='';
 try{h=new Intl.DateTimeFormat('tr-TR-u-ca-islamic-umalqura',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(b+'T12:00Z')).replace(/\s*(AH|HS|Hicri)\s*/g,' ').trim()}catch{}
 const s=GUNLER.find(g=>g[0]>=b),n=s?Math.round((Date.parse(s[0])-Date.parse(b))/864e5):0;
 return [h&&'Hicri (yaklaşık): '+h,s&&(n?`${s[1]}: ${n} gün kaldı`:`Bugün: ${s[1]}`)].filter(Boolean).join(' · ')}

// ---------- İnternetsiz dinleme (ses dosyaları cihazda saklanır) ----------
let db;
const depo=()=>db||=new Promise((ok,no)=>{const r=indexedDB.open('5e5ses',1);r.onupgradeneeded=()=>r.result.createObjectStore('ses');r.onsuccess=()=>ok(r.result);r.onerror=()=>{db=null;no(r.error)}});
const islem=async(tur,f)=>{const d=await depo();return new Promise((ok,no)=>{const t=d.transaction('ses',tur),r=f(t.objectStore('ses'));t.oncomplete=()=>ok(r.result);t.onerror=t.onabort=()=>no(t.error)})};
let sonAdres='';
window.sesAdresi=async u=>{try{const b=await islem('readonly',s=>s.get(u));if(b){if(sonAdres)URL.revokeObjectURL(sonAdres);return sonAdres=URL.createObjectURL(b)}}catch{}return u};
const sureAdresleri=n=>KURAN[n-1][1].map((_,i)=>`https://cdn.islamic.network/quran/audio/128/${oku('sesokuyucu','')||OKUYUCU[0][0]}/${ayetSira(n,i+1)}.mp3`);
let iniyor=false;
async function indirDurum(){const d=document.getElementById('sesindir');if(!d||iniyor)return;const n=+d.dataset.sure;
 try{const var_=new Set(await islem('readonly',s=>s.getAllKeys())),l=sureAdresleri(n),adet=l.filter(u=>var_.has(u)).length;
  d.innerHTML=adet===l.length?'<p>Bu sure cihazda kayıtlı; internetsiz dinlenir.</p><button type="button" data-sessil>Kaydı sil</button>':`<button type="button" data-sesindir>İnternetsiz dinlemek için indir (${l.length} ayet)</button><p role="status"></p>`}catch{d.innerHTML=''}}
async function sureIndir(d){const n=+d.dataset.sure,l=sureAdresleri(n),b=d.querySelector('button'),y=d.querySelector('p');iniyor=true;b.disabled=true;
 try{for(let i=0;i<l.length;i++){if(!d.isConnected)break;y.textContent=`İniyor: ${i+1} / ${l.length}`;
   if(await islem('readonly',s=>s.count(l[i])))continue;const r=await fetch(l[i]);if(!r.ok)throw 0;const blob=await r.blob();await islem('readwrite',s=>s.put(blob,l[i]))}
  iniyor=false;indirDurum()}catch{iniyor=false;b.disabled=false;y.textContent='İndirilemedi. İnterneti ve boş yeri kontrol edip tekrar dene.'}}

// ---------- Bildirim gelmiyor rehberi ----------
SAYFA.bildirimrehber=()=>baslik('yildiz','Bildirim gelmiyorsa')+[
 ['1. Uygulama mı, site mi?','Uygulama kapalıyken vakit bildirimi yalnız Android uygulamasında (APK) çalışır. Sitede sayfa açık olmalı.'],
 ['2. Bildirim izni','Telefon Ayarları → Uygulamalar → 5e5 → Bildirimler → Açık.'],
 ['3. Pil tasarrufu','Telefon Ayarları → Uygulamalar → 5e5 → Pil → “Kısıtlanmamış” veya “Optimize etme”.'],
 ['Xiaomi / Redmi / Poco','Uygulama bilgisi → “Otomatik başlatma” açık, “Pil tasarrufu” → “Kısıtlama yok”.'],
 ['Samsung','Ayarlar → Pil → Arka plan kullanım sınırları: 5e5 “uyuyan uygulamalar” listesinde olmasın.'],
 ['Huawei / Oppo / Realme / Vivo','Pil veya Uygulama başlatma ayarından 5e5’i elle yönet; arka planda çalışmasına izin ver.'],
 ['4. Sessiz ve Rahatsız Etmeyin','Rahatsız Etmeyin açıkken bildirim ses çıkarmaz.'],
 ['5. Tekrar kur','Uygulamayı bir kez aç, Vakit Bildirimi sayfasında şehri ve vakitleri kontrol et.']
].map(([a,m])=>`<div class="kutu"><b>${a}</b><p>${m}</p></div>`).join('')+'<small>Menü adları telefonuna göre biraz farklı olabilir.</small>';

// ---------- Namazda titreşim (yalnız APK) ----------
function titresimKarti(hep){if(!window.BESAndroid?.titresim)return '';
 if(!hep){const s=vakitler(gunStr()),dk=t=>+t.slice(0,2)*60+ +t.slice(3),simdi=dk(new Date().toLocaleTimeString('tr-TR',{timeZone:'Europe/Istanbul',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}));
  if(![0,2,3,4,5].some(i=>simdi>=dk(s[i])&&simdi-dk(s[i])<=30))return ''}
 return '<div class="kutu" id="titresimkart"><b>Namaza mı başlıyorsun?</b><button type="button" data-titresim>Telefonu 15 dakika titreşime al</button><p role="status"></p></div>'}

// ---------- APK: yeni sürüm ----------
let yeniSurum='';
const sayi=v=>v.split('.').reduce((t,x)=>t*1000+ +x,0);
if(window.BES_APK)fetch(ADRES+'apk/surum.json?t='+Date.now()).then(r=>r.json()).then(v=>{if(/^\d+\.\d+$/.test(v.ad)&&sayi(v.ad)>sayi(SURUM)){yeniSurum=v.ad;ciz()}}).catch(()=>{});

// ---------- Sayfaya eklenenler ----------
const eskiCiz=yeniCiz;
yeniCiz=function(){eskiCiz();const s=sayfaAdi()||'ana';
 if(s==='ana'&&!app.querySelector('.tanit')){const ust=app.querySelector('.ust');let ek='';
  if(yeniSurum)ek+=`<div class="kutu"><b>Yeni sürüm var: ${yeniSurum}</b><p>İndirip eskisinin üstüne kur; bilgilerin silinmez.</p><a class="kutu satir" target="_blank" rel="noopener" href="${ADRES}apk/5e5.apk">İndir</a></div>`;
  if(davet())ek+='<a class="kutu" href="#davet"><b>Bir gruba davet edildin →</b></a>';
  const h=hicri();if(h)ek+=`<p class="hicri"><small>${h}</small></p>`;
  if(ust)(ust.nextElementSibling||ust).insertAdjacentHTML('afterend',ek+titresimKarti())}
 if(['namaz','tamnamaz'].includes(s))app.insertAdjacentHTML('beforeend',titresimKarti(true));
 if(s==='bildirim')app.insertAdjacentHTML('beforeend','<a class="kutu satir" href="#bildirimrehber">Bildirim gelmiyor mu?</a>'+titresimKarti(true));
 if(s==='kuran'&&app.querySelector('.mushaf')){const n=+location.hash.split('-')[1];
  document.getElementById('kp-ses')?.insertAdjacentHTML('beforeend',`<div id="sesindir" data-sure="${n}"></div>`);indirDurum();
  if(!oku('ipucu_ayet',''))app.querySelector('.mushaf').insertAdjacentHTML('beforebegin','<p class="ipucu">Ayet numarasına dokun: dinle, anlamına bak, favorilere ekle. <button type="button" data-ipucuayet>Anladım</button></p>')}
 rozetCiz()};
app.addEventListener('change',e=>{if(e.target.id==='okuyucu')setTimeout(indirDurum)});
app.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;const x=b.dataset,d=b.closest('#sesindir');
 if('davetsil'in x){yaz('davet','');location.hash='ana'}
 if('ipucuayet'in x){yaz('ipucu_ayet','1');b.parentElement.remove()}
 if('sesindir'in x)sureIndir(d);
 if('sessil'in x){const l=sureAdresleri(+d.dataset.sure);for(const u of l)await islem('readwrite',s=>s.delete(u));indirDurum()}
 if('titresim'in x){const ok=BESAndroid.titresim(15);b.nextElementSibling.textContent=ok?'Telefon titreşimde; 15 dakika sonra sesi geri açılacak.':'Telefon zaten sessizde veya titreşimde.'}});
davetGeldi();davetKontrol();ciz();
})();
