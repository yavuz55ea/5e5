// Karşılama sekmeleri ve gruplu ana sayfa
const YANINDA=['Allah her zaman seninle. (Hadîd 4)','Rabbin sana çok yakın; dua et. (Bakara 186)','Her zorlukla beraber bir kolaylık var. (İnşirâh 5)','Allah’ın rahmetinden ümit kesme. (Zümer 53)','Allah sabredenlerle beraberdir. (Bakara 153)','Bir vakit kaçtıysa bırakma; sıradakiyle devam et.','Küçük ama devamlı bir adım değerlidir.'];
// Önce kısa tanıtım (neyin ne olduğu), sonra adım adım kurulum
const TANITIM=[
 ['ahlak','Hoş geldin','Namazı ve İslam’ı adım adım öğrenmek için. Acele yok. Önce neyin nerede olduğunu gösterelim, sonra uygulamayı sana göre ayarlayalım.',[]],
 ['ev','Alttaki beş düğme','Uygulamada her şey bu beş yerde:',[['ev','Bugün','Sıradaki vakit ve günün görevi'],['kuran','Öğren','Abdest, namaz, Kur’an, sureler'],['farz','İbadetim','Takip, zikir, kaza, oruç'],['neden','Keşfet','Neden? soruları, kıssalar, dualar'],['sor','Meydan','Soru sorma ve grup']]]];
const ADIMLAR=['sen','sehir','hedef','gorunum'];
let sekme=0;
const secim=(ad,deger,yazi,basili)=>`<button data-${ad}="${deger}" aria-pressed="${basili}">${yazi}</button>`;
function kurulumAdimi(k){
 if(k==='sen')return `<h1>Seni tanıyalım</h1><label>Adın (istersen)<input id="ad" maxlength="30" value="${kac(oku('ad',''))}"></label><p>Abdest ve namaz anlatımı kime göre olsun?</p><div class="satir orta">${secim('kcins','1','Kadın',cins==='1')}${secim('kcins','2','Erkek',cins==='2')}</div><small>Bu bilgiler cihazında kalır. Meydan’a girersen ayrıca onayın istenir.</small>`;
 if(k==='sehir')return `<h1>Hangi şehirdesin?</h1><p>Namaz vakitleri buna göre gösterilir.</p><select id="sehir" aria-label="Şehir">${REHBER.cities.map(c=>`<option${c[0]===sehir?' selected':''}>${c[0]}</option>`).join('')}</select><small>Vakitler hesapla bulunur; resmî Diyanet takvimini esas al.</small>`;
 if(k==='hedef'){const h=oku('serihedef','');return `<h1>Günlük hedefin</h1><p>Günde kaç vakit kılarsan gün “tamam” sayılsın?</p><div class="kurulum-secim">${secim('khedef','1','<b>1 vakit</b><small>Yeni başlıyorum</small>',h==='1')}${secim('khedef','3','<b>3 vakit</b><small>Alışıyorum</small>',h==='3')}${secim('khedef','5','<b>5 vakit</b><small>Hepsini kılıyorum</small>',h==='5')}</div><small>Bu, farz olan vakit sayısını değiştirmez; beş vakit farzdır. Yalnızca takipte ilerlemeni gösterir.</small>`}
 return `<h1>Son ayarlar</h1><div class="kurulum-secim"><button data-buyuk aria-pressed="${oku('buyuk')==='1'}"><b>Büyük yazı</b><small>Okumak kolaylaşır</small></button><button data-koyu aria-pressed="${koyuMu()}"><b>Koyu tema</b><small>Gece gözü yormaz</small></button><button data-hatirlat aria-pressed="${oku('hatirlat')==='1'}"><b>Vakit hatırlatma</b><small>Yalnız uygulama açıkken uyarır</small></button></div><p>Hepsini sonra <b>Ayarlar</b>’dan değiştirebilirsin.</p>`}
function karsila(){const alt=document.getElementById('alt');if(alt)alt.hidden=true;
 const n=TANITIM.length+ADIMLAR.length,t=TANITIM[sekme],k=ADIMLAR[sekme-TANITIM.length],son=sekme===n-1,bekle=k==='sen'&&!cins;
 const ic=t?`<div class="tanit">${simge(t[0])}<h1>${t[1]}</h1><p>${t[2]}</p>${t[3].map(([i,a,m])=>`<div class="tanit-satir">${simge(i)}<span><b>${a}</b><small>${m}</small></span></div>`).join('')}</div>`:`<div class="tanit">${kurulumAdimi(k)}</div>`;
 return `<div class="satir ara-uc"><span>${sekme+1}/${n}</span>${t?`<button data-sekme="${TANITIM.length}">Atla</button>`:''}</div><div class="kutu">${ic}</div>
 <div class="satir ara-uc">${sekme?`<button data-sekme="${sekme-1}">Geri</button>`:'<span></span>'}${son?`<button class="hatir" data-basla${cins?'':' disabled'}>Başla</button>`:`<button class="hatir" data-sekme="${sekme+1}"${bekle?' disabled':''}>İleri</button>`}</div>`}

