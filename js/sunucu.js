async function istek(yol,{govde,yontem='POST',jeton}={}){
  const h={apikey:SUNUCU.key,'Content-Type':'application/json',Prefer:'return=representation'};
  if(jeton)h.Authorization='Bearer '+jeton;
  const r=await fetch(SUNUCU.url.replace(/\/+$/,'')+yol,{method:yontem,headers:h,body:govde?JSON.stringify(govde):undefined}).catch(()=>{throw new Error('İnternet bağlantısı yok ya da sunucu kapalı.')});
  const t=await r.text(),v=t?JSON.parse(t):null;
  if(!r.ok)throw new Error(v?.message||v?.error_description||v?.msg||('Hata '+r.status));
  return v;
}
