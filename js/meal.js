// Meal yerine: Arapça metin ve Diyanet'te okuma bağlantısı
const SUREADI=["Fâtiha","Bakara","Âl-i İmrân","Nisâ","Mâide","En'âm","A'râf","Enfâl","Tevbe","Yûnus","Hûd","Yûsuf","Ra'd","İbrâhîm","Hicr","Nahl","İsrâ","Kehf","Meryem","Tâhâ","Enbiyâ","Hac","Mü'minûn","Nûr","Furkân","Şuarâ","Neml","Kasas","Ankebût","Rûm","Lokmân","Secde","Ahzâb","Sebe'","Fâtır","Yâsîn","Sâffât","Sâd","Zümer","Mü'min","Fussilet","Şûrâ","Zuhruf","Duhân","Câsiye","Ahkâf","Muhammed","Fetih","Hucurât","Kâf","Zâriyât","Tûr","Necm","Kamer","Rahmân","Vâkıa","Hadîd","Mücâdele","Haşr","Mümtehine","Saff","Cuma","Münâfikûn","Tegâbün","Talâk","Tahrîm","Mülk","Kalem","Hâkka","Meâric","Nûh","Cin","Müzzemmil","Müddessir","Kıyâme","İnsan","Mürselât","Nebe'","Nâziât","Abese","Tekvîr","İnfitâr","Mutaffifîn","İnşikâk","Bürûc","Târık","A'lâ","Gâşiye","Fecr","Beled","Şems","Leyl","Duhâ","İnşirâh","Tîn","Alak","Kadir","Beyyine","Zilzâl","Âdiyât","Kâria","Tekâsür","Asr","Hümeze","Fîl","Kureyş","Mâûn","Kevser","Kâfirûn","Nasr","Tebbet","İhlâs","Felak","Nâs"];
const sureYalin=x=>x.toLocaleLowerCase('tr').replace(/[âá]/g,'a').replace(/î/g,'i').replace(/û/g,'u').replace(/ı/g,'i').replace(/ç/g,'c').replace(/ğ/g,'g').replace(/ö/g,'o').replace(/ş/g,'s').replace(/ü/g,'u').replace(/[^a-z]/g,'');
const SURENO=Object.fromEntries(SUREADI.map((a,i)=>[sureYalin(a),i+1]));
function refCoz(ref){const m=/^(.*?)\s+(\d+)(?:\/(\d+))?(?:\s*[-–]\s*(\d+))?/.exec(ref||'');if(!m)return null;
 const s=m[3]?+m[2]:SURENO[sureYalin(m[1])],a=+(m[3]||m[2]);return s?{s,a,b:+(m[4]||a)}:null}
const diyanetUrl=(s,a)=>`https://kuran.diyanet.gov.tr/mushaf/kuran-meal-1/${sureYalin(SUREADI[s-1])}-suresi-${s}/ayet-${a}/diyanet-isleri-baskanligi-meali-1`;
const diyanetBag=(s,a,yazi='Anlamını Diyanet’te oku →')=>`<a class="diyanet" href="${diyanetUrl(s,a)}" target="_blank" rel="noopener">${yazi}</a>`;
function ayetKutu(ref){const r=refCoz(ref);return `<div class="ayet"${r?` data-ref="${r.s}:${r.a}:${r.b}"`:''}><div class="ar" data-metin></div><small data-kaynak>${kac(ref||'')}</small> ${r?diyanetBag(r.s,r.a):''}</div>`}
let kuranSoz;
function kuranYukle(){return window.KURAN?Promise.resolve():kuranSoz||=new Promise((tamam,hata)=>{const s=document.createElement('script');s.src='data/kuran.js';s.onload=tamam;s.onerror=()=>{kuranSoz=null;hata()};document.head.append(s)})}
function arapcaDoldur(){const bos=[...document.querySelectorAll('.ayet[data-ref]:not([data-dolu])')];if(!bos.length)return;
 bos.forEach(e=>e.dataset.dolu=1);
 kuranYukle().then(()=>bos.forEach(e=>{const [s,a,b]=e.dataset.ref.split(':').map(Number),v=KURAN[s-1]?.[1].slice(a-1,b);if(v?.length)e.querySelector('.ar').textContent=v.map(x=>x[0]).join(' ۝ ')})).catch(()=>bos.forEach(e=>delete e.dataset.dolu))}
new MutationObserver(arapcaDoldur).observe(document.documentElement,{childList:true,subtree:true});
