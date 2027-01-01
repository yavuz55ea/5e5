// Telefonda oluşan teknik hatalar panele ad ve cihaz bilgisi olmadan düşer (günde en çok 3, aynı hata bir kez).
(function(){
function bildir(m,d,s){try{
 if(location.search.includes('duzenle')||!m||m==='Script error.'||typeof cagir!=='function'||!acik())return;
 const sayfa=location.hash.slice(1).split(/[-=]/)[0]||'ana',dosya=String(d||'').split('/').pop().split(/[?#]/)[0],
  iz=`${m} ${dosya}:${s||0}`.slice(0,300),gun=new Date().toISOString().slice(0,10);
 let k={};try{k=JSON.parse(localStorage.getItem('hatalog'))||{}}catch{}
 if(k.gun!==gun)k={gun,l:[]};
 if(k.l.length>=3||k.l.includes(iz))return;k.l.push(iz);localStorage.setItem('hatalog',JSON.stringify(k));
 cagir('geri_bildirim_gonder',{p_mesaj:`[Teknik hata · sayfa: ${sayfa} · sürüm ${typeof SURUM==='string'?SURUM:'?'}] ${iz}`}).catch(()=>{})}catch{}}
addEventListener('error',e=>bildir(e.message,e.filename,e.lineno));
addEventListener('unhandledrejection',e=>{const r=e.reason;if(r?.name==='TypeError'&&/fetch|network|load/i.test(r.message))return;if(r?.name==='AbortError')return;if(r?.stack)bildir(String(r.message),'',0)});
})();
