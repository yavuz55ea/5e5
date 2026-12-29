// Telefonda şifreleme (AES-GCM). Anahtar sunucuya gönderilmez.
const SIFRE=(()=>{const enc=new TextEncoder(),dec=new TextDecoder();
 const b64=u=>{let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode(...u.subarray(i,i+32768));return btoa(s)};
 const ub64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
 const hex=u=>[...u].map(x=>x.toString(16).padStart(2,'0')).join('');
 const rastgele=n=>crypto.getRandomValues(new Uint8Array(n));
 const ozet=async m=>new Uint8Array(await crypto.subtle.digest('SHA-256',enc.encode(m)));
 const anahtar=ham=>crypto.subtle.importKey('raw',ham,'AES-GCM',false,['encrypt','decrypt']);
 const sifrele=async(ham,metin)=>{const iv=rastgele(12),c=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},await anahtar(ham),enc.encode(metin))),t=new Uint8Array(12+c.length);t.set(iv);t.set(c,12);return b64(t)};
 const coz=async(ham,veri)=>{const t=ub64(veri);return dec.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:t.subarray(0,12)},await anahtar(ham),t.subarray(12)))};
 // Kurtarma kodu: karışan harfler (O/0, I/1) yok
 const HARF='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
 const kodUret=()=>[...rastgele(16)].map(x=>HARF[x&31]).join('').match(/.{4}/g).join('-');
 const kodSade=k=>String(k).toUpperCase().replace(/[^A-Z0-9]/g,'');
 return{var_:!!globalThis.crypto?.subtle,sifrele,coz,hex,rastgele,kodUret,kodSade,
  hexten:h=>Uint8Array.from(h.match(/../g),x=>parseInt(x,16)),
  kimlik:async k=>hex(await ozet('5e5-kimlik:'+kodSade(k))),
  yedekAnahtar:k=>ozet('5e5-anahtar:'+kodSade(k))}})();
