// Ailece namaz: bahçe, şifreli sohbet, buluşma, ödül, söz, birlikte öğrenme ve “Kullanımımı sayma”
(function(){
const SORULAR_=['Bu hadisi kendi sözlerinle nasıl anlatırsın?','Bu hafta evde bunu nerede uygulayabiliriz?','Bunu yapmayı zorlaştıran şey ne, birbirimize nasıl yardım ederiz?'];
const GOREVLER=['Büyüğüne bir dua sor ve öğren','Küçüğüne kısa bir sure veya besmele öğret','Sofrayı hazırla, herkesi çağır','Uzaktaki bir akrabanı ara, hâlini sor','Birine teşekkür et','Evde namaz köşesini düzenle','Bir aile büyüğünden bir hatıra dinle','Komşuna bir ikramda bulun','Kırgın olduğun birine selam ver','Birlikte bir hadis oku','Ailen için adıyla dua et','Bir işte istenmeden yardım et'];
const SURELER=['Fâtiha','İhlâs','Felak','Nâs','Kevser','Asr','Fîl','Kureyş','Mâûn','Kâfirûn','Nasr','Tebbet'];
const HAZIR=['Sana dua ettim','Haydi birlikte kılalım','Abdestimi aldım, bekliyorum','Allah kabul etsin','Sen yaparsın, yanındayım','Bugün çok güzeldin'];
const SIMGELER=['farz','yildiz','ahlak','sure','kuran','namaz','neden','abdest'];
const aile=()=>jOku('aile',null);
const kimlik=()=>{let k=oku('ailekid','');if(!k){k=crypto.randomUUID?crypto.randomUUID():'10000000-1000-4000-8000-100000000000'.replace(/[018]/g,c=>(c^crypto.getRandomValues(new Uint8Array(1))[0]&15>>c/4).toString(16));yaz('ailekid',k)}return k};
const pazartesi=g=>{const d=new Date(g+'T12:00Z');d.setUTCDate(d.getUTCDate()-(d.getUTCDay()+6)%7);return d.toISOString().slice(0,10)};
const haftaNo=()=>Math.floor(Date.parse(pazartesi(gunStr())+'T12:00Z')/6048e5);
const tarih=g=>new Date(g+'T12:00Z').toLocaleDateString('tr-TR',{day:'numeric',month:'long',timeZone:'UTC'});
const onizleme=()=>location.search.includes('duzenle');
const cag=(ad,g={})=>cagir(ad,{p_kid:kimlik(),p_kod:aile().kod,...g});
let surer=false,durum=null,hata_='',acikBolum=new Set(['sohbet']),yanit=null,son='';
// Yalnız kişi açtıysa ve yalnız sayı farkı gider; sunucu kişi başı kayıt tutmaz
async function katki(){const a=aile();if(!a||!acik()||surer||oku('ailepaylas','')!=='1'||oku('aileizle','')==='1'||onizleme())return;surer=true;
 try{const t=jOku('takip',{}),g=jOku('ailegonderilen',{});
  for(const gun of [gunStr(1),gunStr()]){if(pazartesi(gun)!==pazartesi(gunStr()))continue;
   const n=t[gun]?.ozel?0:VAKITLER.filter(v=>t[gun]?.[v]).length,fark=n-(g[gun]||0);
   if(fark){await cag('aile_katki',{p_gun:gun,p_fark:fark});g[gun]=n;jYaz('ailegonderilen',g)}}
 }catch{}surer=false}
// Şifreli yazıları telefonda açar
async function coz(o){const a=aile();if(!a.anahtar)return null;try{return JSON.parse(await SIFRE.coz(SIFRE.hexten(a.anahtar),o.veri))}catch{return null}}
async function ekle(tur,veri){await cag('aile_ekle',{p_tur:tur,p_veri:await SIFRE.sifrele(SIFRE.hexten(aile().anahtar),JSON.stringify(veri))});await yukle(true)}
async function yukle(zorla){const a=aile();if(!a||!acik())return;
 try{await katki();const d=await cag('aile_durum');
  if(d){d.ogeler=await Promise.all(d.ogeler.map(async o=>({...o,m:await coz(o)})));durum=d;hata_=''}else{durum=null;hata_='Bu gruba artık ulaşılamıyor. Kod yenilenmiş veya gruptan çıkarılmış olabilirsin. Aşağıdan ayrılıp yeni davetle katıl.'}
  jYaz('aileozet',d?{ad:d.ad,toplam:d.toplam,hedef:d.hedef,cagri:d.cagri,zaman:Date.now(),uyeler:d.uyeler.map(u=>u.rumuz)}:null)}
 catch(e){hata_=e.message}
 const imza=JSON.stringify(durum,(k,v)=>k==='dk'?undefined:v)+hata_;
 if(zorla||imza!==son){const yazi=document.activeElement;if(!zorla&&yazi?.closest?.('#aileic')&&/INPUT|TEXTAREA|SELECT/.test(yazi.tagName))return;son=imza;doldur()}
 window.aileKartCiz?.()}
const vakitAdi=()=>{const s=vakitler(gunStr()),simdi=new Date().toLocaleTimeString('tr-TR',{timeZone:'Europe/Istanbul',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
 let ad='Yatsı';[[0,'Sabah'],[2,'Öğle'],[3,'İkindi'],[4,'Akşam'],[5,'Yatsı']].forEach(([i,v])=>{if(simdi>=s[i])ad=v});return ad};
// Aile bahçesi: her vakit ve iyilik bir damla; ağaç hiç küçülmez
function bahce(damla){const yaprak=Math.min(60,Math.floor(damla/3)),cicek=Math.min(12,Math.floor(damla/50)),boy=40+Math.min(60,damla/4);
 const yer=i=>{const a=i*2.39996,r=6+Math.sqrt(i+1)*7;return[150+Math.cos(a)*r*1.5,150-boy-Math.sin(a)*r*.8]};
 return `<svg class="bahce" viewBox="0 0 300 180" role="img" aria-label="Aile bahçesi: ${damla} damla"><path d="M20 165 C90 158 210 170 280 162" fill="none" stroke="currentColor" stroke-width="3"/><path d="M148 164 C146 ${164-boy/2} 154 ${164-boy} 150 ${150-boy}" fill="none" stroke="#a97b4f" stroke-width="${4+Math.min(10,damla/40)}" stroke-linecap="round"/>`+
 [...Array(yaprak)].map((_,i)=>{const[x,y]=yer(i);return `<ellipse cx="${x.toFixed(0)}" cy="${Math.max(8,y).toFixed(0)}" rx="8" ry="5" fill="#4caf6d" transform="rotate(${i*47%180} ${x.toFixed(0)} ${Math.max(8,y).toFixed(0)})"/>`}).join('')+
 [...Array(cicek)].map((_,i)=>{const[x,y]=yer(i*5+2);return `<circle cx="${x.toFixed(0)}" cy="${Math.max(8,y).toFixed(0)}" r="5" fill="#f2a7c3" stroke="#e8b95b" stroke-width="2"/>`}).join('')+
 (yaprak?'':'<path d="M150 122 C140 112 132 116 134 124 C140 130 148 126 150 122 C160 112 168 116 166 124 C160 130 152 126 150 122" fill="#4caf6d"/>')+`</svg>`}
const bolum=(id,ad,ic,rozet)=>`<details data-bolum="${id}"${acikBolum.has(id)?' open':''}><summary>${ad}${rozet?` <small>(${rozet})</small>`:''}</summary>${ic}</details>`;
const sil=o=>(o.benim||durum.kurucu)?`<button type="button" data-fa="sil" data-id="${o.id}">Sil</button>`:'';
const turden=t=>durum.ogeler.filter(o=>o.tur===t&&o.m);
const yazFormu=(tur,yer,dugme,ek='')=>`<form data-ekle="${tur}">${ek}<input name="m" maxlength="300" required placeholder="${yer}" aria-label="${yer}" autocomplete="off"><button>${dugme}</button></form>`;
function sohbet(){if(!aile().anahtar)return '<p>Bu cihazda grubun şifre anahtarı yok. Gruptan ayrılıp tam davet koduyla (KOD-ANAHTAR) yeniden katıl.</p>';
 const l=turden('mesaj'),sabit=l.filter(o=>o.sabit),acilmayan=durum.ogeler.filter(o=>o.tur==='mesaj'&&!o.m).length;
 const balon=o=>`<div class="balon${o.benim?' benim':''}"><b>${kac(o.rumuz)}</b>${o.m.y?`<small class="alinti">${kac(o.m.y)}</small>`:''}<span>${kac(o.m.t)}</span><small>${new Date(o.zaman).toLocaleTimeString('tr-TR',{hour:'2-digit',minute:'2-digit'})}</small><span class="islem"><button type="button" data-fa="yanitla" data-id="${o.id}">Yanıtla</button>${durum.kurucu?`<button type="button" data-fa="sabitle" data-id="${o.id}">${o.sabit?'Sabiti kaldır':'Sabitle'}</button>`:''}${sil(o)}</span></div>`;
 return `<p class="kilit">🔒 Mesajlar şifrelidir, yalnız grubunuz okur.</p>${sabit.map(o=>`<div class="kutu">📌 <b>${kac(o.rumuz)}:</b> ${kac(o.m.t)}</div>`).join('')}<div class="sohbet" id="sohbetkutu">${l.map(balon).join('')||'<p>İlk selamı sen ver.</p>'}${acilmayan?`<small>${acilmayan} eski mesaj bu anahtarla açılamıyor.</small>`:''}</div>`+
 `<div class="hazir">${HAZIR.map(h=>`<button type="button" data-fa="hazir" data-metin="${h}">${h}</button>`).join('')}</div>${yanit?`<p class="alinti">Yanıtlanan: ${kac(yanit)} <button type="button" data-fa="vazgec">Vazgeç</button></p>`:''}`+yazFormu('mesaj','Mesaj yaz','Gönder')+
 '<small>Yeni mesajlar uygulama açıkken görünür; telefon bildirimi gitmez.</small>'}
function bulusma(){return turden('bulusma').slice(-3).reverse().map(o=>`<div class="kutu"><b>${kac(o.m.t)}</b><br><small>${kac(o.rumuz)} çağırdı · ${o.say['0']||0} geliyor, ${o.say['1']||0} sonra katılacak</small><div class="satir"><button type="button" data-fa="tepki" data-id="${o.id}" data-secim="0" aria-pressed="${o.secim===0}">Geliyorum</button><button type="button" data-fa="tepki" data-id="${o.id}" data-secim="1" aria-pressed="${o.secim===1}">Sonra katılırım</button>${sil(o)}</div></div>`).join('')+yazFormu('bulusma','Ör. Akşam namazı, salonda','Buluşma çağır')}
function odul(){const o=turden('odul').at(-1),s=turden('soz').slice(-8),tamam=durum.toplam>=durum.hedef;
 return (o?`<div class="kutu"><b>Aile ödülü:</b> ${kac(o.m.t)}${tamam?'<br>🎉 Hedef tuttu, ödül hak edildi!':''} ${sil(o)}</div>`:'')+yazFormu('odul','Hedef tutunca ne yapalım?','Ödülü belirle')+
 '<h3>Sözlerim</h3>'+s.map(x=>`<div class="kutu"><b>${kac(x.rumuz)}:</b> ${durum.hedef} vakte ulaşırsak ${kac(x.m.t)}${tamam?' <b>(şimdi sıra sende 🌸)</b>':''} ${sil(x)}</div>`).join('')+yazFormu('soz','Ör. çayları ben demleyeceğim','İkramım olsun')}
function ogren(){const sure=SURELER[haftaNo()%SURELER.length],gorev=GOREVLER[haftaNo()%GOREVLER.length],y=durum.yaptim,n=durum.sayac;
 const soru=[...Array(5)].map((_,i)=>TEST[(haftaNo()*5+i)%TEST.length]);
 const cuz=[...Array(30)].map((_,i)=>{const c=durum.cuz.find(x=>x.no===i+1);return `<button type="button" class="cuz${c?.bitti?' bitti':c?' alindi':''}" data-fa="cuz" data-no="${i+1}" data-is="${!c?'al':c.benim&&!c.bitti?'bitti':''}" title="${c?kac(c.rumuz):'boş'}">${i+1}${c?.bitti?' ✓':''}</button>`}).join('');
 return `<div class="kutu"><b>Haftanın suresi: ${sure}</b><p>${n.sure||0} kişi öğrendi</p><button type="button" data-fa="say" data-tur="sure" ${y.includes('sure')?'disabled':''}>${y.includes('sure')?'✓ Öğrendim':'Öğrendim'}</button> <a href="#sure">Sureyi aç</a></div>`+
 `<div class="kutu"><b>Haftanın görevi</b><p>${gorev}<br><small>${n.gorev||0} kişi yaptı</small></p><button type="button" data-fa="say" data-tur="gorev" ${y.includes('gorev')?'disabled':''}>${y.includes('gorev')?'✓ Yaptım':'Yaptım'}</button></div>`+
 `<div class="kutu"><b>Aile bilgi yarışması</b><p>Grubun toplam puanı: ${n.quiz||0}</p>${y.includes('quiz')?'<small>Bu hafta katıldın. Yeni sorular pazartesi.</small>':`<form id="ailequiz">${soru.map(([s,c],i)=>{const k=(haftaNo()+i)%3,sira=[...c.slice(k),...c.slice(0,k)];return `<p><b>${s}</b><br>${sira.map(x=>`<label class="sik"><input type="radio" name="s${i}" value="${x===c[0]?1:0}" required> ${x}</label>`).join('')}</p>`}).join('')}<button>Cevapları gönder</button></form>`}</div>`+
 `<div class="kutu"><b>Ortak aile hatmi: ${durum.cuz.filter(c=>c.bitti).length}/30</b><p><small>Boş cüze dokun, al. Kendi cüzüne tekrar dokun, bitti olur.</small></p><div class="cuzler">${cuz}</div>${durum.cuz.filter(c=>c.benim&&!c.bitti).map(c=>`<button type="button" data-fa="cuz" data-no="${c.no}" data-is="birak">${c.no}. cüzü bırak</button>`).join('')}${durum.kurucu&&durum.cuz.length?'<button type="button" data-fa="cuz" data-no="1" data-is="sifirla">Yeni hatim başlat</button>':''}</div>`}
function gonul(){const n=durum.sayac,z=n.zikir||0;
 return `<div class="kutu"><b>İyilik kavanozu</b><p>Bu hafta ${n.iyilik||0} iyilik. Her biri bahçeye bir damla.</p><button type="button" data-fa="say" data-tur="iyilik">Bir iyilik yaptım</button></div>`+
 `<div class="kutu"><b>Aile zikri (salavat)</b><p>${z} / 1000</p><div class="cubuk2"><b style="width:${Math.min(100,z/10)}%"></b></div><button type="button" data-fa="say" data-tur="zikir" data-n="33">33 okudum</button> <button type="button" data-fa="say" data-tur="zikir" data-n="100">100 okudum</button></div>`+
 '<h3>Dua listesi</h3>'+turden('dua').slice(-15).reverse().map(o=>`<div class="kutu"><b>${kac(o.rumuz)}:</b> ${kac(o.m.t)}<div class="satir"><button type="button" data-fa="tepki" data-id="${o.id}" data-secim="0" aria-pressed="${o.secim===0}">Dua ettim (${o.say['0']||0})</button>${sil(o)}</div></div>`).join('')+yazFormu('dua','Ör. sınavım için dua edin','Dua iste')+
 '<h3>Teşekkür panosu</h3>'+turden('tesekkur').slice(-15).reverse().map(o=>`<div class="kutu"><b>${kac(o.rumuz)}:</b> ${kac(o.m.t)} ${sil(o)}</div>`).join('')+yazFormu('tesekkur','Ör. beni namaza uyandırdığın için sağ ol','Teşekkür et')}
function takvim(){const b=gunStr(),sira=l=>l.filter(o=>o.m.g>=b).sort((x,y)=>x.m.g<y.m.g?-1:1).map(o=>`<div class="kutu"><b>${tarih(o.m.g)}</b> · ${kac(o.m.t)} <small>(${kac(o.rumuz)})</small> ${sil(o)}</div>`).join('');
 const gunAlan=`<input type="date" name="g" min="${b}" value="${b}" required aria-label="Tarih">`;
 return (ramazanda()?'<div class="kutu"><b>Ramazan modu</b><p>Sahura kaldırma sırasını nöbete, teravih planını buluşmaya yazın.</p><a class="kutu satir" href="#oruc">İftar ve sahur sayacı</a></div>':'')+
 '<h3>Sabah nöbeti</h3>'+sira(turden('nobet'))+yazFormu('nobet','O gün kim uyandıracak?','Nöbeti yaz',gunAlan)+
 '<h3>Aile takvimi</h3>'+sira(turden('takvim'))+yazFormu('takvim','Ör. iftar buluşması, kandil','Ekle',gunAlan)+
 '<h3>Cuma hazırlığı</h3>'+['Gusül veya abdest','Temiz kıyafet ve güzel koku','Kehf suresi','Bol salavat','Ailene dua'].map(x=>`<label class="sik"><input type="checkbox"> ${x}</label>`).join('')}
function ayarlar(){const a=aile(),ben=durum.uyeler.find(u=>u.ben)||{},pay=oku('ailepaylas','')==='1',davet=a.anahtar?a.kod+'-'+a.anahtar:a.kod;
 return `<div class="kutu"><b>Davet kodu</b><p class="kurtarma kucuk">${kac(davet)}</p><a class="kutu satir" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent('5e5 aile grubumuza katıl. Kodun tamamını kopyala: '+davet+'  '+ADRES)}">Daveti WhatsApp’tan gönder</a><small>Bu kodu yalnız ailene gönder; koda sahip olan mesajları okuyabilir.</small></div>`+
 `<div class="kutu"><b>Simgem</b><div class="satir">${SIMGELER.map(s=>`<button type="button" data-fa="simge" data-s="${s}" aria-pressed="${ben.simge===s}" aria-label="${s}">${simge(s)}</button>`).join('')}</div></div>`+
 `<div class="kutu"><button type="button" data-fa="izle" aria-pressed="${!!ben.izliyor}">${ben.izliyor?'✓ Bu hafta yalnız izliyorum':'Bu hafta yalnız izliyorum'}</button><button type="button" data-fa="birvakit">Bu hafta bir vakitle başlıyorum (yalnız ben görürüm)</button><p id="birbilgi" role="status"></p></div>`+
 `<div class="kutu"><label>Haftalık hedef (vakit)<input id="ailehedef" type="number" min="5" max="700" value="${durum.hedef}" inputmode="numeric"></label><button type="button" data-fa="hedef">Hedefi kaydet</button></div>`+
 `<div class="kutu"><b>Üyeler</b>${durum.uyeler.map(u=>`<p>${simge(SIMGELER.includes(u.simge)?u.simge:'farz')} ${kac(u.rumuz)}${u.kurucu?' (kuran)':''}${u.izliyor?' · izliyor':''}${durum.kurucu&&!u.ben?` <button type="button" data-fa="cikar" data-no="${u.no}">Çıkar</button>`:''}</p>`).join('')}${durum.kurucu?'<button type="button" data-fa="yenile">Davet kodunu yenile</button><small>Birini çıkardıysan yenile ve yeni daveti herkese gönder; herkes yeni kodla yeniden katılır.</small>':''}</div>`+
 '<button type="button" data-fa="ayril">Gruptan ayrıl</button>'}
function doldur(){const k=document.getElementById('aileic');if(!k||!aile())return;
 if(!durum){k.innerHTML=`<div class="kutu">${kac(hata_||'Yükleniyor…')}</div>${hata_?'<button type="button" data-fa="birak">Bu grubu cihazdan kaldır</button>':''}`;return}
 const taslak=[...k.querySelectorAll('form[data-ekle] input[name="m"]')].map(i=>[i.closest('form').dataset.ekle,i.value]);
 const c=durum.cagri,yuzde=Math.min(100,Math.round(durum.toplam/durum.hedef*100)),pay=oku('ailepaylas','')==='1';
 k.innerHTML=(c?`<div class="kutu cagri"><b>${kac(c.rumuz)}: “${kac(c.vakit)} namazını kılıyorum, gel.”</b><br><small>${c.dk<1?'az önce':c.dk+' dakika önce'}</small></div>`:'')+
 `<div class="kutu"><b>${kac(durum.ad)}</b>${bahce(durum.hepsi+durum.iyilik)}<p>Bu hafta birlikte <b>${durum.toplam}</b> / ${durum.hedef} vakit · seri ${durum.seri} gün</p><div class="cubuk2"><b style="width:${yuzde}%"></b></div>${durum.toplam>=durum.hedef?'<p>Maşallah, hedefe ulaştınız!</p>':''}<p class="uyeler">${durum.uyeler.map(u=>`<span>${simge(SIMGELER.includes(u.simge)?u.simge:'farz')} ${kac(u.rumuz)}</span>`).join(' ')}</p></div>`+
 `<div class="kutu"><button type="button" data-fa="pay" aria-pressed="${pay}">${pay?'✓ Kıldıklarım ortak hedefe ekleniyor':'Kıldıklarımı ortak hedefe ekle'}</button><p><small>Yalnız sayı gider. İki kişilik grupta diğeri toplamdan senin sayını tahmin edebilir.</small></p><a class="kutu satir" href="#takip">Namazlarımı işaretle</a><button type="button" data-fa="cagri">Birlikte kılalım</button><p id="cagribilgi" role="status"></p><a class="kutu satir" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(vakitAdi()+' namazını kılıyorum, gel.')}">WhatsApp’tan da haber ver</a></div>`+
 bolum('sohbet','Aile sohbeti',sohbet(),turden('mesaj').length||'')+bolum('bulusma','Cemaat buluşması',bulusma())+bolum('odul','Ödül ve sözler',odul())+bolum('ogren','Birlikte öğrenelim',ogren())+bolum('gonul','İyilik, zikir, dua, teşekkür',gonul())+bolum('takvim','Takvim ve nöbet',takvim())+
 bolum('ani','Aile anıları',durum.anilar.map(x=>`<div class="kutu">${tarih(x.hafta)} haftası: <b>${x.toplam} vakit</b>, hedef tuttu</div>`).join('')||'<p>Hedefe ulaştığınız haftalar burada birikir.</p>')+
 bolum('hadis','Haftalık aile sohbeti konusu',konu())+bolum('ayar','Davet, üyeler ve ayarlar',ayarlar());
 for(const[t,v] of taslak){const i=k.querySelector(`form[data-ekle="${t}"] input[name="m"]`);if(i&&v)i.value=v}
 const s=document.getElementById('sohbetkutu');if(s)s.scrollTop=s.scrollHeight}
function konu(){const[b,m,kay]=HADIS40[haftaNo()%HADIS40.length];return `<div class="kutu"><b>${kac(b)}</b><p>${kac(m)}</p><small>${kac(kay)}</small><ol>${SORULAR_.map(s=>`<li>${s}</li>`).join('')}</ol></div>`}
const baslangic=()=>'<h2>Herkese göre başlangıç</h2><a class="kutu satir" href="#cocuk">Çocuklar: oyunla öğrensin</a><a class="kutu satir" href="#yol">Yeni başlayan: tek vakitle, küçük adımlarla</a><a class="kutu satir" href="#ayar">Büyükler: Ayarlar’dan yaşlı modu</a><small>Namaza henüz başlamayan da buradadır: sofrayı kursun, ödülü seçsin, iyilik eklesin. Zorlama; davet et, örnek ol.</small>';
SAYFA.aile=function(){const a=aile(),bas=baslik('farz','Ailece Namaz');
 if(!acik()||!SIFRE.var_)return bas+'<div class="kutu">Aile grubu için sunucu bağlantısı ve güncel bir tarayıcı gerekiyor.</div>'+konu()+baslangic();
 if(!a)return bas+'<p>Ailecek ortak bir hedefe doğru ilerleyin. Kimin kılıp kılmadığı görünmez ve kaydedilmez.</p>'+
  `<form id="ailekur" class="kutu"><b>Aile grubu kur</b><label>Grubun adı<input name="ad" maxlength="40" required placeholder="Bizim ev"></label><label>Sana ne diyelim?<input name="rumuz" maxlength="20" required></label><button>Kur</button></form>`+
  `<form id="ailegir" class="kutu"><b>Davet koduyla katıl</b><label>Davet kodunun tamamı<input name="kod" maxlength="60" required autocomplete="off"></label><label>Sana ne diyelim?<input name="rumuz" maxlength="20" required></label><button>Katıl</button></form><p id="ailehata" role="alert"></p>`+konu()+baslangic();
 son='';setTimeout(()=>yukle(true));return bas+'<div id="aileic"><div class="kutu">Yükleniyor…</div></div>'+baslangic()};
function kaydet(o){jYaz('aile',o);jYaz('ailegonderilen',{});jYaz('aileozet',null);yaz('ailepaylas','');yaz('aileizle','');durum=null;son='';ciz()}
function birak(){localStorage.removeItem('aile');localStorage.removeItem('aileozet');yaz('ailepaylas','');durum=null;ciz()}
addEventListener('submit',async e=>{const f=e.target;
 if(f.id==='ailekur'||f.id==='ailegir'){e.preventDefault();const x=Object.fromEntries(new FormData(f)),d=f.querySelector('button'),hata=document.getElementById('ailehata');d.disabled=true;
  try{if(f.id==='ailekur')kaydet({kod:await cagir('aile_kur',{p_kid:kimlik(),p_rumuz:x.rumuz,p_ad:x.ad}),anahtar:SIFRE.hex(SIFRE.rastgele(16)),rumuz:x.rumuz});
   else{const m=x.kod.match(/([0-9A-Fa-f]{8})(?:\s*-\s*([0-9a-fA-F]{32}))?/);if(!m)throw new Error('Davet kodu tanınmadı.');if(!m[2])throw new Error('Kodun tamamını yapıştır (KOD-ANAHTAR).');
    const kod=m[1].toUpperCase();await cagir('aile_katil',{p_kid:kimlik(),p_rumuz:x.rumuz,p_kod:kod});kaydet({kod,anahtar:m[2].toLowerCase(),rumuz:x.rumuz})}}
  catch(err){d.disabled=false;hata.textContent=err.message}return}
 if(f.id==='ailequiz'){e.preventDefault();const n=[...new FormData(f).values()].reduce((s,v)=>s+ +v,0);try{await cag('aile_say',{p_tur:'quiz',p_n:n});await yukle(true)}catch{}return}
 const tur=f.dataset?.ekle;if(tur){e.preventDefault();const x=Object.fromEntries(new FormData(f)),m={t:x.m.trim()};if(!m.t)return;if(x.g)m.g=x.g;if(tur==='mesaj'&&yanit)m.y=yanit;
  const d=f.querySelector('button');d.disabled=true;try{f.reset();document.activeElement?.blur();yanit=null;await ekle(tur,m)}catch(err){d.disabled=false;d.textContent=err.message}}});
app.addEventListener('toggle',e=>{const id=e.target.dataset?.bolum;if(id)e.target.open?acikBolum.add(id):acikBolum.delete(id)},true);
app.addEventListener('click',async e=>{const d=e.target.closest('button');if(!d)return;const x=d.dataset;
 if('sayma'in x){yaz('sayma',oku('sayma','')==='1'?'':'1');ayar();return}
 const is=x.fa;if(!is||!aile())return;
 const onayla=()=>{if(d.dataset.onay)return true;d.dataset.onay='1';d.textContent='Emin misin? Tekrar bas';return false};
 try{
  if(is==='pay'){yaz('ailepaylas',oku('ailepaylas','')==='1'?'':'1');await yukle(true)}
  else if(is==='cagri'){await cag('aile_ayarla',{p_hedef:null,p_vakit:vakitAdi()});await yukle(true);const b=document.getElementById('cagribilgi');if(b)b.textContent='Gruba yazıldı.'}
  else if(is==='hedef'){const n=+document.getElementById('ailehedef').value;if(n>=5&&n<=700){await cag('aile_ayarla',{p_hedef:n,p_vakit:null});await yukle(true)}}
  else if(is==='hazir'){await ekle('mesaj',{t:x.metin})}
  else if(is==='yanitla'){const o=durum.ogeler.find(o=>o.id===+x.id);yanit=(o.rumuz+': '+o.m.t).slice(0,80);doldur();document.querySelector('form[data-ekle="mesaj"] input')?.focus()}
  else if(is==='vazgec'){yanit=null;doldur()}
  else if(is==='sil'){if(!onayla())return;await cag('aile_oge_islem',{p_id:+x.id,p_islem:'sil',p_secim:0});await yukle(true)}
  else if(is==='sabitle'){await cag('aile_oge_islem',{p_id:+x.id,p_islem:'sabitle',p_secim:0});await yukle(true)}
  else if(is==='tepki'){await cag('aile_oge_islem',{p_id:+x.id,p_islem:'tepki',p_secim:+x.secim});await yukle(true)}
  else if(is==='say'){await cag('aile_say',{p_tur:x.tur,p_n:+(x.n||1)});await yukle(true)}
  else if(is==='cuz'){if(!x.is)return;if(x.is==='sifirla'&&!onayla())return;await cag('aile_cuz_islem',{p_no:+x.no,p_islem:x.is});await yukle(true)}
  else if(is==='simge'){await cag('aile_profil',{p_simge:x.s,p_izliyor:null});await yukle(true)}
  else if(is==='izle'){const y=d.getAttribute('aria-pressed')!=='true';await cag('aile_profil',{p_simge:null,p_izliyor:y});yaz('aileizle',y?'1':'');await yukle(true)}
  else if(is==='birvakit'){yaz('serihedef','1');document.getElementById('birbilgi').textContent='Güzel. Seri hedefin 1 vakit oldu; Gelişimim sayfasında görürsün.'}
  else if(is==='cikar'){if(!onayla())return;await cag('aile_cikar',{p_no:+x.no});await yukle(true)}
  else if(is==='yenile'){if(!onayla())return;const kod=await cag('aile_kod_yenile'),a=aile();jYaz('aile',{...a,kod,anahtar:SIFRE.hex(SIFRE.rastgele(16))});await yukle(true)}
  else if(is==='ayril'){if(!onayla())return;await cag('aile_ayril');birak()}
  else if(is==='birak')birak();
 }catch(err){d.textContent=err.message}});
function ayar(){if(sayfaAdi()!=='ayar'||!oku('tanisma',''))return;document.getElementById('saymakutu')?.remove();
 const s=oku('sayma','')==='1',k=document.createElement('div');k.id='saymakutu';k.className='kutu';
 k.innerHTML=`<b>Kullanım sayımı</b><p><small>Uygulamanın sahibiysen kendi süren sayılara karışmasın diye bunu aç. Her cihazda ayrı açılır.</small></p><button type="button" data-sayma aria-pressed="${s}">${s?'✓ Kullanımım sayılmıyor':'Kullanımımı sayma'}</button>`;
 app.append(k)}
window.aileYukle=()=>yukle();
addEventListener('hashchange',()=>setTimeout(ayar));addEventListener('load',()=>{setTimeout(ayar,100);setTimeout(()=>aile()&&yukle(),2500)});
setInterval(()=>{if(document.hidden||!aile())return;sayfaAdi()==='aile'?yukle():katki()},20000);
setInterval(()=>{if(!document.hidden&&aile()&&sayfaAdi()==='ana')yukle()},60000);
})();
