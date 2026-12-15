/* Welt: Römerstadt am Rhein (Kennwort roemer). Fest, gehostet. Enthält nur Daten und Bauanleitungen; die Engine (engine.js) ruft weltBauen() auf. */
/* 17. Welt (begonnen 06.12.2026). Orteliste von der Lehrkraft freigegeben; Entwurf entwuerfe/roemer-karte.py. Eine römische Stadt in Germanien um 200 nach Christus: Flusshafen am Rhein (Süden, Eingang), Forum, Wohnen und Handwerk, Thermen und Freizeit, Wasser, Straßen und Bauen, Land und Grenze (Limes); Ausgang durch den Triumphbogen in der Stadtmauer. */
/* Kindgerecht: keine Gladiatoren, keine Waffen. Soldatinnen und Soldaten tragen nur Helm, Umhang und Schild oder ein Signalhorn. */
/* Schilder: keine Hinweisschilder. Nur Ausgang, Geschafft!, Spielname und Zahlen-Schilder der Rätsel. Orte erkennt man an ihrem Aussehen. */
const SCHILDER=['Ausgang','Geschafft!'];
const WEGMAX=0;
const MASKOTTCHEN='Gans Gisela';
const WELTORT='in der Römerstadt';
const START={x:0,z:140};
const VERTEXFARBEN=true,MERGEZELLE=75,FERNBESUCHER=65,FERNLEBEN=70;
const ZOOMMAX=45;
/* Sammelstücke: 25 mögliche Verstecke der 5 Edelsteine (gesucht und geprüft mit werkzeuge/_verstecke.js, 06.12.2026) */
const SAMMELPOOL=[
  {x:-151,z:112,ort:'Steinbrücke über den Fluss'},
  {x:147,z:-160,ort:'Steinbruch mit Hebekran'},
  {x:-171,z:-168,ort:'Handelstor am Limes'},
  {x:120,z:123,ort:'Werft für Flussboote'},
  {x:-17,z:9,ort:'Jupitertempel'},
  {x:-44,z:-141,ort:'Kräuter- und Gemüsegarten'},
  {x:-138,z:-45,ort:'Gutshof mit Feldern'},
  {x:105,z:-12,ort:'Wagenrennbahn'},
  {x:-56,z:121,ort:'Lagerhallen mit Amphoren'},
  {x:49,z:-168,ort:'Rasthof mit Pferdewechsel'},
  {x:31,z:114,ort:'Tretradkran'},
  {x:-175,z:38,ort:'Töpferei mit Brennofen'},
  {x:-57,z:-54,ort:'Weinberg mit Kelterhaus'},
  {x:-99,z:14,ort:'Mietshaus mit Läden'},
  {x:90,z:63,ort:'Große Thermen'},
  {x:31,z:-106,ort:'Römerstraße mit Meilenstein'},
  {x:151,z:64,ort:'Sportplatz'},
  {x:-181,z:-88,ort:'Limes mit Wachturm'},
  {x:42,z:15,ort:'Rathaus'},
  {x:138,z:-59,ort:'Aquädukt mit Bogenreihe'},
  {x:-43,z:63,ort:'Forum mit Säulenhalle'},
  {x:89,z:-128,ort:'Ziegelei'},
  {x:65,z:-45,ort:'Wasserverteiler mit Brunnen'},
  {x:-120,z:-167,ort:'Legionslager'},
  {x:-124,z:69,ort:'Stadtvilla mit Innenhof'}
];
const BEREICHE={
  eingang:{name:'Flusshafen mit Handelsschiff',x:0,z:136,plaetze:[]}
};
/* 40 Orte in 6 Gebieten (t = Seite des Eingangs: S, N, O, W; geb = Gebiet) */
const EXTRAZONEN=[
  {name:'Lagerhallen mit Amphoren',x:-40,z:126,r:13,t:'S',geb:'Hafen'},{name:'Tretradkran',x:36,z:118,r:11,t:'S',geb:'Hafen'},{name:'Zollstation',x:-84,z:132,r:11,t:'S',geb:'Hafen'},{name:'Fischmarkt am Kai',x:76,z:132,r:12,t:'S',geb:'Hafen'},{name:'Werft für Flussboote',x:132,z:122,r:13,t:'S',geb:'Hafen'},{name:'Steinbrücke über den Fluss',x:-150,z:107,r:12,t:'O',geb:'Hafen'},
  {name:'Forum mit Säulenhalle',x:-25,z:59,r:18,t:'S',geb:'Forum'},{name:'Basilika',x:33,z:61,r:14,t:'S',geb:'Forum'},{name:'Jupitertempel',x:-15,z:17,r:14,t:'O',geb:'Forum'},{name:'Rathaus',x:39,z:27,r:11,t:'S',geb:'Forum'},{name:'Rednerbühne',x:-62,z:63,r:10,t:'S',geb:'Forum'},{name:'Ladenstraße',x:-56,z:29,r:13,t:'S',geb:'Forum'},{name:'Garküche mit Theke',x:66,z:50,r:10,t:'N',geb:'Forum'},{name:'Schule unter der Säulenhalle',x:28,z:-6,r:11,t:'O',geb:'Forum'},
  {name:'Stadtvilla mit Innenhof',x:-112,z:58,r:16,t:'S',geb:'Wohnen'},{name:'Mietshaus mit Läden',x:-90,z:24,r:13,t:'S',geb:'Wohnen'},{name:'Bäckerei mit Eselsmühle',x:-156,z:65,r:12,t:'S',geb:'Wohnen'},{name:'Töpferei mit Brennofen',x:-170,z:30,r:12,t:'W',geb:'Wohnen'},{name:'Glasbläserei',x:-128,z:10,r:11,t:'O',geb:'Wohnen'},{name:'Mosaikwerkstatt',x:-60,z:-4,r:11,t:'N',geb:'Wohnen'},{name:'Tuchfärberei',x:-168,z:-8,r:12,t:'W',geb:'Wohnen'},
  {name:'Große Thermen',x:105,z:54,r:18,t:'S',geb:'Thermen'},{name:'Sportplatz',x:164,z:62,r:14,t:'S',geb:'Thermen'},{name:'Halbrund-Theater',x:156,z:14,r:16,t:'S',geb:'Thermen'},{name:'Wagenrennbahn',x:98,z:4,r:20,t:'S',geb:'Thermen'},{name:'Prachtbrunnen',x:72,z:77,r:10,t:'W',geb:'Thermen'},{name:'Brettspieltische unter Platanen',x:60,z:14,r:10,t:'S',geb:'Thermen'},
  {name:'Aquädukt mit Bogenreihe',x:150,z:-60,r:16,t:'N',geb:'Bauen'},{name:'Wasserverteiler mit Brunnen',x:56,z:-49,r:11,t:'S',geb:'Bauen'},{name:'Römerstraße mit Meilenstein',x:44,z:-104,r:14,t:'S',geb:'Bauen'},{name:'Steinbruch mit Hebekran',x:160,z:-150,r:16,t:'O',geb:'Bauen'},{name:'Ziegelei',x:100,z:-120,r:12,t:'N',geb:'Bauen'},{name:'Rasthof mit Pferdewechsel',x:50,z:-170,r:14,t:'N',geb:'Bauen'},
  {name:'Gutshof mit Feldern',x:-128,z:-62,r:18,t:'N',geb:'Land'},{name:'Weinberg mit Kelterhaus',x:-60,z:-50,r:15,t:'S',geb:'Land'},{name:'Legionslager',x:-110,z:-150,r:20,t:'N',geb:'Land'},{name:'Limes mit Wachturm',x:-177,z:-93,r:13,t:'O',geb:'Land'},{name:'Handelstor am Limes',x:-172,z:-172,r:13,t:'W',geb:'Land'},{name:'Kräuter- und Gemüsegarten',x:-40,z:-130,r:11,t:'S',geb:'Land'}
];
const HAUPTP=[[0,152],[0,136],[-6,118],[4,100],[-4,84],[8,64],[-6,44],[6,24],[-4,4],[8,-18],[-6,-40],[6,-62],[-8,-84],[6,-106],[-4,-128],[8,-150],[-2,-172],[0,-198]];
const RINGE=[[[-6,118],[-28,138],[-60,142],[-92,148],[-120,136],[-150,140],[-176,126],[-184,108]],[[-6,118],[20,134],[50,144],[84,146],[112,140],[146,142],[174,128],[184,108]],[[-120,136],[-130,118],[-138,100],[-132,84],[-130,70]],[[146,142],[150,120],[146,100],[144,84],[140,76]],[[-4,84],[-36,76],[-70,74],[-96,74],[-160,78],[-184,70],[-188,46],[-180,10],[-186,-22],[-170,-36]],[[-130,70],[-142,48],[-140,28],[-150,8],[-148,-16],[-170,-36]],[[-6,44],[-36,40],[-72,46],[-96,44],[-110,32],[-110,12],[-104,-8],[-82,-18],[-56,-20],[-30,-12],[-4,4]],[[-110,32],[-142,48]],[[-4,84],[26,78],[52,74],[84,72],[140,76],[168,80],[186,64],[182,36],[186,4],[178,-20]],[[8,64],[14,46],[30,44],[54,36],[80,40],[96,34],[124,40],[140,40],[158,40],[182,36]],[[6,24],[36,12],[46,-6],[70,-20],[100,-24],[128,-18],[150,-10],[178,-20]],[[8,-18],[32,-30],[76,-42],[104,-52],[126,-70],[150,-84],[176,-90]],[[178,-20],[184,-50],[176,-90],[182,-122],[184,-160],[166,-182],[136,-186],[104,-180],[78,-190],[40,-188],[-2,-172]],[[6,-62],[30,-80],[70,-82],[104,-90],[126,-70]],[[6,-106],[28,-128],[70,-132],[100,-146],[130,-130],[150,-112],[150,-84]],[[70,-132],[78,-158],[104,-180]],[[-6,-40],[-36,-30],[-82,-18]],[[-170,-36],[-186,-60],[-160,-88],[-186,-130],[-178,-150],[-188,-180],[-156,-190],[-124,-182],[-90,-190],[-60,-180],[-30,-188],[-2,-172]],[[-8,-84],[-40,-74],[-90,-90],[-128,-94],[-160,-88]],[[-90,-90],[-70,-112],[-66,-150],[-60,-180]],[[-4,-128],[-22,-110],[-40,-104],[-70,-112]],[[-104,-8],[-112,-30],[-100,-48],[-84,-70],[-90,-90]]];
const STICH=[[[-41.0,140.7],[-40.0,139.1],[-40.0,131.8]],[[32.4,139.1],[32.4,133.6],[36.0,129.3],[36.0,123.0]],[[-83.1,147.5],[-84.0,143.3],[-84.0,136.9]],[[77.0,146.2],[76.0,144.2],[76.0,137.4]],[[131.5,141.8],[132.0,135.1],[132.0,127.8]],[[-136.3,106.3],[-138.0,106.8],[-144.8,106.8]],[[-25.8,78.1],[-25.1,76.6],[-25.1,67.4]],[[33.5,76.7],[33.4,75.3],[33.4,67.7]],[[1.0,14.1],[-1.6,16.9],[-9.2,16.9]],[[39.6,40.4],[39.0,38.6],[39.0,32.2]],[[-60.8,74.3],[-61.7,73.3],[-61.7,67.3]],[[-57.1,43.5],[-56.2,41.8],[-56.2,34.6]],[[65.5,37.4],[66.0,39.5],[66.0,45.5]],[[44.0,-3.6],[39.4,-6.0],[33.0,-6.0]],[[-112.7,75.2],[-111.9,73.9],[-111.9,65.5]],[[-91.7,45.2],[-90.0,37.0],[-90.0,29.9]],[[-156.6,78.1],[-155.6,77.0],[-155.6,70.2]],[[-183.9,28.5],[-182.2,30.0],[-175.4,30.0]],[[-109.8,10.5],[-116.7,10.0],[-123.0,10.0]],[[-59.7,-20.3],[-60.0,-15.3],[-60.0,-8.9]],[[-183.5,-7.4],[-180.2,-8.0],[-173.4,-8.0]],[[103.4,73.0],[104.8,71.8],[104.8,62.6]],[[163.2,80.5],[164.0,75.9],[164.0,68.3]],[[156.5,40.1],[158.2,34.8],[156.0,29.6],[156.0,21.2]],[[97.7,34.1],[99.8,28.6],[98.0,23.0],[98.0,13.0]],[[62.0,72.9],[62.0,76.9],[68.0,76.9]],[[59.6,36.2],[61.9,30.4],[60.0,24.5],[60.0,18.5]],[[146.4,-82.5],[150.0,-75.6],[150.0,-67.2]],[[57.2,-37.0],[55.6,-37.9],[55.6,-44.3]],[[43.4,-81.6],[44.0,-90.1],[44.0,-97.7]],[[185.0,-150.1],[180.3,-148.4],[175.6,-150.0],[167.2,-150.0]],[[102.2,-145.8],[98.6,-139.4],[100.0,-132.2],[100.0,-125.4]],[[48.6,-189.6],[50.0,-183.9],[50.0,-176.3]],[[-128.0,-94.0],[-125.4,-86.7],[-128.0,-79.3],[-128.0,-70.1]],[[-57.0,-24.4],[-56.5,-30.3],[-60.0,-35.2],[-60.0,-43.2]],[[-114.3,-183.6],[-109.5,-177.1],[-110.0,-169.0],[-110.0,-159.0]],[[-161.3,-93.5],[-163.9,-92.6],[-171.2,-92.6]],[[-186.8,-170.4],[-184.9,-172.1],[-177.7,-172.1]],[[-41.8,-104.2],[-43.5,-111.7],[-40.0,-118.7],[-40.0,-125.0]]];
/* Wasser: [Breite, Punkte]: der Fluss (Rhein) quer durch den Süden */
const BAECHE=[[12,[[-200,92],[-170,98],[-140,94],[-110,100],[-80,96],[-50,90],[-20,94],[10,98],[40,94],[70,92],[100,98],[130,100],[160,94],[200,98]]]];
/* Wegenetz: Hauptweg, Rundwege, Stichwege zu den Orten */
const NETZ=[{s:spl(HAUPTP,1.5),w:5}].concat(RINGE.map(r=>({s:spl(r,1.5),w:3.8})),STICH.map(r=>({s:spl(r,1.5),w:3})));
const RASTER=new Map();NETZ.forEach(q=>q.s.forEach(p=>{const k=Math.floor(p[0]/10)+'|'+Math.floor(p[1]/10);if(!RASTER.has(k))RASTER.set(k,[]);RASTER.get(k).push([p[0],p[1],q.w])}));
function wegAbstand(x,z){let m=20;const i=Math.floor(x/10),j=Math.floor(z/10);for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++){const l=RASTER.get((i+a)+'|'+(j+b));if(l)for(const p of l){const d=Math.hypot(p[0]-x,p[1]-z)-p[2]/2;if(d<m)m=d}}return m}
/* Stellen, an denen ein Weg die Linie b kreuzt: [x,z,Wegrichtung x,Wegrichtung z] */
function querungen(b){const r=[];NETZ.forEach(q=>{let bi=-1,wi=0,bd=2.2;b.forEach((p,i)=>{q.s.forEach((w,j)=>{const d=Math.hypot(w[0]-p[0],w[1]-p[1]);if(d<bd){bd=d;bi=i;wi=j}})});if(bi>=0&&!r.some(o=>Math.hypot(o[0]-b[bi][0],o[1]-b[bi][1])<7)){const a=q.s[Math.max(0,wi-3)],c=q.s[Math.min(q.s.length-1,wi+3)];r.push([b[bi][0],b[bi][1],c[0]-a[0],c[1]-a[1]])}});return r}
/* Wasser: Hafenbecken am Südufer und kleiner Weiher im Norden als Ellipsen; der Fluss als Band */
const HAF={x:96,z:105,rx:22,rz:15},WEI={x:-30,z:-86,rx:9,rz:6},SEE=WEI;
const WL=BAECHE.map(b=>({w:b[0],s:spl(b[1],2)}));
const RASTW=new Map();WL.forEach(q=>q.s.forEach(p=>{const k=Math.floor(p[0]/10)+'|'+Math.floor(p[1]/10);if(!RASTW.has(k))RASTW.set(k,[]);RASTW.get(k).push([p[0],p[1],q.w/2])}));
/* Abstand zum Ufer des nächsten Wasserbands (negativ = im Wasser) */
function nassAbst(x,z){let m=30;const i=Math.floor(x/10),j=Math.floor(z/10);for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++){const l=RASTW.get((i+a)+'|'+(j+b));if(l)for(const p of l){const d=Math.hypot(p[0]-x,p[1]-z)-p[2];if(d<m)m=d}}return m}
function imEll(E,x,z,r){r=r||0;const a=(x-E.x)/(E.rx+r),b=(z-E.z)/(E.rz+r);return a*a+b*b<1}
/* im Wasser (mit Rand rand): Hafenbecken, Weiher oder Fluss */
function imSee(x,z,rand){rand=rand||0;return imEll(WEI,x,z,rand)||imEll(HAF,x,z,rand)||nassAbst(x,z)<rand}
/* Fluss für die kleine Karte */
const KARTENFLUSS={pts:spl(BAECHE[0][1],2.4),w:12};
const GRENZE={x0:-190,x1:190,z0:-258,z1:152};
const TORZ=-198, FEST={x:0,z:-222};const WEGBOGEN=0;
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
function instFlush(){const G={sph:gSphL,sphT:gSphT,blm:gSphXL,con:gConL,cyl:gCylL,box:gBoxI},M=new THREE.Matrix4(),Q=new THREE.Quaternion(),P=new THREE.Vector3(),S=new THREE.Vector3(),E=new THREE.Euler(),C=new THREE.Color(),CH=80,gr={},bl=[];
  /* je Größe eigene Blöcke: kleine Pflanzen werden nur in der Nähe gezeichnet (01.12.2026) */
  for(const k in IR)IR[k].forEach(a=>{const m=Math.max(a[3],a[4],a[5]),c=m<.7?0:(m<1.15?1:2),key=k+'|'+c+'|'+Math.floor((a[0]+260)/CH)+'|'+Math.floor((a[2]+320)/CH);(gr[key]=gr[key]||{k,c,l:[]}).l.push(a)});
  for(const key in gr){const q=gr[key],l=q.l;let x0=1e9,x1=-1e9,y1=0,z0=1e9,z1=-1e9,ms=0;l.forEach(a=>{x0=Math.min(x0,a[0]);x1=Math.max(x1,a[0]);z0=Math.min(z0,a[2]);z1=Math.max(z1,a[2]);y1=Math.max(y1,a[1]+a[4]);ms=Math.max(ms,a[3],a[4],a[5])});
    const geo=G[q.k].clone(),im=new THREE.InstancedMesh(geo,new THREE.MeshLambertMaterial({color:0xffffff}),l.length);geo.boundingSphere=new THREE.Sphere(new THREE.Vector3((x0+x1)/2,y1/2,(z0+z1)/2),Math.hypot(x1-x0,z1-z0,y1)/2+ms*1.6+2);
    bl.push({im,x:geo.boundingSphere.center.x,z:geo.boundingSphere.center.z,r:geo.boundingSphere.radius,weit:[62,95,165][q.c]});im.frustumCulled=true;if(q.k==='sphT')im.castShadow=true;
    l.forEach((a,i)=>{P.set(a[0],a[1],a[2]);S.set(a[3],a[4],a[5]);Q.setFromEuler(E.set(0,a[7],0));M.compose(P,Q,S);im.setMatrixAt(i,M);im.setColorAt(i,C.set(a[6]))});im.instanceMatrix.needsUpdate=true;im.instanceColor.needsUpdate=true;scene.add(im)}
  lebendig.push({o:{userData:{anim:t=>{const cx=camera.position.x,cz=camera.position.z;bl.forEach(c=>{const v=Math.hypot(c.x-cx,c.z-cz)-c.r<c.weit;if(c.im.visible!==v)c.im.visible=v})}}},ph:0})}
const VMAT2=new THREE.MeshLambertMaterial({vertexColors:true});
let GLAS;
function glas(w,h,d,x,y,z,par){GLAS=GLAS||new THREE.MeshLambertMaterial({color:0xcfeaf5,transparent:true,opacity:.28,depthWrite:false});const m=new THREE.Mesh(gBox,GLAS);m.position.set(x,y,z);m.scale.set(w,h,d);(par||scene).add(m);return m}
function giebel(g,w,d,y0,dachf,wandf,a){a=a||.62;const h=d/2*Math.tan(a),l=d/2/Math.cos(a)+.35;[-1,1].forEach(s=>{const r=box(w+.7,.22,l,dachf,0,y0+h/2,s*d/4,g,true);r.rotation.x=s*a});box(w,h*.5,d*.5,wandf,0,y0+h*.25,0,g);box(w+.7,.2,.45,dachf,0,y0+h+.02,0,g)}
function stall(x,z,w,d,hh,wand,dach,rot,text){const g=grp(x,0,z);box(w,hh,d,wand,0,hh/2,0,g,true);giebel(g,w,d,hh,dach,wand);
  box(w*.3,hh*.62,.14,0x7a5230,0,hh*.31,d/2+.05,g);if(w>=8)[-1,1].forEach(s=>box(w*.34,.1,.16,0xf6f2e6,0,hh*.31,d/2+.1,g).rotation.z=s*.8);else[-1,1].forEach(s=>{box(.9,.8,.1,0xffffff,s*w*.34,hh*.5,d/2+.05,g);box(.75,.65,.12,0xcfeaf5,s*w*.34,hh*.5,d/2+.07,g)});
  if(text)schild(text,0,Math.min(hh*.85,hh-.7),d/2+.1,w>=8?5:Math.min(w*.45,4),.8,40,'#fff8e6',0,g);g.rotation.y=rot||0;sperrKasten(x,z,w,d,rot||0);return g}
function gehege(b,r,boden,luecke,n){scheibe(b.x,b.z,r,boden,.12);zaun(b.x,b.z,r,n||70,luecke)}
function zugang(b,pz,ex){pfad(b.x,b.z,ex!=null?ex:b.x,pz,3.5)}
function stroh(x,z,rot,par,y,hell){const o=box(1.7,1,1,hell?0xe8c850:0xd8b440,x,y||.5,z,par||scene,true);o.rotation.y=rot||0;box(1.74,1.04,.12,0x6a4a2a,x,y||.5,z,par||scene).rotation.y=rot||0;return o}
function ballen(x,z,rot){const c=cyl(.7,1.1,0xe8c850,x,.55,z,scene,true);c.rotation.z=Math.PI/2;c.rotation.y=rot||0;kreis(x,z,.9)}
function bank(x,z,rot){const g=grp(x,0,z);box(2.4,.15,.8,0x9a5a30,0,.7,0,g,true);box(2.4,.7,.1,0x9a5a30,0,1.1,-.35,g);box(.12,.7,.7,0x6a4220,-1,.35,0,g);box(.12,.7,.7,0x6a4220,1,.35,0,g);g.rotation.y=rot||0;kreis(x,z,1.2);return g}
function laterne(x,z){const g=grp(x,0,z);cyl(.08,3.4,0x3a4a56,0,1.7,0,g,true);const l=new THREE.Mesh(gSph,new THREE.MeshBasicMaterial({color:0xfff0b8}));l.position.y=3.5;l.scale.setScalar(.35);g.add(l);kreis(x,z,.3)}
function kuebel(x,z){const g=grp(x,0,z);cyl(.6,.7,0x9a5a30,0,.35,0,g,true);cyl(.5,.1,0x4a3220,0,.72,0,g);if(!WINTER){const f=[0xe0605a,0xffd45e,0xf59e3f,0xffffff,0xb06ae0];for(let i=0;i<6;i++)blume(x-.3+(i%3)*.3,z-.2+Math.floor(i/3)*.4,f[i%5])}kreis(x,z,.7)}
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
function bachBauen(s,w,br){wegBand(s,w+1.4,0xb9a577,.056);wegBand(s,w,WASSER,.082);wegBand(s,w*.5,0x6ec0ea,.088);const r=w/2+.15;
  for(let i=0;i<s.length-1;i++){if(br.some(q=>Math.hypot(s[i][0]-q[0],s[i][1]-q[1])<3.9||Math.hypot(s[i+1][0]-q[0],s[i+1][1]-q[1])<3.9))continue;sperrLinie(s[i][0],s[i][1],s[i+1][0],s[i+1][1],r)}}
/* Bahn (geschlossen): hin auf der einen Seite der Linie s, zurück auf der anderen, Wendebögen an den Enden; at(u) liefert [x,z,dx,dz] */
function pendel(s,o){const n=s.length,nr=i=>{const a=s[Math.max(0,i-1)],b=s[Math.min(n-1,i+1)];let tx=b[0]-a[0],tz=b[1]-a[1];const l=Math.hypot(tx,tz)||1;return[-tz/l,tx/l,tx/l,tz/l]};
  const P=[];for(let i=0;i<n;i++){const q=nr(i);P.push([s[i][0]+q[0]*o,s[i][1]+q[1]*o])}
  let q=nr(n-1);for(let k=1;k<12;k++){const a=k/12*Math.PI;P.push([s[n-1][0]+q[0]*o*Math.cos(a)+q[2]*o*Math.sin(a),s[n-1][1]+q[1]*o*Math.cos(a)+q[3]*o*Math.sin(a)])}
  for(let i=n-1;i>=0;i--){const m=nr(i);P.push([s[i][0]-m[0]*o,s[i][1]-m[1]*o])}
  q=nr(0);for(let k=1;k<12;k++){const a=k/12*Math.PI;P.push([s[0][0]-q[0]*o*Math.cos(a)-q[2]*o*Math.sin(a),s[0][1]-q[1]*o*Math.cos(a)-q[3]*o*Math.sin(a)])}
  return bahn(P)}
function bahn(P){if(!P||P.length<2)return{L:1,at:()=>[0,0,1,0]};const C=[0];for(let i=1;i<=P.length;i++){const a=P[i-1],b=P[i%P.length];C.push(C[i-1]+Math.hypot(b[0]-a[0],b[1]-a[1]))}const L=C[P.length];
  return{L,at:u=>{if(!isFinite(u))u=0;u=((u%L)+L)%L;if(!(u<L))u=0;let lo=0,hi=P.length;while(hi-lo>1){const m=(lo+hi)>>1;if(C[m]<=u)lo=m;else hi=m}const a=P[lo],b=P[(lo+1)%P.length],f=(u-C[lo])/((C[lo+1]-C[lo])||1);return[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,b[0]-a[0],b[1]-a[1]]}}}
/* Fahrzeug g (schaut nach +x) fährt auf Bahn B mit Geschwindigkeit v; wird weit weg ausgeblendet */
function fahren(g,B,v,ph){g.userData.keep=1;g.userData.fahrt=1;if(!B||!(B.L>1)){g.visible=false;return}lebendig.push({o:{userData:{anim:t=>{const p=B.at(t*v+ph);if(!p||p[0]!==p[0])return;g.position.set(p[0],0,p[1]);g.rotation.y=Math.atan2(-p[3],p[2]);const sicht=Math.hypot(p[0]-spieler.position.x,p[1]-spieler.position.z)<(dist>35?92:100);if(g.visible!==sicht)g.visible=sicht;if(sicht&&g.userData.anim)g.userData.anim(t)}}},ph:0})}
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
/* ==================== Allgemeine Hilfen (aus der Märchenwelt) ==================== */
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
function gebAn(x,z){let m=1e9,g='Hafen';EXTRAZONEN.forEach(e=>{const d=Math.hypot(e.x-x,e.z-z)-e.r;if(d<m){m=d;g=e.geb}});return g}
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
  else if(o.hut==='muetze'){sph(.54,hf||0xf2f0e6,0,.25,0,m.kopf,1,.7,1)}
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
function tischL(par,x,z,w,d,col,rot){const g=grp(x,0,z,par);g.rotation.y=rot||0;box(w,.12,d,col||0x9a6a3a,0,.95,0,g,true);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>box(.12,.95,.12,0x6a4220,p[0]*(w/2-.15),.47,p[1]*(d/2-.15),g));return g}
function hocker(par,x,z,h){const g=grp(x,0,z,par);cyl(.32,.1,0x9a6a3a,0,h||.6,0,g,true);[0,2.1,4.2].forEach(a=>cyl(.04,h||.6,0x6a4220,Math.cos(a)*.22,(h||.6)/2,Math.sin(a)*.22,g));return g}
/* Laterne in Märchenform (schwarz mit Glaskasten) */
function mlaterne(x,z){const g=grp(x,0,z);cyl(.1,3.2,0x2a2a2e,0,1.6,0,g,true);box(.5,.6,.5,0x2a2a2e,0,3.4,0,g);const l=new THREE.Mesh(gBox,new THREE.MeshBasicMaterial({color:0xfff0b8}));l.scale.set(.38,.48,.38);l.position.y=3.4;g.add(l);cone(.42,.4,0x2a2a2e,0,3.9,0,g);kreis(x,z,.3);return g}
/* Holzbank (Welt) */
function mbank(x,z,rot,col){const g=grp(x,0,z);g.rotation.y=rot||0;box(2.4,.15,.7,col||0x9a5a30,0,.6,0,g,true);box(2.4,.6,.1,col||0x9a5a30,0,1,-.3,g);[-1,1].forEach(s=>box(.14,.6,.6,0x6a4220,s,.3,0,g));sperrKasten(x,z,2.4,.8,rot||0);return g}
/* Bäume der Märchenwelt (instanziert) */
function zaunL(cx,cz,r,n,ga,gw,farbe){farbe=farbe||0x7a5a3a;const D=Math.asin(Math.min(.9,gw/2/r)),A=Math.PI*2-2*D,g=grp(cx,0,cz);let pa=null;
  for(let i=0;i<=n;i++){const a=ga+D+A*i/n,x=Math.cos(a)*r,z=Math.sin(a)*r;box(.2,1.3,.2,farbe,x,.65,z,g);if(pa)sperrLinie(cx+pa[0],cz+pa[1],cx+x,cz+z,.15);pa=[x,z]}
  [1.05,.55].forEach(h=>{const t=new THREE.Mesh(new THREE.TorusGeometry(r,.07,5,Math.max(24,n),A),mat(farbe));t.rotation.z=ga+D;t.rotation.x=Math.PI/2;t.position.y=h;g.add(t)})}
function gehegeL(b,r,boden,gw){scheibe(b.x,b.z,r,boden,.1);zaunL(b.x,b.z,r,Math.round(r*3.2),b.gap,gw||3.4)}
/* Wasserkante: Hindernis ringsum, optional Lücke (Steg) bei Winkel ga mit Breite gw */
function wRing(cx,cz,r,ga,gw){const n=Math.max(18,Math.round(r*2.4)),D=ga==null?0:Math.asin(Math.min(.9,gw/2/r)),A=Math.PI*2-2*D;let pa=null;for(let i=0;i<=n;i++){const a=(ga||0)+D+A*i/n,x=cx+Math.cos(a)*r,z=cz+Math.sin(a)*r;if(pa)sperrLinie(pa[0],pa[1],x,z,.2);pa=[x,z]}}
function teichBau(cx,cz,r,farbe,ga,gw){wasserRund(cx,cz,r,farbe||WASSER);wasserRund(cx-r*.1,cz+r*.08,r*.62,0x6ec0ea,.02);wRing(cx,cz,r+.5,ga,gw);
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
function fels(x,z,r){const g=felsen(x,z,r);if(r>=.5&&r<.9)kreis(x,z,r*.95);if(r>.6)inst('sph',x,r*.78,z,r*.9,r*.28,r*.8,0x5f9a3a);return g}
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
function vogelM(par,f,bf,s){const g=grp(0,0,0,par);sph(.15,f,0,.2,0,g,1.3,1,.9);sph(.11,bf,.07,.15,0,g,1.1,.8,.8);sph(.09,f,.18,.32,0,g);cone(.025,.07,0xe8a030,.27,.32,0,g).rotation.z=-Math.PI/2;[-1,1].forEach(z=>sph(.018,0x111111,.23,.35,z*.05,g));box(.22,.03,.08,f,-.26,.22,0,g).rotation.z=.4;cyl(.012,.12,0x5a4a3a,0,.06,.04,g);cyl(.012,.12,0x5a4a3a,0,.06,-.04,g);g.scale.setScalar(s||1);return g}
const SV=[[0x4a88c8,0xf2d030],[0xd8602a,0xf4ecd8],[0x6a5038,0xd8c8a8],[0x2a2a2a,0x3a3a3a],[0xd8c030,0xf6f0d0],[0x2a9ad8,0xe07a30]];
function sitz(x,y,z,ry,k,s){const v=vogelM(scene,SV[k][0],SV[k][1],s||1.5);v.position.set(x,y,z);v.rotation.y=ry;return v}
function flieger(cx,cz,r,y,ph,sp,f1,f2){const g=grp(0,y,0);sph(.12,f1,0,0,0,g,1.6,.7,.7);box(.14,.05,.1,f2,.17,0,0,g);const fl=[-1,1].map(s=>box(.5,.03,.18,f1,0,.02,s*.25,g));g.scale.setScalar(1.6);
  g.userData.anim=t=>{const a=t*sp+ph,x=cx+Math.cos(a)*r,z=cz+Math.sin(a)*r*.8,vx=-Math.sin(a)*r,vz=Math.cos(a)*r*.8;g.position.set(x,y+Math.sin(t*.8+ph)*1.8,z);g.rotation.y=Math.atan2(-vz,vx);fl[0].rotation.x=Math.sin(t*16)*.7;fl[1].rotation.x=-Math.sin(t*16)*.7};leben(g,ph);return vm(g,fl[0],fl[1])}
function fischK(par,f){f=f||0x8aa0a8;const g=grp(0,0,0,par);sph(.4,f,0,0,0,g,1.5,.55,.5);sph(.2,0xe8eef0,.05,-.12,0,g,1.7,.35,.6);cone(.28,.5,0xa8b8bc,-.75,0,0,g).rotation.z=Math.PI/2;box(.3,.22,.04,f,0,.28,0,g);sph(.05,0x111111,.45,.1,.2,g);sph(.05,0x111111,.45,.1,-.2,g);return vm(g)}
function schwarm(geo,farbe,n,fn){const im=new THREE.InstancedMesh(geo,new THREE.MeshLambertMaterial({color:farbe}),n);im.frustumCulled=false;scene.add(im);const M=new THREE.Matrix4(),Q=new THREE.Quaternion(),P=new THREE.Vector3(),S=new THREE.Vector3(),E=new THREE.Euler();
  lebendig.push({o:{userData:{anim:t=>{if(Math.hypot(camera.position.x-im.userData.cx,camera.position.z-im.userData.cz)>130){im.visible=false;return}im.visible=true;for(let i=0;i<n;i++){const a=fn(i,t);P.set(a[0],a[1],a[2]);S.set(a[3],a[4],a[5]);Q.setFromEuler(E.set(0,a[6]||0,0));M.compose(P,Q,S);im.setMatrixAt(i,M)}im.instanceMatrix.needsUpdate=true}}},ph:0});const a0=fn(0,0);im.userData.cx=a0[0];im.userData.cz=a0[2];return im}
const hundM=automerge(function(par){return vier(par,{f:0x8a5a32,w:0xf6f2ea,d:0x3a2a20,sc:0xe8d8c0,h:.72,bl:.65,bh:.3,bw:.24,lr:.07,bauch:1,na:.45,nl:.3,nr:.14,hr:.22,hl:1.4,ht:.3,oh:1.2,ef:0x5a3a22,tr:.1,tl:2.6,tw:7})});
const dk=(c,f)=>new THREE.Color(c).multiplyScalar(f).getHex();
function wp(x,z,rot,jk,hs,hr,st,ruck,s,kr){const m=kindL({jacke:jk,hose:hs,haut:0xe8b98f,haar:hr,stil:st||'kurz',rucksack:ruck||null},scene);m.g.position.set(x,0,z);m.g.rotation.y=rot||0;m.g.scale.setScalar(s||1.25);if(kr!==0)kreis(x,z,.5);return m}
function huegel(cx,cz,rx,ry,rz,col){const g=sph(1,col,cx,0,cz,scene,rx,ry,rz);g.castShadow=true;kreis(cx,cz,Math.min(rx,rz)*.95);return g}
function loch(cx,cz,rx,ry,rz,dx,dy,r){const k=1-(dx/rx)*(dx/rx)-(dy/ry)*(dy/ry),dz=rz*Math.sqrt(Math.max(.05,k)),x=cx+dx,z=cz+dz;sph(r*1.35,0x8a6a42,x,dy,z-.12,scene,1.1,1.05,.35);sph(r,0x16100a,x,dy,z+.02,scene,1.1,.95,.5)}
function astBis(){}
function busch(x,z,s,k){s=s||1;inst('sph',x,.55*s,z,.9*s,.7*s,.9*s,k||0x3f8a3a);inst('sph',x+.5*s,.6*s,z+.3*s,.6*s,.5*s,.6*s,0x56a04a);kreis(x,z,.8*s)}
/* ---------- Wasser-Hilfen ---------- */
function seerose(x,z,s,blume){s=s||1;inst('sph',x,.22,z,.55*s,.03,.55*s,0x3f9a46,nr()*6);inst('sph',x+.42*s,.215,z+.1*s,.3*s,.03,.3*s,0x4aa84e);if(blume)inst('sph',x,.3,z,.17*s,.12*s,.17*s,[0xf8a8c8,0xffffff,0xf8c8d8][Math.floor(nr()*3)])}
function schilfAm(cx,cz,r,a0,a1,n){for(let i=0;i<n;i++){const a=a0+(a1-a0)*nr(),rr=r+.2+nr()*.9,h=1.5+nr()*1.1,x=cx+Math.cos(a)*rr,z=cz+Math.sin(a)*rr;inst('cyl',x,h/2,z,.04,h,.04,0x8a9a4a);if(i%2)inst('con',x,h,z,.09,.38,.09,0x6a3a22);else inst('con',x,h*.9,z,.05,h*.55,.05,0x7aa84a)}}
function schwimm(g,cx,cz,rx,rz,v,ph,y){g.userData.keep=1;lebendig.push({o:{userData:{anim:t=>{const a=t*v+ph,x=cx+Math.cos(a)*rx,z=cz+Math.sin(a)*rz,vx=-Math.sin(a)*rx,vz=Math.cos(a)*rz;g.position.set(x,y,z);g.rotation.y=Math.atan2(-vz,vx)}}},ph:0})}
function feuer(x,z,s){s=s||1;const f=grp(x,.2,z);[0,1.2,2.4].forEach(a=>cyl(.12*s,1.5*s,0x4a3220,0,.1,0,f).rotation.set(Math.PI/2,0,a));for(let i=0;i<9;i++){const a=i/9*6.283;sph(.3*s,0x8a8f96,x+Math.cos(a)*1.2*s,.2,z+Math.sin(a)*1.2*s,scene,1.2,.8,1)}kreis(x,z,1.4*s);
  const FL=[[0xff5a1a,.5,1.4,0,0],[0xff9a2a,.38,1.05,.25,.1],[0xffd040,.26,.8,-.2,.12]].map(p=>{const m=new THREE.Mesh(gCone,new THREE.MeshBasicMaterial({color:p[0]}));m.scale.set(p[1]*s,p[2]*s,p[1]*s);m.position.set(p[3]*s,p[2]*s/2,p[4]*s);f.add(m);return{m,h:p[2]*s,w:p[1]*s}});
  f.userData.keep=1;lebendig.push({o:{userData:{anim:t=>{FL.forEach((q,i)=>{const k=1+Math.sin(t*9+i*2)*.16+Math.sin(t*15+i)*.08;q.m.scale.set(q.w*(2-k),q.h*k,q.w*(2-k));q.m.position.y=q.h*k/2})}}},ph:0});rauch(scene,x+.2,1.8*s,z);return f}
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
function fass(x,z,col,par){const g=grp(x,0,z,par);cyl(.42,1.1,col||0x2a6fd0,0,.55,0,g,true);[.2,.9].forEach(y=>cyl(.44,.06,0x2a2a2a,0,y,0,g));if(!par)kreis(x,z,.45);return g}
function fahne(x,z,col,par,h){h=h||3.2;const g=grp(x,0,z,par);cyl(.05,h,0xd8d8d8,0,h/2,0,g,true);const f=box(.06,.7,1.1,col,0,h-.4,.55,g);g.userData.keep=1;bewegt(f,t=>{f.rotation.y=Math.sin(t*2.4+x)*.35});if(!par)kreis(x,z,.15);return g}
/* ==================== Römische Bausteine (für alle Gebiete) ==================== */
const R_WEISS=0xf2ece0,R_PUTZ=0xeadcc0,R_OCKER=0xe2c48a,R_ROT=0xb8442e,R_ZIEGEL=0xc0583a,R_STEIN=0xcfc6b4,R_GRAU=0x9a948a,R_HOLZ=0x8a5a32,R_MARMOR=0xf4f0e8,R_GOLD=0xd8b040,R_PURPUR=0x7a2a5a,R_BRONZE=0xb08a4a,R_TON=0xc0703a;
const TUNIKA=[0xd8c8a0,0xb8442e,0x3a6aa8,0x6a8a3a,0xe0a030,0x8a5a9a,0xf2ece0,0xc86a3a];
/* Kleidung einer römischen Figur: k = Nummer (Farbe, Haut, Haar). o.frau (lange Tunika), o.toga (weißer Umhang), o.stola (Farbe Schultertuch), o.soldat (Helm mit Busch, roter Umhang, Brustpanzer, keine Waffen), o.kranz (Lorbeerkranz), o.tuch (Kopftuch-Farbe), o.kind (klein), dazu alle Angaben von mfig (sitzt, arme, korb, schuerze, bart ...) */
function roemO(k,o){o=o||{};const haut=[0xe8b98f,0xd8a070,0xc08050,0xf0c8a0,0x9a6a40][k%5];return Object.assign({j:TUNIKA[k%8],h:haut,haut:haut,hr:[0x2a1d14,0x6b4626,0x1b1410,0xb5651d,0x8a8a8a][k%5],st:o.frau?['zoepfe','pferd','kurz'][k%3]:'kurz',s:o.kind?1.0:1.3},o)}
/* Römische Figur (Mensch). Liefert dasselbe wie mfig: {g, kopf, al, ar, bl, br}. Hindernis setzt die Figur NICHT selbst (rfig/R.k oder kreis benutzen). */
function roemer(x,z,rot,k,o,par){o=roemO(k,o);const m=mfig(x,z,rot,Object.assign({},o,{rock:null}),par),g=m.g;
  if(o.frau)cone(.64,1.25,o.j,0,.62,0,g);else cone(.56,.55,o.j,0,.98,0,g);
  if(o.toga){const t=box(.34,1.3,.52,0xf6f2ea,.06,1.32,.03,g);t.rotation.z=.55;sph(.3,0xf6f2ea,-.3,1.7,0,g,1,.7,1);cone(.6,.7,0xf6f2ea,0,.9,0,g)}
  if(o.stola)sph(.46,o.stola,0,1.55,-.1,g,1.2,.9,.8);
  if(o.soldat){sph(.56,0xb89a5a,0,.16,0,m.kopf,1,.72,1);box(.1,.34,.74,0xc8302a,0,.62,0,m.kopf);box(.84,1.1,.1,0xb8302a,0,1.2,-.3,g);box(.8,.42,.62,0xa8987a,0,1.38,0,g)}
  if(o.kranz){const t=new THREE.Mesh(new THREE.TorusGeometry(.5,.07,5,14),mat(0x4a8a3a));t.rotation.x=Math.PI/2;t.position.y=.2;m.kopf.add(t)}
  if(o.tuch)sph(.57,o.tuch,0,.12,-.06,m.kopf,1,.86,1);
  return m}
/* Figur in einem Ort (lokale Koordinaten von rahmen) mit Hindernis */
function rroem(R,lx,lz,rot,k,o){const m=roemer(lx,lz,rot,k,o,R.g);if(!(o&&o.y))R.k(lx,lz,.5*((o&&o.s)||((o&&o.kind)?1:1.3)));return m}
/* Amphore (Tonkrug mit zwei Henkeln); ohne par mit Hindernis */
function amphore(x,z,par,s,col){s=s||1;col=col||R_TON;const g=grp(x,0,z,par);g.scale.setScalar(s);sph(.32,col,0,.62,0,g,1,1.45,1);cone(.17,.36,col,0,.16,0,g).rotation.x=Math.PI;cyl(.1,.34,col,0,1.15,0,g);cyl(.14,.06,col,0,1.32,0,g);[-1,1].forEach(q=>{const h=box(.05,.36,.05,col,q*.17,1.08,0,g);h.rotation.z=q*.45});if(!par)kreis(x,z,.4*s);return g}
/* liegende Amphoren-Reihe (z. B. auf Schiff oder Karren) */
function amphorenReihe(par,x,y,z,n,rot){const g=grp(x,y,z,par);g.rotation.y=rot||0;for(let i=0;i<n;i++){const a=amphore(0,0,g,.8);a.position.set((i-(n-1)/2)*.55,.32,0);a.rotation.z=Math.PI/2}return g}
/* Säule mit Fuß und Kapitell (Höhe h, Radius r) */
function saeule(par,x,z,h,r,col){r=r||.4;col=col||R_MARMOR;const g=grp(x,0,z,par);box(r*2.6,.3,r*2.6,col,0,.15,0,g,true);cyl(r,h-.7,col,0,.3+(h-.7)/2,0,g,true);cyl(r*1.18,.16,col,0,h-.34,0,g);box(r*2.7,.26,r*2.7,col,0,h-.13,0,g);return g}
/* Säulenreihe von (x1,z1) nach (x2,z2) mit n Säulen und Gebälk obendrauf */
function saeulenreihe(par,x1,z1,x2,z2,n,h,r,col){col=col||R_MARMOR;for(let i=0;i<n;i++){const t=n>1?i/(n-1):0;saeule(par,x1+(x2-x1)*t,z1+(z2-z1)*t,h,r,col)}const L=Math.hypot(x2-x1,z2-z1)+r*3,b=box(L,.55,r*3,col,(x1+x2)/2,h+.27,(z1+z2)/2,par,true);b.rotation.y=Math.atan2(-(z2-z1),x2-x1);return b}
/* rotes Ziegeldach als Giebel über Wänden (w breit, d tief, Wandhöhe y0) */
function ziegeldach(g,w,d,y0,a,wand){giebel(g,w,d,y0,R_ZIEGEL,wand||R_PUTZ,a||.42)}
/* einfaches römisches Haus: verputzte Wände, Sockel, Ziegeldach, Tür (+z) und Fenster. o: rot, wand, dach, tuer(false), a (Dachneigung). Hindernis NICHT enthalten. */
function roemHaus(par,x,z,w,d,h,o){o=o||{};const g=grp(x,0,z,par);g.rotation.y=o.rot||0;const wa=o.wand||R_PUTZ;box(w,h,d,wa,0,h/2,0,g,true);box(w+.12,.32,d+.12,0xb8a888,0,.16,0,g);giebel(g,w,d,h,o.dach||R_ZIEGEL,wa,o.a||.42);box(w+.06,.2,d+.06,0xc8b894,0,h-.1,0,g);
  if(o.tuer!==false)box(1.2,2.1,.08,0x6a4220,0,1.05,d/2+.03,g);const nf=Math.max(1,Math.floor(w/2.6));for(let i=0;i<nf;i++){const fx=-w/2+(i+.5)*w/nf;if(Math.abs(fx)<1.1&&o.tuer!==false)continue;box(.62,.62,.08,0x3a2a1e,fx,h*.7,d/2+.03,g)}return g}
/* Holzrad mit Speichen (liegt in der x-y-Ebene, Achse z) */
function rad(par,x,y,z,r,col){col=col||0x6a4220;const g=grp(x,y,z,par);const t=new THREE.Mesh(new THREE.TorusGeometry(r,r*.12,5,16),mat(col));g.add(t);for(let i=0;i<4;i++){const s=box(r*2,r*.1,r*.1,col,0,0,0,g);s.rotation.z=i*Math.PI/4}cyl(r*.2,r*.4,col,0,0,0,g).rotation.x=Math.PI/2;return g}
/* zweirädriger Karren (schaut nach +x, Deichsel vorn); Ladung: 'amphoren', 'saecke', 'steine', 'heu' oder nichts */
function karren(par,ladung,col){const g=grp(0,0,0,par);col=col||R_HOLZ;box(2.6,.15,1.5,col,0,.95,0,g,true);[-1,1].forEach(s=>{box(2.6,.45,.08,col,0,1.2,s*.72,g);rad(g,-.1,.6,s*.86,.6)});box(.08,.45,1.5,col,-1.28,1.2,0,g);[-1,1].forEach(s=>{const d=box(2,.08,.08,col,2,.8,s*.42,g);d.rotation.z=.12});
  if(ladung==='amphoren')for(let i=0;i<4;i++){const a=amphore(-.8+i*.55,0,g,.7);a.position.y=1;a.rotation.z=Math.PI/2}
  else if(ladung==='saecke')for(let i=0;i<4;i++)sph(.36,0xd8c090,-.7+i*.48,1.3,(i%2-.5)*.4,g,1,.8,1);
  else if(ladung==='steine')for(let i=0;i<3;i++)box(.7,.5,.6,R_STEIN,-.7+i*.7,1.28,(i%2-.5)*.3,g);
  else if(ladung==='heu')sph(1,0xe0c050,0,1.4,0,g,1.3,.55,.7);return g}
/* römisches Handelsschiff (schaut nach +x, Länge etwa 16): Rumpf, Deck, Mast mit Rahsegel, Steuerruder, geschwungenes Heck, Amphoren-Ladung */
function handelsschiff(par,s,segelF){const g=grp(0,0,0,par);g.scale.setScalar(s||1);const H=0x7a4a2a,H2=0x5a3a22;
  sph(1,H,0,.3,0,g,8,1.6,2.4).castShadow=true;box(15,.2,4,0x9a6a3a,0,1.55,0,g);box(15.4,.5,.2,H2,0,1.8,2.05,g);box(15.4,.5,.2,H2,0,1.8,-2.05,g);
  const hk=grp(-7.4,1.5,0,g);for(let i=0;i<6;i++){const q=box(.8,.6,.7,H2,-Math.sin(i*.4)*.9,i*.5,0,hk);q.rotation.z=-i*.3}sph(.4,R_GOLD,-1.6,3.2,0,hk);
  cone(.9,2.4,H,8,1.4,0,g).rotation.z=-Math.PI/2;cyl(.14,10,0x6a4220,1,6.4,0,g,true);const ra=box(.16,.16,7.6,0x6a4220,1,10.2,0,g);
  const se=box(.08,5.4,7.2,segelF||0xf0e4c8,1.15,7.5,0,g);box(.1,1,7.24,0xb8302a,1.17,8.4,0,g);se.userData.keep=1;bewegt(se,t=>{se.scale.x=1+Math.sin(t*1.3)*.6});
  const st=box(.18,3,.5,H2,-6.4,1.2,1.9,g);st.rotation.z=.5;amphorenReihe(g,2.6,1.65,.8,5,0);amphorenReihe(g,2.6,1.65,-.8,5,0);box(2.4,1.4,2.6,0x9a6a3a,-4.6,2.3,0,g);return g}
/* kleines Flussboot mit zwei Ruderern (schaut nach +x) */
function flussboot(par,k){const g=grp(0,0,0,par);const H=[0x8a5a32,0x6a4a2a,0x9a6a3a][(k||0)%3];sph(1,H,0,.25,0,g,3,.6,1);box(5.6,.12,1.6,0x9a6a3a,0,.62,0,g);for(let i=0;i<2;i++){const m=roemer(.8-i*1.8,0,Math.PI/2,(k||0)+i,{sitzt:1,s:.9},g);m.g.position.y=.55;[-1,1].forEach(s=>{const r=box(.08,.08,2.6,0x6a4220,.8-i*1.8,.75,s*1.2,g);r.rotation.x=s*.3})}return g}
/* Bäume des Südens: Zypresse (schmal, dunkel), Pinie (Schirm), Platane (breit, hell gefleckter Stamm), Olivenbaum (silbrig), Eiche und Buche über baum() */
function zypresse(x,z,s){s=s||1;inst('cyl',x,.5*s,z,.16*s,1*s,.16*s,0x5a3a26);inst('sph',x,3.2*s,z,.85*s,3.1*s,.85*s,0x2a5a32);inst('con',x,6.1*s,z,.55*s,1.6*s,.55*s,0x2f6438);if(KREISE)kreis(x,z,.45*s)}
function pinie(x,z,s){s=s||1;inst('cyl',x,2.8*s,z,.24*s,5.6*s,.24*s,0x8a5a3a);inst('sph',x,6.2*s,z,3.2*s,1.1*s,3.2*s,0x3a6a32);inst('blm',x+.9*s,6.8*s,z+.4*s,2*s,.8*s,2*s,0x447a3a);if(KREISE)kreis(x,z,.5*s)}
function platane(x,z,s){s=s||1;inst('cyl',x,2*s,z,.42*s,4*s,.42*s,0xb8b098);inst('sph',x,1.4*s,z+.2*s,.44*s,.5*s,.3*s,0x8a8a70);inst('sph',x,6*s,z,3.4*s,2.6*s,3.4*s,0x6aa84a);inst('blm',x+1.6*s,5.4*s,z+.8*s,2.2*s,1.8*s,2.2*s,0x7ab854);inst('blm',x-1.4*s,5.8*s,z-.8*s,2*s,1.6*s,2*s,0x5a9a44);if(KREISE)kreis(x,z,.7*s)}
function olive(x,z,s){s=s||1;inst('cyl',x,1*s,z,.3*s,2*s,.3*s,0x7a6a52);inst('sph',x,2.8*s,z,2*s,1.3*s,2*s,0x8a9a6a);inst('blm',x+.8*s,3.2*s,z+.3*s,1.3*s,.9*s,1.3*s,0x9aaa7a);if(KREISE)kreis(x,z,.5*s)}
/* Weinstock am Pfahl (Trauben dunkelrot) */
function weinstock(x,z,s){s=s||1;inst('cyl',x,.8*s,z,.05*s,1.6*s,.05*s,0x8a6a4a);inst('sph',x,1.2*s,z,.5*s,.6*s,.45*s,0x4a8a3a,x);inst('blm',x+.2*s,.9*s,z+.25*s,.14*s,.2*s,.14*s,0x5a2050);inst('blm',x-.2*s,1*s,z-.2*s,.13*s,.18*s,.13*s,0x6a2a5a)}
/* Steinmauer (niedrig, aus Bruchstein) von a nach b, mit Hindernis */
function steinmauer(x1,z1,x2,z2,h,par){h=h||1;const L=Math.hypot(x2-x1,z2-z1),n=Math.max(1,Math.round(L/1.2)),th=Math.atan2(-(z2-z1),x2-x1);for(let i=0;i<n;i++){const t=(i+.5)/n;inst('box',x1+(x2-x1)*t,h/2,z1+(z2-z1)*t,L/n+.1,h*(.9+nr()*.2),.7,[0xb8b0a0,0xa8a090,0xc4bcac][i%3],th)}if(!par)sperrLinie(x1,z1,x2,z2,.45)}
/* ==================== Tiere (aus der Märchenwelt und der Mittelalter-Welt; schauen nach +x) ==================== */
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
function schafM(par,lamm){const s=lamm?.55:1,h=.78*s+.22,bl=.78*s+.1,bh=.5*s+.1,bw=.46*s+.06;const g=vier(par,{f:0xf3ecdc,w:0xf3ecdc,d:0x2a2a2a,lf:0x2a2a2a,hf:0x2a2a2a,sc:0x3a3a3a,nf:0x2a2a2a,h:h,bl:bl,bh:bh,bw:bw,lr:.06,na:.5,nl:.36*s+.08,nr:.12,hr:.17*s+.03,hl:1.5,ht:.35,gr:.9,oh:1.4,ef:0x2a2a2a,tr:.1,tl:1.1,
  x:(g)=>{for(let i=0;i<6;i++)sph(.36*s+.06,0xf3ecdc,Math.cos(i*2.1)*bl*.55,h+Math.sin(i*1.3)*bh*.3,Math.sin(i*2.1)*bw*.6,g);sph(.26*s+.04,0xf3ecdc,bl*.55,h+bh*.55,0,g)}});return g}
const schaf=automerge(p=>schafM(p,false)),lamm=automerge(p=>schafM(p,true));
/* ==================== Etappe 1: Boden, Fluss, Hafenbecken, Weiher, Eingang, Stadtmauer mit Triumphbogen, Festplatz ==================== */
const GRAS=0x8fb460;
/* Fluss: Ufer aus Sand und Steinen, Wasser, Hindernis außer an den Brücken (wie das Polarmeer) */
function flussBauen(s,w,br){wegBand(s,w+3,0xbfae84,.056);wegBand(s,w,WASSER,.082);wegBand(s,w*.5,0x5aa0d0,.088);const r=w/2+.15;
  for(let i=0;i<s.length-1;i++){if(br.some(q=>{const R0=r+2.4+q.L/2*q.schraeg;return Math.hypot(s[i][0]-q.x,s[i][1]-q.z)<R0||Math.hypot(s[i+1][0]-q.x,s[i+1][1]-q.z)<R0}))continue;sperrLinie(s[i][0],s[i][1],s[i+1][0],s[i+1][1],r)}
  br.forEach(q=>{BRUECKEN.push(q);const R2=r+3+q.L/2*q.schraeg;
    for(let u=-R2;u<=R2;u+=1.1)for(let v=-R2;v<=R2;v+=1.1){const x=q.x+u,z=q.z+v,ap=u*q.px+v*q.pz,pp=-u*q.pz+v*q.px;if((Math.abs(pp)<2.7&&Math.abs(ap)<q.L/2+1)||x<GRENZE.x0||x>GRENZE.x1)continue;if(nassAbst(x,z)<-.35&&(wegAbstand(x,z)>.6||Math.abs(ap)<q.L/2-1))kreis(x,z,.75)}})}
/* Richtung des nächsten Wegs an einer Stelle */
function wegRichtung(x,z){let m=1e9,d=[0,1];WEGE.forEach(W=>{for(let k=0;k<W.length-1;k++){const a=W[k],b=W[k+1],vx=b[0]-a[0],vz=b[1]-a[1],l2=vx*vx+vz*vz||1;let t=((x-a[0])*vx+(z-a[1])*vz)/l2;t=Math.max(0,Math.min(1,t));const e=Math.hypot(x-a[0]-vx*t,z-a[1]-vz*t);if(e<m){m=e;const l=Math.sqrt(l2);d=[vx/l,vz/l]}}});return d}
/* Lage einer Brücke an einer Querung: Wegrichtung (px,pz), Länge L, Drehung th, Geländerlänge LG, W2(lx,lz) = lokale in Weltkoordinaten (lz längs der Brücke) */
function brueckeLage(x,z,s,w){let bi=0,bd=1e9;s.forEach((q,i)=>{const d=Math.hypot(q[0]-x,q[1]-z);if(d<bd){bd=d;bi=i}});const a=s[Math.max(0,bi-1)],c=s[Math.min(s.length-1,bi+1)],l=Math.hypot(c[0]-a[0],c[1]-a[1])||1,tx=(c[0]-a[0])/l,tz=(c[1]-a[1])/l;
  let p=wegRichtung(x,z);if(p[0]*-tz+p[1]*tx<0)p=[-p[0],-p[1]];const cosA=Math.max(.45,Math.abs(p[0]*-tz+p[1]*tx)),L=w/cosA+5.4,th=Math.atan2(p[0],p[1]);
  return {x,z,px:p[0],pz:p[1],L,LG:L-2.4,th,schraeg:Math.abs(p[0]*tx+p[1]*tz),W2:(lx,lz)=>[x+lx*Math.cos(th)+lz*Math.sin(th),z-lx*Math.sin(th)+lz*Math.cos(th)]}}
/* Brücke in Wegrichtung über den Fluss: Holzbohlen auf Steinpfeilern, durchgehendes Geländer mit Sperre (Gehbreite 4,6) */
function brueckeW(x,z,s,w){const q=brueckeLage(x,z,s,w),L=q.L,LG=q.LG;
  const g=grp(x,0,z);g.rotation.y=q.th;box(4.8,.24,L,0x9a6a3a,0,.2,0,g,true);const nb=Math.round(L/1.6);for(let i=0;i<nb;i++)box(4.7,.05,.12,0x6a4220,0,.34,-L/2+.6+i*(L-1.2)/(nb-1),g);
  for(let i=-1;i<=1;i++)if(i){const pz=i*L*.22;box(5.2,1.2,1.6,R_STEIN,0,-.2,pz,g)}
  [-1,1].forEach(sg=>{box(.3,.24,LG,R_STEIN,sg*2.3,1.1,0,g);const np=Math.max(5,Math.round(LG/2.4));for(let i=0;i<np;i++)box(.36,1.0,.36,R_STEIN,sg*2.3,.6,-LG/2+.3+i*(LG-.6)/(np-1),g)});
  [-1,1].forEach(sg=>box(4.8,.1,1.2,0x9a6a3a,0,.1,sg*(L/2+.5),g));
  [-1,1].forEach(sg=>{const A=q.W2(sg*2.3,-LG/2),B=q.W2(sg*2.3,LG/2);sperrLinie(A[0],A[1],B[0],B[1],.2)});
  return q}
const BRUECKEN=[];
/* Platzwahl der Engine: Rasterpunkte im Wasser sperren, damit kein Rätsel und keine Karte im Wasser liegt */
function spotWasser(){const X0=GRENZE.x0+14,Z0=TORZ+12,ST=5;for(let x=X0;x<=GRENZE.x1-14;x+=ST)for(let z=Z0;z<=GRENZE.z1-16;z+=ST){if(!imSee(x,z,1.2))continue;if(BRUECKEN.some(b=>{const ap=(x-b.x)*b.px+(z-b.z)*b.pz,pp=-(x-b.x)*b.pz+(z-b.z)*b.px;return Math.abs(pp)<2.6&&Math.abs(ap)<b.L/2+.5}))continue;if(imSee(x,z,0))kreis(x,z,.2)}}
/* Ellipsen-Wasser mit Steinkante und Hindernis-Ring */
function ellWasser(E,kai){mesh(gDisc,kai?R_STEIN:0xbfae84,E.x,.055,E.z,E.rx+1.6,.1,E.rz+1.6,scene).receiveShadow=true;mesh(gDisc,WASSER,E.x,.1,E.z,E.rx,.18,E.rz,scene).receiveShadow=true;mesh(gDisc,0x5aa0d0,E.x-2,.12,E.z+1,E.rx*.6,.18,E.rz*.55,scene);
  let pa=null;for(let i=0;i<=72;i++){const a=i/72*6.283,x=E.x+Math.cos(a)*(E.rx+.4),z=E.z+Math.sin(a)*(E.rz+.4);if(pa&&nassAbst(x,z)>.5&&nassAbst(pa[0],pa[1])>.5)sperrLinie(pa[0],pa[1],x,z,.25);pa=[x,z];if(i%2&&nassAbst(x,z)>1)inst(kai?'box':'sph',E.x+Math.cos(a)*(E.rx+1.1),kai?.25:.18,E.z+Math.sin(a)*(E.rz+1.1),kai?1.3:.5,kai?.5:.26,kai?.9:.4,kai?0xb8b0a0:0x8e949a,-a)}}
/* Eingang: Stadttor aus Stein mit zwei Türmen und Spielname; Gans auf dem Sockel; Meilenstein; Handelsschiff am Kai neben der Brücke */
function eingangBauen(){const ez=147,S=R_STEIN;
  [-1,1].forEach(s=>{const x=s*7.4,g=grp(x,0,ez);box(4,10,4,S,0,5,0,g,true);for(let i=0;i<4;i++)box(.9,.9,4.1,S,-1.5+i*1,10.45,0,g);box(4.2,.3,4.2,0xb8b0a0,0,.15,0,g);[3.6,7.2].forEach(y=>box(.6,1,.1,0x2a2a2a,0,y,2.02,g));sperrKasten(x,ez,4.2,4.2,0)});
  box(10.8,2.4,3,S,0,8.6,ez,scene,true);const bo=new THREE.Mesh(new THREE.TorusGeometry(2.9,.42,6,16,Math.PI),mat(0xb8b0a0));bo.position.set(0,7.3,ez+1.52);scene.add(bo);for(let i=0;i<5;i++)box(.9,.9,3,S,-4.4+i*2.2,10.25,ez,scene);
  const s=schildText(CONFIG.spielname,'#fff8e6',8,1.6,CONFIG.spielname.length>12?44:60);s.position.set(0,8.7,ez+1.58);scene.add(s);box(8.6,2,.2,R_ROT,0,8.7,ez+1.5,scene);
  /* Stadtmauer-Stücke links und rechts vom Tor bis zum Rand */
  [-1,1].forEach(sg=>{for(let x=10;x<192;x+=2.4){inst('box',sg*x,2,ez+.4,2.5,4,1.4,[0xcfc6b4,0xc4bba8,0xd6cebe][Math.floor(x)%3],0);if(Math.floor(x/2.4)%2)inst('box',sg*x,4.3,ez+.4,1.1,.7,1.4,0xc4bba8,0)}sperrLinie(sg*9.4,ez+.4,sg*192,ez+.4,.8)});
  for(let x=-150;x<=150;x+=60){if(Math.abs(x)<20)continue;inst('box',x,3.2,ez+.4,4,6.4,4,R_STEIN,0);inst('box',x,6.7,ez+.4,4.4,.6,4.4,0xb8b0a0,0)}
  scheibe(0,132,14,FARBEN.platz,.07);
  /* Maskottchen: Gans Gisela auf dem Sockel */
  (function(){const g=grp(13,0,128);cyl(1.4,1.4,R_MARMOR,0,.7,0,g,true);cyl(1.6,.2,0xd8d0c0,0,1.45,0,g);const q=gansM(g);q.position.y=1.55;q.scale.setScalar(2.4);q.rotation.y=Math.PI/2;leben(q);kreis(13,128,1.6)})();
  (function(){const g=grp(-13,0,128);cyl(.7,2.6,R_STEIN,0,1.3,0,g,true);cyl(.8,.3,0xb8b0a0,0,2.7,0,g);box(1.6,.4,1.6,0xb8b0a0,0,.2,0,g);kreis(-13,128,1)})();
  [[-5.6,137],[5.6,137],[-11,120],[11,120]].forEach(p=>{const g=grp(p[0],0,p[1]);cyl(.12,3,R_BRONZE,0,1.5,0,g,true);const l=new THREE.Mesh(gSph,new THREE.MeshBasicMaterial({color:0xfff0b8}));l.scale.setScalar(.28);l.position.y=3.2;g.add(l);cyl(.4,.1,R_BRONZE,0,3,0,g);kreis(p[0],p[1],.3)});
  amphore(-17,140);amphore(-18,141.2,null,.9);amphore(17.5,140.5);karren(scene,'amphoren').position.set(19,0,134);kreis(19,134,1.6);kreis(21,134,1);
  /* Handelsschiff am Kai westlich der Brücke, Kaimauer mit Pollern */
  const sc=handelsschiff(scene,.9);sc.position.set(-27,-.3,95.4);sc.rotation.y=0;sc.traverse(o=>{if(o.userData.keep)o.userData.keep=1});
  for(let x=-42;x<=-12;x+=1.2)inst('box',x,.3,101.6,1.25,.6,1.2,x%2.4<1.2?0xb8b0a0:0xc4bcac,0);for(let x=-40;x<=-14;x+=8){cyl(.25,.7,0x6a4a2a,x,.6,102.2,scene);kreis(x,102.2,.3)}}
/* Ausgang: Triumphbogen aus Marmor mit Torflügeln aus Bronze und Holz; Stadtmauer mit Türmen entlang der Tor-Wand */
function triumphbogen(){const g=grp(0,0,TORZ);g.userData.keep=1;const S=R_MARMOR;
  [-1,1].forEach(s=>{box(4.4,9,3.8,S,s*5,4.5,0,g,true);[-1,1].forEach(f=>{[-1.5,1.5].forEach(dx=>saeule(g,s*5+dx,f*2.05,8.6,.3,0xece6d8));box(2.2,1.5,.1,0xe0d6c2,s*5,6.6,f*1.95,g);box(1.6,1,.12,0xd8cdb6,s*5,6.6,f*1.97,g)})});
  box(5.8,1.4,3.8,S,0,8.3,0,g,true);[-1,1].forEach(f=>{const bo=new THREE.Mesh(new THREE.TorusGeometry(2.75,.32,6,16,Math.PI),mat(0xe4dccb));bo.position.set(0,6.9,f*1.92);g.add(bo)});
  box(15,3.2,4,S,0,10.6,0,g,true);box(15.4,.4,4.3,0xe0d6c2,0,9.1,0,g);box(15.4,.4,4.3,0xe0d6c2,0,12.3,0,g);
  const sh=schildText('Ausgang','#fff8e6',5.2,1.2);sh.position.set(0,10.6,2.05);g.add(sh);
  /* Viergespann aus Bronze obendrauf */
  for(let i=0;i<4;i++){const p=pferdM(g,R_BRONZE,0x8a6a3a);p.position.set(-1.6+i*1.05,12.5,-.6);p.rotation.y=Math.PI/2;p.scale.setScalar(.75);delete p.userData.anim}
  box(2.2,1.2,1.6,R_BRONZE,0,13.1,-2.2,g);const lenker=roemer(0,-2.2,0,0,{toga:1,kranz:1,s:1},g);lenker.g.position.y=12.9;
  const fl=[-1,1].map(s=>{const p=grp(s*2.75,0,0,g);box(2.7,6.4,.25,0x6a4a2a,s*-1.35,3.2,0,p,true);for(let i=0;i<3;i++)box(.1,6.2,.3,R_BRONZE,s*-1.35+(i-1)*.8,3.2,0,p);[1.2,3.2,5.2].forEach(y=>box(2.7,.14,.32,R_BRONZE,s*-1.35,y,0,p));sph(.2,R_GOLD,s*-2.4,3.2,.2,p);return p});
  kreis(-5,TORZ,2.4);kreis(5,TORZ,2.4);
  /* Stadtmauer mit Zinnen und Türmen links und rechts bis zum Rand */
  [-1,1].forEach(s=>{for(let x=7.4;x<196;x+=2.4){inst('box',s*x,2.6,TORZ,2.5,5.2,1.8,[0xcfc6b4,0xc4bba8,0xd6cebe][Math.floor(x)%3],0);if(Math.floor(x/2.4)%2)inst('box',s*x,5.6,TORZ,1.1,.8,1.8,0xc4bba8,0)}
    for(let x=28;x<196;x+=34){inst('box',s*x,4,TORZ,4.6,8,4.6,R_STEIN,0);inst('box',s*x,8.3,TORZ,5,.6,5,0xb8b0a0,0);inst('con',s*x,9.9,TORZ,3.6,2.6,3.6,R_ZIEGEL,.785)}
    sperrLinie(s*7,TORZ,s*197,TORZ,1.1)});return{g,fl,offen:0}}
/* Festplatz hinter dem Triumphbogen: Marmorplatz, Bühne mit Geschafft!, Säulenhalle, Statuen, Girlanden; dahinter ein Tempel (Kulisse) */
function festplatzBauen(){const z0=FEST.z;scheibe(FEST.x,FEST.z,20,0xe8e0cc,.08);for(let i=0;i<16;i++){const a=i/16*6.283;inst('box',Math.cos(a)*12,.12,z0+Math.sin(a)*12,1.4,.1,1.4,i%2?0xc0583a:0x3a6aa8,-a)}
  const bue=grp(0,0,z0-12);box(16,1.2,6,R_MARMOR,0,.6,0,bue,true);box(16.4,.3,6.4,R_ROT,0,1.25,0,bue);saeulenreihe(bue,-7,-2.6,7,-2.6,6,7,.35);
  const gs=schildText('Geschafft!','#fff8e6',9,2);gs.position.set(0,9.2,-2.2);bue.add(gs);box(11,2.4,.2,R_ROT,0,9.2,-2.4,bue);kreis(0,z0-12,9);
  for(let i=0;i<7;i++){const gi=new THREE.Mesh(new THREE.TorusGeometry(1,.14,5,10,Math.PI),mat(0x4a8a3a));gi.position.set(-6+i*2,6.6,-2.3);gi.rotation.z=Math.PI;bue.add(gi);sph(.18,[0xe0302a,0xf2c030,0xf6f6f6][i%3],-6+i*2,5.6,-2.3,bue)}
  [[-14,2],[14,2],[-12,12],[12,12]].forEach((q,i)=>{const g=grp(q[0],0,z0+q[1]);box(1.8,1.6,1.8,R_MARMOR,0,.8,0,g,true);const m=roemer(0,0,q[0]<0?Math.PI/2:-Math.PI/2,i,{toga:i%2===0,frau:i%2===1,stola:R_PURPUR},g);m.g.position.y=1.6;m.g.traverse(o=>{if(o.isMesh)o.material=mat(0xe8e2d4)});kreis(q[0],z0+q[1],1.3)});
  const te=grp(0,0,z0-36);box(30,1.6,14,R_MARMOR,0,.8,0,te);saeulenreihe(te,-13,6,13,6,8,10,.6);box(28,8,10,0xece6d8,0,5.6,-1,te);const gb=box(30,.6,15,R_MARMOR,0,10.9,0,te);const dg=new THREE.Mesh(new THREE.CylinderGeometry(1,1,1,3),mat(0xe4dccb));dg.scale.set(3,30,7.6);dg.rotation.set(0,0,Math.PI/2);dg.position.set(0,12.4,0);te.add(dg);
  sperrKasten(0,z0-36,32,16,0)}
function etappe1(){
const boden=new THREE.Mesh(new THREE.PlaneGeometry(1400,1400),mat(GRAS));boden.rotation.x=-Math.PI/2;boden.receiveShadow=true;scene.add(boden);
WASSER=0x3f86b8;
NETZ.forEach(q=>weg(q.s.filter((p,i)=>i%2===0||i===q.s.length-1),q.w));
weg([[0,TORZ+2],[0,TORZ-24]],5,FARBEN.platz);
/* Fluss mit Brücken (wo Wege kreuzen), Hafenbecken mit Kaimauer, Weiher */
WL.forEach(q=>{const br=querungen(q.s).map(c=>(typeof haSteinbruecke==='function'&&Math.hypot(c[0]-ZN('Steinbrücke über den Fluss').x,c[1]-ZN('Steinbrücke über den Fluss').z)<24)?haSteinbruecke(c[0],c[1],q.s,q.w):brueckeW(c[0],c[1],q.s,q.w));flussBauen(q.s,q.w,br);BACHS.push(q.s)});
ellWasser(HAF,true);ellWasser(WEI,false);
ausgang=triumphbogen();
eingangBauen();
festplatzBauen();
}

/* ==================== Teile der Gebiete (je Gebiet eine Datei in quellen/roemer-teile/, eingesetzt von werkzeuge/_roemer_teile.py) ==================== */
/*@@TEILE-ANFANG@@*/
/* ---------- Teil 10-hafen.js ---------- */
/* ==================== Gebiet Flusshafen (Süden, am Rhein, beim Eingang) ==================== */
/* Orte: Lagerhallen mit Amphoren, Tretradkran, Zollstation, Fischmarkt am Kai, Werft für Flussboote, Steinbrücke über den Fluss. Kürzel ha. */
/* Lage der Steinbrücke (wird in etappe1 von haSteinbruecke gesetzt, ortSteinbruecke baut daran den Brückenkopf) */
var HA_BR=null;
const HA_TRI=new THREE.CylinderGeometry(1,1,1,3),HA_HALB=new THREE.CylinderGeometry(1,1,1,14,1,false,0,Math.PI);
const HA_FISCHF=[0x8aa0a8,0x9aa8b0,0xb8c4c8,0x7a8a70,0xc89a70,0x6a7a8a];
/* Ufer: von z0 aus nach Norden suchen, bis der Abstand zum Fluss d ist (Fluss liegt nördlich) */
function haUferZ(x,z0,d){let z=z0;while(nassAbst(x,z)>d&&z>z0-40)z-=.1;return z}
/* Weltkoordinaten in lokale Koordinaten eines Orts */
function haLok(R,wx,wz){const c=Math.cos(R.ry),s=Math.sin(R.ry),dx=wx-R.x,dz=wz-R.z;return[dx*c-dz*s,dx*s+dz*c]}
/* Balken (Kasten) von Punkt a nach Punkt b ([x,y,z], im Eltern-Objekt) */
function haBalken(par,a,b,t,col,sch){const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],L=Math.hypot(dx,dy,dz),m=box(t,t,L,col||0x7a5230,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,par,sch);m.rotation.order='YXZ';m.rotation.set(-Math.asin(dy/L),Math.atan2(dx,dz),0);return m}
/* Dreieck (Giebelfeld) w breit, h hoch, d tief, Unterkante bei yb */
function haDreieck(par,x,yb,z,w,h,d,col){const m=mesh(HA_TRI,col,x,yb+h/3,z,w/1.732,d,h/1.5,par);m.rotation.x=-Math.PI/2;return m}
/* stehende Amphore aus Instanzen (lokal im Ort) */
function haAmph(R,lx,lz,s,col,y){s=s||1;col=col||R_TON;y=y||0;R.i('sph',lx,y+.62*s,lz,.32*s,.46*s,.32*s,col);R.i('cyl',lx,y+.12*s,lz,.08*s,.24*s,.08*s,col);R.i('cyl',lx,y+1.12*s,lz,.1*s,.36*s,.1*s,col);R.i('cyl',lx,y+1.32*s,lz,.14*s,.06*s,.14*s,col);R.i('box',lx+.17*s,y+1.05*s,lz,.05*s,.34*s,.05*s,col);R.i('box',lx-.17*s,y+1.05*s,lz,.05*s,.34*s,.05*s,col)}
/* Feld aus stehenden Amphoren (nx mal nz), mit Hindernis */
function haAmphFeld(R,lx,lz,nx,nz,s,rot){s=s||1;rot=rot||0;const c=Math.cos(rot),sn=Math.sin(rot),a=.72*s,F=[R_TON,0xb0603a,0xc8804a,0xa85a32];
  for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){const u=(i-(nx-1)/2)*a,v=(j-(nz-1)/2)*a;haAmph(R,lx+u*c+v*sn,lz-u*sn+v*c,s*(.92+((i*7+j*3)%4)*.04),F[(i+j*2)%4])}
  R.kasten(lx,lz,nx*a+.2,nz*a+.2,rot)}
/* Regal mit zwei Brettern voller Amphoren (Länge len entlang lokal x, gedreht um rot) */
function haRegal(R,lx,lz,len,rot){rot=rot||0;const c=Math.cos(rot),s=Math.sin(rot),P=(u,v)=>[lx+u*c+v*s,lz-u*s+v*c];
  [-1,1].forEach(e=>[-1,1].forEach(f=>{const p=P(e*len/2,f*.38);R.i('box',p[0],1.2,p[1],.12,2.4,.12,0x6a4220,rot)}));
  [.42,1.32,2.22].forEach(y=>{const p=P(0,0);R.i('box',p[0],y,p[1],len,.08,.9,0x8a5a32,rot)});
  const k=Math.max(2,Math.round(len/.62));[.46,1.36].forEach((y,j)=>{for(let i=0;i<k;i++){const p=P(-len/2+.31+i*(len-.62)/(k-1),0);haAmph(R,p[0],p[1],.6,(i+j)%3?R_TON:0xb0603a,y)}});
  R.kasten(lx,lz,len+.3,1.05,rot)}
/* Sack aus Instanzen */
function haSack(R,lx,lz,s,y,col){s=s||1;y=y||0;col=col||0xd8c090;R.i('sph',lx,y+.42*s,lz,.46*s,.44*s,.4*s,col);R.i('sph',lx,y+.88*s,lz,.16*s,.14*s,.16*s,col)}
/* Kiste aus Instanzen */
function haKiste(R,lx,lz,s,y,rot,col){s=s||1;y=y||0;R.i('box',lx,y+.4*s,lz,1*s,.8*s,.8*s,col||0xa8743f,rot);R.i('box',lx,y+.4*s,lz,1.04*s,.12*s,.84*s,0x6a4a2a,rot)}
/* Fisch aus Instanzen (auf Tisch oder im Korb) */
function haFisch(R,lx,y,lz,ry,col){R.i('sph',lx,y,lz,.36,.09,.12,col,ry);R.i('box',lx-.4*Math.cos(ry),y,lz+.4*Math.sin(ry),.14,.05,.22,col,ry)}
/* Blumen, Gras und Steine am Rand eines Orts (nicht im Zugang) */
function haRand(R,n,r0,frei){for(let i=0;i<n;i++){const a=nr()*6.283,q=r0+nr()*(R.r-r0+.5),x=Math.cos(a)*q,z=Math.sin(a)*q;if(Math.abs(x)<3.2&&z>R.r*.3)continue;if(frei&&!frei(x,z))continue;const p=R.P(x,z);if(imSee(p[0],p[1],1))continue;
  if(i%5===0)R.i('sph',x,.1,z,.34+nr()*.2,.16,.3,0x9a948a,a);else if(i%5===1){R.i('sph',x,.4,z,.6,.5,.6,0x4a8a3a);R.i('blm',x+.3,.55,z+.2,.4,.35,.4,0x5a9a44)}else{const h=.3+nr()*.25;R.i('cyl',x,h/2,z,.03,h,.03,0x4a8a3a);R.i('blm',x,h+.04,z,.13,.09,.13,BLF[i%6])}}}
/* Figur läuft eine Runde (Punkte lokal im Ort) und trägt etwas: 'amph', 'sack', 'brett', 'korb' oder nichts */
function haLaeufer(R,pts,v,ph,k,o,last){const P=pts.map(p=>R.P(p[0],p[1])),B=bahn(P),w=grp(0,0,0);const m=roemer(0,0,Math.PI/2,k,o||{},w);
  if(last==='amph'){const a=amphore(0,0,m.g,.62);a.position.set(.5,1.85,.35);a.rotation.x=-1.25;m.ar.rotation.x=-2.75}
  else if(last==='sack'){sph(.42,0xd8c090,0,2.25,-.25,m.g,1.4,.75,.9);m.ar.rotation.x=-2.9;m.al.rotation.x=-2.9}
  else if(last==='brett'){box(.14,.1,4,0xb08050,.55,1.95,0,m.g);m.ar.rotation.x=-2.8}
  else if(last==='korb'){const kg=grp(-.62,.75,.2,m.g);cyl(.3,.32,0xc9a46a,0,0,0,kg);for(let i=0;i<3;i++)sph(.11,HA_FISCHF[i],(i-1)*.12,.18,0,kg,1.6,.6,.8);m.al.rotation.x=-.5}
  vmVerschm(m.bl);m.bl.userData.frei=1;vmVerschm(m.br);m.br.userData.frei=1;vmVerschm(m.g);
  w.userData.anim=t=>{const q=Math.sin(t*6+ph)*.6;m.bl.rotation.x=q;m.br.rotation.x=-q};fahren(w,B,v,ph*B.L/6.3);return w}
/* Laufende Beine (für Figuren, die am Platz gehen, z. B. im Tretrad) */
function haGehen(m,v,ph){bewegt(m.bl,t=>{const q=Math.sin(t*v+ph)*.55;m.bl.rotation.x=q;m.br.rotation.x=-q});m.br.userData.keep=1}
/* Wachstafel in der linken Hand */
function haTafel(m){const t=grp(0,-.78,.18,m.al);box(.5,.04,.36,0x8a5a32,0,0,0,t);box(.42,.045,.28,0xd8b860,0,.01,0,t);m.al.rotation.x=-1.1}
/* große Balkenwaage mit zwei Schalen (bewegt) */
function haWaage(par,x,z,rot,s){const g=grp(x,0,z,par);g.rotation.y=rot||0;g.scale.setScalar(s||1);
  [-1,1].forEach(q=>{box(.2,3,.2,0x6a4220,q*1.5,1.5,0,g,true);box(.5,.12,.7,0x6a4220,q*1.5,.06,0,g)});box(3.4,.2,.22,0x6a4220,0,3.05,0,g);
  const b=grp(0,2.6,0,g);cyl(.03,.45,0x3a3a3a,0,.22,0,b);box(2.4,.1,.1,R_BRONZE,0,0,0,b);sph(.09,R_BRONZE,0,0,0,b);
  const sc=[-1,1].map(q=>{const p=grp(q*1.15,2.6,0,g);p.userData.keep=1;cyl(.02,1.1,0x3a3a3a,0,-.55,0,p);cyl(.42,.06,R_BRONZE,0,-1.12,0,p);return p});
  const a=amphore(0,0,sc[0],.5);a.position.y=-1.09;[0,1,2].forEach(i=>box(.2,.18,.2,0x5a5a5a,(i-1)*.24,-1.0,0,sc[1]));
  bewegt(b,t=>{const w=Math.sin(t*.9)*.1;b.rotation.z=w;sc[0].position.set(-1.15*Math.cos(w),2.6-1.15*Math.sin(w),0);sc[1].position.set(1.15*Math.cos(w),2.6+1.15*Math.sin(w),0)});return g}
/* Lagerhalle (Horreum): Rückwand und Seitenwände, Säulen vorn, offene Front (+z), rotes Ziegeldach */
function haHalle(par,x,z,w,d,h,rot){const g=grp(x,0,z,par);g.rotation.y=rot||0;
  box(w+.4,.3,d+.4,0xb0a690,0,.15,0,g,true);box(w,h,.4,R_OCKER,0,h/2,-d/2+.2,g,true);[-1,1].forEach(s=>box(.4,h,d,R_OCKER,s*(w/2-.2),h/2,0,g,true));
  box(w-.8,.04,d-.7,0x6a5a48,0,.32,-.1,g);box(w-.8,h-.5,.05,0x8a7258,0,h/2,-d/2+.43,g);
  [-1,1].forEach(s=>{box(.5,h+.1,.5,R_ZIEGEL,s*(w/2-.2),h/2,d/2-.2,g);box(.06,.6,.6,0x3a2a1e,s*(w/2+.02),h*.7,0,g)});
  const n=Math.max(4,Math.round(w/2.8));for(let i=1;i<n-1;i++)saeule(g,-w/2+.2+i*(w-.4)/(n-1),d/2-.3,h-.45,.24,R_PUTZ);
  box(w+.1,.45,.6,R_PUTZ,0,h-.22,d/2-.3,g);box(w+.1,.12,.66,R_ZIEGEL,0,h-.5,d/2-.3,g);
  ziegeldach(g,w+.5,d+.8,h,.4,R_OCKER);return g}
/* Fischerboot oder kleines Boot ohne Leute (schaut nach +x) */
function haBoot(par,col,leer){const g=grp(0,0,0,par);sph(1,col||0x7a4a2a,0,.3,0,g,2.6,.55,.95);box(4.6,.1,1.4,0x9a6a3a,0,.62,0,g);[-1,1].forEach(s=>box(4.8,.22,.1,0x5a3a22,0,.72,s*.82,g));cone(.35,1,col||0x7a4a2a,2.6,.75,0,g).rotation.z=-Math.PI/2;
  if(!leer){sph(.55,0x8a7a5a,-1,.85,0,g,1.2,.35,.9);for(let i=0;i<3;i++)sph(.12,HA_FISCHF[i],-1.2+i*.3,1.0,.2,g,1.6,.5,.7);[-1,1].forEach(s=>{const r=box(.08,.08,2.4,0x6a4220,.6,.85,s*1.1,g);r.rotation.x=s*.3})}return g}
/* Ente (schaut nach +x) */
function haEnte(par,erpel){const g=grp(0,0,0,par);sph(.32,erpel?0x9a8a7a:0x8a6a4a,0,.16,0,g,1.5,.7,.9);sph(.18,erpel?0x2a6a3a:0x7a5a3a,.42,.42,0,g);box(.2,.06,.12,0xe8a030,.62,.4,0,g);box(.3,.1,.2,0x5a4a3a,-.48,.3,0,g).rotation.z=.4;[-1,1].forEach(z=>sph(.03,0x111111,.52,.48,z*.11,g));return vm(g)}

/* ---------- Steinbrücke (wird in etappe1 statt der Holzbrücke gebaut) ---------- */
/* nächster Punkt eines Wegs (Spline und Index) */
function haWegPkt(x,z){let b=null,bd=1e9;NETZ.forEach(n=>n.s.forEach((p,i)=>{const d=Math.hypot(p[0]-x,p[1]-z);if(d<bd){bd=d;b={S:n.s,i,d}}}));return b}
/* Lage wie brueckeLage, aber Mitte und Richtung folgen dem Weg selbst (Sehne über die Brückenlänge), damit die Brücke genau auf dem Weg liegt */
function haBrLage(x,z,s,w){const q=brueckeLage(x,z,s,w),b=haWegPkt(x,z);if(!b||b.d>3)return q;const S=b.S,i=b.i,a=S[Math.max(0,i-6)],c=S[Math.min(S.length-1,i+6)],m=S[i];let px=c[0]-a[0],pz=c[1]-a[1];const l=Math.hypot(px,pz)||1;px/=l;pz/=l;
  let bi=0,bd=1e9;s.forEach((p,k)=>{const d=Math.hypot(p[0]-m[0],p[1]-m[1]);if(d<bd){bd=d;bi=k}});const A=s[Math.max(0,bi-1)],C=s[Math.min(s.length-1,bi+1)],tl=Math.hypot(C[0]-A[0],C[1]-A[1])||1,tx=(C[0]-A[0])/tl,tz=(C[1]-A[1])/tl;
  if(px*-tz+pz*tx<0){px=-px;pz=-pz}const cosA=Math.max(.45,Math.abs(px*-tz+pz*tx)),L=w/cosA+5.4,th=Math.atan2(px,pz),X=m[0],Z=m[1];
  return {x:X,z:Z,px,pz,L,LG:L-2.4,th,schraeg:Math.abs(px*tx+pz*tz),W2:(lx,lz)=>[X+lx*Math.cos(th)+lz*Math.sin(th),Z-lx*Math.sin(th)+lz*Math.cos(th)]}}
function haSteinbruecke(x,z,s,w){const q=haBrLage(x,z,s,w),L=q.L,LG=q.LG;HA_BR=q;
  const g=grp(q.x,0,q.z);g.rotation.y=q.th;const S=R_STEIN,S2=0xb8b0a0,DK=0x26343e;
  /* Fahrbahn aus Steinplatten */
  box(4.8,.26,L,S2,0,.17,0,g,true);const nz=Math.round(L/1.05);for(let i=0;i<nz;i++)for(let j=0;j<3;j++){const p=q.W2(-1.5+j*1.5+(i%2?.35:-.35),-L/2+.55+i*(L-1.1)/(nz-1));inst('box',p[0],.31,p[1],1.38,.04,.95,[0xc8c0ae,0xb8b0a0,0xd2cab8][(i+j)%3],q.th)}
  [-1,1].forEach(sg=>box(4.8,.1,1.2,S2,0,.08,sg*(L/2+.5),g));
  /* Brüstung aus Stein bis ins Wasser, außen mit drei Bögen je Seite, Pfeiler mit spitzen Wellenbrechern */
  const sp=4.4,R=1.72;[-1,1].forEach(sg=>{box(.4,2.1,LG,S,sg*2.3,.4,0,g,true);box(.58,.16,LG+.1,S2,sg*2.3,1.53,0,g);
    [-sp,0,sp].forEach(c=>{const d=mesh(HA_HALB,DK,sg*2.51,-.7,c,R,.06,R,g);d.rotation.z=Math.PI/2;
      const b=new THREE.Mesh(new THREE.TorusGeometry(R+.1,.16,4,12,Math.PI),mat(0xa8a090));b.rotation.y=Math.PI/2;b.position.set(sg*2.53,-.7,c);g.add(b);box(.1,.3,.34,0xd6cebe,sg*2.54,1.08,c,g)});
    [-sp/2,sp/2].forEach(c=>{box(1.2,1.7,1.1,S,sg*3.0,.15,c,g,true);const n=box(.8,1.7,.8,S,sg*3.6,.15,c,g);n.rotation.y=Math.PI/4;box(1.3,.12,1.2,S2,sg*3.0,1.04,c,g)});
    [-1,1].forEach(e=>{box(.7,1.95,.7,S2,sg*2.3,.98,e*(LG/2-.5),g,true);box(.82,.16,.82,S,sg*2.3,2.0,e*(LG/2-.5),g);box(1.3,1.2,1.3,S,sg*2.9,.4,e*(LG/2-1.05),g)})});
  [-1,1].forEach(sg=>{const A=q.W2(sg*2.3,-LG/2),B=q.W2(sg*2.3,LG/2);sperrLinie(A[0],A[1],B[0],B[1],.2)});
  return q}

/* ==================== 1. Lagerhallen mit Amphoren ==================== */
function ortLagerhallen(){const R=rahmen('Lagerhallen mit Amphoren'),g=R.g;
  R.sch(0,0,13.2,0xd0c4a4,.08);for(let i=0;i<40;i++){const x=-11+(i%10)*2.4,z=-3.6+Math.floor(i/10)*2.6;if(Math.abs(x)<3&&z>4)continue;R.i('box',x+(i%3)*.2,.1,z,1.6,.04,1.1,[0xc8bca0,0xbcb094,0xd2c6aa][i%3],(i%4)*.05)}
  /* lange Halle hinten, kürzere Halle links (Front nach Osten) */
  haHalle(g,1,-8.2,20,6.4,3.8,0);R.kasten(1,-8.2,20.4,6.8);
  haHalle(g,-9.6,1.4,9,4.6,3.4,Math.PI/2);R.kasten(-9.6,1.4,5,9.4);
  /* Regale und Säcke in den Hallen */
  [-6,0,6].forEach(x=>haRegal(R,x+1,-10.3,5,0));for(let i=0;i<6;i++)haSack(R,-8.2+(i%3)*.7,-7+Math.floor(i/3)*.6,1,0.3);
  haRegal(R,-11,-.8,3.8,Math.PI/2);haRegal(R,-11,3.6,3.8,Math.PI/2);
  /* Amphoren-Stapel, Säcke, Kisten im Hof */
  haAmphFeld(R,8.4,-1.4,4,3,1);haAmphFeld(R,10.2,4.4,3,3,1.05,.2);haAmphFeld(R,11,-3.6,2,1,.9);
  for(let i=0;i<6;i++)haSack(R,-10.2+(i%3)*.8,-4.3+Math.floor(i/3)*.7,1);haSack(R,-9.8,-4,.9,.75);R.kasten(-9.4,-4,2.6,1.6);
  haKiste(R,5.8,7.2,1);haKiste(R,6.9,7.4,1,0,.3);haKiste(R,6.3,7.3,.9,.8,.1);haKiste(R,7.8,9,1,0,-.2);R.kasten(6.6,7.6,3.2,1.6);R.k(7.8,9,.7);
  /* große Waage, Schreiberin mit Wachstafel, Händler */
  haWaage(g,4.2,2,0);R.k(2.7,2,.3);R.k(5.7,2,.3);
  const sb=rroem(R,2.4,3.6,-.6,2,{frau:1,stola:0x3a6aa8});haTafel(sb);armSchwung(sb,'ar',.9,.25,3.5);
  const hd=rroem(R,6.2,3.6,-2.4,0,{toga:1,bart:1,bartf:0x6b4626});armSchwung(hd,'ar',.6,.4,1.2,1);
  /* Eselskarren mit Amphoren, Arbeiter lädt ab */
  const kr=karren(g,'amphoren');kr.position.set(-4.6,0,8.4);kr.rotation.y=Math.PI;R.kasten(-4.2,8.4,3.2,1.9);
  const es=eselM(g);es.position.set(-8,0,8.4);es.rotation.y=Math.PI;leben(es);R.k(-8,8.4,.9);R.k(-9,8.4,.6);
  const ab=rroem(R,-2.8,10,1.9,3,{schuerze:1});armSchwung(ab,'ar',1.6,.5,1.7);armSchwung(ab,'al',1.6,.5,1.7);
  /* Arbeiterin stapelt in der linken Halle */
  const st=rroem(R,-6.4,-.6,-Math.PI/2,4,{frau:1,tuch:0xe0a030});armSchwung(st,'ar',2.2,.5,1.4);armSchwung(st,'al',2,.4,1.4,1);
  /* Trägerinnen und Träger mit Amphoren auf der Schulter (laufen zwischen Halle, Karren und Stapeln) */
  haLaeufer(R,[[-5.4,-4],[1.6,-4.1],[1.2,.6],[-1.4,5.6],[-3.4,6],[-5,1]],2.1,0,5,{},'amph');
  haLaeufer(R,[[3,-4.2],[5.9,-4.3],[5.9,-.2],[3.4,.2]],1.8,3,1,{frau:1},'amph');
  haLaeufer(R,[[-1,-4.3],[3.4,-4.3],[2,-1],[-2,-.6]],1.6,1.5,6,{},'sack');
  /* Katze auf Mäusejagd */
  const kz=katzeM(g,0xd8902a);kz.position.set(1.6,0,-4.3);kz.rotation.y=-.4;leben(kz);
  /* Bäume und Rand */
  zypresse(...R.P(-12.2,-6),1);zypresse(...R.P(12.4,-5),1.1);busch(...R.P(-12,8.6),1);busch(...R.P(12,8),1.1);
  haRand(R,40,11,(x,z)=>!(Math.abs(x)<12&&z<-4)&&!(x<-7&&z<7))}

/* ==================== 2. Tretradkran ==================== */
function ortTretradkran(){const R=rahmen('Tretradkran'),g=R.g;
  /* Kai aus Steinplatten bis zum Ufer, Kaikante, Poller */
  R.sch(0,0,11,0xc8bc9c,.08);
  for(let x=-11;x<=10;x+=1.5){const ze=haUferZ(R.x+x,R.z,.45)-R.z,z1=-5;const L=z1-ze;R.i('box',x,.07,(ze+z1)/2,1.5,.1,L,(x/1.5)%2?0xc0b8a6:0xb4ac9a);R.i('box',x,.3,ze+.35,1.45,.5,.7,0xa8a090);if(Math.round(x/1.5)%3===0){R.i('cyl',x,.55,ze+1.4,.28,.8,.28,0x6a4a2a);R.k(x,ze+1.4,.35)}}
  /* großes Tretrad mit zwei Figuren */
  const W=grp(-4,0,-8.6,g),ow=grp(0,3.3,0,W);ow.rotation.y=Math.PI/2;const rw=grp(0,0,0,ow);
  [-1,1].forEach(s=>{const t=new THREE.Mesh(new THREE.TorusGeometry(2.9,.14,5,22),mat(0x7a4a2a));t.position.z=s*1;rw.add(t);for(let i=0;i<4;i++)box(5.8,.14,.14,0x6a4220,0,0,s*1,rw).rotation.z=i*Math.PI/4});
  for(let i=0;i<18;i++){const a=i/18*6.283;box(.2,.12,2.1,0x9a6a3a,Math.cos(a)*2.85,Math.sin(a)*2.85,0,rw).rotation.z=a}cyl(.18,2.9,0x5a3a22,0,0,0,rw).rotation.x=Math.PI/2;
  bewegt(rw,t=>{});
  [-1,1].forEach(s=>{haBalken(W,[s*1.6,0,-1.6],[s*1.6,3.4,0],.24,0x6a4220,true);haBalken(W,[s*1.6,0,1.6],[s*1.6,3.4,0],.24,0x6a4220,true);box(.3,.3,3.6,0x6a4220,s*1.6,.15,0,W)});
  const tw=[-.45,.45].map((z,i)=>{const m=roemer(-.15,z,Math.PI/2,i+2,{schuerze:i===1,frau:i===0},ow);m.g.position.y=-2.72;m.g.rotation.y=-Math.PI/2;armSchwung(m,'ar',.4,.3,4,i);haGehen(m,4,i*1.5);return m});
  R.kasten(-4,-8.6,3.8,6.4);
  /* Ausleger (zwei schräge Balken) bis über das Wasser, Haltetaue */
  const tip=[-4,11.4,-20.6];[-1,1].forEach(s=>{haBalken(g,[-4+s*1.3,.3,-11.4],[tip[0]+s*.22,tip[1],tip[2]],.34,0x7a5230,true);R.k(-4+s*1.3,-11.4,.4);haBalken(g,[-4+s*3,.3,-3],[tip[0]+s*.2,tip[1],tip[2]],.06,0x4a3a2a)});
  [3,6.5,9].forEach(y=>{const f=y/11.4,z=-11.4+(tip[2]+11.4)*f;box(2.6*(1-f)+.4,.18,.18,0x6a4220,-4,y,z,g)});
  [-1,1].forEach(s=>{box(.5,.5,.5,0x8a8278,-4+s*3,.25,-3,g);R.k(-4+s*3,-3,.4)});
  cyl(.3,.4,0x5a3a22,tip[0],tip[1]-.2,tip[2],g).rotation.z=Math.PI/2;haBalken(g,[tip[0],tip[1]-.3,tip[2]+.2],[-4,3.3,-8.6],.05,0x4a3a2a);
  /* Last: Netz mit Amphoren, geht auf und ab; das Rad dreht sich mit */
  const seil=box(.05,1,.05,0x4a3a2a,tip[0],0,tip[2],g),la=grp(tip[0],0,tip[2],g);sph(.75,0x8a6a42,0,0,0,la,1,.8,1);for(let i=0;i<4;i++){const a=amphore(Math.cos(i*1.57)*.35,Math.sin(i*1.57)*.35,la,.5);a.position.y=-.1}sph(.08,0x4a3a2a,0,.65,0,la);
  bewegt(la,t=>{const u=(1-Math.cos(t*.35))/2,y=1.15+u*6.2;la.position.y=y;seil.position.y=(tip[1]-.3+y+.6)/2;seil.scale.y=tip[1]-.3-y-.6;rw.rotation.z=u*6.2/2.9});seil.userData.keep=1;
  /* Flussboot unter dem Ausleger */
  const bo=flussboot(scene,1);bo.position.set(R.x+tip[0]+2.4,0,R.z+tip[2]);bewegt(bo,t=>{bo.position.y=Math.sin(t*1.2)*.05;bo.rotation.x=Math.sin(t*.9)*.03});
  /* Vorarbeiterin gibt Zeichen, Arbeiter am Führungsseil, Träger, Schreiber, Kind mit Hund */
  const va=rroem(R,-8.2,-12.2,-2.6,4,{frau:1,stola:0xb8442e});armSchwung(va,'ar',2.6,.4,1.6);
  const fs=rroem(R,-.6,-13.4,Math.PI-.3,5,{});armSchwung(fs,'ar',1.7,.3,1.1);armSchwung(fs,'al',1.6,.3,1.1,.5);haBalken(g,[-.4,2.2,-13.9],[tip[0]+.5,4.5,tip[2]+.4],.04,0x4a3a2a);
  haLaeufer(R,[[2,-6.4],[6.4,-6.6],[6.6,-10.6],[2.4,-11]],1.7,2,7,{},'amph');
  const sr=rroem(R,4.6,-2.2,-2.8,1,{toga:1});haTafel(sr);
  const ki=rroem(R,-7.4,-2.4,2.6,3,{kind:1,frau:1});armSchwung(ki,'ar',2.4,.5,3);const hu=hundM(g);hu.position.set(-6.4,0,-1);hu.rotation.y=2.4;leben(hu);R.k(-6.4,-1,.5);
  /* Waren am Kai: Amphoren, Steinblöcke, Kisten, Taurollen */
  haAmphFeld(R,4.4,-8.6,3,2,.95);for(let i=0;i<3;i++)R.i('box',7.6+(i%2)*1.2,.45+(i>1?.9:0),-5.4+(i>1?.6:0),1.1,.9,1,R_STEIN,.1*i);R.kasten(8.2,-5.2,2.6,1.4);
  haKiste(R,-8.6,-6.4,1);haKiste(R,-8.4,-5.2,.9);haKiste(R,-8.5,-5.8,.85,.8,.3);R.kasten(-8.5,-5.8,1.4,2.2);
  [[1.4,-14.2],[-9.6,-11]].forEach(p=>{const t=new THREE.Mesh(new THREE.TorusGeometry(.45,.12,5,12),mat(0xb8a070));t.rotation.x=Math.PI/2;t.position.set(p[0],.15,p[1]);g.add(t);R.i('cyl',p[0],.12,p[1],.3,.14,.3,0xb8a070)});
  for(let i=0;i<5;i++)haSack(R,7.4+(i%3)*.75,1.6+Math.floor(i/3)*.7,.95);R.kasten(8.1,1.9,2.4,1.6);
  pinie(...R.P(9.6,6.4),.9);busch(...R.P(-10,5.6),1);
  haRand(R,30,8.5,(x,z)=>z>-4)}

/* ==================== 3. Zollstation ==================== */
function ortZollstation(){const R=rahmen('Zollstation'),g=R.g;
  R.sch(0,0,11,0xd4c8a8,.08);for(let i=0;i<14;i++){const a=i/14*6.283;R.i('box',Math.cos(a)*4.4,.1,Math.sin(a)*4.4+1,1,.04,1,i%2?0xb8442e:0xc8bca0,-a)}
  /* Amtsgebäude mit Säulenvorbau und Giebel nach Süden */
  const H=grp(0,0,-7,g),w=7.2,d=5,hh=3.4;box(w+.6,.24,d+3,0xbcb29a,0,.12,1.2,H,true);box(w,hh,d,R_WEISS,0,hh/2,0,H,true);box(w+.1,.3,d+.1,0xc8b894,0,hh-.15,0,H);
  box(1.3,2.3,.08,0x6a4220,0,1.39,d/2+.03,H);[-2.4,2.4].forEach(x=>box(.7,.7,.08,0x3a2a1e,x,2.2,d/2+.03,H));[-1,1].forEach(s=>box(.08,.7,.7,0x3a2a1e,s*(w/2+.03),2.2,0,H));
  const rg=grp(0,0,1.1,H);rg.rotation.y=Math.PI/2;giebel(rg,d+2.4,w+.7,hh,R_ZIEGEL,R_WEISS,.4);haDreieck(H,0,hh,d/2+2.25,w+.3,(w+.7)/2*Math.tan(.4),.3,R_MARMOR);
  [-3,-1.1,1.1,3].forEach(x=>{saeule(H,x,d/2+1.95,hh-.4,.22,R_MARMOR);R.k(x,-7+d/2+1.95,.4)});box(w+.3,.4,.55,R_MARMOR,0,hh-.2,d/2+1.95,H);box(w+.3,.12,.6,R_ROT,0,hh-.45,d/2+1.95,H);
  R.kasten(0,-7,w+.4,d+.4);
  /* Tisch mit Waage und Münzen, zwei Beamte in Toga */
  tischL(g,0,.4,3.4,1.2,0x8a5a32);R.kasten(0,.4,3.6,1.4);const wg=grp(.9,1.01,.4,g);box(.08,.8,.08,R_BRONZE,0,.4,0,wg);box(1,.05,.05,R_BRONZE,0,.8,0,wg);[-1,1].forEach(s=>cyl(.18,.03,R_BRONZE,s*.45,.45,0,wg));
  for(let i=0;i<14;i++)R.i('cyl',-1.2+(i%5)*.12,1.03+Math.floor(i/5)*.035,.2+(i%3)*.13,.09,.03,.09,i%3?R_GOLD:0xc0c0c0);box(.8,.05,.5,0xd8b860,-.4,1.03,.55,g);
  const b1=rroem(R,-.9,-1.1,0,0,{toga:1,bart:1,bartf:0x8a8a8a});armSchwung(b1,'ar',1.2,.25,1.4);haTafel(b1);
  const b2=rroem(R,1,-1.1,-.1,3,{toga:1,frau:1,stola:R_PURPUR});armSchwung(b2,'ar',1.1,.35,1.9,1);
  /* wartende Händlerinnen und Händler mit Waren */
  const h1=rroem(R,-.8,1.9,Math.PI,1,{frau:1,tuch:0x3a6aa8,korb:1});armSchwung(h1,'al',.9,.2,1.2);
  const h2=rroem(R,1.2,2.2,Math.PI+.2,6,{bart:1});armSchwung(h2,'ar',1.4,.5,2.2,2);
  for(let i=0;i<4;i++)haSack(R,2.6+(i%2)*.7,2.6+Math.floor(i/2)*.6,.85);R.kasten(2.95,2.9,1.6,1.4);
  /* Waren warten auf die Prüfung: Amphoren, Kisten, Geldtruhe */
  haAmphFeld(R,-6.6,-1.6,3,2,1);haKiste(R,-6.4,1.4,1);haKiste(R,-5.3,1.6,.9,0,.4);haKiste(R,-6,1.5,.85,.8);R.kasten(-5.9,1.5,2.4,1.2);
  const tr=grp(-2.6,0,-1.8,g);box(1.2,.75,.8,0x6a3a22,0,.38,0,tr,true);box(1.24,.08,.84,R_BRONZE,0,.62,0,tr);box(1.24,.14,.84,0x5a3020,0,.82,-.1,tr).rotation.x=-.6;for(let i=0;i<8;i++)R.i('cyl',-2.9+(i%4)*.2,.78,-1.75+Math.floor(i/4)*.2,.08,.03,.08,R_GOLD);R.kasten(-2.6,-1.8,1.3,.9);
  /* Schranke an der Wagenspur (hebt und senkt sich), Wachsoldatin, Karren mit Esel wartet */
  const sp=grp(8.8,0,-.6,g);box(.4,1.5,.4,0x8a5a32,0,.75,0,sp,true);box(.3,.3,.3,0xb8442e,0,1.6,0,sp);const sb=grp(0,1.3,0,sp);box(4.4,.18,.18,0x9a6a3a,-2.2,0,0,sb);box(.5,.4,.4,0x5a5a5a,.4,0,0,sb);
  box(.3,.9,.3,0x8a5a32,4.4,.45,-.6,g);R.k(8.8,-.6,.4);R.k(4.4,-.6,.3);
  bewegt(sb,t=>{const u=Math.min(1,Math.max(0,Math.sin(t*.4)*1.6));sb.rotation.z=-u*1.25});
  const wa=rroem(R,9.4,1.4,-.9,2,{soldat:1,frau:1});armSchwung(wa,'ar',.4,.6,.4);
  const kr=karren(g,'saecke');kr.position.set(6.6,0,6.4);kr.rotation.y=Math.PI/2;R.kasten(6.6,6.6,1.9,3);
  const es=eselM(g);es.position.set(6.6,0,2.8);es.rotation.y=Math.PI/2;leben(es);R.k(6.6,2.8,.8);R.k(6.6,3.8,.6);
  const fu=rroem(R,4.8,3.4,-.6,7,{bart:1,bartf:0x4a3a2a});armSchwung(fu,'ar',.5,.3,1);
  /* Pflanzen */
  olive(...R.P(-8.6,4.6),1);olive(...R.P(8,-6.6),.9);zypresse(...R.P(-5.6,-9.2),1);zypresse(...R.P(5.6,-9.2),1);
  [[-4.6,-4],[4.6,-4]].forEach(p=>{const k=grp(p[0],0,p[1],g);cyl(.5,.7,R_TON,0,.35,0,k,true);R.i('sph',p[0],1,p[1],.6,.5,.6,0x4a8a3a);[0,1,2].forEach(i=>R.i('blm',p[0]+(i-1)*.3,1.35,p[1]+.2,.14,.1,.14,BLF[i+1]));R.k(p[0],p[1],.6)});
  haRand(R,32,9,(x,z)=>!(x>4&&z<8&&z>-2))}

/* ==================== 4. Fischmarkt am Kai ==================== */
function haStand(R,lx,lz,rot,col,fisch){const g=grp(lx,0,lz,R.g);g.rotation.y=rot;const c=Math.cos(rot),s=Math.sin(rot),P=(u,v)=>[lx+u*c+v*s,lz-u*s+v*c];
  box(3.2,.12,1.3,0x9a6a3a,0,.95,0,g,true);box(3.2,.85,.08,0x8a5a32,0,.47,.62,g);[-1,1].forEach(e=>[-1,1].forEach(f=>cyl(.06,2.75,0x6a4220,e*1.55,1.37,f*.62-.4,g)));
  const aw=grp(0,2.75,-.4,g);aw.rotation.x=.18;for(let i=0;i<5;i++)box(.7,.06,2.4,i%2?0xf6f2ea:col,-1.4+i*.7,0,0,aw);
  for(let i=0;i<(fisch||7);i++){const p=P(-1.25+i*.4,(i%2-.5)*.4);haFisch(R,p[0],1.07,p[1],rot+.3*(i%3-1),HA_FISCHF[i%6])}
  R.kasten(lx,lz,3.4,1.5,rot);return P}
function ortFischmarkt(){const R=rahmen('Fischmarkt am Kai'),g=R.g;
  R.sch(0,0,12,0xc8bea4,.08);for(let i=0;i<30;i++){const a=i/30*6.283,q=7.6+(i%2)*1.6;R.i('box',Math.cos(a)*q,.1,Math.sin(a)*q,1.2,.04,1,i%3?0xb4ac9a:0x9ab0b8,-a)}
  /* drei Stände mit Sonnendächern, Fisch auf den Tischen */
  const S=[[-6.6,-2,Math.PI/2,0x3a6aa8],[0,-7.4,0,0xb8442e],[6.8,-1.2,-Math.PI/2,0x6a8a3a]].map(q=>haStand(R,q[0],q[1],q[2],q[3]));
  /* Verkäuferinnen und Verkäufer hinter den Tischen */
  [[-8,-2,Math.PI/2,1,{frau:1,schuerze:1,tuch:0xf2ece0}],[0,-8.8,0,5,{schuerze:1,bart:1}],[8.2,-1.2,-Math.PI/2,3,{frau:1,schuerze:1}]].forEach((q,i)=>{const m=rroem(R,q[0],q[1],q[2],q[3],q[4]);armSchwung(m,'ar',1.2,.45,1.6+i*.3,i)});
  /* Kundschaft */
  const k1=rroem(R,-4.4,-1.2,-Math.PI/2+.3,4,{frau:1,stola:0xe0a030,korb:1});armSchwung(k1,'ar',1,.3,1.1);
  const k2=rroem(R,4.6,-.4,Math.PI/2-.2,0,{toga:1});armSchwung(k2,'al',1.3,.3,1.4);
  rroem(R,-1,-5.2,Math.PI,6,{kind:1});rroem(R,.9,-5.4,Math.PI+.2,2,{frau:1,tuch:0xb8442e});
  haLaeufer(R,[[-3.2,3.6],[-3.4,-3.6],[3.2,-4],[3.4,3.4]],1.5,1,7,{frau:1},'korb');
  /* Körbe mit Fisch, Fässer, Eimer, Netze */
  [[-7.6,1.6],[-7,2.6],[7.8,2],[2.8,-8.4],[-2.6,-8.6]].forEach((p,i)=>{const k=grp(p[0],0,p[1],g);cyl(.42,.5,0xc9a46a,0,.25,0,k,true);for(let j=0;j<4;j++)haFisch(R,p[0]+(j%2-.5)*.3,.52+j*.02,p[1]+(j>1?.15:-.15),j*.8,HA_FISCHF[(i+j)%6]);R.k(p[0],p[1],.5)});
  [[9.2,4.4],[-9.4,4.6]].forEach(p=>{fass(p[0],p[1],0x8a5a32,g);fass(p[0]+.9,p[1]+.5,0x7a4a2a,g);R.k(p[0]+.45,p[1]+.25,1)});
  [[-4,-9.6],[4.4,-9.8]].forEach(p=>{R.i('sph',p[0],.18,p[1],1.1,.25,.7,0x8a7a5a);R.i('sph',p[0]+.3,.32,p[1],.5,.15,.4,0x9a8a6a);R.k(p[0],p[1],.9)});
  /* Katze vor dem linken Stand, Möwen kreisen */
  const kz=katzeM(g,0xf2ece0);kz.position.set(-4.8,0,-3.4);kz.rotation.y=.6;leben(kz);
  flieger(R.x-2,R.z-4,6,8,0,.5,0xf4f4f0,0xf2a030);flieger(R.x+3,R.z-8,8,10,2,.42,0xf4f4f0,0xf2a030);flieger(R.x+8,R.z-12,5,9,4,.6,0xe8ecf0,0xf2a030);
  /* Fischerboot im Hafenbecken */
  const bo=haBoot(scene,0x6a4a2a);bo.position.set(87,0,113.4);bo.rotation.y=.15;const fi=roemer(-.4,0,-Math.PI/2,6,{bart:1,schuerze:1,s:1.1},bo);fi.g.position.y=.6;armSchwung(fi,'ar',1.4,.5,1.3);armSchwung(fi,'al',1.4,.5,1.3);
  bewegt(bo,t=>{bo.position.y=Math.sin(t*1.1)*.05;bo.rotation.z=Math.sin(t*.8)*.03});
  /* Möwe auf dem Poller, Pflanzen */
  [[8.4,-7.6],[-8.6,-7.4]].forEach((p,i)=>{cyl(.3,.8,0x6a4a2a,p[0],.4,p[1],g,true);R.k(p[0],p[1],.4);const v=vogelM(g,0xf4f4f0,0xb8c0c8,2.2);v.position.set(p[0],.8,p[1]);v.rotation.y=i*2});
  zypresse(...R.P(-11,-4),1);busch(...R.P(10.8,7.4),1);busch(...R.P(-11,7.8),1.1);
  haRand(R,30,10.2)}

/* ==================== 5. Werft für Flussboote ==================== */
function ortWerft(){const R=rahmen('Werft für Flussboote'),g=R.g;
  R.sch(0,0,13,0xc8b48a,.08);for(let i=0;i<70;i++){const a=nr()*6.283,q=nr()*12;R.i('box',Math.cos(a)*q,.1,Math.sin(a)*q,.3+nr()*.3,.03,.08,0xd8b888,a)}
  /* Helling: zwei Gleitbalken bis zum Wasser */
  const ze=haUferZ(R.x,R.z,.3)-R.z;[-1.3,1.3].forEach(x=>{R.i('box',x,.18,(ze+2)/2,.3,.2,2-ze,0x5a3a22)});for(let z=ze+.6;z<1.6;z+=1.4)R.i('box',0,.1,z,3.6,.12,.3,0x6a4a2a);
  /* Boot im Bau: Kiel, Spanten, untere Planken, Steven, Stützen */
  const B=grp(0,0,-5,g),K=0x9a6a3a;box(.3,.3,11,0x7a4a2a,0,.55,0,B,true);
  for(let i=0;i<11;i++){const z=-4.8+i*.96,f=1-Math.pow((z)/5.6,2),r=.6+1.1*f,t=new THREE.Mesh(new THREE.TorusGeometry(r,.1,4,10,Math.PI),mat(K));t.rotation.z=Math.PI;t.position.set(0,.55+r,z);B.add(t)}
  [-1,1].forEach(s=>{for(let j=0;j<2;j++){const p=box(.08,.26,7.6-j*1.6,0xb08050,s*(.55+j*.42),.62+j*.32,.2,B);p.rotation.z=s*(.5+j*.25)}});
  haBalken(B,[0,.5,5.4],[0,2.9,6.2],.3,0x7a4a2a);haBalken(B,[0,.5,-5.4],[0,2.4,-6],.3,0x7a4a2a);
  [-1,1].forEach(s=>[-3,0,3].forEach(z=>haBalken(B,[s*2.4,0,z],[s*1.5,1.6,z],.16,0x6a4220)));R.kasten(0,-5,5.2,12.4);
  /* Arbeiter hämmern an den Spanten */
  [[-2.9,-7.2,Math.PI/2,0],[2.9,-3.6,-Math.PI/2,5],[2.9,-7.8,-Math.PI/2,3]].forEach((q,i)=>{const m=rroem(R,q[0],q[1],q[2],q[3],{schuerze:1,frau:i===1});const h=grp(0,-.75,.1,m.ar);box(.08,.5,.08,0x6a4220,0,0,0,h);box(.3,.16,.16,0x4a4a4a,0,-.25,.05,h);armSchwung(m,'ar',1.6,.6,5.5,i*1.3)});
  /* Sägebock mit Stamm, zwei Sägende */
  const sg=grp(7.6,0,2.4,g);[-1.6,1.6].forEach(x=>{haBalken(sg,[x,0,-.8],[x,1.6,0],.18,0x6a4220);haBalken(sg,[x,0,.8],[x,1.6,0],.18,0x6a4220)});const st=cyl(.38,4.6,0x9a6a3a,0,1.95,0,sg,true);st.rotation.z=Math.PI/2;cyl(.36,.04,0xd8b888,2.3,1.95,0,sg).rotation.z=Math.PI/2;
  const sa=grp(.6,2.2,0,sg);box(.03,1.6,.5,0xc0c0c8,0,0,0,sa);box(.1,.1,.6,0x6a4220,0,.85,0,sa);bewegt(sa,t=>{sa.position.y=2.2+Math.sin(t*4)*.35});R.kasten(7.6,2.4,4.8,1.8);
  const s1=rroem(R,7.6+.6,1,Math.PI,6,{bart:1});armSchwung(s1,'ar',1.4,.3,4);armSchwung(s1,'al',1.4,.3,4);
  const s2=rroem(R,7.6+.6,3.8,0,2,{frau:1,schuerze:1});armSchwung(s2,'ar',1.4,.3,4,Math.PI);armSchwung(s2,'al',1.4,.3,4,Math.PI);
  /* Pechtopf über dem Feuer mit Rauch, Frau rührt */
  const fp=R.P(6.6,-5.6);feuer(fp[0],fp[1],.8);const pt=grp(6.6,0,-5.6,g);[0,2.1,4.2].forEach(a=>haBalken(pt,[Math.cos(a)*1.1,0,Math.sin(a)*1.1],[0,2.4,0],.1,0x4a3a2a));cyl(.5,.6,0x2a2a2a,0,1.3,0,pt);cyl(.44,.05,0x101010,0,1.61,0,pt);
  const pr=rroem(R,5.1,-4.2,2.3,4,{frau:1,tuch:0x6a8a3a});armSchwung(pr,'ar',1.5,.3,2);
  /* fertiges kleines Boot auf Böcken, Holzstapel, Werkbank */
  const fb=haBoot(g,0x3a6aa8,true);fb.position.set(-7.6,.5,-7.2);fb.rotation.y=Math.PI/2+.2;[-1.6,1.6].forEach(z=>box(1.6,.5,.3,0x6a4220,-7.6+z*.2,.25,-7.2+z,g));R.kasten(-7.6,-7.2,2.4,5.6,.2);
  holzstapel(-8.6,1.6,0,g);R.kasten(-8.6,1.6,2,3.2);holzstapel(-6,4.6,Math.PI/2,g);R.kasten(-6,4.6,3.2,2);
  for(let i=0;i<6;i++)R.i('box',-9.8+i*.02,.12+i*.14,-2.2,.5,.12,4.2,0xb08050,.05*i);R.kasten(-9.8,-2.2,.9,4.4);
  tischL(g,9.8,-2,2.6,1,0x8a5a32,Math.PI/2);R.kasten(9.8,-2,1.2,2.8);[[0,.2],[.2,-.5],[-.1,.7]].forEach((p,i)=>R.i('box',9.8+p[0],1.06,-2+p[1],.12,.1,.6,[0x4a4a4a,0x6a4220,0xc0c0c8][i],i));
  haLaeufer(R,[[-3.4,2.4],[-3.4,6.8],[3.6,6.8],[3.6,2.4]],1.6,2,1,{},'brett');
  const tau=new THREE.Mesh(new THREE.TorusGeometry(.5,.13,5,12),mat(0xb8a070));tau.rotation.x=Math.PI/2;tau.position.set(4.4,.15,-11);g.add(tau);R.k(4.4,-11,.6);
  [-1,1].forEach(s=>{cyl(.25,.7,0x6a4a2a,s*3.6,.35,ze+1.4,g);R.k(s*3.6,ze+1.4,.35)});
  platane(...R.P(-10.8,7.2),.9);busch(...R.P(11,8),1);
  haRand(R,28,10.4,(x,z)=>z>-3&&!(x<-3&&z<8))}

/* ==================== 6. Steinbrücke über den Fluss (Brückenkopf am Südufer) ==================== */
function ortSteinbruecke(){const R=rahmen('Steinbrücke über den Fluss'),g=R.g;
  R.sch(-4,0,9.5,0xa8b878,.06);
  /* Brückenkopf: Statuen auf Sockeln und kleiner Ehrenbogen am Südende der Brücke */
  if(HA_BR){const q=HA_BR,L=q.L;[-1,1].forEach(sg=>{let of=3.9;while(of<7&&wegAbstand(...q.W2(sg*of,L/2-.6))<1.1)of+=.3;const p=q.W2(sg*of,L/2-.6),s=grp(p[0],0,p[1]);s.rotation.y=q.th;box(1.5,1.5,1.5,R_MARMOR,0,.75,0,s,true);box(1.7,.2,1.7,0xd8d0c0,0,1.55,0,s);const m=roemer(0,0,Math.PI,sg>0?0:1,{toga:sg>0,frau:sg<0,stola:R_PURPUR,kranz:sg>0},s);m.g.position.y=1.65;m.g.traverse(o=>{if(o.isMesh)o.material=mat(0xe8e2d4)});if(sg>0)m.ar.rotation.x=-2.4;kreis(p[0],p[1],1.15)});
    const e0=q.W2(0,L/2+2.6),wb=haWegPkt(e0[0],e0[1]),S=wb.S,ap=S[wb.i],u=S[Math.max(0,wb.i-2)],v=S[Math.min(S.length-1,wb.i+2)],ath=Math.atan2(v[0]-u[0],v[1]-u[1]),A=grp(ap[0],0,ap[1]);A.rotation.y=ath;[-1,1].forEach(sg=>{box(1.1,4.4,1.2,R_STEIN,sg*3.1,2.2,0,A,true);box(1.3,.3,1.4,0xb8b0a0,sg*3.1,.15,0,A);kreis(ap[0]+sg*3.1*Math.cos(ath),ap[1]-sg*3.1*Math.sin(ath),.75)});
    box(7.4,1.3,1.2,R_STEIN,0,5,0,A,true);box(7.6,.2,1.4,0xb8b0a0,0,5.75,0,A);box(7.6,.2,1.4,0xb8b0a0,0,4.3,0,A);const bo=new THREE.Mesh(new THREE.TorusGeometry(2.55,.22,5,14,Math.PI),mat(0xd6cebe));bo.position.y=2;bo.scale.y=.85;A.add(bo);
    [-1,1].forEach(f=>box(2.2,.6,.06,R_ROT,0,5,f*.63,A));sph(.3,R_GOLD,0,6.1,0,A)}
  /* Uferstellen: Angler und Wäscherin */
  const ufer=(lz,d)=>{const wx=R.x+lz,wz=haUferZ(wx,R.z+12,0)+d;return haLok(R,wx,wz)};
  const a1=ufer(-9.4,1.5),a2=ufer(-4.6,1.6),wa=ufer(1.2,1.5);
  [[a1,0,1],[a2,1,0]].forEach((q,i)=>{const p=q[0];const m=rroem(R,p[0],p[1],Math.PI/2,i?6:3,i?{sitzt:1,y:.55,bart:1,bartf:0xd8d8d8,hr:0x8a8a8a}:{kind:1});if(i){hocker(g,p[0],p[1],.55);R.k(p[0],p[1],.6)}
    const rg=grp(p[0]+.4,i?1.6:1.5,p[1]+.15,g);rg.rotation.z=-.65;box(.06,4.2,.06,0x7a5a3a,0,2.1,0,rg);const sn=box(.012,2.2,.012,0xf0f0f0,0,0,0,g);sn.userData.keep=1;
    m.ar.rotation.x=-1.2;bewegt(rg,t=>{const a=-.65-Math.max(0,Math.sin(t*.6+i*2))*.25;rg.rotation.z=a;const tx=p[0]+.4+Math.sin(-a)*4.2,ty=(i?1.6:1.5)+Math.cos(a)*4.2;sn.position.set(tx,ty/2+.1,p[1]+.15);sn.scale.y=(ty-.2)/2.2})});
  [a1,a2].forEach(p=>{const k=grp(p[0]-.9,0,p[1]+.9,g);cyl(.3,.4,0xc9a46a,0,.2,0,k,true);sph(.1,HA_FISCHF[0],0,.42,0,k,1.6,.5,.7)});
  /* Wäscherin kniet am Ufer, Korb mit Wäsche, Waschstein; zweite Frau hängt Wäsche auf */
  const wf=rroem(R,wa[0],wa[1],Math.PI/2,4,{frau:1,tuch:0xe0a030,sitzt:1,y:.2});armSchwung(wf,'ar',1.3,.45,2.6);armSchwung(wf,'al',1.3,.45,2.6,Math.PI);R.k(wa[0],wa[1],.6);
  box(1,.3,.7,0x9a948a,wa[0]+.9,.15,wa[1],g);const wk=grp(wa[0]-.2,0,wa[1]+1.3,g);cyl(.4,.45,0xc9a46a,0,.22,0,wk,true);sph(.34,0xf2ece0,0,.45,0,wk,1,.5,1);sph(.2,0x3a6aa8,.15,.55,.1,wk,1,.5,1);R.k(wa[0]-.2,wa[1]+1.3,.5);
  const L1=[-3.4,-8.6],L2=[-3.4,-2.6];[L1,L2].forEach(p=>{cyl(.08,2.6,0x6a4a2a,p[0],1.3,p[1],g,true);R.k(p[0],p[1],.25)});box(.03,.03,6,0xd8d0c0,-3.4,2.45,-5.6,g);
  [0xf2ece0,0xb8442e,0x3a6aa8,0xe0a030].forEach((c,i)=>{const t=grp(-3.4,2.45,-7.6+i*1.3,g);box(.04,1,.9,c,0,-.5,0,t);bewegt(t,u=>{t.rotation.z=Math.sin(u*2+i)*.22})});
  const wh=rroem(R,-4.6,-4.6,Math.PI/2,1,{frau:1,stola:0x6a8a3a});armSchwung(wh,'ar',2.6,.3,1.6);armSchwung(wh,'al',2.4,.3,1.6,1);
  /* Händler mit Eselskarren will über die Brücke, Kind sitzt auf dem Karren */
  const kr=karren(scene,'amphoren');const kp=R.P(-5.2,3.4);kr.position.set(kp[0],0,kp[1]);kr.rotation.y=.15;sperrKasten(kp[0]+.3,kp[1],3.6,1.9,.15);
  const es=eselM(scene);const ep=R.P(-5.6,7.2);es.position.set(ep[0],0,ep[1]);es.rotation.y=.15;leben(es);kreis(ep[0],ep[1],.8);kreis(ep[0]+1,ep[1]-.15,.6);
  const ki=roemer(.3,0,Math.PI/2,5,{kind:1,sitzt:1},kr);ki.g.position.y=.3;armSchwung(ki,'ar',2.4,.5,2.6);
  const hd=rroem(R,-3.2,7.6,1.4,7,{bart:1,stola:0x8a5a32});armSchwung(hd,'ar',2.2,.6,2);
  /* alte Frau auf der Bank unter der Platane */
  platane(...R.P(-9.6,-1.6),1);const bk=grp(-7.4,0,-1.8,g);bk.rotation.y=Math.PI/2;box(2.4,.18,.7,R_STEIN,0,.55,0,bk,true);[-1,1].forEach(s=>box(.4,.55,.6,0xb8b0a0,s*.9,.27,0,bk));R.kasten(-7.4,-1.8,.9,2.6);
  const af=roemer(-7.4,-1.4,Math.PI/2,4,{frau:1,sitzt:1,y:.6,hr:0xd8d8d8,stola:0x8a5a9a},g);armSchwung(af,'ar',1,.25,1.2);
  /* Enten im Fluss */
  for(let i=0;i<3;i++){const e=haEnte(scene,i===0);const cx=R.x-6+i*.8,cz=haUferZ(R.x-6,R.z+12,0)-3.2;schwimm(e,cx,cz,4.2-i*.6,1.1,.25+i*.04,i*1.9,.1)}
  /* Schilf am Ufer, Blumen, Steine */
  for(let i=0;i<26;i++){const lz=-11+i*.75;if(Math.abs(lz-wa[1])<1.6||Math.abs(lz-a1[1])<1.2||Math.abs(lz-a2[1])<1.2)continue;const p=ufer(lz,.6+nr()*.8),h=1.3+nr()*.9;R.i('cyl',p[0],h/2,p[1],.04,h,.04,0x8a9a4a);R.i('con',p[0],h,p[1],.09,.36,.09,0x6a3a22)}
  haRand(R,34,6,(x,z)=>x<-1.5&&!(x>-6&&z>1&&z<9))}

function etappeHafen(){[ortLagerhallen,ortTretradkran,ortZollstation,ortFischmarkt,ortWerft,ortSteinbruecke].forEach(f=>{try{f()}catch(e){console.error('Fehler in etappeHafen/'+f.name+':',e)}})}
/* ---------- Teil 20-forum.js ---------- */
/* ==================== Gebiet Forum und Stadtmitte (Kürzel fo) ==================== */
/* Orte: Forum mit Säulenhalle, Basilika, Jupitertempel, Rathaus, Rednerbühne, Ladenstraße, Garküche mit Theke, Schule unter der Säulenhalle */

/* dreiseitiges Prisma (Giebel, Dach): Grundseite unten (Breite w, Höhe h), Länge d entlang z */
let FO_PR=null;
function foPrisma(par,w,h,d,col,x,y,z){if(!FO_PR){let G=new THREE.CylinderGeometry(1,1,1,3);G.rotateX(-Math.PI/2);G.translate(0,.5,0);G.scale(1/1.7320508,1/1.5,1);G=G.toNonIndexed();G.computeVertexNormals();FO_PR=G}return mesh(FO_PR,col,x,y,z,w,h,d,par,true)}
/* zweiseitiges Material (Innenseite von Rundbauten); Teil bleibt einzeln (nicht verschmolzen), sonst ginge die Innenseite verloren */
const FO_DS={};
function foDS(geo,col,x,y,z,par){const m=new THREE.Mesh(geo,FO_DS[col]||(FO_DS[col]=new THREE.MeshLambertMaterial({color:col,side:THREE.DoubleSide})));m.position.set(x,y,z);m.userData.keep=1;par.add(m);return m}
/* Figur läuft auf einer kleinen Ellipse (lokale Koordinaten des Orts), Beine und Arme schwingen */
function foLauf(R,cx,cz,rx,rz,v,ph,k,o){const w=grp(cx,0,cz,R.g),m=roemer(0,0,Math.PI/2,k,o||{},w);
  bewegt(w,t=>{const a=t*v+ph,vx=-Math.sin(a)*rx*v,vz=Math.cos(a)*rz*v,s=Math.sin(t*6.5+ph)*.5;w.position.set(cx+Math.cos(a)*rx,0,cz+Math.sin(a)*rz);w.rotation.y=Math.atan2(-vz,vx);m.bl.rotation.x=s;m.br.rotation.x=-s;m.al.rotation.x=-s*.6;m.ar.rotation.x=s*.6});return {w,m}}
/* Taube (grau), pickt auf Wunsch */
function foTaube(R,lx,lz,ry,pick,y){const v=vogelM(R.g,0x8a909c,0xb4b8c4,1.5);v.position.set(lx,y||.1,lz);v.rotation.y=ry||0;if(pick){const ph=lx*3+lz;bewegt(v,t=>{v.rotation.z=-Math.max(0,Math.sin(t*2.6+ph))*.6})}return v}
/* Steinbank mit Hindernis */
function foBank(R,lx,lz,rot,col){const b=grp(lx,0,lz,R.g);b.rotation.y=rot||0;col=col||0xd8cfbc;box(2.4,.16,.7,col,0,.5,0,b,true);[-1,1].forEach(s=>box(.3,.44,.6,col,s*.9,.22,0,b));R.kasten(lx,lz,2.5,.8,rot||0);return b}
/* Kübel mit Lorbeer (instanziert) */
function foKuebel(R,lx,lz,s){s=s||1;R.i('cyl',lx,.35*s,lz,.42*s,.7*s,.42*s,R_TON);R.i('cyl',lx,.72*s,lz,.46*s,.08*s,.46*s,0xa85a30);R.i('sph',lx,1.25*s,lz,.62*s,.7*s,.62*s,0x3f7a3a);R.i('blm',lx+.25*s,1.55*s,lz+.1*s,.38*s,.32*s,.38*s,0x4f8a44);R.k(lx,lz,.5*s)}
/* Altar aus Marmor mit Polstern, Girlande und Schale */
function foAltar(R,lx,lz,rot,s){s=s||1;const a=grp(lx,0,lz,R.g);a.rotation.y=rot||0;a.scale.setScalar(s);box(1.5,.25,1.1,R_MARMOR,0,.125,0,a,true);box(1.2,.9,.8,0xece4d4,0,.7,0,a,true);box(1.5,.2,1.1,R_MARMOR,0,1.25,0,a);
  [-1,1].forEach(q=>{cyl(.16,1.1,R_MARMOR,q*.6,1.45,0,a).rotation.x=Math.PI/2});box(1.24,.14,.06,0x4a8a3a,0,.95,.42,a);[-.35,0,.35].forEach(x=>sph(.07,0xe0605a,x,.95,.46,a));cyl(.3,.12,R_BRONZE,0,1.42,0,a);R.kasten(lx,lz,1.6*s,1.2*s,rot||0);return a}
/* Standbild auf Sockel (Marmor oder Bronze) */
function foStatue(R,lx,lz,rot,k,o,sh,col){col=col||0xe8e2d6;const st=grp(lx,0,lz,R.g);st.rotation.y=rot||0;box(1.2,sh,1.2,R_MARMOR,0,sh/2,0,st,true);box(1.45,.18,1.45,R_MARMOR,0,sh,0,st);box(1.45,.18,1.45,R_MARMOR,0,.09,0,st);
  const oo=Object.assign({},o||{},{y:sh+.09,j:col,h:col,haut:col,hr:col});if(oo.stola)oo.stola=col;if(oo.tuch)oo.tuch=col;const m=roemer(0,0,0,k,oo,st);R.k(lx,lz,.9);return m}
/* Säulenhalle: Säulen entlang einer Linie (ax 'x': entlang x bei z=fr; 'z': entlang z bei x=fr), Rückwand bei bk, Pultdach. Lokale Koordinaten des Orts. */
function foHalle(R,ax,a0,a1,fr,bk,h,cols,o){o=o||{};const g=R.g,sg=Math.sign(fr-bk),T=Math.abs(fr-bk),mt=(fr+bk)/2,X=ax==='x',dy=o.dy||0;
  const B=(lu,lv,hh,u,v,y,col,cast)=>X?box(lu,hh,lv,col,u,y,v,g,cast):box(lv,hh,lu,col,v,y,u,g,cast);
  const L=a1-a0,m=(a0+a1)/2,w0=o.w0!=null?o.w0:a0,Lw=a1-w0,mw=(w0+a1)/2,fy=o.fy||.24;
  B(L+.6,T+.8,fy,m,mt+sg*.2,fy/2,0xcdc2aa).receiveShadow=true;
  cols.forEach(u=>{const q=X?[u,fr]:[fr,u];saeule(g,q[0],q[1],h,.34);R.k(q[0],q[1],.5)});
  const e0=o.e0!=null?o.e0:Math.min.apply(null,cols)-.45,e1=Math.max.apply(null,cols)+.45;B(e1-e0,.9,.6,(e0+e1)/2,fr,h+.3,R_MARMOR,true);
  B(Lw+.6,.6,h+1.3,mw,bk,(h+1.3)/2,o.wand||R_PUTZ,true);{const q=X?[mw,bk]:[bk,mw];R.kasten(q[0],q[1],X?Lw+.6:.9,X?.9:Lw+.6)}
  B(Lw+.6,.04,1.2,mw,bk+sg*.32,.84,0xa8402e);B(Lw+.6,.04,.12,mw,bk+sg*.32,1.5,R_OCKER);
  for(let u=w0+2.6;u<a1-1.2;u+=5.2)B(1.3,.06,2.3,u,bk+sg*.33,1.39,0x5a3a22);
  /* Außenseite der Rückwand: Sockel, Lisenen, kleine Fenster oben */
  {const v=bk-sg*.31,v2=bk-sg*.33;B(Lw+.6,.06,.5,mw,bk-sg*.31,.25,0xb8a888);for(let u=w0+.3;u<=a1+.01;u+=2.6)R.i('box',X?u:v,(h+1.3)/2,X?v:u,X?.4:.1,h+1.3,X?.1:.4,0xdccfb2);
    for(let u=w0+1.6;u<a1-.4;u+=2.6)R.i('box',X?u:v2,h-.3,X?v2:u,X?.5:.06,.6,X?.06:.5,0x3a2a1e)}
  B(L+.6,T+.2,.06,m,mt,h+.66+dy,0xe8dcc4);
  const r=B(L+1.6,T+1.8,.22,m,mt,h+1.05+dy,R_ZIEGEL,true);if(X)r.rotation.x=sg*.14;else r.rotation.z=-sg*.14;return r}

/* ---------- 1. Forum mit Säulenhalle ---------- */
function ortForum(){const R=rahmen('Forum mit Säulenhalle'),g=R.g;
  /* Pflaster mit Plattenmuster, Band aus roten und weißen Platten um das Reiterstandbild */
  R.sch(0,0,15.6,0xd6ccb6,.1);
  for(let x=-13.2;x<=13.3;x+=2.2)for(let z=-7.7;z<=15.2;z+=2.2){if(Math.hypot(x,z)>15.1||(Math.round(x/2.2)+Math.round(z/2.2))%2)continue;R.i('box',x,.11,z,2.1,.03,2.1,0xc6baa0)}
  for(let i=0;i<22;i++){const a=i/22*6.283;R.i('box',Math.cos(a)*4.4,.12,-1+Math.sin(a)*4.4,1.2,.04,.6,i%2?0x9a3a2e:0xece4d2,-a)}
  /* Säulenhallen an drei Seiten (Nord, West, Ost), begehbar; nur Säulen und Rückwände sperren */
  foHalle(R,'x',-14.4,14.4,-8.6,-12.2,5.2,[-10.5,-7.5,-4.5,-1.5,1.5,4.5,7.5,10.5]);
  foHalle(R,'z',-8.6,6.4,-10.5,-14.1,5.2,[-5.7,-2.8,.1,3,5.9],{w0:-12.2,e0:-8.15,fy:.2,dy:.06});
  foHalle(R,'z',-8.6,6.4,10.5,14.1,5.2,[-5.7,-2.8,.1,3,5.9],{w0:-12.2,e0:-8.15,fy:.2,dy:.06});
  /* Reiterstandbild aus Bronze auf hohem Sockel */
  box(3.2,.3,5.4,R_MARMOR,0,.25,-1,g,true);box(2.6,2.7,4.8,0xeae2d2,0,1.7,-1,g,true);box(3.1,.3,5.3,R_MARMOR,0,3.15,-1,g,true);box(2.62,.5,.04,R_GOLD,0,2.2,1.42,g);
  const rs=grp(0,3.3,-1,g);rs.rotation.y=-Math.PI/2;const pf=pferdM(rs,0x9a7a3e,0x7a5a2a);pf.position.x=-.2;
  const rr=roemer(0,0,Math.PI/2,0,{sitzt:1,y:2.15,j:R_BRONZE,h:0x9a7a3e,haut:0xa8864a,hr:0x7a5a2a,kranz:1},rs);rr.ar.rotation.x=-2.3;R.kasten(0,-1,3.4,5.6);
  /* zwei kleine Altäre, einer mit Weihrauch */
  foAltar(R,-6.2,-5.6,0);foAltar(R,6.2,-5.6,0);rauch(g,6.2,1.5,-5.6);
  /* Menschen im Gespräch */
  const a1=rroem(R,-6.4,1.4,Math.PI/2-.2,0,{toga:1});armSchwung(a1,'ar',1.2,.35,2.2);rroem(R,-4.8,1.9,-Math.PI/2-.2,1,{frau:1,stola:0x3a6aa8});
  const b1=rroem(R,6,2.2,Math.PI/2+.3,2,{toga:1,bart:1,bartf:0x6a6a6a});armSchwung(b1,'al',1.3,.4,1.8,1);rroem(R,7.6,3.4,Math.PI+.6,3,{frau:1,tuch:0xe0a030});
  /* Händlerin mit Korb, daneben Körbe mit Brot und Äpfeln */
  rroem(R,9.2,-3.6,-.5,6,{frau:1,korb:1,schuerze:1,tuch:0xc8402e});korb(10.2,-2.8,0xc8903a,g);korb(10.4,-4.4,0xd83a2a,g);R.k(10.3,-3.6,1);
  /* Kinder spielen mit einem Reifen */
  const kl=foLauf(R,-7.2,9.6,2.6,1.7,.95,0,4,{kind:1});const hp=grp(0,0,0,g),hr=new THREE.Mesh(new THREE.TorusGeometry(.42,.045,5,14),mat(0x8a5a32));hr.position.y=.47;hp.add(hr);
  bewegt(hp,t=>{const a=t*.95+.7,vx=-Math.sin(a)*2.6,vz=Math.cos(a)*1.7;hp.position.set(-7.2+Math.cos(a)*2.6,0,9.6+Math.sin(a)*1.7);hp.rotation.y=Math.atan2(-vz,vx);hr.rotation.z=-t*4.5});
  const kz=rroem(R,-10.8,9.6,Math.PI/2+.4,1,{kind:1,frau:1});armSchwung(kz,'ar',1.5,.5,5);armSchwung(kz,'al',1.5,.5,5,Math.PI);
  /* älterer Mann liest auf einer Bank in der Osthalle; Standbilder in den Hallen */
  foBank(R,13.25,-.6,-Math.PI/2);roemer(13.05,-.6,-Math.PI/2,4,{toga:1,sitzt:1,y:.42,bart:1,arme:1.1},g);
  R.i('sph',12.2,1.62,-.6,.12,.12,.45,0xf0e6c8);
  foStatue(R,-13.3,-2.6,Math.PI/2,7,{toga:1},1.6);foStatue(R,13.3,3.8,-Math.PI/2,1,{frau:1,stola:1},1.6);foBank(R,-13.25,2.6,Math.PI/2);foBank(R,-4,-11.4,0);foBank(R,4,-11.4,0);
  /* Tauben auf dem Platz und darüber */
  foTaube(R,2.8,6.2,.4,1);foTaube(R,3.9,7.3,2.2,1);foTaube(R,-3,5.2,-1,0);foTaube(R,4.4,5.1,3.6,1);
  flieger(R.x,R.z-1,8,9,0,.28,0x9aa0aa,0xc8ccd4);flieger(R.x+1,R.z,6,10.5,3,-.33,0x8a909a,0xb8bcc4);
  /* Lorbeer in Kübeln, Zypressen und Büsche außen */
  [[-9.4,-7.2],[9.4,-7.2],[-9.6,7.6],[9.6,7.6]].forEach(q=>foKuebel(R,q[0],q[1]));
  [[-13.4,12],[13.6,11.8]].forEach(q=>{const p=R.P(q[0],q[1]);zypresse(p[0],p[1],1.1)});
  for(let z=-9;z<=6;z+=3){const p=R.P(-15.8,z),q=R.P(15.8,z);busch(p[0],p[1],.9);busch(q[0],q[1],.85)}
  for(let x=-11;x<=9;x+=2.5){const p=R.P(x,-13.5);busch(p[0],p[1],.6)}}

/* ---------- 2. Basilika ---------- */
function ortBasilika(){const R=rahmen('Basilika'),g=R.g,S=0xe4dccb;
  /* Marmorboden mit Plattenmuster, Stufe vorn */
  box(22.6,.16,15.4,0xe2d8c2,0,.08,-1.9,g).receiveShadow=true;box(22.6,.1,1.2,S,0,.05,6.4,g);
  for(let x=-10;x<=10.1;x+=2)for(let z=-8.4;z<=4.7;z+=2){const n=Math.abs(x)<4.5;if((Math.round(x/2)+Math.round(z/2))%2)R.i('box',x,.175,z,1.9,.02,1.9,n?0x7a8a78:0xc0b098)}
  /* Außenmauern mit Fenstern, Rückwand mit Öffnung zur Apsis */
  [-1,1].forEach(s=>{box(.6,7,14.6,R_PUTZ,s*11,3.5,-2.1,g,true);box(.8,.4,15,R_MARMOR,s*11,7.1,-2.1,g);[-7,-4,-1,2].forEach(z=>{box(.08,1.7,1.1,0x2a2018,s*11.32,4.6,z,g);box(.04,1.2,1.1,0x2a2018,s*10.68,4.6,z,g)});box(.04,1.2,14.2,0xa8402e,s*10.68,.76,-2.1,g);R.kasten(s*11,-2.1,.9,14.6)});
  [-1,1].forEach(s=>{box(7.7,7,.6,R_PUTZ,s*7.45,3.5,-9.4,g,true);box(7.7,1.2,.04,0xa8402e,s*7.45,.76,-9.08,g);R.kasten(s*7.45,-9.4,7.7,.9)});
  /* Säulenreihen innen und vorn, Gebälk */
  [-1,1].forEach(s=>{[-6.4,-3.2,0,3.2].forEach(z=>{saeule(g,s*5,z,7,.45);R.k(s*5,z,.62)});[5,8].forEach(x=>{saeule(g,s*x,5.2,7,.45);R.k(s*x,5.2,.62)});box(1,.8,14.6,R_MARMOR,s*5,7.4,-2.1,g,true)});
  box(22.6,.8,1,R_MARMOR,0,7.4,5.2,g,true);
  /* erhöhtes Mittelschiff mit Fensterreihe, Satteldach mit Giebel */
  [-1,1].forEach(s=>{box(.5,3.2,14.6,R_PUTZ,s*5,9.4,-2.1,g,true);[-7.6,-5,-2.4,.2,2.8].forEach(z=>R.i('box',s*5,9.5,z,.62,1.3,1,0x2a2018))});
  box(10,3.2,.4,R_PUTZ,0,9.4,5.2,g,true);[-3,0,3].forEach(x=>box(1,1.3,.46,0x2a2018,x,9.5,5.2,g));
  /* Dächer in eigener Gruppe: ausblenden, wenn die Spielfigur in der Halle steht */const dg=grp(0,0,0,g);dg.userData.keep=1;{const o=R.P(0,0),ex=R.P(1,0),ez=R.P(0,1),ux=[ex[0]-o[0],ex[1]-o[1]],uz=[ez[0]-o[0],ez[1]-o[1]];bewegt(dg,()=>{const dx=spieler.position.x-o[0],dz=spieler.position.z-o[1],lx=dx*ux[0]+dz*ux[1],lz=dx*uz[0]+dz*uz[1],v=!(Math.abs(lx)<11.5&&lz>-10&&lz<6);if(dg.visible!==v)dg.visible=v})}
  foPrisma(dg,11.6,2.6,15.4,R_ZIEGEL,0,11,-2.1);foPrisma(dg,10.6,2.3,.3,R_MARMOR,0,11.02,5.5);box(11.4,.3,.6,R_MARMOR,0,11,5.3,dg);
  /* Pultdächer der Seitenschiffe, Decke */
  [-1,1].forEach(s=>{const r=box(6.9,.22,15.4,R_ZIEGEL,s*8.2,7.95,-2.1,dg,true);r.rotation.z=-s*.12;box(5.6,.06,14.4,0xe8dcc4,s*8,7.32,-2.1,dg)});
  /* Apsis: Halbrund mit Halbkuppel, innen bemalt */
  foDS(new THREE.CylinderGeometry(3.7,3.7,7,14,1,true,Math.PI/2,Math.PI),R_PUTZ,0,3.5,-9.4,g);
  const ku=new THREE.Mesh(new THREE.SphereGeometry(3.75,14,6,Math.PI,Math.PI,0,Math.PI/2),mat(R_ZIEGEL));ku.position.set(0,7,-9.4);g.add(ku);
  const ki=new THREE.Mesh(new THREE.SphereGeometry(3.68,14,6,Math.PI,Math.PI,0,Math.PI/2),new THREE.MeshLambertMaterial({color:0x4a6a9a,side:THREE.BackSide}));ki.position.set(0,7,-9.4);ki.userData.keep=1;g.add(ki);
  /* Podest der Richterinnen und Richter */
  const po=new THREE.Mesh(new THREE.CylinderGeometry(3.5,3.5,.9,14,1,false,Math.PI/2,Math.PI),mat(S));po.position.set(0,.61,-9.4);g.add(po);box(7.2,.9,2.2,S,0,.61,-8.3,g,true);box(7.4,.08,2.3,R_MARMOR,0,1.08,-8.3,g);box(3.6,.45,.7,S,0,.38,-6.85,g);
  [-1.3,1.3].forEach((x,i)=>{const c=grp(x,1.12,-9.6,g);box(.9,.1,.6,0xf0e6c8,0,.5,0,c);[-1,1].forEach(s=>{const l=box(.06,.62,.06,R_GOLD,s*.38,.25,0,c);l.rotation.x=.5;const l2=box(.06,.62,.06,R_GOLD,s*.38,.25,0,c);l2.rotation.x=-.5})});
  const ri1=roemer(-1.3,-9.55,0,1,{frau:1,toga:1,stola:R_PURPUR,sitzt:1,y:1.47},g);const ri2=roemer(1.3,-9.55,0,4,{toga:1,bart:1,bartf:0x8a8a8a,sitzt:1,y:1.47},g);armSchwung(ri2,'ar',1.1,.35,1.6);
  roemer(3,-8.3,-.5,6,{frau:1,y:1.12,arme:.9},g);box(.5,.05,.36,0x6a4220,3.05,2.25,-7.9,g);
  foStatue(R,0,-11.8,0,7,{toga:1,kranz:1},1.1+1.06,0xe8e2d6);
  R.kasten(0,-10,7.6,6.6);
  /* Menschen in der Halle: Anwältin vor dem Podest, Zuhörende, Händler im Seitenschiff, Schreiber am Tisch */
  const an=rroem(R,-1.6,-5.2,Math.PI,2,{frau:1,toga:1});armSchwung(an,'ar',1.7,.5,2.1);
  rroem(R,2.6,-4.2,Math.PI-.4,5,{frau:1,tuch:0x6a8a3a});
  const h1=rroem(R,-8,-1.4,.3,0,{bart:1,bartf:0x4a3a2a});armSchwung(h1,'ar',1.2,.3,2.4);rroem(R,-7.4,.4,Math.PI-.2,6,{frau:1,stola:0xc86a3a});
  tischL(g,8.2,-4,1.4,.8,0x8a5a32);R.kasten(8.2,-4,1.5,.9);hocker(g,8.2,-3.1,.55);const sb=roemer(8.2,-3.1,Math.PI,3,{sitzt:1,y:.5,arme:1},g);armSchwung(sb,'ar',.95,.12,5);R.k(8.2,-3,.55);
  R.i('box',8.1,1.04,-3.95,.5,.04,.36,0x3a2a1e);R.i('box',8.6,1.04,-4.1,.4,.04,.3,0x6a4220);
  foLauf(R,0,-.6,1.2,3,.35,0,5,{frau:1,stola:0x2a6aa8});foLauf(R,0,-.6,1.2,3,.35,-.45,2,{kind:1});
  /* Bänke, Leuchter aus Bronze mit Flamme */
  foBank(R,-10.25,-6,Math.PI/2);foBank(R,10.25,1.4,-Math.PI/2);
  [-3.6,3.6].forEach((x,i)=>{cyl(.07,2.6,R_BRONZE,x,1.46,-6.7,g,true);cyl(.4,.08,R_BRONZE,x,.2,-6.7,g);cyl(.28,.16,R_BRONZE,x,2.8,-6.7,g);const f=cone(.16,.42,0xf6a020,x,3.08,-6.7,g);bewegt(f,t=>{f.scale.set(.16,.42+Math.sin(t*9+i*2)*.1,.16)});R.k(x,-6.7,.42)});
  /* Außenwände: Lisenen und Sockel, Lisenen um die Apsis, Fenster hinten */
  for(let x=-11;x<=11.1;x+=2.2){if(Math.abs(x)<3.4)continue;R.i('box',x,3.5,-9.72,.45,7,.1,0xdccfb2);if(Math.abs(x)>4.5&&Math.abs(x)<10)R.i('box',x+1.1,4.6,-9.72,.7,1.3,.06,0x2a2018)}
  [-1,1].forEach(s=>{for(let z=-9.4;z<=5.3;z+=1.5)R.i('box',s*11.32,3.5,z,.1,7,.4,0xdccfb2);R.i('box',s*11.33,.25,-2.1,.06,.5,14.6,0xb8a888)});
  for(let i=1;i<8;i++){const a=Math.PI+i/8*Math.PI;R.i('box',Math.cos(a)*3.76,3.5,-9.4+Math.sin(a)*3.76,.4,7,.12,0xdccfb2,-a-Math.PI/2)}
  [[-8,-11.2],[-5.4,-11.6],[5.4,-11.6],[8,-11.2]].forEach(q=>{const p=R.P(q[0],q[1]);busch(p[0],p[1],.7)});
  /* außen: Zypressen und Büsche, Tauben auf der Stufe */
  [[-12.6,6.4],[12.6,6.4]].forEach(q=>{const p=R.P(q[0],q[1]);zypresse(p[0],p[1],1.15)});
  for(let z=-7;z<=3;z+=2.6){[-1,1].forEach(s=>{const p=R.P(s*12.4,z);busch(p[0],p[1],.75)})}
  foTaube(R,3.6,6.6,.6,1,.1);foTaube(R,-4,6.9,2.6,0,.1)}

/* ---------- 3. Jupitertempel (Eingang Ost) ---------- */
function ortJupiter(){const R=rahmen('Jupitertempel'),g=R.g,S=0xe6dcc8;
  /* heiliger Bezirk: Pflaster */
  R.sch(0,-2,12.4,0xd8cfba,.1);for(let i=0;i<40;i++){const a=nr()*6.283,q=6+nr()*6;R.i('box',Math.cos(a)*q,.11,-2+Math.sin(a)*q,1.1,.03,.8,0xc8bca4,a)}
  /* hoher Sockel mit Gesims, breite Treppe vorn mit Wangen */
  box(10.6,3,13,S,0,1.5,-6,g,true);box(11.1,.35,13.5,R_MARMOR,0,.17,-6,g);box(11.1,.3,13.5,R_MARMOR,0,3,-6,g);
  for(let i=0;i<7;i++)box(7.6,.43,(7-i)*.52,R_MARMOR,0,.215+i*.43,.5+(7-i)*.26,g,true);
  [-1,1].forEach(s=>{box(1,3.1,3.8,S,s*4.3,1.55,2.4,g,true);box(1.1,.25,3.9,R_MARMOR,s*4.3,3.15,2.4,g)});
  /* Säulenhalle vorn (6 Säulen) und an den Seiten, Cella mit Bronzetür */
  const tp=grp(0,3.15,0,g);
  [-4.25,-2.55,-.85,.85,2.55,4.25].forEach(x=>saeule(tp,x,-.6,6.4,.38));[-1,1].forEach(s=>[-2.6,-4.6].forEach(z=>saeule(tp,s*4.25,z,6.4,.38)));
  box(8.4,6.4,7.6,0xefe7d8,0,3.2,-8.6,tp,true);box(2.2,3.9,.12,R_BRONZE,0,1.95,-4.76,tp);box(.08,3.9,.14,0x7a5a2a,0,1.95,-4.7,tp);box(2.8,.4,.2,R_MARMOR,0,4.05,-4.76,tp);
  [-1,1].forEach(s=>box(.5,6.4,.3,R_MARMOR,s*4,3.2,-4.75,tp));
  box(10.3,.9,12.8,R_MARMOR,0,6.85,-6.1,tp,true);box(10.4,.36,12.9,0xd8c8a0,0,6.85,-6.1,tp);
  /* Dach, Giebel mit bemaltem Relief (Adler, liegende Figuren), Figuren auf den Giebelecken */
  foPrisma(tp,11,2.6,13.4,R_ZIEGEL,0,7.3,-6.1);foPrisma(tp,10.5,2.4,.32,R_MARMOR,0,7.3,.55);foPrisma(tp,8.4,1.7,.1,0x5a7ab0,0,7.55,.75);
  {const ad=grp(0,8.05,.84,tp);sph(.32,R_GOLD,0,0,0,ad,1,1.2,.5);sph(.17,R_GOLD,0,.42,0,ad);cone(.06,.2,0xe0a030,0,.42,.16,ad).rotation.x=Math.PI/2;[-1,1].forEach(s=>{const fl=box(1.1,.32,.08,R_GOLD,s*.6,.2,0,ad);fl.rotation.z=s*.35})}
  [-1,1].forEach(s=>{const l=grp(s*2.6,7.75,.84,tp);sph(.22,0xf2ece0,0,.25,0,l);box(1.4,.36,.1,0xf2ece0,-s*.3,0,0,l);box(.5,.34,.1,0xc8402e,s*.4,.1,0,l)});
  sph(.35,R_GOLD,0,9.85,.5,tp);[-1,1].forEach(s=>{cone(.28,.7,R_GOLD,s*5,7.7,.5,tp)});
  R.kasten(0,-4.2,11.2,16.8);
  /* Altar vor der Treppe mit duftendem Weihrauch und kleiner Flamme */
  foAltar(R,0,5.5,0,1.15);rauch(g,0,1.75,5.5);const fl=cone(.2,.5,0xf6a020,0,1.85,5.5,g);bewegt(fl,t=>{fl.scale.set(.2+Math.sin(t*7)*.03,.5+Math.sin(t*11)*.12,.2)});
  /* Dreifuß mit Räucherschale */
  {const d=grp(-5.6,0,6.4,g);[0,2.1,4.2].forEach(a=>{const b=cyl(.05,1.3,R_BRONZE,Math.cos(a)*.32,.62,Math.sin(a)*.32,d);b.rotation.set(Math.sin(a)*.2,0,-Math.cos(a)*.2)});cyl(.4,.18,R_BRONZE,0,1.3,0,d);sph(.22,0xe8804a,0,1.4,0,d,1,.4,1);R.k(-5.6,6.4,.5)}
  /* Priesterin und Priester, Flötenspielerin, Besucherinnen mit Blumen und Obst */
  const pi=rroem(R,-2.1,5.5,Math.PI/2,3,{frau:1,stola:0xf6f2ea,tuch:0xf6f2ea});pi.al.rotation.x=-1.9;armSchwung(pi,'ar',1.9,.3,1.3);
  const pr=rroem(R,2.2,5.6,-Math.PI/2,0,{toga:1,tuch:0xf6f2ea,kranz:1});armSchwung(pr,'ar',1.2,.35,2.4);
  const fs=rroem(R,-4.2,3.6,Math.PI/2-.4,6,{frau:1,kranz:1});fs.al.rotation.x=-1.6;fs.ar.rotation.x=-1.5;cyl(.04,.7,0x9a6a3a,0,-.7,.32,fs.ar).rotation.x=1.2;armSchwung(fs,'al',1.55,.1,6);
  const be=rroem(R,4.4,8.6,-Math.PI/2-.4,1,{frau:1,korb:1,tuch:0xe0605a});rroem(R,-3.6,8.6,Math.PI-.4,5,{kind:1,frau:1,kranz:1});
  /* Zypressen, Lorbeer, Blumen am Rand; Tauben auf dem Sockelgesims */
  [[-6.8,1.4],[6.8,1.4],[-7.2,-6],[7.2,-6],[-6.8,-12],[6.8,-12]].forEach(q=>{const p=R.P(q[0],q[1]);zypresse(p[0],p[1],1)});
  [[-6.4,8.6],[6.4,6.4]].forEach(q=>foKuebel(R,q[0],q[1],.9));
  for(let i=0;i<30;i++){const s=i%2?1:-1,z=-12+(i>>1)*.95,x=s*(6+nr()*.6);R.i('cyl',x,.2,z,.03,.4,.03,0x3f9a46);R.i('blm',x,.44,z,.14,.1,.14,BLF[i%6])}
  foTaube(R,-3.4,1.1,-1,0,3.16);foTaube(R,2.8,.9,1,1,3.16)}

/* ---------- 4. Rathaus (Curia) ---------- */
function ortRathaus(){const R=rahmen('Rathaus'),g=R.g,Z=0xb8603e;
  R.sch(0,-.5,10.6,0xd4cab4,.1);for(let i=0;i<26;i++){const a=nr()*6.283,q=4+nr()*6;R.i('box',Math.cos(a)*q,.11,-.5+Math.sin(a)*q,1,.03,.8,0xc4b8a0,a)}
  /* Ziegelbau mit verputzter Front, Gesims, Satteldach, Giebel mit Rundfenster */
  box(12,8.5,9,Z,0,4.25,-4.5,g,true);for(let y=1;y<8;y+=1.1)R.i('box',0,y,-4.5,12.06,.08,9.06,0x9a4a30);
  box(12.1,8.4,.12,0xeadcc0,0,4.2,.02,g);box(12.6,.45,9.6,R_MARMOR,0,8.5,-4.5,g,true);box(12.2,.35,.25,R_MARMOR,0,.17,.1,g);
  foPrisma(g,12.8,2.6,9.6,R_ZIEGEL,0,8.72,-4.5);foPrisma(g,12.3,2.4,.25,0xeadcc0,0,8.72,.3);{const rf=cyl(.5,.1,0x2a2018,0,9.5,.45,g);rf.rotation.x=Math.PI/2}
  /* hohe Bronzetür mit Nagelköpfen, Marmorrahmen, drei Fenster oben */
  box(3.2,5,.2,R_MARMOR,0,3.4,.1,g);box(2.6,4.4,.16,R_BRONZE,0,3.1,.18,g);box(.06,4.4,.2,0x7a5a2a,0,3.1,.2,g);
  for(let i=0;i<5;i++)for(let j=0;j<2;j++)R.i('sph',(j?.65:-.65),1.6+i*.75,.28,.07,.07,.07,R_GOLD);
  [-3.4,0,3.4].forEach(x=>{box(1.8,2.1,.14,R_MARMOR,x,6.8,.08,g);box(1.4,1.7,.16,0x2a2018,x,6.8,.1,g)});
  [-1,1].forEach(s=>{box(.5,8.4,.3,0xe2d4b6,s*5.7,4.2,.12,g);[-6.5,-3,-.5].forEach(z=>box(.08,1.6,1,0x2a2018,s*6.04,5.2,z-1.5,g))});
  /* Stufen */
  for(let i=0;i<3;i++)box(10,.3,(3-i)*.7,R_MARMOR,0,.15+.3*i,(3-i)*.35,g,true);
  R.kasten(0,-4.5,12.6,9.4);R.kasten(0,1.05,10,2.1);
  /* Ratsfrauen und Ratsherren in der Toga im Gespräch, auf den Stufen und davor */
  const r1=roemer(-3.4,1.05,Math.PI/2,0,{toga:1,y:.6,bart:1,bartf:0x8a8a8a},g);armSchwung(r1,'ar',1.3,.35,1.9);roemer(-2.1,1.05,-Math.PI/2,3,{frau:1,toga:1,stola:R_PURPUR,y:.6},g);
  const r3=roemer(3.6,1.75,-Math.PI/2-.3,2,{toga:1,y:.3},g);armSchwung(r3,'al',1.5,.4,2.3,1);roemer(4.5,.4,Math.PI,5,{toga:1,y:.9},g);
  const r5=rroem(R,-5.6,4,.4,1,{frau:1,toga:1});armSchwung(r5,'ar',1.5,.2,1.2);box(.12,.7,.12,0xf0e6c8,0,-.8,.25,r5.ar);
  rroem(R,5.4,4.2,-.3,4,{toga:1,bart:1,bartf:0xd8d8d8,arme:.6});
  foLauf(R,6.6,7,1.6,1.1,.6,0,6,{});
  /* Standbilder vor der Front, Lorbeer, Bänke, Tauben auf dem Gesims */
  foStatue(R,-6.9,1.2,.2,7,{kranz:1},1.4,0xb08a4a);foStatue(R,6.9,1.2,-.2,1,{frau:1,stola:1},1.4,0xb08a4a);
  foKuebel(R,-8.2,3.8);foKuebel(R,8.2,3.8);foBank(R,-7.4,6.6,.4);
  foTaube(R,-2.4,.4,.5,1,8.75);foTaube(R,3.8,.4,2.6,0,8.75);foTaube(R,1.8,4.6,-.4,1);
  [[-7.6,-6],[7.6,-6],[-7.2,-9.6],[7.2,-9.6]].forEach(q=>{const p=R.P(q[0],q[1]);zypresse(p[0],p[1],.95)})}

/* ---------- 5. Rednerbühne ---------- */
function ortRednerbuehne(){const R=rahmen('Rednerbühne'),g=R.g,S=0xe8e0d0;
  R.sch(0,-1,9.6,0xd4cab4,.1);for(let i=0;i<22;i++){const a=nr()*6.283,q=3+nr()*6;R.i('box',Math.cos(a)*q,.11,-1+Math.sin(a)*q,1,.03,.8,0xc2b69e,a)}
  /* Plattform aus Stein mit Marmor, Brüstung, Treppe hinten */
  box(10,2.6,4.4,S,0,1.3,-5,g,true);box(10.4,.3,4.8,R_MARMOR,0,2.6,-5,g,true);box(10.3,.3,4.7,R_MARMOR,0,.15,-5,g);box(9.8,.12,.06,0x9a3a2e,0,2.1,-2.77,g);
  box(10.2,.8,.25,R_MARMOR,0,3.15,-2.95,g,true);[-1,1].forEach(s=>box(.25,.8,4.4,R_MARMOR,s*5.05,3.15,-5,g,true));
  for(let i=0;i<6;i++)box(3,.43,(6-i)*.45,S,0,.215+i*.43,-7.2-(6-i)*.225,g,true);
  /* Schiffsschnäbel aus Bronze als Schmuck vorn */
  for(let i=0;i<6;i++){const sb=grp(-4+i*1.6,1.45,-2.8,g);const c=cone(.3,1.3,R_BRONZE,0,0,.62,sb);c.rotation.x=Math.PI/2;box(.08,.55,.7,0x9a7a3a,0,.32,.25,sb);sph(.18,R_BRONZE,0,.62,-.02,sb,1,1.3,1);[-1,1].forEach(q=>box(.04,.08,.5,0x8a6a2a,q*.2,-.05,.55,sb))}
  R.kasten(0,-5.6,10.5,6.6);
  /* Redner mit großen Gesten, Zuhörerin mit Schriftrolle auf der Bühne */
  const rd=roemer(0,-4.2,0,2,{toga:1,y:2.75},g);armSchwung(rd,'ar',1.6,.9,1.5);armSchwung(rd,'al',.9,.45,1.5,1.3);
  const zf=roemer(3.2,-5.6,-.4,3,{frau:1,stola:0x3a6aa8,y:2.75,arme:1},g);R.i('sph',3.05,4.85,-5,.12,.12,.4,0xf0e6c8,-.4);
  /* Fahnen auf der Bühne, Ehrensäule mit goldenem Standbild */
  {const fp=grp(0,2.75,0,g);fahne(-4.5,-6.8,0xb8302a,fp,3);fahne(4.5,-6.8,0x7a2a5a,fp,3)}
  saeule(g,-5.4,-8,6.4,.45);R.k(-5.4,-8,.65);roemer(-5.4,-8,.4,0,{toga:1,y:6.4,j:R_GOLD,h:R_GOLD,haut:R_GOLD,hr:R_GOLD,s:1.1},g);
  /* zuhörende Menge, ein Kind auf dem Arm klatscht, Hund */
  const ze=[[-5,1.4,0,{toga:1}],[-3.2,2.4,1,{frau:1,tuch:0xe0a030}],[-5.6,3.8,4,{}],[3.5,1.8,5,{frau:1,stola:0x6a8a3a}],[5.3,3.2,6,{bart:1,bartf:0x6a5a4a}],[1.2,1.2,7,{kind:1}]];
  ze.forEach((q,i)=>{const m=rroem(R,q[0],q[1],Math.PI+Math.atan2(q[0],q[1]+4.2)*.6,q[2],q[3]);if(i===2){armSchwung(m,'ar',2.2,.5,6,i);armSchwung(m,'al',2.2,.5,6,i+Math.PI)}if(i===5)armSchwung(m,'ar',2.4,.4,5);if(i===4)armSchwung(m,'ar',2.6,.3,1.1)});
  const hu=hundM(g);hu.position.set(-3.6,0,4.4);hu.rotation.y=.6;leben(hu);R.k(-3.6,4.4,.7);
  /* Büsche, Blumen am Rand */
  [[-8.6,-4],[8.6,-4],[-7.8,-7.2],[7.8,-7.2]].forEach(q=>{const p=R.P(q[0],q[1]);busch(p[0],p[1],.95)});
  for(let i=0;i<24;i++){const a=-2.6+i*.19,q=8.6+nr()*.5,x=Math.cos(a)*q,z=-1+Math.sin(a)*q;R.i('cyl',x,.2,z,.03,.4,.03,0x3f9a46);R.i('blm',x,.44,z,.14,.1,.14,BLF[i%6])}
  foKuebel(R,7,1.4);foKuebel(R,-7.4,-.4)}

/* ---------- 6. Ladenstraße ---------- */
function ortLadenstrasse(){const R=rahmen('Ladenstraße'),g=R.g;
  /* Straße mit großen Steinen, Wagenspuren, Gehweg; Trittsteine queren die Straße */
  box(26,.1,4.4,0xa49c8c,0,.05,.4,g).receiveShadow=true;
  for(let x=-12.4;x<=12.5;x+=1.1)for(let z=-1.4;z<=2.3;z+=1.1)R.i('box',x+(nr()-.5)*.25,.1,z+(nr()-.5)*.25,.95,.08,.9,[0x9a9284,0xb0a898,0x8a8478][Math.floor(nr()*3)],nr()*3);
  [-.6,1.4].forEach(z=>R.i('box',0,.13,z,25,.02,.18,0x6a6458));
  box(26,.24,3.4,0xcfc4ac,0,.12,-3.5,g).receiveShadow=true;box(26,.26,.2,0xb8ae98,0,.13,-1.8,g);
  [-.7,.5,1.7].forEach(z=>{R.i('cyl',-6.2,.22,z,.5,.44,.42,0xbab2a2);R.k(-6.2,z,.42)});
  /* Gebäude: fünf Läden mit breiten Öffnungen, Obergeschoss mit Fenstern und Holzbalkon, Ziegeldach */
  const W=0xeadcc0;box(22.4,3.4,.4,0x8a6a4a,0,1.7,-9.8,g);box(22.4,.1,4.4,0x8a7a60,0,.29,-7.6,g);
  [-11,-6.6,-2.2,2.2,6.6,11].forEach(x=>box(.7,3.4,4.6,W,x,1.7,-7.7,g,true));
  box(22.4,3,4.8,R_OCKER,0,4.9,-7.7,g,true);box(22.8,.3,5.2,0xd8c8a8,0,3.45,-7.7,g);
  for(let x=-9.9;x<10;x+=2.2)R.i('box',x,5,-5.28,.8,1,.08,0x3a2a1e);
  box(22.4,.15,1.2,R_HOLZ,0,3.6,-4.7,g);box(22.4,.1,.1,0x6a4220,0,4.4,-4.15,g);for(let x=-11;x<=11.1;x+=1.1)R.i('box',x,4,-4.15,.08,.8,.08,0x6a4220);
  {const hg=grp(0,0,-7.7,g);ziegeldach(hg,22.6,5,6.4,.38,R_OCKER)}
  R.kasten(0,-7.9,22.6,4.6);
  /* Läden: Bäckerei, Stoffe, Töpfe, Obst, Öl; Theken aus Mauerwerk, Waren, Ladenleute */
  const CX=[-8.8,-4.4,0,4.4,8.8],FR=[0xc86a3a,0x3a6aa8,0x6a8a3a,0xa8402e,0xe0a030];
  CX.forEach((cx,i)=>{box(4,3.2,.05,FR[i],cx,1.7,-9.57,g);box(2.8,1.05,.6,0xd8b080,cx-.5,.525,-5.1,g,true);box(3,.1,.75,R_MARMOR,cx-.5,1.1,-5.1,g);box(2.8,.3,.62,0xa8402e,cx-.5,.15,-5.08,g);R.kasten(cx-.5,-5.1,2.9,.8);
    box(3.8,.08,.5,R_HOLZ,cx,1.9,-9.3,g);box(3.8,.08,.5,R_HOLZ,cx,2.7,-9.3,g);
    /* Sonnendach mit Stangen */
    const sd=grp(cx,3.05,-4.1,g);const t1=box(4,.06,2.4,i%2?0xf2ece0:0xc8402e,0,0,0,sd);t1.rotation.x=.25;const t2=box(4.02,.07,.4,i%2?0xc8402e:0xf2ece0,0,-.3,1.16,sd);t2.rotation.x=.25;
    if(i%2===0)bewegt(sd,t=>{sd.rotation.x=Math.sin(t*1.8+i)*.04});
    [-1.9,1.9].forEach(dx=>{cyl(.06,2.8,R_HOLZ,cx+dx,1.4,-3,g);R.k(cx+dx,-3,.15)})});
  /* Brot */
  for(let i=0;i<7;i++)R.i('sph',-10+i*.36,1.24,-5.1+(i%2)*.15,.17,.11,.17,0xb8783a);for(let i=0;i<8;i++)R.i('sph',-10.4+i*.45,2.02,-9.3,.18,.12,.18,i%2?0xa8682a:0xc8884a);for(let i=0;i<6;i++)R.i('sph',-9.9+i*.5,2.82,-9.3,.16,.1,.16,0xb8783a);
  korb(-6.9,-4.3,0xc8884a,g);R.k(-6.9,-4.3,.4);
  /* Stoffe: Stapel und aufgehängte Tücher */
  [[0xc8402e,0x3a6aa8,0xe0a030],[0x6a8a3a,0x8a5a9a,0xf2ece0]].forEach((cs,j)=>cs.forEach((c,k)=>R.i('box',-5.6+j*.9,1.2+k*.14,-5.1,.7,.13,.5,c)));
  [0xc8402e,0x3a6aa8,0xe0a030,0x8a5a9a].forEach((c,k)=>{const tu=box(.7,1.3,.04,c,-6+k*.9,2.6,-4.6,g);if(k%2)bewegt(tu,t=>{tu.rotation.x=Math.sin(t*1.5+k)*.12})});box(4,.06,.06,R_HOLZ,-4.4,3.25,-4.6,g);
  for(let k=0;k<4;k++)R.i('box',-5.5+k*.7,2.05,-9.3,.6,.22,.4,[0xc8402e,0x3a6aa8,0x6a8a3a,0xe0a030][k]);
  /* Töpfe und Krüge */
  for(let k=0;k<5;k++){R.i('sph',-1.6+k*.5,1.36,-5.1,.2,.22,.2,R_TON);R.i('cyl',-1.6+k*.5,1.55,-5.1,.09,.12,.09,0xa85a30)}
  for(let k=0;k<6;k++){R.i('sph',-1.6+k*.62,2.1,-9.3,.22,.2,.22,k%2?R_TON:0x8a4a2a);R.i('sph',-1.4+k*.62,2.88,-9.3,.17,.16,.17,0xc0703a)}
  [[1.8,-4.2],[2.4,-3.6]].forEach(q=>amphore(q[0],q[1],g,1.1));R.k(2.1,-3.9,.8);
  /* Obst: Körbe und Kisten */
  korb(3.6,-5.05,0xd83a2a,g).position.y=1.15;korb(4.4,-5.1,0xe8d040,g).position.y=1.15;korb(5.1,-5.05,0x5a2050,g).position.y=1.15;
  kiste(6.1,-4.2,0xd83a2a,g);kiste(6.2,-3.3,0x7ab040,g);R.kasten(6.15,-3.75,1.4,2);for(let k=0;k<6;k++)R.i('sph',3.1+k*.6,2.05,-9.3,.18,.18,.18,[0xd83a2a,0xe8d040,0xf08a30][k%3]);
  /* Öl: Amphoren und Krüge */
  amphorenReihe(g,8.8,1.2,-5.1,4,0);for(let k=0;k<5;k++){R.i('cyl',7.4+k*.6,2.1,-9.3,.16,.36,.16,0x8a6a3a);R.i('sph',7.6+k*.6,2.86,-9.3,.18,.24,.18,0xb88a4a)}
  [[10.4,-4.2],[10.9,-3.5]].forEach(q=>amphore(q[0],q[1],g,1.2,0xa8682a));R.k(10.6,-3.85,.8);
  /* Ladenleute hinter den Theken */
  const ll=[[-8.6,1,{frau:1,schuerze:1,tuch:0xf2ece0}],[-4.2,2,{}],[0,3,{frau:1,tuch:0x3a6aa8}],[4.6,5,{bart:1,bartf:0x4a3a2a,schuerze:1}],[9,4,{frau:1,schuerze:1}]];
  ll.forEach((q,i)=>{const m=roemer(q[0],-6.5,0,q[1],Object.assign({s:1.2},q[2]),g);if(i===1||i===3)armSchwung(m,'ar',1.4,.4,1.7,i);if(i===4)armSchwung(m,'al',1.2,.3,2.2)});
  /* Kundschaft */
  rroem(R,-8.4,-2.1,Math.PI,6,{frau:1,korb:1,stola:0x8a5a9a});rroem(R,-3.9,-2.1,Math.PI+.2,0,{toga:1});rroem(R,-2.7,-2.3,Math.PI-.4,1,{kind:1});
  foLauf(R,1.5,.4,8.2,.9,.22,0,7,{frau:1,tuch:0xe0605a});
  /* Katze vor den Töpfen, Handkarren mit Säcken */
  const kt=katzeM(g,0xe0a050);kt.position.set(.9,0,-3.4);kt.rotation.y=.4;leben(kt);
  const kr=karren(g,'saecke');kr.position.set(11.4,.1,1.1);kr.rotation.y=-.2;R.kasten(11.4,1.1,3.2,1.9,-.2);
  /* Straßenbrunnen mit Wasserstrahl, Frau holt Wasser; Esel mit Tragkörben, Bank, Oleander und Blumen */
  {const bb=grp(-6.8,0,5.6,g);box(2.6,.8,1.5,0xbab2a2,0,.4,0,bb,true);box(2.2,.1,1.1,WASSER,0,.76,0,bb);box(.5,1.6,.4,0xbab2a2,0,.8,-.75,bb,true);sph(.2,R_BRONZE,0,1.3,-.5,bb);
    const st=cyl(.06,.55,0x8ad0f0,0,1.02,-.32,bb);bewegt(st,t=>{st.scale.set(.06+Math.sin(t*13)*.015,.55,.06)});R.kasten(-6.8,5.6,2.7,1.7)}
  const wf=rroem(R,-4.9,5.9,-Math.PI/2-.2,3,{frau:1,tuch:0xf2ece0});armSchwung(wf,'ar',1.5,.25,1.4);
  amphore(-4.5,6.9,g,.8);R.k(-4.5,6.9,.35);
  const es=eselM(g);es.position.set(6.8,0,5.6);es.rotation.y=.25;leben(es);[-1,1].forEach(s=>{const k=grp(0,1.05,s*.55,es);cyl(.3,.55,0xc9a46a,0,0,0,k,true);sph(.2,s>0?0xd83a2a:0xe8d040,0,.28,0,k,1,.5,1)});R.kasten(6.8,5.6,2.6,1.2,.25);
  cyl(.08,1.4,R_HOLZ,8.6,.7,5.1,g);R.k(8.6,5.1,.2);foBank(R,3.6,8.2,0);
  [[-10.6,6.6],[10.4,7.4],[-9.2,9.4],[9,9.6]].forEach((q,i)=>{const p=R.P(q[0],q[1]);busch(p[0],p[1],.85);R.i('blm',q[0]+.4,1.15,q[1]+.2,.32,.26,.32,i%2?0xf47ab0:0xffffff)});
  for(let i=0;i<22;i++){const x=-11+nr()*22,z=3.8+nr()*7;if(Math.abs(x)<3.2)continue;R.i('cyl',x,.2,z,.03,.4,.03,0x3f9a46);R.i('blm',x,.44,z,.14,.1,.14,BLF[i%6])}}

/* ---------- 7. Garküche mit Theke (Eingang Nord) ---------- */
function ortGarkueche(){const R=rahmen('Garküche mit Theke'),g=R.g;
  R.sch(0,-1,9.6,0xcfc4ac,.1);for(let i=0;i<22;i++){const a=nr()*6.283,q=3+nr()*6;R.i('sph',Math.cos(a)*q,.1,-1+Math.sin(a)*q,.5,.05,.45,0xb8ae98,a)}
  /* kleines Haus, vorn offen; bemalte Rückwand mit Hausaltar */
  box(10.4,3.6,.4,R_PUTZ,0,1.8,-6,g,true);[-1,1].forEach(s=>{box(.4,3.6,5.8,R_PUTZ,s*5,1.8,-3.3,g,true);box(.04,1.1,5.6,0xa8402e,s*4.78,.75,-3.3,g)});
  box(9.6,.08,5.6,0xb8a080,0,.14,-3.3,g);{const hg=grp(0,0,-3.3,g);ziegeldach(hg,10.6,6.6,3.6,.4,R_PUTZ)}
  box(9.6,1.2,.04,0xa8402e,0,.75,-5.78,g);box(4.2,2,.04,0xc8402e,1.4,2.3,-5.78,g);box(4,1.8,.05,0xe0b050,1.4,2.3,-5.77,g);
  [0x3a6a3a,0x2a5a8a].forEach((c,k)=>{box(.24,1.1,.06,c,.6+k*1.6,2.2,-5.74,g);sph(.2,0xe8b98f,.6+k*1.6,2.95,-5.74,g)});
  {const la=grp(-2.6,1.6,-5.6,g);box(1.4,1,.5,R_MARMOR,0,.5,0,la);foPrisma(la,1.6,.5,.6,R_ZIEGEL,0,1,0);box(.8,.6,.06,0x6a3a2a,0,.5,.26,la)}
  R.kasten(0,-6,10.6,.8);[-1,1].forEach(s=>R.kasten(s*5,-3.3,.8,5.8));
  /* L-förmige gemauerte Theke mit eingelassenen Tontöpfen und bemalter Vorderseite */
  box(6.4,1.05,.75,0xe8d8b8,-.6,.525,-.6,g,true);box(.75,1.05,3.2,0xe8d8b8,2.98,.525,-1.85,g,true);box(6.6,.08,.9,R_MARMOR,-.6,1.09,-.6,g);box(.9,.08,3.3,R_MARMOR,2.98,1.09,-1.85,g);
  [[-3,0xa8402e],[-.6,0xe0a030],[1.8,0x3a6a3a]].forEach(q=>box(2,.7,.04,q[1],q[0],.55,-.21,g));
  [-3.2,-1.6,0].forEach((x,i)=>{cyl(.36,.06,R_TON,x,1.14,-.6,g);cyl(.29,.05,[0x8a5a2a,0xc89a4a,0x6a3a1e][i],x,1.15,-.6,g)});cyl(.36,.06,R_TON,2.98,1.14,-2.4,g);cyl(.29,.05,0x9a2a3a,2.98,1.15,-2.4,g);
  for(let k=0;k<4;k++)R.i('cyl',-3.6+k*.45,1.25,-.35,.1,.2,.1,0xc0703a);R.i('sph',1.4,1.2,-.5,.25,.08,.25,0xb8783a);
  R.kasten(-.6,-.6,6.6,.9);R.kasten(2.98,-1.85,.9,3.4);
  /* Regale mit Krügen, Herd mit Feuer und Topf */
  [-4.6,4.6].forEach(x=>{box(.4,.08,2.4,R_HOLZ,x,1.9,-3.6,g);for(let k=0;k<4;k++)R.i('cyl',x,2.12,-4.5+k*.6,.14,.36,.14,k%2?R_TON:0x8a6a3a)});
  box(2,1,1.2,0xa89a88,-3,.5,-5,g,true);R.kasten(-3,-5,2.1,1.3);const fe=cone(.3,.5,0xf6a020,-3.3,1.25,-5,g);bewegt(fe,t=>{fe.scale.set(.3,.5+Math.sin(t*9)*.12,.3)});cyl(.4,.5,0x4a4a4a,-2.6,1.25,-5,g);
  /* Koch rührt im Topf */
  const ko=roemer(-1.4,-1.7,0,4,{schuerze:1,bart:1,bartf:0x2a1d14},g);const lo=cyl(.035,1.1,R_HOLZ,0,-1,.3,ko.ar);lo.rotation.x=.6;
  bewegt(ko.ar,t=>{ko.ar.rotation.x=-(1+Math.sin(t*3)*.25);ko.ar.rotation.z=Math.cos(t*3)*.3});
  const kn=roemer(1.2,-1.8,-.3,6,{frau:1,schuerze:1,tuch:0xf2ece0},g);armSchwung(kn,'ar',1.3,.3,1.6);
  /* stehende Gäste an der Theke, essen */
  const g1=rroem(R,-3.5,.6,Math.PI+.25,0,{});armSchwung(g1,'ar',2,.45,1.8);rroem(R,4.1,-1.6,-Math.PI/2,3,{frau:1,stola:0x3a6aa8});const g3=rroem(R,-2.1,.7,Math.PI-.15,2,{kind:1});armSchwung(g3,'ar',2.1,.35,2.4,1);
  R.i('sph',-3.4,1.25,-.5,.22,.08,.22,0xc0703a);R.i('sph',3.05,1.25,-1.5,.22,.08,.22,0xc0703a);
  /* Grill draußen mit Spießen und Rauch, Köchin dreht */
  {const gr=grp(-4.4,0,2.4,g);[[-.5,-.3],[.5,-.3],[-.5,.3],[.5,.3]].forEach(p=>cyl(.05,.9,0x3a3a3a,p[0],.45,p[1],gr));box(1.2,.2,.7,0x3a3a3a,0,.95,0,gr);box(1.1,.06,.6,0xe06a20,0,1.06,0,gr);for(let k=0;k<4;k++)box(.08,.08,.8,0x9a5a2a,-.4+k*.27,1.14,0,gr);R.k(-4.4,2.4,.8);rauch(gr,0,1.2,0)}
  const gk=rroem(R,-4.4,3.7,Math.PI,5,{frau:1,schuerze:1});armSchwung(gk,'ar',1.5,.3,2.6);
  /* Tisch draußen mit sitzendem Gast, Hund wartet, Amphoren, Bank */
  tisch(...R.P(3.6,2.6));hocker(g,4.6,3.2,.6);const sg=roemer(4.6,3.2,-2.2,7,{sitzt:1,y:.5,arme:1.2},g);armSchwung(sg,'ar',1.6,.4,2.2);R.k(4.6,3.2,.5);R.i('sph',3.6,1.02,2.6,.22,.08,.22,0xc0703a);
  const hu=hundM(g);hu.position.set(-1.6,0,2.4);hu.rotation.y=Math.PI/2+.4;leben(hu);R.k(-1.6,2.4,.7);
  [[5.9,-.4],[6.4,.4],[6.2,-1.3]].forEach(q=>amphore(q[0],q[1],g,1.1));R.k(6.2,-.4,1);foBank(R,-6.6,-1,Math.PI/2);
  [[-7.6,-5],[7.6,-5],[6.6,-7.4]].forEach(q=>{const p=R.P(q[0],q[1]);busch(p[0],p[1],.9)})}

/* ---------- 8. Schule unter der Säulenhalle (Eingang Ost) ---------- */
function ortSchule(){const R=rahmen('Schule unter der Säulenhalle'),g=R.g;
  R.sch(0,-1,10.6,0xd4cab4,.1);
  /* Säulenhalle: Rückwand mit bemalten Feldern, vier Säulen vorn, Pultdach */
  box(17,.16,8,0xcdc2aa,0,.08,-3.5,g).receiveShadow=true;
  box(17,5,.5,R_PUTZ,0,2.5,-7.4,g,true);box(16.6,1.3,.04,0xa8402e,0,.85,-7.13,g);[-6,-2,2,6].forEach((x,i)=>box(3.2,1.8,.04,[0x3a6aa8,0xe0b050,0x6a8a3a,0xc8402e][i],x,2.9,-7.13,g));
  [-1,1].forEach(s=>{box(.5,5,3.2,R_PUTZ,s*8.25,2.5,-5.9,g,true);R.kasten(s*8.25,-5.9,.8,3.3)});R.kasten(0,-7.4,17.2,.8);
  [-6.6,-2.2,2.2,6.6].forEach(x=>{saeule(g,x,0,4.2,.32);R.k(x,0,.5)});box(17,.6,.8,R_MARMOR,0,4.5,0,g,true);
  box(16.6,.06,7.4,0xe8dcc4,0,4.85,-3.6,g);{const r=box(17.8,.22,8.8,R_ZIEGEL,0,5.25,-3.6,g,true);r.rotation.x=.14}
  /* Lehrer auf dem Lehnstuhl, Fußbank */
  {const st=grp(0,0,-5.8,g);box(1.1,.12,1,R_HOLZ,0,.6,0,st,true);box(1.1,1.6,.12,R_HOLZ,0,1.4,-.45,st);[[-.45,-.4],[.45,-.4],[-.45,.4],[.45,.4]].forEach(p=>box(.1,.6,.1,0x6a4220,p[0],.3,p[1],st));box(.8,.2,.4,R_HOLZ,0,.1,.9,st)}
  const le=roemer(0,-5.75,0,4,{toga:1,bart:1,bartf:0x8a8a8a,sitzt:1,y:.55},g);armSchwung(le,'ar',1.4,.4,1.4);R.kasten(0,-5.6,1.4,1.6);
  /* Rechenbrett (Abakus) auf einem Gestell, Kapsel mit Schriftrollen, Regal */
  {const ab=grp(3.3,0,-5.9,g);[-1,1].forEach(s=>box(.1,2.4,.1,R_HOLZ,s*.8,1.2,0,ab));box(1.7,1.1,.08,0x6a4220,0,1.75,0,ab);box(1.5,.9,.06,0xe8dcc4,0,1.75,.03,ab);
    for(let r=0;r<5;r++){box(1.5,.02,.02,0x3a3a3a,0,1.4+r*.18,.08,ab);for(let k=0;k<5;k++)R.i('sph',3.3-.6+((k+r)%5)*.18+(k>2?.3:0),1.4+r*.18,-5.81,.07,.07,.05,k<2?0xc8402e:0x3a6aa8)}R.kasten(3.3,-5.9,1.9,.5)}
  {const cp=grp(-3.2,0,-6.2,g);cyl(.36,.7,0x8a5a32,0,.35,0,cp,true);cyl(.38,.06,0x6a4220,0,.7,0,cp);for(let k=0;k<6;k++)R.i('cyl',-3.2+Math.cos(k)*.18,.8,-6.2+Math.sin(k)*.18,.06,.5,.06,0xf0e6c8);R.k(-3.2,-6.2,.5)}
  box(3,.08,.5,R_HOLZ,-5.5,2,-6.9,g);box(3,.08,.5,R_HOLZ,-5.5,2.8,-6.9,g);for(let k=0;k<5;k++){R.i('sph',-6.6+k*.55,2.14,-6.9,.3,.09,.09,0xf0e6c8);R.i('sph',-6.5+k*.5,2.94,-6.9,.28,.09,.09,0xe8dcc0)}
  /* Kinder mit Wachstafeln auf Bänken; eines meldet sich, eines schreibt */
  const KB=[[-3.4,-2.8],[3.4,-2.8],[-3.4,-1]];KB.forEach(q=>{const b=grp(q[0],0,q[1],g);box(3.2,.12,.5,R_HOLZ,0,.45,0,b,true);[-1.3,1.3].forEach(x=>box(.12,.45,.4,0x6a4220,x,.22,0,b));R.kasten(q[0],q[1],3.3,.9)});
  const KI=[[-4.4,-2.8,0],[-2.4,-2.8,1],[2.4,-2.8,2],[4.4,-2.8,3],[-4.4,-1,5],[-2.4,-1,6]];
  KI.forEach((q,i)=>{const m=roemer(q[0],q[1],Math.PI,q[2],{kind:1,frau:i%2===1,sitzt:1,y:.42,arme:.9},g);box(.6,.05,.42,0x6a4220,0,.98,.5,m.g);box(.5,.02,.32,0x2a2018,0,1.01,.5,m.g);
    if(i===2){m.ar.rotation.x=-2.9;armSchwung(m,'ar',2.85,.18,3.2)}if(i===4)armSchwung(m,'ar',.95,.12,6);if(i===0)armSchwung(m,'al',.9,.1,5,1)});
  /* draußen: Platane mit Bank, Mutter holt ihr Kind ab, Blumen, Lorbeer */
  {const p=R.P(6.6,5.2);platane(p[0],p[1],.9)}foBank(R,5.2,3.4,Math.PI-.3);
  rroem(R,7.6,2.4,-.8,1,{frau:1,stola:0x6a8a3a});const ki=rroem(R,6.6,1.6,-.6,4,{kind:1});armSchwung(ki,'ar',2.4,.5,4);
  foLauf(R,-5.6,3.4,1.6,1,.7,0,5,{kind:1,frau:1});
  [[-7.8,1.6],[7.8,-1.4]].forEach(q=>foKuebel(R,q[0],q[1]));
  for(let i=0;i<20;i++){const x=-8+i*.8,z=-8.3+(i%2)*.3;R.i('cyl',x,.2,z,.03,.4,.03,0x3f9a46);R.i('blm',x,.44,z,.14,.1,.14,BLF[i%6])}
  foTaube(R,-1.6,2.4,.8,1);foTaube(R,-.6,3,2.4,1)}

/* ---------- Sammelfunktion ---------- */
function etappeForum(){[ortForum,ortBasilika,ortJupiter,ortRathaus,ortRednerbuehne,ortLadenstrasse,ortGarkueche,ortSchule].forEach(f=>{try{f()}catch(e){console.error('Fehler in etappeForum/'+f.name+':',e)}})}
/* ---------- Teil 30-wohnen.js ---------- */
/* ==================== Gebiet „Wohnen und Handwerk“ (Westen), Kürzel wo ==================== */
/* Orte: Stadtvilla mit Innenhof, Mietshaus mit Läden, Bäckerei mit Eselsmühle, Töpferei mit Brennofen, Glasbläserei, Mosaikwerkstatt, Tuchfärberei. Sammelfunktion: etappeWohnen() */

/* leuchtende Farben (Glut, Feuer, glühendes Glas) ohne Licht-Schattierung */
const WO_GL={};
function woGl(c){return WO_GL[c]||(WO_GL[c]=new THREE.MeshBasicMaterial({color:c}))}
/* Wand von (ax,az) nach (bx,bz) in lokalen Koordinaten; Höhe h, Farbe col, Dicke d; unten = Farbe des unteren Streifens (Sockel); mit Abdeckung und Linien-Hindernis */
function woW(R,ax,az,bx,bz,h,col,d,unten){d=d||.35;const g=R.g,L=Math.hypot(bx-ax,bz-az)+d,ry=Math.atan2(-(bz-az),bx-ax),mx=(ax+bx)/2,mz=(az+bz)/2;
  if(unten){const a=box(L,1.3,d,unten,mx,.65,mz,g,true);a.rotation.y=ry;const b=box(L,h-1.3,d,col,mx,1.3+(h-1.3)/2,mz,g,true);b.rotation.y=ry}
  else{const a=box(L,h,d,col,mx,h/2,mz,g,true);a.rotation.y=ry}
  const k=box(L,.16,d+.1,0xc4a882,mx,h+.08,mz,g);k.rotation.y=ry;R.linie(ax,az,bx,bz,d/2+.05)}
/* flackerndes Feuer (drei leuchtende Kegel) */
function woFeuer(par,x,y,z,s){s=s||1;const f=grp(x,y,z,par);const F=[[0xff5a1a,.42,1],[0xff9a2a,.3,.8],[0xffd040,.2,.6]].map((p,i)=>{const m=new THREE.Mesh(gCone,woGl(p[0]));m.scale.set(p[1]*s,p[2]*s,p[1]*s);m.position.set((i-1)*.12*s,p[2]*s/2,(i%2)*.06*s);f.add(m);return [m,p[2]*s]});
  bewegt(f,t=>{F.forEach((q,i)=>{const k=1+Math.sin(t*9+i*2.1+x*3)*.2;q[0].scale.y=q[1]*k;q[0].position.y=q[1]*k/2})});return f}
/* laufende Figur auf einer Runde (Punkte in lokalen Koordinaten des Orts) */
function woGeh(R,pts,k,o,v,ph){v=v||1.1;ph=ph||0;const w=grp(0,0,0,scene);w.userData.keep=1;const m=roemer(0,0,0,k,o,w),B=bahn(pts.map(p=>R.P(p[0],p[1])));
  lebendig.push({o:{userData:{anim:t=>{const p=B.at(t*v+ph);if(!p||p[0]!==p[0])return;w.position.set(p[0],0,p[1]);w.rotation.y=Math.atan2(p[2],p[3]);const sicht=Math.hypot(p[0]-spieler.position.x,p[1]-spieler.position.z)<(dist>35?92:100);if(w.visible!==sicht)w.visible=sicht;if(sicht){const q=Math.sin(t*6+ph)*.6;m.bl.rotation.x=q;m.br.rotation.x=-q}}}},ph:0});return m}
/* kniende Figur (sitzt auf den Fersen) */
function woKnie(R,lx,lz,rot,k,o){const m=roemer(lx,lz,rot,k,o,R.g),s=m.g.scale.x;m.bl.rotation.x=1.45;m.br.rotation.x=1.45;m.g.position.y=-.66*s;R.k(lx,lz,.6);return m}
/* liegende Figur auf einer Liege (Speiseraum): Beine entlang der Liege, Oberkörper zur Seite gelehnt */
function woLiegt(R,lx,lz,ry,k,o,lehne){const w=grp(lx,.86,lz,R.g);w.rotation.y=ry;const i=grp(0,0,0,w);i.rotation.z=lehne;return roemer(0,0,0,k,Object.assign({sitzt:1},o),i)}
/* sitzende Figur auf eine Sitzfläche der Höhe y setzen */
function woSitz(m,y){m.g.position.y=y-.72*m.g.scale.x;return m}
/* Kopf mit Schultern in einem Fenster */
function woFensterKopf(par,x,y,z,ry,k){const g=grp(x,y,z,par);g.rotation.y=ry;const haut=[0xe8b98f,0xd8a070,0xc08050,0xf0c8a0][k%4];sph(.42,TUNIKA[k%8],0,.05,0,g,1.3,.6,.7);sph(.36,haut,0,.62,.05,g);sph(.38,[0x2a1d14,0x6b4626,0xb5651d,0x8a8a8a][k%4],0,.72,-.03,g,1,.85,1);[-1,1].forEach(s=>sph(.06,0x1b1b1b,s*.13,.66,.36,g));[-1,1].forEach(s=>sph(.12,haut,s*.42,.0,.3,g));return g}
/* Gras, Blumen und Steine am Rand eines Orts (nicht im Zugang und nicht in frei-Bereichen) */
function woRand(R,n,r0,r1,frei){for(let i=0;i<n;i++){const a=nr()*6.283,q=r0+nr()*(r1-r0),x=Math.cos(a)*q,z=Math.sin(a)*q;if(Math.abs(x)<3.2&&z>R.r*.3)continue;if(frei&&frei(x,z))continue;const h=.3+nr()*.25,k=i%5;
  if(k<2){R.i('cyl',x,h/2,z,.03,h,.03,0x4a8a3a);R.i('blm',x,h+.04,z,.13,.09,.13,BLF[i%6])}else if(k<4)R.i('con',x,.3,z,.12,.6+nr()*.3,.12,0x5a9a44);else R.i('sph',x,.12,z,.3+nr()*.2,.16,.26,0x9a948a,i)}}
/* gemauerte Hecke (Buchs) als Instanzen */
function woHecke(R,ax,az,bx,bz){const L=Math.hypot(bx-ax,bz-az),n=Math.max(1,Math.round(L/.8));for(let i=0;i<n;i++){const t=(i+.5)/n;R.i('sph',ax+(bx-ax)*t,.45,az+(bz-az)*t,.55,.5,.55,i%2?0x3f7a36:0x4a8a3e)}R.linie(ax,az,bx,bz,.45)}
/* Brot: rund, mit Kerben (Instanzen) */
function woBrot(R,x,y,z,s){s=s||1;R.i('sphT',x,y+.1*s,z,.32*s,.16*s,.32*s,0xc0803a);R.i('box',x,y+.25*s,z,.6*s,.03,.04,0x8a5426,0);R.i('box',x,y+.25*s,z,.6*s,.03,.04,0x8a5426,Math.PI/2)}
/* Tisch mit Steinplatte */
function woSteintisch(par,x,z,w,d,col){const g=grp(x,0,z,par);box(w,.18,d,col||0xd8d0c0,0,.95,0,g,true);box(w*.7,.86,d*.6,0xb8b0a0,0,.43,0,g);return g}
/* Glasgefäße (durchscheinend), je Farbe ein InstancedMesh: L = [x,y,z,s,'fl'|'sc',farbe] in lokalen Koordinaten von par */
let WO_GEO=null;
function woGlas(par,L){if(!WO_GEO){const pf=[[0,0],[.2,.04],[.2,.3],[.1,.43],[.06,.6],[0,.62]].map(p=>new THREE.Vector2(p[0],p[1]));WO_GEO={fl:new THREE.LatheGeometry(pf,6),sc:new THREE.SphereGeometry(.3,9,4,0,6.283,Math.PI/2,Math.PI/2)}}
  const by={};L.forEach(q=>{const k=q[4]+'|'+q[5];(by[k]=by[k]||[]).push(q)});const M=new THREE.Matrix4(),S=new THREE.Vector3(),P=new THREE.Vector3(),Q=new THREE.Quaternion();
  for(const k in by){const l=by[k],c=l[0][5],sc=l[0][4]==='sc';const m=new THREE.MeshLambertMaterial({color:c,transparent:true,opacity:.6,emissive:new THREE.Color(c).multiplyScalar(.3)});const im=new THREE.InstancedMesh(sc?WO_GEO.sc:WO_GEO.fl,m,l.length);
    l.forEach((q,i)=>{P.set(q[0],q[1]+(sc?.18*q[3]:0),q[2]);S.set(q[3],sc?q[3]*.6:q[3],q[3]);M.compose(P,Q,S);im.setMatrixAt(i,M)});im.frustumCulled=false;par.add(im)}}
/* Ziegeldach als schräge Platte (Pultdach): Mitte (x,z), Breite w (entlang x), Tiefe d, Höhe y, Neigung a (positiv: fällt nach +z ab) */
function woPult(par,x,y,z,w,d,a,col){const g=grp(x,y,z,par);g.rotation.x=a;box(w,.24,d,col||R_ZIEGEL,0,0,0,g,true);for(let i=0;i<Math.round(w/.9);i++)box(.12,.1,d,0xa84a30,-w/2+.45+i*.9,.16,0,g);return g}

/* ---------------------------------------------------------------- 1. Stadtvilla mit Innenhof ---------------------------------------------------------------- */
function ortStadtvilla(){const R=rahmen('Stadtvilla mit Innenhof'),g=R.g;
  /* Haus: x -11..11, z -14..5. Vorne (+z) Eingang, dahinter Atrium mit Becken, hinten Speiseraum, Arbeitszimmer, Küche und der Garten mit Säulengang */
  box(22.4,.12,19.4,0xe8dfcc,0,.06,-4.5,g);
  /* Mosaikboden im Atrium: weiß mit schwarzem Rand und schwarzem Punktmuster */
  [[0,1.05,21.4,.5],[0,-4.55,21.4,.5]].forEach(q=>box(q[2],.04,q[3],0x2a2a2a,q[0],.14,q[1],g));[[-10.55,-1.75],[10.55,-1.75]].forEach(q=>box(.5,.04,6.1,0x2a2a2a,q[0],.14,q[1],g));
  for(let x=-9.6;x<=9.7;x+=1.2)for(let z=.1;z>=-3.8;z-=1.2){if(Math.abs(x)<2.6&&z<.2&&z>-3.8)continue;R.i('box',x,.135,z,.42,.03,.42,(Math.round(x/1.2)+Math.round(z/1.2))%2?0x2a2a2a:0xb8442e,.785)}
  /* bunter Mosaikboden im Speiseraum, Schachbrett im Arbeitszimmer */
  for(let x=-10.5;x<=-3.4;x+=.55)for(let z=-5.45;z>=-7.9;z-=.55){const i=Math.round((x+10.5)/.55),j=Math.round((z+5.45)/.55);R.i('box',x,.135,z,.52,.03,.52,(i+j)%2?0xe2c48a:((i%4===0||j%2===0)?0xb8442e:0x3a6aa8))}
  box(2.2,.05,2.2,0xf2ece0,-7.4,.16,-6.6,g);box(1.4,.06,1.4,0x3a6aa8,-7.4,.17,-6.6,g);sph(.45,0xe2c48a,-7.4,.2,-6.6,g,1,.1,1);
  for(let x=-2.4;x<=2.5;x+=.6)for(let z=-5.5;z>=-7.9;z-=.6)R.i('box',x,.135,z,.56,.03,.56,(Math.round(x/.6)+Math.round(z/.6))%2?0x2a2a2a:0xf2ece0);
  /* Außenwände (unten rot, oben ocker) */
  const H=4,HI=3.4,RT=R_ROT,OC=R_OCKER;
  woW(R,-11,5,-1.3,5,H,OC,.4,RT);woW(R,1.3,5,11,5,H,OC,.4,RT);woW(R,-11,5,-11,-14,H,OC,.4,RT);woW(R,11,5,11,-14,H,OC,.4,RT);woW(R,-11,-14,11,-14,H,OC,.4,RT);
  /* Innenwände */
  woW(R,-1.3,5,-1.3,1.5,HI,OC,.3,RT);woW(R,1.3,5,1.3,1.5,HI,OC,.3,RT);
  woW(R,-11,1.5,-6.6,1.5,HI,OC,.3,RT);woW(R,-5,1.5,-1.3,1.5,HI,OC,.3,RT);woW(R,1.3,1.5,5,1.5,HI,OC,.3,RT);woW(R,6.6,1.5,11,1.5,HI,OC,.3,RT);
  woW(R,-11,-5,-7.8,-5,HI,OC,.3,RT);woW(R,-6,-5,-2.6,-5,HI,OC,.3,RT);woW(R,2.6,-5,6,-5,HI,OC,.3,RT);woW(R,7.8,-5,11,-5,HI,OC,.3,RT);
  woW(R,-3,-5,-3,-8.2,HI,OC,.3,RT);woW(R,3,-5,3,-8.2,HI,OC,.3,RT);
  woW(R,-11,-8.2,-2.2,-8.2,HI,OC,.3,RT);woW(R,2.2,-8.2,6.8,-8.2,HI,OC,.3,RT);woW(R,8.6,-8.2,11,-8.2,HI,OC,.3,RT);
  /* schwarze Bildfelder an den Atriumwänden */
  [[-10.77,-1.8,Math.PI/2],[10.77,-1.8,-Math.PI/2]].forEach(q=>{[-1.4,1.4].forEach(dz=>{const p=box(1.6,1.3,.04,0x2a2a2a,q[0],2.2,q[1]+dz,g);p.rotation.y=q[2];const p2=box(1.2,.9,.05,0xd8b060,q[0],2.2,q[1]+dz,g);p2.rotation.y=q[2]})});
  /* Eingang: Pfeiler, Türsturz, offene Türflügel */
  [-1.6,1.6].forEach(x=>{box(.5,3.0,.6,R_MARMOR,x,1.5,5.25,g,true);R.k(x,5.25,.35)});box(3.8,.45,.7,R_MARMOR,0,3.2,5.25,g);
  [-1,1].forEach(s=>{const t=box(1.1,2.6,.1,0x6a4220,s*1.0,1.3,4.1,g);t.rotation.y=s*1.2});
  /* Dach vorn (über Eingang und Schlafzimmern) */
  woPult(g,0,4.55,3.3,23,4.8,.2);
  /* Atrium: Becken (Impluvium) mit vier Säulen und schmalem Dach um die Öffnung */
  box(3.4,.36,2.0,0xd8d0c0,0,.18,-1.8,g,true);box(2.9,.1,1.5,WASSER,0,.3,-1.8,g);box(1.8,.04,.8,0x6ec0ea,0,.36,-1.8,g);R.kasten(0,-1.8,3.4,2.0);
  const wel=box(2.4,.03,1.2,0x8ad0f0,0,.385,-1.8,g);bewegt(wel,t=>{const k=.7+Math.sin(t*1.6)*.25;wel.scale.set(2.4*k,.03,1.2*k)});
  [[-2.2,-.5],[2.2,-.5],[-2.2,-3.1],[2.2,-3.1]].forEach(q=>{saeule(g,q[0],q[1],3.6,.24,R_MARMOR);R.k(q[0],q[1],.25)});
  [[0,-.5],[0,-3.1]].forEach(q=>box(4.9,.4,.45,R_MARMOR,q[0],3.8,q[1],g));[[-2.2,-1.8],[2.2,-1.8]].forEach(q=>box(.45,.4,3.05,R_MARMOR,q[0],3.8,q[1],g));
  [[0,.25,6.4,1.5,-.25],[0,-3.85,6.4,1.5,.25]].forEach(q=>woPult(g,q[0],4.15,q[1],q[2],q[3],q[4]));
  [[-2.95,-1.8],[2.95,-1.8]].forEach((q,i)=>{const s=grp(q[0],0,q[1],g);s.rotation.y=Math.PI/2;woPult(s,0,4.15,0,2.6,1.5,i?-.25:.25)});
  /* Hausaltar (Lararium) an der Westwand mit Großmutter */
  (function(){const a=grp(-10.4,0,-1.8,g);a.rotation.y=Math.PI/2;box(1.8,1.1,.7,R_MARMOR,0,.55,0,a,true);box(1.6,1.3,.5,0xb8442e,0,1.75,-.05,a);[-.65,.65].forEach(x=>cyl(.08,1.3,R_MARMOR,x,1.75,.2,a));const gb=box(1.9,.22,.75,R_MARMOR,0,2.5,0,a);sph(.6,R_MARMOR,0,2.6,0,a,1.5,.4,.6);
    sph(.14,R_BRONZE,-.3,1.3,0,a);cyl(.1,.35,R_BRONZE,-.3,1.25,0,a);sph(.14,R_BRONZE,.3,1.3,0,a);cyl(.1,.35,R_BRONZE,.3,1.25,0,a);sph(.1,0xffd040,0,1.2,.15,a);R.kasten(-10.4,-1.8,.9,2)})();
  const oma=rroem(R,-9.1,-1.8,-Math.PI/2,4,{frau:1,stola:0x6a8a3a,hr:0xd8d8d8});armSchwung(oma,'ar',1.6,.25,1.2);armSchwung(oma,'al',1.6,.25,1.2,.5);
  /* Truhe und Katze im Atrium */
  (function(){const t=grp(9.6,0,-3.4,g);t.rotation.y=-Math.PI/2;box(1.6,.9,.9,0x7a4a2a,0,.45,0,t,true);[-.5,.5].forEach(x=>box(.12,.94,.94,R_BRONZE,x,.45,0,t));box(1.66,.1,.96,R_BRONZE,0,.9,0,t);R.kasten(9.6,-3.4,1,1.7)})();
  const ka=katzeM(g,0xe0a050);ka.position.set(4,0,-1.2);ka.rotation.y=2.4;leben(ka);R.k(4,-1.2,.5);
  /* Speiseraum (links hinten): drei Liegen, Tischchen, zwei liegende Figuren */
  const liege=(x,z,ry,w)=>{const l=grp(x,0,z,g);l.rotation.y=ry;box(w,.5,1.0,0x7a4a2a,0,.35,0,l,true);box(w-.1,.18,.95,0xc84a3a,0,.69,0,l);sph(.4,0xe0a030,-w/2+.35,.9,0,l,.8,.5,1.1);[-1,1].forEach(a=>[-1,1].forEach(b=>cyl(.06,.32,R_BRONZE,a*(w/2-.15),.13,b*.38,l)));return l};
  liege(-9,-7.45,0,2.8);liege(-5.2,-7.45,0,2.8);R.kasten(-7.1,-7.45,7.6,1.1);
  woLiegt(R,-10,-7.45,Math.PI/2,1,{toga:1,kranz:1},-.45);const lf=woLiegt(R,-6.2,-7.45,Math.PI/2,3,{frau:1,stola:R_PURPUR},-.45);armSchwung(lf,'ar',1.2,.3,1.4);
  (function(){const t=grp(-7.4,0,-6.2,g);cyl(.55,.08,R_MARMOR,0,.7,0,t,true);cyl(.1,.66,R_BRONZE,0,.33,0,t);sph(.3,0xd8c8a0,0,.8,0,t,1,.35,1);[0xb8302a,0x6a8a3a,0xe0a030,0x8a3a6a].forEach((c,i)=>sph(.1,c,Math.cos(i*1.6)*.15,.88,Math.sin(i*1.6)*.15,t));cyl(.08,.22,R_GOLD,.35,.85,.15,t);R.k(-7.4,-6.2,.6)})();
  /* Arbeitszimmer: Hausherr mit Schriftrolle, Tisch mit Rollen, Büste */
  const hh=rroem(R,-1.6,-6.6,.3,0,{toga:1,arme:.9});const rolle=cyl(.07,.6,0xf2ead8,0,-.8,.2,hh.ar);rolle.rotation.z=Math.PI/2;
  woSteintisch(g,1.7,-7.2,1.6,.9);R.kasten(1.7,-7.2,1.7,1);for(let i=0;i<4;i++){const r=cyl(.08,.6,0xf2ead8,1.4+i*.2,1.12,-7.2+(i%2)*.15,g);r.rotation.z=Math.PI/2}
  (function(){const b=grp(2.4,0,-5.6,g);cyl(.25,1.4,R_MARMOR,0,.7,0,b,true);sph(.3,R_MARMOR,0,1.75,0,b,1,1.2,1);sph(.35,R_MARMOR,0,1.45,0,b,1.4,.5,.8);R.k(2.4,-5.6,.35)})();
  /* Küche (rechts hinten): Herd mit Feuer und Topf, Regal mit Amphoren, Köchin */
  box(1.4,1,2.6,0xb8a888,10.1,.5,-6.6,g,true);R.kasten(10.1,-6.6,1.5,2.7);woFeuer(g,10.1,1,-6.2,.6);[[-.3,0],[.3,0]].forEach(q=>box(.08,.4,.08,0x3a3a3a,10.1+q[0],1.2,-7.3,g));const topf=cyl(.4,.5,R_BRONZE,10.1,1.45,-7.3,g);
  rauch(g,10.1,2.2,-6.6);
  box(5,.12,.6,R_HOLZ,6,1.8,-7.8,g);box(5,.12,.6,R_HOLZ,6,2.6,-7.8,g);for(let i=0;i<6;i++){R.i('sph',4.0+i*.8,2.1,-7.8,.2,.25,.2,i%2?R_TON:0xd8c8a0);R.i('sph',4.0+i*.8,2.95,-7.8,.18,.22,.18,i%2?0x6a8a3a:R_TON)}
  amphore(4,-7.5,g);amphore(4.7,-7.6,g,.9);R.k(4.35,-7.55,.8);
  const ko=rroem(R,8.9,-6.6,Math.PI/2,5,{frau:1,schuerze:1,tuch:0xf2f0e6});armSchwung(ko,'ar',1.1,.35,2.2);
  /* Dienerin trägt Speisen von der Küche zum Speiseraum */
  const di=woGeh(R,[[6.9,-6.8],[6.9,-4.35],[3.6,-4.35],[-3.6,-4.35],[-6.9,-4.35],[-6.9,-5.6],[-6.9,-4.35],[-3.6,-4.35],[3.6,-4.35],[6.9,-4.35]],6,{frau:1,schuerze:1,arme:1.2},.9,0);
  (function(){const t=grp(0,-.75,.35,di.ar);t.rotation.x=1.2;cyl(.35,.05,R_BRONZE,0,0,0,t);sph(.12,0xe0a030,.1,.08,0,t);sph(.1,0xb8302a,-.1,.07,.05,t)})();
  /* Säulengang und Garten (Peristyl) */
  [-8.6,-6.2,-4,-1.8,1.8,4,6.2,8.6].forEach(x=>{saeule(g,x,-9.6,3.6,.24,R_MARMOR);R.k(x,-9.6,.3)});box(19.2,.4,.5,R_MARMOR,0,3.8,-9.6,g);woPult(g,0,4.05,-8.9,22.4,1.8,.25);
  box(19.6,.16,3.8,0x6a5a3a,0,.08,-11.95,g);
  /* Brunnen mit Wasserstrahl in der Gartenmitte */
  cyl(1.1,.5,R_MARMOR,0,.25,-11.9,g,true);cyl(.95,.06,WASSER,0,.5,-11.9,g);cyl(.18,1.2,R_MARMOR,0,.9,-11.9,g);sph(.35,R_MARMOR,0,1.55,-11.9,g,1,.4,1);R.k(0,-11.9,1.15);
  const sp=[0,1,2,3].map(i=>sph(.12,0xbfe6f8,0,1.7,-11.9,g));bewegt(sp[0],t=>{sp.forEach((p,i)=>{const f=(t*.9+i*.25)%1,a=i*1.57;p.position.set(Math.cos(a)*f*.7,1.7+Math.sin(f*Math.PI)*.6-f*.9,-11.9+Math.sin(a)*f*.7)})});sp.forEach(p=>p.userData.keep=1);
  /* Beete mit Buchshecken, Rosen, Zitronenbäumchen in Töpfen */
  woHecke(R,-9,-10.4,-3,-10.4);woHecke(R,3,-10.4,9,-10.4);woHecke(R,-9,-13.0,-2,-13.0);woHecke(R,2,-13.0,9,-13.0);
  for(let i=0;i<40;i++){const x=(nr()<.5?-1:1)*(2.2+nr()*6.4),z=-11+nr()*-1.8;if(Math.hypot(x,z+11.9)<1.6||Math.hypot(x+6,z+11.9)<.9||Math.hypot(x+3.2,z+12.6)<.9)continue;const h=.4+nr()*.3;R.i('cyl',x,h/2,z,.03,h,.03,0x3f7a36);R.i('blm',x,h+.05,z,.16,.12,.16,[0xe0405a,0xf2f0e6,0xf47ab0,0xffd45e][i%4])}
  [[-9.2,-11.9],[9.2,-11.9]].forEach(q=>{cyl(.45,.7,R_TON,q[0],.35,q[1],g,true);R.i('cyl',q[0],1.2,q[1],.08,1,.08,0x6a4a32);R.i('sph',q[0],2,q[1],.75,.7,.75,0x3f8a3a);for(let k=0;k<5;k++)R.i('sph',q[0]+Math.cos(k*1.3)*.5,2+Math.sin(k*2)*.3,q[1]+Math.sin(k*1.3)*.5,.1,.1,.1,0xf2d030);R.k(q[0],q[1],.55)});
  /* Gartenbild an der Rückwand */
  box(18.6,2.2,.05,0x7aa86a,0,2.1,-13.76,g);box(18.6,.6,.06,0x9ac8e0,0,3,-13.75,g);for(let i=0;i<22;i++)R.i('sph',-8.8+i*.84,1.3+nr()*1.4,-13.72,.18,.18,.05,[0x3f7a36,0xe0405a,0xf2f0e6,0x2a5a32][i%4]);
  for(let i=0;i<4;i++)R.i('sph',-7+i*4.4,2.9,-13.72,.22,.12,.05,0x6a5038);
  /* Kinder spielen mit einem Ball im Garten */
  const A=[-6,-11.9],B=[-3.2,-12.6],k1=rroem(R,A[0],A[1],Math.atan2(B[0]-A[0],B[1]-A[1]),2,{kind:1}),k2=rroem(R,B[0],B[1],Math.atan2(A[0]-B[0],A[1]-B[1]),5,{kind:1,frau:1});
  armSchwung(k1,'ar',1.3,.6,Math.PI*.55);armSchwung(k2,'ar',1.3,.6,Math.PI*.55,Math.PI);
  const ball=sph(.2,0xd8302a,A[0],1.3,A[1],g);bewegt(ball,t=>{const u=(t*.55)%2,f=(1-Math.cos(Math.PI*u))/2;ball.position.set(A[0]+(B[0]-A[0])*f,1.3+Math.abs(Math.sin(Math.PI*u))*1.4,A[1]+(B[1]-A[1])*f)});
  /* Schlafzimmer und Kinderzimmer (unter dem Dach): Bett, Truhe, Spielzeug */
  box(2.6,.6,1.3,0x8a5a32,-8.6,.3,3.3,g,true);box(2.5,.2,1.2,0xf2ece0,-8.6,.7,3.3,g);sph(.35,0xe0d0b0,-9.5,.85,3.3,g,1,.4,1);R.kasten(-8.6,3.3,2.7,1.4);
  box(1.2,.8,1.6,0x8a5a32,8.6,.4,3.4,g,true);R.kasten(8.6,3.4,1.3,1.7);sph(.18,0xd8302a,5.8,.3,3.4,g);const rf=new THREE.Mesh(new THREE.TorusGeometry(.4,.05,5,14),mat(0x9a6a3a));rf.position.set(4.6,.45,3.8);rf.rotation.x=1.2;g.add(rf);
  /* Vorgarten: Plattenweg, Beete, Zypressen, Bank, Hund */
  for(let z=5.8;z<=15.5;z+=.95)R.i('box',0,.07,z,2.3,.06,.85,(Math.round(z)%2)?0xd8d0c0:0xccc4b2);
  [[-6.5,8.8],[6.5,8.8]].forEach(q=>{box(6.6,.25,3.2,0x6a5a3a,q[0],.12,q[1],g);woHecke(R,q[0]-3.3,q[1]-1.6,q[0]+3.3,q[1]-1.6);woHecke(R,q[0]-3.3,q[1]+1.6,q[0]+3.3,q[1]+1.6);R.kasten(q[0],q[1],6.6,3.2);
    for(let i=0;i<22;i++){const x=q[0]-2.8+nr()*5.6,z=q[1]-1.1+nr()*2.2,h=.35+nr()*.3;R.i('cyl',x,.25+h/2,z,.03,h,.03,0x3f7a36);R.i('blm',x,.25+h+.05,z,.15,.12,.15,BLF[i%6])}});
  [[-10.5,13],[10.5,13],[-12.5,6.5],[12.5,6.5]].forEach(q=>{const p=R.P(q[0],q[1]);zypresse(p[0],p[1],.9);R.k(q[0],q[1],.5)});
  (function(){const b=grp(5.5,0,12.6,g);b.rotation.y=Math.PI;box(2.4,.18,.7,R_MARMOR,0,.6,0,b,true);[-.9,.9].forEach(x=>box(.4,.6,.6,R_MARMOR,x,.3,0,b));R.kasten(5.5,12.6,2.5,.8)})();
  const hu=hundM(g);hu.position.set(-4.4,0,12.4);hu.rotation.y=.6;leben(hu);R.k(-4.4,12.4,.7);
  woRand(R,70,11.5,16,(x,z)=>z<5.6&&Math.abs(x)<11.6)}

/* ---------------------------------------------------------------- 2. Mietshaus mit Läden ---------------------------------------------------------------- */
function ortMietshaus(){const R=rahmen('Mietshaus mit Läden'),g=R.g;
  /* Straßenpflaster vor dem Haus */
  R.sch(0,1,13,0xc8bca4,.06);for(let i=0;i<120;i++){const x=-11+nr()*22,z=2+nr()*9.5;if(Math.hypot(x,z)>12.6)continue;R.i('box',x,.07,z,.7+nr()*.4,.04,.6+nr()*.3,[0x9a948a,0xa8a092,0x8e887e][i%3],nr()*3)}
  /* Erdgeschoss: vier Läden mit Theken, darüber drei Wohngeschosse */
  box(18,3.4,7.2,R_PUTZ,0,1.7,-4.4,g,true);
  [-9,-4.5,0,4.5,9].forEach(x=>box(.5,3.4,2.4,0xd8c8a8,x,1.7,.35,g,true));box(18.6,.3,2.6,0xc8b894,0,3.55,.35,g);
  const LADEN=[[-6.75,0xc84a3a],[-2.25,0x3a6aa8],[2.25,0x6a8a3a],[6.75,0xe0a030]];
  LADEN.forEach((q,i)=>{const x=q[0];box(4,3.3,.06,[0xb8442e,0xe2c48a,0xb8442e,0xe2c48a][i],x,1.65,-.77,g);box(3.4,1.05,.6,0xd8d0c0,x,.52,1.1,g,true);box(3.6,.1,.7,R_MARMOR,x,1.08,1.1,g);box(3.8,.12,.5,R_HOLZ,x,2.2,-.55,g);box(3.8,.12,.5,R_HOLZ,x,1.4,-.55,g);
    /* Markise aus Stoff */
    const m=box(4,.08,1.4,q[1],x,3.2,2.0,g);m.rotation.x=.35});
  /* Laden 1: Obst und Gemüse */
  for(let i=0;i<12;i++)R.i('sph',-8+i*.22,1.25,1.0+(i%2)*.2,.14,.14,.14,[0xd83a2a,0xe8a030,0x6a9a3a][i%3]);for(let i=0;i<6;i++)R.i('sph',-8+i*.5,2.42,-.55,.18,.18,.18,[0x7a3a6a,0x6a9a3a][i%2]);korb(-5.6,1.4,0xd83a2a,g).position.y=1.13;
  /* Laden 2: Stoffballen */
  for(let i=0;i<6;i++){const c=cyl(.2,1.0,[0xb8442e,0x3a6aa8,0xe0a030,0x8a5a9a,0xf2ece0,0x6a8a3a][i],-3.6+i*.5,1.32,1.1,g);c.rotation.z=Math.PI/2;c.rotation.y=Math.PI/2}for(let i=0;i<5;i++)R.i('box',-3.4+i*.6,1.6,-.55,.5,.3,.35,[0xb8442e,0x3a6aa8,0xe0a030,0x8a5a9a,0x6a8a3a][i]);
  /* Laden 3: Öl und Wein in Amphoren */
  amphorenReihe(g,2.25,2.35,-.55,5,0);for(let i=0;i<3;i++){const a=amphore(.9+i*1.3,-.2,g,.75)}cyl(.25,.3,R_TON,1.6,1.28,1.1,g);cyl(.25,.3,R_TON,2.6,1.28,1.1,g);
  /* Laden 4: Öllampen und Schalen */
  for(let i=0;i<9;i++){R.i('sph',5.4+i*.32,1.2,1.1,.13,.06,.09,0xc0703a);R.i('sph',5.4+i*.32,1.58,-.55,.13,.07,.1,0xb8582e)}for(let i=0;i<5;i++)R.i('sph',5.4+i*.6,2.32,-.55,.22,.08,.22,0xb8442e);
  /* Händlerinnen und Händler hinter den Theken */
  const h1=rroem(R,-6.4,.1,0,1,{frau:1,schuerze:1});armSchwung(h1,'ar',.9,.4,2);const h2=rroem(R,-2.2,.1,.2,2,{});armSchwung(h2,'al',1.4,.3,1.5);const h3=rroem(R,6.9,.1,-.2,3,{frau:1,tuch:0x3a6aa8});armSchwung(h3,'ar',1.6,.3,2.4,1);
  R.kasten(0,-3.3,18.6,9.9);
  /* Wohngeschosse */
  box(18,8.1,9.5,R_OCKER,0,7.75,-3.25,g,true);/* Fenster auf Rück- und Seitenwänden (nach Prüfung 06.12.) */[5.1,7.8,10.5,1.9].forEach((y,f)=>{[-7,-4.2,-1.4,1.4,4.2,7].forEach(x=>{if(f===3&&Math.abs(x)<2)return;R.i('box',x,y,-8.04,.9,1.2,.06,0x2a2018);R.i('box',x,y-.66,-8.08,1.1,.1,.16,0xd8c8a8);if(f<3){R.i('box',x-.62,y,-8.07,.3,1.2,.05,0x3a6a3a);R.i('box',x+.62,y,-8.07,.3,1.2,.05,0x3a6a3a)}});if(f<3)[-1,1].forEach(q=>[-6.2,-3.2,-.3].forEach(z=>{R.i('box',q*9.04,y,z,.06,1.2,.9,0x2a2018);R.i('box',q*9.08,y-.66,z,.16,.1,1.1,0xd8c8a8)}))});[3.75,6.5,9.2,11.85].forEach(y=>box(18.3,.22,9.8,0xd8c8a8,0,y,-3.25,g));
  const gd=grp(0,0,-3.25,g);ziegeldach(gd,18,9.5,11.9,.4,R_OCKER);
  /* Fenster mit Läden (vorn und an den Seiten) */
  [4.9,7.7,10.4].forEach((y,f)=>{[-7.2,-3.6,0,3.6,7.2].forEach(x=>{R.i('box',x,y,1.53,.9,1.05,.06,0x2a2018);R.i('box',x-.62,y,1.56,.34,1.05,.05,0x6a8a3a,.0);R.i('box',x+.62,y,1.56,.34,1.05,.05,0x6a8a3a)});
    [-6.8,-4,-1.2].forEach(z=>{[-1,1].forEach(s=>R.i('box',s*9.03,y,z,.06,1.05,.9,0x2a2018))})});
  /* Holzbalkone mit Wäsche und Blumentöpfen */
  const balkon=(x0,x1,y)=>{const w=x1-x0,cx=(x0+x1)/2;box(w,.18,1.4,0x8a5a32,cx,y,2.2,g,true);box(w,.1,.1,0x6a4220,cx,y+1,2.85,g);for(let x=x0+.1;x<=x1;x+=.5)R.i('box',x,y+.5,2.85,.07,1,.07,0x6a4220);
    for(let x=x0+.5;x<x1;x+=2){const k=box(.16,.16,1.3,0x6a4220,x,y-.25,2.05,g);k.rotation.x=.5}for(let x=x0+.6;x<x1;x+=1.1){R.i('cyl',x,y+1.18,2.92,.17,.3,.17,R_TON);R.i('sph',x,y+1.42,2.92,.22,.16,.22,0x3f8a3a);R.i('sph',x+.08,y+1.55,2.92,.09,.09,.09,BLF[Math.floor(x*3+9)%6])}};
  balkon(-8.2,3.2,3.8);balkon(.4,8.2,6.55);
  /* Wäscheleine zwischen zwei Stangen über dem Balkon, Wäsche weht */
  [[-8,6.6],[-1,6.6]].forEach(q=>cyl(.05,2.7,0x6a4220,q[0],q[1]-1.4,2.75,g));box(7,.03,.03,0xe8e0d0,-4.5,6.2,2.75,g);
  const WAE=[];[-7.2,-6.1,-4.9,-3.7,-2.4].forEach((x,i)=>{const p=grp(x,6.18,2.75,g);const t=box(i%2?.9:.7,i%2?1.1:.8,.04,[0xf2ece0,0xb8442e,0x3a6aa8,0xe0a030,0xf2ece0][i],0,-.5,0,p);t.position.y=-(i%2?.55:.4);WAE.push(p)});
  bewegt(WAE[0],t=>WAE.forEach((p,i)=>{p.rotation.x=.18+Math.sin(t*2.2+i*.9)*.2}));WAE.forEach(p=>p.userData.keep=1);
  /* Leute auf den Balkonen und an den Fenstern */
  const fw=roemer(-5,1.9,0,4,{frau:1,tuch:0xe0a030},g);fw.g.position.y=3.9;armSchwung(fw,'ar',2.6,.3,1.6);armSchwung(fw,'al',2.4,.3,1.6,1);
  const ki=roemer(1.6,2.0,0,6,{kind:1},g);ki.g.position.y=3.9;armSchwung(ki,'ar',2.6,.5,5);
  const op=roemer(5.2,2.1,Math.PI/2,2,{sitzt:1,hr:0xd8d8d8,bart:1,bartf:0xe8e8e8},g);woSitz(op,7.195);box(.6,.55,.6,0x8a5a32,5.2,6.92,2.1,g);armSchwung(op,'ar',.6,.25,1.3);
  woFensterKopf(g,-7.2,9.95,1.45,0,3);woFensterKopf(g,3.6,9.95,1.45,0,1);woFensterKopf(g,7.2,4.45,1.45,0,5);
  const kz=katzeM(g,0x5a5a60);kz.position.set(2.4,3.9,2.3);kz.rotation.y=Math.PI;leben(kz);
  /* Außentreppe an der Ostseite bis zum ersten Wohngeschoss */
  for(let i=0;i<9;i++){const y=(i+1)*.41;box(1.5,y,.9,0xc8bca4,10,y/2,1.0-i*.9,g,true)}box(1.5,.2,1.6,0xc8bca4,10,3.7,-7.3,g,true);box(1.5,3.6,1.6,0xc0b49c,10,1.8,-7.3,g);
  box(.08,.1,8.9,0x6a4220,10.72,2.95,-2.6,g).rotation.x=.43;for(let i=0;i<5;i++)R.i('box',10.72,.9+i*.82+.5,.8-i*1.9,.08,1,.08,0x6a4220);R.i('box',9.03,4.8,-7.3,.06,2.1,1.1,0x5a3a22);R.kasten(10,-3.2,1.6,9.6);
  /* Leute auf der Straße, Wasserbrunnen, Karren, Kind mit Hund */
  woGeh(R,[[-8.5,3.8],[8,3.8],[8,5.4],[-8.5,5.4]],0,{toga:1},1,0);woGeh(R,[[8,5.4],[-8.5,5.4],[-8.5,3.8],[8,3.8]],7,{frau:1,korb:1,tuch:0xb8442e},1,9);
  brunnenM(g,7.4,8.6,.7);R.k(7.4,8.6,1.1);
  const kr=karren(g,'amphoren');kr.position.set(-8.6,0,8.6);kr.rotation.y=.4;R.k(-9.2,8.9,1.3);R.k(-7.6,8.2,1.1);
  const kd=rroem(R,-4.6,9.6,1.2,5,{kind:1,frau:1});armSchwung(kd,'ar',.9,.5,3);const hd=hundM(g);hd.position.set(-3.2,0,10.2);hd.rotation.y=Math.PI;leben(hd);R.k(-3.2,10.2,.6);
  amphore(...R.P(-10.6,2.6));amphore(...R.P(-11.1,3.4),null,.85);fass(...R.P(10.8,3.6),0x8a5a32);kiste(...R.P(5.5,10.8),0xe8a030).rotation.y=.3;R.k(5.5,10.8,.7);
  [[-11.6,-2],[11.8,-5]].forEach(q=>{const p=R.P(q[0],q[1]);pinie(p[0],p[1],.8);R.k(q[0],q[1],.5)});
  woRand(R,40,10,13,(x,z)=>z<2.6)}

/* ---------------------------------------------------------------- 3. Bäckerei mit Eselsmühle ---------------------------------------------------------------- */
function woMuehle(R,x,z,esel){const g=R.g,m=grp(x,0,z,g);cyl(1.25,.5,0x9a948a,0,.25,0,m,true);cyl(1.05,.06,0xe8dcc0,0,.52,0,m);cone(.6,1.0,0x7a7468,0,1.0,0,m);
  const rot=grp(0,0,0,m);const u=cone(.8,1,0x8a847a,0,1.05,0,rot,true);u.rotation.x=Math.PI;cone(.8,1,0x8a847a,0,2.05,0,rot,true);sph(.6,0xe0c060,0,2.5,0,rot,1,.25,1);
  box(1.9,.25,.25,R_HOLZ,0,1.55,0,rot);const be=box(.18,.18,2.2,R_HOLZ,0,1.45,1.1,rot);let tier;
  if(esel){tier=eselM(rot);tier.position.set(0,0,2.25);leben(tier);box(.1,.1,.9,0x6a4220,.3,1.3,2.25,rot)}
  else{tier=roemer(0,1.9,Math.PI/2,7,{arme:1.35},rot);}
  bewegt(rot,t=>{rot.rotation.y=t*(esel?.45:.38);if(!esel){const q=Math.sin(t*5)*.5;tier.bl.rotation.x=q;tier.br.rotation.x=-q}});R.k(x,z,3.1);
  for(let i=0;i<10;i++){const a=i/10*6.283;R.i('sph',x+Math.cos(a)*1.3,.06,z+Math.sin(a)*1.3,.12,.05,.12,0xe8dcc0)}return m}
function ortBaeckerei(){const R=rahmen('Bäckerei mit Eselsmühle'),g=R.g;
  /* Hof mit Basaltpflaster */
  R.sch(0,0,12,0xb0a690,.06);for(let i=0;i<90;i++){const a=nr()*6.283,q=nr()*11.4,x=Math.cos(a)*q,z=Math.sin(a)*q;R.i('box',x,.07,z,.8+nr()*.3,.04,.7+nr()*.3,[0x8e887e,0x9a948a,0x84807a][i%3],nr()*3)}
  /* Backhaus hinten: Rückwand, Seitenwände, Pultdach über dem Knetplatz */
  woW(R,-8,-10,8,-10,3.8,R_PUTZ,.4,0xb8a888);woW(R,-8,-10,-8,-5.5,3.8,R_PUTZ,.4,0xb8a888);woW(R,8,-10,8,-5.5,3.8,R_PUTZ,.4,0xb8a888);
  [[-.6,-5.6],[3.6,-5.6],[7.8,-5.6]].forEach(q=>{cyl(.2,3.5,R_HOLZ,q[0],1.75,q[1],g,true);R.k(q[0],q[1],.3)});woPult(g,3.6,4.1,-7.8,9.4,5.2,.22);
  /* Kuppelofen aus Ziegeln mit Feuer und Rauch */
  (function(){const o=grp(-4.6,0,-7.4,g);box(4.2,1.4,3.2,0xa8583a,0,.7,0,o,true);sph(1.7,0xb8683e,0,1.4,-.1,o,1,.85,1);box(1.3,1.0,.5,0x2a1a12,0,1.7,1.45,o);const bo=new THREE.Mesh(new THREE.TorusGeometry(.62,.16,5,10,Math.PI),mat(0x9a4a2e));bo.position.set(0,2.2,1.5);o.add(bo);
    box(1.0,.6,.2,0xff7a1a,0,1.55,1.4,o).material=woGl(0xff7a1a);woFeuer(o,0,1.45,1.2,.55);box(.7,1.6,.7,0x9a4a2e,0,3.4,-.9,o,true);rauch(o,0,4.3,-.9);box(4.4,.12,.5,R_HOLZ,0,1.45,1.6,o)})();R.kasten(-4.6,-7.4,4.4,3.4);
  const hp=R.P(-7.4,-3.6);holzstapel(hp[0],hp[1],0);
  /* Bäckerin schiebt mit dem Brotschieber Brote in den Ofen */
  const bae=rroem(R,-4.4,-4.4,Math.PI,0,{frau:1,schuerze:1,tuch:0xf2f0e6,arme:1.2});cyl(.05,2.4,R_HOLZ,0,-1.9,0,bae.ar);box(.5,.6,.04,R_HOLZ,0,-3.2,0,bae.ar);armSchwung(bae,'ar',1.2,.25,1.4);armSchwung(bae,'al',1.2,.25,1.4);
  /* Knettisch mit Teig, Bäcker knetet; Regale mit Broten */
  tischL(g,3.6,-7.6,3.2,1.3,0xb89a6a);R.kasten(3.6,-7.6,3.3,1.4);for(let i=0;i<5;i++)R.i('sph',2.4+i*.6,1.12,-7.5+(i%2)*.25,.24,.14,.22,0xf2e6c8);
  const kn=rroem(R,3.6,-8.9,0,2,{schuerze:1,arme:1.1});armSchwung(kn,'ar',1.1,.3,3);armSchwung(kn,'al',1.1,.3,3,Math.PI);
  [1.0,1.8,2.6].forEach(y=>box(6,.1,.55,R_HOLZ,3.6,y,-9.5,g));for(let i=0;i<10;i++){woBrot(R,1.0+i*.58,1.05,-9.5,.8);woBrot(R,1.0+i*.58,1.85,-9.5,.8)}
  /* zwei Mühlen: die eine dreht der Esel, die andere ein Arbeiter */
  woMuehle(R,-3.8,.2,true);woMuehle(R,4.6,-.6,false);
  [[-7.6,-.6],[-7.9,.6],[-7.2,1.6]].forEach(q=>{const p=R.P(q[0],q[1]);sack(p[0],p[1],0xd8c090,1)});const ms=R.P(8.6,-3);sack(ms[0],ms[1],0xe8dcc0,.9);
  /* Verkaufstheke vorn mit Broten, Verkäuferin, Kundin mit Kind */
  (function(){const t=grp(6.6,0,4.2,g);t.rotation.y=-.35;box(3.8,1.05,.8,0xd8d0c0,0,.52,0,t,true);box(4,.1,.9,R_MARMOR,0,1.08,0,t);box(4.2,.12,1.6,0xb8442e,0,3.0,-.4,t);[-1.9,1.9].forEach(x=>cyl(.08,3,R_HOLZ,x,1.5,.3,t))})();R.kasten(6.6,4.2,4,1.1,-.35);
  for(let i=0;i<6;i++){const a=-.35,lx=-1.6+i*.62;woBrot(R,6.6+lx*Math.cos(a),1.13,4.2-lx*Math.sin(a),.9)}
  const vk=rroem(R,6.2,2.9,Math.PI-.35,1,{frau:1,schuerze:1});armSchwung(vk,'ar',1.3,.35,1.8);
  rroem(R,5.6,6.3,Math.PI-.3,4,{frau:1,korb:1,stola:0x6a8a3a});const kk=rroem(R,7.6,6.4,Math.PI-.5,6,{kind:1});armSchwung(kk,'ar',2.4,.5,4);
  /* Körbe mit Broten */
  [[-4.2,5.6],[-4.8,6.6]].forEach(q=>{korb(q[0],q[1],0xc0803a,g);R.k(q[0],q[1],.45)});
  /* Hühner picken Körner, Katze auf den Säcken */
  [[-7.6,4.4],[-6.6,6.2],[-8.4,6.4]].forEach((q,i)=>{const h=(i?henneM:hahnM)(g);h.position.set(q[0],0,q[1]);h.rotation.y=i*2;leben(h)});
  const kt=katzeM(g,0x8a6a4a);kt.position.set(-7.6,.95,-.4);kt.rotation.y=.6;leben(kt);
  amphore(...R.P(7.4,-3.6));amphore(...R.P(6.7,-4.1),null,.85);
  woRand(R,50,9,12,(x,z)=>z<-4)}

/* ---------------------------------------------------------------- 4. Töpferei mit Brennofen ---------------------------------------------------------------- */
function ortToepferei(){const R=rahmen('Töpferei mit Brennofen'),g=R.g;
  R.sch(0,0,12,0xc8ae88,.06);for(let i=0;i<40;i++){const a=nr()*6.283,q=nr()*11,x=Math.cos(a)*q,z=Math.sin(a)*q;R.i('sph',x,.07,z,.4+nr()*.4,.03,.3+nr()*.3,0xb89a70,nr()*3)}
  /* runder Brennofen mit Kuppel, Schürloch mit Glut, Rauch */
  (function(){const o=grp(-4,0,-5,g);cyl(2.3,2.4,0xa8583a,0,1.2,0,o,true);sph(2.3,0xb8683e,0,2.4,0,o,1,.65,1);cyl(.45,.6,0x9a4a2e,0,3.8,0,o);for(let i=0;i<8;i++){const a=i/8*6.283;box(.5,2.4,.1,0x9a4a2e,Math.cos(a)*2.32,1.2,Math.sin(a)*2.32,o).rotation.y=-a+Math.PI/2}
    box(1.3,1.0,1.4,0xa8583a,0,.5,2.4,o,true);box(.8,.6,.1,0xff7a1a,0,.5,3.12,o).material=woGl(0xff7a1a);woFeuer(o,0,.2,3.4,.5);rauch(o,0,4.2,0)})();R.k(-4,-5,2.6);R.kasten(-4,-2.6,1.4,1.4);
  const st=rroem(R,-2.2,-1.4,-2.4,3,{arme:.9});armSchwung(st,'ar',.9,.4,2.6);const sh=R.P(-8.4,-6.2);holzstapel(sh[0],sh[1],R.ry+.4);
  /* Werkstatt mit Pultdach: zwei Töpferscheiben, Töpfer an der Scheibe */
  woW(R,1.6,-9,8.8,-9,3.4,R_PUTZ,.35,0xb8a888);[[1.8,-4.2],[5.3,-4.2],[8.8,-4.2]].forEach(q=>{cyl(.18,3.3,R_HOLZ,q[0],1.65,q[1],g,true);R.k(q[0],q[1],.3)});woPult(g,5.2,3.85,-6.6,8,5.6,.2);
  const scheibe2=(x,z,dreht)=>{const s=grp(x,0,z,g);cyl(.55,.12,R_HOLZ,0,.2,0,s);cyl(.06,.75,0x5a3a22,0,.6,0,s);const k=grp(0,1.0,0,s);cyl(.38,.08,R_HOLZ,0,0,0,k);const t=grp(0,.04,0,k);cyl(.22,.35,0xb07a52,0,.2,0,t);sph(.26,0xb07a52,0,.28,0,t,1,.8,1);cyl(.12,.25,0xb07a52,0,.6,0,t);box(.04,.1,.02,0x8a5a3a,.22,.3,0,t);if(dreht)bewegt(k,q=>{k.rotation.y=q*6});R.k(x,z,.7);return s};
  scheibe2(4.2,-6.4,true);scheibe2(7.2,-6.4,false);hocker(g,4.2,-7.4,.55);hocker(g,7.2,-7.4,.55);
  const tp=roemer(4.2,-7.4,0,0,{sitzt:1,arme:1.15,schuerze:1},g);woSitz(tp,.6);armSchwung(tp,'ar',1.15,.12,3);armSchwung(tp,'al',1.15,.12,3,1.5);R.k(4.2,-7.4,.6);
  /* Regal mit frisch geformten (grauen) Gefäßen an der Wand */
  [.9,1.7,2.5].forEach(y=>box(6.6,.1,.5,R_HOLZ,5.3,y,-8.5,g));for(let i=0;i<11;i++)[.9,1.7,2.5].forEach((y,j)=>{const x=2.4+i*.58;if((i+j)%3===1)R.i('sph',x,y+.22,-8.5,.2,.18,.2,0xd8ccb4);else{R.i('cyl',x,y+.2,-8.5,.15,.3,.15,0xd8ccb4);R.i('sph',x,y+.38,-8.5,.11,.05,.11,0xcfc2a8)}});
  /* Trockengestelle im Hof */
  const ges=(x,z,ry)=>{const s=grp(x,0,z,g);s.rotation.y=ry;[-1.6,1.6].forEach(dx=>[-.3,.3].forEach(dz=>cyl(.06,2.4,R_HOLZ,dx,1.2,dz,s)));[.6,1.3,2.0].forEach(y=>box(3.4,.08,.7,0x9a6a3a,0,y,0,s));for(let i=0;i<6;i++)[.6,1.3,2.0].forEach((y,j)=>{const p=[-1.4+i*.56,y,0];const w=R.P(0,0);if((i+j)%2){cyl(.17,.28,0xd8ccb4,p[0],y+.18,0,s)}else sph(.18,0xd0c4ac,p[0],y+.2,0,s,1,.9,1)});R.kasten(x,z,3.6,1,ry);return s};
  ges(-8.4,2.2,Math.PI/2);ges(-6.4,6.6,.7);
  /* Tonhaufen, Lehrling knetet Ton, Wasserbottich */
  sph(1.5,0x9a6a4a,-7.6,0,-1.6,g,1.2,.7,1);sph(.9,0x8a5a3a,-6.6,.2,-2.6,g,1,.6,1);R.k(-7.6,-1.6,1.7);
  const lr=woKnie(R,-6.2,-.6,-2.2,6,{kind:1,schuerze:1});armSchwung(lr,'ar',.8,.4,3.4);armSchwung(lr,'al',.8,.4,3.4,Math.PI);
  cyl(.7,.7,R_HOLZ,-4.6,.35,1.2,g,true);cyl(.62,.05,WASSER,-4.6,.7,1.2,g);R.k(-4.6,1.2,.8);
  /* rotes Tafelgeschirr gestapelt auf dem Verkaufstisch, Händlerin, Kunde */
  tischL(g,6,2.6,3.4,1.2,0x9a6a3a,0);R.kasten(6,2.6,3.5,1.3);for(let i=0;i<5;i++){for(let k=0;k<5;k++)R.i('cyl',4.7+i*.65,1.06+k*.09,2.4,.26-.004*k,.08,.26-.004*k,0xb8462e);R.i('sphT',4.7+i*.65,1.55,2.95,.2,.12,.2,0xa83e28)}
  for(let i=0;i<4;i++)for(let k=0;k<4-i;k++)R.i('cyl',8.6,.08+k*.12+i*.0,4.2+i*.0,.34-.02*i,.1,.34-.02*i,0xb8462e);
  const hd=rroem(R,6,1.2,0,1,{frau:1,schuerze:1,tuch:0xb8442e});armSchwung(hd,'ar',1.4,.3,1.7);const ku=rroem(R,5.8,4.6,Math.PI+.2,0,{toga:1});
  /* Frau trägt ein Brett mit Krügen über den Hof */
  const tr=woGeh(R,[[3.4,-3],[.6,-.4],[-3,.1],[-3.4,3.2],[.6,3.8],[2.4,.6]],4,{frau:1,tuch:0xf2f0e6,arme:2.6},.9,0);(function(){const b=grp(0,-.72,0,tr.al);b.rotation.x=2.6;box(1.6,.06,.5,R_HOLZ,.4,0,0,b);[-.1,.4,.9].forEach(x=>{cyl(.13,.25,0xd8ccb4,x,.16,0,b)})})();
  /* Scherbenhaufen, Amphoren */
  for(let i=0;i<24;i++)R.i('box',-1.6+nr()*1.4,.08+nr()*.12,-8.6+nr()*1.2,.3,.06,.2,i%2?0xb8462e:0xa8583a,nr()*3);R.k(-.9,-8,1);
  amphore(...R.P(9.4,-1.6));amphore(...R.P(9.8,-.6),null,.9);amphore(...R.P(9.2,.4),null,.8);
  woRand(R,40,9.6,12,(x,z)=>z<-3&&x>0)}

/* ---------------------------------------------------------------- 5. Glasbläserei ---------------------------------------------------------------- */
function ortGlasblaeserei(){const R=rahmen('Glasbläserei'),g=R.g;
  R.sch(0,0,11,0xc8bca0,.06);for(let i=0;i<60;i++){const a=nr()*6.283,q=nr()*10.4,x=Math.cos(a)*q,z=Math.sin(a)*q;R.i('box',x,.07,z,.7,.03,.7,[0xb4aa94,0xbcb29c][i%2],nr()*3)}
  /* Rückwand mit Regalen und schmalem Vordach; Seitenwände */
  woW(R,-7,-8.4,7,-8.4,4.3,R_PUTZ,.4,0xb8a888);woW(R,-7,-8.4,-7,-5,3.2,R_PUTZ,.35,0xb8a888);woW(R,7,-8.4,7,-5,3.2,R_PUTZ,.35,0xb8a888);woPult(g,0,4.15,-7.4,14.6,2.2,.3);
  const RG=[];[.9,1.6,2.3,3.0].forEach(y=>box(12.4,.08,.6,R_HOLZ,0,y,-7.95,g));[-6.2,-3.1,0,3.1,6.2].forEach(x=>box(.1,3.1,.6,0x6a4220,x,1.55,-7.95,g));
  const GF=[0x3a8ad8,0x2ab0a0,0x8ad040,0xe0c030,0xb05ad0,0xd8f0f8];
  [.9,1.6,2.3,3.0].forEach((y,j)=>{for(let i=0;i<20;i++){const x=-5.9+i*.62;if(Math.abs(x+3.1)<.12||Math.abs(x)<.12||Math.abs(x-3.1)<.12)continue;RG.push([x,y+.04,-7.95,(i+j)%3===0?1.3:.9,(i+j)%3===0?'sc':'fl',GF[(i*3+j)%6]])}});
  /* Verkaufstisch vorn mit Glaswaren */
  woSteintisch(g,5.2,2.6,3,1.1);R.kasten(5.2,2.6,3.1,1.2);for(let i=0;i<7;i++)RG.push([4.0+i*.4,1.04,2.4+(i%2)*.35,i%3?1:1.4,i%3?'fl':'sc',GF[i%6]]);
  woGlas(g,RG);
  /* Schmelzofen (Bienenkorbform) mit glühenden Öffnungen, Rauch */
  (function(){const o=grp(-3.4,0,-3.6,g);cyl(1.9,1.3,0xa8583a,0,.65,0,o,true);sph(1.9,0xb8683e,0,1.3,0,o,1,1.1,1);cyl(.4,1,0x9a4a2e,0,3.2,-.6,o);
    const GL=[[0,.95,1.86,0],[1.86,.95,.3,Math.PI/2],[.9,2.4,1.45,.6]].map(q=>{const b=new THREE.Mesh(gBox,new THREE.MeshBasicMaterial({color:0xff8a20}));b.scale.set(.75,.55,.12);b.position.set(q[0],q[1],q[2]);b.rotation.y=q[3];o.add(b);return b});
    bewegt(GL[0],t=>GL.forEach((b,i)=>{const k=.8+Math.sin(t*7+i*2)*.2;b.material.color.setRGB(1,.45+.2*k,.1*k)}));woFeuer(o,0,.75,1.95,.45);rauch(o,0,3.8,-.6)})();R.k(-3.4,-3.6,2.2);
  /* Glasbläser mit Pfeife und glühender Kugel */
  const gb=rroem(R,.4,-1.6,Math.PI/2,0,{schuerze:1,arme:1.4});const pk=grp(1.1,2.5,-1.6,g);pk.rotation.z=-.22;const pr=grp(0,0,0,pk);const pf=cyl(.04,1.8,0x5a5a5a,.9,0,0,pr);pf.rotation.z=Math.PI/2;
  const ku=new THREE.Mesh(gSph,woGl(0xffa040));ku.position.set(1.95,0,0);pr.add(ku);const ki=new THREE.Mesh(gSph,woGl(0xfff0a0));ki.scale.setScalar(.12);ki.position.set(1.95,0,0);pr.add(ki);
  bewegt(pk,t=>{pr.rotation.x=t*2.5;const s=.22+.08*(.5+.5*Math.sin(t*.9));ku.scale.setScalar(s)});
  /* Werkbank (Marmorplatte) und Glasmacherin auf der Bank; Gehilfe schürt den Ofen */
  woSteintisch(g,3.8,-2.4,1.6,1);R.kasten(3.8,-2.4,1.7,1.1);const tk=new THREE.Mesh(gSph,woGl(0xff9030));tk.scale.set(.18,.12,.18);tk.position.set(3.6,1.1,-2.4);g.add(tk);
  (function(){const b=grp(-5,0,1.2,g);b.rotation.y=.5;box(2.6,.55,.6,R_HOLZ,0,.28,0,b,true);[-1.1,1.1].forEach(x=>box(.3,.5,1.4,R_HOLZ,x,.8,0,b))})();R.kasten(-5,1.2,2.8,1.4,.5);
  const gm=roemer(-5,1.2,.5,3,{frau:1,sitzt:1,arme:1.2,tuch:0x3a6aa8},g);woSitz(gm,.56);armSchwung(gm,'ar',1.2,.2,2.4);armSchwung(gm,'al',1.2,.2,2.4,Math.PI);(function(){const p=cyl(.03,1.6,0x5a5a5a,.3,-.78,0,gm.ar);p.rotation.z=Math.PI/2;const k=new THREE.Mesh(gSph,woGl(0xff9a30));k.scale.setScalar(.14);k.position.set(1.1,-.78,0);gm.ar.add(k)})();
  const sc=rroem(R,-2.2,-.9,Math.PI+.6,5,{arme:.9});armSchwung(sc,'ar',.9,.5,2.2);
  /* Sand, Asche-Säcke, Korb mit Glasscherben, Holz */
  const p1=R.P(-8.4,-3.2);sack(p1[0],p1[1],0xe8dcc0,1);const p2=R.P(-8.8,-2);sack(p2[0],p2[1],0x9a948a,.9);const p3=R.P(-8.6,.8);holzstapel(p3[0],p3[1],R.ry);
  (function(){const k=grp(-6.4,0,-.8,g);cyl(.5,.5,0xc9a46a,0,.25,0,k,true);for(let i=0;i<9;i++)R.i('box',-6.4+Math.cos(i)*.25,.55,-.8+Math.sin(i)*.25,.16,.08,.12,GF[i%6],i)})();R.k(-6.4,-.8,.6);
  fass(...R.P(8.6,-2.6),0x8a5a32);fass(...R.P(8.4,-1.4),0x8a5a32);
  /* Verkäuferin, Kundin mit Kind */
  const vk=rroem(R,5.2,1.3,0,4,{frau:1,stola:0x2ab0a0});armSchwung(vk,'ar',1.6,.3,2);rroem(R,4.6,4.4,Math.PI-.2,2,{frau:1,korb:1,tuch:0xe0a030});const kd=rroem(R,6.2,4.6,Math.PI+.3,6,{kind:1});armSchwung(kd,'ar',2.2,.5,4.4);
  woRand(R,40,8.6,11,(x,z)=>z<-5)}

/* ---------------------------------------------------------------- 6. Mosaikwerkstatt ---------------------------------------------------------------- */
function ortMosaikwerkstatt(){const R=rahmen('Mosaikwerkstatt'),g=R.g;
  R.sch(0,0,11,0xd8ccb0,.06);
  /* großes, halb fertiges Mosaik am Boden: Delfin im blauen Wasser mit Rand; fertig ist die hintere linke Hälfte */
  const N=28,C=.25,X0=-3.5+C/2,Z0=-5.2+C/2;box(7.2,.06,7.2,0xece6d8,0,.09,-1.7,g);
  const delfin=(u,v)=>{const c=.22*Math.cos(u*1.8)-.12,d=v-c;let t=0;if(u>-.7&&u<.6){const q=(u+.05)/.65;t=.26*Math.pow(Math.max(0,1-q*q),.5)}else if(u>=.6&&u<.82)t=.06;
    const body=Math.abs(d)<t,fin=u>-.25&&u<.1&&d>0&&d<t+(.1-u)*.8,flo=u>0&&u<.3&&d<0&&d>-t-(.3-u)*.6,tail=u<=-.6&&u>-.92&&Math.abs(d)<(-.6-u)*1.3+.04;return body||fin||flo||tail?(d>-t*.3?2:1):0};
  const farbe=(i,j,n)=>{const u=(i-(n-1)/2)/((n-1)/2),v=-(j-(n-1)/2)/((n-1)/2),df=delfin(u,v);if(i<=1||j<=1||i>=n-2||j>=n-2)return (i+j)%2&&(i===0||j===0||i===n-1||j===n-1)?0xf2ece0:0xb8442e;if(i===2||j===2||i===n-3||j===n-3)return 0x2a2a2a;if(df===2)return 0x4a5866;if(df===1)return 0xe8ecf0;return ((i*3+j*7)%6===0)?0x7ac0e0:((i+j)%2?0x2a6aa8:0x3a7ab8)};
  let lose=0;for(let i=0;i<N;i++)for(let j=0;j<N;j++){const x=X0+i*C,z=Z0+j*C,c=farbe(i,j,N);
    if(i+j*1.1<40)R.i('box',x,.135,z,C*.88,.05,C*.88,c);else if(c===0x4a5866||c===0xe8ecf0)R.i('box',x,.122,z,C*.5,.02,C*.5,0x8a7e70);else if(((i*7+j*3)%11)===0&&lose++<24)R.i('box',x+.04,.14,z,C*.8,.05,C*.8,c,.4)}
  /* drei Figuren knien und setzen Steinchen; Körbe mit bunten Steinchen */
  const kn=[[2.6,-.8,-2.8,0],[.2,1.2,Math.PI*.9,3],[-2.2,1.4,Math.PI*1.1,5]].map((q,i)=>{const m=woKnie(R,q[0],q[1],q[2],q[3],i===1?{frau:1,tuch:0xf2f0e6}:{});armSchwung(m,'ar',.7,.35,2.2+i*.4,i);return m});
  const steinkorb=(x,z)=>{const k=grp(x,0,z,g);cyl(.4,.35,0xc9a46a,0,.18,0,k,true);for(let i=0;i<12;i++){const a=i*.9,r=(i%3)*.1+.05;R.i('box',x+Math.cos(a)*r,.38+(i%2)*.04,z+Math.sin(a)*r,.1,.08,.1,[0xb8442e,0x2a6aa8,0xf2ece0,0x2a2a2a,0xe0a030,0x6a8a3a][i%6],a)}R.k(x,z,.45);return k};
  steinkorb(3.4,.6);steinkorb(1.4,1.9);steinkorb(-1,2.4);
  /* Werkwand hinten mit der Vorlage (kleines Bild des Delfins) */
  woW(R,-7,-9,7,-9,3.4,R_PUTZ,.4,0xb8a888);box(4.2,3,.1,0x6a4220,-2,2,-8.75,g);box(3.8,2.6,.06,0xf2ece0,-2,2,-8.68,g);
  for(let i=0;i<14;i++)for(let j=0;j<14;j++)R.i('box',-2+(i-6.5)*.18,2+(6.5-j)*.18,-8.63,.17,.17,.03,farbe(i,j,14));
  /* Meister mit Wachstafel vor der Vorlage */
  const me=rroem(R,-5.6,-7.2,.5,1,{toga:1,bart:1,bartf:0x6b4626,arme:.8});box(.5,.6,.06,0x6a4220,0,-.75,.25,me.ar);armSchwung(me,'al',.5,.4,1.2);
  /* Steinschneider am Hackklotz mit Hammer */
  (function(){const k=grp(5.4,0,-3.2,g);cyl(.45,.85,0x7a5a3a,0,.42,0,k,true);box(.3,.3,.1,0x8a8a8a,0,.9,0,k)})();R.k(5.4,-3.2,.6);hocker(g,5.4,-4.4,.5);
  const ss=roemer(5.4,-4.4,0,2,{sitzt:1,schuerze:1,arme:.9},g);woSitz(ss,.55);R.k(5.4,-4.4,.6);(function(){const h=grp(0,-.72,.1,ss.ar);const st=cyl(.04,.5,R_HOLZ,0,0,.2,h);st.rotation.x=Math.PI/2;box(.12,.12,.3,0x5a5a5a,0,0,.45,h)})();armSchwung(ss,'ar',.9,.55,6);
  /* Schuppen mit bunten Steinhaufen (Marmor, Ziegel, Glas) */
  [[4.4,-5.3],[7.6,-5.3]].forEach(q=>{cyl(.15,2.7,R_HOLZ,q[0],1.35,q[1],g,true);R.k(q[0],q[1],.3)});woPult(g,6,3.2,-7.1,4.4,4.2,.25);
  [[5,-8],[6.6,-8],[5.8,-6.6],[7.2,-7.0]].forEach((q,i)=>{const c=[0xf2ece0,0xb8442e,0x2a2a2a,0x3a7ab8][i];for(let k=0;k<12;k++)R.i('box',q[0]+(nr()-.5)*1.1,.12+nr()*.5*(1-Math.abs(nr()-.5)),q[1]+(nr()-.5)*1.1,.3,.22,.25,c,nr()*3);R.i('sph',q[0],.1,q[1],.6,.35,.55,c)});R.kasten(6,-7.2,3.6,3.2);
  /* Sortiertisch mit Schalen voller Steinchen, Frau sortiert */
  tischL(g,-6.4,-2,1.4,2.6,0x9a6a3a,0);R.kasten(-6.4,-2,1.5,2.7);[0xb8442e,0x2a6aa8,0xf2ece0,0xe0a030].forEach((c,i)=>{cyl(.3,.1,0x9a948a,-6.4,1.07,-3+i*.65,g);for(let k=0;k<5;k++)R.i('box',-6.4+(k%3-1)*.12,1.15,-3+i*.65+(k-2)*.07,.08,.06,.08,c,k)});
  const so=rroem(R,-7.6,-2,Math.PI/2,4,{frau:1,schuerze:1});armSchwung(so,'ar',1.1,.3,2);armSchwung(so,'al',1.1,.3,2,1.4);
  /* Lehrling trägt Steinchen im Korb um das Mosaik */
  const le=woGeh(R,[[-4.5,3.6],[4.5,3.6],[4.5,-1.5],[3.9,-5.9],[-4.4,-5.9],[-4.5,-3]],6,{kind:1,korb:1},.8,0);
  /* Zuschauer: Kind mit Mutter */
  const zk=rroem(R,4.6,6.6,Math.PI+.4,7,{kind:1});armSchwung(zk,'ar',2.4,.4,4);rroem(R,6,7,Math.PI+.5,3,{frau:1,stola:0xb05ad0});
  /* Wasserbottich, Mörtelkübel, Amphoren */
  cyl(.6,.6,R_HOLZ,-6.4,.3,4.8,g,true);cyl(.52,.05,WASSER,-6.4,.6,4.8,g);R.k(-6.4,4.8,.7);cyl(.45,.5,0x8a8a8a,-7.4,.25,5.6,g,true);cyl(.4,.05,0xe8e2d4,-7.4,.5,5.6,g);R.k(-7.4,5.6,.5);
  amphore(...R.P(-7.8,-6.8));amphore(...R.P(-8.4,-5.8),null,.9);
  /* fertige kleine Mosaikbilder (Rosette und Vogel) auf niedrigen Tischen zum Verkauf */
  [[6.8,1.6,0],[-4.6,7.4,1]].forEach(q=>{box(2.0,.7,2.0,R_HOLZ,q[0],.35,q[1],g,true);box(1.8,.06,1.8,0xf2ece0,q[0],.73,q[1],g);R.k(q[0],q[1],1.3);
    for(let i=0;i<8;i++)for(let j=0;j<8;j++){const u=i-3.5,v=j-3.5,d=Math.hypot(u,v);let c;if(i===0||j===0||i===7||j===7)c=0x2a2a2a;else if(q[2]===0)c=d<1.2?0xe0a030:d<2.2?((Math.atan2(v,u)*4/Math.PI+8)%2<1?0xb8442e:0xf2ece0):0x3a7ab8;else c=(Math.abs(u+.5)<1.6&&Math.abs(v)<1.1)?0x6a8a3a:(Math.abs(u-1.5)<.8&&v<-.5&&v>-1.8)?0x6a8a3a:(u>1.8&&u<2.6&&Math.abs(v+1)<.6)?0xe0a030:0xe2c48a;
      R.i('box',q[0]+u*.21,.785,q[1]+v*.21,.19,.04,.19,c)}});
  /* Karren mit Marmorblöcken, Stapel Steinplatten, Lorbeer in Töpfen */
  const mk=karren(g,'steine');mk.position.set(-7.6,0,2.4);mk.rotation.y=1.9;R.k(-7.6,2.4,1.5);R.k(-8.2,.6,.8);
  for(let i=0;i<6;i++)R.i('box',8.2,.1+i*.16,4.6,1.4-i*.05,.14,1.0-i*.04,i%2?0xe8e2d4:0xd8cfc0,.3);R.k(8.2,4.6,.9);
  [[3.4,9.6],[-3.4,9.6]].forEach(q=>{cyl(.4,.6,R_TON,q[0],.3,q[1],g,true);R.i('cyl',q[0],1,q[1],.07,.8,.07,0x6a4a32);R.i('sph',q[0],1.7,q[1],.6,.75,.6,0x3f7a36);R.k(q[0],q[1],.5)});
  woRand(R,40,8.4,11,(x,z)=>z<-6)}

/* ---------------------------------------------------------------- 7. Tuchfärberei ---------------------------------------------------------------- */
function ortTuchfaerberei(){const R=rahmen('Tuchfärberei'),g=R.g;
  R.sch(0,0,12,0xc0b494,.06);box(9.4,.05,6.6,0xb4aa94,-3.4,.09,-1.7,g);
  /* Werkhaus hinten */
  roemHaus(g,0,-8.6,12,4.2,3.6,{wand:R_PUTZ});R.kasten(0,-8.6,12.2,4.4);for(let i=0;i<4;i++)R.i('box',-4.5+i*3,1.4,-6.47,.8,1.2,.06,[0xb8442e,0xe0a030,0x3a6aa8,0x8a5a9a][i]);
  /* Färbebottiche: rot, gelb, blau */
  const FB=[0xc8302a,0xe8c020,0x2a5ac8];const BOT=[[-6.4,-3.6,0],[-3.6,-3.6,1],[-.8,-3.6,2],[-6.4,-.2,2],[-3.6,-.2,0],[-.8,-.2,1]];
  BOT.forEach(q=>{cyl(1.05,1.0,0xb8b0a0,q[0],.5,q[1],g,true);cyl(.88,.06,FB[q[2]],q[0],1.0,q[1],g);const r=new THREE.Mesh(new THREE.TorusGeometry(1.0,.1,5,16),mat(0x9a948a));r.rotation.x=Math.PI/2;r.position.set(q[0],1.0,q[1]);g.add(r);R.k(q[0],q[1],1.15);
    for(let k=0;k<3;k++)R.i('sph',q[0]+Math.cos(k*2.1)*1.08,.98-k*.05,q[1]+Math.sin(k*2.1)*1.08,.2,.12,.2,FB[q[2]],k)});
  /* Rührstäbe drehen sich in zwei Bottichen, Färberinnen und Färber rühren */
  [[-3.6,-3.6],[-6.4,-.2]].forEach((q,i)=>{const s=grp(q[0],1.0,q[1],g);const st=cyl(.05,2.2,R_HOLZ,.45,.7,0,s);st.rotation.z=.35;bewegt(s,t=>{s.rotation.y=t*(1.2+i*.3)})});
  const f1=rroem(R,-3.6,-2.0,Math.PI,1,{frau:1,schuerze:1,tuch:0xc8302a,arme:1.3});armSchwung(f1,'ar',1.3,.3,1.2*2);armSchwung(f1,'al',1.3,.3,1.2*2,1.5);
  const f2=rroem(R,-8.2,.6,Math.PI/2+.3,2,{schuerze:1,arme:1.3});armSchwung(f2,'ar',1.3,.3,1.5*2);armSchwung(f2,'al',1.3,.3,1.5*2,1.5);
  /* Spülrinne mit fließendem Wasser, eine Frau spült Tuch */
  box(1.8,.7,5.4,0xb8b0a0,5.2,.35,-1.6,g,true);box(1.4,.06,5.0,WASSER,5.2,.68,-1.6,g);R.kasten(5.2,-1.6,2,5.6);box(.4,1.4,.4,0x9a948a,5.2,1.05,-4.5,g);
  const ws=[0,1,2,3,4].map(i=>box(.5,.03,.3,0x8ad0f0,5.2,.73,-1.6,g));bewegt(ws[0],t=>ws.forEach((w,i)=>{const f=(t*.4+i*.2)%1;w.position.z=-4+f*4.8}));ws.forEach(w=>w.userData.keep=1);
  const st=box(1.2,.04,1.0,0x2a5ac8,5.2,.73,-.4,g);
  const sp=woKnie(R,6.8,-.6,-Math.PI/2,3,{frau:1,tuch:0xe8c020,arme:1});armSchwung(sp,'ar',1.1,.35,2.6);armSchwung(sp,'al',1.1,.35,2.6,1.4);
  /* Leinen mit bunten Tüchern, die im Wind wehen */
  const TU=[0xc8302a,0xe8c020,0x2a5ac8,0x8a3a9a,0xe07a30,0x3a8a4a];const ALLE=[];
  const leine=(ax,az,bx,bz,n,k0)=>{const L=Math.hypot(bx-ax,bz-az),ry=Math.atan2(-(bz-az),bx-ax);[[ax,az],[bx,bz]].forEach(p=>{cyl(.08,2.9,R_HOLZ,p[0],1.45,p[1],g,true);R.k(p[0],p[1],.25)});const l=box(L,.03,.03,0xe8e0d0,(ax+bx)/2,2.75,(az+bz)/2,g);l.rotation.y=ry;
    for(let i=0;i<n;i++){const t=(i+.5)/n,p=grp(ax+(bx-ax)*t,2.73,az+(bz-az)*t,g);p.rotation.y=ry;const q=grp(0,0,0,p),w=L/n-.15;box(w,1.5,.04,TU[(k0+i)%6],0,-.75,0,q);ALLE.push(q)}};
  leine(-9.6,3.6,-3,3.6,4,0);leine(8.8,-6.6,8.8,2.4,5,2);leine(3.6,6.4,8.6,4.4,3,4);
  bewegt(ALLE[0],t=>ALLE.forEach((q,i)=>{q.rotation.x=.15+Math.sin(t*2.6+i*.8)*.25}));ALLE.forEach(q=>q.userData.keep=1);
  const ha=rroem(R,-6.4,4.6,Math.PI,4,{frau:1,arme:2.4,stola:0xe8c020});armSchwung(ha,'ar',2.4,.3,1.6);armSchwung(ha,'al',2.2,.3,1.6,1);
  /* Kessel über dem Feuer (heiße Farbe), Körbe mit Wolle, Färberpflanzen */
  (function(){const k=grp(-8.6,0,-3.6,g);for(let i=0;i<8;i++){const a=i/8*6.283;sph(.25,0x8a8f96,Math.cos(a)*.9,.15,Math.sin(a)*.9,k,1.2,.8,1)}[-1,1].forEach(s=>box(.1,1.8,.1,0x3a3a3a,s*.9,.9,0,k));box(1.9,.08,.08,0x3a3a3a,0,1.8,0,k);sph(.6,R_BRONZE,0,1.0,0,k,1,.8,1);cyl(.5,.05,0x8a3a9a,0,1.45,0,k);woFeuer(k,0,.1,0,.5);rauch(k,0,1.6,0)})();R.k(-8.6,-3.6,1.1);
  [[-5,-5.5],[-3.9,-5.7]].forEach(q=>{const k=grp(q[0],0,q[1],g);cyl(.45,.45,0xc9a46a,0,.22,0,k,true);for(let i=0;i<5;i++)sph(.2,0xf6f2ea,Math.cos(i*1.3)*.2,.48,Math.sin(i*1.3)*.2,k);R.k(q[0],q[1],.5)});
  for(let i=0;i<8;i++)R.i('sph',-9.4+i*.35,.25,-6.0+(i%2)*.3,.25,.25,.25,i%2?0xa8302a:0x4a7a3a);
  /* Träger bringt gefärbte Tuchballen zum Karren */
  const tg=woGeh(R,[[2.6,-5.4],[2.8,.6],[2.2,4.4],[-1.4,5.0],[-1.0,2.2],[1.6,1.6]],0,{arme:1.4},.9,0);(function(){const b=grp(0,-.75,.3,tg.ar);[0,1,2].forEach(i=>{const c=cyl(.18,.8,TU[i],0,i*.3,0,b);c.rotation.z=Math.PI/2})})();
  const kr=karren(g);kr.position.set(5.6,0,8.4);kr.rotation.y=-2.6;R.k(5.6,8.4,1.4);R.k(4.2,7.6,1);for(let i=0;i<5;i++){const c=cyl(.18,1.3,TU[i],-.9+i*.42,1.25,0,kr);c.rotation.x=Math.PI/2}
  /* Meister vor dem Werkhaus */
  const mm=rroem(R,-1.8,-5.6,.2,0,{bart:1,bartf:0x8a8a8a,schuerze:1});armSchwung(mm,'al',1.6,.3,1.2);
  woRand(R,40,9.8,12,(x,z)=>z<-6.5)}

/* ---------------------------------------------------------------- Sammelfunktion ---------------------------------------------------------------- */
function etappeWohnen(){[ortStadtvilla,ortMietshaus,ortBaeckerei,ortToepferei,ortGlasblaeserei,ortMosaikwerkstatt,ortTuchfaerberei].forEach(f=>{try{f()}catch(e){console.error('Fehler in etappeWohnen/'+f.name+':',e)}})}
/* ---------- Teil 40-thermen.js ---------- */
/* ==================== Gebiet Thermen und Freizeit (Osten): Große Thermen, Sportplatz, Halbrund-Theater, Wagenrennbahn, Prachtbrunnen, Brettspieltische unter Platanen ==================== */
/* Kürzel th: alle eigenen Hilfen und Konstanten beginnen mit th oder TH */
const TH_WASSER=0x4aa8d8,TH_WASSER2=0x86cdea,TH_HEISS=0x5ab4c8,TH_HAUT=[0xe8b98f,0xd8a070,0xc08050,0xf0c8a0,0x9a6a40],TH_HAAR=[0x2a1d14,0x6b4626,0x1b1410,0xb5651d,0x8a8a8a];
/* halbe Tonne (oben offen nach unten, Achse längs z nach Drehung) und Halbkugel für die Kuppel */
const TH_TONNE=new THREE.CylinderGeometry(1,1,1,14,1,false,-Math.PI/2,Math.PI),TH_KUPPEL=new THREE.SphereGeometry(1,16,8,0,Math.PI*2,0,Math.PI/2),TH_PYR=new THREE.ConeGeometry(1,1,4);
const TH_HANDTUCH=[0xf2ece0,0xe0605a,0x3a6aa8,0xe0a030,0x6a8a3a,0xf6f2ea];
/* Badende im Wasser: nur Oberkörper (Wasserlinie bei y), Kopf mit Gesicht, Arme bewegen sich, leichtes Wippen */
function thBader(par,x,y,z,rot,k,frau,s){const g=grp(x,y,z,par);g.rotation.y=rot||0;g.scale.setScalar(s||1.3);const hu=TH_HAUT[k%5],ha=TH_HAAR[(k+2)%5];
  const t=cyl(.36,.95,frau?TUNIKA[(k+3)%8]:hu,0,.42,0,g);t.scale.z=.3;
  const kopf=grp(0,1.2,0,g);sph(.48,hu,0,0,0,kopf);sph(.51,ha,0,.1,-.07,kopf,1,.85,1.02);if(frau)sph(.24,ha,0,.32,-.42,kopf);
  [-1,1].forEach(q=>{sph(.08,0x1b1b1b,q*.17,.05,.44,kopf,1,1.2,.6);sph(.065,0xf2a0a0,q*.29,-.1,.4,kopf,1,.7,.4)});box(.15,.03,.03,0xa84040,0,-.15,.47,kopf);
  const A=[-1,1].map(q=>{const a=grp(q*.46,.82,0,g);cyl(.1,.62,frau?TUNIKA[(k+3)%8]:hu,0,-.3,0,a);sph(.11,hu,0,-.66,0,a);return a});
  A[0].rotation.z=-.6;A[1].rotation.z=.6;const ph=nr()*6,arm=k%2===0;bewegt(g,t=>{g.position.y=y+Math.sin(t*1.3+ph)*.05;if(arm){A[1].rotation.z=.5+Math.sin(t*1.1+ph+1)*.35;A[1].rotation.x=-.6-Math.sin(t*.9+ph)*.4}});return g}
/* Dampf: helle Kugeln steigen langsam auf und werden größer */
function thDampf(par,x,y,z,h){const g=grp(x,y,z,par);const ps=[0,1,2].map(()=>sph(.5,0xf4f6f8,0,0,0,g));const ph=nr();bewegt(g,t=>{ps.forEach((p,i)=>{const f=(t*.2+i/3+ph)%1;p.position.set(Math.sin(i*2.3+t*.3)*.7*f,f*(h||2.4),Math.cos(i*1.7+t*.2)*.6*f);p.scale.setScalar(.15+f*.5)})});return g}
/* Flammen ohne Steinring (für den Heizofen) */
function thFlamme(par,x,y,z,s){s=s||1;const f=grp(x,y,z,par);const FL=[[0xff5a1a,.5,1.4,0,0],[0xff9a2a,.38,1.05,.25,.1],[0xffd040,.26,.8,-.2,.12]].map(p=>{const m=new THREE.Mesh(gCone,new THREE.MeshBasicMaterial({color:p[0]}));m.scale.set(p[1]*s,p[2]*s,p[1]*s);m.position.set(p[3]*s,p[2]*s/2,p[4]*s);f.add(m);return{m,h:p[2]*s,w:p[1]*s}});
  bewegt(f,t=>{FL.forEach((q,i)=>{const k=1+Math.sin(t*9+i*2)*.16+Math.sin(t*15+i)*.08;q.m.scale.set(q.w*(2-k),q.h*k,q.w*(2-k));q.m.position.y=q.h*k/2})});return f}
/* sitzende Zuschauerin oder sitzender Zuschauer, instanziert (Körper, Knie, Kopf, Haar); y = Sitzhöhe, ry = Blickrichtung (0 = nach +z) */
function thMenge(R,lx,y,lz,ry,k){const fx=Math.sin(ry),fz=Math.cos(ry);R.i('sph',lx,y+.62,lz,.42,.7,.32,TUNIKA[k%8],ry);R.i('sph',lx+fx*.4,y+.2,lz+fz*.4,.3,.18,.42,TUNIKA[(k+5)%8],ry);R.i('sph',lx,y+1.5,lz,.3,.32,.3,TH_HAUT[k%5]);R.i('sph',lx-fx*.06,y+1.6,lz-fz*.06,.31,.25,.31,TH_HAAR[(k*3+1)%5])}
/* laufende oder gehende Figur auf einer Bahn (Weltkoordinaten); extra(m) hängt Dinge an, bevor verschmolzen wird */
function thLaeufer(B,v,ph,k,o,extra){o=o||{};const w=grp(0,0,0);const m=roemer(0,0,Math.PI/2,k,o,w);if(extra)extra(m);const amp=o.amp||.8,tp=o.tempo||9;
  [m.bl,m.br,m.al,m.ar].forEach(q=>{vmVerschm(q);q.userData.frei=1});vmVerschm(m.g);
  w.userData.anim=t=>{const q=Math.sin(t*tp+ph)*amp;m.bl.rotation.x=q;m.br.rotation.x=-q;if(!o.armeFest){m.al.rotation.x=-q*.8;m.ar.rotation.x=q*.8}};fahren(w,B,v,ph*B.L/6.3);return {w,m}}
/* Pflanzenkübel aus Ton mit Blumen (lokal) */
function thKuebel(R,lx,lz,k){const g=grp(lx,0,lz,R.g);cyl(.5,.7,R_TON,0,.35,0,g,true);cyl(.55,.1,0xa85a2a,0,.7,0,g);R.i('sph',lx,1.05,lz,.6,.45,.6,0x4a8a3a);for(let i=0;i<4;i++)R.i('blm',lx+Math.cos(i*1.6+k)*.35,1.35,lz+Math.sin(i*1.6+k)*.35,.13,.1,.13,BLF[(i+k)%6]);R.k(lx,lz,.6);return g}
/* Blumen, Gras und Büsche im Kreisring zwischen r0 und r1 (lokal), frei() sagt, ob eine Stelle frei ist */
function thGruen(R,n,r0,r1,frei,busch){for(let i=0;i<n;i++){const a=nr()*6.283,q=r0+nr()*(r1-r0),x=Math.cos(a)*q,z=Math.sin(a)*q;if(Math.abs(x)<2.8&&z>R.r*.4)continue;if(frei&&!frei(x,z))continue;
  if(busch&&i%4===0){R.i('sph',x,.6,z,.9,.7,.9,[0x3f8a3a,0x4a9a44,0x2f7a3a][i%3]);R.i('blm',x+.4,.9,z+.2,.22,.18,.22,BLF[i%6]);R.k(x,z,.8)}
  else if(i%3){const h=.35+nr()*.25;R.i('cyl',x,h/2,z,.03,h,.03,0x3f9a46);R.i('blm',x,h+.04,z,.14,.1,.14,BLF[i%6])}else R.i('con',x,.35,z,.12,.7,.12,0x4aa040)}}

/* ---------- 1. Große Thermen ---------- */
function ortThermen(){const R=rahmen('Große Thermen'),g=R.g;
  /* Boden: heller Steinboden, Mosaik im Mittelgang */
  const bo=box(35,.1,25,0xe6dcc6,0,.05,1.5,g);bo.receiveShadow=true;
  /* Rautenmuster (römisches Mosaik) */for(let i=0;i<7;i++)for(let j=0;j<12;j++){const d=Math.abs(i-3)+Math.abs(j%6-2.5);const c=d<1?0xc0583a:(Math.round(d)%2?0x2a3a5a:null);if(c)R.i('box',-1.8+i*.6,.115,1.4+j*.6,.6,.04,.6,c)}
  for(let j=0;j<12;j++){R.i('box',-2.4,.115,1.4+j*.6,.12,.04,.6,0xc0583a);R.i('box',2.4,.115,1.4+j*.6,.12,.04,.6,0xc0583a)}
  /* Kaltwasserbecken im Freien (Frigidarium): Marmorrand, Wasser, Stufen, Badende */
  const KX=-8.5,KZ=6;[-1,1].forEach(s=>{box(9.6,.7,.5,R_MARMOR,KX,.35,KZ+s*3.5,g,true);box(.5,.7,7,R_MARMOR,KX+s*4.55,.35,KZ,g,true)});
  box(8.6,.5,6.5,TH_WASSER,KX,.3,KZ,g);box(5.2,.02,3.4,TH_WASSER2,KX-.6,.58,KZ+.4,g);
  for(let i=0;i<3;i++)box(1.6,.2,.45,0xe8e2d4,KX+3.4,.5-i*.12,KZ+2.9-i*.45,g);
  R.kasten(KX,KZ,9.8,7.6);
  thBader(g,KX-2.6,.42,KZ-1.2,.6,0,false);thBader(g,KX+1.8,.42,KZ+1.6,-2.4,1,true);thBader(g,KX-1.2,.42,KZ+2,2.8,4,false,1);
  const sw=grp(KX,0,KZ-1.5,g);const swb=thBader(sw,0,.38,0,Math.PI/2,2,true);bewegt(sw,t=>{const u=Math.sin(t*.22);sw.position.x=KX+u*2.6;sw.rotation.y=Math.cos(t*.22)>0?0:Math.PI});
  /* Handtücher auf dem Rand, Krüge */
  [[-12,.73,KZ+3.5],[-9.6,.73,KZ+3.5],[-5.6,.73,KZ+3.5],[-13.05,.73,KZ-1]].forEach((p,i)=>{const h=box(i===3?.6:.9,.06,i===3?.9:.6,TH_HANDTUCH[i+1],p[0],p[1],p[2],g);if(i<3)box(.9,.5,.04,TH_HANDTUCH[i+1],p[0],.45,p[2]+.27,g)});
  /* Badeaufsicht mit Handtuch-Stapel, Mutter mit Kind am Becken */
  const ba=rroem(R,-3.6,10.6,-2.4,6,{frau:1,stola:0x3a6aa8});const st=grp(0,-.8,.25,ba.ar);for(let i=0;i<4;i++)box(.5,.12,.4,TH_HANDTUCH[i],0,i*.13,0,st);ba.ar.rotation.x=-.9;armSchwung(ba,'al',.3,.35,1.3);
  const mu=rroem(R,-11.2,10.6,Math.PI,3,{frau:1,tuch:0xe0a030});armSchwung(mu,'ar',.9,.3,1.1);
  const ki=rroem(R,-9.6,10.4,Math.PI,5,{kind:1});armSchwung(ki,'ar',2.4,.5,3.2);armSchwung(ki,'al',2.2,.5,3.2,1.5);
  /* Fußbodenheizung (Hypokaustum): Boden auf Ziegelsäulchen, vorn offen, darüber ein Ruheraum mit Dach */
  const HX=-12.25,HZ=-7.5;box(8.5,.25,7,0xd8c8a8,HX,1.0,HZ,g,true);
  for(let i=0;i<9;i++)for(let j=0;j<7;j++)R.i('box',HX-3.85+i*.96,.5,HZ-2.95+j*.98,.34,.8,.34,i%2?R_ZIEGEL:0xb0503a);
  for(let i=0;i<7;i++)R.i('sph',HX-3+i*1,.2,HZ-2.4+(i%3)*.8,.22,.12,.22,i%2?0xff7a2a:0xe8501a);
  for(let i=0;i<9;i++)for(let j=0;j<7;j++)if((i+j)%2)R.i('box',HX-3.85+i*.96,1.14,HZ-2.95+j*.98,.9,.03,.9,0xc8b48a);
  box(8.5,4.8,.5,R_PUTZ,HX,2.4,HZ-3.75,g,true);box(.5,4.8,7.5,R_PUTZ,HX-4.5,2.4,HZ,g,true);
  box(2.6,1.6,.06,R_ROT,HX-1.8,2.9,HZ-3.47,g);box(2.6,1.6,.06,0x3a6a5a,HX+1.8,2.9,HZ-3.47,g);
  [HX+3.9].forEach(x=>{R.i('cyl',x,2.4,HZ+3.7,.28,4.8,.28,R_MARMOR);R.i('box',x,4.75,HZ+3.7,.8,.25,.8,R_MARMOR);R.k(x,HZ+3.7,.4)});
  const hd=grp(HX,0,HZ,g);ziegeldach(hd,9,8,4.8);
  box(3.2,.4,.8,R_MARMOR,HX+.6,1.33,HZ-2.9,g);
  const ru=roemer(HX+.4,HZ-2.85,0,3,{frau:1,sitzt:1,y:1.37,stola:R_PURPUR},g);armSchwung(ru,'ar',.6,.15,.7);
  R.kasten(HX,HZ,8.8,7.4);
  /* Heizofen mit Feuer, Schornstein mit Rauch, Heizer legt Holz nach */
  const OX=-15.2,OZ=-2.6;box(3,2.2,2.6,R_ZIEGEL,OX,1.1,OZ,g,true);box(3.2,.3,2.8,0xa84a30,OX,2.3,OZ,g);box(1.3,1.1,.1,0x1a1010,OX,.65,OZ+1.31,g);
  const bo2=new THREE.Mesh(new THREE.TorusGeometry(.65,.14,5,10,Math.PI),mat(0x9a4030));bo2.position.set(OX,1.2,OZ+1.32);g.add(bo2);
  thFlamme(g,OX,.12,OZ+1.25,.55);box(.8,2.4,.8,0x9a4a3a,OX+.9,3.5,OZ+.3,g,true);rauch(g,OX+.9,4.8,OZ+.3);
  R.kasten(OX,OZ,3.1,2.7);
  const hz=rroem(R,OX+.2,OZ+3.1,Math.PI,2,{schuerze:1});const sc=grp(0,-.75,.1,hz.ar);const lg=cyl(.13,.9,0x8a5a32,0,0,0,sc);lg.rotation.x=Math.PI/2;armSchwung(hz,'ar',1.1,.45,1.8);armSchwung(hz,'al',.9,.35,1.8,.4);
  const hs=R.P(-17,2.4);holzstapel(hs[0],hs[1],Math.PI/2+R.ry);
  korb(-13.2,1.6,0x3a3a3a,g);R.k(-13.2,1.6,.45);
  /* Warmbad (Tepidarium) mit Tonnendach: vorn offen mit Säulen, innen ein Becken */
  const tp=grp(0,0,-7.5,g);box(10.8,4.4,.6,R_PUTZ,0,2.2,-3.8,tp,true);[-1,1].forEach(s=>box(.6,4.4,8.2,R_PUTZ,s*5.1,2.2,0,tp,true));
  box(10.8,.3,8.4,0xe8dcc0,0,4.55,0,tp);const ton=mesh(TH_TONNE,0xc8603e,0,4.7,0,5.6,8.6,2.6,tp,true);ton.rotation.x=-Math.PI/2;
  box(11.4,.35,.5,R_MARMOR,0,4.55,4.2,tp);
  [-3.9,-1.3,1.3,3.9].forEach(x=>{saeule(tp,x,4.1,4.4,.3);R.k(x,-3.4,.45)});
  [-3.4,0,3.4].forEach((x,i)=>{box(2.4,1.8,.06,[R_ROT,0x3a6a5a,R_OCKER][i],x,2.4,-3.47,tp);box(2.6,.12,.08,R_GOLD,x,3.35,-3.46,tp)});
  [-1,1].forEach(s=>{box(7.6,.6,.4,R_MARMOR,0,.3,-1+s*2,tp,true);box(.4,.6,4.4,R_MARMOR,s*3.8,.3,-1,tp,true)});box(7.2,.4,3.6,0x6ab8d8,0,.3,-1,tp);
  thBader(tp,-1.6,.32,-1.6,.3,3,true);thBader(tp,1.8,.32,-.5,-2.6,4,false);thDampf(tp,0,.6,-1,2.4);
  R.linie(-5.4,-11.3,5.4,-11.3,.35);[-1,1].forEach(s=>R.linie(s*5.1,-11.6,s*5.1,-3.6,.35));R.kasten(0,-8.5,8,4.4);
  /* Heißbad (Caldarium): runder Bau mit Kuppel, vorn offen; rundes Becken, Dampf */
  const CX=12,CZ=-6,CR=4.6,ca=grp(CX,0,CZ,g);let pa=null;
  for(let i=0;i<=28;i++){const a=i/28*6.283,w=Math.abs(Math.atan2(Math.sin(a),Math.cos(a)))<.6,x=CX+Math.sin(a)*CR,z=CZ+Math.cos(a)*CR;
    if(i<28&&!w&&Math.abs(Math.atan2(Math.sin(a+.112),Math.cos(a+.112)))>=.6)R.i('box',CX+Math.sin(a+.112)*CR,2.1,CZ+Math.cos(a+.112)*CR,1.12,4.2,.6,R_PUTZ,a+.112);
    if(pa&&!w&&!pa[2])R.linie(pa[0],pa[1],x,z,.35);pa=[x,z,w]}
  cyl(CR+.1,.3,0xe8dcc0,0,4.35,0,ca);mesh(TH_KUPPEL,0xd8cfc0,0,4.2,0,CR+.3,3.4,CR+.3,ca,true);cyl(CR+.4,.35,R_MARMOR,0,4.3,0,ca);cyl(.7,.5,0xe8e2d4,0,7.8,0,ca);
  [-1,1].forEach(s=>{const a=s*.6;saeule(ca,Math.sin(a)*(CR+.3),Math.cos(a)*(CR+.3),4.2,.32);R.k(CX+Math.sin(a)*(CR+.3),CZ+Math.cos(a)*(CR+.3),.45)});
  cyl(2.8,.65,R_MARMOR,0,.33,0,ca,true);cyl(2.45,.1,TH_HEISS,0,.62,0,ca);cyl(1.4,.02,TH_WASSER2,.3,.68,.2,ca);
  thBader(ca,-.9,.5,-.6,.8,0,true);thBader(ca,1.0,.5,.4,-2.2,1,false);thDampf(ca,0,.7,0,3);
  R.k(CX,CZ,3.1);
  /* Ruhehof rechts: Säulengang mit Bänken, großes Wasserbecken auf Fuß (Labrum), Statue, Kübel */
  [0,2.4,4.8,7.2].forEach(z=>{saeule(g,14.6,z,4,.28);R.k(14.6,z,.42)});box(.5,4.3,9,R_PUTZ,16.6,2.15,3.6,g,true);box(.6,.35,8.4,R_MARMOR,14.6,4.15,3.6,g);const rd=box(2.9,.25,9.4,R_ZIEGEL,15.4,4.4,3.6,g);rd.rotation.z=-.14;
  R.linie(16.6,-.9,16.6,8.1,.35);box(.9,.5,7.4,R_MARMOR,15.8,.25,3.6,g,true);R.kasten(15.8,3.6,1,7.4);
  [[15.9,1.2,0],[15.9,2.4,2],[15.9,5.8,4]].forEach(p=>box(.7,.08,.9,TH_HANDTUCH[p[2]],p[0],.54,p[1],g));
  const m1=roemer(15.75,3.8,-Math.PI/2,0,{sitzt:1,y:.35,toga:1},g),m2=roemer(15.75,5.6,-Math.PI/2,4,{sitzt:1,y:.35,bart:1,bartf:0x8a8a8a,hr:0x8a8a8a},g);armSchwung(m1,'ar',1.1,.45,1.6);armSchwung(m2,'al',.4,.2,.9);
  const lb=grp(8,0,4,g);cyl(.35,1,R_MARMOR,0,.5,0,lb,true);cyl(.7,.2,R_MARMOR,0,.1,0,lb);cyl(1.5,.32,R_MARMOR,0,1.12,0,lb,true);cyl(1.3,.06,TH_WASSER,0,1.27,0,lb);
  const fo=sph(.18,TH_WASSER2,0,1.45,0,lb);bewegt(fo,t=>{const f=(t*1.3)%1;fo.position.y=1.35+Math.sin(f*Math.PI)*.5;fo.scale.setScalar(.1+f*.25)});R.k(8,4,1.6);
  const s1=grp(7,0,11.5,g);box(1.4,1.4,1.4,0xd8d0c0,0,.7,0,s1,true);const sm=roemer(0,0,Math.PI*.9,1,{frau:1,stola:R_MARMOR},s1);sm.g.position.y=1.4;sm.g.traverse(o=>{if(o.isMesh)o.material=mat(0xe8e2d4)});R.k(7,11.5,1.1);
  thKuebel(R,4.2,-1.6,0);thKuebel(R,-4.2,-1.6,2);thKuebel(R,11,12,3);
  /* Spaziergängerin um das Wasserbecken */
  const kb=[];for(let i=0;i<24;i++){const a=-i/24*6.283;kb.push(R.P(8+Math.cos(a)*2.8,4+Math.sin(a)*2.8))}thLaeufer(bahn(kb),.9,1,7,{frau:1,stola:0xe0605a,tempo:4,amp:.35});
  /* Bänke im Hof, Handtuchkörbe, Ölkrüge */
  box(2.6,.5,.7,R_MARMOR,10.5,.25,9.8,g,true);R.kasten(10.5,9.8,2.6,.7);box(.8,.07,.6,TH_HANDTUCH[3],10,.54,9.8,g);korb(11.6,9.8,0xf2ece0,g);
  [[4.6,8.6],[5.2,9.4]].forEach(p=>{amphore(p[0],p[1],g,.9,0xb0703a);R.k(p[0],p[1],.4)});
  /* Zypressen und Grün am Rand */
  [[-16.6,11.6],[16.4,11.4],[-17.2,-10.6]].forEach(p=>{const q=R.P(p[0],p[1]);zypresse(q[0],q[1],1.1)});
  for(let i=0;i<16;i++){const x=-17+i*.6;R.i('sph',x,.45,13.6,.5,.45,.45,i%2?0x3f8a3a:0x4a9a44)}for(let i=0;i<10;i++){const x=10+i*.6;R.i('sph',x,.45,13.6,.5,.45,.45,i%2?0x3f8a3a:0x4a9a44)}
  for(let i=0;i<12;i++)R.i('blm',-16.6+i*1.2,.95,13.6,.14,.1,.14,BLF[i%6]);R.linie(-17.5,13.6,-6,13.6,.5);R.linie(9.6,13.6,16.4,13.6,.5)}

/* ---------- 2. Sportplatz ---------- */
function ortSportplatz(){const R=rahmen('Sportplatz'),g=R.g;
  box(23,.06,19,0xcfc6b4,0,.03,-1.5,g).receiveShadow=true;const sb=box(21,.1,17,0xd8c49a,0,.05,-1.5,g);sb.receiveShadow=true;
  /* Laufbahn (Oval) */
  const OX=0,OZ=-1.5,RX=7.8,RZ=4.6;for(let i=0;i<44;i++){const a=i/44*6.283,x=OX+Math.cos(a)*RX,z=OZ+Math.sin(a)*RZ,tx=-Math.sin(a)*RX,tz=Math.cos(a)*RZ;R.i('box',x,.115,z,1.25,.03,1.5,0xc4a874,Math.atan2(-tz,tx))}
  /* Säulengang im Norden */
  box(17,4.3,.5,R_PUTZ,0,2.15,-11.8,g,true);saeulenreihe(g,-7.7,-9.6,7.7,-9.6,8,4,.28);const rf=box(17.6,.25,3.6,R_ZIEGEL,0,4.62,-10.5,g);rf.rotation.x=-.15;
  [-6,-2,2,6].forEach((x,i)=>box(2.6,1.6,.06,[R_ROT,0x3a6a5a,R_OCKER,R_ROT][i],x,2.6,-11.52,g));
  R.linie(-8.6,-11.8,8.6,-11.8,.35);for(let i=0;i<8;i++)R.k(-7.7+i*2.2,-9.6,.42);
  /* im Säulengang: Gestell mit Wurfscheiben, Krüge, Bank, Handtücher */
  const ge=grp(-5,0,-11,g);box(2.4,.12,.5,R_HOLZ,0,1.2,0,ge,true);[-1,1].forEach(s=>box(.12,1.2,.5,R_HOLZ,s*1.1,.6,0,ge));for(let i=0;i<4;i++){const d=cyl(.32,.08,R_BRONZE,-.8+i*.55,1.6,0,ge);d.rotation.x=Math.PI/2}R.kasten(-5,-11,2.5,.7);
  box(3,.5,.7,R_MARMOR,3,.25,-11.1,g,true);R.kasten(3,-11.1,3,.7);[2,3.2].forEach((x,i)=>box(.7,.07,.6,TH_HANDTUCH[i+2],x,.54,-11.1,g));
  [[6.4,-11],[7,-10.6]].forEach(p=>{amphore(p[0],p[1],g,.9);R.k(p[0],p[1],.4)});
  /* zwei Läuferinnen und Läufer auf der Bahn */
  const BP=[];for(let i=0;i<40;i++){const a=-i/40*6.283;BP.push(R.P(OX+Math.cos(a)*RX,OZ+Math.sin(a)*RZ))}const BL=bahn(BP);
  thLaeufer(BL,3.2,0,3,{frau:1,j:0xf2ece0});thLaeufer(BL,3.2,3.1,5,{j:0xb8442e});
  /* Ballspiel zu dritt in der Mitte, der Ball fliegt von einem zum anderen */
  const BS=[0,1,2].map(i=>{const a=Math.PI/2+i*2.094;return[OX+Math.cos(a)*2.2,OZ+Math.sin(a)*2.2]});
  BS.forEach((p,i)=>{const m=rroem(R,p[0],p[1],Math.atan2(OX-p[0],OZ-p[1]),i+1,{frau:i===1,kind:false});armSchwung(m,'ar',1.6,.7,2.1,i*2.1);armSchwung(m,'al',1.2,.5,2.1,i*2.1+1)});
  const ball=sph(.24,0xe0302a,BS[0][0],2.2,BS[0][1],g);bewegt(ball,t=>{const u=(t*.7)%3,i=Math.floor(u),f=u-i,a=BS[i],b=BS[(i+1)%3];ball.position.set(a[0]+(b[0]-a[0])*f,2.2+Math.sin(Math.PI*f)*2.4,a[1]+(b[1]-a[1])*f);ball.rotation.z=t*6});
  /* Gewichtheben mit Steinen */
  const wh=rroem(R,-9.6,3.2,Math.PI/2,1,{j:0xe0a030});[wh.al,wh.ar].forEach(a=>{sph(.3,R_GRAU,0,-.85,0,a,1,.8,1);box(.1,.2,.1,0x6a6a6a,0,-.65,0,a)});armSchwung(wh,'al',1.7,1.35,1.3);armSchwung(wh,'ar',1.7,1.35,1.3);
  [[-10.6,5],[-11.2,4.2],[-10.2,5.9]].forEach((p,i)=>{R.i('sph',p[0],.3,p[1],.4,.3,.35,[0x9a948a,0x8a847a,0xa8a296][i]);R.k(p[0],p[1],.45)});R.i('box',-11,.25,1.6,1.2,.5,.6,R_STEIN);R.k(-11,1.6,.6);
  /* Sprunggrube mit Sand, Absprungbrett, Springerin oder Springer läuft an und springt */
  box(5,.06,3,0xf0dca0,8,.13,5.5,g);[-1,1].forEach(s=>{box(5.2,.18,.2,R_HOLZ,8,.12,5.5+s*1.6,g);box(.2,.18,3.4,R_HOLZ,8+s*2.6,.12,5.5,g)});box(.9,.06,1,0xa8743f,4.6,.13,5.5,g);
  for(let i=0;i<5;i++)R.i('sph',6.4+i*.8,.14,5+(i%2)*.8,.25,.05,.25,0xe4cc8a);
  const JP=[[-.5,5.5],[4.6,5.5],[8.8,5.5],[11.2,5.5],[11.2,8.8],[-.5,8.8]],JB=bahn(JP),jg=grp(0,0,0,g),jm=roemer(0,0,Math.PI/2,6,{j:0x3a6aa8},jg);
  bewegt(jg,t=>{const u=(t*3.2)%JB.L,p=JB.at(u);let y=0;if(u>5.1&&u<9.3)y=Math.sin(Math.PI*(u-5.1)/4.2)*1.3;jg.position.set(p[0],y,p[1]);jg.rotation.y=Math.atan2(-p[3],p[2]);const lauf=u<9.3,q=Math.sin(t*(lauf?11:6))*(lauf?.9:.5);if(y>0){jm.bl.rotation.x=-.9;jm.br.rotation.x=-.3;jm.al.rotation.x=-2.4;jm.ar.rotation.x=-2.4}else{jm.bl.rotation.x=q;jm.br.rotation.x=-q;jm.al.rotation.x=-q*.8;jm.ar.rotation.x=q*.8}});
  /* Trainerin schaut zu und klatscht */
  const tr=rroem(R,-4.8,6.2,Math.PI/2+.4,4,{frau:1,stola:0x6a8a3a});armSchwung(tr,'ar',1.3,.25,6);armSchwung(tr,'al',1.3,.25,6,Math.PI);
  /* Bank am Ostrand mit zwei Zuschauenden, Hund */
  box(.8,.5,3.2,R_MARMOR,11.6,.25,-3,g,true);R.kasten(11.6,-3,.9,3.2);const z1=roemer(11.6,-3.8,-Math.PI/2,0,{sitzt:1,y:.35,toga:1},g),z2=roemer(11.6,-2.2,-Math.PI/2,2,{sitzt:1,y:.35,frau:1,stola:R_PURPUR},g);armSchwung(z1,'ar',1.6,.6,3.2);armSchwung(z2,'al',.6,.2,1);
  const hu=hundM(g);hu.position.set(10,0,1.6);hu.rotation.y=Math.PI*.8;leben(hu);R.k(10,1.6,.6);
  amphore(11.4,-5.6,g,.9);R.k(11.4,-5.6,.4);korb(11.6,-.6,0xf2ece0,g);R.k(11.6,-.6,.45);
  /* Platanen, Büsche und Blumen am Rand */
  [[-11.6,-8.6],[10.8,-8.4],[-12.2,8.6]].forEach(p=>{const q=R.P(p[0],p[1]);platane(q[0],q[1],.85)});
  thGruen(R,70,11.6,13.6,(x,z)=>!(x>5&&z>8)&&!(z<-9.5&&Math.abs(x)<9),true)}

/* ---------- 3. Halbrund-Theater ---------- */
function ortTheater(){const R=rahmen('Halbrund-Theater'),g=R.g;const OZ=-5,GA=3.0;
  R.sch(0,OZ,5.7,0xe8e0d0,.1);R.sch(0,OZ,3.2,0xd8cdb6,.13);R.sch(0,OZ,1,0xb8442e,.16);
  /* Sitzstufen im Halbkreis, Mittelgang zum Eingang, Treppen hell */
  for(let k=0;k<8;k++){const rk=5.95+k*1.05,hk=.45*(k+1),n=Math.round(Math.PI*rk/1.1);for(let j=0;j<n;j++){const a=(j+.5)/n*Math.PI,x=Math.cos(a)*rk,z=OZ+Math.sin(a)*rk;if(Math.abs(x)<GA+.3)continue;const tre=Math.abs(a-Math.PI/4)<.07||Math.abs(a-Math.PI*.75)<.07;R.i('box',x,hk/2,z,Math.PI*rk/n+.06,hk,1.1,tre?0xe8e2d4:[0xcfc6b4,0xc4bba8][k%2],-Math.PI/2-a)}}
  /* Rückwand oben mit Bögen */
  const RW=14.3,nw=Math.round(Math.PI*RW/1.2);for(let j=0;j<nw;j++){const a=(j+.5)/nw*Math.PI,x=Math.cos(a)*RW,z=OZ+Math.sin(a)*RW;if(Math.abs(x)<GA+.3)continue;R.i('box',x,2.4,z,Math.PI*RW/nw+.06,4.8,.7,j%3?0xd6cebe:0xc4bba8,-Math.PI/2-a);if(j%3===1)R.i('box',x+Math.cos(a)*.37,2.2,z+Math.sin(a)*.37,.8,1.6,.06,0x5a4a3a,-Math.PI/2-a)}
  /* Mittelgang: Pfeiler mit Bogen am Eingang */
  [-1,1].forEach(s=>{box(.7,5.2,.9,R_STEIN,s*(GA+.35),2.6,OZ+RW,g,true);R.k(s*(GA+.35),OZ+RW,.55)});box(GA*2+1.4,.8,.9,R_STEIN,0,5.4,OZ+RW,g);
  /* Hindernisse: innerer und äußerer Bogen, Mittelgang, Enden */
  const bog=(r)=>{let pa=null;for(let i=0;i<=36;i++){const a=i/36*Math.PI,x=Math.cos(a)*r,z=OZ+Math.sin(a)*r,in_=Math.abs(x)<GA;if(pa&&!in_&&!pa[2])R.linie(pa[0],pa[1],x,z,.25);pa=[x,z,in_]}};bog(5.4);bog(14.65);
  [-1,1].forEach(s=>{R.linie(s*GA,OZ+Math.sqrt(5.4*5.4-GA*GA),s*GA,OZ+Math.sqrt(14.65*14.65-GA*GA),.2);R.linie(s*5.4,OZ,s*14.65,OZ,.25)});
  /* Publikum: viele sitzende (instanziert) und einige ganze Figuren */
  for(let k=0;k<8;k++){const rk=5.95+k*1.05,hk=.45*(k+1),n=Math.round(Math.PI*rk/1.15);for(let j=0;j<n;j++){const a=(j+.5)/n*Math.PI,x=Math.cos(a)*(rk-.15),z=OZ+Math.sin(a)*(rk-.15);if(Math.abs(x)<GA+.6||nr()<.42)continue;thMenge(R,x,hk,z,Math.atan2(-Math.cos(a),-Math.sin(a)),j*3+k)}}
  [[1,.95],[2,2.2],[3,.6],[5,2.55]].forEach((q,i)=>{const k=q[0],a=q[1],rk=5.95+k*1.05-.15,hk=.45*(k+1),x=Math.cos(a)*rk,z=OZ+Math.sin(a)*rk,m=roemer(x,z,Math.atan2(-Math.cos(a),-Math.sin(a)),i+2,{sitzt:1,y:hk-.15,frau:i%2===1,toga:i===0,stola:i===1?R_PURPUR:null},g);if(i%2===0)armSchwung(m,'ar',2.5,.45,4,i)});
  /* Bühne (Holzboden auf Steinsockel) und Bühnenhaus mit zwei Säulenreihen und drei Türen */
  box(18,1.2,3.6,0xcfc6b4,0,.6,-7.3,g,true);box(18.1,.08,3.7,0xa8743f,0,1.24,-7.3,g);for(let i=0;i<8;i++)box(1.2,.7,.06,i%2?0x8a6a4a:0x6a5a4a,-7.7+i*2.2,.6,-5.47,g);R.kasten(0,-7.3,18,3.6);
  box(22,8,1,0xe8dcc8,0,4,-10,g,true);R.linie(-11,-10,11,-10,.55);
  [-5,0,5].forEach(x=>{const w=x?1.5:2;box(w,2.6,.06,0x3a2a1e,x,2.5,-9.47,g);box(w+.4,.25,.12,R_GOLD,x,3.9,-9.45,g)});
  box(22,.3,1,R_MARMOR,0,4.7,-9.2,g);box(22.4,.5,1.5,R_MARMOR,0,8.2,-9.7,g);
  for(let i=0;i<9;i++){const x=-10+i*2.5;R.i('cyl',x,2.95,-9.05,.24,3.4,.24,R_MARMOR);R.i('box',x,4.5,-9.05,.6,.22,.6,R_MARMOR);R.i('cyl',x,6.3,-9.15,.2,2.9,.2,0xece6d8);R.i('box',x,7.85,-9.15,.5,.2,.5,0xece6d8)}
  [-6.25,-1.25,3.75].forEach((x,i)=>{R.i('box',x+1.25,6.2,-9.45,1,2.2,.1,[R_ROT,0x3a6a5a,R_OCKER][i]);R.i('sph',x+1.25,6.4,-9.3,.32,.75,.25,0xe8e2d4);R.i('sph',x+1.25,7.3,-9.3,.2,.22,.2,0xe8e2d4)});
  const bd=box(20,.25,4.6,R_ZIEGEL,0,8.75,-8,g);bd.rotation.x=.12;
  /* Schauspielerinnen und Schauspieler mit großen Masken */
  const maske=(m,lach,f)=>{sph(.62,f,0,.02,.32,m.kopf,1,1.15,.5);[-1,1].forEach(q=>sph(.1,0x1a1410,q*.2,.12,.6,m.kopf,1,.8,.5));sph(.14,0x3a1a14,0,lach?-.24:-.3,.6,m.kopf,lach?1.5:1,lach?.6:.9,.4);sph(.6,lach?0x6b4626:0xd8b040,0,.45,.0,m.kopf,1.1,.6,1.05)};
  const s1=roemer(-4,-7.6,.2,1,{y:1.28,j:0xe0a030},g);maske(s1,true,0xf4ecd8);armSchwung(s1,'ar',2.2,.6,1.7);armSchwung(s1,'al',.8,.5,1.7,1);
  const s2=roemer(3.6,-7.8,-.3,6,{y:1.28,frau:1,stola:R_PURPUR},g);maske(s2,false,0xf0e2c8);armSchwung(s2,'al',2.6,.35,1.2);armSchwung(s2,'ar',.4,.25,1.2,2);
  const s3=roemer(0,-7,0,4,{y:1.28,j:0x3a6aa8},g);maske(s3,true,0xe8d8b8);let x3=0;bewegt(s3.g,t=>{const x=Math.sin(t*.35)*2.6,vx=Math.cos(t*.35);s3.g.position.x=x;s3.g.rotation.y=vx>.15?Math.PI/2:(vx<-.15?-Math.PI/2:0)});armSchwung(s3,'ar',1.4,.6,2.4);
  /* Flötenspielerin in der Orchestra */
  const fl=rroem(R,4.4,-3.4,-.7,3,{frau:1,stola:0xe0605a});[-1,1].forEach(q=>{const r=cyl(.04,.8,0xd8c890,q*.1,-.25,.75,fl.kopf);r.rotation.x=1.1+q*.0});fl.al.rotation.x=-1.3;fl.ar.rotation.x=-1.3;bewegt(fl.kopf,t=>{fl.kopf.rotation.z=Math.sin(t*1.4)*.12});
  /* Verkäufer mit Korb geht in der Orchestra hin und her */
  thLaeufer(pendel([R.P(-3,-1.8),R.P(0,-1.6),R.P(3,-1.8)],.7),.8,2,5,{korb:1,tempo:4,amp:.35});
  /* Sonnensegel an Masten über den oberen Reihen */
  [.45,1.2,1.95,2.7].forEach(a=>{const x=Math.cos(a)*14.75,z=OZ+Math.sin(a)*14.75;cyl(.16,9,R_HOLZ,x,4.5,z,g,true);R.k(x,z,.3)});
  [[.82,0xe0605a],[2.32,0xe0a030]].forEach((q,i)=>{const am=q[0],sg=grp(Math.cos(am)*11.6,7.4,OZ+Math.sin(am)*11.6,g);sg.rotation.y=-Math.PI/2-am;const tu=grp(0,0,0,sg);[-1,0,1].forEach(j=>box(1.9,.06,5,j?q[1]:0xf6f2ea,j*1.9,0,0,tu));tu.rotation.x=.22;bewegt(tu,t=>{tu.rotation.x=.22+Math.sin(t*1.1+i)*.05;tu.rotation.z=Math.sin(t*.8+i)*.03})});
  /* Pinien und Zypressen um das Theater, Blumen */
  [[-14.2,7.6],[14.4,7.2],[-9.6,12.4],[9.8,12.2]].forEach((p,i)=>{const q=R.P(p[0],p[1]);if(i<2)pinie(q[0],q[1],.9);else zypresse(q[0],q[1],1)});
  [[-13.2,-11.6],[13.4,-11.4]].forEach(p=>{const q=R.P(p[0],p[1]);zypresse(q[0],q[1],1.1)});
  thGruen(R,60,9,15.6,(x,z)=>z>OZ+Math.sqrt(Math.max(0,15.3*15.3-x*x))||(z<-10.8&&Math.abs(x)>11.5),true)}

/* ---------- 4. Wagenrennbahn ---------- */
/* Punkte einer Stadionbahn (gerade Strecke von -SL bis SL, Bögen mit Radius d um (±SL, cz)), lokal */
function thStadion(SL,cz,d,n){const P=[];for(let i=0;i<n;i++)P.push([-SL+2*SL*i/n,cz+d]);for(let i=0;i<n;i++){const f=Math.PI/2-Math.PI*i/n;P.push([SL+d*Math.cos(f),cz+d*Math.sin(f)])}for(let i=0;i<n;i++)P.push([SL-2*SL*i/n,cz-d]);for(let i=0;i<n;i++){const f=-Math.PI/2-Math.PI*i/n;P.push([-SL+d*Math.cos(f),cz+d*Math.sin(f)])}return P}
/* Zweigespann: zwei Pferde, Wagen mit Rädern, Lenkerin oder Lenker in der Farbe des Rennstalls (schaut nach +x) */
function thGespann(farbe,k,frau){const w=grp(0,0,0);const H=[-.45,.45].map((s,i)=>{const p=pferdM(w,[0xf4f2ee,0x6a4a2a,0x2a2420,0xa86a3a][(k+i)%4],0x3a2a1a);p.position.set(1.75,0,s);p.scale.setScalar(.78);return p});
  box(.14,.14,1.5,R_HOLZ,2.35,1.62,0,w);const de=box(2.7,.1,.1,R_HOLZ,1.0,1.25,0,w);de.rotation.z=.29;
  box(1.1,.1,1.3,R_HOLZ,-.55,.62,0,w,true);box(.12,.85,1.3,farbe,0,1.05,0,w);[-1,1].forEach(s=>box(1.1,.5,.08,farbe,-.55,.92,s*.65,w));box(.14,.12,1.34,R_GOLD,.02,1.48,0,w);
  const RD=[-1,1].map(s=>{const r=rad(w,-.65,.6,s*.76,.6,0x5a3a20);return r});cyl(.06,1.7,0x4a3220,-.65,.6,0,w).rotation.x=Math.PI/2;
  const m=roemer(-.6,0,Math.PI/2,k,{frau:frau,j:farbe,s:1.1,tuch:farbe},w);m.g.position.y=.66;m.al.rotation.x=-1.2;m.ar.rotation.x=-1.2;
  [-1,1].forEach(s=>{const z=box(2.9,.03,.03,0x3a2a1a,1.05,1.85,s*.3,w);z.rotation.z=.12});
  /* Pferde je zu einem Teil verschmelzen (nur Galopp-Wippen), Räder einzeln: wenige Zeichenaufrufe */
  H.forEach(h=>{h.traverse(o=>{delete o.userData.anim;delete o.userData.frei});vmVerschm(h);h.userData.frei=1});RD.forEach(r=>{vmVerschm(r);r.userData.frei=1});
  w.userData.anim=t=>{H.forEach((h,i)=>{h.position.y=Math.abs(Math.sin(t*7+i*.7))*.14});RD.forEach(r=>{r.rotation.z=-t*9})};return w}
function ortRennbahn(){const R=rahmen('Wagenrennbahn'),g=R.g;const SL=10,CZ=-4,DF=8.7;
  /* Sandbahn */
  [-1,1].forEach(s=>R.sch(s*SL,CZ,DF,0xd8c49a,.09));box(SL*2,.09,DF*2,0xd8c49a,0,.045,CZ,g).receiveShadow=true;
  for(let i=0;i<60;i++){const a=nr()*6.283,q=3+nr()*5,x=(nr()-.5)*SL*2+Math.cos(a)*q*.3,z=CZ+Math.sin(a)*q;R.i('sph',x,.1,z,.25+nr()*.2,.03,.2,0xc8b080,a)}
  /* Einfassung (niedrige Mauer), Hindernis ringsum: die Bahn ist nicht betretbar */
  const FP=thStadion(SL,CZ,DF,14);FP.forEach((p,i)=>{const q=FP[(i+1)%FP.length],L=Math.hypot(q[0]-p[0],q[1]-p[1]);R.i('box',(p[0]+q[0])/2,.55,(p[1]+q[1])/2,L+.1,1.1,.45,i%2?R_STEIN:0xc4bba8,Math.atan2(-(q[1]-p[1]),q[0]-p[0]));R.i('box',(p[0]+q[0])/2,1.15,(p[1]+q[1])/2,L+.12,.12,.55,0xb8442e,Math.atan2(-(q[1]-p[1]),q[0]-p[0]));R.linie(p[0],p[1],q[0],q[1],.3)});
  /* Mittelmauer (Spina) mit Obelisk, Wendesäulen und Rundenzählern (Eier und Delfine) */
  box(18,.9,1.6,R_MARMOR,0,.45,CZ,g,true);box(14,.1,.8,TH_WASSER,0,.92,CZ,g);
  box(.7,5.5,.7,0xd8c0a0,0,3.65,CZ,g,true);mesh(TH_PYR,R_GOLD,0,6.75,CZ,.5,.8,.5,g).rotation.y=Math.PI/4;box(1.3,.5,1.3,R_MARMOR,0,1.15,CZ,g);
  [-1,1].forEach(s=>{cyl(.9,.5,R_MARMOR,s*SL,.25,CZ,g,true);for(let i=0;i<3;i++)cone(.24,2.2,R_GOLD,s*SL+(i-1)*.45,1.6,CZ,g)});
  const ra=grp(-5.5,.9,CZ,g),rb=grp(5.5,.9,CZ,g);[ra,rb].forEach(q=>{[-1,1].forEach(s=>box(.12,2,.12,R_BRONZE,s*1.6,1,0,q));box(3.4,.12,.14,R_BRONZE,0,2,0,q)});
  for(let i=0;i<7;i++)sph(.17,0xf2ece0,-1.35+i*.45,1.75,0,ra,1,1.3,1);
  for(let i=0;i<7;i++){const d=grp(-1.35+i*.45,1.75,0,rb);d.rotation.z=i<3?1.2:0;sph(.14,R_BRONZE,0,0,0,d,1,2,.7);cone(.08,.25,R_BRONZE,0,-.35,0,d)}
  R.kasten(0,CZ,19.8,2);
  /* vier Zweigespanne in Rot, Blau, Grün, Weiß: gleiche Rundenzeit, versetzt (keine Unfälle) */
  [[2.4,0xc8302a,0,true,0],[4.1,0x2a6fd0,1,false,.3],[5.8,0x3a9a4a,2,true,.55],[7.5,0xf2f0ea,3,false,.8]].forEach(q=>{const P=thStadion(SL,CZ,q[0],12).map(p=>R.P(p[0],p[1])),B=bahn(P),w=thGespann(q[1],q[2]+1,q[3]);fahren(w,B,B.L/13,B.L*q[4])});
  /* Startboxen im Norden mit Startbeamtin auf dem Dach */
  const sx=-5,sz=-15;box(10,3.2,2.4,R_PUTZ,sx,1.6,sz,g,true);box(10.4,.3,2.8,R_MARMOR,sx,3.35,sz,g);for(let i=0;i<4;i++){const x=sx-3.6+i*2.4;box(1.8,2.3,.06,0x5a3a22,x,1.15,sz+1.22,g);for(let j=0;j<4;j++)box(.06,2.2,.08,R_BRONZE,x-.6+j*.4,1.15,sz+1.26,g);box(2,.2,.1,R_GOLD,x,2.4,sz+1.24,g)}
  R.kasten(sx,sz,10.2,2.6);const sb=roemer(sx+3,sz,0,6,{frau:1,y:3.5,stola:R_PURPUR},g);const tu=box(.06,.7,.5,0xffffff,0,-.95,.2,sb.ar);armSchwung(sb,'ar',2.6,.5,2.2);
  /* Tribüne im Süden (zwei Blöcke, Mittelgang frei), Sonnendach, Fahnen der Rennställe */
  [-1,1].forEach(s=>{const xm=s*10.25;for(let j=0;j<4;j++){const h=.5*(j+1);box(11.5,h,1.05,j%2?0xcfc6b4:0xc4bba8,xm,h/2,6.4+j*1.05,g,true)}box(11.5,3.2,.4,0xd6cebe,xm,1.6,10.25,g,true);R.kasten(xm,8.2,11.6,4.4);
    for(let j=0;j<5;j++){const x=xm-5.2+j*2.6;cyl(.1,1.95,R_HOLZ,x,4.18,10.1,g)}const da=box(11.8,.08,2.6,0xf2ece0,xm,5.4,9.2,g);da.rotation.x=.25;for(let j=0;j<4;j++){const st=box(1.4,.09,2.62,0xb8442e,xm-4.4+j*2.9,5.41,9.2,g);st.rotation.x=.25}
    for(let j=0;j<4;j++)for(let i=0;i<12;i++){if(nr()<.38)continue;const x=xm-5.1+i*.92;thMenge(R,x,.5*(j+1),6.35+j*1.05,Math.PI,i*5+j+s)}});
  [[-15.6,0xc8302a],[-4.9,0x2a6fd0],[4.9,0x3a9a4a],[15.6,0xf2f0ea]].forEach(q=>{fahne(q[0],10.7,q[1],g,6.2);R.k(q[0],10.7,.2)});
  [[-8,6.4],[7,6.4]].forEach((q,i)=>{const m=roemer(q[0],q[1],Math.PI,i+4,{sitzt:1,y:.35,frau:i===1},g);armSchwung(m,'ar',2.6,.5,5,i)});
  /* stehende Zuschauende am Rand, eine schwenkt ein Tuch */
  [[-3.4,5.6,0,{}],[-3.6,7.6,3,{frau:1,tuch:0x3a6aa8}],[3.5,5.7,1,{frau:1}],[3.6,7.8,5,{kind:1}]].forEach((q,i)=>{const m=rroem(R,q[0],q[1],Math.PI+(q[0]<0?-.3:.3),q[2],q[3]);armSchwung(m,'ar',2.3+i*.1,.55,4+i,i);if(i===0)box(.06,.6,.5,0xc8302a,0,-.95,.2,m.ar)});
  /* Verkaufsstand mit Krügen und Broten (Südwesten), Pferd wird gestriegelt (Südosten) */
  const vs=grp(-8.6,0,13.4,g);box(3,1,1.2,R_HOLZ,0,.5,0,vs,true);for(let i=0;i<4;i++)amphore(-1.1+i*.7,0,vs,.6).position.y=1;for(let i=0;i<3;i++)sph(.22,0xc89a5a,-.9+i*.8,1.15,.35,vs,1.3,.6,1);[-1,1].forEach(s=>cyl(.08,2.6,R_HOLZ,s*1.4,1.3,-.5,vs));const vd=box(3.4,.08,1.8,0xe0a030,0,2.65,0,vs);vd.rotation.x=.2;R.kasten(-8.6,13.4,3.1,1.4);
  const vk=rroem(R,-8.6,12.2,0,6,{frau:1,schuerze:1});armSchwung(vk,'ar',1,.35,1.4);
  const pf=pferdM(g,0x6a4a2a,0x2a1a10);pf.position.set(8.4,0,14.2);pf.rotation.y=.15;leben(pf);R.kasten(8.4,14.2,2.6,1.1,.15);
  const gr=rroem(R,8.6,15.6,Math.PI,0,{schuerze:1});const bu=box(.35,.12,.22,0x8a5a32,0,-.82,.12,gr.ar);armSchwung(gr,'ar',1.3,.4,3.4);
  const tg=grp(11.6,0,13,g);tg.rotation.y=.4;box(2.2,.55,.8,R_STEIN,0,.28,0,tg,true);box(2,.1,.6,TH_WASSER,0,.52,0,tg);R.kasten(11.6,13,2.3,.9,.4);
  /* Bäume und Grün */
  [[-14.6,12.6],[14,11.8],[-17.8,-12],[17.6,-12.2],[13.4,-16.2]].forEach((p,i)=>{const q=R.P(p[0],p[1]);if(i%2)pinie(q[0],q[1],.85);else zypresse(q[0],q[1],1.1)});
  thGruen(R,70,12.5,19.5,(x,z)=>{if(z>4.8&&z<11.2&&Math.abs(x)<16.5)return false;if(Math.hypot(x+8.6,z-13.4)<2.6||Math.hypot(x-9.5,z-14.2)<3.6)return false;if(z>-14&&z<6&&Math.abs(x)<19.2&&(Math.abs(x)<SL||Math.hypot(Math.abs(x)-SL,z-CZ)<DF+.8))return false;return !(z<-12.5&&x>-11&&x<1)},true)}

/* ---------- 5. Prachtbrunnen (Nymphäum), Eingang im Westen ---------- */
function ortPrachtbrunnen(){const R=rahmen('Prachtbrunnen'),g=R.g;const CX=2.75,CZ=-5,RW=4.5,RB=4.1;
  /* Marmorboden mit Muster */
  box(9.6,.1,19,0xe4dccb,2.75,.05,-.5,g).receiveShadow=true;for(let i=0;i<5;i++)for(let j=0;j<6;j++)if((i+j)%2)R.i('box',.9+i*.95,.115,.8+j*1.3,.9,.03,1.2,0xc8b89a);
  /* halbrunde Marmorwand in zwei Stockwerken, Nischen mit Statuen, Säulen davor */
  const n=16;for(let i=0;i<n;i++){const a=(i+.5)/n*Math.PI,x=CX+Math.cos(a)*RW,z=CZ-Math.sin(a)*RW,ry=Math.PI/2+a,L=Math.PI*RW/n+.08;R.i('box',x,2.75,z,L,5.5,.9,R_MARMOR,ry);R.i('box',x,5.65,z,L+.1,.3,1.2,0xe0d6c2,ry);R.i('box',x+Math.cos(a)*.1,6.6,z-Math.sin(a)*.1,L,1.6,.7,i%2?0xece6d8:0xe4dccb,ry);R.i('box',x,7.5,z,L+.12,.25,1.1,0xe0d6c2,ry)}
  let pa=null;for(let i=0;i<=n;i++){const a=i/n*Math.PI,x=CX+Math.cos(a)*(RW+.1),z=CZ-Math.sin(a)*(RW+.1);if(pa)R.linie(pa[0],pa[1],x,z,.5);pa=[x,z]}
  const sta=[];[Math.PI/4,Math.PI*.75].forEach((a,i)=>{const rr=RW-.47,x=CX+Math.cos(a)*rr,z=CZ-Math.sin(a)*rr,ry=Math.PI/2+a;R.i('box',x,3.2,z,1.4,2.8,.06,0x5a7a8a,ry);const lx=CX+Math.cos(a)*(RW-.75),lz=CZ-Math.sin(a)*(RW-.75);R.i('box',lx,.95,lz,1.2,.25,.7,0xe0d6c2,ry);
    const sg=grp(lx,1.05,lz,g),m=roemer(0,0,Math.atan2(-Math.cos(a),Math.sin(a)),i+1,{frau:i===0,toga:i===1,stola:R_MARMOR,s:.95},sg);m.g.traverse(o=>{if(o.isMesh)o.material=mat(0xeee8dc)});sta.push(sg)});
  [.03,.375,.625,.97].forEach(f=>{const a=f*Math.PI,rr=RW-.55,x=CX+Math.cos(a)*rr,z=CZ-Math.sin(a)*rr;R.i('cyl',x,3.15,z,.2,4.5,.2,0xf2ece0);R.i('box',x,5.45,z,.5,.2,.5,0xe0d6c2)});
  {const tg=grp(CX,7.62,CZ-RW,g),m=roemer(0,0,0,5,{toga:1,kranz:1,s:1.1},tg);m.g.traverse(o=>{if(o.isMesh)o.material=mat(0xeee8dc)});m.ar.rotation.x=-2.2}
  /* Becken (halbrund vorn) mit Rand, Wasser */
  mesh(gDisc,TH_WASSER,CX,.25,CZ,RB,.5,RB,g);mesh(gDisc,TH_WASSER2,CX-.4,.51,CZ+.8,RB*.55,.02,RB*.45,g);
  const nr2=18;for(let i=0;i<nr2;i++){const a=Math.PI+(i+.5)/nr2*Math.PI,x=CX+Math.cos(a)*(RB+.25),z=CZ-Math.sin(a)*(RB+.25);R.i('box',x,.35,z,Math.PI*(RB+.25)/nr2+.08,.7,.5,R_MARMOR,Math.PI/2+a)}
  pa=null;for(let i=0;i<=18;i++){const a=Math.PI+i/18*Math.PI,x=CX+Math.cos(a)*(RB+.3),z=CZ-Math.sin(a)*(RB+.3);if(pa)R.linie(pa[0],pa[1],x,z,.3);pa=[x,z]}
  /* Wasserfall in der Mitte (Streifen laufen nach unten) und zwei Löwenköpfe mit Wasserstrahl */
  const wf=grp(CX,0,CZ-RW+.6,g);box(1.1,3.9,.08,TH_WASSER2,0,2.55,0,wf);const WS=[0,1,2].map(i=>box(.9,.25,.1,0xf2f8fc,0,4,.03,wf));bewegt(wf,t=>{WS.forEach((s,i)=>{const f=(t*.6+i/3)%1;s.position.y=4.4-f*3.8})});
  const sp=sph(.4,0xc8e6f2,0,.6,.5,wf,1.6,.4,1);bewegt(sp,t=>{sp.scale.set(.6+Math.sin(t*4)*.08,.16,.4)});
  [Math.PI*.125,Math.PI*.875].forEach((a,k)=>{const rr=RW-.5,x=CX+Math.cos(a)*rr,z=CZ-Math.sin(a)*rr,lo=grp(x,2.2,z,g);lo.rotation.y=Math.atan2(-Math.cos(a),Math.sin(a));
    sph(.36,R_GOLD,0,0,0,lo,1,1,.8);sph(.42,0xb8902a,0,.05,-.12,lo,1.1,1.1,.6);sph(.14,0x3a2a10,0,-.12,.3,lo);[-1,1].forEach(q=>sph(.06,0x2a1a10,q*.13,.12,.28,lo));
    const ws=[0,1,2,3].map(()=>sph(.13,TH_WASSER2,0,0,0,lo));bewegt(lo,t=>{ws.forEach((w,i)=>{const f=(t*.9+i/4)%1,d=f*1.5;w.position.set(0,-.12-f*f*1.7,.3+d)})})});
  /* Menschen holen Wasser, ein Mann trägt eine Amphore, ein Mann füttert Tauben */
  const f1=rroem(R,.6,.4,Math.PI,4,{frau:1,tuch:0xe0a030});armSchwung(f1,'ar',1.3,.5,1.2);armSchwung(f1,'al',1.1,.45,1.2,.6);amphore(-.4,.6,g,.8);R.k(-.4,.6,.4);
  const k1=rroem(R,2.6,.3,Math.PI,2,{kind:1});const kr=grp(0,-.8,.15,k1.ar);sph(.18,R_TON,0,0,0,kr,1,1.3,1);armSchwung(k1,'ar',1.6,.6,1.7);
  const f2=rroem(R,-1.2,2.8,.6,0,{frau:1,stola:0x3a6aa8});const ak=amphore(0,0,f2.kopf,.55);ak.position.y=.45;f2.ar.rotation.x=-2.9;armSchwung(f2,'al',.5,.3,1.5);
  thLaeufer(pendel([R.P(5.5,1.4),R.P(5.6,4.4),R.P(5.4,7.6)],.9),.9,1.5,3,{tempo:4,amp:.35,armeFest:1},m=>{const a=amphore(.5,0,m.g,.75);a.position.y=1.75;a.rotation.x=-.5;m.ar.rotation.x=-2.8});
  box(.8,.5,3,R_MARMOR,7.1,.25,-.3,g,true);R.kasten(7.1,-.3,.9,3);const ta=roemer(7.1,-.6,-Math.PI/2,4,{sitzt:1,y:.35,bart:1,bartf:0xe8e8e8,hr:0xd8d8d8},g);armSchwung(ta,'ar',1.2,.4,1.6);
  /* Tauben: picken am Boden und auf dem Rand, zwei fliegen über dem Brunnen */
  [[5.6,-.8,0],[4.9,-.3,1],[6,-.1,0],[4.2,-.1,1],[-.84,-2.54,0],[4.14,-.88,1]].forEach((p,i)=>{const v=vogelM(g,i%2?0x9aa0a8:0x7a8088,i%2?0xc8ccd2:0x5a8a7a,1.7);v.position.set(p[0],i>3?.72:.1,p[1]);v.rotation.y=i*1.3;if(i<2)bewegt(v,t=>{v.rotation.z=-Math.max(0,Math.sin(t*2+i*1.7))*.7})});
  const mp=R.P(CX,-2);flieger(mp[0],mp[1],6,9,0,.35,0x9aa0a8,0xc8ccd2);flieger(mp[0],mp[1],5,8,2.5,.42,0x7a8088,0xd8dce0);
  /* Zypressen, Oleander in Kübeln, Blumen */
  [[-1.6,-9.6],[7.2,-9.6]].forEach(p=>{const q=R.P(p[0],p[1]);zypresse(q[0],q[1],1.1)});
  thKuebel(R,-1.6,-1.4,1);thKuebel(R,7.4,3.6,4);thKuebel(R,7.4,7.6,2);
  for(let i=0;i<14;i++){const z=-8.6+i*1.3;R.i('sph',8,.35,z,.45,.35,.45,0x3f8a3a);R.i('blm',8,.72,z,.14,.1,.14,BLF[i%6])}R.linie(8,-9,8,8.4,.4)}

/* ---------- 6. Brettspieltische unter Platanen ---------- */
/* Steintisch mit Mühle-Brett und Spielsteinen (lokal), besetzt: Sitzsteine links und rechts */
function thSpieltisch(R,x,z,k,besetzt){const g=R.g,t=grp(x,0,z,g);cyl(.35,.78,R_STEIN,0,.39,0,t,true);box(1.5,.14,1.5,0xd8d0c0,0,.85,0,t,true);box(1.22,.03,1.22,0xc8b48a,0,.935,0,t);
  [1,.66,.32].forEach(s=>{const h=s/2;R.i('box',x,.955,z-h,s,.012,.035,0x4a3a2a);R.i('box',x,.955,z+h,s,.012,.035,0x4a3a2a);R.i('box',x-h,.955,z,.035,.012,s,0x4a3a2a);R.i('box',x+h,.955,z,.035,.012,s,0x4a3a2a)});
  [[0,-.33],[0,.33],[-.33,0],[.33,0]].forEach(p=>R.i('box',x+p[0],.955,z+p[1],p[0]?.34:.035,.012,p[0]?.035:.34,0x4a3a2a));
  const S=[[-.5,-.5],[0,-.5],[.5,.5],[-.33,.33],[.16,-.16],[-.16,0],[.33,0],[0,.5],[-.5,0]];S.forEach((p,i)=>{if((i+k)%4===3)return;R.i('cyl',x+p[0],.975,z+p[1],.075,.04,.075,i%2?0xf2ece0:0x2a2420)});
  for(let i=0;i<3;i++)R.i('cyl',x+.62,.89+i*.04,z-.62+(k%2)*1.24,.075,.035,.075,0xf2ece0);
  R.k(x,z,.95);if(besetzt)[-1,1].forEach(s=>{box(.6,.5,.6,R_STEIN,x+s*1.3,.25,z,g,true);R.k(x+s*1.3,z,.55)});return t}
function ortBrettspiel(){const R=rahmen('Brettspieltische unter Platanen'),g=R.g;
  R.sch(0,-.5,9.6,0xd8c8a0,.08);R.sch(0,-.5,6.4,0xcfbf98,.1);for(let i=0;i<50;i++){const a=nr()*6.283,q=nr()*9;R.i('sph',Math.cos(a)*q,.1,-.5+Math.sin(a)*q,.12,.04,.1,0xa89a80,a)}
  /* große Platanen */
  [[-7.4,-3.6],[7.6,-3.4],[0,-8.2]].forEach(p=>{const q=R.P(p[0],p[1]);platane(q[0],q[1],1.1);R.i('cyl',p[0],.12,p[1],1.3,.08,1.3,0x8a7a58)});
  /* Tische mit Spielenden */
  const T=[[-4.2,1.6],[4.2,1.6],[-3.2,-4.4],[3.4,-4.2]];T.forEach((p,i)=>thSpieltisch(R,p[0],p[1],i,i<3));
  const sp=[[0,0,{toga:1}],[0,1,{frau:1,stola:0xe0605a}],[1,2,{bart:1,bartf:0x8a8a8a,hr:0x8a8a8a}],[1,3,{frau:1,tuch:0x3a6aa8}],[2,4,{kind:1}],[2,5,{frau:1}]];
  sp.forEach((q,i)=>{const t=T[q[0]],s=i%2?1:-1,m=roemer(t[0]+s*1.3,t[1],s<0?Math.PI/2:-Math.PI/2,q[1],Object.assign({sitzt:1,y:q[2].kind?.42:.4},q[2]),g);    if(i%2===0)armSchwung(m,'ar',1.15,.28,1.3+i*.2,i);else armSchwung(m,'al',.8,.18,.9,i)});
  /* Würfel springen auf dem ersten Tisch */
  const W=[0,1].map(i=>box(.14,.14,.14,0xf6f2ea,T[0][0]+.45,1.02,T[0][1]+.45,g));W.forEach((w,i)=>sph(.025,0x1a1a1a,0,.07,0,w));bewegt(W[0],t=>{W.forEach((w,i)=>{const f=(t*.5+i*.13)%2,h=f<.6?Math.abs(Math.sin(f*Math.PI/.6*2))*(1-f/.6)*.35:0;w.position.y=1.02+h;w.rotation.set(f<.6?t*9+i:i*.8,f<.6?t*7:i,0)})});
  /* Katze auf dem leeren Tisch */
  const ka=katzeM(g,0xd8902a);ka.position.set(T[3][0]+.1,.92,T[3][1]);ka.rotation.y=.8;ka.scale.setScalar(1.15);leben(ka);
  /* Zuschauende */
  const z1=rroem(R,-4.4,3.6,Math.PI,3,{frau:1,stola:R_PURPUR});armSchwung(z1,'ar',1,.3,1.1);
  const z2=rroem(R,4.2,3.4,Math.PI,1,{kind:1,frau:1});armSchwung(z2,'al',2.5,.4,2.2);
  /* Bänke, Weinkrug mit Bechern, Obstkorb, Blumen */
  [[-8.4,1.6,Math.PI/2],[8.4,1.6,-Math.PI/2]].forEach(p=>{const q=R.P(p[0],p[1]);bankW(q[0],q[1],p[2]+R.ry)});
  const kt=tischL(g,-1.9,-7.2,1.4,.8,0x9a6a3a);R.kasten(-1.9,-7.2,1.5,.9);amphore(-2.3,-7.2,g,.55).position.y=1.01;[0,1,2].forEach(i=>cyl(.08,.18,R_TON,-1.9+i*.25,1.1,-7.0,g));korb(-1.4,-7.35,0xd8302a,g).position.y=1.01;
  amphore(1.6,-7.6,g,.9);R.k(1.6,-7.6,.4);korb(8,-1,0xe0a030,g);R.k(8,-1,.45);
  thGruen(R,70,7.6,10,(x,z)=>!(Math.abs(x)>7.4&&Math.abs(z-1.6)<1.6),true)}

/* ---------- Sammelfunktion des Gebiets ---------- */
function etappeThermen(){[['Große Thermen',ortThermen],['Sportplatz',ortSportplatz],['Halbrund-Theater',ortTheater],['Wagenrennbahn',ortRennbahn],['Prachtbrunnen',ortPrachtbrunnen],['Brettspieltische',ortBrettspiel]].forEach(q=>{try{q[1]()}catch(e){console.error('Fehler in etappeThermen ('+q[0]+'):',e)}})}
/* ---------- Teil 50-bauen.js ---------- */
/* ==================== Gebiet „Wasser, Straßen, Bauen“ (Nordosten), Kürzel ba ==================== */
/* Orte: Aquädukt mit Bogenreihe (mit der langen Wasserleitung vom Ostrand bis zum Wasserverteiler), Wasserverteiler mit Brunnen, Römerstraße mit Meilenstein, Steinbruch mit Hebekran, Ziegelei, Rasthof mit Pferdewechsel. */
const BA_STEIN=0xd8cfbc,BA_PFEILER=0xcbc2ae,BA_HOLZ=0x9a6a3a,BA_HOLZD=0x7a5230,BA_SEIL=0xcdb88a,BA_LEHM=0xa8703e,BA_ROH=0xc8a070,BA_GEBR=0xb8502e,BA_FELS=0xd2c4a2,BA_WASSERH=0x9fd8f0;
const BA_UP=new THREE.Vector3(0,1,0),BA_GEO={};
let BA_AQ=null;
/* Rahmen an beliebiger Stelle mit Drehung ry (wie rahmen(), +z = vorn) */
function baFrame(x,z,ry){const c=Math.cos(ry),s=Math.sin(ry),P=(lx,lz)=>[x+lx*c+lz*s,z-lx*s+lz*c];const g=grp(x,0,z);g.rotation.y=ry;
  return{g,P,ry,k:(lx,lz,r)=>{const p=P(lx,lz);kreis(p[0],p[1],r)},kasten:(lx,lz,w,d,rot)=>{const p=P(lx,lz);sperrKasten(p[0],p[1],w,d,(rot||0)+ry)},
    linie:(ax,az,bx,bz,r)=>{const p=P(ax,az),q=P(bx,bz);sperrLinie(p[0],p[1],q[0],q[1],r||.15)},i:(k,lx,y,lz,sx,sy,sz,col,r2)=>{const p=P(lx,lz);inst(k,p[0],y,p[1],sx,sy,sz,col,(r2||0)+ry)}}}
/* Stab (Zylinder) oder Balken (Kasten) zwischen zwei Punkten a, b = [x,y,z] */
function baStab(par,a,b,r,col){const v=new THREE.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]),L=v.length(),m=mesh(gCyl,col,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,r,L,r,par,true);m.quaternion.setFromUnitVectors(BA_UP,v.normalize());return m}
function baBalken(par,a,b,w,col){const v=new THREE.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]),L=v.length(),m=mesh(gBox,col,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,w,L,w,par);m.quaternion.setFromUnitVectors(BA_UP,v.normalize());return m}
/* Werkzeug in der Hand (am Arm-Gelenk): hammer, hacke, spaten, schlaegel, stab, stempel, kelle, krug */
function baWz(m,art,arm){const w=grp(0,-.8,0,m[arm||'ar']);
  if(art==='hammer'){cyl(.04,.62,BA_HOLZD,0,0,.26,w).rotation.x=Math.PI/2;box(.13,.34,.13,0x5a5a62,0,0,.58,w)}
  else if(art==='hacke'){cyl(.04,.95,BA_HOLZD,0,0,.42,w).rotation.x=Math.PI/2;box(.08,.8,.1,0x5a5a62,0,.05,.86,w)}
  else if(art==='spaten'){cyl(.04,1.1,BA_HOLZD,0,-.4,0,w);box(.36,.42,.05,0x6a6a70,0,-1.12,0,w)}
  else if(art==='schlaegel'){cyl(.04,.5,BA_HOLZD,0,0,.22,w).rotation.x=Math.PI/2;cyl(.15,.36,0x9a6a3a,0,0,.52,w)}
  else if(art==='stab'){cyl(.035,1.6,0xe8dcc0,0,0,.3,w).rotation.x=Math.PI/2.4}
  else if(art==='stempel'){cyl(.04,.4,BA_HOLZD,0,0,.18,w).rotation.x=Math.PI/2;box(.34,.12,.24,0x8a5a32,0,0,.42,w)}
  else if(art==='kelle'){cyl(.03,.3,BA_HOLZD,0,0,.13,w).rotation.x=Math.PI/2;box(.24,.03,.3,0x8a8a90,0,0,.38,w)}
  else if(art==='krug'){const a=amphore(0,.25,w,.6);a.position.y=-.55}
  return w}
/* Figur läuft auf einer Runde (lokale Punkte in par), Beine schwingen; extra(m) für Kleidung, Arme, Last */
function baGeher(par,pts,v,ph,k,o,extra){const w=grp(0,0,0,par),m=roemer(0,0,0,k,o||{},w);if(extra)extra(m);const B=bahn(pts);
  bewegt(w,t=>{const p=B.at(t*v+ph);w.position.x=p[0];w.position.z=p[1];w.rotation.y=Math.atan2(p[2],p[3]);const q=Math.sin(t*v*3.4+ph)*.55;m.bl.rotation.x=q;m.br.rotation.x=-q});return m}
/* Flammen (für Ofen und Feuer) */
function baFlamme(par,x,y,z,s){const f=grp(x,y,z,par);const FL=[[0xff5a1a,.5,1.2,0,0],[0xff9a2a,.36,.9,.2,.08],[0xffd040,.24,.7,-.18,.1]].map(p=>{const m=new THREE.Mesh(gCone,new THREE.MeshBasicMaterial({color:p[0]}));m.scale.set(p[1]*s,p[2]*s,p[1]*s);m.position.set(p[3]*s,p[2]*s/2,p[4]*s);f.add(m);return{m,h:p[2]*s,w:p[1]*s}});
  bewegt(f,t=>{FL.forEach((q,i)=>{const k=1+Math.sin(t*9+i*2)*.16+Math.sin(t*15+i)*.08;q.m.scale.set(q.w*(2-k),q.h*k,q.w*(2-k));q.m.position.y=q.h*k/2})});return f}
/* Ochse (braun, mit Hörnern; schaut nach +x) */
const baOchseM=automerge(function(par){return vier(par,{f:0x8a6040,w:0xb08a62,d:0x2a2420,sc:0xc8a888,h:1.4,bl:1.15,bh:.58,bw:.48,lr:.12,bauch:1,na:.3,nl:.4,nr:.26,hr:.31,hl:1.5,ht:.45,gr:.7,oh:.7,ef:0x7a5236,tr:.08,tl:1.5,
  x:(g,kh)=>{[-1,1].forEach(z=>{const h=cone(.07,.62,0xeae0c8,.05,.42,z*.3,kh);h.rotation.x=z*1.15})}})});
/* Tier läuft eine Runde (schaut nach +x) */
function baTierGang(tier,pts,v,ph){const B=bahn(pts);bewegt(tier,t=>{const p=B.at(t*v+ph);tier.position.x=p[0];tier.position.z=p[1];tier.rotation.y=Math.atan2(-p[3],p[2])})}
/* Blumen, Gras und Steinchen am Rand eines Orts (lokale Koordinaten), nicht im Zugangsstreifen */
function baRand(R,n,r0,r1,frei){for(let i=0;i<n;i++){const a=nr()*6.283,q=r0+nr()*(r1-r0),x=Math.cos(a)*q,z=Math.sin(a)*q;if(Math.abs(x)<3.2&&z>R.r*.3)continue;if(frei&&frei(x,z))continue;const h=.3+nr()*.25;
  if(i%4===0)R.i('sph',x,.12,z,.3+nr()*.2,.16,.26,[0xa8a090,0x9a948a,0xb8b0a0][i%3],i);else if(i%4===1){R.i('cyl',x,h/2,z,.025,h,.025,0x4a8a3a);R.i('blm',x,h+.04,z,.13,.09,.13,BLF[i%6])}else R.i('con',x,.3,z,.09,.6,.09,0x5a9a44)}}

/* ---------- Die lange Wasserleitung: Bogenreihe vom Ostrand bis zum Wasserverteiler ---------- */
/* Bogen-Stück (Spannweite L, Höhe H, Pfeilerbreite pw): Wand mit Rundbogen-Öffnung, 2 tief */
function baBogenGeo(L,H,pw){const k=L.toFixed(2)+'|'+H.toFixed(2);if(BA_GEO[k])return BA_GEO[k];const a=Math.max(.8,L/2-pw/2),hs=Math.max(1.5,Math.min(5,H-2.2-a)),b=Math.min(a,H-.9-hs),S=new THREE.Shape();
  S.moveTo(-L/2,0);S.lineTo(-a,0);S.lineTo(-a,hs);S.absellipse(0,hs,a,b,Math.PI,0,true);S.lineTo(a,0);S.lineTo(L/2,0);S.lineTo(L/2,H);S.lineTo(-L/2,H);S.lineTo(-L/2,0);
  const ge=new THREE.ExtrudeGeometry(S,{depth:2,bevelEnabled:false,curveSegments:12});ge.translate(0,0,-1);return BA_GEO[k]=ge}
function baLeitung(){const PK=[[204,-86],[188,-72],[168,-54],[150,-47],[128,-41],[106,-36],[93,-35],[85,-42],[77,-51],[67,-55],[61,-55]],s=spl(PK,.5),cum=[0];
  for(let i=1;i<s.length;i++)cum.push(cum[i-1]+Math.hypot(s[i][0]-s[i-1][0],s[i][1]-s[i-1][1]));const Lt=cum[cum.length-1];
  /* Höhe der Rinne: 8,6 im Osten, zum Verteiler hin sanft auf 4,6 (Gefälle, das Wasser fließt nach Westen) */
  const Hof=u=>{const r=Lt-u;return r>=44?8.6:4.6+4*r/44};
  const frei=(x,z)=>wegAbstand(x,z)>=3.5&&!EXTRAZONEN.some(e=>e.geb!=='Bauen'&&Math.hypot(e.x-x,e.z-z)<e.r+1.5)&&!imSee(x,z,1);
  const pf=[{x:s[0][0],z:s[0][1],u:0}];let last=0;
  for(let i=1;i<s.length;i++){const u=cum[i];if(u-last<6)continue;if(Lt-u<3.5)break;if(!frei(s[i][0],s[i][1]))continue;pf.push({x:s[i][0],z:s[i][1],u});last=u}
  pf.push({x:s[s.length-1][0],z:s[s.length-1][1],u:Lt,ende:1});
  const g=grp(0,0,0),spans=[];
  for(let i=0;i<pf.length-1;i++){const A=pf[i],B=pf[i+1],dx=B.x-A.x,dz=B.z-A.z,L=Math.hypot(dx,dz),th=Math.atan2(-dz,dx),H=Math.round(Hof((A.u+B.u)/2)*10)/10,mx=(A.x+B.x)/2,mz=(A.z+B.z)/2,nx=-dz/L,nz=dx/L;
    const m=mesh(baBogenGeo(L,H,1.6),BA_STEIN,mx,0,mz,1,1,1,g,true);m.rotation.y=th;m.receiveShadow=true;
    /* Gesims, Rinnenwände, Wasser */
    inst('box',mx,H-.12,mz,L+.05,.24,2.3,0xc8bfac,th);
    [-1,1].forEach(sg=>inst('box',mx+nx*sg*.85,H+.35,mz+nz*sg*.85,L+.1,.7,.3,0xd0c7b4,th));
    inst('box',mx,H+.4,mz,L+.1,.1,1.4,0x3f8ec8,th);
    spans.push({x:mx,z:mz,th,L,H,A,B})}
  /* Pfeiler: Fuß, Verstärkung, Kämpfer; Hindernis */
  pf.forEach((p,i)=>{if(p.ende)return;const a=spans[Math.max(0,i-1)],b=spans[Math.min(spans.length-1,i)],H=Math.max(a.H,b.H),th=(a.th+b.th)/2;
    inst('box',p.x,H/2,p.z,1.75,H,2.15,BA_PFEILER,th);inst('box',p.x,.25,p.z,2.3,.5,2.6,0xbab29e,th);
    const c=Math.cos(th),sn=Math.sin(th);[-1,1].forEach(sg=>inst('box',p.x+sn*sg*.85,H+.35,p.z+c*sg*.85,1.1,.72,.32,0xd0c7b4,th));
    if(p.x<GRENZE.x1+2)kreis(p.x,p.z,1.3);
    for(let k=0;k<4;k++){const q=nr()*6.283,r=1.6+nr()*.8;if(wegAbstand(p.x+Math.cos(q)*r,p.z+Math.sin(q)*r)>.8)inst(k%2?'con':'sph',p.x+Math.cos(q)*r,k%2?.3:.14,p.z+Math.sin(q)*r,k%2?.1:.32,k%2?.6:.18,k%2?.1:.28,k%2?0x5a9a44:0xa8a090)}});
  /* Hügel am Ostrand, aus dem die Leitung kommt */
  huegel(206,-88,14,7.5,13,0x7aa050);for(let i=0;i<9;i++){const a=i*.7+2.2,r=6+nr()*5;baum(206+Math.cos(a)*r,-88+Math.sin(a)*r*.9,ARTW[i%ARTW.length],.8+nr()*.3)}
  /* Fließendes Wasser: helle Wellen wandern die Rinne entlang (zwei Hälften, damit die Sichtprüfung passt) */
  const TOP=s.map((p,i)=>{const a=s[Math.max(0,i-1)],b=s[Math.min(s.length-1,i+1)];return[p[0],Hof(cum[i]),p[1],Math.atan2(-(b[1]-a[1]),b[0]-a[0])]});
  const at=u=>{u=Math.max(0,Math.min(Lt-.01,u));let lo=0,hi=cum.length-1;while(hi-lo>1){const m=(lo+hi)>>1;if(cum[m]<=u)lo=m;else hi=m}return TOP[lo]};
  [[0,Lt/2],[Lt/2,Lt]].forEach(q=>{const u0=q[0],len=q[1]-q[0],n=34;schwarm(gBox,BA_WASSERH,n,(i,t)=>{const u=u0+((i/n*len+t*2.4+len/2)%len),p=at(u);return[p[0],p[1]+.47,p[2],.55,.03,.5+(i%3)*.15,p[3]]})});
  BA_AQ={pf,spans,s,Lt,g};return BA_AQ}

/* ---------- 1. Aquädukt mit Bogenreihe ---------- */
function ortAquaedukt(){const R=rahmen('Aquädukt mit Bogenreihe'),g=R.g;
  R.sch(0,-3,13,0xcdb98e,.07);R.sch(-1,-6,9,0xc4ae82,.09);
  /* vorn: Balkenstapel, Kalksäcke, Fass, Bank mit Brotzeit, Gras */
  const bs=grp(-5.6,0,8.4,g);for(let i=0;i<7;i++)box(3.8,.32,.32,i%2?0xa87a48:0x9a6a3a,0,.16+Math.floor(i/4)*.33,-.6+(i%4)*.38+(i>3?.2:0),bs,true);R.kasten(-5.6,8.5,3.9,1.6);
  sack(...R.P(-8.6,6.6),0xeae4d4,.85);sack(...R.P(-9.4,7.4),0xeae4d4,.8);sack(...R.P(-8.2,7.8),0xd8d0c0,.75);
  fass(5.4,9.2,0x8a5a32,g);R.k(5.4,9.2,.5);eimer(...R.P(6.3,9.8),0x8a5a32,0x6aaed8);
  bankW(...R.P(7.8,6.8),R.ry+.3);const bz=korb(0,0,0xd8a85a,g);bz.position.set(8.6,.62,6.6);amphore(7,6.6,g,.6).position.y=.62;
  for(let i=0;i<40;i++){const a=nr()*6.283,q=3+nr()*9.5,x=Math.cos(a)*q,z=Math.sin(a)*q+2;if(z<-1||Math.abs(x)<3||Math.hypot(x+5.6,z-8.4)<2.4||Math.hypot(x-7.8,z-6.8)<1.6)continue;if(i%3)gras(...R.P(x,z),.4+nr()*.4);else blumeI(...R.P(x,z))}
  /* Reparatur am Bogen, der der Ortsmitte am nächsten liegt */
  let sp=BA_AQ.spans[0],bd=1e9;BA_AQ.spans.forEach(q=>{const d=Math.hypot(q.x-151,q.z+48);if(d<bd&&q.L<8){bd=d;sp=q}});
  const F=baFrame(sp.x,sp.z,sp.th),f=F.g,L=sp.L,H=sp.H;
  /* ausgebrochene Steine an der Vorderseite */
  box(1.5,.9,.06,0x8a8274,-.7,H-1.4,1.04,f);box(.9,.6,.06,0x8a8274,.7,H-1.9,1.04,f);box(.7,.45,.06,0x9a9284,-1.6,H-2.2,1.04,f);
  /* Gerüst aus Holz mit zwei Böden, Streben und Leiter */
  const SX=[-L/2+.5,-L/6,L/6,L/2-.5];
  [1.45,3.1].forEach(z=>SX.forEach(x=>cyl(.08,H+1.3,BA_HOLZD,x,(H+1.3)/2,z,f,true)));
  [2.9,5.8,H+.1].forEach(y=>{[1.45,3.1].forEach(z=>box(L-.7,.1,.1,0x6a4a2a,0,y,z,f));SX.forEach(x=>box(.1,.1,1.9,0x6a4a2a,x,y,2.27,f))});
  [5.8,H+.1].forEach(y=>{for(let i=0;i<4;i++)box(L-.8,.07,.4,0xb08a5a,0,y+.09,1.55+i*.47,f)});
  for(let i=0;i<3;i++){baBalken(f,[SX[i],.3,3.16],[SX[i+1],2.85,3.16],.07,0x6a4a2a);baBalken(f,[SX[i+1],3.0,3.16],[SX[i],5.7,3.16],.07,0x6a4a2a)}
  [L/2-1.2,L/2-.5].forEach(x=>baStab(f,[x,0,3.75],[x,6.0,3.2],.05,BA_HOLZD));for(let i=1;i<13;i++){const t=i/13;box(.75,.05,.05,0x8a5a32,L/2-.85,6*t,3.75-.55*t,f)}
  F.kasten(0,2.35,L-.2,2.5);
  box(.8,.5,.6,R_STEIN,-1.7,6.14,2.5,f);box(.7,.45,.55,R_STEIN,.3,6.12,2.9,f);box(.5,.3,.5,0x9a948a,1.4,6.04,2.5,f);
  /* Steinmetz auf dem Gerüst klopft neue Steine ein */
  const pl=grp(0,5.95,0,f),ms=roemer(-.6,2.05,Math.PI,3,{bart:1,bartf:0x6b4626},pl);baWz(ms,'hammer');armSchwung(ms,'ar',1.6,.5,4.5);ms.al.rotation.x=-1.3;baWz(ms,'kelle','al');
  /* Wasser-Aufseherin geht oben am Gerüst entlang und prüft die Rinne */
  const tp=grp(0,H+.25,0,f);baGeher(tp,[[-L/2+.9,2.1],[L/2-1.5,2.1]],.45,0,6,{frau:1,stola:0x3a6aa8,tuch:0xf2ece0},m=>{baWz(m,'stab');m.ar.rotation.x=-.9;m.kopf.rotation.y=-.5});
  /* Hebekran: zwei Schrägbeine, Rolle oben, Seilwinde mit Speichen, ein Steinblock wird gehoben */
  const cx=L/2+2.8;[-1,1].forEach(sg=>baStab(f,[cx+sg*1.25,0,6.5],[cx,7.7,3.9],.14,BA_HOLZD));baStab(f,[cx,7.7,3.9],[cx,0,9.8],.03,BA_SEIL);box(.3,.6,.3,0x6a4a2a,cx,.3,9.8,f);
  rad(f,cx,7.45,3.9,.32,0x6a4220).rotation.y=Math.PI/2;
  const wg=grp(cx,1.1,6.08,f);cyl(.18,2.2,0x8a5a32,0,0,0,wg).rotation.z=Math.PI/2;for(let i=0;i<2;i++){const sp2=box(.07,1.7,.07,0x6a4220,(i-.5)*.9,0,0,wg);sp2.rotation.x=i*Math.PI/2}
  baStab(f,[cx,1.25,6.0],[cx,7.3,3.95],.025,BA_SEIL);
  const bl=grp(cx,.45,3.9,f),blk=box(.95,.6,.75,0xa8987a,0,0,0,bl),seil=cyl(.03,1,BA_SEIL,0,1,0,bl);box(.12,.3,.12,0x5a5a62,0,.4,0,bl);[-.25,.25].forEach(x=>box(.06,.64,.79,0x5a4a32,x,0,0,bl));
  bewegt(bl,t=>{const u=(t*.12)%1,h=u<.4?u/.4:(u<.55?1:(u<.95?1-(u-.55)/.4:0)),y=.45+(1-Math.cos(Math.PI*h))/2*4.4;bl.position.y=y;const len=Math.max(.2,7.2-y-.3);seil.scale.y=len;seil.position.y=.3+len/2;wg.rotation.x=y*1.6});
  F.k(cx-1.25,6.5,.35);F.k(cx+1.25,6.5,.35);F.k(cx,9.8,.35);F.k(cx,3.9,.8);
  const wi=rroem(F,cx,7.35,Math.PI,1,{});armSchwung(wi,'ar',1.3,.45,1.8);armSchwung(wi,'al',1.3,.45,1.8,Math.PI);
  /* Mörtelkasten mit Rührerin, Steinhaufen */
  const mk=grp(-L/2-2.6,0,5.2,f);box(2.1,.5,1.1,0x8a5a32,0,.25,0,mk,true);box(1.9,.06,.9,0xd8d4cc,0,.48,0,mk);F.kasten(-L/2-2.6,5.2,2.2,1.2);
  const mr=rroem(F,-L/2-2.6,6.55,Math.PI,4,{frau:1,schuerze:1});baWz(mr,'hacke');armSchwung(mr,'ar',.9,.35,2.2);
  for(let i=0;i<9;i++){const x=-L/2-1.8-(i%3)*1.05,z=2.0+Math.floor(i/3)*.85,y=i>5?.95:.3;F.i('box',x+(i>5?.4:0),y+(i>5?0:0),z-(i>5?.85:0),.95,.6,.75,[0xcfc6b4,0xc4bba8,0xd6cebe][i%3],i*.1)}
  F.kasten(-L/2-2.85,2.85,3.4,2.6);
  /* Träger bringt Steine vom Haufen zum Kran */
  baGeher(f,[[-L/2-.8,4.2],[0,4.7],[cx-1.4,4.8],[0,5.4]],.9,1,7,{},m=>{box(.7,.45,.55,R_STEIN,0,.55,0,m.kopf);m.ar.rotation.x=-2.8;m.al.rotation.x=-2.8});
  /* Bauhütte, Planungstisch mit Bauleiterin, Werkzeug */
  roemHaus(g,-11,1.5,4,3,2.6,{rot:Math.PI/2,wand:0xc8a878});R.kasten(-11,1.5,3.1,4.1);
  for(let i=0;i<3;i++){const p=grp(-9.3,0,-.4+i*.5,g);cyl(.035,1.4,BA_HOLZD,0,.7,0,p).rotation.z=.25;box(.3,.1,.08,0x5a5a62,-.16,1.38,0,p)}
  tischL(g,-6.6,3,2,1.1,0x9a6a3a,0);R.kasten(-6.6,3,2.2,1.2);box(1.2,.02,.8,0xf2ead2,-6.6,1.02,3,g);const rol=cyl(.08,.9,0xf2ead2,-7.3,1.06,2.7,g);rol.rotation.z=Math.PI/2;
  const bl2=rroem(R,-6.6,4.35,Math.PI,2,{frau:1,toga:1});armSchwung(bl2,'ar',2.2,.25,.8);
  /* Esel mit Steinkarren */
  const ka=karren(g,'steine');ka.position.set(9.6,0,-.6);ka.rotation.y=-Math.PI/2;const es=eselM(g);es.position.set(9.6,0,3.4);es.rotation.y=-Math.PI/2;leben(es);R.kasten(9.6,1.1,2.2,7);
  /* Familie schaut zu, Kind zeigt nach oben */
  const ki=rroem(R,4.6,5.2,-2.8,5,{kind:1});ki.ar.rotation.x=-2.7;rroem(R,5.8,5.8,-2.9,0,{frau:1,stola:0xb8442e});
  /* Bäume, Büsche, Amphoren, Rand */
  pinie(...R.P(12.4,6.5),1);zypresse(...R.P(-13.2,6.5),1);zypresse(...R.P(-12.4,9),.9);busch(...R.P(13,1),1);busch(...R.P(-14,-3),1.1);
  amphore(-8.8,4.6,g);amphore(-9.3,5.1,g,.85);R.k(-9,4.8,.7);korb(7.2,1.8,0xa8a090,g);R.k(7.2,1.8,.4);
  baRand(R,70,11,15.4,(x,z)=>z<-6)}

/* ---------- 2. Wasserverteiler mit Brunnen ---------- */
function ortWasserverteiler(){const R=rahmen('Wasserverteiler mit Brunnen'),g=R.g;
  R.sch(0,-1,11.2,0xd8ccb0,.07);for(let i=0;i<40;i++){const a=nr()*6.283,q=1.5+nr()*8.5;R.i('box',Math.cos(a)*q,.1,Math.sin(a)*q-1,.8,.04,.6,i%2?0xc8bca0:0xe0d6be,a)}
  /* Verteilerhaus: Stein, Ziegeldach, Rundfenster, Tür an der Westseite; die Leitung mündet in die Ostwand */
  const h=grp(2,0,-6,g),W=6,D=5,HH=5.6;box(W,HH,D,0xd8cfbc,0,HH/2,0,h,true);box(W+.14,.35,D+.14,0xb8b0a0,0,.17,0,h);box(W+.1,.25,D+.1,0xc8bfac,0,HH-.12,0,h);ziegeldach(h,W,D,HH,.45,0xd8cfbc);
  [-1,1].forEach(s=>box(.45,HH,.12,0xe4dccb,s*2.6,HH/2,D/2+.04,h));const rf=cyl(.7,.1,0x3a3a40,0,4.3,D/2+.03,h);rf.rotation.x=Math.PI/2;const rr=new THREE.Mesh(new THREE.TorusGeometry(.72,.1,5,16),mat(0xe4dccb));rr.position.set(0,4.3,D/2+.06);h.add(rr);
  box(.1,2.1,1.1,0x6a4220,-W/2-.03,1.05,.6,h);box(.14,.2,1.4,0xc8bfac,-W/2-.05,2.2,.6,h);box(.08,.62,.62,0x3a2a1e,-W/2-.03,3.6,-1.2,h);
  R.kasten(2,-6,W+.3,D+.3);
  /* Becken vor dem Haus mit drei Wasserstrahlen aus der Wand */
  const bk=grp(2,0,-2.55,g);box(4.6,.8,1.4,0xc8bfac,0,.4,0,bk,true);box(4.2,.06,1.0,0x3f8ec8,0,.76,0,bk);R.kasten(2,-2.55,4.7,1.5);
  [-1.4,0,1.4].forEach((x,i)=>{const sp=cyl(.1,.5,0x8a8f96,x,1.7,-.7,bk);sp.rotation.x=Math.PI/2;const st=box(.1,.95,.1,BA_WASSERH,x,1.22,-.47,bk);bewegt(st,t=>{st.scale.x=.1*(1+Math.sin(t*11+i*2)*.3);st.scale.z=.1*(1+Math.cos(t*9+i)*.3)})});
  /* Schieber am Becken (Wasserwärter zieht ihn auf und zu) */
  const sb=box(.08,.7,.9,0x6a4a2a,2.35,1.0,0,bk);bewegt(sb,t=>{sb.position.y=1.0+Math.max(0,Math.sin(t*.7))*.45});
  const ww=rroem(R,5.3,-1.8,-Math.PI/2+.3,3,{bart:1,bartf:0x8a8a8a});armSchwung(ww,'ar',1.4,.25,.7,-1.5);
  /* drei Bleirohre gehen ab (halb im Boden), Schächte aus Stein */
  const rohr=(a,b)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),c=cyl(.15,L,0x8a8f96,(a[0]+b[0])/2,.07,(a[1]+b[1])/2,g);c.rotation.set(0,Math.atan2(-(b[1]-a[1]),b[0]-a[0]),Math.PI/2)};
  rohr([-.4,-2.3],[-4.3,.1]);rohr([4.5,-2.3],[8.3,-.9]);rohr([-.4,-2.9],[-7.6,-4.4]);
  [[8.6,-.9],[-7.9,-4.5]].forEach(p=>{box(.9,.5,.9,0xb8b0a0,p[0],.25,p[1],g,true);box(.7,.06,.7,0x8a8478,p[0],.52,p[1],g);R.k(p[0],p[1],.65)});
  /* öffentlicher Brunnen mit Löwenkopf, Wasser sprudelt ins Becken */
  const br=grp(-5.5,0,1.6,g);box(3.4,.9,2.2,0xc8bfac,0,.45,0,br,true);box(3.0,.06,1.8,0x3f8ec8,0,.82,0,br);box(3.6,.12,2.4,0xd8d0c0,0,.92,0,br);
  box(1.5,2.6,.5,0xd8d0c0,0,1.3,-1.2,br,true);box(1.8,.25,.6,0xc8bfac,0,2.7,-1.2,br);
  const lw=grp(0,1.85,-.9,br);sph(.42,0xc8963e,0,0,0,lw,1,1,.45);sph(.27,0xdcae5c,0,-.03,.1,lw,1,1,.7);[-1,1].forEach(s=>{sph(.05,0x2a1a10,s*.1,.08,.29,lw);sph(.08,0xc8963e,s*.2,.24,.06,lw)});sph(.07,0x5a3a22,0,-.03,.32,lw);cyl(.06,.08,0x2a2a2a,0,-.17,.33,lw).rotation.x=Math.PI/2;
  const jet=grp(0,1.66,-.55,br);[[0,0,.22,.0],[.3,-.12,.2,.5],[.55,-.42,.18,.9],[.68,-.78,.16,1.3]].forEach(q=>{const c=cyl(q[2]/2,.36,BA_WASSERH,0,q[1],q[0],jet);c.rotation.x=q[3]+.4});
  const spr=sph(.3,0xe8f6fc,0,.88,.3,br,1.4,.25,1.4);bewegt(jet,t=>{jet.scale.set(1+Math.sin(t*12)*.12,1,1+Math.sin(t*9)*.08);spr.scale.set(.42+Math.sin(t*7)*.08,.07,.42+Math.cos(t*8)*.08)});
  R.kasten(-5.5,1.4,3.7,2.9);
  /* Frau hält den Krug unter den Strahl, Kind trinkt, Hund */
  const fk=rroem(R,-5.3,3.45,Math.PI,6,{frau:1,tuch:0xe0a030});fk.ar.rotation.x=-1.2;fk.al.rotation.x=-1.2;baWz(fk,'krug');armSchwung(fk,'al',1.2,.1,1.3);
  const kd=rroem(R,-7.7,2.6,Math.PI/2+.4,2,{kind:1});kd.ar.rotation.x=-1.1;kd.kopf.rotation.x=.3;
  const hu=hundM(g);hu.position.set(-8.6,0,4.2);hu.rotation.y=-.5;leben(hu);R.k(-8.6,4.2,.6);
  /* Frau trägt den Krug auf dem Kopf nach Hause */
  baGeher(g,[[-9.4,-.2],[-8.9,4.6],[-5.4,6.1],[-1.8,5.0],[-1.5,.8],[-3.3,-1.3],[-7.6,-1.9]],.8,0,1,{frau:1,stola:0x6a8a3a},m=>{const a=amphore(0,0,m.kopf,.55);a.position.y=.42;m.al.rotation.x=-2.9});
  /* Mann mit Tragjoch und zwei Eimern */
  const jm=rroem(R,7.6,2.6,-2.4,7,{});const jo=grp(0,2.35,0,jm.g);box(2.2,.09,.09,0x8a5a32,0,0,0,jo);[-1,1].forEach(s=>{cyl(.012,.7,0x6a5a40,s*1.05,-.35,0,jo);cyl(.22,.36,0x8a5a32,s*1.05,-.86,0,jo);cyl(.18,.03,0x3f8ec8,s*1.05,-.68,0,jo)});jm.ar.rotation.x=-2.5;jm.al.rotation.x=-2.5;R.k(7.6,2.6,1.3);
  /* Blumenkübel am Zugang, Tränke für Tiere */
  [[-3.6,8.2],[3.6,8.2],[-3.6,3.4]].forEach(p=>{const k=grp(p[0],0,p[1],g);cyl(.6,.7,R_TON,0,.35,0,k,true);cyl(.5,.1,0x4a3220,0,.72,0,k);R.k(p[0],p[1],.7);for(let i=0;i<5;i++)R.i('blm',p[0]+Math.cos(i*1.3)*.3,.92,p[1]+Math.sin(i*1.3)*.3,.18,.14,.18,BLF[i%6])});
  trog(...R.P(-9.2,6.4),R.ry+.8,0x3f8ec8);
  /* Platane mit Bank, Amphoren, Krüge, Blumen */
  platane(...R.P(7.2,6.6),.85);bankW(...R.P(5.2,7.4),-.2+R.ry);
  [[-9.6,-3.2],[-9.1,-2.4]].forEach((p,i)=>amphore(p[0],p[1],g,.9-i*.15));R.k(-9.3,-2.8,.8);
  [[4.6,-.3],[5.2,.3]].forEach(p=>{const a=amphore(p[0],p[1],g,.55,0xb06a3a)});R.k(4.9,0,.55);
  baRand(R,50,9,11,(x,z)=>x>-2&&x<6&&z<-3)}

/* ---------- 3. Römerstraße mit Meilenstein ---------- */
function ortRoemerstrasse(){const R=rahmen('Römerstraße mit Meilenstein'),g=R.g;
  R.sch(0,-1.5,14.3,0xb8a87a,.07);
  /* Straße im Bau, Schichten von unten: Sand, große Steine, Kies, Pflaster; vorn sieht man den Querschnitt als Treppe */
  const Z=-3.5,Bt=5,X0=-11,LY=[[7.5,0,.4,0xe8cc84],[4,.4,.6,0x7e786c],[.5,1.0,.5,0xbab4a8],[-3,1.5,.4,0x6e6e76]];
  LY.forEach((q,i)=>{const w=q[0]-X0;box(w,q[2],i===3?Bt-.6:Bt,q[3],X0+w/2,q[1]+q[2]/2,Z,g,true)});
  box(3.6,.04,Bt+.4,0x6a5032,9.3,.09,Z,g);
  /* Oberflächen: Pflastersteine, Kies, große Steine, Sand */
  for(let x=X0+.5;x<-3.3;x+=.95)for(let k=0;k<5;k++){const z=Z-1.8+k*.9+(Math.round(x*2)%2)*.2;R.i('box',x+(k%2)*.3,1.93,z,.86,.08,.78,[0x8a8a90,0x9a9a9e,0x7a7a80,0xa09a92][(k+Math.round(x)+8)%4],(k*.37+x+20)%.3)}
  for(let i=0;i<80;i++)R.i('sph',-3+nr()*3.4,1.52,Z-2.3+nr()*4.6,.16+nr()*.1,.08,.14,[0xa8a298,0xc8c2b6,0x9a948a][i%3]);
  for(let x=.8;x<3.8;x+=.75)for(let k=0;k<6;k++)R.i('box',x+nr()*.15,1.04,Z-2.1+k*.82,.66,.22,.6,[0x8a847a,0x9a948a,0x6e685e][(k+Math.round(x*3))%3],nr());
  for(let i=0;i<5;i++)R.i('box',4.4+i*.65,.41,Z,.08,.03,4.6,0xd8bc78);
  /* Randsteine und Straßengraben am fertigen Teil */
  for(let x=X0+.5;x<-3;x+=1.05)[-1,1].forEach(s=>R.i('box',x,2.05,Z+s*(Bt/2-.18),.98,.34,.34,0xb8b2a6,0));
  R.kasten((X0+7.5)/2,Z,7.5-X0,Bt+.1);
  /* Haufen: Kies, Sand, Pflastersteine, große Steine */
  cone(1.5,1.4,0xbab4a8,3.6,.7,4,g);R.k(3.6,4,1.4);cone(1.6,1.3,0xe8cc84,10.2,.65,2.2,g);R.k(10.2,2.2,1.5);
  for(let i=0;i<11;i++)R.i('box',-6+(i%4)*.9,.2+Math.floor(i/4)*.36,3.45+(i%3)*.15,.85,.32,.75,[0x8a8a90,0x9a9a9e,0x7a7a80][i%3],i*.2);R.kasten(-4.65,3.6,3.8,1.4);
  for(let i=0;i<6;i++)R.i('sph',6.2+(i%3)*.8,.4+(i>2?.5:0),2.4+(i%2)*.4,.55,.45,.5,[0x7e786c,0x9a948a][i%2],i);R.k(7,2.6,1.4);
  /* Soldatinnen und Soldaten (Helm, Umhang, keine Waffen) */
  const s1=rroem(R,-3.6,.35,Math.PI,0,{soldat:1});armSchwung(s1,'ar',1.1,.35,1.6);armSchwung(s1,'al',1.1,.35,1.6);box(.7,.12,.6,0x8a8a90,0,-.88,.2,s1.ar);
  const sk=grp(0,1.5,0,g),s2=roemer(-2.3,-4.7,-Math.PI/2,2,{soldat:1,frau:1},sk);armSchwung(s2,'ar',1.3,.4,1.9,1);armSchwung(s2,'al',1.3,.4,1.9,1);
  const s3=roemer(-.7,-2.4,Math.PI*.8,1,{soldat:1},sk);
  const ram=grp(-.7,0,-2.4,sk),rp=grp(0,0,0,ram);ram.rotation.y=Math.PI*.8;cyl(.06,2.4,0x8a5a32,0,1.5,.62,rp);cyl(.28,.4,0x6a4a2a,0,.2,.62,rp);box(.7,.06,.06,0x8a5a32,0,2.1,.62,rp);
  bewegt(rp,t=>{const u=Math.abs(Math.sin(t*2.2));rp.position.y=u*.6;s3.ar.rotation.x=-(1.0-u*.25);s3.al.rotation.x=-(1.0-u*.25)});
  const s4=rroem(R,8.4,.6,Math.PI+.3,3,{soldat:1,frau:1});baWz(s4,'spaten');armSchwung(s4,'ar',.6,.35,2);s4.al.rotation.x=-.6;
  /* Träger mit Korb voll Kies auf der Schulter */
  baGeher(g,[[2.0,2.5],[.2,.5],[-1.6,.6],[.6,2.9]],.7,0,5,{soldat:1},m=>{const k=korb(0,0,0xbab4a8,m.kopf);k.position.set(.45,.25,0);m.ar.rotation.x=-2.8});
  /* Vermesserin mit Groma, Helfer mit Messlatte am anderen Ende */
  const gr=grp(10.4,0,-3.9,g);cyl(.05,2.6,0x6a4a2a,0,1.3,0,gr,true);const kr=grp(0,2.55,0,gr);[0,1].forEach(i=>box(1.6,.06,.06,0x6a4a2a,0,0,0,kr).rotation.y=i*Math.PI/2);
  const lote=[[.8,0],[-.8,0],[0,.8],[0,-.8]].map(p=>{const l=grp(p[0],0,p[1],kr);cyl(.01,1.1,0x3a3a3a,0,-.55,0,l);cone(.07,.18,0x5a5a62,0,-1.15,0,l).rotation.x=Math.PI;return l});
  bewegt(kr,t=>{lote.forEach((l,i)=>{l.rotation.x=Math.sin(t*1.3+i)*.08;l.rotation.z=Math.cos(t*1.1+i)*.08})});R.k(10.4,-3.9,.35);
  const vm1=rroem(R,10.6,-2.2,-Math.PI/2-.2,4,{frau:1,toga:1});vm1.kopf.rotation.y=.2;vm1.ar.rotation.x=-1.4;
  const lt=rroem(R,-11.6,.6,Math.PI/2,6,{});const la=grp(0,-.8,0,lt.al);[0,1,2,3,4].forEach(i=>cyl(.05,.5,i%2?0xf2ece0:0xb8302a,0,1.6-i*.5,.15,la));lt.al.rotation.x=-.2;armSchwung(lt,'ar',2.4,.3,1.4);
  /* Meilenstein: Säule auf Sockel, Rillen statt Schrift */
  const mi=grp(-8.8,0,1.2,g);box(1.3,.45,1.3,0xbab29e,0,.22,0,mi,true);cyl(.45,2.4,0xd8d0c0,0,1.65,0,mi,true);for(let i=0;i<4;i++)cyl(.465,.05,0x9a948a,0,1.5+i*.32,0,mi);cyl(.52,.18,0xc8c0b0,0,2.92,0,mi);R.k(-8.8,1.2,.8);
  /* Ochsenkarren mit Steinen, Fuhrfrau */
  const ok=grp(-8.6,0,5.8,g);karren(ok,'steine');const ox=baOchseM(ok);ox.position.set(3.7,0,0);leben(ox);R.kasten(-6.8,5.8,7.2,2);
  const tr=rroem(R,-5,7.6,Math.PI/2+.5,7,{tuch:0xe0a030,frau:1});armSchwung(tr,'ar',.4,.3,.9);
  /* Lager hinter der Straße: Zelt, Gestell mit Helmen und Schilden, Bank mit Brot, Wasser */
  zeltK(...R.P(-5,-10),R.ry,0xa88a5a);
  const ge=grp(4.6,0,-9.2,g);box(3,.1,.5,0x8a5a32,0,1.6,0,ge);[-1.4,1.4].forEach(x=>box(.1,1.6,.1,0x6a4220,x,.8,0,ge));[-.9,.9].forEach(x=>{const sh=box(.9,1.3,.12,0xb8302a,x,.75,.3,ge);sh.rotation.x=-.2;sph(.14,R_GOLD,x,.78,.4,ge)});[-.4,.4].forEach(x=>sph(.3,0xb89a5a,x,1.85,0,ge,1,.72,1));R.kasten(4.6,-9,3.2,1);
  amphore(7.2,-8.8,g);amphore(7.8,-9.4,g,.85);R.k(7.5,-9.1,.8);bankW(...R.P(.4,-9.4),R.ry);korb(1.6,-9.1,0xd8a85a,g);
  fass(-1.6,-9.6,0x8a5a32,g);R.k(-1.6,-9.6,.5);sack(...R.P(-2.6,-10.6),0xd8c090,.8);
  /* Rand: Gras, Blumen, Steinchen; Zypressen, Büsche */
  zypresse(...R.P(12.4,5),1);zypresse(...R.P(-12.9,-4.4),.9);busch(...R.P(-10.6,9),1);busch(...R.P(9.4,9.4),.9);busch(...R.P(11.6,-7.6),1);
  for(let i=0;i<26;i++){const x=-9+nr()*18,z=8+nr()*4;if(Math.abs(x)<3)continue;gras(...R.P(x,z),.5+nr()*.3)}
  baRand(R,70,10,14,(x,z)=>z<-1&&z>-7)}

/* ---------- 4. Steinbruch mit Hebekran ---------- */
function ortSteinbruch(){const R=rahmen('Steinbruch mit Hebekran'),g=R.g;
  R.sch(0,-3,13.4,0xd8ccb0,.07);R.sch(-1,-6,9,0xcfc2a4,.09);
  /* Felswand mit Stufen (Abbaukanten), Rillen, grüner Rand oben */
  const wand=(x,z,w,h,d,rot,col)=>{const p=grp(x,0,z,g);p.rotation.y=rot;box(w,h,d,col||BA_FELS,0,h/2,0,p,true);box(w+.3,.35,d+.3,0x7aa050,0,h+.17,0,p);
    for(let y=1.4;y<h-.3;y+=1.5)box(w+.02,.07,d+.02,0xa89878,0,y,0,p);for(let x2=-w/2+1.2;x2<w/2-.5;x2+=1.6+((x2*7)%1)*.6)box(.07,Math.min(1.5,h-.2),d+.02,0xa89878,x2,h-.8,0,p);
    for(let i=0;i<Math.round(w/1.6);i++)R.i('sph',...(()=>{const c=Math.cos(rot),s=Math.sin(rot),lx=-w/2+.8+i*1.6;return[x+lx*c+(-d/2+.5)*s,h+.55,z-lx*s+(-d/2+.5)*c]})(),.8+nr()*.4,.55,.7,[0x4a8a3a,0x5a9a44,0x3f7a36][i%3]);
    R.kasten(x,z,w,d,rot)};
  wand(0,-12.8,13,9,4,0);wand(-10,-8.6,8,7.5,4,.62,0xcabb98);wand(10,-8.6,8,7.5,4,-.62,0xcabb98);
  wand(-.5,-9.7,9,4.5,2.2,0,0xdacca8);
  const fb=(x,y,z,r,sx,sy,sz,c)=>{sph(r,c||0xc8b894,x,y,z,g,sx,sy,sz).castShadow=true};
  fb(-3,9.1,-13.6,2.2,1.5,.45,.9);fb(3.8,9.05,-12.9,1.8,1.3,.4,1,0xbcae8a);fb(-10.4,7.5,-9.8,1.8,1.2,.45,1);fb(10.4,7.5,-9.8,1.8,1.2,.45,1,0xbcae8a);fb(.5,4.6,-9.4,1.2,1.6,.3,.8,0xc8b894);
  [[-14.2,-3.4,2.1],[14.2,-3.4,2.1],[-12.8,-6.6,1.6],[12.8,-6.6,1.6]].forEach((q,i)=>{fb(q[0],q[2]*.45,q[1],q[2],1.1,.85,1,i%2?0xbcae8a:0xc8b894);R.k(q[0],q[1],q[2]*1.05);R.i('sph',q[0],q[2]*.85,q[1],q[2]*.7,q[2]*.25,q[2]*.6,0x6a9a44)});
  for(let i=0;i<50;i++){const sd=i%2?1:-1,x=sd*(5+nr()*7),z=-5.5-nr()*3.2;if(Math.abs(x+5.6)<1.2&&z>-5.4)continue;R.i('sph',x,.15,z,.25+nr()*.35,.2+nr()*.15,.25+nr()*.3,[0xcabb98,0xb8a888,0xdacca8][i%3],i)}
  /* vorn: Stapel fertiger Quader, Holzschlitten mit Block, Trog, Gras */
  [[5.6,9.6,0],[-6.2,9.8,.2]].forEach(q=>{const p=grp(q[0],0,q[1],g);p.rotation.y=q[2];for(let i=0;i<6;i++){const l=i<3?0:(i<5?1:2),k=i<3?i:(i<5?i-3:0);box(1.3,.8,.9,[0xdacca8,0xcabb98,0xd2c4a2][i%3],(k-(l===0?1:(l===1?.5:0)))*1.36,.4+l*.82,0,p,true)}R.kasten(q[0],q[1],4.2,1,q[2])});
  const sl=grp(-9.6,0,7.6,g);sl.rotation.y=.4;[-.5,.5].forEach(z=>{box(2.6,.16,.16,0x8a5a32,0,.1,z,sl);const k=box(.4,.16,.16,0x8a5a32,1.35,.22,z,sl);k.rotation.z=.6});for(let i=0;i<3;i++)box(.14,.1,1.2,0x6a4220,-.9+i*.9,.22,0,sl);box(1.4,.9,.9,0xdacca8,0,.72,0,sl,true);R.kasten(-9.6,7.6,2.8,1.4,.4);
  trog(...R.P(-12.4,3.6),Math.PI/2+R.ry,0x3f8ec8);
  for(let i=0;i<30;i++){const x=-11+nr()*22,z=6+nr()*8;if(Math.abs(x)<3||Math.hypot(x,z)>15)continue;if(i%3)gras(...R.P(x,z),.4+nr()*.4);else blumeI(...R.P(x,z))}
  /* Block wird mit Keilen herausgelöst */
  box(4.4,2,1.6,0xdacca8,-1,1,-7.8,g,true);box(4.45,.06,1.65,0x8a7a5a,-1,2.02,-7.8,g);box(.06,2,1.65,0x8a7a5a,.2,1,-7.8,g);R.kasten(-1,-7.8,4.4,1.6);
  for(let i=0;i<4;i++)box(.12,.3,.2,0x6a4a2a,-2.6+i*.55,2.15,-7.05,g);
  const kh=rroem(R,-1.6,-5.9,Math.PI,1,{});baWz(kh,'schlaegel');armSchwung(kh,'ar',1.9,.55,4);kh.al.rotation.x=-1.1;
  /* Arbeiterin mit Spitzhacke an der Seitenwand */
  const ph=rroem(R,-5.6,-4.6,-2.2,4,{frau:1,tuch:0xe8dcc0});baWz(ph,'hacke');armSchwung(ph,'ar',1.9,.7,3);ph.al.rotation.x=-1.6;
  /* Hebekran: Schrägbeine, Rolle, Winde mit Speichen; Block hebt sich */
  const cx=6,cz=-4.6;[-1,1].forEach(sg=>baStab(g,[cx+sg*1.3,0,-2.2],[cx,7.6,cz],.15,BA_HOLZD));baStab(g,[cx,7.6,cz],[cx,0,1.6],.03,BA_SEIL);box(.3,.6,.3,0x6a4a2a,cx,.3,1.6,g);
  rad(g,cx,7.35,cz,.34,0x6a4220).rotation.y=Math.PI/2;
  const wg=grp(cx,1.1,-2.55,g);cyl(.2,2.3,0x8a5a32,0,0,0,wg).rotation.z=Math.PI/2;for(let i=0;i<2;i++){const sp=box(.08,1.9,.08,0x6a4220,(i-.5)*1.1,0,0,wg);sp.rotation.x=i*Math.PI/2}
  baStab(g,[cx,1.28,-2.6],[cx,7.2,cz+.05],.025,BA_SEIL);
  const bl=grp(cx,.5,cz,g),seil=cyl(.03,1,BA_SEIL,0,1,0,bl);box(1.2,.8,.9,0xa8987a,0,0,0,bl);box(.14,.35,.14,0x5a5a62,0,.55,0,bl);[-.35,.35].forEach(x=>box(.06,.84,.94,0x5a4a32,x,0,0,bl));
  bewegt(bl,t=>{const u=(t*.1)%1,h=u<.4?u/.4:(u<.55?1:(u<.95?1-(u-.55)/.4:0)),y=.5+(1-Math.cos(Math.PI*h))/2*3.6;bl.position.y=y;const len=Math.max(.2,7.1-y-.4);seil.scale.y=len;seil.position.y=.4+len/2;wg.rotation.x=y*1.8});
  R.k(cx-1.3,-2.2,.35);R.k(cx+1.3,-2.2,.35);R.k(cx,1.6,.35);R.k(cx,cz,.9);
  const wi=rroem(R,cx,-1.1,Math.PI,2,{});armSchwung(wi,'ar',1.3,.45,1.6);armSchwung(wi,'al',1.3,.45,1.6,Math.PI);
  const fu=rroem(R,cx+2.5,cz-.6,-Math.PI/2-.3,6,{frau:1,tuch:0x3a6aa8});fu.ar.rotation.x=-1.2;armSchwung(fu,'al',1.0,.2,1.2);baStab(g,[cx+2.1,1.5,cz-.3],[cx+.4,1.0,cz],.02,BA_SEIL);
  /* Steinmetzin sitzt und behaut einen Block */
  box(.6,.55,.6,0xcabb98,-9.2,.27,-1.4,g,true);const sm=roemer(-9.2,-1.4,Math.PI/2+.2,3,{sitzt:1,y:.55,bart:1,bartf:0x2a1d14},g);R.k(-9.2,-1.4,.7);
  box(1.3,1,1,0xdacca8,-7.8,.5,-1.2,g,true);R.k(-7.8,-1.2,.9);baWz(sm,'schlaegel');armSchwung(sm,'ar',1.6,.5,3.4);baWz(sm,'kelle','al');sm.al.rotation.x=-1.2;
  /* geschnittene Blöcke, einer auf Holzrollen */
  [[2.2,1.6,0],[3.6,3.6,.3],[1.2,4.6,-.2],[-3.6,1.4,.5],[-4.4,-.8,.1]].forEach((q,i)=>{const p=grp(q[0],0,q[1],g);p.rotation.y=q[2];box(1.4,.9,1,i%2?0xdacca8:0xcabb98,0,i===1?.75:.45,0,p,true);if(i===1)[-.45,.45].forEach(x=>{const r=cyl(.15,1.3,0x8a5a32,x,.15,0,p);r.rotation.x=Math.PI/2});R.kasten(q[0],q[1],1.5,1.1,q[2])});
  for(let i=0;i<60;i++){const a=nr()*6.283,q=2+nr()*12;const x=Math.cos(a)*q,z=Math.sin(a)*q;if(z<-6&&Math.abs(x)<12)continue;if(Math.abs(x)<2.6&&z>6)continue;R.i('sph',x,.08,z,.18+nr()*.15,.1,.15,[0xcabb98,0xb8a888,0xdacca8][i%3],i)}
  /* Eselkarren mit Blöcken, Fuhrfrau */
  const ek=grp(-6.4,0,4.4,g);ek.rotation.y=Math.PI;karren(ek,'steine');const es=eselM(ek);es.position.set(3.6,0,0);leben(es);R.kasten(-8.2,4.4,7,2);
  const fw=rroem(R,-10.6,5.9,Math.PI/2,5,{frau:1,stola:0xc86a3a});fw.al.rotation.x=-.8;
  /* Werkzeug-Unterstand mit Tisch, Krug */
  const us=grp(9.6,0,4.2,g);[[-1.5,-1.1],[1.5,-1.1],[-1.5,1.1],[1.5,1.1]].forEach(p=>{cyl(.1,2.5,0x6a4220,p[0],1.25,p[1],us,true);R.k(9.6+p[0],4.2+p[1],.25)});const dk=box(3.6,.14,2.8,0xb8502e,0,2.55,0,us,true);dk.rotation.x=.15;
  box(2.4,.1,1,0x9a6a3a,0,.95,-.4,us);[[-1,-.8],[1,-.8]].forEach(p=>box(.1,.95,.1,0x6a4220,p[0],.47,p[1],us));R.kasten(9.6,3.8,2.6,1.2);
  for(let i=0;i<4;i++){const w=grp(-.9+i*.6,1.02,-.4,us);box(.08,.06,.5,BA_HOLZD,0,0,0,w);box(.2,.16,.14,0x5a5a62,0,.04,.28,w)}amphore(.9,.6,us,.7);
  zypresse(...R.P(13.2,3.4),1);busch(...R.P(-13.6,1.4),1.1);busch(...R.P(12.6,-6),1);pinie(...R.P(-12.6,8.4),.9);
  baRand(R,40,11,15.6,(x,z)=>z<-5)}

/* ---------- 5. Ziegelei ---------- */
function ortZiegelei(){const R=rahmen('Ziegelei'),g=R.g;
  R.sch(0,-2,10.4,0xc8a87a,.07);
  /* Brennofen aus Ziegeln mit Kuppel, Feuerloch mit Flammen, Rauch */
  const of=grp(-4.6,0,-7,g);box(4.4,3,4,0xa8482a,0,1.5,0,of,true);for(let y=.4;y<3;y+=.45)box(4.42,.05,4.02,0x8a3a22,0,y,0,of);
  const ku=sph(2.1,0xb8502e,0,3,0,of,1,.62,.95);ku.castShadow=true;box(.8,.5,.8,0x8a3a22,0,4.35,0,of);
  box(1.4,1.2,.1,0x1a1210,0,.7,2.02,of);const bo=new THREE.Mesh(new THREE.TorusGeometry(.75,.14,5,12,Math.PI),mat(0x8a3a22));bo.position.set(0,1.25,2.03);of.add(bo);
  baFlamme(of,0,.15,1.8,.75);rauch(of,0,4.55,0);rauch(of,.3,4.6,-.2);R.kasten(-4.6,-7,4.5,4.2);
  holzstapel(...R.P(-9.4,-4.4),.4+R.ry);
  const hz=rroem(R,-4.6,-3.7,Math.PI,1,{});armSchwung(hz,'ar',1.2,.4,1.5);armSchwung(hz,'al',1.2,.4,1.5);cyl(.12,1.2,0x8a5a32,0,1.75,.85,hz.g).rotation.z=Math.PI/2;
  /* fertig gebrannte Ziegel in Stapeln */
  for(let s=0;s<3;s++)for(let l=0;l<6;l++)for(let k=0;k<2;k++)R.i('box',1+s*1.5,.12+l*.2,-9+k*.7,1.3,.18,.62,[BA_GEBR,0xa8482a,0xc0583a][(l+k+s)%3],(l%2)*.04);R.kasten(2.5,-8.65,4.6,1.6);
  /* Lehmgrube mit Wall, nasser Lehm, Gräberin */
  const lg=grp(7.2,0,-4.2,g);const wl=new THREE.Mesh(new THREE.TorusGeometry(2.4,.45,6,20),mat(0x9a6a3a));wl.rotation.x=Math.PI/2;wl.position.y=.15;wl.scale.z=.7;lg.add(wl);cyl(2.2,.06,0x7a4a2a,0,.06,0,lg);sph(.7,BA_LEHM,.5,.05,-.4,lg,1.2,.4,1);sph(.5,BA_LEHM,-.8,.05,.6,lg,1,.35,1);R.k(7.2,-4.2,2.7);
  const gb=rroem(R,7.2,-1.2,Math.PI,3,{});baWz(gb,'spaten');armSchwung(gb,'ar',.7,.4,2.2);gb.al.rotation.x=-.7;
  korb(5,-1.4,BA_LEHM,g);R.k(5,-1.4,.4);
  /* Formtisch: Holzformen, Lehmklumpen; Figur stempelt Ziegel */
  tischL(g,6.6,2.8,2.6,1.2,0x9a6a3a,0);R.kasten(6.6,2.8,2.7,1.3);
  [[5.9,2.8],[7.3,2.8]].forEach(p=>{[-1,1].forEach(s=>{box(.9,.12,.06,0x6a4220,p[0],1.07,p[1]+s*.32,g);box(.06,.12,.7,0x6a4220,p[0]+s*.45,1.07,p[1],g)});box(.84,.08,.6,BA_ROH,p[0],1.04,p[1],g)});
  sph(.3,BA_LEHM,5.4,1.15,2.4,g,1.3,.6,1);sph(.24,BA_LEHM,7.9,1.12,2.5,g,1.2,.6,1);
  const st=rroem(R,6.6,4.1,Math.PI,6,{frau:1,schuerze:1});baWz(st,'stempel');armSchwung(st,'ar',1.05,.3,2.6);st.al.rotation.x=-1.0;
  /* Trockenfeld: Reihen frischer Ziegel auf dem Boden */
  for(let r=0;r<6;r++)for(let c=0;c<6;c++)R.i('box',-9.4+c*.95,.08,.1+r*.85,.82,.12,.58,[BA_ROH,0xd0aa7a,0xbe9868][(r+c)%3],0);R.kasten(-7.05,2.25,5.8,5.3);
  /* Trockenschuppen mit Dachziegeln in Regalen */
  const sc=grp(8,0,7.2,g);sc.rotation.y=-.5;[[-1.5,-1],[1.5,-1],[-1.5,1],[1.5,1]].forEach(p=>cyl(.1,2.6,0x6a4220,p[0],1.3,p[1],sc,true));const sd=box(3.7,.12,2.7,0xb8502e,0,2.65,0,sc,true);sd.rotation.x=.12;
  [.5,1.2,1.9].forEach(y=>{box(3,.07,.9,0x9a6a3a,0,y,-.5,sc);for(let i=0;i<5;i++){box(.48,.05,.62,BA_ROH,-1.2+i*.6,y+.07,-.5,sc);[-1,1].forEach(s=>box(.05,.08,.62,BA_ROH,-1.2+i*.6+s*.22,y+.11,-.5,sc))}});
  R.kasten(8,7.2,3.3,2.4,-.5);
  const zw=rroem(R,5.9,6.5,-2.2,4,{frau:1,tuch:0xb8442e});armSchwung(zw,'ar',1.4,.3,1.2);armSchwung(zw,'al',1.4,.3,1.2);
  /* Träger bringt frische Ziegel zum Trockenfeld */
  baGeher(g,[[4.6,1.0],[.8,-1.8],[-3.6,-1.4],[-3.8,.4],[.6,.6],[4.4,2.0]],.85,0,7,{},m=>{const b=grp(0,-.85,.35,m.ar);for(let i=0;i<3;i++)box(.8,.12,.55,BA_ROH,0,i*.13,0,b);m.ar.rotation.x=-1.3;m.al.rotation.x=-1.3});
  /* Aufseherin prüft die Ziegel */
  const au=rroem(R,-3.4,4.8,-2.5,0,{frau:1,stola:0x3a6aa8});au.ar.rotation.x=-.9;au.kopf.rotation.x=.25;
  /* vorn: gebrannte Dachziegel auf Paletten, Hohlziegel, Bank, Gras */
  [[-6.4,8.2],[-4.2,9.4]].forEach((q,j)=>{const p=grp(q[0],0,q[1],g);p.rotation.y=.3*j;box(1.6,.14,1.2,0x8a5a32,0,.07,0,p);for(let i=0;i<7;i++){box(1.0,.08,.75,BA_GEBR,0,.2+i*.12,0,p);[-1,1].forEach(s=>box(.06,.1,.75,0xa8482a,s*.47,.25+i*.12,0,p))}R.kasten(q[0],q[1],1.7,1.3,.3*j)});
  const hz2=grp(4.6,0,9.6,g);hz2.rotation.y=-.4;for(let i=0;i<5;i++)for(let l=0;l<2;l++){const c=cyl(.22,1.1,l?BA_ROH:BA_GEBR,-1+i*.5,.22+l*.4,0,hz2);c.rotation.x=Math.PI/2;c.scale.z=.12}R.kasten(4.6,9.6,2.8,1.3,-.4);
  bankW(...R.P(-8.4,5.6),R.ry+Math.PI/2+.2);
  for(let i=0;i<30;i++){const x=-11+nr()*22,z=5+nr()*7;if(Math.abs(x)<3||Math.hypot(x,z)>11.6)continue;if(i%3)gras(...R.P(x,z),.4+nr()*.4);else blumeI(...R.P(x,z))}
  /* Wassertrog, Körbe, Amphoren, Rand */
  trog(...R.P(10,-.4),Math.PI/2+R.ry,0x8a6a40);amphore(-1.4,-5.4,g);amphore(-.8,-5.8,g,.8);R.k(-1.1,-5.6,.6);korb(-1.8,4.6,BA_LEHM,g);R.k(-1.8,4.6,.4);
  zypresse(...R.P(-11.4,3.6),.9);busch(...R.P(-11.4,-1.6),1);busch(...R.P(11.3,3),.9);
  baRand(R,40,9.5,12,(x,z)=>z<-5)}

/* ---------- 6. Rasthof mit Pferdewechsel ---------- */
/* vierrädriger Reisewagen mit Plane (schaut nach +x) */
function baReisewagen(par){const g=grp(0,0,0,par);box(3.6,1.0,1.8,0x8a4a2a,0,1.55,0,g,true);box(3.62,.12,1.82,R_GOLD,0,2.0,0,g);[-1,1].forEach(s=>box(1.2,.6,.05,0xa8603a,-.5,1.55,s*.92,g));
  const pl=cyl(.92,3.0,0xe8dcc0,-.2,2.05,0,g,true);pl.rotation.z=Math.PI/2;[-1.4,0,1.4].forEach(x=>{const r=new THREE.Mesh(new THREE.TorusGeometry(.93,.05,4,12,Math.PI),mat(0x8a5a32));r.position.set(x-.2,2.05,0);r.rotation.y=Math.PI/2;g.add(r)});
  box(.6,.12,1.6,0x6a4220,1.7,2.15,0,g);box(.1,.6,1.6,0x6a4220,1.98,1.9,0,g);[[-1.25,.72],[1.2,.62]].forEach(q=>[-1,1].forEach(s=>rad(g,q[0],q[1],s*1.0,q[1])));
  [-1.25,1.2].forEach(x=>{const a=cyl(.06,2.1,0x5a3a22,x,.7,0,g);a.rotation.x=Math.PI/2});box(2.6,.09,.09,0x6a4220,3.0,.85,0,g);box(.09,.09,1.3,0x6a4220,4.1,.9,0,g);
  kiste(-1.9,0,0x8a5a32,g).position.set(-2.0,1.05,0);return g}
function ortRasthof(){const R=rahmen('Rasthof mit Pferdewechsel'),g=R.g;
  R.sch(0,-2.5,12.2,0xcdb894,.07);for(let i=0;i<50;i++){const a=nr()*6.283,q=nr()*10;R.i('sph',Math.cos(a)*q,.08,Math.sin(a)*q,.2,.06,.18,i%2?0xb8a47a:0xd8c8a0,i)}
  /* Gasthaus (Mansio): zwei Stockwerke, Säulenhalle davor */
  roemHaus(g,0,-9.2,14,5,6.2,{wand:R_OCKER});const hs=grp(0,0,-9.2,g);for(let i=0;i<5;i++){const x=-6+i*3;if(Math.abs(x)<1)continue;box(.8,.9,.08,0x3a2a1e,x,1.9,2.53,hs);box(1,.1,.12,0xf2ece0,x,1.4,2.55,hs)}box(14.1,.18,5.1,0xd8c8a4,0,3.2,0,hs);
  for(let i=0;i<4;i++){const b=box(.12,.9,.06,0x6a4220,-5.4+i*.5,4.3,2.6,hs)}R.kasten(0,-9.2,14.2,5.2);
  saeulenreihe(g,-6,-4.3,6,-4.3,6,3.4,.24,0xf2ece0);const pd=box(14,.15,2.6,R_ZIEGEL,0,3.85,-5.3,g,true);pd.rotation.x=-.18;for(let i=0;i<6;i++)R.k(-6+i*2.4,-4.3,.42);
  /* Wirtin in der Tür winkt, Gast isst unter der Halle */
  const wt=rroem(R,0,-5.6,0,6,{frau:1,schuerze:1,tuch:0xf2ece0});armSchwung(wt,'ar',2.6,.4,3.2);
  tischL(g,-4.2,-5.6,1.6,.9,0x9a6a3a,0);R.kasten(-4.2,-5.6,1.7,1);hocker(g,-4.2,-4.6,.62);const ga=roemer(-4.2,-4.6,Math.PI,2,{sitzt:1,y:.62,toga:1},g);R.k(-4.2,-4.6,.5);armSchwung(ga,'ar',1.3,.25,1.5);
  [[-4.6,-5.5],[-3.8,-5.7]].forEach(p=>cyl(.2,.1,0xc0703a,p[0],1.07,p[1],g));amphore(-3.6,-5.4,g,.4).position.y=1.0;
  /* Stall mit zwei Pferden, Heuraufe, Stroh */
  const sl=grp(-10,0,-1.2,g);sl.rotation.y=Math.PI/2;box(8,3,.2,0x9a6a3a,0,1.5,-1.75,sl,true);[-1,1].forEach(s=>box(.2,3,3.5,0x9a6a3a,s*4,1.5,0,sl,true));box(.12,1.4,2.6,0x8a5a32,0,.7,-.3,sl);
  [-3.9,0,3.9].forEach(x=>cyl(.12,3,0x6a4220,x,1.5,1.7,sl,true));const sd=box(8.6,.14,4.2,R_ZIEGEL,0,3.2,0,sl,true);sd.rotation.x=.16;
  box(7.6,.6,.4,0x8a5a32,0,1.6,-1.45,sl);for(let i=0;i<6;i++)sph(.35,0xe0c050,-3+i*1.2,1.95,-1.45,sl,1.4,.5,.8);
  [-2,2].forEach((x,i)=>{const p=pferdM(sl,i?0x6a4a32:0xe8e0d0,i?0x2a1d14:0xd8c8b0);p.position.set(x,0,0);p.rotation.y=-Math.PI/2;leben(p)});
  for(let i=0;i<24;i++)R.i('box',-10+(nr()-.5)*3,.05,-1.2+(nr()-.5)*7.6,.5,.03,.18,0xe0c050,nr()*3);R.kasten(-10,-1.2,3.8,8.4);
  trog(...R.P(-7.4,4.4),R.ry,0x3f8ec8);
  /* Reisewagen, ein Pferd ist schon angespannt, ein Knecht bürstet es */
  const wg=grp(3.4,0,2.4,g);baReisewagen(wg);const p1=pferdM(wg,0x8a5a3a,0x2a1d14);p1.position.set(5.3,0,.62);leben(p1);R.kasten(4.4,2.4,8.6,2.4);
  const kn=rroem(R,8.6,4.4,Math.PI-.2,3,{});armSchwung(kn,'ar',1.4,.35,3);box(.3,.12,.16,0x6a4220,0,-.85,.15,kn.ar);
  /* Pferdeknecht führt das zweite Pferd im Hof im Kreis */
  const lf=grp(0,0,0,g),p2=pferdM(lf,0xf2ece0,0xd8c8b0);leben(p2);const fh=roemer(1.6,1.0,Math.PI/2,5,{frau:1,tuch:0x6a8a3a},lf);fh.ar.rotation.x=-.7;baStab(lf,[1.75,1.55,.7],[1.9,1.95,.18],.02,0x5a3a22);
  const LB=bahn((()=>{const q=[];for(let i=0;i<24;i++){const a=-i/24*6.283;q.push([-3.6+Math.cos(a)*2.4,2.4+Math.sin(a)*1.6])}return q})());
  bewegt(lf,t=>{const p=LB.at(t*.7);lf.position.x=p[0];lf.position.z=p[1];lf.rotation.y=Math.atan2(-p[3],p[2]);const q=Math.sin(t*2.6)*.55;fh.bl.rotation.x=q;fh.br.rotation.x=-q});
  /* Brunnen, Reisende mit Gepäck, Kind auf der Truhe */
  brunnenM(g,10.2,-3,.9);R.k(10.2,-3,1.3);
  const rm=rroem(R,-6.4,7.6,2.6,0,{toga:1});rm.ar.rotation.x=-.4;const rw=rroem(R,-7.8,6.6,2.2,1,{frau:1,stola:R_PURPUR});armSchwung(rw,'al',2.4,.3,2.2);
  const tru=grp(-5.2,0,6.3,g);box(1.2,.7,.7,0x7a4a2a,0,.35,0,tru,true);box(1.24,.08,.74,R_BRONZE,0,.6,0,tru);roemer(-5.2,6.3,.3,4,{kind:1,sitzt:1,y:.7},g);R.kasten(-5.2,6.3,1.3,.8);
  sack(...R.P(-8.6,8.2),0xd8c090,.8);kiste(-7,8.6,0x8a5a32,g);R.k(-7,8.6,.6);
  /* Heukarren und Heuballen */
  const hk=grp(-9.4,0,10,g);hk.rotation.y=.6;karren(hk,'heu');R.kasten(-9.4,10,4.4,2,.6);
  [[6.2,11.4,.2],[7.6,11.0,-.3],[6.9,11.3,0,1]].forEach(q=>{const b=box(1.7,1,1,0xe0c050,q[0],q[3]?1.5:.5,q[1],g,true);b.rotation.y=q[2];box(1.72,1.02,.1,0x8a6a2a,q[0],q[3]?1.5:.5,q[1],g).rotation.y=q[2]});R.kasten(6.9,11.2,3.4,1.4);
  for(let i=0;i<30;i++){const x=-11+nr()*22,z=6+nr()*7;if(Math.abs(x)<3||Math.hypot(x,z)>13.6)continue;if(i%3)gras(...R.P(x,z),.4+nr()*.4);else blumeI(...R.P(x,z))}
  /* Hühner und Hund im Hof */
  [[7.4,7.6,1],[8.6,8.4,0],[9.4,7.2,0]].forEach((q,i)=>{const h=(q[2]?hahnM:henneM)(g);h.position.set(q[0],0,q[1]);h.rotation.y=i*1.7;leben(h)});
  const hu=hundM(g);hu.position.set(6.6,0,-5.6);hu.rotation.y=2.6;leben(hu);R.k(6.6,-5.6,.6);
  /* Bäume, Büsche, Rand */
  platane(...R.P(11.4,5.6),.85);zypresse(...R.P(-12.6,3.6),.95);zypresse(...R.P(8.4,-11.4),.9);zypresse(...R.P(-8.4,-11.6),.9);busch(...R.P(12.6,-.4),1);
  baRand(R,50,11.5,14.2,(x,z)=>z<-7)}

/* ---------- Sammelfunktion ---------- */
function etappeBauen(){
  baLeitung();
  [ortAquaedukt,ortWasserverteiler,ortRoemerstrasse,ortSteinbruch,ortZiegelei,ortRasthof].forEach(f=>{try{f()}catch(e){console.error('Fehler in etappeBauen/'+f.name+':',e)}})}
/* ---------- Teil 60-land.js ---------- */
/* ==================== Gebiet „Land und Grenze“ (Westen und Norden): Gutshof, Weinberg, Legionslager, Limes mit Wachturm und Palisade, Handelstor, Kräutergarten. Kürzel la ==================== */
const LA_KIES=0xcdbf9c,LA_ERDE=0xb8a878,LA_ACKER=0x7a5a3a,LA_FURCHE=0x5e4228,LA_KORN=0xe2c25a,LA_HALM=0xc8a848,LA_STROH=0xd8b860,LA_HOLZ=0x9a6a3a,LA_HOLZD=0x5a3a22,LA_PFAHL=0x8a6440,LA_MAUER=0xc8bfae;
/* vierseitige Pyramide (Turmdächer) */
const LA_PYR=new THREE.ConeGeometry(1,1,4);
function laPyr(par,b,h,col,x,y,z){const m=mesh(LA_PYR,col,x,y+h/2,z,b*.72,h,b*.72,par,true);m.rotation.y=Math.PI/4;return m}
/* geschlossene Runde aus Kreis- oder Ellipsenpunkten (lokal) */
function laKreisB(cx,cz,rx,rz,n){const P=[];n=n||24;for(let i=0;i<n;i++){const a=i/n*6.283;P.push([cx+Math.cos(a)*rx,cz+Math.sin(a)*rz])}return bahn(P)}
/* Figur m läuft auf Bahn B (lokale Punkte) mit Tempo v; off = Vorsprung; Beine schwingen */
function laRunde(m,B,v,off){off=off||0;bewegt(m.g,t=>{const u=t*v+off,p=B.at(u);m.g.position.x=p[0];m.g.position.z=p[1];m.g.rotation.y=Math.atan2(p[2],p[3]);const q=Math.sin(u*2.3)*.55;m.bl.rotation.x=q;m.br.rotation.x=-q})}
/* Tier (schaut nach +x) läuft auf Bahn B */
function laTierRunde(o,B,v,off){off=off||0;bewegt(o,t=>{const p=B.at(t*v+off);o.position.x=p[0];o.position.z=p[1];o.rotation.y=Math.atan2(-p[3],p[2])})}
/* Soldatin oder Soldat: Helm, Umhang, Brustpanzer (aus roemer) und ein großer roter Schild, keine Waffen */
function laSoldat(R,lx,lz,rot,k,o,fest,par){o=Object.assign({soldat:1},o||{});const m=fest?rroem(R,lx,lz,rot,k,o):roemer(lx,lz,rot,k,o,par||R.g);
  if(!o.ohneSchild){const sc=grp(-.66,1.2,.12,m.g);box(.12,1.15,.82,0xb8302a,0,0,0,sc);sph(.12,R_GOLD,-.06,0,0,sc);box(.13,1.15,.07,R_GOLD,0,0,.39,sc);box(.13,1.15,.07,R_GOLD,0,0,-.39,sc)}return m}
/* Germanin oder Germane: Hose, Umhang, Fellkragen, Fibel */
function laGerm(R,lx,lz,rot,k,o,fest,par){o=Object.assign({h:[0x6a5a3a,0x4a5a6a,0x7a6a4a][k%3],j:[0x6a7a3a,0x8a5a3a,0x5a6a8a,0x9a7a4a][k%4],hr:[0xc89a4a,0xb5651d,0xe0c070,0x8a5a2a][k%4]},o||{});
  const m=fest?rroem(R,lx,lz,rot,k,o):roemer(lx,lz,rot,k,o,par||R.g);box(.9,1.3,.1,[0x4a6a3a,0x7a3a2a,0x3a4a6a][k%3],0,1.15,-.31,m.g);sph(.5,[0x8a6a4a,0x6a5a4a,0xa08a6a][k%3],0,1.72,-.04,m.g,1.15,.42,.9);sph(.07,R_GOLD,.3,1.74,.33,m.g);return m}
/* Sichel in der rechten Hand */
function laSichel(m){const s=grp(0,-.82,.08,m.ar);cyl(.045,.32,0x6a4220,0,0,0,s);const b=new THREE.Mesh(new THREE.TorusGeometry(.26,.03,4,10,Math.PI*1.15),mat(0xb8bcc0));b.position.set(0,-.18,.26);b.rotation.y=Math.PI/2;s.add(b);return s}
/* Signalhorn in der rechten Hand */
function laHorn(m){const h=grp(0,-.8,.1,m.ar);cyl(.05,1.1,R_BRONZE,0,-.45,0,h);cone(.22,.38,R_BRONZE,0,-1.1,0,h).rotation.x=Math.PI;const r=new THREE.Mesh(new THREE.TorusGeometry(.28,.04,4,10),mat(R_BRONZE));r.position.set(0,-.3,.2);h.add(r);return h}
/* Rebstock auf Höhe y (instanziert) */
function laRebe(R,x,y,z,s){s=s||1;R.i('cyl',x,y+.75*s,z,.05*s,1.5*s,.05*s,0x7a5a3a);R.i('sph',x,y+1.15*s,z,.66*s,.5*s,.34*s,[0x4a8a3a,0x568f40,0x3f7f36][Math.floor(Math.abs(x*7+z*3))%3]);R.i('blm',x+.24*s,y+.88*s,z+.26*s,.14*s,.22*s,.14*s,0x5a2050);R.i('blm',x-.22*s,y+.96*s,z+.28*s,.13*s,.2*s,.13*s,0x6a2a5a)}
/* Ochse oder Rind (schaut nach +x), mit Hörnern */
const laOchseM=automerge(function(par,f,w){f=f||0x9a6a42;return vier(par,{f:f,w:w||0xc8a07a,d:0x2a2420,sc:0xd8b8a0,h:1.45,bl:1.2,bh:.58,bw:.5,lr:.12,bauch:1,na:.3,nl:.4,nr:.26,hr:.32,hl:1.5,ht:.42,gr:.35,oh:.6,ef:f,tr:.08,tl:1.6,
  x:(g,kh)=>{[-1,1].forEach(z=>{const h=cone(.06,.55,0xeae0c8,-.05,.42,z*.3,kh);h.rotation.x=z*1.15})}})});
/* Holzzaun-Ring (lokal) mit Lücke bei Winkel ga (Breite gw): Pfosten und zwei Latten instanziert, Hindernis je Feld */
function laZaunRing(R,cx,cz,r,ga,gw,flecht){const n=Math.max(12,Math.round(r*6.283/(flecht?.8:1.3))),D=gw/2/r;let pa=null;
  for(let i=0;i<=n;i++){const a=i/n*6.283,x=cx+Math.cos(a)*r,z=cz+Math.sin(a)*r,da=Math.atan2(Math.sin(a-ga),Math.cos(a-ga));if(Math.abs(da)<D){pa=null;continue}
    if(i<n)R.i('cyl',x,flecht?.55:.6,z,.08,flecht?1.1:1.2,.08,LA_PFAHL);
    if(pa){const mx=(pa[0]+x)/2,mz=(pa[1]+z)/2,L=Math.hypot(x-pa[0],z-pa[1]),ry=Math.atan2(-(z-pa[1]),x-pa[0]);
      if(flecht)R.i('box',mx,.5,mz,L+.04,.85,.12,i%2?0x9a7a4a:0x8a6a3e,ry);else{R.i('box',mx,.95,mz,L+.1,.09,.08,LA_HOLZ,ry);R.i('box',mx,.5,mz,L+.1,.09,.08,LA_HOLZ,ry)}R.linie(pa[0],pa[1],x,z,.15)}
    pa=[x,z]}}
/* Holzscheite-Stapel (Kantholz, instanziert) */
function laScheite(R,x,z,rot){for(let i=0;i<3;i++)for(let j=0;j<4-i;j++){const o=-.75+j*.5+i*.25,c=Math.cos(rot),s=Math.sin(rot);R.i('box',x+o*c,.2+i*.38,z-o*s,.36,.36,1.5,[0x9a6a3a,0x8a5a32,0xa87a48][(i+j)%3],rot)}R.k(x,z,1.1)}
/* Blumen und Gras rund um einen Ort (lokal), nicht im Zugangsstreifen */
function laRand(R,r0,r1,n,frei){for(let i=0;i<n;i++){const a=nr()*6.283,q=r0+nr()*(r1-r0),x=Math.cos(a)*q,z=Math.sin(a)*q;if(Math.abs(x)<3.2&&z>0)continue;if(frei&&frei(x,z))continue;const h=.3+nr()*.25;
  if(i%4===0)R.i('sph',x,.12,z,.4+nr()*.3,.16,.35,0x9a948a,i);else if(i%3===0)R.i('con',x,.35,z,.1,.7,.1,0x4a9a40);else{R.i('cyl',x,h/2,z,.025,h,.025,0x4a8a3a);R.i('blm',x,h+.04,z,.13,.1,.13,BLF[i%6])}}}

/* ---------- 1. Gutshof mit Feldern (Eingang Nord) ---------- */
function ortGutshof(){const R=rahmen('Gutshof mit Feldern'),g=R.g;
  R.sch(0,0,18.4,0x9cba6a,.02);R.sch(-2.4,-2.2,7.6,LA_KIES,.035);
  /* Villa rustica: Hauptbau, zwei Ecktürme, Säulenvorbau */
  const V=grp(0,0,-12.6,g);box(14,4,6,R_PUTZ,0,2,0,V,true);box(14.3,.36,6.3,0xb8a888,0,.18,0,V);giebel(V,14,6,4,R_ZIEGEL,R_PUTZ,.42);
  [-1,1].forEach(s=>{box(3.2,5.4,4.8,R_PUTZ,s*8.6,2.7,.6,V,true);box(3.4,.36,5,0xb8a888,s*8.6,.18,.6,V);laPyr(V,5,1.9,R_ZIEGEL,s*8.6,5.4,.6);
    box(.7,.75,.08,0x3a2a1e,s*8.6,3.7,3.04,V);box(.9,.1,.16,R_WEISS,s*8.6,3.28,3.07,V);box(.6,.65,.08,0x3a2a1e,s*8.6,1.6,3.04,V);box(.08,.7,.6,0x3a2a1e,s*10.24,3.7,.6,V)});
  [-5.6,-3.36,-1.12,1.12,3.36,5.6].forEach(x=>{saeule(V,x,4.7,3.7,.24,R_WEISS);R.k(x,-7.9,.4)});
  box(12.8,.34,.5,R_WEISS,0,3.86,4.7,V);const pd=box(13.4,.16,2.4,R_ZIEGEL,0,4.2,3.95,V,true);pd.rotation.x=.14;box(13,.1,2.3,0xd8c8a8,0,.07,3.95,V);
  for(let i=0;i<6;i++)box(1.1,.02,1.1,i%2?0xb8442e:0x3a6aa8,-5.5+i*2.2,.125,3.95,V);
  box(1.6,2.6,.1,0x6a4220,0,1.3,3.05,V);box(1.9,.22,.14,R_WEISS,0,2.7,3.07,V);[-4.6,-2.6,2.6,4.6].forEach(x=>{box(.7,.65,.08,0x3a2a1e,x,2.6,3.04,V);box(.9,.1,.16,R_WEISS,x,2.22,3.07,V)});
  R.kasten(0,-12.6,14,6);[-1,1].forEach(s=>R.kasten(s*8.6,-12,3.2,4.8));
  /* Gutsherrin im Säulengang, Verwalter mit Wachstafel */
  const gh=rroem(R,-2.4,-8.75,.2,1,{frau:1,stola:R_PURPUR});armSchwung(gh,'ar',.9,.3,1.1);
  const vw=rroem(R,-.6,-6.4,Math.PI-.5,5,{bart:1,bartf:0x6b4626});box(.5,.36,.05,0x8a6a3a,0,-.8,.2,vw.al);
  /* Scheune mit offenem Tor und Heu */
  const S=grp(-12.4,0,1,g);S.rotation.y=Math.PI/2;box(8,3.4,5,LA_HOLZ,0,1.7,0,S,true);giebel(S,8,5,3.4,R_ZIEGEL,LA_HOLZ,.5);box(8.2,.3,5.2,0x8a8278,0,.15,0,S);
  for(let i=0;i<9;i++)if(Math.abs(-3.6+i*.9)>1.6)box(.08,3.2,.06,LA_HOLZD,-3.6+i*.9,1.7,2.53,S);
  box(3,2.8,.06,0x2a2018,0,1.4,2.53,S);box(2.6,1.1,.9,0xe0c050,0,.55,2.0,S);[-1,1].forEach(s=>{const h=grp(s*1.5,0,2.56,S);box(1.5,2.8,.1,0x7a4a2a,-s*.75,1.4,0,h,true);box(1.5,.12,.12,LA_HOLZD,-s*.75,1.4,.06,h);h.rotation.y=s*1.25});
  R.kasten(-12.4,1,5,8);
  [[-8.2,-3.9,.3],[-8.6,-2.4,.1]].forEach(q=>{R.i('box',q[0],.5,q[1],1.6,1,1,LA_STROH,q[2]);R.i('box',q[0],.5,q[1],1.64,1.04,.12,0x8a6a3a,q[2]);R.k(q[0],q[1],.85)});R.i('box',-8.4,1.5,-3.2,1.6,1,1,0xe8c850,.2);
  /* Hof: Brunnen, Hühner, Futterfrau */
  brunnenM(g,-5.2,-4.2,.9);R.k(-5.2,-4.2,1.3);
  [[-.8,-.4,0,0],[.6,-1.8,2,0],[-.3,1.2,4,0],[1.6,.4,1,1],[-1.8,-1.6,5,0]].forEach(q=>{const h=(q[3]?hahnM:henneM)(g);h.position.set(q[0],0,q[1]);h.rotation.y=q[2];leben(h);R.k(q[0],q[1],.35)});
  for(let i=0;i<24;i++)R.i('sph',-1.2+nr()*3,.06,-2+nr()*3.2,.05,.03,.05,0xe8c850);
  const ff=rroem(R,2.8,-2.4,Math.atan2(-2.8,2.4),3,{frau:1,schuerze:1,korb:1,tuch:0xe0d0a0});armSchwung(ff,'al',.5,.6,2.4);
  /* Gänsemagd (Kind) treibt drei Gänse im Kreis */
  const GB=laKreisB(-5.2,5.4,2.4,1.6,28);[2.6,3.7,4.8].forEach(o=>{const q=gansM(g);leben(q);laTierRunde(q,GB,.55,o)});
  const gk=roemer(0,0,0,3,{kind:1,frau:1},g);laRunde(gk,GB,.55,0);const st=grp(0,-.8,.1,gk.ar);cyl(.04,1.4,0x8a6a3a,0,-.3,.2,st).rotation.x=.9;
  /* Karren mit Heu, Amphoren, Säcke, Kisten */
  const ka=karren(g,'heu');ka.position.set(-8,0,-7.4);ka.rotation.y=.2;R.kasten(-7.4,-7.5,5,1.9,.2);
  [[-11,-4.3],[-11.8,-4.6],[-11.4,-5.4]].forEach(q=>{amphore(q[0],q[1],g,.95);R.k(q[0],q[1],.4)});
  [[-9.8,-5.4],[-10.3,-6.1]].forEach(q=>{sph(.45,0xd8c090,q[0],.42,q[1],g,1,1.1,.9);sph(.16,0xd8c090,q[0],.92,q[1],g);R.k(q[0],q[1],.45)});
  kiste(-13.6,-4.4,0xd8302a,g).rotation.y=.4;R.k(-13.6,-4.4,.7);laScheite(R,-15.2,-7.2,.6);
  /* Getreidefeld in Reihen, vorn gemäht mit Garben; zwei Erntende mit Sicheln */
  box(9,.05,8.1,0xb09a5a,10,.045,6.45,g);
  for(let x=6;x<=14.1;x+=.7){const z0=x<9.3?5.4:2.8,z1=Math.min(10.2,Math.sqrt(17.2*17.2-x*x)),L=z1-z0;R.i('box',x,.55,(z0+z1)/2,.42,1.1,L,[0xd8b850,0xe2c25a,0xcfae48][Math.round(x*10/7)%3]);
    for(let z=z0+.2;z<z1;z+=.36)R.i('blm',x+((z*7)%.2)-.1,1.16,z,.13,.2,.13,(z*3)%1<.5?LA_KORN:0xf0d070)}
  for(let x=6;x<9.3;x+=.35)for(let z=2.8;z<5.3;z+=.35)R.i('cyl',x,.1,z,.04,.2,.04,LA_HALM);
  [[6.3,3.1],[7.5,3.3],[8.6,3.0]].forEach(q=>{R.i('con',q[0],.6,q[1],.38,1.2,.38,LA_STROH);R.i('cyl',q[0],.62,q[1],.22,.1,.22,0xa88a3a);R.k(q[0],q[1],.4)});
  const e1=rroem(R,7.4,4.6,0,0,{frau:1,tuch:0xe0a030,schuerze:1});laSichel(e1);armSchwung(e1,'ar',.7,.55,2.2);armSchwung(e1,'al',.9,.3,2.2,1.5);
  const e2=rroem(R,11.4,1.6,0,2,{bart:1,bartf:0x2a1d14});laSichel(e2);armSchwung(e2,'ar',.7,.55,2.2,2);
  korb(5.8,4.2,LA_KORN,g);R.k(5.8,4.2,.4);amphore(10.2,1.3,g,.7);R.k(10.2,1.3,.3);
  /* Kornspeicher auf Steinstelzen und Heuschober */
  const KS=grp(8.6,0,13.4,g);[[-1.2,-.9],[1.2,-.9],[-1.2,.9],[1.2,.9]].forEach(q=>{cyl(.22,.9,R_STEIN,q[0],.45,q[1],KS,true);cyl(.4,.12,R_GRAU,q[0],.96,q[1],KS)});box(3,1.9,2.4,LA_HOLZ,0,2,0,KS,true);giebel(KS,3,2.4,2.95,R_ZIEGEL,LA_HOLZ,.5);box(.8,1.2,.08,LA_HOLZD,0,1.9,-1.22,KS);for(let i=0;i<4;i++)box(.06,1.9,.05,LA_HOLZD,-1.1+i*.73,2,1.22,KS);R.kasten(8.6,13.4,3,2.4);
  const lt=grp(8.6,0,11.6,g);lt.rotation.x=.5;[-.3,.3].forEach(x=>box(.07,2.2,.07,0x7a5230,x,1,0,lt));for(let i=1;i<5;i++)box(.6,.05,.05,0x8a5a32,0,i*.42,0,lt);
  [[12.6,12.2],[5.2,15.6]].forEach(q=>{R.i('cyl',q[0],1.5,q[1],.06,3,.06,0x7a5a3a);R.i('con',q[0],1.2,q[1],1.1,2.4,1.1,LA_STROH);R.i('con',q[0],2.55,q[1],.55,.7,.55,0xc8a848);R.k(q[0],q[1],1)});
  /* Acker mit Furchen; zwei Ochsen ziehen den Pflug hin und her, der Bauer geht hinterher */
  box(9.6,.05,8,LA_ACKER,10.3,.045,-5.1,g);for(let z=-8.7;z<=-1.4;z+=.6)R.i('box',10.3,.1,z,9.3,.06,.22,LA_FURCHE);
  for(let i=0;i<30;i++)R.i('sph',6+nr()*8.8,.08,-8.6+nr()*7.2,.14,.08,.12,0x6a4a30,i);
  const T=grp(0,0,0,g),o1=laOchseM(T),o2=laOchseM(T,0xb08a62,0xe0c8a8);o1.position.set(1.6,0,-.72);o2.position.set(1.6,0,.72);leben(o1);leben(o2);
  box(.24,.24,2.5,LA_HOLZD,2.45,1.82,0,T);const dl=box(3.4,.1,.1,LA_HOLZD,.5,1.15,0,T);dl.rotation.z=.2;
  box(1.2,.12,.16,0x6a4220,-1.3,.14,0,T);cone(.12,.4,0x9a9ea2,-.62,.12,0,T).rotation.z=-Math.PI/2;const sz=box(.1,1.5,.1,0x6a4220,-1.75,.75,0,T);sz.rotation.z=.6;
  [-1,1].forEach(s=>{const hg=box(.9,.07,.07,0x6a4220,-2.25,1.15,s*.22,T);hg.rotation.z=-.25});
  const pb=roemer(-2.9,0,Math.PI/2,2,{arme:.9},T);const PB=pendel([[7.6,-4.9],[12.6,-4.9]],1.3);
  bewegt(T,t=>{const u=t*.8,p=PB.at(u);T.position.set(p[0],0,p[1]);T.rotation.y=Math.atan2(-p[3],p[2]);const q=Math.sin(u*2.4)*.5;pb.bl.rotation.x=q;pb.br.rotation.x=-q});
  /* Schafpferch mit Schafen und Lamm, Hirtin mit Stab */
  const PX=-10.6,PZ=11.2;R.sch(PX,PZ,3.3,0x88a456,.045);laZaunRing(R,PX,PZ,3.4,0,2.6);
  [[-11.6,10.2,.4],[-9.6,12.4,2.6],[-11.8,12.6,-1],[-10.2,10.4,1.8]].forEach((q,i)=>{const a=(i===3?lamm:schaf)(g);a.position.set(q[0],0,q[1]);a.rotation.y=q[2];leben(a);R.k(q[0],q[1],i===3?.45:.7)});
  R.i('box',-12.1,.3,11.2,.6,.5,1.8,LA_HOLZ);R.i('box',-12.1,.5,11.2,.4,.12,1.6,0xe0c050);
  const hi=rroem(R,-6.6,14.8,-1.9,1,{frau:1,tuch:0x6a8a3a});const hs=grp(0,-.8,.1,hi.ar);cyl(.05,2.6,0x7a5a3a,0,.4,0,hs);armSchwung(hi,'al',.3,.25,1.3);
  const hd=hundM(g);hd.position.set(-5.8,0,8.6);hd.rotation.y=.6;leben(hd);R.k(-5.8,8.6,.5);
  /* Bäume, Rosen, Blumen */
  zypresse(...R.P(-12.3,-14.6),1.1);zypresse(...R.P(12.3,-14.6),1.1);baum(...R.P(-15.6,-9.4),5,.75,0x5aa03a);baum(...R.P(16.4,.4),5,.7,0x5aa03a);olive(...R.P(-4.8,15.2),.9);
  [-6.6,-4.4,4.4,6.6].forEach(x=>{R.i('sph',x,.45,-6.7,.55,.5,.5,0x3f8a3a);R.i('blm',x+.2,.85,-6.5,.14,.12,.14,0xd8304a);R.i('blm',x-.2,.75,-6.6,.13,.11,.13,0xf27a9a);R.k(x,-6.7,.5)});
  laRand(R,13,17.6,70,(x,z)=>(x>4.5&&z>-10&&z<11.5)||(x<-6&&z>6.5&&z<15)||(x<-9&&z>-4&&z<6))}

/* ---------- 2. Weinberg mit Kelterhaus (Eingang Süd) ---------- */
function ortWeinberg(){const R=rahmen('Weinberg mit Kelterhaus'),g=R.g;
  R.sch(0,0,15.3,0x98b464,.02);
  /* sanfter Hang: drei Terrassen mit Trockenmauern und Rebzeilen */
  [[-7.6,.8,11.8,3],[-10.6,1.6,9.4,3],[-13.2,2.4,6,2.2]].forEach((q,k)=>{const zc=q[0],y=q[1],hw=q[2],dp=q[3];box(hw*2,y,dp,0x86a052,0,y/2,zc,g,true);
    for(let x=-hw+.5;x<hw;x+=1.0)R.i('box',x,y/2,zc+dp/2,1.05,y+.06,.34,[0xb8b0a0,0xa8a090,0xc4bcac][Math.floor(x+20)%3]);
    [-1,1].forEach(s=>R.i('box',s*hw,y/2,zc,.34,y+.06,dp,0xb0a898));
    for(let x=-hw+.8;x<hw-.4;x+=1.1)laRebe(R,x,y,zc-.2,.95);R.i('box',0,y+1.25,zc-.2,hw*2-1,.03,.03,0x6a5a4a);
    for(let x=-hw+.8;x<hw;x+=4.4)R.i('cyl',x,y+.7,zc-.2,.06,1.4,.06,0x8a6a4a);R.kasten(0,zc,hw*2,dp)});
  /* Rebzeilen vorn (links und rechts vom Zugang) mit Pfählen und Draht; Hindernis je Zeile */
  const zeile=(x0,x1,z)=>{const a=[];for(let x=x0;x<=x1;x+=1.1){if(Math.hypot(x,z)>14.2)continue;laRebe(R,x,0,z,1);a.push(x)}if(a.length<2)return;const m=(a[0]+a[a.length-1])/2,L=a[a.length-1]-a[0];R.i('box',m,1.3,z,L,.03,.03,0x6a5a4a);R.i('cyl',a[0]-.3,.75,z,.07,1.5,.07,0x8a6a4a);R.i('cyl',a[a.length-1]+.3,.75,z,.07,1.5,.07,0x8a6a4a);R.linie(a[0]-.3,z,a[a.length-1]+.3,z,.4)};
  [3.2,5.6,8.0,10.4,12.8].forEach(z=>zeile(-13.4,-4.4,z));[5.4,7.8,10.2,12.6].forEach(z=>zeile(4.4,13.4,z));
  /* Kelterhaus (vorn offen) mit großer Hebelpresse */
  const K=grp(-8.6,0,-2.4,g);box(7,3.2,.3,R_PUTZ,0,1.6,-2.15,K,true);[-1,1].forEach(s=>box(.3,3.2,4.6,R_PUTZ,s*3.35,1.6,0,K,true));giebel(K,7.2,4.8,3.2,R_ZIEGEL,R_PUTZ,.45);
  box(7.3,.25,.3,0xc8b894,0,3.1,2.25,K);box(6.6,.08,4.3,0xb8a888,0,.06,0,K);box(3,.6,2,R_STEIN,.6,.3,-.3,K,true);box(2.6,.06,1.6,0x6a1a3a,.6,.62,-.3,K);sph(1,0x5a2050,.6,.68,-.3,K,1.1,.25,.7);
  box(2.4,.2,1.5,LA_HOLZ,.6,.95,-.3,K);box(.5,.4,.3,R_STEIN,.6,.15,.85,K);box(.3,.1,.5,0x6a1a3a,.6,.31,.95,K);
  [-.9,.5].forEach(z=>box(.42,3,.42,LA_HOLZD,-2.7,1.5,z,K,true));const PR=grp(-2.7,2.1,-.2,K);box(5.6,.42,.42,LA_HOLZD,2.8,0,0,PR,true);cyl(.04,1.1,0x9a8a6a,5.2,-.55,0,PR);cyl(.45,.6,R_GRAU,5.2,-1.3,0,PR,true);
  bewegt(PR,t=>{PR.rotation.z=-.03-Math.max(0,Math.sin(t*.55))*.09});
  const kw=roemer(1.8,1.2,-Math.PI/2+.3,3,{schuerze:1,bart:1,bartf:0x2a1d14},K);armSchwung(kw,'ar',2.2,.35,1.1);armSchwung(kw,'al',2.0,.35,1.1);
  R.linie(-12.1,-4.55,-5.1,-4.55,.3);R.linie(-11.95,-4.7,-11.95,-.1,.3);R.linie(-5.25,-4.7,-5.25,-.1,.3);R.kasten(-8,-2.7,3,2);R.k(-11.3,-3.3,.3);R.k(-11.3,-1.9,.3);R.k(-6.8,-1.2,.6);
  [[-4.4,-3.8],[-3.8,-4.3],[-3.4,-3.6]].forEach(q=>{amphore(q[0],q[1],g,.9);R.k(q[0],q[1],.38)});
  /* Bottich: zwei Kinder treten Trauben, eine Frau schüttet Trauben nach */
  cyl(1.6,1.1,0x8a5a32,6,.55,.6,g,true);[.25,.85].forEach(y=>cyl(1.63,.08,0x3a3a3a,6,y,.6,g));cyl(1.48,.05,0x6a1a3a,6,1.06,.6,g);for(let i=0;i<10;i++)R.i('blm',6+Math.cos(i)*1.1,1.1,.6+Math.sin(i)*1.1,.22,.12,.22,0x5a2050);R.k(6,.6,1.75);
  [[5.4,.5,0],[6.7,.8,Math.PI]].forEach((q,i)=>{const kd=roemer(q[0],q[1],q[2],i?6:3,{kind:1,frau:!i,arme:.5},g);bewegt(kd.g,t=>{const u=t*3+i*Math.PI;kd.g.position.y=.55+Math.max(0,Math.sin(u))*.22;kd.bl.rotation.x=-Math.max(0,Math.sin(u))*.9;kd.br.rotation.x=-Math.max(0,-Math.sin(u))*.9})});
  const tf=rroem(R,8.4,2.2,Math.atan2(6-8.4,.6-2.2),1,{frau:1,schuerze:1,korb:1});armSchwung(tf,'ar',1.2,.4,1.2);
  /* Lesende mit Körben in den Rebzeilen, Esel mit Tragkörben */
  const l1=rroem(R,-8.6,6.8,Math.PI,5,{frau:1,tuch:0xe0a030});armSchwung(l1,'ar',1.3,.4,1.8);armSchwung(l1,'al',1.1,.3,1.8,1);korb(-7.4,6.9,0x5a2050,g);R.k(-7.4,6.9,.4);
  const l2=rroem(R,8.6,9.0,0,0,{});armSchwung(l2,'ar',1.4,.4,1.6);const kp=grp(0,1.5,-.45,l2.g);cyl(.32,.8,0xc9a46a,0,0,0,kp);for(let i=0;i<4;i++)sph(.14,0x5a2050,Math.cos(i*1.6)*.15,.42,Math.sin(i*1.6)*.15,kp);
  const ew=grp(11,0,2.6,g);ew.rotation.y=Math.PI;const es=eselM(ew);leben(es);[-1,1].forEach(s=>{cyl(.32,.55,0xc9a46a,0,1.15,s*.55,ew);for(let i=0;i<3;i++)sph(.13,0x5a2050,(i-1)*.15,1.46,s*.55,ew)});box(.9,.08,1.3,0x8a3a2a,0,1.5,0,ew);R.k(11,2.6,.9);R.k(10,2.6,.8);R.k(12,2.6,.8);
  [[8.8,-4.5],[9.6,-4.8],[10.4,-4.4],[11.2,-4.7]].forEach(q=>{amphore(q[0],q[1],g);R.k(q[0],q[1],.4)});korb(7.6,-4.6,0x5a2050,g);R.k(7.6,-4.6,.4);
  zypresse(...R.P(-13.9,-2.4),1);zypresse(...R.P(13.9,-2.6),1);olive(...R.P(13.6,1.6),.8);
  laRand(R,13.4,15.2,40,(x,z)=>z<-5)}

/* ---------- 3. Legionslager (Eingang Nord) ---------- */
function laBaracke(R,x,z,rot){const B=grp(x,0,z,R.g);B.rotation.y=rot;box(13,2.8,3.6,R_PUTZ,0,1.4,0,B,true);box(13.2,.3,3.8,0xb8a888,0,.15,0,B);giebel(B,13,3.6,2.8,R_ZIEGEL,R_PUTZ,.45);
  for(let i=0;i<6;i++){box(.9,1.9,.08,0x6a4220,-5.4+i*2.16,.95,1.83,B);box(.5,.45,.08,0x3a2a1e,-4.3+i*2.16,1.95,1.83,B)}R.kasten(x,z,3.6,13)}
function laZelt(R,x,z,rot,col){const Z=grp(x,0,z,R.g);Z.rotation.y=rot||0;[-1,1].forEach(s=>{const r=box(.1,2.7,3.2,col,s*.72,1.15,0,Z,true);r.rotation.z=s*.55});box(.9,1.3,.08,0x3a2a1c,0,.7,1.62,Z);box(.12,.12,3.4,0x6a4a32,0,2.32,0,Z);[-1,1].forEach(s=>cyl(.05,2.4,0x6a4a32,0,1.2,s*1.62,Z));R.kasten(x,z,3,3.4,rot||0)}
function ortLager(){const R=rahmen('Legionslager'),g=R.g,W=14;
  R.sch(0,0,20.4,0x9ab468,.02);box(27.6,.03,27.6,0xc4b48e,0,.02,0,g);
  /* Mauer aus Stein mit Zinnen; Tor vorn (+z) zwischen zwei Tortürmen */
  const mauer=(x1,z1,x2,z2)=>{const L=Math.hypot(x2-x1,z2-z1),n=Math.round(L/1.9),ry=Math.atan2(-(z2-z1),x2-x1);for(let i=0;i<n;i++){const t=(i+.5)/n,x=x1+(x2-x1)*t,z=z1+(z2-z1)*t;R.i('box',x,1.6,z,L/n+.04,3.2,.9,[0xc8bfae,0xbeb5a2,0xd2c9b8][i%3],ry);if(i%2===0)R.i('box',x,3.5,z,.9,.6,.9,0xbeb5a2,ry)}R.linie(x1,z1,x2,z2,.5)};
  mauer(-W,W,-5.6,W);mauer(5.6,W,W,W);mauer(W,W,W,-W);mauer(W,-W,-W,-W);mauer(-W,-W,-W,W);
  [[-W,W],[W,W],[-W,-W],[W,-W]].forEach(q=>{box(3.4,5.2,3.4,LA_MAUER,q[0],2.6,q[1],g,true);laPyr(g,4.2,1.8,R_ZIEGEL,q[0],5.2,q[1]);[-1,1].forEach(s=>box(.5,.7,.08,0x2a2a2a,q[0]+s*.8,4.1,q[1]+Math.sign(-q[1])*1.73,g));R.kasten(q[0],q[1],3.4,3.4)});
  [-1,1].forEach(s=>{box(2.6,5.8,2.8,LA_MAUER,s*4.3,2.9,W,g,true);laPyr(g,3.4,1.6,R_ZIEGEL,s*4.3,5.8,W);box(.5,.7,.08,0x2a2a2a,s*4.3,4.4,W+1.42,g);R.kasten(s*4.3,W,2.6,2.8);
    const h=grp(s*3,0,W-.2,g);box(3,4.2,.16,0x6a4a2a,-s*1.5,2.1,0,h,true);[1,2.1,3.2].forEach(y=>box(3,.14,.2,0x4a3220,-s*1.5,y,0,h));h.rotation.y=-s*Math.PI/2*.92;R.linie(s*3.05,W-.2,s*3.15,W-3.2,.15)});
  box(6.4,1.1,1.6,LA_MAUER,0,5.0,W,g,true);for(let i=0;i<4;i++)box(.8,.6,.9,0xbeb5a2,-2.4+i*1.6,5.85,W,g);fahne(0,W+.6,0xb8302a,g,7.6);
  /* Lagerstraße vom Tor zum Stabsgebäude */
  box(4.4,.03,19,LA_KIES,0,.04,4.5,g);
  /* Stabsgebäude mit Säulen, davor der Adler und zwei Feldzeichen */
  const P=grp(0,0,-9.6,g);box(10,4.2,5.4,R_PUTZ,0,2.1,0,P,true);box(10.2,.36,5.6,0xb8a888,0,.18,0,P);giebel(P,10,5.4,4.2,R_ZIEGEL,R_PUTZ,.4);box(2,3,.1,0x6a4220,0,1.5,2.73,P);
  [-3.6,-1.2,1.2,3.6].forEach(x=>{saeule(P,x,3.6,3.8,.26,R_WEISS);R.k(x,-6,.4)});box(8.6,.36,.55,R_WEISS,0,3.98,3.6,P);const pd=box(9.2,.16,1.6,R_ZIEGEL,0,4.3,3.2,P);pd.rotation.x=.14;box(8.8,.1,1.6,0xd8c8a8,0,.06,3.2,P);
  R.kasten(0,-9.6,10,5.4);
  const A=grp(0,0,-3.8,g);box(.9,.5,.9,R_STEIN,0,.25,0,A,true);cyl(.07,5,R_BRONZE,0,2.75,0,A,true);[1.6,2.6,3.6].forEach(y=>cyl(.22,.08,R_GOLD,0,y,0,A));
  const ad=grp(0,5.35,0,A);sph(.28,R_GOLD,0,0,0,ad,1,1.2,.8);sph(.15,R_GOLD,.05,.38,.12,ad);cone(.05,.16,0xe8a030,.05,.38,.3,ad).rotation.x=Math.PI/2;[-1,1].forEach(s=>{const fl=box(.7,.08,.38,R_GOLD,s*.5,.25,0,ad);fl.rotation.z=s*.55});const kz=new THREE.Mesh(new THREE.TorusGeometry(.32,.05,4,12),mat(0x4a8a3a));kz.position.y=-.42;ad.add(kz);R.k(0,-3.8,.6);
  [-2.6,2.6].forEach(x=>{fahne(x,-4,0xb8302a,g,4.4);R.k(x,-4,.2)});
  const of=laSoldat(R,2.3,-2.4,-2.4,5,{stola:0x7a2a5a,ohneSchild:1},true);box(.74,.34,.1,0xd8d8d8,0,.62,0,of.kopf);box(.5,.36,.05,0x8a6a3a,0,-.8,.2,of.al);armSchwung(of,'ar',.8,.35,1.4);
  /* Unterkünfte: zwei lange Häuser, Türen zur Gasse */
  laBaracke(R,-11.2,3,-Math.PI/2);laBaracke(R,-5.4,3,Math.PI/2);
  /* Mauerbau: Gerüst, Steinhaufen, Soldat mit Hammer, Soldatin trägt Steine */
  for(let x=-12.6;x<=-7.4;x+=1.3){R.i('cyl',x,1.1,12.5,.07,2.2,.07,0x8a6a4a);R.i('cyl',x,1.1,13.2,.07,2.2,.07,0x8a6a4a)}R.i('box',-10,2.2,12.85,5.6,.12,1,LA_HOLZ);R.linie(-12.8,12.4,-7.2,12.4,.2);
  for(let i=0;i<6;i++)R.i('box',-6.9+(i%3)*.55,.25+Math.floor(i/3)*.45,11.2+(i%2)*.4,.55,.42,.5,0xc8bfae,i*.3);R.k(-6.4,11.4,.9);
  const bh=laSoldat(R,-10.4,11.95,0,2,{ohneSchild:1},true);const hm=grp(0,-.8,.12,bh.ar);cyl(.04,.6,0x6a4220,0,0,.15,hm).rotation.x=1.3;box(.18,.14,.3,0x6a6a70,0,.06,.42,hm);armSchwung(bh,'ar',1.6,.6,3.2);
  const st=laSoldat(R,0,0,0,1,{ohneSchild:1,st:'pferd',hr:0x6b4626,arme:1.2});box(.5,.4,.45,0xc8bfae,0,1.55,.55,st.g);laRunde(st,pendel([[-11.4,10.4],[-7.6,10.4]],.4),.7,0);
  /* Zelte aus Leder */
  [[6.4,8.6],[10,8.6],[6.4,4.2],[10,4.2]].forEach((q,i)=>laZelt(R,q[0],q[1],0,[0xc8a878,0xb89868,0xd0b080,0xbca070][i]));
  /* vier Soldatinnen und Soldaten marschieren hintereinander um die Zelte */
  const MB=bahn([[3.6,1.6],[3.6,10.8],[4.4,11.6],[11.8,11.6],[12.6,10.8],[12.6,1.6],[11.8,.8],[4.4,.8]]);
  [0,1.7,3.4,5.1].forEach((o,i)=>{const m=laSoldat(R,0,0,0,i+3,i===1?{st:'pferd',hr:0x6b4626}:{});laRunde(m,MB,.9,o)});
  /* Pferdestall: offen nach Westen, zwei Pferde, Pferdepfleger */
  const PS=grp(11.4,0,-9.1,g);box(.3,2.8,7,LA_HOLZ,1.6,1.4,0,PS,true);[-1,1].forEach(s=>box(3.4,2.8,.3,LA_HOLZ,0,1.4,s*3.5,PS,true));const sd=box(4.2,.16,7.6,R_ZIEGEL,-.1,2.95,0,PS,true);sd.rotation.z=.18;[-3.4,0,3.4].forEach(z=>cyl(.12,2.6,LA_HOLZD,-1.6,1.3,z,PS));
  box(.8,.6,5.6,LA_HOLZ,-1.2,.3,0,PS);box(.6,.1,5.4,0xe0c050,-1.2,.62,0,PS);[-1.6,1.6].forEach((z,i)=>{const p=pferdM(PS,i?0x6a4a32:0xf4f2ee,i?0x2a1d14:0xe8dcc0);p.position.set(.6,0,z);p.rotation.y=Math.PI;leben(p);R.k(11.4-.6,-9.1+z,.9);R.k(11.4+.6,-9.1+z,.9)});
  R.linie(13.2,-12.6,13.2,-5.6,.3);R.linie(9.8,-12.6,13.2,-12.6,.3);R.linie(9.8,-5.6,13.2,-5.6,.3);R.kasten(10.2,-9.1,.8,5.6);[-3.4,3.4].forEach(z=>R.k(9.8,-9.1+z,.3));
  const pf=laSoldat(R,8.6,-8.6,Math.PI/2,0,{ohneSchild:1,schuerze:1},true);armSchwung(pf,'ar',1.3,.4,2.4);
  /* Kochfeuer mit Kessel, Koch rührt */
  feuer(...R.P(-9,-8.6),.75);const kt=grp(-9,0,-8.6,g);[0,2.1,4.2].forEach(a=>{const l=cyl(.05,2.6,0x3a3a3a,Math.cos(a)*.6,1.2,Math.sin(a)*.6,kt);l.rotation.set(Math.sin(a)*.25,0,-Math.cos(a)*.25)});cyl(.02,.6,0x3a3a3a,0,1.95,0,kt);sph(.5,0x2a2a2e,0,1.45,0,kt,1,.8,1);cyl(.42,.05,0xc89a5a,0,1.72,0,kt);
  const ko=laSoldat(R,-7.3,-8.4,-Math.PI/2,4,{ohneSchild:1,schuerze:1,frau:0,st:'zoepfe',hr:0x2a1d14},true);armSchwung(ko,'ar',1.5,.3,2);
  laScheite(R,-11.8,-11.6,.2);[[-12.6,-6.4],[-12.4,-5.4]].forEach(q=>{amphore(q[0],q[1],g);R.k(q[0],q[1],.4)});[[-12.6,-4.2,0xe0a030],[6.2,-1.4,0x8a5a32]].forEach(q=>{fass(q[0],q[1],q[2],g);R.k(q[0],q[1],.45)});
  kiste(7.4,-1.6,0xd8c090,g);R.k(7.4,-1.6,.7);
  /* Schilde lehnen an der Unterkunft */
  for(let i=0;i<3;i++){const s=box(.12,1.1,.8,0xb8302a,-3.45,.6,-1.2+i*1.1,g);s.rotation.z=-.2;sph(.1,R_GOLD,-3.39,.62,-1.2+i*1.1,g)}
  /* Graben vor der Mauer (Seiten und hinten), außen Büsche */
  [[-W-2.2,0,1.6,28],[W+2.2,0,1.6,28],[0,-W-2.2,30,1.6]].forEach(q=>R.i('box',q[0],.03,q[1],q[2],.03,q[3],0x6e7e48));
  laRand(R,17.6,20.2,50)}

/* ---------- 4. Limes mit Wachturm (Eingang Ost) und die Palisade am Westrand ---------- */
function ortLimes(){const R=rahmen('Limes mit Wachturm'),g=R.g;
  R.sch(0,-1,13.2,0x94ae62,.02);R.sch(0,-6.6,4.6,0xb8a878,.035);
  /* Wachturm: Steinsockel, zwei Holzgeschosse, Umgang mit Geländer, Ziegeldach, Leiter */
  const T=grp(0,0,-6.6,g);box(4.4,3,4.4,R_STEIN,0,1.5,0,T,true);box(4.6,.3,4.6,0xb8b0a0,0,.15,0,T);box(1.1,2,.1,0x5a3a20,0,1,2.23,T);
  box(4.2,2.6,4.2,LA_HOLZ,0,4.3,0,T,true);for(let i=0;i<5;i++)[-1,1].forEach(s=>box(.08,2.6,.06,LA_HOLZD,-1.8+i*.9,4.3,s*2.13,T));
  box(6.4,.22,6.4,LA_HOLZ,0,5.71,0,T,true);box(3.6,2.4,3.6,0x8a5a32,0,7.0,0,T,true);laPyr(T,5.6,2.2,R_ZIEGEL,0,8.2,0);
  [[0,1.82],[0,-1.82],[1.82,0],[-1.82,0]].forEach(q=>box(q[0]?.08:.9,.7,q[0]?.9:.08,0x2a1a10,q[0],7.1,q[1],T));[[0,2.13],[0,-2.13],[2.13,0],[-2.13,0]].forEach(q=>box(q[0]?.08:.8,.6,q[0]?.8:.08,0x2a1a10,q[0],4.4,q[1],T));
  for(let i=0;i<4;i++)for(let j=0;j<5;j++){const u=-3+j*1.5,c=[[u,3],[u,-3],[3,u],[-3,u]][i];R.i('cyl',c[0],6.32,-6.6+c[1],.06,1.0,.06,LA_HOLZD)}
  [[0,3,6.2,.1],[0,-3,6.2,.1],[3,0,.1,6.2],[-3,0,.1,6.2]].forEach(q=>R.i('box',q[0],6.8,-6.6+q[1],q[2],.1,q[3],LA_HOLZD));
  const LE=grp(1.4,0,3.2,T);LE.rotation.x=-.32;[-.35,.35].forEach(x=>box(.08,6.2,.08,0x7a5230,x,3.0,0,LE));for(let i=1;i<13;i++)box(.7,.06,.06,0x8a5a32,0,i*.46,0,LE);
  R.kasten(0,-6.6,4.6,4.6);R.k(1.4,-3.1,.5);fahne(-2.6,-3.6,0xb8302a,T,4.2);
  /* Wachposten auf dem Umgang mit Signalhorn */
  const wp1=laSoldat(R,2.45,-.6,Math.PI,2,{ohneSchild:1},false,T);wp1.g.position.y=5.82;laHorn(wp1);armSchwung(wp1,'ar',1.1,.7,.7);
  /* Signalfeuer und Holzstoß für das nächste Feuer */
  feuer(...R.P(5,-7.6),.9);for(let i=0;i<8;i++){const a=i/8*6.283;R.i('box',-5+Math.cos(a)*.5,1.0,-8+Math.sin(a)*.5,.22,2.1,.22,0x8a5a32,a)}R.i('con',-5,1.3,-8,1.0,2.4,1.0,0xd8b860);R.k(-5,-8,1.1);
  const fw=laSoldat(R,6.9,-5.8,Math.atan2(5-6.9,-7.6+5.8),1,{ohneSchild:1,st:'zoepfe',hr:0xb5651d},true);armSchwung(fw,'ar',1,.5,1.6);laScheite(R,7.6,-9.2,.4);
  /* Wachhaus mit Bank, Schilden und Wasserfass */
  const H=grp(-6.4,0,.6,g);box(4.4,2.6,3.4,0x8a5a32,0,1.3,0,H,true);giebel(H,4.4,3.4,2.6,R_ZIEGEL,0x8a5a32,.5);box(1,1.9,.1,0x4a3220,0,.95,1.73,H);box(.7,.6,.08,0x2a1a10,1.4,1.6,1.73,H);
  for(let i=0;i<3;i++){const s=box(.8,1.1,.12,0xb8302a,-1.8+i*.95,.6,2.0,H);s.rotation.x=-.2;sph(.1,R_GOLD,-1.8+i*.95,.62,2.08,H)}R.kasten(-6.4,.6,4.4,3.4);R.k(-6.4,2.6,.6);R.k(-5.4,2.6,.6);
  bankW(...R.P(-3.3,3.1),R.ry+Math.PI/2);sph(.32,0xb89a5a,-3.3,.85,2.6,g,1,.7,1);fass(-9.4,2.2,0x8a5a32,g);R.k(-9.4,2.2,.45);
  /* zwei Soldaten gehen an der Palisade entlang Streife; Soldatin trägt Holz; Frau bringt Brot */
  const SB=pendel([[-6.2,-10.9],[6.2,-10.9]],.6);[0,SB.L/2].forEach((o,i)=>laRunde(laSoldat(R,0,0,0,i+5,{}),SB,.8,o));
  const ht=laSoldat(R,-3,-1.6,Math.PI/2,6,{ohneSchild:1,st:'pferd',hr:0x2a1d14,arme:1.1},true);for(let i=0;i<3;i++)box(.24,.24,1.2,0x8a5a32,0,1.5+i*.24,.55,ht.g).rotation.y=Math.PI/2;
  const br=rroem(R,5.6,2.2,-Math.PI/2+.4,3,{frau:1,korb:1,tuch:0xe0d0a0});armSchwung(br,'al',.4,.3,1.4);
  /* Grenzsteine und Gras */
  [[-9,-9.8],[9.2,-9.6]].forEach(q=>{R.i('box',q[0],.5,q[1],.5,1,.4,0xb8b0a0);R.k(q[0],q[1],.4)});
  laRand(R,9,13,40,(x,z)=>z>3.5&&Math.abs(x)>7)}
/* x-Lage der Palisade bei z: so weit östlich wie möglich (x≈-190,4), aber mindestens 3 vom nächsten Weg */
function laPalX(z){for(const x of [-190.4,-191.6,-192.8,-194,-195.2,-196.4])if(wegAbstand(x,z)>=3)return x;return -197.6}
let LA_PAL=null;
function laPalisade(){const Z0=-35,Z1=-192,st=.4,p=[];for(let z=Z0;z>=Z1;z-=st)p.push([laPalX(z),z]);
  const m=p.map((q,i)=>{let x=q[0];for(let k=-9;k<=9;k++){const r=p[i+k];if(r&&r[0]<x)x=r[0]}return x}),s=m.map((x,i)=>{let a=0,n=0;for(let k=-5;k<=5;k++)if(m[i+k]!=null){a+=m[i+k];n++}return a/n});
  LA_PAL=z=>{const i=Math.max(0,Math.min(s.length-1,Math.round((Z0-z)/st)));return s[i]};
  const tor=z=>z<-169.6&&z>-174.4,COL=[0x8a6440,0x7a5838,0x96704a];
  p.forEach((q,i)=>{const x=s[i],z=q[1];if(tor(z))return;const h=3+((i*7)%5)*.08;inst('cyl',x,h/2,z,.19,h,.19,COL[i%3]);inst('con',x,h+.25,z,.19,.5,.19,COL[(i+1)%3]);
    if(i%6===3){const a=s[Math.min(s.length-1,i+3)],b=s[Math.max(0,i-3)];inst('box',x+.22,2.3,z,.12,.16,2.5,0x5a3a22,Math.atan2(a-b,2.4)*-1+0)}
    inst('box',x-2.3,.02,z,2.4,.035,st+.02,0x5e6e40,0);if(i%5===0)inst('sph',x-4.1,0,z,1.2,.55,1.4,0x86a452,0)});
  for(let i=0;i+8<p.length;i+=8){const a=p[i],b=p[i+8];if(tor(a[1])||tor(b[1]))continue;const xa=s[i],xb=s[i+8];if(xa>-191.5&&xb>-191.5&&wegAbstand(xa+.4,a[1])>2&&wegAbstand(xb+.4,b[1])>2)sperrLinie(xa,a[1],xb,b[1],.3)}
  /* kleine Wachtürme alle 25 bis 30 Einheiten */
  [-45,-70,-120,-146].forEach(z=>laTuermchen(LA_PAL(z)+.6,z))}
function laTuermchen(x,z){const g=grp(x,0,z);[[-1.1,-1.1],[1.1,-1.1],[-1.1,1.1],[1.1,1.1]].forEach(q=>cyl(.15,4.6,LA_HOLZD,q[0],2.3,q[1],g,true));box(3,.2,3,LA_HOLZ,0,3.6,0,g,true);
  [[0,1.45,3,.08],[0,-1.45,3,.08],[1.45,0,.08,3],[-1.45,0,.08,3]].forEach(q=>box(q[2],.9,q[3],0x8a5a32,q[0],4.1,q[1],g));laPyr(g,3.6,1.6,R_ZIEGEL,0,4.6,0);
  [-1,1].forEach(s=>{const k=box(2.4,.12,.12,LA_HOLZD,0,1.8,s*1.1,g);k.rotation.z=s*.7});const m=laSoldatW(g);m.g.position.set(0,3.7,0);m.g.rotation.y=-Math.PI/2;kreis(x,z,1.6)}
function laSoldatW(par){const m=roemer(0,0,0,7,{soldat:1},par);return m}

/* ---------- 5. Handelstor am Limes (Eingang West) ---------- */
function ortHandelstor(){const R=rahmen('Handelstor am Limes'),g=R.g;
  R.sch(0,-1,12.8,0xa8b070,.02);R.sch(-.5,-1.5,9,LA_ERDE,.035);
  /* Tor in der Palisade mit kleinem Turm (außerhalb des Wegs am Weltrand) */
  const xp=LA_PAL?LA_PAL(-172):-194,TG=grp(xp,0,-172);
  [-1,1].forEach(s=>{const tz=s*3.2;[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(q=>cyl(.17,5.2,LA_HOLZD,q[0]*.9,2.6,tz+q[1]*.9,TG,true));box(2,2.6,2,0x8a5a32,0,1.3,tz,TG,true);box(2.4,.2,2.4,LA_HOLZ,0,2.7,tz,TG);
    const h=grp(.1,0,s*1.6,TG);box(.14,3.2,1.5,0x6a4a2a,.75,1.6,-s*.75,h,true);[.8,2.4].forEach(y=>box(.18,.14,1.5,0x4a3220,.75,y,-s*.75,h));h.rotation.y=-s*1.25});
  box(2.4,.9,8.4,0x8a5a32,0,4.6,0,TG,true);box(2.8,.2,8.8,LA_HOLZ,0,5.1,0,TG);
  const tt=grp(0,5.2,0,TG);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(q=>cyl(.1,2.2,LA_HOLZD,q[0]*1.1,1.1,q[1]*1.1,tt));box(2.4,1,2.4,0x8a5a32,0,.5,0,tt);laPyr(tt,3.4,1.6,R_ZIEGEL,0,2.2,0);fahne(0,0,0xb8302a,tt,4.4);
  kreis(xp,-168.8,1.4);kreis(xp,-175.2,1.4);
  /* Tauschtisch mit Waage und Bernstein */
  tischL(g,0,-3.6,3.4,1.3,0x9a6a3a);R.kasten(0,-3.6,3.4,1.3);box(.9,.12,.7,0x7a5a3a,-1.1,1.08,-3.6,g);box(.8,.1,.6,0x9a8a7a,-1.1,1.19,-3.5,g);
  for(let i=0;i<9;i++)R.i('sph',1+(i%3)*.22,1.08,-3.9+Math.floor(i/3)*.22,.09,.07,.08,[0xe8901a,0xf0a830,0xd8781a][i%3]);for(let i=0;i<5;i++)R.i('cyl',.4+i*.1,1.03+i*.02,-3.2,.08,.02,.08,R_GOLD);
  cyl(.05,1.1,R_BRONZE,0,1.56,-3.6,g);const WG=grp(0,2.1,-3.6,g);box(1.4,.05,.05,R_BRONZE,0,0,0,WG);const pans=[-1,1].map(s=>{const p=grp(s*.65,0,0,WG);cyl(.01,.5,0x6a5a3a,0,-.25,0,p);cyl(.2,.04,R_BRONZE,0,-.5,0,p);if(s<0)sph(.08,0xe8901a,0,-.45,0,p);else box(.12,.06,.12,R_GOLD,0,-.45,0,p);return p});
  bewegt(WG,t=>{WG.rotation.z=Math.sin(t*.9)*.16;pans.forEach(p=>p.rotation.z=-WG.rotation.z)});
  const rh=rroem(R,0,-5.1,0,0,{toga:1,bart:1,bartf:0x8a8a8a});armSchwung(rh,'ar',.9,.35,1.3);
  const gm=laGerm(R,.9,-1.9,Math.PI-.2,0,{bart:1,bartf:0xc89a4a},true);armSchwung(gm,'al',1,.3,1.3,1);box(.6,.12,.9,0x8a6a4a,0,-.75,.1,gm.ar);
  /* Karren der Germanen mit Fellen und Bernstein, zwei Rinder im Joch */
  const ka=karren(g,null);ka.position.set(-6.2,0,1.2);ka.rotation.y=Math.PI;sph(.7,0x7a5a3a,-.5,1.25,0,ka,1.25,.3,.9);sph(.6,0x9a8a7a,.6,1.35,.1,ka,1,.3,.8);sph(.5,0xd8d0c0,.1,1.5,-.2,ka,1,.25,.8);
  const bk=grp(.8,1.55,.3,ka);cyl(.3,.3,0xc9a46a,0,0,0,bk);for(let i=0;i<5;i++)sph(.09,[0xe8901a,0xf0a830][i%2],Math.cos(i*1.3)*.15,.17,Math.sin(i*1.3)*.15,bk);R.kasten(-6.4,1.2,3,1.9);
  [[-10.4,.5,0x6a4a32,0xa08060],[-10.4,1.9,0xd8d0c8,0xf0e8e0]].forEach(q=>{const o=laOchseM(g,q[2],q[3]);o.position.set(q[0],0,q[1]);o.rotation.y=Math.PI;leben(o);R.kasten(q[0]-.2,q[1],2.6,.9)});
  box(.24,.24,2.4,LA_HOLZD,-11.35,1.82,1.2,g);box(2.2,.1,.1,LA_HOLZD,-10.2,1.0,1.2,g);
  const gf=laGerm(R,-5.2,-.9,Math.PI/2+.3,1,{frau:1,lang:1,arme:.9},true);sph(.45,0x8a6a4a,0,1.4,.55,gf.g,1.1,.35,.7);
  const gk=laGerm(R,-8.2,-3,.6,2,{kind:1},true);armSchwung(gk,'ar',.4,.5,2.4);const hu=hundM(g);hu.position.set(-7,0,-3.6);hu.rotation.y=2.4;leben(hu);R.k(-7,-3.6,.5);
  const gw=laGerm(R,0,0,0,3,{arme:1.1,lang:1,frau:1});sph(.5,0x6a5a4a,0,1.5,.55,gw.g,1.2,.4,.7);laRunde(gw,pendel([[-7.6,4.4],[-3.4,4.4]],.55),.6,0);
  /* römischer Stand mit Sonnendach: Geschirr aus rotem Ton, Amphoren */
  tischL(g,6.4,-3.4,3,1.2,0x9a6a3a);R.kasten(6.4,-3.4,3,1.2);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(q=>{cyl(.07,2.8,LA_HOLZD,6.4+q[0]*1.7,1.4,-3.4+q[1]*1,g);R.k(6.4+q[0]*1.7,-3.4+q[1]*1,.2)});
  for(let i=0;i<4;i++)box(.86,.06,2.4,i%2?0xf2ece0:0xb8302a,5.1+i*.86,2.85,-3.4,g);
  for(let i=0;i<4;i++){for(let k=0;k<3;k++)R.i('cyl',5.3+i*.7,1.08+k*.1,-3.6,.26-k*.02,.1,.26-k*.02,0xb8442e)}for(let i=0;i<4;i++)R.i('cyl',5.4+i*.65,1.12,-2.95,.1,.18,.1,0xa83a28);
  const rf=rroem(R,6.4,-4.8,0,4,{frau:1,stola:0x3a6aa8});armSchwung(rf,'ar',.7,.35,1.5,1);
  [[8.8,-5.8],[9.6,-5],[8.2,-6.6],[9.8,-6.4]].forEach(q=>{amphore(q[0],q[1],g);R.k(q[0],q[1],.4)});kiste(8.6,-1.6,0xd8302a,g);R.k(8.6,-1.6,.7);fass(9.8,-2.4,0x8a5a32,g);R.k(9.8,-2.4,.45);
  /* Fellgestell der Germanen, Fellhaufen, Wassertrog für die Rinder; Römerin schaut sich Felle an */
  const FG=grp(-4.6,0,-7.6,g);[-1.6,1.6].forEach(x=>cyl(.1,2.6,LA_HOLZD,x,1.3,0,FG,true));box(3.6,.12,.12,LA_HOLZD,0,2.5,0,FG);[[-1,0x8a6a4a],[0,0xd8d0c0],[1,0x5a4a3a]].forEach(q=>{box(.9,1.3,.08,q[1],q[0],1.75,0,FG,true);box(.95,.1,.14,q[1],q[0],2.45,0,FG)});R.linie(-6.2,-7.6,-3,-7.6,.25);
  [[-7.4,-6.2,0x8a6a4a],[-7.8,-5.4,0x9a8a7a],[-7.2,-5.6,0x6a5a4a]].forEach((q,i)=>R.i('sph',q[0],.12+i*.12,q[1],.8,.12,.6,q[2],i));R.k(-7.5,-5.8,.9);
  trog(...R.P(-9.6,-4.4),R.ry+Math.PI/2);
  const rk=rroem(R,-4.2,-5.6,Math.PI+.2,2,{frau:1,stola:0xe0a030});armSchwung(rk,'ar',1.2,.3,1.2);
  /* Römische Waren: Weinfässer, Kisten, Säcke */
  [[5.2,-8.6],[6.2,-8.9],[7.2,-8.5]].forEach(q=>{fass(q[0],q[1],0x8a5a32,g);R.k(q[0],q[1],.45)});kiste(3.6,-8.4,0xe0a030,g);R.k(3.6,-8.4,.7);
  [[2.6,-7.4],[3.2,-6.8]].forEach(q=>{sph(.45,0xd8c090,q[0],.42,q[1],g,1,1.1,.9);sph(.16,0xd8c090,q[0],.92,q[1],g);R.k(q[0],q[1],.45)});
  /* Zöllner (Soldat) mit Wachstafel */
  const zo=laSoldat(R,4.2,3.4,.3,6,{},true);box(.5,.36,.05,0x8a6a3a,0,-.8,.2,zo.ar);armSchwung(zo,'ar',.9,.2,1);
  laRand(R,10,12.8,34,(x,z)=>z>4)}

/* ---------- 6. Kräuter- und Gemüsegarten (Eingang Süd) ---------- */
function laBeet(R,x,z,art){const g=R.g,w=3.4,d=1.3;box(w,.5,d,0x8a6a42,x,.25,z,g,true);box(w-.2,.06,d-.2,0x5a3e28,x,.5,z,g);R.kasten(x,z,w,d);
  for(let i=0;i<8;i++)for(let j=0;j<2;j++){const px=x-1.4+i*.4,pz=z-.27+j*.54,y=.53;
    if(art==='lav'){R.i('sph',px,y+.2,pz,.22,.2,.22,0x7a9a7a);R.i('con',px,y+.45,pz,.06,.3,.06,0x8a5ac8)}
    else if(art==='ros'){R.i('con',px,y+.35,pz,.16,.7,.16,0x4a6a52)}
    else if(art==='kohl'){if(i%2)continue;R.i('sph',px+.2,y+.2,pz,.32,.24,.32,0x7aa88a);R.i('sph',px+.2,y+.3,pz,.18,.16,.18,0xb8d8a8)}
    else if(art==='rkohl'){if(i%2)continue;R.i('sph',px+.2,y+.2,pz,.3,.24,.3,0x7a4a8a);R.i('sph',px+.2,y+.3,pz,.16,.15,.16,0x9a6aaa)}
    else if(art==='lauch'){R.i('cyl',px,y+.3,pz,.05,.6,.05,0xe8f0d8);R.i('con',px,y+.85,pz,.12,.5,.12,0x4a8a4a)}
    else if(art==='salbei'){R.i('sph',px,y+.15,pz,.2,.16,.2,0x9aaa8a)}
    else{R.i('blm',px,y+.15,pz,.18,.16,.12,0x5a8a3a,i);R.i('sph',px,y+.02,pz,.08,.08,.08,0x8a2a4a)}}}
function ortGarten(){const R=rahmen('Kräuter- und Gemüsegarten'),g=R.g;
  R.sch(0,0,11.2,0x8aa860,.02);R.sch(0,-.5,10.2,0x7e9e56,.035);
  /* Flechtzaun mit offenem Tor zum Weg */
  laZaunRing(R,0,0,10.2,Math.PI/2,3.2,true);[-1,1].forEach(s=>{const h=grp(s*1.6,0,10.07,g);box(1.5,1.0,.1,0x8a6a3e,-s*.75,.55,0,h,true);[.2,.9].forEach(y=>box(1.5,.1,.14,0x6a4a2a,-s*.75,y,0,h));h.rotation.y=-s*1.2});
  /* Wege aus Kies */
  box(1.4,.03,15,LA_KIES,0,.045,-1.5,g);box(16,.03,1.2,LA_KIES,0,.046,-1.9,g);
  /* Hochbeete */
  [[-5,-3.4,'lav'],[-5,-.4,'ros'],[-5,2.6,'kohl'],[5,-3.4,'lauch'],[5,-.4,'rkohl'],[5,2.6,'salbei'],[-5,5.4,'ruebe']].forEach(q=>laBeet(R,q[0],q[1],q[2]));
  /* Bohnen an Stangen */
  [[-.9,-7.4],[1.6,-7.6]].forEach(q=>{const b=grp(q[0],0,q[1],g);[0,1.57,3.14,4.71].forEach(a=>{const c=cyl(.04,2.8,0x8a6a4a,Math.cos(a)*.38,1.35,Math.sin(a)*.38,b);c.rotation.set(Math.sin(a)*.14,0,-Math.cos(a)*.14)});
    for(let i=0;i<14;i++){const a=i*1.57+.4,y=.3+(i/14)*2.2,r=.42-y*.13;R.i('sph',q[0]+Math.cos(a)*r,y,q[1]+Math.sin(a)*r,.2,.18,.2,i%3?0x4a9a40:0x5aa848);if(i%3===1)R.i('cyl',q[0]+Math.cos(a)*r,y-.15,q[1]+Math.sin(a)*r,.03,.3,.03,0x6aa848)}R.k(q[0],q[1],.6)});
  /* Schuppen mit Pultdach und Werkzeug */
  const SU=grp(-4.6,0,-7,g);box(3,2.2,2,LA_HOLZ,0,1.1,0,SU,true);const pd=box(3.5,.14,2.6,0x7a5230,0,2.4,0,SU,true);pd.rotation.x=.2;box(.9,1.8,.1,0x4a3220,.6,.9,1.03,SU);for(let i=0;i<5;i++)box(.06,2.1,.05,LA_HOLZD,-1.2+i*.6,1.05,1.03,SU);
  [-1.1,-.6].forEach((x,i)=>{const r=cyl(.035,1.8,0x8a6a4a,x,.9,1.2,SU);r.rotation.x=-.15;box(i?.5:.3,.08,.12,0x7a7a80,x,.06,1.06,SU)});R.kasten(-4.6,-7,3,2);
  katzeM(g,0xe0a050).position.set(-2.4,0,-6.2);R.k(-2.4,-6.2,.35);
  /* Bienenkörbe auf der Bank, Bienen fliegen */
  box(3.2,.12,.8,LA_HOLZ,4.8,.62,-7.2,g,true);[-1.3,1.3].forEach(x=>box(.14,.6,.7,LA_HOLZD,4.8+x,.3,-7.2,g));R.kasten(4.8,-7.2,3.2,.9);
  [3.8,4.8,5.8].forEach((x,k)=>{R.i('sph',x,.98,-7.2,.4,.48,.4,0xd8b058);R.i('cyl',x,.85,-7.2,.42,.06,.42,0xa8803a);R.i('cyl',x,1.08,-7.2,.37,.06,.37,0xa8803a);R.i('sph',x,.8,-6.82,.08,.06,.04,0x2a1a10);
    const bi=grp(x,1.2,-7.2,g),bs=[0,1,2,3].map(i=>sph(.06,i%2?0x2a1a10:0xf2c030,0,0,0,bi,1.4,1,1));bewegt(bi,t=>{bs.forEach((b,i)=>{const a=t*(2+i*.4)+i*1.6+k;b.position.set(Math.cos(a)*(.6+i*.15),.3+Math.sin(t*3+i)*.25,Math.sin(a)*(.5+i*.12)+.4)})})});
  /* Gärtnerin gießt, Junge jätet, Frau erntet Kohl, Mann mit Schubkarre, Imkerin */
  const gg=rroem(R,-2.6,-2.2,-Math.PI/2,6,{frau:1,tuch:0x8a5a9a,schuerze:1});const kn=grp(0,-.85,.25,gg.ar);cyl(.2,.42,R_TON,0,0,0,kn);cone(.06,.4,R_TON,0,.05,.3,kn).rotation.x=1.2;armSchwung(gg,'ar',1.1,.3,1.1);
  const ws=cyl(.03,1,0x8ac8f0,-3.4,.75,-2.2,g);bewegt(ws,t=>{const s=Math.max(0,Math.sin(t*1.1));ws.scale.set(.03,.2+s*.9,.03);ws.position.y=.55+s*.2});
  const jj=rroem(R,2.3,-2.8,Math.PI/2,2,{kind:1,sitzt:1});armSchwung(jj,'ar',1.2,.4,2.6);korb(2.4,-4.0,0x6a9a40,g);R.k(2.4,-4,.4);
  const kf=rroem(R,5.2,.95,Math.PI,3,{frau:1,schuerze:1});armSchwung(kf,'ar',1,.5,1.5);armSchwung(kf,'al',.9,.4,1.5,1);korb(7.1,1.0,0x7aa88a,g);R.k(7.1,1,.4);
  schubkarre(...R.P(-3.4,6.6),R.ry+.3,0x6a4a30);const sm=rroem(R,-5.6,7.2,Math.PI/2+.4,0,{bart:1,bartf:0x8a8a8a,hr:0x8a8a8a});armSchwung(sm,'ar',.6,.25,1);
  const im=rroem(R,2.9,-5.6,Math.atan2(4.8-2.9,-7.2+5.6),4,{frau:1,tuch:0xf2ece0});armSchwung(im,'al',1.4,.3,.9);
  fass(3.8,6.2,0x8a5a32,g);R.k(3.8,6.2,.45);cyl(.38,.05,0x4a8ad0,3.8,1.12,6.2,g);
  /* Blumen und Lavendel am Zaun */
  for(let i=0;i<60;i++){const a=i/60*6.283,q=9.2+(i%3)*.25,x=Math.cos(a)*q,z=Math.sin(a)*q;if(Math.abs(x)<2.6&&z>0)continue;if(Math.abs(x+4.6)<2.4&&Math.abs(z+7)<1.8)continue;if(Math.abs(x-4.8)<2.4&&Math.abs(z+7.2)<1.2)continue;
    if(i%3===0){R.i('sph',x,.22,z,.3,.24,.3,0x7a9a7a);R.i('con',x,.5,z,.06,.3,.06,0x8a5ac8)}else{const h=.35+nr()*.2;R.i('cyl',x,h/2,z,.025,h,.025,0x4a8a3a);R.i('blm',x,h+.04,z,.13,.1,.13,BLF[i%6])}}
  laRand(R,10.6,11.4,24)}

/* ---------- Gebiet bauen ---------- */
function etappeLand(){laPalisade();ortGutshof();ortWeinberg();ortLager();ortLimes();ortHandelstor();ortGarten()}
/* ---------- Teil 90-landschaft.js ---------- */
/* ==================== Etappe 4: Landschaft zwischen den Orten (Stadt, Hafen, Land), Kleinteile, Rand ==================== */
const SGX0=-190,SGZ0=-258,SGW=191,SGH=206,SG=new Uint8Array(SGW*SGH);
function sgMark(x,z,r){const i0=Math.max(0,Math.floor((x-r-SGX0)/2)),i1=Math.min(SGW-1,Math.ceil((x+r-SGX0)/2)),j0=Math.max(0,Math.floor((z-r-SGZ0)/2)),j1=Math.min(SGH-1,Math.ceil((z+r-SGZ0)/2));for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const cx=i*2+SGX0,cz=j*2+SGZ0;if((cx-x)*(cx-x)+(cz-z)*(cz-z)<=r*r)SG[j*SGW+i]=1}}
function sgFrei(x,z){const i=Math.round((x-SGX0)/2),j=Math.round((z-SGZ0)/2);return i>=0&&i<SGW&&j>=0&&j<SGH&&!SG[j*SGW+i]}
function sgFrei2(x,z){return EXTRAZONEN.every(e=>Math.hypot(x-e.x,z-e.z)>e.r+2)}
/* Landschafts-Art an einer Stelle: H Hafen (südlich des Flusses), S Stadt (Forum, Wohnen, Thermen), L Land (Bauen, Land, Norden) */
function lsArt(x,z){if(z>100||(z>88&&nassAbst(x,z)<0&&z>92))return 'H';const g=gebAn(x,z);if(g==='Hafen')return z>96?'H':'S';if(g==='Forum'||g==='Wohnen'||g==='Thermen')return z>-28?'S':'L';return 'L'}
/* Pappel (schmal, hoch, hellgrün) am Fluss */
function pappel(x,z,s){s=s||1;inst('cyl',x,1*s,z,.22*s,2*s,.22*s,0x8a7a62);inst('sph',x,5*s,z,1.3*s,4.2*s,1.3*s,0x6a9a44);inst('blm',x+.3*s,7.6*s,z,.8*s,1.6*s,.8*s,0x78a84c);if(KREISE)kreis(x,z,.45*s)}
/* Obstbaum mit roten Äpfeln */
function obstbaum(x,z,s){s=s||1;inst('cyl',x,1.1*s,z,.26*s,2.2*s,.26*s,0x6a4a32);inst('sph',x,3.2*s,z,2*s,1.6*s,2*s,0x5a9a3e);for(let i=0;i<6;i++){const a=i*1.05+x;inst('blm',x+Math.cos(a)*1.5*s,3*s+Math.sin(i*2.3)*.5*s,z+Math.sin(a)*1.5*s,.18*s,.18*s,.18*s,0xd8302a)}if(KREISE)kreis(x,z,.5*s)}
function lsBlume(x,z,k){const h=.3+nr()*.25;inst('cyl',x,h/2,z,.03,h,.03,0x3f8a3a);inst('blm',x,h+.04,z,.13,.09,.13,BLF[k==null?Math.floor(nr()*6):k])}
function lsGras(x,z,h){h=h||.6;inst('con',x,h/2,z,.09,h,.09,0x5a9a40)}
function lsBusch(x,z,s){s=s||1;inst('sph',x,.5*s,z,.85*s,.65*s,.85*s,[0x3f8a3a,0x4a9640,0x3a7a34][Math.floor(nr()*3)],nr()*3);inst('blm',x+.45*s,.55*s,z+.3*s,.55*s,.45*s,.55*s,0x56a04a);kreis(x,z,.75*s)}
function lsStein(x,z,s){s=s||.5;inst('sph',x,s*.3,z,s,s*.6,s*.85,[0xa8a090,0x9a948a,0xb8b0a0][Math.floor(nr()*3)],nr()*3)}
/* Weg-Pflaster-Rand der Stadt: Randsteine */
function etappe4(){
  /* ---- Sperr-Raster: Wege, Orte, Eingang, Festplatz, Wasser ---- */
  WEGE.forEach(s=>s.forEach(q=>sgMark(q[0],q[1],4.4)));EXTRAZONEN.forEach(e=>sgMark(e.x,e.z,e.r+3));sgMark(0,132,22);sgMark(0,144,16);sgMark(FEST.x,FEST.z,30);for(let z=TORZ-30;z<TORZ+12;z+=2)sgMark(0,z,8);
  WL.forEach(q=>q.s.forEach(p=>sgMark(p[0],p[1],q.w/2+3)));[HAF,WEI].forEach(E=>{for(let a=0;a<6.283;a+=.1)for(let q=0;q<1;q+=.15)sgMark(E.x+Math.cos(a)*E.rx*q,E.z+Math.sin(a)*E.rz*q,E.rx*.25+3)});
  sgMark(-27,96,12);
  /* ---- Flussufer: Steine, Schilf, Pappeln; Schilf und Seerosen am Weiher ---- */
  WL.forEach(q=>{const s=q.s,w=q.w;s.forEach((p,i)=>{if(i%2)return;const a=s[Math.max(0,i-1)],c=s[Math.min(s.length-1,i+1)],tx=c[0]-a[0],tz=c[1]-a[1],l=Math.hypot(tx,tz)||1,nx=-tz/l,nz=tx/l;[-1,1].forEach(sg=>{const x=p[0]+nx*sg*(w/2+1.6),z=p[1]+nz*sg*(w/2+1.6);if(wegAbstand(x,z)<2.5||Math.abs(x)>190||imEll(HAF,x,z,3))return;if(nr()<.45)lsStein(x,z,.4+nr()*.3);if(nr()<.5)for(let k=0;k<4;k++){const h=.8+nr()*.6;inst('con',x+(nr()-.5)*1.4,h/2,z+(nr()-.5)*1.4,.08,h,.08,0x6a9a48)}
      const x2=p[0]+nx*sg*(w/2+4.2),z2=p[1]+nz*sg*(w/2+4.2);if(i%14===0&&sgFrei(x2,z2)&&wegAbstand(x2,z2)>3.5&&Math.hypot(x2+27,z2-96)>14&&sgFrei2(x2,z2)){pappel(x2,z2,.9+nr()*.4);sgMark(x2,z2,2)}})})});
  schilfAm(WEI.x,WEI.z,WEI.rx+.6,0,6.283,40);for(let i=0;i<6;i++)seerose(WEI.x+(nr()-.5)*WEI.rx,WEI.z+(nr()-.5)*WEI.rz*.8,.8,i%2);
  /* ---- Kleinteile an Haupt- und Rundwegen: Bänke, Laternen, Amphoren, Meilensteine, Blumenkübel ---- */
  (function(){const nahe=(x,z)=>EXTRAZONEN.some(e=>Math.hypot(x-e.x,z-e.z)<e.r+3)||Math.hypot(x,z-132)<22;let n=0;
    NETZ.slice(0,1+RINGE.length).forEach((q,w)=>{for(let i=8;i<q.s.length-8;i+=(w?15:11)){const a=q.s[i-2],b=q.s[i+2],p=q.s[i],tx=b[0]-a[0],tz=b[1]-a[1],l=Math.hypot(tx,tz)||1,sd=n%2?1:-1,x=p[0]-tz/l*sd*(q.w/2+1.6),z=p[1]+tx/l*sd*(q.w/2+1.6);n++;
      if(z<TORZ+5||nahe(x,z)||wegAbstand(x,z)<1||imSee(x,z,2)||!sgFrei2(x,z)||colliders.some(c=>Math.hypot(c.x-x,c.z-z)<c.r+1))continue;const rot=Math.atan2(-tz,tx),f=n%8,art=lsArt(x,z);
      if(f===0||f===4)bankW(x,z,rot+(sd>0?Math.PI:0));
      else if(f===1||f===5){const g=grp(x,0,z);cyl(.12,3,R_BRONZE,0,1.5,0,g,true);const lm=new THREE.Mesh(gSph,new THREE.MeshBasicMaterial({color:0xfff0b8}));lm.scale.setScalar(.26);lm.position.y=3.2;g.add(lm);cyl(.38,.1,R_BRONZE,0,3,0,g);kreis(x,z,.3)}
      else if(f===2){amphore(x,z);if(art!=='L')amphore(x+.8,z+.4,null,.8)}
      else if(f===3){if(art==='L'){cyl(.45,1.8,R_STEIN,x,.9,z,scene,true);cyl(.55,.2,0xb8b0a0,x,.1,z,scene);kreis(x,z,.6)}else{cyl(.6,.7,R_TON,x,.35,z,scene,true);for(let k=0;k<5;k++)inst('blm',x+(nr()-.5)*.6,.85,z+(nr()-.5)*.6,.18,.14,.18,BLF[k%6]);kreis(x,z,.65)}}
      else if(f===6){if(art==='L')zypresse(x,z,.8);else{const g=grp(x,0,z);box(1.1,1.2,1.1,R_MARMOR,0,.6,0,g,true);cyl(.35,.25,0x6a6a6a,0,1.32,0,g);kreis(x,z,.7)}}
      else fass(x,z,0x8a5a32)}})})();
  fuellenRoemer();
  /* ---- Außenrand: bewaldete Hügel, Weinhänge, ferne Berge; im Süden jenseits der Mauer Felder und Bäume ---- */
  for(let z=-254;z<=146;z+=5+nr()*4){[-1,1].forEach(s=>{const x=s*(186-nr()*3);if(wegAbstand(x,z)<3.5||imSee(x,z,3))return;if(nr()<.6){baum(x,z,[0,1,0,5][Math.floor(nr()*4)],.9+nr()*.4)}else lsBusch(x,z,1.2)})}
  for(let x=-186;x<=186;x+=5+nr()*4){baum(x,GRENZE.z0+5+nr()*5,[0,1,0][Math.floor(nr()*3)],1+nr()*.4)}
  [[-232,-200,1.5],[-236,-90,1.2],[-230,20,1.1],[-226,120,1],[232,-190,1.5],[238,-80,1.3],[230,30,1],[228,120,1.1],[-130,-310,1.8],[-20,-330,2],[90,-320,1.9],[180,-300,1.6],[-150,210,1.3],[-40,220,1.1],[70,215,1.2],[170,205,1.4]].forEach(b=>{const s=b[2];inst('sphT',b[0],-4*s,b[1],26*s,13*s,20*s,[0x6a9a4a,0x5a8a40,0x7aa456][Math.floor(nr()*3)],nr()*3);for(let i=0;i<9;i++){const a=i*.7,q=10*s;inst('sph',b[0]+Math.cos(a)*q,7*s+Math.sin(i)*2*s,b[1]+Math.sin(a)*q*.7,3.4*s,3*s,3.4*s,[0x3f7a3a,0x4a8a44,0x356a32][i%3])}});
  for(let x=-180;x<=180;x+=9){const z=150+6+nr()*10;if(Math.abs(x)<14)continue;if(nr()<.5)baum(x,z,[0,5,1][Math.floor(nr()*3)],.9+nr()*.3);else{inst('box',x,.06,z+6,8,.1,5,[0xd8c060,0xc8b050,0x9aa850][Math.floor(nr()*3)],0)}}
  /* ---- Unterwuchs (locker, nur abseits der Wege) ---- */
  const zuf=(fn,anz,arten)=>{let k=0,tt=0;while(k<anz&&tt++<anz*14){const x=GRENZE.x0+6+nr()*(GRENZE.x1-GRENZE.x0-12),z=TORZ+5+nr()*(GRENZE.z1-TORZ-12);if(!sgFrei(x,z)||wegAbstand(x,z)<1.5||imSee(x,z,1.5))continue;if(arten.indexOf(lsArt(x,z))<0)continue;fn(x,z);k++}};
  zuf((x,z)=>inst('blm',x,.025,z,2.4+nr()*3,.06,1.8+nr()*2.4,[0x7aa44e,0x9ab85a,0x6a9a44,0x8aac50,0xa8b060][Math.floor(nr()*5)],nr()*3),320,'HSL');
  zuf((x,z)=>lsGras(x,z,.4+nr()*.4),320,'HSL');zuf((x,z)=>lsBlume(x,z),260,'HSL');zuf((x,z)=>lsStein(x,z,.3+nr()*.3),120,'HL');zuf((x,z)=>inst('box',x,.04,z,1.2+nr()*1.4,.08,1+nr(),[0xc8bca0,0xbcae90,0xd0c4a8][Math.floor(nr()*3)],nr()*3),160,'S')}
/* Gruppen zwischen den Orten (je Gebiet anders) */
function fuellenRoemer(){
  let ns=17122026;const nr=()=>{ns=(ns*16807)%2147483647;return(ns-1)/2147483646};
  const belegt=[],zaehl={},ORTE2=EXTRAZONEN.concat([{x:0,z:132,r:22},{x:0,z:TORZ,r:12},{x:-27,z:96,r:12}]);
  const platz=(x,z,r)=>z>TORZ+5+r*.5&&z<GRENZE.z1-6-r*.5&&x>GRENZE.x0+4+r&&x<GRENZE.x1-4-r&&wegAbstand(x,z)>r+.8&&!imSee(x,z,r+1.5)&&!ORTE2.some(e=>Math.hypot(e.x-x,e.z-z)<e.r+r*.8)&&!belegt.some(b=>Math.hypot(b[0]-x,b[1]-z)<b[2]+r*.9)&&
    !colliders.some(c=>Math.hypot(c.x-x,c.z-z)<c.r+r*.75)&&!sperrKaesten.some(k=>Math.hypot(k.x-x,k.z-z)<Math.hypot(k.hb,k.ht)+r*.8)&&!sperrLinien.some(q=>{const vx=q.x2-q.x1,vz=q.z2-q.z1,l=vx*vx+vz*vz||1;let t=((x-q.x1)*vx+(z-q.z1)*vz)/l;t=t<0?0:t>1?1:t;return Math.hypot(x-q.x1-vx*t,z-q.z1-vz*t)<r*.8});
  const streu=(x,z,r,n,fn)=>{for(let i=0;i<n;i++){const a=nr()*6.283,q=Math.sqrt(nr())*r;fn(x+Math.cos(a)*q,z+Math.sin(a)*q,i)}};
  const steh=(fn,x,z,rot,sk,r,arg)=>{const t=fn(scene,arg);t.position.set(x,0,z);t.rotation.y=rot;t.scale.setScalar(sk);lebendig.push({o:t,ph:nr()*6});kreis(x,z,r);return t};
  const still=(fn,x,z,rot,sk,r,arg)=>{const t=fn(scene,arg);t.position.set(x,0,z);t.rotation.y=rot;t.scale.setScalar(sk);delete t.userData.anim;kreis(x,z,r);return t};
  /* Stadthaus mit Ziegeldach (Front zum Weg), wahlweise mit Laden oder Balkon */
  const stadthaus=(x,z,k,r)=>{const w=5+(k%3)*1.2,d=4.4+(k%2)*.8,h=3.2+(k%4===0?2.6:0),wa=[R_PUTZ,0xf0e2c4,0xe8cfa0,0xf2ead8,0xe6c8a8][k%5];const g=roemHaus(scene,x,z,w,d,h,{rot:r,wand:wa});
    if(k%3===0){box(w*.6,.1,1.4,0x8a5a32,0,2.4,d/2+.7,g);[-1,1].forEach(s=>box(.1,2.4,.1,0x6a4220,s*w*.28,1.2,d/2+1.3,g))}
    if(k%3===1){box(w,.14,1.2,0x9a6a3a,0,h*.72,d/2+.6,g);for(let i=0;i<3;i++)sph(.22,BLF[(k+i)%6],-w*.3+i*w*.3,h*.72+.3,d/2+1,g)}
    if(k%4===0)box(.5,.5,.5,0x6a6a6a,w*.3,h+1.2,-d*.2,g);sperrKasten(x,z,w+.3,d+.3,r)};
  const G=[
   /* Name, Radius, Mindestabstand gleicher Art, Gebiete (H Hafen, S Stadt, L Land), Bauplan */
   ['haeuserreihe',8,24,'S',(x,z,k)=>{const r=zumWeg(x,z),c=Math.cos(r),s=Math.sin(r);[-1,0,1].slice(k%2,3).forEach((q,i)=>stadthaus(x+c*q*5.6,z-s*q*5.6,k+i,r));streu(x,z,6,5,(a,b,i)=>{if(i%2)amphore(a,b,null,.8);else lsBlume(a,b)})}],
   ['stadthaus',5,14,'SH',(x,z,k)=>{stadthaus(x,z,k,zumWeg(x,z));const r=zumWeg(x,z);zypresse(x+Math.cos(r)*3.8,z-Math.sin(r)*3.8,.7)}],
   ['gaertchen',5,30,'S',(x,z,k)=>{steinmauer(x-4,z-3,x+4,z-3,.9);steinmauer(x-4,z-3,x-4,z+3,.9);steinmauer(x+4,z-3,x+4,z+3,.9);streu(x,z,3,6,(a,b,i)=>i%3?lsBlume(a,b):inst('sph',a,.35,b,.5,.4,.5,0x4a8a3a));zypresse(x-2.6,z-1.6,.8);zypresse(x+2.6,z-1.6,.8);if(k%2){const g=grp(x,0,z);cyl(.8,.5,R_MARMOR,0,.25,0,g,true);cyl(.65,.1,0x5aa0d0,0,.5,0,g);kreis(x,z,.9)}}],
   ['statue',3,40,'S',(x,z,k)=>{const g=grp(x,0,z);box(1.6,1.6,1.6,R_MARMOR,0,.8,0,g,true);box(1.8,.2,1.8,0xd8d0c0,0,1.65,0,g);const m=roemer(0,0,zumWeg(x,z),k,{toga:k%2===0,frau:k%2===1,arme:k%3?0:1.2},g);m.g.position.y=1.75;m.g.traverse(o=>{if(o.isMesh)o.material=mat(k%3===2?R_BRONZE:0xe8e2d4)});kreis(x,z,1.2);streu(x,z,2.4,5,(a,b)=>lsBlume(a,b))}],
   ['platanenplatz',6,34,'S',(x,z,k)=>{platane(x,z,.9+nr()*.3);bankW(x+2.4,z+1.4,0);bankW(x-2.2,z-1.6,Math.PI);if(k%2)steh(p=>gansM(p),x+3,z-2,nr()*6,1,.4);else steh((p,f)=>katzeM(p,f),x-2.6,z+2,nr()*6,1,.4,[0x5a5a60,0xd89a4a,0x2a2a2a][k%3])}],
   ['marktstand',4,30,'SH',(x,z,k)=>{const r=zumWeg(x,z),g=grp(x,0,z);g.rotation.y=r;box(3,1,1.2,R_HOLZ,0,.5,0,g,true);[-1,1].forEach(s=>cyl(.07,2.6,0x6a4220,s*1.4,1.3,-.5,g));const da=box(3.4,.08,1.8,[0xd8302a,0xe0a030,0x3a6aa8][k%3],0,2.6,.1,g);da.rotation.x=.2;for(let i=0;i<5;i++)sph(.2,[0xd8302a,0xe0a030,0x6a8a3a,0x8a4a8a,0xf2e0a0][(i+k)%5],-1.1+i*.55,1.15,0,g);roemer(0,-1.2,0,k+2,{frau:k%2===0,schuerze:1},g);sperrKasten(x,z,3.2,2.8,r)}],
   ['amphorenstapel',3,26,'HS',(x,z,k)=>{for(let i=0;i<5;i++)amphore(x+(i%3)*.75-.75,z+Math.floor(i/3)*.8,null,.85);inst('box',x,.04,z+.3,3,.08,2.2,0xb8a888,0)}],
   ['karren',4,40,'HSL',(x,z,k)=>{const r=nr()*6,g=karren(scene,['amphoren','saecke','heu','steine'][k%4]);g.position.set(x,0,z);g.rotation.y=r;sperrKasten(x+Math.cos(r)*.8,z-Math.sin(r)*.8,4.4,1.8,r);if(k%2)steh(eselM,x-Math.sin(r)*2.4,z-Math.cos(r)*2.4,r,1,.8)}],
   ['netze',4,60,'H',(x,z)=>{const r=zumWeg(x,z),g=grp(x,0,z);g.rotation.y=r;[-1.6,1.6].forEach(q=>cyl(.08,2.2,0x6a5a4a,q,1.1,0,g,true));box(3.4,.06,.06,0x6a5a4a,0,2.1,0,g);for(let i=0;i<6;i++)box(.5,1.4,.04,0x8a7a5a,-1.3+i*.52,1.35,0,g);sperrKasten(x,z,3.6,.6,r);korb(x+1,z+1,0x8aa0a8)}],
   ['boot',4,60,'H',(x,z,k)=>{const r=nr()*6,g=grp(x,0,z);g.rotation.y=r;const b=sph(1,[0x8a5a32,0x6a4a2a][k%2],0,.35,0,g,2.2,.5,.8);b.rotation.x=Math.PI;sperrKasten(x,z,4.6,1.8,r)}],
   ['obstwiese',7,40,'L',(x,z)=>{for(let i=0;i<5;i++){const a=i*1.26+nr()*.3,q=i?3.6:0;obstbaum(x+Math.cos(a)*q,z+Math.sin(a)*q,.8+nr()*.3)}streu(x,z,6,10,(a,b)=>lsBlume(a,b))}],
   ['hain',7,26,'L',(x,z,k)=>{const n=4+Math.floor(nr()*4);for(let i=0;i<n;i++){const a=i*1.9+nr(),q=i?2.6+nr()*3:0;baum(x+Math.cos(a)*q,z+Math.sin(a)*q,[0,1,0,1,5][(i+k)%5],.8+nr()*.45)}streu(x,z,6,8,(a,b,i)=>i%2?lsBusch(a,b,.7):lsBlume(a,b))}],
   ['feld',7,36,'L',(x,z,k)=>{const r=nr()*.6-.3,c=Math.cos(r),s=Math.sin(r),F=[0xe0c050,0xd8b848,0x8ab04a,0xc8a850][k%4];inst('box',x,.05,z,10,.1,7,0x8a6a42,r);for(let i=0;i<8;i++){const u=-4.2+i*1.2;inst('box',x+c*u,.45,z-s*u,1.15,.8,6.4,F,r);inst('box',x+c*u,.9,z-s*u,.9,.12,6.2,dk(F,1.08),r)}for(let i=0;i<4;i++)inst('box',x+c*(i-1.5)*4+s*4.6,.35,z-s*(i-1.5)*4+c*4.6,4,.7,.5,0x9a8a6a,r);sgMark(x,z,7)}],
   ['heuhaufen',4,40,'L',(x,z)=>{for(let i=0;i<3;i++){const a=i*2.1,q=i?1.8:0;inst('con',x+Math.cos(a)*q,.9,z+Math.sin(a)*q,1.2,1.8,1.2,0xe0c050,0);kreis(x+Math.cos(a)*q,z+Math.sin(a)*q,1)}}],
   ['schafe',6,60,'L',(x,z,k)=>{const n=4+k%3;for(let i=0;i<n;i++){const a=i*1.4+nr(),q=i?1.8+nr()*2.4:0;if(i===0)steh(schaf,x,z,nr()*6,1,.7);else if(i%3===2)still(lamm,x+Math.cos(a)*q,z+Math.sin(a)*q,nr()*6,1,.5);else still(schaf,x+Math.cos(a)*q,z+Math.sin(a)*q,nr()*6,1,.7)}roemer(x+3.6,z+1,nr()*6,k,{hut:'hut',s:1.25});kreis(x+3.6,z+1,.6)}],
   ['kuehe',6,70,'L',(x,z,k)=>{for(let i=0;i<3;i++){const a=i*2.1+nr(),q=i?2.4:0;(i?still:steh)(kuhM,x+Math.cos(a)*q,z+Math.sin(a)*q,nr()*6,.9,1.1)}streu(x,z,4,6,(a,b)=>lsGras(a,b,.7))}],
   ['gaense',4,50,'SL',(x,z)=>{for(let i=0;i<4;i++){const a=i*1.6+nr(),q=i?1+nr():0;(i?still:steh)(gansM,x+Math.cos(a)*q,z+Math.sin(a)*q,nr()*6,1,.35)}}],
   ['gehoeft',7,46,'L',(x,z,k)=>{const r=zumWeg(x,z);const g=roemHaus(scene,x,z,6,4.6,3,{rot:r,wand:[0xe8d8b8,0xf0e2c4][k%2]});sperrKasten(x,z,6.3,4.9,r);const c=Math.cos(r),s=Math.sin(r);holzstapel(x+c*4.4,z-s*4.4,r);kreis(x+c*4.4,z-s*4.4,1.2);steh(henneM,x-c*4+s*3,z+s*4+c*3,nr()*6,1,.3);steh(hahnM,x-c*3+s*3.6,z+s*3+c*3.6,nr()*6,1,.3);brunnenM(scene,x-c*4.6-s*2,z+s*4.6-c*2,.7);kreis(x-c*4.6-s*2,z+s*4.6-c*2,1)}],
   ['schrein',3,60,'SL',(x,z,k)=>{const g=grp(x,0,z);box(1.4,1.2,1.4,R_STEIN,0,.6,0,g,true);box(1.6,.2,1.6,0xb8b0a0,0,1.3,0,g);const f=grp(0,1.4,0,g);[0,1,2].forEach(i=>sph(.12,0xff9a2a,0,i*.1,0,f));f.userData.keep=1;bewegt(f,t=>{f.scale.y=1+Math.sin(t*9+x)*.3});kreis(x,z,1);streu(x,z,2.2,4,(a,b)=>lsBlume(a,b))}],
   ['felsgruppe',5,40,'L',(x,z)=>{for(let i=0;i<4;i++){const a=i*1.5+nr(),q=i?1.6+nr()*2:0;fels(x+Math.cos(a)*q,z+Math.sin(a)*q,.7+nr()*1)}streu(x,z,4.5,6,(a,b,i)=>i%2?lsGras(a,b):lsBlume(a,b))}],
   ['huegel',7,36,'L',(x,z)=>{const rx=5+nr()*2,h=1.4+nr()*1.2;inst('sphT',x,-.5,z,rx,h,rx*.8,[0x86ac58,0x7aa452,0x8eb460][Math.floor(nr()*3)],nr()*3);kreis(x,z,rx*.82);for(let i=0;i<3;i++){const a=i*2.1+nr(),q=rx*.4;inst('sph',x+Math.cos(a)*q,h*.6+.4,z+Math.sin(a)*q*.8,1,1.1,1,0x4a8a3a)}if(nr()<.5)zypresse(x+rx*.3,z-rx*.2,.9)}],
   ['buesche',5,14,'HSL',(x,z,k)=>{streu(x,z,4,5,(a,b)=>lsBusch(a,b,.6+nr()*.5));streu(x,z,4.4,8,(a,b,i)=>i%3?lsBlume(a,b):lsGras(a,b))}],
   ['zypressenreihe',6,30,'SL',(x,z)=>{const r=zumWeg(x,z)+Math.PI/2,c=Math.cos(r),s=Math.sin(r);for(let i=-2;i<=2;i++)zypresse(x+c*i*2.4,z-s*i*2.4,.8+nr()*.3)}],
   ['waeldchen',5,16,'L',(x,z,k)=>{for(let i=0;i<4;i++){const a=i*1.6+nr(),q=i?2+nr()*1.6:0;baum(x+Math.cos(a)*q,z+Math.sin(a)*q,[0,1,5,0][(i+k)%4],.75+nr()*.35)}streu(x,z,4.5,5,(a,b,i)=>i%2?lsBusch(a,b,.6):lsBlume(a,b))}],
   ['blumenwiese',5,14,'HSL',(x,z,k)=>{streu(x,z,4.5,22,(a,b,i)=>i%4?lsBlume(a,b,(i+k)%6):lsGras(a,b,.5))}]];
  let k=0;
  for(const[name,r,ab,gb,fn] of G){zaehl[name]=[];const off=nr()*5;for(let z=TORZ+6+off;z<GRENZE.z1;z+=5)for(let x=GRENZE.x0+4+off;x<GRENZE.x1;x+=5){const xx=x+(nr()-.5)*3.6,zz=z+(nr()-.5)*3.6;if(gb.indexOf(lsArt(xx,zz))<0||zaehl[name].some(q=>Math.hypot(q[0]-xx,q[1]-zz)<ab)||!platz(xx,zz,r))continue;try{fn(xx,zz,k++)}catch(e){console.error('fuellen '+name,e)}belegt.push([xx,zz,r]);zaehl[name].push([xx,zz]);sgMark(xx,zz,r)}}
  window.__fuellen=Object.fromEntries(Object.entries(zaehl).map(e=>[e[0],e[1].length]));
  /* Blumen und Gras an den Wegrändern */
  NETZ.forEach((q,w)=>{for(let i=3;i<q.s.length-3;i+=4){const a=q.s[i-1],b=q.s[i+1],p=q.s[i],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,sd=(i/4+w)%2?1:-1,x=p[0]-(b[1]-a[1])/l*sd*(q.w/2+1),z=p[1]+(b[0]-a[0])/l*sd*(q.w/2+1);
    if(z<TORZ+4||wegAbstand(x,z)<.4||imSee(x,z,1)||ORTE2.some(e=>Math.hypot(e.x-x,e.z-z)<e.r))continue;for(let j=0;j<3;j++){const a2=x+(nr()-.5)*1.3,b2=z+(nr()-.5)*1.3;if(j===0)lsGras(a2,b2,.45);else lsBlume(a2,b2)}}});
}
/* ==================== Etappe 5: Bewegung, Menschen und Tiere auf den Wegen, Schiffe auf dem Fluss ==================== */
/* Mensch (römische Kleidung) geht auf Bahn B */
function wandeltR(B,v,ph,k,o){const w=grp(0,0,0);const m=roemer(0,0,Math.PI/2,k,Object.assign({s:1.25},o),w);
  vmVerschm(m.bl);m.bl.userData.frei=1;vmVerschm(m.br);m.br.userData.frei=1;vmVerschm(m.g);
  w.userData.anim=t=>{const q=Math.sin(t*6+ph)*.7;m.bl.rotation.x=q;m.br.rotation.x=-q};fahren(w,B,v,ph*B.L/6.3);return w}
function storch(cx,cz,r,y,ph,sp){return flieger(cx,cz,r,y,ph,sp,0xf6f6f2,0x2a2a2a)}
function etappe5(){
  /* ---- Wolken ---- */
  for(let i=0;i<7;i++){const g=grp(0,48+nr()*10,0);for(let k=0;k<2;k++)sph(1,0xffffff,(k-.5)*4+nr()*2,nr()*1.5,(nr()-.5)*4,g,5+nr()*2,2+nr(),3+nr()*2);const x0=nr()*600,z=-240+nr()*400,v=1.2+nr()*1.4;bewegt(g,t=>{g.position.x=((x0+t*v)%600+600)%600-300;g.position.z=z})}
  /* ---- Störche und Schwalben ---- */
  [[-100,-60,30,14,0,.28],[90,-110,28,13,2,.3],[40,110,26,12,4,.33],[130,40,24,15,1,.3],[-140,40,26,12,5,.32],[-40,-150,30,13,1,.27]].forEach(f=>storch(f[0],f[1],f[2],f[3],f[4],f[5]));
  [[0,60,18,9,0,.6],[-80,10,16,8,2,.7],[110,-20,20,10,1,.65],[-60,120,18,9,3,.6]].forEach(f=>flieger(f[0],f[1],f[2],f[3],f[4],f[5],0x2a2a3a,0xd8d8e0));
  /* ---- Wege für Menschen und Tiere ---- */
  const NS=NETZ.slice(0,1+RINGE.length).map(q=>q.s.filter(p=>p[1]>TORZ+4&&p[1]<GRENZE.z1-8&&nassAbst(p[0],p[1])>.5));
  const lauf=r=>{let best=[],cur=[];r.forEach((p,i)=>{if(i&&Math.hypot(p[0]-r[i-1][0],p[1]-r[i-1][1])>3){if(cur.length>best.length)best=cur;cur=[]}cur.push(p)});return cur.length>best.length?cur:best};const teil=(r,a,b)=>{r=lauf(r);return r.slice(Math.floor(a*r.length),Math.floor(b*r.length))};
  const mitteZ=r=>r.reduce((a,p)=>a+p[1],0)/Math.max(1,r.length);
  /* ---- Römerinnen und Römer unterwegs ---- */
  /* Wendepunkte nicht direkt an einer Brücke (sonst streift die Figur beim Umdrehen die Brüstung) */
  const brEnde=r=>{const nah=p=>BRUECKEN.some(b=>Math.hypot(p[0]-b.x,p[1]-b.z)<b.L/2+5);let a=0,e=r.length;while(a<e&&nah(r[a]))a++;while(e>a&&nah(r[e-1]))e--;return r.slice(a,e)};
  let k=0;NS.forEach((r,i)=>{r=brEnde(lauf(r));if(r.length<12)return;const B=pendel(r,i?1.1:1.3);const anz=i===0?7:(r.length>110?3:2);for(let j=0;j<anz;j++){const q=(k+j)%7;wandeltR(B,1.7+((k+j)%3)*.4,j*2.1+i,k+j,q===0?{toga:1}:q===1?{frau:1,stola:TUNIKA[(k+3)%8]}:q===2?{kind:1}:q===3?{frau:1,tuch:0xf2ece0,korb:1}:q===4?{kind:1,frau:1}:q===5?{bart:1,bartf:0x6b4626}:{});k++}});
  /* ---- Soldatentrupp (ohne Waffen) auf den Wegen im Norden ---- */
  (function(){const nord=NS.map((r,i)=>[lauf(r),i]).filter(q=>q[0].length>40&&mitteZ(q[0])<-70);nord.slice(0,2).forEach((q,i)=>{const B=pendel(teil(q[0],.1,.9),1.2);for(let j=0;j<4;j++)wandeltR(B,1.6,i*3+j*.35,j,{soldat:1})})})();
  /* ---- Karren mit Esel oder Ochse, Reiterinnen und Reiter ---- */
  NS.forEach((r,i)=>{r=lauf(r);if(r.length<60||i%2)return;const B=pendel(teil(r,.1,.9),1.3);const w=grp(0,0,0),q=grp(0,0,0,w);q.rotation.y=0;const c=karren(q,['amphoren','saecke','heu','steine'][i%4]);c.position.x=-1.4;const t=(i%4?eselM:kuhM)(q);t.position.x=2.4;t.scale.setScalar(i%4?1:.85);const f=roemer(1.2,1.1,Math.PI/2,i,{s:1.1},q);
    vmVerschm(q);w.userData.anim=tt=>{if(t.userData.anim)t.userData.anim(tt)};fahren(w,B,1.5,i*5)});
  NS.forEach((r,i)=>{r=lauf(r);if(r.length<80||i%3!==1)return;const B=pendel(teil(r,.2,.8),1.4);const w=grp(0,0,0),p=pferdM(w,[0x8a5a32,0x3a2a22,0xf4f2ee][i%3],0x2a2018);const m=roemer(0,0,Math.PI/2,i+1,{sitzt:1,s:1,frau:i%2===0},w);m.g.position.set(0,1.1,0);w.userData.anim=t=>{if(p.userData.anim)p.userData.anim(t)};fahren(w,B,2.6,i*3)});
  /* ---- Gänse, Hunde und Katzen streifen umher ---- */
  NS.forEach((r,i)=>{r=lauf(r);if(r.length<30)return;if(i%3===0)streif(gansM,pendel(teil(r,.1,.4),1.9),.9,i,1);else if(i%3===1)streif(hundM,pendel(teil(r,.3,.7),1.9),1.6,i*2,1);else streif(p=>katzeM(p,[0x5a5a60,0xd89a4a,0x2a2a2a][i%3]),pendel(teil(r,.5,.9),2),1.1,i,1)});
  /* Gans Gisela watschelt auf dem Hauptweg beim Eingang */
  (function(){const E=pendel(NS[0].filter(p=>p[1]<130&&p[1]>104),2.4);const w=grp(0,0,0),q=gansM(w);q.scale.setScalar(1.6);w.userData.anim=t=>{if(q.userData.anim)q.userData.anim(t)};fahren(w,E,1.2,E.L*.35)})();
  /* ---- Schiffe auf dem Fluss (nur zwischen den Brücken) ---- */
  (function(){const s=WL[0].s,abschnitt=(a,b)=>s.filter(p=>p[0]>a&&p[0]<b);
    const B1=pendel(abschnitt(-124,-52),-1.2);const hs=handelsschiff(null,.7);scene.add(hs);fahren(hs,B1,1.1,0);
    const B2=pendel(abschnitt(22,128),2.2);for(let i=0;i<2;i++){const b=flussboot(scene,i);fahren(b,B2,1.6,i*B2.L/2)}
    const B3=pendel(abschnitt(160,198),-1.8);const b3=flussboot(scene,2);fahren(b3,B3,1.4,0);
    /* Enten auf dem Weiher */
    for(let i=0;i<3;i++){const e=grp(0,0,0);sph(.3,0x8a6a4a,0,.25,0,e,1.4,.7,.9);sph(.18,0x2a6a3a,.35,.5,0,e);cone(.07,.18,0xe8a030,.52,.48,0,e).rotation.z=-Math.PI/2;schwimm(e,WEI.x,WEI.z,WEI.rx*.5,WEI.rz*.5,.25+i*.05,i*2.1,.15)}})();
}
/*@@TEILE-ENDE@@*/
function bewegteVerschmelzen(){if(typeof ausgang==='object'&&ausgang.fl)ausgang.fl.forEach(f=>{f.userData.frei=1});const snap=()=>{const M=new Map();scene.traverse(o=>{const m=o.material,e=m&&!Array.isArray(m)?m:null;M.set(o,[o.position.x,o.position.y,o.position.z,o.rotation.x,o.rotation.y,o.rotation.z,o.scale.x,o.scale.y,o.scale.z,o.visible?1:0,e&&e.color?e.color.getHex():0,e?e.opacity:1,e&&e.emissive?e.emissive.getHex():0].join(','))});return M};
  const A=snap();[.31,1.73,3.9,6.27,11.3,17.9].forEach(t=>lebendig.forEach(l=>{try{if(l.o.userData.anim)l.o.userData.anim(t+l.ph)}catch(e){}}));
  const B=snap();let n=0;B.forEach((v,o)=>{if(A.has(o)&&A.get(o)!==v&&!o.userData.keep&&!o.userData.anim){o.userData.frei=1;n++}});
  const L=[];scene.traverse(o=>{if(o!==scene&&!o.isMesh&&o.userData&&(o.userData.keep||o.userData.anim||o.userData.frei)){let d=0;for(let a=o;a;a=a.parent)d++;L.push([d,o])}});
  L.sort((a,b)=>b[0]-a[0]).forEach(q=>vmVerschm(q[1]));
  /* kleine bewegte Teile weit weg von der Spielfigur nicht zeichnen (wie FERNLEBEN der Engine) */
  scene.updateMatrixWorld(true);const schon=new Set();lebendig.forEach(l=>{if(l.o&&l.o.isObject3D)schon.add(l.o)});const R=[],bx=new THREE.Box3(),sp=new THREE.Sphere();
  L.forEach(q=>{const o=q[1];for(let a=o.parent;a&&a!==scene;a=a.parent)if(a.userData&&(a.userData.keep||a.userData.anim||a.userData.frei)||schon.has(a))return;if(schon.has(o))return;bx.setFromObject(o);if(bx.isEmpty())return;bx.getBoundingSphere(sp);if(sp.radius>2.5||o.userData.fahrt)return;o.userData.fernR=1;const f={o,x:sp.center.x,z:sp.center.z,fern:true};let ext=o.visible;Object.defineProperty(o,'visible',{configurable:true,get(){return ext&&f.fern},set(v){ext=v}});R.push(f)});
  let ti=0;lebendig.push({o:{userData:{anim:()=>{if(++ti%6)return;const px=spieler.position.x,pz=spieler.position.z,w=(dist>35?FERNLEBEN:85);R.forEach(r=>{r.fern=Math.hypot(r.x-px,r.z-pz)<w})}}},ph:0});return [n,R.length]}
function weltBauen(){
{const H=NETZ[0].s;wegX=z=>{if(z>=H[0][1])return H[0][0];for(let i=1;i<H.length;i++){const a=H[i-1],b=H[i];if(z<=a[1]&&z>=b[1])return a[0]+(b[0]-a[0])*((a[1]-z)/((a[1]-b[1])||1))}return 0}}
/* Leistung: gröbere Grundformen (Kugel 9x6, Zylinder 8, Kegel 7) für alle Teile dieser Welt */
gSph.copy(new THREE.SphereGeometry(1,9,6));gCyl.copy(new THREE.CylinderGeometry(1,1,1,8));gCone.copy(new THREE.ConeGeometry(1,1,7));
FARBEN={boden:GRAS,pfad:0xc8b48a,platz:0xd8c8a4,gehege:0x9ab070};
etappe1();
try{startplatzBeleben()}catch(e){console.error('Fehler in startplatzBeleben:',e)}
/* Gebiete: ein Fehler in einem Gebiet hält die anderen nicht auf (Meldung in der Konsole) */
['etappeHafen','etappeForum','etappeWohnen','etappeThermen','etappeBauen','etappeLand','etappe4','etappe5'].forEach(n=>{if(typeof window[n]==='function'){try{window[n]()}catch(e){console.error('Fehler in '+n+':',e)}}});
spotWasser();
instFlush();
kleinteileVereinfachen();
bewegteVerschmelzen();
personenZellen();
window.__weltTeile=new Set(scene.children);
}
/* Leistung: unbewegte Teile aller Figuren je Zelle zu einem Block verschmelzen; Blöcke weit weg von der Spielfigur nicht zeichnen */
function personenZellen(){scene.updateMatrixWorld(true);const PR=/pruefung/.test(location.search),PS=window.__personenStatisch=[],Z=55,gr={},alt=[],frei=o=>o.userData&&(o.userData.keep||o.userData.anim||o.userData.frei);
  scene.traverse(p=>{if(!p.userData||!p.userData.person)return;for(let a=p;a;a=a.parent)if(frei(a))return;
    p.traverse(m=>{if(!m.isMesh||m.isInstancedMesh||!m.visible)return;for(let a=m;a&&a!==p;a=a.parent)if(frei(a)||!a.visible)return;const mt=m.material;if(Array.isArray(mt)||mt.transparent||mt.map||!mt.color)return;
      const g=m.geometry.clone();g.applyMatrix4(m.matrixWorld);const n=g.attributes.position.count,ca=new Float32Array(n*3);for(let i=0;i<n;i++){ca[i*3]=mt.color.r;ca[i*3+1]=mt.color.g;ca[i*3+2]=mt.color.b}g.setAttribute('color',new THREE.BufferAttribute(ca,3));
      if(PR&&/^(Box|Cylinder)(Buffer)?Geometry$/.test(m.geometry.type)){const gg=m.geometry;gg.computeBoundingBox();const bb=gg.boundingBox,ww=bb.clone().applyMatrix4(m.matrixWorld);if(!(ww.max.y<.23||ww.min.y>1.2))PS.push({w:ww,bb:bb.clone(),inv:new THREE.Matrix4().copy(m.matrixWorld).invert(),farbe:mt.color.getHexString()})}
      const w=new THREE.Vector3();m.getWorldPosition(w);const k=Math.floor(w.x/Z)+'|'+Math.floor(w.z/Z);(gr[k]=gr[k]||{x:0,z:0,n:0,l:[]}).l.push(g);gr[k].x+=w.x;gr[k].z+=w.z;gr[k].n++;alt.push(m)})});
  const mat2=window.__VMAT=window.__VMAT||new THREE.MeshLambertMaterial({vertexColors:true}),B=[];
  for(const k in gr){const q=gr[k];let nv=0,ni=0;q.l.forEach(g=>{nv+=g.attributes.position.count;ni+=g.index?g.index.count:g.attributes.position.count});
    const P=new Float32Array(nv*3),N=new Float32Array(nv*3),C=new Float32Array(nv*3),I=new Uint32Array(ni);let vo=0,io=0;
    q.l.forEach(g=>{const c=g.attributes.position.count;P.set(g.attributes.position.array,vo*3);N.set(g.attributes.normal.array,vo*3);C.set(g.attributes.color.array,vo*3);
      if(g.index){const ix=g.index.array;for(let j=0;j<ix.length;j++)I[io+j]=ix[j]+vo;io+=ix.length}else{for(let j=0;j<c;j++)I[io+j]=vo+j;io+=c}vo+=c;g.dispose()});
    const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(P,3));G.setAttribute('normal',new THREE.BufferAttribute(N,3));G.setAttribute('color',new THREE.BufferAttribute(C,3));G.setIndex(new THREE.BufferAttribute(I,1));G.computeBoundingSphere();
    const mm=new THREE.Mesh(G,mat2);mm.castShadow=true;mm.userData.keep=1;mm.userData.fernR=1;scene.add(mm);B.push({o:mm,x:q.x/q.n,z:q.z/q.n})}
  alt.forEach(m=>{if(m.parent)m.parent.remove(m)});
  let ti=0;lebendig.push({o:{userData:{anim:()=>{if(++ti%5)return;const px=spieler.position.x,pz=spieler.position.z,w=(dist>35?82:100);B.forEach(r=>{const v=Math.hypot(r.x-px,r.z-pz)<w;if(r.o.visible!==v)r.o.visible=v})}}},ph:0});
  window.__personenZellen=[B.length,alt.length];
  /* nach dem Aufbau (erstes Bild): weit ausgedehnte flache Teile (Wegstreifen, Ränder) gleicher Farbe zu je einem Teil verschmelzen */
  let fertig=0;lebendig.push({o:{userData:{anim:()=>{if(fertig++!==2)return;breiteZusammen();fernAusblenden();if(window.__statisch&&window.__personenStatisch)window.__personenStatisch.forEach(q=>window.__statisch.push(q))}}},ph:0})}
function breiteZusammen(){const tr=g=>(g.index?g.index.count:g.attributes.position.count)/3,gr={};
  scene.children.slice().forEach(o=>{if(!o.isMesh||o.isInstancedMesh||!o.visible||o.userData.keep||o.userData.anim||o.userData.frei||o.children.length)return;const g=o.geometry,m=o.material;if(Array.isArray(m)||!g.attributes.normal||tr(g)>3000)return;
    if(!g.boundingSphere)g.computeBoundingSphere();if(g.boundingSphere.radius<40)return;const k=m.uuid+'|'+(o.castShadow?1:0)+(o.receiveShadow?1:0)+'|'+(g.attributes.color?1:0)+'|'+(g.attributes.uv?1:0)+'|'+o.renderOrder;(gr[k]=gr[k]||[]).push(o)});
  let n=0;for(const k in gr){const L=gr[k];if(L.length<2)continue;const geos=L.map(o=>{o.updateMatrixWorld(true);const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();g.applyMatrix4(o.matrixWorld);return g});
    const names=['position','normal'].concat(geos[0].attributes.color?['color']:[]).concat(geos[0].attributes.uv?['uv']:[]);if(!geos.every(g=>names.every(a=>g.attributes[a])))continue;
    const G=new THREE.BufferGeometry();names.forEach(a=>{const it=geos[0].attributes[a].itemSize;let len=0;geos.forEach(g=>len+=g.attributes[a].array.length);const A=new Float32Array(len);let off=0;geos.forEach(g=>{A.set(g.attributes[a].array,off);off+=g.attributes[a].array.length});G.setAttribute(a,new THREE.BufferAttribute(A,it))});
    G.computeBoundingSphere();const o0=L[0],mm=new THREE.Mesh(G,o0.material);mm.castShadow=o0.castShadow;mm.receiveShadow=o0.receiveShadow;mm.renderOrder=o0.renderOrder;scene.add(mm);L.forEach(o=>{scene.remove(o);});geos.forEach(g=>g.dispose());n+=L.length-1}
  window.__breit=n}
/* kleine bewegte Dinge (Karren, Boote, Arme, Werkzeuge) weit weg von der Spielfigur nicht zeichnen; sichtbar nur, wenn auch alle anderen Regeln sichtbar sagen (sonst Flackern auf dem iPad, 06.12.) */
function fernAusblenden(){const W=window.__weltTeile||new Set(),leb=new Set(),bx=new THREE.Box3(),sp=new THREE.Sphere(),F=[];lebendig.forEach(l=>{if(l.o&&l.o.isObject3D)leb.add(l.o)});
  scene.updateMatrixWorld(true);scene.children.forEach(o=>{if(!W.has(o)||leb.has(o)||o.isInstancedMesh||o.userData.fernR||(typeof besucher!=='undefined'&&besucher.some(b=>b.g===o))||o.userData.person||o.userData.fahrt||(typeof ausgang==='object'&&ausgang.g===o)||!o.visible)return;bx.setFromObject(o);if(bx.isEmpty())return;bx.getBoundingSphere(sp);if(sp.radius>30||sp.center.y>18)return;const f={o,dx:sp.center.x-o.position.x,dz:sp.center.z-o.position.z,r:sp.radius,fern:true};let ext=o.visible;Object.defineProperty(o,'visible',{configurable:true,get(){return ext&&f.fern},set(v){ext=v}});F.push(f)});
  let ti=0;lebendig.push({o:{userData:{anim:()=>{if(++ti%6)return;const px=spieler.position.x,pz=spieler.position.z,w=(dist>35?62:85);F.forEach(f=>{f.fern=Math.hypot(f.o.position.x+f.dx-px,f.o.position.z+f.dz-pz)-f.r<w})}}},ph:0});window.__fern=F.length}
/* Begrüßungsmarkt am Startplatz (nach Prüfung 06.12.: Startplatz wirkte kahl). Alles nur auf freien Flächen neben den Wegen */
function startplatzBeleben(){const C=[0,130],frei=(x,z,r,w)=>{const p=hindernisse(x,z);if(Math.hypot(p[0]-x,p[1]-z)>.02)return false;if(wegAbstand(x,z)<(w==null?r:w))return false;return !colliders.some(c=>Math.hypot(c.x-x,c.z-z)<c.r+r)&&!sperrKaesten.some(k=>Math.hypot(k.x-x,k.z-z)<Math.max(k.hb,k.ht)+r)};
  const zuM=(x,z)=>Math.atan2(C[0]-x,C[1]-z);let k=0;
  const stand=(x,z)=>{if(!frei(x,z,2.4,3.6))return false;const r=zuM(x,z),g=grp(x,0,z);g.rotation.y=r;box(3,1,1.2,R_HOLZ,0,.5,0,g,true);[-1,1].forEach(q=>{cyl(.07,2.9,0x6a4220,q*1.45,1.45,-.9,g);cyl(.07,2.4,0x6a4220,q*1.45,1.2,.9,g)});
    const da=box(3.4,.08,2.2,[0xd8302a,0xe0a030,0x3a6aa8,0x6a8a3a][k%4],0,2.65,0,g);da.rotation.x=.22;const w=[[0xd8302a,0xe0a030,0x6a8a3a,0x8a4a8a,0xf2e0a0],[0xc0703a,0xc0703a,0xb8442e,0xc0703a,0xb8442e],[0xf2e0a0,0xe8c070,0xd8a050,0xe8c070,0xf2e0a0]][k%3];
    for(let i=0;i<5;i++)sph(.22,w[i],-1.1+i*.55,1.16,(i%2-.5)*.3,g);amphore(-1.9,.6,g,.8);korb(1.9,.5,0xd8302a,g);
    const h=roemer(0,-1.35,0,k+2,k%2?{schuerze:1,bart:1,bartf:0x4a3a2a}:{frau:1,schuerze:1,tuch:0xf2ece0},g);armSchwung(h,'ar',.9,.35,1.6+k*.3,k);sperrKasten(x,z,3.6,3.4,r);
    const kx=x+Math.sin(r)*2.3+Math.cos(r)*.6,kz=z+Math.cos(r)*2.3-Math.sin(r)*.6;if(frei(kx,kz,.6,3.4)){const m=roemer(kx,kz,r+Math.PI,k+4,k%2?{frau:1,korb:1,stola:TUNIKA[(k+5)%8]}:(k%3?{toga:1}:{kind:1}));kreis(kx,kz,.6)}k++;return true};
  [[-10,140],[10,140],[-22,124],[21,122],[-23,112],[20,111],[-16,145],[16,145]].filter(p=>stand(p[0],p[1])).length;
  /* Platanen mit Bank, Blumen, Brunnen */
  [[-25,131],[25,131],[-27,143],[27,142],[-14,113],[14,114]].forEach((p,i)=>{if(!frei(p[0],p[1],1.6,2))return;platane(p[0],p[1],.85);for(let j=0;j<10;j++){const a=j*.63;blumeI(p[0]+Math.cos(a)*1.6,p[1]+Math.sin(a)*1.6,(i+j)%6)}
    const bx=p[0]+(p[0]<0?2.6:-2.6),bz=p[1];if(frei(bx,bz,1.4,1.4)){bankW(bx,bz,Math.PI/2*(p[0]<0?1:-1));if(i%2===0){const m=roemer(bx,bz,Math.PI/2*(p[0]<0?1:-1),i+1,{frau:i%4===0,sitzt:1,y:.42,arme:.8});}}});
  for(const p of [[-19,135],[19,136],[-6,148.5],[6,148.5]]){if(frei(p[0],p[1],1.6,2)){brunnenM(scene,p[0],p[1],.8,false);kreis(p[0],p[1],1.2);break}}
  /* Esel mit Karren und Händlerin, Gänse */
  for(const p of [[17,138],[-17,138],[24,117],[-24,117],[26,139],[-26,139]]){if(!frei(p[0],p[1],3,4.2))continue;const g=grp(p[0],0,p[1]);g.rotation.y=zuM(p[0],p[1])+Math.PI/2;const kr=karren(g,'amphoren');kr.position.x=-1.6;const e=eselM(g);e.position.x=1.4;leben(e);roemer(1.6,1.3,0,7,{frau:1,tuch:0xe0a030},g);sperrKasten(p[0],p[1],5.6,2.4,g.rotation.y);break}
  for(let i=0;i<3;i++){const x=-25+i*1.2,z=127+i*.7;if(frei(x,z,.4,3)){const ga=gansM(scene);ga.position.set(x,0,z);ga.rotation.y=i*1.3;leben(ga)}}
  for(let i=0;i<60;i++){const a=i*2.39,r=6+(i%9)*2.6,x=Math.cos(a)*r,z=128+Math.sin(a)*r*1.1;if(frei(x,z,.3,2.5))blumeI(x,z,i%6)}}
/* Leistung: kleine Kugeln, Zylinder und Kegel (Augen, Hände, Knöpfe, Arme, Beine) bekommen weniger Ecken */
function kleinteileVereinfachen(){scene.updateMatrixWorld(true);const v=new THREE.Vector3(),
  S1=new THREE.SphereGeometry(1,5,4),S2=new THREE.SphereGeometry(1,7,5),C1=new THREE.CylinderGeometry(1,1,1,5),K1=new THREE.ConeGeometry(1,1,5);
  scene.traverse(o=>{if(!o.isMesh||o.isInstancedMesh)return;const g=o.geometry;if(g!==gSph&&g!==gCyl&&g!==gCone)return;o.getWorldScale(v);
    if(g===gSph){const m=Math.max(v.x,v.y,v.z);if(m<.16)o.geometry=S1;else if(m<.36)o.geometry=S2}
    else{const m=Math.max(v.x,v.z);if(m<.2)o.geometry=g===gCyl?C1:K1}});
  if(location.search.indexOf('pruefung')>=0){const T={},tr=g=>(g.index?g.index.count:g.attributes.position.count)/3;scene.traverse(o=>{if(!o.isMesh||o.isInstancedMesh)return;const g=o.geometry;let k=g===gSph?'sph':g===S1?'sph1':g===S2?'sph2':g===gCyl?'cyl':g===C1?'cyl1':g===gCone?'cone':g===K1?'cone1':g===gBox?'box':(g.type||'x');T[k]=T[k]||[0,0];T[k][0]++;T[k][1]+=tr(g)});let pn=0,pt=0,PT={};scene.traverse(o=>{if(o.userData&&o.userData.person){pn++;o.traverse(c=>{if(c.isMesh&&!c.isInstancedMesh){const g=c.geometry,k=g===gSph?'sph':g===S1?'sph1':g===S2?'sph2':g===gCyl?'cyl':g===C1?'cyl1':g===gCone?'cone':g===K1?'cone1':g===gBox?'box':(g.type||'x');PT[k]=PT[k]||[0,0];PT[k][0]++;PT[k][1]+=tr(g);pt+=tr(g)}})}});T.personen=[pn,pt];T.PT=PT;window.__geoStat=T}}
/* Parade beim Finale: Gans Gisela, Römerinnen und Römer, Pferd, Esel, Gänse */
function paradeBauen(){const F=(k,o)=>p=>{const w=grp(0,0,0,p);roemer(0,0,Math.PI/2,k,o,w);return w},T=(fn,s)=>p=>{const w=grp(0,0,0,p),q=fn(w);q.scale.setScalar(s);w.userData.anim=t=>{if(q.userData.anim)q.userData.anim(t)};return w};
  const liste=[T(gansM,1.8),F(0,{toga:1,kranz:1}),F(1,{frau:1,stola:R_PURPUR}),T(p=>pferdM(p,0xf4f2ee,0xe8dcc0),1),F(2,{soldat:1}),T(gansM,1.4),F(3,{kind:1}),T(eselM,1),F(4,{frau:1,tuch:0xe0a030}),T(gansM,1.4),F(5,{}),F(6,{kind:1,frau:1})];
  liste.forEach((f,i)=>{const o=f(scene);o.position.set(-20-i*3.8,0,FEST.z+2);parade.push({o,i})})}
