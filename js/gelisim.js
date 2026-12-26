// Gelişim paneli, Neden Önemli, peygamberler, dualar, dertlere göre ayetler, yöneticiden mesajlar
const INCELE='<small>Yeni öğrenenler için sade anlatım. Bir din görevlisinin kontrolünü bekliyor.</small>';
const gunSayi=s=>Math.floor(Date.parse(s+'T12:00:00Z')/864e5), gunYaz=n=>new Date(n*864e5).toISOString().slice(0,10);

// ---------- Gelişim ----------
const vakitSayi=g=>g?VAKITLER.filter(v=>g[v]).length:0;
// Hedefe ulaşılan gün serisi. Haftada bir kaçan gün seriyi bozmaz (artırmaz da). Özel hâl günleri sayılmaz; bugün bitmediği için bozmaz.
function seriler(t,bugun,kadin,hedef=5){const gunler=Object.keys(t).filter(d=>vakitSayi(t[d])>0).sort();
 if(!gunler.length)return {simdi:0,rekor:0,telafi:false};let s=0,rekor=0,sonTelafi=-99;
 const son=gunSayi(bugun);
 for(let n=gunSayi(gunler[0]);n<=son;n++){const g=t[gunYaz(n)];if(kadin&&g?.ozel)continue;
  if(vakitSayi(g)>=hedef){s++;rekor=Math.max(rekor,s)}else if(n!==son){if(s&&n-sonTelafi>=7)sonTelafi=n;else{s=0;sonTelafi=-99}}}
 return {simdi:s,rekor,telafi:s>0&&son-sonTelafi<7}}
