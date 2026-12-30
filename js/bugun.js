// Dört kapı, sıradaki vakit, namaz planı, 40 günlük yol, takıldım, onay, kurulum ve yedek hatırlatması

// ---------- Dört kapı ----------
const KAPILAR={
 ogren:['Öğren','kuran',[['yol','40 Günlük Yol','kuran'],['tamnamaz','Baştan Sona Namaz','namaz'],['abdest','Abdest'],['temizlik','Gusül ve Teyemmüm','abdest'],['namaz','Resimli Namaz','namaz'],['ozel','Özel Namazlar','namaz'],['kuran','Kur’an'],['sure','Namaz Sureleri'],['farz','32 Farz'],['ahlak','Güzel Ahlak'],['esma','Esmâ-i Hüsnâ','yildiz'],['sozluk','Dinî Sözlük','kuran'],['test','Mini Test','neden'],['elifba','Elifba','kuran'],['cocuk','Çocuk Bölümü','yildiz']]],
 ibadet:['İbadetim','farz',[['gelisim','Gelişimim','yildiz'],['takip','Namaz Takibi','farz'],['plan','Namaz Planım','namaz'],['hatim','Hatim Takibi','kuran'],['oruc','Oruç ve Ramazan','yildiz'],['teravih','Teravih','yildiz'],['yanildim','Namazda Yanıldım','neden'],['zikir','Zikirmatik','ahlak'],['hesap','Kaza Hesapla','farz'],['kaza','Kaza Sayacı','farz'],['gunler','Dini Günler','yildiz'],['bildirim','Vakit Bildirimi','yildiz'],['imsakiye','İmsakiye','yildiz'],['zekat','Zekât ve Fitre','farz'],['cami','Yakındaki Camiler','namaz'],['isteksiz','Canım istemiyor','ahlak'],['mektup','Kendime Mektup','ahlak'],['okulda','Okulda ve İşte Namaz','namaz'],['vesvese','Vesvese Yardımı','abdest'],['sabah','Sabah Alarmı','yildiz']]],
 kesfet:['Keşfet','neden',[['neden','Neden?'],['onemli','Neden Önemli?','neden'],['dert','Bugün nasılsın?','ahlak'],['peygamber','Peygamberimiz','kuran'],['kissa','Kıssalar','kuran'],['dua','Günlük Dualar','sure']]],
 birlikte:['Meydan','sor',[['meydan','Meydan','sor'],['aile','Ailece Namaz','farz'],['sor','Soru Sor'],['oneri','Öneriler','yildiz'],['kardeslik','Kardeşlik','ahlak'],['indir','Android uygulaması','yildiz'],['ortak','Ortak Hatim','kuran'],['paylas','Paylaş','sor'],['neyeni','Yenilikler','yildiz']]]};
