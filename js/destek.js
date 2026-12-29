// Ana ekran aile kartı, ilk namaz tebriği, dönüş kapısı, zor anlar, yaşlı modu, hata düğmesi
(function(){
const onizleme=()=>location.search.includes('duzenle');
const yasli=()=>oku('yasli','')==='1';
// Kaç gündür gelmedi
const bugun=gunStr(),sonGiris=oku('songiris',''),donus=sonGiris&&(Date.parse(bugun)-Date.parse(sonGiris))/864e5>=3;
if(!onizleme())yaz('songiris',bugun);
const kildiMi=()=>Object.values(jOku('takip',{})).some(g=>VAKITLER.some(v=>g[v]));
if(kildiMi()&&!oku('ilkkildim',''))yaz('ilkkildim','1');
function aileKarti(){const a=jOku('aile',null),o=jOku('aileozet',null);
 if(!a)return '<div class="kutu ailekart" id="ailekart"><b>Ailece Namaz</b><p>Ailenle ortak hedef koyun, birbirinizi çağırın.</p><a class="kutu satir" href="#aile">Aile grubu kur</a><a class="kutu satir" href="#aile">Davet koduyla katıl</a></div>';
 const c=o?.cagri,taze=c&&o.zaman&&c.dk+(Date.now()-o.zaman)/6e4<30;
 return `<div class="kutu ailekart" id="ailekart"><b>${kac(o?.ad||'Ailem')}</b>${taze?`<p><b>${kac(c.rumuz)}: “${kac(c.vakit)} namazını kılıyorum, gel.”</b></p>`:''}${o?`<p>Bu hafta <b>${o.toplam}</b> / ${o.hedef} vakit</p><div class="cubuk2"><b style="width:${Math.min(100,o.toplam/o.hedef*100)}%"></b></div><small>${o.uyeler.map(kac).join(', ')}</small>`:''}<a class="kutu satir" href="#aile">Aile sayfasını aç</a></div>`}
window.aileKartCiz=()=>{const k=document.getElementById('ailekart');if(k)k.outerHTML=aileKarti()};
const donusKarti=()=>donus?'<div class="kutu"><b>Tekrar hoş geldin</b><p>Ara vermek olur. Kapı açık; bugün tek bir vakitle başlamak yeter.</p><a class="kutu satir" href="#takip">Bugünün bir vaktini işaretle</a><a class="kutu satir" href="#isteksiz">Canım istemiyor</a></div>':'';
const eskiAna=SAYFA.ana;
SAYFA.ana=function(){
 if(yasli()&&oku('amac','')!=='arastiriyor')return `<div class="ust"><h1>5e5</h1><span><a class="kutu" href="#ayar">Ayarlar</a></span></div>${donusKarti()}<div class="kutu yaninda" id="sonraki"></div><div class="yaslidugme"><a class="kutu" href="#namaz">${simge('namaz')} Namaz nasıl kılınır</a><a class="kutu" href="#takip">${simge('farz')} Kıldım</a><a class="kutu" href="#aile">${simge('ahlak')} Ailem</a><a class="kutu" href="#kuran">${simge('kuran')} Kur’an</a></div>`+aileKarti();
 let h=eskiAna.call(this);const ek=donusKarti()+aileKarti(),i=h.indexOf('<div class="kutu"><b>Bugünün görevi');
 return i<0?h+ek:h.slice(0,i)+ek+h.slice(i)};
// İlk namaz tebriği
app.addEventListener('click',e=>{if(!e.target.closest('[data-vakit]'))return;setTimeout(()=>{if(oku('ilkkildim','')||!kildiMi())return;yaz('ilkkildim','1');
 app.insertAdjacentHTML('afterbegin','<div class="kutu kutlama" role="status"><b>Maşallah, ilk vaktini işaretledin! 🌱</b><p>Allah kabul etsin. Küçük ve devamlı olan güzeldir. “Allah’ım, beni namazı devamlı kılanlardan eyle.” diye dua edebilirsin.</p></div>');scrollTo(0,0)},50)});
// Sabah alarmı: imsaktan 20 dakika sonra
const sabahSaati=()=>{const [s,d]=vakitler(gunStr(-1))[0].split(':').map(Number),t=s*60+d+20;return [Math.floor(t/60)%24,t%60]};
const iki=n=>String(n).padStart(2,'0');
const HADISSEC=()=>HADIS40[Math.floor(Date.now()/864e5)%HADIS40.length];
Object.assign(SAYFA,{
sabah(){const [s,d]=sabahSaati();return baslik('yildiz','Sabah Alarmı')+`<div class="kutu"><p>Yarın imsak ${vakitler(gunStr(-1))[0]}, güneş ${vakitler(gunStr(-1))[1]}. Önerilen alarm: <b>${iki(s)}:${iki(d)}</b></p>${window.BESAndroid?.alarmSaat?'<button type="button" data-alarm>Sabah alarmını kur</button><p id="alarmbilgi" role="status"></p>':'<p>Site alarm kuramaz. Telefonunun saat uygulamasında bu saate alarm kur.</p>'}</div><ul><li>Yatmadan abdest al, erken yat.</li><li>Telefonu yataktan uzağa koy.</li><li>Ailenden birine “beni de kaldır” de.</li></ul>`},
mektup(){return baslik('ahlak','Kendime Mektup')+`<p>“Neden başladım?” Zorlandığın gün sana gösterilir. Yalnız bu cihazda durur.</p><textarea id="mektup" rows="8" maxlength="2000" aria-label="Kendime mektup">${kac(oku('mektup',''))}</textarea><button type="button" data-mektup>Kaydet</button><p id="mbilgi" role="status"></p>`},
isteksiz(){const[b,m,k]=HADISSEC(),mk=oku('mektup','');return baslik('ahlak','Canım kılmak istemiyor')+'<p>Bunu yaşamak seni kötü biri yapmaz. Bazen küçük bir adım kapıyı açar.</p><div class="kutu"><b>Şimdi yalnız şunu yap</b><ol><li>Kalk ve abdest al. Sadece abdest.</li><li>Seccadeyi ser.</li><li>Yalnız farzı kıl; sünnetleri sonra eklersin.</li></ol></div>'+
 `<div class="kutu"><b>${kac(b)}</b><p>${kac(m)}</p><small>${kac(k)}</small></div><div class="kutu"><b>Dua</b><p>“Allah’ım, seni anmak, sana şükretmek ve sana güzel ibadet etmek için bana yardım et.”</p><small>Ebû Dâvûd, Vitir</small></div>`+
 (mk?`<div class="kutu"><b>Sen yazmıştın</b><p style="white-space:pre-line">${kac(mk)}</p></div>`:'<a class="kutu satir" href="#mektup">Kendine bir mektup yaz</a>')+'<a class="kutu satir" href="#aile">Ailene “birlikte kılalım” de</a><small>Günlerdir hiçbir şeyden tat almıyorsan güvendiğin biriyle veya bir uzmanla konuşmak iyi gelir.</small>'},
okulda(){return baslik('namaz','Okulda ve İşte Namaz')+[['Vakti planla','Sabah çıkmadan o günün öğle ve ikindi vaktine bak; hangi arada kılacağını belirle. Kışın vakitler sıkışıktır.'],['Abdest','Lavaboda alınır. Evden abdestli çık. Mest giydiysen üzerine mesh edebilirsin (mukim için 24 saat).'],['Yer','Temiz olan her yerde kılınır. Mescit yoksa boş bir sınıf, oda veya temiz bir köşe yeter. Yanında küçük bir seccade taşı.'],['İzin istemek','Açık ve kibarca söyle: “Namaz için birkaç dakika ara verebilir miyim?” Farz genellikle 5 dakika sürer.'],['Vaktim dar','Önce farzı kıl.'],['Kılamadıysan','Vakti geçen farzı ve vitri ilk fırsatta kaza et. Hanefî mezhebinde yolculuk veya iş için namazlar birleştirilmez.'],['Sandalyede','Ayakta durabiliyor ve secde edebiliyorsan sandalyede kılınmaz. Sağlık mazereti olan oturarak kılabilir.']].map(([b,m])=>`<div class="kutu"><b>${b}</b><p>${m}</p></div>`).join('')},
vesvese(){return baslik('abdest','Vesvese Yardımı')+'<div class="kutu"><b>Kural: Kesin bilgi şüpheyle bozulmaz.</b><p>Abdest aldığını biliyor, bozulduğundan emin değilsen abdestlisin. Abdest bozduğunu biliyor, sonra aldığından emin değilsen abdestsizsin.</p></div><div class="kutu"><p>Peygamberimiz, namazda abdestinin bozulup bozulmadığından şüphelenen kimsenin ses duymadıkça veya koku almadıkça namazı bırakmamasını söylemiştir.</p><small>Buhârî, Vudû; Müslim, Hayz</small></div>'+
 [['Tekrar tekrar yıkıyorum','Her organı en çok üç kez yıka ve geç. “Acaba oldu mu?” diye geri dönme.'],['Kaç rekât kıldım?','Sık oluyorsa kanaatine göre davran; kanaatin yoksa az olanı esas al ve sonunda sehiv secdesi yap.'],['Kötü düşünceler geliyor','İstemeden gelen düşünceden sorumlu değilsin. Aldırma, işine devam et.']].map(([b,m])=>`<div class="kutu"><b>${b}</b><p>${m}</p></div>`).join('')+'<div class="kutu">Bu takıntı günlük hayatını zorlaştırıyorsa bir psikiyatriste veya psikoloğa görünmek dine aykırı değildir; tedavisi vardır.</div>'}
});
Object.assign(DEVAMAD,{okulda:'Okulda ve İşte Namaz',vesvese:'Vesvese Yardımı'});
app.addEventListener('click',e=>{const d=e.target.closest('button');if(!d)return;
 if('mektup'in d.dataset){yaz('mektup',document.getElementById('mektup').value);document.getElementById('mbilgi').textContent='Kaydedildi.'}
 if('alarm'in d.dataset){const[s,dk]=sabahSaati();try{BESAndroid.alarmSaat(s,dk);document.getElementById('alarmbilgi').textContent='Saat uygulaması açıldı; alarmı orada kontrol et.'}catch{document.getElementById('alarmbilgi').textContent='Alarm kurulamadı.'}}
 if('yasli'in d.dataset){const y=!yasli();yaz('yasli',y?'1':'');yaz('buyuk',y?'1':'');document.documentElement.classList.toggle('yasli',y);ciz()}
 if('hatagonder'in d.dataset){const k=d.closest('details'),t=k.querySelector('textarea').value.trim(),b=k.querySelector('p');if(!t)return b.textContent='Kısaca ne yanlış, yaz.';d.disabled=true;
  cagir('geri_bildirim_gonder',{p_mesaj:`[Hata · sayfa: ${location.hash.slice(1)||'ana'} · sürüm ${SURUM}] ${t}`.slice(0,1000)}).then(()=>{b.textContent='Teşekkürler, ulaştı.';k.querySelector('textarea').value=''}).catch(x=>{b.textContent=x.message}).finally(()=>d.disabled=false)}});
// Sayfa altı ekleri
function ekler(){if(!oku('tanisma',''))return;const s=sayfaAdi()||'ana';
 if(s==='ayar'&&!document.getElementById('yaslikutu'))app.insertAdjacentHTML('beforeend',`<div class="kutu" id="yaslikutu"><b>Yaşlı modu</b><p><small>Çok büyük yazı ve düğmeler; ana ekranda yalnız vakit, namaz ve aile.</small></p><button type="button" data-yasli aria-pressed="${yasli()}">${yasli()?'✓ Açık':'Aç'}</button></div>`);
 if(acik()&&!['ana','geribildirim','sor','aile','ayar',''].includes(s)&&!document.getElementById('hatakutu')&&!app.querySelector('.tanit'))app.insertAdjacentHTML('beforeend','<details id="hatakutu"><summary>Bu sayfada hata var</summary><textarea rows="3" maxlength="800" aria-label="Hatayı anlat" placeholder="Ne yanlış veya eksik?"></textarea><button type="button" data-hatagonder>Gönder</button><p role="status"></p></details>')}
let bekle=0;new MutationObserver(()=>{clearTimeout(bekle);bekle=setTimeout(ekler,80)}).observe(app,{childList:true});
document.documentElement.classList.toggle('yasli',yasli());
if(!location.hash||location.hash==='#ana'){ciz()}else ekler();
})();
