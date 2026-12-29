// İslam’a giriş, kıble, kerahat, dinleme, okuma hedefi, secde, özet, siyer, helal-haram, Meydan arama, karekodla aktarma, genel arama
const amac=()=>oku('amac','');
const SECDE=['7:206','13:15','16:50','17:109','19:58','22:18','25:60','27:26','32:15','38:24','41:38','53:62','84:21','96:19'];
const girisSayfa=k=>()=>baslik(k==='sehadet'?'ahlak':'neden',GIRIS[k][0])+GIRIS[k][1].map(([b,m],i)=>`<details${i?'':' open'}><summary>${b}</summary><p>${m}</p></details>`).join('')+
 (k==='islam'?'<a class="kutu satir" href="#sehadet">Kelime-i Şehadet →</a><a class="kutu satir" href="#allah">Allah var mı? →</a>':'<a class="kutu satir" href="#sor">Sorum var →</a>');

// ---------- Kıble ----------
function kibleAci(lat,lon){const R=Math.PI/180,f=lat*R,d=(39.8262-lon)*R,k=21.4225*R;
 return (Math.atan2(Math.sin(d),Math.cos(f)*Math.tan(k)-Math.sin(f)*Math.cos(d))/R+360)%360}
// Manyetik sapma (doğuya, derece). WMM 2027 değerlerinden illere uydurulan yaklaşık formül.
function manyetikSapma(ad){const c=REHBER.cities.find(c=>c[0]===ad)||REHBER.cities[0];return +(-2.966+0.1968*c[1]+0.0382*c[2]).toFixed(1)}
let pusulaAcik=false;
function pusulaOlay(e){const p=document.getElementById('pusula');if(!p)return;
 const bas=e.webkitCompassHeading??(e.absolute&&e.alpha!=null?360-e.alpha:null);if(bas==null)return;
 const aci=+p.dataset.aci,don=(bas+(+p.dataset.sapma||0)+(screen.orientation?.angle||0))%360,fark=((aci-don+540)%360)-180;
 p.querySelector('.kadran').style.transform=`rotate(${-don}deg)`;
 document.getElementById('kdurum').textContent=Math.abs(fark)<5?'✓ Kıbleye dönüksün.':`${Math.round(Math.abs(fark))}° ${fark>0?'sağa':'sola'} dön.`}
async function pusulaBaslat(){const d=document.getElementById('kdurum');
 try{if(window.DeviceOrientationEvent?.requestPermission&&await DeviceOrientationEvent.requestPermission()!=='granted'){d.textContent='Sensör izni verilmedi.';return}}catch{}
 if(!pusulaAcik){addEventListener('deviceorientationabsolute',pusulaOlay);addEventListener('deviceorientation',pusulaOlay);pusulaAcik=true}
 d.textContent='Telefonu düz tut ve yavaşça çevir. Ok hareket etmiyorsa cihazında pusula yoktur.'}

// ---------- Kerahat ----------
const dkEkle=(s,n)=>{const [a,b]=s.split(':').map(Number),t=(a*60+b+n+1440)%1440;return String(t/60|0).padStart(2,'0')+':'+String(t%60).padStart(2,'0')};
function kerahatler(){const t=vakitler(gunStr());return [['Güneş doğarken',t[1],dkEkle(t[1],45)],['Güneş tepedeyken',dkEkle(t[2],-45),t[2]],['Güneş batarken',dkEkle(t[4],-45),t[4]]]}
const simdiSaat=()=>new Date(Date.now()+108e5).toISOString().slice(11,16);
const kerahatSimdi=()=>{const s=simdiSaat();return kerahatler().find(([,a,b])=>s>=a&&s<b)};
{const eski=sonrakiCiz;sonrakiCiz=function(){eski();const d=document.getElementById('sonraki'),k=d&&kerahatSimdi();
 if(k&&!d.querySelector('.kerahat'))d.insertAdjacentHTML('beforeend',`<a class="kerahat" href="#kerahat">Dikkat: kerahat vakti (${k[1]}–${k[2]}). Nafile ve kaza için bekle →</a>`)}}

