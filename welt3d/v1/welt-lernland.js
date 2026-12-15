/* Welt: Zahlen- und Buchstabenland (Kennwort lernland). Fest, gehostet. Enthält nur Daten und Bauanleitungen; die Engine (engine.js) ruft weltBauen() auf. */
/* 23. Welt (begonnen 12.12.2026). Orteliste von der Lehrkraft freigegeben; Entwurf entwuerfe/lernland-karte.py, Daten mit entwuerfe/lernland-nach-js.py. Westen Buchstaben und Geschichten, Osten Zahlen, Formen und Messen, dazwischen der Tintenfluss. Sommertag. */
/* Schilder: keine Hinweisschilder. Buchstaben und Ziffern gibt es nur als Figuren, Häuser und Spielsachen, nie als Wegweiser; keine runden orangen Zahlen (so sehen die Rätsel-Schilder aus). */
const SCHILDER=['Ausgang','Geschafft!'];
const WEGMAX=0;
const MASKOTTCHEN='Bücherwurm Bruno';
const WELTORT='im Zahlen- und Buchstabenland';
const START={x:0,z:172};
const VERTEXFARBEN=true,MERGEZELLE=75,FERNBESUCHER=60,FERNLEBEN=62;
const ZOOMMAX=45;
/* Sammelstücke: 25 mögliche Verstecke der 5 Edelsteine (mit werkzeuge/_verstecke.js gesucht und geprüft) */
const SAMMELPOOL=[
  {x:6,z:189,ort:'Tor aus Riesenbüchern'},
  {x:-87,z:-214,ort:'Schreibwerkstatt mit Riesenfeder'},
  {x:192,z:-65,ort:'Weitsprung-Bahn mit Maßband'},
  {x:-190,z:33,ort:'Stempelwerkstatt'},
  {x:161,z:114,ort:'Einmaleins-Blumenfelder'},
  {x:36,z:-11,ort:'Park der Körper'},
  {x:100,z:-197,ort:'Torten-Bäckerei der Brüche'},
  {x:-191,z:-118,ort:'Zeitungsredaktion'},
  {x:-167,z:166,ort:'Silbenbahnhof mit Silbenzug'},
  {x:-82,z:-49,ort:'Artikel-Wiese mit drei Häusern'},
  {x:-58,z:105,ort:'Klassenzimmer im Grünen'},
  {x:91,z:-76,ort:'Kalender-Rad mit zwölf Gärten'},
  {x:25,z:108,ort:'Schulranzen-Kletterhaus'},
  {x:102,z:165,ort:'Stellenwert-Hochhäuser'},
  {x:145,z:-132,ort:'Glücksrad-Platz'},
  {x:101,z:24,ort:'Perlenketten-Brücke'},
  {x:51,z:-136,ort:'Liter-Brunnen'},
  {x:-88,z:-145,ort:'Riesenbuch zum Hineingehen'},
  {x:174,z:47,ort:'Murmelbahn'},
  {x:-148,z:-55,ort:'Wörterbuch-Turm'},
  {x:-86,z:17,ort:'Brunnen der Selbstlaute'},
  {x:85,z:108,ort:'Ziffern-Häuser'},
  {x:29,z:-188,ort:'Geldmarkt mit Riesen-Sparschwein'},
  {x:-63,z:160,ort:'Tafelplatz mit Kreidebildern'},
  {x:36,z:-81,ort:'Uhren-Garten mit Riesenwecker'}
];
const BEREICHE={
  eingang:{name:'Tor aus Riesenbüchern',x:0,z:184,plaetze:[]}
};
/* 46 Orte in 8 Gebieten (t = Seite des Eingangs: S, N, O, W; geb = Gebiet) */
const EXTRAZONEN=[
  {name:'Tafelplatz mit Kreidebildern',x:-54,z:154,r:14,t:'S',geb:'AN'},{name:'Buntstift-Wald',x:58,z:158,r:14,t:'S',geb:'AN'},{name:'Schulranzen-Kletterhaus',x:38,z:108,r:13,t:'S',geb:'AN'},{name:'Klassenzimmer im Grünen',x:-44,z:102,r:13,t:'S',geb:'AN'},
  {name:'ABC-Häuser',x:-124,z:156,r:14,t:'S',geb:'BD'},{name:'Silbenbahnhof mit Silbenzug',x:-179,z:155,r:15,t:'O',geb:'BD'},{name:'Buchstabensuppen-Küche',x:-84,z:106,r:11,t:'S',geb:'BD'},{name:'Brunnen der Selbstlaute',x:-78,z:22,r:12,t:'S',geb:'BD'},{name:'Buchstabenkeks-Bäckerei',x:-138,z:40,r:12,t:'N',geb:'BD'},{name:'Stempelwerkstatt',x:-178,z:42,r:12,t:'N',geb:'BD'},
  {name:'Wörter-Baukran',x:-126,z:-12,r:14,t:'S',geb:'WW'},{name:'Wortfamilien-Bäume',x:-180,z:-12,r:14,t:'O',geb:'WW'},{name:'Reimbrücke',x:-22,z:-62,r:11,t:'O',geb:'WW'},{name:'Artikel-Wiese mit drei Häusern',x:-93,z:-52,r:13,t:'S',geb:'WW'},{name:'Wörterbuch-Turm',x:-142,z:-67,r:12,t:'S',geb:'WW'},{name:'Häuser der Gegensätze',x:-176,z:-66,r:13,t:'S',geb:'WW'},
  {name:'Riesenbuch zum Hineingehen',x:-75,z:-150,r:15,t:'S',geb:'GL'},{name:'Zelt der Geschichtenerzählerin',x:-98,z:-98,r:12,t:'S',geb:'GL'},{name:'Comic-Straße',x:-146,z:-114,r:13,t:'S',geb:'GL'},{name:'Zeitungsredaktion',x:-180,z:-112,r:13,t:'S',geb:'GL'},{name:'Schattentheater',x:-120,z:-158,r:13,t:'O',geb:'GL'},{name:'Gedichte-Garten',x:-172,z:-166,r:15,t:'S',geb:'GL'},{name:'Schreibwerkstatt mit Riesenfeder',x:-74,z:-206,r:13,t:'S',geb:'GL'},
  {name:'Ziffern-Häuser',x:100,z:108,r:14,t:'S',geb:'ZS'},{name:'Stellenwert-Hochhäuser',x:118,z:161,r:14,t:'S',geb:'ZS'},{name:'Würfel- und Dominoplatz',x:176,z:146,r:14,t:'S',geb:'ZS'},{name:'Einmaleins-Blumenfelder',x:168,z:100,r:15,t:'S',geb:'ZS'},{name:'Riesen-Rechenrahmen',x:60,z:56,r:12,t:'S',geb:'ZS'},{name:'Perlenketten-Brücke',x:112,z:27,r:11,t:'S',geb:'ZS'},
  {name:'Park der Körper',x:52,z:-14,r:14,t:'S',geb:'FP'},{name:'Spiegelgarten',x:106,z:-30,r:13,t:'W',geb:'FP'},{name:'Tangram-Platz',x:130,z:-10,r:12,t:'S',geb:'FP'},{name:'Muster- und Parkettwerkstatt',x:182,z:-21,r:13,t:'S',geb:'FP'},{name:'Zirkel-Wiese',x:146,z:62,r:13,t:'S',geb:'FP'},{name:'Murmelbahn',x:188,z:44,r:14,t:'S',geb:'FP'},
  {name:'Uhren-Garten mit Riesenwecker',x:48,z:-76,r:13,t:'S',geb:'MW'},{name:'Kalender-Rad mit zwölf Gärten',x:104,z:-84,r:14,t:'S',geb:'MW'},{name:'Riesenwaage',x:155,z:-70,r:13,t:'W',geb:'MW'},{name:'Weitsprung-Bahn mit Maßband',x:184,z:-66,r:14,t:'S',geb:'MW'},{name:'Liter-Brunnen',x:60,z:-136,r:12,t:'S',geb:'MW'},{name:'Thermometer-Turm',x:122,z:-134,r:11,t:'S',geb:'MW'},
  {name:'Glücksrad-Platz',x:148,z:-130,r:13,t:'O',geb:'RM'},{name:'Diagramm-Garten',x:191,z:-127,r:12,t:'W',geb:'RM'},{name:'Geldmarkt mit Riesen-Sparschwein',x:44,z:-190,r:15,t:'S',geb:'RM'},{name:'Torten-Bäckerei der Brüche',x:108,z:-184,r:14,t:'S',geb:'RM'},{name:'Schachbrett mit großen Figuren',x:172,z:-186,r:16,t:'S',geb:'RM'}
];
/* Wegenetz: Hauptweg, Rundwege, Stichwege zu den Orten */
const HAUPTP=[[0,202],[0,184],[15,162],[4,140],[-12,118],[8,96],[20,74],[3,52],[15,28],[24,4],[12,-18],[28,-40],[16,-64],[-5,-86],[-30,-98],[-54,-116],[-47,-142],[-20,-151],[6,-166],[13,-188],[-6,-208],[5,-228],[0,-244]];
const RINGE=[[[15,162],[32,180],[64,183],[91,168],[82,142],[58,134],[30,137],[4,140]],[[4,140],[-21,152],[-26,174],[-52,183],[-82,178],[-93,152],[-72,131],[-40,126],[-12,118]],[[58,134],[73,112],[60,86],[38,81],[20,74]],[[-82,178],[-106,188],[-136,183],[-155,170],[-150,143],[-132,128],[-108,124],[-93,152]],[[-155,170],[-166,187],[-192,184],[-206,160],[-200,132],[-174,127],[-150,143]],[[-108,124],[-118,106],[-113,88],[-106,72],[-85,50],[-56,48],[-36,34],[-18,42],[3,52]],[[-106,72],[-130,66],[-162,74],[-196,68],[-206,42],[-188,18],[-158,12],[-128,20],[-108,32],[-85,50]],[[-56,48],[-45,20],[-55,-6],[-84,-10],[-106,4],[-108,32]],[[-158,12],[-162,-14],[-148,-38],[-122,-44],[-98,-30],[-84,-10]],[[-188,18],[-206,-6],[-202,-34],[-178,-45],[-148,-38]],[[-55,-6],[-60,-30],[-64,-56],[-88,-74],[-116,-68],[-122,-44]],[[-116,-68],[-126,-90],[-156,-94],[-188,-88],[-204,-64],[-202,-34]],[[-64,-56],[-42,-64],[-22,-62],[-4,-58],[16,-64]],[[-88,-74],[-74,-96],[-54,-116]],[[-126,-90],[-120,-112],[-98,-120],[-74,-122],[-54,-116]],[[-188,-88],[-206,-108],[-198,-134],[-170,-141],[-140,-136],[-120,-112]],[[-98,-120],[-100,-146],[-98,-172],[-74,-181],[-48,-170],[-47,-142]],[[-140,-136],[-146,-164],[-132,-186],[-108,-190],[-98,-172]],[[-198,-134],[-207,-160],[-198,-190],[-168,-196],[-132,-186]],[[-108,-190],[-104,-218],[-76,-230],[-44,-226],[-20,-220],[-6,-208]],[[91,168],[104,187],[136,187],[151,170],[144,145],[122,134],[98,135],[82,142]],[[151,170],[170,180],[194,170],[207,144],[192,120],[168,118],[150,128],[144,145]],[[60,86],[84,78],[112,82],[130,92],[134,114],[122,134]],[[130,92],[148,81],[178,72],[204,80],[208,102],[192,120]],[[112,82],[120,54],[112,27],[106,4]],[[24,4],[50,16],[80,8],[106,4],[134,16],[154,2],[150,-26],[130,-46],[103,-55],[76,-39],[50,-46],[28,-40]],[[80,8],[89,-14],[76,-39]],[[154,2],[176,0],[200,-3],[208,-22],[194,-39],[168,-41],[150,-26]],[[50,-46],[71,-64],[76,-92],[54,-107],[28,-104],[-5,-86]],[[103,-55],[129,-68],[137,-92],[118,-111],[92,-114],[76,-92]],[[194,-39],[208,-62],[200,-88],[174,-101],[152,-104],[137,-92]],[[28,-104],[21,-128],[30,-153],[52,-166],[80,-160],[96,-139],[92,-114]],[[6,-166],[30,-153]],[[174,-101],[167,-126],[176,-150],[146,-160],[116,-156],[96,-139]],[[52,-166],[73,-179],[78,-203],[60,-219],[30,-217],[-6,-208]],[[78,-203],[98,-217],[126,-212],[139,-188],[146,-160]],[[126,-212],[156,-223],[190,-216],[207,-190],[202,-160],[176,-150]]];
const STICH=[[[-54.1,183.1],[-51.3,175.5],[-54,167.9],[-54,160.3]],[[59.6,183.6],[56.7,178.1],[58,171.9],[58,164.3]],[[40,135.5],[41.6,127.9],[38,121],[38,113.8]],[[-42.2,126.4],[-45.1,121.1],[-44,115],[-44,107.8]],[[-128.1,185.4],[-123.2,178.4],[-124,169.9],[-124,162.3]],[[-154.8,156.6],[-159.8,157.5],[-164.2,155],[-172.2,155]],[[-75.9,133.1],[-82.8,126.7],[-84,117.3],[-84,111]],[[-77,48.3],[-75,41.1],[-78,34.2],[-78,27.4]],[[-133.8,17.8],[-134.1,23.5],[-138,27.8],[-138,34.6]],[[-184.3,16.1],[-178.7,21.8],[-178,29.8],[-178,36.6]],[[-131.8,18.5],[-131.9,9.2],[-126,1.9],[-126,-5.7]],[[-162.3,-12.1],[-166.1,-12],[-173.7,-12]],[[-5,-58.4],[-9,-59.4],[-13,-60.4]],[[-99.4,-31.2],[-97.6,-36.2],[-93,-39],[-93,-46.1]],[[-137.6,-42.9],[-137.7,-49.6],[-142,-54.8],[-142,-61.6]],[[-176,-45],[-176,-53],[-176,-60.1]],[[-75.6,-122.1],[-77.7,-128.8],[-75,-135.2],[-75,-143.2]],[[-96.3,-74.6],[-99.2,-79.9],[-98,-85.8],[-98,-92.6]],[[-146.7,-94.1],[-146,-101],[-146,-108.2]],[[-177.7,-91.9],[-180,-99],[-180,-106.2]],[[-100.6,-158],[-107,-158],[-114.2,-158]],[[-172.1,-140.9],[-173.9,-146.1],[-172,-151.2],[-172,-159.2]],[[-74,-181],[-71.8,-187],[-74,-192.9],[-74,-200.2]],[[102.6,134.2],[103.5,127.6],[100,121.9],[100,114.3]],[[117.3,189.2],[115.1,181.9],[118,174.9],[118,167.3]],[[184.2,176.5],[183.1,166.7],[176,159.9],[176,152.3]],[[168,118],[168,114.8],[168,106.8]],[[55.8,83.6],[55.1,75.1],[60,68.2],[60,61.4]],[[117,40],[115,36],[113.5,32]],[[54.1,15.9],[55.9,7.5],[52,-0.1],[52,-7.7]],[[84.3,-25.8],[87.9,-29.5],[93,-30],[100.2,-30]],[[124.5,13],[129.2,8.6],[130,2.2],[130,-4.6]],[[181.3,-0.3],[182,-8],[182,-15.1]],[[148,81],[146,75],[146,67.8]],[[186.4,72.6],[184.5,65],[188,57.9],[188,50.3]],[[56.6,-50.7],[54.5,-58.4],[48,-63],[48,-70.2]],[[109.1,-57.4],[108.8,-64.7],[104,-70.1],[104,-77.7]],[[133.4,-74.2],[138.4,-73.6],[141.9,-70],[149.2,-70]],[[183.3,-41.8],[185.5,-46.8],[184,-52.1],[184,-59.7]],[[55.8,-106.5],[61,-114.4],[60,-123.8],[60,-130.6]],[[116.3,-111.8],[121.1,-116.2],[122,-122.7],[122,-129.1]],[[167.2,-127.8],[161.1,-130],[153.8,-130]],[[168.6,-131.5],[174.5,-131.1],[178.8,-127],[185.6,-127]],[[46.7,-164.7],[43.4,-169.5],[44,-175.2],[44,-183.2]],[[114.2,-155.1],[113.8,-163.7],[108,-170.1],[108,-177.7]],[[165.9,-156],[166.3,-164.3],[172,-170.4],[172,-178.8]]];
/* Wasser: [Breite, Punkte]: 0 Tintenfluss, 1 Zahlenbach */
const BAECHE=[[8,[[-36,-204],[-27,-186],[-38,-170],[-25,-150],[-7,-128],[-13,-104],[-26,-84],[-21,-62],[-24,-42],[-21,-26],[-32,-8],[-20,12],[-18,30],[-32,54],[-60,73],[-88,87],[-118,90],[-148,92],[-172,99],[-186,94],[-212,104],[-270,110],[-330,108]]],[6,[[330,0],[270,8],[212,15],[188,16],[164,30],[138,40],[112,27],[84,36],[56,24],[26,32],[2,24],[-18,28]]]];
const NETZ=[{s:spl(HAUPTP,1.5),w:5}].concat(RINGE.map(r=>({s:spl(r,1.5),w:3.8})),STICH.map(r=>({s:spl(r,1.5),w:3})));
const RASTER=new Map();NETZ.forEach(q=>q.s.forEach(p=>{const k=Math.floor(p[0]/10)+'|'+Math.floor(p[1]/10);if(!RASTER.has(k))RASTER.set(k,[]);RASTER.get(k).push([p[0],p[1],q.w])}));
function wegAbstand(x,z){let m=20;const i=Math.floor(x/10),j=Math.floor(z/10);for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++){const l=RASTER.get((i+a)+'|'+(j+b));if(l)for(const p of l){const d=Math.hypot(p[0]-x,p[1]-z)-p[2]/2;if(d<m)m=d}}return m}
/* Stellen, an denen ein Weg die Linie b kreuzt: [x,z,Wegrichtung x,Wegrichtung z] */
function querungen(b){const r=[];NETZ.forEach(q=>{const tr=[];b.forEach((p,i)=>{let wi=0,bd=2.2;q.s.forEach((w,j)=>{const d=Math.hypot(w[0]-p[0],w[1]-p[1]);if(d<bd){bd=d;wi=j}});if(bd<2.2)tr.push([bd,i,wi])});tr.sort((u,v)=>u[0]-v[0]).forEach(T=>{const bi=T[1],wi=T[2];if(!r.some(o=>Math.hypot(o[0]-b[bi][0],o[1]-b[bi][1])<7)){const a=q.s[Math.max(0,wi-3)],c=q.s[Math.min(q.s.length-1,wi+3)];r.push([b[bi][0],b[bi][1],c[0]-a[0],c[1]-a[1]])}})});return r}
/* Wasser: SEEN = Ellipsen (Tintensee); MEER und LAND gibt es hier nicht */
const SEEN=[{x:-22,z:-26,rx:23,rz:14}],LAND=[];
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
const KARTENFLUSS={pts:spl(BAECHE[0][1],2.4),w:8};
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
function instFlush(){const G={sph:gSphL,sphT:gSphT,blm:gSphXL,con:gConL,cyl:gCylL,box:gBoxI},M=new THREE.Matrix4(),Q=new THREE.Quaternion(),P=new THREE.Vector3(),S=new THREE.Vector3(),E=new THREE.Euler(),C=new THREE.Color(),CH=50,gr={},bl=[];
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
function fahren(g,B,v,ph){g.userData.keep=1;if(!B||!(B.L>1)){g.visible=false;return}lebendig.push({o:{userData:{anim:t=>{const p=B.at(t*v+ph);if(!p||p[0]!==p[0])return;g.position.set(p[0],0,p[1]);g.rotation.y=Math.atan2(-p[3],p[2]);const sicht=Math.hypot(p[0]-spieler.position.x,p[1]-spieler.position.z)<(dist>35?92:100);if(g.visible!==sicht)g.visible=sicht;if(sicht&&g.userData.anim)g.userData.anim(t)}}},ph:0})}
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
  if(KREISE)kreis(x,z,.7*s)}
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
/* ---------- Bücherwurm Bruno (Maskottchen): grüner Wurm, runde Brille, blaue Fliege; schaut nach +x ---------- */
function bruno0(par){const g=grp(0,0,0,par),A=0x6cc04a,B=0x58a83c,C=0xd8f0a8;const R=[];
  [[-2.1,.3,.3],[-1.6,.36,.36],[-1.05,.42,.42],[-.45,.46,.46],[.12,.58,.48],[.46,1.02,.46],[.56,1.52,.43]].forEach((p,i)=>{const s=grp(p[0],p[1],0,g);sph(p[2],i%2?B:A,0,0,0,s,1,1,1).castShadow=true;sph(p[2]*.8,C,i>4?.14:0,i>4?0:-.14,0,s,.95,.9,.75);if(i<5)[-1,1].forEach(q=>sph(.11,0x4a8a30,0,-p[2]*.85,q*.2,s,1.1,.7,1));R.push(s)});
  cone(.12,.34,B,-2.5,.36,0,g).rotation.z=1.4;
  const k=grp(.66,2.12,0,g);sph(.56,A,0,0,0,k,1,.98,1).castShadow=true;sph(.4,C,.26,-.16,0,k,.8,.62,.9);[-1,1].forEach(s=>{sph(.17,0xffffff,.42,.12,s*.22,k,.6,1,1);sph(.085,0x1a1a1a,.53,.12,s*.22,k);const r=new THREE.Mesh(new THREE.TorusGeometry(.21,.035,5,14),mat(0x7a3a1a));r.position.set(.54,.12,s*.23);r.rotation.y=Math.PI/2;k.add(r);box(.5,.04,.04,0x7a3a1a,.3,.14,s*.45,k);sph(.09,0xf08a8a,.46,-.14,s*.34,k,.5,.8,1);cyl(.03,.4,B,-.02,.68,s*.2,k).rotation.x=s*.35;sph(.09,0xf7cc2e,-.02,.9,s*.28,k)});box(.05,.04,.1,0x7a3a1a,.56,.16,0,k);
  for(let i=0;i<5;i++){const a=-.6+i*.3;sph(.032,0x8a2a2a,.6,-.24-Math.cos(a)*.06,Math.sin(a)*.24,k)}
  const f=grp(.96,1.62,0,g);[-1,1].forEach(s=>{cone(.17,.34,0x2a62c8,0,0,s*.17,f).rotation.x=-s*Math.PI/2});sph(.085,0x1a4aa0,.03,0,0,f);
  const W=R.map(r=>r.position.y);g.userData.anim=t=>{for(let i=0;i<5;i++)R[i].position.y=W[i]+Math.max(0,Math.sin(t*4-i*.9))*.16;k.rotation.z=Math.sin(t*1.7)*.07;k.rotation.y=Math.sin(t*.9)*.18};return g}
const brunoM=automerge(bruno0);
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
/* ---------- Eingang (Süden): Tor aus Riesenbüchern und Bauklötzen, Bücherregal-Wand, Bruno auf dem Bücherstapel ---------- */
const BHF={x:0,z:184};
function eingangBauen(){const X=BHF.x,Z=195;scheibe(X,181,13.5,FARBEN.platz,.07);
  /* bunte Pflasterringe */
  for(let i=0;i<46;i++){const a=i/46*6.283,x=X+Math.cos(a)*12.4,z=181+Math.sin(a)*12.4;inst('box',x,.1,z,1.2,.06,.7,LLF[i%8],-a+Math.PI/2)}
  for(let i=0;i<26;i++){const a=i/26*6.283;inst('box',X+Math.cos(a)*6.4,.1,181+Math.sin(a)*6.4,1,.05,.5,0xf6ecd2,-a+Math.PI/2)}
  /* Torpfeiler: zwei Stapel aus Riesenbüchern, darüber ein Riesenlineal mit dem Spielnamen */
  [-1,1].forEach(s=>{let y=0;for(let i=0;i<7;i++){const h=1.02+(i%3)*.16;llBuch(scene,X+s*6.1+((i*5)%3-1)*.14,y,Z-1,4.2-(i%2)*.3,3.2,h,LLF[(i*3+(s>0?1:4))%8],Math.PI+((i*7)%5-2)*.05);y+=h}
    llKlotz(scene,X+s*6.1,y,Z-1,1.9,s>0?'A':'1',s>0?0xe0453a:0x2f8fd8,Math.PI+s*.2);sperrKasten(X+s*6.1,Z-1,4.4,3.4,0)});
  box(15.4,2.1,.6,0xf7cc2e,X,6.5,Z-2.9,scene,true);for(let i=0;i<=50;i++)box(.05,i%5?.28:.5,.04,0x3a3a40,X-7.5+i*.3,7.55-(i%5?.14:.25),Z-3.22,scene);
  const s=schildText(CONFIG.spielname,'#fdf6dc',11.6,1.4,CONFIG.spielname.length>14?44:56);s.position.set(X,6.25,Z-3.24);s.rotation.y=Math.PI;scene.add(s);
  /* Torflügel aus Buntstiften zwischen den Pfeilern (geschlossen) */
  for(let i=0;i<13;i++)llStift(scene,X-3.9+i*.65,Z-.6,4.4+Math.sin(i/12*Math.PI)*1,.31,LLF[(i*3)%8]);sperrKasten(X,Z-.6,9,1.2,0);
  /* Bücherregal-Wand: Buchrücken in vielen Größen, dazwischen Klötze */
  [-1,1].forEach(sd=>{let x=8.9;for(let i=0;x<27;i++){const w=.8+((i*7)%4)*.22,h=3.4+((i*5)%6)*.55-(x>21?.9:0);x+=w/2;const b=llRuecken(scene,X+sd*x,Z-.2+x*x*.004,w,h,2.2,LLF[(i*5+(sd>0?2:0))%8],i);b.rotation.y=Math.PI;if(i%6===3)b.rotation.z=sd*.1;x+=w/2+.04}sperrKasten(X+sd*18,Z+.4,18.4,2.8,0)});
  /* große Klötze mit Buchstaben (links) und Ziffern (rechts) vor der Wand (von innen gelesen: links 123, rechts ABC) */
  [[13.6,189.6,1.8,'B',3,.3],[11.4,190.7,1.8,'C',4,.15],[12.5,190.2,1.6,'A',0,.2,1.8],[-11.3,190.7,1.8,'2',2,-.15],[-13.5,189.6,1.8,'3',5,-.3],[-12.4,190.2,1.6,'1',6,-.2,1.8]].forEach(k=>{llKlotz(scene,X+k[0],k[6]||0,k[1],k[2],k[3],LLF[k[4]],Math.PI+k[5]);if(!k[6])sperrKasten(X+k[0],k[1],k[2],k[2],k[5])});
  /* Bruno auf seinem Bücherstapel, Kinder begrüßen ihn */
  {const x=X-7.4,z=180.4,h=llStapel(scene,x,z,3,1.35,2),b=brunoM(scene);b.position.set(x+.3,h,z);b.rotation.y=-.35;b.scale.setScalar(1.05);leben(b);sperrKasten(x,z,3.8,2.8,0);
    const k=euFig(x+3,z+2.2,-2.2,heuteO(4,{s:1,ruck:0xe0453a}),scene);kreis(x+3,z+2.2,.5);armSchwung(k,'ar',2.5,.4,4,0);const k2=euFig(x+.4,z+3.2,-3.1,heuteO(7,{s:1,ruck:0x2f8fd8}),scene);kreis(x+.4,z+3.2,.5);armSchwung(k2,'al',1.2,.2,2,1)}
  /* Lehrerin mit Klasse, Lineal-Bank, Schulsachen */
  {const m=euFig(X+6.2,178.6,-2.1,heuteO(1,{j:0x3a8a6a}),scene);kreis(X+6.2,178.6,.6);bewegt(m.ar,t=>{m.ar.rotation.x=-2.3-Math.sin(t*2)*.3});[[8.2,177.4,-1.9,2,1],[9.4,178.9,-1.8,5,3],[8.6,180.6,-2.2,8,5]].forEach(p=>{euFig(X+p[0],p[1],p[2],heuteO(p[3],{s:1,ruck:LLF[p[4]]}),scene);kreis(X+p[0],p[1],.5)})}
  llLinealbank(scene,X+10.6,184.6,-Math.PI/2-.3,4);sperrKasten(X+10.6,184.6,1,4.2,-.3);euFig(X+10.5,184.2,-Math.PI/2-.3,heuteO(10,{sitzt:1,y:.67}),scene);
  llGummi(scene,X-10.4,185.2,1.3,.5);kreis(X-10.4,185.2,1.4);[[-4.6,190.2],[4.6,190.2]].forEach(p=>kuebel(X+p[0],p[1]));
  [[-9.8,173.2,5.6,0],[9.8,173.2,5.6,4],[-12,176.4,4.2,2],[12,176.4,4.2,6],[-13,183,3.4,3],[13.2,186.6,3.4,7]].forEach(p=>llStiftW(X+p[0],p[1],p[2],.42,LLF[p[3]]));
  llWimpel(X-5.4,172.2,LLF[1],4.6);llWimpel(X+5.6,172.4,LLF[5],4.6);llFliegt(X,181,9,6.5,0,.5,1);llFliegt(X+3,178,12,8,2.4,.4,1.2,0xfaf0c0)}
/* ---------- Riesen-Tintenfass: liegt umgekippt am Anfang des Tintenflusses, Tinte läuft heraus ---------- */
function tintenfassBauen(){const g=grp(-36,0,-206);g.rotation.y=-.42;const T=dk(WASSER,.8);mesh(gDisc,WASSER,0,.05,2.4,5.4,.14,5,g);
  const k=grp(0,3.1,-4,g);const r=cyl(3.4,6.4,0x9fc4e6,0,0,0,k,true);r.rotation.x=Math.PI/2;const r1=cyl(3.46,3.2,0xfaf6e8,0,0,-.5,k);r1.rotation.x=Math.PI/2;const r2=cyl(3.5,.4,T,0,0,1.2,k);r2.rotation.x=Math.PI/2;const r3=cyl(3.5,.4,T,0,0,-2.2,k);r3.rotation.x=Math.PI/2;sph(3.36,0x9fc4e6,0,0,3.1,k,1,1,.42);const h=cyl(1.7,1.6,0x9fc4e6,0,0,4.6,k,true);h.rotation.x=Math.PI/2;const h2=cyl(1.95,.5,0x3a3a44,0,0,5.3,k);h2.rotation.x=Math.PI/2;const h3=cyl(1.5,.1,T,0,0,5.6,k);h3.rotation.x=Math.PI/2;
  const w=[];for(let i=0;i<6;i++)w.push(sph(.4,i%2?WASSER:0x7ab0f0,0,0,0,g,1.2,.7,1));bewegt(w[0],t=>{w.forEach((q,i)=>{const f=(t*.5+i/6)%1;q.position.set(Math.sin(i*2.1)*.7,Math.max(.15,2.4-f*f*4),1.9+f*2.6)})});for(let i=1;i<6;i++)w[i].userData.frei=1;
  {const st=grp(0,1.3,2.35,g);st.rotation.x=-.5;cyl(1.1,2.9,WASSER,0,0,0,st);sph(1.12,WASSER,0,1.4,0,st,1,.6,1);sph(1.3,WASSER,0,.12,3.2,g,1.4,.3,1.2)}/* Deckel lehnt daneben */const d=grp(-5,1.5,-1,g);d.rotation.set(0,.6,1.2);cyl(2,.9,0x3a3a44,0,0,0,d,true);cyl(1.6,.12,0x5a5a66,0,.5,0,d);for(let i=0;i<10;i++){const a=i*.628;box(.2,.9,.2,0x5a5a66,Math.cos(a)*2,0,Math.sin(a)*2,d)}
  kreis(-36,-206,3.6);kreis(-34.3,-209.6,4.2);kreis(-31.6,-207.4,1.8);kreis(-36,-203,4);[[-42,-202],[-41,-210],[-29,-203]].forEach((p,i)=>{inst('blm',p[0],.06,p[1],1+i*.3,.06,.8,WASSER);inst('blm',p[0]+1.2,.06,p[1]+.8,.4,.06,.4,WASSER)})}
/* ---------- Ausgang (Norden): Tor aus zwei Riesenstiften mit Regenbogen, Flügel aus Linealen ---------- */
function torBauen(){const g=grp(0,0,TORZ);g.userData.keep=1;[-1,1].forEach(s=>llStift(g,s*5.6,0,9.6,.95,s<0?0xe0453a:0x2f8fd8));
  box(11.6,1.4,.9,0xfaf6e8,0,6.6,0,g,true);[0xe0453a,0xf2902a,0xf7cc2e,0x3fae55,0x2f8fd8].forEach((c,i)=>{const b=new THREE.Mesh(new THREE.TorusGeometry(4.9-i*.36,.19,5,20,Math.PI),mat(c));b.position.set(0,7.3,0);b.scale.y=.6;g.add(b)});
  const sc=schildText('Ausgang','#fdf6dc',5.2,1.1);sc.position.set(0,6.6,.48);g.add(sc);
  const fl=[-1,1].map(s=>{const p=grp(s*4.6,0,0,g);for(let i=0;i<5;i++){const x=s*-(.48+i*.9);box(.8,5,.16,[0xf7cc2e,0xf2dcae][i%2],x,2.75,0,p,true);for(let j=0;j<12;j++)box(j%4?.22:.4,.05,.2,0x3a3a40,x-(s>0?.28:-.28)*(j%4?1:.66),.6+j*.4,0,p)}[.9,4.6].forEach(y=>box(4.5,.22,.24,0x7a5a3a,s*-2.28,y,0,p));return p});
  kreis(-5.6,TORZ,1.1);kreis(5.6,TORZ,1.1);return {g,fl,offen:0}}
/* ---------- Festwiese: ABC- und Einmaleins-Fest mit Bühne (Geschafft!), Bänder-Stift, Tafeln, Musik und Tanz ---------- */
function festplatzBauen(){const z0=FEST.z;scheibe(FEST.x,z0,20,FARBEN.platz,.08);
  const bue=grp(0,0,z0-13);llBuch(bue,0,0,0,16.4,6.4,1,0x7a55c8);[-1,1].forEach(s=>{llStift(bue,s*8,-2.4,8.6,.5,s<0?0xe0453a:0x3fae55);llStift(bue,s*8,2.8,6.6,.4,s<0?0xf7cc2e:0xf2902a)});box(17,.3,.5,0xf7cc2e,0,6.4,-2.4,bue,true);for(let i=0;i<14;i++)llPapier(bue,'fahne',[[[-.5,0,0],[.5,0,0],[0,-1,0]]],LLF[i%8]).position.set(-7.2+i*1.1,6.2,-2);
  box(11.4,4.2,.2,0x2f5a48,0,3.6,-2.55,bue);box(11.8,.2,.3,0xb8824a,0,5.7,-2.5,bue);box(11.8,.2,.3,0xb8824a,0,1.5,-2.5,bue);const gs=schildText('Geschafft!','#fff0b0',9,2);gs.position.set(0,3.6,-2.4);bue.add(gs);sperrKasten(0,z0-13,17,6.8,0);
  /* Boden: Kreis aus Buchstaben und Ziffern, bunte Platten, Konfetti */
  'ABCDEF123456'.split('').forEach((c,i)=>{const a=-Math.PI/2+(i+.5)/12*6.283-Math.PI/2,x=Math.cos(a)*6.1,z=z0-.4+Math.sin(a)*6.1;inst('cyl',x,.1,z,1.35,.05,1.35,LLF[i%8]);inst('cyl',x,.115,z,1.12,.05,1.12,0xfdf8e8);llFlach(scene,c,x,.14,z,1.4,dk(LLF[i%8],.85),0,.1)});
  for(let i=0;i<10;i++){const a=i*.628;inst('cyl',Math.cos(a)*2.5,.1,z0-.4+Math.sin(a)*2.5,.7,.05,.7,LLF[i%8])}inst('cyl',0,.1,z0-.4,1.5,.05,1.5,0xf7cc2e);
  for(let i=0;i<24;i++){const a=i/24*6.283+.13;inst('box',Math.cos(a)*17.6,.1,z0+Math.sin(a)*17.6,1.5,.05,1.5,[0xc4ab7a,0xe8dcb8][i%2],-a)}
  for(let i=0;i<170;i++){const a=i*2.4,q=Math.sqrt(i/170)*17;inst('box',Math.cos(a)*q,.15,z0+Math.sin(a)*q,.26,.03,.14,LLF[i%8],i)}
  [[-5.6,17.4],[5.6,17.4],[-9.8,-8.6],[9.8,-8.6]].forEach(p=>kuebel(p[0],z0+p[1]));
  [[-14.8,.6,1.5],[-14.4,3,1.7],[14.8,.6,-1.5],[14.4,3,-1.7]].forEach((p,i)=>{const m=euFig(p[0],z0+p[1],p[2],heuteO(i*3+8,{s:i%2?1:1.3}),scene);kreis(p[0],z0+p[1],.6);armSchwung(m,'ar',2.4,.4,4.5,i);armSchwung(m,'al',2.4,.4,4.5,i+1.5)});
  [[-16.4,-4.4,'A',0],[-14.6,-7.6,'B',2],[-12.4,-10.5,'C',4],[12.4,-10.5,'1',1],[14.6,-7.6,'2',3],[16.4,-4.4,'3',5]].forEach(p=>{const m=llKarte(scene,p[2],p[0],.1,z0+p[1],3.4,LLF[p[3]],-p[0]*.05);kreis(p[0],z0+p[1],1.3);bewegt(m,t=>{m.position.y=.1+Math.max(0,Math.sin(t*2.4+p[3]))*.35})});
  (function(){const x=3.6,z=z0+10,g=grp(x,0,z);llStift(g,0,0,8,.36,0xec6aa8);const B=[];for(let i=0;i<9;i++){const a=i/9*6.283,b=box(.06,3.4,.2,LLF[i%8],Math.cos(a)*.5,5.1,Math.sin(a)*.5,g);b.rotation.y=-a;B.push(b)}bewegt(g,t=>{B.forEach((b,i)=>{b.rotation.z=Math.sin(t*2+i)*.15})});kreis(x,z,.5);
    const ring=grp(x,0,z);ring.userData.keep=1;for(let i=0;i<6;i++){const a=i/6*6.283,m=euFig(Math.cos(a)*3.2,Math.sin(a)*3.2,-a,heuteO(i+2,{s:1}),ring);m.al.rotation.x=-.4;m.ar.rotation.x=-.4}bewegt(ring,t=>{ring.rotation.y=-t*.35})})();
  let fi=0;for(let i=0;fi<14&&i<30;i++){const a=i/30*6.283+.1;if(Math.sin(a)<-.2||Math.abs(Math.cos(a))<.25&&Math.sin(a)>0||Math.abs(Math.sin(a)-.1)<.12&&Math.cos(a)<0)continue;llWimpel(Math.cos(a)*19.2,z0+Math.sin(a)*19.2,LLF[fi++%8],4.8)}
  /* Tafeln: Torte, Kekse in Buchstabenform, Obst, Saft */
  [[-11,8],[11,8],[-10,14],[10,14]].forEach((p,k)=>{const g=tischL(scene,p[0],z0+p[1],4.4,1.6,0x9a6a3a);[-1.4,0,1.4].forEach((q,j)=>{const a=(k*3+j)%4;if(a===0){cyl(.42,.34,0xf6f0e6,q,1.16,0,g);cyl(.43,.1,0xec6aa8,q,1.12,0,g);for(let i=0;i<6;i++)sph(.06,0xc81a2a,q+Math.cos(i)*.28,1.36,Math.sin(i)*.28,g)}else if(a===1)for(let i=0;i<3;i++)llFlach(g,'ABC'[i],q-.4+i*.42,1.04,0,.5,0xc8843a,0,.1);else if(a===2){cyl(.4,.08,0xfaf8f0,q,1.05,0,g);[0xd8302a,0x8ac030,0xf2902a].forEach((c,i)=>sph(.15,c,q-.18+i*.18,1.18,(i%2)*.14,g))}else for(let i=0;i<3;i++)cyl(.1,.34,[0xf2902a,0xe0453a,0xf7cc2e][i],q-.3+i*.3,1.17,0,g)});sperrKasten(p[0],z0+p[1],4.4,1.6,0)});
  for(let i=0;i<36;i++){const a=i/36*6.283;if(Math.sin(a)>.85||Math.cos(a)<-.8&&Math.sin(a)>-.15&&Math.sin(a)<.35)continue;busch(Math.cos(a)*21.5,z0+Math.sin(a)*21.5,.9,0x3f8a3a)}
  [[-3.2,-7.4,.3,0,{}],[3.2,-7.4,-.3,1,{}],[-5.4,-7,.6,2,{}],[-11,6.4,Math.PI,3,{}],[11,6.4,Math.PI,4,{s:1}],[-10,15.6,0,5,{}],[10,15.6,0,6,{}],[12.8,13.6,-1.6,7,{s:1}]].forEach((p,i)=>{const m=euFig(p[0],z0+p[1],p[2],heuteO(p[3],p[4]),scene);kreis(p[0],z0+p[1],.5);
    if(i===0){const d=grp(0,-.7,.35,m.ar);cyl(.3,.5,0xd8302a,0,0,0,d);m.al.rotation.x=-1.3;armSchwung(m,'ar',1.1,.35,6,0)}else if(i===1){const l=grp(0,-.7,.3,m.al);box(.36,.8,.1,0xc8843a,0,0,0,l);m.al.rotation.x=-1.2;armSchwung(m,'ar',1.1,.2,4,1)}else if(i===2){const h=grp(0,-.7,.35,m.ar);box(.5,.5,.3,0xd8302a,0,0,0,h);m.ar.rotation.x=-1.3;armSchwung(m,'al',1.2,.25,3,2)}else armSchwung(m,'al',.9,.3,1.5,i)})}
function etappe1(){
const boden=new THREE.Mesh(new THREE.PlaneGeometry(1400,1400),mat(FARBEN.boden));boden.rotation.x=-Math.PI/2;boden.receiveShadow=true;scene.add(boden);
WASSER=0x2a66c4;
NETZ.forEach(q=>weg(q.s.filter((p,i)=>i%2===0||i===q.s.length-1),q.w));
weg([[0,TORZ-.5],[0,TORZ-24]],5,FARBEN.platz,.012);
/* ---------- Wasser: Tintensee, Tintenfluss, Zahlenbach (Brücken dort, wo Wege kreuzen) ---------- */
SEEN.forEach(E=>ellWasser(E,0xd8c8a0,[[-21.6,-39.6,4.6],[-25.5,-12.4,4.6]]));
WL.forEach(q=>{const s=q.s.filter(p=>!SEEN.some(E=>imEll(E,p[0],p[1],-1.5))),br=querungen(s).map(c=>{const b=bruecke(c[0],c[1],s,q.w);BRUECKEN.push([b[0],b[1],q.w]);return b});
  const T=[[]];s.forEach((p,i)=>{if(i&&Math.hypot(p[0]-s[i-1][0],p[1]-s[i-1][1])>6)T.push([]);T[T.length-1].push(p)});T.forEach(t=>{bachBauen(t,q.w,br)});BACHS.push(s)});
tintenfassBauen();
ausgang=torBauen();
/* Hecke entlang der Tor-Wand */
[[-7.4,-60],[-60,-112],[-112,-164],[-164,-211],[7.4,58],[58,110],[110,162],[162,211]].forEach(p=>euHecke(p[0],TORZ,p[1],TORZ,1.6));
eingangBauen();
festplatzBauen();
}
/* ---------- Kleine Dinge für die Landschaft (aus der Wikinger-Welt übernommen) ---------- */
/* Ruderboot kieloben an Land, mit Netzbündel und Ruder daneben */
function wkBootLand(x,z,rot,k){const g=grp(x,0,z);g.rotation.y=rot||0;const f=[0x8a5a32,0x7a4a28,0x9a6a3a][k%3];sph(1,f,0,.25,0,g,2.6,.75,.9).castShadow=true;box(5,.14,.14,dk(f,.8),0,.98,0,g);[-1,1].forEach(s=>cone(.14,.6,dk(f,.8),s*2.5,.95,0,g).rotation.z=s*-1.2);
  const r=box(3,.08,.2,0xb8946a,.4,.08,1.5,g);r.rotation.y=.2;sph(.55,0x8a8a6a,-1.6,.3,1.4,g,1,.55,.8);kreis(x,z,1.6);return g}
/* Runenstein: aufgerichteter Stein mit rot und blau bemaltem Schlangenband (keine Schrift) */
function wkRunenstein(x,z,rot,s){s=s||1;const g=grp(x,0,z);g.rotation.y=rot||0;g.scale.setScalar(s);box(1.3,2.3,.45,0x9a9890,0,1.15,0,g,true);sph(.65,0x9a9890,0,2.3,0,g,1,.45,.35);
  [-1,1].forEach(q=>box(.1,1.9,.06,0xc8302a,q*.48,1.15,.24,g));const t=new THREE.Mesh(new THREE.TorusGeometry(.48,.05,4,12,Math.PI),mat(0xc8302a));t.position.set(0,2.1,.24);g.add(t);box(.86,.08,.06,0x3a5a8a,0,1.2,.24,g);box(.08,.8,.06,0x3a5a8a,0,1.6,.24,g);
  inst('blm',x,.05,z,.9*s,.1,.5*s,0x5f9a3a);kreis(x,z,.8*s);return g}
/* Handkarren mit zwei Rädern, Säcken und Korb */
function wkKarren(x,z,rot){const g=grp(x,0,z);g.rotation.y=rot||0;box(2.4,.12,1.3,0x9a6a3a,0,.9,0,g,true);[-1,1].forEach(s=>{box(2.4,.4,.08,0x8a5a32,0,1.15,s*.62,g);const w=cyl(.55,.12,0x6a4220,0,.55,s*.75,g,true);w.rotation.x=Math.PI/2});[-1,1].forEach(s=>box(1.8,.08,.08,0x7a5230,-2,.75,s*.45,g));
  sph(.4,0xd8c090,.5,1.25,0,g,1,.8,1);sph(.36,0xc8b078,-.4,1.2,.2,g,1,.8,1);sperrKasten(x,z,3.6,1.8,rot||0);return g}
/* Heuhaufen */
function wkHeu(x,z,s){s=s||1;inst('sph',x,.9*s,z,1.3*s,1.2*s,1.3*s,0xd8c060);inst('con',x,2.2*s,z,.8*s,1*s,.8*s,0xc8b050);inst('cyl',x,2.6*s,z,.05,1.2*s,.05,0x7a5230);kreis(x,z,1.2*s)}
/* ---------- Schiffe ---------- */
/* Rumpf in Klinkerbauweise (Planken abwechselnd hell und dunkel), außen und innen sichtbar; Bug bei +x; v0..v1 = Ausschnitt quer (-1..1, für halb beplankte Rümpfe in der Werft) */
const WK_RUMPF={};let WK_VM=null;
function wkVMat(){return VMAT2}
function wkRumpfPunkt(L,B,D,sp,u,v){const w=B/2*Math.pow(Math.max(0,1-u*u),.55),top=sp*Math.pow(Math.abs(u),3.2);return[u*L/2,top-D*Math.pow(Math.max(0,1-v*v),.75)*Math.pow(Math.max(0,1-u*u),.45),v*w]}
function wkRumpfGeo(L,B,D,sp,col,v0,v1){v0=v0==null?-1:v0;v1=v1==null?1:v1;const key=[L,B,D,sp,col,v0,v1].join('|');if(WK_RUMPF[key])return WK_RUMPF[key];
  const N=18,M=10,P=[],C=[],c1=new THREE.Color(col),c2=new THREE.Color(dk(col,.8)),pt=(u,v)=>wkRumpfPunkt(L,B,D,sp,u,v);
  for(let i=0;i<N;i++)for(let j=0;j<M;j++){const u0=-1+2*i/N,u1=-1+2*(i+1)/N,va=v0+(v1-v0)*j/M,vb=v0+(v1-v0)*(j+1)/M,a=pt(u0,va),b=pt(u1,va),c=pt(u1,vb),d=pt(u0,vb),cc=j%2?c1:c2;
    [[a,b,c],[a,c,d],[a,c,b],[a,d,c]].forEach(t=>t.forEach(p=>{P.push(p[0],p[1],p[2]);C.push(cc.r,cc.g,cc.b)}))}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.computeVertexNormals();return WK_RUMPF[key]=g}
/* Wikingerschiff (Bug bei +x, Wasserlinie bei y=0): o.L Länge, o.B Breite, o.D Tiefe, o.col Holz, o.drache (Drachenkopf am Bug, sonst runder Steven), o.segel [Farbe1,Farbe2] gesetzt oder o.gerefft, o.ruder Ruder je Seite, o.baenke; liefert {g,segel,y} (g.position.y=y setzen) */
function wkSchiff(par,o){o=o||{};const L=o.L||16,B=o.B||L*.26,D=o.D||L*.09,sp=o.sp||L*.1,col=o.col||0x8a5a32,dd=dk(col,.72),g=grp(0,0,0,par);
  const m=new THREE.Mesh(wkRumpfGeo(L,B,D,sp,col),wkVMat());m.castShadow=true;g.add(m);
  [1,-1].forEach(s=>{for(let i=0;i<4;i++){const c=cyl(.12*L/16+.04,.85,dd,s*(L/2+.05+i*i*.06),sp+.35+i*.7,0,g);c.rotation.z=-s*(.12+i*.2)}});
  if(o.drache)wkDrache(g,L/2+.15,sp+2.45,0,.42*L/16+.12,0,dd);else sph(.26,dd,L/2+.45,sp+2.95,0,g);
  const r=new THREE.Mesh(new THREE.TorusGeometry(.32,.1,5,10),mat(dd));r.position.set(-L/2-.7,sp+3,0);g.add(r);
  const nb=o.baenke||Math.max(2,Math.round(L/2.6));for(let i=0;i<nb;i++){const u=-.62+i*1.24/(nb-1),w=B/2*Math.pow(1-u*u,.55);box(.32,.08,w*1.6,0xa8784a,u*L/2,-D*.32,0,g)}
  box(L*.62,.06,B*.42,0x9a6a3a,0,-D*.62,0,g);
  let segel=null;if(o.segel||o.gerefft){const H=L*.62;cyl(.13,H,dd,.2,H/2-D*.6,0,g);const ra=grp(.38,H-D*.6-.4,0,g);box(.16,.16,B*1.9,dd,0,0,0,ra);
    if(o.segel){segel=grp(.05,0,0,ra);const n=7,bw=B*1.8/n,sh=H*.5;for(let i=0;i<n;i++)box(.04,sh,bw,o.segel[i%2],0,-sh/2,-B*.9+bw*(i+.5),segel);segel.userData.keep=1;bewegt(segel,t=>{segel.rotation.z=.08+Math.sin(t*1.3)*.04;segel.scale.x=1+Math.sin(t*2)*.3})}
    else{const f=cyl(.28,B*1.7,0xe8dcc0,0,-.3,0,ra);f.rotation.x=Math.PI/2}
    [1,-1].forEach(s=>{const sl=box(.04,H*.75,.04,0x6a5a40,-L*.18,H*.32-D*.6,s*B*.2,g);sl.rotation.z=-.55;const sk=box(.04,H*.7,.04,0x6a5a40,.2,H*.34-D*.6,s*B*.32,g);sk.rotation.x=s*.32})}
  const nr2=o.ruder||0;for(let i=0;i<nr2;i++){const u=-.5+i/(Math.max(1,nr2-1)),w=B/2*Math.pow(1-u*u,.55);[1,-1].forEach(s=>{const q=grp(u*L/2,.05,s*w,g);const ru=box(.07,.07,B*.9,0xb8946a,0,0,s*B*.4,q);q.rotation.x=s*-.3;box(.05,.32,.22,0xb8946a,0,0,s*B*.85,q)})}
  return {g,segel,y:D*.55}}
/* Schiffsgerippe für die Werft: Kiel auf Böcken, Steven, Spanten, die ersten Planken unten (Bug bei +x) */
function wkGerippe(par,o){o=o||{};const L=o.L||14,B=o.B||L*.27,D=o.D||L*.1,sp=o.sp||L*.1,col=o.col||0xb8844a,g=grp(0,0,0,par),y0=D+.7;
  [-.6,-.2,.2,.6].forEach(u=>{box(.7,y0-D-.05,1.1,0x6a4a32,u*L/2,(y0-D)/2,0,g,true)});
  box(L*.98,.28,.28,dk(col,.85),0,y0-D-.02,0,g,true);
  [1,-1].forEach(s=>{for(let i=0;i<4;i++){const c=cyl(.15,.85,dk(col,.85),s*(L/2+.05+i*i*.06),y0+sp+.35+i*.7,0,g);c.rotation.z=-s*(.12+i*.2)}});
  const pl=new THREE.Mesh(wkRumpfGeo(L,B,D,sp,col,-.55,.55),wkVMat());pl.position.y=y0;pl.castShadow=true;g.add(pl);
  for(let i=0;i<7;i++){const u=-.72+i*.24,pts=[];for(let k=0;k<=8;k++){const p=wkRumpfPunkt(L,B,D,sp,u,-1+k/4);pts.push(new THREE.Vector3(p[0],p[1]+y0,p[2]*1.03))}
    const t=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),10,.09,4,false),mat(dk(col,.9)));t.castShadow=true;g.add(t)}
  return g}
/* Fass mit Reifen */
function wkFass(par,x,z,s,liegt){s=s||1;const g=grp(x,0,z,par);const k=grp(0,liegt?.42*s:0,0,g);if(liegt)k.rotation.z=Math.PI/2;cyl(.4*s,1*s,0x9a6a3a,0,liegt?0:.5*s,0,k,true);sph(.43*s,0x9a6a3a,0,liegt?0:.5*s,0,k,1,.9,1);
  [.2,.8].forEach(y=>cyl(.425*s,.07,0x4a3a2a,0,(liegt?-.5*s:0)+y*s,0,k));cyl(.4*s,.03,0x6a4a2a,0,(liegt?.5*s:1.0*s),0,k);return g}
/* Kiste mit Deckel und Eisenbeschlag */
function wkKiste(par,x,z,w,ry,col){w=w||1.2;const g=grp(x,0,z,par);g.rotation.y=ry||0;box(w,.7,.8,col||0x9a6a3a,0,.35,0,g,true);box(w+.05,.12,.85,dk(col||0x9a6a3a,.8),0,.74,0,g);[-1,1].forEach(s=>box(.08,.72,.84,0x3a3a3e,s*w*.32,.36,0,g));return g}
/* Sack (ohne Hindernis, lokale Koordinaten) */
function wkSack(par,x,z,col,s,ry){s=s||1;const g=grp(x,0,z,par);g.rotation.y=ry||0;sph(.45*s,col||0xd8c090,0,.42*s,0,g,1,1.1,.8);sph(.16*s,col||0xd8c090,0,.92*s,0,g,1,.8,1);cyl(.1*s,.06,0x6a5030,0,.84*s,0,g);return g}
/* aufgerollte Seilrolle */
function wkSeilrolle(par,x,y,z,s,col){s=s||1;const g=grp(x,y,z,par);for(let i=0;i<3;i++){const t=new THREE.Mesh(new THREE.TorusGeometry((.45-i*.08)*s,.09*s,5,14),mat(col||0xc8a870));t.rotation.x=Math.PI/2;t.position.y=(.09+i*.15)*s;g.add(t)}return g}
/* Netz (Gitter aus Schnüren) in der x-y-Ebene, w breit, h hoch; liegt=1: flach am Boden */
function wkNetz(par,x,y,z,w,h,ry,liegt,col){col=col||0x6a6a5a;const g=grp(x,y,z,par);g.rotation.y=ry||0;const k=grp(0,0,0,g);if(liegt)k.rotation.x=-Math.PI/2;const nx=Math.max(2,Math.round(w/.45)),ny=Math.max(2,Math.round(h/.45));
  for(let i=0;i<=nx;i++)box(.03,h,.03,col,-w/2+i*w/nx,h/2,0,k);for(let j=0;j<=ny;j++)box(w,.03,.03,col,0,j*h/ny,0,k);for(let i=0;i<nx;i+=2)sph(.08,0xd8a030,-w/2+i*w/nx,h,0,k,1,.7,1);return g}
/* Fisch (silbern, Kopf nach +x) */
function wkFisch(par,x,y,z,s,ry,col){s=s||1;col=col||0xb0b8c0;const g=grp(x,y,z,par);g.rotation.y=ry||0;sph(.3*s,col,0,0,0,g,1.6,.5,.45);cone(.16*s,.3*s,dk(col,.85),-.55*s,0,0,g).rotation.z=Math.PI/2;sph(.04*s,0x1a1a1a,.32*s,.05*s,.1*s,g);return g}
/* Läufer im Ort: Figur (o aus wko) geht auf einer Runde B (bahn aus lokalen Punkten) */
function wkLaeufer(R,pts,v,ph,o){const B=bahn(pts),w=grp(0,0,0,R.g),m=wkFig(0,0,Math.PI/2,o,w);bewegt(w,t=>{const p=B.at(t*v+ph);w.position.set(p[0],0,p[1]);w.rotation.y=Math.atan2(-p[3],p[2]);const q=Math.sin(t*v*3.2+ph)*.55;m.bl.rotation.x=q;m.br.rotation.x=-q});return m}
/* Tier im Ort (schaut nach +x), lebendig, mit Hindernis */
function wkTier(R,fn,lx,lz,rot,sk,r){const t=fn(R.g);t.position.set(lx,0,lz);t.rotation.y=rot||0;t.scale.setScalar(sk||1.2);leben(t);if(r)R.k(lx,lz,r);return t}
/*@@TEILE-ANFANG@@*/
/* ---------- Teil an.js ---------- */
/* ==================== Gebiet Ankunft (4 Orte, Kürzel an) ==================== */
/* Lokale Koordinaten je Ort: +z zeigt zum Stichweg (Eingang). Der Streifen |x|<2.5 vom Eingang bis etwa zur Mitte bleibt frei. */
/* Kreidestrich auf dem Boden oder an der Tafel: Punkte [x,y] in einer Ebene; par ist eine Gruppe, in der z nach vorn zeigt */
function anStrich(par,pts,b,col,zu){const L=zu?pts.concat([pts[0]]):pts;for(let i=0;i<L.length-1;i++){const a=L[i],c=L[i+1],l=Math.hypot(c[0]-a[0],c[1]-a[1]);box(l+b*.7,b,.03,col,(a[0]+c[0])/2,(a[1]+c[1])/2,0,par).rotation.z=Math.atan2(c[1]-a[1],c[0]-a[0])}}
const anKreis=(cx,cy,r,n,a0,a1)=>Array.from({length:n+1},(_,i)=>{const a=(a0||0)+((a1==null?6.283:a1)-(a0||0))*i/n;return[cx+Math.cos(a)*r,cy+Math.sin(a)*r]});
/* Kreidebilder (Haus, Sonne, Blume, Fisch, Regenbogen, Schnecke, Baum, Katze), je etwa 2 breit, Mitte bei 0 */
const AN_W=0xf6f6ee,AN_BILD={
 haus:(g,b)=>{anStrich(g,[[-.8,-.9],[.8,-.9],[.8,.2],[-.8,.2]],b,AN_W,true);anStrich(g,[[-1,.2],[0,1.1],[1,.2]],b,0xf28a7a,true);anStrich(g,[[-.2,-.9],[-.2,-.25],[.25,-.25],[.25,-.9]],b,0xf7dc6a);anStrich(g,[[.42,-.3],[.68,-.3],[.68,0],[.42,0]],b*.7,0x9ad4f4,true)},
 sonne:(g,b)=>{anStrich(g,anKreis(0,0,.5,12),b,0xf7dc6a);for(let i=0;i<8;i++){const a=i*.785;anStrich(g,[[Math.cos(a)*.7,Math.sin(a)*.7],[Math.cos(a)*1.05,Math.sin(a)*1.05]],b,0xf7dc6a)}anStrich(g,anKreis(0,.04,.24,5,3.6,5.8),b*.7,0xf28a7a)},
 blume:(g,b)=>{for(let i=0;i<5;i++){const a=i*1.257+.3;anStrich(g,anKreis(Math.cos(a)*.4,.45+Math.sin(a)*.4,.26,7),b*.8,0xf6a0cc)}anStrich(g,anKreis(0,.45,.17,6),b,0xf7dc6a);anStrich(g,[[0,.05],[.05,-1]],b,0x9ae08a);anStrich(g,[[.04,-.6],[.5,-.25],[.04,-.5]],b*.8,0x9ae08a)},
 fisch:(g,b)=>{anStrich(g,anKreis(-.15,0,.62,12).map(p=>[p[0]*1.15,p[1]*.75]),b,0x9ad4f4);anStrich(g,[[.5,0],[1,.45],[1,-.45]],b,0x9ad4f4,true);anStrich(g,anKreis(-.5,.12,.07,5),b*.8,AN_W)},
 bogen:(g,b)=>{[0xf28a7a,0xf7b06a,0xf7dc6a,0x9ae08a,0x9ad4f4,0xc8a8f0].forEach((c,i)=>anStrich(g,anKreis(0,-.6,1.3-i*.15,10,0,3.1416),b*1.2,c))},
 schnecke:(g,b)=>{anStrich(g,Array.from({length:22},(_,i)=>{const a=i*.6,r=.06+i*.028;return[Math.cos(a)*r+.1,Math.sin(a)*r+.1]}),b,0xf7b06a);anStrich(g,[[-1,-.1],[-.75,-.6],[1,-.6]],b,AN_W);anStrich(g,[[-1,-.1],[-1.15,.25]],b*.7,AN_W);anStrich(g,[[-.95,-.1],[-.85,.28]],b*.7,AN_W)},
 baum:(g,b)=>{anStrich(g,anKreis(0,.35,.65,12),b,0x9ae08a);anStrich(g,[[-.14,-.28],[-.2,-1],[.2,-1],[.14,-.28]],b,0xe0b088);[[-.2,.5],[.25,.2],[.1,.7]].forEach(p=>anStrich(g,anKreis(p[0],p[1],.08,5),b,0xf28a7a))},
 katze:(g,b)=>{anStrich(g,anKreis(0,0,.6,12),b,AN_W);anStrich(g,[[-.5,.35],[-.5,.95],[-.14,.6]],b,AN_W);anStrich(g,[[.5,.35],[.5,.95],[.14,.6]],b,AN_W);[-.22,.22].forEach(x=>anStrich(g,anKreis(x,.1,.08,5),b,0x9ae08a));[-1,1].forEach(s=>[0,.16].forEach(y=>anStrich(g,[[s*.2,-.15-y*.4],[s*.95,-.08-y]],b*.6,AN_W)));anStrich(g,[[-.08,-.1],[.08,-.1],[0,-.2]],b*.8,0xf6a0cc,true)}};
/* Bild flach auf den Boden legen (Oberkante nach -z) */
function anBoden(par,art,x,z,s,rot,b){const g=grp(x,.125,z,par);g.rotation.set(-Math.PI/2,0,0);const d=grp(0,0,0,g);d.rotation.z=rot||0;d.scale.set(s,s,1);AN_BILD[art](d,b||.09);return g}
/* kniendes Kind, das auf dem Boden malt; die Hand geht hin und her */
function anMaler(R,x,z,rot,i,col){const m=euFig(x,z,rot,heuteO(i,{s:1}),R.g);m.bl.rotation.x=1.5;m.br.rotation.x=1.5;m.g.position.y=-.42;m.g.rotation.x=0;const k=grp(0,-.85,.06,m.ar);cyl(.07,.36,col,0,0,0,k);armSchwung(m,'ar',.95,.28,3.2,i);m.al.rotation.x=-.5;R.k(x,z,.6);return m}

/* ---------- Tafelplatz: Riesentafel zum Aufklappen mit Kreidebildern, Schwamm wischt, Kinder malen auf dem Asphalt ---------- */
function ortTafelplatz(){const R=rahmen('Tafelplatz mit Kreidebildern'),g=R.g,H=0xb8824a,T=0x2f5a48;
  R.sch(0,0,13.6,0xd8c8a0,.04);R.sch(0,1.6,10.8,0x5a6068,.1);for(let i=0;i<40;i++){const a=i/40*6.283,x=Math.cos(a)*11.3,z=1.6+Math.sin(a)*11.3;if(Math.hypot(x,z)>13.2||Math.abs(x)<2.4&&z>0)continue;R.i('box',x,.12,z,1.5,.14,.6,LLF[i%8],-a+Math.PI/2)}
  /* Riesentafel: Mitte und zwei schräge Flügel, Holzrahmen, Ablage mit Kreide */
  const tafel=(x,z,w,ry)=>{const t=grp(x,0,z,g);t.rotation.y=ry;box(w,5.4,.3,T,0,4.1,0,t,true);box(w+.5,.34,.5,H,0,6.95,0,t,true);box(w+.5,.34,.5,H,0,1.3,0,t,true);[-1,1].forEach(s=>box(.34,6,.5,H,s*(w/2+.1),4.1,0,t,true));box(w,.14,.9,H,0,1.42,.5,t,true);return t};
  const M=tafel(0,-8.6,10.4,0),A=tafel(-8.2,-6.6,5.2,.75),B=tafel(8.2,-6.6,5.2,-.75);
  [[M,[-4.4,0,4.4]],[A,[-1.9,1.9]],[B,[-1.9,1.9]]].forEach(q=>q[1].forEach(x=>{box(.4,1.3,.5,dk(H,.8),x,.65,0,q[0],true);box(.5,.24,1.7,dk(H,.8),x,.12,0,q[0],true)}));
  R.kasten(0,-8.5,11,1.8,0);R.kasten(-8.2,-6.6,5.8,1.7,.75);R.kasten(8.2,-6.6,5.8,1.7,-.75);
  /* Rückseite: Holzstreben, damit die Tafel auch von hinten gut aussieht */
  [[M,10.4],[A,5.2],[B,5.2]].forEach(q=>{for(let i=0;i<3;i++)box(q[1],.3,.1,dk(H,.9),0,2.2+i*1.9,-.2,q[0]);[-1,1].forEach(s=>box(.3,5.4,.12,dk(H,.9),s*q[1]*.3,4.1,-.22,q[0]))});
  /* Tafelbilder */
  const bild=(t,art,x,y,s)=>{const b=grp(x,y,.18,t);b.scale.set(s,s,1);AN_BILD[art](b,.09)};
  bild(M,'haus',-3.5,3.5,1.15);bild(M,'sonne',3.9,5.3,.95);bild(M,'baum',-1.1,3.5,1.15);bild(M,'katze',1.5,3.1,.95);bild(M,'blume',3.8,3,.95);anStrich(grp(0,0,.18,M),[[-4.9,2.15],[4.9,2.15]],.09,0x9ae08a);
  ['A','B','C'].forEach((c,i)=>llZeichen(M,c,-4.2+i*1.25,5.2,.18,1.25,.05,[0xf7dc6a,0xf6a0cc,0x9ad4f4][i],0,.06));
  ['a','b','c'].forEach((c,i)=>{llZeichen(A,c,-1.5+i*1.45,4.5,.18,1.7,.05,[0xf7dc6a,0xf6a0cc,0x9ad4f4][i],0,.055)});bild(A,'fisch',-1.1,3,1);bild(A,'schnecke',1.3,2.9,.85);
  ['1','2','3'].forEach((c,i)=>{llZeichen(B,c,-1.5+i*1.45,4.6,.18,1.5,.05,[0x9ae08a,0xf7b06a,0xc8a8f0][i],0,.06);for(let j=0;j<=i;j++)anStrich(grp(-1.5+i*1.45+(j-i/2)*.42,3.4,.18,B),anKreis(0,0,.15,7),.07,[0x9ae08a,0xf7b06a,0xc8a8f0][i])});bild(B,'bogen',0,2.5,.62);
  /* Schwamm wischt hin und her, daneben Kreiden auf der Ablage */
  {const s=grp(0,0,.42,M);box(1.1,.66,.36,0xf7cc2e,0,0,0,s,true);box(1.12,.2,.38,0x3fae55,0,-.22,0,s);bewegt(s,t=>{s.position.x=Math.sin(t*.7)*1.2+1.4;s.position.y=4.95+Math.sin(t*1.9)*.22})}
  for(let i=0;i<7;i++){const c=cyl(.12,.9,[0xf6f6ee,0xf28a7a,0xf7dc6a,0x9ae08a,0x9ad4f4,0xf6a0cc,0xc8a8f0][i],-4+i*1.3,1.6,.6,M);c.rotation.z=Math.PI/2}
  /* Lehrerin mit Zeigestock, Kind auf der Trittleiter malt an der Tafel */
  {const l=euR(R,-2.4,-5.4,2.7,1,{j:0x7a55c8});const s=grp(0,-.8,.1,l.ar);cyl(.04,2,0xe8c48e,0,-.8,0,s);armSchwung(l,'ar',2.1,.2,1.6,0);
   const L=grp(3.4,0,-6.8,g);[.35,.7,1.05].forEach((y,i)=>box(1.5,.12,.5,0xe0453a,0,y,.5-i*.4,L,true));[-.7,.7].forEach(x=>{deStab(L,[x,0,.75],[x,1.05,-.4],.06,0xc4c8cc);deStab(L,[x,0,-.7],[x,1.05,-.4],.06,0xc4c8cc)});R.kasten(3.4,-6.7,1.7,1.7,0);const k=euFig(3.4,-7.15,Math.PI,heuteO(5,{s:1,y:1.1}),g);const c=grp(0,-.85,.06,k.ar);cyl(.06,.3,0xf6f6ee,0,0,0,c);armSchwung(k,'ar',2.2,.3,3.4,0)}
  /* Bilder auf dem Asphalt und malende Kinder */
  anBoden(g,'sonne',-6.6,-1.4,1.7,.3);anBoden(g,'bogen',6.4,-1,1.8,-.2);anBoden(g,'schnecke',-7,5.2,1.5,.5);anBoden(g,'fisch',6.8,7.4,1.4,-.4);anBoden(g,'blume',-3.9,8.2,1.2,.2);anBoden(g,'katze',-3.6,1.6,1.1,0);
  ['A','B','C'].forEach((c,i)=>llFlach(g,c,4.2+i*1.9,.12,4.2-i*.5,2,[0xf7dc6a,0xf6a0cc,0x9ad4f4][i],-.25,.06));
  anMaler(R,-4.6,-2.2,-2.2,2,0xf7dc6a);anMaler(R,3.9,-1.8,1.9,6,0xf28a7a);anMaler(R,-8.6,3.4,.9,9,0xf7b06a);anMaler(R,8.6,5.6,-.4,11,0x9ad4f4);
  /* Hüpfspiel: Kind hüpft */
  {const K=[[0,0],[0,-1.2],[-.65,-2.4],[.65,-2.4],[0,-3.6]];const h=grp(3.3,0,9.6,g);h.rotation.y=-.5;K.forEach((p,i)=>{anStrich((()=>{const q=grp(p[0],.125,p[1],h);q.rotation.x=-Math.PI/2;return q})(),[[-.58,-.56],[.58,-.56],[.58,.56],[-.58,.56]],.08,AN_W,true);llFlach(h,String(i+1),p[0],.12,p[1],.7,[0xf7dc6a,0xf28a7a,0x9ae08a,0x9ad4f4,0xf6a0cc][i],0,.07)});const m=euFig(0,0,Math.PI,heuteO(13,{s:1}),h);m.bl.rotation.x=.9;bewegt(m.g,t=>{const u=(t*.4)%1,s=Math.floor(u*4),f=u*4%1;m.g.position.set(0,Math.sin(f*Math.PI)*.7,-(s+f)*1.15)})}
  /* Riesenkreiden als Hocker und Poller, Eimer, Kreidekasten */
  [[-11.2,-1.4,3.4,0xf6f6ee],[-12,1.4,2.4,0xf28a7a],[11.2,-1.2,3.2,0xf7dc6a],[12.1,1.6,2.2,0x9ad4f4],[-11,5.8,1.7,0x9ae08a],[10.6,8.2,1.8,0xf6a0cc],[-5.4,11.4,2.2,0xc8a8f0],[5.6,11.6,2.6,0xf7b06a]].forEach(p=>{cyl(.55,p[2],p[3],p[0],p[2]/2,p[1],g,true);cyl(.42,.16,dk(p[3],1.06),p[0],p[2]+.08,p[1],g);R.k(p[0],p[1],.7)});
  {const k=grp(-9.4,0,9,g);k.rotation.y=.8;box(2.6,.7,1.6,0x2f8fd8,0,.35,0,k,true);box(2.4,.1,1.4,0xfaf6e8,0,.68,0,k);for(let i=0;i<7;i++){const c=cyl(.14,1.2,[0xf6f6ee,0xf28a7a,0xf7dc6a,0x9ae08a,0x9ad4f4,0xf6a0cc,0xc8a8f0][i],-.96+i*.32,.84,0,k);c.rotation.x=Math.PI/2}R.kasten(-9.4,9,2.7,1.7,.8)}
  {const e=grp(5.6,0,-5.2,g);cyl(.42,.6,0x2f8fd8,0,.3,0,e,true);cyl(.36,.06,0x9ad4f4,0,.6,0,e);R.k(5.6,-5.2,.5)}
  {const p=R.P(9.6,2.6);llLinealbank(g,10.2,4.4,-1.4,3);R.kasten(10.2,4.4,1,3.1,0);euFig(10.1,4.2,-1.4,heuteO(8,{sitzt:1,y:.67}),g)}
  [[-9.6,-8.8],[10,-9],[-12.6,-4.4],[12.8,-4.6]].forEach((p,i)=>{const q=R.P(p[0],p[1]);busch(q[0],q[1],1.1);rosenbusch(q[0]+1,q[1]+.8,.8)});
  {const q=R.P(0,0);llFliegt(q[0],q[1],8,7.6,1,.45,1.1);flieger(q[0],q[1],9,9,0,.4,SV[0][0],SV[0][1])}
  deRand(R,40,12.4,14.4)}

/* ---------- Buntstift-Wald: hohe Riesenstifte, Anspitzer-Haus mit Kurbel, Stift-Schaukel und Wippe, Kritzelwege, Spitzerlocken ---------- */
function ortBuntstiftwald(){const R=rahmen('Buntstift-Wald'),g=R.g;
  R.sch(0,0,14,0x8ec460,.04);R.sch(0,3.4,7.4,0xf6efd8,.08);
  /* Kritzelspuren auf dem Zeichenpapier-Boden */
  [[0xe0453a,-3.4,1.4,0],[0x2f8fd8,2.6,5.6,1],[0x3fae55,-3.2,6.4,2],[0xf2902a,3.4,1,3]].forEach(k=>{const q=grp(k[1],.135,k[2],g);q.rotation.x=-Math.PI/2;anStrich(q,Array.from({length:26},(_,i)=>[-1.6+i*.13,Math.sin(i*1.55+k[3])*(.5+.3*Math.sin(i*.4))]),.11,k[0])});
  {const q=grp(0,.14,3.6,g);q.rotation.x=-Math.PI/2;anStrich(q,anKreis(0,0,1.5,14),.12,0x7a55c8);[-.5,.5].forEach(x=>anStrich(q,anKreis(x,.4,.14,6),.1,0x7a55c8));anStrich(q,anKreis(0,0,.9,8,3.5,5.9),.12,0xe0453a)}
  /* der Wald: Stifte in Gruppen, hinten am höchsten */
  let n=0;const st=(x,z,h,r,o)=>{llStift(g,x,z,h,r,LLF[(n*3+(n>9?1:0))%8],o);R.k(x,z,r+.15);n++};
  [[-2.2,-11.2,12.5,.95],[2.6,-11.6,14,1],[0,-9,10,.8],[-5.6,-10.6,11,.85],[6.4,-10,11.6,.9],[-8.8,-8.4,9,.8],[9.4,-7.4,9.6,.8],[4,-7.8,7.8,.65],[-4,-7.6,8.4,.7],[-11.4,-5,8,.75],[11.8,-3.8,8.4,.75],[-7.6,-5.6,6.6,.6],[-12.4,-1.4,6.8,.65],[12.8,.2,6.6,.65],[-11.2,2.6,5.4,.55],[-12.2,5.6,4.6,.5],[12,4.2,5,.5],[-9.4,8.8,4,.45],[9.8,8.6,4.2,.45],[-6.4,11.4,3.4,.42],[6.6,11.4,3.6,.42]].forEach((p,i)=>st(p[0],p[1],p[2],p[3],i%5===4?{kopf:1}:null));
  for(let i=0;i<16;i++){const a=-2.9+i*.17+(i%2)*.06,q=12.6+(i%3)*.5;const x=Math.cos(a)*q,z=Math.sin(a)*q;if(Math.abs(z)<1)continue;R.i('cyl',x,1.1+(i%4)*.3,z,.16,2.2+(i%4)*.6,.16,LLF[i%8]);R.i('con',x,2.45+(i%4)*.6,z,.16,.5,.16,0xe8c48e)}
  /* Anspitzer-Haus: silbernes Haus wie ein Anspitzer, oben steckt ein Stift und dreht sich, vorn rollen Locken heraus */
  {const h=grp(8.2,0,-1.6,g);h.rotation.y=-.6;box(4.6,3.4,3.6,0xc4ccd4,0,1.7,0,h,true);box(4.7,.3,3.7,0x9aa4ae,0,3.5,0,h,true);box(4.7,.3,3.7,0x9aa4ae,0,.15,0,h);[-1,1].forEach(s=>box(.24,3.4,3.7,0x9aa4ae,s*1.5,1.7,0,h));const kl=box(3.4,.12,1.1,0xe8ecf0,0,3.86,.5,h,true);kl.rotation.x=.5;[-.9,.9].forEach(x=>{cyl(.16,.14,0x7a848e,x,4,.55,h)});
   box(1.3,2.3,.14,0x2f8fd8,-.2,1.15,1.84,h);sph(.09,0xf2c230,.25,1.15,1.95,h);const r=cyl(.6,.14,0x3a4048,1.45,2.1,1.84,h);r.rotation.x=Math.PI/2;
   const dr=grp(0,4.1,-.7,h);const s=llStift(dr,0,0,5,.62,0xec6aa8);s.rotation.z=Math.PI;s.position.y=4.6;bewegt(dr,t=>{dr.rotation.y=t*1.4});
   const k=grp(2.5,1.8,0,h);const ac=cyl(.12,.6,0x7a848e,0,0,0,k);ac.rotation.z=Math.PI/2;const ku=grp(.35,0,0,k);box(.14,1.5,.2,0xe0453a,0,.6,0,ku);const gr=cyl(.16,.6,0xf7cc2e,.3,1.25,0,ku);gr.rotation.z=Math.PI/2;bewegt(ku,t=>{ku.rotation.x=t*1.4});R.kasten(8.2,-1.6,4.9,3.9,-.6);
   const m=euR(R,10.6,1.2,-2.6,3,{s:1});m.ar.rotation.x=-1.7;armSchwung(m,'ar',1.6,.35,1.4,0);
   const lo=[0,1,2].map(i=>{const l=llLocke(h,1.5,2.4+i,.5,LLF[(i*2+1)%8],i);return l});bewegt(lo[0],t=>{lo.forEach((l,i)=>{const f=(t*.16+i/3)%1;l.position.set(1.5+f*.6,Math.max(.05,1.9-f*f*9),2.1+f*2.2);l.rotation.y=t+i;l.scale.setScalar(.3+.7*Math.min(1,f*3))})});lo.forEach(l=>{l.userData.frei=1})}
  [[5.4,1.8,1.1,0],[6.6,3.4,.8,3],[-8.6,.6,1.2,5],[-5.8,-3.4,.9,2],[2.2,-5.4,1,6]].forEach((p,i)=>{llLocke(g,p[0],p[1],p[2],LLF[p[3]],i*1.3);R.k(p[0],p[1],p[2]*.8)});
  /* Schaukel aus Buntstiften */
  {const s=grp(-6,0,3.2,g);s.rotation.y=.9;[-2,2].forEach((x,i)=>[-1,1].forEach(q=>{const b=llStift(s,x,q*1.3,5.4,.2,LLF[i*3+(q>0?1:0)]);b.rotation.x=-q*.24}));const b=llStift(s,0,0,5.6,.22,0xf7cc2e,{liegt:1,y:4.65});b.position.x=0;
   const sch=grp(0,4.8,0,s);[-.5,.5].forEach(x=>cyl(.035,3.7,0xe8d8b0,x,-1.85,0,sch));box(1.3,.1,.5,0xe0453a,0,-3.7,0,sch);const m=euFig(0,0,0,heuteO(4,{sitzt:1,y:-3.65,s:1}),sch);m.al.rotation.x=-2.6;m.ar.rotation.x=-2.6;bewegt(sch,t=>{sch.rotation.x=Math.sin(t*1.7)*.5});R.kasten(-6,3.2,4.6,3,.9)}
  {const m=euR(R,-8.2,5.6,2.3,7,{s:1});armSchwung(m,'ar',1.5,.4,1.7,0)}
  /* Wippe: liegender Riesenstift auf Radiergummi */
  {const w=grp(5.2,0,7.4,g);w.rotation.y=.5;llGummi(w,0,0,.8,Math.PI/2);const b=grp(0,.85,0,w);llStift(b,0,0,6.4,.28,0x3fae55,{liegt:1});[-2.4,2.2].forEach((x,i)=>{const m=euFig(x,0,i?-Math.PI/2:Math.PI/2,heuteO(9+i,{sitzt:1,y:.5,s:1}),b);m.al.rotation.x=-.9;m.ar.rotation.x=-.9});bewegt(b,t=>{b.rotation.z=Math.sin(t*1.5)*.17});R.kasten(5.2,7.4,6.6,1.2,.5)}
  /* Kind zeichnet mit großem Stift, Malerin an der Staffelei, Eichhörnchen auf den Spitzen, Vögel */
  {const m=euR(R,-2.6,3,1.6,2,{s:1});const p=grp(.1,-.75,.25,m.ar);const s=llStift(p,0,0,2.6,.14,0x7a55c8);s.rotation.x=Math.PI-.5;s.position.set(0,1.1,-.35);armSchwung(m,'ar',.9,.2,2.6,0);
   const a=euR(R,2.9,-3,-2.7,5,{schuerze:1});armSchwung(a,'ar',1.5,.25,2.2,1);const e=grp(2.2,0,-4.3,g);e.rotation.y=.4;[-.55,.55].forEach(x=>box(.09,2.9,.09,0x9a6a3a,x,1.45,0,e).rotation.z=x*.16);box(.09,2.7,.09,0x9a6a3a,0,1.3,-.5,e).rotation.x=.25;box(1.9,1.5,.08,0xfdfcf6,0,2,.12,e,true);[0,1,2,3].forEach(i=>{box(.14,.6+i%2*.2,.04,LLF[i*2],-.6+i*.4,1.8,.18,e);cone(.07,.2,LLF[i*2],-.6+i*.4,2.2+i%2*.1,.18,e)});box(1.7,.16,.04,0x3fae55,0,1.42,.18,e);R.kasten(2.2,-4.3,1.8,.8,.4)}
  [[-4,8.4,-7.6],[12.8,6.6,.2]].forEach((p,i)=>{const e=eichM(g);e.position.set(p[0],p[1]-.5,p[2]+.5);e.rotation.y=i*2;leben(e)});
  {const m=euR(R,2.4,9.6,-2.8,12,{});armSchwung(m,'ar',2.1,.2,1.4,2);euR(R,3.5,10.4,-2.7,14,{s:1,ruck:LLF[3]})}
  {const q=R.P(0,-5);flieger(q[0],q[1],8,13,0,.4,SV[1][0],SV[1][1]);flieger(q[0],q[1],10,10,2.5,.35,SV[3][0],SV[3][1]);falter(R.P(-3,6)[0],R.P(-3,6)[1],3,1.8,0,0xf6d030)}
  for(let i=0;i<40;i++){const a=i*2.4,q=8.6+((i*7)%10)*.55,x=Math.cos(a)*q,z=Math.sin(a)*q;if(Math.abs(x)<3&&z>0)continue;R.i('con',x,.35,z,.1,.7,.1,0x4aa040);if(i%2)R.i('blm',x+.3,.3,z,.18,.12,.18,LLF[i%8])}
  deRand(R,40,12.8,14.4)}

/* ---------- Schulranzen-Kletterhaus: Riesenranzen zum Hineingehen, Trägergurt als Rutsche, Kletternetz, Brotdose, Trinkflasche ---------- */
function ortSchulranzen(){const R=rahmen('Schulranzen-Kletterhaus'),g=R.g,RO=0xd8403a,BL=0x2a5aa8,GE=0xf7cc2e,RE=0xf4f8e8;
  R.sch(0,0,12.8,0xd8c8a0,.04);R.sch(0,1,9.6,0xe89a5a,.09);for(let i=0;i<30;i++){const a=i*2.4,q=Math.sqrt(i/30)*8.8;R.i('box',Math.cos(a)*q,.1,1+Math.sin(a)*q,1,.03,1,i%2?0xdc8a4a:0xf0aa6e,a)}
  /* Ranzen: Rückwand hinten, Seiten, Dach = Klappe; vorn offen (4,4 breit, 4 hoch) */
  const S=grp(0,0,-4.4,g);box(9,.3,6,BL,0,.15,0,S,true);box(9,8,.5,BL,0,4.1,-2.9,S,true);[-1,1].forEach(s=>{box(.5,8,6,RO,s*4.5,4.1,0,S,true);box(.56,1,6.1,BL,s*4.5,.7,0,S);box(2,8,.5,RO,s*3.4,4.1,2.85,S,true)});box(4.9,3.7,.5,RO,0,6.1,2.85,S,true);
  box(9.2,.3,5.8,0x8a2a28,0,4.4,0,S);/* Zwischenboden */
  {const k=grp(0,8.1,-2.9,S);box(9.7,.45,6.6,BL,0,.22,3.2,k,true);const v=box(9.7,3.4,.4,BL,0,-1.3,6.35,k,true);v.rotation.x=-.1;box(8.9,.5,.46,GE,0,-.5,6.5,k);box(8.9,.5,.48,GE,0,-2.4,6.36,k);box(8.9,.18,.5,RE,0,-.5,6.53,k);box(8.9,.18,.52,RE,0,-2.4,6.39,k);[-2.8,2.8].forEach(x=>{box(1.1,1.5,.3,0xc4ccd4,x,-3,6.4,k,true);box(.7,.5,.34,0x7a848e,x,-3.2,6.45,k)});
    /* Stern als Bild auf der Klappe */const st=grp(0,-1.45,6.62,k);for(let i=0;i<5;i++){const b=box(.5,1,.1,0xfaf8f0,0,0,0,st);b.rotation.z=i*1.257;b.position.set(-Math.sin(i*1.257)*.4,Math.cos(i*1.257)*.4,0)}sph(.3,GE,0,0,.06,st,1,1,.4)}
  [-1,1].forEach(s=>{box(.34,6.6,.2,GE,s*3.4,3.9,3.14,S);box(.16,6.6,.22,RE,s*3.4,3.9,3.16,S);box(.3,2.4,3.4,dk(RO,.85),s*4.86,2,.2,S,true);box(.34,.3,3.5,GE,s*4.88,3.1,.2,S)});
  {const t=new THREE.Mesh(new THREE.TorusGeometry(1.1,.24,6,12,Math.PI),mat(0x2a2a30));t.position.set(0,8.5,-2.4);t.castShadow=true;S.add(t)}
  R.kasten(0,-7.3,9.4,.8,0);[-1,1].forEach(s=>{R.kasten(s*4.6,-4.4,.9,6.2,0);R.kasten(s*3.4,-1.5,2.2,.8,0)});
  /* innen: Regal mit Heften, Bücherstapel, Sitzkissen, lesende Kinder, Lampe */
  box(7.4,.16,1,0x9a6a3a,0,1.6,-2.2,S);for(let i=0;i<16;i++)box(.34,1.1+(i%3)*.22,.8,LLF[i%8],-3.3+i*.44,2.25+(i%3)*.11,-2.2,S);box(7.4,1.3,.9,0x7a4a2a,0,.95,-2.2,S);for(let i=0;i<4;i++)box(1.5,.9,.06,[0xfaf0d8,0xd8ecf6][i%2],-2.8+i*1.86,.95,-1.72,S);R.kasten(0,-6.6,7.6,1.3,0);
  [[-3.2,-.6,1.2,3],[3.2,-.8,-1.2,6]].forEach((p,i)=>{sph(.75,LLF[i*3+2],p[0],.45,p[1],S,1,.55,1);const m=euFig(p[0],p[1],p[2],heuteO(p[3],{sitzt:1,y:.75,s:1}),S);const b=grp(0,-.75,.3,m.ar);box(.5,.06,.4,LLF[i*4+1],0,0,0,b);m.ar.rotation.x=-1.1;m.al.rotation.x=-1.1;R.k(p[0],p[1]-4.4,.8)});
  {const l=new THREE.Mesh(gSph,new THREE.MeshBasicMaterial({color:0xfff0b8}));l.position.set(0,3.9,-.4);l.scale.setScalar(.26);S.add(l);cyl(.03,.4,0x2a2a30,0,4.15,-.4,S)}
  /* Rutsche rechts: gelber Trägergurt, Kind rutscht */
  {const r=grp(5,0,-3.6,g);const P=[[0,4.9],[1.4,4.6],[2.6,3.4],[3.8,2],[5,.9],[6.2,.45]];box(1.6,.2,1.6,0x2a2a30,.4,4.75,0,r,true);for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],l=Math.hypot(b[0]-a[0],b[1]-a[1]),w=Math.atan2(b[1]-a[1],b[0]-a[0]);const q=grp((a[0]+b[0])/2,(a[1]+b[1])/2,0,r);q.rotation.z=w;box(l+.1,.12,1.3,GE,0,0,0,q,true);[-1,1].forEach(s=>box(l+.1,.4,.12,0x2a2a30,0,.16,s*.68,q))}
   [2.6,4.6].forEach(x=>cyl(.1,x>3?1.2:3.2,0x2a2a30,x,x>3?.6:1.6,0,r));box(1.6,.5,.2,0xfaf8f0,.9,5.4,-.8,r);const m=euFig(0,0,Math.PI/2,heuteO(8,{sitzt:1,s:1}),r);m.al.rotation.x=-2.7;m.ar.rotation.x=-2.7;bewegt(m.g,t=>{const u=Math.min(1,((t*.28)%1)*1.25),f=u*u*(P.length-1),i=Math.min(P.length-2,Math.floor(f)),k=f-i;m.g.position.set(P[i][0]+(P[i+1][0]-P[i][0])*k,P[i][1]+(P[i+1][1]-P[i][1])*k-.55,0)});R.kasten(8.2,-3.6,6.4,1.6,0);
   /* Loch in der Seite als Einstieg oben */const l=cyl(1,.1,0x3a1414,-.22,5.9,0,r);l.rotation.z=Math.PI/2}
  /* Kletternetz links mit kletterndem Kind, Seile zum Dach */
  {const k=grp(-4.85,0,-3.4,g);const a=[-3.6,0],b=[-.1,7.6];for(let i=0;i<=5;i++)deStab(k,[a[0],a[1],-2.2+i*.88],[b[0],b[1],-2.2+i*.88],.055,0xf6ecd2);for(let i=1;i<9;i++){const u=i/9;deStab(k,[a[0]+(b[0]-a[0])*u,b[1]*u,-2.3],[a[0]+(b[0]-a[0])*u,b[1]*u,2.3],.055,0xf6ecd2)}box(.24,.3,5,0x9a6a3a,a[0],.15,0,k,true);const m=euFig(0,0,Math.PI/2,heuteO(11,{s:1}),k);bewegt(m.g,t=>{const u=.22+.2*(1+Math.sin(t*.5));m.g.position.set(a[0]+(b[0]-a[0])*u-.5,b[1]*u-.3,.4);m.al.rotation.x=-2.2-Math.sin(t*3)*.5;m.ar.rotation.x=-2.2+Math.sin(t*3)*.5;m.bl.rotation.x=-.5+Math.sin(t*3)*.4;m.br.rotation.x=-.5-Math.sin(t*3)*.4});R.kasten(-6.9,-3.4,3.8,5,0)}
  /* Kinder schauen oben aus dem Ranzen, Fahne */
  {const o=mfig(-2,.2,0,heuteO(1,{s:1,y:8.5}),S),p=mfig(1.8,.4,0,heuteO(6,{s:1,y:8.5}),S);armSchwung(o,'ar',2.6,.4,4,0);armSchwung(p,'al',2.5,.4,3.5,1);[-4.6,4.6].forEach(x=>{[0,1.6,3.2].forEach(z=>cyl(.06,1.1,0xc4ccd4,x,9.1,z-.6,S));box(.08,.08,4,0xc4ccd4,x,9.6,.8,S)});for(let i=0;i<8;i++)cyl(.06,1.1,0xc4ccd4,-4.6+i*1.31,9.1,3.1,S);box(9.3,.08,.08,0xc4ccd4,0,9.6,3.1,S);llWimpel(4.2,-2.2,GE,3.6,grp(0,8.5,0,S))}
  /* Schulsachen in Riesengröße: Brotdose mit Broten, Apfel, Trinkflasche, Federmappe, Geodreieck */
  {const b=grp(-8,0,5,g);b.rotation.y=.6;box(4,1.2,2.8,0x3fae55,0,.6,0,b,true);box(3.6,.1,2.4,0xdff4d8,0,1.2,0,b);[-.9,.6].forEach((x,i)=>{box(1.3,.2,1.8,0xd8a868,x,1.35,0,b,true);box(1.4,.1,1.9,0x7ac05a,x,1.5,0,b);box(1.3,.12,1.8,0xf2d060,x,1.6,0,b);box(1.3,.2,1.8,0xd8a868,x,1.78,0,b,true)});for(let i=0;i<3;i++)cyl(.3,.1,0xd8f0b0,1.6,1.3+i*.1,-.7+i*.5,b);const d=grp(0,1.2,-1.4,b);d.rotation.x=-.45;box(4,2.4,.2,0x348f48,0,1.2,0,d,true);box(3.6,2,.06,0xdff4d8,0,1.2,.1,d);box(4.04,.3,.22,0xf7cc2e,0,1.7,0,d);R.kasten(-8,5,4.2,3,.6);
   const a=grp(7.4,0,6.4,g);sph(1.5,0xd8302a,0,1.4,0,a,1,.95,1).castShadow=true;cyl(.1,.8,0x5a3a22,.05,3,0,a).rotation.z=-.2;sph(.5,0x4a9a3a,.55,3.2,0,a,1.2,.2,.6);R.k(7.4,6.4,1.5);
   const f=grp(10.2,0,2.6,g);cyl(1,4,0x2f8fd8,0,2,0,f,true);cyl(1.04,.5,0xfaf8f0,0,2.6,0,f);cyl(.7,.6,0x2a5aa8,0,4.3,0,f,true);cyl(.3,.7,0xf2902a,0,4.9,0,f,true);sph(.3,0xfaf8f0,0,2.6,.9,f,1,1,.3);R.k(10.2,2.6,1.2);
   llStift(g,-10.8,-.4,4.4,.4,0xf2902a);R.k(-10.8,-.4,.6);llStift(g,-11.2,1.2,3.4,.4,0x7a55c8);R.k(-11.2,1.2,.6);llGummi(g,4.6,9.6,.9,.4);R.k(4.6,9.6,1.2)}
  /* Kinder spielen und warten, Erzieherin, Eichhörnchen am Apfel */
  [[3.4,3.6,-2.4,4,{s:1,ruck:LLF[1]}],[4.6,4.4,-2.2,9,{s:1}],[-4.6,7.8,2.6,12,{}]].forEach((p,i)=>{const m=euR(R,p[0],p[1],p[2],p[3],p[4]);armSchwung(m,'ar',i===2?2:1.4,.35,2.6,i)});euLaeufer(R,[[-3,2],[3,1.6],[3.4,6.4],[-3.2,5.6]],1.9,0,heuteO(14,{s:1,ruck:LLF[5]}));
  {const q=R.P(0,-2);flieger(q[0],q[1],9,12,1,.4,SV[2][0],SV[2][1]);falter(R.P(6,8)[0],R.P(6,8)[1],3,1.7,2,0xf08a2a)}
  [[-9.6,-8.4,1],[9.4,-8.6,1.05],[-11.4,-5.2,.8]].forEach((p,i)=>{const q=R.P(p[0],p[1]);waldBaum(q[0],q[1],[0,5,1][i],p[2])});[[-6.6,9.6],[8.8,8.8],[11.2,-1]].forEach(p=>{const q=R.P(p[0],p[1]);busch(q[0],q[1],.9)});deRand(R,40,11.8,13.6)}

/* ---------- Klassenzimmer im Grünen: Tische im Halbkreis unter Sonnensegeln, Tafel, Globus, Weltkarte, Schulglocke ---------- */
function ortKlassenzimmer(){const R=rahmen('Klassenzimmer im Grünen'),g=R.g,H=0xb8824a;
  R.sch(0,0,12.8,0x8ec460,.04);R.sch(0,-.6,9.4,0xe0cfa0,.09);for(let i=0;i<34;i++){const a=i*2.4,q=Math.sqrt(i/34)*8.8;R.i('cyl',Math.cos(a)*q,.1,-.6+Math.sin(a)*q,.5,.04,.5,i%2?0xcdb884:0xeadcb4)}
  /* Tafel mit Aufgabe in Bildern, Lehrerpult */
  {const t=grp(0,0,-8.4,g);box(6.4,3.4,.24,0x2f5a48,0,3.1,0,t,true);box(6.8,.26,.36,H,0,4.9,0,t,true);box(6.8,.26,.36,H,0,1.3,0,t,true);[-1,1].forEach(s=>{box(.26,5,.36,H,s*3.35,2.5,0,t,true)});box(6.4,.1,.6,H,0,1.44,.34,t);[['S',-2.7],['o',-2.02],['n',-1.4],['n',-.8],['e',-.18]].forEach(q=>llZeichen(t,q[0],q[1],3.5,.14,1.1,.05,AN_W,0,.06));{const b=grp(1.9,3.9,.15,t);b.scale.set(.75,.75,1);AN_BILD.sonne(b,.1)}for(let i=0;i<5;i++){const b=grp(-2.2+i*.62,2.1,.15,t);anStrich(b,anKreis(0,0,.2,8),.07,[0xf28a7a,0x9ad4f4][i>2?1:0])}llZeichen(t,'5',1.5,1.75,.14,.85,.05,0xf7dc6a,0,.07);box(6.2,.24,.1,dk(H,.85),0,2.2,-.18,t);box(6.2,.24,.1,dk(H,.85),0,4,-.18,t);R.kasten(0,-8.4,7,1,0);
   tischL(g,4.4,-5.6,2.6,1.2,H,-.35);R.kasten(4.4,-5.6,2.7,1.3,-.35);llBuch(g,4,1.06,-5.5,.8,.6,.2,0xe0453a,.2);llBuch(g,4,1.26,-5.5,.7,.55,.16,0x2f8fd8,-.1);{const a=grp(5.1,1.06,-5.4,g);sph(.2,0xd8302a,0,.2,0,a);cyl(.02,.14,0x5a3a22,0,.42,0,a)}}
  {const l=euR(R,-4.3,-6.2,.5,0,{j:0x2a8a8a,hr:0x9a948a});armSchwung(l,'ar',1.9,.3,1.3,0);l.al.rotation.x=-.7;const b=grp(0,-.75,.25,l.al);box(.6,.06,.45,0x7a55c8,0,0,0,b)}
  /* Riesen-Globus dreht sich */
  {const w=grp(-7.6,0,-5.4,g);cyl(1.1,.3,0x7a4a2a,0,.15,0,w,true);cyl(.16,1.2,0x7a4a2a,0,.8,0,w);const bo=new THREE.Mesh(new THREE.TorusGeometry(1.75,.1,5,16,Math.PI*1.1),mat(0xd8b040));bo.position.y=2.9;bo.rotation.z=-1.9;w.add(bo);const k=grp(0,2.9,0,w);k.rotation.z=.4;const e=grp(0,0,0,k);sph(1.55,0x3a8ad0,0,0,0,e,1,1,1).castShadow=true;[[.3,.5,1.25,.9,.7],[1.3,-.2,.4,.6,.9],[-.6,.4,-1.2,1,.7],[-1.2,-.3,.5,.6,.8],[.2,-.7,-1.1,.7,.5],[-.5,-.6,1.05,.6,.55]].forEach((p,i)=>sph(.6,[0x5aa84a,0x8ab84a,0xd8b868][i%3],p[0]*.88,p[1]*.88,p[2]*.88,e,p[3],p[4],.6+.1*i%2));sph(.5,0xf6f8fa,0,1.32,0,e,1,.5,1);sph(.5,0xf6f8fa,0,-1.32,0,e,1,.5,1);bewegt(e,t=>{e.rotation.y=t*.5});R.k(-7.6,-5.4,1.5);const m=euR(R,-5.8,-3.6,-2.4,10,{s:1});armSchwung(m,'ar',1.6,.2,2,0)}
  /* Weltkarte auf Ständer */
  {const w=grp(8,0,-3.2,g);w.rotation.y=-.9;[-1.9,1.9].forEach(x=>box(.14,3.6,.14,H,x,1.8,0,w,true));box(3.8,2.3,.1,0x8ac8ea,0,2.4,0,w,true);box(4,.16,.2,H,0,3.6,0,w);box(4,.16,.2,H,0,1.2,0,w);[[-1.2,.5,.5,.4],[-1,-.3,.3,.5],[.1,.5,.35,.3],[.15,-.2,.36,.55],[1,.45,.75,.45],[1.3,-.5,.36,.25]].forEach((p,i)=>{const s=sph(1,[0xe0453a,0xf2902a,0x7a55c8,0xf7cc2e,0x3fae55,0xec6aa8][i],p[0],2.4+p[1],.06,w,p[2],p[3],.05)});R.kasten(8,-3.2,4.2,.6,-.9)}
  /* Tische mit Kindern im Halbkreis, Blick zur Tafel */
  let i0=0;[[-5.4,-.6,.55],[-3.6,2.8,.3],[3.6,2.8,-.3],[5.4,-.6,-.55],[-7.4,3.6,.6],[7.4,3.6,-.6]].forEach((p,n)=>{const q=grp(p[0],0,p[1],g);q.rotation.y=p[2]+Math.PI;const F=LLF[(n*3)%8];box(2.8,.12,1.1,H,0,1.02,.95,q,true);box(2.7,.22,.9,F,0,.86,.95,q);[-1.2,1.2].forEach(x=>[.5,1.38].forEach(z=>box(.1,1,.1,0x6a7480,x,.5,z,q)));llLinealbank(q,0,-.1,0,2.6);
    [-.65,.65].forEach((x,j)=>{const m=euFig(x,-.1,0,heuteO(i0*2+3,{sitzt:1,y:.67,s:1}),q);if((n+j)%3===0)armSchwung(m,'ar',2.8,.18,5,n);else{m.ar.rotation.x=-1.1;m.al.rotation.x=-1.1}box(.6,.03,.45,[0xfdfcf6,0xfaf0d8][j],x,1.1,.95,q);if(j)llStift(q,x+.45,.9,.5,.03,LLF[(n+3)%8],{liegt:1,y:1.09});i0++});{const r=grp(1.7,0,.2,q);box(.7,.85,.42,LLF[(n*5+2)%8],0,.43,0,r,true);box(.74,.4,.46,dk(LLF[(n*5+2)%8],.75),0,.7,.02,r);box(.6,.07,.48,0xf7cc2e,0,.5,.02,r)}R.kasten(p[0]-Math.sin(p[2])*.45,p[1]-Math.cos(p[2])*.45,3,2.2,p[2])});
  /* Sonnensegel an Riesenstiften */
  [[-5.8,.6,0xf7cc2e,0],[5.8,.6,0xec6aa8,1]].forEach((p,k)=>{const E=[[-4.2,-4.4],[2.6,-3.4],[3.2,4.8],[-4.4,4.4]].map((e,i)=>[p[0]+e[0]*(k?-1:1),[5.4,6.4,5.2,6.2][i],p[1]+e[1]]);const q=grp(0,0,0,g);llPapier(q,'segel'+k,[[E[0],E[1],E[2]],[E[0],E[2],E[3]]],p[2]);E.forEach((e,i)=>{if(Math.abs(e[0])<1.8)return;if(k===1&&i===1||k===0&&i===1){}llStift(g,e[0],e[2],e[1]+.5,.2,LLF[(i*2+k)%8]);R.k(e[0],e[2],.35)})});
  /* Schulglocke läutet am Bogen neben dem Eingang, Kind zieht am Seil */
  {const b=grp(-5.2,0,8.6,g);b.rotation.y=.4;[-1,1].forEach(s=>llStift(b,s*1.3,0,4.6,.24,s<0?0xe0453a:0x2f8fd8));box(3,.24,.4,H,0,3.9,0,b,true);const k=grp(0,3.75,0,b);cone(.62,.9,0xe0b030,0,-.6,0,k,true);cyl(.66,.14,0xc89a20,0,-1.05,0,k);sph(.16,0x8a6a1a,0,-1.16,0,k);bewegt(k,t=>{k.rotation.z=Math.sin(t*3)*.4});cyl(.03,1.7,0xe8d8b0,.1,1.9,.1,b);R.k(-6.4,9.1,.4);R.k(-4,8.1,.4);const m=euR(R,-5.2,9.6,Math.PI+.4,5,{s:1});armSchwung(m,'ar',2.4,.35,3,0)}
  /* Hochbeet mit Kresse und Sonnenblumen, Vogelhaus, Hase, Fundkiste */
  {const p=R.P(9.2,6.4);const b=grp(9.2,0,6.4,g);b.rotation.y=-.7;box(3.4,.9,1.4,H,0,.45,0,b,true);box(3.2,.1,1.2,0x5a3c26,0,.9,0,b);for(let i=0;i<14;i++)sph(.16,i%3?0x5aa84a:LLF[i%8],-1.4+(i%7)*.46,1.05,i>6?.3:-.3,b,1,1.2,1);R.kasten(9.2,6.4,3.6,1.6,-.7);[[10.6,3],[11.2,4],[10.4,1.6]].forEach(q=>{const w=R.P(q[0],q[1]);sonnenblume(w[0],w[1],2.6)});const m=euR(R,7.4,7.8,2,7,{schuerze:1});armSchwung(m,'ar',1.2,.25,2,1);const k=grp(0,-.85,.2,m.ar);cyl(.2,.36,0x3fae55,0,0,.1,k);deStab(k,[0,0,.2],[0,.16,.6],.05,0x3fae55)}
  {const h=haseM(g);h.position.set(6,0,9.6);h.rotation.y=2.4;h.scale.setScalar(1.2);leben(h);R.k(6,9.6,.5);const q=R.P(-10.8,1.4);nistkasten(q[0],q[1],3.4,R.ry+1.2)}
  llKlotz(g,-10,0,-1.6,1.2,'M',LLF[4],.4);R.k(-10,-1.6,.9);llKlotz(g,-10.4,0,-3,1,'k',LLF[0],-.2);R.k(-10.4,-3,.8);
  {const q=R.P(0,0);llFliegt(q[0],q[1],7,7.4,0,.55,1.1);llFliegt(q[0],q[1],9,8.6,3,.45,1,0xa8dcf4);flieger(q[0],q[1],8,10,2,.4,SV[4][0],SV[4][1])}
  [[-9.8,-8.2,0,1],[9.6,-8,5,1],[-11.4,5.4,3,.85],[4.4,-11,1,.9],[-4.8,-10.8,0,.9]].forEach(p=>{const q=R.P(p[0],p[1]);waldBaum(q[0],q[1],p[2],p[3])});[[-8.8,7.4],[10.8,-5.2]].forEach(p=>{const q=R.P(p[0],p[1]);rosenbusch(q[0],q[1],.9)});deRand(R,40,11.8,13.6)}
function etappeAN(){[ortTafelplatz,ortBuntstiftwald,ortSchulranzen,ortKlassenzimmer].forEach(f=>{try{f()}catch(e){console.error('Fehler in '+f.name+':',e)}})}
/* ---------- Teil bd.js ---------- */
/* ==================== Gebiet Buchstabendorf (6 Orte, Kürzel bd) ==================== */
/* Lokale Koordinaten je Ort: +z zeigt zum Stichweg (Eingang). Der Streifen |x|<2.5 vom Eingang bis etwa zur Mitte bleibt frei. */
const bdBr=w=>w.split('').reduce((p,c)=>p+llBreite(c)+.02,0);
/* Tafel mit Wort oder Silbe, vorn und hinten richtig herum lesbar; h = Schrifthöhe, Unterkante auf y; punkt: hinten nur ein Punkt (sonst stünden die Silben von hinten in falscher Reihenfolge) */
function bdTafel(par,wort,x,y,z,h,col,rot,hell,punkt){const g=grp(x,y,z,par);g.rotation.y=rot||0;const w=(bdBr(wort)+.35)*h;box(w+.16,h*1.4+.16,.1,col,0,h*.7,0,g,true);box(w,h*1.4,.14,hell||0xfdf8e8,0,h*.7,0,g);[0,Math.PI].forEach(a=>{const q=grp(0,0,0,g);q.rotation.y=a;if(a&&punkt){const d=cyl(h*.36,.06,col,0,h*.7,.08,q);d.rotation.x=Math.PI/2}else llWort(q,wort,0,h*.2,.09,h,.05,col,0,.09)});return g}
/* beide Hände klatschen vor dem Körper */
function bdKlatsch(m,v,ph){[[m.al,1],[m.ar,-1]].forEach(q=>bewegt(q[0],t=>{const k=Math.pow(Math.abs(Math.sin(t*v+(ph||0))),.6);q[0].rotation.x=-1.35;q[0].rotation.z=q[1]*(.62-.6*k)}))}
/* Tür mit Rahmen, Fensterchen und Knauf (Unterkante y, Vorderseite +z) */
function bdTuer(g,x,y,z,w,h,col){box(w+.28,h+.14,.1,0xfaf6ea,x,y+h/2+.07,z,g);box(w,h,.16,col,x,y+h/2,z+.02,g,true);box(w*.56,h*.24,.06,0xbfe4f4,x,y+h*.72,z+.1,g);box(w*.62,h*.3,.05,dk(col,.82),x,y+h*.28,z+.1,g);sph(.07,0xf2c230,x+w*.36,y+h*.48,z+.14,g)}
/* Fenster mit Kreuz, Fensterbank und wahlweise Blumenkasten */
function bdFenster(g,x,y,z,w,h,blu){box(w+.26,h+.26,.1,0xfaf6ea,x,y,z,g);box(w,h,.12,0x9ad4ee,x,y,z+.02,g);box(.07,h,.06,0xfaf6ea,x,y,z+.09,g);box(w,.07,.06,0xfaf6ea,x,y,z+.09,g);if(blu!=null){box(w+.3,.28,.36,0x9a5a30,x,y-h/2-.2,z+.22,g);for(let i=0;i<5;i++)sph(.14,i%2?LLF[blu]:0x4aa040,x-w/2+.1+i*(w-.2)/4,y-h/2+.02,z+.24,g)}}
/* Dampf: weiße Wolken steigen auf (größer als rauch) */
function bdDampf(par,x,y,z,s,ph){const g=grp(x,y,z,par),P=[0,1,2].map(()=>sph(.5,0xfafafa,0,0,0,g));bewegt(g,t=>{P.forEach((p,i)=>{const f=(t*.26+i/3+ph)%1;p.position.set(Math.sin(f*5+i)*.35*s,f*3.2*s,0);p.scale.setScalar((.16+Math.sin(f*Math.PI)*.42)*s)})});return g}
/* Holzpfosten-Podest (Oberkante y) */
function bdPodest(g,x,z,w,d,y,col){box(w,.2,d,col||0xb8824a,x,y-.1,z,g,true);[-1,1].forEach(a=>[-1,1].forEach(b=>box(.22,y-.2,.22,0x7a5230,x+a*(w/2-.2),(y-.2)/2,z+b*(d/2-.2),g,true)))}

/* ---------- Vorgarten-Dinge der ABC-Häuser ---------- */
const BD_DING={
 apfel:g=>{sph(1,0xd8302a,0,.92,0,g,1,.94,1).castShadow=true;cyl(.07,.6,0x5a3a22,.04,2,0,g).rotation.z=-.2;sph(.36,0x4a9a3a,.42,2.1,0,g,1.2,.2,.6)},
 ananas:g=>{sph(.7,0xe8a830,0,.95,0,g,1,1.35,1).castShadow=true;for(let i=0;i<14;i++){const a=i*2.4,y=.3+i*.095,r=.7*Math.sqrt(Math.max(.1,1-Math.pow((y-.95)/.95,2)));sph(.1,0xb87820,Math.cos(a)*r,y,Math.sin(a)*r,g)}for(let i=0;i<6;i++){const a=i*1.047,c=cone(.14,.9,0x3f9a46,Math.cos(a)*.22,2.2,Math.sin(a)*.22,g);c.rotation.set(Math.sin(a)*.4,0,-Math.cos(a)*.4)}cone(.16,1.1,0x56b050,0,2.35,0,g)},
 ball:g=>{sph(.8,0xe0453a,0,0,0,g).castShadow=true;[0,1.05,2.1].forEach(a=>{const r=new THREE.Mesh(new THREE.TorusGeometry(.79,.06,5,18),mat(0xfaf8f0));r.rotation.y=a;g.add(r)})},
 birne:g=>{sph(.72,0xb8cc3a,0,.7,0,g).castShadow=true;sph(.44,0xc4d648,0,1.4,0,g,1,1.2,1);cyl(.06,.5,0x5a3a22,.05,2.05,0,g).rotation.z=-.25;sph(.26,0x4a9a3a,.36,2.1,0,g,1.2,.2,.6)},
 banane:g=>{for(let i=0;i<8;i++){const a=-2.7+i*.31;sph(i===0||i===7?.16:.27,i===0||i===7?0x6a4a22:0xf7d030,Math.cos(a)*1.25,1.45+Math.sin(a)*1.25,0,g,1.15,1.1,.95)}},
 computer:g=>{box(2.6,.14,1.3,0xb8824a,0,1,0,g,true);[-1.1,1.1].forEach(x=>box(.14,.95,1.1,0x7a5230,x,.5,0,g));box(1.7,1.15,.14,0x3a4450,0,1.85,-.3,g,true);box(1.5,.95,.04,0x9ad4f4,0,1.85,-.21,g);box(.18,.3,.18,0x3a4450,0,1.2,-.32,g);box(.7,.06,.4,0x3a4450,0,1.1,-.3,g);box(1.2,.06,.42,0xe8ecf0,-.1,1.1,.3,g);for(let i=0;i<12;i++)box(.14,.04,.1,0x6a7480,-.6+(i%6)*.2,1.14,.22+(i>5?.16:0),g);sph(.12,0xe8ecf0,.8,1.1,.3,g,1,.5,1.3);llZeichen(g,'C',0,1.5,-.18,.7,.04,0xe0453a,0,.1)},
 dose:g=>{bwRund(g,.75,1.9,0xc4ccd4,0,.95,0,true);bwRund(g,.77,1.3,0x2f8fd8,0,.95,0);[.1,1.82].forEach(y=>bwRund(g,.8,.1,0x9aa4ae,0,y,0));bwRund(g,.66,.04,0xe8ecf0,0,1.91,0);const q=grp(0,0,0,g);llZeichen(q,'D',0,.55,.76,.8,.08,0xfaf8f0,0,.1)},
 dino:g=>{const c=0x58b060,d=0x8ad080;sph(.9,c,0,1.35,0,g,1.35,.95,.95).castShadow=true;sph(.7,d,.1,1.1,0,g,1.3,.8,.85);[[-.7,-.45],[-.7,.45],[.7,-.45],[.7,.45]].forEach(p=>{cyl(.25,1,c,p[0],.5,p[1],g,true);sph(.28,c,p[0]+.08,.12,p[1],g,1.2,.45,1)});for(let i=0;i<5;i++)sph(.4-i*.045,c,1+i*.2,1.8+i*.4,0,g);const k=grp(1.95,3.75,0,g);sph(.42,c,.12,0,0,k,1.3,.95,.95);[-1,1].forEach(s=>{sph(.1,0xffffff,.28,.2,s*.28,k);sph(.055,0x1a1a1a,.34,.21,s*.34,k);sph(.04,0x2a6a34,.62,.06,s*.12,k)});for(let i=0;i<5;i++)sph(.5-i*.09,c,-1.1-i*.38,1.2-i*.17,0,g);for(let i=0;i<5;i++)cone(.16,.4,0xf2902a,-1+i*.45,2.05+(i===2?.18:i%4?.1:-.05),0,g);bewegt(k,t=>{k.rotation.z=Math.sin(t*1.3)*.15})},
 elefant:g=>{const c=0x9aa6b4;sph(1,c,-.2,1.6,0,g,1.35,1.05,1.05).castShadow=true;[[-1,-.5],[-1,.5],[.55,-.5],[.55,.5]].forEach(p=>{cyl(.3,1.2,c,p[0],.6,p[1],g,true);cyl(.32,.14,0xe8e4d8,p[0],.07,p[1],g)});const k=grp(1.25,2.3,0,g);sph(.72,c,0,0,0,k).castShadow=true;[-1,1].forEach(s=>{const o=grp(-.15,.1,s*.62,k);sph(.6,dk(c,.92),0,0,s*.3,o,.25,1.1,1);sph(.42,0xf0b8b8,.08,0,s*.3,o,.25,1.05,.95);bewegt(o,t=>{o.rotation.y=s*(.35+Math.sin(t*2)*.2)});sph(.09,0x1a1a1a,.6,.16,s*.3,k);cone(.07,.5,0xfaf6e8,.62,-.42,s*.28,k).rotation.z=-2.2});for(let i=0;i<6;i++)sph(.26-i*.02,c,.68+i*.1+(i>3?.1*(i-3):0),-.25-i*.26+(i>3?.14*(i-3):0),0,k);cyl(.04,.9,c,-1.6,1.5,0,g).rotation.z=-.35;sph(.1,0x5a6470,-1.78,1.05,0,g)},
 erdbeere:g=>{sph(.8,0xe02a3a,0,1.1,0,g,1,.85,1).castShadow=true;cone(.78,1.1,0xe02a3a,0,.5,0,g,true).rotation.x=Math.PI;for(let i=0;i<12;i++){const a=i*2.4,y=.6+(i%4)*.25,r=.5+(i%4)*.09;sph(.05,0xf7dc6a,Math.cos(a)*r,y,Math.sin(a)*r,g)}for(let i=0;i<6;i++){const a=i*1.047;sph(.3,0x3f9a46,Math.cos(a)*.35,1.75,Math.sin(a)*.35,g,1.2,.25,.7).rotation.y=-a}cyl(.06,.4,0x4a8a3a,0,1.95,0,g)}};
/* gefüllte Umrisse der Buchstabenhäuser (x mittig, Höhe 1, Tiefe 1) */
LL_Z.bdA=[.8,[[.06,.08],[.4,.92],[.74,.08]],[[.2,.47],[.6,.47]]];
const BD_UMRISS={A:[[-.42,0],[.42,0],[.1,1],[-.1,1]],
 B:[[-.34,-.02],[.04,-.02]].concat(LL_B(.03,.3,.31,.31,-80,62),LL_B(-.01,.72,.28,.28,-22,90),[[-.34,1]]),
 C:LL_B(.04,.5,.41,.5,46,314),
 D:[[-.36,-.01]].concat(LL_B(-.07,.5,.43,.5,-90,90),[[-.36,1]]),
 E:[[-.3,-.01],[.24,-.01],[.24,1.01],[-.3,1.01]]};
function bdHaus(R,x,z,rot,ch,h,wand,farbe){const g=grp(x,0,z,R.g);g.rotation.y=rot;box(5.9,.5,4,0xb8ac98,0,.25,0,g,true);for(let i=0;i<7;i++)box(.7,.3,.06,0xa09480,-2.5+i*.84,.26,2.01,g);
  mesh(bwGeo('bdHaus'+ch,()=>{const s=new THREE.Shape();BD_UMRISS[ch].forEach((p,i)=>i?s.lineTo(p[0],p[1]):s.moveTo(p[0],p[1]));const e=new THREE.ExtrudeGeometry(s,{depth:1,bevelEnabled:false});e.translate(0,0,-.5);return e}),wand,0,.35,0,h,h,3.3,g,true);
  llZeichen(g,ch==='A'?'bdA':ch,0,.35,1.3,h,1.5,farbe,0,.1);R.kasten(x,z,5.9,4.1,rot);return g}

/* ---------- ABC-Häuser: fünf Häuser in Buchstabenform A bis E, in den Vorgärten Dinge mit demselben Anfangsbuchstaben ---------- */
function ortAbcHaeuser(){const R=rahmen('ABC-Häuser'),g=R.g;
  R.sch(0,0,13.8,0xd8c8a0,.04);R.sch(0,1.6,5.8,0xe8dcc0,.09);for(let i=0;i<26;i++){const a=i/26*6.283;R.i('box',Math.cos(a)*5.5,.1,1.6+Math.sin(a)*5.5,1.1,.05,.55,LLF[i%8],-a+Math.PI/2)}for(let i=0;i<46;i++){const a=i*2.4,q=Math.sqrt(i/46)*4.9;R.i('box',Math.cos(a)*q,.1,1.6+Math.sin(a)*q,.6,.03,.45,i%2?0xd4c4a0:0xf2e8d0,a)}
  const L=[['A',-10,-1.4,.85,8.4,0xfbe3d8,0xe0453a],['B',-6.3,-7.7,.45,7.6,0xe2effa,0x2f8fd8],['C',0,-10.3,0,7.6,0xfdf2cc,0xf2902a],['D',6.3,-7.7,-.42,7.6,0xf0fae8,0x4cc864],['E',10,-1.4,-.75,7.6,0xf8f2ff,0x9a78ec]];
  const H={};L.forEach((p,k)=>{const h=bdHaus(R,p[1],p[2],p[3],p[0],p[4],p[5],p[6]),c=Math.cos(p[3]),s=Math.sin(p[3]);H[p[0]]=h;h.P=(a,b)=>[p[1]+a*c+b*s,p[2]-a*s+b*c];
    /* Vorgarten: Rasen, niedriger Zaun, Blumen */
    box(5.4,.06,3.5,0x7fc050,0,.085,3.85,h);box(1.3,.05,3.4,0xe8d8b0,p[0]==='A'||p[0]==='C'?0:-1.75,.13,3.85,h);const tx=p[0]==='A'||p[0]==='C'?0:-1.75;
    for(let i=0;i<14;i++){const a=-2.6+i*.4;if(Math.abs(a-tx)<.95)continue;const q=h.P(a,5.6);R.i('box',q[0],.42,q[1],.16,.84,.08,0xfaf8f0,p[3]);const u=h.P(a,5.2);if(i%2)R.i('blm',u[0],.36,u[1],.17,.14,.17,LLF[(i+k)%8]);R.i('con',u[0],.2,u[1],.09,.4,.09,0x4aa040)}
    [[-2.7,tx-.8],[tx+.8,2.7]].forEach(e=>{const w=e[1]-e[0];if(w<.5)return;[.3,.62].forEach(y=>box(w,.08,.05,0xfaf8f0,(e[0]+e[1])/2,y,5.56,h));const a=h.P(e[0],5.6),b=h.P(e[1],5.6);R.linie(a[0],a[1],b[0],b[1],.1)});
    [-2.7,2.7].forEach(x=>{for(let i=0;i<8;i++){const q=h.P(x,2.3+i*.44);R.i('box',q[0],.42,q[1],.08,.84,.16,0xfaf8f0,p[3])}[.3,.62].forEach(y=>box(.05,.08,3.4,0xfaf8f0,x,y,3.9,h));const a=h.P(x,2),b=h.P(x,5.6);R.linie(a[0],a[1],b[0],b[1],.1)});
    /* Rückseite: Fenster, Regentonne, der Buchstabe als Karte (richtig herum) */
    const u=deHinten(h,0,-1.66);bdFenster(u,-1.1,2.4,0,1.1,1.2,k);bdFenster(u,1.1,2.4,0,1.1,1.2,(k+3)%8);bdFenster(u,0,p[0]==='A'?4.6:5.2,0,1.1,1.1);cyl(.45,1.1,0x7a5230,2.4,1.05,.1,u,true);llKarte(u,p[0],-.02,p[0]==='A'?6:6.15,.08,1.15,p[6],0)});
  const tu=(h,a,b,r)=>{const q=h.P(a,b);R.k(q[0],q[1],r)},setz=(h,art,a,b,s,ry)=>{const d=grp(a,.1,b,h);d.scale.setScalar(s);d.rotation.y=ry||0;BD_DING[art](d);return d};
  /* A: Tür unter dem Querbalken, Apfel, Ameise, Ananas */
  {const h=H.A;bdTuer(h,0,.5,1.68,1.5,2.6,0x2a8a8a);box(1.9,.25,.8,0xc8bca8,0,.12,2.35,h);const f=cyl(.62,.12,0xfaf6ea,0,5.75,1.66,h);f.rotation.x=Math.PI/2;const f2=cyl(.48,.16,0x9ad4ee,0,5.75,1.67,h);f2.rotation.x=Math.PI/2;box(.9,.07,.06,0xfaf6ea,0,5.75,1.78,h);const d=grp(0,8.6,0,h);d.rotation.y=Math.PI/2;deDach(d,0,0,0,3.7,2.5,1.3,0xa83a34,0xfbe3d8);box(.75,2.4,.75,0xb06a4a,1.9,5.9,-.7,h,true);box(.95,.2,.95,0x8a4a34,1.9,7.1,-.7,h);bdDampf(h,1.9,7.2,-.7,.7,.1);
   setz(h,'apfel',-1.75,3.6,1.05);tu(h,-1.75,3.6,1.05);setz(h,'ananas',1.9,4.5,.72);tu(h,1.9,4.5,.6);const q=h.P(1.75,3),P=R.P(q[0],q[1]);const a=ameise(R.g);a.position.set(q[0],.1,q[1]);a.rotation.y=-.5;a.scale.setScalar(.95);leben(a);R.k(q[0],q[1],.7);
   const m=h.P(-1.1,4.9),k=euR(R,m[0],m[1],-1.2,7,{});armSchwung(k,'ar',1.1,.3,1.6,0);const w=grp(0,-.85,.25,k.ar);cyl(.22,.4,0x2f8fd8,0,0,.1,w);deStab(w,[0,0,.25],[0,.18,.7],.05,0x2f8fd8)}
  /* B: Tür im Stamm, Ball, Baum, Birne, Banane */
  {const h=H.B;bdTuer(h,-1.9,.5,2.07,1.1,2.6,0xe0453a);box(1.5,.25,.8,0xc8bca8,-1.9,.12,2.5,h);bdFenster(h,-.02,5.82,1.68,1.2,.95);bdFenster(h,.12,2.65,1.68,1.5,1.05);deDach(h,-1.1,7.95,0,2.9,3.7,1.3,0x2a5a9a,0xe2effa);cyl(.3,1.5,0x9aa4ae,1,8.2,-.6,h,true);cone(.5,.45,0x6a7480,1,9.15,-.6,h);
   const b=grp(1.7,.9,3.1,h);b.scale.setScalar(.9);BD_DING.ball(b);bewegt(b,t=>{b.position.y=.85+Math.abs(Math.sin(t*2.6))*1.3;b.rotation.x=t*1.3});tu(h,1.7,3.1,.8);setz(h,'birne',.1,3.2,.75);tu(h,.1,3.2,.6);setz(h,'banane',1.8,4.9,.6,-.2);tu(h,1.8,4.9,.7);
   const q=h.P(.3,4.6);R.i('cyl',q[0],.9,q[1],.13,1.8,.13,0x7a5230);R.i('sphT',q[0],2.3,q[1],.85,.95,.85,0x4a9a3e);for(let i=0;i<6;i++)R.i('blm',q[0]+Math.cos(i*1.05)*.8,2+(i%3)*.35,q[1]+Math.sin(i*1.05)*.8,.12,.12,.12,0xe0453a);R.k(q[0],q[1],.45);const m=h.P(2.1,6.7),k=euR(R,m[0],m[1],.45+Math.PI,5,{s:1});armSchwung(k,'ar',1.9,.5,2.6,0);armSchwung(k,'al',1.9,.5,2.6,0)}
  /* C: runde Tür im Bauch, Treppe in Buchstabenfarbe, Clown jongliert, Computer */
  {const h=H.C;bdTuer(h,.2,1.72,1.68,1.5,2.5,0x7a3a8a);const o=cyl(.89,.1,0xfaf6ea,.2,4.25,1.67,h);o.rotation.x=Math.PI/2;const o2=cyl(.75,.16,0x7a3a8a,.2,4.25,1.69,h);o2.rotation.x=Math.PI/2;for(let i=0;i<5;i++)box(1.9,.3,.36,dk(0xf2902a,1-i*.04),.2,.25+i*.3,3.55-i*.36,h,true);box(1.9,1.2,1.5,0xd87c20,.2,.6,2.6-.6,h);bdFenster(h,.35,5.65,1.68,1,.8);cyl(1.2,1.2,0xfdf2cc,.1,8.4,0,h,true);cone(1.7,1.9,0xc85a20,.1,9.9,0,h,true);bdFenster(h,.1,8.5,1.16,.6,.6);llWimpel(0,0,0x7a3a8a,2.2,grp(.1,10.6,0,h));tu(h,.2,3.2,1.1);
   const m=h.P(-1.75,3.7),k=euR(R,m[0],m[1],.1,2,{j:0xf7cc2e,h:0x2f8fd8,hr:0xe0453a});sph(.14,0xe0302a,0,-.04,.56,k.kopf);[-1,1].forEach(s=>{[0,.3].forEach(y=>sph(.24,0xe0453a,s*.52,.02+y,-.02,k.kopf))});cyl(.5,.05,0x3fae55,0,.5,0,k.kopf);cyl(.28,.42,0x3fae55,0,.7,0,k.kopf);sph(.1,0xfaf8f0,0,.96,0,k.kopf);[0,1,2].forEach(i=>sph(.08,LLF[i*2],0,1.65-i*.22,.14,k.g));armSchwung(k,'ar',1.3,.25,5,0);armSchwung(k,'al',1.3,.25,5,3.1);const J=grp(m[0]+.05,0,m[1]+.95,g),B=[0,1,2].map(i=>sph(.18,[0xe0453a,0x2f8fd8,0x3fae55][i],0,0,0,J));bewegt(J,t=>{B.forEach((b,i)=>{const a=t*2.6+i*2.094;b.position.set(Math.cos(a)*.62,3.1+Math.sin(a)*1.05,0)})});
   const c=setz(h,'computer',1.75,3.6,.72,-.15);tu(h,1.75,3.6,.85)}
  /* D: Balkon mit winkender Bewohnerin, Dino, Dose, Drachen */
  {const h=H.D;bdTuer(h,-2,.5,2.07,1.1,2.6,0xf2902a);box(1.5,.25,.8,0xc8bca8,-2,.12,2.5,h);bdFenster(h,.2,2.5,1.68,1.5,1.2,0);bdTuer(h,.2,4.1,1.68,1.2,2.2,0x2f8fd8);box(2.6,.16,1.2,0xfaf6ea,.2,4.02,2.5,h,true);for(let i=0;i<8;i++)box(.07,.8,.07,0xfaf6ea,-1.02+i*.35,4.5,3.04,h);box(2.6,.09,.09,0xfaf6ea,.2,4.92,3.04,h);[-1.06,1.46].forEach(x=>box(.09,.09,1.2,0xfaf6ea,x,4.92,2.5,h));const w=euFig(.2,2.55,0,heuteO(6,{s:1,y:4.1}),h);armSchwung(w,'ar',2.6,.4,4,0);const d=grp(-.6,7.9,0,h);d.rotation.y=Math.PI/2;deDach(d,0,0,0,3.7,3.2,1.6,0x2a7a44,0xe4f4dc);box(.65,1.6,.65,0xb06a4a,1.3,8,-.8,h,true);
   setz(h,'dino',1.3,3.5,.72,-.5);tu(h,1.2,3.5,1.2);setz(h,'dose',-.35,4.75,.62);tu(h,-.35,4.75,.6);
   /* Drachen an der Schnur */const m=[4.3,5],k=euR(R,m[0],m[1],2.6,9,{s:1});k.ar.rotation.x=-2.3;const D=grp(0,0,0,g);llPapier(D,'bdDrachen',[[[0,1.1,0],[-.8,.2,0],[.8,.2,0]],[[0,-1.3,0],[-.8,.2,0],[.8,.2,0]]],0xe0453a);box(1.5,.06,.06,0xf7cc2e,0,.2,0,D);box(.06,2.3,.06,0xf7cc2e,0,-.1,0,D);for(let i=0;i<4;i++)box(.3,.12,.05,LLF[i*2+1],Math.sin(i*1.5)*.14,-1.6-i*.35,0,D);const S=cyl(.018,1,0xfaf8f0,0,0,0,g),V=new THREE.Vector3(),O=new THREE.Vector3(0,1,0);bewegt(D,t=>{D.position.set(6.4+Math.sin(t*.7)*1.1,9.2+Math.sin(t*1.1)*.5,3.2);D.rotation.z=Math.sin(t*.7)*.3});S.userData.keep=1;bewegt(S,t=>{const a=[4.55,3.6,4.2],b=[6.4+Math.sin(t*.7)*1.1,9.1+Math.sin(t*1.1)*.5,3.2];V.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]);const l=V.length();S.position.set((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2);S.scale.set(.018,l,.018);S.quaternion.setFromUnitVectors(O,V.normalize())})}
  /* E: Elefant, Ente, Erdbeere */
  {const h=H.E;bdTuer(h,-1.55,.5,2.07,1.1,2.6,0xf7cc2e);box(1.5,.25,.8,0xc8bca8,-1.55,.12,2.5,h);bdFenster(h,.45,2.65,1.68,1.9,.95);bdFenster(h,.45,5.95,1.68,1.9,.95);deDach(h,-.2,8,0,4.3,3.8,1.6,0x5a3a9a,0xeee4fa);box(.7,1.9,.7,0xb06a4a,1.2,9,-.8,h,true);bdDampf(h,1.2,10,-.8,.7,.6);
   setz(h,'elefant',1.45,3.3,.72,-.5);tu(h,1.4,3.3,1.15);setz(h,'erdbeere',-.55,3,.6);tu(h,-.55,3,.55);const q=h.P(.1,4.9);const e=ente(g);e.position.set(q[0],.12,q[1]);e.rotation.y=3.6;e.scale.setScalar(1.05);leben(e);R.k(q[0],q[1],.45)}
  /* Briefträgerin mit Buchstaben-Post geht von Haus zu Haus, Kinder mit Buchstabenklötzen, Briefkästen */
  {const m=euLaeufer(R,[[-3.2,0],[0,-.9],[3.2,0],[3.4,3.6],[0,5.4],[-3.4,3.6]],1.5,0,heuteO(3,{j:0xf7cc2e,h:0x2a3a5a,st:'cap',s:1.3}));box(.5,.5,.24,0x2a5aa8,.42,1.05,0,m.g);box(.62,.05,.42,0xfdfcf6,0,-.72,.26,m.al);m.al.rotation.x=-1.1}
  llKlotz(g,-8.2,0,5.6,1.5,'F',LLF[0],.3);llKlotz(g,-6.6,0,6.6,1.5,'G',LLF[4],-.2);llKlotz(g,-7.5,1.5,6,1.4,'H',LLF[3],.1);R.k(-8.2,5.6,1);R.k(-6.6,6.6,1);{const a=R.P(-4.7,11.3),b=R.P(4.7,11.3);llBeet(a[0],a[1],'A',2.8,0,0);llBeet(b[0],b[1],'Z',2.8,0,4)}
  {const a=euR(R,-9.6,7.4,1.9,1,{s:1});armSchwung(a,'ar',1.7,.35,2.2,0);const b=euR(R,-6.6,9,2.9,11,{s:1});b.ar.rotation.x=-1.4;b.al.rotation.x=-1.4;llKlotz(b.g,0,1.05,.95,.7,'I',LLF[1],0);euR(R,-4.2,7,-1.7,12,{s:1,ruck:LLF[7]})}
  {[[0xe0453a,0],[0x2f8fd8,1],[0xf2902a,2],[0x3fae55,3],[0x7a55c8,4]].forEach((c,i)=>{const b=grp(5.2+i*.95,0,8.8-i*.75,g);b.rotation.y=-.5;cyl(.07,1.3,0x7a5230,0,.65,0,b);box(.7,.6,.5,c[0],0,1.55,0,b,true);const r=cyl(.35,.5,c[0],0,1.84,0,b,true);r.rotation.x=Math.PI/2;box(.44,.07,.03,0x2a2a2e,0,1.8,.26,b);llZeichen(b,'ABCDE'[i],0,1.28,.26,.42,.04,0xfaf8f0,0,.1)});R.linie(5.2,8.8,9,5.8,.35);const q=R.P(8.6,8.6);llLinealbank(g,8.4,8.4,-2.4,2.8);R.kasten(8.4,8.4,2.8,.9,-2.4);euFig(8.4,8.4,-2.4,heuteO(0,{sitzt:1,y:.67,hr:0xc8c4bc}),g)}
  {const q=R.P(0,-2);flieger(q[0],q[1],8,11.5,0,.4,SV[0][0],SV[0][1]);falter(R.P(-3,3)[0],R.P(-3,3)[1],2.6,1.8,0,0xf6d030);falter(R.P(4,1)[0],R.P(4,1)[1],2,1.6,2,0xec6aa8)}
  [[-11.6,4.6],[11.8,4.4],[-3.4,-12.4],[3.4,-12.4]].forEach(p=>{const q=R.P(p[0],p[1]);busch(q[0],q[1],.9)});
  deRand(R,44,12.6,14.6)}

/* ---------- Silbenbahnhof: Zug mit To-ma-te fährt im Kreis, Bahnhof mit laufender Uhr, Klatsch-Bühne, Güterwagen Ba-na-ne ---------- */
/* Wagen (schaut nach +x, Mitte am Boden); die Silbe steht auf der Außenseite (-z), dort von links nach rechts lesbar; o.vorn: Silbe auf +z */
function bdWagen(par,silbe,col,ladung,o){o=o||{};const g=grp(0,0,0,par);box(2.7,.22,1.5,0x3a4450,0,.72,0,g,true);[-.85,.85].forEach(x=>[-1,1].forEach(s=>{const r=bwRund(g,.36,.16,0x2a2a2e,x,.42,s*.72,true);r.rotation.x=Math.PI/2;const n=cyl(.14,.2,0xc4ccd4,x,.42,s*.74,g);n.rotation.x=Math.PI/2}));[-1.5,1.5].forEach(x=>cyl(.06,.4,0x2a2a2e,x,.7,0,g).rotation.z=Math.PI/2);
  box(2.7,1.5,.12,col,0,1.55,-.72,g,true);box(2.7,1.5,.12,col,0,1.55,.72,g,true);[-1,1].forEach(s=>box(.12,1.5,1.4,dk(col,.85),s*1.3,1.55,0,g,true));
  const seite=(r)=>{const q=grp(0,0,0,g);q.rotation.y=r;return q};const S=seite(o.vorn?0:Math.PI),T=seite(o.vorn?Math.PI:0);
  if(silbe){box(2.3,1.24,.06,0xfdf8e8,0,1.55,.79,S);llWort(S,silbe,0,1.08,.84,1.15,.06,dk(col,.72),0,.095);if(o.hinten)llWort(T,silbe,0,1.08,.84,1.15,.06,0xfdf8e8,0,.095)}
  if(ladung)ladung(g,T);return g}
function bdTomate(p,x,y,z,s){sph(s,0xe03a2a,x,y,z,p,1,.84,1).castShadow=true;for(let i=0;i<5;i++){const a=i*1.257;sph(s*.36,0x3f9a46,x+Math.cos(a)*s*.32,y+s*.8,z+Math.sin(a)*s*.32,p,1.3,.22,.5).rotation.y=-a}cyl(s*.08,s*.35,0x3a7a3a,x,y+s*.95,z,p)}
function bdBanane(p,x,y,z,s,r){const g=grp(x,y,z,p);g.rotation.y=r||0;g.scale.setScalar(s);for(let i=0;i<6;i++){const a=-2.5+i*.38;sph(i===0||i===5?.1:.2,i===5?0x8a6a2a:0xf7d030,Math.cos(a)*.8,.8+Math.sin(a)*.8,0,g,1.25,1.05,.95)}}
function ortSilbenbahnhof(){const R=rahmen('Silbenbahnhof mit Silbenzug'),g=R.g,ZI=0xb8604a;
  R.sch(0,0,14.8,0xb8d890,.04);
  /* Gleis: gerundetes Rechteck; vorn fährt der Zug nach links (-x), so liest man außen To-ma-te */
  const CZ=-.9,GL=Array.from({length:72},(_,i)=>{const a=i/72*6.283,c=Math.cos(a),s=Math.sin(a),k=Math.pow(Math.pow(Math.abs(c),3)+Math.pow(Math.abs(s),3),-1/3);return[c*k*10.6,CZ+s*k*5.5]}),B0=bahn(GL);
  {const n=Math.round(B0.L/.62);for(let i=0;i<n;i++){const p=B0.at(i*B0.L/n),w=Math.atan2(-p[3],p[2]),l=Math.hypot(p[2],p[3]);R.i('box',p[0],.075,p[1],.95,.06,2.3,0xa89c88,w);R.i('box',p[0],.12,p[1],.26,.1,1.7,0x7a5230,w);[-.55,.55].forEach(s=>R.i('box',p[0]-p[3]/l*s,.22,p[1]+p[2]/l*s,.7,.1,.09,0x8a949e,w))}}
  const WE=bahn(GL.map(p=>R.P(p[0],p[1]))),V=2.1;
  /* Lok (Schornstein vorn, Führerstand hinten) mit Lokführerin */
  {const l=grp(0,0,0,scene),K=0x2a7a8a;box(3.1,.24,1.5,0xe0453a,0,.74,0,l,true);const k=bwRund(l,.62,1.9,K,.45,1.5,0,true);k.rotation.z=Math.PI/2;[-.3,.5,1.2].forEach(x=>{const r=bwRund(l,.65,.1,0xf2c230,x,1.5,0);r.rotation.z=Math.PI/2});const f=cyl(.5,.08,0x3a4450,1.44,1.5,0,l);f.rotation.z=Math.PI/2;cyl(.17,.9,0x3a4450,1,2.45,0,l,true);cyl(.28,.2,0x3a4450,1,2.95,0,l);sph(.26,0xf2c230,.2,2.1,0,l);const la=new THREE.Mesh(gSph,new THREE.MeshBasicMaterial({color:0xfff0b8}));la.position.set(1.5,1.95,0);la.scale.setScalar(.18);l.add(la);
   box(1.2,.9,1.5,0xe0453a,-.95,1.3,0,l,true);[[-1.48,-.68],[-1.48,.68],[-.42,-.68],[-.42,.68]].forEach(p=>box(.12,1.7,.12,0xe0453a,p[0],2.5,p[1],l));box(1.5,.16,1.8,0x2a3a4a,-.95,3.4,0,l,true);[-.75,.1,.95].forEach(x=>[-1,1].forEach(s=>{const r=bwRund(l,.42,.16,0x2a2a2e,x,.46,s*.74,true);r.rotation.x=Math.PI/2;const n=bwRund(l,.28,.18,0xe0453a,x,.46,s*.75);n.rotation.x=Math.PI/2}));const m=euFig(-.95,0,Math.PI/2,heuteO(5,{s:1,y:.95,j:0x2a5aa8,st:'cap'}),l);m.ar.rotation.x=-1.3;box(.5,.3,1.5,0xe0453a,1.5,.5,0,l);
   const P=[0,1,2,3].map(()=>sph(.5,0xf6f6f6,0,0,0,l));l.userData.anim=t=>{P.forEach((p,i)=>{const u=(t*.5+i*.25)%1;p.position.set(1-u*2.6,3.2+u*2.2,0);p.scale.setScalar(.14+u*.4)})};P.forEach(p=>{p.userData.frei=1});fahren(l,WE,V,0)}
  const bild=(g2,T)=>{const q=grp(0,1.5,.8,T);const d=cyl(.55,.06,0xfdf8e8,0,0,0,q);d.rotation.x=Math.PI/2;sph(.4,0xe03a2a,0,-.02,.05,q,1,.85,.3);sph(.16,0x3f9a46,0,.32,.1,q,1.6,.4,.4);[[-.6,-.2],[0,.25],[.65,-.15],[.1,-.35]].forEach(p=>bdTomate(g2,p[0],2.2,p[1],.34))};
  ['To','ma','te'].forEach((s,i)=>fahren(bdWagen(scene,s,[0xf2902a,0x3fae55,0x2f8fd8][i],bild),WE,V,-3.35-i*3.05));
  {const w=grp(0,0,0,scene);box(2.7,.22,1.6,0x3a4450,0,.72,0,w,true);[-.85,.85].forEach(x=>[-1,1].forEach(s=>{const r=bwRund(w,.36,.16,0x2a2a2e,x,.42,s*.72,true);r.rotation.x=Math.PI/2}));box(2.7,.3,.1,0xe8c48e,0,.95,-.74,w);box(2.7,.3,.1,0xe8c48e,0,.95,.74,w);bdTomate(w,0,1.85,0,1.1);fahren(w,WE,V,-12.5)}
  /* Bahnhof: Backsteinhaus mit Uhrturm, Bahnsteig mit Dächern */
  {const h=grp(0,0,-11.4,g);box(13,.1,2.6,0xd0c8b8,0,.09,2.4,h);box(13,.04,.2,0xfaf8f0,0,.16,3.5,h);box(11,.5,3.2,0x8a8478,0,.25,0,h,true);box(10.8,4.2,3,ZI,0,2.6,0,h,true);box(11,.26,3.2,0xf2e6cc,0,4.6,0,h);[-5.4,5.4].forEach(x=>{for(let i=0;i<6;i++)[-1.5,1.5].forEach(z=>box(.5,.34,.14,0xf2e6cc,x*.97,.8+i*.68,z,h))});[-1,1].forEach(s=>deDach(h,s*3.5,4.7,0,3.8,3.2,1.7,0x5a6a7a,ZI));
   [-4.4,-2.5,2.5,4.4].forEach((x,i)=>{deFenster(h,x,2.4,1.5,1,1.4);if(i%3===0)return;bdTuer(h,x,.1,1.62,1.2,2.7,0x2a6a5a)});
   const T=grp(0,0,.3,h);box(2.9,8.4,3.1,dk(ZI,1.08),0,4.2,0,T,true);box(3.1,.3,3.3,0xf2e6cc,0,5.2,0,T);box(3.1,.3,3.3,0xf2e6cc,0,8.4,0,T);const p=cone(2.5,2.6,0x5a6a7a,0,9.8,0,T,true);p.rotation.y=.39;sph(.2,0xf2c230,0,11.2,0,T);bdTuer(T,0,.1,1.6,1.6,2.9,0x2a6a5a);deFenster(T,0,4.1,1.55,1,.8);
   /* Uhr vorn und hinten: 12, 3, 6, 9 als Ziffern, Striche dazwischen; Minutenzeiger läuft zwölfmal so schnell wie der Stundenzeiger */
   [0,Math.PI].forEach(r=>{const q=grp(0,6.8,0,T);q.rotation.y=r;const u=grp(0,0,1.6,q);const a=bwRund(u,1.3,.12,0x2a3a4a,0,0,0);a.rotation.x=Math.PI/2;const b=bwRund(u,1.16,.16,0xfdfcf6,0,0,0);b.rotation.x=Math.PI/2;for(let i=1;i<=12;i++){const w=i*Math.PI/6;if(i%3)box(.07,.2,.04,0x2a2a2e,Math.sin(w)*.98,Math.cos(w)*.98,.1,u).rotation.z=-w;else llWort(u,String(i),Math.sin(w)*.84,Math.cos(w)*.84-.19,.1,.38,.04,0x2a2a2e,0,.09)}
    const st=grp(0,0,.15,u),mi=grp(0,0,.19,u);box(.12,.6,.03,0x2a2a2e,0,.24,0,st);box(.08,.92,.03,0xe0453a,0,.38,0,mi);sph(.09,0x2a2a2e,0,0,.2,u);bewegt(mi,t=>{const s=8*60+t*2.5;mi.rotation.z=-s/60*6.283;st.rotation.z=-s/720*6.283});st.userData.keep=1});
   [-1,1].forEach(s=>{const d=box(3.6,.14,2.2,0x3a8a7a,s*3.7,3.75,2.7,h,true);d.rotation.x=.1;for(let i=0;i<9;i++)box(.2,.3,.05,i%2?0xfaf8f0:0x3a8a7a,s*3.7-1.6+i*.4,3.55,3.8,h);[2.2,5.2].forEach(x=>{cyl(.1,3.6,0x2a4a44,s*x,1.8,3,h,true);R.k(s*x,-8.4,.25)})});
   R.kasten(0,-11.4,11,3.3,0);R.kasten(0,-11.1,3,3.4,0);
   /* Gleisseite hinten: Blumenkästen */const r=deHinten(h,0,-1.5);[-4,-2.2,2.2,4].forEach((x,i)=>bdFenster(r,x,2.5,0,1.1,1.3,i*2))}
  {const p=R.P(4.3,-9.2);const b=llLinealbank(g,3.7,-9.3,0,2.4);R.kasten(3.7,-9.3,2.4,.8,0);euFig(3.2,-9.3,0,heuteO(2,{sitzt:1,y:.67}),g);euFig(4.2,-9.3,0,heuteO(7,{sitzt:1,y:.67,s:1}),g);[[-3.6,-9.1,1,0xd8302a],[-4.4,-9.2,.8,0x2a68b8]].forEach(k=>{box(.9*k[2],1.1*k[2],.45,k[3],k[0],.14+.55*k[2],k[1],g,true);box(.34,.12,.1,0x3a2a1a,k[0],.2+1.12*k[2],k[1],g)});R.k(-4,-9.15,.7);
   const s=euR(R,-1.9,-8.6,.2,4,{j:0x2a3a6a,st:'cap'});const q=grp(0,-.8,.1,s.ar);cyl(.04,.7,0xe8c48e,0,-.3,0,q);const k=cyl(.34,.06,0x3fae55,0,-.85,0,q);k.rotation.x=Math.PI/2;armSchwung(s,'ar',2.3,.35,1.6,0)}
  /* im Gleisrund: 1, 2 und 3 Silbenbögen mit Hut, Hase, Tomate */
  const bogen=(x,z,silb,col)=>silb.forEach((s,i)=>{const px=x+(i-(silb.length-1)/2)*2.3;const t=new THREE.Mesh(bwGeo('bdBogen',()=>new THREE.TorusGeometry(1.05,.13,6,14,Math.PI)),mat(col));t.position.set(px,1.1,z);t.castShadow=true;g.add(t);[-1.05,1.05].forEach(a=>cyl(.13,1.1,col,px+a,.55,z,g));bdTafel(g,s,px,.55,z,.78,col,0,null,silb.length>1);R.kasten(px,z,2.3,.4,0)});
  bogen(-6.6,-1.6,['Hut'],0x7a55c8);{const h=grp(-4.4,0,.5,g);bwRund(h,1,.14,0x3a2a5a,0,.16,0,true);bwRund(h,.62,1.1,0x3a2a5a,0,.75,0,true);bwRund(h,.64,.26,0xe0453a,0,.42,0);R.k(-4.4,.5,1)}
  bogen(-1.2,-2.6,['Ha','se'],0xe0453a);{const w=grp(1.7,0,-.1,g);const h=haseM(w);w.scale.setScalar(2.2);w.rotation.y=-.9;w.userData.keep=1;leben(h);R.k(1.7,-.1,1)}
  /* Tomatenbeet mit Gärtner */
  {for(let i=0;i<10;i++){const x=3.6+(i%5)*1.05,z=-2.6+Math.floor(i/5)*1.5;R.i('cyl',x,.9,z,.035,1.8,.035,0xc8a868);R.i('sph',x,.9,z,.36,.8,.36,0x4a9a3e);for(let j=0;j<4;j++)R.i('blm',x+Math.cos(j*1.6+i)*.34,.55+j*.28,z+Math.sin(j*1.6+i)*.34,.14,.13,.14,j%3?0xe03a2a:0xf2902a)}box(5.4,.16,2.6,0x7a5230,5.7,.1,-1.85,g);R.kasten(5.7,-1.85,5.2,2.4,0);const m=euR(R,4.6,.7,2.7,8,{schuerze:1});armSchwung(m,'ar',1.5,.3,1.8,0);korbS(g,6,0,.8,0xe03a2a,1.3);R.k(6,.8,.5)}
  /* Klatsch-Bühne: Son-ne */
  {const b=grp(-8.2,0,8.8,g);b.rotation.y=.45;bwRund(b,2.9,.45,0xb8824a,0,.22,0,true);bwRund(b,2.7,.06,0xf2dcae,0,.47,0);for(let i=0;i<12;i++){const a=i*.5236;sph(.13,LLF[i%8],Math.cos(a)*2.9,.3,Math.sin(a)*2.9,b)}
   const t=grp(0,1.4,-1.7,b);[-1.75,1.75].forEach(x=>box(.2,5,.2,0x7a5230,x,1.55,0,t,true));box(3.8,2.6,.16,0x2f5a48,0,2.7,0,t,true);box(4,.2,.26,0xb8824a,0,4.05,0,t);box(4,.2,.26,0xb8824a,0,1.4,0,t);[-.3,.3].forEach(x=>box(.2,2.6,.08,0x8a5a30,x*4,2.7,-.1,t));{const s=grp(0,3.45,.1,t);s.scale.set(.5,.5,1);AN_BILD.sonne(s,.12)}
   const w1=bdBr('Son')*.72,w2=bdBr('ne')*.72,ges=w1+w2+.36,x1=-ges/2+w1/2,x2=ges/2-w2/2;llWort(t,'Son',x1,2.15,.1,.72,.04,AN_W,0,.08);llWort(t,'ne',x2,2.15,.1,.72,.04,AN_W,0,.08);const q=grp(0,2.06,.12,t);anStrich(q,anKreis(x1,0,w1/2,8,3.1416,6.283).map(p=>[p[0],p[1]*.55]),.06,0xf7dc6a);anStrich(q,anKreis(x2,0,w2/2,8,3.1416,6.283).map(p=>[p[0],p[1]*.55]),.06,0xf28a7a);
   [[-1.7,-.3,1],[-.6,.3,2],[.6,.3,9],[1.7,-.3,13]].forEach((p,i)=>{const m=euFig(p[0],p[1],0,heuteO(p[2],{s:1,y:.5}),b);bdKlatsch(m,3,0)});R.k(-8.2,8.8,2.95);
   const l=euR(R,-5.2,10.6,-2.4,10,{j:0xec6aa8});bdKlatsch(l,3,0);const z=euR(R,-4.2,8.4,-1.4,6,{s:1});bdKlatsch(z,3,.2)}
  /* Güterwagen auf dem Abstellgleis: Ba-na-ne */
  {box(9,.1,2,0xa89c88,8.1,.08,8.5,g);for(let i=0;i<13;i++)R.i('box',4+i*.68,.14,8.5,.24,.1,1.7,0x7a5230);[-.55,.55].forEach(z=>box(8.8,.1,.09,0x8a949e,8.1,.24,8.5+z,g));
   ['Ba','na','ne'].forEach((s,i)=>{const w=bdWagen(g,s,[0xec6aa8,0xf7cc2e,0x20a8a0][i],(q,T)=>{const d=cyl(.55,.06,0xfdf8e8,0,1.5,.8,T);d.rotation.x=Math.PI/2;bdBanane(T,.04,1.4,.88,.72,0);[[-.7,-.2],[0,.2],[.7,-.2],[.3,-.3],[-.3,.3]].forEach((p,j)=>bdBanane(q,p[0],1.95,p[1],.62,j*1.3))},{vorn:1});w.position.set(5.2+i*2.95,.03,8.5)});R.kasten(8.15,8.5,8.9,1.7,0);box(.3,1,1.6,0xe0453a,12.75,.5,8.5,g,true);R.kasten(12.75,8.5,.4,1.6,0);
   const m=euR(R,3.2,9.9,1.9,12,{s:1.3,j:0xf2902a});m.ar.rotation.x=-1.4;m.al.rotation.x=-1.4;bdBanane(m.g,0,.9,.75,.7,0);const k=euR(R,12.5,5.6,-.9,3,{s:1});armSchwung(k,'ar',2,.35,2,0);korbS(g,4.4,0,11.2,0xf7d030,1.4);R.k(4.4,11.2,.6)}
  /* Formsignal, Fahrgast mit Koffer läuft */
  {const s=grp(-12.5,0,.6,g);cyl(.1,4.6,0xe8ecf0,0,2.3,0,s,true);cyl(.24,.3,0x3a4450,0,.15,0,s);const a=grp(0,4.3,.14,s);box(1.7,.28,.06,0xe0453a,-.75,0,0,a);const d=cyl(.3,.07,0xe0453a,-1.6,0,0,a);d.rotation.x=Math.PI/2;const d2=cyl(.18,.1,0xfaf8f0,-1.6,0,0,a);d2.rotation.x=Math.PI/2;bewegt(a,t=>{a.rotation.z=-.4+Math.max(-.4,Math.min(.4,Math.sin(t*.5)*1.4))});R.k(-12.5,.6,.3)}
  euLaeufer(R,[[-2.4,7.2],[1.8,7.2],[1.6,11.6],[-2.2,11.7]],1.3,0,heuteO(11,{koffer:3}));
  {const q=R.P(0,0);flieger(q[0],q[1],9,12,1,.4,SV[2][0],SV[2][1]);falter(R.P(5,-1)[0],R.P(5,-1)[1],2.4,1.8,0,0xf6d030)}
  [[-9.4,-9.4,0,.9],[9.6,-9.4,3,.9]].forEach(p=>{const q=R.P(p[0],p[1]);waldBaum(q[0],q[1],p[2],p[3])});[[-12,-6.6],[12.2,-6.4],[-12.8,3.6]].forEach(p=>{const q=R.P(p[0],p[1]);busch(q[0],q[1],.8)});
  for(let i=0;i<26;i++){const a=i*2.4,q=2+Math.sqrt(i)*1.1,x=Math.cos(a)*q*1.25,z=1.6+Math.sin(a)*1.5;if(Math.abs(x)>8)continue;R.i('blm',x,.34,z+1,.15,.12,.15,LLF[i%8]);R.i('cyl',x,.17,z+1,.03,.34,.03,0x3f9a46)}
  for(let i=0;i<30;i++){const a=.35+i*.085+(i%3)*.02,q=12.2+(i*7%5)*.45,x=Math.cos(a)*q,z=Math.sin(a)*q;if(Math.abs(x)<3||x<-5.2||x>3.4&&z<10.4)continue;R.i('blm',x,.4,z,.16,.13,.16,LLF[i%8]);R.i('cyl',x,.2,z,.03,.4,.03,0x3f9a46);R.i('con',x+.3,.25,z+.1,.1,.5,.1,0x4aa040)}
  deRand(R,44,13.6,15.4)}

/* ---------- Buchstabensuppen-Küche: Riesentopf auf dem Herdfeuer, Nudelbuchstaben schwimmen, Kelle rührt, Kinder fischen Buchstaben ---------- */
function bdMoehre(p,x,y,z,s,ry,liegt){const g=grp(x,y,z,p);g.rotation.y=ry||0;g.scale.setScalar(s);const k=grp(0,liegt?.36:1.5,0,g);k.rotation.z=liegt?Math.PI/2-.12:Math.PI;cone(.42,2.4,0xf08a24,0,0,0,k,true);[-.7,-.2,.3].forEach((h,i)=>cyl(.36-i*.1,.05,0xd87018,0,h,0,k));for(let i=0;i<5;i++){const a=i*1.257,c=cone(.12,1.1,0x4aa040,Math.cos(a)*.2,-1.6,Math.sin(a)*.2,k);c.rotation.set(Math.PI-Math.sin(a)*.35,0,Math.cos(a)*-.35)}return g}
function bdTopf(p,x,y,z,r,h,col,inh){const g=grp(x,y,z,p);bwRund(g,r,h,col,0,h/2,0,true);bwRund(g,r*1.06,.07,dk(col,.85),0,h,0);bwRund(g,r*.9,.04,inh||0xf2a040,0,h+.04,0);[-1,1].forEach(s=>box(.22,.09,.3,dk(col,.7),s*(r+.08),h*.75,0,g));return g}
function ortSuppenkueche(){const R=rahmen('Buchstabensuppen-Küche'),g=R.g,H=0xb8824a;
  R.sch(0,0,10.9,0xd8c8a0,.04);R.sch(0,-.4,9.4,0xf4ecd8,.09);for(let i=-6;i<=6;i++)for(let j=-6;j<=6;j++){if((i+j)%2||Math.hypot(i*1.4,j*1.4)>8.3)continue;R.i('box',i*1.4,.1,j*1.4-.4,1.36,.03,1.36,0xd8664a)}
  /* Herdstelle aus Steinen mit Glut, darauf der Topf */
  const TZ=-1.8;bwRund(g,3.5,1.1,0x9a9488,0,.55,TZ,true);bwRund(g,3.6,.2,0x7a746a,0,1.08,TZ);for(let i=0;i<20;i++){const a=i/20*6.283;R.i('box',Math.cos(a)*3.5,.3+(i%2)*.42,TZ+Math.sin(a)*3.5,.3,.36,.8,[0xb0a898,0x88827a][i%2],-a)}
  [.35,1.57,2.8,4.7].forEach((a,i)=>{const q=grp(Math.cos(a)*3.42,.02,TZ+Math.sin(a)*3.42,g);q.rotation.y=Math.PI/2-a;box(1.5,.86,.24,0x2a1a14,0,.45,.06,q);const gl=new THREE.Mesh(gBox,new THREE.MeshBasicMaterial({color:0xff7a1a}));gl.scale.set(1.2,.3,.1);gl.position.set(0,.2,.18);q.add(gl);const F=[-.35,0,.35].map((x,j)=>{const f=new THREE.Mesh(gCone,new THREE.MeshBasicMaterial({color:j===1?0xffc040:0xff9a2a}));f.position.set(x,.45,.22);f.scale.set(.18,.55,.1);q.add(f);return f});bewegt(q,t=>{F.forEach((f,j)=>{f.scale.y=.45+Math.sin(t*8+j*2+i)*.14})})});
  const TO=0x2f78c8;bwRund(g,3.1,2.7,TO,0,2.5,TZ,true);bwRund(g,3.14,.36,0xfaf8f0,0,2.5,TZ);bwRund(g,3.28,.2,dk(TO,.8),0,3.82,TZ,true);const rz=new THREE.Mesh(new THREE.TorusGeometry(3.1,.17,6,26),mat(0xfaf8f0));rz.rotation.x=Math.PI/2;rz.position.set(0,3.98,TZ);g.add(rz);[-1,1].forEach(s=>{const h=new THREE.Mesh(new THREE.TorusGeometry(.6,.15,6,12),mat(0xfaf8f0));h.position.set(s*3.5,3,TZ);h.rotation.x=Math.PI/2;g.add(h)});for(let i=0;i<14;i++){const a=i/14*6.283;sph(.2,0xf7cc2e,Math.cos(a)*3.12,2.5,TZ+Math.sin(a)*3.12,g)}
  bwRund(g,2.94,.06,0xe8862a,0,3.96,TZ);R.k(0,TZ,3.65);
  /* Suppe: Nudelbuchstaben, Möhrenscheiben und Erbsen treiben langsam im Kreis */
  {const s=grp(0,4,TZ,g);const Z='ABMOSTEKRNULIH'.split('');Z.forEach((c,i)=>{const a=i*2.4,q=.45+Math.sqrt(i/14)*2;llFlach(s,c,Math.cos(a)*q,.07,Math.sin(a)*q,1.02,0xfdf2c0,-a*.9,.13)});for(let i=0;i<9;i++){const a=i*1.9+.8,q=.9+(i*7%5)*.4;cyl(.17,.06,0xf26a1a,Math.cos(a)*q,.03,Math.sin(a)*q,s);sph(.1,0x5ab040,Math.cos(a+.6)*q*1.1,.04,Math.sin(a+.6)*q*1.1,s)}bewegt(s,t=>{s.rotation.y=-t*.16;s.position.y=4+Math.sin(t*1.4)*.03})}
  [[-1.2,-.8,0],[1.1,-1.2,.4],[.2,1,.7]].forEach(p=>bdDampf(g,p[0],4.3,TZ+p[1],1.15,p[2]));
  /* Köchin auf dem Podest hinter dem Topf rührt mit der Riesenkelle */
  bdPodest(g,0,-6.55,4.4,1.9,2.7,H);R.kasten(0,-6.55,4.4,1.9,0);[-2.1,2.1].forEach(x=>[-7.4,-5.7].forEach(z=>cyl(.07,1.1,0x7a5230,x,3.25,z,g)));[-2.1,2.1].forEach(x=>box(.08,.08,1.7,0x7a5230,x,3.8,-6.55,g));
  {const k=euFig(0,-6.4,0,heuteO(6,{schuerze:1,y:2.7,j:0xe0453a}),g);cyl(.42,.5,0xfdfcf6,0,.6,0,k.kopf);sph(.5,0xfdfcf6,0,.98,0,k.kopf,1,.6,1);const c=grp(0,5,-5.6,g);deStab(c,[0,.35,-.35],[0,-.55,3.3],.11,0xc4ccd4);deStab(c,[0,-.5,3.2],[0,-1,3.45],.11,0xc4ccd4);sph(.62,0xc4ccd4,0,-.96,3.6,c,1,.5,1);bewegt(c,t=>{c.rotation.y=Math.sin(t*1.1)*.42});bewegt(k.ar,t=>{k.ar.rotation.x=-1.3;k.ar.rotation.z=-.35+Math.sin(t*1.1)*.3});bewegt(k.al,t=>{k.al.rotation.x=-1.3;k.al.rotation.z=.35+Math.sin(t*1.1)*.3})}
  /* Podeste links und rechts: Kinder fischen Buchstaben heraus */
  [[-5.2,1],[5.2,-1]].forEach((p,n)=>{bdPodest(g,p[0],TZ,2,4,2.3,H);R.kasten(p[0],TZ,2,4,0);const L=grp(p[0]-p[1]*1.02,0,TZ,g);for(let i=0;i<5;i++)box(.5,.12,1.3,0x9a6a3a,-p[1]*(.1+(4-i)*.1),.35+i*.42,0,L);[-.6,.6].forEach(z=>deStab(L,[-p[1]*.72,0,z],[0,2.3,z],.07,0x7a5230));
    [[-1,'O'],[1,'M']].forEach((q,i)=>{const m=euFig(p[0]+p[1]*.2,TZ+q[0],p[1]*Math.PI/2,heuteO(n*4+i*3+1,{s:1,y:2.3}),g);m.ar.rotation.x=-1.5;m.al.rotation.x=-1.3;const a=grp(0,-.75,.1,m.ar);a.rotation.x=1.5;deStab(a,[0,-.1,-.3],[0,.75,1.9],.045,0xe8c48e);const f=grp(0,.75,1.9,a);cyl(.015,.4,0xfaf8f0,0,-.2,0,f);llZeichen(f,n?'AT'[i]:q[1],0,-1.15,0,.85,.2,0xfdf2c0,Math.PI/2,.13);bewegt(f,t=>{f.rotation.x=.0+Math.sin(t*2+i+n)*.18;f.position.y=.75+Math.sin(t*1.1+i*2+n)*.14})})});
  /* Küchenwand mit Regal, Pfannen, Fenster; hinten Kräuterbeete */
  {const w=grp(0,0,-9.1,g);box(10.2,5,.36,0xf6f2e8,0,2.5,0,w,true);box(10.6,.3,.6,0x3a8a7a,0,5.1,0,w,true);for(let i=0;i<17;i++)for(let j=0;j<3;j++)if((i+j)%2===0)box(.56,.56,.05,0x8ac8dc,-4.8+i*.6,.4+j*.6,.19,w);[-3.7,3.7].forEach((x,n)=>{[2.7,3.8].forEach((y,j)=>{box(2.5,.12,.6,H,x,y,.42,w);for(let i=0;i<4;i++){const c=LLF[(i*3+j*2+n)%8];cyl(.22,.5,c,x-.9+i*.6,y+.31,.42,w);cyl(.17,.14,0xfaf8f0,x-.9+i*.6,y+.62,.42,w)}})});bdFenster(w,0,4,.2,1.8,1.2,3);
   [-1.9,-1.2,1.2,1.9].forEach((x,i)=>{const q=grp(x*1.02,2.15,.25,w);const d=cyl(.3+i%2*.06,.1,0x3a3a42,0,0,0,q);d.rotation.x=Math.PI/2;box(.08,.6,.06,0x3a3a42,0,.5,0,q)});R.kasten(0,-9.1,10.4,.5,0);
   const r=deHinten(w,0,-.2);bdFenster(r,0,4,0,1.8,1.2);box(10.2,.22,.1,0x3a8a7a,0,1.25,.02,r);[-1,1].forEach(s=>{box(.16,1.9,.1,H,s*.7,2.1,.06,r).rotation.z=s*.3;sph(.36,H,s*.36,3.02,.08,r,.8,1.15,.3)});[-3,3].forEach((x,i)=>{box(3.4,.6,.7,0x9a6a3a,x,.3,.4,r,true);for(let j=0;j<7;j++)sph(.26,[0x5aa84a,0x7ac05a,0x3f8a3a][j%3],x-1.4+j*.46,.75,.4,r,1,1.1,1);bdFenster(r,x,2.8,0,1.2,1.2,i*3)})}
  /* Küchenherd mit kleinen Töpfen */
  {const h=grp(6.6,0,-6,g);h.rotation.y=-.75;box(3,1.15,1.5,0xfaf8f0,0,.58,0,h,true);box(3.1,.1,1.6,0x3a4048,0,1.2,0,h);box(1.1,.75,.08,0x3a4048,-.6,.55,.77,h);box(.8,.45,.06,0xff9a40,-.6,.55,.8,h);box(1,.08,.1,0xc4ccd4,-.6,1,.84,h);for(let i=0;i<4;i++)sph(.07,0xe0453a,.35+i*.26,1,.78,h);bdTopf(h,-.8,1.25,0,.42,.6,0xe0453a,0x8ac04a);bdTopf(h,.4,1.25,.1,.36,.5,0x3fae55);const p=cyl(.3,.1,0x2a2a2e,1.1,1.3,.1,h);bdDampf(h,-.8,1.9,0,.5,.2);R.kasten(6.6,-6,3.1,1.7,-.75)}
  /* Esstisch: fünf Teller mit S U P P E, Kinder löffeln */
  {const T=grp(-6,0,4.4,g),ry=.5;T.rotation.y=ry;box(5.6,.14,1.5,0xe0453a,0,1,0,T,true);box(5.65,.16,.5,0xfaf8f0,0,1,0,T);[[-2.5,-.5],[2.5,-.5],[-2.5,.5],[2.5,.5]].forEach(p=>box(.14,.95,.14,0x7a5230,p[0],.48,p[1],T));R.kasten(-6,4.4,5.7,1.6,ry);
   'SUPPE'.split('').forEach((c,i)=>{const x=-2.2+i*1.1;bwRund(T,.5,.08,0xfaf8f0,x,1.12,0);bwRund(T,.4,.04,0xf2a040,x,1.17,0);llFlach(T,c,x,1.21,0,.62,0xfdf6d8,0,.13);});
   const b=llLinealbank(T,0,-1.25,0,5);const q=[Math.cos(ry),Math.sin(ry)];R.kasten(-6-1.25*q[1],4.4-1.25*q[0],5,.8,ry);[-1.65,0,1.65].forEach((x,i)=>{const m=euFig(x,-1.25,0,heuteO([8,3,14][i],{sitzt:1,y:.67,s:1}),T);armSchwung(m,'ar',1.25,.35,2+i*.3,i);const l=grp(0,-.82,.1,m.ar);box(.06,.4,.06,0xc4ccd4,0,0,.1,l)})}
  /* Gemüse in Riesengröße: Möhren, Tomate, Lauch, Zwiebel, Kartoffel */
  bdMoehre(g,5.4,0,4.7,.95,.5,1);R.kasten(5.4,4.7,2.6,.8,.5);bdMoehre(g,9,-.35,1.8,1.1,0);R.k(9,1.8,.55);bdTomate(g,7.2,.66,3.2,.8);R.k(7.2,3.2,.85);sph(.66,0xd8a040,4.4,.6,7.2,g,1,.95,1).castShadow=true;cone(.2,.6,0xe8c070,4.4,1.4,7.2,g);R.k(4.4,7.2,.7);sph(.6,0xc8a060,5.6,.42,7.9,g,1.4,.8,1).castShadow=true;R.k(5.6,7.9,.7);
  {const l=grp(9.3,0,-1.2,g);cyl(.28,1.5,0xf6f8e8,0,.75,0,l,true);cyl(.29,.7,0xb8dc80,0,1.8,0,l);for(let i=0;i<6;i++){const a=i*1.047,c=box(.34,1.5,.06,0x3f8a3a,Math.cos(a)*.3,2.7,Math.sin(a)*.3,l);c.rotation.set(Math.sin(a)*.35,-a,-Math.cos(a)*.35)}R.k(9.3,-1.2,.45)}
  {const t=tischL(g,6.6,1.2,2.6,1.2,H,-.35);R.kasten(6.6,1.2,2.6,1.2,-.35);bdMoehre(t,-.2,.98,0,.45,.2,1);for(let i=0;i<5;i++)cyl(.13,.05,0xf08a24,.6+(i%3)*.2,1.04,-.25+(i%2)*.3,t);bdTopf(t,-1,1.02,-.2,.22,.3,0xf7cc2e);const m=euR(R,6.2,-.1,-.35,12,{schuerze:1});armSchwung(m,'ar',1.15,.18,5,0);sph(.5,0xfdfcf6,0,.62,0,m.kopf,1,.75,1)}
  /* Pfefferstreuer und Salzstreuer als Poller, Holzstapel, Korb mit Nudelbuchstaben */
  [[-8.9,-2.6,0xfaf8f0],[-9.4,.2,0x5a3a2a]].forEach((p,i)=>{bwRund(g,.6,1.6,p[2],p[0],.8,p[1],true);sph(.6,0xc4ccd4,p[0],1.65,p[1],g,1,.7,1);for(let j=0;j<5;j++)sph(.06,0x3a3a40,p[0]+Math.cos(j*1.26)*.28,2.02,p[1]+Math.sin(j*1.26)*.28,g);R.k(p[0],p[1],.7)});
  {const q=grp(-6.6,0,-6.4,g);q.rotation.y=.8;for(let i=0;i<3;i++)for(let j=0;j<4-i;j++)cyl(.24,1.8,i%2?0x9a6a3a:0x8a5a32,0,.26+i*.44,-.8+j*.52+i*.26,q,true).rotation.z=Math.PI/2;R.kasten(-6.6,-6.4,2,2.2,.8)}
  {const k=korbS(g,-3.2,0,8.4,null,2);['A','H','T'].forEach((c,i)=>{const z=llZeichen(k,c,-.35+i*.35,.55,(i%2-.5)*.4,.8,.18,0xfdf2c0,i*.8-.6,.13);z.rotation.z=.3-i*.3});R.k(-3.2,8.4,.9);const m=euR(R,-4.6,8.6,1.4,5,{s:1});armSchwung(m,'ar',1.5,.3,2.4,0)}
  {const q=R.P(0,0);flieger(q[0],q[1],7,10.5,1,.45,SV[1][0],SV[1][1]);falter(R.P(6,5)[0],R.P(6,5)[1],2,1.8,0,0xf08a2a)}
  [[-9.2,-4.6],[9.2,-4],[9.9,3.6]].forEach(p=>{const q=R.P(p[0],p[1]);busch(q[0],q[1],.75)});
  deRand(R,36,9.7,11.6)}

/* ---------- Brunnen der Selbstlaute: großes Becken, darum genau fünf Becken mit Säulen A E I O U, Wasserstrahlen, Chor ---------- */
function ortSelbstlautbrunnen(){const R=rahmen('Brunnen der Selbstlaute'),g=R.g,W=0x58b4e6,ST=0xe8dcc4,F=[LLF[0],LLF[1],LLF[3],LLF[4],LLF[5]],CZ=-1.4;
  R.sch(0,0,11.9,0xd8c8a0,.04);R.sch(0,-.2,10.6,0xf0e6d0,.09);
  /* Mosaik: Strahlen in den Farben der fünf Selbstlaute */
  for(let k=0;k<5;k++){const a=Math.PI+k*Math.PI/4;for(let i=0;i<5;i++)for(let j=-1;j<=1;j++)R.i('box',Math.cos(a)*(4.9+i*.5)-Math.sin(a)*j*.9,.1,CZ+Math.sin(a)*(4.9+i*.5)+Math.cos(a)*j*.9,.4,.04,.7,j?dk(F[k],1.15):F[k],-a)}
  for(let i=0;i<54;i++){const a=i/54*6.283;R.i('box',Math.cos(a)*10,.11,-.2+Math.sin(a)*10,.5,.04,.8,F[i%5],-a)}for(let i=0;i<22;i++){const a=.35+i*.11;R.i('box',Math.cos(a)*5.3,.11,CZ+Math.sin(a)*5.3,.3,.04,.42,0xb8ac94,-a)}
  'aeiou'.split('').forEach((c,i)=>{const x=-3+i*1.5;llFlach(g,c,x,.125,7.7-x*x*.09,2.1,F[i],0,.07)});
  /* großes Becken mit drei Schalen und Fontäne */
  bwRund(g,4.2,.8,ST,0,.4,CZ,true);bwRund(g,4.35,.18,dk(ST,.88),0,.84,CZ,true);bwRund(g,3.8,.06,W,0,.94,CZ);for(let i=0;i<15;i++){const a=i/15*6.283;sph(.24,F[i%5],Math.cos(a)*4.2,.45,CZ+Math.sin(a)*4.2,g)}R.k(0,CZ,4.35);
  cyl(.55,1.6,ST,0,1.5,CZ,g,true);bwRund(g,1.9,.26,ST,0,2.3,CZ,true);bwRund(g,1.7,.05,W,0,2.45,CZ);cyl(.36,1.2,ST,0,3,CZ,g,true);bwRund(g,1.1,.22,ST,0,3.6,CZ,true);bwRund(g,.95,.05,W,0,3.73,CZ);
  {const f=grp(0,3.7,CZ,g);const s=cyl(.13,1.7,0xd8f0fc,0,.85,0,f);const T=Array.from({length:8},()=>sph(.13,0xd8f0fc,0,0,0,f));bewegt(f,t=>{const h=1.5+Math.sin(t*1.7)*.35;s.scale.y=h;s.position.y=h/2;T.forEach((p,i)=>{const u=(t*.8+i/8)%1,a=i*.785+Math.floor(t*.8+i/8)*.3;p.position.set(Math.cos(a)*u*1.5,h+u*1-u*u*3.6,Math.sin(a)*u*1.5)})});
   for(let i=0;i<10;i++){const a=i*.628;deStab(g,[Math.cos(a)*1.85,2.36,CZ+Math.sin(a)*1.85],[Math.cos(a)*2.25,1,CZ+Math.sin(a)*2.25],.05,0xbfe6f8);if(i%2)deStab(g,[Math.cos(a)*1.06,3.64,CZ+Math.sin(a)*1.06],[Math.cos(a)*1.3,2.5,CZ+Math.sin(a)*1.3],.045,0xbfe6f8)}}
  for(let i=0;i<3;i++){const s=llPapierschiff(g,.42,[0xfafaf4,0xf7cc2e,0xf6a0cc][i]);bewegt(s,t=>{const a=t*.25+i*2.1;s.position.set(Math.cos(a)*3.1,.95,CZ+Math.sin(a)*3.1);s.rotation.y=-a-Math.PI/2})}
  /* fünf Becken mit Säule und Buchstabenwürfel, von links nach rechts A E I O U; Wasserstrahl in das große Becken */
  'AEIOU'.split('').forEach((c,i)=>{const a=Math.PI+i*Math.PI/4,x=Math.cos(a)*8,z=CZ+Math.sin(a)*8,q=grp(x,0,z,g);bwRund(q,1.55,.7,dk(F[i],1.1),0,.35,0,true);bwRund(q,1.65,.14,ST,0,.72,0);bwRund(q,1.35,.05,W,0,.8,0);cyl(.5,2.4,ST,0,1.9,0,q,true);cyl(.7,.24,ST,0,3.1,0,q,true);cyl(.62,.2,F[i],0,1,0,q);llKlotz(q,0,3.2,0,1.9,c,F[i],0);R.k(x,z,1.7);
   /* Wasserspeier und Strahl (Bogen), Tropfen laufen mit */
   const s=grp(0,0,0,q);s.rotation.y=-a+Math.PI;const L=4.5,yb=u=>2.55+1.5*u-3.05*u*u;box(.8,.2,.26,0xc8a04a,.6,2.5,0,s);const P=[];for(let j=0;j<=7;j++)P.push([.95+L*.78*j/7*1,yb(j/7),0]);for(let j=0;j<7;j++)deStab(s,P[j],P[j+1],.075,0xbfe6f8);const T=[0,1,2,3].map(()=>sph(.15,0xf2fbff,0,0,0,s)),sp=sph(.4,0xf2fbff,P[7][0],.98,0,s,1,.25,1);bewegt(s,t=>{T.forEach((p,j)=>{const u=(t*.7+j/4+i*.13)%1;p.position.set(.95+L*.78*u,yb(u)+.04,0)});const k=.8+Math.sin(t*6+i)*.25;sp.scale.set(.4*k,.1,.4*k)});
   const bl=grp(0,0,0,q);for(let j=0;j<6;j++){const b=a-1.3+j*.52,r=1.95;R.i('con',x+Math.cos(b)*r,.22,z+Math.sin(b)*r,.1,.44,.1,0x4aa040);R.i('blm',x+Math.cos(b+.15)*r,.4,z+Math.sin(b+.15)*r,.19,.16,.19,F[i])}});
  /* Chor auf Stufen: fünf Kinder mit Buchstabenkarten singen, Dirigentin */
  {const c=grp(-6.9,0,5.9,g);c.rotation.y=.75;box(5.4,.4,1.1,0xb8824a,0,.2,0,c,true);box(5.4,.8,1.1,0x9a6a3a,0,.4,-1.1,c,true);R.kasten(-6.9-.37,5.9-.4,5.5,2.3,.75);
   const sg=(x,z,y,i,b,k)=>{const m=euFig(x,z,0,heuteO(i,{s:1,y}),c);sph(.12,0x8a2a2a,0,-.2,.46,m.kopf,.8,1.1,.5);bewegt(m.kopf,t=>{m.kopf.rotation.z=Math.sin(t*1.8+k)*.12;m.kopf.rotation.x=-.12+Math.sin(t*3.6+k)*.05});m.al.rotation.x=-1.15;m.ar.rotation.x=-1.15;if(b)llKarte(m.g,b,0,.88,.72,.85,F['AEIOU'.indexOf(b)],0);else box(.7,.5,.04,0xfdfcf6,0,1.2,.72,m.g)};
   'AEIOU'.split('').forEach((b,i)=>sg(-2+i,0,.4,i*3+1,b,i));[-1.5,-.5,.5,1.5].forEach((x,i)=>sg(x,-1.1,.8,i*2+2,null,i+2));
   const d=euR(R,-4.4,8.3,-2.35,4,{j:0x2a2a3a,hr:0x9a948a});armSchwung(d,'ar',1.7,.5,3.6,0);armSchwung(d,'al',1.7,.5,3.6,0);const s=grp(0,-.8,.1,d.ar);cyl(.025,.9,0xfaf6e8,0,-.4,0,s);
   /* Noten steigen auf */const N=[0,1,2,3].map(i=>{const n=grp(0,0,0,c);sph(.2,F[i],0,0,0,n,1.2,.9,.6);box(.06,.8,.06,F[i],.2,.4,0,n);box(.3,.1,.06,F[i],.32,.76,0,n);return n});bewegt(N[0],t=>{N.forEach((n,i)=>{const u=(t*.22+i/4)%1;n.position.set(-2+i*1.3+Math.sin(u*8+i)*.35,3.3+u*3,-.4);n.scale.setScalar(.3+Math.sin(u*Math.PI)*.8)})});N.forEach(n=>{n.userData.frei=1})}
  /* rechts vorn: Kind mit Gießkanne an der Schwengelpumpe, Bank, Beete */
  {const p=grp(6.3,0,4,g);p.rotation.y=-.6;cyl(.22,1.9,0x3fae55,0,.95,0,p,true);sph(.26,0x3fae55,0,1.95,0,p);box(.6,.14,.14,0x3fae55,.3,1.4,0,p);const h=grp(-.1,1.7,0,p);box(.1,1.3,.1,0xe0453a,-.3,-.4,0,h).rotation.z=-.5;bewegt(h,t=>{h.rotation.z=Math.sin(t*2.6)*.3});deStab(p,[.6,1.4,0],[.66,.5,0],.05,0xbfe6f8);bwRund(p,.42,.5,0x9aa4ae,.66,.25,0,true);bwRund(p,.36,.04,W,.66,.5,0);R.k(6.5,4.2,.8);const m=euR(R,5.2,3.2,.9,9,{s:1});armSchwung(m,'ar',1.3,.35,2.6,0);const k=euR(R,7.6,5.2,-2.2,14,{s:1});k.ar.rotation.x=-.8;const w=grp(0,-.85,.15,k.ar);cyl(.2,.36,0xf7cc2e,0,-.05,.05,w)}
  llLinealbank(g,5.7,8.5,-2.6,3);R.kasten(5.7,8.5,3,.9,-2.6);euFig(6.3,8.8,-2.6,heuteO(0,{sitzt:1,y:.67,hr:0xc8c4bc}),g);euFig(5.1,8.15,-2.6,heuteO(13,{sitzt:1,y:.67,s:1}),g);
  euLaeufer(R,[[-2.6,4.4],[0,4.1],[3,4.4],[2.8,5.7],[-2.2,5.7]],1.7,0,heuteO(8,{s:1}));
  {const q=R.P(0,-2);flieger(q[0],q[1],7,9,0,.45,SV[4][0],SV[4][1]);libelle(R.P(3,-4)[0],R.P(3,-4)[1],2.6,2.6,1,0x2a9ad0);const e=ente(g);e.position.set(1.4,.95,CZ+2.4);e.scale.setScalar(.6);leben(e)}
  [[-10.2,2.4],[10.3,2],[-4,-10.2],[4,-10.2]].forEach((p,i)=>{const q=R.P(p[0],p[1]);rosenbusch(q[0],q[1],.85)});
  deRand(R,38,10.9,12.6)}

/* ---------- Buchstabenkeks-Bäckerei: offene Backstube, Ofen mit Glut, Riesen-Teigrolle, Bleche mit Keksbuchstaben, Ausstecher, Theke ---------- */
const BD_KEKS=0xdca862,BD_GUSS=[0xfdf8f0,0xf6a0cc,0x9ad4f4,0xf7dc6a,0xa8e0a0];
/* liegender Keks-Buchstabe mit Zuckerguss */
function bdKeks(par,c,x,y,z,s,k,rot){llFlach(par,c,x,y,z,s,BD_KEKS,rot,.15);if(k>=0)llFlach(par,c,x,y+.035,z,s,BD_GUSS[k%5],rot,.07)}
/* Blech, zur Vorderseite geneigt, mit Keksen */
function bdBlech(par,x,y,z,w,d,wort,s,neig,k,rot){const g=grp(x,y,z,par);g.rotation.y=rot||0;const t=grp(0,0,0,g);t.rotation.x=neig||0;box(w,.07,d,0x8a949e,0,0,0,t,true);[-1,1].forEach(q=>{box(w,.14,.06,0xa8b2bc,0,.05,q*d/2,t);box(.06,.14,d,0xa8b2bc,q*w/2,.05,0,t)});const n=wort.length;wort.split('').forEach((c,i)=>bdKeks(t,c,(i-(n-1)/2)*w/n,.07,s*.04,s,k==null?-1:i+k));return g}
function ortKeksbaeckerei(){const R=rahmen('Buchstabenkeks-Bäckerei'),g=R.g,H=0xb8824a,WA=0xfbe8d0,RO=0xd8485a;
  R.sch(0,0,11.9,0xd8c8a0,.04);box(13.2,.1,8.6,0xf4e4c8,0,.07,-4.4,g).receiveShadow=true;for(let i=0;i<11;i++)for(let j=0;j<7;j++)if((i+j)%2)R.i('box',-6+i*1.2,.13,-8+j*1.2,1.16,.02,1.16,0xe0a878);for(let i=0;i<30;i++){const a=i*2.4,q=Math.sqrt(i/30)*5;R.i('cyl',Math.cos(a)*q*1.6,.09,5+Math.sin(a)*q*.9,.5,.04,.5,i%2?0xc8b48c:0xe8dab4)}
  /* Wände, Balken, Vordach; vorn 5 breit offen */
  box(13.4,4.9,.36,WA,0,2.45,-8.6,g,true);[-1,1].forEach(s=>{box(.36,4.9,4.6,WA,s*6.5,2.45,-6.3,g,true);box(.4,1.1,4.6,RO,s*6.5,.55,-6.3,g);R.kasten(s*6.5,-6.3,.5,4.7,0);box(.4,4.9,.4,0x8a5a30,s*6.5,2.45,-.3,g,true);R.k(s*6.5,-.3,.35);box(.34,4.9,.34,0x8a5a30,s*2.2,2.45,-.3,g,true);R.k(s*2.2,-.3,.3);box(.3,.3,8.4,0x8a5a30,s*6.5,4.95,-4.4,g,true);box(.24,.24,4,0x8a5a30,s*2.2,4.95,-2.2,g)});box(13.4,1.1,.4,RO,0,.55,-8.6,g);box(13.4,.34,.34,0x8a5a30,0,4.95,-.3,g,true);R.kasten(0,-8.6,13.4,.5,0);
  {const d=box(14,.2,4.9,0xa83a4a,0,5.48,-6.7,g,true);d.rotation.x=-.17;for(let i=0;i<4;i++){const l=box(14.05,.06,.12,0xc85a68,0,5.27+i*.25,-8.6+i*1.45,g);l.rotation.x=-.17}box(13.2,.2,.24,0x8a5a30,0,5.68,-4.5,g,true);[-1,1].forEach(s=>{box(.24,.9,.24,0x8a5a30,s*6.5,5.3,-4.5,g);box(.24,.9,.24,0x8a5a30,s*2.2,5.3,-4.5,g);llPapier(g,'bdGiebel'+s,[[[s*6.5,4.88,-8.75],[s*6.5,4.88,-4.4],[s*6.5,5.75,-4.4]]],WA)})}
  for(let i=0;i<20;i++){const a=grp(-6.46+i*.68,4.85,-.2,g);a.rotation.x=.5;box(.68,.08,1.7,i%2?0xfaf8f0:RO,0,0,.8,a,i%3===0);box(.68,.32,.06,i%2?0xfaf8f0:RO,0,-.16,1.64,a)}
  /* vier Riesenkekse K E K S über dem Vordach */
  box(8.6,.24,.3,0x8a5a30,0,5.35,-.5,g,true);[-3.9,-1.3,1.3,3.9].forEach(x=>box(.2,.6,.2,0x8a5a30,x,5.2,-.4,g));const GU=new THREE.MeshBasicMaterial({color:0xfbe9dc});'KEKS'.split('').forEach((c,i)=>{const k=grp(-3.15+i*2.1,6.4,-.4,g);const a=bwRund(k,1,.26,BD_KEKS,0,0,0,true);a.rotation.x=Math.PI/2;for(let j=0;j<12;j++){const b=j*.5236;sph(.15,dk(BD_KEKS,.92),Math.cos(b)*.97,Math.sin(b)*.97,0,k,1,1,.9)}llZeichen(k,c,0,-.6,.15,1.2,.1,0xfdf8f0,0,.11).material=GU;for(let j=0;j<7;j++)sph(.1,0x5a3018,Math.cos(j*.9+i)*.55*(j%2?1:.5),Math.sin(j*.9+i)*.55*(j%2?1:.5),-.13,k,1,1,.5)});
  /* Ofen: Kuppel aus Backstein mit Glut, Bäckerin schiebt ein Blech hinein und heraus */
  {const o=grp(-3.9,0,-7,g);box(4,1.1,2.6,0xb86a4a,0,.55,0,o,true);const k=sph(1.9,0xc87a56,0,1.1,0,o,1.02,1.15,.72);k.castShadow=true;box(2.3,1.7,1.1,0xb86a4a,0,1.9,.95,o,true);for(let i=0;i<7;i++){const a=.2+i*.457;box(.4,.5,.2,i%2?0x9a5238:0xd89070,Math.cos(a)*.98,1.75+Math.sin(a)*.8,1.53,o).rotation.z=a}box(1.5,1,.1,0x2a1410,0,1.75,1.52,o);const gl=new THREE.Mesh(gBox,new THREE.MeshBasicMaterial({color:0xff7a1a}));gl.scale.set(1.3,.26,.1);gl.position.set(0,1.42,1.56);o.add(gl);const F=[-.4,-.1,.2,.45].map((x,j)=>{const f=new THREE.Mesh(gCone,new THREE.MeshBasicMaterial({color:j%2?0xffc040:0xff9a2a}));f.position.set(x,1.75,1.57);f.scale.set(.15,.45,.06);o.add(f);return f});bewegt(o,t=>{F.forEach((f,j)=>{f.scale.y=.4+Math.sin(t*8+j*2)*.13})});o.userData.keep=0;box(1,3.4,1,0xb86a4a,0,4.6,-.6,o,true);box(1.3,.3,1.3,0x8a4a34,0,6.4,-.6,o,true);bdDampf(o,0,6.6,-.6,.9,.3);for(let i=0;i<5;i++)cyl(.16,.9,0x8a5a32,-1.5+i*.34,.2,1.6,o).rotation.x=Math.PI/2;R.kasten(-3.9,-6.8,4,2.8,0);
   const m=euR(R,-3.2,-2.9,Math.PI+.15,4,{schuerze:1,j:0xfaf8f0});m.ar.rotation.x=-1.25;m.al.rotation.x=-1.15;sph(.52,0xfdfcf6,0,.6,0,m.kopf,1,.8,1);const s=grp(-3.9,1.85,-3.4,g);deStab(s,[.5,-.1,.5],[.1,-.06,-.6],.05,0xe8c48e);box(1.2,.06,1,0x8a949e,0,0,-1,s,true);['A','O'].forEach((c,i)=>bdKeks(s,c,-.28+i*.56,.06,-1,.7,-1));bewegt(s,t=>{s.position.z=-3.3-(1+Math.sin(t*.9))*.42})}
  /* Regal mit Blechen A bis I */
  {const r=grp(.2,0,-8,g);[-1.5,1.5].forEach(x=>[-.35,.35].forEach(z=>box(.1,4.2,.1,0x7a848e,x,2.1,z,r,true)));['GHI','DEF','ABC'].forEach((w,i)=>bdBlech(r,0,1+i*1.25,.1,2.9,1,w,.92,.75,i));R.kasten(.2,-8,3.2,1.1,0)}
  /* Riesen-Teigrolle auf dem Teigtisch */
  {const t=grp(4.1,0,-4.5,g);box(3.6,.9,4.6,H,0,.45,0,t,true);box(3.8,.12,4.8,0xe8d0a0,0,.95,0,t,true);const te=bwRund(t,1.7,.08,0xf6e2b0,0,1.05,0,false,2.2);R.kasten(4.1,-4.5,3.8,4.8,0);['T','E','I','G'].forEach((c,i)=>{llFlach(t,c,-1.02+i*.68,1.1,1.35,.8,0xd8b878,0,.1)});
   const r=grp(0,1.62,0,t);const w=grp(0,0,0,r);const c=bwRund(w,.52,2.9,0xd8a868,0,0,0,true);c.rotation.z=Math.PI/2;[-1,1].forEach(s=>{const d=bwRund(w,.54,.1,0xb8824a,s*1.3,0,0);d.rotation.z=Math.PI/2;const e=cyl(.17,.75,0xe0453a,s*1.8,0,0,w,true);e.rotation.z=Math.PI/2;sph(.22,0xe0453a,s*2.2,0,0,w)});for(let i=0;i<4;i++)box(2.4,.05,.1,0xc08a50,0,Math.cos(i*1.571)*.51,Math.sin(i*1.571)*.51,w).rotation.x=i*1.571;bewegt(r,q=>{const z=-.55+Math.sin(q*1.1)*1;r.position.z=z;w.rotation.x=z/.52});
   const b=euR(R,4.1,-7.5,0,9,{schuerze:1,j:0xfaf8f0});armSchwung(b,'ar',1.25,.3,1.1,1.57);armSchwung(b,'al',1.25,.3,1.1,1.57);sph(.52,0xfdfcf6,0,.6,0,b.kopf,1,.8,1)}
  /* Theke links vorn mit Gläsern und Blechen; Verkäufer, Kundschaft */
  {const t=grp(-4.6,0,-.9,g);box(3.3,1.25,1,RO,0,.62,0,t,true);box(3.5,.12,1.2,0xfaf8f0,0,1.3,0,t,true);for(let i=0;i<5;i++)cyl(.22,.06,BD_KEKS,-1.3+i*.65,.65,.52,t).rotation.x=Math.PI/2;bdBlech(t,-.9,1.5,0,1.5,.9,'AB',.7,.3,1);[[.3,0xf6a0cc],[.85,0x9ad4f4],[1.4,0xf7dc6a]].forEach((p,i)=>{glas(.46,.7,.46,p[0],1.72,0,t);for(let j=0;j<5;j++)sph(.12,j%2?BD_KEKS:p[1],p[0]+(j%2-.5)*.18,1.48+j*.1,(j%3-1)*.1,t);cyl(.26,.08,0xe0453a,p[0],2.1,0,t)});R.kasten(-4.6,-.9,3.5,1.2,0);const v=euR(R,-4.9,-2.2,0,12,{schuerze:1});armSchwung(v,'ar',1.4,.25,1.8,0);const c=euR(R,-4.4,1.2,Math.PI,2,{korb:1});euR(R,-5.7,1.3,2.9,10,{s:1})}
  /* Wandschmuck: Ausstecher an Haken, Uhr, Rückseite mit Fenstern und Mehlsäcken */
  ['X','O','M','A'].forEach((c,i)=>{const z=llZeichen(g,c,2.6+i*1.05,3.1,-8.36,.95,.22,0xc4ccd4,0,.05);cyl(.03,.3,0x3a3a40,2.6+i*1.05,4.15,-8.3,g)});
  {const r=deHinten(g,0,-8.82);[-4.4,-1.5,1.5,4.4].forEach((x,i)=>bdFenster(r,x,2.9,0,1.3,1.4,i*2));[-1,1].forEach(s=>{const q=grp(s*6.7,0,-6.3,g);q.rotation.y=s*Math.PI/2;bdFenster(q,0,2.9,0,1.6,1.4,5)});[[-3,0],[-2.1,.1],[3,0]].forEach(p=>{sph(.45,0xf2ecd8,p[0],.5,.5+p[1],r,1,1.2,.8);sph(.16,0xf2ecd8,p[0],1.05,.5+p[1],r)})}
  /* vorn links: Riesenschüssel mit drehendem Rührbesen */
  {const s=grp(-7.2,0,4.4,g);bwRund(s,1,.2,0x6a7480,0,.1,0,true);const sc=new THREE.Mesh(bwGeo('bdSchuessel',()=>new THREE.CylinderGeometry(1,.62,1,20)),mat(0x8ac8e8));sc.position.y=1;sc.scale.set(1.7,1.6,1.7);sc.castShadow=true;s.add(sc);bwRund(s,1.74,.14,0xfaf8f0,0,1.8,0);bwRund(s,1.56,.05,0xf6e2b0,0,1.88,0);const b=grp(0,1.6,0,s);b.rotation.z=.25;const q=grp(.3,0,0,b);for(let i=0;i<3;i++){const t=new THREE.Mesh(bwGeo('bdBesen',()=>new THREE.TorusGeometry(.6,.05,5,14)),mat(0xc4ccd4));t.scale.y=1.5;t.position.y=.8;t.rotation.y=i*1.047;q.add(t)}cyl(.14,1.9,0xe0453a,0,2.6,0,q,true);sph(.17,0xe0453a,0,3.55,0,q);bewegt(b,t=>{b.rotation.y=t*1.5});R.k(-7.2,4.4,1.85);
   const l=grp(-8.6,0,2,g);box(1.4,.5,1.1,H,0,.25,0,l,true);box(1.4,1,.55,H,0,.5,-.28,l,true);R.kasten(-8.6,2,1.4,1.1,0);const m=euFig(-8.6,1.75,.5,heuteO(5,{s:1,y:1}),g);armSchwung(m,'ar',1.6,.35,2.8,0);euR(R,-5,5.6,-1.2,6,{s:1,schuerze:1})}
  /* vorn rechts: Kinder verzieren Riesenkekse */
  {const t=grp(6.4,0,4.1,g),ry=-.45;t.rotation.y=ry;box(4.4,.14,2,0x3a9a8a,0,.95,0,t,true);[[-2,-.8],[2,-.8],[-2,.8],[2,.8]].forEach(p=>box(.14,.9,.14,0x7a5230,p[0],.45,p[1],t));R.kasten(6.4,4.1,4.4,2,ry);['O','M','A'].forEach((c,i)=>bdKeks(t,c,-1.35+i*1.35,1.05,.1,1.4,i+1));[[-1.9,.7,0xf6a0cc],[-.65,-.75,0x9ad4f4],[.7,-.78,0xf7dc6a],[2,.6,0xa8e0a0]].forEach(p=>{cyl(.2,.28,0xfaf8f0,p[0],1.16,p[1],t);cyl(.17,.04,p[2],p[0],1.31,p[1],t)});const c=Math.cos(ry),s=Math.sin(ry),P=(a,b)=>[6.4+a*c+b*s,4.1-a*s+b*c];[[-1.2,-1.65,0,3],[.4,-1.7,0,8],[2.95,0,-Math.PI/2,11]].forEach((p,i)=>{const q=P(p[0],p[1]),m=euR(R,q[0],q[1],ry+p[2],p[3],{s:1});armSchwung(m,'ar',1.15,.25,3+i*.4,i);const z=grp(0,-.82,.08,m.ar);cone(.12,.4,[0xf6a0cc,0x9ad4f4,0xf7dc6a][i],0,-.05,.05,z).rotation.x=Math.PI})}
  /* Riesen-Ausstecher (Umriss aus Blech) und Keksturm als Blickfang, Milchkanne, Mehl */
  [['A',-9.9,-1.2,.35],['O',9.6,-1.6,-.35]].forEach((p,i)=>{const z=llZeichen(g,p[0],p[1],-.1,p[2],3.4,1,0xc4ccd4,p[3],.045);llZeichen(g,p[0],p[1],-.1,p[2],3.4,.3,i?0xf6a0cc:0x9ad4f4,p[3],.085);R.kasten(p[1],p[2],2.6,1,p[3])});
  {let y=0;for(let i=0;i<7;i++){bwRund(g,.95-i*.05,.26,i%2?BD_KEKS:0xb87a3a,4.6+(i%3-1)*.07,y+.13,8.6+(i%2)*.06,true);bwRund(g,.88-i*.05,.08,BD_GUSS[i%5],4.6+(i%3-1)*.07,y+.3,8.6+(i%2)*.06);y+=.34}sph(.2,0xe0302a,4.6,y+.15,8.6,g);R.k(4.6,8.6,1.05)}
  {const q=R.P(-3.9,8.8);kanne(q[0],q[1]);[[-5,8.5],[-5.6,9.1]].forEach(p=>{const w=R.P(p[0],p[1]);sack(w[0],w[1],0xf2ecd8,1.3)})}
  {const f=euFahrrad(8.9,7,.9,0xe0453a,g);box(.6,.45,.6,0xc9a46a,.75,.95,0,f,true);for(let i=0;i<4;i++)cyl(.14,.06,BD_KEKS,.6+(i%2)*.26,1.2+i*.03,(i>1?.12:-.12),f);R.k(8.9,7,.9)}
  euLaeufer(R,[[-2.2,1.8],[2.4,1.6],[3,6.6],[-2.8,6.8]],1.6,0,heuteO(7,{s:1}));
  {const q=R.P(0,0);flieger(q[0],q[1],8,11,0,.42,SV[3][0],SV[3][1]);falter(R.P(-4,6)[0],R.P(-4,6)[1],2,1.7,0,0xec6aa8)}
  [[-10.4,1.4],[10.6,1.6],[-9.2,-6.6],[9.2,-6.4]].forEach(p=>{const q=R.P(p[0],p[1]);busch(q[0],q[1],.85)});
  deRand(R,38,10.9,12.6)}

/* ---------- Stempelwerkstatt: Riesenstempel fährt vom Stempelkissen zum Papier und druckt, Regal mit allen Buchstabenstempeln, Papierbahnen ---------- */
/* Stempel: Platte mit Gummi unten, Holzgriff; Etikett mit dem Buchstaben vorn und hinten auf dem Holz */
function bdStempel(par,x,y,z,s,ch,col,rot){const g=grp(x,y,z,par);g.rotation.y=rot||0;g.scale.setScalar(s);box(2,.2,2,0x3a3a42,0,.1,0,g,true);box(2.1,.75,2.1,0xd8a868,0,.57,0,g,true);box(2.14,.12,2.14,col,0,.9,0,g);[0,Math.PI].forEach(a=>{const q=grp(0,0,0,g);q.rotation.y=a;box(.9,.62,.05,0xfdf8e8,0,.54,1.06,q);llZeichen(q,ch,0,.29,1.1,.5,.04,col,0,.11)});cyl(.36,1.1,0xb8824a,0,1.5,0,g,true);sph(.62,col,0,2.25,0,g,1,.85,1).castShadow=true;cyl(.44,.14,dk(col,.8),0,1.75,0,g);return g}
/* offenes Stempelkissen: Blechdose mit Farbe und Deckel */
function bdKissen(par,x,z,w,d,col,rot){const g=grp(x,0,z,par);g.rotation.y=rot||0;box(w,.4,d,0x3a4450,0,.2,0,g,true);box(w-.24,.1,d-.24,col,0,.42,0,g);const k=grp(0,.4,-d/2,g);k.rotation.x=-.35;box(w,d*.85,.12,0x4a5666,0,d*.425,0,k,true);box(w*.6,d*.4,.04,col,0,d*.45,.07,k);const b=deHinten(k,0,-.06);box(w*.6,d*.4,.04,col,0,d*.45,0,b);return g}
function ortStempelwerkstatt(){const R=rahmen('Stempelwerkstatt'),g=R.g,H=0xb8824a;
  R.sch(0,0,11.9,0xd8c8a0,.04);R.sch(0,.4,10.2,0xeee6d8,.09);
  /* bunte Abdrücke auf dem Boden */
  'AKMSTREBO'.split('').forEach((c,i)=>{const a=i*2.4+.6,q=5.4+((i*5)%4)*1;const x=Math.cos(a)*q,z=1+Math.sin(a)*q*.85;if(z<-3||Math.abs(x)<2.4&&z>6||Math.hypot(x,z)>9.6||x>2.4&&z>1.5||Math.hypot(x-2.9,z+1.6)<3)return;llFlach(g,c,x,.13,z,1.3,dk(LLF[i%8],1.05),(i%5-2)*.18,.1)});
  /* Werkstatt hinten: Dach auf Pfosten, Rückwand mit Regal, 26 Stempel A bis Z */
  {const w=grp(0,0,-7.6,g);box(12.4,.1,5,0xc89a62,0,.07,.2,w);box(12,4.6,.3,0xe8f0f4,0,2.3,-2,w,true);box(12,1,.36,0x3a8ac0,0,.5,-2,w);[-5.8,0,5.8].forEach(x=>{box(.36,4.6,.4,0x7a5230,x,2.3,-1.96,w,true);if(x)box(.36,4.6,.36,0x7a5230,x,2.3,2.3,w,true)});[-1,1].forEach(s=>box(.2,2,4,0x3a8ac0,s*5.8,1,.2,w,true));deDach(w,0,4.6,.15,12.2,4.9,1.9,0x3a78b0,0xe8f0f4);R.kasten(0,-9.6,12,.5,0);[-1,1].forEach(s=>R.kasten(s*5.8,-7.4,.45,4.5,0));
   [1.7,3.1].forEach((y,j)=>{box(11,.12,.8,H,0,y,-1.45,w,true);for(let i=0;i<13;i++){const c=LL_ABC[(1-j)*13+i],x=-4.98+i*.83,f=LLF[(i+j*3)%8];box(.62,.62,.5,0xd8a868,x,y+.37,-1.4,w,true);llZeichen(w,c,x,y+.14,-1.14,.46,.04,f,0,.11);cyl(.1,.2,0x9a6a3a,x,y+.76,-1.4,w);sph(.17,f,x,y+.92,-1.4,w)}});
   const r=deHinten(w,0,-2.17);[-4.2,-1.4,1.4,4.2].forEach((x,i)=>bdFenster(r,x,2.6,0,1.3,1.4,i));[-5.8,5.8].forEach(x=>box(.36,4.6,.1,0x7a5230,x,2.3,.02,r));
   /* Werkbank: kleine Stempel schnitzen und ausprobieren */box(4.4,.14,1.3,H,-3,1.05,.5,w,true);[[-5,0],[-1,0],[-5,1],[-1,1]].forEach(p=>box(.14,1,.14,0x7a5230,p[0],.5,p[1],w));R.kasten(-3,-7.1,4.4,1.3,0);bdStempel(w,-4.6,1.12,.5,.34,'W',LLF[0]);bdStempel(w,-1.5,1.12,.4,.34,'L',LLF[4]);box(1.3,.03,.9,0xfdfcf6,-3,1.14,.6,w);['A','A','A'].forEach((c,i)=>llFlach(w,c,-3.4+i*.4,1.17,.6,.5,LLF[i*2],0,.11));
   box(3.6,.14,1.3,H,3.2,1.05,.5,w,true);[[1.6,0],[4.8,0],[1.6,1],[4.8,1]].forEach(p=>box(.14,1,.14,0x7a5230,p[0],.5,p[1],w));R.kasten(3.2,-7.1,3.6,1.3,0);[0xe0453a,0xf7cc2e,0x3fae55,0x2f8fd8].forEach((c,i)=>{box(.62,.14,.5,0x3a4450,2+i*.78,1.18,.3,w);box(.5,.04,.38,c,2+i*.78,1.26,.3,w)});bdStempel(w,4.4,1.12,.85,.28,'S',LLF[5])}
  {const a=euR(R,-3.4,-8.1,0,6,{schuerze:1});armSchwung(a,'ar',1.2,.2,3.4,0);const s=grp(0,-.82,.1,a.ar);cyl(.05,.4,0xe0453a,0,0,.05,s);const b=euR(R,2.8,-8.1,0,11,{schuerze:1,hr:0x9a948a});armSchwung(b,'ar',1.25,.22,2.6,1);euFig(-3,-5.75,Math.PI,heuteO(9,{s:1}),g);R.k(-3,-5.75,.5)}
  /* Riesen-Stempelpresse: Gerüst, Laufkatze; Kissen links, Papiertisch rechts */
  {const z=-1.6,q=grp(0,0,z,g);[-5.6,5.6].forEach(x=>{box(.5,7.4,.5,0xe0453a,x,3.7,0,q,true);box(.9,.4,2.6,0x8a2a28,x,.2,0,q,true);[-1,1].forEach(s=>deStab(q,[x,.4,s*1.1],[x,2.6,0],.1,0x8a2a28));R.kasten(x,z,.9,2.6,0)});box(11.9,.5,.5,0xe0453a,0,7.4,0,q,true);for(let i=0;i<15;i++)box(.3,.52,.52,0xf7cc2e,-5.2+i*.743,7.4,0,q).scale.x=.18;
   box(3,.55,3,0x3a4450,-2.9,.28,0,q,true);box(2.6,.14,2.6,0x2f8fd8,-2.9,.56,0,q);R.kasten(-2.9,z,3,3,0);box(3.6,.5,3.4,H,2.9,.25,0,q,true);box(3.3,.06,3.1,0xfdfcf6,2.9,.54,0,q);R.kasten(2.9,z,3.6,3.4,0);
   const ab=llFlach(q,'B',2.9,.6,0,2,0x2f8fd8,0,.11);
   const ka=grp(-2.9,0,0,q);box(1,.5,.9,0x3a4450,0,7.4,0,ka,true);[-.3,.3].forEach(x=>{const r=cyl(.2,.8,0xc4ccd4,x,7.75,0,ka);r.rotation.x=Math.PI/2});const st=grp(0,0,0,ka);bdStempel(st,0,0,0,1.15,'B',0xf2902a);const sg=cyl(.1,1,0xc4ccd4,0,4,0,ka,true);
   /* Ablauf in 8 Sekunden: Farbe holen, hinüberfahren, drucken, zurück; das Papier wird neu, wenn der Stempel zurückfährt */
   const gl=u=>u<0?0:u>1?1:u*u*(3-2*u);bewegt(ka,t=>{const p=t%8,x=-2.9+5.8*(gl((p-2)/1.6)-gl((p-6)/1.6)),u=gl((p-0)/.7)-gl((p-1.2)/.7),d=gl((p-3.7)/.7)-gl((p-5)/.8),y=3.6-2.96*Math.max(u,d);ka.position.x=x;st.position.y=y;const o=y+2.9;sg.position.y=(o+7.2)/2;sg.scale.y=7.2-o});ab.userData.keep=1;bewegt(ab,t=>{const p=t%8;ab.scale.setScalar(p>4.4||p<.6?1:.001)});
   const m=euR(R,5.6,1,-2.5,3,{j:0x3a8ac0});armSchwung(m,'ar',1.3,.5,.785*2,0);box(.5,1.2,.4,0x3a4450,5.3,.6,1.9,q,true);const h=grp(5.3,1.2,1.9,q);box(.08,.8,.08,0xc4ccd4,0,.4,0,h);sph(.14,0xe0453a,0,.85,0,h);bewegt(h,t=>{h.rotation.x=Math.sin(t*.785*2)*.4});const k=euR(R,-5.2,.9,2.1,8,{s:1});armSchwung(k,'ar',2.4,.3,3,0)}
  /* Papierbahn am Boden mit HALLO, Kind druckt mit dem Stempel */
  {const b=grp(6.1,0,4.9,g),ry=-.35;b.rotation.y=ry;box(6.4,.06,1.9,0xfdfcf6,-.1,.13,0,b,true);const r=cyl(.42,2,0xfdfcf6,3.1,.44,0,b,true);r.rotation.x=Math.PI/2;const r2=cyl(.16,2.1,H,3.1,.44,0,b);r2.rotation.x=Math.PI/2;R.kasten(6.1+3.1*Math.cos(ry),4.9-3.1*Math.sin(ry),1,2,ry);'HALLO'.split('').forEach((c,i)=>llFlach(b,c,-2.6+i*1.08,.18,0,1.35,LLF[[0,1,3,4,5][i]],0,.11));
   const s=bdStempel(b,2.15,0,-1.6,.42,'O',LLF[5]);const c=Math.cos(ry),n=Math.sin(ry),P=(a,e)=>[6.1+a*c+e*n,4.9-a*n+e*c],w=P(1.1,-1.7);const m=euR(R,w[0],w[1],ry+1.3,1,{s:1});m.ar.rotation.x=-1;m.al.rotation.x=-1;const v=P(2.15,-1.6);R.k(v[0],v[1],.55);bewegt(s,t=>{s.position.y=Math.abs(Math.sin(t*1.6))*.5});bewegt(m.al,t=>{m.al.rotation.x=-1-Math.abs(Math.sin(t*1.6))*.35});bewegt(m.ar,t=>{m.ar.rotation.x=-1-Math.abs(Math.sin(t*1.6))*.35});const e=P(-1.6,-1.8);const k=euR(R,e[0],e[1],ry+.2,12,{s:1});armSchwung(k,'ar',1.6,.3,2,0)}
  /* Stempelkissen in fünf Farben, Farbroller */
  [[-9.3,.2,1.1,0],[-9.2,3.1,1.35,2],[-7.8,5.7,.9,3],[-5.6,7.8,.6,6]].forEach((p,i)=>{bdKissen(g,p[0],p[1],2.2,1.7,LLF[p[3]],p[2]);R.kasten(p[0],p[1],2.2,1.9,p[2])});
  {const m=euR(R,-7.1,2.9,-1.6,13,{schuerze:1});armSchwung(m,'ar',1,.14,2.2,0);const a=grp(0,-.8,.1,m.ar);deStab(a,[0,0,0],[0,-.95,-.2],.05,0x9a6a3a);const r=cyl(.2,.8,LLF[2],0,-1,-.2,a);r.rotation.z=Math.PI/2}
  /* Wäscheleine: bedruckte Blätter trocknen */
  {const A=[-4,9.3],B=[-8.6,-2.6];[[8.6,-3.4],[9.6,1.6]].forEach((p,i)=>{cyl(.12,3.8,0x7a5230,p[0],1.9,p[1],g,true);R.k(p[0],p[1],.25)});deStab(g,[8.6,3.7,-3.4],[9.6,3.7,1.6],.03,0xfaf8f0);const w=Math.atan2(1,5);['M','O','T'].forEach((c,i)=>{const u=.2+i*.3,q=grp(8.6+u,3.68,-3.4+u*5,g);q.rotation.y=w-Math.PI/2;const b=grp(0,0,0,q);box(1.2,1.5,.03,0xfdfcf6,0,-.78,0,b,true);[0,Math.PI].forEach(a=>{const d=grp(0,0,0,b);d.rotation.y=a;llZeichen(d,c,0,-1.35,.03,1.1,.02,LLF[i*3],0,.11)});[-.4,.4].forEach(x=>box(.07,.2,.08,0xe0453a,x,0,0,b));bewegt(b,t=>{b.rotation.x=Math.sin(t*1.8+i)*.16})})}
  /* große Stempel zum Anfassen, ein Kind sitzt obenauf */
  [[-8.7,-3.2,1.05,'D',3,.8],[4.2,9.8,.75,'R',0,-.3],[9.9,4.6,.7,'U',7,-1.1],[-3.9,9.7,.6,'K',5,.3]].forEach(p=>{bdStempel(g,p[0],0,p[1],p[2],p[3],LLF[p[4]],p[5]);R.kasten(p[0],p[1],2.1*p[2],2.1*p[2],p[5])});
  euFig(-8.7,-3.2,.8,heuteO(5,{sitzt:1,y:2.95,s:1}),g);
  euLaeufer(R,[[-2.8,2],[2.2,2],[2,6.4],[-2.8,6.6]],1.7,0,heuteO(4,{s:1,ruck:LLF[1]}));
  {const q=R.P(0,0);flieger(q[0],q[1],8,11,0,.42,SV[0][0],SV[0][1]);llFliegt(q[0],q[1],7,9,1,.5,1)}
  [[-10.6,-.6-2],[10.4,-5.2],[-10.5,5]].forEach(p=>{const q=R.P(p[0],p[1]);busch(q[0],q[1],.75)});
  deRand(R,38,10.9,12.6)}
function etappeBD(){[ortAbcHaeuser,ortSilbenbahnhof,ortSuppenkueche,ortSelbstlautbrunnen,ortKeksbaeckerei,ortStempelwerkstatt].forEach(f=>{try{f()}catch(e){console.error('Fehler in '+f.name+':',e)}})}
/* ---------- Teil fp.js ---------- */
/* ==================== Gebiet Formenpark (6 Orte, Kürzel fp) ==================== */
/* Lokale Koordinaten je Ort: +z zeigt zum Stichweg (Eingang). Der Streifen |x|<2.5 vom Eingang bis etwa zur Mitte bleibt frei. */
const FP_GEO={};
/* Körper oder Fläche aus ebenen Vielecken: fn gibt {f:[[[x,y,z],...],...]} und dazu m (Mitte, Flächen zeigen davon weg), r (Richtung, in die alle zeigen) oder zwei (beidseitig) */
function fpForm(par,key,fn,col,x,y,z,cast){let G=FP_GEO[key];if(!G){const q=fn(),P=[],N=[];
    q.f.forEach(F=>{let n=[0,0,0];for(let i=0;i<F.length;i++){const a=F[i],b=F[(i+1)%F.length];n[0]+=(a[1]-b[1])*(a[2]+b[2]);n[1]+=(a[2]-b[2])*(a[0]+b[0]);n[2]+=(a[0]-b[0])*(a[1]+b[1])}const l=Math.hypot(n[0],n[1],n[2])||1;n=n.map(v=>v/l);
      const r=q.r||(q.m?[F[0][0]-q.m[0],F[0][1]-q.m[1],F[0][2]-q.m[2]]:n),vor=n[0]*r[0]+n[1]*r[1]+n[2]*r[2]>=0;
      for(let i=1;i<F.length-1;i++){const T=[F[0],F[i],F[i+1]],U=[F[0],F[i+1],F[i]],p=(t,s)=>t.forEach(v=>{P.push(v[0],v[1],v[2]);N.push(n[0]*s,n[1]*s,n[2]*s)});if(vor||q.zwei)p(T,1);if(!vor||q.zwei)p(U,-1)}});
    G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(new Float32Array(P),3));G.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(N),3));G.computeBoundingSphere();FP_GEO[key]=G}
  const m=new THREE.Mesh(G,mat(col));m.position.set(x||0,y||0,z||0);if(cast)m.castShadow=true;else m.receiveShadow=true;(par||scene).add(m);return m}
/* viele Vielecke [x,z] flach auf dem Boden als ein Teil */
const fpMosaik=(par,key,polys,col,x,y,z)=>polys.length?fpForm(par,key,()=>({f:polys.map(P=>P.map(p=>[p[0],0,p[1]])),r:[0,1,0]}),col,x,y,z):null;
/* viele Vielecke [x,y] an einer Wand, schauen nach +z */
const fpWand=(par,key,polys,col,x,y,z)=>polys.length?fpForm(par,key,()=>({f:polys.map(P=>P.map(p=>[p[0],p[1],0])),r:[0,0,1]}),col,x,y,z):null;
/* ausgeschnittene Platte (Umriss [x,y], Dicke t, Mitte bei z), auch mit einspringenden Ecken; loch = [x,y,r] */
function fpPlatte(par,key,pts,t,col,x,y,z,loch){let G=FP_GEO[key];if(!G){const s=new THREE.Shape();pts.forEach((p,i)=>i?s.lineTo(p[0],p[1]):s.moveTo(p[0],p[1]));if(loch){const h=new THREE.Path();for(let i=0;i<=14;i++){const a=-i/14*6.2832;i?h.lineTo(loch[0]+Math.cos(a)*loch[2],loch[1]+Math.sin(a)*loch[2]):h.moveTo(loch[0]+loch[2],loch[1])}s.holes.push(h)}
    G=new THREE.ExtrudeGeometry(s,{depth:1,bevelEnabled:false});G.translate(0,0,-.5);FP_GEO[key]=G}const m=new THREE.Mesh(G,mat(col));m.position.set(x||0,y||0,z||0);m.scale.z=t;m.castShadow=true;(par||scene).add(m);return m}
/* Vieleck mit n Ecken um (cx,cy); Vieleck zur Mitte hin verkleinern (Fuge); an einem Fenster abschneiden (beide gewölbt) */
const fpEck=(cx,cy,r,n,a0)=>Array.from({length:n},(_,i)=>{const a=(a0||0)+i/n*6.28319;return[cx+Math.cos(a)*r,cy+Math.sin(a)*r]});
const fpKlein=(P,f)=>{const x=P.reduce((s,p)=>s+p[0],0)/P.length,y=P.reduce((s,p)=>s+p[1],0)/P.length;return P.map(p=>[x+(p[0]-x)*f,y+(p[1]-y)*f])};
function fpClip(P,W){const dir=W.reduce((s,p,i)=>{const q=W[(i+1)%W.length];return s+p[0]*q[1]-q[0]*p[1]},0)>0?1:-1;let A=P;for(let i=0;i<W.length&&A.length;i++){const a=W[i],b=W[(i+1)%W.length],d=p=>dir*((b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0])),B=[];
    A.forEach((p,k)=>{const q=A[(k+1)%A.length],u=d(p),v=d(q);if(u>=0)B.push(p);if(u*v<0)B.push([p[0]+(q[0]-p[0])*u/(u-v),p[1]+(q[1]-p[1])*u/(u-v)])});A=B}
  const F=Math.abs(A.reduce((s,p,i)=>{const q=A[(i+1)%A.length];return s+p[0]*q[1]-q[0]*p[1]},0))/2;return A.length>2&&F>.012?A:[]}
/* Kreisring flach auf dem Boden */
const fpRing=(par,r0,r1,col,x,y,z,n)=>{n=n||48;return fpMosaik(par,'ring'+r0+'|'+r1+'|'+n,Array.from({length:n},(_,i)=>{const a=i/n*6.28319,b=(i+1)/n*6.28319;return[[Math.cos(a)*r0,Math.sin(a)*r0],[Math.cos(a)*r1,Math.sin(a)*r1],[Math.cos(b)*r1,Math.sin(b)*r1],[Math.cos(b)*r0,Math.sin(b)*r0]]}),col,x,y,z)};
const fpKugel=(par,r,col,x,y,z)=>{const m=mesh(bwGeo('fpKugel',()=>new THREE.SphereGeometry(1,18,12)),col,x,y,z,r,r,r,par,true);return m};
const fpG40=()=>bwGeo('fpRund40',()=>new THREE.CylinderGeometry(1,1,1,40)),fpGReif=()=>bwGeo('fpHula',()=>new THREE.TorusGeometry(.7,.06,5,16)),fpGBand=()=>bwGeo('fpMurm',()=>new THREE.TorusGeometry(.43,.13,6,16));
/* helle Farbe, die auch im Schatten leuchtet (Flügel, Magnetteile); transparent:true nur, damit sie beim Verschmelzen erhalten bleibt */
const FP_HELL={},fpHell=c=>{if(!FP_HELL[c]){const m=new THREE.MeshLambertMaterial({color:c,transparent:true});m.emissive.setHex(c).multiplyScalar(.42);FP_HELL[c]=m}return FP_HELL[c]};
/* weiche Stufe 0 bis 1 */
const fpWeich=u=>{u=u<0?0:u>1?1:u;return u*u*(3-2*u)};
/* Rinne mit halbrundem Querschnitt entlang der Punkte [x,y,z] (Höhe = Rand) */
function fpRinne(par,key,P,r,col){return fpForm(par,key,()=>{const f=[],n=P.length,S=P.map((p,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(n-1,i+1)],dx=b[0]-a[0],dz=b[2]-a[2],l=Math.hypot(dx,dz)||1;return[-dz/l,dx/l]}),pt=(i,a,q)=>[P[i][0]+S[i][0]*Math.cos(a)*q,P[i][1]+Math.sin(a)*q,P[i][2]+S[i][1]*Math.cos(a)*q],K=5;
    for(let i=0;i<n-1;i++)for(let k=0;k<K;k++){const a=Math.PI*(1+k/K),b=Math.PI*(1+(k+1)/K);f.push([pt(i,a,r),pt(i+1,a,r),pt(i+1,b,r),pt(i,b,r)])}
    for(let i=0;i<n-1;i++)[Math.PI,2*Math.PI].forEach(a=>f.push([pt(i,a,r-.02),pt(i+1,a,r-.02),pt(i+1,a,r+.1),pt(i,a,r+.1)]));return{f,zwei:1}},col,0,0,0,true)}
/* Kind klettert an einer schrägen Fläche; S = Gruppe am Fuß der Fläche, y zeigt die Fläche hinauf, z von der Fläche weg */
function fpKletterer(S,i,x,y0,y1,ph){const m=euFig(x,y0,Math.PI,heuteO(i,{s:1}),S);m.g.position.z=.5;bewegt(m.g,t=>{m.g.position.y=y0+(y1-y0)*(.5+.5*Math.sin(t*.45+ph));const q=Math.sin(t*3+ph);m.al.rotation.x=-2.3-q*.5;m.ar.rotation.x=-2.3+q*.5;m.bl.rotation.x=-.5+q*.4;m.br.rotation.x=-.5-q*.4});return m}
/* Kanten eines Körpers als Stäbe mit Kugeln an den Ecken */
function fpKanten(par,E,K,r,col,kcol){K.forEach(k=>deStab(par,E[k[0]],E[k[1]],r,col));if(kcol!=null)E.forEach(e=>sph(r*2.1,kcol,e[0],e[1],e[2],par))}
const FP_WE=[[-1,0,-1],[1,0,-1],[1,0,1],[-1,0,1],[-1,2,-1],[1,2,-1],[1,2,1],[-1,2,1]],FP_WK=[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];
const fpSk=(E,a,b,c)=>E.map(e=>[e[0]*a,e[1]*(b==null?a:b),e[2]*(c==null?a:c)]);
let FP_BLASE=null;const fpBlase=(par,r,x,y,z)=>{FP_BLASE=FP_BLASE||new THREE.MeshLambertMaterial({color:0xd8f0ff,transparent:true,opacity:.42,depthWrite:false});const m=new THREE.Mesh(gSph,FP_BLASE);m.position.set(x,y,z);m.scale.setScalar(r);(par||scene).add(m);return m};

/* ---------- Park der Körper: Pyramide, Kegel mit Wendelrutsche, Zylinderturm, Kugel, Würfelhaus, Quader, Prisma; Körpernetze am Boden, ein Würfelnetz faltet sich ---------- */
function ortKoerperpark(){const R=rahmen('Park der Körper'),g=R.g,W=0xfaf8f0;
  R.sch(0,0,13.8,0x9cc86a,.04);R.sch(0,-.2,11.6,0xe6ddf2,.09);
  /* eingelegte Formen im Boden: Kreis, Quadrat, Dreieck im Wechsel */
  {const L=[[],[],[]];for(let i=0;i<42;i++){const a=i/42*6.283,x=Math.cos(a)*10.9,z=-.2+Math.sin(a)*10.9;if(Math.abs(x)<2.2&&z>0)continue;L[i%3].push(i%3===0?fpEck(x,z,.42,12):i%3===1?fpEck(x,z,.52,4,a+.785):fpEck(x,z,.56,3,a))}L.forEach((p,i)=>fpMosaik(g,'kpForm'+i,p,[0xf7cc2e,0x2f8fd8,0xe0453a][i],0,.11,0))}
  fpRing(g,3.5,3.7,0xb8a4dc,0,.11,-.2);fpRing(g,7.6,7.75,0xc8b8e4,0,.11,-.2);
  /* Pyramide mit quadratischer Grundfläche als Kletterberg */
  {const a=6.4,h=6,c=a/2,p=grp(0,0,-8.4,g),E=[[-c,0,-c],[c,0,-c],[c,0,c],[-c,0,c],[0,h,0]];fpForm(p,'pyramide',()=>({m:[0,h/4,0],f:[[E[0],E[1],E[4]],[E[1],E[2],E[4]],[E[2],E[3],E[4]],[E[3],E[0],E[4]]]}),0xf2902a,0,.06,0,true);
   fpKanten(p,E.map(e=>[e[0],e[1]+.1,e[2]]),[[0,1],[1,2],[2,3],[3,0],[0,4],[1,4],[2,4],[3,4]],.1,W,W);
   const lean=Math.atan2(c,h);[0,1,2,3].forEach(k=>{const d=grp(0,0,0,p);d.rotation.y=k*Math.PI/2;const S=grp(0,.06,c,d);S.rotation.x=-lean;for(let j=0;j<13;j++){const y=.7+j*.42,w=c*(1-y/6.8)-.35,x=(j%2?1:-1)*w*(.35+.5*((j*5)%3)/2);sph(.15,LLF[(j*3+k)%8],x,y,.04,S,1,.8,.8)}if(k===0)fpKletterer(S,3,-.5,.3,2.9,0);if(k===3)fpKletterer(S,10,.4,.2,2.2,2)});R.kasten(0,-8.4,6.5,6.5,0)}
  /* Kegel mit Wendelrutsche */
  {const r=2.7,h=7.4,k=grp(-7.6,0,-6.2,g);mesh(bwGeo('fpKegel',()=>new THREE.ConeGeometry(1,1,20)),0xe0453a,0,h/2+.06,0,r,h,r,k,true);bwRund(k,r+.12,.16,W,0,.14,0);
   const P=[];for(let i=0;i<=46;i++){const u=i/46,y=5.3-4.75*u,a=.6+u*9.6,q=r*(1-(y-.1)/h)+.72;P.push([Math.cos(a)*q,y+.42,Math.sin(a)*q])}fpRinne(k,'wendel',P,.56,0xf7cc2e);
   for(let i=4;i<46;i+=6){const p=P[i],q=Math.hypot(p[0],p[2]);deStab(k,[p[0]/q*(q-.95),p[1]-.9,p[2]/q*(q-.95)],[p[0],p[1]-.55,p[2]],.07,W);if(p[1]>1.4)cyl(.07,p[1]-.55,W,p[0],(p[1]-.55)/2,p[2],k)}
   const w=grp(0,0,0,k);w.rotation.y=Math.PI/2-.6;const l=sph(.62,0x5a1a18,0,5.75,.62,w,1,1.1,.4);const d=grp(0,0,0,k);d.rotation.y=.9;const tu=box(1.3,2.5,.16,0x2f8fd8,0,1.3,2.2,d,true);tu.rotation.x=-.35;sph(.09,W,.4,1.3,2.34,d);
   [[2.4,.55],[4.4,.42]].forEach((q,i)=>{const f=grp(0,0,0,k);f.rotation.y=2.6+i*1.4;sph(q[1],0xbfe4f6,0,q[0],r*(1-q[0]/h)-.06,f,1,1,.3)});
   const m=euFig(0,0,0,heuteO(5,{sitzt:1,s:1}),k);m.al.rotation.x=-2.7;m.ar.rotation.x=-2.7;bewegt(m.g,t=>{const u=Math.min(.999,((t*.13)%1)*1.12),f=u*u*.35+u*.65,i=Math.min(44,Math.floor(f*46)),v=f*46-i,a=P[i],b=P[i+1];m.g.position.set(a[0]+(b[0]-a[0])*v,a[1]+(b[1]-a[1])*v-1.2,a[2]+(b[2]-a[2])*v);m.g.rotation.y=Math.atan2(b[0]-a[0],b[2]-a[2])});R.k(-7.6,-6.2,3.7)}
  /* Zylinder als Aussichtsturm */
  {const r=2.2,h=5.8,k=grp(7.7,0,-7.3,g);bwRund(k,r,h,0x2f8fd8,0,h/2+.06,0,true);bwRund(k,r+.1,.2,W,0,.18,0);bwRund(k,r+.1,.2,W,0,h,0);bwRund(k,r-.1,.06,0x8ac4ec,0,h+.14,0);for(let i=0;i<12;i++){const a=i/12*6.283;cyl(.06,1.1,W,Math.cos(a)*2.05,h+.6,Math.sin(a)*2.05,k)}const t=new THREE.Mesh(new THREE.TorusGeometry(2.05,.07,5,20),mat(W));t.position.y=h+1.15;t.rotation.x=Math.PI/2;k.add(t);
   const v=grp(0,0,0,k);v.rotation.y=-.8;box(1.3,2.8,.2,0xf7cc2e,0,1.45,2.14,v,true);sph(.1,0x7a5230,.42,1.4,2.28,v);[2.2,-2.2,Math.PI].forEach((a,i)=>{const f=grp(0,0,0,k);f.rotation.y=a-.8;[1.7,3.9].forEach(y=>{const c=cyl(.55,.1,W,0,y,2.15,f);c.rotation.x=Math.PI/2;const e=cyl(.43,.12,0xbfe4f6,0,y,2.17,f);e.rotation.x=Math.PI/2})});{const c=cyl(.55,.1,W,0,4.2,2.15,v);c.rotation.x=Math.PI/2;const e=cyl(.43,.12,0xbfe4f6,0,4.2,2.17,v);e.rotation.x=Math.PI/2}
   const m=euFig(-.6,.9,-.6,heuteO(1,{s:1,y:h+.17}),k);armSchwung(m,'ar',2.6,.4,4,0);const n=euFig(.9,.2,-.2,heuteO(12,{y:h+.17}),k);n.al.rotation.x=-1.2;R.k(7.7,-7.3,2.35)}
  /* Kugel zum Anlehnen und Klettern */
  {const k=grp(-10.2,0,1,g);bwRund(k,1.5,.4,0x7a55c8,0,.2,0,true);fpKugel(k,2.1,0x3fae55,0,2.3,0);const T=(rx,ry)=>{const t=new THREE.Mesh(bwGeo('fpReif',()=>new THREE.TorusGeometry(2.1,.06,5,26)),mat(W));t.position.y=2.3;t.rotation.set(rx,ry,0);k.add(t)};T(Math.PI/2,0);T(0,0);T(0,Math.PI/2);R.k(-10.2,1,2.1)}
  /* Würfel als Spielhaus: alle Kanten gleich lang, vorn offen (zur Mitte) */
  {const a=4.4,q=grp(10.1,0,.4,g),F=0x20a8a0;q.rotation.y=-Math.PI/2;const ou=[[-a/2,0],[a/2,0],[a/2,a],[-a/2,a]];
   [-1,1].forEach(s=>{const v=grp(s*(a/2-.1),.06,0,q);v.rotation.y=Math.PI/2;fpPlatte(v,'wuerfelLoch',ou,.2,F,0,0,0,[0,2.3,.95])});box(a,a,.2,dk(F,.9),0,a/2+.06,-a/2+.1,q,true);box(a,.2,a,F,0,a-.04,0,q,true);box(a-.1,.08,a-.1,0xf6ecd2,0,.12,0,q);
   fpKanten(q,fpSk(FP_WE,a/2).map(e=>[e[0],e[1]+.1,e[2]]),FP_WK,.11,W,W);
   [[-1.2,-1.2,LLF[0]],[1.2,-1.3,LLF[2]]].forEach(p=>{box(.9,.9,.9,p[2],p[0],.6,p[1],q,true)});const m=euFig(-1.2,-1.1,0,heuteO(7,{sitzt:1,y:1.05,s:1}),q);armSchwung(m,'al',1.1,.2,2,0);const u=llWuerfel(q,0,.16,-1.4,.7,5,LLF[6],.4,W);
   R.kasten(12.2,.4,.3,4.4,0);R.kasten(10.1,2.5,4.4,.3,0);R.kasten(10.1,-1.7,4.4,.3,0);R.k(11.3,-.8,.5);R.k(11.4,1.6,.5);R.k(11.5,.4,.4);
   const o=euR(R,9,4.2,2.4,4,{s:1});armSchwung(o,'ar',1.5,.3,2,1)}
  /* Prisma mit dreieckiger Grundfläche, liegt wie ein Zelt, mit Kletternetz */
  {const b=2,h=3.4,l=2.3,p=grp(-8.2,0,6.5,g);p.rotation.y=.85;const E=[[-b,0,l],[b,0,l],[0,h,l],[-b,0,-l],[b,0,-l],[0,h,-l]];fpForm(p,'prisma',()=>({m:[0,h/3,0],f:[[E[0],E[1],E[2]],[E[3],E[4],E[5]],[E[0],E[3],E[5],E[2]],[E[1],E[4],E[5],E[2]]]}),0xec6aa8,0,.06,0,true);fpKanten(p,E.map(e=>[e[0],e[1]+.1,e[2]]),[[0,1],[1,2],[2,0],[3,4],[4,5],[5,3],[0,3],[1,4],[2,5]],.1,W,W);
   const lean=Math.atan2(b,h),len=Math.hypot(b,h);[1,-1].forEach(s=>{const d=grp(0,0,0,p);d.rotation.y=s*Math.PI/2;const S=grp(0,.06,b,d);S.rotation.x=-lean;for(let i=0;i<5;i++)box(.07,len-.3,.07,0xf7e8b8,-1.7+i*.85,len/2,.05,S);for(let i=0;i<5;i++)box(4,.07,.07,0xf7e8b8,0,.55+i*.72,.07,S);if(s>0)fpKletterer(S,14,.5,.1,1.5,1)});R.kasten(-8.2,6.5,4.3,4.8,.85)}
  /* Quader als Sitzbank-Riese mit Stufe */
  {const q=grp(8.5,0,7,g);q.rotation.y=-.6;const w=5,h=1.8,d=2.2;box(w,h,d,0x7a55c8,0,h/2+.06,0,q,true);fpKanten(q,FP_WE.map(e=>[e[0]*w/2,e[1]*h/2+.1,e[2]*d/2]),FP_WK,.09,W,W);box(1.1,.9,.8,0xb8a4dc,2,.5,-1.5,q,true);[-1.5,.1].forEach((x,i)=>{const m=euFig(x,.75,0,heuteO(8+i*3,{sitzt:1,y:h+.1,s:1}),q);if(i)armSchwung(m,'ar',2.2,.4,3,1);else m.ar.rotation.x=-.5;sph(.3,LLF[i*2+1],x+.78,h+.4,.2,q)});R.kasten(8.5,7,5.1,2.3,-.6);R.k(9.3,4.6,.6)}
  /* Würfelnetz auf dem Podest: klappt sich zum Würfel zusammen und wieder auf (gegenüberliegende Flächen haben dieselbe Farbe) */
  {const a=1.4,k=grp(0,0,-.2,g);bwRund(k,3,.3,W,0,.2,0,true);bwRund(k,2.86,.06,0xd8cdea,0,.36,0);const N=grp(0,.42,.7,k),pl=(p,z,x,c)=>{box(a-.04,.09,a-.04,c,x,.06,z,p,true);box(a-.34,.03,a-.34,dk(c,1.18),x,-.0,z,p);box(a-.34,.03,a-.34,dk(c,1.18),x,.115,z,p)};
   pl(N,0,0,0xe0453a);const r=grp(a/2,0,0,N),l=grp(-a/2,0,0,N),v=grp(0,0,a/2,N),h=grp(0,0,-a/2,N),o=grp(0,0,-a,h);pl(r,0,a/2,0xf7cc2e);pl(l,0,-a/2,0xf7cc2e);pl(v,a/2,0,0x2f8fd8);pl(h,-a/2,0,0x2f8fd8);pl(o,-a/2,0,0xe0453a);
   const w=t=>{const u=(t*.11)%1;return Math.PI/2*(u<.5?fpWeich((u-.08)/.32):1-fpWeich((u-.6)/.32))};[[r,'z',1],[l,'z',-1],[v,'x',-1],[h,'x',1],[o,'x',1]].forEach(q=>bewegt(q[0],t=>{q[0].rotation[q[1]]=q[2]*w(t)}));R.k(0,-.2,3)}
  /* Körpernetze als Bodenbilder, jeweils vor ihrem Körper, im richtigen Verhältnis */
  {const netz=(x,z,rot,key,P,col)=>{const q=grp(x,0,z,g);q.rotation.y=rot;P.forEach((L,i)=>{fpMosaik(q,key+'r'+i,L.map(p=>fpKlein(p,1.06)),W,0,.135,0);fpMosaik(q,key+i,L.map(p=>fpKlein(p,.95)),i?dk(col,1.25):col,0,.16,0)})},rect=(x,z,w,d)=>[[x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2]];
   {const a=.95,c=a/2,s=a*6.8/6.4;netz(4.3,-3.5,.2,'nPyr',[[rect(0,0,a,a)],[[[-c,-c],[c,-c],[0,-c-s]],[[-c,c],[c,c],[0,c+s]],[[-c,-c],[-c,c],[-c-s,0]],[[c,-c],[c,c],[c+s,0]]]],0xf2902a)}
   {const r=.5,h=r*5.8/2.2;netz(7.2,-3.4,-.2,'nZyl',[[rect(0,0,2*Math.PI*r,h)],[fpEck(0,-h/2-r,r,18),fpEck(0,h/2+r,r,18)]],0x2f8fd8)}
   {const s=2,r=s*2.7/Math.hypot(2.7,7.4),w=Math.PI*2*r/s;netz(-4.6,-1.7,-.5,'nKeg',[[[[0,0]].concat(Array.from({length:13},(_,i)=>{const a=Math.PI/2-w/2+w*i/12;return[Math.cos(a)*s,Math.sin(a)*s]}))],[fpEck(0,s+r,r,18)]],0xe0453a)}
   {const f=.27,b=4*f,s=Math.hypot(2,3.4)*f,l=4.6*f,h=3.4*f;netz(-5.2,3.6,.3,'nPri',[[rect(0,0,b,l),rect(-b/2-s/2,0,s,l),rect(b/2+s/2,0,s,l)],[[[-b/2,-l/2],[b/2,-l/2],[0,-l/2-h]],[[-b/2,l/2],[b/2,l/2],[0,l/2+h]]]],0xec6aa8)}
   {const f=.36,w=5*f,h=1.8*f,d=2.2*f;netz(5.1,3.3,-.3,'nQua',[[rect(0,0,w,d),rect(0,-d-h,w,d)],[rect(0,-d/2-h/2,w,h),rect(0,d/2+h/2,w,h),rect(-w/2-h/2,0,h,d),rect(w/2+h/2,0,h,d)]],0x7a55c8)}}
  /* Kantenmodelle auf dem Tisch, Frau zeigt sie */
  {const q=grp(-4.6,0,9.7,g);q.rotation.y=.45;tischL(q,0,0,3.4,1.3,0xe8c48e);const s=.42,A=grp(-.95,1.08,0,q);fpKanten(A,fpSk(FP_WE,s),FP_WK,.035,0x2f8fd8,0xe0453a);const B=grp(.15,1.08,0,q);fpKanten(B,[[-.45,0,-.45],[.45,0,-.45],[.45,0,.45],[-.45,0,.45],[0,.95,0]],[[0,1],[1,2],[2,3],[3,0],[0,4],[1,4],[2,4],[3,4]],.035,0xf2902a,0x3fae55);const C=grp(1.15,1.08,0,q);fpKanten(C,[[-.35,0,.35],[.35,0,.35],[0,.62,.35],[-.35,0,-.35],[.35,0,-.35],[0,.62,-.35]],[[0,1],[1,2],[2,0],[3,4],[4,5],[5,3],[0,3],[1,4],[2,5]],.035,0xec6aa8,0xf7cc2e);R.kasten(-4.6,9.7,3.5,1.4,.45);
   const m=euR(R,-5.4,8.3,.4,2,{j:0x2a8a8a});armSchwung(m,'ar',1.3,.25,1.8,0);const k=euR(R,-3.4,11.2,-2.8,6,{s:1});armSchwung(k,'al',1.4,.2,2.2,1)}
  /* Seifenwanne: Kind taucht das Würfelmodell ein, Seifenblasen steigen auf */
  {const q=grp(4.6,0,9.6,g);cyl(.95,.7,0x8ac4ec,0,.35,0,q,true);cyl(.84,.06,0xdff2fb,0,.72,0,q);for(let i=0;i<9;i++)sph(.14+(i%3)*.04,W,Math.cos(i*.7)*.62,.78,Math.sin(i*.7)*.62,q);R.k(4.6,9.6,1);
   const w=grp(0,1.5,0,q);fpKanten(w,fpSk(FP_WE,.4),FP_WK,.035,0xe0453a,0xf7cc2e);cyl(.03,.9,0x7a5230,0,1.2,0,w);box(.82,.02,.82,W,0,.4,0,w).visible=false;bewegt(w,t=>{w.position.y=1.15+.6*Math.sin(t*1.1)});const m=euR(R,5.9,10.4,-2.2,9,{s:1});bewegt(m.ar,t=>{m.ar.rotation.x=-1.55-.25*Math.sin(t*1.1)});
   const n=euR(R,3.7,8.2,.6,0,{s:1});n.ar.rotation.x=-1.9;const st=grp(0,-.85,.1,n.ar);cyl(.03,.5,0xe0453a,0,-.1,0,st);
   const B=[0,1,2,3,4].map(i=>fpBlase(q,.22+i*.07,0,2,0));bewegt(B[0],t=>B.forEach((b,i)=>{const u=(t*.1+i*.2)%1;b.position.set(-.6+Math.sin(u*9+i*2)*.7+(i-2)*.5*u,1.6+u*6,-.4+Math.cos(u*7+i)*.7);b.scale.setScalar((.22+i*.07)*Math.min(1,u*7)*Math.min(1,(1-u)*9)+.001)}));B.forEach(b=>{b.userData.keep=1})}
  euLaeufer(R,fpEck(0,-.2,4.25,16),1.9,0,heuteO(13,{s:1,ruck:LLF[0]}));
  [[-12.3,-2.6,0,.62],[12.6,-3.6,2,.7],[-3.9,-12.2,2,.72],[4.5,-12.2,1,.6],[-12.4,4.6,1,.5],[12.2,4.6,0,.55]].forEach(p=>{const q=R.P(p[0],p[1]);llFormbaum(q[0],q[1],p[2],p[3])});
  {const q=R.P(0,-3);flieger(q[0],q[1],9,10.5,0,.4,SV[0][0],SV[0][1]);falter(R.P(-4,6)[0],R.P(-4,6)[1],3,1.8,0,0xf6d030)}
  deRand(R,44,12,13.8)}

/* ---------- Spiegelgarten: links und rechts der Achse alles spiegelgleich; Spiegelrahmen, Riesenschmetterling, Figurenpaare ---------- */
/* zwei Figuren, die sich wie Bild und Spiegelbild bewegen; fn(innen, aussen, m, s) setzt die Bewegung (innen = Arm zur Achse) */
function fpPaar(R,x,z,rot,i,o,fn){return[-1,1].map(s=>{const m=euR(R,s*x,z,s*rot,i,o);fn(s>0?m.al:m.ar,s>0?m.ar:m.al,m,s);return m})}
function ortSpiegelgarten(){const R=rahmen('Spiegelgarten'),g=R.g,GO=0xe0b040,W=0xfaf8f0,ZW=fn=>[-1,1].forEach(fn);
  R.sch(0,0,12.9,0x88c062,.04);ZW(s=>fpMosaik(g,'spHalb'+s,[Array.from({length:21},(_,i)=>{const a=-Math.PI/2+Math.PI*i/20;return[s*(Math.cos(a)*11.2+.02),Math.sin(a)*11.2]})],s<0?0xdcd0ec:0xdcd0ec,0,.08,0));
  /* Achse: heller Streifen mit roten Strichen */
  box(1.5,.04,21,0xfdf6e0,0,.09,.2,g);for(let i=0;i<15;i++)box(.16,.04,.9,0xe0453a,0,.115,-9.6+i*1.4,g);
  /* Bodenmuster: Flügelformen und Rauten, je Seite gespiegelt */
  ZW(s=>{const M=P=>P.map(p=>[s*p[0],p[1]]),bl=(x,z,a,l,w)=>M(Array.from({length:14},(_,i)=>{const t=i/14*6.283,u=Math.cos(t)*l,v=Math.sin(t)*w*(1+.35*Math.cos(t));return[x+Math.cos(a)*u-Math.sin(a)*v,z+Math.sin(a)*u+Math.cos(a)*v]}));
    fpMosaik(g,'spA'+s,[bl(5.6,4.6,-.5,1.5,.6),bl(5.8,7,.4,1.4,.55),bl(2.6,9,1.1,1,.4)],0xec6aa8,0,.105,0);fpMosaik(g,'spB'+s,[bl(8,5,.2,1.1,.4),bl(4.6,-.4,-.9,1.2,.5),bl(4.4,-5.6,.6,1.3,.5)],0x7a55c8,0,.105,0);fpMosaik(g,'spC'+s,[0,1,2,3,4,5].map(i=>M(fpEck(1.35,8.4-i*3.3,.36,4))),0xf2902a,0,.105,0)});
  /* zwei Spiegelrahmen genau auf der Achse: links das Ding, rechts sein Spiegelbild */
  [[2.3,0],[-3.7,1]].forEach(f=>{const q=grp(0,0,f[0],g);box(.36,.5,3.9,GO,0,.35,0,q,true);box(.36,.34,3.9,GO,0,4.75,0,q,true);[-1,1].forEach(s=>{box(.36,4.6,.34,GO,0,2.5,s*1.8,q,true);sph(.3,GO,0,5.05,s*1.8,q);box(1.5,.2,.5,dk(GO,.8),0,.2,s*1.6,q,true);for(let i=0;i<4;i++)sph(.15,[0xe0453a,0x2f8fd8][i%2],0,1.1+i*1.05,s*1.8,q,1.4,1,1)});sph(.4,0xec6aa8,0,5,0,q,.7,1,1);[-1,1].forEach(s=>sph(.3,GO,0,4.96,s*.6,q,.7,.8,1.2));glas(.06,4,3.3,0,2.6,0,q);R.kasten(0,f[0],.7,4,0)});
  /* Figurenpaare: winken, Ball heben, tanzen mit Reifen, Hecke schneiden */
  fpPaar(R,2.9,2.3,-Math.PI/2,5,{s:1,st:'zoepfe'},(a,b)=>{bewegt(a,t=>{a.rotation.x=-2.4-.5*Math.sin(t*3)});bewegt(b,t=>{b.rotation.x=-.4-.4*Math.sin(t*1.5)})});
  fpPaar(R,3,-3.7,-Math.PI/2,2,{st:'kurz',lang:false},(a,b,m)=>{const k=grp(0,-.95,.15,a);sph(.4,0xf7cc2e,0,0,0,k);bewegt(a,t=>{a.rotation.x=-1.7-.9*Math.sin(t*1.6)});b.rotation.x=-.3;bewegt(m.kopf,t=>{m.kopf.rotation.x=-.12-.2*Math.sin(t*1.6)})});
  fpPaar(R,5.4,-6.6,.5,9,{s:1,st:'pferd'},(a,b,m,s)=>{const rr=grp(0,-1.5,0,b),t0=new THREE.Mesh(fpGReif(),mat(0xe0453a));t0.rotation.y=Math.PI/2;rr.add(t0);bewegt(b,t=>{b.rotation.x=-1.2-.6*Math.sin(t*2.2)});bewegt(m.g,t=>{m.g.position.y=Math.abs(Math.sin(t*2.2))*.4;m.g.position.x=s*(5.4+.35*Math.sin(t*1.1))})});
  fpPaar(R,8.5,2.8,.95,11,{schuerze:1,st:'kurz',lang:false},(a,b)=>{[a,b].forEach((q,i)=>{const k=grp(0,-.8,.1,q);box(.06,.8,.1,0x9aa4ae,0,-.2,.1,k);bewegt(q,t=>{q.rotation.x=-1.5-.16*Math.sin(t*5)*(i?1:-1)})})});
  /* Riesenschmetterling am Kopf der Achse: beide Flügel deckungsgleich gespiegelt */
  {const B=grp(0,0,-9.6,g);cyl(.3,2.4,0x5a3a28,0,1.2,0,B,true);sph(.62,0x5a3a28,0,3.2,0,B,.8,2.1,.8).castShadow=true;sph(.6,0x6a4632,0,5,0,B,.95,1.1,.95);sph(.56,0x7a5238,0,6,.05,B).castShadow=true;ZW(s=>{sph(.13,W,s*.22,6.1,.5,B);sph(.07,0x1a1a1a,s*.22,6.1,.62,B);deStab(B,[s*.16,6.4,0],[s*.95,7.8,.1],.05,0x5a3a28);sph(.16,0xf7cc2e,s*.97,7.85,.1,B)});box(.3,.05,.05,0xe0453a,0,5.82,.58,B);for(let i=0;i<3;i++)bwRund(B,.52-i*.05,.16,0xf7cc2e,0,3.9-i*.65,0);
   const OB=spl([[.2,4.6],[1.4,6.6],[3.4,8.3],[5.2,8.2],[5.7,6.6],[4.8,5],[3,4.2],[1.2,4.1],[.2,4.2]],.6),UN=spl([[.2,4.1],[1.6,4],[3.4,3.7],[4.4,2.6],[4,1.2],[2.8,.7],[1.5,1.5],[.6,3],[.2,3.6]],.6);
   ZW(s=>{const M=P=>P.slice(0,-1).map(p=>[s*p[0],p[1]]),f=grp(0,0,0,B);fpPlatte(f,'flO'+s,M(OB),.22,0xf2902a).material=fpHell(0xf2902a);fpPlatte(f,'flU'+s,M(UN),.22,0xe0453a).material=fpHell(0xe0453a);const in1=(P,q)=>{const c=fpKlein(P.slice(0,-1),q);return c.map(p=>[s*p[0],p[1]])};fpPlatte(f,'flOi'+s,in1(OB,.74),.28,0xf7cc2e).material=fpHell(0xf7cc2e);fpPlatte(f,'flUi'+s,in1(UN,.72),.28,0xec6aa8).material=fpHell(0xec6aa8);
     [[4.2,7,.62,0x2f8fd8],[2.6,5.9,.46,0x2f8fd8],[4.3,5.8,.3,0x3fae55],[2.9,2.4,.56,0x7a55c8],[1.9,3.2,.28,0xf7cc2e]].forEach(p=>{const c=bwRund(f,p[2],.36,p[3],s*p[0],p[1],0);c.rotation.x=Math.PI/2;const d=bwRund(f,p[2]*.45,.42,W,s*p[0],p[1],0);d.rotation.x=Math.PI/2});bewegt(f,t=>{f.rotation.y=-s*(.22+.22*Math.sin(t*1.5))})});R.kasten(0,-9.6,1.6,1.4,0);R.k(-3.2,-9.6,.6);R.k(3.2,-9.6,.6);R.linie(-5,-9.4,5,-9.4,.3)}
  /* Blumenbeet unter dem Schmetterling, Reihen je Seite gleich */
  ZW(s=>{for(let i=0;i<15;i++){const x=.8+(i%5)*.95,z=-8.3-Math.floor(i/5)*.95-(i%5)*.06,c=[0xf7cc2e,0xec6aa8,0x7a55c8][Math.floor(i/5)];R.i('cyl',s*x,.22,z,.035,.36,.035,0x3f9a46);R.i('blm',s*x,.46,z,.2,.16,.2,c)}});
  /* Kaleidoskope: sechsfach gespiegeltes Muster, links und rechts drehen sie gegengleich */
  ZW(s=>{const q=grp(s*8.4,0,-5.4,g);q.rotation.y=-s*.85;[-.8,.8].forEach(z=>{deStab(q,[-.9,0,z],[0,2.2,z],.1,W);deStab(q,[.9,0,z],[0,2.2,z],.1,W)});const r=grp(0,2.5,0,q);const t=bwRund(r,1.5,2.6,0x2a5aa8,0,0,0,true);t.rotation.x=Math.PI/2;[-1.25,1.25].forEach(z=>{const c=bwRund(r,1.6,.24,GO,0,0,z,true);c.rotation.x=Math.PI/2});
    [1,-1].forEach(v=>{const d=grp(0,0,v*1.39,r);if(v<0)d.rotation.y=Math.PI;const c=bwRund(d,1.4,.02,W,0,0,0);c.rotation.x=Math.PI/2;const A=[[],[],[]];for(let k=0;k<6;k++)[1,-1].forEach(m=>{const D=P=>P.map(p=>{const a=p[0]*m+k*Math.PI/3;return[Math.cos(a)*p[1],Math.sin(a)*p[1]]});A[0].push(D([[0,.16],[.5,.62],[0,.8]]));A[1].push(D([[.5,.7],[.5236,1.28],[.16,1.16]]));A[2].push(D([[0,.9],[.14,1.1],[0,1.32]]))});A.forEach((L,i)=>fpForm(d,'kal'+i,()=>({f:L.map(P=>P.map(p=>[p[0],p[1],0])),r:[0,0,1]}),[0xe0453a,0x3fae55,0xf2902a][i],0,0,.03));const e=cyl(.16,.06,0xf7cc2e,0,0,.02,d);e.rotation.x=Math.PI/2});
    bewegt(r,t=>{r.rotation.z=-s*t*.4});R.kasten(s*8.4,-5.4,2.8,2.8,-s*.85)});
  /* Teiche mit Enten, gleich und gespiegelt */
  ZW(s=>{const p=R.P(s*7,-1.3);wasserRund(p[0],p[1],1.35,WASSER);wasserRund(p[0],p[1],.85,0x5a90e4,.02);R.k(s*7,-1.3,1.6);for(let i=0;i<13;i++){const a=i/13*6.283;R.i('sph',s*(7+Math.cos(a)*1.62),.16,-1.3+Math.sin(a)*1.62,.3+(i%3)*.05,.22,.3,i%2?0x8e949a:0xa4aab0,-s*a)}const w=grp(0,0,0,g),e=ente(w);e.position.y=.12;e.scale.setScalar(1.15);bewegt(w,t=>{const a=t*.5;w.position.set(s*(7+Math.cos(a)*.6),0,-1.3+Math.sin(a)*.6);w.rotation.y=Math.atan2(-Math.cos(a),-s*Math.sin(a))})});
  /* Buchstaben mit einer Spiegelachse auf Sockeln; der rote Stab ist ihre Achse */
  [['A',4.4,7.7,0xe0453a],['M',7.3,6.4,0x2f8fd8]].forEach(l=>ZW(s=>{const q=grp(s*l[1],0,l[2],g);q.rotation.y=-s*.25;box(2.3,.6,1.1,W,0,.36,0,q,true);box(2.5,.14,1.3,GO,0,.68,0,q);llZeichen(q,l[0],0,.72,0,2.4,.42,l[3],0,.1);cyl(.05,3,0xe0453a,0,2.2,0,q);sph(.11,0xe0453a,0,3.74,0,q);R.kasten(s*l[1],l[2],2.5,1.3,-s*.25)}));
  /* Klecksbilder: gefaltetes Papier, beide Hälften gleich */
  ZW(s=>{const q=grp(s*9.6,0,-1.4,g);q.rotation.y=-s*1.25;[-.8,.8].forEach(x=>deStab(q,[x*1.15,0,.2],[x*.5,3.3,0],.06,0x9a6a3a));deStab(q,[0,0,-1],[0,3.2,-.05],.06,0x9a6a3a);box(2.2,1.7,.08,0xfdfcf6,0,2.1,.2,q,true);box(.03,1.7,.02,0xb8b0a0,0,2.1,.25,q);box(2.3,.1,.3,0x9a6a3a,0,1.22,.22,q);
    ZW(v=>{const E=[[[.02,2.7],[.3,2.85],[.62,2.6],[.9,2.7],[.8,2.35],[.45,2.2],[.02,2.25]],[[.02,2.15],[.4,2.05],[.75,1.75],[.6,1.5],[.3,1.65],[.02,1.5]]];E.forEach((P,i)=>fpForm(q,'kleks'+i+v,()=>({r:[0,0,1],f:P.slice(1,-1).map((p,j)=>[[0,(P[0][1]+P[P.length-1][1])/2],P[j],P[j+1]].map(a=>[a[0]*v,a[1],0])).concat([[[0,(P[0][1]+P[P.length-1][1])/2],P[P.length-2],P[P.length-1]].map(a=>[a[0]*v,a[1],0])])}),[0x2f8fd8,0xe0453a][i],0,0,.262));sph(.08,0x3fae55,v*.85,2.05,.25,q,1,1,.3)});R.kasten(s*9.6,-1.4,1.9,1.2,-s*1.25)});
  /* Heckenbögen, Formbäume, Wimpel zeigen nach außen */
  ZW(s=>{for(let i=0;i<16;i++){const a=-.1+i*.062,x=Math.cos(a)*11.7,z=Math.sin(a)*11.7;R.i('box',s*x,.65,z,1,1.3,1,i%2?0x3f8a3a:0x368034,-s*a);if(i%5===2)R.i('sph',s*x,1.6,z,.5,.5,.5,0x56a846)}for(let i=0;i<15;i+=2){const a=-.1+i*.062,b=a+.124;R.linie(s*Math.cos(a)*11.7,Math.sin(a)*11.7,s*Math.cos(b)*11.7,Math.sin(b)*11.7,.5)}
    R.i('cyl',s*10,.5,4.1,.14,1,.14,0x7a5230);R.i('sphT',s*10,1.75,4.1,1,1,1,0x3f9a4a);R.k(s*10,4.1,.8);
    R.i('sphT',s*4.3,.55,10.5,.8,.75,.8,0x3f9a4a);R.i('sph',s*4.3,1.45,10.5,.38,.38,.38,0x56a846);R.k(s*4.3,10.5,.8);[[10.9,-6.9,.72],[6.6,-10.4,.66]].forEach(p=>{R.i('cyl',s*p[0],.7,p[1],.16,1.4,.16,0x7a5230);[0,1,2].forEach(k=>R.i('con',s*p[0],1.9+k*1.15,p[1],p[2]*(1.7-k*.4),1.7,p[2]*(1.7-k*.4),[0x2f8a4a,0x3f9a4a,0x56a846][k]));R.k(s*p[0],p[1],.7)});
    {const q=grp(s*2.7,0,11.6,g);cyl(.1,3.6,GO,0,1.8,0,q,true);sph(.2,0xe0453a,0,3.7,0,q);const w=grp(0,3,0,q);llPapier(w,'fpWimpel'+s,[[[0,.5,0],[0,-.5,0],[s*1.6,0,0]]],0xf7cc2e);bewegt(w,t=>{w.rotation.y=s*Math.sin(t*1.8)*.4});R.k(s*2.7,11.6,.3)}
    {const h=haseM(g);h.position.set(s*6.3,0,10);h.rotation.y=s>0?Math.PI:0;h.scale.setScalar(1.2);leben(h,1.5);R.k(s*6.3,10,.5)}});
  ZW(s=>{for(let i=0;i<16;i++){const a=-1.15+i*.17,q=12.2+(i*7%5)*.12,x=Math.cos(a)*q,z=Math.sin(a)*q;if(x<3)continue;if(i%2){R.i('cyl',s*x,.2,z,.03,.4,.03,0x3f9a46);R.i('blm',s*x,.42,z,.16,.12,.16,LLF[i%8])}else R.i('con',s*x,.35,z,.1,.7,.1,0x4aa040)}})}

/* ---------- Tangram-Platz: ein Quadrat aus genau sieben Teilen; aus denselben sieben Teilen Haus, Katze und Schwan ---------- */
/* Teile: zwei große Dreiecke, ein mittleres, zwei kleine, Quadrat, Parallelogramm. Maß: Quadrat mit Seite 4 (Fläche 16). Dreiecke: rechter Winkel zuerst, dann gegen den Uhrzeigersinn */
const FP_TF=[0xe0453a,0x2f8fd8,0x3fae55,0xf7cc2e,0xf2902a,0x7a55c8,0xec6aa8];
const FP_TAN={
 quadrat:[[[2,2],[0,4],[0,0]],[[2,2],[4,4],[0,4]],[[4,0],[4,2],[2,0]],[[3,3],[4,2],[4,4]],[[2,2],[1,1],[3,1]],[[2,2],[3,1],[4,2],[3,3]],[[0,0],[2,0],[3,1],[1,1]]],
 haus:[[[2,4],[0,2],[4,2]],[[2,2],[0,0],[4,0]],[[0,2],[0,0],[2,2]],[[3,1],[4,0],[4,2]],[[3,1],[4,2],[2,2]],[[3,5],[4,4],[5,5],[4,6]],[[4,2],[4,4],[3,5],[3,3]]],
 katze:[[[3,1],[5,-1],[5,3]],[[3,1],[1,-1],[5,-1]],[[1,1],[1,-1],[3,1]],[[4,4],[5,3],[5,5]],[[4,4],[3,5],[3,3]],[[4,4],[3,3],[4,2],[5,3]],[[0,2],[0,0],[1,-1],[1,1]]],
 schwan:[[[3,0],[5,2],[1,2]],[[1,2],[-1,0],[3,0]],[[-1,2],[-1,0],[1,2]],[[6,3],[7,4],[5,4]],[[-2,1],[-1,0],[-1,2]],[[6,1],[5,2],[4,1],[5,0]],[[5,4],[5,2],[6,1],[6,3]]]};
/* stehende oder liegende Figur aus den sieben Platten; u = Länge einer Maßeinheit, unten mittig bei 0 */
function fpTangram(par,name,u,t,key){const T=FP_TAN[name];let x0=99,x1=-99,y0=99;T.forEach(P=>P.forEach(p=>{x0=Math.min(x0,p[0]);x1=Math.max(x1,p[0]);y0=Math.min(y0,p[1])}));const g=grp(0,0,0,par);T.forEach((P,i)=>fpPlatte(g,'tan'+name+u+i,fpKlein(P.map(p=>[(p[0]-(x0+x1)/2)*u,(p[1]-y0)*u]),.965),t,FP_TF[i],0,0,0));return g}
function ortTangram(){const R=rahmen('Tangram-Platz'),g=R.g,H=0xb8824a,W=0xfaf6ea;
  R.sch(0,0,12,0x94c468,.04);R.sch(0,-.3,10.2,0xf0dcb4,.09);fpRing(g,9.5,9.75,0xd8a860,0,.11,-.3);
  {const L=[[],[]];for(let i=0;i<34;i++){const a=i/34*6.283,x=Math.cos(a)*8.9,z=-.3+Math.sin(a)*8.9;if(Math.abs(x)<2.2&&z>0)continue;L[i%2].push(fpEck(x,z,.5,3,a+(i%2?Math.PI:0)))}L.forEach((p,i)=>fpMosaik(g,'tgRand'+i,p,[0xf2902a,0x20a8a0][i],0,.11,0))}
  /* das Quadrat im Boden, 6 mal 6, aus genau sieben Teilen */
  {const u=1.5,q=grp(0,0,-1.6,g);box(6.7,.06,6.7,H,0,.11,0,q);box(6.3,.06,6.3,W,0,.125,0,q);FP_TAN.quadrat.forEach((P,i)=>fpMosaik(q,'tgBoden'+i,[fpKlein(P.map(p=>[(p[0]-2)*u,-(p[1]-2)*u]),.975)],FP_TF[i],0,.175,0))}
  /* Magnettafel: dieselben sieben Teile wandern vom Quadrat zum Haus, zur Katze, zum Schwan und zurück */
  {const T=grp(0,0,-8.6,g),u=.84;box(8.8,6.4,.26,0x2a5a8a,0,4.2,0,T,true);[-1,1].forEach(s=>{box(.34,7.6,.5,H,s*4.5,3.8,0,T,true);box(.5,.3,1.6,dk(H,.8),s*4.5,.15,0,T,true);sph(.34,LLF[s>0?0:2],s*4.5,7.8,0,T)});box(9.3,.34,.5,H,0,7.5,0,T,true);box(9.3,.3,.6,H,0,.95,.05,T,true);for(let i=0;i<3;i++)box(8.8,.22,.12,dk(H,.9),0,2.2+i*1.9,-.17,T);{const b=deHinten(T,0,0);fpTangram(b,'schwan',.8,.06).position.set(0,2.6,.22)}
   const N=['quadrat','haus','katze','schwan'],mi=P=>[P.reduce((s,p)=>s+p[0],0)/P.length,P.reduce((s,p)=>s+p[1],0)/P.length],Z=N.map(n=>{const F=FP_TAN[n].flat(),x=F.map(p=>p[0]),y=F.map(p=>p[1]),cx=(Math.min(...x)+Math.max(...x))/2,cy=(Math.min(...y)+Math.max(...y))/2;return FP_TAN[n].map(P=>{const m=mi(P);return[(m[0]-cx)*u,(m[1]-cy)*u,Math.atan2(P[0][1]-m[1],P[0][0]-m[0])]})});
   const D=Z.map((F,k)=>F.map((p,i)=>{let d=Z[(k+1)%4][i][2]-p[2];const n=i===5?Math.PI/2:i===6?Math.PI:6.28319;return d-Math.round(d/n)*n}));
   FP_TAN.quadrat.forEach((P,i)=>{const m=mi(P),q=grp(0,0,.2,T);fpPlatte(q,'tgMag'+i,fpKlein(P.map(p=>[(p[0]-m[0])*u,(p[1]-m[1])*u]),.97),.12,FP_TF[i]).material=fpHell(FP_TF[i]);bewegt(q,t=>{const v=(t*.14)%4,k=Math.floor(v),f=fpWeich((v-k-.5-i*.025)/.32),a=Z[k][i],b=Z[(k+1)%4][i];q.position.set(a[0]+(b[0]-a[0])*f,4.25+a[1]+(b[1]-a[1])*f,.2+Math.sin(f*Math.PI)*(.14+i*.13));q.rotation.z=a[2]-Z[0][i][2]+D[k][i]*f})});R.kasten(0,-8.6,9.4,1.2,0);
   const m=euR(R,-5,-6.6,2.5,1,{j:0x7a55c8});const s=grp(0,-.8,.1,m.ar);cyl(.04,1.8,0xe8c48e,0,-.7,0,s);armSchwung(m,'ar',2,.25,1.2,0)}
  /* die drei Riesenfiguren, jede aus denselben sieben Teilen */
  [['haus',-7.3,-2.4,.85,.92],['katze',7.4,-2.9,-.8,.92],['schwan',-6.4,5.6,1.05,.76]].forEach((f,k)=>{const q=grp(f[1],0,f[2],g);q.rotation.y=f[3];const a=fpTangram(q,f[0],f[4],.5);a.position.y=.42;const w=[4.9,5,7.2][k];box(w,.36,1.5,H,0,.24,0,q,true);box(w+.2,.1,1.7,W,0,.12,0,q);[-1,1].forEach(s=>deStab(q,[s*w*.22,.4,-.62],[s*w*.14,k===2?1.35:2.1,-.26],.09,dk(H,.8)));R.kasten(f[1],f[2],w+.2,1.7,f[3])});
  /* Legeteppich: Kinder legen das Haus nach, ein Teil fehlt noch und liegt daneben */
  {const q=grp(6,0,4.5,g);q.rotation.y=-.5;box(4.4,.06,4.4,0x2f8fd8,0,.12,0,q);box(4.1,.06,4.1,0xdcecf8,0,.135,0,q);const u=.55;FP_TAN.haus.forEach((P,i)=>{const f=i===5;fpMosaik(q,'tgLeg'+i,[fpKlein(P.map(p=>[(p[0]-2.3)*u+(f?.55:0),-(p[1]-2.9)*u-(f?-.6:0)]),.95)],FP_TF[i],0,.2,0)});
   const kn=(x,z,r,i)=>{const m=euFig(x,z,r,heuteO(i,{s:1}),q);m.bl.rotation.x=1.5;m.br.rotation.x=1.5;m.g.position.y=-.4;m.al.rotation.x=-.5;armSchwung(m,'ar',.9,.25,2.2,i);const c=Math.cos(-.5),s=Math.sin(-.5);R.k(6+x*c+z*s,4.5-x*s+z*c,.55)};kn(2.6,.4,-1.5,6);kn(-.4,-2.6,0,11)}
  /* Kind trägt ein kleines Dreieck um den Platz, zwei schauen zu, Mann mit Kiste */
  {const m=euLaeufer(R,[[-3,2.3],[3.4,2.5],[4,-5.4],[-4,-5.4]],1.7,0,heuteO(4,{s:1}));m.al.rotation.x=-1.4;m.ar.rotation.x=-1.4;const k=grp(0,1.5,.75,m.g);fpPlatte(k,'tgTrag',[[-.8,-.4],[.8,-.4],[0,.4]],.14,FP_TF[3])}
  {const m=euR(R,3.6,8.6,-2.7,8,{});armSchwung(m,'ar',2,.25,1.4,0);euR(R,4.7,9.1,-2.6,13,{s:1});const n=euR(R,9.3,1.2,-1.9,2,{s:1});armSchwung(n,'al',1.6,.3,2.4,1)}
  /* Kiste mit Legeteilen, kleine Tische aus Dreiecken */
  {const k=grp(-3.9,0,9.1,g);k.rotation.y=.4;box(2.4,.9,1.5,H,0,.5,0,k,true);box(2.2,.06,1.3,0x5a3c26,0,.95,0,k);[[-.7,0,0],[.1,1,.4],[.7,3,-.3],[-.2,5,.8]].forEach((p,i)=>{const a=grp(p[0],1.15,-.1+i%2*.25,k);a.rotation.set(-.5,p[2],p[2]);fpPlatte(a,'tgKi'+(i===3?'q':'d'),i===3?[[-.35,-.35],[.35,-.35],[.35,.35],[-.35,.35]]:[[-.6,-.3],[.6,-.3],[0,.3]],.1,FP_TF[p[1]])});R.kasten(-3.9,9.1,2.5,1.6,.4)}
  [[10.2,-6.2,2],[-10.4,1.6,4]].forEach((p,i)=>{const k=grp(p[0]*.96,0,p[1],g);k.rotation.y=i?1.2:-1.2;const a=fpPlatte(k,'tgHock',[[-.9,-.9],[.9,-.9],[0,0]].map(q=>[q[0],q[1]+.45]),.7,FP_TF[p[2]],0,.35,0);a.rotation.x=-Math.PI/2;R.k(p[0]*.96,p[1],.9)});
  {const p=R.P(9.6,-6.8),q=R.P(-9.6,-6.6);llFormbaum(p[0],p[1],2,.7);llFormbaum(q[0],q[1],0,.65);llWimpel(-2.9,11.2,LLF[6],3.6,g);llWimpel(2.9,11.2,LLF[4],3.6,g);R.k(-2.9,11.2,.3);R.k(2.9,11.2,.3);const b=R.P(0,0);flieger(b[0],b[1],8,9.5,1,.4,SV[1][0],SV[1][1]);falter(R.P(6,7)[0],R.P(6,7)[1],2.5,1.7,0,0x5ab0f0)}
  deRand(R,40,10.6,12)}

/* ---------- Muster- und Parkettwerkstatt: offene Halle mit Glasdach, Webrahmen, Musterwalze; davor fünf lückenlose Parkette ---------- */
/* Parkette als Listen von Vielecken je Farbe, am Fenster W abgeschnitten, f = Fuge */
function fpParkett(art,s,W,f){const L=[[],[],[],[]],ad=(k,P)=>{const c=fpClip(P,W);if(c.length)L[k].push(fpKlein(c,f||.93))},n=Math.ceil(7/s),h=Math.sqrt(3)/2;
  if(art==='dreieck')for(let j=-n;j<n;j++)for(let i=-n*2;i<n*2;i++){const x=(i+j*.5)*s,y=j*h*s;ad(0,[[x,y],[x+s,y],[x+s/2,y+h*s]]);ad(1,[[x+s,y],[x+s*1.5,y+h*s],[x+s/2,y+h*s]])}
  if(art==='fisch')for(let a=-n*2;a<n*2;a++)for(let b=-n;b<n;b++){const x=(a+2*b)*s,y=(-a+2*b)*s;ad(a&1?1:0,[[x,y],[x+2*s,y],[x+2*s,y+s],[x,y+s]]);ad(a&1?3:2,[[x+s,y+s],[x+2*s,y+s],[x+2*s,y+3*s],[x+s,y+3*s]])}
  if(art==='acht'){const d=s*(1+Math.SQRT2),r=s/2/Math.sin(Math.PI/8);for(let i=-n;i<=n;i++)for(let j=-n;j<=n;j++){ad((i+j)&1?1:0,fpEck(i*d,j*d,r,8,Math.PI/8));ad(2,fpEck((i+.5)*d,(j+.5)*d,s/Math.SQRT2,4,0))}}
  if(art==='wuerfel')for(let j=-n;j<=n;j++)for(let i=-n;i<=n;i++){const x=(i+(j&1?.5:0))*2*h*s,y=j*1.5*s,E=fpEck(x,y,s,6,Math.PI/6);[0,2,4].forEach((k,m)=>ad(m,[[x,y],E[k],E[(k+1)%6],E[(k+2)%6]]))}
  if(art==='stern')for(let j=-n;j<=n;j++)for(let i=-n;i<=n;i++){const x=(i+(j&1?.5:0))*2*s,y=j*2*h*s,E=fpEck(x,y,s,6,0);ad((((i-Math.floor(j/2)+j*2)%3)+3)%3,E);ad(3,[[x+s,y],[x+s/2,y+h*s],[x+s*1.5,y+h*s]]);ad(3,[E[1],E[2],[x,y+2*h*s]])}
  return L}
function ortParkett(){const R=rahmen('Muster- und Parkettwerkstatt'),g=R.g,H=0x9a6a3a,W=0xfaf6ea;
  R.sch(0,0,12.9,0x94c468,.04);R.sch(0,0,11.4,0xd8c4a4,.085);
  /* Halle: Boden aus Sechsecken in drei Farben (Nachbarn haben nie dieselbe Farbe) */
  box(12.4,.1,7.4,0x6a5a4a,0,.1,-6,g);{const r=.62,b=Math.sqrt(3)*r;for(let j=0;j<8;j++)for(let i=0;i<12;i++){const x=-6.1+b*.5+(i+(j&1?.5:0))*b,z=-9.1+j*1.5*r;if(Math.abs(x)>5.7||z<-9.2||z>-2.7)continue;R.i('cyl',x,.165,z,r*.94,.05,r*.94,[0xf2d8a0,0xd87a4a,0x3a8a9a][(((i-Math.floor(j/2)+j*2)%3)+3)%3],0)}}
  [[-6,-9.4],[0,-9.4],[6,-9.4],[-6,-2.6],[6,-2.6]].forEach(p=>{box(.34,5.6,.34,H,p[0],2.8,p[1],g,true);R.k(p[0],p[1],.35)});
  box(12.6,.34,.34,H,0,5.5,-2.6,g,true);box(12.6,.34,.34,H,0,6.3,-9.4,g,true);{const D=grp(0,5.95,-6,g);D.rotation.x=.117;for(let i=0;i<5;i++)box(.2,.26,7.6,H,-6+i*3,0,0,D,true);[-1.8,1.8].forEach(z=>box(12.3,.14,.14,dk(H,1.15),0,.12,z,D));glas(12.4,.06,7.5,0,.2,0,D);for(let i=0;i<13;i++)fpForm(D,'dachW',()=>({zwei:1,f:[[[-.47,0,0],[.47,0,0],[0,-.8,0]]]}),LLF[(i*3)%8],-6+i*1,-.1,3.76)}
  /* Rückwand mit Musterbändern innen und außen */
  box(12,5.4,.22,0xf4ead2,0,2.9,-9.4,g,true);R.kasten(0,-9.4,12.4,.6,0);
  {const band=(par,y,art,key,f1,f2)=>{const A=[],B=[],n=22,w=11.4/n;for(let i=0;i<n;i++){const x=-5.7+i*w;if(art===0){A.push([[x,-.4],[x+w,-.4],[x+w/2,.4]])}else if(art===1){A.push([[x,0],[x+w/2,-.4],[x+w,0],[x+w/2,.4]]);B.push([[x+w*.27,0],[x+w/2,-.18],[x+w*.73,0],[x+w/2,.18]])}else if(art===2){const u=i%2?1:-1;A.push([[x,-.12*u-.16],[x+w,.12*u-.16],[x+w,.12*u+.16],[x,-.12*u+.16]]);B.push(fpEck(x+w/2+(i%2?w/2:w/2),(i%2?-1:1)*-.26+.0,.1,8))}else{A.push(fpEck(x+w/2,0,.17,12));if(i<n-1)B.push(fpEck(x+w,0,.075,4))}}
     box(11.7,1.04,.03,f2,0,y,.13,par);fpWand(par,key+'a',A,f1,0,y,.15);fpWand(par,key+'b',B,W,0,y,.19);[-.5,.5].forEach(v=>box(11.7,.07,.05,dk(f1,.8),0,y+v,.14,par))},v=grp(0,0,-9.4,g),h=deHinten(g,0,-9.4);
   band(v,4.9,0,'mbA',0xe0453a,0xf8dc9a);band(v,3.7,1,'mbB',0x2f8fd8,0xcfe6f6);band(h,4.9,2,'mbC',0x7a55c8,0xe4d8f6);band(h,3.6,0,'mbA',0x3fae55,0xd8f0c8);band(h,2.3,3,'mbD',0xf2902a,0xfbe6c4);band(h,1,1,'mbB',0xec6aa8,0xfbdcea)}
  /* Webrahmen: Schiffchen läuft hin und her, die Schäfte heben sich im Wechsel */
  {const q=grp(-3.7,.14,-7.6,g);[-1.6,1.6].forEach(x=>{box(.2,3.2,.24,H,x,1.6,.9,q,true);box(.2,3.2,.24,H,x,1.6,-.9,q,true);box(.2,.2,2,H,x,1.1,0,q);box(.2,.2,2,H,x,3.1,0,q)});[[1.1,.95],[1.1,-.95]].forEach((p,i)=>{const c=cyl(.2,3.3,i?0xe8c48e:0x2f8fd8,0,p[0],p[1],q,true);c.rotation.z=Math.PI/2});box(3.3,.16,.2,H,0,3.2,0,q);
   for(let i=0;i<14;i++)box(.03,.02,1.1,W,-1.3+i*.2,1.3,-.4,q);for(let i=0;i<9;i++)box(2.8,.05,.1,[0xe0453a,0xf7cc2e,0x2f8fd8][i%3],0,1.3,.14+i*.1,q);for(let i=0;i<7;i++)box(2.8,.12,.05,[0xe0453a,0xf7cc2e,0x2f8fd8][i%3],0,1.2-i*.13,1.17,q);
   [0,1].forEach(i=>{const s=grp(0,0,-.35-i*.22,q);box(2.9,.07,.07,0xd8a868,0,2.6,0,s);box(2.9,.07,.07,0xd8a868,0,1.05,0,s);for(let k=0;k<8;k++)box(.02,1.5,.02,0xe8e0cc,-1.25+k*.36,1.8,0,s);bewegt(s,t=>{s.position.y=(i?-1:1)*.16*Math.sin(t*2.4)})});const sc=grp(0,1.42,.05,q);sph(.3,0xf2902a,0,0,0,sc,1.3,.3,.36);bewegt(sc,t=>{sc.position.x=-1.15*Math.cos(t*2.4)});
   R.kasten(-3.7,-7.6,3.5,2.3,0);const m=euR(R,-3.7,-5.7,Math.PI,9,{});armSchwung(m,'ar',1.3,.3,2.4,0);armSchwung(m,'al',1.3,.3,2.4,3.14);[[-5.5,-5.7,0],[-5.4,-5,3],[-5.6,-4.3,5]].forEach(p=>{const c=cyl(.26,.5,LLF[p[2]],p[0],.4,p[1],g,true);c.rotation.z=Math.PI/2;R.k(p[0],p[1],.3)})}
  /* Musterwalze: druckt Rauten und Punkte auf die laufende Papierbahn; ein Walzenumfang = vier Muster */
  {const q=grp(2.9,.14,-7.5,g),r=.72,ab=2*Math.PI*r/4,v=.85;box(5.6,.16,1.8,H,0,1,0,q,true);[-2.5,2.5].forEach(x=>[-.7,.7].forEach(z=>box(.2,.95,.2,dk(H,.8),x,.47,z,q)));box(5.3,.04,1.4,W,0,1.1,0,q);[-.95,.95].forEach(z=>box(.3,1.5,.16,0x3a6a8a,-1.1,1.75,z,q,true));
   const w=grp(-1.1,1.14+r,0,q),c=bwRund(w,r-.04,1.4,0xd8a868,0,0,0,true);c.rotation.x=Math.PI/2;const ax=cyl(.1,2.3,0x6a7480,0,0,0,w);ax.rotation.x=Math.PI/2;for(let i=0;i<4;i++){const a=grp(0,0,0,w);a.rotation.z=i*Math.PI/2;const b=box(.34,.06,.34,0xe0453a,0,-r+.01,0,a);b.rotation.y=.785;[-.5,.5].forEach(z=>box(.2,.06,.2,0x2f8fd8,0,-r+.01,z,a))}{const k=grp(0,0,1.25,w);box(.1,.8,.1,0x3a4048,0,.35,0,k);const h=cyl(.08,.4,0xe0453a,0,.72,.2,k);h.rotation.x=Math.PI/2}bewegt(w,t=>{w.rotation.z=t*v/r});
   [0,1,2].forEach(i=>{const m=grp(0,1.13,0,q);const b=box(.34,.02,.34,0xe0453a,0,0,0,m);b.rotation.y=.785;[-.5,.5].forEach(z=>box(.2,.02,.2,0x2f8fd8,0,0,z,m));bewegt(m,t=>{m.position.x=-1.1+((t*v/ab)%1+i)*ab})});
   {const e=cyl(.34,1.5,W,2.5,1.35,0,q,true);e.rotation.x=Math.PI/2;const e2=cyl(.5,1.5,W,-2.5,1.5,0,q,true);e2.rotation.x=Math.PI/2}R.kasten(2.9,-7.5,5.8,2.1,0);const m=euR(R,1.9,-5.5,Math.PI,6,{schuerze:1});armSchwung(m,'ar',1.5,.45,2.2,0);const n=euR(R,4.7,-5.6,-2.7,3,{s:1});n.al.rotation.x=-1.2;n.ar.rotation.x=-1.2}
  /* Parkette auf dem Vorplatz, jedes ohne Lücke */
  const feld=(art,s,F,col,x,z,key,fuge,rand)=>{const q=grp(x,0,z,g);fpMosaik(q,key+'r',[fpKlein(F,1.1)],rand,0,.1,0);fpMosaik(q,key+'u',[fpKlein(F,1.02)],W,0,.12,0);fpParkett(art,s,F,fuge).forEach((L,i)=>{if(L.length)fpMosaik(q,key+i,L,col[i],0,.14,0)});return q};
  feld('dreieck',.8,fpEck(0,0,2.8,6,0),[0xe0453a,0xf7cc2e],-7.2,.7,'pkD',.9,0x8a4a2a);feld('fisch',.42,[[-2.4,-2.4],[2.4,-2.4],[2.4,2.4],[-2.4,2.4]],[0xb8824a,0xa06a38,0xd8a868,0xc8945a],7.3,.5,'pkF',.94,0x5a3a22);
  feld('acht',.72,[[-2.35,-2.35],[2.35,-2.35],[2.35,2.35],[-2.35,2.35]],[0x2f8fd8,0x8ac4ec,0xf2902a],-5.7,6.6,'pkA',.95,0x2a5a8a);
  feld('stern',.62,fpEck(0,0,2.1,12,0),[0x7ab85a,0x20a8a0,0xb8dc88,0xf7cc2e],0,1.9,'pkS',.93,0x2f6a44);
  /* Würfelparkett aus Rauten, hier arbeitet die Fliesenlegerin; drei Platten fehlen noch */
  {const q=grp(5.7,0,6.7,g),F=fpEck(0,0,2.9,18);fpMosaik(q,'pkWr',[fpKlein(F,1.09)],0x4a3a6a,0,.1,0);fpMosaik(q,'pkWu',[fpKlein(F,1.02)],0xc8bca8,0,.12,0);const L=fpParkett('wuerfel',.62,F,.93),weg=P=>{const x=P.reduce((s,p)=>s+p[0],0)/P.length,y=P.reduce((s,p)=>s+p[1],0)/P.length;return Math.hypot(x-.95,y+1.1)<.62};L.forEach((l,i)=>fpMosaik(q,'pkW'+i,l.filter(p=>!weg(p)),[0xf2c0e0,0x7a55c8,0xec6aa8][i]||0xffffff,0,.14,0));
   const m=euFig(1.9,-2.1,-.75,heuteO(1,{schuerze:1,j:0x2a8a8a}),q);m.bl.rotation.x=1.5;m.br.rotation.x=1.5;m.g.position.y=-.55;armSchwung(m,'ar',.9,.18,2.4,0);m.al.rotation.x=-.6;const k=grp(0,-.85,.16,m.ar);box(.16,.2,.5,0x3a3a40,0,0,0,k);R.k(7.6,4.6,.7);[[2.9,-.8,0xec6aa8,5],[3.1,.2,0x7a55c8,4],[2.7,1.4,0xf2c0e0,3]].forEach((p,i)=>{for(let j=0;j<p[3];j++){const a=fpPlatte(q,'pkRaute',[[-.5,0],[0,-.29],[.5,0],[0,.29]],.1,j%2?dk(p[2],.92):p[2],p[0]+(j%2)*.04,.16+j*.11,p[1]);a.rotation.x=-Math.PI/2}R.k(5.7+p[0],6.7+p[1],.45)});
   const e=cyl(.4,.6,0x3a4048,8.9,.36,4.9,g,true);cyl(.34,.05,0xd8d0c0,8.9,.68,4.9,g);R.k(8.9,4.9,.5)}
  /* drehende Mustersäulen neben der Halle */
  [[-9,-4.6,0],[9,-4.6,1]].forEach(p=>{const q=grp(p[0],0,p[1],g);cyl(1.15,.3,H,0,.2,0,q,true);const s=grp(0,.35,0,q);bwRund(s,.85,3.6,p[2]?0xf7cc2e:0xfaf6ea,0,1.8,0,true);for(let j=0;j<6;j++)for(let i=0;i<8;i++){const a=(i+(j%2)*.5)/8*6.283,w=grp(0,.35+j*.58,0,s);w.rotation.y=a;const b=box(.42,.42,.05,[[0xe0453a,0x2f8fd8],[0x7a55c8,0x20a8a0]][p[2]][j%2],0,0,.85,w);b.rotation.z=.785}bwRund(s,.95,.16,H,0,3.66,0);cone(.95,.7,[0xe0453a,0x7a55c8][p[2]],0,4.05,0,s,true);bewegt(s,t=>{s.rotation.y=t*.5*(p[2]?-1:1)});R.k(p[0],p[1],1.15)});
  /* Plattenstapel und Regal, Kinder auf den Mustern, Mann mit Schubkarre */
  {const q=grp(5.1,.14,-3.9,g);q.rotation.y=-Math.PI/2;box(1.9,2.6,.6,H,0,1.3,0,q,true);[0,1,2].forEach(j=>{box(1.7,.66,.5,0x5a3c26,0,.48+j*.82,.08,q);for(let i=0;i<5;i++)box(.24,.46,.4,LLF[(i+j*3)%8],-.64+i*.32,.42+j*.82,.14,q)});R.kasten(5.1,-3.9,.8,2,0)}
  {const m=grp(-7.2,0,.7,g),k=euFig(0,0,0,heuteO(5,{s:1}),m);bewegt(k.g,t=>{const u=t*.55,s=Math.floor(u),f=u-s,P=[[-1.2,-.7],[0,.9],[1.2,-.6],[.1,-1.6]],a=P[((s%4)+4)%4],b=P[(((s+1)%4)+4)%4],w=fpWeich((f-.25)/.6);k.g.position.set(a[0]+(b[0]-a[0])*w,Math.sin(w*Math.PI)*.8+.14,a[1]+(b[1]-a[1])*w);k.g.rotation.y=Math.atan2(b[0]-a[0],b[1]-a[1]);k.al.rotation.x=k.ar.rotation.x=-Math.sin(w*Math.PI)*1.6});
   const a=euR(R,-3,2.4,-1.8,12,{});armSchwung(a,'ar',1.5,.3,1.5,0);const b=euR(R,-8.9,8.7,2.2,8,{s:1});armSchwung(b,'ar',1.3,.3,2.6,1);{const p=R.P(3.5,3.7);schubkarre(p[0],p[1],.6+R.ry);const q=grp(3.5,0,3.7,g);q.rotation.y=.6;[0,1,2].forEach(i=>{const a=fpPlatte(q,'pkSechs',fpEck(0,0,.42,6,0),.1,[0xf2d8a0,0xd87a4a,0x3a8a9a][i],.1+(i%2)*.05,.98+i*.11,0);a.rotation.x=-Math.PI/2})}euR(R,9.9,2.6,-1.9,0,{s:1,ruck:LLF[4]})}
  [[-10.4,4.2,0,.6],[10.8,-.6,3,.55],[-10.2,-7.4,2,.65],[9.6,-8.4,1,.6],[10.6,5,2,.5]].forEach(p=>{const q=R.P(p[0],p[1]);llFormbaum(q[0],q[1],p[2],p[3])});
  {const q=R.P(0,-2);flieger(q[0],q[1],9,10,2,.4,SV[2][0],SV[2][1]);falter(R.P(-4,9)[0],R.P(-4,9)[1],3,1.7,1,0xf08a2a)}
  /* Eingangspfosten mit Musterfliesen */
  [-1,1].forEach(s=>{const q=grp(s*3.25,0,10.6,g);box(.9,2,.9,W,0,1.05,0,q,true);box(1.1,.2,1.1,H,0,2.1,0,q,true);for(let k=0;k<4;k++){const f=grp(0,0,0,q);f.rotation.y=k*Math.PI/2;[0,1,2].forEach(j=>{const b=box(.38,.38,.04,[0xe0453a,0xf7cc2e,0x2f8fd8][j],0,.45+j*.6,.45,f);b.rotation.z=.785;[-1,1].forEach(v=>box(.14,.14,.04,0x20a8a0,v*.34,.75+j*.6-.3*(j>1?1:0),.45,f))})}sph(.42,s>0?0x7a55c8:0xf2902a,0,2.5,0,q);R.k(s*3.25,10.6,.65)});
  deRand(R,42,12,12.9)}

/* ---------- Zirkel-Wiese: Riesenzirkel zieht seinen Kreis, Zirkelblume, Geodreieck, Lineale als Stege, Kreis mit Pflock und Schnur ---------- */
/* Riesenlineal flach auf dem Boden, 10 Teile von 0 bis 10; läuft von +z nach -z */
function fpLineal(par,x,z,rot,len,w,col){const q=grp(x,0,z,par);q.rotation.y=rot||0;box(w,.12,len+.8,col,0,.12,0,q,true);const e=len/10,S=[],K=[];for(let i=0;i<=100;i+=2){const z0=len/2-i*e/10,l=i%10===0?.62:i%10===0?.5:.3;(i%10===0?S:K).push([[-w/2+.06,z0-.035],[-w/2+.06+l,z0-.035],[-w/2+.06+l,z0+.035],[-w/2+.06,z0+.035]])}fpMosaik(q,'lin'+len+'|'+w,S.concat(K),0x2a2a30,0,.19,0);
  for(let i=0;i<=10;i++){if(i===10){llFlach(q,'1',.1,.19,len/2-i*e,.62,0x2a2a30,0,.08);llFlach(q,'0',.5,.19,len/2-i*e,.62,0x2a2a30,0,.08)}else llFlach(q,String(i),.28,.19,len/2-i*e,.62,0x2a2a30,0,.08)}return q}
function ortZirkelwiese(){const R=rahmen('Zirkel-Wiese'),g=R.g,ME=0xb8c0c8,W=0xfdfbf2;
  R.sch(0,0,12.9,0x8cc660,.04);
  /* helle und dunkle Wiesenringe, alle mit demselben Mittelpunkt */
  const Z=-1.5;[[6.9,7.9,0xb8dc88],[8.9,9.9,0xa4d074],[10.9,11.35,0xb8dc88]].forEach(q=>fpRing(g,q[0],q[1],q[2],0,.06,Z,56));for(let i=0;i<64;i++){const a=i/64*6.283,x=Math.cos(a)*8.4,z=Z+Math.sin(a)*8.4;if(Math.abs(x)<1.8&&z>0)continue;R.i('cyl',x,.18,z,.03,.36,.03,0x3f9a46);R.i('blm',x,.4,z,.16,.13,.16,[0xe0453a,0xf7cc2e,0xfaf8f0][i%3])}
  /* Zeichenpodest mit Kreislinie und Zirkelblume: alle Bögen haben denselben Radius wie der Kreis */
  {const r=5,P=grp(0,0,Z,g);const h=mesh(fpG40(),0xb8824a,0,.2,0,6,.4,6,P,true);mesh(fpG40(),W,0,.22,0,5.8,.42,5.8,P);R.k(0,Z,6);
   const bo=(c,a,b)=>Array.from({length:9},(_,i)=>{const w=a+(b-a)*i/8;return[c[0]+Math.cos(w)*r,c[1]+Math.sin(w)*r]}),B=[[],[]],lin=[];
   for(let k=0;k<6;k++){const a=k*Math.PI/3,A=[Math.cos(a-Math.PI/3)*r,Math.sin(a-Math.PI/3)*r],C=[Math.cos(a+Math.PI/3)*r,Math.sin(a+Math.PI/3)*r],u=bo(A,a+Math.PI*2/3,a+Math.PI/3),v=bo(C,a-Math.PI/3,a-Math.PI*2/3);B[k%2].push(u.concat(v.slice(1,-1)));[[A,a+Math.PI*2/3,a+Math.PI/3],[C,a-Math.PI*2/3,a-Math.PI/3]].forEach(q=>{for(let i=0;i<10;i++){const w0=q[1]+(q[2]-q[1])*i/10,w1=q[1]+(q[2]-q[1])*(i+1)/10,pt=(w,s)=>[q[0][0]+Math.cos(w)*s,q[0][1]+Math.sin(w)*s];lin.push([pt(w0,r-.045),pt(w0,r+.045),pt(w1,r+.045),pt(w1,r-.045)])}})}
   fpMosaik(P,'zb0',B[0],0xf6a0cc,0,.445,0);fpMosaik(P,'zb1',B[1],0xf7dc6a,0,.445,0);fpMosaik(P,'zblin',lin,0x7a55c8,0,.465,0);fpRing(P,r-.07,r+.07,0x2a5aa8,0,.47,0,60);
   /* Zirkel: Nadel in der Mitte, Stift auf dem Kreis */
   const K=grp(0,.45,0,P),G=[2.5,8.6,0];cone(.09,.7,0x8a929a,0,.35,0,K).rotation.x=Math.PI;deStab(K,[0,.6,0],[.22,1.35,0],.14,0x8a929a);deStab(K,[.2,1.3,0],G,.27,ME).castShadow=true;deStab(K,[4.7,1.7,0],G,.27,ME).castShadow=true;
   const st=grp(5,0,0,K);cone(.16,.42,0xe8c48e,0,.21,0,st).rotation.x=Math.PI;cone(.08,.2,0x2a5aa8,0,.1,0,st).rotation.x=Math.PI;cyl(.17,2.6,0x2a5aa8,0,1.7,0,st,true);cyl(.175,.2,0xf7cc2e,0,3,0,st);box(.75,.5,.62,0x3a4048,-.18,1.75,0,K).position.x=4.85;const sc=cyl(.13,.5,0xe0453a,4.8,1.75,.45,K);sc.rotation.x=Math.PI/2;
   const ge=bwRund(K,.78,.9,0xe0453a,G[0],G[1],0,true);ge.rotation.x=Math.PI/2;[-1,1].forEach(s=>{const c=cyl(.4,.14,0xf7cc2e,G[0],G[1],s*.5,K);c.rotation.x=Math.PI/2});cyl(.2,1.6,0x3a4048,G[0],G[1]+1.4,0,K,true);for(let i=0;i<4;i++)cyl(.23,.1,ME,G[0],G[1]+1+i*.32,0,K);sph(.26,0xe0453a,G[0],G[1]+2.3,0,K);
   {const y=4.4,xa=.2+(G[0]-.2)*(y-1.3)/(G[1]-1.3),xb=4.7+(G[0]-4.7)*(y-1.7)/(G[1]-1.7);deStab(K,[xa-.5,y,0],[xb+.5,y,0],.08,0xd8b040);const c=bwRund(K,.42,.16,0xd8b040,(xa+xb)/2,y,0);c.rotation.z=Math.PI/2}bewegt(K,t=>{K.rotation.y=-t*.32})}
  /* Geodreieck: rechter Winkel oben, zwei gleich lange Seiten, unten die Skala mit 0 in der Mitte, Winkelbogen */
  {const c=10.6,q=grp(0,0,-10.5,g),e=c/16,T=[[-c/2,0],[c/2,0],[0,c/2]],F=0xbfe6ea;q.position.y=.3;fpPlatte(q,'geo',T,.2,F,0,0,0);[-1,1].forEach(s=>{const v=grp(0,0,0,q);if(s<0)v.rotation.y=Math.PI;const L=[],M=[];for(let i=-70;i<=70;i+=5){const l=i%10?.22:.4,x=i*e/10;L.push([[x-.025,.08],[x+.025,.08],[x+.025,.08+l],[x-.025,.08+l]])}for(let a=0;a<=180;a+=10){const w=a*Math.PI/180,r0=a%30?2.75:2.6,r1=2.97,n=[-Math.sin(w)*.025,Math.cos(w)*.025],A=[Math.cos(w),Math.sin(w)],p=r=>[A[0]*r,A[1]*r+.0];if(a<20||a>160)continue;L.push([[p(r0)[0]-n[0],p(r0)[1]-n[1]],[p(r1)[0]-n[0],p(r1)[1]-n[1]],[p(r1)[0]+n[0],p(r1)[1]+n[1]],[p(r0)[0]+n[0],p(r0)[1]+n[1]]])}for(let i=0;i<24;i++){const a=.2+i*(Math.PI-.4)/24,b=.2+(i+1)*(Math.PI-.4)/24;L.push([[Math.cos(a)*2.97,Math.sin(a)*2.97],[Math.cos(a)*3.02,Math.sin(a)*3.02],[Math.cos(b)*3.02,Math.sin(b)*3.02],[Math.cos(b)*2.97,Math.sin(b)*2.97]])}
     M.push([[-.03,.5+.6],[.03,.5+.6],[.03,c/2-.5],[-.03,c/2-.5]]);[1.6,2.1].forEach(y=>M.push([[-2,y-.02],[2,y-.02],[2,y+.02],[-2,y+.02]]));fpWand(v,'geoL',L,0x2a3a4a,0,0,.11);fpWand(v,'geoM',M,0xe0453a,0,0,.112);for(let i=-6;i<=6;i++)llZeichen(v,String(Math.abs(i)),i*e,.52,.12,.4,.04,0x2a3a4a,0,.08).castShadow=false;box(1.5,.5,.12,0x2f8fd8,0,3.8,.1,v)});
   [-3.4,3.4].forEach(x=>{deStab(q,[x,-.3,-1.3],[x*.72,1.6,-.12],.1,0xb8824a);box(.5,.34,1,0xb8824a,x,-.16,0,q,true)});R.kasten(0,-10.5,10.6,.7,0);R.k(-3.4,-11.6,.3);R.k(3.4,-11.6,.3)}
  /* Lineale als Stege */
  fpLineal(g,0,8.6,0,6.8,2,0xf7cc2e);fpLineal(g,-9.9,-2.4,0,7.4,1.7,0x8ac4ec);fpLineal(g,9.9,-2.4,0,7.4,1.7,0xf2a04a);
  /* Pflock und Schnur: Kind läuft mit gespannter Schnur im Kreis und zeichnet mit Kreide */
  {const q=grp(-7.4,0,6.8,g);mesh(fpG40(),0xd8c8a0,0,.06,0,3,.06,3,q);fpRing(q,2.5,2.64,W,0,.11,0,40);cyl(.1,1.1,0x9a6a3a,0,.55,0,q,true);sph(.15,0xe0453a,0,1.15,0,q);R.k(-7.4,6.8,.25);const w=grp(0,0,0,q),m=euFig(2.1,0,0,heuteO(10,{s:1}),w);deStab(w,[0,1,0],[1.63,1.03,.5],.025,0xe0453a);m.ar.rotation.x=-.4;m.al.rotation.x=-.7;const k=grp(0,-.8,.1,m.ar);cyl(.05,1,W,0,-.25,0,k);bewegt(w,t=>{w.rotation.y=-t*.6+Math.PI*0;const s=Math.sin(t*4)*.45;m.bl.rotation.x=s;m.br.rotation.x=-s});m.g.rotation.y=0}
  /* Kreisscheiben: fünf Kreise um denselben Mittelpunkt, Kind mit Hula-Reifen */
  {const q=grp(7.4,0,6.6,g);[[2.7,0xe0453a],[2.15,0xf7cc2e],[1.6,0x3fae55],[1.05,0x2f8fd8],[.5,0xfaf8f0]].forEach((p,i)=>{const m=mesh(fpG40(),p[1],0,.03+i*.015,0,p[0],.1+i*.03,p[0],q);m.receiveShadow=true});const m=euR(R,7.4,6.6,-.4,5,{s:1,y:0});m.g.position.y=.2;m.al.rotation.x=-2.6;m.ar.rotation.x=-2.6;const h=grp(0,1.25,0,q),t0=new THREE.Mesh(bwGeo('fpHula2',()=>new THREE.TorusGeometry(.85,.07,5,18)),mat(0xec6aa8));t0.rotation.x=Math.PI/2;t0.position.x=.4;h.add(t0);bewegt(h,t=>{h.rotation.y=t*5;h.rotation.x=.08});bewegt(m.g,t=>{m.g.position.x=7.4+Math.cos(t*5)*-.06;m.g.position.z=6.6+Math.sin(t*5)*.06})}
  /* Zeichentisch mit kleinem Zirkel, Frau zeichnet; Kreisschablone */
  {const q=grp(-4.4,0,10.6,g);q.rotation.y=2.7;tischL(q,0,0,2.4,1.4,0xb8824a);box(1.9,.03,1.1,W,0,1.03,0,q);[.42,.3,.17].forEach((r,i)=>fpRing(q,r-.02,r+.02,[0xe0453a,0x2f8fd8,0x3fae55][i],.2,1.06,0,20));{const z=grp(.2,1.06,0,q);deStab(z,[0,0,0],[.2,.8,0],.025,ME);deStab(z,[.42,0,0],[.2,.8,0],.025,ME);sph(.06,0xe0453a,.2,.85,0,z);bewegt(z,t=>{z.rotation.y=-t*1.2})}R.kasten(-4.4,10.6,2.5,1.5,2.7);}
  {const m=euR(R,-5.9,11.1,1.7,1,{j:0x7a55c8});armSchwung(m,'ar',1.15,.16,2.4,0)}
  {const q=grp(8.6,0,-8,g);q.rotation.y=-.75;fpPlatte(q,'schabl',[[-1.9,0],[1.9,0],[1.9,3.6],[-1.9,3.6]],.16,0x3fae55,0,.2,0);[[-1,2.7,.62],[.7,2.75,.5],[-1.05,1.2,.44],[.1,1.45,.36],[1.15,1.2,.52]].forEach(p=>{const c=bwRund(q,p[2],.2,0xf2f8e8,p[0],p[1]+.2,0);c.rotation.x=Math.PI/2;const d=bwRund(q,p[2]*1.14,.18,0x2a7a40,p[0],p[1]+.2,0);d.rotation.x=Math.PI/2});[-1.3,1.3].forEach(x=>box(.4,.3,1.2,0xb8824a,x,.15,0,q,true));R.kasten(8.6,-8,3.9,.8,-.75)}
  /* Riesenstift und Radiergummi, Zirkelkasten */
  {llStift(g,-8.6,-8,5.6,.42,0xe0453a);R.k(-8.6,-8,.6);llStift(g,-7.4,-9.2,4.4,.36,0x3fae55);R.k(-7.4,-9.2,.55);llGummi(g,4.6,10.8,.95,.5);R.k(4.2,11,.75);R.k(5.2,10.5,.75)}
  /* Zuschauende, Kind mit rollendem Reifen läuft um das Podest */
  {const m=euR(R,-3.1,6.6,2.7,3,{s:1});armSchwung(m,'ar',1.9,.3,2,0);const n=euR(R,3.1,6.6,-2.8,14,{});armSchwung(n,'al',1.7,.2,1.5,1);euR(R,4.4,5.9,-2.5,8,{s:1,ruck:LLF[2]})}
  {const m=euLaeufer(R,fpEck(0,Z,6.95,28).reverse(),2.3,4,heuteO(6,{s:1})),w=m.g.parent;m.ar.rotation.x=-1.1;const h=grp(1.35,.72,-.45,w),t0=new THREE.Mesh(fpGReif(),mat(0x2f8fd8));h.add(t0);box(.08,1.3,.05,W,0,0,0,h);bewegt(h,t=>{h.rotation.z=-t*2.3/.72});const s=grp(0,-.82,.1,m.ar);cyl(.03,.5,0x9a6a3a,0,-.1,0,s)}
  {const p=R.P(11.2,2.4);llLinealbank(g,11.2,2.6,-1.35,2.6);R.kasten(11.2,2.6,.9,2.7,0);euFig(11.1,2.4,-1.35,heuteO(2,{sitzt:1,y:.67,hr:0xb0aaa0}),g)}
  [[-11.6,3,0,.5],[11.9,-5.6,0,.55],[-5.9,-11,0,.6],[6,-11.2,0,.6],[-11.9,-5,0,.5]].forEach(p=>{const q=R.P(p[0],p[1]);llFormbaum(q[0],q[1],p[2],p[3])});
  {const q=R.P(0,0);flieger(q[0],q[1],9,12.5,1,.4,SV[3][0],SV[3][1]);falter(R.P(5,8)[0],R.P(5,8)[1],3,1.6,2,0xf6d030)}
  deRand(R,40,11.9,12.9)}

/* ---------- Murmelbahn: Aufzug, hohe Bahn mit Kurven, Trichter, Wippe, Becken; Murmeln rollen im Kreislauf ---------- */
function ortMurmelbahn(){const R=rahmen('Murmelbahn'),g=R.g,W=0xfaf8f0,MF=[0xe0453a,0x2f8fd8,0xf7cc2e,0x3fae55,0x7a55c8,0xf2902a,0xec6aa8];
  R.sch(0,0,13.8,0x9ac870,.04);R.sch(0,0,11.8,0xc8dcec,.085);for(let i=0;i<46;i++){const a=i*2.4,q=Math.sqrt(i/46)*11.2,x=Math.cos(a)*q,z=Math.sin(a)*q;fpRing(g,.5,.62,W,x,.11,z,14);if(i%3===1)fpMosaik(g,'mbPunkt',[fpEck(0,0,.44,14)],[0xf6a0cc,0xf7dc6a,0x9ae08a,0xf7b06a,0xc8a8f0][i%5],x,.11,z)}
  const ku=(P,n)=>new THREE.CatmullRomCurve3(P.map(p=>new THREE.Vector3(p[0],p[1],p[2]))).getSpacedPoints(n).map(v=>[v.x,v.y,v.z]),r=.5,C=[.6,-2.2];
  /* Bahn 1 vom Aufzug außen herum bis zum Trichter, Bahn 2 vom Trichter zur Wippe (Höhe = Rand der Rinne) */
  const B1=ku([[-9,10,9],[-9.7,9.7,5.4],[-10.7,9.3,.4],[-9.4,8.9,-5],[-5,8.45,-9],[1,8,-10.6],[6.6,7.5,-9],[9.8,7.1,-4.8],[9.4,6.75,-.2],[6.6,6.5,2],[4,6.35,1.4],[2.85,6.2,-.6],[2.7,6.1,-2.2]],74),B2=ku([[.6,3.5,-2.2],[-2.2,3.1,-3.1],[-5.6,2.6,-3.9],[-8.2,2.2,-2.7],[-9,1.85,-.4],[-9,1.72,.8]],26);
  fpRinne(g,'mb1',B1,.62,0xf2902a);fpRinne(g,'mb2',B2,.62,0x20a8a0);
  /* Stützen aus Buntstiften */
  const stu=(B,i,c)=>{const p=B[i],h=p[1]-.62;cyl(.17,h,c,p[0],h/2,p[2],g,true);cyl(.34,.2,dk(c,.8),p[0],.14,p[2],g);box(.9,.12,.5,dk(c,.8),p[0],h-.02,p[2],g);R.k(p[0],p[2],.3)};[10,17,24,31,38,45,52,59].forEach((i,k)=>stu(B1,i,LLF[(k*3)%8]));[7,13,19,25].forEach((i,k)=>stu(B2,i,LLF[(k*3+1)%8]));
  /* Trichter */
  {const q=grp(C[0],0,C[1],g),N=20,ri=[[2.75,6.35],[2.6,5.75],[1.5,4.75],[.66,4.15],[.66,3.75]];fpForm(q,'trichter',()=>{const f=[];for(let k=0;k<4;k++)for(let i=0;i<N;i++){const a=i/N*6.28319,b=(i+1)/N*6.28319,p=(w,j)=>[Math.cos(w)*ri[j][0],ri[j][1],Math.sin(w)*ri[j][0]];if(k===0&&a>=0&&i<1||k===0&&i===N-1)continue;f.push([p(a,k),p(b,k),p(b,k+1),p(a,k+1)])}return{f,zwei:1}},0xec6aa8,0,0,0,true);
   [1.05,3.14,5.24].forEach((a,i)=>{const x=Math.cos(a)*2.74,z=Math.sin(a)*2.74;cyl(.18,5.6,[0x7a55c8,0xf7cc2e,0x2f8fd8][i],x,2.8,z,q,true);cyl(.36,.2,0x5a5a62,x,.14,z,q);R.k(C[0]+x,C[1]+z,.32)});for(let k=0;k<3;k++){const a=[1.05,3.14,5.24][k],b=a+2.094;deStab(q,[Math.cos(a)*2.74,5,Math.sin(a)*2.74],[Math.cos(b)*2.74,5,Math.sin(b)*2.74],.07,W)}}
  /* Weg einer Murmel als Punkte mit Geschwindigkeit; daraus die Zeiten */
  const M=[],ad=(p,v)=>M.push([p[0],p[1],p[2],v]),LU=-.62+r+.03;B1.forEach((p,i)=>ad([p[0],p[1]+LU,p[2]],2.6+i*.045));
  for(let i=1;i<=60;i++){const u=i/60,a=-u*6.28319*2.75,q=2.1*(1-u)+.02,rr=q<.66?.66:q,y=rr>1.5?4.75+(rr-1.5)/1.1*1:4.15+(rr-.66)/.84*.6;ad([C[0]+Math.cos(a)*q*.98,y+.52-(u>.9?(u-.9)*4:0),C[1]+Math.sin(a)*q*.98],4.6+u*1.2)}
  ad([B2[0][0],B2[0][1]+LU,B2[0][2]],5);B2.slice(1).forEach((p,i)=>ad([p[0],p[1]+LU,p[2]],2.8+i*.05));
  const iW=M.length-1,WZ=2.65,WL=1.75,WY=1.12,WA=.2;ad([-9,WY+.62-WL*Math.sin(WA),WZ-WL],2.6);ad([-9,WY+.6-WL*Math.sin(WA),WZ+WL],2.3);ad([-9,1,WZ+WL+.5],2.6);ad([-9,.95,8.3],2.2);ad([-9,1,9.4],2.2);const iL=M.length-1;ad([-9,9.9,9.6],2.4);ad([-9,10+LU,9],2);
  const Tz=[0];for(let i=1;i<=M.length;i++){const a=M[i-1],b=M[i%M.length];Tz.push(Tz[i-1]+Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2])/a[3])}const T=Tz[M.length],NM=7,DT=T/NM,tw=Tz[iW+1],te=Tz[iW+2],dw=te-tw;
  /* Wippe: kippt, sobald die Murmel über die Mitte rollt, und schwingt wieder zurück */
  const neig=u=>{const w=((u-tw)%DT+DT)%DT;return w<dw*.5?WA:w<dw*.72?WA-2*WA*fpWeich((w-dw*.5)/(dw*.22)):w<dw*1.15?-WA:-WA+2*WA*fpWeich((w-dw*1.15)/.5)};
  {const q=grp(-9,WY,WZ,g);box(1.3,.12,WL*2,0xf7cc2e,0,-.0,0,q,true);[-.62,.62].forEach(x=>box(.12,.44,WL*2+.04,0xe0453a,x,.1,0,q));bewegt(q,t=>{q.rotation.x=-neig(t)});[-.85,.85].forEach(x=>{const a=fpPlatte(g,'wippB',[[-.6,0],[.6,0],[0,1.2]],.16,0x7a55c8,-9+x,.06,WZ);a.rotation.y=Math.PI/2});const c=cyl(.1,1.9,0x5a5a62,-9,WY-.08,WZ,g);c.rotation.z=Math.PI/2;R.kasten(-9,WZ,1.9,3.5,0)}
  R.linie(B2[13][0],B2[13][2],B2[20][0],B2[20][2],.5);R.linie(B2[20][0],B2[20][2],B2[26][0],B2[26][2],.5);
  /* Murmeln: zwei Farben, damit man das Rollen sieht */
  {const mu=Array.from({length:NM},(_,i)=>{const w=grp(0,0,0,g),k=grp(0,0,0,w);fpKugel(k,r,MF[i],0,0,0);const b=new THREE.Mesh(fpGBand(),mat([W,0xf7cc2e,0xe0453a,W,0xf7cc2e,W,0x2f8fd8][i]));k.add(b);b.rotation.y=.5;w.userData.keep=1;k.userData.keep=1;return[w,k]});let idx=mu.map(()=>0);
   const setz=(w,k,t,i)=>{const u=((t+i*DT)%T+T)%T;let j=idx[i];if(Tz[j]>u)j=0;while(Tz[j+1]<u)j++;idx[i]=j;const a=M[j],b=M[(j+1)%M.length],f=(u-Tz[j])/(Tz[j+1]-Tz[j]||1);if(j===iW+1){const s=-WL+2*WL*f,n=neig(t);w.position.set(-9,WY+.08+r*Math.cos(n)+s*Math.sin(n),WZ+s*Math.cos(n))}else w.position.set(a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,a[2]+(b[2]-a[2])*f);const dx=b[0]-a[0],dz=b[2]-a[2];if(Math.hypot(dx,dz)>.02){w.rotation.y=Math.atan2(-dz,dx);k.rotation.z=-(t+i)*5}};
   bewegt(mu[0][0],t=>mu.forEach((q,i)=>setz(q[0],q[1],t,i)))}
  /* Becken am Ende der Wippe, voller Murmeln, in der Mitte die Rollrinne */
  {const q=grp(-9,0,6.5,g);for(let i=0;i<18;i++){const a=i/18*6.283;if(Math.abs(Math.cos(a))<.3)continue;const b=box(.74,.75,.3,i%2?0xe0453a:0xf7cc2e,Math.cos(a)*2,.42,Math.sin(a)*2,q,true);b.rotation.y=Math.PI/2-a}bwRund(q,1.95,.12,0x2a5a8a,0,.12,0);box(1.1,.1,4.2,0xe8c48e,0,.35,0,q,true);[-.58,.58].forEach(x=>box(.08,.3,4.2,0xb8824a,x,.48,0,q));for(let i=0;i<34;i++){const a=i*2.4,d=Math.sqrt((i+1)/34)*1.65,x=Math.cos(a)*d,z=Math.sin(a)*d;if(Math.abs(x)<.82)continue;R.i('sph',-9+x,.42+(i%3)*.1,6.5+z,.27,.27,.27,MF[i%7])}R.k(-9,6.5,2.1)}
  /* Aufzug: vier Stiftpfosten, umlaufende Mitnehmer */
  {const q=grp(-9,0,9.9,g);[[-.85,-.75],[.85,-.75],[-.85,.75],[.85,.75]].forEach((p,i)=>llStift(q,p[0],p[1],11.6,.17,LLF[i*2]));[3,6,9.1].forEach(y=>{[-.75,.75].forEach(z=>{if(z<0&&y>9)return;box(1.8,.14,.14,W,0,y,z,q)});[-.85,.85].forEach(x=>box(.14,.14,1.6,W,x,y,0,q))});box(2.5,.16,2.3,0x2f8fd8,0,11.1,0,q,true);cone(1.7,1.3,0xe0453a,0,11.8,0,q,true);box(.12,10.2,.1,0x5a5a62,0,5.2,.28,q);
   const n=6,L=Array.from({length:n},()=>{const k=grp(0,0,0,q);box(1.1,.12,.8,0xf7cc2e,0,0,-.3,k,true);return k});bewegt(L[0],t=>L.forEach((k,i)=>{const u=((t*2.4/9.6)+i/n)%1;k.position.set(0,.35+u*9.1,0)}));L.forEach(k=>{k.userData.keep=1});R.kasten(-9,9.9,2.1,1.9,0);
   const ra=grp(1.15,1.6,.1,q);const c=cyl(.55,.12,0xe0453a,0,0,0,ra);c.rotation.z=Math.PI/2;const h=cyl(.07,.5,W,.25,.38,0,ra);h.rotation.z=Math.PI/2;bewegt(ra,t=>{ra.rotation.x=t*2.4});const m=euR(R,-6.6,10,-Math.PI/2,7,{s:1});armSchwung(m,'ar',1.3,.35,2.4,0)}
  /* Zickzack-Murmelbrett: kleine Murmeln rollen im Zickzack herunter */
  {const q=grp(6.9,0,-5.6,g);q.rotation.y=-.75;box(4.2,5,.2,0xe8c48e,0,2.9,0,q,true);[-2,2].forEach(x=>{box(.24,5.6,.3,0x9a6a3a,x,2.8,0,q,true);box(.34,.24,1.7,0x7a4a2a,x,.14,0,q,true)});box(4.3,.24,.4,0x9a6a3a,0,5.5,0,q,true);const Y=[4.8,3.9,3,2.1,1.2],Q=[];Y.forEach((y,i)=>{const s=i%2?-1:1,b=box(3.3,.1,.5,LLF[(i*2)%8],-s*.25,y-.2,.34,q);b.rotation.z=-s*.13;Q.push([-s*1.75,y+.22+.1],[s*1.3,y-.2*1+.03])});box(3.8,.3,.1,0x9a6a3a,0,.55,.62,q);box(3.8,.1,.6,0x9a6a3a,0,.45,.35,q);Q.push([1.6,.72],[-1.6,.68]);
   const K=[0];for(let i=1;i<Q.length;i++)K.push(K[i-1]+Math.hypot(Q[i][0]-Q[i-1][0],Q[i][1]-Q[i-1][1]));const KL=K[K.length-1];const s=[0,1,2,3].map(i=>{const w=grp(0,0,.4,q);sph(.2,MF[i+1],0,0,0,w);w.userData.keep=1;return w});bewegt(s[0],t=>s.forEach((w,i)=>{const u=(t*1.9+i*KL/4)%KL;let j=0;while(K[j+1]<u)j++;const f=(u-K[j])/(K[j+1]-K[j]);w.position.set(Q[j][0]+(Q[j+1][0]-Q[j][0])*f,Q[j][1]+(Q[j+1][1]-Q[j][1])*f,.4)}));
   for(let i=0;i<9;i++){const c=cyl(.26,.06,MF[i%7],-1.5+(i%3)*1.5,1.5+Math.floor(i/3)*1.35,-.13,q);c.rotation.x=Math.PI/2}R.kasten(6.9,-5.6,4.5,1.3,-.75);const m=euR(R,4.6,-4.6,2.2,11,{s:1});armSchwung(m,'ar',2,.35,2,0);const n=euR(R,7.4,-2.9,-2.9,3,{});armSchwung(n,'al',1.6,.2,1.4,1)}
  /* Sandkreis: Murmelspiel mit Mulde, eine Murmel rollt hinein */
  {const q=grp(5.4,0,8.2,g);mesh(fpG40(),0xd8a860,0,.1,0,2.5,.06,2.5,q);mesh(fpG40(),0xf2deb0,0,.125,0,2.25,.06,2.25,q);cyl(.34,.03,0xa88048,0,.165,0,q);fpRing(q,1.5,1.58,W,0,.165,0,24);[[.9,.3,0],[-.8,.7,1],[-.6,-.9,3],[.5,-1,4],[1.3,-.5,2],[-1.4,-.1,6]].forEach(p=>sph(.17,MF[p[2]],p[0],.32,p[1],q));const b=grp(0,.34,0,q);sph(.18,0xe0453a,0,0,0,b);sph(.1,W,.12,.06,0,b);bewegt(b,t=>{const u=(t*.3)%1,f=1-Math.pow(1-Math.min(1,u*1.5),2);b.position.set(-1.7*(1-f),.34-(f>.97?.1:0),1.6*(1-f));b.rotation.z=-f*9});
   const kn=(x,z,r0,i)=>{const m=euFig(x,z,r0,heuteO(i,{s:1}),q);m.bl.rotation.x=1.5;m.br.rotation.x=1.5;m.g.position.y=-.38;m.al.rotation.x=-.5;armSchwung(m,'ar',.8,.25,1.9,i);R.k(5.4+x,8.2+z,.55)};kn(-2,1.9,2.3,4);kn(2.1,-1.5,-.95,9);}
  /* Riesenmurmeln, Beutel, Zuschauende, laufendes Kind */
  [[8.9,-9.9,1.3,0,2],[12.3,-4.4,.9,1,0],[6.6,-11.6,.8,3,5],[-3.6,-6.8,.9,4,2],[11.9,3.4,1.1,5,1]].forEach((p,i)=>{const k=grp(p[0],p[2]+.06,p[1],g);k.rotation.set(.4*i,.7*i,.5);fpKugel(k,p[2],MF[p[3]],0,0,0);const b=new THREE.Mesh(fpGBand(),mat(i%2?W:MF[p[4]]));b.scale.setScalar(p[2]/.5);k.add(b);R.k(p[0],p[1],p[2])});
  {const m=euR(R,-6.4,3.8,-1.9,1,{j:0x2a8a8a});armSchwung(m,'ar',1.6,.25,1.5,0);euR(R,-6.3,1.9,-1.5,5,{s:1});const n=euR(R,3.6,3.9,-2.6,13,{s:1});armSchwung(n,'ar',2.5,.25,2.6,0)}
  euLaeufer(R,[[-3.6,4.9],[2,4.9],[2.3,2.2],[-3.6,2.2]],1.8,0,heuteO(0,{s:1,ruck:LLF[5]}));
  [[-12.4,-6.4,0,.7],[-7.6,-11,3,.65],[2.6,-12.8,0,.55],[12.4,-.4,3,.55],[-12.7,2.2,0,.5]].forEach(p=>{const q=R.P(p[0],p[1]);llFormbaum(q[0],q[1],p[2],p[3])});
  {const q=R.P(0,0);flieger(q[0],q[1],10,13,0,.4,SV[4][0],SV[4][1]);falter(R.P(4,11)[0],R.P(4,11)[1],2.5,1.7,0,0x5ab0f0)}
  deRand(R,44,12.2,13.8)}
function etappeFP(){[ortKoerperpark,ortSpiegelgarten,ortTangram,ortParkett,ortZirkelwiese,ortMurmelbahn].forEach(f=>{try{f()}catch(e){console.error('Fehler in '+f.name+':',e)}})}
/* ---------- Teil gl.js ---------- */
/* ==================== Gebiet Geschichtenland (7 Orte, Kürzel gl) ==================== */
/* Lokale Koordinaten je Ort: +z zeigt zum Stichweg (Eingang). Der Streifen |x|<2.5 vom Eingang bis etwa zur Mitte bleibt frei. */
/* Ausschnitt aus Pappe: Vieleck (Punkte [x,y]) mit Dicke d, Mitte der Dicke bei z; s = Größe oder [sx,sy]; key eindeutig je Form */
function glForm(par,key,pts,d,col,x,y,z,s,cast){s=s||1;const G=bwGeo('gl'+key,()=>{const f=new THREE.Shape();(typeof pts==='function'?pts():pts).forEach((p,i)=>i?f.lineTo(p[0],p[1]):f.moveTo(p[0],p[1]));const e=new THREE.ExtrudeGeometry(f,{depth:1,bevelEnabled:false});e.translate(0,0,-.5);return e});return mesh(G,col,x||0,y||0,z||0,s[0]||s,s[1]||s,d,par,cast)}
/* geglättete geschlossene Linie und nach außen versetzte Linie (Rand um einen Ausschnitt) */
const glGlatt=(p,st)=>spl(p.concat([p[0]]),st).slice(0,-1);
function glAussen(p,b){let f=0;p.forEach((q,i)=>{const r=p[(i+1)%p.length];f+=q[0]*r[1]-r[0]*q[1]});const v=f>0?1:-1,n=p.length;return p.map((q,i)=>{const a=p[(i+n-1)%n],c=p[(i+1)%n],l1=Math.hypot(q[0]-a[0],q[1]-a[1])||1,l2=Math.hypot(c[0]-q[0],c[1]-q[1])||1,n1=[(q[1]-a[1])/l1*v,-(q[0]-a[0])/l1*v],n2=[(c[1]-q[1])/l2*v,-(c[0]-q[0])/l2*v];let mx=n1[0]+n2[0],my=n1[1]+n2[1];const m=Math.hypot(mx,my)||1;mx/=m;my/=m;const k=b/Math.max(.45,mx*n1[0]+my*n1[1]);return[q[0]+mx*k,q[1]+my*k]})}
/* Ausschnitt mit Rand (Papierrand weiß oder Comic-Rand schwarz): der Rand ist dünner und breiter, die Farbe liegt auf beiden Seiten davor */
function glSchnitt(par,key,pts,col,x,y,z,s,rand,randf,d){const q=grp(x,y,z,par);q.scale.set(s||1,s||1,1);d=d||.16;glForm(q,key+'r',()=>glAussen(pts,rand||.1),d,randf==null?0xfdfbf2:randf,0,0,0,1,true);glForm(q,key,pts,d+.08,col,0,0,0,1);return q}
/* Band auf dem Boden entlang von Punkten (Teppich, Lesezeichen, Straße) */
function glBand(par,pts,w,h,col,st,y){const q=spl(pts,st||.9);for(let i=0;i<q.length-1;i++){const a=q[i],c=q[i+1],l=Math.hypot(c[0]-a[0],c[1]-a[1]);box(l+w*.14,h,w,col,(a[0]+c[0])/2,(y||0)+h/2,(a[1]+c[1])/2,par).rotation.y=-Math.atan2(c[1]-a[1],c[0]-a[0])}return q}
/* helles Papier, das auch im Schatten weiß bleibt */
let GL_HELLM=null;const glHell=m=>{m.material=GL_HELLM=GL_HELLM||new THREE.MeshBasicMaterial({color:0xf4efe0});return m};
const GL_STERN=Array.from({length:10},(_,i)=>{const a=i*.6283+1.5708,r=i%2?.45:1;return[Math.cos(a)*r,Math.sin(a)*r]}),
 GL_HERZ=glGlatt([[0,-1],[-.62,-.35],[-1,.2],[-.86,.72],[-.45,.86],[-.08,.6],[0,.42],[.08,.6],[.45,.86],[.86,.72],[1,.2],[.62,-.35]],.5),
 GL_MOND=Array.from({length:11},(_,i)=>{const a=.7+i*.489;return[Math.cos(a),Math.sin(a)]}).concat(Array.from({length:9},(_,i)=>{const a=5.35-i*.53;return[.42+Math.cos(a)*.74,Math.sin(a)*.78]})),
 GL_FISCH=glGlatt([[1,0],[.5,.42],[-.2,.42],[-.62,.1],[-1.1,.45],[-.95,0],[-1.1,-.45],[-.62,-.1],[-.2,-.42],[.5,-.42]],.4),
 GL_VOGEL=glGlatt([[1.1,.1],[.75,.3],[.5,.34],[.1,.16],[-.5,.1],[-1.2,.34],[-1,-.05],[-.4,-.3],[.3,-.26],[.75,-.05]],.4),
 GL_TANNE=[[-.06,0],[.06,0],[.06,.13],[.37,.13],[.2,.37],[.31,.37],[.15,.6],[.24,.6],[0,1],[-.24,.6],[-.15,.6],[-.31,.37],[-.2,.37],[-.37,.13],[-.06,.13]],
 GL_LAUB=glGlatt([[-.2,.3],[-.42,.45],[-.4,.68],[-.24,.78],[-.16,.96],[.1,1],[.24,.86],[.4,.74],[.43,.5],[.24,.32]],.2),
 GL_WOLKE=glGlatt([[-1.6,-.4],[-1.9,0],[-1.4,.4],[-.8,.5],[-.3,.95],[.5,.85],[.8,.45],[1.5,.4],[1.8,0],[1.5,-.4]],.6),
 GL_FUCHS=[[1.5,.95],[1.1,1.22],[1.02,1.55],[.8,1.2],[.55,1],[-.6,1],[-1.1,1.15],[-1.7,1.6],[-2.1,1.5],[-1.9,.95],[-1.3,.65],[-.95,.6],[-1,0],[-.75,0],[-.6,.45],[.35,.45],[.4,0],[.65,0],[.72,.6],[1.05,.82]],
 GL_HIRSCH=[[1.45,1.95],[1.15,2.15],[1.2,2.6],[1.55,2.95],[1.42,3.05],[1.1,2.75],[1.05,3.2],[.9,3.2],[.92,2.65],[.6,2.95],[.5,2.85],[.9,2.3],[.85,2.05],[.6,1.5],[-.8,1.45],[-1.05,1.6],[-1,1.2],[-.95,0],[-.75,0],[-.62,.85],[.35,.85],[.45,0],[.65,0],[.75,1],[1,1.6],[1.4,1.75]];
/* Feder: Spitze im Ursprung, zeigt nach oben (+y), Länge L; Fahne liegt in der xy-Ebene */
function glFeder(par,L,col,kiel){const q=grp(0,0,0,par);const F=glGlatt([[0,.3],[.06,.33],[.12,.46],[.135,.62],[.12,.78],[.07,.92],[.02,1],[-.05,.9],[-.09,.74],[-.1,.56],[-.08,.42],[-.03,.34]],.1);glForm(q,'feder',F,L*.016,col,0,0,0,L,true);cyl(L*.011,L*.92,kiel||0xfaf6e8,0,L*.5,0,q,true);cone(L*.016,L*.1,0x3a3a44,0,L*.05,0,q).rotation.x=Math.PI;for(let i=0;i<9;i++)[-1,1].forEach(s=>{const b=box(L*.09,L*.006,L*.022,dk(col,.82),s*L*.05,L*(.42+i*.055),0,q);b.rotation.z=s*.75});return q}
/* Tintenfass mit Farbe, oben offen */
function glTinte(par,x,z,s,col){const q=grp(x,0,z,par);q.scale.setScalar(s);cyl(1,1.1,0xb8d4ea,0,.6,0,q,true);cyl(1.03,.7,col,0,.5,0,q);cyl(1.06,.34,0xfdf8e8,0,.62,0,q);cyl(.55,.4,0xb8d4ea,0,1.3,0,q,true);cyl(.66,.14,0x3a3a44,0,1.5,0,q);cyl(.5,.04,col,0,1.585,0,q);return q}
/* Papierrolle (Schriftrolle) stehend, oben und unten aufgerollt, vorn und hinten beschrieben */
function glRolle(par,x,z,w,h,rot,y){const q=grp(x,y||0,z,par);q.rotation.y=rot||0;box(w,h,.07,0xf6e8c4,0,h/2+.2,0,q,true);[.18,h+.2].forEach(v=>{const r=cyl(.2,w+.1,0xe8d29c,0,v,.06,q,true);r.rotation.z=Math.PI/2;[-1,1].forEach(s=>sph(.16,0xa8602a,s*(w/2+.12),v,.06,q))});[-1,1].forEach(v=>{for(let i=0;i<Math.floor(h/.42)-1;i++)box(w*(.55+((i*7)%4)*.08),.07,.03,0x6a5a4a,0,h-.15-i*.42,v*.045,q)});return q}
const glZu=(x,z,tx,tz)=>Math.atan2(tx-x,tz-z);
/* sitzendes Kind auf einem Kissen, schaut zu (tx,tz) */
function glKissen(R,x,z,tx,tz,i,col,o){cyl(.72,.34,col,x,.28,z,R.g,true);cyl(.6,.1,dk(col,1.15),x,.47,z,R.g);const m=euFig(x,z,glZu(x,z,tx,tz),heuteO(i,Object.assign({sitzt:1,y:.5,s:1},o||{})),R.g);R.k(x,z,.65);return m}
/* aufgeschlagenes Buch in beiden Händen */
function glLesen(m,col){m.ar.rotation.x=-1.15;m.al.rotation.x=-1.15;const b=grp(0,1.12,.78,m.g);b.rotation.x=-.5;[-1,1].forEach(s=>{const h=grp(0,0,0,b);h.rotation.z=s*.22;box(.5,.05,.62,col,s*.26,0,0,h);box(.45,.07,.56,0xfdfaf0,s*.24,.03,0,h)});return m}

/* ---------- Riesenbuch: aufgeschlagenes stehendes Buch, die rechte Seite ist ein Tor, dahinter ein Papierwald mit Schloss und Drache ---------- */
function glBaum(R,x,z,h,art,col,rot,wipp){const q=grp(x,0,z,R.g);q.rotation.y=rot||0;if(art){box(h*.1,h*.36,.2,0x9a6a3a,0,h*.18,0,q,true);glSchnitt(q,'laub',GL_LAUB,col,0,0,0,h,.025);for(let i=0;i<4;i++)[-1,1].forEach(s=>glForm(q,'stern',GL_STERN,.04,0xf7cc2e,(-.2+(i%2)*.36)*h,(.5+i*.11)*h,s*.16,.2))}
  else{glSchnitt(q,'tanne',GL_TANNE,col,0,0,0,h,.03);const k=grp(0,0,0,q);k.rotation.y=Math.PI/2;glSchnitt(k,'tanne',GL_TANNE,dk(col,.86),0,0,0,h,.03)}R.k(x,z,.5);if(wipp)bewegt(q,t=>{q.rotation.z=Math.sin(t*1.3+x)*.05});return q}
/* freundlicher Papierdrache, schaut nach +x, etwa 6 hoch; Kopf nickt, Flügel schlägt */
function glDrache(par){const g=grp(0,0,0,par),A=0x4caf6a,B=0xf2902a;
  const K=glGlatt([[-4.5,2.6],[-4.3,1.2],[-3.1,.8],[-1.9,1.9],[-.7,2.8],[.2,3.4],[.35,4.5],[1.25,4.6],[1.5,3.3],[1.75,2],[1.45,1],[1.6,.1],[.45,.02],[.2,.75],[-.9,.7],[-.85,.05],[-2,.02],[-2.1,.55],[-3.2,.1],[-4.5,.4],[-5.1,1.5]],.6);
  for(let i=0;i<9;i++){const p=[[-3.9,1.15,-.4],[-3.1,.95,.2],[-2.4,1.5,.75],[-1.7,2.15,.65],[-1,2.65,.5],[-.35,3.05,.45],[.08,3.5,.9],[.2,4,1.35],[.3,4.5,1.4]][i];const s=glForm(g,'zacke',[[-.34,0],[.34,0],[0,.8]],.12,B,p[0],p[1],0,1);s.rotation.z=p[2]}
  glSchnitt(g,'drache',K,A,0,0,0,1,.1,null,.3);[-1,1].forEach(s=>{glForm(g,'bauch',()=>glGlatt([[1.1,4.2],[1.3,3.2],[1.5,2],[1.1,1.1],[.3,1.1],[.2,2],[.7,3.1]],.5),.06,0xf7e08a,0,0,s*.22,1);for(let i=0;i<4;i++)box(.8,.07,.05,0xe0b84a,.85,1.4+i*.5,s*.27,g);[[-1,1.9],[-1.6,1.4],[-.4,2.2],[-.9,1.2]].forEach(p=>cyl(.2,.06,dk(A,.82),p[0],p[1],s*.21,g).rotation.x=Math.PI/2)});
  glForm(g,'spitze',[[-.5,0],[.5,0],[0,1]],.3,B,-4.5,2.4,0,1).rotation.z=.2;
  const k=grp(.85,4.5,0,g);glSchnitt(k,'kopf',glGlatt([[-.7,-.2],[-.85,.5],[-.35,1.05],[.4,.95],[1.1,.6],[1.8,.5],[2,.05],[1.7,-.4],[.9,-.5],[0,-.5]],.4),A,0,0,0,1,.1,null,.5);
  [-1,1].forEach(s=>{const f=grp(0,0,s*.31,k);sph(.34,0xfdfdfa,.35,.62,0,f,1,1,.4);sph(.17,0x1a1a22,.45,.62,s*.1,f,1,1,.4);sph(.06,0xffffff,.5,.7,s*.16,f);sph(.1,dk(A,.6),1.7,.22,0,f,1,1,.5);const m=grp(0,0,s*.03,f);anStrich(m,[[1.75,-.12],[1.35,-.2],[.95,-.12],[.65,.08]],.07,0x7a2a2a);sph(.16,0xf29aa0,.5,.08,0,f,1,.8,.4);const h=cone(.16,.7,0xf7cc2e,-.3,1.25,-s*.1,k);h.rotation.z=.4});
  bewegt(k,t=>{k.rotation.z=Math.sin(t*1.1)*.13+.04});
  [-1,1].forEach(s=>{const f=grp(-.4,2.9,s*.3,g);glSchnitt(f,'fluegel',[[0,0],[-.5,1.7],[-1.1,2.9],[-1.6,2.2],[-2.2,2.4],[-2.2,1.5],[-2.9,1.2],[-1.6,.2]],B,0,0,0,1,.09,null,.1);[[-1,2.6],[-2,1.9],[-2.5,1.1]].forEach(p=>deStab(f,[0,.1,s*.1],[p[0],p[1],s*.1],.05,dk(B,.7)));bewegt(f,t=>{f.rotation.x=s*(.35+Math.sin(t*2.2)*.3)})});return g}
function ortRiesenbuch(){const R=rahmen('Riesenbuch zum Hineingehen'),g=R.g,BL=0x2f5fb4,PA=0xfbf5e4,RO=0xd8403a,GO=0xf2c230,TI=0x4a4a66;
  R.sch(0,0,14.6,0xd8c8a0,.04);R.sch(0,-4.1,10.2,0xbfe0a0,.12);R.sch(0,7.8,6.4,0xf0e4c4,.08);
  [[-6,-3.4,2.6],[-2,-7,2.8],[4.6,-5.6,3],[7.2,-2.6,2.1],[-8,-7.4,1.8],[1,-2.4,1.7],[7.4,-8.4,1.8]].forEach((p,i)=>R.i('cyl',p[0],.13+i%3*.012,p[1],p[2],.03,p[2],[0xa4d484,0xd2ecb4,0x94c878][i%3]));
  /* das Buch: zwei Hälften am Rücken, außen nach vorn gezogen */
  /* Das Buch verschwindet, solange die Spielfigur dahinter steht und die Kamera davor (sonst ist die Figur ganz verdeckt) */
  const BU=grp(0,0,0,g),H=7.5,L=grp(0,0,-.5,BU),S=grp(0,0,-.5,BU);bewegt(BU,()=>{const c=Math.cos(R.ry),s=Math.sin(R.ry),lo=p=>{const a=p.x-R.x,b=p.z-R.z;return[a*c-b*s,a*s+b*c]},f=lo(spieler.position),k=lo(camera.position);BU.visible=!(Math.abs(f[0])<11&&f[1]<-1.2&&f[1]>-16&&k[1]>-.5)});L.rotation.y=.18;S.rotation.y=-.18;cyl(.55,H+.3,dk(BL,.8),0,(H+.3)/2,-.55,BU,true);[1,2.6,5.4,7].forEach(y=>cyl(.6,.16,GO,0,y,-.55,BU));
  box(9,H+.3,.3,BL,-4.5,(H+.3)/2,-.15,L,true);box(8.6,H-.2,.4,PA,-4.35,H/2+.1,.2,L,true);box(8.4,H-.4,.14,0xfffcf2,-4.25,H/2+.1,.45,L);
  const tor=(b,h,o)=>[[0,o],[0,h],[b,h],[b,o],[6.8,o],[6.8,3.6]].concat(Array.from({length:9},(_,i)=>{const a=(i+1)/10*Math.PI;return[4.6+Math.cos(a)*2.2,3.6+Math.sin(a)*1.6]}),[[2.4,3.6],[2.4,o]]);
  glForm(S,'deckel',tor(9,H+.3,0),.3,BL,0,0,-.15,1,true);glForm(S,'seiten',tor(8.65,H,.1),.4,PA,0,0,.2,1,true);glHell(glForm(S,'blatt',tor(8.45,H-.1,.1),.14,0xfffcf2,0,0,.45,1));
  /* Goldschmuck auf den Buchdeckeln (Rückseite) */
  [[L,-1],[S,1]].forEach(q=>{[.35,H-.1].forEach(y=>{if(q[1]>0&&y<1)return;box(8.4,.14,.06,GO,q[1]*4.6,y,-.32,q[0])});[.45,8.7].forEach(x=>box(.14,H-.4,.06,GO,q[1]*x,H/2+.1,-.32,q[0]));const st=glForm(q[0],'stern',GL_STERN,.08,GO,q[1]*4.6,q[1]>0?6.35:4.2,-.34,q[1]>0?.6:1.5);if(q[1]<0){glForm(q[0],'mond',GL_MOND,.08,0xfdf6dc,-7.3,6.2,-.34,.6);[[-1.8,6.4],[-2,1.6],[-7.2,1.6]].forEach(p=>glForm(q[0],'stern',GL_STERN,.08,0xfdf6dc,p[0],p[1],-.34,.4))}});
  /* Seitenkanten */
  for(let i=0;i<4;i++){box(.04,H-.4,.03,0xd8ceb0,-8.66,H/2,.05+i*.09,L);box(.04,H-.4,.03,0xd8ceb0,8.66,H/2,.05+i*.09,S)}
  /* rechte Seite: Text über dem Tor, Ranken ums Tor */
  llWort(S,'Es war einmal',4.4,5.75,.53,1.02,.05,[0xd8403a].concat(Array(12).fill(TI)),0,.07);
  {const bo=Array.from({length:13},(_,i)=>{const a=i/12*Math.PI;return[4.6+Math.cos(a)*2.45,3.6+Math.sin(a)*1.85]});const q=grp(0,0,.55,S);anStrich(q,[[7.05,.3]].concat(bo,[[2.15,.3]]),.14,0x3f8a4a);[[7.05,1],[7.05,2.4],[2.15,1.4],[2.15,2.8]].concat(bo.filter((_,i)=>i%2===1)).forEach((p,i)=>{sph(.24,LLF[[0,6,2,1,5][i%5]],p[0],p[1],.06,q,1,1,.4);sph(.1,0xfff4c0,p[0],p[1],.14,q,1,1,.5);sph(.17,0x4caf6a,p[0]+(i%2?.28:-.28),p[1]-.22,.02,q,1.3,.7,.3)})}
  for(let i=0;i<5;i++)box(.9,.07,.03,0xb8b4c4,7.9,4.6-i*.5,.53,S);for(let i=0;i<5;i++)box(1.1,.07,.03,0xb8b4c4,1.25,4.6-i*.5,.53,S);
  /* linke Seite: Bild mit Sonne, Bergen und Schloss, darunter Zeilen */
  {const q=grp(-4.6,0,.53,L);box(6.6,3.6,.03,0xbfe4f6,0,5.2,0,q);glForm(q,'berge',[[-3.3,0],[-3.3,.9],[-2.2,2],[-1.2,1],[0,2.3],[1.4,.9],[2.3,1.6],[3.3,.7],[3.3,0]],.04,0x7ab86a,0,3.4,.02,1);sph(.5,0xf7cc2e,2.3,6.2,0,q,1,1,.12);glForm(q,'minischloss',[[-.9,0],[-.9,1.3],[-.6,1.8],[-.3,1.3],[-.3,.9],[.3,.9],[.3,1.5],[.6,2.1],[.9,1.5],[.9,0]],.04,0xec6aa8,.1,3.5,.05,1);[[-3.35,5.2,.12,3.7],[3.35,5.2,.12,3.7],[0,7.02,6.8,.12],[0,3.38,6.8,.12]].forEach(b=>box(b[2],b[3],.05,GO,b[0],b[1],.02,q));for(let i=0;i<5;i++)box(6.4-(i%3)*.9,.12,.03,0xa8a4bc,-.2-(i%3)*.45,2.8-i*.5,0,q)}
  /* die Seite, die sich blättert: drei Streifen mit Bogen */
  {let p=grp(-.35,0,.62,L);const T=[];for(let i=0;i<3;i++){const s=grp(i?-1.75:0,0,0,p);box(1.78,H-.6,.05,0xfffdf4,-.88,H/2+.1,0,s,true);[-1,1].forEach(v=>{for(let j=0;j<9;j++)if(v>0||j>5)box(1.45,.1,.02,v>0&&j===0?RO:0xa8a4bc,-.88,H-1.1-j*.66,v*.035,s);if(v<0&&i===1){glForm(s,'stern',GL_STERN,.03,GO,-.88,5.6,-.04,.7)}});T.push(s);p=s}bewegt(T[0],t=>{T[0].rotation.y=.34+.28*Math.sin(t*.8)});bewegt(T[1],t=>{T[1].rotation.y=.12+.2*Math.sin(t*.8-.6)});bewegt(T[2],t=>{T[2].rotation.y=-.05+.3*Math.sin(t*.8-1.2)})}
  R.linie(0,-.7,-8.85,.9,.45);R.linie(0,-.7,2,-.35,.45);R.linie(7.2,.65,8.9,.95,.45);R.kasten(-5.1,2.5,7.4,3.4,.18);
  /* vor der Blätterseite: Papierblumen-Reihe */
  for(let i=0;i<9;i++){const x=-8.6+i*.85,z=4.5-i*.12;R.i('cyl',x,.5,z,.05,1,.05,0x3f9a46);R.i('blm',x,1.05+(i%2)*.2,z,.42,.16,.42,LLF[(i*3)%8]);R.i('sph',x,1.12+(i%2)*.2,z,.16,.14,.16,0xfdf6dc);R.i('box',x+.4,.16,z,.8,.3,.12,0x8cc870,.15)}
  /* Lesezeichen als Teppich durch das Tor */
  {const P=[[.2,6.6],[1.6,5],[3.7,2.9],[4.75,.4],[4.5,-2.2],[3.6,-5.2]],q=glBand(g,P,2.3,.05,RO,.8,.13);q.forEach((p,i)=>{if(i%2)R.i('box',p[0],.2,p[1],.5,.03,.5,GO,.78+i*.12)});for(let i=0;i<7;i++){R.i('cyl',-.8+i*.26,.16,7.3+i*.22-.5,.07,.08,.5,GO,.75)}}
  /* Papierwald */
  const G=[0x3f9a4a,0x56b05a,0x2f8a5a,0x7ac05a,0x8ad0a0,0xf2b04a];
  [[-9.6,-2,5.6,0,1],[-11.4,-5,6.4,0,0],[-9.6,-7.6,5,1,3],[-12,-2,5,1,5],[-8.2,-9.8,7,0,2],[-12.6,1.6,4.4,0,1],[9,-3.6,6,0,2],[11,-5.4,5.2,1,0],[10,-8,6.8,0,0],[12.4,-1.6,5,0,1],[8.2,-6.2,4.2,1,5],[12.8,2,4,1,3],[7.9,-10.8,5.6,0,3],[-5.6,-9.4,4.4,1,4],[2,-4.2,3.4,0,3],[-1.4,-2.6,2.6,0,1],[6.8,-3.2,2.8,0,0]].forEach((p,i)=>glBaum(R,p[0],p[1],p[2],p[3],G[p[4]],(i%5-2)*.22,i%6===1));
  /* Schloss in drei Papierlagen */
  {const c=grp(1,0,0,g);glSchnitt(c,'schloss1',[[-4.8,0],[-4.8,6.4],[-3,6.4],[-3,4.8],[-1.2,4.8],[-1.2,8],[1.2,8],[1.2,4.8],[3,4.8],[3,6.4],[4.8,6.4],[4.8,0]],0xc8a8f0,0,0,-11.8,1,.12);[[-3.9,6.4,1.3,2.4],[0,8,1.7,3],[3.9,6.4,1.3,2.4]].forEach((p,i)=>{glSchnitt(c,'dach'+i,[[-p[2],0],[p[2],0],[0,p[3]]],[0xec6aa8,0x7a55c8,0xec6aa8][i],p[0],p[1],-11.7,1,.1,null,.24);const f=grp(p[0],p[1]+p[3],-11.7,c);cyl(.05,1.1,0xfaf6e8,0,.5,0,f);const w=grp(0,.8,0,f);llPapier(w,'glfahne',[[[0,.3,0],[0,-.3,0],[1.1,0,0]]],[GO,RO,0x2fa8d8][i]);bewegt(w,t=>{w.rotation.y=Math.sin(t*2+i)*.6})});
   glSchnitt(c,'schloss2',[[-5.6,0],[-5.6,4.6],[-5,4.6],[-5,4.1],[-4.5,4.1],[-4.5,4.6],[-3.9,4.6],[-3.9,3.2],[-2.2,3.2],[-2.2,3.9],[-1.4,3.9],[-1.4,3.2],[-.4,3.2],[-.4,3.9],[.4,3.9],[.4,3.2],[1.4,3.2],[1.4,3.9],[2.2,3.9],[2.2,3.2],[3.9,3.2],[3.9,4.6],[4.5,4.6],[4.5,4.1],[5,4.1],[5,4.6],[5.6,4.6],[5.6,0]],0xf8c8dc,0,0,-10.6,1,.12);
   const B=glGlatt([[-.35,0],[-.35,.8],[0,1.2],[.35,.8],[.35,0]],.5);[[-3.9,5],[3.9,5],[0,6.2],[0,4.9]].forEach(p=>[-1,1].forEach(s=>glForm(c,'fenster',B,.06,0xfff0a8,p[0],p[1],-11.8+s*.14,1)));[[-4.75,2.4],[4.75,2.4]].forEach(p=>glForm(c,'fenster',B,.06,0x7a55c8,p[0],p[1],-10.46,1));
   glForm(c,'burgtor',[[-1.3,0],[-1.3,1.9],[-.8,2.6],[0,2.9],[.8,2.6],[1.3,1.9],[1.3,0]],.1,0x9a6a3a,0,.02,-10.46,1);[-.8,-.27,.27,.8].forEach(x=>box(.06,2.2,.04,0x6a4220,x,1.1,-10.39,c));sph(.1,GO,.5,1.3,-10.36,c);[-3.2,0,3.2].forEach(x=>box(.6,.06,1.2,0xfdfbf2,x,2,-11.2,c));for(let i=0;i<12;i++){const x=-5+(i*7%11)*.95;if(Math.abs(x)<1.6)continue;box(.5,.22,.04,0xeaa8c4,x,.5+(i%4)*.62,-10.47,c)}
   /* Rückseite: Papierstützen, Steine, Hintertür */[-3.9,0,3.9].forEach(x=>{const k=grp(x,0,-11.95,c);k.rotation.y=Math.PI/2;glForm(k,'stuetze',[[0,0],[0,4],[1.1,0]],.12,0xfdfbf2,0,0,0,1)});glForm(c,'burgtor',null,.1,0x9a6a3a,-1.95,.02,-11.92,[.6,.75]);sph(.08,GO,-1.5,1,-12,c);for(let i=0;i<22;i++)box(.55,.24,.04,i%2?0xb490e4:0xdcc4f8,-4.4+(i*7%12)*.8,.6+(i%6)*.66,-11.92,c);R.kasten(1,-11.4,11.8,2.6,0)}
  /* Drache steht auf einer Papierfeder-Falte und nickt; kleine Papierwolken steigen auf */
  {const d=glDrache(g);d.position.set(-3.5,1.75,-5.4);d.rotation.y=.1;d.scale.setScalar(1.2);[[-.95,0x7ac05a,1],[.95,0x8ad06a,.9],[0,0x5aa84a,1.06]].forEach(p=>glSchnitt(g,'huegel',glGlatt([[-6,0],[-5,1],[-3,1.7],[0,1.85],[2,1.6],[3.2,.8],[3.8,0]],1),p[1],-3.6,0,-5.4+p[0],p[2],.1));for(let i=0;i<5;i++)R.i('blm',-7.6+i*1.5,.5+(i%2)*.4,-4.32,.2,.2,.08,LLF[(i*3)%8]);R.kasten(-4.6,-5.4,9.6,2.4,.0);const W=[0,1,2].map(i=>glSchnitt(g,'wolke',GL_WOLKE,0xeef6fc,0,0,0,.3,.14,0x9ac8e8));bewegt(W[0],t=>{W.forEach((w,i)=>{const f=(t*.22+i/3)%1;w.position.set(.6+f*2.2,7.2+f*2.6,-5.4-f*.5);w.scale.setScalar(.08+.34*Math.sin(f*Math.PI))})});W.forEach(w=>{w.userData.frei=1})}
  /* Papierwolken auf Drähten, Papiervögel */
  [[-7.4,7.8,-10.6,1.1],[8.8,8.6,-10.2,1.2],[-11.4,7,-4.4,.8]].forEach((p,i)=>{const w=grp(p[0],0,p[2],g);cyl(.05,p[1],0xfaf6e8,0,p[1]/2,0,w);glHell(glSchnitt(w,'wolke',GL_WOLKE,0xfdfdfa,0,p[1],0,p[3],.14,0x8ac0e6).children[1]);bewegt(w,t=>{w.rotation.z=Math.sin(t*.7+i*2)*.04});R.k(p[0],p[2],.3)});
  [0,2.1,4.2].forEach((ph,i)=>{const v=grp(0,0,0,g);glSchnitt(v,'vogel',GL_VOGEL,LLF[[4,0,2][i]],0,0,0,.7,.12,null,.06);const f=[-1,1].map(s=>{const q=grp(-.1,.08,s*.05,v);llPapier(q,'glfl'+(s>0?1:0),[[[.35,0,0],[-.35,0,0],[-.2,0,s*1]]],0xfdfbf2);return q});bewegt(v,t=>{const a=t*.35+ph;v.position.set(1+Math.cos(a)*7,9+Math.sin(a*2)*.8+i*.5,-5.6+Math.sin(a)*3.6);v.rotation.y=-a-Math.PI/2;f[0].rotation.x=Math.sin(t*8+ph)*.6;f[1].rotation.x=-Math.sin(t*8+ph)*.6})});
  /* Kinder: im Wald, am Teppich, lesend vor dem Buch */
  {const a=euR(R,1.8,-7.6,-1,2,{s:1});armSchwung(a,'ar',2.4,.4,3.4,0);const b=euR(R,5.6,-7.6,.2,4,{s:1,hut:'krone',j:0x7a55c8});armSchwung(b,'al',2.3,.35,2.4,1);euR(R,-.2,-3.9,-1.9,9,{s:1,ruck:LLF[2]}).ar.rotation.x=-1.4;
   const c=euR(R,-2,8.2,glZu(-2.6,8.2,-3,0),6,{});c.ar.rotation.x=-2.1;c.al.rotation.x=-.3;euLaeufer(R,[[4.4,4.4],[5.6,5.6],[5.6,8],[3.8,8.4],[3.2,6.2]],1.8,0,heuteO(13,{s:1,ruck:LLF[4]}))}
  {const h=llStapel(g,-6.6,7.4,3,1.05,1);R.kasten(-6.6,7.4,3,2.2,0);glLesen(euFig(-6.6,7.9,.5,heuteO(5,{sitzt:1,y:h,s:1}),g),LLF[0]);llBuch(g,-9,0,5.6,2.4,1.8,.6,LLF[5],.5);R.k(-9,5.6,1.3);glLesen(euFig(-9,5.8,.5,heuteO(10,{sitzt:1,y:.6,s:1}),g),LLF[3])}
  /* Riesenbrille und Bücher rechts vorn */
  {const b=grp(9.6,.16,6.4,g);b.rotation.y=-.6;[-1,1].forEach(s=>{const r=new THREE.Mesh(new THREE.TorusGeometry(1,.13,5,16),mat(0x7a3a1a));r.position.set(s*1.25,1.1,0);r.castShadow=true;b.add(r);const e=cyl(.96,.03,0xbfe6f4,s*1.25,1.1,0,b);e.rotation.x=Math.PI/2;deStab(b,[s*2.25,1.2,0],[s*2.1,.1,-2.2],.1,0x7a3a1a)});deStab(b,[-.3,1.25,0],[.3,1.25,0],.12,0x7a3a1a);R.kasten(9.2,5.5,4.6,2.6,-.6)}
  {llBuch(g,5.6,0,10.6,2.2,1.7,.5,LLF[7],-.3);llBuch(g,5.7,.5,10.5,1.9,1.5,.45,LLF[1],.1);R.k(5.6,10.6,1.25);llLaterne(...R.P(-3.6,11.8),LLF[5]);llLaterne(...R.P(3.4,12),LLF[0]);const q=R.P(8.8,10.4);busch(q[0],q[1],.9);const w=R.P(-7.6,10.6);rosenbusch(w[0],w[1],.9);R.k(-7.6,10.6,.8)}
  deRand(R,44,13,14.5)}

/* ---------- Zelt der Geschichtenerzählerin: rundes Streifenzelt, Ohrensessel, Kissen, Laternen, Koffer, Mobile ---------- */
function ortErzaehlzelt(){const R=rahmen('Zelt der Geschichtenerzählerin'),g=R.g,A=0x9a3ab0,B=0xfdf0d0,GO=0xf2c230,CZ=-2.2,RA=7.3;
  R.sch(0,0,11.7,0xd8c8a0,.04);R.sch(0,CZ,7.2,0xb84a5a,.1);R.sch(0,CZ,5.8,0xf2c46a,.13);R.sch(0,CZ,5,0x2f6f9a,.16);R.sch(0,CZ,3.2,0xe8b04a,.19);R.sch(0,CZ,2.6,0x9a3a6a,.22);
  for(let i=0;i<24;i++){const a=i*.2618;R.i('box',Math.cos(a)*5.4,.145,CZ+Math.sin(a)*5.4,.5,.04,.5,i%2?0xb84a5a:0x2f6f9a,-a+.785);if(i%2)R.i('box',Math.cos(a)*4.1,.175,CZ+Math.sin(a)*4.1,.6,.04,.6,GO,-a+.785)}
  /* Wand ringsum, vorn 96 Grad offen */
  const h=a=>4.5+2.7*Math.max(0,Math.sin(a)),P=(a,r)=>[Math.cos(a)*r,CZ+Math.sin(a)*r];
  for(let i=0;i<12;i++){const a=(138+11+i*22)*Math.PI/180,p=P(a,RA),hh=Math.max(4.5,h(a));box(2.86,hh,.14,i%2?A:B,p[0],hh/2,p[1],g,true).rotation.y=-a+Math.PI/2;box(2.9,.3,.2,GO,p[0],.15,p[1],g).rotation.y=-a+Math.PI/2}
  {let v=null;for(let i=0;i<=12;i++){const p=P((138+i*22)*Math.PI/180,RA);if(v)R.linie(v[0],v[1],p[0],p[1],.2);v=p}}
  [42,138].forEach(w=>{const a=w*Math.PI/180,p=P(a,RA+.1);cyl(.2,h(a)+.3,0xa8703a,p[0],h(a)/2,p[1],g,true);sph(.3,GO,p[0],h(a)+.35,p[1],g);R.k(p[0],p[1],.4);/* geraffter Vorhang */const s=w<90?1:-1;for(let i=0;i<3;i++){const c=cone(.42-.06*i,h(a)-.3,i%2?B:A,p[0]-s*(.2+i*.42),(h(a)-.3)/2+.3,p[1]+.35+i*.14,g,true);c.rotation.z=s*(.1+i*.05)}});
  /* Dach: 16 Bahnen, vorn höher; Zipfelrand */
  {const N=16,T=[[],[]],Z=[[],[]],top=[0,11.2,CZ];for(let i=0;i<N;i++){const a=(i+.5)/N*6.2832,b=(i+1.5)/N*6.2832,u=P(a,RA+.9),v=P(b,RA+.9),m=P((a+b)/2,RA+.95),y1=h(a)-.1,y2=h(b)-.1,k1=P(a,3.4),k2=P(b,3.4),q1=[k1[0],8.3,k1[1]],q2=[k2[0],8.3,k2[1]],U=[u[0],y1,u[1]],V=[v[0],y2,v[1]];T[i%2].push([top,q1,q2],[q1,U,V],[q1,V,q2]);Z[(i+1)%2].push([U,V,[m[0],(y1+y2)/2-(Math.sin(a)>.5?.35:.7),m[1]]])}
   llPapier(g,'gldacha',T[0],A).castShadow=true;llPapier(g,'gldachb',T[1],B).castShadow=true;llPapier(g,'glzipfa',Z[0],GO);llPapier(g,'glzipfb',Z[1],0xe0604a);sph(.36,GO,0,11.4,CZ,g);const f=grp(0,11.6,CZ,g);cyl(.05,1.6,0xa8703a,0,.7,0,f);const w=grp(0,1.2,0,f);llPapier(w,'glfahne',[[[0,.3,0],[0,-.3,0],[1.1,0,0]]],0xe0453a).scale.setScalar(1.5);bewegt(w,t=>{w.rotation.y=Math.sin(t*1.7)*.6});
   [[200,0],[340,1],[165,2],[15,3]].forEach(q=>{const a=q[0]*Math.PI/180,u=P(a,RA+.9),v=P(a,RA+2.6);deStab(g,[u[0],h(a),u[1]],[v[0],.1,v[1]],.04,0xe8d8b0);cyl(.1,.6,0x8a5a30,v[0],.2,v[1],g);R.k(v[0],v[1],.3)});
   /* Sterne auf dem Dach */for(let i=0;i<8;i++){const a=(i*2+1)/16*6.2832,m=P(a+.1963,5.6),y=(8.3*(RA+.9-5.6)+h(a+.1963)*(5.6-3.4))/(RA+.9-3.4)+.12;sph(.3,GO,m[0],y,m[1],g,1,.5,1)}}
  /* Podest, Ohrensessel, Erzählerin */
  {const z=CZ-4.2;cyl(2.1,.4,0x8a5a30,0,.3,z,g,true);cyl(1.9,.06,0xc85a6a,0,.53,z,g);const s=grp(0,.54,z-.2,g),C=0x2a8a8a;box(2,.5,1.6,C,0,.45,0,s,true);box(1.5,.24,1.4,0x3aa8a4,0,.78,.1,s);box(2,2.5,.4,C,0,1.6,-.75,s,true);sph(1,C,0,2.8,-.75,s,1,.5,.2);[-1,1].forEach(q=>{box(.36,1,1.6,dk(C,.85),q*1,.85,0,s,true);cyl(.22,1.5,C,q*1,1.36,.02,s).rotation.x=Math.PI/2;box(.22,1.4,.8,C,q*.95,2.2,-.4,s,true);[-.6,.6].forEach(w=>cyl(.1,.24,0x5a3a22,q*.8,.12,w,s))});
   [[-.5,2.2],[.5,2.2],[0,1.8],[0,2.6]].forEach(p=>sph(.07,GO,p[0],p[1],-.53,s));
   const m=euFig(0,z+.15,0,heuteO(3,{sitzt:1,y:1.42,s:1.3,j:0xc83a6a,hr:0xd8d4cc,st:'pferd',lang:true,haut:SZ_HAUT[2],rock:0x5a3a9a}),g);m.g.position.y=1.42-.73*1.3;armSchwung(m,'ar',1.7,.5,1.6,0);armSchwung(m,'al',1.2,.35,1.1,1.4);[-1,1].forEach(q=>{const r=new THREE.Mesh(new THREE.TorusGeometry(.13,.025,4,10),mat(0x5a3a22));r.position.set(q*.18,.05,.5);m.kopf.add(r)});const kn=grp(0,2.02,z+.95,g);kn.rotation.x=.25;[-1,1].forEach(q=>{const b=grp(0,0,0,kn);b.rotation.z=q*.16;box(.72,.08,.95,0x7a3a1a,q*.37,0,0,b);box(.66,.1,.86,0xfdfaf0,q*.35,.05,0,b);for(let i=0;i<4;i++)box(.48,.02,.05,0x8a84a0,q*.35,.11,-.3+i*.2,b)});R.k(0,z,2.1)}
  /* Kinder und Großvater hören zu */
  [[-3.7,-5,3,0],[-4.2,-3,4,3],[-2.6,-1.6,9,1],[2.6,-1.7,6,6],[4.1,-3.5,11,4]].forEach((p,i)=>{const m=glKissen(R,p[0],p[1],0,-6.4,p[2],LLF[p[3]]);if(i===1||i===4)armSchwung(m,'ar',2.7,.2,3,i);else if(i===2){m.al.rotation.x=-1.3;m.ar.rotation.x=-1.3}});
  {hocker(g,-5.1,-.3,.75);euFig(-5.1,-.3,glZu(-5.1,-.3,0,-6),heuteO(0,{sitzt:1,y:.78,bart:1,hr:0xe8e4dc,j:0x6a8a5a}),g);R.k(-5.1,-.3,.7)}
  /* Geschichtenkoffer mit Krone, Muschel, Schlüssel, Bär, Zauberstab, Schiffchen */
  {const k=grp(4.6,.16,.3,g);k.rotation.y=-1.9;const C=0xa8602a;box(3,.9,1.8,C,0,.45,0,k,true);box(2.8,.06,1.6,0xf2d8a0,0,.9,0,k);const d=grp(0,.9,-.9,k);d.rotation.x=-.3;box(3,1.8,.3,C,0,.9,0,d,true);box(2.7,1.5,.06,0xe87a8a,0,.9,.16,d);glForm(d,'stern',GL_STERN,.04,GO,0,.9,.21,.45);[-1,1].forEach(s=>{box(.2,.94,1.86,dk(C,.7),s*1.1,.45,0,k);box(.2,1.84,.34,dk(C,.7),s*1.1,.9,0,d)});box(.5,.2,.1,GO,0,.75,.94,k);
   {const c=grp(-.95,.95,.1,k);cyl(.36,.28,GO,0,.14,0,c);for(let i=0;i<5;i++){const a=i*1.257;cone(.09,.24,GO,Math.cos(a)*.29,.38,Math.sin(a)*.29,c)}}
   {const b=grp(-.1,.95,-.1,k),F=0x9a6a3a;sph(.34,F,0,.3,0,b);sph(.28,F,0,.78,0,b);[-1,1].forEach(s=>{sph(.11,F,s*.22,1,0,b);sph(.04,0x1a1a1a,s*.1,.84,.25,b);sph(.12,F,s*.32,.36,.1,b);sph(.13,F,s*.2,.08,.24,b)});sph(.12,0xe8c89a,0,.7,.22,b)}
   {const s=llPapierschiff(k,.28,0xfafaf4);s.position.set(.85,.98,.35)}deStab(k,[.7,.98,-.5],[1.1,2,-.3],.04,0x3a3a44);glForm(k,'stern',GL_STERN,.08,GO,1.14,2.15,-.28,.28);for(let i=0;i<5;i++){const f=sph(.2,0xf8c0a8,.3+i*.05-.1,1,.5,k,.3,1,.6);f.rotation.z=(i-2)*.4}
   R.kasten(4.6,.3,3.1,2,-1.9);const m=euR(R,3.2,1.4,glZu(3.2,1.4,4.6,.3),7,{s:1});m.al.rotation.x=-1.2;armSchwung(m,'ar',1.35,.2,2.2,0)}
  /* Mobile unter dem Dach */
  {const m=grp(0,7.4,-1.2,g);cyl(.04,2.5,0xe8d8b0,0,1.25,0,m);const r=new THREE.Mesh(new THREE.TorusGeometry(2.1,.07,5,20),mat(0xa8703a));r.rotation.x=Math.PI/2;m.add(r);[0,1.57].forEach(a=>{const b=box(4.2,.07,.07,0xa8703a,0,0,0,m);b.rotation.y=a});
   [[GL_STERN,'stern',GO,.5],[GL_MOND,'mond',0xfdf6dc,.5],[GL_FISCH,'fisch',0x2fa8d8,.55],[GL_HERZ,'herz',0xe0453a,.45],[GL_VOGEL,'vogel',0x3fae55,.6],[GL_TANNE,'tanne',0x7a55c8,1]].forEach((q,i)=>{const a=i*1.047,l=.7+(i%3)*.4,x=Math.cos(a)*2.1,z=Math.sin(a)*2.1;cyl(.02,l,0xfaf6e8,x,-l/2,z,m);const s=grp(x,-l-.4,z,m);s.rotation.y=-a+Math.PI/2;glSchnitt(s,q[1],q[0],q[2],0,q[1]==='tanne'?-.5:0,0,q[3],.12,null,.08)});bewegt(m,t=>{m.rotation.y=t*.4})}
  /* Laternen an der Zeltwand, Truhe und Bücher hinten */
  [172,212,328,368].forEach((w,i)=>{const p=P(w*Math.PI/180,RA-.7);const l=grp(p[0],3.3,p[1],g);box(.62,.08,.62,0x3a3a44,0,.45,0,l);cone(.5,.4,0x3a3a44,0,.7,0,l);const k=new THREE.Mesh(gSph,new THREE.MeshBasicMaterial({color:[0xfff0b8,0xffd8a0][i%2]}));k.scale.set(.3,.38,.3);l.add(k);box(.62,.08,.62,0x3a3a44,0,-.42,0,l);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(c=>box(.06,.86,.06,0x3a3a44,c[0]*.27,0,c[1]*.27,l));const q=P(w*Math.PI/180,RA-.1);deStab(g,[p[0],4.1,p[1]],[q[0],4.2,q[1]],.04,0x3a3a44)});
  [[-5.2,-5.2,.7],[5.1,-5.4,-.7]].forEach((p,i)=>{const b=grp(p[0],.1,p[1],g);b.rotation.y=p[2];box(2.2,2.4,.7,0x9a6a3a,0,1.2,0,b,true);[.3,1.1,1.9].forEach((y,j)=>{for(let n=0;n<7;n++)box(.22,.56+((n*3+j)%3)*.06,.1,LLF[(n*3+j+i)%8],-.84+n*.28,y+.25,.36,b)});R.kasten(p[0],p[1],2.3,.8,p[2])});
  /* davor: Geschichtenwürfel mit Bildern, Bücherkarren, Lichterkette */
  {const W=(x,y,z,s,col,rot,a,b,c)=>{const q=grp(x,y,z,g);q.rotation.y=rot;box(s,s,s,col,0,s/2,0,q,true);[a,b,c,b].forEach((n,i)=>{const f=grp(0,s/2,0,q);f.rotation.y=i*Math.PI/2;const d=grp(0,0,s/2+.03,f);d.scale.set(s*.36,s*.36,1);AN_BILD[n](d,.11)})};W(6.6,.08,6.2,1.9,0x3a5aa8,.3,'haus','sonne','katze');W(8.7,.08,4.6,1.7,0x8a3a6a,-.3,'fisch','baum','blume');W(7.4,1.98,5.7,1.4,0x2a7a5a,.6,'katze','schnecke','haus');R.kasten(6.6,6.2,2,2,.3);R.k(8.7,4.6,1.2);const m=euR(R,5,7.8,2.2,12,{s:1});armSchwung(m,'ar',1.8,.3,2.2,0)}
  {const k=grp(-7.6,0,6,g);k.rotation.y=.75;box(3.4,.2,1.5,0x8a5a30,0,1,0,k,true);box(3.4,.9,.12,0xe0604a,0,1.4,-.7,k,true);box(3.4,.5,.12,0xe0604a,0,1.2,.7,k,true);[-1,1].forEach(s=>{box(.12,.8,1.5,0xe0604a,s*1.7,1.35,0,k,true);const r=new THREE.Mesh(new THREE.TorusGeometry(.75,.1,5,14),mat(GO));r.position.set(s*.9,.8,.86);k.add(r);for(let i=0;i<4;i++){const b=box(.07,1.4,.07,GO,s*.9,.8,.86,k);b.rotation.z=i*.785}});for(let i=0;i<11;i++)box(.24,.9+((i*5)%3)*.15,.9,LLF[(i*3)%8],-1.45+i*.29,1.55,-.05,k,i%3===0);deStab(k,[1.7,1,-.5],[3,.5,-.5],.07,0x8a5a30);deStab(k,[1.7,1,.5],[3,.5,.5],.07,0x8a5a30);R.kasten(-7.6,6,3.8,1.9,.75);const m=euR(R,-5.3,7.4,-2.2,8,{});armSchwung(m,'ar',1.3,.25,1.5,0);glLesen(euR(R,-8.8,3.2,.7,13,{s:1}),LLF[4])}
  {const E=[[-4.4,9.2],[4.4,9.2]].map(p=>{llStift(g,p[0],p[1],5.4,.2,p[0]<0?0x2f8fd8:0xf2902a);R.k(p[0],p[1],.4);return p});[[-4.4,9.2,-4.9,3.1],[4.4,9.2,4.9,3.1],[-4.4,9.2,4.4,9.2]].forEach((e,k)=>{let v=null;for(let i=0;i<=8;i++){const u=i/8,x=e[0]+(e[2]-e[0])*u,z=e[1]+(e[3]-e[1])*u,y=5-Math.sin(u*Math.PI)*.7+(k<2?u*.5:0);if(v)deStab(g,v,[x,y,z],.025,0x3a3a44);v=[x,y,z];if(i%8)R.i('sph',x,y-.2,z,.17,.2,.17,LLF[(i+k*2)%8])}})}
  {const m=euLaeufer(R,[[-2,4.2],[2,4.2],[2.4,6.4],[0,7.4],[-2.4,6.4]],1.7,0,heuteO(14,{s:1,ruck:LLF[6]}));const q=R.P(0,3);falter(q[0],q[1],3.4,2.4,1,0xf6d030);falter(q[0]+4,q[1]+3,2.4,2,3,0x7ab0f0)}
  [[-9.6,-4.6],[9.8,-3.8],[-8.2,-7.8],[8,-8]].forEach((p,i)=>{const q=R.P(p[0],p[1]);if(i%2)rosenbusch(q[0],q[1],.9);else busch(q[0],q[1],.9);if(i%2)R.k(p[0],p[1],.8)});deRand(R,40,10.2,11.6)}

/* ---------- Comic-Straße: Häuser mit dicken schwarzen Umrissen, Sprech- und Denkblasen, Bildrahmen als Tore, Zeichnerin, Heldin ---------- */
const GL_S=0x16161c;
/* schwarze Kanten um einen Quader (Mitte unten bei x,y,z) */
function glKanten(par,w,h,d,x,y,z,b){b=b||.16;const q=grp(x,y,z,par);[-1,1].forEach(s=>{[-1,1].forEach(v=>{box(b,h+b,b,GL_S,s*w/2,h/2,v*d/2,q);box(w,b,b,GL_S,0,s>0?h:b/2,v*d/2,q);box(b,b,d,GL_S,s*w/2,v>0?h:b/2,0,q)})});return q}
/* Blase mit Inhalt auf beiden Seiten; tail = Spitze [x,y] oder null; inh(q) zeichnet bei z = 0 nach vorn */
function glBlase(par,key,x,y,z,w,h,rot,tail,inh,farbe,gedacht){const q=grp(x,y,z,par);q.rotation.y=rot||0;const pts=()=>{if(gedacht){return Array.from({length:40},(_,i)=>{const a=i/40*6.2832,k=1+.09*Math.abs(Math.sin(a*4));return[Math.cos(a)*w/2*k,Math.sin(a)*h/2*k]})}
    const P=[],ta=tail?Math.atan2(tail[1]/h,tail[0]/w):9;let drin=false;for(let i=0;i<32;i++){const a=-Math.PI+i/32*6.2832,d=Math.abs(Math.atan2(Math.sin(a-ta),Math.cos(a-ta)));const e=v=>Math.sign(v)*Math.pow(Math.abs(v),.75);if(tail&&d<.2){if(!drin){P.push(tail);drin=true}continue}P.push([e(Math.cos(a))*w/2,e(Math.sin(a))*h/2])}return P};
  glForm(q,'bl'+key+'r',()=>glAussen(pts(),.15),.2,GL_S,0,0,0,1,true);const hf=glForm(q,'bl'+key,pts,.3,farbe||0xffffff,0,0,0,1);if(!farbe)hf.material=GL_WEISS();if(gedacht)[[.42,-.62,.24],[.5,-.78,.17],[.56,-.9,.11]].forEach(p=>{const c=cyl(p[2]+.11,.2,GL_S,w*p[0],h*p[1],0,q);c.rotation.x=Math.PI/2;const e=cyl(p[2],.3,0xffffff,w*p[0],h*p[1],0,q);e.rotation.x=Math.PI/2});
  [0,Math.PI].forEach(a=>{const f=grp(0,0,0,q);f.rotation.y=a;const i=grp(0,0,.17,f);inh(i)});return q}
let GL_WM=null;const GL_WEISS=()=>GL_WM=GL_WM||new THREE.MeshBasicMaterial({color:0xfafafa});
/* gezacktes Knall-Feld */
const glZack=(w,h,n)=>Array.from({length:n*2},(_,i)=>{const a=i/(n*2)*6.2832+.1,k=i%2?.7:1+((i*5)%3)*.09;return[Math.cos(a)*w/2*k,Math.sin(a)*h/2*k]});
/* Comic-Haus (Vorderseite +z): w breit, h hoch, d tief; art 0 Satteldach, 1 Flachdach mit Zinne, 2 Spitzdach, 3 schiefes Dach */
function glHaus(R,x,z,rot,w,h,d,col,dach,art,tuer){const q=grp(x,0,z,R.g);q.rotation.y=rot;box(w,h,d,col,0,h/2,0,q,true);glKanten(q,w,h,d,0,0,0,.18);
  /* Rasterpunkte und Schraffur */
  [1,-1].forEach(v=>{for(let i=0;i<5;i++)for(let j=0;j<4-i%2;j++){const c=cyl(.15-.018*i,.04,dk(col,.78),-w/2+.45+j*.36+(i%2)*.18,h-.45-i*.36,v*(d/2+.02),q);c.rotation.x=Math.PI/2}for(let i=0;i<5;i++){const b=box(.06,.55+i*.1,.04,GL_S,w/2-.3-i*.16,h*.5-.3,v*(d/2+.02),q);b.rotation.z=-.5}});
  [1,-1].forEach(s=>{for(let i=0;i<4;i++){const c=cyl(.14,.04,dk(col,.78),s*(w/2+.02),.6+i*.4,-d/2+.5+(i%2)*.25,q);c.rotation.z=Math.PI/2}});
  const fe=(fx,fy,fz,ry,fw,fh,gl)=>{const f=grp(fx,fy,fz,q);f.rotation.y=ry;box(fw+.32,fh+.32,.1,GL_S,0,0,0,f);box(fw,fh,.16,gl||0x9ae0fa,0,0,0,f);box(.09,fh,.2,GL_S,0,0,0,f);box(fw,.09,.2,GL_S,0,0,0,f);const g1=box(.09,fh*.7,.18,0xffffff,-fw*.22,.02,.01,f);g1.rotation.z=-.5;box(fw+.5,.16,.3,GL_S,0,-fh/2-.22,.06,f)};
  fe(w*.24,h*.36,d/2,0,1.2,1.4);fe(-w*.2,h*.76,d/2,0,1.1,1.1,0xffe96a);fe(w*.24,h*.76,d/2,0,1.1,1.1);fe(0,h*.62,-d/2,Math.PI,1.4,1.5);fe(w/2,h*.6,0,Math.PI/2,1.2,1.3);fe(-w/2,h*.6,0,-Math.PI/2,1.2,1.3);
  box(1.72,2.96,.1,GL_S,-w*.22,1.46,d/2,q);box(1.4,2.75,.16,tuer,-w*.22,1.4,d/2,q);sph(.12,GL_S,-w*.22+.45,1.35,d/2+.12,q);box(2.1,.2,.8,GL_S,-w*.22,.1,d/2+.4,q);box(1.9,.22,.6,0xe8e8ee,-w*.22,.11,d/2+.4,q);
  if(art===0){deDach(q,0,h,0,w,d,2,dach,col);[-1,1].forEach(s=>{const xx=s*(w/2+.32);[-1,1].forEach(v=>deStab(q,[xx,h-.22,v*(d/2+.22)],[xx,h+2.12,0],.11,GL_S));deStab(q,[-w/2-.32,h-.22,s*(d/2+.24)],[w/2+.32,h-.22,s*(d/2+.24)],.1,GL_S)});deStab(q,[-w/2-.32,h+2.14,0],[w/2+.32,h+2.14,0],.12,GL_S);box(.8,1.6,.8,0xe0604a,w*.28,h+1.5,-d*.16,q,true);glKanten(q,.8,1.6,.8,w*.28,h+.7,-d*.16,.12)}
  else if(art===1){box(w+.5,.5,d+.5,dach,0,h+.25,0,q,true);glKanten(q,w+.5,.5,d+.5,0,h,0,.16);for(let i=0;i<4;i++){box(.9,.7,.5,dach,-w/2+.35+i*(w-.7)/3,h+.85,d/2,q,true);glKanten(q,.9,.7,.5,-w/2+.35+i*(w-.7)/3,h+.5,d/2,.12)}}
  else if(art===2){const c=mesh(bwGeo('glpyr',()=>{const e=new THREE.ConeGeometry(.7071,1,4);e.rotateY(Math.PI/4);return e}),dach,0,h+1.5,0,w+.7,3,d+.7,q,true);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>deStab(q,[p[0]*(w+.7)/2,h,p[1]*(d+.7)/2],[0,h+3,0],.1,GL_S));glKanten(q,w+.7,.02,d+.7,0,h,0,.14)}
  else{const r=box(w+.6,.3,d+.9,dach,0,h+.5,0,q,true);r.rotation.x=.16;const k=grp(0,h+.36,0,q);k.rotation.x=.16;glKanten(k,w+.6,.3,d+.9,0,0,0,.16);box(w-.1,.9,d-.1,col,0,h+.02,0,q);cyl(.07,2.2,GL_S,w*.3,h+1.4,-.6,q);[.9,1.5,2.1].forEach((y,i)=>box(1.2-i*.3,.08,.08,GL_S,w*.3,h+y,-.6,q))}
  R.kasten(x,z,w+.2,d+.2,rot);return q}
function ortComicstrasse(){const R=rahmen('Comic-Straße'),g=R.g;
  R.sch(0,0,12.7,0xd8c8a0,.04);R.sch(0,0,11.7,0xffe27a,.1);
  for(let i=0;i<90;i++){const a=i*2.4,q=Math.sqrt(i/90)*11.2,x=Math.cos(a)*q,z=Math.sin(a)*q;if(Math.abs(x)<3.4&&z>-8.4)continue;R.i('cyl',x,.11,z,.34-.018*q,.04,.34-.018*q,0xf2a83a)}
  /* Straße mit schwarzen Rändern und Mittelstreifen */
  box(5.6,.05,17.2,0x8fb4d8,0,.135,.6,g);[-1,1].forEach(s=>{box(.2,.1,17.2,GL_S,s*2.8,.15,.6,g);box(.7,.07,17.2,0xf4f4f8,s*3.24,.14,.6,g);box(.14,.1,17.2,GL_S,s*3.62,.15,.6,g)});box(7.3,.1,.2,GL_S,0,.15,-8,g);for(let i=0;i<6;i++){R.i('box',0,.17,-6.2+i*2.6,.42,.03,1.4,GL_S);R.i('box',0,.19,-6.2+i*2.6,.26,.03,1.24,0xffffff)}
  for(let i=0;i<5;i++){R.i('box',-2+i,.175,3.4,.6,.03,1.6,0xffffff)}
  /* vier Häuser */
  glHaus(R,-7.2,2,Math.PI/2,5,5.2,4.2,0xf2604a,0x3f78d8,0,0xffd83a);glHaus(R,7.2,1.6,-Math.PI/2,5,4.6,4.2,0x52c4ee,0xf28a2a,1,0xe0453a);glHaus(R,-7,-4.4,Math.PI/2,4.6,6.2,4,0xb07af0,0xf7cc2e,3,0x3fae55);glHaus(R,7,-4.6,-Math.PI/2,4.6,5.4,4,0x7ad06a,0xec5aa0,2,0x3f78d8);
  /* Bildrahmen als Tore */
  const rahmenT=(z,w,h,neig,col)=>{const f=grp(0,0,z,g);const k=grp(0,0,0,f);[-1,1].forEach(s=>{const b=grp(s*w/2,h/2,0,k);b.rotation.z=neig;box(.7,h,.5,GL_S,0,0,0,b,true);box(.34,h-.3,.56,0xffffff,0,0,0,b).material=GL_WEISS();R.k(s*w/2+(-neig*-h/2)*0+Math.sin(neig)*h/2,z,.5)});box(w+.7,.7,.5,GL_S,-Math.sin(neig)*h/2,h,0,k,true);box(w+.36,.34,.56,0xffffff,-Math.sin(neig)*h/2,h,0,k).material=GL_WEISS();box(2.6,1.1,.6,GL_S,-w/2+1.2-Math.sin(neig)*h/2,h+.1,0,k,true);box(2.34,.84,.68,col,-w/2+1.2-Math.sin(neig)*h/2,h+.1,0,k);[.22,0,-.22].forEach((y,i)=>box(1.9-i*.4,.09,.72,GL_S,-w/2+1-i*.2+.1-Math.sin(neig)*h/2,h+.1+y,0,k));return k};
  rahmenT(7.4,6.9,6.2,0,0xffe24a);rahmenT(-1.4,6.9,6.2,0,0x9ae6b0);
  /* Knall-Feld und Blasen; jede Blase steht auf einem schwarzen Stab */
  {const q=grp(9.2,4.3,6.2,g);glForm(q,'zackr',()=>glAussen(glZack(4.2,2.9,11),.17),.4,GL_S,0,0,0,1,true);glForm(q,'zack',()=>glZack(4.2,2.9,11),.5,0xffd21a,0,0,0,1);glForm(q,'zacki',()=>glZack(3.1,2,11),.56,0xf2482a,0,0,0,1);[0,Math.PI].forEach(a=>{const f=grp(0,0,0,q);f.rotation.y=a;const w=grp(0,-.4,.3,f);w.rotation.z=.1;llWort(w,'ZACK!',0,0,0,.86,.1,0xffffff,0,.1).children.forEach(m=>{m.material=GL_WEISS()})});bewegt(q,t=>{const k=1+Math.max(0,Math.sin(t*2.6))*.12;q.scale.set(k,k,1);q.rotation.z=Math.sin(t*2.6)*.05});cyl(.1,3.6,GL_S,9.2,1.8,6.1,g);R.k(9.2,6.1,.35)}
  const stab=(x,y,z)=>{cyl(.07,y,GL_S,x,y/2,z,g);R.k(x,z,.3)};
  glBlase(g,'a',-6,5.5,7.3,4.2,1.9,.25,[1,-1.7],q=>llWort(q,'HALLO!',0,-.42,0,.86,.06,GL_S,0,.095));stab(-6.4,4.8,7.1);
  {const m=euR(R,-4.5,7.9,.3,4,{s:1});armSchwung(m,'ar',2.6,.4,4,0)}
  const hf=(y,p,fn)=>{const b=fn();bewegt(b,t=>{b.position.y=y+Math.sin(t*1.5+p)*.14});return b};
  glBlase(g,'b',6.3,9.6,-4.8,2.6,2.4,-.5,[-1.5,-2.1],q=>llZeichen(q,'?',0,-.75,0,1.5,.08,0x3f78d8,0,.12));cyl(.07,1.4,GL_S,6.7,8.2,-4.9,g);
  glBlase(g,'c',-6.4,9.5,-4.4,2.4,2.4,.5,[1.4,-2.1],q=>llZeichen(q,'!',0,-.75,0,1.5,.08,0xe0302a,0,.15));cyl(.07,2.6,GL_S,-6.6,7.8,-4.5,g);
  glBlase(g,'d',8,7.5,4.2,2.9,2.1,-.35,null,q=>glForm(q,'herz',GL_HERZ,.08,0xe8304a,0,.05,0,.72),null,true);cyl(.07,2.2,GL_S,8.4,5.6,4,g);
  /* Katze denkt an ihr Herz, sitzt auf dem Dach vorn */
  {const k=katzeM(g,0xf28a2a);k.position.set(8.2,5.1,2.6);k.rotation.y=-1.9;k.scale.setScalar(1.5);leben(k)}
  /* Comic-Auto wackelt und hupt */
  {const a=grp(-8.2,0,-9.2+16.2,g);a.position.set(-8.4,0,5.9);a.rotation.y=-.5;const k=grp(0,0,0,a);box(3.6,.95,1.9,0xe8304a,0,.95,0,k,true);glKanten(k,3.6,.95,1.9,0,.48,0,.12);box(1.9,.9,1.6,0xe8304a,-.2,1.85,0,k,true);glKanten(k,1.9,.9,1.6,-.2,1.4,0,.12);[-1,1].forEach(s=>{box(.75,.62,.1,0x9ae0fa,-.64,1.86,s*.8,k);box(.75,.62,.1,0x9ae0fa,.26,1.86,s*.8,k);sph(.22,0xfff4a0,1.82,1.05,s*.6,k,.5,1,1)});box(.1,.62,1.3,0x9ae0fa,.76,1.86,0,k);box(.16,.2,1.9,GL_S,1.86,.62,0,k);[-1.15,1.15].forEach(x=>[-1,1].forEach(s=>{const r=cyl(.5,.3,GL_S,x,.5,s*.95,a,true);r.rotation.x=Math.PI/2;const n=cyl(.24,.34,0xffffff,x,.5,s*.95,a);n.rotation.x=Math.PI/2}));bewegt(k,t=>{k.position.y=Math.abs(Math.sin(t*7))*.07;k.rotation.z=Math.sin(t*7)*.02});R.kasten(-8.4,5.9,3.8,2.2,-.5)}
  /* hinten: große Comic-Seite mit vier Bildern */
  {const w=grp(0,0,-10.6,g);box(10.4,6.8,.3,0xffffff,0,3.9,0,w,true).material=GL_WEISS();glKanten(w,10.4,6.8,.3,0,.5,0,.2);[-1,1].forEach(s=>{[-1,1].forEach(v=>deStab(w,[s*4.4,4.4,v*.1],[s*4.4,0,v*1.1],.13,GL_S))});
   [0,Math.PI].forEach(a=>{const f=grp(0,0,0,w);f.rotation.y=a;const B=(x,y,bw,bh,col)=>{const p=grp(x,y,.16,f);box(bw+.26,bh+.26,.04,GL_S,0,0,0,p);box(bw,bh,.06,col,0,0,.01,p);return p};
    {const p=B(-2.6,5.5,4.6,2.8,0x7ac8f4);glForm(p,'cberg',[[-2.3,-1.4],[-2.3,-.3],[-1.2,.5],[-.2,-.4],[1,.2],[2.3,-.7],[2.3,-1.4]],.05,0x5ab85a,0,0,.05,1);sph(.45,0xffd83a,1.5,.7,.03,p,1,1,.1);for(let i=0;i<8;i++)box(.07,.3,.03,0xffd83a,1.5+Math.cos(i*.785)*.68,.7+Math.sin(i*.785)*.68,.04,p).rotation.z=i*.785+1.57;glForm(p,'wolke',GL_WOLKE,.06,0xffffff,-1.2,.85,.05,.36)}
    {const p=B(2.6,5.5,4.6,2.8,0xffd21a);glForm(p,'zackc',()=>glZack(3.9,2.5,12),.05,0xf2602a,0,0,.05,1);glForm(p,'stern',GL_STERN,.08,0xffffff,0,0,.08,.95);glForm(p,'sternr',GL_STERN,.1,0x7a3ad0,0,0,.09,.62)}
    {const p=B(-2.6,2.2,4.6,2.9,0xf6a8cc);/* Gesicht der Heldin */sph(1,0xc08a62,0,-.25,.03,p,1,1.05,.08);glForm(p,'haar',()=>glGlatt([[-1.1,-.6],[-1.2,.5],[-.6,1.2],[.5,1.22],[1.2,.6],[1.1,-.6],[.85,.2],[.2,.5],[-.6,.35]],.4),.06,0x2a1d14,0,-.2,.1,1);[-.36,.36].forEach(x=>{sph(.2,0xffffff,x,-.2,.12,p,1,1.2,.2);sph(.1,GL_S,x+.04,-.2,.16,p,1,1.2,.2)});anStrich(grp(0,0,.16,p),[[-.35,-.68],[0,-.84],[.35,-.68]],.09,0xa82a3a)}
    {const p=B(2.6,2.2,4.6,2.9,0x3a3a8a);for(let i=0;i<7;i++)glForm(p,'stern',GL_STERN,.05,0xfff0a0,-2+i*.66,.7+Math.sin(i*2.4)*.5,.05,.14);[-1.5,-.5,.6,1.6].forEach((x,i)=>{const h=1+((i*5)%3)*.4;box(.86,h,.05,GL_S,x,-1.45+h/2,.05,p);[-.2,.2].forEach(u=>box(.18,.24,.05,0xffe24a,x+u,-1.45+h*.65,.08,p))})}});R.kasten(0,-10.6,10.6,1.6,0)}
  /* Zeichnerin am schrägen Pult, Riesenstift, Tusche, Blätter */
  {const p=grp(.2,0,-6.6,g);p.rotation.y=.25;[-1.3,1.3].forEach(x=>{box(.18,1.5,.18,GL_S,x,.75,.5,p,true);box(.18,2.1,.18,GL_S,x,1.05,-.5,p,true);box(.2,.16,1.9,GL_S,x,.1,0,p)});const t=grp(0,1.8,0,p);t.rotation.x=.5;box(3.3,.14,2,0xd89a5a,0,0,0,t,true);glKanten(t,3.3,.14,2,0,-.07,0,.09);box(2.4,.04,1.6,0xffffff,0,.11,0,t);[[-.6,-.38],[.6,-.38],[-.6,.4],[.6,.4]].forEach((q,i)=>{box(1.06,.04,.68,GL_S,q[0],.13,q[1],t);box(.94,.05,.56,[0xffe24a,0x9ae0fa,0xf6a8cc,0xffffff][i],q[0],.14,q[1],t)});
   R.kasten(.2,-6.6,3.5,1.9,.25);const m=euR(R,-.15,-8.1,.25,6,{s:1.3,j:0xf2902a,schuerze:1,lang:true});const st=grp(0,-.8,.12,m.ar);const s=llStift(st,0,0,1.3,.08,0xe0453a);s.rotation.x=2.6;armSchwung(m,'ar',1.25,.16,4,0);m.al.rotation.x=-.9;
   const f=grp(2.9,0,-7.4,g);cyl(.6,.9,GL_S,0,.45,0,f,true);cyl(.42,.3,0x3a3a44,0,1.02,0,f);[0xe0453a,0x2f8fd8,0x3fae55].forEach((c,i)=>{const b=llStift(f,-.2+i*.2,0,2,.1,c,{y:.6});b.rotation.z=(1-i)*.2});R.k(2.9,-7.4,.8);for(let i=0;i<5;i++)R.i('box',-2.2-(i%3)*.5,.12+i*.025,-7.6+i*.3,.9,.02,.7,i%2?0xffffff:0xfff0c0,i)}
  /* Comic-Heldin mit Umhang fliegt über die Straße */
  {const w=grp(0,8.4,0,g),n=grp(0,0,0,w),m=mfig(0,-1.6,0,{s:1.35,j:0x7a3ad0,h:0x20a8a0,hr:0x2a1d14,st:'pferd',haut:SZ_HAUT[2]},n);n.rotation.x=1.15;m.ar.rotation.x=-3;m.al.rotation.x=-.2;m.kopf.rotation.x=-.8;glForm(m.g,'stern',GL_STERN,.06,0xffd83a,0,1.4,.16,.26);box(.82,.14,.62,0xffd83a,0,.92,0,m.g);[m.bl,m.br].forEach(b=>cyl(.17,.4,0xffd83a,0,-.68,0,b));
   const c=grp(0,1.75,-.2,m.g);llPapier(c,'glumhang',[[[-.45,0,0],[.45,0,0],[.95,-1.9,-.5]],[[-.45,0,0],[.95,-1.9,-.5],[-.95,-1.9,-.5]],[[-.95,-1.9,-.5],[.95,-1.9,-.5],[0,-2.2,-.8]]],0xe8304a);bewegt(c,t=>{c.rotation.x=.25+Math.sin(t*6)*.16});
   const l=grp(0,0,0,w);[[-.9,.3,1.8],[0,.9,2.4],[.9,.2,1.6],[.4,-.5,1.3]].forEach(p=>box(.09,.09,p[2],GL_S,p[0],p[1],-3.4-p[2]/2,l));
   bewegt(w,t=>{const a=t*.55,x=Math.cos(a)*3.6,z=-1+Math.sin(a)*7;w.position.set(x,9.4+Math.sin(t*1.1)*.4,z);w.rotation.y=Math.atan2(-Math.sin(a)*3.6,Math.cos(a)*7);w.rotation.z=.12})}
  /* Leute auf der Straße, Hund, Tonne mit Überraschung */
  {const o=euR(R,4.3,4.9,-1.7,9,{s:1});o.ar.rotation.x=-2.4;o.al.rotation.x=-2.4;o.kopf.rotation.x=-.3;glBlase(g,'e',5.1,4.8,6,2.3,1.6,-.3,[-1.2,-1.5],q=>llWort(q,'OH!',0,-.4,0,.8,.06,GL_S,0,.1));stab(5.5,4.2,5.9);
   euLaeufer(R,[[-1.9,5.6],[1.9,5.4],[1.9,.6],[1.8,-3.6],[-1.8,-3.8],[-1.9,.6]],1.9,0,heuteO(2,{ruck:LLF[0]}));euLaeufer(R,[[-1.9,5.6],[1.9,5.4],[1.9,.6],[1.8,-3.6],[-1.8,-3.8],[-1.9,.6]],1.9,9,heuteO(5,{s:1}));
   const t=grp(-3.6,0,-8.4,g);cyl(.75,1.7,0x9ab4c8,0,.85,0,t,true);[.1,.85,1.65].forEach(y=>cyl(.8,.1,GL_S,0,y,0,t));const d=grp(0,1.72,0,t);const kf=sph(.4,0x3fae55,0,.1,0,d);[-1,1].forEach(s=>{sph(.16,0xffffff,s*.18,.32,.3,d);sph(.08,GL_S,s*.18,.32,.43,d)});const de=grp(0,.5,0,d);cyl(.8,.14,0xb8d0e0,0,0,0,de);cyl(.2,.2,GL_S,0,.14,0,de);bewegt(d,t=>{d.position.y=1.3+Math.max(0,Math.sin(t*1.1))*.6});R.k(-3.6,-8.4,.9)}
  {const h=hundM(g);h.position.set(3.4,0,-9);h.rotation.y=-.6;h.scale.setScalar(1.3);leben(h);R.k(3.4,-9,.8)}
  [[-9.8,-8],[9.6,-8.2],[10.8,5.2]].forEach((p,i)=>{const q=grp(p[0],0,p[1],g);q.rotation.y=-p[0]*.06;box(.5,1.8,.2,0x9a6a3a,0,.9,0,q,true);glSchnitt(q,'laub',GL_LAUB,[0x52c45a,0x7ad06a,0x52c45a][i],0,-.2,0,4.4,.035,GL_S);for(let k=0;k<5;k++)[-1,1].forEach(s=>{const c=cyl(.16,.05,0x2f8a3a,-.9+k*.45,2.6+(k%2)*.6,s*.13,q);c.rotation.x=Math.PI/2});R.k(p[0],p[1],.6)});
  deRand(R,38,11.9,12.6)}

/* ---------- Zeitungsredaktion: offene Halle mit Schreibtischen, Druckmaschine mit laufender Papierbahn, Kiosk, Reporterin ---------- */
/* Zeitungsseite (liegt in der xz-Ebene); k wechselt das Bild */
function glZeitung(par,x,y,z,s,rot,k){const q=grp(x,y,z,par);q.rotation.y=rot||0;box(1*s,.05*s,1.3*s,0xf4f1e6,0,0,0,q);box(.84*s,.02*s,.14*s,0x2a2a30,0,.03*s,-.5*s,q);box(.4*s,.02*s,.36*s,[0x6ab0e0,0xe8a04a,0x7ac06a][(k||0)%3],-.22*s,.03*s,-.16*s,q);[0,1,2].forEach(i=>box(.36*s,.02*s,.05*s,0x8a8a92,.23*s,.03*s,(-.3+i*.13)*s,q));[0,1,2].forEach(i=>box(.82*s,.02*s,.05*s,0x8a8a92,0,.03*s,(.18+i*.13)*s,q));return q}
/* Stapel Zeitungen mit Band */
function glZStapel(par,x,y,z,n,rot){const q=grp(x,y,z,par);q.rotation.y=rot||0;for(let i=0;i<n;i++)box(1.15,.13,1.45,i%2?0xf4f1e6:0xdcd8ca,(i*7%3-1)*.03,.07+i*.14,0,q,i===0);glZeitung(q,0,n*.14+.02,0,1.1,0,n);box(.1,n*.14+.12,1.5,0x3a78c8,.35,(n*.14+.08)/2,0,q);return q}
function ortZeitung(){const R=rahmen('Zeitungsredaktion'),g=R.g,W=0xf0e6d2,RT=0xb8483a,ST=0x4a5a6a;
  R.sch(0,0,12.7,0xd8c8a0,.04);R.sch(0,4,8.2,0xb8bcc4,.08);for(let i=0;i<40;i++){const a=i*2.4,q=Math.sqrt(i/40)*7.6;if(4+Math.sin(a)*q<.4)continue;R.i('box',Math.cos(a)*q,.09,4+Math.sin(a)*q,1.1,.03,.7,i%2?0xa8acb6:0xc8ccd4,(i%3)*1.57)}
  box(17.4,.12,9,0xc89a68,0,.1,-4.2,g);for(let i=0;i<13;i++)R.i('box',0,.17,-8.4+i*.68,17.2,.02,.05,0xa87a4c);
  /* Halle: Backsteinwand hinten, Fenster an den Seiten, schräges Dach auf Stahlstützen */
  box(17,5.4,.4,RT,0,2.8,-8.5,g,true);for(let j=0;j<8;j++)for(let i=0;i<9;i++){if((i*3+j*5)%4===0)continue;const x=-7.6+i*1.85+(j%2)*.7;[-8.72,-8.28].forEach(z=>R.i('box',x,.6+j*.64,z,.9,.3,.06,(i+j)%2?0xa03a2e:0xcc6050))}
  [-5.6,0,5.6].forEach(x=>{[-8.74,-8.26].forEach(z=>{box(2.6,1.7,.1,0x3a4450,x,4,z,g);box(2.3,1.4,.16,0xa8d8ee,x,4,z,g);box(.08,1.4,.2,0x3a4450,x,4,z,g);box(2.3,.08,.2,0x3a4450,x,4,z,g)})});
  [-1,1].forEach(s=>{box(.35,5.2,3.4,RT,s*8.4,2.7,-6.8,g,true);box(.36,1.1,4.6,RT,s*8.4,.65,-2.9,g,true);glas(.1,3.9,4.4,s*8.4,3.1,-2.9,g);[-.7,-2.9,-5.1].forEach(z=>box(.2,4.6,.2,ST,s*8.4,3.2,z,g));box(.2,.2,4.6,ST,s*8.4,3.3,-2.9,g);R.kasten(s*8.4,-4.4,.5,8.2,0)});R.kasten(0,-8.5,17,.6,0);
  [-8.3,0,8.3].forEach(x=>{cyl(.16,6.2,ST,x,3.1,-.5,g,true);if(!x)R.k(x,-.5,.3);else R.k(x,-.5,.35)});box(17.2,.4,.3,ST,0,6.1,-.5,g,true);
  {const d=grp(0,5.9,-4.4,g);d.rotation.x=-.085;box(18,.3,9.2,0x5a7088,0,.2,0,d,true);for(let i=0;i<11;i++)box(.12,.12,9.2,0x44586c,-8.5+i*1.7,.4,0,d);box(18.1,.5,.2,0xf7cc2e,0,.15,4.62,d);[-4.6,3.4].forEach(x=>{box(3,.24,3,0x3a4450,x,.42,-.4,d);box(2.7,.28,2.7,0xb8e4f6,x,.44,-.4,d);box(.1,.32,2.7,0x3a4450,x,.45,-.4,d)});
   /* Riesen-Zeitungsrolle mit Gummiband auf dem Dach */
   const r=grp(0,1.45,1.9,d);r.rotation.y=.12;const c=cyl(1.1,8.2,0xf4f1e6,0,0,0,r,true);c.rotation.z=Math.PI/2;[-4.13,4.13].forEach(x=>{[.85,.55,.25].forEach((q,i)=>{const e=cyl(q,.04+i*.02,i%2?0xf4f1e6:0xb8b4a6,x,0,0,r);e.rotation.z=Math.PI/2})});[-.9,.9].forEach(x=>{const b=cyl(1.14,.2,0xe0453a,x,0,0,r);b.rotation.z=Math.PI/2});[-3,-2.2,2.2,3].forEach((x,k)=>{for(let j=0;j<5;j++){const a=-.5+j*.42;const l=box(k%2?1:.6,.09,.03,0x3a3a44,x,Math.sin(a)*1.1,Math.cos(a)*1.1,r);l.rotation.x=-a}})}
  [-8,-4.65,-1.2].forEach(x=>{cyl(.03,1,0x3a3a44,x,5.4,-4.6,g);cone(.55,.5,0xf7cc2e,x,4.8,-4.6,g);const l=new THREE.Mesh(gSph,new THREE.MeshBasicMaterial({color:0xfff4c8}));l.position.set(x,4.58,-4.6);l.scale.setScalar(.22);g.add(l)});
  /* Druckmaschine: Papierrolle, vier Farbwerke, laufende Bahn, fertige Zeitungen fallen auf das Band */
  {const P=grp(4.5,.16,-4.6,g),D=2.2,Z=(r,x,y,col,l)=>{const c=cyl(r,l||D,col,x,y,0,P,true);c.rotation.x=Math.PI/2;return c};box(7.6,.5,3,ST,.3,.25,0,P,true);
   const dreh=(x,y,r,col,v,l)=>{const k=grp(x,y,0,P);const c=cyl(r,l||D,col,0,0,0,k,true);c.rotation.x=Math.PI/2;[0,2.1,4.2].forEach(a=>box(.12,.12,(l||D)+.03,dk(col,.7),Math.cos(a)*r*.96,Math.sin(a)*r*.96,0,k));bewegt(k,t=>{k.rotation.z=t*v});return k};
   dreh(3.3,1.75,1.15,0xf2eede,.9,2);[-1,1].forEach(s=>box(.5,2.4,.2,0x3a6a9a,3.3,1.2,s*1.3,P,true));
   const WEG=[[3.3,2.94],[2.5,3.5],[-1.9,3.5],[-2.9,2.4],[-3.1,1.6]];for(let i=0;i<4;i++){const a=WEG[i],b=WEG[i+1],l=Math.hypot(b[0]-a[0],b[1]-a[1]);box(l+.04,.04,1.9,0xfaf7ec,(a[0]+b[0])/2,(a[1]+b[1])/2,0,P).rotation.z=Math.atan2(b[1]-a[1],b[0]-a[0])}
   [0x20a8d8,0xe84a9a,0xf7cc2e,0x2a2a30].forEach((c,i)=>{const x=1.75-i*1.02;box(.84,3.9,.16,[0x3a6a9a,0x44749f][i%2],x,2.3,-1.28,P,true);box(.84,2,.16,[0x3a6a9a,0x44749f][i%2],x,1.4,1.28,P,true);box(.16,2.1,.16,0x2f567e,x+.3,3.3,1.28,P,true);box(.5,.7,.06,c,x,1.5,1.37,P);cyl(.16,.06,0xc4ccd4,x,2.1,1.39,P).rotation.x=Math.PI/2;dreh(x,3.06,.4,0xc4ccd4,-2.2);dreh(x,4.02,.34,c,2.6)});
   const S=[0,1,2,3,4,5].map(i=>glZeitung(P,0,0,0,1.15,Math.PI/2,i));const L=[];let ges=0;for(let i=0;i<4;i++){const l=Math.hypot(WEG[i+1][0]-WEG[i][0],WEG[i+1][1]-WEG[i][1]);L.push([ges,l]);ges+=l}S.forEach(q=>{q.userData.frei=1});
   bewegt(S[0],t=>{S.forEach((q,n)=>{const u=((t*.9+n*ges/6)%ges+ges)%ges;let i=0;while(i<3&&u>L[i][0]+L[i][1])i++;const a=WEG[i],b=WEG[i+1],f=(u-L[i][0])/L[i][1];q.position.set(a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f+.05,0);q.rotation.set(0,Math.PI/2,0);q.rotation.order='ZYX';q.rotation.z=Math.atan2(b[1]-a[1],b[0]-a[0])+Math.PI})});
   box(1.1,1.1,2.4,0x3a6a9a,-3.1,1.1,0,P,true);box(.9,.1,2,0x2a2a30,-3.1,1.66,0,P);/* Förderband nach vorn */box(1.4,.2,3.4,0x2a2a30,-3.1,.8,2.4,P,true);[1,3.8].forEach(z=>[-.6,.6].forEach(x=>box(.12,.8,.12,ST,-3.1+x,.4,z,P)));const F=[0,1,2].map(i=>glZeitung(P,-3.1,.95,0,1,0,i));F.forEach(q=>{q.userData.frei=1});bewegt(F[0],t=>{F.forEach((q,i)=>{const f=(t*.3+i/3)%1;q.position.set(-3.1,.95,1.2+f*2.7)})});
   R.kasten(4.8,-4.6,7.8,3.2,0);R.kasten(1.4,-2,1.6,3.6,0);box(1.1,.9,.5,0x9aa4ae,2.6,.95,1.75,P,true);[0xe0453a,0x3fae55,0xf7cc2e].forEach((c,i)=>sph(.1,c,2.3+i*.3,1.2,2.02,P));
   const m=euR(R,7.1,-2.1,Math.PI,8,{s:1.3,j:0x3a6a9a,schuerze:1});armSchwung(m,'ar',1.5,.25,2,0);const n=euR(R,2.8,-1.2,-1.9,3,{s:1.3,schuerze:1});armSchwung(n,'ar',1.2,.35,1.8,0);armSchwung(n,'al',1.2,.35,1.8,0)}
  glZStapel(g,3.6,.16,-.2,6,.2);R.k(3.6,-.2,.9);glZStapel(g,5.4,.16,-.6,8,-.1);R.k(5.4,-.6,.9);glZStapel(g,6.8,.16,-.4,4,.4);R.k(6.8,-.4,.9);
  /* Schreibtische mit Bildschirm, Leute tippen */
  [[-6.9,-6.7,2],[-3.5,-6.7,7],[-6.9,-2.6,4],[-3.5,-2.6,11]].forEach((p,i)=>{const t=grp(p[0],.16,p[1],g);tischL(t,0,0,2.5,1.2,0xd8b078);box(.9,.06,.5,0x3a3a44,0,1.04,-.15,t);const s=box(1,.7,.06,0x3a3a44,0,1.42,.2,t,true);s.rotation.x=-.2;const b=box(.9,.58,.04,0xbfe4f6,0,1.42,.16,t);b.rotation.x=-.2;box(1,.7,.02,0x8a96a4,0,1.42,.245,t).rotation.x=-.2;glZeitung(t,-.85,1.04,.1,.5,.3,i);cyl(.12,.26,LLF[i*2],.9,1.14,.3,t);box(.36,.2,.5,0xfdfaf0,.95,1.1,-.25,t);deStuhl(t,0,-1.05,0,[0x2a8a8a,0xe0604a,0x7a55c8,0x3fae55][i]);const m=euFig(0,-1,0,heuteO(p[2],{sitzt:1,y:.68,s:1.3}),t);armSchwung(m,'ar',1.15,.12,9,i);armSchwung(m,'al',1.15,.12,8,i+1);R.kasten(p[0],p[1]-.3,2.6,2,0)});
  /* Pinnwand mit Fotos und Fäden, Wanduhr */
  {const w=grp(-3.9,2.1,-8.2,g);box(4.6,2,.1,0xb8824a,0,0,0,w);box(4.3,1.7,.14,0xd8b488,0,0,0,w);[[-1.6,.3],[-.5,.4],[.7,.25],[1.6,.4],[-1.1,-.45],[.2,-.4],[1.3,-.45]].forEach((p,i)=>{box(.7,.6,.05,0xfdfdfa,p[0],p[1],.1,w);box(.58,.36,.06,LLF[(i*3)%8],p[0],p[1]+.06,.1,w);sph(.05,0xe0302a,p[0],p[1]+.28,.14,w)});deStab(w,[-1.6,.58,.15],[-.5,.68,.15],.015,0xe0302a);deStab(w,[-.5,.68,.15],[.2,-.12,.15],.015,0xe0302a);deStab(w,[.2,-.12,.15],[1.6,.68,.15],.015,0xe0302a)}
  /* Riesen-Titelseite auf der Staffelei: Sonne! */
  {const q=grp(-9.4,0,2.4,g);q.rotation.y=.75;box(3.5,4.6,.14,0xf7f4ea,0,3,0,q,true);[0,Math.PI].forEach(a=>{const f=grp(0,3,.08,q);f.position.z=a?-.08:.08;f.rotation.y=a;llWort(f,'Sonne!',0,1.28,0,.86,.05,0x2a2a30,0,.1);box(3.1,.05,.03,0x2a2a30,0,1.16,0,f);box(1.7,1.7,.03,0x8ad0f4,-.7,.12,0,f);const s=grp(-.7,.12,.03,f);s.scale.set(.62,.62,1);AN_BILD.sonne(s,.14);for(let i=0;i<6;i++)box(1.15,.08,.03,0x8a8a92,.95,.86-i*.28,0,f);for(let i=0;i<4;i++)[-.8,.8].forEach(x=>box(1.35,.08,.03,0x8a8a92,x,-1-i*.28,0,f))});[-1.86,1.86].forEach(x=>{deStab(q,[x,5.5,0],[x*1.06,0,.6],.09,0x9a6a3a);deStab(q,[x,5.5,0],[x*1.06,0,-.8],.09,0x9a6a3a)});box(3.7,.16,.5,0x9a6a3a,0,.62,0,q,true);R.kasten(-9.4,2.4,3.6,1.6,.75)}
  /* Reporterin mit Mikrofon, Fotograf mit Blitz */
  {const a=euR(R,-4.9,3.3,1.4,1,{s:1.3,j:0xe0453a});const mi=grp(0,-.85,.1,a.ar);cyl(.06,.5,0x2a2a30,0,0,0,mi);sph(.14,0x5a5a66,0,-.3,0,mi);box(.22,.14,.22,0x2f8fd8,0,-.1,0,mi);armSchwung(a,'ar',1.55,.06,2,0);a.al.rotation.x=-.7;box(.5,.06,.4,0xfdfaf0,0,-.8,.2,a.al);
   const b=euR(R,-2.9,3.5,-1.6,12,{s:1.3});armSchwung(b,'al',1.1,.3,2.4,0);
   const c=euR(R,-4.2,6.5,Math.PI,3,{s:1.3,st:'cap'});c.ar.rotation.x=-1.75;c.al.rotation.x=-1.75;const k=grp(0,1.75,.95,c.g);box(.7,.45,.35,0x2a2a30,0,0,0,k,true);cyl(.17,.3,0x4a4a54,0,0,.28,k).rotation.x=Math.PI/2;box(.22,.14,.16,0xc4ccd4,0,.3,0,k);const bl=new THREE.Mesh(gSph,new THREE.MeshBasicMaterial({color:0xffffff}));bl.position.set(0,.32,.2);k.add(bl);bewegt(bl,t=>{const u=(t*.5)%1;bl.scale.setScalar(u<.07?.5:.07)})}
  /* Kiosk mit Zeitungen und Verkäufer */
  {const k=grp(7.6,0,5.4,g);k.rotation.y=-.75;box(3.6,1.2,2.4,0x2a8a6a,0,.6,0,k,true);box(3.9,.16,2.8,0xf2dcae,0,1.25,0,k,true);[-1,1].forEach(s=>[-1,1].forEach(v=>box(.2,3.8,.2,0x1f6a50,s*1.75,1.95,v*1.1,k,true)));box(3.6,2.7,.12,0x2a8a6a,0,2.5,-1.14,k,true);const d=grp(0,3.9,0,k);const c=mesh(bwGeo('glpyr',()=>{const e=new THREE.ConeGeometry(.7071,1,4);e.rotateY(Math.PI/4);return e}),0x1f6a50,0,.6,0,4.4,1.3,3.2,d,true);sph(.2,0xf2c230,0,1.35,0,d);const a=grp(0,3.6,1.2,k);a.rotation.x=.5;for(let i=0;i<8;i++)box(.5,.08,1.5,i%2?0xfdfaf0:0xe0453a,-1.75+i*.5,0,.6,a,true);
   [-1.2,-.1,1].forEach((x,i)=>{[0,1,2].forEach(n=>glZeitung(k,x,1.36+n*.06,.8,.72,0,i+n))});for(let i=0;i<4;i++){box(.7,.95,.05,0xf4f1e6,-1.28+i*.85,.62,1.24,k);box(.6,.36,.06,LLF[(i*3+1)%8],-1.28+i*.85,.82,1.24,k);box(.58,.06,.06,0x6a6a72,-1.28+i*.85,.5,1.24,k);box(.58,.06,.06,0x6a6a72,-1.28+i*.85,.34,1.24,k);box(.6,.8,.05,LLF[(i*2+2)%8],-1.28+i*.85,2.9,-1.04,k)}const m=euFig(0,-.35,0,heuteO(10,{s:1.3,schuerze:1,bart:1,hr:0xd8d4cc}),k);armSchwung(m,'ar',1.3,.3,1.6,0);box(2.8,.3,1,0x7a5a3a,0,.02,-.35,k);
   R.kasten(7.6,5.4,3.9,2.9,-.75);const n=euR(R,5.2,7.3,glZu(5.2,7.3,7.6,5.4),6,{s:1.3});n.ar.rotation.x=-1.2;n.al.rotation.x=-1.2;const zt=grp(0,1.15,.85,n.g);zt.rotation.x=1.1;glZeitung(zt,0,0,0,.8,Math.PI,1);euR(R,4.2,8.6,2.6,13,{s:1})}
  /* Zeitungsfahrrad, Zeitungsbotin auf Runde */
  {euFahrrad(-7.4,7.4,.5,0xe0453a,g).scale.setScalar(1.75);const q=grp(-7.4,0,7.4,g);q.rotation.y=.5;box(.7,.7,.9,0x9a6a3a,1.25,1.6,0,q,true);[0,1,2,3].forEach(i=>{const r=cyl(.12,.8,i%2?0xf4f1e6:0xdcd8ca,1.1+(i%2)*.28,2.1,-.28+i*.18,q);r.rotation.z=.12*(i-1.5)});box(.5,.5,.24,0x3a78c8,-.95,1,.36,q);R.kasten(-7.4,7.4,2.6,1,.5);const m=euLaeufer(R,[[-1.6,1.4],[2.6,1.4],[2.9,4.2],[1.9,5.4],[-1.4,5.4]],2.1,0,heuteO(9,{s:1,ruck:0x3a78c8}));const r=grp(0,-.85,.1,m.al);const c=cyl(.14,.8,0xf4f1e6,0,0,0,r);c.rotation.x=Math.PI/2;m.ar.rotation.x=-2.6;const z=grp(0,-.8,0,m.ar);z.rotation.x=1.2;glZeitung(z,0,0,0,.7,0,2)}
  glZStapel(g,-9.6,0,6.2,5,.6);R.k(-9.6,6.2,.9);{const q=R.P(-4.4,9.6),w=R.P(4.6,10.6);llLaterne(q[0],q[1],LLF[4]);llLaterne(w[0],w[1],LLF[0]);const t=R.P(10.4,1.4);busch(t[0],t[1],.9);const v=R.P(9.2,9);kuebel(v[0],v[1]);const u=R.P(-8.6,-10);busch(u[0],u[1],1);const x=R.P(8.8,-9.8);rosenbusch(x[0],x[1],1);const y=R.P(0,4);llFliegt(y[0],y[1],9,8.6,0,.45,1.1,0xf4f1e6)}
  for(let i=0;i<9;i++){const x=-6.4+i*1.6;R.i('sph',x,.5,-9.8,.8,.55,.6,i%2?0x3f8a3a:0x56a04a);R.i('blm',x+.3,.95,-9.5,.18,.15,.18,LLF[(i*3)%8])}
  deRand(R,38,11.4,12.6,(x,z)=>z<0&&Math.abs(x)<9&&z>-9)}

/* ---------- Schattentheater: Bühnenhaus mit leuchtender Leinwand, Scherenschnitte bewegen sich, Spielende dahinter, Zuschauerreihen ---------- */
function glSchatten(par,key,pts,x,y,s,z){return glForm(par,'s'+key,pts,.05,0x2a2036,x,y,z==null?.09:z,s)}
const GL_BOOT=[[-1.5,.75],[-1.05,0],[1.05,0],[1.5,.75],[.12,.75],[.12,1],[1.1,1.05],[.12,2.7],[0,2.7],[0,.75]],
 GL_KIND=[[-.16,0],[-.12,.7],[-.32,.75],[-.2,1.35],[-.1,1.5],[-.16,1.62],[-.3,1.6],[-.28,1.98],[-.05,2.16],[.22,2.08],[.32,1.84],[.26,1.62],[.1,1.5],[.2,1.35],[.72,1.5],[.74,1.38],[.28,1.1],[.3,.75],[.14,.7],[.18,0],[.04,0],[0,.6],[-.04,0]],
 GL_AST=[[-.4,0],[-.28,1.2],[-.3,2.4],[-.9,3],[-.8,3.1],[-.24,2.75],[-.1,3.4],[.02,3.4],[.02,2.6],[.8,3.2],[.9,3.1],[.2,2.2],[.3,1.2],[.5,0]];
function ortSchattentheater(){const R=rahmen('Schattentheater'),g=R.g,V=0x4a2a7a,GO=0xf2c230,RO=0xb02a3a,ZL=-5;
  R.sch(0,0,12.7,0xd8c8a0,.04);R.sch(0,.4,11.4,0x34406e,.1);
  for(let i=0;i<26;i++){const a=i*2.4,q=Math.sqrt((i+.5)/26)*10.6,x=Math.cos(a)*q,z=.4+Math.sin(a)*q;const f=glForm(g,'stern',GL_STERN,.03,i%3?0xf2d878:0xfdf6dc,x,.115,z,.3+(i%3)*.12);f.rotation.x=-Math.PI/2}
  box(3,.05,7.2,RO,0,.135,2.2,g);[-1.42,1.42].forEach(x=>box(.12,.06,7.2,GO,x,.14,2.2,g));
  /* Bühnenhaus */
  box(14,1.4,1.6,dk(V,.8),0,.7,ZL,g,true);box(14.3,.2,1.9,GO,0,1.45,ZL,g,true);for(let i=0;i<9;i++)glForm(g,'stern',GL_STERN,.06,GO,-5.6+i*1.4,.72,ZL+.83,.34);
  [-1,1].forEach(s=>{box(1.9,6.2,1,V,s*6,4.6,ZL,g,true);box(.3,6.2,1.2,GO,s*5.1,4.6,ZL,g,true);[2.6,4.2,5.8].forEach((y,i)=>[1,-1].forEach(v=>glForm(g,['stern','mond','herz'][i],[GL_STERN,GL_MOND,GL_HERZ][i],.08,i===2?0xec6aa8:GO,s*6,y,ZL+v*.54,.45)));
    cyl(.45,.5,GO,s*6,7.95,ZL,g,true);sph(.5,0xfff0b8,s*6,8.5,ZL,g).material=GL_LICHT()});
  box(10.2,1.5,1,V,0,7,ZL,g,true);glForm(g,'giebelb',()=>glGlatt([[-6.9,0],[-6.6,.6],[-4.6,.7],[-3.4,1.5],[-1.8,1.7],[0,3],[1.8,1.7],[3.4,1.5],[4.6,.7],[6.6,.6],[6.9,0]],1),.8,dk(V,1.15),0,7.7,ZL,1,true);glForm(g,'giebelr',()=>glAussen(glGlatt([[-6.9,0],[-6.6,.6],[-4.6,.7],[-3.4,1.5],[-1.8,1.7],[0,3],[1.8,1.7],[3.4,1.5],[4.6,.7],[6.6,.6],[6.9,0]],1),.16),.6,GO,0,7.7,ZL,1);
  [1,-1].forEach(v=>{glForm(g,'mond',GL_MOND,.1,0xfdf0b8,-.5,9.1,ZL+v*.42,.72).rotation.z=.3;[[1,9,.36],[-2.3,8.5,.28],[2.5,8.5,.28],[-4.2,8,.2],[4.2,8,.2]].forEach(p=>glForm(g,'stern',GL_STERN,.1,GO,p[0],p[1],ZL+v*.42,p[2]))});
  /* Leinwand leuchtet, davor roter Vorhang und Schabracke */
  const lw=box(10,4.8,.08,0xffe6a0,0,3.9,ZL,g);lw.material=GL_LICHT();{const c=mesh(gDisc,0xfff6d4,.9,4.7,ZL+.05,1.35,.02,1.35,g);c.rotation.x=Math.PI/2;c.material=GL_HELL2()}
  [-1,1].forEach(s=>{for(let i=0;i<4;i++){const c=cone(.42,5,i%2?RO:dk(RO,.82),s*(4.85-i*.42),4,ZL+.62+(i%2)*.1,g,true);c.scale.x=.4-.04*i}box(1.7,.2,.34,GO,s*4.3,3,ZL+.75,g)});for(let i=0;i<9;i++){const c=sph(.66,i%2?RO:dk(RO,.85),-4.6+i*1.15,6.25,ZL+.6,g,1,.75,.3);c.castShadow=true;sph(.11,GO,-4.02+i*1.15,5.9,ZL+.72,g)}
  /* Schattenbild: Hügel, Baum, Mond; Boot, Kind mit Laterne, Fuchs, Hirsch und Vogel bewegen sich */
  {const B=grp(0,1.52,ZL,g);glSchatten(B,'boden',()=>[[-5,0],[-5,.9],[-3.6,1.05],[-2,.6],[-.6,.42],[2,.42],[3.4,.7],[5,1.1],[5,0]],0,0,1,.06);glSchatten(B,'ast',GL_AST,-3.3,.8,.95,.07);[[-4.1,3.6,.75],[-3.2,4.1,.85],[-2.4,3.6,.7]].forEach(p=>glSchatten(B,'laub',GL_LAUB,p[0],p[1]-.9,p[2]*1.9,.075));glSchatten(B,'tanne',GL_TANNE,3.9,.8,2.6,.07);
   const boot=grp(.8,.36,0,B);glSchatten(boot,'boot',GL_BOOT,0,0,.68,.1);const ki=glSchatten(boot,'kind',GL_KIND,-.4,.42,.48,.12);bewegt(boot,t=>{boot.position.x=1+Math.sin(t*.45)*.7;boot.rotation.z=Math.sin(t*1.7)*.07});
   const fu=grp(0,0,.13,B);glSchatten(fu,'fuchs',GL_FUCHS,0,0,.5,0);bewegt(fu,t=>{const a=t*.5,d=Math.cos(a)>0;fu.position.x=-1.9+Math.sin(a)*.7;fu.position.y=.5+Math.abs(Math.sin(t*5))*.06;fu.rotation.y=d?0:Math.PI});
   const hi=grp(3.25,.6,.11,B);glSchatten(hi,'hirsch',GL_HIRSCH,0,0,.52,0);hi.rotation.y=Math.PI;bewegt(hi,t=>{hi.rotation.z=Math.sin(t*.9)*.05});
   [0,2.4].forEach((ph,i)=>{const v=grp(0,0,.1,B);glSchatten(v,'vogel',GL_VOGEL,0,0,.5,0);const f=grp(-.05,.06,.03,v);glForm(f,'sfl',[[-.3,0],[.3,0],[-.1,.85]],.04,0x2a2036,0,0,0,.8);bewegt(v,t=>{const a=t*.4+ph,d=Math.cos(a)>0;v.position.x=.4+Math.sin(a)*2.6;v.position.y=3.5+i*.5+Math.sin(t*1.3+ph)*.22;v.rotation.y=d?0:Math.PI;f.scale.y=Math.sin(t*7+ph)*.9})})}
  R.kasten(0,ZL,14,1.8,0);
  /* hinter der Bühne: Podest, Spielende mit Stabfiguren, Scheinwerfer, Figurenkiste */
  {box(9.6,.9,2.2,0x9a6a3a,0,.45,-7.1,g,true);for(let i=0;i<9;i++)box(.06,.92,2.22,0x7a4a2a,-4.4+i*1.1,.46,-7.1,g);R.kasten(0,-7.1,9.8,2.3,0);
   const F=[['boot',GL_BOOT,.62],['fuchs',GL_FUCHS,.5],['hirsch',GL_HIRSCH,.5]];[[-2.8,2],[.2,7],[3,11]].forEach((p,i)=>{const m=euFig(p[0],-7,0,heuteO(p[1],{s:1.2,y:.9,j:0x2a2a34}),g);m.kopf.rotation.x=-.35;const st=grp(0,-.8,.1,m.ar);cyl(.04,1,0xe8c48e,0,-.35,0,st);const q=grp(0,-.8,.05,st);q.rotation.x=Math.PI;glForm(q,'s'+F[i][0],F[i][1],.05,0x2a2036,0,0,0,F[i][2]);armSchwung(m,'ar',2.75,.14,1.6+i*.3,i);armSchwung(m,'al',2.4,.2,1.4,i*2)});
   const s=grp(5.8,0,-8,g);[0,2.1,4.2].forEach(a=>deStab(s,[0,1.6,0],[Math.cos(a)*.8,0,Math.sin(a)*.8],.06,0x3a3a44));const k=grp(0,1.9,0,s);k.rotation.y=-.95;cyl(.5,1,0x3a3a44,0,0,0,k,true).rotation.x=Math.PI/2;cyl(.6,.2,GO,0,0,.5,k).rotation.x=Math.PI/2;const li=cyl(.5,.06,0xfff6d4,0,0,.62,k);li.rotation.x=Math.PI/2;li.material=GL_HELL2();R.k(5.8,-8,.9);
   const t=grp(-5.9,0,-8,g);t.rotation.y=.6;box(2,.9,1.2,0x7a3a8a,0,.45,0,t,true);box(2.1,.12,1.3,GO,0,.92,0,t);[['hirsch',GL_HIRSCH,.42,-.4],['kind',GL_KIND,.6,.5]].forEach((q,i)=>glForm(t,'s'+q[0],q[1],.05,0x2a2036,q[3],.95,(i-.5)*.4,q[2]));R.kasten(-5.9,-8,2.2,1.4,.6);const m=euR(R,-3.6,-10,1.2,4,{s:1});armSchwung(m,'ar',1.5,.3,1.8,0)}
  /* Scheinwerfer auf Masten vorn */
  [-1,1].forEach(s=>{const x=s*8.4,z=2.6;cyl(.13,5.6,0x3a3a44,x,2.8,z,g,true);cyl(.5,.2,0x3a3a44,x,.1,z,g);const k=grp(x,5.6,z,g);k.rotation.y=s>0?-2.3:2.3;const n=grp(0,0,0,k);n.rotation.x=.3;cyl(.42,.9,0x4a4a56,0,0,0,n,true).rotation.x=Math.PI/2;const l=cyl(.38,.06,0xfff6d4,0,0,.48,n);l.rotation.x=Math.PI/2;l.material=GL_HELL2();[-1,1].forEach(v=>box(.06,.5,.5,0x2a2a30,v*.46,0,.5,n));R.k(x,z,.5);bewegt(k,t=>{k.rotation.y=(s>0?-2.3:2.3)+Math.sin(t*.6)*.25})});
  /* Zuschauerreihen mit Mittelgang */
  {let n=0;[[-1.2,0],[1.3,1],[3.8,2]].forEach(r=>[-1,1].forEach(s=>{const c=s*4.1,q=grp(c,0,r[0],g);box(4.2,.16,.9,[0xc83a4a,0xe0a02a,0x2a8a8a][r[1]],0,.62,0,q,true);box(4.2,.7,.12,[0xc83a4a,0xe0a02a,0x2a8a8a][r[1]],0,1.05,.46,q,true);[-1.7,0,1.7].forEach(x=>box(.16,.6,.8,0x3a2a5a,x,.3,0,q));R.kasten(c,r[0],4.3,1.1,0);
    [-1.35,-.1,1.2].forEach((x,i)=>{n++;if(n%4===2||(r[1]===2&&i===1))return;const kind=n%3!==0,m=euFig(c+x,r[0],Math.PI,heuteO(n*3+1,{sitzt:1,y:.7,s:kind?1:1.3}),g);if(n%5===0)armSchwung(m,'ar',2.2,.4,5,n);if(n%6===1){armSchwung(m,'ar',1.5,.25,7,0);armSchwung(m,'al',1.5,.25,7,0)}})}))}
  /* Werktisch der Figurenbauerin rechts */
  {const t=grp(9.6,0,-1.6,g);t.rotation.y=-Math.PI/2;tischL(t,0,0,3,1.3,0xd8a868);box(1.1,.03,.8,0x3a3048,-.7,1.03,0,t);const f=glForm(t,'sfuchs',GL_FUCHS,.03,0x2a2036,.6,1.05,.2,.32);f.rotation.x=-Math.PI/2;[0xe0453a,0x2f8fd8,0xf7cc2e].forEach((c,i)=>cyl(.04,.6,c,1.2,1.05,-.3+i*.2,t).rotation.x=Math.PI/2);[-.07,.07].forEach(x=>{const s=box(.05,.02,.5,0xc4ccd4,.1+x*.5,1.04,-.3,t);s.rotation.y=x*4});R.kasten(9.6,-1.6,1.5,3.1,0);const m=euR(R,10.9,-1.6,-Math.PI/2,15,{s:1.3,schuerze:1,hr:0x9a948a});armSchwung(m,'ar',1.15,.15,3,0);armSchwung(m,'al',1.05,.1,2,1);
   /* Leine mit fertigen Figuren */const w=[[8.6,-4.4],[11.2,1]];}
  {const a=[-10.6,-3],b=[-8.6,-.2];[[-10.9,-3.4],[-8.9,2]].forEach(p=>{cyl(.1,3.4,0x9a6a3a,p[0],1.7,p[1],g,true);R.k(p[0],p[1],.3)});deStab(g,[-10.9,3.3,-3.4],[-8.9,3.3,2],.025,0xf0e8d0);const L=grp(-9.9,3.3,-.7,g);L.rotation.y=Math.atan2(2,5.4)+Math.PI/2;[[-1.9,'hirsch',GL_HIRSCH,.42],[-.6,'vogel',GL_VOGEL,.5],[.7,'kind',GL_KIND,.55],[1.8,'fuchs',GL_FUCHS,.4]].forEach((q,i)=>{const h=grp(q[0],0,0,L);cyl(.015,.4,0xf0e8d0,0,-.2,0,h);glForm(h,'s'+q[1],q[2],.05,0x2a2036,0,q[1]==='vogel'?-.65:-.4-q[3]*(q[1]==='hirsch'?3.2:q[1]==='kind'?2.16:1.55),0,q[3]);bewegt(h,t=>{h.rotation.x=Math.sin(t*1.6+i)*.12})})}
  /* Laternenkarussell: leuchtende Trommel mit Scherenschnitten dreht sich */
  {const k=grp(-8.8,0,5.8,g);cyl(1,.5,V,0,.25,0,k,true);cyl(.12,1,GO,0,.9,0,k);const d=grp(0,1.3,0,k);const c=cyl(1,1.8,0xffe6a0,0,1,0,d);c.material=GL_LICHT();[.06,1.94].forEach(y=>cyl(1.1,.14,V,0,y,0,d,true));cone(1.2,.9,V,0,2.45,0,d,true);sph(.14,GO,0,2.95,0,d);[['hirsch',GL_HIRSCH,.3],['tanne',GL_TANNE,1.1],['fuchs',GL_FUCHS,.34],['laub',GL_LAUB,1.1]].forEach((q,i)=>{const f=grp(0,.3,0,d);f.rotation.y=i*1.571;glForm(f,'s'+q[0],q[1],.05,0x2a2036,0,0,1.02,q[2])});bewegt(d,t=>{d.rotation.y=t*.5});R.k(-8.8,5.8,1.2);const m=euR(R,-6.4,7.4,glZu(-6.4,7.4,-8.8,5.8),8,{s:1.3});armSchwung(m,'ar',1.7,.15,1.5,0);euR(R,-7.6,8.3,glZu(-7.6,8.3,-8.8,5.8),5,{s:1})}
  /* Kasse gibt es nicht: ein Kind verteilt Programmhefte */
  {const m=euR(R,4.4,8.2,-1.2,6,{s:1});m.ar.rotation.x=-1.3;const h=grp(0,-.85,.1,m.ar);box(.4,.05,.5,0xf2c230,0,0,0,h);const b=grp(6.4,0,7.6,g);b.rotation.y=-.6;box(1.6,1,.9,V,0,.5,0,b,true);box(1.7,.1,1,GO,0,1.02,0,b);for(let i=0;i<6;i++)box(.42,.05,.56,i%2?0xfdf6dc:0xf2c230,-.5+(i%3)*.5,1.1+Math.floor(i/3)*.05,0,b);R.kasten(6.4,7.6,1.8,1.1,-.6);euLaeufer(R,[[0,10.6],[0,6.2],[1,5.6],[1.1,10.4]],1.6,0,heuteO(12,{}))}
  [[-5,10,1],[5.4,10.2,5]].forEach(p=>{const q=R.P(p[0],p[1]);llLaterne(q[0],q[1],LLF[p[2]])});[[-8.2,-9],[9.2,-7.2],[10,4.6],[-11,3.4]].forEach((p,i)=>{const q=R.P(p[0],p[1]);if(i%2){rosenbusch(q[0],q[1],.95);R.k(p[0],p[1],.8)}else busch(q[0],q[1],1)});deRand(R,38,11.9,12.6)}
let GL_LM=null,GL_LM2=null;function GL_LICHT(){return GL_LM=GL_LM||new THREE.MeshBasicMaterial({color:0xffe08a})}function GL_HELL2(){return GL_LM2=GL_LM2||new THREE.MeshBasicMaterial({color:0xfff6cc})}

/* ---------- Gedichte-Garten: Rosenbögen, Schreibpavillon, Beete wie Strophen mit Reimfarben, Versrad, Federn, Schriftrollen, Teich ---------- */
/* Rosenbogen quer über dem Weg */
function glRosenbogen(R,z,w,f){const g=R.g,h=3.3;[-.45,.45].forEach(d=>{[-1,1].forEach(s=>cyl(.08,h,0xfaf8f2,s*w/2,h/2,z+d,g,true));const t=new THREE.Mesh(bwGeo('glbogen',()=>new THREE.TorusGeometry(1,.028,5,16,Math.PI)),mat(0xfaf8f2));t.position.set(0,h,z+d);t.scale.set(w/2,1.5,2.4);g.add(t)});for(let i=0;i<=10;i++){const a=i/10*Math.PI;box(.07,.07,.95,0xfaf8f2,Math.cos(a)*w/2,h+Math.sin(a)*1.5,z,g)}
  [-1,1].forEach(s=>{for(let i=0;i<5;i++){box(.07,.07,.95,0xfaf8f2,s*w/2,.5+i*.62,z,g);R.i('sph',s*w/2,.35+i*.68,z+(i%2-.5)*.5,.34,.4,.5,i%2?0x3f8a3a:0x4f9a48);R.i('blm',s*(w/2+.1),.5+i*.66,z+(i%2?.5:-.42),.2,.2,.2,f);R.i('blm',s*(w/2-.22),.3+i*.66,z+(i%2?-.3:.4),.16,.16,.16,f)}R.k(s*w/2,z,.6)});
  for(let i=0;i<13;i++){const a=(i+.5)/13*Math.PI,x=Math.cos(a)*w/2,y=h+Math.sin(a)*1.5;R.i('sph',x,y+.05,z+(i%3-1)*.3,.44,.3,.5,i%2?0x3f8a3a:0x4f9a48);R.i('blm',x,y+.3,z+(i%2?.36:-.36),.22,.18,.22,f);R.i('blm',x*.97,y-.14,z+(i%2?-.42:.42),.18,.18,.18,i%3?f:0xfdfaf0)}}
function ortGedichtegarten(){const R=rahmen('Gedichte-Garten'),g=R.g,HO=0x9a6a3a,W=0xfaf8f2;
  R.sch(0,0,14.6,0x8ec460,.04);R.sch(0,-.6,4.6,0xeadcb8,.14);R.sch(0,-8.2,5.2,0xeadcb8,.12);box(3.6,.06,14,0xeadcb8,0,.1,6,g);for(let i=0;i<34;i++){const z=12.6-i*.6,x=((i*7)%5-2)*.6;R.i('cyl',x,.14+(i%2)*.012,z>3?z:z-.6,.42,.05,.34,i%2?0xd8c496:0xf4ead0,i)}
  [[10.8,0xf27aa0],[7.5,0xfdfaf0],[4.2,0xe0405a]].forEach(p=>glRosenbogen(R,p[0],5.9,p[1]));
  /* zwei Strophen: je vier Verse als Blumenreihen; am Ende jeder Reihe eine Kugel in der Reimfarbe (links a b a b, rechts a a b b) */
  [[-1,[0xe0453a,0x2f8fd8,0xe0453a,0x2f8fd8],[6.4,5.6,6.2,5.2]],[1,[0xf7cc2e,0xf7cc2e,0x7a55c8,0x7a55c8],[5.8,6.4,5.4,6]]].forEach((S,n)=>{const s=S[0];box(7.4,.1,7.6,0x7ab852,s*7.6,.09,4.9,g);S[1].forEach((c,i)=>{const z=2.2+i*1.8,L=S[2][i],x0=s<0?-11.2:4.2;box(L,.26,.85,0x7a5232,x0+L/2,.17,z,g);box(L+.1,.2,.1,0xd8c0a0,x0+L/2,.18,z+.45,g);box(L+.1,.2,.1,0xd8c0a0,x0+L/2,.18,z-.45,g);
     const N=Math.round(L/.42);for(let k=0;k<N-1;k++){const x=x0+.3+k*.42;if(k%5===3){R.i('sph',x,.42,z,.18,.2,.24,0x4f9a48);continue}const h=.5+((k*3+i)%3)*.12;R.i('cyl',x,.3+h/2,z,.035,h,.035,0x3f9a46);R.i('blm',x,.36+h,z,.2,.18,.2,[0xfdfaf0,0xf2a0c0,0xc8a8f0,0xf2b04a][(i+n*2)%4]);R.i('blm',x+.16,.3,z+.22,.12,.1,.12,0x56a04a)}
     cyl(.07,.9,HO,x0+L-.2,.6,z,g);sph(.44,c,x0+L-.2,1.25,z,g).castShadow=true});R.kasten(s*7.6,3.2,7,3.6,0);R.kasten(s*7.6,6.8,7,3.2,0)});
  /* Schreibpavillon mit Dichterin */
  {const P=grp(0,0,-8.6,g);mesh(bwGeo('gl8',()=>new THREE.CylinderGeometry(1,1,1,8)),0xd8b484,0,.2,0,3.9,.3,3.9,P,true);const a0=.3927;for(let i=0;i<8;i++){const a=a0+i*.7854,x=Math.cos(a)*3.5,z=Math.sin(a)*3.5;cyl(.15,4,W,x,2.2,z,P,true);sph(.2,0xe8b830,x,4.3,z,P);R.k(x,z-8.6,.3);const b=a0+(i+1)*.7854,X=Math.cos(b)*3.5,Z=Math.sin(b)*3.5;deStab(P,[x,4.05,z],[X,4.05,Z],.1,W);if(i===1)continue;deStab(P,[x,1.35,z],[X,1.35,Z],.07,W);for(let k=1;k<5;k++){const u=k/5;deStab(P,[x+(X-x)*u,.35,z+(Z-z)*u],[x+(X-x)*u,1.35,z+(Z-z)*u],.04,W)}R.linie(x,z-8.6,X,Z-8.6,.2);R.i('sph',x*1.12,.5,z*1.12-8.6,.6,.6,.6,0x4f9a48);R.i('blm',x*1.2,.95,z*1.2-8.6,.24,.2,.24,[0xf27aa0,0xe0405a,0xfdfaf0][i%3])}
   const d=mesh(bwGeo('gl8k',()=>new THREE.ConeGeometry(1,1,8)),0xc86a8a,0,5.25,0,4.3,2.1,4.3,P,true);cyl(.5,.7,W,0,6.4,0,P);mesh(bwGeo('gl8k',null),0xc86a8a,0,7.05,0,.8,.8,.8,P);const f=glFeder(grp(0,7.3,0,P),2.2,0xfdfaf0,0xe8b830);f.rotation.z=-.4;
   /* Tisch, Dichterin schreibt */const t=grp(0,.35,.3,P);tischL(t,0,0,2.8,1.3,HO);box(.9,.03,1,0xfdf6e0,-.1,1.03,.1,t);for(let i=0;i<4;i++)box(.6-(i%2)*.14,.02,.05,0x4a4a6a,-.1,1.05,-.2+i*.2,t);cyl(.15,.24,0x2a4a9a,.9,1.12,.2,t);const k=cyl(.12,.9,0xf6e8c4,-.95,1.1,0,t);k.rotation.x=Math.PI/2;deStuhl(t,0,-1.1,0,0xc86a8a);const m=euFig(0,-1.05,0,heuteO(8,{sitzt:1,y:.68,s:1.3,j:0x3a7a8a,hr:0xb5651d,lang:true,st:'kurz'}),t);const h=grp(0,-.82,.1,m.ar);const q=glFeder(h,1.1,0xfdfaf0);q.rotation.x=2.2;armSchwung(m,'ar',1.15,.1,3,0);m.al.rotation.x=-.95;m.kopf.rotation.x=.15;R.kasten(0,-8.75,2.7,2,0)}
  /* Vortrag: Kind liest vor, Publikum auf der Bank, Vogel lauscht */
  {const z=-3.2,x=-6.4;cyl(1.4,.5,0xd8b484,x,.35,z,g,true);cyl(1.2,.08,0xc86a8a,x,.63,z,g);R.k(x,z,1.5);const m=euFig(x,z,.9,heuteO(5,{s:1,y:.66}),g);const ro=grp(0,1.2,.75,m.g);box(.6,.9,.04,0xf6e8c4,0,0,0,ro);[-.46,.46].forEach(y=>{cyl(.07,.7,0xe8d29c,0,y,0,ro).rotation.z=Math.PI/2});m.ar.rotation.x=-1.2;armSchwung(m,'al',2,.4,1.4,0);
   const b=grp(-3.6,0,-.6,g);b.rotation.y=glZu(-3.6,-.6,x,z);box(2.8,.14,.9,W,0,.6,0,b,true);box(2.8,.6,.12,W,0,1.05,-.42,b,true);[-1.1,1.1].forEach(u=>box(.14,.6,.8,W,u,.3,0,b));[[-.8,3],[.7,12]].forEach((p,i)=>{const n=euFig(p[0],0,0,heuteO(p[1],{sitzt:1,y:.67,s:i?1.3:1.3,hr:i?0xe8e4dc:undefined||0x2a1d14}),b);if(i){armSchwung(n,'ar',1.5,.22,6,0);armSchwung(n,'al',1.5,.22,6,0)}});R.kasten(-3.6,-.6,3,1.1,glZu(-3.6,-.6,x,z));
   cyl(.07,2.6,HO,-8.4,1.3,-1.6,g);box(.9,.08,.1,HO,-8.4,2.6,-1.6,g);R.k(-8.4,-1.6,.3);const v=vogelM(g,0x2a9ad8,0xe07a30,2.2);v.position.set(-8.4,2.62,-1.6);v.rotation.y=.7;bewegt(v,t=>{v.rotation.z=Math.max(0,Math.sin(t*2.2))*.22;v.position.y=2.62+Math.abs(Math.sin(t*2.2))*.06})}
  /* Versrad: sechs Karten, gegenüber liegende gehören zusammen (gleiche Farbe): Baum Traum, Wind Kind, Haus Maus */
  {const w=grp(-10.2,0,-6.8,g);w.rotation.y=.75;[-1,1].forEach(s=>{deStab(w,[0,3.9,s*.5],[-1.6,0,s*.9],.14,HO);deStab(w,[0,3.9,s*.5],[1.6,0,s*.9],.14,HO)});const ac=cyl(.2,1.5,0x5a3a22,0,3.9,0,w,true);ac.rotation.x=Math.PI/2;const r=grp(0,3.9,0,w);const T=new THREE.Mesh(new THREE.TorusGeometry(2.3,.12,5,24),mat(0xe8b830));r.add(T);for(let i=0;i<3;i++)box(4.6,.14,.14,0xd89a3a,0,0,0,r).rotation.z=i*1.0472;const K=[['Baum',3],['Wind',4],['Haus',0],['Traum',3],['Kind',4],['Maus',0]].map((q,i)=>{const a=i*1.0472+.5,k=grp(Math.cos(a)*2.3,Math.sin(a)*2.3,0,r);box(1.75,.9,.16,LLF[q[1]],0,0,0,k,true);box(1.6,.75,.2,0xfdf8e8,0,0,0,k);[0,Math.PI].forEach(b=>{const f=grp(0,0,0,k);f.rotation.y=b;llWort(f,q[0],0,-.24,.11,.56,.04,LLF[q[1]],0,.08)});return k});
   K.forEach(k=>{k.userData.frei=1});bewegt(r,t=>{const a=t*.25;r.rotation.z=a;K.forEach(k=>{k.rotation.z=-a})});R.kasten(-10.2,-6.8,3.8,2,.75);const m=euR(R,-7.4,-6.7,glZu(-7.4,-6.7,-10.2,-6.8),9,{s:1});armSchwung(m,'ar',2.2,.4,1.6,0)}
  /* Teich mit Seerosen, Enten und Papierschiff */
  {const c=[8.4,-5],p=R.P(c[0],c[1]);teichBau(p[0],p[1],3.2,WASSER);[[1.9,.8,1.1,1],[-1.6,1.6,.9,0],[-2,-1.2,1,1],[.6,-2.2,.9,0]].forEach(q=>{const u=R.P(c[0]+q[0],c[1]+q[1]);seerose(u[0],u[1],q[2],q[3])});for(let i=0;i<11;i++){const a=3.6+i*.14;R.i('con',c[0]+Math.cos(a)*3.3,.9,c[1]+Math.sin(a)*3.3,.07,1.8+(i%3)*.4,.07,0x4a9a48);if(i%2)R.i('cyl',c[0]+Math.cos(a)*3.5,1.5,c[1]+Math.sin(a)*3.5,.1,.5,.1,0x7a4a2a)}
   [0,.7].forEach((ph,i)=>{const e=quakM(g);e.scale.setScalar(1.15-i*.25);bewegt(e,t=>{const a=t*.4-ph;e.position.set(c[0]+Math.cos(a)*1.7,.02+Math.sin(t*2)*.02,c[1]+Math.sin(a)*1.7);e.rotation.y=-a-Math.PI/2})});const s=llPapierschiff(g,.4,0xfdfaf0);bewegt(s,t=>{s.position.set(c[0]+Math.sin(t*.3)*.5,.22,c[1]+Math.cos(t*.23)*.4);s.rotation.y=t*.2;s.rotation.z=Math.sin(t*1.4)*.06});
   const m=euR(R,4.6,-2.4,glZu(4.6,-2.4,8.4,-5),10,{s:1});m.ar.rotation.x=-1.3;euR(R,3.9,-5,glZu(3.9,-5,8.4,-5),2,{s:1.3}).al.rotation.x=-.8}
  /* große Federn in Tintenfässern, Schriftrollen */
  [[-4.2,12,0x2f6fd0,0x9ad0f4,5,-.25],[4.4,12,0xb83a6a,0xf8b8d0,5,.25],[12.6,-1,0x2f8a5a,0xb8e8b0,5.6,.2],[-12.6,-.8,0x7a3ab0,0xd8b8f4,5.6,-.2]].forEach((p,i)=>{glTinte(g,p[0],p[1],.95,p[2]);const f=grp(p[0],1.1,p[1],g);glFeder(f,p[4],p[3]);f.rotation.z=-p[5];R.k(p[0],p[1],1);if(i<2)bewegt(f,t=>{f.rotation.z=-p[5]+Math.sin(t*1.3+i)*.04})});
  glRolle(g,12.8,3.4,2,2.8,-1.1);R.k(12.8,3.4,1.1);glRolle(g,-12.8,3.6,2,2.8,1.1);R.k(-12.8,3.6,1.1);glRolle(g,5.2,-10.2,2.1,3,-.5);R.k(5.2,-10.2,1.1);
  euLaeufer(R,[[-1.2,3],[1.2,3],[1.5,-.6],[1.2,-3.6],[-1.2,-3.6],[-1.5,-.6]],1.5,0,heuteO(6,{}));{const m=euR(R,-2.2,9.2,2.6,7,{s:1.3,korb:1});m.al.rotation.x=-.9;const b=euR(R,9.9,9.4,-2.9,13,{schuerze:1,s:1.3});armSchwung(b,'ar',1,.2,1.8,0);const k=grp(0,-.85,.2,b.ar);cyl(.22,.4,0x3fae55,0,0,.1,k);deStab(k,[0,0,.25],[0,.2,.75],.05,0x3fae55)}
  {const q=R.P(6,4),w=R.P(-6,5),u=R.P(0,8);falter(q[0],q[1],3,1.9,0,0xf2902a);falter(w[0],w[1],3,1.8,2,0x6ab0f4);falter(u[0],u[1],2,2.6,4,0xec6aa8);biene(q[0]-1,q[1]+2,2,1.3,0);biene(w[0]+1,w[1]+1,2,1.4,2)}
  [[-5.4,-11.4,1],[8.6,-10.4,0],[-13,-3.8,3],[12.4,-8,1]].forEach((p,i)=>{const q=R.P(p[0],p[1]);if(i===1)apfelbaum(q[0],q[1],.95);else busch(q[0],q[1],1.1)});[[-8,-11.6],[2.9,-13],[-2.6,-13],[13.6,1],[-9.8,10],[7.2,11.2]].forEach((p,i)=>{const q=R.P(p[0],p[1]);rosenbusch(q[0],q[1],1,[0xe0405a,0xf27aa0,0xfdfaf0][i%3]);R.k(p[0],p[1],.85)});deRand(R,44,13.2,14.5)}

/* ---------- Schreibwerkstatt: Riesenfeder schreibt auf eine Riesenseite, Tintenfässer, Schreibstube, Papierschöpferei ---------- */
/* Schreibspur: Band in der xy-Ebene entlang von Zügen; Zeichen aus LL_Z; gibt Mesh, Bahn der Federspitze und Dreieckzahl je Schritt */
function glSpur(par,wort,x,y,h,b,col){let u=x;const P=[],N=[],W=[];wort.split('').forEach(c=>{if(c===' '){u+=.4*h;return}LL_Z[c].slice(1).forEach(L=>{const q=L.length>2?spl(L,.16):spl(L,.16);for(let i=0;i<q.length-1;i++){const a=[u+q[i][0]*h,y+q[i][1]*h],e=[u+q[i+1][0]*h,y+q[i+1][1]*h],l=Math.hypot(e[0]-a[0],e[1]-a[1])||1,dx=(e[0]-a[0])/l,dy=(e[1]-a[1])/l,nx=-dy*b,ny=dx*b,v=b*.5;const A=[a[0]-dx*v+nx,a[1]-dy*v+ny],B=[a[0]-dx*v-nx,a[1]-dy*v-ny],C=[e[0]+dx*v-nx,e[1]+dy*v-ny],D=[e[0]+dx*v+nx,e[1]+dy*v+ny];[A,B,C,A,C,D].forEach(p=>{P.push(p[0],p[1],0);N.push(0,0,1)});W.push({p:e,ab:i===0,a})}});u+=(LL_Z[c][0]+.05)*h});
  const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(new Float32Array(P),3));G.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(N),3));G.computeBoundingSphere();const m=new THREE.Mesh(G,mat(col));par.add(m);return{m,W,ende:u}}
const glSpurBreite=(wort,h)=>wort.split('').reduce((s,c)=>s+(c===' '?.4:LL_Z[c][0]+.05)*h,0);
function ortSchreibwerkstatt(){const R=rahmen('Schreibwerkstatt mit Riesenfeder'),g=R.g,HO=0x9a6a3a,HD=0x6a4424,T=0x2a4ab0;
  R.sch(0,0,12.7,0xd8c8a0,.04);R.sch(0,0,11.4,0xe8d6b0,.1);for(let i=0;i<46;i++){const a=i*2.4,q=Math.sqrt(i/46)*10.8;R.i('box',Math.cos(a)*q,.11,Math.sin(a)*q,1.2,.03,.8,i%2?0xd6be90:0xf2e4c4,(i%4)*.78)}
  [[-2.6,3.4,.8],[3.2,2.4,.6],[2.4,8.6,.5],[-5.8,6.8,.7],[5.6,-8.6,.8]].forEach((p,i)=>{const c=[T,0xb83a6a,0x2f8a5a][i%3];R.i('cyl',p[0],.14,p[1],p[2],.03,p[2]*.8,c);R.i('cyl',p[0]+p[2],.14,p[1]+.5,p[2]*.3,.03,p[2]*.3,c);R.i('cyl',p[0]-p[2]*.9,.14,p[1]-.6,p[2]*.2,.03,p[2]*.2,c)});
  /* Riesenseite auf schrägem Zeichenpult */
  const N=.62,S=grp(0,.55,-1.2,g);S.rotation.x=N;/* Ebene: x rechts, z negativ = nach oben auf dem Blatt */
  const E=grp(0,0,0,S);E.rotation.x=-Math.PI/2;const BW=11,BH=7.4;box(BW+.8,BH+.6,.3,HO,0,BH/2,-.2,E,true);box(BW,BH,.1,0xfffcf0,0,BH/2,.02,E,true).material=GL_HELL2X();
  /* Schreiblinien: je Zeile vier Linien (Grundschul-Lineatur), Rand, Lochung */
  const ZH=1.9;[4.75,1.65].forEach(y0=>{[[-.4,0x9ac0e8],[0,0xe0605a],[.5,0xe0605a],[1,0x9ac0e8]].forEach(q=>box(BW-.5,.035,.02,q[1],0,y0+q[0]*ZH*.62,.08,E))});box(.05,BH-.2,.02,0xf2a0a0,-BW/2+.75,BH/2,.085,E);[1.2,3.7,6.2].forEach(y=>{const c=cyl(.16,.03,0xb8a888,-BW/2+.36,y,.08,E);c.rotation.x=Math.PI/2});
  /* obere Zeile steht schon da, die untere schreibt die Feder: Liebe Oma, danke! */
  const h=ZH*.62;glSpur(E,'Liebe Oma,',-glSpurBreite('Liebe Oma,',h*1.18)/2+.3,4.75-h*.07,h*1.18,.075,T).m.position.z=.1;
  {const b=glSpurBreite('danke!',h*1.18),s=glSpur(E,'danke!',-b/2+.3,1.65-h*.07,h*1.18,.075,T);s.m.position.z=.1;s.m.userData.frei=1;s.m.userData.keep=1;const F=grp(0,0,.12,E),k=grp(0,0,0,F);const f=glFeder(k,7.6,0xf7f2ff,0xf2e4c0);k.rotation.set(.75,0,-.5);for(let i=0;i<5;i++){const q=box(.5,.05,.14,[0xe0453a,0xf2902a,0xf7cc2e,0x3fae55,0x2f8fd8][i],0,7.6*(.5+i*.08),0,f);q.rotation.z=.2}cyl(.14,1.4,0xe8b830,0,1.2,0,f);
   const n=s.W.length,Z=[];let l=0;s.W.forEach((w,i)=>{if(w.ab)l+=.35;l+=Math.hypot(w.p[0]-w.a[0],w.p[1]-w.a[1]);Z.push(l)});const V=1.5,DA=l/V,GES=DA+5;s.m.geometry.setDrawRange(0,n*6);
   bewegt(F,t=>{const u=(t+DA)%GES,d=u*V;if(u>=DA){s.m.geometry.setDrawRange(0,u>GES-.6?0:n*6);const e=s.W[n-1].p,a=s.W[0].a,q=Math.min(1,Math.max(0,(u-DA-2.4)/2.4)),r=q*q*(3-2*q);F.position.set(e[0]+(a[0]-e[0])*r+(1-r)*.5,e[1]+(a[1]-e[1])*r,.12+Math.sin(Math.min(1,(u-DA)/5)*Math.PI)*1.1);return}let i=0,hi=n-1;while(i<hi){const m=(i+hi)>>1;if(Z[m]<d)i=m+1;else hi=m}const w=s.W[i],v=i?Z[i-1]:0,f=Math.max(0,Math.min(1,(d-v)/((Z[i]-v)||1)));s.m.geometry.setDrawRange(0,Math.max(0,i)*6);if(w.ab&&i){const z=s.W[i-1].p;F.position.set(z[0]+(w.p[0]-z[0])*f,z[1]+(w.p[1]-z[1])*f,.12+Math.sin(f*Math.PI)*.25)}else F.position.set(w.a[0]+(w.p[0]-w.a[0])*f,w.a[1]+(w.p[1]-w.a[1])*f,.12)})}
  /* Gestell des Pults, Ablage vorn */
  {const hi=Math.sin(N)*BH+.5,zi=-1.2-Math.cos(N)*BH;[-1,1].forEach(s=>{box(.4,hi-.1,.4,HD,s*5,hi/2-.1,zi+.2,g,true);box(.4,.6,.4,HD,s*5,.25,-1.5,g,true);deStab(g,[s*5,.5,-1.6],[s*5,hi*.5,zi+.2],.12,HD);box(.3,.3,-zi-1.4,HD,s*5,.3,(zi-1.4)/2,g,true)});deStab(g,[-5,.6,zi+.1],[5,hi-.5,zi+.1],.12,HD);deStab(g,[5,.6,zi+.1],[-5,hi-.5,zi+.1],.12,HD);box(10.4,.3,.4,HD,0,1.5,zi+.15,g,true);box(11.4,.36,.5,HD,0,.42,-.95,g,true);[[-4.4,0],[-3.2,2],[3.6,4],[4.6,5]].forEach(p=>{llStift(g,p[0]+.8,-.9,1.7,.1,LLF[p[1]],{liegt:1,y:.6})});R.kasten(0,(zi-.9)/2-.2,12,-zi-.4,0);
   /* Kisten mit Papierrollen unter dem Pult hinten */[-3,0,3].forEach((x,i)=>{box(2,.8,1,[0xc89a5a,0xa8784a,0xc89a5a][i],x,.45,zi-.9,g,true);for(let k=0;k<5;k++){const r=cyl(.16,1.5,k%2?0xfdfaf0:0xf2e4c0,x-.7+k*.35,1.2+(k%2)*.1,zi-.9,g);r.rotation.z=(k-2)*.07}});R.kasten(0,zi-.9,8.2,1.2,0)}
  /* Schreibstube links: offener Holzbau mit Schreibpulten */
  {const H=grp(-9.1,0,1.4,g);H.rotation.y=Math.PI/2;box(7.6,.12,4.2,0xc89a68,0,.16,0,H);[-3.6,0,3.6].forEach(x=>{cyl(.17,4.6,HD,x,2.4,-1.9,H,true)});[-3.6,3.6].forEach(x=>cyl(.17,4.2,HD,x,2.1,1.9,H,true));box(7.5,3.4,.16,0xe8d2a4,0,2,-1.95,H,true);for(let i=0;i<6;i++)box(.08,3.4,.2,0xc8ac78,-3+i*1.2,2,-1.95,H);const d=grp(0,4.5,0,H);d.rotation.x=.12;box(8.4,.2,5,0xb85a3a,0,0,0,d,true);for(let i=0;i<12;i++)box(.1,.1,5,0x9a4428,-3.9+i*.71,.14,0,d);
   /* Regal mit Tintenfläschchen in Farben */[2.1,2.95].forEach((y,j)=>{box(6.4,.1,.5,HO,0,y,-1.62,H);for(let i=0;i<9;i++){cyl(.2,.4,LLF[(i+j*3)%8],-2.8+i*.7,y+.26,-1.62,H);cyl(.1,.14,0x3a3a44,-2.8+i*.7,y+.52,-1.62,H)}});
   [[-2.1,4],[1.9,9]].forEach((p,i)=>{const t=grp(p[0],.2,.3,H);[-.9,.9].forEach(x=>box(.14,1,1,HD,x,.5,0,t,true));const pl=grp(0,1.12,0,t);pl.rotation.x=-.25;box(2.2,.1,1.3,HO,0,0,0,pl,true);box(.8,.03,.9,0xfffcf0,0,.07,0,pl);for(let k=0;k<4;k++)box(.56,.02,.04,T,0,.095,-.3+k*.18,pl);cyl(.13,.24,LLF[i*4+1],.85,1.4,-.35,t);deStuhl(t,0,-1.05,0,[0x2a8a8a,0xe0604a][i]);const m=euFig(0,-1,0,heuteO(p[1],{sitzt:1,y:.68,s:i?1:1.3}),t);const h=grp(0,-.8,.1,m.ar);const f=glFeder(h,1,[0xf8b8d0,0xb8e8b0][i]);f.rotation.x=2.2;armSchwung(m,'ar',1.2,.12,3.2,i);m.al.rotation.x=-1});
   /* Hindernisse: lokal (x,z) des Baus -> Ort: lx = -9.1 + z, lz = 1.4 - x */R.kasten(-11.05,1.4,.4,7.6,0);[[-2.1],[1.9]].forEach(p=>R.kasten(-9.1-.2,1.4-p[0],2.6,2.3,0));[-3.6,3.6].forEach(x=>R.k(-7.2,1.4-x,.3))}
  /* Papierschöpferei rechts: Bütte mit Papierbrei, Sieb taucht ein, Pressstapel, Leine mit trocknenden Bögen */
  {const b=grp(8.2,0,-1.4,g);box(3,1.1,2.2,HO,0,.55,0,b,true);[-1,1].forEach(s=>box(.14,1.2,2.3,HD,s*.9,.58,0,b));box(2.7,.08,1.9,0xe8eef0,0,1.08,0,b);const si=grp(0,1.5,.1,b);[[0,-.6,1.5,.1],[0,.6,1.5,.1]].forEach(q=>box(q[2],.12,.1,HD,q[0],0,q[1],si));[-.75,.75].forEach(x=>box(.1,.12,1.3,HD,x,0,0,si));box(1.4,.05,1.1,0xfdfaf0,0,0,0,si);bewegt(si,t=>{const u=Math.sin(t*1.1);si.position.y=1.5+u*.45;si.rotation.z=u>0?Math.sin(t*9)*.05:0});R.kasten(8.2,-1.4,3.1,2.3,0);const m=euR(R,8.2,.7,Math.PI,3,{s:1.3,schuerze:1,j:0x3a9a8a});armSchwung(m,'ar',1.25,.25,1.1,0);armSchwung(m,'al',1.25,.25,1.1,0);
   const p=grp(10.6,0,1.6,g);p.rotation.y=-.5;box(1.8,.4,1.5,HD,0,.2,0,p,true);for(let i=0;i<9;i++)box(1.4,.08,1.1,i%2?0xfdfaf0:0xc8d4c0,0,.46+i*.085,0,p);box(1.6,.24,1.3,HO,0,1.32,0,p,true);[-.8,.8].forEach(x=>cyl(.09,2.6,0x7a848e,x,1.3,0,p));box(1.9,.24,.4,HD,0,2.5,0,p,true);const sp=grp(0,2,0,p);cyl(.12,1.3,0x9aa4ae,0,0,0,sp);const gr=cyl(.07,1.8,0x5a3a22,0,.75,0,sp);gr.rotation.z=Math.PI/2;bewegt(sp,t=>{sp.rotation.y=Math.sin(t*.7)*1.2});R.kasten(10.6,1.6,2,1.6,-.5);
   [[7,4.6],[11.4,4.2]].forEach(q=>{cyl(.1,3.2,HO,q[0],1.6,q[1],g,true);R.k(q[0],q[1],.3)});deStab(g,[7,3.1,4.6],[11.4,3.1,4.2],.03,0xf0e8d0);[0,1,2,3].forEach(i=>{const x=7.6+i*1.06,q=grp(x,3.1,4.6-(x-7)*.09,g);box(.86,1.2,.03,[0xfdfaf0,0xf8d8e0,0xd8ecd0,0xd8e4f8][i],0,-.64,0,q,true);[-.3,.3].forEach(u=>box(.06,.2,.08,HO,u,-.04,0,q));bewegt(q,t=>{q.rotation.x=Math.sin(t*1.6+i*.8)*.16})});const k=euR(R,9.2,5.9,Math.PI-.1,14,{s:1});armSchwung(k,'ar',2.4,.25,1.5,0);armSchwung(k,'al',2.4,.25,1.5,.4)}
  /* große Tintenfässer in Farben mit Schreibfedern */
  [[-5.2,9,.95,0x2a4ab0,0x9ad0f4],[-7.4,8,.8,0xb83a3a,0xf8c0b0],[-3.7,10.4,.7,0x2f8a5a,0xb8e8b0],[5,9.2,.95,0x7a3ab0,0xd8b8f4],[7,8.2,.8,0xd89a1a,0xfdeaa8]].forEach((p,i)=>{glTinte(g,p[0],p[1],p[2],p[3]);R.k(p[0],p[1],p[2]+.1);if(i%2===0){const f=grp(p[0],p[2]*1.1,p[1],g);glFeder(f,3.6,p[4]);f.rotation.z=i%4?.25:-.25}});
  /* Leute: Kind rührt, Kind schreibt am Boden, Lehrer zeigt, Laufende */
  {const m=euR(R,-6.4,6.2,glZu(-6.4,6.2,-7.4,8),13,{s:1});armSchwung(m,'ar',1.8,.3,2,0);anMaler(R,3.4,4.2,2.4,5,T);const b=grp(4.1,.13,3.5,g);b.rotation.y=.2;box(1.7,.03,1.3,0xfffcf0,0,.02,0,b);llFlach(b,'a',-.4,.05,0,.7,T,0,.07);llFlach(b,'b',.3,.05,0,.7,T,0,.07);
   const l=euR(R,-3.4,1.6,2.8,8,{s:1.3,j:0x7a55c8,hr:0x9a948a});armSchwung(l,'ar',1.9,.2,1.3,0);euR(R,-1.7,2.9,Math.PI,10,{s:1,ruck:LLF[1]});euLaeufer(R,[[-1.8,5],[2,5],[2.2,8],[-1.8,8]],1.7,0,heuteO(4,{s:1,ruck:LLF[3]}));
   const q=R.P(0,-2);llFliegt(q[0],q[1],8.6,11.4,1,.45,1.1,0xfffcf0);llFliegt(q[0],q[1],7,12.6,3.6,.5,.9,0xbfe0f8);falter(q[0]+6,q[1]+8,2.4,2,0,0xf6d030)}
  [[-9.4,-5.6],[9.8,-6.2],[-6.8,-10],[7.2,-10],[11.6,6.4]].forEach((p,i)=>{const q=R.P(p[0],p[1]);if(i%2){rosenbusch(q[0],q[1],1);R.k(p[0],p[1],.85)}else busch(q[0],q[1],1.1)});[[-3.4,12],[3.4,12]].forEach((p,i)=>{const q=R.P(p[0],p[1]);llLaterne(q[0],q[1],LLF[i?6:4])});
  glRolle(g,-8.6,-7.6,2,2.8,.5);R.k(-8.6,-7.6,1.1);glRolle(g,8.8,-8.6,2,2.8,-.4);R.k(8.8,-8.6,1.1);deRand(R,40,11.8,12.6)}
let GL_HM3=null;function GL_HELL2X(){return GL_HM3=GL_HM3||new THREE.MeshLambertMaterial({color:0xfffdf2,emissive:0x555048})}
function etappeGL(){[ortRiesenbuch,ortErzaehlzelt,ortComicstrasse,ortZeitung,ortSchattentheater,ortGedichtegarten,ortSchreibwerkstatt].forEach(f=>{try{f()}catch(e){console.error('Fehler in '+f.name+':',e)}})}
/* ---------- Teil mw.js ---------- */
/* ==================== Gebiet Messen und Wiegen (6 Orte, Kürzel mw) ==================== */
/* Lokale Koordinaten je Ort: +z zeigt zum Stichweg (Eingang). Der Streifen |x|<2.5 vom Eingang bis etwa zur Mitte bleibt frei. */
const MW_H=0xb8824a,MW_D=0x2a2f3a,MW_GOLD=0xe0b030,MW_W=0xfaf8f0,MW_CHROM=0xc4ccd4,MW_NASS=0x58b4ee;
const mwRad=w=>w*Math.PI/180;
/* weich von 0 nach 1 zwischen a und b */
const mwW=(t,a,b)=>{const u=Math.max(0,Math.min(1,(t-a)/(b-a)));return u*u*(3-2*u)};
const mwL=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a)));
let MW_GLAS=null;
function mwGlas(geo,x,y,z,sx,sy,sz,par){MW_GLAS=MW_GLAS||new THREE.MeshLambertMaterial({color:0xd4ecf8,transparent:true,opacity:.3,depthWrite:false});const m=new THREE.Mesh(geo,MW_GLAS);m.position.set(x,y,z);m.scale.set(sx,sy,sz);par.add(m);return m}
/* Scheibe, die nach +z schaut */
function mwScheibe(par,r,d,col,x,y,z,s){const m=bwRund(par,r,d,col,x,y,z,s);m.rotation.x=Math.PI/2;return m}
function mwReif(par,r,d,col,x,y,z){const m=new THREE.Mesh(bwGeo('mwReif'+(d/r).toFixed(2),()=>new THREE.TorusGeometry(1,d/r,6,28)),mat(col));m.position.set(x,y,z);m.scale.setScalar(r);m.castShadow=true;par.add(m);return m}
/* bewegte Gruppe: alle Teile zu einem verschmelzen, dann bewegen */
function mwDreh(g,fn){vmVerschm(g);bewegt(g,fn)}
/* ---------- Uhren: alle zeigen dieselbe Zeit; eine Stunde dauert 30 Sekunden ---------- */
const mwMin=t=>610+t*2;
/* Zifferblatt in der Ebene von par (z nach vorn): 12 Ziffern im Uhrzeigersinn, 60 Minutenstriche, Zeiger */
function mwBlatt(par,r,o){o=o||{};const h=o.h||r*.24,q=o.q||r*.74,c=o.col||MW_D;for(let n=1;n<=12;n++){const a=n*Math.PI/6;llWort(par,String(n),Math.sin(a)*q,Math.cos(a)*q-h/2,0,h,o.t||.07,o.cz?o.cz[(n-1)%o.cz.length]:c,0,.1)}
  if(!o.ohneStriche)for(let i=0;i<60;i++){const a=i*Math.PI/30,g5=i%5===0,l=r*(g5?.1:.055);box(r*(g5?.032:.014),l,.05,c,Math.sin(a)*(r*.97-l/2),Math.cos(a)*(r*.97-l/2),0,par).rotation.z=-a}}
/* Stundenzeiger (kurz, dick) und Minutenzeiger (lang); in 60 Minuten geht der Stundenzeiger genau eine Ziffer weiter */
function mwZeiger(par,r,z,c1,c2){const z1=(l,b,col,zz)=>{const k=grp(0,0,zz,par);box(b,l*.86,.07,col,0,l*.31,0,k);const s=cone(b*1.15,l*.26,col,0,l*.86,0,k);s.scale.z=.05;cyl(b*.9,.09,col,0,0,0,k).rotation.x=Math.PI/2;return k};
  const h=z1(r*.5,r*.085,c1,z),m=z1(r*.8,r*.055,c2||c1,z+.1);mwDreh(h,t=>{h.rotation.z=-mwMin(t)/720*2*Math.PI});mwDreh(m,t=>{m.rotation.z=-mwMin(t)/60*2*Math.PI});cyl(r*.05,.34,MW_GOLD,0,0,z+.08,par).rotation.x=Math.PI/2;return m}
/* Zahnrad in der Ebene z; n Zähne, Teilkreis r */
function mwZahnrad(par,x,y,z,r,n,col,v,ph){const g=grp(x,y,z,par);const s=mwScheibe(g,r*.93,.4,col,0,0,0,true);for(let i=0;i<n;i++){const a=i/n*6.283;box(Math.PI*r/n*.86,r*.26,.4,col,Math.sin(a)*r*1.0,Math.cos(a)*r*1.0,0,g,true).rotation.z=-a}mwScheibe(g,r*.62,.46,dk(col,1.2),0,0,0);for(let i=0;i<5;i++){const a=i*1.257;mwScheibe(g,r*.15,.5,dk(col,.6),Math.sin(a)*r*.4,Math.cos(a)*r*.4,0)}mwScheibe(g,r*.16,.66,MW_GOLD,0,0,0);mwDreh(g,t=>{g.rotation.z=-(t*v)+(ph||0)});return g}

/* ---------- Uhren-Garten mit Riesenwecker ---------- */
function ortUhrengarten(){const R=rahmen('Uhren-Garten mit Riesenwecker'),g=R.g,RO=0xe0453a;
  R.sch(0,0,12.9,0x8ec460,.04);R.sch(0,-.4,7.2,0xead9b0,.08);for(let i=0;i<60;i++){const a=i/60*6.283,x=Math.sin(a)*6.7,z=-.4-Math.cos(a)*6.7;R.i('box',x,.1,z,i%5?.22:.5,.05,i%5?.5:.9,i%5?0xb89a68:LLF[(i/5)%8],-a)}
  for(let i=0;i<26;i++){const a=i*2.4,q=Math.sqrt(i/26)*5.6;R.i('box',Math.cos(a)*q,.09,-.4+Math.sin(a)*q,.95,.04,.95,i%2?0xdcc894:0xf2e6c6,a)}
  /* Riesenwecker */
  {const w=grp(0,4.9,-7,g),r=3.5;mwScheibe(w,r+.5,2.6,RO,0,0,0,true);mwReif(w,r+.35,.24,MW_CHROM,0,0,1.3);mwReif(w,r+.35,.24,MW_CHROM,0,0,-1.3);mwScheibe(w,r+.12,.1,MW_W,0,0,1.34);const b=grp(0,0,1.42,w);mwBlatt(b,r,{});mwZeiger(b,r,.12,MW_D,RO);
    [-1,1].forEach(s=>{const f=grp(s*2.5,-3.6,0,w);f.rotation.z=s*.45;cyl(.3,2,MW_CHROM,0,-.25,0,f,true);sph(.42,0x3a4048,0,-1.12,0,f,1,.7,1);
      const k=grp(s*2.15,3.55,0,w);k.rotation.z=-s*.5;cyl(.14,.9,MW_CHROM,0,.3,0,k);const gl=mesh(bwGeo('mwGlocke',()=>new THREE.SphereGeometry(1,18,8,0,6.2832,0,1.5708)),MW_GOLD,0,.6,0,1.5,1.25,1.5,k,true);cyl(1.52,.12,dk(MW_GOLD,.8),0,.62,0,k);sph(.2,RO,0,1.9,0,k)});
    const ha=grp(0,3.9,0,w);cyl(.09,1.5,MW_CHROM,0,.7,0,ha);const ko=cyl(.3,.8,0x3a4048,0,1.45,0,ha,true);ko.rotation.z=Math.PI/2;mwDreh(ha,t=>{ha.rotation.z=Math.sin(t*26)*.32*mwW(Math.sin(t*.5),.2,.4)});
    const bo=new THREE.Mesh(bwGeo('mwBuegel',()=>new THREE.TorusGeometry(2.3,.16,6,16,Math.PI)),mat(MW_CHROM));bo.position.set(0,3.7,-.7);bo.scale.y=1.15;bo.castShadow=true;w.add(bo);
    /* Rückseite: Deckel, Schrauben, Aufziehflügel */
    const h=grp(0,0,-1.36,w);h.rotation.y=Math.PI;mwScheibe(h,r-.2,.1,dk(RO,.8),0,0,0);mwReif(h,r-.5,.1,MW_CHROM,0,0,.06);for(let i=0;i<6;i++){const a=i*1.047;mwScheibe(h,.2,.14,MW_CHROM,Math.sin(a)*2.5,Math.cos(a)*2.5,.06)}box(1.8,.9,.16,0x3a4048,0,-1.7,.06,h);for(let i=0;i<4;i++)box(.2,.6,.2,0x7a848e,-.6+i*.4,-1.7,.08,h);
    [-1,1].forEach((s,i)=>{const k=grp(s*1.15,.5,.1,h);cyl(.14,.9,MW_CHROM,0,0,.4,k).rotation.x=Math.PI/2;[-1,1].forEach(q=>sph(.46,MW_GOLD,q*.42,0,.85,k,1,.7,.25));mwDreh(k,t=>{k.rotation.z=t*(i?-.8:.5)})});R.kasten(0,-7,7,3,0)}
  /* Pendeluhr */
  {const p=grp(7,0,-6.6,g),B=0x8a4a26;p.rotation.y=-.6;box(2.7,.7,1.6,dk(B,.8),0,.35,0,p,true);box(2.7,.3,1.6,B,0,4.95,0,p,true);box(2.6,2.5,1.5,B,0,6.2,0,p,true);box(2.9,.3,1.8,dk(B,.8),0,7.5,0,p,true);deDach(p,0,7.6,0,2.6,1.6,.9,dk(B,.8),B);
    box(2.2,4.3,.2,dk(B,.7),0,2.8,-.65,p,true);[-1,1].forEach(s=>{box(.3,4.3,1.4,B,s*.95,2.8,0,p,true);box(.12,3.9,.1,MW_GOLD,s*.95,2.8,.74,p);sph(.2,MW_GOLD,s*1.1,7.85,.6,p)});sph(.22,MW_GOLD,0,8.75,0,p);
    const b=grp(0,6.2,.78,p);mwScheibe(b,1.12,.06,MW_W,0,0,0);mwReif(b,1.15,.08,MW_GOLD,0,0,.02);const z=grp(0,0,.06,b);mwBlatt(z,1.08,{t:.04,h:.27});mwZeiger(z,1.05,.06,MW_D);
    const pe=grp(0,4.7,.1,p);cyl(.05,2.5,MW_GOLD,0,-1.25,0,pe);mwScheibe(pe,.5,.14,MW_GOLD,0,-2.6,0,true);mwScheibe(pe,.34,.18,dk(MW_GOLD,1.15),0,-2.6,0);mwDreh(pe,t=>{pe.rotation.z=Math.sin(t*2.2)*.14});[-.42,.42].forEach((x,i)=>{cyl(.02,i?1.3:1.9,MW_CHROM,x,4.6-(i?.65:.95),-.3,p);cyl(.15,.8,MW_CHROM,x,4.6-(i?1.6:2.2),-.3,p)});
    const h=deHinten(p,0,-.76);for(let i=0;i<3;i++){box(1.9,.1,.06,dk(B,.6),0,1.5+i*1.3,.02,h)}box(1.6,1.7,.06,dk(B,.85),0,6.2,.02,h);R.kasten(7,-6.6,2.9,1.8,-.6)}
  /* Zahnrad-Werkstatt: drei Räder greifen ineinander (16, 8 und 12 Zähne) */
  {const w=grp(-7,0,-6.6,g);w.rotation.y=.6;box(5.4,.5,1.6,MW_H,0,.25,0,w,true);box(5,5.2,.3,0x3a6a8a,0,3.1,-.5,w,true);box(5.4,.3,.5,MW_H,0,5.8,-.5,w,true);[-1,1].forEach(s=>box(.3,5.6,.5,MW_H,s*2.55,3,-.5,w,true));
    /* Teilkreis: Radius je Zahn 0,09 mal Zähnezahl; Abstand der Achsen = Summe der Radien */
    const M=.094,r1=16*M,r2=8*M,r3=12*M;const a=[-.95,3.9],b=[a[0]+(r1+r2)*Math.cos(.35),a[1]+(r1+r2)*Math.sin(.35)-.2];
    mwZahnrad(w,a[0],a[1],0,r1,16,0xf2902a,.4,0);const wi=Math.atan2(b[0]-a[0],b[1]-a[1]),d=Math.hypot(b[0]-a[0],b[1]-a[1]),k=(r1+r2)/d;b[0]=a[0]+(b[0]-a[0])*k;b[1]=a[1]+(b[1]-a[1])*k;mwZahnrad(w,b[0],b[1],0,r2,8,0x3fae55,-.8,-(wi*16/8+wi+Math.PI/8)*1);
    const w2=mwRad(195),c=[b[0]+Math.sin(w2)*(r2+r3),b[1]+Math.cos(w2)*(r2+r3)];mwZahnrad(w,c[0],c[1],0,r3,12,0x7a55c8,.8*8/12,.2);
    const h=deHinten(w,0,-.68);for(let i=0;i<6;i++)for(let j=0;j<3;j++){const x=-2+i*.8,y=1.6+j*1.5;if((i+j)%2)mwScheibe(h,.28,.06,LLF[(i*2+j)%8],x,y,0);else{box(.12,.8,.06,[MW_CHROM,MW_GOLD][i%2],x,y,0,h);box(.34,.16,.07,MW_H,x,y-.4,0,h)}}
    tischL(w,.2,2,2.8,1,MW_H,0);bwRund(w,.3,.1,MW_GOLD,-.6,1.06,2);bwRund(w,.2,.12,MW_CHROM,.1,1.07,2.1);box(.7,.1,.14,0x3a4048,.8,1.06,1.9,w);box(.5,.4,.4,RO,1.2,1.2,2.2,w);const c1=Math.cos(.6),s1=Math.sin(.6);R.kasten(-7,-6.6,5.5,1.8,.6);R.kasten(-7+.2*c1+2*s1,-6.6-.2*s1+2*c1,2.9,1.1,.6)}
  {const u=euR(R,-4,-5,-1.6,1,{schuerze:1});const k=grp(0,-.8,.1,u.ar);box(.1,.9,.1,MW_CHROM,0,-.2,.1,k);box(.36,.14,.12,MW_CHROM,0,-.65,.1,k);armSchwung(u,'ar',1.5,.35,2.2,0)}
  /* Blumenuhr: schräges Beet, damit man das Zifferblatt gut sieht */
  {const C=[-8.2,.9],n=.42,r=3.1,u=grp(C[0],1.45,C[1],g);const q=grp(0,0,0,u);q.rotation.x=-Math.PI/2+n;mwScheibe(q,r+.25,.3,0xd8d0c0,0,0,-.2,true);mwScheibe(q,r,.2,0x6a4a30,0,0,-.1);mwScheibe(q,r*.56,.1,0x6ab04a,0,0,0);
    mwScheibe(q,r+.45,2.9,0x86b85a,0,0,-1.72,true);for(let i=0;i<30;i++){const a=i/30*6.283,z=C[1]-.7+Math.sin(a)*4.1;R.i('sph',C[0]+Math.cos(a)*3.65,.12,z,.36,.26,.32,[0xc8c4b8,0xdcd8cc,0xb4b0a4][i%3],i)}
    const z=grp(0,0,.08,q);mwBlatt(z,r*1.02,{col:MW_W,h:.62,q:r*.74,ohneStriche:1,t:.1});mwZeiger(z,r*.9,.3,0xfaf8f0,0xf7cc2e);
    /* 60 Blumen am Rand: eine je Minute */
    const F=(a,q2,h,s,col)=>{const x=Math.sin(a)*q2,v=Math.cos(a)*q2;R.i('blm',C[0]+x,1.45+v*Math.sin(n)+h*Math.cos(n),C[1]-v*Math.cos(n)+h*Math.sin(n),s,s*.8,s,col)};
    for(let i=0;i<60;i++)F(i*Math.PI/30,r*.94,.14,i%5?.14:.2,i%5?LLF[[6,2][i%2]]:0xe0453a);for(let i=0;i<24;i++)F((i+.5)*Math.PI/12,r*.5,.12,.17,i%2?0xf27aa0:0x7a55c8);
    R.k(C[0],C[1],3.5);R.k(C[0],C[1]-1.3,3.4)}
  {const m=euR(R,-9.9,5.4,2.9,6,{schuerze:1});const k=grp(0,-.85,.15,m.ar);cyl(.24,.42,0x2f8fd8,0,0,.15,k);deStab(k,[0,0,.3],[0,.2,.8],.05,0x2f8fd8);armSchwung(m,'ar',1.15,.2,1.8,0)}
  /* Sonnenuhr: waagerechtes Zifferblatt, Schattenstab zeigt nach Norden (lokal -z); Stundenlinien für 51 Grad Breite */
  {const C=[-5.6,8],s=grp(C[0],0,C[1],g);bwRund(s,2.1,.25,0xb8b0a0,0,.12,0,true);bwRund(s,1.5,.7,0xd8d0c0,0,.55,0,true);bwRund(s,2,.2,0xf2ead8,0,1,0,true);const K=Math.sin(mwRad(51));
    for(let h=6;h<=18;h++){const w=mwRad(15*(h-12)),a=h===6?-Math.PI/2:h===18?Math.PI/2:Math.atan(K*Math.tan(w)),l=h%3===0?1:.8,k=grp(0,1.115,0,s);k.rotation.y=-a;box(h%3?.03:.06,.02,l,0x7a5a3a,0,0,-.35-l/2,k);if(h%3===0){const q=grp(Math.sin(a)*1.66,1.13,-Math.cos(a)*1.66,s);q.rotation.x=-Math.PI/2;llWort(q,String(h),0,-.22,0,.44,.04,MW_D,0,.1)}}
    /* Schattenwerfer: Dreieck, die schräge Kante steigt nach Norden mit 51 Grad */
    const H=1.5*Math.tan(mwRad(51));llPapier(s,'mwStab',[[[0,1.1,.1],[0,1.1,-1.4],[0,1.1+H,-1.4]]],0xc89a20);const st=deStab(s,[0,1.1,.1],[0,1.1+H,-1.4],.05,MW_GOLD);st.castShadow=true;const v=deStab(s,[0,1.1,-1.4],[0,1.1+H,-1.4],.05,MW_GOLD);v.castShadow=true;R.k(C[0],C[1],2.2)}
  {const o=euR(R,-8.5,8.2,1.5,8,{hr:0xd8d4cc,st:'kurz',lang:false,s:1.3});armSchwung(o,'ar',1.35,.15,1.2,0);const k=euR(R,-4,5.2,-2.7+6.283,5,{s:1});k.ar.rotation.x=-1.2}
  /* Sanduhr: Sand rinnt, dann dreht sie sich um */
  {const C=[8.4,.6],s=grp(C[0],2.95,C[1],g),HR=1.45,HH=1.95,S=0xf2c46a;s.rotation.y=-.5;const d=grp(0,0,0,s);[-1,1].forEach(q=>{bwRund(d,1.85,.3,MW_H,0,q*2.2,0,true);bwRund(d,1.6,.12,dk(MW_H,.8),0,q*2.02,0)});for(let i=0;i<4;i++){const a=i*1.5708+.785;cyl(.13,4.2,dk(MW_H,.85),Math.cos(a)*1.62,0,Math.sin(a)*1.62,d,true);[-1,0,1].forEach(q=>sph(.2,MW_GOLD,Math.cos(a)*1.62,q*1.4,Math.sin(a)*1.62,d))}bwRund(d,.22,.2,MW_CHROM,0,0,0);
    const Ko=(y,um)=>{const k=grp(0,y,0,d);const c=new THREE.Mesh(bwGeo('mwKegel',()=>{const c=new THREE.ConeGeometry(1,1,18);c.translate(0,-.5,0);return c}),mat(S));if(um)c.rotation.x=Math.PI;k.add(c);k.userData.keep=1;return k};
    const oben=Ko(0,1),unten=Ko(0,0),hauf=grp(0,-HH,0,d);hauf.userData.keep=1;{const c=new THREE.Mesh(bwGeo('mwHauf',()=>{const c=new THREE.ConeGeometry(1,1,18);c.translate(0,.5,0);return c}),mat(S));hauf.add(c)}const str=cyl(.045,1,S,0,-1,0,d);str.userData.keep=1;
    [1,-1].forEach(q=>{const c=mwGlas(bwGeo('mwKegelG',()=>new THREE.ConeGeometry(1,1,18,1,true)),0,q*HH/2,0,HR,HH,HR,d);if(q>0)c.rotation.x=Math.PI});
    /* halbes Glas voll: Höhe im Trichter = dritte Wurzel der Sandmenge */
    const F=.794,kl=(m,a,b)=>{const q=Math.max(.001,a);m.scale.set(q*HR*.94,Math.max(.001,b)*HH*.97,q*HR*.94)};
    bewegt(d,t=>{const p=t%19,u=Math.min(1,p/16),w=mwW(p,16.4,18.6);d.rotation.z=w*Math.PI;const o=F*Math.cbrt(1-u),h=Math.cbrt(u);kl(oben,o,o);const um=w>.5;if(um){hauf.scale.setScalar(.001);kl(unten,F,F)}else{kl(unten,0,0);hauf.scale.set(h*HR*.86,h*HH*.66,h*HR*.86)}const l=p<16?HH-h*HH*.66:.001;str.scale.y=l;str.position.y=-l/2});
    bwRund(s,2.1,.5,0xb8b0a0,0,-2.7,0,true);[-1,1].forEach(q=>box(.4,3.1,.5,0x8a8478,q*2.6,-1.4,0,s,true));[-1,1].forEach(q=>{const c=cyl(.2,.9,MW_CHROM,q*2.3,0,0,s);c.rotation.z=Math.PI/2});box(5.6,.3,1.2,0x8a8478,0,-2.8,0,s,true);R.k(C[0],C[1],2.2);R.kasten(C[0],C[1],5.6,1.2,-.5)}
  {const k=euR(R,5,2.6,1.9,9,{s:1});armSchwung(k,'ar',1.7,.2,1.6,1)}
  /* Riesen-Armbanduhr liegt gebogen auf dem Rasen */
  {const C=[6.6,8],a=grp(C[0],0,C[1],g);a.rotation.y=-.35;const q=grp(0,1.2,0,a);q.rotation.x=-Math.PI/2+.5;mwScheibe(q,1.35,.4,MW_CHROM,0,0,-.05,true);mwScheibe(q,1.2,.1,0xfdf8e8,0,0,.17);const z=grp(0,0,.24,q);mwBlatt(z,1.16,{t:.04,h:.3});mwZeiger(z,1.15,.05,MW_D,0x2f8fd8);cyl(.14,.3,MW_GOLD,1.5,0,-.05,q).rotation.z=Math.PI/2;
    [[1.45,-.28,1],[2.25,-.75,.9],[2.95,-1.4,.85]].forEach((p,i)=>{const b=box(1.5,.95,.16,0x2f8fd8,0,p[0],p[1]+.1,q,true);b.rotation.x=-.55-i*.1});[[-1.5,-.15],[-2.3,-.55]].forEach((p,i)=>{const b=box(1.5,.95,.16,0x2f8fd8,0,p[0],p[1]-.02,q,true);b.rotation.x=.4+i*.12;if(i)[-.2,.2].forEach(y=>sph(.07,MW_W,0,p[0]+y,p[1]+.1,q))});sph(.95,0x7a9a52,0,.2,-.3,a,1.2,.6,1.3);R.kasten(C[0],C[1],2.9,4,-.35);R.k(7.6,5.5,.8)}
  /* Kind hält sich die Ohren zu, Kind läuft mit Stoppuhr */
  {const k=euR(R,2.8,-3.4,2.9,12,{s:1});k.al.rotation.set(-2.75,0,-.35);k.ar.rotation.set(-2.75,0,.35);const l=euLaeufer(R,[[-2.8,3],[2.4,3.4],[3.2,0],[1.4,-1.6],[-2.8,-1.4]],2.6,0,heuteO(13,{s:1}));l.ar.rotation.x=-1.3;const s=grp(0,-.85,.1,l.ar);mwScheibe(s,.2,.1,MW_GOLD,0,0,.06)}
  /* Kuckucksuhr am Pfahl: Vogel kommt heraus */
  {const C=[-11.2,-3.4],k=grp(C[0],0,C[1],g),B=0x9a5a30;k.rotation.y=1;cyl(.16,3,B,0,1.5,0,k,true);box(1.9,1.9,1.1,B,0,3.9,0,k,true);[-1,1].forEach(s=>{const d=box(1.7,.16,1.6,0x4a7a3a,s*.62,5.15,.1,k,true);d.rotation.z=-s*.7});box(1.3,.7,.9,B,0,5,0,k);mwScheibe(k,.58,.06,MW_W,0,3.65,.57);const z=grp(0,3.65,.62,k);mwBlatt(z,.56,{t:.03,h:.15,ohneStriche:1});mwZeiger(z,.56,.04,MW_D);box(.5,.5,.05,0x3a2414,0,4.75,.5,k);
    const v=grp(0,4.75,.3,k);sph(.16,0x2f8fd8,0,0,.1,v,1,1,1.4);sph(.12,0x2f8fd8,0,.12,.28,v);cone(.04,.14,0xf2902a,0,.12,.44,v).rotation.x=Math.PI/2;mwDreh(v,t=>{v.position.z=.15+.75*mwW(Math.sin(t*.8),.5,.75)*(.8+.2*Math.sin(t*9))});[-.35,.35].forEach((x,i)=>{cyl(.02,1.2+i*.4,MW_CHROM,x,2.5-i*.2,.35,k);cone(.12,.4,0x6a4220,x,1.8-i*.4,.35,k)});R.k(C[0],C[1],.6)}
  [[-10.4,-7.2,0,.9],[10.6,-3.8,3,.85],[3.8,-11.4,2,.85],[-3.8,-11.2,1,.8]].forEach(p=>{const q=R.P(p[0],p[1]);llFormbaum(q[0],q[1],p[2],p[3])});[[11.4,4.8],[-12,4]].forEach(p=>{const q=R.P(p[0],p[1]);rosenbusch(q[0],q[1],.9);R.k(p[0],p[1],.7)});
  {const q=R.P(0,0);flieger(q[0],q[1],8,12,0,.4,SV[5][0],SV[5][1]);falter(R.P(-8,1)[0],R.P(-8,1)[1],2.4,3.2,0,0xf6d030);falter(R.P(6,7)[0],R.P(6,7)[1],2.4,2,2,0xf27aa0);biene(R.P(-8,1)[0],R.P(-8,1)[1],2,2.6,0)}
  deRand(R,40,11.6,13.2)}

/* ---------- Kalender-Rad mit zwölf Gärten: Januar oben, dann im Uhrzeigersinn ---------- */
const MW_MON=['J','F','M','A','M','J','J','A','S','O','N','D'];
function mwZahlkarte(par,n,x,z,rot,h,col){const k=grp(x,0,z,par);k.rotation.y=rot;cyl(.09,1,MW_H,0,.5,0,k,true);box(h*1.15,h,.14,col,0,1+h/2,0,k,true);box(h*1.02,h*.87,.18,0xfdf8e8,0,1+h/2,0,k);[0,Math.PI].forEach(a=>{const q=grp(0,0,0,k);q.rotation.y=a;llWort(q,String(n),0,1+h*.17,.12,h*.66,.05,col,0,.1)})}
function ortKalenderrad(){const R=rahmen('Kalender-Rad mit zwölf Gärten'),g=R.g,CZ=-2.4,RA=10.2;
  R.sch(0,0,13.9,0x8ec460,.04);{const s=bwRund(g,RA+.45,.1,0xc8a878,0,.05,CZ);s.receiveShadow=true}
  const JZ=[0xeef4fa,0xe2ecf6,0xb8e08a,0xa4d878,0xb4e48e,0x7cc44c,0x8ccc50,0x78bc48,0xe8b860,0xe0984a,0xc89a6a,0xf2f6fa],KF=[0x2f8fd8,0x2f8fd8,0x3fae55,0x3fae55,0x3fae55,0xe0453a,0xe0453a,0xe0453a,0xf2902a,0xf2902a,0xf2902a,0x2f8fd8];
  const G=[];for(let i=0;i<12;i++){const a=mwRad(15+30*i),k=grp(0,0,CZ,g);k.rotation.y=Math.PI-a;const s=mesh(bwGeo('mwFeld',()=>new THREE.CylinderGeometry(1,1,1,5,1,false,-Math.PI/12,Math.PI/6)),JZ[i],0,.075,0,RA,.15,RA,k);s.receiveShadow=true;
    const b=grp(0,0,CZ,g);b.rotation.y=Math.PI-mwRad(30*i);box(.34,.06,RA-2.6,0xf2e2c0,0,.16,(RA+2.6)/2,b);
    /* Anfangsbuchstabe des Monats, von der Mitte aus gelesen; Zahlkarte außen */
    const l=grp(0,.17,3.75,k);l.rotation.set(0,Math.PI,0);llFlach(l,MW_MON[i],0,0,0,1.05,KF[i],0,.1);G.push(k);
    const aw=i===5?a-.14:i===6?a+.14:a,q=11.2,x=Math.sin(aw)*q,z=CZ-Math.cos(aw)*q;mwZahlkarte(g,i+1,x,z,Math.PI-aw+Math.PI,1.25,KF[i]);R.k(x,z,.35);G[i].userData.a=a}
  R.sch(0,CZ,2.75,0xf2e2c0,.23);for(let i=0;i<12;i++){const a=mwRad(15+30*i);box(1.2,.06,.4,KF[i],Math.sin(a)*2.5,.23,CZ-Math.cos(a)*2.5,g).rotation.y=-a}
  /* Ort im Feld i: r = Abstand von der Mitte, u = Winkel zur Feldmitte in Grad (im Uhrzeigersinn) */
  const P=(i,r,u)=>{const a=mwRad(15+30*i+(u||0));return[Math.sin(a)*r,CZ-Math.cos(a)*r]};
  const I=(art,i,r,u,y,sx,sy,sz,c)=>{const p=P(i,r,u);R.i(art,p[0],y+.15,p[1],sx,sy,sz,c)};
  const gr=(i,r,u,rot)=>{const p=P(i,r,u),k=grp(p[0],.15,p[1],g);k.rotation.y=rot==null?-mwRad(15+30*i)+Math.PI+Math.PI:rot;return k};
  const zur=(i,r,u)=>{const p=P(i,r,u);return Math.atan2(-p[0],CZ-p[1])};
  const blume=(i,r,u,h,c,art)=>{I('cyl',i,r,u,h/2,.035,h,.035,0x3f9a46);if(art==='glocke'){I('sph',i,r,u,h,.13,.16,.13,c)}else if(art==='tulpe'){I('sph',i,r,u,h+.1,.17,.24,.17,c);I('con',i,r+.12,u,h*.35,.06,h*.6,.06,0x4aa040)}else if(art==='stern'){I('cyl',i,r,u,h+.04,.24,.05,.24,c);I('cyl',i,r,u,h+.12,.1,.16,.1,0xf2902a)}else I('blm',i,r,u,h+.04,.2,.16,.2,c)};
  /* Zeiger: dreht sich im Uhrzeigersinn, 48 Sekunden für ein Jahr */
  {const s=grp(0,0,CZ,g);llStift(s,0,0,6,.42,0xe0453a);bwRund(s,1.1,.5,0xf7cc2e,0,.35,0,true);bwRund(s,.8,.4,0x2f8fd8,0,.75,0,true);const z=grp(0,3.5,0,s);bwRund(z,.75,.4,0xf7cc2e,0,0,0,true);box(.5,.3,4.6,0xf7cc2e,0,0,-2.6,z,true);const sp=cone(.95,1.7,0xe0453a,0,0,-5.6,z,true);sp.rotation.x=-Math.PI/2;sp.scale.z=.28;box(.4,.24,1.8,0xf7cc2e,0,0,1.3,z,true);const so=grp(0,0,2.5,z);bwRund(so,.6,.3,0xf2902a,0,0,0,true);for(let i=0;i<8;i++){const a=i*.785;const c=cone(.16,.5,0xf2902a,Math.sin(a)*.85,0,Math.cos(a)*.85,so);c.rotation.set(Math.PI/2*Math.cos(a),0,-Math.PI/2*Math.sin(a))}mwDreh(z,t=>{z.rotation.y=-t*Math.PI/24});R.k(0,CZ,1.15)}
  /* 1 Januar: Schneemann, Schneehaufen, Kind mit Schlitten */
  {const k=gr(0,7.2,3);sph(1.05,0xfafcff,0,.85,0,k).castShadow=true;sph(.78,0xfafcff,0,2.2,0,k).castShadow=true;sph(.55,0xfafcff,0,3.2,0,k).castShadow=true;cone(.11,.6,0xf2902a,0,3.2,.7,k).rotation.x=Math.PI/2;[-1,1].forEach(s=>{sph(.07,0x2a2a2e,s*.2,3.38,.48,k);deStab(k,[s*.65,2.35,0],[s*1.7,2.9,.1],.06,0x6a4a30);deStab(k,[s*1.4,2.72,.06],[s*1.55,3.1,.1],.04,0x6a4a30)});for(let i=0;i<5;i++)sph(.04,0x2a2a2e,-.2+i*.1,3.02-Math.sin(i/4*3.14)*.06,.52,k);[2,2.4,1].forEach(y=>sph(.08,0x2a2a2e,0,y,y===1?1.05:.78,k));bwRund(k,.6,.14,0xe0453a,0,2.82,0);box(.24,.8,.1,0xe0453a,.35,2.45,.66,k);cyl(.62,.1,0x3a4048,0,3.62,0,k,true);cyl(.4,.6,0x3a4048,0,3.95,0,k,true);const p=P(0,7.2,3);R.k(p[0],p[1],1.1);
    [[8.6,-9,.7],[9.2,8,.8],[5.4,-9,.5],[9.4,-2,.5]].forEach(q=>I('sph',0,q[0],q[1],.1,q[2],q[2]*.6,q[2],0xfafcff));const s=gr(0,5.6,8,1.2);box(1.3,.1,.6,MW_H,0,.4,0,s,true);[-1,1].forEach(q=>{box(1.5,.08,.08,0x8a4a26,0,.08,q*.24,s);[-.4,.4].forEach(x=>box(.08,.36,.08,0x8a4a26,x,.22,q*.24,s))})}
  /* 2 Februar: Schneeglöckchen, verkleidetes Kind mit Konfetti, Girlande */
  {for(let i=0;i<30;i++){const r=4.9+(i%10)*.5,u=-11+((i*7)%11)*2.1;if(r>6&&r<7.8&&Math.abs(u)<5)continue;blume(1,r,u,.42,0xfdfdfd,'glocke');I('con',1,r+.1,u,.2,.05,.4,.05,0x4aa040)}const p=P(1,6.9,0),m=euFig(p[0],p[1],zur(1,6.9,0),heuteO(6,{s:1,j:0xf7cc2e,h:0x7a55c8,y:.15}),g);R.k(p[0],p[1],.5);[0x2f8fd8,0xe0453a,0x3fae55,0x7a55c8].forEach((c,i)=>sph(.1,c,-.25+i*.17,1.2+(i%2)*.3,.12,m.g,1,1,.6));cone(.36,.9,0xe0453a,0,.75,0,m.kopf);sph(.13,0xf7cc2e,0,1.22,0,m.kopf);sph(.09,0xe0453a,0,-.04,.54,m.kopf);armSchwung(m,'ar',2.5,.35,4,0);
    const a=P(1,9.2,-10),b=P(1,9.2,10);[a,b].forEach((q,i)=>{llStift(g,q[0],q[1],3.2,.12,LLF[i*3]);R.k(q[0],q[1],.25)});for(let i=1;i<12;i++){const u=i/12,x=a[0]+(b[0]-a[0])*u,z=a[1]+(b[1]-a[1])*u;R.i('con',x,2.6-Math.sin(u*3.14)*.5,z,.2,.36,.2,LLF[i%8])}deStab(g,[a[0],2.9,a[1]],[(a[0]+b[0])/2,2.35,(a[1]+b[1])/2],.02,0x3a4048);deStab(g,[b[0],2.9,b[1]],[(a[0]+b[0])/2,2.35,(a[1]+b[1])/2],.02,0x3a4048);for(let i=0;i<22;i++)I('box',1,5.2+(i%6)*.5,-10+((i*5)%9)*2.4,.02,.1,.02,.1,LLF[i%8])}
  /* 3 März: Krokusse und Osterglocken, Weidenkätzchen, Schmetterling */
  {for(let i=0;i<40;i++){const r=4.8+(i%9)*.58,u=-11.5+((i*5)%12)*2;if(Math.hypot(r-7.6,u*.13)<1)continue;if(r<6.6)blume(2,r,u,.28,[0x7a55c8,0xf7cc2e,0xfaf8f0][i%3],'tulpe');else blume(2,r,u,.6,0xf7cc2e,'stern')}const k=gr(2,7.6,0);for(let i=0;i<9;i++){const a=i*.7,w=.5+(i%3)*.22;deStab(k,[0,0,0],[Math.cos(a)*w,2.7+(i%4)*.3,Math.sin(a)*w],.05,0x8a5a34);for(let j=1;j<5;j++)sph(.12,0xe8e8e4,Math.cos(a)*w*j/4.4,(2.7+(i%4)*.3)*j/4.4,Math.sin(a)*w*j/4.4,k,.8,1.3,.8)}const p=P(2,7.6,0);R.k(p[0],p[1],.5);const q=R.P(p[0],p[1]);falter(q[0],q[1],2,2.2,1,0xf6d030)}
  /* 4 April: Regenwolke und Sonne, Regentropfen, Tulpen, Osternest mit Hase */
  {for(let i=0;i<34;i++){const r=4.8+(i%9)*.6,u=-11.5+((i*7)%12)*2;if(r>5.6&&r<7.6&&u>-4)continue;blume(3,r,u,.6,[0xe0453a,0xf7cc2e,0xec6aa8,0xf2902a][i%4],'tulpe')}const p=P(3,8.4,0),w=grp(p[0],4.95,p[1],g);[[0,0,1],[-1,-.1,.7],[1,-.1,.75],[.4,.4,.75]].forEach(q=>sph(q[2],0xb8c4d2,q[0],q[1],0,w,1.1,.75,.9));sph(.6,0xf7cc2e,-1.1,.8,-.5,w);for(let i=0;i<7;i++){const a=-.4+i*.45;deStab(w,[-1.1+Math.sin(a-1)*.75,.8+Math.cos(a-1)*.75,-.5],[-1.1+Math.sin(a-1)*1.15,.8+Math.cos(a-1)*1.15,-.5],.05,0xf7cc2e)}mwDreh(w,t=>{w.position.y=4.95+Math.sin(t*.8)*.12});
    const tr=grp(p[0],0,p[1],g);for(let i=0;i<24;i++)sph(.07,0x3a90e0,-1.3+((i*5)%9)*.32,.6+(i%6)*.62,-.5+((i*7)%5)*.25,tr,.7,1.7,.7);mwDreh(tr,t=>{tr.position.y=.6-(t*2.4)%.62});const k=gr(3,6.6,5);bwRund(k,.8,.3,0xc9a04a,0,.15,0);[[-.3,0,0],[.25,.2,1],[.1,-.3,4],[-.15,.35,6]].forEach(q=>sph(.24,LLF[q[2]],q[0],.4,q[1],k,.85,1.15,.85));const pn=P(3,6.6,5);R.k(pn[0],pn[1],.8);const h=haseM(g),ph=P(3,5.6,-5);h.position.set(ph[0],.15,ph[1]);h.rotation.y=2;leben(h)}
  /* 5 Mai: Maibaum mit Bändern, Maiglöckchen, Blütenzweige */
  {const p=P(4,8.3,0),k=grp(p[0],.15,p[1],g);cyl(.16,5.6,MW_W,0,2.8,0,k,true);for(let i=0;i<9;i++)bwRund(k,.18,.2,0x2f8fd8,0,.5+i*.6,0);const kr=grp(0,4.7,0,k);const t0=new THREE.Mesh(bwGeo('mwKranz',()=>{const q=new THREE.TorusGeometry(1,.18,6,16);q.rotateX(Math.PI/2);return q}),mat(0x3f8a3a));t0.castShadow=true;kr.add(t0);for(let i=0;i<10;i++){const a=i*.628;sph(.13,LLF[i%8],Math.cos(a),.16,Math.sin(a),kr);deStab(kr,[Math.cos(a),-.1,Math.sin(a)],[Math.cos(a)*1.25,-1.9-(i%2)*.4,Math.sin(a)*1.25],.05,LLF[i%8])}mwDreh(kr,t=>{kr.rotation.y=t*.5;kr.position.y=4.7});cone(.7,1.3,0x3f9a3a,0,6.2,0,k,true);R.k(p[0],p[1],.4);for(let i=0;i<30;i++){const r=4.9+(i%10)*.52,u=-11+((i*7)%11)*2.1;if(Math.hypot(r-8.3,u*.13)<.8)continue;if(i%2){I('con',4,r,u,.22,.12,.5,.12,0x3f9a46);I('blm',4,r+.14,u,.42,.08,.1,.08,0xffffff);I('blm',4,r+.2,u,.3,.08,.1,.08,0xffffff)}else blume(4,r,u,.4,0xf27aa0)}}
  /* 6 Juni: Rosenstrauch, Mohn, Erdbeeren mit Kind */
  {const p=P(5,7.8,-7),q=R.P(p[0],p[1]);rosenbusch(q[0],q[1],1.4,0xe0304a);R.k(p[0],p[1],1.1);for(let i=0;i<16;i++)blume(5,5+(i%8)*.62,-12+((i*5)%6)*1.9,.7,0xe0352a);for(let i=0;i<9;i++){const r=8.9+(i%3)*.42,u=-1+Math.floor(i/3)*2.6;I('sph',5,r,u,.14,.24,.16,.24,0x4a9a44);I('con',5,r-.18,u,.1,.1,.18,.1,0xd8202a)}const m0=P(5,9.4,-8.5),m=euFig(m0[0],m0[1],.6,heuteO(9,{s:1,y:.15,korb:1}),g);R.k(m0[0],m0[1],.5);armSchwung(m,'al',1.1,.3,2,0)}
  /* 7 Juli: Planschbecken, Sonnenschirm, Eis */
  {const p=P(6,7.2,5),k=grp(p[0],.15,p[1],g);bwRund(k,1.35,.5,0x2f8fd8,0,.25,0,true);bwRund(k,1.2,.06,MW_NASS,0,.5,0);for(let i=0;i<10;i++){const a=i*.628;sph(.15,LLF[(i*3)%8],Math.cos(a)*1.36,.3,Math.sin(a)*1.36,k,1,1,1)}const m=euFig(0,0,2.4,heuteO(4,{sitzt:1,y:.22,s:1,j:0xec6aa8}),k);armSchwung(m,'ar',1.2,.5,5,0);armSchwung(m,'al',1.2,.5,5,2);R.k(p[0],p[1],1.4);const s=P(6,8.8,9),q=grp(s[0],.15,s[1],g);cyl(.07,3.4,MW_W,0,1.7,0,q,true);for(let i=0;i<8;i++){const f=mesh(bwGeo('mwSchirm',()=>new THREE.ConeGeometry(1,1,3,1,false,0,Math.PI/4)),i%2?0xfaf8f0:0xe0453a,0,3.4,0,1.7,.8,1.7,q,true);f.rotation.y=i*Math.PI/4}R.k(s[0],s[1],.25);const e=P(6,5.3,8),w=grp(e[0],.15,e[1],g);cone(.36,1.2,0xe0a860,0,.75,0,w,true).rotation.x=Math.PI;[[0,1.5,0xf6a0cc],[-.2,1.45,0x8a5a34],[.1,1.85,0xfaf0c8]].forEach((b,i)=>sph(.34,b[2],[-.2,.22,0][i],[1.5,1.5,1.9][i],0,w));cyl(.5,.16,MW_H,0,.08,0,w);R.k(e[0],e[1],.45);for(let i=0;i<14;i++)blume(6,5+(i%7)*.7,-1+((i*5)%6)*2.6,.35,0xfaf8f0)}
  /* 8 August: Sonnenblumen, Kornfeld, Strohballen */
  {for(let i=0;i<9;i++){const p=P(7,8.2+(i%3)*.75,-11+Math.floor(i/3)*5.2),q=R.P(p[0],p[1]);sonnenblume(q[0],q[1],2.4+(i%4)*.25)}const a=P(7,8.9,-6),b=P(7,8.9,0);R.linie(a[0],a[1],b[0],b[1],.5);for(let i=0;i<44;i++)I('con',7,5+(i%6)*.36,-12+((i*5)%11)*1.5,.4,.06,.8+(i%3)*.1,.06,0xe8c050);const p=P(7,7.6,8),k=grp(p[0],.15,p[1],g);k.rotation.y=.6;const c=bwRund(k,.95,1.3,0xe8c850,0,.95,0,true);c.rotation.z=Math.PI/2;[-.4,.4].forEach(x=>{const d=bwRund(k,.97,.06,0xc8a030,x,.95,0);d.rotation.z=Math.PI/2});[-1,1].forEach(s=>{const d=bwRund(k,.5,.02,0xc8a030,s*.66,.95,0);d.rotation.z=Math.PI/2});R.k(p[0],p[1],1.1)}
  /* 9 September: Apfelbaum, Korb, Erntehelferin */
  {const p=P(8,8.7,0),q=R.P(p[0],p[1]);R.i('cyl',p[0],1.2,p[1],.28,2.4,.28,0x6a4a30);R.i('sphT',p[0],3.7,p[1],1.9,1.6,1.9,0x5aa03e);R.i('sphT',p[0]+.5,4.2,p[1]+.4,1.3,1.1,1.3,0x6ab048);for(let i=0;i<14;i++){const a=i*2.4,h=2.7+(i%5)*.45;R.i('sph',p[0]+Math.cos(a)*1.75*Math.sqrt(1-((h-3.7)/2)**2),h,p[1]+Math.sin(a)*1.75*Math.sqrt(1-((h-3.7)/2)**2),.2,.2,.2,0xd8302a)}R.k(p[0],p[1],.5);const k=gr(8,6.4,-7);korbS(k,0,0,0,0xd8302a,1.5);const pk=P(8,6.4,-7);R.k(pk[0],pk[1],.6);const m0=P(8,6.9,5),m=euFig(m0[0],m0[1],zur(8,6.9,5)+Math.PI,heuteO(11,{s:1,y:.15}),g);R.k(m0[0],m0[1],.5);armSchwung(m,'ar',2.5,.3,1.8,0);for(let i=0;i<9;i++)I('sph',8,5.2+(i%5)*.9,-11+(i*5%8)*3,.12,.15,.14,.15,0xd8302a)}
  /* 10 Oktober: Kürbisse, bunter Baum, Drachen am Himmel */
  {[[8.8,-8,1.1],[7.6,-9,.8],[6,-6,.9],[5.2,4,.6]].forEach(q=>{const p=P(9,q[0],q[1]),w=R.P(p[0],p[1]);kuerbis(w[0],w[1],q[2]);R.k(p[0],p[1],q[2]*.6)});const b=P(9,8.4,6);R.i('cyl',b[0],1.2,b[1],.24,2.4,.24,0x6a4a30);[[0,3.4,0,1.5,0xe8862a],[.8,3,.4,1,0xd8452a],[-.7,3.3,-.3,1,0xf2b830],[.1,4.3,.1,1,0xe8a02a]].forEach(q=>R.i('sphT',b[0]+q[0],q[1],b[1]+q[2],q[3],q[3]*.85,q[3],q[4]));R.k(b[0],b[1],.4);for(let i=0;i<26;i++)I('box',9,5+(i%9)*.56,-12+((i*7)%12)*2.1,.03,.16,.03,.12,[0xe8862a,0xd8452a,0xf2b830,0xb8622a][i%4]);
    const m0=P(9,6.2,3),m=euFig(m0[0],m0[1],-1.8,heuteO(2,{s:1,y:.15}),g);m.ar.rotation.x=-2.4;R.k(m0[0],m0[1],.5);const D=[m0[0]-2.6,7.4,m0[1]-.8],d=grp(D[0],D[1],D[2],g);d.rotation.y=.5;llPapier(d,'mwDrach1',[[[0,1.1,0],[-.75,.2,0],[0,.2,.02]],[[0,-1.2,0],[.75,.2,0],[0,.2,.02]]],0xe0453a);llPapier(d,'mwDrach2',[[[0,1.1,0],[.75,.2,0],[0,.2,.02]],[[0,-1.2,0],[-.75,.2,0],[0,.2,.02]]],0xf7cc2e);for(let i=0;i<5;i++)box(.3,.12,.03,LLF[i+2],Math.sin(i*1.4)*.2,-1.5-i*.34,0,d);const a=[m0[0]-.35,3,m0[1]+.2];const s=deStab(g,a,D,.015,0xfaf8f0);s.userData.keep=1;mwDreh(d,t=>{d.rotation.z=Math.sin(t*1.3)*.22})}
  /* 11 November: kahler Baum, Laubhaufen mit Igel, Kind mit Laterne */
  {const p=P(10,8.3,-4),k=grp(p[0],.15,p[1],g);cyl(.2,2.4,0x6a5238,0,1.2,0,k,true);[[1.2,3.8,.3],[-1.1,3.9,-.2],[.2,4.6,-.5],[-.3,4.2,.9],[.7,4.3,-.9]].forEach((q,i)=>{const m=[q[0]*.45,2.9,q[2]*.45];deStab(k,[0,2.2,0],m,.11,0x6a5238);deStab(k,m,q,.07,0x6a5238);deStab(k,m,[q[0]*1.3,q[1]-.6,q[2]+.5],.05,0x6a5238)});box(.18,.03,.14,0xb8622a,1.2,3.65,.3,k);R.k(p[0],p[1],.35);for(let i=0;i<34;i++){const a=i*2.4,q=Math.sqrt(i/34)*.95,c=P(10,6.4,-7);R.i('box',c[0]+Math.cos(a)*q,.3+(.95-q)*.5,c[1]+Math.sin(a)*q,.24,.1,.2,[0xb8622a,0xd8882a,0x9a4a22,0xc8a040][i%4],a)}const c=P(10,6.4,-7);R.k(c[0],c[1],1);const h=igel(g),ih=P(10,5.2,-5);h.position.set(ih[0],.15,ih[1]);h.rotation.y=2.6;h.scale.setScalar(.75);leben(h);
    const m0=P(10,7.4,7),m=euFig(m0[0],m0[1],zur(10,7.4,7),heuteO(7,{s:1,y:.15,j:0x3a5a8a}),g);R.k(m0[0],m0[1],.5);m.ar.rotation.x=-1.4;const l=grp(0,-.8,.05,m.ar);l.rotation.x=1.4;deStab(l,[0,0,0],[0,.35,1],.03,MW_H);const la=grp(0,.35,1,l);cyl(.02,.3,0x3a3a40,0,-.15,0,la);const f=new THREE.Mesh(gSph,new THREE.MeshBasicMaterial({color:0xffd860}));f.position.y=-.6;f.scale.set(.3,.32,.3);la.add(f);[-.3,-.9].forEach(y=>cyl(.2,.06,0xe0453a,0,y,0,la));bewegt(la,t=>{la.rotation.x=Math.sin(t*2)*.2;la.rotation.z=Math.sin(t*1.6)*.15})}
  /* 12 Dezember: geschmückter Tannenbaum, Geschenke, Schneeflocken */
  {const p=P(11,7.8,-2),k=grp(p[0],.15,p[1],g);cyl(.24,.8,0x6a4a30,0,.4,0,k,true);[[1.75,2,1.5],[1.4,1.8,2.6],[1.05,1.6,3.6],[.7,1.4,4.5]].forEach((q,i)=>cone(q[0],q[1],i%2?0x2f7a3a:0x2a6e34,0,q[2],0,k,true));for(let i=0;i<22;i++){const u=i/22,a=i*2.4,y=.95+u*3.5,r=1.62*(1-u)+.2;sph(.13,[0xe0453a,0xf2c230,0x2f8fd8][i%3],Math.cos(a)*r,y,Math.sin(a)*r,k)}const s=grp(0,5.4,0,k);for(let i=0;i<5;i++){const b=cone(.14,.5,0xf7cc2e,0,0,0,s);b.position.set(-Math.sin(i*1.257)*.2,Math.cos(i*1.257)*.2,0);b.rotation.z=i*1.257}R.k(p[0],p[1],1.3);[[5.8,-6,.9,0],[5.6,3,.7,4],[6.6,9,.8,3]].forEach(q=>{const e=P(11,q[0],q[1]),b=grp(e[0],.15,e[1],g),h=q[2];b.rotation.y=q[0];box(h,h*.8,h,LLF[q[3]],0,h*.4,0,b,true);box(h+.02,h*.82,h*.18,0xf7cc2e,0,h*.4,0,b);box(h*.18,h*.82,h+.02,0xf7cc2e,0,h*.4,0,b);[-1,1].forEach(v=>sph(h*.16,0xf7cc2e,v*h*.15,h*.88,0,b,1.2,.7,.6));R.k(e[0],e[1],h*.6)});
    [[11,7.4,3],[0,7.6,-4]].forEach((q,j)=>{const c=P(q[0],q[1],q[2]),f=grp(c[0],0,c[1],g);for(let i=0;i<22;i++)box(.11,.11,.11,0xffffff,-1.9+((i*5)%9)*.46,.6+(i%6)*.95,-1.5+((i*7)%8)*.42,f).rotation.set(i,i,0);mwDreh(f,t=>{f.position.y=.95-(t*.7+j*.4)%.95})})}
  /* Gärtnerin und Kinder in der Mitte und am Rand */
  {const m=euR(R,1.9,CZ+1.9,-.6,3,{schuerze:1});armSchwung(m,'ar',2.1,.25,1.4,0);const k=euR(R,-1.8,CZ+2,2.6,8,{s:1});armSchwung(k,'ar',2.4,.3,2,1)}
  [[-11.2,7.4,1.5],[11.4,7,-1.5+6.283]].forEach((p,i)=>{const q=R.P(p[0],p[1]);llLinealbank(g,p[0]*.82,p[1]*1.02,i?-.75+Math.PI:.75+Math.PI,3);R.kasten(p[0]*.82,p[1]*1.02,3.1,1,i?-.75:.75);euFig(p[0]*.82,p[1]*1.02,i?-.75+Math.PI:.75+Math.PI,heuteO(i?10:15,{sitzt:1,y:.67}),g)});
  {const q=R.P(0,-2);flieger(q[0],q[1],9,12,0,.4,SV[0][0],SV[0][1]);biene(R.P(5,-5)[0],R.P(5,-5)[1],2.5,1.6,1)}
  [[-5.6,11.6],[5.8,11.4],[-12.6,3],[12.7,2.4]].forEach((p,i)=>{const q=R.P(p[0],p[1]);busch(q[0],q[1],.85)});deRand(R,44,12.9,14.2)}

/* ---------- Riesenwaage ---------- */
/* Stoffelefant (schaut nach +z), etwa 3 hoch bei s = 1 */
function mwElefant(par,x,y,z,s,rot){const g=grp(x,y,z,par),E=0x8fa8c4,I=0xf2a8bc;g.scale.setScalar(s);g.rotation.y=rot||0;sph(1.05,E,0,1.55,-.3,g,1,.95,1.2).castShadow=true;[-1,1].forEach(a=>[-.95,.5].forEach(b=>{cyl(.36,1,E,a*.58,.5,b,g,true);cyl(.37,.12,I,a*.58,.06,b,g)}));const k=grp(0,2.25,.95,g);sph(.8,E,0,0,0,k).castShadow=true;[-1,1].forEach(a=>{const o=grp(a*.75,.1,-.15,k);o.rotation.y=-a*.5;sph(.72,E,a*.35,0,0,o,1,1.05,.16);sph(.52,I,a*.37,0,.07,o,1,1.05,.14);sph(.1,0x1a1a1a,a*.32,.18,.71,k);sph(.12,0xf2a0a0,a*.46,-.12,.62,k,1,.7,.5)});[[-.28,.85,.3],[-.62,1.05,.26],[-.92,1.2,.22],[-1.08,1.45,.19],[-1,1.7,.17]].forEach(q=>sph(q[2],E,0,q[0],q[1],k));
  box(.5,.5,.06,0xf7cc2e,.55,1.9,.72,g).rotation.set(-.3,.7,0);const f=grp(-.98,1.6,-.4,g);box(.08,.62,.62,0xe0453a,0,0,0,f);for(let i=0;i<4;i++)box(.1,.1,.04,MW_W,-.02,-.22+i*.15,.31,f);cyl(.05,.8,E,0,1.5,-1.65,g).rotation.x=.5;sph(.12,0x5a7090,0,1.15,-1.85,g);return g}
function mwMaus(par,x,y,z,s,rot,col){const g=grp(x,y,z,par);g.scale.setScalar(s);g.rotation.y=rot||0;sph(.5,col,0,.42,0,g,.85,.8,1.15);sph(.32,col,0,.55,.52,g);[-1,1].forEach(a=>{sph(.2,col,a*.24,.86,.42,g,1,1,.4);sph(.13,0xf2a8bc,a*.24,.86,.49,g,1,1,.3);sph(.05,0x1a1a1a,a*.13,.62,.8,g)});sph(.06,0xe0607a,0,.52,.85,g);deStab(g,[0,.3,-.5],[.35,.2,-1.1],.04,0xf2a8bc);return g}
/* Gewichtsstück: Rauminhalt passt zur Masse (kg), Zahl vorn */
function mwGewicht(par,x,y,z,kg,s,col,rot){const r=s*Math.cbrt(kg),g=grp(x,y,z,par);g.rotation.y=rot||0;bwRund(g,r,r*1.7,col||0xc89a30,0,r*.85,0,true);bwRund(g,r*1.04,r*.14,dk(col||0xc89a30,.8),0,r*.07,0);bwRund(g,r*.3,r*.4,col||0xc89a30,0,r*1.85,0);sph(r*.46,col||0xc89a30,0,r*2.2,0,g,1,.7,1).castShadow=true;llWort(g,String(kg),0,r*.75,r*.98,r*.78,r*.1,MW_D,0,.11);llWort(g,'kg',0,r*.34,r*.98,r*.5,r*.1,MW_D,0,.1);return r}
function ortRiesenwaage(){const R=rahmen('Riesenwaage'),g=R.g;
  R.sch(0,0,12.9,0x8ec460,.04);R.sch(0,-1.4,9.6,0xe6dcc6,.08);for(let i=0;i<44;i++){const a=i*2.4,q=Math.sqrt(i/44)*9;R.i('box',Math.cos(a)*q,.1,-1.4+Math.sin(a)*q,1.1,.04,1.1,[0xd4c6a8,0xf2ead8,0xcfe0e8][i%3],a)}
  /* große Balkenwaage */
  const X=5.1,Y=7.8;{const w=grp(0,0,-5.2,g),B=0x2f6a9a;bwRund(w,2,.5,dk(B,.8),0,.25,0,true);bwRund(w,1.5,.4,B,0,.65,0,true);bwRund(w,.5,6.6,B,0,4,0,true);[1.4,4,6.6].forEach(y=>bwRund(w,.66,.26,MW_GOLD,0,y,0,true));bwRund(w,.36,.9,B,0,7.6,0);sph(.5,MW_GOLD,0,8.5,0,w).castShadow=true;
    /* Skala hinter der Zunge: gerade heißt gleich schwer */
    const sk=grp(0,Y,.62,w);for(let i=-5;i<=5;i++){const a=i*.09;box(i?.05:.1,i?.26:.5,.06,i?MW_W:0xe0453a,Math.sin(a)*2.7,-Math.cos(a)*2.7,0,sk).rotation.z=a}const pl=grp(0,-2.7,-.1,sk);box(3.2,.9,.1,0x3a4048,0,.02,0,pl,true);
    const W=t=>.15*Math.sin(t*.55)+.02*Math.sin(t*1.7);const b=grp(0,Y,0,w);box(2*X+.4,.5,.44,MW_GOLD,0,0,0,b,true);[-1,1].forEach(s=>{box(2.4,.3,.5,dk(MW_GOLD,1.12),s*1.4,.3,0,b);sph(.34,MW_GOLD,s*X,0,0,b)});mwScheibe(b,.7,.6,B,0,0,.05,true);box(.14,2.3,.1,0xe0453a,0,-1.3,.8,b);mwDreh(b,t=>{b.rotation.z=W(t)});
    [-1,1].forEach(s=>{const p=grp(s*X,Y,0,w);for(let i=0;i<4;i++){const a=i*1.5708+.785;deStab(p,[0,-.1,0],[Math.cos(a)*1.95,-4.6,Math.sin(a)*1.95],.045,MW_CHROM)}bwRund(p,2.15,.2,MW_GOLD,0,-4.7,0,true);bwRund(p,1.5,.2,dk(MW_GOLD,.85),0,-4.86,0);const r=new THREE.Mesh(bwGeo('mwRand',()=>{const q=new THREE.TorusGeometry(1,.05,5,24);q.rotateX(Math.PI/2);return q}),mat(dk(MW_GOLD,1.15)));r.position.y=-4.55;r.scale.setScalar(2.13);p.add(r);
      if(s<0)mwElefant(p,0,-4.6,-.1,.98,.35);else{let n=0;[[7,1.35,0],[5,.75,.62],[2,.3,1.2]].forEach((q,j)=>{for(let i=0;i<q[0];i++){const a=i/q[0]*6.283+j*.5;mwMaus(p,Math.cos(a)*q[1],-4.6+q[2],Math.sin(a)*q[1],.82,-a+1.57,[0xb8b4b0,0xe8dcc8,0x9a8a7a,0xd8c0d0][n++%4])}})}
      mwDreh(p,t=>{const a=W(t);p.position.set(s*X*Math.cos(a),Y+s*X*Math.sin(a),0)});const q=s*X;R.k(q,-5.2,2.2)});R.k(0,-5.2,2)}
  /* Küchenwaage: jeder Riesenapfel wiegt 1 kg, der Zeiger zeigt die Summe */
  {const C=[8.2,1.2],w=grp(C[0],0,C[1],g),F=0xe0453a;w.rotation.y=-.75;box(3.6,.4,2.4,dk(F,.8),0,.2,0,w,true);box(3.2,2.8,2,F,0,1.7,0,w,true);box(2.6,.3,1.7,dk(F,.85),0,3.2,0,w,true);mwScheibe(w,1.26,.14,MW_CHROM,0,1.75,1.02);mwScheibe(w,1.16,.08,MW_W,0,1.75,1.08);const b=grp(0,1.75,1.13,w);for(let i=0;i<6;i++){const a=i*Math.PI/3;llZeichen(b,String(i),Math.sin(a)*.8,Math.cos(a)*.8-.17,0,.34,.04,MW_D,0,.11)}for(let i=0;i<30;i++){const a=i*Math.PI/15;box(i%5?.02:.045,i%5?.08:.13,.03,MW_D,Math.sin(a)*1.06,Math.cos(a)*1.06,0,b).rotation.z=-a}llWort(b,'kg',0,.24,0,.24,.04,MW_D);
    const z=grp(0,0,.06,b);box(.07,.75,.05,0x2f8fd8,0,.3,0,z);mwScheibe(z,.1,.08,0x2f8fd8,0,0,0);const sch=grp(0,3.5,0,w);cyl(.3,.5,MW_CHROM,0,-.1,0,sch);bwRund(sch,1.9,.16,MW_CHROM,0,.18,0,true);{const r=new THREE.Mesh(bwGeo('mwRand2',()=>{const q=new THREE.CylinderGeometry(1.12,1,1,22,1,true);return q}),new THREE.MeshLambertMaterial({color:MW_CHROM,side:THREE.DoubleSide}));r.position.y=.42;r.scale.set(1.9,.5,1.9);sch.add(r)}
    const A=[[-.85,.3],[.85,.35],[0,-.75]].map((p,i)=>{const a=grp(p[0],0,p[1],sch);sph(.8,[0xd8302a,0x9ac83a,0xe0a030][i],0,.75,0,a,1,.92,1).castShadow=true;cyl(.05,.4,0x5a3a22,0,1.6,0,a);sph(.2,0x4a9a3a,.22,1.65,0,a,1.2,.3,.6);vmVerschm(a);a.userData.keep=1;return a});vmVerschm(sch);
    bewegt(sch,t=>{const p=t%16;let m=0;A.forEach((a,i)=>{const k=mwL(p,1+i*2,1.8+i*2)-mwL(p,11+i*1.2,11.8+i*1.2);a.position.y=.26+(1-k*k)*4.5;a.scale.setScalar(Math.max(.001,Math.min(1,k*3)));m+=mwW(p,1.75+i*2,2.1+i*2)-mwW(p,11+i*1.2,11.25+i*1.2)});sch.position.y=3.56-m*.06;z.rotation.z=-m*Math.PI/3});mwFrei(z);R.kasten(C[0],C[1],3.8,2.6,-.75);
    const h=deHinten(w,0,-1.02);for(let i=0;i<6;i++)box(2.2,.12,.06,dk(F,.75),0,.9+i*.3,0,h)}
  {const m=euR(R,5.6,3.8,2,2,{s:1});armSchwung(m,'ar',2.3,.3,1.6,0);const v=euR(R,10.6,4,-2.5,9,{schuerze:1});armSchwung(v,'ar',2,.25,1.4,1)}
  /* Gewichte der Größe nach */
  {const q=grp(-8.6,0,.2,g);q.rotation.y=.85;box(6.8,.3,2.2,MW_H,.2,.15,0,q,true);let x=-2.5;[[1,0xc89a30],[2,0xb8bec6],[5,0xc89a30],[10,0xb8bec6]].forEach((m,i)=>{const r=.5*Math.cbrt(m[0]);x+=r;mwGewicht(q,x,.3,0,m[0],.5,m[1]);x+=r+.24});R.kasten(-8.5,.1,6.9,2.2,.85)}
  /* Tischwaage im Gleichgewicht: 2 kg gegen 1 kg und 1 kg */
  {const C=[-6.2,6.4],q=grp(C[0],0,C[1],g);q.rotation.y=.5;tischL(q,0,0,4.2,1.7,0xc89a6a,0);const w=grp(0,1.02,0,q),B=0x3fae55;box(1.6,.14,.9,B,0,.07,0,w,true);cyl(.1,1.5,B,0,.8,0,w,true);box(2.9,.12,.14,MW_GOLD,0,1.5,0,w,true);sph(.14,MW_GOLD,0,1.6,0,w);[-1,1].forEach(s=>{[-.5,.5].forEach(d=>[-.4,.4].forEach(e=>deStab(w,[s*1.4,1.5,0],[s*1.4+d,.5,e],.018,MW_CHROM)));bwRund(w,.74,.07,MW_GOLD,s*1.4,.48,0,true)});mwGewicht(w,-1.4,.52,0,2,.3,0xb8bec6);mwGewicht(w,1.05,.52,.05,1,.3,0xc89a30);mwGewicht(w,1.75,.52,.05,1,.3,0xc89a30);R.kasten(C[0],C[1],4.3,1.8,.5);
    const a=euR(R,-7.5,4.7,.5,4,{s:1}),b=euR(R,-5.6,3.8,.5,7,{s:1});armSchwung(a,'ar',1.3,.3,2,0);armSchwung(b,'al',1.5,.25,1.7,1)}
  /* Federwaage: Kartoffelsack wippt am Haken */
  {const C=[9,-5.4],w=grp(C[0],0,C[1],g);w.rotation.y=-.8;box(3.4,.3,2,MW_H,0,.15,0,w,true);box(.34,6.4,.34,MW_H,-1.3,3.3,0,w,true);box(3.2,.34,.34,MW_H,.1,6.4,0,w,true);deStab(w,[-1.3,5.2,0],[-.2,6.4,0],.12,MW_H);box(1,3,.08,MW_W,.6,4.4,-.5,w,true);deStab(w,[.6,6.4,-.1],[.6,5.9,-.5],.06,MW_H);for(let i=0;i<=20;i++)box(i%5?.25:.45,.035,.05,MW_D,.3-(i%5?.1:0),5.6-i*.12,-.45,w);
    const F=grp(.6,6.2,0,w);for(let i=0;i<9;i++){const r=new THREE.Mesh(bwGeo('mwFeder',()=>{const q=new THREE.TorusGeometry(1,.14,5,12);q.rotateX(Math.PI/2);return q}),mat(MW_CHROM));r.scale.setScalar(.26);r.position.y=-.1-i*.11;F.add(r)}const S=grp(.6,0,0,w);cyl(.04,.7,MW_CHROM,0,.1,0,S);box(.6,.08,.08,0xe0453a,-.1,.45,-.3,S);sph(.85,0xc8a86a,0,-1.1,0,S,1,1.15,.9).castShadow=true;cyl(.26,.4,0xc8a86a,0,-.2,0,S);cyl(.3,.1,0x8a6a3a,0,-.25,0,S);for(let i=0;i<5;i++)sph(.2,0xd8b070,-.3+i*.15,-.05+(i%2)*.1,.1,S);const y0=4.35;mwDreh(F,t=>{const y=Math.sin(t*2.1)*.35;F.scale.y=(6.2-(y0+y+.45))/1.0});mwDreh(S,t=>{S.position.y=y0+Math.sin(t*2.1)*.35});R.kasten(C[0],C[1],3.5,2.1,-.8)}
  /* Obst und Gemüse in Kisten, Melone, Säcke, Stoffkorb mit Mäusen */
  [[-9.6,-5.2,.8,0xd8302a,.24],[-8.2,-7,.5,0xf2902a,.24],[-10.2,-3.4,1,0x7a55c8,.18]].forEach((p,n)=>{const k=grp(p[0],0,p[1],g);k.rotation.y=p[2];box(2,.12,1.3,MW_H,0,.1,0,k);[-1,1].forEach(s=>{box(2,.7,.1,MW_H,0,.4,s*.62,k,true);box(.1,.7,1.3,MW_H,s*.98,.4,0,k,true);box(2.04,.08,.14,dk(MW_H,.8),0,.45,s*.62,k)});for(let i=0;i<15;i++)R.i('sph',p[0]+(-.75+(i%5)*.37)*Math.cos(p[2])+(-.35+Math.floor(i/5)*.35)*Math.sin(p[2]),.75,p[1]-(-.75+(i%5)*.37)*Math.sin(p[2])+(-.35+Math.floor(i/5)*.35)*Math.cos(p[2]),p[4],p[4],p[4],p[3]);R.kasten(p[0],p[1],2.1,1.4,p[2])});
  {const m=grp(-3.4,0,-9.6,g);sph(1,0x3f9a46,0,.8,0,m,1.25,.85,.95).castShadow=true;for(let i=0;i<5;i++){const a=-.8+i*.4;sph(1.01,0x2a6e34,0,.8,Math.sin(a)*.0,m,1.25*Math.cos(a),.86,.06+.0*i).position.z=Math.sin(a)*.8;}R.k(-3.4,-9.6,1.1);const q=R.P(-1,-10.6);kuerbis(q[0],q[1],1.2);R.k(-1,-10.6,.8);wkSack(g,2.2,-10,0xd8c098,1.4,.3);R.k(2.2,-10,.8);wkSack(g,3.6,-9.4,0xc8a86a,1.2,1);R.k(3.6,-9.4,.7);korbS(g,4.2,0,1.2-3.2,null,2);for(let i=0;i<3;i++)mwMaus(g,3.95+i*.25,.65,-2-.2+(i%2)*.35,.55,i,[0xb8b4b0,0xe8dcc8,0x9a8a7a][i]);R.k(4.2,-2,.9)}
  /* Kind trägt eine Stoffmaus, Kind vergleicht Ball und Feder, Händler, Mutter mit Kind schaut */
  {const l=euLaeufer(R,[[3.2,-.4],[3.4,2.4],[.6,4.4],[-2.8,3.4],[-3,.2],[0,-1.4]],1.8,0,heuteO(5,{s:1}));l.ar.rotation.x=-1.2;l.al.rotation.x=-1.2;const p=grp(.47,-.85,.1,l.al);mwMaus(p,0,-.1,.1,.55,0,0xb8b4b0);
    const v=euR(R,5.4,7.6,-2.5,12,{s:1});v.al.rotation.set(-1.3,0,-.3);v.ar.rotation.set(-1.3,0,.3);sph(.26,0xe0453a,0,-.98,.1,v.al);const f=grp(0,-.95,.1,v.ar);sph(.1,MW_W,0,.1,.1,f,.5,4,1.6);armSchwung(v,'ar',1.35,.12,1.5,0);armSchwung(v,'al',1.2,.12,1.5,3.14);
    const h=euR(R,-7,-4.4,.6,10,{schuerze:1,bart:1,bartf:0x8a6a4a});armSchwung(h,'ar',1.9,.3,1.5,2)}
  {const q=R.P(8.6,7.6);llLinealbank(g,8.8,7.4,-2.4,3);R.kasten(8.8,7.4,3.1,1,-2.4);euFig(8.6,7.3,-2.4,heuteO(13,{sitzt:1,y:.67}),g)}
  {const q=R.P(0,0);flieger(q[0],q[1],9,12,0,.4,SV[4][0],SV[4][1]);falter(R.P(-8,5)[0],R.P(-8,5)[1],2.4,2,0,0xec6aa8)}
  [[11.2,-1.6,1,.8],[-11.8,-1,2,.75],[6,-10.4,3,.85],[-6.2,-10.4,0,.9]].forEach(p=>{const q=R.P(p[0],p[1]);llFormbaum(q[0],q[1],p[2],p[3])});[[-11,5.6],[11.6,4.6],[-4.4,11],[4.6,11]].forEach(p=>{const q=R.P(p[0],p[1]);rosenbusch(q[0],q[1],.9);R.k(p[0],p[1],.7)});deRand(R,40,11.8,13.2)}
/* Teilgruppe eines bewegten Teils: verschmelzen, aber einzeln lassen */
function mwFrei(g){vmVerschm(g);g.userData.keep=1;return g}

/* ---------- Weitsprung-Bahn mit Maßband: 1 Meter = 1,85 Einheiten (Kind 1,40 m) ---------- */
const MW_M=1.85;
function ortWeitsprung(){const R=rahmen('Weitsprung-Bahn mit Maßband'),g=R.g,Z=-3,X0=2.4,RB=0xc8583a;
  R.sch(0,0,13.9,0x84c058,.04);for(let i=0;i<7;i++){const x=-11.4+i*3.8,h=2*Math.sqrt(Math.max(0,185-Math.max(Math.abs(x-1.9),Math.abs(x+1.9))**2));const k=i===3?h/2+1:h;box(1.9,.03,k,0x96cc66,x,.06,-(h-k)/2,g)}
  /* Anlaufbahn */
  box(15,.1,2.2,RB,X0-.1-7.5,.1,Z,g);[-1,1].forEach(s=>box(15,.03,.12,MW_W,X0-7.6,.16,Z+s*1.02,g));for(let i=0;i<20;i++)R.i('box',-12.2+i*.72,.16,Z-.8+((i*7)%5)*.4,.3,.02,.06,0xe07a58);box(.42,.04,2.1,MW_W,X0-.21,.17,Z,g);box(.08,.05,2.1,0xe0453a,X0+.04,.17,Z,g);[0,1,2].forEach(i=>{const a=box(.9,.02,.16,MW_W,-9+i*3.6,.17,Z,g)});
  /* Sandgrube */
  const L=9.9,C=X0+.3+L/2;box(L,.12,3.8,0xf0d698,C,.1,Z,g);[[C,Z-2.05,L+.6,.3],[C,Z+2.05,L+.6,.3],[C+L/2+.15,Z,.3,4]].forEach(p=>box(p[2],.3,p[3],0xfaf8f0,p[0],.15,p[1],g,true));for(let i=0;i<46;i++)R.i('sph',X0+.8+((i*37)%91)/10.2,.17,Z-1.6+((i*17)%32)/10,.34,.05,.2,i%2?0xe4c684:0xf8e4b0,i);
  /* Abdruck bei 3 m */
  const LX=X0+3*MW_M;[-.22,.22].forEach(z=>box(.5,.02,.2,0xc8a45e,LX+.2,.2,Z+z,g));
  /* Riesen-Maßband: Strich alle 10 cm, Zahlen in Metern, aus dem Gehäuse gezogen */
  {const zb=Z+2.95,b=grp(0,0,zb,g);box(5.4*MW_M,.1,1.3,0xf7cc2e,X0+2.7*MW_M-.1,.14,0,b,true);for(let i=0;i<=52;i++){const m=i%10===0,h=i%5===0;box(m?.07:.04,.02,m?.62:h?.46:.28,MW_D,X0+i*MW_M/10,.2,-.63+(m?.31:h?.23:.14),b)}for(let i=0;i<=5;i++){llFlach(b,String(i),X0+i*MW_M+(i?0:.2),.205,.32,.56,i?0xc8302a:MW_D,0,.1)}box(.12,.5,1.3,MW_CHROM,X0-.16,.25,0,b,true);
    const k=grp(X0+5.4*MW_M+.3,0,0,b);const c=bwRund(k,1.5,1.5,0x2f8fd8,0,1.5,0,true);c.rotation.x=Math.PI/2;[-1,1].forEach(s=>{const q=grp(0,1.5,s*.76,k);if(s<0)q.rotation.y=Math.PI;mwScheibe(q,1.1,.08,0xf7cc2e,0,0,0);mwScheibe(q,.4,.14,MW_D,0,0,.02);llZeichen(q,'m',0,.45,.05,.8,.04,MW_D,0,.1)});box(1.2,.5,1.4,0x2f8fd8,-.8,.28,0,k,true);
    const ku=grp(0,1.5,.9,k);box(1.2,.16,.1,MW_CHROM,.5,0,0,ku);cyl(.12,.4,0xe0453a,1,0,.2,ku).rotation.x=Math.PI/2;mwDreh(ku,t=>{ku.rotation.z=Math.sin(t*.6)*2.4});R.k(X0+5.4*MW_M+.3,zb,1.5)}
  /* Fähnchen beim Abdruck */
  {const f=grp(LX,0,Z+2.2,g);cyl(.04,1.6,MW_W,0,.9,0,f);llPapier(f,'mwFahn',[[[0,1.7,0],[0,1.1,0],[.8,1.4,0]]],0xe0453a)}
  /* springendes Kind: Anlauf, Absprung am Balken, Landung bei 3 m, zurück hinter der Bahn */
  {const w=grp(0,0,0,g),m=euFig(0,0,0,heuteO(5,{s:1,j:0x2f8fd8,h:0xf7cc2e}),w);const lauf=[[LX+.3,Z],[10.2,Z-3.6],[-11,Z-3.6],[-12,Z]],S=[0];for(let i=1;i<4;i++)S.push(S[i-1]+Math.hypot(lauf[i][0]-lauf[i-1][0],lauf[i][1]-lauf[i-1][1]));
    bewegt(w,t=>{const p=t%15;let x,z=Z,y=.15,r=Math.PI/2,b=0,v=0,a=0;if(p<3.4){const u=p/3.4;x=-12+(X0-.3+12)*(u*u*.3+u*.7);v=Math.sin(p*13)*.95;b=v;a=-v}else if(p<4.4){const u=p-3.4;x=X0-.3+(LX+.2-X0+.3)*u;y=.15+Math.sin(u*Math.PI)*1.5;b=-1.1*u-.3;v=-1.1*u+.5*(1-u);a=-2.6+u*1.4;m.bl.rotation.x=b;m.br.rotation.x=v}else if(p<6.6){x=LX+.2;y=.15;a=p<5?-1:-2.7}else{const q=(p-6.6)/8.2*S[3];let i=0;while(i<2&&q>S[i+1])i++;const f=Math.min(1,(q-S[i])/(S[i+1]-S[i]));x=lauf[i][0]+(lauf[i+1][0]-lauf[i][0])*f;z=lauf[i][1]+(lauf[i+1][1]-lauf[i][1])*f;r=Math.atan2(lauf[i+1][0]-lauf[i][0],lauf[i+1][1]-lauf[i][1]);y=.05;v=Math.sin(p*9)*.7;b=v;a=-v}
      w.position.set(x,y,z);w.rotation.y=r;if(p<3.4||p>=6.6){m.bl.rotation.x=b;m.br.rotation.x=-v;m.al.rotation.x=a;m.ar.rotation.x=-a}else if(p<4.4){m.al.rotation.x=a;m.ar.rotation.x=a}else{m.bl.rotation.x=0;m.br.rotation.x=0;m.al.rotation.x=a;m.ar.rotation.x=a}})}
  /* Kampfrichterin mit weißer Fahne, Messhelfer, Sandrecher */
  {const k=euR(R,X0-.9,Z+2.5,2.6,1,{j:0xfaf8f0,h:0x2a3a5a});const f=grp(0,-.8,.05,k.ar);cyl(.03,1.2,MW_H,0,-.4,0,f);box(.04,.5,.7,0xffffff,0,-.75,.36,f);armSchwung(k,'ar',2.2,.5,1.3,0);const b=grp(0,-.75,.2,k.al);box(.5,.04,.6,MW_H,0,0,0,b);k.al.rotation.x=-1;
   const h=euR(R,LX-.4,Z-3.1+.5,.1,3,{});h.ar.rotation.x=-1;const r=euR(R,12.2,-5.5,-.9,6,{});const q=grp(0,-.8,.1,r.ar);deStab(q,[0,.5,-.3],[0,-.6,1.5],.04,MW_H);box(.9,.06,.08,MW_H,0,-.62,1.5,q);for(let i=0;i<6;i++)box(.04,.2,.04,0x7a848e,-.38+i*.15,-.72,1.5,q);armSchwung(r,'ar',.7,.2,2,0)}
  /* Messlatte: Kind wird gemessen; Schieber senkt sich auf den Kopf (1,40 m) */
  {const q=grp(-8.2,0,4.2,g);q.rotation.y=.55;box(3,.16,1.8,MW_H,0,.08,.3,q,true);box(2.6,4.3,.16,0xfdf8e8,0,2.3,-.3,q,true);[-1,1].forEach(s=>box(.12,4.3,.22,0x3fae55,s*1.3,2.3,-.3,q,true));for(let i=0;i<=20;i++){const l=i%10===0?.6:i%5===0?.45:.25;box(l,.04,.04,MW_D,1.2-l/2,.16+i*MW_M/10,-.2,q)}[[50,5],[100,10],[150,15],[200,20]].forEach(n=>llWort(q,String(n[0]),.34,.16+n[1]*MW_M/10-.17,-.2,.36,.04,[0x2f8fd8,0xe0453a,0x2f8fd8,0xe0453a][n[1]/5-1],0,.1));
    const h=deHinten(q,0,-.4);[['haus',1.4],['katze',3.2]].forEach(a=>{const b=grp(0,a[1],.03,h);b.scale.setScalar(.75);anStrich(b,[[-.02,0],[.02,0]],.01,MW_D);box(2.6,1.6,.02,a[0]==='haus'?0x2f5a48:0x3a6a8a,0,0,0,b);const c=grp(0,0,.04,b);AN_BILD[a[0]](c,.09)});
    const m=euFig(-.72,.3,0,heuteO(9,{s:1,y:.16}),q);const s=grp(0,0,0,q);box(2.2,.1,.2,0xe0453a,.05,0,-.14,s);box(1.1,.1,1,0xe0453a,-.68,0,.3,s,true);box(.3,.3,.14,0xe0453a,1.3,0,-.16,s);const z0=.16+1.4*MW_M;mwDreh(s,t=>{s.position.y=z0+.06+.8*mwW(Math.sin(t*.7),0,.8)});R.kasten(-8.05,4.45,3.1,1.9,.55);const a=euR(R,-5.6,3.6,-1.5,10,{});armSchwung(a,'ar',2.1,.25,1.4,0);euR(R,-9.6,7,2.9,12,{s:1})}
  /* Riesen-Zollstock: fünf Glieder zu 20 cm (je 20 Striche), klappt auf und zu */
  {const n=5,l=3.7,z=grp(0,.35,-10.4,g),G=[];for(let i=0;i<n;i++){const k=grp(0,0,(i%2)*.16,z);box(l+.5,.62,.14,i%2?0xfaf8f0:0xf7cc2e,0,0,0,k,true);for(let j=0;j<=20;j++){const x=-l/2+j*l/20;[-1,1].forEach(s=>box(.035,j%10===0?.4:j%5===0?.28:.16,.02,MW_D,x,.31-(j%10===0?.2:j%5===0?.14:.08),s*.08,k))}llWort(k,String(i*20+10),0,-.28,.08,.4,.03,0xe0453a,0,.1);const h=grp(0,0,-.08,k);h.rotation.y=Math.PI;[-1,1].forEach(s=>{mwScheibe(k,.18,.2,MW_CHROM,s*l/2,0,0)});G.push(k)}
    G.forEach((k,i)=>mwDreh(k,t=>{const a=.72+.2*Math.sin(t*.5),c=Math.cos(a)*l;k.position.set((i-2)*c,Math.sin(a)*l/2+.3,(i%2)*.16);k.rotation.z=i%2?-a:a}));R.kasten(0,-10.4,14,.9,0)}
  /* Zuschauende auf Linealbänken, Messrad-Runde, Schubkarre, Hütchen, Eimer */
  [[5.6,3.2,Math.PI,2]].forEach(p=>{llLinealbank(g,p[0],p[1],p[2],4.6);R.kasten(p[0],p[1],4.7,1,0);[-1.4,0,1.4].forEach((x,i)=>{const m=euFig(p[0]+x,p[1],p[2],heuteO(p[3]+i*3,{sitzt:1,y:.67,s:i===1?1.3:1}),g);if(i!==1)armSchwung(m,'ar',2.6,.35,5,i)})});
  {const w=grp(0,0,0,g),m=euFig(0,0,Math.PI/2,heuteO(7,{s:1}),w),B=bahn([[6.2,5.9],[9.8,5.6],[10.4,7.6],[8.8,10.2],[6,10.2]]);m.ar.rotation.x=-.9;m.al.rotation.x=-.9;const r=grp(1.5,.5,0,w);mwReif(r,.46,.07,0xe0453a,0,0,0);for(let i=0;i<4;i++)box(.9,.05,.05,MW_CHROM,0,0,0,r).rotation.z=i*.785;vmVerschm(r);r.userData.keep=1;deStab(w,[1.5,.5,0],[.65,1.1,0],.05,0xf7cc2e);box(.06,.06,.7,MW_D,.62,1.12,0,w);bewegt(w,t=>{const s=t*1.9,p=B.at(s);w.position.set(p[0],0,p[1]);w.rotation.y=Math.atan2(-p[3],p[2]);r.rotation.z=-s/.5;const q=Math.sin(s*3.2)*.5;m.bl.rotation.x=q;m.br.rotation.x=-q})}
  [[7.6,7.2],[7.2,8.4],[8.4,8]].forEach((p,i)=>{const k=grp(p[0],0,p[1],g);box(.8,.08,.8,0xf2902a,0,.04,0,k);cone(.3,1,0xf2902a,0,.55,0,k,true);cyl(.2,.14,MW_W,0,.5,0,k);R.k(p[0],p[1],.4)});
  {const k=grp(12,0,4.2,g);k.rotation.y=2.2;box(1.5,.5,1,0x2f8fd8,0,.8,0,k,true);sph(.6,0xf0d698,0,1.05,0,k,1.1,.5,.75);[-1,1].forEach(s=>{deStab(k,[-.6,.7,s*.4],[-1.9,.9,s*.45],.05,MW_H);deStab(k,[-.5,.6,s*.4],[-.7,0,s*.4],.05,0x3a4048)});const r=cyl(.36,.16,0x2a2a2e,.95,.36,0,k);r.rotation.x=Math.PI/2;R.k(12,4.2,1.1)}
  /* Platz aus Quadraten: jedes ist genau 1 Meter lang und 1 Meter breit */
  for(let i=0;i<9;i++)for(let j=0;j<4;j++){const x=-7.2+i*MW_M,z=2.1+j*MW_M;if(i<2&&j>0||j===3&&(i<3||i>5))continue;box(MW_M-.06,.05,MW_M-.06,(i+j)%2?0xe8a07a:0xf4d8b4,x,.09,z,g)}
  /* Siegertreppchen: Stufen 1, 2, 3 */
  {const q=grp(-5.2,0,9.2,g);q.rotation.y=.4;[[0,1.5,'1',0xf2c230,6],[-1.5,1,'2',0xc4ccd4,3],[1.5,.6,'3',0xc88a4a,15]].forEach((p,i)=>{box(1.46,p[1],1.5,p[3],p[0],p[1]/2,0,q,true);box(1.5,.1,1.54,MW_W,p[0],p[1]-.04,0,q);llZeichen(q,p[2],p[0],p[1]/2-Math.min(.36,p[1]*.36),.77,Math.min(.72,p[1]*.72),.05,MW_D,0,.1);llZeichen(deHinten(q,0,0),p[2],-p[0],p[1]/2-Math.min(.36,p[1]*.36),.77,Math.min(.72,p[1]*.72),.05,MW_D,0,.1);const m=euFig(p[0],0,0,heuteO(p[4],{s:1,y:p[1]}),q);const k=grp(0,0,0,m.g);mwScheibe(k,.15,.05,p[3],0,1.15,.2);if(i<2)armSchwung(m,'ar',2.7,.3,4+i,i)});R.kasten(-5.2,9.2,4.6,1.6,.4)}
  /* Ergebnistafel: drei Sprünge als Balken, 2 m, 3 m und 1 m */
  {const q=grp(-6.4,0,-8.6,g);q.rotation.y=.3;[-2.1,2.1].forEach(x=>box(.18,4.2,.18,MW_H,x,2.1,0,q,true));box(4.6,2.9,.14,0x2f5a48,0,2.8,0,q,true);box(4.8,.16,.3,MW_H,0,4.3,0,q);box(4.8,.16,.3,MW_H,0,1.3,0,q);[[2,0xf7cc2e],[3,0xec6aa8],[1,0x58b4ee]].forEach((b,i)=>{const y=3.7-i*.85;box(b[0]*.95,.5,.06,b[1],-2+b[0]*.475,y,.1,q);llWort(q,b[0]+' m',-2+b[0]*.95+.42,y-.22,.1,.46,.04,MW_W,0,.1)});for(let i=0;i<4;i++)box(.03,2.5,.02,0x9ac0ac,-2+i*.95,2.8,.085,q);const h=deHinten(q,0,-.1);for(let i=0;i<3;i++)box(4.4,.14,.06,MW_H,0,1.9+i*.9,0,h);R.kasten(-6.4,-8.6,4.8,.5,.3)}
  /* Wimpel hinter der Anlaufbahn, Hürden, Wasserkiste */
  [-9.4,-6.6,-3.8].forEach((x,i)=>{const p=R.P(x,-4.9);llWimpel(p[0],p[1],LLF[i*2],3)});{const k=grp(4.2,0,8.4,g);k.rotation.y=1.2;[-.8,.8].forEach(x=>{box(.1,1.3,.1,MW_W,x,.65,0,k);box(.1,.1,.8,MW_W,x,.05,.3,k)});for(let j=0;j<5;j++)box(.36,.3,.12,j%2?MW_W:0xe0453a,-.72+j*.36,1.2,0,k,true);R.kasten(4.2,8.4,1.9,.6,1.2)}
  /* Siegerbild: drei Stifte der Länge nach mit Lineal daneben */
  {const k=grp(-10.6,0,-.2,g);k.rotation.y=.9;box(4,.2,1.2,0x9a6a3a,0,.1,0,k,true);[[2,0xe0453a],[3,0x2f8fd8],[4,0x3fae55]].forEach((p,i)=>llStift(k,-.6+i*.85,.1,p[0],.28,p[1],{y:.2}));box(.6,4.4,.12,0xf7cc2e,-1.5,2.4,0,k,true);for(let i=0;i<=8;i++)box(i%2?.2:.34,.04,.03,MW_D,-1.22-(i%2?.1:.17)+.0,.2+i*.5,.07,k);[1,2,3,4].forEach(i=>llZeichen(k,String(i),-1.64,.2+i-.16,.06,.32,.03,MW_D,0,.11));R.kasten(-10.6,-.2,4.1,1.3,.9)}
  {const q=R.P(0,-3);flieger(q[0],q[1],10,12,1,.4,SV[2][0],SV[2][1]);falter(R.P(-9,8)[0],R.P(-9,8)[1],2.4,1.8,0,0xf6d030)}
  [[-10,-9.7,0,.85],[8.8,-9.4,2,.85],[-10.6,8,3,.8]].forEach(p=>{const q=R.P(p[0],p[1]);llFormbaum(q[0],q[1],p[2],p[3])});[[-9.2,10],[4.2,12.2],[11.8,8.6]].forEach(p=>{const q=R.P(p[0],p[1]);busch(q[0],q[1],.85)});deRand(R,44,12.7,14.2,(x,z)=>Math.abs(z+3)<3)}

/* ---------- Liter-Brunnen ---------- */
/* ein halb: Eins, Bruchstrich, Zwei */
function mwHalb(par,x,y,z,h,col){llZeichen(par,'1',x-.02*h,y+h*.54,z,h*.46,.04,col,0,.1);box(h*.42,h*.06,.04,col,x,y+h*.48,z,par).userData.zeichen=1;llZeichen(par,'2',x,y,z,h*.42,.04,col,0,.1)}
/* Messbecher mit V Litern; Form immer gleich, Rauminhalt passt (k = Radius bei 1 Liter, Höhe 2,8 k); gibt Füllfunktion f(Liter) und Maße zurück */
function mwBecher(par,x,y,z,V,k,rot,o){o=o||{};const s=k*Math.cbrt(V),H=2.8*s,g=grp(x,y,z,par);g.rotation.y=rot||0;bwRund(g,s*1.04,.1*s,0x7ab8dc,0,.05*s,0);const u=.1*s,w=grp(0,u,0,g);mesh(bwGeo('mwWas',()=>{const c=new THREE.CylinderGeometry(1,1,1,20);c.translate(0,.5,0);return c}),o.farbe||MW_NASS,0,0,0,s*.95,1,s*.95,w);w.userData.keep=1;w.scale.y=.001;
  mwGlas(bwGeo('mwRohr',()=>new THREE.CylinderGeometry(1,1,1,20,1,true)),0,u+H*.54,0,s,H*1.08,s,g);const re=new THREE.Mesh(bwGeo('mwRand',()=>{const q=new THREE.TorusGeometry(1,.05,5,24);q.rotateX(Math.PI/2);return q}),mat(0x7ab8dc));re.position.y=u+H*1.08;re.scale.setScalar(s);g.add(re);
  const n=Math.round(V*4);(o.eins?[0]:[0,Math.PI]).forEach(a=>{const q=grp(0,u,0,g);q.rotation.y=a;box(s*.96,H*1.02,.05,0xf6fbff,0,H*.51,s*.97,q);for(let i=1;i<=n;i++){const ga=i%4===0,ha=i%2===0;box(s*(ga?.34:ha?.28:.18),s*.035,.03,0x1a4a8a,-s*.47+s*(ga?.17:ha?.14:.09),H*i/n,s*.98+.035,q);const th=Math.min(H/n*1.5,s*.52);if(ga)llWort(q,String(i/4)+' l',s*.15,H*i/n-th*1.12,s*.98+.04,th*.95,.04,0x1a4a8a,0,.11);else if(ha){const G=Math.floor(i/4),yy=H*i/n-th*1.12;if(G)llZeichen(q,String(G),s*.08,yy,s*.98+.04,th*.95,.04,0x1a4a8a,0,.11);mwHalb(q,s*(G?.34:.12),yy,s*.98+.04,th,0x1a4a8a)}}});
  if(!o.ohneHenkel){const he=new THREE.Mesh(bwGeo('mwHenkel',()=>new THREE.TorusGeometry(1,.13,6,12,Math.PI)),mat(0x7ab8dc));he.position.set(s,u+H*.58,0);he.rotation.z=-Math.PI/2;he.scale.set(H*.26,s*.55,s*.6);g.add(he)}
  return{g,s,H,u,f:l=>{w.scale.y=Math.max(.001,l/V*H)},y:l=>y+u+l/V*H}}
function ortLiterbrunnen(){const R=rahmen('Liter-Brunnen'),g=R.g,CZ=-2.6;
  R.sch(0,0,11.9,0x8ec460,.04);R.sch(0,-1,8.6,0xd8e6ea,.08);for(let i=0;i<44;i++){const a=i*2.4,q=Math.sqrt(i/44)*8.1;R.i('box',Math.cos(a)*q,.1,-1+Math.sin(a)*q,1,.04,1,[0x9cc8dc,0xf2f8fa,0xb8d8e4][i%3],a)}
  /* Becken */
  {const p=R.P(0,CZ);teichBau(p[0],p[1],4.3,WASSER);for(let i=0;i<26;i++){const a=i/26*6.283;box(1.16,.62,.6,i%2?0xc8d0d4:0xdfe6e8,Math.cos(a)*4.7,.31,CZ+Math.sin(a)*4.7,g,true).rotation.y=-a+Math.PI/2;if(i%2)box(.5,.1,.5,LLF[4+(i%4)],Math.cos(a)*4.7,.66,CZ+Math.sin(a)*4.7,g).rotation.y=-a}}
  /* drei Messbecher: alle Hähne geben gleich viel Wasser (1 Liter in 4 Sekunden), also ist der kleine zuerst voll */
  {const B=[[-2.6,CZ+1,.5,.95],[-.1,CZ+1.9,1,.95],[2.1,CZ-.3,2,.95]].map(b=>{const so=.9;bwRund(g,b[3]*Math.cbrt(b[2])*1.15,so,0xb8c4c8,b[0],so/2,b[1],true);const e=mwBecher(g,b[0],so,b[1],b[2],b[3],0);e.V=b[2];e.x=b[0];e.z=b[1];const ho=so+e.H*1.08+1.3;cyl(.13,ho,MW_CHROM,b[0],ho/2,b[1]-e.s-.5,g,true);const q=grp(b[0],ho,b[1],g);const a=cyl(.13,e.s+.5,MW_CHROM,0,0,-(e.s+.5)/2,q,true);a.rotation.x=Math.PI/2;sph(.17,MW_CHROM,0,0,-e.s-.5,q);cyl(.15,.5,MW_CHROM,0,-.2,0,q);box(.7,.1,.14,0xe0453a,0,.26,-.3,q);cyl(.06,.24,0xe0453a,0,.14,-.3,q);e.ho=ho;e.st=cyl(.09,1,MW_NASS,b[0],1,b[1],g);const au=cyl(.1,.5,MW_CHROM,b[0],so+.25,b[1]+e.s+.15,g);au.rotation.x=Math.PI/2;e.ab=cyl(.08,1,MW_NASS,b[0],.5,b[1]+e.s+.42,g);return e});
    B.forEach(e=>{e.st.userData.keep=1;e.ab.userData.keep=1;const T=e.V*4;bewegt(e.st,t=>{const p=t%21,l=p<11?Math.min(e.V,p/4):Math.max(0,e.V-(p-11)/4);e.f(l);const an=p<T,y0=e.y(l),y1=e.ho-.4;e.st.scale.y=an?y1-y0:.001;e.st.position.y=an?(y0+y1)/2:y1;const ab=p>=11&&p<11+T;e.ab.scale.y=ab?1:.001;e.ab.position.y=.65})})}
  /* Fontänenkranz */
  {const f=grp(0,0,CZ,g);for(let i=0;i<9;i++){const a=2.6+i*.5;cyl(.09,.3,MW_CHROM,Math.cos(a)*4.05,.3,Math.sin(a)*4.05,g);for(let j=0;j<11;j++){const u=j/10;mesh(gSphL,0xbfe4fa,Math.cos(a)*(4-u*1.3),.35+Math.sin(u*Math.PI)*1.25,Math.sin(a)*(4-u*1.3),.07+.03*u,.1,.07+.03*u,f)}}mwDreh(f,t=>{f.scale.y=.75+Math.sin(t*2.4)*.25})}
  /* Wasserrad mit Wasserturm und Rinne; das Wasser fällt rechts auf die Schaufeln, das Rad dreht sich im Uhrzeigersinn */
  {const A=-.5,C=[7.3,-5.7],w=grp(C[0],0,C[1],g);w.rotation.y=A;const tk=(x,z)=>[C[0]+x*Math.cos(A)+z*Math.sin(A),C[1]-x*Math.sin(A)+z*Math.cos(A)];{const p=R.P(C[0],C[1]);teichBau(p[0],p[1],2.1,WASSER)}for(let i=0;i<14;i++){const a=i/14*6.283;box(1.1,.5,.45,i%2?0xc8d0d4:0xdfe6e8,Math.cos(a)*2.45,.25,Math.sin(a)*2.45,w,true).rotation.y=-a+Math.PI/2}
    const r=grp(0,2.75,0,w),H=0x9a6230;[-1,1].forEach(s=>{const t=new THREE.Mesh(bwGeo('mwRadR',()=>new THREE.TorusGeometry(2.05,.12,6,24)),mat(H));t.position.z=s*.55;t.castShadow=true;r.add(t);for(let i=0;i<4;i++)box(4,.16,.12,dk(H,.85),0,0,s*.55,r).rotation.z=i*.785});for(let i=0;i<12;i++){const a=i*.5236,b=box(.9,.1,1.2,[0x2f8fd8,0xf7cc2e][i%2],Math.cos(a)*2.05,Math.sin(a)*2.05,0,r,true);b.rotation.z=a}const ac=cyl(.16,2.6,0x5a3a20,0,0,0,r);ac.rotation.x=Math.PI/2;mwDreh(r,t=>{r.rotation.z=-t*.8});
    [-1,1].forEach(s=>[-1,1].forEach(q=>deStab(w,[q*1.1,0,s*1.2],[0,2.85,s*1.2],.12,dk(H,.8))));
    const T=grp(-4.2,0,0,w);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>cyl(.12,4.4,dk(H,.8),p[0]*.9,2.2,p[1]*.9,T,true));box(2.1,.2,2.1,H,0,4.3,0,T,true);bwRund(T,1.15,2.2,0xb87a3e,0,5.5,0,true);[4.7,5.5,6.3].forEach(y=>bwRund(T,1.18,.14,0x3a4048,0,y,0));cone(1.4,1.1,0xe0453a,0,7.1,0,T,true);deStab(T,[-.9,.8,.9],[.9,3.6,.9],.06,H);deStab(T,[.9,.8,.9],[-.9,3.6,.9],.06,H);
    const ri=grp(-1.35,5.1,0,w);ri.rotation.z=-.04;box(3.7,.1,.8,H,0,0,0,ri,true);[-1,1].forEach(s=>box(3.7,.35,.08,H,0,.15,s*.4,ri,true));box(3.6,.06,.7,MW_NASS,.06,.1,0,ri);const fa=box(.16,1,.66,MW_NASS,.62,4.7,0,w);bewegt(fa,t=>{fa.scale.set(.14+Math.sin(t*9)*.03,1,.66);fa.position.y=4.65});const p=tk(-4.2,0);R.kasten(p[0],p[1],2.1,2.1,A)}
  /* Umschütten: zweimal ein halber Liter ergibt einen Liter */
  {const C=[-7.2,2.8],A=.75,q=grp(C[0],0,C[1],g);q.rotation.y=A;tischL(q,0,0,4.6,1.7,0xc89a6a,0);const k=.52,G=mwBecher(q,0,1.02,0,1,k,0,{farbe:0xf28a3a});const H=[-1,1].map(s=>{const t=grp(s*1.6,1.02,0,q);t.userData.keep=1;const b=mwBecher(t,0,0,0,.5,k,0,{farbe:0xf28a3a,ohneHenkel:1});return{t,b,s}});const st=H.map(h=>{const c=cyl(.05,1,0xf28a3a,0,2,0,q);c.userData.keep=1;return c});
    bewegt(G.g,t=>{const p=t%16;let voll=0;H.forEach((h,i)=>{const a=1+i*4.5,he=mwW(p,a,a+.9)-mwW(p,a+3,a+3.9),ki=mwW(p,a+.8,a+1.2)-mwW(p,a+2.7,a+3.1),le=mwL(p,a+1.1,a+2.6),nach=mwL(p,13.5,15);h.t.position.set(h.s*(1.6-he*.72),1.02+he*1.75,0);h.t.rotation.z=h.s*ki*1.75;h.b.f(.5*(1-le)*(ki>.5?.55:1)+.5*nach);voll+=.5*le;const an=le>0&&le<1;st[i].scale.y=an?1.5:.001;st[i].position.set(h.s*.2,2.15,0)});G.f(voll*(1-mwL(p,13.5,15)))});R.kasten(C[0],C[1],4.7,1.8,A);
    const P=(x,z)=>[C[0]+x*Math.cos(A)+z*Math.sin(A),C[1]-x*Math.sin(A)+z*Math.cos(A)];[-1.4,1.4].forEach((x,i)=>{const p=P(x,-1.7),m=euR(R,p[0],p[1],A,i?9:4,{s:1});armSchwung(m,i?'al':'ar',1.7,.3,1.4,i)})}
  /* Gefäße mit 1, 5 und 10 Litern: Rauminhalte im gleichen Verhältnis gebaut */
  {const q=grp(7.2,0,3.6,g);q.rotation.y=-.7;box(7,.24,2.6,MW_H,.2,.12,0,q,true);const y=.24;
    {const m=grp(-2.6,y,.2,q);box(.8,1.25,.8,0xfaf8f0,0,.625,0,m,true);box(.84,.36,.84,0x2f8fd8,0,.2,0,m);[-1,1].forEach(s=>{const d=box(.8,.5,.06,0xfaf8f0,0,1.44,s*.2,m,true);d.rotation.x=-s*.72});box(.8,.16,.08,0x2f8fd8,0,1.68,0,m);llWort(m,'1 l',0,.55,.42,.46,.04,0x1a4a8a,0,.1)}
    {const m=grp(-.6,y,0,q),F=0x3fae55;bwRund(m,1,1.27,F,0,.635,0,true);bwRund(m,.86,.04,0x2a6e34,0,1.28,0);deStab(m,[.8,.5,0],[1.65,1.6,0],.12,F);cone(.3,.3,F,1.72,1.7,0,m).rotation.z=2.2;const t=new THREE.Mesh(bwGeo('mwGriff',()=>new THREE.TorusGeometry(.6,.07,5,12,Math.PI)),mat(F));t.position.set(-.2,1.25,0);m.add(t);llWort(m,'5 l',0,.35,.97,.62,.1,MW_W,0,.1)}
    {const m=grp(2.3,y,0,q);bwRund(m,1.1,2.1,0xf2902a,0,1.05,0,true);bwRund(m,1.18,.14,dk(0xf2902a,.85),0,2.08,0);bwRund(m,1,.04,MW_NASS,0,2.15,0);const t=new THREE.Mesh(bwGeo('mwEim',()=>new THREE.TorusGeometry(1.12,.05,5,16,Math.PI)),mat(MW_CHROM));t.position.set(0,2.05,0);t.rotation.x=.5;m.add(t);llWort(m,'10 l',0,.7,1.06,.8,.1,MW_W,0,.1)}R.kasten(7.2,3.6,7.1,2.6,-.7)}
  /* Schwengelpumpe mit Kind */
  {const C=[-6.6,-6.2],q=grp(C[0],0,C[1],g);q.rotation.y=.9;box(1.6,.4,1.6,0xc8d0d4,0,.2,0,q,true);cyl(.34,2.6,0x2f6a9a,0,1.6,0,q,true);sph(.4,0x2f6a9a,0,2.95,0,q);cyl(.12,.9,0x2f6a9a,0,2.2,.6,q).rotation.x=1.2;const h=grp(0,2.7,-.1,q);deStab(h,[0,0,.2],[0,.1,-1.7],.07,0x3a4048);sph(.14,0xe0453a,0,.1,-1.75,h);mwDreh(h,t=>{h.rotation.x=Math.sin(t*2.4)*.35});const s=cyl(.07,1.2,MW_NASS,0,1.45,1.05,q);bewegt(s,t=>{const k=Math.max(0,Math.sin(t*2.4+.6));s.scale.set(.07*k+.001,1.2,.07*k+.001)});cyl(.5,.7,0xf7cc2e,0,.35,1.05,q,true);cyl(.42,.04,MW_NASS,0,.7,1.05,q);R.k(C[0],C[1],.9);const b=[C[0]+1.05*Math.sin(.9),C[1]+1.05*Math.cos(.9)];R.k(b[0],b[1],.5);const p=[C[0]-2.1*Math.sin(.9),C[1]-2.1*Math.cos(.9)];const m=euR(R,p[0],p[1],.9,12,{s:1});armSchwung(m,'ar',1.5,.35,2.4,0);armSchwung(m,'al',1.5,.35,2.4,0)}
  /* Gießerin, Kind schaut am Becken, Kind läuft mit Eimer, Seerosen, Papierschiff */
  {const m=euR(R,9.6,-1,-1.9,1,{schuerze:1});armSchwung(m,'ar',1.9,.25,1.5,0);const b=euR(R,3.7,3.2,-2.5,13,{s:1});armSchwung(b,'ar',1.9,.3,2,0);const l=euLaeufer(R,[[-3.6,4],[2.2,4.6],[2.8,7.2],[-2.6,7.6]],1.8,0,heuteO(7,{s:1}));const e=grp(0,-.95,0,l.ar);cyl(.26,.4,0x2f8fd8,0,-.2,0,e);cyl(.22,.03,MW_NASS,0,.01,0,e);
   const s=llPapierschiff(g,.42,0xfdf8e8);bewegt(s,t=>{const a=3.5+Math.sin(t*.25)*.9;s.position.set(Math.cos(a)*3.3,.2+Math.sin(t*2)*.03,CZ+Math.sin(a)*3.3);s.rotation.y=-a-Math.PI/2})}
  {const q=R.P(0,0);flieger(q[0],q[1],8,11,0,.4,SV[5][0],SV[5][1]);const f=R.P(-9.6,-1.8);libelle(f[0],f[1],2,1.8,0)}
  [[-9.4,-5.4,0,.8],[3.2,-10.6,2,.75],[-3.4,-10,1,.8]].forEach(p=>{const q=R.P(p[0],p[1]);llFormbaum(q[0],q[1],p[2],p[3])});[[-4.6,10.2],[4.4,10.4],[-10.6,-1],[11,-3]].forEach(p=>{const q=R.P(p[0],p[1]);rosenbusch(q[0],q[1],.85);R.k(p[0],p[1],.65)});deRand(R,38,10.8,12.2)}

/* ---------- Thermometer-Turm ---------- */
const MW_TY=T=>4.7+(T+10)*.23;/* Höhe der Marke für T Grad */
/* kleines Thermometer; f = Füllung 0 bis 1 */
function mwThermo(par,x,y,z,h,f,rot){const g=grp(x,y,z,par);g.rotation.z=rot||0;box(.34,h,.08,MW_W,0,h/2,0,g,true);cyl(.05,h*.74*f+.05,0xe0302a,0,.16+h*.37*f,.06,g);sph(.13,0xe0302a,0,.12,.06,g);for(let i=0;i<=8;i++)box(.09,.015,.02,MW_D,.11,.2+i*h*.09,.05,g);return g}
function ortThermometerturm(){const R=rahmen('Thermometer-Turm'),g=R.g,RT=0xe0302a;
  R.sch(0,0,10.9,0x8ec460,.04);R.sch(0,-.6,7.6,0xe4dccb,.08);for(let i=0;i<36;i++){const a=i*2.4,q=Math.sqrt(i/36)*7;R.i('box',Math.cos(a)*q,.1,-.6+Math.sin(a)*q,1,.04,1,i%2?0xd4c8b0:0xf2ece0,a)}
  /* Turm: runde Säule, vorn die Skala von -10 bis 40 Grad */
  {const t=grp(0,0,-4,g);bwRund(t,2.6,.5,0xb8c0c8,0,.25,0,true);bwRund(t,1.75,16.6,0xf2f5f7,0,8.8,0,true);sph(1.75,0xf2f5f7,0,17.1,0,t,1,.7,1).castShadow=true;[3.9,16.9].forEach(y=>bwRund(t,1.85,.3,0x2f8fd8,0,y,0));
    box(4.2,13,.3,0xfdfcf6,0,10.5,1.7,t,true);[-1,1].forEach(s=>box(.22,13.3,.44,0x2f8fd8,s*2.12,10.5,1.7,t,true));[3.95,17.05].forEach(y=>box(4.46,.22,.44,0x2f8fd8,0,y,1.7,t,true));
    box(1.06,12.6,.1,0xc4ccd4,-.0,10.4,1.86,t);box(.84,12.4,.12,0xf8fafc,0,10.4,1.88,t);sph(1.45,RT,0,2.4,1.25,t).castShadow=true;sph(.3,0xff9a90,-.5,2.95,2.4,t,1,1.3,.5);box(.6,1,.3,RT,0,3.9,1.95,t);
    for(let T=-10;T<=40;T++){const z=T%10===0,f=T%5===0;box(z?.6:f?.45:.28,z?.07:.04,.04,T<0?0x2f6ac8:MW_D,.56+(z?.3:f?.225:.14),MW_TY(T),1.88,t);if(z){box(.3,.07,.04,MW_D,-.7,MW_TY(T),1.88,t);llWort(t,String(T),-1.42,MW_TY(T)-.33,1.87,.66,.05,T<0?0x2f6ac8:T>25?RT:MW_D,0,.1)}}
    {const c=grp(1.55,16.15,1.88,t);mwReif(c,.11,.035,MW_D,-.3,.36,0);llZeichen(c,'C',.06,-.1,0,.56,.04,MW_D,0,.1)}
    /* rote Säule: steigt und fällt zwischen -5 und 35 Grad */
    const s=grp(0,4.1,1.97,t);const b=mesh(bwGeo('mwWas',()=>{const c=new THREE.CylinderGeometry(1,1,1,20);c.translate(0,.5,0);return c}),RT,0,0,0,.34,1,.1,s);bewegt(s,q=>{s.scale.y=MW_TY(15+20*Math.sin(q*.3))-4.1});
    /* Rückseite: Tür, Fenster */
    const h=deHinten(t,0,0);box(1.5,2.9,.3,0x2f8fd8,0,1.95,1.72,h);sph(.09,MW_GOLD,.5,1.9,1.9,h);[6,9.5,13].forEach(y=>{const f=mwScheibe(h,.6,.3,0x2f8fd8,0,y,1.68);mwScheibe(h,.46,.34,0x9ad4f4,0,y,1.7)});R.k(0,-4,2.3);R.k(0,-2.4,1.2)}
  /* Sonnen-Ecke oben: Aussichtsplattform auf Pfosten mit Sand, Palme, Liegestuhl, Sonnenschirm; große Sonne dreht sich */
  {const y=9.4,p=grp(4.9,y,-4.4,g);box(5.6,.3,4.6,MW_H,0,0,0,p,true);box(5.3,.1,4.3,0xf4dc9a,0,.2,0,p);[[-2.6,-2.1],[2.6,-2.1],[-2.6,2.1],[2.6,2.1]].forEach(q=>{cyl(.16,y,dk(MW_H,.85),4.9+q[0],y/2,-4.4+q[1],g,true);R.k(4.9+q[0],-4.4+q[1],.3)});deStab(g,[2.3,5,-2.3],[7.5,9,-2.3],.08,MW_H);deStab(g,[7.5,5,-2.3],[2.3,9,-2.3],.08,MW_H);
    const ge=(x1,z1,x2,z2)=>{const n=Math.round(Math.hypot(x2-x1,z2-z1)/1.1);for(let i=0;i<=n;i++)cyl(.05,1.1,MW_W,x1+(x2-x1)*i/n,.7,z1+(z2-z1)*i/n,p);[.75,1.25].forEach(h=>deStab(p,[x1,h,z1],[x2,h,z2],.05,0x2f8fd8))};ge(-2.7,2.2,2.7,2.2);ge(2.7,2.2,2.7,-2.2);ge(-2.7,-2.2,-.9,-2.2);ge(1.2,-2.2,2.7,-2.2);
    /* Palme */{const q=grp(2,.2,-1.4,p);for(let i=0;i<5;i++)cyl(.17-.015*i,.75,i%2?0x9a7040:0xb08450,.06*i*i*.3,.35+i*.68,0,q,true);for(let i=0;i<7;i++){const a=i*.9,f=grp(.3,3.6,0,q);f.rotation.y=a;sph(.8,0x3f9a46,.75,.12,0,f,1,.09,.28).rotation.z=-.15;sph(.5,0x4aae50,1.6,-.22,0,f,1,.1,.26).rotation.z=-.7}[0,2,4].forEach(a=>sph(.14,0x6a4220,.3+Math.cos(a)*.2,3.45,Math.sin(a)*.2,q))}
    /* Liegestuhl mit Kind, Schirm */{const q=grp(.4,.25,.5,p);q.rotation.y=.2;const l=box(.9,.08,1.6,0xe0453a,0,.5,.2,q,true);l.rotation.x=.1;const le=box(.9,.08,1.2,0xf7cc2e,0,.95,-.85,q,true);le.rotation.x=1;[-1,1].forEach(s=>{deStab(q,[s*.42,0,.9],[s*.42,.6,-.5],.04,MW_H);deStab(q,[s*.42,0,-.9],[s*.42,.55,.6],.04,MW_H)});const m=euFig(0,-.25,0,heuteO(2,{sitzt:1,y:.58,s:1.1,j:0xec6aa8,hut:'hut',hutf:0xf2dca0}),q);[-1,1].forEach(s=>{const b=mwScheibe(m.kopf,.13,.06,0x1a1a1a,s*.18,.06,.5)});m.ar.rotation.x=-.6}
    {const q=grp(-1.6,.2,-.2,p);cyl(.06,3,MW_W,0,1.5,0,q,true);for(let i=0;i<8;i++){const f=mesh(bwGeo('mwSchirm',()=>new THREE.ConeGeometry(1,1,3,1,false,0,Math.PI/4)),i%2?0xfaf8f0:0x20a8a0,0,3,0,1.5,.7,1.5,q,true);f.rotation.y=i*Math.PI/4}}
    {const m=euFig(-1.7,1.7,.1,heuteO(12,{s:1,y:.25}),p);armSchwung(m,'ar',2.6,.35,4,0);const f=euFig(1.3,1.6,.2,heuteO(9,{y:.25}),p);f.ar.rotation.x=-1.9;f.al.rotation.x=-1.9;const k=grp(.36,-.85,0,f.al);k.rotation.x=1.9;[-.12,.12].forEach(x=>cyl(.1,.4,0x2a2a2e,x,0,.1,k).rotation.x=Math.PI/2)}
    cyl(.12,4.6,MW_GOLD,2.4,2.4,1.9,p,true);const so=grp(2.4,5.4,1.9,p);sph(1.05,0xf7cc2e,0,0,0,so,1,1,.5).castShadow=true;[-1,1].forEach(s=>{const q=grp(0,0,0,so);if(s<0)q.rotation.y=Math.PI;[-.35,.35].forEach(x=>sph(.11,0x3a3a40,x,.2,.46,q));for(let i=0;i<7;i++){const a=-.9+i*.3;sph(.06,0xc8402a,Math.sin(a)*.5,-.1-Math.cos(a)*.3,.46,q)}});const st=grp(0,0,0,so);for(let i=0;i<12;i++){const a=i*.5236,c=cone(.2,.75,i%2?0xf2902a:0xf7cc2e,Math.sin(a)*1.5,Math.cos(a)*1.5,0,st,true);c.rotation.z=-a}mwDreh(st,t=>{st.rotation.z=-t*.4})}
  /* Wendeltreppe zur Plattform */
  {const C=[5.2,-8.1],w=grp(C[0],0,C[1],g);cyl(.18,10.4,MW_CHROM,0,5.2,0,w,true);const n=26;for(let i=0;i<n;i++){const a=i/n*Math.PI*3.0+Math.PI/2,y=(i+1)*9.4/n;const s=grp(0,y,0,w);s.rotation.y=-a;box(1.3,.1,.6,i%2?0x2f8fd8:0xf7cc2e,.75,0,0,s,true);cyl(.03,1,MW_W,1.35,.5,0,s)}for(let i=0;i<n-1;i++){const f=j=>{const a=j/n*Math.PI*3+Math.PI/2;return[Math.cos(a)*1.35,(j+1)*9.4/n+1,Math.sin(a)*1.35]};deStab(w,f(i),f(i+1),.05,0xe0453a)}const a=11/n*Math.PI*3+Math.PI/2,m=euFig(Math.cos(a)*.85,Math.sin(a)*.85,-a,heuteO(5,{s:1,y:12*9.4/n+.05}),w);m.bl.rotation.x=-.7;R.k(C[0],C[1],1.4)}
  /* Schnee-Ecke unten links: Iglu, Schneehaufen, Wolke mit Flocken, Schlitten */
  {const C=[-6.2,-3.4];R.sch(C[0],C[1],3.9,0xf4f8fc,.14);const q=grp(C[0]-.5,0,C[1]-.9,g);q.rotation.y=.7;mesh(bwGeo('mwIglu',()=>new THREE.SphereGeometry(1,16,8,0,6.2832,0,1.5708)),0xe8f2fa,0,.05,0,2.1,2.2,2.1,q,true);[.55,1.1,1.6].forEach((y,j)=>{const r=2.1*Math.sqrt(1-(y/2.2)**2);const t=new THREE.Mesh(bwGeo('mwFuge',()=>{const k=new THREE.TorusGeometry(1,.012,4,24);k.rotateX(Math.PI/2);return k}),mat(0xb4cce0));t.position.y=y+.05;t.scale.setScalar(r+.01);q.add(t);for(let i=0;i<10-j*2;i++){const a=i/(10-j*2)*6.283+j*.3;box(.05,.5,.05,0xb4cce0,Math.cos(a)*(r+.06),y-.2,Math.sin(a)*(r+.06),q).rotation.y=-a}});
    const e=mwScheibe(q,.95,1.2,0xf6fafd,0,.35,2.1,true);mwScheibe(q,.68,1.24,0x4a6a8a,0,.35,2.12);R.k(C[0]-.5,C[1]-.9,2.3);R.k(C[0]-.5+2.1*Math.sin(.7),C[1]-.9+2.1*Math.cos(.7),1);
    [[-3,1.8,.7],[2.9,-1.6,.6],[-1.8,3,.5],[2.6,1.8,.5],[-3.2,-.6,.8]].forEach(p=>R.i('sph',C[0]+p[0],.15,C[1]+p[1],p[2],p[2]*.6,p[2],0xfafdff));
    const w=grp(C[0]+.2,6.4,C[1],g);[[0,0,1.2],[-1.3,-.15,.85],[1.3,-.1,.9],[.5,.5,.9]].forEach(p=>sph(p[2],0xdce6f0,p[0],p[1],0,w,1.15,.7,1));mwDreh(w,t=>{w.position.x=C[0]+.2+Math.sin(t*.4)*.4});const f=grp(C[0]+.2,0,C[1],g);for(let i=0;i<26;i++)box(.12,.12,.12,0xffffff,-2.2+((i*5)%9)*.55,.9+(i%5)*1,-1.5+((i*7)%8)*.45,f).rotation.set(i,i,0);mwDreh(f,t=>{f.position.y=.4-(t*.8)%1});
    /* Kind mit Mütze und Schlitten */const m=euR(R,-3.5,-.6,-1.9,4,{s:1,j:0x2f6ac8,hut:'muetze',hutf:0xe0453a});sph(.14,MW_W,0,.66,0,m.kopf);m.ar.rotation.x=-.9;armSchwung(m,'al',2.3,.3,3,0);const s=grp(-7.6,.14,.2,g);s.rotation.y=.4;box(1.5,.1,.7,MW_H,0,.4,0,s,true);[-1,1].forEach(q=>{box(1.8,.08,.08,RT,0,.06,q*.28,s);[-.45,.45].forEach(x=>box(.08,.34,.08,MW_H,x,.22,q*.28,s))});R.k(-7.6,.2,.7);mwThermo(g,-3.9,.6,-3.2,2,.12);cyl(.06,.7,MW_H,-3.9,.35,-3.2,g);R.k(-3.9,-3.2,.35)}
  /* Wetterstation: weiße Hütte mit Lamellen, Windrad, Wetterfahne, Regenmesser */
  {const q=grp(6.4,0,2.2,g);q.rotation.y=-.7;[[-.7,-.5],[.7,-.5],[-.7,.5],[.7,.5]].forEach(p=>cyl(.07,1.5,MW_W,p[0],.75,p[1],q));box(1.9,.12,1.5,MW_W,0,1.5,0,q,true);box(1.7,1.4,1.3,0xe4eaee,0,2.2,0,q,true);for(let i=0;i<6;i++){box(1.76,.1,1.36,MW_W,0,1.65+i*.22,0,q)}const d=box(2.2,.14,1.8,0x2f8fd8,0,3,0,q,true);d.rotation.x=.1;sph(.06,0x3a4048,.5,2.2,.72,q);R.kasten(6.4,2.2,2,1.6,-.7);
    cyl(.09,5.4,MW_CHROM,2.2,2.7,-.2,q,true);const a=grp(2.2,5.5,-.2,q);[0,2.094,4.189].forEach(w=>{const k=grp(0,0,0,a);k.rotation.y=w;cyl(.04,.9,MW_CHROM,.45,0,0,k).rotation.z=Math.PI/2;sph(.22,RT,.95,0,0,k)});mwDreh(a,t=>{a.rotation.y=t*2.6});const f=grp(2.2,4.7,-.2,q);box(1.4,.08,.06,MW_GOLD,0,0,0,f);cone(.16,.4,MW_GOLD,.85,0,0,f).rotation.z=-Math.PI/2;box(.5,.5,.05,MW_GOLD,-.7,0,0,f);mwDreh(f,t=>{f.rotation.y=Math.sin(t*.7)*.7});const p=[6.4+2.2*Math.cos(.7)+.2*Math.sin(.7),2.2+2.2*Math.sin(.7)-.2*Math.cos(.7)];R.k(p[0],p[1],.25);
    const r=grp(4.5,0,5.2,g);cyl(.06,1.2,MW_H,0,.6,0,r);mwGlas(gCyl,0,1.6,0,.2,.9,.2,r);cyl(.17,.4,MW_NASS,0,1.36,0,r);cone(.34,.3,0x3fae55,0,2.15,0,r).rotation.x=Math.PI;for(let i=0;i<6;i++)box(.12,.02,.02,MW_D,0,1.25+i*.13,.21,r);R.k(4.5,5.2,.35)}
  {const m=euR(R,4.4,.8,1.9,1,{j:0xfaf8f0});const b=grp(0,-.75,.2,m.al);box(.5,.04,.6,0x2f6ac8,0,0,0,b);m.al.rotation.x=-1.1;armSchwung(m,'ar',1.4,.2,3,0);const k=euR(R,6,5.6,2.8,8,{s:1});armSchwung(k,'ar',2.3,.25,1.5,1)}
  /* Versuchstisch: Eiswasser und heißer Tee mit Thermometern */
  {const C=[-5.8,4.8],q=grp(C[0],0,C[1],g);q.rotation.y=.7;tischL(q,0,0,3.6,1.5,0xc89a6a,0);{const a=grp(-1,1.02,0,q);mwGlas(gCyl,0,.6,0,.5,1.2,.5,a);cyl(.45,.75,0x8ac8f0,0,.4,0,a);[[-.15,.8,.1],[.2,.82,-.1],[0,.78,-.25]].forEach((p,i)=>{box(.3,.28,.3,0xf0faff,p[0],p[1],p[2],a).rotation.set(.3*i,i,.2)});mwThermo(a,.25,.25,.2,1.9,.12,-.15)}
    {const a=grp(1,1.02,0,q);bwRund(a,.55,.9,RT,0,.45,0,true);bwRund(a,.48,.04,0xa8602a,0,.9,0);const t=new THREE.Mesh(gTorMw(),mat(RT));t.position.set(.6,.45,0);t.scale.setScalar(.28);a.add(t);mwThermo(a,-.2,.3,.15,1.9,.82,.15);const d=[0,1,2].map(i=>sph(.14,0xf6f8fa,0,0,0,a));d.forEach(x=>{x.userData.keep=1});bewegt(d[0],z=>{d.forEach((x,i)=>{const f=(z*.4+i/3)%1;x.position.set(.15+Math.sin(z*2+i*2)*.12,1.05+f*1.3,-.1);x.scale.setScalar(.05+.14*Math.sin(f*Math.PI))})})}R.kasten(C[0],C[1],3.7,1.6,.7);
    const P=(x,z)=>[C[0]+x*Math.cos(.7)+z*Math.sin(.7),C[1]-x*Math.sin(.7)+z*Math.cos(.7)];[[-1,6],[.9,13]].forEach((p,i)=>{const w=P(p[0],-1.5),m=euR(R,w[0],w[1],.7,p[1],{s:1});armSchwung(m,'ar',1.3,.2,1.6,i)})}
  {const m=euLaeufer(R,[[-2.6,2.6],[2.4,2.2],[2.8,6.2],[-2.4,6.8]],1.9,0,heuteO(10,{s:1}));const q=R.P(0,-4);flieger(q[0],q[1],7,15,0,.4,SV[0][0],SV[0][1]);flieger(q[0],q[1],9,12,2.4,.35,SV[3][0],SV[3][1]);falter(R.P(6,6)[0],R.P(6,6)[1],2.2,1.8,0,0xf08a2a)}
  [[-2.6,-9.6,2,.75],[-9.4,1.6,0,.75],[9.4,-.6,1,.7]].forEach(p=>{const q=R.P(p[0],p[1]);llFormbaum(q[0],q[1],p[2],p[3])});[[-4.2,9.4],[4.2,9.2],[8.6,5]].forEach(p=>{const q=R.P(p[0],p[1]);rosenbusch(q[0],q[1],.85);R.k(p[0],p[1],.65)});deRand(R,36,9.9,11.2)}
function gTorMw(){return bwGeo('mwTorus',()=>new THREE.TorusGeometry(1,.25,6,14))}
function etappeMW(){[ortUhrengarten,ortKalenderrad,ortRiesenwaage,ortWeitsprung,ortLiterbrunnen,ortThermometerturm].forEach(f=>{try{f()}catch(e){console.error('Fehler in '+f.name+':',e)}})}
/* ---------- Teil rm.js ---------- */
/* ==================== Gebiet Rechenmarkt (5 Orte, Kürzel rm) ==================== */
/* Lokale Koordinaten je Ort: +z zeigt zum Stichweg (Eingang). Der Streifen |x|<2.5 vom Eingang bis etwa zur Mitte bleibt frei. */
const RM_H=0xb8824a,RM_HD=0x7a5230,RM_CR=0xfdf6e4;
/* gedrehter Unterplatz in einem Ort: eigene Gruppe, Kleinteile, Hindernisse und Figuren in seinen Koordinaten */
function rmIn(R,x,z,rot){rot=rot||0;const g=grp(x,0,z,R.g);g.rotation.y=rot;const c=Math.cos(rot),s=Math.sin(rot),P=(a,b)=>[x+a*c+b*s,z-a*s+b*c];
  return{g,P,i:(k,a,y,b,sx,sy,sz,col,ry)=>{const p=P(a,b);R.i(k,p[0],y,p[1],sx,sy,sz,col,(ry||0)+rot)},k:(a,b,r)=>{const p=P(a,b);R.k(p[0],p[1],r)},kasten:(a,b,w,d,ro)=>{const p=P(a,b);R.kasten(p[0],p[1],w,d,(ro||0)+rot)},fig:(a,b,ro,i,o)=>{const p=P(a,b);return euR(R,p[0],p[1],(ro||0)+rot,i,o)}}}
/* Kreisausschnitt als Körper: Mitte im Ursprung, Öffnung von a0 bis a0+w (Bogenmaß), Radius r, Höhe h nach oben */
function rmKeil(par,r,h,w,a0,x,y,z,col,cast){const geo=bwGeo('rmKeil'+w.toFixed(4),()=>{const s=new THREE.Shape();s.moveTo(0,0);s.absarc(0,0,1,0,w,false);s.lineTo(0,0);const e=new THREE.ExtrudeGeometry(s,{depth:1,bevelEnabled:false,curveSegments:Math.max(2,Math.ceil(w/.2))});e.rotateX(-Math.PI/2);return e});const m=mesh(geo,col,x,y,z,r,h,r,par,cast);m.rotation.y=a0;return m}
/* Richtung zum Winkel a in der Bodenebene (passend zu rmKeil) */
const rmRi=a=>[Math.cos(a),-Math.sin(a)];
const rmRing=(par,r,d,col,x,y,z,n)=>{const m=new THREE.Mesh(bwGeo('rmRing'+(d/r).toFixed(3),()=>new THREE.TorusGeometry(1,d/r,6,n||28)),mat(col));m.scale.setScalar(r);m.position.set(x,y,z);par.add(m);return m};
/* runde Scheibe, die nach +z schaut */
const rmRund=(par,r,d,col,x,y,z,cast)=>{const m=bwRund(par,r,d,col,x,y,z,cast);m.rotation.x=Math.PI/2;return m};
/* einfache Zeichen ohne Schrift: 0 Kreis, 1 Quadrat, 2 Dreieck, 3 Stern; schaut nach +z, von hinten gleich */
function rmZeichen(par,art,x,y,z,s,col,d){d=d||.06;const g=grp(x,y,z,par);if(art===0)rmRund(g,s,d,col,0,0,0);else if(art===1)box(s*1.75,s*1.75,d,col,0,0,0,g);else if(art===2){const m=mesh(bwGeo('rmDrei',()=>{const q=new THREE.Shape();q.moveTo(-1,-.75);q.lineTo(1,-.75);q.lineTo(0,1);const e=new THREE.ExtrudeGeometry(q,{depth:1,bevelEnabled:false});e.translate(0,0,-.5);return e}),col,0,0,0,s*1.1,s*1.1,d,g)}
  else mesh(bwGeo('rmStern',()=>{const q=new THREE.Shape();for(let i=0;i<10;i++){const a=Math.PI/2+i*Math.PI/5,r=i%2?.5:1.2;if(i)q.lineTo(Math.cos(a)*r,Math.sin(a)*r);else q.moveTo(Math.cos(a)*r,Math.sin(a)*r)}const e=new THREE.ExtrudeGeometry(q,{depth:1,bevelEnabled:false});e.translate(0,0,-.5);return e}),col,0,0,0,s,s,d,g);return g}
/* Stofftier, sitzt mit dem Po auf y, schaut nach +z: 0 Bär, 1 Hase, 2 Elefant, 3 Katze, 4 Ente */
function rmStoff(par,art,x,y,z,s,col,rot){const g=grp(x,y,z,par);g.rotation.y=rot||0;g.scale.setScalar(s);const K=(r,c,a,b,d,u,v,w)=>mesh(gSphT,c,a,b,d,r*(u||1),r*(v||1),r*(w||1),g),h=dk(col,1.25),A=0x1e1e22;
  K(.42,col,0,.4,0,1,1.05,.9);K(.28,art===4?0xffffff:h,0,.38,.2,1,1.1,.8);K(.36,col,0,1.02,.04,1.05,1,1);[-1,1].forEach(q=>{K(.15,col,q*.27,.14,.36,.9,.9,1.5);K(.12,col,q*.42,.55,.12,.9,1.6,.9);mesh(gSphL,A,q*.14,1.1,.37,.045,.055,.03,g)});
  if(art===0){[-1,1].forEach(q=>K(.14,col,q*.28,1.32,0,1,1,.6));K(.17,h,0,.92,.34,1.1,.85,.8);K(.05,A,0,.98,.47)}
  else if(art===1){[-1,1].forEach(q=>{K(.11,col,q*.15,1.6,-.02,1,3,.6);K(.06,0xf6a8c0,q*.15,1.6,.05,1,3.6,.4)});K(.05,0xf08098,0,.98,.4);K(.1,h,0,.9,.35,1.4,.8,.7)}
  else if(art===2){[-1,1].forEach(q=>K(.3,col,q*.48,1.05,-.04,.95,1.1,.25));[0,1,2].forEach(i=>K(.12-i*.015,col,0,.92-i*.15,.4+i*.07,1,1.1,1));}
  else if(art===3){[-1,1].forEach(q=>cone(.13,.28,col,q*.2,1.4,0,g));K(.13,h,0,.9,.34,1.3,.8,.7);K(.04,0xf08098,0,.97,.43);K(.08,col,.4,.3,-.36,1,2.6,1)}
  else{const b=cone(.13,.3,0xf2902a,0,.96,.46,g);b.rotation.x=Math.PI/2;b.scale.z=.07;K(.1,col,0,1.4,-.05,.6,1.2,.6)}return g}
/* Obst: 0 Apfel, 1 Birne, 2 Orange, 3 Banane, 4 Erdbeere; i = Kleinteil-Funktion, par = Gruppe mit denselben Koordinaten; Unterkante auf y */
function rmObst(i,par,art,x,y,z,s){if(art===0){i('sphT',x,y+.28*s,z,.3*s,.28*s,.3*s,0xd8302a);i('cyl',x,y+.6*s,z,.025*s,.14*s,.025*s,0x5a3a22);i('sph',x+.1*s,y+.62*s,z,.12*s,.03*s,.07*s,0x4a9a3a)}
  else if(art===1){i('sphT',x,y+.26*s,z,.28*s,.27*s,.28*s,0xc8cc3a);i('sphT',x,y+.54*s,z,.16*s,.2*s,.16*s,0xc8cc3a);i('cyl',x,y+.78*s,z,.025*s,.14*s,.025*s,0x5a3a22)}
  else if(art===2){i('sphT',x,y+.28*s,z,.29*s,.28*s,.29*s,0xf2902a);i('cyl',x,y+.56*s,z,.05*s,.03*s,.05*s,0x4a8a3a)}
  else if(art===3){const b=mesh(bwGeo('rmBan',()=>new THREE.TorusGeometry(1,.3,6,8,2.2)),0xf7d23e,x,y+.44*s,z,.34*s,.34*s,.34*s,par);b.rotation.z=-Math.PI/2-1.1;[-1,1].forEach(q=>sph(.055*s,0x6a4a20,x+q*.3*s,y+.29*s,z,par))}
  else{const c=cone(.22*s,.46*s,0xe0303a,x,y+.25*s,z,par);c.rotation.x=Math.PI;i('sph',x,y+.48*s,z,.2*s,.05*s,.2*s,0x3f9a3a)}}
/* Münze, steht aufrecht, Mitte auf y, Zahl auf beiden Seiten richtig; kleine Werte kupfern, große golden */
const RM_MR={1:.67,2:.77,5:.88,10:.81,20:.92,50:1};
const rmMF=w=>w<10?0xd07a3a:0xf0bc2e;
function rmMuenze(par,x,y,z,r,wert,rot,d){const g=grp(x,y,z,par);g.rotation.y=rot||0;const c=rmMF(wert);d=d||r*.2;rmRund(g,r,d,dk(c,.82),0,0,0,true);rmRund(g,r*.86,d*1.14,c,0,0,0);[0,Math.PI].forEach(a=>{const q=grp(0,0,0,g);q.rotation.y=a;const s=String(wert),h=r*(s.length>1?.95:1.15);llWort(q,s,0,-h*.5,d*.58,h,d*.14,0x5a3a12,0,.08)});return g}
/* Strichliste: n Striche, jeder fünfte liegt quer über den vier vorigen */
function rmStriche(par,n,x,y,h,col){for(let i=0;i<n;i++){const k=Math.floor(i/5),j=i%5,u=x+k*1.02+j*.19;if(j<4)box(.07,h,.04,col,u,y,0,par);else{const l=Math.hypot(.86,h*.7),b=box(l,.07,.04,col,x+k*1.02+.285,y,.02,par);b.rotation.z=Math.atan2(h*.7,.86)}}}
/* Marktstand mit gestreiftem Dach: Vorderseite +z, Theke vorn (Oberkante 1.15), Verkaufende dahinter, Regal an der Rückwand */
function rmStand(R,x,z,rot,f1,f2){const S=rmIn(R,x,z,rot),g=S.g,w=4.6;[[-2.25,1.35,3.5],[2.25,1.35,3.5],[-2.25,-1.35,4.3],[2.25,-1.35,4.3]].forEach(p=>llStift(g,p[0],p[1],p[2]+.25,.13,f1));
  box(w-.1,1,.9,RM_H,0,.5,.85,g,true);box(w+.1,.14,1.1,dk(RM_H,1.15),0,1.08,.85,g,true);for(let i=0;i<8;i++)box(.46,.8,.05,i%2?f2:f1,-1.98+i*.566,.52,1.31,g);
  const a=Math.atan2(.85,3.5),l=3.7,k=grp(0,3.92,.15,g);k.rotation.x=a;for(let i=0;i<8;i++){box(.61,.1,l,i%2?f2:f1,-2.135+i*.61,0,0,k,true);const b=cyl(.305,.1,i%2?f2:f1,-2.135+i*.61,-.05,l/2,k);b.rotation.x=Math.PI/2}
  box(w-.2,1.5,.08,RM_H,0,1.9,-1.4,g,true);for(let i=0;i<8;i++)box(.5,1.4,.04,i%2?f2:f1,-1.96+i*.56,1.9,-1.46,g);box(w-.2,.1,.5,dk(RM_H,1.1),0,1.2,-1.15,g);box(w-.2,1.1,.06,dk(RM_H,.9),0,.58,-1.4,g);S.kasten(0,0,4.8,3,0);return S}
/* flache Kiste mit sechs Früchten auf der Theke, dazu ein Preiskärtchen */
function rmKiste(S,x,y,z,art,preis,col){box(.98,.2,.8,0xd8b07a,x,y+.1,z,S.g,true);box(.88,.04,.7,0x8a6a3a,x,y+.2,z,S.g);for(let i=0;i<6;i++)rmObst(S.i,S.g,art,x-.28+(i%3)*.28,y+.2,z-.16+Math.floor(i/3)*.32,.5);if(preis)llKarte(S.g,preis,x,y,z+.47,.44,col,0)}
/* Bruch auf einer Karte (vorn und hinten lesbar) an einem Ständer */
function rmBruch(par,x,z,h,zae,nen,col,rot,y){const g=grp(x,0,z,par);g.rotation.y=rot||0;y=y==null?1:y;box(.12,y,.12,RM_HD,0,y/2,0,g);box(h*.5,.08,h*.36,RM_HD,0,.04,0,g);box(h*.72,h,.12,col,0,y+h/2,0,g,true);box(h*.62,h*.9,.16,RM_CR,0,y+h/2,0,g);[0,Math.PI].forEach(a=>{const q=grp(0,y,0,g);q.rotation.y=a;llWort(q,String(zae),0,h*.55,.1,h*.34,.06,0x2a2a38,0,.09);box(h*.44,h*.045,.06,0x2a2a38,0,h*.5,.1,q).userData.zeichen=1;llWort(q,String(nen),0,h*.11,.1,h*.34,.06,0x2a2a38,0,.09)});return g}
/* Wimpelkette von a nach b, hängt durch */
function rmKette(par,a,b,n,ph){let v=null;for(let i=0;i<=n;i++){const t=i/n,p=[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t-Math.sin(t*Math.PI)*ph,a[2]+(b[2]-a[2])*t];if(v){deStab(par,v,p,.03,0xf6ecd2);const m=[(v[0]+p[0])/2,(v[1]+p[1])/2,(v[2]+p[2])/2],q=grp(m[0],m[1],m[2],par);q.rotation.y=-Math.atan2(b[2]-a[2],b[0]-a[0]);llPapier(q,'rmWimpel',[[[-.3,0,0],[.3,0,0],[0,-.72,0]]],LLF[i%8])}v=p}}
/* Rand eines Orts: Formbäume und Büsche an lokalen Stellen [x,z,art,s]; art 0-3 Formbaum, 8 Busch, 9 Rose */
function rmGruen(R,L){L.forEach(q=>{const p=R.P(q[0],q[1]);if(q[2]===8)busch(p[0],p[1],q[3]);else if(q[2]===9){rosenbusch(p[0],p[1],q[3]);kreis(p[0],p[1],.7*q[3])}else llFormbaum(p[0],p[1],q[2],q[3])})}

/* ---------- Glücksrad-Platz: zwölf Felder (6 gelb, 3 blau, 2 rot, 1 grün), Strichliste, Lostrommel, Würfeltisch, Wendeplättchen, Preisregal ---------- */
const RM_RAD=[0,1,0,2,0,1,0,3,0,1,0,2],RM_RF=[0xf7cc2e,0x2f8fd8,0xe0453a,0x3fae55];
function ortGluecksrad(){const R=rahmen('Glücksrad-Platz'),g=R.g;
  R.sch(0,0,12.8,0xe4d4a8,.04);R.sch(0,0,10,0xfaf0d8,.09);for(let i=0;i<8;i++)rmKeil(g,9.7,.06,Math.PI/8,i*Math.PI/4,0,.07,0,[0xf6c8b8,0xf8e2a0,0xc4e6c0,0xbcdcf2][i%4]);for(let i=0;i<32;i++){const a=i/32*6.283;R.i('cyl',Math.cos(a)*11.1,.1,Math.sin(a)*11.1,.42,.08,.42,LLF[i%8])}
  /* Podest und Rad */
  box(10.4,.4,3.6,0x7a55c8,0,.2,-8.4,g,true);box(9.4,.36,2.8,0xf7cc2e,0,.58,-8.5,g,true);for(let i=0;i<13;i++)sph(.14,0xfff0b8,-4.9+i*.816,.3,-6.6,g);R.kasten(0,-8.4,10.4,3.6,0);
  {const z=-8.5,y=5.35;[[-3.4,1],[3.4,1]].forEach(p=>{const a=[p[0],.7,z-.9],b=[p[0]*.1,y+.1,z-.75];deStab(g,a,b,.26,0xe0453a);deStab(g,[p[0]*.9,.7,z-1.3],[p[0]*.1,y-.6,z-.95],.16,0x2f8fd8)});deStab(g,[0,.7,z-.8],[0,y+4.9,z-.8],.22,0xe0453a);cyl(.3,1.2,0x7a848e,0,y,z-.4,g).rotation.x=Math.PI/2;
    rmRing(g,4.42,.2,0x7a55c8,0,y,z-.45,32);for(let i=0;i<24;i++){const a=(i+.5)/24*6.283;sph(.17,i%2?0xfff4c4:0xfaf8f0,Math.cos(a)*4.42,y+Math.sin(a)*4.42,z-.22,g)}
    const W=grp(0,y,z,g),K=grp(0,0,0,W);K.rotation.x=Math.PI/2;RM_RAD.forEach((f,i)=>{rmKeil(K,4.05,.3,Math.PI/6,i*Math.PI/6,0,-.15,0,RM_RF[f],true);const a=(i+.5)*Math.PI/6;[[.22,0],[-.22,Math.PI]].forEach(s=>{const q=grp(Math.cos(a)*2.95,Math.sin(a)*2.95,s[0],W);q.rotation.z=a-Math.PI/2;rmZeichen(q,f,0,0,0,.42,0xfdfaf0,.14)});const b=i*Math.PI/6,l=box(4,.07,.36,0xfaf8f0,Math.cos(b)*2.03,Math.sin(b)*2.03,0,W);l.rotation.z=b;cyl(.09,.6,0xfaf8f0,Math.cos(b)*3.85,Math.sin(b)*3.85,.1,W).rotation.x=Math.PI/2});
    rmRund(W,.75,.6,0xfaf8f0,0,0,.05);sph(.5,0x7a55c8,0,0,.35,W);
    /* dreht zwei Runden und sieben Felder weiter, wird langsamer, bleibt auf einer Feldmitte stehen */
    const S=4*Math.PI+7*Math.PI/6,ez=u=>1-Math.pow(1-u,3),wi=t=>{const n=Math.floor(t/9),u=Math.min(1,(t-n*9)/7);return Math.PI/12-(n*S+S*ez(u))%(Math.PI*2)};bewegt(W,t=>{W.rotation.z=wi(t)});
    const Z=grp(0,y+4.85,z+.35,g);box(.5,.5,1.4,0xf2902a,0,.1,-.55,Z);const zz=grp(0,0,.1,Z),c=cone(.34,1.1,0xe0453a,0,-.5,0,zz,true);c.rotation.x=Math.PI;sph(.3,0xfaf8f0,0,.1,0,zz);bewegt(zz,t=>{const u=(t%9)/7,v=u<1?Math.pow(1-u,2):0;zz.rotation.z=v*.5*Math.abs(Math.sin(wi(t)*6))})}
  {const m=euR(R,5.9,-5.8,-2.3,2,{s:1.3,j:0x7a55c8,hut:'hut',hutf:0x3a3a5a});armSchwung(m,'ar',2.2,.45,.7,0);const k=euR(R,-3.2,-4.6,2.7,5,{s:1});armSchwung(k,'al',2.5,.4,4.5,0);armSchwung(k,'ar',2.5,.4,4.5,1.5);euR(R,-1.5,-3.9,3.0,8,{s:1.3})}
  /* Tafel mit Strichliste: 11 + 7 + 4 + 2 = 24 Drehungen */
  {const T=rmIn(R,-8.6,-5.9,.75),t=T.g;box(5.2,3.9,.2,0x2f5a48,0,2.95,0,t,true);box(5.6,.24,.4,RM_H,0,5,0,t,true);box(5.6,.24,.4,RM_H,0,.95,0,t,true);[-1,1].forEach(s=>{box(.24,5,.34,RM_H,s*2.7,2.5,0,t,true);box(.5,.2,1.4,RM_HD,s*2.7,.1,0,t)});[1.9,3.9].forEach(y=>box(5.2,.26,.12,RM_HD,0,y,-.16,t));box(.26,3.9,.12,RM_HD,0,2.95,-.18,t);
    [11,7,4,2].forEach((n,i)=>{const y=4.38-i*.92;rmZeichen(t,i,-2.15,y,.14,.27,RM_RF[i],.08);rmStriche(grp(0,0,.13,t),n,-1.55,y,.56,0xf6f6ee);llWort(t,String(n),2.02,y-.32,.14,.64,.05,RM_RF[i],0,.08);if(i<3)box(5,.03,.03,0x9ab8a8,0,y-.46,.11,t)});T.kasten(0,0,5.7,1,0);const m=T.fig(1.7,1.5,2.9,3,{s:1.3});armSchwung(m,'ar',1.9,.25,2.6,0);cyl(.05,.3,0xf6f6ee,0,-.9,.06,m.ar)}
  /* Preisregal mit Stofftieren */
  {const S=rmIn(R,8.7,-5.9,-.75),s=S.g;[0,1,2].forEach(i=>box(5,.14,.95,RM_H,0,.7+i*1.35,.5-i*.5,s,true));[-2.5,2.5].forEach(x=>{box(.16,4.9,.16,0xf2902a,x,2.45,-.95,s,true);box(.16,.7,.16,0xf2902a,x,.35,.9,s);box(.12,.12,1.9,0xf2902a,x,.64,0,s)});box(5,4.1,.1,0xbcdcf2,0,2.75,-1.02,s,true);for(let i=0;i<9;i++)box(.1,4.1,.06,0x8fc0e0,-2.4+i*.6,2.75,-1.09,s);for(let i=0;i<6;i++)box(.87,.14,2.2,i%2?0xfaf8f0:0xe0453a,-2.18+i*.872,5,-.1,s,true).rotation.x=.16;
    const F=[0xb07a42,0xf2a8c4,0x8aa8d0,0xf2902a,0xf7d23e,0xd8c8b0,0xc88ad8,0x7ac0b0,0xe07868];for(let i=0;i<11;i++){const e=i<4?0:i<8?1:2,j=i-e*4,n=e<2?4:3;rmStoff(s,(i*2+e)%5,-2.5+(j+.5)*5/n,.77+e*1.35,.5-e*.5,[.92,.8,.76][e],F[(i*4)%9],((i%3)-1)*.2)}
    S.kasten(0,-.1,5.2,2.2,0);const m=S.fig(-3.3,.8,.5,9,{s:1.3,schuerze:1});armSchwung(m,'al',1.3,.3,1.4,0);const k=S.fig(.6,2.5,3.0,6,{s:1});k.ar.rotation.x=-1.2;k.al.rotation.x=-1.2;const b=grp(0,-.1,.62,k.g);rmStoff(b,0,0,1,0,.75,0xb07a42,0)}
  /* Lostrommel: Kugeln rollen in der Trommel, gezogene liegen in der Rinne (8 rote, 4 blaue, 2 gelbe) */
  {const T=rmIn(R,-8.4,.6,1.25),t=T.g,y=2.35;box(4,.24,2.2,0x3fae55,0,.12,0,t,true);[-1,1].forEach(s=>{deStab(t,[s*1.6,.2,-.9],[s*1.45,y,0],.13,0xf7cc2e);deStab(t,[s*1.6,.2,.9],[s*1.45,y,0],.13,0xf7cc2e);sph(.22,0xe0453a,s*1.5,y,0,t)});
    const D=grp(0,y,0,t);[-1.1,0,1.1].forEach(x=>{const r=rmRing(D,1.42,.085,x?0x2f8fd8:0xfaf8f0,x,0,0,28);r.rotation.y=Math.PI/2});for(let i=0;i<8;i++){const a=i*Math.PI/4;box(2.2,.07,.07,0x2f8fd8,0,Math.cos(a)*1.42,Math.sin(a)*1.42,D)}[-1.1,1.1].forEach(x=>[0,1].forEach(q=>{const b=box(.08,2.8,.08,0x2f8fd8,x,0,0,D);b.rotation.x=q*Math.PI/2+.4}));bewegt(D,t2=>{D.rotation.x=t2*.9});
    const G=glas(1.4,2.2,1.4,0,y,0,t);G.geometry=gCyl;G.rotation.z=Math.PI/2;
    const B=grp(0,y,0,t);for(let i=0;i<14;i++){const a=-Math.PI/2+((i%5)-2)*.42+(i>9?.2:0),q=i>9?.62:1.1,x=-.78+Math.floor(i/5)*.72+(i%2)*.12;sph(.27,i<8?0xe0453a:i<12?0x2f8fd8:0xf7cc2e,x,Math.sin(a)*q,Math.cos(a)*q,B)}bewegt(B,t2=>{B.rotation.x=-.45+Math.sin(t2*1.9)*.3});
    const ku=grp(1.75,y,0,t);cyl(.07,.5,0x7a848e,0,0,0,ku).rotation.z=Math.PI/2;box(.1,.9,.14,0x7a848e,.2,-.4,0,ku);cyl(.1,.5,0xe0453a,.42,-.8,0,ku).rotation.z=Math.PI/2;bewegt(ku,t2=>{ku.rotation.x=t2*.9});
    box(3.2,.12,.6,RM_H,0,.62,1.35,t,true);[-1,1].forEach(s=>{box(3.2,.2,.07,RM_HD,0,.72,1.35+s*.28,t);box(.1,.6,.5,RM_HD,s*1.4,.3,1.35,t)});[0xe0453a,0x2f8fd8,0xe0453a,0xe0453a,0xf7cc2e].forEach((c,i)=>sph(.25,c,-1.15+i*.57,.92,1.35,t));
    T.kasten(0,.25,4.1,2.9,0);const k=T.fig(2.75,.3,-1.5,10,{s:1});armSchwung(k,'ar',1.4,.5,1.8,0);const l=T.fig(-.3,2.6,3.14,13,{s:1});armSchwung(l,'ar',2.4,.3,2.6,1)}
  /* Würfeltisch: zwei große Würfel hüpfen */
  {const T=rmIn(R,8.2,.4,0),t=T.g;bwRund(t,1.9,.16,0x2f8fd8,0,1.02,0,true);bwRund(t,1.6,.05,0x8fd0f0,0,1.11,0);const r=rmRing(t,1.82,.14,0xf7cc2e,0,1.16,0,24);r.rotation.x=Math.PI/2;cyl(.4,.95,RM_H,0,.5,0,t,true);bwRund(t,1,.14,RM_HD,0,.08,0);T.k(0,0,1.95);
    [[-.5,.15,5,0xfaf8f0,0],[.55,-.2,3,0xe0453a,1]].forEach(q=>{const a=grp(q[0],1.14,q[1],t),b=grp(0,.35,0,a);llWuerfel(b,0,-.35,0,.7,q[2],q[3],0,q[4]?0xfaf8f0:0x2a2a2e);bewegt(b,t2=>{const u=(t2*.42+q[4]*.12)%1,f=u<.5?Math.abs(Math.sin(u*Math.PI*4))*(1-u*1.4):0;b.position.y=.35+f*1.3;b.rotation.x=u<.5?u*Math.PI*8:0;b.rotation.z=u<.5?u*Math.PI*4:0})});
    const c=cyl(.26,.6,RM_H,.1,1.35,1.05,t,true);c.rotation.z=1.2;[[0,2.7,3.14,0],[2.4,-1.2,-1.1,4],[-2.2,-1.5,.97,11]].forEach((p,i)=>{const k=T.fig(p[0],p[1],p[2],p[3],{s:i===1?1.3:1});armSchwung(k,i%2?'al':'ar',1.5,.5,2.2+i*.5,i)})}
  /* Säulen aus Klötzen: 18 Würfe, Augenzahl 1 bis 6 */
  {const S=rmIn(R,7.4,6.6,-.65),s=S.g;box(4.5,.5,1.7,RM_H,0,.25,0,s,true);box(4.6,.1,1.8,dk(RM_H,1.15),0,.52,0,s,true);[3,4,2,4,3,2].forEach((n,i)=>{const x=-1.8+i*.72;llKlotz(s,x,.57,.5,.56,String(i+1),LLF[i],0);for(let k=0;k<n;k++){S.i('box',x,.57+.27+k*.56,-.3,.52,.52,.52,LLF[i]);if(k)S.i('box',x,.57+k*.56,-.3,.44,.05,.44,0xfaf8f0)}});S.kasten(0,0,4.7,1.9,0);const k=S.fig(-2.9,-.6,1.4,14,{s:1});armSchwung(k,'ar',1.9,.25,1.7,0);S.i('box',3.1,.27,.3,.52,.52,.52,LLF[2],.5);S.i('box',3.3,.27,-.6,.52,.52,.52,LLF[4],.2);S.k(3.2,-.1,.6)}
  /* Wendeplättchen werfen: rot oder blau; sechs liegen rot, vier blau */
  {const T=rmIn(R,-7,6.6,.6),t=T.g;bwRund(t,2.3,.06,0x8ad0a8,0,.15,0);const pl=(x,z,c)=>{T.i('cyl',x,.2,z,.4,.05,.4,c?0x2f8fd8:0xe0453a);T.i('cyl',x,.25,z,.4,.05,.4,c?0xe0453a:0x2f8fd8)};[[-1.5,.2,1],[-.9,-1.2,0],[.1,-1.6,1],[1.1,-1,1],[1.6,.1,0],[1.2,1.2,1],[.2,1.5,0],[-.9,1.2,1],[-.4,.3,1],[.6,-.1,0]].forEach(p=>pl(p[0],p[1],p[2]));
    const w=grp(0,2,0,t);cyl(.62,.09,0xe0453a,0,.045,0,w,true);cyl(.62,.09,0x2f8fd8,0,-.045,0,w,true);bewegt(w,t2=>{const u=(t2*.45)%1;w.position.set(-2.1+u*2.2,1.5+Math.sin(u*Math.PI)*3-u*1.2,0);w.rotation.x=u*Math.PI*5;w.rotation.z=.2});
    const k=T.fig(-2.95,0,1.57,7,{s:1});armSchwung(k,'ar',1.9,.7,2.83,-1.4);const l=T.fig(1.1,-2.9,-.3,12,{s:1});l.ar.rotation.x=-1;armSchwung(l,'al',1.1,.2,2,0)}
  /* Wimpelkette über dem Eingang, Ballons */
  [-4.6,4.6].forEach((x,i)=>{llStift(g,x,9.6,6.6,.26,LLF[i*4]);R.k(x,9.6,.45)});rmKette(g,[-4.6,5.7,9.6],[4.6,5.7,9.6],12,.9);
  [[-4.6,9.6],[4.6,9.6]].forEach((p,k)=>{const b=grp(p[0],4.4,p[1],g);for(let i=0;i<3;i++){const a=i*2.1+k;deStab(b,[0,-1.6,0],[Math.cos(a)*.6,.9+i*.35,Math.sin(a)*.5],.02,0xf6ecd2);sph(.45,LLF[(i*3+k*2+2)%8],Math.cos(a)*.65,1.4+i*.35,Math.sin(a)*.55,b,1,1.2,1)}bewegt(b,t=>{b.rotation.z=Math.sin(t*1.1+k)*.08;b.rotation.x=Math.cos(t*.9+k)*.06})});
  rmGruen(R,[[-6.6,-10,1,.8],[6.6,-10,1,.8],[-11.4,-2.6,2,.75],[11.6,-2.6,0,.75],[-11.2,4.2,8,.9],[11.3,4.4,8,.9],[0,-11.9,9,1],[-2.6,-11.7,9,1],[2.6,-11.7,9,1],[-3.8,12,9,.8],[3.9,12,9,.8]]);deRand(R,40,11.9,13.6)}

/* ---------- Diagramm-Garten: Säulendiagramm aus Hecken, Kreisdiagramm als Beet, Bilddiagramm aus Obst, Liniendiagramm aus Sonnenblumen ---------- */
function ortDiagramm(){const R=rahmen('Diagramm-Garten'),g=R.g,E=.88,Y0=.36;
  R.sch(0,0,11.8,0x9ccc6a,.04);R.sch(0,.6,8.6,0xeadcb4,.08);for(let i=0;i<38;i++){const a=i*2.4,q=Math.sqrt(i/38)*8.1;R.i('cyl',Math.cos(a)*q,.1,.6+Math.sin(a)*q,.48,.04,.48,i%2?0xd8c694:0xf4ead0)}
  /* Beet mit Gitter und Skala 0 bis 6 */
  box(16,Y0,2.3,0x8a5f3c,0,Y0/2,-8,g,true);[-1,1].forEach(s=>box(16.2,Y0+.1,.14,RM_H,0,(Y0+.1)/2,-8+s*1.2,g));for(let k=0;k<=6;k++)box(15.4,.07,.08,0xfaf8f0,.2,Y0+k*E,-9.02,g);for(let i=0;i<9;i++)box(.09,6*E+.3,.08,0xfaf8f0,-7.4+i*1.9,Y0+3*E,-9.1,g);
  box(1,Y0+6*E+.55,.16,0xfdf6e4,-8.62,(Y0+6*E+.55)/2,-8,g,true);box(1.16,.14,.34,RM_H,-8.62,Y0+6*E+.6,-8,g);for(let k=0;k<=6;k++)box(.2,.06,.04,0x2a3a5a,-8.24,Y0+k*E,-7.91,g);for(let k=0;k<=6;k++)llZeichen(g,String(k),-8.72,Math.max(.05,Y0+k*E-.28),-7.89,.56,.06,0x2a3a5a,0,.08);
  R.kasten(0,-8,16.2,2.6,0);R.k(-8.6,-8,.6);
  /* Säulen: Höhe = Anzahl der Dinge auf dem Tisch davor */
  const N=[4,6,3,2,5],F=[0xf2902a,0xec6aa8,0x2f8fd8,0xf7cc2e,0xe0453a],Gr=[0x3f8f3a,0x4a9c44,0x358034,0x56a84a,0x3a8a4a];
  N.forEach((n,i)=>{const x=-5.6+i*2.95;for(let k=0;k<n;k++){const y=Y0+(k+.5)*E;box(1.6,E-.08,1.5,Gr[i],x,y,-7.9,g,true);box(1.7,.09,1.6,F[i],x,Y0+(k+1)*E-.045,-7.9,g);for(let j=0;j<5;j++)R.i('blm',x-.62+j*.31,y+((j*3+k)%4-1.5)*.17,-7.1,.11,.11,.08,F[i]);for(let j=0;j<3;j++){R.i('blm',x-.5+j*.5,y+((j+k)%3-1)*.2,-8.7,.11,.11,.08,F[i])}}for(let j=0;j<6;j++)R.i('blm',x-.55+(j%3)*.55,Y0+n*E+.08,-8.3+Math.floor(j/3)*.8,.2,.15,.2,F[i]);
    const t=grp(x,0,-5.1,g);box(1.8,.34,2.4,RM_H,0,.17,0,t,true);box(1.64,.04,2.24,dk(F[i],1.15),0,.35,0,t);R.kasten(x,-5.1,1.85,2.4,0);
    for(let k=0;k<n;k++){const a=x-.4+(k%2)*.8,z=-5.85+Math.floor(k/2)*.75,y=.37;
      if(i===0){R.i('sphT',a,y+.24,z,.33,.25,.33,0xf2902a);R.i('sphT',a,y+.25,z,.2,.27,.36,0xe07a1a);R.i('cyl',a,y+.54,z,.05,.16,.05,0x4a7a2a)}
      else if(i===1){R.i('cyl',a,y+.18,z,.23,.36,.23,0xc0603a);R.i('cyl',a,y+.37,z,.27,.08,.27,0xd0704a);R.i('cyl',a,y+.55,z,.04,.36,.04,0x3f9a46);R.i('sph',a,y+.76,z,.2,.14,.2,0xec6aa8)}
      else if(i===2){R.i('cyl',a,y+.24,z,.24,.44,.24,0x2f8fd8);R.i('cyl',a,y+.47,z,.18,.06,.18,0x9ad4f4);deStab(g,[a+.18,y+.15,z],[a+.44,y+.55,z],.045,0x2f8fd8);sph(.08,0x2f8fd8,a+.45,y+.56,z,g);const h=rmRing(g,.2,.03,0x1f6fb0,a-.26,y+.3,z,12);h.scale.y*=1.1}
      else if(i===3){[-.13,.13].forEach(q=>{R.i('cyl',a+q,y+.3,z-.06,.11,.5,.11,0xf7cc2e);R.i('box',a+q,y+.08,z+.06,.2,.16,.4,0xf7cc2e);R.i('cyl',a+q,y+.54,z-.06,.12,.05,.12,0xfaf8f0)})}
      else{R.i('cyl',a,y+.2,z,.11,.4,.11,0xf6f0dc);R.i('sphT',a,y+.42,z,.3,.2,.3,0xe0303a);[[.12,.12],[-.14,.05],[.02,-.16]].forEach(q=>R.i('blm',a+q[0],y+.58,z+q[1],.05,.05,.05,0xffffff))}}});
  /* Kreisdiagramm: Hälfte rot (8), Viertel gelb (4), Achtel blau (2), Achtel weiß (2); 16 Stäbe am Rand */
  {const K=rmIn(R,-6.2,1.9,0),k=K.g;bwRund(k,3.1,.3,RM_H,0,.15,0,true);let a0=Math.PI/2;[[8,0xe0453a],[4,0xf7cc2e],[2,0x2f8fd8],[2,0xfaf8f0]].forEach((s,j)=>{const w=s[0]*Math.PI/8;rmKeil(k,2.8,.14,w-.0001*(j+1),a0,0,.28,0,dk(s[1],.8),false);const n=s[0]*7;for(let i=0;i<n;i++){const q=Math.sqrt((i+.6)/n)*2.4+.18,b=a0+.12+((i*.618)%1)*(w-.24),d=rmRi(b);if(q<.5&&s[0]<8)continue;K.i('cyl',d[0]*q,.56,d[1]*q,.03,.3,.03,0x3f9a46);K.i('blm',d[0]*q,.74,d[1]*q,.21,.15,.21,s[1]);if(i%4===0)K.i('sph',d[0]*q+.1,.48,d[1]*q+.08,.2,.09,.16,0x4aa040)}
      for(let i=0;i<s[0];i++){const d=rmRi(a0+(i+.5)*Math.PI/8);K.i('cyl',d[0]*2.95,.65,d[1]*2.95,.07,.9,.07,0xfaf8f0);K.i('sphT',d[0]*2.95,1.16,d[1]*2.95,.2,.2,.2,s[1])}const d=rmRi(a0),b=box(2.9,.3,.12,RM_HD,d[0]*1.45,.42,d[1]*1.45,k);b.rotation.y=a0;a0+=w});sph(.22,RM_HD,0,.6,0,k);K.k(0,0,3.1);
    const m=euR(R,-3.2,5.2,-2.4,5,{s:1});armSchwung(m,'ar',1.5,.3,2,0);const n=euR(R,-9.7,3.9,2.1,2,{s:1.3,schuerze:1,hut:'hut',hutf:0xe8c870});const ka=grp(0,-.9,.16,n.ar);cyl(.26,.42,0x3fae55,0,0,.05,ka);deStab(ka,[0,0,.2],[0,.2,.75],.05,0x3fae55);n.ar.rotation.x=-1.1;const tr=[];for(let i=0;i<5;i++)tr.push(sph(.06,0x7ac0f0,0,0,0,k));const p=[-2.25,.9];bewegt(tr[0],t=>{tr.forEach((q,i)=>{const f=(t*1.1+i/5)%1;q.position.set(p[0]+f*.5,1.6-f*.8,p[1]-f*.2)})});tr.forEach(q=>{q.userData.frei=1})}
  /* Bilddiagramm: ein Obst steht für ein Kind (Apfel 5, Birne 3, Banane 4, Erdbeere 6) */
  {const S=rmIn(R,8.1,.6,-1.05),s=S.g;box(5.5,4.3,.12,0xfdf6e4,0,2.5,-.3,s,true);for(let i=0;i<5;i++)box(5.7,.12,.8,RM_H,0,.42+i*1.04,.02,s,true);[-2.85,2.85].forEach(x=>box(.16,4.9,.85,RM_H,x,2.45,0,s,true));for(let i=0;i<7;i++)box(.05,4.1,.04,0xd8c8a0,-1.8+i*.75,2.5,-.21,s);for(let i=0;i<4;i++)for(let j=0;j<6;j++)box(.86,.86,.04,[0xe0453a,0xf7cc2e,0x3fae55,0x2f8fd8][(i+j)%4],-2.3+j*.92,.95+i*1.04,-.38,s);
    [[0,5],[1,3],[3,4],[4,6]].forEach((o,i)=>{const y=.48+(3-i)*1.04;box(.66,.8,.06,[0xe0453a,0x9aa82a,0xe8b020,0xd84a6a][i],-2.36,y+.45,-.2,s);const kf=grp(-2.36,y+.46,-.14,s);sph(.22,SZ_HAUT[i+1],0,0,0,kf,1,1.05,.4);sph(.23,HRF[(i*2)%6],0,.1,-.03,kf,1,.8,.35);[-1,1].forEach(q=>sph(.03,0x1a1a1a,q*.08,-.01,.09,kf));for(let j=0;j<o[1];j++)rmObst(S.i,s,o[0],-1.43+j*.75,y,.06,1.02)});S.kasten(0,-.05,6,1.1,0);
    const m=S.fig(-2.7,1.9,2.5,11,{s:1});armSchwung(m,'ar',1.7,.35,1.5,1);const n=S.fig(2.9,1.8,-2.5,9,{s:1.3});n.al.rotation.x=-1.1;const b=grp(0,-.85,.25,n.al);box(.6,.05,.75,0xd8a868,0,0,0,b);box(.5,.03,.62,0xfdfcf6,0,.04,0,b);armSchwung(n,'ar',1.1,.15,5,0)}
  /* Liniendiagramm: eine Sonnenblume wächst */
  {const S=rmIn(R,6,7.7,-.35),s=S.g,H=[.9,1.4,2.2,3.2,3.8];box(5.6,.34,.9,0x8a5f3c,0,.17,0,s,true);box(5.8,.4,.1,RM_H,0,.2,.48,s);box(5.8,.4,.1,RM_H,0,.2,-.48,s);[-1,1].forEach(q=>box(.1,.4,1,RM_H,q*2.85,.2,0,s));H.forEach((h,i)=>{const x=-2.2+i*1.1;cyl(.07,h,0x4a8a3a,x,h/2+.2,0,s);const r=.24+i*.08;rmRund(s,r,.1,0xf7cc2e,x,h+.2,.1);rmRund(s,r*.55,.16,0x6a4220,x,h+.2,.11);for(let k=0;k<8;k++){const a=k*.785;sph(r*.4,0xf7b81e,x+Math.cos(a)*r,h+.2+Math.sin(a)*r,.08,s,1,1,.3)}for(let k=0;k<i+1;k++)sph(.22,0x4a9a44,x+(k%2?.2:-.2),.55+k*h/(i+1.4),0,s,1,.25,.6);if(i)deStab(s,[x-1.1,H[i-1]+.2,-.12],[x,h+.2,-.12],.06,0xe0453a)});S.kasten(0,0,6,1.1,0);const m=S.fig(1.2,1.7,2.9,6,{s:1});const l=grp(0,-.85,.1,m.ar);box(.16,3.2,.05,0xf7cc2e,0,.9,0,l);for(let i=0;i<10;i++)box(i%5?.07:.13,.025,.06,0x3a3a40,.03,-.6+i*.32,0,l);m.ar.rotation.x=-1.2;l.rotation.x=1.2}
  /* Gärtnerin schneidet die Hecke, Kind misst mit der Latte, Rasensprenger */
  {const m=euR(R,8.2,-6,-2.2,1,{s:1.3,schuerze:1,hut:'hut',hutf:0xe8c870});m.al.rotation.x=-1.7;armSchwung(m,'ar',1.7,.22,5,0);const s=grp(0,-.85,.1,m.ar);[-.12,.12].forEach(x=>{const b=box(.06,.9,.1,0xc4ccd4,x,-.5,0,s);b.rotation.z=x*1.6});box(.3,.12,.12,0xe0453a,0,0,0,s);
   const k=euR(R,1.82,-6.3,3.0,12,{s:1});const l=grp(1.1,0,-6.55,g);box(.22,Y0+4*E,.08,0xf7cc2e,0,(Y0+4*E)/2,0,l,true);for(let i=0;i<=16;i++)box(i%4?.1:.2,.03,.1,0x3a3a40,.01,Y0+i*E/4-.015,0,l);k.al.rotation.x=-2;armSchwung(k,'ar',1.9,.3,1.6,0);R.k(1.1,-6.55,.2)}
  euLaeufer(R,[[-2.2,-2.6],[2.6,-2.6],[2.6,3.6],[-2.2,3.6]],1.7,0,heuteO(14,{s:1,korb:1}));
  {const s=grp(-9.4,0,-3.6,g);cyl(.3,.2,0x3a4a5a,0,.1,0,s);cyl(.06,.7,0x7a848e,0,.45,0,s);const d=grp(0,.82,0,s);box(1,.07,.07,0x7a848e,0,0,0,d);const T=[];for(let i=0;i<14;i++){const q=(i%7+1)/7,sd=i<7?1:-1;sph(.06,0x8fd0f6,sd*(.5+q*1.5),Math.sin(q*2.6)*.8-q*.35,-q*q*.5*sd,d)}bewegt(d,t=>{d.rotation.y=t*1.5});R.k(-9.4,-3.6,.5);for(let i=0;i<12;i++){const a=i*.523;R.i('blm',-9.4+Math.cos(a)*1.5,.4,-3.6+Math.sin(a)*1.3,.16,.12,.16,BLF[i%6]);R.i('cyl',-9.4+Math.cos(a)*1.5,.2,-3.6+Math.sin(a)*1.3,.03,.4,.03,0x3f9a46)}}
  {const q=R.P(-6,2);biene(q[0],q[1],2,1.6,0,false);falter(R.P(0,-6)[0],R.P(0,-6)[1],4,2.4,1,0xf6d030);falter(R.P(5,6)[0],R.P(5,6)[1],2.6,3,2,0xf47ab0);llFliegt(R.P(0,0)[0],R.P(0,0)[1],7,8,1,.45,1)}
  {const p=R.P(-6.4,8.2);llLinealbank(g,-6.4,8.2,2.4,3);R.kasten(-6.4,8.2,3.1,1,2.4);euFig(-6.2,8.1,2.4,heuteO(16,{sitzt:1,y:.67,hr:0xd8d4cc}),g)}
  rmGruen(R,[[-9.2,-1,8,.7],[9.8,-2.2,0,.7],[10.4,4.6,9,.9],[-9.8,6.4,9,.9],[-5,-10.4,9,1.1],[-1.8,-10.8,9,1.1],[1.8,-10.8,9,1.1],[5,-10.4,9,1.1],[-3.6,11,9,.8],[3.8,11,9,.8]]);deRand(R,40,10.9,12.6)}

/* ---------- Geldmarkt: Riesen-Sparschwein mit Münzbahn, Marktstände, Münzstapel, Spielgeld, Wechseltisch, Kasse ---------- */
function rmSchwein(par,s,col){const g=grp(0,0,0,par);g.scale.setScalar(s);const K=(r,c,x,y,z,a,b,d)=>{const m=mesh(bwGeo('rmFein',()=>new THREE.SphereGeometry(1,s>.5?22:8,s>.5?14:6)),c,x,y,z,r*(a||1),r*(b||1),r*(d||1),g,true);return m},D=dk(col,.86);
  K(3.3,col,0,4.3,0,1.27,1,1);[[2.1,1.5],[2.1,-1.5],[-2.1,1.5],[-2.1,-1.5]].forEach(p=>{cyl(.85,2.2,col,p[0],1.2,p[1],g,true);cyl(.9,.35,D,p[0],.18,p[1],g)});
  const k=grp(3.7,5,0,g);K(2.1,col,3.7,5,0,1,1,1);const r=cyl(.95,.9,D,2,-.35,0,k,true);r.rotation.z=Math.PI/2;const r2=cyl(.82,.1,dk(col,1.12),2.46,-.35,0,k);r2.rotation.z=Math.PI/2;[-1,1].forEach(q=>{sph(.17,0x8a3a50,2.5,-.3,q*.32,k,.4,1.2,1);const e=cone(.62,1.2,D,.1,2,q*1.15,k,true);e.rotation.x=q*.5;sph(.34,0xffffff,1.62,.62,q*.82,k,.6,1,1);sph(.19,0x1a1a22,1.82,.64,q*.86,k,.5,1,1);sph(.36,0xf6788e,1.35,-.55,q*1.45,k,.8,.7,.4)});
  for(let i=0;i<5;i++){const a=-.8+i*.4;sph(.07,0x8a3a50,1.98-Math.abs(i-2)*.08,-1.16-Math.cos(a)*.14+.12,Math.sin(a)*.72,k)}
  const t=rmRing(g,.5,.15,D,-4.35,4.9,0,16);t.rotation.y=.5;box(2.6,.12,.62,D,0,7.57,0,g);box(2.2,.16,.34,0x3a1a28,0,7.58,0,g);return g}
/* Spielgeldschein, hängt an zwei Klammern; Zahl und Muster auf beiden Seiten */
function rmSchein(par,x,y,z,wert,col,art){const g=grp(x,y,z,par);box(2.5,1.35,.05,col,0,-.72,0,g,true);box(2.3,1.15,.07,dk(col,1.35),0,-.72,0,g);[-.9,.9].forEach(q=>box(.12,.34,.16,RM_HD,q,.02,0,g));[0,Math.PI].forEach(a=>{const q=grp(0,-.72,0,g);q.rotation.y=a;llWort(q,wert,-.55,-.4,.05,.8,.03,dk(col,.55),0,.085);box(.8,.95,.05,col,.62,0,.03,q);rmZeichen(q,art,.62,0,.06,.27,0xfdfaf0,.04)});bewegt(g,t=>{g.rotation.x=Math.sin(t*1.3+x*.7)*.16});return g}
function ortGeldmarkt(){const R=rahmen('Geldmarkt mit Riesen-Sparschwein'),g=R.g;
  R.sch(0,0,14.7,0xd8c8a0,.04);R.sch(0,0,11.6,0xe6b48a,.09);for(let i=0;i<60;i++){const a=i*2.4,q=Math.sqrt(i/60)*11;R.i('box',Math.cos(a)*q,.11,Math.sin(a)*q,1.1,.04,.8,[0xdca478,0xeec29c,0xe0ac82][i%3],a)}for(let i=0;i<36;i++){const a=i/36*6.283;R.i('cyl',Math.cos(a)*12.6,.1,Math.sin(a)*12.6,.5,.08,.5,i%2?0xf0bc2e:0xd07a3a)}
  /* Sparschwein auf rundem Podest, Münzbahn vom Türmchen zum Schlitz */
  {const P=rmIn(R,0,-7.4,-.3),p=P.g;bwRund(p,5.6,.5,0x7a55c8,.4,.25,0,true,4);bwRund(p,5.2,.1,0xf7cc2e,.4,.53,0,false,3.6);const s=rmSchwein(p,1,0xf48aa8);s.position.y=.5;
    /* Blumenmuster auf dem Bauch */[[-1.9,4.4],[0,4],[1.5,5.4],[-.6,6]].forEach((q,i)=>[-1,1].forEach(sd=>{const z=Math.sqrt(Math.max(0,1-(q[0]/4.19)**2-((q[1]-4.3)/3.3)**2))*3.3,b=grp(q[0],q[1]+.5,sd*z,p);b.rotation.y=sd>0?q[0]*.18:Math.PI-q[0]*.18;b.rotation.x=-(q[1]-4.3)*.28*1;for(let k=0;k<5;k++){const a=k*1.257;sph(.3,[0xfaf8f0,0xf7cc2e,0x8fd0f0,0xfaf8f0][i],Math.cos(a)*.36,Math.sin(a)*.36,0,b,1,1,.35)}sph(.22,[0xf7cc2e,0xe0453a,0xfaf8f0,0x7a55c8][i],0,0,.06,b,1,1,.5)}));
    const A=[-8.6,11.4],B=[-1.5,9.6],w=Math.atan2(B[1]-A[1],B[0]-A[0]),l=Math.hypot(B[0]-A[0],B[1]-A[1]),b=grp((A[0]+B[0])/2,(A[1]+B[1])/2,0,p);b.rotation.z=w;box(l,.14,.9,0x2f8fd8,0,-.08,0,b,true);[-1,1].forEach(q=>box(l,.5,.1,0xf7cc2e,0,.14,q*.42,b,true));
    [-1,1].forEach(q=>{llStift(p,-8.9,q*.95,10.9,.32,q<0?0xe0453a:0x3fae55);P.k(-8.9,q*.95,.45)});[3,6,9].forEach(y=>box(.16,.16,1.9,RM_H,-8.9,y,0,p));[[4.6,-.8],[7.6,.8]].forEach(q=>deStab(p,[-8.9,q[0]-1.4,q[1]],[-8.9,q[0]+1.2,-q[1]],.07,RM_H));{const h=grp(-9.2,10.9,0,p);box(2.4,2.5,2.2,0xfaf0d8,0,1.2,0,h,true);box(.1,2,1.3,0x3a3040,1.18,1.5,0,h);deDach(h,0,2.45,0,2.6,2.6,1.2,0xe0453a,0xfaf0d8);box(.8,.9,.1,0x8fd0f0,-.2,1.4,1.1,h);box(.8,.9,.1,0x8fd0f0,-.2,1.4,-1.1,h);box(2.8,.2,2.6,RM_H,0,-.08,0,h,true)}
    llStift(p,-4.9,-.75,10.1,.2,0xf2902a);llStift(p,-4.9,.75,10.1,.2,0xf2902a);box(.2,.2,1.6,RM_H,-4.9,9.9,0,p);
    /* Münzen rollen über die Bahn und fallen in den Schlitz */
    [1,2,5].forEach((v,i)=>{const r=.92*RM_MR[v]/.88,q=grp(0,0,0,p),m=rmMuenze(q,0,0,0,r,v,0,.2);bewegt(q,t=>{const u=(t*.16+i/3)%1;if(u<.62){const f=u/.62,e=f*f*.5+f*.5,x=A[0]-.5+(B[0]-A[0]+.5)*e;q.position.set(x,A[1]+(B[1]-A[1])*(x-A[0])/(B[0]-A[0])+r+.02,0);q.rotation.z=-(x-A[0])/r}else{const f=Math.min(1,(u-.62)/.16),x=B[0]+1.5*f;q.position.set(x,B[1]+r-f*f*5.4,0);q.rotation.z=-(x-A[0])/r*.9}})});
    P.kasten(.4,0,10.6,7.4,0);P.k(-4.9,0,1);const ki=P.fig(2.6,4.6,2.6,5,{s:1});armSchwung(ki,'ar',2.6,.3,4,0);const ki2=P.fig(-3.2,4.7,2.9,8,{s:1.3});ki2.ar.rotation.x=-2.2}
  /* Münzstapel, alle zusammen gleich viel wert: 10 mal 1, 5 mal 2, 2 mal 5, 1 mal 10 */
  {const X=[-5.4,-1.75,1.75,5.4];[[1,10],[2,5],[5,2],[10,1]].forEach((q,i)=>{const r=1.15*RM_MR[q[0]],c=rmMF(q[0]);bwRund(g,1.2,.1,0xfaf0d8,X[i],.16,.4);for(let k=0;k<q[1];k++){const x=X[i]+((k*7)%3-1)*.03;bwRund(g,r,.21,dk(c,k%2?.78:.88),x,.32+k*.24,.4,true);bwRund(g,r*.96,.03,c,x,.44+k*.24,.4)}const y=.21+q[1]*.24;llWort((()=>{const f=grp(X[i]+(((q[1]-1)*7)%3-1)*.03,y+.04,.4+r*.5,g);f.rotation.x=-Math.PI/2;return f})(),String(q[0]),0,0,0,r,.04,0x5a3a12,0,.08);R.k(X[i],.4,.95)});[-3.58,0,3.58].forEach(x=>llFlach(g,'=',x,.14,.4,1.5,0x7a55c8,0,.08))}
  /* Obststand */
  {const S=rmStand(R,-10.3,2.6,1.05,0xe0453a,0xfaf8f0);[[0,'1'],[1,'2'],[2,'1'],[3,'2']].forEach((o,i)=>rmKiste(S,-1.68+i*1.12,1.15,.8,o[0],o[1],[0xe0453a,0x9aa82a,0xf2902a,0xe8b020][i]));for(let i=0;i<9;i++)rmObst(S.i,S.g,[4,0,2][i%3],-1.9+i*.47,1.26,-1.1,.62);const v=euFig(S.P(0,-.3)[0],S.P(0,-.3)[1],1.05,heuteO(3,{s:1.3,schuerze:1}),g);armSchwung(v,'ar',1.4,.25,1.6,0);const k=S.fig(.8,2.7,3.0,1,{s:1.3,korb:1});armSchwung(k,'al',1.5,.25,1.8,0);korbS(S.g,-2.9,0,1.6,0xd8302a,1.3);S.k(-2.9,1.6,.6);korbS(S.g,2.9,0,1.4,0xf2902a,1.2);S.k(2.9,1.4,.6)}
  /* Spielzeugstand: Kreisel dreht sich */
  {const S=rmStand(R,10.3,2.6,-1.05,0x2f8fd8,0xf7cc2e),s=S.g;rmStoff(s,0,-1.85,1.15,.8,.72,0xb07a42,.1);llKarte(s,'5',-1.85,1.15,1.27,.42,0xe0453a,0);
    {const a=grp(-.75,1.15,.8,s);box(.9,.26,.46,0xe0453a,0,.25,0,a,true);box(.46,.24,.42,0x8fd0f0,-.05,.48,0,a);[-.27,.27].forEach(x=>[-.23,.23].forEach(z=>{cyl(.13,.08,0x2a2a2e,x,.13,z,a).rotation.x=Math.PI/2}));llKarte(s,'2',-.75,1.15,1.27,.42,0x2f8fd8,0)}
    {const a=grp(.3,1.2,.85,s);cone(.36,.5,0x7a55c8,0,.25,0,a).rotation.x=Math.PI;cyl(.36,.12,0xf7cc2e,0,.54,0,a);cyl(.04,.3,RM_HD,0,.72,0,a);[0,2.1,4.2].forEach(q=>sph(.08,0xe0453a,Math.cos(q)*.3,.6,Math.sin(q)*.3,a));bewegt(a,t=>{a.rotation.y=t*7;a.rotation.z=Math.sin(t*2)*.1})}
    sph(.34,0x3fae55,1.15,1.49,.75,s);sph(.345,0xfaf8f0,1.15,1.49,.75,s,.35,1,1);llKarte(s,'1',1.15,1.15,1.27,.42,0x3fae55,0);rmStoff(s,2,1.9,1.15,.8,.6,0x8aa8d0,-.15);
    for(let i=0;i<4;i++)rmStoff(s,[1,3,4,0][i],-1.75+i*1.15,1.25,-1.1,.62,[0xf2a8c4,0xf2902a,0xf7d23e,0x7ac0b0][i],0);const v=euFig(S.P(.4,-.25)[0],S.P(.4,-.25)[1],-1.05,heuteO(10,{s:1.3,schuerze:1,hr:0xc8c4bc}),g);armSchwung(v,'al',1.5,.25,1.4,1);const k=S.fig(-.7,2.7,3.1,13,{s:1});armSchwung(k,'ar',1.7,.3,2,0);S.fig(.9,2.9,-2.9,6,{s:1,ruck:LLF[2]})}
  /* Bücherstand */
  {const S=rmStand(R,-11,-5,1.35,0x3fae55,0xfaf8f0),s=S.g;let n=0;[-1.8,-.65,.55,1.7].forEach((x,i)=>{let y=1.15;for(let k=0;k<2+i%2*2;k++){const h=.16+((k+i)%2)*.05;llBuch(s,x,y,.78,.85,.66,h,LLF[(n++*3)%8],(k%3-1)*.12);y+=h}});llKarte(s,'5',-1.22,1.15,1.1,.46,0x3fae55,0);llKarte(s,'2',1.12,1.15,1.1,.46,0x7a55c8,0);for(let i=0;i<15;i++){const h=.7+(i*5%4)*.1;box(.22,h,.4,LLF[(i*3)%8],-1.95+i*.28,1.25+h/2,-1.1,s)}const v=euFig(S.P(-.3,-.25)[0],S.P(-.3,-.25)[1],1.35,heuteO(7,{s:1.3,j:0x7a55c8}),g);v.ar.rotation.x=-1.2;v.al.rotation.x=-1.2;const b=grp(0,-.8,.3,v.ar);box(.7,.08,.5,0xe0453a,-.2,0,0,b);S.fig(.2,2.8,3.1,2,{s:1,ruck:LLF[4]})}
  /* Wechseltisch mit Wechsel-Tafel: 50 = 20 + 20 + 10 und 10 = 5 + 2 + 2 + 1 */
  {const S=rmIn(R,11,-5.2,-1.2),s=S.g;box(7,3.3,.16,0x3a5a8a,0,3.75,-1.3,s,true);[5.45,2.05].forEach(y=>box(7.2,.2,.36,RM_H,0,y,-1.3,s,true));[-1,1].forEach(q=>llStift(s,q*3.6,-1.3,6.3,.2,q<0?0xe0453a:0xf7cc2e));for(let i=0;i<10;i++)box(.5,3.2,.08,i%2?0x6a8ab8:0x8aa8d0,-2.97+i*.66,3.75,-1.42,s);
    const reihe=(y,L)=>{const k=6.5/L.reduce((p,q)=>p+q[2],0);let x=-3.25;L.forEach(q=>{x+=q[2]*k/2;if(q[1])rmMuenze(s,x,y,-1.16,.5*RM_MR[q[0]]+.08,q[0],0,.14);else llZeichen(s,q[0],x,y-.45*.62,-1.2,.62,.06,RM_CR,0,.08);x+=q[2]*k/2})};reihe(4.78,[[50,1,1.35],['=',0,.7],[20,1,1.25],['+',0,.62],[20,1,1.25],['+',0,.62],[10,1,1.15]]);reihe(3.5,[[10,1,1.15],['=',0,.65],[5,1,1.2],['+',0,.5],[2,1,1.05],['+',0,.5],[2,1,1.05],['+',0,.5],[1,1,.95]]);
    tischL(s,0,.7,3.8,1.2,RM_H,0);box(3.7,.6,.06,0x7a55c8,0,.7,1.25,s);[[-1.4,5,1],[-.9,4,2],[-.35,3,5],[.25,5,10],[.85,3,20],[1.45,2,50]].forEach(q=>{for(let k=0;k<q[1];k++)S.i('cyl',q[0],1.05+k*.09,.7,.27*RM_MR[q[2]],.07,.27*RM_MR[q[2]],dk(rmMF(q[2]),k%2?.85:1))});S.kasten(0,.7,3.9,1.3,0);S.kasten(0,-1.3,7.5,.7,0);const v=euFig(S.P(-1.2,-.35)[0],S.P(-1.2,-.35)[1],-1.2,heuteO(12,{s:1.3,j:0x2a8a8a}),g);armSchwung(v,'ar',1.3,.2,2.4,0);const k=S.fig(1.5,2.2,3.1,11,{s:1});armSchwung(k,'ar',1.4,.2,1.8,1)}
  /* Wäscheleine mit Spielgeld */
  {const L=[[5.2,-12.9],[11.4,-9.9]],r=-Math.atan2(L[1][1]-L[0][1],L[1][0]-L[0][0]),S=rmIn(R,(L[0][0]+L[1][0])/2,(L[0][1]+L[1][1])/2,r+.0),s=S.g;[-1,1].forEach(q=>{llStift(s,q*5.8/1.0,0,5.6,.24,q<0?0xec6aa8:0x20a8a0)});deStab(s,[-5.8,4.3,0],[5.8,4.3,0],.035,0xf6ecd2);[['5',0x3fae55,0],['10',0xe0655a,1],['20',0x4a98e0,2],['50',0xf2a030,3]].forEach((q,i)=>rmSchein(s,-4.1+i*2.75,4.25,0,q[0],q[1],q[2]));S.k(-5.8,0,.4);S.k(5.8,0,.4)}
  /* Kasse: 2 + 5 = 7 */
  {const S=rmIn(R,-6.9,8.6,.5),s=S.g;box(4.2,1,1.2,0x7a55c8,0,.5,0,s,true);box(4.4,.14,1.4,RM_H,0,1.06,0,s,true);for(let i=0;i<5;i++)rmZeichen(s,i%4,-1.6+i*.8,.5,.62,.2,[0xf7cc2e,0xfaf8f0][i%2],.05);const k=grp(1,1.13,0,s);box(1.7,.35,1.1,0xe0453a,0,.18,0,k,true);const u=box(1.6,.5,.8,0xe0453a,0,.5,-.1,k,true);u.rotation.x=.35;box(1.9,.75,.22,0xe0453a,0,1.15,-.35,k,true);box(1.7,.56,.06,0x1e3a2e,0,1.15,-.23,k);llWort(k,'2+5=7',0,.96,-.19,.46,.04,0x9af0a0,0,.075);for(let i=0;i<12;i++){const b=box(.2,.08,.15,i===11?0x3fae55:0xfaf8f0,-.45+(i%4)*.3,.78-Math.floor(i/4)*.07,.0+Math.floor(i/4)*.2,k);b.rotation.x=.35}box(1.5,.2,.1,0xc4ccd4,0,.17,.56,k);
    rmObst(S.i,s,0,-1.7,1.13,-.1,.7);rmObst(S.i,s,0,-1.3,1.13,-.25,.7);llKarte(s,'2',-1.5,1.13,.4,.46,0xe0453a,0);llBuch(s,-.5,1.13,-.12,.8,.6,.2,0x2f8fd8,.15);llKarte(s,'5',-.5,1.13,.4,.46,0x2f8fd8,0);S.kasten(0,0,4.5,1.5,0);const v=S.fig(.2,-1.4,0,15,{s:1.3,schuerze:1});armSchwung(v,'ar',1.25,.2,3.4,0);const c=S.fig(-1,1.75,3.0,17,{s:1.3,korb:1});armSchwung(c,'al',1.4,.2,1.4,0)}
  /* Bank mit Kind und kleinem Sparschwein, Kundin geht umher */
  {llLinealbank(g,7.2,8.9,-2.5+Math.PI,3.4);R.kasten(7.2,8.9,3.5,1,-2.5+Math.PI);const a=-2.5+Math.PI;const k=euFig(6.7,9.2,a,heuteO(9,{sitzt:1,y:.67,s:1}),g);k.ar.rotation.x=-.9;const s=rmSchwein(g,.11,0x8fd0f0);s.position.set(7.75,.68,8.55);s.rotation.y=-.6;const s2=rmSchwein(g,.22,0xf7cc2e);s2.position.set(9.6,.02,8.2);s2.rotation.y=-2.2;R.k(9.6,8.2,1)}
  euLaeufer(R,[[-3.6,3.4],[3.6,3.4],[4.6,5.6],[0,6.2],[-3.8,5.4]],1.7,0,heuteO(4,{s:1.3,korb:1}));
  {euTier(R,hundM,5.6,4.6,-2.6,1.1,.5);const q=R.P(0,-4);flieger(q[0],q[1],9,13.5,0,.4,SV[0][0],SV[0][1])}
  rmGruen(R,[[-13.2,-.8,3,.75],[14,-.4,8,.7],[0,-13.6,0,.85],[-3.4,-13.2,2,.8],[2.9,-13.4,8,1],[-11.4,-9.4,8,1],[-11.6,7.2,9,1],[11.8,6.6,9,1],[-4,13.4,8,.8],[4.2,13.2,8,.8]]);deRand(R,44,13.8,15.4)}

/* ---------- Torten-Bäckerei der Brüche: Tortenhaus zum Hineingehen, Riesentorten in 2, 3, 4, 6 und 8 gleichen Stücken, Pizza in Vierteln ---------- */
/* Torte aus n gleichen Stücken, ein Stück (Nummer 0) nach vorn (+z) herausgezogen; f = [Teig, Creme, Guss, Frucht] */
function rmTorte(par,x,y,z,r,n,f,raus){const g=grp(x,y,z,par),w=Math.PI*2/n;bwRund(g,r*1.2,.1,0xfaf8f0,0,.05,0,true);for(let i=0;i<n;i++){const m=-Math.PI/2+i*w,d=rmRi(m),q=i?.045*r:(raus||.42)*r,p=grp(d[0]*q,.1,d[1]*q,g),h=r*.2;
    rmKeil(p,r,h,w,m-w/2,0,0,0,f[0],true);rmKeil(p,r*.985,h*.45,w,m-w/2,0,h,0,f[1]);rmKeil(p,r,h,w,m-w/2,0,h*1.45,0,f[0],true);rmKeil(p,r*1.02,h*.5,w,m-w/2,0,h*2.45,0,f[2],true);
    const k=Math.max(1,Math.round(12/n)),top=h*2.95;for(let j=0;j<k;j++){const a=m-w/2+(j+.5)*w/k,e=rmRi(a);sph(r*.13,0xfdfaf0,e[0]*r*.8,top,e[1]*r*.8,p,1,.7,1);if(j===Math.floor(k/2))sph(r*.1,f[3],e[0]*r*.8,top+r*.12,e[1]*r*.8,p)}const e=rmRi(m);for(let j=0;j<3;j++)box(r*.12,r*.02,r*.04,[0xf7cc2e,0x2f8fd8,0xe0453a][j],e[0]*r*(.35+j*.09)+(j-1)*r*.05*e[1],top,e[1]*r*(.35+j*.09)-(j-1)*r*.05*e[0],p).rotation.y=j*1.3+i}return g}
function rmPizza(par,x,y,z,r){const g=grp(x,y,z,par);bwRund(g,r*1.2,.08,RM_H,0,.04,0,true);for(let i=0;i<4;i++){const w=Math.PI/2,m=-Math.PI/2+i*w,d=rmRi(m),q=i?.05*r:.4*r,p=grp(d[0]*q,.08,d[1]*q,g);rmKeil(p,r,.16,w,m-w/2,0,0,0,0xd8a050,true);rmKeil(p,r*.88,.05,w,m-w/2,0,.16,0,0xd8402a);rmKeil(p,r*.82,.04,w-.12,m-w/2+.06,0,.2,0,0xf7dc7a);[[.5,-.4],[.62,.35],[.28,.05]].forEach((t,j)=>{const e=rmRi(m+t[1]);cyl(r*.11,.05,[0xc83028,0xc83028,0x4a9a3a][j],e[0]*r*t[0],.26,e[1]*r*t[0],p)})}return g}
function ortTorten(){const R=rahmen('Torten-Bäckerei der Brüche'),g=R.g,RO=0xf48ab0,WA=0xfdf0d4,BR=0xc88a50;
  R.sch(0,0,13.7,0xd8c8a0,.04);R.sch(0,1.4,10.6,0xf6dce4,.09);for(let i=0;i<44;i++){const a=i*2.4,q=Math.sqrt(i/44)*10;R.i('cyl',Math.cos(a)*q,.11,1.4+Math.sin(a)*q,.5,.04,.5,[0xfaf0f2,0xeec4d2,0xf2e2c0][i%3])}
  /* Haus wie eine Torte: Boden, Wände aus Teig und Creme, Zuckergussdach mit Tropfen, Kerzen */
  const Z0=-10.4,Z1=-2.2,ZM=-6.3,X=8.4;box(17.2,.1,8.6,0xe8c890,0,.09,ZM,g);for(let i=0;i<8;i++)for(let j=0;j<4;j++)if((i+j)%2)R.i('box',-7.35+i*2.1,.155,Z0+1.2+j*2,2.08,.03,1.98,0xfaf6ea);
  box(17.2,4.8,.4,WA,0,2.4,Z0,g,true);[-1,1].forEach(s=>{box(.4,1.7,8.4,WA,s*X,.85,ZM,g,true);box(.4,1,8.4,WA,s*X,4.3,ZM,g,true);[[-9.6,1.8],[-6.3,1.1],[-2.9,1.6]].forEach(p=>box(.4,2.3,p[1],WA,s*X,2.8,p[0],g,true));[-7.75,-4.8].forEach(z=>{box(.5,.16,2.4,RO,s*X,1.75,z,g);box(.5,.16,2.4,RO,s*X,3.8,z,g);box(.1,2,.12,0xfaf8f0,s*X,2.8,z,g)});R.kasten(s*X,ZM,.5,8.6,0)});R.kasten(0,Z0,17.2,.6,0);
  [.75,2.1].forEach((y,i)=>{box(17.32,.5,.5,[BR,RO][i],0,y,Z0,g);if(!i)[-1,1].forEach(s=>box(.5,.5,8.5,BR,s*X,y,ZM,g))});
  /* Rückseite: zwei runde Fenster und Tür */
  {const h=deHinten(g,0,Z0-.22);[-5.4,5.4].forEach(x=>{rmRund(h,.9,.12,0xfaf8f0,x,2.95,.06);rmRund(h,.74,.16,0x8fc8e8,x,2.95,.07);box(1.5,.07,.2,0xfaf8f0,x,2.95,.07,h);box(.07,1.5,.2,0xfaf8f0,x,2.95,.07,h)});box(1.9,3.1,.12,RO,0,1.65,.06,h,true);box(1.6,2.9,.16,RM_H,0,1.55,.07,h);sph(.1,0xf7cc2e,.6,1.5,.2,h);[-2.6,2.6].forEach(x=>{box(1.6,.5,.6,RM_H,x,.3,.4,h);for(let i=0;i<4;i++)sph(.24,LLF[(i*2+(x>0?1:0))%8],x-.6+i*.4,.75,.4,h)});R.kasten(-2.6,Z0-.7,1.7,.7,0);R.kasten(2.6,Z0-.7,1.7,.7,0)}
  /* Zuckerstangen vorn, Dach */
  [-X,-3.3,3.3,X].forEach(x=>{for(let i=0;i<9;i++)cyl(.26,.54,i%2?0xe0453a:0xfaf8f0,x,.28+i*.54,Z1+.1,g,i%3===0);R.k(x,Z1+.1,.35)});
  box(18.2,.55,9.4,RO,0,5.05,ZM+.1,g,true);const tr=(x,z,h)=>{box(.8,h,.2,RO,x,4.85-h/2,z,g);const c=cyl(.4,.2,RO,x,4.85-h,z,g);c.rotation.x=Math.PI/2};for(let i=0;i<18;i++){tr(-8.6+i*1.012,Z1+.82,[.2,.6,.35,.8,.3][(i*3)%5]);tr(-8.6+i*1.012,Z0-.6,[.2,.6,.35,.8,.3][(i*2)%5])}[-1,1].forEach(s=>{for(let i=0;i<9;i++){const h=[.2,.6,.35,.7][(i*3)%4];box(.2,h,.8,RO,s*9.05,4.85-h/2,-10.2+i*1.0,g);cyl(.4,.2,RO,s*9.05,4.85-h,-10.2+i*1.0,g).rotation.z=Math.PI/2}});
  for(let i=0;i<26;i++)R.i('box',-8.4+((i*7)%26)*.67,5.36,-10.4+((i*11)%26)*.33,.5,.06,.14,LLF[i%8],i*1.1);
  bwRund(g,4.3,1.1,WA,0,5.85,ZM,true,3.2);bwRund(g,4.34,.24,BR,0,5.8,ZM,false,3.24);bwRund(g,4.5,.4,0xfaf8f0,0,6.5,ZM,true,3.4);bwRund(g,2.7,1,WA,0,7.15,ZM,true,2.1);bwRund(g,2.85,.4,RO,0,7.75,ZM,true,2.25);for(let i=0;i<14;i++){const a=i/14*6.283;sph(.42,0xfdfaf0,Math.cos(a)*3.75,6.85,ZM+Math.sin(a)*2.75,g,1,.8,1);if(i%2)sph(.3,0xe0303a,Math.cos(a)*3.75,7.2,ZM+Math.sin(a)*2.75,g)}
  {const fl=[];[-1.5,0,1.5].forEach((x,i)=>{cyl(.2,1.5,[0x2f8fd8,0xf7cc2e,0x3fae55][i],x,8.65,ZM,g,true);[.3,.8].forEach(q=>cyl(.215,.14,0xfaf8f0,x,8.1+q,ZM,g));const f=new THREE.Mesh(gCone,new THREE.MeshBasicMaterial({color:0xffc83a}));f.position.set(x,9.75,ZM);f.scale.set(.2,.6,.2);g.add(f);f.userData.frei=1;fl.push(f)});bewegt(fl[0],t=>{fl.forEach((f,i)=>{f.scale.y=.6+Math.sin(t*9+i*2)*.12;f.scale.x=.2+Math.sin(t*7+i)*.03})})}
  {cyl(.45,1.8,BR,6.6,6.1,-8.6,g,true);cyl(.56,.25,0xfaf8f0,6.6,7,-8.6,g);rauch(g,6.6,7.2,-8.6)}
  /* innen: Regal mit Broten, Ofen mit Glut, Rührmaschine, Arbeitstisch mit Pizza und Schokolade */
  {box(6.4,.12,.8,RM_H,-.4,1.9,Z0+.6,g,true);box(6.4,.12,.8,RM_H,-.4,2.9,Z0+.6,g,true);box(6.4,1.1,.8,RM_HD,-.4,.75,Z0+.6,g,true);for(let i=0;i<3;i++)box(1.9,.8,.05,RM_H,-2.5+i*2.1,.75,Z0+1.02,g);for(let i=0;i<8;i++)R.i('sphT',-3.3+i*.82,2.14,Z0+.6,.34,.2,.24,[0xc8843a,0xd89a50][i%2]);for(let i=0;i<7;i++){const x=-3.2+i*.92;if(i%2)cyl(.22,.5,[0xe0453a,0xf7cc2e,0x7a55c8][i%3],x,3.22,Z0+.6,g);else{cyl(.3,.1,0xd8a050,x,3.02,Z0+.6,g);sph(.28,[0xf48ab0,0xfaf8f0,0x8a5a3a,0xf7dc7a][i/2],x,3.14,Z0+.6,g,1,.7,1)}}for(let i=0;i<6;i++)cyl(.22,.4,[0xfaf8f0,0x8fd0f0][i%2],-3+i*1.05,1.5,Z0+.6,g);R.kasten(-.4,Z0+.7,6.6,1,0);
   /* Ofen rechts hinten */const o=grp(5.9,.12,-8.7,g);box(3.6,2.9,2.4,0xb8604a,0,1.45,0,o,true);for(let i=0;i<9;i++)box(.6,.28,.08,[0xd07a60,0xa85440][i%2],-1.4+(i%3)*1.2+(Math.floor(i/3)%2)*.3,.3+Math.floor(i/3)*1.15,1.2,o);box(3.8,.2,2.6,0x8a4434,0,2.95,0,o,true);box(2.2,1.1,.1,0x3a2018,0,1.55,1.2,o);const gl=new THREE.Mesh(gBox,new THREE.MeshBasicMaterial({color:0xff8a30}));gl.scale.set(1.9,.3,.06);gl.position.set(0,1.2,1.26);o.add(gl);bewegt(gl,t=>{gl.scale.y=.3+Math.sin(t*5)*.07+Math.sin(t*8.3)*.04});[-.6,0,.6].forEach(x=>sph(.24,0xd89a50,x,1.6,1.16,o,1,.7,.6));R.kasten(5.9,-8.7,3.7,2.6,0);const m=euR(R,5.6,-6.1,3.0,9,{s:1.3,schuerze:1,hut:'muetze'});const sc=grp(0,-.85,.1,m.ar);cyl(.05,2.2,RM_H,0,-.5,0,sc);box(.8,.06,.8,RM_H,0,-1.7,0,sc);armSchwung(m,'ar',1.35,.16,1.6,0);
   /* Rührmaschine links hinten */const u=grp(-6.4,.12,-8.8,g);box(2,.9,1.6,RM_H,0,.45,0,u,true);box(1.1,.16,1.3,0x2f8fd8,0,.98,0,u);box(.5,1.6,.5,0x2f8fd8,0,1.7,-.45,u,true);box(.6,.5,1.5,0x2f8fd8,0,2.5,.1,u,true);cyl(.52,.6,0xd8dce2,0,1.36,.32,u,true);cyl(.46,.08,0xfdf0c8,0,1.66,.32,u);const q=grp(0,1.95,.32,u);[-1,1].forEach(s=>{box(.06,.7,.3,0xc4c8cc,s*.13,0,0,q)});bewegt(q,t=>{q.rotation.y=t*6});R.kasten(-6.4,-8.8,2.1,1.8,0);[[-7.4,-6.6],[-6.6,-6.2]].forEach((p,i)=>{const s=grp(p[0],.1,p[1],g);sph(.5,[0xf0e6cc,0xe6d8b8][i],0,.5,0,s,1,1.15,.85);sph(.2,0xe6d8b8,0,1.05,0,s,1,.8,1);R.k(p[0],p[1],.55)});
   const a=grp(0,.12,-6.7,g);box(4.6,.14,1.5,0xf2e0b8,0,1.02,0,a,true);[[-2,-.5],[2,-.5],[-2,.5],[2,.5]].forEach(p=>box(.16,1,.16,RM_HD,p[0],.5,p[1],a));R.kasten(0,-6.7,4.7,1.6,0);cyl(.62,.07,0xfaeccc,-1.3,1.13,0,a);const rl=grp(-1.3,1.3,0,a);cyl(.14,1.1,RM_H,0,0,0,rl).rotation.z=Math.PI/2;cyl(.06,1.6,RM_HD,0,0,0,rl).rotation.z=Math.PI/2;bewegt(rl,t=>{rl.position.z=Math.sin(t*2.4)*.38;rl.rotation.x=Math.sin(t*2.4)*3});
   /* Schokolade: 12 Stücke, 3 davon (ein Viertel) liegen abgebrochen daneben */for(let i=0;i<12;i++){const c=i%4,r=Math.floor(i/4);box(.24,.08,.24,0x6a3a1e,.2+c*.26+(c===3?.16:0),1.14,-.28+r*.26,a)}for(let i=0;i<4;i++)sph(.15,0xfaf4e6,1.7+(i%2)*.3,1.22,-.2+Math.floor(i/2)*.34,a,1,1.2,1);
   const b=euR(R,-1.2,-8.05,0,0,{s:1.3,schuerze:1,hut:'muetze'});armSchwung(b,'ar',1.15,.22,2.4,0);armSchwung(b,'al',1.15,.22,2.4,0);const k=euR(R,1.2,-5.1,3.1,5,{s:1,schuerze:1,hut:'muetze'});armSchwung(k,'ar',1.5,.15,3,0)}
  /* Theke links vorn mit Glas und kleinen Torten, Verkäufer; rechts vorn Lieferfenster mit Broten */
  {const t=rmIn(R,-5.85,-2.3,0),s=t.g;box(4.4,1.1,1.1,RO,0,.65,0,s,true);box(4.6,.14,1.3,WA,0,1.26,0,s,true);for(let i=0;i<7;i++)cyl(.31,.08,0xfaf8f0,-1.86+i*.62,1.14,.6,s).rotation.x=Math.PI/2;for(let i=0;i<4;i++){const x=-1.6+i*1.06;bwRund(s,.42,.34,[BR,0xf7dc7a,0x8a5a3a,WA][i],x,1.5,-.05);bwRund(s,.44,.1,[RO,0xfaf8f0,0xfaf8f0,0x3fae55][i],x,1.7,-.05);sph(.12,[0xe0303a,0xe0303a,0xf7cc2e,0xe0303a][i],x,1.83,-.05,s)}glas(4.3,.85,.04,0,1.76,.5,s);glas(4.3,.04,.7,0,2.2,.17,s);t.kasten(0,0,4.6,1.4,0);const v=euFig(-5.4,-3.6,0,heuteO(6,{s:1.3,schuerze:1,hut:'muetze',y:.1}),g);armSchwung(v,'ar',1.5,.2,1.6,0);const c=euR(R,-5,-.6,3.1,4,{s:1.3});armSchwung(c,'ar',1.5,.2,2,0);euR(R,-6.7,-.7,2.9,10,{s:1})}
  {const t=rmIn(R,5.85,-2.3,0),s=t.g;box(4.4,1.1,1.1,BR,0,.65,0,s,true);box(4.6,.14,1.3,WA,0,1.26,0,s,true);for(let i=0;i<5;i++){const x=-1.7+i*.85;box(.72,.22,.8,0xc9a46a,x,1.44,0,s);for(let k=0;k<4;k++)t.i('sphT',x-.17+(k%2)*.34,1.62,-.18+Math.floor(k/2)*.36,.18,.14,.2,[0xd89a50,0xc8843a,0xe0b060][(i+k)%3])}for(let i=0;i<6;i++)box(.5,.7,.06,i%2?0xfaf8f0:0xf2902a,-1.75+i*.7,.65,.57,s);t.kasten(0,0,4.6,1.4,0)}
  /* Riesentorten auf Ständern, davor die Bruchkarte des herausgezogenen Stücks */
  [[-10.4,1.6,2,[0xf2d08a,0xfaf8f0,0xf48ab0,0xe0303a],.5],[-7.7,6.6,3,[0x7a4a2a,0xfaf8f0,0x5a3018,0xe0303a],0],[10.4,1.6,4,[0xf2d08a,0xe0303a,0xfaf8f0,0x7a55c8],-.5],[7.7,6.6,6,[0xd89a50,0xf7dc7a,0x9ad08a,0xf2902a],0]].forEach((q,i)=>{const s=rmIn(R,q[0],q[1],i%2?(q[0]<0?.45:-.45):(q[0]<0?.8:-.8)),t=s.g;bwRund(t,1.1,.14,0xfaf8f0,0,.16,0,true);cyl(.42,.8,[RO,0x8fd0f0][i%2],0,.6,0,t,true);bwRund(t,2,.14,0xfaf8f0,0,1.05,0,true);rmTorte(t,0,1.12,-.15,1.55,q[2],q[3],.45);s.k(0,0,2);rmBruch(t,-2.1,1.35,1.25,1,q[2],[0xe0453a,0x2f8fd8,0x7a55c8,0x3fae55][i],0,.75);s.k(-2.1,1.35,.45)});
  /* Drehteller in der Mitte: Torte in acht Achteln, Konditorin spritzt Creme */
  {const t=grp(0,0,1.2,g);t.scale.set(.86,1,.86);bwRund(t,2.5,.3,0x7a55c8,0,.24,0,true);cyl(.7,.7,0xf7cc2e,0,.7,0,t,true);const d=grp(0,1.02,0,t);bwRund(d,2.4,.12,0xfaf8f0,0,0,0,true);for(let i=0;i<16;i++){const a=i*.3927;sph(.12,i%2?0xe0453a:0xf7cc2e,Math.cos(a)*2.32,.05,Math.sin(a)*2.32,d)}rmTorte(d,0,.06,0,1.85,8,[0xf2d08a,0xf48ab0,0xfaf8f0,0xe0303a],.34);bewegt(d,t2=>{d.rotation.y=t2*.35});R.k(0,1.2,2.15);rmBruch(g,-1.2,3.75,1.3,1,8,0xf2902a,0,.75);R.k(-1.2,3.75,.4);
   const k=euR(R,.2,-1.65,0,3,{s:1.3,schuerze:1,hut:'muetze'});const b=grp(0,-.95,.15,k.ar);const c=cone(.2,.6,0xfaf8f0,0,-.1,0,b);c.rotation.x=Math.PI;k.al.rotation.x=-1.2;armSchwung(k,'ar',1.35,.12,3,0)}
  /* Pizzatisch: Viertel */
  {const s=rmIn(R,5.9,2.2,-.2),t=s.g;bwRund(t,1.55,.14,RM_H,0,1,0,true);cyl(.22,.9,RM_HD,0,.5,0,t);bwRund(t,.8,.1,RM_HD,0,.14,0);rmPizza(t,0,1.07,-.1,1.1);s.k(0,0,1.6);rmBruch(t,1.7,1.35,1.1,1,4,0xf2902a,0,.7);s.k(1.7,1.35,.35);const k=s.fig(-.3,2.3,3.0,13,{s:1});armSchwung(k,'ar',1.5,.3,2.2,0);const m=s.fig(1.9,-1.2,-1,14,{s:1.3});m.ar.rotation.x=-1.2}
  /* Kindertisch: zwei halbe Kuchen sind ein ganzer */
  {const s=rmIn(R,-5.9,2.9,1.45),t=s.g;bwRund(t,1.35,.12,0x8fd0f0,0,.92,0,true);cyl(.2,.85,0x2f8fd8,0,.46,0,t);bwRund(t,.7,.1,0x2f8fd8,0,.14,0);[0,1].forEach(i=>{const q=grp(i?.14:-.14,.98,0,t),a=i?-Math.PI/2:Math.PI/2;rmKeil(q,.6,.26,Math.PI,a,0,0,0,0xd89a50);rmKeil(q,.61,.08,Math.PI,a,0,.26,0,0xe0655a)});[[-.95,.1],[.95,.1]].forEach(p=>{cyl(.28,.04,0xfaf8f0,p[0],1,p[1],t);cyl(.1,.24,0xf2902a,p[0],1.1,p[1]+.45,t)});[-1,1].forEach((q,i)=>{const p=s.P(q*1.95,0);hocker(t,q*1.95,0,.62);const k=euFig(p[0],p[1],1.45-q*Math.PI/2,heuteO(7+i*9,{s:1,sitzt:1,y:.67}),g);armSchwung(k,'ar',1.3,.3,2.4,i)});s.k(0,0,1.4);s.k(-1.95,0,.5);s.k(1.95,0,.5)}
  euLaeufer(R,[[-3.2,6.6],[-2.8,5.2],[3,5.2],[3.4,6.8],[0,7.4]],1.6,0,heuteO(11,{s:1,ruck:LLF[4]}));
  [[-3.9,9.4,0xf48ab0],[3.9,9.4,0x8fd0f0]].forEach(p=>{cyl(.14,3.2,0xfaf8f0,p[0],1.6,p[1],g,true);for(let i=0;i<5;i++)cyl(.16,.2,0xe0453a,p[0],.4+i*.6,p[1],g);const k=grp(p[0],3.8,p[1],g);rmRund(k,.85,.3,p[2],0,0,0,true);[0,Math.PI].forEach(a=>{const q=grp(0,0,0,k);q.rotation.y=a;q.position.z=a?-.16:.16;anStrich(q,Array.from({length:24},(_,i)=>{const b=i*.55,r=.06+i*.029;return[Math.cos(b)*r,Math.sin(b)*r]}),.1,0xfaf8f0)});bewegt(k,t=>{k.rotation.y=Math.sin(t*.8+p[0])*.6});R.k(p[0],p[1],.35)});
  {const q=R.P(0,3);flieger(q[0],q[1],7,10.5,0,.45,SV[1][0],SV[1][1]);falter(R.P(3,7)[0],R.P(3,7)[1],3,2,0,0xf08a2a);euTier(R,haseM,5,8.6,2.2,1.2,.4)}
  rmGruen(R,[[-11.4,-4.4,3,.75],[11.4,-4.4,3,.75],[-10.6,-8.2,0,.75],[10.6,-8.2,0,.75],[-5.4,-12.3,9,1],[5.4,-12.3,9,1],[-11.6,5.2,9,.9],[11.7,5.2,9,.9],[-5.4,11.4,8,.9],[5.4,11.4,8,.9]]);deRand(R,42,12.8,14.4)}

/* ---------- Schachbrett mit großen Figuren: Italienische Partie nach 1. e4 e5 2. Sf3 Sc6 3. Lc4 Lc5; danach Sb1-c3, Sg8-f6, Sc3-b1, Sf6-g8 (alles gültige Züge) ---------- */
const RM_PROFIL={B:[[.62,0],[.62,.2],[.5,.32],[.34,.5],[.22,1.05],[.38,1.16],[.38,1.26],[.16,1.34],[0,1.34]],T:[[.68,0],[.68,.22],[.56,.36],[.42,.6],[.36,1.5],[.54,1.66],[.54,2.05],[.4,2.05],[.4,1.9],[0,1.9]],L:[[.68,0],[.68,.22],[.54,.36],[.36,.62],[.22,1.6],[.42,1.72],[.42,1.82],[.22,1.9],[.36,2.16],[.34,2.42],[.18,2.74],[0,2.84]],D:[[.72,0],[.72,.24],[.58,.4],[.4,.7],[.24,1.9],[.46,2.02],[.46,2.14],[.26,2.22],[.5,2.86],[.36,2.86],[0,2.78]],K:[[.74,0],[.74,.24],[.6,.42],[.42,.74],[.26,2.1],[.5,2.22],[.5,2.36],[.3,2.44],[.48,3],[.4,3.12],[0,3.22]],S:[[.68,0],[.68,.22],[.56,.36],[.46,.56],[.5,.66],[0,.66]]};
/* Schachfigur: B Bauer, T Turm, S Springer, L Läufer, D Dame, K König; schw = schwarze Seite */
function rmFigur(par,art,x,y,z,schw,s){const g=grp(x,y,z,par);g.scale.setScalar(s||1);const c=schw?0x62505e:0xf8eed6,h=schw?0x8a7482:0xe4d0a4;const m=mesh(bwGeo('rmS'+art,()=>new THREE.LatheGeometry(RM_PROFIL[art].map(p=>new THREE.Vector2(p[0],p[1])),12)),c,0,0,0,1,1,1,g,true);
  if(art==='B')mesh(gSphT,c,0,1.58,0,.36,.36,.36,g,true);
  else if(art==='T')for(let i=0;i<5;i++){const a=i*1.257,b=box(.2,.28,.36,c,Math.cos(a)*.46,2.16,Math.sin(a)*.46,g);b.rotation.y=-a}
  else if(art==='L'){sph(.11,c,0,2.92,0,g);const b=box(.08,.5,.5,h,.2,2.5,0,g);b.rotation.z=-.6}
  else if(art==='D'){for(let i=0;i<7;i++){const a=i*.8976;sph(.1,h,Math.cos(a)*.46,2.95,Math.sin(a)*.46,g)}sph(.16,c,0,2.95,0,g)}
  else if(art==='K'){box(.14,.62,.14,h,0,3.5,0,g,true);box(.44,.14,.14,h,0,3.56,0,g)}
  else{const k=grp(0,.62,0,g);k.rotation.y=schw?-Math.PI/2-.75:Math.PI/2-.75;mesh(bwGeo('rmPferd',()=>{const q=new THREE.Shape();[[-.42,0],[.4,0],[.34,.34],[.22,.62],[.3,.84],[.56,.72],[.76,.76],[.8,.98],[.52,1.28],[.3,1.5],[.2,1.8],[.06,1.56],[-.2,1.46],[-.46,1.06],[-.52,.5]].forEach((p,i)=>i?q.lineTo(p[0],p[1]):q.moveTo(p[0],p[1]));const e=new THREE.ExtrudeGeometry(q,{depth:.44,bevelEnabled:false});e.translate(0,0,-.22);return e}),c,0,0,0,1,1,1,k,true);[[-.5,.55],[-.5,.85],[-.42,1.15],[-.2,1.42]].forEach((p,i)=>{const b=box(.2,.34,.26,h,p[0],p[1],0,k);b.rotation.z=-.15-i*.22});[-1,1].forEach(q=>{sph(.07,0x1a1a1e,.34,1.22,q*.23,k,1,1,.5);sph(.04,0x1a1a1e,.7,.92,q*.22,k,1,1,.5)});bwRund(k,.53,.1,h,0,.02,0)}
  bwRund(g,RM_PROFIL[art][0][0]+.035,.07,h,0,.1,0);return g}
function ortSchach(){const R=rahmen('Schachbrett mit großen Figuren'),g=R.g,F=2.15,CZ=-2,feld=(f,r)=>[(f-3.5)*F,CZ+(3.5-r)*F],Y=.2;
  R.sch(0,0,15.6,0xb8cc8a,.04);R.sch(0,-1,13.4,0xe0d0a8,.08);for(let i=0;i<40;i++){const a=i/40*6.283,x=Math.cos(a)*12.6,z=-1+Math.sin(a)*12.6;R.i('box',x,.1,z,1.2,.06,.7,i%2?0xfaf4e4:0x8a7a70,-a+Math.PI/2)}
  /* Brett: a1 dunkel, rechts unten aus Sicht jeder Seite ein weißes Feld */
  box(F*8+1.6,.14,F*8+1.6,0x8a5a34,0,.07,CZ,g);box(F*8,.1,F*8,0xfaf2de,0,.12,CZ,g);for(let f=0;f<8;f++)for(let r=0;r<8;r++)if((f+r)%2===0){const p=feld(f,r);R.i('box',p[0],.155,p[1],F,.07,F,0x7a6a78)}
  'abcdefgh'.split('').forEach((c,i)=>{const p=feld(i,0);llFlach(g,c,p[0],.16,CZ+4*F+.42,.62,0xfaf2de,0,.08)});for(let i=0;i<8;i++){const p=feld(0,i);llFlach(g,String(i+1),-4*F-.42,.16,p[1],.56,0xfaf2de,0,.08)}
  /* Stellung; die beiden ziehenden Springer fehlen hier (b1, g8) */
  const P=[['T',0,0],['L',2,0],['D',3,0],['K',4,0],['T',7,0],['S',5,2],['L',2,3],['B',4,3],['B',0,1],['B',1,1],['B',2,1],['B',3,1],['B',5,1],['B',6,1],['B',7,1]],Q=[['T',0,7],['L',2,7],['D',3,7],['K',4,7],['T',7,7],['S',2,5],['L',2,4],['B',4,4],['B',0,6],['B',1,6],['B',2,6],['B',3,6],['B',5,6],['B',6,6],['B',7,6]];
  [P,Q].forEach((L,s)=>L.forEach(q=>{const p=feld(q[1],q[2]);rmFigur(g,q[0],p[0],Y,p[1],s===1,1.05);R.k(p[0],p[1],.45)}));
  /* Springerzüge im Wechsel: Weiß b1-c3, Schwarz g8-f6, Weiß c3-b1, Schwarz f6-g8; je Zug 4 Sekunden */
  [[feld(1,0),feld(2,2),0],[feld(6,7),feld(5,5),1]].forEach(q=>{const m=rmFigur(g,'S',0,Y,0,q[2]===1,1.05),A=q[0],B=q[1];m.position.set(A[0],Y,A[1]);R.k(A[0],A[1],.45);const c=colliders[colliders.length-1];bewegt(m,t=>{const u=((t/4-q[2])%4+4)%4,f=u<1?Math.min(1,u/.4):u<2?1:u<3?1-Math.min(1,(u-2)/.4):0,e=f*f*(3-2*f),x=A[0]+(B[0]-A[0])*e,z=A[1]+(B[1]-A[1])*e;m.position.set(x,Y+Math.sin(Math.PI*f)*3.4,z);const w=R.P(x,z);c.x=w[0];c.z=w[1]})});
  /* Spielende: Weiß vorn, Schwarz hinten, große Schachuhr läuft abwechselnd */
  {const w=euR(R,-4.6,8.4,3.14,1,{s:1.3,j:0xfaf4e4});armSchwung(w,'ar',1.5,.35,1.57,0);const b=euR(R,3.4,-12.1,0,6,{s:1.3,j:0x4a3a44});armSchwung(b,'ar',1.5,.35,1.57,2);const k=euR(R,-6.2,8.6,2.8,9,{s:1,j:0xfaf4e4});k.ar.rotation.x=-.8;euR(R,5,-12,.1,12,{s:1,j:0x4a3a44});
   const U=rmIn(R,5.4,8.9,-.35),u=U.g;box(4,2.1,1,0x8a5a34,0,1.35,0,u,true);box(4.2,.2,1.2,0x6a4224,0,.2,0,u,true);[-1.4,1.4].forEach(x=>box(.4,.3,.9,0x6a4224,x,.15,0,u));for(let i=0;i<4;i++)box(.8,1.5,.06,i%2?0xfaf2de:0x7a6a78,-1.35+i*.9,1.35,-.52,u);const Z=[-1,1].map(s=>{rmRund(u,.86,.1,0xfaf8f0,s*.95,1.4,.5);rmRing(u,.86,.07,0xf0bc2e,s*.95,1.4,.55,24);for(let i=0;i<12;i++){const a=i*.5236;box(.05,i%3?.1:.18,.04,0x3a3a40,s*.95+Math.sin(a)*.7,1.4+Math.cos(a)*.7,.56,u).rotation.z=-a}const z=grp(s*.95,1.4,.6,u);box(.07,.62,.04,0xe0453a,0,.26,0,z);const z2=grp(s*.95,1.4,.58,u);box(.09,.42,.04,0x2a2a38,0,.17,0,z2);sph(.08,0x2a2a38,s*.95,1.4,.6,u);const kn=cyl(.22,.3,s<0?0xfaf8f0:0x3a3038,s*.95,2.5,0,u,true);return{z,z2,kn}});
   bewegt(Z[0].z,t=>{const n=Math.floor(t/8)*4,r=((t%8)+8)%8,s=n+Math.min(4,r),w2=n+Math.max(0,r-4);Z[0].z.rotation.z=-w2*.4;Z[0].z2.rotation.z=-w2*.4/12-.9;Z[1].z.rotation.z=-s*.4;Z[1].z2.rotation.z=-s*.4/12-.9;Z[0].kn.position.y=r<4?2.42:2.56;Z[1].kn.position.y=r<4?2.56:2.42});Z.forEach(q=>{q.z.userData.frei=1;q.z2.userData.frei=1;q.kn.userData.frei=1});U.kasten(0,0,4.3,1.3,0);const m=euR(R,8.2,10.4,-2.6,4,{s:1.3,j:0x2f8fd8,hr:0xd0ccc4});armSchwung(m,'ar',1.2,.2,1.2,0)}
  /* Sitzstufen links und rechts mit Zuschauenden */
  [-1,1].forEach(s=>{const S=rmIn(R,s*12,-2.2,-s*Math.PI/2),q=S.g;box(9.4,.67,1.5,0xd8a868,0,.335,.55,q,true);box(9.4,1.34,1.4,0xc89858,0,.67,-.85,q,true);for(let i=0;i<9;i++){box(.9,.06,.5,LLF[(i*3+(s>0?2:0))%8],-4.1+i*1.03,.7,.5,q);box(.9,.06,.5,LLF[(i*5+(s>0?1:3))%8],-4.1+i*1.03,1.37,-.8,q)}for(let i=0;i<12;i++)box(.74,1.1,.06,i%2?0xfaf2de:0x7a6a78,-4.3+i*.782,.66,-1.57,q);S.kasten(0,-.15,9.5,2.9,0);
    [[-3,0,0],[-.9,1,1],[1.2,0,2],[3.1,1,3]].forEach(p=>{const z=p[1]?-.85:.5,y=p[1]?1.4:.73,v=S.P(p[0],z),m=euFig(v[0],v[1],-s*Math.PI/2,heuteO(p[2]*3+(s>0?2:5),{sitzt:1,y,s:p[2]%2?1.3:1}),g);if(p[2]===0){armSchwung(m,'ar',2.5,.4,4,s);armSchwung(m,'al',2.5,.4,4,s+1)}else if(p[2]===2)m.ar.rotation.x=-1.9;else if(p[2]===1){m.al.rotation.x=-2.1;m.kopf&&(m.kopf.rotation.x=.12)}})});
  /* Nebenbretter: zwei Tische mit kleinen Brettern */
  [[-9.4,8.6,.7,7],[10.6,6.3,-.5,14]].forEach((p,n)=>{const S=rmIn(R,p[0],p[1],p[2]),s=S.g;tischL(s,0,0,1.9,1.9,RM_H,0);box(1.6,.06,1.6,0xfaf2de,0,1.04,0,s);for(let f=0;f<8;f++)for(let r=0;r<8;r++)if((f+r)%2===0)S.i('box',(f-3.5)*.19,1.08,(3.5-r)*.19,.19,.03,.19,0x7a6a78);[['K',4,0],['D',3,1],['T',0,0],['B',5,1],['B',6,1],['L',2,3]].forEach(q=>rmFigur(s,q[0],(q[1]-3.5)*.19,1.09,(3.5-q[2])*.19,false,.12));[['K',6,7],['T',5,7],['B',6,6],['B',7,6],['S',2,5],['B',0,5]].forEach(q=>rmFigur(s,q[0],(q[1]-3.5)*.19,1.09,(3.5-q[2])*.19,true,.12));S.kasten(0,0,1.9,1.9,0);
    [1,-1].forEach((d,i)=>{hocker(s,0,d*1.75,.62);S.k(0,d*1.75,.5);const v=S.P(0,d*1.75),m=euFig(v[0],v[1],p[2]+(d>0?Math.PI:0),heuteO(p[3]+i*4,{sitzt:1,y:.67,s:1}),g);if(i)armSchwung(m,'ar',1.3,.25,1.4,n);else{m.ar.rotation.x=-1.1;m.al.rotation.x=-2}})});
  /* Hecken-Türme und Hecken-Springer hinten, Riesenfiguren am Eingang */
  [-9.6,9.6].forEach(x=>{const z=-10.6;bwRund(g,1.5,.5,0x8a5f3c,x,.25,z,true);bwRund(g,1.2,3.4,0x3f8f3a,x,2.1,z,true);bwRund(g,1.5,.9,0x4a9c44,x,4.1,z,true);for(let i=0;i<6;i++){const a=i*1.047;box(.6,.7,.5,0x4a9c44,x+Math.cos(a)*1.2,4.9,z+Math.sin(a)*1.2,g,true).rotation.y=-a}for(let i=0;i<14;i++){const a=i*2.4;R.i('blm',x+Math.cos(a)*1.24,.8+i*.18,z+Math.sin(a)*1.24,.14,.14,.14,[0xffffff,0xf47ab0][i%2])}R.k(x,z,1.6)});
  rmFigur(g,'S',-3.9,.04,11.6,false,1.15).rotation.y=-.55;R.k(-3.9,11.6,.85);rmFigur(g,'S',3.9,.04,11.9,true,1.15).rotation.y=-.95;R.k(3.9,11.9,.85);
  euLaeufer(R,[[-3.4,10],[-1.2,9],[2.2,9.6],[2.4,11.6],[-1.8,12]],1.6,0,heuteO(16,{s:1,ruck:LLF[0]}));
  {const q=R.P(0,-2);flieger(q[0],q[1],10,12,0,.4,SV[2][0],SV[2][1]);llFliegt(q[0],q[1],9,9,2,.5,1);falter(R.P(9,10)[0],R.P(9,10)[1],3,1.8,1,0xf6d030);euTier(R,p=>katzeM(p,0x3a3a3e),6.6,12,2.4,1.5,.5)}
  rmGruen(R,[[0,-14.6,0,.9],[-4.8,-14,1,.8],[6.4,-13.8,2,.85],[-13.4,-7.6,8,1],[13.4,-7.6,8,1],[-13.2,4.4,3,.75],[13.2,4.2,3,.75],[-7.6,12.6,9,1],[8.6,12.6,9,.9],[-12,8.4,8,.9],[12.9,8.2,8,.7]]);deRand(R,46,14.6,16.2)}
function etappeRM(){[ortGluecksrad,ortDiagramm,ortGeldmarkt,ortTorten,ortSchach].forEach(f=>{try{f()}catch(e){console.error('Fehler in '+f.name+':',e)}})}
/* ---------- Teil ww.js ---------- */
/* ==================== Gebiet Wörterwald (6 Orte, Kürzel ww) ==================== */
/* Lokale Koordinaten je Ort: +z zeigt zum Stichweg (Eingang). Der Streifen |x|<2.5 vom Eingang bis etwa zur Mitte bleibt frei. */
const WW_D=0x2a3040,WW_P=0xfdf8e8,WW_H=0xb8824a;
/* Breite eines Worts bei Schrifthöhe 1 */
const wwBr=w=>w.split('').reduce((p,c)=>p+llBreite(c)+.02,0);
/* weicher Übergang von 0 nach 1 zwischen a und b */
const wwS=(a,b,u)=>{const f=Math.max(0,Math.min(1,(u-a)/(b-a)));return f*f*(3-2*f)};
/* Wortbrett: Holzrahmen, helle Fläche, Wort vorn und (beid) auch hinten richtig herum; y = Unterkante */
function wwBrett(par,wort,x,y,z,h,col,rot,beid,b){const g=grp(x,y,z,par);g.rotation.y=rot||0;const w=wwBr(wort)*h+h*.7,H=h*1.62;box(w,H,.16,col,0,H/2,0,g,true);box(w-.2,H-.2,.2,WW_P,0,H/2,0,g);(beid?[0,Math.PI]:[0]).forEach(a=>{const q=grp(0,0,0,g);q.rotation.y=a;llWort(q,wort,0,h*.34,.11,h,.07,dk(col,.75),0,b)});return g}
/* Bauhelm */
function wwHelm(m,c){sph(.62,c,0,.31,0,m.kopf,1,.66,1.02);cyl(.7,.07,c,0,.29,.05,m.kopf);return m}
/* Ding oder Figur fährt auf einer festen Runde (lokale Punkte), schaut nach +x */
function wwFahr(g,pts,v,ph){const B=bahn(pts);g.userData.fahrt=1;bewegt(g,t=>{const p=B.at(t*v+ph);g.position.x=p[0];g.position.z=p[1];g.rotation.y=Math.atan2(-p[3],p[2])});return g}
/* Kind trägt etwas von A nach B und läuft mit leeren Händen zurück */
function wwTraeger(R,A,B,v,ph,i,teil){const dx=B[0]-A[0],dz=B[1]-A[1],L=Math.hypot(dx,dz),w=grp(0,0,0,R.g),m=euFig(0,0,0,heuteO(i,{s:1}),w),k=grp(0,1.25,.62,w);k.userData.frei=1;teil(k);m.al.userData.frei=m.ar.userData.frei=1;
  const T=2*L/v+2.4;bewegt(w,t=>{const u=(t+ph)%T,h=L/v,f=u<h?u/h:u<h+1.2?1:u<2*h+1.2?1-(u-h-1.2)/h:0,hin=u<h+.7||u>T-.6,geht=u<h||u>h+1.2&&u<2*h+1.2;w.position.set(A[0]+dx*f,0,A[1]+dz*f);w.rotation.y=Math.atan2(dx,dz)+(u<h+.9||u>T-.3?0:Math.PI);k.scale.setScalar(hin?1:.01);const q=geht?Math.sin(t*6)*.5:0;m.bl.rotation.x=q;m.br.rotation.x=-q;m.al.rotation.x=hin?-1.25:-q;m.ar.rotation.x=hin?-1.25:q});return m}

/* ---------- Wörter-Baukran: Kran setzt TÜR neben HAUS, fertige Mauern REGENBOGEN und SONNENBLUME, Bagger, Mischer, Laster ---------- */
/* Wortstein: farbiger Block mit heller Tafel vorn, Mauerfugen hinten; Mitte unten */
function wwStein(par,wort,x,y,z,h,d,col,rot){const g=grp(x,y,z,par);g.rotation.y=rot||0;const w=wwBr(wort)*h+h*.4,H=h*1.62;box(w-.04,H,d,col,0,H/2,0,g,true);box(w-.3,H-.28,.1,WW_P,0,H/2,d/2,g);llWort(g,wort,0,h*.24,d/2+.08,h,.1,dk(col,.72),0);
  [.33,.66].forEach(f=>box(w-.04,.07,.05,dk(col,.72),0,H*f,-d/2,g));for(let r=0;r<3;r++)for(let i=0;i<3;i++)box(.07,H/3,.05,dk(col,.72),w*(-.33+i*.33+(r%2?.16:0)),H*(r+.5)/3,-d/2-.005,g);return{g,w,H}}
function ortWoerterkran(){const R=rahmen('Wörter-Baukran'),g=R.g,GE=0xf2b81e,GR=0x9aa0a6;
  R.sch(0,0,13.8,0xc9ae7c,.04);R.sch(0,-1,11,0xd8c08c,.09);
  for(let i=0;i<46;i++){const a=i*2.4,q=Math.sqrt(i/46)*12.4,x=Math.cos(a)*q,z=Math.sin(a)*q;R.i('sph',x,.1,z,.22+(i%3)*.08,.08,.2,[0xa89a80,0xbfae8c,0x8f8674][i%3],i)}
  /* Reifenspuren und Bohlenweg */
  for(let i=0;i<13;i++)[-.75,.75].forEach(s=>R.i('box',5.4+i*.1+s,.105,9-i*.95,.42,.03,.5,0xa88c5c,.1));
  for(let i=0;i<7;i++)R.i('box',0,.12,5.6-i*.85,4.2,.09,.7,i%2?0xb88850:0xa87840,(i%3-1)*.03);
  /* Turmdrehkran: Gittermast, Ausleger nach rechts, Gegengewicht, Kabine */
  const kx=-9.6,kz=-6.4;{const k=grp(kx,0,kz,g);box(3.4,.7,3.4,GR,0,.35,0,k,true);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>box(.24,13,.24,GE,p[0]*.72,7.1,p[1]*.72,k,true));
    for(let i=0;i<8;i++){const y=1.4+i*1.55;[-1,1].forEach(s=>{const a=box(2.1,.12,.12,GE,0,y+.7,s*.72,k);a.rotation.z=(i%2?1:-1)*.8;const b=box(.12,.12,2.1,GE,s*.72,y+.7,0,k);b.rotation.x=(i%2?1:-1)*.8;box(1.5,.12,.12,dk(GE,.85),0,y,s*.72,k);box(.12,.12,1.5,dk(GE,.85),s*.72,y,0,k)})}
    box(2,.5,2,0x4a5058,0,13.6,0,k,true);[-1,1].forEach(s=>{box(20.6,.16,.16,GE,9.2,13.9,s*.55,k,true)});box(20.6,.16,.16,GE,9.2,15,0,k,true);for(let i=0;i<14;i++){[-1,1].forEach(s=>{const b=box(.1,1.4,.1,GE,.2+i*1.42,14.45,s*.28,k);b.rotation.z=(i%2?1:-1)*.5;b.rotation.x=-s*.42})}
    box(4,.3,1.4,GE,-2.6,13.9,0,k,true);box(1.4,1.8,1.5,GR,-3.4,13.1,0,k,true);cone(.7,2.4,GE,0,16.4,0,k,true);deStab(k,[0,17.4,0],[13,15,0],.05,0x3a3a40);deStab(k,[0,17.4,0],[-4,14,0],.05,0x3a3a40);
    box(1.7,2.3,1.7,0x2f8fd8,1.1,12.1,1.5,k,true);box(1.3,1.1,.08,0x9ad4f0,1.1,12.5,2.35,k);box(.08,1.1,1.3,0x9ad4f0,1.95,12.5,1.5,k);box(1.8,.14,1.8,0xfaf8f0,1.1,13.3,1.5,k);
    sph(.22,0xe0453a,0,17.7,0,k);R.kasten(kx,kz,3.5,3.5,0)}
  /* Fundament mit HAUS, rechts daneben setzt der Kran TÜR ab; der Laster bringt den Stein */
  const h=1.55,wH=wwBr('HAUS')*h+h*.4,wT=wwBr('TÜR')*h+h*.4,x0=-5.2,fx=x0+wH+wT/2,lx=8.1;
  box(wH+wT+.8,.9,2.6,GR,x0+(wH+wT)/2,.45,kz,g,true);for(let i=0;i<12;i++)R.i('box',x0+.2+i*.78,.5,kz+1.31,.5,.28,.06,i%2?0x868c92:0xaab0b6);R.kasten(x0+(wH+wT)/2,kz,wH+wT+.9,2.7,0);
  wwStein(g,'HAUS',x0+wH/2,.9,kz,h,1.7,0xe0453a,0);
  {const d=deDach(g,x0+wH/2,.9+h*1.62,kz,wH-.3,1.7,1.2,0xa83a2a,0xf4ead2);d.scale.x=.98;box(.5,1,.5,0x9a5a40,x0+wH*.75,4.5,kz-.2,g,true)}
  {const s=wwStein(g,'TÜR',lx,1.6,kz,h,1.7,0x2f8fd8,0),q=s.g,H=s.H;/* kleine Tür als Bild auf der Rückseite */box(1,1.7,.08,0x8a5a30,0,1.1,-.92,q);sph(.08,0xf2c230,.3,1.1,-.98,q);
    [-1,1].forEach(v=>deStab(q,[v*wT*.4,H,0],[0,H+1.3,0],.045,0x3a3a40));box(.5,.4,.4,GE,0,H+1.45,0,q);
    const tr=grp(lx,13.6,kz,g);box(1.1,.4,1.5,0x4a5058,0,0,0,tr,true);[-1,1].forEach(a=>[-1,1].forEach(b=>{const r=cyl(.18,.14,0x2a2a2e,a*.35,.24,b*.6,tr);r.rotation.x=Math.PI/2}));tr.userData.frei=1;const se=grp(lx,9,kz,g);cyl(.05,1,0x2a2a2e,0,0,0,se);se.userData.frei=1;
    bewegt(q,t=>{const u=(t/26)%1,f=wwS(.14,.32,u)-wwS(.7,.88,u),a=wwS(.04,.14,u)-wwS(.32,.42,u)+wwS(.6,.7,u)-wwS(.88,.98,u),x=lx+(fx-lx)*f,y=1.6+(.9-1.6)*f+a*4.4;q.position.x=x;q.position.y=y;q.rotation.y=Math.sin(t*1.3)*.07*a;tr.position.x=x;const o=13.4,n=y+H+1.6;se.position.set(x,(o+n)/2,kz);se.scale.y=o-n})}
  /* Laster */
  {const l=grp(lx,0,kz,g);box(5.6,.34,2.3,0x3a3a44,.2,.95,0,l,true);box(4.1,.5,2.5,0x3fae55,-.5,1.34,0,l,true);box(1.5,2.1,2.3,0x3fae55,2.55,1.95,0,l,true);box(.1,.85,1.9,0x9ad4f0,3.28,2.4,0,l);box(1,.85,2.36,0x9ad4f0,2.65,2.4,0,l);box(.2,.4,2.2,0xe8e8ea,3.32,1.1,0,l);[-.75,.75].forEach(z=>sph(.18,0xfff0b8,3.4,1.5,z,l,.4,1,1));[-1.7,-.4,2.2].forEach(x=>[-1,1].forEach(s=>{const r=cyl(.58,.4,0x2a2a2e,x,.58,s*1.05,l,true);r.rotation.x=Math.PI/2;const n=cyl(.26,.44,0xc4c8cc,x,.58,s*1.05,l);n.rotation.x=Math.PI/2}));R.kasten(lx+.2,kz,6,2.7,0)}
  /* fertige Mauern links REGEN|BOGEN mit Regenbogen, rechts SONNEN|BLUME mit Sonnenblume */
  const mauer=(a,b,x,z,rot,h,c1,c2)=>{const m=grp(x,0,z,g);m.rotation.y=rot;const w1=wwBr(a)*h+h*.4,w2=wwBr(b)*h+h*.4,W=w1+w2;box(W+.4,1.1,1.7,GR,0,.55,0,m,true);for(let i=0;i<Math.floor(W);i++)[-1,1].forEach(v=>box(.6,.3,.06,0x868c92,-W/2+.6+i,i%2?.35:.75,v*.85,m));wwStein(m,a,-W/2+w1/2,1.1,0,h,1.2,c1);wwStein(m,b,W/2-w2/2,1.1,0,h,1.2,c2);R.kasten(x,z,W+.5,1.8,rot);return m};
  {const m=mauer('REGEN','BOGEN',-8.9,1.6,.6,1.02,0x2f8fd8,0x7a55c8);LLF.slice(0,6).forEach((c,i)=>{const t=new THREE.Mesh(bwGeo('wwBogen'+i,()=>new THREE.TorusGeometry(2.9-i*.26,.14,5,18,Math.PI)),mat(c));t.position.set(0,2.75,0);t.castShadow=i===0;m.add(t)});[-2.3,2.3].forEach(x=>[[0,0,.6],[.55,-.1,.45],[-.55,-.1,.45]].forEach(p=>sph(p[2],0xfafafa,x+p[0],3.1+p[1],0,m)));
    [-1.1,-.4,.4,1.1].forEach((x,i)=>{const d=grp(x,0,0,m);sph(.13,0x5aa8f0,0,0,0,d,.8,1.3,.8);bewegt(d,t=>{const u=(t*.7+i*.27)%1;d.position.y=4.5-u*1.5;d.scale.setScalar(u>.9?.3:1)})})}
  {const m=mauer('SONNEN','BLUME',9,1.4,-.6,.9,0xf2902a,0x3fae55);const s=grp(.3,2.5,0,m);cyl(.16,2.4,0x3f9a46,0,1.2,0,s,true);[-1,1].forEach(v=>{const b=sph(.7,0x4aa84e,v*.62,.9,0,s,1,.28,.5);b.rotation.z=v*.5});const k=grp(0,3.1,.15,s);for(let i=0;i<12;i++){const a=i/12*6.283,b=sph(.55,i%2?0xf7cc2e:0xf2b020,Math.cos(a)*1.1,Math.sin(a)*1.1,0,k,1,.42,.22);b.rotation.z=a}const c=cyl(.82,.3,0x6a4022,0,0,.05,k,true);c.rotation.x=Math.PI/2;for(let i=0;i<7;i++)sph(.08,0xa8743a,Math.cos(i*2.4)*.2*Math.sqrt(i),Math.sin(i*2.4)*.2*Math.sqrt(i),.22,k);bewegt(k,t=>{k.rotation.z=Math.sin(t*.9)*.22})}
  /* Bagger hebt und senkt die Schaufel am Sandhaufen */
  {const b=grp(5.9,0,9.6,g);b.rotation.y=.35;[-1,1].forEach(s=>{box(3,.7,.6,0x2a2a2e,0,.4,s*.85,b,true);for(let i=0;i<4;i++){const r=cyl(.24,.64,0x7a848e,-1.05+i*.7,.4,s*.85,b);r.rotation.x=Math.PI/2}});
    const o=grp(0,.8,0,b);box(2.5,1,2,GE,-.2,.55,0,o,true);box(.7,1.1,2,dk(GE,.85),-1.2,.75,0,o,true);box(1.2,1.3,1,GE,.2,1.6,-.45,o,true);box(1.24,.72,.84,0x9ad4f0,.2,1.78,-.45,o);box(1,.72,1.04,0x9ad4f0,.2,1.78,-.45,o);box(1.4,.12,1.2,0xfaf8f0,.2,2.3,-.45,o);const a=grp(.9,.9,.45,o),a2=grp(2.1,1.5,0,a),a3=grp(1.3,-1.5,0,a2);const p=box(2.7,.36,.34,GE,1.05,.75,0,a,true);p.rotation.z=.62;const q=box(2.1,.3,.3,GE,.65,-.75,0,a2,true);q.rotation.z=-.86;box(.8,.7,1,0x5a6068,.1,-.3,0,a3,true);[-.35,0,.35].forEach(z=>box(.3,.12,.14,0xe8e8ea,.55,-.62,z,a3));sph(.36,0xc8a468,.1,.1,0,a3,1,.6,1.2);[a,a2,a3].forEach(v=>{v.userData.frei=1});
    bewegt(o,t=>{o.rotation.y=Math.sin(t*.45)*.35;a.rotation.z=Math.sin(t*.9)*.2+.12;a2.rotation.z=Math.sin(t*.9+.8)*.25;a3.rotation.z=Math.sin(t*.9+1.6)*.5});R.kasten(5.9,9.6,3.4,2.6,.35);
    const s=R.P(9.8,7.2);cone(1.7,1.4,0xdcbc7c,9.6,.7,8,g,true);cone(1.1,.8,0xcfae6c,10.6,.4,7,g);R.k(9.7,7.9,1.6)}
  /* Mischer dreht sich, Sandsäcke, Ziegelpaletten, Leitkegel, Absperrung hinten */
  {const m=grp(-3.2,0,-10.8,g);[[-.6,-.5],[.6,-.5],[0,.7]].forEach(p=>deStab(m,[p[0],0,p[1]],[0,1.5,0],.08,0x4a5058));const t=grp(0,1.9,.1,m);t.rotation.x=.75;const r=grp(0,0,0,t);cyl(.95,1,0xf2902a,0,0,0,r,true);cone(.95,.8,0xf2902a,0,-.9,0,r).rotation.x=Math.PI;cyl(.7,.5,0xf2a850,0,.7,0,r);cyl(.55,.05,0x8a8680,0,.96,0,r);[0,2.1,4.2].forEach(a=>box(.14,1.05,.2,0xb85a1a,Math.cos(a)*.95,0,Math.sin(a)*.95,r));bewegt(r,u=>{r.rotation.y=u*2});R.k(-3.2,-10.8,1.1)}
  [[1.4,-11.2,0xc8604a,.1],[4.2,-10.7,0xd8a060,-.2]].forEach(p=>{const q=grp(p[0],0,p[1],g);q.rotation.y=p[3];box(2.1,.16,1.4,0x9a6a3a,0,.1,0,q,true);for(let y=0;y<4;y++)for(let i=0;i<4;i++)box(.46,.28,1.2,(i+y)%2?p[2]:dk(p[2],.85),-.75+i*.5,.34+y*.3,0,q,y===3);R.kasten(p[0],p[1],2.2,1.5,p[3])});
  [[7.6,-10.4],[8.4,-9.9],[7.9,-10.2]].forEach((p,i)=>{sack(p[0],p[1],0xe0d8c8,i===2?.8:1,g).position.y=i===2?.75:0});R.k(8,-10.2,1);
  [[-3.2,9.6],[3.2,11.4],[-3.3,12],[-10.9,-2],[3.6,6.2]].forEach(p=>{cyl(.42,.08,0x2a2a2e,p[0],.14,p[1],g);cone(.3,1,0xf26a1e,p[0],.66,p[1],g,true);cyl(.21,.18,0xfaf8f0,p[0],.62,p[1],g);R.k(p[0],p[1],.35)});
  for(let i=0;i<9;i++){const a=-2.62+i*.262,x=Math.cos(a)*13,z=Math.sin(a)*13;const q=grp(x,0,z,g);q.rotation.y=-a-Math.PI/2;[-1.2,1.2].forEach(v=>box(.12,1.3,.12,0x9aa0a6,v,.65,0,q));for(let j=0;j<5;j++)box(.6,.34,.08,j%2?0xfaf8f0:0xe0453a,-1.2+j*.6,1.1,0,q);box(3,.14,.06,0xe0453a,0,.55,0,q);R.kasten(x,z,3.2,.3,-a-Math.PI/2)}
  /* Zeichentisch mit Bauplan: Haus + Tür = Haus mit Tür, ohne Wörter; Platte schräg, damit der Blick auf die Mauern frei bleibt */
  {const t=grp(-6,0,8.6,g);t.rotation.y=.3;[[-1.9,-.7],[1.9,-.7],[-1.9,.8],[1.9,.8]].forEach(q=>box(.16,q[1]<0?1.35:.75,.16,WW_H,q[0],q[1]<0?.67:.37,q[1],t,true));const p=grp(0,1.05,.05,t);p.rotation.x=-1.2;box(4.7,2.3,.14,WW_H,0,0,0,p,true);box(4.4,2,.1,0x2a68b0,0,0,.05,p);const b=(x,f)=>{const q=grp(x,0,.13,p);q.scale.set(.62,.62,1);f(q)};
    const ha=(q,tu)=>{anStrich(q,[[-.8,-.9],[.8,-.9],[.8,.2],[-.8,.2]],.1,AN_W,true);anStrich(q,[[-1,.2],[0,1.1],[1,.2]],.1,0xf28a7a);if(tu)anStrich(q,[[-.3,-.9],[-.3,-.1],[.3,-.1],[.3,-.9]],.1,0xf7dc6a)};b(-1.5,q=>ha(q));b(0,q=>{anStrich(q,[[-.35,-.9],[-.35,.4],[.35,.4],[.35,-.9]],.1,0xf7dc6a,true);sph(.07,0xf7dc6a,.18,-.25,0,q)});b(1.5,q=>ha(q,1));llZeichen(p,'+',-.62,-.35,.13,.6,.05,AN_W,0,.07);llZeichen(p,'=',.64,-.35,.13,.6,.05,AN_W,0,.07);llStift(p,.3,.16,1.3,.07,0xf7cc2e,{liegt:1,y:-.93});
    R.kasten(-6,8.6,4.7,1.8,.3)}
  /* Bauleute und Kinder */
  {const a=wwHelm(euR(R,-6.6,6.7,.3,1,{j:0xf2902a,st:'kurz',lang:false}),0xfaf8f0);armSchwung(a,'ar',1.1,.2,1.4,0);euR(R,-8.9,6.9,1.1,5,{s:1,j:0xf7cc2e});
   const b=wwHelm(euR(R,4.9,-3.4,-2.4,6,{j:0xf7cc2e}),0xe0453a);armSchwung(b,'ar',2.6,.5,2.2,0);armSchwung(b,'al',2.6,.5,2.2,Math.PI);
   const c=wwHelm(euR(R,-.7,-9.8,-1.9,3,{j:0xf2902a,st:'zoepfe'}),0x2f8fd8);armSchwung(c,'ar',1.3,.3,3,0);const k=inHand(c,0x9a6a3a,.3,.08);box(.34,.05,.4,0xc4ccd4,0,-.4,.1,k);
   const d=wwHelm(euR(R,-5.4,-10.4,1.5,8,{j:0xf7cc2e}),0x3fae55);armSchwung(d,'ar',1.1,.4,1.8,0);const s=inHand(d,0x9a6a3a,1.4,.07);box(.4,.5,.06,0x9aa4ae,0,-1.5,.1,s);
   const e=wwHelm(euR(R,3.2,3.4,-2.9,9,{s:1}),0xf7cc2e);armSchwung(e,'ar',2.3,.25,2.6,1);const f=wwHelm(euR(R,-3.3,4.3,2.8,12,{s:1}),0xec6aa8);armSchwung(f,'al',2.2,.2,1.8,2);
   const l=wwHelm(euLaeufer(R,[[-2.4,.1],[2.6,0],[3.2,1.1],[2,2.2],[-1,2.1],[-2,1.2]],1.6,0,heuteO(4,{j:0xf2902a})),0xfaf8f0);l.al.rotation.x=-.8;l.ar.rotation.x=-.8;const w=grp(0,0,1.1,l.g);box(.7,.35,.9,0x2f8fd8,0,.75,.3,w,true);sph(.34,0xc8604a,0,.95,.3,w,1,.5,1.2);[-.3,.3].forEach(x=>box(.06,.06,1.2,0x9a6a3a,x,.75,-.5,w));const r=cyl(.28,.12,0x2a2a2e,0,.28,.7,w);r.rotation.z=Math.PI/2}
  {const q=R.P(0,-2);flieger(q[0],q[1],9,10.5,0,.4,SV[0][0],SV[0][1])}
  [[-12.2,-1.8],[12.4,-3.4],[12.6,-.6]].forEach((p,i)=>{const q=R.P(p[0],p[1]);busch(q[0],q[1],.75)});deRand(R,44,12.8,14.4)}

/* ---------- Wortfamilien-Bäume: fahr, spiel, back; in den Kronen Blätter mit Wörtern der Familie (Stamm rot) ---------- */
function wwBlatt(par,wort,st,x,y,z,h,col){const g=grp(x,y,z,par),w=wwBr(wort)*h+h*.9,i0=wort.toLowerCase().indexOf(st);sph(1,dk(col,.72),0,h*.38,-.06,g,w*.64,h*1.12,.14);sph(1,col,0,h*.38,0,g,w*.6,h*1,.14);const s=deStab(g,[w*.56,h*.38,-.05],[w*.56+.9,h*.9,-.5],.09,0x5a3a22);llWort(g,wort,0,0,.16,h,.06,wort.split('').map((c,i)=>i>=i0&&i<i0+st.length?0xd02a20:0x24303a));return g}
function wwBaum(R,x,z,st,woerter,kro,bl){const t=grp(x,0,z,R.g),B=0x8a5f3c;cyl(1.25,7,B,0,3.5,0,t,true);cyl(1.55,1.2,B,0,.6,0,t,true);for(let i=0;i<7;i++){const a=i*.898+.5,c=cone(.55,2.4,dk(B,.92),Math.cos(a)*1.6,.25,Math.sin(a)*1.6,t);c.rotation.set(Math.sin(a)*1.25,0,-Math.cos(a)*1.25)}
  for(let i=0;i<9;i++){const a=i*.7+.35;if(Math.sin(a)>.75)continue;box(.16,3+i%3,.12,dk(B,.82),Math.cos(a)*1.23,3.2+(i%4)*.5,Math.sin(a)*1.23,t).rotation.y=-a+Math.PI/2}
  [[-2.6,7.4,.4],[2.6,7.2,.2],[.3,8,-2.4]].forEach(p=>deStab(t,[0,5.4,0],p,.36,B));
  [[0,9.6,0,3.5,3],[-2.1,8,.4,2.3,1.9],[2.1,8,.2,2.3,1.9],[0,7.9,-2,2.4,1.9],[-1.5,11,-.3,2.1,1.7],[1.6,10.9,.2,2.1,1.7],[0,12,-.4,1.9,1.5]].forEach((p,i)=>{sph(1,i%3===1?dk(kro,1.14):i%3===2?dk(kro,.9):kro,p[0],p[1],p[2],t,p[3],p[4],p[3]*.95).castShadow=i<4});
  for(let i=0;i<14;i++){const a=2.6+i*.31,q=3.2+(i%2)*.15;sph(.24,bl,Math.cos(a)*q,8+(i*1.7)%3.6,Math.sin(a)*q*.95-.2,t)}
  /* helle Schnittfläche am Stamm mit dem Stammwort */
  const h=1.15,w=wwBr(st)*h+.6;box(w+.2,2.1,.5,dk(B,.75),0,2.75,1.18,t,true);box(w,1.9,.5,0xf0d8a8,0,2.75,1.24,t);llWort(t,st,0,st==='spiel'?2.32:2.14,1.52,h,.12,0xd02a20);
  woerter.forEach((v,i)=>wwBlatt(t,v,st,[-.35,.4,-.2][i],[10.9,8.95,7][i],3.5,.84,[0xb8e070,0xd4ec8a,0xa8d860][i]));R.k(x,z,1.75);return t}
function ortWortfamilien(){const R=rahmen('Wortfamilien-Bäume'),g=R.g;
  R.sch(0,0,13.8,0x8ec460,.04);R.sch(0,1.2,8.2,0xe4d0a0,.08);for(let i=0;i<40;i++){const a=i*2.4,q=Math.sqrt(i/40)*7.7;R.i('cyl',Math.cos(a)*q,.1,1.2+Math.sin(a)*q,.42,.04,.42,i%2?0xd0b880:0xf0e0b8)}
  wwBaum(R,-8,-3.4,'fahr',['Fahrrad','Fahrer','abfahren'],0x4a9a44,0xf7cc2e);wwBaum(R,0,-8.2,'spiel',['Spielzeug','Spieler','mitspielen'],0x3f8a3a,0xec6aa8);wwBaum(R,8,-3.4,'back',['Backofen','backen','Backblech'],0x56a846,0xe0453a);
  /* Fahr-Familie: kleine Rundbahn, Kind fährt Rad, Tretauto, Verkehrskegel, Leiter am Baum */
  {const P=Array.from({length:20},(_,i)=>{const a=i/20*6.283;return[-8+Math.cos(a)*2.9,5+Math.sin(a)*2.1]});P.forEach((p,i)=>{const n=P[(i+1)%20];R.i('box',(p[0]+n[0])/2,.12,(p[1]+n[1])/2,1.5,.08,1.5,0x6a7078,-Math.atan2(n[1]-p[1],n[0]-p[0]));if(i%2)R.i('box',(p[0]+n[0])/2,.175,(p[1]+n[1])/2,.5,.02,.1,0xfaf8f0,-Math.atan2(n[1]-p[1],n[0]-p[0]))});
   const r=grp(-8,.1,5,g);const f=euFahrrad(0,0,0,0xe0453a,r);f.scale.setScalar(1.5);const m=euFig(-.4,0,Math.PI/2,heuteO(5,{sitzt:1,s:1,y:1.22,st:'cap'}),r);m.al.rotation.x=m.ar.rotation.x=-1.1;m.bl.rotation.x=-.9;m.br.rotation.x=-.4;wwFahr(r,P,2.6,0);bewegt(m.bl,t=>{m.bl.rotation.x=-.75+Math.sin(t*5)*.45;m.br.rotation.x=-.75-Math.sin(t*5)*.45});m.br.userData.frei=1;
   const a=grp(-8,0,5,g);a.rotation.y=.5;box(1.7,.5,.9,0x2f8fd8,0,.55,0,a,true);box(.6,.4,.84,0xfaf8f0,-.35,.95,0,a);[-.55,.55].forEach(x=>[-1,1].forEach(s=>{const c=cyl(.28,.16,0x2a2a2e,x,.3,s*.46,a);c.rotation.x=Math.PI/2}));[-.25,.25].forEach(z=>sph(.1,0xfff0b8,.86,.6,z,a));R.kasten(-8,5,1.8,1,.5);
   const l=grp(-10.7,0,-1.2,g);l.rotation.y=2.45;[-.45,.45].forEach(x=>deStab(l,[x,0,-1.5],[x,6.6,.5],.09,0xe8c48e));for(let i=1;i<9;i++)box(.9,.09,.14,0xd8a868,0,i*.72,-1.5+i*.218,l);const p=euFig(0,-.75,0,heuteO(6,{y:2.5,korb:1}),l);armSchwung(p,'al',2.5,.35,2,0);p.bl.rotation.x=-.5;R.k(-11.2,-.5,.8)}
  /* Spiel-Familie: Schaukel am Ast, Baumhaus mit Leiter, Ballspiel, Klötze und Kreisel */
  {deStab(g,[-.6,6,-8],[-5,6.3,-8.2],.24,0x8a5f3c);const s=grp(-3.9,6.1,-8.1,g);[-.5,.5].forEach(x=>cyl(.04,4.7,0xe8d8b0,x,-2.35,0,s));box(1.3,.1,.5,0xe0453a,0,-4.7,0,s);const m=euFig(0,0,0,heuteO(3,{sitzt:1,y:-4.65,s:1}),s);m.al.rotation.x=m.ar.rotation.x=-2.6;bewegt(s,t=>{s.rotation.x=Math.sin(t*1.5)*.45});R.kasten(-3.9,-8.1,1.6,3,0);
   const b=grp(3.9,0,-8.6,g);[[-1.2,-1.1],[1.2,-1.1],[-1.2,1.1],[1.2,1.1]].forEach(p=>{cyl(.16,3.7,0x7a5230,p[0],1.85,p[1],b,true);R.k(3.9+p[0],-8.6+p[1],.25)});box(3.2,.2,3,WW_H,0,3.75,0,b,true);box(2.5,2,1.9,0xd8a868,0,4.8,-.45,b,true);for(let i=0;i<4;i++)box(2.54,.05,1.94,dk(0xd8a868,.8),0,4.1+i*.45,-.45,b);deDach(b,0,5.75,-.45,2.7,2.1,1.1,0xe0453a,0xd8a868);box(.8,1.5,.1,0x6a4220,-.5,4.6,.52,b);box(.7,.7,.1,0xfff0b8,.65,4.95,.52,b);box(3.2,.1,.1,0x8a5a30,0,4.6,1.45,b);for(let i=0;i<6;i++)if(i!==2)box(.08,.8,.08,0x8a5a30,-1.5+i*.6,4.2,1.45,b);const k=euFig(.9,1,.1,heuteO(10,{s:1,y:3.85}),b);armSchwung(k,'ar',2.6,.4,4,0);
   [-.4,.4].forEach(x=>deStab(b,[x-.3,0,2.9],[x-.3,4.4,1.5],.07,0xe8c48e));for(let i=1;i<7;i++)box(.8,.08,.12,0xd8a868,-.3,i*.62,2.9-i*.197,b);R.k(3.6,-5.9,.6);
   const A=euR(R,-2.9,-2.6,1.57,7,{s:1}),C=euR(R,2.9,-2.6,-1.57,2,{s:1});armSchwung(A,'ar',1.5,.6,2.4,0);armSchwung(A,'al',1.5,.6,2.4,0);armSchwung(C,'ar',1.5,.6,2.4,Math.PI);armSchwung(C,'al',1.5,.6,2.4,Math.PI);const q=grp(0,0,0,g);sph(.38,0xe0453a,0,0,0,q);sph(.385,0xfaf8f0,0,0,0,q,1,.35,1);bewegt(q,t=>{const u=Math.sin(t*1.2);q.position.set(u*2.2,1.9+(1-u*u)*1.5,-2.6);q.rotation.z=-u*5});
   llKlotz(g,-5.2,0,-5.6,1,'S',LLF[4],.3);llKlotz(g,-5.1,1,-5.6,.8,'p',LLF[1],-.2);R.k(-5.2,-5.6,.8);llWuerfel(g,6.4,0,-7.6,1,5,LLF[2],.5);R.k(6.4,-7.6,.8)}
  /* Back-Familie: Steinofen mit Glut, Teigtisch, Bleche, Bäckerin und Bäcker */
  {const o=grp(10.2,0,4.3,g);o.rotation.y=-1.05;box(3.4,1.2,3,0xb8705a,0,.6,0,o,true);for(let i=0;i<8;i++)box(.7,.3,.06,0x9a5a48,-1.3+(i%4)*.86,.35+Math.floor(i/4)*.5,1.51,o);sph(1.65,0xd89a78,0,1.2,0,o,1,1.05,.9).castShadow=true;box(1.5,1.1,.5,0x8a5040,0,1.75,1.25,o,true);box(1.2,.85,.54,0x2a1410,0,1.68,1.27,o);const f=grp(0,1.4,1.56,o);[-.32,0,.32].forEach((x,i)=>cone(.18,.6,[0xf2902a,0xf7cc2e,0xe0453a][i],x,.25,0,f));bewegt(f,t=>{f.scale.y=1+Math.sin(t*7)*.25;f.scale.x=1+Math.sin(t*5)*.06});box(.6,1.7,.6,0xb8705a,.4,3,-.6,o,true);rauch(o,.4,4,-.6);R.kasten(10.2,4.3,3.5,3.1,-1.05);
   tischL(g,6,5.4,3.4,1.5,WW_H,-.35);R.kasten(6,5.4,3.5,1.6,-.35);const q=grp(6,1.02,5.4,g);q.rotation.y=-.35;box(1.5,.07,1.1,0x5a6068,-.8,.03,0,q,true);for(let i=0;i<6;i++)sph(.2,0xd8934a,-1.25+(i%3)*.45,.14,-.25+(i>2?.5:0),q,1,.7,.8);sph(.4,0xf4e6c8,.75,.12,.1,q,1.3,.45,1);const n=grp(.75,.4,.1,q);const w=cyl(.14,1.2,0xe8c48e,0,0,0,n,true);w.rotation.z=Math.PI/2;[-.75,.75].forEach(x=>{cyl(.07,.3,0xa8743f,x,0,0,n).rotation.z=Math.PI/2});bewegt(n,t=>{n.position.z=.1+Math.sin(t*2.6)*.3});
   const b=euR(R,4.9,3.9,-.35,1,{schuerze:1,j:0xfaf8f0,hut:'muetze'});armSchwung(b,'ar',1.1,.2,2.6,0);armSchwung(b,'al',1.1,.2,2.6,0);const c=euR(R,7.9,7.2,-2.6,4,{s:1,schuerze:1,hut:'muetze'});c.ar.rotation.x=c.al.rotation.x=-1.2;
   const d=euR(R,8.2,2.2,1,8,{schuerze:1,hut:'muetze'});const s=grp(0,-.8,.1,d.ar);const st=cyl(.05,2.4,0xa8743f,0,-.2,.7,s);st.rotation.x=1.5;box(.8,.06,.7,0xd8a868,0,-.12,2.1,s);sph(.22,0xd8934a,0,0,2.1,s,1.2,.6,1);armSchwung(d,'ar',1,.12,1.5,0);
   const k=grp(4.2,0,8.9,g);k.rotation.y=-.5;box(1.6,.9,.9,WW_H,0,.45,0,k,true);for(let i=0;i<5;i++){const e=sph(.17,0xd8934a,-.5+i*.25,1.1,(i%2)*.3-.1,k,.8,1.9,.8);e.rotation.x=.5}R.kasten(4.2,8.9,1.7,1,-.5)}
  /* Lehrerin zeigt, Kinder lesen, Bank, Hase, Vögel */
  {const l=euR(R,-3,.9,-1.5,11,{j:0x7a55c8});armSchwung(l,'ar',2.2,.2,1.3,0);const b=grp(0,-.75,.25,l.al);box(.6,.06,.45,0xe0453a,0,0,0,b);l.al.rotation.x=-.8;euR(R,-3.3,3,-2.9,13,{s:1,ruck:LLF[2]});
   llLinealbank(g,4.4,.6,-1.3,3);R.kasten(4.4,.6,.9,3.1,0);[-.7,.7].forEach((x,i)=>{const q=grp(4.4,0,.6,g);q.rotation.y=-1.3;const m=euFig(x,-.05,0,heuteO(14+i*2,{sitzt:1,y:.67,s:1}),q);m.ar.rotation.x=m.al.rotation.x=-1.1;if(!i){const u=grp(0,-.75,.3,m.ar);box(.5,.06,.4,LLF[5],-.2,0,0,u)}});
   euTier(R,haseM,-4.4,9.4,1,1.2,.5);const q=R.P(0,-3);flieger(q[0],q[1],10,14.5,0,.4,SV[1][0],SV[1][1]);const u=R.P(5,2);falter(u[0],u[1],3,1.8,1,0xf6d030);const e=eichM(g);e.position.set(-6.1,.1,-6.6);e.rotation.y=-.8;leben(e)}
  [[-5.4,-11.8,0,.8],[6.4,-11.4,3,.9],[-12.2,3,3,.7]].forEach(p=>{const q=R.P(p[0],p[1]);waldBaum(q[0],q[1],p[2],p[3])});[[-11.6,-7.2],[11.9,-6.6],[12.2,.6],[-5.2,11.6],[6.8,10.6],[-2.2,-12.4]].forEach((p,i)=>{const q=R.P(p[0],p[1]);busch(q[0],q[1],.9)});
  for(let i=0;i<44;i++){const a=i*2.4,q=8.8+((i*7)%10)*.45,x=Math.cos(a)*q,z=Math.sin(a)*q;if(Math.abs(x)<3&&z>0||Math.hypot((x+8)/3.9,(z-5)/3.1)<1)continue;R.i('blm',x,.36,z,.16,.12,.16,LLF[(i*3)%8]);R.i('cyl',x,.18,z,.03,.36,.03,0x3f9a46)}deRand(R,44,12.6,14.4)}

/* ---------- Reimbrücke: vier Reimpaare als große Dinge auf Sockeln, verbunden durch farbige Bögen ---------- */
const WW_DING={
 Haus:g=>{box(1.9,1.5,1.5,0xfaf0d8,0,.75,0,g,true);deDach(g,0,1.5,0,2,1.6,1,0xe0453a,0xfaf0d8);[1,-1].forEach(s=>{box(.5,.95,.08,0x2f8fd8,s*.4,.48,s*.77,g);box(.45,.45,.08,0x8fd0f0,-s*.5,.85,s*.77,g);box(.07,.45,.1,0xfafaf4,-s*.5,.85,s*.78,g)});box(.34,.9,.34,0x9a5a40,.55,2.3,.3,g)},
 Maus:g=>{const f=0x9a9aa4;sph(.85,f,0,.85,0,g,.95,1.05,.9).castShadow=true;sph(.6,0xe0e0e6,0,.8,.32,g,.9,1,.8);const k=grp(0,2,.15,g);sph(.62,f,0,0,0,k).castShadow=true;[-1,1].forEach(s=>{const o=cyl(.42,.14,f,s*.55,.5,-.05,k);o.rotation.x=Math.PI/2;const i=cyl(.28,.18,0xf2b0b8,s*.55,.5,-.02,k);i.rotation.x=Math.PI/2;sph(.09,0x1a1a1a,s*.24,.1,.54,k);sph(.17,f,s*.5,-.8,.6,k);sph(.26,f,s*.45,-1.95,.5,k,1,.5,1.5);[0,.12].forEach(y=>box(.5,.02,.02,0x4a4a50,s*.42,-.1-y,.58,k))});sph(.26,0xd0d0d8,0,-.12,.56,k);sph(.1,0xec6aa8,0,-.04,.8,k);const P=[[0,.2,-.8],[.5,.15,-1.1],[1,.35,-1],[1.2,.8,-.8]];for(let i=0;i<3;i++)deStab(g,P[i],P[i+1],.06,0xf2b0b8);bewegt(k,t=>{k.rotation.z=Math.sin(t*1.6)*.14})},
 Hose:g=>{const b=0x2a5aa8;[-1,1].forEach(s=>{const l=box(.72,2,.7,b,s*.45,1,0,g,true);l.rotation.z=s*.07;box(.78,.22,.76,0x7ab0e0,s*.52,.12,0,g);[1,-1].forEach(z=>box(.4,.42,.05,dk(b,1.25),s*.42,1.7,z*.37,g))});box(1.66,.85,.78,b,0,2.1,0,g,true);box(1.72,.24,.84,0x8a5a2a,0,2.45,0,g);[1,-1].forEach(z=>box(.34,.3,.06,0xf2c230,0,2.45,z*.43,g))},
 Dose:g=>{bwRund(g,.95,2.2,0xc4ccd4,0,1.1,0,true);bwRund(g,.98,1.4,0xe0453a,0,1.1,0);[.06,2.2].forEach(y=>bwRund(g,1.02,.14,0x9aa4ae,0,y,0));[0,Math.PI].forEach(a=>{const q=grp(0,1.1,0,g);q.rotation.y=a;sph(.42,0xf7a03a,0,-.02,.92,q,1,.9,.3);sph(.2,0x3fae55,.06,.4,.95,q,1,.4,.3)});const d=grp(0,2.3,-.85,g);d.rotation.x=-1.1;bwRund(d,.9,.08,0xdfe4ea,0,0,.85,true);sph(.18,0x9aa4ae,0,.08,1.4,d)},
 Fisch:g=>{const f=0xf2902a,k=grp(0,1.45,0,g);sph(1,f,0,0,0,k,1.35,.9,.55).castShadow=true;sph(.8,0xf7cc2e,.1,-.15,0,k,1.3,.8,.6);const s=grp(-1.25,0,0,k);[-1,1].forEach(v=>{const c=cone(.5,1,0xe0453a,-.4,v*.35,0,s,true);c.scale.z=.14;c.rotation.z=-v*.9-Math.PI/2+Math.PI*(v<0?0:0)});[-1,1].forEach(v=>{sph(.2,0xffffff,.85,.2,v*.36,k,1,1,.6);sph(.1,0x1a1a1a,.92,.2,v*.46,k);const c=cone(.25,.6,0xe0453a,0,-.2,v*.6,k);c.rotation.x=v*1.9});const c=cone(.4,.7,0xe0453a,-.1,1,0,k);c.scale.z=.14;sph(.14,0xd04a3a,1.34,-.08,0,k,.6,1,1.2);cyl(.09,.7,0x8fd0f0,0,.3,0,g);s.userData.frei=1;bewegt(k,t=>{k.rotation.y=Math.sin(t*1.8)*.3;s.rotation.y=Math.sin(t*4)*.5})},
 Tisch:g=>{box(2.5,.2,1.7,0xa8743f,0,1.5,0,g,true);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>box(.22,1.45,.22,0x8a5a30,p[0]*1.05,.73,p[1]*.65,g,true));[1,-1].forEach(s=>box(2.2,.22,.1,0x8a5a30,0,1.3,s*.7,g));box(1.3,.05,1.74,0xfaf8f0,0,1.62,0,g);[1,-1].forEach(s=>box(1.3,.4,.05,0xfaf8f0,0,1.44,s*.87,g));cyl(.2,.45,0x2f8fd8,0,1.86,0,g);[[-.14,0],[.14,.08],[0,-.12]].forEach((p,i)=>{cyl(.03,.5,0x3f9a46,p[0]*.8,2.25,p[1],g);sph(.17,LLF[[0,2,6][i]],p[0]*1.4,2.5+i*.06,p[1],g)})},
 Sonne:g=>{cyl(.1,.8,0xc89a20,0,.3,0,g);const k=grp(0,1.6,0,g);const r=grp(0,0,0,k);for(let i=0;i<10;i++){const a=i/10*6.283,c=cone(.22,.6,i%2?0xf2902a:0xf7b02a,Math.cos(a)*1.2,Math.sin(a)*1.2,0,r,true);c.rotation.z=a-Math.PI/2}sph(.92,0xf7cc2e,0,0,0,k,1,1,.6).castShadow=true;[0,Math.PI].forEach(a=>{const q=grp(0,0,0,k);q.rotation.y=a;[-1,1].forEach(s=>{sph(.1,0x2a2a2a,s*.3,.18,.52,q);sph(.14,0xf2902a,s*.5,-.1,.44,q,1,.8,.5)});for(let i=0;i<5;i++)sph(.055,0xb84a1a,(i-2)*.14,-.3+Math.abs(i-2)*.06,.53,q)});bewegt(r,t=>{r.rotation.z=t*.5})},
 Tonne:g=>{const b=0xa8743f;bwRund(g,.95,2.2,b,0,1.1,0,true);bwRund(g,1.08,1.2,dk(b,1.08),0,1.1,0,true);for(let i=0;i<14;i++){const a=i/14*6.283;box(.05,1.2,.05,dk(b,.7),Math.cos(a)*1.08,1.1,Math.sin(a)*1.08,g)}[.25,.62,1.58,1.95].forEach(y=>bwRund(g,y>.4&&y<1.7?1.11:1,.13,0x5a6068,0,y,0));bwRund(g,.86,.06,0x5a9ae0,0,2.2,0);cyl(.09,.5,0xc4ccd4,0,.6,1.1,g).rotation.x=Math.PI/2}};
function wwSockel(R,wort,x,z,rot,col){const g=grp(x,0,z,R.g);g.rotation.y=rot;box(2.5,.25,2.5,dk(col,.75),0,.13,0,g,true);box(2.2,1.3,2.2,col,0,.85,0,g,true);box(2.45,.2,2.45,WW_P,0,1.55,0,g,true);[0,Math.PI].forEach(a=>{const q=grp(0,0,0,g);q.rotation.y=a;box(2.06,.94,.06,WW_P,0,.9,1.1,q);llWort(q,wort,0,.6,1.15,.66,.07,dk(col,.72))});[-1,1].forEach(s=>box(.05,.9,1.8,dk(col,1.2),s*1.1,.85,0,g));const d=grp(0,1.65,0,g);d.rotation.y=0;WW_DING[wort](d);R.kasten(x,z,2.5,2.5,rot);return g}
/* Bogen aus zwei Ständern und einem Halbkreis */
function wwBogen(R,x,z,rot,r,y,col){const g=grp(x,0,z,R.g);g.rotation.y=rot;[-1,1].forEach(s=>{cyl(.17,y,col,s*r,y/2,0,g,true);cyl(.34,.3,dk(col,.75),s*r,.15,0,g);R.k(x+Math.cos(rot)*s*r,z-Math.sin(rot)*s*r,.3)});const t=new THREE.Mesh(bwGeo('wwB'+r,()=>new THREE.TorusGeometry(r,.17,6,24,Math.PI)),mat(col));t.position.y=y;t.castShadow=true;g.add(t);
  for(let i=1;i<8;i++){const a=i/8*Math.PI;sph(.3,i%2?WW_P:dk(col,1.2),Math.cos(a)*r,y+Math.sin(a)*r,0,g)}return g}
function ortReimbruecke(){const R=rahmen('Reimbrücke'),g=R.g;
  /* Uferplätze */
  [[-2,9.2,4.6],[1.7,-9.6,4.4]].forEach(p=>{R.sch(p[0],p[1],p[2],0xe4d0a0,.04);for(let i=0;i<26;i++){const a=i/26*6.283,x=p[0]+Math.cos(a)*(p[2]-.4),z=p[1]+Math.sin(a)*(p[2]-.4);const w=R.P(x,z);if(imSee(w[0],w[1],.8)||wegAbstand(w[0],w[1])<.2)continue;R.i('box',x,.08,z,.9,.07,.5,LLF[i%8],-a+Math.PI/2)}});
  const paar=(a,b,x,z,rot,w,col)=>{const c=Math.cos(rot),s=Math.sin(rot);wwSockel(R,a,x-c*w,z+s*w,rot,col);wwSockel(R,b,x+c*w,z-s*w,rot,col)};
  paar('Haus','Maus',-2.3,9.5,-.2,3.6,0x2f8fd8);wwBogen(R,-2.3,9.5,-.2,5.2,2.2,0x2f8fd8);
  paar('Hose','Dose',-1.4,6.9,-.1,7.3,0x3fae55);wwBogen(R,-1.4,6.9,-.1,5.6,3.2,0x3fae55);
  paar('Fisch','Tisch',1.9,-10,-.12,3.6,0xec6aa8);wwBogen(R,1.9,-10,-.12,5.2,2.2,0xec6aa8);
  paar('Sonne','Tonne',1.3,-7.8,-.1,7.2,0xf2902a);wwBogen(R,1.3,-7.8,-.1,5.6,3.2,0xf2902a);
  /* Geländerschmuck: Blumenkästen außen am Geländer, Wimpelkette, Laternen; die Fahrbahn bleibt frei */
  {const b=grp(0,0,1,g);b.rotation.y=.054;[-1,1].forEach(s=>{for(let i=0;i<5;i++){const z=-4.6+i*2.3;box(1.5,.34,.44,LLF[(i*3+(s>0?1:4))%8],0,0,0,grp(s*2.48,.8,z,b),true).rotation.y=Math.PI/2;for(let j=0;j<4;j++){const c=grp(s*2.5,1.02,z-.54+j*.36,b);sph(.2,0x4aa84e,0,0,0,c,1,.7,1);sph(.13,LLF[(i+j*3)%8],s*.06,.16,0,c)}}
    for(let i=0;i<11;i++){const w=grp(s*2.3,.55,-5.6+i*1.12,b);const q=cone(.2,.42,LLF[(i+(s>0?3:0))%8],s*.08,-.22,0,w);q.rotation.x=Math.PI;q.scale.x=.06}
    [-6.2,6.2].forEach((z,i)=>{const sx=s*2.6,l=grp(sx,0,z,b);cyl(.1,2.6,0x6a4220,0,1.3,0,l,true);const m=new THREE.Mesh(gSph,new THREE.MeshBasicMaterial({color:0xfff0b8}));m.position.y=2.8;m.scale.setScalar(.3);l.add(m);cone(.36,.3,0xe0453a,0,3.15,0,l);R.k(sx+z*.054,1+z-sx*.054,.2)})})}
  /* Papierschiff mit Maus und Laterne schaukelt am Ufer, Angelkind */
  {const s=grp(-7.2,.25,.4,g);const q=llPapierschiff(s,1.15,0xfafaf4);q.rotation.y=.35;const m=grp(.2,.85,0,s);m.scale.setScalar(.45);WW_DING.Maus(m);bewegt(s,t=>{s.position.y=.22+Math.sin(t*1.5)*.08;s.rotation.z=Math.sin(t*1.1)*.07;s.position.x=-7.2+Math.sin(t*.4)*.8})}
  {const s=grp(8,.22,-1.6,g);llPapierschiff(s,.95,0xf7cc2e).rotation.y=-.3;bewegt(s,t=>{s.position.y=.2+Math.sin(t*1.4+2)*.08;s.rotation.z=Math.sin(t*1.2+1)*.07})}
  /* Menschen: Reimlehrerin, Klatschkinder, Angelkind, Sitzende am Ufer, Spaziergänger über die Brücke */
  {const l=euR(R,2.6,7.4,-2.3,1,{j:0xd8403a});armSchwung(l,'ar',1.9,.3,1.6,0);l.al.rotation.x=-.9;const u=grp(0,-.75,.25,l.al);box(.6,.06,.45,0xf7cc2e,0,0,0,u);
   [[9.9,6.8,-1.57,5],[8.5,6.8,1.57,10]].forEach((p,i)=>{const m=euR(R,p[0],p[1],p[2],p[3],{s:1});armSchwung(m,'ar',1.6,.35,3.4,0);armSchwung(m,'al',1.6,.35,3.4,Math.PI)});
   const a=euFig(-5.6,-6,.15,heuteO(13,{s:1,sitzt:1,y:.62}),g);sph(.55,0x9aa0a6,-5.6,.3,-6.1,g,1.2,.7,1);R.k(-5.6,-6.1,.7);a.ar.rotation.x=-1.2;const r=grp(0,-.75,.1,a.ar);const st=cyl(.04,3.2,0xa8743f,0,-1.1,.5,r);st.rotation.x=.35;
   const b=euR(R,-3.4,-7.4,.9,7,{s:1});armSchwung(b,'ar',2.5,.4,4,0);const e=euR(R,5.2,-6.9,-1.1,4,{});armSchwung(e,'al',1.8,.25,1.5,1);
   euLaeufer(R,[[-2.8,10],[-.7,8],[-.6,3],[-.6,-3],[-.2,-6],[1.2,-10],[2.4,-10.2],[1,-6.2],[.7,-3],[.7,3],[.1,7.8],[-1.8,10.2]],1.8,0,heuteO(6,{}));}
  {const q=R.P(0,1);flieger(q[0],q[1],8,9.5,0,.4,SV[4][0],SV[4][1]);const w=R.P(-7,9);falter(w[0],w[1],2,1.8,0,0xf08a2a)}
  [[-10.2,6],[8.4,9],[-8.4,-10],[9.8,-9.8]].forEach(p=>{const q=R.P(p[0],p[1]);if(!imSee(q[0],q[1],1.2))rosenbusch(q[0],q[1],.9)});
  for(let i=0;i<60;i++){const a=i*2.4,q=5.4+((i*7)%10)*.58,x=Math.cos(a)*q,z=Math.sin(a)*q,w=R.P(x,z);if(imSee(w[0],w[1],.7)||wegAbstand(w[0],w[1])<.5)continue;if(i%3)R.i('blm',x,.36,z,.16,.12,.16,LLF[i%8]);else R.i('con',x,.35,z,.1,.7,.1,0x4aa040);if(i%3)R.i('cyl',x,.18,z,.03,.36,.03,0x3f9a46)}}

/* ---------- Artikel-Wiese: blaues Haus der, rotes Haus die, grünes Haus das; davor passende Dinge, Kinder sortieren ---------- */
function wwAuto(g,col){box(3.2,.75,1.6,col,0,.75,0,g,true);box(1.7,.7,1.4,col,-.1,1.42,0,g,true);box(1.74,.46,1.2,0x9ad4f0,-.1,1.44,0,g);[-.45,.3].forEach(x=>box(.62,.46,1.44,0x9ad4f0,x,1.44,0,g));[-1,1].forEach(x=>[-1,1].forEach(s=>{const r=cyl(.4,.28,0x2a2a2e,x,.4,s*.75,g,true);r.rotation.x=Math.PI/2;const n=cyl(.18,.31,0xd8dce0,x,.4,s*.75,g);n.rotation.x=Math.PI/2}));[-.5,.5].forEach(z=>{sph(.14,0xfff0b8,1.6,.82,z,g);sph(.11,0xe0302a,-1.6,.82,z,g)});box(.12,.16,1.5,0xd8dce0,1.6,.5,0,g);box(.12,.16,1.5,0xd8dce0,-1.6,.5,0,g)}
function wwArtikelhaus(R,wort,x,z,rot,col){const h=grp(x,0,z,R.g);h.rotation.y=rot;box(5.4,4.6,3.8,col,0,2.3,0,h,true);box(5.6,.4,4,dk(col,.7),0,.2,0,h);deDach(h,0,4.6,0,5.6,4,2,dk(col,.72),col);box(.7,1.5,.7,WW_P,1.5,6,-.6,h,true);box(.8,.2,.8,dk(col,.6),1.5,6.8,-.6,h);
  box(3.4,1.75,.12,WW_P,0,3.72,1.92,h,true);llWort(h,wort,0,3.12,2.02,1.5,.12,dk(col,.78));box(1.35,2.75,.12,0xfaf8f0,0,1.4,1.91,h);box(1.1,2.6,.16,dk(col,.6),0,1.3,1.94,h);sph(.09,0xf2c230,.36,1.3,2.05,h);box(1.7,.2,.9,0xd8c8a0,0,.1,2.4,h);
  [-1.75,1.75].forEach(v=>{box(1.15,1.15,.1,0xfaf8f0,v,1.75,1.92,h);box(.92,.92,.14,0x8fd0f0,v,1.75,1.93,h);box(.07,.92,.18,0xfaf8f0,v,1.75,1.94,h);box(1.25,.26,.34,0x9a6a3a,v,1.02,2.08,h);[-.4,0,.4].forEach((u,i)=>sph(.17,i%2?WW_P:dk(col,1.3),v+u,1.26,2.1,h))});
  /* Rückseite und Seiten mit Fenstern */[-1.5,1.5].forEach(v=>{box(1.2,1.2,.1,0xfaf8f0,v,2.6,-1.92,h);box(.95,.95,.14,0x8fd0f0,v,2.6,-1.93,h)});[-1,1].forEach(s=>{box(.1,1.2,1.2,0xfaf8f0,s*2.72,2.5,0,h);box(.14,.95,.95,0x8fd0f0,s*2.73,2.5,0,h)});box(1.3,2.6,.1,WW_P,0,1.3,-1.92,h);box(1.05,2.45,.14,dk(col,.6),0,1.22,-1.93,h);[-1,1].forEach(v=>{box(1.5,.5,.5,0x9a6a3a,v*1.7,.25,-2.2,h);for(let i=0;i<4;i++)sph(.24,i%2?WW_P:dk(col,1.3),v*1.7-.55+i*.37,.7,-2.2,h)});R.kasten(x,z,5.6,4,rot);return h}
function ortArtikelwiese(){const R=rahmen('Artikel-Wiese mit drei Häusern'),g=R.g,BL=0x2f78d0,RO=0xe0453a,GR=0x3fa050;
  R.sch(0,0,12.8,0x9ccc66,.04);R.sch(0,2.4,3.3,0xe4d0a0,.09);
  wwArtikelhaus(R,'der',-8.3,-5,.62,BL);wwArtikelhaus(R,'die',0,-9.6,0,RO);wwArtikelhaus(R,'das',8.3,-5,-.62,GR);
  /* farbige Plattenwege vom Platz zu den Häusern */
  [[-2.2,1,-6.4,-2.6,BL],[0,-.6,0,-6.4,RO],[2.2,1,6.4,-2.6,GR]].forEach(w=>{for(let i=0;i<7;i++){const f=i/6;[-.5,.5].forEach(s=>{const a=Math.atan2(w[3]-w[1],w[2]-w[0]);R.i('box',w[0]+(w[2]-w[0])*f-Math.sin(a)*s,.1,w[1]+(w[3]-w[1])*f+Math.cos(a)*s,.78,.08,.86,i%2?w[4]:dk(w[4],1.25),-a)})}});
  const PL=[[-4.6,10.4,1.3],[4.2,11,1.3],[-9.8,7.4,1.3],[10,7.6,1.3]],platz=(x,z,c,r)=>{PL.push([x,z,r||1.7]);const s=R.sch(x,z,r||1.7,c,.12);R.sch(x,z,(r||1.7)-.25,dk(c,1.3),.15);const q=grp(x,.15,z,g);R.k(x,z,(r||1.7)-.45);return q};
  /* der: Baum, Ball, Hut, Stuhl, Apfel */
  {const a=platz(-11,.4,BL,1.6);cyl(.32,2,0x7a5230,0,1,0,a,true);[[0,2.9,0,1.35],[.7,2.4,.3,.85],[-.7,2.5,-.1,.85],[0,3.8,0,.8]].forEach((p,i)=>sph(p[3],i%2?0x56a846:0x3f8a3a,p[0],p[1],p[2],a).castShadow=true);
   const b=platz(-7.6,1.6,BL,1.4),k=grp(0,1,0,b);for(let i=0;i<6;i++){const w=new THREE.Mesh(bwGeo('wwKeil',()=>new THREE.SphereGeometry(1,3,8,0,Math.PI/3)),mat([0xe0453a,0xfaf8f0,0x2f8fd8,0xfaf8f0,0xf7cc2e,0xfaf8f0][i]));w.rotation.y=i*Math.PI/3;w.castShadow=true;k.add(w)}k.rotation.z=.35;cyl(.18,.05,0xfaf8f0,0,.99,0,k);bewegt(k,t=>{k.position.y=1+Math.abs(Math.sin(t*2.2))*.7;k.rotation.y=t*.8});
   const c=platz(-4.9,4.9,BL,1.4);bwRund(c,1.15,.1,0x3a3a44,0,.08,0,true);bwRund(c,.7,1.25,0x3a3a44,0,.7,0,true);bwRund(c,.73,.26,0xe0453a,0,.3,0);bwRund(c,.72,.08,0x50505c,0,1.34,0);
   const d=platz(-9.6,4.6,BL,1.4);d.rotation.y=.9;const s=deStuhl(d,0,0,0,0xf2902a);s.scale.setScalar(1.75);
   const e=platz(-7.2,8.2,BL,1.4);sph(.95,0xd8302a,0,.9,0,e,1,.94,1).castShadow=true;sph(.5,0xf06a4a,.35,1.1,.5,e,.7,.8,.7);cyl(.07,.6,0x5a3a22,.04,1.9,0,e).rotation.z=-.2;sph(.34,0x4aa84e,.42,2.05,0,e,1.2,.2,.6)}
  /* die: Blume, Sonne, Tasse, Birne, Leiter (lehnt am Haus) */
  {const a=platz(-3.5,-5.2,RO,1.3);cyl(.1,1.9,0x3f9a46,0,.95,0,a);[-1,1].forEach(s=>{const b=sph(.5,0x4aa84e,s*.42,.7,0,a,1,.25,.5);b.rotation.z=s*.5});const k=grp(0,2.2,.1,a);for(let i=0;i<7;i++){const w=i*.898,b=sph(.42,0xec6aa8,Math.cos(w)*.62,Math.sin(w)*.62,0,k,1,.7,.35);b.rotation.z=w}sph(.36,0xf7cc2e,0,0,.1,k,1,1,.5);bewegt(k,t=>{k.rotation.z=Math.sin(t*1.2)*.2});
   const b=platz(3.6,-5.1,RO,1.3);WW_DING.Sonne(b);
   const c=platz(-2.9,-2.5,RO,1.35);bwRund(c,1.15,.1,0xfaf8f0,0,.06,0,true);bwRund(c,.8,1.15,0xfaf8f0,0,.7,0,true);bwRund(c,.82,.3,0xe0453a,0,.75,0);bwRund(c,.7,.04,0x7a4a2a,0,1.28,0);const h=new THREE.Mesh(bwGeo('wwHenkel',()=>new THREE.TorusGeometry(.36,.1,6,12)),mat(0xfaf8f0));h.position.set(.98,.75,0);c.add(h);const da=[0,1,2].map(i=>{const s=sph(.18,0xffffff,0,0,0,c);s.userData.frei=1;return s});bewegt(da[0],t=>{da.forEach((s,i)=>{const u=(t*.4+i/3)%1;s.position.set(Math.sin(u*5+i)*.2,1.5+u*1.5,0);s.scale.setScalar(.08+.16*Math.sin(u*Math.PI))})});
   const d=platz(2.9,-2.5,RO,1.3);sph(.82,0xd8c83a,0,.78,0,d,1,.95,1).castShadow=true;sph(.5,0xd8c83a,0,1.55,0,d,1,1.2,1);cyl(.06,.5,0x5a3a22,.04,2.3,0,d).rotation.z=.2;sph(.28,0x4aa84e,.36,2.35,0,d,1.2,.2,.6);
   const l=grp(1.95,0,-7.1,g);[-.35,.35].forEach(x=>deStab(l,[x,0,.75],[x,4.6,-.45],.08,0xe0a040));for(let i=1;i<8;i++)box(.72,.08,.12,0xc88830,0,i*.56,.75-i*.146,l);R.k(1.95,-6.6,.6)}
  /* das: Buch, Auto, Fahrrad, Boot, Zelt */
  {const a=platz(10.8,.3,GR,1.9);a.rotation.y=-.9;const w=grp(0,0,0,a);w.scale.setScalar(.95);wwAuto(w,0xf7cc2e);
   const b=platz(7.3,1.7,GR,1.4);b.rotation.y=-.5;[-1,1].forEach(s=>{const q=grp(0,.5,0,b);q.rotation.z=s*.28;box(1.2,.1,1.7,0x7a55c8,s*.6,0,0,q,true);box(1.1,.16,1.5,0xfdfcf6,s*.56,.1,0,q);for(let i=0;i<5;i++)box(.8,.02,.06,0x8a8a94,s*.58,.19,-.5+i*.25,q)});box(.9,.5,1,0x9a6a3a,0,.25,0,b);
   const c=platz(5,5.2,GR,1.5);c.rotation.y=.4;euFahrrad(0,0,0,0x2f8fd8,c).scale.setScalar(1.75);
   const d=platz(9.5,4.8,GR,1.7);d.rotation.y=-.6;sph(1,0xa8743f,0,.5,0,d,1.45,.5,.7).castShadow=true;box(2.2,.1,.95,0xd8a868,0,.74,0,d);cyl(.06,2.6,0x7a5230,0,1.9,0,d);const s=grp(0,1.9,0,d);llPapier(s,'wwsegel',[[[.08,-.8,0],[1.2,-.8,0],[.08,1.2,0]],[[-.08,-.8,0],[-.9,-.8,0],[-.08,.8,0]]],0xfaf8f0);box(.6,.2,.03,0xe0453a,.38,3.1-1.9,0,s);bewegt(s,t=>{s.rotation.y=Math.sin(t*1.1)*.3});
   const e=platz(6.6,8.6,GR,1.6);e.rotation.y=-.5;llPapier(e,'wwzelt',[[[-1.2,0,-1.1],[-1.2,0,1.1],[0,1.9,-1.1]],[[-1.2,0,1.1],[0,1.9,1.1],[0,1.9,-1.1]],[[1.2,0,-1.1],[1.2,0,1.1],[0,1.9,-1.1]],[[1.2,0,1.1],[0,1.9,1.1],[0,1.9,-1.1]],[[-1.2,0,-1.1],[1.2,0,-1.1],[0,1.9,-1.1]]],0xf2902a);llPapier(e,'wwzelt2',[[[-1.2,0,1.12],[-.3,0,1.12],[0,1.9,1.12]],[[1.2,0,1.12],[.3,0,1.12],[0,1.9,1.12]]],0xf7cc2e);box(.1,.1,2.5,0x7a5230,0,1.92,0,e)}
  /* Kiste mit gemischten Dingen in der Mitte; Kinder tragen Ball, Blume und Buch zum richtigen Haus */
  {const k=grp(0,0,2.6,g);box(2.4,1,1.5,WW_H,0,.5,0,k,true);box(2.1,.06,1.2,0x5a3a22,0,1,0,k);[-1,1].forEach(s=>box(.14,1.04,1.54,dk(WW_H,.75),s*.9,.5,0,k));sph(.36,0xe0453a,-.6,1.2,.1,k);llStift(k,.2,-.2,1.2,.1,0xf7cc2e,{y:.9,neig:.4});cyl(.22,.45,0xfaf8f0,.7,1.2,.2,k);box(.6,.14,.45,0x7a55c8,.1,1.1,.3,k).rotation.z=.3;box(.5,.5,.1,0x3fae55,.75,1.25,-.3,k).rotation.z=.4;R.kasten(0,2.6,2.5,1.6,0)}
  wwTraeger(R,[-1.9,1],[-5.4,-1.8],1.5,0,5,k=>{sph(.4,0xfaf8f0,0,0,0,k);sph(.41,0xe0453a,0,0,0,k,1,.35,1)});wwTraeger(R,[0,.6],[0,-5.6],1.6,2,8,k=>{cyl(.04,.8,0x3f9a46,0,0,0,k);for(let i=0;i<5;i++)sph(.15,0xec6aa8,Math.cos(i*1.257)*.2,.5+Math.sin(i*1.257)*.2,0,k);sph(.12,0xf7cc2e,0,.5,.06,k)});wwTraeger(R,[1.9,1],[5.4,-1.8],1.5,4,10,k=>{box(.75,.12,.95,0x2f8fd8,0,0,0,k);box(.7,.1,.9,0xfdfcf6,0,.02,.04,k)});
  {const l=euR(R,-3.3,8.2,2.4,3,{j:0xf2902a});armSchwung(l,'ar',1.9,.25,1.4,0);euR(R,3.4,8,-2.6,12,{s:1,ruck:LLF[0]});const m=euR(R,-5.3,1.9,-1.4,7,{s:1});armSchwung(m,'ar',1.5,.5,2.2,0);const a=euR(R,4.8,1.7,1.3,2,{});armSchwung(a,'al',1.7,.25,1.7,1);const b=euR(R,-1.8,-4.9,-1.7,15,{s:1,korb:1});armSchwung(b,'ar',.9,.15,2,0)}
  /* vorn: Beete in den drei Farben, Lineal-Bank */
  [[-4.6,10.4,BL],[4.2,11,GR],[-9.8,7.4,BL],[10,7.6,GR]].forEach((b,k)=>{R.sch(b[0],b[1],1.25,0x8a5f3c,.1);for(let i=0;i<14;i++){const a=i*2.4,q=Math.sqrt(i/14)*1.05,x=b[0]+Math.cos(a)*q,z=b[1]+Math.sin(a)*q;R.i('cyl',x,.3,z,.03,.5,.03,0x3f9a46);R.i('blm',x,.58,z,.2,.15,.2,i%3?b[2]:WW_P)}});
  [[-12,-1.6],[11.6,-2.4],[-3.9,-11.2],[4.1,-11.2]].forEach((p,i)=>{const q=R.P(p[0],p[1]);if(i<2)busch(q[0],q[1],.8);else waldBaum(q[0],q[1],[3,0][i%2],.75)});
  {const q=R.P(0,0);flieger(q[0],q[1],8,10,1,.4,SV[3][0],SV[3][1]);const w=R.P(-5,6);falter(w[0],w[1],3,1.8,0,0x5aa8f0);const v=R.P(5,6);falter(v[0],v[1],3,1.6,2,0xf6d030)}
  for(let i=0;i<70;i++){const a=i*2.4,q=3.6+((i*7)%20)*.45,x=Math.cos(a)*q,z=Math.sin(a)*q;if(Math.abs(x)<3||z<-7||PL.some(p=>Math.hypot(p[0]-x,p[1]-z)<p[2]+.1))continue;const c=Math.abs(x)<3.6?RO:x<0?BL:GR;if(i%3)R.i('blm',x,.34,z,.15,.12,.15,i%2?dk(c,1.3):0xfaf8f0);R.i(i%3?'cyl':'con',x,i%3?.17:.32,z,i%3?.03:.09,i%3?.34:.64,i%3?.03:.09,0x3f9a46)}deRand(R,42,11.8,13.4)}

/* ---------- Wörterbuch-Turm: Turm aus Riesenbüchern, unten offen, Register A bis Z, Wendeltreppe, Flaschenzug ---------- */
function ortWoerterbuchturm(){const R=rahmen('Wörterbuch-Turm'),g=R.g;
  R.sch(0,0,11.8,0xd8c8a0,.04);R.sch(0,0,8.6,0xb8d4e8,.08);for(let i=0;i<44;i++){const a=i/44*6.283;R.i('box',Math.cos(a)*10.4,.1,Math.sin(a)*10.4,1.1,.06,.6,LLF[i%8],-a+Math.PI/2)}for(let i=0;i<30;i++){const a=i*2.4,q=5+Math.sqrt(i/30)*3.2;R.i('box',Math.cos(a)*q,.11,Math.sin(a)*q,.9,.03,.62,0xfdfcf6,a)}
  const T=grp(0,0,-2.4,g),tz=-2.4;
  /* Erdgeschoss: links und rechts Bücherstapel als Wände, hinten Bücherwand, vorn 4,5 breit offen */
  [-1,1].forEach(s=>{let y=0;for(let i=0;i<5;i++){const h=[.9,.8,.95,.75,.85][i];llBuch(T,s*3.35+((i*5)%3-1)*.06,y,((i*7)%3-1)*.06,2.1,6.6,h,LLF[(i*3+(s>0?1:4))%8],0);y+=h}R.kasten(s*3.35,tz,2.3,6.8,0)});
  for(let i=0;i<8;i++)box(.56,4.1-(i%3)*.25,.8,LLF[(i*5+2)%8],-2+i*.57,2.06-(i%3)*.12,-2.8,T,true);box(4.6,4.2,.2,0x8a5a30,0,2.1,-3.22,T,true);for(let i=0;i<7;i++){const h=3.6+(i%3)*.22,c=LLF[(i*3+1)%8];box(.6,h,.3,c,-1.95+i*.65,h/2,-3.4,T,true);[.16,.8].forEach(f=>box(.62,.14,.34,0xf2c230,-1.95+i*.65,h*f,-3.4,T))};R.kasten(0,tz-3,4.8,1.2,0);
  box(4.6,.1,5.6,0xd8403a,0,.14,.2,T);box(4,.06,5,0xf2b84a,0,.18,.2,T);
  /* Turm: sieben Riesenbücher, Schnittkante mit Griffregister A bis Z nach vorn */
  const REG=[null,'UVWXYZ','OPQRST','HIJKLMN','ABCDEFG',null,null];let y=4.25;const Y=[];REG.forEach((r,i)=>{const h=i===0?1.2:r?1.34:1.15,w=8.3-i*.22,d=7.1-i*.2,b=llBuch(T,0,y,0,w,d,h,LLF[[4,1,5,3,0,7,2][i]],r?0:(i%2?.07:-.05));
    [-1,1].forEach(s=>{box(.05,h*.5,d*.7,dk(LLF[[4,1,5,3,0,7,2][i]],1.2),s*(w/2-.1),h/2,0,b)});[.25,.5,.75].forEach(f=>box(w*.06,h*1.02,.1,0xf2c230,(f-.5)*w*.9,h/2,-d/2-.02,b));
    if(r)r.split('').forEach((c,j)=>{const x=(j-(r.length-1)/2)*1.06,q=grp(x,h/2,d/2,b);box(.94,1.02,.7,LLF[(j*3+i)%8],0,0,0,q,true);box(.8,.88,.06,WW_P,0,0,.34,q);llZeichen(q,c,0,-.36,.4,.74,.07,dk(LLF[(j*3+i)%8],.72),0,.1).castShadow=false});Y.push(y);y+=h});
  /* Dach: aufgeschlagenes Buch, wie ein Zelt umgedreht */
  {const d=deDach(T,0,y,0,6.6,6.2,2.4,0x2a5aa8,WW_P);[.2,.4,.6,.8].forEach(f=>[-1,1].forEach(s=>box(.06,2.4*(1-Math.abs(f-.5)*2)-.1,.06,0xd8d0b8,s*3.28,(2.4*(1-Math.abs(f-.5)*2))/2,(f-.5)*6,d)));llWimpel(0,0,0xe0453a,3.4,grp(0,y+2.3,0,T));[-2.2,2.2].forEach(x=>{const b=box(.5,.06,3.9,0xf2c230,x,1.42,1.62,d);b.rotation.x=Math.atan2(2.4,3.1)})}
  /* Innen: Regal, Lampe, Lesekinder auf Kissen, Leiter */
  for(let k=0;k<2;k++){box(4.2,.12,.7,WW_H,0,1.3+k*1.25,-2.2,T);for(let i=0;i<11;i++)box(.28,.75+(i%3)*.12,.5,LLF[(i*3+k*2)%8],-1.8+i*.36,1.75+k*1.25+(i%3)*.06,-2.2,T)}box(4.2,1.2,.7,dk(WW_H,.8),0,.65,-2.2,T);R.kasten(0,tz-2.1,4.4,.9,0);
  [[-1.5,.6,1.2,3],[1.5,-.2,-1.1,10]].forEach((p,i)=>{sph(.7,LLF[i*2+4],p[0],.4,p[1],T,1,.5,1);const m=euFig(p[0],p[1],p[2],heuteO(p[3],{sitzt:1,y:.68,s:1}),T);m.ar.rotation.x=m.al.rotation.x=-1.1;const b=grp(.47,-.5,.55,m.al);box(.7,.06,.45,LLF[i*3],0,0,0,b);R.k(p[0],p[1]+tz,.7)});
  {const l=new THREE.Mesh(gSph,new THREE.MeshBasicMaterial({color:0xfff0b8}));l.position.set(0,3.5,.4);l.scale.setScalar(.3);T.add(l);cyl(.03,.6,0x2a2a30,0,3.95,.4,T)}
  /* Wendeltreppe außen: von vorn rechts hinten herum bis vorn links */
  const n=34,a0=.3,a1=-3.62,rr=6.65,pt=i=>{const a=a0+(a1-a0)*i/(n-1);return[Math.cos(a)*rr,.35+i*.285,Math.sin(a)*rr,a]};
  for(let i=0;i<n;i++){const p=pt(i),s=grp(p[0],p[1],p[2],T);s.rotation.y=-p[3];box(1.75,.2,.98,LLF[i%8],0,0,0,s,true);box(1.6,.06,.86,WW_P,0,.12,0,s);cyl(.05,1.1,0x6a4220,.8,.6,0,s);if(i){const q=pt(i-1),k=(rr+.8)/rr;deStab(T,[q[0]*k,q[1]+1.15,q[2]*k],[p[0]*k,p[1]+1.15,p[2]*k],.07,0xe0a040)}
    if(p[1]<3.2)R.kasten(p[0],p[2]+tz,1.9,1.05,-p[3]);if(p[1]<3.2&&i%2===0)box(1.2,p[1],.6,0xc8b088,0,-p[1]/2,0,s,true);if(p[1]>=3.2&&i%6===0){cyl(.15,p[1],0x8a5a30,.75,-p[1]/2,0,s,true);R.k(p[0]*1.11,p[2]*1.11+tz,.3)}}
  {const p=pt(n-1),q=pt(n);const l=grp(q[0]*.97,q[1],q[2]*.97,T);l.rotation.y=-q[3];box(2.5,.22,2,WW_H,-.2,0,-.5,l,true);const k=euFig(.3,-.6,Math.PI/2,heuteO(9,{s:1,y:.12}),l);armSchwung(k,'ar',2.6,.4,4,0);[-1.4,.4].forEach(z=>cyl(.06,1.1,0x6a4220,.95,.6,z,l));box(.08,.1,1.9,0xe0a040,.95,1.15,-.5,l)}
  [[7,4,0],[16,12,1],[23,7,0]].forEach((v,i)=>{const p=pt(v[0]);const m=euFig(p[0],p[2],-p[3]+Math.PI,heuteO(v[1],{s:v[2]?1:1.2,y:p[1]+.15,ruck:LLF[i*2+1]}),T);m.bl.rotation.x=-.5;armSchwung(m,'al',1.2,.2,1.5+i*.3,i)});
  /* Flaschenzug: Balken, Rolle, Buch am Seil, Frau zieht */
  {deStab(T,[2.6,12.6,2.6],[5.4,12.6,8],.2,0x8a5a30);deStab(T,[2.8,10.8,3],[4.6,12.5,6.4],.12,0x8a5a30);const ro=grp(5.2,12.1,7.6,T);const c=cyl(.42,.2,0xe0b030,0,0,0,ro,true);c.rotation.x=Math.PI/2;sph(.12,0x3a3a40,0,0,.14,ro);const b=grp(5.2,3,7.6,T);llBuch(b,0,-.5,0,1.7,1.3,.5,0xec6aa8,.3);box(1.8,.06,.14,0x3a3a40,0,.03,0,b);box(.14,.06,1.5,0x3a3a40,0,.04,0,b);const s=grp(5.2,6,7.6,T);cyl(.04,1,0xe8d8b0,0,0,0,s);s.userData.frei=1;bewegt(b,t=>{const f=.5-.5*Math.cos(t*.4),yy=1+f*8.6;b.position.y=yy;b.rotation.y=Math.sin(t*.6)*.3;s.position.y=(12+yy)/2;s.scale.y=12-yy});deStab(T,[5.6,12,7.6],[7.3,2.4,6.4],.035,0xe8d8b0);R.k(5.2,7.6+tz,.5);
   const m=euR(R,7.7,6.2+tz,-.9,7,{});armSchwung(m,'ar',2.3,.5,1.6,0);armSchwung(m,'al',2.3,.5,1.6,Math.PI)}
  /* Leseecken davor: Sessel aus Büchern mit Vorleser, Bücherbank, Bücherwagen */
  {const s=grp(-7.2,0,5.6,g);s.rotation.y=.8;llBuch(s,0,0,0,2.2,1.9,.6,0x3fae55,0);box(2.2,1.7,.4,0x348f48,0,1.4,-.85,s,true);[-1,1].forEach(v=>llBuch(s,v*1.25,.5,.05,.5,1.7,.6,0xf7cc2e,0));const m=euFig(0,-.1,0,heuteO(2,{sitzt:1,y:.62,hr:0xe8e6e0,bart:1,j:0x7a55c8,st:'kurz',lang:false}),s);m.al.rotation.x=m.ar.rotation.x=-1.1;const b=grp(.47,-.6,.5,m.al);[-1,1].forEach(v=>{const q=box(.5,.06,.6,0xe0453a,v*.25,0,0,b);q.rotation.z=v*.25});R.kasten(-7.2,5.6,3.1,2.3,.8);
   [[-4.4,6.6,-1.2,5],[-4.8,8.4,-2.3,11],[-7,8.6,2.9,14]].forEach((p,i)=>{sph(.6,LLF[(i*3+1)%8],p[0],.3,p[1],g,1,.5,1);euFig(p[0],p[1],p[2],heuteO(p[3],{sitzt:1,y:.5,s:1}),g);R.k(p[0],p[1],.6)});}
  {const w=grp(4.6,0,8.2,g);w.rotation.y=-.5;box(2.6,.14,1,WW_H,0,.5,0,w,true);box(2.6,.14,1,WW_H,0,1.5,0,w,true);[-1.25,1.25].forEach(x=>box(.12,1.9,1,dk(WW_H,.8),x,1.15,0,w,true));for(let i=0;i<7;i++){box(.28,.7,.7,LLF[(i*3)%8],-1+i*.33,.92,0,w);box(.28,.6+(i%2)*.15,.7,LLF[(i*5+1)%8],-1+i*.33,1.9,0,w)}[-.9,.9].forEach(x=>[-.4,.4].forEach(z=>{const r=cyl(.22,.1,0x2a2a2e,x,.22,z,w);r.rotation.x=Math.PI/2}));R.kasten(4.6,8.2,2.8,1.1,-.5);const m=euR(R,6.6,8.2,-1.8,0,{});armSchwung(m,'ar',1.5,.2,1.4,0)}
  [[-9.6,1.4,3,1],[9.7,1.2,2,5]].forEach((p,i)=>{llStapel(g,p[0],p[1],p[2],1,p[3]);R.kasten(p[0],p[1],2.8,2.1,0)});llStift(g,-3.4,9.9,3.6,.3,0x2f8fd8);R.k(-3.4,9.9,.45);llStift(g,3.1,10.6,3,.28,0xe0453a);R.k(3.1,10.6,.45);
  {const k=kauzM(T);k.position.set(2.9,y+1.1,1.6);k.scale.setScalar(1.3);leben(k);const q=R.P(0,-2.4);flieger(q[0],q[1],9.5,15,0,.4,SV[2][0],SV[2][1]);flieger(q[0],q[1],8.5,11.5,2.5,.35,SV[0][0],SV[0][1])}
  [[-10.4,-3.4],[10.6,-4],[-6.4,-9.6],[6.8,-9.4],[0,-11],[10.8,3.6],[-10.8,4]].forEach((p,i)=>{const q=R.P(p[0],p[1]);i%3?busch(q[0],q[1],.8):rosenbusch(q[0],q[1],.9)});deRand(R,40,10.8,12.4)}

/* ---------- Häuser der Gegensätze: groß und klein, dick und dünn, hell und dunkel, gerade und schief, heißer Ofen und Eisblock ---------- */
function wwHaus(R,x,z,rot,w,d,h,wand,dach,dh,o){o=o||{};const a=grp(x,0,z,R.g);a.rotation.y=rot;const g=grp(0,0,0,a),f=o.f||1;if(o.neig)g.rotation.z=o.neig;box(w,h,d,wand,0,h/2,0,g,true);box(w+.1*f,.3*f,d+.1*f,dk(wand,.75),0,.15*f,0,g);deDach(g,0,h,0,w+.1,d+.1,dh,dach,wand);const tx=o.tx||0,r=o.rahmen||0xfaf8f0,gl=o.glas||0x8fd0f0;
  box(1.5*f,2.85*f,.1,r,tx,1.42*f,d/2+.02,g);box(1.2*f,2.7*f,.14,o.tuer||0x9a5a30,tx,1.35*f,d/2+.03,g);sph(.09*f,0xf2c230,tx+.4*f,1.35*f,d/2+.14,g);(o.fen||[]).forEach(p=>{const m=o.leucht?new THREE.Mesh(gBox,new THREE.MeshBasicMaterial({color:gl})):null;box(p[2]+.22*f,p[3]+.22*f,.1,r,p[0],p[1],d/2+.02,g);box(p[2],p[3],.14,gl,p[0],p[1],d/2+.03,g);box(.07*f,p[3],.18,r,p[0],p[1],d/2+.04,g);box(p[2],.07*f,.18,r,p[0],p[1],d/2+.04,g)});
  /* hinten und seitlich Fenster */[-1,1].forEach(s=>{const b=Math.min(1.1*f,d*.4);box(.1,b+.2*f,b+.2*f,r,s*(w/2+.02),h*.6,0,g);box(.14,b,b,gl,s*(w/2+.03),h*.6,0,g)});{const b=Math.min(1.2*f,w*.35);(w>3?[-w/4,w/4]:[0]).forEach(q=>{box(b+.2*f,b+.2*f,.1,r,q,h*.6,-d/2-.02,g);box(b,b,.14,gl,q,h*.6,-d/2-.03,g)})}
  if(w>2.5){/* Rückseite: Hintertür, Regenfass, Rankgitter mit Blüten, oben zweite Fensterreihe */box(1.3,2.5,.12,r,0,1.25,-d/2-.02,g);box(1.05,2.36,.16,o.tuer||0x9a5a30,0,1.18,-d/2-.03,g);for(let i=0;i<9;i++)sph(.2+(i%3)*.05,i%3?0x4a9a44:LLF[(i*2+Math.round(w*10))%8],-w/2+.35+(i%2)*.28,.4+i*.32,-d/2-.1,g);if(h>5){[-w/4,w/4].forEach(q=>{box(1.4,1.3,.1,r,q,1.75,-d/2-.02,g);box(1.1,1.05,.14,gl,q,1.75,-d/2-.03,g)});[-1,1].forEach(s=>{box(.1,1.3,1.3,r,s*(w/2+.02),1.8,0,g);box(.14,1.1,1.1,gl,s*(w/2+.03),1.8,0,g)})}}
  R.kasten(x,z,w+.2,d+.2,rot);return g}
function ortGegensaetze(){const R=rahmen('Häuser der Gegensätze'),g=R.g;
  R.sch(0,0,12.8,0x9ccc66,.04);R.sch(0,.8,7,0xe4d0a0,.08);for(let i=0;i<8;i++)for(let j=0;j<3;j++){const a=i/8*6.283+j*.13,q=2+j*1.9;R.i('box',Math.cos(a)*q,.1,.8+Math.sin(a)*q,1.1,.05,1.1,i%2?0xfaf8f0:0x5a6068,-a)}
  /* groß und klein */
  {const a=wwHaus(R,-2.9,-8.9,.12,5.6,4.4,6.6,0xf7cc2e,0xe0453a,2.6,{fen:[[-1.75,1.8,1.1,1.3],[1.75,1.8,1.1,1.3],[-1.75,5.6,1.1,1.1],[0,5.6,1.1,1.1],[1.75,5.6,1.1,1.1]],tuer:0x2f8fd8});llWort(a,'groß',0,3.25,2.26,1.62,.14,0xb8302a);box(.8,2,.8,0x9a5a40,1.6,8.2,-.5,a,true);rauch(a,1.6,9.3,-.5);
   const b=wwHaus(R,1.75,-7.2,-.05,1.9,1.5,1.5,0xf7cc2e,0xe0453a,.75,{f:.36,fen:[[-.58,.6,.34,.4],[.58,.6,.34,.4]],tuer:0x2f8fd8});llWort(b,'klein',0,1.12,.8,.3,.06,0xb8302a);
   const m=euR(R,.05,-5.2,.2,0,{s:1.62,j:0x2a8a8a});armSchwung(m,'ar',1,.2,1.5,0);const k=euR(R,2.1,-5.2,-.3,5,{s:.8});armSchwung(k,'ar',2.6,.4,4,0)}
  /* dick und dünn */
  {const a=grp(-9.7,0,-3.2,g);a.rotation.y=.7;sph(1,0xf2902a,0,2.4,0,a,2.9,2.7,2.6).castShadow=true;bwRund(a,2.3,.5,0xa85a1a,0,.25,0);bwRund(a,2.2,.4,0xa85a1a,0,4.35,0);cone(2.95,1.9,0x7a55c8,0,5.45,0,a,true);sph(.35,0xf7cc2e,0,6.5,0,a);box(1.9,2.75,.6,0xfaf8f0,0,1.4,2.36,a);box(1.6,2.6,.66,0x7a4a2a,0,1.32,2.4,a);sph(.12,0xf2c230,.5,1.35,2.78,a);[-1.75,1.75].forEach(x=>{const f=cyl(.5,.4,0xfaf8f0,x,2.3,1.95,a);f.rotation.x=Math.PI/2;f.rotation.z=-x*.3;const e=cyl(.38,.5,0x8fd0f0,x,2.3,1.95,a);e.rotation.x=Math.PI/2;e.rotation.z=-x*.3});box(2.6,1.24,.3,0xfaf8f0,0,3.5,2.42,a,true);llWort(a,'dick',0,3.02,2.6,.98,.12,0x6a3a10,0,.08);R.k(-9.7,-3.2,2.8);
   const b=wwHaus(R,-7.2,-7.9,.35,1.5,1.5,7.6,0xf2902a,0x7a55c8,2.2,{f:.8,fen:[[0,5.1,.5,.8],[0,6.6,.5,.8]],tuer:0x7a4a2a});llWort(b,'dünn',0,3.3,.82,.6,.08,0x6a3a10,0,.045);
   const m=euR(R,-6.6,-1,.8,2,{j:0xe0453a});m.g.scale.x*=1.45;m.g.scale.z*=1.3;armSchwung(m,'ar',1.2,.25,1.7,0);const c=euR(R,-5.7,-5.2,.4,4,{});c.g.scale.x*=.75;c.g.scale.z*=.85;armSchwung(c,'al',1.4,.25,1.5,1)}
  /* hell und dunkel */
  {const a=wwHaus(R,4.9,-9.2,-.25,3.6,3.2,4.2,0xfffbe8,0xf7dc6a,1.7,{fen:[[-1.22,1.6,.7,1],[1.22,1.6,.7,1]],glas:0xfff4a8,tuer:0xf7cc2e});llWort(a,'hell',0,2.95,1.68,.86,.1,0xd88a10);const s=grp(0,6.9,0,a);s.scale.setScalar(.75);const r=grp(0,0,0,s);for(let i=0;i<10;i++){const w=i/10*6.283,c=cone(.22,.7,0xf7b02a,Math.cos(w)*1.3,Math.sin(w)*1.3,0,r);c.rotation.z=w-Math.PI/2}sph(.95,0xf7cc2e,0,0,0,s,1,1,.6);bewegt(r,t=>{r.rotation.z=t*.5});
   const b=wwHaus(R,8.8,-6.5,-.5,3.6,3.2,4.2,0x2a2f52,0x181b34,1.7,{fen:[[-1.22,1.6,.7,1],[1.22,1.6,.7,1]],glas:0x10132a,rahmen:0x4a5080,tuer:0x3a3f6a});llWort(b,'dunkel',0,2.95,1.68,.78,.1,0xaeb8f0);const m=grp(0,6.8,0,b),q=new THREE.Mesh(bwGeo('wwMond',()=>new THREE.TorusGeometry(.7,.24,6,14,4)),mat(0xe8ecf8));q.rotation.z=1.15;m.add(q);bewegt(m,t=>{m.rotation.y=Math.sin(t*.6)*.5});[[-1.3,5.1],[1.4,5.3],[1.5,6.6],[-1.4,6.8]].forEach((p,i)=>{const s=grp(p[0],p[1]+.3,.2,b);[0,.785].forEach(w=>box(.42,.42,.06,0xf7e48a,0,0,0,s).rotation.z=w);cyl(.02,p[1]-3.9,0x4a5080,0,-(p[1]-3.9)/2,-.1,s);bewegt(s,t=>{s.scale.setScalar(.85+Math.sin(t*2.4+i*1.6)*.2)})});const e=kauzM(b);e.position.set(-.9,5.3,1.1);e.rotation.y=-1.57;e.scale.setScalar(1.15);leben(e);
   const p=euR(R,4.3,-6,-.1,9,{});const u=cyl(.62,.05,0xf2dcae,0,.42,0,p.kopf);sph(.4,0xf2dcae,0,.46,0,p.kopf,1,.7,1);armSchwung(p,'ar',2.2,.3,1.6,0);const n=euR(R,7,-3.4,-.8,6,{s:1});const l=grp(0,-.85,.1,n.ar);box(.3,.45,.3,0x2a2a2e,0,-.2,0,l);const li=new THREE.Mesh(gSph,new THREE.MeshBasicMaterial({color:0xfff0b8}));li.position.set(0,-.2,0);li.scale.setScalar(.2);l.add(li);n.ar.rotation.x=-1.4}
  /* gerade und schief */
  {const a=wwHaus(R,10.6,-.2,-.75,3.2,2.8,4.2,0x8fd08a,0x2f78d0,1.6,{fen:[[-1.05,1.6,.6,.9],[1.05,1.6,.6,.9]]});llWort(a,'gerade',0,3,1.48,.74,.1,0x1f5a2a);box(.5,1.3,.5,0x9a5a40,.9,5.4,-.4,a,true);
   R.sch(9.9,5.9,2.2,0xb89a68,.42);const b=wwHaus(R,9.9,5.9,-.95,3,2.6,4.1,0xec8ab8,0x20a8a0,1.7,{neig:.17,fen:[[-1,1.7,.6,.9],[1,1.5,.6,.9]]});const w=llWort(b,'schief',0,3,1.38,.74,.1,0x7a1f4a);w.rotation.z=.1;const s=box(.5,1.4,.5,0x9a5a40,.8,5.4,-.3,b,true);s.rotation.z=-.35;[0,1].forEach(i=>deStab(g,[11.9+i*.5,0,4.2+i*1.3],[11.1+i*.4,2.5,4.9+i*1],.1,WW_H));
   const m=euR(R,7.6,1.6,-1,3,{});armSchwung(m,'ar',1.5,.15,1.4,0);const k=euR(R,6.9,6.6,-1,13,{s:1});k.g.rotation.z=.2;armSchwung(k,'al',2,.4,2.4,0);llStift(g,8.2,3,3,.22,0xf7cc2e);R.k(8.2,3,.35);llStift(g,7.8,8.9,3,.22,0xf7cc2e,{neig:.35});R.k(7.5,8.9,.5)}
  /* heiß und kalt: glühender Ofen, Eisblock mit Schneemann */
  {const o=grp(-10,0,3.4,g);o.rotation.y=.95;box(2.6,.3,2,0x2a2a30,0,.35,0,o,true);[[-1,-.7],[1,-.7],[-1,.7],[1,.7]].forEach(p=>cyl(.1,.3,0x2a2a30,p[0],.12,p[1],o));box(2.4,2.5,1.8,0x4a3a3a,0,1.7,0,o,true);box(2.7,.24,2.1,0x2a2a30,0,3.05,0,o,true);box(1.7,1.4,.1,0x2a1410,0,1.5,.92,o);const f=grp(0,1,1,o);[[-.5,.7],[-.2,1],[.15,1.1],[.5,.75]].forEach((p,i)=>cone(.26,p[1],[0xe0453a,0xf2902a,0xf7cc2e,0xf2902a][i],p[0],p[1]/2,0,f));bewegt(f,t=>{f.scale.y=1+Math.sin(t*8)*.2;f.scale.x=1+Math.sin(t*5.3)*.08});for(let i=0;i<5;i++)box(.06,1.4,.08,0x1a1a1e,-.7+i*.35,1.5,1.12,o);cyl(.3,2.6,0x2a2a30,.6,4.4,-.4,o,true);rauch(o,.6,5.7,-.4);cyl(.5,.6,0xd8403a,-.5,3.45,.1,o,true);cyl(.4,.05,0xf2902a,-.5,3.76,.1,o);R.kasten(-10,3.4,2.8,2.2,.95);
   const e=grp(-5.2,0,9.6,g);e.rotation.y=.45;R.sch(-5.2,9.6,2.5,0xf4f8fc,.13);box(2.2,2.2,1.8,0xa8dcf4,-.3,1.1,-.2,e,true);box(1.5,1.5,1.4,0xc8ecfa,-.2,2.8,-.2,e,true);box(1.8,.14,.06,0xe8f8ff,-.3,1.7,.72,e).rotation.z=.5;box(1.1,.1,.06,0xe8f8ff,-.1,.8,.72,e).rotation.z=.5;sph(.9,0xfafcff,-.2,3.6,-.2,e,1,.3,.9);for(let i=0;i<5;i++){const c=cone(.12,.6+(i%2)*.3,0xd8f2fc,-1.2+i*.45,2-.1,.72,e);c.rotation.x=Math.PI}
   const s=grp(1.35,0,.5,e);sph(.5,0xfafcff,0,.5,0,s).castShadow=true;sph(.36,0xfafcff,0,1.2,0,s);sph(.27,0xfafcff,0,1.7,0,s);const n=cone(.07,.35,0xf2902a,0,1.7,.36,s);n.rotation.x=Math.PI/2;[-.1,.1].forEach(x=>sph(.04,0x1a1a1a,x,1.78,.24,s));cyl(.2,.3,0x2a2a30,0,2.05,0,s);cyl(.3,.04,0x2a2a30,0,1.92,0,s);R.kasten(-5.2,9.4,3.4,2.2,.45);
   const m=euR(R,-7.4,4.6,-1.9,1,{});armSchwung(m,'ar',1.9,.5,5,0);const b=grp(0,-.85,.1,m.ar);box(.6,.5,.04,0xf7cc2e,0,-.2,0,b);const k=euR(R,-3.3,7,-.64,7,{s:1,j:0x2f8fd8,hut:'muetze',hutf:0xe0453a});cyl(.3,.2,0xe0453a,0,1.72,0,k.g);sph(.14,0xfaf8f0,0,.68,0,k.kopf);bewegt(k.g,t=>{k.g.position.x=-3.3+Math.sin(t*22)*.025});k.al.rotation.x=k.ar.rotation.x=-1.1}
  /* oben und unten: Wippe */
  {const w=grp(4.7,0,9.3,g);w.rotation.y=-.35;cone(.6,1,0x2f8fd8,0,.5,0,w,true);const b=grp(0,1,0,w);box(5,.16,.7,0xf7cc2e,0,.05,0,b,true);[-2,2].forEach((x,i)=>{box(.5,.1,.72,0xe0453a,x,.16,0,b);box(.08,.5,.5,0x3a3a44,x-Math.sign(x)*.55,.4,0,b);const m=euFig(x,0,x<0?Math.PI/2:-Math.PI/2,heuteO(11+i*3,{sitzt:1,s:1,y:.2}),b);m.al.rotation.x=m.ar.rotation.x=-1});bewegt(b,t=>{b.rotation.z=Math.sin(t*1.3)*.2});R.kasten(4.7,9.3,5.2,1,-.35)}
  /* schnell und langsam: Hase saust außen herum, Schnecke kriecht innen */
  {const K=(r,n)=>Array.from({length:n},(_,i)=>{const a=-i/n*6.283;return[Math.cos(a)*r,.6+Math.sin(a)*r]});const h=grp(0,0,0,g),q=haseM(h);q.scale.setScalar(1.25);leben(q);wwFahr(h,K(3.1,24),5,0);
   const s=grp(0,.1,0,g);sph(.36,0xc8b890,.1,.2,0,s,2.1,.55,.8);sph(.22,0xc8b890,.85,.4,0,s);[-.1,.1].forEach(z=>{cyl(.03,.4,0xb8a880,.95,.7,z,s);sph(.06,0x1a1a1a,.95,.92,z,s)});const c=new THREE.Mesh(bwGeo('wwSchnecke',()=>new THREE.TorusGeometry(.3,.2,6,12)),mat(0xb86a3a));c.position.set(-.1,.72,0);s.add(c);sph(.26,0xe0a060,-.1,.72,0,s,1,1,.9);wwFahr(s,K(1.7,20),.22,0)}
  {const q=R.P(0,0);flieger(q[0],q[1],8,10.5,0,.4,SV[1][0],SV[1][1]);const w=R.P(3,7);falter(w[0],w[1],2.4,1.7,1,0xf08a2a)}
  [[-7.6,-9.4,1,.8],[12.6,-3.4,0,.6]].forEach(p=>{const q=R.P(p[0],p[1]);if(Math.hypot(p[0],p[1])<13.5)waldBaum(q[0],q[1],p[2],p[3])});[[-12.2,.2],[12.4,3],[2.4,-10.4],[-8.6,7.2]].forEach(p=>{const q=R.P(p[0],p[1]);busch(q[0],q[1],.75)});
  for(let i=0;i<40;i++){const a=i*2.4,q=8+((i*7)%10)*.42,x=Math.cos(a)*q,z=Math.sin(a)*q;if(Math.abs(x)<3&&z>0||Math.hypot(x+5.2,z-9.6)<2.8)continue;R.i('blm',x,.34,z,.15,.12,.15,LLF[(i*3)%8]);R.i('cyl',x,.17,z,.03,.34,.03,0x3f9a46)}deRand(R,42,11.8,13.4,(x,z)=>Math.hypot(x+5.2,z-9.6)<2.8)}
function etappeWW(){[ortWoerterkran,ortWortfamilien,ortReimbruecke,ortArtikelwiese,ortWoerterbuchturm,ortGegensaetze].forEach(f=>{try{f()}catch(e){console.error('Fehler in '+f.name+':',e)}})}
/* ---------- Teil zs.js ---------- */
/* ==================== Gebiet Zahlenstadt (6 Orte, Kürzel zs) ==================== */
/* Unterrahmen im Ort: lokale Punkte eines gedrehten Teils (wie grp(x,0,z) mit rotation.y=rot) für Kleinteile und Hindernisse */
function zsU(R,x,z,rot){const c=Math.cos(rot),s=Math.sin(rot),P=(a,b)=>[x+a*c+b*s,z-a*s+b*c];return{P,i:(k,a,y,b,sx,sy,sz,col,ry)=>{const p=P(a,b);R.i(k,p[0],y,p[1],sx,sy,sz,col,(ry||0)+rot)},k:(a,b,r)=>{const p=P(a,b);R.k(p[0],p[1],r)},kasten:(a,b,w,d,r)=>{const p=P(a,b);R.kasten(p[0],p[1],w,d,(r||0)+rot)}}}
/* Rechnung als Zeichenreihe; * wird ein dicker Malpunkt */
const zsB=c=>c==='*'?.4:c===' '?.3:llBreite(c)+.05,zsLang=t=>t.split('').reduce((p,c)=>p+zsB(c),0);
function zsText(par,txt,x,y,z,h,t,col,rot){const g=grp(x,y,z,par);g.rotation.y=rot||0;let u=-zsLang(txt)/2;txt.split('').forEach(c=>{const w=zsB(c),m=(u+w/2)*h;if(c==='*'){const k=cyl(.12*h,t,col,m,.48*h,0,g);k.rotation.x=Math.PI/2;k.userData.zeichen=1}else if(c!==' ')llZeichen(g,c,m,0,0,h,t,col,0).castShadow=false;u+=w});return g}
/* Rechentafel auf zwei Stiften, von vorn und von hinten richtig zu lesen; zeilen: Liste von Rechnungen; gibt die Breite zurück */
function zsTafel(R,zeilen,x,z,rot,h,col,y0){const L=Math.max(...zeilen.map(zsLang)),w=L*h+h*.9,H=zeilen.length*h*1.4+h*.5,y=y0==null?1.3:y0,g=grp(x,0,z,R.g);g.rotation.y=rot||0;box(w,H,.2,col,0,y+H/2,0,g,true);box(w-.3,H-.3,.26,0xfdf8e8,0,y+H/2,0,g);[-1,1].forEach(s=>llStift(g,s*(w/2+.1),0,y+H+.9,.18,dk(col,.85)));
  [0,Math.PI].forEach(a=>{const q=grp(0,0,0,g);q.rotation.y=a;zeilen.forEach((t,i)=>zsText(q,t,0,y+H-h*.45-(i+1)*h*1.4+h*.4,.15,h,.07,zeilen.length>1?LLF[[0,4,3,5][i%4]]:0x2a3a5a))});zsU(R,x,z,rot||0).kasten(0,0,w+.7,.5);return w}
/* Würfelaugen und Dominostein: steht in der xy-Ebene (w breit, 2w hoch, a oben, b unten), Augen auf der Seite +z */
const zsAugen=(n,f)=>(LL_AUGEN[n]||[]).forEach(f);
function zsDomino(par,a,b,w,d,col,auge){const g=grp(0,0,0,par);box(w,w*2,d,col||0xfaf8f0,0,0,0,g,true);box(w*.86,w*.05,d+.03,0x8a8478,0,0,0,g);[[a,w*.5],[b,-w*.5]].forEach(q=>zsAugen(q[0],p=>{cyl(w*.09,.04,auge||0x2a2a2e,p[0]*w*.27,q[1]+p[1]*w*.27,d/2+.01,g).rotation.x=Math.PI/2}));return g}
/* Schutzhelm */
function zsHelm(m,col){sph(.68,col,0,.16,.02,m.kopf,1,.74,1.04);cyl(.78,.07,col,0,.14,.06,m.kopf)}

/* viele Perlen [x,y,z,r,Farbe] je Farbe zu einem Teil zusammengefasst (bleiben dadurch auch aus der Ferne sichtbar) */
function zsPerlen(par,L,a,b){const K=new THREE.SphereGeometry(1,a||8,b||6),kp=K.attributes.position,kn=K.attributes.normal,n=kp.count,ix=K.index.array,F=new Map();L.forEach(q=>{if(!F.has(q[4]))F.set(q[4],[]);F.get(q[4]).push(q)});
  F.forEach((l,col)=>{const P=new Float32Array(l.length*n*3),N=new Float32Array(l.length*n*3),I=new Uint32Array(l.length*ix.length);l.forEach((q,k)=>{for(let i=0;i<n;i++){const o=(k*n+i)*3;P[o]=q[0]+kp.getX(i)*q[3];P[o+1]=q[1]+kp.getY(i)*q[3];P[o+2]=q[2]+kp.getZ(i)*q[3];N[o]=kn.getX(i);N[o+1]=kn.getY(i);N[o+2]=kn.getZ(i)}for(let i=0;i<ix.length;i++)I[k*ix.length+i]=ix[i]+k*n});
    const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(P,3));G.setAttribute('normal',new THREE.BufferAttribute(N,3));G.setIndex(new THREE.BufferAttribute(I,1));const m=new THREE.Mesh(G,mat(col));m.castShadow=true;par.add(m)});K.dispose()}

/* ---------- Ziffern-Häuser: Haus n hat n Stockwerke, n Fenster, n Schornsteine, n Blumen und n Tiere ---------- */
function zsHaus(R,n,x,z,rot,wand,dach){const W=3.7,D=2.8,H=3.1+(n-1)*2.3,g=grp(x,0,z,R.g),U=zsU(R,x,z,rot);g.rotation.y=rot;
  box(W,H,D,wand,0,H/2,0,g,true);box(W+.14,.35,D+.14,dk(wand,.72),0,.18,0,g);for(let i=0;i<n-1;i++)box(W+.2,.16,D+.2,0xfdfaf0,0,3.1+i*2.3,0,g);[-1,1].forEach(s=>[-1,1].forEach(t=>box(.2,H,.2,0xfdfaf0,s*(W/2-.04),H/2,t*(D/2-.04),g)));
  deDach(g,0,H,0,W,D+.3,1.7,dach,wand);
  /* n Schornsteine auf dem First */
  for(let i=0;i<n;i++){const cx=(i-(n-1)/2)*.72;box(.4,1.1,.46,0xb8543a,cx,H+2.05,0,g,true);box(.5,.14,.56,0xfaf0e0,cx,H+2.62,0,g)}
  /* n Fenster: eins in der Gaube, die anderen in den oberen Stockwerken */
  const fe=(y,zz,w,h)=>{box(w+.24,h+.24,.12,0xfdfaf0,0,y,zz,g);box(w,h,.16,0x8ac8ea,0,y,zz+.01,g);box(.07,h,.2,0xfdfaf0,0,y,zz+.02,g);box(w,.07,.2,0xfdfaf0,0,y,zz+.02,g)};
  box(1.35,1.15,1.1,wand,0,H+.72,D/2-.42,g,true);box(1.6,.16,1.4,dk(dach,.85),0,H+1.36,D/2-.4,g,true);fe(H+.74,D/2+.14,.8,.7);
  for(let i=0;i<n-1;i++){const y=4.25+i*2.3;fe(y,D/2+.05,1.3,1.15);[-1,1].forEach(s=>box(.42,1.35,.1,dach,s*1.02,y,D/2+.06,g));box(1.7,.16,.3,0x9a6a3a,0,y-.76,D/2+.16,g)}
  /* Tür und große Ziffer */
  box(1.3,2.75,.1,0xfdfaf0,.95,1.38,D/2+.04,g);box(1.08,2.6,.16,dach,.95,1.32,D/2+.06,g);sph(.07,0xf2c230,.6,1.3,D/2+.17,g);box(1.5,.2,.5,0xb8b0a4,.95,.1,D/2+.3,g);
  box(1.75,2.5,.1,0xfdf8e8,-.8,1.75,D/2+.05,g);llZeichen(g,String(n),-.8,.72,D/2+.16,2.05,.18,dach,0,.1).castShadow=false;
  /* Rückseite: n Punkte wie auf dem Würfel, Seiten: Rankgitter */
  zsAugen(n,p=>{cyl(.36,.12,dach,p[0]*1.02,H/2+p[1]*Math.min(1.05,H*.3),-D/2-.09,g).rotation.x=Math.PI/2});for(let i=0;i<5+n*4;i++){const a=((i*7)%10)/10*2.9-1.45,y=.75+((i*13)%(4+n*5))/(4+n*5)*(H-1.2);U.i('box',a,y,-D/2-.02,.5,.2,.06,dk(wand,i%2?.86:.93));U.i('box',(i%2?1:-1)*(W/2+.02),y,a*.65,.06,.2,.45,dk(wand,i%3?.86:.93))}
  if(n%2){box(1.9,.12,.5,0x9a6a3a,0,.55,-D/2-.45,g,true);[-.75,.75].forEach(a=>box(.12,.5,.45,0x7a5230,a,.27,-D/2-.45,g))}else{cyl(.42,1,0x8a5a32,1.2,.5,-D/2-.5,g,true);cyl(.44,.08,0x4a3220,1.2,.75,-D/2-.5,g);cyl(.37,.05,0x4aa3d8,1.2,1.01,-D/2-.5,g);for(let i=0;i<3;i++)U.i('sph',-1.2+i*.6,.4,-D/2-.4,.36,.4,.32,[0x4a9a3a,0x5aaa48][i%2])}
  [-1,1].forEach(s=>{for(let i=0;i<5+n;i++)U.i('sph',s*(W/2+.1),.4+i*.42,-.5+Math.sin(i*1.3)*.5,.14,.32,.34,[0x4a9a3a,0x5aaa48][i%2])});
  /* Vorgarten mit Zaun, n Blumen und n Tieren; schmaler Plattenweg zur Tür */
  const z0=D/2,z1=D/2+2.5;box(W-.1,.1,2.5,0x7ac05a,0,.1,z0+1.25,g);for(let i=0;i<3;i++)U.i('box',.95,.18,z0+.75+i*.75,.9,.06,.55,0xe0d4b8);
  for(let i=0;i<9;i++){const a=-W/2+.1+i*.44;if(a>.3&&a<1.6)continue;U.i('box',a,.4,z1,.16,.75,.08,0xfdfaf0);U.i('con',a,.84,z1,.1,.16,.06,0xfdfaf0)}[-1,1].forEach(s=>{for(let i=0;i<5;i++)U.i('box',s*(W/2-.05),.4,z0+.3+i*.5,.08,.75,.16,0xfdfaf0);box(.06,.08,2.4,0xfdfaf0,s*(W/2-.05),.5,z0+1.25,g)});box(2,.08,.06,0xfdfaf0,-.82,.5,z1,g);
  for(let i=0;i<n;i++){const a=-.72+(i-(n-1)/2)*.42;U.i('cyl',a,.5,z1-.32,.04,.7,.04,0x3f9a46);U.i('sphT',a,.98,z1-.32,.17,.24,.17,[0xe0453a,0xf7cc2e,0xec6aa8,0xf2902a,0x7a55c8][n-1]);U.i('sph',a+.1,.4,z1-.3,.05,.2,.1,0x4aa844)}
  const T=[[katzeM,1.25,[[-.8,.95]]],[hundM,1.05,[[-1.15,.6],[-.2,1.35]]],[haseM,.85,[[-1.2,.6],[-.2,.75],[-.75,1.45]]],[ente,.72,[[-1.25,.5],[-.25,.55],[-1.15,1.35],[-.1,1.4]]],[henneM,.82,[[-1.4,.5],[-.65,.75],[.15,.5],[-1.2,1.45],[-.15,1.5]]]][n-1];
  T[2].forEach((p,i)=>{const t=T[0](g);t.position.set(p[0],.15,z0+p[1]);t.rotation.y=-.5-i*1.1;t.scale.setScalar(T[1]);leben(t)});
  U.kasten(0,.95,W+.1,D+3.2)}
function ortZiffernhaeuser(){const R=rahmen('Ziffern-Häuser'),g=R.g;
  R.sch(0,0,13.6,0xe8d8b0,.04);R.sch(0,3.4,8.4,0xd8b088,.09);for(let i=0;i<46;i++){const a=i*2.4,q=Math.sqrt(i/46)*8;R.i('box',Math.cos(a)*q,.1,3.4+Math.sin(a)*q,1,.04,.7,[0xe4c49c,0xcaa078,0xf0d4b0][i%3],a)}
  [[-9.1,-4.4,.43,0xf8e08a,0xe0453a],[-4.67,-6,.214,0xa8d8f0,0x2f6fc8],[0,-6.5,0,0xf6b8d0,0xc83a80],[4.67,-6,-.214,0xb8e6b0,0x2a8a48],[9.1,-4.4,-.43,0xd4c0f0,0x6a45b8]].forEach((h,i)=>zsHaus(R,i+1,h[0],h[1],h[2],h[3],h[4]));
  rauch(g,0,10.7,-6.5);
  /* Ziffern-Karussell: Tafeln 1 bis 5 drehen sich, Kinder fahren mit */
  {cyl(2.75,.3,0x9a6a3a,0,.15,3.2,g,true);const k=grp(0,.3,3.2,g);k.scale.setScalar(.9);cyl(2.8,.16,0xf7cc2e,0,.08,0,k,true);cyl(.24,4.4,0xfaf8f0,0,2.3,0,k,true);for(let i=0;i<5;i++)cyl(.27,.3,LLF[[0,4,6,3,5][i]],0,.7+i*.8,0,k);cone(3,1.5,0xe0453a,0,5.2,0,k,true);cyl(3,.3,0xfdf8e8,0,4.4,0,k,true);sph(.3,0xf7cc2e,0,6.1,0,k);
   for(let i=0;i<5;i++){const a=i*1.2566,w=grp(Math.sin(a)*1.75,.16,Math.cos(a)*1.75,k);w.rotation.y=a;const c=LLF[[0,4,6,3,5][i]];box(1.5,.5,.8,c,0,.25,.3,w,true);llKarte(w,String(i+1),0,.4,-.3,1.7,c,0);if(i%2===0){const m=euFig(0,.3,0,heuteO(i*3+2,{sitzt:1,y:.55,s:1}),w);m.al.rotation.x=-.8;if(i===2)armSchwung(m,'ar',2.5,.35,3,0);else m.ar.rotation.x=-.8}}
   bewegt(k,t=>{k.rotation.y=t*.45});R.k(0,3.2,2.65)}
  /* Zahlentreppe: Säule n hat genau n Würfel */
  {const x0=-9.6,z0=4.4,ry=.75,q=grp(x0,0,z0,g);q.rotation.y=ry;const U=zsU(R,x0,z0,ry),C=[0xf4ecd8,0xe0453a,0x7ac05a,0xec6aa8,0xf7cc2e];
   for(let n=1;n<=5;n++){const x=(n-3)*1.12;for(let i=0;i<n;i++)box(1.06,.96,1.06,i%2?dk(C[n-1],.9):C[n-1],x,.5+i*1,0,q,true);llZeichen(q,String(n),x,n-.86,.55,.74,.06,0x2a2a3a,0,.09);U.kasten(x,0,1.15,1.15)}
   const m=euFig((3-3)*1.12,0,0,heuteO(5,{s:1,y:3}),q);armSchwung(m,'ar',2.5,.3,3.4,0);const b=euR(R,-6.4,5.5,-1.9,1,{});armSchwung(b,'ar',1.7,.15,1.6,0);euR(R,-7.4,7.6,-2.5,9,{s:1})}
  /* Postbotin mit Rad und Regal mit fünf Briefkästen 1 bis 5 */
  {const q=grp(10,0,3.4,g);q.rotation.y=-.75;const U=zsU(R,10,3.4,-.75);box(5.2,.2,.7,0x9a6a3a,0,1.1,0,q,true);[-2.2,2.2].forEach(x=>box(.2,1.1,.5,0x7a5230,x,.55,0,q,true));for(let i=0;i<5;i++){const c=LLF[[0,4,6,3,5][i]],x=(i-2)*1.02;box(.88,1.2,.62,c,x,1.8,0,q,true);cyl(.44,.62,c,x,2.4,0,q,true).rotation.x=Math.PI/2;box(.6,.1,.05,0x2a2a2e,x,2.5,.32,q);box(.66,.78,.04,0xfdf8e8,x,1.72,.31,q);llZeichen(q,String(i+1),x,1.4,.34,.64,.05,c,0,.09);zsAugen(i+1,p=>{cyl(.07,.04,0xfdf8e8,x+p[0]*.2,1.8+p[1]*.24,-.32,q).rotation.x=Math.PI/2})}U.kasten(0,0,5.3,.8);
   const m=euR(R,7.2,4.4,1.9,3,{j:0xf2b020,st:'pferd'});armSchwung(m,'ar',1.5,.25,2.4,0);{const b=grp(0,-.8,.12,m.ar);box(.5,.34,.04,0xfdfcf6,0,0,.1,b)}box(.5,.5,.24,0x2f6fc8,.5,.95,.1,m.g);
   euFahrrad(7.8,7.4,.7,0xe0b020,g).scale.setScalar(1.6);{const f=zsU(R,7.8,7.4,.7);f.kasten(0,0,2.6,.7)}}
  /* Kinder zählen an den Zäunen, Gärtnerin gießt, ein Kind rennt */
  {const a=euR(R,5.9,-.6,2.6,6,{s:1});armSchwung(a,'ar',1.7,.2,2.6,0);const b=euR(R,-2.9,-1.3,-2.7,12,{s:1});armSchwung(b,'ar',1.6,.2,2.2,1);const c=euR(R,1.5,-1.3,2.75,8,{schuerze:1});armSchwung(c,'ar',1.2,.16,1.7,0);const k=grp(0,-.85,.2,c.ar);cyl(.22,.4,0x2f8fd8,0,0,.1,k);deStab(k,[0,0,.25],[0,.2,.7],.05,0x2f8fd8);
   euLaeufer(R,[[3.9,3.4],[5.2,5.4],[4.6,8.6],[3.4,6.6]],1.8,0,heuteO(13,{s:1,ruck:LLF[4]}))}
  {const p=R.P(-4.6,9.6);mbank(p[0],p[1],2.6,0xf2902a);const o=R.P(4.8,10.8);kuebel(o[0],o[1]);const u=R.P(-12.4,.6);kuebel(u[0],u[1]);const v=R.P(12.4,.2);kuebel(v[0],v[1]);euFig(-4.32,9.5,2.6,heuteO(10,{sitzt:1,y:.67,hr:0xd8d4cc}),g)}
  {const q=R.P(0,-3);flieger(q[0],q[1],9,14,0,.4,SV[0][0],SV[0][1]);falter(R.P(-6,2)[0],R.P(-6,2)[1],2.4,1.6,0,0xf6d030);falter(R.P(7,1)[0],R.P(7,1)[1],2,1.7,2,0x6ab0f0)}
  [[-3,-10.6,.9],[2.6,-11,1],[-7.8,-8.8,1],[7.8,-9,1]].forEach(p=>{const q=R.P(p[0],p[1]);busch(q[0],q[1],p[2])});deRand(R,44,12.2,14.2)}

/* ---------- Stellenwert-Hochhäuser: 3 Hunderterplatten, 5 Zehnerstangen, 2 Einerwürfel = 352, alles aus gleich großen Würfeln ---------- */
const ZS_U=.55,ZS_H=0xd8403a,ZS_Z=0x2f78d0,ZS_E=0x35a852;
/* Stange aus zehn Würfeln (lokal in Gruppe): senkrecht oder liegend entlang x */
function zsStange(par,x,y,z,liegt,col){const u=ZS_U,g=grp(x,y,z,par);if(liegt)g.rotation.z=-Math.PI/2;box(u,u*10,u,col||ZS_Z,0,u*5,0,g,true);for(let i=1;i<10;i++)box(u+.03,.045,u+.03,dk(col||ZS_Z,.55),0,u*i,0,g);return g}
function ortStellenwert(){const R=rahmen('Stellenwert-Hochhäuser'),g=R.g,u=ZS_U;
  R.sch(0,0,13.6,0xd8d0c0,.04);R.sch(0,2.6,10.4,0xeae4d8,.09);for(let i=-7;i<=7;i++)for(let j=-2;j<=5;j++){const x=i*1.4,z=j*1.4+1.2;if(Math.hypot(x,z-2.6)>9.4)continue;if((i+j)%2===0)R.i('box',x,.1,z,1.34,.03,1.34,[0xd4e2f0,0xf2dcd8,0xd8ecd8][((i+j)/2%3+3)%3])}
  /* Erdgeschoss mit Tür, Ziffernkarte, Fenster hinten; gibt die Höhe der Deckplatte zurück */
  const basis=(x,w,col,ch)=>{const b=grp(x,0,-6,g);box(w,3.3,3.6,0xf6f2ea,0,1.65,0,b,true);box(w+.16,.4,3.76,dk(col,.8),0,.2,0,b);box(w+.5,.34,4.2,col,0,3.45,0,b,true);const tx=w/2-1.05;box(1.6,2.9,.1,0xc4ccd4,tx,1.45,1.82,b);box(.68,2.7,.14,0x8ac8ea,tx-.37,1.36,1.84,b);box(.68,2.7,.14,0x8ac8ea,tx+.37,1.36,1.84,b);box(1.9,.14,.9,col,tx,3.05,2.1,b,true);llKarte(b,ch,-w/2+1.4,.5,2,2.5,col,0);
   box(1.4,2.7,.12,col,-w/2+1.2,1.35,-1.84,b);for(let i=0;i<(w>5?2:1);i++){box(1.5,1.3,.12,0xc4ccd4,w/2-1.1-i*2,1.9,-1.83,b);box(1.3,1.1,.16,0x8ac8ea,w/2-1.1-i*2,1.9,-1.83,b)}[-1,1].forEach(s=>{box(.12,1.3,1.9,0xc4ccd4,s*w/2,1.9,0,b);box(.16,1.1,1.7,0x8ac8ea,s*w/2,1.9,0,b)});R.kasten(x,-6,w+.4,4,0);return b};
  const rahm=(b,w,y,h,col)=>{[-1,1].forEach(s=>[-1,1].forEach(t=>cyl(.07,h,0xfaf8f0,s*(w/2-.15),y+h/2,t*1.5,b)));box(w,.26,3.5,0xfaf8f0,0,y+h+.13,0,b,true);box(w+.1,.1,3.6,col,0,y+h+.28,0,b)};
  /* Hunderter: drei Platten zu je 10 mal 10 Würfeln übereinander, weiße Geschossdecken mit Geländer */
  {const b=basis(-6.6,6.4,ZS_H,'3');let y=3.62;for(let n=0;n<3;n++){box(u*10,u*10,u,ZS_H,0,y+u*5,0,b,true);for(let i=1;i<10;i++){R.i('box',-6.6,y+u*i,-6,u*10+.03,.05,u+.04,dk(ZS_H,.5));R.i('box',-6.6-u*5+u*i,y+u*5,-6,.05,u*10+.03,u+.04,dk(ZS_H,.5))}y+=u*10;box(6.2,.34,2,0xfaf8f0,0,y+.17,0,b,true);if(n<2)[-1,1].forEach(s=>{box(6.1,.07,.07,0x7a848e,0,y+1.1,s*.95,b);for(let i=0;i<7;i++)box(.06,.8,.06,0x7a848e,-3+i,y+.72,s*.95,b)});y+=.34}
   llWimpel(0,0,ZS_H,3,grp(0,y,0,b));const m=euFig(-1.4,.62,0,heuteO(3,{s:1,y:3.62+u*10+.34}),b);armSchwung(m,'ar',2.5,.35,3,0);const k=euFig(1.5,.62,0,heuteO(8,{y:3.62+u*20+.68}),b);armSchwung(k,'al',2.4,.3,2.6,1);
   /* Aufzug an der Seite */
   [-.75,.75].forEach(s=>{box(.14,20.6,.14,0x7a848e,-3.95,10.3,s,b,true)});for(let i=0;i<9;i++)box(.1,.1,1.5,0x9aa4ae,-3.95,1.6+i*2.3,0,b);box(1,.5,1.8,0x5a6068,-3.95,20.8,0,b,true);
   const f=grp(-3.95,.2,0,b);box(1.5,.14,1.3,0x3a4048,0,.07,0,f);box(1.5,.14,1.3,0xf7cc2e,0,3,0,f);[-.68,.68].forEach(a=>[-.58,.58].forEach(c=>box(.08,3,.08,0xf7cc2e,a,1.5,c,f)));box(1.5,.08,.08,0xf7cc2e,0,1.1,.6,f);euFig(0,0,0,heuteO(11,{s:1,y:.12}),f);bewegt(f,t=>{const p=(1-Math.cos(t*.35))/2;f.position.y=.2+Math.min(1,Math.max(0,p*1.2-.1))*16.6});R.kasten(-10.55,-6,1.8,1.9,0)}
  /* Zehner: fünf Stangen zu je 10 Würfeln */
  {const b=basis(.2,5.6,ZS_Z,'5');for(let i=0;i<5;i++)zsStange(b,(i-2)*.98,3.62,0);rahm(b,5.6,3.62,u*10+.5,ZS_Z);llWimpel(0,0,ZS_Z,2.6,grp(0,9.95,0,b))}
  /* Einer: zwei Würfel */
  {const b=basis(6.3,4.6,ZS_E,'2');[-.8,.8].forEach(x=>{cyl(.5,.16,0xfaf8f0,x,3.7,.6,b);box(u,u,u,ZS_E,x,3.78+u/2,.6,b,true);[[u+.03,.045,.045]].forEach(()=>[-1,1].forEach(s=>[-1,1].forEach(t=>{box(u+.03,.04,.04,dk(ZS_E,.55),x,3.78+u/2+s*u/2,.6+t*u/2,b);box(.04,u+.03,.04,dk(ZS_E,.55),x+s*u/2,3.78+u/2,.6+t*u/2,b);box(.04,.04,u+.03,dk(ZS_E,.55),x+s*u/2,3.78+u/2+t*u/2,.6,b)})))});rahm(b,4.6,3.62,1.9,ZS_E);llWimpel(0,0,ZS_E,2.2,grp(0,5.85,0,b))}
  /* Tafel: zerlegte Zahl */
  zsTafel(R,['300+50+2=352'],9.8,2.4,-.6,.78,0xf2902a,1.4);
  {const l=euR(R,4.7,2,1.2,2,{hr:0x9a948a});armSchwung(l,'ar',1.8,.2,1.4,0);const s=grp(0,-.8,.1,l.ar);cyl(.04,1.5,0xe8c48e,0,-.6,0,s)}
  /* Wechselstelle: zehn Einer sind so lang wie ein Zehner */
  {const x=-8,z=2.2,ry=.55,q=grp(x,0,z,g),U=zsU(R,x,z,ry);q.rotation.y=ry;box(6.6,.6,2.4,0xb8824a,0,.3,0,q,true);box(6.3,.06,2.1,0xfdf8e8,0,.62,0,q);zsStange(q,-u*5,.65+u/2,-.5,true);for(let i=0;i<10;i++)box(u-.07,u-.07,u-.07,ZS_E,-u*5+u*(i+.5),.65+u/2-.03,.45,q,true);for(let i=0;i<=10;i+=10)box(.06,.03,1.9,0x3a3a40,-u*5+u*i,.66,0,q);U.kasten(0,0,6.7,2.5);
   const a=U.P(-1.6,1.9),b=U.P(1.5,1.95);const m=euR(R,a[0],a[1],ry+Math.PI,5,{s:1});armSchwung(m,'ar',1.3,.2,2.4,0);const k=euR(R,b[0],b[1],ry+Math.PI,9,{s:1});armSchwung(k,'ar',1.2,.25,2,1);m.al.rotation.x=-.9}
  /* Würfelmaschine: Band bringt Einerwürfel in die Kiste */
  {const x=6.9,z=7.6,ry=-.45,q=grp(x,0,z,g),U=zsU(R,x,z,ry);q.rotation.y=ry;box(2,2.5,1.9,0x7a55c8,2.4,1.25,0,q,true);box(2.14,.3,2.04,0xf7cc2e,2.4,2.5,0,q);cone(.9,1,0xc4ccd4,2.4,2.85,0,q,true).rotation.x=Math.PI;[0xe0453a,0xf7cc2e,0x3fae55].forEach((c,i)=>sph(.12,c,1.9+i*.4,2,.97,q));box(1,1,.1,0x2a2e36,1.45,1.2,0,q).rotation.y=Math.PI/2;
   const r=grp(2.9,1.15,1,q);for(let i=0;i<8;i++){const w=i*.785;box(.22,.22,.14,0xf2902a,Math.cos(w)*.46,Math.sin(w)*.46,0,r).rotation.z=w}cyl(.44,.14,0xf2902a,0,0,0,r).rotation.x=Math.PI/2;cyl(.12,.2,0xfaf8f0,0,0,0,r).rotation.x=Math.PI/2;bewegt(r,t=>{r.rotation.z=-t*1.5});
   box(3.6,.16,.9,0x3a4048,-.35,.8,0,q,true);[-1.9,.2].forEach(a=>[-.35,.35].forEach(c=>box(.1,.75,.1,0x7a848e,a,.37,c,q)));[-.5,.5].forEach(c=>box(3.6,.14,.06,0xf7cc2e,-.35,.92,c,q));box(1.3,.7,1.3,0x9a6a3a,-2.95,.35,0,q,true);for(let i=0;i<4;i++)box(u-.05,u-.05,u-.05,ZS_E,-3.25+(i%2)*.6,.8,(i>>1)*.6-.3,q);
   const W=[0,1,2,3].map(()=>box(u-.06,u-.06,u-.06,ZS_E,0,0,0,q,true));W.forEach((w,i)=>bewegt(w,t=>{const f=(t*.16+i/4)%1,a=f*1.12;w.position.set(1.4-Math.min(a,1)*3.6-(a>1?(a-1)*5:0),.88+u/2-(a>1?(a-1)*(a-1)*22:0),0);w.rotation.z=a>1?(a-1)*6:0}));
   U.kasten(2.4,0,2.1,2);U.kasten(-.9,0,5.2,1.4);const p=U.P(-.6,1.6),m=euR(R,p[0],p[1],ry+Math.PI,14,{s:1});armSchwung(m,'ar',1.4,.3,2.8,0)}
  /* Bauplatz: Schubkarre mit Würfeln, Baumeisterin mit Plan, Stapel von Stangen */
  {const m=euR(R,-3.4,-.6,.5,1,{j:0xf2902a});zsHelm(m,0xf7cc2e);m.al.rotation.x=-1.2;m.ar.rotation.x=-1.2;const p=grp(0,-.75,.2,m.al);box(1.05,.75,.03,0xd8ecf8,.48,.1,.1,p);for(let i=0;i<3;i++)box(.16+i*.04,.5-i*.16,.04,[ZS_H,ZS_Z,ZS_E][i],.18+i*.3,.06-i*.06,.115,p);
   const k=euR(R,-2.2,7.6,-1.2,7,{});zsHelm(k,0xfaf8f0);k.al.rotation.x=-.7;k.ar.rotation.x=-.7;const q=grp(-4.5,0,8.4,g);q.rotation.y=Math.PI-.36;box(1.9,.6,1.3,0x3fae55,0,.85,0,q,true);for(let i=0;i<6;i++)box(.5,.5,.5,ZS_E,-.6+(i%3)*.6,1.3,(i>2?.3:-.3),q);const w=cyl(.4,.18,0x2a2a2e,.9,.4,0,q,true);w.rotation.x=Math.PI/2;[-.5,.5].forEach(s=>{box(1.8,.09,.09,0x9a6a3a,-1.4,.85,s*.8,q);box(.1,.6,.1,0x7a848e,-.7,.3,s*.8,q)});R.kasten(-4.5,8.4,2.4,1.4,-.36);
   const s=grp(-11.4,0,-1,g);s.rotation.y=1.45;[[0,-.6],[0,0],[0,.6]].forEach(p=>zsStange(s,-u*5,u/2+.05,p[1],true));[[-.3],[.3]].forEach(p=>zsStange(s,-u*5,u*1.5+.07,p[0],true));R.kasten(-11.4,-1,5.6,1.9,1.45)}
  {const p=R.P(-10.6,6.4);llLinealbank(g,-10,7,1,3);R.kasten(-10,7,1,3.1,0);const m=R.P(4,11);kuebel(m[0],m[1]);const n=R.P(-4,11.4);kuebel(n[0],n[1])}
  {const q=R.P(0,-2);flieger(q[0],q[1],10,17,0,.4,SV[3][0],SV[3][1]);llFliegt(q[0],q[1],9,12,1,.5,1.2,0xf7cc2e)}
  [[-3.2,-10.2,1],[3.2,-10.6,1.1],[-8.6,-10,.9],[8.8,-9.4,1]].forEach(p=>{const q=R.P(p[0],p[1]);busch(q[0],q[1],p[2])});deRand(R,44,12.2,14.2)}

/* ---------- Würfel- und Dominoplatz: Riesenwürfel, Dominokette kippt und richtet sich auf, angelegte Dominosteine am Boden ---------- */
function ortWuerfelplatz(){const R=rahmen('Würfel- und Dominoplatz'),g=R.g;
  R.sch(0,0,13.6,0x4a9a6a,.04);R.sch(0,.6,11.4,0x5cb07c,.09);for(let i=0;i<52;i++){const a=i*2.4,q=2+Math.sqrt(i/52)*8.8;R.i('cyl',Math.cos(a)*q,.1,.6+Math.sin(a)*q,.26,.03,.26,[0x78c494,0x4fa06e][i%2])}
  /* Dominokette: jeder Stein stößt den nächsten an; NF[a] = kleinster Winkel des nächsten Steins */
  {const h=2.8,w=1.4,th=.36,sp=1.12,A=1.18,N=14,r=10.3,F=[];for(let i=0;i<=120;i++){const a=i/100;let b=0;for(;b<A;b+=.01){const cx=h*Math.sin(a)-(sp-th*Math.cos(b)),cy=h*Math.cos(a)-th*Math.sin(b);if(cx*Math.cos(b)-cy*Math.sin(b)<=0)break}F.push(Math.min(a,b))}
   const PA=[[6,5],[5,1],[4,3],[2,6],[1,1],[3,5],[6,4],[2,1],[5,5],[3,0],[4,2],[6,6],[1,3],[5,4]],Q=[];for(let i=0;i<N;i++){const a=2.72+i*sp/r,x=Math.cos(a)*r,z=Math.sin(a)*r,ry=Math.atan2(-Math.sin(a),Math.cos(a)),k=grp(x,0,z,g);k.rotation.y=ry;const q=grp(0,.1,th/2,k),d=zsDomino(q,PA[i][0],PA[i][1],w,th,0xfaf8f0,LLF[[0,4,3,5][i%4]]);d.rotation.y=Math.PI;d.position.set(0,h/2,-th/2);box(w*.9,h*.93,.03,LLF[(i*3)%8],0,h/2,.005,q);Q.push(q);R.kasten(x,z,w+.1,.8,ry)}
   {const a=2.72+(N+.8)*sp/r;R.kasten(Math.cos(a)*r,Math.sin(a)*r,1.5,2,Math.atan2(-Math.sin(a),Math.cos(a)))}
   const ws=new Array(N).fill(0);Q.forEach((q,i)=>bewegt(q,t=>{let u=t%17;u=u<6?u:u<9?6:u<14?6-(u-9)*1.2:0;const f=Math.max(0,Math.min(1,(u-i*.28)/.9)),e=A*f*f*(i===N-1?1.33:1);ws[i]=Math.max(e,i?F[Math.max(0,Math.min(120,Math.round(ws[i-1]*100)))]:0);q.rotation.x=ws[i]}));
   const m=euR(R,-10.6,5.9,2.7,5,{s:1});armSchwung(m,'ar',1.5,.35,1.2,0)}
  /* Turm aus Riesenwürfeln mit Leiter, Kinder obenauf */
  llWuerfel(g,1.6,.1,-9,3.4,3,0xe0453a,.1,0xfaf8f0);llWuerfel(g,5.5,.1,-8.4,3.4,2,0x2f8fd8,-.12,0xfaf8f0);llWuerfel(g,3.5,3.5,-8.7,3.4,5,0xfaf8f0,.2);R.kasten(1.6,-9,3.5,3.5,.1);R.kasten(5.5,-8.4,3.5,3.5,-.12);
  {const a=euFig(3.1,-8,0,heuteO(2,{s:1,y:6.9}),g),b=euFig(4.3,-8.4,.3,heuteO(12,{s:1,y:6.9}),g);armSchwung(a,'ar',2.6,.35,3.4,0);armSchwung(b,'al',2.5,.35,3,1);
   const l=grp(6.2,0,-5.7,g);l.rotation.y=-.12;[-.4,.4].forEach(x=>deStab(l,[x,.1,.3],[x,3.9,-.75],.07,0xf7cc2e));for(let i=1;i<9;i++)deStab(l,[-.4,.1+i*.42,.3-i*.116],[.4,.1+i*.42,.3-i*.116],.05,0xf7cc2e);R.kasten(6.2,-5.9,1.1,1.2,-.12);const k=euFig(6.2,-5.3,Math.PI-.12,heuteO(9,{s:1,y:.7}),g);k.al.rotation.x=-2.2;k.ar.rotation.x=-2.5;k.bl.rotation.x=-.5;R.k(6.2,-5.1,.5)}
  /* Würfel dreht sich auf der Ecke */
  {cyl(1.3,.5,0xf7cc2e,10.6,.25,-2.4,g,true);cyl(.95,1.6,0xf2902a,10.6,1.25,-2.4,g,true);cyl(1.1,.2,0xfaf8f0,10.6,2.1,-2.4,g);cone(.5,.9,0x7a848e,10.6,2.6,-2.4,g,true);const d=grp(10.6,2.95,-2.4,g),e=grp(0,0,0,d),f=llWuerfel(e,0,0,0,2.3,1,0x7a55c8,0,0xfaf8f0);f.position.set(0,0,0);e.rotation.order='ZXY';e.rotation.x=0;const s=grp(0,0,0,d);const v=new THREE.Vector3(1,1,1).normalize(),q=new THREE.Quaternion().setFromUnitVectors(v,new THREE.Vector3(0,1,0));e.quaternion.copy(q);f.position.set(1.15,0,1.15);bewegt(d,t=>{d.rotation.y=t*.7});R.k(10.6,-2.4,1.5)}
  /* Tafel: gegenüberliegende Seiten ergeben immer 7 */
  zsTafel(R,['1+6=7','2+5=7','3+4=7'],9.4,2.2,-1.1,.8,0xe0453a,1.1);
  /* Dominoschlange am Boden, passend angelegt */
  {const S=[[6,1],[1,4],[4,2],[2,5]],c=0xfaf8f0;S.forEach((p,i)=>{const q=grp(-5.2+i*3.1,.13,1.5,g);q.rotation.x=-Math.PI/2;zsDomino(q,p[0],p[1],1.5,.06,c,0xe0453a).rotation.z=Math.PI/2});[[5,3],[3,0]].forEach((p,i)=>{const q=grp(4.86,.13,-.86-i*3.1-.0,g);q.rotation.x=-Math.PI/2;zsDomino(q,p[1],p[0],1.5,.06,c,0x2f78d0)})}
  /* Würfelnetz am Boden: 1-2-6-5 in einer Reihe, 3 und 4 an den Seiten (gegenüber immer 7) */
  {const q=grp(-5.6,.13,7.6,g);q.rotation.set(-Math.PI/2,0,0);const e=grp(0,0,0,q);e.rotation.z=.5;[[1,0,2.4],[2,0,.8],[6,0,-.8],[5,0,-2.4],[3,-1.6,.8],[4,1.6,.8]].forEach(p=>{box(1.54,1.54,.06,0xf7cc2e,p[1],p[2],0,e);zsAugen(p[0],a=>{cyl(.15,.04,0x2a2a2e,p[1]+a[0]*.42,p[2]+a[1]*.42,.04,e).rotation.x=Math.PI/2})})}
  /* Würfelbecher wackelt, zwei Würfel hüpfen */
  {const b=grp(-4.6,.1,-4.4,g),k=grp(0,0,0,b);cyl(1.15,2.5,0x9a5a30,0,1.25,0,k,true);cyl(1.22,.2,0x7a4220,0,2.45,0,k);cyl(1,.06,0x3a2012,0,2.54,0,k);cyl(1.2,.2,0xf2c230,0,.5,0,k);for(let i=0;i<6;i++)sph(.12,0xf2c230,Math.cos(i*1.047)*1.14,1.4,Math.sin(i*1.047)*1.14,k);bewegt(k,t=>{const f=Math.max(0,Math.sin(t*.9));k.rotation.z=Math.sin(t*9)*.1*f;k.rotation.x=Math.cos(t*7)*.07*f});R.k(-4.6,-4.4,1.35);
   [[-2.5,-3.6,4,0x3fae55],[-3.6,-2.2,1,0xf2902a]].forEach((p,i)=>{const w=llWuerfel(g,p[0],.1,p[1],.9,p[2],p[3],i+.4,0xfaf8f0);bewegt(w,t=>{const f=Math.max(0,Math.sin(t*.9-.3));w.position.y=.1+Math.abs(Math.sin(t*5+i))*.7*f});R.k(p[0],p[1],.65)});const m=euR(R,-6.6,-2.9,1.9,7,{});armSchwung(m,'ar',1.6,.35,3,0);m.al.rotation.x=-1.4}
  /* Spieltisch mit vier Kindern, Würfeln und Spielsteinen */
  {const x=7.2,z=7,q=grp(x,0,z,g);cyl(1.5,.14,0xb8824a,0,1.02,0,q,true);cyl(.25,1,0x7a5230,0,.5,0,q);cyl(1.15,.03,0xfdf8e8,0,1.1,0,q);for(let i=0;i<12;i++)cyl(.1,.03,LLF[i%4],Math.cos(i*.5236)*.95,1.12,Math.sin(i*.5236)*.95,q);llWuerfel(q,.2,1.11,.1,.28,6,0xfaf8f0,.4);llWuerfel(q,-.3,1.11,-.15,.28,3,0xfaf8f0,1);[0,1,2,3].forEach(i=>{const a=i*1.571+.4,m=euFig(Math.sin(a)*2.2,Math.cos(a)*2.2,a+Math.PI,heuteO(i*3+1,{sitzt:1,y:.67,s:1}),q);cyl(.45,.6,LLF[i*2],Math.sin(a)*2.2,.3,Math.cos(a)*2.2,q,true);if(i===1)armSchwung(m,'ar',1.5,.4,5,0);else m.ar.rotation.x=-1;m.al.rotation.x=-.8;cone(.09,.26,LLF[i],Math.sin(a)*.7,1.25,Math.cos(a)*.7,q)});R.k(x,z,2.6)}
  /* kleine Sitzwürfel am Rand, Bank, Vater mit Kind */
  [[-12.2,-1,1.2,2,0xf7cc2e],[11.8,6,1.2,4,0x3fae55],[-10.4,8.2,1.1,5,0xe0453a],[-1.4,-12,1.2,1,0xf2902a]].forEach((p,i)=>{if(i===0)return;llWuerfel(g,p[0],.04,p[1],p[2],p[3],p[4],i*.7,0xfaf8f0);R.k(p[0],p[1],p[2]*.72)});
  {const a=euR(R,3.2,-3.6,2.6,10,{}),b=euR(R,-8.2,9.6,1.6,14,{s:1});armSchwung(a,'ar',2.3,.2,1.6,0);armSchwung(b,'ar',1.3,.3,2.4,0);euLaeufer(R,[[-2.6,4],[2.8,4.2],[3.4,6],[0,6.6],[-2.4,5.6]],1.8,0,heuteO(13,{s:1}))}
  {const q=R.P(0,-2);flieger(q[0],q[1],9,12,0,.4,SV[2][0],SV[2][1]);falter(R.P(-3,9)[0],R.P(-3,9)[1],2,1.6,0,0xf08a2a)}
  [[-11.6,-5.6,.9],[9.6,-7.4,1],[10.8,-5.6,.8],[8.6,-9.6,.9]].forEach((p,i)=>{if(i===0)return;const q=R.P(p[0],p[1]);busch(q[0],q[1],p[2])});deRand(R,44,12.4,14.2)}

/* ---------- Einmaleins-Blumenfelder: erste Zahl = Reihen, zweite Zahl = Blumen in jeder Reihe ---------- */
function zsFeld(R,x,z,re,sp,c1,c2){const a=1.15,w=sp*a+.55,d=re*a+.45,g=R.g;box(w,.34,d,0x6a4428,x,.17,z,g);[-1,1].forEach(s=>{box(w+.3,.5,.16,0xb8824a,x,.25,z+s*d/2,g,true);box(.16,.5,d,0xb8824a,x+s*w/2,.25,z,g,true)});
  for(let i=0;i<re;i++){const pz=z+(i-(re-1)/2)*a;R.i('box',x,.36,pz,w-.3,.1,.5,0x8a5c38);for(let j=0;j<sp;j++){const px=x+(j-(sp-1)/2)*a,c=i%2?c2:c1;R.i('cyl',px,.85,pz,.055,1,.055,0x3f9a46);R.i('sphT',px,1.5,pz,.3,.36,.3,c);for(let k=0;k<3;k++)R.i('con',px+Math.cos(k*2.09)*.15,1.8,pz+Math.sin(k*2.09)*.15,.13,.34,.13,c);R.i('sph',px+.2,.75,pz,.22,.08,.1,0x4aa844);R.i('sph',px-.2,.62,pz,.22,.08,.1,0x4aa844)}}
  R.kasten(x,z,w+.3,d+.2,0);zsTafel(R,[re+'*'+sp+'='+re*sp],x,z-d/2-.62,0,.95,c1,1.75)}
function ortBlumenfelder(){const R=rahmen('Einmaleins-Blumenfelder'),g=R.g;
  R.sch(0,0,14.6,0x86c05a,.04);R.sch(0,1.2,10.6,0xdcc494,.08);for(let i=0;i<40;i++){const a=i*2.4,q=Math.sqrt(i/40)*10;R.i('cyl',Math.cos(a)*q,.1,1.2+Math.sin(a)*q,.42,.03,.42,i%2?0xcdb27e:0xe8d4a8)}
  zsFeld(R,0,-8,4,6,0xe0453a,0xf7cc2e);zsFeld(R,-8.8,-2.4,3,4,0x7a55c8,0xec8ac0);zsFeld(R,8.8,-3.2,5,2,0x2f78d0,0x8ac4f0);zsFeld(R,8,5.6,2,5,0xf2802a,0xf7dc6a);zsFeld(R,-7.8,5.8,3,3,0xd83a7a,0xfaf8f0);
  /* Drehsprenger in der Mitte */
  {cyl(1.1,.4,0x9a948a,0,.2,-1.6,g,true);cyl(.95,.1,0x4aa3d8,0,.4,-1.6,g);cyl(.12,1.6,0x7a848e,0,1.1,-1.6,g,true);const k=grp(0,1.9,-1.6,g);sph(.2,0xe0453a,0,0,0,k);[0,2.094,4.189].forEach(a=>{const b=grp(0,0,0,k);b.rotation.y=a;box(1,.09,.09,0xc4ccd4,.5,.05,0,b);for(let i=0;i<7;i++){const f=i/6;sph(.08+.02*(i%2),0x9ad4f4,1.05+f*1.05,.12+f*.9-f*f*1.9,-f*.35,b)}});bewegt(k,t=>{k.rotation.y=t*1.3});R.k(0,-1.6,1.25)}
  /* Zählturm mit Leiter, Kind schaut auf die Felder */
  {const x=-7.7,z=-9.2,q=grp(x,0,z,g);q.rotation.y=.6;[-1,1].forEach(s=>[-1,1].forEach(t=>llStift(q,s*1.1,t*1.1,7.6,.17,LLF[s+1+(t+1)/2])));box(2.9,.24,2.9,0xb8824a,0,4.2,0,q,true);[.55,1.1].forEach(y=>{[-1,1].forEach(s=>{box(2.6,.1,.1,0xfaf8f0,0,4.3+y,s*1.2,q);box(.1,.1,2.6,0xfaf8f0,s*1.2,4.3+y,0,q)})});deDach(q,0,7.1,0,3,3,1.2,0xe0453a,0xf7cc2e);[-1,1].forEach(s=>{deStab(q,[s*1.1,.9,1.1],[-s*1.1,3.6,1.1],.06,0x9a6a3a);deStab(q,[s*1.1,.9,-1.1],[-s*1.1,3.6,-1.1],.06,0x9a6a3a)});[-.35,.35].forEach(s=>deStab(q,[1.95,.05,s],[1.3,4.3,s],.06,0xf7cc2e));for(let i=1;i<9;i++)deStab(q,[1.95-i*.072,i*.46,-.35],[1.95-i*.072,i*.46,.35],.045,0xf7cc2e);const m=euFig(.2,.5,0,heuteO(6,{s:1,y:4.32}),q);armSchwung(m,'ar',1.8,.2,1.8,0);R.kasten(x,z,3.2,2.8,.6);const l=zsU(R,x,z,.6);l.k(1.9,0,.4)}
  /* Blumenstand: vier Vasen mit je zwei Tulpen, Verkäufer; Pflanztisch mit Töpfen */
  {const x=8.2,z=10.2,q=grp(x,0,z,g),U=zsU(R,x,z,-.55);q.rotation.y=-.55;box(4,1,1.2,0xfaf8f0,0,.5,0,q,true);box(4.2,.14,1.4,0xb8824a,0,1.05,0,q,true);for(let i=0;i<6;i++)box(.66,.2,1.26,i%2?0xfaf8f0:0xe0453a,-1.67+i*.668,.86,.02,q);[-1.95,1.95].forEach(a=>llStift(q,a,-.5,4,.13,0x3fae55));for(let i=0;i<6;i++)box(.72,.12,2.2,i%2?0xfaf8f0:0xe0453a,-1.8+i*.72,3.55,.1,q,true).rotation.x=.22;
   for(let i=0;i<4;i++){const a=-1.35+i*.9;cyl(.2,.5,LLF[[4,2,5,7][i]],a,1.37,.1,q);[-.12,.12].forEach(b=>{U.i('cyl',a+b,1.85,.1,.03,.6,.03,0x3f9a46);U.i('sphT',a+b*1.4,2.2,.1,.14,.2,.14,[0xe0453a,0xf7cc2e,0xec6aa8,0xf2902a][i])})}U.kasten(0,0,4.3,1.5);const p=U.P(0,-1.3),m=euR(R,p[0],p[1],-.55,4,{schuerze:1});armSchwung(m,'ar',1.4,.25,1.8,0);m.al.rotation.x=-.9;const c=U.P(-.6,1.7);const k=euR(R,c[0],c[1],-.55+Math.PI,0,{s:1});armSchwung(k,'ar',1.7,.15,2,1)}
  {const x=-8.6,z=10,q=grp(x,0,z,g),U=zsU(R,x,z,.6);q.rotation.y=.6;tischL(q,0,0,3.4,1.2,0xb8824a,0);for(let i=0;i<5;i++){cyl(.22,.34,0xc8643a,-1.3+i*.65,1.2,-.2,q);U.i('sph',-1.3+i*.65,1.5,-.2,.2,.24,.2,0x5ab04a)}box(1.1,.16,.5,0x6a4428,.7,1.1,.3,q);U.kasten(0,0,3.5,1.3);const p=U.P(-.4,1.4),m=euR(R,p[0],p[1],.6+Math.PI,7,{schuerze:1});armSchwung(m,'ar',1.3,.25,2.2,0);m.al.rotation.x=-1;[[2.3,-.3,.6],[2.5,.6,.45]].forEach(b=>{const w=U.P(b[0],b[1]);cyl(b[2]*.8,b[2]*1.2,0xc8643a,w[0],b[2]*.6,w[1],g,true);R.i('sph',w[0],b[2]*1.5,w[1],b[2]*.9,b[2]*.8,b[2]*.9,0x4a9a3a);R.k(w[0],w[1],b[2])})}
  /* bunter Blumenrand */
  for(let i=0;i<70;i++){const a=i*.0898,x=Math.cos(a)*13.9,z=Math.sin(a)*13.9;if(Math.abs(x)<3.4&&z>0)continue;R.i('cyl',x,.22,z,.03,.44,.03,0x3f9a46);R.i('blm',x,.48,z,.2,.15,.2,LLF[(i>>1)%8])}
  /* Bienenstöcke und Bienen */
  [[6.8,-10.6,0xf7cc2e],[8.6,-9.8,0x8ac4f0]].forEach((p,i)=>{const q=grp(p[0],0,p[1],g);q.rotation.y=-.5;[-.4,.4].forEach(s=>box(.12,.5,1,0x7a5230,s,.25,0,q));box(1.2,.75,1.1,p[2],0,.85,0,q,true);box(1.2,.6,1.1,dk(p[2],.85),0,1.55,0,q,true);box(1.4,.14,1.3,0x9aa4ae,0,1.92,0,q,true);box(.7,.12,.06,0x2a2018,0,.62,.56,q);box(.9,.06,.3,0xb8824a,0,.5,.68,q);R.k(p[0],p[1],.9)});
  [[6.4,-9],[2,-7.4],[-2,-8.4],[8.6,-3],[8,5.4],[-8.6,-2.6],[-7.8,5.6]].forEach((p,i)=>{const q=R.P(p[0],p[1]);biene(q[0],q[1],1.5,2.6,i*1.3)});
  /* Gärtnerin, Kinder zählen Reihen, Gießer, Korbträgerin */
  {const kanne=(m,c)=>{const k=grp(0,-.85,.2,m.ar);cyl(.24,.42,c,0,0,.1,k);deStab(k,[0,0,.25],[0,.22,.75],.05,c);cyl(.1,.06,c,0,.22,.78,k).rotation.x=.9};const a=euR(R,-5,-.2,-2,1,{schuerze:1,j:0x3fae55,hut:'hut',hutf:0xe8c878});armSchwung(a,'ar',1.3,.18,1.6,0);kanne(a,0x2f8fd8);const b=euR(R,4.9,7.9,2.4,8,{s:1});armSchwung(b,'ar',1.2,.2,2,1);kanne(b,0xe0453a);
   const c=euR(R,-2.6,-4.3,Math.PI,5,{s:1});armSchwung(c,'ar',1.7,.22,2.6,0);const d=euR(R,2.4,-4.3,2.9,12,{s:1});armSchwung(d,'ar',1.8,.2,2.2,2);const e=euR(R,6.1,-1.6,1.5,2,{});armSchwung(e,'ar',1.5,.2,1.5,0);const f=euR(R,-4.7,4.6,-1.8,9,{s:1});armSchwung(f,'ar',1.5,.25,2.8,0);
   euLaeufer(R,[[-3,1.4],[2.8,1.2],[3.6,3.4],[0,4.6],[-3.2,3.6]],1.6,0,heuteO(14,{korb:1}))}
  /* Schubkarre mit Setzlingen, Gießkannen, Bank, Vogelscheuche */
  {const p=R.P(-4.4,8.2);schubkarre(p[0],p[1],.7,LLF[6]);R.k(-4.4,8.2,.9);const b=R.P(-11.6,1.6);mbank(b[0],b[1],1.2,0x3fae55);euFig(-11.46,1.65,1.2,heuteO(3,{sitzt:1,y:.67,hr:0xd8d4cc}),g);[[4.6,2.4,0x3fae55],[-11.8,-6,0xe0453a]].forEach(q=>{const k=grp(q[0],0,q[1],g);cyl(.34,.6,q[2],0,.3,0,k,true);deStab(k,[.25,.2,0],[.8,.7,0],.06,q[2]);const t=new THREE.Mesh(new THREE.TorusGeometry(.26,.05,5,10),mat(dk(q[2],.8)));t.position.set(-.3,.45,0);k.add(t);R.k(q[0],q[1],.5)});
   const v=grp(4.9,0,-10.7,g);box(.16,3.2,.16,0x7a5230,0,1.6,0,v,true);box(2.4,.14,.14,0x7a5230,0,2.3,0,v);box(.9,1.2,.4,0x2f78d0,0,2,0,v,true);[-1,1].forEach(s=>{box(.8,.34,.36,0xe0453a,s*.8,2.3,0,v);for(let i=0;i<3;i++)box(.3,.04,.04,0xe8c850,s*1.3,2.2+i*.1,0,v)});sph(.42,0xe8c48e,0,3,0,v);cyl(.66,.07,0xd8b040,0,3.3,0,v);cone(.42,.6,0xd8b040,0,3.6,0,v);[-1,1].forEach(s=>sph(.06,0x1a1a1a,s*.15,3.05,.38,v));box(.24,.04,.04,0xa84040,0,2.85,.4,v);R.k(4.9,-10.7,.5)}
  {const q=R.P(0,-2);flieger(q[0],q[1],9,11,0,.4,SV[4][0],SV[4][1]);falter(R.P(-6,2)[0],R.P(-6,2)[1],3,2.2,0,0xf08a2a);falter(R.P(5,1)[0],R.P(5,1)[1],2.4,2,2,0xfaf8f0)}
  [[12.6,1.4,.9],[-12.9,3.6,.8],[11.9,-6.4,.9]].forEach(p=>{const q=R.P(p[0],p[1]);busch(q[0],q[1],p[2])});deRand(R,54,13.2,15)}

/* ---------- Riesen-Rechenrahmen: 10 Reihen mit je 10 Perlen (5 rot, 5 blau), Zahlenstrahl 0 bis 10 am Boden ---------- */
const ZS_ROT=0xe03a34,ZS_BLAU=0x2f78d0,ZS_WEISS=0xfaf8f0;
function ortRechenrahmen(){const R=rahmen('Riesen-Rechenrahmen'),g=R.g,H=0xc8904e;
  R.sch(0,0,11.8,0xe0cfa0,.04);R.sch(0,.8,9.6,0xf0e2bc,.09);for(let i=0;i<30;i++){const a=i*2.4,q=3.6+Math.sqrt(i/30)*5.4,z=.8+Math.sin(a)*q;if(z>.2&&z<4.4)continue;R.i('cyl',Math.cos(a)*q,.1,z,.4,.03,.4,[0xf4b8b0,0xb0d0f0][i%2])}
  /* Rahmen: Reihe n von oben: n Perlen links, 10 - n rechts; einige Perlen wandern */
  {const Z=-5.6,B=6.1,p=.45,x0=-5.5,x1=5.5,f=grp(0,0,Z,g);[-1,1].forEach(s=>{box(.6,11.9,.8,H,s*B,5.95,0,f,true);box(1.1,.4,3.4,dk(H,.8),s*B,.2,0,f,true);deStab(f,[s*B,3.4,-.3],[s*B,.3,-1.6],.14,dk(H,.8));deStab(f,[s*B,3.4,.3],[s*B,.3,1.6],.14,dk(H,.8));sph(.42,0xf7cc2e,s*B,12.2,0,f)});box(12.8,.7,.8,H,0,11.6,0,f,true);box(12.8,.6,.8,H,0,.85,0,f,true);
   const W=[0,0,3,0,2,0,-2,0,-3,-3],FEST=[],A=grp(R.x,0,R.z);A.rotation.y=R.ry;A.userData.fahrt=1;A.userData.keep=1;
   for(let n=1;n<=10;n++){const y=11.6-n*.96;const s=cyl(.07,11.8,0xc4ccd4,0,y,0,f);s.rotation.z=Math.PI/2;const w=W[n-1],col=i=>i<5?ZS_ROT:ZS_BLAU,xl=i=>x0+.06+i*p*2,xr=i=>x1-.06-(9-i)*p*2;
    const li=w<0?n+w:n,re=w>0?n+w:n;for(let i=0;i<10;i++){if(i>=li&&i<re)continue;FEST.push([i<li?xl(i):xr(i),y,0,p*.99,col(i)])}
    if(w){const m=grp(0,0,Z,A);zsPerlen(m,Array.from({length:re-li},(_,k)=>[xl(li+k),y,0,p*.99,col(li+k)]));const weit=xr(0)-xl(0);bewegt(m,t=>{const q=Math.sin(t*.8+n*1.9);m.position.x=weit*(.5+.5*Math.max(-1,Math.min(1,q*1.7)))})}}
   zsPerlen(f,FEST);R.kasten(0,Z,12.8,1,0);[-1,1].forEach(s=>R.kasten(s*B,Z,1.2,3.5,0))}
  /* Kinder und Erwachsene schieben Perlen, Podest mit Treppe */
  {const a=euR(R,-1.6,-4.3,2.6,5,{s:1});armSchwung(a,'ar',2,.35,1.6,0);const b=euR(R,1.4,-4.3,-2.6,9,{s:1});armSchwung(b,'al',2,.35,1.6,1);b.ar.rotation.x=-1.9;const c=euR(R,3.3,-4.2,Math.PI,2,{});armSchwung(c,'ar',2.4,.25,1.6,2);
   const q=grp(-4,0,-3.6,g);box(2,2.6,1.7,0x3fae55,0,1.3,-.1,q,true);box(2.1,.14,1.8,0xf7cc2e,0,2.6,-.1,q);for(let i=0;i<4;i++)box(1.6,.52*(4-i),.42,dk(0x3fae55,.85+i*.04),0,.26*(4-i),.95+i*.42,q,true);R.kasten(-4,-2.95,2.1,3.2,0);const m=euFig(0,-.3,Math.PI,heuteO(12,{s:1,y:2.68}),q);armSchwung(m,'ar',2.3,.35,1.8,0);m.al.rotation.x=-2}
  /* Zahlenstrahl 0 bis 10, ein Kind hüpft von Zahl zu Zahl */
  {const st=1.5,q=grp(0,0,1.4,g);box(17.2,.05,.24,0x2a3a5a,.35,.125,0,q);{const k=grp(9,.125,0,q);[-1,1].forEach(s=>{const b=box(1,.05,.24,0x2a3a5a,-.25,0,s*.28,k);b.rotation.y=s*.75})}
   for(let i=0;i<=10;i++){const x=(i-5)*st;box(.18,.055,i%5?.8:1.3,i%5?0x2a3a5a:ZS_ROT,x,.13,0,q);if(i<10)llFlach(q,String(i),x,.125,1.4,1.25,LLF[[5,0,1,4,3,0,5,7,1,6][i]],0,.085);else{llFlach(q,'1',x-.4,.125,1.4,1.25,ZS_BLAU,0,.085);llFlach(q,'0',x+.28,.125,1.4,1.25,ZS_BLAU,0,.085)}}
   const m=euFig(0,0,Math.PI/2,heuteO(7,{s:1}),q);bewegt(m.g,t=>{const u=(t*.8)%22,v=u<11?u:21.999-u,s=Math.floor(u)%11,f=u%1,ab=u>=11,k=Math.min(1,f*1.6),n=Math.min(10,s+(s<10?k*k*(3-2*k):0)),o=ab?10-n:n;m.g.position.set((o-5)*st,s<10&&f<.625?Math.sin(k*Math.PI)*.9:0,0);m.g.rotation.y=ab?-Math.PI/2:Math.PI/2;m.bl.rotation.x=m.br.rotation.x=s<10&&f<.6?-.5:0})}
  /* Rechentafel 4+6=10 und 5+5=10, Tisch mit kleinen Rechenrahmen, Perlenkorb */
  zsTafel(R,['4+6=10','5+5=10'],9,-1.8,-.95,.72,0x2f78d0,1.2);
  {const x=-9,z=5.4,ry=.9,U=zsU(R,x,z,ry);const q=tischL(g,x,z,3.4,1.3,H,ry);[-.8,.8].forEach((a,k)=>{const r=grp(a,1.02,-.1,q);[-.6,.6].forEach(s=>box(.08,1,.14,LLF[k*3+1],s,.5,0,r));box(1.28,.08,.14,LLF[k*3+1],0,1,0,r);box(1.28,.08,.14,LLF[k*3+1],0,.04,0,r);for(let i=0;i<3;i++)for(let j=0;j<10;j++)sph(.055,j<5?ZS_ROT:ZS_BLAU,(j<3+i*2?-.53+j*.1:.53-(9-j)*.1),.26+i*.25,0,r)});U.kasten(0,0,3.5,1.4);[[-.8,1.2],[.8,1.2]].forEach((p,i)=>{const w=U.P(p[0],1.35);const s=grp(w[0],0,w[1],g);cyl(.42,.6,LLF[i*4+2],0,.3,0,s,true);const m=euFig(w[0],w[1],ry+Math.PI,heuteO(i*5+4,{sitzt:1,y:.67,s:1}),g);m.al.rotation.x=-1.1;armSchwung(m,'ar',1.2,.2,3,i);R.k(w[0],w[1],.6)});const l=U.P(-.1,-1.5),m=euR(R,l[0],l[1],ry,3,{});armSchwung(m,'ar',1.5,.2,1.6,0)}
  {const q=grp(8.6,0,5.4,g);cyl(1.3,.9,0xc9a46a,0,.45,0,q,true);cyl(1.36,.14,0xa8743f,0,.9,0,q);[[0,0],[.65,.2],[-.6,.3],[.1,-.7],[.2,.75],[-.5,-.5],[.7,-.5]].forEach((p,i)=>sph(.44,i%2?ZS_ROT:ZS_BLAU,p[0],1.05+(i===0?.3:0),p[1],q).castShadow=true);R.k(8.6,5.4,1.5);[[6.6,6.9,ZS_ROT],[7.6,7.6,ZS_BLAU]].forEach(p=>{sph(.5,p[2],p[0],.5,p[1],g).castShadow=true;R.k(p[0],p[1],.5)});const m=euR(R,6.5,5,1.5,11,{s:1});m.al.rotation.x=-1.3;m.ar.rotation.x=-1.3;sph(.4,ZS_ROT,0,1.35,.75,m.g).castShadow=true}
  {const p=R.P(-4.6,8.4);llLinealbank(g,-5.2,8.6,2.6,3);R.kasten(-5.2,8.6,3.1,1,2.6);const a=euFig(-5.8,8.3,2.6,heuteO(14,{sitzt:1,y:.67,s:1}),g),b=euFig(-4.6,8.9,2.6,heuteO(1,{sitzt:1,y:.67,hr:0xd8d4cc}),g);armSchwung(a,'ar',2.2,.3,3,0);a.al.rotation.x=-1.9;b.ar.rotation.x=-.9}
  {const p=R.P(4.6,9.4);kuebel(p[0],p[1]);const q=R.P(0,-3);flieger(q[0],q[1],8,14,0,.4,SV[5][0],SV[5][1]);falter(R.P(7,3)[0],R.P(7,3)[1],2,1.7,0,0xf6d030)}
  [[-3,-9.2,1],[3.2,-9.4,1],[0,-10.4,.8],[-9.4,-3.6,.9]].forEach(p=>{const q=R.P(p[0],p[1]);busch(q[0],q[1],p[2])});[[-7,-8.4],[7,-8.4]].forEach(p=>{const q=R.P(p[0],p[1]);rosenbusch(q[0],q[1],.9);R.k(p[0],p[1],.7)});deRand(R,38,10.6,12.2)}

/* ---------- Perlenketten-Brücke: Bögen aus Perlen im Zehnerwechsel, Zehnersäulen, Hunderter-Vorhang, Fädel-Werkstatt ---------- */
/* Perlenbogen quer über den Weg: 30 Perlen = 10 rot, 10 weiß, 10 rot */
function zsBogen(R,x,z,w,b){const L=2*b+Math.PI*w,d=L/30,P=[];for(let i=0;i<30;i++){const s=(i+.5)*d;let px,py;if(s<b){px=-w;py=s}else if(s>L-b){px=w;py=L-s}else{const a=Math.PI-(s-b)/w;px=Math.cos(a)*w;py=b+Math.sin(a)*w}P.push([x+px,py+.1,z,d*.52,Math.floor(i/10)%2?ZS_WEISS:ZS_ROT])}zsPerlen(R.g,P)}
/* Zehnersäule: genau zehn Perlen übereinander auf einem Sockel */
function zsSaeule(R,x,z,col){const r=.4;cyl(.75,.4,0x9a948a,x,.2,z,R.g,true);cyl(.6,.16,0xf2c230,x,.48,z,R.g);zsPerlen(R.g,Array.from({length:10},(_,i)=>[x,.56+r*(1+i*1.94),z,r,col]));cone(.34,.6,0xf2c230,x,.56+r*19.7+.2,z,R.g);R.k(x,z,.75)}
function ortPerlenbruecke(){const R=rahmen('Perlenketten-Brücke'),g=R.g;
  zsBogen(R,0,4.75,3.5,3.2);zsBogen(R,0,0,3.1,3.6);zsBogen(R,0,-4.75,3.5,3.2);[4.75,-4.75].forEach(z=>[-3.5,3.5].forEach(x=>{cyl(.5,.24,0xf2c230,x,.12,z,g,true);R.k(x,z,.4)}));[-3.1,3.1].forEach(x=>cyl(.2,1,0x7a5230,x,.2,0,g));
  /* Geländer: je Seite 20 Perlen, 10 rote und 10 weiße */
  {[-1,1].forEach(s=>{for(let i=0;i<20;i++){const z=-5.32+i*.56;R.i('sphT',s*2.2-z*.078,1.36,z,.265,.265,.265,(i<10)===(s<0)?ZS_ROT:ZS_WEISS)}})}
  /* schwingende Zehnerschnüre am mittleren Bogen */
  [-1.3,1.3].forEach((x,k)=>{const q=grp(x,6.3,0,g);cyl(.02,3.1,0xe8d8b0,0,-1.5,0,q);for(let i=0;i<10;i++)sph(.14,k?ZS_WEISS:ZS_ROT,0,-.3-i*.28,0,q);bewegt(q,t=>{q.rotation.z=Math.sin(t*1.5+k)*.22;q.rotation.x=Math.sin(t*1.1+k*2)*.12})});
  /* Zehnersäulen an beiden Ufern */
  zsSaeule(R,-2.1,7.2,ZS_ROT);zsSaeule(R,5.7,7.2,ZS_WEISS);zsSaeule(R,-5,-4.4,ZS_WEISS);zsSaeule(R,2.9,-7.9,ZS_ROT);
  /* Fädel-Werkstatt: offenes Dach, Tisch, Perlenkästen, Schnüre */
  {const x=6.8,z=-5.6,q=grp(x,0,z,g);R.sch(x,z,3.3,0xe8d8b0,.08);[-1,1].forEach(s=>[-1,1].forEach(t=>{llStift(q,s*2.2,t*1.7,3.9,.18,s*t>0?ZS_ROT:0xf7cc2e);R.k(x+s*2.2,z+t*1.7,.3)}));deDach(q,0,3.7,0,5,4.2,1.5,0x2f8fd8,0xf6f2ea);
   const t=tischL(q,0,-.5,3,1.1,0xb8824a,0);R.kasten(x,z-.5,3.1,1.2,0);[-1,0,1].forEach((a,i)=>{box(.8,.24,.7,[0xe8c48e,0xd8b078,0xe8c48e][i],a,1.14,0,t,true);for(let j=0;j<6;j++)sph(.13,i===1?ZS_WEISS:i?0xe86a60:ZS_ROT,a-.24+(j%3)*.24,1.3,j>2?.16:-.16,t)});
   for(let i=0;i<3;i++){const y=3.1;cyl(.02,1.5,0xe8d8b0,-1.2+i*1.2,y-.5,-1.6,q);for(let j=0;j<10;j++)sph(.07,i%2?ZS_WEISS:ZS_ROT,-1.2+i*1.2,y-.05-j*.14,-1.6,q)}
   const a=euR(R,x-.8,z-1.75,0,3,{schuerze:1});a.al.rotation.x=-1.2;armSchwung(a,'ar',1.3,.2,2.6,0);const b=euR(R,x+.9,z+.75,Math.PI,9,{s:1});b.al.rotation.x=-1.3;armSchwung(b,'ar',1.4,.25,3,1)}
  /* Hunderter-Vorhang: 10 Schnüre mit je 10 Perlen */
  {const x=-6.6,z=-8.6,ry=.55,U=zsU(R,x,z,ry),q=grp(x,0,z,g);q.rotation.y=ry;[-1,1].forEach(s=>llStift(q,s*2.7,0,6.2,.2,s<0?0xf2902a:0x3fae55));box(5.8,.2,.24,0xb8824a,0,5.3,0,q,true);for(let i=0;i<10;i++){cyl(.02,4.6,0xe8d8b0,(i-4.5)*.5,3,0,q);zsPerlen(q,Array.from({length:10},(_,j)=>[(i-4.5)*.5,5-j*.45,0,.22,i%2?ZS_WEISS:ZS_ROT]),6,5)}U.kasten(0,0,5.8,.6);
   const p=U.P(-.9,1.7),m=euR(R,p[0],p[1],ry+Math.PI,1,{});armSchwung(m,'ar',2,.35,1.2,0);const c=U.P(1,1.9),k=euR(R,c[0],c[1],ry+Math.PI-.3,5,{s:1});armSchwung(k,'ar',1.9,.2,2.4,0)}
  /* Perlenrad: 20 Perlen, 10 rot und 10 weiß, dreht sich */
  {const x=-8.6,z=-4.2,q=grp(x,0,z,g);q.rotation.y=.5;[-1,1].forEach(s=>{deStab(q,[s*1.1,0,.35],[0,2.6,.35],.1,0xb8824a);deStab(q,[s*1.1,0,-.35],[0,2.6,-.35],.1,0xb8824a)});const k=grp(0,2.6,0,q);cyl(.2,1,0xf2c230,0,0,0,k).rotation.x=Math.PI/2;for(let i=0;i<5;i++)box(3.8,.08,.08,0xf7cc2e,0,0,0,k).rotation.z=i*.628;for(let i=0;i<20;i++){const a=(i+.5)*.31416;sph(.29,i<10?ZS_ROT:ZS_WEISS,Math.cos(a)*1.9,Math.sin(a)*1.9,0,k)}bewegt(k,t=>{k.rotation.z=-t*.5});R.kasten(x,z,2.8,1.1,.5)}
  /* Südufer: Kinder legen eine Kette mit 20 Perlen */
  {R.sch(-5.4,8.2,2.5,0xe8d8b0,.06);for(let i=0;i<20;i++){const u=i/19;R.i('sphT',-7.3+u*3.9,.3,8+Math.sin(u*6.28)*.75,.21,.21,.21,i<10?ZS_ROT:ZS_WEISS)}R.k(-5.4,8,1);const a=euR(R,-8.2,8.6,1.8,14,{s:1});armSchwung(a,'ar',.9,.25,2.2,0);const b=euR(R,-3.4,9.9,-2.4,12,{s:1});armSchwung(b,'ar',1,.25,2,1)}
  /* Perlentruhe, Bank mit Großmutter, Blumenkübel */
  {const q=grp(-5.6,0,5.9,g);q.rotation.y=.15;box(2,.9,1.2,0x2f8fd8,0,.45,0,q,true);box(2.06,.12,1.26,0xf7cc2e,0,.2,0,q);const d=grp(0,.9,-.6,q);d.rotation.x=-.5;box(2,1.1,.14,0x2f8fd8,0,.55,0,d,true);box(1.7,.8,.05,0xf6f2ea,0,.55,.08,d);for(let i=0;i<10;i++)sph(.2,i%2?ZS_WEISS:ZS_ROT,-.8+(i%5)*.4,.95,i>4?.26:-.2,q);R.kasten(-5.6,5.9,2.1,1.3,.15);
   const b=R.P(-1.2,10.2);mbank(b[0],b[1],2.9,0x3fae55);const m=euFig(-1.16,10.04,2.9,heuteO(7,{sitzt:1,y:.67,hr:0xd8d4cc}),g);m.al.rotation.x=-1;armSchwung(m,'ar',1.1,.2,2,0);[[-9.4,7.6],[7.4,9]].forEach(p=>{const w=R.P(p[0],p[1]);kuebel(w[0],w[1])})}
  /* Papierschiff mit Perlen fährt auf dem Zahlenbach, Enten */
  {const P=WL[1].s.filter(p=>p[0]>94&&p[0]<106);if(P.length>2){const s=grp(0,0,0,scene),w=grp(0,.16,0,s);llPapierschiff(w,.62,0xfafaf4);for(let i=0;i<10;i++)sph(.12,ZS_ROT,-.62+(i%5)*.31,.62+(i>4?.18:0),0,w);fahren(s,pendel(P,0),.9,0)}}
  {const P=WL[1].s.filter(p=>p[0]>117&&p[0]<128);if(P.length>2)[0,2.2].forEach((v,i)=>{const s=grp(0,0,0,scene),e=ente(s);e.position.y=.1;e.scale.setScalar(i?.7:.95);fahren(s,pendel(P,0),.7,v)})}
  {const q=R.P(0,0);falter(R.P(-4,-6)[0],R.P(-4,-6)[1],2,1.8,0,0xf6d030);flieger(q[0],q[1],9,10,0,.4,SV[0][0],SV[0][1])}
  deRand(R,36,9,11,(x,z)=>Math.abs(x-z*.33)<3.2||Math.hypot(x+5.4,z-8.2)<2.6||Math.hypot(x-6.8,z+5.6)<3.4)}
function etappeZS(){[ortZiffernhaeuser,ortStellenwert,ortWuerfelplatz,ortBlumenfelder,ortRechenrahmen,ortPerlenbruecke].forEach(f=>{try{f()}catch(e){console.error('Fehler in '+f.name+':',e)}})}
/*@@TEILE-ENDE@@*/
/* ==================== Etappe 4: Landschaft je Gebiet, Kleinteile, Rand ==================== */
const SGX0=-212,SGZ0=-306,SGW=213,SGH=254,SG=new Uint8Array(SGW*SGH);
function sgMark(x,z,r){const i0=Math.max(0,Math.floor((x-r-SGX0)/2)),i1=Math.min(SGW-1,Math.ceil((x+r-SGX0)/2)),j0=Math.max(0,Math.floor((z-r-SGZ0)/2)),j1=Math.min(SGH-1,Math.ceil((z+r-SGZ0)/2));for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const cx=i*2+SGX0,cz=j*2+SGZ0;if((cx-x)*(cx-x)+(cz-z)*(cz-z)<=r*r)SG[j*SGW+i]=1}}
function sgFrei(x,z){const i=Math.round((x-SGX0)/2),j=Math.round((z-SGZ0)/2);return i>=0&&i<SGW&&j>=0&&j<SGH&&!SG[j*SGW+i]}
const TH={};function thFrei(x,z,d){const i=Math.floor(x/8),j=Math.floor(z/8);for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++){const l=TH[(i+a)+'|'+(j+c)];if(l)for(let k=0;k<l.length;k++){const q=l[k];if((q[0]-x)*(q[0]-x)+(q[1]-z)*(q[1]-z)<d*d)return false}}return true}
function thSet(x,z){const k=Math.floor(x/8)+'|'+Math.floor(z/8);(TH[k]=TH[k]||[]).push([x,z])}
/* Blick auf einen Ort frei halten: Stelle liegt vor dem Eingang (bis 24 vor dem Rand, nach vorn breiter) */
function vorOrt(x,z,rand){return Math.abs(x)<17&&z>146||EXTRAZONEN.some(e=>{const d={S:[0,1],N:[0,-1],O:[1,0],W:[-1,0]}[e.t],dx=x-e.x,dz=z-e.z,v=dx*d[0]+dz*d[1],q=Math.abs(dx*d[1]-dz*d[0]);return v>e.r*.5&&v<e.r+24&&q<e.r*.8+(rand||0)})}
function waldBaum(x,z,art,s,kreise){if(vorOrt(x,z,1))return;const alt=KREISE;KREISE=kreise!==false;baum(x,z,art,s);KREISE=alt;thSet(x,z)}
function sgFrei2(x,z){return EXTRAZONEN.every(e=>Math.hypot(x-e.x,z-e.z)>e.r+2)}
/* Bäume je Gebiet: Westen Laubwald, Geschichtenland mit Nadelbäumen, Osten viele Bäume in geometrischen Formen */
function formW(x,z,art,s){if(vorOrt(x,z,1))return;llFormbaum(x,z,art,s);thSet(x,z)}
function gebBaum(x,z,geb,s){const r=nr(),W=L=>waldBaum(x,z,L[Math.floor(r*L.length)],s),F=(p,L)=>{if(nr()<p)formW(x,z,[0,1,2,3][Math.floor(r*4)],s*.95);else W(L)};
  if(geb==='AN'){if(r<.22){if(!vorOrt(x,z,1)){apfelbaum(x,z,.8*s);thSet(x,z)}}else W([0,1,5,3,0])}
  else if(geb==='BD'){if(r<.2){if(!vorOrt(x,z,1)){apfelbaum(x,z,.8*s,0xf2c030);thSet(x,z)}}else W([3,0,5,3,1])}
  else if(geb==='WW')W([0,1,1,2,5,0]);
  else if(geb==='GL')W([2,2,3,0,4,1]);
  else if(geb==='ZS')F(.65,[0,5]);else if(geb==='FP')F(.85,[0]);else if(geb==='MW')F(.45,[0,3,5]);else F(.5,[5,0,1])}
/* Haselstrauch mit Nüssen */
function hasel(x,z,s){s=s||1;for(let i=0;i<4;i++){const a=i*1.6;inst('sph',x+Math.cos(a)*.7*s,1.1*s,z+Math.sin(a)*.7*s,1.1*s,1.3*s,1.1*s,[0x4a8a3a,0x3f7a34,0x56963f][i%3])}kreis(x,z,1.2*s)}
function steppengras(x,z,h){h=h||.9;inst('con',x,h/2,z,.14,h,.14,[0xb8b060,0xa8a858,0x9ab050][Math.floor(nr()*3)])}
function findlingS(x,z,r){fels(x,z,r);inst('blm',x+r*.3,r*1.1,z-r*.2,r*.4,.08,r*.3,0xc8c890)}
const BACHTEICHE=[];
function fuellen(){
  let ns=23122026;const nr=()=>{ns=(ns*16807)%2147483647;return(ns-1)/2147483646};
  const belegt=[],zaehl={},ORTE2=EXTRAZONEN.concat([{x:BHF.x,z:184,r:18},{x:0,z:TORZ,r:12},{x:-36,z:-206,r:11}],BACHTEICHE);
  const platz=(x,z,r)=>z>TORZ+5+r*.5&&z<GRENZE.z1-8-r*.5&&x>GRENZE.x0+4+r&&x<GRENZE.x1-4-r&&wegAbstand(x,z)>r+.8&&!imSee(x,z,r+1.5)&&!ORTE2.some(e=>Math.hypot(e.x-x,e.z-z)<e.r+r*.8)&&!belegt.some(b=>Math.hypot(b[0]-x,b[1]-z)<b[2]+r*.9)&&
    !BACHS.some(s=>s.some(q=>Math.hypot(q[0]-x,q[1]-z)<r+2.4))&&!colliders.some(c=>Math.hypot(c.x-x,c.z-z)<c.r+r*.75)&&!sperrKaesten.some(k=>Math.hypot(k.x-x,k.z-z)<Math.hypot(k.hb,k.ht)+r*.8)&&!sperrLinien.some(q=>{const vx=q.x2-q.x1,vz=q.z2-q.z1,l=vx*vx+vz*vz||1;let t=((x-q.x1)*vx+(z-q.z1)*vz)/l;t=t<0?0:t>1?1:t;return Math.hypot(x-q.x1-vx*t,z-q.z1-vz*t)<r*.8});
  const streu=(x,z,r,n,fn)=>{for(let i=0;i<n;i++){const a=nr()*6.283,q=Math.sqrt(nr())*r;fn(x+Math.cos(a)*q,z+Math.sin(a)*q,i)}};
  const steh=(fn,x,z,rot,sk,r)=>{const t=fn(scene);t.position.set(x,0,z);t.rotation.y=rot;t.scale.setScalar(sk);lebendig.push({o:t,ph:nr()*6});kreis(x,z,r)};
  const lok=(x,z)=>{const r=zumWeg(x,z),c=Math.cos(r),s=Math.sin(r);return{r,P:(a,b)=>[x+a*c+b*s,z-a*s+b*c]}};
  const sitzen=(x,z,rot,i)=>{mbank(x,z,rot);euFig(x+Math.sin(rot)*.1,z+Math.cos(rot)*.1,rot,heuteO(i,{sitzt:1,y:.67}),scene)};
  const ALLE='ABWGZFMR',WESTEN='BWG',OSTEN='ZFMR';
  const kind=(x,z,rot,i,o)=>{const m=euFig(x,z,rot,heuteO(i,Object.assign({s:1},o)),scene);if(!o||!o.y)kreis(x,z,.5);return m};
  const T=[
   /* Name, Radius, Mindestabstand gleicher Art, Gebiete (A Ankunft, B Buchstabendorf, W Wörterwald, G Geschichtenland, Z Zahlenstadt, F Formenpark, M Messen, R Rechenmarkt), Bauplan */
   ['haeuschen',8.6,52,'BZRG',(x,z,k)=>{const L=lok(x,z);[[-3.8,-2.2,.4],[2.6,-3.2,-.3]].forEach((h,i)=>{const p=L.P(h[0],h[1]),g=grp(p[0],0,p[1]);g.rotation.y=L.r+h[2];const W=[0xfaf0d8,0xd8ecf6,0xfbe0d8,0xe4f2d4][(k+i*2)%4],D=LLF[(k*3+i*4)%8];box(4,3,3.4,W,0,1.5,0,g,true);deDach(g,0,3,0,4,3.4,2,D,W);box(1,2.1,.12,dk(D,.75),-.9,1.05,1.72,g);sph(.07,0xf2c230,-.6,1.05,1.82,g);box(1,.9,.12,0xffffff,.95,1.75,1.7,g);box(.82,.72,.14,0xa8d4ee,.95,1.75,1.71,g);box(.06,.72,.16,0xffffff,.95,1.75,1.72,g);box(1.1,.24,.3,D,.95,1.16,1.82,g);for(let j=0;j<4;j++)sph(.12,LLF[(j+k)%8],.6+j*.24,1.36,1.84,g);[-.9,.9].forEach(a=>{box(1,.9,.12,0xffffff,a,1.75,-1.7,g);box(.82,.72,.14,0xa8d4ee,a,1.75,-1.71,g);box(.06,.72,.16,0xffffff,a,1.75,-1.72,g)});llStift(g,1.2,-.6,5.6,.24,LLF[(k+i+2)%8]);sperrKasten(p[0],p[1],4.2,3.6,L.r+h[2])});
      for(let i=0;i<9;i++){const p=L.P(-6+i*1.5,3.6);if(i===4||i===5)continue;llStift(scene,p[0],p[1],1.5,.2,LLF[i%8]);kreis(p[0],p[1],.35)}const m=L.P(-.4,1.2);euFig(m[0],m[1],L.r+.4,heuteO(k+3,{korb:1}),scene);kreis(m[0],m[1],.6);streu(x,z,7,12,(a,c)=>blumeI(a,c,k%6))}],
   ['teich',6.4,70,'AWGFMZ',(x,z,k)=>{teichBau(x,z,3.9,WASSER);schilfAm(x,z,3.9,0,6.28,10);seerose(x+1,z-.6,1,true);seerose(x-1.4,z+.8,.8,false);[0,1].forEach(i=>{const g=llPapierschiff(scene,.5,[0xfafaf4,LLF[(k+2)%8]][i]);fahren(g,bahn(Array.from({length:16},(_,j)=>{const a=j/16*6.283;return[x+Math.cos(a)*2.2,z+Math.sin(a)*2]})),.5,i*6);});froschAuf(x+3.6,.05,z+2,.8)}],
   ['schafe',7.4,64,'MRWG',(x,z,k)=>{for(let i=0;i<5;i++){const a=i*1.3+nr(),q=i?2.2+nr()*2.2:0;steh(p=>wkSchafM(p,WK_WOLLE),x+Math.cos(a)*q,z+Math.sin(a)*q,nr()*6,i===4?.7:1.05,.9)}const L=lok(x,z),m=L.P(0,5.6);const f=kind(m[0],m[1],L.r+Math.PI,k+2);armSchwung(f,'ar',1.5,.25,2,0);streu(x,z,6,12,(a,b)=>gras(a,b,.7))}],
   ['obstwiese',7.2,60,'ABR',(x,z,k)=>{for(let i=0;i<4;i++){const a=i*1.57+nr()*.4,q=3.8+nr();apfelbaum(x+Math.cos(a)*q,z+Math.sin(a)*q,.8+nr()*.2,k%2?0xf2c030:0xd8302a);thSet(x+Math.cos(a)*q,z+Math.sin(a)*q)}korbS(scene,x,0,z,0xd8302a,1.1);kreis(x,z,.6);streu(x,z,6,12,(a,b,i)=>i%2?gras(a,b,.6):blumeI(a,b,3))}],
   ['hain',7.2,25,ALLE,(x,z)=>{const n=3+Math.floor(nr()*3),g=gebAn(x,z);for(let i=0;i<n;i++){const a=i*2.3+nr(),q=i?3.6+nr()*2:0;gebBaum(x+Math.cos(a)*q,z+Math.sin(a)*q,g,.8+nr()*.45)}streu(x,z,5.5,10,(a,b)=>{if(nr()<.5)busch(a,b,.7+nr()*.4);else farn(a,b,1)})}],
   ['stiftwald',6.6,52,'ABWGF',(x,z,k)=>{const n=6+k%3;for(let i=0;i<n;i++){const a=i*2.4+nr()*.3,q=i?1.9+Math.sqrt(i)*1.35:0;llStiftW(x+Math.cos(a)*q,z+Math.sin(a)*q,4.2+nr()*4,.42+nr()*.2,LLF[(i*3+k)%8],i%4===3?{kopf:1}:null)}const p=lok(x,z).P(2,4.4);llLocke(scene,p[0],p[1],1.2,LLF[k%8],k);kreis(p[0],p[1],.9);streu(x,z,6,14,(a,b,i)=>i%2?gras(a,b,.7):blumeI(a,b,k%6))}],
   ['buecher',5,46,'ABWG',(x,z,k)=>{const L=lok(x,z),a=L.P(-1.6,-1),b=L.P(2.2,-.4),h=llStapel(scene,a[0],a[1],4+k%2,1.3,k),h2=llStapel(scene,b[0],b[1],2,1.2,k+3);kreis(a[0],a[1],2.1);kreis(b[0],b[1],1.9);const m=euFig(b[0]+Math.sin(L.r)*.5,b[1]+Math.cos(L.r)*.5,L.r,heuteO(k+2,{sitzt:1,y:h2,s:1}),scene);const bu=grp(0,-.75,.3,m.ar);box(.5,.06,.4,LLF[(k+1)%8],0,0,0,bu);m.ar.rotation.x=-1;m.al.rotation.x=-1;const e=eichM(scene);e.position.set(a[0],h,a[1]);e.rotation.y=k;leben(e);streu(x,z,4.6,10,(p,q,i)=>i%2?gras(p,q,.6):blumeI(p,q,(k+2)%6))}],
   ['buchstaben',5.4,40,'ABWG',(x,z,k)=>{const L=lok(x,z),W=LL_SPIEGEL;[[-2.8,-1.2,2.8],[0,-2,3.6],[2.9,-.9,2.6]].forEach((p,i)=>{const q=L.P(p[0],p[1]);llZeichen(scene,W[(k*7+i*5)%11],q[0],.02,q[1],p[2],.85,LLF[(k+i*3)%8],L.r+(i-1)*-.2);kreis(q[0],q[1],p[2]*.36)});const m=L.P(1.4,2.2),f=kind(m[0],m[1],L.r+2.7,k+4);armSchwung(f,'ar',1.8,.4,2.5,k);streu(x,z,5,12,(a,b,i)=>i%2?gras(a,b,.6):blumeI(a,b,k%6))}],
   ['ziffern',5.4,40,OSTEN,(x,z,k)=>{const L=lok(x,z);[[-2.8,-1.2,2.8],[0,-2,3.6],[2.9,-.9,2.6]].forEach((p,i)=>{const q=L.P(p[0],p[1]);llKarte(scene,String((k*3+i*4)%10),q[0],.02,q[1],p[2],LLF[(k+i*3)%8],L.r+(i-1)*-.25);kreis(q[0],q[1],p[2]*.36)});const m=L.P(1.4,2.2),f=kind(m[0],m[1],L.r+2.7,k+4);armSchwung(f,'ar',1.8,.4,2.5,k);streu(x,z,5,12,(a,b,i)=>i%2?gras(a,b,.6):blumeI(a,b,k%6))}],
   ['kloetze',4.8,44,'AB',(x,z,k)=>{const L=lok(x,z);[[-1.5,-.8,0,1.5,.2],[.3,-1,0,1.5,-.15],[-.6,-.9,1.5,1.4,.3],[2.2,.2,0,1.3,.6]].forEach((p,i)=>{const q=L.P(p[0],p[1]);llKlotz(scene,q[0],p[2],q[1],p[3],LL_ABC[(k*5+i*3)%26],LLF[(i*2+k)%8],L.r+p[4]);if(!p[2])kreis(q[0],q[1],p[3]*.68)});const m=L.P(-.4,1.6),f=kind(m[0],m[1],L.r+Math.PI,k+1);f.al.rotation.x=-1.5;f.ar.rotation.x=-1.5;streu(x,z,4.4,8,(a,b)=>blumeI(a,b,k%6))}],
   ['wuerfel',4.8,44,OSTEN+'A',(x,z,k)=>{const L=lok(x,z);[[-1.6,-.8,0,1.7,.3,6],[.5,-1,0,1.7,-.2,4],[-.6,-.9,1.7,1.5,.5,5],[2.5,.4,0,1.4,.7,3]].forEach((p,i)=>{const q=L.P(p[0],p[1]);llWuerfel(scene,q[0],p[2],q[1],p[3],p[5],[0xfaf8f0,0xe0453a,0xf7cc2e,0x2f8fd8][(i+k)%4],L.r+p[4],(i+k)%4===0||(i+k)%4===2?0x2a2a2e:0xfaf8f0);if(!p[2])kreis(q[0],q[1],p[3]*.7)});const m=L.P(-.4,1.9);kind(m[0],m[1],L.r+2.6,k+6);streu(x,z,4.4,8,(a,b)=>blumeI(a,b,k%6))}],
   ['beet',5.2,34,'ABWG',(x,z,k)=>{llBeet(x,z,LL_ABC[(k*11+3)%26],7.4,zumWeg(x,z),k);streu(x,z,5,8,(a,b)=>gras(a,b,.5))}],
   ['beet2',5.2,34,OSTEN,(x,z,k)=>{llBeet(x,z,String((k*3+1)%10),7.4,zumWeg(x,z),k);streu(x,z,5,8,(a,b)=>gras(a,b,.5))}],
   ['huepfspiel',6,64,OSTEN+'A',(x,z,k)=>{const L=lok(x,z);[[0,4],[0,2.6],[-.75,1.2],[.75,1.2],[0,-.2],[-.75,-1.6],[.75,-1.6],[0,-3]].forEach((p,i)=>{const q=L.P(p[0],p[1]);box(1.36,.08,1.3,LLF[(i+k)%8],q[0],.05,q[1],scene).rotation.y=L.r;llFlach(scene,String(i+1),q[0],.1,q[1],.9,0xffffff,L.r)});const h=grp(x,0,z);h.rotation.y=L.r;const m=euFig(0,3,Math.PI,heuteO(k+2,{s:1}),h);m.bl.rotation.x=.9;bewegt(h,t=>{const u=(t*.42+k)%1,s=Math.floor(u*6),f=u*6%1;m.g.position.set(0,Math.sin(f*Math.PI)*.75,3.4-(s+f)*1.15)});const a=L.P(2.6,2);kind(a[0],a[1],L.r-1.8,k+5);const b=L.P(-2.8,.4);const w=kind(b[0],b[1],L.r+1.6,k+8);armSchwung(w,'ar',2.2,.4,4,0);streu(x,z,5.6,8,(a,b)=>{if(Math.hypot(a-x,b-z)>3.6)blumeI(a,b,k%6)})}],
   ['lesezelt',4.8,60,WESTEN+'A',(x,z,k)=>{const L=lok(x,z),g=grp(x,0,z);g.rotation.y=L.r;const c=LLF[[0,1,4,5,6,7][k%6]];llStift(g,0,0,4.8,.14,0xf7cc2e,{liegt:1,y:3.5,rot:Math.PI/2});llPapier(g,'zelt',[[[-2.2,0,-2],[-2.2,0,2],[0,3.6,-2]],[[-2.2,0,2],[0,3.6,2],[0,3.6,-2]],[[2.2,0,-2],[2.2,0,2],[0,3.6,-2]],[[2.2,0,2],[0,3.6,2],[0,3.6,-2]],[[-2.2,0,-2],[2.2,0,-2],[0,3.6,-2]]],c);box(4,.1,3.8,dk(c,1.15),0,.06,0,g);for(let i=0;i<4;i++)sph(.4,LLF[(i*2+k)%8],-1.2+i*.8,.3,-1.2,g,1.1,.6,.8);const m=euFig(.4,.6,0,heuteO(k+5,{sitzt:1,y:.12,s:1}),g);const b=grp(0,-.75,.3,m.ar);box(.5,.06,.4,LLF[(k+2)%8],0,0,0,b);m.ar.rotation.x=-1.1;m.al.rotation.x=-1.1;[-1,1].forEach(s=>sperrLinie(...L.P(s*1.9,-2),...L.P(s*1.9,2),.2));sperrLinie(...L.P(-1.9,-2),...L.P(1.9,-2),.2);const p=L.P(3.4,1.4);const h=llStapel(scene,p[0],p[1],3,.7,k);kreis(p[0],p[1],1.1);streu(x,z,4.6,9,(a,b)=>{if(Math.hypot(a-x,b-z)>3.2)blumeI(a,b,k%6)})}],
   ['heftdecke',4.6,50,ALLE,(x,z,k)=>{const L=lok(x,z),g=grp(x,0,z);g.rotation.y=L.r;box(5,.1,3.8,LLF[(k*5+4)%8],0,.06,0,g);box(4.7,.1,3.5,0xfdfcf6,0,.09,0,g);for(let i=0;i<9;i++)box(4.6,.02,.04,0x8ab8e0,0,.15,-1.5+i*.37,g);box(.04,.02,3.4,0xe0605a,-1.7,.155,0,g);[[-1.2,.5,1.2,0],[1.1,.6,-1,3],[.2,-.9,0,6]].forEach((p,i)=>{euFig(p[0],p[1],p[2],heuteO(k+p[3],{sitzt:1,y:.16,s:i?1:1.3}),g)});korbS(g,0,.14,.5,0xd8302a,.7);const q=L.P(0,0);kreis(q[0],q[1],1.9);const s=L.P(3.4,-1);llStiftW(s[0],s[1],3.6,.3,LLF[(k+3)%8]);streu(x,z,4.4,6,(a,b)=>{if(Math.hypot(a-x,b-z)>3.2)blumeI(a,b,3)})}],
   ['domino',6,60,OSTEN,(x,z,k)=>{const L=lok(x,z);for(let i=0;i<9;i++){const a=-1.15+i*.29,p=L.P(Math.sin(a)*5,3.4-Math.cos(a)*5),g=grp(p[0],0,p[1]);g.rotation.y=L.r-a+Math.PI/2;const n=grp(0,0,0,g);box(1.3,2.5,.4,0x2a2a34,0,1.25,0,n,true);box(1.1,.05,.44,0xfaf8f0,0,1.25,0,n);[1.85,.65].forEach((y,j)=>LL_AUGEN[1+(i*2+j*3+k)%6].forEach(q=>[-1,1].forEach(s=>box(.15,.15,.04,0xfaf8f0,q[0]*.3,y+q[1]*.3,s*.21,n))));if(i===0)bewegt(n,t=>{n.rotation.x=-.12-Math.abs(Math.sin(t*.8))*.1});kreis(p[0],p[1],.75)}const m=L.P(-1.2,2.4);const f=kind(m[0],m[1],L.r+Math.PI+.5,k+3);f.ar.rotation.x=-1.5;streu(x,z,5.4,8,(a,b)=>gras(a,b,.5))}],
   ['kreisel',3.6,56,OSTEN,(x,z,k)=>{scheibe(x,z,2.6,0xf2dcae,.1);const g=grp(x,0,z),r=grp(0,.1,0,g),n=grp(0,0,0,r);cone(1.5,1.4,LLF[k%8],0,.9,0,n,true).rotation.x=Math.PI;cyl(1.5,.3,LLF[(k+2)%8],0,1.7,0,n,true);cyl(1.1,.12,0xfaf8f0,0,1.9,0,n);cyl(.14,1.1,0x9a6a3a,0,2.3,0,n);for(let i=0;i<4;i++)box(.3,.06,1,LLF[(i+k)%8],Math.cos(i*1.571)*.7,1.98,Math.sin(i*1.571)*.7,n).rotation.y=-i*1.571+Math.PI/2;bewegt(r,t=>{r.rotation.set(Math.sin(t*1.5)*.09,0,Math.cos(t*1.5)*.09);n.rotation.y=t*5});kreis(x,z,1.7);const L=lok(x,z),m=L.P(1.8,2.4);const f=kind(m[0],m[1],L.r+Math.PI-.6,k);armSchwung(f,'ar',1.6,.3,3,0);streu(x,z,3.4,6,(a,b)=>{if(Math.hypot(a-x,b-z)>2.7)blumeI(a,b,k%6)})}],
   ['windraedchen',3.6,46,ALLE,(x,z,k)=>{for(let i=0;i<5;i++){const a=i*1.257+k,q=i?1.9:0;llWindrad(scene,x+Math.cos(a)*q,z+Math.sin(a)*q,1.9+(i*7+k)%3*.5,k+i).rotation.y=zumWeg(x,z)+(i-2)*.2;kreis(x+Math.cos(a)*q,z+Math.sin(a)*q,.25)}streu(x,z,3.4,16,(a,b,i)=>i%3?blumeI(a,b,k%6):gras(a,b,.6))}],
   ['gummi',3.4,54,ALLE,(x,z,k)=>{const r=zumWeg(x,z);llGummi(scene,x,z,1.3,r+.3);kreis(x,z,1.9);llLocke(scene,x+2.2,z+1,.9,LLF[k%8],k);streu(x,z,3.2,8,(a,b)=>blumeI(a,b,k%6))}],
   ['liegestift',3.2,38,ALLE,(x,z,k)=>{const a=nr()*3.14,c=Math.cos(a),q=Math.sin(a);llStift(scene,x,z,4.6,.42,LLF[(k*3)%8],{liegt:1,rot:a,kopf:k%2});sperrLinie(x-c*2.2,z+q*2.2,x+c*2.2,z-q*2.2,.4);if(k%3===0){const e=eichM(scene);e.position.set(x,.76,z);leben(e)}streu(x,z,3,12,(u,v,i)=>i%3?blumeI(u,v,k%6):gras(u,v,.6))}],
   ['ballkinder',4.4,50,ALLE,(x,z,k)=>{const L=lok(x,z),a=L.P(-2.6,0),b=L.P(2.6,0),A=kind(a[0],a[1],L.r+Math.PI/2,k+2),B=kind(b[0],b[1],L.r-Math.PI/2,k+7);armSchwung(A,'ar',1.5,.5,2.1,0);armSchwung(B,'ar',1.5,.5,2.1,Math.PI);const g=grp(0,0,0);sph(.34,LLF[k%8],0,0,0,g);sph(.35,0xfaf8f0,0,0,0,g,1,.3,1);bewegt(g,t=>{const u=(1-Math.cos(t*1.05))/2;g.position.set(a[0]+(b[0]-a[0])*(.16+u*.68),1.2+Math.sin(u*Math.PI)*1.3,a[1]+(b[1]-a[1])*(.16+u*.68));g.rotation.z=t*3});streu(x,z,4,14,(u,v,i)=>i%2?gras(u,v,.5):blumeI(u,v,(k+3)%6))}],
   ['lupe',3.4,66,ALLE,(x,z,k)=>{const L=lok(x,z),g=grp(x,0,z);g.rotation.y=L.r;const r=grp(0,3.3,0,g),t=new THREE.Mesh(new THREE.TorusGeometry(1.4,.17,6,20),mat(0xe0b030));t.castShadow=true;r.add(t);glas(2,2,.04,0,0,0,r);cyl(.26,1.7,LLF[(k*3)%8],0,.85,0,g,true);cyl(.17,.4,0x3a3a44,0,1.8,0,g);const p=L.P(0,-2);busch(p[0],p[1],.8);kreis(x,z,.7);const m=L.P(1.2,1.6);const f=kind(m[0],m[1],L.r+2.6,k+1);f.ar.rotation.x=-1.6;streu(x,z,3.2,14,(u,v)=>blumeI(u,v,k%6))}],
   ['farbkasten',4.2,62,ALLE,(x,z,k)=>{const L=lok(x,z),g=grp(x,0,z);g.rotation.y=L.r;box(5,.5,3,0xfaf8f0,0,.25,0,g,true);box(5.1,.2,3.1,0x3a3a44,0,.1,0,g);for(let i=0;i<8;i++){cyl(.5,.12,LLF[i],-1.8+(i%4)*1.2,.54,-.7+(i>3?1.4:0),g)}const p=grp(2.9,.5,.4,g);p.rotation.set(0,.5,1.25);cyl(.14,3.4,LLF[(k*3)%8],0,0,0,p,true);cyl(.17,.4,0xc4c8cc,0,1.85,0,p);cone(.2,.7,0x5a3a22,0,2.35,0,p);sperrKasten(x,z,5.2,3.2,L.r);const m=L.P(-.6,2.5),f=kind(m[0],m[1],L.r+Math.PI,k+4);armSchwung(f,'ar',1.1,.3,2.4,k);streu(x,z,4,9,(u,v)=>{if(Math.hypot(u-x,v-z)>3)blumeI(u,v,k%6)})}],
   ['rast',4.2,48,ALLE,(x,z,k)=>{const L=lok(x,z);tischL(scene,x,z,2.6,1.2,0x9a6a3a,L.r);sperrKasten(x,z,2.7,1.3,L.r);const a=L.P(0,-1.6),b=L.P(0,1.6);llLinealbank(scene,a[0],a[1],L.r,2.8);llLinealbank(scene,b[0],b[1],L.r,2.8);sperrKasten(a[0],a[1],2.9,.9,L.r);sperrKasten(b[0],b[1],2.9,.9,L.r);euFig(a[0],a[1],L.r,heuteO(k+1,{sitzt:1,y:.67}),scene);const c=L.P(.8,-1.6);euFig(c[0],c[1],L.r,heuteO(k+4,{sitzt:1,y:.67,s:1}),scene);llBuch(scene,x,1.06,z,.8,.6,.14,LLF[k%8],L.r+.3);streu(x,z,4,7,(p,q)=>blumeI(p,q,k%6))}],
   ['findling',3.8,42,'WGM',(x,z)=>{findlingS(x,z,1.8+nr()*.9);fels(x+2.6,z+1.2,1.1);streu(x,z,3.6,6,(a,b)=>farn(a,b,1));streu(x,z,3,4,(a,b)=>moos(a,b,1))}],
   ['hainKlein',4,15,ALLE,(x,z)=>{const n=1+Math.floor(nr()*2),g=gebAn(x,z);for(let i=0;i<n;i++){const a=i*2.3+nr(),q=i?2.6:0;gebBaum(x+Math.cos(a)*q,z+Math.sin(a)*q,g,.8+nr()*.45)}streu(x,z,3.6,8,(a,b)=>{if(nr()<.5)busch(a,b,.7+nr()*.4);else farn(a,b,1)})}],
   ['wiese',3.2,11,ALLE,(x,z,k)=>{const f=k%6;streu(x,z,3.6,24,(a,b,i)=>{if(i%4)blumeI(a,b,i%7?f:3);else gras(a,b,.6)})}],
   ['busch',2.2,9,ALLE,(x,z)=>{busch(x,z,.9+nr()*.5,[0x3f8a3a,0x2f7a34,0x4a8a3a][Math.floor(nr()*3)]);streu(x,z,2.2,6,(a,b)=>gras(a,b,.5+nr()*.5))}]];
  const HOCH=['haeuschen','stiftwald','obstwiese','hain','hainKlein'];
  const KURZ={AN:'A',BD:'B',WW:'W',GL:'G',ZS:'Z',FP:'F',MW:'M',RM:'R'};
  let k=0;
  for(const[name,r,ab,gb,fn] of T){zaehl[name]=[];const off=nr()*5;for(let z=TORZ+6+off;z<GRENZE.z1;z+=5)for(let x=GRENZE.x0+4+off;x<GRENZE.x1;x+=5){const xx=x+(nr()-.5)*3.6,zz=z+(nr()-.5)*3.6;if(gb.indexOf(KURZ[gebAn(xx,zz)])<0||zaehl[name].some(q=>Math.hypot(q[0]-xx,q[1]-zz)<ab)||!platz(xx,zz,r)||HOCH.indexOf(name)>=0&&vorOrt(xx,zz,r*.6))continue;fn(xx,zz,k++);belegt.push([xx,zz,r]);zaehl[name].push([xx,zz]);sgMark(xx,zz,r)}}
  window.__fuellen=Object.fromEntries(Object.entries(zaehl).map(e=>[e[0],e[1].length]));
  /* Blumen und Gras an den Wegrändern */
  NETZ.forEach((q,w)=>{for(let i=3;i<q.s.length-3;i+=4){const a=q.s[i-1],b=q.s[i+1],p=q.s[i],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,sd=(i/4+w)%2?1:-1,x=p[0]-(b[1]-a[1])/l*sd*(q.w/2+1),z=p[1]+(b[0]-a[0])/l*sd*(q.w/2+1);
    if(z<TORZ+4||wegAbstand(x,z)<.4||imSee(x,z,1)||ORTE2.some(e=>Math.hypot(e.x-x,e.z-z)<e.r))continue;for(let j=0;j<3;j++){const a2=x+(nr()-.5)*1.3,b2=z+(nr()-.5)*1.3;if(j)blumeI(a2,b2,(w+Math.floor(i/24))%6);else gras(a2,b2,.5)}}});
}
function etappe4(){
  /* ---- Sperr-Raster: Wege, Orte, Eingang, Festplatz, Wasser ---- */
  WEGE.forEach(s=>s.forEach(q=>sgMark(q[0],q[1],4.4)));EXTRAZONEN.forEach(e=>sgMark(e.x,e.z,e.r+3));sgMark(BHF.x,186,18);sgMark(FEST.x,FEST.z,28);for(let z=TORZ-30;z<TORZ+12;z+=2)sgMark(0,z,6);
  WL.forEach((q,k)=>BACHS[k].forEach(p=>sgMark(p[0],p[1],q.w/2+3.2)));for(let x=GRENZE.x0;x<=GRENZE.x1;x+=2)for(let z=GRENZE.z0;z<=GRENZE.z1;z+=2)if(imSee(x,z,3))sgMark(x,z,1);
  /* ---- Ufer: Steine, Farn, Schilf; Fische schwimmen ---- */
  BACHS.forEach((s,k)=>{const w=WL[k].w;s.forEach((q,i)=>{if(i%2||i<2||Math.abs(q[0])>214)return;const a=s[Math.max(0,i-1)],c=s[Math.min(s.length-1,i+1)],tx=c[0]-a[0],tz=c[1]-a[1],l=Math.hypot(tx,tz)||1,nx=-tz/l,nz=tx/l;[-1,1].forEach(sg=>{const x=q[0]+nx*sg*(w/2+1.1),z=q[1]+nz*sg*(w/2+1.1);if(imSee(x,z,.5)||wegAbstand(x,z)<1.5||EXTRAZONEN.some(e=>Math.hypot(x-e.x,z-e.z)<e.r+1))return;if(nr()<.55)inst('sph',x,.18,z,.4+nr()*.3,.25,.35,0x9aa0a6);if(nr()<.35)farn(q[0]+nx*sg*(w/2+1.8),q[1]+nz*sg*(w/2+1.8),1.1);if(nr()<.3){const h=1.4+nr();inst('con',x,h/2,z,.07,h,.07,0x6a9a4a)}})});
    const fs=s.filter(q=>Math.abs(q[0])<205&&q[1]<196);if(fs.length>6){const B=pendel(fs,w>6?1.6:.5);for(let i=0;i<(w>6?6:3);i++){const f=fischK(scene,[0x8aa0a8,0x7a9a8a,0xb8a070][i%3]);f.scale.setScalar(w>6?.5:.36);fahren(f,B,.8+i*.1,i*B.L/6)}}});
  /* ---- Tintensee: Steine, Schilf, Seerosen, Papierschiffe und Enten ---- */
  SEEN.forEach(E=>{for(let i=0;i<60;i++){const a=nr()*6.283,x=E.x+Math.cos(a)*(E.rx+1.6),z=E.z+Math.sin(a)*(E.rz+1.6);if(nassAbst(x,z)<.8||wegAbstand(x,z)<1.5)continue;if(i%3)inst('sph',x,.2,z,.5+nr()*.4,.3,.45,[0x9aa0a6,0x8a8a84,0xa8a49a][i%3]);else{const h=1.5+nr();inst('con',x,h/2,z,.08,h,.08,0x6a9a4a)}}
    for(let i=0;i<9;i++){const a=.5+i*.7,q=.8;seerose(E.x+Math.cos(a)*E.rx*q,E.z+Math.sin(a)*E.rz*q,1.1,i%2===0)}
    for(let i=0;i<6;i++){const g=llPapierschiff(scene,.95+(i%3)*.2,[0xfafaf4,0xfafaf4,0xf7cc2e,0xfafaf4,0xec6aa8,0x8fd0f0][i]);fahren(g,bahn(Array.from({length:30},(_,j)=>{const a=j/30*6.283,r=.34+(i%3)*.16;return[E.x+Math.cos(a)*E.rx*r,E.z+Math.sin(a)*E.rz*r]})),.8+(i%2)*.3,i*9.4)}
    for(let i=0;i<3;i++)streif(ente,bahn(Array.from({length:30},(_,j)=>{const a=-j/30*6.283;return[E.x+2+Math.cos(a)*E.rx*.74,E.z+Math.sin(a)*E.rz*.72]})),.7,i*3,1.3)});
  /* Papierschiffe auf dem Fluss zwischen den Brücken */
  [[0,-.02,[-8,-126],[-14,-103]],[0,0,[-27,-12],[-19,24]],[0,0,[-40,62],[-96,87]],[0,0,[-138,91],[-196,98]]].forEach((q,i)=>{const s=BACHS[0],n=p=>{let b=0,m=1e9;s.forEach((v,j)=>{const d=Math.hypot(v[0]-p[0],v[1]-p[1]);if(d<m){m=d;b=j}});return b},a=n(q[2]),e=n(q[3]),t=s.slice(Math.min(a,e),Math.max(a,e)+1);if(t.length<5)return;const B=pendel(t,1);for(let j=0;j<2;j++){const g=llPapierschiff(scene,.7,[0xfafaf4,LLF[(i*2+j)%8]][j]);fahren(g,B,.9,j*B.L/2)}});
  /* ---- Kleinteile an Haupt- und Rundwegen: Bänke, Laternen, Blumenkübel, Fahnen der Bundesländer, Steine, Büsche ---- */
  (function(){const nahe=(x,z)=>EXTRAZONEN.some(e=>Math.hypot(x-e.x,z-e.z)<e.r+3)||Math.hypot(x-BHF.x,z-184)<20;let n=0;
    NETZ.slice(0,1+RINGE.length).forEach((q,w)=>{for(let i=8;i<q.s.length-8;i+=(w?17:12)){const a=q.s[i-2],b=q.s[i+2],p=q.s[i],tx=b[0]-a[0],tz=b[1]-a[1],l=Math.hypot(tx,tz)||1,sd=n%2?1:-1,x=p[0]-tz/l*sd*(q.w/2+1.6),z=p[1]+tx/l*sd*(q.w/2+1.6);n++;
      if(z<TORZ+5||nahe(x,z)||wegAbstand(x,z)<1||imSee(x,z,2)||!sgFrei2(x,z)||colliders.some(c=>Math.hypot(c.x-x,c.z-z)<c.r+1))continue;const rot=Math.atan2(-tz,tx),f=n%7;
      if(f===0){const r=rot+(sd>0?Math.PI:0);llLinealbank(scene,x,z,r,3.2);sperrKasten(x,z,3.3,.9,r)}else if(f===1)llLaterne(x,z,LLF[n%8]);else if(f===2)kuebel(x,z);else if(f===3)llWimpel(x,z,LLF[(n*3)%8],3.8);else if(f===4){const s=.95,w=gebAn(x,z);if('ANBDWWGL'.indexOf(w)>=0)llKlotz(scene,x,0,z,s,LL_ABC[n%26],LLF[n%8],n);else llWuerfel(scene,x,0,z,s,1+n%6,0xfaf8f0,n);kreis(x,z,.75)}else{busch(x,z,.9);blumeI(x+.9,z+.4,2)}}})})();
  /* ---- Gruppen zwischen den Orten ---- */
  fuellen();
  /* ---- einzelne Bäume in den Lücken, je Gebiet anders ---- */
  let n=0,t=0;while(n<230&&t++<20000){const x=GRENZE.x0+8+nr()*(GRENZE.x1-GRENZE.x0-16),z=TORZ+6+nr()*(GRENZE.z1-TORZ-16);if(!sgFrei(x,z)||wegAbstand(x,z)<3.5||imSee(x,z,4)||!thFrei(x,z,8.5))continue;gebBaum(x,z,gebAn(x,z),.85+nr()*.5);n++}
  /* ---- Außenrand: Bäume und Riesenstifte, dahinter Hügel mit großen Buchstaben (Westen) und Ziffern (Osten) ---- */
  for(let x=-206;x<=206;x+=7+nr()*5)waldBaum(x,GRENZE.z0+3+nr()*5,[0,1,3,4][Math.floor(nr()*4)],1.2+nr()*.4,false);
  let sn=0;for(let z=-300;z<=194;z+=6+nr()*4)[-1,1].forEach(s=>{const x=s*(208-nr()*5);if(imSee(x,z,3)||!sgFrei2(x,z)||wegAbstand(x,z)<=3)return;if(++sn%5===0)llStiftW(x,z,7+nr()*4,.7,LLF[(sn/5)%8|0]);else gebBaum(x,z,gebAn(x,z),1.1+nr()*.5)});
  for(let x=-206;x<=206;x+=6+nr()*4){if(Math.abs(x-BHF.x)<30||imSee(x,197,3)||wegAbstand(x,197)<4)continue;if(++sn%6===0)llStiftW(x,197,7+nr()*4,.7,LLF[(sn/6)%8|0]);else waldBaum(x,196+nr()*3,[2,0,1,0,3][Math.floor(nr()*5)],1.1+nr()*.3,false)}
  const huegelW=(h,nadel)=>{inst('sphT',h[0],-2,h[1],h[2]*.6,h[3],h[4]*.6,0x5f9a46);for(let i=0;i<16;i++){const a=nr()*6.283,q=Math.sqrt(nr())*.8,x=h[0]+Math.cos(a)*q*h[2]*.55,z=h[1]+Math.sin(a)*q*h[4]*.55,y=h[3]*Math.sqrt(Math.max(0,1-q*q))-3,s=1.8+nr()*.8;if(nr()<nadel){inst('cyl',x,y+1.2*s,z,.3*s,2.4*s,.3*s,0x5a3a26);inst('con',x,y+4*s,z,2.4*s,5*s,2.4*s,0x2a5e3a)}else{inst('cyl',x,y+1.5*s,z,.4*s,3*s,.4*s,0x6a4a30);inst('sph',x,y+5*s,z,2.8*s,2.2*s,2.8*s,0x3f8a3a)}}};
  const HG=[[-262,168,62,17,52],[-266,104,52,21,46],[-260,36,50,15,46],[-268,-34,56,22,50],[-262,-104,50,16,44],[-266,-172,58,20,50],[-262,-240,50,15,44],[262,170,60,17,52],[266,98,50,21,46],[262,30,50,15,44],[268,-40,56,22,50],[262,-108,50,16,44],[266,-176,58,20,50],[262,-242,50,15,44],[0,-356,84,16,40],[-74,-346,60,20,36],[80,-348,60,19,36],[-150,-346,64,16,38],[154,-346,64,17,38],[-60,250,66,15,36],[20,256,70,19,38],[96,250,62,14,36],[-134,252,64,18,38],[166,252,64,18,38]];HG.forEach(h=>huegelW(h,.3));
  /* Riesen-Zeichen auf den Hügeln (Kulisse am Horizont) */
  [[0,'A'],[1,'B'],[3,'C'],[5,'D'],[7,'1'],[8,'2'],[10,'3'],[12,'4'],[15,'X'],[14,'Z'],[16,'9'],[19,'S'],[20,'7'],[22,'W'],[23,'5']].forEach((q,i)=>{const h=HG[q[0]],x=h[0],z=h[1];llZeichen(scene,q[1],x-Math.sign(x)*(Math.abs(x)>200?6:0),h[3]-3.4,z+(z>200?-6:z<-300?6:0),17,3.4,LLF[(i*3)%8],Math.abs(x)>200?-Math.sign(x)*Math.PI/2:z>200?Math.PI:0).castShadow=false});
  /* Bücherberge und Würfelberg in den Ecken */
  [[-236,214,0],[238,-296,3],[-236,-296,5]].forEach(b=>{let y=0;for(let i=0;i<5;i++){llBuch(scene,b[0]+(i%2)*3,y,b[1],40-i*4,28-i*3,6.5,LLF[(i*3+b[2])%8],(i%3-1)*.14);y+=6.5}});[[240,214,0,22],[222,232,0,18],[236,222,22,16]].forEach((w,i)=>llWuerfel(scene,w[0],w[2],w[1],w[3],[5,3,6][i],[0xe0453a,0xfaf8f0,0xf7cc2e][i],.4+i*.5,i?0x2a2a2e:0xfaf8f0));
  /* Kulisse im Norden (hinter dem Tor) */
  t=0;n=0;while(n<70&&t++<6000){const x=-190+nr()*380,z=GRENZE.z0+8+nr()*(TORZ-GRENZE.z0-12);if(!sgFrei(x,z)||imSee(x,z,4)||!thFrei(x,z,7)||x<-14&&x>-100&&Math.abs(z-FEST.z-2)<7)continue;waldBaum(x,z,[1,3,0,5][Math.floor(nr()*4)],1,Math.abs(x)<70);n++}
  /* ---- Unterwuchs (locker, nur abseits der Wege) ---- */
  const zuf=(fn,anz,geb)=>{let k=0,tt=0;while(k<anz&&tt++<anz*14){const x=GRENZE.x0+6+nr()*(GRENZE.x1-GRENZE.x0-12),z=TORZ+5+nr()*(GRENZE.z1-TORZ-14);if(!sgFrei(x,z)||wegAbstand(x,z)<1.5||imSee(x,z,1.5))continue;if(geb&&geb.indexOf(gebAn(x,z))<0)continue;fn(x,z);k++}};
  zuf((x,z)=>farn(x,z,1+nr()*.5),170);zuf((x,z)=>gras(x,z,.6+nr()*.5),520);zuf((x,z)=>blumeI(x,z),480);zuf((x,z)=>busch(x,z,.7+nr()*.4),110);}
/* ==================== Etappe 5: Bewegung, Menschen, Tiere, Finale ==================== */
function wandelt(B,v,ph,o,stein){const w=grp(0,0,0);const m=euFig(0,0,Math.PI/2,Object.assign({s:1.25},o),w);
  vmVerschm(m.bl);m.bl.userData.frei=1;vmVerschm(m.br);m.br.userData.frei=1;vmVerschm(m.g);
  w.userData.anim=t=>{const q=Math.sin(t*6+ph)*.7;m.bl.rotation.x=q;m.br.rotation.x=-q};fahren(w,B,v,ph*B.L/6.3);return w}
function etappe5(){
  /* ---- Wolken ---- */
  for(let i=0;i<8;i++){const g=grp(0,48+nr()*10,0);for(let k=0;k<2;k++)sph(1,0xffffff,(k-.5)*4+nr()*2,nr()*1.5,(nr()-.5)*4,g,5+nr()*2,2+nr(),3+nr()*2);const x0=nr()*640,z=-260+nr()*440,v=1.2+nr()*1.4;bewegt(g,t=>{g.position.x=((x0+t*v)%640+640)%640-320;g.position.z=z})}
  /* ---- Vögel am Himmel ---- */
  [[-100,80,30,12,0,.3,0],[90,-60,34,13,2,.28,1],[-60,-120,28,11,4,.33,2],[110,60,26,14,1,.35,3],[0,0,40,15,3,.25,4],[-130,-20,24,10,5,.32,0],[150,-120,30,16,2,.3,2]].forEach(f=>flieger(f[0],f[1],f[2],f[3],f[4],f[5],SV[f[6]][0],SV[f[6]][1]));
  /* ---- Wege für Figuren und Tiere ---- */
  const NS=NETZ.slice(0,1+RINGE.length).map(q=>q.s.filter(p=>p[1]>TORZ+4&&p[1]<GRENZE.z1-8));
  const hw=z0=>NS[0].filter(q=>q[1]<=z0[0]&&q[1]>=z0[1]),rg=(i,a,b)=>NS[i+1].slice(Math.floor(a*NS[i+1].length),Math.floor(b*NS[i+1].length));
  /* Schulkinder mit Ranzen und Erwachsene auf allen Wegen */
  let k=0;NS.forEach((r,i)=>{if(r.length<8)return;const B=pendel(r,i?1.1:1.3);const anz=i===0?8:(r.length>70?3:2);for(let j=0;j<anz;j++){wandelt(B,1.5+((k+j)%3)*.35,j*6.283/anz+i*.7,heuteO(k*3+j,{s:(k+j)%3?1:1.3,ruck:(k+j)%3?LLF[(k*3+j)%8]:null}));k++}});
  /* Bücherwurm Bruno kriecht auf dem Hauptweg nahe dem Eingang */
  (function(){const E=pendel(hw([160,104]),2.2);const w=grp(0,0,0),q=brunoM(w);q.scale.setScalar(.95);w.userData.anim=t=>{if(q.userData.anim)q.userData.anim(t)};fahren(w,E,1.3,E.L*.35)})();
  /* ---- Tiere streifen umher (je Gebiet passend) ---- */
  const ringBei=(x,z)=>{let m=1e9,b=0;RINGE.forEach((r,i)=>r.forEach(p=>{const d=Math.hypot(p[0]-x,p[1]-z);if(d<m){m=d;b=i}}));return b};
  [[hundM,50,150,1.4,1.6,1.1],[p=>katzeM(p,0x3a3a3e),-60,128,1.2,1.3,1.6],[fuchsM,-170,-40,.8,1.6,1.1],[p=>rehM(p,false),-70,-70,.9,1,1.05],[haseM,60,86,.7,1.8,1.3],[gansM,120,-60,1.1,.9,1],[igel,-90,-120,1,.8,1],[eichM,-140,12,1.6,2.2,2.2],[p=>katzeM(p,0xe0a050),150,120,1.2,1.2,1.6],[igel,60,-160,1,.8,1],[hundM,170,-100,1.4,1.7,1],[haseM,-160,-140,.7,1.8,1.3]].forEach((q,i)=>streif(q[0],pendel(rg(ringBei(q[1],q[2]),.1,.8),q[3]),q[4],i*1.7,q[5]));
  /* Papierflieger über dem Land, Heißluftballone mit bunten Streifen */
  [[-50,120,16,11,0,.35],[60,110,18,13,2,.3],[-120,20,20,12,1,.32],[-130,-90,20,14,3,.28],[120,-30,20,13,4,.33],[100,-130,22,12,5,.3],[-70,-160,18,12,2,.34],[150,90,18,14,1,.3],[40,-180,18,12,3,.33],[0,20,22,15,4,.26]].forEach((f,i)=>llFliegt(f[0],f[1],f[2],f[3],f[4],f[5],1.5,[0xfafaf4,0xf7e07a,0xfafaf4,0xa8dcf4,0xfafaf4,0xf6b0cc][i%6]));
  [[-120,60,40,30,0,0],[110,30,50,36,2,1],[20,-120,60,33,4,2],[-40,170,40,38,1,3]].forEach(b=>{const g=grp(0,0,0);sph(5,LLF[b[5]*2],0,0,0,g,1,1.1,1);for(let i=0;i<6;i++){const a=i/6*6.283;sph(1.4,[0xfaf8f0,LLF[b[5]*2+1]][i%2],Math.cos(a)*4.1,0,Math.sin(a)*4.1,g,.9,2.9,.9)}cone(2.6,3.4,LLF[b[5]*2],0,-5.4,0,g).rotation.x=Math.PI;box(2,1.5,2,0x9a6a3a,0,-8.4,0,g);[-1,1].forEach(s=>[-1,1].forEach(q=>box(.06,2.4,.06,0x5a4a3a,s*.9,-6.9,q*.9,g)));mfig(0,0,0,heuteO(b[5]+3,{y:-8.2}),g);vmVerschm(g);bewegt(g,t=>{g.position.set(b[0]+Math.cos(t*.03+b[4])*b[2],b[3]+Math.sin(t*.4+b[4]),b[1]+Math.sin(t*.03+b[4])*b[2]);g.rotation.y=t*.05})});
  /* ---- Schmetterlinge und Bienen ---- */
  [[-40,140,0xf6d030],[50,110,0xf08a2a],[-120,10,0xffffff],[120,80,0xf6d030],[140,-40,0xf08a2a],[100,-130,0xffffff],[-80,-70,0xf6d030],[-140,-104,0xf08a2a],[-20,-90,0xffffff],[60,30,0xf6d030],[170,140,0xf47ab0],[-170,120,0xffffff],[20,-196,0xf6d030],[160,-160,0xf47ab0]].forEach((f,i)=>{falter(f[0],f[1],5,1.5+(i%3)*.4,i*1.7,f[2]);if(i%3===0)falter(f[0]+3,f[1]-2,4,1.9,i+1,0xf47ab0)});
  [[-30,150],[36,136],[-50,-40],[40,-70],[100,40],[-60,-130]].forEach((p,i)=>biene(p[0],p[1],2.5,3.1,i,i%2===1));
  /* ---- Glühwürmchen am Abend (erscheinen beim Finale) ---- */
  (function(){const N=220,pos=new Float32Array(N*3),bas=[];for(let i=0;i<N;i++){const x=(nr()-.5)*120,z=FEST.z-28+nr()*80,y=.6+nr()*6;bas.push([x,y,z,nr()*6,.3+nr()*.5]);pos.set([x,y,z],i*3)}
    const c=document.createElement('canvas');c.width=c.height=32;const cx=c.getContext('2d'),gr=cx.createRadialGradient(16,16,0,16,16,16);gr.addColorStop(0,'rgba(255,255,220,1)');gr.addColorStop(.4,'rgba(230,255,170,.7)');gr.addColorStop(1,'rgba(230,255,170,0)');cx.fillStyle=gr;cx.fillRect(0,0,32,32);
    const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));const pm=new THREE.PointsMaterial({color:0xf0ffd0,size:1.6,map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:0}),pt=new THREE.Points(geo,pm);pt.frustumCulled=false;pt.visible=false;scene.add(pt);
    lebendig.push({o:{userData:{anim:t=>{const a=(typeof abend==='number')?abend:0;pt.visible=a>.05;if(!pt.visible)return;pm.opacity=Math.min(1,a)*(.75+Math.sin(t*3)*.25);for(let i=0;i<N;i++){const b=bas[i];pos[i*3]=b[0]+Math.sin(t*b[4]+b[3])*2.5;pos[i*3+1]=b[1]+Math.sin(t*b[4]*1.7+b[3])*.8;pos[i*3+2]=b[2]+Math.cos(t*b[4]+b[3])*2.5}geo.attributes.position.needsUpdate=true}}},ph:0})})();
}
/* Parade beim Finale: Bücherwurm Bruno, Kinder tragen große Buchstaben und Ziffern, Hund */
function paradeBauen(){const K=p=>{const g=brunoM(p);g.scale.setScalar(1.4);return g},S=(i,ch)=>p=>{const w=grp(0,0,0,p);const m=euFig(0,0,Math.PI/2,heuteO(i,{s:i%3?1.3:1}),w);const f=grp(0,-.85,.1,m.ar);cyl(.04,2,0xe8d8b0,0,.8,0,f);llKarte(f,ch,0,1.7,0,1.2,LLF[i%8],0);m.ar.rotation.x=-.9;f.rotation.x=.9;return w};
  const liste=[[K,1]].concat(['A','B','C','1','2','3'].map((l,i)=>[S(i,l),1]),[[hundM,1.1]],['X','Y','Z','7','8','9'].map((l,i)=>[S(i+6,l),1]));
  liste.forEach((f,i)=>{const o=f[0](scene);o.position.set(-20-i*3.8,0,FEST.z+2);o.scale.multiplyScalar(f[1]);parade.push({o,i})})}
/*@@TEILE-ANFANG@@*/
/*@@TEILE-ENDE@@*/
function bewegteVerschmelzen(){if(typeof ausgang==='object'&&ausgang.fl)ausgang.fl.forEach(f=>{f.userData.frei=1});const snap=()=>{const M=new Map();scene.traverse(o=>{const m=o.material,e=m&&!Array.isArray(m)?m:null;M.set(o,[o.position.x,o.position.y,o.position.z,o.rotation.x,o.rotation.y,o.rotation.z,o.scale.x,o.scale.y,o.scale.z,o.visible?1:0,e&&e.color?e.color.getHex():0,e?e.opacity:1,e&&e.emissive?e.emissive.getHex():0].join(','))});return M};
  const A=snap();[.31,1.73,3.9,6.27,11.3,17.9].forEach(t=>lebendig.forEach(l=>{try{if(l.o.userData.anim)l.o.userData.anim(t+l.ph)}catch(e){}}));
  const B=snap();let n=0;B.forEach((v,o)=>{if(A.has(o)&&A.get(o)!==v&&!o.userData.keep&&!o.userData.anim){o.userData.frei=1;n++}});
  const L=[];scene.traverse(o=>{if(o!==scene&&!o.isMesh&&o.userData&&(o.userData.keep||o.userData.anim||o.userData.frei)){let d=0;for(let a=o;a;a=a.parent)d++;L.push([d,o])}});
  L.sort((a,b)=>b[0]-a[0]).forEach(q=>vmVerschm(q[1]));
  /* kleine bewegte Teile weit weg von der Spielfigur nicht zeichnen (wie FERNLEBEN der Engine) */
  scene.updateMatrixWorld(true);const schon=new Set();lebendig.forEach(l=>{if(l.o&&l.o.isObject3D)schon.add(l.o)});const R=[],bx=new THREE.Box3(),sp=new THREE.Sphere();
  L.forEach(q=>{const o=q[1];for(let a=o.parent;a&&a!==scene;a=a.parent)if(a.userData&&(a.userData.keep||a.userData.anim||a.userData.frei)||schon.has(a))return;if(schon.has(o))return;bx.setFromObject(o);if(bx.isEmpty())return;bx.getBoundingSphere(sp);if(sp.radius>2.5||o.userData.fahrt)return;o.userData.fernR=1;const f={o,x:sp.center.x,z:sp.center.z,fern:true};let ext=o.visible;Object.defineProperty(o,'visible',{configurable:true,get(){return ext&&f.fern},set(v){ext=v}});R.push(f)});
  let ti=0;lebendig.push({o:{userData:{anim:()=>{if(++ti%6)return;const px=spieler.position.x,pz=spieler.position.z,w=(dist>35?60:68);R.forEach(r=>{r.fern=Math.hypot(r.x-px,r.z-pz)<w})}}},ph:0});return [n,R.length]}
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
  let ti=0;lebendig.push({o:{userData:{anim:()=>{if(++ti%5)return;const px=spieler.position.x,pz=spieler.position.z,w=(dist>35?78:88);B.forEach(r=>{const v=Math.hypot(r.x-px,r.z-pz)<(r.kl?Math.min(w,r.r+22):w);if(r.o.visible!==v)r.o.visible=v})}}},ph:0});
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
  l.o={userData:{anim:t=>{g.getWorldPosition(W);const v=Math.hypot(W.x-spieler.position.x,W.z-spieler.position.z)<(dist>35?60:72)+(g.visible?5:0);if(g.visible!==v)g.visible=v;if(v)g.userData.anim(t)}}}});window.__ruhig=n}
/* Dunst: ab 235 ist alles in Dunstfarbe; feste Blöcke dahinter nicht zeichnen (zusätzlich aus, wie fernAusblenden) */
function nebelAusblenden(){const F=[];scene.children.forEach(o=>{if(!o.isMesh||o.isInstancedMesh||o.userData.keep||o.userData.anim||!o.frustumCulled)return;const g=o.geometry;if(!g.boundingSphere)g.computeBoundingSphere();const c=g.boundingSphere.clone().applyMatrix4(o.matrixWorld);if(c.radius>95)return;const f={x:c.center.x,z:c.center.z,r:c.radius,nah:true};let ext=o.visible;Object.defineProperty(o,'visible',{configurable:true,get(){return ext&&f.nah},set(v){ext=v}});F.push(f)});
  let ti=0;lebendig.push({o:{userData:{anim:()=>{if(++ti%5)return;const px=camera.position.x,pz=camera.position.z;F.forEach(f=>{f.nah=Math.hypot(f.x-px,f.z-pz)-f.r<236})}}},ph:0});window.__nebel=F.length}
/* kleine bewegte Dinge (Karren, Boote, Arme, Werkzeuge) weit weg von der Spielfigur nicht zeichnen; sichtbar nur, wenn auch alle anderen Regeln sichtbar sagen (sonst Flackern auf dem iPad, 06.12.) */
function fernAusblenden(){const W=window.__weltTeile||new Set(),leb=new Set(),bx=new THREE.Box3(),sp=new THREE.Sphere(),F=[];lebendig.forEach(l=>{if(l.o&&l.o.isObject3D)leb.add(l.o)});
  scene.updateMatrixWorld(true);scene.children.forEach(o=>{if(!W.has(o)||leb.has(o)||o.isInstancedMesh||o.userData.fernR||(typeof besucher!=='undefined'&&besucher.some(b=>b.g===o))||o.userData.person||o.userData.fahrt||(typeof ausgang==='object'&&ausgang.g===o)||!o.visible)return;bx.setFromObject(o);if(bx.isEmpty())return;bx.getBoundingSphere(sp);if(sp.radius>30||sp.center.y>18)return;const f={o,dx:sp.center.x-o.position.x,dz:sp.center.z-o.position.z,r:sp.radius,fern:true};let ext=o.visible;Object.defineProperty(o,'visible',{configurable:true,get(){return ext&&f.fern},set(v){ext=v}});F.push(f)});
  let ti=0;lebendig.push({o:{userData:{anim:()=>{if(++ti%6)return;const px=spieler.position.x,pz=spieler.position.z,w=(dist>35?56:68);F.forEach(f=>{f.fern=Math.hypot(f.o.position.x+f.dx-px,f.o.position.z+f.dz-pz)-f.r<w})}}},ph:0});window.__fern=F.length}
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
  let ti=0;lebendig.push({o:{userData:{anim:()=>{if(++ti%5)return;const o=mittel?camera:spieler,px=o.position.x,pz=o.position.z;B.forEach(q=>{const n=Math.hypot(q.x-px,q.z-pz)-q.r<(mittel?115:dist>35?30:45);if(q.o.visible!==n)q.o.visible=n})}}},ph:0});window.__kleinZellen=[B.length,alt.length]}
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
gSph.copy(new THREE.SphereGeometry(1,9,6));gCyl.copy(new THREE.CylinderGeometry(1,1,1,8));gCone.copy(new THREE.ConeGeometry(1,1,7));
FARBEN={boden:0x84b858,pfad:0xcdb88c,platz:0xd8c8a0,gehege:0x8fb860};
if(scene.fog){scene.fog.near=70;scene.fog.far=235}
etappe1();
/* Gebiete: ein Fehler in einem Gebiet hält die anderen nicht auf (Meldung in der Konsole) */
['etappeAN','etappeBD','etappeWW','etappeGL','etappeZS','etappeFP','etappeMW','etappeRM','etappe4','etappe5'].forEach(n=>{if(typeof window[n]==='function'){try{window[n]()}catch(e){console.error('Fehler in '+n+':',e)}}});
spotWasser();
instFlush();
kleinteileVereinfachen();
bewegteVerschmelzen();
personenZellen();
kleinZellen();
kleinZellen(1);
window.__weltTeile=new Set(scene.children);
}
