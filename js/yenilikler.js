// Paylaşım, zekât/fitre, imsakiye, bildirim ayarları, ortak hatim, kullanım süresi (onaylı, takma adla)
const ADRES='https://yavuz55ea.github.io/5e5/';
const SURUM='2.6';
const uuid=()=>crypto.randomUUID?crypto.randomUUID():'10000000-1000-4000-8000-100000000000'.replace(/[018]/g,x=>(x^crypto.getRandomValues(new Uint8Array(1))[0]&15>>x/4).toString(16));
// Meydan kimliğinden ayrı bir numara: kullanım süresi Meydan’daki adla eşleştirilemesin
const kid=()=>{let k=oku('kid','');if(!k){k=uuid();yaz('kid',k)}return k};
const KELIME=['Serçe','Bülbül','Güvercin','Turna','Kırlangıç','Ceylan','Papatya','Lale','Menekşe','Zeytin','İncir','Çınar','Yıldız','Bulut','Deniz','Irmak','Pınar','Yaprak','Fidan','Karanfil'];
const lakap=()=>{let l=oku('lakap','');if(!l){const r=crypto.getRandomValues(new Uint8Array(2));l=KELIME[r[0]%KELIME.length]+' '+(10+r[1]%90);yaz('lakap',l)}return l};
const cagir=(ad,govde)=>istek('/rest/v1/rpc/'+ad,{govde});

// ---------- Kimliksiz sayım ----------
// Numara, ad veya cihaz bilgisi gönderilmez; yalnız “bugün ilk kez mi açtı” gibi evet/hayır bilgisi ve dakika sayılır.
const haftaBasi=()=>{const d=new Date(gunStr()+'T12:00Z');d.setUTCDate(d.getUTCDate()-(d.getUTCDay()+6)%7);return d.toISOString().slice(0,10)};
let sayimSurer=false;
async function sayim(){if(document.hidden||location.search.includes('duzenle')||oku('sayma','')==='1')return;
 if(!acik()||sayimSurer)return;const b=gunStr(),h=haftaBasi(),son=oku('sayimgun',''),acan=son!==b,hafta=oku('sayimhafta','')!==h,
  dk=Date.now()-(+oku('ason',0)||0)>45000?Math.min(30,+oku('bek_a',0)||0):0;
 if(!dk&&!acan&&!hafta)return;sayimSurer=true;
 // Gün ve hafta istekten önce işaretlenir: sayfa hemen yenilenirse ikinci kez sayılmasın
 const eskiHafta=oku('sayimhafta','');yaz('sayimgun',b);yaz('sayimhafta',h);
 try{await cagir('sayim_bildir',{p_acan:acan,p_donen:acan&&son!=='',p_ilk:son==='',p_hafta:hafta,p_dakika:dk,p_bolum:sayfaAdi()||'ana'});
  if(dk){yaz('bek_a',Math.max(0,(+oku('bek_a',0)||0)-dk));yaz('ason',Date.now())}
  if(acan){if(son==='')yaz('ilkgun',b);const fark=oku('ilkgun','')?Math.round((Date.parse(b)-Date.parse(oku('ilkgun','')))/864e5):0;
   cagir('sayim_ek',{p_platform:window.BES_APK?'APK':'Site',p_surum:SURUM,p_ertesi:fark===1,p_yedinci:fark===7}).catch(()=>{})}
 }catch{yaz('sayimgun',son);yaz('sayimhafta',eskiHafta)}
 sayimSurer=false}
setInterval(sayim,60000);

// ---------- Vakit bildirimi ----------
const bildirimAyar=()=>{const a=jOku('bildirim',{});return {kapali:Array.isArray(a.kapali)?a.kapali:[],erken:a.erken===15?15:0}};
// Android uygulaması: önümüzdeki 30 günün alarmlarını telefona kurdurur
function alarmKur(){if(!window.BESAndroid?.alarmKur)return;const l=[];
 if(oku('hatirlat')==='1'){const a=bildirimAyar();for(let g=0;g<30;g++){const gun=gunStr(-g),t=vakitler(gun);
  for(const [i,ad] of VAKITAD){if(a.kapali.includes(i))continue;const z=Date.parse(gun+'T'+t[i]+':00+03:00'),plan=planCumle(ad);
   for(const once of a.erken?[0,15]:[0]){const an=z-once*60000;if(an<=Date.now())continue;
    l.push({k:g*20+i*2+(once?1:0),z:an,b:once?`${ad} vaktine 15 dakika`:`${ad} vakti (${t[i]})`,m:once?'Hazırlanmak için güzel bir zaman.':(plan||'Hesaplanan vakittir.')})}}}}
 if(oku('cumaon','')==='1')for(let g=0;g<30;g++){const gun=gunStr(-g);if(new Date(gun+'T12:00Z').getUTCDay()!==5)continue;const an=Date.parse(gun+'T'+vakitler(gun)[2]+':00+03:00')-36e5;if(an>Date.now())l.push({k:900+g,z:an,b:'Cuma namazına 1 saat',m:'Abdestini al, hazırlan.'})}
 BESAndroid.alarmKur(JSON.stringify(l))}

