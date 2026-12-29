const app=document.getElementById('app');
const oku=(k,v)=>{try{return localStorage.getItem(k)??v}catch{return v}}, yaz=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
let cins=oku('cins',''), sehir=oku('sehir','İstanbul');
const kac=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let fav=[];try{fav=JSON.parse(oku('fav','[]'))}catch{}
const yildiz=id=>`<button class="yildiz" data-fav="${kac(id)}" aria-pressed="${fav.includes(id)}">★ ${fav.includes(id)?'Favoride':'Favoriye ekle'}</button>`;
const acilir=(b,ic,f)=>`<details><summary>${kac(b)}</summary>${ic}${f?yildiz(f):''}</details>`;
const liste=a=>'<ol>'+a.map(x=>`<li>${kac(x)}</li>`).join('')+'</ol>';
const ayet=([e])=>ayetKutu(e);
const baslik=(ik,ad)=>`<a href="#ana" class="satir">${simge('geri')} Ana sayfa</a><h1>${simge(ik)} ${ad}</h1>`;
const cinsSec=()=>`<div class="satir">${[['1','Kadın'],['2','Erkek']].map(([v,n])=>`<button data-cins="${v}" aria-pressed="${cins===v}">${n}</button>`).join('')}</div>`;
const rehber=f=>REHBER.guide[cins].filter(([t])=>f(t)).map(([t,s])=>acilir(t,liste(s))).join('');
const abdestMi=t=>/^Abdest|^Gusül/.test(t);

const BOZAR=['İdrar veya dışkı çıkması, yel çıkması','Vücuttan kan veya irin akması','Ağız dolusu kusmak','Yatarak, yaslanarak veya bir şeye dayanarak uyumak','Bayılmak','Akıl hastalığı','Sarhoş olmak','Namazda yanındakilerin duyacağı kadar gülmek'];
const BOZMAZ=['Çıktığı yerde kalıp yayılmayan az kan','Yaradan kan akmadan et parçası düşmesi','Ağız dolusundan az kusmak','Balgam tükürmek','Diş fırçası, kürdan veya ısırılan şeyde görülen, akmayan kan','Ağlayınca veya çok gülünce gözden yaş akması','Diz üstü veya bağdaş kurup oturarak uyumak','Namazda yalnız kendin duyacağın kadar gülmek (namaz bozulur, abdest bozulmaz)','Tebessüm etmek'];

const BESMELE='<div class="ar besmele">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>';
const FARZ=[['İmanın şartları (6)',["Allah'a iman",'Meleklere iman','Kitaplara iman','Peygamberlere iman','Ahiret gününe iman','Kadere, hayır ve şerrin Allah’tan olduğuna iman']],
['İslam’ın şartları (5)',['Kelime-i şehadet getirmek','Namaz kılmak','Oruç tutmak','Zekât vermek','Hacca gitmek']],
['Abdestin farzları (4)',['Yüzü yıkamak','Kolları dirseklerle beraber yıkamak','Başın dörtte birini meshetmek','Ayakları topuklarla beraber yıkamak']],
['Guslün farzları (3)',['Ağza su vermek','Burna su çekmek','Bütün vücudu yıkamak']],
['Teyemmümün farzları (2)',['Niyet etmek','Elleri temiz toprağa vurup yüzü ve kolları meshetmek']],
['Namazın farzları (12): şartları',['Hadesten taharet (abdest veya gusül)','Necasetten taharet (beden, elbise ve yer temizliği)','Setr-i avret','İstikbâl-i kıble','Vakit','Niyet']],
['Namazın farzları (12): rükünleri',['İftitah tekbiri','Kıyam','Kıraat','Rükû','Secde','Son oturuş']]];

