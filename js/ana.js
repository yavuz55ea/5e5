// Karşılama sekmeleri ve gruplu ana sayfa
const YANINDA=['Allah her zaman seninle. (Hadîd 4)','Rabbin sana çok yakın; dua et. (Bakara 186)','Her zorlukla beraber bir kolaylık var. (İnşirâh 5)','Allah’ın rahmetinden ümit kesme. (Zümer 53)','Allah sabredenlerle beraberdir. (Bakara 153)','Bir vakit kaçtıysa bırakma; sıradakiyle devam et.','Küçük ama devamlı bir adım değerlidir.'];
const TANITIM=[
 ['ahlak','Hoş geldin','Namaza yeni başlayanlar ve İslam’ı yeni öğrenenler için hazırlandı. Acele yok, adım adım ilerleyebilirsin.'],
 ['abdest','Abdest ve Namaz','Çizimli adımlarla abdest ve namaz. Abdesti neyin bozup bozmadığını arayabilirsin.'],
 ['kuran','Kur’an ve Sureler','Kur’an’ın tamamı ve meali. Namazda okuyacağın sureler ayrı bir bölümde.'],
 ['neden','Neden? ve Soru Sor','Merak ettiğin soruların sade cevapları. Bulamazsan kendin sorabilirsin.'],
 ['farz','İbadetim','Namaz takibi, 40 günlük yol, zikirmatik, kaza sayacı ve dini günler.']];
let sekme=0;
function karsila(){const n=TANITIM.length+1,t=TANITIM[sekme];
 const ic=t?`<div class="tanit">${simge(t[0])}<h1>${t[1]}</h1><p>${t[2]}</p></div>`
 :`<div class="tanit"><h1>Seni tanıyalım</h1><label>Adın (istersen)<input id="ad" maxlength="30" value="${kac(oku('ad',''))}"></label><p>Abdest ve namaz anlatımı kime göre olsun?</p><div class="satir orta"><button data-kcins="1" aria-pressed="${cins==='1'}">Kadın</button><button data-kcins="2" aria-pressed="${cins==='2'}">Erkek</button></div><small>Bu bilgiler cihazında kalır. Meydan’a girersen ayrıca onayın istenir.</small></div>`;
 return `<div class="satir ara-uc"><span>${sekme+1}/${n}</span>${t?'<button data-sekme="'+(n-1)+'">Atla</button>':''}</div><div class="kutu">${ic}</div>
 <div class="noktalar">${Array.from({length:n},(_,i)=>`<button data-sekme="${i}" aria-label="${i+1}. sekme" aria-pressed="${i===sekme}"></button>`).join('')}</div>
 <div class="satir ara-uc">${sekme?`<button data-sekme="${sekme-1}">Geri</button>`:'<span></span>'}${t?`<button data-sekme="${sekme+1}">İleri</button>`:`<button data-basla${cins?'':' disabled'}>Başla</button>`}</div>`}

SAYFA.ana=function(){
 const saat=(new Date(Date.now()+108e5)).getUTCHours(),selam=saat<11?'Hayırlı sabahlar':saat<17?'Hayırlı günler':saat<21?'Hayırlı akşamlar':'Hayırlı geceler';
 const gun=Math.floor((Date.now()+108e5)/864e5),bugun=gunStr();
 const ozel=tur=>sunucu(tur).filter(x=>!x.tarih||x.tarih<=bugun).sort((a,b)=>(b.tarih||'').localeCompare(a.tarih||'')||b.id-a.id)[0];
 const oa=ozel('ayet'),oh=ozel('hadis'),a=oa?[oa.kaynak||'',oa.metin]:ICERIK.ayet[gun%ICERIK.ayet.length],h=oh?[oh.metin,oh.kaynak||'']:ICERIK.hadis[gun%ICERIK.hadis.length];
 const ad=oku('ad','').trim(),rz=ramazanda()?'<a class="kutu" href="#oruc"><div id="sayim"></div></a>':'';
 const gunluk=GOREV[gun%GOREV.length],yapildi=jOku('gorev',[]).includes(bugun),yg=siradakiGun();
 return `<div class="ust"><h1>5e5</h1><a class="kutu" href="#geribildirim">Geri bildirim</a></div><p>${selam}${ad?', '+kac(ad):''}. ${YANINDA[gun%YANINDA.length]}</p>`+hatirlatma()+'<div id="yenilik"></div>'+mesajAlani()+rz+
 `<div class="kutu yaninda" id="sonraki"></div>
 <div class="kutu"><b>Bugünün görevi</b><p>${gunluk}</p><button data-gorev aria-pressed="${yapildi}">${yapildi?'✓ Yaptım':'Yaptım'}</button></div>`+
 (yg===null?'':`<a class="kutu" href="#yol">40 günlük yol: <b>${yg+1}. gün, ${YOL[yg][0]}</b> →</a>`)+devamKarti()+kapilar()+bakimKartlari()+
 `<a class="kutu satir" href="#ara">Soru, sure, konu ara…</a><details><summary>Bütün vakitler</summary><select id="sehir" aria-label="Şehir">${REHBER.cities.map(c=>`<option${c[0]===sehir?' selected':''}>${c[0]}</option>`).join('')}</select><div class="vakit" id="vakit"></div><small>Hesaplanan vakitlerdir, resmî Diyanet takvimini esas al.</small></details>
 <div class="kutu"><b>Günün ayeti</b><p data-metin>${kac(a[1])}</p><small data-kaynak>${kac(a[0])}</small>${paylasDugme('Günün Ayeti')}</div><div class="kutu"><b>Günün hadisi</b><p data-metin>${kac(h[0])}</p><small data-kaynak>${kac(h[1])}</small>${paylasDugme('Günün Hadisi')}</div>
 <a class="kutu satir" href="#favori">${simge('yildiz')} Favoriler</a><a class="kutu satir" href="#ayar">${simge('ev')} Ayarlar</a>`};

app.addEventListener('click',e=>{const h=e.target.closest('button');if(!h)return;const x=h.dataset;
 if(x.sekme!==undefined){sekme=+x.sekme;ciz();scrollTo(0,0)}
 if(x.kcins){cins=x.kcins;yaz('cins',cins);ciz()}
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
