// Sözleşme onayı ve şifreli yedek. Onay yoksa hiçbir ad, model veya numara gönderilmez.
(function(){
// Yalnız ders ve okuma sayfaları. Takip, kaza, oruç, plan, not ve ayar sayfaları bilerek yok.
const ACIK_BOLUM=['simdi','tefekkur','nimet','muhasebe','hifz','kelime','hayat','yanlis','hicret','ornek','secere','sofra','defter','ailedefter','ramazan','bayram','hatira','ana','abdest','namaz','tamnamaz','kuran','sure','farz','ahlak','neden','onemli','sozluk','temizlik','ozel','elifba','cocuk','esma','peygamber','kissa','dua','hadis40','siyer','helal','meydan','ara','test','dert','islam','sehadet','nafile','cami'];
const S=window.SOZLESME;if(!S)return;
const onizleme=()=>location.search.includes('duzenle');
const onayli=()=>oku('onaydurum','')==='1:'+S.surum;
const yeniKimlik=()=>crypto.randomUUID?crypto.randomUUID():'10000000-1000-4000-8000-100000000000'.replace(/[018]/g,c=>(c^crypto.getRandomValues(new Uint8Array(1))[0]&15>>c/4).toString(16));
async function model(){
 try{if(window.BESAndroid?.model)return BESAndroid.model()}catch{}
 try{const v=await navigator.userAgentData?.getHighEntropyValues(['model']);if(v?.model)return v.model}catch{}
 const u=navigator.userAgent;return /iPhone/.test(u)?'iPhone':/iPad/.test(u)?'iPad':/Android/.test(u)?'Android':/Windows/.test(u)?'Windows bilgisayar':/Mac/.test(u)?'Mac':'Bilinmiyor'}
let surer=false;
async function gonder(){if(!onayli()||!acik()||onizleme()||oku('sayma','')==='1'||surer||document.hidden)return;surer=true;
 try{const s=sayfaAdi()||'ana',dk=Date.now()-(+oku('kson',0)||0)>45000?Math.min(30,+oku('bek_k',0)||0):0;
  const var_=await cagir('kayit_bildir',{p_kid:oku('uyeid',''),p_ad:oku('uyead',''),p_kullanici:oku('uyekul',''),p_model:await model(),p_platform:window.BES_APK?'APK':'Site',p_surum:SURUM,p_onay_surum:S.surum,p_dakika:dk,p_bolum:ACIK_BOLUM.includes(s)?s:'',p_yeni:oku('uyegitti','')!=='1'});
  // Yönetici kaydı sildiyse sessizce yeniden oluşturma: adı yeniden yazması gerekir
  if(var_===false){yaz('onaydurum','0:'+S.surum);yaz('uyeid','');yaz('uyegitti','')}
  else{yaz('uyegitti','1');if(dk){yaz('bek_k',Math.max(0,(+oku('bek_k',0)||0)-dk));yaz('kson',Date.now())}}
 }catch{}surer=false}
function kapat(){document.getElementById('sozlesme')?.remove();document.body.style.overflow=''}
const Y=window.YEDEKMETNI;
const yedekli=()=>oku('yedekdurum','')==='1';
// Şifreli yedek: değiştiyse gönder
let yedekSurer=false;
async function yedekGonder(zorla){if(!yedekli()||!acik()||!SIFRE.var_||onizleme()||yedekSurer)return false;yedekSurer=true;let tamam=false;
 try{const kod=oku('yedekkod',''),o=JSON.parse(yedekMetni()),iz=JSON.stringify(o.veri).length+':'+[...JSON.stringify(o.veri)].reduce((h,c)=>(h*31+c.charCodeAt(0))|0,7);
  if(zorla||oku('yedekiz','')!==iz){await cagir('yedek_yaz',{p_kimlik:await SIFRE.kimlik(kod),p_veri:await SIFRE.sifrele(await SIFRE.yedekAnahtar(kod),JSON.stringify(o)),p_ad:oku('uyead',''),p_kullanici:oku('uyekul','')});yaz('yedekiz',iz);yaz('yedekzaman',gunStr())}
  tamam=true}catch{}yedekSurer=false;return tamam}
async function yedekKapat(){if(oku('yedekkod','')&&oku('yedekiz','')){try{await cagir('yedek_sil',{p_kimlik:await SIFRE.kimlik(oku('yedekkod',''))})}catch{return false}}
 yaz('yedekdurum','0');yaz('yedekiz','');yaz('yedekkod','');return true}
function kodGoster(){const d=document.createElement('div');d.id='sozlesme';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');
 const kod=oku('yedekkod','');
 d.innerHTML=`<form><h1>Kurtarma kodun</h1><p class="kurtarma">${kac(kod)}</p><p>Bu kodu bir kâğıda yaz veya ekran görüntüsünü al. <b>Kaybedersen yedeğin açılamaz.</b></p><p>${kac(Y.ulas)}</p><button type="button" data-kopya>Kodu kopyala</button><button>Yazdım, devam et</button></form>`;
 document.body.append(d);document.body.style.overflow='hidden';
 d.querySelector('[data-kopya]').onclick=e=>{navigator.clipboard?.writeText(kod).then(()=>e.target.textContent='Kopyalandı').catch(()=>{})};
 d.querySelector('form').onsubmit=e=>{e.preventDefault();kapat();ayarKutusu()}}
// Ad alanı: altındaki tek satır neyin gönderildiğini söyler; ad yazmak onaydır, boş bırakmak değildir.
const BILGI='Adını yazarsan uygulamanın sahibi adını, telefon modelini, kullanım süreni, açtığın bölümleri ve son girişini görür.';
const ayrinti=()=>`<details class="ayrinti"><summary>Ayrıntılar</summary>${S.metin.map(m=>`<p>${kac(m)}</p>`).join('')}</details>`;
function adVer(ad){if(!onayli()){yaz('bek_k',0);if(!oku('uyeid','')){yaz('uyeid',yeniKimlik());yaz('uyegitti','')}}yaz('uyead',ad);yaz('onaydurum','1:'+S.surum);yaz('kson',0);setTimeout(gonder,200)}
function yedekAc(){if(!SIFRE.var_)return;const yeni=!oku('yedekkod','');if(yeni)yaz('yedekkod',SIFRE.kodUret());yaz('yedekdurum','1');if(yeni)kodGoster();setTimeout(()=>yedekGonder(true),200)}
window.KAYIT={
 // Karşılama ekranındaki ad alanının altı
 alt(){if(!acik())return '';
  const cevap=oku('onaydurum','');
  const not=cevap&&!onayli()?'Şu an adın ve telefon modelin gönderilmiyor. Açmak istersen: Ayarlar.':BILGI;
  return `<p class="adnot"><small>${not}</small></p>${ayrinti()}`+(SIFRE.var_&&!oku('yedekdurum','')?`<label class="sik"><input type="checkbox" id="yedekiste"${oku('yedekiste','')==='1'?' checked':''}> <span>Bilgilerimi şifreli yedekle; kaybolursa geri alayım</span></label><p class="adnot"><small>${kac(Y.ulas)}</small></p>`:'')},
 // “Başla”ya basınca
 basla(){if(!acik())return;const ad=oku('ad','').trim().slice(0,40),cevap=oku('onaydurum','');
  if(onayli()){if(ad)yaz('uyead',ad)}else if(!cevap){if(ad)adVer(ad);else yaz('onaydurum','0:'+S.surum)}
  if(!oku('yedekdurum','')){if(oku('yedekiste','')==='1')yedekAc();else yaz('yedekdurum','0')}}};
// Onayı geri çek: sunucuya daha önce gittiyse önce oradan sil
async function sil(){
 if(oku('uyegitti','')==='1'){try{await cagir('kayit_sil',{p_kid:oku('uyeid','')})}catch{return false}}
 yaz('uyeid','');yaz('uyegitti','');yaz('onaydurum','0:'+S.surum);return true}
if(!oku('yedekdurum','')&&!window.crypto?.subtle)yaz('yedekdurum','0');
function ayarKutusu(){if(!['ayar','yedek'].includes(sayfaAdi())||!acik()||!oku('tanisma',''))return;
 document.getElementById('kayitkutu')?.remove();
 const d=document.createElement('div');d.id='kayitkutu';
 d.innerHTML=(sayfaAdi()==='ayar'?`<div class="kutu"><label>Adın (istersen)<input id="uyeadi" maxlength="40" autocomplete="name" value="${kac(onayli()?oku('uyead',''):'')}"></label><p class="adnot"><small>${BILGI}</small></p>${ayrinti()}<button type="button" data-k="ad">Adımı kaydet</button>${onayli()?'<button type="button" data-k="sil">Adımı ve kaydımı sil</button>':''}<p role="status" id="adbilgi">${onayli()?'Kayıtlı ad: '+kac(oku('uyead','')):''}</p></div>`:'')+
 (SIFRE.var_?`<div class="kutu"><b>${kac(Y.baslik)} (şifreli)</b>${yedekli()?`<p>Açık. Son gönderim: ${kac(oku('yedekzaman','')||'henüz yok')}<br>Kurtarma kodun:</p><p class="kurtarma">${kac(oku('yedekkod',''))}</p><button type="button" data-k="simdi">Şimdi yedekle</button><button type="button" data-k="kapat">Kapat ve sunucudan sil</button>`:`<p>Kapalı.</p><button type="button" data-k="ac">Yedeği aç</button>`}<p role="status" id="yedekbilgi"></p><small>${kac(Y.ulas)}</small></div>`+
 (sayfaAdi()==='yedek'?'<div class="kutu"><b>Kurtarma koduyla geri yükle</b><p>Bu cihazdaki bilgilerin yerine yazılır. Sana dosya verildiyse dosyayı da seç; yoksa yalnız kodu yaz.</p><label>Kurtarma kodu<input id="kurkod" autocomplete="off" autocapitalize="characters" maxlength="24"></label><label>Yedek dosyası (varsa)<input type="file" id="kurdosya" accept=".json,application/json"></label><button type="button" data-k="yukle">Geri yükle</button><p role="status" id="kurbilgi"></p></div>':''):'');
 const q=x=>d.querySelector(`[data-k="${x}"]`);
 if(q('ad'))q('ad').onclick=async()=>{const ad=d.querySelector('#uyeadi').value.trim().slice(0,40),b=d.querySelector('#adbilgi');
  if(ad){adVer(ad);ayarKutusu()}else if(onayli()){if(await sil())ayarKutusu();else b.textContent='Silinemedi. İnterneti kontrol edip tekrar dene.'}else b.textContent='Önce bir ad yaz.'};
 if(q('ac'))q('ac').onclick=()=>{yedekAc();ayarKutusu()};
 if(q('sil'))q('sil').onclick=async()=>{if(await sil())ayarKutusu();else d.querySelector('#adbilgi').textContent='Silinemedi. İnterneti kontrol edip tekrar dene.'};
 if(q('simdi'))q('simdi').onclick=async()=>{const ok=await yedekGonder(true);ayarKutusu();document.getElementById('yedekbilgi').textContent=ok?'Yedek gönderildi.':'Gönderilemedi. İnterneti kontrol et.'};
 if(q('kapat'))q('kapat').onclick=async()=>{if(await yedekKapat())ayarKutusu();else document.getElementById('yedekbilgi').textContent='Silinemedi. İnterneti kontrol et.'};
 if(q('yukle'))q('yukle').onclick=async()=>{const bilgi=d.querySelector('#kurbilgi'),kod=d.querySelector('#kurkod').value,dosya=d.querySelector('#kurdosya').files[0];
  if(SIFRE.kodSade(kod).length!==16)return bilgi.textContent='Kurtarma kodu 16 karakterdir.';
  try{let veri;if(dosya){const o=JSON.parse(await dosya.text());if(o.uygulama!=='5e5-sifreli')throw new Error('Bu bir şifreli 5e5 yedeği değil.');veri=o.veri}else veri=await cagir('yedek_al',{p_kimlik:await SIFRE.kimlik(kod)});
   if(!veri)throw new Error('Bu kodla yedek bulunamadı.');
   let metin;try{metin=await SIFRE.coz(await SIFRE.yedekAnahtar(kod),veri)}catch{throw new Error('Kod bu dosyayı açmıyor.')}
   yedekYukle(metin);const bicim=SIFRE.kodSade(kod).match(/.{4}/g).join('-');yaz('yedekkod',bicim);yaz('yedekdurum','1');yaz('yedekiz','');location.hash='ana';location.reload()}
  catch(e){bilgi.textContent=e.message}};
 app.append(d)}
function bak(){if(onizleme()||!acik())return;if(['ayar','yedek'].includes(sayfaAdi())&&!document.getElementById('kayitkutu'))ayarKutusu()}
addEventListener('hashchange',()=>setTimeout(bak));
document.addEventListener('click',()=>setTimeout(bak));
addEventListener('load',()=>{setTimeout(bak,300);setTimeout(gonder,3000);setTimeout(()=>yedekGonder(),6000)});
setInterval(()=>{if(!document.hidden)yedekGonder()},300000);
setInterval(gonder,60000);
})();