// ---------- Sayfalar ----------
const para=n=>n.toLocaleString('tr',{maximumFractionDigits:2})+' TL';
const sayi=id=>Math.max(0,parseFloat(String(document.getElementById(id)?.value||'').replace(/\./g,'').replace(',','.'))||0);
function zekatHesapla(){const d=document.getElementById('zsonuc2');if(!d)return;
 const gram=sayi('z_gram'),toplam=sayi('z_nakit')+sayi('z_altin')*gram+sayi('z_diger')+sayi('z_mal')+sayi('z_alacak')-sayi('z_borc'),nisab=80.18*gram;
 d.innerHTML=!gram?'<p>Önce bir gram altının bugünkü fiyatını yaz.</p>':toplam>=nisab?`<p>Zekâta tabi toplam: <b>${para(toplam)}</b><br>Nisab: ${para(nisab)}</p><p class="dev">${para(toplam*0.025)}</p><p>Bu mal üzerinden bir kamerî yıl geçtiyse vereceğin zekât (kırkta bir).</p>`:`<p>Toplam ${para(Math.max(0,toplam))}, nisabın (${para(nisab)}) altında. Zekât farz olmaz.</p>`}
function fitreHesapla(){const d=document.getElementById('fsonuc');if(!d)return;const t=sayi('f_kisi')*sayi('f_tutar');d.innerHTML=t?`<p class="dev">${para(t)}</p>`:''}
const alan=(id,ad)=>`<label>${ad}<input id="${id}" inputmode="decimal" class="zgir" placeholder="0"></label>`;
const ramazanGunleri=()=>[...Array(29)].map((_,i)=>new Date(Date.parse(RBAS+'T12:00Z')+i*864e5).toISOString().slice(0,10));

const paylasMetni='5e5: namazı ve İslam’ı adım adım öğrenmek için bir uygulama.';
const paylasDugmeleri=()=>`<div class="satir orta"><a class="kutu" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(paylasMetni+' '+ADRES)}">WhatsApp</a><a class="kutu" target="_blank" rel="noopener" href="https://t.me/share/url?url=${encodeURIComponent(ADRES)}&text=${encodeURIComponent(paylasMetni)}">Telegram</a><button data-kopyala>Bağlantıyı kopyala</button></div>`;

let hatimVeri=null,hatimHata='';
async function hatimYukle(){if(!acik()){hatimHata='Sunucu kurulunca açılacak.';return hatimCiz()}
 try{hatimVeri=await cagir('hatim_durum',{p_kid:kid()});hatimHata='';
  yaz('hatimsay',hatimVeri.length);jYaz('cuzum',hatimVeri.flatMap(h=>h.cuzler.filter(c=>c.benim&&!c.bitti).map(c=>({ad:h.ad,no:c.no}))))}
 catch(e){hatimHata='Ortak hatim şu an açılamadı. ('+e.message+')'}hatimCiz()}
function hatimCiz(){const d=document.getElementById('ortakalan');if(!d)return;
 if(hatimHata){d.innerHTML=`<p>${kac(hatimHata)}</p>`;return}
 if(!hatimVeri){d.innerHTML='<p>Yükleniyor…</p>';return}
 d.innerHTML=hatimVeri.length?hatimVeri.map(h=>{const bitti=h.cuzler.filter(c=>c.bitti).length;
  return `<div class="kutu"><b>${kac(h.ad)}</b><p>${bitti}/30 cüz okundu · ${30-h.cuzler.length} cüz boşta</p><div class="cubuk2"><b style="width:${bitti/30*100}%"></b></div>`+
  [...Array(30)].map((_,i)=>{const c=h.cuzler.find(x=>x.no===i+1),v=`data-h="${+h.id}" data-n="${i+1}"`;
   return `<div class="satir cuzsatir"><b>${i+1}. cüz</b>${!c?`<button data-cuzal ${v}>Ben alayım</button>`:`<span>${c.bitti?'✓ ':''}${kac(c.takma)}${c.benim?' (sen)':''}</span>`+(c.benim&&!c.bitti?`<button data-cuzis="bitti" ${v}>Okudum</button><button data-cuzis="birak" ${v}>Bırak</button><button data-cuzac="${i}">Aç</button>`:'')}</div>`}).join('')+'</div>'}).join(''):'<p>Açık bir ortak hatim yok. Yönetici başlatınca burada görünür.</p>'}

