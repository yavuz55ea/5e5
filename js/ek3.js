// Esmâ-i Hüsnâ, hatim, vakit hatırlatma, gizlilik, sure okunuşu, yazı boyu, konu testleri, sürüm uyarısı

// ---------- Konu testleri ----------
const KONU={
 'Abdest':[['Abdestin kaç farzı vardır?',['4','3','6']],['Hangisi abdestin farzıdır?',['Yüzü yıkamak','Ağza su vermek','Kulakları meshetmek']],['Hangisi abdesti bozar?',['Yaslanarak uyumak','Tebessüm etmek','Balgam tükürmek']],['Hangisi abdesti bozmaz?',['Ağız dolusundan az kusmak','Bayılmak','Yel çıkması']],['Başın en az ne kadarı meshedilir?',['Dörtte biri','Tamamı','Onda biri']],['Kollar nereye kadar yıkanır?',['Dirseklerle beraber','Bileğe kadar','Omuza kadar']],['Guslün kaç farzı vardır?',['3','4','2']],['Su yoksa ne yapılır?',['Teyemmüm','Namaz bırakılır','Yalnız niyet']]],
 'Namaz':[['Namazın farzı kaçtır?',['12','8','5']],['Sabah namazının farzı kaç rekâttır?',['2','4','3']],['Akşam namazının farzı kaç rekâttır?',['3','2','4']],['Öğle namazının farzı kaç rekâttır?',['4','2','3']],['Hangisi namazın içindeki farzlardandır?',['Rükû','Abdest','Niyet']],['Namazda hangi yöne dönülür?',['Kıbleye','Güneşe','Kuzeye']],['Vacip unutulursa ne yapılır?',['Sehiv secdesi','Hiçbir şey','Oruç tutulur']],['Vitir kaç rekâttır?',['3','2','4']]],
 'Oruç':[['Oruç hangi vakitte başlar?',['İmsak','Güneş doğunca','Öğle']],['Unutarak su içen ne yapar?',['Orucuna devam eder','Kefaret tutar','Orucu bırakır']],['Ramazan’da bilerek yiyen için ne gerekir?',['Kaza ve kefaret','Yalnız fidye','Hiçbir şey']],['Teravih kaç rekâttır?',['20','4','12']],['Akşam orucu açmaya ne denir?',['İftar','Sahur','İmsak']],['Âdetli kadın orucu ne yapar?',['Sonra kaza eder','Yine tutar','Kaza etmez']]],
 'İman ve İslam':[['İmanın şartı kaçtır?',['6','5','12']],['İslam’ın şartı kaçtır?',['5','6','4']],['İlk inen emir nedir?',['Oku','Yaz','Sus']],['Son peygamber kimdir?',['Hz. Muhammed','Hz. Îsâ','Hz. Mûsâ']],['Kur’an’da kaç sure vardır?',['114','99','30']],['Kur’an kaç cüzdür?',['30','20','40']],['İslam’a göre Hz. Îsâ kimdir?',['Peygamber','İlah','Melek']]],
 'Peygamberimiz':[['Peygamberimiz hangi şehirde doğdu?',['Mekke','Medine','Kudüs']],['İlk vahiy nerede geldi?',['Hira mağarası','Sevr mağarası','Mescid-i Nebevî']],['Hicret hangi şehre oldu?',['Medine','Tâif','Şam']],['İlk eşi kimdir?',['Hz. Hatice','Hz. Âişe','Hz. Fâtıma']],['Ona güvenildiği için ne denirdi?',['el-Emîn','es-Sıddîk','el-Fârûk']],['Hangisi hicretten sonra oldu?',['Bedir','İlk vahiy','Tâif yolculuğu']]]};
function testSecim(){return baslik('neden','Mini Test')+yanlisKarti()+'<p>Bir konu seç.</p><div class="izgara">'+['Karışık',...Object.keys(KONU)].map((k,i)=>`<button class="kutu" style="background:${RENK[i%6]};color:#24302b" data-konutest="${k}">${k}</button>`).join('')+'</div>'+testOzet()}
function testOzet(){const t=jOku('testsay',{n:0,d:0,s:0});return `<div class="kutu"><b>Çözdüğün test: ${+t.n||0}</b><br>Doğru cevap: ${+t.d||0}/${+t.s||0}</div>`}
function testBitti(t){const s=jOku('testsay',{n:0,d:0,s:0});s.n=(+s.n||0)+1;s.d=(+s.d||0)+t.puan;s.s=(+s.s||0)+t.s.length;jYaz('testsay',s)}

