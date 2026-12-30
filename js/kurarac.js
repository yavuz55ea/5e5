// Kur’an araçları: yer imleri, cüze geçiş, zemin, tam ekran, ezber, tekrar takvimi, namaz sureleri yolu
YEDEK.push('imler','hatalar','hifz','kurzemin','sessure');
const YERIMLERI=['Okuma','Hatim','Ezber'];
const TEKRARGUN=[1,3,7,14,30,60];
const NAMAZSURE=[1,105,106,107,108,109,110,111,112,113,114];
const NAMAZSUREADI={1:'Fâtiha',105:'Fîl',106:'Kureyş',107:'Mâûn',108:'Kevser',109:'Kâfirûn',110:'Nasr',111:'Tebbet',112:'İhlâs',113:'Felak',114:'Nâs'};
const kurSureAdi=s=>window.KURAN?.[s-1]?.[0]||NAMAZSUREADI[s]||s+'. sure';
const hifzGun=n=>gunStr(-n);
let ezberde='';
// Durak işaretleri ayrı kelime sayılmaz
const ezberKelimeler=m=>m.split(/\s+/).reduce((l,k)=>{if(l.length&&!/[\u0621-\u064A\u0671-\u06D3]/.test(k))l[l.length-1]+=' '+k;else l.push(k);return l},[]);

function ezberUygula(){const m=/^#kuran-(\d+)$/.exec(location.hash),k=app.querySelector('.mushaf');if(!m||!k||ezberde!==m[1]||k.classList.contains('ezber'))return;
 k.classList.add('ezber');const h=jOku('hatalar',{});
 k.querySelectorAll('[data-ayet]').forEach(sp=>{const a=+sp.dataset.ayet,v=KURAN[m[1]-1][1][a-1][0],hl=h[m[1]+':'+a]||[],no=sp.querySelector('.ayetno');
  sp.innerHTML=ezberKelimeler(v).map((w,i)=>`<i data-k="${i}"${hl.includes(i)?' class="hatali"':''}>${w}</i>`).join(' ')+' ';sp.append(no)});
 k.insertAdjacentHTML('beforebegin','<div class="kutu ezberbilgi"><b>Ezber modu</b><p>Kelimeler gizli. Ayete dokundukça sıradaki kelime açılır. Açık kelimeye dokunursan “takıldım” diye işaretlenir.</p><div class="satir"><button data-ezber="ac">Hepsini aç</button><button data-ezber="kapat">Hepsini gizle</button><button data-ezber="cik">Ezber modundan çık</button></div></div>')}

function hifzEkle(s){const h=jOku('hifz',{});h[s]||={k:0,g:hifzGun(1)};jYaz('hifz',h)}

SAYFA.hifz=function(){const h=jOku('hifz',{}),bugun=gunStr(),l=Object.entries(h).sort((a,b)=>a[1].g<b[1].g?-1:1),hata=Object.entries(jOku('hatalar',{})).filter(([,v])=>v.length);
 const gelen=l.filter(([,v])=>v.g<=bugun),n=NAMAZSURE.filter(s=>h[s]).length;
 return baslik('kuran','Ezberim')+`<h2>Bugün tekrar</h2>`+(gelen.map(([s])=>`<div class="kutu"><b><a href="#kuran-${s}">${kurSureAdi(+s)}</a></b><div class="satir"><button data-hifz="iyi:${s}">Tekrar ettim</button><button data-hifz="zor:${s}">Zorlandım</button></div></div>`).join('')||'<p>Bugün tekrar bekleyen sure yok.</p>')+
 `<h2>Namaz sureleri yolu: ${n}/${NAMAZSURE.length}</h2><div class="cubuk2"><b style="width:${n/NAMAZSURE.length*100}%"></b></div>`+
 NAMAZSURE.map(s=>`<div class="kutu yolsatir"><a href="#kuran-${s}">${NAMAZSUREADI[s]}</a><button data-hifz="${h[s]?'sil':'ekle'}:${s}" aria-pressed="${!!h[s]}">${h[s]?'✓ Ezberledim':'Ezberledim'}</button></div>`).join('')+
 (l.length?'<h2>Tekrar takvimi</h2>'+l.map(([s,v])=>`<div class="kutu yolsatir"><span>${kurSureAdi(+s)}<br><small>sonraki: ${v.g<=bugun?'bugün':v.g.split('-').reverse().join('.')}</small></span><button data-hifz="sil:${s}">Çıkar</button></div>`).join(''):'')+
 (hata.length?'<h2>Takıldığım ayetler</h2>'+hata.map(([k,v])=>{const[s,a]=k.split(':');return `<button class="kutu satir" data-ayetyer="${k}" data-ezberle="${s}">${kurSureAdi(+s)} ${a}. ayet · ${v.length} kelime</button>`}).join(''):'')+
 '<small>Aralıklar giderek uzar: 1, 3, 7, 14, 30, 60 gün. Zorlanırsan başa döner.</small>'};

