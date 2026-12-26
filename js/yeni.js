// Namaz takibi, 7 gün, arama, test, zikirmatik, kaza sayacı, dini günler
const jOku=(k,v)=>{try{return JSON.parse(oku(k,''))??v}catch{return v}}, jYaz=(k,v)=>yaz(k,JSON.stringify(v));
const gunStr=(kaydir=0)=>new Date(Date.now()+108e5-kaydir*864e5).toISOString().slice(0,10); // Türkiye günü
const trTarih=s=>new Date(s+'T12:00:00Z').toLocaleDateString('tr',{day:'numeric',month:'long',year:'numeric',weekday:'long',timeZone:'UTC'});
const VAKITLER=['Sabah','Öğle','İkindi','Akşam','Yatsı'];
const tazele=()=>{const y=scrollY;ciz();scrollTo(0,y)};

// Kaynak: Diyanet takvimine dayandığını belirten yayınlar; hilale göre kayabilir.
const GUNLER=[['2027-01-04','Miraç Kandili'],['2027-01-22','Berat Kandili'],['2027-02-08','Ramazan başlangıcı'],['2027-03-05','Kadir Gecesi'],['2027-03-09','Ramazan Bayramı'],['2027-05-15','Arefe'],['2027-05-16','Kurban Bayramı'],['2027-06-06','Hicrî yılbaşı'],['2027-06-15','Aşure Günü'],['2027-08-13','Mevlid Kandili'],['2027-11-29','Üç ayların başlangıcı'],['2027-12-02','Regaib Kandili'],['2027-12-24','Miraç Kandili']];
function hatirlatma(){const b=gunStr(),y=gunStr(-1),m=[];
 if(new Date(b+'T12:00Z').getUTCDay()===5)m.push('Bugün cuma. Hayırlı cumalar! Erkekler için cuma namazı farzdır.');
 for(const [t,a] of GUNLER){if(t===b)m.push('Bugün '+a+'.');if(t===y)m.push('Yarın '+a+'.')}
 return m.map(x=>`<a class="kutu hatir" href="#gunler">${x}</a>`).join('')}

const GUNLUK=[['Allah’ı tanı','İhlâs suresini oku ve anlamını düşün.','sure'],['Abdest','Abdestin 4 farzını öğren, resimli anlatımla bir kez abdest al.','abdest'],['Fâtiha','Fâtiha suresini dinleyebildiğin birinden kontrol ettirerek ezberlemeye başla.','sure'],['İlk namazın','Resimli anlatımla iki rekât namaz kıl. Hata yapmaktan korkma.','namaz'],['32 Farz','İmanın ve İslam’ın şartlarını öğren.','farz'],['Neden?','Aklındaki bir soruyu oku ya da Soru Sor’a yaz.','neden'],['Güzel ahlak','Bir konu seç ve bugün onu uygula.','ahlak']];

const TEST=[['Abdestin kaç farzı vardır?',['4','3','6']],['Guslün kaç farzı vardır?',['3','4','2']],['İslam’ın şartı kaçtır?',['5','6','4']],['İmanın şartı kaçtır?',['6','5','12']],['Namazın farzı kaçtır?',['12','8','5']],['Teyemmümün kaç farzı vardır?',['2','3','4']],['Sabah namazının farzı kaç rekâttır?',['2','4','3']],['Akşam namazının farzı kaç rekâttır?',['3','2','4']],['Öğle namazının farzı kaç rekâttır?',['4','2','3']],['Hangisi abdesti bozar?',['Yaslanarak uyumak','Tebessüm etmek','Balgam tükürmek']],['Hangisi abdesti bozmaz?',['Ağız dolusundan az kusmak','Bayılmak','Yel çıkması']],['Namazda hangi yöne dönülür?',['Kıbleye','Güneşe','Kuzeye']],['Hangisi abdestin farzıdır?',['Yüzü yıkamak','Ağza su vermek','Kulakları meshetmek']],['Hangisi namazın içindeki farzlardandır?',['Rükû','Abdest','Niyet']]];
let test=null;
const karistir=a=>[...a].sort(()=>Math.random()-.5);
const yeniTest=(konu='Karışık')=>test={konu,s:karistir(konu==='Karışık'?TEST:KONU[konu]).slice(0,7).map(([q,o])=>({q,d:o[0],o:karistir(o)})),i:0,puan:0,secim:null};