Object.assign(SAYFA,{
zekat(){return baslik('farz','Zekât ve Fitre')+'<h2>Zekât</h2><div class="kutu">'+alan('z_gram','Bir gram altının bugünkü fiyatı (TL)')+alan('z_nakit','Nakit ve banka (TL)')+alan('z_altin','Altın (saf altın gramı)')+alan('z_diger','Döviz, gümüş ve benzeri (TL karşılığı)')+alan('z_mal','Satılık ticaret malı (TL)')+alan('z_alacak','Alacakların (TL)')+alan('z_borc','Borçların (TL)')+'<div id="zsonuc2" aria-live="polite"></div></div><h2>Fitre</h2><div class="kutu">'+alan('f_kisi','Kaç kişi için')+alan('f_tutar','Kişi başı fitre (TL)')+'<small>Fitre tutarını Diyanet her Ramazan öncesi açıklar. 2026 yılında 240 TL idi; 2027 tutarı açıklanınca onu yaz.</small><div id="fsonuc" aria-live="polite"></div></div><small>Yazdıkların kaydedilmez ve gönderilmez. Nisab 80,18 gram altındır (Hanefî). Özel durumlarda bir din görevlisine sor.</small>'},
imsakiye(){return baslik('yildiz','İmsakiye 2027')+`<p>${kac(sehir)} · Ramazan 8 Şubat – 8 Mart 2027</p><table class="tablo"><tr><th>Gün</th><th>Tarih</th><th>İmsak</th><th>İftar</th></tr>${ramazanGunleri().map((g,i)=>{const t=vakitler(g);return `<tr${g===gunStr()?' class="simdi"':''}><td>${i+1}</td><td>${gunAdi(g)}</td><td>${t[0]}</td><td>${t[4]}</td></tr>`}).join('')}</table><button data-imsakindir>Metin olarak indir</button><small>Hesaplanan vakitlerdir; resmî Diyanet imsakiyesini esas al. Şehri Ayarlar’dan değiştirebilirsin.</small>`},
bildirim(){const a=bildirimAyar(),acikMi=oku('hatirlat')==='1';return baslik('yildiz','Vakit Bildirimi')+`<div class="kurulum-secim"><button data-hatirlat aria-pressed="${acikMi}"><b>${acikMi?'Açık':'Kapalı'}</b><small>${window.BESAndroid?.alarmKur?'Uygulama kapalıyken de bildirim gelir':'Tarayıcıda yalnız uygulama açıkken uyarır'}</small></button></div><h2>Hangi vakitler?</h2><div class="satir">${VAKITAD.map(([i,ad])=>`<button data-bvakit="${i}" aria-pressed="${!a.kapali.includes(i)}">${ad}</button>`).join('')}</div><h2>Erken uyarı</h2><div class="satir"><button data-erken="0" aria-pressed="${!a.erken}">Yalnız vakitte</button><button data-erken="15" aria-pressed="${a.erken===15}">15 dakika önce de</button></div>`+(window.BESAndroid?.widgetKur?`<h2>Bildirim çubuğu</h2><div class="kurulum-secim"><button data-sabit aria-pressed="${oku('sabit','')==='1'}"><b>${oku('sabit','')==='1'?'✓ Vakitler sabit duruyor':'Bugünün vakitlerini sabit tut'}</b><small>Geri sayım ve günün saatleri; kilit ekranında da görünür</small></button></div>`:'')+
 (window.BESAndroid?.alarmKur?'<small>Bildirimler 30 gün ileriye kurulur; ara sıra uygulamayı açman yeter. Bazı telefonlarda pil tasarrufu bildirimi geciktirebilir.</small>':'<div class="kutu"><p>Kapalıyken de hatırlatsın istersen telefon takvimine ekle veya Android uygulamasını kur.</p><button data-ics>Takvim dosyasını indir</button></div>')},
ortak(){setTimeout(hatimYukle);return baslik('kuran','Ortak Hatim')+`<p>Bir cüz al, okuyunca işaretle. Sen <b>${kac(lakap())}</b> olarak görünürsün.</p><div id="ortakalan"></div>`},
paylas(){return baslik('sor','Paylaş')+`<p>Hoşuna gittiyse bir arkadaşına gönder; öğrenmesine vesile ol.</p>${paylasDugmeleri()}<h2>Karekod</h2><p>Yanındaki kişi telefon kamerasıyla okutsun.</p><div class="karekod">${KAREKOD}</div><p>${ADRES}</p>`},
neyeni(){return baslik('yildiz','Yenilikler')+[['Sürüm 2.6',['Kullanım süresi artık kısa girişleri de sayıyor.','Ayrı onay ekranı kalktı; ad yazmak isteğe bağlı.','Grup: davet bağlantısı ve karekod, okunmamış sayısı, sohbette arama, mesaj kopyalama, hoş geldin.','İnternetsiz dinlemek için sure indirme, hicri tarih, bildirim rehberi.','Android: namazda titreşim, yeni sürüm uyarısı.']],['Sürüm 2.5',['Grup sohbeti ayrı ekranda: [+] ile dua, anket, çıkartma, buluşma ve daha fazlası.','Kur’an: yer imi, cüze geçiş, ezber modu, tekrar takvimi, zemin ve tam ekran.','Tefekkür, hayat durumları, Ramazan hazırlığı, “Şimdi ne yapayım?” ve daha fazlası.','Menüler ve Ayarlar sadeleşti.']],['Sürüm 2.4',['Kur’an sayfaları sadeleşti; ayetler mushaftaki gibi peş peşe akıyor. Ayete dokununca dinle, anlamı, favori ve paylaş açılır.']],['Sürüm 2.3',['Ana ekranda aile kartı, aile bahçesi, şifreli aile sohbeti, buluşma, ödül, ortak hatim ve daha fazlası.','İsteğe bağlı şifreli yedek ve kurtarma kodu.','Sabah alarmı, kendine mektup, okulda namaz, vesvese yardımı, yaşlı modu ve “hata var” düğmesi.']],['Sürüm 2.2',['Ailece Namaz: davet koduyla grup, ortak haftalık hedef, birlikte kılalım ve aile sohbeti (Meydan bölümünde).']],['Sürüm 2.1',['İsteğe bağlı kullanıcı sözleşmesi: kabul edersen adın ve telefon modelin uygulama sahibine görünür. Ayarlar’dan geri alabilirsin.']],['Sürüm 2.0',['Eski rengârenk tasarım geri geldi: Rengârenk Defter','Toplam 11 tema: Ayarlar → Tema']],['Sürüm 1.9',['Günün ayeti ve hadisi artık en son eklenen yazıyı gösteriyor','Küçük hata düzeltmeleri']],['Sürüm 1.8',['Namaz vakitleri düzeltildi (Diyanet temkin süreleri)','Sure başlarında besmele','Kıble pusulası manyetik sapmayı hesaba katıyor','Yazı tipleri internetsiz de çalışıyor']],['Sürüm 1.7',['Yeni görünüm: Gece teması','Ayarlar’dan Zümrüt veya Gün batımı seçilebilir']],['Sürüm 1.6',['40 Hadis: günlük hayattan örneklerle','Testte bilemediğin sorular birkaç gün sonra yine gelir','Nafile namazlar ve bugünkü vakitleri']],['Sürüm 1.5',['Sade ana sayfa ve kısa ilk giriş','Arama artık bütün sayfaları tarıyor','İslam nedir, Kelime-i Şehadet, Allah var mı','Kur’an: sesli dinleme ve tekrar, sure özetleri, secde ayetleri, okuma hedefi','Kıble pusulası, kerahat vakitleri, siyer, helal-haram','Karekodla telefon değiştirme','Türkçe meal kaldırıldı; anlam için Diyanet bağlantısı']],['Sürüm 1.4',['Kur’an’da kaldığın ayetten devam','Bildirim çubuğunda bugünün vakitleri (Android)','Davet kartında karekod','Sana uygun başlangıç soruları','Daha sade: boş bölümler gizlendi']],['Sürüm 1.3',['Elifba: harfler, harekeler, harf oyunu','Çocuk bölümü','Yakındaki camiler','Android ana ekran widget’ı','Meydan kimliği yedeğe eklendi']],['Sürüm 1.2',['Android uygulamasında vakit bildirimi','Vakit vakit bildirim ayarı','Namazda okunanların Arapçası','Zekât ve fitre hesaplayıcı, imsakiye','Ortak hatim','Paylaşım ve karekod','Resimli ana ekrana ekleme anlatımı']],['Sürüm 1.1',['Adım adım kurulum','Alttaki menü ve açıklamalı listeler']]].map(([v,l])=>`<div class="kutu"><b>${v}</b>${liste(l)}</div>`).join('')}
});
Object.assign(DEVAMAD,{zekat:'Zekât ve Fitre',imsakiye:'İmsakiye',ortak:'Ortak Hatim'});

