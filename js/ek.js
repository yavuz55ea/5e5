// Oruç, teravih, temizlik, özel namazlar, yanılma, sözlük, tam namaz, devam, yedek, paylaşım.
// Hükümler Hanefî'ye göre sade dille yazıldı; 
const KONTROL='<small>Hanefî mezhebine göre sade anlatım. Tereddüdün olursa bir din görevlisine sor.</small>';
const bolumler=l=>l.map(([b,m])=>acilir(b,Array.isArray(m)?liste(m):`<p>${m}</p>`)).join('');

// ---------- Oruç ----------
const ORUC={
 'Kaza ve kefaret':['Ramazan orucunda, mazeretsiz ve bilerek yemek veya içmek','Bilerek sigara içmek','Oruçluyken bilerek eşle ilişkiye girmek'],
 'Bozar, kaza':['Abdestte veya yıkanırken yanlışlıkla boğaza su kaçması','İmsak geçtiği hâlde vakit var sanıp yemek','Güneş battı sanıp erken iftar etmek','Kendi isteğiyle ağız dolusu kusmak','Âdet veya lohusalığın başlaması','Besleyici iğne, vitamin iğnesi veya serum','Hastalık sebebiyle ağızdan ilaç yutmak','Diş tedavisinde kan veya ilaç yutmak','Genel anestezi sırasında serum veya besleyici sıvı verilmesi'],
 'Bozmaz':['Unutarak yemek veya içmek (hatırlayınca hemen bırak)','Diş fırçalamak (su veya macun boğaza kaçmazsa)','Ağzı çalkalamak, abdestte ağza su almak','Banyo yapmak','Göz damlası','Kendiliğinden kusmak','Kan vermek veya kan aldırmak','Besleyici olmayan aşı veya ağrı kesici iğne','Koku sürmek','Cilde krem veya merhem sürmek','Uyurken ihtilam olmak','Tükürüğünü yutmak','Diş çektirmek (bir şey yutulmazsa)','Lokal (bölgesel) uyuşturma iğnesi','Kulak damlası','Burun damlası veya spreyi','Astım spreyi','Dil altı ilacı']};
const ORUCBILGI=[['Oruç nedir?','İmsaktan akşam güneş batıncaya kadar, Allah için niyet ederek yemekten, içmekten ve eşle ilişkiden uzak durmaktır.'],
 ['Kime farzdır?','Ergenliğe ulaşmış, aklı yerinde her Müslümana Ramazan orucu farzdır.'],
 ['Niyet','Kalben “yarın oruç tutacağım” demek yeter. Sahura kalkmak da niyet sayılır. Ramazan orucuna niyet öğleden bir süre öncesine kadar yapılabilir (imsaktan sonra bir şey yenip içilmediyse).'],
 ['Kimler sonraya bırakabilir?','Hasta olanlar, yolcular, hamile ve emziren anneler zorlanıyorsa sonra kaza eder. Âdetli ve lohusa kadınlar oruç tutmaz, sonra kaza eder.'],
 ['Fidye','Yaşlılık veya iyileşmeyecek hastalık yüzünden hiç tutamayan, her gün için bir fakiri doyuracak kadar fidye verir.'],
 ['Kefaret nedir?','Peş peşe 60 gün oruçtur; buna gücü yetmeyen 60 fakiri doyurur. Ayrıca bozulan gün kaza edilir. Başına gelirse mutlaka bir din görevlisine danış.']];
const RBAS='2027-02-08', RSON='2027-03-08';
const ramazanda=()=>{const b=gunStr();return b>=RBAS&&b<=RSON};
function vakitler(g){const c=REHBER.cities.find(c=>c[0]===sehir)||REHBER.cities[0],[y,m,d]=g.split('-').map(Number);return compute(y,m,d,c[1],c[2],3)}
function geriSayim(){const d=document.getElementById('sayim');if(!d)return;
 const simdi=Date.now(),an=(g,s)=>Date.parse(g+'T'+s+':00+03:00'),b=gunStr(),t=vakitler(b);
 let ad='İmsaka (sahur bitimine)',hedef=an(b,t[0]),saat=t[0];
 if(simdi>=hedef){ad='İftara';hedef=an(b,t[4]);saat=t[4]}
 if(simdi>=hedef){const y=gunStr(-1),u=vakitler(y);ad='İmsaka (sahur bitimine)';hedef=an(y,u[0]);saat=u[0]}
 const s=Math.max(0,Math.floor((hedef-simdi)/1000)),p=n=>String(n).padStart(2,'0');
 d.innerHTML=`<small>${kac(sehir)} · ${ad} kalan</small><div class="sayac">${p(s/3600|0)}:${p((s%3600)/60|0)}:${p(s%60)}</div><small>Saat ${saat} · hesaplanan vakit, resmî takvimi esas al</small>`}