const RENK=['#cfe8f3','#d9ead3','#f6e3b4','#f3d6d0','#e4d9f2','#d4ece4'];
const acik=()=>!!(SUNUCU.url&&SUNUCU.key);
let uzak=[];try{uzak=JSON.parse(oku('uzak','[]'))}catch{}
const sunucu=tur=>uzak.filter(x=>x.tur===tur).sort((a,b)=>a.sira-b.sira||a.id-b.id);
let seciliKat='Tümü';
const cevapHtml=([k,s,kisa,aciklama,ornek,a])=>`${kisa?`<p><b>${kac(kisa)}</b></p>`:''}${aciklama?`<p>${kac(aciklama)}</p>`:''}${ornek?`<p><u>Örnek:</u> ${kac(ornek)}</p>`:''}${a?ayet(a):''}`;
async function uzakAl(){if(!acik())return;try{const l=await istek('/rest/v1/icerik?select=*&yayinda=eq.true&limit=1000',{yontem:'GET'});const t=JSON.stringify(l);if(t!==JSON.stringify(uzak)){uzak=l;yaz('uzak',t);const h=location.hash.slice(1).split('-')[0];if(['','ana','neden','bolum','mesaj','oneri'].includes(h))ciz()}}catch(e){console.warn(e.message)}}
const SAYFA={
sor(){const hazir=SUNUCU.url&&SUNUCU.key;return baslik('sor','Soru Sor')+(hazir?`<div class="kutu"><label for="soru">Sorun (ad, telefon gibi kişisel bilgi yazma)</label><textarea id="soru" maxlength="500" rows="4"></textarea><button id="gonder">Gönder</button><p id="sdurum" aria-live="polite"></p></div><h2 hidden>Sorularım</h2><div id="benim"></div><h2 hidden>Herkese açık cevaplar</h2><div id="acik"></div>`:'<div class="kutu">Soru gönderme henüz açık değil: js/ayar.js dosyasına sunucu bilgileri yazılmalı. Adımlar sunucu/KURULUM.txt içinde.</div>')},
favori(){const g=fav.map(id=>{const [tur,a,b]=id.split(':'),ad=id.slice(tur.length+1);
 if(tur==='sure'){const s=SORULAR.surahs.find(x=>x[0]===ad);return s?acilir(s[0],`<div class="ar">${s[1]}</div>`,id):''}
 if(tur==='soru'){const q=ICERIK.sorular.find(x=>x[1]===ad);return q?acilir(q[1],cevapHtml(q),id):''}
 return `<div class="kutu"><a href="#kuran-${+a}">Kur’an ${+a}. sure, ${+b}. ayet</a><br>${yildiz(id)}</div>`}).join('');
 return baslik('yildiz','Favoriler')+(g||'<p>Henüz favorin yok. Bir soru, sure veya ayette yıldıza bas.</p>')},
ana(){const gizli=sunucu('gizle').map(x=>x.baslik);
 const k=[['abdest','Abdest'],['namaz','Namaz'],['kuran','Kur’an'],['sure','Namaz Sureleri'],['neden','Neden?'],['farz','32 Farz'],['ahlak','Güzel Ahlak'],['sor','Soru Sor']].filter(x=>!gizli.includes(x[0]));
 const gun=Math.floor((Date.now()+108e5)/864e5),bugun=new Date(Date.now()+108e5).toISOString().slice(0,10);
 const ozel=tur=>sunucu(tur).filter(x=>!x.tarih||x.tarih<=bugun).sort((a,b)=>(b.tarih===bugun)-(a.tarih===bugun)||b.id-a.id)[0];
 const oa=ozel('ayet'),oh=ozel('hadis'),a=oa?[oa.kaynak||'',oa.metin]:ICERIK.ayet[gun%ICERIK.ayet.length],h=oh?[oh.metin,oh.kaynak||'']:ICERIK.hadis[gun%ICERIK.hadis.length];
 return `<div class="ust"><h1>5e5</h1><a class="kutu" href="#geribildirim">Geri bildirim</a></div><div class="kutu"><select id="sehir" aria-label="Şehir">${REHBER.cities.map(c=>`<option${c[0]===sehir?' selected':''}>${c[0]}</option>`).join('')}</select><div class="vakit" id="vakit"></div><small>Hesaplanan vakitlerdir, resmî Diyanet takvimini esas al.</small></div>
 <div class="kutu"><b>Günün ayeti</b><p>${kac(a[1])}</p><small>${kac(a[0])}</small></div>
 <div class="kutu"><b>Günün hadisi</b><p>${kac(h[0])}</p><small>${kac(h[1])}</small></div>
 <div class="izgara">${k.map(([y,ad],i)=>`<a class="kutu" style="--r:${RENK[i%6]}" href="#${y}">${simge(y==='sor'?'sor':y)}${ad}${y==='sor'?' <b id="yeni"></b>':''}</a>`).join('')}</div>
 ${sunucu('bolum').filter(b=>!(b.kategori||'').startsWith('sayfa')).map(b=>`<a class="kutu satir" href="#bolum-${b.id}">${simge('farz')} ${kac(b.baslik)}</a>`).join('')}
 <a class="kutu satir" href="#favori">${simge('yildiz')} Favoriler</a><a class="kutu satir" href="#ayar">${simge('ev')} Ayarlar</a>`},
abdest(){return baslik('abdest','Abdest')+'<h2>Resimli anlatım</h2><div class="kutu" id="resimli" data-tur="abdest"></div>'+rehber(t=>abdestMi(t)&&!t.includes('bozan'))+
 `<h2>Bozar mı, bozmaz mı?</h2><input id="ara" type="search" placeholder="Yaz: uyumak, kan, gülmek" aria-label="Ara"><div id="sonuc"></div>
 <h2>Sırayı diz</h2><div class="kutu" id="oyun"></div><small>${kac(REHBER.source)}</small>`},
namaz(){return baslik('namaz','Namaz')+'<h2>Resimli anlatım</h2><div class="kutu" id="resimli" data-tur="namaz"></div>'+rehber(t=>!abdestMi(t))+
 `<h2>Namazda söylenenler (okunuşu)</h2>`+Object.keys(D).map(k=>acilir(D[k][0],`<p>${D[k][1]}</p>`)).join('')+`<h2>Namaza hazırlanırken</h2><div class="kutu">Temiz ve güzel giyin; Allah’ın huzuruna çıkıyorsun.${ayet(AHLAK.giyim)}</div><small>${kac(REHBER.source)}</small>`},
kuran(n){const git=()=>'';if(!window.KURAN){const s=document.createElement('script');s.src='data/kuran.js';s.onload=ciz;s.onerror=()=>{app.innerHTML=baslik('kuran','Kur’an')+'<p>Kur’an dosyası açılamadı. data klasörünün index.html ile yan yana olduğunu kontrol et.</p>'};document.head.append(s);return baslik('kuran','Kur’an')+'<p>Yükleniyor…</p>'}
 const s=KURAN[n-1];
 if(!s){const son=oku('sure');return baslik('kuran','Kur’an')+(son&&KURAN[son-1]?`<a class="kutu" href="#kuran-${son}">Kaldığın yer: ${KURAN[son-1][0]}</a>`:'')+`<input id="sara" type="search" placeholder="Sure ara" aria-label="Sure ara">`+KURAN.map((x,i)=>`<a class="kutu suread" href="#kuran-${i+1}">${i+1}. ${x[0]} (${x[1].length} ayet)</a>`).join('')}
 yaz('sure',n);return baslik('kuran',s[0])+'<a href="#kuran">Sure listesi</a> · '+diyanetBag(n,1,'Bu surenin anlamını Diyanet’te oku →')+(+n!==1&&+n!==9?BESMELE:'')+s[1].map((v,i)=>`<div class="kutu"><div class="ar" data-metin>${v[0]}</div><small data-kaynak>${s[0]} ${i+1}. ayet</small> ${diyanetBag(n,i+1,'Anlamı →')}${yildiz('ayet:'+n+':'+(i+1))} ${paylasDugme('Ayet')}</div>`).join('')+'<small>Arapça metin: Tanzil metni (tanzil.net). Türkçe meal bu uygulamada yer almıyor.</small>'},
sure(){return baslik('sure','Namaz Sureleri')+SORULAR.surahs.map(([a,ar])=>{const r=refCoz(a.replace(/ Suresi$/,'')+' 1');return acilir(a,`${r&&r.s!==1?BESMELE:''}<div class="ar">${ar}</div>${r?diyanetBag(r.s,1):''}`,'sure:'+a)}).join('')},
neden(){const l=ICERIK.sorular.concat(sunucu('soru').map(x=>[x.kategori||'Diğer',x.baslik,'',x.metin,'',null])),kat=['Tümü',...new Set(l.map(x=>x[0]))];
 return baslik('neden','Neden?')+`<input id="qara" type="search" placeholder="${l.length} soru içinde ara" aria-label="Soru ara"><div class="satir">${kat.map(k=>`<button data-kat="${kac(k)}" aria-pressed="${k===seciliKat}">${kac(k)}</button>`).join('')}</div>`+l.map(x=>`<div class="soru" data-k="${kac(x[0])}">${acilir(x[1],cevapHtml(x),'soru:'+x[1])}</div>`).join('')+'<small>Açıklamalar yeni öğrenenler için sade dille yazıldı.</small>'},
farz(){return baslik('farz','32 Farz')+FARZ.map(([b,l])=>acilir(b,liste(l))).join('')+'<small>6 + 5 + 4 + 3 + 2 + 12 = 32.</small>'},
ahlak(n){const x=ICERIK.ahlak[n-1];
 if(!x)return baslik('ahlak','Güzel Ahlak')+'<p>Bir konu seç.</p><div class="izgara">'+ICERIK.ahlak.map((y,i)=>`<a class="kutu" style="--r:${RENK[i%6]}" href="#ahlak-${i+1}">${kac(y[0])}</a>`).join('')+'</div>';
 return baslik('ahlak',x[0])+`<a href="#ahlak">Tüm konular</a><h2>Nedir?</h2><div class="kutu">${kac(x[1])}</div><h2>Nasıl yaparım?</h2><div class="kutu">${kac(x[2])}</div><h2>Örnek</h2><div class="kutu">${kac(x[3])}</div><h2>Ayet</h2><div class="kutu">${ayet(x[4])}</div>`+(ICERIK.ahlak[n]?`<a class="kutu" href="#ahlak-${n+1}">Sıradaki: ${kac(ICERIK.ahlak[n][0])}</a>`:'')},
bolum(n){const b=sunucu('bolum').find(x=>x.id===n);return b?baslik('farz',kac(b.baslik))+`<div class="kutu" style="white-space:pre-line">${kac(b.metin||'')}</div>`:baslik('farz','Bölüm')+'<p>Bu bölüm bulunamadı.</p>'},
ayar(){return baslik('ayar','Ayarlar')+`<h2>Adın</h2><input id="ad" maxlength="30" value="${kac(oku('ad',''))}" aria-label="Adın"><button data-tanitim>Tanıtımı tekrar göster</button>`+'<h2>Anlatım kime göre olsun?</h2>'+cinsSec()+`<a class="kutu satir" href="#yedek">Bilgilerimi yedekle / geri yükle</a><h2>Görünüm</h2><div class="satir"><button data-buyuk aria-pressed="${oku('buyuk')==='1'}">Büyük yazı</button></div><h2>Tema</h2><div class="temalar">${TEMALAR.map(([k,a,,,r])=>`<button data-tema="${k}" aria-pressed="${temaAdi()===k}"><span class="ornek">${r.map(c=>`<i style="background:${c}"></i>`).join('')}</span>${a}</button>`).join('')}</div>`},
geribildirim(){return baslik('sor','Geri Bildirim')+(acik()?'<div class="kutu"><label for="gb">Neyi beğendin, ne eksik, nerede hata var?</label><textarea id="gb" maxlength="1000" rows="5"></textarea><button id="gbgonder">Gönder</button><p id="gbdurum" aria-live="polite"></p></div>':'<div class="kutu">Geri bildirim gönderme, sunucu kurulunca açılacak.</div>')},
favoriSon(){return ''}
};