// Sure listesi ve okuma sayfasına eklenenler
function kurAracCiz(){const s=sayfaAdi();document.body.classList.toggle('kurtam',s==='kuran'&&document.body.classList.contains('kurtam'));
 if(s!=='kuran'){ezberde='';return}
 const m=/^#kuran-(\d+)$/.exec(location.hash);
 if(!m){const y=app.querySelector('.surelist');if(!y||document.getElementById('kurkisa'))return;const im=jOku('imler',{});
  app.querySelector('#sara').insertAdjacentHTML('beforebegin',`<div id="kurkisa">${YERIMLERI.filter(a=>im[a]).map(a=>{const[su,ay]=im[a].split(':');return `<button class="kutu satir" data-ayetyer="${im[a]}">${a}: ${kurSureAdi(+su)} ${ay}. ayet →</button>`}).join('')}<div class="satir"><select id="cuzsec" aria-label="Cüze git"><option value="">Cüze git…</option>${CUZ.map((c,i)=>`<option value="${i}">${i+1}. cüz</option>`).join('')}</select><a class="kutu" href="#hifz">Ezberim</a></div></div>`);return}
 const aa=document.getElementById('kp-aa'),diger=document.getElementById('kp-diger');if(!aa||aa.dataset.ek)return;aa.dataset.ek='1';
 const z=oku('kurzemin','');
 aa.insertAdjacentHTML('beforeend',`<div class="satir"><small>Zemin:</small>${[['','Tema'],['krem','Krem'],['gece','Gece'],['siyah','Siyah']].map(([v,a])=>`<button class="yildiz" data-zemin="${v}" aria-pressed="${z===v}">${a}</button>`).join('')}</div><button data-tamekran>Tam ekran oku</button>`);
 diger.insertAdjacentHTML('afterbegin',`<div class="satir"><button data-ezber="ac-mod">Ezber modu</button><button data-hifz="ekle:${m[1]}">Tekrar takvimine ekle</button><a class="kutu" href="#hifz">Ezberim</a></div><p id="hbilgi2" role="status"></p>`);
 document.getElementById('kp-ses').insertAdjacentHTML('beforeend',`<button data-sessure aria-pressed="${oku('sessure','')==='1'}">Dinle ve tekrar et (ayetten sonra süre bırak)</button>`);
 app.querySelector('.mushaf').dataset.zemin=z;
 ezberUygula()}
{const eski=yeniCiz;yeniCiz=function(){eski();kurAracCiz()}}

app.addEventListener('click',e=>{const kel=e.target.closest('.mushaf.ezber [data-ayet]');
 if(kel&&!e.target.closest('.ayetno')){e.stopImmediatePropagation();const k=e.target.closest('[data-k]'),s=location.hash.split('-')[1],id=s+':'+kel.dataset.ayet;
  if(k?.classList.contains('acik')){const h=jOku('hatalar',{}),i=+k.dataset.k,l=new Set(h[id]||[]);l.has(i)?l.delete(i):l.add(i);h[id]=[...l];jYaz('hatalar',h);k.classList.toggle('hatali',l.has(i))}
  else kel.querySelector('[data-k]:not(.acik)')?.classList.add('acik');return}
 const b=e.target.closest('button');if(!b)return;const x=b.dataset;
 if(x.ezberle){ezberde=x.ezberle}
 if(x.zemin!==undefined){yaz('kurzemin',x.zemin);const k=app.querySelector('.mushaf');if(k)k.dataset.zemin=x.zemin;app.querySelectorAll('[data-zemin]').forEach(d=>{if(d.tagName==='BUTTON')d.setAttribute('aria-pressed',d.dataset.zemin===x.zemin)})}
 if('tamekran'in x){document.body.classList.toggle('kurtam');document.querySelectorAll('.kpanel').forEach(p=>p.hidden=true)}
 if(x.ezber==='ac-mod'){ezberde=location.hash.split('-')[1];document.getElementById('kp-diger').hidden=true;ezberUygula()}
 else if(x.ezber==='cik'){ezberde='';tazele()}
 else if(x.ezber){app.querySelectorAll('.mushaf [data-k]').forEach(k=>k.classList.toggle('acik',x.ezber==='ac'))}
 if('sessure'in x){const v=oku('sessure','')==='1'?'':'1';yaz('sessure',v);b.setAttribute('aria-pressed',v==='1')}
 if(x.im){const[ad,su,ay]=x.im.split(':'),im=jOku('imler',{});im[ad]=su+':'+ay;jYaz('imler',im);b.textContent='✓ '+ad}
 if(x.hifz){const[is,s]=x.hifz.split(':'),h=jOku('hifz',{});
  if(is==='ekle'){hifzEkle(s);const d=document.getElementById('hbilgi2');if(d)d.textContent='Eklendi. Yarın ilk tekrar.'}
  if(is==='sil'){delete h[s];jYaz('hifz',h)}
  if(is==='iyi'){const k=Math.min(TEKRARGUN.length-1,h[s].k+1);h[s]={k,g:hifzGun(TEKRARGUN[k])};jYaz('hifz',h)}
  if(is==='zor'){h[s]={k:0,g:hifzGun(1)};jYaz('hifz',h)}
  if(sayfaAdi()==='hifz')tazele()}},true);
app.addEventListener('change',e=>{if(e.target.id!=='cuzsec'||e.target.value==='')return;const[s,a]=CUZ[+e.target.value];hedefAyet=a;location.hash='kuran-'+s});
addEventListener('hashchange',()=>{document.body.classList.remove('kurtam');if(!location.hash.startsWith('#kuran'))ezberde=''});
Object.assign(DEVAMAD,{hifz:'Ezberim'});