setInterval(geriSayim,1000);
const orucAl=()=>{const o=jOku('oruc',{});o.gun||={};o.ek||=0;return o};
const orucBorc=o=>Math.max(0,Object.values(o.gun).filter(x=>x.o==='k').length+o.ek);
const gunAdi=d=>new Date(d+'T12:00Z').toLocaleDateString('tr',{day:'numeric',month:'short',timeZone:'UTC'});
function orucTakip(){const o=orucAl(),b=gunStr(),g=o.gun[b]||{};
 const dugme=(k,d,v,ad)=>`<button data-oruc="${k}" data-g="${d}" data-v="${v}" aria-pressed="${(o.gun[d]||{})[k]===v}">${ad}</button>`;
 const gunler=[...Array(29)].map((_,i)=>new Date(Date.parse(RBAS+'T12:00Z')+i*864e5).toISOString().slice(0,10));
 const tut=gunler.filter(d=>o.gun[d]?.o==='t').length,tera=gunler.filter(d=>o.gun[d]?.tv).length;
 return `<div class="kutu"><b>Bugün</b><div class="satir">${dugme('o',b,'t','Oruç tuttum')}${dugme('o',b,'k','Tutamadım')}${dugme('tv',b,1,'Teravih kıldım')}</div></div>`+
 `<div class="kutu"><b>Kaza orucu borcu: ${orucBorc(o)}</b><div class="satir"><button data-borc="-1">Kaza tuttum −1</button><button data-borc="1">+1 ekle</button></div></div>`+
 `<details><summary>Ramazan 2027: ${tut}/29 oruç, ${tera} teravih</summary>`+gunler.map((d,i)=>`<div class="satir gunsatir"><b>${i+1}. gün · ${gunAdi(d)}</b>${d<=b?dugme('o',d,'t','Tuttum')+dugme('o',d,'k','Tutamadım')+dugme('tv',d,1,'Teravih'):'<small>henüz gelmedi</small>'}</div>`).join('')+'</details>'}

function orucAra(q=''){const d=document.getElementById('osonuc');if(!d)return;const s=sade(q.trim());
 const h=Object.entries(ORUC).flatMap(([k,l])=>l.filter(x=>sade(x).includes(s)).map(x=>`<div class="kutu"><b class="${k==='Bozmaz'?'bozmaz':'boz'}">${k}</b> · ${x}</div>`));
 d.innerHTML=h.join('')||'<p>Listede yok. Bir din görevlisine sor.</p>'}

// ---------- Teravih ----------
const TERAVIH=[['Ne zaman?','Ramazan gecelerinde, yatsının farzı ve son sünnetinden sonra, vitirden önce kılınır.'],
 ['Kaç rekât?','20 rekât. Erkek ve kadın için kuvvetli sünnettir (müekked).'],
 ['Nasıl kılınır?',['Niyet et: “Niyet ettim teravih namazı kılmaya.”','İki rekât kıl; sabah namazının sünneti gibidir. Son oturuşta Ettehiyyâtü, Salli, Bârik, Rabbenâ okuyup selam ver.','En güzeli iki rekâtta bir selam vermektir. Bunu 10 kez yap.','Her dört rekâtta bir kısaca dinlen; salavat getirebilirsin.','Sonunda vitir namazını kıl.']],
 ['Evde tek başıma kılabilir miyim?','Evet. Camide cemaatle kılmak faziletlidir, evde de kılınır.'],
 ['Yoruldum veya kaçırdım','Hepsine gücün yetmiyorsa kılabildiğin kadar kıl. Vakti geçen teravih kaza edilmez.']];

// ---------- Temizlik ----------
const GUSUL=[['Neden yapılır?','Büyük abdestsizlikten temizlenmek için. Gusül olmadan namaz kılınmaz, Kâbe tavaf edilmez, Mushaf’a dokunulmaz.'],
 ['Ne zaman farz olur?',['Cünüplükten sonra','Uykuda boşalma (ihtilam) olduğunda','Âdet bitince','Lohusalık bitince']],
 ['Ne zaman güzel olur (sünnet)?','Cuma ve bayram günleri. Yeni Müslüman olan kişinin de yıkanması güzeldir; gusül gerektiren bir hâli varsa farzdır.'],
 ['Farzları (3)',['Ağza bolca su vermek','Burna su çekmek','Bütün vücudu, kuru yer kalmadan yıkamak']],
 ['Adım adım',['Niyet et ve besmele çek.','Ellerini ve avret yerini yıka, bedendeki pisliği temizle.','Namaz abdesti gibi abdest al.','Başından üç kez su dök, sonra sağ ve sol omzundan üçer kez dök.','Her yeri ovala. Kulak içi kıvrımları, göbek, saç dipleri kuru kalmasın.','Oruçluysan ağza ve burna su verirken dikkat et.']]];