// ---------- Dinleme ve tekrar ----------
const OKUYUCU=[['ar.alafasy','Mişâri el-Afâsî'],['ar.husary','Halil el-Husarî'],['ar.minshawi','Sıddîk el-Minşâvî']];
let ses=null,calan=null;
const ayetSira=(s,a)=>KURAN.slice(0,s-1).reduce((t,x)=>t+x[1].length,0)+a;
function sesDur(){ses?.pause();calan=null;document.querySelectorAll('.caliyor').forEach(x=>x.classList.remove('caliyor'));const d=document.getElementById('sesdurum');if(d)d.textContent=''}
function sesCal(s,a,kalan){const d=document.getElementById('sesdurum');calan={s,a,kalan};
 ses||=new Audio();ses.src=`https://cdn.islamic.network/quran/audio/128/${oku('sesokuyucu','')||OKUYUCU[0][0]}/${ayetSira(s,a)}.mp3`;
 document.querySelectorAll('.caliyor').forEach(x=>x.classList.remove('caliyor'));
 const kutu=document.querySelector(`[data-dinle="${s}:${a}"]`)?.closest('.kutu');kutu?.classList.add('caliyor');
 ses.onended=()=>{if(!calan||sayfaAdi()!=='kuran')return sesDur();
  if(calan.kalan>1)return sesCal(s,a,calan.kalan-1);
  if(oku('sesdevam','1')==='1'&&a<KURAN[s-1][1].length){kutu?.nextElementSibling?.scrollIntoView({behavior:'smooth',block:'center'});return sesCal(s,a+1,+oku('sestekrar','1')||1)}
  sesDur()};
 const hata=()=>{if(d)d.textContent='Ses açılamadı. İnternet bağlantını kontrol et.'};
 ses.onerror=hata;ses.play().then(()=>{if(d)d.textContent=`${a}. ayet okunuyor`}).catch(e=>{if(e.name!=='AbortError')hata()})}
addEventListener('hashchange',sesDur);

// ---------- Okuma hedefi ----------
const okunanBugun=()=>jOku('okunangun',{})[gunStr()]||0;
function hedefKart(){const h=+oku('okumahedef','0')||0,n=okunanBugun();
 return `<div class="kutu" id="okuhedef"><b>Günlük okuma hedefi</b><div class="satir">${[5,10,20,50].map(v=>`<button data-ohedef="${v}" aria-pressed="${h===v}">${v} ayet</button>`).join('')}</div>${h?`<div class="cubuk2"><b style="width:${Math.min(100,n/h*100)}%"></b></div><p>Bugün ${n} / ${h} ayet${n>=h?' — hedef tamam ✓':''}</p><div class="satir"><button data-okudumayet="1">+1 ayet</button><button data-okudumayet="5">+5 ayet</button><button data-okudumayet="-1">−1</button></div>`:''}</div>`}

// ---------- Sayfalar ----------
let helalAra='';
Object.assign(SAYFA,{
islam:girisSayfa('islam'),sehadet:girisSayfa('sehadet'),allah:girisSayfa('allah'),
kible(){const c=REHBER.cities.find(c=>c[0]===sehir)||REHBER.cities[0],a=Math.round(kibleAci(c[1],c[2]));
 return baslik('namaz','Kıble Pusulası')+`<div class="kutu orta2"><p><b>${kac(sehir)}</b> için kıble, kuzeyden saat yönünde <b>${a}°</b>.</p><div id="pusula" data-aci="${a}" data-sapma="${manyetikSapma(sehir)}"><div class="kadran"><span class="kz">K</span><span class="kd">D</span><span class="kg">G</span><span class="kb">B</span><i style="transform:rotate(${a}deg)"><em><svg width="28" height="28" viewBox="0 0 28 28"><rect x="4" y="5" width="20" height="19" rx="2" fill="#222"/><path d="M4 11h20" stroke="#d9a520" stroke-width="3"/></svg></em></i></div></div><button class="hatir" data-pusula>Pusulayı başlat</button><p id="kdurum" aria-live="polite"></p></div><small>Telefon pusulası metal eşyaların yanında ve ayarsızken birkaç derece veya daha fazla sapabilir. Camideki kıble yönü her zaman daha güvenlidir.</small>`},
kerahat(){const s=kerahatSimdi();return baslik('farz','Kerahat Vakitleri')+`<div class="kutu">${s?`<b>Şu an kerahat vakti:</b> ${s[0].toLocaleLowerCase('tr')}.`:'Şu an kerahat vakti değil.'}</div>`+kerahatler().map(([a,b,c])=>`<div class="kutu"><b>${a}</b><br>${b} – ${c} · yaklaşık</div>`).join('')+'<div class="kutu"><b>Ne yapılmaz?</b><p>Bu üç vakitte namaza başlanmaz. Yalnız o günün ikindisi, kılınmadıysa güneş batarken de kılınır. Ayrıca sabahın farzından sonra güneş doğana, ikindinin farzından sonra akşama kadar nafile kılınmaz (kaza kılınabilir).</p></div><small>Süreler hesapla yaklaşık bulunur.</small>'},
siyer(){return baslik('kuran','Siyer Çizelgesi')+'<div class="cizelge">'+SIYER.map(([y,b,m])=>`<div><time>${y}</time><b>${b}</b><p>${m}</p></div>`).join('')+'</div><small>Yıllar milâdî ve yaklaşık değerlerdir.</small>'},
helal(){return baslik('neden','Helal mi, Haram mı?')+'<input id="hara" type="search" placeholder="Ara: faiz, midye, dövme" aria-label="Soru ara">'+HELAL.map(([s,c])=>`<div class="hsoru">${acilir(s,`<p>${c}</p>`)}</div>`).join('')+'<small>Kısa bilgidir; kendi durumun için müftülüğe veya Alo 190 Fetva Hattı’na danış.</small>'}
});