SAYFA.ana=function(){
 const saat=(new Date(Date.now()+108e5)).getUTCHours(),selam=saat<11?'Hayırlı sabahlar':saat<17?'Hayırlı günler':saat<21?'Hayırlı akşamlar':'Hayırlı geceler';
 const gun=Math.floor((Date.now()+108e5)/864e5),bugun=gunStr();
 const ozel=tur=>sunucu(tur).filter(x=>!x.tarih||x.tarih<=bugun).sort((a,b)=>(b.tarih||'').localeCompare(a.tarih||'')||b.id-a.id)[0];
 const oa=ozel('ayet'),oh=ozel('hadis'),a=oa?[oa.kaynak||'',oa.metin]:ICERIK.ayet[gun%ICERIK.ayet.length],h=oh?[oh.metin,oh.kaynak||'']:ICERIK.hadis[gun%ICERIK.hadis.length];
 const ad=oku('ad','').trim(),rz=ramazanda()?'<a class="kutu" href="#oruc"><div id="sayim"></div></a>':'';
 const gunluk=GOREV[gun%GOREV.length],yapildi=jOku('gorev',[]).includes(bugun),yg=siradakiGun();
 return `<div class="ust"><h1>5e5</h1><span><a class="kutu" href="#ayar">Ayarlar</a> <a class="kutu" href="#geribildirim">Geri bildirim</a></span></div><p>${selam}${ad?', '+kac(ad):''}. ${YANINDA[gun%YANINDA.length]}</p>`+hatirlatma()+'<div id="yenilik"></div>'+mesajAlani()+rz+
 `<div class="kutu yaninda" id="sonraki"></div>
 <div class="kutu"><b>Bugünün görevi</b><p>${gunluk}</p><button data-gorev aria-pressed="${yapildi}">${yapildi?'✓ Yaptım':'Yaptım'}</button></div>`+
 (yg===null?'':`<a class="kutu" href="#yol">40 günlük yol: <b>${yg+1}. gün, ${YOL[yg][0]}</b> →</a>`)+devamKarti()+bakimKartlari()+
 `<a class="kutu satir" href="#ara">Soru, sure, konu ara…</a><details><summary>Bütün vakitler</summary><select id="sehir" aria-label="Şehir">${REHBER.cities.map(c=>`<option${c[0]===sehir?' selected':''}>${c[0]}</option>`).join('')}</select><div class="vakit" id="vakit"></div><small>Hesaplanan vakitlerdir, resmî Diyanet takvimini esas al.</small></details>
 <div class="kutu"><b>Günün ayeti</b><p data-metin>${kac(a[1])}</p><small data-kaynak>${kac(a[0])}</small>${paylasDugme('Günün Ayeti')}</div><div class="kutu"><b>Günün hadisi</b><p data-metin>${kac(h[0])}</p><small data-kaynak>${kac(h[1])}</small>${paylasDugme('Günün Hadisi')}</div>
 <a class="kutu satir" href="#favori">${simge('yildiz')} Favoriler</a>`};

app.addEventListener('click',e=>{const h=e.target.closest('button');if(!h)return;const x=h.dataset;
 if(x.sekme!==undefined){sekme=+x.sekme;ciz();scrollTo(0,0)}
 if(x.kcins){cins=x.kcins;yaz('cins',cins);ciz()}
 if(x.khedef){yaz('serihedef',x.khedef);ciz()}
 if('basla'in x){yaz('tanisma','1');history.replaceState(null,'','#ana');ciz();scrollTo(0,0)}
 if('tanitim'in x){yaz('tanisma','');sekme=0;ciz();scrollTo(0,0)}
});
app.addEventListener('input',e=>{if(e.target.id==='ad')yaz('ad',e.target.value)});
ciz();duzenUygula();uzakAl();
onayGonder();

// İnternetten açıldığında: ana ekrana eklenebilir ve çevrimdışı çalışır
if(location.protocol.startsWith('http')&&'serviceWorker'in navigator){const eski=!!navigator.serviceWorker.controller;
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!eski)return;const d=document.getElementById('uyari');d.innerHTML='<span>Yeni sürüm hazır.</span><button data-surum>Yenile</button>';d.hidden=false});
 navigator.serviceWorker.register('sw.js').then(r=>document.addEventListener('visibilitychange',()=>{if(!document.hidden)r.update().catch(()=>{})})).catch(()=>{})}
