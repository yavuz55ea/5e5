// Ailece namaz: bahçe, şifreli sohbet, buluşma, ödül, söz, birlikte öğrenme ve “Kullanımımı sayma”
(function(){
const SORULAR_=['Bu hadisi kendi sözlerinle nasıl anlatırsın?','Bu hafta evde bunu nerede uygulayabiliriz?','Bunu yapmayı zorlaştıran şey ne, birbirimize nasıl yardım ederiz?'];
const GOREVLER=['Büyüğüne bir dua sor ve öğren','Küçüğüne kısa bir sure veya besmele öğret','Sofrayı hazırla, herkesi çağır','Uzaktaki bir akrabanı ara, hâlini sor','Birine teşekkür et','Evde namaz köşesini düzenle','Bir aile büyüğünden bir hatıra dinle','Komşuna bir ikramda bulun','Kırgın olduğun birine selam ver','Birlikte bir hadis oku','Ailen için adıyla dua et','Bir işte istenmeden yardım et'];
const SURELER=['Fâtiha','İhlâs','Felak','Nâs','Kevser','Asr','Fîl','Kureyş','Mâûn','Kâfirûn','Nasr','Tebbet'];
const HAZIR=['Sana dua ettim','Haydi birlikte kılalım','Abdestimi aldım, bekliyorum','Allah kabul etsin','Sen yaparsın, yanındayım','Bugün çok güzeldin'];
const SIMGELER=['farz','yildiz','ahlak','sure','kuran','namaz','neden','abdest'];
const aile=()=>jOku('aile',null);
const kimlik=()=>{let k=oku('ailekid','');if(!k){k=crypto.randomUUID?crypto.randomUUID():'10000000-1000-4000-8000-100000000000'.replace(/[018]/g,c=>(c^crypto.getRandomValues(new Uint8Array(1))[0]&15>>c/4).toString(16));yaz('ailekid',k)}return k};
const pazartesi=g=>{const d=new Date(g+'T12:00Z');d.setUTCDate(d.getUTCDate()-(d.getUTCDay()+6)%7);return d.toISOString().slice(0,10)};
const haftaNo=()=>Math.floor(Date.parse(pazartesi(gunStr())+'T12:00Z')/6048e5);
const tarih=g=>new Date(g+'T12:00Z').toLocaleDateString('tr-TR',{day:'numeric',month:'long',timeZone:'UTC'});
const onizleme=()=>location.search.includes('duzenle');
const cag=(ad,g={})=>cagir(ad,{p_kid:kimlik(),p_kod:aile().kod,...g});
let surer=false,durum=null,hata_='',yanit=null,duzen=null,son='',panel=null,seciliMesaj=null,serit=true;
const digerleri=()=>jOku('gruplar',[]);
// Eski sürümdeki ayarları gruba taşır
{const a=aile();if(a&&a.paylas===undefined){a.paylas=oku('ailepaylas','')==='1';a.izle=oku('aileizle','')==='1';jYaz('aile',a)}
 const g=jOku('ailegonderilen',null);if(a&&g&&Object.keys(g).some(k=>/^\d{4}-/.test(k)))jYaz('ailegonderilen',{[a.kod]:g})}
const ayarla=o=>{jYaz('aile',{...aile(),...o})};
// Yalnız kişi açtıysa ve yalnız sayı farkı gider; sunucu kişi başı kayıt tutmaz
async function katki(){if(!aile()||!acik()||surer||onizleme())return;surer=true;
 try{const t=jOku('takip',{}),tum=jOku('ailegonderilen',{});
  for(const a of [aile(),...digerleri()]){if(!a.paylas||a.izle)continue;const g=tum[a.kod]||={};
   for(const gun of [gunStr(1),gunStr()]){if(pazartesi(gun)!==pazartesi(gunStr()))continue;
    const n=t[gun]?.ozel?0:VAKITLER.filter(v=>t[gun]?.[v]).length,fark=n-(g[gun]||0);
    if(fark){await cagir('aile_katki',{p_kid:kimlik(),p_kod:a.kod,p_gun:gun,p_fark:fark});g[gun]=n;jYaz('ailegonderilen',tum)}}}
 }catch{}surer=false}
// Şifreli yazıları telefonda açar
async function coz(o){const a=aile();if(!a.anahtar)return null;try{return JSON.parse(await SIFRE.coz(SIFRE.hexten(a.anahtar),o.veri))}catch{return null}}
const sifrele=v=>SIFRE.sifrele(SIFRE.hexten(aile().anahtar),JSON.stringify(v));
async function ekle(tur,veri){await cag('aile_ekle',{p_tur:tur,p_veri:await sifrele(veri)});await yukle(true)}
async function yukle(zorla){const a=aile();if(!a||!acik())return;
 try{await katki();const d=await cag('aile_durum');
  if(aile()?.kod!==a.kod)return;
  if(d){d.ogeler=await Promise.all(d.ogeler.map(async o=>({...o,m:await coz(o)})));durum=d;hata_='';if(a.ad!==d.ad)ayarla({ad:d.ad})}else{durum=null;hata_='Bu gruba artık ulaşılamıyor. Kod yenilenmiş veya gruptan çıkarılmış olabilirsin. Grubu cihazdan kaldırıp yeni davetle katıl.'}
  jYaz('aileozet',d?{yeni:okunmamis(d,a.kod),kod:a.kod,ad:d.ad,toplam:d.toplam,hedef:d.hedef,cagri:a.sessiz?null:d.cagri,zaman:Date.now(),uyeler:d.uyeler.map(u=>u.rumuz)}:null)}
 catch(e){hata_=e.message}
 const imza=JSON.stringify(durum,(k,v)=>k==='dk'?undefined:v)+hata_;
 if(zorla||imza!==son){const yazi=document.activeElement;if(!zorla&&!document.getElementById('cliste')&&yazi?.closest?.('#aileic')&&/INPUT|TEXTAREA|SELECT/.test(yazi.tagName))return;son=imza;doldur()}
 window.aileKartCiz?.()}
const vakitAdi=()=>{const s=vakitler(gunStr()),simdi=new Date().toLocaleTimeString('tr-TR',{timeZone:'Europe/Istanbul',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
 let ad='Yatsı';[[0,'Sabah'],[2,'Öğle'],[3,'İkindi'],[4,'Akşam'],[5,'Yatsı']].forEach(([i,v])=>{if(simdi>=s[i])ad=v});return ad};
const siradakiVakit=()=>{const s=vakitler(gunStr()),simdi=new Date().toLocaleTimeString('tr-TR',{timeZone:'Europe/Istanbul',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}),
 x=[[0,'Sabah'],[2,'Öğle'],[3,'İkindi'],[4,'Akşam'],[5,'Yatsı']].find(([i])=>s[i]>simdi);return x?`${x[1]} ${s[x[0]]}`:`Sabah ${vakitler(gunStr(-1))[0]}`};
// Aile bahçesi: her vakit ve iyilik bir damla; ağaç hiç küçülmez
function bahce(damla){const yaprak=Math.min(60,Math.floor(damla/3)),cicek=Math.min(12,Math.floor(damla/50)),boy=40+Math.min(60,damla/4);
 const yer=i=>{const a=i*2.39996,r=6+Math.sqrt(i+1)*7;return[150+Math.cos(a)*r*1.5,150-boy-Math.sin(a)*r*.8]};
 return `<svg class="bahce" viewBox="0 0 300 180" role="img" aria-label="Aile bahçesi: ${damla} damla"><path d="M20 165 C90 158 210 170 280 162" fill="none" stroke="currentColor" stroke-width="3"/><path d="M148 164 C146 ${164-boy/2} 154 ${164-boy} 150 ${150-boy}" fill="none" stroke="#a97b4f" stroke-width="${4+Math.min(10,damla/40)}" stroke-linecap="round"/>`+
 [...Array(yaprak)].map((_,i)=>{const[x,y]=yer(i);return `<ellipse cx="${x.toFixed(0)}" cy="${Math.max(8,y).toFixed(0)}" rx="8" ry="5" fill="#4caf6d" transform="rotate(${i*47%180} ${x.toFixed(0)} ${Math.max(8,y).toFixed(0)})"/>`}).join('')+
 [...Array(cicek)].map((_,i)=>{const[x,y]=yer(i*5+2);return `<circle cx="${x.toFixed(0)}" cy="${Math.max(8,y).toFixed(0)}" r="5" fill="#f2a7c3" stroke="#e8b95b" stroke-width="2"/>`}).join('')+
 (yaprak?'':'<path d="M150 122 C140 112 132 116 134 124 C140 130 148 126 150 122 C160 112 168 116 166 124 C160 130 152 126 150 122" fill="#4caf6d"/>')+`</svg>`}
const sil=o=>(o.benim||durum.kurucu)?`<button type="button" data-fa="sil" data-id="${o.id}">Sil</button>`:'';
const turden=t=>durum.ogeler.filter(o=>o.tur===t&&o.m);
const yazFormu=(tur,yer,dugme,ek='')=>`<form data-ekle="${tur}">${ek}<input name="m" maxlength="300" required placeholder="${yer}" aria-label="${yer}" autocomplete="off"><button>${dugme}</button></form>`;
const CIKARTMA=[['farz','Allah kabul etsin'],['yildiz','Maşallah'],['namaz','Hayırlı cumalar'],['sure','Elhamdülillah'],['ahlak','Allah razı olsun'],['abdest','Hayırlı sabahlar'],['kuran','Hayırlı geceler'],['neden','Selâmün aleyküm']];
const SOHBET_TUR=['mesaj','bulusma','dua','tesekkur','soz','odul'];
const saatYaz=z=>new Date(z).toLocaleTimeString('tr-TR',{hour:'2-digit',minute:'2-digit'});
const baglanti=t=>kac(t).replace(/https?:\/\/[^\s<"']+/g,u=>`<a href="${u}" target="_blank" rel="noopener noreferrer"><u>${u}</u></a>`);
const sesli=()=>!!(window.BESAndroid?.oku||window.speechSynthesis);
const tepki=(o,n,yazi)=>`<button type="button" data-fa="tepki" data-id="${o.id}" data-secim="${n}" aria-pressed="${o.secim===n}">${yazi}</button>`;
const sohbetler=d=>d.ogeler.filter(o=>SOHBET_TUR.includes(o.tur)&&o.m);
function okunmamis(d,kod){const g=jOku('ailegorulen',{}),l=sohbetler(d);if(g[kod]===undefined){g[kod]=Math.max(0,...l.map(o=>o.id));jYaz('ailegorulen',g);return 0}return l.filter(o=>!o.benim&&o.id>g[kod]).length}
function goruldu(){const a=aile(),g=jOku('ailegorulen',{}),z=jOku('aileozet',null);g[a.kod]=Math.max(g[a.kod]||0,...sohbetler(durum).map(o=>o.id));jYaz('ailegorulen',g);if(z?.yeni)jYaz('aileozet',{...z,yeni:0});window.rozetCiz?.()}
// Gruba sonradan katılanlar
function yeniUye(){if(!durum)return null;const a=aile(),m=jOku('ailebilinen',{}),ad=durum.uyeler.filter(u=>!u.ben).map(u=>u.rumuz);if(!m[a.kod]){m[a.kod]=ad;jYaz('ailebilinen',m);return null}return ad.find(x=>!m[a.kod].includes(x))||null}
const taniUye=ad=>{const a=aile(),m=jOku('ailebilinen',{});m[a.kod]=[...(m[a.kod]||[]),ad];jYaz('ailebilinen',m)};
const hosDugme=ad=>`<button type="button" data-fa="hosgeldin" data-ad="${kac(ad)}">Hoş geldin de</button>`;
let aranan='';
// Her gönderi sohbette kart veya balon olur
function balon(o){const m=o.m,ben=o.benim;let ic;
 if(o.tur==='bulusma')ic=`<small>${m.yer==='cami'?'Camide buluşalım':'Buluşma'}</small><b>${kac(m.t)}</b><small>${o.say['0']||0} geliyor, ${o.say['1']||0} sonra katılacak</small><span class="islem acik">${tepki(o,0,'Geliyorum')}${tepki(o,1,'Sonra')}</span>${m.yer==='cami'?'<a target="_blank" rel="noopener" href="https://www.google.com/maps/search/cami"><u>Yakındaki camileri aç</u></a>':''}`;
 else if(o.tur==='dua')ic=`<small>${m.acil?'Acil dua':'Dua isteği'}</small><b>${kac(m.t)}</b><span class="islem acik">${tepki(o,0,`Dua ettim (${o.say['0']||0})`)}</span>`;
 else if(o.tur==='tesekkur')ic=m.tip==='aferin'?`<span class="yildizli">${simge('yildiz')}</span><b>Aferin ${kac(m.kime)}!</b><span>${kac(m.t)}</span>`:`<small>Teşekkür</small><span>${kac(m.t)}</span>`;
 else if(o.tur==='soz')ic=`<small>Söz</small><span>${durum.hedef} vakte ulaşırsak <b>${kac(m.t)}</b>${durum.toplam>=durum.hedef?' (şimdi sıra sende)':''}</span>`;
 else if(o.tur==='odul')ic=`<small>Grup ödülü</small><b>${kac(m.t)}</b>`;
 else if(m.tip==='cikartma'){const c=CIKARTMA[m.c]||CIKARTMA[0];ic=`<span class="cikartma">${simge(c[0])}<b>${c[1]}</b></span>`}
 else if(m.tip==='anket'){const top=Object.values(o.say).reduce((a,b)=>a+b,0);ic=`<small>Anket · ${top} oy</small><b>${kac(m.t)}</b><span class="islem acik dik">${(m.s||[]).slice(0,6).map((x,i)=>tepki(o,i,`${kac(x)} · ${o.say[i]||0}`)).join('')}</span>`}
 else if(m.tip==='liste')ic=`<small>Ortak liste</small><b>${kac(m.t)}</b><span class="islem acik">${tepki(o,0,o.say['0']?`Bende (${o.say['0']})`:'Ben getiririm')}</span>`;
 else if(m.tip==='metin')ic=`<small>${kac(m.kaynak)}</small><span${m.ar?' class="ar"':''}>${kac(m.t)}</span>`;
 else ic=`${m.y?`<small class="alinti">${kac(m.y)}</small>`:''}<span>${baglanti(m.t)}</span>`;
 const duz=o.tur==='mesaj'&&!m.tip,sec=seciliMesaj===o.id;
 return `<div class="balon${ben?' benim':''}${o.tur==='mesaj'&&!m.tip?'':' kart'}" data-mid="${o.id}">${ben?'':`<b class="kim">${kac(o.rumuz)}</b>`}${ic}<small class="zaman">${m.d?'düzenlendi · ':''}${saatYaz(o.zaman)}${o.sabit?' · sabit':''}</small>${sec?`<span class="islem">${o.tur==='mesaj'&&(!m.tip||m.tip==='metin')?`<button type="button" data-fa="yanitla" data-id="${o.id}">Yanıtla</button>`:''}${ben&&duz?`<button type="button" data-fa="duzenle" data-id="${o.id}">Düzenle</button>`:''}${m.t?`<button type="button" data-fa="kopya" data-id="${o.id}">Kopyala</button>`:''}${sesli()?`<button type="button" data-fa="oku" data-id="${o.id}">Sesli oku</button>`:''}${durum.kurucu?`<button type="button" data-fa="sabitle" data-id="${o.id}">${o.sabit?'Sabiti kaldır':'Sabitle'}</button>`:''}${sil(o)}</span>`:''}</div>`}
// Üstteki ince şerit: hedef çubuğu ve en önemli tek satır
function seritSatiri(){const yeni=(o,s)=>Date.now()-new Date(o.zaman)<s*36e5,a=aile();
 const acil=turden('dua').filter(o=>o.m.acil&&yeni(o,48)).at(-1);if(acil)return `<span><b>Acil dua:</b> ${kac(acil.m.t)}</span>${tepki(acil,0,'Dua ettim')}`;
 const yk=yeniUye();if(yk)return `<span><b>${kac(yk)}</b> gruba katıldı.</span>${hosDugme(yk)}`;
 const c=durum.cagri;if(c&&!a.sessiz)return `<span><b>${kac(c.rumuz)}</b>: ${kac(c.vakit)} namazını kılıyorum, gel.</span>`;
 const b=turden('bulusma').filter(o=>yeni(o,12)).at(-1);if(b)return `<span>${kac(b.m.t)}</span>${tepki(b,0,'Geliyorum')}`;
 const bugun=gunStr(),g=turden('takvim').find(o=>o.m.g===bugun||o.m.her&&o.m.g.slice(5)===bugun.slice(5));if(g)return `<span><b>Bugün:</b> ${kac(g.m.t)}</span>`;
 const s=durum.ogeler.filter(o=>o.sabit&&o.m).at(-1);if(s)return `<span><b>Sabit:</b> ${kac(s.m.t)}</span>`;
 return `<span>Sıradaki vakit: <b>${siradakiVakit()}</b></span>`}
function sohbetCiz(){const k=document.getElementById('cliste');if(!k)return;
 const dipte=k.scrollHeight-k.scrollTop-k.clientHeight<120,ilk=!k.dataset.ilk,l=durum.ogeler.filter(o=>SOHBET_TUR.includes(o.tur)&&o.m).sort((x,y)=>x.id-y.id),
  acilmayan=durum.ogeler.filter(o=>SOHBET_TUR.includes(o.tur)&&!o.m).length;
 document.getElementById('cserit').innerHTML=`<a class="chedef" href="#aile">Haftalık hedef <b>${durum.toplam}/${durum.hedef}</b><span class="cubuk2"><b style="width:${Math.min(100,durum.toplam/durum.hedef*100)}%"></b></span></a><div class="cbir">${seritSatiri()}</div>`;
 document.getElementById('cuye').textContent=durum.uyeler.length+' üye'+(aile().sessiz?' · sessizde':'');
 const suz=aranan?l.filter(o=>[o.rumuz,o.m.t,o.m.kaynak,o.m.kime,...(o.m.s||[])].join(' ').toLocaleLowerCase('tr').includes(aranan)):l;
 k.innerHTML=(aile().anahtar?'<p class="kilit">Mesajlar şifrelidir, yalnız grubunuz okur.</p>':'<p class="kilit">Bu cihazda şifre anahtarı yok. Gruptan ayrılıp tam davet koduyla yeniden katıl.</p>')+(suz.map(balon).join('')||`<p class="kilit">${aranan?'Bulunamadı.':'İlk selamı sen ver.'}</p>`)+(acilmayan?`<p class="kilit">${acilmayan} eski mesaj bu anahtarla açılamıyor.</p>`:'');
 if(!aranan&&(dipte||ilk)){k.scrollTop=k.scrollHeight;k.dataset.ilk='1'}
 goruldu()}
// [+] menüsü
const SECENEK=[['cagri','Namaza çağır','namaz'],['hadis','Ayet veya hadis','kuran'],['dua','Dua iste','farz'],['tesekkur','Teşekkür et','ahlak'],['aferin','Aferin gönder','yildiz'],['soz','Söz ver','sure'],['odul','Ödül belirle','yildiz'],['bulusma','Buluşma','namaz'],['cami','Camide buluşalım','abdest'],['anket','Anket','neden'],['liste','Ortak liste','farz'],['cikartma','Çıkartma','yildiz'],['baglanti','Bağlantı','sure']];
const alan=(ad,yer,ek='')=>`<input name="${ad}" maxlength="300" placeholder="${yer}" aria-label="${yer}" autocomplete="off" ${ek}>`;
function panelIc(){
 if(panel==='menu')return `<div class="arti">${SECENEK.map(([k,a,i])=>`<button type="button" data-fa="sec" data-s="${k}">${simge(i)}<span>${a}</span></button>`).join('')}</div>`;
 const ad=SECENEK.find(x=>x[0]===panel)?.[1]||'';let ic='';
 if(panel==='cikartma')return `<b>${ad}</b><div class="arti">${CIKARTMA.map(([i,a],n)=>`<button type="button" data-fa="cikartma" data-n="${n}">${simge(i)}<span>${a}</span></button>`).join('')}</div>`;
 if(panel==='hadis')ic=`<select name="h" aria-label="Hadis seç"><option value="">Hadis seç…</option>${HADIS40.map(([b],i)=>`<option value="${i}">${kac(b)}</option>`).join('')}</select><p>veya Kur’an’dan ayet:</p><div class="satir">${alan('sn','Sure no (1-114)','inputmode="numeric"')}${alan('an','Ayet no','inputmode="numeric"')}</div>`;
 else if(panel==='dua')ic=alan('m','Ör. dedem ameliyatta, dua edin','required')+'<label class="sik"><input type="checkbox" name="acil"> Acil: iki gün en üstte dursun</label>';
 else if(panel==='tesekkur')ic=alan('m','Ör. beni namaza uyandırdığın için sağ ol','required');
 else if(panel==='aferin')ic=`<select name="kime" aria-label="Kime">${durum.uyeler.filter(u=>!u.ben).map(u=>`<option>${kac(u.rumuz)}</option>`).join('')||'<option>sana</option>'}</select>`+alan('m','Ör. bugün sureni çok güzel okudun','required');
 else if(panel==='soz')ic=alan('m','Ör. çayları ben demleyeceğim','required');
 else if(panel==='odul')ic=alan('m','Hedef tutunca ne yapalım?','required');
 else if(panel==='bulusma')ic=alan('m','Ör. akşam namazı, salonda','required');
 else if(panel==='cami')ic=alan('m','Ör. Cuma, mahalle camisinin kapısı','required');
 else if(panel==='anket')ic=alan('m','Soru','required')+alan('s1','1. seçenek','required')+alan('s2','2. seçenek','required')+alan('s3','3. seçenek (isteğe bağlı)')+alan('s4','4. seçenek (isteğe bağlı)');
 else if(panel==='liste')ic=alan('m','Her satıra bir şey: ekmek, hurma, su','required')+'<small>Virgülle ayır; her biri için “Ben getiririm” düğmesi çıkar.</small>';
 else if(panel==='baglanti')ic=alan('m','https://…','required type="url"')+alan('a','Kısa açıklama');
 return `<form id="artiform"><b>${ad}</b>${ic}<div class="satir"><button>Gönder</button><button type="button" data-fa="sec" data-s="menu">Geri</button></div><p id="artihata" role="alert"></p></form>`}
function panelCiz(){const p=document.getElementById('cpanel');if(!p)return;p.hidden=!panel;p.innerHTML=panel?panelIc():''}
function altBilgi(){const d=document.getElementById('cust');if(!d)return;d.hidden=!yanit&&!duzen;d.innerHTML=yanit||duzen?`<span>${duzen?'Düzenleniyor':'Yanıt: '+kac(yanit)}</span><button type="button" data-fa="vazgec">Vazgeç</button>`:''}
const kuranYukle=()=>window.KURAN?Promise.resolve():new Promise((ok,hata)=>{const s=document.createElement('script');s.src='data/kuran.js';s.onload=ok;s.onerror=()=>hata(new Error('Kur’an dosyası açılamadı.'));document.head.append(s)});
async function artiGonder(f){const x=Object.fromEntries(new FormData(f)),t=(x.m||'').trim();
 if(panel==='hadis'){if(x.sn){await kuranYukle();const s=KURAN[+x.sn-1],v=s?.[1][+x.an-1];if(!v)throw new Error('Bu sure veya ayet numarası yok.');if(v[0].length>1500)throw new Error('Bu ayet çok uzun; bağlantı olarak gönder.');await ekle('mesaj',{t:v[0],tip:'metin',ar:1,kaynak:`${s[0]} ${+x.an}. ayet`})}
   else if(x.h!==''){const [b,m,k]=HADIS40[+x.h];await ekle('mesaj',{t:m,tip:'metin',kaynak:`${b} · ${k}`})}else throw new Error('Bir hadis seç veya ayet numarası yaz.')}
 else{if(!t)throw new Error('Bir şey yaz.');
  if(panel==='anket'){const s=[x.s1,x.s2,x.s3,x.s4].map(v=>(v||'').trim()).filter(Boolean);if(s.length<2)throw new Error('En az iki seçenek yaz.');await ekle('mesaj',{t,tip:'anket',s})}
  else if(panel==='liste'){for(const v of t.split(/[,\n]/).map(v=>v.trim()).filter(Boolean).slice(0,8))await ekle('mesaj',{t:v,tip:'liste'})}
  else if(panel==='baglanti'){if(!/^https?:\/\//.test(t))throw new Error('Bağlantı https:// ile başlamalı.');await ekle('mesaj',{t:(x.a?.trim()?x.a.trim()+' ':'')+t})}
  else if(panel==='dua')await ekle('dua',{t,acil:x.acil?1:0});
  else if(panel==='aferin')await ekle('tesekkur',{t,tip:'aferin',kime:x.kime});
  else if(panel==='cami')await ekle('bulusma',{t,yer:'cami'});
  else await ekle(panel,{t})}
 panel=null;panelCiz();const k=document.getElementById('cliste');if(k)k.scrollTop=k.scrollHeight}
function ogren(){const sure=SURELER[haftaNo()%SURELER.length],gorev=GOREVLER[haftaNo()%GOREVLER.length],y=durum.yaptim,n=durum.sayac;
const soru=[...Array(5)].map((_,i)=>TEST[(haftaNo()*5+i)%TEST.length]);
 const cuz=[...Array(30)].map((_,i)=>{const c=durum.cuz.find(x=>x.no===i+1);return `<button type="button" class="cuz${c?.bitti?' bitti':c?' alindi':''}" data-fa="cuz" data-no="${i+1}" data-is="${!c?'al':c.benim&&!c.bitti?'bitti':''}" title="${c?kac(c.rumuz):'boş'}">${i+1}${c?.bitti?' ✓':''}</button>`}).join('');
 return `<div class="kutu"><b>Haftanın suresi: ${sure}</b><p>${n.sure||0} kişi öğrendi</p><button type="button" data-fa="say" data-tur="sure" ${y.includes('sure')?'disabled':''}>${y.includes('sure')?'✓ Öğrendim':'Öğrendim'}</button> <a href="#sure">Sureyi aç</a></div>`+
 `<div class="kutu"><b>Haftanın görevi</b><p>${gorev}<br><small>${n.gorev||0} kişi yaptı</small></p><button type="button" data-fa="say" data-tur="gorev" ${y.includes('gorev')?'disabled':''}>${y.includes('gorev')?'✓ Yaptım':'Yaptım'}</button></div>`+
 `<div class="kutu"><b>Aile bilgi yarışması</b><p>Grubun toplam puanı: ${n.quiz||0}</p>${y.includes('quiz')?'<small>Bu hafta katıldın. Yeni sorular pazartesi.</small>':`<form id="ailequiz">${soru.map(([s,c],i)=>{const k=(haftaNo()+i)%3,sira=[...c.slice(k),...c.slice(0,k)];return `<p><b>${s}</b><br>${sira.map(x=>`<label class="sik"><input type="radio" name="s${i}" value="${x===c[0]?1:0}" required> ${x}</label>`).join('')}</p>`}).join('')}<button>Cevapları gönder</button></form>`}</div>`+
 `<div class="kutu"><b>Ortak aile hatmi: ${durum.cuz.filter(c=>c.bitti).length}/30</b><p><small>Boş cüze dokun, al. Kendi cüzüne tekrar dokun, bitti olur.</small></p><div class="cuzler">${cuz}</div>${durum.cuz.filter(c=>c.benim&&!c.bitti).map(c=>`<button type="button" data-fa="cuz" data-no="${c.no}" data-is="birak">${c.no}. cüzü bırak</button>`).join('')}${durum.kurucu&&durum.cuz.length?'<button type="button" data-fa="cuz" data-no="1" data-is="sifirla">Yeni hatim başlat</button>':''}</div>`}
function gonul(){const n=durum.sayac,z=n.zikir||0;
 return `<div class="kutu"><b>İyilik kavanozu</b><p>Bu hafta ${n.iyilik||0} iyilik. Her biri bahçeye bir damla.</p><button type="button" data-fa="say" data-tur="iyilik">Bir iyilik yaptım</button></div>`+
 `<div class="kutu"><b>Aile zikri (salavat)</b><p>${z} / 1000</p><div class="cubuk2"><b style="width:${Math.min(100,z/10)}%"></b></div><button type="button" data-fa="say" data-tur="zikir" data-n="33">33 okudum</button> <button type="button" data-fa="say" data-tur="zikir" data-n="100">100 okudum</button></div>`+
 '<h3>Dua listesi</h3>'+turden('dua').slice(-15).reverse().map(o=>`<div class="kutu"><b>${kac(o.rumuz)}:</b> ${kac(o.m.t)}<div class="satir"><button type="button" data-fa="tepki" data-id="${o.id}" data-secim="0" aria-pressed="${o.secim===0}">Dua ettim (${o.say['0']||0})</button>${sil(o)}</div></div>`).join('')+yazFormu('dua','Ör. sınavım için dua edin','Dua iste')+
 '<h3>Teşekkür panosu</h3>'+turden('tesekkur').slice(-15).reverse().map(o=>`<div class="kutu"><b>${kac(o.rumuz)}:</b> ${kac(o.m.t)} ${sil(o)}</div>`).join('')+yazFormu('tesekkur','Ör. beni namaza uyandırdığın için sağ ol','Teşekkür et')}
function takvim(){const b=gunStr(),gunu=o=>o.m.her?(x=>x<b?(+b.slice(0,4)+1)+o.m.g.slice(4):x)(b.slice(0,4)+o.m.g.slice(4)):o.m.g,
  sira=l=>l.map(o=>({o,g:gunu(o)})).filter(x=>x.g>=b).sort((x,y)=>x.g<y.g?-1:1).map(({o,g})=>`<div class="kutu"><b>${tarih(g)}</b> · ${kac(o.m.t)}${o.m.her?' <small>(her yıl)</small>':''} <small>(${kac(o.rumuz)})</small> ${sil(o)}</div>`).join('');
 const gunAlan=`<input type="date" name="g" value="${b}" required aria-label="Tarih">`,her='<label class="sik"><input type="checkbox" name="her"> Her yıl hatırlat (doğum günü, yıl dönümü)</label>';
 return (ramazanda()?'<div class="kutu"><b>Ramazan modu</b><p>Sahura kaldırma sırasını nöbete, teravih planını buluşmaya yazın.</p><a class="kutu satir" href="#oruc">İftar ve sahur sayacı</a></div>':'')+
 '<h3>Takvim ve özel günler</h3>'+sira(turden('takvim'))+yazFormu('takvim','Ör. annemin doğum günü, iftar buluşması','Ekle',gunAlan+her)+
 '<h3>Sabah nöbeti</h3>'+sira(turden('nobet'))+yazFormu('nobet','O gün kim uyandıracak?','Nöbeti yaz',gunAlan)+
 '<h3>Cuma hazırlığı</h3>'+['Gusül veya abdest','Temiz kıyafet ve güzel koku','Kehf suresi','Bol salavat','Ailene dua'].map(x=>`<label class="sik"><input type="checkbox"> ${x}</label>`).join('')}
function gonul(){const n=durum.sayac,z=n.zikir||0;
 return `<div class="kutu"><b>İyilik kavanozu</b><p>Bu hafta ${n.iyilik||0} iyilik. Her biri bahçeye bir damla.</p><button type="button" data-fa="say" data-tur="iyilik">Bir iyilik yaptım</button></div>`+
 `<div class="kutu"><b>Grup zikri (salavat)</b><p>${z} / 1000</p><div class="cubuk2"><b style="width:${Math.min(100,z/10)}%"></b></div><button type="button" data-fa="say" data-tur="zikir" data-n="33">33 okudum</button> <button type="button" data-fa="say" data-tur="zikir" data-n="100">100 okudum</button></div>`}
function konu(){const[b,m,kay]=HADIS40[haftaNo()%HADIS40.length];return `<div class="kutu"><b>${kac(b)}</b><p>${kac(m)}</p><small>${kac(kay)}</small><ol>${SORULAR_.map(s=>`<li>${s}</li>`).join('')}</ol></div>`}
function davetKare(davet){if(!davet.includes('-'))return '';try{const q=qrcode(0,'M');q.addData(ADRES+'#davet-'+davet);q.make();return `<div class="karekod">${q.createSvgTag({cellSize:4,margin:16,scalable:true})}</div>`}catch{return ''}}
function ayarlar(){const a=aile(),ben=durum.uyeler.find(u=>u.ben)||{},davet=a.anahtar?a.kod+'-'+a.anahtar:a.kod,d=digerleri();
 return `<div class="kutu"><b>Davet et</b>${davetKare(davet)}<p><small>Yanındaki kişi kamerayla okutsun; uzaktakine bağlantıyı gönder. Dokununca gruba katılma ekranı açılır.</small></p><button type="button" data-fa="baglanti" data-b="${kac(ADRES+'#davet-'+davet)}">Davet bağlantısını kopyala</button><p><small>Uygulamayı (APK) kullanan, bağlantıyı “Davet koduyla katıl” kutusuna yapıştırsın:</small></p><p class="kurtarma kucuk">${kac(davet)}</p><a class="kutu satir" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent('5e5 grubumuza katıl: '+ADRES+'#davet-'+davet)}">Daveti WhatsApp’tan gönder</a><small>Bu kodu yalnız güvendiklerine gönder; koda sahip olan mesajları okuyabilir.</small></div>`+
 `<div class="kutu"><button type="button" data-fa="sessiz" aria-pressed="${!!a.sessiz}">${a.sessiz?'✓ Grup sessizde':'Grubu sessize al'}</button><small>Sessizde namaz çağrıları ana sayfada görünmez.</small></div>`+
 `<div class="kutu"><b>Gruplarım</b>${d.map((g,i)=>`<button type="button" data-fa="gec" data-n="${i}">${kac(g.ad||g.kod)} grubuna geç</button>`).join('')}${d.length<2?'<a class="kutu satir" href="#aile-4">Başka grup kur veya katıl (arkadaş grubu)</a>':''}</div>`+
 `<div class="kutu"><b>Simgem</b><div class="satir">${SIMGELER.map(s=>`<button type="button" data-fa="simge" data-s="${s}" aria-pressed="${ben.simge===s}" aria-label="${s}">${simge(s)}</button>`).join('')}</div></div>`+
 `<div class="kutu"><button type="button" data-fa="izle" aria-pressed="${!!ben.izliyor}">${ben.izliyor?'✓ Bu hafta yalnız izliyorum':'Bu hafta yalnız izliyorum'}</button><button type="button" data-fa="birvakit">Bu hafta bir vakitle başlıyorum (yalnız ben görürüm)</button><p id="birbilgi" role="status"></p></div>`+
 `<div class="kutu"><label>Haftalık hedef (vakit)<input id="ailehedef" type="number" min="5" max="700" value="${durum.hedef}" inputmode="numeric"></label><button type="button" data-fa="hedef">Hedefi kaydet</button></div>`+
 `<div class="kutu"><b>Üyeler</b>${durum.uyeler.map(u=>`<p>${simge(SIMGELER.includes(u.simge)?u.simge:'farz')} ${kac(u.rumuz)}${u.kurucu?' (kuran)':''}${u.izliyor?' · izliyor':''}${durum.kurucu&&!u.ben?` <button type="button" data-fa="cikar" data-no="${u.no}">Çıkar</button>`:''}</p>`).join('')}${durum.kurucu?'<button type="button" data-fa="yenile">Davet kodunu yenile</button><small>Birini çıkardıysan yenile ve yeni daveti herkese gönder; herkes yeni kodla yeniden katılır.</small>':''}</div>`+
 '<button type="button" data-fa="ayril">Gruptan ayrıl</button>'}
function anaGorunum(){const c=durum.cagri,a=aile(),pay=!!a.paylas,hafta=`Bu hafta birlikte ${durum.toplam} / ${durum.hedef} vakit kıldık. Seri ${durum.seri} gün.`;
 const yk=yeniUye();
 return (yk?`<div class="kutu"><b>${kac(yk)} gruba katıldı</b>${hosDugme(yk)}</div>`:'')+(c&&!a.sessiz?`<div class="kutu cagri"><b>${kac(c.rumuz)}: “${kac(c.vakit)} namazını kılıyorum, gel.”</b><br><small>${c.dk<1?'az önce':c.dk+' dakika önce'}</small></div>`:'')+
 `<div class="kutu"><b>${kac(durum.ad)}</b>${bahce(durum.hepsi+durum.iyilik)}<p>Bu hafta birlikte <b>${durum.toplam}</b> / ${durum.hedef} vakit · seri ${durum.seri} gün</p><div class="cubuk2"><b style="width:${Math.min(100,Math.round(durum.toplam/durum.hedef*100))}%"></b></div>${durum.toplam>=durum.hedef?'<p>Maşallah, hedefe ulaştınız!</p>':''}<p class="uyeler">${durum.uyeler.map(u=>`<span>${simge(SIMGELER.includes(u.simge)?u.simge:'farz')} ${kac(u.rumuz)}</span>`).join(' ')}</p></div>`+
 `<a class="kutu buyukbag" href="#aile-1">${simge('neden')} Sohbet</a><a class="kutu buyukbag" href="#aile-2">${simge('farz')} Birlikte</a>`+
 (pay?'':`<div class="kutu"><button type="button" data-fa="pay">Kıldıklarımı ortak hedefe ekle</button><small>Yalnız sayı gider.</small></div>`)+
 `<div class="satir"><button type="button" data-fa="cagri">Birlikte kılalım</button><a class="kutu" href="#takip">Namazlarımı işaretle</a></div><p id="cagribilgi" role="status"></p>`+
 (pay?'<p class="kucukbag"><button type="button" data-fa="pay" class="yildiz">✓ Kıldıklarım ekleniyor (kapat)</button></p>':'')+
 `<details><summary>Haftalık kartı paylaş</summary><div class="kutu"><p data-metin>${kac(hafta)}</p><small data-kaynak>${kac(durum.ad)}</small> <button type="button" class="yildiz" data-paylas="Haftamız">Resim olarak paylaş</button></div></details>`}
function doldur(){if(!aile())return;
 if(document.getElementById('cliste')){if(durum)sohbetCiz();else document.getElementById('cliste').innerHTML=`<p class="kilit">${kac(hata_||'Yükleniyor…')}</p>`;return}
 const k=document.getElementById('aileic');if(!k)return;
 if(!durum){k.innerHTML=`<div class="kutu">${kac(hata_||'Yükleniyor…')}</div>${hata_?'<button type="button" data-fa="birak">Bu grubu cihazdan kaldır</button>':''}`;return}
 const taslak=[...k.querySelectorAll('form[data-ekle] input[name="m"]')].map(i=>[i.closest('form').dataset.ekle,i.value]),acikD=[...k.querySelectorAll('details')].map(d=>d.open),y=scrollY;
 const s=+k.dataset.s;
 k.innerHTML=s===2?ogren()+gonul()+takvim()+'<details><summary>Haftalık sohbet konusu</summary>'+konu()+'</details><details><summary>Anılar</summary>'+(durum.anilar.map(x=>`<div class="kutu">${tarih(x.hafta)} haftası: <b>${x.toplam} vakit</b>, hedef tuttu</div>`).join('')||'<p>Hedefe ulaştığınız haftalar burada birikir.</p>')+'</details>':s===3?ayarlar():anaGorunum();
 k.querySelectorAll('details').forEach((d,i)=>d.open=!!acikD[i]);
 for(const[t,v] of taslak){const i=k.querySelector(`form[data-ekle="${t}"] input[name="m"]`);if(i&&v)i.value=v}
 scrollTo(0,y)}
const baslangic=()=>'<details><summary>Herkese göre başlangıç</summary><a class="kutu satir" href="#cocuk">Çocuklar: oyunla öğrensin</a><a class="kutu satir" href="#yol">Yeni başlayan: tek vakitle, küçük adımlarla</a><a class="kutu satir" href="#ayar">Büyükler: Ayarlar’dan yaşlı modu</a><small>Namaza henüz başlamayan da buradadır: sofrayı kursun, ödülü seçsin, iyilik eklesin. Zorlama; davet et, örnek ol.</small></details>';
const kurFormlari=()=>`<form id="ailekur" class="kutu"><b>Grup kur</b><label>Grubun adı<input name="ad" maxlength="40" required placeholder="Bizim ev"></label><label>Sana ne diyelim?<input name="rumuz" maxlength="20" required></label><button>Kur</button></form>`+
  `<form id="ailegir" class="kutu"><b>Davet koduyla katıl</b><label>Davet kodunun tamamı<input name="kod" maxlength="200" required autocomplete="off"></label><label>Sana ne diyelim?<input name="rumuz" maxlength="20" required></label><button>Katıl</button></form><p id="ailehata" role="alert"></p>`;
SAYFA.aile=function(n){const a=aile(),bas=baslik('farz','Ailece Namaz');
 if(!acik()||!SIFRE.var_)return bas+'<div class="kutu">Grup için sunucu bağlantısı ve güncel bir tarayıcı gerekiyor.</div>'+konu()+baslangic();
 if(!a||n===4)return bas+(a?'<a href="#aile-3"><u>Geri</u></a>':'<p>Ailecek veya arkadaşlarla ortak bir hedefe doğru ilerleyin. Kimin kılıp kılmadığı görünmez ve kaydedilmez.</p>')+kurFormlari()+(a?'':konu()+baslangic());
 son='';serit=true;setTimeout(()=>yukle(true));
 if(n===1){panel=null;seciliMesaj=null;aranan='';return `<div id="aileic" class="csohbet" role="region" aria-label="Grup sohbeti"><header><a href="#aile" aria-label="Geri">‹</a><div><b>${kac(a.ad||'Ailem')}</b><small id="cuye"></small></div><button type="button" data-fa="ara" aria-label="Sohbette ara"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M10.5 4.2c3.7-.2 6.4 2.7 6.3 6.3-.1 3.5-2.900 6.3-6.400 6.200-3.500-.1-6.300-2.900-6.200-6.400.1-3.300 2.900-5.900 6.300-6.100M15.300 15.200l4.900 5"/></svg></button><a href="#aile-3" aria-label="Grup ayarları">⋮</a></header><div id="cara" hidden><input id="carakutu" placeholder="Sohbette ara" aria-label="Sohbette ara" autocomplete="off"></div><div id="cserit"></div><div id="cliste"><p class="kilit">Yükleniyor…</p></div><div id="cpanel" hidden></div><div id="cust" hidden></div>${oku('ipucu_sohbet','')?'':`<p id="cipucu" class="ipucu">Soldaki <b>+</b> ile dua iste, anket aç, ayet gönder. Bir mesaja dokunursan yanıtlayabilir ve kopyalayabilirsin. <button type="button" data-fa="ipucu">Anladım</button></p>`}<form id="cyaz"><button type="button" data-fa="arti" aria-label="Paylaş">+</button><input name="m" maxlength="300" placeholder="Mesaj yaz" aria-label="Mesaj yaz" autocomplete="off"><button aria-label="Gönder">➤</button></form></div>`}
 const ust=n===2?'<h1>Birlikte</h1>':n===3?'<h1>Grup ayarları</h1>':'';
 return (n===2||n===3?`<a href="#aile"><u>‹ Gruba dön</u></a>${ust}`:bas+'<p class="kucukbag"><a href="#aile-3"><u>⋮ Davet, üyeler, ayarlar</u></a></p>')+`<div id="aileic" data-s="${n||0}"><div class="kutu">Yükleniyor…</div></div>`+(n?'':baslangic())};
// Kur, katıl, grup değiştir
function kaydet(o){const e=aile();if(e&&e.kod!==o.kod)jYaz('gruplar',[e,...digerleri().filter(g=>g.kod!==o.kod)].slice(0,2));jYaz('aile',{paylas:false,...o});jYaz('aileozet',null);durum=null;son='';if(location.hash==='#aile')ciz();else location.hash='aile'}
function birak(){const d=digerleri(),y=d.shift();if(y){jYaz('aile',y);jYaz('gruplar',d)}else localStorage.removeItem('aile');localStorage.removeItem('aileozet');durum=null;son='';if(location.hash==='#aile')ciz();else location.hash='aile'}
addEventListener('submit',async e=>{const f=e.target;
 if(f.id==='ailekur'||f.id==='ailegir'){e.preventDefault();const x=Object.fromEntries(new FormData(f)),d=f.querySelector('button'),hata=document.getElementById('ailehata');d.disabled=true;
  try{if(f.id==='ailekur')kaydet({kod:await cagir('aile_kur',{p_kid:kimlik(),p_rumuz:x.rumuz,p_ad:x.ad}),ad:x.ad,anahtar:SIFRE.hex(SIFRE.rastgele(16)),rumuz:x.rumuz});
   else{const m=x.kod.match(/([0-9A-Fa-f]{8})(?:\s*-\s*([0-9a-fA-F]{32}))?/);if(!m)throw new Error('Davet kodu tanınmadı.');if(!m[2])throw new Error('Kodun tamamını yapıştır (KOD-ANAHTAR).');
    const kod=m[1].toUpperCase();await cagir('aile_katil',{p_kid:kimlik(),p_rumuz:x.rumuz,p_kod:kod});kaydet({kod,anahtar:m[2].toLowerCase(),rumuz:x.rumuz})}}
  catch(err){d.disabled=false;hata.textContent=err.message}return}
 if(f.id==='ailequiz'){e.preventDefault();const n=[...new FormData(f).values()].reduce((s,v)=>s+ +v,0);try{await cag('aile_say',{p_tur:'quiz',p_n:n});await yukle(true)}catch{}return}
 if(f.id==='cyaz'){e.preventDefault();const i=f.elements.m,t=i.value.trim();if(!t||f.dataset.bekle)return;f.dataset.bekle='1';i.value='';
  try{if(duzen){const o=durum.ogeler.find(o=>o.id===duzen);await cag('aile_duzenle',{p_id:duzen,p_veri:await sifrele({...o.m,t,d:1})});duzen=null;await yukle(true)}
   else{const m={t};if(yanit)m.y=yanit;yanit=null;await ekle('mesaj',m)}altBilgi();const k=document.getElementById('cliste');if(k)k.scrollTop=k.scrollHeight}
  catch(err){i.value=t;const d=document.getElementById('cust');if(d){d.hidden=false;d.textContent=err.message}}delete f.dataset.bekle;i.focus();return}
 if(f.id==='artiform'){e.preventDefault();const d=f.querySelector('button');d.disabled=true;try{await artiGonder(f)}catch(err){d.disabled=false;const h=document.getElementById('artihata');if(h)h.textContent=err.message}return}
 const tur=f.dataset?.ekle;if(tur){e.preventDefault();const x=Object.fromEntries(new FormData(f)),m={t:x.m.trim()};if(!m.t)return;if(x.g)m.g=x.g;if(x.her)m.her=1;
  const d=f.querySelector('button');d.disabled=true;try{f.reset();document.activeElement?.blur();await ekle(tur,m)}catch(err){d.disabled=false;d.textContent=err.message}}});
// Yukarı kaydırırken şerit gizlenir
let sonY=0;app.addEventListener('scroll',e=>{const k=e.target;if(k.id!=='cliste')return;const y=k.scrollTop,dip=k.scrollHeight-y-k.clientHeight<60;if(Math.abs(y-sonY)<12&&!dip)return;document.getElementById('cserit').classList.toggle('gizli',y<sonY&&!dip);sonY=y},true);
function seslioku(t){if(window.BESAndroid?.oku)return window.BESAndroid.oku(t);speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang=/[\u0600-\u06FF]/.test(t)?'ar':'tr-TR';speechSynthesis.speak(u)}
app.addEventListener('input',e=>{if(e.target.id==='carakutu'&&durum){aranan=e.target.value.trim().toLocaleLowerCase('tr');sohbetCiz()}});
app.addEventListener('click',async e=>{const d=e.target.closest('button');
 if(!d){const b=e.target.closest('.balon');if(b&&!e.target.closest('a')){seciliMesaj=seciliMesaj===+b.dataset.mid?null:+b.dataset.mid;sohbetCiz()}return}
 const x=d.dataset;
 if('sayma'in x){yaz('sayma',oku('sayma','')==='1'?'':'1');ayar();return}
 const is=x.fa;if(!is||!aile())return;
 const onayla=()=>{if(d.dataset.onay)return true;d.dataset.onay='1';d.textContent='Emin misin? Tekrar bas';return false};
 try{
  if(is==='ara'){const c=document.getElementById('cara');c.hidden=!c.hidden;aranan='';c.querySelector('input').value='';if(!c.hidden)c.querySelector('input').focus();sohbetCiz();return}
  if(is==='ipucu'){yaz('ipucu_sohbet','1');d.parentElement.remove();return}
  if(is==='hosgeldin'){taniUye(x.ad);d.disabled=true;await ekle('mesaj',{t:`Hoş geldin ${x.ad}! Aramıza katılman güzel oldu.`});return}
  if(is==='kopya'){const t=durum.ogeler.find(o=>o.id===+x.id)?.m.t||'';try{await navigator.clipboard.writeText(t)}catch{const y=document.createElement('textarea');y.value=t;document.body.append(y);y.select();document.execCommand('copy');y.remove()}d.textContent='Kopyalandı';return}
  if(is==='baglanti'){try{await navigator.clipboard.writeText(x.b);d.textContent='Kopyalandı'}catch{d.textContent=x.b}return}
  if(is==='arti'){panel=panel?null:'menu';panelCiz()}
  else if(is==='sec'){if(x.s==='cagri'){await cag('aile_ayarla',{p_hedef:null,p_vakit:vakitAdi()});panel=null;panelCiz();await ekle('mesaj',{t:vakitAdi()+' namazını kılıyorum, gel.'})}else{panel=x.s;panelCiz()}}
  else if(is==='cikartma'){panel=null;panelCiz();await ekle('mesaj',{t:CIKARTMA[+x.n][1],tip:'cikartma',c:+x.n})}
  else if(is==='pay'){ayarla({paylas:!aile().paylas});await yukle(true)}
  else if(is==='sessiz'){ayarla({sessiz:!aile().sessiz});await yukle(true)}
  else if(is==='gec'){const l=digerleri(),y=l.splice(+x.n,1)[0];if(y){jYaz('gruplar',l);kaydet(y)}}
  else if(is==='cagri'){await cag('aile_ayarla',{p_hedef:null,p_vakit:vakitAdi()});await yukle(true);const b=document.getElementById('cagribilgi');if(b)b.textContent='Gruba yazıldı.'}
  else if(is==='hedef'){const n=+document.getElementById('ailehedef').value;if(n>=5&&n<=700){await cag('aile_ayarla',{p_hedef:n,p_vakit:null});await yukle(true)}}
  else if(is==='yanitla'){const o=durum.ogeler.find(o=>o.id===+x.id);yanit=(o.rumuz+': '+o.m.t).slice(0,80);duzen=null;seciliMesaj=null;altBilgi();sohbetCiz();document.querySelector('#cyaz input')?.focus()}
  else if(is==='duzenle'){const o=durum.ogeler.find(o=>o.id===+x.id);duzen=o.id;yanit=null;seciliMesaj=null;altBilgi();sohbetCiz();const i=document.querySelector('#cyaz input');i.value=o.m.t;i.focus()}
  else if(is==='oku'){const o=durum.ogeler.find(o=>o.id===+x.id);seslioku((o.m.s?[o.m.t,...o.m.s].join('. '):o.m.t))}
  else if(is==='vazgec'){if(duzen){const i=document.querySelector('#cyaz input');if(i)i.value=''}yanit=duzen=null;altBilgi()}
  else if(is==='sil'){if(!onayla())return;await cag('aile_oge_islem',{p_id:+x.id,p_islem:'sil',p_secim:0});await yukle(true)}
  else if(is==='sabitle'){await cag('aile_oge_islem',{p_id:+x.id,p_islem:'sabitle',p_secim:0});seciliMesaj=null;await yukle(true)}
  else if(is==='tepki'){await cag('aile_oge_islem',{p_id:+x.id,p_islem:'tepki',p_secim:+x.secim});await yukle(true)}
  else if(is==='say'){await cag('aile_say',{p_tur:x.tur,p_n:+(x.n||1)});await yukle(true)}
  else if(is==='cuz'){if(!x.is)return;if(x.is==='sifirla'&&!onayla())return;await cag('aile_cuz_islem',{p_no:+x.no,p_islem:x.is});await yukle(true)}
  else if(is==='simge'){await cag('aile_profil',{p_simge:x.s,p_izliyor:null});await yukle(true)}
  else if(is==='izle'){const y=d.getAttribute('aria-pressed')!=='true';await cag('aile_profil',{p_simge:null,p_izliyor:y});ayarla({izle:y});await yukle(true)}
  else if(is==='birvakit'){yaz('serihedef','1');document.getElementById('birbilgi').textContent='Güzel. Seri hedefin 1 vakit oldu; Gelişimim sayfasında görürsün.'}
  else if(is==='cikar'){if(!onayla())return;await cag('aile_cikar',{p_no:+x.no});await yukle(true)}
  else if(is==='yenile'){if(!onayla())return;const kod=await cag('aile_kod_yenile'),a=aile(),g=jOku('ailegonderilen',{});g[kod]=g[a.kod]||{};jYaz('ailegonderilen',g);ayarla({kod,anahtar:SIFRE.hex(SIFRE.rastgele(16))});await yukle(true)}
  else if(is==='ayril'){if(!onayla())return;await cag('aile_ayril');birak()}
  else if(is==='birak')birak();
 }catch(err){if(document.getElementById('cust')){const c=document.getElementById('cust');c.hidden=false;c.textContent=err.message}else d.textContent=err.message}});
function ayar(){if(sayfaAdi()!=='ayar'||!oku('tanisma',''))return;document.getElementById('saymakutu')?.remove();
 const s=oku('sayma','')==='1',k=document.createElement('div');k.id='saymakutu';k.className='kutu';
 k.innerHTML=`<b>Kullanım sayımı</b><p><small>Uygulamanın sahibiysen kendi süren sayılara karışmasın diye bunu aç. Her cihazda ayrı açılır.</small></p><button type="button" data-sayma aria-pressed="${s}">${s?'✓ Kullanımım sayılmıyor':'Kullanımımı sayma'}</button>`;
 app.append(k)}
window.aileYukle=()=>yukle();
addEventListener('hashchange',()=>setTimeout(ayar));addEventListener('load',()=>{setTimeout(ayar,100);setTimeout(()=>aile()&&yukle(),2500)});
setInterval(()=>{if(document.hidden||!aile())return;sayfaAdi()==='aile'?yukle():katki()},8000);
setInterval(()=>{if(!document.hidden&&aile()&&sayfaAdi()!=='aile')yukle()},60000);
})();
