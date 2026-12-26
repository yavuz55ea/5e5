// Giyimli kadın ve erkek figürleri (200x200). k: kadın mı
const CIZGI='#3a2a22',TEN='#f0c39b';
const renk=k=>k?{elbise:'#a8577a',koyu:'#8c4263',ortu:'#e7b7c8',alt:'#8c4263'}:{elbise:'#4f8a83',koyu:'#3b6e68',ortu:'#f7f3e8',alt:'#3f4a5c'};
// kalın, kenar çizgili uzuv
const uzuv=(d,r,g)=>`<path d="${d}" fill="none" stroke="${CIZGI}" stroke-width="${g+4}"/><path d="${d}" fill="none" stroke="${r}" stroke-width="${g}"/>`;
const sekil=(d,r)=>`<path d="${d}" fill="${r}" stroke="${CIZGI}" stroke-width="2"/>`;
const el=(x,y)=>`<circle cx="${x}" cy="${y}" r="7" fill="${TEN}" stroke="${CIZGI}" stroke-width="2"/>`;
const yer=`<path d="M12 186 C60 183 130 189 188 185" fill="none" stroke="#2f7d62" stroke-width="7"/>`;
const damla=(...p)=>p.map(([x,y])=>sekil(`M${x} ${y} C${x-3} ${y+6} ${x-6} ${y+9} ${x-5} ${y+13} C${x-3} ${y+18} ${x+5} ${y+17} ${x+5} ${y+12} C${x+5} ${y+8} ${x+2} ${y+5} ${x} ${y}`,'#6fc3ea')).join('');

// önden baş
function onBas(k,x,y){const c=renk(k);
 const yuz=`<ellipse cx="${x}" cy="${y}" rx="14" ry="16" fill="${TEN}" stroke="${CIZGI}" stroke-width="2"/><g fill="none" stroke="${CIZGI}" stroke-width="2"><path d="M${x-8} ${y-2} q3 2 6 0 M${x+2} ${y-2} q3 2 6 0 M${x-4} ${y+8} q4 3 8 0"/></g>`;
 if(k)return sekil(`M${x} ${y-25} C${x+24} ${y-24} ${x+22} ${y+6} ${x+32} ${y+36} C${x+12} ${y+46} ${x-12} ${y+46} ${x-32} ${y+36} C${x-22} ${y+6} ${x-24} ${y-24} ${x} ${y-25}Z`,c.ortu)+yuz;
 return yuz+sekil(`M${x-15} ${y-6} C${x-15} ${y-24} ${x+15} ${y-24} ${x+15} ${y-6} C${x+5} ${y-11} ${x-5} ${y-11} ${x-15} ${y-6}Z`,c.ortu)+sekil(`M${x-13} ${y+5} C${x-11} ${y+25} ${x+11} ${y+25} ${x+13} ${y+5} C${x+6} ${y+16} ${x-6} ${y+16} ${x-13} ${y+5}Z`,'#4a342a');
}
const onGovde=k=>k?sekil('M82 66 C76 100 68 145 62 180 C85 185 115 185 138 180 C132 145 124 100 118 66Z',renk(k).elbise)
 :uzuv('M88 130 L86 178',renk(k).alt,16)+uzuv('M112 130 L114 178',renk(k).alt,16)+sekil('M78 66 C76 95 76 125 74 148 C92 152 108 152 126 148 C124 125 124 95 122 66Z',renk(k).elbise);
// kollar: [dirsek, el] sol ve sağ
const kol=(k,o,d,omuz=k?[84,74,116,74]:[80,74,120,74])=>uzuv(`M${omuz[0]} ${omuz[1]} L${o[0]} ${o[1]} L${o[2]} ${o[3]}`,renk(k).koyu,13)+uzuv(`M${omuz[2]} ${omuz[3]} L${d[0]} ${d[1]} L${d[2]} ${d[3]}`,renk(k).koyu,13)+el(o[2],o[3])+el(d[2],d[3]);
const ayaklar=`<g fill="${TEN}" stroke="${CIZGI}" stroke-width="2"><ellipse cx="84" cy="182" rx="10" ry="5"/><ellipse cx="116" cy="182" rx="10" ry="5"/></g>`;
const on=(k,o,d,ek='')=>yer+onGovde(k)+ayaklar+onBas(k,100,42)+kol(k,o,d)+ek;

// yandan (sağa bakan) baş
function yanBas(k,x,y,a=0){const c=renk(k);return `<g transform="rotate(${a} ${x} ${y})">`+(k
 ?sekil(`M${x-2} ${y-21} C${x+16} ${y-21} ${x+20} ${y-8} ${x+17} ${y} L${x+10} ${y+22} C${x-4} ${y+30} ${x-18} ${y+30} ${x-26} ${y+22} C${x-16} ${y+8} ${x-22} ${y-20} ${x-2} ${y-21}Z`,c.ortu)+sekil(`M${x+2} ${y-12} C${x+16} ${y-12} ${x+16} ${y+13} ${x+3} ${y+13} C${x-5} ${y+10} ${x-5} ${y-9} ${x+2} ${y-12}Z`,TEN)
 :`<circle cx="${x}" cy="${y}" r="15" fill="${TEN}" stroke="${CIZGI}" stroke-width="2"/>`+sekil(`M${x-15} ${y-3} C${x-16} ${y-23} ${x+16} ${y-23} ${x+15} ${y-6} C${x+4} ${y-10} ${x-6} ${y-8} ${x-15} ${y-3}Z`,c.ortu)+sekil(`M${x+2} ${y+6} C${x+6} ${y+10} ${x+11} ${y+9} ${x+14} ${y+6} C${x+14} ${y+20} ${x+2} ${y+20} ${x-4} ${y+10}Z`,'#4a342a'))
 +`<path d="M${x+6} ${y-2} q3 2 5 0" fill="none" stroke="${CIZGI}" stroke-width="2"/></g>`}