SAYFA.indir=()=>{const l=(window.BES_APK?[]:window.APKLAR||[]).filter(x=>/^[^\/\\]+\.apk$/i.test(x.dosya||''));
 const uzaktan=sunucu('oneri').filter(x=>x.kategori==='APK'&&/^https:\/\//.test(x.kaynak||''));
 const kart=(ad,a,href)=>`<div class="kutu"><b>${kac(ad)}</b><p>${kac(a||'')}</p><a class="kutu satir hatir" href="${href}" download>İndir</a></div>`;
 return baslik('yildiz','Android uygulaması')+(window.BES_APK?'<p>Zaten Android uygulamasını kullanıyorsun. Yeni sürüm çıkarsa buradan indirebilirsin.</p>':'<p>Telefonuna APK olarak kurabilirsin.</p>')+
 [...uzaktan.map(x=>kart(x.baslik,x.metin,kac(x.kaynak))),...l.map(x=>kart(x.ad,x.aciklama,'apk/'+encodeURIComponent(x.dosya)))].join('')+
 '<div class="kutu"><b>Nasıl kurulur?</b><ol><li>“İndir”e dokun.</li><li>İnen dosyayı aç.</li><li>Android “bilinmeyen uygulama” izni isterse, dosyayı açtığın uygulamaya izin ver.</li><li>“Yükle”ye dokun.</li></ol><p>Play Store dışından yüklenen her uygulamada Android uyarı gösterebilir. Dosyayı yalnız bu siteden indir.</p></div>'};
// Her bölüm: başlıklar altında, ne işe yaradığı yazılı satırlar
const ACIKLAMA={isteksiz:'Zor günde küçük bir adım',mektup:'Neden başladım?',okulda:'Yer, abdest, vakit',vesvese:'Şüpheye düşünce',sabah:'Sabah namazına kalk',aile:'Ortak hedef ve aile sohbeti',elifba:'Arap harfleri ve harekeler',cocuk:'Sade dersler ve küçük oyunlar',cami:'Haritada en yakın camiler',bildirim:'Hangi vakitte uyarılacağın',imsakiye:'Ramazan 2027 imsak ve iftar',zekat:'Ne kadar vereceğini hesapla',ortak:'Arkadaşlarla cüz paylaşımı',paylas:'Arkadaşına gönder, karekod',neyeni:'Bu sürümde neler değişti',yol:'Her gün küçük bir ders',tamnamaz:'Şartlarıyla namaz, baştan sona',abdest:'Nasıl alınır, ne bozar',temizlik:'Boy abdesti ve toprakla abdest',namaz:'Çizimlerle adım adım',ozel:'Cuma, bayram, cenaze, yolculuk',kuran:'Tamamı, Arapça',sure:'Namazda okunan sureler',farz:'Kısaca 32 farz',ahlak:'Güzel davranışlar ve örnekleri',esma:'Allah’ın güzel isimleri',sozluk:'Farz, vacip, sünnet ne demek',test:'Öğrendiğini dene',
 takip:'Bugün kıldıklarını işaretle',plan:'Hangi namazı ne zaman kılacaksın',zikir:'Sayarak zikir',yanildim:'Ne oldu seç, çözümü gör',gelisim:'Serin, hedefin ve grafiklerin',hatim:'Cüz cüz hatmini izle',hesap:'Borcunu tahmin et',kaza:'Kıldıkça düş',oruc:'İftar, sahur ve oruç takibi',teravih:'Kılınışı ve rekât sayacı',gunler:'Kandil ve bayram tarihleri',
 neden:'Aklındaki sorulara cevaplar',onemli:'İman, namaz, oruç neden önemli',dert:'Haline uygun ayetler',peygamber:'Hayatı, kısa bölümlerle',kissa:'Peygamber kıssaları',dua:'Günlük hayatta okunanlar',
 meydan:'İsimsiz soru, sohbet, anket',sor:'Yöneticiye soru gönder',oneri:'Kitap ve bağlantılar',kardeslik:'Arayı güzelleştiren görevler',indir:'Telefonuna APK olarak kur'};
const GRUPLAR={ogren:[['Namaza başlangıç',['yol','tamnamaz','namaz','abdest','temizlik','ozel']],['Kur’an',['elifba','kuran','sure']],['Bilgi',['farz','ahlak','esma','sozluk','test']],['Çocuklar',['cocuk']]],
 ibadet:[['Zor anlar',['isteksiz','vesvese','okulda','sabah','mektup']],['Her gün',['takip','plan','bildirim','zikir','cami','yanildim']],['İlerlemem',['gelisim','hatim','hesap','kaza']],['Özel zamanlar',['oruc','teravih','imsakiye','zekat','gunler']]],
 kesfet:[['Merak ettiklerin',['neden','onemli','dert']],['Okumalık',['peygamber','kissa','dua']]],
 birlikte:[['Birlikte',['meydan','aile','sor','ortak','kardeslik','oneri']],['Uygulama',['paylas','indir','neyeni']]]};
const liste2=(k,kartlar)=>{const g=sunucu('gizle').map(x=>x.baslik);return GRUPLAR[k].map(([baslikAdi,sirali])=>{
 const bos={oneri:!sunucu('oneri').some(x=>x.kategori!=='APK'),ortak:!(+oku('hatimsay',0)>0),indir:!!window.BES_APK};
 const l=sirali.map(y=>kartlar.find(x=>x[0]===y)).filter(x=>x&&!bos[x[0]]&&!g.includes(x[0]));
 return l.length?(k==='ibadet'?`<details class="kume"${baslikAdi==='Her gün'?' open':''}><summary>${baslikAdi}</summary>`:`<h2>${baslikAdi}</h2>`)+l.map(([y,ad,s])=>`<a class="kutu sira" href="#${y}">${simge(s||y)}<span><b>${ad}${y==='sor'?' <i id="yeni"></i>':''}</b><small>${ACIKLAMA[y]||''}</small></span></a>`).join('')+(k==='ibadet'?'</details>':''):''}).join('')};
for(const [k,[ad,ik,kartlar]] of Object.entries(KAPILAR))SAYFA[k]=()=>baslik(ik,ad)+liste2(k,kartlar)+(k==='kesfet'?sunucu('bolum').filter(b=>!(b.kategori||'').startsWith('sayfa')).map(b=>`<a class="kutu satir" href="#bolum-${b.id}">${simge('farz')} ${kac(b.baslik)}</a>`).join(''):'');

// ---------- Alttaki menü ----------
function altCiz(){const n=document.getElementById('alt');if(!n)return;const s=sayfaAdi()||'ana';
 const nerede=KAPILAR[s]?s:Object.keys(KAPILAR).find(k=>KAPILAR[k][2].some(x=>x[0]===s))||(s==='ana'?'ana':'');
 n.hidden=false;n.innerHTML=[['ana','Bugün','ev'],...Object.entries(KAPILAR).map(([k,[ad,ik]])=>[k,ad,ik])].map(([k,ad,ik])=>`<a href="#${k}"${k===nerede?' aria-current="page"':''}>${simge(ik)}<span>${ad}</span></a>`).join('')}

// ---------- Sıradaki vakit ve plan ----------
const PLANVAKIT=[['Sabah',0],['Öğle',2],['İkindi',3],['Akşam',4],['Yatsı',5]];
const planCumle=ad=>{const p=String(jOku('plan',{})[ad]||'').trim();return p?`${ad} namazını ${p} kılacağım.`:''};
function sonrakiVakit(simdi=Date.now()){for(let k=0;k<2;k++){const g=gunStr(-k),t=vakitler(g);for(const [ad,i] of PLANVAKIT){const an=Date.parse(g+'T'+t[i]+':00+03:00');if(an>simdi)return {ad,saat:t[i],kalan:an-simdi}}}}
function sonrakiCiz(){const d=document.getElementById('sonraki');if(!d)return;const s=sonrakiVakit();if(!s)return;
 const dk=Math.ceil(s.kalan/60000),sure=dk>=60?`${dk/60|0} saat ${dk%60} dk`:`${dk} dk`,plan=planCumle(s.ad);
 d.innerHTML=`<small>Sıradaki vakit · ${kac(sehir)} · <a href="#ayar"><u>değiştir</u></a></small><div class="sayac">${s.ad} ${s.saat}</div><p>${sure} kaldı</p>${plan?`<p><i>“${kac(plan)}”</i></p>`:'<a href="#plan"><u>Ne zaman kılacağını planla</u></a>'}`}
setInterval(sonrakiCiz,20000);

// ---------- 40 günlük yol: [başlık, ders, sayfa, uygulama, soru] ----------
const YOL=[
['Allah’ı tanı','İhlâs suresi Allah’ın bir olduğunu anlatır.','sure','İhlâs’ı üç kez oku, anlamına bak.','“Samed” sana ne anlatıyor?'],
['Abdestin farzları','Yüz, kollar, başı mesh ve ayaklar.','abdest','Bir kez yavaşça abdest al.','Hangi farz eksik kalırsa abdest olmaz?'],
['Abdesti bozanlar','Neyin bozup bozmadığını bilmek rahatlatır.','abdest','Arama kutusunda merak ettiğin iki şeyi ara.','Oturarak uyumak bozar mı?'],
['Fâtiha’ya başla','Her rekâtta okunur.','sure','İlk üç ayeti bir bilenden dinleyip tekrar et.','“Yalnız sana kulluk ederiz” ne demek?'],
['İlk namazın','İki rekât ile başla.','namaz','Resimli anlatıma bakarak iki rekât kıl.','En çok hangi adımda zorlandın?'],
['İmanın şartları','İman altı esasa inanmaktır.','farz','Altı şartı ezberden say.','Hangisini daha iyi öğrenmek istiyorsun?'],
['İslam’ın şartları','Beş temel ibadet.','farz','Beşini sırayla yaz.','Bugün hangisini yerine getirdin?'],
['Fâtiha’yı tamamla','Kalan ayetler.','sure','Sureyi baştan sona üç kez oku.','Doğru yol için ne istiyoruz?'],
['Kevser suresi','Kur’an’ın en kısa suresi.','sure','Ezberle.','Nimetlere nasıl şükredersin?'],
['Namaz vakitleri','Beş vaktin her biri kendi zamanında kılınır.','plan','Beş vakit için plan cümlesi yaz.','En zor gelen vakit hangisi?'],
['Sübhâneke','Namaza başlarken okunur.','namaz','Okunuşunu beş kez tekrar et.','Allah’ı tesbih etmek ne demek?'],
['Rükû ve secde','Kulluğun en güzel duruşları.','namaz','Tesbihleri ezberle.','Secdede ne hissediyorsun?'],
['Ettehiyyâtü','Oturuşta okunur.','namaz','Yarısını ezberle.','Selam kime veriliyor?'],
['Ettehiyyâtü tamam','Kalan kısmı.','namaz','Baştan sona ezberden oku.','Şehadet cümlesi ne söylüyor?'],
['Setr-i avret ve temizlik','Namazın şartları.','tamnamaz','Namaz için temiz bir yer hazırla.','Altı şartı sayabiliyor musun?'],
['Salli ve Bârik','Peygamberimize dua.','namaz','Salli’yi ezberle.','Salavat neden getirilir?'],
['İhlâs ezber','Zamm-ı sure olarak okunur.','sure','Ezberden iki rekât kıl.','Dün ile bugün namazında ne değişti?'],
['Güzel söz','Dil, ahlakın aynasıdır.','ahlak','Birine güzel bir söz söyle.','Bugün kimi kırdın, kimi sevindirdin?'],
['Gusül','Ne zaman ve nasıl yapılır.','temizlik','Üç farzını ezberle.','Teyemmüm ne zaman yapılır?'],
['Felak suresi','Kötülükten Allah’a sığınmak.','sure','Ezberlemeye başla.','Neden Allah’a sığınırız?'],
['Nâs suresi','Vesveseye karşı.','sure','Felak ile birlikte oku.','Aklını dağıtan şey ne?'],
['Üç rekât namaz','Akşam farzı.','tamnamaz','Kılınışını oku ve uygula.','İlk oturuşta ne okunur?'],
['Dört rekât namaz','Öğle, ikindi, yatsı.','tamnamaz','Farzların 3. ve 4. rekâtını öğren.','O rekâtlarda sure eklenir mi?'],
['Yanılırsan','Sehiv secdesi.','yanildim','Nasıl yapıldığını anlat.','Yanılınca üzülmeli misin?'],
['Peygamberimizin hayatı','Onu tanımak sevmeyi artırır.','peygamber','Üç bölüm oku.','Ahlakından hangisini örnek alacaksın?'],
['Günlük dualar','Güne duayla başlamak.','dua','Yemek dualarını ezberle.','Bugün ne için şükrettin?'],
['Anne baba','İyilik görevi.','ahlak','Evde istenmeden bir iş yap.','Onlar için dua ettin mi?'],
['Vitir namazı','Yatsıdan sonra üç rekât.','tamnamaz','Kunut duasının ilkine başla.','Vitirin hükmü nedir?'],
['Kunut duaları','Vitirde okunur.','tamnamaz','İki duayı tekrar et.','Unutursan ne yaparsın?'],
['Oruç','Sabır ve şükür.','oruc','Orucu bozan üç şeyi öğren.','Unutarak yemek bozar mı?'],
['Cuma','Haftanın özel günü.','ozel','Cuma ve bayram kılınışını oku.','Cuma kime farzdır?'],
['Tövbe','Dönüş kapısı açık.','dert','Samimi bir tövbe et.','Kul hakkı için ne gerekir?'],
['Dua','Aracısız konuşmak.','kesfet','Kendi cümlelerinle dua et.','Ne için dua ettin?'],
['Gıybet','Kardeşliği yıpratır.','ahlak','Bugün kimse hakkında konuşma.','Zorlandığın an hangisiydi?'],
['Kur’an okumak','Az ama her gün.','kuran','Bir sayfa Kur’an oku, anlamına bak.','Hangi ayet dikkatini çekti?'],
['Esmâ-i Hüsnâ','Allah’ı isimleriyle tanımak.','esma','Beş isim öğren.','Hangi isim seni rahatlattı?'],
['Zikir','Kalbi diri tutar.','zikir','33 kez “Sübhânallah” de.','Zikirde aklın nereye gitti?'],
['Kardeşlik','Selam ve hâl hatır.','kardeslik','Bir görevi yap.','Arası bozuk olduğun biri var mı?'],
['Eksiklerin','Takıldığın yerleri gözden geçir.','test','Konu testlerinden ikisini çöz.','Neyi tekrar etmelisin?'],
['Devam','Kırk gün bir başlangıç. Alışkanlık süresi kişiden kişiye değişir.','gelisim','Gelecek ay için bir hedef yaz.','Namaz hayatında neyi değiştirdi?']];
const yolBitti=()=>jOku('yol',[]).map(Number);
const siradakiGun=()=>{const y=yolBitti();const i=YOL.findIndex((_,i)=>!y.includes(i));return i<0?null:i};
function gunKart(i){const [a,ders,h,uyg,soru]=YOL[i],v=yolBitti().includes(i);
 return `<div class="kutu"><b>${i+1}. gün: ${a}</b><p>${ders}</p><p><u>Uygula:</u> ${uyg}</p><p><u>Düşün:</u> ${soru}</p><div class="satir"><a href="#${h}"><u>Dersi aç</u></a><button data-yol="${i}" aria-pressed="${v}">${v?'✓ Tamamlandı':'Tamamladım'}</button></div></div>`}
SAYFA.yol=()=>{const n=siradakiGun(),y=yolBitti();return baslik('kuran','40 Günlük Yol')+`<p>${y.filter(i=>i<40).length}/40 tamamlandı.</p>`+(n===null?'<div class="kutu"><b>Maşallah, 40 günü tamamladın. Yola devam.</b></div>':gunKart(n))+'<details><summary>Bütün günler</summary>'+YOL.map((_,i)=>gunKart(i)).join('')+'</details>'};

// ---------- Namaz planım ----------
SAYFA.plan=()=>{const p=jOku('plan',{});return baslik('namaz','Namaz Planım')+'<p>Her vakit için ne zaman ve nerede kılacağını yaz. Belli bir plan, hatırlamayı kolaylaştırır.</p>'+PLANVAKIT.map(([ad])=>`<div class="kutu"><label>${ad} namazını<input data-plan="${ad}" maxlength="60" value="${kac(p[ad]||'')}" placeholder="${ad==='Öğle'?'okulda, yemekten sonra':'ne zaman, nerede'}"></label><span>kılacağım.</span></div>`).join('')+'<small>Yazdıkların kendiliğinden kaydedilir.</small>'};

// ---------- Takıldım ----------
const takildiKutu=(tur,i,n)=>`<div class="takildi"><button data-takildi="${tur} ${i}/${n}">Burada takıldım</button></div>`;
async function takildiGonder(b){const k=b.closest('.takildi'),not=k.querySelector('textarea').value.trim().slice(0,400),d=k.querySelector('p');b.disabled=true;
 try{const kod=await istek('/rest/v1/rpc/soru_sor',{govde:{p_soru:`[Takıldım: ${b.dataset.tgonder}] ${not||'(not yazılmadı)'}`}});yaz('kodlar',JSON.stringify([kod,...kodlar()].slice(0,100)));d.textContent='Ulaştı. Cevap “Soru Sor” sayfasında görünecek.'}
 catch(e){d.textContent='Gönderilemedi: '+e.message;b.disabled=false}}

// ---------- Açık onay ----------
const ONAY='2';
const onayli=()=>oku('onay','')===ONAY;
function onayKutu(){return `<div class="kutu"><b>Meydan kuralları</b>${liste(KURALLAR)}<b>Bilgilerin</b><p>Mesajların, oyların, şikâyetlerin ve Ayarlar’a adını yazdıysan adın sunucuda saklanır. Diğer kullanıcılar adını görmez; takma adınla veya “İsimsiz” görünürsün. <b>Yönetici, veri dosyasını indirdiğinde adını mesajların ve oylarınla birlikte görebilir.</b> Dinî konularda yazdıkların hassas bilgi sayılır. <a href="#gizlilik"><u>Gizlilik sayfası</u></a></p>
 <label class="onay"><input type="checkbox" data-onayk> Kuralları kabul ediyorum.</label><label class="onay"><input type="checkbox" data-onayk> Bu bilgilerin saklanmasına açık rıza veriyorum.</label><button data-onayver disabled>Meydan’a gir</button></div>`}
// Ad ve onay zamanı yalnızca yöneticinin erişebildiği ayrı tabloda tutulur
async function onayGonder(){if(!onayli()||!acik())return;const ad=oku('ad','').trim().slice(0,30);if(oku('onaygitti',null)===ad)return;
 try{await rpc('onay_ver',{p_ad:ad||null});yaz('onaygitti',ad)}catch(e){console.warn(e.message)}}
async function verilerimIndir(){const d=document.getElementById('vdurum');try{const v=await rpc('verilerim',{});indir(new Blob([JSON.stringify({cihazdaki:JSON.parse(yedekMetni()).veri,sunucudaki:v},null,2)],{type:'application/json'}),'5e5-verilerim.json');d.textContent='İndirildi.'}catch(e){d.textContent='Alınamadı: '+e.message}}
async function verilerimSil(b){const d=document.getElementById('vdurum');if(b.textContent!=='Emin misin? Tekrar bas'){b.textContent='Emin misin? Tekrar bas';return}
 try{await rpc('verilerimi_sil',{});yaz('onay','');yaz('onaygitti','');d.textContent='Meydan verilerin silindi.'}catch(e){d.textContent='Silinemedi: '+e.message}b.textContent='Meydan verilerimi sil'}

// ---------- Kurulum, kalıcı depolama, yedek hatırlatması ----------
const uygulamaGibi=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
let kurTeklifi=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();kurTeklifi=e});
navigator.storage?.persist?.().catch?.(()=>{});
if(!oku('yedektar',''))yaz('yedektar',gunStr());
const yedekGecti=()=>Date.parse(gunStr())-Date.parse(oku('yedektar',gunStr()))>=30*864e5;
function bakimKartlari(){return (yedekGecti()?'<a class="kutu" href="#yedek">Bir aydır yedek almadın. Bilgilerin kaybolmasın →</a>':'')+
 (location.protocol.startsWith('http')&&!uygulamaGibi()&&!oku('kurkapat','')?'<div class="kutu"><a href="#kur"><b>Uygulamayı ana ekrana ekle →</b></a><small>Verilerin daha güvende olur, internetsiz de açılır.</small><button class="yildiz" data-kurkapat>Sonra</button></div>':'')}