const TEYEMMUM=[['Neden yapılır?','Su yoksa veya kullanamıyorsan namazsız kalmamak için Allah’ın verdiği kolaylıktır. Abdestin de guslün de yerine geçer.'],
 ['Ne zaman yapılır?',['Kullanacak su bulunamıyorsa veya su yaklaşık 1 milden (2 km kadar) uzaksa','Hastaysan ve su zarar verecekse veya iyileşmeyi geciktirecekse','Su ancak içmeye yetecek kadarsa','Çok soğukta ısıtma imkânı yoksa ve yıkanmak hasta edecekse','Suya ulaşmak tehlikeliyse']],
 ['Farzları (2)',['Niyet','İki vuruş: birinciyle yüzü, ikinciyle kolları meshetmek']],
 ['Adım adım',['Neye niyet ettiğini bil (abdest veya gusül için) ve besmele çek.','Parmakların açık olarak ellerini temiz toprağa veya taşa vur, silkele.','Yüzünün tamamını meshet.','Ellerini tekrar vur, silkele.','Sol elinle sağ kolunu, sağ elinle sol kolunu dirseklerle beraber meshet.']],
 ['Ne bozar?',['Abdesti bozan her şey','Kullanabileceğin yeterli suyu bulman','Teyemmüme izin veren özrün geçmesi']]];

// ---------- Özel namazlar ----------
const OZEL=[
 ['Cuma namazı',['Cuma günü öğle vaktinde, camide cemaatle kılınır.','Erkeklere farzdır. Yolcuya, hastaya ve kadınlara farz değildir; kılarlarsa geçerlidir ve ayrıca öğle kılmazlar.','4 rekât ilk sünnet kıl.','Hutbeyi sessizce dinle.','İmamla 2 rekât farzı kıl.','4 rekât son sünnet kıl.']],
 ['Bayram namazı',['Ramazan ve Kurban bayramı sabahı cemaatle 2 rekât kılınır. Cuma farz olanlara vaciptir. Ezan ve kamet yoktur.','Niyet et, tekbir alıp ellerini bağla, Sübhâneke oku.','Üç kez tekbir al: her birinde ellerini kaldır, ilk ikisinde yana sal, üçüncüsünde bağla.','Fâtiha ve sure, rükû, secdeler.','İkinci rekâtta önce Fâtiha ve sure oku.','Sonra üç tekbir al, ellerini her seferinde yana sal; dördüncü tekbirle rükûya git.','Oturup duaları oku, selam ver. Sonra hutbe dinlenir.']],
 ['Teşrik tekbiri',['Kurban bayramı arefesinin sabahından 4. gün ikindiye kadar (23 vakit) her farzdan sonra bir kez söylenir.','Allâhu ekber, Allâhu ekber, lâ ilâhe illallâhü vallâhü ekber, Allâhu ekber ve lillâhil-hamd.']],
 ['Cenaze namazı',['Farz-ı kifayedir: bir grup kılarsa diğerlerinden sorumluluk kalkar. Abdestli, ayakta kılınır; rükû ve secde yoktur.','Niyet et (Allah için namaza, ölen kişi için duaya), imamla 1. tekbiri al, ellerini bağla.','Sübhâneke oku; “ve celle senâük” cümlesini de ekle.','2. tekbir (eller kaldırılmaz): Salli ve Bârik oku.','3. tekbir: cenaze duasını oku. Bilmiyorsan bildiğin bir duayı (örneğin Rabbenâ) oku.','4. tekbirden sonra sağa ve sola selam ver.']],
 ['Yolculukta (seferî) namaz',['Yaşadığın yerden yaklaşık 90 km ve ötesine gidiyorsan ve orada 15 günden az kalacaksan yolcu sayılırsın.','Dört rekâtlık farzlar (öğle, ikindi, yatsı) 2 rekât kılınır.','Sabah, akşam ve vitir aynı kalır.','Sünnetleri imkânın varsa tam kıl.','Yolcu olmayan imama uyarsan 4 rekât tamamlarsın.','Yolculukta kaçan dörtlük farz, evde de 2 rekât kaza edilir.','Ramazan’da orucu erteleyebilirsin; zor değilse tutmak daha iyidir.']]];