const seriHedef=()=>[1,3,5].includes(+oku('serihedef','5'))?+oku('serihedef','5'):5;
const GOREV=['Bir vakti ilk vaktinde kıl.','Ailenden birine güzel bir söz söyle.','Bir sayfa meal oku.','33 kez “Elhamdülillah” de.','Bir “Neden Önemli?” konusu oku.','Küs olduğun veya aramadığın birine selam gönder.','Küçük bir sadaka ver.','Bir sureyi üç kez tekrar et.','Bugün kimsenin arkasından konuşma.','Uyumadan önce gününü düşün ve tövbe et.','Bir günlük dua ezberle.','Evde bir işi istenmeden yap.','Telefonsuz on dakika dua ve tefekkür et.','Güzel Ahlak’tan bir konu seç ve uygula.'];
const cubuk=(ad,deger,en)=>`<div class="cubuk"><span>${ad}</span><i><b style="width:${en?Math.min(100,Math.round(deger/en*100)):0}%"></b></i><em>${deger}/${en}</em></div>`;
function panel(){const t=jOku('takip',{}),b=gunStr(),bn=gunSayi(b),kadin=cins==='1',hs=seriHedef(),{simdi,rekor,telafi}=seriler(t,b,kadin,hs),tamGun=Object.values(t).some(g=>vakitSayi(g)===5);
 const kayitli=Object.keys(t).filter(d=>vakitSayi(t[d])>0).sort(),ilk=kayitli[0];
 const aralik=n=>[...Array(n)].map((_,i)=>gunYaz(bn-i)).filter(d=>ilk&&d>=ilk&&!(kadin&&t[d]?.ozel));
 const d28=aralik(28),d7=aralik(7);
 const ezber=jOku('ezber',[]),okunan=jOku('okunan',[]),yol=jOku('yol',[]),kaza=jOku('kaza',{}),kalan=[...VAKITLER,'Vitir'].reduce((a,v)=>a+(+kaza[v]||0),0),kildi=+oku('kazakildi',0)||0;
 const hedef=jOku('hedef',{v:'Sabah',n:3}),pzt=bn-((new Date(b+'T12:00Z').getUTCDay()+6)%7),yapilan=[...Array(7)].filter((_,i)=>t[gunYaz(pzt+i)]?.[hedef.v]).length;
 const gorev=jOku('gorev',[]),bugunku=GOREV[bn%GOREV.length],sure=+oku('sure',0)||0;
 const rozet=[['İlk namaz',!!ilk],['İlk tam gün',tamGun],['7 gün seri',rekor>=7],['30 gün seri',rekor>=30],['İlk 7 gün bitti',yol.length>=7],['40 gün bitti',yol.length>=40],['İlk ezber',ezber.length>0],['5 sure ezber',ezber.length>=5],['10 konu okudum',okunan.length>=10],['10 görev',gorev.length>=10]];
 return `<div class="ikili"><div class="kutu"><div class="dev">${simdi}</div>gün seri</div><div class="kutu"><div class="dev">${rekor}</div>en uzun seri</div></div>`+
 `<p>${simdi?'Maşallah, devam et.':'Hoş geldin. Sıradaki vakitle başla.'}${telafi?' Bu haftaki telafi hakkın kullanıldı.':''}</p>`+
 `<div class="kutu"><b>Seri hedefim</b><div class="satir">${[1,3,5].map(n=>`<button data-serihedef="${n}" aria-pressed="${n===hs}">${n} vakit</button>`).join('')}</div><small>Beş vakit farzdır. Bu seçim farzı azaltmaz; yalnızca alışma basamağıdır. Haftada bir kaçan gün serini bozmaz.</small></div>`+
 `<div class="kutu"><b>Günün görevi</b><p>${bugunku}</p><button data-gorev aria-pressed="${gorev.includes(b)}">${gorev.includes(b)?'✓ Yaptım':'Yaptım'}</button></div>`+
 `<div class="kutu"><b>Haftalık hedefim</b><div class="satir"><select id="hv" aria-label="Vakit">${VAKITLER.map(v=>`<option${v===hedef.v?' selected':''}>${v}</option>`).join('')}</select><select id="hn" aria-label="Kaç gün">${[1,2,3,4,5,6,7].map(n=>`<option${n===+hedef.n?' selected':''}>${n}</option>`).join('')}</select> gün</div>${cubuk('Bu hafta',yapilan,+hedef.n||1)}${yapilan>=+hedef.n?'<p>Hedefine ulaştın!</p>':''}</div>`+
 `<h2>Son 7 gün</h2><div class="kutu grafik">${[...Array(7)].map((_,i)=>{const d=gunYaz(bn-6+i),n=vakitSayi(t[d]);return `<div><small>${n}</small><i style="height:${n*18+3}px"></i><small>${new Date(d+'T12:00Z').toLocaleDateString('tr',{weekday:'short',timeZone:'UTC'})}</small></div>`}).join('')}</div>`+
 `<h2>Vakitlere göre (son ${d28.length||0} gün)</h2><div class="kutu">${d28.length?VAKITLER.map(v=>cubuk(v,d28.filter(d=>t[d]?.[v]).length,d28.length)).join('')+`<p>Toplam: ${d28.reduce((a,d)=>a+vakitSayi(t[d]),0)}/${d28.length*5} · bu hafta ${d7.reduce((a,d)=>a+vakitSayi(t[d]),0)}/${d7.length*5}</p>`:'Namaz Takibi’nde işaretledikçe burada görünür.'}</div>`+
 `<h2>İlerlemem</h2><div class="kutu">${cubuk('40 günlük yol',Math.min(yol.length,40),40)}${cubuk('Ezber',ezber.length,SORULAR.surahs.length)}${cubuk('Neden Önemli',okunan.length,GELISIM.onemli.length)}${kalan+kildi?cubuk('Kaza',kildi,kalan+kildi):''}${sure?`<p>Kur’an’da son açtığın: <a href="#kuran-${sure}"><u>${sure}. sure</u></a></p>`:''}</div>`+
 `<details><summary>Ezberlediğim sureler (${ezber.length})</summary><div class="satir">${SORULAR.surahs.map(([a])=>`<button data-ezber="${kac(a)}" aria-pressed="${ezber.includes(a)}">${kac(a)}</button>`).join('')}</div></details>`+
 testOzet()+`<a class="kutu satir" href="#test">Test çöz</a>`+
 `<h2>Rozetler</h2><div class="satir">${rozet.map(([a,k])=>`<span class="rozet${k?' var':''}">${k?'★':'☆'} ${a}</span>`).join('')}</div>`+
 '<p><a class="kutu satir" href="#takip">Namazlarımı işaretle</a></p>'}

// ---------- Yöneticiden mesajlar ----------
const mesajlar=()=>{const b=gunStr();return sunucu('duyuru').filter(x=>!x.tarih||x.tarih<=b).sort((a,c)=>c.id-a.id)};
const mesajKart=x=>`<div class="kutu mesaj"><b>${kac(x.kategori||'Duyuru')}${x.baslik?' · '+kac(x.baslik):''}</b><p data-metin style="white-space:pre-line">${kac(x.metin||'')}</p><small data-kaynak>${kac(x.kaynak||'')}</small>${paylasDugme(kac(x.kategori||'Mesaj'))}</div>`;
function mesajAlani(){const l=mesajlar();if(!l.length)return '';const yeni=l[0].id>(+oku('mesajg',0)||0);
 return `<h2>Sana mesaj ${yeni?'<span class="rozet var">yeni</span>':''}</h2>`+mesajKart(l[0])+(l.length>1?`<a class="kutu satir" href="#mesaj">Önceki mesajlar (${l.length-1})</a>`:'')}