SAYFA.kur=()=>baslik('ev','Ana Ekrana Ekle')+(kurTeklifi?'<button data-yukle>Şimdi ekle</button>':'')+
 '<div class="kutu"><b>iPhone / iPad (Safari)</b>'+liste(['Siteyi Safari’de aç.','Paylaş düğmesine bas (kare ve yukarı ok).','“Ana Ekrana Ekle”yi seç.','“Ekle”ye bas.','Bundan sonra uygulamayı ana ekrandaki simgeden aç.'])+'</div><div class="kutu"><b>Android (Chrome)</b>'+liste(['Siteyi Chrome’da aç.','Sağ üstteki üç noktaya bas.','“Ana ekrana ekle” veya “Uygulamayı yükle”yi seç.','Onayla.'])+'</div><div class="kutu"><b>Neden gerekli?</b><p>iPhone’da Safari sekmesinde kullanılan sitenin verileri bir süre girilmezse silinebilir. Ana ekrana eklenen uygulama bundan etkilenmez. Safari’den ana ekrana geçerken bilgiler taşınmayabilir; önce yedek al, sonra yeni simgeden geri yükle.</p><a href="#yedek"><u>Yedek al</u></a></div>';
Object.assign(DEVAMAD,{plan:'Namaz Planım',ogren:'Öğren'});