const ZIKIR=['Sübhânallah','Elhamdülillah','Allâhu ekber','Lâ ilâhe illallah','Estağfirullah'];
const sade=s=>String(s).toLocaleLowerCase('tr').replace(/[âîû]/g,c=>({'â':'a','î':'i','û':'u'}[c])).replace(/[’']/g,'');

Object.assign(SAYFA,{
hesap(){const h=jOku('hesap',{});const alan=(id,ad,ek)=>`<label>${ad}<input id="h_${id}" ${ek} value="${h[id]??''}"></label>`;
 return baslik('farz','Kaza Borcu Hesapla')+`<p><a href="#kaza"><u>Kaza sayacına dön</u></a></p><div class="kutu"><b>Müslüman olmadan önceki namazlar için kaza gerekmez.</b> Yeni Müslüman olduysan, Müslüman olduğun tarihten sonrasını yaz.</div><div class="kutu">`+
 alan('bas','Namazın sana farz olduğu tarih (ergenlik veya Müslüman olduğun gün)','type="date"')+alan('son','Düzenli kılmaya başladığın tarih',`type="date" max="${gunStr()}"`)+
 alan('yuzde','O dönemde namazların yaklaşık yüzde kaçını kıldın?','type="number" min="0" max="100" placeholder="0"')+
 (cins==='1'?alan('adet','Âdet günlerin ayda ortalama kaç gün?','type="number" min="0" max="10"')+alan('lohusa','Bu dönemde toplam lohusalık günü','type="number" min="0" max="2000" placeholder="0"'):'')+
 `<button data-hesapla>Hesapla</button></div><div id="hsonuc" aria-live="polite"></div><small>Sonuç tahmindir. Ergenlik tarihini bilmiyorsan bir din görevlisine sor.</small>`},
takip(){const t=jOku('takip',{}),b=gunStr(),g=t[b]||{};
 const gunler=[...Array(7)].map((_,i)=>gunStr(i)),adet=d=>VAKITLER.filter(v=>t[d]?.[v]).length;
 return baslik('farz','Namaz Takibi')+`<p>${trTarih(b)}</p>`+(cins==='1'?`<button data-ozel aria-pressed="${!!g.ozel}">Bugün özel hâldeyim</button>`:'')+
 (g.ozel?'<div class="kutu">Bu günlerde namaz kılınmaz ve kaza edilmez. Dua edebilirsin.</div>':`<div class="satir">${VAKITLER.map(v=>`<button data-vakit="${v}" aria-pressed="${!!g[v]}">${g[v]?'✓ ':''}${v}</button>`).join('')}</div><p>Bugün ${adet(b)}/5. Her vakit bir adımdır.</p>`)+
 '<h2>Son 7 gün</h2>'+gunler.map(d=>`<div class="kutu">${new Date(d+'T12:00Z').toLocaleDateString('tr',{weekday:'long',day:'numeric',month:'short',timeZone:'UTC'})}: <b>${t[d]?.ozel?'özel hâl':adet(d)+'/5'}</b></div>`).join('')},
ara(){return baslik('neden','Ara')+'<input id="genel" type="search" placeholder="Soru, sure veya ahlak konusu" aria-label="Genel arama"><div id="bulunan"><p>En az 2 harf yaz.</p></div>'},
test(){if(!test)return testSecim();const s=test.s[test.i];
 if(!s)return baslik('neden','Mini Test')+`<div class="kutu"><b>${test.puan}/${test.s.length} doğru.</b><p>Yanlışların olması normal, tekrar dene.</p><div class="satir"><button data-testyeni>Yeni test</button><button data-testkonu>Konu seç</button></div></div>`+testOzet();
 return baslik('neden','Mini Test')+`<div class="kutu"><small>Soru ${test.i+1}/${test.s.length}</small><b>${s.q}</b><div class="satir">${s.o.map((o,i)=>`<button data-sik="${i}"${test.secim!==null?' disabled':''}>${test.secim!==null&&o===s.d?'✓ ':test.secim===i?'✗ ':''}${o}</button>`).join('')}</div>${test.secim!==null?`<p>${s.o[test.secim]===s.d?'Doğru!':'Doğrusu: '+s.d}</p><button data-ileri>Devam</button>`:''}</div>`},
zikir(){const z=jOku('zikir',{ad:0,say:0,hedef:33});return baslik('ahlak','Zikirmatik')+`<select id="zad" aria-label="Zikir">${ZIKIR.map((x,i)=>`<option value="${i}"${i===z.ad?' selected':''}>${x}</option>`).join('')}</select> <select id="zhedef" aria-label="Hedef">${[33,99,100].map(x=>`<option${x===z.hedef?' selected':''}>${x}</option>`).join('')}</select><button class="buyuksayac" data-say>${z.say}<small>/ ${z.hedef} dokun</small></button><p>${z.say>=z.hedef?'Hedefe ulaştın.':''}</p><button data-sifirla>Sıfırla</button>`},
kaza(){const k=jOku('kaza',{});const tum=[...VAKITLER,'Vitir'];
 return baslik('farz','Kaza Sayacı')+`<p>Toplam kalan: <b>${tum.reduce((t,v)=>t+(k[v]||0),0)}</b></p>`+tum.map(v=>`<div class="kutu satir"><b>${v}: ${k[v]||0}</b><button data-kaza="${v}" data-d="-1" aria-label="${v} bir kaza kıldım">Kıldım −1</button><button data-kaza="${v}" data-d="1" aria-label="${v} borç ekle">+1</button></div>`).join('')+`<a class="kutu" href="#hesap"><u>Borcumu bilmiyorum, hesapla</u></a><div class="kutu"><label>Kaç günlük borç eklensin?<input id="kgun" type="number" min="1" max="20000"></label><button data-toplu>Her vakte ekle</button></div>`},
gunler(){const b=gunStr();return baslik('yildiz','Dini Günler')+(GUNLER.filter(g=>g[0]>=b).map(([t,a])=>`<div class="kutu"><b>${a}</b><br>${trTarih(t)}</div>`).join('')||'<p>Liste güncellenmeli.</p>')+'<small>Tarihler hilale göre kayabilir; resmî Diyanet takvimini esas al.</small>'}
});

function genelAra(v){const d=document.getElementById('bulunan'),s=sade(v.trim());if(s.length<2){d.innerHTML='<p>En az 2 harf yaz.</p>';return}
 const var_=(...a)=>sade(a.join(' ')).includes(s),r=[];
 ICERIK.sorular.forEach(q=>var_(q[1],q[2],q[3],q[4])&&r.push(['Soru',acilir(q[1],cevapHtml(q))]));
 sunucu('soru').forEach(q=>var_(q.baslik,q.metin)&&r.push(['Soru',acilir(q.baslik,`<p>${kac(q.metin)}</p>`)]));
 SORULAR.surahs.forEach(([a,ar,m])=>var_(a,m)&&r.push(['Sure',acilir(a,`<div class="ar">${ar}</div><p>${kac(m)}</p>`)]));
 ICERIK.ahlak.forEach((x,i)=>var_(x[0],x[1],x[2],x[3])&&r.push(['Ahlak',`<a class="kutu" href="#ahlak-${i+1}">${kac(x[0])}</a>`]));
 d.innerHTML=`<p>${r.length} sonuç</p>`+(r.map(([t,h])=>`<small>${t}</small>${h}`).join('')||'<p>Bulunamadı. Daha kısa bir kelime dene veya Soru Sor’a yaz.</p>')}

// Kaza gün sayısı: toplam gün, eksi özel hâl günleri, eksi kılınanlar
function kazaGun(h,kadin){const t=(Date.parse(h.son)-Date.parse(h.bas))/864e5;if(!(t>0))return null;
 const sinir=(v,a,b)=>Math.min(b,Math.max(a,+v||0));let g=t;if(kadin){g-=t*sinir(h.adet,0,10)/30.44;g-=sinir(h.lohusa,0,t)}
 return Math.max(0,Math.round(g*(1-sinir(h.yuzde,0,100)/100)))}
app.addEventListener('click',e=>{const h=e.target.closest('button');if(!h)return;const x=h.dataset;
 if('hesapla'in x){const v={};['bas','son','yuzde','adet','lohusa'].forEach(i=>v[i]=document.getElementById('h_'+i)?.value||'');jYaz('hesap',v);
  const d=document.getElementById('hsonuc'),n=kazaGun(v,cins==='1');
  if(n===null){d.innerHTML='<div class="kutu">İki tarihi de yaz; ikincisi birinciden sonra olmalı.</div>';return}
  if(cins==='1'&&v.adet===''){d.innerHTML='<div class="kutu">Âdet gün sayısını yaz (yoksa 0).</div>';return}
  d.innerHTML=`<div class="kutu"><b>Yaklaşık ${n.toLocaleString('tr')} günlük kaza.</b><p>Her vakitten ${n.toLocaleString('tr')}: ${[...VAKITLER,'Vitir'].join(', ')}.</p><p>Her gün bir günlük kaza kılarsan yaklaşık ${(n/365).toFixed(1).replace('.',',')} yılda biter.</p><button data-aktar="${n}">Sayaca yaz (eskisinin yerine)</button></div>`}
 if(x.aktar){jYaz('kaza',Object.fromEntries([...VAKITLER,'Vitir'].map(v=>[v,+x.aktar])));location.hash='kaza'}
 if(x.vakit||'ozel'in x){const t=jOku('takip',{}),g=t[gunStr()]||={};if(x.vakit)g[x.vakit]=!g[x.vakit];else g.ozel=!g.ozel;jYaz('takip',t);tazele()}
 if(x.yol){let y=jOku('yol',[]);const i=+x.yol;y=y.includes(i)?y.filter(v=>v!==i):[...y,i];jYaz('yol',y);tazele()}
 if(x.sik&&test.secim===null){test.secim=+x.sik;const s=test.s[test.i];if(s.o[test.secim]===s.d)test.puan++;tazele()}
 if('ileri'in x){test.i++;test.secim=null;if(test.i===test.s.length)testBitti(test);tazele()}
 if('testyeni'in x){yeniTest(test.konu);tazele()}
 if('say'in x||'sifirla'in x){const z=jOku('zikir',{ad:0,say:0,hedef:33});z.say='say'in x?z.say+1:0;jYaz('zikir',z);if(z.say===z.hedef)navigator.vibrate?.(300);tazele()}
 if(x.kaza){const k=jOku('kaza',{});if(+x.d<0&&k[x.kaza]>0)yaz('kazakildi',String((+oku('kazakildi',0)||0)+1));k[x.kaza]=Math.max(0,(k[x.kaza]||0)+ +x.d);jYaz('kaza',k);tazele()}
 if('toplu'in x){const n=Math.floor(+document.getElementById('kgun').value);if(n>0&&n<=20000){const k=jOku('kaza',{});[...VAKITLER,'Vitir'].forEach(v=>k[v]=(k[v]||0)+n);jYaz('kaza',k);tazele()}}
});
app.addEventListener('change',e=>{if(e.target.id==='zad'||e.target.id==='zhedef'){const z=jOku('zikir',{ad:0,say:0,hedef:33});z[e.target.id==='zad'?'ad':'hedef']=+e.target.value;z.say=0;jYaz('zikir',z);tazele()}});
app.addEventListener('input',e=>{if(e.target.id==='genel')genelAra(e.target.value)});