// ---------- Namazda yanıldım ----------
const SEHIV=['Son oturuşta Ettehiyyâtü’yü (istersen Salli, Bârik’le) oku.','Sağ tarafa selam ver.','“Allâhu ekber” deyip secdeye git, 3 kez “Sübhâne Rabbiyel-a’lâ” de, otur.','İkinci secdeyi de aynı şekilde yap, otur.','Ettehiyyâtü, Salli, Bârik ve Rabbenâ oku; iki tarafa selam ver.'];
// [durum, sonuç, açıklama]
const YANIL=[
 ['Fâtiha’yı veya Fâtiha’dan sonraki sureyi unuttum','sehiv','Vacip unutuldu. Sureyi rükûda hatırlasan da sonunda sehiv secdesi yap.'],
 ['İlk oturuşu unutup ayağa kalkıyordum','sehiv','Oturmaya yakınken hatırlarsan otur, sehiv gerekmez. Ayağa kalkmaya yakınsan devam et ve sonunda sehiv secdesi yap.'],
 ['Kaç rekât kıldığımı unuttum','sehiv','Bu sana ilk kez veya çok seyrek oluyorsa namazı baştan kıl. Sık oluyorsa aklına en yatkın olana göre devam et; karar veremezsen az olanı say, son olabilecek her rekâtta otur ve sonunda sehiv secdesi yap.'],
 ['Son oturuşu unutup fazladan rekâta kalktım','sor','Fazla rekâtın secdesine varmadan hatırlarsan hemen otur, sonunda sehiv secdesi yap. Secdeye vardıysan farz namazı yeniden kıl.'],
 ['Bir secdeyi unuttum','sehiv','Namazın içinde hatırlayınca o secdeyi yap, oturuşu tamamla ve sehiv secdesi yap. Selamdan sonra konuştuysan namazı yeniden kıl.'],
 ['Vitirde Kunut duasını unuttum','sehiv','Rükûdan sonra hatırlarsan geri dönme, sonunda sehiv secdesi yap.'],
 ['Sehiv secdesini unutup selam verdim','sehiv','Konuşmadıysan, kıbleden dönmediysen ve namazı bozan bir şey yapmadıysan hemen yap.'],
 ['Sübhâneke veya tesbihleri unuttum','yok','Bunlar sünnettir. Namaz geçerlidir, sehiv secdesi gerekmez.'],
 ['İmama uyarken ben yanıldım','yok','İmama uyan kişi kendi yanılmasından dolayı sehiv secdesi yapmaz.'],
 ['Namazda tebessüm ettim','yok','Sessiz tebessüm namazı da abdesti de bozmaz.'],
 ['Yalnız kendim duyacağım kadar güldüm','boz','Namaz bozulur, abdest bozulmaz. Namazı baştan kıl.'],
 ['Yanımdaki duyacak kadar güldüm','boz','Hem namaz hem abdest bozulur. Abdest alıp baştan kıl.'],
 ['Konuştum, bir şey yedim veya içtim','boz','Namaz bozulur, baştan kıl.'],
 ['Namazda abdestim bozuldu','boz','Namazdan çık, abdest al, baştan kıl.']];
const SONUC={sehiv:['bozmaz','Sehiv secdesiyle düzelir'],sor:['boz','Dikkat'],yok:['bozmaz','Bir şey gerekmez'],boz:['boz','Namaz yeniden kılınır']};

// ---------- Sözlük ----------
const SOZLUK=[['Farz','Allah’ın kesin olarak emrettiği. Yapmamak günahtır.'],['Vacip','Farza yakın derecede gerekli olan (Hanefî). Namazda unutulursa sehiv secdesi gerekir.'],['Sünnet','Peygamberimizin yaptığı ve tavsiye ettiği. Yapan sevap kazanır.'],['Müekked sünnet','Peygamberimizin neredeyse hiç bırakmadığı kuvvetli sünnet.'],['Müstehap','Yapılması güzel görülen iş.'],['Mubah','Yapıp yapmamakta serbest olunan.'],['Mekruh','Hoş görülmeyen, kaçınılması gereken.'],['Haram','Kesin olarak yasaklanan.'],['Helâl','İzin verilen.'],['Müfsit','İbadeti bozan şey.'],['Farz-ı ayn','Herkesin kendisinin yapması gereken farz.'],['Farz-ı kifâye','Bir kısım Müslüman yapınca diğerlerinden sorumluluk kalkan farz.'],['Rükün','İbadetin içindeki temel parça.'],['Şart','İbadete başlamadan önce gerekli olan.'],['Rekât','Namazda kıyam, rükû ve iki secdeden oluşan bölüm.'],['Kıyam','Namazda ayakta durmak.'],['Kıraat','Namazda Kur’an okumak.'],['Rükû','Eğilip elleri dizlere koymak.'],['Secde','Alın, burun, eller, dizler ve ayaklar yerde olacak şekilde kapanmak.'],['Tahiyyat','Oturuşta okunan Ettehiyyâtü duası.'],['Tekbir','“Allâhu ekber” demek.'],['Tesbih','Allah’ı yüceltme sözleri, örneğin Sübhânallah.'],['Salavat','Peygamberimize dua etmek.'],['Setr-i avret','Namazda örtülmesi gereken yerleri örtmek.'],['Kıble','Mekke’deki Kâbe yönü.'],['Hades','Abdestsizlik veya gusülsüzlük hâli.'],['Necaset','Namaza engel pislik.'],['Sehiv secdesi','Namazdaki yanılmayı telafi eden iki secde.'],['Eda','İbadeti vaktinde yapmak.'],['Kaza','Vaktinde yapılamayan ibadeti sonra yapmak.'],['Kefaret','Bazı hataların bedeli olarak yapılan ibadet veya yardım.'],['Fidye','Tutulamayan oruç için fakire verilen.'],['Fitre','Ramazan’da, bayramdan önce ihtiyaç sahiplerine verilen sadaka.'],['Zekât','Belli miktarın üstünde malı olanın yılda bir vermesi gereken pay.'],['İmsak','Orucun başladığı an; sabah namazı vakti girer.'],['İftar','Akşam vakti orucu açmak.'],['Sahur','Oruçtan önce, imsaktan evvel yenen yemek.'],['Hutbe','Cuma ve bayramda imamın konuşması.'],['Kamet','Farz namaza başlarken okunan kısa çağrı.'],['Cemaat','Namazı imamla birlikte kılan topluluk.'],['Seferî','Yolcu sayılan kişi.'],['Mukîm','Yolcu olmayan, oturduğu yerde bulunan.'],['Vitir','Yatsıdan sonra kılınan 3 rekâtlık vacip namaz.'],['Kunut','Vitirin 3. rekâtında okunan dua.'],['Ayet','Kur’an’daki her bir cümle veya bölüm.'],['Sure','Kur’an’ın bölümleri (114 tane).'],['Hadis','Peygamberimizin sözü veya davranışının aktarımı.'],['Meal','Kur’an’ın anlamının başka dile aktarımı.'],['Tövbe','Günahtan pişman olup Allah’a dönmek.'],['Mezhep','Dinî hükümleri anlamada izlenen ilim yolu. Bu uygulama Hanefî anlatır.']];
function sozAra(q=''){const d=document.getElementById('zsonuc');if(!d)return;const s=sade(q.trim());
 d.innerHTML=[...SOZLUK].sort((a,b)=>a[0].localeCompare(b[0],'tr')).filter(x=>sade(x.join(' ')).includes(s)).map(([k,a])=>`<div class="kutu"><b>${k}</b><br>${a}</div>`).join('')||'<p>Bulunamadı.</p>'}

