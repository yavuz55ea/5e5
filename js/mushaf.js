// Kur’an sayfaları: sade sure listesi ve ayetlerin peş peşe aktığı okuma sayfası
const arRakam=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);

SAYFA.kuran=function(n){
 if(!window.KURAN){const s=document.createElement('script');s.src='data/kuran.js';s.onload=ciz;s.onerror=()=>{app.innerHTML=baslik('kuran','Kur’an')+'<p>Kur’an dosyası açılamadı. data klasörünün index.html ile yan yana olduğunu kontrol et.</p>'};document.head.append(s);return baslik('kuran','Kur’an')+'<p>Yükleniyor…</p>'}
 const s=KURAN[n-1];
 if(!s){const son=oku('sure');
  return baslik('kuran','Kur’an')+(!oku('ayetyer','')&&KURAN[son-1]?`<a class="kutu satir hatir" href="#kuran-${son}">Kaldığın yer: ${KURAN[son-1][0]} →</a>`:'')+
  '<input id="sara" type="search" placeholder="Sure ara" aria-label="Sure ara"><div class="surelist">'+
  KURAN.map((x,i)=>`<a class="suread" href="#kuran-${i+1}"><span>${i+1}. ${x[0]}</span><small>${x[1].length} ayet</small></a>`).join('')+
  '</div><p class="kuralt"><a href="#hatim">Hatim takibi</a> · <a href="#elifba">Elifba</a></p>'}
 yaz('sure',n);
 const panel=(ad,ic)=>`<div class="kutu kpanel" id="kp-${ad}" hidden>${ic}</div>`;
 return baslik('kuran',s[0])+
 `<div class="kurbar"><a href="#kuran">‹ Sureler</a><span><button class="durdur" data-sesdur>Durdur</button><button data-kpanel="ses" aria-expanded="false">▶ Dinle</button><button data-kpanel="aa" aria-expanded="false" aria-label="Yazı boyutu">Aa</button><button data-kpanel="diger" aria-expanded="false" aria-label="Daha fazla">⋯</button></span></div>`+
 panel('ses',`<select id="okuyucu" aria-label="Okuyucu">${OKUYUCU.map(([k,a])=>`<option value="${k}"${oku('sesokuyucu','')===k?' selected':''}>${a}</option>`).join('')}</select> <select id="tekrar" aria-label="Tekrar sayısı">${[1,3,5,10].map(v=>`<option value="${v}"${(+oku('sestekrar','1'))===v?' selected':''}>Her ayet ${v} kez</option>`).join('')}</select><div class="satir"><button data-dinle="${n}:1">▶ Baştan dinle</button><button data-sesdevam aria-pressed="${oku('sesdevam','1')==='1'}">Sıradakine geç</button><button data-sesdur>Durdur</button></div><p id="sesdurum" aria-live="polite"></p><small>Dinlemek için internet gerekir.</small>`)+
 panel('aa',arSec())+
 panel('diger',`<p>${OZET[n-1]}</p><p>${diyanetBag(n,1,'Bu surenin anlamını Diyanet’te oku →')}</p>${hedefKart()}<p><a href="#hatim"><u>Hatim takibi</u></a></p>`)+
 (+n!==1&&+n!==9?BESMELE:'')+
 '<div class="ar mushaf" dir="rtl" lang="ar">'+s[1].map((v,i)=>`<span data-ayet="${i+1}"${SECDE.includes(n+':'+(i+1))?' class="secdeli"':''}>${v[0]} <button class="ayetno" aria-label="${i+1}. ayet seçenekleri">${arRakam(i+1)}</button></span> `).join('')+'</div>'+
 '<small>Bir ayete dokun: dinle, anlamı, favori, paylaş.<br>Arapça metin: Tanzil metni (tanzil.net). Türkçe meal bu uygulamada yer almıyor.</small><div id="ayetbar"></div>'};

function ayetBar(n,a){const s=KURAN[n-1],d=document.getElementById('ayetbar'),id=n+':'+a;if(!d||!s[1][a-1])return;
 app.querySelectorAll('.secili').forEach(x=>x.classList.remove('secili'));
 app.querySelector(`[data-ayet="${a}"]`)?.classList.add('secili');
 d.innerHTML=`<div class="kutu abar"><div class="abas"><b data-kaynak>${s[0]} ${a}. ayet</b><button data-abarkapat aria-label="Kapat">✕</button></div><span data-metin hidden>${s[1][a-1][0]}</span>${SECDE.includes(id)?'<p class="secde"><b>Secde ayeti.</b> Okuyan veya duyan için Hanefî mezhebinde tilavet secdesi vaciptir: abdestli olarak kıbleye dön, “Allâhu ekber” deyip bir secde yap, kalk.</p>':''}<div class="satir"><button data-dinle="${id}">▶ Dinle</button>${diyanetBag(n,a,'Anlamı →')}${yildiz('ayet:'+id)}${paylasDugme('Ayet')}</div><div class="satir"><small>Yer imi:</small>${YERIMLERI.map(ad=>`<button class="yildiz" data-im="${ad}:${id}">${ad}</button>`).join('')}</div></div>`}

app.addEventListener('click',e=>{const m=/^#kuran-(\d+)$/.exec(location.hash);if(!m)return;
 const p=e.target.closest('[data-kpanel]');
 if(p){const d=document.getElementById('kp-'+p.dataset.kpanel),ac=d.hidden;
  app.querySelectorAll('.kpanel').forEach(x=>x.hidden=true);app.querySelectorAll('[data-kpanel]').forEach(x=>x.setAttribute('aria-expanded','false'));
  if(ac){d.hidden=false;p.setAttribute('aria-expanded','true');d.scrollIntoView({block:'nearest'})}return}
 if(e.target.closest('[data-abarkapat]')){document.getElementById('ayetbar').innerHTML='';app.querySelectorAll('.secili').forEach(x=>x.classList.remove('secili'));return}
 const v=e.target.closest('[data-ayet]');if(v)ayetBar(+m[1],+v.dataset.ayet)});