// ---------- Kur’an sayfasına eklenenler ----------
function kuranEkle(){if(!window.KURAN||app.dataset.kek===location.hash&&app.querySelector('.kek'))return;const m=/^#kuran-(\d+)$/.exec(location.hash),h=app.querySelector('h1');if(!h)return;
 if(m){const n=+m[1];if(!KURAN[n-1])return;app.dataset.kek=location.hash;
  h.insertAdjacentHTML('afterend',`<div class="kutu kek"><p>${OZET[n-1]}</p><details class="dinle"><summary>Sesli dinle</summary><select id="okuyucu" aria-label="Okuyucu">${OKUYUCU.map(([k,a])=>`<option value="${k}"${oku('sesokuyucu','')===k?' selected':''}>${a}</option>`).join('')}</select> <select id="tekrar" aria-label="Tekrar sayısı">${[1,3,5,10].map(v=>`<option value="${v}"${(+oku('sestekrar','1'))===v?' selected':''}>Her ayet ${v} kez</option>`).join('')}</select><div class="satir"><button data-dinle="${n}:1">▶ Baştan dinle</button><button data-sesdevam aria-pressed="${oku('sesdevam','1')==='1'}">Sıradakine geç</button><button data-sesdur>Durdur</button></div><p id="sesdurum" aria-live="polite"></p><small>Ses internetten gelir (alquran.cloud); hakları okuyuculara aittir.</small></details></div>`);
  app.querySelectorAll('.kutu .ar[data-metin]').forEach((v,i)=>{const k=v.parentElement,id=n+':'+(i+1);
   k.insertAdjacentHTML('beforeend',` <button class="yildiz" data-dinle="${id}">▶ Dinle</button>`);
   if(SECDE.includes(id))k.insertAdjacentHTML('beforeend','<p class="secde"><b>Secde ayeti.</b> Okuyan veya duyan için Hanefî mezhebinde tilavet secdesi vaciptir: abdestli olarak kıbleye dön, “Allâhu ekber” deyip bir secde yap, kalk.</p>')})}
 else if(location.hash==='#kuran'){app.dataset.kek=location.hash;
  h.insertAdjacentHTML('afterend','<div class="kek">'+hedefKart()+'</div>');
  if(oku('kuranbilgi','')==='')h.insertAdjacentHTML('afterend',`<div class="kutu kek"><b>Kur’an okuyabiliyor musun?</b><div class="satir">${secim('kbilgi','0','Hayır',false)}${secim('kbilgi','1','Biraz',false)}${secim('kbilgi','2','Evet',false)}</div></div>`);
  const kb=oku('kuranbilgi','');if(kb==='0'||kb==='1')h.insertAdjacentHTML('afterend',kb==='0'?'<a class="kutu kek" href="#elifba">Sana öneri: harflerden başla, <b>Elifba →</b></a>':'<a class="kutu kek" href="#sure">Sana öneri: <b>Namaz sureleri →</b></a>');
  app.querySelectorAll('a.suread').forEach((a,i)=>a.insertAdjacentHTML('beforeend',`<small>${OZET[i]}</small>`))}}

// ---------- Karekodla aktarma ----------
const b64=u=>btoa(String.fromCharCode(...u)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const b64Coz=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
async function paketle(m){if(!window.CompressionStream)return 'd'+b64(new TextEncoder().encode(m));
 return 'z'+b64(new Uint8Array(await new Response(new Blob([m]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer()))}
async function paketAc(p){const u=b64Coz(p.slice(1));if(p[0]==='d')return new TextDecoder().decode(u);
 return new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))).text()}