// ---------- Baştan sona namaz ----------
const SARTLAR=[['1. Hadesten taharet','Abdestli ol; gusül gerekiyorsa gusül al. <a href="#abdest"><u>Abdest</u></a> · <a href="#temizlik"><u>Gusül ve teyemmüm</u></a>'],
 ['2. Necasetten taharet','Bedenin, elbisen ve namaz kıldığın yer temiz olsun.'],
 ['3. Setr-i avret','Erkek: göbek altından diz kapağının altına kadar (diz dahil). Kadın: yüz, eller ve ayaklar dışında bütün beden. Teni gösteren ince kumaş olmaz. Örtülmesi gereken bir organın dörtte biri, üç tesbih süresi açık kalırsa namaz bozulur.'],
 ['4. Kıbleye dönmek','Kâbe yönüne dön. Bilmiyorsan araştır, en doğru bildiğin yöne kıl.'],
 ['5. Vakit','Her namazı kendi vakti girdikten sonra kıl. Vakitler ana sayfada.'],
 ['6. Niyet','Hangi namazı kıldığını kalbinden bil. Dille söylemek şart değildir.']];
const ICFARZ=[['İftitah tekbiri','“Allâhu ekber” diyerek namaza başlamak.'],['Kıyam','Gücü yetenin ayakta durması. Yetmeyen oturarak kılar.'],['Kıraat','Kur’an’dan bir miktar okumak.'],['Rükû','Eğilmek.'],['Secde','Her rekâtta iki kez secde etmek.'],['Son oturuş','Sonda Ettehiyyâtü okuyacak kadar oturmak.']];
const VACIP=['Fâtiha okumak','Fâtiha’dan sonra bir sure veya en az üç kısa ayet okumak','Farzlarda bu okuyuşu ilk iki rekâtta yapmak','Secdede alınla beraber burnu da yere koymak','Rükûda, secdede ve aralarında kısa bir an durmak (acele etmemek)','Üç ve dört rekâtlıda ilk oturuş','Oturuşlarda Ettehiyyâtü okumak','Sonda selam vermek','Vitirde Kunut duası','Bayram namazında fazla tekbirler','Sırayı gözetmek'];
const BOZAN=['Konuşmak','Bir şey yemek veya içmek','Kıbleden göğsünü çevirmek','Dışarıdan bakanın “namazda değil” diyeceği kadar çok hareket','Sesli gülmek','Abdestin bozulması','Selam vermek veya selam almak (namaz bitmeden, bilerek)','Özürsüz öksürüp harf çıkarmak','Avret yerinin açık kalması'];
const KILINIS=[
 ['İki rekât (örnek: sabahın farzı)',['1. rekât: Tekbir, Sübhâneke, Eûzü-Besmele, Fâtiha, sure, rükû, iki secde.','2. rekât: Besmele, Fâtiha, sure, rükû, iki secde.','Otur: Ettehiyyâtü, Salli, Bârik, Rabbenâ.','Sağa ve sola selam ver.']],
 ['Üç rekât farz (akşam)',['İlk iki rekâtı kıl, otur ve yalnız Ettehiyyâtü oku.','Kalk: Besmele, Fâtiha (sure eklenmez), rükû, secdeler.','Otur: Ettehiyyâtü, Salli, Bârik, Rabbenâ; selam ver.']],
 ['Dört rekât farz (öğle, ikindi, yatsı)',['İlk iki rekâtı kıl, otur ve yalnız Ettehiyyâtü oku.','3. ve 4. rekâtta yalnız Besmele ve Fâtiha oku, rükû ve secde yap.','Son oturuşta Ettehiyyâtü, Salli, Bârik, Rabbenâ; selam ver.']],
 ['Dört rekât sünnet',['Öğlenin ilk sünneti: ilk oturuşta yalnız Ettehiyyâtü; 3. ve 4. rekâtta Fâtiha’dan sonra sure de okunur.','İkindinin sünneti ve yatsının ilk sünneti: ilk oturuşta Salli, Bârik de okunur; 3. rekâta Sübhâneke ile başlanır.']],
 ['Vitir (3 rekât)',['İlk iki rekâtı kıl, otur, Ettehiyyâtü oku.','3. rekâtta Fâtiha ve sure oku.','Ellerini kaldırıp tekbir al, tekrar bağla ve Kunut dualarını oku.','Rükû, secdeler, son oturuş ve selam.']]];