// ---------- Hatim ----------
const CUZ=[[1,1],[2,142],[2,253],[3,93],[4,24],[4,148],[5,82],[6,111],[7,88],[8,41],[9,93],[11,6],[12,53],[15,1],[17,1],[18,75],[21,1],[23,1],[25,21],[27,56],[29,46],[33,31],[36,28],[39,32],[41,47],[46,1],[51,31],[58,1],[67,1],[78,1]];
const hatimAl=()=>{const h=jOku('hatim',{});h.c=Array.isArray(h.c)?h.c:[];h.n=+h.n||0;return h};
let hedefAyet=0;

// ---------- Vakit hatırlatma ----------
const VAKITAD=[[0,'İmsak'],[2,'Öğle'],[3,'İkindi'],[4,'Akşam'],[5,'Yatsı']];
let sonBildirim='';
function bildir(metin){const d=document.getElementById('uyari');d.innerHTML=`<span>${kac(metin)}</span><button data-kapat>Tamam</button>`;d.hidden=false;navigator.vibrate?.(300);
 if(window.Notification?.permission!=='granted')return;
 navigator.serviceWorker?.getRegistration().then(r=>r?r.showNotification('5e5',{body:metin,icon:'simge/192.png'}):new Notification('5e5',{body:metin})).catch(()=>{try{new Notification('5e5',{body:metin})}catch{}})}
function vakitBak(){if(oku('hatirlat')!=='1'||window.BESAndroid?.alarmKur)return;const ayar=bildirimAyar(),b=gunStr(),t=vakitler(b),simdi=Date.now();
 for(const [i,ad] of VAKITAD){if(ayar.kapali.includes(i))continue;for(const once of ayar.erken?[0,15]:[0]){
  const fark=simdi-(Date.parse(b+'T'+t[i]+':00+03:00')-once*60000),k=b+ad+once;
  if(fark>=0&&fark<120000&&sonBildirim!==k){sonBildirim=k;bildir(once?ad+' vaktine 15 dakika kaldı.':ad+' vakti girdi ('+t[i]+'). Hesaplanan vakittir.'+(planCumle(ad)?' Planın: '+planCumle(ad):''))}}}}
setInterval(vakitBak,20000);
// Telefon takvimine alarm olarak: uygulama kapalıyken de hatırlatır
function takvim(){const iki=n=>String(n).padStart(2,'0'),utc=ms=>{const d=new Date(ms);return d.getUTCFullYear()+iki(d.getUTCMonth()+1)+iki(d.getUTCDate())+'T'+iki(d.getUTCHours())+iki(d.getUTCMinutes())+'00Z'};
 const l=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//5e5//vakit//TR'];
 for(let i=0;i<30;i++){const g=gunStr(-i),t=vakitler(g);for(const [n,ad] of VAKITAD){if(bildirimAyar().kapali.includes(n))continue;const ms=Date.parse(g+'T'+t[n]+':00+03:00');
  l.push('BEGIN:VEVENT',`UID:5e5-${g}-${n}@5e5`,'DTSTAMP:'+utc(Date.now()),'DTSTART:'+utc(ms),'DTEND:'+utc(ms+600000),`SUMMARY:${ad} vakti (${sehir})`,'BEGIN:VALARM','ACTION:DISPLAY',`DESCRIPTION:${ad} vakti`,'TRIGGER:PT0M','END:VALARM','END:VEVENT')}}
 l.push('END:VCALENDAR');indir(new Blob([l.join('\r\n')],{type:'text/calendar'}),'5e5-vakitler.ics')}