function vakit(){const d=document.getElementById('vakit');if(!d)return;
 const p=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Istanbul',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,x.value]));
 const c=REHBER.cities.find(c=>c[0]===sehir)||REHBER.cities[0],t=compute(+p.year,+p.month,+p.day,c[1],c[2],3);let n=t.findIndex(x=>x>p.hour+':'+p.minute);if(n<0)n=0;
 d.innerHTML=['İmsak','Güneş','Öğle','İkindi','Akşam','Yatsı'].map((a,i)=>`<div class="${i===n?'simdi':''}">${a}<br>${t[i]}</div>`).join('')}

function bozar(q=''){const d=document.getElementById('sonuc');if(!d)return;const s=q.toLocaleLowerCase('tr');
 const f=(l,c,e)=>l.filter(x=>x.toLocaleLowerCase('tr').includes(s)).map(x=>`<div class="kutu"><b class="${c}">${e}</b> · ${x}</div>`).join('');
 d.innerHTML=f(BOZAR,'boz','Bozar')+f(BOZMAZ,'bozmaz','Bozmaz')||'<p>Listede yok. Bir din görevlisine sor.</p>'}

function oyun(){const d=document.getElementById('oyun');if(!d)return;
 const dogru=['Niyet','Elleri yıka','Ağza su ver','Burna su çek','Yüzü yıka','Kolları yıka','Başı meshet','Kulak ve ense meshi','Ayakları yıka'];let i=0;
 const k=[...dogru].sort(()=>Math.random()-.5);
 d.innerHTML='<p id="durum">İlk adım hangisi?</p><div class="satir">'+k.map(x=>`<button>${x}</button>`).join('')+'</div><p><button id="bastan">Baştan</button></p>';
 d.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='bastan')return oyun();const m=d.querySelector('#durum');
  if(b.textContent===dogru[i]){b.disabled=true;b.textContent=++i+'. '+b.textContent;m.textContent=i===dogru.length?'Maşallah, sırayı tamamladın!':'Doğru, sıradaki?'}else m.textContent='Bu değil, bir daha dene.'}}

