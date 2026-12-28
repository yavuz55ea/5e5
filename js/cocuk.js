// Yakındaki camiler, Elifba ve çocuk bölümü
const HARFLER=[['ا','Elif','Kendi sesi yoktur; hareke alınca hemze gibi okunur.'],['ب','Be','b'],['ت','Te','t'],['ث','Se','Peltek s: dil ucu üst dişlere değer.'],['ج','Cim','c'],['ح','Ha','Boğazın ortasından, nefesli h.'],['خ','Hı','Hırıltılı h. Kalın okunur.'],['د','Dal','d'],['ذ','Zel','Peltek z: dil ucu üst dişlere değer.'],['ر','Ra','r'],['ز','Ze','z'],['س','Sin','İnce s.'],['ش','Şın','ş'],['ص','Sad','Kalın s.'],['ض','Dad','Kalın d: dilin yanı azı dişlerine değer.'],['ط','Tı','Kalın t.'],['ظ','Zı','Kalın peltek z.'],['ع','Ayn','Boğazın ortasından sıkılarak çıkar.'],['غ','Ğayn','Yumuşak g’ye yakın hırıltılı ses. Kalın okunur.'],['ف','Fe','f'],['ق','Kaf','Kalın k: dilin en gerisinden.'],['ك','Kef','İnce k.'],['ل','Lâm','l'],['م','Mim','m'],['ن','Nun','n'],['و','Vav','Dudaklar yuvarlanarak v.'],['ه','He','İnce h.'],['ي','Ye','y']];
const BITISMEZ='ادذرزو';
// Harfin başta, ortada ve sonda görünüşü (görünmez birleştirici ile)
const sekiller=h=>{const z='\u200D',b=BITISMEZ.includes(h);return [['Tek',h],['Başta',b?h:h+z],['Ortada',b?z+h:z+h+z],['Sonda',z+h]]};
const HAREKE=[['Üstün','بَ','be','Harfin üstündeki çizgi: “e” sesi.'],['Esre','بِ','bi','Harfin altındaki çizgi: “i” sesi.'],['Ötre','بُ','bü','Üstteki küçük vav: “ü” sesi.'],['Cezm','أَبْ','eb','Harf kendinden öncekine bağlanır, sesli almaz.'],['Şedde','أَبَّ','ebbe','Harf iki kez okunur.'],['İki üstün','بًا','ben','Sonuna “n” sesi eklenir.'],['İki esre','بٍ','bin','Sonuna “n” sesi eklenir.'],['İki ötre','بٌ','bün','Sonuna “n” sesi eklenir.']];

let harfSoru=null,harfDogru=0,harfToplam=0;
const harfKaristir=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
function harfYeni(){const d=HARFLER[Math.random()*HARFLER.length|0];harfSoru={d,sik:harfKaristir([d,...harfKaristir(HARFLER.filter(x=>x!==d)).slice(0,3)]),sonuc:''}}
function harfTest(){if(!harfSoru)harfYeni();const s=harfSoru;return `<div class="harfbuyuk" lang="ar">${s.d[0]}</div><p>Bu harfin adı ne?</p><div class="satir orta">${s.sik.map(x=>`<button data-harf="${x[1]}"${s.sonuc?' disabled':''}>${x[1]}</button>`).join('')}</div><p aria-live="polite">${s.sonuc}</p>${s.sonuc?'<button data-harfsonraki>Sıradaki</button>':''}<small>Doğru: ${harfDogru}/${harfToplam}</small>`}

const COCUKDERS=[
['Allah’ı tanıyalım',['Allah birdir.','Her şeyi O yarattı: güneşi, ağaçları, kedileri ve seni.','Allah bizi görür, duyar ve çok sever.','Bir şey istediğinde O’na dua edebilirsin.']],
['Peygamberimiz',['Peygamberimizin adı Muhammed’dir (s.a.v.).','Mekke’de doğdu.','Çok güvenilirdi; insanlar ona “el-Emîn” derdi.','Çocukları severdi, onlara selam verirdi.']],
['Abdest alalım',['Niyet et ve besmele çek.','Ellerini yıka, ağzına ve burnuna su ver.','Yüzünü ve dirseklerinle birlikte kollarını yıka.','Başını meshet, kulaklarını sil.','Ayaklarını topuklarınla birlikte yıka.','Suyu boşa harcama.']],
['Günde beş vakit',['Sabah, öğle, ikindi, akşam, yatsı.','Namaz Allah’a teşekkür etmenin güzel bir yoludur.','Büyüklerinin yanında dura dura öğrenebilirsin.']],
['Güzel sözler',['Bir işe başlarken: Bismillâh.','Teşekkür ederken: Elhamdülillâh.','Güzel bir şey görünce: Mâşâallah.','Bir şey yapacağını söylerken: İnşâallah.','Karşılaşınca: Selâmün aleyküm.']]];
const OYUN=[['Arkadaşınla oyuncağını paylaşmak.',1],['Annene bağırmak.',0],['Kediye su vermek.',1],['Birine lakap takmak.',0],['Yanlış yapınca özür dilemek.',1],['Başkasının eşyasını izinsiz almak.',0],['Yemekten sonra “Elhamdülillâh” demek.',1],['Arkadaşınla alay etmek.',0],['Sofrayı toplamaya yardım etmek.',1],['Yalan söylemek.',0]];
let oyunNo=0,oyunPuan=0,oyunMesaj='',oyunSira=harfKaristir(OYUN);
function oyunKutu(){if(oyunNo>=oyunSira.length)return `<p class="dev">${oyunPuan}/${oyunSira.length} ⭐</p><p>Aferin, oyunu bitirdin!</p><button data-cbas>Tekrar oyna</button>`;
 return `<p><b>${oyunSira[oyunNo][0]}</b></p><div class="satir orta"><button data-cevap="1">Güzel davranış</button><button data-cevap="0">Güzel değil</button></div><p aria-live="polite">${oyunMesaj}</p><small>${oyunNo+1}/${oyunSira.length} · Yıldız: ${oyunPuan}</small>`}

