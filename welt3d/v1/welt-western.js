/* Welt: Wilder Westen (Kennwort western). Fest, gehostet. Enthält nur Daten und Bauanleitungen; die Engine (engine.js) ruft weltBauen() auf. */
/* 28. Welt (begonnen 18.12.2026). Orteliste von der Lehrkraft freigegeben; Entwurf entwuerfe/western-karte.py, Daten mit entwuerfe/western-nach-js.py. Sieben Gebiete: Ankunft (AN), Westernstadt (ST), Eisenbahn (EB), Ranch (RA), Goldrausch (GO), Indigene Völker (VO), Wildnis (WI); Gebietsteile in quellen/western-teile/*.js (einsetzen mit werkzeuge/_western_teile.py). */
/* Schilder: keine Hinweisschilder; keine runden orangen Zahlen (so sehen die Rätsel-Schilder aus). */
const SCHILDER=['Ausgang','Geschafft!'];
const WEGMAX=0;
const MASKOTTCHEN='Maultier Molly';
const WELTORT='im Wilden Westen';
const START={x:0,z:172};
const VERTEXFARBEN=true,MERGEZELLE=75,FERNBESUCHER=60,FERNLEBEN=62;
const ZOOMMAX=45;
/* Sammelstücke: 25 mögliche Verstecke der 5 Edelsteine (mit werkzeuge/_verstecke.js gesucht und geprüft) */
const SAMMELPOOL=[
  {x:-7,z:196,ort:'Holztor mit Wagenrädern'},
  {x:184,z:-213,ort:'Adlerfelsen'},
  {x:-144,z:-141,ort:'Platz der Zeichensprache'},
  {x:89,z:-8,ort:'Goldwasch-Bach'},
  {x:-191,z:82,ort:'Longhorn-Weide'},
  {x:176,z:159,ort:'Präriehund-Kolonie'},
  {x:29,z:-198,ort:'Heutiges Kulturzentrum mit Tanzplatz'},
  {x:-78,z:-12,ort:'Furt mit Seilfähre'},
  {x:-38,z:95,ort:'Limonaden-Saloon'},
  {x:-180,z:-37,ort:'Mustangs'},
  {x:-108,z:175,ort:'Pferdekoppel mit Fohlen'},
  {x:69,z:132,ort:'Wasserturm'},
  {x:132,z:65,ort:'Verlassene Stadt'},
  {x:177,z:-130,ort:'Canyon mit Hängebrücke'},
  {x:110,z:-87,ort:'Hohe Holzbrücke'},
  {x:-43,z:-80,ort:'Bisonherde'},
  {x:22,z:55,ort:'Telegrafenamt'},
  {x:149,z:-28,ort:'Goldmine mit Loren'},
  {x:-200,z:143,ort:'Reitplatz mit Fässern'},
  {x:77,z:-160,ort:'Pueblo aus Lehm'},
  {x:-53,z:160,ort:'Postkutschen-Station'},
  {x:-94,z:89,ort:'Sattlerei'},
  {x:15,z:138,ort:'Gemischtwarenladen'},
  {x:-17,z:-174,ort:'Plankenhaus mit Totempfählen'},
  {x:-94,z:-81,ort:'Langhaus der Haudenosaunee'}
];
const BEREICHE={
  eingang:{name:'Holztor mit Wagenrädern',x:0,z:184,plaetze:[]}
};
/* 47 Orte in 7 Gebieten (t = Seite des Eingangs: S, N, O, W; geb = Gebiet) */
const EXTRAZONEN=[
  {name:'Postkutschen-Station',x:-42,z:160,r:13,t:'S',geb:'AN'},{name:'Planwagen-Kreis mit Lagerfeuer',x:44,z:162,r:14,t:'S',geb:'AN'},{name:'Aussichtsfelsen mit Fernrohr',x:88,z:168,r:12,t:'S',geb:'AN'},
  {name:'Sheriff-Büro',x:-25,z:132,r:11,t:'O',geb:'ST'},{name:'Gemischtwarenladen',x:24,z:130,r:11,t:'W',geb:'ST'},{name:'Limonaden-Saloon',x:-27,z:100,r:13,t:'O',geb:'ST'},{name:'Hotel mit Balkon',x:28,z:98,r:13,t:'W',geb:'ST'},{name:'Bank mit Tresor',x:-25,z:68,r:11,t:'O',geb:'ST'},{name:'Telegrafenamt',x:25,z:66,r:11,t:'W',geb:'ST'},{name:'Arztpraxis mit Apotheke',x:-62,z:120,r:11,t:'N',geb:'ST'},{name:'Zeitungsdruckerei',x:-62,z:88,r:11,t:'S',geb:'ST'},{name:'Hufschmiede',x:-62,z:56,r:12,t:'S',geb:'ST'},{name:'Dorfschule mit Glocke',x:-4,z:34,r:13,t:'N',geb:'ST'},
  {name:'Bahnhof mit Dampfzug',x:66,z:91,r:14,t:'W',geb:'EB'},{name:'Wasserturm',x:71,z:123,r:10,t:'N',geb:'EB'},{name:'Hohe Holzbrücke',x:120,z:-96,r:12,t:'W',geb:'EB'},{name:'Gleisbaustelle',x:160,z:110,r:13,t:'W',geb:'EB'},{name:'Draisinen-Strecke',x:112,z:104,r:13,t:'W',geb:'EB'},
  {name:'Ranchhaus mit Windrad',x:-110,z:122,r:15,t:'S',geb:'RA'},{name:'Pferdekoppel mit Fohlen',x:-100,z:164,r:14,t:'W',geb:'RA'},{name:'Longhorn-Weide',x:-182,z:98,r:16,t:'W',geb:'RA'},{name:'Lasso-Übungsplatz',x:-144,z:158,r:12,t:'S',geb:'RA'},{name:'Reitplatz mit Fässern',x:-186,z:152,r:14,t:'O',geb:'RA'},{name:'Küchenwagen der Cowboys',x:-144,z:92,r:12,t:'W',geb:'RA'},{name:'Sattlerei',x:-102,z:82,r:11,t:'S',geb:'RA'},
  {name:'Goldwasch-Bach',x:102,z:-13,r:13,t:'S',geb:'GO'},{name:'Goldmine mit Loren',x:146,z:-12,r:15,t:'O',geb:'GO'},{name:'Zeltlager der Goldsucher',x:112,z:28,r:12,t:'S',geb:'GO'},{name:'Wiegehaus',x:104,z:64,r:11,t:'S',geb:'GO'},{name:'Verlassene Stadt',x:148,z:60,r:15,t:'S',geb:'GO'},
  {name:'Tipi-Dorf der Lakota',x:-152,z:-84,r:16,t:'S',geb:'VO'},{name:'Langhaus der Haudenosaunee',x:-88,z:-96,r:16,t:'S',geb:'VO'},{name:'Platz der Zeichensprache',x:-134,z:-136,r:12,t:'O',geb:'VO'},{name:'Wigwam und Kanubau der Anishinaabe',x:-112,z:-184,r:15,t:'S',geb:'VO'},{name:'Plankenhaus mit Totempfählen',x:-14,z:-166,r:15,t:'W',geb:'VO'},{name:'Pueblo aus Lehm',x:92,z:-158,r:16,t:'S',geb:'VO'},{name:'Hogan und Webplatz der Diné',x:96,z:-208,r:14,t:'S',geb:'VO'},{name:'Heutiges Kulturzentrum mit Tanzplatz',x:42,z:-206,r:15,t:'W',geb:'VO'},
  {name:'Bisonherde',x:-28,z:-82,r:16,t:'S',geb:'WI'},{name:'Präriehund-Kolonie',x:184,z:164,r:13,t:'S',geb:'WI'},{name:'Canyon mit Hängebrücke',x:184,z:-146,r:16,t:'W',geb:'WI'},{name:'Felsbogen und Tafelberge',x:142,z:-156,r:15,t:'O',geb:'WI'},{name:'Kakteental',x:136,z:172,r:14,t:'W',geb:'WI'},{name:'Mustangs',x:-174,z:-22,r:16,t:'W',geb:'WI'},{name:'Furt mit Seilfähre',x:-66,z:-24,r:14,t:'O',geb:'WI'},{name:'Adlerfelsen',x:176,z:-202,r:13,t:'S',geb:'WI'}
];
/* Wegenetz: Hauptweg, Rundwege, Stichwege zu den Orten */
const HAUPTP=[[0,202],[0,184],[0,144],[-2.9,128.3],[-0.1,112.7],[-2.4,98.8],[0.4,85],[2.3,72.3],[-0.3,59.8],[-20.9,50.4],[-37,34.4],[-54.4,22.4],[-42,-19.9],[-49.4,-30.7],[-52.5,-43.4],[-38.2,-61.5],[-14.4,-60.9],[-0,-76.2],[8.1,-95.5],[-4.9,-105.2],[-20.4,-109.7],[-27.8,-123.8],[-29.8,-139.7],[-9.5,-143.1],[8.4,-153.3],[13,-172.3],[10.7,-191.6],[-7.7,-197.6],[-8.7,-213.2],[0,-244]];
const RINGE=[[[0,144],[9.1,153.5],[20.8,159.4],[32.9,176.1],[48.1,190.1],[79.8,193.5],[110.7,185.7],[113.7,162.2],[108.4,139.1],[100.9,119.7],[87.1,104.1],[47.9,113.2],[23.9,115.3],[-0.1,112.7]],[[-0.1,112.7],[-20.1,116.8],[-40.6,116.9],[-47.9,104],[-66.8,106.4],[-85.7,104.9],[-102.4,99],[-120.1,99.2],[-133.8,110],[-142.9,125],[-159.6,125.9],[-177.6,128.2],[-195.3,124.2],[-202.9,113.3],[-203.2,94.5],[-199.7,76]],[[0.4,85],[-22.1,83.5],[-43.7,77.5],[-61.4,71.5],[-80,72],[-95,54.7],[-71.8,42.2],[-54.4,22.4]],[[0.4,85],[22.1,80.5],[44.4,80.3],[53.2,65.9],[77,66.3],[86.3,75.4],[91.9,87.2],[109.1,80.4],[127.6,80.1],[138.3,88.8],[151.3,83.1],[165.5,82.2],[176.6,65.7],[190.9,61.9]],[[-0.3,59.8],[10.5,53],[18.3,42.9],[29.9,47.6],[42.5,47.9],[50.1,23.2],[65.8,2.6],[83.1,13.3],[84.8,28.6],[91.6,42.4],[86.5,55.6],[77,66.3]],[[-37,34.4],[-17.3,17],[7.2,7.5],[36,-0.2],[65.8,2.6]],[[-42,-19.9],[-20.1,-19.3],[0.5,-26.4],[7.2,7.5],[11,25.8],[18.3,42.9]],[[-52.5,-43.4],[-70.3,-49],[-88.9,-48],[-98.3,-26.2],[-91.2,-15.6],[-88.2,-3.2],[-100.5,3],[-109.9,13.1],[-126.4,12.5],[-142,17.7],[-151.2,1.5],[-144.4,-9.8],[-142,-22.8],[-149.4,-35.3],[-151.9,-49.6],[-167.7,-71.7],[-187.6,-90.3]],[[-38.2,-61.5],[-49.1,-75.4],[-57.1,-91.1],[-70.5,-106.1],[-77.8,-124.9],[-79.4,-149.3],[-89.4,-171.6],[-88.6,-190.7],[-72,-205.5],[-61.6,-225.2]],[[-14.4,-60.9],[-3.8,-45],[0.5,-26.4]],[[8.1,-95.5],[31,-73.8],[44.9,-45.5],[64.1,-17.8]],[[8.1,-95.5],[18.2,-107],[31.8,-114.3],[44.7,-108.8],[58.8,-108.3],[59.8,-90.3],[67,-73.9],[58.5,-57.7],[44.9,-45.5]],[[-29.8,-139.7],[-52.4,-128],[-77.8,-124.9],[-93.5,-124.8],[-108.2,-119.3],[-118.6,-138.1],[-121.7,-159.4],[-104.5,-162.6],[-89.4,-171.6]],[[-29.8,-139.7],[-30.7,-156.7],[-35,-173.2],[-33.1,-190.9],[-50.5,-205.5],[-61.6,-225.2]],[[8.4,-153.3],[16.8,-143.5],[28.2,-137.3],[48,-149.8],[62.3,-168.4],[66.7,-181.7],[94.3,-178],[121.5,-184.2],[144.4,-189.8],[154.7,-178.9],[168.1,-172.3],[160.7,-155.5],[159.7,-137.1],[140.8,-129.9],[120.5,-129.8]],[[10.7,-191.6],[37.8,-181.6],[66.7,-181.7]],[[10.7,-191.6],[19.5,-200.8],[24.4,-212.4]],[[-7.7,-197.6],[-19.8,-192],[-33.1,-190.9]],[[-8.7,-213.2],[7.9,-215.8],[24.4,-212.4]],[[64.1,-17.8],[99.5,-48.6],[102.8,-61.8],[101.3,-75.3],[92.7,-99],[92.9,-124.2],[75.4,-144.8],[62.3,-168.4]],[[-88.6,-190.7],[-103.9,-202.5],[-121.2,-211],[-125.7,-227.1],[-138.9,-226.9],[-151.4,-231.4],[-164.6,-216.8],[-171.9,-198.5],[-186.9,-199.9],[-201.4,-196.1],[-194.1,-173.2],[-195.3,-149.2],[-197.2,-131.4],[-205.3,-115.3],[-194.2,-104.4],[-187.6,-90.3],[-202.2,-80.5]],[[138.3,88.8],[139.5,112.4],[132.5,135],[120.8,139.2],[108.4,139.1],[87.3,140.9],[68.1,149.8],[49,136.6],[33.8,146.6],[20.8,159.4]],[[-171.9,-198.5],[-161.7,-180.2],[-145.8,-166.6]],[[91.6,42.4],[108.9,43.1],[124.9,49.8],[137.8,39],[146.2,24.4],[162.4,12.1],[180.7,16],[199.2,13.2],[198.4,28.1],[202.8,42.4],[190.9,61.9]],[[67,-73.9],[84,-77.7],[101.3,-75.3],[125,-73.1],[148,-79.3],[165.8,-100.3],[189.9,-113.8]],[[-195.3,-149.2],[-180,-151.9],[-164.8,-149.2],[-162.9,-130.7],[-154.7,-114],[-137.5,-111.4],[-122.4,-102.9],[-118.4,-81.5],[-107.5,-70.3],[-93.4,-63.7],[-76.6,-79.2],[-57.1,-91.1]],[[-98.3,-26.2],[-119.8,-20.6],[-142,-22.8]],[[176.6,65.7],[165.1,42.3],[146.2,24.4],[133,16],[123.6,3.4],[104.3,12],[83.1,13.3]],[[-145.8,-166.6],[-137.5,-191],[-121.2,-211]],[[-124.9,182.3],[-119.3,164.9],[-120,146.6],[-103.4,139.3],[-85.3,138.3],[-71.8,149.9],[-73.1,168],[-68,185.4],[-46.6,186.2],[-31.3,174.3],[-18.8,159.6]],[[148,-79.3],[157.8,-57.3],[151.1,-45.4],[136.5,-40.7],[124.4,-31.3],[99.5,-48.6]],[[121.5,-184.2],[116.1,-157.1],[120.5,-129.8]],[[199.2,13.2],[197.1,-6.5],[201.9,-25.6],[199.6,-45.6],[204.3,-65],[189.9,-113.8]],[[-71.8,149.9],[-58.4,146],[-47.3,137.6],[-31,146],[-18.8,159.6]],[[194.3,130.4],[177.5,107.8],[165.5,82.2]],[[-118.4,-81.5],[-138,-68.6],[-151.9,-49.6],[-178.5,-47.7],[-202.7,-36.7],[-194.8,-14.7],[-195,8.8],[-193.1,52.1],[-187.3,61.2],[-174.7,64],[-161.9,62.1],[-143.7,63.1],[-126.9,70.5],[-126.1,85.4],[-120.1,99.2]],[[151.1,-45.4],[166.1,-27.7],[166.3,-7.6],[162.4,12.1]],[[-187.3,61.2],[-199.7,76]],[[-68,185.4],[-90.1,192],[-113.2,190.5],[-124.9,182.3],[-144.9,180.4],[-164.4,185.5]],[[-202.2,-80.5],[-198.5,-58.6],[-202.7,-36.7]],[[-85.7,104.9],[-79.9,89],[-80,72]],[[-164.4,185.5],[-167.4,155.3],[-159.6,125.9],[-161.9,62.1]],[[156,144.1],[176.4,140.7],[194.3,130.4],[203.7,150.6],[205.5,172.9],[197.3,186.3],[182.3,184.4],[167.5,187.9],[165.7,165],[156,144.1]]];
const STICH=[[[-36.3,179.3],[-42,173.1],[-42,165.8]],[[37.4,181.7],[44,175.9],[44,168.3]],[[89.5,192.5],[91,186.1],[88,180.2],[88,173.4]],[[-2.8,130.3],[-8.5,129.2],[-13.7,132],[-20.1,132]],[[-1.6,134.6],[6.3,134.9],[12.7,130],[19.1,130]],[[-2.4,99.8],[-8.1,102],[-14,100],[-21.1,100]],[[11.6,82.4],[10.5,90.8],[15,98],[22.1,98]],[[-9.8,55.3],[-14,61],[-13.7,68],[-20.1,68]],[[2.4,66.8],[8.2,68.4],[13.7,66],[20.1,66]],[[-62.5,105.9],[-62,108.7],[-62,115]],[[-61.1,105.6],[-62,99.3],[-62,93]],[[-62.7,71.4],[-62,68.2],[-62,61.4]],[[-7.4,12.3],[-7.2,17.2],[-4,21],[-4,28.1]],[[45.4,79.7],[46.7,86.5],[52.1,91],[59.7,91]],[[68.1,107.5],[71,112.5],[71,118.5]],[[94.7,-91.8],[102,-91.6],[107.8,-96],[114.6,-96]],[[139.7,108.9],[146.9,110],[154.2,110]],[[94.2,107.7],[99,104],[106.2,104]],[[-108.8,140.6],[-110,136.8],[-110,128.8]],[[-119.2,163.6],[-113.9,164],[-106.3,164]],[[-203.4,97.2],[-197.6,98],[-189.2,98]],[[-143.5,180.3],[-145.6,175.3],[-144,170.2],[-144,163.4]],[[-167.2,153.3],[-172.1,152],[-179.7,152]],[[-160.3,92.2],[-156.2,92],[-149.4,92]],[[-102.4,99],[-102,93.3],[-102,87]],[[105.8,11.6],[101.8,6.5],[102,0],[102,-7.1]],[[166.8,-11.9],[160.8,-12],[152.8,-12]],[[110.1,43.4],[112,40.2],[112,33.4]],[[106.5,81.2],[104,75.3],[104,69]],[[150.3,83.4],[148,74.8],[148,66.8]],[[-159.9,-62.1],[-157.1,-66.7],[-152,-68.4],[-152,-76.8]],[[-81.7,-74.4],[-88,-80.4],[-88,-88.8]],[[-118.1,-136.6],[-121.8,-136],[-128.6,-136]],[[-111.3,-161.8],[-112,-169.2],[-112,-177.2]],[[-33,-164.9],[-28.8,-166],[-20.8,-166]],[[85,-134.6],[89.9,-137.2],[92,-142.4],[92,-150.8]],[[98.2,-178.4],[94.3,-185.8],[96,-194.1],[96,-201.7]],[[22.8,-208.1],[27.2,-206],[35.2,-206]],[[-28.2,-61.7],[-28,-66.4],[-28,-74.8]],[[183.4,184.4],[184,177.1],[184,169.8]],[[160.9,-145.7],[168.4,-146],[176.8,-146]],[[160.7,-155.5],[156.8,-156],[148.8,-156]],[[114.5,173.1],[122.1,172],[129.7,172]],[[-196.5,-19.7],[-189.6,-22],[-181.2,-22]],[[-48.4,-29.3],[-52.1,-24],[-59.7,-24]],[[166.5,-174.3],[168.6,-183.3],[176,-188.9],[176,-196.2]]];
/* Wasser: [Breite, Punkte]: 0 Fluss */
const BAECHE=[[10,[[330,-120],[270,-112],[214,-100],[186,-84],[160,-74],[134,-52],[108,-40],[80,-26],[54,-32],[28,-18],[0,-2],[-30,8],[-62,12],[-96,26],[-126,24],[-156,40],[-186,36],[-214,48],[-270,50],[-330,60]]]];
const NETZ=[{s:spl(HAUPTP,1.5),w:5}].concat(RINGE.map(r=>({s:spl(r,1.5),w:3.8})),STICH.map(r=>({s:spl(r,1.5),w:3})));
const RASTER=new Map();NETZ.forEach(q=>q.s.forEach(p=>{const k=Math.floor(p[0]/10)+'|'+Math.floor(p[1]/10);if(!RASTER.has(k))RASTER.set(k,[]);RASTER.get(k).push([p[0],p[1],q.w])}));
function wegAbstand(x,z){let m=20;const i=Math.floor(x/10),j=Math.floor(z/10);for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++){const l=RASTER.get((i+a)+'|'+(j+b));if(l)for(const p of l){const d=Math.hypot(p[0]-x,p[1]-z)-p[2]/2;if(d<m)m=d}}return m}
/* Stellen, an denen ein Weg die Linie b kreuzt: [x,z,Wegrichtung x,Wegrichtung z] */
function querungen(b){const r=[];NETZ.forEach(q=>{const tr=[];b.forEach((p,i)=>{let wi=0,bd=2.2;q.s.forEach((w,j)=>{const d=Math.hypot(w[0]-p[0],w[1]-p[1]);if(d<bd){bd=d;wi=j}});if(bd<2.2)tr.push([bd,i,wi])});tr.sort((u,v)=>u[0]-v[0]).forEach(T=>{const bi=T[1],wi=T[2];if(!r.some(o=>Math.hypot(o[0]-b[bi][0],o[1]-b[bi][1])<7)){const a=q.s[Math.max(0,wi-3)],c=q.s[Math.min(q.s.length-1,wi+3)];r.push([b[bi][0],b[bi][1],c[0]-a[0],c[1]-a[1]])}})});return r}
/* Wasser: SEEN = Ellipsen; MEER und LAND gibt es hier nicht */
const SEEN=[{x:-62,z:-166,rx:22,rz:15}],LAND=[];
/* Bahnstrecke (geschlossene Runde), Mitte der hohen Holzbrücke */
const GLEIS=[[84,92],[84,122],[98,140],[130,142],[162,136],[178,108],[180,62],[178,10],[174,-40],[156,-78],[130,-108],[92,-118],[56,-104],[44,-70],[44,-28],[58,6],[78,36],[84,64]];
const HOCH=[157,-76];
const KARTENLINIEN=[{s:spl(GLEIS.concat([GLEIS[0]]),3),c:'#5a4636',w:3,strich:[4,3]}];
const MEER=[];
const WL=BAECHE.map(b=>({w:b[0],s:spl(b[1],2)}));
const RASTW=new Map();WL.forEach(q=>q.s.forEach(p=>{const k=Math.floor(p[0]/10)+'|'+Math.floor(p[1]/10);if(!RASTW.has(k))RASTW.set(k,[]);RASTW.get(k).push([p[0],p[1],q.w/2])}));
/* Abstand zum Ufer des nächsten Wasserbands (negativ = im Wasser) */
function nassAbst(x,z){let m=30;const i=Math.floor(x/10),j=Math.floor(z/10);for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++){const l=RASTW.get((i+a)+'|'+(j+b));if(l)for(const p of l){const d=Math.hypot(p[0]-x,p[1]-z)-p[2];if(d<m)m=d}}return m}
function imEll(E,x,z,r){r=r||0;const a=(x-E.x)/(E.rx+r),b=(z-E.z)/(E.rz+r);return a*a+b*b<1}
const aufLand=(x,z,r)=>LAND.some(l=>Math.hypot(x-l[0],z-l[1])<l[2]-(r||0));
/* im Wasser (mit Rand rand): Seen, Meer oder eines der Bänder */
function imSee(x,z,rand){rand=rand||0;return nassAbst(x,z)<rand||(!aufLand(x,z,rand)&&(SEEN.some(E=>imEll(E,x,z,rand))||MEER.some(m=>x>m[0]-rand&&x<m[1]+rand&&z>m[2]-rand&&z<m[3]+rand)))}
/* Fluss für die kleine Karte */
const KARTENFLUSS={pts:spl(BAECHE[0][1],2.4),w:8,mehr:BAECHE.slice(1).map(b=>spl(b[1],2.4)),seen:SEEN};
const GRENZE={x0:-212,x1:212,z0:-306,z1:200};
const TORZ=-244, FEST={x:0,z:-268};const WEGBOGEN=0;
let FARBEN,WASSER,ausgang;
const BACHS=[];
function versetzt(dx,dz,fn){const n0=scene.children.length,l0=lebendig.length,c0=colliders.length,li=sperrLinien.length,ka=sperrKaesten.length,w0=WEGE.length,ir={};for(const k in IR)ir[k]=IR[k].length;fn();
  for(let i=w0;i<WEGE.length;i++)WEGE[i]=WEGE[i].map(p=>[p[0]+dx,p[1]+dz]);
  const N=scene.children.slice(n0);N.forEach(o=>{o.position.x+=dx;o.position.z+=dz});
  for(const k in IR)for(let i=ir[k]||0;i<IR[k].length;i++){IR[k][i][0]+=dx;IR[k][i][2]+=dz}
  for(let i=c0;i<colliders.length;i++){colliders[i].x+=dx;colliders[i].z+=dz}
  for(let i=li;i<sperrLinien.length;i++){const q=sperrLinien[i];q.x1+=dx;q.x2+=dx;q.z1+=dz;q.z2+=dz}
  for(let i=ka;i<sperrKaesten.length;i++){sperrKaesten[i].x+=dx;sperrKaesten[i].z+=dz}
  const beweglich=N.filter(o=>o.userData.keep);
  lebendig.slice(l0).forEach(e=>{const o=e.o,alt=o.userData&&o.userData.anim;if(!alt)return;const L=o.isObject3D?(N.indexOf(o)>=0?[o]:[]):beweglich;if(!L.length)return;
    o.userData.anim=function(t){L.forEach(q=>{q.position.x-=dx;q.position.z-=dz});alt.apply(this,arguments);L.forEach(q=>{q.position.x+=dx;q.position.z+=dz})}})}
const BWEG=34;
const BPTS=[];NETZ.forEach(q=>{for(let i=4;i<q.s.length-2;i+=9)if(q.s[i][1]>TORZ+3&&q.s[i][1]<GRENZE.z1-3)BPTS.push([q.s[i][0],q.s[i][1]])});
const BLF=[0xe0605a,0xffd45e,0xf59e3f,0xffffff,0xb06ae0,0xf47ab0];
const ZW=(s,w)=>WINTER?w:s;
const ZN=n=>EXTRAZONEN.find(e=>e.name===n);
function pfad(x1,z1,x2,z2,w,farbe){weg(wellen(x1,z1,x2,z2),w,farbe)}
const gDisc=new THREE.CylinderGeometry(1,1,1,28);
function scheibe(x,z,r,farbe,h){h=h||.12;const c=mesh(gDisc,farbe,x,h/2,z,r,h,r,scene);c.receiveShadow=true;return c}
function wasserRund(x,z,r,farbe,dy){const w=mesh(gDisc,farbe,x,.1+(dy||0),z,r,.18,r,scene);w.receiveShadow=true;return w}
function schild(text,x,y,z,w,h,schrift,farbe,rot,par){const s=schildText(text,farbe||'#fff8e6',w,h,schrift);s.position.set(x,y,z);if(rot)s.rotation.y=rot;(par||scene).add(s);return s}
function bewegt(teil,fn){teil.userData.keep=1;lebendig.push({o:{userData:{anim:fn}},ph:0})}
function leben(g,ph){lebendig.push({o:g,ph:ph||rnd()*6})}
/* Instanzen: alle Büsche, Blumen, Bäume, Felder werden gesammelt (inst) und am Ende je Form und Kachel zu einem Zeichenaufruf (instFlush, Farbe je Instanz, nur sichtbare Kacheln werden gezeichnet) */
const gSphL=new THREE.SphereGeometry(1,6,4),gSphT=new THREE.SphereGeometry(1,8,6),gSphXL=new THREE.SphereGeometry(1,5,3),gConL=new THREE.ConeGeometry(1,1,7),gCylL=new THREE.CylinderGeometry(1,1,1,6),gBoxI=new THREE.BoxGeometry(1,1,1);
const IR={};
function inst(k,x,y,z,sx,sy,sz,c,ry){(IR[k]=IR[k]||[]).push([x,y,z,sx,sy,sz,c,ry||0])}
function instanziert(geo,farbe,liste){const k=geo===gCone?'con':geo===gCyl?'cyl':geo===gBox?'box':'sph';liste.forEach(a=>inst(k,a[0],a[1],a[2],a[3],a[4],a[5],farbe,a[6]||0))}
function instFlush(){const G=Object.assign({sph:gSphL,sphT:gSphT,blm:gSphXL,con:gConL,cyl:gCylL,box:gBoxI},SV_GEO),M=new THREE.Matrix4(),Q=new THREE.Quaternion(),P=new THREE.Vector3(),S=new THREE.Vector3(),E=new THREE.Euler(),C=new THREE.Color(),CH=62,gr={},bl=[];
  /* je Größe eigene Blöcke: kleine Pflanzen werden nur in der Nähe gezeichnet (01.12.2026) */
  for(const k in IR)IR[k].forEach(a=>{const m=Math.max(a[3],a[4],a[5]),c=m<.7?0:(m<1.15?1:2),key=k+'|'+c+'|'+Math.floor((a[0]+260)/CH)+'|'+Math.floor((a[2]+350)/CH);(gr[key]=gr[key]||{k,c,l:[]}).l.push(a)});
  for(const key in gr){const q=gr[key],l=q.l;let x0=1e9,x1=-1e9,y1=0,z0=1e9,z1=-1e9,ms=0;l.forEach(a=>{x0=Math.min(x0,a[0]);x1=Math.max(x1,a[0]);z0=Math.min(z0,a[2]);z1=Math.max(z1,a[2]);y1=Math.max(y1,a[1]+a[4]);ms=Math.max(ms,a[3],a[4],a[5])});
    const geo=G[q.k].clone(),im=new THREE.InstancedMesh(geo,new THREE.MeshLambertMaterial({color:0xffffff}),l.length);geo.boundingSphere=new THREE.Sphere(new THREE.Vector3((x0+x1)/2,y1/2,(z0+z1)/2),Math.hypot(x1-x0,z1-z0,y1)/2+ms*1.6+2);
    bl.push({im,x:geo.boundingSphere.center.x,z:geo.boundingSphere.center.z,r:geo.boundingSphere.radius,weit:[52,85,165][q.c]});im.frustumCulled=true;if(q.k==='sphT')im.castShadow=true;
    l.forEach((a,i)=>{P.set(a[0],a[1],a[2]);S.set(a[3],a[4],a[5]);Q.setFromEuler(E.set(0,a[7],0));M.compose(P,Q,S);im.setMatrixAt(i,M);im.setColorAt(i,C.set(a[6]))});im.instanceMatrix.needsUpdate=true;im.instanceColor.needsUpdate=true;scene.add(im)}
  lebendig.push({o:{userData:{anim:t=>{const cx=camera.position.x,cz=camera.position.z;bl.forEach(c=>{const v=Math.hypot(c.x-cx,c.z-cz)-c.r<c.weit;if(c.im.visible!==v)c.im.visible=v})}}},ph:0})}
const VMAT2=new THREE.MeshLambertMaterial({vertexColors:true});
let GLAS;
function glas(w,h,d,x,y,z,par){GLAS=GLAS||new THREE.MeshLambertMaterial({color:0xcfeaf5,transparent:true,opacity:.28,depthWrite:false});const m=new THREE.Mesh(gBox,GLAS);m.position.set(x,y,z);m.scale.set(w,h,d);(par||scene).add(m);return m}
/* Giebel als geschlossenes Dreieck (Breite 1, Höhe 1, Tiefe 1), First entlang x */
let GIEBELGEO;
function giebelGeo(){if(!GIEBELGEO){const s=new THREE.Shape();s.moveTo(-.5,0);s.lineTo(.5,0);s.lineTo(0,1);GIEBELGEO=new THREE.ExtrudeGeometry(s,{depth:1,bevelEnabled:false});GIEBELGEO.translate(0,0,-.5);GIEBELGEO.rotateY(Math.PI/2)}return GIEBELGEO}
function giebel(g,w,d,y0,dachf,wandf,a){a=a||.62;const h=d/2*Math.tan(a),l=d/2/Math.cos(a)+.35;[-1,1].forEach(s=>{const r=box(w+.7,.22,l,dachf,0,y0+h/2,s*d/4,g,true);r.rotation.x=s*a});mesh(giebelGeo(),wandf,0,y0-.03,0,w-.04,h,d-.02,g);box(w+.7,.2,.45,dachf,0,y0+h+.02,0,g)}
function stall(x,z,w,d,hh,wand,dach,rot,text){const g=grp(x,0,z);box(w,hh,d,wand,0,hh/2,0,g,true);giebel(g,w,d,hh,dach,wand);
  box(w*.3,hh*.62,.14,0x7a5230,0,hh*.31,d/2+.05,g);if(w>=8)[-1,1].forEach(s=>box(w*.34,.1,.16,0xf6f2e6,0,hh*.31,d/2+.1,g).rotation.z=s*.8);else[-1,1].forEach(s=>{box(.9,.8,.1,0xffffff,s*w*.34,hh*.5,d/2+.05,g);box(.75,.65,.12,0xcfeaf5,s*w*.34,hh*.5,d/2+.07,g)});
  if(text)schild(text,0,Math.min(hh*.85,hh-.7),d/2+.1,w>=8?5:Math.min(w*.45,4),.8,40,'#fff8e6',0,g);g.rotation.y=rot||0;sperrKasten(x,z,w,d,rot||0);return g}
function gehege(b,r,boden,luecke,n){scheibe(b.x,b.z,r,boden,.12);zaun(b.x,b.z,r,n||70,luecke)}
function zugang(b,pz,ex){pfad(b.x,b.z,ex!=null?ex:b.x,pz,3.5)}
function stroh(x,z,rot,par,y,hell){const o=box(1.7,1,1,hell?0xe8c850:0xd8b440,x,y||.5,z,par||scene,true);o.rotation.y=rot||0;box(1.74,1.04,.12,0x6a4a2a,x,y||.5,z,par||scene).rotation.y=rot||0;return o}
function ballen(x,z,rot){const c=cyl(.7,1.1,0xe8c850,x,.55,z,scene,true);c.rotation.z=Math.PI/2;c.rotation.y=rot||0;kreis(x,z,.9)}
function bank(x,z,rot){const g=grp(x,0,z);box(2.4,.15,.8,0x9a5a30,0,.7,0,g,true);box(2.4,.7,.1,0x9a5a30,0,1.1,-.35,g);box(.12,.7,.7,0x6a4220,-1,.35,0,g);box(.12,.7,.7,0x6a4220,1,.35,0,g);g.rotation.y=rot||0;kreis(x,z,1.2);return g}
function laterne(x,z){const g=grp(x,0,z);cyl(.08,3.4,0x3a4a56,0,1.7,0,g,true);const l=new THREE.Mesh(gSph,new THREE.MeshBasicMaterial({color:0xfff0b8}));l.position.y=3.5;l.scale.setScalar(.35);g.add(l);kreis(x,z,.3)}
function kuebel(x,z){const g=grp(x,0,z);cyl(.6,.7,0x9a5a30,0,.35,0,g,true);cyl(.5,.1,0x4a3220,0,.72,0,g);if(!WINTER){const f=[0xe0605a,0xffd45e,0xf59e3f,0xffffff,0xb06ae0];for(let i=0;i<6;i++){const bx=-.3+(i%3)*.3,bz=-.2+Math.floor(i/3)*.4,h=.34+(i%2)*.14;cyl(.03,h,0x3f9a46,bx,.76+h/2,bz,g);sph(.18,f[i%5],bx,.8+h,bz,g);sph(.16,0x4a9a3e,bx+.1,.8,bz*1.1,g,1.1,.7,1)}}kreis(x,z,.7)}
function kanne(x,z){const g=grp(x,0,z);cyl(.38,1,0xc4cad0,0,.5,0,g,true);cyl(.28,.25,0xc4cad0,0,1.1,0,g);cyl(.42,.1,0xe0605a,0,.9,0,g);kreis(x,z,.5)}
function tonne(x,z){cyl(.5,1,0x8a5a32,x,.5,z,scene,true);cyl(.52,.1,0x4a3220,x,.7,z,scene);kreis(x,z,.55)}
function trog(x,z,rot,wasser){const g=grp(x,0,z);box(2.2,.5,.8,0x8a5a32,0,.25,0,g,true);box(1.9,.1,.5,wasser||0x4aa3d8,0,.5,0,g);g.rotation.y=rot||0;kreis(x,z,1.1)}
function kiste(x,z,fr,par){const g=grp(x,0,z,par);box(1.2,.4,.8,0xa8743f,0,.2,0,g,true);for(let i=0;i<4;i++)sph(.22,fr,-.42+i*.28,.5,(i%2-.5)*.3,g);return g}
function unterstand(x,z,rot,dach){const g=grp(x,0,z);[[-1.4,-1],[1.4,-1],[-1.4,1],[1.4,1]].forEach(p=>cyl(.1,2.2,0x7a5230,p[0],1.1,p[1],g,true));const r=box(3.4,.15,2.8,dach||0x9a5a30,0,2.35,0,g,true);r.rotation.x=.18;g.rotation.y=rot||0;kreis(x,z,1.6)}
function rauch(par,x,y,z){const g=grp(x,y,z,par);const ps=[0,1,2,3].map(i=>sph(.5,0xf2f2f2,0,0,0,g));bewegt(g,t=>{ps.forEach((p,i)=>{const f=(t*.35+i*.25)%1;p.position.set(f*1.2,f*2.8,0);p.scale.setScalar(.18+f*.4)})});return g}
function wetterhahn(par,x,y,z){const g=grp(x,y,z,par);cyl(.05,1.6,0x3a3a3a,0,.8,0,g,true);box(1,.06,.06,0x3a3a3a,0,.9,0,g);box(.06,.06,1,0x3a3a3a,0,.9,0,g);const h=grp(0,1.6,0,g);box(.9,.06,.06,0x3a3a3a,0,0,0,h);sph(.18,0xe0302a,.35,.18,0,h,1.2,1,.6);cone(.08,.2,0xf2a830,.55,.2,0,h).rotation.z=-Math.PI/2;box(.3,.3,.04,0xe0302a,-.35,.2,0,h);bewegt(h,t=>{h.rotation.y=Math.sin(t*.5)*1.1})}
/* Person (Kind oder Erwachsene), unbewegt; schaut in Richtung rot (0 = nach +z) */
function person(x,z,rot,jacke,hose,haar,stil,s,par){const m=kindModell({jacke:jacke,hose:hose,haut:0xe8b98f,haar:haar,stil:stil||'kurz',rucksack:null},par||scene);m.g.position.set(x,0,z);m.g.rotation.y=rot||0;m.g.scale.setScalar(s||1.25);return m}
function bodenFl(x,z,w,d,farbe,h){h=h||.1;const b=box(w,h,d,farbe,x,h/2,z,scene);b.receiveShadow=true;return b}
function sack(x,z,f,s,par){const g=grp(x,0,z,par);s=s||1;sph(.5*s,f||0xd8c090,0,.45*s,0,g,1,1.15,.85);sph(.18*s,f||0xd8c090,0,1.0*s,0,g,1,.8,1);kreis(x,z,.5*s);return g}
function korb(x,z,fr,par){const g=grp(x,0,z,par);cyl(.36,.36,0xc9a46a,0,.18,0,g,true);const h=new THREE.Mesh(new THREE.TorusGeometry(.3,.03,5,10,Math.PI),mat(0xa8743f));h.position.y=.34;g.add(h);for(let i=0;i<5;i++)sph(.12,fr,Math.cos(i*1.3)*.2,.4,Math.sin(i*1.3)*.2,g);return g}
function eimer(x,z,f,inhalt){const g=grp(x,0,z);cyl(.34,.5,f,0,.25,0,g,true);const h=new THREE.Mesh(new THREE.TorusGeometry(.3,.025,5,10,Math.PI),mat(0x6a6a70));h.position.y=.48;g.add(h);if(inhalt)for(let i=0;i<3;i++)sph(.13,inhalt,(i-1)*.16,.52,(i%2)*.1,g,1.3,.7,.8);kreis(x,z,.45);return g}
function holzstapel(x,z,rot,par){const g=grp(x,0,z,par);for(let i=0;i<4;i++)for(let j=0;j<5-i;j++)cyl(.26,1.8,i%2?0x9a6a3a:0x8a5a32,0,.3+i*.5,-1.2+j*.56+i*.28,g,true).rotation.z=Math.PI/2;g.rotation.y=rot||0;kreis(x,z,1.6);return g}
/* Brücke über einen Bach s (Liste von Punkten); Geländer sind Hindernisse, Mitte bleibt frei */
/* Brücke liegt in Richtung des Weges (pdx,pdz; fehlt sie, wird der nächste Weg aus NETZ gesucht), nicht einfach quer zum Fluss;
   bei schrägem Weg wird sie länger, nur bis etwa 40 Grad Schräge, bei flacherem Übergang bleibt sie quer zum Fluss (passt sonst nicht an Ufer und Zäune) (Wunsch der Lehrkraft, 15.12.2026) */
function bruecke(x,z,s,w,pdx,pdz){let bi=0,bd=1e9;s.forEach((q,i)=>{const d=Math.hypot(q[0]-x,q[1]-z);if(d<bd){bd=d;bi=i}});const a=s[Math.max(0,bi-1)],c=s[Math.min(s.length-1,bi+1)],bx=s[bi][0],bz=s[bi][1];
  const rl=Math.hypot(c[0]-a[0],c[1]-a[1])||1,rx=(c[0]-a[0])/rl,rz=(c[1]-a[1])/rl;let th=Math.atan2(-rz,rx),sa=1;
  if(pdx==null&&typeof NETZ!=='undefined'){let nd=6;const o=typeof OFF!=='undefined'?OFF:[0,0];NETZ.forEach(q=>{if(q.strasse||!q.s)return;q.s.forEach((p,j)=>{const d=Math.hypot(p[0]-bx-o[0],p[1]-bz-o[1]);if(d<nd){nd=d;const a2=q.s[Math.max(0,j-3)],c2=q.s[Math.min(q.s.length-1,j+3)];pdx=c2[0]-a2[0];pdz=c2[1]-a2[1]}})})}
  const pl=Math.hypot(pdx||0,pdz||0);if(pl>.01){const ux=pdx/pl,uz=pdz/pl,q=Math.abs(rx*uz-rz*ux);if(q>=.75){sa=q;th=Math.atan2(ux,uz)}}
  const g=grp(bx,0,bz);g.rotation.y=th;const L=w/sa+5.4;(window.__BR=window.__BR||[]).push({g,L,sa});box(4.6,.1,L,0x9a6a3a,0,.14,0,g,true);for(let i=0;i<9;i++)box(4.5,.05,.12,0x6a4220,0,.2,-L/2+.6+i*(L-1.2)/8,g);
  [-1,1].forEach(sg=>{box(.14,.14,L,0x6a4220,sg*2.2,1.05,0,g);box(.14,.14,L,0x6a4220,sg*2.2,.65,0,g);for(let i=0;i<5;i++)box(.18,1.0,.18,0x7a5230,sg*2.2,.5,-L/2+.3+i*(L-.6)/4,g)});
  [-1,1].forEach(sg=>box(4.6,.08,1.2,0x9a6a3a,0,.08,sg*(L/2+.5),g));
  const cs=Math.cos(th),sn=Math.sin(th),W=(lx,lz)=>[bx+lx*cs+lz*sn,bz-lx*sn+lz*cs];[-1,1].forEach(sg=>{const p=W(sg*2.2,-L/2),q=W(sg*2.2,L/2);sperrLinie(p[0],p[1],q[0],q[1],.1)});return[bx,bz]}
/* Bach: Spline s, Breite w; Hindernis entlang beider Ufer, außer an den Brücken (Brückenmitten br) */
function bachBauen(s,w,br){wegBand(s,w+1.4,0xb9a577,.056);wegBand(s,w,WASSER,.082);wegBand(s.filter(p=>!BACHS.some(b=>b.some(q=>Math.hypot(q[0]-p[0],q[1]-p[1])<13))),w*.5,0x5a90e4,.088);const r=w/2+.15;
  for(let i=0;i<s.length-1;i++){const gap=Math.max(3.9,w/2+3.2);if(br.some(q=>Math.hypot(s[i][0]-q[0],s[i][1]-q[1])<gap||Math.hypot(s[i+1][0]-q[0],s[i+1][1]-q[1])<gap)){if(br.some(q=>Math.hypot(s[i][0]-q[0],s[i][1]-q[1])<2.7||Math.hypot(s[i+1][0]-q[0],s[i+1][1]-q[1])<2.7))continue;const dx=s[i+1][0]-s[i][0],dz=s[i+1][1]-s[i][1],L=Math.hypot(dx,dz)||1,nx=-dz/L*(w/2+.1),nz=dx/L*(w/2+.1);[-1,1].forEach(k=>sperrLinie(s[i][0]+k*nx,s[i][1]+k*nz,s[i+1][0]+k*nx,s[i+1][1]+k*nz,.2));continue}sperrLinie(s[i][0],s[i][1],s[i+1][0],s[i+1][1],r)}}
/* Bahn (geschlossen): hin auf der einen Seite der Linie s, zurück auf der anderen, Wendebögen an den Enden; at(u) liefert [x,z,dx,dz] */
function pendel(s,o){const n=s.length,nr=i=>{const a=s[Math.max(0,i-1)],b=s[Math.min(n-1,i+1)];let tx=b[0]-a[0],tz=b[1]-a[1];const l=Math.hypot(tx,tz)||1;return[-tz/l,tx/l,tx/l,tz/l]};
  /* auf und nahe Brücken laufen alle näher an der Mitte (Geländer bei 2,2) */
  const oi=i=>{const p=s[i],d=BRUECKEN.reduce((m,b)=>Math.min(m,Math.hypot(p[0]-b[0],p[1]-b[1])-Math.abs(b[2])/2-3.5),99),a=Math.abs(o),g=d<=0?Math.min(a,.5):d<6?Math.min(a,.5+(a-.5)*d/6):a;return Math.sign(o)*g};
  const P=[];for(let i=0;i<n;i++){const q=nr(i);P.push([s[i][0]+q[0]*oi(i),s[i][1]+q[1]*oi(i)])}
  let q=nr(n-1);for(let k=1;k<12;k++){const a=k/12*Math.PI;P.push([s[n-1][0]+q[0]*o*Math.cos(a)+q[2]*o*Math.sin(a),s[n-1][1]+q[1]*o*Math.cos(a)+q[3]*o*Math.sin(a)])}
  for(let i=n-1;i>=0;i--){const m=nr(i);P.push([s[i][0]-m[0]*oi(i),s[i][1]-m[1]*oi(i)])}
  q=nr(0);for(let k=1;k<12;k++){const a=k/12*Math.PI;P.push([s[0][0]-q[0]*o*Math.cos(a)-q[2]*o*Math.sin(a),s[0][1]-q[1]*o*Math.cos(a)-q[3]*o*Math.sin(a)])}
  return bahn(P)}
function bahn(P){if(!P||P.length<2)return{L:1,at:()=>[0,0,1,0]};const C=[0];for(let i=1;i<=P.length;i++){const a=P[i-1],b=P[i%P.length];C.push(C[i-1]+Math.hypot(b[0]-a[0],b[1]-a[1]))}const L=C[P.length];
  return{L,at:u=>{if(!isFinite(u))u=0;u=((u%L)+L)%L;if(!(u<L))u=0;let lo=0,hi=P.length;while(hi-lo>1){const m=(lo+hi)>>1;if(C[m]<=u)lo=m;else hi=m}const a=P[lo],b=P[(lo+1)%P.length],f=(u-C[lo])/((C[lo+1]-C[lo])||1);return[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,b[0]-a[0],b[1]-a[1]]}}}
/* Fahrzeug g (schaut nach +x) fährt auf Bahn B mit Geschwindigkeit v; wird weit weg ausgeblendet */
/* Beim Fest zählt nur die Nähe: Die Welt vor dem Tor blendet früher aus (gilt für alle Abstands-Regeln gleich, darum flackert nichts) */
function festNah(){return typeof finale!=='undefined'&&finale?.55:1}
/* Vorfahrt auf den Wegen: Wer fährt, reitet oder geht, wartet vor den Gleisen auf den Zug, hinter Langsameren auf derselben Bahn und (Wagen, Reiter) vor anderen Wagen mit kleinerem Rang. rueck sammelt den Rückstand, darum springt nichts */
const VF=[];
function vfWartet(o,t){const mitte=o.B.at(o.u),pkt=(a,b,s)=>{const r=[];for(let d=a;d<=b;d+=s)r.push(o.B.at(o.u+d));return r},nah=(A,B,r)=>A.some(a=>B.some(b=>Math.hypot(a[0]-b[0],a[1]-b[1])<r));let leib=null,vor=null;const L=()=>leib||(leib=pkt(-o.h,o.v0,.9)),V=()=>vor||(vor=pkt(o.v0+.6,o.v0+3,.8));
  const z=window.__zug;if(z){const G=z.punkte(t).filter(q=>Math.hypot(q[0]-mitte[0],q[1]-mitte[1])<13);if(G.length&&nah(V(),G,2.7)&&!nah(L(),G,2.7))return true}
  for(const q of VF){if(q===o)continue;if(q.B===o.B){const d=((q.u-q.h-o.u-o.v0)%o.B.L+o.B.L)%o.B.L;if(d<.9||d>o.B.L-Math.min(1,o.v0+q.h)&&q.nr<o.nr)return true;continue}
    if(!o.wagen)continue;if(!q.wagen){const p=[q.B.at(q.u)];if(Math.hypot(p[0][0]-mitte[0],p[0][1]-mitte[1])<10&&nah(V(),p,.95)&&!nah(L(),p,.95))return true;continue}const m=q.B.at(q.u);if(Math.hypot(m[0]-mitte[0],m[1]-mitte[1])>24)continue;const ql=[];for(let d=-q.h;d<=q.v0+(q.nr<o.nr?9:0);d+=1)ql.push(q.B.at(q.u+d));if(nah(V(),ql,1.75)&&!nah(L(),ql,1.75))return true}
  return false}
function fahren(g,B,v,ph,vf){g.userData.keep=1;if(!B||!(B.L>1)){g.visible=false;return}
  if(vf){const o=Object.assign({B,v,u:ph,rueck:0,lt:null,tempo:1,nr:VF.length,seit:0,frei:0,stop:false,tk:VF.length%6},vf);VF.push(o);/* die Beine stehen still, solange gewartet wird */const K=new Set();g.traverse(c=>{if(c!==g)K.add(c)});lebendig.forEach(l=>{if(l.o&&K.has(l.o)&&l.o.userData.anim){const f=l.o.userData.anim;l.o.userData.anim=t=>f(t-o.rueck/v)}});
    lebendig.push({o:{userData:{anim:t=>{const dt=o.lt==null?0:t-o.lt;o.lt=t;if(dt>0&&dt<.5){if(++o.tk%6===0||dt>.09){const w=vfWartet(o,t);if(!w)o.seit=0;o.stop=w&&o.frei<=0}if(o.stop){o.seit+=dt;if(o.seit>40){o.frei=5;o.seit=0;o.stop=false}}else o.frei-=dt;o.tempo+=((o.stop?0:1)-o.tempo)*Math.min(1,dt*7);o.rueck+=dt*v*(1-o.tempo)}o.u=t*v+ph-o.rueck;const p=B.at(o.u);if(!p||p[0]!==p[0])return;g.position.set(p[0],0,p[1]);g.rotation.y=Math.atan2(-p[3],p[2]);const sicht=Math.hypot(p[0]-spieler.position.x,p[1]-spieler.position.z)<festNah()*(dist>35?92:100);if(g.visible!==sicht)g.visible=sicht;if(sicht&&g.userData.anim)g.userData.anim(t-o.rueck/v)}}},ph:0});return}
  lebendig.push({o:{userData:{anim:t=>{const p=B.at(t*v+ph);if(!p||p[0]!==p[0])return;g.position.set(p[0],0,p[1]);g.rotation.y=Math.atan2(-p[3],p[2]);const sicht=Math.hypot(p[0]-spieler.position.x,p[1]-spieler.position.z)<festNah()*(dist>35?92:100);if(g.visible!==sicht)g.visible=sicht;if(sicht&&g.userData.anim)g.userData.anim(t)}}},ph:0})}
/* Unbewegte Teile einer Gruppe je Material zu einem Mesh verschmelzen (weniger Zeichenaufrufe); Teilgruppen mit userData.frei/anim/keep bleiben einzeln */
function vmVerschm(g){g.updateMatrixWorld(true);if(Math.abs(g.matrixWorld.determinant())<1e-9)return;const inv=new THREE.Matrix4().copy(g.matrixWorld).invert(),gr={},alt=[];
  g.traverse(m=>{if(m===g||!m.isMesh||!m.visible)return;const mt=m.material;if(Array.isArray(mt)||mt.transparent||mt.map)return;for(let o=m;o&&o!==g;o=o.parent){if(o.userData&&(o.userData.anim||o.userData.keep||o.userData.frei))return}
    const ge=m.geometry.clone();ge.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv,m.matrixWorld));const had=mt===VMAT2,vc=had||(mt.isMeshLambertMaterial&&!mt.vertexColors);if(vc&&!had){const n=ge.attributes.position.count,ca=new Float32Array(n*3);for(let i=0;i<n;i++){ca[i*3]=mt.color.r;ca[i*3+1]=mt.color.g;ca[i*3+2]=mt.color.b}ge.setAttribute('color',new THREE.BufferAttribute(ca,3))}const k=(vc?'vc':mt.uuid)+'|'+(m.castShadow?1:0);(gr[k]=gr[k]||{mt:vc?VMAT2:mt,vc,c:m.castShadow,l:[]}).l.push(ge);alt.push(m)});
  for(const k in gr){const q=gr[k];let nv=0,ni=0;q.l.forEach(e=>{nv+=e.attributes.position.count;ni+=e.index?e.index.count:e.attributes.position.count});const P=new Float32Array(nv*3),N=new Float32Array(nv*3),CC=q.vc?new Float32Array(nv*3):null,I=new Uint32Array(ni);let vo=0,io=0;
    q.l.forEach(e=>{const c=e.attributes.position.count;P.set(e.attributes.position.array,vo*3);N.set(e.attributes.normal.array,vo*3);if(CC)CC.set(e.attributes.color.array,vo*3);if(e.index){const ix=e.index.array;for(let j=0;j<ix.length;j++)I[io+j]=ix[j]+vo;io+=ix.length}else{for(let j=0;j<c;j++)I[io+j]=vo+j;io+=c}vo+=c;e.dispose()});
    const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(P,3));G.setAttribute('normal',new THREE.BufferAttribute(N,3));if(CC)G.setAttribute('color',new THREE.BufferAttribute(CC,3));G.setIndex(new THREE.BufferAttribute(I,1));const mm=new THREE.Mesh(G,q.mt);mm.castShadow=q.c;g.add(mm)}
  alt.forEach(m=>{if(m.parent)m.parent.remove(m)})}
/* vm(g, bewegteTeilgruppen...): erst die Teilgruppen einzeln verschmelzen und markieren, dann den Rest */
function vm(g){for(let i=1;i<arguments.length;i++){vmVerschm(arguments[i]);arguments[i].userData.frei=1}vmVerschm(g);return g}
/* Tiere: unbewegte Teile verschmelzen (bewegte Teile werden selbst erkannt) -> viel weniger Zeichenaufrufe, gleiches Aussehen */
function automerge(fn){return function(){const g=fn.apply(null,arguments),an=g.userData.anim;if(!an||g.userData.vmAuto)return g;g.userData.vmAuto=1;
  const snap=()=>{const r=[];g.traverse(o=>{if(o!==g)r.push([o,o.position.x,o.position.y,o.position.z,o.rotation.x,o.rotation.y,o.rotation.z,o.scale.x,o.scale.y,o.scale.z])});return r};
  const a=snap();an(.37);const b=snap();an(1.91);const c=snap();an(0);const mv=[];
  a.forEach((r,i)=>{for(let k=1;k<10;k++){if(Math.abs(r[k]-b[i][k])>1e-6||Math.abs(r[k]-c[i][k])>1e-6){mv.push(r[0]);break}}});
  mv.forEach(o=>{o.userData._d=0;for(let p=o.parent;p&&p!==g;p=p.parent)o.userData._d++});
  mv.sort((x,y)=>y.userData._d-x.userData._d).forEach(o=>{if(!o.isMesh&&o.children.length)vmVerschm(o);o.userData.frei=1});vmVerschm(g);return g}}
function spl(pts,st){const n=pts.length,s=[];for(let i=0;i<n-1;i++){const p0=pts[Math.max(0,i-1)],p1=pts[i],p2=pts[i+1],p3=pts[Math.min(n-1,i+2)],k=Math.max(2,Math.ceil(Math.hypot(p2[0]-p1[0],p2[1]-p1[1])/(st||2.5)));
  for(let j=0;j<k;j++){const t=j/k,t2=t*t,t3=t2*t,f=(a,b,c,d)=>.5*((2*b)+(-a+c)*t+(2*a-5*b+4*c-d)*t2+(-a+3*b-3*c+d)*t3);s.push([f(p0[0],p1[0],p2[0],p3[0]),f(p0[1],p1[1],p2[1],p3[1])])}}s.push(pts[n-1]);return s}
/* ==================== allgemeine Hilfen (aus der Märchenwelt) ==================== */
const nr=()=>rnd();
/* Eingangsseite eines Orts: Drehung (Vorderseite +z zeigt zum Stichweg) und Winkel der Zaunlücke */
const RY={S:0,N:Math.PI,O:Math.PI/2,W:-Math.PI/2},GAP={S:Math.PI/2,N:-Math.PI/2,O:0,W:Math.PI};
function zone(n){const b=ZN(n);if(!b)throw new Error('Zone fehlt: '+n);b.ry=RY[b.t];b.gap=GAP[b.t];return b}
function ast(){}

/* Rahmen eines Orts: alles wird in lokalen Koordinaten gebaut; +z zeigt zum Eingang. P() rechnet in Weltkoordinaten um (für Hindernisse und Instanzen). */
function rahmen(n){const b=zone(n),c=Math.cos(b.ry),s=Math.sin(b.ry),P=(lx,lz)=>[b.x+lx*c+lz*s,b.z-lx*s+lz*c];
  const g=grp(b.x,0,b.z);g.rotation.y=b.ry;
  return {b,g,x:b.x,z:b.z,r:b.r,ry:b.ry,P,
    k:(lx,lz,r)=>{const p=P(lx,lz);kreis(p[0],p[1],r)},
    kasten:(lx,lz,w,d,rot)=>{const p=P(lx,lz);sperrKasten(p[0],p[1],w,d,(rot||0)+b.ry)},
    linie:(ax,az,bx,bz,r)=>{const p=P(ax,az),q=P(bx,bz);sperrLinie(p[0],p[1],q[0],q[1],r||.15)},
    i:(k,lx,y,lz,sx,sy,sz,col,ry)=>{const p=P(lx,lz);inst(k,p[0],y,p[1],sx,sy,sz,col,(ry||0)+b.ry)},
    sch:(lx,lz,r,col,h)=>{const m=mesh(gDisc,col,lx,(h||.1)/2,lz,r,h||.1,r,g);m.receiveShadow=true;return m}}}
/* Gebiet an einer Stelle: das des nächsten Orts */
function gebAn(x,z){let m=1e9,g='AN';EXTRAZONEN.forEach(e=>{const d=Math.hypot(e.x-x,e.z-z)-e.r;if(d<m){m=d;g=e.geb}});return g}
/* nächster Wegpunkt und Drehung, damit die Vorderseite (+z) zum Weg zeigt */
function wegPunkt(x,z){let m=1e9,b=null;const i=Math.floor(x/10),j=Math.floor(z/10);for(let a=-3;a<=3;a++)for(let c=-3;c<=3;c++){const l=RASTER.get((i+a)+'|'+(j+c));if(l)for(const p of l){const d=Math.hypot(p[0]-x,p[1]-z);if(d<m){m=d;b=p}}}return b}
function zumWeg(x,z){const p=wegPunkt(x,z);return p?Math.atan2(p[0]-x,p[1]-z):0}
/* ---------- Märchenfiguren (Menschen) ---------- */
/* o: j Jacke, h Hose, hr Haar, st Frisur, s Größe, rock Farbe, lang (lange Haare), hut zipfel/krone/kapuze/kopftuch/hut, bart, schuerze, korb, sitzt, arme */
function mfig(x,z,rot,o,par){o=o||{};const s=o.s||1.3,m=kindL({jacke:o.j||0x3b6fc4,hose:o.h||0x4a4a5a,haut:o.haut||0xe8b98f,haar:o.hr||0x6b4626,stil:o.st||'kurz',rucksack:o.ruck||null},par||scene);
  const g=m.g;g.position.set(x,o.y||0,z);g.rotation.y=rot||0;g.scale.setScalar(s);
  if(o.rock)cone(.66,1.15,o.rock,0,.62,0,g);
  if(o.lang)sph(.5,o.hr,0,-.45,-.22,m.kopf,1.05,1.5,.6);
  const hf=o.hutf;
  if(o.hut==='zipfel'){cyl(.52,.12,hf||0xd8302a,0,.36,0,m.kopf);cone(.46,1.3,hf||0xd8302a,0,1.05,-.05,m.kopf)}
  else if(o.hut==='krone'){cyl(.36,.24,0xf2c230,0,.5,0,m.kopf);for(let i=0;i<5;i++){const a=i/5*6.283;cone(.08,.22,0xf2c230,Math.cos(a)*.3,.72,Math.sin(a)*.3,m.kopf)}sph(.06,0xe0304a,0,.52,.36,m.kopf)}
  else if(o.hut==='kapuze'){sph(.6,hf||0xd02a2a,0,.05,-.08,m.kopf,1,1.02,1.05);cone(.72,1.6,hf||0xd02a2a,0,1.05,-.12,g)}
  else if(o.hut==='kopftuch'){sph(.56,hf||0xf2f0e6,0,.12,-.06,m.kopf,1,.85,1)}
  else if(o.hut==='hut'){cyl(.72,.06,hf||0x4a3a2a,0,.4,0,m.kopf);cyl(.42,.5,hf||0x4a3a2a,0,.65,0,m.kopf)}
  else if(o.hut==='muetze'){sph(.62,hf||0xf2f0e6,0,.32,0,m.kopf,1,.7,1)}
  if(o.bart)sph(.34,o.bartf||0xf2f2f2,0,-.38,.3,m.kopf,1,1.25,.55);
  if(o.schuerze)box(.62,.85,.04,0xfdfaf0,0,1.05,.14,g);
  if(o.korb){const k=grp(0,-.85,.12,m.ar);cyl(.22,.22,0xc9a46a,0,0,0,k);sph(.18,0xd8302a,0,.12,0,k,1,.5,1)}
  if(o.sitzt){m.bl.rotation.x=-1.5;m.br.rotation.x=-1.5;g.position.y=(o.y||0)-.73*s}
  if(o.arme){m.al.rotation.x=-o.arme;m.ar.rotation.x=-o.arme}
  return m}
/* stehende Figur mit Hindernis (Weltkoordinaten) */
function mfigK(x,z,rot,o){const m=mfig(x,z,rot,o);kreis(x,z,.5*(o.s||1.3));return m}
/* Figur in einem Ort (lokale Koordinaten) */
function rfig(R,lx,lz,rot,o){const m=mfig(lx,lz,rot,o,R.g);if(!o.y)R.k(lx,lz,.5*(o.s||1.3));return m}
/* Arm bewegt sich (z. B. Hammer, Winken) */
function armSchwung(m,arm,a0,amp,v,ph){const A=m[arm];bewegt(A,t=>{A.rotation.x=-(a0+Math.sin(t*v+(ph||0))*amp)})}
/* ---------- Tiere (schauen nach +x) ---------- */
function gans0(par){const g=grp(0,0,0,par),w=0xf6f4ee;sph(.45,w,0,.55,0,g,1.35,.85,.9).castShadow=true;sph(.3,w,-.55,.62,0,g,.9,.6,.7);
  const hals=grp(.42,.75,0,g);cyl(.1,.62,w,0,.3,0,hals);const kopf=grp(0,.62,0,hals);sph(.16,w,0,0,0,kopf,1.2,1,1);cone(.07,.26,0xf29a2a,.24,-.03,0,kopf).rotation.z=-Math.PI/2;[-1,1].forEach(z=>sph(.03,0x111111,.08,.06,z*.12,kopf));
  [-1,1].forEach(z=>{cyl(.04,.45,0xf29a2a,0,.22,z*.16,g);box(.2,.03,.16,0xf29a2a,.06,.02,z*.16,g)});
  const ph=rnd()*6;g.userData.anim=t=>{const u=Math.max(0,Math.sin(t*.7+ph));hals.rotation.z=-u*1.2;kopf.rotation.z=u*.5};return g}
const gansM=automerge(gans0);
const eselM=automerge(function(par){return vier(par,{f:0x8e8a86,w:0xd8d4cc,d:0x2a2420,sc:0xe8e4dc,h:1.15,bl:.85,bh:.42,bw:.36,lr:.09,bauch:1,na:.6,nl:.6,nr:.2,hr:.26,hl:1.7,ht:.3,gr:.6,oh:2.4,ef:0x6a6460,tr:.1,tl:2.2,
  x:(g,kh,tl,nk)=>{box(.08,.5,.12,0x3a3430,-.05,.3,0,nk);sph(.12,0x3a3430,-.4,-.05,0,tl,1,.8,.8)}})});
const katzeM=automerge(function(par,f){f=f||0x5a5a60;return vier(par,{f:f,w:0xf2f0ea,d:0x1a1a1a,sc:0xf2f0ea,h:.42,bl:.42,bh:.2,bw:.17,lr:.04,bauch:1,na:.9,nl:.15,nr:.1,hr:.17,hl:1.15,ht:.9,gr:0,oh:.9,tr:.06,tl:5,tw:1.4})});
function hahn0(par,henne){const g=grp(0,0,0,par),f=henne?0xf2ece0:0xb8542a;sph(.32,f,0,.62,0,g,1.1,1,.85).castShadow=true;sph(.22,henne?0xe8e0d0:0x2a6a4a,-.32,.75,0,g,.8,1,.6);
  if(!henne)for(let i=0;i<4;i++){const q=box(.08,.7,.14,[0x1a4a3a,0x2a6a4a,0x8a2a1a,0x1a4a3a][i],-.38-i*.05,1.0,(i-1.5)*.06,g);q.rotation.z=.5+i*.15}
  const kopf=grp(.28,.98,0,g);sph(.15,henne?f:0xd8762a,0,0,0,kopf);for(let i=0;i<3;i++)sph(henne?.04:.06,0xe0302a,-.06+i*.07,.15,0,kopf,1,1.3,.5);sph(.05,0xe0302a,.08,-.14,0,kopf,.7,1.3,.5);cone(.05,.14,0xf2c030,.17,0,0,kopf).rotation.z=-Math.PI/2;[-1,1].forEach(z=>sph(.025,0x111111,.08,.04,z*.1,kopf));
  [-1,1].forEach(z=>{cyl(.03,.42,0xe8b030,0,.2,z*.1,g);box(.18,.02,.12,0xe8b030,.05,.02,z*.1,g)});
  const ph=rnd()*6;g.userData.anim=t=>{const u=Math.pow(Math.max(0,Math.sin(t*.9+ph)),4);kopf.rotation.z=henne?-u*.8:u*.7;kopf.position.y=.98+u*.08};return g}
const hahnM=automerge(p=>hahn0(p,false)),henneM=automerge(p=>hahn0(p,true));
const ziegeM=automerge(function(par,f){f=f||0xf2eee4;return vier(par,{f:f,w:f,d:0x3a3430,sc:0xf6f2ea,h:.95,bl:.7,bh:.34,bw:.28,lr:.06,bauch:1,na:.6,nl:.42,nr:.13,hr:.2,hl:1.6,ht:.25,gr:.8,oh:1,tr:.08,tl:1.4,tw:6,
  x:(g,kh)=>{[-1,1].forEach(z=>{const h=cone(.05,.32,0x8a7a62,-.08,.3,z*.1,kh);h.rotation.z=.6});sph(.07,0xd8d0c0,.32,-.3,0,kh,.6,1.6,.6)}})});
const kuhM=automerge(function(par){return vier(par,{f:0xf4f2ec,w:0xf4f2ec,d:0x2a2420,sc:0xf2c0b8,h:1.45,bl:1.15,bh:.55,bw:.46,lr:.11,bauch:1,na:.35,nl:.45,nr:.24,hr:.3,hl:1.6,ht:.4,gr:.9,oh:.7,tr:.08,tl:1.5,
  x:(g,kh)=>{[[.3,1.62,.32],[-.5,1.5,-.36],[-.2,1.85,.05],[.6,1.35,-.4],[-.8,1.3,.38]].forEach(p=>sph(.28,0x2a2420,p[0],p[1],p[2],g,1.2,.8,.5));sph(.2,0xf2a8b0,-.25,.95,0,g,1,.6,1);[-1,1].forEach(z=>{const h=cone(.05,.3,0xeae0c8,.1,.32,z*.22,kh);h.rotation.x=z*1.1})}})});
const schweinM=automerge(function(par,f){f=f||0xf2a8a8;return vier(par,{f:f,w:f,d:0x8a5a5a,sc:0xf6b8b8,h:.72,bl:.75,bh:.42,bw:.38,lr:.09,na:.1,nl:.2,nr:.3,hr:.32,hl:1.4,ht:.15,gr:.5,oh:.6,tr:.06,tl:1,tw:7,
  x:(g,kh)=>{const r=cyl(.16,.08,0xe88a90,.62,-.1,0,kh);r.rotation.z=Math.PI/2;[-1,1].forEach(z=>sph(.03,0x6a3a3a,.67,-.08,z*.06,kh));const s=new THREE.Mesh(new THREE.TorusGeometry(.1,.03,5,10),mat(f));s.position.set(-.82,.85,0);g.add(s)}})});
const pferdM=automerge(function(par,f,mf){f=f||0xf4f2ee;mf=mf||0xe8dcc0;return vier(par,{f:f,w:f,d:0x3a3430,lf:f,sc:0xe8e0d8,h:1.85,bl:1.2,bh:.62,bw:.46,lr:.13,na:.75,nl:1.05,nr:.26,hr:.3,hl:1.9,ht:.35,gr:1,oh:1.3,tr:.14,tl:2.6,tc:mf,
  x:(g,kh,tl,nk)=>{box(.1,1.05,.3,mf,-.28,.55,0,nk)}})});
const baerM=automerge(function(par,f){f=f||0x7a4a2a;return vier(par,{f:f,w:0xa87a52,d:0x1a1410,sc:0xc89a6a,h:1.1,bl:.9,bh:.6,bw:.55,lr:.2,bauch:1,na:.2,nl:.3,nr:.3,hr:.36,hl:1.25,ht:.1,gr:.4,oh:.45,tr:.1,tl:1,
  x:(g,kh)=>{[-1,1].forEach(z=>sph(.12,f,-.05,.32,z*.26,kh))}})});
/* Prinz Quak: kleiner Froschkönig mit goldener Krone (Maskottchen) */
function quak0(par){const g=frosch(par);cyl(.13,.08,0xf2c230,.02,.5,0,g);for(let i=0;i<5;i++){const a=i/5*6.283;cone(.035,.1,0xf2c230,.02+Math.cos(a)*.11,.58,Math.sin(a)*.11,g)}sph(.03,0xe0302a,.14,.52,0,g);return g}
const quakM=automerge(quak0);
/* ---------- Gebäude und Dinge ---------- */
/* Fachwerkhaus (lokal in par, Vorderseite +z): Sockel, Balken, Giebeldach, Tür, Fenster mit Blumenkästen, Kamin */
function fachwerk(par,x,z,w,d,hh,o){o=o||{};const wa=o.wand||0xf4ead2,ba=o.balken||0x5a3a22,da=o.dach||0xb8442e,g=grp(x,0,z,par);g.rotation.y=o.rot||0;
  box(w+.2,.45,d+.2,0x8a8278,0,.22,0,g,true);box(w,hh-.45,d,wa,0,.45+(hh-.45)/2,0,g,true);
  const nb=Math.max(2,Math.round(w/1.7)),f=(w-.16)/nb,hm=hh*.55;
  [-1,1].forEach(sz=>{const zz=sz*(d/2+.03);for(let i=0;i<=nb;i++)box(.16,hh-.45,.08,ba,-w/2+.08+i*f,.45+(hh-.45)/2,zz,g);[.5,hm,hh-.08].forEach(y=>box(w,.14,.08,ba,0,y,zz,g));
    for(let i=0;i<nb;i+=2){const x0=-w/2+.08+i*f,dl=Math.hypot(f,hm-.5),q=box(.12,dl,.07,ba,x0+f/2,(hm+.5)/2,zz+sz*.01,g);q.rotation.z=Math.atan2(f,hm-.5)*(i%4?1:-1)}});
  [-1,1].forEach(sx=>{const xx=sx*(w/2+.03);[0,1,2].forEach(i=>box(.08,hh-.45,.16,ba,xx,.45+(hh-.45)/2,-d/2+.08+i*(d-.16)/2,g));[.5,hm,hh-.08].forEach(y=>box(.08,.14,d,ba,xx,y,0,g))});
  giebel(g,w,d,hh,da,wa,o.neig||.72);
  const tx=o.tuerX||0;box(1.1,1.9,.12,o.tuer||0x7a4a2a,tx,1.4,d/2+.08,g);box(1.3,.12,.16,ba,tx,2.4,d/2+.08,g);sph(.06,0xe8c050,tx+.35,1.35,d/2+.16,g);
  const fen=[];for(let i=0;i<nb;i++){const fx=-w/2+(i+.5)*w/nb;if(Math.abs(fx-tx)<1.1)continue;fen.push(fx)}
  fen.forEach((fx,i)=>{[1.55,hm+.95].forEach((fy,k)=>{if(fy>hh-.5)return;box(.9,.85,.1,o.licht?0xffe9a0:0xcfe6f0,fx,fy,d/2+.07,g);box(1,.08,.14,0xf6f0e0,fx,fy,d/2+.09,g);box(.08,.85,.13,0xf6f0e0,fx,fy,d/2+.09,g);
    if(k===0&&o.blumen!==false){box(1,.22,.3,0x9a5a30,fx,fy-.55,d/2+.2,g);[-.3,0,.3].forEach((q,j)=>sph(.13,BLF[(j+i)%6],fx+q,fy-.38,d/2+.22,g))}})});
  fen.forEach(fx=>box(.9,.85,.1,0xcfe6f0,fx,1.55,-d/2-.07,g));
  if(o.kamin!==false){box(.6,1.8,.6,0x9a5a4a,w*.28,hh+1.2,-d*.18,g,true);box(.75,.15,.75,0x6a3a2a,w*.28,hh+2.1,-d*.18,g)}
  return g}
/* Blockhaus aus Stämmen (Haus im Wald) */
function blockhaus(par,x,z,w,d,hh,o){o=o||{};const g=grp(x,0,z,par);g.rotation.y=o.rot||0;const hz=o.holz||0x8a5a32;
  box(w,hh,d,hz,0,hh/2,0,g,true);for(let i=0;i<Math.floor(hh/.45);i++){[-1,1].forEach(sz=>{const c=cyl(.22,w+.6,i%2?0x7a4a2a:0x9a6a3a,0,.22+i*.45,sz*(d/2+.05),g);c.rotation.z=Math.PI/2});[-1,1].forEach(sx=>{const c=cyl(.22,d+.6,i%2?0x9a6a3a:0x7a4a2a,sx*(w/2+.05),.22+i*.45,0,g);c.rotation.x=Math.PI/2})}
  giebel(g,w+.4,d+.4,hh,o.dach||0x4a5a3a,hz,.75);
  box(1.1,1.9,.14,0x5a3a20,o.tuerX||0,.95,d/2+.25,g);if(o.fenster!==false)[-1,1].forEach(s=>{if(Math.abs(s*w*.3-(o.tuerX||0))<1)return;box(.9,.8,.1,o.licht?0xffe08a:0xcfe6f0,s*w*.3,1.6,d/2+.26,g);box(1.1,.1,.14,0x5a3a20,s*w*.3,2.05,d/2+.27,g)});
  if(o.kamin!==false){box(.6,2,.6,0x8a8278,w*.3,hh+1.1,-d*.15,g,true)}return g}
/* Brunnen aus Stein mit Dach und Eimer */
function brunnenM(par,x,z,s,dach){s=s||1;const g=grp(x,0,z,par);cyl(1.3*s,1*s,0x9a948a,0,.5*s,0,g,true);cyl(1.05*s,.12,0x3f93b8,0,.95*s,0,g);for(let i=0;i<10;i++){const a=i/10*6.283;box(.5*s,.22*s,.3*s,0x8a8478,Math.cos(a)*1.25*s,1.02*s,Math.sin(a)*1.25*s,g).rotation.y=-a}
  if(dach!==false){[-1,1].forEach(q=>cyl(.1*s,2.4*s,0x6a4220,q*1.2*s,1.9*s,0,g,true));[-1,1].forEach(q=>{box(3*s,.14,1.4*s,dach||0xb8442e,0,3.2*s,q*.5*s,g).rotation.x=q*.6});const w=cyl(.1*s,2.3*s,0x6a4220,0,2.5*s,0,g);w.rotation.z=Math.PI/2;cyl(.22*s,.36*s,0x8a5a32,0,1.85*s,0,g)}return g}
/* Offenes Buch (Märchenbuch); mit Sockel als Denkmal */
function buch(par,x,y,z,s,rot,sockel){const g=grp(x,y,z,par);g.rotation.y=rot||0;let y0=0;if(sockel){box(1.6*s,1.2,1.1*s,0x9a948a,0,.6,0,g,true);y0=1.2}
  [-1,1].forEach(q=>{const d=grp(0,y0+.15*s,0,g);d.rotation.z=q*.18;box(1.3*s,.12*s,1.7*s,0xb8302a,q*.66*s,0,0,d,true);box(1.22*s,.14*s,1.6*s,0xfff8e6,q*.64*s,.1*s,0,d);for(let i=0;i<4;i++)box(.9*s,.01,.04*s,0x9a9a9a,q*.64*s,.18*s,-.5*s+i*.3*s,d)});
  const r=cyl(.09*s,1.7*s,0x8a2a1a,0,y0+.1*s,0,g);r.rotation.x=Math.PI/2;return g}
/* Schuh (für den Schuster) */
function schuh(par,x,y,z,col,rot){const g=grp(x,y,z,par);g.rotation.y=rot||0;box(.36,.16,.16,col,0,.1,0,g);sph(.1,col,.17,.1,0,g,1,.8,.85);box(.14,.24,.15,col,-.12,.22,0,g);box(.4,.04,.17,0x2a1a10,0,.02,0,g);return g}
function schuhPaar(par,x,y,z,col,rot){schuh(par,x,y,z-.11,col,rot);schuh(par,x,y,z+.11,col,rot)}
/* Topf mit dem süßen Brei (quillt über, Blasen blubbern) */
function breitopf(par,x,z){const g=grp(x,0,z,par),B=0xf2e2b0;[0,2.09,4.19].forEach(a=>cyl(.09,1.1,0x2a2a2e,Math.cos(a)*1.05,.55,Math.sin(a)*1.05,g,true));
  [0,1.2,2.4].forEach(a=>{const l=cyl(.1,1.3,0x5a3a22,0,.12,0,g);l.rotation.set(Math.PI/2,0,a)});
  sph(1.25,0x2e2e34,0,1.6,0,g,1,.85,1).castShadow=true;const rd=new THREE.Mesh(new THREE.TorusGeometry(1.15,.12,6,20),mat(0x3a3a40));rd.rotation.x=Math.PI/2;rd.position.y=2.25;g.add(rd);
  [-1,1].forEach(s=>{const h=new THREE.Mesh(new THREE.TorusGeometry(.25,.05,5,10),mat(0x3a3a40));h.position.set(s*1.3,2,0);h.rotation.y=Math.PI/2;g.add(h)});
  sph(1.1,B,0,2.35,0,g,1,.42,1);for(let i=0;i<7;i++){const a=i*.9;sph(.28,B,Math.cos(a)*1.22,1.75+((i*3)%4)*.12,Math.sin(a)*1.22,g,.8,1.8,.8)}
  const bl=grp(0,2.5,0,g),bb=[0,1,2,3,4].map(i=>sph(.22,0xf8eed6,Math.cos(i*1.3)*.55,0,Math.sin(i*1.3)*.55,bl));
  bewegt(bl,t=>{bb.forEach((b,i)=>{const f=(t*.6+i*.2)%1;b.position.y=f*.35;b.scale.setScalar(.4+f*.8)})});
  const fl=grp(0,.1,0,g),F=[[0xff7a1a,.35,.8,0,0],[0xffc040,.22,.55,.15,.1],[0xff9a2a,.25,.6,-.15,-.1]].map(p=>{const m=new THREE.Mesh(gCone,new THREE.MeshBasicMaterial({color:p[0]}));m.scale.set(p[1],p[2],p[1]);m.position.set(p[3],p[2]/2,p[4]);fl.add(m);return{m,h:p[2]}});
  bewegt(fl,t=>{F.forEach((q,i)=>{const k=1+Math.sin(t*9+i*2)*.18;q.m.scale.y=q.h*k;q.m.position.y=q.h*k/2})});return g}
/* Tisch mit vier Beinen (lokal) */
function tischL(par,x,z,w,d,col,rot){const g=grp(x,0,z,par);g.rotation.y=rot||0;box(w,.12,d,col||0x9a6a3a,0,.95,0,g,true);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>box(.12,.95,.12,0x6a4220,p[0]*(w/2-.15),.47,p[1]*(d/2-.15),g));return g}
function hocker(par,x,z,h){const g=grp(x,0,z,par);cyl(.32,.1,0x9a6a3a,0,h||.6,0,g,true);[0,2.1,4.2].forEach(a=>cyl(.04,h||.6,0x6a4220,Math.cos(a)*.22,(h||.6)/2,Math.sin(a)*.22,g));return g}
/* Laterne in Märchenform (schwarz mit Glaskasten) */
function mlaterne(x,z){const g=grp(x,0,z);cyl(.1,3.2,0x2a2a2e,0,1.6,0,g,true);box(.5,.6,.5,0x2a2a2e,0,3.4,0,g);const l=new THREE.Mesh(gBox,new THREE.MeshBasicMaterial({color:0xfff0b8}));l.scale.set(.38,.48,.38);l.position.y=3.4;g.add(l);cone(.42,.4,0x2a2a2e,0,3.9,0,g);kreis(x,z,.3);return g}
/* Holzbank (Welt) */
function mbank(x,z,rot,col){const g=grp(x,0,z);g.rotation.y=rot||0;box(2.4,.15,.7,col||0x9a5a30,0,.6,0,g,true);box(2.4,.6,.1,col||0x9a5a30,0,1,-.3,g);[-1,1].forEach(s=>box(.14,.6,.6,0x6a4220,s,.3,0,g));sperrKasten(x,z,2.4,.8,rot||0);return g}
/* Bäume der Märchenwelt (instanziert) */
function apfelbaum(x,z,s,kol){s=s||1;inst('cyl',x,1.2*s,z,.3*s,2.4*s,.3*s,0x6a4a30);inst('sphT',x,3.6*s,z,2.3*s,1.8*s,2.3*s,0x4f9a3e);inst('blm',x+.9*s,3.2*s,z+.5*s,1.4*s,1.2*s,1.4*s,0x5aa848);
  for(let i=0;i<9;i++){const a=i*.7,y=3+((i*37)%10)/10*1.4;inst('blm',x+Math.cos(a)*2.1*s,y*s,z+Math.sin(a)*2.1*s,.22*s,.22*s,.22*s,kol||0xd8302a)}kreis(x,z,.5*s)}
function zauberbaum(x,z,s,k){s=s||1;k=k||0;const c=[0x2f6e3a,0x3a7a44,0x2a6a5a,0x4a7a3a][k%4];inst('cyl',x,1*s,z,.75*s,2*s,.75*s,0x5a4030);inst('cyl',x+.3*s,2.8*s,z,.5*s,2*s,.5*s,0x5a4030);inst('cyl',x+1.1*s,3.6*s,z+.4*s,.25*s,1.6*s,.25*s,0x5a4030);
  inst('sphT',x+.3*s,5.4*s,z,3.4*s,2.2*s,3.2*s,c);inst('sph',x+2.4*s,4.6*s,z+.8*s,2*s,1.5*s,2*s,c);inst('sph',x-1.8*s,4.9*s,z-.6*s,2.1*s,1.5*s,2*s,c);
  if(k%3===0)for(let i=0;i<6;i++){const a=i*1.05;inst('blm',x+Math.cos(a)*2.6*s,(5+Math.sin(i*2.1)*.8)*s,z+Math.sin(a)*2.4*s,.45*s,.35*s,.45*s,[0xd88ad8,0xf2a0c8,0xfff0a0][i%3])}
  inst('sph',x-.9*s,.35*s,z+.6*s,.6*s,.35*s,.4*s,0x5a4030);inst('sph',x+.8*s,.35*s,z-.6*s,.6*s,.35*s,.4*s,0x5a4030);kreis(x,z,.9*s)}
function rosenbusch(x,z,s,f){s=s||1;f=f||[0xe0304a,0xf27aa0,0xffffff,0xf2c030][Math.floor(nr()*4)];inst('sph',x,.6*s,z,.9*s,.7*s,.9*s,0x2f6a34);for(let i=0;i<7;i++){const a=i*.9;inst('blm',x+Math.cos(a)*.75*s,(.6+Math.sin(i*1.7)*.35)*s,z+Math.sin(a)*.75*s,.17*s,.15*s,.17*s,f)}}
function sonnenblume(x,z,h){h=h||2.4;inst('cyl',x,h/2,z,.05,h,.05,0x4a8a3a);inst('cyl',x,h,z,.42,.08,.42,0xf2c230,0);inst('sph',x,h+.05,z,.2,.08,.2,0x5a3a20);inst('sph',x+.2,h*.55,z,.25,.05,.15,0x4a9a44)}
function kohl(x,z,s){s=s||1;inst('sph',x,.3*s,z,.42*s,.32*s,.42*s,0x7ab060);inst('sph',x,.36*s,z,.26*s,.24*s,.26*s,0xa8d888)}
function kuerbis(x,z,s){s=s||1;inst('sph',x,.4*s,z,.6*s,.42*s,.6*s,0xe8862a);inst('cyl',x,.85*s,z,.06*s,.2*s,.06*s,0x5a6a2a);inst('sph',x+.6*s,.1,z+.3*s,.4*s,.06,.3*s,0x4a8a3a)}
/* ---------- allgemeine Bauteile und Tiere (aus der Wald-Welt übernommen) ---------- */
/* Zaun mit schmaler Lücke (gw Einheiten) bei Winkel ga; Hindernis entlang des Zauns */
function zaunL(cx,cz,r,n,ga,gw,farbe){farbe=farbe||0x7a5a3a;const D=Math.asin(Math.min(.9,gw/2/r)),A=Math.PI*2-2*D,g=grp(cx,0,cz);let pa=null;
  for(let i=0;i<=n;i++){const a=ga+D+A*i/n,x=Math.cos(a)*r,z=Math.sin(a)*r;box(.2,1.3,.2,farbe,x,.65,z,g);if(pa)sperrLinie(cx+pa[0],cz+pa[1],cx+x,cz+z,.15);pa=[x,z]}
  [1.05,.55].forEach(h=>{const t=new THREE.Mesh(new THREE.TorusGeometry(r,.07,5,Math.max(24,n),A),mat(farbe));t.rotation.z=ga+D;t.rotation.x=Math.PI/2;t.position.y=h;g.add(t)})}
function gehegeL(b,r,boden,gw){scheibe(b.x,b.z,r,boden,.1);zaunL(b.x,b.z,r,Math.round(r*3.2),b.gap,gw||3.4)}
/* Wasserkante: Hindernis ringsum, optional Lücke (Steg) bei Winkel ga mit Breite gw */
function wRing(cx,cz,r,ga,gw){const n=Math.max(18,Math.round(r*2.4)),D=ga==null?0:Math.asin(Math.min(.9,gw/2/r)),A=Math.PI*2-2*D;let pa=null;for(let i=0;i<=n;i++){const a=(ga||0)+D+A*i/n,x=cx+Math.cos(a)*r,z=cz+Math.sin(a)*r;if(pa)sperrLinie(pa[0],pa[1],x,z,.2);pa=[x,z]}}
function teichBau(cx,cz,r,farbe,ga,gw){wasserRund(cx,cz,r,farbe||WASSER);wasserRund(cx-r*.1,cz+r*.08,r*.62,0x5a90e4,.02);wRing(cx,cz,r+.5,ga,gw);
  for(let i=0;i<Math.round(r*2.4);i++){const a=i/Math.round(r*2.4)*6.283+.1;if(ga!=null&&Math.abs(Math.atan2(Math.sin(a-ga),Math.cos(a-ga)))<(gw/2+1)/r)continue;inst('sph',cx+Math.cos(a)*(r+1),.17,cz+Math.sin(a)*(r+1),.4+nr()*.3,.26,.38,0x8e949a)}}
/* Holzsteg von (x1,z1) nach (x2,z2); Geländer als Hindernis */
function steg(x1,z1,x2,z2,w,farbe){farbe=farbe||0x9a6a3a;const dx=x2-x1,dz=z2-z1,L=Math.hypot(dx,dz),th=Math.atan2(-dz,dx),g=grp((x1+x2)/2,0,(z1+z2)/2);g.rotation.y=th;
  box(L,.1,w,farbe,0,.2,0,g,true);for(let i=0;i<L/1.4;i++)box(.14,.04,w+.1,0x6a4220,-L/2+.5+i*1.4,.26,0,g);
  [-1,1].forEach(s=>{box(L,.08,.1,0x6a4220,0,.9,s*(w/2+.05),g);for(let i=0;i<=Math.round(L/2.4);i++)box(.12,.9,.12,0x7a5230,-L/2+i*L/Math.round(L/2.4),.45,s*(w/2+.05),g)});
  const c=Math.cos(th),s=Math.sin(th),W=(lx,lz)=>[(x1+x2)/2+lx*c+lz*s,(z1+z2)/2-lx*s+lz*c];
  [-1,1].forEach(sg=>{const p=W(-L/2,sg*(w/2+.1)),q=W(L/2,sg*(w/2+.1));sperrLinie(p[0],p[1],q[0],q[1],.1)});const a=W(L/2,-(w/2+.1)),b2=W(L/2,w/2+.1);sperrLinie(a[0],a[1],b2[0],b2[1],.1);return g}
/* ---------- Bäume (instanziert) ---------- */
let BAUMZ=0,KREISE=true;
function baum(x,z,art,s,kol){s=s||1;const c=a=>a[Math.floor(rnd()*a.length)];BAUMZ++;
  if(art===0){inst('cyl',x,1.5*s,z,.42*s,3*s,.42*s,0x6a4a30);const k=c([0x3f8a3a,0x468f3e,0x3a8036]);inst('sph',x,4.8*s,z,2.7*s,2.1*s,2.7*s,k);inst('blm',x+1.4*s,4.2*s,z+.7*s,1.9*s,1.6*s,1.9*s,0x4a9a44);inst('blm',x-1.2*s,4.4*s,z-.7*s,1.8*s,1.5*s,1.8*s,0x358030)}
  else if(art===1){inst('cyl',x,1.8*s,z,.3*s,3.6*s,.3*s,0x8c8a82);inst('sph',x,5.4*s,z,2.9*s,2.4*s,2.9*s,c([0x4a9a44,0x52a248]));inst('blm',x+.9*s,6.9*s,z-.3*s,1.9*s,1.5*s,1.9*s,0x5aaa50)}
  else if(art===2){inst('cyl',x,1.2*s,z,.26*s,2.4*s,.26*s,0x5a3a26);inst('con',x,3.2*s,z,2.3*s,3.6*s,2.3*s,0x2a5e3a);inst('con',x,5.3*s,z,1.85*s,3.2*s,1.85*s,0x2f6b44);inst('con',x,7.2*s,z,1.3*s,2.9*s,1.3*s,0x357a4e)}
  else if(art===3){inst('cyl',x,2.3*s,z,.17*s,4.6*s,.17*s,0xe8e4da);inst('sph',x,5.8*s,z,1.6*s,2.3*s,1.6*s,0x86c458);inst('blm',x+.5*s,4.8*s,z+.3*s,1.1*s,1.5*s,1.1*s,0x78b84c)}
  else if(art===4){inst('cyl',x,3.1*s,z,.24*s,6.2*s,.24*s,0x9a5a38);inst('sph',x,6.8*s,z,2.1*s,1*s,2.1*s,0x3f7a3a);inst('blm',x+1*s,7.7*s,z+.4*s,1.3*s,.75*s,1.3*s,0x468a44);inst('blm',x-1*s,5.9*s,z-.3*s,1.2*s,.7*s,1.2*s,0x3a7036)}
  else{inst('cyl',x,1.5*s,z,.3*s,3*s,.3*s,0x7a5a3a);inst('sph',x,4.5*s,z,2.5*s,2*s,2.5*s,kol||0x6aa83a);inst('blm',x+.9*s,4*s,z+.6*s,1.6*s,1.4*s,1.6*s,0x78b844)}
  if(KREISE)kreis(x,z,(art===2?1.15:.7)*s)}
const ARTW=[2,2,2,0,0,1,1,1,3,3,4,5];
/* kleine Bodenpflanzen */
function kindL(av,par){const g=grp(0,0,0,par);g.userData.person=1;const bl=grp(-.2,.85,0,g),br=grp(.2,.85,0,g);[bl,br].forEach(b=>{cyl(.13,.8,av.hose,0,-.42,0,b,true);box(.3,.2,.46,0x3a3a44,0,-.88,.07,b)});
  const t=cyl(.37,.9,av.jacke,0,1.3,0,g,true);t.scale.z=.3;box(.78,.12,.58,av.hose,0,.9,0,g);const al=grp(-.47,1.62,0,g),ar=grp(.47,1.62,0,g);[al,ar].forEach(a=>{cyl(.11,.7,av.jacke,0,-.34,0,a,true);sph(.12,av.haut,0,-.76,0,a)});
  if(av.rucksack)box(.55,.65,.25,av.rucksack,0,1.35,-.34,g,true);const kopf=grp(0,2.05,0,g),h=av.haar;sph(.5,av.haut,0,0,0,kopf).castShadow=true;[-1,1].forEach(x=>{sph(.085,0x1b1b1b,x*.18,.05,.46,kopf,1,1.2,.6);sph(.07,0xf2a0a0,x*.3,-.1,.42,kopf,1,.7,.4)});sph(.045,av.haut,0,-.04,.5,kopf);box(.16,.03,.03,0xa84040,0,-.14,.49,kopf);
  if(av.stil==='cap'){sph(.53,h,0,.1,-.08,kopf,1,.8,1);sph(.54,0xe0302a,0,.14,0,kopf,1,.55,1);box(.5,.06,.36,0xe0302a,0,.16,.55,kopf)}else{sph(.54,h,0,.1,-.07,kopf,1,.85,1.02);sph(.3,h,0,.36,.34,kopf,1.4,.4,.7)}
  if(av.stil==='zoepfe')[-1,1].forEach(x=>{sph(.18,h,x*.55,-.18,-.05,kopf,.8,1.6,.8);sph(.08,0xe0605a,x*.52,.04,-.03,kopf)});if(av.stil==='pferd'){sph(.2,h,0,.12,-.58,kopf,.8,1.8,.8);sph(.08,0xe0605a,0,.2,-.5,kopf)}
  return {g,bl,br,al,ar,kopf}}
function farn(x,z,s){s=s||1;const c=[0x3f9a3a,0x4aa844,0x358a34][Math.floor(rnd()*3)],a0=rnd()*6;for(let k=0;k<5;k++){const a=a0+k*1.26;inst('blm',x+Math.cos(a)*.4*s,.18*s,z+Math.sin(a)*.4*s,.52*s,.15*s,.17*s,c,-a)}}
function moos(x,z,s){s=s||1;inst('blm',x,.04,z,.55*s,.14,.48*s,0x5f9a3a,x*3)}
function pilz(x,z,s,art){s=s||1;const k=art==null?Math.floor(rnd()*3):art;inst('cyl',x,.2*s,z,.07*s,.4*s,.07*s,0xf0e8d8);inst('sph',x,.42*s,z,.2*s,.1*s,.2*s,[0xd8302a,0xa8703a,0xe8c050][k]);if(k===0){inst('sph',x+.08*s,.5*s,z,.04*s,.03*s,.04*s,0xffffff);inst('sph',x-.07*s,.48*s,z+.07*s,.04*s,.03*s,.04*s,0xffffff)}}
function heide(x,z,s){s=s||1;inst('sph',x,.2*s,z,.5*s,.22*s,.5*s,0x6a8a4a);for(let k=0;k<2;k++)inst('blm',x+(rnd()-.5)*.6*s,.34*s,z+(rnd()-.5)*.6*s,.16*s,.12*s,.16*s,k%2?0xa04ab0:0xc070c8)}
function gras(x,z,h){h=h||.8;inst('con',x,h/2,z,.1,h,.1,0x4aa040)}
function blumeI(x,z,k){const h=.35+rnd()*.3;inst('cyl',x,h/2,z,.03,h,.03,0x3f9a46);inst('blm',x,h+.04,z,.13,.1,.13,BLF[k==null?Math.floor(rnd()*6):k])}
function stumpf(x,z,s){s=s||1;cyl(.55*s,.7*s,0x6a4a32,x,.35*s,z,scene,true);cyl(.5*s,.06,0xcfa86a,x,.72*s,z,scene);cyl(.3*s,.02,0xb08850,x,.755*s,z,scene);kreis(x,z,.62*s)}
function stamm(x,z,len,rot,r){r=r||.5;const c=cyl(r,len,0x6a4a32,x,r,z,scene,true);c.rotation.z=Math.PI/2;c.rotation.y=rot||0;const dx=Math.cos(rot||0)*len/2,dz=-Math.sin(rot||0)*len/2;sperrLinie(x-dx,z-dz,x+dx,z+dz,r*.8);
  [-1,1].forEach(s=>{const e=cyl(r*.9,.05,0xcfa86a,x+s*dx*1.0,r,z+s*dz*1.0,scene);e.rotation.z=Math.PI/2;e.rotation.y=rot||0});if(r>.4)moos(x,z,.8)}
function fels(x,z,r){const g=felsen(x,z,r);if(r>.6)inst('sph',x,r*.78,z,r*.9,r*.28,r*.8,0x5f9a3a);return g}
function tisch(x,z,rot){const g=grp(x,0,z);cyl(.7,.12,0x9a6a3a,0,.9,0,g,true);cyl(.15,.9,0x6a4a32,0,.45,0,g);g.rotation.y=rot||0;kreis(x,z,.8);return g}
function nistkasten(x,z,h,rot){const g=grp(x,0,z);cyl(.07,h,0x6a4a32,0,h/2,0,g,true);box(.5,.55,.45,0xb8793c,0,h+.1,0,g,true);const r1=box(.7,.05,.34,0x6a4a2a,0,h+.5,-.12,g);r1.rotation.x=-.6;const r2=box(.7,.05,.34,0x6a4a2a,0,h+.5,.12,g);r2.rotation.x=.6;sph(.07,0x1a1410,0,h+.12,.24,g);box(.3,.04,.2,0x6a4a32,0,h-.15,.28,g);g.rotation.y=rot||0;kreis(x,z,.3);return g}
function futterhaus(x,z,s){s=s||1;const g=grp(x,0,z);cyl(.08*s,2.4*s,0x7a5230,0,1.2*s,0,g,true);box(1.3*s,.07*s,1.0*s,0xb8793c,0,2.4*s,0,g);box(1.0*s,.5*s,.8*s,0xb8793c,0,2.7*s,0,g,true);giebel(g,1.1*s,.9*s,2.95*s,0xb94a3a,0xb8793c,.55);box(.4*s,.3*s,.05,0x2a1a10,0,2.7*s,.42*s,g);for(let i=0;i<6;i++)sph(.06,0xe8c850,-.45*s+i*.18*s,2.47*s,.4*s,g,1,.5,1);kreis(x,z,.35);return g}
function holzlaterne(x,z){const g=grp(x,0,z);cyl(.09,3,0x6a4a32,0,1.5,0,g,true);box(.8,.08,.08,0x6a4a32,.3,2.9,0,g);const l=new THREE.Mesh(gBox,new THREE.MeshBasicMaterial({color:0xffe9a0}));l.position.set(.6,2.55,0);l.scale.set(.32,.4,.32);g.add(l);box(.44,.07,.44,0x4a3220,.6,2.8,0,g);kreis(x,z,.3);return g}
function bankW(x,z,rot){const g=grp(x,0,z);box(2.4,.18,.7,0x8a5a32,0,.62,0,g,true);box(2.4,.6,.1,0x8a5a32,0,1.05,-.32,g);[-1,1].forEach(s=>box(.14,.62,.64,0x6a4220,s*1,.31,0,g));g.rotation.y=rot||0;kreis(x-Math.cos(rot||0)*.8,z+Math.sin(rot||0)*.8,.55);kreis(x+Math.cos(rot||0)*.8,z-Math.sin(rot||0)*.8,.55);return g}
function schubkarre(x,z,rot,fr){const g=grp(x,0,z);g.rotation.y=rot||0;box(1.2,.35,.8,0x3b8fc4,.1,.72,0,g,true);cyl(.28,.1,0x2a2a2a,.75,.28,0,g,true).rotation.x=Math.PI/2;[-1,1].forEach(s=>{box(.08,.5,.08,0x6a4220,-.3,.28,s*.3,g);box(1.5,.07,.07,0x6a4220,-.9,.85,s*.3,g).rotation.z=.2});if(fr)for(let i=0;i<6;i++)sph(.14,fr,-.3+(i%3)*.32,.95+(i>2?.1:0),(i%2-.5)*.4,g);kreis(x,z,.8);return g}
function hutAuf(m,col,s){s=s||1;cyl(.66*s,.07,col,0,.36,0,m.kopf);cyl(.4*s,.36,col,0,.56,0,m.kopf)}
function zeltK(x,z,rot,col){const g=grp(x,0,z);g.rotation.y=rot||0;[-1,1].forEach(s=>{const r=box(.1,2.7,3.2,col,s*.72,1.15,0,g,true);r.rotation.z=s*.55});box(.9,1.3,.08,0x2a2018,0,.7,1.62,g);box(.12,.12,3.3,0x6a4a32,0,2.3,0,g);sperrKasten(x,z,3,3.4,rot||0);return g}
function tipi(x,z,col,s){s=s||1;const g=grp(x,0,z);cone(2.1*s,4.6*s,col,0,2.3*s,0,g,true);for(let i=0;i<9;i++){const a=i*.7;cyl(.04,1.5*s,0x7a5230,Math.cos(a)*.3*s,4.7*s,Math.sin(a)*.3*s,g).rotation.set(Math.sin(a)*.18,0,-Math.cos(a)*.18)}box(1.1*s,2.1*s,.06,0x2a2018,0,1.1*s,2.0*s,g);kreis(x,z,2.1*s);return g}
function bauwagen(x,z,rot,col){const g=grp(x,0,z);g.rotation.y=rot||0;box(4.4,2.1,2.2,col,0,1.9,0,g,true);const d=box(4.6,.5,2.4,0x6a4220,0,3.1,0,g);box(4.6,.3,2.4,0x5a3a20,0,3.3,0,g);[-1,1].forEach(s=>{const w=cyl(.7,.3,0x2a2a2a,s*1.4,.7,1.15,g,true);w.rotation.x=Math.PI/2;const w2=cyl(.7,.3,0x2a2a2a,s*1.4,.7,-1.15,g,true);w2.rotation.x=Math.PI/2});box(.9,1.4,.1,0x7a5230,-1.2,1.5,1.12,g);box(1.0,.8,.1,0xcfeaf5,.9,2.1,1.12,g);box(1.1,.1,.14,0xffffff,.9,1.65,1.14,g);box(.6,1.5,.6,0x6a6a70,1.5,3.9,-.6,g);box(1.6,.12,.12,0x6a4220,3,1.0,0,g);sperrKasten(x,z,4.7,2.5,rot||0);return g}
function leiterB(x,z,rot,h){const g=grp(x,0,z);g.rotation.y=rot||0;[-.4,.4].forEach(s=>box(.08,h,.08,0x7a5230,s,h/2,0,g));for(let i=1;i<h/.45;i++)box(.8,.06,.06,0x8a5a32,0,i*.45,0,g);g.rotation.x=-.18;return g}
/* ==================== Tiere (schauen nach +x) ==================== */
/* Allgemeiner Vierbeiner: Körper, vier Beine, Hals mit Kopf (Ohren, Augen, Schnauze), Schwanz; o.x(g,kopf,schwanz,hals) für Besonderheiten */
function vier(par,o){const g=grp(0,0,0,par),f=o.f,w=o.w||f,d=o.d||0x2a2018,h=o.h,bl=o.bl,bh=o.bh,bw=o.bw,hr=o.hr,lr=o.lr;
  sph(1,f,0,h,0,g,bl,bh,bw).castShadow=true;if(o.bauch)sph(1,w,bl*.12,h-bh*.5,0,g,bl*.85,bh*.55,bw*.88);
  const lh=h-bh*.25;[[-.62,1],[-.62,-1],[.6,1],[.6,-1]].forEach(p=>{cyl(lr,lh,o.lf||f,bl*p[0],lh/2,bw*.58*p[1],g,true);sph(lr*1.2,d,bl*p[0]+lr*.6,lr*.45,bw*.58*p[1],g,1.5,.55,1)});
  const nk=grp(bl*.78,h+bh*.2,0,g),kh=grp(0,o.nl,0,nk);cyl(o.nr,o.nl,o.nf||f,0,o.nl/2,0,nk,true);
  sph(hr,o.hf||f,hr*.35,0,0,kh,o.hl||1.5,1,.85).castShadow=true;sph(hr*.55,o.sc||w,hr*1.35,-hr*.28,0,kh,1.3,.78,.8);sph(hr*.17,0x1a1414,hr*2.05,-hr*.2,0,kh);
  [-1,1].forEach(z=>{sph(hr*.2,0x16110d,hr*.95,hr*.32,z*hr*.62,kh);sph(hr*.07,0xffffff,hr*1.03,hr*.4,z*hr*.7,kh);cone(hr*.34,hr*(o.oh||1.1),o.ef||f,-hr*.2,hr*.95,z*hr*.55,kh).rotation.x=z*.35});
  const tl=grp(-bl*.92,h+bh*.25,0,g);if(!o.notail)sph(o.tr,o.tc||f,-o.tr*.7,-o.tr*.1,0,tl,o.tl||1.1,.8,.8);
  if(o.x)o.x(g,kh,tl,nk);
  const ph=rnd()*6;g.userData.anim=t=>{const u=Math.max(0,Math.sin(t*.35+ph)),a=o.na+(o.gr||0)*u;nk.rotation.z=-a;kh.rotation.z=a-o.ht-u*(o.gr?.6:0)+Math.sin(t*.9)*.06;tl.rotation.y=Math.sin(t*(o.tw||3))*.35};return g}
function geweih(kh,hr,s){[-1,1].forEach(z=>{const a=grp(-hr*.3,hr*.7,z*hr*.5,kh);a.rotation.set(z*.4,0,.5);cyl(.045*s,1.3*s,0xd8c8a0,0,.65*s,0,a);for(let i=0;i<3;i++)cone(.035*s,.5*s,0xd8c8a0,.1*s,(.45+i*.32)*s,0,a).rotation.z=-.75;cone(.03*s,.4*s,0xd8c8a0,0,1.35*s,0,a)})}
const rehM=automerge(function(par,kitz){return vier(par,{f:0xb5793e,w:0xf0e6d0,d:0x4a3220,lf:0xa06a36,sc:0xe6d8bc,h:1.2,bl:.85,bh:.42,bw:.34,lr:.06,bauch:1,na:.55,nl:.85,nr:.12,hr:.2,hl:1.6,ht:.3,gr:1,oh:1.7,tr:.12,tl:1,
  x:(g,kh,tl)=>{sph(.3,0xf6eedc,-.8,1.2,0,g,.5,1,.9);if(kitz)for(let i=0;i<10;i++)sph(.06,0xf6eedc,Math.cos(i*1.7)*.7,1.52+Math.sin(i*2.3)*.06,Math.sin(i*1.7)*.28,g)}})});
const hirschM=automerge(function(par,kuh){return vier(par,{f:kuh?0x8a6038:0x7a5230,w:0xcdbb98,d:0x2a1d14,lf:0x6a4426,sc:0x9a7a58,nf:kuh?0x8a6038:0x5a3a22,h:kuh?1.6:1.85,bl:kuh?1.1:1.3,bh:kuh?.52:.62,bw:kuh?.42:.5,lr:kuh?.085:.1,bauch:1,na:.65,nl:kuh?.9:1.05,nr:kuh?.18:.22,hr:kuh?.26:.3,hl:1.7,ht:.2,gr:1.1,oh:1.2,tr:.18,tl:1,
  x:(g,kh,tl,nk)=>{if(!kuh){sph(.4,0x4a2e1a,.05,.6,0,nk,1.1,1.5,1.2);geweih(kh,.3,1)}sph(.25,0xe8d8b8,kuh?-1.05:-1.2,kuh?1.6:1.85,0,g,.5,1,.8)}})});
const fuchsM=automerge(function(par){return vier(par,{f:0xd8602a,w:0xf7efe0,d:0x1a1410,lf:0x2a1a12,sc:0xf7efe0,h:.68,bl:.7,bh:.3,bw:.26,lr:.055,bauch:1,na:.5,nl:.28,nr:.13,hr:.22,hl:1.5,ht:.15,gr:.7,oh:1.6,ef:0x2a1a12,tr:.3,tl:2.4,tw:2.2,
  x:(g,kh,tl)=>{sph(.2,0xf7efe0,-.88,-.03,0,tl,1,.8,.8)}})});
const wildschweinM=automerge(function(par,frisch){return vier(par,{f:frisch?0x6a5238:0x4e4034,w:0x5e4e3e,d:0x2a2018,sc:0x8a7a6a,h:.98,bl:1.15,bh:.62,bw:.52,lr:.12,na:.05,nl:.35,nr:.4,hr:.42,hl:1.7,ht:.2,gr:.5,oh:.7,tr:.1,tl:1.2,tw:5,
  x:(g,kh)=>{sph(.14,0x9a7a68,.88,-.12,0,kh,.55,1.2,1.25);[-1,1].forEach(z=>cone(.045,.26,0xf4ecd8,.7,-.28,z*.2,kh).rotation.z=-.4);
    if(frisch){[.05,.38,.62].forEach((q,i)=>{const k=Math.sqrt(1-q*q);[-1,1].forEach(z=>box(2.2*k,.06,.05,0xe0bc7a,0,.98+.62*q,z*(.52*k+.01),g))})}else for(let i=0;i<5;i++)cone(.12,.34,0x2e251c,.8-i*.4,1.58,0,g)}})});
const dachsM=automerge(function(par){return vier(par,{f:0x8d8d90,w:0x6a6a6e,d:0x1a1a1a,lf:0x1a1a1a,hf:0xf2f2f0,sc:0xf2f2f0,h:.5,bl:.8,bh:.4,bw:.36,lr:.1,na:.1,nl:.22,nr:.22,hr:.26,hl:1.7,ht:.1,gr:.5,oh:.6,ef:0xf2f2f0,tr:.12,tl:1.3,
  x:(g,kh)=>{[-1,1].forEach(z=>sph(.13,0x1a1a1a,.14,.2,z*.1,kh,1.9,.25,.4))}})});
const rueckepferdM=automerge(function(par){return vier(par,{f:0x8a4a22,w:0x8a4a22,d:0x2a1d14,lf:0x8a4a22,sc:0x6a3818,h:1.95,bl:1.3,bh:.75,bw:.52,lr:.17,na:.75,nl:1.15,nr:.3,hr:.34,hl:1.9,ht:.35,gr:1.2,oh:1.4,notail:1,
  x:(g,kh,tl,nk)=>{box(.12,1.1,.36,0xe8d8b0,-.3,.6,0,nk);box(.1,.3,.2,0xe8d8b0,.4,.24,0,kh);cone(.18,1.5,0xe8d8b0,-.1,-.7,0,tl).rotation.z=Math.PI;cyl(.4,.34,0x5a3418,0,.3,0,nk);[-.62,.6].forEach(p=>[-1,1].forEach(z=>cyl(.21,.5,0xe8d8b0,1.3*p,.25,.52*.58*z,g)))}})});
function hase0(par){const g=grp(0,0,0,par),f=0xa8845a;sph(.4,f,0,.4,0,g,1.2,.9,.8).castShadow=true;sph(.28,f,.4,.7,0,g);[-1,1].forEach(z=>sph(.1,f,.35,1.15,z*.1,g,.6,2.4,.4));sph(.1,0xffffff,-.5,.45,0,g);[-1,1].forEach(z=>{sph(.05,0x111111,.63,.78,z*.14,g);sph(.2,f,-.1,.2,z*.28,g,1.4,.8,.6)});sph(.04,0xe8788a,.67,.7,0,g);
  g.userData.anim=t=>{g.position.y=Math.max(0,Math.sin(t*2.2))*.25};return g}
const haseM=automerge(hase0);
function eichM0(par){const g=grp(0,0,0,par),f=0xb5651d;sph(.22,f,0,.3,0,g,1.3,1,.8);sph(.16,0xf0e2cc,.1,.26,0,g,1,.9,.7);[-1,1].forEach(s=>cyl(.04,.25,f,.12,.1,s*.1,g));
  const kopf=grp(.28,.5,0,g);sph(.15,f,0,0,0,kopf);sph(.045,0x111111,.1,.04,.1,kopf);sph(.045,0x111111,.1,.04,-.1,kopf);sph(.03,0x111111,.16,-.02,0,kopf);[-1,1].forEach(s=>{cone(.04,.12,f,-.03,.17,s*.07,kopf);sph(.02,0x2a1a10,-.03,.235,s*.07,kopf)});
  const sw=grp(-.25,.3,0,g);sph(.18,0xc9772a,-.15,.25,0,sw,.8,1.8,.7);
  g.userData.anim=t=>{kopf.rotation.z=Math.sin(t*3)*.2;sw.rotation.z=Math.sin(t*2.2)*.15};return g}
const eichM=automerge(eichM0);
function emmaM0(par){const g=eichM0(par);const sc=new THREE.Mesh(new THREE.TorusGeometry(.12,.045,5,10),mat(0xd8302a));sc.rotation.x=Math.PI/2;sc.position.set(.2,.34,0);g.add(sc);box(.1,.2,.05,0xd8302a,.14,.22,.12,g);
  box(.2,.22,.12,0x3b6fc4,-.02,.32,.2,g);box(.22,.04,.14,0xf5f5f5,-.02,.44,.2,g);box(.04,.3,.04,0x3b6fc4,.04,.4,.14,g);return g}
const emmaM=automerge(emmaM0);
function igelM(par){const g=grp(0,0,0,par);sph(.5,0x6a5238,0,.42,0,g,1.3,.95,1).castShadow=true;for(let i=0;i<34;i++){const a=i*2.4,b=.3+((i*37)%10)/10*1.1;const px=-.1+Math.sin(b)*Math.cos(a)*.55,py=.42+Math.cos(b)*.45,pz=Math.sin(b)*Math.sin(a)*.5;const c=cone(.07,.3,i%3?0x4a3a28:0x8a7452,px*1.2,py,pz,g);c.rotation.z=-b*Math.cos(a);c.rotation.x=b*Math.sin(a)}
  const kopf=grp(.62,.3,0,g);sph(.22,0xd8b890,0,0,0,kopf,1.3,.9,.85);sph(.06,0x111111,.3,-.02,0,kopf);[-1,1].forEach(z=>{sph(.04,0x111111,.18,.1,z*.13,kopf);sph(.05,0xd8b890,-.02,.17,z*.15,kopf)});
  [[-.3,.22],[-.3,-.22],[.3,.22],[.3,-.22]].forEach(p=>sph(.07,0xc8a880,p[0],.07,p[1],g,1.4,.8,1));g.userData.anim=t=>{kopf.rotation.z=Math.sin(t*1.6)*.15};return g}
const igel=automerge(igelM);
function frosch(par){const g=grp(0,0,0,par);sph(.25,0x4aa84e,0,.2,0,g,1.2,.8,1).castShadow=true;sph(.2,0xe8f0b0,.06,.12,0,g,1,.6,.9);[-1,1].forEach(z=>{sph(.08,0xffd040,.18,.38,z*.1,g);sph(.045,0x111111,.23,.39,z*.1,g,.6,1,1);sph(.13,0x3f9a46,-.15,.1,z*.2,g,1.6,.7,.8);cyl(.04,.22,0x3f9a46,.2,.1,z*.18,g)});
  g.userData.anim=t=>{g.position.y=Math.max(0,Math.sin(t*2.6))*.5;g.rotation.z=Math.max(0,Math.sin(t*2.6))*.2};return g}
function eule2(par,ohr){const g=grp(0,0,0,par),f=ohr?0x9a6a3a:0x7a5a40,b=ohr?0xe0b878:0xcfc0a8;
  sph(.5,f,0,.7,0,g,1,1.3,.9).castShadow=true;sph(.4,b,.28,.62,0,g,.45,1.15,.8);[-1,1].forEach(s=>{sph(.3,0x6a4a32,-.1,.62,s*.45,g,.45,1.3,.5);box(.14,.1,.26,0xe8b030,.1,.04,s*.2,g)});
  const kopf=grp(0,1.52,0,g);sph(.45,f,0,0,0,kopf,1,.95,1);sph(.36,b,.2,-.02,0,kopf,.5,1,1.25);
  [-1,1].forEach(s=>{sph(.17,ohr?0xf0a020:0x16110d,.4,.08,s*.2,kopf,.4,1,1);sph(.075,0x0a0806,.45,.08,s*.2,kopf,.4,1,1);if(ohr)cone(.09,.5,f,-.05,.55,s*.3,kopf)});
  cone(.07,.2,0xd8b848,.5,-.1,0,kopf).rotation.z=-Math.PI/2;g.userData.anim=t=>{kopf.rotation.y=Math.sin(t*.7)*.9};return g}
const kauzM=automerge(p=>eule2(p,false)),ohreuleM=automerge(p=>eule2(p,true));
function spechtM(par){const g=grp(0,0,0,par);sph(.2,0x1a1a1e,0,0,0,g,.8,1.9,.7).castShadow=true;sph(.17,0xf4f0e6,.08,.05,0,g,.5,1.2,.9);sph(.1,0xd8302a,-.02,-.4,0,g,.9,.7,.9);[-1,1].forEach(z=>{sph(.17,0x1a1a1e,-.08,.05,z*.2,g,.35,1.4,.4);sph(.06,0xf4f0e6,-.05,.08,z*.26,g,.3,.9,.3)});
  const kopf=grp(.04,.45,0,g);sph(.15,0x1a1a1e,0,0,0,kopf);sph(.09,0xd8302a,-.08,.05,0,kopf,.8,.8,1.1);sph(.07,0xf4f0e6,.05,-.04,0,kopf,1,.8,1.5);cone(.04,.3,0x2a2a2a,.28,-.02,0,kopf).rotation.z=-Math.PI/2;[-1,1].forEach(z=>{sph(.04,0xffffff,.1,.04,z*.11,kopf);sph(.02,0x111111,.13,.04,z*.12,kopf)});
  box(.1,.4,.04,0x1a1a1e,-.2,-.5,0,g).rotation.z=.4;g.userData.anim=t=>{const p=Math.max(0,Math.sin(t*7))*(Math.sin(t*.9)>0?1:0);kopf.rotation.z=-p*.5;kopf.position.x=.04+p*.12};return g}
const spechtA=automerge(spechtM);
function fledermaus(par,fl){const g=grp(0,0,0,par),f=0x4a3a32;sph(.2,f,0,0,0,g,1.1,1.25,.9);const kopf=grp(.05,.2,0,g);sph(.12,f,0,0,0,kopf);[-1,1].forEach(z=>{cone(.05,.16,f,-.04,.12,z*.07,kopf);sph(.025,0xf0e0d0,.1,.02,z*.05,kopf)});sph(.04,0xd8a8a0,.12,-.03,0,kopf);
  if(fl){const w=[-1,1].map(s=>{const p=grp(0,.08,s*.12,g);box(.5,.025,.9,f,0,0,s*.45,p);box(.3,.025,.6,f,-.1,0,s*.85,p);return p});vm(g,w[0],w[1]);g.userData.anim=t=>{w[0].rotation.x=Math.sin(t*14)*.8;w[1].rotation.x=-Math.sin(t*14)*.8}}
  else{[-1,1].forEach(s=>sph(.24,0x3a2c26,0,0,s*.16,g,.9,1.4,.3));g.userData.anim=t=>{g.rotation.z=Math.sin(t*1.3)*.05}}return g}
function ameise(par){const g=grp(0,0,0,par),a=0x3a2418,t=0xb8442a,k=0x2a1a14;sph(.5,a,-.9,.8,0,g,1.35,1,.95).castShadow=true;sph(.3,t,-.15,.76,0,g,1.1,.9,.85);sph(.28,k,.45,.82,0,g,1.1,1,1);
  [-1,1].forEach(s=>{sph(.07,0xffffff,.62,.92,s*.19,g);sph(.04,0x111111,.67,.92,s*.2,g);cone(.05,.28,0x4a3020,.78,.7,s*.12,g).rotation.z=-Math.PI/2+s*.4;const an=cyl(.025,.8,k,.62,1.25,s*.12,g);an.rotation.z=-.7;an.rotation.x=-s*.3});
  [-.35,-.12,.1].forEach((x,i)=>[-1,1].forEach(s=>{const l=grp(x,.74,s*.18,g);l.rotation.x=-s*(.9+i*.1);cyl(.035,.9,k,0,-.45,0,l);l.rotation.y=(i-1)*.45*s}));
  g.userData.anim=t=>{g.rotation.z=Math.sin(t*2)*.03};return g}
function wurm(x,z,rot,s){const g=grp(x,0,z);g.rotation.y=rot||0;s=s||1;for(let i=0;i<10;i++){const u=i/9;sph(.2*s*(i===0?.9:1),i===3||i===4?0xe0a0a0:0xc47a82,(u-.5)*4*s,.2*s,Math.sin(u*6.5)*.55*s,g,1.15,1,1)}sph(.05*s,0x2a1a1a,-2.1*s,.28*s,.3*s,g);kreis(x,z,1.4*s);return g}
function assel(x,z,rot,s){const g=grp(x,0,z);g.rotation.y=rot||0;s=s||1;for(let i=0;i<7;i++){const u=i/6,r=.5*(1-Math.abs(u-.35)*.8);sph(r*s,i%2?0x82828c:0x72727c,(.5-u)*2.4*s,.3*s,0,g,.7,.55,1.2)}[-1,1].forEach(q=>{sph(.06*s,0x111111,1.2*s,.42*s,q*.2*s,g);for(let i=0;i<5;i++)cyl(.025*s,.5*s,0x4a4a52,(.45-i*.38)*s,.12*s,q*.55*s,g).rotation.x=q*.8;cyl(.02*s,.8*s,0x4a4a52,1.35*s,.5*s,q*.2*s,g).rotation.z=-1.1});kreis(x,z,1.2*s);return g}
function schnecke(x,z,rot,s){const g=grp(x,0,z);g.rotation.y=rot||0;s=s||1;sph(.35*s,0xc8b890,.1*s,.2*s,0,g,2.1,.5,.7);sph(.5*s,0xb88a4a,-.15*s,.65*s,0,g,1,1,.7);const t=new THREE.Mesh(new THREE.TorusGeometry(.3*s,.07*s,5,12),mat(0x8a5a2a));t.position.set(-.15*s,.65*s,.34*s);g.add(t);[-1,1].forEach(q=>{cyl(.03*s,.5*s,0xc8b890,.7*s,.55*s,q*.12*s,g).rotation.z=-.3;sph(.06*s,0x111111,.78*s,.8*s,q*.14*s,g)});kreis(x,z,1);return g}
function libelle(cx,cz,r,y,ph,farbe){const g=grp(cx,y,cz);cyl(.035,1.1,farbe,.1,0,0,g).rotation.z=Math.PI/2;sph(.1,0x1a8a4a,.68,.02,0,g);[-1,1].forEach(s=>sph(.06,0x2a5ac8,.7,.05,s*.08,g));const w=[-1,1].map(s=>{const p=grp(.25,.06,0,g);[.0,-.2].forEach(x=>box(.16,.012,.5,0xe4f4ff,x,0,s*.28,p));return p});
  g.userData.anim=t=>{const a=t*1.1+ph,x=cx+Math.cos(a)*r,z=cz+Math.sin(a*1.4)*r*.7;g.position.set(x,y+Math.sin(t*2+ph)*.5,z);g.rotation.y=Math.atan2(-Math.cos(a*1.4)*1.4*r*.7,-Math.sin(a)*r);w[0].rotation.x=Math.sin(t*30)*.5;w[1].rotation.x=-Math.sin(t*30)*.5};leben(g,ph);return vm(g,w[0],w[1])}
function falter(cx,cz,r,y,ph,farbe){const g=grp(cx,y,cz);sph(.07,0x3a2a22,0,0,0,g,2,.5,.5);const fl=[-1,1].map(s=>sph(.3,farbe,0,0,s*.3,g,.9,.1,1.1));g.userData.anim=t=>{const a=t*.5+ph;g.position.set(cx+Math.cos(a)*r,y+Math.sin(t*1.3+ph)*.4,cz+Math.sin(a)*r*.7);g.rotation.y=Math.atan2(-.7*Math.cos(a),-Math.sin(a));fl[0].rotation.x=Math.sin(t*14)*.7;fl[1].rotation.x=-Math.sin(t*14)*.7};leben(g,ph);return vm(g,fl[0],fl[1])}
function vogelM(par,f,bf,s){const g=grp(0,0,0,par);sph(.15,f,0,.2,0,g,1.3,1,.9);sph(.11,bf,.07,.15,0,g,1.1,.8,.8);sph(.09,f,.18,.32,0,g);cone(.025,.07,0xe8a030,.27,.32,0,g).rotation.z=-Math.PI/2;[-1,1].forEach(z=>sph(.018,0x111111,.23,.35,z*.05,g));box(.22,.03,.08,f,-.26,.22,0,g).rotation.z=.4;cyl(.012,.12,0x5a4a3a,0,.06,.04,g);cyl(.012,.12,0x5a4a3a,0,.06,-.04,g);g.scale.setScalar(s||1);return g}
const SV=[[0x4a88c8,0xf2d030],[0xd8602a,0xf4ecd8],[0x6a5038,0xd8c8a8],[0x2a2a2a,0x3a3a3a],[0xd8c030,0xf6f0d0],[0x2a9ad8,0xe07a30]];
function sitz(x,y,z,ry,k,s){const v=vogelM(scene,SV[k][0],SV[k][1],s||1.5);v.position.set(x,y,z);v.rotation.y=ry;return v}
function flieger(cx,cz,r,y,ph,sp,f1,f2){const g=grp(0,y,0);sph(.12,f1,0,0,0,g,1.6,.7,.7);box(.14,.05,.1,f2,.17,0,0,g);const fl=[-1,1].map(s=>box(.5,.03,.18,f1,0,.02,s*.25,g));g.scale.setScalar(1.6);
  g.userData.anim=t=>{const a=t*sp+ph,x=cx+Math.cos(a)*r,z=cz+Math.sin(a)*r*.8,vx=-Math.sin(a)*r,vz=Math.cos(a)*r*.8;g.position.set(x,y+Math.sin(t*.8+ph)*1.8,z);g.rotation.y=Math.atan2(-vz,vx);fl[0].rotation.x=Math.sin(t*16)*.7;fl[1].rotation.x=-Math.sin(t*16)*.7};leben(g,ph);return vm(g,fl[0],fl[1])}
function biberM(par){const g=grp(0,0,0,par),f=0x6b4a30,d=0x4a3220;sph(.55,f,0,.5,0,g,1.35,.85,.85).castShadow=true;[[-.35,.25],[-.35,-.25],[.4,.25],[.4,-.25]].forEach(p=>cyl(.08,.25,d,p[0],.12,p[1],g));[-1,1].forEach(s=>box(.35,.04,.18,d,-.45,.03,s*.27,g));
  const kopf=grp(.78,.62,0,g);sph(.3,f,0,0,0,kopf,1.1,1,.95);sph(.13,0x8a6a48,.28,-.08,0,kopf,1,.8,1);sph(.05,0x111111,.4,-.02,0,kopf);[-1,1].forEach(s=>{box(.04,.1,.03,0xf2a43a,.38,-.17,s*.03,kopf);sph(.04,0x111111,.2,.1,s*.2,kopf);sph(.08,d,-.05,.26,s*.18,kopf,.6,1,.6)});
  cyl(.03,.8,0x8a5a32,.42,-.14,0,kopf).rotation.x=Math.PI/2;sph(.35,0x2a2420,-1.0,.2,0,g,1.5,.12,.85).rotation.z=.15;g.userData.anim=t=>{kopf.rotation.z=Math.sin(t*1.8)*.12};return g}
const biber=automerge(biberM);
function ente0(par){const g=grp(0,0,0,par);sph(.5,0xc8a878,0,.35,0,g,1.3,.7,.85).castShadow=true;sph(.3,0xc8a878,-.55,.55,0,g,.8,.9,.6);cyl(.09,.4,0x2f7a4a,.4,.65,0,g);
  const kopf=grp(.45,.9,0,g);sph(.22,0x2f7a4a,0,0,0,kopf);box(.28,.08,.2,0xf2b230,.24,-.04,0,kopf);sph(.035,0x111111,.1,.07,.13,kopf);sph(.035,0x111111,.1,.07,-.13,kopf);
  g.userData.anim=t=>{kopf.rotation.z=Math.sin(t*1.5)*.25;g.rotation.z=Math.sin(t*1.1)*.03};return g}
const ente=automerge(ente0);
function fischK(par,f){f=f||0x8aa0a8;const g=grp(0,0,0,par);sph(.4,f,0,0,0,g,1.5,.55,.5);sph(.2,0xe8eef0,.05,-.12,0,g,1.7,.35,.6);cone(.28,.5,0xa8b8bc,-.75,0,0,g).rotation.z=Math.PI/2;box(.3,.22,.04,f,0,.28,0,g);sph(.05,0x111111,.45,.1,.2,g);sph(.05,0x111111,.45,.1,-.2,g);return vm(g)}
function schwarm(geo,farbe,n,fn){const im=new THREE.InstancedMesh(geo,new THREE.MeshLambertMaterial({color:farbe}),n);im.frustumCulled=false;scene.add(im);const M=new THREE.Matrix4(),Q=new THREE.Quaternion(),P=new THREE.Vector3(),S=new THREE.Vector3(),E=new THREE.Euler();
  lebendig.push({o:{userData:{anim:t=>{if(Math.hypot(camera.position.x-im.userData.cx,camera.position.z-im.userData.cz)>130){im.visible=false;return}im.visible=true;for(let i=0;i<n;i++){const a=fn(i,t);P.set(a[0],a[1],a[2]);S.set(a[3],a[4],a[5]);Q.setFromEuler(E.set(0,a[6]||0,0));M.compose(P,Q,S);im.setMatrixAt(i,M)}im.instanceMatrix.needsUpdate=true}}},ph:0});const a0=fn(0,0);im.userData.cx=a0[0];im.userData.cz=a0[2];return im}
const froschM=automerge(frosch);
function marienkaefer(x,z){sph(.14,0xd8302a,x,.14,z,scene,1.1,.7,1);sph(.05,0x1a1a1a,x+.1,.17,z+.05,scene)}
const hundM=automerge(function(par){return vier(par,{f:0x8a5a32,w:0xf6f2ea,d:0x3a2a20,sc:0xe8d8c0,h:.72,bl:.65,bh:.3,bw:.24,lr:.07,bauch:1,na:.45,nl:.3,nr:.14,hr:.22,hl:1.4,ht:.3,oh:1.2,ef:0x5a3a22,tr:.1,tl:2.6,tw:7})});
/* Farbe dunkler (f < 1) oder heller (f > 1, begrenzt) */
const dk=(c,f)=>{const q=new THREE.Color(c).multiplyScalar(f);q.r=Math.min(1,q.r);q.g=Math.min(1,q.g);q.b=Math.min(1,q.b);return q.getHex()};
function wp(x,z,rot,jk,hs,hr,st,ruck,s,kr){const m=kindL({jacke:jk,hose:hs,haut:0xe8b98f,haar:hr,stil:st||'kurz',rucksack:ruck||null},scene);m.g.position.set(x,0,z);m.g.rotation.y=rot||0;m.g.scale.setScalar(s||1.25);if(kr!==0)kreis(x,z,.5);return m}
function huegel(cx,cz,rx,ry,rz,col){const g=sph(1,col,cx,0,cz,scene,rx,ry,rz);g.castShadow=true;kreis(cx,cz,Math.min(rx,rz)*.95);return g}
function loch(cx,cz,rx,ry,rz,dx,dy,r){const k=1-(dx/rx)*(dx/rx)-(dy/ry)*(dy/ry),dz=rz*Math.sqrt(Math.max(.05,k)),x=cx+dx,z=cz+dz;sph(r*1.35,0x8a6a42,x,dy,z-.12,scene,1.1,1.05,.35);sph(r,0x16100a,x,dy,z+.02,scene,1.1,.95,.5)}
function astBis(){}
function busch(x,z,s,k){s=s||1;inst('sph',x,.55*s,z,.9*s,.7*s,.9*s,k||0x3f8a3a);inst('sph',x+.5*s,.6*s,z+.3*s,.6*s,.5*s,.6*s,0x56a04a);kreis(x,z,.8*s)}
/* ---------- Wasser-Hilfen ---------- */
function seerose(x,z,s,blume){s=s||1;inst('sph',x,.22,z,.55*s,.03,.55*s,0x3f9a46,nr()*6);inst('sph',x+.42*s,.215,z+.1*s,.3*s,.03,.3*s,0x4aa84e);if(blume)inst('sph',x,.3,z,.17*s,.12*s,.17*s,[0xf8a8c8,0xffffff,0xf8c8d8][Math.floor(nr()*3)])}
function schilfAm(cx,cz,r,a0,a1,n){for(let i=0;i<n;i++){const a=a0+(a1-a0)*nr(),rr=r+.2+nr()*.9,h=1.5+nr()*1.1,x=cx+Math.cos(a)*rr,z=cz+Math.sin(a)*rr;inst('cyl',x,h/2,z,.04,h,.04,0x8a9a4a);if(i%2)inst('con',x,h,z,.09,.38,.09,0x6a3a22);else inst('con',x,h*.9,z,.05,h*.55,.05,0x7aa84a)}}
function schwimm(g,cx,cz,rx,rz,v,ph,y){g.userData.keep=1;lebendig.push({o:{userData:{anim:t=>{const a=t*v+ph,x=cx+Math.cos(a)*rx,z=cz+Math.sin(a)*rz,vx=-Math.sin(a)*rx,vz=Math.cos(a)*rz;g.position.set(x,y,z);g.rotation.y=Math.atan2(-vz,vx)}}},ph:0})}
function froschAuf(x,y,z,s){const w=grp(x,y,z),f=froschM(w);w.scale.setScalar((s||1)*1.7);w.rotation.y=nr()*6;leben(f);w.userData.keep=1;return w}
function reiher(x,z,rot){const g=grp(x,0,z);g.rotation.y=rot||0;cyl(.05,1.6,0xd8b030,0,.8,.12,g);cyl(.05,1.6,0xd8b030,0,.8,-.12,g);sph(.5,0x9aa4ac,0,1.9,0,g,1.5,.8,.7);sph(.3,0xf0f0f0,.5,2.0,0,g,1,.8,.8);const hl=grp(.7,2.1,0,g);cyl(.07,1.1,0xf0f0f0,.1,.55,0,hl).rotation.z=-.25;sph(.17,0xf0f0f0,.3,1.1,0,hl);cone(.05,.6,0xe8b030,.7,1.1,0,hl).rotation.z=-Math.PI/2;sph(.04,0x111111,.37,1.15,.08,hl);box(.5,.08,.1,0x1a1a20,.05,1.2,0,hl);cone(.15,.8,0x6a747c,-.9,1.8,0,g).rotation.z=1.4;kreis(x,z,.4);return g}
function flugF(cx,cz,r,y,ph,s){const g=fledermaus(scene,true),an=g.userData.anim;g.scale.setScalar(s||1.6);g.userData.anim=t=>{an(t);const a=t*.9+ph,x=cx+Math.cos(a)*r,z=cz+Math.sin(a*1.3)*r*.8;g.position.set(x,y+Math.sin(t*1.7+ph)*.8,z);g.rotation.y=Math.atan2(-Math.cos(a*1.3)*1.3*r*.8,-Math.sin(a)*r)};g.userData.keep=1;leben(g,ph);return g}
function feuer(x,z,s){s=s||1;const f=grp(x,.2,z);[0,1.2,2.4].forEach(a=>cyl(.12*s,1.5*s,0x4a3220,0,.1,0,f).rotation.set(Math.PI/2,0,a));for(let i=0;i<9;i++){const a=i/9*6.283;sph(.3*s,0x8a8f96,x+Math.cos(a)*1.2*s,.2,z+Math.sin(a)*1.2*s,scene,1.2,.8,1)}kreis(x,z,1.4*s);
  const FL=[[0xff5a1a,.5,1.4,0,0],[0xff9a2a,.38,1.05,.25,.1],[0xffd040,.26,.8,-.2,.12]].map(p=>{const m=new THREE.Mesh(gCone,new THREE.MeshBasicMaterial({color:p[0]}));m.scale.set(p[1]*s,p[2]*s,p[1]*s);m.position.set(p[3]*s,p[2]*s/2,p[4]*s);f.add(m);return{m,h:p[2]*s,w:p[1]*s}});
  f.userData.keep=1;lebendig.push({o:{userData:{anim:t=>{FL.forEach((q,i)=>{const k=1+Math.sin(t*9+i*2)*.16+Math.sin(t*15+i)*.08;q.m.scale.set(q.w*(2-k),q.h*k,q.w*(2-k));q.m.position.y=q.h*k/2})}}},ph:0});rauch(scene,x+.2,1.8*s,z);return f}
function biene(cx,cz,r,y,ph,hummel){const g=grp(cx,y,cz),sz=hummel?1.5:1;sph(.12*sz,hummel?0x3a3a3a:0xf2c230,0,0,0,g,1.4,1,1).castShadow=false;[-.05,.06].forEach(x=>sph(1,0x2a2a2a,x*sz,0,0,g,.03,.125*sz,.125*sz));if(hummel)sph(.1,0xf2c230,.1,0,0,g,1,.9,.9);[-1,1].forEach(z=>sph(.022,0x111111,.18*sz,.04,z*.07,g));const fl=[-1,1].map(s=>box(.16,.02,.2,0xe8f4ff,0,.12,s*.14,g));g.userData.anim=t=>{const a=t*1.4+ph;g.position.set(cx+Math.cos(a)*r,y+Math.sin(t*2+ph)*.4,cz+Math.sin(a*1.3)*r);g.rotation.y=-a;fl[0].rotation.x=Math.sin(t*40)*.6;fl[1].rotation.x=-Math.sin(t*40)*.6};leben(g,ph);return vm(g,fl[0],fl[1])}
function bohlen(pts,w){const s=spl(pts,1.15);for(let i=0;i<s.length-1;i++){const a=s[i],c=s[i+1],th=Math.atan2(-(c[1]-a[1]),c[0]-a[0]);const p=box(.5,.1,w,0x8a6a42,(a[0]+c[0])/2,.2,(a[1]+c[1])/2,scene,true);p.rotation.y=th;p.receiveShadow=true;if(i%4===0)box(.16,.5,w+.3,0x5a3a20,(a[0]+c[0])/2,.06,(a[1]+c[1])/2,scene).rotation.y=th}}
function pilzGross(x,z,s,art){const g=grp(x,0,z);const cc=[0xd8302a,0xa8703a,0xe8b030,0xe8dcc0][art];cyl(.2*s,1.4*s,0xf4f0e0,0,.7*s,0,g,true);if(art===0){cyl(.32*s,.06*s,0xf4f0e0,0,1.0*s,0,g);sph(1,cc,0,1.45*s,0,g,.95*s,.55*s,.95*s).castShadow=true;for(let i=0;i<8;i++){const a=i*.8,b=.5+(i%3)*.28;sph(.11*s,0xffffff,Math.cos(a)*Math.sin(b)*.8*s,1.45*s+Math.cos(b)*.5*s,Math.sin(a)*Math.sin(b)*.8*s,g)}}
  else if(art===3){cyl(.1*s,2*s,0xe8dcc0,0,1*s,0,g,true);cone(.9*s,.7*s,cc,0,2.2*s,0,g);sph(.2*s,0x8a6a4a,0,2.5*s,0,g)}else sph(1,cc,0,1.45*s,0,g,.9*s,.5*s,.9*s).castShadow=true;kreis(x,z,.5*s);return g}
function wpH(x,y,z,rot,jk,hs,hr,st,s){const m=kindL({jacke:jk,hose:hs,haut:0xe8b98f,haar:hr,stil:st||'kurz',rucksack:null},scene);m.g.position.set(x,y,z);m.g.rotation.y=rot||0;m.g.scale.setScalar(s||1.1);return m}
function fernglasM(m){[-1,1].forEach(s=>cyl(.11,.42,0x2a2a2e,s*.18,-.02,.5,m.kopf).rotation.x=Math.PI/2)}
function turmB(x,z,h,w,col){const g=grp(x,0,z);[-1,1].forEach(sx=>[-1,1].forEach(sz=>{const c=cyl(.2,h,col||0x7a5230,sx*w/2,h/2,sz*w/2,g,true)}));[h*.35,h*.7].forEach(y=>{[-1,1].forEach(s=>{box(w+.3,.14,.14,0x6a4220,0,y,s*w/2,g);box(.14,.14,w+.3,0x6a4220,s*w/2,y,0,g)});const L=Math.hypot(w,h*.35);[1,-1].forEach(k=>{box(L,.1,.1,0x8a5a32,0,y-h*.175,w/2,g).rotation.z=k*Math.atan2(h*.35,w)})});sperrKasten(x,z,w+.6,w+.6,0);return g}
function plattform(g,w,h,dach){box(w+.8,.25,w+.8,0x9a6a3a,0,h,0,g,true);[.5,1.0].forEach(y=>[-1,1].forEach(s=>{box(w+.8,.09,.09,0x8a5a32,0,h+y,s*(w+.8)/2,g);box(.09,.09,w+.8,0x8a5a32,s*(w+.8)/2,h+y,0,g)}));[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>cyl(.06,1.1,0x7a5230,p[0]*(w+.8)/2,h+.6,p[1]*(w+.8)/2,g))}
function treppe(g,x0,z0,x1,z1,h,w){const n=Math.round(h/.45);for(let i=0;i<n;i++){const t=i/(n-1);box(.9,.1,w,0x9a6a3a,x0+(x1-x0)*t,.3+h*t*.95,z0+(z1-z0)*t,g)}}
function eidechse(x,y,z,rot,par){const g=grp(x,y,z,par||scene);g.rotation.y=rot||0;g.scale.setScalar(1.9);sph(.14,0x5a8a3a,0,.1,0,g,2.2,.7,1);sph(.1,0x6a9a44,.4,.12,0,g,1.1,.8,.9);cone(.07,.7,0x5a8a3a,-.7,.08,0,g).rotation.z=Math.PI/2;[-1,1].forEach(s=>{cyl(.03,.2,0x4a7a30,.2,.04,s*.14,g).rotation.x=s*.9;cyl(.03,.2,0x4a7a30,-.2,.04,s*.14,g).rotation.x=s*.9;sph(.025,0x111111,.46,.16,s*.06,g)});return g}
function krippe(x,z,rot){const g=grp(x,0,z);g.rotation.y=rot||0;[[-1.3,-.6],[1.3,-.6],[-1.3,.6],[1.3,.6]].forEach(p=>cyl(.1,2.4,0x6a4220,p[0],1.2,p[1],g,true));box(2.8,1,.9,0x9a6a3a,0,1.2,0,g,true);for(let i=0;i<9;i++)box(.05,.9,.05,0x6a4220,-1.2+i*.3,1.25,.46,g);box(2.4,.4,.7,0xe8c850,0,1.55,0,g);[-1,1].forEach(s=>{const r=box(3.2,.12,1.2,0x5a4a3a,0,2.55,s*.42,g);r.rotation.x=s*.5});sperrKasten(x,z,2.8,1.4,rot||0);return g}
function hangmatte(x,z,i){[-3,3].forEach(d=>{cyl(.14,3.2,0x6a4220,x+d,1.6,z,scene,true);kreis(x+d,z,.3)});const g=grp(x,0,z);for(let k=0;k<7;k++){const u=-2.4+k*.8,y=2.5-.75*(1-(u/2.6)*(u/2.6));box(.9,.07,1,k%2?0xfff8e6:[0xe0605a,0x3b8fc4][i%2],u,y,0,g).rotation.z=Math.atan(.6*u/2.6)}}
function wanderer(B,v,ph,av,hutF){const w=grp(0,0,0);const m=kindL(Object.assign({hose:0x3a4a5a,haut:0xe8b98f,haar:0x6b4626,stil:'kurz',rucksack:null},av),w);m.g.rotation.y=Math.PI/2;m.g.scale.setScalar(1.25);if(hutF)hutAuf(m,hutF);
  vmVerschm(m.bl);m.bl.userData.frei=1;vmVerschm(m.br);m.br.userData.frei=1;vmVerschm(m.g);
  w.userData.anim=t=>{const q=Math.sin(t*6+ph)*.7;m.bl.rotation.x=q;m.br.rotation.x=-q};fahren(w,B,v,ph*B.L/6.3);return w}
function streif(fn,B,v,ph,sk){const g=fn(scene);g.scale.setScalar(sk||1);fahren(g,B,v,ph);return g}
/* Trauerweide: Krone mit hängenden Zweigen */
function weide(x,z,s){s=s||1;inst('cyl',x,1.6*s,z,.4*s,3.2*s,.4*s,0x6a5a40);inst('sphT',x,4.4*s,z,2.8*s,1.7*s,2.8*s,0x8ab850);for(let i=0;i<12;i++){const a=i/12*6.283;inst('cyl',x+Math.cos(a)*2.3*s,3*s,z+Math.sin(a)*2.3*s,.18*s,3*s,.18*s,0x9ac85a)}kreis(x,z,.6*s)}
const GRAS=0x74ad50,HOLZ=0x9a6a3a,HOLZD=0x6a4220,PV=0x1f3d78,PVR=0xc8d0d8,METALL=0x9aa4ae,DUNKEL=0x2a2e36,FENSTER=0x3a5a7a,WEISS=0xf4f2ec,GRUEN=0x4caf6a,GRUEND=0x2f7a3a;
/* ==================== Hilfen (aus der Steinzeit-Welt übernommen) ==================== */
const FELL=[0x8a6a48,0xa8845a,0x6a4e34,0xb8946a,0x7a5a3a],LEDER=0xa07850,STEIN=0x9a948a,FLINT=0x4a4a52,LEHM=0xb89468,REET=0xc8a860,KNOCHEN=0xeee4cc,OCKER=0xb8642a,ERDE=0x7a5a3a;
const SZ_HAUT=[0xe8b98f,0xd8a07a,0xc08a62,0xf2cfae,0xa87a52];
const JKF=[0xe0605a,0x4caf6a,0xb06ae0,0xf59e3f,0x2fb5a8,0xffd45e,0x3b8fc4,0x9b6fd0],HRF=[0x6b4626,0xe8c24a,0x2a1d14,0xb5651d,0x1b1410,0x8a6a4a],STF=['kurz','zoepfe','cap','pferd'];
/* Steinzeit-Mensch: Kleidung aus Fell und Leder, Kette aus Muscheln und Ocker-Perlen; i wählt Farben und Frisur */
function szo(i,o){return Object.assign({j:FELL[i%5],h:[0x6a4e34,0x8a6a48,0x5a4030][i%3],hr:[0x3a2a1a,0x6b4626,0x2a1d14,0x8a6a3a,0xb08850][(i*3)%5],st:['kurz','pferd','kurz','zoepfe'][i%4],haut:SZ_HAUT[(i*2)%5],lang:i%3===1,rock:FELL[(i+2)%5],s:i%5===4?1:1.3},o||{})}
function szFig(x,z,rot,o,par){const m=mfig(x,z,rot,o,par);for(let k=0;k<5;k++)sph(.06,k%2?0xf2ead8:OCKER,(k-2)*.12,1.74-Math.abs(k-2)*.05,.13,m.g);return m}
/* Steinzeit-Mensch im Ort (lokale Koordinaten, mit Hindernis) */
function szR(R,lx,lz,rot,i,o){const oo=szo(i,o),m=szFig(lx,lz,rot,oo,R.g);if(!oo.y)R.k(lx,lz,.5*oo.s);return m}
/* Menschen von heute: Besucherinnen, Besucher, Forscherinnen, Forscher */
function heuteO(i,o){return Object.assign({j:JKF[i%8],h:[0x3a3a4a,0x4a4a5a,0x2a3a5a][i%3],hr:HRF[(i*5)%6],st:STF[i%4],haut:SZ_HAUT[(i+1)%5],lang:i%3===2,s:i%4===1?1:1.3},o||{})}
function heuteR(R,lx,lz,rot,i,o){const oo=heuteO(i,o),m=mfig(lx,lz,rot,oo,R.g);if(!oo.y)R.k(lx,lz,.5*oo.s);return m}
/* ---------- Wikinger-Menschen (aus der Wikinger-Welt übernommen) ---------- */
/* Kittel aus gefärbter Wolle mit Gürtel; Frauen mit langem Kleid, Trägerschürze und zwei Schalenspangen; Männer teils mit Bart; Kinder s 1.0 */
const WK_STOFF=[0x9a3a2a,0x3a5a8a,0x5a7a3a,0xc8b078,0x7a5a8a,0xc89a30,0x6a8aa8,0xa8603a];
const WK_HAAR=[0xe8c870,0xb8642a,0x6b4626,0x2a1d14,0xd8b060,0x8a6a3a,0xf2e0b0];
const WK_GOLD=0xd8b040,WK_LEDER=0x6a4a2a,WK_WOLLE=0xe8e0cc;
function wko(i,o){const frau=i%2===1;return Object.assign({j:WK_STOFF[i%8],h:[0x5a4a3a,0x6a5a48,0x3a3a4a,0x7a6a50][i%4],hr:WK_HAAR[(i*3)%7],st:frau?['zoepfe','pferd','kurz'][i%3]:'kurz',haut:SZ_HAUT[(i*2)%5],lang:frau&&i%3!==2,rock:frau?WK_STOFF[(i+3)%8]:0,schurz:WK_STOFF[(i+5)%8],bart:!frau&&i%4===0,bartf:WK_HAAR[(i*3)%7],frau:frau,s:i%5===4?1:1.3},o||{})}
function wkFig(x,z,rot,o,par){o=o||{};const m=mfig(x,z,rot,o,par),g=m.g;
  if(o.frau||o.rock){box(.6,.86,.05,o.schurz||0xc8b078,0,1.33,.13,g);[-1,1].forEach(s=>sph(.1,WK_GOLD,s*.19,1.66,.15,g,1,1.25,.5))}
  else box(.84,.42,.62,o.j,0,.84,0,g);
  box(.8,.1,.3,WK_LEDER,0,1.04,0,g);sph(.055,WK_GOLD,0,1.04,.16,g);return m}
/* Wikinger im Ort (lokale Koordinaten, mit Hindernis) */
function wkR(R,lx,lz,rot,i,o){const oo=wko(i,o),m=wkFig(lx,lz,rot,oo,R.g);if(!oo.y)R.k(lx,lz,.5*oo.s);return m}
/* ---------- Tiere (aus der Wikinger-Welt übernommen) ---------- */
const wkSchafM=automerge(function(par,f){f=f||WK_WOLLE;return vier(par,{f:f,w:f,d:0x2a2420,lf:0x4a3a2e,sc:0x4a3a2e,hf:0x5a4636,nf:f,h:.82,bl:.72,bh:.4,bw:.36,lr:.06,bauch:1,na:.5,nl:.3,nr:.15,hr:.18,hl:1.5,ht:.3,gr:.9,oh:.9,ef:0x5a4636,tr:.1,tl:1,tw:4,
  x:g=>{for(let i=0;i<6;i++)sph(.26,dk(f,.94+(i%2)*.06),-.5+(i%3)*.45,.98+(i>2?.08:0),(i>2?.14:-.14),g,1,.8,1)}})});
/* Elch: hohe Beine, Höcker, Schaufelgeweih (Kuh ohne Geweih) */
const wkElchM=automerge(function(par,kuh){return vier(par,{f:0x4a3424,w:0x5a4030,d:0x1a1410,lf:0x8a7a68,sc:0x5a4030,hf:0x4a3424,nf:0x4a3424,h:2.1,bl:1.25,bh:.62,bw:.48,lr:.1,bauch:1,na:.45,nl:.6,nr:.3,hr:.3,hl:2.1,ht:.5,gr:.8,oh:.9,tr:.08,tl:1,
  x:(g,kh,tl,nk)=>{sph(.5,0x4a3424,.7,2.65,0,g,1.2,.6,.8);sph(.16,0x4a3424,.6,-.3,0,nk,1,1.8,.6);if(!kuh)[-1,1].forEach(z=>{const a=grp(-.1,.32,z*.2,kh);a.rotation.x=z*-.5;box(.08,.5,.08,0xd8c8a0,0,.25,0,a);const s=box(.9,.08,.55,0xd8c8a0,0,.55,z*.12,a);s.rotation.x=z*.4;for(let i=0;i<4;i++)cone(.05,.3,0xd8c8a0,-.35+i*.24,.75,z*.3,a)})}})});
/* Robbe: liegt auf dem Felsen, hebt ab und zu den Kopf */
function wkRobbe0(par,f){f=f||0x7a7a78;const g=grp(0,0,0,par);sph(.55,f,0,.42,0,g,1.6,.62,.72).castShadow=true;sph(.4,dk(f,1.1),.2,.32,0,g,1.3,.5,.62);sph(.32,f,-.9,.3,0,g,1,.6,.7);[-1,1].forEach(z=>{const fl=sph(.2,dk(f,.8),-1.25,.16,z*.22,g,1.3,.25,.7);fl.rotation.y=z*.5;sph(.18,dk(f,.85),.25,.18,z*.5,g,1.2,.2,.6)});
  const k=grp(.85,.55,0,g);sph(.34,f,0,.12,0,k,1.1,1,1);sph(.17,dk(f,1.2),.3,.02,0,k,1,.8,.95);sph(.05,0x1a1414,.45,.04,0,k);[-1,1].forEach(z=>{sph(.06,0x16110d,.2,.22,z*.18,k);for(let i=0;i<2;i++)box(.02,.02,.3,0xe8e0d0,.36,-.02-i*.05,z*.14,k)});
  const ph=rnd()*6;g.userData.anim=t=>{const u=Math.max(0,Math.sin(t*.4+ph));k.rotation.z=u*.6;k.position.y=.55+u*.18};return g}
const wkRobbeM=automerge(wkRobbe0);
/* Werkzeug in der Hand (rechte Hand): Pinsel, Stein, Stock */
function inHand(m,col,l,dick){const h=grp(0,-.8,.1,m.ar);box(dick||.07,l||.4,dick||.07,col,0,-(l||.4)/2,.05,h);return h}
/* ---------- Tiere (schauen nach +x) ---------- */
const rentierM=automerge(function(par,kuh){return vier(par,{f:0x8a7a68,w:0xe8e0d0,d:0x2a2420,lf:0x6a5a4a,sc:0xd8d0c0,nf:0xe8e0d0,h:1.3,bl:.95,bh:.46,bw:.38,lr:.08,bauch:1,na:.6,nl:.7,nr:.18,hr:.22,hl:1.6,ht:.25,gr:1,oh:.9,tr:.12,tl:1,
  x:(g,kh,tl,nk)=>{sph(.3,0xe8e0d0,.05,.3,0,nk,1.1,1.4,1.25);geweih(kh,.22,kuh?.7:1.05)}})});
const wildpferdM=automerge(function(par){return pferdM(par,0xc89a62,0x3a2a1a)});
const wisentM=automerge(function(par){return vier(par,{f:0x5a4030,w:0x6a4e38,d:0x1a1410,lf:0x4a3424,sc:0x3a2a20,hf:0x3a2a1c,nf:0x4a3424,h:1.5,bl:1.3,bh:.72,bw:.6,lr:.13,bauch:1,na:.1,nl:.4,nr:.42,hr:.42,hl:1.4,ht:.5,gr:.6,oh:.5,tr:.12,tl:1.6,tw:3,
  x:(g,kh)=>{sph(.85,0x4a3424,.55,2.0,0,g,1,.8,.8);[-1,1].forEach(z=>cone(.07,.35,0xe8e0d0,0,.42,z*.34,kh).rotation.x=z*.9)}})});
const wolfM=automerge(function(par){return vier(par,{f:0x8a8a88,w:0xe0dcd4,d:0x2a2420,lf:0x7a7a78,sc:0xe0dcd4,h:.85,bl:.85,bh:.34,bw:.28,lr:.07,bauch:1,na:.5,nl:.32,nr:.15,hr:.24,hl:1.6,ht:.15,gr:.7,oh:1.4,ef:0x5a5a58,tr:.22,tl:2.4,tw:2.5})});
/* Wolfswelpe Wanja: kleiner grauer Wolf mit Halsband aus Leder und drei Muscheln */
function wanja0(par){return vier(par,{f:0xa8a4a0,w:0xf2eee8,d:0x2a2420,lf:0x9a9690,sc:0xf2eee8,h:.6,bl:.55,bh:.28,bw:.24,lr:.065,bauch:1,na:.6,nl:.25,nr:.14,hr:.26,hl:1.35,ht:.2,gr:.5,oh:1.5,ef:0x6a6662,tr:.16,tl:2,tw:6,
  x:(g,kh,tl,nk)=>{const r=new THREE.Mesh(new THREE.TorusGeometry(.15,.045,5,12),mat(0x8a5a32));r.rotation.x=Math.PI/2;r.position.y=.06;nk.add(r);[-.6,0,.6].forEach(a=>sph(.05,0xf6f0e0,Math.cos(a)*.17,0,Math.sin(a)*.17,nk,1,.7,1))}})}
const wanjaM=automerge(wanja0);
/* Mammut als Modell (steht still): Stoßzähne, Rüssel, langes Fell */
function mammutModell_weg(par,s){const g=vier(par,{f:0x6a4a30,w:0x5a3e28,d:0x2a1d14,lf:0x5a3e28,sc:0x5a3e28,hf:0x6a4a30,h:2.6,bl:1.8,bh:1.25,bw:1.05,lr:.3,bauch:1,na:.2,nl:.4,nr:.75,hr:.85,hl:1.2,ht:.9,gr:0,oh:.4,tr:.15,tl:1.5,
  x:(g,kh)=>{sph(1.1,0x5a3e28,1.2,3.6,0,g,1,.85,.9);for(let i=0;i<14;i++){const a=i/14*6.283;cone(.32,1.2,0x5a3e28,Math.cos(a)*1.3,1.55,Math.sin(a)*.95,g)}
    const r=grp(1.15,-.25,0,kh);for(let i=0;i<6;i++)cyl(.26-i*.03,.55,0x5a3e28,i*.06,-.3-i*.5,0,r);r.rotation.z=-.15;
    [-1,1].forEach(z=>{const t=new THREE.Mesh(new THREE.TorusGeometry(.9,.09,6,14,Math.PI*.8),mat(KNOCHEN));t.position.set(1.1,-.75,z*.42);t.rotation.set(0,0,-.9);kh.add(t)})}});
  g.userData.anim=null;g.scale.setScalar(s||1);return g}
/* ---------- Dinge (aus der Steinzeit-Welt übernommen) ---------- */
function faustkeil(par,x,y,z,s,ry){const m=sph(.25*(s||1),FLINT,x,y,z,par,.7,.28,1.1);m.rotation.y=ry||0;return m}
function gefaess(par,x,y,z,s,col){s=s||1;col=col||0x9a6a42;const g=grp(x,y,z,par);cyl(.3*s,.5*s,col,0,.25*s,0,g);sph(.34*s,col,0,.45*s,0,g,1,.6,1);cyl(.22*s,.14*s,dk(col,.8),0,.68*s,0,g);for(let i=0;i<3;i++)cyl(.345*s,.03,dk(col,.7),0,(.2+i*.12)*s,0,g);return g}
function korbS(par,x,y,z,inhalt,s){s=s||1;const g=grp(x,y,z,par);cyl(.4*s,.4*s,0xc9a46a,0,.2*s,0,g);cyl(.42*s,.05,0xa8843a,0,.4*s,0,g);if(inhalt!=null)for(let i=0;i<5;i++)sph(.11*s,inhalt,(i%3-1)*.15*s,.42*s,(i>2?.12:-.1)*s,g);return g}
function fellzelt(x,z,col,s,ry,par){s=s||1;const g=grp(x,0,z,par);g.rotation.y=ry||0;cone(2*s,3.6*s,col,0,1.8*s,0,g,true);cone(1.3*s,.9*s,dk(col,.75),0,3.25*s,0,g);for(let i=0;i<6;i++){const a=i*1.05;const c=cyl(.05,1.4*s,0x6a4a32,Math.cos(a)*.25*s,3.9*s,Math.sin(a)*.25*s,g);c.rotation.set(Math.sin(a)*.35,0,-Math.cos(a)*.35)}
  const t=box(.9*s,1.4*s,.08,0x3a2a1a,0,.7*s,1.45*s,g);t.rotation.x=-.5;for(let i=0;i<5;i++)sph(.12*s,0xe8d8b0,Math.cos(i*1.25)*1.6*s,.8*s+(i%2)*.6*s,Math.sin(i*1.25)*1.6*s,g,1,.6,.4);return g}
/* Feuerstelle aus Steinen; brennt=true: mit Flammen (Feuer aus der Märchenwelt), sonst Asche und angekohlte Scheite */
function feuerstelle(x,z,s,brennt){s=s||1;if(brennt)return feuer(x,z,s);for(let i=0;i<9;i++){const a=i/9*6.283;inst('sph',x+Math.cos(a)*1.1*s,.18*s,z+Math.sin(a)*1.1*s,.3*s,.2*s,.26*s,0x8a8f96)}inst('cyl',x,.06,z,.85*s,.06,.85*s,0x5a5a58);[0,1.1,2.2].forEach(a=>inst('box',x,.18,z,1.3*s,.16*s,.16*s,0x2a2018,a));kreis(x,z,1.3*s)}
/* Trockengestell: zwei Pfosten, Querstange, daran Felle oder Fische */
function trockengestell(par,x,z,ry,art){const g=grp(x,0,z,par);g.rotation.y=ry||0;[-1.6,1.6].forEach(s=>{cyl(.08,2.6,0x6a4a32,s,1.3,0,g,true);cyl(.08,.9,0x6a4a32,s,2.5,.3,g).rotation.x=.6});cyl(.06,3.6,0x7a5a3a,0,2.5,0,g).rotation.z=Math.PI/2;
  for(let i=0;i<4;i++){const x2=-1.2+i*.8;if(art==='fisch'){for(let k=0;k<2;k++)sph(.14,0x9aa8b0,x2+k*.25,2.05,0,g,.6,2.2,.5)}else box(.6,1.2+((i*3)%3)*.2,.05,FELL[i%5],x2,1.85,0,g)}return g}
/* Steinmännchen (aufgeschichtete Steine) */
function steinmann(x,z,s){s=s||1;let y=0;[.55,.45,.36,.28,.2].forEach((r,i)=>{inst('sph',x+(i%2?.05:-.04)*s,(y+r*.6)*s,z,r*s,r*.6*s,r*.9*s,[0x9a948a,0x8a8478,0xa8a296][i%3]);y+=r*1.1});kreis(x,z,.5*s)}
/* Flechtzaun aus Haselruten zwischen Pfosten (Hindernis) */
function flechtzaun(x1,z1,x2,z2,h){h=h||1.1;const L=Math.hypot(x2-x1,z2-z1),n=Math.max(1,Math.round(L/1.2)),ry=Math.atan2(-(z2-z1),x2-x1);for(let i=0;i<=n;i++){const t=i/n;inst('cyl',x1+(x2-x1)*t,h/2+.1,z1+(z2-z1)*t,.07,h+.2,.07,0x6a4a32)}
  for(let k=0;k<4;k++)inst('box',(x1+x2)/2,.25+k*h/4.4,(z1+z2)/2,L,.12,.09,k%2?0x9a7a4a:0x8a6a3a,ry);sperrLinie(x1,z1,x2,z2,.2)}
/* Palisade aus angespitzten Stämmen (Hindernis) */
function palisade(x1,z1,x2,z2,h){const L=Math.hypot(x2-x1,z2-z1),n=Math.max(2,Math.round(L/.58));for(let i=0;i<=n;i++){const t=i/n,x=x1+(x2-x1)*t,z=z1+(z2-z1)*t,hh=h*(.92+((i*37)%10)/60);inst('cyl',x,hh/2,z,.3,hh,.3,i%2?0x8a6038:0x7a5230);inst('con',x,hh+.35,z,.3,.7,.3,0x9a7048)}sperrLinie(x1,z1,x2,z2,.45)}
/* Holzbank der Besucher (aus einem halben Stamm) */
function stammbank(x,z,rot){const g=grp(x,0,z);g.rotation.y=rot||0;const s=cyl(.35,2.6,0x8a6038,0,.55,0,g,true);s.rotation.z=Math.PI/2;s.scale.z=.6;[-1,1].forEach(q=>box(.4,.45,.5,0x6a4a32,q*.9,.22,0,g));sperrKasten(x,z,2.6,.8,rot||0);return g}
/* ==================== Etappe 1: Boden, Wasser, Eingang, Tor, Festwiese ==================== */
const BRUECKEN=[];
/* Wasserfläche als Ellipse mit Ufer; rand = Farbe des Ufers; luecke: [x,z,r] dort keine Sperre (Steg) */
function ellWasser(E,rand,luecke){mesh(gDisc,rand,E.x,.055,E.z,E.rx+1.6,.1,E.rz+1.6,scene).receiveShadow=true;mesh(gDisc,WASSER,E.x,.1,E.z,E.rx,.18,E.rz,scene).receiveShadow=true;mesh(gDisc,0x5a90e4,E.x-E.rx*.15,.12,E.z+E.rz*.1,E.rx*.6,.18,E.rz*.55,scene);
  let pa=null;for(let i=0;i<=72;i++){const a=i/72*6.283,x=E.x+Math.cos(a)*(E.rx+.4),z=E.z+Math.sin(a)*(E.rz+.4);if(pa&&!(luecke&&luecke.some(l=>Math.hypot(x-l[0],z-l[1])<l[2])))sperrLinie(pa[0],pa[1],x,z,.25);pa=[x,z]}}
/* Wasser für die Platzwahl der Rätsel sperren (außer auf Brücken) */
function spotWasser(){const X0=GRENZE.x0+14,Z0=TORZ+12,ST=5;for(let x=X0;x<=GRENZE.x1-14;x+=ST)for(let z=Z0;z<=GRENZE.z1-16;z+=ST){if(!imSee(x,z,0))continue;if(BRUECKEN.some(b=>Math.hypot(x-b[0],z-b[1])<b[2]/2+3))continue;kreis(x,z,.2)}}
/* ---------- Bausteine (aus der Wikinger-Welt übernommen) ---------- */
/* Drachenkopf aus Holz (freundlich, wie am Bug der Schiffe): schaut nach +x; s Größe */
function wkDrache(par,x,y,z,s,ry,col){col=col||0x8a5a2a;const g=grp(x,y,z,par);g.rotation.y=ry||0;g.scale.setScalar(s||1);const d=dk(col,.8);
  [[0,.3,0,.34],[.08,.9,0,.3],[.28,1.45,0,.27],[.6,1.85,0,.24]].forEach((p,i)=>{const c=cyl(p[3],.75,col,p[0],p[1],p[2],g);c.rotation.z=-i*.32});
  box(.95,.42,.44,col,1.05,2.05,0,g);box(.7,.14,.36,d,1.15,1.78,0,g);box(.22,.5,.46,d,.62,2.12,0,g);
  [-1,1].forEach(z=>{sph(.1,0xf6f0e0,1.05,2.2,z*.21,g);sph(.05,0x1a1410,1.1,2.2,z*.25,g);cone(.08,.3,d,.7,2.4,z*.14,g).rotation.z=.5});
  for(let i=0;i<4;i++)cone(.09,.28,0xc8302a,-.05+i*.22,.55+i*.45,0,g).rotation.z=.4+i*.15;
  const r=new THREE.Mesh(new THREE.TorusGeometry(.18,.06,5,10),mat(d));r.position.set(.25,2.35,0);g.add(r);return g}
/* geschnitzter Pfosten mit Flechtband-Muster und Drachenkopf oben */
function wkPfosten(par,x,z,h,ry,col){const g=grp(x,0,z,par);g.rotation.y=ry||0;col=col||0x8a5a2a;box(.7,h,.7,col,0,h/2,0,g,true);for(let i=0;i<4;i++)box(.74,.12,.74,i%2?0xc8302a:0x3a5a8a,0,h*.25+i*h*.17,0,g);wkDrache(g,-.2,h,0,.7,0,col);return g}
/* Feuerkorb aus Eisen auf drei Beinen, mit Flammen */
function wkFeuerkorb(par,x,z,s){s=s||1;const g=grp(x,0,z,par);g.scale.setScalar(s);[0,2.09,4.19].forEach(a=>{const b=cyl(.05,1.3,0x2a2a2e,Math.cos(a)*.35,.6,Math.sin(a)*.35,g,true);b.rotation.set(Math.sin(a)*.25,0,-Math.cos(a)*.25)});
  [1.15,1.6].forEach(y=>{const r=new THREE.Mesh(new THREE.TorusGeometry(.55,.04,4,12),mat(0x2a2a2e));r.rotation.x=Math.PI/2;r.position.y=y;g.add(r)});for(let i=0;i<8;i++){const a=i/8*6.283;cyl(.03,.5,0x2a2a2e,Math.cos(a)*.55,1.37,Math.sin(a)*.55,g)}
  sph(.48,0x4a2a1a,0,1.25,0,g,1,.4,1);const fl=[];[[0,0,.42,1.1],[.2,.1,.28,.8],[-.2,-.1,.28,.85]].forEach((p,i)=>{const f=new THREE.Mesh(gCone,new THREE.MeshBasicMaterial({color:i?0xffc040:0xff7a20}));f.scale.set(p[2],p[3],p[2]);f.position.set(p[0],1.35+p[3]/2,p[1]);g.add(f);fl.push(f)});
  g.userData.keep=1;bewegt(g,t=>{fl.forEach((f,i)=>{f.scale.y=(i?.85:1.1)+Math.sin(t*8+i*2)*.15})});rauch(g,0,2.6,0);return g}
/* Wimpel-Pfosten (Stoff in Wikinger-Farben, weht im Wind) */
function fahne(x,z,col){const g=grp(x,0,z);cyl(.07,4,0x6a4a32,0,2,0,g,true);cone(.1,.3,WK_GOLD,0,4.1,0,g);const f=box(.06,1.1,1.0,col,0,3.3,.5,g);f.userData.keep=1;bewegt(f,t=>{f.rotation.y=Math.sin(t*2+x)*.3});kreis(x,z,.2)}
/* Hecke (Hindernis) von (x1,z1) nach (x2,z2) */
function euHecke(x1,z1,x2,z2,h){h=h||1.4;const L=Math.hypot(x2-x1,z2-z1),n=Math.max(1,Math.round(L/1.6));for(let i=0;i<=n;i++){const t=i/n,x=x1+(x2-x1)*t,z=z1+(z2-z1)*t;inst('sph',x,h*.55,z,1,h*.6,1,[0x3f8a3a,0x358034,0x4a9040][i%3])}sperrLinie(x1,z1,x2,z2,.6)}
/* Fahrrad (Vorderrad bei +x) */
let EU_RAD=null;
function euFahrrad(x,z,rot,col,par){EU_RAD=EU_RAD||new THREE.TorusGeometry(.34,.04,4,12);const g=grp(x,0,z,par);g.rotation.y=rot||0;[-.55,.55].forEach(s=>{const r=new THREE.Mesh(EU_RAD,mat(0x2a2a2e));r.position.set(s,.36,0);g.add(r)});
  box(1.1,.06,.06,col,0,.62,0,g);box(.06,.5,.06,col,-.25,.55,0,g).rotation.z=.3;box(.06,.55,.06,col,.42,.55,0,g).rotation.z=-.2;box(.3,.06,.14,0x2a2a2e,-.3,.86,0,g);box(.06,.06,.5,0x2a2a2e,.5,.9,0,g);return g}
/* ---------- Menschen von heute: Reisende und Einheimische ---------- */
const EU_KOFFER=[0xd8302a,0x2a68b8,0xf2c230,0x3a9a5a,0x8a4ab0,0xe8862a];
/* o wie mfig, dazu koffer (Farbnummer + 1), karte (Stadtplan in der linken Hand) */
function euFig(x,z,rot,o,par){o=o||{};const m=mfig(x,z,rot,o,par);
  if(o.koffer){const k=grp(0,-.95,0,m.ar);box(.24,.6,.52,EU_KOFFER[(o.koffer-1)%6],0,-.22,0,k);box(.06,.12,.22,0x2a2a2e,0,.12,0,k)}
  if(o.karte){const k=grp(0,-.8,.25,m.al);box(.62,.46,.02,0xf2ead2,0,.1,.12,k);box(.3,.2,.03,0x7ab0d8,.1,.12,.13,k);m.al.rotation.x=-1.1}
  return m}
/* Mensch im Ort (lokale Koordinaten, mit Hindernis); i wählt Kleidung, Haar und Hautfarbe */
function euR(R,lx,lz,rot,i,o){const oo=heuteO(i,o),m=euFig(lx,lz,rot,oo,R.g);if(!oo.y)R.k(lx,lz,.5*oo.s);return m}
/* Mensch geht im Ort auf einer festen Runde (lokale Punkte), o aus heuteO(i,...) */
function euLaeufer(R,pts,v,ph,o){const B=bahn(pts),w=grp(0,0,0,R.g),m=euFig(0,0,Math.PI/2,o,w);bewegt(w,t=>{const p=B.at(t*v+ph);w.position.set(p[0],0,p[1]);w.rotation.y=Math.atan2(-p[3],p[2]);const q=Math.sin(t*v*3.2+ph)*.55;m.bl.rotation.x=q;m.br.rotation.x=-q});return m}
/* Tier im Ort (schaut nach +x), lebendig, mit Hindernis */
function euTier(R,fn,lx,lz,rot,sk,r){return wkTier(R,fn,lx,lz,rot,sk,r)}
/* ==================== Bausteine des Zahlen- und Buchstabenlands (Kürzel ll) ==================== */
/* ---------- Buchstaben und Ziffern als Körper: Strichzüge in einem Feld von Höhe 1 (y nach oben), daraus ein Band mit Tiefe 1 ---------- */
const LL_B=(cx,cy,rx,ry,a0,a1)=>{const n=Math.max(3,Math.ceil(Math.abs(a1-a0)/30)),r=[];for(let i=0;i<=n;i++){const a=(a0+(a1-a0)*i/n)*Math.PI/180;r.push([cx+Math.cos(a)*rx,cy+Math.sin(a)*ry])}return r};
const LL_PUNKT=(x,y)=>[[x,y-.07],[x,y+.07]];
const LL_Z=(function(){const B=LL_B,P=LL_PUNKT,Z={
A:[.72,[[.08,.08],[.36,.92],[.64,.08]],[[.2,.36],[.52,.36]]],
B:[.7,[[.1,.08],[.1,.92],[.34,.92]].concat(B(.34,.72,.2,.2,90,-90),[[.12,.52]]),[[.12,.52],[.38,.52]].concat(B(.38,.3,.23,.22,90,-90),[[.1,.08]])],
C:[.74,B(.41,.5,.33,.42,48,312)],
D:[.74,[[.1,.08],[.1,.92],[.3,.92]].concat(B(.3,.5,.35,.42,90,-90),[[.1,.08]])],
E:[.62,[[.56,.92],[.1,.92],[.1,.08],[.56,.08]],[[.1,.52],[.48,.52]]],
F:[.6,[[.56,.92],[.1,.92],[.1,.06]],[[.1,.5],[.46,.5]]],
G:[.78,B(.41,.5,.33,.42,48,340).concat([[.72,.46],[.46,.46]])],
H:[.72,[[.1,.06],[.1,.94]],[[.62,.06],[.62,.94]],[[.1,.5],[.62,.5]]],
I:[.24,[[.12,.06],[.12,.94]]],
J:[.5,[[.4,.94],[.4,.3]].concat(B(.23,.28,.17,.2,0,-160))],
K:[.7,[[.1,.06],[.1,.94]],[[.6,.94],[.14,.45],[.62,.06]]],
L:[.56,[[.1,.94],[.1,.08],[.52,.08]]],
M:[.86,[[.1,.06],[.1,.9],[.43,.36],[.76,.9],[.76,.06]]],
N:[.74,[[.1,.06],[.1,.9],[.64,.1],[.64,.94]]],
O:[.82,B(.41,.5,.33,.42,0,360)],
P:[.66,[[.1,.06],[.1,.92],[.34,.92]].concat(B(.34,.68,.23,.24,90,-90),[[.12,.44]])],
Q:[.82,B(.41,.5,.33,.42,0,360),[[.46,.28],[.72,.02]]],
R:[.7,[[.1,.06],[.1,.92],[.34,.92]].concat(B(.34,.7,.22,.22,90,-90),[[.12,.48]]),[[.3,.46],[.6,.06]]],
S:[.66,B(.33,.71,.23,.21,35,270).concat(B(.33,.29,.24,.21,90,-145))],
T:[.68,[[.06,.92],[.62,.92]],[[.34,.9],[.34,.06]]],
U:[.72,[[.1,.94],[.1,.34]].concat(B(.36,.34,.26,.26,180,360),[[.62,.94]])],
V:[.72,[[.07,.94],[.36,.08],[.65,.94]]],
W:[1,[[.07,.94],[.28,.08],[.5,.72],[.72,.08],[.93,.94]]],
X:[.7,[[.08,.06],[.62,.94]],[[.08,.94],[.62,.06]]],
Y:[.7,[[.07,.94],[.35,.48],[.63,.94]],[[.35,.48],[.35,.06]]],
Z:[.66,[[.08,.92],[.58,.92],[.08,.08],[.6,.08]]],
a:[.56,B(.27,.28,.19,.2,0,360),[[.47,.52],[.47,.06]]],
b:[.56,[[.1,.94],[.1,.06]],B(.29,.28,.19,.2,0,360)],
c:[.52,B(.29,.28,.2,.2,50,310)],
d:[.56,B(.27,.28,.19,.2,0,360),[[.47,.94],[.47,.06]]],
e:[.56,[[.1,.29],[.47,.29]].concat(B(.28,.28,.19,.2,10,310))],
f:[.44,[[.2,.06],[.2,.74]].concat(B(.33,.74,.13,.16,180,70)),[[.06,.5],[.38,.5]]],
g:[.56,B(.27,.28,.19,.2,0,360),[[.47,.52],[.47,-.04]].concat(B(.28,-.04,.19,.16,0,-150))],
h:[.54,[[.1,.94],[.1,.06]],[[.1,.3]].concat(B(.27,.3,.17,.18,180,0),[[.44,.06]])],
i:[.22,[[.11,.06],[.11,.52]],P(.11,.76)],
j:[.28,[[.18,.52],[.18,-.04]].concat(B(.06,-.04,.12,.14,0,-110)),P(.18,.76)],
k:[.52,[[.1,.94],[.1,.06]],[[.44,.5],[.14,.26],[.46,.06]]],
l:[.22,[[.11,.94],[.11,.06]]],
m:[.82,[[.1,.52],[.1,.06]],[[.1,.32]].concat(B(.25,.32,.15,.16,180,0),[[.4,.06]]),[[.4,.32]].concat(B(.55,.32,.15,.16,180,0),[[.7,.06]])],
n:[.54,[[.1,.52],[.1,.06]],[[.1,.3]].concat(B(.27,.3,.17,.18,180,0),[[.44,.06]])],
o:[.56,B(.28,.28,.19,.2,0,360)],
p:[.56,[[.1,.52],[.1,-.2]],B(.29,.28,.19,.2,0,360)],
q:[.56,B(.27,.28,.19,.2,0,360),[[.47,.52],[.47,-.2]]],
r:[.4,[[.1,.52],[.1,.06]],[[.1,.3]].concat(B(.26,.32,.16,.16,180,70))],
s:[.48,B(.24,.39,.15,.11,35,270).concat(B(.24,.17,.16,.11,90,-145))],
t:[.4,[[.18,.78],[.18,.06]],[[.05,.5],[.35,.5]]],
u:[.54,[[.1,.52],[.1,.26]].concat(B(.27,.26,.17,.18,180,360),[[.44,.52]]),[[.44,.5],[.44,.06]]],
v:[.5,[[.06,.52],[.25,.08],[.44,.52]]],
w:[.74,[[.06,.52],[.21,.08],[.37,.44],[.53,.08],[.68,.52]]],
x:[.5,[[.07,.06],[.43,.52]],[[.07,.52],[.43,.06]]],
y:[.5,[[.06,.52],[.25,.1]],[[.44,.52],[.16,-.16]]],
z:[.5,[[.07,.5],[.42,.5],[.07,.08],[.44,.08]]],
0:[.66,B(.33,.5,.25,.42,0,360)],
1:[.46,[[.06,.68],[.32,.92],[.32,.06]]],
2:[.66,B(.32,.69,.23,.23,165,-35).concat([[.08,.08],[.6,.08]])],
3:[.64,B(.3,.71,.2,.21,150,-90).concat(B(.3,.29,.25,.21,90,-150))],
4:[.7,[[.44,.06],[.44,.92],[.07,.3],[.64,.3]]],
5:[.64,[[.54,.92],[.16,.92],[.12,.54]].concat(B(.31,.32,.25,.25,110,-150))],
6:[.66,[[.5,.92]].concat(B(.42,.38,.32,.42,125,180),B(.33,.3,.23,.22,180,540))],
7:[.62,[[.07,.92],[.56,.92],[.24,.06]],[[.2,.48],[.52,.48]]],
8:[.64,B(.32,.71,.19,.2,0,360),B(.32,.29,.23,.22,0,360)],
9:[.66,B(.33,.69,.23,.23,0,360),[[.56,.69],[.52,.36],[.36,.07]]],
'+':[.6,[[.06,.45],[.54,.45]],[[.3,.21],[.3,.69]]],'-':[.6,[[.06,.45],[.54,.45]]],'=':[.6,[[.06,.58],[.54,.58]],[[.06,.32],[.54,.32]]],
'?':[.58,B(.28,.7,.21,.21,170,-60).concat([[.28,.42],[.28,.28]]),P(.28,.1)],'!':[.24,[[.12,.94],[.12,.3]],P(.12,.1)],'.':[.24,P(.12,.1)],',':[.24,[[.15,.16],[.07,-.06]]]};
  Z['Ä']=[.72].concat(Z.A.slice(1),[P(.14,1.04),P(.58,1.04)]);Z['Ö']=[.82].concat(Z.O.slice(1),[P(.24,1.1),P(.58,1.1)]);Z['Ü']=[.72].concat(Z.U.slice(1),[P(.22,1.1),P(.5,1.1)]);
  Z['ä']=[.56].concat(Z.a.slice(1),[P(.16,.72),P(.4,.72)]);Z['ö']=[.56].concat(Z.o.slice(1),[P(.16,.72),P(.4,.72)]);Z['ü']=[.54].concat(Z.u.slice(1),[P(.15,.72),P(.39,.72)]);
  Z['ß']=[.56,[[.1,.06],[.1,.72]].concat(B(.26,.74,.16,.18,180,-70),[[.3,.54]],B(.28,.3,.2,.22,80,-110))];return Z})();
const LL_GEO={};
/* Geometrie eines Zeichens: Breite mittig um x = 0, unten y = 0, Höhe 1, Tiefe 1 (Vorderseite +z); b = halbe Strichbreite */
function llGeo(ch,b){b=b||.085;const key=ch+'|'+b;if(LL_GEO[key])return LL_GEO[key];const D=LL_Z[ch]||LL_Z['?'],mx=D[0]/2,P=[],N=[];
  const quad=(a,c,d,e,n)=>{const ux=c[0]-a[0],uy=c[1]-a[1],uz=c[2]-a[2],vx=d[0]-a[0],vy=d[1]-a[1],vz=d[2]-a[2],k=(uy*vz-uz*vy)*n[0]+(uz*vx-ux*vz)*n[1]+(ux*vy-uy*vx)*n[2];(k>0?[a,c,d,a,d,e]:[a,d,c,a,e,d]).forEach(q=>{P.push(q[0],q[1],q[2]);N.push(n[0],n[1],n[2])})};
  D.slice(1).forEach((L,li)=>{const n=L.length,zu=n>3&&Math.hypot(L[0][0]-L[n-1][0],L[0][1]-L[n-1][1])<.001,q=[];
    const ri=(a,c)=>{const l=Math.hypot(c[0]-a[0],c[1]-a[1])||1;return[(c[0]-a[0])/l,(c[1]-a[1])/l]};const M=[];L.forEach(p=>{if(!M.length||Math.hypot(p[0]-M[M.length-1][0],p[1]-M[M.length-1][1])>.004)M.push(p)});const m=M.length;
    for(let i=0;i<m;i++){const d0=i?ri(M[i-1],M[i]):zu?ri(M[m-2],M[m-1]):ri(M[0],M[1]),d1=i<m-1?ri(M[i],M[i+1]):zu?ri(M[0],M[1]):d0;let nx=-(d0[1]+d1[1]),ny=d0[0]+d1[0];const l=Math.hypot(nx,ny)||1;nx/=l;ny/=l;const c=Math.max(.45,nx*-d1[1]+ny*d1[0]),f=b/c;q.push([M[i][0]-mx+nx*f,M[i][1]+ny*f,M[i][0]-mx-nx*f,M[i][1]-ny*f])}
    const t=.5-li*.012;
    for(let i=0;i<m-1;i++){const a=q[i],c=q[i+1],d=ri(M[i],M[i+1]),no=[-d[1],d[0],0];
      quad([a[2],a[3],t],[c[2],c[3],t],[c[0],c[1],t],[a[0],a[1],t],[0,0,1]);quad([a[2],a[3],-t],[c[2],c[3],-t],[c[0],c[1],-t],[a[0],a[1],-t],[0,0,-1]);
      quad([a[0],a[1],t],[c[0],c[1],t],[c[0],c[1],-t],[a[0],a[1],-t],no);quad([a[2],a[3],t],[c[2],c[3],t],[c[2],c[3],-t],[a[2],a[3],-t],[-no[0],-no[1],0])}
    if(!zu)[[q[0],ri(M[1],M[0])],[q[m-1],ri(M[m-2],M[m-1])]].forEach(e=>{const a=e[0];quad([a[0],a[1],t],[a[2],a[3],t],[a[2],a[3],-t],[a[0],a[1],-t],[e[1][0],e[1][1],0])})});
  const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(new Float32Array(P),3));G.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(N),3));G.computeBoundingSphere();G.userData.zeichen=1;return LL_GEO[key]=G}
/* Breite eines Zeichens bei Höhe 1 */
const llBreite=ch=>(LL_Z[ch]||LL_Z['?'])[0];
/* Zeichen als Körper: steht mit der Unterkante auf y, Höhe h, Tiefe t, schaut nach +z (rot dreht um die Hochachse) */
function llZeichen(par,ch,x,y,z,h,t,col,rot,b){const m=new THREE.Mesh(llGeo(ch,b),mat(col));m.position.set(x,y,z);m.scale.set(h,h,t);m.rotation.y=rot||0;m.castShadow=h>1.2;(par||scene).add(m);return m}
/* Zeichen flach auf dem Boden (Kreide, Beet, Einlegearbeit); Oberkante zeigt nach -z */
function llFlach(par,ch,x,y,z,h,col,rot,b){const g=grp(x,y,z,par);g.rotation.y=rot||0;const m=new THREE.Mesh(llGeo(ch,b),mat(col));m.scale.set(h,h,.04);m.rotation.x=-Math.PI/2;m.position.z=h/2;m.receiveShadow=true;g.add(m);return g}
/* Wort oder Zahl als Reihe von Zeichen, mittig um x; nur vor eine Wand oder Tafel setzen (von hinten spiegelverkehrt); col: Farbe oder Liste je Zeichen */
function llWort(par,wort,x,y,z,h,t,col,rot,b){const g=grp(x,y,z,par);g.rotation.y=rot||0;const Z=wort.split(''),w=Z.map(c=>c===' '?.4:llBreite(c)+.02),ges=w.reduce((p,q)=>p+q,0);let u=-ges/2;Z.forEach((c,i)=>{if(c!==' ')llZeichen(g,c,(u+w[i]/2)*h,0,0,h,t,Array.isArray(col)?col[i%col.length]:col,0,b).castShadow=false;u+=w[i]});return g}
/* Zeichenkarte: Tafel mit dem Zeichen auf beiden Seiten richtig herum; für alles, was man auch von hinten sieht */
function llKarte(par,ch,x,y,z,h,col,rot,hell){const g=grp(x,y,z,par);g.rotation.y=rot||0;const w=h*.86;box(w,h,h*.1,col,0,h/2,0,g,true);box(w*.88,h*.9,h*.12,hell||0xfdf8e8,0,h/2,0,g);[0,Math.PI].forEach(a=>{const q=grp(0,0,0,g);q.rotation.y=a;llZeichen(q,ch,0,h*.14,h*.075,h*.72,h*.05,col,0).castShadow=false});return g}
/* Buchstaben, die von vorn und hinten gleich aussehen: nur diese stehen frei in der Landschaft */
const LL_SPIEGEL='AHIMOTUVWXY';
const LLF=[0xe0453a,0xf2902a,0xf7cc2e,0x3fae55,0x2f8fd8,0x7a55c8,0xec6aa8,0x20a8a0];
const LL_ABC='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
/* Dreiecke als Papier (beidseitig sichtbar): Liste von Dreiecken aus je drei Punkten */
function llPapier(par,key,tri,col){let G=LL_GEO['p'+key];if(!G){const P=[],N=[];tri.forEach(t=>{const a=t[0],b=t[1],c=t[2],u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[c[0]-a[0],c[1]-a[1],c[2]-a[2]];let n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const l=Math.hypot(n[0],n[1],n[2])||1;n=n.map(q=>q/l);[a,b,c].forEach(p=>{P.push(p[0],p[1],p[2]);N.push(n[0],n[1],n[2])});[a,c,b].forEach(p=>{P.push(p[0],p[1],p[2]);N.push(-n[0],-n[1],-n[2])})});
    G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(new Float32Array(P),3));G.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(N),3));LL_GEO['p'+key]=G}const m=new THREE.Mesh(G,mat(col));(par||scene).add(m);return m}
/* gefaltetes Papierschiff (Bug bei +x), etwa 4 lang */
function llPapierschiff(par,s,col){const g=grp(0,0,0,par);g.scale.setScalar(s||1);const A=[-2.2,1.3,0],B=[2.2,1.3,0],U=[-1.1,0,0],V=[1.1,0,0],L=[0,.75,.85],R=[0,.75,-.85];
  llPapier(g,'schiff',[[A,U,L],[U,V,L],[V,B,L],[A,R,U],[U,R,V],[V,R,B]],col||0xfafaf4);llPapier(g,'segel',[[[-1,.6,0],[1,.6,0],[0,2.5,.02]]],dk(col||0xf4f4ee,.94));box(.02,.02,.02,0xffffff,0,.5,0,g);return g}
/* Papierflieger (Spitze bei +x) */
function llFlieger(par,s,col){const g=grp(0,0,0,par);g.scale.setScalar(s||1);const S=[1.4,0,0],H=[-1,0,0];llPapier(g,'flieger',[[S,H,[-1,.16,.9]],[S,H,[-1,.16,-.9]],[S,H,[-.9,-.45,0]]],col||0xfafaf4);return g}
/* Papierflieger kreist über (cx,cz) */
function llFliegt(cx,cz,r,y,ph,v,s,col){const g=llFlieger(scene,s,col);bewegt(g,t=>{const a=t*v+ph;g.position.set(cx+Math.cos(a)*r,y+Math.sin(a*2.3)*1.1,cz+Math.sin(a)*r*.8);g.rotation.set(0,-a-Math.PI/2,Math.cos(a*2.3)*.18)});return g}
let LL_SECHS=null;const llSechs=()=>LL_SECHS||(LL_SECHS=new THREE.CylinderGeometry(1,1,1,6));
/* Riesen-Buntstift, steht mit der Spitze nach oben; h Gesamthöhe, r Dicke; o.liegt: liegt am Boden (Spitze nach +x), o.kopf: Radiergummi am Ende */
function llStift(par,x,z,h,r,col,o){o=o||{};const g=grp(x,o.y||0,z,par),k=grp(0,0,0,g),sp=r*2.6,hs=h-sp;const s=new THREE.Mesh(llSechs(),mat(col));s.position.y=hs/2;s.scale.set(r,hs,r);s.castShadow=true;k.add(s);
  const st=new THREE.Mesh(llSechs(),mat(dk(col,.86)));st.position.y=hs*.5;st.scale.set(r*1.012,hs*.99,r*.62);k.add(st);cone(r*.97,sp*.98,0xe8c48e,0,hs+sp*.49,0,k,true);cone(r*.42,sp*.42,col,0,h-sp*.2,0,k);
  if(o.kopf){cyl(r*1.04,r*.8,0xc4c8cc,0,r*1.1,0,k);cyl(r*1,r*.8,0xf08a98,0,r*.4,0,k)}else cyl(r*1.03,.2,dk(col,.7),0,.1,0,k);
  if(o.liegt){k.rotation.z=-Math.PI/2;k.position.y=r*.9;k.position.x=-h/2}if(o.rot)g.rotation.y=o.rot;if(o.neig)k.rotation.z=o.neig;return g}
/* Buntstift mit Hindernis (Welt) */
function llStiftW(x,z,h,r,col,o){const g=llStift(scene,x,z,h,r,col,o);kreis(x,z,r+.15);return g}
/* liegendes geschlossenes Buch: w breit (x), d tief (z, Rücken bei -z), h dick */
function llBuch(par,x,y,z,w,d,h,col,rot){const g=grp(x,y,z,par);g.rotation.y=rot||0;const e=Math.min(.14,h*.16);box(w,e,d,col,0,e/2,0,g,true);box(w,e,d,col,0,h-e/2,0,g,true);box(w-.24,h-e*2,d-.2,0xfaf6e8,0,h/2,0,g);box(w,h,e*1.3,dk(col,.85),0,h/2,-d/2+e*.6,g,true);
  for(let i=1;i<4;i++)box(w-.22,.02,d-.18,0xd8d0b8,0,e+(h-e*2)*i/4,0,g);box(w*.5,e*.5,d*.4,dk(col,1.25),0,h-.02,0,g);return g}
/* Bücherstapel, gibt die Höhe zurück */
function llStapel(par,x,z,n,s,k){let y=0;k=k||0;for(let i=0;i<n;i++){const h=(.5+((i*7+k)%3)*.14)*s;llBuch(par,x+((i*5+k)%3-1)*.08*s,y,z+((i*3+k)%3-1)*.08*s,(2.6-i*.14)*s,(1.9-i*.08)*s,h,LLF[(i*3+k)%8],((i*11+k)%7-3)*.09);y+=h}return y}
/* stehendes Buch (Rücken zeigt nach +z, wie im Regal) */
function llRuecken(par,x,z,w,h,d,col,k){const g=grp(x,0,z,par);box(w,h,d,col,0,h/2,0,g,true);box(w-.14,.2,d-.3,0xfaf6e8,0,h+.02,-.05,g);const c=[0xf2c230,0xfaf6e8,dk(col,.7)][(k||0)%3];[.14,.2,.82,.88].forEach(f=>box(w+.04,h*.025,d+.04,c,0,h*f,0,g));return g}
/* Spielwürfel mit Augen; oben/vorn/rechts */
const LL_AUGEN={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]};
function llWuerfel(par,x,y,z,s,oben,col,rot,augf){const g=grp(x,y,z,par);g.rotation.y=rot||0;box(s,s,s,col||0xfaf8f0,0,s/2,0,g,true);const o=oben||6,v=o===6||o===1?3:o===3||o===4?1:6,r=o===2||o===5?1:o===6||o===1?2:5,q=s*.26,d=s*.09,c=augf||0x2a2a2e,fl=(n,f)=>LL_AUGEN[n].forEach(a=>f(a[0]*q,a[1]*q));
  fl(o,(a,b)=>cyl(d,.05,c,a,s+.01,b,g));fl(v,(a,b)=>{cyl(d,.05,c,a,s/2+b,s/2+.01,g).rotation.x=Math.PI/2});fl(7-v,(a,b)=>{cyl(d,.05,c,a,s/2+b,-s/2-.01,g).rotation.x=Math.PI/2});fl(r,(a,b)=>{cyl(d,.05,c,s/2+.01,s/2+b,a,g).rotation.z=Math.PI/2});fl(7-r,(a,b)=>{cyl(d,.05,c,-s/2-.01,s/2+b,a,g).rotation.z=Math.PI/2});return g}
/* Holzklotz mit Zeichen auf vier Seiten und oben */
function llKlotz(par,x,y,z,s,ch,col,rot,hell){const g=grp(x,y,z,par);g.rotation.y=rot||0;box(s,s,s,hell||0xf2dcae,0,s/2,0,g,true);const r=s*.5,q=s*.06;[[0,r],[Math.PI/2,r],[Math.PI,r],[-Math.PI/2,r]].forEach(a=>{const w=grp(0,0,0,g);w.rotation.y=a[0];[[0,s-q/2,s,q],[0,q/2,s,q],[-s/2+q/2,s/2,q,s],[s/2-q/2,s/2,q,s]].forEach(b=>box(b[2],b[3],.05,col,b[0],b[1],r+.01,w));const m=llZeichen(w,ch,0,s*.2,r+.02,s*.6,.08,col,0);m.castShadow=false});return g}
/* Riesen-Radiergummi (blau-rosa), Riesen-Anspitzer, Spitzerlocke */
function llGummi(par,x,z,s,rot,y){const g=grp(x,y||0,z,par);g.rotation.y=rot||0;box(1.5*s,.7*s,1.1*s,0xf08a98,-.8*s,.35*s,0,g,true);box(1.3*s,.72*s,1.12*s,0x3a78c8,.55*s,.36*s,0,g,true);box(.12*s,.74*s,1.14*s,0xfaf8f0,-.06*s,.36*s,0,g);return g}
function llLocke(par,x,z,s,col,rot){const g=grp(x,.05,z,par);g.rotation.y=rot||0;for(let i=0;i<7;i++){const a=i*.62,b=box(.5*s,.05,.62*s,i%2?0xe8c48e:0xdcb47a,Math.cos(a)*.6*s,.12+i*.05*s,Math.sin(a)*.6*s,g);b.rotation.set(0,-a,.5);box(.1*s,.06,.62*s,col,Math.cos(a)*.86*s,.02+i*.05*s,Math.sin(a)*.86*s,g).rotation.set(0,-a,.5)}return g}
/* Lineal als Bank: gelbes Riesen-Lineal mit Strichen auf zwei Radiergummis; Sitzhöhe .67 */
function llLinealbank(par,x,z,rot,len){len=len||4.4;const g=grp(x,0,z,par);g.rotation.y=rot||0;box(len,.14,.8,0xf7cc2e,0,.6,0,g,true);for(let i=0;i<=len*5-2;i++)box(.04,.02,i%5?.18:.36,0x3a3a40,-len/2+.2+i*.2,.68,.4-(i%5?.1:.19),g);[-1,1].forEach(s=>llGummi(g,s*len*.32,0,.62,Math.PI/2,0));return g}
/* Wimpelstange mit buntem Dreieckswimpel (Weltkoordinaten) */
function llWimpel(x,z,col,h,par){h=h||4;const g=grp(x,0,z,par);llStift(g,0,0,h,.13,col);const w=grp(0,h-.9,0,g);llPapier(w,'wimpel',[[[0,.45,0],[0,-.45,0],[1.5,0,0]]],col);bewegt(w,t=>{w.rotation.y=Math.sin(t*1.8+x*.3)*.5});if(!par)kreis(x,z,.3);return g}
/* Laterne aus Buntstift mit heller Kugel */
function llLaterne(x,z,col){const g=grp(x,0,z);llStift(g,0,0,3.4,.16,col);box(1,.08,.08,0x3a3a40,.4,2.6,0,g);const l=new THREE.Mesh(gSph,new THREE.MeshBasicMaterial({color:0xfff0b8}));l.position.set(.85,2.3,0);l.scale.setScalar(.28);g.add(l);kreis(x,z,.35)}
/* Windrädchen aus Papier, dreht sich */
function llWindrad(par,x,z,h,k){const g=grp(x,0,z,par);cyl(.06,h,0xe8d8b0,0,h/2,0,g);const r=grp(0,h,.14,g);for(let i=0;i<4;i++){const f=grp(0,0,0,r);f.rotation.z=i*Math.PI/2;llPapier(f,'windrad',[[[0,0,0],[.95,.1,0],[.5,.7,.2]]],LLF[(k+i*2)%8])}sph(.1,0xfaf8f0,0,0,.1,r);bewegt(r,t=>{r.rotation.z=-t*(1.2+k%3*.5)});return g}
/* Baum in geometrischer Form (Zahlenseite): 0 Kugel, 1 Würfel, 2 Kegel, 3 drei Kugeln */
function llFormbaum(x,z,art,s){s=s||1;const c=[0x3f9a4a,0x2f8a4a,0x56a846,0x3a8a5a][Math.floor(nr()*4)];inst('cyl',x,1.2*s,z,.22*s,2.4*s,.22*s,0x7a5230);if(art===0)inst('sphT',x,3.9*s,z,1.9*s,1.9*s,1.9*s,c);else if(art===1)inst('box',x,3.7*s,z,2.9*s,2.9*s,2.9*s,c,nr()*1.5);else if(art===2)inst('con',x,4.2*s,z,1.9*s,5.2*s,1.9*s,c);else{inst('sphT',x,3*s,z,1.6*s,1.4*s,1.6*s,c);inst('sphT',x,4.9*s,z,1.15*s,1*s,1.15*s,c);inst('sph',x,6.2*s,z,.7*s,.65*s,.7*s,c)}if(KREISE)kreis(x,z,.5*s)}
/* Blumenbeet in Form eines Zeichens (instanziert), Oberkante nach -z vor der Drehung rot; h Höhe des Zeichens */
function llBeet(x,z,ch,h,rot,k,erde){const D=LL_Z[ch],c=Math.cos(rot||0),s=Math.sin(rot||0),P=(a,b)=>[x+a*c+b*s,z-a*s+b*c];if(erde!==false){const e=llFlach(scene,ch,x,.05,z,h,0x8a5f3c,rot,.15);}
  D.slice(1).forEach(L=>{const q=spl(L.map(p=>[(p[0]-D[0]/2)*h,(.5-p[1])*h]),.62);q.forEach((p,i)=>{[-1,1].forEach(v=>{const w=P(p[0]+v*.22,p[1]+(i%2?.2:-.2));inst('cyl',w[0],.2,w[1],.03,.4,.03,0x3f9a46);inst('blm',w[0],.44,w[1],.2,.15,.2,LLF[(k+(i%5===0?2:0))%8])})})})}
/* ---------- Helfer aus der Deutschland-Welt ---------- */
const BW_GEO={};
function bwGeo(k,fn){return BW_GEO[k]||(BW_GEO[k]=fn())}
function bwRund(par,r,h,col,x,y,z,cast,rz){const g=bwGeo('rund',()=>new THREE.CylinderGeometry(1,1,1,22));return mesh(g,col,x,y,z,r,h,rz||r,par,cast)}
function deRand(R,n,r0,r1,ohne){for(let i=0;i<n;i++){const a=i/n*6.283+i*.37,q=r0+(r1-r0)*((i*7)%10)/10,x=Math.cos(a)*q,z=Math.sin(a)*q;if(ohne&&ohne(x,z))continue;if(Math.abs(x)<3&&z>0)continue;const p=R.P(x,z);if(imSee(p[0],p[1],.6))continue;
  if(i%3===0){R.i('blm',x,.38,z,.13,.1,.13,BLF[i%6]);R.i('cyl',x,.19,z,.03,.38,.03,0x3f9a46)}else if(i%3===1)R.i('con',x,.3,z,.09,.6,.09,0x4aa040);else R.i('sph',x,.14,z,.28,.18,.24,0x9aa0a6,i)}}
function dePflaster(R,cx,cz,w,d,col,st){box(w,.06,d,col||0xa8a098,cx,.04,cz,R.g);for(let i=0;i<Math.floor(w/1.2);i++)for(let j=0;j<Math.floor(d/1.6);j++)if((i+j)%3===0)R.i('box',cx-w/2+.6+i*1.2,.075,cz-d/2+.8+j*1.6,.9,.03,.6,st||0x8a8478)}
function deStuhl(par,x,z,rot,col){const g=grp(x,0,z,par);g.rotation.y=rot||0;box(.72,.08,.7,col,0,.63,0,g);box(.72,.7,.07,col,0,1.05,-.36,g);[[-.3,-.3],[.3,-.3],[-.3,.3],[.3,.3]].forEach(p=>box(.07,.6,.07,col,p[0],.3,p[1],g));return g}
function deStab(par,a,b,r,col){const v=new THREE.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]),L=v.length(),c=cyl(r,L,col,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,par);c.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),v.normalize());return c}
function deDach(par,x,y0,z,w,d,h,col,wand){const g=grp(x,y0,z,par),a=Math.atan2(h,d/2),l=Math.hypot(h,d/2)+.35;[-1,1].forEach(s=>{const r=box(w+.6,.22,l,col,0,h/2-.05,s*d/4,g,true);r.rotation.x=s*a});mesh(bwGeo('deGiebel',()=>{const s=new THREE.Shape();s.moveTo(-.5,0);s.lineTo(.5,0);s.lineTo(0,1);const e=new THREE.ExtrudeGeometry(s,{depth:1,bevelEnabled:false});e.translate(0,0,-.5);e.rotateY(Math.PI/2);return e}),wand,0,-.03,0,w-.06,h,d-.02,g);box(w+.65,.2,.4,col,0,h+.02,0,g);return g}
function deHinten(par,x,z){const q=grp(x,0,z,par);q.rotation.y=Math.PI;return q}
function deFenster(par,x,y,z,w,h,rahmenF,glasF){box(w+.22,h+.2,.1,rahmenF||0xf6f2ea,x,y,z,par);box(w,h,.14,glasF||0x4a6478,x,y,z+.02,par);const c=cyl(w/2,.14,glasF||0x4a6478,x,y+h/2,z+.02,par);c.rotation.x=Math.PI/2}
/* ==================== Bausteine der Forscher- und Technikwelt (Kürzel fo) ==================== */
const FOF={messing:0xd8a83a,kupfer:0xc8713a,stahl:0x9aa8b4,dunkel:0x4a5664,hell:0xe8eef2,blau:0x2f7fc8,rot:0xd8402f,gelb:0xf7c52e,gruen:0x3fae6a,lila:0x7a5ac8,orange:0xf28a2a,tuerkis:0x1fa8a0,holz:0xb8824a,beton:0xc8ccd0,glasblau:0xa8dcf0};
const FOB=[0xd8402f,0xf28a2a,0xf7c52e,0x3fae6a,0x2f7fc8,0x7a5ac8,0x1fa8a0,0xec6aa8];
/* leuchtende Farbe (immer gleich hell); je Farbe ein gemeinsames Material */
const FO_LICHT={};function foLicht(col){return FO_LICHT[col]||(FO_LICHT[col]=new THREE.MeshBasicMaterial({color:col}))}
function foLeucht(par,geo,col,x,y,z,sx,sy,sz){const m=new THREE.Mesh(geo,foLicht(col));m.position.set(x,y,z);m.scale.set(sx,sy==null?sx:sy,sz==null?sx:sz);(par||scene).add(m);return m}
/* durchsichtiges Glas in beliebiger Form (jedes Teil kostet einen Zeichenaufruf: sparsam) */
function foGlas(par,geo,x,y,z,sx,sy,sz){glas(.01,.01,.01,0,-5,0,new THREE.Group());const m=new THREE.Mesh(geo,GLAS);m.position.set(x,y,z);m.scale.set(sx,sy,sz);(par||scene).add(m);return m}
/* Stange oder Seil zwischen zwei Punkten; Rohr durch mehrere Punkte mit runden Ecken */
function foRohr(par,pts,r,col){for(let i=0;i<pts.length-1;i++)deStab(par,pts[i],pts[i+1],r,col).castShadow=r>.14;for(let i=1;i<pts.length-1;i++)sph(r*1.12,col,pts[i][0],pts[i][1],pts[i][2],par)}
/* Zahnrad: Teilkreis-Radius 1, n Zähne, Tiefe 1, Achse z; ein Zahn zeigt bei Drehung 0 nach +x */
const FO_GEO={};
function foRadGeo(n){if(FO_GEO['r'+n])return FO_GEO['r'+n];const s=new THREE.Shape(),m=2/n,a=1+m*.85,f=1-m*1.05,T=6.28318/n;for(let i=0;i<n;i++)[[-.34,f],[-.17,a],[.17,a],[.34,f]].forEach((p,j)=>{const w=(i+p[0])*T,x=Math.cos(w)*p[1],y=Math.sin(w)*p[1];if(i||j)s.lineTo(x,y);else s.moveTo(x,y)});
  if(n>=12)for(let k=0;k<5;k++){const w=k*1.2566+.4,h=new THREE.Path();for(let j=0;j<6;j++){const b=-j*1.0472;h[j?'lineTo':'moveTo'](Math.cos(w)*.56+Math.cos(b)*.2,Math.sin(w)*.56+Math.sin(b)*.2)}s.holes.push(h)}
  const g=new THREE.ExtrudeGeometry(s,{depth:1,bevelEnabled:false});g.translate(0,0,-.5);return FO_GEO['r'+n]=g}
/* Zahnrad an Stelle x,y,z (Mitte), Radius r, n Zähne, Dicke d; steht aufrecht (Achse z); o.flach: liegt (Achse y). Gibt die Dreh-Gruppe zurück (rotation.z drehen) */
function foRad(par,x,y,z,r,n,d,col,o){o=o||{};const g=grp(x,y,z,par);if(o.flach)g.rotation.x=-Math.PI/2;if(o.rot)g.rotation.y=o.rot;const k=grp(0,0,0,g);const m=new THREE.Mesh(foRadGeo(n),mat(col));m.scale.set(r,r,d);m.castShadow=true;k.add(m);const c=cyl(r*.26,d*1.5,o.nabe||FOF.dunkel,0,0,0,k);c.rotation.x=Math.PI/2;const c2=cyl(r*.12,d*1.7,FOF.gelb,0,0,0,k);c2.rotation.x=Math.PI/2;k.userData.traeger=g;return k}
/* Getriebe: Liste [x,y,r,n,Farbe,Vorgänger]; alle Räder greifen richtig ineinander und drehen sich passend (Vorgänger = Nummer des Rads, das antreibt; beim ersten -1).
   Wichtig: Abstand der Mitten = r1+r2 und gleiche Zahngröße, also r/n bei allen Rädern gleich. tempo = Drehung des ersten Rads; wie() liefert wahlweise den Winkel des ersten Rads */
function foGetriebe(par,L,d,tempo,o){o=o||{};const W=[],F=[],K=L.map((q,i)=>{const k=foRad(par,q[0],q[1],0,q[2],q[3],d,q[4],o);if(q[5]<0){W[i]=0;F[i]=1}else{const v=L[q[5]],th=Math.atan2(q[1]-v[1],q[0]-v[0]);W[i]=th+Math.PI-Math.PI/q[3]+(th-W[q[5]])*v[3]/q[3];F[i]=-F[q[5]]*v[3]/q[3]}k.rotation.z=W[i];return k});
  if(tempo||o.wie)K.forEach((k,i)=>bewegt(k,t=>{k.rotation.z=W[i]+F[i]*(o.wie?o.wie(t):t*tempo)}));return K}
/* Glühbirne: Fassung unten auf y, Größe s (Höhe etwa 3 s); an = leuchtet */
function foBirne(par,x,y,z,s,an){const g=grp(x,y,z,par);g.scale.setScalar(s);cyl(.42,.18,FOF.dunkel,0,.09,0,g);for(let i=0;i<3;i++)cyl(.52,.17,i%2?0xb8c0c8:0xd8dee4,0,.28+i*.2,0,g,true);cyl(.6,.5,an?0xf7d84a:0xd8ecf4,0,1.05,0,g);if(an){foLeucht(g,gSph,0xfff0a0,0,1.95,0,1.02);}else{sph(1.02,0xd8ecf4,0,1.95,0,g).castShadow=true;box(.06,.8,.06,0x8a8a90,-.2,1.5,0,g)}return g}
/* Laborgefäße (undurchsichtig, billig): art 0 Erlenmeyerkolben, 1 Reagenzglas, 2 Rundkolben, 3 Becherglas; unten auf y */
function foKolben(par,x,y,z,s,art,col){const g=grp(x,y,z,par),G=0xdcf0f6;g.scale.setScalar(s);if(art===1){cyl(.34,1.9,G,0,1.35,0,g,true);sph(.36,col,0,.42,0,g);cyl(.36,1,col,0,.85,0,g);cyl(.42,.1,0xffffff,0,2.3,0,g)}else if(art===2){sph(.95,col,0,.95,0,g).castShadow=true;sph(.9,G,0,1.12,0,g);cyl(.3,1.1,G,0,2.1,0,g);cyl(.38,.12,0xffffff,0,2.65,0,g)}else if(art===3){cyl(.8,1.1,col,0,.55,0,g,true);cyl(.82,.5,G,0,1.3,0,g);cyl(.88,.08,0xffffff,0,1.56,0,g)}else{mesh(bwGeo('foKegel',()=>new THREE.CylinderGeometry(.58,1,1,12)),col,0,.5,0,1.05,1,1.05,g,true);mesh(bwGeo('foKegel2',()=>new THREE.CylinderGeometry(.42,1,1,12)),G,0,1.32,0,.62,.66,.62,g);cyl(.27,.7,G,0,1.9,0,g);cyl(.36,.12,0xffffff,0,2.28,0,g)}return g}
/* Hufeisenmagnet: rot (Nordpol) und grün (Südpol), Öffnung nach unten, Höhe etwa 3,4 s; y = Unterkante */
function foMagnet(par,x,y,z,s,rot){const g=grp(x,y,z,par);g.rotation.y=rot||0;g.scale.setScalar(s);[-1,1].forEach(q=>{const c=q<0?FOF.rot:0x2f9a4a;box(.62,1.5,.62,c,q*.95,1.15,0,g,true);box(.64,.45,.64,0xd8dee4,q*.95,.22,0,g);const b=new THREE.Mesh(bwGeo('foBogen',()=>new THREE.TorusGeometry(.95,.31,6,8,Math.PI/2)),mat(c));b.position.set(0,1.9,0);if(q<0)b.rotation.y=Math.PI;b.castShadow=true;g.add(b)});return g}
/* Spiralfeder (Achse y), Höhe 1 bei Maßstab 1; scale.y macht sie länger oder kürzer */
function foFeder(par,x,y,z,r,h,col,n){n=n||5;const G=bwGeo('foFeder'+n,()=>{const P=[];for(let i=0;i<=n*10;i++){const a=i/10*6.283;P.push(new THREE.Vector3(Math.cos(a),i/(n*10),Math.sin(a)))}return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P),n*10,.11,4)});const m=new THREE.Mesh(G,mat(col||FOF.stahl));m.position.set(x,y,z);m.scale.set(r,h,r);m.castShadow=true;(par||scene).add(m);return m}
/* Riesenschraube (steht auf dem Kopf der Sechskant) und Mutter */
function foSchraube(par,x,y,z,s,col,o){o=o||{};const g=grp(x,y,z,par);g.scale.setScalar(s);const k=grp(0,0,0,g);const h=new THREE.Mesh(llSechs(),mat(col||FOF.stahl));h.position.y=.35;h.scale.set(1,.7,1);h.castShadow=true;k.add(h);cyl(.5,2.8,dk(col||FOF.stahl,1.12),0,2.1,0,k,true);for(let i=0;i<8;i++){const r=cyl(.6,.12,dk(col||FOF.stahl,.82),0,1.1+i*.3,0,k);r.rotation.z=.1}if(o.liegt){k.rotation.z=-Math.PI/2;k.position.y=.9;k.position.x=-1.7}if(o.rot)g.rotation.y=o.rot;return g}
function foMutter(par,x,y,z,s,col,o){o=o||{};const G=bwGeo('foMutter',()=>{const q=new THREE.Shape();for(let i=0;i<6;i++){const a=i*1.0472;q[i?'lineTo':'moveTo'](Math.cos(a),Math.sin(a))}const h=new THREE.Path();for(let i=0;i<10;i++){const a=-i*.6283;h[i?'lineTo':'moveTo'](Math.cos(a)*.52,Math.sin(a)*.52)}q.holes.push(h);const e=new THREE.ExtrudeGeometry(q,{depth:.7,bevelEnabled:false});e.translate(0,0,-.35);return e});const m=new THREE.Mesh(G,mat(col||FOF.messing));m.position.set(x,y,z);m.scale.setScalar(s);if(o.flach)m.rotation.x=Math.PI/2;else m.rotation.y=o.rot||0;m.castShadow=true;(par||scene).add(m);return m}
/* Molekül aus Kugeln und Stäben: K=[[x,y,z,r,Farbe]], S=[[i,j]] */
function foMolekuel(par,x,y,z,s,K,S){const g=grp(x,y,z,par);g.scale.setScalar(s);K.forEach(k=>{sph(k[3],k[4],k[0],k[1],k[2],g).castShadow=true});S.forEach(q=>deStab(g,K[q[0]],K[q[1]],.11,0xd8dee4));return g}
const FO_MOL=[[[[0,1.2,0,.62,0xd8402f],[-.95,.45,0,.4,0xfafafa],[.95,.45,0,.4,0xfafafa]],[[0,1],[0,2]]],[[[0,1.5,0,.58,0x3a3f48],[0,2.55,0,.34,0xfafafa],[-.95,1.1,.35,.34,0xfafafa],[.85,1.1,.55,.34,0xfafafa],[.1,1.1,-1,.34,0xfafafa]],[[0,1],[0,2],[0,3],[0,4]]],[[[0,.9,0,.56,0x3a3f48],[-1.25,.9,0,.5,0xd8402f],[1.25,.9,0,.5,0xd8402f]],[[0,1],[0,2]]]];
/* kleiner Roboter: Kastenkopf mit Augen, Antenne, Rollen; schaut nach +x; bewegte Arme */
function foRoboter(par,x,y,z,s,col,o){o=o||{};const g=grp(x,y,z,par),w=grp(0,0,0,g);g.scale.setScalar(s||1);col=col||FOF.tuerkis;box(.9,1,1.1,col,0,1.05,0,w,true);box(.06,.5,.7,0xf4f8fa,.46,1.1,0,w);[[.16,-.2,FOF.rot],[.16,0,FOF.gelb],[.16,.2,FOF.gruen]].forEach(p=>sph(.07,p[2],.5,1.05+p[0],p[1],w));foRadGeo(10);const zr=new THREE.Mesh(foRadGeo(10),mat(FOF.messing));zr.scale.set(.17,.17,.06);zr.position.set(.5,.95,0);zr.rotation.y=Math.PI/2;w.add(zr);
  const k=grp(0,1.95,0,w);box(.8,.66,.94,dk(col,1.18),0,0,0,k,true);box(.05,.44,.74,0x22303c,.4,.02,0,k);[-.18,.18].forEach(q=>foLeucht(k,gSph,0x9af4ff,.43,.06,q,.04,.11,.1));box(.03,.05,.3,0x9af4ff,.43,-.13,0,k);cyl(.03,.4,FOF.dunkel,0,.5,0,k);sph(.1,FOF.rot,0,.74,0,k);[-1,1].forEach(q=>{const c=cyl(.12,.1,FOF.dunkel,0,0,q*.5,k);c.rotation.x=Math.PI/2});cyl(.16,.2,FOF.dunkel,0,1.6,0,w);
  [-1,1].forEach(q=>{const r=cyl(.36,.24,0x2e3640,0,.36,q*.5,w,true);r.rotation.x=Math.PI/2;const r2=cyl(.16,.26,FOF.gelb,0,.36,q*.5,w);r2.rotation.x=Math.PI/2});box(.7,.3,.8,FOF.dunkel,0,.46,0,w);
  const A=[-1,1].map(q=>{const a=grp(0,1.4,q*.66,w);sph(.15,FOF.dunkel,0,0,0,a);box(.14,.6,.14,FOF.stahl,0,-.3,0,a);box(.2,.14,.06,FOF.orange,.06,-.64,-.07,a);box(.2,.14,.06,FOF.orange,.06,-.64,.07,a);a.rotation.z=.5;return a});if(!o.still){bewegt(A[0],t=>{A[0].rotation.z=.6+Math.sin(t*2.2)*.5});bewegt(A[1],t=>{A[1].rotation.z=.6+Math.sin(t*2.2+2)*.5});bewegt(k,t=>{k.rotation.y=Math.sin(t*.9)*.45})}g.userData.kopf=k;g.userData.arme=A;return g}
/* Menschen im Forscherpark: i wählt Kleidung, Haar, Hautton; o wie bei heuteO, dazu kittel:1, brille:1 (Schutzbrille), helm:Farbe, klemm:1 (Klemmbrett), guertel:1 (Werkzeuggürtel) */
function foMensch(x,z,rot,i,o,par){o=o||{};const oo=heuteO(i,o);if(o.kittel)oo.j=0xf8fafa;if(o.helm&&['dutt','locken','cap','muetze'].includes(oo.st))oo.st='kurz';const m=euFig(x,z,rot,oo,par);
  if(o.kittel){const c=cone(.6,1.5,0xf4f7f8,0,.82,0,m.g);c.scale.z=.48;box(.04,.8,.03,0xb8c4cc,0,1.2,.13,m.g);box(.16,.14,.03,0x2f7fc8,.17,1.45,.125,m.g)}
  if(o.brille){[-1,1].forEach(q=>{const r=new THREE.Mesh(bwGeo('foBrille',()=>new THREE.TorusGeometry(.16,.04,5,10)),mat(0x2a3a48));r.position.set(q*.19,.07,.5);m.kopf.add(r)});box(1.02,.07,.06,0xf28a2a,0,.09,.4,m.kopf);[-1,1].forEach(q=>box(.05,.07,.5,0xf28a2a,q*.5,.09,.16,m.kopf))}
  if(o.helm){sph(.65,o.helm,0,.2,.01,m.kopf,1,.78,1);cyl(.76,.06,o.helm,0,.24,.07,m.kopf)}
  if(o.klemm){const k=grp(0,-.72,.3,m.al);box(.5,.62,.04,0x8a5a32,0,.1,0,k);box(.42,.5,.05,0xfdfdf8,0,.08,.01,k);m.al.rotation.x=-1.15}
  if(o.guertel){box(.86,.12,.4,0x6a4220,0,.98,0,m.g);box(.2,.24,.12,0x7a5230,.34,.86,.16,m.g);box(.05,.3,.05,FOF.rot,-.3,.95,.2,m.g)}
  return m}
/* dasselbe im Ort mit Hindernis (lokale Koordinaten) */
function foR(R,lx,lz,rot,i,o){o=o||{};const m=foMensch(lx,lz,rot,i,o,R.g);if(!o.y&&!o.sitzt)R.k(lx,lz,.5*(o.s||heuteO(i,o).s));return m}
/* Bank aus einem Stahlträger auf zwei Zahnrädern; Sitzhöhe .67 */
function foBank(par,x,z,rot,len,k){len=len||3.2;k=k||0;const g=grp(x,0,z,par);g.rotation.y=rot||0;box(len,.12,.85,0xc89860,0,.61,0,g,true);for(let i=-1;i<2;i++)box(len*.98,.03,.05,0x9a6a3a,0,.67,i*.28,g);[-1,1].forEach(s=>{const r=foRad(g,s*len*.33,.3,0,.27,10,.5,FOB[(k*3+1)%8]);r.rotation.z=.31;box(.3,.1,.7,FOF.dunkel,s*len*.33,.05,0,g)});return g}
/* Laterne: gebogenes Kupferrohr mit Glühbirne (Welt) */
function foLaterne(x,z,k){const g=grp(x,0,z);g.rotation.y=k||0;cyl(.3,.24,FOF.dunkel,0,.12,0,g);foRohr(g,[[0,.1,0],[0,3.3,0],[.35,3.7,0],[.9,3.6,0]],.08,FOF.kupfer);const b=grp(.9,3.6,0,g);b.rotation.x=Math.PI;cyl(.13,.24,FOF.stahl,0,.1,0,b);foLeucht(b,gSph,0xfff0a8,0,.42,0,.27);foRad(g,0,1.5,0,.26,10,.12,FOF.messing);kreis(x,z,.35)}
/* Propeller auf Mast, dreht sich (Welt, mit Hindernis) */
function foPropeller(x,z,h,k,rot){const g=grp(x,0,z);g.rotation.y=rot||0;cyl(.12,h,FOF.hell,0,h/2,0,g,true);const r=grp(0,h,.3,g);for(let i=0;i<3;i++){const b=grp(0,0,0,r);b.rotation.z=i*2.094;const q=box(.34,1.5,.06,FOB[(k+i*2)%8],0,.85,0,b);q.rotation.y=.35}sph(.2,FOF.messing,0,0,.05,r);box(.3,.3,.6,FOF.dunkel,0,h,0,g);bewegt(r,t=>{r.rotation.z=-t*(1.5+k%3*.6)});kreis(x,z,.3);return g}
/* Blumenbeet in Form eines Zahnrads (instanziert, Welt) */
function foBeet(x,z,r,n,k){inst('cyl',x,.06,z,r*.86,.1,r*.86,0x8a5f3c);for(let i=0;i<n;i++){const a=i/n*6.283;inst('box',x+Math.cos(a)*r*.93,.06,z+Math.sin(a)*r*.93,r*.3,.1,r*.26,0x8a5f3c,-a)}
  for(let ring=0;ring<4;ring++){const q=r*[.96,.74,.5,.24][ring],m=[n,Math.round(n*2),Math.round(n*1.4),Math.round(n*.7)][ring];for(let i=0;i<m;i++){const a=i/m*6.283,h=.34+ring*.06;inst('cyl',x+Math.cos(a)*q,h/2,z+Math.sin(a)*q,.03,h,.03,0x3f9a46);inst('blm',x+Math.cos(a)*q,h+.04,z+Math.sin(a)*q,.2,.14,.2,FOB[(k+ring*2)%8])}}}
/* Dampfwölkchen steigt in Stößen auf */
function foDampf(par,x,y,z,s,tempo){const g=grp(x,y,z,par);g.scale.setScalar(s||1);const P=[0,1,2].map(i=>sph(.4,0xf8fafc,0,0,0,g));bewegt(g,t=>{P.forEach((p,i)=>{const f=(t*(tempo||.5)+i/3)%1;p.position.set(f*f*.7,f*2.2,0);p.scale.setScalar(f<.85?.12+f*.42:(1-f)*3)})});return g}
/* Anzeige mit Zeiger (schaut nach +z) */
function foUhr(par,x,y,z,r,k){const g=grp(x,y,z,par);const c=cyl(r,.14,FOF.messing,0,0,0,g);c.rotation.x=Math.PI/2;const d=cyl(r*.84,.16,0xfdfdf8,0,0,.01,g);d.rotation.x=Math.PI/2;for(let i=0;i<7;i++){const a=-.6+i*.724,b=box(r*.05,r*.2,.02,i>4?FOF.rot:0x2a3a48,Math.cos(a)*r*.66,Math.sin(a)*r*.66,.1,g);b.rotation.z=a-Math.PI/2}const n=grp(0,0,.12,g);box(r*.08,r*.7,.03,FOF.rot,0,r*.24,0,n);sph(r*.1,0x2a3a48,0,0,0,n);bewegt(n,t=>{n.rotation.z=Math.sin(t*1.3+(k||0))*.9+Math.sin(t*5+(k||0))*.08});return g}
/* ---------- Rabe Rudi (Maskottchen): Schutzbrille auf der Stirn, Werkzeuggürtel; schaut nach +x, etwa 2,3 hoch ---------- */
function rudi0(par){const g=grp(0,0,0,par),S=0x2c3550,H=0x3f4c70,B=0xf2a52a;[-1,1].forEach(q=>{cyl(.06,.5,B,0,.3,q*.22,g);[-.4,0,.4].forEach(a=>{const z=box(.34,.06,.08,B,.14,.04,q*.22+a*.2,g);z.rotation.y=-a});box(.18,.06,.07,B,-.12,.04,q*.22,g)});
  const k0=grp(0,1.05,0,g);sph(.62,S,0,0,0,k0,1.08,1.02,.92).castShadow=true;sph(.48,H,.2,.02,0,k0,.95,1.05,.86);const sw=box(.75,.1,.5,S,-.82,-.18,0,k0,true);sw.rotation.z=.45;const sw2=box(.6,.08,.3,H,-.92,-.16,0,k0);sw2.rotation.z=.45;
  cyl(.64,.16,0x8a5a2a,0,-.2,0,k0);box(.1,.2,.22,FOF.messing,.64,-.2,0,k0);[-1,1].forEach(q=>{box(.26,.3,.14,0xa8743a,.18,-.36,q*.6,k0);const w=box(.06,.42,.06,q>0?FOF.rot:FOF.stahl,.2,-.12,q*.63,k0);w.rotation.z=.12;if(q<0)box(.2,.09,.07,FOF.stahl,.22,.1,q*.63,k0)});
  const K=grp(.2,1.95,0,g);sph(.5,S,0,0,0,K).castShadow=true;const s1=cone(.2,.62,B,.66,-.06,0,K,true);s1.rotation.z=-Math.PI/2;s1.scale.z*=.8;const s2=cone(.14,.4,dk(B,.82),.56,-.18,0,K);s2.rotation.z=-Math.PI/2-.12;
  [-1,1].forEach(q=>{sph(.16,0xffffff,.33,.1,q*.26,K,.7,1.1,.9);sph(.085,0x14141c,.44,.1,q*.28,K);sph(.028,0xffffff,.5,.15,q*.26,K);const r=new THREE.Mesh(bwGeo('foBrille2',()=>new THREE.TorusGeometry(.17,.045,5,12)),mat(FOF.messing));r.position.set(.27,.42,q*.2);r.rotation.y=Math.PI/2;r.rotation.x=0;K.add(r);const gl=cyl(.15,.04,0xa8e4f4,.27,.42,q*.2,K);gl.rotation.z=Math.PI/2});
  const bd=cyl(.5,.1,0x6a4220,-.02,.3,0,K);bd.rotation.z=.2;[-.2,0,.2].forEach((a,i)=>{const f=cone(.06,.34,S,-.2-i*.02,.6-Math.abs(a)*.3,a*.5,K);f.rotation.z=.5});
  const F=[-1,1].map(q=>{const f=grp(.02,1.35,q*.5,g);sph(.5,S,-.12,-.34,q*.06,f,.72,1.05,.22).castShadow=true;[0,1,2].forEach(i=>box(.12,.4,.06,H,-.28+i*.12,-.7+i*.05,q*.1,f));return f});
  g.userData.anim=t=>{K.rotation.y=Math.sin(t*1.3)*.4;K.rotation.z=Math.sin(t*2.1)*.07;const w=Math.max(0,Math.sin(t*1.1));F.forEach((f,i)=>{f.rotation.x=(i?-1:1)*(.12+w*(.55+Math.sin(t*9)*.35))})};return g}
const rudiM=automerge(rudi0);
/* ---------- Eingang (Süden): Zahnrad-Tor mit laufendem Getriebe, Maschinenmauer mit Rohren, Rabe Rudi auf der Werkzeugkiste ---------- */
/* ==================== Bausteine der Savanne (Kürzel sv) ==================== */
/* Maßstab: Erwachsene sind etwa 3,3 hoch (1 Einheit etwa 0,53 m). Tiere haben ihre echte Größe dazu (Elefant etwa 6 hoch, Giraffe etwa 9,5). Alle Tiere schauen nach +x. */
const SVF={gras:0xd2bc66,grasD:0xb8a050,grasG:0x9aa64e,erde:0xc08a52,erdeR:0xb06a3c,sand:0xe0cc98,fels:0xb4a088,felsD:0x968470,holz:0x9a6a3a,holzD:0x6a4626,stroh:0xd2b25a,lehm:0xc48c5c,blech:0xa4acb0,blechR:0xa85a3a,khaki:0xb4a474,oliv:0x5e6e36,blatt:0x6f8f3a,blattD:0x55722e,akazie:0x7d9a42,rinde:0x6e5844,baobab:0x9a8878,stein:0xa89c8c,weiss:0xf4f0e6,rot:0xc8402e,gelb:0xf0c030,blau:0x2f6fb0,gruen:0x3f8a4a,orange:0xe8822a,tuerkis:0x2aa0a0};
const SVB=[0xd8402e,0xf0b82a,0x2f8fd0,0x3f9a4a,0x8a4ab0,0xe8822a,0x20a8a0,0xe05a8a];
/* Hauttöne und Kleidung der Menschen; svO(i,o) liefert Optionen für mfig/euFig (o: ranger, kind, hut, s, …) */
const SV_HAUT=[0x6a4430,0x7c4e34,0x553624,0x8c5c3e,0x4a3022,0x9a6a48];
const SV_STOFF=[0xd8402e,0x2f6fb0,0xf0b82a,0x3f8a4a,0x8a4ab0,0xe8822a,0x20a8a0,0xf4f0e6,0xe05a8a,0x2a3a5a];
function svO(i,o){o=o||{};const r=Object.assign({j:SV_STOFF[i%10],h:[0x2a3a5a,0x4a4a5a,0x6a5a48,0x3a3a44][i%4],hr:0x1a1410,st:['kurz','zoepfe','kurz','pferd','cap'][i%5],haut:SV_HAUT[(i*3)%6],lang:false,s:i%4===1?1:1.3},o);
  if(o.ranger){r.j=0xa89a6a;r.h=0x6a6a48;r.hut=o.hut===0?null:'hut';r.hutf=0x8a7a50;if(r.st==='cap')r.st='kurz'}
  if(o.gast){r.haut=SZ_HAUT[(i*2)%5];r.hr=HRF[(i*5)%6];r.lang=i%3===2;r.hut=i%3===0?'hut':null;r.hutf=0xe8dcb8}
  if(o.rock===true)r.rock=SV_STOFF[(i+4)%10];return r}
/* Mensch (Welt oder Gruppe par) und Mensch im Ort mit Hindernis */
function svMensch(x,z,rot,i,o,par){const oo=svO(i,o),m=euFig(x,z,rot,oo,par);if(o&&o.fernglas){const f=grp(0,-.7,.32,m.ar);[-.1,.1].forEach(q=>{const c=cyl(.08,.3,0x2a2a2e,q,0,0,f);c.rotation.x=Math.PI/2});m.ar.rotation.x=-2.4;m.al.rotation.x=-2.4}
  if(o&&o.funk){const f=grp(0,-.72,.18,m.al);box(.14,.34,.08,0x2a2a2e,0,0,0,f);cyl(.02,.3,0x2a2a2e,.04,.3,0,f);m.al.rotation.x=-2.2}
  if(o&&o.weste)box(.8,.8,.42,o.weste,0,1.32,0,m.g);return m}
function svR(R,lx,lz,rot,i,o){o=o||{};const m=svMensch(lx,lz,rot,i,o,R.g);if(!o.y&&!o.sitzt)R.k(lx,lz,.5*(svO(i,o).s));return m}
/* Mensch geht im Ort eine feste Runde (lokale Punkte) */
function svLaeufer(R,pts,v,ph,i,o){const B=bahn(pts),w=grp(0,0,0,R.g),m=svMensch(0,0,Math.PI/2,i,o,w);bewegt(w,t=>{const p=B.at(t*v+ph);w.position.set(p[0],0,p[1]);w.rotation.y=Math.atan2(-p[3],p[2]);const q=Math.sin(t*v*3.2+ph)*.55;m.bl.rotation.x=q;m.br.rotation.x=-q});return m}

/* ---------- Vierbeiner (Grundbau): Rumpf, vier Beine mit Knie und Huf, Hals, Kopf, Ohren, Schwanz ----------
   o: f Fell, b Bauch, h Beinlänge, bl/bh/bw Rumpf (halbe Länge, Höhe, Breite), lr Beindicke, huf, bf Beinfarbe, schulter (Buckel), nl/nr Hals, na Neigung des Halses nach vorn,
   hr Kopfgröße, hl Kopfstreckung, ht Kopf nach unten, sc Schnauzenfarbe, ohr [Größe, Form 'spitz'|'rund'|'gross'|'haengt'], sl Schwanzlänge, sq Quaste (Farbe), grasen (wie tief der Kopf zum Fressen geht),
   lauf (Beine bewegen sich, für wandernde Tiere), tempo, liegt (liegt am Boden), x(g,k,kh,nk,tl) für Besonderes */
function svVier(par,o){const g=grp(0,0,0,par),k=grp(0,0,0,g),f=o.f,H=o.h,bl=o.bl,bh=o.bh,bw=o.bw,lr=o.lr,huf=o.huf||0x2a2420,bf=o.bf||f,L=H+bh*.35;
  if(o.liegt)k.position.y=-H*.9;
  sph(1,f,0,H+bh*.55,0,k,bl,bh,bw).castShadow=true;if(o.b)sph(1,o.b,bl*.08,H+bh*.3,0,k,bl*.78,bh*.62,bw*.9);
  if(o.schulter)sph(1,o.schulterF||f,bl*.5,H+bh*.75,0,k,bl*.5,bh*o.schulter,bw*.96);
  if(o.hinten)sph(1,o.hinten,-bl*.8,H+bh*.6,0,k,bl*.26,bh*.7,bw*.9);
  const B=[[.6,1,0],[.6,-1,Math.PI],[-.62,1,Math.PI],[-.62,-1,0]].map((p,i)=>{const q=grp(bl*p[0],L,bw*.56*p[1],k),ob=grp(0,0,0,q);cyl(lr*1.3,L*.56,bf,0,-L*.27,0,ob,true);
    const un=grp(0,-L*.52,0,ob);sph(lr*1.12,bf,0,0,0,un);cyl(lr,L*.47,o.socke||bf,0,-L*.24,0,un,true);cyl(lr*1.12,L*.06,huf,lr*.1,-L*.46,0,un);
    if(o.liegt){ob.rotation.z=p[0]>0?1.45:1.25;un.rotation.z=p[0]>0?.1:-2.5}return{ob,un,ph:p[2]}});
  const nk=grp(bl*.82,H+bh*.85,0,k),kh=grp(0,o.nl,0,nk);if(o.nl>.05)cyl(o.nr,o.nl+o.nr*.6,o.nf||f,0,o.nl/2,0,nk,true);
  const hr=o.hr;sph(hr,o.hf||f,hr*.3,0,0,kh,o.hl||1.4,1,.82).castShadow=true;sph(hr*.62,o.sc||f,hr*(o.hl||1.4)*.95,-hr*.3,0,kh,1.15,.78,.78);
  [-1,1].forEach(z=>{sph(hr*.06,0x1a1410,hr*(o.hl||1.4)*1.28,-hr*.22,z*hr*.18,kh);sph(hr*.16,0x18120e,hr*.72,hr*.3,z*hr*.66,kh);sph(hr*.06,0xffffff,hr*.8,hr*.36,z*hr*.72,kh)});
  const oh=o.ohr||[1,'spitz'],OH=[-1,1].map(z=>{const e=grp(-hr*.15,hr*.72,z*hr*.5,kh),s=oh[0]*hr,ef=o.ef||f;
    if(oh[1]==='rund')sph(s*.42,ef,0,s*.3,0,e,.5,1,1);else if(oh[1]==='haengt'){const c=sph(s*.4,ef,0,-s*.1,z*s*.3,e,.4,.9,1.2);c.rotation.x=z*.8}else{const c=cone(s*.28,s*.95,ef,0,s*.42,0,e);c.rotation.x=z*.45;c.scale.x=.5}
    if(o.ohrInnen&&oh[1]!=='haengt')sph(s*.2,o.ohrInnen,s*.06,s*.36,z*s*.1,e,.3,1,.8);return e});
  const tl=grp(-bl*.96,H+bh*.85,0,k),sl=o.sl||bh;if(sl>.05){cyl(Math.max(.03,lr*.35),sl,o.sf||f,0,-sl/2,0,tl);if(o.sq)sph(lr*.7,o.sq,0,-sl,0,tl,.8,1.6,.8)}tl.rotation.z=-.25;
  if(o.x)o.x(g,k,kh,nk,tl);
  const ph=rnd()*6,w=o.tempo||5,na=o.na||0,gr=o.grasen||0;
  g.userData.anim=t=>{if(o.lauf){B.forEach(b=>{const s=Math.sin(t*w+b.ph);b.ob.rotation.z=s*.42;b.un.rotation.z=-Math.max(0,Math.cos(t*w+b.ph))*.7});k.position.y=Math.abs(Math.sin(t*w))*bh*.06}
    const u=o.lauf||!gr?0:Math.max(0,Math.sin(t*.28+ph)*1.7-.7),a=na+u*gr+Math.sin(t*.7+ph)*.04;nk.rotation.z=-a;kh.rotation.z=a-(o.ht||0)-u*.3+Math.sin(t*1.1+ph)*.05;
    tl.rotation.x=Math.sin(t*2.4+ph)*.45;OH.forEach((e,i)=>{e.rotation.x=(i?1:-1)*Math.max(0,Math.sin(t*1.7+ph*2))*.25});if(o.an)o.an(t,ph)};return g}
/* ---------- Pflanzen (instanziert) ---------- */
/* eigene Formen für inst(): 'akz' Akazienstamm mit drei Ästen (Höhe 1), 'bao' Baobab-Stamm mit Stummelästen (Höhe 1), 'eup' Kandelaber-Euphorbie */
const SV_GEO={};
function svGeoAus(teile){const P=[],N=[];teile.forEach(q=>{const g=q[0].clone().toNonIndexed();g.applyMatrix4(q[1]);const p=g.attributes.position.array,n=g.attributes.normal.array;for(let i=0;i<p.length;i++){P.push(p[i]);N.push(n[i])}});const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(P,3));G.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));G.computeBoundingSphere();return G}
function svMat(px,py,pz,rx,rz,sx,sy,sz){return new THREE.Matrix4().compose(new THREE.Vector3(px,py,pz),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx||0,0,rz||0)),new THREE.Vector3(sx,sy,sz))}
function svGeosBauen(){const C=new THREE.CylinderGeometry(1,1,1,7),K=new THREE.CylinderGeometry(.7,1,1,8);
  /* Akazie: Stamm bis .45, drei schräge Äste bis 1 */
  SV_GEO.rund=new THREE.CylinderGeometry(1,1,1,18);
  SV_GEO.akz=svGeoAus([[C,svMat(0,.24,0,0,0,.055,.5,.055)],[C,svMat(.09,.62,.02,0,-.55,.035,.46,.035)],[C,svMat(-.1,.64,.05,.35,.6,.032,.44,.032)],[C,svMat(-.02,.66,-.11,-.62,0,.03,.44,.03)]]);
  /* Baobab: dicker Flaschenstamm, oben kurze, knorrige Äste */
  SV_GEO.bao=svGeoAus([[K,svMat(0,.32,0,0,0,.34,.64,.34)],[C,svMat(0,.7,0,0,0,.2,.16,.2)],[C,svMat(.16,.82,0,0,-.9,.06,.32,.06)],[C,svMat(-.16,.84,.05,.3,.9,.055,.32,.055)],[C,svMat(.02,.86,.17,.95,0,.05,.3,.05)],[C,svMat(-.03,.86,-.17,-.95,0,.05,.3,.05)],[C,svMat(.05,.9,0,0,-.2,.045,.3,.045)]]);
  /* Euphorbie: kurzer Stamm, nach oben gebogene Arme */
  SV_GEO.eup=svGeoAus([[C,svMat(0,.2,0,0,0,.05,.4,.05)],[C,svMat(0,.62,0,0,0,.06,.5,.06)]].concat([0,1,2,3,4,5].map(i=>{const a=i*1.047;return[C,svMat(Math.cos(a)*.17,.62,Math.sin(a)*.17,Math.sin(a)*-.5,Math.cos(a)*.5,.045,.42,.045)]}),[0,1,2,3,4,5].map(i=>{const a=i*1.047;return[C,svMat(Math.cos(a)*.29,.88,Math.sin(a)*.29,0,0,.045,.3,.045)]})))}
/* Schirmakazie: flache, breite Krone in Schichten; s Größe (1 = etwa 7 hoch) */
function svAkazie(x,z,s,kreise,farbe){s=s||1;const h=7*s,ry=(x*7.3+z*3.1)%6.28;inst('akz',x,0,z,h*.9,h,h*.9,SVF.rinde,ry);const c=farbe||[0x7d9a42,0x6f8f3a,0x8aa24a][Math.abs(Math.round(x+z))%3];
  [[0,0,0,1],[.2,.05,.12,.62],[-.22,.06,-.1,.6],[.04,.1,-.18,.48],[-.06,.12,.16,.42]].forEach((q,i)=>inst('sphT',x+q[0]*h,h*.96+q[1]*h,z+q[2]*h,h*.6*q[3],h*.07,h*.54*q[3],i%2?dk(c,.86):c,ry+i));if(kreise!==false)kreis(x,z,.35*s)}
/* Baobab: s Größe (1 = etwa 10 hoch, Stamm etwa 6 dick); spärliche Krone */
function svBaobab(x,z,s,kreise){s=s||1;const h=10*s,ry=(x*3.7+z*5.3)%6.28;inst('bao',x,0,z,h,h,h,SVF.baobab,ry);for(let i=0;i<6;i++){const a=ry+i*1.05;inst('sph',x+Math.cos(a)*h*.25,h*.98,z+Math.sin(a)*h*.25,h*.13,h*.07,h*.12,[0x6f8f3a,0x7d9a42][i%2],a)}if(kreise!==false)kreis(x,z,3.4*s)}
function svEuphorbie(x,z,s,kreise){s=s||1;const h=5*s;inst('eup',x,0,z,h,h,h,0x5a7a3a,(x+z)%6.28);if(kreise!==false)kreis(x,z,.4*s)}
/* hohes, goldenes Savannengras (Büschel), Dornbusch, kleiner Termitenhügel, Granitfelsen */
function svGras(x,z,h,k){h=h||1.4;const c=[0xd8c070,0xc8ac58,0xb8a450,0xa8a850][k==null?Math.abs(Math.round(x*3+z*7))%4:k];for(let i=0;i<3;i++){const a=i*2.1+x;inst('halm',x+Math.cos(a)*.18,h*.5,z+Math.sin(a)*.18,.13,h*(1-i*.12),.13,i?dk(c,.92):c)}}
function svBusch(x,z,s,k){s=s||1;const c=[0x7a8a4a,0x6a7a3e,0x8a9a52][k==null?Math.abs(Math.round(x+z))%3:k];inst('sph',x,.6*s,z,1.2*s,.75*s,1.1*s,c);inst('sph',x+.6*s,.45*s,z+.3*s,.7*s,.5*s,.7*s,dk(c,.9));kreis(x,z,.9*s)}
function svTermiten(x,z,s){s=s||1;inst('sph',x,.3*s,z,1*s,.6*s,1*s,SVF.erdeR);inst('con',x,1.4*s,z,.6*s,2.6*s,.6*s,0xb87444);inst('con',x+.4*s,.9*s,z+.2*s,.3*s,1.4*s,.3*s,0xa86a3e);kreis(x,z,.8*s)}
function svFels(x,z,r,kreise){[[0,0,1,.8],[r*.7,-r*.2,.6,.55],[-r*.6,r*.3,.55,.5],[r*.2,r*.6,.45,.4]].forEach((q,i)=>inst('sphT',x+q[0],r*q[3]*.6,z+q[1],r*q[2],r*q[3],r*q[2]*.9,[0xb4a088,0xa8947c,0xbca890,0x9e8a72][i],x+i));if(kreise!==false)kreis(x,z,r*1.05)}
/* ==================== Bausteine des Wilden Westens (Kürzel we) ==================== */
/* Maßstab: Erwachsene sind etwa 3,3 hoch. Keine Waffen, kein Alkohol, kein Rauchen; Menschen vieler Herkunft in allen Berufen. */
const WEF={holz:0xa8743e,holzD:0x6a4526,holzH:0xc89a62,grau:0x9a8a78,staub:0xd2ac78,staubD:0xba9462,fels:0xb4623c,felsH:0xd08a58,felsD:0x8e4a30,leder:0x7a4a26,eisen:0x3a3c42,messing:0xd8a83a,creme:0xf4ead2,gras:0xc8ac58,kaktus:0x4f8a4a,plane:0xf2ead6};
const WEB=[0xc0392b,0x2f6f9f,0xd8a030,0x4a8a4a,0x7a4a8a,0xc8702a,0x2a8a88,0x8a3a4a];
const WE_HAUT=[0xe8b98f,0x6a4430,0xd8a07a,0xf2cfae,0x8c5c3e,0xc89468,0xe0b088,0x553624];
/* Westernhut: breite, an den Seiten hochgebogene Krempe, Krone mit Band */
function weHut(m,col,band){const k=m.kopf||m,h=grp(0,.34,-.03,k);sph(1,col,0,0,0,h,.68,.06,.86);[-1,1].forEach(s=>{const b=sph(1,col,s*.6,.12,0,h,.2,.06,.66);b.rotation.z=s*.8});cyl(.42,.44,col,0,.24,0,h);sph(.42,col,0,.44,0,h,1,.36,1.05);sph(1,dk(col,.8),0,.6,0,h,.12,.06,.34);cyl(.435,.1,band||0x3a2a1e,0,.08,0,h);return h}
/* Haube (Sonnenhut aus Stoff) */
function weHaube(m,col){const h=grp(0,.06,0,m.kopf);sph(.6,col,0,.08,-.12,h,1,.95,.95);const c=cyl(.62,.34,col,0,.1,.12,h);c.rotation.x=Math.PI/2;sph(.5,m.hautF||0xe8b98f,0,0,.16,h,.94,.94,.8);[-1,1].forEach(x=>{sph(.085,0x1b1b1b,x*.18,-.01,.54,h,1,1.2,.6)});sph(.07,col,.1,-.5,.3,h,1.4,1,.8);return h}
/* Aussehen je Nummer i; o überschreibt: frau, kind, hut, haube, tuch, weste, rock, schuerze, s, sitzt, y */
function weO(i,o){o=o||{};const frau=o.frau!=null?o.frau:i%2===1,haut=WE_HAUT[(i*3+1)%8];
  const r=Object.assign({j:frau?[0x7a9ab8,0xb86a5a,0xd8c8a0,0x8a6a9a,0x6a8a6a][i%5]:[0xb84a3a,0x4a6a8a,0xd8c8a8,0x5a7a5a,0x8a5a3a,0x3a4a6a][i%6],h:[0x3a4a6a,0x5a4636,0x6a5a48,0x2e3440][i%4],haut,hr:haut<0x900000?0x1a1410:[0x6b4626,0x2a1d14,0xb87a3a,0x8a8a88,0xd8b060][(i*5)%5],st:frau?['dutt','zoepfe','pferd'][i%3]:'kurz',s:1.3},o);
  if(frau&&!o.hose)r.rock=o.rock||[0x5a7a98,0x9a4a3e,0xb89a6a,0x6a4a7a,0x4a6a4a][i%5];if(frau)r.lang=i%4===3;if(o.kind)r.s=1;
  r.we={hut:o.hut!=null?o.hut:(frau?0:1),haube:o.haube!=null?o.haube:(frau&&i%3===1),tuch:o.tuch!=null?o.tuch:i%3!==2,weste:o.weste};r.hut=null;r.frau=frau;return r}
function weMensch(x,z,rot,i,o,par){const oo=weO(i,o),m=mfig(x,z,rot,oo,par),w=oo.we;m.hautF=oo.haut;
  if(w.haube)weHaube(m,[0xf4ead2,0xd8c0b0,0xc0d0d8][i%3]);else if(w.hut)weHut(m,[0x7a5230,0xd8c090,0x4a3a2e,0xa87a4a,0x9a8a78][i%5]);
  if(w.weste)box(.78,.78,.4,w.weste===1?[0x5a4030,0x3a3a44,0x7a5a3a][i%3]:w.weste,0,1.34,-.015,m.g);
  if(w.tuch){const c=cone(.3,.34,WEB[(i*3)%8],0,1.62,.14,m.g);c.rotation.x=Math.PI-.25;cyl(.25,.1,WEB[(i*3)%8],0,1.78,0,m.g)}
  if(!oo.rock&&!oo.kind)box(.8,.1,.6,0x3a2a1e,0,.98,0,m.g);return m}
/* Mensch im Ort mit Hindernis (lokale Koordinaten) */
function weR(R,lx,lz,rot,i,o){o=o||{};const m=weMensch(lx,lz,rot,i,o,R.g);if(!o.y&&!o.sitzt)R.k(lx,lz,.5*(o.kind?1:1.3));return m}
function weLaeufer(R,pts,v,ph,i,o){const B=bahn(pts),w=grp(0,0,0,R.g),m=weMensch(0,0,Math.PI/2,i,o,w);bewegt(w,t=>{const p=B.at(t*v+ph);w.position.set(p[0],0,p[1]);w.rotation.y=Math.atan2(-p[3],p[2]);const q=Math.sin(t*v*3.2+ph)*.55;m.bl.rotation.x=q;m.br.rotation.x=-q});return m}
/* Ding in der Hand (an Arm a der Figur): fn(gruppe) zeichnet es */
function weHand(m,arm,fn,vor){const f=grp(0,-.78,.12,m[arm]);fn(f);if(vor!=null)m[arm].rotation.x=-vor;return f}

/* ---------- Tiere (schauen nach +x) ---------- */
const WE_PF=[[0x8a5230,0x2a1a12],[0xc89458,0xf2e2c0],[0x3a2a22,0x1a1410],[0xe8e2d6,0xb8b0a4],[0xa8562c,0x8a4220],[0x9a9690,0x4a4644]];
/* Pferd: o.k Farbe 0-5, o.schecke, o.sattel, o.halfter, o.lauf, o.fohlen */
function wePferd0(par,o){o=o||{};const C=WE_PF[(o.k||0)%6],F=C[0],M=C[1],fo=o.fohlen;return svVier(par,Object.assign({f:F,h:fo?1.35:1.75,bl:fo?.85:1.3,bh:fo?.42:.62,bw:fo?.34:.5,lr:fo?.09:.13,bf:F,socke:(o.k||0)%2?0xf4efe4:M,huf:0x2a2018,nl:fo?.8:1.15,nr:fo?.2:.3,na:.62,hr:fo?.28:.36,hl:1.65,ht:.45,sc:dk(F,.8),ohr:[.85,'spitz'],sl:.1,grasen:1.35,tempo:o.lauf?7:5,
  x:(g,k,kh,nk,tl)=>{const nl=fo?.8:1.15;for(let i=0;i<5;i++)sph(.17,M,-.26,.1+i*nl*.24,0,nk,.75,1.2,.45);sph(.15,M,.05,.34,0,kh,1.3,.7,.6);for(let i=0;i<3;i++)sph(.15,M,-.1-i*.06,-.15-i*.34,0,tl,.8,1.5,.8);
    if((o.k||0)%3===0)box(.05,.34,.12,0xf6f0e4,.5,.1,0,kh);const H=fo?1.35:1.75,bh=fo?.42:.62,bl=fo?.85:1.3,bw=fo?.34:.5;
    if(o.schecke)[[.3,.5,.3,1],[-.5,.4,.34,1],[-.1,.7,.3,-1],[.6,.6,.24,-1],[-.7,.6,.28,-1]].forEach(p=>sph(1,0xf6f0e4,p[0]*bl,H+bh*p[1],p[3]*bw*.62,k,p[2]*1.2,p[2],.2));
    if(o.halfter||o.sattel){[.3,.62].forEach(x=>cyl(.3-x*.12,.05,WEF.leder,x*.8,-.02,0,kh).rotation.z=Math.PI/2);[-1,1].forEach(z=>box(.6,.05,.04,WEF.leder,.3,.12,z*.28,kh))}
    if(o.sattel){const y=H+bh*1.5;box(1.0,.08,1.12,WEB[(o.k||0)+1],-.05,y-.04,0,k);box(.7,.16,.66,WEF.leder,-.05,y+.1,0,k);sph(.34,WEF.leder,-.42,y+.22,0,k,.35,.7,.9);cyl(.07,.28,WEF.leder,.32,y+.28,0,k);sph(.1,WEF.leder,.32,y+.44,0,k);[-1,1].forEach(z=>{box(.34,.62,.05,dk(WEF.leder,.85),-.02,y-.4,z*.55,k);box(.2,.22,.16,0x4a2c16,0,y-.82,z*.58,k)})}}},o.vier||{}))}
const wePferd=automerge(wePferd0);
/* Reiterin oder Reiter auf dem Pferd; g schaut nach +x */
function weReiter(par,i,o){o=o||{};const g=grp(0,0,0,par),p=wePferd(g,{k:i%6,sattel:1,lauf:o.lauf,schecke:i%6===4});leben(p);const m=weMensch(-.1,0,Math.PI/2,i,Object.assign({hose:1,rock:undefined,hut:1,haube:0,tuch:1},o.mensch),g);delete m.rock;m.g.position.y=1.75;[[m.bl,-1],[m.br,1]].forEach(b=>{b[0].rotation.z=b[1]*.75;b[0].rotation.x=-.35});m.al.rotation.x=-.8;if(!o.winkt){m.ar.rotation.x=-.8}else armSchwung(m,'ar',2.5,.35,3,i);foRohr(g,[[.7,3.1,.3],[1.4,3.4,0],[.7,3.1,-.3]],.02,0x3a2418);/* alles ans Pferd hängen, damit Mensch und Pferd aus der Ferne gemeinsam ausblenden */g.children.slice().forEach(c=>{if(c!==p)p.add(c)});g.userData.pferd=p;return g}
/* Longhorn-Rind mit sehr langen, geschwungenen Hörnern; o.kalb ohne lange Hörner */
const weRind=automerge(function(par,o){o=o||{};const F=[0xa85a2c,0xe0c8a0,0x6a3a22,0xc8864a][(o.k||0)%4],W=0xf2e8d6;return svVier(par,Object.assign({f:F,b:o.k%2?W:null,h:1.2,bl:1.35,bh:.7,bw:.56,lr:.13,huf:0x2a2420,nl:.45,nr:.36,na:1,hr:.4,hl:1.5,ht:.55,sc:0xd8b89a,ohr:[1.1,'haengt'],sl:1.2,sq:0x3a2a1e,grasen:.9,tempo:4,
  x:(g,k,kh)=>{[[.2,.5,.4,1],[-.5,.6,.36,-1],[-.3,.3,.3,1],[.4,.7,.3,-1]].forEach(p=>sph(1,W,p[0]*1.3,1.2+.7*p[1],p[3]*.4,k,p[2]*1.3,p[2],.2));
    if(!o.kalb)[-1,1].forEach(z=>{const P=[[0,.3,.2],[.02,.38,.75],[.05,.36,1.35],[.12,.62,1.85],[.14,1,2.05]];for(let i=0;i<4;i++)deStab(kh,[P[i][0],P[i][1],P[i][2]*z],[P[i+1][0],P[i+1][1],P[i+1][2]*z],.1-i*.018,i>2?0x4a3a2c:0xe8dcc0)});else [-1,1].forEach(z=>cone(.07,.22,0xe8dcc0,0,.42,z*.24,kh))}},o))});
/* Bison: mächtiger Buckel, zottige dunkle Mähne, Bart, kurze Hörner */
const weBison=automerge(function(par,o){o=o||{};const F=o.kalb?0xb8743e:0x6a4428,D=o.kalb?0x9a5c30:0x38241a;return svVier(par,Object.assign({f:F,h:1.1,bl:1.6,bh:.85,bw:.68,lr:.15,bf:D,huf:0x1a1410,schulter:1.25,schulterF:D,nl:.2,nr:.5,na:1.2,hr:.58,hl:1.25,ht:.85,hf:D,sc:0x2a1c16,ohr:[.7,'haengt'],ef:D,sl:.9,sq:D,grasen:.5,tempo:4,
  x:(g,k,kh)=>{sph(.6,D,.95,1.35,0,k,1,1.25,1.05);sph(.42,D,-.05,.4,0,kh,1,.8,1.05);cone(.26,.75,D,.25,-.72,0,kh).rotation.x=Math.PI;[-1,1].forEach(z=>{deStab(kh,[-.05,.35,z*.42],[-.02,.45,z*.72],.1,0x2a2420);deStab(kh,[-.02,.45,z*.72],[0,.8,z*.74],.07,0x4a4038)});[.62,-.62].forEach(z=>sph(.24,D,.9,.95,z*.62,k,.9,1.5,.8))}},o))});
/* Gabelbock (Pronghorn): hellbraun, weißer Bauch, kurze gegabelte Hörner */
const weGabelbock=automerge(function(par,o){o=o||{};const F=0xc88a4c;return svVier(par,Object.assign({f:F,b:0xf6efe0,hinten:0xf6efe0,h:1.2,bl:.8,bh:.4,bw:.3,lr:.07,nl:.7,nr:.17,na:.45,hr:.23,hl:1.5,ht:.3,sc:0x3a2a20,ohr:[1,'spitz'],sl:.15,grasen:1.3,tempo:8,x:(g,k,kh,nk)=>{[.2,.45].forEach(y=>cyl(.18,.1,0xf6efe0,.02,y,0,nk));[-1,1].forEach(z=>{deStab(kh,[0,.2,z*.1],[.02,.62,z*.2],.045,0x2a2018);deStab(kh,[.01,.42,z*.15],[.2,.52,z*.17],.03,0x2a2018)})}},o))});
/* Präriehund: o.wache steht aufrecht */
const wePraeriehund=automerge(function(par,o){o=o||{};const g=grp(0,0,0,par),F=0xcf9f62,H=0xecd2a0,k=grp(0,0,0,g);let kh;if(o.wache){sph(.26,F,0,.4,0,k,.95,1.5,.95).castShadow=true;sph(.2,H,.09,.38,0,k,.6,1.3,.8);[-1,1].forEach(z=>{sph(.09,F,.06,.06,z*.12,k,1.4,.6,.9);const a=cyl(.045,.22,F,.2,.5,z*.11,k);a.rotation.z=1.1});kh=grp(.03,.82,0,k)}else{sph(.24,F,0,.25,0,k,1.5,.85,.95).castShadow=true;[[.2,1],[.2,-1],[-.2,1],[-.2,-1]].forEach(p=>cyl(.045,.16,F,p[0],.08,p[1]*.12,k));kh=grp(.36,.34,0,k)}
  sph(.17,F,0,0,0,kh,1.1,1,.98);sph(.09,H,.13,-.04,0,kh,1.1,.9,1.1);sph(.035,0x1a1410,.23,0,0,kh);[-1,1].forEach(z=>{sph(.032,0x0a0808,.11,.06,z*.11,kh);sph(.045,F,-.05,.14,z*.12,kh)});const s=grp(-.25,.14,0,k);sph(.07,0x4a3020,-.14,0,0,s,2,.7,.8);const ph=rnd()*6;g.userData.anim=t=>{kh.rotation.y=Math.sin(t*.9+ph)*.8;s.rotation.y=Math.sin(t*5+ph)*.35;if(o.wache)k.position.y=Math.max(0,Math.sin(t*1.3+ph)-.9)*2};return g});
/* Adler kreist mit breiten Schwingen, weißem Kopf und Schwanz */
function weAdlerFlug(cx,cz,r,y,ph,v){const g=grp(0,y,0),F=0x3e2a1c;sph(.45,F,0,0,0,g,1.6,.55,.6);sph(.24,0xf8f4ea,.75,.06,0,g);cone(.09,.26,0xf0b020,1.02,.02,0,g).rotation.z=-1.6;[-1,1].forEach(z=>{const w=grp(0,0,z*.25,g);box(.95,.06,1.5,F,0,0,z*.75,w);box(.75,.05,1.2,dk(F,1.3),-.05,.08,z*2,w);w.rotation.x=-z*.08;for(let i=0;i<4;i++)box(.1,.03,.5,F,-.35+i*.22,.12,z*2.75,w)});box(.7,.05,.7,0xf8f4ea,-.95,0,0,g);
  bewegt(g,t=>{const a=t*v+ph;g.position.set(cx+Math.cos(a)*r,y+Math.sin(t*.5+ph)*1.5,cz+Math.sin(a)*r);g.rotation.set(Math.sign(v)*.25,-a-Math.sign(v)*Math.PI/2,0)});g.scale.setScalar(1.3);return g}
/* Maskottchen: Maultier Molly mit Strohhut, Halstuch und Satteltaschen; schaut nach +x, etwa 2,9 hoch */
const mollyM=automerge(function(par,o){o=o||{};const F=0x9a7a60;return svVier(par,Object.assign({f:F,b:0xe8dcc8,h:1.15,bl:.95,bh:.5,bw:.42,lr:.11,socke:0xe8dcc8,huf:0x2a2018,nl:.8,nr:.25,na:.45,hr:.38,hl:1.55,ht:.35,sc:0xf0e4d0,ohr:[2,'spitz'],ohrInnen:0xe8b8a8,sl:.8,sq:0x3a2a20,grasen:0,
  x:(g,k,kh,nk)=>{for(let i=0;i<4;i++)sph(.12,0x3a2a20,-.22,.12+i*.22,0,nk,.7,1.2,.5);const h=grp(.1,.36,0,kh);sph(1,0xe8c870,0,0,0,h,.62,.06,.62);sph(.32,0xe8c870,0,.1,0,h,1,.85,1);cyl(.33,.09,0xc0392b,0,.07,0,h);sph(.1,0xf2c030,.26,.1,.2,h);[-1,1].forEach(z=>{box(.6,.5,.2,WEF.leder,-.1,1.55,z*.5,k);box(.62,.2,.22,dk(WEF.leder,.8),-.1,1.72,z*.5,k);box(.08,.12,.04,WEF.messing,-.1,1.6,z*.62,k)});box(.5,.06,.95,0xc0392b,-.1,1.9,0,k);const t=cyl(.3,.18,0xc0392b,.02,.12,0,nk);const p=cone(.26,.36,0xc0392b,.24,-.02,0,nk);p.rotation.z=2.6}},o))});

/* ---------- Fahrzeuge (schauen nach +x) ---------- */
/* Wagenrad aus Holz mit Speichen, Achse z */
function weRad(par,x,y,z,r,col){const g=grp(x,y,z,par);const t=new THREE.Mesh(bwGeo('weRad',()=>new THREE.TorusGeometry(1,.09,5,16)),mat(col||WEF.holzD));t.scale.setScalar(r);t.castShadow=true;g.add(t);const c=cyl(r*.17,.3,WEF.holzD,0,0,0,g);c.rotation.x=Math.PI/2;for(let i=0;i<5;i++){const s=box(r*1.9,r*.09,.08,col||WEF.holz,0,0,0,g);s.rotation.z=i*.628}return g}
function weDreht(L,r,v){L.forEach(q=>bewegt(q,t=>{q.rotation.z=-t*v/r}))}
/* Planwagen: Kasten, runde weiße Plane über Bögen, vier Räder; o.faehrt dreht die Räder */
function wePlanwagen(par,o){o=o||{};const g=grp(0,0,0,par),H=[0x5a7a98,0x8a5a32,0x9a4a3a][(o.k||0)%3];box(5,.9,2.1,H,0,1.75,0,g,true);box(5.2,.14,2.3,WEF.holzD,0,2.24,0,g);box(5.1,.14,2.2,WEF.holzD,0,1.28,0,g);for(let i=0;i<5;i++)[-1,1].forEach(z=>box(.12,.9,.06,WEF.holzD,-2.2+i*1.1,1.75,z*1.08,g));
  const P=bwGeo('wePlane',()=>new THREE.CylinderGeometry(1,1,1,16,1,true,0,Math.PI));const M=window.__wePl=window.__wePl||new THREE.MeshLambertMaterial({color:WEF.plane,side:THREE.DoubleSide});const pl=new THREE.Mesh(P,M);const q=grp(0,2.3,0,g);q.rotation.z=Math.PI/2;pl.rotation.y=0;pl.scale.set(1.85,4.9,1.15);pl.castShadow=true;q.add(pl);
  [-2.45,-1.2,0,1.2,2.45].forEach(x=>{const t=new THREE.Mesh(bwGeo('weBogen',()=>new THREE.TorusGeometry(1,.035,4,14,Math.PI)),mat(0xd8cbb0));t.rotation.y=Math.PI/2;t.scale.set(1.17,1.87,1.4);t.position.set(x,2.3,0);g.add(t)});
  const R=[[1.7,.85,1.25,.85],[1.7,.85,-1.25,.85],[-1.6,1.05,1.25,1.05],[-1.6,1.05,-1.25,1.05]].map(p=>weRad(g,p[0],p[1],p[2],p[3]));[1.7,-1.6].forEach((x,i)=>{const a=cyl(.09,2.5,WEF.holzD,x,i?1.05:.85,0,g);a.rotation.x=Math.PI/2});box(.7,.12,1.9,WEF.holz,2.85,2.1,0,g);if(o.deichsel!==0){const d=box(2.8,.12,.12,WEF.holzD,4,.95,0,g)}
  const f=cyl(.36,.8,WEF.holz,-.2,1.5,1.4,g);cyl(.37,.07,WEF.eisen,-.2,1.3,1.4,g);cyl(.37,.07,WEF.eisen,-.2,1.7,1.4,g);if(o.faehrt)weDreht(R,1,2.2);return g}
/* Postkutsche in Rot und Gelb mit Dachgepäck, Kutscherin auf dem Bock, Gästen am Fenster, 2 oder 4 Pferden */
function weKutsche(par,o){o=o||{};const g=grp(0,0,0,par),R=o.col||0xb0342a,k=grp(0,0,0,g);box(3,1.2,1.9,R,0,2.3,0,k,true);box(3.5,.95,1.95,R,0,3.1,0,k,true);sph(1,R,0,1.75,0,k,1.5,.35,.92);box(3.9,.16,2.15,0x2a2420,0,3.66,0,k,true);[1.74,2.62,3.55].forEach(y=>[-1,1].forEach(z=>box(3.4,.07,.05,WEF.messing,0,y,z*.99,k)));
  [-1,1].forEach(z=>{box(.95,1.75,.06,dk(R,.82),0,2.55,z*.985,k);[-1.08,0,1.08].forEach(x=>{box(.72,.66,.06,0x2e2a2a,x,3.1,z*1,k);box(.2,.66,.08,0xe8d8b0,x-.28,3.1,z*1,k)});sph(.07,WEF.messing,.36,2.5,z*1.04,k);box(.6,.06,.4,0x2a2420,0,1.35,z*1.15,k)});
  if(o.leute!==0)[-1.08,1.08].forEach((x,i)=>[-1,1].forEach((z,j)=>{sph(.26,WE_HAUT[(i*2+j)%8],x+.06,3.06,z*.9,k);sph(.28,[0x6b4626,0x2a1d14,0xd8b060,0x8a8a88][i*2+j],x+.04,3.18,z*.86,k,1,.7,1)}));
  [[-.9,.5,0x7a4a26],[.2,.4,0x4a6a5a],[.9,.45,0x9a6a3a],[-.3,-.5,0x3a4a6a],[.6,-.45,0x8a3a2a]].forEach((p,i)=>{box(.9,.5+(i%2)*.2,.7,p[2],p[0],4+(i%2)*.1,p[1],k,true);box(.1,.52+(i%2)*.2,.72,0x2a1a10,p[0],4+(i%2)*.1,p[1],k)});[-1,1].forEach(z=>box(3.6,.05,.05,WEF.messing,0,4.1,z*.98,k));
  box(1,.8,1.7,0x2a2420,1.9,2.2,0,k,true);box(.8,.14,1.8,WEF.leder,2.1,2.75,0,k);box(.8,.1,1.8,0x2a2420,2.75,1.9,0,k).rotation.z=.5;box(1,1.1,1.7,0x4a2c1a,-1.9,2.1,0,k,true);if(o.kutscher!==0){const a=weMensch(2,-.42,Math.PI/2,o.i||5,{sitzt:1,y:2.85,frau:true,hose:1,haube:0,hut:1},k);a.al.rotation.x=a.ar.rotation.x=-1.1;const b=weMensch(2,.45,Math.PI/2,(o.i||5)+5,{sitzt:1,y:2.85},k);if(o.faehrt)armSchwung(b,'ar',2.4,.4,3,0)}
  [-1,1].forEach(z=>{const l=foLeucht(k,gSph,0xffe08a,1.5,3.4,z*1.15,.16,.2,.16);box(.26,.08,.26,WEF.messing,1.5,3.62,z*1.15,k);box(.26,.08,.26,WEF.messing,1.5,3.2,z*1.15,k)});
  const W=[[1.95,.85,1.25,.85],[1.95,.85,-1.25,.85],[-1.7,1.15,1.25,1.15],[-1.7,1.15,-1.25,1.15]].map(p=>weRad(g,p[0],p[1],p[2],p[3],0xe0b040));if(o.faehrt){weDreht(W,1,3);bewegt(k,t=>{k.rotation.x=Math.sin(t*2.6)*.02;k.position.y=Math.sin(t*5.2)*.04})}
  const n=o.pferde==null?2:o.pferde;if(n)box(n>2?7.2:3.8,.12,.12,WEF.holzD,n>2?6.2:4.5,1.35,0,g);for(let i=0;i<n;i++){const p=wePferd(g,{k:(o.pk||0)+(i>>1)*4,halfter:1,lauf:o.faehrt,vier:{grasen:0}});p.position.set(5+(i>>1)*3.7,0,i%2?.85:-.85);leben(p);deStab(g,[2.6,2.9,i%2?.3:-.3],[6.2+(i>>1)*3.7,3.3,i%2?.85:-.85],.02,0x3a2418)}return g}
/* Dampflok mit großem Trichter-Schornstein, Kuhfänger, Glocke und Führerhaus; etwa 8,4 lang; Dampf in Stößen */
function weLok(par){const g=grp(0,0,0,par),S=0x26282e,R=0xb0302a,M=WEF.messing;box(8,.35,1.9,0x3a2420,0,1.35,0,g,true);const k=cyl(.98,4.6,S,1.2,2.75,0,g,true);k.rotation.z=Math.PI/2;[-.8,.5,1.8,3].forEach(x=>{const c=cyl(1.01,.12,M,x,2.75,0,g);c.rotation.z=Math.PI/2});const v=cyl(.92,.14,0x3a3c44,3.55,2.75,0,g);v.rotation.z=Math.PI/2;sph(.14,M,3.66,2.75,0,g);
  cyl(.3,1.1,S,2.8,4.2,0,g,true);const t=mesh(bwGeo('weTrichter',()=>new THREE.CylinderGeometry(1,.45,1,12)),S,2.8,5.15,0,.82,.95,.82,g,true);cyl(.84,.12,M,2.8,5.66,0,g);sph(.5,M,.6,3.8,0,g,1,1.1,1);sph(.42,S,-.5,3.75,0,g,1,1.1,1);
  {const b=grp(1.7,3.75,0,g);[-1,1].forEach(z=>cyl(.05,.7,M,0,.35,z*.3,b));const q=grp(0,.62,0,b);cone(.28,.4,M,0,-.16,0,q);sph(.08,S,0,-.4,0,q);bewegt(q,t2=>{q.rotation.x=Math.sin(t2*4)*.4})}
  {const l=grp(3.35,4.05,0,g);box(.6,.7,.7,R,0,0,0,l,true);const q=foLeucht(l,gCyl,0xfff0b0,.33,0,0,.26,.06,.26);q.rotation.z=Math.PI/2;cyl(.1,.2,S,0,.45,0,l)}
  box(2.3,1.7,2.3,R,-2.5,2.4,0,g,true);[[-1.45,1],[-1.45,-1],[-3.55,1],[-3.55,-1]].forEach(p=>box(.16,1.5,.16,R,p[0],4,p[1]*1.06,g));box(.14,1.5,1.1,R,-1.45,4,0,g);box(2.9,.18,2.8,0x2a2420,-2.5,4.82,0,g,true);box(2.9,.16,1.5,0x2a2420,-2.5,4.98,0,g);[-1,1].forEach(z=>box(2,.08,.04,M,-2.5,3.05,z*1.17,g));
  {const m=weMensch(-2.7,.55,Math.PI/2,4,{frau:false,hut:0,weste:1,tuch:1},g);m.g.position.y=1.5;m.g.scale.setScalar(1.05);sph(.6,0x3a5a8a,0,.32,0,m.kopf,1,.6,1);armSchwung(m,'ar',1.3,.3,2,0)}
  /* Räder mit Kuppelstange */
  const L=[[-.4,1],[-.4,-1],[-2.5,1],[-2.5,-1]].map(p=>weRad(g,p[0],1.05,p[1]*.95,1,R)),K=[[1.6,1],[1.6,-1],[2.9,1],[2.9,-1]].map(p=>weRad(g,p[0],.62,p[1]*.95,.55,R));const st=[-1,1].map(z=>box(2.5,.14,.1,M,-1.45,1.05,z*1.16,g));
  [-1,1].forEach(z=>{box(1.1,.6,.5,S,2.3,1.35,z*1.15,g,true);box(2.2,.1,.1,M,.9,1.2,z*1.18,g)});
  /* Kuhfänger */
  for(let i=-3;i<=3;i++)deStab(g,[4,1.3,i*.14],[5.2-Math.abs(i)*.22,.3,i*.36],.06,R);box(.16,.2,2.2,R,4,1.35,0,g);
  bewegt(st[0],()=>{});g.userData.rad=w=>{L.forEach(q=>q.rotation.z=-w);K.forEach(q=>q.rotation.z=-w*1.8);st.forEach(q=>{q.position.x=-1.45+Math.cos(w)*.42;q.position.y=1.05-Math.sin(w)*.42})};L.concat(K,st).forEach(q=>{q.userData.keep=1});
  const D=grp(2.8,5.7,0,g),P=[0,1,2,3,4].map(i=>sph(.5,0xf4f2ee,0,0,0,D));bewegt(D,t2=>{P.forEach((p,i)=>{const u=((t2*.55+i/5)%1);p.position.set(-u*5,u*2.8,Math.sin(i*2+t2)*.3*u);p.scale.setScalar(.35+u*.95);p.visible=u<.96})});return g}
/* Wagen: art 'tender', 'person', 'gueter', 'vieh'; 7,4 lang */
function weWagen(par,art,i){const g=grp(0,0,0,par),H=[0xc8962e,0x3f7a5a,0x8a4a2a,0x9a6a3a][i%4];box(7,.35,2.3,0x3a2420,0,1.2,0,g,true);const W=[[-2.4,1],[-2.4,-1],[2.4,1],[2.4,-1]].map(p=>weRad(g,p[0],.62,p[1]*.9,.6,0x4a4a50));W.forEach(q=>q.userData.keep=1);g.userData.rad=w=>W.forEach(q=>q.rotation.z=-w*1.6);[-3.9,3.9].forEach(x=>box(.6,.16,.2,0x2a2a2e,x,1.15,0,g));
  if(art==='tender'){box(6,1.5,2.3,0x2e3038,-.3,2.1,0,g,true);box(6.1,.12,2.4,WEF.messing,-.3,2.85,0,g);for(let k=0;k<16;k++){const c=cyl(.2,1.1,k%2?WEF.holzH:WEF.holz,-2.6+(k%8)*.66,3+Math.floor(k/8)*.36,(k%3-1)*.5,g);c.rotation.x=Math.PI/2}}
  else if(art==='person'){box(7,1.15,2.4,H,0,1.95,0,g,true);box(7,.3,2.4,H,0,3.75,0,g);for(let k=0;k<7;k++)[-1,1].forEach(z=>box(.22,1.2,.1,H,-3.39+k*1.13,3.1,z*1.15,g));[-3.42,3.42].forEach(x=>box(.12,1.2,2.4,H,x,3.1,0,g));box(7.5,.2,2.7,0x4a3026,0,3.98,0,g,true);box(7.1,.3,1.5,0x5a3a2c,0,4.2,0,g);[-1,1].forEach(z=>box(6.8,.08,.04,0xf4ead2,0,2.45,z*1.22,g));for(let k=0;k<5;k++){const m=weMensch(-2.4+k*1.2,(k%2?.5:-.5),k%2?0:Math.PI,k*3+i,{kind:k%3===1,hut:0,haube:0},g);m.g.position.y=k%3===1?1.3:1.05;if(k%3!==1)m.g.scale.multiplyScalar(.82);if(k===2)armSchwung(m,'ar',2.4,.4,4,k)}}
  else if(art==='vieh'){for(let k=0;k<5;k++)[-1,1].forEach(z=>box(6.9,.16,.1,H,0,1.6+k*.5,z*1.12,g));for(let k=0;k<6;k++)[-1,1].forEach(z=>box(.14,2.5,.12,0x5a3a22,-3.4+k*1.36,2.5,z*1.18,g));[-3.45,3.45].forEach(x=>{for(let k=0;k<5;k++)box(.1,.16,2.3,H,x,1.6+k*.5,0,g)});box(7.3,.2,2.6,0x5a4436,0,3.85,0,g,true);[-1.7,1.3].forEach((x,j)=>{const r=weRind(g,{k:j+i,kalb:1});r.scale.setScalar(.62);r.position.set(x,1.4,0);leben(r)})}
  else{box(7,2.5,2.4,H,0,2.6,0,g,true);for(let k=0;k<7;k++)[-1,1].forEach(z=>box(.08,2.5,.05,dk(H,.75),-3.3+k*1.1,2.6,z*1.21,g));[-1,1].forEach(z=>{box(1.8,2.2,.1,dk(H,.85),0,2.55,z*1.24,g);const d=box(2.6,.1,.06,0xf4ead2,0,2.55,z*1.31,g);d.rotation.z=.85});box(7.4,.2,2.7,0x4a3026,0,3.95,0,g,true);box(7.2,.2,1.4,0x4a3026,0,4.1,0,g)}
  return g}

/* ---------- Gebäude: Haus mit Schaufassade ---------- */
/* Vorderseite +z; w breit, d tief, h Höhe des Erdgeschosses; o: wand, front (Farbe der Fassade), rand, dach, tuer, og (Obergeschoss), balkon, form 'gerade'|'stufe'|'bogen'|'giebel',
   veranda (Tiefe, 0 ohne), vdach (Farbe Vordach), fenster (Anzahl unten), offen (Breite einer Öffnung statt Tür), zeichen(g) zeichnet mittig auf die Fassade; Rückgabe: Gruppe g, darin fr = Fassade */
function weBretter(g,w,h,y0,z,col,n,tief){for(let i=0;i<n;i++)box(w,h/n-.03,tief||.1,i%2?dk(col,.93):col,0,y0+h/n*(i+.5),z,g)}
function weFenster(par,x,y,z,w,h,rahmenF,vorhang){box(w+.3,h+.3,.12,rahmenF,x,y,z,par);box(w,h,.16,0x3e5468,x,y,z+.02,par);box(.08,h,.2,rahmenF,x,y,z+.02,par);box(w,.08,.2,rahmenF,x,y,z+.02,par);box(w+.5,.12,.3,rahmenF,x,y-h/2-.15,z+.08,par);if(vorhang)[-1,1].forEach(s=>box(w*.2,h,.18,vorhang,x+s*w*.4,y,z+.02,par))}
function weTuer(par,x,y,z,col,rahmenF){box(2,3.2,.14,rahmenF,x,y+1.6,z,par);box(1.6,2.9,.2,col,x,y+1.45,z+.03,par);[[.95],[2.2]].forEach((q,i)=>box(1.1,i?1:.9,.24,i?0x3e5468:dk(col,.85),x,y+q[0],z+.04,par));sph(.09,WEF.messing,x+.6,y+1.4,z+.2,par)}
function weHaus(par,x,z,ry,o){const g=grp(x,0,z,par);g.rotation.y=ry||0;const w=o.w,d=o.d,h=o.h||4.2,H=o.og?h+3.6:h,wa=o.wand||WEF.holz,fa=o.front||wa,ra=o.rand||WEF.creme,da=o.dach||0x6a5a50,F=d/2;
  if(!o.offen)box(w+.1,.5,d+.1,0x8a7e70,0,.2,0,g);
  if(!o.offen)box(w,H,d,wa,0,H/2+.1,0,g,true);else{box(.25,H,d,wa,-w/2+.12,H/2+.1,0,g,true);box(.25,H,d,wa,w/2-.12,H/2+.1,0,g,true);box(w,H,.25,wa,0,H/2+.1,-F+.12,g,true)}
  /* Bretter und Fenster an den Seiten und hinten */
  [-1,1].forEach(s=>{const q=grp(s*w/2,0,0,g);q.rotation.y=s*Math.PI/2;for(let i=1;i<Math.round(H/.7);i++)box(d,.05,.06,dk(wa,.82),0,i*.7+.1,0,q);[-d*.24,d*.24].forEach(a=>{weFenster(q,a,2.3,.02,1,1.4,ra,0xe8dcc0);if(o.og)weFenster(q,a,h+1.9,.02,1,1.4,ra,0xe8dcc0)});[-F+.1,F-.1].forEach(a=>box(.22,H,.1,ra,a,H/2+.1,.03,q))});
  {const q=deHinten(g,0,-F);for(let i=1;i<Math.round(H/.7);i++)box(w,.05,.06,dk(wa,.82),0,i*.7+.1,0,q);weTuer(q,-w*.2,.4,.02,dk(wa,.7),ra);weFenster(q,w*.22,2.4,.02,1.1,1.3,ra);if(o.og)[-1,1].forEach(s=>weFenster(q,s*w*.24,h+1.9,.02,1,1.4,ra))}
  /* Dach fällt nach hinten ab, Fassade überragt es */
  const A=o.kopfH||2.2,fr=grp(0,0,0,g),top=H+A;const dp=o.offen?fr:g,D=box(w+.5,.24,d+.7,da,0,H+.2+.06*d,-.2,dp,true);D.rotation.x=-.12;mesh(bwGeo('weKeil',()=>{const q=new THREE.Shape();q.moveTo(-.5,0);q.lineTo(.5,0);q.lineTo(.5,1);const e=new THREE.ExtrudeGeometry(q,{depth:1,bevelEnabled:false});e.translate(0,0,-.5);e.rotateY(-Math.PI/2);return e}),wa,0,H+.09,0,w-.02,.12*d,d-.02,dp,true);
  if(!o.offen)weBretter(fr,w+.3,h,.1,F+.06,fa,7,.16);else{const s=(w-o.offen)/2;[-1,1].forEach(q=>{for(let i=0;i<7;i++)box(s,h/7-.03,.2,i%2?dk(fa,.93):fa,q*(o.offen/2+s/2),.1+h/7*(i+.5),F,fr)});box(o.offen,.7,.2,fa,0,h-.25,F,fr)}
  weBretter(fr,w+.3,H-h+A,h+.1,F+.06,fa,Math.round((H-h+A)/.6),.16);box(w+.2,H-h+A-.1,.08,dk(fa,.72),0,h+.1+(H-h+A)/2,F,fr);{const hz=dk(fa,.55);[.5,A-.35].forEach(y=>box(w,.16,.1,hz,0,H+.5+y,F-.08,fr));const n=Math.max(2,Math.round(w/3));for(let i=0;i<=n;i++)box(.16,A-.3,.12,hz,-w/2+.2+i*(w-.4)/n,H+.6+A/2,F-.09,fr);[-1,1].forEach(q=>deStab(fr,[q*w*.3,H+A-.1,F-.1],[q*w*.3,H+.75,F-1.5],.08,hz))}
  const f=o.form||'gerade';if(f==='stufe'){box(w*.5,1.3,.18,fa,0,top+.6,F+.06,fr,true);box(w*.54,.22,.5,ra,0,top+1.35,F+.1,fr)}else if(f==='bogen'){const c=cyl(w*.28,.18,fa,0,top,F+.06,fr,true);c.rotation.x=Math.PI/2;c.scale.z*=.7;const c2=cyl(w*.31,.14,ra,0,top,F+.02,fr);c2.rotation.x=Math.PI/2;c2.scale.z*=.72}else if(f==='giebel'){const G=bwGeo('weDreieck',()=>{const q=new THREE.Shape();q.moveTo(-.5,0);q.lineTo(.5,0);q.lineTo(0,1);const e=new THREE.ExtrudeGeometry(q,{depth:1,bevelEnabled:false});e.translate(0,0,-.5);return e});mesh(G,ra,0,top,F+.06,w*.86,2.2,.2,fr,true);mesh(G,fa,0,top+.15,F+.1,w*.66,1.65,.2,fr)}
  box(w+.8,.26,.6,ra,0,top+.1,F+.12,fr,true);box(w+.5,.16,.4,ra,0,h+.35,F+.12,fr);for(let i=0;i<Math.round(w/.9);i++)box(.16,.3,.36,ra,-w/2+.4+i*.9,top-.16,F+.2,fr);[-1,1].forEach(s=>box(.34,top,.28,ra,s*(w/2+.02),top/2+.1,F+.1,fr));
  /* Tür und Fenster vorn */
  const nF=o.fenster==null?2:o.fenster;if(!o.offen)weTuer(fr,o.tx||0,.16,F+.16,o.tuer||0x3f6a5a,ra);for(let i=0;i<nF;i++){const s=i%2?1:-1,q=nF>2?(i>>1)*.2+.22:.3;weFenster(fr,(o.tx||0)*-.0+s*w*(o.offen?.38:q),2.35,F+.16,o.offen?1.2:Math.min(2.1,w*.2),1.7,ra,o.vorhang)}
  if(o.og){const n=o.nog||3;for(let i=0;i<n;i++)weFenster(fr,(i-(n-1)/2)*w/n,h+2.1,F+.16,1.1,1.7,ra,o.vorhang||0xe8dcc0)}
  if(o.zeichen){const z=grp(0,H+A*.5+(o.zy||0),F+.2,fr);o.zeichen(z)}
  /* Gehweg aus Brettern, Vordach auf Pfosten, Geländer oben beim Balkon */
  const v=o.veranda==null?2.6:o.veranda;if(v){box(w+.4,.14,v,0x8a6844,0,.07,F+v/2,g);for(let i=0;i<Math.round(w/.8);i++)box(.72,.05,v,i%2?WEF.holzH:0xb88a56,-w/2+.4+i*.8,.14,F+v/2,g);const n=Math.max(2,Math.round(w/3.4));
    for(let i=0;i<=n;i++){const px=-w/2+.1+i*(w-.2)/n;if(Math.abs(px)<1.5)continue;box(.22,h-.5,.22,ra,px,h/2+.15,F+v-.2,fr,true);[-1,1].forEach(s=>{const b=box(.9,.12,.12,ra,px+s*.35,h-.45,F+v-.2,fr);b.rotation.z=s*.8});if(o.balkon)box(.2,1.3,.2,ra,px,h+.95,F+v-.2,fr)}
    const vd=box(w+.6,.18,v+.3,o.vdach||da,0,h+.12,F+v/2,fr,true);if(!o.balkon)vd.rotation.x=.1;else{for(let i=0;i<Math.round(w/.55);i++)box(.08,.9,.08,ra,-w/2+.3+i*.55,h+.7,F+v-.2,fr);box(w+.3,.12,.16,ra,0,h+1.2,F+v-.2,fr);[-1,1].forEach(s=>box(.14,.12,v,ra,s*(w/2+.05),h+1.2,F+v/2,fr))}}
  g.userData.fr=fr;return g}
/* Haus in einem Ort mit Hindernissen: Haus zu, Gehweg begehbar, Pfosten fest */
function weHausR(R,x,z,ry,o){const g=weHaus(R.g,x,z,ry,o),c=Math.cos(ry||0),s=Math.sin(ry||0),P=(a,b)=>[x+a*c+b*s,z-a*s+b*c],v=o.veranda==null?2.6:o.veranda;if(!o.offen)R.kasten(x,z,o.w+.3,o.d+.2,ry||0);else{const L=(a,b,e,f)=>{const p=P(a,b),q=P(e,f);R.linie(p[0],p[1],q[0],q[1],.25)},W=o.w/2,D=o.d/2;L(-W,-D,W,-D);L(-W,-D,-W,D);L(W,-D,W,D);L(-W,D,-o.offen/2,D);L(W,D,o.offen/2,D)}
  const n=Math.max(2,Math.round(o.w/3.4));if(v)for(let i=0;i<=n;i++){const px=-o.w/2+.1+i*(o.w-.2)/n;if(Math.abs(px)<1.5)continue;const p=P(px,o.d/2+v-.2);R.k(p[0],p[1],.2)}return g}
/* Haus zum Hineingehen: Fassade, Vordach und Dach blenden aus, solange die Spielfigur drinnen ist (einzige Regel für diese Gruppe) */
function weInnen(R,g,x,z,ry,w,d){const fr=g.userData.fr,c=R.P(x,z),a=(ry||0)+R.ry,cs=Math.cos(a),sn=Math.sin(a);bewegt(fr,()=>{const dx=spieler.position.x-c[0],dz=spieler.position.z-c[1],lx=dx*cs-dz*sn,lz=dx*sn+dz*cs,v=!(Math.abs(lx)<w/2+.3&&lz>-d/2+.2&&lz<d/2+.4);if(fr.visible!==v)fr.visible=v})}
/* Anbindebalken mit Wassertrog; Fass; Kiste; Postsack: Kleinteile vor den Häusern */
function weBalken(R,x,z,ry,l){const g=grp(x,0,z,R.g);g.rotation.y=ry||0;l=l||3;[-1,1].forEach(s=>cyl(.12,1.5,WEF.holzD,s*l/2,.75,0,g,true));const b=cyl(.1,l+.5,WEF.holz,0,1.4,0,g,true);b.rotation.z=Math.PI/2;R.kasten(x,z,l+.4,.4,ry||0);return g}
function weTrog(R,x,z,ry){const g=grp(x,0,z,R.g);g.rotation.y=ry||0;box(2.8,.8,1,WEF.holz,0,.45,0,g,true);box(2.5,.06,.74,0x78b0c8,0,.82,0,g);[-1,1].forEach(s=>box(.14,.9,1.1,WEF.holzD,s*1.1,.45,0,g));R.kasten(x,z,2.9,1.1,ry||0);return g}
function weFass(par,x,z,s,inhalt){s=s||1;const g=grp(x,0,z,par);cyl(.5*s,1.3*s,WEF.holz,0,.65*s,0,g,true);cyl(.56*s,.6*s,WEF.holz,0,.65*s,0,g);[.2,.5,.85,1.1].forEach(y=>cyl((y>.4&&y<.9?.58:.53)*s,.07*s,WEF.eisen,0,y*s,0,g));cyl(.44*s,.05,inhalt||WEF.holzD,0,1.3*s,0,g);return g}
function weKiste(par,x,y,z,s,ry,col){const g=grp(x,y,z,par);g.rotation.y=ry||0;box(s,s*.8,s*.8,col||WEF.holzH,0,s*.4,0,g,true);[.08,.72].forEach(q=>box(s*1.04,s*.1,s*.84,WEF.holz,0,s*q,0,g));[-1,1].forEach(q=>box(s*.1,s*.8,s*.84,WEF.holz,q*s*.47,s*.4,0,g));return g}
function weBank(par,x,z,ry,l){l=l||2.8;const g=grp(x,0,z,par);g.rotation.y=ry||0;box(l,.12,.75,WEF.holzH,0,.62,0,g,true);box(l,.6,.1,WEF.holz,0,1.15,-.34,g);[-1,1].forEach(s=>box(.14,.6,.7,WEF.holzD,s*(l/2-.2),.3,0,g));return g}
/* Schaukelstuhl, wippt; darin sitzt auf Wunsch jemand */
function weSchaukel(par,x,z,ry,i,o){const a=grp(x,0,z,par);a.rotation.y=ry||0;const g=grp(0,0,0,a);box(1,.1,.9,WEF.holzH,0,.75,0,g,true);box(1,1.2,.1,WEF.holz,0,1.35,-.42,g).rotation.x=-.12;[-1,1].forEach(s=>{box(.08,.7,.08,WEF.holzD,s*.45,.4,.35,g);box(.08,.7,.08,WEF.holzD,s*.45,.4,-.35,g);box(.1,.08,1.7,WEF.holzD,s*.45,.08,0,g);box(.1,.07,.9,WEF.holz,s*.5,1.12,0,g)});if(i!=null)weMensch(0,0,0,i,Object.assign({sitzt:1,y:.8},o),g);bewegt(g,t=>{g.rotation.x=Math.sin(t*1.6+x)*.09});return a}
function weLaterne(x,z){const g=grp(x,0,z);box(.22,3.6,.22,WEF.holzD,0,1.8,0,g,true);box(1.1,.14,.14,WEF.holzD,.4,3.5,0,g);const b=box(.7,.1,.1,WEF.holzD,.25,3.15,0,g);b.rotation.z=.8;box(.42,.1,.42,WEF.eisen,.8,3.36,0,g);foLeucht(g,gSph,0xffe6a0,.8,3.05,0,.17,.24,.17);box(.42,.1,.42,WEF.eisen,.8,2.76,0,g);[-1,1].forEach(s=>box(.05,.55,.05,WEF.eisen,.8+s*.17,3.05,.17,g));kreis(x,z,.25);return g}
/* Lattenzaun (Koppelzaun) zwischen Punkten, Weltkoordinaten; hell = weiß */
function weZaun(P,hell,offen){for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],l=Math.hypot(b[0]-a[0],b[1]-a[1]),r=Math.atan2(-(b[1]-a[1]),b[0]-a[0]),n=Math.max(1,Math.round(l/2.4)),c=hell?0xf2ece0:0xa07a52;for(let j=0;j<=n;j++)inst('box',a[0]+(b[0]-a[0])*j/n,.75,a[1]+(b[1]-a[1])*j/n,.2,1.5,.2,hell?0xe8e0d0:0x7a5638,r);[.5,.92,1.34].forEach(y=>inst('box',(a[0]+b[0])/2,y,(a[1]+b[1])/2,l,.13,.08,c,r));if(!offen)sperrLinie(a[0],a[1],b[0],b[1],.2)}}

/* ---------- Pflanzen und Felsen (instanziert) ---------- */
/* Saguaro-Kaktus mit Armen, Feigenkaktus, Agave, Salbeibusch, Pappel am Fluss, Kiefer, rote Felsen */
function weGeos(){const C=new THREE.CylinderGeometry(1,1,1,8),S=new THREE.SphereGeometry(1,8,5);SV_GEO.sag=svGeoAus([[C,svMat(0,.45,0,0,0,.075,.9,.075)],[S,svMat(0,.9,0,0,0,.075,.07,.075)],[C,svMat(.12,.42,0,0,1.57,.052,.2,.052)],[S,svMat(.22,.42,0,0,0,.054,.054,.054)],[C,svMat(.22,.57,0,0,0,.052,.3,.052)],[S,svMat(.22,.72,0,0,0,.052,.05,.052)],[C,svMat(-.11,.54,0,0,1.57,.048,.18,.048)],[S,svMat(-.2,.54,0,0,0,.05,.05,.05)],[C,svMat(-.2,.65,0,0,0,.048,.22,.048)],[S,svMat(-.2,.76,0,0,0,.048,.045,.048)]]);
  SV_GEO.halm=new THREE.ConeGeometry(1,1,3,1,true);SV_GEO.mesa=new THREE.CylinderGeometry(.9,1,1,9);SV_GEO.kant=new THREE.DodecahedronGeometry(1,0)}
function weSaguaro(x,z,s,kreise){s=s||1;const h=6.4*s,r=(x*3.1+z*1.7)%6.28;inst('sag',x,0,z,h*1.15,h,h*1.15,[0x4f8a4a,0x5a9450,0x457c44][Math.abs(Math.round(x+z))%3],r);if(s>.7)for(let i=0;i<3;i++){const a=i*2.1;inst('blm',x+Math.cos(a)*.3*s,h*.955,z+Math.sin(a)*.3*s,.17,.14,.17,0xfdf6ea)}if(kreise!==false)kreis(x,z,.75*s)}
function weFeige(x,z,s){s=s||1;const c=[0x5f9a52,0x6ba65a];for(let i=0;i<7;i++){const a=i*2.4+x,q=i?.35+.18*(i%3):0,y=.45+(i%3)*.5;inst('sphT',x+Math.cos(a)*q*s,y*s,z+Math.sin(a)*q*s,.46*s,.56*s,.16*s,c[i%2],a);if(i%2)inst('blm',x+Math.cos(a)*q*s,(y+.58)*s,z+Math.sin(a)*q*s,.12*s,.15*s,.12*s,[0xe0407a,0xf2b030][i%4===1?0:1])}kreis(x,z,.7*s)}
function weAgave(x,z,s){s=s||1;for(let i=0;i<9;i++){const a=i*.7+z;inst('con',x+Math.cos(a)*.3*s,.5*s,z+Math.sin(a)*.3*s,.14*s,(1+(i%3)*.2)*s,.14*s,i%2?0x7aa08a:0x6a9480)}inst('cyl',x,1.5*s,z,.06*s,3*s,.06*s,0x9a8a52);for(let i=0;i<3;i++)inst('sph',x,(2.4+i*.35)*s,z,(.4-i*.1)*s,.14*s,(.4-i*.1)*s,0xf2e0a0)}
function weSalbei(x,z,s){s=s||1;const c=[0x9aa884,0x8a9a78,0xa8b08a][Math.abs(Math.round(x*2+z))%3];inst('sph',x,.45*s,z,.95*s,.6*s,.9*s,c);inst('sph',x+.5*s,.4*s,z+.35*s,.6*s,.45*s,.6*s,dk(c,.92));inst('blm',x-.2*s,.95*s,z,.4*s,.2*s,.4*s,0xb0a8c0);kreis(x,z,.8*s)}
function wePappel(x,z,s,kreise){s=s||1;inst('cyl',x,1.9*s,z,.36*s,3.8*s,.36*s,0x8a7a64);const c=[0x8ab24a,0x7aa642,0xa0b850][Math.abs(Math.round(x*3+z))%3];inst('sphT',x,5.6*s,z,2.5*s,2.3*s,2.5*s,c);inst('sph',x+1.4*s,4.7*s,z+.8*s,1.7*s,1.5*s,1.7*s,dk(c,.92));inst('sph',x-.7*s,7.2*s,z-.4*s,1.6*s,1.5*s,1.6*s,dk(c,1.08));if(kreise!==false)kreis(x,z,.6*s)}
function weKiefer(x,z,s,kreise){s=s||1;inst('cyl',x,1.6*s,z,.3*s,3.2*s,.3*s,0x7a4a2e);const c=[0x2f6a44,0x3a7650,0x2a5e3c][Math.abs(Math.round(x+z*3))%3];[[3.4,2.2,3],[5,1.75,2.8],[6.6,1.2,2.6]].forEach((q,i)=>inst('con',x,q[0]*s,z,q[1]*s,q[2]*s,q[1]*s,dk(c,1+i*.06),i));if(kreise!==false)kreis(x,z,.7*s)}
function weFels(x,z,r,kreise){[[0,0,1,.95],[r*.8,-r*.25,.62,.6],[-r*.65,r*.4,.55,.5],[r*.2,r*.75,.42,.38]].forEach((q,i)=>{const c=[0xb4623c,0xa4573a,0xc67448,0xd08a58][i];inst('kant',x+q[0],r*q[3]*.5,z+q[1],r*q[2],r*q[3]*.9,r*q[2]*.95,c,x+i);if(i<2)inst('kant',x+q[0],r*q[3]*.95,z+q[1],r*q[2]*.82,r*q[3]*.36,r*q[2]*.78,0xd08a58,x+i+.4)});if(kreise!==false)kreis(x,z,r*1.1)}
/* Felsturm aus Schichten (kleiner Tafelberg), h hoch, r dick */
function weTurm(x,z,r,h,kreise){const n=Math.max(4,Math.round(h/1.5)),c=[0xb4623c,0xc67448,0x9c5034,0xd08a58,0xb86a42];for(let i=0;i<n;i++){const u=i/n,w=r*(1-.28*u+(i%2?.07:-.04));inst('mesa',x+Math.sin(i*1.9+x)*r*.06,h*(u+.5/n),z+Math.cos(i*1.4+z)*r*.06,w,h/n*1.06,w*.92,c[i%5],i*.5+x)}inst('mesa',x,h+.1,z,r*.76,.35,r*.7,0xc8a860,x);for(let i=0;i<6;i++){const a=i*1.05+x;inst('kant',x+Math.cos(a)*r*1.05,.35,z+Math.sin(a)*r*1.05,.8,.6,.7,c[i%5],a)}if(kreise!==false)kreis(x,z,r*1.12)}
/* großer Tafelberg am Horizont */
function weMesa(x,z,r,h,k){const g=grp(x,0,z),c=[0xb4623c,0xc4744a,0xa0543a,0xcc8858];mesh(bwGeo('weSchutt',()=>new THREE.CylinderGeometry(.62,1,1,13)),0xb87850,0,h*.22,0,r*1.55,h*.44,r*1.4,g);const G=bwGeo('weMesa',()=>new THREE.CylinderGeometry(.95,1,1,11));for(let i=0;i<5;i++){const q=mesh(G,c[(i+k)%4],Math.sin(i*2+k)*r*.03,h*(.36+i*.13),0,r*(.96-i*.035+(i%2)*.03),h*.135,r*(.84-i*.03+(i%2)*.03),g);q.rotation.y=i*.35+k}cyl(r*.83,h*.02,0xc8a860,0,h*.965,0,g);[[1.12,.6,.16],[-1.1,.5,.13]].forEach((p,i)=>{if((k+i)%3===0)return;for(let j=0;j<3;j++){const q=mesh(G,c[(j+i)%4],p[0]*r*(1+.06*i),h*(.2+j*.2),r*.1,r*p[2]*(1.2-j*.12),h*.21,r*p[2]*(1.2-j*.12),g);q.rotation.y=j}});g.traverse(o=>{o.castShadow=false});return g}
/* Steppenläufer: rollt als Strohkugel eine Runde */
function weSteppe(B,v,ph,s){const g=grp(0,0,0),k=grp(0,.7*s,0,g);for(let i=0;i<8;i++){const t=new THREE.Mesh(bwGeo('weSteppe',()=>new THREE.TorusGeometry(1,.06,3,10)),mat([0xb89a5a,0xa08448,0xc8aa68][i%3]));t.scale.setScalar((.5+(i%3)*.08)*s);t.rotation.set(i*.7,i*1.3,i*.4);k.add(t)}sph(.42*s,0xa88c50,0,0,0,k);g.userData.anim=t=>{k.rotation.z=-t*v/(.7*s);k.position.y=.7*s+Math.abs(Math.sin(t*2.4+ph))*.5};fahren(g,B,v,ph);return g}

/* ==================== Bahnstrecke: geschlossene Runde mit hoher Holzbrücke ==================== */
const GL=(()=>{const m=GLEIS.length,q=spl(Array.from({length:m+5},(_,i)=>GLEIS[(i-2+m)%m]),1.5);let a=0,b=0,da=1e9,db=1e9;const A=GLEIS[0];q.forEach((p,i)=>{const d=Math.hypot(p[0]-A[0],p[1]-A[1]);if(i<q.length*.4&&d<da){da=d;a=i}if(i>q.length*.6&&d<db){db=d;b=i}});return q.slice(a,b)})();
const GLB=bahn(GL);
const GLU=(()=>{let m=1e9,u=0;for(let s=0;s<GLB.L;s+=1){const p=GLB.at(s),d=Math.hypot(p[0]-HOCH[0],p[1]-HOCH[1]);if(d<m){m=d;u=s}}return u})();
const GLHOCH=6.2;
/* Höhe der Schienen an der Stelle u: sanfte Rampe von 50 vor bis 50 nach der Holzbrücke */
function glY(u){const L=GLB.L;let d=Math.abs(((u-GLU)%L+L)%L);d=Math.min(d,L-d);const a=Math.max(0,Math.min(1,(62-d)/48));return GLHOCH*a*a*(3-2*a)}
function glAbst(x,z){let m=1e9;for(let i=0;i<GL.length;i++){const d=Math.hypot(GL[i][0]-x,GL[i][1]-z);if(d<m)m=d}return m}
function SPOTVERBOT(x,z){return glAbst(x,z)<6}
/* Bahnhof: Stelle, an der der Zug hält */
function glBei(x,z){let m=1e9,u=0;for(let s=0;s<GLB.L;s+=1){const p=GLB.at(s),d=Math.hypot(p[0]-x,p[1]-z);if(d<m){m=d;u=s}}return u}
function weSchiene(q,w,h,y,col){const n=Math.ceil(GLB.L/1.5),P=[],N=[],I=[];for(let i=0;i<=n;i++){const u=i/n*GLB.L,p=GLB.at(u),l=Math.hypot(p[2],p[3])||1,nx=-p[3]/l,nz=p[2]/l,Y=glY(u)+y;[[q-w/2,Y,-1],[q-w/2,Y+h,-1],[q+w/2,Y+h,1],[q+w/2,Y,1]].forEach(v=>{P.push(p[0]+nx*v[0],v[1],p[1]+nz*v[0]);N.push(nx*v[2]*.5,.85,nz*v[2]*.5)})}for(let i=0;i<n;i++)for(let k=0;k<3;k++){const a=i*4+k,b=a+4;I.push(a,b,a+1,a+1,b,b+1,a,a+1,b,a+1,b+1,b)}const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(P,3));G.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));G.setIndex(I);const m=new THREE.Mesh(G,mat(col));m.receiveShadow=true;m.userData.keep=1;scene.add(m);return m}
function bahnBauen(){const L=GLB.L;
  /* Schotter nur unten, Schwellen überall, zwei Schienen */
  const T=[[]];for(let u=0;u<=L;u+=1.5){const p=GLB.at(u);if(glY(u)>.25||nassAbst(p[0],p[1])<.6){if(T[T.length-1].length)T.push([])}else T[T.length-1].push([p[0],p[1]])}T.forEach(t=>{if(t.length>2){wegBand(t,4.2,0xa08a6e,.09);wegBand(t,3.4,0xb09a7c,.1)}});
  for(let u=0;u<L;u+=1.1){const p=GLB.at(u),y=glY(u);inst('box',p[0],y+.17,p[1],.4,.14,2.8,u%3<1.1?0x6a4a34:0x7a563a,Math.atan2(-p[3],p[2]))}
  [-.86,.86].forEach(q=>weSchiene(q,.16,.2,.24,0xb4b0aa));
  /* hohe Holzbrücke: Böcke aus schrägen Pfosten mit Kreuzen, Längsbalken, Geländer; unter hohen Stellen kann man durchgehen */
  for(let u=0;u<L;u+=3){const y=glY(u);if(y<.3)continue;const p=GLB.at(u),r=Math.atan2(-p[3],p[2]),g=grp(p[0],0,p[1]);g.rotation.y=r;box(3.1,.3,.28,WEF.holzD,0,y-.02,-1,g);box(3.1,.3,.28,WEF.holzD,0,y-.02,1,g);
    const weg=wegAbstand(p[0],p[1])<2.4;if(!weg){const s=1.1+y*.16;[-1,1].forEach(z=>{deStab(g,[0,0,z*s],[0,y,z*.9],.17,WEF.holz).castShadow=true;if(y>2.6)deStab(g,[0,0,z*s*.45],[0,y,z*.4],.14,WEF.holzD)});box(.34,.26,2.6,WEF.holzD,0,y-.22,0,g,true);if(y>2)[0,1].forEach(k=>{const n=y>4?2:1,h=y/n;for(let j=0;j<n;j++)deStab(g,[0,h*j+.2,(k?1:-1)*(s-.16*h*j)],[0,h*(j+1)-.2,(k?-1:1)*(s-.16*h*(j+1))],.08,WEF.holzH)});if(nassAbst(p[0],p[1])>0)kreis(p[0],p[1],Math.min(2,s+.2))}
    if(y<3.6){const q=GLB.at(u+3);sperrLinie(p[0],p[1],q[0],q[1],1.3)}}
  /* flache Brücke dort, wo die Strecke sonst über den Fluss führt */
  for(let u=0;u<L;u+=1.5){const p=GLB.at(u);if(glY(u)>.25||nassAbst(p[0],p[1])>2)continue;const r=Math.atan2(-p[3],p[2]);inst('box',p[0],.14,p[1],1.6,.1,3.2,WEF.holz,r);[-1,1].forEach(s=>{const c=Math.cos(r),n=Math.sin(r),x=p[0]+s*1.8*n,z=p[1]+s*1.8*c;inst('box',x,.3,z,1.6,.36,.26,WEF.holzD,r)})}
  /* Bahnübergänge: Bohlen, wo ein Weg kreuzt; weißes Andreaskreuz aus Holz ohne Schrift */
  NETZ.forEach((q,w)=>{let letzt=-99;q.s.forEach((p,i)=>{if(i-letzt<8)return;let m=1e9,b=null;GL.forEach(g=>{const d=Math.hypot(g[0]-p[0],g[1]-p[1]);if(d<m){m=d;b=g}});if(m>1)return;const u=glBei(b[0],b[1]);if(glY(u)>.2)return;letzt=i;const g=GLB.at(u),r=Math.atan2(-g[3],g[2]);[-2.2,-1.3,-.4,.4,1.3,2.2].forEach(k=>{const z=Math.abs(k)<.8?.36:.4,c=Math.cos(r),n=Math.sin(r);inst('box',g[0]+k*n,.26,g[1]+k*c,q.w+1.2,.2,z===.36?.7:.62,[WEF.holzH,0xb88a56][Math.abs(Math.round(k*3))%2],r)});
    [-1,1].forEach(s=>{const lx=s*(q.w/2+1.7),lz=s*3.4,c=Math.cos(r),n=Math.sin(r),x=g[0]+lx*c+lz*n,z=g[1]-lx*n+lz*c;if(wegAbstand(x,z)<.6)return;const k=grp(x,0,z);k.rotation.y=r+(s>0?0:Math.PI);cyl(.1,3.2,WEF.creme,0,1.6,0,k,true);[-1,1].forEach(a=>{const b2=box(2,.28,.1,WEF.creme,0,2.9,.1,k);b2.rotation.z=a*.6});kreis(x,z,.25)})})});
  /* der Dampfzug: hält am Bahnhof, fährt weich an und bremst weich */
  const Z=[weLok(scene),weWagen(scene,'tender',0),weWagen(scene,'person',0),weWagen(scene,'person',1),weWagen(scene,'gueter',2),weWagen(scene,'vieh',3)],LA=[0,8.5,16.8,25.1,33.4,41.7];Z.forEach(g=>{g.userData.keep=1;g.userData.faehrt=1;g.visible=false});
  const st=EXTRAZONEN.find(e=>e.name==='Bahnhof mit Dampfzug'),U0=glBei(st.x,st.z)+14,V=7,A=5,HALT=12,TA=V/A*4,SA=V*TA/2,TF=(L-2*SA)/V,TG=HALT+2*TA+TF;
  const weg=t=>{t=((t%TG)+TG)%TG;if(t<HALT)return 0;t-=HALT;if(t<TA)return V/TA*t*t/2;t-=TA;if(t<TF)return SA+V*t;t-=TF;return SA+V*TF+V*t-V/TA*t*t/2};
  /* Steht die Spielfigur vor der Lok auf dem Gleis, bleibt der Zug stehen (warte wächst); die Wagen sind feste Kästen, auf der hohen Brücke nicht */
  let warte=0,letzt=null,tempo=1;const kx=Z.map(()=>{const k={x:0,z:-9999,hb:4,ht:1.3,c:1,s:0};sperrKaesten.push(k);return k});const wegE=t=>weg(t-warte);
  const frei=s=>{const px=spieler.position.x,pz=spieler.position.z;for(let d=3;d<15;d+=1){const u=U0+s+d;if(glY(u)>2.6)continue;const p=GLB.at(u);if(Math.hypot(p[0]-px,p[1]-pz)<2.6)return false}return true};
  /* Stellen, die der Zug jetzt und in den nächsten Sekunden belegt (für die Vorfahrt auf den Wegen) */let pT=-1,pP=[];const punkte=t=>{if(Math.abs(t-pT)>.08){pT=t;pP=[];const s=U0+wegE(t);for(let d=-46;d<=32;d+=1.6)if(glY(s+d)<2.6)pP.push(GLB.at(s+d))}return pP};window.__zug={weg:wegE,U0,TG,L,kx,punkte};lebendig.push({o:{userData:{anim:t=>{const dt=letzt==null?0:t-letzt;letzt=t;if(dt>0&&dt<.5){tempo+=((frei(wegE(t))?1:0)-tempo)*Math.min(1,dt*5);warte+=dt*(1-tempo)}const s=wegE(t);Z.forEach((g,i)=>{const u=U0+s-LA[i],a=GLB.at(u+2.6),b=GLB.at(u-2.6),ya=glY(u+2.6),yb=glY(u-2.6),x=(a[0]+b[0])/2,z=(a[1]+b[1])/2,da=Math.hypot(x-camera.position.x,z-camera.position.z)<190;if(g.visible!==da)g.visible=da;if(!da){kx[i].z=-9999;return}g.position.set(x,(ya+yb)/2+.44,z);g.rotation.order='YZX';g.rotation.y=Math.atan2(-(a[1]-b[1]),a[0]-b[0]);{const k=kx[i];k.x=x;k.z=(ya+yb)/2<2.4?z:-9999;k.c=Math.cos(g.rotation.y);k.s=Math.sin(g.rotation.y)}g.rotation.z=Math.atan2(ya-yb,5.2);if(g.userData.rad)g.userData.rad(s)})}}},ph:0})}

/* ---------- Eingang (Süden): Holztor mit Wagenrädern und Riesenhut, Maultier Molly begrüßt die Kinder ---------- */
const BHF={x:0,z:184};
function weRiesenhut(par,x,y,z,s,col){const g=grp(x,y,z,par);g.scale.setScalar(s);sph(1,col,0,0,0,g,2.6,.16,1.9);[-1,1].forEach(q=>{const b=sph(1,col,q*2.35,.38,0,g,.7,.16,1.6);b.rotation.z=q*.85});mesh(bwGeo('weKrone',()=>new THREE.CylinderGeometry(.82,1,1,14)),col,0,.75,0,1.25,1.5,1.05,g,true);sph(1,col,-.42,1.5,0,g,.62,.34,.86);sph(1,col,.42,1.5,0,g,.62,.34,.86);mesh(bwGeo('weBand',()=>new THREE.CylinderGeometry(.96,1.01,1,14)),0x8a2a22,0,.36,0,1.27,.4,1.07,g);for(let i=0;i<7;i++){const a=i/7*3.14+.2;sph(.09,WEF.messing,Math.cos(a)*1.28,.36,Math.sin(a)*1.08,g)}sph(.07,0xf4ead2,1.1,.9,.75,g,.5,6,1.2).rotation.z=-.35;return g}
function eingangBauen(){const X=BHF.x,Z=200;scheibe(X,181,13.5,FARBEN.platz,.07);for(let i=0;i<60;i++){const a=i*2.4,q=Math.sqrt(i/60)*12.4;inst('rund',X+Math.cos(a)*q,.09,181+Math.sin(a)*q,.6+(i%3)*.2,.04,.5,[0xdcb884,0xc8a06c,0xd2ac78][i%3])}
  /* zwei Türme aus Balken, Querbalken mit Namensbrett, oben ein Riesenhut */
  [-1,1].forEach(s=>{const g=grp(X+s*6.8,0,Z-1);box(3,.7,3,0x9a8a78,0,.35,0,g,true);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>cyl(.3,9.4,WEF.holzD,p[0],4.7,p[1],g,true));[2.2,4.8,7.4].forEach(y=>{[-1,1].forEach(q=>{box(2.5,.24,.24,WEF.holz,0,y,q,g);box(.24,.24,2.5,WEF.holz,q,y,0,g)})});[-1,1].forEach(q=>[3.5,6.1].forEach((y,i)=>{const d=box(3.1,.18,.16,WEF.holz,0,y,q*1.02,g);d.rotation.z=(i?1:-1)*.9}));box(3.4,.3,3.4,WEF.holz,0,9.4,0,g,true);const r=weRad(g,0,4.7,-1.5,1.75,0xc0392b);const r2=weRad(g,0,4.7,1.5,1.75,0xc0392b);sperrKasten(X+s*6.8,Z-1,3.2,3.2,0);
    const f=grp(0,9.6,0,g);cyl(.09,3.4,WEF.holzD,0,1.7,0,f);const w=box(2,1.1,.05,[0xc0392b,0x2f6f9f][(s+1)/2],1,2.8,0,f);bewegt(w,t=>{w.rotation.y=Math.sin(t*1.5+s)*.3;w.position.x=Math.cos(w.rotation.y)})});
  [8.2,9.2].forEach((y,i)=>{const c=cyl(.4-i*.06,16.6-i*2.4,WEF.holzD,X,y,Z-1,scene,true);c.rotation.z=Math.PI/2});weRiesenhut(scene,X,9.7,Z-1,1.35,0xa8743e);
  box(9.6,2,.4,WEF.holz,X,6.6,Z-1.8,scene,true);[[0,7.65,9.9,.2],[0,5.55,9.9,.2],[-4.85,6.6,.2,2.2],[4.85,6.6,.2,2.2]].forEach(q=>box(q[2],q[3],.5,WEF.holzD,X+q[0],q[1],Z-1.8,scene));[-1,1].forEach(s=>foRohr(scene,[[X+s*4,8.1,Z-1.8],[X+s*4,7.6,Z-1.8]],.05,WEF.eisen));
  const s=schildText(CONFIG.spielname,'#fbf0d4',8.8,1.5,CONFIG.spielname.length>14?44:56);s.position.set(X,6.6,Z-2.03);s.rotation.y=Math.PI;scene.add(s);
  [-1,1].forEach(q=>{const g=grp(X+q*2.4,0,Z-.6);for(let i=0;i<6;i++)box(.6,4.2-(i%2)*.3,.18,i%2?WEF.holz:WEF.holzH,-2+i*.8,2.2,0,g);[.9,3.5].forEach(y=>box(4.8,.24,.26,WEF.holzD,0,y,.05,g));const d=box(5.4,.22,.24,WEF.holzD,0,2.2,.12,g);d.rotation.z=q*.5});sperrKasten(X,Z-.6,9.6,1,0);
  [-1,1].forEach(sd=>{weZaun([[X+sd*8.6,Z-.6],[X+sd*18,Z+.2],[X+sd*28,Z+1.4],[X+sd*42,Z+3]],false);[[11,197.4],[15.4,196.8],[21,197]].forEach((p,i)=>{if(i===1)weSaguaro(X+sd*p[0],p[1],.9);else weFels(X+sd*p[0],p[1],1.1)})});
  /* Molly mit den Kindern */
  {const x=X-7.4,z=179.6,b=mollyM(scene);b.position.set(x,0,z);b.rotation.y=-.75;b.scale.setScalar(1.05);leben(b);kreis(x,z,1.5);[[2.6,2,-2.2,4],[.2,3.2,-3.1,7],[-2.2,2.4,2.4,10]].forEach((p,i)=>{const k=weMensch(x+p[0],z+p[1],p[2],p[3],{kind:1,hut:1},scene);kreis(x+p[0],z+p[1],.5);if(i<2)armSchwung(k,'ar',i?1.6:2.5,.4,4,i)});const g=grp(x+1.8,0,z-2.4);korb(0,0,0xe8862a,g)}
  /* Reiterin begrüßt die Ankommenden, Hutstand, Heuballen */
  {const r=weReiter(scene,3,{winkt:1,mensch:{frau:true}});r.position.set(X+7.4,0,177.4);r.rotation.y=Math.PI+.5;kreis(X+7.4,177.4,1.7);
    const g=grp(X+10.8,0,183.4);g.rotation.y=-1.9;box(3.6,.14,1.2,WEF.holz,0,1.3,0,g,true);[-1.6,1.6].forEach(q=>{box(.16,1.3,.16,WEF.holzD,q,.65,.4,g);box(.16,3.6,.16,WEF.holzD,q,1.8,-.5,g)});box(3.8,.1,1.8,0xc0392b,0,3.6,0,g,true).rotation.x=.16;[-1.2,-.4,.4,1.2].forEach((q,i)=>{const h=grp(q,1.2,.1,g);h.scale.setScalar(.62);weHut(h,[0x7a5230,0xd8c090,0x4a3a2e,0xc0392b][i])});sperrKasten(X+10.8,183.4,3.7,1.6,-1.9);const m=weMensch(0,-1,0,8,{weste:1},g);armSchwung(m,'al',1.2,.3,1.6,0);
    [[-10.8,186.6,.4],[-11.6,184.8,1.2],[11.4,188.4,.2]].forEach(p=>ballen(X+p[0],p[1],p[2]))}
  wePappel(X-13.4,174,.85);wePappel(X+14,172.6,.8);[[-4.9,190.6],[4.9,190.6],[-10.8,190],[12.2,179]].forEach(p=>{svGras(X+p[0],p[1],1.5);svGras(X+p[0]+.6,p[1]+.4,1.2)});[[-8.8,172.6],[8.8,172.6]].forEach(p=>weLaterne(X+p[0],p[1]))}
/* ---------- Ausgang (Norden): Balkentor mit Wagenrädern und Schild ---------- */
function torBauen(){const g=grp(0,0,TORZ);g.userData.keep=1;[-1,1].forEach(s=>{const q=grp(s*5.9,0,0,g);box(2,.6,2,0x9a8a78,0,.3,0,q,true);[[-.6,-.6],[.6,-.6],[-.6,.6],[.6,.6]].forEach(p=>cyl(.24,7.4,WEF.holzD,p[0],3.7,p[1],q,true));[2,4.4,6.6].forEach(y=>box(1.6,.22,1.6,WEF.holz,0,y,0,q));weRad(q,0,3.4,.95,1.15,0xc0392b);sph(.5,WEF.messing,0,7.8,0,q)});
  [7,7.8].forEach((y,i)=>{const c=cyl(.34-i*.05,13.6-i,WEF.holzD,0,y,0,g,true);c.rotation.z=Math.PI/2});box(6,1.2,.3,WEF.holz,0,6.1,.55,g);const sc=schildText('Ausgang','#fbf0d4',5.2,1.05);sc.position.set(0,6.1,.72);g.add(sc);
  const fl=[-1,1].map(s=>{const p=grp(s*4.7,0,0,g);for(let i=0;i<5;i++)box(.8,4.2-(i%2)*.3,.16,i%2?WEF.holz:WEF.holzH,s*-(.45+i*.88),2.3,0,p,true);[.9,3.6].forEach(y=>box(4.5,.22,.24,WEF.holzD,s*-2.25,y,.06,p));const d=box(5,.2,.22,WEF.holzD,s*-2.25,2.25,.12,p);d.rotation.z=s*.5;return p});kreis(-5.9,TORZ,1.3);kreis(5.9,TORZ,1.3);return {g,fl,offen:0}}
/* ---------- Festwiese: Scheunenfest mit Bühne (Geschafft!), Geigenmusik, Tanz, Lichterketten ---------- */
function weGeige(m){weHand(m,'al',f=>{sph(.24,0xa85a24,0,0,.1,f,.75,.35,1.1);sph(.2,0xa85a24,0,0,-.2,f,.75,.35,1);box(.08,.06,.7,0x2a1a10,0,.06,.6,f)},1.5);weHand(m,'ar',f=>box(.04,.04,1.3,0xe8d8b0,0,-.1,.4,f));armSchwung(m,'ar',1.45,.28,7,m.g.position.x)}
function weBanjo(m){const f=grp(0,1.15,.36,m.g);const c=cyl(.32,.14,0xf4ead2,0,0,0,f);c.rotation.x=Math.PI/2;const r=cyl(.35,.1,WEF.holzD,0,0,-.02,f);r.rotation.x=Math.PI/2;const h=box(1.2,.1,.08,WEF.holzD,-.75,.2,0,f);h.rotation.z=-.26;m.al.rotation.x=-1.1;m.al.rotation.z=-.5;armSchwung(m,'ar',.75,.16,9,1)}
function weScheune(par,x,z,ry,w,d,h,offen){const g=grp(x,0,z,par);g.rotation.y=ry||0;const R=0xa8352a,W=0xf4ead2;if(offen){box(.4,h,d,R,-w/2,h/2,0,g,true);box(.4,h,d,R,w/2,h/2,0,g,true);box(w,h,.4,R,0,h/2,-d/2,g,true)}else box(w,h,d,R,0,h/2,0,g,true);
  /* Mansarddach: steil unten, flach oben */
  const G=bwGeo('weScheunGiebel',()=>{const s=new THREE.Shape();s.moveTo(-.5,0);s.lineTo(.5,0);s.lineTo(.36,.62);s.lineTo(0,1);s.lineTo(-.36,.62);const e=new THREE.ExtrudeGeometry(s,{depth:1,bevelEnabled:false});e.translate(0,0,-.5);return e}),H=w*.36;[d/2-.2,-d/2+.2].forEach(q=>mesh(G,R,0,h,q,w,H,.4,g,true));
  [-1,1].forEach(s=>{const a=Math.hypot(w*.14,H*.62),b=Math.hypot(w*.36,H*.38),t1=Math.atan2(H*.62,w*.14),t2=Math.atan2(H*.38,w*.36);const q=box(a+.5,.24,d+1.2,0x5a4a44,s*w*.43,h+H*.31,0,g,true);q.rotation.z=-s*t1;const q2=box(b+.3,.24,d+1.2,0x6a5850,s*w*.18,h+H*.81,0,g,true);q2.rotation.z=-s*t2});
  [-1,1].forEach(s=>{box(.4,h,.12,W,s*(w/2-.2),h/2,d/2+.04,g)});box(w,.3,.12,W,0,h,d/2+.06,g);for(let i=1;i<Math.round(w/1.1);i++)if(!offen)box(.08,h,.06,dk(R,.8),-w/2+i*1.1,h/2,d/2+.02,g);[-1,1].forEach(s=>{const q=grp(s*w/2,0,0,g);q.rotation.y=s*Math.PI/2;for(let i=1;i<Math.round(d/1.1);i++)box(.08,h,.06,dk(R,.8),-d/2+i*1.1,h/2,.2,q);box(d,.26,.1,W,0,h-.1,.22,q)});
  {const q=grp(0,h+H*.42,d/2+.06,g);box(2.4,2.2,.12,W,0,0,0,q);box(2,1.8,.16,0x3a2018,0,0,0,q);[-1,1].forEach(s=>{const b=box(2.6,.16,.2,W,0,0,0,q);b.rotation.z=s*.75})}return g}
function festplatzBauen(){const z0=FEST.z;scheibe(FEST.x,z0,20,FARBEN.platz,.08);for(let i=0;i<46;i++){const a=i*2.4,q=Math.sqrt(i/46)*18;inst('box',Math.cos(a)*q,.1,z0+Math.sin(a)*q,1.1,.05,.14,[0xe8cc78,0xd8b858][i%2],i)}
  /* Scheune mit offener Front, darin die Bühne */
  const S=weScheune(scene,0,z0-16,0,20,9,7.4,true);const bue=grp(0,0,z0-14);box(17.6,1,7,WEF.holzD,0,.5,0,bue,true);for(let i=0;i<11;i++)box(1.56,.14,7,i%2?WEF.holzH:WEF.holz,-8+i*1.6,1.06,0,bue);box(17.8,.3,.2,0xc0392b,0,.9,3.5,bue);
  const gs=schildText('Geschafft!','#fff0b0',9,2);gs.position.set(0,5.6,-5.4);box(10,2.6,.2,0x7a3a22,0,5.6,-5.6,bue);bue.add(gs);sperrKasten(0,z0-15,20.6,9.6,0);for(let i=0;i<10;i++)stroh(-7.4+i*1.65,-4.6,0,bue,1.6,i%2);
  [[-4.6,1,1],[-1.6,1.6,4],[1.6,1.6,8],[4.6,1,11]].forEach((p,i)=>{const m=weMensch(p[0],p[1],0,p[2],{hut:1,haube:0,weste:i%2?1:0},bue);m.g.position.y=1.13;if(i===0||i===2)weGeige(m);else if(i===1)weBanjo(m);else{const b=grp(p[0]-.8,1.13,p[1]+.5,bue);sph(.72,0x9a5224,0,1.1,0,b,1,1.25,.4);sph(.55,0x9a5224,0,2.1,0,b,1,1,.4);box(.16,2.6,.14,0x2a1a10,0,3.2,.1,b);m.al.rotation.x=-2;armSchwung(m,'ar',1,.2,6,2)}});
  /* Pfosten mit Lichterketten, Strohballen, Tafeln mit Maisbrot, Kuchen und Limonade */
  const PF=[[-17,-5],[17,-5],[-16,8],[16,8]];PF.forEach(p=>{cyl(.2,6.6,WEF.holzD,p[0],3.3,z0+p[1],scene,true);kreis(p[0],z0+p[1],.4)});[[0,1],[2,3],[0,2],[1,3],[0,3],[1,2]].forEach((q,k)=>{const a=PF[q[0]],b=PF[q[1]];for(let i=0;i<=18;i++){const t=i/18;foLeucht(scene,gSph,[0xfff29a,0xffb070,0xfff6d0,0xff9a7a][i%4],a[0]+(b[0]-a[0])*t,6.3-Math.sin(t*Math.PI)*(1+k%2*.5),z0+a[1]+(b[1]-a[1])*t,.19)}});
  [[-11,8],[11,8],[-10,14],[10,14]].forEach((p,k)=>{const g=tischL(scene,p[0],z0+p[1],4.4,1.6,WEF.holz);[-1.4,0,1.4].forEach((q,j)=>{const a=(k*3+j)%4;if(a===0){cyl(.45,.2,0xc87a30,q,1.12,0,g);cyl(.4,.06,0xe8b060,q,1.23,0,g)}else if(a===1)for(let i=0;i<4;i++){const b=cyl(.09,.6,0xf2cc40,q-.3+i*.2,1.12,0,g);b.rotation.x=1.5}else if(a===2)for(let i=0;i<3;i++)cyl(.13,.36,[0xf7e070,0xf2a0a0,0xf7e070][i],q-.35+i*.35,1.19,0,g);else{cyl(.4,.3,0x3a3c42,q,1.15,0,g);sph(.36,0xa8482a,q,1.28,0,g,1,.3,1)}});sperrKasten(p[0],z0+p[1],4.4,1.6,0)});
  (function(){const ring=grp(3.6,0,z0+9);ring.userData.keep=1;for(let i=0;i<8;i++){const a=i/8*6.283,m=weMensch(Math.cos(a)*3.4,Math.sin(a)*3.4,-a,i+2,{kind:i%4===1},ring);m.al.rotation.x=-.6;m.ar.rotation.x=-.6}bewegt(ring,t=>{ring.rotation.y=-t*.4;ring.position.y=Math.abs(Math.sin(t*3.2))*.18});kreis(3.6,z0+9,1)})();
  {const x=-6,z=z0+6;for(let i=0;i<10;i++){const a=i/10*6.283;inst('kant',x+Math.cos(a)*1.5,.25,z+Math.sin(a)*1.5,.42,.36,.38,0x9a8878,i)}feuer(x,z);kreis(x,z,1.7)}
  for(let i=0;i<30;i++){const a=i/30*6.283;if(Math.sin(a)>.85||Math.sin(a)<-.6||Math.cos(a)<-.8&&Math.sin(a)>-.15&&Math.sin(a)<.35)continue;if(i%3)ballen(Math.cos(a)*20.6,z0+Math.sin(a)*20.6,a);else weSalbei(Math.cos(a)*21.5,z0+Math.sin(a)*21.5,1.1)}
  [[-3.2,-6.6,Math.PI+.3,0],[3.2,-6.6,Math.PI-.3,1],[-5.4,-6.2,Math.PI+.6,2],[-11,6.4,0,3],[11,6.4,0,4],[-10,15.6,Math.PI,5],[10,15.6,Math.PI,6],[12.8,13.6,-1.6,7]].forEach((p,i)=>{const m=weMensch(p[0],z0+p[1],p[2],p[3]+3,{kind:i%4===1},scene);kreis(p[0],z0+p[1],.5);armSchwung(m,i%2?'al':'ar',1.2+(i%3)*.5,.35,2+i%3,i)})}
/* ==================== Etappe 1: Boden, Wege, Wasser, Bahn, Eingang, Ausgang ==================== */
/* Landschaft an einer Stelle: 'W' rote Wüste (Nordosten, Kakteental), 'N' Kiefernwald (Norden), 'P' Prärie */
function weLand(x,z){if(x>66&&z<-112||x>112&&z>150||x>196&&z<-40)return 'W';if(z<-122&&x<64)return 'N';return 'P'}
function etappe1(){const boden=new THREE.Mesh(new THREE.PlaneGeometry(1400,1400),mat(FARBEN.boden));boden.rotation.x=-Math.PI/2;boden.receiveShadow=true;scene.add(boden);WASSER=0x5a8ec0;
NETZ.forEach(q=>weg(q.s.filter((p,i)=>i%2===0||i===q.s.length-1),q.w));weg([[0,TORZ-.5],[0,TORZ-24]],5,FARBEN.platz,.012);
SEEN.forEach(E=>{mesh(gDisc,0xb09a6a,E.x,.045,E.z,E.rx+4.2,.08,E.rz+4.2,scene).receiveShadow=true;ellWasser(E,0x9a8258,[])});
WL.forEach(q=>{const s=q.s,br=querungen(s).map(c=>{const b=bruecke(c[0],c[1],s,q.w,c[2],c[3]);BRUECKEN.push([b[0],b[1],q.w]);return b});bachBauen(s,q.w,br);BACHS.push(s)});
bahnBauen();ausgang=torBauen();
[[-7.6,-60],[-60,-112],[-112,-164],[-164,-211],[7.6,58],[58,110],[110,162],[162,211]].forEach(p=>weZaun([[p[0],TORZ],[p[1],TORZ]],false));
eingangBauen();festplatzBauen()}
/*@@TEILE-ANFANG@@*/
/* ---------- Teil an.js ---------- */
/* ==================== Gebiet Ankunft (3 Orte, Kürzel wa) ==================== */
/* Lokale Koordinaten je Ort: +z zeigt zum Eingang. */
function waBoden(R,r,c,n,ze){R.sch(0,0,r,c[0],.04);
  /* zweite Lage mit Aussparung für den Weg: deckt die Landschaftsflecken zu */
  {const q=new THREE.Shape(),e=r-.25,a0=Math.acos(3/e);q.moveTo(3,-ze);for(let i=0;i<=44;i++){const a=-a0+(Math.PI+2*a0)*i/44;q.lineTo(Math.cos(a)*e,Math.sin(a)*e)}q.lineTo(-3,-ze);q.closePath();const m=mesh(new THREE.ExtrudeGeometry(q,{depth:.02,bevelEnabled:false}),c[0],0,.05,0,1,1,1,R.g);m.rotation.x=-Math.PI/2;m.receiveShadow=true}
  for(let i=0;i<n;i++){const a=i*2.4,q=Math.sqrt((i+.5)/n)*(r-1.1);if(Math.sin(a)*q>1.5&&Math.abs(Math.cos(a)*q)<3.6)continue;R.i('rund',Math.cos(a)*q,.1+(i%4)*.006,Math.sin(a)*q,.7+(i%3)*.3,.03,.5+(i%2)*.2,c[1+i%3],i)}}
/* Pflanzenrand: frei bleiben Eingang und Weg */
function waRand(R,r){for(let i=0;i<30;i++){const a=i/30*6.283+.1,q=r-.3+(i*7%5)*.2,x=Math.cos(a)*q,z=Math.sin(a)*q;if(z>0&&Math.abs(x)<4.6)continue;const p=R.P(x,z);if(wegAbstand(p[0],p[1])<.9)continue;if(i%5===0)weSalbei(p[0],p[1],.75);else{svGras(p[0],p[1],1.2+(i%3)*.2);svGras(p[0]+.6,p[1]+.3,1)}if(i%5===2)for(let j=0;j<3;j++)blumeI(p[0]+.5-j*.45,p[1]-.5+(j%2)*.4,[1,2,0][j])}}
/* Postsack mit Briefbild */
function waSack(par,x,y,z,s,ry,col){const g=grp(x,y,z,par);g.rotation.y=ry||0;g.scale.setScalar(s);sph(.5,col||0xe0cda0,0,.5,0,g,1,1.15,.8).castShadow=true;sph(.2,col||0xe0cda0,0,1.12,0,g,1.2,.8,1);cyl(.14,.1,0x8a3a2a,0,1.02,0,g);box(.5,.34,.04,0xfffaf0,0,.55,.39,g);[-1,1].forEach(q=>{box(.29,.035,.02,0x8a3a2a,q*.12,.61,.415,g).rotation.z=q*.6});return g}
function waKoffer(par,x,y,z,s,col,ry){const g=grp(x,y,z,par);g.rotation.y=ry||0;box(s,s*.62,s*.42,col,0,s*.31,0,g,true);[-.3,.3].forEach(q=>box(s*.09,s*.64,s*.45,0x3a2418,q*s,s*.31,0,g));box(s*.28,s*.07,s*.08,0x3a2418,0,s*.67,0,g);[-.3,.3].forEach(q=>box(s*.07,s*.09,s*.03,WEF.messing,q*s,s*.42,s*.235,g));return g}
function waRing(par,r,d,col,x,y,z){const m=new THREE.Mesh(bwGeo('waRing'+d,()=>new THREE.TorusGeometry(1,d,5,18)),mat(col));m.scale.setScalar(r);m.position.set(x,y,z);par.add(m);return m}

/* ---------- Postkutschen-Station: Kutsche mit vier Pferden, Stationshaus, Wechselstall, frische Pferde, Post und Gepäck, Wegkarte ---------- */
function ortPostkutsche(){const R=rahmen('Postkutschen-Station'),g=R.g;waBoden(R,13,[0xd2ac78,0xdcb888,0xc8a06c,0xbf9660],34,4.4);
  /* Fahrspuren der Kutsche */
  [2.2,4.2].forEach(z=>box(21,.03,.34,0xb48a58,0,.115,z,g));for(let i=0;i<26;i++)R.i('rund',-10+i*.8,.125,3.2+(i%2?.8:-.8),.14,.03,.11,0xa07a4c,0);
  const h=weHausR(R,-2.8,-5.5,0,{w:9.4,d:5.6,wand:0xb08a5c,front:0xcaa068,rand:0xf4ead2,dach:0x6a5448,vdach:0x8a4a3a,tuer:0xa8342a,form:'bogen',vorhang:0xd8402e,zy:.1,zeichen:z=>{box(4.3,2.1,.12,WEF.holzD,0,0,0,z,true);box(4,1.8,.16,0xa8342a,0,0,.02,z);const q=grp(0,0,.14,z);
    /* Posthorn und Brief */
    waRing(q,.46,.17,WEF.messing,-.95,-.02,.04);const c=cone(.4,.8,WEF.messing,-.2,.36,.06,q);c.rotation.z=1.9;const m=cyl(.07,.6,WEF.messing,-1.55,.36,.04,q);m.rotation.z=1.2;box(1.25,.86,.06,0xfffaf0,1.1,-.05,.03,q);[-1,1].forEach(s=>{box(.75,.06,.05,0x8a7a60,1.1+s*.3,.13,.05,q).rotation.z=s*.58});sph(.12,0xd8402e,1.1,-.08,.09,q,1,1,.4)}});
  box(.9,2,.9,0xa05040,3,6,-1.4,h,true);box(1.1,.24,1.1,0x7a3a30,3,7,-1.4,h);rauch(h,3,7.2,-1.4);
  /* Veranda: Glocke läutet, Stationsleiterin mit Liste, Fässer, Besen */
  {const b=grp(2.5,3.35,5.1,h);box(.08,.5,.08,WEF.eisen,0,.3,0,b);const k=grp(0,0,0,b);mesh(bwGeo('waGlocke',()=>new THREE.CylinderGeometry(.45,1,1,12)),WEF.messing,0,-.3,0,.34,.56,.34,k);sph(.1,0x3a2a1e,0,-.62,0,k);bewegt(k,t=>{k.rotation.x=Math.sin(t*3.4)*.4})}
  {const m=weR(R,-4.9,-1.4,.35,4,{frau:true,hut:0,haube:0,haut:0x6a4430,hr:0x1a1410,j:0x2f5a7a,rock:0x3a3a4a});m.g.position.y=.15;weHand(m,'al',f=>{box(.62,.8,.06,WEF.holz,.1,0,.14,f);box(.52,.66,.07,0xfffaf0,.1,0,.15,f);for(let i=0;i<4;i++)box(.36,.04,.02,0x6a6a70,.1,.2-i*.13,.195,f)},1.1);armSchwung(m,'ar',1.15,.16,5,0)}
  weFass(h,-4,3.9,.85,0x78b0c8);weFass(h,3.9,3.8,.85,0xc0392b);for(let i=0;i<6;i++)sph(.14,0xd8402e,3.75+(i%3)*.16,1.2,3.7+(i>2?.2:0),h);R.k(-6.8,-1.6,.6);R.k(1.1,-1.7,.6);weBank(h,-3.4+6,3.35,0,1.7);R.kasten(-.2,-2.2,1.8,.8,0);{const b=cyl(.05,2.3,WEF.holzH,1.55,1.3,3.1,h);b.rotation.x=-.12;cone(.26,.6,0xd8b860,1.55,.4,3.2,h)}
  /* Kutsche mit vier Pferden */
  {const k=weKutsche(g,{pferde:4,pk:1,i:5});k.position.set(-6,0,3.2);[-7.4,-2.4,2.4].forEach((x,i)=>R.kasten(x,3.2,i?5:5.2,2.9,0));box(.9,.4,.6,WEF.holz,-6,.2,4.95,g,true);box(.9,.2,.5,WEF.holzH,-6,.1,5.4,g);R.kasten(-6,5.1,.9,1,0)}
  /* Helfer wirft Postsäcke hoch, der Stapel steht bereit */
  {const m=weR(R,-8.5,5.4,Math.PI,6,{frau:false,weste:1,hut:1,haut:0xd8a07a,hr:0x1a1410});armSchwung(m,'ar',2.1,.8,1.6,0);armSchwung(m,'al',2.1,.8,1.6,0);const s=waSack(m.ar,-.4,-1.25,.35,.75,0);s.rotation.x=1.6}
  waSack(g,-10.2,0,5.3,1.05,.3);waSack(g,-10.9,0,4.2,1,.9,0xd0b888);waSack(g,-10.3,.95,4.9,.8,.1);waKoffer(g,-10.2,0,6.8,1.5,0x8a5230,.3);waKoffer(g,-10.2,.93,6.8,1.1,0x3a6a8a,.1);R.kasten(-10.4,5.4,1.8,3.8,0);
  /* Wegkarte als Bild: Fluss, Berge, Wald, Stationen, die kleine Kutsche fährt die Strecke ab */
  {const q=grp(-6.6,0,9,g);q.rotation.y=.4;[-2.1,2.1].forEach(x=>cyl(.13,4.1,WEF.holzD,x,2.05,0,q,true));box(4.4,2.8,.14,WEF.holz,0,2.45,0,q,true);box(4.1,2.5,.18,0xf0deae,0,2.45,0,q);{const d=box(5,.14,.9,0x8a4a3a,0,4.1,.1,q,true);d.rotation.x=.14}
    const F=[[-2,.5],[-1.4,.15],[-.8,.3],[-.2,-.1],[.5,0],[1.1,-.4],[2,-.5]];for(let i=0;i<F.length-1;i++)deStab(q,[F[i][0],2.45+F[i][1],.1],[F[i+1][0],2.45+F[i+1][1],.1],.07,0x5a90c8);
    [[.9,.75,.42],[1.35,.85,.55],[1.75,.7,.36]].forEach((p,i)=>{mesh(gCone,[0xb4623c,0x9c5034,0xc67448][i],p[0],2.45+p[1]-.05,.1,p[2]*.6,p[2]*1.3,.03,q)});for(let i=0;i<6;i++)mesh(gCone,0x3a7650,-1.8+(i%3)*.28,3.28+(i>2?-.22:0)+.06,.11,.13,.36,.03,q);for(let i=0;i<4;i++){const x=-.6+i*.5,y=1.55+(i%2)*.12;box(.1,.44,.04,0x4f8a4a,x,y,.1,q);box(.12,.06,.04,0x4f8a4a,x+.1,y-.03,.1,q);box(.06,.2,.04,0x4f8a4a,x+.16,y+.06,.1,q);box(.12,.06,.04,0x4f8a4a,x-.1,y-.1,.1,q);box(.06,.18,.04,0x4f8a4a,x-.16,y-.03,.1,q)}
    const S=[[-1.7,-.75],[-1,-.45],[-.5,-.55],[-.1,.5],[.45,.6],[1.1,.2],[1.7,.1]],B=[];for(let i=0;i<S.length-1;i++)for(let j=0;j<5;j++){const x=S[i][0]+(S[i+1][0]-S[i][0])*j/5,y=S[i][1]+(S[i+1][1]-S[i][1])*j/5;B.push([x,y]);if(j%2===0)sph(.045,0xc0302a,x,2.45+y,.11,q,1,1,.4)}B.push(S[6]);[0,3,6].forEach(i=>{box(.26,.2,.05,0xf8f4ea,S[i][0],2.45+S[i][1]-.2,.11,q);mesh(gCone,0xa8342a,S[i][0],2.45+S[i][1]-.03,.11,.2,.16,.05,q)});
    const w=grp(0,0,.2,q);box(.34,.2,.08,0xb0342a,0,.08,0,w);[-.1,.1].forEach(x=>{const r=cyl(.07,.06,0xe0b040,x,-.05,.04,w);r.rotation.x=Math.PI/2});w.userData.fahrt=1;bewegt(w,t=>{const u=(.5+.5*Math.sin(t*.35))*(B.length-1),i=Math.min(B.length-2,Math.floor(u)),f=u-i;w.position.set(B[i][0]+(B[i+1][0]-B[i][0])*f,2.5+B[i][1]+(B[i+1][1]-B[i][1])*f,.2)});R.kasten(-6.6,9,4.5,.4,.4);
    }
  {const m=weR(R,-4,9.9,-2.5,2,{frau:true,haube:0,hut:1,j:0x8a3a4a,rock:0x4a3a3a});m.al.rotation.x=-1.9;}
  /* Wechselstall: offen, frisches Pferd schaut heraus, Heu, Geschirr an der Wand */
  {const q=grp(7,0,-5.6,g),W=6.4,D=5.2,H=3.7;box(.24,H,D,0x8a5a34,-W/2,H/2,0,q,true);box(.24,H,D,0x8a5a34,W/2,H/2,0,q,true);box(W,H,.24,0x8a5a34,0,H/2,-D/2,q,true);for(let i=1;i<6;i++){[-1,1].forEach(s=>box(.06,.05,D,0x6a4426,s*(W/2+.13),i*.62,0,q));box(W,.05,.06,0x6a4426,0,i*.62,-D/2-.13,q)}[-W/2,0,W/2].forEach(x=>box(.3,H,.3,WEF.creme,x,H/2,D/2,q,true));box(W+.3,.4,.3,WEF.creme,0,H-.1,D/2,q,true);deDach(q,0,H+.05,0,W+.2,D+.5,1.9,0x7a3a2e,0x9a6a40);
    box(W-.3,.08,D-.2,0xd8b860,0,.1,0,q);[-1,1].forEach(s=>{[.65,1.25].forEach(y=>box(W/2-.3,.16,.12,WEF.holzH,s*W/4,y,D/2,q,true))});
    const p=wePferd(q,{k:4,halfter:1,vier:{grasen:0}});p.position.set(-1.5,0,-.2);p.rotation.y=-1.57;leben(p);
    /* Heuhaufen und Kummete rechts */
    sph(1.2,0xe0c060,1.6,.5,-1.2,q,1,.9,.9);sph(.8,0xd0ae4a,2.2,.4,-.2,q,1,.8,1);[.8,1.6,2.4].forEach(x=>{const r=waRing(q,.34,.17,[0x5a3420,0x7a4a26,0x4a2c1a][Math.round(x)%3],x,2.6,-D/2+.25);r.scale.y=.46});
    /* Hufeisen am Balken */
    {const u=grp(0,2.75,D/2+.2,q),n=9;for(let i=0;i<n;i++){const a=-.7+i/(n-1)*4.54;const b=box(.2,.17,.1,0x5a6068,Math.cos(a)*.42,Math.sin(a)*-.42+.05,0,u);b.rotation.z=-a+Math.PI/2}}
    const w2=weRad(q,-W/2-.35,.95,.6,.95);w2.rotation.y=Math.PI/2;w2.rotation.x=0;R.kasten(7,-5.6,6.7,5.5,0)}
  /* frisches Pferd wird im Kreis zur Kutsche geführt */
  {const P=[];for(let i=0;i<20;i++){const a=i/20*6.283;P.push([8.7+Math.cos(a)*2.1,1.5+Math.sin(a)*2.5])}const B=bahn(P),w=grp(0,0,0,g);w.userData.fahrt=1;const p=wePferd(w,{k:3,halfter:1,lauf:1,vier:{grasen:0}});p.position.set(-1.1,0,-.1);leben(p);const m=weMensch(1.7,.75,Math.PI/2,9,{frau:true,hose:1,hut:1,haube:0,tuch:1,haut:0x8c5c3e,hr:0x1a1410,j:0xd8a030},w);m.al.rotation.x=.0;m.ar.rotation.x=-.9;deStab(w,[1.15,2.3,.15],[2.3,1.7,.2],.03,0xe8d8b0);bewegt(w,t=>{const q=B.at(t*1.15);w.position.set(q[0],0,q[1]);w.rotation.y=Math.atan2(-q[3],q[2]);const s=Math.sin(t*3.6)*.5;m.bl.rotation.x=s;m.br.rotation.x=-s})}
  weTrog(R,8.6,6,0);waEimer(R,10.6,5.8);
  /* Reisende warten auf der Bank, ein Kind winkt */
  {const q=grp(6.6,0,8.6,g);q.rotation.y=-.35;weBank(q,0,0,0,3);weMensch(-.7,0,0,3,{sitzt:1,y:.67,frau:true,haube:1,hut:0},q);const z=weMensch(.75,0,0,8,{sitzt:1,y:.67,frau:false,hut:1,weste:1},q);z.al.rotation.x=z.ar.rotation.x=-1.15;box(.9,.6,.03,0xf6f0dc,0,1.45,1.05,z.g).rotation.x=-.4;for(let i=0;i<4;i++)box(.34,.04,.02,0x6a6a70,(i%2-.5)*.42,1.58-(i>>1)*.2,1.09-(i>>1)*-.06,z.g);waKoffer(q,2.2,0,.2,1.3,0xa8443a,.2);waKoffer(q,2.2,.82,.2,.9,0x4a7a5a,-.2);R.kasten(6.9,8.6,4.8,1.2,-.35)}
  {const k=weR(R,4,9.3,-2.4,7,{kind:1,frau:true,haube:0,hut:0,tuch:0,j:0xd8a030,rock:0x2f6f9f});armSchwung(k,'ar',2.5,.4,4,0);const b=grp(0,-.82,.1,k.al);sph(.16,0xa87a4a,0,-.1,0,b,1,1.2,.8);sph(.12,0xa87a4a,0,.12,0,b)}
  /* hinter den Häusern: Holzstoß, Ersatzräder, Hühner */
  for(let i=0;i<12;i++)R.i('cyl',-9.2,.0+.2+Math.floor(i/4)*.36,-7.2+(i%4)*.42,.2,.36,.2,[0x9a6a3e,0xb0804e,0x8a5c34][i%3],0);R.kasten(-9.2,-6.6,.7,1.9,0);
  {const w=weRad(g,-8.1,1.1,-9.1,1.05);w.rotation.x=.2;const w2=weRad(g,-.5,1.1,-8.75,1.05,0xe0b040);w2.rotation.x=.25;weKiste(g,1.8,0,-9.4,1.1,.3);weFass(g,3.1,-9.3,.95);R.kasten(2.4,-9.3,2.6,1.2,0);R.kasten(-.5,-8.9,2.2,.6,0)}
  for(let i=0;i<2;i++){const n=henneM(g);n.position.set(-3.6-i*1.6,0,-10+i*.5);n.rotation.y=i*2.2+.4;leben(n)}
  waRand(R,13)}
function waEimer(R,x,z){const e=grp(x,0,z,R.g);cyl(.36,.6,0x8a8a90,0,.3,0,e,true);cyl(.31,.04,0x78b0c8,0,.6,0,e);R.k(x,z,.45)}

/* ---------- Planwagen-Kreis: sechs Wagen, Feuer mit Topf am Dreibein, Geige, Flicken, Butterfass, Ochsen, Wäsche ---------- */
function ortPlanwagen(){const R=rahmen('Planwagen-Kreis mit Lagerfeuer'),g=R.g;waBoden(R,14,[0xc4b068,0xcdb974,0xb8a65c,0xd2b87c],36,5.6);R.sch(0,-1,6.6,0xc8a468,.095);
  for(let i=0;i<34;i++){const a=i*2.4,q=6.6+(i%5)*.5,x=Math.cos(a)*q,z=Math.sin(a)*q-.6;if(z>4)continue;const p=R.P(x,z);if(Math.hypot(x,z)<8.6)svGras(p[0],p[1],.7+(i%3)*.15)}
  [56,104,154,206,256,304].forEach((w,i)=>{const a=w*Math.PI/180,x=Math.sin(a)*10.8,z=Math.cos(a)*10.8,v=wePlanwagen(g,{k:i});v.position.set(x,0,z);v.rotation.y=a;R.kasten(x,z,5.8,3,a);const c=Math.cos(a),s=Math.sin(a);R.kasten(x+4.1*c,z-4.1*s,2.6,.4,a);
    /* hinten: Laterne, Eimer und buntes Flicken auf der Plane; innen Werkzeugkiste */
    box(.06,.5,.06,WEF.eisen,-2.7,2.5,.6,v);foLeucht(v,gSph,0xffe6a0,-2.72,2.15,.6,.14,.2,.14);box(.6,.5,1.6,WEF.holz,-2.75,1.6,-.1,v);if(i%2){cyl(.26,.44,0x8a8a90,-2.75,1.05,-.6,v);}const f=box(.62,.5,.05,WEB[(i*3+1)%8],-.6+(i%3)*.7,3.3,i%2?-.98:.98,v);f.rotation.x=(i%2?1:-1)*.42});
  /* Feuer mit Dreibein und Topf */
  {const p=R.P(0,-1.5);feuer(p[0],p[1],.9);[[0,1.5],[1.3,-.75],[-1.3,-.75]].forEach(q=>deStab(g,[q[0],0,-1.5+q[1]],[-q[0]*.06,3.5,-1.5-q[1]*.06],.07,WEF.holzD));cyl(.025,1.2,WEF.eisen,0,2.9,-1.5,g);const t=grp(0,1.75,-1.5,g);sph(.56,0x2a2a2e,0,0,0,t,1,.78,1);cyl(.52,.12,0x3a3a40,0,.36,0,t,true);cyl(.44,.06,0xc8702a,0,.41,0,t);for(let i=0;i<5;i++)sph(.09,[0xf08a30,0xf2d060,0x6aa040][i%3],Math.cos(i*1.3)*.24,.45,Math.sin(i*1.3)*.24,t);const b=waRing(t,.5,.05,WEF.eisen,0,.45,0);b.scale.y=.9;
    const D=[0,1,2,3].map(i=>sph(.2,0xffffff,0,0,0,t));bewegt(t,z=>{t.rotation.z=Math.sin(z*1.3)*.05});D.forEach((d,i)=>bewegt(d,z=>{const f=(z*.5+i*.25)%1;d.position.set(Math.sin(z+i)*.12,.6+f*1.3,0);d.scale.setScalar(.1+.16*Math.sin(f*3.1))}))}
  {const m=weR(R,-1.95,-.9,Math.PI/2,3,{frau:true,haube:0,hut:0,haut:0x8c5c3e,hr:0x1a1410,j:0xc0392b,rock:0x3a5a7a});weHand(m,'ar',f=>{const s=cyl(.04,.95,WEF.holzH,0,-.22,-.45,f);s.rotation.x=.977});bewegt(m.ar,t=>{m.ar.rotation.x=-1.95+Math.sin(t*2.6)*.08;m.ar.rotation.z=Math.cos(t*2.6)*.12})}
  /* Geigenspieler auf dem Baumstamm, ein Kind hört zu */
  {const c=cyl(.42,4.2,0x8a5c34,.6,.42,-6.3,g,true);c.rotation.z=Math.PI/2;[-1,1].forEach(s=>{const d=cyl(.38,.06,0xd8b078,.6+s*2.1,.42,-6.3,g);d.rotation.z=Math.PI/2});R.kasten(.6,-6.2,4.3,1.3,0);
    const m=weMensch(-.2,-6.3,0,2,{frau:false,sitzt:1,y:.84,hut:1,weste:1,hr:0x8a8a88,bart:1,bartf:0xe8e4dc},g);m.al.rotation.x=-1.45;m.al.rotation.z=.12;m.ar.rotation.x=-1.25;
    const v=grp(-.22,1.66,.5,m.g);v.rotation.set(-.12,.22+Math.PI,0);const F=0xa84e20;sph(.2,F,0,0,.16,v,1,.3,1.1);sph(.16,F,0,0,-.14,v,1,.32,1);box(.08,.05,.62,0x2a1a12,0,.05,-.46,v);sph(.06,0x2a1a12,0,.05,-.78,v);[-.03,.03].forEach(x=>box(.012,.012,.8,0xf0e8d8,x,.085,-.25,v));
    const bo=grp(.15,1.8,.55,m.g);const st=box(1.25,.03,.03,0x6a3a1c,0,0,0,bo);box(1.15,.012,.05,0xfaf6ea,0,-.05,0,bo);bo.rotation.y=.18;bewegt(bo,t=>{bo.position.x=.15+Math.sin(t*5)*.28});bewegt(m.ar,t=>{m.ar.rotation.x=-1.4;m.ar.rotation.z=.1+Math.sin(t*5)*.22});bewegt(m.kopf,t=>{m.kopf.rotation.z=-.12+Math.sin(t*2.5)*.06});
    const k=weMensch(1.7,-6.3,-.5,9,{kind:1,sitzt:1,y:.84,hut:0},g);armSchwung(k,'ar',1.2,.3,5,0);armSchwung(k,'al',1.2,.3,5,3.1)}
  /* Flicken: Decke aus bunten Stücken */
  {const q=grp(-4.6,0,-4.3,g);q.rotation.y=.75;weBank(q,0,0,0,2.4);const m=weMensch(0,0,0,1,{frau:true,sitzt:1,y:.67,haube:1,hut:0,rock:0x6a4a7a},q);const d=grp(0,1.42,.8,q);d.rotation.x=.06;for(let i=0;i<6;i++)for(let j=0;j<4;j++)box(.34,.07,.34,WEB[(i*3+j*5)%8],-.85+i*.34,0,-.35+j*.34,d);for(let i=0;i<6;i++)for(let j=0;j<2;j++){box(.34,.34,.06,WEB[(i*5+j*3+2)%8],-.85+i*.34,-.2-j*.34,.87,d)}m.al.rotation.x=-1.25;armSchwung(m,'ar',1.5,.22,3,0);korb(1.6,.4,0xd8402e,q);{const p=.75;R.kasten(-4.3,-4,2.6,2,p)}}
  /* Butterfass: Stange geht auf und ab */
  {const q=grp(5.4,0,1.6,g);q.rotation.y=-.9;mesh(bwGeo('waButter',()=>new THREE.CylinderGeometry(.7,1,1,12)),WEF.holzH,0,.75,.95,.46,1.5,.46,q,true);[.3,.8,1.25].forEach(y=>cyl(.485-y*.09,.07,WEF.eisen,0,y,.95,q));cyl(.36,.08,WEF.holz,0,1.53,.95,q);const s=grp(0,0,.95,q);cyl(.05,2,WEF.holzD,0,2.1,0,s);box(.5,.08,.08,WEF.holzD,0,2.7,0,s);const m=weMensch(0,0,0,10,{frau:false,hut:1,haut:0xd8a07a,hr:0x1a1410},q);bewegt(s,t=>{s.position.y=Math.sin(t*3.2)*.28});['al','ar'].forEach((a,i)=>bewegt(m[a],t=>{m[a].rotation.x=-1.75-Math.sin(t*3.2)*.26;m[a].rotation.z=i?-.32:.32}));R.k(5.4,1.6,.65);R.k(4.66,2.2,.6);
    const t=tischL(g,6.9,3.6,1.6,1,WEF.holz,-.9);sph(.24,0xf6dc7a,-.3,1.1,0,t,1.4,.6,1);cyl(.24,.1,0xf0ece0,-.3,1.04,0,t);cyl(.16,.5,0x8a9ab0,.4,1.26,.1,t);R.kasten(6.9,3.6,1.7,1.1,-.9)}
  /* zwei Ochsen im Joch fressen Heu */
  {const q=grp(5.2,0,-4.2,g);q.rotation.y=-1.1;[-.8,.8].forEach((z,i)=>{const o=weRind(q,{k:i?3:1,kalb:1});o.position.set(0,0,z);leben(o)});const j=cyl(.14,2.7,WEF.holz,1.35,2.25,0,q,true);j.rotation.x=Math.PI/2;[-.8,.8].forEach(z=>{const b=waRing(q,.42,.12,WEF.holzD,1.35,1.95,z);b.rotation.y=Math.PI/2});sph(.9,0xe0c060,3.1,.25,0,q,.8,.45,1.5);R.kasten(5.3,-4,4.4,2.9,-1.1)}
  /* Wäscheleine und Waschzuber links */
  {const q=grp(-7.2,0,-1.6,g);[-2.6,2.6].forEach(z=>{cyl(.1,3,WEF.holzD,0,1.5,z,q,true);R.k(-7.2,-1.6+z,.25)});box(.04,.04,5.2,0xe8e0d0,0,2.85,0,q);for(let i=0;i<6;i++){const t=grp(0,2.85,-2.05+i*.82,q);if(i%3===1){box(.05,1,.3,0x3a5a8a,0,-.55,-.18,t);box(.05,1,.3,0x3a5a8a,0,-.55,.18,t);box(.06,.25,.66,0x3a5a8a,0,-.14,0,t)}else if(i%3===2){box(.05,.85,.5,[0xc0392b,0xd8a030][i>3?1:0],0,-.45,0,t);[-1,1].forEach(s=>{const a=box(.05,.5,.2,[0xc0392b,0xd8a030][i>3?1:0],0,-.22,s*.32,t);a.rotation.x=-s*.6})}else box(.05,1.15,.74,[0xf6f2ea,0xb0c8d8][i>2?1:0],0,-.6,0,t);bewegt(t,z=>{t.rotation.z=Math.sin(z*1.7+i*.8)*.17})}}
  {const q=grp(-5.9,0,2.4,g);cyl(.75,.7,WEF.holz,0,.35,0,q,true);[.18,.55].forEach(y=>cyl(.77,.07,WEF.eisen,0,y,0,q));cyl(.66,.05,0xb8dcec,0,.69,0,q);for(let i=0;i<7;i++)sph(.17,0xffffff,Math.cos(i*2.4)*.4,.74,Math.sin(i*2.4)*.4,q,1,.6,1);const b=box(.6,.9,.08,WEF.holzH,0,.95,-.35,q);b.rotation.x=-.3;for(let i=0;i<5;i++)box(.46,.04,.12,0xb8bcc4,0,.75+i*.11,-.32-i*.03,q).rotation.x=-.3;R.k(-5.9,2.4,.8);korb(1.4,.5,0xf6f2ea,q)}
  /* Kinder spielen Fangen vor dem Feuer */
  {const P=[];for(let i=0;i<18;i++){const a=i/18*6.283;P.push([Math.cos(a)*3.1,3.6+Math.sin(a)*1.35])}weLaeufer(R,P,2.1,0,5,{kind:1,hut:0,frau:true,hose:1,haube:0,j:0xd8a030});const b=weLaeufer(R,P,2.1,3.2,6,{kind:1,hut:1,frau:false,haut:0x6a4430,hr:0x1a1410});b.al.rotation.x=b.ar.rotation.x=-1.4;}
  /* Vorräte: Mehlsäcke, Kiste mit Geschirr, Schlafrollen */
  waSack(g,2.9,0,-7.6,.8,.2).children.slice(4).forEach(o=>{o.visible=false});weFass(g,-2.9,-7.1,.95);weKiste(g,-4,0,-7,1,.3);R.kasten(-3.4,-7.1,2.2,1.1,0);R.k(2.9,-7.6,.5);
  [[-3.3,1.1,0xc0392b],[-3.2,.2,0x2f6f9f]].forEach(p=>{const r=cyl(.3,1.2,p[2],p[0]-1.2,.36,p[1],g,true);r.rotation.z=Math.PI/2;[-.35,.35].forEach(x=>{const s=cyl(.315,.07,WEF.leder,p[0]-1.2+x,.36,p[1],g);s.rotation.z=Math.PI/2})});R.kasten(-4.45,.65,1.3,1.6,0);
  /* vorn: Brennholz, Ersatzrad mit Werkzeug, Eimer, Gras und Blumen */
  for(let i=0;i<4;i++)for(let j=0;j<4-i;j++){const c=cyl(.21,1.7,[0x9a6a3e,0xb0804e,0x8a5c34][(i+j)%3],-4.9,.23+i*.36,6.4+j*.43+i*.21,g,true);c.rotation.z=Math.PI/2;const e=cyl(.15,1.73,0xe0bc84,-4.9,.23+i*.36,6.4+j*.43+i*.21,g);e.rotation.z=Math.PI/2}R.kasten(-4.9,7.05,1.9,1.9,0);
  {const q=grp(5.4,0,8.9,g);q.rotation.y=-.4;weKiste(q,0,0,-.5,1.2,0);const w=weRad(q,0,1,.45,.98);w.rotation.x=-.28;weKiste(q,1.5,0,.1,.8,.3,0x8a5a32);const h=cyl(.05,.8,WEF.holzH,1.5,.75,.1,q);h.rotation.z=1.4;box(.2,.2,.34,WEF.eisen,1.1,.82,.1,q);R.kasten(5.8,9,3,1.9,-.4)}
  for(let i=0;i<26;i++){const x=(i%2?1:-1)*(3.6+(i*7%9)*.72),z=7+(i*5%11)*.55;if(Math.hypot(x,z)>13.2)continue;const p=R.P(x,z);if(wegAbstand(p[0],p[1])<.8)continue;svGras(p[0],p[1],.7+(i%4)*.15);if(i%3===0){blumeI(p[0]+.4,p[1]+.2,[1,0,3,4][i%4]);blumeI(p[0]-.3,p[1]+.4,[1,0,3,4][i%4])}}
  waRand(R,14)}

/* ---------- Aussichtsfelsen: roter Schichtfels, Holztreppe, Plattform, Fernrohre, Geologin, Adlerhorst, Steinmännchen ---------- */
function waFelsGeo(k){return bwGeo('waFels'+k,()=>{const q=new THREE.CylinderGeometry(.97,1,1,18,1),p=q.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),r=Math.hypot(x,z);if(r<.1)continue;const a=Math.round(Math.atan2(z,x)/6.28319*18+18)%18,f=1+[.04,-.06,.05,.09,-.03,-.08,.02,.07,-.05,.06,.1,-.04,-.07,.03,.08,-.06,.01,-.05][(a+k*5)%18];p.setX(i,x*f);p.setZ(i,z*f)}const n=q.toNonIndexed();n.computeVertexNormals();return n})}
/* Fernrohr auf Dreibein, Blick nach +z, Okular hinten in Höhe h; schwenkt langsam */
function waFernrohr(par,x,y,z,h,ph){const g=grp(x,y,z,par);[0,2.1,4.2].forEach(a=>deStab(g,[Math.sin(a)*.62,0,Math.cos(a)*.62],[0,h-.12,0],.05,WEF.holzD));sph(.13,WEF.eisen,0,h-.1,0,g);const k=grp(0,h,0,g);const R=(r,l,z0,c)=>{const q=cyl(r,l,c,0,(z0)*.1,z0,k,true);q.rotation.x=Math.PI/2-.1;return q};R(.2,.95,.55,WEF.messing);R(.16,.8,-.15,0x8a4a26);R(.11,.4,-.68,WEF.messing);R(.24,.12,1.02,0x8a6020);R(.14,.1,-.9,0x2a2420);const l=R(.2,.02,1.09,0x9ad0e8);k.userData.fahrt=1;bewegt(k,t=>{k.rotation.y=Math.sin(t*.6+ph)*.09});return g}
function waMann(R,x,z,s){const c=[0xb4623c,0xd08a58,0x9c5034,0xc8a080,0xb86a42,0xd89a68,0xa4573a];let y=0;[.62,.52,.46,.36,.3,.2,.14].forEach((r,i)=>{const h=(.34-i*.02)*s;R.i('kant',x+Math.sin(i*2.1)*.06*s,y+h*.5,z+Math.cos(i*1.7)*.05*s,r*s,h*.62,r*s*.85,c[i],i*.8);y+=h*.94});R.k(x,z,.6*s)}
function waAmmonit(par,x,y,z,r,col){const g=grp(x,y,z,par);waRing(g,r*.78,.26,col,0,0,0).scale.z=r*.5;waRing(g,r*.36,.26,dk(col,1.15),.04*r,0,.02).scale.z=r*.45;sph(r*.16,dk(col,.8),.04*r,0,.03,g,1,1,.6);for(let i=0;i<14;i++){const a=i*.449;const b=box(r*.34,r*.05,.05,dk(col,.72),Math.cos(a)*r*.8,Math.sin(a)*r*.8,r*.11,g);b.rotation.z=a}return g}
function ortAussicht(){const R=rahmen('Aussichtsfelsen mit Fernrohr'),g=R.g;waBoden(R,12,[0xd09468,0xd8a278,0xc68656,0xe0b088],30,3.6);
  const FX=-1.8,FZ=-4.6,H=6.2;
  /* Schichten: unten dunkel, dazwischen helle und violette Bänder, oben hart und hell */
  {const S=[[1.06,.9,0x8e4a30],[1.0,.55,0xc8805a],[1.03,.85,0xb4623c],[.95,.35,0xe8d0a8],[.97,.8,0xa4573a],[.91,.4,0x8a5a6a],[.94,.8,0xc67448],[.88,.35,0xf0dcb4],[.93,.75,0xb4623c],[.96,.45,0xd89a68]];let y=0;S.forEach((s,i)=>{const m=mesh(waFelsGeo(i%3),s[2],FX,y+s[1]/2,FZ,6*s[0],s[1]+.02,4.1*s[0],g,true);m.receiveShadow=true;y+=s[1]});
    [[-4.3,3.7],[-1.8,3.9],[.8,3.7]].forEach(q=>R.k(q[0],FZ,q[1]));
    /* abgebrochene Blöcke und Büsche am Fuß ringsum */
    for(let i=0;i<18;i++){const a=i*.349+.1,x=FX+Math.cos(a)*6.5,z=FZ+Math.sin(a)*4.7;if(x>4&&z>-7||Math.hypot(x,z)>11.2)continue;if(i%3===1&&z<-3)R.i('sph',x,.4,z,.7,.5,.6,[0x9aa884,0x8a9a78][i%2],0);else R.i('kant',x,.28,z,.55+(i%3)*.14,.42,.5,[0xb4623c,0xd08a58,0x9c5034][i%3],i)}
    /* Pflanzen in den Felsspalten */
    [[-5.6,3,-1.25],[2.2,4.1,-1.6],[-3.4,4.9,-.95]].forEach((q,i)=>{for(let j=0;j<5;j++)R.i('con',q[0]+(j-2)*.13,q[1]+.2,q[2],.09,.5+(j%2)*.2,.09,[0x8aa05a,0xa0b060][j%2],0)})}
  /* Plattform oben mit Geländer */
  {const q=grp(-.4,H,FZ,g);box(7.4,.16,4.2,WEF.holz,0,.1,0,q,true);for(let i=0;i<10;i++)box(.68,.05,4.2,i%2?WEF.holzH:0xb88a56,-3.33+i*.74,.2,0,q);const ge=(a,b)=>{const n=Math.max(1,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/1.5));for(let i=0;i<=n;i++)box(.15,1.25,.15,WEF.holzD,a[0]+(b[0]-a[0])*i/n,.8,a[1]+(b[1]-a[1])*i/n,q,true);[.75,1.4].forEach(y=>deStab(q,[a[0],y,a[1]],[b[0],y,b[1]],.06,WEF.holzD))};ge([-3.6,2],[3.6,2]);ge([-3.6,-2],[3.6,-2]);ge([-3.6,-2],[-3.6,2]);ge([3.6,.55],[3.6,2]);ge([3.6,-2],[3.6,-1.2]);
    const v=weMensch(-1.4,-.35,0,11,{frau:true,haube:0,hut:1,hose:1,j:0x4a8a4a,haut:0xd8a07a,hr:0x1a1410},q);v.g.position.y=.22;v.ar.rotation.x=-1.9;v.ar.rotation.z=-.2;waFernrohr(q,-1.4,.22,1.15,2.68,0);const w=weMensch(1.5,.9,-.1,4,{frau:false,hut:1,weste:1},q);w.g.position.y=.22;armSchwung(w,'ar',2.4,.4,3,0);
    cyl(.07,3.6,WEF.creme,3.5,1.9,-1.9,q,true);const f=grp(3.5,3.3,-1.9,q);mesh(bwGeo('waWimpel',()=>{const s=new THREE.Shape();s.moveTo(0,.45);s.lineTo(1.7,0);s.lineTo(0,-.45);s.closePath();return new THREE.ExtrudeGeometry(s,{depth:.04,bevelEnabled:false})}),0xd8a030,0,0,0,1,1,1,f);bewegt(f,t=>{f.rotation.y=Math.sin(t*2)*.4-.2})}
  /* Holztreppe in zwei Läufen mit Podest */
  {const lauf=(x0,z0,y0,x1,z1,y1,n,ohne)=>{const L=Math.hypot(x1-x0,z1-z0),ux=(x1-x0)/L,uz=(z1-z0)/L,ry=Math.atan2(-uz,ux),nx=-uz,nz=ux;for(let i=0;i<n;i++){const f=(i+.5)/n;const s=box(L/n+.08,.1,1.7,i%2?WEF.holzH:0xb88a56,x0+(x1-x0)*f,y0+(y1-y0)*(i+1)/n,z0+(z1-z0)*f,g,true);s.rotation.y=ry}
      [-1,1].forEach(s=>{const a=.9*s,A=[x0+nx*a,y0,z0+nz*a],B=[x1+nx*a,y1,z1+nz*a];deStab(g,[A[0],A[1]+.05,A[2]],[B[0],B[1]-.05,B[2]],.11,WEF.holzD).castShadow=true;deStab(g,[A[0],A[1]+1.5,A[2]],[B[0],B[1]+1.4,B[2]],.06,WEF.holzD);const m=Math.round(L/1.4);for(let i=0;i<=m;i++){const f=i/m,y=y0+(y1-y0)*f;box(.13,1.5,.13,WEF.holzD,A[0]+(B[0]-A[0])*f,y+.72,A[2]+(B[2]-A[2])*f,g)}})};
    lauf(8.6,3,0,8.6,-3.8,3.1,11);lauf(7.7,-4.75,3.1,3.3,-4.75,H+.2,9);box(2.1,.14,2.1,WEF.holz,8.7,3.1,-4.8,g,true);
    /* Podest-Pfosten, Streben, Geländer außen */
    [[7.8,-5.7],[9.6,-5.7],[9.6,-3.9],[7.8,-3.9]].forEach(p=>cyl(.13,3.1,WEF.holzD,p[0],1.55,p[1],g,true));[[9.6,-5.7],[9.6,-3.9],[7.8,-5.7]].forEach(p=>box(.14,1.5,.14,WEF.holzD,p[0],3.9,p[1],g));deStab(g,[7.8,4.55,-5.7],[9.6,4.55,-5.7],.06,WEF.holzD);deStab(g,[9.6,4.55,-5.7],[9.6,4.55,-3.9],.06,WEF.holzD);deStab(g,[9.6,.2,-5.7],[9.6,2.9,-3.9],.07,WEF.holz);deStab(g,[7.8,.2,-5.7],[9.6,2.9,-5.7],.07,WEF.holz);[[7.7,0,1.55],[9.5,0,1.55],[5.9,-5.65,4.4],[5.9,-3.85,4.4]].forEach(p=>cyl(.11,p[2],WEF.holzD,p[0],p[2]/2,p[1],g,true));
    R.kasten(8.6,1.6,2,3.2,0);R.kasten(8.6,-1.6,2,3.2,0);R.kasten(8.7,-4.6,2.2,2.6,0);R.kasten(5.7,-4.75,4,2,0);
    /* Seil vor der untersten Stufe: oben ist es gerade voll */
    const s=grp(0,0,3.5,g);[7.75,9.45].forEach(x=>{cyl(.1,1.4,WEF.creme,x,.7,0,s,true);sph(.14,WEF.messing,x,1.45,0,s)});for(let i=0;i<6;i++){const y=i=>1.15-Math.sin(i/6*Math.PI)*.35;deStab(s,[7.75+i*.2833,y(i),0],[7.75+(i+1)*.2833,y(i+1),0],.05,0xc0392b)}R.kasten(8.6,3.5,2,.3,0);
    const m=weMensch(8.6,-.2,0,7,{frau:true,hose:1,haube:1,hut:0,j:0xb86a5a},g);m.g.position.y=1.83;m.g.rotation.y=Math.PI;m.bl.rotation.x=-.45;m.ar.rotation.x=-.8}
  /* Fernrohre unten auf der Bodenplattform */
  {const q=grp(-6.2,0,5,g);q.rotation.y=-.25;box(5,.14,3.8,WEF.holzD,0,.07,0,q);for(let i=0;i<7;i++)box(.66,.05,3.8,i%2?WEF.holzH:0xb88a56,-2.13+i*.71,.16,0,q);const P=(a,b)=>{const c=Math.cos(-.25),s=Math.sin(-.25);return[-6.2+a*c+b*s,5-a*s+b*c]};
    waFernrohr(q,-1.1,.18,.95,2.68,1);const v=weMensch(-1.1,-.6,0,8,{frau:false,hut:1,haut:0x6a4430,hr:0x1a1410,j:0x2f6f9f},q);v.g.position.y=.18;v.ar.rotation.x=-1.95;v.ar.rotation.z=-.2;waFernrohr(q,1.2,.18,.95,2.12,3);const k=weMensch(1.2,-.55,0,3,{kind:1,frau:true,haube:0,hut:0,j:0xc0392b},q);k.g.position.y=.18;k.ar.rotation.x=-1.95;k.ar.rotation.z=-.2;[[-1.1,.95,.6],[1.2,.95,.6],[-1.1,-.6,.6],[1.2,-.55,.5]].forEach(a=>{const p=P(a[0],a[1]);R.k(p[0],p[1],a[2])})}
  /* Geologin zeigt mit dem Stab auf die Schichten, Kind schaut zu, Tisch mit Gesteinsproben und Schichtbild */
  {const m=weR(R,3.2,.9,-2.6,1,{frau:true,hose:1,hut:1,haube:0,weste:0x5a6a4a,j:0xf0e4c8,haut:0xc89468,hr:0x1a1410});weHand(m,'ar',f=>{const s=cyl(.04,2.2,WEF.holzH,0,-.9,0,f);sph(.07,0xc0392b,0,-2,0,f)});armSchwung(m,'ar',1.85,.2,1.4,0);const r=box(.6,.7,.34,WEF.leder,0,1.35,-.38,m.g,true);weR(R,4.6,.2,-2.3,6,{kind:1,hut:1});
    const t=tischL(g,5.2,4.6,2.8,1.2,WEF.holz,-.25);[[0xb4623c,.24],[0xf0dcb4,.2],[0x8a5a6a,.22],[0x4a4a50,.2]].forEach((c,i)=>{mesh(gBox,WEF.creme,-1.02+i*.68,1.03,.12,.56,.05,.6,t);const q=new THREE.Mesh(bwGeo('waBrocken',()=>new THREE.DodecahedronGeometry(1,0)),mat(c[0]));q.position.set(-1.02+i*.68,1.2,.12);q.scale.set(c[1],c[1]*.8,c[1]);t.add(q)});{const l=grp(.95,1.06,-.3,t);const r2=waRing(l,.2,.15,WEF.messing,0,.06,0);r2.rotation.x=Math.PI/2;const gr=cyl(.04,.4,WEF.holzD,.4,.06,0,l);gr.rotation.z=Math.PI/2}R.kasten(5.2,4.6,2.9,1.3,-.25);
    /* Schichtbild: dieselben Bänder wie am Felsen */
    const b=grp(5.6,0,7,g);b.rotation.y=-.45;[-1.1,1.1].forEach(x=>cyl(.1,3.3,WEF.holzD,x,1.65,0,b,true));box(2.5,2.3,.12,WEF.holz,0,2.1,0,b,true);[0x8e4a30,0xc8805a,0xb4623c,0xe8d0a8,0x8a5a6a,0xc67448,0xf0dcb4,0xd89a68].forEach((c,i)=>box(2.2,.25,.16,c,0,1.24+i*.25,0,b));waAmmonit(b,-.5,1.75,.1,.26,0xf4e4c0);waAmmonit(b,.6,2.25,.1,.18,0x9c5034);box(2.8,.12,.6,0x8a4a3a,0,3.32,.05,b).rotation.x=.14;R.kasten(5.6,7,2.6,.4,-.45)}
  /* Platte mit großem Ammoniten, auf der eine Eidechse läuft */
  {const q=grp(-2.2,0,.75,g);const s=new THREE.Mesh(waFelsGeo(1),mat(0xe0c498));s.scale.set(1.35,.4,1.15);s.position.set(0,.95,0);s.rotation.x=1.05;s.castShadow=true;q.add(s);const a=grp(0,1.08,.14,q);a.rotation.x=-.52;waAmmonit(a,0,-.1,.12,.72,0xb08458);[[-1,.2],[1.05,.1],[.2,.75]].forEach((p,i)=>{const b=new THREE.Mesh(bwGeo('waBrocken',()=>new THREE.DodecahedronGeometry(1,0)),mat([0xb4623c,0xd08a58,0x9c5034][i]));b.position.set(p[0],.22,p[1]);b.scale.set(.5,.34,.4);q.add(b)});R.k(-2.2,.85,1.35)}
  {const p=R.P(-9.4,.6);weFels(p[0],p[1],1.15);const e=eidechse(0,0,0,0,g);e.scale.setScalar(1);e.position.set(-9.4,1.33,.6);bewegt(e,t=>{const u=Math.sin(t*.9);e.position.x=-9.4+u*.35;e.rotation.y=.3+Math.sin(t*.45)*1.2;e.position.y=1.33+Math.max(0,Math.sin(t*5))*.05});const e2=eidechse(-8.5,.14,2.2,2.2,g);e2.scale.setScalar(.85);bewegt(e2,t=>{e2.rotation.y=2.2+Math.sin(t*1.5)*.35})}
  /* Felsnadel mit Adlerhorst und Jungen, Altvogel kreist */
  {const p=R.P(-8.1,-6);weTurm(p[0],p[1],1.6,8.4);const q=grp(-8.1,8.7,-6,g);for(let i=0;i<22;i++){const a=i*.2856*2+.3,y=.12+(i%3)*.2;const s=box(1.7,.1,.1,[0x7a5a3a,0x9a7a52,0x5a4028][i%3],Math.cos(a)*1.0,y,Math.sin(a)*1.0,q);s.rotation.y=-a+Math.PI/2+(i%2?.25:-.25)}cyl(.95,.2,0xb89a6a,0,.22,0,q);
    [[-.3,.2],[.4,0]].forEach((c,i)=>{const k=grp(c[0],.4,c[1],q);sph(.36,0xd8d4cc,0,.12,0,k,1,1.1,1);sph(.27,0xe8e4dc,0,.58,.08,k);cone(.1,.24,0x4a4a50,0,.55,.38,k).rotation.x=1.6;[-1,1].forEach(s=>{sph(.05,0x111111,s*.14,.64,.28,k);sph(.18,0xc0bab0,s*.32,.12,0,k,.5,1.1,1)});bewegt(k,t=>{k.position.y=.4+Math.max(0,Math.sin(t*3+i*1.6))*.16;k.rotation.y=Math.sin(t*.8+i*2)*.5})});weAdlerFlug(R.P(-4,-3)[0],R.P(-4,-3)[1],8.5,12.5,0,.42)}
  /* Felsbrocken und Gras an der Nadel und oben auf dem Felsen */
  for(let i=0;i<9;i++){const a=i*2.4;R.i('kant',-8.1+Math.cos(a)*1.5,1.2+i*.78,-6+Math.sin(a)*1.4,.6,.34,.5,[0xd08a58,0x9c5034,0xc67448][i%3],i)}
  [[-5.8,-3.2],[-6.2,-5.4],[-4.9,-6.9],[-5.2,-4.4]].forEach((p,i)=>{for(let j=0;j<4;j++)R.i('con',p[0]+(j%2)*.22,6.5,p[1]+(j>>1)*.2,.09,.6+(j%3)*.12,.09,[0xb8a860,0x9aa05a][j%2],0);if(i%2===0)R.i('kant',p[0]-.5,6.34,p[1]+.5,.4,.28,.36,0xc67448,i)});
  waMann(R,6.9,9,1.25);waMann(R,-10.2,3.6,1);waMann(R,-3.4,9.6,1.1);waMann(R,10.6,4.6,.9);
  [[10.4,-.6,.8],[-10.6,-2.4,.75]].forEach(p=>{const q=R.P(p[0],p[1]);weFeige(q[0],q[1],p[2])});{const q=R.P(6.6,-8.8);weSaguaro(q[0],q[1],.9);const a=R.P(3.9,-9.8);weAgave(a[0],a[1],.8)}
  waRand(R,12)}
function etappeAN(){[['Postkutschen-Station',ortPostkutsche],['Planwagen-Kreis',ortPlanwagen],['Aussichtsfelsen',ortAussicht]].forEach(o=>{try{o[1]()}catch(e){console.error('AN '+o[0],e)}})}
/* ---------- Teil eb.js ---------- */
/* ==================== Gebiet Eisenbahn (5 Orte, Kürzel eb) ==================== */
/* Lokale Koordinaten je Ort: +z zeigt zum Eingang. Spurweite wie bei der großen Bahnstrecke (Schienen bei -.86 und .86), Schienenoberkante .44. */
const EBF={schotter:0xa89478,schotterH:0xc0ac8c,schwelle:0x6a4a34,schiene:0xb4b0aa,rot:0xa83a2c,gruen:0x3f7a5a,gelb:0xd8a030,ziegel:0xa05a44,wasser:0x8ac4dc,seil:0xe8d8b0};
/* Bodenfläche in einem Stück über den Bodenflecken der Landschaft, mit Aussparung für den Zugangsweg */
function ebFlach(R,r,col){const m=mesh(bwGeo('ebFlach'+r,()=>{const q=new THREE.Shape(),w=Math.asin(2.9/r),n=40;const e=-(r+.15)*.45+.15;q.moveTo(-2.3,e);q.lineTo(2.3,e);for(let i=0;i<=n;i++){const a=w+(6.28318-2*w)*i/n;q.lineTo(Math.sin(a)*r,-Math.cos(a)*r)}q.closePath();const c=new THREE.ShapeGeometry(q);c.rotateX(-Math.PI/2);return c}),col,0,.068,0,1,1,1,R.g);m.receiveShadow=true;return m}
function ebBoden(R,r,c1,c2,c3,ohne){R.sch(0,0,r,c1,.04);/* zweite Schicht über den Bodenflecken der Landschaft, der Weg bleibt frei */ebFlach(R,r-.15,c1);for(let i=0;i<30;i++){const a=i*2.4,q=Math.sqrt(i/30)*(r-1);if(ohne&&ohne(Math.cos(a)*q,Math.sin(a)*q))continue;R.i('rund',Math.cos(a)*q,.09,Math.sin(a)*q,.75+(i%3)*.3,.05,.55,i%2?c2:c3,i)}}
/* Rand aus Gras, Salbei, Steinen und Blumen; ohne Weg, Gleis und frei zu haltende Stellen */
function ebRand(R,r,ohne){for(let i=0;i<34;i++){const a=i/34*6.283+.1,q=r-.5+(i*7%5)*.2,x=Math.cos(a)*q,z=Math.sin(a)*q;if(z>r*.45&&Math.abs(x)<4.4||ohne&&ohne(x,z))continue;const p=R.P(x,z);if(wegAbstand(p[0],p[1])<1||glAbst(p[0],p[1])<4)continue;const k=i%6;if(k===0)weSalbei(p[0],p[1],.75);else if(k===3){R.i('kant',x,.25,z,.6,.45,.5,[0xb0886a,0x9a8878][i%2],i);svGras(p[0]+.6,p[1],1)}else{svGras(p[0],p[1],1.2);svGras(p[0]+.5,p[1]+.4,1);if(k===2)blumeI(p[0]-.4,p[1]+.3,i)}}}
/* Gleisstück: Punkte P (lokal, x und z); o.schotter Breite, o.schwellen [von,bis] und o.schienen [von,bis] als Anteil der Länge, o.nur Schiene -1 oder 1 bis o.nurBis */
function ebGleis(R,P,o){o=o||{};const S=[0];for(let i=1;i<P.length;i++)S.push(S[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));const L=S[S.length-1],at=u=>{let i=1;while(i<S.length-1&&S[i]<u)i++;const a=P[i-1],b=P[i],l=S[i]-S[i-1]||1,f=(u-S[i-1])/l;return[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,Math.atan2(-(b[1]-a[1]),b[0]-a[0])]};
  const sw=o.schwellen||[0,1],si=o.schienen||[0,1];
  for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i],l=S[i]-S[i-1],r=Math.atan2(-(b[1]-a[1]),b[0]-a[0]),g=grp((a[0]+b[0])/2,0,(a[1]+b[1])/2,R.g);g.rotation.y=r;if(o.schotter!==0)box(l+.1,.1,3.5,EBF.schotter,0,.07+(i%2)*.004,0,g).receiveShadow=true;
    const u0=Math.max(S[i-1],si[0]*L),u1=Math.min(S[i],si[1]*L);[-1,1].forEach(s=>{const e=o.kurz===s?Math.min(u1,o.kurzBis*L):u1;if(e<=u0)return;const m=(u0+e)/2-(S[i-1]+S[i])/2;box(e-u0+.05,.2,.16,EBF.schiene,m,.34,s*.86,g);box(e-u0+.05,.05,.3,0x8a8680,m,.26,s*.86,g)})}
  for(let u=sw[0]*L+.4,k=0;u<sw[1]*L;u+=1.1,k++){const p=at(u);R.i('box',p[0],.17,p[1],.42,.14,2.8,k%3?EBF.schwelle:0x7a563a,p[2]);}
  if(o.schotter!==0)for(let u=.4,k=0;u<L;u+=.7,k++){const p=at(u),s=k%2?1:-1,q=1.55+(k%3)*.16;R.i('kant',p[0]+Math.sin(p[2])*s*q,.1,p[1]+Math.cos(p[2])*s*q,.2,.14,.17,[EBF.schotterH,0x9a8a74][k%2],k)}return{L,at}}
/* Reisekoffer, Schwellenstapel, Schienenstapel, Prellbock */
function ebKoffer(par,x,y,z,s,col,ry){const g=grp(x,y,z,par);g.rotation.y=ry||0;box(s,s*.62,s*.42,col,0,s*.31,0,g,true);[-.3,.3].forEach(q=>box(s*.09,s*.64,s*.45,0x3a2418,q*s,s*.31,0,g));box(s*.3,s*.07,s*.07,0x3a2418,0,s*.68,0,g);return g}
function ebSchwellen(R,x,z,ry,n){const g=grp(x,0,z,R.g);g.rotation.y=ry||0;for(let j=0;j<(n||4);j++)for(let i=0;i<4;i++){const b=j%2?box(.42,.28,2.6,i%2?EBF.schwelle:0x7a563a,-1+i*.66,.16+j*.29,0,g,true):box(2.6,.28,.42,i%2?EBF.schwelle:0x7a563a,0,.16+j*.29,-1+i*.66,g,true)}R.kasten(x,z,2.8,2.8,ry||0);return g}
function ebSchienenStapel(R,x,z,ry,l){const g=grp(x,0,z,R.g);g.rotation.y=ry||0;[-.3,.3].forEach(q=>box(.3,.22,2.2,EBF.schwelle,q*l,.11,0,g));for(let j=0;j<2;j++)for(let i=0;i<5-j;i++){box(l,.18,.14,j?0xa09c96:EBF.schiene,0,.36+j*.24,-.8+i*.4+j*.2,g,true);box(l,.05,.28,0x84807a,0,.26+j*.24,-.8+i*.4+j*.2,g)}R.kasten(x,z,l+.2,2.2,ry||0);return g}
function ebPrellbock(R,x,z,ry){const g=grp(x,0,z,R.g);g.rotation.y=ry||0;[-.86,.86].forEach(q=>{box(.34,1.7,.34,WEF.holzD,0,.85,q,g,true);deStab(g,[.9,.1,q],[.1,1.4,q],.13,WEF.holzD)});box(.4,.5,2.8,EBF.rot,-.14,1.35,0,g,true);[-1,0,1].forEach(q=>box(.06,.5,.34,WEF.creme,-.36,1.35,q*.86,g));R.kasten(x,z,1.4,2.8,ry||0);return g}
/* Werkzeug in der Hand: Hammer am langen Stiel, zeigt in Richtung des Arms */
function ebHammer(m){return weHand(m,'ar',f=>{cyl(.05,1.35,WEF.holzH,0,-.5,-.12,f);box(.2,.24,.62,0x4a4e58,0,-1.12,-.12,f)})}
/* flache Mütze der Bahnleute */
function ebMuetze(m,col){const h=grp(0,.3,0,m.kopf);cyl(.5,.24,col,0,.06,-.04,h);cyl(.54,.08,dk(col,.8),0,.2,-.04,h);box(.6,.06,.34,0x1e1e22,0,-.02,.5,h);box(.2,.12,.04,WEF.messing,0,.08,.47,h);return h}
/* Strohhut in Kegelform, wie ihn viele chinesische Bahnarbeiter gegen die Sonne trugen */
function ebStrohhut(m){const h=grp(0,.34,-.03,m.kopf);mesh(bwGeo('ebKegelhut',()=>new THREE.CylinderGeometry(.12,1,1,14)),0xd8bc78,0,.14,0,.84,.42,.84,h,true);cyl(.85,.03,0xb89a58,0,-.07,0,h);return h}
/* Flachwagen auf dem Gleis */
function ebFlachwagen(par,l,col){const g=grp(0,0,0,par);box(l,.26,2.3,col||0x7a4a2a,0,1.3,0,g,true);for(let i=0;i<Math.round(l/.55);i++)box(.5,.06,2.3,i%2?WEF.holzH:WEF.holz,-l/2+.3+i*.55,1.46,0,g);[-1,1].forEach(x=>{const a=cyl(.07,2,WEF.eisen,x*l*.3,.84,0,g);a.rotation.x=Math.PI/2;[-1,1].forEach(z=>{const r=cyl(.42,.14,0x4a4a50,x*l*.3,.86,z*.86,g,true);r.rotation.x=Math.PI/2;const n=cyl(.14,.2,WEF.messing,x*l*.3,.86,z*.9,g);n.rotation.x=Math.PI/2});box(.24,.3,1.7,0x3a2420,x*(l/2+.06),1.28,0,g)});return g}
/* Pfosten mit Seil: niedrige Absperrung zwischen zwei Punkten */
function ebSeil(R,a,b,n){const g=R.g;let v=null;for(let i=0;i<=n;i++){const t=i/n,x=a[0]+(b[0]-a[0])*t,z=a[1]+(b[1]-a[1])*t;box(.18,1.2,.18,WEF.holzD,x,.6,z,g,true);box(.26,.1,.26,WEF.creme,x,1.22,z,g);if(v){const m=[(v[0]+x)/2,.82,(v[1]+z)/2];deStab(g,[v[0],1.05,v[1]],m,.035,EBF.seil);deStab(g,m,[x,1.05,z],.035,EBF.seil)}v=[x,z]}R.linie(a[0],a[1],b[0],b[1],.2)}

/* ---------- Bahnhof mit Dampfzug: Bahnhofshaus zum Hineingehen, Bahnsteig, Signal mit Flügel, Uhr, Gepäck ---------- */
/* Zifferblatt mit zwölf Strichen und laufenden Zeigern */
function ebUhr(par,x,y,z,r){const g=grp(x,y,z,par);const a=cyl(r*1.14,.14,WEF.holzD,0,0,0,g,true);a.rotation.x=Math.PI/2;const b=cyl(r,.18,0xfaf6ea,0,0,0,g);b.rotation.x=Math.PI/2;for(let i=0;i<12;i++){const w=i*.5236,s=box(i%3?r*.05:r*.1,r*.18,.03,0x2a2420,Math.sin(w)*r*.82,Math.cos(w)*r*.82,.1,g);s.rotation.z=-w}const h=grp(0,0,.12,g),m=grp(0,0,.15,g);box(r*.12,r*.55,.03,0x2a2420,0,r*.22,0,h);box(r*.07,r*.82,.03,0x2a2420,0,r*.34,0,m);cyl(r*.1,.08,EBF.rot,0,0,.05,g).rotation.x=Math.PI/2;bewegt(h,t=>{h.rotation.z=-5.3-t*.0025});bewegt(m,t=>{m.rotation.z=-.7-t*.03});return g}
function ebGepaeckwagen(par){const g=grp(0,0,0,par);box(2.3,.14,1.3,EBF.gruen,0,.85,0,g,true);[-.5,.5].forEach(z=>deStab(g,[-1.1,.9,z],[-2,1.45,z],.05,WEF.holzD));box(.1,.1,1.1,WEF.holzD,-2,1.45,0,g);box(.1,1.1,1.3,WEF.holz,1.1,1.4,0,g);[-.75,.75].forEach(z=>weRad(g,.3,.5,z,.5,EBF.gelb));[-.4,.4].forEach(z=>box(.1,.85,.1,WEF.holzD,-.9,.43,z,g));ebKoffer(g,.45,.92,0,1.2,0x8a5230,1.5);ebKoffer(g,-.4,.92,.1,.95,0x3a6a8a,.1);ebKoffer(g,.35,1.66,0,.8,EBF.rot,1.4);return g}
function ortBahnhof(){const R=rahmen('Bahnhof mit Dampfzug'),g=R.g;ebBoden(R,14,0xcdb48c,0xdcc8a0,0xb8a078,(x,z)=>x<3.6&&x>-11&&z<5.4&&z>-6||z<-4&&Math.abs(x)<9.4);const X=-3.6,Z=-1.5,W=12,D=6.6;
  const h=weHausR(R,X,Z,0,{w:W,d:D,h:4.6,wand:0xb8643e,front:0xc87a4c,rand:0xf4e6c4,dach:0x4a5a56,vdach:0x3f6a5a,offen:4.4,fenster:2,form:'giebel',veranda:2.4,zy:.2,vorhang:0xf4d890,zeichen:z=>{const q=stTafel(z,4.4,2,0x3f6a5a);/* kleine Dampflok von der Seite */const b=cyl(.4,1.8,0x26282e,.25,.05,.1,q);b.rotation.z=Math.PI/2;b.scale.z=.12;box(.8,1,.12,EBF.rot,-1,.2,.1,q);box(1,.12,.16,0x26282e,-1,.75,.1,q);box(.4,.34,.14,0xf4e6c4,-1,.38,.12,q);box(2.7,.14,.14,0x3a2420,-.1,-.42,.1,q);box(.2,.5,.1,0x26282e,.9,.6,.1,q);box(.44,.16,.12,0x26282e,.9,.86,.1,q);box(.05,.8,.16,WEF.messing,.3,.05,.13,q);[[-1.1,.32],[-.35,.32],[.4,.22],[.95,.22]].forEach(w=>{const r=cyl(w[1],.1,EBF.rot,w[0],-.62+w[1]*.4,.16,q);r.rotation.x=Math.PI/2;const n=cyl(w[1]*.4,.14,WEF.messing,w[0],-.62+w[1]*.4,.16,q);n.rotation.x=Math.PI/2});[[.5,.95],[.1,1],[-.35,.95]].forEach((p,i)=>sph(.2+i*.03,0xf4f2ee,p[0]+.15,p[1]-.06,.12,q,1.2,.8,.4))}});
  weInnen(R,h,X,Z,0,W,D);const fr=h.userData.fr;
  for(let i=0;i<12;i++)box(.96,.1,D-.3,i%2?0xa87848:0x986a3e,X-W/2+.5+i,.06,Z,g);
  /* Schalter hinten links: Tresen, Gitterfenster, Fahrkarten, Verkäufer */
  {const q=grp(X-3.4,0,Z-1.1,g);box(4,1.4,.8,0x7a4426,0,.8,0,q,true);box(4.2,.12,1.1,0xc89a62,0,1.55,0,q,true);[-2,-.75,.75,2].forEach(x=>box(.16,2.2,.16,WEF.holzD,x,2.7,0,q));box(4.2,.5,.2,0x3f6a5a,0,3.8,0,q);[-1.38,1.38].forEach(x=>{for(let i=0;i<4;i++)box(.05,1.9,.05,WEF.messing,x-.42+i*.28,2.65,0,q)});for(let i=0;i<3;i++)box(.34,.04,.2,[0xf2c860,0xe89070,0x9ac0b0][i],-.4+i*.4,1.64,.35,q);const m=weMensch(0,-1.05,0,2,{frau:false,hut:0,tuch:0,j:0xf4ead2,weste:0x2f4a44},q);ebMuetze(m,0x2f4a6a);armSchwung(m,'ar',1.35,.25,2,0);for(let j=0;j<3;j++)for(let i=0;i<6;i++)box(.36,.3,.06,[0xf2c860,0xe89070,0x9ac0b0,0xf4ead2][(i+j)%4],-1.3+i*.5,2.1+j*.45,-1.86,q);box(3.4,1.6,.06,WEF.holzD,0,2.55,-1.92,q);R.kasten(X-3.4,Z-1.3,4.2,1.5,0)}
  /* eiserner Ofen mit Rohr, Holzkorb */
  {const q=grp(X+4.6,0,Z-2,g);cyl(.75,.1,0x8a8078,0,.14,0,q);cyl(.5,1.5,0x2e3036,0,1.05,0,q,true);cyl(.58,.12,0x3e4048,0,1.82,0,q);foLeucht(q,gBox,0xff9a3a,0,.9,.5,.4,.3,.04);const f=foLeucht(q,gBox,0xffd060,0,.86,.52,.2,.16,.04);bewegt(f,t=>{f.scale.set(.2+Math.sin(t*7)*.06,.16+Math.sin(t*9)*.07,.04)});cyl(.14,3,0x2e3036,0,3.3,0,q);cyl(.3,.4,0x8a9aa8,0,2.06,0,q);R.k(X+4.6,Z-2,.8);for(let i=0;i<5;i++){const c=cyl(.14,.9,i%2?WEF.holzH:WEF.holz,-1.3+(i%3)*.28,.25+Math.floor(i/3)*.26,-.5,q);c.rotation.x=Math.PI/2}}
  /* Streckenbild (die Runde der Bahn) und Uhr an der Rückwand */
  {const q=grp(X+1.4,2.7,Z-D/2+.34,g);box(2.2,1.7,.1,WEF.holzD,0,0,0,q);box(2,1.5,.12,0xf2e6c4,0,0,.02,q);for(let i=0;i<14;i++){const a=i/14*6.283,b=box(.3,.07,.04,0x5a4636,Math.cos(a)*.66,Math.sin(a)*.48,.1,q);b.rotation.z=Math.atan2(Math.cos(a)*.48,-Math.sin(a)*.66)}[[-.66,0],[.3,.43],[.5,-.3]].forEach((p,i)=>sph(.09,[EBF.rot,0x2f6f9f,0x3f7a5a][i],p[0],p[1],.1,q));box(1.2,.06,.04,0x6aa8d0,0,.1,.085,q).rotation.z=-.2}ebUhr(g,X+3.3,3.2,Z-D/2+.4,.5);
  /* Wartebänke an der rechten Wand */
  {const q=grp(X+5.2,.1,Z+1.4,g);q.rotation.y=-Math.PI/2;weBank(q,0,0,0,2.6);weMensch(-.6,0,0,3,{sitzt:1,y:.67,haube:0,hut:0,haut:0x6a4430,hr:0x1a1410,rock:0x7a3a5a},q);const k=weMensch(.55,0,0,14,{kind:1,sitzt:1,y:.67,hut:0},q);k.kopf.rotation.y=-.5;R.kasten(X+5.1,Z+1.4,1.1,2.7,0)}ebKoffer(g,X-5.1,.11,Z+1.7,1.1,EBF.gruen,1.57);R.k(X-5.1,Z+1.7,.6);
  /* Bahnsteig: Bohlen bis 4 vor das Gleis, helle Kante, Vordach an der Rückseite des Hauses */
  for(let i=0;i<11;i++)box(16,.14,.78,[0xb08a5c,0xa27c50,0xba9466][i%3],0,.09,-5.35-i*.77,g).receiveShadow=true;box(16,.16,.34,WEF.creme,0,.1,-13.5,g);[-1,1].forEach(s=>box(.2,.16,8.7,WEF.holzD,s*8.06,.09,-9.3,g));
  {const d=box(11.6,.16,3.3,0x3f6a5a,X,4.2,-6.5,g,true);d.rotation.x=-.09;box(11.7,.4,.1,0xf4e6c4,X,3.92,-8.1,g);for(let i=0;i<10;i++)box(.5,.22,.12,i%2?0x3f6a5a:0xf4e6c4,X-5.2+i*1.15,3.66,-8.1,g);[-5.5,-1.8,1.8,5.5].forEach(x=>{box(.22,3.9,.22,0xf4e6c4,X+x,2,-7.9,g,true);[-1,1].forEach(s=>{const b=box(.8,.1,.1,0xf4e6c4,X+x+s*.3,3.5,-7.9,g);b.rotation.z=s*.8});R.k(X+x,-7.9,.22)})}
  {const q=grp(X-2.8,.14,-5.7,g);q.rotation.y=Math.PI;weBank(q,0,0,0,3);const m=weMensch(-.7,0,0,8,{sitzt:1,y:.67,hut:1,weste:1},q);m.al.rotation.x=m.ar.rotation.x=-1.1;stZeitung(m.g,0,1.9,.7,2).rotation.y=Math.PI;R.kasten(X-2.8,-5.7,3.1,1,0);ebKoffer(q,.7,.7,0,.9,0x8a5230,0);ebKoffer(q,2.1,0,0,1.1,0x4a6a8a,.2);R.k(X-4.9,-5.7,.6)}
  /* Uhr auf einem Pfosten, beide Seiten */
  {const q=grp(5,0,-7.2,g);cyl(.34,.5,0x2f4a44,0,.35,0,q);cyl(.13,3.6,0x2f4a44,0,1.9,0,q,true);sph(.2,WEF.messing,0,4.95,0,q);const a=grp(0,4.2,0,q);ebUhr(a,0,0,.1,.66);const b=grp(0,0,0,a);b.rotation.y=Math.PI;ebUhr(b,0,0,.1,.66);R.k(5,-7.2,.4)}
  /* Bahnhofsvorsteherin hebt die Kelle, sobald der Zug abfahren darf */
  {const m=weR(R,6.4,-12.3,Math.PI-.5,5,{frau:true,haube:0,hut:0,tuch:0,j:0x2f4a7a,rock:0x2a3a5a,haut:0x8c5c3e,hr:0x1a1410});m.g.position.y=.16;ebMuetze(m,0xb0302a);[0,1,2].forEach(i=>sph(.05,WEF.messing,0,1.15+i*.18,.15,m.g));weHand(m,'ar',f=>{cyl(.04,1,WEF.creme,0,-.3,0,f);const d=cyl(.34,.08,WEF.creme,0,-.95,0,f);d.rotation.x=Math.PI/2;const e=cyl(.26,.12,0x3f9a5a,0,-.95,0,f);e.rotation.x=Math.PI/2});bewegt(m.ar,t=>{const a=ebFrei(t);m.ar.rotation.x=-(.35+a*2.4+Math.sin(t*3)*.12)})}
  /* Signal: Flügel waagerecht = Halt, Flügel schräg nach unten = freie Fahrt */
  {const q=grp(9.2,0,-9.8,g);box(1.1,.4,1.1,0x8a8078,0,.2,0,q);box(.3,9,.3,0xf4ead2,0,4.6,0,q,true);for(let i=0;i<9;i++)box(.9,.07,.07,WEF.eisen,0,1.2+i*.75,-.2,q);box(.34,1.2,.34,0x2a2a2e,0,.9,0,q);sph(.24,WEF.messing,0,9.25,0,q);const a=grp(0,8.2,.24,q);a.userData.fahrt=1;box(2.6,.56,.1,EBF.rot,-1.5,0,0,a,true);box(.3,.58,.12,0xffffff,-2.2,0,0,a);const n=cyl(.2,.2,WEF.eisen,0,0,0,a);n.rotation.x=Math.PI/2;[[.42,.24,0xd8402e],[.42,-.24,0x3f9a5a]].forEach(p=>{const l=cyl(.2,.1,p[2],p[0],p[1],0,a);l.rotation.x=Math.PI/2});bewegt(a,t=>{a.rotation.z=ebFrei(t)*.85+Math.sin(t*5)*.008});box(.06,6.6,.06,WEF.eisen,.4,4.7,0,q);R.k(9.2,-9.8,.75)}
  /* Gepäckträger schiebt den Karren eine Runde über den Bahnsteig */
  {const m=weLaeufer(R,spl([[-4.6,-9.2],[0,-9],[3,-9.3],[3.8,-10.2],[2.8,-11],[-1,-11.1],[-5,-10.9],[-5.8,-10],[-4.6,-9.2]],1),1.1,0,6,{frau:false,hut:0,tuch:0,j:0x5a7a9a,weste:0x2f4a44});ebMuetze(m,0x2f4a44);m.al.rotation.x=m.ar.rotation.x=-.8;const k=ebGepaeckwagen(m.g);k.scale.setScalar(.72);k.rotation.y=-Math.PI/2;k.position.set(0,.1,2.3)}
  /* Reisende warten auf den Zug */
  {const a=weR(R,-4.2,-12.6,Math.PI+.2,9,{haube:1,rock:0x4a6a7a}),b=weR(R,-2.8,-12.8,Math.PI,13,{kind:1,hut:0}),c=weR(R,.6,-12.7,Math.PI-.3,4,{frau:false,haut:0xd8a07a,hr:0x1a1410,weste:1});[a,b,c].forEach(m=>{m.g.position.y=.16});armSchwung(b,'ar',2.5,.4,4,0);armSchwung(a,'ar',.5,.15,2,0);ebKoffer(g,-5.6,.16,-12.6,1,EBF.gelb,.3);R.k(-5.6,-12.6,.55);ebKoffer(g,1.9,.16,-12.7,1.2,0x4a2c1a,-.2);R.k(1.9,-12.7,.6)}
  /* Telegrafenmasten mit Drähten über den Bahnsteig */
  {const A=[-10.9,-6.6],B=[11,-5.2];[A,B].forEach(p=>stMast(R,p[0],p[1],9.4));[-1,-.5,.5,1].forEach(o=>{let v=null;for(let i=0;i<=8;i++){const t=i/8,p=[A[0]+(B[0]-A[0])*t+o*.05,8.95-Math.sin(t*Math.PI)*.8,A[1]+(B[1]-A[1])*t+o*.7];if(v)deStab(g,v,p,.018,0x2a2a2e);v=p}})}
  /* rechts neben dem Haus: Gepäckstapel, Postsäcke, Milchkannen, Blumenkübel, Laterne */
  {const q=ebGepaeckwagen(grp(7.4,0,.4,g));q.rotation.y=.5;R.kasten(7.2,.4,3.4,1.6,.5);[[4.6,-2.2,0],[5.4,-2.5,1],[4.9,-3.2,2]].forEach(p=>{const s=grp(p[0],0,p[1],g);sph(.52,[0xd8c49a,0xc8b080,0xe0d0a8][p[2]],0,.5,0,s,.95,1.1,.8);sph(.18,0xc8b080,0,1.1,0,s,1,.8,1);box(.3,.2,.04,0x2f6f9f,0,.55,.42,s)});R.k(4.9,-2.6,1);[[8.6,-3.4],[9.3,-3],[9.2,-3.9]].forEach(p=>{const c=grp(p[0],0,p[1],g);cyl(.32,.8,0xb8c0c4,0,.4,0,c,true);cyl(.2,.3,0xb8c0c4,0,.95,0,c);cyl(.26,.08,0x8a9298,0,1.12,0,c)});R.k(9,-3.4,.8);weKiste(g,6.6,0,-4,1.1,.2);weKiste(g,6.7,.9,-4,.8,.5);R.k(6.6,-4,.8)}
  [[3.9,3.6],[-10.4,1.6]].forEach(p=>{weFass(g,p[0],p[1],.75,0x5a3a24);for(let i=0;i<6;i++)sph(.2,[0xe0605a,0x5a9a4a,0xf2c030][i%3],p[0]+Math.cos(i)*.24,1.12+(i%2)*.16,p[1]+Math.sin(i)*.24,g);R.k(p[0],p[1],.5)});
  {const p=R.P(4.4,7.4),q=R.P(-4.4,9.6);weLaterne(p[0],p[1]);weLaterne(q[0],q[1])}
  {const b=grp(7.8,0,5.4,g);b.rotation.y=-.5;weBank(b,0,0,0,2.8);R.kasten(7.8,5.4,2.9,.9,-.5);const d=hundM(g);d.position.set(5.9,0,5.4);d.rotation.y=-1.2;leben(d);R.k(5.9,5.4,.6)}
  /* Vorplatz: Rundbeet mit Wagenrad, Wasserpumpe mit Schwengel */
  {const q=grp(-7.4,0,6.6,g);cyl(1.7,.3,0x9a8a78,0,.15,0,q,true);cyl(1.5,.08,0x5a3a24,0,.32,0,q);const r=weRad(q,0,1.15,0,.95,EBF.rot);r.rotation.x=-.12;for(let i=0;i<16;i++){const a=i*.3927,u=i%2?1.2:.75;R.i('sph',-7.4+Math.cos(a)*u,.45,6.6+Math.sin(a)*u,.3,.24,.3,0x5a9a4a,i);R.i('blm',-7.4+Math.cos(a)*u,.72,6.6+Math.sin(a)*u,.17,.15,.17,BLF[i%6],i)}R.k(-7.4,6.6,1.7)}
  {const q=grp(6.2,0,9.6,g);box(1.5,.2,1.5,0x8a8078,0,.1,0,q);cyl(.18,1.7,EBF.gruen,0,.95,0,q,true);sph(.24,EBF.gruen,0,1.85,0,q);deStab(q,[0,1.45,0],[-.6,1.3,0],.07,EBF.gruen);const e=grp(.05,1.7,0,q);deStab(e,[0,0,0],[1.1,-.2,0],.06,WEF.eisen);bewegt(e,t=>{e.rotation.z=Math.sin(t*1.8)*.3});cyl(.3,.45,0x8a8e96,-.65,.42,0,q);cyl(.26,.04,EBF.wasser,-.65,.64,0,q);R.k(6.2,9.6,.9)}
  [[-11.4,4.2],[10.4,4.4]].forEach(p=>{const q=R.P(p[0],p[1]);wePappel(q[0],q[1],.75)});ebRand(R,14,(x,z)=>z<-5&&Math.abs(x)<10.4)}
/* 0 = Zug soll warten, 1 = Ausfahrt frei: kurz vor der Abfahrt bis der letzte Wagen vorbei ist */
function ebFrei(t){const q=window.__zug;if(!q)return .5+Math.sin(t*.5)*.5;const T=((t%q.TG)+q.TG)%q.TG,f=x=>x<0?0:x>1?1:x*x*(3-2*x);return f((T-9)/1.6)*(1-f((T-32)/1.6))}

/* ---------- Wasserturm: Bottich auf Gerüst, schwenkbarer Wasserarm, Pumpenhaus mit Windrad, Feuerholz ---------- */
function ebWindrad(R,x,z,hh,r){const g=grp(x,0,z,R.g);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>{deStab(g,[p[0]*1.05,0,p[1]*1.05],[p[0]*.22,hh,p[1]*.22],.1,WEF.holz).castShadow=true;R.k(x+p[0]*1.05,z+p[1]*1.05,.2)});[.28,.58].forEach((u,k)=>{const y=hh*u,w=1.05-.83*u;[-1,1].forEach(s=>{box(w*2,.1,.1,WEF.holzD,0,y,s*w,g);box(.1,.1,w*2,WEF.holzD,s*w,y,0,g)})});const k=grp(0,hh+.3,0,g);bewegt(k,t=>{k.rotation.y=.35+Math.sin(t*.25)*.3});const n=cyl(.2,1.2,WEF.eisen,0,0,.2,k);n.rotation.x=Math.PI/2;const w=grp(0,0,.85,k);w.userData.fahrt=1;for(let i=0;i<14;i++){const a=i/14*6.283,b=grp(0,0,0,w);b.rotation.z=a;const f=box(.36,r*.6,.05,i%2?0xf4ead2:EBF.rot,0,r*.67,0,b,true);f.rotation.y=.5}const q=new THREE.Mesh(bwGeo('ebRing',()=>new THREE.TorusGeometry(1,.02,4,20)),mat(WEF.eisen));q.scale.setScalar(r*.66);w.add(q);for(let i=0;i<4;i++){const s=box(r*1.4,.06,.04,WEF.eisen,0,0,.04,w);s.rotation.z=i*.785}sph(.2,WEF.messing,0,0,.1,w);bewegt(w,t=>{w.rotation.z=-t*1.5});box(.07,.07,2,WEF.eisen,0,0,-1.2,k);box(.05,1.1,1.5,0x3f7a8a,0,.1,-2.5,k,true);box(.06,.24,1.5,0xf4ead2,0,.1,-2.5,k);return g}
function ortWasserturm(){const R=rahmen('Wasserturm'),g=R.g,X=-2.6,Z=-3,H=6.6;ebBoden(R,10,0xc4ac84,0xd4bd94,0xae9670);R.sch(X,Z,4.4,0xa8987c,.12);
  {const q=grp(X,0,Z,g);const P=[[-1.9,-1.9],[1.9,-1.9],[-1.9,1.9],[1.9,1.9]];P.forEach(p=>{box(1,.5,1,0x8a8078,p[0]*1.1,.25,p[1]*1.1,q);deStab(q,[p[0]*1.1,.4,p[1]*1.1],[p[0]*.92,H,p[1]*.92],.24,WEF.holz).castShadow=true;R.k(X+p[0]*1.1,Z+p[1]*1.1,.6)});
    [2.2,4.5].forEach(y=>[-1,1].forEach(s=>{const w=1.1-.18*y/H;box(3.9*w,.24,.2,WEF.holzD,0,y,s*1.9*w,q,true);box(.2,.24,3.9*w,WEF.holzD,s*1.9*w,y,0,q,true)}));
    [-1,1].forEach(s=>{deStab(q,[-1.95,2.3,s*1.98],[1.85,4.4,s*1.85],.1,WEF.holzH);deStab(q,[1.95,2.3,s*1.98],[-1.85,4.4,s*1.85],.1,WEF.holzH);deStab(q,[s*1.98,2.3,-1.95],[s*1.85,4.4,1.85],.1,WEF.holzH);deStab(q,[s*1.98,2.3,1.95],[s*1.85,4.4,-1.85],.1,WEF.holzH)});
    for(let i=0;i<7;i++)box(5.6,.26,.4,i%2?WEF.holz:WEF.holzD,0,H+.1,-2.4+i*.8,q,true);
    /* Bottich aus Dauben mit Eisenbändern */
    bwRund(q,2.6,4,0x9a5e34,0,H+2.25,0,true);for(let i=0;i<22;i++){const a=i/22*6.283,b=box(.09,3.96,.05,[0x7a4626,0xb07444][i%2],Math.sin(a)*2.6,H+2.25,Math.cos(a)*2.6,q);b.rotation.y=a}[.5,1.4,2.4,3.5].forEach(y=>bwRund(q,2.66,.13,WEF.eisen,0,H+.25+y,0));mesh(bwGeo('ebKegel',()=>new THREE.CylinderGeometry(.06,1,1,18)),0x5a6a60,0,H+5.15,0,3.1,1.9,3.1,q,true);bwRund(q,3.12,.14,0x46544c,0,H+4.2,0);sph(.24,WEF.messing,0,H+6.2,0,q);
    /* Wasserstandsanzeiger: roter Zeiger wandert vor der weißen Latte */
    box(.3,3.4,.08,0xf4ead2,0,H+2.3,2.66,q);for(let i=0;i<7;i++)box(.2,.05,.1,0x2a2a2e,0,H+.8+i*.5,2.68,q);const z=box(.6,.16,.12,EBF.rot,0,H+2.6,2.72,q);bewegt(z,t=>{z.position.y=H+2.4+Math.sin(t*.22)*1});
    /* Leiter */
    [-.3,.3].forEach(s=>deStab(q,[2.9,.1,s],[2.75,H+4,s],.06,WEF.holzH));for(let i=0;i<15;i++)box(.08,.08,.62,WEF.holzH,2.9-i*.01,.6+i*.68,0,q);R.k(X+2.9,Z,.4);
    cyl(.26,H,0x6a7078,.6,H/2,-.4,q);cyl(.42,.3,0x4a5058,.6,.3,-.4,q);R.k(X+.6,Z-.4,.4);
    /* Wasserarm schwenkt zum Gleis herunter und wieder hoch */
    const a=grp(-2.7,H+.5,0,q);a.userData.fahrt=1;const r=cyl(.28,3.4,0x6a7078,-1.6,0,0,a,true);r.rotation.z=Math.PI/2;[-.3,-1.6,-3].forEach(x=>{const c=cyl(.33,.12,WEF.messing,x,0,0,a);c.rotation.z=Math.PI/2});const m=mesh(bwGeo('ebTuelle',()=>new THREE.CylinderGeometry(.7,1,1,10)),0x8a5a3a,-3.4,-.4,0,.34,.9,.34,a,true);sph(.36,0x4a5058,0,0,0,a);const w=t=>.28+Math.sin(t*.45)*.42;bewegt(a,t=>{a.rotation.z=w(t)});deStab(q,[-2.2,H+4,0],[-2.6,H+4.3,0],.06,WEF.eisen);
    /* Zugseil mit Ring, mit dem die Wärterin den Arm herunterzieht */
    const s=cyl(.03,1,EBF.seil,0,0,0,q),ri=new THREE.Mesh(bwGeo('ebZugring',()=>new THREE.TorusGeometry(.16,.04,5,10)),mat(WEF.messing));q.add(ri);bewegt(s,t=>{const b=w(t),x=-2.7-Math.cos(b)*1.9,y=H+.5-Math.sin(b)*1.9;s.scale.y=y-2.75;s.position.set(x,(y+2.75)/2,.1)});bewegt(ri,t=>{ri.position.set(-2.7-Math.cos(w(t))*1.9,2.6,.1)});
    /* Tropfen fallen aus der Tülle in die Pfütze */
    [0,1,2,3].forEach(i=>{const d=sph(.1,EBF.wasser,0,0,0,q,.8,1.4,.8);bewegt(d,t=>{const b=w(t),x=-2.7-Math.cos(b)*3.4-Math.sin(b)*.8,y=H+.5-Math.sin(b)*3.4-Math.cos(b)*.8,u=(t*.8+i*.25)%1;d.position.set(x,y-(y-.2)*u*u,0)})});
    bwRund(q,1.15,.06,EBF.wasser,-5.8,.13,0,false,.8);bwRund(q,.5,.06,EBF.wasser,-4.4,.14,1.1);bwRund(q,.36,.06,EBF.wasser,-6.1,.12,1.4);const rg=bwRund(q,.3,.03,0xd8f0f8,-5.85,.17,0);bewegt(rg,t=>{const u=(t*.8)%1;rg.scale.set(.15+u*.8,.03,.12+u*.55)})}
  /* Wärterin zieht am Seil */
  {const m=weR(R,X-4.2,Z+1,Math.PI+.35,3,{frau:true,hose:1,hut:0,haube:0,haut:0x6a4430,hr:0x1a1410,j:0x4a6a8a});ebMuetze(m,0x2f4a6a);armSchwung(m,'ar',2.2,.3,.45,0);m.al.rotation.x=-.4}
  /* Pumpenhaus mit Windrad, Rohr zum Bottich, Pumpenstange */
  {const q=grp(5.6,0,-3.2,g);box(3.4,.3,3.2,0x8a8078,0,.14,0,q);box(3.2,3,3,EBF.gruen,0,1.75,0,q,true);for(let i=1;i<5;i++){[-1,1].forEach(s=>{box(3.24,.05,.05,dk(EBF.gruen,.8),0,.3+i*.6,s*1.51,q);box(.05,.05,3.04,dk(EBF.gruen,.8),s*1.61,.3+i*.6,0,q)})}deDach(q,0,3.25,0,3.6,3.6,1.5,0x6a4438,EBF.gruen);weTuer(q,-.6,.25,1.54,0xb8643e,WEF.creme);weFenster(q,1,2.1,1.52,.7,.9,WEF.creme);{const k=grp(-1.6,0,0,q);k.rotation.y=-Math.PI/2;weFenster(k,0,2,.02,1,1.1,WEF.creme)}R.kasten(5.6,-3.2,3.4,3.2,0);foRohr(g,[[4,.5,-3.4],[2.6,.5,-3.4],[-2,.5,-3.4]],.14,0x6a7078);R.linie(3.9,-3.4,-1.8,-3.4,.15);const st=grp(5.6,0,-5.7,g);cyl(.05,5,WEF.messing,0,0,0,st);bewegt(st,t=>{st.position.y=2.6+Math.sin(t*3)*.25})}
  ebWindrad(R,5.6,-6.2,9.4,2.1);
  /* Feuerholz für die Lok: hoher Stapel mit Pfosten, Heizerin reicht Scheite an */
  {const q=grp(6.2,0,2.4,g);q.rotation.y=-1.2;[-2.1,2.1].forEach(x=>[-.6,.6].forEach(z=>box(.16,2.6,.16,WEF.holzD,x,1.3,z,q,true)));for(let j=0;j<6;j++)for(let i=0;i<9;i++){const c=cyl(.21,1.5,[0xb0804e,0x9a6a3e,0xc09060][(i+j)%3],-1.8+i*.44+(j%2)*.2,.24+j*.37,0,q,true);c.rotation.x=Math.PI/2}R.kasten(6.2,2.4,4.6,1.7,-1.2)}
  {const m=weR(R,3.9,2.6,1.3,7,{frau:true,hose:1,hut:0,haube:0,tuch:1,j:0x8a5a3a,haut:0xd8a07a,hr:0x2a1d14});sph(.56,EBF.rot,0,.16,-.06,m.kopf,1,.8,1);[m.al,m.ar].forEach((a,i)=>armSchwung(m,i?'ar':'al',1.25,.22,1.8,0));const f=grp(0,0,0,m.g);const s=[0,1,2].map(i=>{const c=cyl(.14,1.1,[0xc09060,0x9a6a3e][i%2],(i%2)*.04,[0,.02,.26][i],[-.14,.16,0][i],f);c.rotation.z=Math.PI/2;return c});bewegt(f,t=>{const a=1.25+Math.sin(t*1.8)*.22;f.position.set(0,1.66-.78*Math.cos(a),.82*Math.sin(a)+.1)})}
  /* Handwagen mit Holz, Junge mit Eimer, Maultier mit Wasserfässern */
  {const q=grp(5.4,0,6.2,g);q.rotation.y=.4;box(2.4,.16,1.4,WEF.holz,0,.95,0,q,true);[-1,1].forEach(s=>{box(2.4,.5,.1,WEF.holzD,0,1.25,s*.68,q);[-.75,.75].forEach(x=>weRad(q,x,.5,s*.82,.5,EBF.rot))});for(let i=0;i<8;i++){const c=cyl(.17,1.2,i%2?0xc09060:0x9a6a3e,-.85+(i%5)*.42+(i>4?.2:0),1.2+(i>4?.3:0),0,q);c.rotation.x=Math.PI/2}deStab(q,[-1.2,.9,0],[-2.4,.5,0],.06,WEF.holzD);R.kasten(5.4,6.2,2.6,1.8,.4)}
  {const k=weR(R,-5,2.2,Math.PI-.5,10,{kind:1,hut:1});const e=grp(0,-.86,.06,k.ar);mesh(bwGeo('ebEimer',()=>new THREE.CylinderGeometry(1,.75,1,10)),0x8a8e96,0,-.3,0,.24,.42,.24,e);cyl(.2,.03,EBF.wasser,0,-.1,0,e);armSchwung(k,'al',2.2,.35,3,0)}
  {const b=mollyM(g);b.position.set(-5.4,0,5);b.rotation.y=.25;leben(b);R.kasten(-5.1,4.9,3.2,1.2,.25);const t=weR(R,-3.8,6.1,-.9,12,{frau:false,haut:0xc89468});t.ar.rotation.x=-.9;armSchwung(t,'al',1,.3,2,1)}weTrog(R,-7.8,1.6,1.2);
  weFass(g,2.2,-6.6,1,EBF.wasser);weFass(g,1,-7.2,.9,EBF.wasser);R.k(1.6,-6.9,1.1);weKiste(g,-5.6,0,-7,1.1,.4);R.k(-5.6,-7,.8);{const q=R.P(-7,-5.6);weFels(q[0],q[1],.7)}{const q=R.P(8.2,-.6);weSalbei(q[0],q[1],.8)}{const q=R.P(3.2,8.2);weLaterne(q[0],q[1])}ebRand(R,10,(x,z)=>x<-5&&z<0&&z>-5)}

/* ---------- Hohe Holzbrücke: Aussichtsplatz und Bauplatz mit Modell, Säge, Flaschenzug und Plattform ---------- */
/* Bock einer Holzbrücke im Modell: schräge Pfosten, Querbalken, Kreuz */
function ebBock(par,x,h,s){const g=grp(x,0,0,par);[-1,1].forEach(q=>{deStab(g,[0,0,q*(.34*s+h*.16)],[0,h,q*.26*s],.045*s,WEF.holzH);deStab(g,[0,0,q*.14*s],[0,h,q*.1*s],.04*s,WEF.holzH)});const n=h>1.1?2:1;for(let j=0;j<n;j++){const y0=h*j/n,y1=h*(j+1)/n,w0=.34*s+(h-y0)*.16,w1=.34*s+(h-y1)*.16;deStab(g,[.03,y0+.05,-w0],[.03,y1,w1],.025*s,WEF.holz);deStab(g,[-.03,y0+.05,w0],[-.03,y1,-w1],.025*s,WEF.holz)}box(.1*s,.09*s,.8*s,WEF.holzD,0,h,0,g);return g}
function ortHolzbruecke(){const R=rahmen('Hohe Holzbrücke'),g=R.g;ebBoden(R,12,0xc2a074,0xd4b488,0xa88a62);for(let i=0;i<26;i++)R.i('box',-7+(i*5%9)*.7,.13,.6+(i*7%11)*.5,.22,.03,.1,0xe8cc98,i);
  /* Modelltisch auf der Achse: Brücke aus Böcken über einer Schlucht, kleiner Zug fährt darüber */
  {const q=grp(.4,0,.2,g);box(6.4,.18,2.5,WEF.holzH,0,1,0,q,true);[[-2.9,-1],[2.9,-1],[-2.9,1],[2.9,1],[0,0]].forEach(p=>box(.2,.95,.2,WEF.holzD,p[0],.48,p[1],q));box(6.5,.1,.1,WEF.holzD,0,.94,1.24,q);
    const m=grp(0,1.1,0,q);box(6.2,.08,2.3,0x9aa860,0,.03,0,m);[-1,1].forEach(s=>{mesh(bwGeo('ebHang',()=>{const a=new THREE.Shape();a.moveTo(-1,0);a.lineTo(.35,0);a.lineTo(-.15,.5);a.lineTo(-.45,1);a.lineTo(-1,1);const e=new THREE.ExtrudeGeometry(a,{depth:1,bevelEnabled:false});e.translate(0,0,-.5);return e}),s>0?0xb87848:0xc08450,s*2.12,.06,0,s<0?1:-1,1.3,2.1,m,true);for(let i=0;i<3;i++)sph(.16,[0x5a8a4a,0x7a9a4a,0x4a7a44][i],s*(2.5+.2*i),1.45,(i%2?-.75:.75),m,1,1.2,1)});box(.7,.03,2.28,0x6aa8d0,0,.09,0,m);
    [-1.5,-1,-.5,0,.5,1,1.5].forEach(x=>ebBock(m,x,Math.abs(x)>1.2?.95:1.27,.8));box(6,.07,.5,WEF.holz,0,1.4,0,m);[-.15,.15].forEach(z=>box(6,.04,.04,EBF.schiene,0,1.46,z,m));
    const z=grp(0,1.49,0,m);z.userData.fahrt=1;const k=cyl(.13,.46,0x26282e,.12,.24,0,z);k.rotation.z=Math.PI/2;box(.26,.36,.32,EBF.rot,-.2,.26,0,z);box(.32,.05,.36,0x26282e,-.2,.46,0,z);cyl(.05,.2,0x26282e,.24,.44,0,z);cyl(.09,.06,0x26282e,.24,.56,0,z);[EBF.gruen,EBF.gelb].forEach((c,i)=>{box(.56,.28,.3,c,-.72-i*.64,.23,0,z);box(.6,.05,.34,0x4a3026,-.72-i*.64,.4,0,z)});bewegt(z,t=>{z.position.x=.6+Math.sin(t*.3)*1.75});R.kasten(.4,.2,6.4,2.5,0)}
  /* Ingenieurin mit Plan, Kinder schauen zu */
  {const m=weR(R,-1.4,-2.1,.15,9,{haube:0,hut:1,j:0xf4ead2,rock:0x3a4a6a,haut:0xe0b088,hr:0x1a1410});m.al.rotation.x=m.ar.rotation.x=-1.05;const p=grp(0,1.35,.78,m.g);p.rotation.x=-.75;box(1.2,.8,.03,0x2f5a8a,0,0,0,p);[[0,.22,.95,.04],[-.36,0,.04,.45],[0,0,.04,.45],[.36,0,.04,.45]].forEach(b=>[-1,1].forEach(s=>box(b[2],b[3],.02,0xf4f8ff,b[0],b[1],s*.022,p)));bewegt(p,t=>{p.rotation.z=Math.sin(t*1.1)*.05});const k=weR(R,2.9,2.5,Math.PI+.2,16,{kind:1});armSchwung(k,'ar',1.35,.2,2,0)}
  /* Zwei Zimmerleute sägen einen Balken mit der langen Säge */
  {const q=grp(-6.6,0,3,g);q.rotation.y=.35;[-1.5,1.5].forEach(x=>{[-1,1].forEach(s=>deStab(q,[x,0,s*.6],[x,1.35,-s*.3],.09,WEF.holzD));box(.14,.12,.9,WEF.holzD,x,.5,0,q)});box(5,.5,.5,0xc89a62,0,1.35,0,q,true);[-1,1].forEach(s=>box(.04,.42,.42,0xe8cc98,s*2.51,1.35,0,q));const s=grp(.6,1.5,0,q);box(.04,.4,2.5,0xc4c8cc,0,0,0,s,true);for(let i=0;i<9;i++)box(.05,.1,.12,0x9a9ea4,0,-.22,-1.1+i*.27,s);[-1,1].forEach(z=>cyl(.06,.6,WEF.holz,0,.2,z*1.3,s));bewegt(s,t=>{s.position.z=Math.sin(t*2.6)*.35;s.position.y=1.5});[-1,1].forEach((z,i)=>{const m=weMensch(.6,z*2.1,z>0?Math.PI:0,i?6:10,i?{frau:false,hut:1,weste:1,haut:0x6a4430,hr:0x1a1410}:{frau:true,hose:1,hut:1,haube:0,haut:0xc89468},q);['al','ar'].forEach(a=>bewegt(m[a],t=>{m[a].rotation.x=-(.88-z*-1*Math.sin(t*2.6)*-.38);m[a].rotation.z=a==='al'?.35:-.35}))});for(let i=0;i<9;i++)R.i('sph',-6.2+(i%3)*.3,.14,3.2+Math.floor(i/3)*.3,.34,.12,.3,0xecd2a0,i);R.kasten(-6.6,3,5.2,1,.35);const c=Math.cos(.35),n=Math.sin(.35);[-2.1,2.1].forEach(z=>R.k(-6.6+.6*c+z*n,3-.6*n+z*c,.6))}
  /* Dreibein mit Flaschenzug hebt einen Balken auf den neuen Bock */
  {const q=grp(5.2,0,-5.2,g),T=[0,8.2,0];[[-2.8,1.8],[2.8,1.8],[0,-3]].forEach(p=>{deStab(q,[p[0],0,p[1]],T,.18,WEF.holz).castShadow=true;R.k(5.2+p[0],-5.2+p[1],.35)});sph(.3,WEF.eisen,0,8.15,0,q);for(let i=0;i<3;i++){const c=cyl(.32,.06,EBF.seil,0,7.9-i*.1,0,q)}
    const ro=(y,par)=>{const b=grp(0,y,0,par);box(.6,.8,.4,WEF.holzD,0,0,0,b,true);const r=grp(0,0,.22,b);const c=cyl(.26,.1,WEF.messing,0,0,0,r);c.rotation.x=Math.PI/2;box(.46,.06,.12,WEF.holzD,0,0,.01,r);return[b,r]};const ob=ro(7.2,q),H=t=>5.02+Math.sin(t*.6)*.95,un=ro(5,q);un[0].userData.fahrt=1;const ha=grp(0,-.4,0,un[0]);cyl(.06,.5,WEF.eisen,0,-.2,0,ha);deStab(ha,[0,-.4,0],[-1.1,-1.15,0],.04,EBF.seil);deStab(ha,[0,-.4,0],[1.1,-1.15,0],.04,EBF.seil);box(4.6,.46,.46,0xc89a62,0,-1.35,0,ha,true);[-1.1,1.1].forEach(x=>box(.12,.54,.54,EBF.seil,x,-1.35,0,ha));bewegt(un[0],t=>{un[0].position.y=H(t);un[0].rotation.y=Math.sin(t*.5)*.1});bewegt(ob[1],t=>{ob[1].rotation.z=-Math.sin(t*.6)*4});bewegt(un[1],t=>{un[1].rotation.z=Math.sin(t*.6)*4});
    [-.16,0,.16].forEach(x=>{const s=box(.05,1,.05,EBF.seil,x,6,0,q);bewegt(s,t=>{const y=H(t);s.scale.y=7-y;s.position.y=(7+y)/2})});
    /* Seil schräg zur Helferin, die zieht */
    deStab(q,[-.3,7.1,.1],[-3.2,1.95,3.1],.03,EBF.seil);const m=weMensch(-3.75,3.75,2.4,11,{frau:true,hose:1,hut:1,haube:0,haut:0x8c5c3e,hr:0x1a1410},q);armSchwung(m,'ar',1.55,.3,1.2,0);armSchwung(m,'al',1.25,.3,1.2,2.4);R.k(1.45,-1.45,.6);
    /* Bock in voller Größe, darunter */
    const b=grp(0,0,-.2,q);[-1,1].forEach(s=>{deStab(b,[s*2,0,0],[s*1.3,2,0],.17,WEF.holz).castShadow=true;deStab(b,[s*.8,0,0],[s*.5,2,0],.15,WEF.holz)});box(3.2,.3,.4,WEF.holzD,0,1.05,.0,b,true);R.kasten(5.2,-5.4,4.2,.9,0)}
  /* Aussichtsplattform mit Stufen, Geländer und Fernrohr; zeigt zur Brücke */
  {const q=grp(-5.6,0,-5.4,g),Y=2.6;q.rotation.y=.5;[[-1.9,-1.9],[1.9,-1.9],[-1.9,1.9],[1.9,1.9]].forEach(p=>{box(.3,Y,.3,WEF.holzD,p[0],Y/2,p[1],q,true);box(.2,1.4,.2,WEF.holz,p[0],Y+.7,p[1],q)});[-1,1].forEach(s=>{[[0,s],[s,0]].forEach(d=>{[-1,1].forEach(k=>{const b=d[0]?deStab(q,[d[0]*1.9,.2,k*1.8],[d[0]*1.9,Y-.2,-k*1.8],.07,WEF.holz):deStab(q,[k*1.8,.2,d[1]*1.9],[-k*1.8,Y-.2,d[1]*1.9],.07,WEF.holz)})})});for(let i=0;i<6;i++)box(.68,.16,4.2,i%2?WEF.holzH:0xb88a56,-1.78+i*.71,Y+.02,0,q,true);
    [.7,1.35].forEach(y=>{box(4,.12,.12,WEF.holz,0,Y+y,-1.9,q);[-1,1].forEach(s=>box(.12,.12,4,WEF.holz,s*1.9,Y+y,0,q));box(1.1,.12,.12,WEF.holz,-1.4,Y+y,1.9,q)});for(let i=0;i<6;i++)box(1.8,.14,.5,WEF.holzH,.8,.3+i*.42,4.4-i*.44,q,true);[-.16,1.76].forEach(x=>{deStab(q,[x,.1,4.7],[x,Y,2],.09,WEF.holzD);deStab(q,[x,1.5,4.5],[x,Y+1.35,1.95],.06,WEF.holz);box(.12,1.4,.12,WEF.holzD,x,.8,4.5,q)});
    const f=grp(1,Y,-1.1,q);cyl(.08,1.3,WEF.eisen,0,.65,0,f);const o=grp(0,1.4,0,f);const c=cyl(.13,1.2,WEF.messing,0,0,-.2,o);c.rotation.x=Math.PI/2;const c2=cyl(.18,.3,WEF.eisen,0,0,-.8,o);c2.rotation.x=Math.PI/2;bewegt(o,t=>{o.rotation.y=Math.sin(t*.5)*.4});const a=weMensch(-.7,-.7,Math.PI,2,{frau:false,haut:0xf2cfae,hr:0xb87a3a},q),k=weMensch(.9,.3,Math.PI+.1,7,{kind:1,hut:0},q);a.g.position.y=k.g.position.y=Y+.1;armSchwung(a,'ar',1.6,.3,1.4,0);armSchwung(a,'al',.3,.1,1.2,1);R.kasten(-5.6,-5.4,4.4,4.4,.5);const n=Math.sin(.5),cc=Math.cos(.5);R.kasten(-5.6+.8*cc+3.3*n,-5.4-.8*n+3.3*cc,2.2,2.6,.5)}
  /* Holzlager: Balken und Rundhölzer zwischen Pfosten; Zimmermann mit Holzhammer */
  {const q=grp(8.4,0,1,g);q.rotation.y=1.35;for(let j=0;j<4;j++)for(let i=0;i<5;i++)box(5.4,.36,.42,[0xc89a62,0xb88a56,0xd8ac74][(i+j)%3],(j%2)*.14,.3+j*.4,-.95+i*.47,q,true);[-1.8,1.8].forEach(x=>box(.3,.14,2.6,WEF.holzD,x,.07,0,q));R.kasten(8.4,1,5.6,2.5,1.35)}
  {const q=grp(6.6,0,6,g);q.rotation.y=.5;for(let i=0;i<6;i++){const c=cyl(.3,3.8,[0x8a5c34,0x9a6a3e][i%2],0,[.32,.32,.32,.85,.85,1.38][i],[-.62,0,.62,-.31,.31,0][i],q,true);c.rotation.z=Math.PI/2;[-1,1].forEach(s=>{const e=cyl(.24,.03,0xe0bc88,s*1.91,[.32,.32,.32,.85,.85,1.38][i],[-.62,0,.62,-.31,.31,0][i],q);e.rotation.z=Math.PI/2})}R.kasten(6.6,6,4,2,.5)}
  {const q=grp(-4.2,0,7.4,g);q.rotation.y=-.6;box(2.6,.16,1.1,WEF.holzH,0,1.05,0,q,true);[-1,1].forEach(x=>box(.16,1,1,WEF.holzD,x,.5,0,q));box(.8,.24,.3,WEF.holz,-.5,1.25,0,q);box(.1,.2,.1,WEF.holzD,-.3,1.42,0,q);[[.3,-.2],[.6,.1],[.9,-.1]].forEach((p,i)=>{cyl(.04,.5,[EBF.rot,EBF.gelb,EBF.gruen][i],p[0],1.2,p[1],q).rotation.z=1.4});box(.5,.05,.5,0xc4c8cc,.1,1.16,.3,q);R.kasten(-4.2,7.4,2.7,1.2,-.6)}
  {const p=R.P(8.6,-1.8);weFels(p[0],p[1],.8)}[[-10,-.4],[10.2,-4.6]].forEach(p=>{const q=R.P(p[0],p[1]);weKiefer(q[0],q[1],.75)});ebRand(R,12)}

/* ---------- Gleisbaustelle: Schotter, Schwellen, Schienen, Nägel; Menschen aus vielen Ländern ---------- */
function ebZelt(R,x,z,ry,col,w,d){const g=grp(x,0,z,R.g);g.rotation.y=ry;const h=2.9,l=Math.hypot(w/2,h)+.1,a=Math.atan2(h,w/2);[-1,1].forEach(s=>{const b=box(l,.07,d,col,s*w/4,h/2,0,g,true);b.rotation.z=-s*a});box(.1,.1,d+.5,WEF.holzD,0,h+.02,0,g);[-1,1].forEach(s=>cyl(.07,h,WEF.holzD,0,h/2,s*(d/2+.1),g));mesh(bwGeo('weDreieck',()=>{const q=new THREE.Shape();q.moveTo(-.5,0);q.lineTo(.5,0);q.lineTo(0,1);const e=new THREE.ExtrudeGeometry(q,{depth:1,bevelEnabled:false});e.translate(0,0,-.5);return e}),dk(col,.9),0,0,-d/2+.1,w-.1,h-.06,.06,g);[-1,1].forEach(s=>[-1,1].forEach(k=>deStab(g,[s*.15,h,k*d/2],[s*(w/2+.5),.05,k*(d/2+.3)],.02,EBF.seil)));box(1,.3,d-.6,0x8a5a3a,-.55,.22,0,g);box(.9,.1,d-1.2,0x2f6f9f,-.55,.42,.2,g);box(.8,.16,.5,0xf4ead2,-.55,.46,-d/2+.7,g);box(.7,.5,.5,WEF.holz,.65,.25,-d/2+.8,g);R.kasten(x,z,w,d,ry);return g}
function ebTasse(par,x,y,z){cyl(.09,.13,0xf6f4ee,x,y+.07,z,par);cyl(.075,.02,0xb8843a,x,y+.135,z,par)}
function ortGleisbau(){const R=rahmen('Gleisbaustelle'),g=R.g,Z=-3.6;ebBoden(R,13,0xc8a87a,0xd8bc90,0xb0926a);
  ebGleis(R,[[-11.6,Z],[0,Z],[11.6,Z]],{schwellen:[0,.86],schienen:[0,.5],kurz:-1,kurzBis:.5});box(6.6,.2,.16,EBF.schiene,3.3,.34,Z-.86,g);box(6.6,.05,.3,0x8a8680,3.3,.26,Z-.86,g);
  /* vier Menschen legen gemeinsam eine Schiene ab */
  {const f=grp(3.4,0,Z+.86,g);f.userData.fahrt=1;box(6.4,.2,.16,0xc4c0ba,0,0,0,f,true);box(6.4,.05,.3,0x9a968f,0,-.09,0,f);const A=t=>.72+Math.sin(t*.9)*.32;bewegt(f,t=>{f.position.y=2.1-Math.cos(A(t))+.02});
    [[-2.6,1,9,{frau:false,hut:0,tuch:0,haut:0xe0b088,hr:0x1a1410,j:0x3a5a8a},1],[-.9,-1,12,{frau:false,hut:0,haut:0xf2cfae,hr:0xb8582a,weste:1},0],[.9,1,4,{frau:false,hut:1,haut:0x6a4430,hr:0x1a1410,j:0xd8c8a8},0],[2.6,-1,13,{frau:false,hut:0,tuch:0,haut:0xe0b088,hr:0x1a1410,j:0x5a7a6a},1]].forEach(p=>{const m=weR(R,3.4+p[0],Z+.86+p[1]*.72,p[1]>0?Math.PI:0,p[2],p[3]);if(p[4])ebStrohhut(m);else if(p[2]===12)ebMuetze(m,0x6a5a48);['al','ar'].forEach(a=>bewegt(m[a],t=>{m[a].rotation.x=-A(t)}))})}
  /* zwei schlagen im Wechsel die Nägel ein */
  {const N=[-1.6,Z+.62];cyl(.07,.4,0x3a3c42,N[0],.5,N[1],g);cyl(.13,.06,0x3a3c42,N[0],.7,N[1],g);const a=weR(R,N[0],N[1]+2.25,Math.PI,15,{frau:false,hut:1,haut:0x8c5c3e,hr:0x1a1410}),b=weR(R,N[0]-2.25,N[1],Math.PI/2,0,{frau:false,hut:0,haut:0xe8b98f,hr:0xb8582a,j:0x4a7a5a});ebMuetze(b,0x4a5a4a);[a,b].forEach((m,i)=>{ebHammer(m);bewegt(m.ar,t=>{const u=Math.max(0,Math.sin(t*2.6+i*Math.PI));m.ar.rotation.x=-(.98+u*1.7)});bewegt(m.al,t=>{const u=Math.max(0,Math.sin(t*2.6+i*Math.PI));m.al.rotation.x=-(.8+u*1.5);m.al.rotation.z=.4})});for(let i=0;i<16;i++)R.i('box',-10.6+i*.55*1.2,.38,Z+(i%2?1:-1)*.64,.09,.14,.09,0x3a3c42)}
  weFass(g,-3.6,-1.2,.55,0x3a3c42);R.k(-3.6,-1.2,.4);for(let i=0;i<6;i++)box(.07,.34,.07,0x4a4e58,-3.7+(i%3)*.12,.8,-1.28+(i%2)*.14,g);
  /* Flachwagen bringt Schienen und Schwellen */
  {const w=ebFlachwagen(g,5,0x7a3a2a);w.position.set(-8.6,0,Z);for(let i=0;i<5;i++)box(4.8,.17,.14,i%2?0xa09c96:EBF.schiene,0,1.6,-.9+i*.26,w);for(let j=0;j<2;j++)for(let i=0;i<5;i++)box(.4,.26,1.1,i%2?EBF.schwelle:0x7a563a,-1.6+i*.6,1.63+j*.28,.5,w,true);R.kasten(-8.6,Z,5.2,2.4,0)}
  /* Schotterkarre: vom Haufen zum Gleis und zurück */
  {const m=weLaeufer(R,spl([[4.4,.6],[7.4,.5],[8.9,1.2],[8.8,2.6],[7,3.1],[4.4,2.9],[3.3,1.8],[4.4,.6]],1),1.3,0,2,{frau:false,hut:1,haut:0xc89468,weste:1});m.al.rotation.x=m.ar.rotation.x=-.45;const k=grp(0,.02,1.25,m.g);const b=mesh(bwGeo('ebMulde',()=>new THREE.CylinderGeometry(1,.62,1,4)),WEF.holz,0,.62,0,.72,.5,.72,k,true);b.rotation.y=Math.PI/4;sph(.48,EBF.schotterH,0,.84,0,k,1,.42,1);[-1,1].forEach(s=>deStab(k,[s*.42,.42,.4],[s*.46,.72,-1],.05,WEF.holzD));const r=weRad(k,0,.3,.78,.3,WEF.eisen);r.rotation.y=Math.PI/2}
  {const q=R;for(let i=0;i<46;i++){const a=i*2.4,r=Math.sqrt(i/46)*1.9;q.i('kant',9.4+Math.cos(a)*r,.2+(1.9-r)*.52,4.9+Math.sin(a)*r,.36,.3,.34,[EBF.schotterH,0x9a8a74,0xb0a084][i%3],i)}mesh(bwGeo('ebHaufen',()=>new THREE.CylinderGeometry(.1,1,1,12)),0xa49478,9.4,.55,4.9,1.9,1.1,1.9,g);R.k(9.4,4.9,1.9);const s=cyl(.05,1.6,WEF.holzH,8.5,1.3,5.8,g);s.rotation.z=.5;box(.4,.5,.05,0x6a6e78,8.9,.62,5.8,g).rotation.z=.5}
  /* Zelt, Feuer und Tee: abgekochter Tee in kleinen Tassen */
  ebZelt(R,-8.4,3.2,.9,0xf0e6cc,3.4,3.6);{const p=R.P(-5,1.8);feuer(p[0],p[1],.55);const q=grp(-5,0,1.8,g);[0,2.1,4.2].forEach(a=>deStab(q,[Math.cos(a)*1,0,Math.sin(a)*1],[0,2.5,0],.05,WEF.holzD));cyl(.02,1,WEF.eisen,0,2,0,q);sph(.36,0x2e3036,0,1.3,0,q,1,.85,1);cyl(.16,.08,0x3e4048,0,1.6,0,q);deStab(q,[.28,1.3,0],[.62,1.55,0],.06,0x2e3036);rauch(q,.5,1.6,0)}
  {const q=tischL(g,-5.2,5.2,2.6,1.1,WEF.holzH,.25);for(let i=0;i<5;i++)ebTasse(q,-1+i*.42,1.01,.25);weKiste(q,.95,1.01,-.15,.5,.2,0xb8443a);const m=weMensch(-.2,-1.1,0,18,{frau:false,hut:0,tuch:0,haut:0xe8c098,hr:0x1a1410,j:0x4a5a7a},q);ebStrohhut(m);weHand(m,'ar',f=>{const k=grp(0,-.12,.1,f);sph(.22,0x6a8ab0,0,0,0,k,1,.9,1);cyl(.1,.06,0x6a8ab0,0,.2,0,k);deStab(k,[0,0,.18],[0,.16,.4],.04,0x6a8ab0);bewegt(k,t=>{k.rotation.x=.5+Math.sin(t*1.2)*.35})},1.25);m.al.rotation.x=-.7;R.kasten(-5.2,5.2,2.7,1.2,.25);R.k(-5.6,4.1,.6)}
  /* Landvermesserin mit Messgerät auf drei Beinen, Messlatte */
  {const q=grp(8.6,0,-7.2,g);[0,2.1,4.2].forEach(a=>deStab(q,[Math.cos(a)*.75,0,Math.sin(a)*.75],[0,1.75,0],.05,WEF.holzH));cyl(.2,.12,WEF.messing,0,1.8,0,q);const o=grp(0,2.05,0,q);box(.2,.3,.2,WEF.messing,0,-.06,0,o);const c=cyl(.11,1.1,WEF.messing,-.05,.1,0,o);c.rotation.z=Math.PI/2;const c2=cyl(.15,.2,0x2a2a2e,-.6,.1,0,o);c2.rotation.z=Math.PI/2;bewegt(o,t=>{o.rotation.y=Math.sin(t*.6)*.25});const m=weR(R,9.9,-7.2,-Math.PI/2,3,{frau:true,haube:0,hut:1,haut:0xc89468,hr:0x2a1d14,j:0x8a9a6a});m.ar.rotation.x=-1.5;armSchwung(m,'al',1.2,.2,1.5,0);R.k(8.6,-7.2,.8);const l=grp(-3.4,0,-7.6,g);for(let i=0;i<8;i++)box(.24,.4,.08,i%2?EBF.rot:0xf6f4ee,0,.2+i*.4,0,l,true);R.k(-3.4,-7.6,.25)}
  /* der goldene Nagel in der letzten, polierten Schwelle */
  {const q=grp(6.2,0,7,g);q.rotation.y=-.35;[-1,1].forEach(x=>box(.5,.7,.9,0x9a8a78,x,.35,0,q,true));box(3.2,.34,.8,0x5a2a18,0,.87,0,q,true);box(3.24,.06,.5,0x8a4a2a,0,1.05,0,q);const n=grp(0,1.06,0,q);n.userData.fahrt=1;cyl(.13,.9,0xf2c230,0,.4,0,n,true);cyl(.26,.14,0xffd850,0,.9,0,n,true);const s=[0,1,2,3].map(i=>foLeucht(n,gSph,0xfff6c0,Math.cos(i*1.6)*.42,.5+i*.2,Math.sin(i*1.6)*.42,.06));s.forEach((o,i)=>bewegt(o,t=>{o.scale.setScalar(.02+Math.max(0,Math.sin(t*2.4+i*1.6))*.07)}));[-1.4,1.4].forEach((x,k)=>{const f=grp(x,1,0,q);cyl(.04,1.8,WEF.creme,0,.9,0,f);const w=grp(0,1.5,0,f);box(.8,.5,.04,[EBF.rot,0x2f6f9f][k],.42,0,0,w);bewegt(w,t=>{w.rotation.y=Math.sin(t*1.7+k)*.4})});R.kasten(6.2,7,3.4,1.1,-.35)}
  ebSchwellen(R,-7.6,-8,.2,5);ebSchwellen(R,1.2,-8.4,-.1,4);ebSchienenStapel(R,4.9,-8,0,4.2);weFass(g,-10.4,-.4,.9,EBF.wasser);R.k(-10.4,-.4,.6);weKiste(g,-9.6,0,6.4,1.1,.3);weKiste(g,-8.4,0,7.2,.9,.8);R.kasten(-9,6.8,2.4,1.5,.5);[[10.8,-1.2]].forEach(p=>{const q=R.P(p[0],p[1]);weSalbei(q[0],q[1],.8)});{const q=R.P(-5.4,9.4);weLaterne(q[0],q[1])}ebRand(R,13,(x,z)=>Math.abs(z-Z)<2)}

/* ---------- Draisinen-Strecke: Handhebel-Draisine pumpt aus dem Schuppen heraus und zurück, Weiche, Werkstatt ---------- */
function ebDraisine(par){const g=grp(0,0,0,par);box(4.4,.22,1.7,0x8a3a2a,0,1.22,0,g,true);for(let i=0;i<8;i++)box(.52,.06,1.8,i%2?WEF.holzH:WEF.holz,-1.93+i*.55,1.36,0,g);const W=[];[-1.2,1.2].forEach(x=>{const a=cyl(.07,2,WEF.eisen,x,.88,0,g);a.rotation.x=Math.PI/2;[-1,1].forEach(z=>{const w=grp(x,.88,z*.86,g);const r=cyl(.44,.12,0x3a3c42,0,0,0,w,true);r.rotation.x=Math.PI/2;const r2=cyl(.34,.14,EBF.gelb,0,0,0,w);r2.rotation.x=Math.PI/2;[0,1.57].forEach(q=>{const b=box(.78,.1,.17,0x3a3c42,0,0,0,w);b.rotation.z=q});W.push(w)})});[-1,1].forEach(z=>{deStab(g,[-.55,1.35,z*.28],[0,2.75,z*.2],.07,WEF.eisen);deStab(g,[.55,1.35,z*.28],[0,2.75,z*.2],.07,WEF.eisen)});cyl(.09,.6,WEF.messing,0,2.75,0,g).rotation.x=Math.PI/2;
  const h=grp(0,2.75,0,g);box(1.9,.14,.14,WEF.eisen,0,0,0,h,true);[-1,1].forEach(s=>{const c=cyl(.07,1.5,WEF.holzH,s*.92,0,0,h,true);c.rotation.x=Math.PI/2});const st=box(.08,1.1,.08,WEF.messing,.5,2.2,.34,g);
  const M=[[1,{frau:true,hose:1,hut:1,haube:0,haut:0x8c5c3e,hr:0x1a1410,j:0xd8a030}],[6,{frau:false,hut:1,haut:0xe0b088,hr:0x1a1410,weste:1}]].map((q,i)=>{const s=i?1:-1,m=weMensch(s*1.78,0,-s*Math.PI/2,q[0],q[1],g);m.g.position.y=1.39;return[m,s]});
  return{g,setz:(x,ph)=>{W.forEach(w=>{w.rotation.z=-x/.44});const a=Math.sin(ph)*.42;h.rotation.z=a;st.position.y=2.05+Math.sin(a)*.5;M.forEach(q=>{const y=2.75+Math.sin(a)*.92*q[1],w=Math.acos(Math.max(-1,Math.min(1,(3.49-y)/1.0)));q[0].al.rotation.x=q[0].ar.rotation.x=-w;q[0].kopf.rotation.x=.12-Math.sin(a)*q[1]*.35})},M,h,st,W}}
function ortDraisine(){const R=rahmen('Draisinen-Strecke'),g=R.g,Z=-4.8;ebBoden(R,13,0xc8b484,0xd8c698,0xb09c6c);
  ebGleis(R,[[-10.6,Z],[0,Z],[11,Z]]);const AB=spl([[.4,Z],[3,Z-.45],[5.8,Z-2],[8.6,Z-4.2]],1);ebGleis(R,AB,{});ebPrellbock(R,11.2,Z,Math.PI);{const e=AB[AB.length-1];ebPrellbock(R,e[0]+.3,e[1]-.24,Math.PI-.66)}
  /* Lokschuppen aus Brettern: offenes Tor, Dachluke, Laterne */
  {const q=grp(-8,0,Z,g),w=5,d=4.8,h=5.3,C=0x9a4a36;box(w,h,.2,C,0,h/2,-d/2,q,true);box(w,h,.2,C,0,h/2,d/2,q,true);box(.2,h,d,C,-w/2,h/2,0,q,true);for(let i=1;i<Math.round(w/.6);i++)[-1,1].forEach(s=>box(.06,h,.06,dk(C,.78),-w/2+i*.6,h/2,s*(d/2+.11),q));for(let i=1;i<8;i++)box(.06,h,.06,dk(C,.78),-w/2-.11,h/2,-d/2+i*.6,q);[-1,1].forEach(a=>[-1,1].forEach(b=>box(.3,h,.3,WEF.creme,a*w/2,h/2,b*d/2,q)));deDach(q,0,h,0,w,d,2,0x4a5250,C);box(.3,.7,d-.2,WEF.creme,w/2,h-.3,0,q,true);{const k=grp(0,0,d/2+.1,q);weFenster(k,-.2,2.8,.02,1.5,1.5,WEF.creme,0xf4d890);for(let i=0;i<3;i++){const a=grp(1.5,1.6+i*.75,.12,k);box(.1,.6,.06,WEF.holzH,0,0,0,a);box(.4,.14,.1,0x6a6e78,0,.3,0,a)}}{const k=grp(0,0,-d/2-.1,q);k.rotation.y=Math.PI;[-1.1,1.1].forEach(x=>weFenster(k,x,2.8,.02,1.2,1.4,WEF.creme))}{const k=grp(-w/2-.1,0,0,q);k.rotation.y=-Math.PI/2;weFenster(k,0,3,.02,1.4,1.4,WEF.creme)}
    [-1,1].forEach(s=>{const t=grp(w/2+.1,0,s*(d/2),q);t.rotation.y=s*.25;box(.14,4.6,2.1,0x3f6a5a,.05,2.4,s*1.1,t,true);[.8,3.9].forEach(y=>box(.2,.2,2.1,WEF.creme,.07,y,s*1.1,t));const b=box(.2,.18,3.4,WEF.creme,.07,2.35,s*1.1,t);b.rotation.x=s*1.0});box(.9,1.4,.9,0x4a5250,0,h+2.3,0,q,true);box(1.2,.14,1.2,0x3a4240,0,h+3.05,0,q);foLeucht(q,gSph,0xffe6a0,w/2+.3,h-.1,0,.18,.26,.18);
    /* Schild: Draisine als Bild */
    {const k=grp(0,5.1,d/2+.2,q);box(2.6,1.1,.1,WEF.creme,0,0,0,k);box(1.5,.12,.06,EBF.rot,0,-.14,.08,k);box(.1,.4,.06,WEF.eisen,0,.1,.08,k);box(1.1,.08,.06,WEF.eisen,0,.3,.09,k).rotation.z=.25;[-.5,.5].forEach(x=>{const r=cyl(.16,.08,WEF.eisen,x,-.3,.08,k);r.rotation.x=Math.PI/2})}R.kasten(-8,Z,5.4,5,0)}
  /* die Draisine */
  {const D=ebDraisine(g),X=t=>.6+8.2*Math.sin(t*.26);D.g.userData.fahrt=1;D.g.position.z=Z;bewegt(D.g,t=>{const x=X(t);D.g.position.x=x;D.setz(x,x*1.5+t*.6)});D.W.concat([D.h,D.st]).forEach(o=>{o.userData.keep=1});D.M.forEach(q=>{[q[0].al,q[0].ar,q[0].kopf].forEach(o=>{o.userData.keep=1})})}
  for(let i=0;i<8;i++)R.kasten(-4.4+i*2.05,Z,2.1,2.4,0);
  /* Weiche mit Stellhebel, rot-weißer Laterne und Wärter */
  {const q=grp(1.9,0,Z+2.2,g);box(1.1,.2,.7,WEF.holzD,0,.12,0,q);box(.24,1,.24,WEF.eisen,0,.6,0,q);const a=grp(0,.7,.16,q);box(.1,1.5,.1,WEF.messing,0,.7,0,a);sph(.14,EBF.rot,0,1.5,0,a);bewegt(a,t=>{a.rotation.z=Math.sin(t*.5)*.5});const s=grp(-.5,0,-.3,q);cyl(.06,2.4,WEF.eisen,0,1.2,0,s);const k=grp(0,2.5,0,s);box(.5,.5,.5,0x2a2a2e,0,0,0,k,true);[0,1.571,3.142,4.712].forEach((r,i)=>{const f=grp(0,0,0,k);f.rotation.y=r;foLeucht(f,gBox,i%2?0xf6f4ee:0xff5a40,0,0,.26,.3,.3,.03)});bewegt(k,t=>{k.rotation.y=(Math.sin(t*.5)*.5+.5)*1.571});deStab(q,[0,.2,-.2],[-.6,.2,-1.8],.05,WEF.eisen);const m=weMensch(.95,.15,-1.2,10,{frau:false,hut:0,haut:0xd8a07a,hr:0x2a1d14,weste:1},q);ebMuetze(m,0x2f4a6a);armSchwung(m,'ar',1.05,.25,.5,0);R.kasten(2.2,Z+2.2,2.6,1,0)}
  R.kasten(-2.4,Z+2.2,5,2,0);R.kasten(5.4,Z+2.2,3.6,2,0);R.kasten(9,Z+2.2,3.6,2,0);ebSeil(R,[-4.9,Z+3.3],[.2,Z+3.3],3);ebSeil(R,[3.7,Z+3.3],[10.6,Z+3.3],4);
  /* Kinder feuern an, Familie schaut zu */
  [[-3.2,-.2,5,.2,1],[-1.8,.1,14,-.1,0],[5,-.1,9,.15,1]].forEach((p,i)=>{const k=weR(R,p[0],p[1],Math.PI+p[3],p[2],{kind:1,hut:i===1});armSchwung(k,p[4]?'ar':'al',2.5,.45,4+i,i)});{const b=grp(7.6,0,1.1,g);b.rotation.y=Math.PI+.15;weBank(b,0,0,0,3);const m=weMensch(-.6,0,0,7,{sitzt:1,y:.67,haube:1},b);armSchwung(m,'ar',1.6,.3,3,0);korb(.8,0,0xe05a3a,b).position.y=.68;R.kasten(7.6,1.1,3.1,1,.15)}
  /* Flachwagen mit Werkzeug auf dem Nebengleis */
  {const w=ebFlachwagen(g,3,0x3f6a5a);w.position.set(7.3,0,Z-3.15);w.rotation.y=-.0+.64;w.rotation.y=-.64;weKiste(w,-.8,1.5,-.4,.8,.2);box(1.3,.5,.6,EBF.rot,.6,1.75,.4,w,true);for(let i=0;i<3;i++){const c=cyl(.05,1.8,WEF.holzH,.2,1.58+i*.06,-.5+i*.2,w);c.rotation.z=Math.PI/2}R.kasten(7.3,Z-3.15,3.2,2.2,-.64)}
  /* Werkstatt: Werkbank mit Schraubstock, Mechanikerin prüft einen Radsatz */
  {const q=grp(-8.2,0,3.4,g);q.rotation.y=.9;box(3.4,.18,1.2,WEF.holzH,0,1.1,0,q,true);[-1.4,1.4].forEach(x=>box(.2,1.05,1,WEF.holzD,x,.53,0,q));box(3.4,1.7,.12,WEF.holz,0,2.1,-.6,q,true);[-1.2,-.6,0,.6,1.2].forEach((x,i)=>{box(.1,.8,.06,i%2?WEF.holzH:0x6a6e78,x,2.2,-.5,q);box(.4,.16,.1,i%2?0x6a6e78:EBF.rot,x,2.6,-.48,q)});box(.5,.4,.4,0x4a5a6a,-.9,1.38,.1,q);const s=cyl(.04,.7,WEF.eisen,-.9,1.4,.4,q);s.rotation.z=Math.PI/2;cyl(.16,.4,0x3f7a5a,.6,1.4,0,q);cone(.1,.3,0x3f7a5a,.6,1.72,0,q);R.kasten(-8.2,3.4,3.5,1.3,.9)}
  {const q=grp(-5.2,0,4.4,g);q.rotation.y=.5;[-1,1].forEach(s=>box(.3,.5,2,WEF.holzD,s*.5,.25,0,q));const r=grp(0,1,0,q);const a=cyl(.09,2.2,WEF.eisen,0,0,0,r);a.rotation.x=Math.PI/2;[-.86,.86].forEach(z=>{const c=cyl(.62,.14,0x4a4e58,0,0,z,r,true);c.rotation.x=Math.PI/2;[0,1.57].forEach(w=>{const b=box(1.1,.12,.2,EBF.gelb,0,0,z,r);b.rotation.z=w})});bewegt(r,t=>{r.rotation.z=-t*1.3});R.kasten(-5.2,4.4,1.6,2.4,.5);const m=weR(R,-6.1,6,2.5,11,{frau:true,hose:1,hut:0,haube:0,haut:0xe8b98f,hr:0x2a1d14,j:0x3a5a7a});sph(.56,EBF.gelb,0,.16,-.06,m.kopf,1,.8,1);weHand(m,'ar',f=>{box(.1,.7,.08,0x8a8e96,0,-.2,.1,f);box(.3,.16,.1,0x8a8e96,0,-.56,.1,f)});armSchwung(m,'ar',1.1,.3,2,0)}
  ebSchwellen(R,7.6,5.4,.5,3);weFass(g,5,6.8,.8,0x3a3c42);R.k(5,6.8,.5);{const d=hundM(g);d.position.set(3.6,0,1.6);d.rotation.y=1.2;leben(d);R.k(3.6,1.6,.6)}{const q=R.P(5.2,9.2);weLaterne(q[0],q[1])}[[-10.8,-.4],[10.6,2.8]].forEach(p=>{const q=R.P(p[0],p[1]);wePappel(q[0],q[1],.75)});{const q=R.P(-2.4,-9.4);weFels(q[0],q[1],1)}{const q=R.P(1.4,-9.8);weFeige(q[0],q[1],.9)}
  ebRand(R,13,(x,z)=>Math.abs(z-Z)<2)}

function etappeEB(){[ortBahnhof,ortWasserturm,ortHolzbruecke,ortGleisbau,ortDraisine].forEach(f=>{try{f()}catch(e){console.error('Fehler in '+f.name+':',e)}})}
/* ---------- Teil go.js ---------- */
/* ==================== Gebiet Goldrausch (5 Orte, Kürzel go) ==================== */
/* Lokale Koordinaten je Ort: +z zeigt zum Eingang. */
const GOF={gold:0xf2c230,goldD:0xd8a020,kies:0x9a8a78,kiesD:0x7c6e60,nass:0xa88458,fels:[0xa4603c,0x8e5034,0xb87048,0x7e4630],blech:0x8a9098,blechD:0x5a6068,strahl:0x78b8dc,schaum:0xa8d0f0,grau:[0xa39a8e,0x8f867a,0xb0a698,0x7f766b],seil:0xd8c498};
/* Boden: Scheibe, Flecken, Kiesel */
function goBoden(R,r,c,F,kies,innen){R.sch(0,0,r,c,.04);
  /* obere Lage in einem Stück, mit Aussparung für den Weg */
  {const G=bwGeo('goPlatz'+r,()=>{const s=new THREE.Shape(),q=r-.25,a0=Math.asin(1.95/q),z1=r*.45;s.moveTo(1.95,z1);for(let i=0;i<=34;i++){const a=a0+(6.2832-2*a0)*i/34;s.lineTo(Math.sin(a)*q,Math.cos(a)*q)}s.lineTo(-1.95,z1);s.closePath();const e=new THREE.ExtrudeGeometry(s,{depth:.06,bevelEnabled:false});e.rotateX(Math.PI/2);return e});const m=mesh(G,c,0,.08,0,1,1,1,R.g);m.receiveShadow=true}
  for(let i=0;i<30;i++){const a=i*2.4,q=Math.sqrt(i/30)*(r-1.3);if(Math.abs(Math.cos(a)*q)<3.6&&Math.sin(a)*q>r*.3)continue;R.i('rund',Math.cos(a)*q,.079+(i%4)*.004,Math.sin(a)*q,1+(i%3)*.4,.03,.75+(i%2)*.25,F[i%F.length],i)}
  for(let i=0;i<(kies||26);i++){const a=i*2.4+1,q=Math.sqrt((i+2)/(kies+3||29))*(r-.6),x=Math.cos(a)*q,z=Math.sin(a)*q;if(Math.abs(x)<2.4&&z>r*.4||innen&&innen(x,z))continue;R.i('kant',x,.1,z,.14+(i%3)*.07,.1,.13+(i%2)*.06,i%2?GOF.kies:GOF.kiesD,i)}}
/* Rand: Gras, Salbei, kleine Felsen; frei(lx,lz) wahr = hier nichts hinsetzen */
function goRand(R,r,frei){for(let i=0;i<30;i++){const a=i/30*6.283+.1,q=r-.5-(i*7%5)*.2,x=Math.cos(a)*q,z=Math.sin(a)*q;if(Math.abs(x)<3.6&&z>0||frei&&frei(x,z))continue;const p=R.P(x,z);if(wegAbstand(p[0],p[1])<1)continue;
  if(i%5===0)weSalbei(p[0],p[1],.75);else if(i%5===2){R.i('kant',x,.35,z,.62,.5,.55,GOF.fels[i%4],i);R.k(x,z,.55)}else{svGras(p[0],p[1],1.2);svGras(p[0]+.55,p[1]+.25,1)}}}
/* Geröllhaufen (Instanzen) mit Goldkörnern */
function goHaufen(R,x,z,r,h,c,gold){for(let i=0;i<14;i++){const a=i*2.4,q=Math.sqrt(i/14)*r*.8,s=r*(.42-.012*i);R.i('kant',x+Math.cos(a)*q,Math.max(.12,h*(1-q/r)*.55),z+Math.sin(a)*q,s,s*.75,s,i%3?c:dk(c,.82),i)}for(let i=0;i<(gold||0);i++){const a=i*2.1,q=r*(.3+.12*(i%4));R.i('kant',x+Math.cos(a)*q,h*(1-q/r)*.6+r*.28,z+Math.sin(a)*q,.13,.11,.12,GOF.gold,i)}}
/* Werkzeuge: stehen mit dem Blatt unten */
function goSchaufel(par,x,y,z,rz,rx){const g=grp(x,y,z,par);g.rotation.set(rx||0,0,rz||0);cyl(.05,1.7,WEF.holzH,0,1.25,0,g);box(.42,.5,.06,GOF.blech,0,.24,0,g);box(.34,.08,.08,WEF.holzD,0,2.1,0,g);return g}
function goHacke(par,x,y,z,rz,rx){const g=grp(x,y,z,par);g.rotation.set(rx||0,0,rz||0);cyl(.05,1.7,WEF.holzH,0,.85,0,g);[-1,1].forEach(s=>{const b=box(.55,.11,.1,GOF.blechD,s*.26,1.62,0,g);b.rotation.z=-s*.28});return g}
/* Mensch arbeitet mit der Spitzhacke: beide Arme, Hacke in der Hand */
function goHacken(m,ph){[m.al,m.ar].forEach(A=>{bewegt(A,t=>{const q=Math.sin(t*2.6+ph);A.rotation.x=-(1.75+q*.85);A.rotation.z=A===m.al?.28:-.28})});weHand(m,'ar',f=>{const s=cyl(.05,1.5,WEF.holzH,-.2,0,.5,f);s.rotation.x=Math.PI/2;const b=box(.1,1,.12,GOF.blechD,-.2,-.05,1.2,f);b.rotation.x=.1})}
/* Mensch schaufelt: Schaufel pendelt vor dem Körper */
function goSchaufeln(m,ph){const s=grp(0,1.2,.62,m.g);const q=goSchaufel(s,0,-1.3,.1,0,0);q.position.set(0,-1.3,0);bewegt(s,t=>{const a=Math.sin(t*2+ph);s.rotation.x=-.75-a*.4;s.rotation.y=Math.sin(t*2+ph-1.1)*.35});m.al.rotation.x=-.8;m.al.rotation.z=.3;armSchwung(m,'ar',1.05,.25,2,ph);m.ar.rotation.z=-.3}
/* Goldpfanne, wird im Kreis geschwenkt */
function goPfanne(par,x,y,z,s,voll){const g=grp(x,y,z,par);s=s||1;mesh(bwGeo('goPfanne',()=>new THREE.CylinderGeometry(1,.68,1,12)),GOF.blechD,0,0,0,.52*s,.2*s,.52*s,g,true);cyl(.45*s,.03,voll===2?0x3e444c:voll?0x7a6248:GOF.strahl,0,.1*s,0,g);if(voll!==2)for(let i=0;i<5;i++)sph(.055*s,GOF.gold,Math.cos(i*1.3)*.2*s,.13*s,Math.sin(i*1.3)*.22*s,g);return g}
function goWaschen(m,ph){m.al.rotation.x=m.ar.rotation.x=-.95;m.al.rotation.z=.22;m.ar.rotation.z=-.22;const p=goPfanne(m.g,0,1.12,.92,1);bewegt(p,t=>{const a=t*3.4+ph;p.position.set(Math.cos(a)*.1,1.12,.92+Math.sin(a)*.08);p.rotation.set(Math.sin(a)*.16+.1,0,Math.cos(a)*.16)});return p}
/* Maultier mit Packsattel; o.last: Körbe mit Steinen oder Säcken */
const goMuli=automerge(function(par,o){o=o||{};const F=[0x8a6e54,0x6a5a4c][(o.k||0)%2];return svVier(par,Object.assign({f:F,b:0xd8c8b0,h:1.2,bl:1,bh:.52,bw:.43,lr:.11,socke:0xd8c8b0,huf:0x2a2018,nl:.8,nr:.25,na:.5,hr:.36,hl:1.55,ht:.4,sc:0xe8dcc8,ohr:[2,'spitz'],ohrInnen:0xd8b0a0,sl:.8,sq:0x2a201a,grasen:.6,
  x:(g,k,kh,nk)=>{for(let i=0;i<4;i++)sph(.12,0x2a201a,-.22,.12+i*.22,0,nk,.7,1.2,.5);cyl(.27,.05,WEF.leder,.42,-.04,0,kh).rotation.z=Math.PI/2;box(1,.07,.96,0x3a6a8a,-.05,1.98,0,k);box(.8,.16,.6,WEF.leder,-.05,2.08,0,k);[-1,1].forEach(z=>{if(o.last==='sack'){sph(.4,0xd8c49a,-.05,1.7,z*.62,k,1.05,1.1,.7);sph(.14,0xb8a070,-.05,2.14,z*.62,k)}else{box(.95,.6,.46,WEF.holzH,-.05,1.65,z*.66,k);box(1,.1,.5,WEF.holz,-.05,1.9,z*.66,k);for(let i=0;i<3;i++)sph(.2,i===1?GOF.goldD:GOF.kies,-.32+i*.28,1.98,z*.66,k)}})}},o))});
function goMuliR(R,x,z,ry,o){const p=goMuli(R.g,o);p.position.set(x,0,z);p.rotation.y=ry;leben(p);R.kasten(x+Math.cos(ry)*.3,z-Math.sin(ry)*.3,3.1,1.5,ry);return p}

/* ---------- Goldwasch-Bach: Quelle fällt über Felsen, Bach läuft in den Fluss, Waschrinne, Wiege, Pfannen ---------- */
const GO_BACH=[[8.4,-1],[4.8,-2.3],[.6,-2.6],[-3.4,-4.2],[-7.4,-5.9],[-10.2,-8.2],[-13.2,-11.4]];
function goBand(g,P,w,y,col){const V=[],N=[],I=[],n=P.length;P.forEach((p,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(n-1,i+1)],dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz)||1,q=w/2*(1+.1*Math.sin(i*1.3));V.push(p[0]-dz/l*q,y,p[1]+dx/l*q,p[0]+dz/l*q,y,p[1]-dx/l*q);N.push(0,1,0,0,1,0);if(i<n-1){const k=i*2;I.push(k,k+1,k+2,k+1,k+3,k+2)}});const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(new Float32Array(V),3));G.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(N),3));
  /* Dreiecke nach oben drehen */
  {const A=new THREE.Vector3(V[0],0,V[2]),B=new THREE.Vector3(V[3],0,V[5]),C=new THREE.Vector3(V[6],0,V[8]);if((B.x-A.x)*(C.z-A.z)-(B.z-A.z)*(C.x-A.x)>0)for(let i=0;i<I.length;i+=3){const t=I[i];I[i]=I[i+1];I[i+1]=t}}
  G.setIndex(I);const m=new THREE.Mesh(G,mat(col));m.receiveShadow=true;g.add(m);return m}
function ortGoldbach(){const R=rahmen('Goldwasch-Bach'),g=R.g;goBoden(R,13,0xc8a874,[0xd4b684,0xbc9a68,0xb09060,0xb8ae68],40);
  const S=spl(GO_BACH,1),nah=(x,z)=>{let m=99;S.forEach(p=>{m=Math.min(m,Math.hypot(p[0]-x,p[1]-z))});return m};
  goBand(g,S,4.6,.105,GOF.nass);goBand(g,S,3.3,.15,WASSER);goBand(g,S,1.5,.168,0x5a90e4);
  bwRund(g,2.9,.1,GOF.nass,8.6,.06,-.9);mesh(gDisc,WASSER,8.6,.06,-.9,2.25,.18,2.25,g);
  /* Strömung: helle Streifen laufen bachab */
  {const B=bahn(S),L=B.L-14;for(let i=0;i<12;i++){const s=box(.8,.012,.09,GOF.schaum,0,.178,0,g),o=(i%3-1)*.75;bewegt(s,t=>{const p=B.at(((t*1.5+i*L/12)%L+L)%L),l=Math.hypot(p[2],p[3])||1;if(p[0]<-13)return;s.position.set(p[0]-p[3]/l*o,.178,p[1]+p[2]/l*o);s.rotation.y=Math.atan2(-p[3],p[2])})}}
  /* Kiesel am Ufer */
  for(let i=3;i<S.length-3;i+=1)[-1,1].forEach(s=>{const a=S[i],b=S[i+1],dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz)||1,q=1.95+(i%3)*.16,x=a[0]-dz/l*q*s,z=a[1]+dx/l*q*s;if(Math.abs(x-.6)<1.7||x*x+z*z>169)return;R.i('kant',x,.16,z,.26+(i%4)*.07,.2,.24,[0xb0a498,0x8e8478,0xc8bcae,0xa4603c][(i+s+4)%4],i)});
  /* Felsen mit Wasserfall */
  [[11.3,-2.9,1.7,2.7],[9,-4.5,2,3.3],[11.6,-.2,1.1,1.5],[6.9,-3.9,1.1,1.7]].forEach((p,i)=>{R.i('kant',p[0],p[3]*.5,p[1],p[2],p[3]*.72,p[2]*.92,GOF.fels[i],i);R.i('kant',p[0]-.1,p[3]*.98,p[1]-.1,p[2]*.8,p[3]*.22,p[2]*.75,0xd08a58,i+.4);R.k(p[0],p[1],p[2]*.95)});
  {const w=grp(9,0,-2.45,g);w.scale.set(1.25,1,1);box(1.3,.16,1.5,GOF.strahl,0,2.75,-.6,w);box(1.25,2.7,.22,GOF.strahl,0,1.45,.2,w);for(let i=0;i<6;i++){const s=box(.13,.7,.08,0xe8f6fc,-.5+i*.2,2,.33,w);bewegt(s,t=>{s.position.y=2.5-((t*1.9+i*.37)%1)*2.1})}for(let i=0;i<4;i++){const s=sph(.26,0xd0ecfa,-.5+i*.34,.3,.5,w,1,.6,1);bewegt(s,t=>{const a=.75+Math.sin(t*6+i*2)*.25;s.scale.set(.26*a,.16*a,.26*a)})}}
  /* Trittsteine */
  [-1.25,-2.4,-3.55].forEach((z,i)=>{const s=mesh(bwGeo('goTritt',()=>new THREE.CylinderGeometry(.9,1,1,9)),[0xb8aca0,0xa89c90,0xc0b4a6][i],.6+(i-1)*.12,.16,z-.25,1.45,.3,.78,g);s.receiveShadow=true});
  /* Waschrinne: Wasser aus der Pumpe läuft über Querleisten, unten in den Bach */
  {const A=[-3.2,-.4],B=[-9.2,-3.2],L=Math.hypot(B[0]-A[0],B[1]-A[1]),q=grp((A[0]+B[0])/2,1.25,(A[1]+B[1])/2,g);q.rotation.y=Math.atan2(-(B[1]-A[1]),B[0]-A[0]);const n=grp(0,0,0,q);n.rotation.z=-.11;box(L,.1,1.15,WEF.holzD,0,0,0,n,true);[-1,1].forEach(s=>{box(L,.55,.1,WEF.holzH,0,.24,s*.6,n,true);for(let i=0;i<5;i++)box(.12,.6,.1,WEF.holz,-L/2+.3+i*(L-.6)/4,.22,s*.68,n)});box(L-.1,.06,1.06,GOF.strahl,0,.16,0,n);
    for(let i=0;i<11;i++){box(.09,.2,1.06,WEF.holz,-L/2+.5+i*.58,.14,0,n);for(let j=0;j<2;j++)box(.1,.07,.1,GOF.gold,-L/2+.38+i*.58,.22,((i*5+j*3)%7-3)*.14,n)}
    for(let i=0;i<9;i++){const s=box(.5,.02,.1,0xe8f6fc,0,.215,((i*4)%7-3)*.13,n);bewegt(s,t=>{s.position.x=-L/2+.2+((t*2.2+i*.77)%1.0+(i%6))*(L-.6)/6})}
    const f=box(.12,.95,.95,GOF.strahl,L/2+.12,-.05,0,q);f.position.y=-.65;f.rotation.z=.12;
    [[-2.6,1.45],[0,1.2],[2.6,.95]].forEach(p=>[-1,1].forEach(s=>deStab(q,[p[0],-1.25,s*.85],[p[0],-1.25+p[1],s*.35],.08,WEF.holzD)));R.linie(A[0],A[1],B[0]+.5,B[1]-.2,.62);
    /* Pumpe am oberen Ende */
    const u=grp(-2.5,0,.95,g);u.rotation.y=2.4;cyl(.2,2.3,WEF.eisen,0,1.15,0,u,true);cyl(.5,.2,GOF.kies,0,.1,0,u);const a=deStab(u,[0,1.95,0],[.95,1.75,0],.1,WEF.eisen);const st=cyl(.07,.55,GOF.strahl,.95,1.66,0,u);const h=grp(0,2.2,0,u);box(1.5,.1,.1,WEF.eisen,-.65,.1,0,h);bewegt(h,t=>{h.rotation.z=Math.sin(t*2.4)*.26});R.k(-2.5,.95,.5);
    const m=weR(R,-.55,2.8,-2.3,4,{frau:false,hut:1,hose:1});armSchwung(m,'ar',1.35,.26,2.4,0);armSchwung(m,'al',1.35,.26,2.4,0);
    const c=weR(R,-7.6,.7,3.3,2,{frau:false,haut:0xe0b088,hr:0x1a1410,j:0x4a6a8a});goSchaufeln(c,1);goHaufen(R,-9.7,1.5,1.2,1,0x9a7a58,4);R.k(-9.7,1.5,1.1)}
  /* Menschen mit Pfannen am Nordufer und vorn am Teich */
  [[3.7,-5.1,0,5],[-2.9,-6.9,.35,12]].forEach((p,i)=>{const b=weMensch(p[0],p[1],p[2],p[3],{sitzt:1,y:.62,haube:0,hut:1,frau:i===0,hose:1},g);b.bl.rotation.x=-1.05;b.br.rotation.x=-1.2;goWaschen(b,i*2);R.i('kant',p[0],.32,p[1]-.1,.72,.46,.6,0x9a8e82,i);R.k(p[0],p[1],.8)});
  {const k=weR(R,4,.2,2.9,9,{kind:1,hut:1});goWaschen(k,1)}
  /* Wiege (Rocker): Kasten auf Kufen, wird geschaukelt, oben Sieb */
  {const q=grp(7.6,0,5,g);q.rotation.y=-.5;const k=grp(0,.2,0,q);box(2.5,.1,1.2,WEF.holzD,0,.5,0,k,true);[-1,1].forEach(s=>box(2.5,.65,.1,WEF.holzH,0,.8,s*.58,k,true));box(.1,.65,1.2,WEF.holzH,1.2,.8,0,k);[-.8,.8].forEach(x=>{const c=mesh(bwGeo('goKufe',()=>{const s=new THREE.Shape();s.absarc(0,0,1,Math.PI,2*Math.PI,false);s.closePath();return new THREE.ExtrudeGeometry(s,{depth:1,bevelEnabled:false})}),WEF.holz,x-.06,.5,0,.72,.6,.12,k);c.rotation.y=Math.PI/2});
    box(1.1,.35,1.1,WEF.holz,.6,1.28,0,k,true);box(.95,.06,.95,GOF.blech,.6,1.44,0,k);for(let i=0;i<7;i++)sph(.12,i%3?GOF.kies:GOF.gold,.3+(i%3)*.28,1.5,-.3+(i%4)*.2,k);box(1.1,.04,1,GOF.strahl,-.55,.6,0,k);for(let i=0;i<4;i++)sph(.06,GOF.gold,-.9+i*.25,.64,(i%2)*.4-.2,k);const st=cyl(.06,1.5,WEF.holzD,-1,1.6,0,k);st.rotation.z=.15;bewegt(k,t=>{k.rotation.x=Math.sin(t*2.6)*.13});R.kasten(7.6,5,2.7,1.5,-.5);
    const m=weMensch(-1.35,-1.35,.35,7,{haube:1},q);armSchwung(m,'ar',1.25,.16,2.6,0);const w=R.P(0,0);R.k(5.75,3.2,.65)}
  /* Siebtisch: Goldkörner im Sieb, Glasfläschchen, Mädchen staunt */
  {const t=tischL(g,-7.6,5.4,3,1.5,WEF.holz,.45);const s=grp(-.5,1.12,0,t);const r=cyl(.6,.2,WEF.holzH,0,0,0,s,true);cyl(.53,.22,GOF.blech,0,.01,0,s);for(let i=0;i<11;i++){const a=i*2.4,q=Math.sqrt(i/11)*.44;sph(.075+(i%3)*.02,i%4===3?GOF.kies:GOF.gold,Math.cos(a)*q,.15,Math.sin(a)*q,s)}bewegt(s,z=>{s.position.x=-.5+Math.sin(z*5)*.07;s.rotation.y=Math.sin(z*5)*.1});
    for(let i=0;i<3;i++){cyl(.11,.34,0xd8ecf0,.55+i*.32,1.19,-.3,t);cyl(.115,.12,GOF.gold,.55+i*.32,1.09,-.3,t);cyl(.06,.1,WEF.holzD,.55+i*.32,1.4,-.3,t)}goPfanne(t,.9,1.12,.35,.8,1);R.kasten(-7.6,5.4,3.1,1.6,.45);
    const m=weR(R,-8.5,3.6,.4,3,{frau:true,hut:1,hose:1,haut:0x6a4430});m.al.rotation.x=m.ar.rotation.x=-1.1;const k=weR(R,-6.2,7.1,-2.7,6,{kind:1});armSchwung(k,'ar',1.5,.25,2.2,0)}
  /* Nordufer: Schubkarre mit Kies, Maultier, Werkzeug, Kiefern */
  {const q=grp(-1.1,0,-8.8,g);q.rotation.y=.5;box(1.6,.5,1.1,WEF.holzH,0,.95,0,q,true);[-1,1].forEach(s=>{deStab(q,[-1.9,.95,s*.5],[1.1,.55,s*.32],.06,WEF.holzD);deStab(q,[-.7,.8,s*.45],[-.8,0,s*.5],.06,WEF.holzD)});const r=weRad(q,1.15,.45,0,.45);for(let i=0;i<6;i++)sph(.28,[0x9a7a58,0x8a6c4e][i%2],-.5+(i%3)*.5,1.28,(i%2)*.4-.2,q);R.kasten(-1.1,-8.8,2.6,1.2,.5)}
  goMuliR(R,5.2,-8.8,2.6,{k:1,last:'sack'});goHaufen(R,1.6,-9.6,1.1,.9,0x9a7a58,3);R.k(1.6,-9.6,1);goSchaufel(g,2.9,0,-10.2,.2);goHacke(g,.4,0,-10.6,-.25);
  [[-5.6,-9.6,.8],[8.6,-8.2,.85],[-11.3,-1.4,.7],[11.2,3.2,.65]].forEach(p=>{const q=R.P(p[0],p[1]);weKiefer(q[0],q[1],p[2])});
  for(let i=0;i<14;i++){const x=-8.5+i*1.15,z=(i%2?-7.8:-6.4)-(x<-5?1.6:0);if(nah(x,z)>2.6&&Math.abs(x)>1.8){const p=R.P(x,z);svGras(p[0],p[1],1.1,3)}}
  /* vorn: neue Waschrinne im Bau auf zwei Böcken, Stiefel trocknen, Decke mit Werkzeug */
  {const q=grp(-5.4,0,9.6,g);q.rotation.y=-.3;[-1.1,1.1].forEach(x=>{box(.16,.16,1.3,WEF.holzD,x,.85,0,q,true);[-1,1].forEach(s=>deStab(q,[x,.85,s*.45],[x,0,s*.75],.07,WEF.holzD))});box(3.4,.1,1,WEF.holzH,0,.98,0,q,true);box(3.4,.45,.1,WEF.holz,0,1.22,-.5,q,true);[-.9,0].forEach(x=>box(.1,.2,.9,WEF.holz,x,1.12,0,q));box(.6,.12,.12,0x8a3a2e,.8,1.1,.2,q);box(.7,.3,.04,GOF.blech,1.3,1.1,-.1,q).rotation.x=1.4;R.kasten(-5.4,9.6,3.5,1.4,-.3)}
  {const q=grp(6.4,0,8.5,g);q.rotation.y=.3;box(2.6,.04,1.8,0xb84a3a,0,.12,0,q);[-.8,0,.8].forEach(x=>box(.16,.05,1.8,0xf2d090,x,.125,0,q));[0,1].forEach(i=>{const x=-.75+i*.42;box(.26,.55,.28,0x5a3420,x,.42,-.3,q,true);box(.27,.18,.5,0x4a2a1a,x,.22,-.2,q)});const b=box(.75,.5,.5,0x4a7a5a,.7,.36,-.3,q,true);cyl(.14,.26,0xf4f0e8,.2,.28,.4,q);R.kasten(6.4,8.5,2.2,1.4,.3)}
  weFass(g,9.8,7.2,.85,0x78b0c8);R.k(9.8,7.2,.6);{const k=weKiste(g,3.6,0,6.4,1,.3);goPfanne(k,0,.9,0,.75);R.k(3.6,6.4,.75)}
  goRand(R,13,(x,z)=>nah(x,z)<3||x<-9&&z<-6||x>7&&z<1)}

/* ---------- Goldmine: Berg mit Stollen zum Hineingehen, Lore auf Schienen, Kipprampe, Haspel, Maultier ---------- */
function goLore(par){const g=grp(0,0,0,par);box(1.9,.16,.9,WEF.eisen,0,.5,0,g,true);[[.6,1],[.6,-1],[-.6,1],[-.6,-1]].forEach(p=>{const c=cyl(.32,.14,0x2a2c32,p[0],.32,p[1]*.52,g);c.rotation.x=Math.PI/2;const d=cyl(.12,.2,GOF.blech,p[0],.32,p[1]*.54,g);d.rotation.x=Math.PI/2});
  const k=grp(.75,.62,0,g);box(1.9,.1,1.15,0x5a4a40,-.75,.05,0,k,true);[-1,1].forEach(s=>{const b=box(2.05,.95,.1,0x7a6456,-.75,.52,s*.62,k,true);b.rotation.x=s*.14;box(2.1,.1,.14,WEF.eisen,-.75,1,s*.7,k);[-1.45,-.75,-.05].forEach(x=>{const c=box(.1,.95,.06,WEF.eisen,x,.52,s*.7,k);c.rotation.x=s*.14})});[-1.75,.25].forEach(x=>box(.1,.95,1.35,0x7a6456,x,.52,0,k,true));
  const erz=grp(-.75,.85,0,k);for(let i=0;i<9;i++)mesh(SV_GEO.kant,i%3===1?GOF.gold:[0x8a6a54,0x6e5242][i%2],-.65+(i%4)*.42,(i>5?.3:.08),(i%3-1)*.34,.3,.26,.28,erz);return{g,k,erz}}
/* Grubengleis durch Punkte [x,y,z] */
function goGleis(g,P){const q=P.map(p=>[p[0],p[2]]);const W=[];for(let i=0;i<P.length;i++){const a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)],dx=b[0]-a[0],dz=b[2]-a[2],l=Math.hypot(dx,dz)||1;W.push([-dz/l,dx/l])}
  P.forEach((p,i)=>{const b=box(.28,.12,1.7,WEF.holzD,p[0],p[1]+.07,p[2],g);b.rotation.y=Math.atan2(-(-W[i][0]),W[i][1])+0;b.rotation.y=Math.atan2(W[i][0],W[i][1])});
  for(let i=0;i<P.length-1;i++)[-1,1].forEach(s=>{const a=P[i],b=P[i+1];deStab(g,[a[0]+W[i][0]*s*.52,a[1]+.18,a[2]+W[i][1]*s*.52],[b[0]+W[i+1][0]*s*.52,b[1]+.18,b[2]+W[i+1][1]*s*.52],.06,0x6a6e78)})}
/* Goldader: unregelmäßige Goldflecken entlang einer Zickzacklinie, flach auf der Wand (wand: 'x' Seitenwand, 'z' Rückwand) */
function goAder(R,P,wand){let n=0;for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],l=Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]),m=Math.max(2,Math.round(l/.24));for(let j=0;j<m;j++){const f=j/m,s=.13+((n*7)%5)*.035,o=((n*3)%4-1.5)*.05;R.i('kant',a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f+o,a[2]+(b[2]-a[2])*f,wand==='x'?.07:s*1.25,s,wand==='x'?s*1.25:.07,[GOF.gold,GOF.goldD,0xffdc60][n%3],0);n++}}}
function goKristall(R,x,y,z,s,c){[[0,0,1],[.3,.1,.65],[-.25,.15,.7]].forEach((p,i)=>R.i('con',x+p[0]*s,y+p[2]*s*.5,z+p[1]*s,.2*s,p[2]*s*1.2,.2*s,c,i))}
function ortGoldmine(){const R=rahmen('Goldmine mit Loren'),g=R.g;goBoden(R,15,0xb88a5c,[0xc49a6c,0xa87848,0x9a6e44,0xcaa478],44,(x,z)=>Math.abs(x)<3&&z<2);
  const IW=2.95,TZ=-10.6,V=1.8;
  /* Berg: Felsblöcke links und rechts (fest), oben die Kuppe (blendet aus, solange die Spielfigur im Stollen ist) */
  const M=[[6.9,-1.2,3.75,5.6],[7.3,-6.3,4.1,9],[10.8,-3.2,3,4.6],[10.6,-7.6,2.9,5.6],[6.2,-11.2,3.1,8]];
  [-1,1].forEach(s=>{M.forEach((p,i)=>{const x=s*p[0],h=p[3]*(s>0?1:[1.1,.92,1.2,.86,1.05][i]);R.i('kant',x,h*.42,p[1],p[2],h*.62,p[2],GOF.fels[(i+(s>0?0:2))%4],i*.9+s);R.i('kant',x*1.02,h*.98,p[1]-.2,p[2]*.72,h*.2,p[2]*.7,0xc8865a,i+.5);R.k(x,p[1],p[2]*.94)});
    [[4.4,1.9,1.35,2.2],[13,-5.4,1.6,2.4],[9.4,1.5,1.5,1.9],[12.6,-.6,1.3,1.6],[3.9,-13.2,1.4,2.2]].forEach((p,i)=>{R.i('kant',s*p[0],p[3]*.4,p[1],p[2],p[3]*.62,p[2],GOF.fels[(i+1)%4],i*1.7);R.k(s*p[0],p[1],p[2]*.9)})});
  R.i('kant',0,4,-13,3,6,2,GOF.fels[1],.3);R.k(0,-13,2.2);[-1,1].forEach(q=>{R.i('kant',q*2.9,3.4,-12.4,2,4.6,1.5,GOF.fels[q>0?2:0],q*.6);R.k(q*2.9,-12.4,1.4)});
  const fr=grp(0,0,0,g);box(IW*2+.9,.45,13.6,0x5c3a28,0,4.85,-4.3,fr,true);
  [[0,6,-.4,3.4,1.5,2.6,0],[-1.2,7,-4,3.9,2.6,3.3,2],[1.5,7.6,-7.2,3.9,3.2,3.4,0],[-.4,9.4,-9.6,3.4,3.2,2.8,1],[0,11.4,-9.2,2.1,.9,1.8,4],[.4,8.9,-4.4,2.6,.7,2.1,4],[0,6.9,.1,2.4,.5,1.5,4]].forEach((p,i)=>{const m=mesh(SV_GEO.kant,p[6]===4?0xc8865a:GOF.fels[p[6]],p[0],p[1],p[2],p[3],p[4],p[5],fr,true);m.rotation.y=i*.8});
  [[-2.1,7.6,.5],[2.4,7.9,-1.6],[-2.8,9.6,-5.4],[2.6,10.2,-6.6]].forEach(p=>{cyl(.14,1.2,0x7a4a2e,p[0],p[1]+.3,p[2],fr);[0,1].forEach(i=>cone(1-.3*i,1.7,i?0x3a7650:0x2f6a44,p[0],p[1]+1.5+i*.9,p[2],fr,true))});
  weInnen(R,{userData:{fr}},0,(V+TZ)/2,0,IW*2,V-TZ);
  /* Stollen innen: Wände mit Vorsprüngen, Goldadern, Boden */
  box(IW*2+.4,.05,V-TZ+.2,0x7a5a42,0,.1,(V+TZ)/2,g);
  [-1,1].forEach(s=>{box(1.3,4.7,V-TZ,0x6e4632,s*(IW+.65),2.35,(V+TZ)/2,g,true);for(let i=0;i<8;i++)R.i('kant',s*(IW+.1),.6+(i*1.7%3.6),-9.6+i*1.4,.5,.7,.7,[0x7c5038,0x5e3c2c][i%2],i);R.linie(s*(IW+.1),V+.2,s*(IW+.1),TZ,.3);
    [[-8.8,3.7],[-5.9,3.2],[-2.8,3.6],[.2,2.9]].forEach((p,j)=>{const x=s*(IW-.02),L=[[x,p[1],p[0]]];for(let i=0;i<4;i++){const q=L[i];L.push([x,q[1]-.5-(i%2)*.15,q[2]+((i+j)%2?-.3:.6)])}goAder(R,L,'x')})});
  box(IW*2+.5,4.8,.4,0x6e4632,0,2.4,TZ-.1,g,true);R.linie(-IW,TZ,IW,TZ,.3);for(let i=0;i<7;i++)R.i('kant',-2.6+i*.86,.7+(i*1.9%3.3),TZ+.2,.6,.6,.45,[0x7c5038,0x5e3c2c,0x8a5a40][i%3],i);
  goAder(R,[[-2.6,4.1],[-1.6,3.2],[-.9,3.5],[-.1,2.5],[.7,2.9],[1.5,1.8],[2.6,2.2]].map(p=>[p[0],p[1],TZ+.13]),'z');goAder(R,[[-.1,2.5],[-.5,1.7],[.1,1.1],[-.2,.5]].map(p=>[p[0],p[1],TZ+.13]),'z');goAder(R,[[.7,2.9],[1.2,3.7],[2.2,4]].map(p=>[p[0],p[1],TZ+.13]),'z');
  goKristall(R,2.3,.1,-9.7,1,0xd8c8f0);goKristall(R,-2.5,.1,-5.8,.8,0xd8c8f0);
  /* Holzstützen */
  [V,-1.4,-4.6,-7.8].forEach((z,i)=>{const r=i?.2:.3;[-1,1].forEach(s=>{cyl(r,4.5,i?WEF.holz:WEF.holzD,s*(IW-.35),2.25,z,g,true);const b=deStab(fr,[s*(IW-.35),3.4,z],[s*(IW-1.25),4.35,z],.12,WEF.holzD)});const c=cyl(r+.04,IW*2+.3+(i?0:1),i?WEF.holz:WEF.holzD,0,4.5,z,fr,true);c.rotation.z=Math.PI/2});
  /* Tafel über dem Eingang: gekreuzte Hacke und Schaufel */
  {const q=grp(0,5.75,V+.5,fr);q.scale.setScalar(1.05);const t=stTafel(q,2.9,1.5,0xe8d8b0);const a=goSchaufel(t,-.62,-.55,.03,-.85);a.scale.setScalar(.72);const b=goHacke(t,.62,-.55,.1,.85);b.scale.setScalar(.82);sph(.17,GOF.gold,0,.52,.1,t);[-1,1].forEach(s=>box(.14,.8,.14,WEF.holzD,s*1.2,-1.05,0,q))}
  /* Laternen im Stollen, die äußere schwingt */
  [[-2.3,-1.4],[2.3,-4.6],[-2.3,-7.8]].forEach(p=>{const s=Math.sign(p[0]);box(.5,.08,.08,WEF.eisen,p[0]-s*.1,3.25,p[1]+.2,g);box(.26,.06,.26,WEF.eisen,p[0]-s*.25,3.1,p[1]+.2,g);foLeucht(g,gSph,0xffe08a,p[0]-s*.25,2.85,p[1]+.2,.16,.22,.16);box(.26,.06,.26,WEF.eisen,p[0]-s*.25,2.6,p[1]+.2,g)});
  {const l=grp(-1.6,4.35,V+.35,fr);cyl(.02,.7,WEF.eisen,0,-.35,0,l);box(.3,.07,.3,WEF.eisen,0,-.7,0,l);foLeucht(l,gSph,0xffe08a,0,-.97,0,.18,.24,.18);box(.3,.07,.3,WEF.eisen,0,-1.24,0,l);bewegt(l,t=>{l.rotation.z=Math.sin(t*1.5)*.18;l.rotation.x=Math.sin(t*1.1)*.1})}
  /* Gleis aus dem Stollen auf die Kipprampe */
  const GP=[[1.25,0,-9.4],[1.25,0,-5],[1.25,0,-1],[1.3,0,1.8],[2,.12,4],[4,.6,5.5],[6.6,1.25,6],[10,1.9,6]],SP=spl(GP.map(p=>[p[0],p[2]]),.85),yAn=(x,z)=>{if(z<1.8&&x<1.6)return 0;let m=1e9,y=0;for(let i=0;i<GP.length-1;i++){const a=GP[i],b=GP[i+1],dx=b[0]-a[0],dz=b[2]-a[2],t=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[2])*dz)/(dx*dx+dz*dz))),d=Math.hypot(x-a[0]-dx*t,z-a[2]-dz*t);if(d<m){m=d;y=a[1]+(b[1]-a[1])*t}}return y};
  const P3=SP.map(p=>[p[0],yAn(p[0],p[1])+.06,p[1]]);goGleis(g,P3);
  for(let i=0;i<5;i++){const x=4.8+i*1.3,y=yAn(x,6)-.02;box(.2,.2,2.1,WEF.holz,x,y,x<6?5.8:6,g);[-1,1].forEach(s=>deStab(g,[x,y,6+s*.6],[x,0,6+s*1.15],.12,WEF.holzD).castShadow=true);if(i<4)deStab(g,[x,y,7],[x+1.3,.1,7.12],.07,WEF.holz)}
  box(.3,.5,1.9,WEF.holzD,10.15,2.3,6,g,true);
  R.linie(3.9,5.2,5.4,5.9,.75);R.linie(5.4,6,10.2,6,1.05);
  goHaufen(R,12.1,6,1.9,2.1,0x8a6a54,9);R.k(12.1,6,1.8);
  {const L=goLore(g),C=[0];for(let i=1;i<P3.length;i++)C.push(C[i-1]+Math.hypot(P3[i][0]-P3[i-1][0],P3[i][2]-P3[i-1][2]));const LL=C[C.length-1]-2,at=u=>{u=Math.max(0,Math.min(C[C.length-1]-.001,u));let i=0;while(i<C.length-2&&C[i+1]<u)i++;const f=(u-C[i])/(C[i+1]-C[i]),a=P3[i],b=P3[i+1];return[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,a[2]+(b[2]-a[2])*f]};
    L.g.userData.fahrt=1;bewegt(L.g,t=>{const w=t*.32,c=Math.max(-1,Math.min(1,-Math.cos(w)*1.18)),u=1+(c*.5+.5)*(LL-.2),a=at(u-.6),b=at(u+.6),p=at(u);L.g.position.set(p[0],p[1]+.1,p[2]);L.g.rotation.set(0,Math.atan2(-(b[2]-a[2]),b[0]-a[0]),0);L.g.rotateZ(Math.atan2(b[1]-a[1],Math.hypot(b[0]-a[0],b[2]-a[2])));
      const q=Math.max(0,(-Math.cos(w)-.86)/.14),kipp=Math.sin(Math.min(1,q)*Math.PI/2);L.k.rotation.z=-kipp*.75;const voll=Math.sin(w)>0||-Math.cos(w)<-.97;L.erz.scale.setScalar(voll&&!(kipp>.8&&Math.sin(w)>0)?1:.02)})}
  /* Bergleute */
  {const m=weR(R,-1.3,-8.7,Math.PI,0,{frau:false,hut:1,haut:0xe0b088,hr:0x1a1410});goHacken(m,0);goHaufen(R,-2.2,-9.5,.55,.5,0x7c5038,3);
    const a=weR(R,4.6,9.3,-.25,3,{frau:true,hose:1,hut:1,haut:0x6a4430});armSchwung(a,'ar',2.3,.4,2.4,0)}
  /* Haspel: Winde über einem Schacht, Eimer fährt auf und ab */
  {const q=grp(-8.6,0,5.2,g);q.rotation.y=.35;for(let i=0;i<2;i++){[-1,1].forEach(s=>{box(2.9,.35,.3,[WEF.holz,WEF.holzH][i],0,.18+i*.35,s*1.2,q,true);box(.3,.35,2.5,[WEF.holzH,WEF.holz][i],s*1.2,.18+i*.35,0,q,true)})}box(2.2,.1,2.2,0x1e1612,0,.16,0,q);
    [-1,1].forEach(s=>{[-1,1].forEach(e=>deStab(q,[s*1.25,0,e*.9],[s*1.25,2.5,0],.12,WEF.holzD).castShadow=true)});const w=grp(0,2.45,0,q);const c=cyl(.28,2.7,WEF.holzH,0,0,0,w,true);c.rotation.z=Math.PI/2;for(let i=0;i<6;i++){const r=cyl(.31,.09,GOF.seil,-.3+i*.12,0,0,w);r.rotation.z=Math.PI/2}[-1,1].forEach(s=>{box(.1,.75,.1,WEF.eisen,s*1.5,.3,0,w);box(.5,.1,.1,WEF.holzD,s*1.7,.65,0,w)});
    const e=grp(0,1.2,0,q);cyl(.42,.6,WEF.holz,0,0,0,e,true);cyl(.45,.08,WEF.eisen,0,.18,0,e);for(let i=0;i<4;i++)sph(.2,i?GOF.kies:GOF.gold,Math.cos(i*1.6)*.2,.35,Math.sin(i*1.6)*.2,e);const sl=cyl(.035,1,GOF.seil,0,1.7,0,q);bewegt(w,t=>{w.rotation.x=Math.sin(t*.7)*9});bewegt(e,t=>{e.position.y=1.05+Math.sin(t*.7)*.5});bewegt(sl,t=>{const y=1.35+Math.sin(t*.7)*.5;sl.scale.y=2.45-y;sl.position.y=(2.45+y)/2});R.kasten(-8.6,5.2,3.2,2.9,.35);
    const m=weMensch(2.35,.2,-1.57,8,{frau:false,hut:1},q);armSchwung(m,'ar',1.5,.45,4,0);armSchwung(m,'al',1.5,.45,4,0);const p=[-8.6+2.35*Math.cos(.35)+.2*Math.sin(.35),5.2-2.35*Math.sin(.35)+.2*Math.cos(.35)];R.k(p[0],p[1],.65)}
  /* Maultier mit Erzkörben und Führerin, Werkzeugständer */
  goMuliR(R,-5.2,9.4,.5,{k:0});{const m=weR(R,-2.95,9.9,-1.1,11,{frau:true,haube:0,hut:1});m.ar.rotation.x=-1.2;sph(.13,0xe8862a,0,-.86,.1,m.ar,1,1,1.7)}
  {const q=grp(-11.2,0,1.9+.6,g);q.rotation.y=.9;box(2.8,.14,.3,WEF.holz,0,1.5,0,q,true);[-1.3,1.3].forEach(x=>cyl(.1,1.6,WEF.holzD,x,.8,0,q,true));goSchaufel(q,-.9,0,.35,0,-.15);goHacke(q,-.3,0,.35,0,-.15);goSchaufel(q,.35,0,.35,.05,-.15);goHacke(q,.95,0,.35,0,-.15);R.kasten(-11.2,2.5,2.9,.8,.9)}
  /* Sortiertisch: Erz wird verlesen */
  {const t=tischL(g,8.6,10,3.4,1.4,WEF.holz,-.35);for(let i=0;i<9;i++)mesh(SV_GEO.kant,i%3?0x8a6a54:GOF.gold,-1.2+(i%5)*.6,1.14,(i%2)*.5-.3,.17,.15,.17,t);R.kasten(8.6,10,3.5,1.5,-.35);const m=weR(R,9.3,8.5,-.3,10,{frau:false,hut:1,haut:0x8c5c3e});armSchwung(m,'ar',1.15,.2,2.6,0);armSchwung(m,'al',1.15,.2,2.6,1.5);const k=weR(R,7.5,11.6,2.7,5,{kind:1});armSchwung(k,'ar',1.5,.25,2,0)}
  weFass(g,-12.6,6.4,.9);R.k(-12.6,6.4,.6);weKiste(g,-11.4,0,7.8,1.1,.4);weKiste(g,-11.5,.9,7.8,.8,.1);R.k(-11.4,7.8,.8);for(let i=0;i<7;i++)R.i('box',-9+(i%4)*.34,.2+Math.floor(i/4)*.3,10.2,.28,.28,2.6,[WEF.holzH,WEF.holz][i%2],.4);R.kasten(-8.5,10.2,1.6,2.7,.4);
  [[-13.2,2.6,.75],[13.4,1.6,.8],[-6.6,-13,.8],[8.4,-12.2,.8]].forEach(p=>{const q=R.P(p[0],p[1]);weKiefer(q[0],q[1],p[2])});
  goRand(R,15,(x,z)=>z<-1.5)}

/* ---------- Zeltlager: Zelte, Händlerin mit Hosen und Schaufeln, Wäscherei, Brief nach Hause, Kaffee, Hund ---------- */
function goZelt(R,x,z,ry,w,h,d,col,i){const g=grp(x,0,z,R.g);g.rotation.y=ry;const a=Math.atan2(h,w/2),l=Math.hypot(h,w/2)+.25;[-1,1].forEach(s=>{const b=box(l,.08,d,s>0?col:dk(col,.93),s*(w/4+.03),h/2,0,g,true);b.rotation.z=-s*a});
  const G=bwGeo('goGiebel',()=>{const s=new THREE.Shape();s.moveTo(-.5,0);s.lineTo(.5,0);s.lineTo(0,1);const e=new THREE.ExtrudeGeometry(s,{depth:.04,bevelEnabled:false});return e});mesh(G,dk(col,.86),0,0,-d/2+.06,w-.1,h-.06,1,g);
  /* vorn zwei zurückgeschlagene Bahnen, Stangen, Seile mit Heringen */
  [-1,1].forEach(s=>{const b=mesh(bwGeo('goKlappe',()=>{const q=new THREE.Shape();q.moveTo(0,1);q.lineTo(-.5,0);q.lineTo(-.22,0);q.closePath();return new THREE.ExtrudeGeometry(q,{depth:.05,bevelEnabled:false})}),dk(col,.97),0,0,d/2-.08,s<0?w:-w,h-.04,1,g);const p=cyl(.07,h+.35,WEF.holzD,0,(h+.35)/2,s*(d/2-.05),g);[-1,1].forEach(e=>{deStab(g,[s*w*.28,h*.46,e*d*.36],[s*(w/2+.85),.05,e*d*.42],.018,GOF.seil);cyl(.05,.3,WEF.holzD,s*(w/2+.85),.12,e*d*.42,g)})});
  box(w-.4,.04,d-.3,0x8a6a48,0,.11,0,g);/* Feldbett mit Decke */box(1,.12,d*.62,WEF.holzH,-w*.14,.48,-.25,g);box(1.02,.16,d*.42,WEB[i%8],-w*.14,.58,0,g);sph(.36,0xf4ecdc,-w*.14,.64,-d*.28,g,1,.4,.7);[-1,1].forEach(s=>box(.9,.4,.1,WEF.holzD,-w*.14,.24,-.25+s*d*.26,g));
  R.kasten(x,z,w*.86,d,ry);return g}
/* Hose auf der Leine (oben bei y=0) */
function goHose(par,x,col,s){const g=grp(x,0,0,par);s=s||1;box(.62*s,.34*s,.12,col,0,-.2*s,0,g,true);[-1,1].forEach(q=>box(.28*s,1*s,.12,dk(col,.94),q*.17*s,-.82*s,0,g,true));box(.64*s,.07*s,.14,0x6a4526,0,-.05*s,0,g);[-1,1].forEach(q=>sph(.035,WEF.messing,q*.2*s,-.2*s,.07,g));return g}
function ortZeltlager(){const R=rahmen('Zeltlager der Goldsucher'),g=R.g;goBoden(R,12,0xd0ae78,[0xdcbc88,0xc09a64,0xb8a862,0xc8a46c],34);
  goZelt(R,-6.2,-7,.5,3.7,3.3,4.2,WEF.plane,0);goZelt(R,-.3,-8.6,.05,3.9,3.5,4.2,0xe4d2a8,1);goZelt(R,5.8,-7.4,-.45,3.7,3.3,4.2,0xf0e8dc,5);
  /* Laden der Händlerin: Sonnendach, Tisch mit Pfannen, Hosen auf der Stange, Schaufeln im Fass */
  {const q=grp(-7.2,0,1.7,g);q.rotation.y=.75;[[-2.1,-1.3,4.3],[2.1,-1.3,4.3],[-2.1,1.3,3.9],[2.1,1.3,3.9]].forEach(p=>cyl(.09,p[2],WEF.holzD,p[0],p[2]/2,p[1],q,true));for(let i=0;i<7;i++){const b=box(.68,.08,3.2,i%2?0xf4ead2:0x2f6f9f,-2.04+i*.68,4.15,0,q,true);b.rotation.x=.14;box(.68,.34,.05,i%2?0xf4ead2:0x2f6f9f,-2.04+i*.68,3.78,1.58,q)}
    box(4.2,.06,.06,WEF.holz,0,2.95,-1.3,q);for(let i=0;i<5;i++){const h=goHose(q,-1.6+i*.8,[0x3a5a8a,0x8a6a44,0x3a5a8a,0x5a5a60,0x3a5a8a][i],1);h.position.set(-1.6+i*.8,2.92,-1.3);bewegt(h,t=>{h.rotation.x=Math.sin(t*1.5+i*.6)*.1})}
    const t=tischL(q,.2,.9,3.6,1,WEF.holz);for(let i=0;i<3;i++)goPfanne(t,-1.35,1.08+i*.1,0,.75,2);for(let i=0;i<2;i++)for(let j=0;j<2;j++){box(.62,.14,.5,j?0x3a5a8a:0x8a6a44,-.45+i*.0,1.08+(i*2+j)*.14,0,t)}for(let i=0;i<3;i++){cyl(.14,.34,[0xb84a3a,0xd8a030,0x4a8a4a][i],.4+i*.36,1.18,-.1,t);cyl(.15,.05,GOF.blech,.4+i*.36,1.36,-.1,t)}
    const f=weFass(q,2.6,.9,.8);[[-.15,.1],[.12,-.08],[.02,.2]].forEach((p,i)=>{const s=(i===1?goHacke:goSchaufel)(f,p[0],2.75,p[1],Math.PI+(i-1)*.14);if(i===1){s.rotation.z=.1;s.position.y=.9}});
    const m=weMensch(.3,-.25,0,9,{frau:true,haube:0,hut:0,rock:0x8a3a4a,haut:0xc89468,hr:0x1a1410},q);armSchwung(m,'ar',1.5,.3,2,0);m.al.rotation.x=-1;const hh=goHose(q,0,0x3a5a8a,.8);hh.position.set(-.38,1.9,.4);
    R.kasten(-7.2,1.7,4.5,2.9,.75);R.k(-7.2+2.6*Math.cos(.75)+.9*Math.sin(.75),1.7-2.6*Math.sin(.75)+.9*Math.cos(.75),.6)}
  {const m=weR(R,-4.2,4.4,-2.3,0,{frau:false});armSchwung(m,'ar',1.4,.25,2.2,1);m.al.rotation.x=-.3}
  /* Wäscherei: Zuber mit Waschbrett, Kessel über dem Feuer, zwei Leinen */
  {const q=grp(6.6,0,1.8,g);cyl(.95,.75,WEF.holz,0,.72,0,q,true);[.5,.95].forEach(y=>cyl(.98,.07,WEF.eisen,0,y,0,q));cyl(.86,.06,0xc8e4f0,0,1.09,0,q);for(let i=0;i<3;i++)box(.14,.45,.14,WEF.holzD,Math.cos(i*2.1)*.7,.2,Math.sin(i*2.1)*.7,q);for(let i=0;i<9;i++)sph(.16+(i%3)*.05,0xfafdff,Math.cos(i*.8)*.6,1.16,Math.sin(i*.8)*.6,q);const b=grp(0,1.25,-.2,q);box(.65,.95,.07,WEF.holzH,0,0,0,b);for(let i=0;i<5;i++)box(.5,.06,.12,GOF.blech,0,-.25+i*.14,.02,b);b.rotation.x=-.45;
    const w=box(.5,.1,.34,0xb84a3a,0,1.42,.02,q);bewegt(w,t=>{w.position.y=1.38+Math.sin(t*4)*.16;w.position.z=.02-Math.sin(t*4)*.07});const m=weMensch(0,-1.25,0,2,{frau:false,hut:0,haube:0,tuch:0,haut:0xe0b088,hr:0x1a1410,j:0x3a5a7a,h:0x3a4a5a},q);armSchwung(m,'ar',1.1,.2,4,0);armSchwung(m,'al',1.1,.2,4,.4);R.k(6.6,1.8,1.1);R.k(6.6,.5,.65);
    /* Seifenblasen */
    for(let i=0;i<3;i++){const s=sph(.09,0xe4f4ff,0,1.5,0,q);bewegt(s,t=>{const f=(t*.3+i*.33)%1;s.position.set(.5+Math.sin(t+i*2)*.3,1.3+f*1.9,.2+i*.2)})}
    const P=[[9.6,4.2],[9.8,-1.4],[5.4,-3.4]].map(p=>{cyl(.1,3.1,WEF.holzD,p[0],1.55,p[1],g,true);R.k(p[0],p[1],.2);return p});[[0,1],[1,2]].forEach((e,k)=>{const a=P[e[0]],c=P[e[1]],r=Math.atan2(-(c[1]-a[1]),c[0]-a[0]),l=grp((a[0]+c[0])/2,2.95,(a[1]+c[1])/2,g),D=Math.hypot(c[0]-a[0],c[1]-a[1]);l.rotation.y=r;box(D,.03,.03,GOF.seil,0,0,0,l);for(let i=0;i<4;i++){const x=-D/2+.9+i*(D-1.8)/3;let s;if((i+k)%2===0){s=goHose(l,x,[0x3a5a8a,0x8a6a44][k],.9)}else{s=grp(x,0,0,l);const c2=[0xc0392b,0xf4ecdc,0x4a8a4a,0xd8a030][(i+k*2)%4];box(.72,.9,.08,c2,0,-.5,0,s,true);[-1,1].forEach(z=>{const b=box(.26,.6,.08,c2,z*.46,-.3,0,s);b.rotation.z=z*.5})}bewegt(s,t=>{s.rotation.x=Math.sin(t*1.7+i+k*2)*.2})}});
    {const p=grp(8.4,0,3.4,g);for(let i=0;i<3;i++)cyl(.07,.8,0x3a3228,Math.cos(i*2.1)*.3,.2,Math.sin(i*2.1)*.3,p).rotation.set(1.2,i*2.1,0);const f=cone(.3,.6,0xff9a2a,0,.4,0,p);bewegt(f,t=>{f.scale.set(.3+Math.sin(t*9)*.05,.6+Math.sin(t*7)*.12,.3)});sph(.62,0x2a2c32,0,1.15,0,p,1,.8,1).castShadow=true;cyl(.56,.08,0xd8e8ec,0,1.5,0,p);[0,2.1,4.2].forEach(a=>deStab(p,[Math.cos(a)*1,0,Math.sin(a)*1],[0,2.5,0],.05,WEF.holzD));rauch(p,0,1.6,0).scale.setScalar(.55);R.k(8.4,3.4,1)}
    korbS(g,5.1,0,3,0xf4ecdc,1);R.k(5.1,3,.45)}
  /* Kaffee am Feuer: Kanne hängt am Dreibein, zwei Leute auf Baumstämmen, Hund */
  {const p=R.P(-1,-2.6);feuer(p[0],p[1],.75);const q=grp(-1,0,-2.6,g);[0,2.1,4.2].forEach(a=>deStab(q,[Math.cos(a+.5)*1.15,0,Math.sin(a+.5)*1.15],[0,2.9,0],.06,WEF.holzD));cyl(.02,1,WEF.eisen,0,2.3,0,q);const k=grp(0,1.85,0,q);cyl(.3,.55,0x3a6a9a,0,-.3,0,k,true);cyl(.2,.1,0x3a6a9a,0,.02,0,k);const t=cyl(.07,.4,0x3a6a9a,.36,-.2,0,k);t.rotation.z=-.7;bewegt(k,z=>{k.rotation.z=Math.sin(z*1.3)*.1});
    [[-3.6,-2.9,1.45,6,false],[1.5,-3.3,-1.35,13,true]].forEach((b,i)=>{const c=cyl(.4,2.2,WEF.holz,b[0],.4,b[1],g,true);c.rotation.x=Math.PI/2;R.kasten(b[0],b[1],.9,2.3,0);const m=weMensch(b[0],b[1],b[2],b[3],{sitzt:1,y:.82,frau:b[4],hose:1,hut:1,haube:0},g);m.bl.rotation.x=m.br.rotation.x=-1.25;weHand(m,'ar',f=>{cyl(.12,.24,0xf4f0e8,0,0,.1,f)});armSchwung(m,'ar',1.35,.35,1,i*2)});
    const d=hundM(g);d.position.set(1.6,0,-.2);d.rotation.y=2.6;leben(d);R.k(1.6,-.2,.65)}
  /* Brief nach Hause: Kiste als Tisch, Feder schreibt, Bild der Familie */
  {const q=grp(4.3,0,-4.4+9.3,g);q.rotation.y=-.5;const t=weKiste(q,0,0,.2,1.5,0);box(.8,.03,.6,0xfdf8e8,-.1,1.23,0,t);for(let i=0;i<4;i++)box(.55,.015,.025,0x3a3a5a,-.12,1.25,-.18+i*.11,t);cyl(.09,.16,0x2a2a4a,.5,1.28,-.2,t);const b=grp(.46,1.22,.28,t);box(.34,.4,.05,WEF.messing,0,.2,0,b);box(.26,.32,.06,0xf0e0c0,0,.2,.01,b);[-1,0,1].forEach(i=>sph(.045,0x8a5a3a,i*.07,.21-Math.abs(i)*.02,.05,b));
    hocker(q,0,-1.15,.72);const m=weMensch(0,-1.15,0,12,{frau:false,sitzt:1,y:.76,hut:1,weste:1},q);m.al.rotation.x=-1;m.kopf.rotation.x=.3;const f=weHand(m,'ar',h=>{const s=cone(.05,.6,0xf6f2ea,0,-.05,.25,h);s.rotation.x=1.2});bewegt(m.ar,z=>{m.ar.rotation.x=-1.08+Math.sin(z*5)*.04;m.ar.rotation.z=-.12+Math.sin(z*1.3)*.16});R.k(4.3,4.9,1);R.k(4.3+1.15*Math.sin(.5),4.9-1.15*Math.cos(.5),.6)}
  /* Kind wirft dem Hund einen Stock, Kleinteile */
  {const k=weR(R,3.5,.5,-1.5,7,{kind:1,frau:true});weHand(k,'ar',f=>{const s=cyl(.05,.8,WEF.holz,0,0,.1,f);s.rotation.z=1.4});armSchwung(k,'ar',2.2,.45,2.6,0)}
  [[-9.2,-3.4,.85],[-9.9,-2.2,.7]].forEach(p=>{weFass(g,p[0],p[1],p[2],0x78b0c8);R.k(p[0],p[1],.6)});weKiste(g,-3.2,0,-5.2,.9,.4);R.k(-3.2,-5.2,.65);goSchaufel(g,2.35,0,-6.4,.12,-.1);goHacke(g,-3.2,0,-6.5,-.1,-.1);{const p=weKiste(g,9.1,0,-5.4,1,.5);R.k(9.1,-5.4,.7)}
  /* Handkarren mit Vorräten, Kochstelle mit Geschirr */
  {const q=grp(-5.6,0,8.4,g);q.rotation.y=.35;const k=grp(0,.1,0,q);k.rotation.z=.09;box(2.6,.14,1.5,WEF.holz,0,.95,0,k,true);[-1,1].forEach(s=>{box(2.6,.35,.1,0x4a7a5a,0,1.18,s*.72,k,true);box(1.7,.1,.1,WEF.holzD,1.95,.92,s*.5,k)});[-1,1].forEach(s=>weRad(q,-.2,.78,s*.92,.78,0xd8a030));weKiste(k,-.75,1.02,0,.9,.1);[[.1,.25,0xd8c49a],[.15,-.3,0xc8b080],[.8,0,0xe0d0a8]].forEach(p=>sph(.42,p[2],p[0],1.4,p[1],k,1,1.05,.85));cyl(.2,.4,0x3a6a9a,-.75,1.95,0,k);R.kasten(-5.6,8.4,2.9,2,.35)}
  {const t=tischL(g,7.3,7.4,2,1.1,WEF.holz,-.4);cyl(.3,.36,WEF.eisen,-.5,1.2,0,t);cyl(.26,.04,0xb8602a,-.5,1.39,0,t);for(let i=0;i<3;i++){cyl(.24,.05,0xd8e0e4,.15+i*.1,1.05+i*.05,.1,t)}for(let i=0;i<2;i++)sph(.2,0xd89a50,.65,1.12,-.25+i*.4,t,1.3,.7,.9);R.kasten(7.3,7.4,2.1,1.2,-.4)}
  for(let i=0;i<9;i++)R.i('cyl',-9.6+(i%5)*.36+(i>4?.18:0),.18+(i>4?.31:0),-5.2,.17,1.5,.17,WEF.holz,0);R.kasten(-8.8,-5.2,2,1.4,0);
  [[-9.8,-7,.7],[9.6,-8.2,.75],[-9.9,6,.6]].forEach(p=>{const q=R.P(p[0],p[1]);weKiefer(q[0],q[1],p[2])});goRand(R,12)}

/* ---------- Wiegehaus: offenes Haus, große Goldwaage auf dem Tresen, Prüferin mit Lupe, Schlange ---------- */
/* Balkenwaage: Säule, Balken schwankt, zwei Schalen hängen an Ketten */
function goWaage(par,x,y,z,s,links,rechts){const g=grp(x,y,z,par),M=WEF.messing;g.scale.setScalar(s);box(1.7,.16,.8,WEF.holzD,0,.08,0,g,true);box(1.5,.1,.65,0x8a3a2e,0,.2,0,g);cyl(.09,2.1,M,0,1.25,0,g,true);cyl(.2,.14,M,0,.32,0,g);sph(.16,M,0,2.36,0,g);const sk=box(.7,.4,.05,WEF.creme,0,1.05,.1,g);const b=grp(0,2.2,0,g);box(2.7,.12,.1,M,0,0,0,b,true);[-1,1].forEach(q=>{sph(.1,M,q*1.35,0,0,b)});const n=grp(0,0,.12,b);const ng=cone(.06,.95,0xc0392b,0,-.6,0,n);ng.rotation.x=Math.PI;
  const S=[-1,1].map(q=>{const h=grp(q*1.35,0,0,b);[0,2.1,4.2].forEach(a=>deStab(h,[0,0,0],[Math.cos(a)*.48,-1.15,Math.sin(a)*.48],.018,M));mesh(bwGeo('goSchale',()=>new THREE.CylinderGeometry(1,.6,1,12)),M,0,-1.2,0,.56,.16,.56,h,true);(q<0?links:rechts)(grp(0,-1.1,0,h));return h});
  bewegt(b,t=>{const a=Math.sin(t*1.2)*.1*(1+.4*Math.sin(t*.31));b.rotation.z=a;S.forEach(h=>{h.rotation.z=-a})});b.userData.fahrt=1;return g}
function goNuggets(h){for(let i=0;i<7;i++)mesh(SV_GEO.kant,i%3?GOF.gold:GOF.goldD,Math.cos(i*1.1)*.24*(i?1:0),.1+(i?0:.16),Math.sin(i*1.1)*.24*(i?1:0),.16,.13,.15,h)}
function goGewicht(par,x,y,z,s){cyl(.16*s,.32*s,WEF.messing,x,y+.16*s,z,par,true);cyl(.06*s,.1*s,WEF.messing,x,y+.37*s,z,par);sph(.09*s,WEF.messing,x,y+.46*s,z,par)}
function ortWiegehaus(){const R=rahmen('Wiegehaus'),g=R.g;goBoden(R,11,0xd2ac78,[0xdcb888,0xc49c68,0xc8a06c],26,(x,z)=>Math.abs(x)<6&&z<2.6&&z>-6.5);const W=11.2,D=7,HZ=-2.4,F=D/2+HZ;
  const h=weHausR(R,0,HZ,0,{w:W,d:D,h:4.9,wand:0x8aa074,front:0x9cb284,rand:0xf4ead2,dach:0x6a4a3e,offen:8,fenster:0,veranda:0,form:'giebel',kopfH:1.9,zeichen:z=>{const q=stTafel(z,4.2,1.7,0x8a3a2e);/* Waage als Bild */box(.12,1.1,.08,GOF.gold,0,0,.03,q);box(2.2,.1,.08,GOF.gold,0,.48,.03,q);box(.7,.12,.08,GOF.gold,0,-.58,.03,q);[-1,1].forEach(s=>{[-1,1].forEach(e=>{const k=box(.04,.72,.05,GOF.gold,s*1.05+e*.18,.14,.03,q);k.rotation.z=e*.5});const c=cyl(.4,.12,GOF.gold,s*1.05,-.22,.06,q);c.scale.z=.1});[[-1.2,-.1],[-.95,-.08],[-1.07,.05]].forEach(p=>sph(.14,0xffe890,p[0],p[1],.14,q));box(.22,.3,.1,0xf0f0f0,1.05,-.02,.1,q)}});
  weInnen(R,h,0,HZ,0,W,D);
  for(let i=0;i<12;i++)box(.9,.08,D+2.2,i%2?0xa87848:0x986a3e,-W/2+.52+i*.925,.07,HZ+1,g);
  /* Tresen rechts in der Öffnung: große Waage, Gewichte, Nuggets */
  {const q=grp(1.5,.1,F-.9,g);box(4.6,1.15,1.3,0x7a4426,0,.58,0,q,true);box(4.9,.14,1.6,WEF.holzH,0,1.2,0,q,true);for(let i=0;i<5;i++){box(.74,.8,.06,0x9a5c34,-1.84+i*.92,.58,.66,q);sph(.09,GOF.gold,-1.84+i*.92,.58,.7,q)}
    goWaage(q,-.2,1.27,0,1.05,goNuggets,k=>{goGewicht(k,-.14,0,.05,1);goGewicht(k,.2,0,-.05,.75)});[1.1,.9,.72,.55].forEach((s,i)=>goGewicht(q,1.55+(i%2)*.42,1.27,-.35+(i>>1)*.5,s));{const t=box(.8,.07,.6,0x3a2a5a,-1.95,1.31,.2,q);for(let i=0;i<5;i++)mesh(SV_GEO.kant,GOF.gold,-2.15+(i%3)*.2,1.42,.08+(i>>1)*.16,.12,.1,.11,q)}R.kasten(1.5,F-.9,4.9,1.6,0);
    /* Prüferin mit Lupe und Goldstück */
    const m=weMensch(2.05,-1.35,0,1,{frau:true,haube:0,hut:0,haut:0x8c5c3e,hr:0x1a1410,rock:0x3a5a4a,j:0xf4ead2},q);m.al.rotation.x=-1.35;m.al.rotation.z=.35;mesh(SV_GEO.kant,GOF.gold,0,-.86,.1,.17,.15,.16,m.al);const l=weHand(m,'ar',f=>{const r=new THREE.Mesh(bwGeo('goLupe',()=>new THREE.TorusGeometry(.26,.045,5,14)),mat(WEF.messing));r.position.set(-.15,0,.42);f.add(r);const c=cyl(.24,.02,0xcfe8f4,-.15,0,.42,f);c.rotation.x=Math.PI/2;box(.06,.06,.3,WEF.holzD,-.07,0,.1,f)});bewegt(m.ar,t=>{m.ar.rotation.x=-(1.75+Math.sin(t*1.1)*.14);m.ar.rotation.z=-.35});R.k(3.55,F-2.25,.65)}
  /* Schreiber an einem Pult, Geldschrank, Regal mit Beuteln und Kästchen */
  {const q=grp(-3.9,.1,HZ-1.4,g);q.rotation.y=.7;box(1.8,.12,1,WEF.holzH,0,1.15,0,q,true);[-.75,.75].forEach(x=>box(.14,1.15,.8,WEF.holzD,x,.57,0,q));const b=grp(0,1.28,.05,q);[-1,1].forEach(s=>{const p=box(.5,.05,.65,0xfdf8e8,s*.25,0,0,b);p.rotation.z=s*.12});box(1.06,.03,.7,0x3a5a7a,0,-.05,0,b);const m=weMensch(0,-1.05,0,14,{frau:false,hut:0,weste:1},q);m.al.rotation.x=-1.1;bewegt(m.ar,t=>{m.ar.rotation.x=-1.1;m.ar.rotation.z=-.1+Math.sin(t*2)*.16});weHand(m,'ar',f=>{const c=cone(.05,.55,0xf6f2ea,0,-.02,.22,f);c.rotation.x=1.2});R.kasten(-3.9,HZ-1.4,1.9,1.1,.7);R.k(-3.9-1.05*Math.sin(.7),HZ-1.4-1.05*Math.cos(.7),.6)}
  {const q=grp(0,.1,HZ-D/2+.55,g);box(1.7,2.3,.9,0x3a4a44,0,1.15,0,q,true);box(1.4,1.9,.1,0x4a5e56,0,1.15,.46,q);const r=grp(.2,1.2,.58,q);for(let i=0;i<3;i++){const b=box(.6,.06,.06,WEF.messing,0,0,0,r);b.rotation.z=i*1.05}bewegt(r,t=>{r.rotation.z=Math.sin(t*.6)*1.6});box(.14,.4,.12,WEF.messing,-.5,1.2,.52,q);[[1.3],[2.3],[3.3]].forEach((y,j)=>{box(3.4,.1,.6,WEF.holzD,2.9,y[0],-.05,q);for(let i=0;i<5;i++)if((i+j)%3)sph(.24,[0xd8c490,0xc8a868,0xb89058][i%3],1.6+i*.65,y[0]+.26,-.05,q,1,1.15,.9);else box(.42,.34,.4,[0x8a3a2e,0x3a5a7a][i%2],1.6+i*.65,y[0]+.22,-.05,q)});[1.25,4.55].forEach(x=>box(.1,3.6,.6,WEF.holzD,x,1.8,-.05,q));R.kasten(1.7,HZ-D/2+.6,5.4,1,0)}
  /* Uhr an der Wand, Lampen neben der Öffnung */
  {const c=cyl(.5,.12,WEF.holzD,-2.2,3.3,HZ-D/2+.32,g);c.rotation.x=Math.PI/2;const c2=cyl(.42,.14,0xfdf8e8,-2.2,3.3,HZ-D/2+.33,g);c2.rotation.x=Math.PI/2;box(.04,.3,.03,0x1b1b1b,-2.2,3.44,HZ-D/2+.42,g);const p=grp(-2.2,2.85,HZ-D/2+.36,g);cyl(.02,.6,WEF.messing,0,-.3,0,p);sph(.12,WEF.messing,0,-.65,0,p);bewegt(p,t=>{p.rotation.z=Math.sin(t*2.4)*.3})}
  [-1,1].forEach(s=>{const q=grp(s*4.8,3.5,F+.2,h.userData.fr);q.position.set(s*4.8,3.5,D/2+.25);box(.1,.1,.5,WEF.eisen,0,.3,.1,q);foLeucht(q,gSph,0xffe6a0,0,0,.3,.17,.25,.17);box(.34,.08,.34,WEF.eisen,0,.28,.3,q);box(.34,.08,.34,WEF.eisen,0,-.28,.3,q)});
  /* Schlange vor dem Tresen: Beutel und Pfanne in der Hand */
  [[3.8,2.7,-2.9,0,0],[5.3,4.1,-2.4,8,1],[7.1,5.1,-2.1,7,0],[8.8,5.5,-1.7,10,1]].forEach((p,i)=>{const m=weR(R,p[0],p[1],p[2],p[3],{hut:1,haube:0,hose:1,frau:i===2,haut:[0xe0b088,0x6a4430,0xd8a07a,0xe8b98f][i]});if(p[4]){m.al.rotation.x=-.9;m.ar.rotation.x=-.9;goPfanne(m.g,0,1.15,.8,.9,1)}else{weHand(m,'ar',f=>{sph(.26,0xb89058,0,-.12,.05,f,1,1.2,1);sph(.1,0x8a5a30,0,.14,.05,f)});armSchwung(m,'ar',i?.35:1.35,.12,1.6,i)}bewegt(m.g,t=>{m.g.rotation.y=p[2]+Math.sin(t*.8+i*1.7)*.14})});
  /* Maultier wartet, Tafel zum Anschauen: Nugget-Größen; Kiste mit Kieseln */
  goMuliR(R,-7.4,2.8,.9,{k:1,last:'sack'});weBalken(R,-5.9,1.75,.9,2.2);
  {const t=tischL(g,-5.4,6.2,2.8,1.2,WEF.holz,.35);box(2.5,.06,.9,0x3a2a5a,0,1.04,0,t);[.12,.17,.23,.32].forEach((s,i)=>mesh(SV_GEO.kant,i%2?GOF.gold:GOF.goldD,-1+i*.58,1.08+s*.7,.1,s,s*.85,s*.9,t,true));for(let i=0;i<4;i++)goGewicht(t,-1+i*.58,1.07,-.28,.4+i*.12);R.kasten(-5.4,6.2,2.9,1.3,.35);const k=weR(R,-4.4,7.7,-2.6,6,{kind:1});k.kopf.rotation.x=.25;armSchwung(k,'ar',1.4,.22,2,0)}
  for(let i=0;i<3;i++){weKiste(g,7.2+(i%2)*1.05,i===2?.85:0,-.2+(i===2?0:(i%2)*.2),1,i*.2)}R.kasten(7.7,-.1,2.3,1.1,0);weFass(g,8.9,1.3,.85);R.k(8.9,1.3,.6);goSchaufel(g,7.1,0,.9,.1,-.3);goHacke(g,7.6,0,.9,-.05,-.3);
  for(let i=0;i<10;i++)R.i('cyl',-2.5+(i%5)*.4+(i>4?.2:0),.2+(i>4?.34:0),-7.3,.19,1.6,.19,[WEF.holz,WEF.holzH][i%2],0);
  weFass(g,2.4,-7.2,.9,0x78b0c8);{const q=R.P(6.6,-6.8);wePappel(q[0],q[1],.75);const p=R.P(-8.2,-4.6);weSaguaro(p[0],p[1],.85)}R.kasten(-1.7,-7.3,2.2,1.6,0);R.k(2.4,-7.2,.6);goRand(R,11)}

/* ---------- Verlassene Stadt: schiefe graue Häuser, knarrende Tür, schaukelndes Schild, Steppenläufer, Kojoten, Schleiereule ---------- */
/* Ruine: Bretterhaus mit Lücken; o: w,d,h, form (stufe|giebel|gerade), neig, offen (Breite der Öffnung, sonst Tür), dach 0..1, k */
function goRuine(R,x,z,ry,o){const a=grp(x,0,z,R.g);a.rotation.y=ry;const g=grp(0,-.06-Math.abs(o.neig||0)*o.w*.42,0,a);g.rotation.z=o.neig||0;if(o.offen){g.position.y=0;g.rotation.z=0}const w=o.w,d=o.d,h=o.h||4,F=d/2,G=GOF.grau,k=o.k||0,c=i=>G[((i+4)*5+k)%4],fehlt=(i,j)=>((i*7+j*5+k*3)%9)===4,n=7,fr=grp(0,0,0,g);if(o.offen)fr.rotation.z=o.neig||0;
  if(o.offen)for(let i=0;i<Math.round(w/.6);i++)box(.55,.12,d-(i%4===2?.7:0),c(i),-w/2+.32+i*.6,.1,0,g);else box(w,.12,d,0x4e463e,0,.13,0,g);
  /* Seiten und Rückwand aus einzelnen Brettern, manche fehlen oder hängen schief */
  [-1,1].forEach(s=>{for(let i=0;i<n;i++){if(fehlt(i,s+1))continue;const b=box(.14,h/n-.05,d,c(i+s),s*w/2,.15+h/n*(i+.5),0,g,true);if(fehlt(i,s+4))b.rotation.x=.07}[-F+.1,0,F-.1].forEach(q=>box(.2,h,.2,0x6a6258,s*(w/2-.06),h/2+.1,q,g))});
  for(let i=0;i<n;i++){if(fehlt(i,5))continue;const b=box(w,h/n-.05,.14,c(i+2),0,.15+h/n*(i+.5),-F,g,true);if(fehlt(i,7))b.rotation.z=.04}
  box(1.2,1.4,.2,0x2e2a28,-w*.22,2.3,-F-.02,g);[.5,-.45].forEach(r=>{const b=box(1.8,.22,.08,c(3),-w*.22,2.3,-F-.16,g);b.rotation.z=r});
  /* Fassade mit Scheinfront */
  const T=o.offen||1.8,sw=(w-T)/2,A=o.kopf||2,TH=o.offen?h-.5:3;
  [-1,1].forEach(s=>{for(let i=0;i<n;i++){const b=box(sw,h/n-.05,.16,c(i+s+1),s*(T/2+sw/2),.15+h/n*(i+.5),F,fr,true);if(fehlt(i,s+2))b.rotation.z=s*.06}box(.22,h+A,.24,0x6a6258,s*(w/2-.05),(h+A)/2,F+.06,fr,true);box(.2,TH,.22,0x5e564c,s*(T/2+.05),TH/2+.1,F+.04,fr)});
  box(T+.4,h-TH+.1,.18,c(1),0,(h+TH)/2+.12,F,fr);
  const m=Math.round(A/.5);for(let i=0;i<m;i++){const u=o.form==='giebel'?1-(i+.6)/m*.85:o.form==='stufe'&&i>m/2?.6:1;if(i===1&&k%2||i===m-1&&k%3===2)continue;const b=box((w+.2)*u,.46,.16,c(i+3),(i===m-1&&o.form!=='giebel'?-.35:0),h+.4+i*.5,F+.02,fr,true);if(i===m-1)b.rotation.z=.05*(k%2?1:-1)}
  /* vernagelte Fenster */
  if(sw>1.7)[-1,1].forEach(s=>{const fx=s*(T/2+sw/2);box(1.25,1.5,.1,0x6a6258,fx,2.35,F+.1,fr);box(1.05,1.3,.12,s<0?0x3a3634:0x46545c,fx,2.35,F+.12,fr);if(s<0||k%2)[.42,-.35].forEach(r=>{const b=box(1.75,.2,.07,c(2),fx,2.35+r*.3,F+.23,fr);b.rotation.z=r});else{box(.07,1.3,.14,0x6a6258,fx,2.35,F+.14,fr);const b=box(.6,1.3,.08,0x7a8a80,fx+s*.85,2.2,F+.2,fr);b.rotation.z=-.16*s}});
  /* Dach: Sparren, nur zum Teil gedeckt */
  {const da=o.offen?fr:g,H=1.1;for(let i=0;i<=5;i++){const zz=-F+.2+i*(d-.5)/5;[-1,1].forEach(s=>deStab(da,[s*w/2,h,zz],[0,h+H,zz],.07,0x6a6258))}deStab(da,[0,h+H,-F],[0,h+H,F-.1],.09,0x5e564c);const l=Math.hypot(w/2,H)+.2,al=Math.atan2(H,w/2);[-1,1].forEach(s=>{const q=(o.dach==null?.6:o.dach)*(s>0?1:.75),b=box(l,.1,d*q,s>0?0x7a6e62:0x6a6056,s*w/4,h+H/2+.1,-F+d*q/2-.15,da,true);b.rotation.z=-s*al;if(k%2===0&&s>0){const b2=box(l*.5,.1,.5,0x8a7e70,s*w*.34,h+H*.33+.1,F-.6,da);b2.rotation.z=-s*al}})}
  /* Tür hängt schief und knarrt */
  if(!o.offen){const t=grp(-T/2+.08,.16,F+.06,fr);for(let i=0;i<3;i++)box(.52,2.75,.09,c(i),.28+i*.54,1.4,0,t,true);[.6,2.2].forEach(y=>box(1.6,.2,.12,0x5e564c,.82,y,.03,t));sph(.08,0x8a6a3a,1.45,1.35,.1,t);bewegt(t,q=>{t.rotation.y=-(.65+Math.sin(q*.8+k)*.45)});box(T,TH,.06,0x2a2624,0,TH/2+.1,F-.3,fr)}
  /* Veranda: Bretter mit Lücken, schiefe Pfosten, Vordach hängt auf einer Seite */
  if(o.veranda!==0){const v=2.2;for(let i=0;i<Math.round(w/.62);i++)if((i*3+k)%7!==3)box(.54,.12,v-(i%4===1?.5:0),c(i),-w/2+.35+i*.62,.12,F+v/2,g);if(!o.ohneVordach){const y=h-.55;[-1,1].forEach((s,j)=>{const p=cyl(.1,y-(s<0?.45:0),0x6a6258,s*(w/2-.3),(y-(s<0?.45:0))/2,F+v-.3,g,true);p.rotation.z=s<0?.1:0});const b=box(w,.1,v+.2,0x7a6e62,0,y+.03,F+v/2,o.offen?fr:g,true);b.rotation.set(.1,0,.1*(6/w))}}
  const C=Math.cos(ry),S=Math.sin(ry),P=(p,q)=>[x+p*C+q*S,z-p*S+q*C];if(!o.offen)R.kasten(x,z,w+.2,d+.2,ry);else{const L=(p,q,r,s)=>{const e=P(p,q),f=P(r,s);R.linie(e[0],e[1],f[0],f[1],.22)};L(-w/2,-F,w/2,-F);L(-w/2,-F,-w/2,F);L(w/2,-F,w/2,F);L(-w/2,F,-T/2,F);L(T/2,F,w/2,F)}
  if(o.veranda!==0&&!o.ohneVordach)[-1,1].forEach(s=>{const e=P(s*(w/2-.3),F+1.9);R.k(e[0],e[1],.2)});
  /* Gras wächst aus den Dielen */
  for(let i=0;i<7;i++){const e=P(-w/2+.4+i*w/7,F+2.35+(i%2)*.2),q=R.P(e[0],e[1]);if(o.offen&&Math.abs(-w/2+.4+i*w/7)<2.2)continue;svGras(q[0],q[1],.9+(i%3)*.2,i%4)}
  a.userData.fr=fr;a.userData.in=g;return a}
const goKojote=automerge(function(par,o){o=o||{};const s=o.jung,F=s?0xb08a60:0xb8946a;return svVier(par,Object.assign({f:F,b:0xf0e4cc,h:s?.5:.85,bl:s?.42:.78,bh:s?.2:.3,bw:s?.17:.24,lr:s?.05:.065,socke:0xd8b488,huf:0x4a3a2c,nl:s?.2:.35,nr:s?.12:.17,nf:F,na:.5,hr:s?.18:.24,hl:1.45,ht:.35,sc:0xf0e4cc,ohr:[s?1.5:1.35,'spitz'],ohrInnen:0xe8c8a8,sl:.12,grasen:s?.9:.5,tempo:8,
  x:(g,k,kh,nk,tl)=>{const q=s?.55:1;for(let i=0;i<3;i++)sph(.15*q,i===2?0x2a2420:0x9a7a54,-.1*q-i*.13*q,-.1*q-i*.2*q,0,tl,.85,1.35,.85);sph(.2*q,0x8a7054,-.15*q,(s?.5:.85)+(s?.34:.5),0,k,2.6,.5,.8)}},o))});
/* Schleiereule: helles, herzförmiges Gesicht, dunkle Augen, Kopf dreht sich */
function goEule(par,x,y,z,ry,s){const g=grp(x,y,z,par);g.rotation.y=ry;g.scale.setScalar(s||1);sph(.34,0xd8a860,0,.45,-.05,g,.95,1.4,.85).castShadow=true;sph(.3,0xfaf2e0,0,.42,.08,g,.85,1.3,.75);[-1,1].forEach(q=>{sph(.2,0xb88a4c,q*.28,.45,-.06,g,.5,1.7,1);cyl(.045,.22,0xe8d8b8,q*.11,.02,.08,g);for(let i=0;i<3;i++)sph(.025,0x7a5a34,q*(.08+i*.05),.35+i*.13,.31-i*.015,g)});box(.2,.4,.06,0xa87c44,0,.1,-.3,g).rotation.x=.4;
  const k=grp(0,1.02,0,g);sph(.29,0xd8a860,0,0,-.04,k,1.08,1,.95);[-1,1].forEach(q=>{sph(.17,0xfffaf0,q*.1,.04,.16,k,1,1.15,.6);sph(.05,0x18120e,q*.1,.04,.27,k)});sph(.13,0xfffaf0,0,-.11,.17,k,1,1,.6);cone(.04,.13,0xe8c090,0,-.06,.29,k).rotation.x=2.7;bewegt(k,t=>{k.rotation.y=Math.max(-1,Math.min(1,Math.sin(t*.45)*1.8))*1.25;k.rotation.z=Math.sin(t*.9)*.07});return g}
function ortGeisterstadt(){const R=rahmen('Verlassene Stadt'),g=R.g;goBoden(R,15,0xccae80,[0xd8bc90,0xbc9c6e,0xb4a474,0xc4a878],40,(x,z)=>Math.abs(x)<5&&z<-5);
  /* 1: großer Laden, offen zum Hineingehen; 2 Barbier; 3 Wohnhaus; 4 Hütte; 5 Schulhaus mit Glocke */
  const a=goRuine(R,-.2,-8.6,0,{w:9,d:6,h:4.3,form:'stufe',kopf:2.6,neig:.025,offen:4,k:0,dach:.55});weInnen(R,a,-.2,-8.6,0,9,6);
  {const q=grp(-3.4,.1,-9.2,g);const t=box(1,1.2,3.4,0x8a8074,0,.6,0,q,true);box(1.2,.12,3.6,0xa39a8e,0,1.25,0,q);R.kasten(-3.4,-9.2,1.2,3.6,0);[0,1].forEach(i=>cyl(.14,.4,[0x9ab0a8,0xb8a888][i],.1,1.5,-1+i*1.4,q));{const s=sph(.1,0xb8b0a4,.1,1.33,.9,q,1.4,.6,1)}
    const r=grp(2.6,.1,-10.9,g);[1,2,3].forEach((y,i)=>{const b=box(3,.1,.6,0x8f867a,0,y,0,r);b.rotation.z=i===1?.12:0});[-1.5,1.5].forEach(x=>box(.12,3.4,.6,0x7f766b,x,1.7,0,r));cyl(.16,.4,0xa89a80,-.8,1.25,0,r);box(.5,.4,.4,0x9a8e7c,.6,3.25,0,r);R.kasten(2.6,-10.9,3.1,.7,0);
    /* umgefallener Stuhl, Spinnweben-freies Wagenrad */const c=grp(2.6,.15,-8.2,g);c.rotation.set(0,.6,1.5);box(.8,.08,.8,0x8f867a,0,.6,0,c);box(.8,.9,.08,0x8f867a,0,1.1,-.36,c);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>box(.08,.6,.08,0x7f766b,p[0]*.34,.3,p[1]*.34,c));c.position.y=.45;R.k(2.6,-8.2,.8)}
  goRuine(R,-9.4,-3.6,1.15,{w:6.2,d:4.6,h:3.9,form:'gerade',neig:-.06,k:1,kopf:1.6});
  const H3=goRuine(R,9.5,-3.8,-1.15,{w:6.4,d:4.6,h:4,form:'giebel',neig:.07,k:2,kopf:2.2});
  goRuine(R,-10.4,4.4,1.5,{w:4.8,d:4,h:3.5,form:'gerade',neig:.09,k:3,kopf:.9,dach:.45,ohneVordach:1});
  /* Schulhaus mit Glockentürmchen */
  {const q=goRuine(R,10.2,4.8,-1.5,{w:5.2,d:4.4,h:3.7,form:'giebel',neig:-.045,k:4,kopf:1.6,ohneVordach:1}),t=grp(0,4.7,.7,q.userData.in);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>box(.16,2,.16,0x8f867a,p[0]*.6,1,p[1]*.6,t,true));box(1.5,.12,1.5,0x8a8074,0,.25,0,t);mesh(bwGeo('goSpitz',()=>new THREE.ConeGeometry(1,1,4,1)),0x6e645a,0,2.6,0,1.25,1.3,1.25,t,true).rotation.y=Math.PI/4;const b=grp(0,1.85,0,t);mesh(bwGeo('goGlocke',()=>new THREE.CylinderGeometry(.5,1,1,10)),0x9a7a3a,0,-.5,0,.42,.6,.42,b);sph(.1,0x4a3a20,0,-.86,0,b);bewegt(b,z=>{b.rotation.x=Math.sin(z*1.3)*.28})}
  /* schaukelndes Schild an einer Kette: verblasster Stiefel */
  {const p=R.P(0,0),m=grp(3.9,0,-3,g);const e=grp(0,0,0,m);cyl(.13,4.6,0x7f766b,0,2.3,0,m,true).rotation.z=.04;box(2,.14,.14,0x7f766b,-.85,4.3,0,m,true);R.k(3.9,-3,.25);const s=grp(-1.55,4.24,0,m);cyl(.02,.5,WEF.eisen,0,-.25,0,s);const t=grp(0,-.5,0,s);t.rotation.z=-.32;box(1.5,1.1,.12,0x8a8074,.35,-.55,0,t,true);box(1.3,.9,.16,0xc0b49c,.35,-.55,0,t);[-1,1].forEach(q=>{box(.26,.55,.04,0x8a6a50,.25,-.45,q*.09,t);box(.5,.2,.04,0x8a6a50,.37,-.75,q*.09,t)});bewegt(s,z=>{s.rotation.z=Math.sin(z*1.5)*.24;s.rotation.y=Math.sin(z*.9)*.2})}
  /* kaputter Planwagen: ein Rad liegt daneben, Bögen ohne Plane */
  {const q=grp(-4.5,0,1.2,g);q.rotation.y=.5;const k=grp(0,.15,0,q);k.rotation.set(.16,0,-.08);box(4,.12,1.8,0x8f867a,0,1.2,0,k,true);[-1,1].forEach(s=>{box(4,.36,.1,0xa39a8e,0,1.5,s*.9,k,true);if(s<0)box(3.2,.34,.1,0x8a8074,.3,1.88,s*.9,k)});[-1.5,0,1.5].forEach((x,i)=>{const b=new THREE.Mesh(bwGeo('goBogen',()=>new THREE.TorusGeometry(1,.05,4,10,Math.PI)),mat(0xa89c8a));b.position.set(x,1.6,0);b.rotation.y=Math.PI/2;b.scale.set(.9,i===2?1:1.5,.9);b.castShadow=true;k.add(b)});box(1,.9,.03,0xd8ccb0,-.9,2.3,.82,k).rotation.x=-.2;[[1.3,1],[1.3,-1],[-1.3,-1]].forEach(p=>weRad(q,p[0],.75,p[1]*1.12,.75,0x8a7e70));const r=weRad(q,-1.9,.12,2.1,.75,0x8a7e70);r.rotation.x=Math.PI/2-.05;R.kasten(-4.5,1.2,4.2,2.3,.5);R.k(-4.5-1.9*.878+2.1*.479,1.2+1.9*.479+2.1*.878,.75)}
  /* trockener Brunnen mit schiefem Dach */
  {const q=grp(4.7,0,2.5,g);for(let i=0;i<14;i++){const a=i/14*6.283;R.i('kant',4.7+Math.cos(a)*1.05,.35+(i%2)*.12,2.5+Math.sin(a)*1.05,.36,.42,.34,[0x9a9084,0x857b70,0xaca294][i%3],i)}cyl(.85,.08,0x3a3028,0,.2,0,q);[-1,1].forEach(s=>cyl(.1,2.8,0x7f766b,s*1.05,1.4,0,q,true).rotation.z=.07);const d=grp(-.15,2.75,0,q);d.rotation.z=.12;[-1,1].forEach(s=>{const b=box(2.8,.09,1.1,0x8f867a,0,.2,s*.45,d,true);b.rotation.x=s*.6});const c=cyl(.12,2.1,0x8a7e70,0,2,0,q);c.rotation.z=1.57;const e=grp(0,2,0,q);cyl(.02,.8,GOF.seil,0,-.4,0,e);cyl(.24,.36,0x7a7066,0,-.95,0,e,true);bewegt(e,t=>{e.rotation.x=Math.sin(t*1.4)*.2});R.k(4.7,2.5,1.4)}
  /* rostiges Windrad hinten */
  {const q=grp(-6.3,0,-9.8,g);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>deStab(q,[p[0]*.95,0,p[1]*.95],[p[0]*.18,7,p[1]*.18],.08,0x7a6a5c).castShadow=true);[1.8,3.8,5.6].forEach(y=>{const l=1.9-y*.21;[-1,1].forEach(s=>{box(l,.08,.08,0x8a7a6a,0,y,s*l/2,q);box(.08,.08,l,0x8a7a6a,s*l/2,y,0,q)})});const r=grp(0,7.2,.45,q);for(let i=0;i<11;i++){if(i===3||i===7)continue;const b=grp(0,0,0,r);b.rotation.z=i*.571;const f=box(.34,1.15,.05,i%3?0x9a6a4a:0x8a8a88,0,1,0,b,true);f.rotation.y=.4}cyl(.2,.3,0x6a4a38,0,0,0,r).rotation.x=Math.PI/2;box(.08,.08,1.7,0x7a6a5c,0,7.2,-.5,q);box(.06,.9,.9,0x9a6a4a,0,7.2,-1.5,q);bewegt(r,t=>{r.rotation.z=t*.35+Math.sin(t*.7)*.4});r.userData.fahrt=1;q.userData.fahrt=1;R.k(-6.3,-9.8,1.1)}
  /* Steppenläufer rollen um den Platz */
  {const w=P=>P.map(p=>R.P(p[0],p[1]));const B=bahn(w(spl([[-1.3,1],[-1.2,-2],[1.4,-2.2],[2.3,.4],[2.5,4],[4.4,6],[3,7.6],[-.6,7.7],[-3,6.2],[-1.9,3.8],[-1.3,1]],1.2).slice(0,-1)));weSteppe(B,1.7,0,1);weSteppe(B,1.7,B.L*.46,.8)}
  for(let i=0;i<3;i++){const p=[[7.9,9.6],[-9.6,10.4],[6.4,-7]][i],t=grp(p[0],.55,p[1],g);for(let j=0;j<5;j++){const r=new THREE.Mesh(bwGeo('weSteppe',()=>new THREE.TorusGeometry(1,.06,3,10)),mat([0xb89a5a,0xa08448][j%2]));r.scale.setScalar(.5+(j%2)*.1);r.rotation.set(j*.9,j*1.3,0);t.add(r)}R.k(p[0],p[1],.5)}
  /* Kojotin mit zwei Jungen vorn links im Gras */
  {const m=goKojote(g,{});m.position.set(-6.6,0,7.6);m.rotation.y=-.3;m.scale.setScalar(1.25);leben(m);R.k(-6.6,7.6,.9);[[-5.3,9.2,2.4],[-7.4,9.4,.4]].forEach((p,i)=>{const j=goKojote(g,{jung:1,lauf:0});const w=grp(p[0],0,p[1],g);g.remove(j);w.add(j);w.rotation.y=p[2];j.scale.setScalar(1.25);leben(j);bewegt(w,t=>{w.position.y=Math.max(0,Math.sin(t*3+i*2.2))*.28;w.rotation.y=p[2]+Math.sin(t*1.5+i*2)*.5});R.k(p[0],p[1],.4)})}
  /* Schleiereule auf dem Giebel */
  goEule(H3.userData.in,.5,5.15,2.36,0,1.1);
  /* Forscherin mit Notizbuch, zwei Kinder mit Lupe und Laterne */
  {const m=weR(R,.6,1.2,.5,3,{frau:true,hose:1,hut:1,haube:0,haut:0xd8a07a});m.al.rotation.x=-1.15;box(.5,.07,.65,0xfdf8e8,.16,-.82,.16,m.al).rotation.x=1.15;bewegt(m.ar,t=>{m.ar.rotation.x=-1.1;m.ar.rotation.z=-.25+Math.sin(t*3)*.12});box(.5,.6,.25,0x7a5a3a,0,1.35,-.34,m.g);
    const k=weR(R,-3.1,9.6,-1.9,5,{kind:1,frau:true});weHand(k,'ar',f=>{const r=new THREE.Mesh(bwGeo('goLupe',()=>new THREE.TorusGeometry(.26,.045,5,14)),mat(WEF.messing));r.position.set(0,0,.4);f.add(r);box(.06,.06,.3,WEF.holzD,0,0,.05,f)});armSchwung(k,'ar',1.5,.2,1.4,0);
    const j=weR(R,.4,-9.8,1.3,6,{kind:1,frau:false,haut:0x553624,hr:0x1a1410});armSchwung(j,'ar',1.9,.15,1.6,0);j.al.rotation.x=-.4}
  /* Kleinteile: Bretter, leere Kisten, altes Fass, Kaktus wächst mitten im Ort */
  [[4.4,9.4,.3],[-3.6,12.2,-.5],[7.6,.6,1],[-9,8.4,.2],[6.8,-9.4,.8]].forEach((p,i)=>{for(let j=0;j<3;j++)R.i('box',p[0]+(j-1)*.3,.12+j*.05,p[1]+j*.2,1.9-j*.3,.07,.26,GOF.grau[(i+j)%4],p[2]+j*.5)});
  /* umgestürzter Zaun und alter Anbindebalken vorn */
  [[3.4,12.6,6.4,11.2,0],[6.6,11.1,9.2,9.4,1],[-4.2,13,-7.6,11.3,1],[-8,11.1,-10.4,9.2,0]].forEach((z,k)=>{const l=Math.hypot(z[2]-z[0],z[3]-z[1]),r=Math.atan2(-(z[3]-z[1]),z[2]-z[0]),q=grp((z[0]+z[2])/2,0,(z[1]+z[3])/2,g);q.rotation.y=r;[-1,1].forEach((s,j)=>{const p=box(.2,1.5,.2,0x7f766b,s*(l/2-.1),.7,0,q,true);p.rotation.x=(j+k)%2?.16:-.1});const a=box(l,.16,.09,0xa39a8e,0,1.15,0,q,true);a.rotation.z=z[4]?.17:-.04;const b=box(l*(k===2?.7:1),.16,.09,0x8f867a,0,.6,.06,q);b.rotation.z=k%2?-.12:.05;R.linie(z[0],z[1],z[2],z[3],.2)});
  weBalken(R,5.6,9.2,.5,2.6);{const t=grp(8.6,0,7.1,g);box(2.4,.7,.95,0x8a8074,0,.4,0,t,true);box(2.1,.08,.65,0x5a4a3a,0,.74,0,t);R.kasten(8.6,7.1,2.5,1,0)}
  {const f=weKiste(g,6.9,0,-6.1,1,.3,0x9a9084);const b=grp(-7.2,.55,-7.2,g);b.rotation.set(Math.PI/2,0,.7);weFass(b,0,0,.95);R.k(-7.2,-7.2,.95);R.k(6.9,-6.1,.7)}
  [[12.6,-7,.8],[-12.6,-7.4,.9],[-13.4,.6,.7],[10.9,10.1,.75],[-12.5,7.2,.65]].forEach(p=>{const q=R.P(p[0],p[1]);weSaguaro(q[0],q[1],p[2])});goRand(R,15)}

function etappeGO(){[ortGoldbach,ortGoldmine,ortZeltlager,ortWiegehaus,ortGeisterstadt].forEach(f=>{try{f()}catch(e){console.error('Fehler in '+f.name+':',e)}})}
/* ---------- Teil ra.js ---------- */
/* ==================== Gebiet Ranch (7 Orte, Kürzel ra) ==================== */
/* Lokale Koordinaten je Ort: +z zeigt zum Eingang. */
const RAF={sand:0xd8b888,sandD:0xc29a64,erde:0x8a6040,wiese:0xb8b060,wieseD:0xa4a252,wieseH:0xccc070,stroh:0xe8c850,seil:0xe8d4a0,blech:0xa8b0b4,fell:0xc98a52,rot:0xb8443a,blau:0x3a6a9a};
function raBoden(R,r,c,f,n,ohne){R.sch(0,0,r,c,.04);n=n||26;for(let i=0;i<n;i++){const a=i*2.4,q=Math.sqrt(i/n)*(r-1),x=Math.cos(a)*q,z=Math.sin(a)*q;if(Math.abs(x)<2.9&&z>r*.25||ohne&&ohne(x,z))continue;R.i('rund',x,.085,z,.75+(i%4)*.3,.03+(i%3)*.012,.55+(i%3)*.2,f[i%f.length],i)}}
/* Rand aus Pflanzen; m mischt die Arten je Ort anders; ohne(x,z) lässt Stellen frei */
function raRand(R,r,m,ohne){const n=Math.round(r*2);for(let i=0;i<n;i++){const a=i/n*6.283+.2,q=r-.25+(i*7%5)*.16,x=Math.cos(a)*q,z=Math.sin(a)*q;if(Math.abs(x)<3.2&&z>0)continue;if(ohne&&ohne(x,z))continue;const p=R.P(x,z);if(wegAbstand(p[0],p[1])<1.1)continue;const k=(i+m)%6;
  if(k===0)weSalbei(p[0],p[1],.75);else if(k===3&&m%2)weAgave(p[0],p[1],.7);else if(k===3)weFeige(p[0],p[1],.7);else if(k===5)R.i('kant',x,.2,z,.45,.35,.4,[0xb4623c,0xd08a58][i%2],i);else{svGras(p[0],p[1],1.4);svGras(p[0]+.6,p[1]+.3,1.1);R.i('blm',x-.4,.5,z+.2,.13,.1,.13,[0xf2c030,0xe8603a,0xf6f2ea][i%3])}}}
function raZaun(R,P,hell,offen){weZaun(P.map(p=>R.P(p[0],p[1])),hell,offen)}
function raOval(cx,cz,rx,rz,a0,a1,n){const o=[];for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n;o.push([cx+Math.cos(a)*rx,cz+Math.sin(a)*rz])}return o}
/* Seilring in der Ebene x-y; Seilrolle zum Aufhängen */
function raRing(par,x,y,z,r,col,dick){const m=new THREE.Mesh(dick?bwGeo('raRingD',()=>new THREE.TorusGeometry(1,.09,4,13)):bwGeo('raRing',()=>new THREE.TorusGeometry(1,.035,3,20)),mat(col||RAF.seil));m.position.set(x,y,z);m.scale.setScalar(r);par.add(m);return m}
function raRolle(par,x,y,z,r,col){const g=grp(x,y,z,par);[0,1,2].forEach(i=>{const q=raRing(g,(i-1)*.03,-i*.04,(i-1)*.07,r*(1-i*.05),col,1);q.scale.y*=1.2});box(.1,.36,.26,WEF.leder,0,r*1.15,0,g);return g}
/* Seil zwischen zwei Punkten, das jedes Bild neu gelegt wird */
const RA_V=[0,0,0].map(()=>new THREE.Vector3());
function raStrick(par,col){const m=mesh(gBox,col||RAF.seil,0,0,0,.05,1,.05,par);return(a,b)=>{const v=RA_V[0].set(b[0]-a[0],b[1]-a[1],b[2]-a[2]),l=v.length()||.01;m.position.set((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2);m.scale.set(.05,l,.05);m.quaternion.setFromUnitVectors(RA_V[1].set(0,1,0),v.multiplyScalar(1/l))}}
/* Westernsattel, schaut nach +x: Sitz, hohe Rückenlehne, Horn, Seitenblätter; buegel: Steigbügel hängen herab */
function raSattel(par,x,y,z,s,ry,col,buegel){const g=grp(x,y,z,par),C=col||WEF.leder,D=dk(C,.8);g.rotation.y=ry||0;g.scale.setScalar(s||1);box(1.25,.1,.95,D,-.05,0,0,g,true);[-1,1].forEach(q=>{const b=box(1.05,.55,.07,C,-.05,-.22,q*.5,g,true);b.rotation.x=-q*.22;box(.8,.06,.1,WEF.creme,-.05,-.44,q*.56,g).rotation.x=-q*.22});sph(.46,C,-.02,.1,0,g,1.15,.42,.9);sph(.4,D,-.52,.26,0,g,.28,.8,1.15);sph(.28,D,.48,.18,0,g,.6,.8,.9);cyl(.07,.34,C,.5,.46,0,g);sph(.12,C,.5,.64,0,g,1,.5,1);sph(.06,WEF.messing,-.3,-.16,.55,g);
  if(buegel)[-1,1].forEach(q=>{box(.16,.75,.05,D,.05,-.75,q*.56,g);box(.34,.1,.24,0x4a2c16,.05,-1.3,q*.58,g);[-1,1].forEach(e=>box(.05,.32,.22,0x4a2c16,.05+e*.16,-1.15,q*.58,g))});return g}
/* Sattelbock: Balken auf vier schrägen Beinen, Balken entlang x */
function raBock(par,x,z,ry,h){const g=grp(x,0,z,par);g.rotation.y=ry||0;h=h||1.5;box(1.5,.2,.3,WEF.holz,0,h,0,g,true);[-.6,.6].forEach(a=>[-1,1].forEach(s=>{deStab(g,[a,0,s*.5],[a,h,0],.07,WEF.holzD).castShadow=true}));box(1.2,.08,.08,WEF.holzD,0,h*.4,.3,g);return g}
/* etwas zieht auf einer geschlossenen Bahn (lokal), Vorderseite +x; gal = Galopp mit Staub */
function raZieht(R,pts,v,ph,gal,baue){const n=pts.length,q=spl([pts[n-1]].concat(pts,[pts[0],pts[1]]),.7),a=q.findIndex(p=>Math.hypot(p[0]-pts[0][0],p[1]-pts[0][1])<.01),s=q.slice(a);let e=s.length-1;for(let i=3;i<s.length;i++)if(Math.hypot(s[i][0]-pts[0][0],s[i][1]-pts[0][1])<.01){e=i;break}
  const B=bahn(s.slice(0,e)),w=grp(0,0,0,R.g),k=grp(0,0,0,w),st=gal?[0,1,2,3].map(i=>sph(.4,0xe6cfa6,0,0,0,w)):[];baue(k,w);bewegt(w,t=>{const u=t*v+ph,p=B.at(u-.6),f=B.at(u+.9);w.position.set(p[0],0,p[1]);w.rotation.y=Math.atan2(-(f[1]-p[1]),f[0]-p[0]);if(gal){k.position.y=Math.abs(Math.sin(t*5.5))*.28;k.rotation.z=Math.sin(t*5.5)*.07;st.forEach((c,i)=>{const z=(t*1.5+i*.25)%1;c.position.set(-1.6-z*2.2,.2+z*.5,(i%2?1:-1)*(.2+z*.4));c.scale.setScalar(.14+Math.sin(z*Math.PI)*.34)})}});w.userData.fahrt=1;return w}
function raRind(R,x,z,ry,o){const q=weRind(R.g,o);q.position.set(x,0,z);q.rotation.y=ry;if(o.kalb)q.scale.setScalar(.68);leben(q);R.kasten(x+Math.cos(ry)*.3,z-Math.sin(ry)*.3,o.kalb?2.4:3.6,o.kalb?.9:1.3,ry);return q}
/* Schwerer Sombrero für Vaqueras und Vaqueros */
function raSombrero(m,col,band){const h=grp(0,.36,-.02,m.kopf);cyl(.98,.07,col,0,0,0,h);raRing(h,0,.06,0,.95,band).rotation.x=Math.PI/2;cone(.44,.85,col,0,.4,0,h);cyl(.43,.1,band,0,.08,0,h)}
/* Heuhaufen, Heugabel */
function raHeu(R,x,z,s){R.i('sphT',x,.45*s,z,1.3*s,.95*s,1.2*s,0xd8b84a);R.i('sph',x+.6*s,.3*s,z+.5*s,.8*s,.5*s,.8*s,0xe8cc66);for(let i=0;i<7;i++)R.i('con',x+Math.cos(i*.9)*1.1*s,.5*s,z+Math.sin(i*.9)*1*s,.06,.7*s,.06,0xf0d880,i);R.k(x,z,1.25*s)}

/* ---------- Ranchhaus mit Windrad: langes Blockhaus mit Veranda, Western-Windrad pumpt Wasser in den Holzbehälter, rote Scheune, Hühner, Gemüsebeet ---------- */
function raWindrad(R,x,z){const g=grp(x,0,z,R.g),H=9.4,E=0xc8ccc8;const a=[[-1,-1],[1,-1],[1,1],[-1,1]],P=(i,u)=>{const q=1.45-(1.45-.34)*u;return[a[i%4][0]*q,H*u,a[i%4][1]*q]};for(let i=0;i<4;i++){deStab(g,P(i,0),P(i,1),.1,WEF.holzD).castShadow=true;[0,.27,.52,.76].forEach((u,j)=>{const v=[.27,.52,.76,1][j];deStab(g,P(i,u),P(i+1,v),.04,WEF.holz);deStab(g,P(i+1,u),P(i,v),.04,WEF.holz);deStab(g,P(i,v),P(i+1,v),.055,WEF.holzD)});box(.5,.3,.5,0x9a8e80,a[i][0]*1.45,.15,a[i][1]*1.45,g)}
  box(1.7,.12,1.7,WEF.holzH,0,H-.9,0,g,true);for(let i=0;i<14;i++)box(.5,.05,.05,WEF.holzD,-1.15+i*.06,.6+i*.58,1.36-i*.065,g);
  const k=grp(0,H+.35,0,g);cyl(.16,.9,WEF.eisen,0,-.2,0,k);box(.5,.5,1.3,0x6a7276,0,.1,.1,k,true);const r=grp(0,.1,1,k);for(let i=0;i<16;i++){const b=grp(0,0,0,r);b.rotation.z=i*.3927;const f=box(.56,1.5,.05,i%4?0xf0ece0:RAF.rot,0,1.65,0,b,i%2===0);f.rotation.y=.5}[1.05,2.15].forEach(q=>raRing(r,0,0,-.03,q,E));const n=cyl(.26,.4,WEF.eisen,0,0,.05,r);n.rotation.x=Math.PI/2;for(let i=0;i<4;i++){const s=box(2.1,.06,.06,E,0,0,-.05,r);s.rotation.z=i*.785}
  deStab(k,[0,.1,-.5],[0,.2,-2.6],.06,WEF.eisen);box(.07,1.5,1.7,RAF.rot,0,.25,-3,k,true);box(.1,.3,1.72,WEF.creme,0,.25,-3,k);r.userData.fahrt=1;bewegt(r,t=>{r.rotation.z=-t*1.5});bewegt(k,t=>{k.rotation.y=.25+Math.sin(t*.23)*.3});
  const st=grp(0,0,0,g);cyl(.05,H-1,WEF.eisen,0,H/2,0,st);bewegt(st,t=>{st.position.y=Math.sin(t*1.5)*.22});cyl(.3,1,0x7a8084,0,.5,0,g,true);R.kasten(x,z,3.1,3.1,0);return g}
function ortRanchhaus(){const R=rahmen('Ranchhaus mit Windrad'),g=R.g;raBoden(R,15,RAF.sand,[0xe0c498,0xcca676,0xc49a68],30);R.sch(-1,-9.5,5,RAF.wiese,.08);
  /* Haus aus Balken mit Schindeldach und Steinkamin */
  const W=12.4,D=5,HX=-3,HZ=-5.4,h=grp(HX,0,HZ,g),C=0xa87444;box(W+.5,.45,D+.5,0x9a8c7c,0,.2,0,h);for(let i=0;i<8;i++)box(W+(i%2?.5:0),.46,D+(i%2?0:.5),i%2?C:dk(C,.88),0,.66+i*.46,0,h,true);deDach(h,0,4.2,0,W,D+.9,2.5,0x6a5448,dk(C,.9));
  for(let i=0;i<5;i++)[-1,1].forEach(s=>{const b=box(W+.7,.05,.08,0x54423a,0,4.2+2.5-(i+.6)*.5+.08,s*(i+.6)*.5*1.18,h);b.rotation.x=s*.7});
  {const q=grp(-W/2-.3,0,-.4,h);for(let i=0;i<8;i++)box(1.2-(i>4?.25:0),.92,1.5-(i>4?.4:0),[0x9a9088,0x8a8078,0xa89c90][i%3],0,.46+i*.92,0,q,true);box(1.3,.2,1.5,0x6a625a,0,7.3,0,q);rauch(q,0,7.5,0)}
  weTuer(h,-.6,.4,D/2+.22,0x3f6a5a,WEF.creme);[-4.6,2.1,4.7].forEach((x,i)=>{weFenster(h,x,2.4,D/2+.25,1.5,1.5,WEF.creme,0xd8584a);box(1.9,.3,.4,WEF.holz,x,1.35,D/2+.5,h);for(let j=0;j<5;j++)sph(.16,[0xe0407a,0xf2c030,0xe8603a][(i+j)%3],x-.7+j*.35,1.62,D/2+.5,h)});
  {const b=deHinten(h,0,-D/2);weTuer(b,2.6,.4,.22,0x3f6a5a,WEF.creme);[-3.8,-.6,5].forEach(x=>weFenster(b,x,2.4,.25,1.3,1.4,WEF.creme,0xe8dcc0))}{const b=grp(W/2,0,0,h);b.rotation.y=Math.PI/2;weFenster(b,0,2.4,.25,1.4,1.5,WEF.creme,0xe8dcc0);weFenster(b,0,5.3,.0,.8,.8,WEF.creme)}
  /* Veranda auf ganzer Länge */
  const V=D/2+1.35;box(W+.3,.14,2.5,0x8a6844,0,.07,V,h);for(let i=0;i<15;i++)box(.78,.05,2.5,i%2?WEF.holzH:0xb88a56,-W/2+.45+i*.83,.15,V,h);const vd=box(W+.8,.18,3.1,0x7a6050,0,3.95,V+.1,h,true);vd.rotation.x=.2;
  [-6,-3.9,-1.9,1.1,3.6,6].forEach(x=>{box(.22,3.4,.22,WEF.creme,x,1.85,V+1.05,h,true);[-1,1].forEach(s=>{box(.7,.1,.1,WEF.creme,x+s*.28,3.2,V+1.05,h).rotation.z=s*.8});R.k(HX+x,HZ+V+1.05,.2)});[[-6,-1.9],[1.1,6]].forEach(p=>{const m=(p[0]+p[1])/2,l=p[1]-p[0];[.6,1.15].forEach(y=>box(l,.1,.1,WEF.creme,m,y,V+1.05,h));for(let i=1;i<l/.5;i++)box(.07,.6,.07,WEF.creme,p[0]+i*.5,.88,V+1.05,h);R.linie(HX+p[0],HZ+V+1.05,HX+p[1],HZ+V+1.05,.15)});
  R.kasten(HX,HZ,W+.6,D+.7,0);R.kasten(HX-W/2-.4,HZ-.4,1.4,1.7,0);
  weSchaukel(h,-4.3,V-.1,.15,10,{frau:true,hr:0xd8d4cc,haut:0x8c5c3e,haube:0,hut:0,rock:0x7a4a8a}).position.y=.16;R.k(HX-4.3,HZ+V-.1,.9);weBank(h,4.1,V-.45,0,2.6).position.y=.12;raSattel(h,4.6,.98,V-.35,.75,0,0x8a5230);R.kasten(HX+4.1,HZ+V-.45,2.7,.8,0);{const c=weFass(h,2,V-.5,.8,0x78b0c8);c.position.y=.14;R.k(HX+2,HZ+V-.5,.5)}
  /* rote Scheune mit Kreuztoren, Heukran */
  {const bx=8.9,bz=-5.2,ry=-.42,b=weScheune(g,bx,bz,ry,6.2,6.6,4.2,0),c=WEF.creme;[-1,1].forEach(s=>{const q=grp(s*1.75,0,3.42,b);q.rotation.y=s*.35;box(1.7,3.3,.14,0x8a2a22,-s*.85,1.75,0,q,true);[.2,3.3].forEach(y=>box(1.7,.18,.2,c,-s*.85,y,0,q));[0,-s*1.65].forEach(x=>box(.16,3.2,.2,c,x,1.75,0,q));[-1,1].forEach(e=>{box(.14,3.4,.18,c,-s*.85,1.75,0,q).rotation.z=e*.46})});box(3.3,3.3,.1,0x2e1c14,0,1.7,3.36,b);box(1.4,.9,.5,RAF.stroh,-.3,.5,3.5,b);
    box(.2,.2,1.8,WEF.holzD,0,7,4,b);const f=grp(0,6.9,4.7,b);box(.04,2.4,.04,RAF.seil,0,-1.2,0,f);box(1.1,.75,.75,RAF.stroh,0,-2.7,0,f,true);[-.3,.3].forEach(x=>box(.08,.78,.78,0x8a6a3a,x,-2.7,0,f));bewegt(f,t=>{f.rotation.z=Math.sin(t*1.3)*.1;f.rotation.x=Math.sin(t*.9)*.05});
    {const q=deHinten(b,0,-3.3);for(let i=1;i<6;i++)box(.08,4.2,.06,0x862a22,-3.1+i*1.05,2.1,.02,q);box(6.2,.3,.12,c,0,4.2,.06,q);[-1,1].forEach(s=>box(.4,4.2,.12,c,s*2.9,2.1,.04,q));weTuer(q,-1.4,0,.06,0x8a2a22,c);weFenster(q,1.5,2.3,.06,1.2,1.2,c);box(1.7,1.5,.1,c,0,5.4,.06,q);box(1.4,1.2,.14,0x3a2018,0,5.4,.06,q)}
    R.kasten(bx,bz,6.5,6.9,ry);wetterhahn(b,0,6.7,0)}
  /* Windrad, Wasserbehälter mit Leiter und Auslauf, Trog */
  raWindrad(R,-10.4,3.2);{const q=grp(-7,0,6.2,g);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>box(.24,1.9,.24,WEF.holzD,p[0]*1.05,.95,p[1]*1.05,q,true));box(2.9,.18,2.9,WEF.holz,0,1.95,0,q,true);const f=bwRund(q,1.4,2,0xa87c4c,0,3.05,0,true);[2.3,3,3.7].forEach(y=>bwRund(q,1.44,.1,WEF.eisen,0,y,0));bwRund(q,1.28,.04,0x78b0c8,0,4.07,0);for(let i=0;i<9;i++){const a=i*.698;box(.06,1.98,.06,dk(0xa87c4c,.8),Math.cos(a)*1.4,3.05,Math.sin(a)*1.4,q)}
    deStab(q,[-3.4,1.1,-3],[-1,4.2,-.8],.06,WEF.eisen);deStab(q,[1.3,2.3,0],[2.1,2.2,0],.09,WEF.eisen);const s=grp(2.15,2.15,0,q);cyl(.05,1.2,0x9ccce0,0,-.65,0,s);bewegt(s,t=>{s.scale.set(1+Math.sin(t*9)*.25,1,1+Math.sin(t*9)*.25)});R.kasten(-7,6.2,2.7,2.7,0);weTrog(R,-4.6,6.2,1.57)}
  /* Gemüsebeet mit Zaun, Mais, Kohl, Kürbis, Bohnenstangen, Mutter mit Hacke */
  {const X=8.6,Z=4.4;box(6.6,.1,5,RAF.erde,X,.09,Z,g);for(let i=0;i<5;i++)box(6.2,.1,.45,dk(RAF.erde,.82),X,.15,Z-1.9+i*.95,g);for(let i=0;i<9;i++){R.i('con',X-2.8+i*.7,1.1,Z-1.9,.22,2,.22,[0x6aa044,0x7ab04e][i%2],i);R.i('blm',X-2.7+i*.7,1.3,Z-1.75,.1,.24,.1,0xf2cc40);const p=R.P(X-2.8+i*.7,Z-.95);if(i%2)kohl(p[0],p[1],.9);const q=R.P(X-2.6+i*.72,Z+1.9);if(i%3===0)kuerbis(q[0],q[1],.7);R.i('sph',X-2.8+i*.68,.35,Z+.95,.26,.26,.26,0x5f9a48);if(i%2)R.i('blm',X-2.7+i*.68,.5,Z+1.1,.12,.12,.12,0xd8402e)}
    raZaun(R,[[5.2,2],[5.2,6.8],[11.8,6.8],[11.8,1.9]],true);raZaun(R,[[11.8,1.9],[7.6,1.9]],true);const m=weMensch(X-1,Z,.2,9,{frau:true,haube:1,hut:0,haut:0xe8b98f,rock:0x5a7a98},g);R.k(X-1,Z,.6);weHand(m,'ar',f=>{deStab(f,[0,.7,-.3],[0,-1.2,.7],.04,WEF.holzH);box(.4,.06,.3,WEF.eisen,0,-1.2,.8,f)});armSchwung(m,'ar',.75,.3,2.6,0);m.al.rotation.x=-.9;
    const k=R.P(X+1.6,Z+.0);const v=grp(X+2.3,0,Z-.2,g);cyl(.06,2.4,WEF.holzD,0,1.2,0,v);box(1.6,.1,.1,WEF.holzD,0,1.8,0,v);box(1,.9,.3,RAF.blau,0,1.5,0,v);sph(.32,0xe8d4a0,0,2.4,0,v);cyl(.5,.06,0xc8a050,0,2.62,0,v);cone(.3,.4,0xc8a050,0,2.8,0,v);R.k(X+2.3,Z-.2,.3)}
  /* Hof: Kind füttert Hühner, Hahn, Hühnerhaus, Hund, Vater trägt Eimer */
  {const m=weR(R,-2.6,2.6,-1.2,4,{kind:1,frau:true,haut:0x8c5c3e,hr:0x1a1410,haube:0,hut:0,st:'zoepfe'});const f=weHand(m,'al',q=>{cyl(.24,.2,0xc9a46a,0,-.05,0,q);sph(.2,0xf2d060,0,.05,0,q,1,.4,1)},.9);armSchwung(m,'ar',1,.4,3,0);for(let i=0;i<9;i++)R.i('blm',-4+(i%3)*.4,.12,1.7+i*.2,.07,.05,.07,0xf2d060);
    [[-4.4,1.8],[-4.9,3.1],[-3.6,3.9]].forEach((p,i)=>{const q=henneM(g);q.position.set(p[0],0,p[1]);q.rotation.y=i*1.7;leben(q)});const ha=hahnM(g);ha.position.set(-1.1,0,4.1);ha.rotation.y=2.6;leben(ha)}
  {const q=grp(3.6,0,1,g);q.rotation.y=-.5;[[-.7,-.5],[.7,-.5],[-.7,.5],[.7,.5]].forEach(p=>cyl(.07,.8,WEF.holzD,p[0],.4,p[1],q));box(1.8,1.2,1.4,0x7fa08a,0,1.3,0,q,true);deDach(q,0,1.9,0,1.8,1.5,.7,0x8a3a2e,0x7fa08a);box(.5,.6,.1,0x2a1c14,0,1.15,.7,q);const l=box(.5,.06,1.5,WEF.holzH,0,.42,1.3,q);l.rotation.x=.6;for(let i=0;i<4;i++)box(.5,.06,.06,WEF.holzD,0,.7-i*.2,.95+i*.28,q);R.kasten(3.6,1.2,1.9,1.9,-.5)}
  {const m=weLaeufer(R,[[-3.2,5.2],[2,5.1],[3.9,5.7],[2,6.5],[-3.2,6.4]],1.5,0,0,{frau:false,haut:0x8c5c3e,hr:0x1a1410,weste:1});['al','ar'].forEach(a=>{const e=grp(0,-1.15,0,m[a]);cyl(.22,.4,0x8a9096,0,0,0,e);cyl(.2,.04,0x78b0c8,0,.2,0,e);box(.04,.3,.04,WEF.eisen,0,.32,0,e)})}
  /* hinter dem Haus: Apfelbäume, Wäsche, Holz, Bienenkörbe */
  [[-10.8,-10.8],[5,-13.2]].forEach(p=>{const q=R.P(p[0],p[1]);apfelbaum(q[0],q[1],.8)});[-5.4,0].forEach(x=>{cyl(.1,2.8,WEF.holzD,x,1.4,-11,g,true);R.k(x,-11,.2)});box(5.4,.03,.03,WEF.creme,-2.7,2.7,-11,g);for(let i=0;i<6;i++){const t=grp(-4.9+i*.88,2.7,-11,g);box(.7,.9+(i%3)*.3,.05,[0xf6f2ea,0x6a90b8,0xd8584a,0xf0d890,0xf6f2ea,0x8ab08a][i],0,-.5-(i%3)*.15,0,t);bewegt(t,q=>{t.rotation.x=Math.sin(q*1.6+i)*.18})}
  for(let i=0;i<14;i++){const c=cyl(.19,1.5,[0x9a6a3e,0xb0804e,0x8a5c34][i%3],1.2+(i%5)*.42,.22+Math.floor(i/5)*.36,-9.4,g);c.rotation.x=Math.PI/2}R.kasten(2,-9.4,2.5,1.6,0);[-7.2,-6].forEach((x,i)=>{box(1,.5,.9,WEF.holzH,x,.45,-12.2+i*.3,g,true);box(.9,.9,.8,[0xf4ead2,0xa8c0a0][i],x,1.1,-12.2+i*.3,g);box(1.1,.12,1,0x8a7a6a,x,1.6,-12.2+i*.3,g);R.k(x,-12.2+i*.3,.7);const p=R.P(x,-11.6);biene(p[0],p[1],.9,1.8,i*2)});
  /* Vorplatz: Hofwagen mit Heu links, Baum mit Schaukel rechts */
  {const q=grp(-6.2,0,10.6,g);q.rotation.y=.35;box(3.6,.16,1.9,WEF.holzH,0,1.15,0,q,true);[-1,1].forEach(s=>{[1.45,1.8].forEach(y=>box(3.6,.18,.08,RAF.blau,0,y,s*.95,q));[-1.6,0,1.6].forEach(x=>box(.12,.9,.1,WEF.holzD,x,1.55,s*.95,q))});[[1.2,.75],[-1.2,.9]].forEach(p=>[-1,1].forEach(s=>weRad(q,p[0],p[1],s*1.15,p[1],0xc89a3a)));box(2.4,.1,.1,WEF.holzD,2.9,.8,0,q);[[-.9,.4],[.5,-.3],[-.3,-.4]].forEach((p,i)=>{const b=box(1.4,.75,.85,[RAF.stroh,0xd8b440,0xf0d468][i],p[0],1.62+(i===2?.75:0),p[1],q,true);b.rotation.y=i*.1});R.kasten(-6.2,10.6,3.9,2.5,.35);R.k(-3.9,9.8,.4)}
  {const q=grp(7,0,10.2,g);q.rotation.y=-.35;box(5.6,.06,2.4,RAF.sandD,0,.1,0,q);[-2.3,2.3].forEach(x=>{box(1.1,.1,1.5,0xa87c4a,x,.12,0,q);[-.75,.75].forEach(z=>box(1.3,.2,.14,WEF.holzD,x,.16,z,q));cyl(.07,1.1,WEF.eisen,x,.6,0,q,true)});[[-2.1,.25,.2],[-2.5,-.3,1],[2,.3,2]].forEach(p=>{const u=grp(p[0],.2,p[1],q);u.rotation.set(-Math.PI/2,0,p[2]);stHufeisen(u,0,0,0,.26,0x7a8088,0)});const k=weMensch(2.6,1.35,-1.75,7,{kind:1,frau:false,haut:0x8c5c3e,hr:0x1a1410,hut:1},q);armSchwung(k,'ar',.9,.7,2.4,0);const f=grp(0,0,0,q),u=grp(0,0,0,f);stHufeisen(u,0,0,0,.28,0x9aa0a8,0);bewegt(f,t=>{const z=(t*.38)%1,e=Math.min(1,z/.6);f.position.set(1.7-e*3.9,z<.6?1.7+Math.sin(e*Math.PI)*1.9-e*1.35:.35,.6*(1-e));f.rotation.set(z<.6?e*9:Math.PI/2,0,Math.sin(t)*.02)});f.userData.fahrt=1;R.kasten(7,10.2,5.4,1.7,-.35);const c=Math.cos(-.35),n=Math.sin(-.35);R.k(7+2.6*c+1.35*n,10.2-2.6*n+1.35*c,.5)}
  raRand(R,15,0)}

/* ---------- Pferdekoppel mit Fohlen: offener Stall, Stuten, ein laufendes und ein noch wackeliges Fohlen, Striegeln, Heu ---------- */
function ortKoppel(){const R=rahmen('Pferdekoppel mit Fohlen'),g=R.g;raBoden(R,14,0xccaa74,[0xd8ba86,0xbc945c,0xb8a85c,0xc8b468],34);R.sch(-5.6,.4,4.9,0xbe9660,.08);
  /* Stall mit vier Boxen, halbe Türen, Pultdach, Heuboden */
  const q=grp(0,0,-9.4,g),W=12.4,D=4.2,C=0x8a5a38;box(W,.12,D,0xd8b860,0,.1,0,q);box(W,3.6,.22,C,0,1.9,-D/2,q,true);for(let i=1;i<14;i++)box(.07,3.5,.05,dk(C,.75),-W/2+i*.9,1.9,-D/2-.13,q);for(let i=0;i<=4;i++){box(.2,3.4+(i%4===0?0:0),D,C,-W/2+i*W/4,1.8,0,q,true);box(.3,4.3,.3,WEF.creme,-W/2+i*W/4,2.15,D/2,q,true)}
  const da=box(W+1,.24,D+1.9,0x7a5a4a,0,4.2,.2,q,true);da.rotation.x=-.12;for(let i=0;i<6;i++){const b=box(W+1.02,.06,.1,0x5e443a,0,4.36+(-2.3+i*.95)*.12,-2.1+i*.95,q);b.rotation.x=-.12}box(W+.3,.3,.3,WEF.creme,0,4.1,D/2+.05,q);
  for(let i=0;i<4;i++){const x=-W/2+W/8+i*W/4;box(W/4-.35,1.35,.14,i%2?0x3f6a5a:RAF.rot,x,.85,D/2,q,true);[-1,1].forEach(s=>{box(W/4-.5,.1,.18,WEF.creme,x,.85,D/2,q).rotation.z=s*.42});box(W/4-.35,.12,.2,WEF.creme,x,1.5,D/2,q);stHufeisen(q,x,3.2,D/2+.1,.34,WEF.messing,0)}
  [-3.1,3.1].forEach(x=>{const b=deHinten(q,x,-D/2);weFenster(b,0,2.3,.1,1.2,1.1,WEF.creme)});R.kasten(0,-9.4,W+.3,D+.3,0);
  stPferd(R,4.6,-9.2,-Math.PI/2,{k:5,halfter:1,vier:{grasen:0}});{const h=grp(-1.5,0,0,q);box(2,1,1.4,RAF.stroh,0,.6,-.6,h);box(1.6,.9,1.3,0xd8b440,.1,1.5,-.6,h)}box(1.2,.8,.8,RAF.stroh,-4.6,.5,-.8,q);
  /* Koppelzaun mit offenem Tor */
  raZaun(R,[[-6.3,-9.6],[-10.4,-7.4],[-12.8,-2],[-12,3.6],[-8.6,7.4],[-2.9,9]],false);raZaun(R,[[6.3,-9.6],[10.4,-7.4],[12.8,-2],[12,3.6],[8.6,7.4],[2.9,9]],false);[-2.9,2.9].forEach(x=>{box(.36,3.9,.36,WEF.holzD,x,1.95,9,g,true);R.k(x,9,.3)});box(6.6,.34,.34,WEF.holz,0,3.95,9,g,true);{const t=grp(0,3.2,9,g);box(2.3,1.2,.12,WEF.holzH,0,0,0,t);box(2.1,1,.16,0x3f6a5a,0,0,0,t);[-1,1].forEach(s=>{stHufeisen(t,s*.5,0,s>0?.1:.1,.34,WEF.messing,0);const b=deHinten(t,0,0);stHufeisen(b,s*.5,0,.1,.34,WEF.messing,0);deStab(t,[s*.8,.6,0],[s*.8,.75,0],.03,WEF.eisen)});bewegt(t,z=>{t.rotation.x=Math.sin(z*1.3)*.1})}
  {const t=grp(3,0,9.1,g);t.rotation.y=-1.35;[.5,.95,1.4].forEach(y=>box(3.2,.12,.1,WEF.holzH,1.7,y,0,t));[.2,3.2].forEach(x=>box(.14,1.2,.12,WEF.holzH,x,.95,0,t));const l=deStab(t,[.2,.45,0],[3.2,1.45,0],.06,WEF.holzH);R.linie(3.1,9.3,3.75,12.2,.15)}
  /* links: Stute grast, ihr Fohlen läuft Kreise um sie */
  stPferd(R,-5.6,.2,.5,{k:0});raZieht(R,raOval(-5.6,.4,4,4,0,6.283-.45,13),3.4,0,0,k=>{const f=wePferd(k,{k:4,fohlen:1,lauf:1,vier:{tempo:10,grasen:0}});f.scale.setScalar(.82);leben(f)});
  /* rechts: gescheckte Stute mit dem frisch geborenen Fohlen, das noch wackelt */
  stPferd(R,7.2,-2.6,2.7,{k:4,schecke:1,vier:{grasen:.5}});{const w=grp(5.6,0,.9,g);w.rotation.y=2.2;const f=wePferd(w,{k:1,schecke:1,fohlen:1,vier:{grasen:0}});f.scale.setScalar(.72);leben(f);bewegt(w,t=>{const a=Math.max(0,Math.sin(t*.8));w.rotation.x=Math.sin(t*3.1)*.07*(1+a);w.rotation.z=Math.sin(t*2.3)*.05;w.position.y=-a*.02});R.k(5.6,.9,.8);R.i('rund',5.8,.09,1,2,.06,1.7,0xe8cc70);for(let i=0;i<14;i++)R.i('box',5.8+Math.cos(i*2.4)*(.4+i*.1),.15,1+Math.sin(i*2.4)*(.4+i*.08),.7,.05,.07,[0xf0d880,0xd8b850][i%2],i)}
  {const m=weR(R,8.4,2.6,-2.2,7,{kind:1,frau:true,haut:0xf2cfae,hr:0xb87a3a,haube:0,hut:1});armSchwung(m,'ar',1,.2,1.6,0)}
  /* Mitte: Pferd wird gestriegelt */
  weBalken(R,1.6,-3.2,1.57,2.6);stPferd(R,-1.2,-4.2,0,{k:2,halfter:1,vier:{grasen:0}});deStab(g,[1.5,1.4,-4],[.9,2.9,-4.2],.03,RAF.seil);{const m=weR(R,-1.5,-2.5,Math.PI,6,{frau:false,haut:0x553624,hr:0x1a1410,weste:1});weHand(m,'ar',f=>{box(.3,.12,.44,0xc89a62,0,0,.1,f);box(.28,.1,.4,0x3a2a1e,0,-.1,.1,f)});armSchwung(m,'ar',1.35,.35,3.4,0);const k=kiste(1.6,-.9,0x8a5230,g);R.k(1.6,-.9,.7)}
  /* Heuraufe, Heugabel, Helferin, Trog, Schubkarre, Ballen */
  {const r=grp(10,0,-5.2,g);r.rotation.y=-.9;[-1.3,1.3].forEach(x=>[-1,1].forEach(s=>deStab(r,[x,0,s*.3],[x,1.9,s*.9],.07,WEF.holzD)));[-1,1].forEach(s=>{for(let i=0;i<8;i++)deStab(r,[-1.2+i*.34,.7,s*.12],[-1.2+i*.34,1.9,s*.85],.035,WEF.holz)});box(2.6,.8,1,0xd8b84a,0,1.55,0,r,true);box(2.3,.3,1.3,RAF.stroh,0,2,0,r);R.kasten(10,-5.2,3,1.8,-.9)}
  {const m=weR(R,-9,-5.2,1.2,3,{frau:true,hose:1,hut:1,haube:0,haut:0xd8a07a,hr:0x1a1410});const p=grp(0,0,0,g);weHand(m,'ar',f=>{deStab(f,[0,.9,-.6],[0,-.9,.9],.045,WEF.holzH);[-.14,0,.14].forEach(x=>deStab(f,[x,-.9,.9],[x,-1.2,1.3],.025,WEF.eisen));sph(.34,RAF.stroh,0,-1.05,1.2,f,1.2,.6,1)});armSchwung(m,'ar',1,.35,2,0);m.al.rotation.x=-1.1;raHeu(R,-7.2,-5.9,1)}
  weTrog(R,9.6,5.2,.85);weTrog(R,-9.9,4,-.9);{const p=R.P(3.6,5);const b=R.P(-5.2,6.6),c=R.P(-6.8,6.2);ballen(b[0],b[1],.4);ballen(c[0],c[1],1.2)}weFass(g,11,-.4,.9,0x78b0c8);R.k(11,-.4,.6);
  /* vor dem Zaun: Zuschauerbank, Pappeln, Sattel auf dem Zaun */
  weBank(g,-6.4,10,Math.PI-.45,2.8);R.kasten(-6.4,10,2.9,.9,-.45);{const a=weMensch(-6.9,9.8,Math.PI-.45,12,{sitzt:1,y:.67,frau:false,hr:0xd8d4cc},g);a.ar.rotation.x=-.8}raSattel(g,7.6,1.6,7.9,.8,.35,0x9a5c30);raSattel(g,5.4,1.6,8.35,.8,.2,0x6a3e20);[[-9.8,-10],[-10.6,7.8]].forEach(p=>{const z=R.P(p[0],p[1]);wePappel(z[0],z[1],.7)});
  /* Futterkarren und Kind mit Möhren am Zaun */
  {const q=grp(8.6,0,10.1,g);q.rotation.y=-.5;box(2.2,.14,1.4,WEF.holzH,0,.85,0,q,true);[-1,1].forEach(s=>{box(2.2,.5,.1,0x3f6a5a,0,1.1,s*.7,q);weRad(q,-.3,.75,s*.85,.75,0xd8a030);deStab(q,[1,.9,s*.5],[2.6,1.05,s*.5],.06,WEF.holzD);deStab(q,[1,.85,s*.5],[1.2,0,s*.5],.06,WEF.holzD)});for(let i=0;i<8;i++){const c=cone(.13,.6,0xf08a30,-.75+(i%4)*.45,1.15,-.25+(i>>2)*.45,q);c.rotation.z=1.5;c.rotation.y=i;sph(.12,0x5f9a48,-.45+(i%4)*.45,1.2,-.25+(i>>2)*.45,q)}R.kasten(8.8,10.2,3.4,1.9,-.5)}
  for(let i=0;i<5;i++)weKiste(g,-5+(i%3)*1.1,Math.floor(i/3)*.8,-12.6,1,i*.1);R.kasten(-3.9,-12.6,3.4,1,0);for(let i=0;i<5;i++)box(1.5,.9,.9,[RAF.stroh,0xd8b440][i%2],1.6+(i%3)*1.55+Math.floor(i/3)*.7,.46+Math.floor(i/3)*.9,-12.5,g,true);R.kasten(3.2,-12.5,4.8,1,0);raRand(R,14,1)}

/* ---------- Longhorn-Weide: Rinder mit riesigen Hörnern, Cowgirl und Cowboy treiben sie im Bogen, Salzstein, Tränke, Holztafel mit Brandzeichen-Bildern ---------- */
function ortLonghorn(){const R=rahmen('Longhorn-Weide'),g=R.g;raBoden(R,16,RAF.wiese,[RAF.wieseD,RAF.wieseH,0x9aa04c,0xc4b464],40);
  /* ausgetretener Pfad der Herde */
  raOval(0,-3.4,10.2,7.2,0,6.283,30).forEach((p,i)=>R.i('rund',p[0],.12,p[1],1.5+(i%3)*.2,.04+(i%3)*.024,1.2,[0xc09a62,0xb48e58][i%2],i));
  for(let i=0;i<46;i++){const a=i*2.4,q=2+Math.sqrt(i/46)*12.4,x=Math.cos(a)*q,z=Math.sin(a)*q,e=Math.hypot(x/10.2,(z+3.4)/7.2);if(Math.abs(e-1)<.24||(Math.abs(x)<2.8&&z>2)||e<.45)continue;const p=R.P(x,z);svGras(p[0],p[1],1+(i%3)*.25);if(i%3===0)R.i('blm',x+.4,.45,z,.14,.11,.14,[0xf2c030,0xe8603a,0xb070c0][i%3])}
  const P=[[0,3.8],[-5.6,2.6],[-9.4,-.6],[-9.6,-5.4],[-6,-9.4],[0,-10.6],[6,-9.4],[9.6,-5.4],[9.4,-.6],[5.6,2.6]];
  const rind=(ph,k,kalb)=>raZieht(R,P,1.7,ph,0,z=>{const r=weRind(z,{k,kalb,lauf:1});if(kalb)r.scale.setScalar(.68);leben(r)});rind(27,0);rind(21.4,1);rind(16.6,2,1);
  raZieht(R,P,1.7,10.6,0,z=>{const r=weReiter(z,1,{lauf:1,winkt:1,mensch:{frau:true,haut:0x6a4430,hr:0x1a1410}});});
  /* zweiter Reiter hält draußen die Seite */
  {const q=grp(11.6,0,3.6,g);q.rotation.y=2.7;weReiter(q,4,{winkt:1,mensch:{frau:false,haut:0xc89468,hr:0x1a1410}});R.kasten(11.6,3.6,3.8,1.4,2.7)}
  /* Mitte: Salzstein, Kuh leckt, Kalb daneben */
  {const s=grp(2.7,0,-3.6,g);cyl(.6,.7,WEF.holzD,0,.35,0,s,true);box(.95,.7,.8,0xf4f0ee,0,1.05,0,s,true);sph(.3,0xe0e4ea,.2,1.42,.05,s,1,.5,.9);box(.5,.3,.82,0xf0d8d4,-.2,.95,.01,s);R.k(2.7,-3.6,.7)}
  raRind(R,-.9,-3.8,0,{k:3,grasen:.35});raRind(R,-2.2,-1.2,.5,{k:0,kalb:1});
  /* Tränke mit Pumpe */
  {const q=grp(-9.6,0,6.4,g);q.rotation.y=.75;box(5,.9,1.5,0x9a8e80,0,.45,0,q,true);for(let i=0;i<6;i++)box(.06,.92,1.54,0x7a7066,-2+i*.8,.45,0,q);box(4.6,.06,1.1,0x78b0c8,0,.91,0,q);cyl(.16,2.1,WEF.eisen,2.9,1.05,0,q,true);deStab(q,[2.9,1.6,0],[2.2,1.4,0],.08,WEF.eisen);const h=grp(2.9,2,0,q);deStab(h,[0,0,0],[1.1,.3,0],.05,WEF.eisen);bewegt(h,t=>{h.rotation.z=Math.sin(t*2)*.25-.2});const w=grp(2.2,1.4,0,q);cyl(.06,.5,0x9ccce0,0,-.25,0,w);bewegt(w,t=>{w.scale.set(1+Math.sin(t*8)*.3,1,1)});R.kasten(-9.6,6.4,5.2,1.7,.75);const m=weMensch(3.1,1.2,Math.PI,7,{frau:true,hose:1,hut:1,haube:0,haut:0xe0b088,hr:0x2a1d14},q);armSchwung(m,'ar',1.5,.3,2,0);const z=[-9.6+3.1*Math.cos(.75)+1.2*Math.sin(.75),6.4-3.1*Math.sin(.75)+1.2*Math.cos(.75)];R.k(z[0],z[1],.6)}
  /* Holztafel: sechs Brandzeichen als Bilder */
  {const q=grp(7.4,0,9.6,g);q.rotation.y=-.35;[-2,2].forEach(x=>box(.26,3.9,.26,WEF.holzD,x,1.95,0,q,true));box(4.6,.2,.8,0x6a5448,0,3.95,0,q,true);box(4.1,2.6,.16,WEF.holzH,0,2.35,0,q,true);for(let i=1;i<4;i++)box(4.1,.04,.2,WEF.holz,0,1.05+i*.65,0,q);const D=0x3a2014;
    const z=(i,fn)=>{const f=grp(-1.3+(i%3)*1.3,2.95-Math.floor(i/3)*1.2,.13,q);fn(f)};z(0,f=>{raRing(f,0,0,0,.36,D,1);box(.75,.08,.05,D,0,0,0,f)});z(1,f=>stStern(f,0,0,-.05,.42,D));z(2,f=>{box(.08,.8,.05,D,-.25,0,0,f);box(.08,.8,.05,D,.25,0,0,f);box(.5,.08,.05,D,0,0,0,f)});z(3,f=>{[-1,1].forEach(s=>{const b=box(.75,.08,.05,D,s*.18,.02,0,f);b.rotation.z=-s*1.1});box(.7,.08,.05,D,0,-.32,0,f)});z(4,f=>stHufeisen(f,0,0,0,.36,D,0));z(5,f=>{[0,1,2].forEach(j=>{const b=box(.5,.08,.05,D,-.2+(j%2)*.4,.3-j*.3,0,f);b.rotation.z=j%2?.5:-.5});box(.8,.08,.05,D,0,-.42,0,f)});
    for(let i=0;i<3;i++)R.i('con',6+i*1.4,.5,9.2,.12,1,.12,0xc8ac58,i);{const b=deHinten(q,0,-.1);[-1.5,0,1.5].forEach(x=>box(.2,2.6,.1,WEF.holz,x,2.35,.04,b));[-.75,.75].forEach((x,i)=>raRolle(b,x,2.2,.16,.42,[0xe8d4a0,0xa8683a][i]))}R.kasten(7.4,9.6,4.4,.6,-.35)}
  /* Tor aus Baumstämmen, Zaun ringsum */
  [-3.4,3.4].forEach(x=>{cyl(.3,5.4,WEF.holzD,x,2.7,12,g,true);R.k(x,12,.35);box(.9,.5,.9,0x9a8e80,x,.25,12,g)});{const b=cyl(.26,8.6,WEF.holz,0,5.3,12,g,true);b.rotation.z=Math.PI/2;const t=grp(0,5,12,g);[-1.1,1.1].forEach(x=>box(.05,.7,.05,WEF.eisen,x,-.2,0,t));box(3.2,1.3,.14,WEF.holzH,0,-1,0,t,true);[0,Math.PI].forEach(r=>{const f=grp(0,-1,0,t);f.rotation.y=r;/* Rinderkopf mit weiten Hörnern als Bild */sph(.34,0xa85a2c,0,-.05,.1,f,.8,1.1,.3);sph(.22,0xf2e8d6,0,-.32,.14,f,1,.7,.3);[-1,1].forEach(s=>{box(.75,.1,.06,0x5a3a22,s*.62,.18,.1,f).rotation.z=s*.12;box(.1,.36,.06,0x5a3a22,s*1,.38,.1,f);sph(.04,0x1b1b1b,s*.12,.05,.21,f)})});bewegt(t,z=>{t.rotation.x=Math.sin(z*1.1)*.08})}
  raZaun(R,raOval(0,0,14.6,14.6,Math.PI/2+.28,Math.PI*1.5,11));raZaun(R,raOval(0,0,14.6,14.6,Math.PI/2-.28,-Math.PI/2,11));[[-3.4,12,-4.05,14.03],[3.4,12,4.05,14.03]].forEach(p=>raZaun(R,[[p[0],p[1]],[p[2],p[3]]]));
  [[-8.6,-10.2],[11.9,-7.8]].forEach(p=>{const q=R.P(p[0],p[1]);wePappel(q[0],q[1],.8)});{const p=R.P(-12.2,1.2);ballen(p[0],p[1],.3)}raHeu(R,12.2,-2.2,.9);{const f=R.P(3.4,-12.8);weFels(f[0],f[1],.9)}raRand(R,15.9,2)}

/* ---------- Lasso-Übungsplatz: Vaquera mit kreisendem Lasso, Holzkuh auf Böcken, Strohrind, Seilständer ---------- */
function raWurf(R,a,b,hoch,ph,farbe){/* Lasso fliegt von der Hand a zum Ziel b, bleibt kurz liegen, wird zurückgezogen */const w=grp(0,0,0,R.g),r=raRing(w,0,0,0,.95,farbe,0),l=raStrick(w,farbe);r.userData.keep=1;w.userData.fahrt=1;bewegt(w,t=>{const z=((t*.28+ph)%1+1)%1;let u;if(z<.4){const q=t*6;r.position.set(a[0]+Math.cos(q)*.25,a[1]+1.1,a[2]+Math.sin(q)*.25);r.rotation.set(Math.PI/2+Math.sin(q)*.2,Math.cos(q)*.2,0)}else{u=z<.62?(z-.4)/.22:z<.82?1:1-(z-.82)/.18;r.position.set(a[0]+(b[0]-a[0])*u,a[1]+1.1*(1-u)+(b[1]-a[1])*u+Math.sin(u*Math.PI)*hoch,a[2]+(b[2]-a[2])*u);r.rotation.set(Math.PI/2-.25*Math.sin(u*Math.PI)+Math.sin(t*2)*.02,0,0)}const dx=a[0]-r.position.x,dz=a[2]-r.position.z,n=Math.hypot(dx,dz)||1,e=z<.4?.0:.95;l(a,[r.position.x+dx/n*e,r.position.y,r.position.z+dz/n*e])});return w}
function ortLasso(){const R=rahmen('Lasso-Übungsplatz'),g=R.g;raBoden(R,12,0xdcb47a,[0xe6c48e,0xcc9c60,0xc49256],28);R.sch(0,-1.6,3.9,0xc89860,.08);raOval(0,-1.6,3.9,3.9,0,6.1,22).forEach((p,i)=>R.i('kant',p[0],.16,p[1],.24,.18,.22,[0xd08a58,0xb4623c,0xe0b080][i%3],i));
  /* Vaquera in der Mitte: großer Seilring dreht sich über ihr, ein zweiter flach um sie */
  {const m=weR(R,0,-1.6,0,5,{frau:true,hose:1,hut:0,haube:0,haut:0xc89468,hr:0x1a1410,j:0xf4ead2,weste:0x8a2a3a,tuch:1,h:0x2e3440,st:'zoepfe'});raSombrero(m,0xd8b878,0xb8342a);m.ar.rotation.x=-2.95;m.al.rotation.x=-.5;raRolle(m.al,0,-1,.1,.28,RAF.seil);const w=grp(.55,4.1,-1.6,g),k=grp(0,.35,0,w),r=raRing(k,0,0,0,2,0xfff0c0,0);r.rotation.x=Math.PI/2;r.scale.z=3.2;for(let i=0;i<8;i++)sph(.07,0xd8a850,Math.cos(i*.785)*2,0,Math.sin(i*.785)*2,k);const s=box(2,.05,.05,0xfff0c0,1,-.1,0,k);s.rotation.z=.12;k.userData.fahrt=1;bewegt(k,t=>{k.rotation.y=-t*5;k.rotation.x=Math.sin(t*1.6)*.12});bewegt(w,t=>{w.position.y=4.05+Math.sin(t*2.2)*.12})}
  /* Holzkuh auf Böcken */
  {const q=grp(-6.4,0,-4.2,g);q.rotation.y=-1.35;[-.8,.8].forEach(x=>{[-1,1].forEach(s=>deStab(q,[x,0,s*.75],[x,1.7,s*.2],.1,WEF.holzD).castShadow=true);box(.14,.12,1.1,WEF.holz,x,.7,0,q)});const b=cyl(.6,2.7,0xc89458,0,2.05,0,q,true);b.rotation.z=Math.PI/2;[-1,0,1].forEach(x=>{const r=cyl(.62,.1,WEF.holzD,x,2.05,0,q);r.rotation.z=Math.PI/2});[[-.5,2.35,.42],[.6,2.2,.5],[.1,2.4,-.45]].forEach(p=>sph(.28,WEF.creme,p[0],p[1],p[2],q,1.2,1,.5));
    box(.5,.5,.4,0xc89458,1.5,2.45,0,q,true);box(.85,.6,.6,0xb88048,1.95,2.75,0,q,true);box(.2,.4,.5,WEF.creme,2.4,2.65,0,q);[-1,1].forEach(s=>{sph(.08,0x1b1b1b,2.1,2.9,s*.31,q);sph(.04,0x3a2018,2.5,2.65,s*.14,q);foRohr(q,[[1.8,3,s*.3],[1.8,3.15,s*1],[1.85,3.55,s*1.3]],.08,WEF.creme);box(.12,.14,.4,0xa87040,1.65,2.85,s*.46,q)});deStab(q,[-1.35,2.2,0],[-1.8,1.3,0],.04,RAF.seil);sph(.13,WEF.holzD,-1.8,1.2,0,q,.8,1.5,.8);R.kasten(-6.1,-4.6,4.1,1.8,-1.35)}
  /* Rind aus Stroh */
  {const q=grp(6.6,0,-4,g);q.rotation.y=-1.8;box(2.2,1.2,1.1,RAF.stroh,0,1.5,0,q,true);[-.6,0,.6].forEach(x=>box(.1,1.24,1.14,0x8a6a3a,x,1.5,0,q));[[-.8,.35],[.8,.35],[-.8,-.35],[.8,-.35]].forEach(p=>cyl(.17,1,0xd8b440,p[0],.5,p[1],q,true));box(.7,.65,.65,0xe0bc48,1.4,2.35,0,q,true);sph(.2,0x8a6a3a,1.78,2.25,0,q,.6,.8,1.1);[-1,1].forEach(s=>{sph(.08,0x1b1b1b,1.68,2.5,s*.22,q);deStab(q,[1.35,2.6,s*.25],[1.35,2.8,s*1.15],.07,WEF.holzD);deStab(q,[1.35,2.8,s*1.15],[1.4,3.2,s*1.35],.05,WEF.holzD)});for(let i=0;i<10;i++)box(.5,.04,.04,0xf0d880,-1+(i%5)*.5,.95+(i%3)*.5,(i%2?1:-1)*.6,q).rotation.z=i;cone(.14,.9,0xd8b440,-1.25,1.5,0,q).rotation.z=.4;R.kasten(6.4,-3.6,3.3,1.5,-1.8)}
  for(let i=0;i<12;i++)R.i('box',6.6+Math.cos(i*2.4)*1.8,.12,-4+Math.sin(i*2.4)*1.5,.6,.05,.06,0xf0d880,i);
  /* zwei Kinder werfen */
  {const m=weR(R,-6.6,3.6,Math.PI-.02,8,{kind:1,frau:false,haut:0x553624,hr:0x1a1410,hut:1});m.ar.rotation.x=-2.6;m.al.rotation.x=-.6;raRolle(m.al,0,-.95,.1,.24,0xd8a850);raWurf(R,[-7.05,2.9,3.1],[-6.1,3,-1.9],1.3,0,0xfff0c0);const n=weR(R,5.9,3.4,Math.PI,2,{kind:1,frau:true,hose:1,haut:0xe8b98f,hr:0xd8b060,hut:1,haube:0});n.ar.rotation.x=-2.6;n.al.rotation.x=-.6;raRolle(n.al,0,-.95,.1,.24,0xd8a850);raWurf(R,[5.45,2.9,2.9],[6.2,2.8,-2.4],1.2,.45,0xf2c890)}
  /* Kind springt durch einen flachen Ring (Seiltrick) */
  {const w=grp(8.8,0,0,g),m=weMensch(0,0,-1.4,11,{kind:1,frau:true,hose:1,haut:0xd8a07a,hr:0x1a1410,hut:0,haube:0,st:'zoepfe'},w);const k=grp(0,.7,0,w),r=raRing(k,0,0,0,1.15,0xfff0c0,0);r.rotation.x=Math.PI/2;sph(.07,0xd8a850,1.15,0,0,k);const s=box(.75,.04,.04,0xfff0c0,.75,.2,0,k);s.rotation.z=-.5;bewegt(k,t=>{k.rotation.y=-t*6;k.position.y=.95+Math.sin(t*2.4)*.45;k.rotation.z=Math.sin(t*3)*.08});bewegt(m.g,t=>{m.g.position.y=Math.max(0,Math.sin(t*2.4+2.2))*.4});m.ar.rotation.x=-.9;R.k(8.8,0,1)}
  /* Seilständer mit Rollen, alter Vaquero flicht ein Lederseil */
  {const q=grp(0,0,-9.4,g);[-3.6,0,3.6].forEach(x=>{box(.28,3.3,.28,WEF.holzD,x,1.65,0,q,true);[-1,1].forEach(s=>deStab(q,[x,0,s*.9],[x,1.4,0],.07,WEF.holzD))});[1.9,3.2].forEach(y=>box(7.8,.2,.24,WEF.holz,0,y,0,q,true));for(let i=0;i<8;i++){const x=-3.05+i*.87,y=i%2?1.9:3.2;[1,-1].forEach(s=>{if(s<0&&i%3)return;raRolle(q,x,y-.75,s*.22,.4,[0xe8d4a0,0xa8683a,0xd8a850,0xc8584a,0xf2e8d0][(i+(s<0?2:0))%5]);cyl(.04,.3,WEF.eisen,x,y-.12,s*.2,q).rotation.x=Math.PI/2})}const t=raRolle(q,3.9,2.45,.2,.42,0xa8683a);bewegt(t,z=>{t.rotation.z=Math.sin(z*1.7)*.12});R.kasten(0,-9.4,8,1.2,0);
    const m=weMensch(-5.2,.8,.5,0,{frau:false,sitzt:1,y:.75,hut:0,haut:0xc89468,hr:0xd8d4cc,j:0xf4ead2,tuch:1},q);raSombrero(m,0x9a7a50,0x2f6f9f);hocker(q,-5.2,.8,.7);armSchwung(m,'ar',1.1,.2,4,0);armSchwung(m,'al',1.1,.2,4,2);for(let i=0;i<4;i++)deStab(q,[-5+i*.07,1.6,1.6],[-4.4+i*.16,.15,2.5],.025,[0xa8683a,0x7a4a26][i%2]);cyl(.5,.25,0xc9a46a,-4.2,.14,2.6,q);raRing(q,-4.2,.32,2.6,.3,0xa8683a,1).rotation.x=Math.PI/2;R.k(-5,-8.4,1)}
  /* Übungspflöcke mit liegenden Ringen, Bank mit Vater und Hund, Reitpferd */
  [[-10,-.6],[-9.6,1.6],[-8.6,.4]].forEach((p,i)=>{cyl(.14,1.3,WEF.holzD,p[0],.65,p[1],g,true);sph(.2,RAF.rot,p[0],1.35,p[1],g,1,.6,1);const r=raRing(g,p[0]+.15,.16+i*.02,p[1],.75,[0xfff0c0,0xe8d4a0,0xd8a850][i],0);r.rotation.x=Math.PI/2;R.k(p[0],p[1],.25)});
  weBank(g,7.2,6.8,-2.3,3);R.kasten(7.2,6.8,3.1,.9,-2.3);{const a=weMensch(6.8,7.2,-2.3,10,{sitzt:1,y:.67,frau:false,haut:0x553624},g);armSchwung(a,'ar',2,.3,3,0)}{const d=hundM(g,0x3a3028);d.position.set(4.4,0,7.4);d.rotation.y=1.8;leben(d);R.k(4.4,7.4,.7)}
  weBalken(R,-8,7,.7,2.8);stPferd(R,-9.6,5.2,-.85,{k:1,sattel:1});weFass(g,9.8,3.4,.9,0x78b0c8);R.k(9.8,3.4,.6);{const b=weKiste(g,4.2,0,9.2,1,.3);raRolle(b,0,.9,0,.36,0xd8a850).rotation.x=1.57;R.k(4.2,9.2,.8)}
  {const q=grp(-4.9,0,9.6,g);[-1.2,1.2].forEach(x=>cyl(.1,2.4,WEF.holzD,x,1.2,0,q,true));box(2.8,.14,.14,WEF.holz,0,2.3,0,q,true);[-.85,0,.85].forEach((x,i)=>{const h=grp(x,1.9,.22,q);h.rotation.x=1.2;h.scale.setScalar(.62);weHut({kopf:h},[0xd8c090,0x7a5230,0x4a3a2e][i],WEB[i*2])});box(1.5,.8,.9,RAF.stroh,.1,.42,.9,q,true);raRolle(q,-.2,1,.9,.34,0xa8683a).rotation.x=1.57;R.kasten(-4.9,10,2.8,1.5,0)}
  raZaun(R,raOval(0,0,11.4,11.4,Math.PI*1.02,Math.PI*1.98,12));raRand(R,12,3)}

/* ---------- Reitplatz mit Fässern: Kleeblatt-Kurs um drei Fässer, Reiterin im Galopp, Zuschauer auf dem Zaun, Startlinie ---------- */
function raWimpel(R,a,b,ya,yb,n){const g=R.g;let v=null;for(let i=0;i<=n;i++){const t=i/n,p=[a[0]+(b[0]-a[0])*t,ya+(yb-ya)*t-Math.sin(t*Math.PI)*.7,a[1]+(b[1]-a[1])*t];if(v)deStab(g,v,p,.025,WEF.creme);v=p;if(i<n&&i>0)R.i('box',p[0],p[1]-.28,p[2],.4,.5,.04,WEB[i%8],Math.atan2(-(b[1]-a[1]),b[0]-a[0]))}}
function ortReitplatz(){const R=rahmen('Reitplatz mit Fässern'),g=R.g;raBoden(R,14,0xc8b070,[0xb8a85c,0xd4bc80,0xc0a064],30,(x,z)=>Math.hypot(x/13.2,(z+2.8)/11)<1);const CZ=-2.8;
  {const m=mesh(gDisc,0xe2c08c,0,.05,CZ,12,.1,9.8,g);m.receiveShadow=true}for(let i=0;i<40;i++){const a=i*2.4,q=Math.sqrt(i/40);R.i('rund',Math.cos(a)*q*11,.1,CZ+Math.sin(a)*q*8.8,.8+(i%3)*.4,.04+(i%4)*.006,.35,[0xd4ae78,0xeccfa0,0xcaa268][i%3],i*.7)}
  const F=[[5.6,.2],[-5.6,.2],[0,-7.8]];
  /* Hufspuren des Kurses */
  const K=[[1.2,4.8],[2.6,2.6],[3.2,.4],[4,-1.8],[5.9,-2.5],[7.9,-1.2],[8.2,1],[6.8,2.7],[4.4,2.5],[1.6,.6],[-1.4,-1.2],[-4.2,-2.3],[-6.6,-2.2],[-8.3,-.4],[-7.7,1.9],[-5.6,2.8],[-3.2,1.8],[-.6,-1.4],[1.9,-4.8],[2.6,-7.6],[1.6,-9.8],[-.4,-10.5],[-2.3,-9.3],[-2.6,-7],[-1.8,-4],[-1.3,0],[-1.2,3],[-.9,4.9],[.2,5.6]];
  {const s=spl(K.concat([K[0]]),1.25);s.forEach((p,i)=>R.i('rund',p[0]+(i%2?.2:-.2),.125,p[1],.26,.03,.2,0xb08654,i))}
  F.forEach((p,i)=>{const q=grp(p[0],0,p[1],g),c=[RAF.rot,RAF.blau,0xd8a030][i];cyl(.78,1.9,c,0,.95,0,q,true);[.12,.95,1.8].forEach(y=>cyl(.83,.16,WEF.creme,0,y,0,q));cyl(.68,.06,dk(c,.7),0,1.92,0,q);stStern(q,0,1.4,.72,.3,WEF.creme);const f=grp(0,1.9,0,q);cyl(.05,1.7,WEF.creme,0,.85,0,f);const w=grp(0,1.4,0,f);box(.9,.5,.04,c,.45,0,0,w);bewegt(w,t=>{w.rotation.y=Math.sin(t*2+i)*.5});R.k(p[0],p[1],.95)});
  /* Reiterin im Galopp */
  raZieht(R,K,6.2,0,1,k=>weReiter(k,3,{lauf:1,mensch:{frau:true,haut:0x8c5c3e,hr:0x1a1410,j:0xc0392b,tuch:1}}));
  /* Startlinie mit Pfosten, Wimpel darüber */
  box(7,.05,.4,0xfaf6ea,0,.13,4.1,g);for(let i=0;i<7;i++)box(.5,.06,.4,i%2?RAF.rot:0x2a2a2e,-3+i,.135,4.1,g);
  [-3.2,3.2].forEach(x=>{box(.32,5,.32,WEF.holzD,x,2.5,7,g,true);for(let i=0;i<3;i++)box(.36,.4,.36,WEF.creme,x,.8+i*1.2,7,g);stStern(g,x,5.4,-.1+7,.42,WEF.messing);R.k(x,7,.3)});raWimpel(R,[-3.2,7],[3.2,7],4.9,4.9,9);raWimpel(R,[-3.2,7],[-10.6,2.2],4.9,3.2,9);raWimpel(R,[3.2,7],[10.6,2.2],4.9,3.2,9);[-10.6,10.6].forEach(x=>{cyl(.1,3.3,WEF.holzD,x,1.65,2.3,g);});
  /* ovaler weißer Zaun, Lücke am Eingang */
  {const a=1.31;raZaun(R,raOval(0,CZ,12,9.8,Math.PI-a+.0,Math.PI*1.5,10),true);raZaun(R,raOval(0,CZ,12,9.8,a,-Math.PI/2,10),true)}
  /* Zuschauer sitzen auf dem Zaun */
  [[2.45,4,{kind:1,frau:true}],[2.62,9,{frau:false,haut:0xe8b98f}],[.6,6,{kind:1,frau:false,haut:0x553624}],[.42,1,{frau:true,hose:1,haut:0xd8a07a,hr:0x1a1410}]].forEach((p,i)=>{const x=Math.cos(p[0])*12,z=CZ+Math.sin(p[0])*9.8,m=weMensch(x,z,Math.atan2(-x,CZ-z),p[1],Object.assign({sitzt:1,y:1.45},p[2]),g);armSchwung(m,i%2?'al':'ar',2.5,.4,5+i*.4,i);if(i===1)armSchwung(m,'ar',2.5,.4,5,i)});
  /* Starterin mit Fahne */
  {const m=weR(R,4.8,5.2,-1.1,12,{frau:false,hut:1,haut:0xf2cfae,hr:0x8a8a88,weste:0x3a4a6a});const f=weHand(m,'ar',q=>{cyl(.04,1.7,WEF.holzH,0,-.6,0,q);const w=box(1,.7,.04,WEF.creme,.5,-1.1,0,q);box(.5,.35,.06,0x2a2a2e,.25,-.93,0,q);box(.5,.35,.06,0x2a2a2e,.75,-1.28,0,q)});armSchwung(m,'ar',2.5,.35,2.4,0)}
  /* draußen: nächstes Pferd, Mädchen führt es; Preisschleifen-Tisch, Strohbänke, Trog */
  stPferd(R,8.4,8.6,2.5,{k:4,schecke:1,sattel:1,vier:{grasen:.4}});{const m=weR(R,5.6,9,.9,8,{kind:1,frau:true,hose:1,haut:0xc89468,hr:0x1a1410,hut:1,haube:0});m.ar.rotation.x=-1.1;deStab(g,[5.9,1.8,9.6],[6.8,2.6,9.8],.03,RAF.seil)}
  {const t=tischL(g,-6.6,8.8,3,1.2,RAF.blau,.35);[-.95,0,.95].forEach((x,i)=>{const s=grp(x,1.02,0,t);box(.1,.9,.1,WEF.holzD,0,.45,0,s);const c=[0xd8a030,0x3a6ab0,0xc0392b][i];[cyl(.36,.08,c,0,1,.08,s),cyl(.22,.12,WEF.creme,0,1,.08,s)].forEach(q=>{q.rotation.x=Math.PI/2});[-1,1].forEach(e=>{box(.16,.6,.04,c,e*.12,.5,.1,s).rotation.z=e*.2})});R.kasten(-6.6,8.8,3.1,1.3,.35)}
  [[-9.6,6.6,.75],[-10.8,5.2,.95],[10.9,5.6,-.9]].forEach((p,i)=>{const c=grp(p[0],0,p[1],g);c.rotation.y=p[2];box(2.2,.85,1.1,i%2?0xd8b440:RAF.stroh,0,.43,0,c,true);[-.6,.6].forEach(x=>box(.1,.88,1.14,0x8a6a3a,x,.43,0,c));box(1.6,.06,1.16,WEB[i*2+1],0,.89,0,c);R.kasten(p[0],p[1],2.3,1.2,p[2])});
  weFass(g,-3.9,8.4,.85,0x78b0c8);R.k(-3.9,8.4,.6);[[-12.4,-7.4],[12.2,-7.8]].forEach(p=>{const q=R.P(p[0]*.9,p[1]*1.16);wePappel(q[0],q[1],.7)});raRand(R,14,4)}

/* ---------- Küchenwagen der Cowboys: Planwagen mit Küchenschrank am Heck, Töpfe über der Glut, Cowboys essen auf Sätteln, Schlafrollen ---------- */
function raTopf(par,x,y,z,s,kohle){const g=grp(x,y,z,par);g.scale.setScalar(s||1);cyl(.46,.5,0x26262a,0,.35,0,g,true);cyl(.5,.1,0x34343a,0,.62,0,g);sph(.1,0x34343a,0,.72,0,g);[0,2.1,4.2].forEach(a=>cyl(.05,.2,0x26262a,Math.cos(a)*.35,.06,Math.sin(a)*.35,g));if(kohle)for(let i=0;i<6;i++)box(.16,.1,.16,i%2?0xe8562a:0x3a2a26,Math.cos(i*1.05)*.3,.7,Math.sin(i*1.05)*.3,g);return g}
function raTeller(par,x,y,z,k){cyl(.3,.05,0xd0d4d8,x,y,z,par);sph(.18,0x7a3a20,x-.06,y+.04,z,par,1,.45,1);if(k)box(.2,.12,.16,0xf0c850,x+.14,y+.07,z+.04,par)}
function raRolleBett(par,x,z,ry,c){const q=grp(x,0,z,par);q.rotation.y=ry;const r=cyl(.34,1.5,c,0,.34,0,q,true);r.rotation.z=Math.PI/2;[-.4,.4].forEach(a=>{const s=cyl(.36,.1,WEF.leder,a,.34,0,q);s.rotation.z=Math.PI/2});[-.76,.76].forEach(a=>{const s=cyl(.2,.04,WEF.creme,a,.34,0,q);s.rotation.z=Math.PI/2});return q}
function ortKuechenwagen(){const R=rahmen('Küchenwagen der Cowboys'),g=R.g;raBoden(R,12,0xcdb46c,[0xb8a858,0xd8c07c,0xc8a264],26);R.sch(1.4,-.6,5.4,0xc8a068,.08);
  /* Wagen: Deichsel zeigt nach Norden (Polarstern), Küche am Heck */
  const w=grp(-3.4,0,-4.6,g);w.rotation.y=Math.PI;wePlanwagen(w,{k:1});R.kasten(-3.4,-4.6,5.4,2.9,0);R.kasten(-7.4,-4.6,2.8,.3,0);
  const c=grp(-.8,0,-4.6,g);box(1.1,2.3,2.2,0x9a6234,.55,2.5,0,c,true);box(1.2,.14,2.4,WEF.holzD,.55,3.7,0,c,true);box(.1,2.1,2,0x4a2c1a,1.08,2.55,0,c);[[2.05],[2.65],[3.2]].forEach(y=>box(.36,.08,2.06,WEF.holzH,1.2,y[0],0,c));[-.35,.35].forEach(z=>box(.34,1.7,.07,WEF.holzH,1.2,2.7,z,c));
  for(let i=0;i<9;i++){const x=1.26,y=[2.09,2.69,3.24][i%3],z=-.72+Math.floor(i/3)*.72;if(i%3===0){box(.3,.4,.56,0xb87a42,x,y+.22,z,c);sph(.05,WEF.messing,x+.17,y+.22,z,c)}else if(i%2){cyl(.13,.36,[0xd8402e,0xe8dcc0,0x3a6a9a][Math.floor(i/3)],x,y+.18,z-.14,c);cyl(.12,.3,[0xf2c030,0xd0d4d8,0xe8dcc0][Math.floor(i/3)],x,y+.15,z+.16,c)}else{cyl(.2,.24,0xd0d4d8,x,y+.12,z,c);sph(.12,0xe8d8b0,x,y+.25,z,c)}}
  /* Klapptisch mit Bein: Teig, Messerlos: Nudelholz, Mehl, Maisbrot */
  box(1.7,.12,2.1,WEF.holzH,1.95,1.5,0,c,true);[-.8,.8].forEach(z=>box(.1,1.5,.1,WEF.holzD,2.65,.75,z,c));[-1,1].forEach(z=>deStab(c,[1.1,2.9,z*1],[2.7,1.56,z*1],.025,WEF.eisen));sph(.36,0xf2e2b8,2,1.64,-.3,c,1.2,.5,1);const nh=cyl(.09,.7,WEF.holz,2.1,1.75,.3,c);nh.rotation.x=Math.PI/2;box(.7,.14,.6,0x26262a,1.75,1.62,.7,c);box(.6,.1,.5,0xf0c850,1.75,1.72,.7,c);cyl(.2,.4,0xf6f2ea,2.4,1.75,-.75,c);R.kasten(.9,-4.6,3.8,2.4,0);
  /* Sonnensegel über der Küche */
  {const s=box(6,.07,5.4,WEF.plane,2.6,4.05,.4,c,true);s.rotation.z=-.1;[[5.3,-2.1],[5.3,2.9]].forEach(p=>{cyl(.09,3.8,WEF.holzD,p[0],1.9,p[1],c,true);R.k(-.8+p[0],-4.6+p[1],.2);deStab(c,[p[0],3.75,p[1]],[p[0]+1.2,.1,p[1]+(p[1]>0?.9:-.9)],.02,RAF.seil)});const f=grp(5.6,3.66,.4,c);for(let i=0;i<9;i++)box(.04,.35,.54,i%2?WEF.plane:0xd8cbb0,0,-.17,-2.4+i*.6,f);bewegt(f,t=>{f.rotation.z=Math.sin(t*1.8)*.2})}
  /* Koch rührt den Teig */
  {const m=weR(R,2.7,-4.5,-Math.PI/2,1,{frau:false,hut:1,haut:0x6a4430,hr:0xd8d4cc,j:0xb8c4cc,tuch:1});box(.8,1,.06,0xfaf6ea,0,.98,.34,m.g);weHand(m,'ar',f=>{cyl(.03,.7,WEF.holzH,0,-.1,.1,f)});armSchwung(m,'ar',1.1,.18,4,0);m.al.rotation.x=-1.15}
  /* Feuergraben: Glut, Eisenstangen, hängende Töpfe, Kaffeekanne */
  {const q=grp(2.2,0,.6,g);R.k(1.6,.6,.95);R.k(2.8,.6,.95);R.k(3.8,.6,.5);R.k(.6,.6,.5);box(3.4,.06,1.3,0x3a2a24,0,.13,0,q);for(let i=0;i<16;i++)R.i('kant',2.2+Math.cos(i*.3927)*2,.2,.6+Math.sin(i*.3927)*1,.26,.22,.24,[0x8a8078,0x9a9088][i%2],i);const gl=grp(0,.2,0,q);for(let i=0;i<14;i++){const m=new THREE.Mesh(gBox,new THREE.MeshBasicMaterial({color:[0xff6a20,0xff9a30,0xd83a18][i%3]}));m.scale.set(.3,.16,.26);m.position.set(-1.4+(i%7)*.46,0,(i>6?.28:-.28));m.rotation.y=i;gl.add(m)}bewegt(gl,t=>{gl.scale.y=1+Math.sin(t*5)*.3});const fl=[0,1,2,3].map(i=>{const m=new THREE.Mesh(gCone,new THREE.MeshBasicMaterial({color:i%2?0xffc040:0xff7a20}));m.position.set(-1.1+i*.75,.45,0);q.add(m);return m}),fg=grp(0,0,0,q);fl.forEach(m=>fg.add(m));bewegt(fg,t=>{fl.forEach((m,i)=>{const h=.5+Math.sin(t*8+i*2)*.16;m.scale.set(.2,h,.2);m.position.y=.2+h/2})});
    [-1.9,1.9].forEach(x=>{cyl(.06,2.5,WEF.eisen,x,1.25,0,q,true);box(.05,.3,.3,WEF.eisen,x,2.5,0,q)});const s=cyl(.06,4.2,WEF.eisen,0,2.4,0,q,true);s.rotation.z=Math.PI/2;[-1.1,.1].forEach((x,i)=>{const t=grp(x,2.4,0,q);box(.04,.75,.04,WEF.eisen,0,-.36,0,t);raRing(t,0,-1.02,0,.42,WEF.eisen);raTopf(t,0,-1.7,0,1);cyl(.42,.04,i?0xe8b040:0x8a3a20,0,-1.02,0,t);bewegt(t,z=>{t.rotation.z=Math.sin(z*1.4+i)*.07})});const k=grp(1.2,2.4,0,q);box(.04,.8,.04,WEF.eisen,0,-.4,0,k);mesh(bwGeo('raKanne',()=>new THREE.CylinderGeometry(.6,1,1,10)),0x3a5a8a,0,-1.2,0,.32,.7,.32,k,true);deStab(k,[.28,-1.3,0],[.62,-1,0],.05,0x3a5a8a);sph(.07,0x1b1b1b,0,-.82,0,k);bewegt(k,z=>{k.rotation.z=Math.sin(z*1.2+2)*.06});rauch(q,.1,2,0);raTopf(g,5.2,.04,.5,.95,1);R.k(5.2,.5,.6);raTopf(g,5.1,.04,1.7,.8,1);R.k(5.1,1.7,.5)}
  /* Cowboys und Cowgirl essen auf ihren Sätteln */
  [[-2.6,-.6,1.1,4,{frau:false,haut:0x553624,hr:0x1a1410}],[-3.6,2.6,1.5,11,{frau:true,hose:1,hut:1,haube:0,haut:0xc89468,hr:0x1a1410}],[6.6,3.6,-2,8,{frau:false,haut:0xe8b98f}]].forEach((p,i)=>{const s=raSattel(g,p[0],.46,p[1],1,p[2]-Math.PI/2,[0x7a4a26,0x9a5c30,0x5a3420][i]);box(1.7,.05,1.4,WEB[i*2+1],p[0],.12,p[1],g).rotation.y=p[2];const m=weMensch(p[0],p[1],p[2],p[3],Object.assign({sitzt:1,y:.78},p[4]),g);weHand(m,'al',f=>{const t=grp(0,-.05,.1,f);t.rotation.x=1.2;raTeller(t,0,0,0,1)},1.2);weHand(m,'ar',f=>{cyl(.025,.4,0xd0d4d8,0,0,.15,f).rotation.x=1.2});armSchwung(m,'ar',1.5,.35,2.2+i*.3,i*2);R.k(p[0],p[1],1)});
  /* Abwasch: Zuber, Küchenhilfe, gestapelte Teller */
  {const q=grp(7.2,0,-3,g);const t=tischL(q,0,0,2.6,1.2,WEF.holz,0);t.rotation.y=-1.2;cyl(.62,.46,0xa87c4c,-.3,1.25,0,t,true);cyl(.64,.08,WEF.eisen,-.3,1.35,0,t);cyl(.56,.05,0x9cd0e0,-.3,1.47,0,t);for(let i=0;i<5;i++)sph(.14,0xffffff,-.3+Math.cos(i*1.3)*.28,1.52,Math.sin(i*1.3)*.28,t,1,.7,1);for(let i=0;i<6;i++)cyl(.3,.04,0xd0d4d8,.75,1.05+i*.06,0,t);R.kasten(7.2,-3,2.7,1.3,-1.2);const m=weR(R,8.5,-3.5,-1.2,13,{kind:1,frau:false,haut:0xe0b088,hr:0x1a1410,hut:0,tuch:1});armSchwung(m,'ar',1.25,.2,4,0);armSchwung(m,'al',1.25,.2,4,2)}
  /* Schlafrollen, ein müder Nachtwächter der Herde schläft */
  [[-8.4,1.2,.4,0x6a7a5a],[-8.9,3.1,.2,0x8a4a3a],[-7.6,4.7,-.4,0x4a5a7a],[-9.4,-1,.9,0xa8905a]].forEach(p=>{raRolleBett(g,p[0],p[1],p[2],p[3]);R.k(p[0],p[1],.8)});
  {const q=grp(-5.6,0,6.2,g);q.rotation.y=.9;box(1.5,.12,3.6,0xb8a888,0,.14,0,q);const m=weMensch(0,0,0,7,{frau:false,tuch:0,hut:0},q);m.g.rotation.x=-Math.PI/2;m.g.position.set(0,.42,1.2);const d=grp(0,0,0,q);box(1.5,.34,2.2,0x3a5a8a,0,.5,.6,d,true);[-.6,0,.6].forEach(z=>box(1.52,.36,.16,0xd8c090,0,.5,.6+z,d));bewegt(d,t=>{d.scale.y=1+Math.sin(t*1.5)*.05});const h=grp(0,1,-1.5,q);h.rotation.x=.15;weHut({kopf:h},0x7a5230);raSattel(q,0,.4,-2.3,.8,Math.PI/2,0x7a4a26);R.kasten(-5.6,6.2,1.7,4,.9)}
  /* Reitpferde am Seil, Vorräte, Holz, Wasserfass */
  [-8.6,-1.4].forEach(x=>{cyl(.1,2.2,WEF.holzD,x,1.1,-7.8,g,true);R.k(x,-7.8,.2)});box(7.2,.05,.05,RAF.seil,-5,1.9,-7.8,g);stPferd(R,-6.7,-9,1.2,{k:2,halfter:1});stPferd(R,-3.2,-9,1.9,{k:1,halfter:1});
  weFass(g,1.2,-8.4,1,0x78b0c8);R.k(1.2,-8.4,.7);[[3,-8.3,0xe8dcc0],[4,-8.7,0xc8b080],[3.6,-7.4,0xd8c49a]].forEach((p,i)=>{sph(.55,p[2],p[0],.5,p[1],g,.95,1.05,.8);sph(.18,p[2],p[0],1.12,p[1],g);R.k(p[0],p[1],.6)});{const k=weKiste(g,5.6,0,-7.8,1.1,.3);for(let i=0;i<5;i++)sph(.2,0xd89a50,-.35+(i%3)*.35,.95,-.15+(i>2?.35:0),k);R.k(5.6,-7.8,.8)}
  for(let i=0;i<12;i++){const l=cyl(.14,1.5,[0x9a6a3e,0x8a5c34][i%2],7.3+(i%4)*.3,.16+Math.floor(i/4)*.27,.9,g);l.rotation.x=Math.PI/2}R.kasten(7.8,.9,1.5,1.6,0);{const p=R.P(9.2,-6.6);wePappel(p[0],p[1],.75)}weFass(g,4.2,7.6,.75,0xe8c860);R.k(4.2,7.6,.5);{const b=weKiste(g,5.6,0,7.6,1,.2);raTopf(b,0,.8,0,.7);R.k(5.6,7.6,.7)}/* Sättel und Futtersack bei den Pferden */
  {raBock(g,-9.6,-6.2,.5,1.1);raSattel(g,-9.6,1.3,-6.2,.9,.5,0x6a3e20);R.kasten(-9.6,-6.2,1.5,1.2,.5);raHeu(R,-4.9,-10.9,.75)}raRand(R,12,5)}

/* ---------- Sattlerei: offene Werkstatt zum Hineingehen, Sättel auf Böcken, Stiefel, Gürtel, Zaumzeug, Sattlerin punziert ---------- */
function raStiefel(par,x,y,z,s,col,ry){const g=grp(x,y,z,par);g.rotation.y=ry||0;g.scale.setScalar(s);box(.34,.95,.34,col,-.1,.62,0,g,true);box(.72,.24,.32,col,.1,.2,0,g);sph(.17,col,.44,.17,0,g,1.1,.8,.9);box(.2,.14,.28,0x2a1a10,-.18,.04,0,g);box(.76,.05,.3,0x2a1a10,.12,.07,0,g);box(.36,.08,.36,WEF.creme,-.1,1.06,0,g);box(.1,.4,.36,dk(col,1.4),-.1,.7,0,g);return g}
function raZaumzeug(par,x,y,z,col){const g=grp(x,y,z,par);const r=raRing(g,0,-.35,0,.3,col,1);r.scale.y=.45;box(.5,.07,.05,col,0,-.12,.02,g);raRing(g,-.28,-.75,0,.09,WEF.messing,1);raRing(g,.28,-.75,0,.09,WEF.messing,1);[-1,1].forEach(s=>{box(.05,1,.04,col,s*.28,-1.3,0,g).rotation.z=-s*.12});return g}
function ortSattlerei(){const R=rahmen('Sattlerei'),g=R.g;raBoden(R,11,0xd2ac78,[0xdcb888,0xc49a64,0xb89058],24);const W=13,D=6.6,HZ=-3.2,F=D/2+HZ,C=0x9a6a40;
  const h=grp(0,0,HZ,g),fr=grp(0,0,0,h);h.userData.fr=fr;for(let i=0;i<13;i++)box(.96,.1,D,i%2?0xa87848:0x986a3e,-W/2+.5+i,.07,0,h);
  box(W,4.3,.22,C,0,2.2,-D/2,h,true);for(let i=1;i<13;i++)box(.06,4.2,.05,dk(C,.78),-W/2+i,2.2,-D/2-.13,h);[-1,1].forEach(s=>{const q=grp(s*W/2,0,0,h);q.rotation.y=s*Math.PI/2;box(D,4.3,.22,C,0,2.2,0,q,true);for(let i=1;i<7;i++)box(.06,4,.05,dk(C,.78),-D/2+i*.95,2.1,.13,q);weFenster(q,0,2.4,.1,1.5,1.4,WEF.creme);R.linie(s*W/2,F,s*W/2,F-D,.25)});R.linie(-W/2,F-D,W/2,F-D,.25);{const b=deHinten(h,0,-D/2);[-3.8,3.8].forEach(x=>weFenster(b,x,2.5,.1,1.4,1.2,WEF.creme,0xe8dcc0))}
  [-W/2+.1,-3.3,3.3,W/2-.1].forEach(x=>{box(.3,4.3,.3,WEF.creme,x,2.15,D/2,h,true);[-1,1].forEach(s=>{if(Math.abs(x+s)<W/2)box(1,.14,.14,WEF.creme,x+s*.4,3.8,D/2,fr).rotation.z=s*.8});R.k(x,F,.25)});box(W+.4,.4,.36,WEF.creme,0,4.35,D/2,fr,true);deDach(fr,0,4.3,-.1,W,D+1.2,2.3,0x6a5a58,C);
  /* Schild: großer Stiefel und Sattel auf dem Dach */
  {const z=grp(0,6.1,D/2+.35,fr);box(4.6,2.3,.16,WEF.holzD,0,0,0,z,true);box(4.3,2,.2,0x2f5a7a,0,0,0,z);raStiefel(z,-1.2,-.85,.2,1.35,0xa8562c,0);raSattel(z,1,.1,.3,.95,0,0x9a5c30);[-1.6,1.6].forEach(x=>box(.2,1.4,.2,WEF.holzD,x,-1.5,-.1,z))}weInnen(R,h,0,HZ,0,W,D);
  /* links: Punziertisch der Sattlerin */
  {const q=grp(-4.1,0,HZ+.6,g);box(3.2,.2,1.4,0x8a5a34,0,1.35,0,q,true);[[-1.4,-.5],[1.4,-.5],[-1.4,.5],[1.4,.5]].forEach(p=>box(.2,1.3,.2,WEF.holzD,p[0],.7,p[1],q));box(1.5,.07,.95,0xd09a60,-.2,1.49,.1,q);/* Blütenmuster im Leder */[[-.55,.1],[.15,.1]].forEach(p=>{for(let i=0;i<5;i++)sph(.12,0x8a5024,-.0+p[0]+Math.cos(i*1.257)*.15,1.53,p[1]+Math.sin(i*1.257)*.15,q,1,.25,1);sph(.07,0xf0c880,p[0],1.55,p[1],q,1,.4,1)});[-.28,.48].forEach(z=>box(1.4,.03,.05,0x8a5024,-.2,1.54,z,q));for(let i=0;i<5;i++)cyl(.04,.4,[WEF.eisen,WEF.messing][i%2],.9+i*.13,1.6,-.4,q);box(.8,.2,.2,WEF.holzD,1.15,1.5,-.4,q);cyl(.16,.2,0xd8a030,1.2,1.55,.3,q);
    const m=weMensch(-.2,-1.05,0,5,{frau:true,hose:1,hut:0,haube:0,haut:0xd8a07a,hr:0x1a1410,j:0xb8443a,st:'dutt'},q);box(.8,1.1,.06,0x6a3e20,0,1.05,.32,m.g);const f=weHand(m,'ar',a=>{cyl(.04,.6,WEF.holzH,0,-.05,.1,a).rotation.x=1.2;const k=cyl(.14,.36,0xe0c890,0,.1,.38,a)});bewegt(m.ar,t=>{const z=t*1.4%1;m.ar.rotation.x=-1.25-(z<.7?Math.sin(z/.7*Math.PI)*.55:0)+Math.sin(t*2)*.01});weHand(m,'al',a=>{cyl(.035,.5,WEF.eisen,0,-.1,.1,a)},1.15);R.kasten(-4.1,HZ+.6,3.3,1.5,0);R.k(-4.3,HZ-.45,.6)}
  /* Mitte hinten: Nähbank (Sattlerross) mit Lehrling */
  {const q=grp(.4,0,HZ-1.9,g);box(2.6,.2,.6,WEF.holz,0,.85,0,q,true);[[-1,-.2],[1,-.2],[-1,.2],[1,.2]].forEach(p=>deStab(q,[p[0]*1.15,0,p[1]*2],[p[0],.85,p[1]],.06,WEF.holzD));[-1,1].forEach(s=>{box(.1,1.2,.4,WEF.holzH,.85+s*.1,1.5,0,q).rotation.z=s*.06});box(.06,.7,.6,0x9a5c30,.85,2.2,0,q);const m=weMensch(-.5,0,Math.PI/2,12,{sitzt:1,y:.95,frau:false,haut:0x553624,hr:0x1a1410,hut:0,weste:1},q);armSchwung(m,'ar',1.35,.25,3,0);m.al.rotation.x=-1.4;const n=grp(.85,2.3,.2,q),l=raStrick(n,WEF.creme);bewegt(n,t=>{l([0,0,0],[-.7-Math.sin(t*3)*.15,.1+Math.sin(t*3)*.3,.15])});R.kasten(.4,HZ-1.9,2.8,1,0)}
  /* rechts: drei Sättel auf Böcken */
  [[3.5,-1.4,0x9a5c30],[5.3,-1.4,0x4a2c1a],[5.3,-4,0xb8743c]].forEach((p,i)=>{raBock(g,p[0],p[1],-Math.PI/2,1.5);raSattel(g,p[0],1.72,p[1],1,-Math.PI/2,p[2],1);R.kasten(p[0],p[1],1.4,1.7,0)});
  /* Rückwand: Zaumzeug, Gürtel, Werkzeug, Stiefelregal, Lederrollen */
  for(let i=0;i<4;i++){cyl(.05,.3,WEF.eisen,-5.6+i*.85,3.5,-D/2+.22,h).rotation.x=Math.PI/2;raZaumzeug(h,-5.6+i*.85,3.5,-D/2+.3,[0x7a4a26,0x3a2418,0xa8683a,0x8a3a2a][i])}for(let i=0;i<6;i++){box(.13,1.7,.05,[0x3a2418,0xa8683a,0x8a3a2a,0x7a4a26,0xd09a60,0x2a3a5a][i],-1.9+i*.32,2.7,-D/2+.16,h);box(.2,.2,.07,WEF.messing,-1.9+i*.32,3.55,-D/2+.18,h)}box(2,.08,.1,WEF.holzD,-1.1,3.72,-D/2+.16,h);
  {const q=grp(3.4,0,-D/2+.45,h);[.5,1.6,2.7].forEach((y,j)=>{box(3,.1,.7,WEF.holzH,0,y,0,q,true);for(let i=0;i<4;i++)raStiefel(q,-1.1+i*.75,y+.05,0,.72,[0x7a3a20,0x2a1c16,0xa8683a,0x8a2a2a,0x3a4a6a][(i+j*2)%5],-1.2)});[-1.5,1.5].forEach(x=>box(.12,3.7,.7,WEF.holzD,x,1.9,0,q));R.kasten(3.4,HZ-D/2+.5,3.1,.9,0)}
  [-6,-5.6,-5.8].forEach((x,i)=>{const c=cyl(.2,1.7,[0xd09a60,0x8a4a2a,0xc8b090][i],x,.95,-1.9+(i-1)*.45,h,true)});R.kasten(-5.8,HZ-1.9,.9,1.4,0);
  /* vor der Werkstatt: Haut im Spannrahmen, Stiefelanprobe, Pferd bekommt einen Sattel, Hund */
  {const q=grp(-8.2,0,3.6,g);q.rotation.y=.75;[-1.3,1.3].forEach(x=>box(.16,3,.16,WEF.holzD,x,1.5,0,q,true));[.4,2.9].forEach(y=>box(2.9,.16,.16,WEF.holzD,0,y,0,q));const l=grp(0,1.65,0,q);sph(1,0xc88a50,0,0,0,l,.85,.95,.05);[[-.7,.75],[.7,.75],[-.75,-.75],[.75,-.75]].forEach(p=>{sph(.28,0xc88a50,p[0],p[1],0,l,1,1,.16);deStab(q,[p[0],1.65+p[1],0],[p[0]*1.75,1.65+p[1]*1.55,0],.025,RAF.seil)});bewegt(l,t=>{l.scale.z=1+Math.sin(t*2)*.4});R.kasten(-8.2,3.6,3.1,.5,.75)}
  {weBank(g,-5.2,4.6,.35,3);R.kasten(-5.2,4.6,3.1,.9,.35);const m=weMensch(-5.6,4.8,.35,0,{sitzt:1,y:.67,frau:false,haut:0xf2cfae,hr:0xb87a3a},g);armSchwung(m,'ar',.9,.2,3,0);armSchwung(m,'al',.9,.2,3,0);raStiefel(g,-4.2,0,6.1,.95,0xa8562c,-.8);raStiefel(g,-3.7,0,5.8,.95,0xa8562c,-.8);raStiefel(g,-6.7,0,6,.95,0x2a1c16,-1.4);const k=weR(R,-3.4,7,-2.3,6,{kind:1,frau:true,haut:0xf2cfae,hr:0xb87a3a,hut:1,haube:0,st:'pferd'});raStiefel(k.al,0,-1.5,.2,.6,0xc0392b,-1.57);raStiefel(k.ar,0,-1.5,.2,.6,0xc0392b,-1.57);k.al.rotation.x=k.ar.rotation.x=-.5}
  weBalken(R,9.1,3.6,1.45,2.6);stPferd(R,6.6,4,0,{k:3,halfter:1,vier:{grasen:0}});{const s=grp(6.4,2.95,4,g);box(1.2,.08,1.15,WEB[1],0,-.1,0,s);const p=grp(0,0,0,s);raSattel(p,0,.15,0,.95,0,0xa8683a,1);bewegt(p,t=>{p.position.y=Math.max(0,Math.sin(t*1.1))*.5});const m=weR(R,6.2,5.6,Math.PI,3,{frau:true,hose:1,hut:1,haube:0,haut:0x8c5c3e,hr:0x1a1410});armSchwung(m,'ar',1.75,.15,1.1,0);armSchwung(m,'al',1.75,.15,1.1,0)}
  {const d=hundM(g,0xc89a5a);d.position.set(3.6,0,7.8);d.rotation.y=2.6;leben(d);R.k(3.6,7.8,.7)}weFass(g,-7.4,-.2,.9,0x6a3a1e);R.k(-7.4,-.2,.6);weFass(g,-8.6,-.8,.9,0xa87c4c);R.k(-8.6,-.8,.6);
  /* Hof hinten: Lederhäute über der Stange, Gerbfässer, Holz */
  {const q=grp(0,0,-8.4,g);[-3.4,3.4].forEach(x=>{box(.18,2.6,.18,WEF.holzD,x,1.3,0,q,true);R.k(x,-8.4,.2)});box(7,.14,.14,WEF.holz,0,2.5,0,q,true);for(let i=0;i<5;i++){const t=grp(-2.6+i*1.3,2.55,0,q);[-1,1].forEach(s=>{const b=box(1,1.4+(i%2)*.3,.05,[0xc88a50,0x8a4a2a,0xd8b080,0x6a3a20,0xb87040][i],0,-.7-(i%2)*.15,s*.14,t);b.rotation.x=-s*.06});bewegt(t,z=>{t.rotation.x=Math.sin(z*1.4+i)*.06})}R.linie(-3.4,-8.4,3.4,-8.4,.2)}[[8,-3.4,0xc88a50],[8.4,-1.6,0x8a4a2a]].forEach(p=>{bwRund(g,.95,1.3,0x8a5a34,p[0],.65,p[1],true);[.3,1].forEach(y=>bwRund(g,.99,.1,WEF.eisen,p[0],y,p[1]));bwRund(g,.82,.04,p[2],p[0],1.31,p[1]);R.k(p[0],p[1],1.05)});{const p=R.P(9.2,-.0+6.2);weSaguaro(R.P(-9.6,-3.2)[0],R.P(-9.6,-3.2)[1],.8)}raRand(R,11,1)}

function etappeRA(){[ortRanchhaus,ortKoppel,ortLonghorn,ortLasso,ortReitplatz,ortKuechenwagen,ortSattlerei].forEach(f=>{try{f()}catch(e){console.error('RA '+f.name,e)}})}
/* ---------- Teil st.js ---------- */
/* ==================== Gebiet Westernstadt (10 Orte, Kürzel st) ==================== */
/* Lokale Koordinaten je Ort: +z zeigt zur Straße. Schaufassade etwa bei z 3,6, davor Gehweg aus Brettern; hinter dem Haus ein Hof. Schilder zeigen Bilder statt Wörter. */
function stPferd(R,x,z,ry,o){const p=wePferd(R.g,o);p.position.set(x,0,z);p.rotation.y=ry;leben(p);R.kasten(x+Math.cos(ry)*.4,z-Math.sin(ry)*.4,4,1.3,ry);return p}
function stBoden(R,r){R.sch(0,0,r,0xd2ac78,.05);R.sch(0,-5,r*.55,0xc49c68,.08);for(let i=0;i<26;i++){const a=i*2.4,q=Math.sqrt(i/26)*(r-.8);R.i('rund',Math.cos(a)*q,.085,Math.sin(a)*q,.7+(i%3)*.25,.03,.5,[0xdcb888,0xc8a06c,0xbf9660][i%3],i)}}
function stRand(R,r){for(let i=0;i<24;i++){const a=i/24*6.283+.13,q=r-.2+(i*7%5)*.22,x=Math.cos(a)*q,z=Math.sin(a)*q;if(z>r*.28)continue;const p=R.P(x,z);if(wegAbstand(p[0],p[1])<.8)continue;if(i%4===0)weSalbei(p[0],p[1],.8);else if(i%4===2)weFeige(p[0],p[1],.75);else{svGras(p[0],p[1],1.3);svGras(p[0]+.6,p[1]+.3,1.1)}}}
/* Schild-Tafel an der Fassade: Holzrahmen, darauf ein Bild */
function stTafel(g,w,h,col){box(w+.3,h+.3,.12,WEF.holzD,0,0,0,g,true);box(w,h,.16,col||WEF.creme,0,0,.02,g);return grp(0,0,.14,g)}
function stStern(par,x,y,z,r,col){const s=bwGeo('stStern',()=>{const q=new THREE.Shape();for(let i=0;i<10;i++){const a=i*.6283+Math.PI/2,l=i%2?.45:1;i?q.lineTo(Math.cos(a)*l,Math.sin(a)*l):q.moveTo(Math.cos(a)*l,Math.sin(a)*l)}q.closePath();return new THREE.ExtrudeGeometry(q,{depth:.2,bevelEnabled:false})});const m=mesh(s,col||WEF.messing,x,y,z,r,r,r,par);for(let i=0;i<5;i++){const a=i*1.2566+Math.PI/2;sph(r*.13,col||WEF.messing,x+Math.cos(a)*r,y+Math.sin(a)*r,z+r*.1,par)}return m}
/* Hof hinter dem Haus: Wäscheleine, Holzstoß, Wasserpumpe, kleines Häuschen, Hühner */
function stHof(R,k){const g=R.g;
  if(k%3!==1){[-4.4,.6].forEach(x=>{cyl(.1,2.8,WEF.holzD,x,1.4,-7.6,g,true);box(.1,.1,1.2,WEF.holzD,x,2.7,-7.6,g);R.k(x,-7.6,.2)});[-.5,.5].forEach(q=>box(5,.03,.03,0xe8e0d0,-1.9,2.72,-7.6+q,g));for(let i=0;i<6;i++){const t=grp(-4+i*.85,2.7,-7.1-(i%2),g);box(.66,.9+(i%3)*.3,.05,[0xf6f2ea,0xb84a3a,0x6a90b8,0xf0d890,0xf6f2ea,0x8ab08a][(i+k)%6],0,-.5-(i%3)*.15,0,t);bewegt(t,q=>{t.rotation.x=Math.sin(q*1.6+i)*.16})}}
  {const x=4.8,z=-5.4;for(let i=0;i<14;i++){const c=cyl(.2,1.7,[0x9a6a3e,0xb0804e,0x8a5c34][i%3],x-1.2+(i%5)*.44+(Math.floor(i/5)%2)*.2,.22+Math.floor(i/5)*.37,z,g,true);c.rotation.x=Math.PI/2}R.kasten(x-.2,z,2.8,1.9,0)}
  if(k%2===0){const q=grp(-6.6,0,-5.6,g);box(1.8,2.9,1.8,WEF.holz,0,1.45,0,q,true);for(let i=0;i<4;i++)box(.04,2.9,1.84,WEF.holzD,-.9+i*.6,1.45,0,q);box(1.2,2.3,.1,0x8a5c34,0,1.2,.93,q);cyl(.18,.12,0x3a2418,0,2,.98,q).rotation.x=Math.PI/2;const d=box(2.3,.14,2.4,0x6a5a50,0,3.05,0,q,true);d.rotation.x=.14;R.kasten(-6.6,-5.6,1.9,1.9,0)}
  else{const q=grp(-5.8,0,-5.4,g);cyl(1,.5,0x9a8a78,0,.25,0,q,true);cyl(.16,1.9,WEF.eisen,0,1.3,0,q,true);const h=grp(0,2,0,q);const s=box(1.3,.1,.1,WEF.eisen,-.6,.1,0,h);const a=box(.6,.12,.12,WEF.eisen,.4,1.6,0,q);cyl(.07,.3,WEF.eisen,.66,1.45,0,q);bewegt(h,t=>{h.rotation.z=Math.sin(t*2)*.25});eimer(.75,0,0x8a8a90,q);R.k(-5.8,-5.4,1.1)}
  for(let i=0;i<3;i++){const h=henneM(g);h.position.set(1.6+i*1.1,0,-8.6+(i%2)*.8);h.rotation.y=i*2;leben(h)}}

/* ---------- Sheriff-Büro: großer Stern, Sheriffin, Brett mit Bildern verlorener Dinge, Fundkiste, Pferde am Balken ---------- */
function ortSheriff(){const R=rahmen('Sheriff-Büro'),g=R.g;stBoden(R,11);
  const h=weHausR(R,0,.4,0,{w:9.6,d:6.4,wand:0xb88a54,front:0xc89a5e,rand:0xf4ead2,dach:0x6a5448,tuer:0x2f5a7a,form:'stufe',zy:.35,zeichen:z=>{const q=stTafel(z,3,2.3,0x2f5a7a);stStern(q,0,-.02,0,.95)}});
  /* Anbau mit vergittertem Fenster, oben weht eine Fahne */
  cyl(.07,3.4,WEF.creme,3.6,8.2,2.4,h,true);{const f=grp(3.6,9.3,2.4,h);box(1.8,1,.04,0x2f5a7a,.9,0,0,f);stStern(f,.9,0,.03,.36);bewegt(f,t=>{f.rotation.y=Math.sin(t*1.4)*.35})}
  const m=weR(R,2.4,7.4,.1,3,{frau:true,hose:1,hut:1,haube:0,weste:0x5a4030,j:0xd8c8a0});stStern(m.g,.22,1.45,.24,.17);armSchwung(m,'ar',2.4,.35,3,0);
  /* Brett mit Bildern: Wer hat das gesehen? Katze, Hut, Stiefel, Hund */
  {const q=grp(-3.6,0,7.3,g);q.rotation.y=.3;[-1.5,1.5].forEach(x=>cyl(.1,3.3,WEF.holzD,x,1.65,0,q,true));box(3.4,2.1,.14,WEF.holz,0,2.1,0,q,true);box(3.8,.14,.5,0x6a5448,0,3.35,0,q);[[-1.1,2.55],[0,2.6],[1.1,2.5],[-.6,1.55],[.6,1.6]].forEach((p,i)=>{const b=grp(p[0],p[1],.1,q);b.rotation.z=(i%3-1)*.06;box(.85,.82,.03,0xf2e6c4,0,0,0,b);sph(.05,0xc0392b,0,.34,.03,b);
      if(i===0){sph(.2,0xe08a3a,0,-.04,.03,b,1,1,.3);[-1,1].forEach(s=>cone(.07,.14,0xe08a3a,s*.12,.14,.03,b));[-1,1].forEach(s=>sph(.03,0x1b1b1b,s*.07,0,.09,b))}else if(i===1){sph(.28,0x7a5230,0,-.1,.03,b,1,.2,.3);sph(.16,0x7a5230,0,.03,.03,b,1,1,.3)}else if(i===2){box(.14,.4,.05,0x5a3420,-.06,.02,.03,b);box(.3,.12,.05,0x5a3420,.03,-.17,.03,b)}else if(i===3){sph(.2,0x8a6a4a,0,-.02,.03,b,1,.9,.3);[-1,1].forEach(s=>sph(.08,0x5a4028,s*.19,-.02,.04,b,.7,1.4,.4))}else{const r=new THREE.Mesh(bwGeo('weBrill',()=>new THREE.TorusGeometry(.1,.025,5,12)),mat(0x2a2a2e));r.position.set(-.13,0,.04);b.add(r);const r2=r.clone();r2.position.x=.13;b.add(r2)}});const w=R.P(-3.6,7.3);R.kasten(-3.6,7.3,3.4,.4,.3)}
  weR(R,-3.2,9.3,Math.PI+.2,6,{kind:1});weR(R,-4.8,8.9,Math.PI-.4,9,{kind:1});
  /* Bank mit schlafendem Hilfssheriff, Hund, Fundkiste */
  weBank(h,-3,4.1,0,2.6);{const s=weMensch(-3.3,4.1,0,12,{sitzt:1,y:.75,hut:1,frau:false,weste:1},h);s.kopf.rotation.x=.45;s.al.rotation.x=s.ar.rotation.x=-.6}R.kasten(-3,4.4,2.7,.9,0);
  {const d=hundM(g,0xc89a5a);d.position.set(4.4,0,7.9);d.rotation.y=-2.4;leben(d);R.k(4.4,7.9,.7)}
  {const q=weKiste(h,3.4,.15,4,1.5,0);sph(.26,0xd84a3a,-.3,1.3,0,q);const u=cyl(.05,1.3,0x3a3a42,.2,1.5,.1,q);u.rotation.z=.4;sph(.3,0x2f6f9f,.3,1.2,-.2,q,1,.6,.8);box(.4,.5,.2,0x8a5a3a,.05,1.35,-.25,q);R.k(3.4,4.4,1)}
  weBalken(R,7.2,6.4,0,3.4);weTrog(R,7.2,7.5,0);stPferd(R,6.6,3.6,-1.45,{k:0,sattel:1});stPferd(R,8.6,3.4,-1.7,{k:3,sattel:1});
  stHof(R,0);stRand(R,11)}

/* ---------- Gemischtwarenladen: Waren vor der Tür, Körbe, Stoffe, Waage, Lieferwagen ---------- */
function ortLaden(){const R=rahmen('Gemischtwarenladen'),g=R.g;stBoden(R,11);
  const h=weHausR(R,-.8,.4,0,{w:10.4,d:6.4,wand:0x7fa08a,front:0x8fb29a,rand:0xf4ead2,dach:0x5a5650,vdach:0xb8443a,tuer:0xb8443a,form:'bogen',vorhang:0xf4d890,zeichen:z=>{const q=stTafel(z,4.4,1.9,0xb8443a);/* Waage zwischen Apfel und Brot */box(.1,1.2,.08,WEF.messing,0,0,.03,q);box(2,.08,.08,WEF.messing,0,.5,.03,q);[-1,1].forEach(s=>{box(.03,.55,.04,WEF.messing,s*.95,.22,.04,q);cyl(.42,.08,WEF.messing,s*.95,-.08,.08,q)});sph(.28,0xe05a3a,-.95,.2,.12,q);sph(.34,0xd89a50,.95,.14,.12,q,1.3,.7,.8)}});
  /* gestreiftes Tuch an der Vordachkante */
  for(let i=0;i<12;i++)box(.86,.5,.06,i%2?0xf4ead2:0xb8443a,-4.75+i*.86,3.9,5.9,h);
  /* Auslagen auf dem Gehweg: Stufenregal mit Obst, Fässer, Säcke, Besen, Stoffballen, Bonbongläser */
  [-1,1].forEach(s=>{const q=grp(s*3.5,.15,4.1,h);[0,1,2].forEach(i=>{box(2.8,.5+i*.5,.6,WEF.holz,0,.25+i*.25,.7-i*.5,q,true);for(let j=0;j<4;j++){const x=-1.02+j*.68,y=.6+i*.5,z=.7-i*.5;box(.6,.2,.5,WEF.holzH,x,y,z,q);const c=s<0?[0xd8402e,0xe8a030,0x7ab04a,0xc85a8a][(i+j)%4]:[0xd8b060,0x9a6a3a,0xe8e0c8,0xb8683a][(i+j)%4];for(let k=0;k<4;k++)sph(.14,c,x-.15+(k%2)*.3,y+.14,z-.1+(k>>1)*.22,q)}})});R.kasten(-4.3,5.1,3,1.8,0);R.kasten(2.7,5.1,3,1.8,0);
  const m=weR(R,-.2,5.4,0,2,{haube:0,hut:0,frau:false,j:0xf4ead2});box(.8,1,.06,0x4a7a5a,0,.95,.42,m.g);armSchwung(m,'ar',1.4,.35,2,1);
  weR(R,-2.6,7.6,2.6,7,{});{const k=weR(R,1.8,7.5,-2.8,4,{kind:1});armSchwung(k,'al',1.8,.25,2,0)}
  {const t=tischL(g,5.6,7.6,2.4,1.1,WEF.holz,-.3);for(let i=0;i<5;i++){cyl(.17,.46,0xe8f0f0,-.9+i*.45,1.24,0,t);for(let j=0;j<3;j++)sph(.09,[0xe0407a,0xf2c030,0x4a9ad0,0x7ac04a,0xf07030][(i+j)%5],-.94+i*.45+j*.05,1.12+j*.13,.04,t);cyl(.1,.06,0xb8443a,-.9+i*.45,1.5,0,t)}R.kasten(5.6,7.6,2.5,1.2,-.3)}
  {const q=grp(6.2,0,4.6,g);[[0,0,0x3a6a9a],[.7,.1,0xb8443a],[1.4,-.1,0xd8a030],[.3,.8,0x6a4a8a],[1,.85,0x4a8a5a]].forEach(p=>{const c=cyl(.28,1.9,p[2],p[0],.95,p[1],q,true);c.rotation.x=.06;cyl(.1,2,WEF.holzH,p[0],.98,p[1],q)});box(2.6,.5,1.7,WEF.holz,.7,.25,.4,q);R.kasten(6.9,5,2.6,1.7,0)}
  [[-7.6,6.2,0xe8d8a8],[-8.6,5.4,0x6a3a1e],[-7.4,4.8,0x9ac04a]].forEach(p=>{weFass(g,p[0],p[1],.85,p[2]);R.k(p[0],p[1],.6)});for(let i=0;i<5;i++){sph(.5,[0xd8c49a,0xc8b080][i%2],-8.9+(i%3)*.9,.5+Math.floor(i/3)*.7,2.9+(i%2)*.2,g,.95,1.05,.75)}R.kasten(-8,3,2.8,1.2,0);
  /* Lieferwagen mit Kisten, Pferd davor */
  {const q=grp(6.6,0,-.6,g);q.rotation.y=-1.57;box(3.6,.6,1.8,0x4a7a5a,0,1.3,0,q,true);[[1.2,1],[1.2,-1],[-1.2,1],[-1.2,-1]].forEach(p=>weRad(q,p[0],.8,p[1]*1.05,.8,0xd8a030));[[-1,.5],[-.1,-.4],[.8,.4],[-.2,.45]].forEach((p,i)=>weKiste(q,p[0],1.6+(i===3?.0:0),p[1]*.8,.8,i));R.kasten(6.6,-.6,3.8,2.2,-1.57)}
  stHof(R,1);stRand(R,11)}

/* ---------- Limonaden-Saloon zum Hineingehen: Pendeltüren, lange Theke, Klavier, Bühne, Tische mit Limonade ---------- */
function stGlas(par,x,y,z,col,s){s=s||1;cyl(.13*s,.4*s,col,x,y+.2*s,z,par);cyl(.14*s,.04*s,0xf6fafa,x,y+.42*s,z,par);const h=cyl(.02*s,.5*s,0xd8402e,x+.04*s,y+.45*s,z,par);h.rotation.z=-.25}
function ortSaloon(){const R=rahmen('Limonaden-Saloon'),g=R.g;stBoden(R,13);const W=14,D=10.4,HZ=-.8,F=D/2+HZ;
  const h=weHausR(R,0,HZ,0,{w:W,d:D,h:4.4,wand:0xa8573e,front:0xc46a4a,rand:0xf4e2b0,dach:0x5a4a44,og:1,nog:4,kopfH:2.4,balkon:1,offen:4.2,fenster:2,form:'bogen',zy:.2,vorhang:0xf2d060,zeichen:z=>{const q=stTafel(z,3.4,2.5,0x2a6a70);/* Riesenglas Limonade mit Zitrone */const c=cyl(.62,1.5,0xf7e070,0,-.1,.25,q);cyl(.64,.1,0xfdf6d8,0,.66,.25,q);const s=cyl(.06,1.5,0xd8402e,.2,.9,.25,q);s.rotation.z=-.3;const zt=cyl(.5,.12,0xf2cc30,-.7,.6,.4,q);zt.rotation.x=Math.PI/2;const zi=cyl(.4,.14,0xfdf0a0,-.7,.6,.4,q);zi.rotation.x=Math.PI/2;[-1,1].forEach(a=>stStern(q,a*1.3,-.6,0,.24))}});
  weInnen(R,h,0,HZ,0,W,D);
  /* Boden, Pendeltüren */
  for(let i=0;i<14;i++)box(.96,.1,D-.3,i%2?0xa87848:0x986a3e,-W/2+.5+i,.06,HZ,g);
  [-1,1].forEach(s=>{const p=grp(s*2.05,0,F,g);for(let i=0;i<4;i++)box(1.7,.16,.08,i%2?WEF.holzH:WEF.holz,-s*.9,1.3+i*.32,0,p);[0,-s*1.75].forEach(x=>box(.14,1.5,.12,WEF.holzD,x,1.75,0,p));bewegt(p,t=>{p.rotation.y=s*(1.15+Math.sin(t*1.7)*.22)})});
  /* Theke links, Regal mit bunten Flaschen, Wirtin */
  {const q=grp(-4.7,0,HZ-.2,g);box(1,1.5,6.6,0x7a4426,0,.85,0,q,true);box(1.3,.14,6.9,0xc89a62,0,1.65,0,q,true);for(let i=0;i<6;i++)box(.06,1.1,.8,0x9a5c34,.52,.85,-2.75+i*1.1,q);for(let i=0;i<9;i++)stGlas(q,(i%2)*.4-.2,1.72,-2.9+i*.72,[0xf7e070,0xf2909a,0xa8d870,0xf0a040][i%4],1);
    R.kasten(-4.7,HZ-.2,1.3,6.9,0);[1.8,2.7,3.6].forEach((y,j)=>{box(.5,.1,6.4,WEF.holzD,-1.95,y,0,q);for(let i=0;i<10;i++)cyl(.13,.5,[0xe05a4a,0xf2c030,0x7ac04a,0x4a9ad0,0xf08a3a][(i+j)%5],-1.95,y+.3,-2.9+i*.64,q)});[-3.2,3.2].forEach(z=>box(.5,4,.14,WEF.holzD,-1.95,2,z,q));
    const m=weMensch(-1.05,.2,Math.PI/2,1,{haube:0,haut:0x8c5c3e,hr:0x1a1410,rock:0x8a3a4a,j:0xf4ead2},q);armSchwung(m,'ar',1.3,.3,2.2,0);[-2.2,0,2.2].forEach((z,i)=>{hocker(q,1.35,z,1);R.k(-3.35,HZ-.2+z,.4);const k=weMensch(1.35,z,-Math.PI/2,i*3+3,{kind:i!==1,sitzt:1,y:1.05},q);if(i!==2)k.ar.rotation.x=-1.4})}
  /* Klavier und kleine Bühne hinten rechts */
  {const b=grp(3.4,0,HZ-3.4,g);box(6.4,.5,3,0x8a5430,0,.25,0,b,true);box(6.5,.12,3.1,WEF.holzH,0,.54,0,b);[-1,1].forEach(s=>{const v=box(.5,3.2,.3,0xa82a3a,s*3,2.2,-1.1,b)});box(6.4,.7,.3,0xa82a3a,0,3.7,-1.1,b);const p=grp(-1.7,.6,-.4,b);box(2.2,1.9,.8,0x4a2818,0,.95,0,p,true);box(2.1,.14,.6,0x4a2818,0,1.05,.6,p);for(let i=0;i<12;i++)box(.14,.05,.45,0xfaf6ea,-.88+i*.16,1.14,.62,p);for(let i=0;i<8;i++)box(.07,.07,.26,0x1b1b1b,-.8+i*.22,1.17,.5,p);const s=weMensch(-1.7,1.2,Math.PI,4,{sitzt:1,y:1.15,hut:1,frau:false,weste:1},b);armSchwung(s,'ar',1.3,.16,8,0);armSchwung(s,'al',1.3,.16,7,2);
    const t=weMensch(1.4,0,0,5,{haube:0,hut:0,rock:0xd8a030,haut:0x6a4430},b);t.g.position.y=.6;armSchwung(t,'ar',1.8,.5,2,0);armSchwung(t,'al',1.2,.5,2,2);R.kasten(3.4,HZ-3.4,6.4,3,0)}
  /* Tische mit Gästen */
  [[2.6,1],[5,2.4]].forEach((p,j)=>{const q=grp(p[0],0,p[1]+HZ,g);cyl(.95,.12,0xc89a62,0,1.15,0,q,true);cyl(.14,1.1,WEF.holzD,0,.6,0,q);cyl(.5,.08,WEF.holzD,0,.12,0,q);[0,1,2].forEach(i=>{const a=i*2.1+j;stGlas(q,Math.cos(a)*.5,1.2,Math.sin(a)*.5,[0xf7e070,0xf2909a,0xa8d870][i]);hocker(q,Math.cos(a)*1.5,Math.sin(a)*1.5,.7);const k=weMensch(Math.cos(a)*1.5,Math.sin(a)*1.5,-a-Math.PI/2,i*2+j*5,{kind:i===1,sitzt:1,y:.75},q);if(i===0)armSchwung(k,'ar',1.6,.25,2,j)});R.k(p[0],p[1]+HZ,1.9)});
  /* Kronleuchter aus einem Wagenrad, Bilder an der Wand */
  {const q=grp(1,4,HZ+.6,h.userData.fr);q.position.set(1,4,.6);const r=weRad(q,0,0,0,1.2);r.rotation.x=Math.PI/2;for(let i=0;i<6;i++)foLeucht(q,gSph,0xffe6a0,Math.cos(i*1.05)*1.2,.2,Math.sin(i*1.05)*1.2,.12,.2,.12)}
  /* oben auf dem Balkon und vor der Tür */
  [[-4.6,0,0],[4.2,.2,5]].forEach(p=>{const m=weMensch(p[0],6.6,p[1],p[2]+2,{},h.userData.fr);m.g.position.y=4.65;armSchwung(m,'ar',2.3,.4,3,p[0])});
  weSchaukel(h,-5,6.6,.1,10).position.y=.15;R.k(-5,5.8,1);{const q=tischL(g,5.2,5.6,1.6,1);for(let i=0;i<3;i++)stGlas(q,-.5+i*.5,1.02,0,[0xf7e070,0xf2909a,0xa8d870][i]);box(1.3,.08,.5,0xf2cc30,0,1.02,.3,q);R.kasten(5.2,5.6,1.7,1.1,0)}
  weBalken(R,-8.6,7.2,0,4);stPferd(R,-9.6,4.2,-1.5,{k:4,sattel:1});stPferd(R,-7.9,4.4,-1.7,{k:1,sattel:1});weTrog(R,-8.8,8.4,0);
  [[8.4,5.2],[9.3,4.4],[8.6,3.6]].forEach((p,i)=>{weFass(g,p[0],p[1],.9,[0xf2cc30,0xf7e070,0x78b0c8][i]);R.k(p[0],p[1],.6)});for(let i=0;i<7;i++)sph(.16,0xf2cc30,8.3+(i%3)*.18,1.28,5.1+(i%2)*.2,g);
  for(let i=0;i<5;i++){weKiste(g,-5+(i%3)*1.2,Math.floor(i/3)*.9,-8.4,1.1,i*.1)}R.kasten(-3.8,-8.4,3.8,1.2,0);weFass(g,2,-8.3,1);weFass(g,3.2,-8.5,1);R.kasten(2.6,-8.4,2.4,1.2,0);stRand(R,13)}

/* ---------- Hotel mit Balkon: zwei Stockwerke, Gäste, Koffer, Schaukelstühle, Kutsche ---------- */
function stKoffer(par,x,y,z,s,col,ry){const g=grp(x,y,z,par);g.rotation.y=ry||0;box(s,s*.66,s*.4,col,0,s*.33,0,g,true);[-.28,.28].forEach(q=>box(s*.1,s*.68,s*.43,0x3a2418,q*s,s*.33,0,g));box(s*.3,s*.08,s*.08,0x3a2418,0,s*.72,0,g);return g}
function ortHotel(){const R=rahmen('Hotel mit Balkon'),g=R.g;stBoden(R,13);
  const h=weHausR(R,-.6,-.4,0,{w:14,d:8,h:4.4,wand:0xe0cfa4,front:0xf0e0b8,rand:0x5a8098,dach:0x5a6470,tuer:0x8a3a2e,og:1,nog:5,fenster:4,balkon:1,form:'giebel',vorhang:0xb8443a,zy:.1,zeichen:z=>{const q=stTafel(z,4,1.8,0x5a8098);/* Bett mit Kissen und Mond */box(2.2,.3,.1,0xf4ead2,-.2,-.35,.04,q);box(.16,1,.12,WEF.holzD,-1.35,-.2,.04,q);box(.14,.7,.12,WEF.holzD,.95,-.35,.04,q);sph(.3,0xfffdf4,-.95,-.1,.08,q,1.1,.6,.4);sph(.6,0xc0392b,.1,-.2,.04,q,1.2,.4,.2);sph(.34,0xf2d060,1.45,.35,.04,q,1,1,.3);sph(.3,0x5a8098,1.6,.45,.1,q,1,1,.3)}});
  [[-5,0],[-1.6,.1],[2,-.1],[5.4,.2]].forEach((p,i)=>{const m=weMensch(p[0],5.4,p[1],i*3+1,{kind:i===2},h);m.g.position.y=4.65;if(i!==1)armSchwung(m,i%2?'al':'ar',2.3,.4,2.6+i*.3,i)});
  for(let i=0;i<4;i++){const q=grp(-5+i*3.4,5.6,6.5,h);box(1.5,.3,.4,WEF.holz,0,0,0,q);for(let j=0;j<5;j++)sph(.18,[0xd8407a,0xf2c030,0xe8603a][(i+j)%3],-.55+j*.28,.25,0,q)}
  weSchaukel(h,-4.6,5.3,.1,6,{frau:true}).position.y=.15;weSchaukel(h,-2.8,5.3,-.1,9,{frau:false}).position.y=.15;R.kasten(-4.3,4.9,3.6,1.6,0);
  {const b=grp(3.4,0,4.9,g);stKoffer(b,0,.15,0,1.5,0x8a5230);stKoffer(b,.1,1.15,0,1.2,0x3a6a8a,.2);stKoffer(b,1.5,.15,.1,1.2,0xa8443a,-.2);cyl(.45,.5,0xd8c090,1.5,1.25,.1,b);R.kasten(4.1,4.9,3,1,0)}
  {const p=weR(R,1.9,7.6,1.2,2,{frau:false,hut:0,j:0xa82a3a,h:0x2a2a3a,tuch:0});cyl(.36,.3,0xa82a3a,0,.48,0,p.kopf);cyl(.38,.06,WEF.messing,0,.36,0,p.kopf);[p.al,p.ar].forEach((a,i)=>{a.rotation.x=-.3;stKoffer(a,0,-1.5,.1,.9,[0x8a5230,0x4a7a5a][i],1.57)})}
  weR(R,3.6,8.6,-1.4,11,{haube:1});weR(R,4.7,9,-1.6,4,{kind:1});
  /* Kutsche der Gäste */
  {const q=grp(-7,0,9,g);q.rotation.y=.25;const k=weKutsche(q,{pferde:0,kutscher:0,col:0x2f6a5a,leute:0});k.scale.setScalar(.74);R.kasten(-7,9,3.6,2.2,.25)}
  weBalken(R,8,6.6,0,3);stPferd(R,8.4,3.8,-1.6,{k:2,sattel:1});
  [[9,8.4],[-10.4,5.4]].forEach((p,i)=>{const q=R.P(p[0],p[1]);wePappel(q[0],q[1],.7)});stHof(R,2);stHof2(R);stRand(R,13)}
function stHof2(R){const g=R.g;const q=grp(7.6,0,-6.4,g);for(let i=0;i<3;i++)for(let j=0;j<4;j++){sph(.36,[0x7ab04a,0x5a9a4a,0x8ab85a][(i+j)%3],i*1.2,.25,j*1.1-1.6,q,1,.8,1);if((i+j)%2)sph(.14,0xd8402e,i*1.2+.2,.5,j*1.1-1.5,q)}box(4,.08,5,0x7a5232,1.2,.1,0,q)}

/* ---------- Bank mit Tresor zum Hineingehen: Ziegel, Säulen, runde Tresortür, Schalter, Münzen ---------- */
function ortBank(){const R=rahmen('Bank mit Tresor'),g=R.g;stBoden(R,11);const W=11,D=8.4,HZ=-.6,F=D/2+HZ;
  const h=weHausR(R,0,HZ,0,{w:W,d:D,h:4.6,wand:0xa05040,front:0xb05c48,rand:0xf0e6d0,dach:0x5a5450,offen:4,fenster:2,form:'giebel',veranda:0,zeichen:z=>{const q=stTafel(z,3.6,1.7,0x3a5a4a);const m=cyl(.66,.14,WEF.messing,0,0,.06,q);m.rotation.x=Math.PI/2;const m2=cyl(.52,.18,0xf0c860,0,0,.06,q);m2.rotation.x=Math.PI/2;stStern(q,0,0,.1,.34,WEF.messing);[-1,1].forEach(s=>{const c=cyl(.34,.12,0xc8c8cc,s*1.25,0,.06,q);c.rotation.x=Math.PI/2})}});
  weInnen(R,h,0,HZ,0,W,D);const fr=h.userData.fr;
  /* Ziegelfugen und vier helle Säulen mit Vordach */
  for(let i=0;i<14;i++)[-1,1].forEach(s=>box((W-4)/2-.6,.04,.04,0xd8b8a0,s*(2+(W-4)/4),.5+i*.3,F-HZ+.11,fr));
  [-4.6,-2.3,2.3,4.6].forEach(x=>{cyl(.32,4.3,0xf4ecdc,x,2.4,F-HZ+1.5,fr,true);box(.9,.25,.9,0xe8dcc8,x,.2,F-HZ+1.5,fr);box(.9,.25,.9,0xe8dcc8,x,4.6,F-HZ+1.5,fr);R.k(x,F+1.5,.42)});box(W+.4,.4,2.2,0xf0e6d0,0,4.9,F-HZ+.9,fr,true);
  box(W+.6,.12,2.6,0xb8aa98,0,.07,F+1.2,g);for(let i=0;i<8;i++)for(let j=0;j<6;j++)box(1.26,.06,1.26,(i+j)%2?0xd8ccb8:0x8a7a6a,-4.5+i*1.29,.12,HZ-3.3+j*1.3,g);
  /* Tresor: runde Stahltür schwingt auf, dahinter Goldbarren */
  {const q=grp(2.2,0,HZ-D/2+.4,g);box(5,4,.5,0x6a7078,0,2,0,q,true);const r=cyl(1.5,.3,0x2a2c32,0,2,.16,q);r.rotation.x=Math.PI/2;for(let i=0;i<4;i++)for(let j=0;j<4-i;j++)box(.5,.2,.3,[0xf2c840,0xe0b030][(i+j)%2],-.8+j*.54+i*.27,1.0+i*.22,.5,q);
    const t=grp(-1.6,2,.5,q);const s=cyl(1.6,.4,0x9aa2aa,1.6,0,0,t,true);s.rotation.x=Math.PI/2;const s2=cyl(1.3,.46,0x7a828c,1.6,0,0,t);s2.rotation.x=Math.PI/2;for(let i=0;i<8;i++){const a=i*.785;sph(.1,WEF.messing,1.6+Math.cos(a)*1.44,Math.sin(a)*1.44,.22,t)}const w=grp(1.6,0,.36,t);for(let i=0;i<3;i++){const b=box(1.4,.1,.1,WEF.messing,0,0,0,w);b.rotation.z=i*1.05}const o=new THREE.Mesh(bwGeo('stRing',()=>new THREE.TorusGeometry(.62,.07,5,16)),mat(WEF.messing));w.add(o);bewegt(t,z=>{const a=Math.max(0,Math.min(1,Math.sin(z*.5)*1.6+.5));t.rotation.y=-a*1.9;w.rotation.z=(1-a)*6});R.kasten(2.2,HZ-D/2+1,5,1.7,0)}
  /* Schalter mit Gitter, Bankangestellte, Waage, Münzstapel, Kundin mit Kind */
  {const q=grp(-3.4,0,HZ-.4,g);box(1,1.5,4.6,0x6a3e24,0,.85,0,q,true);box(1.3,.12,4.8,0xc89a62,0,1.65,0,q,true);for(let i=0;i<9;i++)if(Math.abs(i-4)>0)cyl(.04,1.5,WEF.messing,-.1,2.4,-2.2+i*.55,q);box(.1,.1,4.6,WEF.messing,-.1,3.15,0,q);const a=weMensch(-1.15,.1,Math.PI/2,1,{haube:0,hut:0,haut:0xe0b088,j:0x3a5a4a},q);armSchwung(a,'ar',1.3,.25,2,0);[-1.4,-.9,.9,1.4].forEach((z,i)=>{for(let j=0;j<3+i%2;j++)cyl(.13,.07,[0xf0c030,0xc8c8cc][i%2],.3,1.75+j*.08,z,q)});R.kasten(-3.4,HZ-.4,1.3,4.8,0)}
  weR(R,-1.7,HZ-.2,-1.5,9,{haube:1});weR(R,-1.6,HZ+1.2,-1.4,12,{kind:1});
  /* draußen: Geldkutsche mit Truhe, Laufburschen, Bänke */
  {const b=grp(7.4,0,5.4,g);b.rotation.y=-1.3;box(3.2,1.3,1.7,0x3a5a4a,0,1.6,0,b,true);box(3.4,.14,1.9,WEF.messing,0,2.28,0,b);[[1,1],[1,-1],[-1,1],[-1,-1]].forEach(p=>weRad(b,p[0],.8,p[1]*1.02,.8,0xd8a030));stStern(b,0,1.6,.87,.4);R.kasten(7.4,5.4,3.4,2.1,-1.3)}
  {const t=weKiste(g,4.6,0,7.6,1.3,.4,0x7a4a26);const d=box(1.35,.1,1.1,0x6a3e20,0,1.35,-.5,t);d.rotation.x=-1;for(let i=0;i<9;i++)sph(.16,0xf2c840,-.4+(i%3)*.4,1.06,-.3+Math.floor(i/3)*.28,t,1,.5,1);R.k(4.6,7.6,1)}
  {const m=weR(R,-4.4,7.4,.3,10,{frau:false,weste:1});armSchwung(m,'al',2.3,.35,2.6,0)}weBank(g,-7.2,4.4,.4,2.8);R.kasten(-7.2,4.4,2.9,.9,.4);weMensch(-7.2,4.4,.4,8,{sitzt:1,y:.67},g);
  stPferd(R,-7.6,.2,-1.2,{k:5,sattel:1});stHof(R,3);stRand(R,11)}

/* ---------- Telegrafenamt: Masten mit Drähten, Morsetaste, Blinklicht kurz und lang, Botin ---------- */
function stMast(R,x,z,h){const g=grp(x,0,z,R.g);cyl(.16,h,WEF.holzD,0,h/2,0,g,true);[h-.6,h-1.5].forEach(y=>{box(2.4,.16,.16,WEF.holz,0,y,0,g);[-1,-.5,.5,1].forEach(q=>sph(.1,0x7ac0b0,q,y+.18,0,g,1,1.4,1))});R.k(x,z,.3);return g}
function ortTelegraf(){const R=rahmen('Telegrafenamt'),g=R.g;stBoden(R,11);
  const h=weHausR(R,-1,.4,0,{w:8.6,d:6.4,wand:0x9a7a9a,front:0xb08ab0,rand:0xf4ead2,dach:0x5a5460,tuer:0x3a5a7a,form:'gerade',zeichen:z=>{const q=stTafel(z,4,1.6,0x3a4a6a);/* Blitz und kurz-lang-Zeichen */mesh(bwGeo('stBlitz',()=>{const b=new THREE.Shape();[[.1,.65],[-.35,-.1],[-.04,-.1],[-.2,-.65],[.36,.14],[.06,.14],[.34,.65]].forEach((p,i)=>i?b.lineTo(p[0],p[1]):b.moveTo(p[0],p[1]));b.closePath();return new THREE.ExtrudeGeometry(b,{depth:.1,bevelEnabled:false})}),0xf8d040,-1.1,0,0,1,1,1,q);[[.1,.16],[.6,.16],[1.15,.5],[.3,.5,1],[.95,.16,1],[1.4,.16,1]].forEach(p=>box(p[1],.16,.06,WEF.creme,p[0],p[2]?-.3:.3,.03,q))}});
  /* Masten quer durch den Ort, Drähte hängen durch */
  const M=[[-9.6,3.2],[5.2,-4.6],[9.6,5.6]].map((p,i)=>{stMast(R,p[0],p[1],9);return p});[[M[0],[-4.6,-1.6]],[[-4.6,-1.6],M[1]],[M[1],M[2]]].forEach(q=>[-1,-.5,.5,1].forEach(o=>{let v=null;for(let i=0;i<=8;i++){const t=i/8,p=[q[0][0]+(q[1][0]-q[0][0])*t+o*.7,8.55-Math.sin(t*Math.PI)*.8,q[0][1]+(q[1][1]-q[0][1])*t];if(v)deStab(g,v,p,.018,0x2a2a2e);v=p}}));{const m=grp(-3.6,0,-2,h);cyl(.14,5,WEF.holzD,0,6.6,0,m,true);box(2.4,.14,.14,WEF.holz,0,8.6,0,m)}
  [[-9.4,9.06,3.2],[-8.8,9.06,3.2],[5.6,9.06,-4.6]].forEach((p,i)=>{const b=grp(p[0],p[1],p[2],g);sph(.18,[0x3a6ab0,0xc84a3a,0x3a6ab0][i],0,0,0,b,1.3,1,.9);sph(.12,[0x3a6ab0,0xc84a3a,0x3a6ab0][i],.2,.16,0,b);cone(.04,.12,0xf0b030,.34,.15,0,b).rotation.z=-1.57;bewegt(b,t=>{b.position.y=p[1]+Math.max(0,Math.sin(t*3+i*2)-.8)})});
  /* großer Morsetisch im Freien: Taste klickt, Lampe blinkt kurz-kurz-kurz, lang-lang-lang, kurz-kurz-kurz */
  {const q=grp(5.4,0,5.4,g);q.rotation.y=-.35;[[-1.7,-1.2],[1.7,-1.2],[-1.7,1.2],[1.7,1.2]].forEach(p=>cyl(.09,3.4,WEF.holzD,p[0],1.7,p[1],q,true));const d=box(4.2,.12,3.2,0x3a5a7a,0,3.45,0,q,true);d.rotation.x=.08;box(3,.12,1.4,WEF.holzH,0,1.1,0,q,true);[-1.2,1.2].forEach(x=>box(.14,1.05,1.2,WEF.holzD,x,.53,0,q));
    box(.9,.12,.5,0x4a2a1a,-.4,1.22,.2,q);const t=grp(-.4,1.4,.2,q);box(.9,.07,.12,WEF.messing,0,0,0,t);cyl(.13,.1,0x1b1b1e,.4,.08,0,t);box(.1,.2,.2,WEF.messing,-.4,1.36,.2,q);const spule=cyl(.22,.5,0xb85a2a,.7,1.42,.1,q);spule.rotation.z=Math.PI/2;cyl(.3,.5,WEF.messing,1.1,1.4,-.35,q);box(.16,.02,1.1,0xfaf6ea,.15,1.18,-.2,q);
    const l=new THREE.Mesh(gSph,foLicht(0xfff070));l.scale.setScalar(.24);l.position.set(0,2.5,-.9);q.add(l);cyl(.12,.3,WEF.messing,0,2.85,-.9,q);const W=[1,0,1,0,1,0,0,0,1,1,1,0,1,1,1,0,1,1,1,0,0,0,1,0,1,0,1,0,0,0,0,0,0,0];bewegt(l,z=>{const a=W[Math.floor(z*4.5)%W.length];l.visible=!!a});bewegt(t,z=>{t.rotation.z=W[Math.floor(z*4.5)%W.length]?-.14:.02});
    hocker(q,-.2,1.5,.75);const m=weMensch(-.2,-1.05,0,3,{frau:true,haube:0,hut:0},q);m.ar.rotation.x=-1.25;m.al.rotation.x=-.9;const k=weMensch(-.3,1.5,Math.PI,9,{kind:1,sitzt:1,y:.8},q);k.ar.rotation.x=-1.3;R.kasten(5.4,5.4,4,3,-.35)}
  /* Botin mit Telegramm läuft los, Reittier wartet */
  {const m=weLaeufer(R,[[-3,7.2],[2.4,7.4],[2.2,8.6],[-3.2,8.4]],1.7,0,7,{frau:true,hose:1,hut:1});const f=grp(0,-.78,.12,m.ar);box(.5,.34,.03,0xfdf6dc,0,-.1,.1,f)}
  weBalken(R,-7.4,6.6,0,3);stPferd(R,-7.6,3.6,-1.55,{k:1,sattel:1});
  {const b=grp(-4,0,5,g);weBank(b,0,0,0,2.4);weMensch(-.5,0,0,5,{sitzt:1,y:.67},b);const z=grp(.5,0,0,b);R.kasten(-4,5,2.5,.9,0)}
  /* Drahtrollen und Ersatzmasten */
  for(let i=0;i<3;i++){const c=cyl(.7,.5,[0xb85a2a,0x8a8a90,0xb85a2a][i],7.6+(i%2)*1.5,.7,-1.6-i*1.1,g,true);c.rotation.z=Math.PI/2;[-1,1].forEach(s=>{const d=cyl(.85,.08,WEF.holz,7.6+(i%2)*1.5+s*.3,.85,-1.6-i*1.1,g);d.rotation.z=Math.PI/2})}R.kasten(8.3,-2.7,3,3.6,0);
  for(let i=0;i<4;i++){const c=cyl(.2,6,WEF.holzD,-6,.22+(i>2?.36:0),-8.6+(i%3)*.42,g,true);c.rotation.z=Math.PI/2}R.kasten(-6,-8.2,6,1.4,0);stHof(R,2);stRand(R,11)}

/* ---------- Arztpraxis mit Apotheke: Mörser, Regal voller Fläschchen, Kräuterbeete, Ärztin, Teddy-Sprechstunde ---------- */
function ortArzt(){const R=rahmen('Arztpraxis mit Apotheke'),g=R.g;stBoden(R,11);
  const h=weHausR(R,-.4,.4,0,{w:9.8,d:6.4,wand:0xdfe6e0,front:0xf2f4ec,rand:0x4a8a88,dach:0x5a7078,tuer:0x4a8a88,form:'giebel',vorhang:0xa8d0c8,zeichen:z=>{const q=stTafel(z,3,1.7,0x4a8a88);/* Mörser mit Stößel und Kräuterblatt */cyl(.5,.1,0xf4ead2,0,-.6,.1,q);mesh(bwGeo('stMoers',()=>new THREE.CylinderGeometry(1,.6,1,12)),0xf4ead2,0,-.1,.2,.62,.8,.3,q);const s=cyl(.09,1.1,0xd8b060,.3,.45,.2,q);s.rotation.z=-.5;sph(.14,0xd8b060,.56,.92,.2,q);[[-.9,.2,.5],[-1.05,-.2,1],[-.75,-.2,0]].forEach(p=>{const l=sph(.26,0x8ac06a,p[0],p[1],.1,q,.5,1.2,.3);l.rotation.z=p[2]})}});
  /* Apothekenregal vor dem Haus */
  {const q=grp(-3.4,0,4.3,g);box(3,3,.3,0x7a5434,0,1.65,-.3,q,true);[.5,1.2,1.9,2.6].forEach((y,j)=>{box(3,.1,.7,WEF.holzH,0,y,0,q);for(let i=0;i<8;i++){const c=[0x8a5a2a,0x4a90b0,0x6aa05a,0xb04a5a,0xe8e0c8][(i*2+j)%5];cyl(.12,.36,c,-1.28+i*.36,y+.24,.05,q);cyl(.06,.12,0xe8d8b0,-1.28+i*.36,y+.46,.05,q)}});R.kasten(-3.4,4.2,3.1,.9,0)}
  /* Ärztin untersucht den Teddy eines Kindes */
  {const q=grp(3,0,6.6,g);box(2.4,.14,1.2,0xf4f0e6,0,1.1,0,q,true);[[-1,-.4],[1,-.4],[-1,.4],[1,.4]].forEach(p=>cyl(.06,1.1,WEF.holz,p[0],.55,p[1],q));sph(.3,0xb07a42,0,1.45,0,q,1,1.1,.8);sph(.24,0xb07a42,0,1.92,0,q);[-1,1].forEach(s=>{sph(.09,0xb07a42,s*.18,2.12,0,q);sph(.11,0xb07a42,s*.32,1.5,.06,q);sph(.12,0xb07a42,s*.2,1.22,.2,q);sph(.03,0x1b1b1b,s*.08,1.96,.22,q)});box(.34,.1,.5,0xfaf6ea,.3,1.5,.02,q);
    const a=weMensch(-.4,-1.15,0,5,{haube:0,hut:0,tuch:0,j:0xfaf8f2,rock:0x4a6a7a,haut:0x6a4430,hr:0x1a1410},q);a.ar.rotation.x=-1.2;armSchwung(a,'al',1.2,.2,2,0);const k=weMensch(.5,1.3,Math.PI,8,{kind:1},q);k.al.rotation.x=-.8;R.kasten(3,6.6,2.5,3,0)}
  weBank(g,-3.2,7.4,0,2.8);{const m=weMensch(-3.8,7.4,0,10,{sitzt:1,y:.67,frau:false},g);m.al.rotation.x=-1.1;box(.3,.5,.3,0xfaf6ea,0,-.4,0,m.al);const n=weMensch(-2.5,7.4,0,13,{kind:1,sitzt:1,y:.67},g);box(.3,.16,.05,0xfaf6ea,0,.3,.46,n.kopf)}R.kasten(-3.2,7.5,2.9,1,0);
  /* Kräuterbeete mit Einfassung */
  [[6.8,3.6],[6.8,.6],[6.8,-2.4]].forEach((p,j)=>{const q=grp(p[0],0,p[1],g);box(3.6,.4,2.2,WEF.holz,0,.2,0,q,true);box(3.3,.1,1.9,0x5a3a24,0,.4,0,q);for(let i=0;i<10;i++){const x=-1.35+(i%5)*.68,z=-.45+Math.floor(i/5)*.9;sph(.28,[0x7aa85a,0x9ab88a,0x5a9050][j],x,.62,z,q,1,1.1,1);for(let k=0;k<3;k++)sph(.09,[0x8a6ac0,0xf4f0e0,0xf2b030][j],x-.12+k*.12,.95+(k%2)*.1,z,q)}R.kasten(p[0],p[1],3.7,2.3,0)});{const m=weR(R,4.4,2.4,1.4,1,{haube:1});armSchwung(m,'ar',1,.25,1.6,0)}
  /* leichter Wagen der Ärztin mit Tasche */
  {const q=grp(-7.4,0,5,g);q.rotation.y=1.2;box(1.7,.3,1.5,0x2a2a30,0,1.4,0,q,true);box(1.4,.9,.14,0x4a8a88,-.7,2,0,q).rotation.y=1.57;box(1.2,.16,1.4,WEF.leder,-.2,1.65,0,q);const d=box(1.8,.1,1.8,0x2a2a30,-.3,3.5,0,q,true);[-1,1].forEach(s=>{box(.06,1.8,.06,0x2a2a30,-.9,2.6,s*.8,q);box(.06,1.9,.06,0x2a2a30,.5,2.5,s*.8,q);weRad(q,0,1.05,s*.95,1.05,0x4a8a88)});box(.6,.4,.3,0x3a2418,.1,1.9,.3,q);R.kasten(-7.4,5,2.4,2.2,1.2)}
  stHof(R,1);stRand(R,11)}

/* ---------- Zeitungsdruckerei: große Presse in Bewegung, Zeitungen auf der Leine, Setzkasten, Zeitungsjunge ---------- */
function stZeitung(par,x,y,z,k){const g=grp(x,y,z,par);box(.9,1.15,.03,0xfaf4e0,0,-.58,0,g);box(.74,.14,.04,0x2a2a2e,0,-.16,0,g);box(.34,.36,.04,[0x8aa0b0,0xb09a7a,0x9ab08a][k%3],-.2,-.5,0,g);for(let i=0;i<4;i++)box(.3,.04,.04,0x6a6a6a,.2,-.36-i*.1,0,g);for(let i=0;i<3;i++)box(.72,.04,.04,0x6a6a6a,0,-.82-i*.1,0,g);return g}
function ortDruckerei(){const R=rahmen('Zeitungsdruckerei'),g=R.g;stBoden(R,11);
  const h=weHausR(R,-2,-.2,0,{w:8,d:6,wand:0x6a7a90,front:0x7c8ea8,rand:0xf4ead2,dach:0x4a4a50,tuer:0xc8962e,form:'stufe',zy:.3,zeichen:z=>{const q=stTafel(z,3,2,0xf4ead2);const n=stZeitung(q,-.55,.8,.02,0);n.scale.set(1.3,1.35,1);const f=grp(.8,0,.05,q);f.rotation.z=-.5;sph(.28,0x3a6ab0,0,.3,0,f,.6,2.2,.2);cyl(.04,1.7,0xf0f0f0,0,-.2,.03,f);cone(.07,.24,0x2a2a2e,0,-1,.03,f).rotation.x=Math.PI}});
  /* offener Arbeitsraum mit der Presse */
  {const q=grp(5.2,0,1.2,g);[[-2.6,-2.6],[2.6,-2.6],[-2.6,2.6],[2.6,2.6]].forEach(p=>{cyl(.16,4.2,WEF.holzD,p[0],2.1,p[1],q,true);R.k(5.2+p[0],1.2+p[1],.25)});const d=box(6.4,.18,6.4,0x4a4a50,0,4.35,0,q,true);d.rotation.x=.08;box(5.6,.1,5.6,0x9a7048,0,.06,0,q);
    const S=0x2e3036;box(.4,3.2,.5,S,-1.1,1.6,-.4,q,true);box(.4,3.2,.5,S,1.1,1.6,-.4,q,true);box(2.8,.5,.7,S,0,3.2,-.4,q,true);box(2.8,.3,1.6,S,0,1.1,0,q,true);const st=grp(0,2.3,-.4,q);cyl(.14,1.4,WEF.messing,0,.3,0,st);box(1.7,.24,1.1,0x4a4e58,0,-.4,0,st,true);const he=grp(0,2.75,-.4,q);box(2.2,.12,.12,WEF.messing,1.1,0,.2,he);sph(.16,0xc0392b,2.2,0,.2,he);const bo=box(1.5,.05,1,0xfaf4e0,0,1.3,.2,q);stStern(q,0,3.2,0,.2);bewegt(st,t=>{st.position.y=2.3-Math.max(0,Math.sin(t*1.6))*.5});bewegt(he,t=>{he.rotation.y=-.4-Math.max(0,Math.sin(t*1.6))*.9});bewegt(bo,t=>{const u=(t*1.6/6.283)%1;bo.position.z=u<.6?.2:.2+(u-.6)*4});
    const m=weMensch(1.9,.9,-2.4,6,{frau:false,hut:0,tuch:0,j:0xf0e8d8},q);box(.8,1.1,.08,0x3a5a8a,0,.95,.42,m.g);m.ar.rotation.x=-1.9;R.kasten(5.2,1.1,2.9,2,0);R.k(7.1,2.1,.6);
    /* Setzkasten mit großen Holzbuchstaben */
    const k=grp(-1.4,0,-2,q);const b=box(2.4,.14,1.3,WEF.holzD,0,1.5,0,k,true);b.rotation.x=.4;[-1,1].forEach(s=>box(.12,1.4,.9,WEF.holzD,s*1.05,.7,0,k));[[[-.13,0,.06,.36,0],[.13,0,.06,.36,0],[0,0,.24,.06,0]],[[0,.15,.34,.07,0],[0,-.03,.07,.32,0]],[[0,0,.06,.44,.6],[0,0,.06,.44,-.6]],[[-.1,0,.06,.38,-.28],[.1,0,.06,.38,.28],[0,-.04,.2,.05,0]],[[0,0,.07,.36,0]],[[0,-.15,.3,.06,0],[0,.15,.3,.06,0],[0,0,.3,.06,0],[-.13,0,.06,.36,0]]].forEach((z,i)=>{const p=grp(-.85+(i%3)*.85,1.72-Math.floor(i/3)*.2,-.24+Math.floor(i/3)*.5,k);p.rotation.x=-1.17;box(.56,.5,.12,WEF.holzH,0,0,0,p);z.forEach(a=>{const b=box(a[2],a[3],.08,0x5a3018,a[0],a[1],.08,p);b.rotation.z=a[4]})});R.kasten(3.8,-.8,2.5,1.4,0)}
  /* Zeitungen trocknen auf zwei Leinen */
  [[-8.4,6.2,-3.4,7.6]].forEach(p=>{[[p[0],p[1]],[p[2],p[3]]].forEach(q=>{cyl(.1,3,WEF.holzD,q[0],1.5,q[1],g,true);R.k(q[0],q[1],.2)});deStab(g,[p[0],2.8,p[1]],[p[2],2.8,p[3]],.025,0xe8e0d0);for(let i=0;i<4;i++){const u=.14+i*.24,a=grp(p[0]+(p[2]-p[0])*u,2.78,p[1]+(p[3]-p[1])*u,g);a.rotation.y=-.27;const z=stZeitung(a,0,0,0,i);bewegt(z,t=>{z.rotation.x=Math.sin(t*1.8+i)*.18})}});
  /* Zeitungskind ruft die Neuigkeiten aus, Stapel, Leserinnen und Leser */
  {const k=weR(R,1.6,7.6,.2,6,{kind:1,hut:0});sph(.5,0x7a5a3a,0,.3,0,k.kopf,1,.55,1);const f=grp(0,-.78,.12,k.ar);const z=stZeitung(f,0,.9,.1,1);z.scale.setScalar(.7);armSchwung(k,'ar',2.6,.3,4,0);for(let i=0;i<3;i++)for(let j=0;j<4;j++)box(.9,.16,.7,j%2?0xfaf4e0:0xe8e0c8,3+(i%2)*1.1,.1+j*.17,7.6+Math.floor(i/2)*.8,g);R.kasten(3.6,7.9,2.2,1.7,0)}
  [[-1.2,8.2,1.4,2],[4.6,5.8,-.2,9]].forEach((p,i)=>{const m=weR(R,p[0],p[1],p[2],p[3],{});m.al.rotation.x=m.ar.rotation.x=-1.2;const z=stZeitung(m.g,0,1.95,.75,i);z.rotation.x=-.25;z.rotation.y=Math.PI});
  weBank(h,-2.3,3.9,0,2.4);{const m=weMensch(-2.3,3.9,0,4,{sitzt:1,y:.75,frau:false},h);m.al.rotation.x=m.ar.rotation.x=-1.1;stZeitung(m.g,0,1.9,.7,2).rotation.y=Math.PI}R.kasten(-4.3,3.8,2.5,.9,0);
  for(let i=0;i<3;i++){const c=cyl(.6,1.6,0xfaf4e0,-8.2,.6+(i===2?1.05:0),.4+(i%2)*1.25+(i===2?.6:0),g,true);c.rotation.z=Math.PI/2}R.kasten(-8.2,1,1.8,2.6,0);stHof(R,3);stRand(R,11)}

/* ---------- Hufschmiede: Esse mit Feuer und Blasebalg, Amboss, Schmiedin, Pferd bekommt ein Hufeisen ---------- */
function stHufeisen(par,x,y,z,s,col,rx){const m=new THREE.Mesh(bwGeo('stHuf',()=>new THREE.TorusGeometry(1,.24,5,14,4.4)),mat(col||0x8a8e96));m.position.set(x,y,z);m.scale.setScalar(s);m.rotation.set(rx||0,0,-.63);par.add(m);return m}
function ortSchmiede(){const R=rahmen('Hufschmiede'),g=R.g;stBoden(R,12);R.sch(-.6,-.4,6.4,0x8a6e50,.09);
  /* große offene Werkhalle mit Schaufassade und Hufeisen */
  {const q=grp(-.8,0,-1,g);[[-4.8,-3.2],[4.8,-3.2],[-4.8,3.4],[4.8,3.4],[0,-3.2]].forEach(p=>{box(.4,5,.4,WEF.holzD,p[0],2.5,p[1],q,true);R.k(p[0]-.8,p[1]-1,.35)});weBretter(q,10,4.8,.1,-3.3,0x8a6440,7,.16);R.linie(-5.8,-4.3,4.2,-4.3,.3);const d=box(10.6,.22,7.8,0x5a4a40,0,5.35,0,q,true);d.rotation.x=.07;
    weBretter(q,10.4,2.6,5.1,3.6,0x9a6a3e,4,.16);box(10.3,2.5,.08,0x6a4628,0,6.4,3.52,q);box(10.8,.24,.5,WEF.holzD,0,7.8,3.65,q,true);const z=grp(0,6.5,3.75,q);stHufeisen(z,-.0,0,.1,.85,0xc8ccd2,0).rotation.z=-2.2+Math.PI+.0;for(let i=0;i<5;i++){const a=.2+i*.7;sph(.07,0x3a3c42,Math.cos(a+3.5)*.85,Math.sin(a+3.5)*.85,.32,z)}[-1,1].forEach(s=>{const b=box(1.6,.22,.16,WEF.holzH,s*2.9,0,.08,z);b.rotation.z=.6;box(.5,.5,.24,0x8a8e96,s*2.9+.66,.45,.1,z).rotation.z=.6})
    /* Esse mit Schornstein, Glut, Blasebalg */
    box(2.8,1.4,2,0x8a5040,-3.1,.7,-2,q,true);for(let i=0;i<4;i++)box(2.84,.05,2.04,0xc8a890,-3.1,.3+i*.32,-2,q);box(2.2,.1,1.4,0x2a2018,-3.1,1.42,-2,q);for(let i=0;i<9;i++)foLeucht(q,gSph,[0xff7a2a,0xffb040,0xff5a20][i%3],-3.9+(i%3)*.75,1.52,-2.4+Math.floor(i/3)*.4,.2,.14,.2);const fl=[0,1,2].map(i=>{const f=new THREE.Mesh(gCone,foLicht([0xff8a2a,0xffc040,0xff6a20][i]));f.position.set(-3.5+i*.4,1.9,-2);q.add(f);return f});fl.forEach((f,i)=>bewegt(f,t=>{f.scale.set(.2,.75+Math.sin(t*9+i*2)*.22,.2)}));mesh(bwGeo('stHaube',()=>new THREE.CylinderGeometry(.5,1,1,4,1)),0x4a3a34,-3.1,3.5,-2,1.7,1.4,1.3,q,true).rotation.y=Math.PI/4;box(1.1,5,1.1,0x8a5040,-3.1,6.4,-2,q,true);box(1.4,.3,1.4,0x6a3a30,-3.1,8.9,-2,q);rauch(q,-3.1,9.2,-2);
    const bb=grp(-.9,1.2,-2.2,q);const o=grp(0,0,0,bb);mesh(bwGeo('stBalg',()=>new THREE.CylinderGeometry(1,.3,1,10)),0x7a4426,0,.2,0,.62,.5,.8,o,true);box(1.4,.1,1.1,WEF.holz,0,.5,0,o);bewegt(o,t=>{o.scale.y=.8+Math.sin(t*2.4)*.35});box(1.5,.1,1.2,WEF.holz,0,-.1,0,bb);box(.2,1.2,.2,WEF.holzD,0,-.65,0,bb);R.kasten(-2.7,-3,5.6,2.2,0)}
  /* Amboss auf Holzklotz, Schmiedin hämmert, Funken */
  {const a=grp(-1.6,0,.8,g);cyl(.6,.9,WEF.holzD,0,.45,0,a,true);box(1.3,.35,.55,0x4a4e58,0,1.2,0,a,true);box(.6,.3,.4,0x4a4e58,0,.98,0,a);const n=cone(.22,.6,0x4a4e58,.9,1.24,0,a);n.rotation.z=-1.57;const gl=foLeucht(a,gCyl,0xff8a3a,-.2,1.42,0,.3,.05,.1);const m=weMensch(-.1,-1.1,0,2,{frau:true,hose:1,hut:0,haube:0,haut:0x8c5c3e,hr:0x1a1410,j:0x7a8a98},a);box(.8,1.2,.08,WEF.leder,0,1,.42,m.g);weHand(m,'ar',f=>{const s=cyl(.05,.9,WEF.holzH,0,0,.3,f);s.rotation.x=Math.PI/2;box(.5,.28,.28,0x4a4e58,0,0,.75,f)});bewegt(m.ar,t=>{const u=Math.abs(Math.sin(t*3));m.ar.rotation.x=-1.1-u*1.2});m.al.rotation.x=-1.1;const fu=[0,1,2,3,4].map(i=>foLeucht(a,gSph,0xffd060,0,1.5,0,.05));fu.forEach((f,i)=>{f.userData.keep=1;bewegt(f,t=>{const u=(t*3/Math.PI)%1;f.visible=u<.4;f.position.set((i-2)*.5*u*2,1.5+u*1.8-u*u*3,(i%2?.5:.2)*u*2)})});R.k(-1.6,.8,1);R.k(-1.7,-.3,.7)}
  /* Pferd wird beschlagen */
  {const p=stPferd(R,2.6,.2,.15,{k:4,halfter:1,vier:{grasen:0}});const m=weMensch(1.2,1.7,2.6,9,{frau:false,hut:1,sitzt:1,y:.55},g);hocker(g,1.2,1.7,.5);m.al.rotation.x=m.ar.rotation.x=-1.1;stHufeisen(g,1.5,1.35,.95,.16,0x8a8e96);R.k(1.2,1.7,.6);const k=weR(R,5,.9,-1.8,7,{kind:1});k.ar.rotation.x=-1.5}
  /* Wand mit Hufeisen und Werkzeug, Wagenräder, Wasserfass, Kohlen */
  for(let i=0;i<8;i++)stHufeisen(g,-.2+(i%4)*.9,2.3+Math.floor(i/4)*.9,-4.1,.28,[0x8a8e96,0x6a6e78][i%2]);[[5.6,-3,.4],[6.6,-2.2,.9]].forEach((p,i)=>{const r=weRad(g,p[0],1.1,p[1],1.1,[0xc0392b,WEF.holz][i]);r.rotation.y=p[2];r.rotation.x=-.12});R.kasten(6.1,-2.6,2.4,1.2,-.7);weFass(g,-6.8,1.2,1,0x78b0c8);R.k(-6.8,1.2,.7);for(let i=0;i<16;i++)R.i('kant',-7.6+(i%4)*.4,.2+(i>10?.35:0),-1.8+Math.floor(i/4)*.4,.3,.26,.28,0x2e2e34,i);R.k(-7,-1.2,1.2);
  weBalken(R,7.4,5.6,-.3,3.6);stPferd(R,7,2.9,-1.4,{k:2,sattel:1});weTrog(R,-6,6.6,.3);stPferd(R,-8.4,6.4,-.2,{k:5,halfter:1});{const m=weR(R,3.4,7.6,-2.6,12,{frau:false});armSchwung(m,'al',1.3,.3,2,0)}weR(R,-3,7.8,2.8,4,{kind:1});
  {const q=wePlanwagen(g,{k:2,deichsel:0});q.position.set(2.4,0,-8.4);q.scale.setScalar(.8);R.kasten(2.4,-8.4,4.6,2.4,0)}weKiste(g,-4,0,-7,1.2,.2);weKiste(g,-5.4,0,-7.4,1,.5);R.kasten(-4.7,-7.2,2.8,1.4,0);stRand(R,12)}

/* ---------- Dorfschule mit Glocke: Glockenturm, Tafel im Freien, Schulbänke, Seilspringen, Schaukel ---------- */
function ortSchule(){const R=rahmen('Dorfschule mit Glocke'),g=R.g;stBoden(R,13);
  {const q=grp(-1,0,-3.6,g),C=0xc24a3a,W=0xf6f0e2;box(9.2,.5,7.2,0x8a8078,0,.22,0,q);box(9,4.2,7,C,0,2.4,0,q,true);for(let i=1;i<7;i++){[1,-1].forEach(s=>box(9.04,.05,.06,dk(C,.85),0,.3+i*.6,s*3.52,q));[1,-1].forEach(s=>box(.06,.05,7.04,dk(C,.85),s*4.52,.3+i*.6,0,q))}[[-1,1],[1,1],[-1,-1],[1,-1]].forEach(p=>box(.3,4.2,.3,W,p[0]*4.45,2.4,p[1]*3.45,q));
    /* Giebel nach vorn: Dach um 90 Grad gedreht */
    const d=grp(0,0,0,q);d.rotation.y=Math.PI/2;deDach(d,0,4.5,0,7.6,9.8,3.2,0x5a6470,C);box(2.2,2.6,2.2,W,0,8.3,2.2,q,true);[[-.9,-.9],[.9,-.9],[-.9,.9],[.9,.9]].forEach(p=>box(.22,2,.22,W,p[0],10.4,2.2+p[1],q));cone(1.8,2.2,0x5a6470,0,12.4,2.2,q,true);sph(.2,WEF.messing,0,13.6,2.2,q);const gl=grp(0,11.2,2.2,q);mesh(bwGeo('stGlocke',()=>new THREE.CylinderGeometry(.45,1,1,12)),WEF.messing,0,-.5,0,.62,.9,.62,gl);sph(.28,WEF.messing,0,-.06,0,gl);sph(.14,0x3a2a1e,0,-1,0,gl);bewegt(gl,t=>{gl.rotation.x=Math.sin(t*3)*.5});const sl=deStab(q,[.5,10.4,3.4],[.5,2.2,4],.03,0xe8d8b0);
    weTuer(q,0,.4,3.6,0x2f5a7a,W);[-2.9,2.9].forEach(x=>weFenster(q,x,2.6,3.54,1.5,1.8,W,0xf4d890));[-1,1].forEach(s=>{const k=grp(s*4.5,0,0,q);k.rotation.y=s*1.571;[-2,0,2].forEach(x=>weFenster(k,x,2.6,.03,1.2,1.8,W,0xf4d890))});{const k=deHinten(q,0,-3.5);[-2.4,2.4].forEach(x=>weFenster(k,x,2.6,.03,1.2,1.8,W))}box(3.4,.3,1.6,0xb0a89a,0,.15,4.3,q);R.kasten(-1,-3.6,9.2,7.2,0)}
  /* Lehrerin zieht am Seil */
  {const m=weR(R,.8,1.6,-1.4,1,{haube:0,hut:0,frau:true,j:0xf4ead2,rock:0x2f5a7a});armSchwung(m,'ar',2.5,.5,3,0)}
  /* Unterricht im Freien: Tafel mit Rechnung, Bänke mit Kindern */
  {const q=grp(7.4,0,-.6,g);q.rotation.y=-.5;[-1.5,1.5].forEach(x=>{const b=box(.16,3.4,.16,WEF.holzD,x,1.7,0,q,true)});box(3.4,2,.14,WEF.holz,0,2.3,0,q,true);box(3.1,1.7,.18,0x2a4a3e,0,2.3,0,q);[[-1.1,[[0,.3,.36,.07],[0,0,.36,.07],[0,-.3,.36,.07],[.17,0,.07,.67]]],[0,[[-.17,.16,.07,.35],[0,0,.4,.07],[.12,0,.07,.67]]],[1.1,[[0,.3,.4,.07],[.17,0,.07,.67]]]].forEach(a=>a[1].forEach(b=>box(b[2],b[3],.04,0xffffff,a[0]+b[0],2.52+b[1],.1,q)));box(.3,.06,.04,0xffffff,-.55,2.52,.1,q);box(.06,.3,.04,0xffffff,-.55,2.52,.1,q);[-.07,.07].forEach(y=>box(.3,.05,.04,0xffffff,.55,2.52+y,.1,q));for(let i=0;i<7;i++){const a=sph(.11,i<3?0xe8604a:0xf2c840,-1.05+i*.3+(i>2?.25:0),1.75,.12,q,1,1,.4)}const l=weMensch(2.3,.6,-.6,10,{frau:false,hut:0,weste:1},q);l.ar.rotation.x=-2;R.kasten(7.4,-.6,3.6,.5,-.5);
    [0,1].forEach(r=>[-1,1].forEach(s=>{const b=grp(s*1.2,0,3+r*2,q);box(1.8,.1,.7,WEF.holzH,0,1.05,-.4,b,true);[-.7,.7].forEach(x=>box(.1,1,.6,WEF.eisen,x,.5,-.4,b));box(1.8,.1,.5,WEF.holz,0,.6,.45,b);box(.4,.04,.3,0x2a3a44,-.4,1.12,-.4,b);[-.45,.45].forEach((x,i)=>{const k=weMensch(x,.45,Math.PI,r*4+i+(s>0?2:0)+3,{kind:1,sitzt:1,y:.66,hut:0},b);if((i+r)%2===0)k.ar.rotation.x=-2.6})}));const p=R.P(0,0);[[0,4]].forEach(p=>{const c=Math.cos(-.5),s=Math.sin(-.5);R.kasten(7.4+p[0]*c+p[1]*s,-.6-p[0]*s+p[1]*c,4.6,3.2,-.5)})}
  /* Seilspringen und Schaukel am Baum, Reifenkind */
  {const q=grp(-5.2,0,5.4,g);const a=weMensch(-2.2,0,Math.PI/2,5,{kind:1},q),b=weMensch(2.2,0,-Math.PI/2,12,{kind:1},q),c=weMensch(0,0,0,8,{kind:1},q);a.ar.rotation.x=b.ar.rotation.x=-1;const s=new THREE.Mesh(bwGeo('stSeil',()=>new THREE.TorusGeometry(1,.035,4,20,Math.PI)),mat(0xe8d8b0)),sg=grp(0,1.25,0,q);s.scale.set(1.9,1.35,1);sg.add(s);bewegt(sg,t=>{sg.rotation.x=t*5});bewegt(c.g,t=>{c.g.position.y=Math.max(0,-Math.cos(t*5+.0)*-1*.5)*.8});R.kasten(-5.2,5.4,5,1.2,0)}
  {const q=grp(-9.2,0,-.4,g);[-1.6,1.6].forEach(x=>[-1,1].forEach(s=>deStab(q,[x,0,s*1.2],[x,3.8,0],.12,WEF.holzD).castShadow=true));const c=cyl(.12,3.8,WEF.holz,0,3.8,0,q,true);c.rotation.z=Math.PI/2;[-.8,.8].forEach((x,i)=>{const w=grp(x,3.8,0,q);[-.25,.25].forEach(y=>cyl(.02,2.9,0xe8d8b0,y,-1.45,0,w));box(.75,.08,.4,0xc0392b,0,-2.9,0,w);weMensch(0,0,0,i*5+6,{kind:1,sitzt:1,y:-2.85,hut:0},w);bewegt(w,t=>{w.rotation.x=Math.sin(t*2+i*1.5)*.5})});R.kasten(-9.2,-.4,4,3,0)}
  {const L=weLaeufer(R,[[-2.6,8.6],[3.4,8.8],[6.4,7.6],[3.2,6],[-1.6,6.6]],1.9,2,9,{kind:1});const r=new THREE.Mesh(bwGeo('stReif',()=>new THREE.TorusGeometry(.7,.05,5,18)),mat(WEF.holz));r.position.set(.5,.72,1.1);r.rotation.y=Math.PI/2;L.g.add(r)}
  [[-9.6,-7.4],[7.6,-8.4]].forEach(p=>{const q=R.P(p[0],p[1]);wePappel(q[0],q[1],.85)});weBank(g,4.4,-8.6,0);for(let i=0;i<7;i++)R.i('con',4.6+(i%4)*.5,.9,-9.8+(i%2)*.5,.2,1.8,.2,0x7aa042);
  {const a=R.P(-11,3),b=R.P(-11.2,-5),c=R.P(-7,-10.6),d=R.P(4,-11.6);weZaun([a,b,c,d],true)}stRand(R,13)}

function etappeST(){ortSheriff();ortLaden();ortSaloon();ortHotel();ortBank();ortTelegraf();ortArzt();ortDruckerei();ortSchmiede();ortSchule()}
/* ---------- Teil vo.js ---------- */
/* ==================== Gebiet Indigene Völker (8 Orte, Kürzel vo) ==================== */
/* Jedes Volk hat seine eigene Bauweise. Die Menschen zeigen hier heute die Häuser und das Handwerk ihres Volkes: Alltagskleidung von heute, in jedem Ort ein klares Zeichen von heute. Keine Federhauben, keine Bemalung, keine Zeremonien, keine heiligen Dinge. */
/* ---------- Bausteine ---------- */
/* Netz-Sammler: Dreiecke, Vierecke und Stäbe zu einer Form (je Farbe ein Teil) */
function voNetz(){const P=[],N=[],a3=(p,n)=>{P.push(p[0],p[1],p[2]);N.push(n[0],n[1],n[2])};const q={
  tri(a,b,c){const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(n[0],n[1],n[2]);if(l<1e-9)return;const m=[n[0]/l,n[1]/l,n[2]/l];a3(a,m);a3(b,m);a3(c,m)},
  vier(a,b,c,d){q.tri(a,b,c);q.tri(a,c,d)},
  beid(a,b,c,d){q.vier(a,b,c,d);q.vier(d,c,b,a)},
  stab(a,b,r,n,r2){n=n||4;r2=r2==null?r:r2;const A=new THREE.Vector3(a[0],a[1],a[2]),B=new THREE.Vector3(b[0],b[1],b[2]),D=B.clone().sub(A).normalize(),U=(Math.abs(D.y)>.9?new THREE.Vector3(1,0,0):new THREE.Vector3(0,1,0)).cross(D).normalize(),V=D.clone().cross(U),p=(M,w,k)=>[M.x+(U.x*Math.cos(w)+V.x*Math.sin(w))*k,M.y+(U.y*Math.cos(w)+V.y*Math.sin(w))*k,M.z+(U.z*Math.cos(w)+V.z*Math.sin(w))*k];
    for(let i=0;i<n;i++){const w=i/n*6.2832,w2=(i+1)/n*6.2832;q.vier(p(A,w,r),p(A,w2,r),p(B,w2,r2),p(B,w,r2));q.tri(p(B,w,r2),p(B,w2,r2),b);q.tri(p(A,w2,r),p(A,w,r),a)}},
  geo(){const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(P,3));G.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));G.computeBoundingSphere();return G}};return q}
function voForm(k,fn){return bwGeo('vo'+k,()=>{const n=voNetz();fn(n);return n.geo()})}
function voTeil(par,k,fn,col,x,y,z,s,cast){return mesh(voForm(k,fn),col,x||0,y||0,z||0,s||1,s||1,s||1,par,cast)}
/* Quader, der sich nach oben verjüngt (Lehmwände, Autokabinen); y = Unterkante */
function voQuader(par,w,h,d,tw,td,col,x,y,z,cast,dx){const g=voForm('Q'+tw+'|'+td+'|'+(dx||0),n=>{const p=(a,b,c)=>b?[a*.5*tw+(dx||0),1,c*.5*td]:[a*.5,0,c*.5],E=[[-1,1],[1,1],[1,-1],[-1,-1]];for(let i=0;i<4;i++){const a=E[i],b=E[(i+1)%4];n.vier(p(a[0],0,a[1]),p(b[0],0,b[1]),p(b[0],1,b[1]),p(a[0],1,a[1]))}n.vier(p(-1,1,1),p(1,1,1),p(1,1,-1),p(-1,1,-1))});return mesh(g,col,x,y,z,w,h,d,par,cast)}
/* flache, weich gerundete Platte aus Randpunkten (bemalte Hausfront, Bildtafeln) */
function voPlatte(par,k,pts,col,x,y,z,sx,sy,eckig,tief){const g=bwGeo('voP'+k,()=>{const sh=new THREE.Shape(eckig?pts.map(p=>new THREE.Vector2(p[0],p[1])):new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(p[0],p[1],0)),true).getPoints(pts.length*4).map(p=>new THREE.Vector2(p.x,p.y)));return new THREE.ExtrudeGeometry(sh,{depth:1,bevelEnabled:false})});return mesh(g,col,x,y,z,sx||1,sy||sx||1,tief||.06,par)}
/* Boden: Scheibe mit Flecken, Rand mit Pflanzen */
function voBoden(R,r,c,f,fr){R.sch(0,0,r,c,.04);for(let i=0;i<30;i++){const a=i*2.4,q=Math.sqrt((i+.5)/30)*(r-1);if(Math.abs(Math.cos(a)*q)<3.6&&Math.sin(a)*q>r*.3)continue;if(fr&&fr.some(e=>Math.hypot(Math.cos(a)*q-e[0],Math.sin(a)*q-e[1])<e[2]))continue;R.i('rund',Math.cos(a)*q,.07,Math.sin(a)*q,.7+(i%4)*.3,.03,.55+(i%3)*.2,f[i%f.length],i)}}
function voRand(R,r,fn,n){n=n||30;for(let i=0;i<n;i++){const a=i/n*6.283+.13,q=r-.3-(i*7%5)*.2,x=Math.cos(a)*q,z=Math.sin(a)*q;if(z>r*.3&&Math.abs(x)<3.6)continue;const p=R.P(x,z);const u=hindernisse(p[0],p[1]);if(wegAbstand(p[0],p[1])<.9||imSee(p[0],p[1],1)||Math.hypot(u[0]-p[0],u[1]-p[1])>.01)continue;fn(p[0],p[1],i,x,z)}}

/* Menschen von heute. o: kind, alt, frau, st ('zopf' zwei lange Zöpfe, 'offen', 'pferd', 'kurz', 'cap'), j Hemd, h Hose, rock, band (Bänder am Rock), lang (lange Ärmel), druck (Bild auf dem T-Shirt 0-4), brille, ruck, schuerze, sitzt, y */
const VO_HAUT=[0xb87a50,0xa86c46,0xc68a5e,0x98603e,0xd09a6c,0xb07048];
const VO_HEMD=[0xd8402f,0x2f7fc8,0xf4f0e6,0x3a9a6a,0xf0b02c,0x7a5ac0,0x20a0a0,0xe86a8a,0x3a4254,0xf08030];
function voMensch(par,x,z,rot,i,o){o=o||{};const s=o.s||(o.kind?1:1.3),haut=VO_HAUT[(o.hautNr!=null?o.hautNr:i)%6],hr=o.alt?0xb8b4ae:[0x1a1410,0x241812,0x15110f][i%3],st=o.st||['zopf','kurz','offen','pferd','cap'][i%5],j=o.j!=null?o.j:VO_HEMD[i%10],ho=o.h||[0x3a5a8a,0x2c4468,0x4a6a96,0x3a3a44][i%4];
  const m=mfig(x,z,rot,{j,h:ho,haut,hr,st:st==='cap'?'cap':'kurz',rock:o.rock||null,s,ruck:o.ruck||null,sitzt:o.sitzt,y:o.y},par);m.haut=haut;m.vj=j;m.s=s;m.vu=o.lang?j:haut;
  const k=m.kopf;if(st==='zopf')[-1,1].forEach(q=>{for(let n=0;n<5;n++)sph(.115-n*.01,hr,q*(.45-n*.02),-.22-n*.17,.12+n*.02,k,1,1.1,1);cyl(.075,.07,[0xd8402f,0x2f7fc8,0xf0b02c][i%3],q*.37,-1.02,.2,k)});
  else if(st==='offen'){sph(.5,hr,0,-.3,-.2,k,1.06,1.5,.72)}else if(st==='pferd'){for(let n=0;n<4;n++)sph(.16-n*.015,hr,0,.12-n*.22,-.55-n*.015,k);cyl(.1,.07,0x2f7fc8,0,.04,-.56,k)}
  if(!o.lang)[m.al,m.ar].forEach(a=>cyl(.114,.4,haut,0,-.52,0,a));
  if(o.brille){const t=bwGeo('weBrill',()=>new THREE.TorusGeometry(.1,.025,5,12));[-1,1].forEach(q=>{const r=new THREE.Mesh(t,mat(0x2a2a2e));r.position.set(q*.18,.05,.51);r.scale.setScalar(1.25);k.add(r)});box(.1,.03,.03,0x2a2a2e,0,.06,.52,k)}
  if(o.druck!=null){const d=o.druck,f=[0xfaf6ea,0xf0b02c,0x2a2e3a,0xd8402f,0x20a0a0][d%5];if(d===0)stStern(m.g,0,1.4,.29,.16,f);else if(d===1){sph(.15,f,0,1.42,.28,m.g,1,1,.2)}else if(d===2){box(.5,.09,.03,f,0,1.5,.3,m.g);box(.5,.09,.03,f,0,1.3,.3,m.g)}else if(d===3){[-.14,0,.14].forEach(q=>box(.1,.1,.03,f,q,1.42,.3,m.g).rotation.z=.785)}else{const b=box(.2,.2,.03,f,0,1.42,.3,m.g);b.rotation.z=.785}}
  if(o.band&&o.rock)[0,1,2].forEach(n=>{const yy=.16+n*.13,r=.66*(1-(yy-.045)/1.15)+.025;cyl(r,.05,[0xf0b02c,0xd8402f,0x20a0a0,0xf4f0e6,0x7a5ac0][(n+i)%5],0,yy,0,m.g)});
  if(o.schuerze)box(.66,.95,.05,o.schuerze===1?0xf4f0e6:o.schuerze,0,1.08,.31,m.g);if(o.weste){box(.8,.72,.66,o.weste,0,1.36,0,m.g);box(.82,.07,.68,0xf6f2d8,0,1.3,0,m.g)}
  if(o.kette){for(let n=0;n<5;n++)sph(.05,[0x20a8a0,0xf4f0e6][n%2],(n-2)*.1,1.66-(2-Math.abs(n-2))*.06,.3,m.g)}return m}
function voR(R,x,z,rot,i,o){o=o||{};const m=voMensch(R.g,x,z,rot,i,o);if(!o.y&&!o.sitzt)R.k(x,z,.5*m.s);return m}
/* Hand mit Fingern (zeigen nach +y, Handfläche nach +z): F = [Daumen, Zeige-, Mittel-, Ring-, kleiner Finger], 0 eingerollt, 1 gestreckt, 2 gebogen; sx -1 = rechte Hand */
function voHand(par,haut,F,sx){box(.21,.2,.1,haut,0,.02,0,par);for(let i=0;i<4;i++){const x=-sx*(.078-i*.052),f=F[i+1],l=[.2,.23,.21,.16][i];if(f===1)cyl(.028,l,haut,x,.12+l/2,0,par);else if(f===2){cyl(.028,.13,haut,x,.17,.02,par).rotation.x=.35;cyl(.027,.12,haut,x,.25,.09,par).rotation.x=1.25}else cyl(.028,.1,haut,x,.12,.06,par).rotation.x=1.4}
  const d=cyl(.032,.16,haut,-sx*.15,F[0]===2?.1:.04,F[0]?.03:.07,par);d.rotation.z=sx*(F[0]===1?.75:F[0]===2?.1:-.5);d.rotation.x=F[0]===2?.5:0}
/* Arm mit Ellbogen: Hand greift zu einem Punkt (Maße der ungestreckten Figur: Schulter 1.62, Mund 1.9/.5). Gibt eine Funktion zurück: setz(x,y,z,rx,ry,rz) */
function voArm(m,sx,T,dreh,fn){m.g.remove(sx<0?m.al:m.ar);const S=new THREE.Vector3(sx*.45,1.62,0),o=grp(0,0,0,m.g),u=grp(0,0,0,m.g),h=grp(0,0,0,m.g),A=.43,B=.47,D0=new THREE.Vector3(0,-1,0);
  cyl(.125,.46,m.vj,0,-.2,0,o);cyl(.1,.48,m.vu,0,-.22,0,u);sph(.108,m.vu,0,0,0,u);if(fn)fn(h);else sph(.125,m.haut,0,0,0,h);
  const t=new THREE.Vector3(),d=new THREE.Vector3(),e=new THREE.Vector3(),p=new THREE.Vector3(),w=new THREE.Vector3();
  const setz=(x,y,z,rx,ry,rz)=>{t.set(x,y,z);d.copy(t).sub(S);let l=d.length()||.001;d.multiplyScalar(1/l);l=Math.max(.12,Math.min(l,A+B-.01));const a=(A*A-B*B+l*l)/(2*l),hh=Math.sqrt(Math.max(0,A*A-a*a));p.set(sx*.7,-1,-.35);p.addScaledVector(d,-p.dot(d)).normalize();e.copy(S).addScaledVector(d,a).addScaledVector(p,hh);t.copy(S).addScaledVector(d,l);
    o.position.copy(S);o.quaternion.setFromUnitVectors(D0,w.copy(e).sub(S).normalize());u.position.copy(e);u.quaternion.setFromUnitVectors(D0,w.copy(t).sub(e).normalize());h.position.copy(t);if(rx!=null)h.rotation.set(rx,ry||0,rz||0)};
  const r=dreh||[0,0,0];setz(T[0],T[1],T[2],r[0],r[1],r[2]);setz.hand=h;return setz}
/* bewegte Hand: f(t) liefert [x,y,z,rx,ry,rz] */
function voArmB(m,sx,f,fn){const a=f(0),s=voArm(m,sx,a,[a[3]||0,a[4]||0,a[5]||0],fn);bewegt(s.hand,t=>{const q=f(t);s(q[0],q[1],q[2],q[3]||0,q[4]||0,q[5]||0)});return s}
/* beide Hände halten ein Tablet oder Buch */
function voTablet(m){voArm(m,-1,[-.24,1.32,.52]);voArm(m,1,[.24,1.32,.52]);const t=grp(0,1.4,.56,m.g);t.rotation.x=-.6;box(.56,.4,.05,0x2a2e36,0,0,0,t);box(.48,.32,.03,0x8ad0f0,0,0,-.025,t);return t}
/* Handy in der rechten Hand, vor dem Gesicht */
function voHandy(m){const s=voArm(m,-1,[-.2,1.62,.62],[-.2,0,0]);box(.17,.3,.04,0x22262e,0,.12,.04,s.hand);box(.14,.25,.02,0x9adcf6,0,.12,.015,s.hand);return s}

/* Dinge von heute */
function voLampe(R,x,z,ry){const g=grp(x,0,z,R.g);g.rotation.y=ry||0;cyl(.09,4.6,0x5a6068,0,2.3,0,g,true);box(.4,.14,.4,0x4a5058,0,.07,0,g);const p=box(1.3,.07,.9,0x24406e,0,4.75,0,g,true);p.rotation.x=.5;const q=box(1.36,.04,.96,0xd8dce0,0,4.71,-.02,g);q.rotation.x=.5;box(.06,.06,.9,0x5a6068,0,4.2,.4,g);box(.34,.1,.5,0x5a6068,0,4.18,.85,g);foLeucht(g,gBox,0xfff4c8,0,4.11,.85,.26,.05,.4);R.k(x,z,.25);return g}
function voAuto(R,x,z,ry,col,o){o=o||{};const g=grp(x,0,z,R.g);g.rotation.y=ry;const dunkel=0x2c3a48,bus=o.bus,L=bus?7.6:6.4,W=2.6;
  if(bus){box(L,1.5,W,col,0,1.35,0,g,true);voQuader(g,L-.1,1.5,W-.04,.96,.9,dunkel,0,2.1,0);box(L-.3,.2,W-.2,col,0,3.65,0,g,true);for(let i=0;i<6;i++)[-1,1].forEach(s=>{const b=box(.14,1.5,.1,col,-3.4+i*1.36,2.85,s*1.22,g);b.rotation.x=-s*.08});box(L+.02,.14,W+.04,0x2a2a2e,0,1.5,0,g)}
  else{box(L,.85,W,col,0,1.15,0,g,true);box(1.9,.35,W-.1,col,2.15,1.7,0,g);voQuader(g,2.5,1.15,W-.1,.66,.88,dunkel,-.1,1.55,0,true,-.05);box(1.75,.12,W-.3,col,-.22,2.74,0,g,true);[-1,1].forEach(s=>{box(2.2,.5,.14,col,-2.1,1.75,s*(W/2-.07),g);const b=box(.12,1.15,.08,col,-.05,2.1,s*1.2,g);b.rotation.x=-s*.13});box(.14,.5,W,col,-3.13,1.75,0,g);box(2,.06,W-.3,0x3a3a40,-2.1,1.6,0,g)}
  [[L*.31,1],[L*.31,-1],[-L*.31,1],[-L*.31,-1]].forEach(p=>{const r=bwRund(g,.62,.4,0x26262a,p[0],.62,p[1]*(W/2-.12));r.rotation.x=Math.PI/2;const n=cyl(.3,.44,0xc8ccd0,p[0],.62,p[1]*(W/2-.12),g);n.rotation.x=Math.PI/2});
  [-1,1].forEach(s=>{foLeucht(g,gBox,0xfff2c0,L/2+.01,1.3,s*.9,.06,.26,.44);box(.06,.26,.34,0xd83a2a,-L/2-.02,1.3,s*.95,g)});box(.1,.24,W-.1,0xb8bcc2,L/2+.04,.86,0,g);box(.1,.24,W-.1,0xb8bcc2,-L/2-.04,.86,0,g);if(!bus)box(.06,.3,1.1,0x2a2a2e,L/2+.02,1.3,0,g);
  R.kasten(x,z,L+.3,W+.2,ry);return g}
/* Klappstuhl, Decke mit Muster am Boden, Korb, Topf */
function voStuhl(par,x,z,ry,col){const g=grp(x,0,z,par);g.rotation.y=ry;box(.95,.07,.8,col,0,.66,0,g);const l=box(.95,.95,.07,col,0,1.2,-.42,g);l.rotation.x=-.16;[-1,1].forEach(s=>{const a=box(.06,.95,.06,0x3a3e46,s*.45,.4,0,g);a.rotation.x=.75;const b=box(.06,.95,.06,0x3a3e46,s*.45,.4,0,g);b.rotation.x=-.75;box(.08,.05,.8,0x3a3e46,s*.5,1,0,g)});return g}
function voTopf(par,x,y,z,r,col,inh){const g=grp(x,y,z,par);sph(r,col,0,r*.75,0,g,1,.8,1).castShadow=true;cyl(r*.92,r*.5,col,0,r*1.05,0,g);cyl(r*.8,.04,inh||0x2a2018,0,r*1.31,0,g);return g}
/* Feuerstelle ohne Feuer (Steinkreis) */
function voHerd(R,x,z,s){for(let i=0;i<9;i++){const a=i*.698;R.i('sph',x+Math.cos(a)*s,.18,z+Math.sin(a)*s,.24*s,.2*s,.22*s,0x8a8f96,i)}R.i('rund',x,.1,z,s*.85,.06,s*.85,0x4a4038);for(let i=0;i<3;i++)R.i('box',x+(i-1)*.2*s,.2,z,.14,.14,1.2*s,0x5a3c24,i*1.1);R.k(x,z,s*1.05)}
/* Ausblenden der Hülle, solange die Spielfigur drinnen ist (rund) */
function voInnen(R,hu,x,z,r){const c=R.P(x,z);bewegt(hu,()=>{const v=Math.hypot(spieler.position.x-c[0],spieler.position.z-c[1])>r;if(hu.visible!==v)hu.visible=v})}

/* ==================== 1 Tipi-Dorf der Lakota (Osten = +x) ==================== */
/* Kegel mit Neigung nach hinten: u Höhe 0 bis 1, a Winkel (0 = Osten, Eingang) */
function voTP(u,a,k){k=k||1;return[Math.cos(a)*(1-u)*k-.2*u,u,Math.sin(a)*(1-u)*k]}
function voTipiBand(u0,u1,ga,k){return voForm('TB'+[u0,u1,ga,k].join('|'),n=>{const m=20;for(let i=0;i<m;i++){const a=ga+(6.2832-2*ga)*i/m,b=ga+(6.2832-2*ga)*(i+1)/m;n.vier(voTP(u0,b,k),voTP(u0,a,k),voTP(u1,a,k),voTP(u1,b,k));if(k<1.005)n.vier(voTP(u0,a,k*.985),voTP(u0,b,k*.985),voTP(u1,b,k*.985),voTP(u1,a,k*.985))}})}
function voTipiZacken(u0,u1,z,ga,um){return voForm('TZ'+[u0,u1,z,ga,um].join('|'),n=>{for(let i=0;i<z;i++){const a=ga+(6.2832-2*ga)*i/z,b=ga+(6.2832-2*ga)*(i+1)/z,k=1.034,c=(a+b)/2;if(um)n.tri(voTP(u1,a,k),voTP(u1,b,k),voTP(u0,c,k+.004));else n.tri(voTP(u0,b,k),voTP(u0,a,k),voTP(u1,c,k+.004))}})}
function voTipiRaute(u,h,z,ga){return voForm('TR'+[u,h,z,ga].join('|'),n=>{for(let i=0;i<z;i++){const c=ga+(6.2832-2*ga)*(i+.5)/z,w=2.3/z,k=1.035;n.vier(voTP(u-h,c,k),voTP(u,c-w,k+.006),voTP(u+h,c,k),voTP(u,c+w,k+.006))}})}
function voTipiStangen(m,von){return voForm('TS'+m+'|'+(von||0),n=>{for(let i=von||0;i<m;i++){const a=(i+.5)/m*6.2832,b=voTP(0,a,.965),w=i*2.4,C=[-.19+Math.cos(w)*.02,.93,Math.sin(w)*.02],e=1.24+(i%3)*.03;n.stab(b,[b[0]+(C[0]-b[0])*e,C[1]*e,b[2]+(C[2]-b[2])*e],.014,5,.009)}})}
function voTipi(R,x,z,r,h,o){const g=grp(x,0,z,R.g),hu=grp(0,0,0,g),M=(geo,c,cast)=>mesh(geo,c,0,0,0,r,h,r,hu,cast),ga=o.offen?.4:0,G=.02+ga;mesh(voTipiStangen(15),0xc0a070,0,0,0,r,h,r,g,true);
  if(o.offen){M(voTipiBand(0,.38,ga,1),0xf2ead6,true);M(voTipiBand(.37,.84,0,1.012),0xf2ead6,true)}else M(voTipiBand(0,.84,0,1),0xf2ead6,true);
  M(voTipiBand(.012,.1,G,1.014),o.f1);if(o.art===0){M(voTipiZacken(.1,.24,o.offen?14:12,G),o.f1);M(voTipiBand(.66,.84,0,1.02),o.f1);M(voTipiBand(.6,.635,0,1.02),o.f2)}
  else if(o.art===1){M(voTipiBand(.115,.145,G,1.016),o.f2);M(voTipiRaute(.31,.075,9,.5),o.f1);M(voTipiBand(.64,.84,0,1.02),o.f2)}
  else if(o.art===2){M(voTipiZacken(.1,.2,16,G),o.f2);M(voTipiBand(.5,.53,0,1.018),o.f2);M(voTipiBand(.55,.58,0,1.018),o.f1);M(voTipiZacken(.7,.84,10,0,1),o.f1)}
  else{M(voTipiBand(.12,.15,G,1.016),o.f1);M(voTipiBand(.17,.2,G,1.016),o.f2);M(voTipiBand(.74,.84,0,1.02),o.f1)}
  /* Verschlussstäbchen vorn, dunkles Rauchloch, zwei Rauchklappen mit eigenen Stangen */
  M(voForm('TV',n=>{for(let i=0;i<6;i++){const u=.42+i*.045,p=voTP(u,0,1.03);n.stab([p[0],p[1],-.045],[p[0],p[1],.045],.006,4)}}),0x7a5230);
  M(voForm('TL',n=>{n.tri(voTP(.69,0,1.06),voTP(.85,-.6,1.09),voTP(.85,.6,1.09));n.tri(voTP(.69,0,1.06),voTP(.85,.6,1.09),voTP(.85,-.6,1.09))}),0x3a2c20);
  const kl=grp(0,0,0,hu);mesh(voForm('TK',n=>{[-1,1].forEach(s=>{const a=voTP(.67,s*.06,1.04),b=voTP(.85,s*.8,1.05),c=[b[0]+.16,.9,s*.23],d=[a[0]+.1,.7,s*.1];n.beid(a,d,c,b)})}),0xe4dac0,0,0,0,r,h,r,kl);
  mesh(voForm('TKs',n=>{[-1,1].forEach(s=>{const b=voTP(.85,s*.8,1.05);n.stab([-.72,0,s*.98],[b[0]+.16,.91,s*.23],.011,5,.008)})}),0xb09060,0,0,0,r,h,r,g);
  /* Pflöcke */
  mesh(voForm('TPf'+(o.offen?1:0),n=>{for(let i=0;i<16;i++){const a=(i+.5)/16*6.2832;if(o.offen&&(a<.55||a>5.73))continue;n.stab([Math.cos(a)*1.05,0,Math.sin(a)*1.05],[Math.cos(a)*1.02,.03,Math.sin(a)*1.02],.016,4)}}),0x7a5230,0,0,0,r,h,r,g);
  if(o.offen){/* zurückgeschlagene Türbahnen */mesh(voForm('TF',n=>{[-1,1].forEach(s=>{const a=voTP(0,s*.4,1.02),b=voTP(.36,s*.4,1.02),c=[a[0]+.08,.0,s*.62];n.beid(a,b,b,c);n.tri(a,b,c);n.tri(c,b,a)})}),0xe4dac0,0,0,0,r,h,r,hu);
    for(let i=0;i<14;i++){const a=.55+i/13*(6.2832-1.1),b=.55+(i+1)/13*(6.2832-1.1);if(i<13)R.linie(x+Math.cos(a)*r,z+Math.sin(a)*r,x+Math.cos(b)*r,z+Math.sin(b)*r,.18)}voInnen(R,hu,x,z,r*.93)}
  else{const t=voForm('TT',n=>{const p=(u,a)=>voTP(u,a,1.035),e=[];for(let i=0;i<10;i++){const w=i*.6283;e.push(p(.165+Math.sin(w)*.135,Math.cos(w)*.24))}const m=p(.165,0);for(let i=0;i<10;i++)n.tri(m,e[(i+1)%10],e[i])});M(t,o.f2);R.k(x,z,r+.15)}
  return {g,hu,kl}}
/* achtzackiger Stern aus Rauten, wie auf Sternen-Decken */
function voSternDecke(par,s){const F=[0xd8402f,0xf08030,0xf0b02c,0x2f7fc8];box(3*s,3*s,.06,0xf6f2ea,0,0,0,par);[0,1,2,3].forEach(k=>voTeil(par,'SD'+k,n=>{const q=.36*(4-k);for(let i=0;i<8;i++){const a=i*.7854,b=a+.3927,p=(l,w)=>[Math.cos(w)*l,Math.sin(w)*l,0],A=[0,0,0],B=p(q*.7,a),C=p(q*.92,b),D=p(q*.7,a+.7854);const w=[[0,0,0],p(q*.54,b-.3927),p(q,b),p(q*.54,b+.3927)];n.beid(w[0],w[1],w[2],w[3])}},F[k],0,0,.034+k*.006,s));voTeil(par,'SDh',n=>{[0,1,2,3].forEach(k=>{})
  ;[[1,0],[-1,0],[0,1],[0,-1]].forEach(d=>{const a=d[0]?.08:2.8,b=d[0]?2.8:.08;const x=d[0]*1.36,y=d[1]*1.36;n.beid([x-a/2,y-b/2,0],[x+a/2,y-b/2,0],[x+a/2,y+b/2,0],[x-a/2,y+b/2,0])})},0x2f7fc8,0,0,.036,s)}
function ortTipiDorf(){const R=rahmen('Tipi-Dorf der Lakota'),g=R.g;voBoden(R,16,0xcdb868,[0xd8c47a,0xbfa85a,0xc8b060]);R.sch(0,2,5,0xd0ac74,.08);
  const gr=voTipi(R,-2.6,-5,4.8,10,{offen:1,art:0,f1:0x9a2f28,f2:0xe0a030});
  [[5.4,-11.4,3,7.2,1,0x2a5a8a,0xc8502e],[11.6,-4,2.9,7,2,0xc07a20,0x2a5a7a],[-10.2,-8.2,2.8,6.8,3,0x2f6a5a,0xc8502e],[-11.7,.6,3,7.4,1,0x7a3a5a,0xd89a30]].forEach((p,i)=>{const t=voTipi(R,p[0],p[1],p[2],p[3],{art:p[4],f1:p[5],f2:p[6]});if(i<3)bewegt(t.kl,q=>{t.kl.rotation.z=Math.sin(q*1.3+i)*.012;t.kl.position.z=Math.sin(q*1.7+i)*.05})});
  /* innen im großen Tipi: Feuerstelle, Rückenlehnen aus Weidenruten, Decken, Rohhaut-Taschen mit Muster, Innenbahn */
  {const q=grp(-2.6,0,-5,g);bwRund(q,4.4,.06,0xb89a64,0,.1,0);voHerd(R,-2.9,-5,.75);mesh(voForm('TIn',n=>{for(let i=0;i<24;i++){const a=.62+i*.21,b=a+.21;n.beid(voTP(0,b,.94),voTP(0,a,.94),voTP(.13,a,.94),voTP(.13,b,.94))}}),0xe8d8b0,0,0,0,4.8,10,4.8,q);mesh(voForm('TIn2',n=>{for(let i=0;i<24;i++){const a=.62+i*.21,b=a+.21,q=(v,w,k)=>voTP(v,w,k),l=(v,k)=>{const A=q(v,a,k),B=q(v,b,k);return[(A[0]+B[0])/2,A[1],(A[2]+B[2])/2]};[.925,.955].forEach((k,j)=>{const A=q(.02,a,k),B=q(.02,b,k),C=l(.12,k);j?n.tri(B,A,C):n.tri(A,B,C)})}}),0x9a2f28,0,0,0,4.8,10,4.8,q);
    [[-2.6,-1.6,.9],[-2.6,1.6,-.9+3.14]].forEach((p,i)=>{const b=grp(p[0],.1,p[1],q);b.rotation.y=i?2.2:1;box(1.5,.1,2.2,WEB[i*2],0,.06,.5,b);for(let k=0;k<3;k++)box(1.5,.12,.16,[0xf4ead2,0x2a5a8a,0xf0b02c][k],0,.07,-.2+k*.6,b);const l=box(1.2,1.5,.08,0xd0a868,0,.75,-.7,b,true);l.rotation.x=-.35;for(let k=0;k<6;k++){const w=box(1.24,.03,.1,0x9a7040,0,.2+k*.22,-.5-k*.085,b);w.rotation.x=-.35}R.k(-2.6+p[0],-5+p[1],.8)});
    [[-.6,-3.2,.2],[.6,-3,-.2],[-.4,3.2,3.2]].forEach((p,i)=>{const b=grp(p[0],.1,p[1],q);b.rotation.y=p[2];box(1.1,.75,.4,0xe0c898,0,.38,0,b,true);[-1,1].forEach(s=>{const d=box(.28,.28,.03,0xb03028,s*.25,.4,.21*(i===2?1:1),b);d.rotation.z=.785;box(.1,.75,.03,0x2a5a8a,s*.48,.38,.21,b)});box(1.12,.06,.44,0xb03028,0,.68,0,b)});R.kasten(-2.6,-8.2,2.2,.7,0);R.k(-3,-1.8,.6)}
  /* ein Tipi wird aufgebaut: Stangen stehen, eine wird gerade angelegt, die Plane liegt bereit */
  {const q=grp(9.4,0,6,g);mesh(voTipiStangen(13,4),0xc8a874,0,0,0,3,7.2,3,q,true);const st=grp(2.95,0,.2,q);mesh(voForm('Stg',n=>n.stab([0,0,0],[-.46,.89,0],.0078,5,.005)),0xc8a874,0,0,0,9,9,9,st,true);bewegt(st,t=>{st.rotation.z=-.12-Math.abs(Math.sin(t*.6))*.28});
    for(let i=0;i<13;i++)if(i>=4){const a=(i+.5)/13*6.283;R.k(9.4+Math.cos(a)*2.9,6+Math.sin(a)*2.9,.15)}
    const a=voR(R,12.6,7.9,-2.2,1,{st:'kurz',j:0x3a4254,druck:0});voArmB(a,-1,t=>[-.1,1.9+Math.sin(t*1.2)*.12,.6]);voArmB(a,1,t=>[.2,2.1+Math.sin(t*1.2)*.12,.6]);const b=voR(R,10.9,9.3,-2.8,6,{st:'cap',j:0xf4f0e6,druck:3});armSchwung(b,'al',2.5,.3,2,0);
    const pl=grp(6.1,0,9.3,g);pl.rotation.y=.5;for(let i=0;i<4;i++)box(2.4-i*.2,.2,1.5-i*.12,i%2?0xe4dac0:0xf2ead6,i*.05,.14+i*.2,0,pl,true);box(.16,.86,1.56,0x9a7040,.5,.48,0,pl);R.kasten(6.1,9.3,2.5,1.6,.5)}
  /* Großmutter erzählt, Kinder hören zu; Sternen-Decke weht an der Leine */
  {const p=R.P(-6.3,5.6);feuer(p[0],p[1],.5);voStuhl(g,-8.4,5,1.3,0x2f7fc8);const o=voMensch(g,-8.35,5.05,1.3,0,{alt:1,frau:1,st:'zopf',sitzt:1,y:.7,j:0x7a5ac0,h:0x3a4254,brille:1,kette:1});o.g.rotation.y=1.35;voArmB(o,-1,t=>[-.45+Math.sin(t*1.3)*.12,1.75+Math.sin(t*2.1)*.15,.62]);voArmB(o,1,t=>[.4,1.6+Math.sin(t*1.7+1)*.2,.6]);R.k(-8.4,5,.7);
    [[-6.9,7.7,-2.6,7,0xf0b02c],[-5,7.1,-2.2,3,0x3a9a6a],[-4.6,4.6,-1.2,10,0xe86a8a]].forEach((q,i)=>{R.i('rund',q[0],.11,q[1],.85,.05,.85,WEB[(i*3+1)%8]);const k=voMensch(g,q[0],q[1],q[2],q[3],{kind:1,sitzt:1,y:.14,j:q[4],druck:i,st:['pferd','cap','zopf'][i]});if(i===1)armSchwung(k,'ar',2.6,.2,3,0);R.k(q[0],q[1],.55)});
    [[-14,5.2],[-10.6,7.6]].forEach(q=>{cyl(.08,3.4,0x7a5638,q[0],1.7,q[1],g,true);R.k(q[0],q[1],.15)});deStab(g,[-14,3.2,5.2],[-10.6,3.2,7.6],.02,0xe8e0d0);const d=grp(-12.3,3.2,6.4,g);d.rotation.y=-.615+Math.PI*0;const e=grp(0,-1.36,0,d);voSternDecke(e,.9);const e2=grp(0,0,-.001,e);e2.rotation.y=Math.PI;voSternDecke(e2,.9);bewegt(d,t=>{d.rotation.x=Math.sin(t*1.2)*.1});R.linie(-13.6,5.5,-11,7.3,.15)}
  /* Beeren trocknen auf Gestellen */
  {const q=grp(5.2,0,12.4,g);q.rotation.y=-.35;[0,1].forEach(j=>{const y=1.3+j*.9;box(3.2,.06,1.1,0xd8bc88,0,y,0,q,true);for(let i=0;i<60;i++){const c=q;}[-1,1].forEach(s=>box(3.3,.1,.08,0x8a6238,0,y+.04,s*.56,q))});[[-1.5,-.5],[1.5,-.5],[-1.5,.5],[1.5,.5]].forEach(p=>cyl(.07,2.6,0x8a6238,p[0],1.3,p[1],q,true));
    const c=Math.cos(-.35),s=Math.sin(-.35);for(let j=0;j<2;j++)for(let i=0;i<44;i++){const a=-1.45+(i%11)*.29,b=-.4+Math.floor(i/11)*.26;R.i('blm',5.2+a*c+b*s,1.38+j*.9,12.4-a*s+b*c,.1,.09,.1,j?0x5a1e3a:0xa02838)}R.kasten(5.2,12.4,3.4,1.2,-.35);
    const m=voR(R,4.6,10.9,.1,2,{frau:1,st:'offen',j:0xf08030,rock:0x2c4468,band:1});voArm(m,1,[.25,1.2,.5],null,h=>{sph(.125,m.haut,0,0,0,h);cyl(.3,.18,0xc89a5a,-.2,.05,.2,h);sph(.26,0x8a2440,-.2,.12,.2,h,1,.4,1)});voArmB(m,-1,t=>[-.2,1.15+Math.abs(Math.sin(t*1.4))*.25,.6+Math.abs(Math.sin(t*1.4))*.15])}
  /* Pickup, Schülerin mit Tablet, Pferde */
  voAuto(R,-6.4,11.9,-.48,0xb8342a);voLampe(R,3.9,6.9,-.5);{const m=voR(R,4.4,2.2,-2.6,8,{kind:1,frau:1,st:'pferd',ruck:0xf0b02c,j:0x20a0a0});voTablet(m)}
  stPferd(R,1.6,-14.4,.2,{k:0,schecke:1,halfter:1});stPferd(R,8.6,-5,2.6,{k:1,halfter:1});for(let i=0;i<6;i++)R.i('con',1.8+Math.cos(i)*.5,.25,-11.4+Math.sin(i)*.4,.14,.5,.14,0xd8b850);
  voRand(R,16,(x,z,i)=>{if(i%6===0)weSalbei(x,z,.8);else{svGras(x,z,1.4);svGras(x+.7,z+.4,1.1);if(i%3===1)blumeI(x-.6,z,i%6)}})}

/* ==================== 2 Langhaus der Haudenosaunee ==================== */
const VO_LP=[[4,0],[4.05,1.5],[3.95,2.9],[3.45,4.3],[2.2,5.5],[0,6.05]];
function voMaisZopf(par,x,y,z,l,k){for(let i=0;i<5;i++)for(const s of [-1,1]){const c=cone(.1,.4,[[0xf2c840,0xf6e8b8],[0xf6e8b8,0xc8d0e0],[0x9a3a3a,0xf2c840]][k%3][i%2],x+s*.12,y-.25-i*l/5,z+(i%2)*.05,par);c.rotation.z=Math.PI+s*.5}box(.08,l,.06,0xd8c890,x,y-l/2,z,par)}
function ortLanghaus(){const R=rahmen('Langhaus der Haudenosaunee'),g=R.g;voBoden(R,16,0xa0aa58,[0xaab462,0x909c4e,0xb4b068]);R.sch(6,7,4.4,0xc0a068,.08);
  const A=.8,CX=-2.6,CZ=-4.1,L=9.5,c=Math.cos(A),s=Math.sin(A),Q=(x,z)=>[CX+x*c+z*s,CZ-x*s+z*c],h=grp(CX,0,CZ,g);h.rotation.y=A;const hu=grp(0,0,0,h);
  /* Boden, Gerüst aus Stangen (bleibt sichtbar) */
  box(8,.1,L*2,0xa8845a,0,.05,0,h);box(3.8,.06,L*2,0xb8966a,0,.1,0,h);
  voTeil(h,'LHg',n=>{for(let i=0;i<=8;i++){const z=-L+.15+i*(2*L-.3)/8;[-1,1].forEach(q=>{for(let j=0;j<5;j++)n.stab([q*(VO_LP[j][0]-.14),VO_LP[j][1],z],[q*(VO_LP[j+1][0]-(j===4?0:.14)),VO_LP[j+1][1]-.12,z],.08,5)});n.stab([-2.05,0,z],[-2.05,4.6,z],.09,5);n.stab([2.05,0,z],[2.05,4.6,z],.09,5);n.stab([-3.4,4.2,z],[3.4,4.2,z],.06,4)}[-1,1].forEach(q=>[[3.85,1.5],[3.3,4.15],[2.05,4.6]].forEach(p=>n.stab([q*p[0],p[1],-L],[q*p[0],p[1],L],.055,4)))},0x9a7648,0,0,0,1,true);
  /* Rindenplatten, dachziegelartig, in vier Brauntönen */
  [0,1,2,3].forEach(f=>voTeil(hu,'LHr'+f,n=>{const m=9;for(let i=0;i<m;i++)for(let j=0;j<5;j++)[-1,1].forEach((q,w)=>{if((i*3+j*5+w*2)%4!==f)return;const z0=-L+i*2*L/m-.12,z1=z0+2*L/m+.2,d=((i+j)%2)*.07,a=VO_LP[j],b=VO_LP[j+1],k0=.16+d,k1=.06+d*.6,p=(P,k,z)=>[q*(P[0]?P[0]+k:0),P[1]+(P[1]>2?k:0),z];if(j===4&&(i===2||i===6)){const m2=[b[0]*.0+.75,b[1]-.2];const bb=[.75,5.87];const A0=p(a,k0,z0),A1=p(a,k0,z1),B1=p(bb,k1,z1),B0=p(bb,k1,z0);q>0?n.beid(A1,A0,B0,B1):n.beid(A0,A1,B1,B0);return}const A0=p(a,k0,z0),A1=p(a,k0,z1),B1=p(b,k1,z1),B0=p(b,k1,z0);if(j){const D=[b[0]-a[0],b[1]-a[1]],l=.22/Math.hypot(D[0],D[1]);[A0,A1].forEach(P=>{P[0]-=q*D[0]*l;P[1]-=D[1]*l})}q>0?n.beid(A1,A0,B0,B1):n.beid(A0,A1,B1,B0)})},[0x8a6848,0x7a5a3e,0x977452,0x6c5038][f],0,0,0,1,true));
  /* äußere Haltestangen */
  voTeil(hu,'LHa',n=>{for(let i=0;i<=9;i++){const z=-L+.1+i*(2*L-.2)/9;[-1,1].forEach(q=>{for(let j=0;j<5;j++){const a=VO_LP[j],b=VO_LP[j+1],w=.27;n.stab([q*(a[0]+w),a[1]+(a[1]>2?w:0),z],[q*(b[0]?b[0]+w:0),b[1]+w*(b[1]>2?1:0),z],.065,4)}})}[-1,1].forEach(q=>[[4.35,1.4],[4.2,3.05],[2.5,5.75]].forEach(p=>n.stab([q*p[0],p[1],-L-.1],[q*p[0],p[1],L+.1],.06,4)))},0xb89262,0,0,0,1,true);
  /* Giebelwände: vorn offener Eingang (3,8 breit), hinten kleine Tür mit Vorhang */
  [1,-1].forEach(e=>{const G=grp(0,0,e*L,hu);if(e<0)G.rotation.y=Math.PI;for(let i=0;i<8;i++){const x=-3.5+i,dach=x=>{const a=Math.abs(x);for(let j=1;j<6;j++)if(a>=VO_LP[j][0])return VO_LP[j][1]+(VO_LP[j-1][1]-VO_LP[j][1])*(a-VO_LP[j][0])/((VO_LP[j-1][0]-VO_LP[j][0])||1);return 6},H=Math.min(dach(Math.abs(x)+.35),5.8),tuer=e>0&&Math.abs(x)<1.9,y0=tuer?3.8:0;box(1.04,H-y0,.14,[0x8a6848,0x7a5a3e,0x977452][(i*2)%3],x,(H+y0)/2,0,G,true)}[1.2,2.6].forEach(y=>{[-1,1].forEach(q=>{const b=e>0?1.95:3.9;box(b,.12,.12,0xb89262,e>0?q*2.95:0,y,.12,G)})});box(7,.14,.14,0xb89262,0,3.8,.12,G);[-1,1].forEach(q=>box(.16,3.8,.18,0x9a7648,q*(e>0?1.98:1.1),1.9,.1,G));if(e<0){box(2,3.2,.08,0xb4552e,0,1.75,.12,G);for(let i=0;i<3;i++)box(2,.12,.1,0xf0d8a0,0,.8+i*.9,.13,G)}
    /* Vordach */if(e>0){const v=box(5,.12,1.5,0x7a5a3e,0,4.25,.8,G,true);v.rotation.x=.18;[-1,1].forEach(q=>cyl(.09,4,0x9a7648,q*2.3,2,1.4,G,true))}});
  /* Schlafbänke an beiden Seiten mit Decken, oben Ablage mit Körben; Maiszöpfe; Feuerstellen; Rauch */
  [-1,1].forEach(q=>{box(1.6,.14,17.4,0x9a7648,q*3.05,.85,-.6,h,true);box(1.5,.1,17.4,0x9a7648,q*3.15,3.1,-.6,hu);for(let i=0;i<6;i++){const z=-8+i*2.9;box(1.4,.12,2.3,[0xb4552e,0x2f6f9f,0xd8a030,0x4a8a5a,0x8a4a7a,0xc8b080][(i+(q>0?3:0))%6],q*3.05,.98,z,h);for(let k=0;k<2;k++)box(1.42,.04,.16,0xf4ead2,q*3.05,1.06,z-.6+k*1.2,h);box(1,.2,.5,0xf4ead2,q*3.1,1.1,z-.85,h);const K=cyl(.32,.45,[0xc89a5a,0xa87840][i%2],q*3,3.38,z+.4,hu);cyl(.34,.06,0x8a5a30,q*3,3.6,z+.4,hu);box(.14,.8,.14,0x9a7648,q*2.35,.4,z+1.4,h)}for(let i=0;i<9;i++)voMaisZopf(h,q*2.05,4.3,-8.2+i*2+(q>0?.5:0),1.4,i)});
  {const a=Q(-4,-L),b=Q(-4,L),d=Q(4,-L),e=Q(4,L);const Li=(p,q,w)=>R.linie(p[0],p[1],q[0],q[1],w||.25);Li(a,b);Li(d,e);Li(a,d);Li(b,Q(-1.95,L));Li(e,Q(1.95,L));const f1=Q(-3,-.6),f2=Q(3,-.6);R.kasten(f1[0],f1[1],1.6,17.4,A);R.kasten(f2[0],f2[1],1.6,17.4,A);[-1,1].forEach(q=>{const v=Q(q*2.3,L+1.4);R.k(v[0],v[1],.14)})}
  [-4.2,3.4].forEach((z,i)=>{const p=Q(0,z);voHerd(R,p[0],p[1],.5);rauch(h,0,6.2,-5.28+i*8.44)});{const m=voMensch(h,1.9,-.6,-1.57,2,{frau:1,st:'offen',j:0xe86a8a,sitzt:1,y:.9});voArmB(m,-1,t=>[-.12,1.3,.5+Math.sin(t*3)*.08]);voArmB(m,1,t=>[.14,1.32,.5-Math.sin(t*3)*.08]);voMaisZopf(m.g,0,1.3,.58,.7,0)}
  {const C=Q(0,0),W=8,D=2*L,wp=R.P(C[0],C[1]),a=A+R.ry;bewegt(hu,()=>{const dx=spieler.position.x-wp[0],dz=spieler.position.z-wp[1],lx=dx*Math.cos(a)-dz*Math.sin(a),lz=dx*Math.sin(a)+dz*Math.cos(a),v=!(Math.abs(lx)<W/2+.1&&Math.abs(lz)<D/2+.2);if(hu.visible!==v)hu.visible=v})}
  /* Garten der drei Schwestern: auf jedem Hügel Mais, daran Bohnen, am Boden Kürbis */
  for(let i=0;i<3;i++)for(let j=0;j<3;j++){const x=-13+i*2.7+j*.5,z=2+j*2.7-i*.1;if(Math.hypot(x,z)>15)continue;R.i('sph',x,.08,z,1.1,.34,1.1,0x7a5638);for(let k=0;k<3;k++){const a=k*2.09+i,px=x+Math.cos(a)*.35,pz=z+Math.sin(a)*.35;R.i('cyl',px,1.5,pz,.06,3,.06,0x6a9a3a);for(let b=0;b<4;b++){const w=b*1.6+k;R.i('con',px+Math.cos(w)*.3,1.1+b*.5,pz+Math.sin(w)*.3,.1,.9,.1,b%2?0x7aae48:0x5f9638)}R.i('con',px,3.15,pz,.12,.5,.12,0xd8b860);R.i('blm',px+.12,1.75,pz+.05,.1,.28,.1,0xf2c840);for(let b=0;b<3;b++)R.i('blm',px+Math.cos(b*2.4)*.13,.6+b*.55,pz+Math.sin(b*2.4)*.13,.2,.14,.2,0x2f7a3a);if(k===1)for(let b=0;b<2;b++)R.i('box',px-.12,1+b*.6,pz+.12,.04,.34,.04,0x8ac850)}
    for(let k=0;k<5;k++){const a=k*1.26+j;R.i('sph',x+Math.cos(a)*1.1,.3,z+Math.sin(a)*1.1,.42,.09,.4,k%2?0x3f8a3a:0x4a9a42)}[0,2.6].forEach(a=>{R.i('sph',x+Math.cos(a+i)*.95,.34,z+Math.sin(a+i)*.95,.3,.24,.3,(i+j)%2?0xf08a28:0xd8a838)});R.k(x,z,.75)}
  {const m=voR(R,-6.2,7.2,-1.2,4,{st:'zopf',j:0x3a9a6a,druck:1});voArm(m,1,[.3,1.15,.45],null,k=>{sph(.125,m.haut,0,0,0,k);cyl(.34,.3,0xc89a5a,0,-.1,.25,k);for(let i=0;i<4;i++)sph(.11,i%2?0xf2c840:0xf08a28,Math.cos(i*1.6)*.16,.1,.25+Math.sin(i*1.6)*.16,k)});armSchwung(m,'al',1.2,.4,1.5,0)}
  /* Lacrosse: Kinder spielen sich den Ball zu, kleines Tor */
  {const K=[[5.6,-5.2],[11.6,-8.6],[12.4,-2.2]],B=sph(.16,0xf2f2ea,0,2,0,g);const ms=K.map((p,i)=>{const n=K[(i+1)%3],m=voR(R,p[0],p[1],Math.atan2(9.6-p[0],-5.4-p[1]),i*2+1,{kind:1,frau:i===1,st:['zopf','pferd','kurz'][i],j:[0x5a3a9a,0xf4f0e6,0x5a3a9a][i],druck:[2,3,2][i],h:0x2a2a34});const H=sph(.56,[0x5a3a9a,0xe8e8ec,0x5a3a9a][i],0,.16,-.05,m.kopf,1.04,.86,1.06);box(.6,.05,.1,0xc8ccd4,0,-.1,.55,m.kopf);box(.6,.05,.1,0xc8ccd4,0,-.28,.52,m.kopf);[-.2,.2].forEach(q=>box(.05,.4,.06,0xc8ccd4,q,-.1,.54,m.kopf));
      const st=k=>{sph(.12,m.haut,0,0,0,k);cyl(.04,1.7,0xc08a50,0,.45,0,k);const r=new THREE.Mesh(bwGeo('voLax',()=>new THREE.TorusGeometry(.22,.04,4,10)),mat(0xc08a50));r.position.set(0,1.45,0);r.scale.set(1,1.4,1);k.add(r);box(.34,.5,.03,0xf2ead0,0,1.42,-.05,k);};voArmB(m,-1,t=>{const u=(t*.55+3-i)%3,w=u>2.7?(u-2.7)/.3:u<.5?1-u/.5:0;return[-.35,1.6+w*.2,.35+w*.25,-.3+w*1.1,0,.15]},st);voArm(m,1,[0,1.25,.45]);return m});
    bewegt(B,t=>{const u=(t*.55)%3,i=Math.floor(u),f=u-i,a=K[i],b=K[(i+1)%3],q=Math.min(1,f/.75);B.position.set(a[0]+(b[0]-a[0])*q,3.2+Math.sin(q*Math.PI)*2,a[1]+(b[1]-a[1])*q)});
    const T=grp(8.6,0,-12.2,g);T.rotation.y=.2;foRohr(T,[[-1.1,0,0],[-1.1,2.2,0],[1.1,2.2,0],[1.1,0,0]],.07,0xe8702a);voTeil(T,'LaxN',n=>{for(let i=0;i<=6;i++){const x=-1.1+i*.366;n.stab([x,2.2,0],[x*.3,0,-1.6],.015,3)}for(let i=1;i<6;i++){const u=i/6;n.stab([-1.1*(1-.7*u),2.2*(1-u),-1.6*u],[1.1*(1-.7*u),2.2*(1-u),-1.6*u],.015,3)}},0xf4f4f0);R.kasten(8.6,-12.8,2.4,1.5,.2)}
  /* Mais stampfen im hohen Holzmörser */
  {cyl(.5,1.5,0x8a5e38,10.2,.75,4.2,g,true);cyl(.56,.2,0x7a5230,10.2,1.45,4.2,g);cyl(.4,.06,0xf2dc90,10.2,1.56,4.2,g);R.k(10.2,4.2,.6);const st=grp(10.2,2.6,4.2,g);cyl(.09,2.2,0xb08450,0,0,0,st,true);[-1,1].forEach(q=>cyl(.17,.75,0xa07444,0,q*.95,0,st));const f=t=>Math.abs(Math.sin(t*2.2))*.55;bewegt(st,t=>{st.position.y=2.55+f(t)});const m=voR(R,10.2,5.9,Math.PI,0,{frau:1,st:'pferd',j:0x20a0a0,rock:0x7a3a5a,band:1});voArmB(m,-1,t=>[-.06,1.5+f(t)/1.3,.95]);voArmB(m,1,t=>[.06,1.75+f(t)/1.3,.95])}
  /* Tisch mit Körben aus Eschenstreifen und Maisblatt-Puppen; Korbflechter, Schulkind, Fahrräder */
  {const t=tischL(g,-5.4,11.6,3.2,1.2,0xb88a56,.45);[-1.1,-.3].forEach((x,i)=>{cyl(.36,.5,[0xd8b070,0xb88a50][i],x,1.27,0,t,true);for(let k=0;k<3;k++)cyl(.375,.06,[0x9a3a5a,0x3a6a5a][i],x,1.12+k*.16,0,t)});[.5,.9,1.3].forEach((x,i)=>{cone(.17,.5,0xe8d498,x,1.26,0,t);sph(.12,0xf0e2b4,x,1.6,0,t);box(.4,.06,.06,0xe8d498,x,1.42,0,t);sph(.13,0xc8a050,x,1.66,-.03,t)});R.kasten(-5.4,11.6,3.3,1.3,.45);voStuhl(g,-6.3,13.1,2.7,0x3a9a6a);const m=voMensch(g,-6.28,13.05,2.7,3,{alt:1,st:'kurz',sitzt:1,y:.7,j:0xd8402f,brille:1});voArmB(m,-1,t=>[-.2+Math.sin(t*2.4)*.1,1.35,.55]);voArmB(m,1,t=>[.18,1.35+Math.sin(t*2.4)*.06,.55],k=>{sph(.125,m.haut,0,0,0,k);cyl(.25,.3,0xd8b070,-.15,0,.12,k)});R.k(-6.3,13.1,.7);
    const s=voR(R,-3.5,9.7,-2.5,9,{kind:1,st:'zopf',ruck:0x2f7fc8,j:0xf0b02c});s.kopf.rotation.x=.25}
  euFahrrad(6.6,12.2,.7,0xd8402f,g).scale.setScalar(1.7);euFahrrad(7.9,11.4,.7,0x2f7fc8,g).scale.setScalar(1.5);R.kasten(7.2,11.8,2.6,2,.7);voLampe(R,3.7,9.6,-.4);
  [[14,.8,.7],[-14.2,-3,.8],[2,-14.6,.9],[12.9,-8,0]].forEach(p=>{if(!p[2])return;const q=R.P(p[0],p[1]);baum(q[0],q[1],p[2]===.8?1:0,p[2])});
  voRand(R,16,(x,z,i)=>{if(i%2)farn(x,z,1.5);else{gras(x,z,1);gras(x+.4,z+.2,.8);blumeI(x-.4,z,i%6)}})}

/* ==================== 3 Platz der Zeichensprache ==================== */
/* Bildtafel: oben das Ding, darunter die Hand dazu (aus der Sicht der Person, die zuschaut) */
function voTafel(R,a,r,k){const x=Math.cos(a)*r,z=Math.sin(a)*r,g=grp(x,0,z,R.g),ry=Math.atan2(-x,-z);g.rotation.y=ry;R.kasten(x,z,3.7,.7,ry);const H=0xd09a6c,H2=0x9a6440;
  [-1,1].forEach(s=>{cyl(.15,5.3,0x8a6238,s*1.75,2.65,0,g,true);sph(.2,0x8a6238,s*1.75,5.35,0,g)});box(3.3,4.2,.16,0xe8dcc0,0,3,0,g,true);foLeucht(g,gBox,0xf4ead2,0,3,.07,3.26,4.1,.05);box(3.7,.18,.34,0x8a6238,0,5.15,0,g,true);box(3.5,.16,.3,0x8a6238,0,.88,0,g);box(3.2,.07,.06,0xd8b888,0,2.95,.1,g);
  box(3.1,4,.06,0xc8b48c,0,3,-.1,g);for(let i=0;i<3;i++){const d=box(.6,.6,.05,[0xb4552e,0x2f6f9f,0xd8a030][(i+k)%3],0,1.9+i*1.1,-.14,g);d.rotation.z=.785}
  const b=grp(0,4,.1,g),q=grp(0,1.75,.12,g),hand=(hx,hy,F,sx,rx,rz,s,ry2)=>{const u=grp(hx,hy,0,q);u.scale.setScalar(s||2.5);u.rotation.set(rx||0,ry2||0,rz||0);voHand(u,sx<0?H:H2===0?H:H,F,sx);cyl(.085,.2,H,0,-.16,0,u)};
  const pfeil=(px,py,rz,l)=>{const p=grp(px,py,.1,q);p.rotation.z=rz;box(l,.07,.04,0xc8402e,0,0,0,p);const s=cone(.14,.24,0xc8402e,l/2+.08,0,0,p);s.rotation.z=-Math.PI/2};
  if(k===0){/* Bison: gebogene Zeigefinger neben dem Kopf = Hörner */const K=0x5a3a24;sph(.62,K,.1,.1,.02,b,1.45,.75,.2);sph(.5,0x3a2418,-.55,.28,.04,b,1.1,1,.22);sph(.34,0x3a2418,-1.02,-.02,.1,b,1,1.05,.3);[-.5,-.2,.6,.85].forEach(x=>box(.14,.5,.08,K,x,-.52,.05,b));[-1,1].forEach(s=>{const h=cone(.07,.3,0xe8dcc0,-1.02+s*.28,.34,.14,b);h.rotation.z=-s*.3});sph(.05,0xffffff,-1.12,.05,.22,b);cyl(.03,.5,0x3a2418,1.02,.02,.05,b).rotation.z=.3;
    sph(.5,0xd09a6c,0,-.02,.02,q,.95,1.1,.3);sph(.52,0x1a1410,0,.2,.0,q,1,.8,.28);[-1,1].forEach(s=>sph(.06,0x1b1b1b,s*.18,.02,.18,q));hand(-.88,.12,[0,2,0,0,0],-1,0,-.3,2.1,1.1);hand(.88,.12,[0,2,0,0,0],1,0,.3,2.1,-1.1)}
  else if(k===1){/* Sonne: Daumen und Zeigefinger als Kreis, Hand wandert im Bogen */foLeucht(b,gSph,0xf8c828,0,0,.08,.46,.46,.1);for(let i=0;i<12;i++){const w=i*.5236,s=box(.3,.1,.05,0xf0a020,Math.cos(w)*.68,Math.sin(w)*.68,.05,b);s.rotation.z=w}
    const u=grp(-.1,-.2,.04,q);const t=new THREE.Mesh(bwGeo('voSonn',()=>new THREE.TorusGeometry(.3,.085,6,14,5.2)),mat(H));t.rotation.z=1.2;u.add(t);sph(.3,H,.12,-.42,0,u,1.15,.9,.4);[0,1,2].forEach(i=>cyl(.07,.34,H,.34+i*.02,-.22-i*.15,.05,u).rotation.z=-1.3);cyl(.2,.4,H,.2,-.72,0,u);voTeil(q,'Bogen',n=>{for(let i=0;i<9;i++){const a=.5+i*.24,c=a+.24,p=(w,r)=>[Math.cos(w)*r,Math.sin(w)*r*.6+.02,0];n.beid(p(a,1.28),p(a,1.36),p(c,1.36),p(c,1.28))}},0xc8402e,0,0,.1);const pf=cone(.14,.26,0xc8402e,-1.13,.3,.1,q);pf.rotation.z=2.5}
  else if(k===2){/* Freund: Zeige- und Mittelfinger aneinander, Hand steigt bis zum Gesicht */[-1,1].forEach(s=>{sph(.3,s<0?0xc68a5e:0x98603e,s*.42,.28,.06,b,1,1,.3);sph(.32,0x1a1410,s*.42,.42,.05,b,1,.7,.28);box(.6,.6,.1,s<0?0x2f7fc8:0xd8402f,s*.42,-.3,.05,b);[-1,1].forEach(e=>sph(.04,0x1b1b1b,s*.42+e*.1,.3,.15,b));box(.14,.03,.03,0x8a2a2a,s*.42,.16,.15,b)});box(.9,.14,.08,0xc68a5e,0,-.14,.12,b);hand(-.1,-.15,[0,1,1,0,0],-1,0,0,3.2);pfeil(1,0,1.57,.8)}
  else if(k===3){/* Wasser: hohle Hand zum Mund */[0,1,2].forEach(i=>voPlatte(b,'Well',[[-1.1,0],[-.6,.18],[-.1,0],[.4,.18],[.9,0],[1.1,.06],[1.1,-.12],[.9,-.16],[.4,.02],[-.1,-.16],[-.6,.02],[-1.1,-.16]],[0x3a7ac8,0x5a9ae0,0x2a62a8][i],0,-.42+i*.34,.04,1));const tr=sph(.16,0x5a9ae0,.75,.75,.06,b,1,1.2,.3);
    sph(.5,0xd09a6c,-.75,.06,.02,q,.95,1.1,.3);sph(.52,0x1a1410,-.85,.26,0,q,1,.78,.28);sph(.06,0x1b1b1b,-.48,.12,.18,q);box(.14,.05,.05,0xa84040,-.4,-.16,.16,q);const u=grp(.42,-.3,.06,q);voPlatte(u,'Hohl',[[-.62,.2],[-.3,-.1],[.2,-.18],[.8,-.1],[.8,-.42],[.2,-.5],[-.4,-.36],[-.72,.06]],H,0,0,0,1,1,0,.2);sph(.2,0x5a9ae0,-.12,.0,.12,u,1.7,.5,.5);pfeil(.55,.5,Math.PI-.2,.7)}
  else if(k===4){/* Tipi: die Zeigefinger beider Hände berühren sich oben */voPlatte(b,'TipiB',[[-.75,-.6],[.75,-.6],[.1,.55],[-.1,.55]],0xf0e0b8,0,0,.03,1,1,1);voPlatte(b,'TipiT',[[-.2,-.6],[.2,-.6],[0,-.08]],0x9a2f28,0,0,.06,1,1,1);[-.3,-.1,.12,.32].forEach(w=>{const s=box(.05,.5,.04,0x8a6238,-w*.6,.72,.05,b);s.rotation.z=w});box(1.3,.1,.05,0x9a2f28,0,-.5,.07,b);hand(-.62,-.4,[0,1,0,0,0],-1,0,-.5,2.9);hand(.62,-.4,[0,1,0,0,0],1,0,.5,2.9)}
  else{/* Pferd: zwei Finger reiten auf der anderen Hand */const K=0x8a5230;sph(.5,K,0,0,.03,b,1.35,.62,.2);[-.5,-.32,.4,.58].forEach(x=>box(.12,.62,.08,K,x,-.5,.05,b));const n=cyl(.16,.7,K,.66,.35,.04,b);n.rotation.z=-.6;n.scale.z=.1;sph(.22,K,.98,.62,.06,b,1.4,.8,.3);for(let i=0;i<4;i++)sph(.1,0x2a1a12,.4+i*.12,.28+i*.16,.1,b,1,1.4,.4);cyl(.05,.6,0x2a1a12,-.75,-.1,.06,b).rotation.z=-.25;sph(.03,0x1b1b1b,1.02,.68,.14,b);
    const u=grp(0,-.35,0,q);u.rotation.z=1.57;u.scale.setScalar(3);voHand(u,H,[0,1,1,1,1],1);cyl(.085,.3,H,0,-.2,0,u);[-1,1].forEach(s=>{const f=cyl(.085,.75,H2,.1+s*.16,.1,.28+s*.0,q);f.rotation.z=s*.35});sph(.3,H2,.1,.55,.24,q,1.1,.8,.6);cyl(.2,.4,H2,.2,.84,.16,q).rotation.z=-.3}
  return g}
/* die Zeichen mit bewegten Armen: f(Figur, Phase) */
const VO_ZEIGT=[
  (m,p)=>[-1,1].forEach(s=>voArmB(m,s,t=>[s*(.62+Math.sin(t*1.6+p)*.03),2.12+Math.sin(t*1.6+p)*.06,.12,0,-s*1.1,s*.35],h=>voHand(h,m.haut,[0,2,0,0,0],s))),
  (m,p)=>{voArmB(m,-1,t=>{const a=Math.sin(t*.8+p)*1;return[-.1-Math.sin(a)*.62,1.85+Math.cos(a)*.5,.42,-.2,0,a*.5]},h=>{const r=new THREE.Mesh(bwGeo('voRund2',()=>new THREE.TorusGeometry(.12,.034,5,10,5.2)),mat(m.haut));r.position.y=.16;r.rotation.z=1.4;h.add(r);sph(.12,m.haut,.03,0,0,h,1,.9,.6)});voArm(m,1,[.5,1,.15])},
  (m,p)=>{voArmB(m,-1,t=>{const u=.5-.5*Math.cos(t*1.5+p);return[-.3,1.45+u*.55,.62,0,0,0]},h=>voHand(h,m.haut,[0,1,1,0,0],-1));voArm(m,1,[.5,1,.15])},
  (m,p)=>{voArmB(m,-1,t=>{const u=.5-.5*Math.cos(t*1.5+p);return[-.14,1.42+u*.4,.8-u*.16,-1.25+u*.5,0,.5]},h=>voHand(h,m.haut,[1,2,2,2,2],-1));voArm(m,1,[.5,1,.15])},
  (m,p)=>[-1,1].forEach(s=>voArmB(m,s,t=>[s*(.2+Math.abs(Math.sin(t*1.2+p))*.12),1.5,.62,0,0,s*.55],h=>voHand(h,m.haut,[0,1,0,0,0],s)))];
function ortZeichen(){const R=rahmen('Platz der Zeichensprache'),g=R.g;voBoden(R,12,0xc4b264,[0xd0be74,0xb4a458,0xc8b060]);R.sch(0,-.5,10.4,0xd8bc8c,.08);R.sch(0,-.5,6.6,0xc89c68,.11);R.sch(0,-.5,6,0xe2cca0,.14);
  /* Steinkreis-Muster am Boden */
  for(let i=0;i<40;i++){const a=i*.157;R.i('box',Math.cos(a)*6.3,.15,-.5+Math.sin(a)*6.3,.6,.04,.4,[0xb4552e,0x2f6f9f,0xd8a030,0xf4ead2][i%4],-a+1.57)}
  /* große geschnitzte Hand in der Mitte: Zeichen Freund */
  {const q=grp(0,0,-.8,g);bwRund(q,1.75,.5,0xa8a098,0,.36,0,true);bwRund(q,1.4,.4,0xbcb4aa,0,.8,0,true);const u=grp(0,2.6,0,q);u.scale.setScalar(6.2);const H=0xa86a3c;voTeil(u,'Skulp',n=>{const X=[.078,.026,-.026,-.078];n.stab([0,-.36,0],[0,-.1,0],.1,12,.085);X.forEach((x,i)=>{n.stab([x,-.15,0],[x,.13,0],.047,9,.04);if(i<2){const e=i?.4:.37;n.stab([x*.8,.1,0],[x*.8,e,0],.037,10,.032);n.stab([x*.8,e,0],[x*.8,e+.035,0],.032,10,.014)}else{n.stab([x,.12,0],[x,.17,.05],.04,9,.038);n.stab([x,.17,.05],[x,.07,.09],.038,9,.03)}});n.stab([.1,-.1,.01],[.1,.0,.08],.045,9,.04);n.stab([.1,0,.08],[-.01,.07,.125],.04,9,.03)},H,0,0,0,1,true);for(let i=0;i<8;i++){const a=i*.785;R.i('box',Math.cos(a)*1.76,.36,-.8+Math.sin(a)*1.76,.5,.3,.06,[0xb4552e,0x2f6f9f,0xd8a030][i%3],-a+1.57)}R.k(0,-.8,1.9)}
  [0,1,2,3,4,5].forEach(k=>voTafel(R,Math.PI+.12+k*(Math.PI-.24)/5+(0),9.6,k));
  /* Paare: eine Person zeigt, die andere macht es nach */
  const paar=(x,z,w,k,i,o1,o2)=>{const d=1.25,dx=Math.cos(w)*d,dz=Math.sin(w)*d,a=voR(R,x+dx,z+dz,Math.atan2(-dx,-dz)+.35,i,o1),b=voR(R,x-dx,z-dz,Math.atan2(dx,dz)-.35,i+3,o2);VO_ZEIGT[k](a,0);VO_ZEIGT[k](b,-.8);return[a,b]};
  paar(-6.3,.6,0,0,1,{st:'kurz',j:0x2f7fc8},{kind:1,st:'zopf',frau:1,j:0xf08030,ruck:0x7a5ac0});
  {const p=paar(5.9,1,0,2,5,{frau:1,st:'offen',j:0xe86a8a,lang:1},{st:'zopf',j:0x3a4254,druck:1});/* Hörgerät: Auch gehörlose Menschen nutzten und nutzen diese Zeichen */[-1,1].forEach(s=>{sph(.09,0x2f9fe0,s*.52,.08,-.04,p[0].kopf,.6,1.4,1);sph(.05,0xfafafa,s*.53,-.06,.06,p[0].kopf)})}
  paar(-3.5,-5.6,.5,1,2,{frau:1,st:'pferd',j:0xf4f0e6,druck:4},{kind:1,st:'cap',j:0x3a9a6a});
  paar(3.7,-5.4,-.5,3,8,{st:'zopf',alt:1,j:0xd8402f},{kind:1,frau:1,st:'pferd',j:0x20a0a0,druck:0});
  /* Schüler filmt mit dem Tablet; Bänke, Lampen */
  {const m=voR(R,6.6,6.6,-2.4,7,{kind:1,st:'kurz',ruck:0xd8402f,j:0xf0b02c});voTablet(m)}
  [[-7.6,5.9,2.3],[8.8,4.6,-2.0]].forEach(p=>{weBank(g,p[0],p[1],p[2],3);R.kasten(p[0],p[1],3.1,.9,p[2])});voLampe(R,-4.2,8.8,.4);voLampe(R,4.4,9.2,-.4);
  voRand(R,12,(x,z,i,lx,lz)=>{if(lz<-1&&i%2)return;if(i%5===0)weSalbei(x,z,.7);else{svGras(x,z,1.3);if(i%2)blumeI(x+.5,z+.3,i%6)}},26)}

/* ==================== 4 Wigwam und Kanubau der Anishinaabe ==================== */
/* Kuppel: Punkt bei Höhe v 0-1 (Anteil der Wölbung) und Winkel a */
function voKP(v,a,k){const w=v*1.5708,r=Math.pow(Math.cos(w),.62)*(k||1);return[Math.cos(a)*r,Math.pow(Math.sin(w),.9)*(k||1),Math.sin(a)*r]}
/* Kanu: Schnitt bei t -1 bis 1; w halbe Breite, d Tiefe, st Sprung (hohe Enden) */
function voKanuP(t,q,o){const b=Math.pow(Math.max(0,1-Math.pow(Math.abs(t),o.p||2.4)),.75),W=o.w*b,top=o.h+o.st*Math.pow(Math.abs(t),3.2),bo=o.kiel*Math.pow(Math.abs(t),5),a=q*1.5707;return[t*o.l,bo+(top-bo)*(1-Math.pow(Math.max(0,Math.cos(a)),.75)),Math.sign(q)*Math.pow(Math.abs(Math.sin(a)),.7)*W]}
function voKanuGeo(k,o){return voForm('K'+k,n=>{const T=14,S=8;for(let i=0;i<T;i++)for(let j=0;j<S;j++){const t0=-1+2*i/T,t1=-1+2*(i+1)/T,q0=-1+2*j/S,q1=-1+2*(j+1)/S;n.beid(voKanuP(t0,q0,o),voKanuP(t1,q0,o),voKanuP(t1,q1,o),voKanuP(t0,q1,o))}})}
const VO_K1={l:3.4,w:.82,h:.95,st:.62,kiel:.25};
function voKanu(par,x,y,z,ry,o){const g=grp(x,y,z,par);g.rotation.y=ry;const K=VO_K1,E=0xc08a4c;mesh(voKanuGeo('A',K),E,0,0,0,1,1,1,g,true);
  /* Nähte mit dunklem Harz, Spanten, Bordrand, Querhölzer */
  voTeil(g,'Kn',n=>{[-.9,-.55,-.18,.2,.58,.9].forEach(t=>{for(let j=0;j<8;j++){const a=voKanuP(t-.012,-1+j/4,K),b=voKanuP(t-.012,-.75+j/4,K),c=voKanuP(t+.012,-.75+j/4,K),d=voKanuP(t+.012,-1+j/4,K),f=p=>[p[0],p[1]-.012,p[2]*1.018];n.beid(f(a),f(b),f(c),f(d))}})},0x2a1e18);
  if(!o||!o.bau){voTeil(g,'Kb',n=>{for(let i=0;i<14;i++)[-1,1].forEach(s=>{const a=voKanuP(-1+i/7,s,K),b=voKanuP(-1+(i+1)/7,s,K);n.stab(a,b,.045,4)});[-.55,-.2,.2,.55].forEach(t=>{const a=voKanuP(t,-1,K),b=voKanuP(t,1,K);n.stab(a,b,.04,4)})},0xd8b070);voTeil(g,'Kr',n=>{for(let i=-7;i<=7;i++)for(let j=0;j<6;j++){const f=q=>{const p=voKanuP(i*.115,q,K);return[p[0],p[1]+.03,p[2]*.95]},a=f(-1+j/3),b=f(-1+(j+1)/3);n.stab(a,b,.028,3)}},0xd0a060)}
  return g}
function voReis(R,x,z,h){R.i('cyl',x,h/2,z,.035,h,.035,0x8ab04a);R.i('con',x,h+.15,z,.07,.6,.07,0xc8a858);R.i('con',x+.12,h*.55,z,.05,h*.8,.05,0x9ac05a)}
function ortWigwam(){const R=rahmen('Wigwam und Kanubau der Anishinaabe'),g=R.g;voBoden(R,15,0x9cae5c,[0xa8b866,0x8a9e50,0xb0b06a],[[-6.2,-5.4,6.6],[0,4,5.6]]);R.sch(0,4,4.6,0xc4a670,.08);R.sch(-6.2,-5.4,5.4,0xb89a62,.08);
  /* Kuppelhaus: gebogene Stangen, Birkenrinde in Bahnen, Eingang vorn rechts */
  {const x=-6.2,z=-5.6,r=4.7,h=5.2,A=-.75,q=grp(x,0,z,g);q.rotation.y=A;const hu=grp(0,0,0,q),ga=.4;
    mesh(voForm('WSt',n=>{for(let i=0;i<14;i++){const a=(i+.5)/14*6.2832;for(let j=(i===0||i===13)?3:0;j<6;j++)n.stab(voKP(j/6,a,.97),voKP((j+1)/6*.995,a,.97),.012,4)}[.28,.5,.72].forEach(v=>{for(let i=0;i<14;i++){if(v<.45&&(i===0||i===13))continue;n.stab(voKP(v,i/14*6.2832,.97),voKP(v,(i+1)/14*6.2832,.97),.011,4)}})}),0x9a7648,0,0,0,r,h,r,q,true);
    [0,1,2].forEach(f=>mesh(voForm('WR'+f,n=>{const V=[0,.27,.5,.72,.9];for(let j=0;j<4;j++){const C=j<2?13:14;for(let i=0;i<C;i++){if((i*2+j)%3!==f)continue;const a0=j<2?ga+(6.2832-2*ga)*i/C:i/C*6.2832,a1=j<2?ga+(6.2832-2*ga)*(i+1)/C:(i+1)/C*6.2832,k0=1.035-j*.004+(i%2)*.012,k1=1.0-j*.002+(i%2)*.01,v0=V[j],v1=V[j+1]+.03;for(let s=0;s<2;s++){const b0=a0+(a1-a0)*s/2,b1=a0+(a1-a0)*(s+1)/2;n.beid(voKP(v0,b1,k0),voKP(v0,b0,k0),voKP(v1,b0,k1),voKP(v1,b1,k1))}}}}),[0xece2cc,0xd8c49c,0xc8aa7a][f],0,0,0,r,h,r,hu,true));
    /* dunkle Querstriche der Birkenrinde, äußere Haltestangen */
    mesh(voForm('WQ',n=>{for(let i=0;i<90;i++){const v=.04+((i*37)%80)/100,a=ga+.15+((i*53)%100)/100*(6.2832-2*ga-.3),w=.04+(i%3)*.02,k=1.052;n.vier(voKP(v,a+w,k),voKP(v,a,k),voKP(v+.011,a,k),voKP(v+.011,a+w,k))}}),0x4a3a30,0,0,0,r,h,r,hu);
    mesh(voForm('WA',n=>{for(let i=0;i<7;i++){const a=ga+.45+i*(6.2832-2*ga-.9)/6;for(let j=0;j<5;j++)n.stab(voKP(j*.18,a,1.06),voKP((j+1)*.18,a,1.06),.01,4)}[.3,.56].forEach(v=>{for(let i=0;i<16;i++){const a=ga+(6.2832-2*ga)*i/16,b=ga+(6.2832-2*ga)*(i+1)/16;n.stab(voKP(v,a,1.06),voKP(v,b,1.06),.01,4)}})}),0xa8824e,0,0,0,r,h,r,hu,true);
    mesh(voForm('WT',n=>{[-1,1].forEach(s=>{for(let j=0;j<4;j++)n.stab(voKP(j*.125,s*ga,1.03),voKP((j+1)*.125,s*ga,1.03),.016,5)});const a=voKP(.5,ga,1.03),b=voKP(.5,-ga,1.03);n.stab(a,b,.016,5)}),0x8a6238,0,0,0,r,h,r,hu);
    /* innen: Matten, Feuerstelle, Liegen mit Decken, Körbe aus Birkenrinde */
    bwRund(q,4.4,.06,0xc8b078,0,.12,0);voHerd(R,x,z,.6);[[2.0,0],[3.14,1],[4.28,2]].forEach(p=>{const b=grp(Math.cos(p[0])*3.2,0,Math.sin(p[0])*3.2,q);b.rotation.y=-p[0]+1.57;box(2.4,.4,1.2,0x9a7648,0,.3,0,b,true);box(2.3,.1,1.1,[0xb4403a,0x2f6f9f,0x3a8a5a][p[1]],0,.55,0,b);for(let i=0;i<3;i++)box(.14,.04,1.12,0xf4ead2,-.6+i*.6,.61,0,b);const c=Math.cos(A),s=Math.sin(A),bx=Math.cos(p[0])*3.2,bz=Math.sin(p[0])*3.2;R.k(x+bx*c+bz*s,z-bx*s+bz*c,1)});
    [[-1.2,-2.9,.5],[-.3,-3.3,.4],[-1.4,2.9,.5],[1.1,-3.4,.45]].forEach((b,i)=>{const k=grp(b[0],.14,b[1],q);k.rotation.y=i;voQuader(k,b[2]*2,b[2]*1.7,b[2]*1.5,.74,.8,[0xe8dcc0,0xd0a870][i%2],0,0,0,true);box(b[2]*1.6,.07,b[2]*1.35,0x7a4a2a,0,b[2]*1.68,0,k);sph(b[2]*.5,[0x7a6a3e,0x8a2440,0x7a6a3e,0xd8a838][i],0,b[2]*1.6,0,k,1.2,.4,1)});box(2,.05,3,0xb8925a,2.35,.18,0,q);for(let i=0;i<5;i++)box(2.02,.02,.12,[0x9a3a2a,0x3a6a4a][i%2],2.35,.21,-1.1+i*.55,q);
    const c=Math.cos(A),s=Math.sin(A);for(let i=0;i<13;i++){const a=ga+.12+i/13*(6.2832-2*ga-.24),b=ga+.12+(i+1)/13*(6.2832-2*ga-.24),P=w=>{const X=Math.cos(w)*r,Z=Math.sin(w)*r;return[x+X*c+Z*s,z-X*s+Z*c]},u=P(a),v=P(b);R.linie(u[0],u[1],v[0],v[1],.2)}voInnen(R,hu,x,z,r*.95)}
  /* Teich mit Wildreis und Ernte-Kanu: eine Person stakt, eine klopft die Körner mit zwei Stöcken ins Boot */
  {const x=7.4,z=-5,r=5.4,p=R.P(x,z);teichBau(p[0],p[1],r);for(let i=0;i<70;i++){const a=i*2.4,q=r*(.62+.34*((i*13)%10)/10);const X=x+Math.cos(a)*q,Z=z+Math.sin(a)*q;if(Math.abs(Z-z)<1.5&&Math.abs(X-x)<4.4)continue;voReis(R,X,Z,1.5+(i%4)*.25)}for(let i=0;i<14;i++){const X=x-3.6+(i%7)*1.2,Z=z+(i<7?-1.75:1.75);voReis(R,X,Z,1.7+(i%3)*.2)}
    const k=grp(x,.12,z,g),b=voKanu(k,0,0,0,0);k.userData.fahrt=1;sph(.6,0x9a8a4a,.2,.35,0,b,1.6,.4,.9);
    const m=voMensch(b,-1.9,0,Math.PI/2,1,{st:'cap',j:0x3a4254,weste:0xf08030});m.g.position.y=.12;const st=grp(-1.55,0,.62,b);voArm(m,-1,[-.35,1.75,.5]);voArm(m,1,[.3,1.35,.55]);const sta=cyl(.045,5.4,0xb8925a,0,1.9,0,st,true);st.rotation.z=.12;const n=voMensch(b,1.5,0,-Math.PI/2,2,{frau:1,st:'pferd',j:0xe86a8a,weste:0x2f7fc8,sitzt:1,y:.5});[-1,1].forEach(s=>voArmB(n,s,t=>[s*(.5-Math.max(0,Math.sin(t*2.6+s))*.25),1.55+Math.sin(t*2.6+s)*.18,.4,1.2,0,s*(.9-Math.max(0,Math.sin(t*2.6+s))*.7)],h=>{sph(.12,n.haut,0,0,0,h);cyl(.035,.95,0xd8b070,0,.42,0,h)}));
    bewegt(k,t=>{k.position.x=x+Math.sin(t*.25)*.7;k.position.y=.13+Math.sin(t*1.1)*.03;k.rotation.z=Math.sin(t*.9)*.02});const e=grp(0,0,0,g),en=ente(e);schwimm(e,x-.2,z,4.3,3.1,.09,0,.1);leben(en)}
  /* fertiges Kanu auf Böcken am Ufer */
  {const k=voKanu(g,9.7,.75,4.6,.35);[-1.6,1.6].forEach(q=>{const X=9.7+q*Math.cos(.35),Z=4.6-q*Math.sin(.35),b=grp(X,0,Z,g);b.rotation.y=.35;[-1,1].forEach(s=>{const c=cyl(.07,1.3,0x8a6238,0,.55,s*.45,b);c.rotation.x=-s*.5});cyl(.06,1.3,0x8a6238,0,.74,0,b).rotation.x=Math.PI/2});R.kasten(9.7,4.6,6.8,1.7,.35);[0,1].forEach(i=>{const p=grp(8.2+i*.5,1.02,4.9-i*.2,g);p.rotation.y=.35;p.rotation.z=.1;box(2,.07,.07,0xd8b070,0,.35,0,p);box(.8,.05,.28,0xd8b070,1.2,.35,0,p)})}
  /* Kanu im Bau: Rindenhülle zwischen Pflöcken, Steine halten sie unten, Spanten werden eingesetzt */
  {const q=grp(-7.6,0,6.2,g);q.rotation.y=.5;box(7.6,.1,2.6,0xa8885a,0,.09,0,q);const b=voKanu(q,0,.14,0,0,{bau:1});for(let i=0;i<8;i++)[-1,1].forEach(s=>{const p=voKanuP(-.82+i*.234,s,VO_K1);const c=cyl(.055,1.6,0x9a7648,p[0],.75,p[2]+s*.12,q,true);c.rotation.x=s*.1});
    voTeil(b,'KBr',n=>{for(let i=-7;i<=0;i++)for(let j=0;j<6;j++){const f=q=>{const p=voKanuP(i*.115,q,VO_K1);return[p[0],p[1]+.03+(Math.abs(q)>.9?.12:0),p[2]*.95]};n.stab(f(-1+j/3),f(-1+(j+1)/3),.032,4)}},0xe0b878);voTeil(b,'KBb',n=>{for(let i=0;i<14;i++)[-1,1].forEach(s=>n.stab(voKanuP(-1+i/7,s,VO_K1),voKanuP(-1+(i+1)/7,s,VO_K1),.045,4));[-.4,0,.4].forEach(t=>n.stab(voKanuP(t,-1,VO_K1),voKanuP(t,1,VO_K1),.04,4))},0xe0b878);[.7,1.2,1.7,2.2].forEach((x,i)=>sph(.2,0x8a8f96,x,.34,(i%2-.5)*.4,q,1.2,.7,1));
    R.kasten(-7.6,6.2,7.2,2.3,.5);const a=voR(R,-8.9,8.9,2.65,3,{st:'zopf',alt:1,j:0x3a6a9a,schuerze:0x8a5e38});voArmB(a,-1,t=>[-.15,1.25+Math.abs(Math.sin(t*3))*.35,.62,.6-Math.abs(Math.sin(t*3))*.8,0,0],h=>{sph(.12,a.haut,0,0,0,h);cyl(.04,.5,0x8a6238,0,.1,.15,h).rotation.x=1.3;cyl(.12,.3,0xb08450,0,.16,.4,h)});voArm(a,1,[.25,1.2,.6]);
    const c=voR(R,-5.1,7,-2.5,5,{frau:1,st:'offen',kind:1,ruck:0x3a9a6a,j:0xf4f0e6,druck:3});voArmB(c,-1,t=>[-.2,1.4+Math.sin(t*2.2)*.12,.55]);voArm(c,1,[.2,1.35,.55]);
    /* Rindenrollen, Wurzelfäden, gebogene Spanten zum Vorrat */
    const v=grp(-11.4,0,1.8,g);v.rotation.y=.3;[[0,.4,0],[.9,.4,.1],[.45,1.1,0]].forEach((p,i)=>{const r=cyl(.4,1.9,[0xece2cc,0xd8c49c,0xece2cc][i],p[0],p[1],p[2],v,true);r.rotation.x=Math.PI/2;const s=cyl(.28,1.94,0xb07a48,p[0],p[1],p[2],v);s.rotation.x=Math.PI/2;for(let k=0;k<3;k++)box(.3,.03,.05,0x4a3a30,p[0],p[1]+.4,-.6+k*.6,v)});R.kasten(-11,1.8,1.9,2,.3);const w=new THREE.Mesh(bwGeo('voWurz',()=>new THREE.TorusGeometry(.34,.07,5,14)),mat(0xb88a50));w.position.set(-10,.16,3.6);w.rotation.x=Math.PI/2;g.add(w)}
  /* Reis rösten im Kessel und in der Korbschale worfeln; Vorräte in Rindenkörben */
  {const x=5.7,z=8.6,p=R.P(x,z);feuer(p[0],p[1],.62);[0,2.1,4.2].forEach(a=>deStab(g,[x+Math.cos(a)*1.1,0,z+Math.sin(a)*1.1],[x,3,z],.05,0x7a5638));cyl(.02,1.2,0x2a2a2e,x,2.4,z,g);const t=voTopf(g,x,1.15,z,.62,0x3a3c42,0x6a5a38);const m=voR(R,7.6,9.5,-2.02,6,{frau:1,st:'zopf',j:0x20a0a0,brille:1});const pad=h=>{sph(.12,m.haut,0,0,0,h);const c=grp(0,0,0,h);cyl(.045,1.9,0xc89a5a,0,-.2,.5,c).rotation.x=-1.0;box(.2,.5,.05,0xc89a5a,0,-.75,1.25,c).rotation.x=-1.0};voArmB(m,-1,t=>[-.1+Math.sin(t*1.8)*.18,1.5,.6+Math.cos(t*1.8)*.12],pad);voArmB(m,1,t=>[.14+Math.sin(t*1.8)*.14,1.65,.45+Math.cos(t*1.8)*.1]);
    const n=voR(R,4.2,11.2,2.5,9,{st:'cap',kind:0,j:0xf0b02c,druck:2});const f=t=>Math.max(0,Math.sin(t*2.4))*.22;voArmB(n,-1,t=>[-.36,1.25+f(t),.55]);voArmB(n,1,t=>[.36,1.25+f(t),.55]);const s=grp(0,1.25,.72,n.g);cyl(.5,.1,0xd8b070,0,0,0,s);cyl(.42,.04,0x7a6a3e,0,.06,0,s);const ko=grp(0,.2,0,s);for(let i=0;i<9;i++)box(.04,.1,.04,0x7a6a3e,Math.cos(i*2.4)*.25,(i%3)*.12,Math.sin(i*2.4)*.25,ko);bewegt(s,t=>{s.position.y=1.28+f(t);ko.position.y=f(t)*3});
    [[9.4,8.2],[10,7.4],[10.4,8.4]].forEach((q,i)=>{const b=grp(q[0],0,q[1],g);voQuader(b,.9,.8,.7,.72,.8,0xd8bc88,0,0,0,true);box(.7,.08,.6,0x7a4a2a,0,.8,0,b);box(.6,.1,.5,i?0x7a6a3e:0x9a8a4a,0,.82,0,b);box(.92,.08,.72,0x7a4a2a,0,.1,0,b)});R.kasten(9.9,8,1.9,1.6,0)}
  /* Birken, Solarlampe, Schülerin mit Tablet, Fahrrad */
  [[-12.6,-3.6,1.2],[-11.2,-8.2,1.35],[-1,-12.6,1.3],[2.4,-11.8,1.1],[-4.4,-12.8,1.15],[13.9,-1.8,1.1],[-13,6.2,0]].forEach(p=>{if(!p[2])return;const q=R.P(p[0],p[1]);baum(q[0],q[1],3,p[2]);for(let i=0;i<5;i++)R.i('cyl',p[0]+(i%2?.03:-.03),.7+i*.75*p[2],p[1],.175*p[2],.08,.175*p[2],0x3a3430)});
  voLampe(R,-3.4,9.6,.3);{const m=voR(R,-1.4,1.8,-2.4,10,{kind:1,frau:1,st:'zopf',ruck:0xe86a8a,j:0x7a5ac0});voTablet(m)}euFahrrad(-4.6,11.8,.6,0x3a9a6a,g).scale.setScalar(1.6);R.kasten(-4.6,11.8,2.4,.7,.6);
  voRand(R,15,(x,z,i)=>{if(i%2)farn(x,z,1.6);else{gras(x,z,1);blumeI(x+.4,z,i%6);gras(x-.4,z+.3,.8)}})}

/* ==================== 5 Plankenhaus mit Totempfählen (Völker der Nordwestküste) ==================== */
const VOP={holz:0xa8714a,holzD:0x84553a,holzH:0xbd8658,schwarz:0x1e1c20,rot:0xb02a24,tuerkis:0x2f8a88,weiss:0xf0e8d4};
/* Auge in der Form der Küstenkunst: helles Oval, schwarzer Rand, schwarze Mitte */
function voAuge(par,x,y,z,s,ry){const g=grp(x,y,z,par);g.rotation.y=ry||0;sph(1,VOP.schwarz,0,0,0,g,.36*s,.27*s,.05*s);sph(1,VOP.weiss,0,0,.02*s,g,.28*s,.19*s,.055*s);sph(1,VOP.schwarz,0,0,.04*s,g,.14*s,.14*s,.06*s);box(.72*s,.1*s,.1*s,VOP.schwarz,0,.31*s,0,g);return g}
/* ein geschnitztes Wesen im Pfahl: y unten, h hoch, r Pfahldicke */
function voWesen(p,art,y,h,r){const g=grp(0,y,0,p),V=VOP;cyl(r,h,V.holz,0,h/2,0,g,true);cyl(r*1.04,.12,V.schwarz,0,.06,0,g);
  const ky=h*.68,au=(s,d)=>[-1,1].forEach(q=>voAuge(g,q*r*.46,ky+h*.1,r*.86+(d||0),s*r,q*.42));
  if(art==='rabe'){sph(r*1.1,V.schwarz,0,ky,.02,g,1,.86*h/3,1.02);au(1.15,.2*r);const s=voTeil(g,'Schn',n=>{const A=[[-.34,.3,0],[.34,.3,0],[.34,-.22,0],[-.34,-.22,0]],S=[0,-.2,1.75];for(let i=0;i<4;i++)n.tri(A[(i+1)%4],A[i],S);n.vier(A[0],A[1],A[2],A[3])},V.schwarz,0,ky-.1*h,r*.75,r*1.15,true);box(r*.5,r*.1,r*1.5,V.rot,0,ky-.2*h,r*1.35,g);
    [-1,1].forEach(q=>{const f=grp(q*r*.84,h*.28,r*.42,g);f.rotation.y=q*.75;box(r*.85,h*.5,.14,V.tuerkis,0,0,0,f,true);for(let i=0;i<3;i++)box(r*.2,h*.3,.18,V.schwarz,-r*.27+i*r*.27,-h*.08,0,f);sph(1,V.rot,0,h*.17,.06,f,r*.26,h*.06,.08)});[-1,1].forEach(q=>[0,1,2].forEach(i=>box(r*.12,h*.06,r*.3,V.rot,q*r*.35+(i-1)*r*.16,h*.03+.12,r*1.02,g)))}
  else if(art==='baer'){sph(r*1.1,V.holzD,0,ky,0,g,1,.8*h/3,1);[-1,1].forEach(q=>{sph(r*.34,V.holzD,q*r*.72,h*.97,.05,g,1,1.1,.6);sph(r*.2,V.rot,q*r*.72,h*.97,r*.22,g,1,1.1,.4)});au(1.1,.14*r);sph(r*.46,V.holz,0,ky-h*.03,r*1.05,g,1,.6,.8);sph(r*.17,V.schwarz,0,ky+h*.015,r*1.42,g,1.5,.8,.8);box(r*1.1,h*.1,r*.3,V.rot,0,ky-h*.15,r*.95,g);for(let i=0;i<6;i++)box(r*.11,h*.045,r*.1,V.weiss,-r*.42+i*r*.17,ky-h*.13,r*1.1,g);
    [-1,1].forEach(q=>{const a=cyl(r*.2,h*.3,V.holzD,q*r*.8,h*.35,r*.6,g);a.rotation.z=q*.5;a.rotation.x=-.3;sph(r*.26,V.holzD,q*r*.5,h*.27,r*.98,g,1,1,.7);[0,1,2,3].forEach(i=>box(r*.07,h*.06,r*.12,V.schwarz,q*r*.5+(i-1.5)*r*.11,h*.21,r*1.12,g));sph(r*.3,V.holzD,q*r*.62,h*.06,r*.8,g,1,.7,1)});sph(1,V.rot,0,h*.2,r*.93,g,r*.2,h*.08,.1)}
  else{/* Wal: Kopf unten mit Zahnreihe, Brustflossen, Rückenfinne, Atemloch */sph(r*1.12,V.schwarz,0,h*.42,.05,g,1,h*.14,1.04);[-1,1].forEach(q=>voAuge(g,q*r*.5,h*.52,r*1.02,r*1.1,q*.42));box(r*1.4,h*.13,r*.4,V.rot,0,h*.27,r*.9,g,true);for(let i=0;i<7;i++){box(r*.12,h*.045,r*.12,V.weiss,-r*.54+i*r*.18,h*.305,r*1.1,g);box(r*.12,h*.045,r*.12,V.weiss,-r*.54+i*r*.18,h*.235,r*1.1,g)}[-1,1].forEach(q=>{const f=grp(q*r*.9,h*.3,r*.3,g);f.rotation.z=q*.5;box(r*.28,h*.36,r*.5,V.tuerkis,q*r*.2,-h*.03,0,f,true);sph(1,V.schwarz,q*r*.36,0,0,f,.05,h*.1,r*.15)});const fi=voQuader(g,r*.22,h*.5,r*.95,1,.25,V.schwarz,0,h*.66,r*1.0,true);fi.rotation.x=.16;sph(1,V.weiss,0,h*.8,r*1.28,g,r*.14,h*.04,r*.14);sph(1,V.rot,0,h*.64,r*.98,g,r*.26,h*.03,.12)}
  return g}
function voPfahl(R,x,z,ry,W,r,oben){const g=grp(x,0,z,R.g);g.rotation.y=ry;box(r*2.8,.3,r*2.8,0x8a8680,0,.15,0,g,true);let y=.3;W.forEach(w=>{voWesen(g,w[0],y,w[1],r);y+=w[1]});if(oben){/* sitzender Rabe ganz oben */const q=grp(0,y,0,g);sph(r*.85,VOP.schwarz,0,r*.7,0,q,.95,1.1,1.15).castShadow=true;sph(r*.6,VOP.schwarz,0,r*1.75,r*.35,q);const s=cone(r*.28,r*1.3,VOP.schwarz,0,r*1.7,r*1.35,q);s.rotation.x=Math.PI/2;[-1,1].forEach(e=>{voAuge(q,e*r*.4,r*1.9,r*.82,r*.62,e*.75);const f=box(r*.18,r*1.3,r*1.1,VOP.tuerkis,e*r*.85,r*.75,-r*.15,q,true);f.rotation.x=.3;box(r*.2,r*.16,r*.9,VOP.rot,e*r*.86,r*.75,-r*.15,q).rotation.x=.3});const sw=box(r*1.1,r*.14,r*1.1,VOP.schwarz,0,r*.25,-r*1.1,q);sw.rotation.x=-.4}R.k(x,z,r*1.6);return g}
function voLachs(par,x,y,z,s,ry){const g=grp(x,y,z,par);g.rotation.y=ry||0;voPlatte(g,'Lachs',[[0,1],[.2,.7],[.27,.2],[.2,-.35],[.07,-.65],[.24,-.98],[0,-.88],[-.24,-.98],[-.07,-.65],[-.2,-.35],[-.27,.2],[-.2,.7]],0xe0704a,0,0,-.03,s,s,0,.06);for(let i=0;i<4;i++)box(.34*s,.03,.08,0xf2a888,0,(.5-i*.28)*s,0,g);return g}
function ortPlankenhaus(){const R=rahmen('Plankenhaus mit Totempfählen'),g=R.g,V=VOP;voBoden(R,15,0x9aa25a,[0xa6ac64,0x8a944e,0xb4a66a]);R.sch(0,3,5.2,0xc2a472,.08);R.sch(-7.6,6.6,4.6,0xc8a878,.08);
  /* Haus: breite Zedernplanken, flacher Giebel, bemalte Front */
  {const h=grp(0,0,-7.2,g),W=15.4,D=7.2,F=D/2,y0=5,yg=7.3;box(W-.1,y0,D-.1,V.holzD,0,y0/2,0,h,true);voTeil(h,'PlG',n=>{const a=[-7.6,5,0],b=[7.6,5,0],c=[0,7.25,0],o=3.5;n.tri([a[0],a[1],o],[b[0],b[1],o],[c[0],c[1],o]);n.tri([b[0],b[1],-o],[a[0],a[1],-o],[c[0],c[1],-o])},V.holzD);
    const dach=x=>y0+(yg-y0)*(1-Math.abs(x)/(W/2));for(let i=0;i<11;i++){const w=W/11,x=-W/2+w*(i+.5),H=dach(Math.abs(x)+w*.3);[F,-F].forEach((z,k)=>box(w-.06,H,.16,[V.holz,V.holzH,0xb07850][(i*2+k)%3],x,H/2,z,h,true))}
    [-1,1].forEach(s=>{for(let i=0;i<5;i++)box(.16,y0-.1,D/5-.06,[V.holz,V.holzH][i%2],s*W/2,y0/2,-F+D/5*(i+.5),h,true)});
    /* Dachplanken quer, dicker Firstbalken, Eckpfosten, Steine auf dem Dach */
    const al=Math.atan2(yg-y0,W/2),l=Math.hypot(yg-y0,W/2)+.5;[-1,1].forEach(s=>{const d=grp(s*W/4,(y0+yg)/2+.1,0,h);d.rotation.z=-s*al;for(let i=0;i<7;i++)box(l,.14,(D+1.2)/7-.04,[0x8a7466,0x7c685c,0x96806e][(i+(s>0?1:0))%3],s*.1,.06+(i%2)*.06,-(D+1.2)/2+(D+1.2)/7*(i+.5),d,true);for(let i=0;i<3;i++)box(.14,.1,D+1.2,V.holzD,-2.6+i*2.6,.22,0,d)});const f=cyl(.3,D+1.8,V.holzD,0,yg+.05,0,h,true);f.rotation.x=Math.PI/2;[-1,1].forEach(s=>{const b=cyl(.26,D+1.6,V.holzD,s*W*.27,y0+.75,0,h,true);b.rotation.x=Math.PI/2;box(.5,y0+.1,.5,V.holzD,s*(W/2-.1),y0/2,F,h,true)});box(1.6,.5,1.4,0x7c685c,0,yg+.35,-1,h,true);rauch(h,0,yg+.8,-1);
    /* Front-Bild: Rabe links, Orca rechts, rundes Tor in der Mitte; schwarz, rot, türkis */
    const b=grp(0,0,F+.09,h);voPlatte(b,'PTor',[[0,1.75],[.95,1.3],[1.25,0],[1.1,-1.5],[0,-1.7],[-1.1,-1.5],[-1.25,0],[-.95,1.3]],V.rot,0,2,0,1.14,1.1);voPlatte(b,'PTor',[],0x2a1c16,0,1.95,.05,.94,.96);voAuge(b,-.7,4.6,.08,1.5);voAuge(b,.7,4.6,.08,1.5);voPlatte(b,'PNase',[[-.3,-.3],[.3,-.3],[.2,.4],[-.2,.4]],V.tuerkis,0,4.35,.02,1);box(2.2,.2,.1,V.rot,0,3.98,.04,b);
    const ra=grp(-4.6,2.4,0,b);voPlatte(ra,'Rabe',[[-1.9,-1.4],[-2,.5],[-1.2,1.55],[.1,1.6],[.9,1.05],[2.3,.55],[2.75,-.1],[2.3,-.3],[1,-.15],[.8,-.7],[.1,-1],[-.3,-1.6],[-1.2,-1.9]],V.schwarz,0,0,0,.98);voAuge(ra,-.2,.65,.09,1.7);voPlatte(ra,'RaZ',[[.9,.2],[2.3,.05],[2,-.08],[1,.02]],V.weiss,0,.05,.06,1);voPlatte(ra,'RaF',[[-1.5,-.2],[-.4,-.3],[-.5,-1],[-1.1,-1.5],[-1.6,-1.2]],V.rot,0,0,.05,1);[0,1,2].forEach(i=>voPlatte(ra,'RaF2',[[-.4,.12],[.4,.06],[.4,-.06],[-.4,-.12]],V.tuerkis,-1.02+i*.05,-.5-i*.32,.11,1));
    const or=grp(4.75,2.3,0,b);voPlatte(or,'Orca',[[-2.45,0],[-2.1,.75],[-1,1.2],[.5,1.1],[1.5,.6],[1.9,.75],[2.1,1.6],[2.5,1.2],[2.3,.35],[2.5,-.45],[2.1,-.7],[1.7,-.05],[.8,-.5],[-.8,-.85],[-2,-.65]],V.schwarz,0,0,0,1);voPlatte(or,'OrFi',[[-.65,1],[-.35,1.9],[.05,2.35],[.25,1.8],[.45,1]],V.schwarz,0,0,.01,1);voAuge(or,-1.45,.42,.09,1.35);voPlatte(or,'OrB',[[-1.9,-.45],[-.8,-.3],[.6,-.2],[.9,-.4],[-.6,-.72]],V.weiss,0,0,.06,1);voPlatte(or,'OrFl',[[-.6,-.2],[.1,-.2],[.5,-1.2],[.1,-1.4],[-.4,-1]],V.rot,0,0,.11,1);sph(1,V.weiss,-.08,1.65,.08,or,.13,.2,.04);voPlatte(or,'OrR',[[0,.5],[.9,.4],[1.2,.15],[.3,.1],[-.1,.2]],V.tuerkis,0,0,.06,1);for(let i=0;i<5;i++)box(.1,.12,.1,V.weiss,-2.2+i*.2,-.12,.06,or);
    /* Rückseite: Planken mit Querhölzern und Brennholz */box(W-1,.2,.2,V.holzD,0,1.6,-F-.14,h);box(W-1,.2,.2,V.holzD,0,3.8,-F-.14,h);R.kasten(0,-7.2,W+.4,D+.6,0)}
  voPfahl(R,-10.2,-2,.35,[['wal',3],['baer',3.1],['rabe',2.9]],.95,0);voPfahl(R,10.3,-1.8,-.35,[['baer',3],['rabe',2.9],['wal',2.8]],.95,1);voPfahl(R,12.5,4.6,-.9,[['rabe',2.7],['baer',2.6]],.8,1);
  /* Schnitzerin am liegenden Pfahl, Holzspäne, Werkzeug, Arbeitslampe, Schutzbrille */
  {const x=-7.8,z=6.4,q=grp(x,0,z,g);q.rotation.y=.35;const p=grp(-3.4,1.5,0,q);p.rotation.z=-Math.PI/2;p.rotation.y=0;const pp=grp(0,0,0,p);pp.rotation.y=-Math.PI/2;/* Pfahl liegt, Gesicht nach oben */const k=grp(0,0,0,p);k.rotation.y=-1.57;voWesen(k,'baer',0,3,.85);cyl(.86,3.6,V.holzH,0,4.8,0,k,true);for(let i=0;i<5;i++){const s=box(.5,.5,.1,V.holz,(i%2-.5)*.5,3.5+i*.6,.82,k);s.rotation.z=.6}voTeil(k,'PlLin',n=>{[[-.4,3.4,.4,4.2],[.4,4.2,-.4,5],[-.5,5.3,.5,5.3],[0,5.3,0,6.2]].forEach(l=>n.stab([l[0],l[1],.8],[l[2],l[3],.8],.03,3))},V.schwarz);
    [-2.4,0,2.6].forEach(a=>{box(.35,.65,2,0x7a5638,a,.33,0,q,true)});R.kasten(x,z,7,2,.35);for(let i=0;i<34;i++){const a=i*2.4,r=.6+(i%9)*.32;R.i('box',x+1+Math.cos(a)*r*1.3,.13+(i%3)*.03,z+1.2+Math.sin(a)*r*.7,.3,.04,.12,[0xe0b484,0xd09a68,0xeac89a][i%3],a)}
    const m=voR(R,x+1.7,z+1.35,Math.PI+.35,2,{frau:1,st:'pferd',j:0x3a6a9a,schuerze:0x6a4a34,brille:1});[-1,1].forEach(s=>sph(.16,0xf08030,s*.52,.05,0,m.kopf,.6,1.1,1));const f=t=>Math.abs(Math.sin(t*2.6));voArmB(m,-1,t=>[-.12,1.35+f(t)*.5,.62,.35-f(t)*1,0,0],h=>{sph(.12,m.haut,0,0,0,h);const b=cyl(.04,.75,0xb08450,0,.1,.3,h);b.rotation.x=1.2;box(.18,.06,.36,0x8a929c,0,.1,.66,h).rotation.x=1})
    ;voArm(m,1,[.22,1.3,.55]);const l=voR(R,x-2.9,z+2.4,2.5,9,{kind:1,frau:1,st:'zopf',ruck:0xf0b02c,j:0xe86a8a});l.kopf.rotation.x=.2;voTablet(l);
    /* Werkbank mit Dechseln, Maßband, Farbtöpfen; Baustrahler */const t=tischL(g,-12,3.2,2.2,1.1,0xb88a56,1.2);[[-.7,V.rot],[-.35,V.schwarz],[0,V.tuerkis]].forEach(e=>{cyl(.15,.28,0xd8dce0,e[0],1.15,.2,t);cyl(.13,.04,e[1],e[0],1.3,.2,t)});[.4,.7].forEach(e=>{box(.07,.07,.7,0xb08450,e,1.05,0,t);box(.14,.1,.2,0x8a929c,e,1.08,.32,t)});sph(.13,0xf0b02c,-.5,1.1,-.25,t,1,.6,1);R.kasten(-12,3.2,2.3,1.2,1.2);
    const s=grp(-11.4,0,8.6,g);[0,2.1,4.2].forEach(a=>deStab(s,[Math.cos(a)*.6,0,Math.sin(a)*.6],[0,1.4,0],.04,0x2a2a2e));cyl(.05,2.4,0x2a2a2e,0,2.2,0,s);const L=box(.9,.6,.3,0xf0b02c,0,3.5,0,s);foLeucht(s,gBox,0xfff6d0,.06,3.48,-.16,.74,.44,.05);R.k(-11.4,8.6,.5)}
  /* Zedernboot auf Rollen, frisch bemalt */
  {const K={l:3.8,w:1,h:1.25,st:1.15,kiel:.5,p:2.2},q=grp(8.8,.5,8.6,g);q.rotation.y=.62;mesh(voKanuGeo('C',K),V.holz,0,0,0,1,1,1,q,true);voTeil(q,'KcB',n=>{for(let i=0;i<14;i++)[-1,1].forEach(s=>{const f=a=>[a[0],a[1]+.02,a[2]*1.02];n.stab(f(voKanuP(-1+i/7,s,K)),f(voKanuP(-1+(i+1)/7,s,K)),.07,4)})},V.rot);voTeil(q,'KcQ',n=>[-.5,0,.5].forEach(t=>n.stab(voKanuP(t,-.9,K),voKanuP(t,.9,K),.07,4)),V.holzD);[-1,1].forEach(s=>{const b=grp(-2.35,1.02,s*.74,q);b.rotation.y=s>0?-.36:Math.PI+.36;voAuge(b,0,0,0,1.15)});[-1,1].forEach(s=>voTeil(q,'KcS'+s,n=>{for(let i=3;i<12;i++){const f=(t,k)=>{const a=voKanuP(t,s*k,K);return[a[0],a[1],a[2]*1.03]};n.beid(f(-1+i/7,.78),f(-1+(i+1)/7,.78),f(-1+(i+1)/7,.86),f(-1+i/7,.86))}},V.schwarz));
    [-2,.1,2.1].forEach(a=>{const c=cyl(.25,2.6,0x7a5638,a,-.24,0,q,true);c.rotation.x=Math.PI/2});R.kasten(8.8,8.6,7.2,2.3,.62);const m=voR(R,6.1,8.1,1.9,1,{st:'zopf',j:0xf4f0e6,druck:3});voArmB(m,-1,t=>[-.2+Math.sin(t*1.5)*.22,1.3,.65],h=>{sph(.12,m.haut,0,0,0,h);cyl(.03,.4,0xb08450,0,.1,.12,h).rotation.x=1.2;box(.08,.06,.14,V.rot,0,.18,.32,h)});voArm(m,1,[.35,1.15,.4],null,h=>{sph(.12,m.haut,0,0,0,h);cyl(.14,.24,0xd8dce0,0,-.2,.05,h);cyl(.12,.03,V.rot,0,-.07,.05,h)})}
  /* Lachs trocknet am Gestell und gart an Zedernstöcken neben dem Feuer */
  {const q=grp(8.2,0,2.6,g);q.rotation.y=1.15;[-1.9,1.9].forEach(s=>{[-.5,.5].forEach(e=>{const c=cyl(.08,3.5,V.holzD,s,1.7,e*.5,q,true);c.rotation.x=-e*.3})});[1.9,3.2].forEach((y,j)=>{cyl(.06,4.4,V.holzD,0,y,0,q,true).rotation.z=Math.PI/2;for(let i=0;i<6;i++){const f=grp(-1.6+i*.64,y,0,q);voLachs(f,0,-.6,.03,.6);if(j)bewegt(f,t=>{f.rotation.x=Math.sin(t*1.4+i)*.09})}});R.kasten(8.2,2.6,4.3,1.1,1.15);
    const p=R.P(-4.6,2.2);feuer(p[0],p[1],.5);[0,1,2,3].forEach(i=>{const a=.3+i*.85,f=grp(-4.6+Math.cos(a)*1.25,0,2.2+Math.sin(a)*1.25,g);f.rotation.y=-a-1.57;f.rotation.x=0;const s=grp(0,0,0,f);s.rotation.x=.28;cyl(.04,2.2,0xc89a5a,0,1,0,s);voLachs(s,0,1.4,.05,.6);[-.2,.15].forEach(y=>box(.6,.04,.04,0xc89a5a,0,1.4+y,.09,s))});R.k(-4.6,2.2,1.5);
    const m=voR(R,-3.4,-.1,-.5,5,{frau:1,st:'offen',j:0x20a0a0,rock:0x3a3a44});armSchwung(m,'al',1.5,.3,1.6,0);const k=voR(R,5.9,1.6,1.2,4,{kind:1,st:'cap',ruck:0x3a9a6a,j:0xf0b02c});k.ar.rotation.x=-2.3}
  voLampe(R,3.6,10.4,-.3);euFahrrad(-4,11.6,.5,0x2f7fc8,g).scale.setScalar(1.6);R.kasten(-4,11.6,2.4,.7,.5);[[-12.3,-7.6,1],[12.2,-7.4,1.05],[4.2,-13.4,.9],[-5,-13.2,1]].forEach(p=>{const q=R.P(p[0],p[1]);weKiefer(q[0],q[1],p[2])});
  voRand(R,15,(x,z,i)=>{if(i%2)farn(x,z,1.7);else{moos(x,z,1.4);gras(x+.5,z,.9);pilz(x-.4,z+.3,1.2,1)}})}

/* ==================== 6 Pueblo aus Lehm ==================== */
const VOL=[0xc89060,0xbe8656,0xd09a6a,0xc48c5c];
/* Lehmwürfel mit weichen Kanten und leicht schrägen Wänden; y = Unterkante */
function voLehm(par,w,h,d,x,y,z,k,cast){const g=grp(x,y,z,par);const key=[w,h,d].join('|');voTeil(g,'L'+key,n=>{const R0=.34,E=(s,t,rr)=>{const a=w/2*s,b=d/2*s,e=rr;return[[-a+e,t,b],[a-e,t,b],[a,t,b-e],[a,t,-b+e],[a-e,t,-b],[-a+e,t,-b],[-a,t,-b+e],[-a,t,b-e]]},S=[E(1,0,R0),E(.985,h-.28,R0),E(.96,h-.06,R0),E(.93,h,R0)];for(let q=0;q<3;q++)for(let i=0;i<8;i++){const j=(i+1)%8;n.vier(S[q][i],S[q][j],S[q+1][j],S[q+1][i])}const T=S[3],m=[0,h,0];for(let i=0;i<8;i++)n.tri(T[i],T[(i+1)%8],m)},VOL[k%4],0,0,0,1,cast!==false);return g}
function voBalken(g,w,d,y,n){for(let i=0;i<n;i++){const c=cyl(.11,.9,0x7a5232,-w/2+.7+i*(w-1.4)/Math.max(1,n-1),y,d/2+.15,g);c.rotation.x=Math.PI/2}}
function voTuerB(g,x,y,z,t,w,h){w=w||1.5;h=h||2.9;box(w+.34,h+.2,.12,0xe0b080,x,y+h/2+.02,z,g);box(w,h,.2,t,x,y+h/2,z+.02,g);for(let i=1;i<4;i++)box(.04,h-.1,.24,dk(t,.75),x-w/2+i*w/4,y+h/2,z+.02,g);sph(.07,0x2a2a2e,x+w*.36,y+h*.48,z+.16,g)}
function voFensB(g,x,y,z,t){box(1.15,1.15,.12,t,x,y,z,g);box(.85,.85,.16,0x3a4a5a,x,y,z+.02,g);box(.07,.85,.2,t,x,y,z+.03,g);box(.85,.07,.2,t,x,y,z+.03,g)}
function voLeiter(par,x,y,z,ry,h,n){const g=grp(x,y,z,par);g.rotation.y=ry;const a=grp(0,0,0,g);a.rotation.x=-.24;[-1,1].forEach(s=>cyl(.08,h+1.3,0xb08a58,s*.42,(h+1.3)/2,0,a,true));const m=n||Math.round(h/.55);for(let i=0;i<m;i++){const c=cyl(.055,1.1,0x9a7444,0,.5+i*h/m,.04,a);c.rotation.z=Math.PI/2}return g}
function voChili(par,x,y,z,s){s=s||1;for(let i=0;i<12;i++){const a=i*2.4,c=cone(.075*s,.34*s,[0xc02a1e,0xa01e18,0xd83a22][i%3],x+Math.cos(a)*.11*s,y-.1*s-i*.1*s,z+Math.sin(a)*.08*s+.06,par);c.rotation.z=Math.PI+Math.cos(a)*.6}box(.04,.4*s,.04,0xd8c890,x,y+.1*s,z,par)}
/* bemaltes Tongefäß: Bauch, Hals, geometrische Bänder; art 0 schwarz glänzend, 1 weiß-schwarz-rot, 2 rot-creme */
function voKrug(par,x,y,z,s,art){const C=[[0x26242a,0x55525c,0x26242a],[0xf2e8d0,0x2a2420,0xb4502e],[0xb4552e,0xf0dcb0,0x2a2420]][art%3],g=grp(x,y,z,par);g.scale.setScalar(s);cyl(.26,.1,C[0],0,.05,0,g);sph(.5,C[0],0,.45,0,g,1,.82,1).castShadow=true;cyl(.27,.2,C[0],0,.88,0,g);cyl(.31,.06,C[2],0,.98,0,g);voTeil(g,'KrZ',n=>{for(let i=0;i<9;i++){const a=i*.698,b=a+.698,p=(w,r,y)=>[Math.cos(w)*r,y,Math.sin(w)*r];n.tri(p(b,.508,.42),p(a,.508,.42),p((a+b)/2,.44,.7))}},C[1]);cyl(.505,.05,C[2],0,.38,0,g);return g}
function voHorno(R,x,z,ry,glut){const g=grp(x,0,z,R.g);g.rotation.y=ry;cyl(1.75,.35,0xa87850,0,.17,0,g,true);mesh(bwGeo('voHorno',()=>new THREE.SphereGeometry(1,14,8,0,6.2832,0,1.62)),0xcc9464,0,.3,0,1.5,2.2,1.5,g,true);/* Öffnung mit Bogen, oben kleines Rauchloch */const o=sph(1,0x2a1a14,0,.75,1.22,g,.52,.62,.3);const b=new THREE.Mesh(bwGeo('voHBog',()=>new THREE.TorusGeometry(.6,.12,5,12,3.6)),mat(0xdca876));b.position.set(0,.75,1.38);b.rotation.z=-.23;g.add(b);sph(.16,0x2a1a14,.5,1.95,.85,g);if(glut){const l=foLeucht(g,gSph,0xff8a30,0,.5,1.42,.34,.12,.12);bewegt(l,t=>{l.scale.set(.34+Math.sin(t*7)*.04,.12+Math.sin(t*9)*.03,.12)});rauch(g,0,2.6,0)}box(1.3,.12,.5,0xa87850,0,.36,1.6,g);R.k(x,z,1.85);return g}
function ortPueblo(){const R=rahmen('Pueblo aus Lehm'),g=R.g,T1=0x3a9ab8,T2=0x2f7fb0;voBoden(R,16,0xd0a878,[0xdab488,0xc49a68,0xd8ac78]);R.sch(0,4,6.5,0xdcb88c,.08);
  /* Stufenbau: vier Stockwerke, jedes kleiner, Terrassen davor */
  const B=[[0,0,-8.6,17,3.6,8.2,0],[-10.4,0,-4,5.4,3.4,6.6,1],[10.6,0,-4.6,5.2,3.7,6,2],[-2,3.55,-9.8,11.5,3.3,5.4,1],[7.4,3.6,-9.4,4.4,3.1,4.8,3],[-3.4,6.8,-10.4,7,3.1,4,2],[-1.6,9.85,-10.7,3.4,2.8,3,0]].map(p=>{const q=voLehm(g,p[3],p[4],p[5],p[0],p[1],p[2],p[6]);voBalken(q,p[3],p[5],p[4]-.75,Math.round(p[3]/1.5));/* Brüstung */const w=p[3]*.93,d=p[5]*.93;[[0,d/2,w,.3],[0,-d/2,w,.3],[w/2,0,.3,d],[-w/2,0,.3,d]].forEach((e,i)=>box(e[2],.34,e[3],VOL[(p[6]+1)%4],e[0],p[4]+.1,e[1],q));return q});
  [[0,-8.6,17.2,8.4],[-10.4,-4,5.6,6.8],[10.6,-4.6,5.4,6.2]].forEach(p=>R.kasten(p[0],p[1],p[2],p[3],0));
  /* Türen, Fenster, Leitern */
  voTuerB(B[0],-4.6,0,4.1,T1);voTuerB(B[0],3.2,0,4.1,T2);[-6.9,-.9,5.6].forEach(x=>voFensB(B[0],x,1.9,4.1,T1));voTuerB(B[1],-.9,0,3.28,T2,1.4);voFensB(B[1],1.2,1.9,3.28,T1);voTuerB(B[2],.9,0,3,T1,1.4);voFensB(B[2],-1.2,2,3,T2);voTuerB(B[3],2.6,.1,2.7,T1,1.3,2.5);voFensB(B[3],-3.4,1.7,2.7,T2);voFensB(B[3],-.4,1.7,2.7,T2);voTuerB(B[4],.2,.1,2.4,T2,1.3,2.4);voTuerB(B[5],1.6,.1,2,T1,1.2,2.4);voFensB(B[5],-1.4,1.6,2,T1);voFensB(B[6],0,1.4,1.5,T2);
  [[B[1],-2.72,-1.57],[B[2],2.62,1.57]].forEach(q=>{const s=grp(q[1],0,0,q[0]);s.rotation.y=q[2];voFensB(s,-1,1.9,0,T1);voFensB(s,1.4,1.9,0,T1)});{const s=deHinten(B[0],0,-4.12);[-6,-2,2,6].forEach((x,i)=>i%2?voTuerB(s,x,0,0,T2):voFensB(s,x,1.9,0,T1));voBalken(s,17,0,2.85,9);[[B[1],-2.2,3.4,1],[B[2],-2,3.7,1],[B[3],-2.75,3.3,3],[B[4],-2.4,3.1,1],[B[5],-2,3.1,2],[B[6],-1.5,2.8,1]].forEach((e,i)=>{if(i<2)return;const q=deHinten(e[0],0,e[1]-.02),w=[11.5,4.4,7,3.4][i-2];for(let k=0;k<e[3];k++)voFensB(q,(k-(e[3]-1)/2)*3.2,1.6,0,k%2?T1:T2);voBalken(q,w,0,e[2]-.7,Math.round(w/1.5))});[[B[3],5.68,1.57],[B[3],-5.68,-1.57],[B[5],3.43,1.57],[B[5],-3.43,-1.57]].forEach((e,i)=>{const q=grp(e[1],0,0,e[0]);q.rotation.y=e[2];if(i)voFensB(q,.2,1.6,0,T1)})}
  voLeiter(g,-1.8,0,-3.5,0,4.2);voLeiter(g,1.6,3.6,-6.2,0,3.6);voLeiter(g,-5.2,6.85,-7.5,0,3.5);voLeiter(g,-10.6,0,.2,0,4);R.k(-1.8,-3.4,.5);R.k(-10.6,.3,.5);
  /* Leben auf den Dächern: Mais trocknet, Krüge, Menschen, Decken */
  {const q=grp(-5.6,3.62,-6,g);box(3,.05,1.6,0xf0e2c0,0,.02,0,q);for(let i=0;i<40;i++){const x=-1.3+(i%10)*.29,z=-.6+Math.floor(i/10)*.4;R.i('blm',-5.6+x,3.75,-6+z,.09,.08,.18,[0xf2c840,0x3a4a7a,0xb03a2a,0xf6ecd0][(i*3+Math.floor(i/10))%4],i)}const m=voMensch(g,3.6,-5.8,.2,0,{frau:1,st:'offen',j:0xf0b02c,rock:0x7a3a5a});m.g.position.y=3.62;armSchwung(m,'ar',2.5,.35,3,0);const n=voMensch(g,-.2,-7,-.5,1,{st:'cap',j:0x2f7fc8});n.g.position.y=6.88;const r=voArmB(n,-1,t=>[-.3+Math.sin(t*2)*.25,1.3,.55],h=>{sph(.12,n.haut,0,0,0,h);cyl(.035,1.5,0xb08450,0,-.3,.2,h).rotation.x=-.4;box(.5,.35,.12,0xd8b860,0,-1,.5,h)});n.al;[[1.4,3.7,-5.2,1.1,1],[2.2,3.7,-5.3,.8,2],[7.6,3.75,-6.2,1,0],[-4.6,6.95,-7.6,.9,1]].forEach(p=>voKrug(g,p[0],p[1],p[2],p[3],p[4]));
    const s=grp(9.6,6.85,-9.6,g);[0,1].forEach(i=>{const p=box(1.6,.08,1.1,0x24406e,-2.9+i*1.8,.6,0,s,true);p.rotation.x=.55;const u=box(1.66,.04,1.16,0xd8dce0,-2.9+i*1.8,.56,-.02,s);u.rotation.x=.55});box(3.4,.5,.1,0x8a929c,-2,.25,-.35,s)}
  /* Chili-Bündel neben den Türen */
  [[-6,3.1,-4.4],[-3.2,3.1,-4.4],[1.9,3.1,-4.4],[4.5,3.1,-4.4],[-12.2,3,-.55],[10.2,3.1,-1.5],[12.4,3.1,-1.5]].forEach((p,i)=>voChili(g,p[0],p[1],p[2],1.15+(i%2)*.2));[[-1,3,-4.36],[6.9,3,-4.36]].forEach((p,i)=>voMaisZopf(g,p[0],p[1],p[2]+.08,1.4,i*2));
  /* zwei Backöfen, Bäckerin mit langem Holzschieber, Brote */
  voHorno(R,-8.2,4.4,.5,1);voHorno(R,-11.9,3.6,.6,0);{const m=voR(R,-5.9,7.6,-2.5,2,{frau:1,st:'zopf',j:0xd8402f,schuerze:1,rock:0x2c4468});const S=grp(0,0,0,m.g),f=t=>.5+.5*Math.sin(t*.9);voArmB(m,-1,t=>[-.12,1.12,.35+f(t)*.3]);voArmB(m,1,t=>[.06,1.12,.6+f(t)*.25]);const p=grp(0,1.1,.5,S);cyl(.045,2,0xc8a068,0,0,.4,p).rotation.x=Math.PI/2;box(.75,.06,.85,0xc8a068,0,0,1.7,p);sph(.3,0xc8823a,0,.14,1.7,p,1,.6,1);box(.4,.03,.05,0xf0d0a0,0,.31,1.7,p);bewegt(p,t=>{p.position.z=.25+f(t)*.45});
    const t=tischL(g,-9.2,9,2.6,1.1,0xa87848,.75);for(let i=0;i<6;i++){sph(.27,[0xc8823a,0xd8984a][i%2],-.85+(i%3)*.8,1.16,-.2+Math.floor(i/3)*.45,t,1,.6,1);box(.3,.03,.04,0xf2dcb0,-.85+(i%3)*.8,1.32,-.2+Math.floor(i/3)*.45,t)}R.kasten(-9.2,9,2.7,1.2,.75);for(let i=0;i<9;i++)R.i('cyl',-13.6+(i%3)*.3,.4+Math.floor(i/3)*.1,6.2+(i%3)*.25,.1,.8+(i%2)*.3,.1,0x8a6238);R.k(-13.3,6.4,.6)}
  /* Töpferin baut ein Gefäß aus Tonwülsten (ohne Töpferscheibe); Schattendach, Regal mit Krügen */
  {const q=grp(8.6,0,4.6,g);[[-2.4,-1.6],[2.4,-1.6],[-2.4,1.6],[2.4,1.6]].forEach(p=>{cyl(.13,3.9,0x8a6238,p[0],1.95,p[1],q,true);R.k(8.6+p[0],4.6+p[1],.2)});[-1.6,1.6].forEach(z=>{const c=cyl(.12,5.6,0x8a6238,0,3.9,z,q,true);c.rotation.z=Math.PI/2});for(let i=0;i<14;i++)box(.2,.1,4,[0xb08a58,0xa07a4a][i%2],-2.6+i*.4,4.06,0,q,i%2===0);
    box(4.2,.1,.7,0xa87848,0,.9,-1.2,q,true);box(4.2,.1,.6,0xa87848,0,1.95,-1.3,q,true);[-2,2].forEach(x=>box(.12,1.95,.6,0x8a6238,x,.97,-1.25,q));[0,1,2,3].forEach(i=>{voKrug(q,-1.6+i*1.05,.95,-1.2,.85,i);voKrug(q,-1.5+i*1.05,2,-1.3,.75,i+1)});R.kasten(8.6,3.4,4.3,.8,0);
    const t=tischL(q,0,.5,2.4,1,0xb88a56);R.kasten(8.6,5.1,2.5,1.1,0);const k=grp(0,1.02,.45,t);cyl(.26,.1,0xa86444,0,.05,0,k);[.34,.42,.46,.44,.38].forEach((r,i)=>{const w=new THREE.Mesh(bwGeo('voWul',()=>new THREE.TorusGeometry(1,.14,6,16)),mat(i%2?0xb06c4a:0xa86444));w.rotation.x=Math.PI/2;w.scale.set(r*.88,r*.88,.42);w.position.y=.12+i*.1;k.add(w)});[[-.8,1],[.85,2]].forEach(p=>voKrug(t,p[0],1.02,-.1,.6,p[1]));
    hocker(q,0,1.75,.62);const m=voMensch(q,0,1.7,Math.PI,3,{frau:1,alt:1,st:'pferd',sitzt:1,y:.68,j:0x20a0a0,schuerze:0xe0c8a0,brille:1});voArmB(m,-1,t=>[-.28+Math.sin(t*1.4)*.1,1.35+Math.sin(t*2.8)*.05,.6]);voArmB(m,1,t=>[.28+Math.sin(t*1.4)*.1,1.35-Math.sin(t*2.8)*.05,.6]);R.k(8.6,6.4,.6);const s=voR(R,6.1,8,2.4,8,{kind:1,frau:1,st:'zopf',ruck:0xd8402f,j:0xf4f0e6,druck:4})}
  /* Wand wird mit frischem Lehm verstrichen; Lehmziegel trocknen */
  {const m=voR(R,5,-3,Math.PI,6,{st:'kurz',j:0x3a4254,schuerze:0x8a6a4a});voArmB(m,-1,t=>[-.25+Math.sin(t*1.7)*.25,1.7+Math.cos(t*1.7)*.2,.6]);voArm(m,1,[.3,1.15,.5],null,h=>{sph(.12,m.haut,0,0,0,h);cyl(.26,.28,0x5a5e66,0,-.12,.2,h);cyl(.22,.04,0x9a6440,0,.03,.2,h)});voPlatte(g,'Fleck',[[-1,.1],[-.5,.8],[.4,.9],[1,.3],[.8,-.6],[-.2,-.8]],0xb07848,5.2,2.1,-4.5,.9,.8,0,.06);
    for(let i=0;i<15;i++)R.i('box',11+(i%5)*.62-(Math.floor(i/5)*.12),.2,9+Math.floor(i/5)*.9-(i%5)*.5,.5,.26,.72,[0xb88258,0xa87448,0xc08a60][i%3],.5);R.kasten(12.1,8.9,3.2,2.4,.5);const e=grp(12.6,0,1.6,g);sph(1,0x9a6440,0,.1,0,e,1.1,.5,1);cyl(.05,1.6,0xb08450,.2,1,0,e).rotation.z=.2;R.k(12.6,1.6,1)}
  {const a=voR(R,3.4,8.6,-2.6,5,{st:'pferd',j:0x7a5ac0,frau:1,ruck:0x20a0a0,kind:1});voHandy(a);const d=hundM(g,0x9a6a3a);d.position.set(-2.9,0,3);d.rotation.y=-.6;leben(d);R.k(-2.9,3,.7)}voLampe(R,-3.8,11.4,.4);
  [[-13.8,-9,0],[14,-9.4,1],[14.6,3.6,0],[-14.6,1,1]].forEach(p=>{const q=R.P(p[0],p[1]);p[2]?weFeige(q[0],q[1],1):weSalbei(q[0],q[1],1)});
  voRand(R,16,(x,z,i)=>{if(i%5===0)weSalbei(x,z,.8);else if(i%5===2)weAgave(x,z,.7);else svGras(x,z,1.2)},28)}

/* ==================== 7 Hogan und Webplatz der Diné (Osten = +x) ==================== */
/* Teppichmuster: Rauten mit Stufen; y0 bis y1 von 0 bis 1 ist schon gewebt */
function voTeppich(par,w,h,k,teil){const C=[[0xb02a26,0xf0e6d0,0x2a2428,0x8a8680],[0x2f5a7a,0xf0e6d0,0xb4552e,0x2a2428],[0xe8dcc0,0x7a4a2a,0x2a2428,0xb02a26]][k%3],g=grp(0,0,0,par),N=14,M=15,ch=h/N,cw=w/M,cut=teil==null?1:teil;for(let f=1;f<4;f++)voTeil(g,'Tp'+[w,h,f,cut].join('|'),n=>{for(let i=0;i<N;i++){if((i+1)/N>cut+.001)break;for(let j=0;j<M;j++){const x=Math.abs(j-7),y=Math.abs(i-6.5),d=x+Math.floor(y),d2=Math.abs(x-7)+Math.floor(Math.abs(y-3.5)<3?Math.abs(y-.5):9);let c=0;if(i===0||i===N-1)c=2;else if(i===1||i===N-2)c=j%2?1:3;else if(d===0||d===1)c=3;else if(d===3)c=1;else if(d===4)c=2;else if(d===7)c=1;else if(x>=6&&y<1)c=3;if(c===f){const a=-w/2+j*cw,b=-h/2+i*ch;n.beid([a,b,0],[a+cw,b,0],[a+cw,b+ch,0],[a,b+ch,0])}}}},C[f],0,0,.045);box(w,h*cut,.07,C[0],0,-h/2+h*cut/2,0,g,true);return g}
function voStrang(par,x,y,z,c){const t=bwGeo('voStr',()=>new THREE.TorusGeometry(.17,.07,5,10));const m=new THREE.Mesh(t,mat(c));m.position.set(x,y-.42,z);m.scale.set(1,2.4,1);m.rotation.y=1.57;par.add(m);return m}
function ortHogan(){const R=rahmen('Hogan und Webplatz der Diné'),g=R.g;voBoden(R,14,0xd0a070,[0xdaac7c,0xc09060,0xc8a06a]);R.sch(-4,-5.4,6.6,0xc8946a,.08);R.sch(1.5,4,4.4,0xdab084,.08);
  /* achteckiger Hogan: liegende Balken, an den Ecken verschränkt, Erddach, Ofenrohr, Tür nach Osten */
  {const q=grp(-4.4,0,-5.6,g),r=4.5,e=i=>{const a=(i+.5)*.7854;return[Math.cos(a)*r/.924,Math.sin(a)*r/.924]};[0,1].forEach(f=>voTeil(q,'Ho'+f,n=>{for(let i=0;i<8;i++){const a=e(i),b=e((i+1)%8),dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz),u=[dx/l,dz/l];for(let j=0;j<8;j++){if((i+j)%2!==f)continue;const y=.28+j*.42+(i%2)*.2;n.stab([a[0]-u[0]*.35,y,a[1]-u[1]*.35],[b[0]+u[0]*.35,y,b[1]+u[1]*.35],.24,7)}}},[0x9a6c44,0x86593a][f],0,0,0,1,true));
    voTeil(q,'HoF',n=>{for(let i=0;i<8;i++){const a=e(i),b=e((i+1)%8);n.beid([a[0]*.96,0,a[1]*.96],[b[0]*.96,0,b[1]*.96],[b[0]*.96,3.9,b[1]*.96],[a[0]*.96,3.9,a[1]*.96])}},0xb87c54);
    /* Dach in Stufen aus Balken, darauf Erde mit Gras */
    const D=[[1.09,3.75],[1.02,4.25],[.78,5.05],[.45,5.6],[.12,5.78]];voTeil(q,'HoD',n=>{for(let j=0;j<4;j++)for(let i=0;i<8;i++){const a=e(i),b=e((i+1)%8),p=(v,w)=>[v[0]*w[0],w[1],v[1]*w[0]];n.vier(p(b,D[j]),p(a,D[j]),p(a,D[j+1]),p(b,D[j+1]))}for(let i=0;i<8;i++){const a=e(i),b=e((i+1)%8);n.vier([a[0]*.9,3.75,a[1]*.9],[b[0]*.9,3.75,b[1]*.9],[b[0]*1.09,3.75,b[1]*1.09],[a[0]*1.09,3.75,a[1]*1.09])}},0xb4784e,0,0,0,1,true);
    for(let i=0;i<22;i++){const a=i*2.4,w=1+(i%6)*.55,X=-4.4+Math.cos(a)*w,Z=-5.6+Math.sin(a)*w;R.i('con',X,5.85-w*w*.075,Z,.06,.5,.06,[0xb8a450,0x8a9a4a][i%2]);if(i%3===0)R.i('sph',X+.3,5.75-w*w*.075,Z,.22,.12,.2,0xc88c60,i)}cyl(.17,1.9,0x5a5e66,-.4,6.3,0,q,true);cyl(.27,.12,0x4a4e56,-.4,7.35,0,q);rauch(q,-.4,7.5,0);
    /* Tür nach Osten, Decke als Vorhang zurückgeschlagen, Fenster nach Süden */
    const t=grp(r+.12,0,0,q);t.rotation.y=Math.PI/2;box(2.3,3.5,.5,0x7a4e30,0,1.75,0,t,true);box(1.75,3.1,.56,0x6a9aa8,0,1.6,.03,t);for(let i=1;i<4;i++)box(.04,3,.6,0x4a7a88,-.875+i*.4375,1.6,.03,t);sph(.08,0xd8a83a,.6,1.6,.36,t);box(2.7,.2,.5,0x8a5c3a,0,3.55,.1,t);box(2.4,.16,1,0xa8a098,0,.08,.7,t);const s=grp(0,0,r+.1,q);box(1.3,1.2,.46,0x7a4e30,0,2.1,0,s);box(1,.9,.5,0x3e5468,0,2.1,.02,s);box(.07,.9,.54,0x7a4e30,0,2.1,.02,s);box(1,.07,.54,0x7a4e30,0,2.1,.02,s);R.k(-4.4,-5.6,5)}
  /* Solartafeln und Wassertonne neben dem Hogan: viele Familien auf dem Land leben heute so */
  {const s=grp(-10.6,0,-2.4,g);s.rotation.y=.35;[-.9,.9].forEach(x=>{const p=box(1.7,.08,2.3,0x24406e,x,1.7,0,s,true);p.rotation.x=.6;const u=box(1.76,.05,2.36,0xd8dce0,x,1.66,-.02,s);u.rotation.x=.6;[-1,1].forEach(k=>{const l=box(.03,.03,2.3,0x8ab0e0,x+k*.4,1.75,0,s);l.rotation.x=.6});cyl(.07,1.6,0x6a7078,x,.8,0,s)});R.kasten(-10.6,-2.4,3.6,1.9,.35);cyl(.75,1.9,0x2f6fb0,-11.2,.95,-6,g,true);cyl(.62,.12,0x24508a,-11.2,1.95,-6,g);R.k(-11.2,-6,.85)}
  /* Webplatz unter dem Sommerschatten aus Ästen: senkrechter Webrahmen, Weberin sitzt davor und webt von unten nach oben */
  {const q=grp(6.6,0,-3.2,g);q.rotation.y=-.12;[[-3,-1.8],[3,-1.8],[-3,2.2],[3,2.2]].forEach(p=>{cyl(.15,4.6,0x8a6238,p[0],2.3,p[1],q,true);const c=Math.cos(-.12),s=Math.sin(-.12);R.k(6.6+p[0]*c+p[1]*s,-3.2-p[0]*s+p[1]*c,.22)});[-1.8,2.2].forEach(z=>{cyl(.13,6.8,0x8a6238,0,4.6,z,q,true).rotation.z=Math.PI/2});for(let i=0;i<9;i++){const c=cyl(.08,4.9,0x9a7444,-3+i*.75,4.78,.2,q);c.rotation.x=Math.PI/2}for(let i=0;i<46;i++){const x=-3.2+(i%9)*.8,z=-2+Math.floor(i/9)*.95,c=Math.cos(-.12),s=Math.sin(-.12);R.i('blm',6.6+x*c+z*s,5+(i%3)*.07,-3.2-x*s+z*c,.6,.16,.55,[0x7a8a4a,0x8a9a56,0x9a8a50][i%3],i)}
    const w=grp(0,0,-.9,q);[-1.9,1.9].forEach(x=>cyl(.13,4.2,0x7a5638,x,2.1,0,w,true));[.35,4].forEach(y=>{const c=cyl(.11,4.5,0x7a5638,0,y,0,w,true);c.rotation.z=Math.PI/2});const c2=cyl(.06,3.4,0xb08a58,0,3.65,0,w);c2.rotation.z=Math.PI/2;voTeil(w,'Kett',n=>{for(let i=0;i<31;i++){const x=-1.5+i*.1;n.stab([x,.55,0],[x,3.65,0],.011,3)}},0xf4eedc);const tp=grp(0,2.1,0,w);voTeppich(tp,3,3.1,0,9/14);const li=grp(0,2.75,.1,w);cyl(.05,3.3,0xc89a5a,0,0,0,li).rotation.z=Math.PI/2;bewegt(li,t=>{li.position.z=.1+Math.max(0,Math.sin(t*1.5))*.14;li.position.y=2.75+Math.sin(t*1.5)*.02});R.kasten(6.6,-4.1,4.6,.6,-.12);
    const m=voMensch(q,0,.35,Math.PI,0,{frau:1,st:'pferd',alt:1,sitzt:1,y:.55,j:0x7a3a6a,h:0x3a3a5a,lang:1,kette:1});box(1.1,.5,.8,0x9a6a3a,0,.25,.3,q);voArmB(m,-1,t=>[-.45+Math.abs(Math.sin(t*.75))*.6,1.75,.72]);voArmB(m,1,t=>[.35,1.68+Math.max(0,Math.sin(t*3))*.14,.72,0,0,0],h=>{sph(.12,m.haut,0,0,0,h);box(.4,.1,.05,0x7a4e30,-.1,.1,.06,h)});{const c=Math.cos(-.12),s=Math.sin(-.12);R.k(6.6+.35*s,-3.2+.35*c,.7)}
    const k=voMensch(q,1.9,.7,Math.PI-.5,5,{kind:1,frau:1,st:'zopf',sitzt:1,y:.3,j:0xf0b02c,druck:4});box(.8,.3,.7,0xb02a26,1.9,.15,.65,q);{const c=Math.cos(-.12),s=Math.sin(-.12);R.k(6.6+1.9*c+.7*s,-3.2-1.9*s+.7*c,.55)}for(let i=0;i<7;i++)sph(.2,[0xb02a26,0xf0e6d0,0x2a2428,0x8a8680,0xd8a030,0x7a4a2a,0x8a8680][i],-2.3+(i%3)*.36,.22+(i>5?.3:0),.9+Math.floor(i/3)*.34,q)
    /* fertige Teppiche hängen am Rand */;[[-3.02,1,-1.57],[3.02,2,1.57]].forEach(p=>{const t=grp(p[0],2.6,.2,q);t.rotation.y=p[2];const a=grp(0,0,0,t);voTeppich(a,2.4,3,p[1]);const b=grp(0,0,-.08,t);b.rotation.y=Math.PI;voTeppich(b,2.4,3,p[1]);bewegt(t,z=>{t.rotation.x=Math.sin(z*1.1+p[0])*.03})})
    const c=Math.cos(-.12),s=Math.sin(-.12);[-3.02,3.02].forEach(x=>R.linie(6.6+x*c-1*s,-3.2-x*s-1*c,6.6+x*c+1.4*s,-3.2-x*s+1.4*c,.15))}
  /* Wolle färben mit Pflanzen: Kessel, Stränge auf der Leine */
  {const x=-3.6,z=3.4,p=R.P(x,z);feuer(p[0],p[1],.6);voTopf(g,x,1,z,.72,0x4a4e56,0xd8a030);[0,2.1,4.2].forEach(a=>cyl(.07,1.1,0x3a3c42,x+Math.cos(a)*.62,.55,z+Math.sin(a)*.62,g));const m=voR(R,-5.3,4.5,2.15,2,{st:'zopf',j:0x3a9a6a,schuerze:0x5a4a7a});voArmB(m,-1,t=>[-.1+Math.sin(t*1.6)*.2,1.55,.6+Math.cos(t*1.6)*.1],h=>{sph(.12,m.haut,0,0,0,h);cyl(.04,1.7,0xb08450,0,-.35,.35,h).rotation.x=-.75});voArm(m,1,[.28,1.5,.5]);
    const L=[[-9.4,3.4],[-6.4,7.2]];L.forEach(q=>{cyl(.1,3,0x7a5638,q[0],1.5,q[1],g,true)});deStab(g,[-9.4,2.85,3.4],[-6.4,2.85,7.2],.025,0xe8e0d0);R.linie(-9.4,3.4,-6.4,7.2,.2);const C=[0xd8a030,0xc8702a,0x8a3a2a,0x7a8a3a,0x6a4a3a,0xe8d8b0,0xb04a5a,0x4a6a7a];for(let i=0;i<8;i++){const u=(i+.8)/9.2,q=grp(-9.4+3*u,2.85,3.4+3.8*u,g);q.rotation.y=-.9;voStrang(q,0,0,0,C[i]);bewegt(q,t=>{q.rotation.x=Math.sin(t*1.5+i*.6)*.12})}[0,1,2].forEach(i=>{const k=korb?grp(-4.9+i*.9,0,6.4+i*.1,g):0;cyl(.36,.45,0xc89a5a,0,.23,0,k,true);for(let j=0;j<4;j++)sph(.14,[0xf0b02c,0x8a5a3a,0x9aa05a][i],Math.cos(j*1.6)*.16,.5,Math.sin(j*1.6)*.16,k)});R.kasten(-4,6.5,2.6,.9,-.11)}
  /* Schafe und Ziegen mit Hirtin, Hund */
  {[[8.2,4.2,.4,0xf0e8d8],[10.4,5.6,2.6,0x8a6a50],[6.8,6.3,-1,0x4a3a32],[10.6,2.2,3.4,0xe8dcc4]].forEach((p,i)=>{const s=wkSchafM(g,p[3]);s.position.set(p[0],0,p[1]);s.rotation.y=p[2];s.scale.setScalar(1.35);leben(s);R.k(p[0],p[1],.95)});[[12,4.2,2,0xf6f2ea],[8.9,7.9,.2,0xc8a078]].forEach(p=>{const s=ziegeM(g,p[3]);s.position.set(p[0],0,p[1]);s.rotation.y=p[2];s.scale.setScalar(1.2);leben(s);R.k(p[0],p[1],.8)});
    const m=voR(R,5,4.6,1.4,7,{frau:1,st:'pferd',j:0xf08030,h:0x3a5a8a,hutf:1});voHandy(m);const d=hundM(g);d.position.set(4.4,0,6.6);d.rotation.y=-.4;leben(d);R.k(4.4,6.6,.7);for(let i=0;i<7;i++)R.i('blm',9.4+Math.cos(i)*.8,.16,4.2+Math.sin(i*2)*.6,.5,.2,.4,0xd8c060,i)}
  voAuto(R,-6.6,10.2,.42,0x2f8a9a);voLampe(R,3.6,10.8,-.4);
  /* Wacholder, rote Felsen */
  [[12.2,-4.4],[-12.4,1.6],[1.4,-12.4],[-9.4,-9.2]].forEach((p,i)=>{const q=R.P(p[0],p[1]);inst('cyl',q[0],.6,q[1],.2,1.2,.2,0x7a5a42);inst('sphT',q[0],1.7,q[1],1.15,1.3,1.1,0x5a7a4a);inst('sph',q[0]+.6,1.3,q[1]+.4,.75,.8,.75,0x6a8a56);inst('sph',q[0]-.5,2.2,q[1]-.2,.7,.8,.7,0x4f6e42);for(let k=0;k<4;k++)inst('blm',q[0]+Math.cos(k*1.7)*1,1.5+(k%2)*.6,q[1]+Math.sin(k*1.7)*.9,.09,.09,.09,0x5a7ab0);kreis(q[0],q[1],1.05)});[[8,-11,1.3],[11.8,-8.2,1]].forEach(p=>{const q=R.P(p[0],p[1]);weFels(q[0],q[1],p[2])});
  voRand(R,14,(x,z,i)=>{if(i%4===0)weSalbei(x,z,.8);else if(i%4===2)svGras(x,z,1.2)},26)}

/* ==================== 8 Heutiges Kulturzentrum mit Tanzplatz ==================== */
/* Fransentuch der Tänzerinnen: liegt über Schultern und Armen, Fransen am Rand */
function voTuch(m,c1,c2){const g=grp(0,0,-.14,m.g),P=[[-1.15,1.55],[-.75,1.75],[-.3,1.85],[.3,1.85],[.75,1.75],[1.15,1.55]],U=[[-1.2,1.15],[-.85,.85],[-.35,.62],[.35,.62],[.85,.85],[1.2,1.15]],z=x=>.16*Math.abs(x)-.1;voTeil(g,'Tuch',n=>{for(let i=0;i<5;i++){const a=P[i],b=P[i+1],c=U[i+1],d=U[i];n.beid([a[0],a[1],z(a[0])],[b[0],b[1],z(b[0])],[c[0],c[1],z(c[0])-.12],[d[0],d[1],z(d[0])-.12])}},c1,0,0,0,1,true);
  voTeil(g,'TuB',n=>{for(let i=0;i<5;i++){const d=U[i],c=U[i+1],k=.12;n.beid([d[0],d[1]+k,z(d[0])-.145],[c[0],c[1]+k,z(c[0])-.145],[c[0],c[1]+.02,z(c[0])-.15],[d[0],d[1]+.02,z(d[0])-.15])}const x=.0,y=1.28,s=.26;n.beid([x-s,y,-.23],[x,y-s,-.25],[x+s,y,-.23],[x,y+s,-.2])},c2);
  const f=grp(0,0,0,g);voTeil(f,'TuF',n=>{for(let i=0;i<5;i++)for(let k=0;k<5;k++){const u=k/5,x=U[i][0]+(U[i+1][0]-U[i][0])*u,y=U[i][1]+(U[i+1][1]-U[i][1])*u,w=.05;n.beid([x-w/2,y,z(x)-.12],[x+w/2,y,z(x)-.12],[x+w/3,y-.36,z(x)-.17],[x-w/3,y-.36,z(x)-.17])}},c2);return f}
function ortKultur(){const R=rahmen('Heutiges Kulturzentrum mit Tanzplatz'),g=R.g;voBoden(R,15,0xa2b060,[0xaeba6a,0x94a456,0xb6b070]);
  /* Parkplatz mit Schulbus und Auto */
  {const q=grp(-9.3,0,6.2,g);q.rotation.y=.2;box(7.4,.06,8,0x6a6e74,0,.06,0,q);for(let i=0;i<4;i++)box(7,.02,.14,0xf4f4ee,0,.1,-3.8+i*2.55,q)}voAuto(R,-9.1,7.6,.2,0xf0b02c,{bus:1});voAuto(R,-9.7,4.4,.2,0x3a7ab0);
  /* Rundhaus: Holzstützen, Glas, flaches Kegeldach mit Solarplatten, Lichtkuppel */
  {const q=grp(-5.8,0,-7,g),r=5.4;bwRund(q,r+1,.14,0xb8b0a4,0,.07,0);bwRund(q,r-.1,4.2,0x8ab4c4,0,2.2,0,true);bwRund(q,r+.02,.7,0xb08458,0,.45,0);bwRund(q,r+.02,.5,0xb08458,0,4.05,0);const n=20;for(let i=0;i<n;i++){const a=i/n*6.283;const b=box(.24,4.3,.4,i%2?0xa87444:0xb98552,Math.cos(a)*r,2.2,Math.sin(a)*r,q,i%2===0);b.rotation.y=-a;if(i%2===0){const s=box(.18,.18,1.5,0x8a5e38,Math.cos(a)*(r+.6),4.2,Math.sin(a)*(r+.6),q);s.rotation.y=-a+1.57}}
    for(let i=0;i<n;i++){const a=(i+.5)/n*6.283;if(i%5===1)continue;const s=mesh(gBox,i%3?0xa8ccd8:0xc4dee6,Math.cos(a)*(r-.06),2.4,Math.sin(a)*(r-.06),.1,2.6,.5,q);s.rotation.y=-a}
    /* Band mit geometrischem Muster */for(let i=0;i<36;i++){const a=i/36*6.283,b=box(.06,.36,.36,[0xb4552e,0x2f6f9f,0xd8a030,0xf4ead2][i%4],Math.cos(a)*(r+.05),4.08,Math.sin(a)*(r+.05),q);b.rotation.order='YXZ';b.rotation.y=-a;b.rotation.x=.785}
    const K=voForm('KZd',n=>{const m=20,p=(i,r,y)=>{const a=i/m*6.2832;return[Math.cos(a)*r,y,Math.sin(a)*r]};for(let i=0;i<m;i++){n.vier(p(i+1,6.7,4.35),p(i,6.7,4.35),p(i,1.4,6.3),p(i+1,1.4,6.3));n.vier(p(i+1,6.7,4.1),p(i,6.7,4.1),p(i,6.7,4.35),p(i+1,6.7,4.35));n.vier(p(i,6.7,4.1),p(i+1,6.7,4.1),p(i+1,5,4.1),p(i,5,4.1))}});mesh(K,0x7a8a80,0,0,0,1,1,1,q,true);bwRund(q,1.5,.7,0xb98552,0,6.5,0,true);mesh(gSph,0xbfe0ea,0,6.8,0,1.4,.7,1.4,q);
    const al=Math.atan2(1.95,5.3);[.35,.95,1.55,2.15].forEach(a=>{const p=grp(Math.cos(a)*4.1,5.36,Math.sin(a)*4.1,q);p.rotation.order='YXZ';p.rotation.y=-a+Math.PI/2;p.rotation.x=al;box(2.1,.1,2.5,0x24406e,0,.1,0,p,true);box(2.18,.06,2.58,0xd8dce0,0,.06,0,p);[-.35,.35].forEach(x=>box(.04,.12,2.5,0x8ab0e0,x,.1,0,p));box(2.1,.12,.04,0x8ab0e0,0,.1,0,p)});
    /* Eingang mit Glastüren, zeigt zum Platz */const t=grp(0,0,0,q);t.rotation.y=.75;box(3.6,3.9,.6,0xb98552,0,1.95,r+.1,t,true);[-1,1].forEach(s=>{box(1.35,3.2,.66,0x9accdc,s*.75,1.65,r+.12,t);box(.08,.7,.1,0x3a3e46,s*.2,1.6,r+.5,t)});const v=box(4.6,.2,2,0x8a5e38,0,4,r+.9,t,true);[-1,1].forEach(s=>cyl(.13,3.9,0xb98552,s*2,1.95,r+1.7,t,true));R.k(-5.8,-7,r+.5);const c=Math.cos(.75),sn=Math.sin(.75);[-1,1].forEach(s=>R.k(-5.8+s*2*c+(r+1.7)*sn,-7-s*2*sn+(r+1.7)*c,.2));R.k(-5.8+(r+.2)*sn,-7+(r+.2)*c,1.9)}
  /* Tanzplatz: Rasenkreis, Schattendach aus Zweigen ringsum (vorn offen) */
  const X=4.1,Z=-.4;R.sch(X,Z,7.7,0xc8a878,.08);R.sch(X,Z,5.3,0x8cae54,.12);{const q=grp(X,0,Z,g),r0=5.7,r1=7.9,n=12,a0=-2.5,a1=1.0;for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n;[r0,r1].forEach(r=>{cyl(.12,3.7,0x9a7648,Math.cos(a)*r,1.85,Math.sin(a)*r,q,r===r0&&i%2===0);if(r===r0||i%1===0)R.k(X+Math.cos(a)*r,Z+Math.sin(a)*r,.18)});deStab(q,[Math.cos(a)*(r0-.3),3.72,Math.sin(a)*(r0-.3)],[Math.cos(a)*(r1+.3),3.72,Math.sin(a)*(r1+.3)],.08,0x8a6238);if(i<n){const b=a0+(a1-a0)*(i+1)/n;[r0,r1].forEach(r=>deStab(q,[Math.cos(a)*r,3.62,Math.sin(a)*r],[Math.cos(b)*r,3.62,Math.sin(b)*r],.09,0x8a6238));for(let k=0;k<10;k++){const w=a+(b-a)*((k%5)+.5)/5,r=r0+.35+Math.floor(k/5)*1.2+(k%2)*.3;R.i('sph',X+Math.cos(w)*r,3.95+(k%3)*.06,Z+Math.sin(w)*r,.75,.2,.62,[0x5f8a3e,0x72984a,0x4f7a38,0x86a050][(i+k)%4],k+i)}}}}
  /* Bänke im Schatten mit Zuschauern */
  [-1.75,-.5,.55].forEach((a,i)=>{const x=X+Math.cos(a)*6.9,z=Z+Math.sin(a)*6.9,ry=Math.atan2(-Math.cos(a),-Math.sin(a));weBank(g,x,z,ry,3);R.kasten(x,z,3.1,.9,ry);if(i===0){const m=voMensch(g,x-.6*Math.cos(ry),z+.6*Math.sin(ry),ry,i*3+2,{sitzt:1,y:.67,alt:i===0,st:i?'cap':'zopf',frau:!i,j:i?0x3a4254:0xe86a8a});if(i===2)armSchwung(m,'ar',1.5,.3,5,0)}});
  /* große Trommel: vier Menschen sitzen darum und singen, alle schlagen gemeinsam */
  {const q=grp(X+1.2,0,Z-1,g);bwRund(q,1.15,.8,0xa86a3a,0,.75,0,true);bwRund(q,1.18,.1,0xf0e0bc,0,1.17,0);bwRund(q,1.19,.1,0x7a4a26,0,1.05,0);bwRund(q,1.19,.1,0x7a4a26,0,.4,0);for(let i=0;i<12;i++){const a=i*.5236,b=a+.26,c=b+.26;deStab(q,[Math.cos(a)*1.17,1.05,Math.sin(a)*1.17],[Math.cos(b)*1.17,.4,Math.sin(b)*1.17],.025,0xf0e0bc);deStab(q,[Math.cos(b)*1.17,.4,Math.sin(b)*1.17],[Math.cos(c)*1.17,1.05,Math.sin(c)*1.17],.025,0xf0e0bc)}R.k(X+1.2,Z-1,2.4);
    [.5,2.07,3.64,5.21].forEach((a,i)=>{const x=Math.cos(a)*2.15,z=Math.sin(a)*2.15,ry=Math.atan2(-x,-z);voStuhl(q,x,z,ry,[0x3a4254,0x2f7fc8,0x8a3a3a,0x3a7a5a][i]);const m=voMensch(q,x,z,ry,[1,6,3,9][i],{sitzt:1,y:.7,st:['zopf','cap','kurz','zopf'][i],j:[0xd8402f,0x3a4254,0xf4f0e6,0x7a5ac0][i],alt:i===2,brille:i===2});const f=t=>Math.pow(Math.abs(Math.sin(t*3.2)),.7);voArmB(m,-1,t=>[-.18,1.28+f(t)*.32,.66,1.35-f(t)*.75,0,0],h=>{sph(.12,m.haut,0,0,0,h);cyl(.03,.75,0xd8b070,0,.32,0,h);cyl(.07,.2,0xf6f2ea,0,.72,0,h)});const mu=sph(.07,0x7a2a2a,0,-.2,.46,m.kopf);bewegt(mu,t=>{mu.scale.set(.09,.04+Math.abs(Math.sin(t*1.6))*.07,.05)})})}
  /* Tanzende im Uhrzeigersinn um die Trommel: zwei mit Fransentuch, eine im Kleid mit Metallkegeln, ein Junge im Bänderhemd */
  [[0,{frau:1,st:'zopf',j:0x8a2a6a,rock:0x8a2a6a,band:1},0x20a0b0,0xf8d040],[1.57,{frau:1,st:'zopf',kind:1,j:0xe8502a,rock:0xe8502a,band:1},0x7a4ac0,0xf49ac0],[3.14,{frau:1,st:'zopf',j:0x2a7ac8,rock:0x2a7ac8},null],[4.71,{kind:1,st:'kurz',j:0xf0b02c,lang:1},null]].forEach((p,i)=>{const w=grp(0,0,0,g),m=voMensch(w,0,0,0,i*2+1,p[1]);w.userData.fahrt=i<3?1:undefined;if(p[2]){[-1,1].forEach(s=>voArm(m,s,[s*1.15,1.62,.1]));const f=voTuch(m,p[2],p[3]);bewegt(f,t=>{f.rotation.x=Math.sin(t*6+i)*.1})}
    else if(i===2){/* Kegelkleid */voTeil(m.g,'Kegel',n=>{for(let k=0;k<4;k++)for(let j=0;j<14;j++){const a=j*.4488+k*.224,y=.16+k*.2,R0=h=>.66*(1-(h-.045)/1.15)+.035;n.stab([Math.cos(a)*R0(y),y,Math.sin(a)*R0(y)],[Math.cos(a)*R0(y+.15),y+.15,Math.sin(a)*R0(y+.15)],.038,5,.012)}},0xd8dce4);box(.8,.1,.62,0xf8d040,0,1.02,0,m.g);voArmB(m,-1,t=>[-.5,1.05,.3]);voArmB(m,1,t=>[.45,1.75+Math.sin(t*3.2)*.22,.5])}
    else{[0,1,2].forEach(k=>box(.74,.06,.62,[0xd8402f,0x2f7fc8,0x3a9a6a][k],0,1.1+k*.2,0,m.g));armSchwung(m,'al',.9,.5,3.2,0);armSchwung(m,'ar',.9,.5,3.2,3.1)}
    bewegt(w,t=>{const a=p[0]+t*.16,r=4.45,d=i<2?Math.sin(t*.7+i*2)*.9:0;w.position.set(X+Math.cos(a)*r,Math.abs(Math.sin(t*3.2+i))*.16,Z+Math.sin(a)*r);w.rotation.y=Math.atan2(-Math.sin(a),Math.cos(a))+d;m.bl.rotation.x=Math.sin(t*3.2+i)*.5;m.br.rotation.x=-Math.sin(t*3.2+i)*.5})});
  /* Stand mit Frybread: Pfanne, Teig, fertige Brote, gestreiftes Dach */
  {const q=grp(8.8,0,10,g);q.rotation.y=-.55;box(4,1.35,1.3,0x3a8a8a,0,.68,0,q,true);box(4.3,.12,1.6,0xd8b070,0,1.4,0,q,true);[0,1,2].forEach(i=>{const d=box(.5,.5,.05,[0xf0b02c,0xd8402f,0xf4f0e6][i],-1.2+i*1.2,.7,.68,q);d.rotation.z=.785});[-1.95,1.95].forEach(x=>[-.6,-2].forEach(z=>cyl(.08,4,0xe8e4da,x,2,z+(z<-1?.2:.9),q,true)));for(let i=0;i<9;i++){const s=box(.49,.1,3.2,i%2?0xf6f2ea:0xd8402f,-1.96+i*.49,4.1,-.6,q,true);s.rotation.x=.16;box(.49,.4,.06,i%2?0xf6f2ea:0xd8402f,-1.96+i*.49,3.68,.96,q)}
    for(let i=0;i<8;i++){const b=bwRund(q,.3,.1,[0xe0a04a,0xd0903e][i%2],-1.4+(i%4)*.34,1.52+Math.floor(i/4)*.11,.2);cyl(.05,.12,0xa86a2a,-1.4+(i%4)*.34,1.53+Math.floor(i/4)*.11,.2,q)}cyl(.5,.16,0x2a2a30,1.1,1.54,.1,q,true);cyl(.44,.04,0xe8b848,1.1,1.63,.1,q);const br=grp(1.1,1.68,.1,q);bwRund(br,.27,.08,0xe8b060,0,0,0);bewegt(br,t=>{br.position.y=1.68+Math.max(0,Math.sin(t*1.3))*.5;br.rotation.x=Math.max(0,Math.sin(t*1.3))*3.14});[-.2,.15].forEach((x,i)=>cyl(.11,.36,[0xc83a4a,0xf0c040][i],x,1.64,-.2,q));
    const m=voMensch(q,.6,-1.2,0,4,{frau:1,st:'pferd',j:0xf4f0e6,schuerze:0xd8402f});voArmB(m,-1,t=>[.1,1.45+Math.max(0,Math.sin(t*1.3))*.2,.8]);R.kasten(8.8,10,4.3,1.7,-.55);R.kasten(9.5,8.8,4.2,1.6,-.55);}
  /* Schulklasse kommt an */
  {const b=voR(R,-4.2,4.6,1.1,8,{kind:1,st:'cap',ruck:0x2f7fc8,j:0xf08030,hautNr:4});voHandy(b);voR(R,5.8,11.6,2.6,10,{kind:1,st:'zopf',ruck:0xf0b02c,j:0x3a9a6a})}
  voLampe(R,-3.5,9.4,.4);[[-12.6,-3.4,.9],[1.6,-13,.95],[12.9,-5.6,.85],[-11.2,-9.2,0]].forEach(p=>{if(!p[2])return;const q=R.P(p[0],p[1]);wePappel(q[0],q[1],p[2])});
  voRand(R,15,(x,z,i,lx,lz)=>{if(lx<-8&&lz>1)return;gras(x,z,.9);blumeI(x+.5,z+.2,i%6);if(i%3===0)heide(x-.5,z,1.2)})}

function etappeVO(){[ortTipiDorf,ortLanghaus,ortZeichen,ortWigwam,ortPlankenhaus,ortPueblo,ortHogan,ortKultur].forEach(f=>{try{f()}catch(e){console.error('VO',f.name,e)}})}
/* ---------- Teil wi.js ---------- */
/* ==================== Gebiet Wildnis (8 Orte, Kürzel wi) ==================== */
/* Gesteinsschichten: feste Höhen für alle Felsen eines Orts, damit die Streifen wie in echt auf gleicher Höhe durchlaufen: [Dicke, Farbe] */
const WI_ROT=[[1.1,0x9c4a30],[.8,0xd08a58],[.9,0xb4623c],[1.3,0xc67448],[.6,0xecc898],[1.4,0xa8543a],[.9,0xd89a68],[1.2,0xb86a42],[.7,0x8e4630],[1.5,0xcc8050],[1.1,0xb4623c],[.8,0xe4b888]];
const WI_GRAU=[[1,0x857a6e],[.9,0xa4988a],[1.2,0x94887a],[.8,0xb8aa98],[1.1,0x8c8072],[1.3,0xa89a88],[.9,0x7e7468],[1.3,0xb0a290],[1,0x908474],[1.4,0xa4968a],[1,0xbcae9c]];
function wiHoehe(S,n){let y=0;for(let i=0;i<n;i++)y+=S[i%S.length][0];return y}
function wiFarbe(S,y){let h=0;for(let i=0;i<S.length;i++){h+=S[i][0];if(y<h)return S[i][1]}return S[S.length-1][1]}
function wiW(R,fn,x,z,a,b,c){const p=R.P(x,z);return fn(p[0],p[1],a,b,c)}
/* Felsen aus n Schichten (lokal), Halbmesser rx, rz; o: sch Schichten, spitz wie stark er oben schmaler wird, fest 0 ohne Hindernis; Rückgabe: Höhe der Oberseite */
function wiFels(R,x,z,rx,rz,n,ry,o){o=o||{};const S=o.sch||WI_ROT,k=o.spitz==null?.2:o.spitz;let y=0;ry=ry||0;for(let i=0;i<n;i++){const s=S[i%S.length],f=(1-k*i/Math.max(1,n))*(i%2?1.05:.95),a=i===n-1?0:.06;R.i('mesa',x+Math.sin(i*1.9+x)*rx*a,y+s[0]/2,z+Math.cos(i*1.4+z)*rz*a,rx*f,s[0]*1.03,rz*f,s[1],ry+(i%3-1)*.13);y+=s[0]}
  const m=Math.max(5,Math.round((rx+rz)*1.6));for(let i=0;i<m;i++){const a=i/m*6.283+x,q=1.04+(i%3)*.05;R.i('kant',x+Math.cos(a)*rx*q,.28,z+Math.sin(a)*rz*q,.45+(i%4)*.18,.42+(i%3)*.16,.5,S[(i*2)%4][1],a)}
  if(o.fest!==0){if(Math.abs(rx-rz)<.7)R.k(x,z,Math.max(rx,rz)*1.06);else R.kasten(x,z,rx*2,rz*2,ry)}return y}
/* Boden: Scheibe mit Flecken; Rand aus Gras, Salbei und Steinen; der Zugang bleibt frei */
function wiBoden(R,c,F){R.sch(0,0,R.r,c,.04);R.sch(0,-R.r*.16,R.r*.7,c,.075);for(let i=0;i<34;i++){const a=i*2.4+.4,q=Math.sqrt((i+.5)/34)*(R.r-1.6);if(Math.sin(a)*q>R.r*.2&&Math.abs(Math.cos(a)*q)<3.4)continue;R.i('rund',Math.cos(a)*q,.067+(i%5)*.005,Math.sin(a)*q,1.1+(i%4)*.4,.03,.8+(i%3)*.4,F[i%F.length],i)}}
function wiRand(R,art,n){n=n||34;for(let i=0;i<n;i++){const a=i/n*6.283+.11,q=R.r-.5+(i*7%5)*.2,x=Math.cos(a)*q,z=Math.sin(a)*q;if(z>0&&Math.abs(x)<4.4)continue;const p=R.P(x,z);if(wegAbstand(p[0],p[1])<.8||imSee(p[0],p[1],1))continue;const vorn=z>R.r*.3;
  if(i%5===0&&!vorn){if(art==='W')weFeige(p[0],p[1],.8);else weSalbei(p[0],p[1],.9)}else if(i%5===2)R.i('kant',x,.2,z,.5+(i%3)*.15,.4,.45,art==='W'?0xb4623c:0xa89a88,i);else{svGras(p[0],p[1],1.1+(i%3)*.25);svGras(p[0]+.5,p[1]+.35,1)}}}
function wiGras(R,n,r0,r1,frei,h){for(let i=0;i<n;i++){const a=i*2.4+.9,q=r0+(r1-r0)*Math.sqrt((i+.5)/n),x=Math.cos(a)*q,z=Math.sin(a)*q;if(z>0&&Math.abs(x)<2.8||frei&&frei(x,z))continue;const p=R.P(x,z);svGras(p[0],p[1],(h||.9)+(i%4)*.18)}}
/* Tier in einem Ort: lokal, mit Hindernis r (0 ohne) und Höhe y */
function wiTier(R,fn,x,z,rot,s,r,y){const t=fn(R.g);t.position.set(x,y||0,z);t.rotation.y=rot||0;if(s)t.scale.multiplyScalar(s);leben(t);if(r)R.k(x,z,r);return t}
/* Staubwolken hinter etwas, das rennt oder sich wälzt */
const WI_STAUB=new THREE.MeshLambertMaterial({color:0xe6cc98,transparent:true,opacity:.42,depthWrite:false});
function wiStaub(par,x,n,w){const g=grp(x,0,0,par),I=new THREE.InstancedMesh(gSph,WI_STAUB,n),M=new THREE.Matrix4();I.frustumCulled=false;I.userData.keep=1;g.add(I);bewegt(g,t=>{for(let i=0;i<n;i++){const u=(t*.8+i/n)%1,k=((.16+u*.34)*(u>.8?(1-u)*5:1)+.01)*.5;M.makeScale(k*1.5,k*.8,k*1.2);M.setPosition(-u*w,.16+u*.5,Math.sin(i*2.6)*.5*(1+u));I.setMatrixAt(i,M)}I.instanceMatrix.needsUpdate=true});return g}
/* Bach im Ort: Uferband, Wasser, hellere Mitte; P lokale Punkte */
function wiBach(R,P,w,ufer){const s=spl(P,.8).map(p=>R.P(p[0],p[1]));wegBand(s,w+1.5,ufer,.11);wegBand(s,w,WASSER,.16);wegBand(s,w*.42,0x5a90e4,.175);return s}
/* Strömung: helle Streifen treiben den Bach entlang */
function wiStrom(s,n,v,w){const L=s.length-1;for(let i=0;i<n;i++){const b=box(1.1,.015,.12,0xb4d4f2,0,.19,0,scene),o=((i*7)%5/4-.5)*w;bewegt(b,t=>{const u=((t*v+i/n)%1)*L,k=Math.min(L-1,Math.floor(u)),a=s[k],c=s[k+1],f=u-k,l=Math.hypot(c[0]-a[0],c[1]-a[1])||1;b.position.set(a[0]+(c[0]-a[0])*f-(c[1]-a[1])/l*o,.19,a[1]+(c[1]-a[1])*f+(c[0]-a[0])/l*o);b.rotation.y=Math.atan2(-(c[1]-a[1]),c[0]-a[0])})}}
/* Wasserfall (lokal): stehende Wasserfläche, fallende helle Streifen, Gischt */
function wiFall(g,x,z,w,h,tief){tief=tief||1.2;box(w,h,.3,0x86b8e6,x,h/2+.1,z,g);box(w*.5,h,.36,0xa8d0f0,x-.1,h/2+.1,z,g);box(w*.8,.12,tief,0x86b8e6,x,h+.1,z+.1-tief/2,g);const G=grp(x,0,z+.22,g),S=[0,1,2,3,4].map(i=>box(.18,1.1,.05,0xf2faff,(i-2)*w*.2,0,0,G));bewegt(G,t=>{S.forEach((s,i)=>{s.position.y=h-((t*.9+i*.37)%1)*(h-.5)})});const F=[-1,0,1].map(i=>sph(.5,0xf2faff,x+i*w*.34,.25,z+.45,g));bewegt(F[1],t=>{F.forEach((f,i)=>f.scale.set(.5+Math.sin(t*5+i*2)*.1,.28+Math.sin(t*6+i)*.09,.42))})}

/* ---------- Tiere der Wildnis (schauen nach +x) ---------- */
/* Dickhornschaf: Widder mit großen Schneckenhörnern; o.k weibliches Tier oder Lamm mit kurzen Hörnern */
const wiSchaf=automerge(function(par,o){o=o||{};return svVier(par,{f:0xa07a54,b:0xf0e6d4,hinten:0xf6f0e4,h:1.05,bl:.85,bh:.46,bw:.36,lr:.09,socke:0xe8dcc6,huf:0x2a2018,nl:.5,nr:.21,na:.5,hr:.28,hl:1.4,ht:.35,sc:0xf0e6d4,ohr:[.6,'spitz'],sl:.12,grasen:.8,
  x:(g,k,kh)=>{[-1,1].forEach(z=>{const P=o.k?[[-.02,.24,.12],[-.14,.46,.2],[-.3,.52,.27]]:[[.02,.22,.13],[-.2,.46,.24],[-.5,.4,.36],[-.62,.08,.46],[-.42,-.22,.52],[-.1,-.26,.56],[.1,-.08,.6]];for(let i=0;i<P.length-1;i++)deStab(kh,[P[i][0],P[i][1],P[i][2]*z],[P[i+1][0],P[i+1][1],P[i+1][2]*z],(o.k?.06:.14)-i*.015,i%2?0xc0a070:0xb09060)})}})});
/* Bergziege: weißes, zottiges Fell, Bart, kurze schwarze Hörner */
const wiZiege=automerge(function(par){return svVier(par,{f:0xf6f2e8,b:0xeae2d2,h:.95,bl:.78,bh:.48,bw:.38,lr:.11,huf:0x1a1614,schulter:1.05,nl:.4,nr:.24,na:.6,hr:.26,hl:1.5,ht:.35,sc:0xe8dccc,ohr:[.7,'spitz'],sl:.16,grasen:.7,
  x:(g,k,kh)=>{[-1,1].forEach(z=>{deStab(kh,[-.02,.2,z*.1],[-.1,.46,z*.13],.05,0x1a1614);deStab(kh,[-.1,.46,z*.13],[-.24,.64,z*.15],.035,0x1a1614)});cone(.12,.42,0xfffdf6,.28,-.4,0,kh).rotation.x=Math.PI;[.45,-.45].forEach(x=>[-1,1].forEach(z=>sph(.2,0xfffdf6,x,.95,z*.22,k,.9,1.3,.8)))}})});
/* Kuhstärling: kleiner schwarzer Vogel mit braunem Kopf, pickt und hüpft */
const wiStar=automerge(function(par){const g=grp(0,0,0,par);sph(.15,0x1e2224,0,.2,0,g,1.4,1,.9);const k=grp(.17,.33,0,g);sph(.1,0x6a4630,0,0,0,k);cone(.03,.1,0x3a3a3e,.12,-.01,0,k).rotation.z=-1.57;box(.26,.03,.09,0x16181a,-.28,.2,0,g);[-1,1].forEach(z=>cyl(.015,.12,0x2a2a2e,0,.06,z*.05,g));const ph=rnd()*6;g.userData.anim=t=>{k.rotation.z=-Math.max(0,Math.sin(t*3+ph))*.9;k.rotation.y=Math.sin(t*1.1+ph)*.6};return g});
/* Kaninchenkauz: lange Beine, weiße Brauen, gelbe Augen; knickst und dreht den Kopf */
const wiKauz=automerge(function(par){const g=grp(0,0,0,par),B=0x8a6444,H=0xe8dcc4,k=grp(0,0,0,g);[-1,1].forEach(z=>{cyl(.04,.5,0xd8c8a8,0,.25,z*.11,g);box(.2,.04,.12,0xd8c8a8,.06,.02,z*.11,g)});sph(.3,B,0,.78,0,k,.9,1.25,.95);sph(.24,H,.12,.72,0,k,.7,1.1,.85);for(let i=0;i<3;i++)box(.04,.05,.34,B,.27-i*.015,.56+i*.14,0,k);[-1,1].forEach(z=>sph(.26,0x6a4a32,-.04,.76,z*.24,k,.8,1.3,.35));const kh=grp(.02,1.24,0,k);sph(.27,B,0,0,0,kh,1,.88,1.05);sph(.2,H,.1,-.06,0,kh,.8,.8,1.05);[-1,1].forEach(z=>{sph(.085,0xf6d030,.22,.04,z*.12,kh,.5,1,1);sph(.04,0x14100c,.265,.04,z*.12,kh);const b=box(.06,.05,.2,0xfdf8ea,.22,.15,z*.12,kh);b.rotation.x=z*.3});cone(.04,.12,0xd8c060,.3,-.06,0,kh).rotation.z=-2;const ph=rnd()*6;g.userData.anim=t=>{k.position.y=-Math.max(0,Math.sin(t*2.2+ph)-.55)*.4;kh.rotation.y=Math.sin(t*.8+ph)*1.1};return g});
/* Wegekuckuck (Roadrunner): gestreift, Schopf, langer Schwanz, schnelle Beine */
const wiKuckuck=automerge(function(par){const g=grp(0,0,0,par),B=0x6a5238,H=0xe6dcc6,k=grp(0,.62,0,g);sph(.26,B,0,0,0,k,1.5,.85,.8);sph(.2,H,.14,-.08,0,k,1.2,.8,.8);for(let i=0;i<4;i++)box(.05,.22,.44,i%2?H:0x4a3826,-.22+i*.12,.1,0,k);const s=grp(-.36,.06,0,k);box(.95,.05,.16,0x3a3028,-.46,0,0,s);box(.2,.06,.17,H,-.86,0,0,s);const n=grp(.32,.12,0,k);cyl(.09,.4,H,.04,.16,0,n);sph(.15,B,.08,.4,0,n,1.2,1,.95);cone(.045,.4,0x4a4640,.38,.37,0,n).rotation.z=-1.65;for(let i=0;i<3;i++)cone(.05,.24,0x3a2c20,-.02-i*.06,.56-i*.03,0,n).rotation.z=.5+i*.2;[-1,1].forEach(z=>{sph(.035,0x14100c,.17,.43,z*.12,n);box(.12,.04,.03,0x3a8ac0,.1,.46,z*.135,n)});const b=[-1,1].map(z=>{const q=grp(0,-.1,z*.11,k);cyl(.03,.52,0x8a7a60,0,-.25,0,q);box(.2,.03,.08,0x8a7a60,.06,-.5,0,q);return q});g.userData.anim=t=>{b[0].rotation.z=Math.sin(t*16)*.8;b[1].rotation.z=-Math.sin(t*16)*.8;s.rotation.z=-.35+Math.sin(t*3)*.22;k.position.y=.62+Math.abs(Math.sin(t*16))*.04};return g});
/* Gürteltier: Panzer mit Gürteln, spitze Schnauze, Ohren, langer Schwanz */
const wiGuertel=automerge(function(par){const g=grp(0,0,0,par),B=0xa08a74,D=0x7a6654;sph(.4,B,0,.44,0,g,1.5,.95,.95).castShadow=true;for(let i=0;i<7;i++){const x=-.3+i*.1,r=.405*Math.sqrt(Math.max(.1,1-(x/.6)*(x/.6)));const c=cyl(r,.035,i%2?D:0xb8a48c,x,.45,0,g);c.rotation.z=Math.PI/2}const k=grp(.55,.42,0,g);sph(.2,B,.06,0,0,k,1.3,.9,.85);cone(.12,.42,0xb8a08a,.42,-.06,0,k).rotation.z=-1.7;sph(.04,0x2a1a14,.62,-.09,0,k);[-1,1].forEach(z=>{const e=sph(.1,0xc8a894,-.06,.24,z*.1,k,.4,1.5,.7);sph(.03,0x14100c,.24,.04,z*.12,k)});const s=grp(-.56,.36,0,g);for(let i=0;i<4;i++){const c=cyl(.09-i*.018,.24,i%2?D:B,-.1-i*.2,-.04-i*.05,0,s);c.rotation.z=1.35}const b=[[.3,1],[.3,-1],[-.3,1],[-.3,-1]].map(p=>{const q=grp(p[0],.22,p[1]*.2,g);cyl(.07,.22,D,0,-.1,0,q);return q});g.userData.anim=t=>{b.forEach((q,i)=>{q.rotation.z=Math.sin(t*8+(i===0||i===3?0:3.14))*.5});k.rotation.z=-.2+Math.sin(t*1.7)*.2;s.rotation.y=Math.sin(t*3)*.3};return g});
/* Wüstenschildkröte: hoher Panzer mit Platten */
const wiSchildk=automerge(function(par){const g=grp(0,0,0,par);sph(.5,0x7a5c34,0,.36,0,g,1.25,.85,1).castShadow=true;box(1.1,.12,.9,0xb89a5a,0,.26,0,g);[[0,.79,0,.2],[.32,.68,0,.17],[-.32,.68,0,.17],[.12,.66,.28,.15],[.12,.66,-.28,.15],[-.22,.64,.27,.14],[-.22,.64,-.27,.14]].forEach(p=>sph(p[3],0xc8a45c,p[0],p[1]-.06,p[2],g,1,.45,1));const k=grp(.6,.32,0,g);cyl(.09,.3,0x9a8458,.04,.02,0,k).rotation.z=-1.1;sph(.14,0x9a8458,.24,.1,0,k,1.2,.9,.9);[-1,1].forEach(z=>sph(.03,0x14100c,.33,.14,z*.1,k));const b=[[.4,1],[.4,-1],[-.4,1],[-.4,-1]].map(p=>{const q=grp(p[0],.2,p[1]*.4,g);cyl(.11,.24,0x8a7448,0,-.08,0,q);return q});g.userData.anim=t=>{b.forEach((q,i)=>{q.rotation.z=Math.sin(t*2+(i===0||i===3?0:3.14))*.35});k.rotation.z=Math.sin(t*.8)*.25;k.position.x=.6+Math.sin(t*.8)*.04};return g});
/* Klapperschlange: ruht eingerollt, nur die Rassel bewegt sich */
const wiSchlange=automerge(function(par){const g=grp(0,0,0,par),T=bwGeo('wiRing',()=>new THREE.TorusGeometry(1,.26,5,14));[[.62,.16,0xb89468],[.44,.36,0xa07c50],[.27,.52,0xb89468]].forEach(p=>{const m=mesh(T,p[2],0,p[1],0,p[0],p[0],p[0],g,true);m.rotation.x=Math.PI/2});for(let i=0;i<9;i++){const a=i*.698;sph(.1,0x5a3e26,Math.cos(a)*.66,.3,Math.sin(a)*.66,g,1,.35,1);if(i%2)sph(.08,0x5a3e26,Math.cos(a)*.45,.47,Math.sin(a)*.45,g,1,.35,1)}const k=grp(.12,.66,0,g);sph(.15,0xb89468,.22,.06,0,k,1.5,.6,1.1);[-1,1].forEach(z=>sph(.03,0x14100c,.3,.11,z*.11,k));const s=grp(-.55,.3,.25,g);for(let i=0;i<4;i++)sph(.075-i*.008,0xe0d0a8,0,.12+i*.1,0,s);g.userData.anim=t=>{s.rotation.z=Math.sin(t*34)*.16*(Math.sin(t*.6)>0?1:.1);k.rotation.y=Math.sin(t*.5)*.35};return g});
/* Gilaspecht: heller Kopf mit rotem Fleck, schwarz-weiß gestreifter Rücken */
function wiSpecht(par,s){const g=grp(0,0,0,par);sph(.2,0xd8c0a0,0,0,0,g,1.1,1.5,1);for(let i=0;i<4;i++)box(.12,.06,.36,i%2?0xf6f2e8:0x1e1c1c,-.16,-.18+i*.1,0,g);sph(.16,0xd8c0a0,.06,.34,0,g);sph(.09,0xd8302a,.02,.46,0,g,1.1,.6,1);cone(.04,.3,0x2a2a2e,.32,.33,0,g).rotation.z=-1.57;[-1,1].forEach(z=>sph(.03,0x14100c,.16,.39,z*.12,g));g.scale.setScalar(s||1);return g}
/* Weißkopfseeadler mit beweglichen Flügeln: fl Flügel, rumpf, kopf; wiFluegel(a, u, sitzt) stellt die Haltung ein */
function wiAdler(par){const g=grp(0,0,0,par),F=0x3e2a1c,W=0xfaf6ec,r=grp(0,0,0,g);sph(.42,F,0,0,0,r,1.55,.68,.72).castShadow=true;box(.75,.08,.62,W,-.95,.02,0,r);const k=grp(.56,.1,0,r);sph(.25,W,.06,.06,0,k,1.15,1,.95);const s=cone(.1,.3,0xf2b420,.4,.02,0,k);s.rotation.z=-1.85;[-1,1].forEach(z=>{sph(.045,0x14100c,.24,.14,z*.17,k);box(.2,.04,.05,0xe8e0d0,.22,.21,z*.17,k)});const b=grp(0,-.22,0,r);[-1,1].forEach(z=>{cyl(.08,.3,F,.05,-.06,z*.16,b);cyl(.05,.24,0xf2b420,.05,-.28,z*.16,b);box(.26,.05,.18,0xf2b420,.1,-.4,z*.16,b)});
  const fl=[-1,1].map(z=>{const w=grp(.08,.12,z*.24,r);box(.92,.08,1.2,F,0,0,z*.6,w,true);const a=grp(0,0,z*1.2,w);box(.8,.06,1.1,dk(F,1.25),-.04,.02,z*.5,a,true);for(let i=0;i<4;i++)box(.13,.04,.6,F,-.34+i*.2,.03,z*1.2,a);return{w,a,z}});g.userData.adler={r,k,b,fl};return g}
function wiFluegel(g,t,u){const q=g.userData.adler,s=Math.sin(t*7);q.fl.forEach(f=>{f.w.rotation.x=-f.z*((1-u)*s*.55+u*-1.25);f.a.rotation.x=-f.z*((1-u)*(s*.4-.15)+u*-.2);f.w.scale.z=1-u*.25;f.a.scale.z=1-u*.55;f.w.rotation.y=f.z*u*.35});q.r.rotation.z=u*.85;q.k.rotation.z=-u*.85;q.b.rotation.z=-u*.85}

/* ---------- Bisonherde: Bulle wälzt sich im Staub, Kühe, rotbraune Kälber, Kuhstärlinge, Beobachterin hinter dem Zaun ---------- */
function ortWiBison(){const R=rahmen('Bisonherde'),g=R.g;wiBoden(R,0xb8ae58,[0xa8a450,0xc8b862,0x9c9c4a,0xb4a24e]);
  /* Staubkuhle mit wälzendem Bullen */
  R.sch(-4.6,-2.4,3.9,0xc09a66,.115);R.sch(-4.6,-2.4,3,0xd2ac78,.145);for(let i=0;i<16;i++){const a=i*.393;R.i('sph',-4.6+Math.cos(a)*3.8,.12,-2.4+Math.sin(a)*3.8,.6,.24,.45,[0xb08a56,0xa07c4c][i%2],-a)}
  {const a=grp(-4.6,1.02,-2.4,g),q=grp(0,0,0,a),b=weBison(q,{liegt:1});b.position.y=-.82;a.rotation.y=.5;a.userData.fahrt=1;q.userData.fahrt=1;leben(b);bewegt(q,t=>{q.rotation.x=1.35+Math.sin(t*1.5)*.8;q.position.y=Math.sin(t*3)*.08});for(const s of [-1,1]){const w=wiStaub(a,s*1.2,4,1.4);w.position.y=-.9;w.position.z=s*.8}R.k(-4.6,-2.4,2.2)}
  /* stehende und grasende Tiere: [x, z, Drehung, Größe, Kalb] */
  const B=[[4.2,-2.6,2.7,1.22,0],[9,1,-2.3,1.08,0],[1.4,-9.8,.35,1.1,0],[-10.6,2.8,-.9,1.08,0],[2.3,-5.3,3.5,.6,1],[7,3.2,-2.6,.56,1]].map(p=>{const b=wiTier(R,q=>weBison(q,{kalb:p[4]}),p[0],p[1],p[2],p[3],p[4]?1:1.75);return b});
  /* Kuhstärlinge sitzen auf dem Buckel und laufen im Gras */
  [[0,-.3,0],[0,.72,.12],[3,-.4,0]].forEach((p,i)=>{const s=wiStar(B[p[0]]);s.position.set(p[1],p[1]>.5?2.74:2.34,p[2]);s.scale.setScalar(1.15);s.userData.frei=1;leben(s)});[[3,0.6,1],[1.7,-1.2,2.5]].forEach(p=>wiTier(R,wiStar,p[0],p[1],p[2],1.3,0));
  /* ein Kalb rennt eine Runde */
  {const P=Array.from({length:24},(_,j)=>{const a=j/24*6.283;return R.P(8.2+Math.cos(a)*3.1,-8+Math.sin(a)*2.1)});const k=weBison(scene,{kalb:1,lauf:1,tempo:9});k.scale.setScalar(.56);fahren(k,bahn(P),3,0);wiStaub(k,-1.8,3,2)}
  /* Zaun aus Holz, dahinter Beobachterin mit Fernglas, Zeichner und Kind */
  [[[-13.4,6],[-9.4,7.6],[-3.4,7.4]],[[3.4,7.4],[9,7.4],[12.8,6.4]]].forEach(L=>weZaun(L.map(p=>R.P(p[0],p[1]))));
  {const m=weR(R,-5.6,9.3,Math.PI+.1,1,{frau:true,hose:1,hut:1,haube:0,tuch:1});fernglasM(m);m.al.rotation.x=m.ar.rotation.x=-2.35;bewegt(m.g,t=>{m.g.rotation.y=Math.PI+Math.sin(t*.5)*.35})}
  {const k=weR(R,-7.4,9.2,Math.PI-.3,6,{kind:1});armSchwung(k,'ar',1.7,.3,2.4,0)}
  {const m=weR(R,5.6,9.4,Math.PI-.2,4,{frau:false,weste:1,haut:0x8c5c3e,hr:0x1a1410});weHand(m,'al',f=>{box(.8,.6,.05,0xfdf6e0,0,0,.16,f);sph(.16,0x6a4428,-.04,.02,.2,f,1.4,.8,.2);sph(.09,0x38241a,.2,-.03,.2,f,1,1,.2)},1.2);armSchwung(m,'ar',1.35,.16,6,0)}
  {const q=tischL(g,8.4,9.6,1.8,.9,WEF.holz,.1);box(.5,.1,.36,0x8a3a2a,-.4,1.06,0,q);box(.5,.1,.36,0x3a5a7a,-.36,1.16,.04,q).rotation.y=.2;cyl(.12,.26,0x8ab0c0,.4,1.14,0,q);weKiste(g,9.9,0,8.8,.8,.4);R.kasten(8.8,9.4,3.2,1.2,.1)}
  /* Präriegras, Blumen, Steine, ein Salzleckstein, Pappel als Schattenbaum */
  wiGras(R,170,2.4,15,(x,z)=>Math.hypot(x+4.6,z+2.4)<4.3||z>6.6&&z<10.6,1.05);for(let i=0;i<26;i++){const a=i*2.4,q=5+(i*5%9),x=Math.cos(a)*q,z=Math.sin(a)*q;if(Math.abs(x)<2.8&&z>0||Math.hypot(x+4.6,z+2.4)<4.2)continue;const p=R.P(x,z);blumeI(p[0],p[1],[1,2,4][i%3])}
  wiW(R,wePappel,-9.6,-9.2,.85);wiW(R,weSalbei,-1.8,-12.6,1);wiW(R,weSalbei,12.4,-4.6,1);wiW(R,weFels,12.2,-.6,.9);wiW(R,weFels,-12.8,-2.6,1);wiRand(R,'P')}

/* ---------- Präriehund-Kolonie: Hügel mit Wachen, aufgeschnittener Bau, Kaninchenkauz ---------- */
function wiHuegel(R,x,z,s){R.i('sph',x,.02,z,1.5*s,.5*s,1.4*s,0xc49660,x);R.i('sph',x,.2*s,z,1*s,.5*s,.95*s,0xd2a870,z);R.i('rund',x,.695*s,z,.42*s,.04,.4*s,0x2e1c12,0);for(let i=0;i<7;i++){const a=i*.9+x;R.i('sph',x+Math.cos(a)*1.45*s,.08,z+Math.sin(a)*1.4*s,.2,.13,.18,0xb08450)}R.k(x,z,.95*s)}
function ortWiPraeriehunde(){const R=rahmen('Präriehund-Kolonie'),g=R.g;wiBoden(R,0xc6a860,[0xb89c54,0xd2b470,0xa89a50,0xc89e64]);
  const H=[[-4.6,1.8,1],[4.8,2.4,1.1],[-8.6,4.4,.9],[-8.8,-1.4,1.05],[9,-1.6,1],[-3.8,-3.2,.85],[3.4,-2.6,.95],[8.4,5.6,.85]];H.forEach(h=>wiHuegel(R,h[0],h[1],h[2]));
  /* Wachen stehen auf den Hügeln, hüpfen und fiepen */
  [[0,-1.2,1.75],[1,-1.9,1.8],[3,.2,1.7],[6,-1.6,1.65]].forEach((p,i)=>{const h=H[p[0]],w=wiTier(R,q=>wePraeriehund(q,{wache:1}),h[0]+.5,h[1]+.3,p[1],p[2],0,.5*h[2]);if(i<2)w.userData.fahrt=1});
  /* zwei begrüßen sich Nase an Nase, zwei Junge fressen Gras */
  [[-.82,0],[.82,Math.PI]].forEach(p=>{const w=wiTier(R,q=>wePraeriehund(q,{}),-6+p[0],6.8,p[1],1.6,0);w.userData.anim=t=>{w.position.x=-6+p[0]*(1+Math.max(0,Math.sin(t*1.5))*.16)}});R.k(-6,6.8,1);
  {const w=wiTier(R,q=>wePraeriehund(q,{}),6.2,.2,2.4,1.15,0);w.position.y=.02}
  /* Kaninchenkauz-Paar an einem verlassenen Bau */
  wiTier(R,wiKauz,9.3,-.2,-1.9,1.15,.4).userData.fahrt=1;wiTier(R,wiKauz,9.2,-1.5,-1.3,1.1,0,.6);
  /* der Bau im Schnitt: Erdblock mit Gängen und Kammern, Holzrahmen */
  {const b=grp(0,0,-8.6,g);box(11,1.4,2,0xa06e44,0,.7,0,b,true);box(11,1.2,2,0x8a5a38,0,2,0,b,true);box(11,.7,2,0x6a442c,0,2.95,0,b,true);for(let i=0;i<22;i++)box(.2+(i%3)*.12,.12,.06,[0xc09468,0x7a5236,0xb0a090][i%3],-5+i*.47,.25+(i*7%11)*.1,1.0,b);
    for(let i=0;i<26;i++){const x=-5.2+(i%13)*.86,z=-.6+Math.floor(i/13)*1.1;cone(.14,.6+(i%3)*.2,[0xc8ac58,0xb8a050,0xa8a850][i%3],x,3.5,z,b)}
    const D=0x2e1a10,G=0x4a2e1c,f=grp(0,0,1.0,b);f.scale.z=.14;[[[-3.9,3.3],[-3.5,2.4],[-2.4,1.7]],[[-2.4,1.7],[-.2,1.45],[2.2,1.7]],[[2.2,1.7],[3.4,2.4],[3.9,3.3]],[[-2.4,1.7],[-3.4,.8]],[[-.2,1.45],[.2,.7]],[[2.2,1.7],[3.5,1.1]]].forEach(L=>foRohr(f,L.map(p=>[p[0],p[1],0]),.27,D));
    [[-3.8,.7,.85,.5],[.2,.65,1.05,.5],[3.8,.95,.75,.45],[-3.1,2.35,.5,.36]].forEach(k=>sph(1,G,k[0],k[1],.4,f,k[2],k[3],1));
    /* Kinderstube mit Gras und Jungen, Schlafkammer, Toilette, Horchkammer nahe am Ausgang */
    for(let i=0;i<9;i++)box(.5,.06,.12,[0xd8bc68,0xc8a850][i%2],.2+(i%5-2)*.3,.3+(i%2)*.06,1.14,b).rotation.z=(i%3-1)*.3;[-.35,.1,.55].forEach((x,i)=>{const w=wePraeriehund(b,{});w.position.set(.15+x,.34,1.16);w.scale.setScalar(.75);w.rotation.y=i%2?2.8:.2;leben(w)});
    for(let i=0;i<6;i++)box(.4,.05,.1,0xc8a850,-3.8+(i%4-1.5)*.28,.36+(i%2)*.05,1.13,b);{const w=wePraeriehund(b,{});w.position.set(-3.85,.38,1.15);w.scale.setScalar(1.05);leben(w)}for(let i=0;i<6;i++)sph(.06,0x1e120a,3.6+(i%3)*.17,.64+Math.floor(i/3)*.08,1.16,b);
    {const w=wePraeriehund(b,{wache:1});w.position.set(-3.1,2.06,1.15);w.scale.setScalar(.72);leben(w)}
    /* einer flitzt durch den Hauptgang */
    {const w=wePraeriehund(b,{});w.scale.setScalar(1.05);leben(w);const q=grp(0,0,0,b);q.add(w);q.userData.fahrt=1;bewegt(q,t=>{const s=Math.sin(t*.8),x=s*1.9;q.position.set(x,1.22+Math.abs(x)*.1,1.18);q.rotation.y=Math.cos(t*.8)>0?0:Math.PI})}
    [-5.6,5.6].forEach(x=>box(.3,3.7,2.3,WEF.holzD,x,1.85,0,b,true));box(11.5,.24,.3,WEF.holzD,0,.12,1.1,b);box(11.4,.2,.24,WEF.holz,0,3.32,1.08,b);
    /* Rückseite: Stützbretter, Balken, Schaufel und Kiepe */
    for(let i=0;i<9;i++)box(1.12,3.1,.12,i%2?WEF.holz:0x9a6a3c,-4.8+i*1.2,1.6,-1.04,b,true);[.7,2.5].forEach(y=>box(11,.2,.14,WEF.holzD,0,y,-1.14,b));
    [-3.9,3.9].forEach((x,i)=>{sph(1,0xc49660,x,3.2,0,b,1.1,.5,.95);cyl(.36,.06,0x2e1c12,x,3.7,0,b);if(i){const w=wePraeriehund(b,{wache:1});w.position.set(x-.6,3.5,.1);w.rotation.y=-1.5;w.scale.setScalar(1.7);leben(w)}});R.kasten(0,-8.6,11.6,2.5,0)}
  /* Naturforscherin zeichnet, Kind liegt auf der Decke */
  {const m=weR(R,-2.9,7.2,2.6,3,{frau:true,hose:1,hut:1,haube:0});weHand(m,'al',f=>{box(.75,.56,.05,0xfdf6e0,0,0,.16,f);sph(.1,0xcf9f62,0,.02,.2,f,.9,1.7,.2)},1.2);armSchwung(m,'ar',1.35,.15,6,0)}
  {const m=weR(R,3.6,6.2,Math.PI-.4,10,{kind:1,frau:false});armSchwung(m,'ar',1.8,.25,2,0);const n=weR(R,5,7,Math.PI-.2,12,{frau:false,weste:1,haut:0xd8a07a});n.al.rotation.x=-.5}
  {const q=tischL(g,-9.4,8,1.3,.8,WEF.holz,.5);box(.5,.12,.36,0x3a6a4a,-.2,1.08,0,q);cyl(.1,.3,0xd8a83a,.35,1.2,0,q).rotation.z=1.2;R.kasten(-9.4,8,1.5,1,.5)}
  wiGras(R,60,2.5,12.4,(x,z)=>z<-6&&Math.abs(x)<6.6||H.some(h=>Math.hypot(x-h[0],z-h[1])<1.7),.55);wiW(R,weSalbei,-10.2,-6.2,.9);wiW(R,weSalbei,10.4,-6.6,1);wiW(R,weFeige,-7.4,-8.6,.8);wiW(R,weAgave,7.8,-8.2,.8);wiRand(R,'P',30)}

/* ---------- Canyon mit Hängebrücke: Schlucht mit Fluss, Wasserfall, Brücke aus Seilen und Brettern, Dickhornschafe ---------- */
function ortWiCanyon(){const R=rahmen('Canyon mit Hängebrücke'),g=R.g;wiBoden(R,0xca8656,[0xd89868,0xbc7446,0xe0a878,0xb06a40]);
  R.sch(0,3.4,3.7,0xb07a50,.108);R.sch(0,3.4,2.9,WASSER,.155);const s=wiBach(R,[[0,-12],[.7,-8.4],[-.5,-4.4],[0,-1],[.3,3.2]],4.4,0xb07a50);wiStrom(s,6,.09,2.8);
  /* Felswände links und rechts, hinten der Wasserfall */
  const T=[[-9,-8.8,3.3,3.2,9],[-11,-3,3.1,3.3,7],[-11.6,3,2.8,3,6],[-10.4,8,2.2,2.3,4],[-5.4,-12.4,2.6,2,8],[9,-8.8,3.2,3.2,8],[11,-3,3.1,3.2,9],[11.5,3.1,2.8,2.9,5],[10.4,8,2.1,2.3,3],[5.3,-12.5,2.6,2,10],[0,-14.1,3,1.6,7],[-7.6,-6,1.6,1.5,3],[7.5,.6,1.6,1.5,2],[-10.4,-6,2.7,2.4,8],[-11.8,0,2.5,2.4,6],[-11.4,5.6,2.3,2.1,5],[-7.2,-10.9,2.4,2,9],[-2.8,-13.7,2.1,1.7,7],[2.8,-13.8,2.1,1.7,8],[10.4,-6,2.7,2.4,9],[11.7,.1,2.5,2.3,7],[11.3,5.7,2.2,2.1,4],[7.3,-11,2.4,2,9]].map((p,i)=>wiFels(R,p[0],p[1],p[2],p[3],p[4],i*.7,{spitz:i<11?.14:.1}));[[-4.1,-6.6,1.1,1.5,4.6],[4.1,-6.8,1.1,1.6,5],[-3.9,-9.4,1.1,1.4,6],[3.9,-9.5,1.1,1.4,6.2]].forEach((p,i)=>wiFels(R,p[0],p[1],p[2],p[3],p[4],i*.9,{spitz:.1}));
  wiFall(g,0,-11.9,2.4,6.95,3);R.sch(.3,3.3,1.4,0x5a90e4,.172);
  /* Grasbüschel und Kakteen oben auf den Felsen */
  [[0,-9,-8.8],[1,-11,-3],[2,-11.6,3],[5,9,-8.8],[6,11,-3],[7,11.5,3.1]].forEach(p=>{for(let i=0;i<5;i++)R.i('con',p[1]+Math.cos(i*1.3)*1.4,T[p[0]]+.4,p[2]+Math.sin(i*1.3)*1.3,.16,.9,.16,[0x9a9a4a,0xb8a050][i%2]);R.i('sph',p[1]-.5,T[p[0]]+.3,p[2],.8,.5,.7,0x7a8a52)});
  /* Dickhornschafe auf Vorsprüngen */
  wiTier(R,q=>wiSchaf(q,{}),-7.6,-6,-.7,1.15,0,T[11]).userData.fahrt=1;wiTier(R,q=>wiSchaf(q,{k:1}),7.6,.3,-2.5,1.05,0,T[12]);wiTier(R,q=>wiSchaf(q,{k:1}),7.9,1.5,-2.1,.6,0,T[12]);wiTier(R,q=>wiSchaf(q,{}),-10.4,8,-.9,1.15,0,T[3]);wiTier(R,q=>wiSchaf(q,{k:1}),7.2,10,2.6,1.05,1.1);
  /* Hängebrücke: feste Unterlage knapp über dem Wasser, darüber schwingende Bretter und Seile */
  {const b=grp(0,0,-2.5,g);b.userData.fahrt=1;box(8.2,.05,2.5,0x6a4e30,0,.2,0,b);const w=grp(0,3,0,b);w.userData.fahrt=1;for(let i=0;i<18;i++){const x=-3.91+i*.46;box(.38,.07,2.7,[0xb08050,0x9a6a3e,0xc09060][i%3],x,.25-3+Math.pow(x/4,2)*.05,0,w,true)}
    [-1,1].forEach(z=>{let v=null,f=null;for(let i=0;i<=8;i++){const x=-4.1+i*1.025,u=Math.pow(x/4.1,2),p=[x,1.45+u*1.45-3,z*1.4],q=[x,.32+u*.14-3,z*1.36];if(v){deStab(w,v,p,.07,0xd8c08a);deStab(w,f,q,.05,0xc8ac74)}if(i>0&&i<8){deStab(w,p,q,.035,0xc8ac74);if(i<7)deStab(w,q,[x+1.025,1.45+Math.pow((x+1.025)/4.1,2)*1.45-3,z*1.4],.025,0xc8ac74)}v=p;f=q}});
    bewegt(w,t=>{const c=R.P(0,-2.5),d=Math.hypot(spieler.position.x-c[0],spieler.position.z-c[1]);w.rotation.x=Math.sin(t*1.9)*(d<5?.045:.022);w.rotation.z=Math.sin(t*1.3)*.004});
    [-1,1].forEach(x=>[-1,1].forEach(z=>{cyl(.21,3.3,WEF.holzD,x*4.15,1.65,z*1.55,b,true);[2.8,3].forEach(y=>cyl(.26,.12,0xd8c08a,x*4.15,y,z*1.55,b));deStab(b,[x*4.15,3,z*1.55],[x*4.4,.1,z*3.5],.06,0xd8c08a);cyl(.12,.6,WEF.holz,x*4.4,.3,z*3.5,b);R.k(x*4.15,-2.5+z*1.55,.2);R.linie(x*4.15,-2.5+z*1.55,x*4.4,-2.5+z*3.4,.06)}));[-1,1].forEach(x=>box(.2,.2,3.3,WEF.holz,x*4.15,3.2,0,b));[-1,1].forEach(z=>R.linie(-4.15,-2.5+z*1.5,4.15,-2.5+z*1.5,.1))}
  /* zwei Menschen gehen über die Brücke und um das Becken herum */
  {const P=[[-4.9,-2.5],[-2,-2.5],[2,-2.5],[4.9,-2.5],[5.1,1],[4.9,5],[2.6,8],[-2.6,8],[-4.9,5],[-5.1,1]];weLaeufer(R,P,1.5,0,3,{frau:true,hose:1,hut:1,haube:0});weLaeufer(R,P,1.5,19,6,{kind:1})}
  /* Geologin mit Schichtentafel (gleiche Farben wie der Fels), Kind zeigt darauf */
  {const q=grp(-6.6,0,8.4,g);q.rotation.y=.35;[-.8,.8].forEach(x=>cyl(.08,3.1,WEF.holzD,x,1.55,0,q,true));box(1.9,2.5,.1,WEF.holz,0,1.95,0,q,true);let y=.82;for(let i=0;i<9;i++){const h=WI_ROT[i][0]*.235;box(1.6,h,.08,WI_ROT[i][1],0,y+h/2,.04,q);y+=h}box(2.2,.12,.5,0x6a5448,0,3.22,0,q);R.kasten(-6.6,8.4,2,.4,.35)}
  {const m=weR(R,-4.9,9.6,-2.4,9,{frau:true,hose:1,hut:1,haube:0,haut:0x6a4430,hr:0x1a1410,weste:0x5a4030});armSchwung(m,'ar',1.9,.25,1.8,0)}weR(R,-6.8,10.6,Math.PI,12,{kind:1});
  {const q=tischL(g,7.6,12,1.5,.9,WEF.holz,-.4);[0x9c4a30,0xecc898,0xb4623c,0x8e4630].forEach((c,i)=>{const k=mesh(SV_GEO.kant,c,-.5+i*.34,1.12,(i%2)*.2-.1,.18,.15,.16,q)});R.kasten(7.6,12,1.7,1.1,-.4)}
  wiW(R,weFeige,5.2,9.6,.8);wiW(R,weAgave,-8.2,12,.8);wiW(R,weSalbei,-5.6,5.6,.6);for(let i=0;i<12;i++){const a=.5+i*.22;R.i('con',Math.cos(a+(i%3)*.12)*(3.35+(i%2)*.3),.6+(i*5%4)*.14,3.4+Math.sin(a+(i%3)*.12)*(3.35+(i%2)*.3),.08,1.2+(i*5%4)*.28,.08,[0x7a9a4a,0x8aa84e][i%2]);}[[-3.2,-7.4],[3.5,-6.4],[-3.1,.6],[3.3,.2],[-3,-9.6],[3.4,-9.4]].forEach((p,i)=>R.i('kant',p[0],.25,p[1],.6,.5,.55,WI_ROT[i%4][1],i));wiRand(R,'W',30)}

/* ---------- Felsbogen und Tafelberge: Sandsteinbogen zum Durchgehen, Felsnadeln, Balancierfelsen, Malerin, Fotografin ---------- */
/* Bogen aus waagerechten Schichten: je Höhe ein Querschnitt für jeden Fuß, oben ein gemeinsamer; Farben wie in WI_ROT */
function wiBogenGeo(S){const P=[],C=[],col=new THREE.Color(),HO=9.7,HI=6.6,xo=y=>9.3*Math.pow(Math.max(0,1-Math.pow(y/HO,2.4)),1/2.4),xi=y=>y>=HI?0:4.9*Math.pow(1-Math.pow(y/HI,2.2),1/2.2),Y=[0];{let h=0;for(let i=0;h<HO-.02;i++){const e=Math.min(HO-.04,h+S[i%S.length][0]),n=Math.max(1,Math.round((e-h)/.5));for(let k=1;k<=n;k++)Y.push(h+(e-h)*k/n);h=e;if(h>=HO-.05)break}}
  const Q=12,ring=(x0,x1,y,f,k)=>Array.from({length:Q},(_,j)=>{const a=(j+.5)/Q*6.283,c=Math.cos(a),s=Math.sin(a),q=z=>Math.sign(z)*Math.pow(Math.abs(z),.62),d=(2.15-.075*y)*f*(1+Math.sin(j*2.1+k)*.06);return[(x0+x1)/2+q(c)*Math.abs(x1-x0)/2*(1+(f-1)*.6),y,q(s)*d+Math.sin(y*.8+x0)*.16]});
  const tri=(a,b,c)=>{P.push(a[0],a[1],a[2],b[0],b[1],b[2],c[0],c[1],c[2]);for(let i=0;i<3;i++)C.push(col.r,col.g,col.b)};
  const band=(A,B)=>{for(let j=0;j<Q;j++){const m=(j+1)%Q;tri(A[j],B[j],B[m]);tri(A[j],B[m],A[m])}},deckel=(A,auf)=>{for(let j=1;j<Q-1;j++)auf?tri(A[0],A[j+1],A[j]):tri(A[0],A[j],A[j+1])};
  for(let i=0;i<Y.length-1;i++){const y0=Y[i],y1=Y[i+1],m=(y0+y1)/2;let h=0,n=0;while(n<S.length-1&&h+S[n][0]<m){h+=S[n][0];n++}const f=n%2?1.06:.95;col.set(S[n][1]);const teil=(u,v)=>{const A=ring(u(y0),v(y0),y0,f,i),B=ring(u(y1),v(y1),y1,f,i+.4);band(A,B);deckel(B,true);deckel(A,false)};
    if(m<HI-.35)[-1,1].forEach(s=>teil(y=>s*xi(y),y=>s*xo(y)*(s>0?.96:1)));else teil(y=>-xo(y),y=>xo(y)*.96)}
  const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(P,3));G.setAttribute('color',new THREE.Float32BufferAttribute(C,3));G.computeVertexNormals();G.computeBoundingSphere();return G}
function ortWiBogen(){const R=rahmen('Felsbogen und Tafelberge'),g=R.g;wiBoden(R,0xd0925e,[0xdca472,0xc27e4e,0xe6b484,0xb87448]);
  {const m=new THREE.Mesh(wiBogenGeo(WI_ROT),VMAT2);m.position.z=-2.8;m.castShadow=true;m.receiveShadow=true;g.add(m)}
  [-1,1].forEach(s=>{R.kasten(s*7.15,-2.8,4.9,4.6,0);for(let i=0;i<9;i++){const a=i*.7;R.i('kant',s*7.15+Math.cos(a)*2.8,.3,-2.8+Math.sin(a)*2.5,.5+(i%3)*.2,.5,.55,WI_ROT[i%4][1],a)}});
  /* Nadeln, Balancierfelsen, kleine Tafelberge dahinter */
  wiFels(R,-9.4,-8.4,1.5,1.5,10,.4,{spitz:.45});wiFels(R,-6.2,-11,1.3,1.3,7,1.2,{spitz:.4});wiFels(R,-12.2,-4.4,1.3,1.3,6,2,{spitz:.4});wiFels(R,.8,-12,3,1.9,4,.1);wiFels(R,4.6,-12.6,1.5,1.5,3,.8);
  {const y=wiFels(R,8.8,-8.6,1.5,1.5,4,.3,{spitz:.55});R.i('kant',8.8,y+1.35,-8.6,2.6,1.7,2.3,0xc67448,.4);R.i('kant',8.9,y+2.3,-8.5,2.1,1,1.9,0xd89a68,1.1)}
  wiFels(R,12.4,-3,1.2,1.2,3,1.4,{spitz:.4});
  /* Felsenschwalben fliegen durch den Bogen */
  [0,1,2].forEach(i=>{const v=grp(0,0,0,g);sph(.13,0x2a3a5a,0,0,0,v,1.9,.8,.8);sph(.09,0xe8b080,.16,-.04,0,v);box(.3,.03,.16,0x2a3a5a,-.3,0,0,v);const f=[-1,1].map(s=>box(.2,.03,.55,0x2a3a5a,0,.04,s*.32,v));v.scale.setScalar(1.5);bewegt(v,t=>{const a=t*.95+i*2.1,x=Math.sin(a*.5+i)*1.9,z=-2.8+Math.cos(a)*7.5;v.position.set(x,4.4+Math.sin(a*1.3+i)*1+i*.3,z);v.rotation.y=Math.atan2(Math.sin(a)*7.5*.95,Math.cos(a*.5+i)*.9);f[0].rotation.x=Math.sin(t*15)*.7;f[1].rotation.x=-Math.sin(t*15)*.7})});
  /* Malerin mit Staffelei: das Bild zeigt den Bogen */
  {const q=grp(-5.4,0,5.4,g);q.rotation.y=.45;[[-.7,.3],[.7,.3],[0,-.9]].forEach(p=>deStab(q,[p[0],0,p[1]],[0,3.2,-.1],.06,WEF.holz));box(1.9,.1,.3,WEF.holz,0,1.15,.22,q);const l=grp(0,1.95,.2,q);l.rotation.x=-.1;box(2.1,1.5,.08,0xfdf8ea,0,0,0,l,true);box(1.95,.75,.04,0x8ac0e8,0,.3,.04,l);box(1.95,.6,.05,0xdca472,0,-.4,.04,l);const t=mesh(bwGeo('wiBild',()=>new THREE.TorusGeometry(.42,.11,5,12,Math.PI)),0xb4623c,-.1,-.2,.07,1,1.1,.5,l);sph(.1,0xf6d860,.65,.5,.06,l,1,1,.3);box(.14,.5,.05,0xa8543a,.6,-.05,.07,l);
    const m=weMensch(.55,1.65,Math.PI+.15,5,{frau:true,haube:0,hut:1,rock:0x3a6a7a},q);weHand(m,'ar',f=>{cyl(.03,.6,WEF.holzH,0,.05,.2,f).rotation.x=1.3;sph(.06,0xc0392b,0,.1,.5,f)});armSchwung(m,'ar',1.5,.22,2.6,0);weHand(m,'al',f=>{const p=cyl(.36,.05,WEF.holzH,0,0,.2,f);[0xd8402e,0xf0b82a,0x2f8fd0,0xfaf6ec].forEach((c,i)=>sph(.07,c,Math.cos(i*1.4)*.2,.05,.2+Math.sin(i*1.4)*.2,f,1,.5,1))},1);R.kasten(-5.4,5.4,2,1.6,.45);const p=[.55*Math.cos(.45)+1.65*Math.sin(.45),-.55*Math.sin(.45)+1.65*Math.cos(.45)];R.k(-5.4+p[0],5.4+p[1],.65)}
  {const q=weKiste(g,-7.8,0,6.2,.9,.5);[0xd8402e,0xf0b82a,0x2f8fd0,0x3f9a4a].forEach((c,i)=>cyl(.09,.34,c,-.27+i*.18,.88,0,q));R.k(-7.8,6.2,.65)}
  /* Fotografin mit Balgenkamera unter dem Tuch, Paar steht still für das Bild */
  {const q=grp(5.2,0,5.6,g);q.rotation.y=Math.PI+.35;[[-.6,-.5],[.6,-.5],[0,.7]].forEach(p=>deStab(q,[p[0],0,p[1]],[0,1.75,0],.06,WEF.holzD));box(.9,.9,.35,WEF.holz,0,2.15,-.35,q,true);for(let i=0;i<4;i++)box(.74-i*.06,.74-i*.06,.11,i%2?0x2a2226:0x4a3236,0,2.15,-.12+i*.12,q);box(.6,.6,.1,WEF.holz,0,2.15,.4,q);const c=cyl(.2,.3,WEF.messing,0,2.15,.55,q);c.rotation.x=Math.PI/2;const c2=cyl(.15,.32,0x2a3a4a,0,2.15,.56,q);c2.rotation.x=Math.PI/2;const m=weMensch(0,-1.35,0,8,{frau:true,haube:0,hut:0,haut:0x8c5c3e,hr:0x1a1410,rock:0x8a4a5a,tuch:0},q);m.ar.rotation.x=-1.5;const tu=grp(0,2.75,-.95,q);const d=box(1.15,.08,1.5,0x2a2430,0,0,.1,tu);[-1,1].forEach(s=>{const z=box(.06,.85,1.35,0x2a2430,s*.56,-.42,.1,tu);z.rotation.z=s*.12});bewegt(tu,t=>{tu.rotation.x=Math.sin(t*1.6)*.05;tu.rotation.z=Math.sin(t*1.1)*.04});armSchwung(m,'al',2.2,.35,1.6,0);R.kasten(5.2,5.9,1.5,2.4,.35)}
  weR(R,3.7,1,.35,0,{frau:false,weste:1});weR(R,4.9,.9,.25,1,{frau:true,haube:0});{const k=weR(R,4.2,2,.3,4,{kind:1});armSchwung(k,'ar',2.4,.3,3.4,0)}
  wiTier(R,q=>eselM(q),10.4,4.4,2.5,1.2,1.3);{const q=weKiste(g,9.4,0,7,.9,.2);weKiste(g,9.4,.72,7,.6,.5,0x7a4a26);R.k(9.4,7,.8)}
  {const e=eidechse(-3.9,.75,1.8,.6,g);R.i('kant',-3.9,.35,1.8,.9,.55,.7,0xc67448,.3);R.k(-3.9,1.8,.8);bewegt(e,t=>{e.rotation.z=Math.max(0,Math.sin(t*3))*.12;e.rotation.y=.6+Math.sin(t*.5)*.2})}
  weSteppe(bahn(Array.from({length:20},(_,j)=>{const a=j/20*6.283;return R.P(.4+Math.cos(a)*3.6,-7.7+Math.sin(a)*1.2)})),1.8,0,.9);
  wiW(R,weAgave,-10.4,2.6,.8);wiW(R,weSalbei,-11.6,-.4,.8);wiW(R,weFeige,11.8,.8,.8);wiGras(R,34,4,14,(x,z)=>z>-5.6&&z<7.5&&Math.abs(x)<10.4||z<-9.8,.8);for(let i=0;i<20;i++){const a=i*2.4,q=3.2+(i*5%11),x=Math.cos(a)*q,z=Math.sin(a)*q;if(Math.abs(x)<2.7&&z>0)continue;R.i('kant',x,.14,z,.3+(i%3)*.12,.26,.3,WI_ROT[i%6][1],i)}wiRand(R,'W',32)}

/* ---------- Kakteental: Saguaros aller Größen, Feigen- und Fasskakteen, Specht im Loch, Wegekuckuck, Gürteltier, Schildkröte, Klapperschlange ---------- */
function wiFass(R,x,z,s){for(let i=0;i<3;i++)R.i('sphT',x,.62*s,z,(.62-i*.02)*s,(.72+i*.03)*s,(.62-i*.02)*s,[0x5a8a48,0x4a7a3e,0x6a9a52][i],i*.26);for(let i=0;i<10;i++){const a=i*.628;R.i('box',x+Math.cos(a)*.58*s,.66*s,z+Math.sin(a)*.58*s,.1*s,.86*s,.05*s,0x78a85c,-a);R.i('blm',x+Math.cos(a)*.66*s,(.4+(i%3)*.26)*s,z+Math.sin(a)*.66*s,.05*s,.05*s,.05*s,0xf0d890)}for(let i=0;i<6;i++){const a=i*1.05;R.i('blm',x+Math.cos(a)*.26*s,1.34*s,z+Math.sin(a)*.26*s,.14*s,.12*s,.14*s,[0xf0b02a,0xe8603a][i%2])}R.k(x,z,.68*s)}
/* großer Feigenkaktus mit roten Früchten */
function wiFeigeGross(R,x,z,s){const g=grp(x,0,z,R.g);[[0,.8,0,0,.75],[-.7,1.7,.1,.5,.62],[.65,1.75,-.05,-.45,.66],[.05,2.15,.15,.05,.6],[-1.15,2.55,.1,.7,.5],[-.35,2.75,0,.1,.5],[1.2,2.6,0,-.7,.52],[.55,3,.1,-.1,.48]].forEach((p,i)=>{const q=sph(p[4],i%2?0x6ba65a:0x5f9a52,p[0],p[1],p[2],g,.82,1.1,.26);q.rotation.z=p[3];q.castShadow=true;if(i>2)for(let k=0;k<3;k++){const a=p[3]+(k-1)*.5;sph(.13,k%2?0xe0407a:0xc82a4a,p[0]-Math.sin(a)*p[4]*1.1,p[1]+Math.cos(a)*p[4]*1.18,p[2],g,.8,1.2,.8)}for(let k=0;k<4;k++)sph(.03,0xf6ecc8,p[0]+(k%2-.5)*.4,p[1]+(k>1?.2:-.2),p[2]+p[4]*.26,g)});g.scale.setScalar(s);R.k(x,z,1.25*s);return g}
function ortWiKakteen(){const R=rahmen('Kakteental'),g=R.g;wiBoden(R,0xd29a64,[0xdeac78,0xc48852,0xe4b888,0xbc7c4a]);
  /* Saguaros: Keimling bis Riese */
  [[-5.4,-5.2,1.05],[6.4,-7.4,1.35],[-9.6,-3.6,.8],[10.4,-2.2,1],[-10.6,4.2,.6],[2,-11.6,.9],[-4,-10.4,.55],[8.8,4.4,.45],[4.2,-3.4,.3],[-3.2,-7.4,.22],[9.6,-6.2,.3]].forEach(p=>wiW(R,weSaguaro,p[0],p[1],p[2]));
  /* alter Riese in der Mitte mit Rippen, vielen Armen, Spechtloch und Blüten */
  {const q=grp(0,0,-4.2,g),C=[0x4f8a4a,0x5a9450];cyl(.95,9.6,C[0],0,4.8,0,q,true);sph(.95,C[0],0,9.6,0,q,1,.7,1);for(let i=0;i<12;i++){const a=i*.524;box(.14,9.5,.14,0x6aa65c,Math.cos(a)*.95,4.8,Math.sin(a)*.95,q).rotation.y=-a}
    [[0,4.2,2.3,3.2],[2.1,5,2.1,2.6],[3.3,3.6,2.4,3.6],[5.2,5.6,1.9,2]].forEach((p,i)=>{const a=grp(0,0,0,q);a.rotation.y=-p[0];const c=cyl(.46,p[2],C[1],p[2]/2+.4,p[1],0,a,true);c.rotation.z=Math.PI/2;sph(.52,C[1],p[2]+.4,p[1],0,a);cyl(.5,p[3],C[1],p[2]+.4,p[1]+p[3]/2,0,a,true);sph(.5,C[1],p[2]+.4,p[1]+p[3],0,a,1,.8,1);for(let k=0;k<4;k++){const b=k*1.57;box(.08,p[3],.08,0x74b066,p[2]+.4+Math.cos(b)*.5,p[1]+p[3]/2,Math.sin(b)*.5,a);sph(.17,0xfdf6ea,p[2]+.4+Math.cos(b)*.3,p[1]+p[3]+.42,Math.sin(b)*.3,a,1,.7,1);sph(.07,0xf2c840,p[2]+.4+Math.cos(b)*.3,p[1]+p[3]+.53,Math.sin(b)*.3,a)}});for(let k=0;k<7;k++){const b=k*.9;sph(.2,0xfdf6ea,Math.cos(b)*.55,10.22,Math.sin(b)*.55,q,1,.7,1);sph(.08,0xf2c840,Math.cos(b)*.55,10.36,Math.sin(b)*.55,q)}
    [[.35,6.6,.46],[-.3,3.2,.36]].forEach(p=>{const l=sph(p[2],0x8a6a42,p[0],p[1],.8,q,1,1.15,.5);sph(p[2]*.74,0x1e140c,p[0],p[1],.95,q,1,1.15,.5)});
    /* Gilaspecht schaut aus dem Loch und klopft außen am Stamm */
    {const s=grp(.35,6.5,.9,q),v=wiSpecht(s,1.35);v.rotation.y=-1.57;s.userData.fahrt=1;bewegt(s,t=>{s.position.z=.75+Math.max(-.5,Math.min(.4,Math.sin(t*.9)))*.9;s.rotation.y=Math.sin(t*1.7)*.25})}
    {const s=grp(-1.28,4.7,.35,q),v=wiSpecht(s,1.35);v.rotation.y=-.3;bewegt(s,t=>{s.rotation.z=-Math.max(0,Math.sin(t*15))*.22*(Math.sin(t*.8)>0?1:.05)})}R.k(0,-4.2,1.3);
    /* Kaktuszaunkönig auf dem Arm */
    {const z=grp(0,0,0,q);z.rotation.y=-3.3;const v=vogelM(z,0x7a5638,0xf2e8d6,2);v.position.set(2.8,7.85,0);bewegt(v,t=>{v.rotation.y=Math.sin(t*1.2)*1.2;v.position.y=7.85+Math.max(0,Math.sin(t*4)-.8)*.5})}}
  wiFeigeGross(R,-7.4,1.4,1);wiFeigeGross(R,6.8,-.6,.85);[[-4.4,2.6,1],[-3.6,4,.7],[4.4,2.4,1.1],[5.6,3.2,.75],[8.4,1.4,.9],[-8.4,-7.6,1],[3.4,-7.6,.8],[-11.2,.4,.8]].forEach(p=>wiFass(R,p[0],p[1],p[2]));
  wiW(R,weAgave,-6.4,6.4,.9);wiW(R,weAgave,10.6,1.6,.8);wiW(R,weFeige,-12,-3.4,.9);wiW(R,weFeige,5.4,-11,.9);
  /* Wegekuckuck rennt, Gürteltier schnuppert, Schildkröte wandert */
  {const P=spl([[-2.2,.6],[2.4,.4],[3,-1.4],[3.1,-5.6],[.6,-8.8],[-1.6,-8.6],[-3,-5.2],[-2.6,-1.6],[-2.2,.6]],1).slice(0,-1).map(p=>R.P(p[0],p[1]));const k=wiKuckuck(scene);k.scale.setScalar(1.4);fahren(k,bahn(P),5.4,0);wiStaub(k,-.8,3,1.2).scale.setScalar(.42)}
  {const P=Array.from({length:20},(_,j)=>{const a=j/20*6.283;return R.P(6.2+Math.cos(a)*1.7,6.4+Math.sin(a)*1.1)});const k=wiGuertel(scene);k.scale.setScalar(1.25);fahren(k,bahn(P),.9,0)}
  {const P=Array.from({length:20},(_,j)=>{const a=j/20*6.283;return R.P(-7.8+Math.cos(a)*1.5,-1.5+Math.sin(a)*.6)});const k=wiSchildk(scene);k.scale.setScalar(1.15);fahren(k,bahn(P),.28,0)}
  /* Klapperschlange ruht in der Sonne hinter einem Kranz aus Steinen */
  {const x=9.2,z=7.2;wiTier(R,wiSchlange,x,z,2.6,1.15,0,.05);for(let i=0;i<11;i++){const a=i*.571;R.i('kant',x+Math.cos(a)*1.7,.3,z+Math.sin(a)*1.5,.5+(i%3)*.12,.5,.46,WI_ROT[(i*2)%6][1],a)}R.k(x,z,2)}
  /* Pflanzenkundlerin mit Skizzenblock, Vater und Kind schauen zum Specht hinauf */
  {const m=weR(R,-3.8,7.2,Math.PI-.5,7,{frau:true,hose:1,haube:0,hut:1});weHand(m,'al',f=>{box(.75,.58,.05,0xfdf6e0,0,0,.16,f);cyl(.06,.36,0x4f8a4a,0,0,.2,f);box(.24,.07,.05,0x4f8a4a,.06,.02,.2,f)},1.2);armSchwung(m,'ar',1.35,.15,6,0)}
  {const m=weR(R,3.2,5.6,Math.PI+.4,2,{frau:false,haut:0xd8a07a,hr:0x1a1410});m.kopf.rotation.x=-.35;armSchwung(m,'ar',2.4,.12,1.5,0);const k=weR(R,3.9,7.4,Math.PI+.4,3,{kind:1});k.kopf.rotation.x=-.35}
  /* Steinränder am Pfad, Wüstenblumen, Steine */
  for(let i=0;i<9;i++)[-1,1].forEach(s=>R.i('kant',s*(2.7+Math.sin(i*.9)*.12),.16,11.6-i*.95,.3,.26,.28,WI_ROT[(i+(s>0?1:0))%5][1],i));for(let i=0;i<46;i++){const a=i*2.4+1,q=3+(i*7%10),x=Math.cos(a)*q,z=Math.sin(a)*q;if(Math.abs(x)<2.8&&z>0)continue;const p=R.P(x,z);if(i%3)blumeI(p[0],p[1],[1,2,5][i%3]);else R.i('kant',x,.14,z,.34,.26,.3,WI_ROT[i%5][1],i)}
  wiW(R,weFels,-11.4,-6,1);wiW(R,weFels,12,-5.4,.9);wiGras(R,26,4,13,null,.6);wiRand(R,'W',30)}

/* ---------- Mustangs: wilde Herde, einige galoppieren um das Wasserloch, Hengst auf dem Hügel, Stute mit Fohlen ---------- */
function ortWiMustangs(){const R=rahmen('Mustangs'),g=R.g;wiBoden(R,0xc0b05c,[0xb0a654,0xd0bc68,0xa49c4c,0xc4a85c]);
  /* Wasserloch mit Schilf */
  mesh(gDisc,0xb09060,0,.05,-5,5.6,.11,3.3,g);mesh(gDisc,WASSER,0,.08,-5,4.5,.16,2.4,g);mesh(gDisc,0x5a90e4,.3,.09,-5.1,2.8,.17,1.3,g);for(let i=0;i<20;i++){const a=i*.314,w=Math.abs(Math.sin(a))>.45;if(w&&i%2)R.i('con',Math.cos(a)*4.7,.8,-5+Math.sin(a)*2.6,.08,1.6,.08,0x7a9a4a);else if(w)R.i('kant',Math.cos(a)*4.9,.2,-5+Math.sin(a)*2.75,.4,.32,.36,0x9a8a78,i)}
  for(let i=0;i<3;i++){const t=new THREE.Mesh(bwGeo('wiWelle',()=>new THREE.TorusGeometry(1,.03,3,18)),mat(0xb4d4f2));t.position.set(-3.1+i*3,.185,-5+(i-1)*.4);t.rotation.x=Math.PI/2;g.add(t);bewegt(t,q=>{const u=(q*.4+i*.33)%1;t.scale.set(.2+u*.75,.2+u*.75,.2)})}
  /* galoppierende Herde mit Staub */
  {const P=Array.from({length:48},(_,j)=>{const a=-j/48*6.283;return[Math.cos(a)*(11.2+Math.sin(a*3)*.4),-4.6+Math.sin(a)*6.4]});const B=bahn(P.map(p=>R.P(p[0],p[1])));g.userData.fahrt=1;[[1,0,0,1],[2,0,5.4,.96],[4,1,10.6,1],[3,0,17.4,1.08]].forEach((p,i)=>{const h=wePferd(scene,{k:p[0],schecke:p[1],lauf:1,vier:{tempo:11,grasen:0,na:.95}});h.scale.setScalar(p[3]);h.userData.fahrt=1;fahren(h,B,7.4,-p[2]);wiStaub(h,-1.6,i===3?4:3,2.8)});for(let i=0;i<48;i+=1)R.i('rund',P[i][0],.094+(i%3)*.002,P[i][1],1.5,.02,1.1,[0xd0ae78,0xc8a46c][i%2],-i/48*6.283+1.57)}
  /* zwei trinken, der Hengst steht auf dem Hügel, Stute mit Fohlen */
  wiTier(R,q=>wePferd(q,{k:5,vier:{na:1.75,ht:.9,grasen:.15}}),-6.6,-5,0,1,1.4);wiTier(R,q=>wePferd(q,{k:0,vier:{na:1.75,ht:.9,grasen:.15}}),6.6,-4.7,Math.PI,.97,1.4);
  R.i('sph',-9.2,0,6.6,3.6,1.3,3,0xb4a654,.3);R.i('kant',-11,.6,7.6,1,.7,.8,0xb87450,1);R.i('kant',-7.2,.4,8.2,.8,.6,.7,0xa8623e,2);R.k(-9.2,6.6,3.1);{const h=wiTier(R,q=>wePferd(q,{k:2,vier:{grasen:0,na:.3}}),-9.2,6.6,-.9,1.12,0,1.24);h.userData.fahrt=1}
  wiTier(R,q=>wePferd(q,{k:4,schecke:1}),6.4,5.6,2.7,1,1.6);{const f=wiTier(R,q=>wePferd(q,{k:1,fohlen:1}),4.2,7.4,1.1,1,.9);const a=f.userData.anim;f.userData.anim=t=>{a&&a(t);f.position.y=Math.abs(Math.sin(t*3.4))*.28*(Math.sin(t*.7)>0?1:0)}}
  /* Zeichnerin sitzt auf einem Baumstamm */
  {const p=R.P(9.8,8.8);stammbank(p[0],p[1],R.ry+Math.PI+.7);const m=weMensch(9.4,9,Math.PI+.7,11,{frau:true,hose:1,haube:0,hut:1,sitzt:1,y:.82,haut:0xc89468,hr:0x1a1410,st:'zoepfe'},g);weHand(m,'al',f=>{box(.75,.56,.05,0xfdf6e0,0,0,.16,f);sph(.13,0x8a5230,0,0,.2,f,1.5,.7,.2)},1.1);armSchwung(m,'ar',1.3,.14,6,0)}
  wiW(R,weSalbei,-4.2,7.6,.9);wiW(R,weSalbei,12.8,3.4,1);wiW(R,weFels,-13.6,2.2,1);wiW(R,wePappel,0,-13.6,.85);wiW(R,weSalbei,-4.6,-13.2,1);wiW(R,weFels,5.4,-13,.9);
  wiGras(R,110,2,15.2,(x,z)=>{const u=Math.hypot(x/11.2,(z+4.6)/6.4);return u>.84&&u<1.18||Math.hypot(x/5.8,(z+5)/3.5)<1||Math.hypot(x+9.2,z-6.6)<3},1);for(let i=0;i<22;i++){const a=i*2.4,q=3+(i*5%12),x=Math.cos(a)*q,z=2.5+Math.abs(Math.sin(a))*q*.7;if(Math.abs(x)<2.8||Math.hypot(x,z)>15)continue;const p=R.P(x,z);blumeI(p[0],p[1],[1,0,3][i%3])}wiRand(R,'P')}

/* ---------- Furt mit Seilfähre: Floß am Seil fährt mit Planwagen hin und her, daneben flache Furt mit Trittsteinen ---------- */
function ortWiFurt(){const R=rahmen('Furt mit Seilfähre'),g=R.g;wiBoden(R,0xc4ac64,[0xb6a458,0xd2bc72,0xa8a054,0xcaa868]);
  mesh(gDisc,0xbfa070,0,.055,-3.2,13.7,.11,6.1,g).receiveShadow=true;mesh(gDisc,WASSER,0,.08,-3.2,12.9,.16,5.2,g).receiveShadow=true;mesh(gDisc,0x5a90e4,.6,.09,-3.4,9.6,.17,2.5,g);
  wiStrom([[-11,-3.4],[-6,-2],[0,-3],[6,-4.6],[11,-3.2]].map(p=>R.P(p[0],p[1])),7,.05,4.6);
  for(let i=0;i<44;i++){const a=i/44*6.283,x=Math.cos(a)*13.1,z=-3.2+Math.sin(a)*5.5;if(Math.abs(x+5.2)<2.4||Math.abs(x-4.5)<3||Math.hypot(x,z)>14.4)continue;if(i%3===0)R.i('kant',x,.2,z,.45+(i%4)*.1,.36,.42,[0x9a8a78,0xb09a80,0x86786a][i%3],i);else if(Math.abs(x)>7||i%3===1){for(let k=0;k<3;k++)R.i('con',x+k*.22,.8,z+(k%2)*.2,.07,1.5+(k%2)*.4,.07,[0x7a9a4a,0x8aa84e][k%2]);R.i('cyl',x+.1,1.5,z,.08,.42,.08,0x6a4426)}}
  /* Furt: Kiesbank knapp über dem Wasser mit großen Trittsteinen */
  box(2.7,.1,11,0xb49c78,-5.2,.165,-3.2,g);for(let i=0;i<26;i++)R.i('rund',-5.2+(i%2?1:-1)*(1.25+(i%3)*.12),.17,-8.5+i*.43,.5,.11,.42,[0xb49c78,0xa89070][i%2],i);for(let i=0;i<9;i++)R.i('rund',-5.2+(i%2?.5:-.5),.25,-8.1+i*1.23,.78,.12,.6,[0xa09484,0xb4a894,0x8e8274][i%3],i*.8);for(let i=0;i<24;i++)R.i('sph',-5.2+((i*7)%11/5-1)*1.2,.23,-8.4+i*.44,.13,.07,.11,[0xd8c8a8,0x8a7c6c,0xc0a888][i%3]);
  /* Kind hüpft über die Steine hin und zurück, ein Reiter wartet drüben */
  {const m=weLaeufer(R,[[-5.8,2.8],[-5.8,-8.8],[-5.2,-9.5],[-4.6,-8.8],[-4.6,2.8],[-5.2,3.5]],1.9,0,3,{kind:1,hose:1});m.g.position.y=.2}
  {const p=grp(-.2,0,-11,g);p.rotation.y=.25;const r=weReiter(p,7,{winkt:1,mensch:{frau:true,haut:0xc89468,hr:0x1a1410}}),pf=r.userData.pferd;/* alles ans Pferd hängen, damit Reiterin und Pferd aus der Ferne gemeinsam ausblenden */r.children.slice().forEach(c=>{if(c!==pf)pf.attach(c)});R.kasten(-.2,-11,3.6,1.5,.25)}
  /* Seil über den Fluss, Pfosten, Rollen */
  const SX=6.9;[[3.2,1],[-9.8,-1]].forEach(p=>{cyl(.24,3.6,WEF.holzD,SX,1.8,p[0],g,true);cyl(.3,.2,0xd8c08a,SX,2.75,p[0],g);deStab(g,[SX,3.1,p[0]],[SX+.4,.1,p[0]+p[1]*1.9],.06,0xd8c08a);cyl(.14,.6,WEF.holz,SX+.4,.3,p[0]+p[1]*1.9,g);R.linie(SX,p[0],SX+.4,p[0]+p[1]*1.9,.25)});{let v=null;for(let i=0;i<=10;i++){const u=i/10,p=[SX,2.75-Math.sin(u*Math.PI)*.45,3.2-u*13];if(v)deStab(g,v,p,.06,0xd8c08a);v=p}}
  /* Anleger */
  [[2.7,1],[-9.2,-1]].forEach(p=>{for(let i=0;i<5;i++)box(4.2,.1,.42,i%2?WEF.holz:WEF.holzH,4.5,.19,p[0]-.9+i*.45,g,true);[-1,1].forEach(s=>cyl(.15,1,WEF.holzD,4.5+s*2.2,.5,p[0]-p[1]*.9,g,true))});R.linie(2.2,1.95,6.8,1.95,.12);R.linie(2.2,-8.45,6.8,-8.45,.12);
  /* Floß mit Planwagen, Fährmann zieht am Seil, Familie fährt mit */
  {const f=grp(4.5,0,-3.2,g);f.userData.fahrt=1;for(let i=0;i<9;i++){const c=cyl(.24,5.3+(i%2)*.2,[0x9a6a3e,0x8a5c34,0xa8764a][i%3],-1.84+i*.46,.26,0,f,true);c.rotation.x=Math.PI/2}for(let i=0;i<12;i++)box(4.1,.07,.4,i%2?WEF.holzH:0xb88a56,0,.52,-2.45+i*.445,f);[-1,1].forEach(s=>{[-2.3,0,2.3].forEach(z=>cyl(.07,1,WEF.holzD,s*1.95,1,z,f));box(.09,.09,4.8,WEF.holz,s*1.95,1.45,0,f)});
    const q=grp(-.35,.55,0,f);q.rotation.y=Math.PI/2;const w=wePlanwagen(q,{k:0,deichsel:0});w.scale.setScalar(.74);[-1,1].forEach(z=>box(.5,.25,1.9,WEF.holzD,-.35,.66,z*1.9-.1,f));
    const m=weMensch(1.4,.6,Math.PI/2,4,{frau:false,hut:1,weste:1,haut:0x6a4430,hr:0x1a1410},f);m.g.position.y=.55;armSchwung(m,'ar',1.9,.45,2.4,0);armSchwung(m,'al',1.9,.45,2.4,3.1);const k=weMensch(1.45,-1.6,2.6,9,{kind:1},f);k.g.position.y=.55;armSchwung(k,'al',2.5,.3,3,0);const n=weMensch(-1.15,1.85,-.6,5,{frau:true},f);n.g.position.y=.55;
    [-1.9,1.9].forEach(z=>{const r=new THREE.Mesh(bwGeo('wiRolle',()=>new THREE.TorusGeometry(.2,.06,5,12)),mat(WEF.eisen));r.position.set(2.4,2.36,z);r.rotation.y=Math.PI/2;f.add(r);deStab(f,[1.95,1.4,z],[2.4,2.2,z],.04,0xd8c08a)});
    bewegt(f,t=>{f.position.z=-3.2+Math.max(-1,Math.min(1,Math.sin(t*.28)*1.35))*2.05;f.position.y=Math.sin(t*1.6)*.03;f.rotation.x=Math.sin(t*1.3)*.008})}
  /* diesseits: nächster Wagen wartet, Unterstand mit Glocke, Fährfrau, Kisten */
  {const q=grp(8,0,7.4,g);q.rotation.y=2.2;const w=wePlanwagen(q,{k:2});w.scale.setScalar(.8);R.kasten(8,7.4,6,2.6,2.2);}
  {const m=weR(R,3.9,6.4,Math.PI-.2,10,{frau:false,weste:1});armSchwung(m,'ar',2.4,.35,3,0);weR(R,3.6,8,Math.PI,12,{kind:1})}
  {const q=grp(-9,0,6.4,g);q.rotation.y=.5;[[-1.6,-1.1],[1.6,-1.1],[-1.6,1.1],[1.6,1.1]].forEach(p=>cyl(.12,3.2,WEF.holzD,p[0],1.6,p[1],q,true));deDach(q,0,3.2,0,3.8,2.8,1.1,0x8a4a36,WEF.holz);box(3.3,2.6,.12,WEF.holz,0,1.4,-1.1,q,true);for(let i=0;i<5;i++)box(.05,2.6,.18,WEF.holzD,-1.3+i*.65,1.4,-1.1,q);weBank(q,-.3,-.5,0,2.2);weMensch(-.6,-.45,0,1,{frau:true,sitzt:1,y:.67,haube:1},q);const b=grp(1.6,2.75,1.3,q);box(.1,.1,.6,WEF.eisen,0,.2,-.1,b);cone(.2,.36,WEF.messing,0,-.06,.12,b);sph(.06,0x2a2a2e,0,-.26,.12,b);bewegt(b,t=>{b.rotation.x=Math.sin(t*3)*.3*(Math.sin(t*.5)>0?1:.1)});R.kasten(-9,6.4,3.6,2.8,.5)}
  weKiste(g,-6.6,0,8.6,.9,.3);weFass(g,-5.6,9.2,.8,0x78b0c8);R.k(-6.2,8.9,1.1);
  /* Enten und springender Fisch */
  {const p=R.P(-9,-3.6);[0,2.6].forEach(a=>{const e=ente(scene);e.scale.setScalar(1);leben(e);schwimm(e,p[0],p[1],1.1,1.5,.35,a,.02)})}{const f=fischK(g,0x8a9aa0);f.userData.keep=1;bewegt(f,t=>{const u=(t*.32)%1,v=Math.min(1,u*3.2);f.position.set(-1.6+v*2.6,-.6+Math.sin(v*Math.PI)*1.9,-4);f.rotation.z=Math.cos(v*Math.PI)*.9})}
  [[-9.6,-9.4,.95],[9.9,-9.2,1],[-12.4,3.4,.8],[12.4,3,.75],[2.6,-12.9,.7]].forEach(p=>wiW(R,wePappel,p[0],p[1],p[2]));wiGras(R,50,4,13.4,(x,z)=>Math.abs(x)<14&&z>-9.8&&z<3.8||Math.hypot(x-8,z-7.4)<3.4||Math.hypot(x+9,z-6.4)<2.4,1);wiRand(R,'P',30)}

/* ---------- Adlerfelsen: hoher Fels mit Horst und Jungen, Weißkopfseeadler landet, Bergziegen, kleiner Wasserfall, Beobachtungspunkt ---------- */
function ortWiAdler(){const R=rahmen('Adlerfelsen'),g=R.g,S={sch:WI_GRAU};wiBoden(R,0xbe9468,[0xcca67c,0xae8458,0xa89468,0xc49a6a]);
  const H=wiFels(R,.6,-7.4,4.2,3.4,10,0,S),A=wiFels(R,-4.6,-5.4,2.9,2.8,6,.5,S),W=wiFels(R,5.4,-7.4,2.8,2.8,7,1,S),Z=wiFels(R,-8,-3,1.9,1.9,3,.2,S),V=wiFels(R,.2,-3.3,2.2,1.5,2,0,S),U=wiFels(R,-2.9,-1.9,1.2,1.1,1,1,S);
  /* Kiefern und Gras oben */
  [[.6,H,-7.6,1],[2.4,H,-6.6,.7],[5.9,W,-8.2,.8]].forEach(p=>{R.i('cyl',p[0],p[1]+.7*p[3],p[2],.16*p[3],1.5*p[3],.16*p[3],0x7a4a2e);[[1.5,1.15,1.6],[2.4,.85,1.4],[3.2,.55,1.3]].forEach(q=>R.i('con',p[0],p[1]+q[0]*p[3],p[2],q[1]*p[3],q[2]*p[3],q[1]*p[3],0x3a7650))});
  /* Horst aus Ästen mit zwei Jungen */
  const hx=-4.6,hz=-4.9;{const n=grp(hx,A,hz,g);for(let i=0;i<26;i++){const a=i*.62,r=1.35+(i%3)*.16,b=box(1.5,.1,.1,[0x7a5a3a,0x9a7850,0x5e4530,0xb09468][i%4],Math.cos(a)*r,.12+(i%5)*.13,Math.sin(a)*r,n,i%4===0);b.rotation.set((i%3-1)*.2,-a+1.57+(i%2?.35:-.3),(i%5-2)*.08)}cyl(1.35,.4,0x6a4e34,0,.2,0,n,true);cyl(1.1,.1,0xc8b078,0,.45,0,n);
    [[-.4,.3,0],[.45,.35,1.8]].forEach(p=>{const k=grp(p[0],.5,p[1],n);sph(.34,0xa8a098,0,.3,0,k,1,1.15,1);const q=grp(.06,.74,0,k);sph(.24,0xb8b0a8,0,0,0,q);const o=cone(.07,.2,0x3a3a3e,.26,.02,0,q);o.rotation.z=-1.4;[-1,1].forEach(z=>sph(.04,0x14100c,.17,.07,z*.12,q));k.rotation.y=-1.2+p[2]*.2;bewegt(q,t=>{q.rotation.z=.4+Math.sin(t*4+p[2])*.3;q.position.y=.74+Math.max(0,Math.sin(t*2+p[2]))*.1})})}
  /* Weißkopfseeadler: fliegt eine Runde, landet auf dem Rand des Horsts, bleibt sitzen, fliegt wieder los */
  {const a=wiAdler(g);a.scale.setScalar(1.35);a.userData.fahrt=1;const L=[hx+1.5,A+1.55,hz+.5];bewegt(a,t=>{const T=20,u=(t%T)/T,f=Math.min(1,u/.62),e=f*6.283,k=Math.pow(Math.sin(f*Math.PI),.7);let sitz=u>.62?1:Math.max(0,1-Math.min(f,1-f)/.05);
      const X=L[0]+(1-Math.cos(e))*4.6,Y=L[1]+k*4.2,Zz=L[2]+Math.sin(e)*6.2*(f<.5?1:.55)+k*2.6;a.position.set(X,Y,Zz);if(u>.62)a.rotation.set(0,-1.1,0);else{const d=.004,f2=Math.min(1,f+d),e2=f2*6.283,k2=Math.pow(Math.max(0,Math.sin(f2*Math.PI)),.7),dx=(1-Math.cos(e2))*4.6-(1-Math.cos(e))*4.6,dz=Math.sin(e2)*6.2*(f2<.5?1:.55)+k2*2.6-Math.sin(e)*6.2*(f<.5?1:.55)-k*2.6;a.rotation.set(0,sitz>.9?-1.1:Math.atan2(-dz,dx),0)}wiFluegel(a,t*(k>.9?.4:1),sitz)})}
  /* zweiter Adler sitzt oben auf einem toten Baum */
  {const b=grp(-1.1,H-.15,-6.2,g);cyl(.14,3.4,0x9a8a78,0,1.7,0,b,true);[[.9,2.6,.5],[-.7,2,-.6]].forEach(p=>{const c=cyl(.07,1.5,0x9a8a78,p[0]*.7,p[1],0,b);c.rotation.z=-p[2]*2});const a=wiAdler(b);a.position.set(0,4.15,0);a.rotation.y=-1.3;a.scale.setScalar(1.15);wiFluegel(a,0,1);const k=a.userData.adler.k;bewegt(k,t=>{k.rotation.y=Math.sin(t*.8)*.9})}
  /* Bergziegen auf den Absätzen, ein Zicklein springt hin und her */
  wiTier(R,wiZiege,.5,-3.3,-2.6,1.1,0,V);wiTier(R,wiZiege,-8,-3,-.8,1.2,0,Z).userData.fahrt=1;{const z=wiZiege(g);z.scale.setScalar(.62);leben(z);const q=grp(0,0,0,g);q.add(z);q.userData.fahrt=1;bewegt(q,t=>{const s=Math.sin(t*.9),u=Math.max(0,Math.min(1,s*1.6+.5)),p=[-2.9+(-1.1+2.9)*u,U+(V-U)*u+Math.sin(u*Math.PI)*.9,-1.9+(-3+1.9)*u];q.position.set(p[0],p[1],p[2]);q.rotation.y=Math.cos(t*.9)>0?.55:.55+Math.PI})}
  /* kleiner Wasserfall, Becken, Bach nach rechts vorn */
  wiFall(g,5.6,-4.5,1.5,W-.45,2.6);R.sch(5.6,-2.7,2.5,0x9a8a78,.108);R.sch(5.6,-2.7,1.9,WASSER,.155);const s=wiBach(R,[[6,-2.2],[7.8,-.2],[8.4,2],[9.6,3.8]],1.5,0x9a8a78);R.sch(9.8,4.2,2.2,0x9a8a78,.108);R.sch(9.8,4.2,1.6,WASSER,.155);wiStrom(s,3,.16,.7);for(let i=0;i<18;i++){const a=i*.35,o=i%2;R.i('kant',(o?5.6:9.8)+Math.cos(a)*(o?2.4:2.1),.22,(o?-2.7:4.2)+Math.sin(a)*(o?2.4:2.1),.4,.34,.36,WI_GRAU[i%5][1],i)}for(let i=0;i<10;i++)R.i('con',10.6+Math.cos(i)*1.2,.8,5+Math.sin(i)*1.1,.08,1.6,.08,0x7a9a4a);
  /* Beobachtungspunkt: Holzplattform mit Geländer und Fernrohr */
  {const q=grp(-6,0,5.4,g);q.rotation.y=.35;for(let i=0;i<8;i++)box(.62,.14,3.4,i%2?WEF.holzH:WEF.holz,-2.2+i*.63,.1,0,q,true);[[-2.5,-1.7],[0,-1.7],[2.5,-1.7],[-2.5,1.6]].forEach(p=>cyl(.1,1.5,WEF.holzD,p[0],.75,p[1],q,true));[.8,1.4].forEach(y=>{box(5.1,.1,.1,WEF.holz,0,y,-1.7,q);box(.1,.1,3.3,WEF.holz,-2.5,y,0,q)});const c=Math.cos(.35),n=Math.sin(.35),P=(a,b)=>[-6+a*c+b*n,5.4-a*n+b*c],a=P(-2.5,1.6),b=P(-2.5,-1.7),d=P(2.5,-1.7);R.linie(a[0],a[1],b[0],b[1],.15);R.linie(b[0],b[1],d[0],d[1],.15);
    [0,2.1,4.2].forEach(w=>deStab(q,[.9+Math.cos(w)*.5,.15,-.8+Math.sin(w)*.5],[.9,1.75,-.8],.05,WEF.holzD));const f=grp(.9,1.9,-.8,q);f.rotation.x=.45;const r=cyl(.12,1.3,WEF.messing,0,0,-.1,f,true);r.rotation.x=Math.PI/2;const r2=cyl(.17,.4,0x5a3420,0,0,-.75,f);r2.rotation.x=Math.PI/2;bewegt(f,t=>{f.rotation.y=Math.sin(t*.5)*.2});const e=P(.9,-.8);R.k(e[0],e[1],.5);
    const m=weMensch(.9,.75,Math.PI,5,{frau:true,hose:1,haube:0,hut:1},q);m.g.position.y=.17;m.kopf.rotation.x=-.2;m.ar.rotation.x=-1.6;const h=P(.9,.75);R.k(h[0],h[1],.6);const k=weMensch(-1.1,-.5,Math.PI-.3,6,{kind:1},q);k.g.position.y=.17;armSchwung(k,'ar',2.3,.25,2.6,0);const j=P(-1.1,-.5);R.k(j[0],j[1],.5)}
  {const m=weR(R,3.9,4.6,Math.PI+.5,8,{frau:false,weste:1,haut:0xd8a07a,hr:0x1a1410});fernglasM(m);m.al.rotation.x=m.ar.rotation.x=-2.4;m.kopf.rotation.x=-.25;bewegt(m.g,t=>{m.g.rotation.y=Math.PI+.5+Math.sin(t*.6)*.25})}
  [[-10.6,1.6,.95],[-9.6,-7,1.05],[10.2,-5,.9],[-3.6,-10.8,.8],[10.4,8,.7]].forEach(p=>wiW(R,weKiefer,p[0],p[1],p[2]));wiW(R,weSalbei,3.2,7.8,.7);wiW(R,weSalbei,-9.4,8.2,.8);wiGras(R,40,3,12.2,(x,z)=>z<-1&&Math.abs(x)<9||Math.hypot(x+6,z-5.4)<3.3||x>4&&z<6.4,.8);for(let i=0;i<16;i++){const a=i*2.4,q=4+(i*5%8),x=Math.cos(a)*q,z=1.5+Math.abs(Math.sin(a))*q*.7;if(Math.abs(x)<2.8||Math.hypot(x,z)>12||Math.hypot(x+6,z-5.4)<3.8)continue;R.i('kant',x,.16,z,.34,.28,.3,WI_GRAU[i%5][1],i)}wiRand(R,'W',28)}

function etappeWI(){[ortWiBison,ortWiPraeriehunde,ortWiCanyon,ortWiBogen,ortWiKakteen,ortWiMustangs,ortWiFurt,ortWiAdler].forEach(f=>{try{f()}catch(e){console.error('Fehler in '+f.name+':',e)}})}
/*@@TEILE-ENDE@@*/
/* ==================== Etappe 4: Landschaft je Gebiet, Kleinteile, Rand ==================== */
const SGX0=-212,SGZ0=-306,SGW=213,SGH=254,SG=new Uint8Array(SGW*SGH);
function sgMark(x,z,r){const i0=Math.max(0,Math.floor((x-r-SGX0)/2)),i1=Math.min(SGW-1,Math.ceil((x+r-SGX0)/2)),j0=Math.max(0,Math.floor((z-r-SGZ0)/2)),j1=Math.min(SGH-1,Math.ceil((z+r-SGZ0)/2));for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const cx=i*2+SGX0,cz=j*2+SGZ0;if((cx-x)*(cx-x)+(cz-z)*(cz-z)<=r*r)SG[j*SGW+i]=1}}
function sgFrei(x,z){const i=Math.round((x-SGX0)/2),j=Math.round((z-SGZ0)/2);return i>=0&&i<SGW&&j>=0&&j<SGH&&!SG[j*SGW+i]}
const TH={};function thFrei(x,z,d){const i=Math.floor(x/8),j=Math.floor(z/8);for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++){const l=TH[(i+a)+'|'+(j+c)];if(l)for(let k=0;k<l.length;k++){const q=l[k];if((q[0]-x)*(q[0]-x)+(q[1]-z)*(q[1]-z)<d*d)return false}}return true}
function thSet(x,z){const k=Math.floor(x/8)+'|'+Math.floor(z/8);(TH[k]=TH[k]||[]).push([x,z])}
/* Blick auf einen Ort frei halten: Stelle liegt vor dem Eingang (bis 24 vor dem Rand, nach vorn breiter) */
function vorOrt(x,z,rand){return Math.abs(x)<17&&z>146||EXTRAZONEN.some(e=>{const d={S:[0,1],N:[0,-1],O:[1,0],W:[-1,0]}[e.t],dx=x-e.x,dz=z-e.z,v=dx*d[0]+dz*d[1],q=Math.abs(dx*d[1]-dz*d[0]);return v>e.r*.5&&v<e.r+24&&q<e.r*.8+(rand||0)})}
function sgFrei2(x,z){return EXTRAZONEN.every(e=>Math.hypot(x-e.x,z-e.z)>e.r+2)}
/* Baum je Landschaft: Wüste Saguaros, Norden Kiefern, Prärie Pappeln, Goldland Kiefern und Felsen */
function gebBaum(x,z,geb,s,r){if(vorOrt(x,z,1)||glAbst(x,z)<5)return;r=r==null?rnd():r;s=s||1;const l=weLand(x,z);
  if(l==='W'){if(r<.6)weSaguaro(x,z,s);else if(r<.8)weFeige(x,z,s);else weAgave(x,z,s*.8)}
  else if(l==='N')weKiefer(x,z,s*(1+r*.35));
  else if(geb==='GO'||geb==='EB'){if(r<.5)weKiefer(x,z,s*.95);else if(r<.8)wePappel(x,z,s*.9);else weFels(x,z,1.3*s)}
  else if(nassAbst(x,z)<16||r<.62)wePappel(x,z,s*(.85+r*.3));else weKiefer(x,z,s*.9);thSet(x,z)}
/* kleines Geschäft mit Schaufassade zwischen den Orten der Stadt: Hutmacherin, Bäckerei, Schneiderei, Schuhmacher, Frisör, Uhrmacherin; Bild statt Schrift */
function weGeschaeft(x,z,r,k,nr){const C=[[0x8a5a3a,0xb07a4a,0x5a4438],[0xc8b070,0xe0c888,0x7a3a2e],[0x6a8aa0,0x86a8c0,0x4a4a54],[0xa04a3e,0xc06450,0x4a4440],[0x7a9a6a,0x9ab886,0x5a4a40],[0x9a7a5a,0xd8a878,0x5a5a64]][k%6],a=k%6;
  const g=weHaus(scene,x,z,r,{w:7,d:5.2,h:4,wand:C[0],front:C[1],dach:C[2],rand:a%2?WEF.creme:0xe8d0a0,form:['stufe','bogen','gerade','giebel'][k%4],kopfH:1.9,veranda:2,fenster:2,tuer:[0x3f6a5a,0x8a3a2a,0x3a5a8a][k%3],vorhang:[0xf4d890,0xd8e8e0][k%2],zeichen:q0=>{const q=grp(0,0,0,q0);box(2.6,1.5,.12,WEF.holzD,0,0,0,q);box(2.3,1.2,.16,[0xf4ead2,0x8a3a2a,0x2f5a5a][k%3],0,0,.02,q);const D=[0x7a5230,0xf2e2c0,0xf2c860][k%3];
    if(a===0){sph(.7,D,0,-.2,.12,q,1,.14,.3);sph(.36,D,0,.1,.12,q,1,1,.4)}else if(a===1){const b=new THREE.Mesh(bwGeo('weBrezel',()=>new THREE.TorusGeometry(.2,.08,5,10)),mat(0xc87a30));b.position.set(-.18,.12,.14);q.add(b);const c=b.clone();c.position.x=.18;q.add(c);const d=b.clone();d.position.set(0,-.14,.14);d.scale.set(1.5,1.1,1);q.add(d)}else if(a===2){cyl(.24,.5,0xc0392b,-.3,0,.12,q);[-.28,.28].forEach(y=>cyl(.32,.08,WEF.holz,-.3,y,.12,q));box(.05,.9,.06,0xd8d8dc,.4,0,.14,q).rotation.z=-.4}else if(a===3){box(.3,.6,.1,D,-.14,.1,.12,q);box(.75,.24,.1,D,.08,-.28,.12,q);box(.2,.14,.1,0x2a1a10,-.2,-.44,.12,q)}else if(a===4){[-1,1].forEach(s=>{box(.07,.8,.06,0xd8d8dc,s*.12,.14,.12,q).rotation.z=-s*.35;const t=new THREE.Mesh(bwGeo('weBrillG',()=>new THREE.TorusGeometry(.14,.045,5,10)),mat(0xc0392b));t.position.set(s*.22,-.36,.12);q.add(t)})}else{const u=cyl(.5,.1,WEF.messing,0,0,.1,q);u.rotation.x=Math.PI/2;const v=cyl(.42,.12,0xfdf8ea,0,0,.1,q);v.rotation.x=Math.PI/2;box(.05,.34,.05,0x2a2a2e,0,.13,.17,q);box(.24,.05,.05,0x2a2a2e,.1,0,.17,q)}}});
  sperrKasten(x,z,7.3,5.4,r);const c=Math.cos(r),s=Math.sin(r),P=(p,q)=>[x+p*c+q*s,z-p*s+q*c];[-3.4,3.4].forEach(q=>{const p=P(q,4.4);kreis(p[0],p[1],.2)});
  weFass(g,-2.6,3.4,.8);weKiste(g,-1.6,.15,3.2,.8,.2);{const p=P(-2.2,3.4);kreis(p[0],p[1],.8)}if(k%2)weSchaukel(g,2.2,3.5,0,k+4).position.y=.15;else{weBank(g,2,3.2,0,2);weMensch(2.2,3.2,0,k+6,{sitzt:1,y:.8,kind:k%4===0},g)}{const p=P(2.1,3.4);kreis(p[0],p[1],1)}
  const p=wePferd(g,{k:k%6,sattel:1});p.position.set(4.6,0,3.2);p.rotation.y=-1.4;p.userData.fernTier=1;leben(p);{const q=P(4.6,3);kreis(q[0],q[1],1.2)}for(let i=0;i<8;i++){const h=cyl(.18,1.5,[0x9a6a3e,0xb0804e][i%2],-4.3,.2+Math.floor(i/4)*.35,-1.6+(i%4)*.42,g);h.rotation.z=Math.PI/2}}
/* kleines Wohnhaus zwischen den Orten der Stadt (Welt): Holzhaus mit Giebel, Veranda, Garten */
function weWohnhaus(x,z,r,k,nr){const g=grp(x,0,z);g.rotation.y=r;const C=[[0x8fb0c0,0x6a4a3a],[0xe8d8a8,0x7a3a2e],[0xb0c49a,0x5a4a44],[0xd89a7a,0x4a4a50]][k%4],W=WEF.creme;box(5.4,.4,4.4,0x8a7e70,0,.2,0,g);box(5.2,3.2,4.2,C[0],0,2,0,g,true);for(let i=1;i<5;i++)[1,-1].forEach(s=>{box(5.24,.05,.05,dk(C[0],.85),0,.4+i*.62,s*2.11,g);const q=box(.05,.05,4.2,dk(C[0],.85),s*2.62,.4+i*.62,0,g)});deDach(g,0,3.6,0,5.6,4.9,1.9,C[1],C[0]);weTuer(g,-.9,.4,2.14,[0x3f6a5a,0x8a3a2a,0x3a5a8a][k%3],W);weFenster(g,1.4,2.2,2.12,1.1,1.3,W,0xf4ead2);[-1,1].forEach(s=>{const q=grp(s*2.6,0,0,g);q.rotation.y=s*1.571;weFenster(q,0,2.2,.02,1.1,1.3,W,0xf4ead2)});{const q=deHinten(g,0,-2.1);weFenster(q,-1,2.2,.02,1,1.2,W);weFenster(q,1.2,2.2,.02,1,1.2,W)}box(.8,2,.8,0x9a5a44,1.6,5.1,-.6,g,true);box(1,.2,1,0x7a4434,1.6,6.1,-.6,g);rauch(g,1.6,6.5,-.6);
  box(5.4,.3,1.7,0x8a6844,0,.15,3,g);const vd=box(5.8,.14,2,C[1],0,3.3,3,g,true);vd.rotation.x=.16;[-2.5,0.3,2.5].forEach(q=>box(.16,3,.16,W,q,1.7,3.7,g));sperrKasten(x,z,5.5,4.5,r);const c=Math.cos(r),s=Math.sin(r),P=(a,b)=>[x+a*c+b*s,z-a*s+b*c];[-2.5,.3,2.5].forEach(q=>{const p=P(q,3.7);kreis(p[0],p[1],.2)});weSchaukel(g,1.5,2.9,0,k+3,{kind:0}).position.y=.3;for(let i=0;i<5;i++){const p=P(-3.4,-1.6+i*.9);blumeI(p[0],p[1],i)}const f=weFass(g,-3.2,2.3,.8,0x78b0c8);{const p=P(-3.2,2.3);kreis(p[0],p[1],.5)}}
function fuellen(){
  let ns=28182026;const nr=()=>{ns=(ns*16807)%2147483647;return(ns-1)/2147483646};
  const belegt=[],zaehl={},ORTE2=EXTRAZONEN.concat([{x:BHF.x,z:184,r:18},{x:0,z:TORZ,r:12}]);
  const platz=(x,z,r)=>z>TORZ+5+r*.5&&z<GRENZE.z1-8-r*.5&&x>GRENZE.x0+4+r&&x<GRENZE.x1-4-r&&wegAbstand(x,z)>r+.8&&!imSee(x,z,r+1.5)&&glAbst(x,z)>r+3.4&&!ORTE2.some(e=>Math.hypot(e.x-x,e.z-z)<e.r+r*.8)&&!belegt.some(b=>Math.hypot(b[0]-x,b[1]-z)<b[2]+r*.9)&&
    !BACHS.some(s=>s.some(q=>Math.hypot(q[0]-x,q[1]-z)<r+2.4))&&!colliders.some(c=>Math.hypot(c.x-x,c.z-z)<c.r+r*.75)&&!sperrKaesten.some(k=>Math.hypot(k.x-x,k.z-z)<Math.hypot(k.hb,k.ht)+r*.8)&&!sperrLinien.some(q=>{const vx=q.x2-q.x1,vz=q.z2-q.z1,l=vx*vx+vz*vz||1;let t=((x-q.x1)*vx+(z-q.z1)*vz)/l;t=t<0?0:t>1?1:t;return Math.hypot(x-q.x1-vx*t,z-q.z1-vz*t)<r*.8});
  const streu=(x,z,r,n,fn)=>{for(let i=0;i<n;i++){const a=nr()*6.283,q=Math.sqrt(nr())*r;fn(x+Math.cos(a)*q,z+Math.sin(a)*q,i)}};
  const ring=(x,z,r0,r1,n)=>{for(let i=0;i<n;i++){const a=nr()*6.283,q=r0+nr()*(r1-r0);svGras(x+Math.cos(a)*q,z+Math.sin(a)*q,.9+nr()*.8)}};
  const steh=(fn,x,z,rot,sk,r)=>{const t=fn(scene);t.position.set(x,0,z);t.rotation.y=rot;t.scale.setScalar(sk);t.userData.fernTier=1;lebendig.push({o:t,ph:nr()*6});if(r)kreis(x,z,r);return t};
  const lok=(x,z)=>{const r=zumWeg(x,z),c=Math.cos(r),s=Math.sin(r);return{r,P:(a,b)=>[x+a*c+b*s,z-a*s+b*c]}};
  const ALLE='ASERGVW';
  const T=[
   /* Name, Radius, Mindestabstand gleicher Art, Gebiete (A Ankunft, S Stadt, E Eisenbahn, R Ranch, G Gold, V Völker, W Wildnis), Landschaften, Bauplan */
   ['geschaeft',5,10.5,'S','P',(x,z,k)=>{const L=lok(x,z);weGeschaeft(x,z,L.r,zaehl.geschaeft.length,nr)}],
   ['wohnhaus',5.4,14,'SE','P',(x,z,k)=>{const L=lok(x,z);weWohnhaus(x,z,L.r,k,nr)}],
   ['bisons',8,70,'VWR','PN',(x,z,k)=>{for(let i=0;i<4;i++){const a=i*1.6+nr(),q=i?3.4+nr()*2:0;steh(p=>weBison(p,{kalb:i===3}),x+Math.cos(a)*q,z+Math.sin(a)*q,nr()*6,i===3?.6:1,1.7)}ring(x,z,5,7.6,14)}],
   ['pferde',7.4,74,'ARWVG','PN',(x,z,k)=>{for(let i=0;i<3;i++){const a=i*2.1+nr(),q=i?3.2+nr()*1.6:0;steh(p=>wePferd(p,{k:k+i,fohlen:i===2,schecke:(k+i)%3===1}),x+Math.cos(a)*q,z+Math.sin(a)*q,nr()*6,1,1.4)}ring(x,z,4,7,14)}],
   ['rinder',7.4,64,'RAG','P',(x,z,k)=>{for(let i=0;i<4;i++){const a=i*1.6+nr(),q=i?3.4+nr()*1.6:0;steh(p=>weRind(p,{k:k+i,kalb:i===3}),x+Math.cos(a)*q,z+Math.sin(a)*q,nr()*6,i===3?.62:1,1.4)}ring(x,z,4,7,12)}],
   ['gabelbock',6,66,'VWGR','PN',(x,z,k)=>{for(let i=0;i<4;i++){const a=i*1.6+nr(),q=i?2+nr()*2:0;steh(p=>weGabelbock(p,{}),x+Math.cos(a)*q,z+Math.sin(a)*q,nr()*6,i===3?.7:1,.8)}ring(x,z,3,5.6,12)}],
   ['planwagen',6.2,78,'AEGRV','P',(x,z,k)=>{const L=lok(x,z),g=grp(x,0,z);g.rotation.y=L.r;const w=wePlanwagen(g,{k});w.position.set(0,0,-1.6);sperrKasten(...L.P(0,-1.6),5.8,2.8,L.r);const a=weMensch(-2,2,.3,k+2,{},g),b=weMensch(0.4,2.4,-.4,k+5,{},g),c=weMensch(1.8,1.8,-.9,k+9,{kind:1},g);armSchwung(c,'ar',2.4,.4,3,k);[[-2,2],[.4,2.4],[1.8,1.8]].forEach(p=>{const q=L.P(p[0],p[1]);kreis(q[0],q[1],.5)});weKiste(g,-3.8,0,1.4,.9,.3);weFass(g,-4.4,2.6,.8);{const q=L.P(-4.1,2);kreis(q[0],q[1],1)}ring(x,z,5,6.2,10)}],
   ['felsturm',6.4,60,'WVG','PW',(x,z,k)=>{weTurm(x,z,2.6+nr(),7+nr()*5);weFels(x+4.4,z+1.6,1.1);streu(x,z,6,8,(a,b)=>{if(Math.hypot(a-x,b-z)>3.8)weSalbei(a,b,.6)})}],
   ['goldsucher',4.8,56,'G','P',(x,z,k)=>{const L=lok(x,z),g=grp(x,0,z);g.rotation.y=L.r;{const q=L.P(-1.6,-1.4);zeltK(q[0],q[1],L.r+.4,[0xe8dcc0,0xd8c49a,0xf0e6d0][k%3])}weMensch(1.4,.6,-.5,k+4,{weste:1},g);{const q=L.P(1.4,.6);kreis(q[0],q[1],.5)}weKiste(g,2.8,0,-.6,.9,.4);box(1.3,.12,.5,WEF.holz,2.8,.9,-.6,g);ring(x,z,3.4,4.8,8)}],
   ['garten',4.6,40,'SR','P',(x,z,k)=>{const L=lok(x,z);for(let i=0;i<4;i++)for(let j=0;j<6;j++){const p=L.P(-2.6+i*1.7,-2.6+j*1);if(j===0)inst('box',...(()=>{const q=L.P(-2.6+i*1.7,0);return[q[0],.08,q[1]]})(),.9,.12,6,0x7a5232,L.r);if((i+k)%3===0){inst('con',p[0],1,p[1],.3,2,.3,0x6a9a3a);inst('sph',p[0]+.15,1.2,p[1],.1,.24,.1,0xf2cc40)}else if((i+k)%3===1)kohl(p[0],p[1],.8);else kuerbis(p[0],p[1],.7)}const a=L.P(3.9,-3.6),b=L.P(3.9,3.6),c=L.P(-3.9,3.6),d=L.P(-3.9,-3.6);weZaun([a,d,c],true);weZaun([a,b],true);const m=weMensch(0,0,L.r+2,k+3,{hut:1},scene);const q=L.P(.1,1.2);m.g.position.set(q[0],0,q[1]);weHand(m,'ar',f=>box(.07,1.9,.07,WEF.holz,0,-.2,.1,f),.7);kreis(q[0],q[1],.5)}],
   ['baumgruppe',7.4,25,ALLE,'PN',(x,z)=>{const n=2+Math.floor(nr()*3),g=gebAn(x,z);for(let i=0;i<n;i++){const a=i*2.3+nr(),q=i?4+nr()*2:0;gebBaum(x+Math.cos(a)*q,z+Math.sin(a)*q,g,.8+nr()*.4,nr())}streu(x,z,6.4,11,(a,b)=>{if(nr()<.3)weSalbei(a,b,.7+nr()*.4);else if(nr()<.2)farn(a,b,.8);else svGras(a,b,1+nr()*.7)})}],
   ['kakteen',5.4,15,ALLE,'W',(x,z)=>{weSaguaro(x,z,.9+nr()*.5);weFeige(x+2.6,z+1.2,.9);weAgave(x-2.2,z+1.8,.8);if(nr()<.6)weSaguaro(x-1.4,z-3,.6);weFels(x+2.2,z-2.6,.9);streu(x,z,5,6,(a,b)=>weSalbei(a,b,.55))}],
   ['rotfels',4.4,27,'VWGAE','PW',(x,z)=>{weFels(x,z,1.8+nr()*.7);weFels(x+2.8,z+1.2,.9);streu(x,z,4.2,7,(a,b)=>nr()<.4?weSalbei(a,b,.7):svGras(a,b,1.1))}],
   ['praeriehunde',4.2,48,'AWRVG','PW',(x,z,k)=>{[[0,0],[2.2,1],[-1.8,1.6]].forEach((p,i)=>{inst('sph',x+p[0],.1,z+p[1],1,.35,1,0xc89a62);inst('cyl',x+p[0],.4,z+p[1],.26,.1,.26,0x4a3020);const t=steh(q=>wePraeriehund(q,{wache:i!==1}),x+p[0]+.75,z+p[1]+.3,nr()*6,1.5,0);t.position.y=.14});streu(x,z,4,9,(a,b)=>svGras(a,b,.7))}],
   ['wagenrad',3,40,'AREGS','P',(x,z,k)=>{const g=grp(x,0,z);g.rotation.y=nr()*6;const r=weRad(g,0,.85,0,1.05);r.rotation.x=-.25;weFass(g,1.6,.2,.9);weKiste(g,-1.6,0,.3,1,.4);kreis(x,z,2);streu(x,z,3,8,(a,b)=>svGras(a,b,1.1))}],
   ['heu',3.4,36,'RS','P',(x,z,k)=>{for(let i=0;i<5;i++)ballen(x+(i%3)*1.3-1.3,z+Math.floor(i/3)*1.5,.1);streu(x,z,3.4,6,(a,b)=>svGras(a,b,.9))}],
   ['buschgruppe',3.2,10,ALLE,'PNW',(x,z)=>{const n=weLand(x,z)==='N';if(n)busch(x,z,.9);else weSalbei(x,z,1+nr()*.4);streu(x,z,3,6,(a,b)=>n&&nr()<.4?farn(a,b,.8):svGras(a,b,.9+nr()*.6))}],
   ['grasinsel',3,7,ALLE,'PNW',(x,z)=>{streu(x,z,3.2,11,(a,b)=>svGras(a,b,.9+nr()*.8));if(nr()<.4)streu(x,z,2.6,5,(a,b,i)=>blumeI(a,b,[1,2,0,4][i%4]));if(nr()<.2)inst('kant',x,.25,z,.7,.5,.6,0xb87450,x)}]];
  const HERDE=['bisons','pferde','rinder','gabelbock'];
  const HOCH=['geschaeft','baumgruppe','felsturm','wohnhaus','kakteen'];
  const KURZ={AN:'A',ST:'S',EB:'E',RA:'R',GO:'G',VO:'V',WI:'W'};
  let k=0;
  for(const[name,r,ab,gb,ld,fn] of T){zaehl[name]=[];const off=nr()*5;for(let z=TORZ+6+off;z<GRENZE.z1;z+=5)for(let x=GRENZE.x0+4+off;x<GRENZE.x1;x+=5){const xx=x+(nr()-.5)*3.6,zz=z+(nr()-.5)*3.6;if(gb.indexOf(KURZ[gebAn(xx,zz)])<0||ld.indexOf(weLand(xx,zz))<0||zaehl[name].some(q=>Math.hypot(q[0]-xx,q[1]-zz)<ab)||HERDE.indexOf(name)>=0&&HERDE.some(h=>(zaehl[h]||[]).some(q=>Math.hypot(q[0]-xx,q[1]-zz)<46))||!platz(xx,zz,r)||HOCH.indexOf(name)>=0&&vorOrt(xx,zz,r*.6))continue;fn(xx,zz,k++);belegt.push([xx,zz,r]);zaehl[name].push([xx,zz]);sgMark(xx,zz,r)}}
  window.__fuellen=Object.fromEntries(Object.entries(zaehl).map(e=>[e[0],e[1].length]));
  NETZ.forEach((q,w)=>{for(let i=3;i<q.s.length-3;i+=3){const a=q.s[i-1],b=q.s[i+1],p=q.s[i],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,sd=(i/3+w)%2?1:-1,x=p[0]-(b[1]-a[1])/l*sd*(q.w/2+1),z=p[1]+(b[0]-a[0])/l*sd*(q.w/2+1);
    if(z<TORZ+4||wegAbstand(x,z)<.4||imSee(x,z,1)||glAbst(x,z)<3||ORTE2.some(e=>Math.hypot(e.x-x,e.z-z)<e.r))continue;for(let j=0;j<2;j++)svGras(x+(nr()-.5)*1.3,z+(nr()-.5)*1.3,.7+nr()*.6)}});
}
function etappe4(){
  WEGE.forEach(s=>s.forEach(q=>sgMark(q[0],q[1],4.4)));EXTRAZONEN.forEach(e=>sgMark(e.x,e.z,e.r+3));sgMark(BHF.x,186,18);sgMark(FEST.x,FEST.z,28);for(let z=TORZ-30;z<TORZ+12;z+=2)sgMark(0,z,6);GL.forEach(p=>sgMark(p[0],p[1],5.4));
  WL.forEach((q,k)=>BACHS[k].forEach(p=>sgMark(p[0],p[1],q.w/2+3.2)));for(let x=GRENZE.x0;x<=GRENZE.x1;x+=2)for(let z=GRENZE.z0;z<=GRENZE.z1;z+=2)if(imSee(x,z,5))sgMark(x,z,1);
  /* Boden: Flecken je Landschaft (rot, grün, golden), Staub in der Stadt */
  for(let i=0;i<620;i++){const x=GRENZE.x0+nr()*(GRENZE.x1-GRENZE.x0),z=TORZ-50+nr()*(GRENZE.z1-TORZ+50);if(wegAbstand(x,z)<3||imSee(x,z,2))continue;const r=5+nr()*9,l=weLand(x,z),st=l==='P'&&gebAn(x,z)==='ST';inst('rund',x,.02+(i%5)*.004,z,r,.03,r*(.6+nr()*.5),(l==='W'?[0xd08a58,0xc67c4c,0xd89a68,0xca9060]:l==='N'?[0x9aa458,0x8a9a50,0xa8a860,0x96a052]:st?[0xd2ac78,0xc8a06c,0xdab684,0xc4a474]:[0xc4b062,0xb4ac58,0xd0b468,0xbca65a])[i%4],nr()*6)}
  for(let i=0;i<70;i++){const x=-72+nr()*110,z=36+nr()*108;if(wegAbstand(x,z)>2.5&&!imSee(x,z,2))inst('rund',x,.044+(i%4)*.003,z,6+nr()*5,.02,5+nr()*4,[0xd6b07c,0xcea670,0xdcb884][i%3],nr()*6)}
  for(let x=70;x<420;x+=30)for(let z=-330;z<-110;z+=28)if(x>90||z<-130)inst('rund',x+nr()*10,.006+((x+z)%7+7)%7*.001,z+nr()*10,26,.02,22,[0xcc8c5c,0xc88454,0xd29464][(x+z)%3<0?0:(x+z)%3],nr()*6);
  /* Ufer: Schilf und Steine; Fische und Enten */
  BACHS.forEach((s,k)=>{const w=WL[k].w;s.forEach((q,i)=>{if(i%2||i<2||Math.abs(q[0])>214)return;const a=s[Math.max(0,i-1)],c=s[Math.min(s.length-1,i+1)],tx=c[0]-a[0],tz=c[1]-a[1],l=Math.hypot(tx,tz)||1,nx=-tz/l,nz=tx/l;[-1,1].forEach(sg=>{const x=q[0]+nx*sg*(w/2+1.1),z=q[1]+nz*sg*(w/2+1.1);if(imSee(x,z,.5)||wegAbstand(x,z)<1.5||glAbst(x,z)<3||EXTRAZONEN.some(e=>Math.hypot(x-e.x,z-e.z)<e.r+1))return;if(nr()<.5)inst('kant',x,.18,z,.4+nr()*.4,.3,.4,[0xb0886a,0x9a8878][i%4?1:0],i);if(nr()<.5){const h=1.5+nr();inst('con',x,h/2,z,.08,h,.08,0x7a9a4a);inst('cyl',x+.2,h*.8,z,.07,.4,.07,0x6a4426)}if(nr()<.2)svGras(q[0]+nx*sg*(w/2+2.4),q[1]+nz*sg*(w/2+2.4),1.4)})});
    const fs=s.filter(q=>Math.abs(q[0])<205);if(fs.length>6){const B=pendel(fs,1.8);for(let i=0;i<6;i++){const f=fischK(scene,[0x8a9a8a,0xc87a6a,0xa89a70][i%3]);f.scale.setScalar(.5);fahren(f,B,.8+i*.1,i*B.L/6)}}});
  SEEN.forEach(E=>{for(let i=0;i<70;i++){const a=nr()*6.283,x=E.x+Math.cos(a)*(E.rx+2.6),z=E.z+Math.sin(a)*(E.rz+2.6);if(wegAbstand(x,z)<1.5||EXTRAZONEN.some(e=>Math.hypot(x-e.x,z-e.z)<e.r))continue;if(i%3)inst('kant',x,.2,z,.5+nr()*.4,.35,.45,[0x9a9088,0x8a8078,0xa89c90][i%3],i);else{const h=1.6+nr();inst('con',x,h/2,z,.08,h,.08,0x7a9a4a);inst('cyl',x+.2,h*.8,z,.07,.4,.07,0x6a4426)}}
    for(let i=0;i<5;i++)streif(ente,bahn(Array.from({length:30},(_,j)=>{const a=-j/30*6.283;return[E.x+Math.cos(a)*E.rx*.62,E.z+Math.sin(a)*E.rz*.6]})),.5,i*4,1.2);for(let i=0;i<9;i++){const a=i*.7;seerose(E.x+Math.cos(a)*E.rx*.8,E.z+Math.sin(a)*E.rz*.8,1,i%2)}});
  /* Kleinteile an den Wegen: Bank, Laterne, Fässer, Rad, Salbei */
  (function(){const nahe=(x,z)=>EXTRAZONEN.some(e=>Math.hypot(x-e.x,z-e.z)<e.r+2)||Math.hypot(x-BHF.x,z-184)<20;let n=0;
    NETZ.slice(0,1+RINGE.length).forEach((q,w)=>{for(let i=8;i<q.s.length-8;i+=(w?15:8)){const a=q.s[i-2],b=q.s[i+2],p=q.s[i],tx=b[0]-a[0],tz=b[1]-a[1],l=Math.hypot(tx,tz)||1,sd=n%2?1:-1,x=p[0]-tz/l*sd*(q.w/2+1.7),z=p[1]+tx/l*sd*(q.w/2+1.7);n++;
      if(z<TORZ+5||nahe(x,z)||wegAbstand(x,z)<1||imSee(x,z,2)||glAbst(x,z)<5||colliders.some(c=>Math.hypot(c.x-x,c.z-z)<c.r+1))continue;const rot=Math.atan2(-tz,tx),f=n%6,st=gebAn(x,z)==='ST';
      if(st&&f%2===0||f===1)weLaterne(x,z);else if(f===0){const r=rot+(sd>0?Math.PI:0);weBank(scene,x,z,r);sperrKasten(x,z,2.9,.9,r)}else if(f===2){weFass(scene,x,z,.9);weKiste(scene,x+1.1,0,z+.2,.8,.4);kreis(x+.5,z,1.1)}else if(f===3){const g=grp(x,0,z);g.rotation.y=rot;weRad(g,0,.8,0,.95).rotation.x=-.2;kreis(x,z,.8)}else if(weLand(x,z)==='W')weFeige(x,z,.8);else{weSalbei(x,z,.8);svGras(x+.9,z+.4,1.1)}}})})();
  fuellen();
  let n=0,t=0;while(n<300&&t++<20000){const x=GRENZE.x0+8+nr()*(GRENZE.x1-GRENZE.x0-16),z=TORZ+6+nr()*(GRENZE.z1-TORZ-16);if(!sgFrei(x,z)||wegAbstand(x,z)<3.5||imSee(x,z,4)||!thFrei(x,z,8))continue;gebBaum(x,z,gebAn(x,z),.8+nr()*.4);n++}
  /* Außenrand und Hügel dahinter */
  const rand=(x,z,s)=>{const l=weLand(x,z);if(l==='W'){if(nr()<.5)weSaguaro(x,z,s*1.2,false);else weFels(x,z,1.6*s,false)}else if(l==='N'||nr()<.45)weKiefer(x,z,s*1.2,false);else wePappel(x,z,s,false)};
  for(let x=-206;x<=206;x+=6+nr()*4)rand(x,GRENZE.z0+3+nr()*5,1.1+nr()*.3);
  for(let z=-300;z<=194;z+=5+nr()*4)[-1,1].forEach(s=>{const x=s*(208-nr()*5);if(imSee(x,z,3)||!sgFrei2(x,z)||wegAbstand(x,z)<=3)return;rand(x,z,1+nr()*.4)});
  for(let x=-206;x<=206;x+=6+nr()*4){if(Math.abs(x-BHF.x)<46||wegAbstand(x,197)<4)continue;rand(x,196+nr()*3,1+nr()*.3)}
  const heb=(y,vor)=>{for(const k in IR){const a=IR[k];for(let i=vor[k]||0;i<a.length;i++)a[i][1]+=y}},stand=()=>{const r={};for(const k in IR)r[k]=IR[k].length;return r};
  const huegelS=h=>{inst('sphT',h[0],-2,h[1],h[2]*.6,h[3],h[4]*.6,weLand(h[0],h[1])==='W'?0xc07c50:[0xb8aa58,0xaaa452,0xc0ae60][Math.abs(Math.round(h[0]))%3]);for(let i=0;i<14;i++){const a=nr()*6.283,q=Math.sqrt(nr())*.8,x=h[0]+Math.cos(a)*q*h[2]*.55,z=h[1]+Math.sin(a)*q*h[4]*.55,y=h[3]*Math.sqrt(Math.max(0,1-q*q))-3,v=stand();rand(x,z,1.1+nr()*.4);heb(y,v)}};
  [[-262,168,62,13,52],[-266,104,52,15,46],[-266,52,46,11,36],[-268,-34,56,15,50],[-262,-104,50,14,44],[-266,-172,58,17,50],[-262,-240,50,15,44],[262,170,60,13,52],[266,104,50,15,46],[264,14,46,12,40],[268,-50,56,14,50],[262,-242,50,11,44],[-60,250,66,12,36],[20,256,70,13,38],[96,250,62,12,36],[-134,252,64,13,38],[166,252,64,13,38]].forEach(huegelS);
  /* Tafelberge rund um die Welt, am höchsten im Nordosten */
  [[306,-150,34,44,0],[300,-240,26,52,1],[250,-330,40,48,2],[160,-356,24,56,0],[90,-372,34,40,1],[10,-400,44,44,2],[-80,-380,30,34,0],[-170,-380,40,38,1],[-310,-130,30,34,2],[-320,-20,38,28,0],[-316,96,32,32,1],[318,40,34,32,2],[312,130,26,38,0],[-210,310,40,30,1],[190,320,44,32,2],[-60,330,34,26,0],[70,334,30,30,1]].forEach(m=>weMesa(...m));
  t=0;n=0;while(n<80&&t++<6000){const x=-190+nr()*380,z=GRENZE.z0+8+nr()*(TORZ-GRENZE.z0-12);if(!sgFrei(x,z)||imSee(x,z,4)||!thFrei(x,z,8)||Math.abs(x)<26&&Math.abs(z-FEST.z)<30)continue;gebBaum(x,z,'VO',.9+nr()*.4);n++}
  const zuf=(fn,anz)=>{let k=0,tt=0;while(k<anz&&tt++<anz*14){const x=GRENZE.x0+6+nr()*(GRENZE.x1-GRENZE.x0-12),z=TORZ+5+nr()*(GRENZE.z1-TORZ-14);if(!sgFrei(x,z)||wegAbstand(x,z)<1.5||imSee(x,z,1.5))continue;fn(x,z,weLand(x,z));k++}};
  zuf((x,z,l)=>l==='W'&&nr()<.5?inst('kant',x,.15,z,.5,.35,.45,0xb86a44,x):svGras(x,z,.8+nr()*.9),1500);{let k=0,tt=0;while(k<26&&tt++<900){const x=150+nr()*54,z=118+nr()*76;if(!sgFrei(x,z)||wegAbstand(x,z)<2.5||glAbst(x,z)<5||imSee(x,z,2)||colliders.some(c=>Math.hypot(c.x-x,c.z-z)<c.r+2))continue;if(k%3===0)weFels(x,z,.8+nr());else if(k%3===1)weSalbei(x,z,1+nr()*.5);else weFeige(x,z,.8);k++}}zuf((x,z)=>blumeI(x,z,[0,1,2,4][Math.floor(nr()*4)]),420);zuf((x,z)=>weSalbei(x,z,.6+nr()*.4),190);zuf((x,z)=>{inst('kant',x,.2,z,.6+nr()*.5,.45,.5,[0xb87450,0xa89a88][Math.floor(nr()*2)],x)},110)}
/* ==================== Etappe 5: Bewegung, Menschen, Tiere, Finale ==================== */
function wandelt(B,v,ph,i,o){const w=grp(0,0,0);const m=weMensch(0,0,Math.PI/2,i,Object.assign({},o),w);
  vmVerschm(m.bl);m.bl.userData.frei=1;vmVerschm(m.br);m.br.userData.frei=1;vmVerschm(m.g);
  w.userData.anim=t=>{const q=Math.sin(t*6+ph)*.7;m.bl.rotation.x=q;m.br.rotation.x=-q};fahren(w,B,v,ph*B.L/6.3,{h:.5,v0:.5});return w}
function zieht(fn,B,v,ph,sk){return streif(fn,B,v,ph,sk)}
/* nächste freie Stelle ohne Haus im Umkreis r (für Falter und Bienen) */
function weOffen(x,z,r){for(let k=0;k<160;k++){const a=k*2.4,q=k*.22,X=x+Math.cos(a)*q,Z=z+Math.sin(a)*q;if(!sperrKaesten.some(b=>Math.hypot(b.x-X,b.z-Z)<r+Math.max(b.hb,b.ht))&&!sperrLinien.some(b=>Math.hypot((b.x1+b.x2)/2-X,(b.z1+b.z2)/2-Z)<r))return[X,Z]}return[x,z]}
function etappe5(){
  for(let i=0;i<10;i++){const g=grp(0,54+nr()*12,0);for(let k=0;k<2;k++)sph(1,0xffffff,(k-.5)*4+nr()*2,nr()*1.5,(nr()-.5)*4,g,5+nr()*2,2+nr(),3+nr()*2);const x0=nr()*640,z=-260+nr()*440,v=1.2+nr()*1.4;bewegt(g,t=>{g.position.x=((x0+t*v)%640+640)%640-320;g.position.z=z})}
  [[-100,80,30,12,0,.3,0],[90,-60,34,13,2,.28,1],[-60,-120,28,11,4,.33,2],[110,60,26,14,1,.35,3],[0,0,40,15,3,.25,4],[150,-120,30,16,2,.3,2]].forEach(f=>flieger(f[0],f[1],f[2],f[3],f[4],f[5],SV[f[6]][0],SV[f[6]][1]));
  [[150,-160,20,26,0,.12],[176,-200,16,22,2,-.1],[40,-40,24,30,1,.09],[-120,-60,22,27,3,-.11],[20,150,26,30,0,.08]].forEach(f=>weAdlerFlug(...f));
  const NS=NETZ.slice(0,1+RINGE.length).map(q=>q.s.filter(p=>p[1]>TORZ+4&&p[1]<GRENZE.z1-8));const hw=z0=>NS[0].filter(q=>q[1]<=z0[0]&&q[1]>=z0[1]);
  let k=0;NS.forEach((r,i)=>{if(r.length<8)return;const B=pendel(r,i?1.1:1.3);const anz=i===0?10:(r.length>70?3:2);for(let j=0;j<anz;j++){wandelt(B,1.5+((k+j)%3)*.35,j*6.283/anz+i*.7,k*3+j,{kind:(k+j)%3===0});k++}});
  /* Molly trabt auf dem Hauptweg nahe dem Eingang */
  (function(){const E=pendel(hw([160,104]),2.2),w=grp(0,0,0),q=mollyM(w,{lauf:1});q.scale.setScalar(.85);w.userData.anim=t=>{if(q.userData.anim)q.userData.anim(t)};fahren(w,E,1.5,E.L*.35,{h:1.6,v0:1.6,wagen:1})})();
  /* Postkutsche auf dem Hauptweg, Planwagen und Reiterinnen und Reiter auf den Rundwegen */
  {const r=NS[0],B=pendel(r,.4),g=weKutsche(scene,{faehrt:1,i:9});g.scale.setScalar(.66);g.userData.faehrt=1;fahren(g,B,2.8,B.L*.06,{h:1.8,v0:4.6,wagen:1});const N=NS.slice(1).filter((q,i)=>q.length>=46&&i%2),B2=pendel(N[0]||r,.4);const p=wePlanwagen(scene,{faehrt:1,k:1});const a=wePferd(p,{k:1,halfter:1,lauf:1,vier:{grasen:0}});a.position.set(5.2,0,0);leben(a);const m=weMensch(2.7,0,Math.PI/2,6,{sitzt:1,y:2.2},p);m.al.rotation.x=m.ar.rotation.x=-1;p.scale.setScalar(.66);p.userData.faehrt=1;fahren(p,B2,2.4,B2.L*.56,{h:2.2,v0:4.6,wagen:1})}
  let rk=0;NS.slice(1).forEach((r,i)=>{if(r.length<46||i%2)return;const B=pendel(r,.3),g=weReiter(scene,rk*3+1,{lauf:1,winkt:rk%3===0,mensch:{frau:rk%2===1}});g.scale.setScalar(.86);g.userData.faehrt=1;fahren(g,B,3,B.L*.3,{h:1.5,v0:1.9,wagen:1});rk++});
  /* Herden ziehen über offenes Land */
  const fest=[];const runde=(cx,cz,rx,rz)=>{if(fest.some(f=>Math.hypot(f[0]-cx,f[1]-cz)<f[2]+rx))return null;const P=Array.from({length:28},(_,j)=>{const a=j/28*6.283;return[cx+Math.cos(a)*rx,cz+Math.sin(a)*rz]});return P.every(p=>wegAbstand(p[0],p[1])>2.5&&glAbst(p[0],p[1])>5&&!imSee(p[0],p[1],3)&&p[1]>TORZ+8&&EXTRAZONEN.every(e=>Math.hypot(p[0]-e.x,p[1]-e.z)>e.r+3)&&!colliders.some(c=>Math.hypot(c.x-p[0],c.z-p[1])<c.r+.9)&&!sperrKaesten.some(k=>Math.hypot(k.x-p[0],k.z-p[1])<Math.hypot(k.hb,k.ht)+1)&&!sperrLinien.some(q=>{const vx=q.x2-q.x1,vz=q.z2-q.z1,l=vx*vx+vz*vz||1,t=Math.max(0,Math.min(1,((p[0]-q.x1)*vx+(p[1]-q.z1)*vz)/l));return Math.hypot(p[0]-q.x1-vx*t,p[1]-q.z1-vz*t)<1.9}))?bahn(P):null};
  const ARTEN=[[p=>wePferd(p,{lauf:1,k:rk++}),3,1,2.6],[p=>weBison(p,{lauf:1}),3,1,1.1],[p=>weGabelbock(p,{lauf:1}),4,1,2.4],[p=>weRind(p,{lauf:1,k:rk++}),3,1,1.1]];
  let h=0,tt=0;while(h<20&&tt++<9000){const cx=GRENZE.x0+20+nr()*(GRENZE.x1-GRENZE.x0-40),cz=TORZ+20+nr()*(GRENZE.z1-TORZ-50),rx=3.4+nr()*4.4,rz=3+nr()*3.2,B=runde(cx,cz,rx,rz);if(!B)continue;fest.push([cx,cz,rx+3]);const A=ARTEN[h%4];for(let j=0;j<A[1];j++)zieht(A[0],B,A[3],j*B.L/A[1]*.8,j===A[1]-1?.7:1);h++}window.__herden=h+' '+tt;
  let st=0;tt=0;while(st<16&&tt++<3000){const cx=GRENZE.x0+20+nr()*(GRENZE.x1-GRENZE.x0-40),cz=TORZ+20+nr()*(GRENZE.z1-TORZ-50),B=runde(cx,cz,3+nr()*3,2.5+nr()*3);if(!B)continue;fest.push([cx,cz,7]);weSteppe(B,2+nr(),nr()*20,.8+nr()*.4);st++}
  [[-16,126,0xf6d030],[18,128,0xf08a2a],[-120,10,0xffffff],[120,80,0xf6d030],[140,-40,0xf08a2a],[84,-150,0xffffff],[-80,-70,0xf6d030],[-140,-104,0xf08a2a],[-20,-90,0xffffff],[44,8,0xf6d030],[170,140,0xf47ab0],[-156,112,0xffffff]].forEach((f,i)=>falter(...weOffen(f[0],f[1],7),5,1.5+(i%3)*.4,i*1.7,f[2]));
  [[-20,166],[20,132],[-50,-40],[40,-70],[100,40],[-60,-130]].forEach((p,i)=>biene(p[0],p[1],2.5,3.1,i,i%2===1));
  /* ---- Glühwürmchen am Abend (erscheinen beim Finale) ---- */
  (function(){const N=220,pos=new Float32Array(N*3),bas=[];for(let i=0;i<N;i++){const x=(nr()-.5)*120,z=FEST.z-28+nr()*80,y=.6+nr()*6;bas.push([x,y,z,nr()*6,.3+nr()*.5]);pos.set([x,y,z],i*3)}
    const c=document.createElement('canvas');c.width=c.height=32;const cx=c.getContext('2d'),gr=cx.createRadialGradient(16,16,0,16,16,16);gr.addColorStop(0,'rgba(255,255,220,1)');gr.addColorStop(.4,'rgba(255,230,170,.7)');gr.addColorStop(1,'rgba(255,230,170,0)');cx.fillStyle=gr;cx.fillRect(0,0,32,32);
    const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));const pm=new THREE.PointsMaterial({color:0xfff0c0,size:1.6,map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:0}),pt=new THREE.Points(geo,pm);pt.frustumCulled=false;pt.visible=false;scene.add(pt);
    lebendig.push({o:{userData:{anim:t=>{const a=(typeof abend==='number')?abend:0;pt.visible=a>.05;if(!pt.visible)return;pm.opacity=Math.min(1,a)*(.75+Math.sin(t*3)*.25);for(let i=0;i<N;i++){const b=bas[i];pos[i*3]=b[0]+Math.sin(t*b[4]+b[3])*2.5;pos[i*3+1]=b[1]+Math.sin(t*b[4]*1.7+b[3])*.8;pos[i*3+2]=b[2]+Math.cos(t*b[4]+b[3])*2.5}geo.attributes.position.needsUpdate=true}}},ph:0})})();
}
/* Parade beim Finale: Molly, Reiterinnen und Reiter, Postkutsche, Kinder mit Fahnen */
function paradeBauen(){const K=(i,n)=>p=>{const w=grp(0,0,0,p),m=weMensch(0,0,Math.PI/2,i,{kind:i%3===0},w);if(n%2){weGeige(m)}else weHand(m,'ar',f=>{cyl(.04,2.2,0xe8d8b0,0,.9,0,f);box(.04,.7,1,WEB[i%8],0,1.7,.5,f);f.rotation.x=.9},.9);return w},R=i=>p=>weReiter(p,i,{lauf:1,winkt:1,mensch:{frau:i%2===1}});
  const liste=[[p=>mollyM(p,{lauf:1}),1.15],[K(1,0),1],[K(3,0),1],[R(2),.8],[K(2,1),1],[R(5),.8],[K(6,0),1],[p=>weRind(p,{lauf:1,k:1}),.8],[K(4,1),1],[R(7),.8],[K(9,0),1],[p=>weBison(p,{lauf:1}),.7],[K(5,0),1],[p=>wePferd(p,{lauf:1,fohlen:1,k:1}),1],[K(8,1),1]];
  liste.forEach((f,i)=>{const o=f[0](scene);o.position.set(-20-i*4,0,FEST.z+2);o.scale.multiplyScalar(f[1]);parade.push({o,i})})}
function bewegteVerschmelzen(){if(typeof ausgang==='object'&&ausgang.fl)ausgang.fl.forEach(f=>{f.userData.frei=1});const snap=()=>{const M=new Map();scene.traverse(o=>{const m=o.material,e=m&&!Array.isArray(m)?m:null;M.set(o,[o.position.x,o.position.y,o.position.z,o.rotation.x,o.rotation.y,o.rotation.z,o.scale.x,o.scale.y,o.scale.z,o.visible?1:0,e&&e.color?e.color.getHex():0,e?e.opacity:1,e&&e.emissive?e.emissive.getHex():0].join(','))});return M};
  const A=snap();[.31,1.73,3.9,6.27,11.3,17.9].forEach(t=>lebendig.forEach(l=>{try{if(l.o.userData.anim)l.o.userData.anim(t+l.ph)}catch(e){}}));
  const B=snap();let n=0;B.forEach((v,o)=>{if(A.has(o)&&A.get(o)!==v&&!o.userData.keep&&!o.userData.anim){o.userData.frei=1;n++}});
  const L=[];scene.traverse(o=>{if(o!==scene&&!o.isMesh&&o.userData&&(o.userData.keep||o.userData.anim||o.userData.frei)){let d=0;for(let a=o;a;a=a.parent)d++;L.push([d,o])}});
  L.sort((a,b)=>b[0]-a[0]).forEach(q=>vmVerschm(q[1]));
  /* kleine bewegte Teile weit weg von der Spielfigur nicht zeichnen (wie FERNLEBEN der Engine) */
  scene.updateMatrixWorld(true);const schon=new Set();lebendig.forEach(l=>{if(l.o&&l.o.isObject3D)schon.add(l.o)});const R=[],bx=new THREE.Box3(),sp=new THREE.Sphere();
  L.forEach(q=>{const o=q[1];for(let a=o.parent;a&&a!==scene;a=a.parent)if(a.userData&&(a.userData.keep||a.userData.anim||a.userData.frei)||schon.has(a))return;if(schon.has(o))return;bx.setFromObject(o);if(bx.isEmpty())return;bx.getBoundingSphere(sp);if(sp.radius>2.5&&!o.userData.fahrt)return;o.userData.fernR=1;/* je kleiner ein Teil, desto früher aus; Hauptsachen (fahrt) bleiben bis 150 */const f={o,x:sp.center.x,z:sp.center.z,k:o.userData.fahrt?2.4:sp.radius<.35?.62:sp.radius<.8?.78:1,fern:true};let ext=o.visible;Object.defineProperty(o,'visible',{configurable:true,get(){return ext&&f.fern},set(v){ext=v}});R.push(f)});
  let ti=0;lebendig.push({o:{userData:{anim:()=>{if(++ti%6)return;const px=spieler.position.x,pz=spieler.position.z,w=festNah()*(dist>35?52:58);R.forEach(r=>{r.fern=Math.hypot(r.x-px,r.z-pz)<w*r.k})}}},ph:0});return [n,R.length]}
/* Leistung: unbewegte Teile aller Figuren je Zelle zu einem Block verschmelzen; Blöcke weit weg von der Spielfigur nicht zeichnen */
function personenZellen(){scene.updateMatrixWorld(true);const PR=/pruefung/.test(location.search),PS=window.__personenStatisch=[],Z=55,gr={},alt=[],frei=o=>o.userData&&(o.userData.keep||o.userData.anim||o.userData.frei);
  scene.traverse(p=>{if(!p.userData||!p.userData.person)return;for(let a=p;a;a=a.parent)if(frei(a))return;
    p.traverse(m=>{if(!m.isMesh||m.isInstancedMesh||!m.visible)return;for(let a=m;a&&a!==p;a=a.parent)if(frei(a)||!a.visible)return;const mt=m.material;if(Array.isArray(mt)||mt.transparent||mt.map||!mt.color)return;
      const g=m.geometry.clone();g.applyMatrix4(m.matrixWorld);const n=g.attributes.position.count,ca=new Float32Array(n*3);for(let i=0;i<n;i++){ca[i*3]=mt.color.r;ca[i*3+1]=mt.color.g;ca[i*3+2]=mt.color.b}g.setAttribute('color',new THREE.BufferAttribute(ca,3));
      if(PR&&/^(Box|Cylinder)(Buffer)?Geometry$/.test(m.geometry.type)){const gg=m.geometry;gg.computeBoundingBox();const bb=gg.boundingBox,ww=bb.clone().applyMatrix4(m.matrixWorld);if(!(ww.max.y<.23||ww.min.y>1.2))PS.push({w:ww,bb:bb.clone(),inv:new THREE.Matrix4().copy(m.matrixWorld).invert(),farbe:mt.color.getHexString()})}
      const w=new THREE.Vector3();m.getWorldPosition(w);const sc=m.getWorldScale(new THREE.Vector3()),kl=Math.max(sc.x,sc.y,sc.z)<.17,k=Math.floor(w.x/Z)+'|'+Math.floor(w.z/Z)+(kl?'|k':'');(gr[k]=gr[k]||{x:0,z:0,n:0,l:[],kl}).l.push(g);gr[k].x+=w.x;gr[k].z+=w.z;gr[k].n++;alt.push(m)})});
  const mat2=window.__VMAT=window.__VMAT||new THREE.MeshLambertMaterial({vertexColors:true}),B=[];
  for(const k in gr){const q=gr[k];let nv=0,ni=0;q.l.forEach(g=>{nv+=g.attributes.position.count;ni+=g.index?g.index.count:g.attributes.position.count});
    const P=new Float32Array(nv*3),N=new Float32Array(nv*3),C=new Float32Array(nv*3),I=new Uint32Array(ni);let vo=0,io=0;
    q.l.forEach(g=>{const c=g.attributes.position.count;P.set(g.attributes.position.array,vo*3);N.set(g.attributes.normal.array,vo*3);C.set(g.attributes.color.array,vo*3);
      if(g.index){const ix=g.index.array;for(let j=0;j<ix.length;j++)I[io+j]=ix[j]+vo;io+=ix.length}else{for(let j=0;j<c;j++)I[io+j]=vo+j;io+=c}vo+=c;g.dispose()});
    const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(P,3));G.setAttribute('normal',new THREE.BufferAttribute(N,3));G.setAttribute('color',new THREE.BufferAttribute(C,3));G.setIndex(new THREE.BufferAttribute(I,1));G.computeBoundingSphere();
    const mm=new THREE.Mesh(G,mat2);mm.castShadow=!q.kl;mm.userData.keep=1;mm.userData.fernR=1;scene.add(mm);B.push({o:mm,x:q.x/q.n,z:q.z/q.n,kl:q.kl,r:G.boundingSphere.radius})}
  alt.forEach(m=>{if(m.parent)m.parent.remove(m)});
  let ti=0;lebendig.push({o:{userData:{anim:()=>{if(++ti%5)return;const px=spieler.position.x,pz=spieler.position.z,w=festNah()*(dist>35?78:88);B.forEach(r=>{const v=Math.hypot(r.x-px,r.z-pz)<(r.kl?Math.min(w,r.r+22):w);if(r.o.visible!==v)r.o.visible=v})}}},ph:0});
  window.__personenZellen=[B.length,alt.length];
  /* nach dem Aufbau (erstes Bild): weit ausgedehnte flache Teile (Wegstreifen, Ränder) gleicher Farbe zu je einem Teil verschmelzen */
  let fertig=0;lebendig.push({o:{userData:{anim:()=>{if(fertig++!==2)return;breiteZusammen();fernAusblenden();nebelAusblenden();ruhigeGrenze();if(window.__statisch&&window.__personenStatisch)window.__personenStatisch.forEach(q=>window.__statisch.push(q))}}},ph:0})}
function breiteZusammen(){const tr=g=>(g.index?g.index.count:g.attributes.position.count)/3,gr={};
  scene.children.slice().forEach(o=>{if(!o.isMesh||o.isInstancedMesh||!o.visible||o.userData.keep||o.userData.anim||o.userData.frei||o.children.length)return;const g=o.geometry,m=o.material;if(Array.isArray(m)||!g.attributes.normal||g.attributes.color||tr(g)>3000)return;
    if(!g.boundingSphere)g.computeBoundingSphere();if(g.boundingSphere.radius<40)return;const k=m.uuid+'|'+(o.castShadow?1:0)+(o.receiveShadow?1:0)+'|'+(g.attributes.color?1:0)+'|'+(g.attributes.uv?1:0)+'|'+o.renderOrder;(gr[k]=gr[k]||[]).push(o)});
  let n=0;for(const k in gr){const L=gr[k];if(L.length<2)continue;const geos=L.map(o=>{o.updateMatrixWorld(true);const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();g.applyMatrix4(o.matrixWorld);return g});
    const names=['position','normal'].concat(geos[0].attributes.color?['color']:[]).concat(geos[0].attributes.uv?['uv']:[]);if(!geos.every(g=>names.every(a=>g.attributes[a])))continue;
    const G=new THREE.BufferGeometry();names.forEach(a=>{const it=geos[0].attributes[a].itemSize;let len=0;geos.forEach(g=>len+=g.attributes[a].array.length);const A=new Float32Array(len);let off=0;geos.forEach(g=>{A.set(g.attributes[a].array,off);off+=g.attributes[a].array.length});G.setAttribute(a,new THREE.BufferAttribute(A,it))});
    G.computeBoundingSphere();const o0=L[0],mm=new THREE.Mesh(G,o0.material);mm.castShadow=o0.castShadow;mm.receiveShadow=o0.receiveShadow;mm.renderOrder=o0.renderOrder;scene.add(mm);L.forEach(o=>{scene.remove(o);});geos.forEach(g=>g.dispose());n+=L.length-1}
  window.__breit=n}
/* Umherziehende Dinge (Drachen, Falter, Boote) an der Sichtgrenze: erst 5 weiter draußen wieder ausblenden, sonst flackern sie */
function ruhigeGrenze(){const W=new THREE.Vector3(),A=new THREE.Vector3();let n=0;lebendig.forEach(l=>{const g=l.o;if(!g.isObject3D||g.parent!==scene||!g.userData.anim)return;A.copy(g.position);let zieht=false;[3,11,23].forEach(t=>{g.userData.anim(t);if(g.position.distanceTo(A)>.5)zieht=true});if(!zieht)return;n++;
  l.o={userData:{anim:t=>{g.getWorldPosition(W);const v=Math.hypot(W.x-spieler.position.x,W.z-spieler.position.z)<festNah()*(dist>35?60:72)+(g.visible?5:0);if(g.visible!==v)g.visible=v;if(v)g.userData.anim(t)}}}});window.__ruhig=n}
/* Dunst: ab 235 ist alles in Dunstfarbe; feste Blöcke dahinter nicht zeichnen (zusätzlich aus, wie fernAusblenden) */
function nebelAusblenden(){const F=[];scene.children.forEach(o=>{if(!o.isMesh||o.isInstancedMesh||o.userData.keep||o.userData.anim||!o.frustumCulled)return;const g=o.geometry;if(!g.boundingSphere)g.computeBoundingSphere();const c=g.boundingSphere.clone().applyMatrix4(o.matrixWorld);if(c.radius>95)return;const f={x:c.center.x,z:c.center.z,r:c.radius,nah:true};let ext=o.visible;Object.defineProperty(o,'visible',{configurable:true,get(){return ext&&f.nah},set(v){ext=v}});F.push(f)});
  let ti=0;lebendig.push({o:{userData:{anim:()=>{if(++ti%5)return;const px=camera.position.x,pz=camera.position.z;F.forEach(f=>{f.nah=Math.hypot(f.x-px,f.z-pz)-f.r<236})}}},ph:0});window.__nebel=F.length}
/* kleine bewegte Dinge (Karren, Boote, Arme, Werkzeuge) weit weg von der Spielfigur nicht zeichnen; sichtbar nur, wenn auch alle anderen Regeln sichtbar sagen (sonst Flackern auf dem iPad, 06.12.) */
/* Tiere zwischen den Orten (fuellen) weit weg von der Kamera nicht zeichnen; einzige Regel für ihre Sichtbarkeit */
function svTiereFern(){const F=[];scene.children.forEach(o=>{if(!o.userData.fernTier)return;const f={o,nah:true};let ext=o.visible;Object.defineProperty(o,'visible',{configurable:true,get(){return ext&&f.nah},set(v){ext=v}});F.push(f)});
  let ti=0;lebendig.push({o:{userData:{anim:()=>{if(++ti%6)return;const px=camera.position.x,pz=camera.position.z;F.forEach(f=>{f.nah=Math.hypot(f.o.position.x-px,f.o.position.z-pz)<(f.o.scale.x>1.2?90:88)})}}},ph:0});window.__tiereFern=F.length}
function fernAusblenden(){const W=window.__weltTeile||new Set(),leb=new Set(),bx=new THREE.Box3(),sp=new THREE.Sphere(),F=[];lebendig.forEach(l=>{if(l.o&&l.o.isObject3D)leb.add(l.o)});
  scene.updateMatrixWorld(true);scene.children.forEach(o=>{if(!W.has(o)||leb.has(o)||o.isInstancedMesh||o.userData.fernR||(typeof besucher!=='undefined'&&besucher.some(b=>b.g===o))||o.userData.person||(typeof ausgang==='object'&&ausgang.g===o)||!o.visible)return;bx.setFromObject(o);if(bx.isEmpty())return;bx.getBoundingSphere(sp);if(sp.radius>30||sp.center.y>18)return;const f={o,dx:sp.center.x-o.position.x,dz:sp.center.z-o.position.z,r:sp.radius,weit:o.userData.fahrt?2.4:1,fern:true};let ext=o.visible;Object.defineProperty(o,'visible',{configurable:true,get(){return ext&&f.fern},set(v){ext=v}});F.push(f)});
  let ti=0;lebendig.push({o:{userData:{anim:()=>{if(++ti%6)return;const px=spieler.position.x,pz=spieler.position.z,w=festNah()*(dist>35?48:58);F.forEach(f=>{f.fern=Math.hypot(f.o.position.x+f.dx-px,f.o.position.z+f.dz-pz)-f.r<w*f.weit})}}},ph:0});window.__fern=F.length}
/* Leistung: kleine feste Dinge (Geschirr, Knäufe, Blüten, Obst) je Zelle zu einem Block ohne Schatten verschmelzen; nur in der Nähe zeichnen */
/* mittel=1: zweite Stufe für mittelgroße Teile (Fenster, Türen, Balken, Stufen), mit Schatten, bis 115 Abstand zur Kamera */
function kleinZellen(mittel){scene.updateMatrixWorld(true);const Z=mittel?55:45,gr={},alt=[],v=new THREE.Vector3(),sc=new THREE.Vector3(),PS=window.__personenStatisch||[],PR=/pruefung/.test(location.search),frei=o=>o.userData&&(o.userData.keep||o.userData.anim||o.userData.frei||o.userData.person||o.userData.fernR);
  scene.traverse(m=>{if(!m.isMesh||m.isInstancedMesh||m.children.length||!m.visible)return;const mt=m.material;if(Array.isArray(mt)||!mt.isMeshLambertMaterial||mt.transparent||mt.map||mt.vertexColors||!mt.color||(mt.emissive&&mt.emissive.getHex()))return;for(let a=m;a&&a!==scene;a=a.parent)if(frei(a)||!a.visible)return;
    const g0=m.geometry;if(!g0.attributes.normal)return;if(!g0.boundingSphere)g0.computeBoundingSphere();m.getWorldScale(sc);/* Buchstaben, Ziffern und Rechenzeichen: eigener Block je Zelle, der nie nach Entfernung verschwindet (sonst fehlen von weitem einzelne Zeichen und Wörter oder Rechnungen werden falsch) */
    const zei=g0.userData.zeichen||m.userData.zeichen;if(zei&&!mittel)return;if(!zei&&g0.boundingSphere.radius*Math.max(sc.x,sc.y,sc.z)>(mittel?1.7:g0===gBox?.75:.5))return;m.getWorldPosition(v);if(!mittel&&v.y>7||v.z<TORZ)return;
    const g=g0.clone();g.applyMatrix4(m.matrixWorld);if(PR&&/^(Box|Cylinder)(Buffer)?Geometry$/.test(g0.type)){g0.computeBoundingBox();const bb=g0.boundingBox,ww=bb.clone().applyMatrix4(m.matrixWorld);if(!(ww.max.y<.23||ww.min.y>1.2))PS.push({w:ww,bb:bb.clone(),inv:new THREE.Matrix4().copy(m.matrixWorld).invert(),farbe:mt.color.getHexString()})}
    const k=Math.floor(v.x/Z)+'|'+Math.floor(v.z/Z)+(zei?'|t':mittel&&m.castShadow?'|s':'');(gr[k]=gr[k]||[]).push([g,mt.color]);alt.push(m)});
  const B=[];for(const k in gr){const L=gr[k];let nv=0,ni=0;L.forEach(q=>{const c=q[0].attributes.position.count;nv+=c;ni+=q[0].index?q[0].index.count:c});const P=new Float32Array(nv*3),N=new Float32Array(nv*3),C=new Float32Array(nv*3),I=new Uint32Array(ni);let vo=0,io=0;
    L.forEach(q=>{const g=q[0],c=g.attributes.position.count;P.set(g.attributes.position.array,vo*3);N.set(g.attributes.normal.array,vo*3);for(let i=0;i<c;i++){C[(vo+i)*3]=q[1].r;C[(vo+i)*3+1]=q[1].g;C[(vo+i)*3+2]=q[1].b}if(g.index){const ix=g.index.array;for(let j=0;j<ix.length;j++)I[io+j]=ix[j]+vo;io+=ix.length}else{for(let j=0;j<c;j++)I[io+j]=vo+j;io+=c}vo+=c;g.dispose()});
    const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(P,3));G.setAttribute('normal',new THREE.BufferAttribute(N,3));G.setAttribute('color',new THREE.BufferAttribute(C,3));G.setIndex(new THREE.BufferAttribute(I,1));G.computeBoundingSphere();
    const mm=new THREE.Mesh(G,window.__VMAT=window.__VMAT||new THREE.MeshLambertMaterial({vertexColors:true}));if(k.slice(-2)==='|s')mm.castShadow=true;mm.userData.keep=1;scene.add(mm);if(k.slice(-2)==='|t')continue;mm.userData.fernR=1;const b=G.boundingSphere;B.push({o:mm,x:b.center.x,z:b.center.z,r:b.radius})}
  alt.forEach(m=>{if(m.parent)m.parent.remove(m)});
  let ti=0;lebendig.push({o:{userData:{anim:()=>{if(++ti%5)return;const o=mittel?camera:spieler,px=o.position.x,pz=o.position.z;B.forEach(q=>{const n=Math.hypot(q.x-px,q.z-pz)-q.r<(mittel?98:dist>35?30:45);if(q.o.visible!==n)q.o.visible=n})}}},ph:0});window.__kleinZellen=[B.length,alt.length]}
/* Leistung: kleine Kugeln, Zylinder und Kegel (Augen, Hände, Knöpfe, Arme, Beine) bekommen weniger Ecken */
function kleinteileVereinfachen(){scene.updateMatrixWorld(true);const v=new THREE.Vector3(),
  S0=new THREE.SphereGeometry(1,4,3),S1=new THREE.SphereGeometry(1,5,4),S2=new THREE.SphereGeometry(1,7,5),C1=new THREE.CylinderGeometry(1,1,1,5),K1=new THREE.ConeGeometry(1,1,5);
  scene.traverse(o=>{if(!o.isMesh||o.isInstancedMesh)return;const g=o.geometry;if(g!==gSph&&g!==gCyl&&g!==gCone)return;o.getWorldScale(v);
    if(g===gSph){const m=Math.max(v.x,v.y,v.z);if(m<.09)o.geometry=S0;else if(m<.16)o.geometry=S1;else if(m<.5)o.geometry=S2}
    else{const m=Math.max(v.x,v.z);if(m<.2)o.geometry=g===gCyl?C1:K1}});
  if(location.search.indexOf('pruefung')>=0){const T={},tr=g=>(g.index?g.index.count:g.attributes.position.count)/3;scene.traverse(o=>{if(!o.isMesh||o.isInstancedMesh)return;const g=o.geometry;let k=g===gSph?'sph':g===S0?'sph0':g===S1?'sph1':g===S2?'sph2':g===gCyl?'cyl':g===C1?'cyl1':g===gCone?'cone':g===K1?'cone1':g===gBox?'box':(g.type||'x');T[k]=T[k]||[0,0];T[k][0]++;T[k][1]+=tr(g)});let pn=0,pt=0,PT={};scene.traverse(o=>{if(o.userData&&o.userData.person){pn++;o.traverse(c=>{if(c.isMesh&&!c.isInstancedMesh){const g=c.geometry,k=g===gSph?'sph':g===S0?'sph0':g===S1?'sph1':g===S2?'sph2':g===gCyl?'cyl':g===C1?'cyl1':g===gCone?'cone':g===K1?'cone1':g===gBox?'box':(g.type||'x');PT[k]=PT[k]||[0,0];PT[k][0]++;PT[k][1]+=tr(g);pt+=tr(g)}})}});T.personen=[pn,pt];T.PT=PT;window.__geoStat=T}}
function weltBauen(){
{const H=NETZ[0].s;wegX=z=>{if(z>=H[0][1])return H[0][0];for(let i=1;i<H.length;i++){const a=H[i-1],b=H[i];if(z<=a[1]&&z>=b[1])return a[0]+(b[0]-a[0])*((a[1]-z)/((a[1]-b[1])||1))}return 0}}
/* Leistung: gröbere Grundformen (Kugel 9x6, Zylinder 8, Kegel 7) für alle Teile dieser Welt */
gSph.copy(new THREE.SphereGeometry(1,9,6));svGeosBauen();weGeos();gCyl.copy(new THREE.CylinderGeometry(1,1,1,8));gCone.copy(new THREE.ConeGeometry(1,1,7));
FARBEN={boden:0xc6b264,pfad:0xd8b07c,platz:0xd2ac78,gehege:0xb8a85a};
if(scene.fog){scene.fog.near=70;scene.fog.far=235}
etappe1();
/* Gebiete: ein Fehler in einem Gebiet hält die anderen nicht auf (Meldung in der Konsole) */
['etappeAN','etappeST','etappeEB','etappeRA','etappeGO','etappeVO','etappeWI','etappe4','etappe5'].forEach(n=>{if(typeof window[n]==='function'){try{window[n]()}catch(e){console.error('Fehler in '+n+':',e)}}});
spotWasser();
instFlush();
kleinteileVereinfachen();
bewegteVerschmelzen();
personenZellen();
kleinZellen();
kleinZellen(1);
svTiereFern();
window.__weltTeile=new Set(scene.children);
}

