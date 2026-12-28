// 40 hadis, yanlışları aralıklı tekrar, nafile namazlar

// ---------- Yanlışları tekrar ----------
const ARALIK=[2,4,8]; // gün: her doğru cevapta bir sonraki adım
const yanlislar=()=>jOku('yanlis',{});
const sirasiGelen=()=>Object.entries(yanlislar()).filter(([,v])=>v.g<=gunStr());
function testListesi(konu){
 const soru=([q,v])=>[q,v.o];
 if(konu==='Yanlışlarım'){const l=Object.entries(yanlislar()).sort((a,b)=>a[1].g.localeCompare(b[1].g));return karistir(l.slice(0,7)).map(soru)}
 const taban=karistir(konu==='Karışık'?TEST:KONU[konu]);
 if(konu!=='Karışık')return taban.slice(0,7);
 const geri=karistir(sirasiGelen()).slice(0,3).map(soru),var_=new Set(geri.map(x=>x[0]));
 return karistir([...geri,...taban.filter(x=>!var_.has(x[0]))].slice(0,7))}
function testKaydet(s,dogru){const y=yanlislar(),v=y[s.q];
 if(!dogru)y[s.q]={o:[s.d,...s.o.filter(x=>x!==s.d)],a:0,g:gunStr(-ARALIK[0])};
 else if(v){v.a++;if(v.a>=ARALIK.length)delete y[s.q];else v.g=gunStr(-ARALIK[v.a])}
 else return;
 jYaz('yanlis',y)}
function yanlisKarti(){const n=Object.keys(yanlislar()).length;if(!n)return '';
 return `<div class="kutu"><b>Yanlışlarım: ${n} soru</b><p>${sirasiGelen().length} tanesinin tekrar zamanı geldi. Bilemediğin soru 2 gün sonra yine gelir; üç kez doğru bilince listeden çıkar.</p><button data-konutest="Yanlışlarım">Şimdi tekrar et</button></div>`}

// ---------- Nafile namaz vakitleri ----------
const dk=s=>{const [a,b]=s.split(':').map(Number);return a*60+b};
function nafileVakitleri(){const t=vakitler(gunStr()),yarin=vakitler(gunStr(-1));
 const gece=(dk(yarin[0])+1440-dk(t[4]))%1440;
 return {teheccud:`${dkEkle(yarin[0],-Math.round(gece/3))} – ${yarin[0]}`,kusluk:`${dkEkle(t[1],45)} – ${dkEkle(t[2],-45)}`,evvabin:`${t[4]} akşam namazından sonra, yatsıya (${t[5]}) kadar`}}

Object.assign(SAYFA,{
hadis40(){return baslik('kuran','40 Hadis')+'<p>Kısa, günlük hayata dokunan seçme hadisler.</p>'+HADIS40.map(([b,m,k,o],i)=>acilir(`${i+1}. ${b}`,`<p data-metin>${m}</p><small data-kaynak>${k}</small><p><b>Günlük hayattan:</b> ${o}</p>${paylasDugme('Hadis')}`,'hadis40:'+(i+1))).join('')},
nafile(){const v=nafileVakitleri(),n=(a,z,y)=>acilir(a,`<p><b>Ne zaman:</b> ${z}</p><p><b>Nasıl:</b> ${y}</p>`);
 return baslik('namaz','Nafile Namazlar')+'<p>Farz değildir; gücün yettiğince kılarsın. Önce beş vakit farzı oturt.</p>'+
 n('Teheccüd (gece namazı)',`Yatsıdan sonra, imsaktan önce. En faziletlisi gecenin son üçte biri: bu gece yaklaşık ${v.teheccud}.`,'2 ile 8 rekât, ikişer ikişer kılınır. Uyuyup kalkmak güzeldir.')+
 n('Kuşluk (duhâ)',`Güneş doğduktan sonraki kerahat çıkınca, öğleye yakın kerahate kadar: bugün yaklaşık ${v.kusluk}.`,'2 ile 8 rekât. İlk vaktinde kılınanına işrak namazı da denir.')+
 n('Evvâbîn',v.evvabin+'.','6 rekât (2 rekât da olur), ikişer kılınabilir.')+
 n('Tahiyyetü’l-mescid','Camiye girince, oturmadan (kerahat vakti değilse).','2 rekât.')+
 n('Abdest şükür namazı','Abdest aldıktan sonra (kerahat vakti değilse).','2 rekât.')+
 n('Tövbe namazı','Bir günahtan pişman olunca.','Abdest al, 2 rekât kıl, pişmanlıkla Allah’tan bağışlanma dile ve bırakmaya karar ver.')+
 n('Hâcet namazı','Bir ihtiyacın veya dileğin olunca.','2 veya 4 rekât kıl, ardından hamd ve salavatla dileğini iste.')+
 n('İstihâre','Bir işte kararsız kaldığında.','2 rekât kıl, hayırlı olanı Allah’tan iste. Rüya görmek şart değildir; istişare et ve gönlüne yatanı yap.')+
 n('Tesbih namazı','Kerahat dışında her zaman.','4 rekât. Her rekâtta 75 kez “Sübhânallâhi velhamdülillâhi ve lâ ilâhe illallâhü vallâhü ekber”: Sübhâneke’den sonra 15; Fâtiha ve sureden sonra 10; rükûda 10; doğrulunca 10; birinci secdede 10; iki secde arasında 10; ikinci secdede 10.')+
 '<a class="kutu satir" href="#kerahat">Kerahat vakitleri →</a><small>Vakitler yaklaşık hesaplanır.</small>'}
});

KAPILAR.ogren[2].push(['hadis40','40 Hadis','kuran']);
KAPILAR.ibadet[2].push(['nafile','Nafile Namazlar','namaz']);
GRUPLAR.ogren[0][1].push('hadis40');
GRUPLAR.ibadet[0][1].push('nafile');
Object.assign(ACIKLAMA,{hadis40:'Kısa hadisler ve günlük örnekler',nafile:'Teheccüd, kuşluk, evvâbîn ve diğerleri'});
Object.assign(DEVAMAD,{hadis40:'40 Hadis',nafile:'Nafile Namazlar'});
ARANAN.push('hadis40','nafile');
