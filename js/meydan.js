// Meydan: anket ve etkinlik, isimsiz grup, engelleme (yalnızca Meydan). Öneriler ve kardeşlik görevleri.
function cihaz(){let c=oku('cihaz','');if(!c){c=crypto.randomUUID?crypto.randomUUID():'10000000-1000-4000-8000-100000000000'.replace(/[018]/g,x=>(x^crypto.getRandomValues(new Uint8Array(1))[0]&15>>x/4).toString(16));yaz('cihaz',c)}return c}
let meydan=null,yanitla=0,konuSec='Tümü';
const KONULAR=['Soru','Sohbet','Etkinlik'];
const rpc=(ad,govde)=>istek('/rest/v1/rpc/'+ad,{govde:{p_cihaz:cihaz(),...govde}});

const engelli=()=>oku('engel','')==='1';
const ENGEL='<div class="kutu"><b>Meydan’a erişimin engellendi</b><p>Uygulamanın diğer bölümlerini kullanmaya devam edebilirsin. Yanlışlık olduğunu düşünüyorsan yöneticiyle konuş.</p><button data-tekrar>Tekrar kontrol et</button></div>';
function engelAyarla(v){const once=engelli();yaz('engel',v?'1':'');if(v!==once&&sayfaAdi()==='meydan')ciz()}
// Ana sayfadaki "yenilik var" işareti
let son=null,sonBakis=0;
const cevaplar=v=>{const b=new Set(v.mesajlar.filter(x=>x.benim).map(x=>+x.id));return Math.max(0,...v.mesajlar.filter(x=>x.onayli&&!x.benim&&b.has(+x.ust)).map(x=>+x.id))};
const ozet=v=>({c:cevaplar(v),m:Math.max(0,...v.mesajlar.filter(x=>x.onayli&&!x.benim).map(x=>+x.id)),a:Math.max(0,...v.anketler.map(x=>+x.id))});
const gorulduMu=()=>{const g=jOku('meydang',{m:0,a:0});return !son||(son.m<=+g.m&&son.a<=+g.a)};
function yenilikCiz(){const d=document.getElementById('yenilik');if(!d)return;const cevap=son&&son.c>(+oku('cevapg',0)||0);d.innerHTML=engelli()?'':cevap?'<a class="kutu hatir" href="#meydan">Mesajına cevap geldi →</a>':!gorulduMu()?'<a class="kutu hatir" href="#meydan">Meydan’da yenilik var →</a>':''}
async function meydanBak(zorla){if(!acik()||!onayli()||(!zorla&&Date.now()-sonBakis<30000))return;sonBakis=Date.now();
 try{const v=await rpc('meydan_getir',{});engelAyarla(!!v.banli);if(!v.banli){const once=son?son.c:0;son=ozet(v);yenilikCiz();if(son.c>(+oku('cevapg',0)||0)&&son.c>once&&oku('hatirlat')==='1')bildir('Meydan’da mesajına cevap geldi.')}}catch(e){console.warn(e.message)}}
async function meydanAl(){if(!document.getElementById('meydan'))return;onayGonder();
 try{const v=await rpc('meydan_getir',{});if(v.banli)return engelAyarla(true);engelAyarla(false);meydan=v;son=ozet(v);jYaz('meydang',son);yaz('cevapg',String(son.c));meydanCiz()}
 catch(e){const d=document.getElementById('mdurum');if(d)d.textContent='Sunucuya ulaşılamadı: '+e.message}}