// [anahtar, ad, data-theme, tarayıcı rengi, örnek renkler]
const TEMALAR=[['koyu','Gece','dark','#0e1526',['#0e1526','#19233a','#e5b95c']],['defter','Rengârenk Defter','defter','#fbf6ea',['#ffd9d2','#ffe9a8','#cfeccb','#cde4ff']],['tahta','Kara Tahta','tahta','#16201d',['#16201d','#ffe9a8','#8fd3b8']],['seker','Şeker','seker','#fffaf0',['#ff8fab','#ffd166','#72ddb5','#7cc6fe']],['acik','Zümrüt','light','#0f766e',['#f4f7f5','#0f766e','#d9f2ec']],['sicak','Gün batımı','sicak','#b4532f',['#fbf5ec','#c4603a','#f6e6bd']],['gul','Gül','gul','#fdf1f4',['#fdf1f4','#b02a5b','#ffdbe6']],['okyanus','Okyanus','okyanus','#0a6c99',['#eef6fb','#0a6c99','#d3ecf8']],['lavanta','Lavanta','lavanta','#6540b0',['#f5f2fc','#6540b0','#e8defc']],['orman','Orman','orman','#0f1a12',['#0f1a12','#2f5a39','#9ed36a']],['siyah','Siyah','siyah','#000000',['#000000','#1b1b1e','#4fd1c5']]];
const temaAdi=()=>TEMALAR.some(([k])=>k===oku('tema'))?oku('tema'):'koyu';
function gorunum(){const t=temaAdi();const x=TEMALAR.find(([k])=>k===t);document.documentElement.dataset.theme=x[2];document.querySelector('meta[name=theme-color]')?.setAttribute('content',x[3]);app.style.zoom=oku('buyuk')==='1'?'1.25':'1'}