const KUNUT=['Allâhümme innâ nesteînüke ve nestağfirüke ve nestehdîke. Ve nü’minü bike ve netûbü ileyk. Ve netevekkelü aleyke ve nüsnî aleykel-hayra küllehû neşkürüke ve lâ nekfürüke ve nahleu ve netrükü men yefcürük.','Allâhümme iyyâke na’büdü ve leke nüsallî ve nescüdü ve ileyke nes’â ve nahfidü, nercû rahmeteke ve nahşâ azâbeke, inne azâbeke bil-küffâri mülhık.'];
const REKAT=[['Sabah','2 sünnet + 2 farz'],['Öğle','4 sünnet + 4 farz + 2 sünnet'],['İkindi','4 sünnet + 4 farz'],['Akşam','3 farz + 2 sünnet'],['Yatsı','4 sünnet + 4 farz + 2 sünnet + 3 vitir']];

// ---------- Sayfalar ----------
Object.assign(SAYFA,{
oruc(){return baslik('yildiz','Oruç ve Ramazan')+'<div class="kutu orta2" id="sayim"></div>'+orucTakip()+'<h2>Orucu bozar mı?</h2><input id="oara" type="search" placeholder="Yaz: iğne, diş, unutarak" aria-label="Oruçta ara"><div id="osonuc"></div><h2>Bilmen gerekenler</h2>'+bolumler(ORUCBILGI)+`<div class="kutu">${ayet(EKAYET.oruc)}</div><a class="kutu satir" href="#teravih">Teravih rehberi</a>`+KONTROL},
teravih(){const n=+oku('teravih','0')||0;return baslik('yildiz','Teravih')+bolumler(TERAVIH)+`<h2>Rekât sayacı</h2><button class="buyuksayac" data-teravih="2">${n}<small>/ 20 · iki rekât bitince dokun</small></button><button data-teravih="0">Sıfırla</button><p><a href="#oruc"><u>Oruç takibine dön</u></a></p>`+KONTROL},
temizlik(){return baslik('abdest','Gusül ve Teyemmüm')+'<h2>Gusül (boy abdesti)</h2>'+bolumler(GUSUL)+'<h2>Teyemmüm</h2>'+bolumler(TEYEMMUM)+`<div class="kutu">${ayet(EKAYET.temizlik)}</div>`+KONTROL},
ozel(){return baslik('namaz','Özel Namazlar')+bolumler(OZEL)+`<div class="kutu">${ayet(EKAYET.cuma)}</div>`+KONTROL},
yanildim(){return baslik('neden','Namazda Yanıldım')+'<p>Ne oldu? Seç.</p>'+YANIL.map(([d,t,a])=>acilir(d,`<p><b class="${SONUC[t][0]}">${SONUC[t][1]}</b></p><p>${a}</p>${t==='sehiv'||t==='sor'?'<p><u>Sehiv secdesi nasıl yapılır?</u></p>'+liste(SEHIV):''}`)).join('')+KONTROL},
sozluk(){return baslik('kuran','Dinî Sözlük')+'<input id="zara" type="search" placeholder="Kelime ara: vacip, mekruh" aria-label="Sözlükte ara"><div id="zsonuc"></div>'},
tamnamaz(){return baslik('namaz','Baştan Sona Namaz')+`<div class="kutu">${ayet(EKAYET.namaz)}</div><h2>1. Başlamadan önce: 6 şart</h2>`+bolumler(SARTLAR)+'<h2>2. Namazın içindeki 6 farz</h2>'+bolumler(ICFARZ)+'<h2>3. Hangi vakit kaç rekât?</h2>'+REKAT.map(([a,b])=>`<div class="kutu"><b>${a}:</b> ${b}</div>`).join('')+'<h2>4. Kılınışı</h2>'+bolumler(KILINIS)+'<a class="kutu satir" href="#namaz">Resimli anlatım ve okunacak dualar</a><h2>5. Kunut duaları (vitir)</h2>'+KUNUT.map((k,i)=>acilir('Kunut '+(i+1),`<p>${k}</p>`)).join('')+'<h2>6. Vacipler ve bozanlar</h2>'+acilir('Namazın vacipleri',liste(VACIP))+acilir('Namazı bozanlar',liste(BOZAN))+'<a class="kutu satir" href="#yanildim">Namazda yanıldım, ne yapayım?</a>'+KONTROL},
yedek(){return baslik('ayar','Yedekle')+'<div class="kutu"><b>1. Bu cihazdaki bilgileri kaydet</b><p>Favoriler, takipler, sayaçlar ve soru kodların ve Meydan kimliğin bir dosyaya yazılır. Dosyayı kimseyle paylaşma.</p><button data-yedekal>Yedek dosyasını indir</button></div><div class="kutu"><b>2. Yeni cihazda geri yükle</b><p>Bu cihazdaki bilgilerin yerine yazılır.</p><input type="file" id="yedekdosya" accept=".json,application/json" aria-label="Yedek dosyası seç"><p id="ydurum" aria-live="polite"></p></div>'}
});