const ayakYan=(x,y)=>`<ellipse cx="${x}" cy="${y}" rx="11" ry="5" fill="${TEN}" stroke="${CIZGI}" stroke-width="2"/>`;
const ruku=k=>{const c=renk(k);return yer+(k
 ?sekil('M66 108 C58 135 62 165 58 182 L100 182 C96 160 92 135 90 112Z',c.elbise)+uzuv('M76 112 L134 92',c.elbise,30)+uzuv('M128 94 L112 122 L94 138',c.koyu,11)+el(94,139)+yanBas(k,152,84,8)
 :uzuv('M72 100 L78 178',c.alt,18)+uzuv('M70 100 L140 98',c.elbise,28)+uzuv('M132 100 L108 122 L84 138',c.koyu,11)+el(83,139)+yanBas(k,161,96,6))+ayakYan(k?88:88,182)};
const secde=k=>{const c=renk(k);return yer+(k
 ?ayakYan(46,178)+uzuv('M60 176 L116 174',c.alt,18)+uzuv('M62 162 C80 135 112 145 138 166',c.elbise,34)+uzuv('M128 166 L122 176 L144 178',c.koyu,11)+el(146,178)+yanBas(k,160,162,62)
 :ayakYan(40,180)+uzuv('M48 178 L104 176',c.alt,15)+uzuv('M104 176 L74 132',c.alt,18)+uzuv('M74 130 L138 160',c.elbise,27)+uzuv('M130 156 L122 142 L150 178',c.koyu,10)+el(151,178)+yanBas(k,160,166,60))};
const otur=k=>{const c=renk(k);return yer+(k?ayakYan(128,178)+ayakYan(142,170):ayakYan(58,178))
 +(k?sekil('M76 130 C60 150 56 172 70 182 L146 182 C156 170 140 156 112 156 L108 128Z',c.elbise):uzuv('M86 156 L134 166',c.alt,22)+uzuv('M134 172 L78 176',c.alt,15))
 +uzuv('M90 154 L92 96',c.elbise,k?34:28)+uzuv('M92 96 L96 130 L126 154',c.koyu,11)+el(128,155)+yanBas(k,94,66)};

const bagla=k=>k?on(k,[70,104,108,96],[130,104,92,98]):on(k,[68,104,110,122],[132,104,90,124]);
const ayakta=k=>on(k,[72,108,74,140],[128,108,126,140]);
const tekbir=k=>k?on(k,[66,106,64,80],[134,106,136,80]):on(k,[56,88,68,44],[144,88,132,44]);
const NAMAZ=[ayakta,tekbir,bagla,bagla,bagla,ruku,ayakta,secde,bagla,otur,otur,
 k=>on(k,[72,108,74,140],[128,108,126,140],`<path d="M128 26 C148 28 156 44 150 58 M150 58 L142 49 M150 58 L156 47" fill="none" stroke="#2f7d62" stroke-width="5"/>`)];

// abdest: belden yukarı, büyük
const ust=(k,o,d,ek='')=>`<g transform="translate(-50 -8) scale(1.5)">`+sekil(k?'M80 68 C74 90 72 112 70 140 L130 140 C128 112 126 90 120 68Z':'M76 68 C74 90 76 112 74 140 L126 140 C124 112 126 90 124 68Z',renk(k).elbise)+onBas(k,100,42)+kol(k,o,d)+`</g>`+ek;
const ABDEST=[
 k=>ust(k,[74,110,97,92],[128,108,106,94]),
 k=>ust(k,[70,108,94,112],[130,108,106,112],damla([92,184],[108,170])+sekil('M86 120 L114 120 L114 130 L106 130 L106 136 L94 136 L94 130 L86 130Z','#c9d2d6')),
 k=>ust(k,[72,112,76,128],[130,98,106,54],damla([132,82])),
 k=>ust(k,[72,112,76,128],[132,94,104,47],damla([134,70])),
 k=>ust(k,[60,88,86,40],[140,88,114,40],damla([30,36],[170,36],[44,70],[156,70])),
 k=>ust(k,[70,108,112,100],[136,104,142,66],`<path d="M150 70 L166 92" stroke="#6fc3ea" stroke-width="6"/>`+damla([150,100],[172,108])),
 k=>ust(k,[72,112,76,128],[144,62,104,18],`<path d="M78 14 C90 2 112 2 126 12 M126 12 L114 12 M126 12 L124 2" fill="none" stroke="#2f7d62" stroke-width="5"/>`),
 k=>ust(k,[52,82,80,46],[148,82,120,46],damla([28,62],[172,62])),
 k=>{const c=renk(k);return yer+sekil('M40 150 L104 150 L104 164 L40 164Z','#b58a5c')+uzuv('M52 166 L52 182 M94 166 L94 182','#b58a5c',7)+uzuv('M70 144 L118 138 L120 176',k?c.elbise:c.alt,18)+ayakYan(128,180)+uzuv('M70 146 L78 92',c.elbise,k?34:28)+uzuv('M80 92 L112 124 L122 160',c.koyu,12)+el(124,166)+yanBas(k,86,62,18)+damla([148,150],[162,164],[106,162])},
 k=>on(k,[72,108,74,140],[128,108,126,140],`<circle cx="166" cy="40" r="22" fill="#2f7d62"/><path d="M155 40 L163 49 L178 31" fill="none" stroke="#fff" stroke-width="6"/>`)];
const resim=s=>`<svg class="cizim" viewBox="0 0 200 200" role="img" aria-label="Adımın çizimi" stroke-linecap="round" stroke-linejoin="round">${s}</svg>`;