let adim=0;
function resimli(){const d=document.getElementById('resimli');if(!d)return;const n=d.dataset.tur==='namaz';
 const s=REHBER.guide[cins].find(x=>x[0]===(n?'İki rekâtlık namaz':'Abdest nasıl alınır'))[1];adim=Math.max(0,Math.min(adim,s.length-1));
 d.innerHTML=resim(n?NAMAZ[adim](cins==='1'):ABDEST[adim](cins==='1'))+`<p><b>${adim+1}/${s.length}.</b> ${kac(s[adim])}</p>${!n&&adim===6&&cins==='1'?'<p><small>Mesh örtünün üstünden değil, saça değecek şekilde yapılır.</small></p>':''}${n&&SOZLER[adim].length?`<div class="soyle"><small>Ne söyleyeceğim?</small>${soz(SOZLER[adim])}</div>`:''}${takildiKutu(n?'Namaz':'Abdest',adim+1,s.length)}<div class="satir"><button data-adim="-1"${adim?'':' disabled'}>Geri</button><button data-adim="1"${adim<s.length-1?'':' disabled'}>İleri</button></div>`}

const kodlar=()=>{try{return JSON.parse(oku('kodlar','[]'))}catch{return []}};
const soruKutu=x=>`<div class="kutu"><b>${kac(x.soru)}</b><p>${x.cevap?kac(x.cevap):'Henüz cevaplanmadı.'}</p></div>`;
async function sorular(){if(!SUNUCU.url||!SUNUCU.key)return;const benim=document.getElementById('benim'),yeni=document.getElementById('yeni');if(!benim&&!yeni)return;
 try{const l=kodlar().length?await istek('/rest/v1/rpc/cevaplarim',{govde:{p_kodlar:kodlar()}}):[];
  const cevapli=l.filter(x=>x.cevap).length;
  if(yeni)yeni.textContent=cevapli>+oku('gorulen',0)?'• Cevabın geldi!':'';
  if(benim){yaz('gorulen',cevapli);benim.innerHTML=l.map(soruKutu).join('');benim.previousElementSibling.hidden=!l.length;
   const a=await istek('/rest/v1/rpc/acik_sorular',{govde:{}});const d=document.getElementById('acik');if(d){d.innerHTML=a.map(soruKutu).join('');d.previousElementSibling.hidden=!a.length}}
 }catch(e){if(benim)benim.textContent='Sunucuya ulaşılamadı: '+e.message}}