// Ana ekrana ekleme: adımların çizimi
const cizTel=(no,yazi,ic)=>`<figure class="tel"><svg viewBox="0 0 120 190" aria-hidden="true"><rect x="4" y="4" width="112" height="182" rx="18" fill="var(--kart)" stroke="currentColor" stroke-width="3"/><path d="M46 14h28" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>${ic}</svg><figcaption><b>${no}.</b> ${yazi}</figcaption></figure>`;
const hedefH=(x,y)=>`<circle cx="${x}" cy="${y}" r="15" fill="none" stroke="#c0392b" stroke-width="3"/>`;
const satirlar='<path d="M20 40h80M20 54h64M20 68h72" stroke="currentColor" stroke-width="3" stroke-linecap="round" opacity=".35"/>';
const menu=(y)=>`<rect x="12" y="${y}" width="96" height="86" rx="10" fill="var(--kagit)" stroke="currentColor" stroke-width="2"/><path d="M22 ${y+18}h50M22 ${y+66}h58" stroke="currentColor" stroke-width="3" opacity=".35"/><rect x="18" y="${y+31}" width="84" height="22" rx="6" fill="none" stroke="#c0392b" stroke-width="3"/><text x="60" y="${y+46}" font-size="9.5" text-anchor="middle" fill="currentColor">Ana Ekrana Ekle</text>`;
const simgeEkran='<rect x="22" y="40" width="22" height="22" rx="6" fill="currentColor" opacity=".25"/><rect x="50" y="40" width="22" height="22" rx="6" fill="currentColor" opacity=".25"/><rect x="78" y="40" width="22" height="22" rx="6" fill="#1d6b52"/><text x="89" y="55" font-size="10" text-anchor="middle" fill="#fff">5e5</text>'+hedefH(89,51);
const KURCIZIM=()=>`<h2>iPhone</h2><div class="teller">${cizTel(1,'Alttaki paylaş düğmesine bas',satirlar+'<path d="M50 158v16h20v-16M60 166v-22M53 150l7-7 7 7" fill="none" stroke="currentColor" stroke-width="3"/>'+hedefH(60,160))}${cizTel(2,'“Ana Ekrana Ekle”yi seç',satirlar+menu(86))}${cizTel(3,'Simgeden aç',simgeEkran)}</div><h2>Android</h2><div class="teller">${cizTel(1,'Sağ üstteki üç noktaya bas',satirlar+'<circle cx="100" cy="24" r="2.5" fill="currentColor"/><circle cx="100" cy="32" r="2.5" fill="currentColor"/><circle cx="100" cy="40" r="2.5" fill="currentColor"/>'+hedefH(100,32))}${cizTel(2,'“Ana ekrana ekle”yi seç',menu(24))}${cizTel(3,'Simgeden aç',simgeEkran)}</div>`;

