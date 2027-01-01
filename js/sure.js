// Görünür geçen süre saniye saniye birikir: kısa girişler, yeniden yüklemeler ve internetsiz anlar kaybolmaz.
(function(){
const say=k=>+localStorage.getItem(k)||0,koy=(k,v)=>localStorage.setItem(k,v);
let son=Date.now();
function biriktir(gizleniyor){const s=Date.now(),f=Math.min(15,Math.max(0,(s-son)/1000));son=s;
 if((document.hidden&&!gizleniyor)||location.search.includes('duzenle')||localStorage.getItem('sayma')==='1')return;
 let n=say('saniye')+f;
 while(n>=60){n-=60;for(const k of ['dakika','bek_a','bek_k'])koy(k,k==='dakika'?say(k)+1:Math.min(600,say(k)+1))}
 koy('saniye',n.toFixed(1))}
setInterval(()=>biriktir(),5000);
document.addEventListener('visibilitychange',()=>{if(document.hidden)biriktir(true);else son=Date.now()});
addEventListener('pagehide',()=>{if(!document.hidden)biriktir()});
})();