async function geriGonder(b){const t=document.getElementById('gb'),d=document.getElementById('gbdurum');if(t.value.trim().length<3){d.textContent='Birkaç kelime yaz.';return}b.disabled=true;
 try{await istek('/rest/v1/rpc/geri_bildirim_gonder',{govde:{p_mesaj:t.value.trim()}});t.value='';d.textContent='Teşekkürler, ulaştı.'}catch(e){d.textContent='Gönderilemedi: '+e.message}b.disabled=false}
async function gonder(){const t=document.getElementById('soru'),d=document.getElementById('sdurum'),b=document.getElementById('gonder');
 if(t.value.trim().length<5){d.textContent='Sorunu biraz daha açık yaz.';return}b.disabled=true;d.textContent='Gönderiliyor…';
 try{const kod=await istek('/rest/v1/rpc/soru_sor',{govde:{p_soru:t.value.trim()}});yaz('kodlar',JSON.stringify([kod,...kodlar()].slice(0,100)));t.value='';d.textContent='Sorun ulaştı. Cevaplanınca burada görünecek.';sorular()}
 catch(e){d.textContent='Gönderilemedi: '+e.message}b.disabled=false}

function ciz(){adim=0;if(!cins||!oku('tanisma','')){app.innerHTML=karsila();return}const [s,n]=(location.hash.slice(1)||'ana').split('-');app.innerHTML=(SAYFA[s]||SAYFA.ana).call(SAYFA,+n);vakit();bozar();oyun();resimli();sorular();suz();ekCiz();gelisimCiz();meydanSayfa();ek3Ciz();bugunCiz()}
app.addEventListener('click',e=>{const h=e.target.closest('button');if(!h)return;
 if(h.dataset.adim){adim+=+h.dataset.adim;resimli()}
 if(h.dataset.fav){const id=h.dataset.fav;fav=fav.includes(id)?fav.filter(x=>x!==id):[id,...fav];yaz('fav',JSON.stringify(fav));const v=fav.includes(id);h.setAttribute('aria-pressed',v);h.textContent='★ '+(v?'Favoride':'Favoriye ekle')}
 if(h.hasAttribute('data-buyuk')){yaz('buyuk',oku('buyuk')==='1'?'0':'1');gorunum();ciz()}
 if(h.dataset.tema){yaz('tema',h.dataset.tema);gorunum();ciz()}
 if(h.id==='gonder')gonder();
 if(h.id==='gbgonder')geriGonder(h);
 if(h.dataset.kat){seciliKat=h.dataset.kat;app.querySelectorAll('[data-kat]').forEach(x=>x.setAttribute('aria-pressed',x===h));suz()}
const b=e.target.closest('[data-cins]');if(b){cins=b.dataset.cins;yaz('cins',cins);ciz()}});
app.addEventListener('change',e=>{if(e.target.id==='sehir'){sehir=e.target.value;yaz('sehir',sehir);vakit()}});
app.addEventListener('input',e=>{const {id,value}=e.target,s=value.toLocaleLowerCase('tr');if(id==='ara')bozar(value);
 if(id==='sara')app.querySelectorAll('.suread').forEach(x=>x.hidden=!x.textContent.toLocaleLowerCase('tr').includes(s));
 if(id==='qara')suz()});
function suz(){const s=(document.getElementById('qara')?.value||'').toLocaleLowerCase('tr');app.querySelectorAll('.soru').forEach(x=>x.hidden=!(x.textContent.toLocaleLowerCase('tr').includes(s)&&(seciliKat==='Tümü'||x.dataset.k===seciliKat)))}
addEventListener('hashchange',()=>{ciz();scrollTo(0,0)});setInterval(vakit,30000);gorunum();