// ---------- Ana sayfa kartları ----------
function anaKartlar(){const yer=app.querySelector('#isaret');if(!yer)return;const k=[],b=gunStr();
 if(oku('surumgor','')!==SURUM)k.push('<a class="kutu" href="#neyeni"><b>Yenilikler var →</b><small>Sürüm '+SURUM+'</small></a>');
 if(new Date(b+'T12:00Z').getUTCDay()===5)k.push('<div class="kutu"><b>Hayırlı cumalar</b><p>Bugün Kehf suresi okumak ve salavat getirmek güzeldir.</p><div class="satir"><a href="#kuran-18"><u>Kehf suresi</u></a><a href="#zikir"><u>Salavat say</u></a></div></div>');
 const kalan=Math.round((Date.parse(RBAS)-Date.parse(b))/864e5);
 if(kalan>0&&kalan<=120)k.push(`<a class="kutu" href="#imsakiye"><b>Ramazan’a ${kalan} gün</b><small>İmsakiyeyi aç →</small></a>`);
 const c=jOku('cuzum',[]);if(Array.isArray(c)&&c.length)k.push(`<a class="kutu" href="#ortak">Aldığın ${c.map(x=>+x.no+'. cüz').join(', ')} seni bekliyor →</a>`);
 if((+oku('dakika',0)||0)>=10)k.push(`<div class="kutu"><b>Arkadaşını davet et</b><p>Hoşuna gittiyse paylaş.</p>${paylasDugmeleri()}<details><summary>Karekod göster</summary><div class="karekod">${KAREKOD}</div></details></div>`);
 yer.insertAdjacentHTML('beforebegin',k.join(''))}