const zaman=t=>new Date(t).toLocaleString('tr',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
function mesajKutu(m,cevaplar=[]){return `<div class="kutu${m.sabit?' sabit':''}${m.ust?' yanit':''}">${m.sabit?'<small>📌 Sabit</small>':''}<b>${m.yonetici?'Yönetici ✓':kac(m.takma||'İsimsiz')}</b> <small>${!m.ust&&m.konu?kac(m.konu)+' · ':''}${zaman(m.tarih)}${m.onayli?'':' · onay bekliyor'}</small><p style="white-space:pre-line">${kac(m.metin)}</p><div class="satir">${!m.ust&&m.onayli&&!meydan.ayar.yalniz?`<button class="yildiz" data-yanitla="${+m.id}">Yanıtla</button>`:''}${m.benim?`<button class="yildiz" data-msil="${+m.id}">Sil</button>`:m.onayli&&!m.yonetici?`<button class="yildiz" data-sikayet="${+m.id}">Şikâyet et</button>`:''}</div></div>`+cevaplar.map(c=>mesajKutu(c)).join('')}
function anketKutu(a){const n=a.sayilar||[],top=n.reduce((t,x)=>t+x,0);
 return `<div class="kutu"><small>${a.gun?'Etkinlik · '+trTarih(a.gun):'Anket'}${a.acik?'':' · kapandı'}</small><b>${kac(a.soru)}</b>${a.secenekler.map((s,i)=>`<button class="secenek" data-oy="${+a.id}" data-s="${i}" aria-pressed="${a.benim===i}"${a.acik?'':' disabled'}><span>${a.benim===i?'✓ ':''}${kac(s)}</span><span>${+n[i]||0}</span></button>`).join('')}<small>${top} kişi oy verdi. İsimler görünmez.</small></div>`}
function meydanCiz(){const d=document.getElementById('meydan');if(!d||!meydan)return;
 const l=meydan.mesajlar,ust=l.filter(m=>!m.ust),cevap=id=>l.filter(m=>m.ust===id);
 ust.sort((a,b)=>b.sabit-a.sabit||b.id-a.id);
 d.innerHTML=(meydan.anketler.length?'<h2>Anketler ve etkinlikler</h2>'+meydan.anketler.map(anketKutu).join(''):'')+'<h2>Sorular ve mesajlar</h2>'+(ust.map(m=>`<div class="konu" data-konu="${kac(m.konu||'Soru')}">${mesajKutu(m,cevap(m.id))}</div>`).join('')||'<p>Henüz mesaj yok. İlk soruyu sen sor.</p>');
 const y=document.getElementById('yazma');y.hidden=meydan.ayar.yalniz;document.getElementById('kapali').hidden=!meydan.ayar.yalniz;
 meydanSuz()}
function meydanSuz(){const s=sade(document.getElementById('mara')?.value||'');app.querySelectorAll('.konu').forEach(k=>k.hidden=!(sade(k.textContent).includes(s)&&(konuSec==='Tümü'||k.dataset.konu===konuSec)))}
function yanitAyarla(id){yanitla=id;const d=document.getElementById('yanitbilgi');if(!d)return;const m=meydan?.mesajlar.find(x=>x.id===id);
 d.innerHTML=m?`<small>Yanıtlanıyor: ${kac(m.metin.slice(0,60))}</small><button class="yildiz" data-yanitla="0">Vazgeç</button>`:''}
async function mesajGonder(b){const t=document.getElementById('myazi'),d=document.getElementById('mdurum'),ad=document.getElementById('takma').value.trim();
 if(t.value.trim().length<2){d.textContent='Bir şeyler yaz.';return}b.disabled=true;d.textContent='Gönderiliyor…';
 try{await onayGonder();await rpc('mesaj_gonder',{p_metin:t.value.trim(),p_takma:ad||null,p_ust:yanitla||null,p_konu:document.getElementById('mkonu').value});yaz('takma',ad);t.value='';yanitAyarla(0);d.textContent='Gönderildi. Yönetici onaylayınca herkes görecek.';await meydanAl()}
 catch(e){d.textContent=/Could not find the function|does not exist/.test(e.message)?'Sunucu güncel değil: yönetici meydan.sql dosyasını yeniden çalıştırmalı.':e.message}b.disabled=false}
async function meydanIslem(is){try{await is();await meydanAl()}catch(e){const d=document.getElementById('mdurum');if(d){d.textContent=e.message;d.scrollIntoView({block:'center'})}}}
setInterval(()=>{if(!document.hidden)meydanAl()},30000);

const KURALLAR=['Saygılı bir dil kullanılır. Hakaret, alay ve ayrımcılık yasaktır.','Gıybet, iftira ve doğrulanmamış bilgi paylaşılmaz.','Kişisel bilgi (ad soyad, telefon, adres, okul) paylaşılmaz.','Dinî konularda kaynaksız hüküm verilmez.','Reklam, siyasi tartışma ve mezhep kavgası yapılmaz.','Etkinlikler yalnızca yönetici tarafından düzenlenir.','İhlal eden içerik silinir; tekrarında Meydan’a erişim engellenir.'];
const KARDES=['Bugün birine ilk selamı sen ver.','Uzun süredir konuşmadığın bir arkadaşının hâlini sor.','Kırdığın birinden özür dile.','İki kişinin arasını düzeltecek güzel bir söz söyle.','Birine içtenlikle teşekkür et.','Arkadaşın için onun haberi olmadan dua et.','Yalnız kalan birini sohbete kat.','Biri hakkında duyduğun kötü şeyi yayma; iyiye yor.','Arkadaşına küçük bir ikramda bulun.','Namaza yeni başlayan birine küçümsemeden yardım et.'];
const guvenliBag=u=>/^https?:\/\/[^\s"'<>]+$/i.test(u||'')?u:'';

Object.assign(SAYFA,{
meydan(){const ust=baslik('sor','Meydan');
 if(!acik())return ust+'<div class="kutu">Meydan, sunucu kurulunca açılır.</div>';
 if(engelli())return ust+ENGEL;
 if(!onayli())return ust+onayKutu();
 yanitla=0;
 return ust+`<details><summary>Kurallar</summary>${liste(KURALLAR)}</details><div id="kapali" class="kutu" hidden>Şu an yalnızca yönetici yazabiliyor.</div><div class="kutu" id="yazma"><div id="yanitbilgi"></div><input id="takma" maxlength="24" placeholder="Takma ad (boşsa İsimsiz)" value="${kac(oku('takma',''))}" aria-label="Takma ad"><select id="mkonu" aria-label="Konu">${KONULAR.map(k=>`<option>${k}</option>`).join('')}</select><textarea id="myazi" maxlength="500" rows="3" placeholder="Sorunu veya mesajını yaz" aria-label="Mesaj"></textarea><button data-mgonder>Gönder</button></div><p id="mdurum" aria-live="polite"></p><input id="mara" type="search" placeholder="Meydanda ara" aria-label="Meydanda ara"><div class="satir">${['Tümü',...KONULAR].map(k=>`<button data-mfiltre="${k}" aria-pressed="${k===konuSec}">${k}</button>`).join('')}</div><div id="meydan"><p>Yükleniyor…</p></div>`},
oneri(){const l=sunucu('oneri');
 return baslik('yildiz','Öneriler')+(l.map(x=>`<div class="kutu"><small>${kac(x.kategori||'Öneri')}</small><b>${kac(x.baslik||'')}</b><p>${kac(x.metin||'')}</p>${guvenliBag(x.kaynak)?`<a href="${kac(x.kaynak)}" target="_blank" rel="noopener noreferrer"><u>Bağlantıyı aç</u></a>`:''}</div>`).join('')||'<p>Henüz öneri eklenmedi.</p>')},
kardeslik(){const y=jOku('kardes',{}),b=gunStr(),g=y[b]||[],top=Object.values(y).reduce((t,l)=>t+l.length,0);
 return baslik('ahlak','Kardeşlik Görevleri')+`<div class="kutu">${ayet(AHLAK.hucurat?.[0]||AHLAK.hucurat)}</div><p>Bugün ${g.length}, toplam ${top} görev yaptın.</p>`+KARDES.map((k,i)=>`<button class="secenek" data-kardes="${i}" aria-pressed="${g.includes(i)}"><span>${g.includes(i)?'✓ ':''}${k}</span></button>`).join('')}
});

function meydanSayfa(){meydanAl();const s=sayfaAdi();if(s===''||s==='ana'){yenilikCiz();meydanBak()}}
app.addEventListener('click',e=>{const h=e.target.closest('button');if(!h)return;const x=h.dataset;
 if(x.mfiltre){konuSec=x.mfiltre;app.querySelectorAll('[data-mfiltre]').forEach(b=>b.setAttribute('aria-pressed',b===h));meydanSuz()}
 if('tekrar'in x)meydanBak(true);
  if('mgonder'in x)mesajGonder(h);
 if(x.yanitla!==undefined){yanitAyarla(+x.yanitla);if(+x.yanitla)document.getElementById('myazi').focus()}
 if(x.oy)meydanIslem(()=>rpc('oy_ver',{p_anket:+x.oy,p_secim:+x.s}));
 if(x.msil){if(h.textContent==='Sil'){h.textContent='Emin misin? Tekrar bas'}else meydanIslem(()=>rpc('mesaj_sil',{p_id:+x.msil}))}
 if(x.sikayet){h.disabled=true;h.textContent='Şikâyet edildi';rpc('mesaj_sikayet',{p_id:+x.sikayet}).catch(()=>{h.textContent='Gönderilemedi'})}
 if(x.kardes!==undefined){const y=jOku('kardes',{}),b=gunStr(),i=+x.kardes,g=y[b]||[];y[b]=g.includes(i)?g.filter(v=>v!==i):[...g,i];jYaz('kardes',y);tazele()}});
app.addEventListener('input',e=>{if(e.target.id==='mara')meydanSuz()});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)meydanBak()});
