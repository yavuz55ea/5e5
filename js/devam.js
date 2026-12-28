// Kur’an’da kaldığın ayet, 10 dakika sonra görüş sorusu, başlangıç önerisi, ortak hatim sayısı

// ---------- Kaldığın ayet ----------
let ayetZaman=0;
addEventListener('scroll',()=>{clearTimeout(ayetZaman);ayetZaman=setTimeout(()=>{const m=/^#kuran-(\d+)$/.exec(location.hash);if(!m||scrollY<10)return;
 const l=[...app.querySelectorAll('.ar')],i=l.findIndex(v=>v.parentElement.getBoundingClientRect().bottom>90);if(i>=0)yaz('ayetyer',m[1]+':'+(i+1))},300)},{passive:true});
function ayetKarti(){if(location.hash!=='#kuran'||!window.KURAN)return;const [s,a]=oku('ayetyer','').split(':').map(Number);if(!KURAN[s-1]||!(a>0))return;
 app.querySelector('a.kutu[href^="#kuran-"]:not(.suread)')?.remove();
 app.querySelector('h1')?.insertAdjacentHTML('afterend',`<button class="kutu satir hatir" data-ayetyer="${s}:${a}">Kaldığın yer: ${KURAN[s-1][0]}, ${a}. ayet →</button>`)}

// ---------- 10 dakika sonra görüş ----------
let gorusSec='',gorusNot='';
function gorusKarti(){if(!acik()||oku('gorus','')!==''||(+oku('dakika',0)||0)<10)return;const yer=app.querySelector('#fazla');if(!yer)return;
 yer.insertAdjacentHTML('beforebegin',`<div class="kutu" id="gorus"><b>Uygulama işine yaradı mı?</b><div class="satir">${[['2','Evet'],['1','Biraz'],['0','Hayır']].map(([v,y])=>`<button data-gorus="${v}" aria-pressed="${gorusSec===v}">${y}</button>`).join('')}</div><label>Neler eksik? (ad ve telefon yazma)<textarea id="gorusnot" rows="3" maxlength="900">${kac(gorusNot)}</textarea></label><div class="satir"><button class="hatir" data-gorusgonder>Gönder</button><button data-gorusgec>Şimdi değil</button></div><p id="gorusdurum" aria-live="polite"></p></div>`)}
async function gorusGonder(b){const d=document.getElementById('gorusdurum'),not=gorusNot.trim();
 if(!gorusSec&&!not){d.textContent='Bir seçenek seç veya bir şey yaz.';return}b.disabled=true;
 try{if(gorusSec){await cagir('memnun',{p_kid:kid(),p_cevap:+gorusSec});gorusSec=''}
  if(not){await istek('/rest/v1/rpc/geri_bildirim_gonder',{govde:{p_mesaj:'[10 dakika] '+not}});gorusNot=''}
  yaz('gorus','1');b.closest('.kutu').innerHTML='Teşekkürler, ulaştı.'}
 catch{b.disabled=false;d.textContent='Gönderilemedi, sonra tekrar dene.'}}

// ---------- Başlangıç önerisi ----------
function oneriKarti(){const v=oku('kuranbilgi',''),yer=app.querySelector('#isaret');if(!yer||(v!=='0'&&v!=='1'))return;
 yer.insertAdjacentHTML('beforebegin',v==='0'?'<a class="kutu" href="#elifba">Sana öneri: harflerden başla, <b>Elifba →</b></a>':'<a class="kutu" href="#sure">Sana öneri: <b>Namaz sureleri →</b></a>')}

{const eski=yeniCiz;yeniCiz=function(){eski();const s=sayfaAdi()||'ana';if(s==='ana'){oneriKarti();gorusKarti()}ayetKarti()}}

app.addEventListener('click',e=>{const h=e.target.closest('button');if(!h)return;const x=h.dataset;
 if(x.ayetyer){const [s,a]=x.ayetyer.split(':').map(Number);hedefAyet=a;location.hash='kuran-'+s}
 if(x.gorus!==undefined){gorusSec=x.gorus;h.parentElement.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b===h))}
 if('gorusgonder'in x)gorusGonder(h);
 if('gorusgec'in x){yaz('gorus','0');h.closest('.kutu').remove()}});
app.addEventListener('input',e=>{if(e.target.id==='gorusnot')gorusNot=e.target.value});
// Açık ortak hatim yoksa menüde gösterilmez
addEventListener('load',()=>{if(!acik())return;cagir('hatim_durum',{p_kid:kid()}).then(v=>{const once=oku('hatimsay','');yaz('hatimsay',v.length);if(once!==String(v.length)&&sayfaAdi()==='birlikte')ciz()}).catch(()=>{})});