async function kodUret(){const d=document.getElementById('kkod');if(!d)return;const p=await paketle(yedekMetni()),url=ADRES+'#aktar='+p;
 let svg='';try{const q=qrcode(0,'L');q.addData(url);q.make();svg=q.createSvgTag({cellSize:4,margin:16,scalable:true})}catch{}
 d.innerHTML=(svg?`<div class="karekod genis">${svg}</div><p>Yeni telefonun kamerasıyla okut; site açılıp bilgileri almak isteyip istemediğini soracak.</p>`:'<p>Bilgilerin karekoda sığmayacak kadar çok. Aşağıdaki kodu kopyala veya yedek dosyasını kullan.</p>')+`<button data-kodkopya="${p}">Aktarma kodunu kopyala</button><p><small>Bu kod Meydan kimliğini de içerir; kimseye gösterme.</small></p>`}
async function kodAl(p){const d=document.getElementById('kdurum2');try{const m=await paketAc(p.trim().replace(/^.*#aktar=/,''));
  if(!confirm('Bu cihazdaki bilgilerin yerine gelen bilgiler yazılacak. Devam edilsin mi?'))return;
  yedekYukle(m);location.hash='ana';location.reload()}catch{if(d)d.textContent='Kod okunamadı. Tamamını kopyaladığından emin ol.';else alert('Aktarma kodu okunamadı.')}}
function aktarGeldi(){const m=/^#aktar=(.+)$/.exec(location.hash);if(!m)return;history.replaceState(null,'','#ana');setTimeout(()=>kodAl(m[1]),300)}
addEventListener('hashchange',aktarGeldi);

// ---------- Genel arama: bütün sayfalar ----------
const ARANAN=['abdest','namaz','temizlik','ozel','tamnamaz','yanildim','teravih','oruc','farz','esma','sozluk','dua','kissa','peygamber','sure','islam','sehadet','allah','siyer','helal','kerahat','kible','zekat','imsakiye','gunler','kardeslik','oneri','yedek','gizlilik','elifba','cocuk','cami'];
const EKKELIME={kible:'kıble pusula yön',yedek:'telefon değiştirme aktarma karekod yedek',bildirim:'ezan sesi bildirim hatırlatma cuma',kuran:'sure ayet meal dinle hatim secde okuma hedefi',zikir:'tesbih zikirmatik salavat',kaza:'kaza borcu',cami:'mescit cami',ayar:'şehir büyük yazı koyu tema',sor:'soru sor hoca'};
const ESANLAM={vefat:['cenaze','ölüm'],'ölüm':['cenaze'],'boy abdesti':['gusül'],ezan:['vakit'],mescit:['cami'],'kıble':['kible'],umutsuz:['ümit']};
let aramaDizin=null;
function dizin(){if(aramaDizin)return aramaDizin;const d=[],gorulen=new Set();
 const menu=Object.values(KAPILAR).flatMap(k=>k[2]);
 const ekle=(s,ad,baslik_,html,metin)=>{const k=s+'|'+baslik_+'|'+metin.slice(0,80);if(metin&&!gorulen.has(k)){gorulen.add(k);d.push({s,ad,b:sade(baslik_),m:sade(metin),baslik:baslik_,html})}};
 menu.forEach(([s,ad])=>d.push({s,ad,sayfa:1,b:sade(ad+' '+(EKKELIME[s]||'')),m:sade(ACIKLAMA[s]||''),baslik:ad}));
 const tara=(s,ad,html)=>{const k=new DOMParser().parseFromString(html,'text/html').body;
  k.querySelectorAll('details').forEach(x=>{const b=x.querySelector('summary')?.textContent||'';ekle(s,ad,b,x.innerHTML.replace(/<summary>[\s\S]*?<\/summary>/,''),x.textContent)});
  k.querySelectorAll('.kutu,.cizelge>div,li').forEach(x=>{if(x.closest('details')||x.querySelector('details,input,select'))return;ekle(s,ad,'',null,x.textContent)})};
 const adlar=Object.fromEntries(menu.map(([s,ad])=>[s,ad]));
 for(const s of ARANAN){try{tara(s,adlar[s]||s,SAYFA[s]())}catch{}}
 const satir=(s,l)=>l.forEach(([b,m])=>ekle(s,adlar[s],b,`<p>${kac(m)}</p>`,b+' '+m));
 BOZAR.forEach(x=>ekle('abdest',adlar.abdest,'',null,'Abdesti bozar: '+x));BOZMAZ.forEach(x=>ekle('abdest',adlar.abdest,'',null,'Abdesti bozmaz: '+x));
 Object.entries(ORUC).forEach(([k,l])=>l.forEach(x=>ekle('oruc',adlar.oruc,'',null,'Oruç — '+k+': '+x)));
 satir('sozluk',SOZLUK);
 try{GELISIM.onemli.forEach((x,i)=>ekle('onemli-'+(i+1),'Neden Önemli?',x[0],`<p>${kac(x[1])}</p><p>${kac(x[2])}</p>`,x.slice(0,4).join(' ')))}catch{}
 GELISIM.dert?.forEach((x,i)=>ekle('dert-'+(i+1),'Bugün nasılsın?',x[0],null,x[0]+' '+x[1]));
 YOL.forEach(x=>ekle('yol','40 Günlük Yol',x[0],`<p>${kac(x[1])}</p>`,x[0]+' '+x[1]));
 return aramaDizin=d}
function genelAra(v){const d=document.getElementById('bulunan'),s=sade(v.trim());if(s.length<2){d.innerHTML='<p>En az 2 harf yaz.</p>';return}
 const kelimeler=[s,...(ESANLAM[v.trim().toLocaleLowerCase('tr')]||[]).map(sade)],kac_=x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
 // yalnız kelime başında eşleşir: “adet”, “ibadet” içinde bulunmaz
 const re=new RegExp('(^|[^\\p{L}\\p{N}])('+kelimeler.map(kac_).join('|')+')','u'),var_=(...a)=>re.test(sade(a.join(' '))),sayfa=[],icerik=[];
 dizin().forEach(x=>{const b=re.test(x.b);if(x.sayfa){if(b||re.test(x.m))sayfa.push([b?0:1,x])}else if(b||re.test(x.m))icerik.push([b?0:1,x])});
 ICERIK.sorular.forEach(q=>var_(q[1],q[2],q[3],q[4])&&icerik.push([var_(q[1])?0:1,{ad:'Neden?',baslik:q[1],html:cevapHtml(q),s:'neden'}]));
 sunucu('soru').forEach(q=>var_(q.baslik,q.metin)&&icerik.push([0,{ad:'Soru',baslik:q.baslik,html:`<p>${kac(q.metin)}</p>`,s:'neden'}]));
 ICERIK.ahlak.forEach((x,i)=>var_(x[0],x[1],x[2],x[3])&&icerik.push([var_(x[0])?0:1,{ad:'Güzel Ahlak',baslik:x[0],s:'ahlak-'+(i+1),m:x[1]}]));
 sayfa.sort((a,b)=>a[0]-b[0]);icerik.sort((a,b)=>a[0]-b[0]);
 const git=sayfa.slice(0,8).map(([,x])=>`<a class="kutu satir" href="#${x.s}">${kac(x.ad)} →</a>`).join('');
 const l=icerik.slice(0,40).map(([,x])=>x.html&&x.baslik?`<small>${kac(x.ad)}</small>${acilir(x.baslik,x.html)}`:`<a class="kutu" href="#${x.s}"><small>${kac(x.ad)}</small> ${kac((x.baslik||x.m||'').slice(0,110))}</a>`).join('');
 d.innerHTML=(git||l)?(git?'<h2>Sayfalar</h2>'+git:'')+(l?`<h2>İçerikte (${icerik.length})</h2>`+l:''):'<p>Bulunamadı. Daha kısa bir kelime dene veya Soru Sor’a yaz.</p>'}

// ---------- Menü ve sayfalara ekler ----------
KAPILAR.ogren[2].push(['islam','İslam nedir?','neden'],['sehadet','Kelime-i Şehadet','ahlak']);
KAPILAR.ibadet[2].push(['kible','Kıble Pusulası','namaz'],['kerahat','Kerahat Vakitleri','farz']);
KAPILAR.kesfet[2].push(['allah','Allah var mı?','neden'],['helal','Helal mi, Haram mı?','neden'],['siyer','Siyer Çizelgesi','kuran']);
GRUPLAR.ogren.unshift(['İlk adım',['islam','sehadet']]);
GRUPLAR.ibadet[0][1].push('kible','kerahat');
GRUPLAR.kesfet[0][1].push('allah','helal');GRUPLAR.kesfet[1][1].unshift('siyer');
Object.assign(ACIKLAMA,{islam:'Sıfırdan, sade anlatım',sehadet:'Okunuşu, anlamı, sonrası',kible:'Kıblenin yönünü bul',kerahat:'Namaza başlanmayan vakitler',allah:'Din, akıl ve bilim soruları',helal:'Günlük hayattan sorular',siyer:'Peygamberimizin hayatı, yıl yıl'});
Object.assign(DEVAMAD,{siyer:'Siyer Çizelgesi',helal:'Helal mi, Haram mı?',islam:'İslam nedir?'});

{const eski=yeniCiz;yeniCiz=function(){eski();const s=sayfaAdi()||'ana';
 if(s==='kuran')kuranEkle();
 if(s==='takip'&&oku('serihedef','')==='')app.querySelector('h1')?.insertAdjacentHTML('afterend',`<div class="kutu"><b>Günlük hedefin kaç vakit?</b><div class="satir">${[1,3,5].map(v=>secim('khedef',String(v),v+' vakit',false)).join('')}</div><small>Farz olan beş vakittir; bu yalnız takipteki hedefindir.</small></div>`);
 if(s==='bildirim')app.insertAdjacentHTML('beforeend',`<h2>Cuma öncesi</h2><div class="kurulum-secim"><button data-cumaon aria-pressed="${oku('cumaon','')==='1'}"><b>${oku('cumaon','')==='1'?'✓ ':''}Cuma namazından 1 saat önce</b><small>Hazırlanman için haber verir</small></button></div>`+(window.BESAndroid?.sesAyari?'<h2>Ezan sesi</h2><button data-sesayar>Bildirim sesini seç</button><small>Telefonunun ayarı açılır; “Ses” bölümünden telefonundaki istediğin sesi (ezan kaydı dahil) seçebilirsin.</small>':'<h2>Ezan sesi</h2><small>Bildirim sesi seçimi Android uygulamasında yapılır.</small>'));
 if(s==='yedek'){app.insertAdjacentHTML('beforeend','<div class="kutu"><b>3. Karekodla aktar</b><p>Dosyayla uğraşmadan yeni telefona geçir.</p><button data-koduret>Karekod oluştur</button><div id="kkod"></div></div><div class="kutu"><b>Aktarma kodun mu var?</b><textarea id="kodgir" rows="3" aria-label="Aktarma kodu"></textarea><button data-kodal>Bilgileri al</button><p id="kdurum2" aria-live="polite"></p></div>')}
}}

app.addEventListener('click',e=>{const h=e.target.closest('button');if(!h)return;const x=h.dataset;
 if(x.kbilgi)delete app.dataset.kek;
 if('pusula'in x)pusulaBaslat();
 if(x.dinle){const [s,a]=x.dinle.split(':').map(Number);sesCal(s,a,+oku('sestekrar','1')||1)}
 if('sesdur'in x)sesDur();
 if('sesdevam'in x){const v=oku('sesdevam','1')==='1'?'0':'1';yaz('sesdevam',v);h.setAttribute('aria-pressed',v==='1')}
 if(x.ohedef){yaz('okumahedef',x.ohedef);document.getElementById('okuhedef').outerHTML=hedefKart()}
 if(x.okudumayet){const o=jOku('okunangun',{}),g=gunStr();o[g]=Math.max(0,(o[g]||0)+ +x.okudumayet);jYaz('okunangun',o);document.getElementById('okuhedef').outerHTML=hedefKart()}
 if('cumaon'in x){yaz('cumaon',oku('cumaon','')==='1'?'':'1');if(oku('cumaon')==='1'){window.Notification?.requestPermission?.();window.BESAndroid?.izinIste?.()}alarmKur();tazele()}
 if('sesayar'in x){alarmKur();window.BESAndroid?.sesAyari?.()}
 if('koduret'in x)kodUret();
 if(x.kodkopya)navigator.clipboard?.writeText(x.kodkopya).then(()=>h.textContent='Kopyalandı ✓').catch(()=>{const t=document.getElementById('kodgir');t.value=x.kodkopya;t.select()});
 if('kodal'in x)kodAl(document.getElementById('kodgir').value)});
app.addEventListener('change',e=>{if(e.target.id==='okuyucu'){yaz('sesokuyucu',e.target.value);sesDur()}if(e.target.id==='tekrar')yaz('sestekrar',e.target.value)});
app.addEventListener('input',e=>{if(e.target.id==='hara'){const s=sade(e.target.value);app.querySelectorAll('.hsoru').forEach(x=>x.hidden=!sade(x.textContent).includes(s))}});
aktarGeldi();
