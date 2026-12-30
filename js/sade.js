// Sadeleştirme: Ayarlar başlıklar altında kapalı durur, Namaz tek girişten açılır
(function(){
const acik=new Set();
function ayarTopla(){if(sayfaAdi()!=='ayar')return;const h1=app.querySelector('h1');if(!h1)return;
 let kume=null;
 for(const n of [...app.children].slice([...app.children].indexOf(h1)+1)){
  if(n.classList.contains('ayargrup')){kume=null;continue}
  const baslik=n.tagName==='H2'?n.textContent:n.id==='yaslikutu'?'Yaşlı modu':n.id==='saymakutu'?'Kullanım sayımı':n.matches('a.satir')?'':null;
  if(baslik){kume=document.createElement('details');kume.className='ayargrup';kume.open=acik.has(baslik);const s=document.createElement('summary');s.textContent=baslik;kume.append(s);
   kume.addEventListener('toggle',function(){this.open?acik.add(baslik):acik.delete(baslik)});n.before(kume);if(n.tagName!=='H2')kume.append(n);else n.remove();continue}
  if(baslik===''){kume=null;continue}
  if(kume)kume.append(n)}}
let z;const planla=()=>{clearTimeout(z);z=setTimeout(ayarTopla,150)};
{const eski=yeniCiz;yeniCiz=function(){eski();planla();
 const s=sayfaAdi();if(s==='namaz'||s==='tamnamaz')app.querySelector('h1')?.insertAdjacentHTML('afterend',`<div class="sekme"><a class="kutu" href="#tamnamaz"${s==='tamnamaz'?' aria-current="page"':''}>Şartlarıyla</a><a class="kutu" href="#namaz"${s==='namaz'?' aria-current="page"':''}>Resimli</a></div>`)}}
addEventListener('hashchange',planla);addEventListener('load',planla);
const g=GRUPLAR.ogren.find(x=>x[0]==='Namaza başlangıç');if(g)g[1]=g[1].filter(x=>x!=='namaz');
const t=KAPILAR.ogren[2].find(x=>x[0]==='tamnamaz');if(t)t[1]='Namaz';ACIKLAMA.tamnamaz='Şartları, kılınışı, resimli anlatım';
})();
