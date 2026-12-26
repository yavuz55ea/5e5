// Android uygulamasında dosya indirme: blob bağlantılarını telefona kaydettirir
if(window.BESAndroid){window.BES_APK=true;
 document.addEventListener('click',e=>{const a=e.target.closest?.('a[download]');if(!a||!a.href.startsWith('blob:'))return;e.preventDefault();
  const ad=a.download;fetch(a.href).then(r=>r.blob()).then(b=>{const o=new FileReader();o.onload=()=>BESAndroid.kaydet(ad,b.type||'application/octet-stream',o.result.split(',')[1]||'');o.readAsDataURL(b)})},true)}