// ---------- Olaylar ----------
app.addEventListener('click',e=>{const h=e.target.closest('button');if(!h)return;const x=h.dataset;
 if(x.takildi){const k=h.parentElement;k.innerHTML=acik()?`<textarea maxlength="400" rows="2" placeholder="Nerede takıldın? (ad yazma)" aria-label="Takıldığın yer"></textarea><button data-tgonder="${kac(x.takildi)}">Gönder</button><p aria-live="polite"></p><small>Notun ve hangi adımda olduğun yöneticiye gider.</small>`:'<p>Gönderme, sunucu kurulunca açılacak.</p>'}
 if(x.tgonder)takildiGonder(h);
 if('onayver'in x){yaz('onay',ONAY);yaz('kural','1');yaz('onaygitti','\u0000');onayGonder().finally(ciz)}
 if('verilerim'in x)verilerimIndir();
 if('verisil'in x)verilerimSil(h);
 if('yedekal'in x)yaz('yedektar',gunStr());
 if('kurkapat'in x){yaz('kurkapat','1');tazele()}
 if('yukle'in x&&kurTeklifi){kurTeklifi.prompt();kurTeklifi=null}
 if(x.serihedef){yaz('serihedef',x.serihedef);orucTazele()}});
app.addEventListener('change',e=>{if(e.target.matches('[data-onayk]'))app.querySelector('[data-onayver]').disabled=[...app.querySelectorAll('[data-onayk]')].some(c=>!c.checked)});
app.addEventListener('input',e=>{const a=e.target.dataset?.plan;if(a){const p=jOku('plan',{});p[a]=e.target.value;jYaz('plan',p)}});

function bugunCiz(){const s=sayfaAdi();sonrakiCiz();altCiz();yeniCiz();
 if(s==='ayar')app.querySelector('h1')?.insertAdjacentHTML('afterend',`<h2>Şehir</h2><select id="sehir" aria-label="Şehir">${REHBER.cities.map(c=>`<option${c[0]===sehir?' selected':''}>${c[0]}</option>`).join('')}</select>`);
 if(s==='ayar')app.insertAdjacentHTML('beforeend','<a class="kutu satir" href="#kur">Ana ekrana ekle</a><h2>Sunucudaki verilerim</h2><div class="kutu"><p>Meydan’a yazdıkların ve oyların.</p><div class="satir"><button data-verilerim>Verilerimi indir</button><button data-verisil>Meydan verilerimi sil</button></div><p id="vdurum" aria-live="polite"></p></div>')}
