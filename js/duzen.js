// Yöneticinin sayfaya eklediği kutular, gizlediği öğeler ve paneldeki "düzenleme modu"
(function(){
const DUZEN=location.search.includes('duzenle')&&window.parent!==window;
const sayfa=()=>location.hash.slice(1)||'ana';
const sade_=t=>t.replace(/\s+/g,' ').trim().slice(0,60);
const gonder=m=>parent.postMessage({bes:1,...m},'*');
const link=u=>/^https:\/\//i.test(u||'')?`<a href="${kac(u)}" target="_blank" rel="noopener"><u>Bağlantıyı aç</u></a>`:'';
const dugme=(ad,f)=>{const b=document.createElement('button');b.type='button';b.className='duzdugme';b.textContent=ad;b.onclick=e=>{e.preventDefault();e.stopPropagation();f()};return b};
let gozcu;
function uygula(){
 gozcu?.disconnect();
 const s=sayfa(),gizli=new Map(sunucu('gizle').filter(x=>x.kategori==='oge').map(x=>[x.baslik,x.id]));
 // eklenen kutular
 if(!app.querySelector('.ek-kutu')&&!app.querySelector('.tanit'))for(const x of sunucu('bolum')){
  const ust=x.kategori==='sayfa-ust:'+s;if(!ust&&x.kategori!=='sayfa:'+s)continue;
  const d=document.createElement('div');d.className='kutu ek-kutu';d.dataset.id=x.id;
  d.innerHTML=(x.baslik?`<b>${kac(x.baslik)}</b>`:'')+`<p style="white-space:pre-line">${kac(x.metin||'')}</p>`+link(x.kaynak);
  if(DUZEN)d.append(dugme('Düzenle',()=>gonder({tip:'duzenle',id:x.id})),dugme('Sil',()=>gonder({tip:'sil',id:x.id})));
  const h=app.querySelector('h1,.ust');if(ust&&h){const onceki=[...app.querySelectorAll('.ek-kutu.ust-ek')].pop();d.classList.add('ust-ek');(onceki||h).after(d)}else app.append(d)}
 // gizlenen öğeler
 for(const el of app.querySelectorAll('details,.kutu')){
  if(el.matches('.ek-kutu,.tanit')||el.querySelector('input,textarea,details,#sayim'))continue;
  if(!el.dataset.anahtar)el.dataset.anahtar=sade_((el.querySelector(':scope>summary')||el).textContent);
  const k=s+'|'+el.dataset.anahtar;if(!el.dataset.anahtar)continue;
  if(!DUZEN){el.classList.toggle('oge-gizli',gizli.has(k));continue}
  el.classList.toggle('gizlenmis',gizli.has(k));
  let b=el.nextElementSibling?.classList.contains('oge-dugme')?el.nextElementSibling:null;
  const ad=gizli.has(k)?'Gizli · geri getir':'Gizle';
  if(!b){b=dugme(ad,()=>{const g=new Map(sunucu('gizle').filter(x=>x.kategori==='oge').map(x=>[x.baslik,x.id]));gonder({tip:'oge',anahtar:k,id:g.get(k)||null})});b.classList.add('oge-dugme');el.after(b)}
  if(b.textContent!==ad)b.textContent=ad}
 if(DUZEN&&!app.querySelector('.ekle-cubugu')&&!app.querySelector('.tanit')){
  const c=document.createElement('div');c.className='ekle-cubugu satir';
  c.append(dugme('+ Üste kutu ekle',()=>gonder({tip:'ekle',sayfa:sayfa(),yer:'sayfa-ust:'})),dugme('+ Alta kutu ekle',()=>gonder({tip:'ekle',sayfa:sayfa(),yer:'sayfa:'})));
  app.prepend(c)}
 gozcu?.observe(app,{childList:true,subtree:true})}
gozcu=new MutationObserver(uygula);
addEventListener('hashchange',()=>setTimeout(()=>{uygula();if(DUZEN)gonder({tip:'sayfa',sayfa:sayfa()})}));
if(DUZEN){
 if(!cins)cins='1';yaz('tanisma','1');
 addEventListener('message',async e=>{if(e.source!==parent||e.data?.bes!==1||e.data.tip!=='yenile')return;await uzakAl();ciz();uygula()})}
window.duzenUygula=()=>{uygula();if(DUZEN)gonder({tip:'sayfa',sayfa:sayfa()})};
})();