Object.assign(SAYFA,{
gelisim(){return baslik('yildiz','Gelişimim')+panel()},
onemli(n){const l=GELISIM.onemli,x=l[n-1],okunan=jOku('okunan',[]);
 if(!x)return baslik('neden','Neden Önemli?')+`<p>${okunan.length}/${l.length} okundu.</p>`+l.map((y,i)=>`<a class="kutu" href="#onemli-${i+1}">${okunan.includes(y[0])?'✓ ':''}${kac(y[0])}</a>`).join('')+INCELE;
 const [ad,kisa,acik,ornek,a,bugun]=x;
 return baslik('neden',kac(ad))+`<a href="#onemli"><u>Tüm konular</u></a><div class="kutu"><b>${kac(kisa)}</b></div><div class="kutu">${kac(acik)}</div><div class="kutu"><u>Örnek:</u> ${kac(ornek)}</div><div class="kutu">${ayet(a)}</div><div class="kutu"><b>Bugün ne yapabilirim?</b><p>${kac(bugun)}</p></div><button data-okudum="${kac(ad)}" aria-pressed="${okunan.includes(ad)}">${okunan.includes(ad)?'✓ Okudum':'Okudum'}</button>`+(l[n]?`<a class="kutu" href="#onemli-${n+1}">Sıradaki: ${kac(l[n][0])}</a>`:'')+INCELE},
peygamber(){return baslik('kuran','Peygamberimiz (s.a.v.)')+GELISIM.hayat.map(([b,m])=>acilir(b,`<p>${kac(m)}</p>`)).join('')+INCELE},
kissa(){return baslik('kuran','Peygamber Kıssaları')+GELISIM.kissa.map(([ad,m,ders,yer])=>acilir(ad,`<p>${kac(m)}</p><p><b>Ders:</b> ${kac(ders)}</p><small>Kur’an’da: ${kac(yer)}</small>`)).join('')+INCELE},
dua(){return baslik('sure','Günlük Dualar')+GELISIM.dua.map(([b,o,a])=>acilir(b,`<p><b>${kac(o)}</b></p><p>${kac(a)}</p>`)).join('')+'<small>Okunuşlar henüz harf harf kontrol edilmedi; bir bilenden dinle.</small>'},
dert(n){const x=GELISIM.dert[n-1];
 if(!x)return baslik('ahlak','Bugün nasılsın?')+'<div class="izgara">'+GELISIM.dert.map((d,i)=>`<a class="kutu" style="--r:${RENK[i%6]}" href="#dert-${i+1}">${kac(d[0])}</a>`).join('')+'</div>';
 return baslik('ahlak',kac(x[0]))+`<a href="#dert"><u>Geri</u></a><div class="kutu">${kac(x[1])}</div>`+x[2].map(a=>`<div class="kutu"><p data-metin>${kac(a[1])}</p><small data-kaynak>${kac(a[0])}, Elmalılı meali</small>${paylasDugme('Ayet')}</div>`).join('')},
mesaj(){const l=mesajlar();return baslik('sor','Mesajlar')+(l.map(mesajKart).join('')||'<p>Henüz mesaj yok.</p>')}
});
Object.assign(DEVAMAD,{gelisim:'Gelişimim',onemli:'Neden Önemli?',peygamber:'Peygamberimiz',kissa:'Kıssalar',dua:'Günlük Dualar'});

// Mesaj ekranda göründüyse "yeni" etiketi bir sonraki açılışta kalkar
function gelisimCiz(){const s=sayfaAdi();if(s==='mesaj'||s==='ana'||s===''){const l=mesajlar();if(l.length)yaz('mesajg',String(l[0].id))}}
app.addEventListener('click',e=>{const h=e.target.closest('button');if(!h)return;const x=h.dataset;
 if('gorev'in x){let g=jOku('gorev',[]);const b=gunStr();g=g.includes(b)?g.filter(d=>d!==b):[...g,b];jYaz('gorev',g);orucTazele()}
 if(x.ezber){let l=jOku('ezber',[]);l=l.includes(x.ezber)?l.filter(a=>a!==x.ezber):[...l,x.ezber];jYaz('ezber',l);orucTazele()}
 if(x.okudum){let l=jOku('okunan',[]);l=l.includes(x.okudum)?l.filter(a=>a!==x.okudum):[...l,x.okudum];jYaz('okunan',l);orucTazele()}});
app.addEventListener('change',e=>{if(e.target.id==='hv'||e.target.id==='hn'){jYaz('hedef',{v:document.getElementById('hv').value,n:+document.getElementById('hn').value});orucTazele()}});
// Uygulamaya geri dönünce yeni mesajları al
document.addEventListener('visibilitychange',()=>{if(!document.hidden)uzakAl()});