// ---------- Sayfalar ----------
const GIZLI=[['Teknik hatalar','Uygulamada bir hata olursa hata yazısı, sayfa adı ve sürüm, ad veya cihaz bilgisi olmadan sahibine gider.'],['Dış bağlantılar','Sesli dinleme açıldığında ses dosyaları islamic.network sunucusundan iner; Diyanet, harita ve paylaşım bağlantıları o sitelerin kendi kurallarına bağlıdır.'],['Cihazında kalanlar','Adın, kadın/erkek seçimin, şehrin, namaz takibin, favorilerin, sayaçların ve test sonuçların bu cihazda saklanır. Şifreli yedeği açmadıkça sunucuya gönderilmez. (Aşağıdaki onayı verirsen yalnız orada yazdığın ad ve kullanıcı adı gider.) Zekât hesabına yazdıkların kaydedilmez.'],
 ['Kimliksiz sayım','Kaç kişinin uygulamayı açtığı ve toplam kaç dakika kullanıldığı sayılır. Ad, takma ad, cihaz numarası veya konum gönderilmez; kimin ne yaptığı görülemez. Açılan bölümler de yalnız toplam sayılır.'],
 ['Kullanıcı sözleşmesi (isteğe bağlı)','Yalnız kabul edersen: yazdığın ad ve kullanıcı adı, telefon modelin, kullanım süren, açtığın ders ve okuma bölümleri, uygulama sürümü ve son giriş zamanın yöneticiye görünür. Namaz takibi, kaza, oruç, özel hâl, not ve konum yöneticiye görünmez (şifreli yedeği açarsan yalnız şifreli dosyanın içinde saklanır). Ayarlar’dan silebilirsin.'],
 ['Ailece namaz','Gruba katılırsan yazdığın rumuz gruptakilere görünür. Mesaj, dua, söz ve takvim yazıları telefonunda şifrelenir; anahtar sunucuya gönderilmez. Grup adı, rumuzlar ve sayılar şifresizdir. Ortak hedefe ekleme açıksa yalnız vakit sayısı gider ve yalnız grubun toplamı saklanır.'],
 ['Şifreli yedek (isteğe bağlı)','Açarsan kayıtların telefonunda şifrelenip sunucuda saklanır; yalnız kurtarma koduyla açılır. Adın ve kullanıcı adın dosyanın yanında yazar. Ayarlar’dan silebilirsin.'],
 ['Ek sayımlar','Kimliksiz olarak günün hangi saatinde açıldığı, APK mı site mi olduğu, sürüm ve ertesi gün / 7. gün dönüp dönülmediği de sayılır.'],
 ['Ortak hatim ve anket','Ortak hatimde takma adın ve aldığın cüz herkese görünür. “İşine yaradı mı?” cevabın rastgele bir numarayla, yazdığın not ise geri bildirim olarak gider.'],
 ['Sunucuya gidenler','Soru Sor ve Geri bildirime yazdıkların; Meydan’a yazdığın mesaj ve takma ad, verdiğin oy, şikâyetin, cihazını ayırt eden rastgele bir numara ve Ayarlar’a yazdıysan adın. Telefon veya konum istenmez. “Burada takıldım” notun ve adım numarası da gider.'],
 ['Kim görür?','Yönetici; soruları, geri bildirimleri ve mesajları görür. Onaylanan mesajları ve oy sayılarını herkes görür; adını diğer kullanıcılar görmez. Yönetici veri dosyasını indirdiğinde adını mesajların ve oylarınla birlikte görebilir.'],
 ['Dış hizmetler','Sunucu (Supabase) ve yazı tipi (Google Fonts) sağlayıcıları, bağlantı sırasında IP adresi gibi teknik kayıtlar tutabilir.'],
 ['Silme','Ayarlar’dan Meydan verilerini indirebilir veya silebilirsin. Sunucudaki diğer kayıtların silinmesini yöneticiden isteyebilirsin. Cihazdakiler, tarayıcı verisini silince gider.']];
Object.assign(SAYFA,{
esma(){return baslik('yildiz','Esmâ-i Hüsnâ')+'<input id="eara" type="search" placeholder="İsim veya anlam ara" aria-label="Esma ara">'+EK3.esma.map(([a,m],i)=>`<div class="kutu esma"><b>${i?i+'. ':''}${kac(a)}</b><br>${kac(m)}</div>`).join('')+'<small>Anlamlar kısa özettir.</small>'},
hatim(){const h=hatimAl();return baslik('kuran','Hatim Takibi')+`<div class="kutu"><b>${h.c.length}/30 cüz</b><div class="cubuk2"><b style="width:${h.c.length/30*100}%"></b></div>Tamamladığın hatim: ${h.n}</div>`+
 (h.c.length===30?'<div class="kutu"><b>Maşallah, hatmin tamam!</b><button data-hatimbitti>Kaydet ve yenisine başla</button></div>':'')+
 CUZ.map(([s,a],i)=>`<div class="kutu satir"><b>${i+1}. cüz</b><button data-cuzac="${i}">Aç (${s}. sure, ${a}. ayet)</button><button data-cuz="${i+1}" aria-pressed="${h.c.includes(i+1)}">${h.c.includes(i+1)?'✓ Okudum':'Okudum'}</button></div>`).join('')+'<small>Cüz başlangıçları mushafa göre birkaç ayet fark edebilir.</small>'},
gizlilik(){return baslik('ayar','Gizlilik')+GIZLI.map(([b,m])=>`<div class="kutu"><b>${b}</b><p>${m}</p></div>`).join('')}
});
Object.assign(DEVAMAD,{esma:'Esmâ-i Hüsnâ',hatim:'Hatim Takibi',test:'Mini Test'});