function yeniCiz(){const s=sayfaAdi()||'ana';
 if(s==='ana')anaKartlar();
 if(s==='neyeni')yaz('surumgor',SURUM);
 if(s==='ortak')hatimCiz();
 if(s==='ayar')app.insertAdjacentHTML('beforeend','<a class="kutu satir" href="#bildirim">Vakit bildirimi</a>');
 if(s==='kur')app.querySelector('h1')?.insertAdjacentHTML('afterend',KURCIZIM());
 if(s==='tamnamaz')app.querySelectorAll('details>summary').forEach(x=>{const m=/^Kunut (\d)$/.exec(x.textContent);if(m)x.insertAdjacentHTML('afterend',`<div class="ar">${ARKUNUT[m[1]-1]}</div>`)});}

app.addEventListener('click',async e=>{const h=e.target.closest('button');if(!h)return;const x=h.dataset;
 if('basla'in x){yaz('surumgor',SURUM);alarmKur()}
 if('kopyala'in x){try{await navigator.clipboard.writeText(ADRES);h.textContent='Kopyalandı ✓'}catch{h.textContent=ADRES}}
 if('imsakindir'in x)indir(new Blob([`İmsakiye 2027 - ${sehir} (hesaplanan vakitler)\r\n`+ramazanGunleri().map((g,i)=>{const t=vakitler(g);return `${i+1}. gün ${g}  imsak ${t[0]}  iftar ${t[4]}`}).join('\r\n')],{type:'text/plain'}),'5e5-imsakiye-2027.txt');
 if('hatirlat'in x){if(oku('hatirlat')==='1')window.BESAndroid?.izinIste?.();alarmKur()}
 if(x.bvakit!==undefined){const a=bildirimAyar(),i=+x.bvakit;a.kapali=a.kapali.includes(i)?a.kapali.filter(v=>v!==i):[...a.kapali,i];jYaz('bildirim',a);alarmKur();tazele()}
 if(x.erken!==undefined){const a=bildirimAyar();a.erken=+x.erken;jYaz('bildirim',a);alarmKur();tazele()}
 if('ics'in x)takvim();
 if('cuzal'in x||x.cuzis){h.disabled=true;
  try{if('cuzal'in x)await cagir('cuz_al',{p_kid:kid(),p_takma:lakap(),p_hatim:+x.h,p_no:+x.n});else await cagir('cuz_degistir',{p_kid:kid(),p_hatim:+x.h,p_no:+x.n,p_islem:x.cuzis});await hatimYukle()}
  catch(err){const u=document.getElementById('uyari');u.innerHTML=`<span>${kac(err.message)}</span><button data-kapat>Tamam</button>`;u.hidden=false;await hatimYukle()}}});
app.addEventListener('input',e=>{if(e.target.matches('.zgir')){zekatHesapla();fitreHesapla()}});
addEventListener('load',()=>{alarmKur();setTimeout(sayim,3000)});
// Şehir veya plan değişince alarmlar yenilenir
app.addEventListener('change',e=>{if(e.target.id==='sehir'||e.target.dataset?.plan)alarmKur()});

// Namazda okunanların toplu listesi (Arapça + okunuş)
{const eski=SAYFA.namaz;SAYFA.namaz=()=>eski()+'<h2>Namazda okunanlar</h2>'+Object.keys(D).map(k=>`<details class="okunan"><summary>${D[k][0]}</summary>${soz([k])}</details>`).join('')}
