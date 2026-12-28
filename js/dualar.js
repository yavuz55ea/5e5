// Namazda söylenenlerin Türkçe okunuşu.
const D={
 tekbir:['Tekbir','Allâhu ekber'],
 subhaneke:['Sübhâneke','Sübhânekellâhümme ve bi hamdik, ve tebârakesmük, ve teâlâ ceddük, ve lâ ilâhe ğayruk.'],
 euzu:['Eûzü ve Besmele','Eûzü billâhi mineş-şeytânir-racîm. Bismillâhir-rahmânir-rahîm.'],
 fatiha:['Fâtiha','Elhamdü lillâhi rabbil-âlemîn. Er-rahmânir-rahîm. Mâliki yevmid-dîn. İyyâke na’büdü ve iyyâke nesteîn. İhdinas-sırâtal-müstakîm. Sırâtallezîne en’amte aleyhim, ğayril-mağdûbi aleyhim veled-dâllîn. (Âmin)'],
 ihlas:['İhlâs (kısa bir sure)','Kul hüvellâhü ehad. Allâhüs-samed. Lem yelid ve lem yûled. Ve lem yekün lehû küfüven ehad.'],
 ruku:['Rükû tesbihi (3 kez)','Sübhâne Rabbiyel-azîm'],
 semi:['Doğrulurken','Semi’allâhü limen hamideh'],
 hamd:['Ayakta','Rabbenâ lekel-hamd'],
 secde:['Secde tesbihi (her secdede 3 kez)','Sübhâne Rabbiyel-a’lâ'],
 tahiyyat:['Ettehiyyâtü','Ettehiyyâtü lillâhi ves-salevâtü vet-tayyibât. Es-selâmü aleyke eyyühen-nebiyyü ve rahmetullâhi ve berakâtüh. Es-selâmü aleynâ ve alâ ibâdillâhis-sâlihîn. Eşhedü en lâ ilâhe illallâh ve eşhedü enne Muhammeden abdühû ve rasûlüh.'],
 salli:['Allâhümme salli','Allâhümme salli alâ Muhammedin ve alâ âli Muhammed. Kemâ salleyte alâ İbrâhîme ve alâ âli İbrâhîm. İnneke hamîdün mecîd.'],
 barik:['Allâhümme bârik','Allâhümme bârik alâ Muhammedin ve alâ âli Muhammed. Kemâ bârekte alâ İbrâhîme ve alâ âli İbrâhîm. İnneke hamîdün mecîd.'],
 atina:['Rabbenâ âtinâ','Rabbenâ âtinâ fid-dünyâ haseneten ve fil-âhirati haseneten ve kınâ azâben-nâr.'],
 ighfir:['Rabbenağfirlî','Rabbenâğfirlî ve li-vâlideyye ve lil-mü’minîne yevme yekûmül-hisâb.'],
 selam:['Selam (sağa ve sola)','Es-selâmü aleyküm ve rahmetullâh']
};
// "İki rekâtlık namaz" adımlarının sırasıyla
const SOZLER=[[],['tekbir'],[],['subhaneke','euzu','fatiha'],['ihlas'],['tekbir','ruku'],['semi','hamd'],['tekbir','secde'],['fatiha','ihlas'],['tekbir'],['tahiyyat','salli','barik','atina','ighfir'],['selam']];
const soz=a=>a.map(x=>`<p><b>${D[x][0]}:</b></p>${window.ARAPCA?.[x]?`<div class="ar">${ARAPCA[x]}</div>`:''}<p>${D[x][1]}</p>`).join('');