const ARBOY=[['1','Küçük',24],['2','Orta',28],['3','Büyük',36],['4','Çok büyük',44]];
const arAyarla=()=>document.documentElement.style.setProperty('--ar',(ARBOY.find(x=>x[0]===oku('arboy','2'))||ARBOY[1])[2]+'px');
const arSec=()=>`<div class="satir"><small>Arapça yazı:</small>${ARBOY.map(([v,n])=>`<button class="yildiz" data-arboy="${v}" aria-pressed="${oku('arboy','2')===v}">${n}</button>`).join('')}</div>`;
arAyarla();

// Her çizimden sonra ilgili sayfalara ekler
function ek3Ciz(){const s=sayfaAdi();
 if(s==='sure'){app.querySelectorAll('details').forEach(d=>{const o=EK3.okunus[d.querySelector('summary').textContent];if(o)d.querySelector('.ar')?.insertAdjacentHTML('afterend',`<p class="okunus"><i>${kac(o)}</i></p>`)});
  app.querySelector('h1')?.insertAdjacentHTML('afterend',arSec()+'<small>Latin harfli okunuş Arapça sesleri tam vermez; bir bilenden dinleyerek öğren.</small>')}
 if(s==='kuran'&&hedefAyet&&window.KURAN){const v=app.querySelector(`.mushaf [data-ayet="${hedefAyet}"]`);hedefAyet=0;if(v)setTimeout(()=>v.scrollIntoView({block:'center'}),50)}
 if(s==='ayar')app.insertAdjacentHTML('beforeend',`<h2>Vakit hatırlatma</h2><div class="kutu"><button data-hatirlat aria-pressed="${oku('hatirlat')==='1'}">${oku('hatirlat')==='1'?'✓ Açık':'Aç'}</button><p id="hbilgi"><small>Uygulama açıkken vakit girince haber verir. Kapalıyken de hatırlaması için aşağıdaki takvim dosyasını telefonunda aç.</small></p><button data-takvim>30 günlük vakitleri takvime ekle</button></div>`+arSec()+'<a class="kutu satir" href="#gizlilik">Gizlilik</a>')}

app.addEventListener('click',e=>{const h=e.target.closest('button');if(!h)return;const x=h.dataset;
 if(x.konutest){yeniTest(x.konutest);tazele()}
 if('testkonu'in x){test=null;tazele()}
 if(x.arboy){yaz('arboy',x.arboy);arAyarla();app.querySelectorAll('[data-arboy]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.arboy===x.arboy))}
 if(x.cuz){const t=hatimAl(),n=+x.cuz;t.c=t.c.includes(n)?t.c.filter(v=>v!==n):[...t.c,n];jYaz('hatim',t);tazele()}
 if('hatimbitti'in x){const t=hatimAl();jYaz('hatim',{c:[],n:t.n+1});tazele()}
 if(x.cuzac){const [s,a]=CUZ[+x.cuzac];hedefAyet=a;location.hash='kuran-'+s}
 if('hatirlat'in x){const ac=oku('hatirlat')!=='1';yaz('hatirlat',ac?'1':'');if(ac)window.Notification?.requestPermission?.();tazele()}
 if('takvim'in x)takvim()});
app.addEventListener('input',e=>{if(e.target.id!=='eara')return;const s=sade(e.target.value);app.querySelectorAll('.esma').forEach(x=>x.hidden=!sade(x.textContent).includes(s))});
document.addEventListener('click',e=>{if(e.target.closest('[data-kapat]'))document.getElementById('uyari').hidden=true;if(e.target.closest('[data-surum]'))location.reload()});