Object.assign(SAYFA,{
cami(){return baslik('namaz','Yakındaki Camiler')+`<div class="kutu"><p>Düğmeye basınca harita açılır ve yakınındaki camileri gösterir.</p><a class="kutu satir hatir" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=cami">Yakınımdaki camiler</a><a class="kutu satir" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('cami '+sehir)}">${kac(sehir)} camileri</a></div><small>Harita Google Haritalar’da açılır; konum iznini o ister. 5e5 konumunu almaz. İnternet gerekir.</small>`},
elifba(){return baslik('kuran','Elifba')+`<p>Arap harflerini tanı. Harfe dokun, yazılışlarını gör. Sağdan sola okunur.</p><div class="harfler" dir="rtl">${HARFLER.map(([h,ad,a])=>`<details class="harf"><summary><span lang="ar">${h}</span><small>${ad}</small></summary><p dir="ltr">${a.length===1?'“'+a+'” sesine yakın.':a}</p><div class="sekil">${sekiller(h).map(([y,s])=>`<span><b lang="ar">${s}</b><small>${y}</small></span>`).join('')}</div></details>`).join('')}</div><h2>Harekeler</h2>${HAREKE.map(([ad,or,ok,a])=>`<div class="kutu hareke"><span lang="ar">${or}</span><div><b>${ad}: “${ok}”</b><small>${a}</small></div></div>`).join('')}<small>Kalın harfler (خ ص ض ط ظ غ ق) üstünde “a”, esrede “ı”, ötrede “u” gibi okunur. Harflerin çıkış yerlerini bir bilenden dinleyerek öğren.</small><h2>Harf oyunu</h2><div class="kutu" id="harftest">${harfTest()}</div>`},
cocuk(){return baslik('yildiz','Çocuk Bölümü')+'<p>Büyüklerinle birlikte okuyabilirsin.</p>'+COCUKDERS.map(([b,l])=>`<details><summary>${b}</summary>${liste(l)}</details>`).join('')+`<h2>Güzel mi, değil mi?</h2><div class="kutu" id="coyun">${oyunKutu()}</div><h2>Harfleri öğren</h2><a class="kutu satir" href="#elifba">Elifba’ya git →</a>`}
});
Object.assign(DEVAMAD,{elifba:'Elifba',cocuk:'Çocuk Bölümü'});

app.addEventListener('click',e=>{const h=e.target.closest('button');if(!h)return;const x=h.dataset,yaz_=(id,ic)=>{const d=document.getElementById(id);if(d)d.innerHTML=ic()};
 if(x.harf!==undefined&&harfSoru&&!harfSoru.sonuc){harfToplam++;const d=x.harf===harfSoru.d[1];if(d)harfDogru++;harfSoru.sonuc=d?'Doğru ✓':'Bu harf: '+harfSoru.d[1];yaz_('harftest',harfTest)}
 if('harfsonraki'in x){harfYeni();yaz_('harftest',harfTest)}
 if(x.cevap!==undefined&&oyunNo<oyunSira.length){const d=+x.cevap===oyunSira[oyunNo][1];if(d)oyunPuan++;oyunMesaj=d?'Aferin! ⭐':'Bir daha düşün: az önceki '+(oyunSira[oyunNo][1]?'güzel bir davranıştı.':'güzel bir davranış değildi.');oyunNo++;yaz_('coyun',oyunKutu)}
 if('cbas'in x){oyunNo=0;oyunPuan=0;oyunMesaj='';oyunSira=harfKaristir(OYUN);yaz_('coyun',oyunKutu)}});

// Android uygulaması: ana ekran widget'ı için önümüzdeki vakitler
function widgetKur(){if(!window.BESAndroid?.widgetKur)return;const l=[];
 for(let g=0;g<30;g++){const gun=gunStr(-g),t=vakitler(gun);for(const [ad,i] of PLANVAKIT){const z=Date.parse(gun+'T'+t[i]+':00+03:00');if(z>Date.now())l.push({z,ad,s:t[i]})}}
 const g={};for(let k=0;k<30;k++){const gun=gunStr(-k),t=vakitler(gun);g[gun]=[['İmsak',0],['Öğle',2],['İkindi',3],['Akşam',4],['Yatsı',5]].map(([a,i])=>a+' '+t[i]).join(' · ')}
 BESAndroid.widgetKur(JSON.stringify({sehir,l,g,sabit:oku('sabit','')==='1'}))}
addEventListener('load',widgetKur);
app.addEventListener('change',e=>{if(e.target.id==='sehir')widgetKur()});
app.addEventListener('click',e=>{if(e.target.closest('[data-basla]'))widgetKur();
 if(e.target.closest('[data-sabit]')){const ac=oku('sabit','')!=='1';yaz('sabit',ac?'1':'');if(ac)window.BESAndroid?.izinIste?.();widgetKur();tazele()}});
