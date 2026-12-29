// PrayerCalc.kt'nin birebir karşılığı
// Diyanet temkin süreleri (dakika): imsak, güneş, öğle, ikindi, akşam, yatsı
const TEMKIN=[0,-7,5,4,7,0];
function compute(year,month,day,lat,lon,tz,asrFactor=1){
  const R=d=>d*Math.PI/180, G=r=>r*180/Math.PI, fix=(a,m)=>((a%m)+m)%m;
  let y=year,m=month; if(m<=2){y--;m+=12}
  const a=Math.floor(y/100), b=2-a+Math.floor(a/4);
  const jd=Math.floor(365.25*(y+4716))+Math.floor(30.6001*(m+1))+day+b-1524.5-lon/360;
  const sun=j=>{const d=j-2451545,g=fix(357.529+0.98560028*d,360),q=fix(280.459+0.98564736*d,360),
    l=fix(q+1.915*Math.sin(R(g))+0.020*Math.sin(R(2*g)),360),e=23.439-0.00000036*d,
    ra=G(Math.atan2(Math.cos(R(e))*Math.sin(R(l)),Math.cos(R(l))))/15;
    return{eqt:q/15-fix(ra,24),decl:G(Math.asin(Math.sin(R(e))*Math.sin(R(l))))}};
  const noon=t=>fix(12-sun(jd+t).eqt,24);
  const angle=(an,t,ccw)=>{const dc=sun(jd+t).decl,v=(-Math.sin(R(an))-Math.sin(R(dc))*Math.sin(R(lat)))/(Math.cos(R(dc))*Math.cos(R(lat))),
    h=G(Math.acos(Math.min(1,Math.max(-1,v))))/15;return noon(t)+(ccw?-h:h)};
  const asr=t=>angle(-G(Math.atan(1/(asrFactor+Math.tan(R(Math.abs(lat-sun(jd+t).decl)))))),t,false);
  return [angle(18,5/24,true),angle(0.833,6/24,true),noon(0.5),asr(13/24),angle(0.833,18/24,false),angle(17,18/24,false)]
    .map((h,i)=>{const n=(Math.round(fix(h+tz-lon/15,24)*60)+TEMKIN[i]+1440)%1440;return String(Math.floor(n/60)).padStart(2,"0")+":"+String(n%60).padStart(2,"0")});
}