// ---------- Kaldığın yerden devam ----------
const DEVAMAD={yol:'40 Günlük Yol',abdest:'Abdest',namaz:'Namaz',tamnamaz:'Baştan Sona Namaz',kuran:'Kur’an',sure:'Namaz Sureleri',farz:'32 Farz',ahlak:'Güzel Ahlak',neden:'Neden?',oruc:'Oruç',teravih:'Teravih',temizlik:'Gusül ve Teyemmüm',ozel:'Özel Namazlar',yanildim:'Namazda Yanıldım',sozluk:'Dinî Sözlük'};
const sayfaAdi=()=>location.hash.slice(1).split('-')[0];
function devamYaz(){const s=sayfaAdi();if(!DEVAMAD[s]||!cins||!oku('tanisma',''))return;
 jYaz('devam',{h:location.hash.slice(1),y:Math.round(scrollY),adim,acik:[...app.querySelectorAll('details')].flatMap((d,i)=>d.open?[i]:[])})}
let dzaman;const devamPlanla=()=>{clearTimeout(dzaman);dzaman=setTimeout(devamYaz,300)};
addEventListener('scroll',devamPlanla,{passive:true});app.addEventListener('click',devamPlanla);addEventListener('pagehide',devamYaz);
// sayfa açılır açılmaz yazılır ki kaydırmadan çıkılsa da hatırlansın
addEventListener('hashchange',()=>{clearTimeout(dzaman);setTimeout(()=>{if(!devamBekle)devamYaz()},50)});
let devamBekle=null;
function devamKarti(){const d=jOku('devam',null);if(!d||typeof d.h!=='string')return '';const [s,n]=d.h.split('-'),ad=DEVAMAD[s];if(!ad)return '';
 const ek=s==='kuran'&&+n?` · ${+n}. sure`:s==='ahlak'&&+n&&ICERIK.ahlak[n-1]?' · '+ICERIK.ahlak[n-1][0]:'';
 return `<button class="kutu devam" data-devam>Kaldığın yerden devam: <b>${ad}${kac(ek)}</b> →</button>`}
function devamEt(deneme=0){if(!devamBekle)return;const d=devamBekle;
 if(d.h.startsWith('kuran')&&!window.KURAN&&deneme<50)return setTimeout(()=>devamEt(deneme+1),100);
 devamBekle=null;const l=app.querySelectorAll('details');(d.acik||[]).forEach(i=>l[i]&&(l[i].open=true));
 if(d.adim){adim=+d.adim||0;resimli()}scrollTo(0,+d.y||0)}

// ---------- Yedek ----------
const YEDEK=['mektup','yasli','ilkkildim','uyead','uyekul','aile','ailekid','ailepaylas','ailegonderilen','gruplar','ilkgun','cins','sehir','ad','tanisma','fav','buyuk','tema','kodlar','gorulen','sure','takip','yol','zikir','kaza','hesap','oruc','teravih','devam','ezber','okunan','gorev','hedef','kazakildi','mesajg','kardes','takma','kural','meydang','testsay','hatim','arboy','hatirlat','cevapg','serihedef','plan','onay','kid','lakap','izinkullan','bildirim','memnun','cihaz','dakika','gorus','kuranbilgi','ayetyer','sabit','hatimsay','sayimgun','sayimhafta','amac','cumaon','okumahedef','okunangun','sesokuyucu','sestekrar','sesdevam','surumgor','yanlis'];
function yedekMetni(){const v={};YEDEK.forEach(k=>{const x=oku(k,null);if(x!==null)v[k]=x});return JSON.stringify({uygulama:'5e5',tarih:gunStr(),veri:v})}
function yedekYukle(metin){const o=JSON.parse(metin);if(o?.uygulama!=='5e5'||!o.veri)throw new Error('Bu bir 5e5 yedek dosyası değil.');
 const l=Object.entries(o.veri).filter(([k,v])=>YEDEK.includes(k)&&typeof v==='string');
 // sayaçlar sayfaya doğrudan yazıldığı için işaretleme içeren dosya kabul edilmez
 if(!l.length||l.some(([k,v])=>!['ad','mektup','uyead','uyekul'].includes(k)&&v.includes('<')))throw new Error('Dosya bozuk görünüyor.');
 // eski yedeklerde kimlik yoksa bu cihazdaki korunur
 YEDEK.filter(k=>!['cihaz','kid','lakap'].includes(k)||o.veri[k]!==undefined).forEach(k=>{try{localStorage.removeItem(k)}catch{}});l.forEach(([k,v])=>yaz(k,v))}
function indir(blob,ad){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=ad;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}

// ---------- Resim olarak paylaşma ----------
function resimYap(baslikYazi,metin,kaynak){const c=document.createElement('canvas'),x=c.getContext('2d'),G=1080,font=p=>`${p}px "Patrick Hand","Comic Sans MS",sans-serif`;
 const satirla=(t,p)=>{x.font=font(p);const s=[];let l='';for(const k of t.split(/\s+/)){const d=l?l+' '+k:k;if(l&&x.measureText(d).width>G-200){s.push(l);l=k}else l=d}s.push(l);return s};
 let p=54,s=satirla(metin,p);while(p>36&&s.length>14){p-=4;s=satirla(metin,p)}
 const k=satirla(kaynak,34),Y=Math.max(G,330+s.length*p*1.45+k.length*48);c.width=G;c.height=Y;
 x.fillStyle='#fbf6ea';x.fillRect(0,0,G,Y);x.strokeStyle='#1d6b52';x.lineWidth=6;x.strokeRect(40,40,G-80,Y-80);x.lineWidth=2;x.strokeRect(56,56,G-112,Y-112);
 x.textAlign='center';x.fillStyle='#1d6b52';x.font=font(64);x.fillText(baslikYazi,G/2,160);
 let y=(Y-(s.length*p*1.45+k.length*48))/2+p+30;x.fillStyle='#24302b';x.font=font(p);s.forEach(t=>{x.fillText(t,G/2,y);y+=p*1.45});
 y+=20;x.fillStyle='#5c6862';x.font=font(34);k.forEach(t=>{x.fillText(t,G/2,y);y+=48});
 x.fillStyle='#1d6b52';x.font=font(40);x.fillText('5e5',G/2,Y-90);return c}
async function paylas(b){const k=b.closest('.kutu'),m=k.querySelector('[data-metin]').textContent,s=k.querySelector('[data-kaynak]').textContent;
 await document.fonts?.ready;const c=resimYap(b.dataset.paylas,m,s),blob=await new Promise(r=>c.toBlob(r,'image/png'));
 const f=new File([blob],'5e5.png',{type:'image/png'});
 if(navigator.canShare?.({files:[f]})){try{return await navigator.share({files:[f]})}catch(e){if(e.name==='AbortError')return}}
 indir(blob,'5e5.png')}
const paylasDugme=tur=>`<button class="yildiz" data-paylas="${tur}">Resim olarak paylaş</button>`;

// ---------- Olaylar ----------
app.addEventListener('click',e=>{const h=e.target.closest('button');if(!h)return;const x=h.dataset;
 if(x.oruc){const o=orucAl(),g=o.gun[x.g]||={},v=x.oruc==='tv'?1:x.v;if(g[x.oruc]===v)delete g[x.oruc];else g[x.oruc]=v;jYaz('oruc',o);orucTazele()}
 if(x.borc){const o=orucAl();if(+x.borc>0||orucBorc(o)>0)o.ek+=+x.borc;jYaz('oruc',o);orucTazele()}
 if(x.teravih!==undefined){const n=+x.teravih?Math.min(20,(+oku('teravih','0')||0)+2):0;yaz('teravih',String(n));if(n===20)navigator.vibrate?.(300);tazele()}
 if('devam'in x){devamBekle=jOku('devam',null);if(devamBekle){clearTimeout(dzaman);location.hash=devamBekle.h;setTimeout(devamEt,80)}}
 if('yedekal'in x)indir(new Blob([yedekMetni()],{type:'application/json'}),'5e5-yedek-'+gunStr()+'.json');
 if(x.paylas)paylas(h)});
function orucTazele(){const a=[...app.querySelectorAll('details')].map(d=>d.open),y=scrollY;ciz();app.querySelectorAll('details').forEach((d,i)=>d.open=!!a[i]);scrollTo(0,y)}
app.addEventListener('input',e=>{if(e.target.id==='oara')orucAra(e.target.value);if(e.target.id==='zara')sozAra(e.target.value)});
app.addEventListener('change',async e=>{if(e.target.id!=='yedekdosya')return;const f=e.target.files[0],d=document.getElementById('ydurum');if(!f)return;
 try{if(f.size>1e6)throw new Error('Dosya çok büyük.');yedekYukle(await f.text());history.replaceState(null,'','#ana');location.reload()}catch(x){d.textContent='Yüklenemedi: '+(x instanceof SyntaxError?'dosya okunamadı.':x.message);e.target.value=''}});
function ekCiz(){geriSayim();orucAra();sozAra()}
