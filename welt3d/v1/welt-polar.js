/* Welt: Arktis und Antarktis (Kennwort polar). Fest, gehostet. Enthält nur Daten und Bauanleitungen; die Engine (engine.js) ruft weltBauen() auf. */
/* 16. Welt (begonnen 06.12.2026). Orteliste und Karte von der Lehrkraft freigegeben; Entwurf entwuerfe/polar-karte.py. Reise vom Expeditionshafen durch die Arktis im Polarsommer, über das Polarmeer und durch die Antarktis bis zum Südpol. */
/* Freigegebene Ausnahme von „kein Winter“: Die Arktis ist grün und blüht (Polarsommer), die Antarktis ist weiß mit Eis. */
/* Schilder: keine Hinweisschilder. Nur Ausgang, Geschafft!, Spielname und Zahlen-Schilder der Rätsel. Orte erkennt man an ihrem Aussehen. */
const SCHILDER=['Ausgang','Geschafft!'];
const WEGMAX=0;
const MASKOTTCHEN='Pinguin Paul';
const WELTORT='in Arktis und Antarktis';
const START={x:0,z:140};
const VERTEXFARBEN=true,MERGEZELLE=75,FERNBESUCHER=65,FERNLEBEN=70;
const ZOOMMAX=45;
const FEUERWERK=false; /* beim Finale leuchtet ein Polarlicht (siehe FINALESCHAU) */
/* Sammelstücke: 25 mögliche Verstecke der 5 Edelsteine (vorläufig; werden mit werkzeuge/_verstecke.js neu gesucht, wenn alle Orte stehen) */
const SAMMELPOOL=[
  {x:15,z:130,ort:'Expeditionshafen'},
  {x:-157,z:-164,ort:'Sternwarte für die Polarnacht'},
  {x:152,z:-145,ort:'Kante des Schelfeises'},
  {x:-170,z:73,ort:'Karibu-Wanderung'},
  {x:154,z:37,ort:'Eisbärmutter auf dem Packeis'},
  {x:-32,z:-79,ort:'Eselspinguine auf der Bauchrutsche'},
  {x:-153,z:-40,ort:'Treibeis-Feld mit Robbenrutsche'},
  {x:-53,z:33,ort:'Lemming-Hügel mit Schneeeule'},
  {x:95,z:-52,ort:'Buckelwale im Krill-Schwarm'},
  {x:-63,z:-170,ort:'Gewächshaus der Station'},
  {x:-78,z:125,ort:'Kartenhaus mit großem Globus'},
  {x:26,z:-151,ort:'Eisbohrkern-Labor'},
  {x:86,z:134,ort:'Krill-Forschungsschiff am Kai'},
  {x:16,z:39,ort:'Vogelfelsen mit Papageitauchern'},
  {x:91,z:-116,ort:'Weddellrobben am Atemloch'},
  {x:31,z:-86,ort:'See-Elefanten-Strand'},
  {x:43,z:-21,ort:'Fahrrinne des Eisbrechers'},
  {x:-99,z:-123,ort:'Garage mit Pistenbully'},
  {x:182,z:-12,ort:'Kalbender Gletscher'},
  {x:49,z:82,ort:'Bunte Holzhaus-Siedlung'},
  {x:87,z:-170,ort:'Eispiste mit Skiflugzeug'},
  {x:-24,z:-131,ort:'Forschungsstation auf Stelzen'},
  {x:-172,z:21,ort:'Permafrost-Grabung'},
  {x:-86,z:-73,ort:'Adéliepinguine mit Steinnestern'},
  {x:126,z:99,ort:'Kajak-Bucht'}
];
const BEREICHE={
  eingang:{name:'Expeditionshafen',x:0,z:136,plaetze:[]}
};
/* 40 Orte in 6 Gebieten (t = Seite des Eingangs: S, N, O, W; geb = Gebiet) */
const EXTRAZONEN=[
  {name:'Ausrüstungslager',x:-36,z:116,r:12,t:'S',geb:'Hafen'},{name:'Polarmuseum',x:41,z:100,r:13,t:'S',geb:'Hafen'},{name:'Kartenhaus mit großem Globus',x:-69,z:126,r:11,t:'S',geb:'Hafen'},{name:'Wetterballon-Startplatz',x:-28,z:72,r:12,t:'S',geb:'Hafen'},{name:'Krill-Forschungsschiff am Kai',x:95,z:131,r:13,t:'N',geb:'Hafen'},
  {name:'Blumentundra',x:-121,z:99,r:16,t:'S',geb:'Tundra'},{name:'Karibu-Wanderung',x:-159,z:63,r:17,t:'W',geb:'Tundra'},{name:'Moschusochsen-Hang',x:-118,z:52,r:14,t:'N',geb:'Tundra'},{name:'Polarfuchs-Bau',x:-73,z:81,r:12,t:'S',geb:'Tundra'},{name:'Lemming-Hügel mit Schneeeule',x:-62,z:42,r:12,t:'S',geb:'Tundra'},{name:'Permafrost-Grabung',x:-162,z:11,r:13,t:'O',geb:'Tundra'},{name:'Gletscherbach mit Wasserfall',x:-112,z:6,r:14,t:'W',geb:'Tundra'},
  {name:'Bunte Holzhaus-Siedlung',x:62,z:83,r:15,t:'N',geb:'Kueste'},{name:'Kajak-Bucht',x:124,z:97,r:12,t:'W',geb:'Kueste'},{name:'Eisbärmutter auf dem Packeis',x:165,z:32,r:14,t:'S',geb:'Kueste'},{name:'Walross-Strand',x:108,z:-16,r:12,t:'S',geb:'Kueste'},{name:'Narwal-Fjord',x:153,z:59,r:13,t:'N',geb:'Kueste'},{name:'Vogelfelsen mit Papageitauchern',x:20,z:40,r:12,t:'N',geb:'Kueste'},{name:'Kalbender Gletscher',x:176,z:-15,r:14,t:'S',geb:'Kueste'},
  {name:'Eisberg-Lagune',x:-38,z:-16,r:15,t:'S',geb:'Meer'},{name:'Fahrrinne des Eisbrechers',x:46,z:-19,r:14,t:'O',geb:'Meer'},{name:'Buckelwale im Krill-Schwarm',x:108,z:-50,r:14,t:'N',geb:'Meer'},{name:'Meereis-Messstation',x:-106,z:-42,r:12,t:'N',geb:'Meer'},{name:'Treibeis-Feld mit Robbenrutsche',x:-160,z:-47,r:14,t:'O',geb:'Meer'},
  {name:'Kaiserpinguin-Kolonie',x:-145,z:-84,r:17,t:'N',geb:'Antarktis'},{name:'Adéliepinguine mit Steinnestern',x:-93,z:-77,r:14,t:'S',geb:'Antarktis'},{name:'Eselspinguine auf der Bauchrutsche',x:-20,z:-82,r:13,t:'S',geb:'Antarktis'},{name:'See-Elefanten-Strand',x:42,z:-75,r:14,t:'S',geb:'Antarktis'},{name:'Albatros-Nistplatz',x:143,z:-93,r:13,t:'S',geb:'Antarktis'},{name:'Weddellrobben am Atemloch',x:97,z:-109,r:12,t:'S',geb:'Antarktis'},{name:'Kante des Schelfeises',x:156,z:-148,r:15,t:'S',geb:'Antarktis'},
  {name:'Forschungsstation auf Stelzen',x:-20,z:-130,r:16,t:'N',geb:'Station'},{name:'Eisbohrkern-Labor',x:34,z:-150,r:12,t:'S',geb:'Station'},{name:'Sternwarte für die Polarnacht',x:-150,z:-168,r:12,t:'N',geb:'Station'},{name:'Garage mit Pistenbully',x:-96,z:-128,r:13,t:'W',geb:'Station'},{name:'Eispiste mit Skiflugzeug',x:100,z:-168,r:17,t:'S',geb:'Station'},{name:'Gewächshaus der Station',x:-60,z:-170,r:11,t:'S',geb:'Station'},{name:'Umweltschutz- und Müllstation',x:66,z:-122,r:11,t:'S',geb:'Station'},{name:'Polarschule',x:-108,z:-168,r:11,t:'S',geb:'Station'}
];
const HAUPTP=[[0,152],[0,136],[-8,118],[6,98],[-6,78],[10,58],[-4,36],[-14,14],[2,-6],[-6,-24],[4,-50],[-6,-70],[8,-92],[-4,-112],[6,-134],[-6,-156],[2,-176],[0,-198]];
const RINGE=[[[-8,118],[-30,132],[-60,140],[-92,130],[-104,110],[-86,94],[-56,98],[-30,90],[-6,78]],[[-104,110],[-136,120],[-166,104],[-180,74],[-172,44],[-180,14],[-172,-8],[-150,-14]],[[-86,94],[-98,72],[-88,50],[-100,32],[-124,30],[-144,34],[-150,-14]],[[-100,32],[-82,14],[-58,4],[-34,10],[-14,14]],[[-30,90],[-46,66],[-34,48],[-4,36]],[[6,98],[30,110],[58,124],[80,112],[96,94],[80,74],[54,64],[30,62],[10,58]],[[80,112],[110,120],[142,124],[172,112],[182,90],[178,50],[184,22],[170,-2],[142,-10]],[[96,94],[118,84],[130,62],[124,36],[100,24],[70,18],[44,24],[20,26],[-4,36]],[[124,36],[150,44],[178,50]],[[70,18],[96,14],[124,10],[150,4],[170,-2]],[[-150,-14],[-140,-42],[-128,-66],[-108,-84]],[[142,-10],[150,-40],[144,-66],[160,-92]],[[70,18],[60,-6],[66,-34],[62,-58]],[[-128,-66],[-100,-62],[-70,-58],[-40,-64],[-22,-60],[4,-50]],[[4,-50],[30,-58],[62,-58],[92,-64],[122,-62],[144,-66]],[[-108,-84],[-150,-108],[-176,-128],[-174,-158],[-150,-186],[-120,-176],[-90,-188],[-60,-182],[-30,-190],[2,-176]],[[160,-92],[182,-114],[178,-146],[182,-174],[156,-188],[120,-184],[88,-190],[58,-182],[30,-190],[2,-176]],[[-70,-58],[-80,-92],[-60,-110],[-74,-138],[-54,-156],[-30,-150],[-6,-156]],[[62,-58],[56,-88],[76,-104],[100,-96],[124,-120],[112,-146],[84,-150],[56,-140],[30,-122],[8,-92]],[[-108,-84],[-108,-112],[-122,-138],[-100,-160],[-74,-138]],[[124,-120],[150,-124],[178,-146]]];
const STICH=[[[-33.8,133.6],[-36,128.2],[-36,121.4]],[[40,115.9],[40.7,112.8],[40.7,105.6]],[[-69.6,138.7],[-69,137.5],[-69,131.1]],[[-26.3,88.4],[-27.6,84.1],[-27.6,77.3]],[[95.4,116.4],[95.5,118],[95.5,125.2]],[[-120.7,117],[-120.6,114.3],[-120.6,105.9]],[[-177.3,61.1],[-175.1,62.6],[-166.3,62.6]],[[-118.9,29.7],[-118,38.1],[-118,45.7]],[[-73.8,94.9],[-73.5,93.6],[-73.5,86.8]],[[-45.1,60.2],[-52.5,54.2],[-62,54.2],[-62,47.4]],[[-148.2,10.2],[-149.4,10.9],[-156.6,10.9]],[[-148.6,5.9],[-137.3,9.9],[-126,5.8],[-118.4,5.8]],[[61.6,66],[61.8,68.1],[61.8,76.1]],[[108.1,89.7],[111.3,96.5],[118.1,96.5]],[[163.3,47],[164.5,45.8],[164.5,38.2]],[[110,12.1],[111.9,3.8],[108,-3.8],[108,-10.6]],[[152,44.5],[152.7,46.2],[152.7,53.4]],[[20,26],[20,27.8],[20,34.6]],[[174.3,2],[176,-0.8],[176,-8.4]],[[-42.3,7.3],[-38.7,3.6],[-38.3,-1.6],[-38.3,-9.6]],[[62,-17.9],[60.4,-18.5],[52.8,-18.5]],[[107.5,-63.1],[107.7,-64],[107.7,-56.4]],[[-104.3,-62.6],[-105.6,-54.6],[-105.6,-47.8]],[[-139.2,-43.9],[-146.4,-47.2],[-154,-47.2]],[[-144.5,-104.6],[-145,-100.8],[-145,-92]],[[-93.7,-61],[-93.1,-63],[-93.1,-70.6]],[[-23.5,-60.5],[-20.2,-64.1],[-20,-69],[-20,-76.2]],[[41.1,-58.3],[41.6,-60.7],[41.6,-68.3]],[[148.7,-76.4],[143.1,-80],[143.1,-87.2]],[[96.5,-95.7],[97.3,-97.1],[97.3,-103.9]],[[158.7,-129.6],[156.4,-133.5],[156.4,-141.5]],[[-20.4,-151.5],[-20,-145.6],[-20,-137.2]],[[38.9,-129.6],[35,-132.8],[34,-137.8],[34,-144.6]],[[-152,-185.2],[-150,-180.2],[-150,-173.4]],[[-114.9,-123.5],[-109,-128],[-101.8,-128]],[[99,-150.2],[100,-151.6],[100,-160.4]],[[-57.4,-154.8],[-60,-158.3],[-60,-164.7]],[[69.2,-101.6],[69.2,-106.7],[66,-110.7],[66,-117]],[[-107.6,-157],[-108.4,-156.9],[-108.4,-163.3]]];
/* Wasser: [Breite, Punkte]: Polarmeer quer durch die Mitte, Narwal-Fjord von Osten, Gletscherbach von Westen */
const BAECHE=[[16,[[-200,-46],[-176,-40],[-150,-30],[-124,-36],[-100,-28],[-74,-34],[-60,-36],[-20,-38],[0,-32],[24,-26],[52,-34],[80,-42],[108,-38],[134,-30],[158,-24],[178,-28],[200,-34]]],[10,[[200,72],[184,70],[168,66],[150,70],[134,76],[122,82]]],[4,[[-200,30],[-180,24],[-160,30],[-138,26],[-118,18],[-104,6],[-110,-10],[-112,-24]]]];
/* Wegenetz: Hauptweg, Rundwege, Stichwege zu den Orten */
const NETZ=[{s:spl(HAUPTP,1.5),w:5}].concat(RINGE.map(r=>({s:spl(r,1.5),w:3.8})),STICH.map(r=>({s:spl(r,1.5),w:3})));
const RASTER=new Map();NETZ.forEach(q=>q.s.forEach(p=>{const k=Math.floor(p[0]/10)+'|'+Math.floor(p[1]/10);if(!RASTER.has(k))RASTER.set(k,[]);RASTER.get(k).push([p[0],p[1],q.w])}));
function wegAbstand(x,z){let m=20;const i=Math.floor(x/10),j=Math.floor(z/10);for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++){const l=RASTER.get((i+a)+'|'+(j+b));if(l)for(const p of l){const d=Math.hypot(p[0]-x,p[1]-z)-p[2]/2;if(d<m)m=d}}return m}
/* Stellen, an denen ein Weg die Linie b kreuzt: [x,z,Wegrichtung x,Wegrichtung z] */
function querungen(b){const r=[];NETZ.forEach(q=>{let bi=-1,wi=0,bd=2.2;b.forEach((p,i)=>{q.s.forEach((w,j)=>{const d=Math.hypot(w[0]-p[0],w[1]-p[1]);if(d<bd){bd=d;bi=i;wi=j}})});if(bi>=0&&!r.some(o=>Math.hypot(o[0]-b[bi][0],o[1]-b[bi][1])<7)){const a=q.s[Math.max(0,wi-3)],c=q.s[Math.min(q.s.length-1,wi+3)];r.push([b[bi][0],b[bi][1],c[0]-a[0],c[1]-a[1]])}});return r}
/* Wasser: Lagune im Polarmeer (Eisberg-Lagune) und Hafenbecken am Südrand als Ellipsen; Polarmeer, Fjord und Gletscherbach als Bänder */
const LAG={x:-40,z:-36,rx:20,rz:13},HAF={x:104,z:150,rx:46,rz:11},SEE=LAG;
const WL=BAECHE.map(b=>({w:b[0],s:spl(b[1],2)}));
const RASTW=new Map();WL.forEach(q=>q.s.forEach(p=>{const k=Math.floor(p[0]/10)+'|'+Math.floor(p[1]/10);if(!RASTW.has(k))RASTW.set(k,[]);RASTW.get(k).push([p[0],p[1],q.w/2])}));
/* Abstand zum Ufer des nächsten Wasserbands (negativ = im Wasser) */
function nassAbst(x,z){let m=30;const i=Math.floor(x/10),j=Math.floor(z/10);for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++){const l=RASTW.get((i+a)+'|'+(j+b));if(l)for(const p of l){const d=Math.hypot(p[0]-x,p[1]-z)-p[2];if(d<m)m=d}}return m}
function imEll(E,x,z,r){r=r||0;const a=(x-E.x)/(E.rx+r),b=(z-E.z)/(E.rz+r);return a*a+b*b<1}
/* im Wasser (mit Rand rand): Lagune, Hafenbecken, offenes Meer im Süden oder eines der Bänder */
function imSee(x,z,rand){rand=rand||0;return imEll(LAG,x,z,rand)||imEll(HAF,x,z,rand)||z>GRENZE.z1+.5-rand||nassAbst(x,z)<rand}
/* Polarmeer für die kleine Karte */
const KARTENFLUSS={pts:spl(BAECHE[0][1],2.4),w:16};
const GRENZE={x0:-190,x1:190,z0:-258,z1:152};
const TORZ=-198, FEST={x:0,z:-220};const WEGBOGEN=0;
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
/* ==================== Hilfen für die Märchenwelt ==================== */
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
/* ==================== Polartiere und Menschen (für alle Gebiete) ==================== */
/* Alle Tiere schauen nach +x. Mit automerge verschmolzen (nur bewegte Teile bleiben einzeln). */
const PSCHWARZ=0x1e2228,PWEISS=0xf6f6f2,PORANGE=0xf2a020;
/* Pinguin: art 0 Kaiserpinguin (groß, gelbe Ohrflecken), 1 Adéliepinguin (weißer Augenring), 2 Eselspinguin (weißes Band über dem Kopf, orangeroter Schnabel), 3 Küken (grau, flauschig) */
function pinguin0(par,art){art=art||0;const g=grp(0,0,0,par),b=grp(0,0,0,g),k=[1.25,.78,.88,.6][art];b.scale.setScalar(k);
  if(art===3){sph(.42,0x9a9ea6,0,.55,0,b,1,1.2,.95).castShadow=true;sph(.3,0xb8bcc2,0,1.18,0,b);sph(.2,0xf2f2f2,.17,1.18,0,b,.7,.8,1.15);sph(.04,0x111111,.27,1.24,.1,b);sph(.04,0x111111,.27,1.24,-.1,b);cone(.04,.14,0x2a2a2a,.33,1.15,0,b).rotation.z=-Math.PI/2}
  else{sph(.42,PSCHWARZ,0,.62,0,b,1,1.45,.95).castShadow=true;sph(.36,PWEISS,.16,.58,0,b,.85,1.3,.86);sph(.26,PSCHWARZ,.04,1.28,0,b);
    const sn=cone(.06,.3,art===2?0xf0602a:(art===0?0x2a2a2a:0x2a2a2a),.31,1.24,0,b);sn.rotation.z=-Math.PI/2;if(art===0)box(.14,.03,.05,0xf2a040,.26,1.2,0,b);
    [-1,1].forEach(s=>{if(art===1)sph(.065,PWEISS,.19,1.34,s*.13,b);sph(.035,0x111111,.21,1.34,s*.14,b);if(art===0){sph(.1,0xf2c030,.1,1.18,s*.19,b,1,1.5,.55);sph(.16,0xf6e6a0,.25,1.02,0,b,.5,1,1)}if(art===2)sph(.08,PWEISS,.03,1.47,s*.12,b,1.7,.5,.9)})}
  const fl=[-1,1].map(s=>{const f=grp(.02,.95,s*.4,b);box(.1,.6,.22,art===3?0x9a9ea6:PSCHWARZ,0,-.28,0,f);f.rotation.x=s*.25;return f});
  [-1,1].forEach(s=>sph(.1,PORANGE,.12,.03,s*.13,b,1.7,.4,1));
  const ph=rnd()*6;g.userData.anim=t=>{g.rotation.x=Math.sin(t*4+ph)*.07;fl[0].rotation.x=.25+Math.max(0,Math.sin(t*1.3+ph))*.5;fl[1].rotation.x=-.25-Math.max(0,Math.sin(t*1.3+ph+1))*.5};return g}
const pingu=automerge(pinguin0);
/* Pinguin Paul (Maskottchen): Eselspinguin mit rotem Schal */
function paul0(par){const g=pinguin0(par,2);const s=new THREE.Mesh(new THREE.TorusGeometry(.2,.06,5,12),mat(0xd8302a));s.rotation.x=Math.PI/2;s.position.set(.03,1.05,0);s.scale.setScalar(.88);g.children[0].add(s);box(.08,.3,.12,0xd8302a,.15,.86,.12,g.children[0]);return g}
const paulM=automerge(paul0);
/* Eisbär: cremeweiß, kleine runde Ohren, schwarze Nase; Kopf pendelt */
function eisbaer0(par,s){const g=grp(0,0,0,par),F=0xf6efd8,F2=0xe6dcc0;g.scale.setScalar(s||1);
  sph(.85,F,-.1,1.15,0,g,1.5,.9,.85).castShadow=true;sph(.7,F,-.8,1.2,0,g,.95,1,.95);sph(.16,F,-1.5,1.35,0,g);
  [[.75,.45],[.75,-.45],[-.85,.45],[-.85,-.45]].forEach(p=>{cyl(.27,.95,F2,p[0],.55,p[1],g,true);sph(.34,F,p[0]+.12,.16,p[1],g,1.35,.5,1)});
  const kopf=grp(1.15,1.55,0,g);sph(.45,F,0,0,0,kopf,1.15,.95,.95);sph(.27,F2,.45,-.08,0,kopf,1.4,.8,.85);sph(.11,0x14100c,.84,-.04,0,kopf,.8,.8,1.1);
  [-1,1].forEach(q=>{sph(.06,0x14100c,.38,.16,q*.24,kopf);sph(.14,F,-.1,.4,q*.3,kopf)});
  const ph=rnd()*6;g.userData.anim=t=>{kopf.rotation.y=Math.sin(t*.5+ph)*.35;kopf.rotation.z=Math.sin(t*.7+ph)*.08-.05};return g}
const eisbaerM=automerge(eisbaer0);
/* Robbe (liegt): grau mit Tupfen, große Augen, Schnurrhaare; k: Farbe (0 grau, 1 dunkel, 2 hell, 3 braun) */
function robbe0(par,k){const g=grp(0,0,0,par),F=[0x8a94a8,0x5c6478,0xb8bcc8,0x9a8e80][(k||0)%4];
  sph(.55,F,0,.46,0,g,1.9,.8,.9).castShadow=true;sph(.4,F,-.85,.32,0,g,1.5,.65,.75);sph(.3,0xd8dce6,.3,.34,0,g,1.5,.8,1);[-1,1].forEach(q=>{sph(.24,F,-1.5,.16,q*.24,g,1.3,.28,.8).rotation.y=q*.5;sph(.28,F,.35,.15,q*.55,g,.9,.28,1.2).rotation.y=-q*.4});
  for(let i=0;i<6;i++)sph(.09,0x4a5266,-.7+i*.24,.82-Math.abs(i-2.5)*.05,(i%2?.18:-.2),g,1.3,.4,1);
  const kopf=grp(.95,.85,0,g);sph(.38,F,0,0,0,kopf);sph(.2,0xe4e6ee,.28,-.1,0,kopf,.95,.75,1.25);sph(.08,0x14100c,.47,-.04,0,kopf);
  [-1,1].forEach(q=>{sph(.085,0x14100c,.3,.12,q*.17,kopf);[-1,0,1].forEach(i=>{const h=box(.015,.015,.34,0xf6f6f6,.4,-.09+i*.05,q*.32,kopf);h.rotation.x=q*i*.25})});
  const ph=rnd()*6;g.userData.anim=t=>{const u=Math.max(0,Math.sin(t*.4+ph));kopf.rotation.z=u*.45;kopf.position.y=.85+u*.12};return g}
const robbeM=automerge(robbe0);
/* Walross: braun, Stoßzähne, Schnurrbart; Kopf hebt sich */
function walross0(par){const g=grp(0,0,0,par),F=0xa8705a,F2=0x8a5a48;
  sph(1,F,0,.8,0,g,1.9,.85,1.05).castShadow=true;sph(.75,F2,-1.6,.5,0,g,1.1,.65,.8);[-1,1].forEach(q=>{sph(.35,F2,-2.4,.15,q*.35,g,1.2,.25,.8).rotation.y=q*.5;sph(.4,F2,.8,.2,q*.85,g,1,.25,1.3).rotation.y=-q*.4});
  for(let i=0;i<8;i++)sph(.2,0xb88068,-1+i*.3,1.35+Math.sin(i)*.08,(i%2?.3:-.3),g,1.2,.4,1);
  const kopf=grp(1.6,1.2,0,g);sph(.55,F,0,0,0,kopf);sph(.38,0xc89a80,.42,-.18,0,kopf,.8,.8,1.3);[-1,1].forEach(q=>{sph(.07,0x14100c,.3,.22,q*.25,kopf);const z=cone(.07,.8,0xf6f0e0,.55,-.62,q*.16,kopf);z.rotation.z=Math.PI;for(let i=0;i<3;i++)box(.02,.02,.3,0xe8dcc8,.65,-.15-i*.06,q*.32,kopf)});
  const ph=rnd()*6;g.userData.anim=t=>{const u=Math.max(0,Math.sin(t*.35+ph));kopf.rotation.z=u*.4;kopf.position.y=1.2+u*.15};return g}
const walrossM=automerge(walross0);
/* Karibu (wildes Rentier): graubraun, heller Hals, großes Geweih */
const karibuM=automerge(function(par,kalb){return vier(par,{f:0x8a7258,w:0xe8e0d0,d:0x2a2018,lf:0x5a4a3a,sc:0xd8d0c0,nf:0xe8e0d0,h:kalb?.95:1.45,bl:kalb?.7:1.05,bh:kalb?.36:.5,bw:kalb?.3:.42,lr:kalb?.06:.09,bauch:1,na:.5,nl:kalb?.55:.8,nr:kalb?.12:.2,hr:kalb?.18:.26,hl:1.7,ht:.25,gr:1,oh:1,tr:.12,tl:1,
  x:(g,kh,tl,nk)=>{sph(.32,0xf2ece0,.05,.4,0,nk,1.2,1.3,1.1);if(!kalb)geweih(kh,.26,1.05)}})});
/* Moschusochse: dunkelbraunes, langes Fell bis fast zum Boden, gebogene Hörner, heller Sattel */
const moschusM=automerge(function(par,kalb){const s=kalb?.6:1;return vier(par,{f:0x3a2a1e,w:0x3a2a1e,d:0x1a1410,lf:0x2a1e16,sc:0x4a3a2e,h:1.05*s,bl:1.05*s,bh:.62*s,bw:.6*s,lr:.13*s,na:.1,nl:.2*s,nr:.35*s,hr:.36*s,hl:1.5,ht:.35,gr:.4,oh:.5,tr:.1,tl:1,tw:2,
  x:(g)=>{sph(1,0x3a2a1e,0,.62*s,0,g,1.1*s,.62*s,.66*s);for(let i=0;i<10;i++){const a=i/10*6.283;cyl(.1*s,.6*s,0x2e2018,Math.cos(a)*.95*s,.35*s,Math.sin(a)*.55*s,g)}sph(.42,0xb8a888,-.05*s,1.62*s,0,g,1.1*s,.35*s,.8*s);
    if(!kalb)[-1,1].forEach(q=>{const h=new THREE.Mesh(new THREE.TorusGeometry(.22,.07,5,10,Math.PI*1.2),mat(0xd8cfc0));h.position.set(1.05,1.36,q*.22);h.rotation.set(0,q*.4,Math.PI*1.25);g.add(h)})}})});
/* Polarfuchs: weißes Sommerfell an Bauch, graubrauner Rücken, dicker Schwanz */
const polarfuchsM=automerge(function(par){return vier(par,{f:0x9a8a78,w:0xf4f0e8,d:0x2a2018,lf:0x8a7a68,sc:0xf4f0e8,h:.6,bl:.62,bh:.28,bw:.24,lr:.05,bauch:1,na:.5,nl:.25,nr:.12,hr:.2,hl:1.35,ht:.15,gr:.7,oh:.9,tr:.3,tl:2.2,tw:2.2,x:(g,kh,tl)=>{sph(.2,0xf4f0e8,-.8,-.03,0,tl,1,.8,.8)}})});
/* Schneehase: weiß mit schwarzen Ohrspitzen (Arktis) */
function schneehase0(par){const g=grp(0,0,0,par),f=0xf2f0ea;sph(.4,f,0,.4,0,g,1.2,.9,.8).castShadow=true;sph(.28,f,.4,.7,0,g);[-1,1].forEach(z=>{const o=grp(.32,.95,z*.1,g);sph(.07,f,0,.25,0,o,.8,3.4,1);sph(.06,0x1a1a1a,0,.5,0,o,.8,.6,1);o.rotation.x=z*.2;sph(.04,0x1a1a1a,.6,.75,z*.13,g)});sph(.05,0xe8a0a0,.68,.66,0,g);sph(.12,f,-.45,.45,0,g);
  const ph=rnd()*6;g.userData.anim=t=>{g.children[1].position.y=.7+Math.max(0,Math.sin(t*2+ph))*.05};return g}
const schneehaseM=automerge(schneehase0);
/* Schneeeule: weiß mit schwarzen Tupfen, gelbe Augen; sitzt */
function schneeeule0(par){const g=grp(0,0,0,par),W=0xf6f6f2;sph(.45,W,0,.55,0,g,.9,1.2,.85).castShadow=true;const k=grp(.05,1.15,0,g);sph(.34,W,0,0,0,k,1,.9,1);[-1,1].forEach(q=>{sph(.09,0xf2c020,.27,.05,q*.13,k);sph(.045,0x111111,.33,.05,q*.13,k)});cone(.05,.12,0x2a2a2a,.33,-.07,0,k).rotation.z=-Math.PI/2;
  for(let i=0;i<12;i++)sph(.04,0x2a2a2a,-.15+Math.cos(i*2.1)*.3,.35+((i*7)%10)*.06,Math.sin(i*2.1)*.35,g);[-1,1].forEach(q=>sph(.08,0x9a9a9a,.1,.05,q*.12,g,1.5,.5,1));
  const ph=rnd()*6;g.userData.anim=t=>{k.rotation.y=Math.round(Math.sin(t*.4+ph)*2)/2*.9};return g}
const schneeeuleM=automerge(schneeeule0);
/* Raubmöwe / Möwe im Flug über Küste und Meer */
function moewe(cx,cz,r,y,ph,sp){return flieger(cx,cz,r,y,ph,sp,0xf2f2f2,0x9aa4ae)}
/* Buckelwal (taucht auf und ab): dunkelgrau, lange weiße Brustflossen */
function wal0(par,s){const g=grp(0,0,0,par);g.scale.setScalar(s||1);const F=0x3a424e;sph(1,F,0,0,0,g,4,1.1,1.3).castShadow=true;sph(1,0xd8dce0,.8,-.5,0,g,2.6,.5,.9);sph(.9,F,3.2,.05,0,g,1.2,.75,.9);
  [-1,1].forEach(q=>{const f=box(2.6,.1,.6,0xe8ecf0,1.4,-.4,q*1.4,g);f.rotation.y=q*.6;f.rotation.x=q*.3;sph(.1,0x111111,3.5,.2,q*.6,g)});const sw=grp(-4,0,0,g);box(1.2,.12,2.6,F,-.4,0,0,sw);return{g,sw}}
/* Forschende und Besucher in warmer Polarkleidung: o wie bei mfig; Parka, Mütze */
const PARKA=[0xd8302a,0xf27a20,0x2a6fd0,0xf2c030,0x2a9a6a,0x8a4ad0,0xe04a7a,0x3a4a5a];
function polarO(k,extra){return Object.assign({j:PARKA[k%8],h:[0x2a2e36,0x3a4a5a,0x4a3a2a][k%3],hr:[0x6b4626,0x2a1d14,0xe8c24a,0xb5651d,0x1b1410][k%5],st:['kurz','zoepfe','pferd','kurz'][k%4],hut:'muetze',hutf:[0xf2f0e6,0xd8302a,0x2a6fd0,0xf2c030][(k+1)%4],s:1.25},extra||{})}
/* Fässer, Kisten, Fahnen: kleine Ausstattung der Stationen */
function fass(x,z,col,par){const g=grp(x,0,z,par);cyl(.42,1.1,col||0x2a6fd0,0,.55,0,g,true);[.2,.9].forEach(y=>cyl(.44,.06,0x2a2a2a,0,y,0,g));if(!par)kreis(x,z,.45);return g}
function polarkiste(x,z,rot,col,par){const g=grp(x,0,z,par);g.rotation.y=rot||0;box(1.4,.8,.9,col||0x8a6a3a,0,.4,0,g,true);box(1.44,.08,.94,0x4a3a2a,0,.8,0,g);[-1,1].forEach(s=>box(.08,.82,.94,0x4a3a2a,s*.6,.41,0,g));if(!par)kreis(x,z,.7);return g}
function fahne(x,z,col,par,h){h=h||3.2;const g=grp(x,0,z,par);cyl(.05,h,0xd8d8d8,0,h/2,0,g,true);const f=box(.06,.7,1.1,col,0,h-.4,.55,g);g.userData.keep=1;bewegt(f,t=>{f.rotation.y=Math.sin(t*2.4+x)*.35});if(!par)kreis(x,z,.15);return g}
/* Holzschlitten mit Ladung */
function schlitten(x,z,rot,par,col){const g=grp(x,0,z,par);g.rotation.y=rot||0;[-1,1].forEach(s=>{box(2.6,.08,.08,0x5a4a3a,0,.06,s*.45,g);const k=box(.5,.08,.08,0x5a4a3a,1.45,.22,s*.45,g);k.rotation.z=.6;[-.8,0,.8].forEach(q=>box(.08,.4,.08,0x8a6a3a,q,.28,s*.45,g))});box(2.4,.08,1,0x9a7a4a,0,.5,0,g,true);box(1.4,.6,.8,col||0x2a6fd0,-.3,.85,0,g);return g}
/* ==================== Etappe 1: Boden, Polarmeer, Hafentor, Eistor, Südpol ==================== */
const TUNDRA=0x8fae62,SCHNEE=0xe8eff5,EISBLAU=0xcfe6f5,MEERF=0x2c6a96;
/* Tundra-Boden (grün) südlich des Polarmeers: Fläche vom Südufer bis weit hinter den Südrand */
function tundraBoden(){const s=WL[0].s,sh=new THREE.Shape(),off=WL[0].w/2+1.3;sh.moveTo(-700,-(s[0][1]+off));s.forEach(p=>sh.lineTo(p[0],-(p[1]+off)));sh.lineTo(700,-(s[s.length-1][1]+off));sh.lineTo(700,-800);sh.lineTo(-700,-800);
  const m=new THREE.Mesh(new THREE.ShapeGeometry(sh,1),new THREE.MeshLambertMaterial({color:TUNDRA,side:THREE.DoubleSide}));m.rotation.x=-Math.PI/2;m.position.y=.02;m.receiveShadow=true;scene.add(m)}
/* Wasserband (Meer, Fjord, Bach): Ufer aus Kies, dunkles Wasser, Hindernis außer an den Brücken */
function meerBauen(s,w,br){wegBand(s,w+2.6,0x8f8c84,.056);wegBand(s,w,WASSER,.082);wegBand(s,w*.5,0x3d7fae,.088);const r=w/2+.15;
  for(let i=0;i<s.length-1;i++){if(br.some(q=>{const R0=r+2.4+q.L/2*q.schraeg;return Math.hypot(s[i][0]-q.x,s[i][1]-q.z)<R0||Math.hypot(s[i+1][0]-q.x,s[i+1][1]-q.z)<R0}))continue;sperrLinie(s[i][0],s[i][1],s[i+1][0],s[i+1][1],r)}
  /* an den Brücken: Wasser neben der Brücke mit kleinen Kreisen sperren (nur die Brücke selbst bleibt frei) */
  br.forEach(q=>{BRUECKEN.push(q);const R2=r+3+q.L/2*q.schraeg;
    for(let u=-R2;u<=R2;u+=1.1)for(let v=-R2;v<=R2;v+=1.1){const x=q.x+u,z=q.z+v,ap=u*q.px+v*q.pz,pp=-u*q.pz+v*q.px;if((Math.abs(pp)<2.7&&Math.abs(ap)<q.L/2+1)||x<GRENZE.x0||x>GRENZE.x1)continue;if(nassAbst(x,z)<-.35&&(wegAbstand(x,z)>.6||Math.abs(ap)<q.L/2-1))kreis(x,z,.75)}})}
/* Richtung des nächsten Wegs an einer Stelle */
function wegRichtung(x,z){let m=1e9,d=[0,1];WEGE.forEach(W=>{for(let k=0;k<W.length-1;k++){const a=W[k],b=W[k+1],vx=b[0]-a[0],vz=b[1]-a[1],l2=vx*vx+vz*vz||1;let t=((x-a[0])*vx+(z-a[1])*vz)/l2;t=Math.max(0,Math.min(1,t));const e=Math.hypot(x-a[0]-vx*t,z-a[1]-vz*t);if(e<m){m=e;const l=Math.sqrt(l2);d=[vx/l,vz/l]}}});return d}
/* Brücke in Wegrichtung (auch schräg über das Wasser), Geländer mit Sperre */
function brueckeW(x,z,s,w){let bi=0,bd=1e9;s.forEach((q,i)=>{const d=Math.hypot(q[0]-x,q[1]-z);if(d<bd){bd=d;bi=i}});const a=s[Math.max(0,bi-1)],c=s[Math.min(s.length-1,bi+1)],l=Math.hypot(c[0]-a[0],c[1]-a[1])||1,tx=(c[0]-a[0])/l,tz=(c[1]-a[1])/l;
  let p=wegRichtung(x,z);if(p[0]*-tz+p[1]*tx<0)p=[-p[0],-p[1]];const cosA=Math.max(.45,Math.abs(p[0]*-tz+p[1]*tx)),L=w/cosA+5.4,th=Math.atan2(p[0],p[1]);
  const g=grp(x,0,z);g.rotation.y=th;box(4.6,.1,L,0x9a6a3a,0,.14,0,g,true);const nb=Math.round(L/1.6);for(let i=0;i<nb;i++)box(4.5,.05,.12,0x6a4220,0,.2,-L/2+.6+i*(L-1.2)/(nb-1),g);
  const LG=L-3.6;[-1,1].forEach(sg=>{box(.14,.14,LG,0x6a4220,sg*2.2,1.05,0,g);box(.14,.14,LG,0x6a4220,sg*2.2,.65,0,g);const np=Math.max(5,Math.round(LG/4));for(let i=0;i<np;i++)box(.18,1.0,.18,0x7a5230,sg*2.2,.5,-LG/2+.3+i*(LG-.6)/(np-1),g)});
  [-1,1].forEach(sg=>box(4.6,.08,1.2,0x9a6a3a,0,.08,sg*(L/2+.5),g));
  const W2=(lx,lz)=>[x+lx*Math.cos(th)+lz*Math.sin(th),z-lx*Math.sin(th)+lz*Math.cos(th)];if(Math.abs(p[0]*tx+p[1]*tz)<.6)[-1,1].forEach(sg=>{const A=W2(sg*2.2,-LG/2),B=W2(sg*2.2,LG/2);sperrLinie(A[0],A[1],B[0],B[1],.1)});
  return {x,z,px:p[0],pz:p[1],L,schraeg:Math.abs(p[0]*tx+p[1]*tz)}}
/* Brücken über Meer und Fjord (für die Platzwahl) */
const BRUECKEN=[];
/* Platzwahl der Engine: Rasterpunkte im Wasser sperren, damit kein Rätsel und keine Karte im Wasser liegt */
function spotWasser(){const X0=GRENZE.x0+14,Z0=TORZ+12,ST=5;for(let x=X0;x<=GRENZE.x1-14;x+=ST)for(let z=Z0;z<=GRENZE.z1-16;z+=ST){if(!imSee(x,z,1.2))continue;if(BRUECKEN.some(b=>{const ap=(x-b.x)*b.px+(z-b.z)*b.pz,pp=-(x-b.x)*b.pz+(z-b.z)*b.px;return Math.abs(pp)<2.6&&Math.abs(ap)<b.L/2+.5}))continue;if(imSee(x,z,0))kreis(x,z,.2)}}
/* Ellipsen-Wasser mit Steinufer und Hindernis-Ring (nur innerhalb der Welt) */
function ellWasser(E,ufer){mesh(gDisc,0x8f8c84,E.x,.055,E.z,E.rx+1.6,.1,E.rz+1.6,scene).receiveShadow=true;mesh(gDisc,WASSER,E.x,.1,E.z,E.rx,.18,E.rz,scene).receiveShadow=true;mesh(gDisc,0x3d7fae,E.x-2,.12,E.z+1,E.rx*.6,.18,E.rz*.55,scene);
  let pa=null;for(let i=0;i<=72;i++){const a=i/72*6.283,x=E.x+Math.cos(a)*(E.rx+.4),z=E.z+Math.sin(a)*(E.rz+.4);if(pa&&z<GRENZE.z1-.5&&pa[1]<GRENZE.z1-.5&&!(ufer&&ufer(x,z)))sperrLinie(pa[0],pa[1],x,z,.25);pa=[x,z];if(i%2&&z<GRENZE.z1)inst('sph',E.x+Math.cos(a)*(E.rx+1.2),.18,E.z+Math.sin(a)*(E.rz+1.2),.45+nr()*.3,.26,.4,0x8e949a)}}
/* Eisbrecher (rot, mit weißem Aufbau und Kran); liegt im Wasser, schaut nach +x */
function eisbrecher(par,s){const g=grp(0,0,0,par);g.scale.setScalar(s||1);const R=0xc8302a,W=0xf4f4f0;
  box(26,3.2,6.4,R,0,1.2,0,g,true);const bug=box(5.6,3.2,4.6,R,14.6,1.2,0,g);bug.rotation.y=Math.PI/4;bug.scale.set(4.4,3.2,4.4);box(26.4,.5,6.6,0x2a2a2a,0,-.2,0,g);box(26.6,.3,6.7,W,0,2.9,0,g);
  box(9,4,5.4,W,-5,5,0,g,true);box(6,2.4,4.8,W,-5,8.2,0,g);for(let i=0;i<6;i++){box(.9,.7,.1,0x2a3a4a,-8.8+i*1.5,5.6,2.71,g);box(.9,.7,.1,0x2a3a4a,-8.8+i*1.5,5.6,-2.71,g)}box(.1,1,4.2,0x2a3a4a,-1.95,8.4,0,g);
  cyl(.8,4,0xf2c030,-10,7.6,0,g);cyl(.84,.6,0x2a2a2a,-10,9.6,0,g);cyl(.1,6,0xd8d8d8,-3,12.5,0,g);box(1.6,.12,.12,0xd8d8d8,-3,14.6,0,g);
  const kr=grp(5,2.9,0,g);cyl(.3,3.4,0xf2c030,0,1.7,0,kr);const arm=box(6,.3,.3,0xf2c030,3,3.3,0,kr);arm.rotation.z=.35;kr.userData.keep=1;bewegt(kr,t=>{kr.rotation.y=Math.sin(t*.25)*.8});
  for(let i=0;i<3;i++)box(1.6,1.2,1.2,[0x2a6fd0,0xf2c030,0x2a9a6a][i],9+i*1.8,3.6,(i%2?.8:-.8),g);
  const rad=grp(-3,13.3,0,g);box(1.8,.12,.3,0x2a2a2a,0,0,0,rad);rad.userData.keep=1;bewegt(rad,t=>{rad.rotation.y=t*1.6});return g}
/* Hafentor am Eingang: zwei Kranpfeiler mit Querträger und Spielname, Kai mit Pollern, Eisbrecher am Kai, Pinguin Paul auf dem Sockel */
function hafentor(){const ez=147,O=0xe8702a;
  [-1,1].forEach(s=>{const x=s*7.6;box(1.6,9,1.6,O,x,4.5,ez,scene,true);[2,4.5,7].forEach(y=>box(1.7,.15,1.7,0x2a2a2a,x,y,ez,scene));box(2.2,.5,2.2,0x6a6a6a,x,.25,ez,scene);kreis(x,ez,1.3);
    const fw=box(1.1,.6,.04,s<0?0x2a6fd0:0xd8302a,x+.55,10.8,ez,scene);cyl(.04,1.6,0x6a6a6a,x,10.3,ez,scene);fw.userData.keep=1;bewegt(fw,t=>{fw.rotation.y=Math.sin(t*2+s)*.3})});
  box(16.8,1.4,1.2,O,0,8.6,ez,scene,true);for(let i=0;i<8;i++){const b=box(.12,1.4,1.25,0x2a2a2a,-7+i*2,8.6,ez,scene);b.rotation.z=.6*(i%2?1:-1)}
  const s=schildText(CONFIG.spielname,'#fff8e6',8,1.6,CONFIG.spielname.length>12?44:60);s.position.set(0,6.9,ez+.7);scene.add(s);box(8.6,2,.2,0x2a3a5a,0,6.9,ez+.55,scene);
  /* Kai entlang des Südrands mit Pollern und Rettungsringen */
  for(let x=-188;x<=58;x+=1){if(Math.abs(x)<9)continue;inst('box',x,.35,152.2,1.04,.7,1.4,x%8<4?0x9a9a96:0x8e8e8a)}
  for(let x=-180;x<=50;x+=12){if(Math.abs(x)<12)continue;cyl(.3,.7,0x2a2a2a,x,.7,151.6,scene);sph(.36,0x2a2a2a,x,1.1,151.6,scene,1,.4,1);kreis(x,151.6,.4)}
  [-30,30].forEach(x=>{const r=new THREE.Mesh(new THREE.TorusGeometry(.5,.13,6,14),mat(0xf2702a));r.position.set(x,1.2,151.4);scene.add(r);box(.1,1.4,.1,0x6a6a6a,x,.7,151.5,scene)});
  const eb=eisbrecher(scene,1);eb.position.set(-46,-.6,165);eb.rotation.y=Math.PI;
  /* Pinguin Paul auf dem Sockel, zwei Flaggenmasten, Platten-Wege, Kisten am Kai */
  (function(){const g=grp(13,0,128);cyl(1.4,1.4,0x9a948a,0,.7,0,g,true);cyl(1.6,.2,0x8a8478,0,1.45,0,g);const q=paulM(g);q.position.y=1.55;q.scale.setScalar(2.6);q.rotation.y=Math.PI/2;leben(q);kreis(13,128,1.6);for(let i=0;i<10;i++){const a=i/10*6.283;inst('sph',13+Math.cos(a)*2.2,.15,128+Math.sin(a)*2.2,.45,.3,.4,0x9a9a96)}})();
  (function(){const g=grp(-13,0,128);box(3.6,.3,3.6,0x9a948a,0,.15,0,g,true);const gl=grp(0,1.7,0,g);gl.rotation.z=.4;cyl(.06,3,0xc8a030,0,0,0,g).position.y=1.6;const k=sph(1,0x2a6fd0,0,0,0,gl);[[0,1,0],[0,-1,0]].forEach(p=>sph(.42,0xf6f6f6,p[0],p[1]*.82,p[2],gl,1,.4,1));[[.6,.4,.5],[-.5,.2,.7],[.2,-.3,-.9],[-.7,-.1,-.6]].forEach(p=>sph(.38,0x4caf6a,p[0],p[1],p[2],gl,1,.6,.6));gl.userData.keep=1;bewegt(gl,t=>{gl.rotation.y=t*.3});kreis(-13,128,1.9)})();
  [[-5.6,137],[5.6,137],[-11,133],[11,133],[-6,118],[6,118]].forEach(p=>mlaterne(p[0],p[1]));
  fahne(-18,140,0x2a6fd0);fahne(18,140,0xd8302a);fahne(-20,124,0xf2c030);fahne(20,124,0x2a9a6a);
  polarkiste(-16,148,.2,0x2a6fd0);polarkiste(-17.6,147.4,0,0xd8302a);polarkiste(16,148.4,-.3,0xf2c030);fass(18.4,147.2,0x2a6fd0);fass(19.6,148.6,0xd8302a)}
/* Ausgang: Eistor mit zwei Eistürmen, Torflügeln aus Holz und Fahnen; Schneewall entlang der Tor-Wand */
function eistor(){const g=grp(0,0,TORZ);g.userData.keep=1;
  [-1,1].forEach(s=>{const x=s*5.6;cyl(1.6,8.5,EISBLAU,x,4.25,0,g,true);for(let i=0;i<5;i++)cone(.5,1.6,0xe8f4fc,x+Math.cos(i*1.26)*1.2,9,Math.sin(i*1.26)*1.2,g);cone(1.4,3.2,0xe8f4fc,x,10.6,0,g,true);box(.5,.8,.08,0x5a8ab0,x,2.2,1.6,g);box(.5,.8,.08,0x5a8ab0,x,5.4,1.6,g);
    const fz=grp(x,12.1,0,g);cyl(.05,2,0x6a6a6a,0,1,0,fz);const fa=box(1.6,.9,.05,s<0?0x2a6fd0:0xd8302a,.8,1.6,0,fz);fz.userData.keep=1;bewegt(fz,t=>{fa.rotation.y=Math.sin(t*2.2+s)*.35})});
  box(9.6,1.2,1.4,EISBLAU,0,7.6,0,g,true);for(let i=0;i<6;i++)cone(.4,.9,0xe8f4fc,-4+i*1.6,8.6,0,g);
  const sh=schildText('Ausgang','#eef8ff',5.2,1.2);sh.position.set(0,7.6,.75);g.add(sh);
  const fl=[-1,1].map(s=>{const p=grp(s*4.1,0,0,g);box(4,5.6,.25,0x7a5a3e,s*-2,2.8,0,p,true);for(let i=0;i<4;i++)box(.12,5.4,.32,0x4a6a8a,s*-2+(i-1.5)*.9,2.8,0,p);[1.2,4.4].forEach(y=>box(4,.16,.34,0x4a6a8a,s*-2,y,0,p));sph(.25,0xf2c230,s*-3.6,2.8,.25,p);return p});
  kreis(-5.6,TORZ,1.8);kreis(5.6,TORZ,1.8);
  [-1,1].forEach(s=>{let x=7.6;while(x<196){const w=1.4+nr()*1.6,h=1.1+nr()*1.9,xx=s*(x+w*.6),zz=TORZ+(nr()-.5)*.8;inst('sphT',xx,.3,zz,w,h,1.3+nr()*.5,nr()<.6?0xf4f8fb:0xe6eef4,nr()*3);
      const q=nr();if(q<.22){const hh=2.4+nr()*2.6;inst('box',xx+(nr()-.5),hh/2,zz-.4,1+nr()*.6,hh,1,nr()<.5?0xd4eaf8:EISBLAU,nr()*3);inst('con',xx+(nr()-.5),hh+.6,zz-.4,.6,1.2,.6,0xf2f8fc,0)}else if(q<.32){inst('con',xx,2.2+nr(),zz-.6,.9,3.6+nr()*2,.9,0xe8f4fc,0)}else if(q<.38){const g=felsen(xx,zz-1.2,1.1+nr()*.8);g.material=mat(0x5a5650);inst('sph',xx,1.6,zz-1.2,1.2,.35,1,0xf4f8fb)}
      x+=w*1.25}
    for(let x=24;x<196;x+=5+nr()*4)inst('sphT',s*x,0,TORZ-4.5-nr()*3,3+nr()*2.5,3.2+nr()*3.4,2.4+nr(),nr()<.5?0xeef4f8:0xf6f9fb,nr()*3);sperrLinie(s*7,TORZ,s*197,TORZ,1)});return{g,fl,offen:0}}
/* Südpol: Polmarkierung (Stange mit Spiegelkugel), Flaggenkreis, Bühne, Forschungszelte; dahinter die Südpol-Station auf Stelzen (Kulisse) */
function suedpolBauen(){const z0=FEST.z;scheibe(FEST.x,FEST.z,20,FARBEN.platz,.08);
  const p=grp(0,0,z0+2);for(let i=0;i<10;i++)cyl(.16,.3,i%2?0xd8302a:0xf6f6f6,0,.15+i*.3,0,p,true);const ku=new THREE.Mesh(new THREE.SphereGeometry(.55,18,12),new THREE.MeshStandardMaterial({color:0xd8dce0,metalness:.9,roughness:.15}));ku.position.y=3.4;p.add(ku);kreis(0,z0+2,.4);
  const FF=[0xd8302a,0x2a6fd0,0xf2c030,0x2a9a6a,0xf6f6f6,0x8a4ad0,0xe04a7a,0xf27a20,0x3aa8d8,0x1e2228,0x9ad83a,0xd84a2a];for(let i=0;i<12;i++){const a=i/12*6.283;fahne(Math.cos(a)*6,z0+2+Math.sin(a)*6,FF[i])}
  const bue=grp(0,0,z0-12);box(16,1,6,0xd8e4ee,0,.5,0,bue,true);box(16.4,.3,6.4,0x2a6fd0,0,1.05,0,bue);[-1,1].forEach(s=>{cyl(.4,7,EISBLAU,s*8,3.5,-2.6,bue,true);cone(.7,1.4,0xe8f4fc,s*8,7.7,-2.6,bue)});box(16.6,1.2,.5,EISBLAU,0,7,-2.6,bue);
  const gs=schildText('Geschafft!','#eef8ff',9,2);gs.position.set(0,9.2,-2.4);bue.add(gs);kreis(0,z0-12,9);box(11,5.6,.2,0x2a3a6a,0,3.8,-2.55,bue);
  [[-13,4],[13,4],[-12,14],[12,14]].forEach((q,i)=>{const g=grp(q[0],0,z0+q[1]);[-1,1].forEach(s=>{const r=box(.1,2.4,3,[0xf27a20,0xd8302a,0xf2c030,0x2a6fd0][i],s*.7,1.05,0,g,true);r.rotation.z=s*.6});box(.1,.12,3.1,0x6a6a6a,0,1.95,0,g);kreis(q[0],z0+q[1],1.4)});
  /* Kulisse: Station auf Stelzen und Eisberge im Norden */
  const st=grp(0,0,z0-34);for(let i=0;i<6;i++)[-1,1].forEach(s=>{cyl(.4,3,0x8a8a8a,-15+i*6,1.5,s*3,st)});box(36,5,8,0x9aa4ae,0,5.5,0,st);for(let i=0;i<12;i++)box(1.6,1,.1,0x2a3a4a,-16+i*2.9,6,4.05,st);box(36.4,.4,8.4,0x6a7480,0,8.2,0,st);
  sperrKasten(0,z0-34,38,9,0)}
function etappe1(){
const boden=new THREE.Mesh(new THREE.PlaneGeometry(1400,1400),mat(SCHNEE));boden.rotation.x=-Math.PI/2;boden.receiveShadow=true;scene.add(boden);
WASSER=MEERF;tundraBoden();
/* offenes Meer im Süden hinter dem Kai */
const sm=new THREE.Mesh(new THREE.PlaneGeometry(1400,600),mat(WASSER));sm.rotation.x=-Math.PI/2;sm.position.set(0,.04,152.4+300);scene.add(sm);
NETZ.forEach(q=>weg(q.s.filter((p,i)=>i%2===0||i===q.s.length-1),q.w));
weg([[0,TORZ+2],[0,TORZ-24]],5,FARBEN.platz);scheibe(0,130,15,FARBEN.platz,.07);
/* ---------- Wasser: Polarmeer, Fjord, Gletscherbach (Brücken dort, wo Wege kreuzen), Lagune, Hafenbecken ---------- */
WL.forEach(q=>{const br=querungen(q.s).map(c=>brueckeW(c[0],c[1],q.s,q.w));meerBauen(q.s,q.w,br);BACHS.push(q.s)});
ellWasser(LAG);ellWasser(HAF);
ausgang=eistor();
hafentor();
suedpolBauen();
}
/* ==================== Etappe 2: Expeditionshafen (5 Orte) ==================== */
/* Lokale Koordinaten je Ort: +z zeigt zum Stichweg (Eingang). Der Streifen |x|<2.5 vom Eingang bis etwa zur Mitte bleibt frei. */
/* Puppe mit Kleidung: Schicht 1 dünn, 2 Fleece, 3 Parka mit Fellkapuze */
function hfPuppe(par,x,z,sch){const g=grp(x,0,z,par);cyl(.06,1.1,0x6a6a6a,0,.55,0,g);cyl(.4,.06,0x6a6a6a,0,.03,0,g);const s=[.8,.95,1.12][sch-1],col=[0x3a8ad8,0x4a9a5a,0xf27a20][sch-1];
  sph(.42,col,0,1.55,0,g,s,1.25*s,.7*s);[-1,1].forEach(q=>{const a=cyl(.12*s,.8,col,q*.42*s,1.45,0,g);a.rotation.z=q*.25});sph(.2,0xe8d8c0,0,2.25,0,g);
  if(sch===3){const r=new THREE.Mesh(new THREE.TorusGeometry(.26,.09,6,14),mat(0xe8dcc8));r.position.set(0,2.25,0);r.rotation.x=.2;g.add(r);sph(.3,col,0,2.28,-.08,g,1,1.05,1)}if(sch>=2)box(.04,.9,.02,0x2a2a2a,0,1.5,.3*s,g);return g}
function ortLager(){const R=rahmen('Ausrüstungslager'),g=R.g,RO=0xb8402e,DA=0x5a5e66;
  R.sch(0,0,11.5,0xcdbb98,.08);
  /* Halle mit Satteldach und großem Tor */
  const h=grp(0,0,-5.2,g);box(10,3.8,6,RO,0,1.9,0,h,true);giebel(h,10,6,3.8,DA,RO,.5);box(3.6,3,.12,0x6a3a2a,0,1.5,3.02,h);for(let i=0;i<5;i++)box(3.5,.05,.14,0x4a2a1a,0,.4+i*.6,3.08,h);[-1,1].forEach(s=>{box(1.4,1,.1,0xcfe6f5,s*3.4,2.2,3.02,h);box(1.6,.12,.2,0xf6f6f6,s*3.4,1.62,3.1,h)});
  box(.6,.5,.4,0xf2f0e0,3.8,3.4,3.1,h);R.kasten(0,-5.2,10.4,6.4);
  /* drei Puppen zeigen die Kleidung in Schichten */
  [-7.6,-6,-4.4].forEach((x,i)=>{hfPuppe(g,x,1.4,i+1);R.k(x,1.4,.5)});box(5,.15,1.4,0x8a6a3a,-6,.08,1.4,g);
  /* Regal mit Stiefeln und Schneeschuhen, Kisten, Schlitten, Fässer */
  const rg=grp(6.4,0,1.2,g);[0,1,2].forEach(y=>box(3.4,.08,.9,0x8a6a3a,0,.3+y*.7,0,rg));[-1,1].forEach(s=>box(.1,2,.9,0x6a4a2a,s*1.65,1,0,rg));for(let i=0;i<4;i++){box(.3,.4,.6,0x2a2a2a,-1.2+i*.8,.55,0,rg);box(.3,.4,.6,[0xd8302a,0x2a6fd0][i%2],-1.2+i*.8,1.25,0,rg)}for(let i=0;i<3;i++){const sc=sph(.5,0x6a4a2a,-1+i*1,1.95,0,rg,.5,.06,1);sc.rotation.x=.3}R.kasten(6.4,1.2,3.6,1.1);
  schlitten(-5.6,-9.6+4.6,.3,g,0x2a6fd0);R.k(-5.6,-5,1.4);schlitten(6,-2.4,-.4,g,0xf2c030);R.k(6,-2.4,1.4);
  [[8.4,-6.2,0x2a6fd0],[8.6,-4.8,0x8a6a3a],[-8.6,-6,0xd8302a]].forEach(q=>{polarkiste(q[0],q[1],nr(),q[2],g);R.k(q[0],q[1],.8)});[[9.4,-2.6],[9.8,-1.4]].forEach((q,i)=>{fass(q[0],q[1],i?0xd8302a:0x2a6fd0,g);R.k(q[0],q[1],.45)});
  /* Forscherin gibt Ausrüstung aus, zwei Kinder probieren Parkas an */
  const f=rfig(R,-3,3.6,Math.PI*.8,polarO(1,{s:1.3}));armSchwung(f,'ar',.9,.25,1.6);rfig(R,-5.2,4.2,Math.PI*.15,polarO(4,{s:1.05}));rfig(R,4.2,3.8,-Math.PI*.6,polarO(6,{s:1.05}));
  fahne(-9.6,3.6,0xd8302a,g);R.k(-9.6,3.6,.2)}
/* Wal-Skelett (Rippen als Bögen, Wirbel als Kugeln) auf einem Sockel */
function hfWalskelett(par,x,z,rot){const g=grp(x,0,z,par);g.rotation.y=rot||0;const K=0xf2ecd8;box(9,.4,2.4,0x8a8478,0,.2,0,g,true);[-3,3].forEach(q=>cyl(.15,1.6,0x6a6a6a,q,1.1,0,g));
  for(let i=0;i<18;i++){const u=i/17,y=1.9+Math.sin(u*Math.PI)*.35;sph(.2*(1.2-u*.6),K,-4+u*8.4,y,0,g)}sph(.8,K,4.8,1.9,0,g,1.4,.55,.8);
  for(let i=0;i<8;i++){const xx=-2+i*.75,r=1.1-Math.abs(i-3)*.12;const b=new THREE.Mesh(new THREE.TorusGeometry(r,.06,4,10,Math.PI),mat(K));b.position.set(xx,1.95,0);b.rotation.set(Math.PI/2,Math.PI/2,0);b.rotation.order='YXZ';b.rotation.y=Math.PI/2;b.rotation.x=Math.PI;g.add(b)}
  [-1,1].forEach(s=>{const f=box(2.2,.08,.4,K,2.6,1.6,s*.9,g);f.rotation.y=s*.5});return g}
function ortMuseum(){const R=rahmen('Polarmuseum'),g=R.g,WA=0xd8a84a,DA=0x3a3e46;
  R.sch(0,0,12.5,0xcdbb98,.08);
  const h=grp(0,0,-6.4,g);box(13,4.6,6.4,WA,0,2.3,0,h,true);giebel(h,13,6.4,4.6,DA,WA,.45);box(2.6,3.2,.12,0x5a3a22,0,1.6,3.22,h);box(3.2,.5,.6,0xf6f0e0,0,3.5,3.3,h);
  for(let i=0;i<4;i++){const x=[-5,-3,3,5][i];box(1.3,1.8,.12,0xcfe6f5,x,2.5,3.22,h);box(1.5,.12,.2,0xf6f0e0,x,1.55,3.3,h)}[-1.6,1.6].forEach(x=>{cyl(.25,4,0xf6f0e0,x,2,3.5,h);R.k(x,-2.9,.3)});
  box(4,.2,1.4,0xf6f0e0,0,4.9,3.2,h);R.kasten(0,-6.4,13.4,6.8);
  /* draußen: Wal-Skelett, Bug eines alten Holzschiffs, Forscher-Statue mit Schlitten */
  hfWalskelett(g,-7,.4,.25);R.kasten(-7,.4,9.4,2.8,.25);
  const sch=grp(7.4,0,.6,g);sch.rotation.y=-.5;const rumpf=box(4.6,2.2,2.6,0x6a4a2a,0,1.1,0,sch,true);const bug2=box(1.9,2.2,1.9,0x6a4a2a,2.2,1.1,0,sch);bug2.rotation.y=Math.PI/4;for(let i=0;i<4;i++)box(4.7,.08,2.7,0x4a3220,0,.4+i*.5,0,sch);cyl(.15,6,0x6a4a2a,-.4,4.2,0,sch);box(.1,2.4,2,0xf2ead8,-.4,4.6,0,sch);box(5,.15,2.8,0x8a6a3a,0,2.25,0,sch);R.kasten(7.4,.6,5.6,3.2,-.5);
  const st=grp(-1.8,0,-1.4,g);box(1.6,1.2,1.6,0x8a8478,0,.6,0,st,true);const m=mfig(0,0,Math.PI*.5,{j:0x7a5a3a,h:0x4a3a2a,hr:0x5a4a3a,hut:'muetze',hutf:0x7a5a3a,s:1.3,bart:1,bartf:0x6a5a4a},st);m.g.position.y=1.2;m.g.traverse(o=>{if(o.isMesh)o.material=mat(0x8a6a3a)});R.k(-1.8,-1.4,1);
  schlitten(2.6,-1.6,.2,g,0x8a6a3a);R.k(2.6,-1.6,1.4);
  /* Besucher */
  rfig(R,-4.4,4,Math.PI,polarO(2,{s:1.05}));rfig(R,-3.4,4.6,Math.PI*.9,polarO(5,{s:1.25}));rfig(R,4.6,4.8,-Math.PI*.7,polarO(7,{s:1.05}));
  [[-11,-2],[11,-3]].forEach(q=>{mlaterne(...R.P(q[0],q[1]))})}
/* Großer Globus: dreht sich, mit Polkappen und Kontinenten, in einem Messingring */
function hfGlobus(par,x,z,r){const g=grp(x,0,z,par);cyl(r*.5,.4,0x6a4a2a,0,.2,0,g,true);cyl(.12,r*.9,0xc8a030,0,r*.45+.4,0,g);const ring=new THREE.Mesh(new THREE.TorusGeometry(r*1.08,.07,6,28),mat(0xc8a030));ring.position.y=r+.9;ring.rotation.y=Math.PI/2;g.add(ring);
  const k=grp(0,r+.9,0,g);k.rotation.z=.41;const in2=grp(0,0,0,k);sph(r,0x2a6fd0,0,0,0,in2);sph(r*.42,0xf6f6f6,0,r*.82,0,in2,1,.4,1);sph(r*.5,0xf6f6f6,0,-r*.8,0,in2,1,.38,1);
  [[.6,.4,.5,.5],[-.5,.25,.7,.42],[.25,-.35,-.85,.38],[-.72,-.1,-.55,.4],[.9,.1,-.2,.32],[-.1,.55,-.7,.3]].forEach(q=>{const l=Math.hypot(q[0],q[1],q[2]);sph(r*q[3],0x4caf6a,q[0]/l*r*.86,q[1]/l*r*.86,q[2]/l*r*.86,in2,1,.6,1)});
  in2.userData.keep=1;bewegt(in2,t=>{in2.rotation.y=t*.25});return g}
function ortKarten(){const R=rahmen('Kartenhaus mit großem Globus'),g=R.g;
  R.sch(0,0,10.5,0xcdbb98,.08);
  const h=grp(0,0,-5.4,g);cyl(3.6,3.4,0xf6f2ea,0,1.7,0,h,true);cone(4.3,2.6,0x2a5a9a,0,4.7,0,h,true);sph(.3,0xf2c030,0,6.1,0,h);box(1.6,2.6,.3,0x2a5a9a,0,1.3,3.5,h);
  for(let i=0;i<6;i++){const a=i/6*6.283+.52;if(Math.abs(Math.sin(a)-1)<.2)continue;const w=box(1,1.1,.12,0xcfe6f5,Math.cos(a)*3.62,2.1,Math.sin(a)*3.62,h);w.rotation.y=-a+Math.PI/2}
  const wf=grp(0,7,0,h);cyl(.04,1.4,0x2a2a2a,0,-.4,0,wf);const nadel=grp(0,0,0,wf);box(1.2,.06,.12,0xd8302a,.3,0,0,nadel);box(.4,.06,.12,0x2a2a2a,-.4,0,0,nadel);nadel.userData.keep=1;bewegt(nadel,t=>{nadel.rotation.y=Math.sin(t*.3)*.8});R.k(0,-5.4,3.8);
  hfGlobus(g,-5.6,.6,1.7);R.k(-5.6,.6,1.6);
  /* Kartentisch mit ausgebreiteten Karten, Kompass-Rose im Boden */
  const t=tischL(g,5.4,.2,3.4,2,0x8a6a3a);[[0,0,0xf2ead0],[.5,.2,0xe8f0f6],[-.8,-.3,0xf2e0c0]].forEach((q,i)=>{const k=box(1.4,.02,1,q[2],q[0],1.03+i*.01,q[1],t);k.rotation.y=i*.4});R.kasten(5.4,.2,3.4,2);
  const ro=R.sch(0,4.2,1.8,0xe8e0d0,.1);for(let i=0;i<8;i++){const l=i%2?2.2:3.4,s=cone(.22,l/2,i%2?0xc8a030:0x2a3a5a,0,.14,4.2,g);s.rotation.set(Math.PI/2,0,0);s.rotation.order='YXZ';s.rotation.y=i*Math.PI/4;s.position.set(Math.sin(i*Math.PI/4)*l/4,.14,4.2+Math.cos(i*Math.PI/4)*l/4);s.scale.set(1,1,.15)}sph(.3,0xc8a030,0,.14,4.2,g,1,.2,1)
  rfig(R,-3.4,2.8,-Math.PI*.4,polarO(3,{s:1.05}));rfig(R,6.8,2.6,Math.PI*.9,polarO(0,{s:1.3}));rfig(R,4.2,2.6,Math.PI*.2,polarO(5,{s:1.05}));
  fahne(-8.4,-3,0x2a5a9a,g);R.k(-8.4,-3,.2);fahne(8.4,-3,0xf2c030,g);R.k(8.4,-3,.2)}
/* Wetterhütte (weißer Kasten mit Lamellen) auf Beinen */
function hfWetterhuette(par,x,z){const g=grp(x,0,z,par);[[-.5,-.4],[.5,-.4],[-.5,.4],[.5,.4]].forEach(p=>cyl(.06,1.4,0xf6f6f6,p[0],.7,p[1],g));box(1.4,1.1,1.1,0xf6f6f6,0,1.95,0,g,true);for(let i=0;i<5;i++)box(1.42,.04,.02,0xc8c8c8,0,1.5+i*.2,.56,g);const d=box(1.6,.12,1.3,0xf6f6f6,0,2.6,0,g);d.rotation.x=.1;return g}
function ortWetterballon(){const R=rahmen('Wetterballon-Startplatz'),g=R.g;
  R.sch(0,0,11.5,0xd8d0c0,.08);R.sch(-3.6,-4.6,3.2,0x9a9a9a,.12);
  /* Stationshütte mit Funkmast und Satellitenschüssel */
  const h=grp(5,0,-5.6,g);box(5,3,4,0xf27a20,0,1.5,0,h,true);box(5.3,.3,4.3,0x6a6a6a,0,3.15,0,h);box(1.2,2.2,.1,0x4a4a4a,-1,1.1,2.02,h);box(1.4,.9,.1,0xcfe6f5,1.2,1.8,2.02,h);cyl(.08,6,0xd8d8d8,1.8,6.3,-1,h);for(let i=0;i<4;i++)box(.9-i*.15,.05,.05,0xd8d8d8,1.8,4.6+i*.9,-1,h);
  const sat=sph(.8,0xf2f2f2,-1.6,3.8,-.6,h,1,1,.3);sat.rotation.y=.6;R.kasten(5,-5.6,5.4,4.4);
  hfWetterhuette(g,-7.2,1.4);R.k(-7.2,1.4,.9);
  /* Windmesser mit drehenden Schalen, Windsack */
  const wm=grp(-7.6,0,-4.4,g);cyl(.07,4.4,0x9a9a9a,0,2.2,0,wm,true);const sk=grp(0,4.5,0,wm);for(let i=0;i<3;i++){const a=i/3*6.283;box(.7,.04,.04,0x6a6a6a,Math.cos(a)*.35,0,Math.sin(a)*.35,sk).rotation.y=-a;sph(.14,0xf2f2f2,Math.cos(a)*.72,0,Math.sin(a)*.72,sk,1,.8,.6)}sk.userData.keep=1;bewegt(sk,t=>{sk.rotation.y=t*4});R.k(-7.6,-4.4,.3);
  const ws=grp(7.8,0,1.6,g);cyl(.06,3.6,0x9a9a9a,0,1.8,0,ws,true);const sack=grp(0,3.5,0,ws);[0,1,2,3].forEach(i=>{const c=cyl(.28-i*.04,.5,i%2?0xf6f6f6:0xf27a20,.3+i*.48,0,0,sack);c.rotation.z=Math.PI/2});sack.userData.keep=1;bewegt(sack,t=>{sack.rotation.y=Math.sin(t*.7)*.6;sack.rotation.z=-.15+Math.sin(t*2.3)*.06});R.k(7.8,1.6,.2);
  /* Wetterballon: steigt auf, verschwindet hoch oben und wird neu gestartet */
  const bl=grp(-3.6,0,-4.6,g);const ball=grp(0,0,0,bl);sph(1.4,0xf8f8f4,0,0,0,ball,1,1.1,1);cyl(.01,2.4,0xd8d8d8,0,-2.6,0,ball);box(.4,.3,.3,0xf27a20,0,-3.9,0,ball);
  ball.userData.keep=1;bewegt(ball,t=>{const u=(t%24)/24,y=u<.15?4.2:4.2+(u-.15)*90;ball.position.set(Math.sin(u*9)*u*6,y,u*u*-14);ball.visible=y<80;const sk2=1+Math.max(0,y-10)*.004;ball.scale.setScalar(sk2)});
  const hlf=rfig(R,-1.6,-3,-Math.PI*.5,polarO(2,{s:1.3}));armSchwung(hlf,'ar',1.8,.2,2);R.k(-3.6,-4.6,.6);
  /* Gasflaschen, Messgeräte auf dem Tisch, Kinder schauen zu */
  for(let i=0;i<4;i++){cyl(.22,1.5,0x3a8a5a,-8.6+i*.5,.75,-7.6,g);sph(.22,0x3a8a5a,-8.6+i*.5,1.5,-7.6,g)}R.kasten(-7.85,-7.6,2.4,.6);
  const ti=tischL(g,1.6,1.6,2.4,1.2,0x9a9a9a);box(.6,.4,.4,0x2a2a2a,-.6,1.2,0,ti);box(.5,.5,.3,0xf6f6f6,.5,1.25,0,ti);R.kasten(1.6,1.6,2.4,1.2);
  rfig(R,-3.2,3.6,Math.PI*.85,polarO(4,{s:1.05}));rfig(R,3.6,4,-Math.PI*.8,polarO(7,{s:1.05}));rfig(R,-5,4.4,Math.PI,polarO(1,{s:1.05}))}
/* Forschungsschiff (blau-weiß) mit A-Rahmen am Heck, der ein Krillnetz schwenkt, und drehendem Radar; schaut nach +x */
function forschungsschiff(par){const g=grp(0,0,0,par),B=0x2a4a8a,W=0xf4f4f0;
  box(13,2.2,4,B,0,.6,0,g,true);const bg=box(2.8,2.2,2.8,B,6.5,.6,0,g);bg.rotation.y=Math.PI/4;box(13.2,.25,4.1,W,0,1.75,0,g);
  box(4.4,2.4,3.4,W,2.4,3,0,g,true);box(3.2,1.4,3,W,2.6,4.9,0,g);for(let i=0;i<4;i++){box(.6,.5,.06,0x2a3a4a,.9+i*1,3.4,1.72,g);box(.6,.5,.06,0x2a3a4a,.9+i*1,3.4,-1.72,g)}box(.06,.6,2.6,0x2a3a4a,4.22,5.1,0,g);
  cyl(.06,3.4,0xd8d8d8,2.2,7.2,0,g);const rad=grp(2.2,7.5,0,g);box(1.4,.1,.25,0x2a2a2a,0,0,0,rad);rad.userData.keep=1;bewegt(rad,t=>{rad.rotation.y=t*1.8});
  const af=grp(-5.6,1.9,0,g);[-1.6,1.6].forEach(z=>{const p=box(.25,4,.25,0xf2c030,0,2,z,af)});box(.25,.25,3.5,0xf2c030,0,4,0,af);const netz=grp(0,3.9,0,af);cyl(.02,1.6,0x6a6a6a,0,-.8,0,netz);cone(.6,1.6,0xd8302a,0,-2.2,0,netz).rotation.x=Math.PI;
  af.userData.keep=1;bewegt(af,t=>{af.rotation.z=-.2-Math.max(0,Math.sin(t*.35))*.55;netz.rotation.z=-af.rotation.z});
  box(1.4,1,1,0xf27a20,-2.4,2.3,1.2,g);box(1.4,1,1,0xf2f0e0,-2.4,2.3,-1.2,g);return g}
function ortKrillschiff(){const R=rahmen('Krill-Forschungsschiff am Kai'),g=R.g;
  /* Kai-Platte vom Eingang bis zur Kaikante (Wasser beginnt bei lokal z ≈ -8) */
  box(22,.12,12,0xa8a8a2,0,.06,-1,g);for(let x=-10;x<=10;x+=4){cyl(.3,.7,0x2a2a2a,x,.75,-6.6,g);R.k(x,-6.6,.35)}
  /* Schiff im Hafenbecken, längs zur Kaikante */
  const s=forschungsschiff(g);s.position.set(0,-.3,-11.2);s.rotation.y=Math.PI;
  const sch=grp(0,0,-7.4,g);[-.9,.9].forEach(x=>box(.1,.1,2.4,0xd8d8d8,x,.9,0,sch));for(let i=0;i<6;i++)box(1.8,.06,.3,0x8a8a8a,0,.75+i*.03,-1+i*.4,sch);
  /* Container, Kühlkisten mit Krill, Kran am Kai */
  [[-8.6,-2.6,0x2a6fd0],[-8.6,.4,0xd8302a]].forEach(q=>{box(5.6,2.6,2.6,q[2],q[0],1.7,q[1],g,true);for(let i=0;i<8;i++)box(.08,2.4,2.62,dk(q[2],.8),q[0]-2.5+i*.7,1.7,q[1],g);R.kasten(q[0],q[1],5.8,2.8)});
  box(5.6,2.6,2.6,0xf2c030,-8.6,4.3,-1.1,g);
  for(let i=0;i<4;i++){const k=box(.9,.6,.6,0xf27a20,4.4+i*1.05,.7,-4.6,g,true);box(.8,.05,.5,0xe86a6a,4.4+i*1.05,1.02,-4.6,g)}R.kasten(6,-4.6,4.4,.8);
  const kr=grp(8.8,0,-1.6,g);cyl(.45,7,0xf2c030,0,3.5,0,kr,true);const arm=grp(0,7,0,kr);box(7,.4,.4,0xf2c030,-2.8,0,0,arm);cyl(.02,3.2,0x6a6a6a,-6,-1.6,0,arm);box(.8,.4,.8,0x6a6a6a,-6,-3.3,0,arm);arm.userData.keep=1;bewegt(arm,t=>{arm.rotation.y=Math.sin(t*.2)*1.1});R.k(8.8,-1.6,.6);
  /* Forscherin mit Eimer, Matrose, Besucher */
  const f=rfig(R,3.4,-2.6,Math.PI*1.2,polarO(0,{s:1.3}));eimer(...R.P(2.6,-2.2),0xf2c030);rfig(R,-4.2,-4.8,0,polarO(2,{s:1.3,hutf:0x2a3a5a}));rfig(R,-4.6,3.6,Math.PI*.9,polarO(3,{s:1.05}));rfig(R,4.6,3.2,-Math.PI*.7,polarO(5,{s:1.25}));}
function etappe2(){ortLager();ortMuseum();ortKarten();ortWetterballon();ortKrillschiff()}
/* ==================== Etappe Tundra: 7 Orte der Arktis im Polarsommer (grüner Boden) ==================== */
/* Lokale Koordinaten je Ort: +z zeigt zum Stichweg (Eingang). Der Streifen |x|<2.5 vom Eingang bis etwa zur Mitte bleibt frei. */
const TU_MOHN=0xf6d030,TU_LILA=0xa04ab0,TU_ROSA=0xe04a9a,TU_WEISS=0xf8f8f0,TU_FELS=0x8a8a84,TU_ERDE=0x6a4a30;
/* Bahn: eine Gruppe in par folgt fn(t) -> [x,z,y] und schaut in Laufrichtung (+x vorn); ex(t) bewegt Flügel und Ähnliches */
function tuBahn(par,fn,ex){const w=grp(0,0,0,par),f=t=>{const a=fn(t),b=fn(t+.05),dx=b[0]-a[0],dz=b[1]-a[1];w.position.set(a[0],a[2]||0,a[1]);if(dx*dx+dz*dz>1e-8)w.rotation.y=Math.atan2(-dz,dx);if(ex)ex(t)};bewegt(w,f);f(0);return w}
/* Ellipsen-Runde und Zickzack-Flug */
const tuEll=(cx,cz,rx,rz,v,ph,y,hop)=>t=>[cx+Math.cos(t*v+ph)*rx,cz+Math.sin(t*v+ph)*rz,(y||0)+(hop?Math.abs(Math.sin(t*hop+ph))*.06:0)];
const tuZick=(cx,cz,rx,rz,y,ph)=>t=>[cx+Math.sin(t*.45+ph)*rx,cz+Math.sin(t*.7+ph*1.7)*rz,y+Math.sin(t*2.3+ph)*.25];
/* Kleinpflanzen und Steine als Instanzen */
function tuBlume(R,x,z,c,h){h=h||.3;R.i('cyl',x,h/2,z,.025,h,.025,0x4a8a3a);R.i('blm',x,h+.03,z,.12,.08,.12,c)}
function tuWollgras(R,x,z){const h=.5+nr()*.25;R.i('cyl',x,h/2,z,.02,h,.02,0x6a8a4a);R.i('sph',x,h+.06,z,.1,.13,.1,TU_WEISS)}
function tuBusch(R,x,z,s){s=s||1;R.i('sph',x,.2*s,z,.6*s,.3*s,.5*s,0x5a7a3a,nr()*3);R.i('blm',x+.3*s,.3*s,z+.1*s,.35*s,.2*s,.3*s,0x6a8a44)}
function tuStein(R,x,z,s){s=s||.3;R.i('sph',x,s*.25,z,s,s*.55,s*.85,[0x8a8a84,0x9a968c,0x7a7a76][Math.floor(nr()*3)],nr()*3)}
function tuTeppich(R,cx,cz,rx,rz,n,cols,h){for(let i=0;i<4;i++)R.i('blm',cx+(nr()-.5)*rx,.05,cz+(nr()-.5)*rz,rx*.45,.06,rz*.45,0x6e9a46,nr()*3);
  for(let i=0;i<n;i++){const a=nr()*6.283,d=Math.sqrt(nr());tuBlume(R,cx+Math.cos(a)*rx*d,cz+Math.sin(a)*rz*d,cols[i%cols.length],(h||.3)*(.8+nr()*.4))}}
/* Streuen: n Versuche im Kreis r, nur dort, wo ok(x,z) stimmt */
function tuStreu(r,n,ok,fn){let k=0;for(let i=0;i<n*4&&k<n;i++){const a=nr()*6.283,d=Math.sqrt(nr())*r,x=Math.cos(a)*d,z=Math.sin(a)*d;if(ok&&!ok(x,z))continue;fn(x,z);k++}}
/* Felsen mit gelben und orangen Flechten (fest) */
function tuFels(R,x,z,r,col){const m=sph(r,col||TU_FELS,x,r*.42,z,R.g,1.25,.8,1);m.castShadow=true;R.i('sph',x+r*.3,r*1.15,z+r*.2,r*.32,r*.08,r*.28,0xe08a2a);R.i('sph',x-r*.4,r*1.13,z-r*.1,r*.28,r*.08,r*.3,0xc8c050);R.k(x,z,r*1.15);return m}
/* Höhe auf einem Hügel (halbe Ellipsoid-Kugel) */
function tuH(x,z,cx,cz,rx,ry,rz){const u=1-((x-cx)/rx)*((x-cx)/rx)-((z-cz)/rz)*((z-cz)/rz);return u>0?ry*Math.sqrt(u):0}
/* Tier aus teil_tiere in den Ort stellen; kr: Hindernis-Radius, d: Abstand der zwei Hinderniskreise entlang des Körpers */
function tuTier(R,fn,x,z,rot,s,kr,d,y){const q=fn(R.g);q.position.set(x,y||0,z);q.rotation.y=rot;q.scale.setScalar(s);leben(q);if(kr){const c=Math.cos(rot),n=-Math.sin(rot);d=d||0;if(d){R.k(x+c*d,z+n*d,kr);R.k(x-c*d,z-n*d,kr)}else R.k(x,z,kr)}return q}
/* Zubehör an Figuren: Fernglas vor den Augen, Lupe, Buch, Schaufel, Messstab */
function tuFernglas(m){const b=grp(0,.03,.56,m.kopf);[-1,1].forEach(s=>{const c=cyl(.075,.3,0x2a2a2e,s*.11,0,0,b);c.rotation.x=Math.PI/2});box(.1,.07,.12,0x2a2a2e,0,0,0,b);m.al.rotation.set(-2.4,0,.35);m.ar.rotation.set(-2.4,0,-.35);return b}
function tuLupe(m){const l=grp(0,-.8,.06,m.ar);cyl(.035,.32,0x6a4a2a,0,-.12,0,l);const r=new THREE.Mesh(new THREE.TorusGeometry(.17,.035,5,12),mat(0x2a2a2e));r.position.y=-.42;l.add(r);cyl(.15,.02,0xcfe6f5,0,-.42,0,l).rotation.x=Math.PI/2;return l}
function tuBuch(m,col){m.al.rotation.x=-.9;const b=grp(0,-.82,.05,m.al);box(.4,.06,.3,col||0x2a6fd0,0,0,0,b);box(.36,.065,.27,0xf6f2e6,0,.005,0,b);return b}
function tuSchaufel(m){const s=grp(0,-.8,0,m.ar);const st=cyl(.04,1.5,0x8a6a3a,0,-.1,.45,s);st.rotation.x=1.1;box(.34,.06,.42,0x6a6a70,0,-.42,1.15,s);return s}
function tuStab(m,col,l){const s=grp(0,-.8,0,m.ar);cyl(.035,l||1.8,col||0xf2f2f2,0,-(l||1.8)/2+.2,0,s);return s}
/* Hummel, Schmetterling (fliegen im Zickzack) */
function tuHummel(par,fn){let fl;const w=tuBahn(par,fn,t=>{if(!fl)return;fl[0].rotation.x=Math.sin(t*30)*.6;fl[1].rotation.x=-Math.sin(t*30)*.6});const b=grp(0,0,0,w);b.scale.setScalar(1.5);
  sph(.13,0x1e1e1e,0,0,0,b,1.35,1,1);sph(.135,0xf2c020,.04,0,0,b,.45,1,1);sph(.1,0xf6f6f0,-.15,0,0,b,.6,.8,.8);sph(.07,0x1e1e1e,.17,.01,0,b);
  fl=[-1,1].map(s=>{const f=grp(0,.1,s*.04,b);box(.16,.01,.14,0xdcecf4,0,0,s*.08,f);return f});return w}
function tuFalter(par,fn,col){let fl;const w=tuBahn(par,fn,t=>{if(!fl)return;fl[0].rotation.x=-.2-Math.abs(Math.sin(t*9))*1.1;fl[1].rotation.x=.2+Math.abs(Math.sin(t*9))*1.1});const b=grp(0,0,0,w);b.scale.setScalar(1.4);
  cyl(.025,.26,0x2a2a2a,0,0,0,b).rotation.z=Math.PI/2;fl=[-1,1].map(s=>{const f=grp(0,0,0,b);box(.3,.015,.26,col,.03,0,s*.15,f);box(.14,.016,.12,0x2a2a2a,.1,0,s*.24,f);return f});return w}
/* Lemming: klein, braun-orange mit dunklem Rückenstreif, runde Ohren, Knopfaugen */
function tuLemming(par){const g=grp(0,0,0,par);sph(.2,0xc8925a,0,.17,0,g,1.5,.85,1);sph(.12,0x3a2a1e,-.05,.3,0,g,1.6,.4,.7);sph(.14,0xe8c8a0,.02,.1,0,g,1.3,.5,.9);
  const k=grp(.27,.2,0,g);sph(.13,0xc8925a,0,0,0,k);sph(.035,0xe8a0a0,.13,-.01,0,k);[-1,1].forEach(s=>{sph(.03,0x111111,.08,.05,s*.08,k);sph(.045,0xa8724a,-.03,.11,s*.08,k)});
  [-1,1].forEach(s=>[-.15,.15].forEach(x=>sph(.045,0x5a3a2a,x,.03,s*.1,g)));sph(.04,0xc8925a,-.31,.15,0,g);g.scale.setScalar(1.6);return{g,k}}
/* Schneeeule im Flug: weiß mit dunklen Querbändern, gelbe Augen, große Flügel */
function tuEuleFlug(par,fn){let fl;const w=tuBahn(par,fn,t=>{if(!fl)return;const a=Math.sin(t*3.2)*.5;fl[0].rotation.x=-a;fl[1].rotation.x=a});const b=grp(0,0,0,w);
  sph(.45,0xf6f6f2,0,0,0,b,1.4,.75,.85);const k=grp(.55,.18,0,b);sph(.3,0xf6f6f2,0,0,0,k);[-1,1].forEach(s=>{sph(.08,0xf2c020,.24,.05,s*.12,k);sph(.04,0x111111,.3,.05,s*.12,k)});cone(.05,.12,0x2a2a2a,.3,-.07,0,k).rotation.z=-Math.PI/2;
  box(.5,.06,.4,0xf2f2ee,-.7,0,0,b);fl=[-1,1].map(s=>{const f=grp(0,.12,s*.25,b);box(.75,.06,1.5,0xf6f6f2,0,0,s*.75,f);[.3,.75,1.2].forEach(q=>box(.5,.07,.06,0x3a3a3a,-.05,.01,s*q,f));return f});return w}

/* ---------- 1. Blumentundra ---------- */
function ortBlumentundra(){const R=rahmen('Blumentundra'),g=R.g;
  R.sch(0,-1,13.8,0x84a85a,.08);
  /* feuchte Senke mit Tümpeln und Wollgras, darüber ein niedriger Holzsteg */
  R.sch(-7.5,-3,4.6,0x5f8048,.1);
  [[-6,-5.8,1],[-9,-6.3,.9],[-10.6,.8,.8]].forEach(q=>{mesh(gDisc,0x5a9ac8,q[0],.07,q[1],q[2],.14,q[2]*.8,g);R.k(q[0],q[1],q[2]+.2)});
  const st=grp(-7.6,0,-2.2,g);box(9.8,.1,1.4,0x9a7a4a,0,.22,0,st,true);for(let i=0;i<14;i++)box(.08,.03,1.42,0x6a4a2a,-4.55+i*.7,.285,0,st);for(let i=0;i<5;i++)[-1,1].forEach(s=>box(.12,.18,.12,0x5a3a22,-4.6+i*2.3,.09,s*.6,st));
  for(let i=0;i<30;i++){const a=nr()*6.283,d=1+nr()*3.4,x=-7.5+Math.cos(a)*d,z=-3+Math.sin(a)*d;if(Math.abs(z+2.2)<1)continue;tuWollgras(R,x,z)}
  /* Blumenteppiche: Polarmohn (gelb), Steinbrech (lila Polster), Weidenröschen (rosa), Silberwurz (weiß mit gelber Mitte) */
  tuTeppich(R,4.5,-6.2,3.4,2.4,44,[TU_MOHN,TU_MOHN,TU_MOHN,0xf8f0c0],.34);
  for(let i=0;i<22;i++){const a=nr()*6.283,d=Math.sqrt(nr()),x=8.4+Math.cos(a)*2.6*d,z=-.6+Math.sin(a)*2*d;R.i('blm',x,.06,z,.3,.12,.3,0x5a8a3a);R.i('blm',x,.15,z,.22,.06,.22,TU_LILA)}
  tuTeppich(R,-2.4,-10.4,4,2.2,34,[TU_ROSA,TU_ROSA,0xc83a8a],.45);
  for(let i=0;i<26;i++){const a=nr()*6.283,d=Math.sqrt(nr()),x=7.4+Math.cos(a)*2.8*d,z=-9.6+Math.sin(a)*1.8*d;tuBlume(R,x,z,TU_WEISS,.22);R.i('sph',x,.27,z,.04,.03,.04,TU_MOHN)}
  tuStreu(13,70,(x,z)=>!(Math.abs(x)<2.6&&z>-1)&&Math.hypot(x+7.5,z+3)>4.8,(x,z)=>tuBlume(R,x,z,BLF[Math.floor(nr()*6)],.25+nr()*.15));
  tuStreu(13.5,16,(x,z)=>!(Math.abs(x)<3&&z>-1)&&Math.hypot(x+7.5,z+3)>5,(x,z)=>tuBusch(R,x,z,.7+nr()*.5));
  /* Felsen mit Flechten, Holzstäbe mit Fähnchen um die Messfläche, Zählrahmen aus Rohr */
  tuFels(R,12,-4.2,1.1);tuFels(R,-3.2,-13,1.2);tuFels(R,-13,4.4,1);tuFels(R,10.6,3.6,.8);
  [[1.6,-4.4],[7.6,-4.2],[8.2,-8],[1.2,-8.2],[4.6,-3.4],[4.4,-9.2]].forEach(p=>{R.i('cyl',p[0],.35,p[1],.03,.7,.03,0xe8e8e8);R.i('box',p[0]+.1,.62,p[1],.2,.12,.02,0xf27a20)});
  const qr=grp(5,0,-1.8,g);[[0,.55,1.1,.06],[0,-.55,1.1,.06],[.55,0,.06,1.1],[-.55,0,.06,1.1]].forEach(q=>box(q[2],.06,q[3],0xf6f6f6,q[0],.11,q[1],qr));
  /* Feldtisch mit Pflanzenpresse, Probengläsern und Bestimmungsbuch; Rucksack */
  const t=tischL(g,6.6,4.4,2,1.1,0x9a9a96);box(.6,.3,.45,0x8a5a32,-.5,1.16,0,t);for(let i=0;i<4;i++)box(.56,.02,.42,0xf2ead2,-.5,1.32+i*.04,0,t);for(let i=0;i<3;i++){cyl(.08,.22,0xcfe6f5,.3+i*.22,1.12,-.2,t);cyl(.085,.04,0xd8302a,.3+i*.22,1.25,-.2,t)}box(.5,.03,.36,0x2a9a6a,.55,1.03,.2,t);R.kasten(6.6,4.4,2.1,1.2);
  box(.55,.65,.3,0xd8302a,8.4,.33,5.6,g,true);box(.5,.2,.32,0xa8202a,8.4,.55,5.78,g);R.k(8.4,5.6,.4);
  /* Menschen: Forscherin mit Lupe und Bestimmungsbuch, Forscher am Tisch, drei Kinder */
  const f=rfig(R,-11.4,-3.8,-2.3,polarO(4,{s:1.3}));tuLupe(f);tuBuch(f,0x2a6fd0);armSchwung(f,'ar',1.05,.18,1.3);
  const fo=rfig(R,6.6,5.8,Math.PI,polarO(2,{s:1.3,bart:1,bartf:0x6a4a2a}));armSchwung(fo,'ar',1.1,.12,2.4);
  const k1=rfig(R,3,-3.6,2.8,polarO(6,{s:1.05}));tuLupe(k1);armSchwung(k1,'ar',.9,.25,1.7,1);
  const k2=mfig(-5,-2.2,.4,polarO(3,{s:1.05,y:.27}),g);R.k(-5,-2.2,.5);armSchwung(k2,'ar',2.6,.35,3);
  const k3=rfig(R,-5.6,3.2,Math.PI*.85,polarO(1,{s:1.05}));k3.ar.rotation.x=-2.1;
  /* Hummeln und Schmetterlinge über den Blumen */
  tuHummel(g,tuZick(4.5,-6.2,2.4,1.6,.85,0));tuHummel(g,tuZick(8.4,-.6,1.8,1.4,.7,2));tuHummel(g,tuZick(-2.4,-10.4,3,1.4,.9,4));tuHummel(g,tuZick(7.4,-9.6,2,1.2,.75,1));
  [[0,-6,5,3,1.6,0,0xf27a20],[-6,-8,4,2.6,1.9,1,0xf2d030],[8,-4,3.4,4,1.5,2,0xf6f6f0],[-8,2,3,2.4,1.7,3,0x5a8ae0]].forEach(q=>tuFalter(g,tuZick(q[0],q[1],q[2],q[3],q[4],q[5]),q[6]))}

/* ---------- 2. Karibu-Wanderung ---------- */
function tuKaribuLauf(R,cx,cz,rx,rz,v,ph,kalb,s){const w=tuBahn(R.g,tuEll(cx,cz,rx,rz,v,ph,0,4.2));const q=karibuM(w,kalb);q.scale.setScalar(s);leben(q);return w}
function ortKaribu(){const R=rahmen('Karibu-Wanderung'),g=R.g;
  R.sch(0,-1,15,0x93a464,.08);
  /* ausgetretener Wanderpfad der Herde */
  for(let i=0;i<40;i++){const a=i/40*6.283;R.i('blm',Math.cos(a)*9.6,.06,-7+Math.sin(a)*4.3,1.1,.05,.8,0xa89a6a,-a)}
  /* Herde auf Wanderschaft (läuft im Kreis), dazwischen grasende Tiere und Kälber */
  const v=-.17;[[0,false],[-.45,true],[1.3,false],[2.6,false],[2.15,true],[3.9,false]].forEach(q=>tuKaribuLauf(R,0,-7,9.6,4.3,v,q[0],q[1],1.4));
  [[-4.6,-7,.1],[0,-7.4,Math.PI],[4.6,-6.8,-.15]].forEach(q=>tuTier(R,p=>karibuM(p,false),q[0],q[1],q[2],1.4,.95,.8));tuTier(R,p=>karibuM(p,true),2.2,-8.6,.3,1.4,.7);
  [[11.2,-.4,2.4],[13,-4.6,2.9],[-12,-1.6,.4]].forEach(q=>tuTier(R,p=>karibuM(p,false),q[0],q[1],q[2],1.4,.95,.8));tuTier(R,p=>karibuM(p,true),12.6,1.8,2.2,1.4,.7);
  /* abgeworfene Geweihstange im Gras */
  const gw=grp(5,0,2.4,g);gw.rotation.y=.6;const ga=cyl(.06,1.6,0xd8c8a0,0,.08,0,gw);ga.rotation.z=Math.PI/2;for(let i=0;i<3;i++){const z2=cyl(.04,.5,0xd8c8a0,-.5+i*.45,.25,0,gw);z2.rotation.z=-.5}
  /* Beobachtungsstand: Plattform auf Pfosten mit Geländer und Leiter, oben zwei Menschen mit Fernglas */
  const bs=grp(9.2,0,8,g),H=2.4;[[-1.5,-1.5],[1.5,-1.5],[-1.5,1.5],[1.5,1.5]].forEach(p=>cyl(.14,H,0x7a5230,p[0],H/2,p[1],bs,true));box(3.6,.18,3.6,0x9a6a3a,0,H+.09,0,bs,true);
  [[0,-1.75,3.6,.1],[-1.75,0,.1,3.6],[1.75,0,.1,3.6]].forEach(q=>{box(q[2],.1,q[3],0x6a4220,q[0],H+1.05,q[1],bs);box(q[2],.08,q[3],0x6a4220,q[0],H+.6,q[1],bs)});[[-1.75,-1.75],[1.75,-1.75],[-1.75,1.75],[1.75,1.75]].forEach(p=>box(.12,1.1,.12,0x6a4220,p[0],H+.6,p[1],bs));
  const lt=grp(.8,0,2.3,bs);lt.rotation.x=-.3;[-.35,.35].forEach(x=>box(.08,2.8,.08,0x7a5230,x,1.3,0,lt));for(let i=0;i<6;i++)box(.7,.06,.06,0x8a5a32,0,.3+i*.42,0,lt);
  R.kasten(9.2,8,3.8,3.8);
  const b1=mfig(-.6,-.6,Math.PI*1.1,polarO(0,{s:1.3,y:H+.18}),bs);tuFernglas(b1);bewegt(b1.kopf,t=>{b1.kopf.rotation.y=Math.sin(t*.4)*.35});
  const b2=mfig(.8,-.4,Math.PI*.95,polarO(5,{s:1.05,y:H+.18}),bs);tuFernglas(b2);
  /* Spektiv auf Dreibein, Kind schaut hindurch; Begleiterin zeigt auf die Herde */
  const sp=grp(-6,0,4.2,g);[0,2.1,4.2].forEach(a=>{const l=cyl(.04,2,0x2a2a2e,Math.cos(a)*.3,.97,Math.sin(a)*.3,sp);l.rotation.set(Math.sin(a)*.15,0,-Math.cos(a)*.15)});const sr=cyl(.11,.8,0x3a5a3a,0,2.05,-.2,sp);sr.rotation.x=Math.PI/2-.15;R.k(-6,4.2,.45);
  const k1=rfig(R,-6,5.2,Math.PI,polarO(3,{s:1.05}));k1.al.rotation.x=-1.4;k1.ar.rotation.x=-1.4;
  const be=rfig(R,-8.4,6,Math.PI*.85,polarO(1,{s:1.3}));armSchwung(be,'ar',2.1,.2,1.2);rfig(R,-4.2,6.8,Math.PI*1.1,polarO(7,{s:1.05}));
  /* Felsen, Zwergbirken, Wollgras, Blumen; eine Raubmöwe kreist */
  tuFels(R,-14,-6,1.2);tuFels(R,13,-8.6,1);tuFels(R,-6,-14.2,1.3);tuFels(R,6.5,-14.4,.9);
  const frei=(x,z)=>!(Math.abs(x)<3&&z>-1)&&Math.abs(Math.hypot(x/9.6,(z+7)/4.3)-1)>.32&&!(x<-8&&z>8)&&Math.hypot(x-9.2,z-8)>3;
  tuStreu(15.5,24,frei,(x,z)=>tuBusch(R,x,z,.7+nr()*.5));tuStreu(15.5,30,frei,(x,z)=>tuWollgras(R,x,z));tuStreu(15.5,36,frei,(x,z)=>tuBlume(R,x,z,BLF[Math.floor(nr()*6)],.28));tuStreu(15.5,24,frei,(x,z)=>tuStein(R,x,z,.2+nr()*.3));
  const m=tuBahn(g,tuEll(0,-6,8,6,.35,0,9));const mb=grp(0,0,0,m);sph(.2,0x8a8a8a,0,0,0,mb,1.8,.8,.8);sph(.12,0x8a8a8a,.35,.06,0,mb);cone(.04,.14,0x2a2a2a,.5,.05,0,mb).rotation.z=-Math.PI/2;[-1,1].forEach(s=>box(.35,.04,.9,0x6a6a6a,0,.05,s*.5,mb));mb.scale.setScalar(1.6)}

/* ---------- 3. Moschusochsen-Hang ---------- */
function ortMoschus(){const R=rahmen('Moschusochsen-Hang'),g=R.g,HX=0,HZ=-9.5,RX=8.5,RY=3.2,RZ=4.4,hy=(x,z)=>tuH(x,z,HX,HZ,RX,RY,RZ);
  R.sch(0,0,12.8,0x8a9a5e,.08);
  /* Hang: grasbewachsener Hügel mit Felsblöcken, Geröll und Schneeresten */
  sph(1,0x7a8a52,HX,0,HZ,g,RX,RY,RZ).castShadow=true;R.kasten(0,-9.5,5.4,8);R.kasten(-5.4,-9.5,5,6);R.kasten(5.4,-9.5,5,6);
  [[-4.6,-10.2,.9],[2.4,-11.2,1.1],[5.8,-8.4,.8],[-1.6,-8,.7],[-6.6,-7.8,.7],[.6,-12.4,.8]].forEach(q=>{const y=hy(q[0],q[1]);const m=sph(q[2],TU_FELS,q[0],y+q[2]*.2,q[1],g,1.25,.8,1);m.castShadow=true;R.i('sph',q[0]+q[2]*.3,y+q[2]*.9,q[1],q[2]*.3,q[2]*.08,q[2]*.28,0xe08a2a)});
  for(let i=0;i<26;i++){const x=(nr()-.5)*14,z=HZ+(nr()-.5)*7,y=hy(x,z);if(y<.25)continue;R.i('sph',x,y,z,.2+nr()*.2,.12,.18,0x8a8a84,nr()*3)}
  [[-2.6,-10.8],[3.8,-10.4],[0,-12.6]].forEach(p=>R.i('sph',p[0],hy(p[0],p[1])-.12,p[1],1.1,.3,.7,0xf4f8fb));
  for(let i=0;i<30;i++){const x=(nr()-.5)*15,z=HZ+(nr()-.5)*7.6,y=hy(x,z);if(y<.2)continue;R.i('blm',x,y+.02,z,.12,.08,.12,[TU_LILA,TU_MOHN,TU_WEISS][i%3])}
  /* Verteidigungskreis: sechs Moschusochsen schauen nach außen, zwei Kälber in der Mitte */
  const cx=-5,cz=-1.5;for(let i=0;i<6;i++){const a=i/6*6.283+.3,x=cx+Math.cos(a)*3.2,z=cz+Math.sin(a)*3.2;tuTier(R,p=>moschusM(p,false),x,z,-a,1.45,1,.7)}
  tuTier(R,p=>moschusM(p,true),cx-.4,cz-.4,.4,1.45);tuTier(R,p=>moschusM(p,true),cx+.5,cz+.4,-2.8,1.45);R.k(cx,cz,1.6);
  /* zwei grasende Tiere und ein Kalb am rechten Hangfuß */
  tuTier(R,p=>moschusM(p,false),7.2,-2.4,2.7,1.45,1,.7);tuTier(R,p=>moschusM(p,false),10,1.2,2.2,1.45,1,.7);tuTier(R,p=>moschusM(p,true),8.4,.4,2.4,1.45,.7);
  /* niedrige Absperrung (sicherer Abstand), dahinter Beobachtende */
  [[-11,-3],[3,10]].forEach(q=>{const n=Math.round((q[1]-q[0])/2);for(let i=0;i<=n;i++){const x=q[0]+i*(q[1]-q[0])/n;cyl(.07,1,0x8a5a32,x,.5,5,g)}box(q[1]-q[0],.05,.05,0xf27a20,(q[0]+q[1])/2,.85,5,g);box(q[1]-q[0],.05,.05,0xf27a20,(q[0]+q[1])/2,.5,5,g);R.linie(q[0],5,q[1],5,.15)});
  const ra=rfig(R,-5,7.2,Math.PI,polarO(2,{s:1.3,hutf:0x2a5a3a}));armSchwung(ra,'ar',1.6,.25,1.1);
  const k1=rfig(R,-7.6,7.8,Math.PI*.95,polarO(4,{s:1.05}));tuFernglas(k1);
  const fo=rfig(R,5.2,7.4,Math.PI*1.05,polarO(0,{s:1.3}));fo.al.rotation.x=-1.5;fo.ar.rotation.x=-1.5;const ka=grp(0,.05,.5,fo.kopf);box(.36,.24,.2,0x2a2a2e,0,0,0,ka);cyl(.09,.16,0x2a2a2e,0,0,.16,ka).rotation.x=Math.PI/2;
  const k2=rfig(R,7.4,8.2,Math.PI*.9,polarO(5,{s:1.05}));armSchwung(k2,'al',2.6,.35,3.2);
  /* Gras, Blumen, Steine; eine Schneeammer kreist */
  const frei=(x,z)=>!(Math.abs(x)<3&&z>-1)&&hy(x,z)<.05&&Math.hypot(x-cx,z-cz)>5&&Math.hypot(x-8.6,z+.4)>3.2&&Math.abs(z-5)>.7;
  tuStreu(13,26,frei,(x,z)=>tuWollgras(R,x,z));tuStreu(13,30,frei,(x,z)=>tuBlume(R,x,z,BLF[Math.floor(nr()*6)],.26));tuStreu(13,14,frei,(x,z)=>tuBusch(R,x,z,.6+nr()*.4));tuStreu(13,20,frei,(x,z)=>tuStein(R,x,z,.2+nr()*.25));
  tuFels(R,-10.4,2.4,.9);tuFels(R,11.6,-3.6,.9);
  const v=tuBahn(g,tuEll(1,-6,6,4,.5,1,6.5));const vb=grp(0,0,0,v);sph(.16,0xf2f2ee,0,0,0,vb,1.6,.8,.8);sph(.1,0x2a2a2a,-.12,.06,0,vb,1.4,.6,.8);cone(.03,.1,0x2a2a2a,.3,0,0,vb).rotation.z=-Math.PI/2;const vf=[-1,1].map(s=>{const f=grp(0,.04,s*.08,vb);box(.25,.03,.45,0x2a2a2a,0,0,s*.22,f);return f});bewegt(vb,t=>{vf[0].rotation.x=-Math.sin(t*14)*.6;vf[1].rotation.x=Math.sin(t*14)*.6});vb.scale.setScalar(1.6)}

/* ---------- 4. Polarfuchs-Bau ---------- */
function ortFuchsbau(){const R=rahmen('Polarfuchs-Bau'),g=R.g,HX=0,HZ=-5.5,RX=4.6,RY=1.5,RZ=3.2,hy=(x,z)=>tuH(x,z,HX,HZ,RX,RY,RZ);
  R.sch(0,0,11,0x86a858,.08);
  /* Erdhügel des Baus (üppig grün, weil der Fuchs ihn düngt), mit fünf Bau-Löchern und Sandhaufen davor */
  sph(1,0x6e9a4a,HX,0,HZ,g,RX,RY,RZ).castShadow=true;R.kasten(-2.3,-5.5,4.4,5.6);R.kasten(2.3,-5.5,4.4,5.6);
  [Math.PI/2+.6,Math.PI/2-.6,.15,Math.PI-.15,-Math.PI/2+.5].forEach(a=>{const f=Math.sqrt(1-(.5/RY)*(.5/RY)),x=HX+Math.cos(a)*RX*f,z=HZ+Math.sin(a)*RZ*f;let nx=Math.cos(a)/RX,nz=Math.sin(a)/RZ;const l=Math.hypot(nx,nz);nx/=l;nz/=l;
    const h=sph(.45,0x2a1e14,x+nx*.06,.5,z+nz*.06,g,1.1,.85,.4);h.rotation.y=Math.atan2(nx,nz);R.i('sph',x+nx*.9,.08,z+nz*.9,.7,.18,.5,0xa8865a,Math.atan2(nx,nz))});
  for(let i=0;i<36;i++){const x=HX+(nr()-.5)*8,z=HZ+(nr()-.5)*5.6,y=hy(x,z);if(y<.3)continue;R.i('blm',x,y+.02,z,.12,.08,.12,[TU_MOHN,TU_WEISS,TU_LILA,0x3f8a3a][i%4])}
  /* Fuchsmutter oben auf dem Bau, der Vater am Rand, vier Welpen spielen */
  tuTier(R,polarfuchsM,-.8,-5.6,-1.1,1.25,0,0,hy(-.8,-5.6)-.05);tuTier(R,polarfuchsM,-6,-1.4,.3,1.25,.6);
  [0,Math.PI].forEach(ph=>{const w=tuBahn(g,tuEll(4.6,.4,1.3,1,1.6,ph,0,7));const q=polarfuchsM(w);q.scale.setScalar(.65);leben(q)});
  (function(){const w=grp(-2.6,0,-1.6,g);const q=polarfuchsM(w);q.scale.setScalar(.65);q.rotation.y=-.6;leben(q);bewegt(w,t=>{w.position.y=Math.abs(Math.sin(t*2.6))*.45})})();
  tuTier(R,polarfuchsM,2.2,-2,-2.2,.65);
  /* Kamerafalle auf Dreibein, rotes Licht blinkt; Tarnzelt für die Beobachtung */
  const kf=grp(6.8,0,-4,g);kf.rotation.y=Math.PI*.95;[0,2.1,4.2].forEach(a=>{const l=cyl(.04,1.3,0x5a4a3a,Math.cos(a)*.28,.62,Math.sin(a)*.28,kf);l.rotation.set(Math.sin(a)*.22,0,-Math.cos(a)*.22)});box(.4,.5,.3,0x4a5a3a,0,1.45,0,kf);cyl(.1,.12,0x2a2a2e,.21,1.5,0,kf).rotation.z=Math.PI/2;
  const led=sph(.04,0xff2a2a,.21,1.65,.1,kf);bewegt(led,t=>{led.visible=(t%2)<.3});R.k(6.8,-4,.6);
  const tz=grp(-7.4,0,-6,g);tz.rotation.y=Math.PI/2;sph(1.7,0x5a6a3a,0,0,0,tz,1,.85,1);sph(.5,0x7a6a3a,.6,1,.6,tz);sph(.5,0x4a5a2a,-.8,.7,.8,tz);box(.8,.7,.1,0x1e1a14,0,.35,1.5,tz);R.k(-7.4,-6,1.8);
  /* Menschen: zwei Kinder schauen zu, Forscherin notiert, Forscher mit Fernglas */
  const k1=rfig(R,-3.8,5.6,Math.PI*1.05,polarO(3,{s:1.05}));k1.ar.rotation.x=-1.6;
  const k2=rfig(R,-5.6,6.2,Math.PI*.95,polarO(6,{s:1.05}));tuFernglas(k2);
  const fo=rfig(R,6.2,4.6,Math.PI*.85,polarO(1,{s:1.3}));tuBuch(fo,0xf2c030);armSchwung(fo,'ar',.95,.12,2.6);
  const f2=rfig(R,8.2,2.4,-Math.PI*.6,polarO(7,{s:1.3,bart:1,bartf:0x4a3a2a}));tuFernglas(f2);
  /* Felsen, Büsche, Blumen, Steine */
  tuFels(R,-9,1.6,.9);tuFels(R,8.4,-6.6,.9);
  box(.5,.6,.3,0x2a6fd0,7.6,.3,5.6,g,true);R.k(7.6,5.6,.4);
  const frei=(x,z)=>!(Math.abs(x)<3&&z>-1)&&hy(x,z)<.05&&Math.hypot(x-4.6,z-.4)>2.2&&Math.hypot(x+7.4,z+6)>2.2;
  tuStreu(11.3,40,frei,(x,z)=>tuBlume(R,x,z,BLF[Math.floor(nr()*6)],.26));tuStreu(11.3,14,frei,(x,z)=>tuBusch(R,x,z,.6+nr()*.4));tuStreu(11.3,18,frei,(x,z)=>tuWollgras(R,x,z));tuStreu(11.3,14,frei,(x,z)=>tuStein(R,x,z,.2+nr()*.25))}

/* ---------- 5. Lemming-Hügel mit Schneeeule ---------- */
function ortLemming(){const R=rahmen('Lemming-Hügel mit Schneeeule'),g=R.g,HX=-3.5,HZ=-4.5,RX=4.4,RY=1.3,RZ=3.4,hy=(x,z)=>tuH(x,z,HX,HZ,RX,RY,RZ);
  R.sch(0,0,11,0x8aa45c,.08);
  /* Hügel mit kleinen Löchern und Graswegen der Lemminge */
  sph(1,0x7a9a50,HX,0,HZ,g,RX,RY,RZ).castShadow=true;R.kasten(-5.6,-4.5,4,5.6);R.kasten(-1.4,-4.5,4,5.6);
  [.4,1.3,2.2,3,3.9,5.1].forEach(a=>{const f=Math.sqrt(1-(.4/RY)*(.4/RY)),x=HX+Math.cos(a)*RX*f,z=HZ+Math.sin(a)*RZ*f;let nx=Math.cos(a)/RX,nz=Math.sin(a)/RZ;const l=Math.hypot(nx,nz);nx/=l;nz/=l;const h=sph(.22,0x2a1e14,x+nx*.04,.4,z+nz*.04,g,1.1,.85,.4);h.rotation.y=Math.atan2(nx,nz)});
  for(let i=0;i<40;i++){const x=HX+(nr()-.5)*8,z=HZ+(nr()-.5)*6.4,y=hy(x,z);if(y<.25)continue;R.i(i%3?'cyl':'blm',x,y+.08,z,i%3?.03:.12,i%3?.2:.08,i%3?.03:.12,i%3?0x9aa864:TU_MOHN)}
  /* Lemminge: drei flitzen um den Hügel, zwei jagen sich im Gras, zwei sitzen an Löchern und schnuppern */
  [0,2.1,4.2].forEach(ph=>{const w=tuBahn(g,tuEll(HX,HZ,5.4,4.3,.55,ph,0,9));tuLemming(w)});
  [0,Math.PI].forEach(ph=>{const w=tuBahn(g,tuEll(3,-.4,1,.8,1.9,ph,0,10));tuLemming(w)});
  [[HX+Math.cos(1.3)*RX,HZ+Math.sin(1.3)*RZ+.5,1.3],[HX+Math.cos(3.9)*RX-.4,HZ+Math.sin(3.9)*RZ,3.9]].forEach((q,i)=>{const L=tuLemming(g);L.g.position.set(q[0],0,q[1]);L.g.rotation.y=-q[2];bewegt(L.k,t=>{L.k.rotation.z=Math.max(0,Math.sin(t*1.7+i*2))*.5})});
  /* Schneeeule auf dem Pfahl (Kopf dreht sich), Weibchen am Bodennest mit Eiern und Küken, zweite Eule kreist */
  cyl(.15,2.3,0x7a5a3a,4.6,1.15,-5,g,true);cyl(.2,.1,0x6a4a2a,4.6,2.3,-5,g);const e1=schneeeuleM(g);e1.position.set(4.6,2.33,-5);e1.rotation.y=-2;e1.scale.setScalar(1.1);leben(e1);R.k(4.6,-5,.45);
  sph(1.4,0x7a9a50,7.4,0,-1.4,g,1,.42,1);const ne=new THREE.Mesh(new THREE.TorusGeometry(.55,.16,5,12),mat(0x8a6a4a));ne.rotation.x=Math.PI/2;ne.position.set(7.4,.62,-1.4);g.add(ne);
  [[-.15,.1],[.18,-.05],[0,-.25]].forEach(p=>sph(.13,0xf6f6f2,7.4+p[0],.62,-1.4+p[1],g,.85,1,.85));
  [[.2,.6],[-.5,.5]].forEach(p=>{sph(.2,0xb8bcc2,7.4+p[0],.78,-1.4+p[1],g,1,1.1,1);sph(.04,0x111111,7.55+p[0],.88,-1.32+p[1],g)});
  const e2=schneeeuleM(g);e2.position.set(6.6,.32,-2.1);e2.rotation.y=-2.4;e2.scale.setScalar(1.15);leben(e2);R.k(7.2,-1.6,1.6);
  tuEuleFlug(g,tuEll(0,-3,7,5.5,.32,0,7.5));
  /* Menschen: Forscherin am Spektiv, zwei Kinder, Forscher mit Notizbuch */
  const sp=grp(-5.2,0,3.6,g);sp.rotation.y=2.3;[0,2.1,4.2].forEach(a=>{const l=cyl(.04,2.4,0x2a2a2e,Math.cos(a)*.3,1.17,Math.sin(a)*.3,sp);l.rotation.set(Math.sin(a)*.13,0,-Math.cos(a)*.13)});cyl(.11,.8,0x3a5a3a,0,2.45,.15,sp).rotation.x=Math.PI/2-.2;R.k(-5.2,3.6,.45);
  const f=rfig(R,-6,4.6,2.3,polarO(5,{s:1.3}));f.al.rotation.x=-1.3;f.ar.rotation.x=-1.3;
  const k1=rfig(R,-3.4,6.6,Math.PI*.9,polarO(0,{s:1.05}));armSchwung(k1,'ar',2.7,.3,2.8);
  const k2=rfig(R,5.4,5.2,Math.PI*1.1,polarO(2,{s:1.05}));k2.ar.rotation.x=-2.6;
  const fo=rfig(R,8.2,3.2,-Math.PI*.7,polarO(6,{s:1.3}));tuBuch(fo,0x2a9a6a);armSchwung(fo,'ar',.95,.12,2.4);
  /* Felsen, Wollgras, Blumen, Steine */
  tuFels(R,-9,1.6,1);tuFels(R,8.6,-6,.9);tuFels(R,-10.4,-2.6,.7);
  const frei=(x,z)=>!(Math.abs(x)<3&&z>-1)&&Math.abs(Math.hypot((x-HX)/5.4,(z-HZ)/4.3)-1)>.18&&Math.hypot(x-3,z+.4)>1.8&&Math.hypot(x-7.4,z+1.4)>2;
  tuStreu(11.3,30,frei,(x,z)=>tuWollgras(R,x,z));tuStreu(11.3,34,frei,(x,z)=>tuBlume(R,x,z,BLF[Math.floor(nr()*6)],.26));tuStreu(11.3,12,frei,(x,z)=>tuBusch(R,x,z,.6+nr()*.4));tuStreu(11.3,16,frei,(x,z)=>tuStein(R,x,z,.2+nr()*.25))}

/* ---------- 6. Permafrost-Grabung ---------- */
/* Erdwand mit Schichten: oben Gras, dann Humus, brauner Boden, Kies, unten blaues Eis (Permafrost) */
function tuSchichtwand(par,x,z,w,d,rot){const g=grp(x,0,z,par);g.rotation.y=rot||0;[[0,.9,0x9ccbe0],[.9,.5,0x6a5a48],[1.4,.55,0x7a5434],[1.95,.3,0x4a3424],[2.25,.2,0x6a9a44]].forEach(q=>box(w,q[1],d,q[2],0,q[0]+q[1]/2,0,g,true));
  for(let i=0;i<Math.round(w/1.4);i++)box(.5,.1,.04,0xeef8fc,-w/2+.7+i*1.4,.3+(i%2)*.3,d/2+.02,g);return g}
function ortPermafrost(){const R=rahmen('Permafrost-Grabung'),g=R.g;
  R.sch(0,0,12,0x8a9258,.08);
  /* Grabungsgrube: drei Schichtwände, Boden aus Eis, Erdwall dahinter */
  tuSchichtwand(g,0,-8,6.6,1);tuSchichtwand(g,-3,-5.6,4,1,Math.PI/2);tuSchichtwand(g,3,-5.6,4,1,-Math.PI/2);box(5,.06,4.4,0xb8dcec,0,.11,-5.4,g);
  R.kasten(0,-8,6.8,1.2);R.kasten(-3,-5.6,1.2,4.2);R.kasten(3,-5.6,1.2,4.2);
  sph(1,0x7a5a3a,0,0,-9.6,g,4.6,2.3,1.6);sph(1,0x6a9a44,0,1.45,-9.7,g,4.2,.95,1.2);[-1,1].forEach(s=>{sph(1,0x7a5a3a,s*4.4,0,-6.2,g,1.6,1.9,3);sph(1,0x6a9a44,s*4.45,1.05,-6.2,g,1.3,.95,2.6)});R.kasten(0,-10.2,7,1.6);R.kasten(-4.6,-6,1.6,4.8);R.kasten(4.6,-6,1.6,4.8);
  /* Temperaturfühler in der Wand, Kabel zum Messkasten oben */
  for(let i=0;i<4;i++){const c=cyl(.05,.4,0x9a9a9a,-1.6+i*1.1,.4+i*.5,-7.38,g);c.rotation.x=Math.PI/2;sph(.08,[0xd8302a,0xf2c030,0x2a9a6a,0x2a6fd0][i],-1.6+i*1.1,.4+i*.5,-7.16,g)}box(.7,.5,.5,0xf2c030,1.8,2.7,-8.2,g);box(.06,2.3,.06,0x2a2a2a,1.5,1.4,-7.46,g);
  /* Aushub-Haufen, Eimer, Spaten */
  [[-7.2,-2.6,1.6],[-6.8,-6.6,1.3]].forEach(q=>{sph(q[2],0x7a5434,q[0],0,q[1],g,1,.65,1);R.k(q[0],q[1],q[2]*.9)});eimer(...R.P(.8,-4),0x2a6fd0,0x7a5434);eimer(...R.P(-5,-1),0xf27a20,0x9ccbe0);
  /* Forschende in der Grube: eine gräbt (Schaufel schwingt), einer misst mit dem Stab */
  const s1=rfig(R,-1,-6,Math.PI,polarO(3,{s:1.3}));tuSchaufel(s1);armSchwung(s1,'ar',.5,.45,1.6);
  const s2=rfig(R,1.4,-6.4,Math.PI*.9,polarO(0,{s:1.3,bart:1,bartf:0x8a6a4a}));tuStab(s2,0xf27a20,1.5);armSchwung(s2,'ar',1.2,.15,1.1);
  /* Bohrgerät auf Dreibein mit drehendem Bohrer, Bohrkerne in der Kiste */
  const bo=grp(7.2,0,-3.4,g);[0,2.1,4.2].forEach(a=>{const l=cyl(.08,4.4,0xf2c030,Math.cos(a)*.75,2.05,Math.sin(a)*.75,bo);l.rotation.set(Math.sin(a)*.18,0,-Math.cos(a)*.18)});box(.5,.4,.5,0x2a2a2a,0,4.2,0,bo);box(1,.7,.8,0xd8302a,.9,.35,0,bo,true);
  const br=grp(0,0,0,bo);cyl(.08,3.6,0x9a9a9a,0,2.1,0,br);for(let i=0;i<7;i++){const f=box(.36,.04,.1,0x7a7a7a,0,.4+i*.3,0,br);f.rotation.y=i*.9}bewegt(br,t=>{br.rotation.y=t*5});R.k(7.2,-3.4,1.3);
  const bk=grp(8.6,0,-.8,g);box(2.2,.3,1,0x9a6a3a,0,.15,0,bk,true);for(let i=0;i<4;i++){const c=cyl(.11,1.9,i%2?0xb8dcec:0x9ccbe0,0,.38,-.33+i*.22,bk);c.rotation.z=Math.PI/2}R.kasten(8.6,-.8,2.3,1.1);
  const bo2=rfig(R,5.4,-1.8,2.3,polarO(5,{s:1.3}));armSchwung(bo2,'ar',1.3,.2,1.4);
  /* Zelt (orange Kuppel), Tisch mit Laptop und Probengläsern, Solarzelle, kleines Windrad, Fahne, Kisten */
  const ze=grp(-7,0,4,g);ze.rotation.y=.5;sph(2,0xf27a20,0,0,0,ze,1,.75,1);box(1,1.1,.1,0x6a2a10,0,.55,1.96,ze);R.k(-7,4,2.1);
  const ti=tischL(g,6,4.6,2.2,1.1,0x9a9a96);box(.6,.03,.45,0x2a2a2e,-.4,1.03,0,ti);const sc=box(.6,.4,.03,0x2a3a5a,-.4,1.23,-.22,ti);sc.rotation.x=-.2;for(let i=0;i<4;i++)cyl(.08,.24,i%2?0x9ccbe0:0x7a5434,.35+i*.2,1.13,.1,ti);R.kasten(6,4.6,2.3,1.2);
  const so=grp(9,0,1.8,g);cyl(.06,1,0x6a6a6a,0,.5,0,so);const pa=box(1.4,.06,1,0x2a3a6a,0,1.05,0,so);pa.rotation.x=-.5;R.k(9,1.8,.7);
  const wr=grp(-9.6,0,-1,g);cyl(.08,4,0xe8e8e8,0,2,0,wr,true);box(.4,.3,.3,0xe8e8e8,.15,4,0,wr);const ro=grp(.4,4,0,wr);sph(.12,0xd8302a,.05,0,0,ro);for(let i=0;i<3;i++){const h=grp(0,0,0,ro);h.rotation.x=i*2.094;box(.06,1.3,.18,0xf6f6f6,0,.65,0,h)}bewegt(ro,t=>{ro.rotation.x=t*3});R.k(-9.6,-1,.3);
  fahne(-4.6,6.2,0xf27a20,g);R.k(-4.6,6.2,.2);polarkiste(-9,-4.6,.3,0x2a6fd0,g);R.k(-9,-4.6,.8);polarkiste(9.4,-3.6,-.2,0x8a6a3a,g);R.k(9.4,-3.6,.8);
  /* Kind trägt Eimer zum Aushub, zweites Kind schaut in die Grube */
  const k1=rfig(R,-4.6,-.2,-2.2,polarO(1,{s:1.05}));armSchwung(k1,'al',.3,.15,2.2);rfig(R,3.4,-.4,Math.PI*.95,polarO(6,{s:1.05}));
  const frei=(x,z)=>!(Math.abs(x)<3&&z>-2)&&!(Math.abs(x)<6.4&&z<-2.8)&&Math.hypot(x+7,z-4)>2.6&&Math.hypot(x-7.2,z+3.4)>1.8&&Math.hypot(x-6,z-4.6)>1.8;
  tuStreu(12,24,frei,(x,z)=>tuBlume(R,x,z,BLF[Math.floor(nr()*6)],.25));tuStreu(12,16,frei,(x,z)=>tuWollgras(R,x,z));tuStreu(12,12,frei,(x,z)=>tuBusch(R,x,z,.6+nr()*.4));tuStreu(12,26,frei,(x,z)=>tuStein(R,x,z,.2+nr()*.25))}

/* ---------- 7. Gletscherbach mit Wasserfall ---------- */
function ortWasserfall(){const R=rahmen('Gletscherbach mit Wasserfall'),g=R.g,b=R.b,c=Math.cos(b.ry),s=Math.sin(b.ry);
  /* Lauf des Gletscherbachs (WL[2]) in lokalen Koordinaten; Abstand zum Bach */
  const BL=WL[2].s.map(p=>{const dx=p[0]-b.x,dz=p[1]-b.z;return[dx*c-dz*s,dx*s+dz*c]}).filter(q=>Math.hypot(q[0],q[1])<R.r+3);
  const bachAb=(x,z)=>{let m=99;BL.forEach(q=>{m=Math.min(m,Math.hypot(q[0]-x,q[1]-z))});return m};
  R.sch(-2,6,7,0x7a9a58,.08);
  /* Felsstufe mit Gletscherzunge oben, Wasserfall stürzt ins Becken */
  const fs=grp(0,0,-12.6,g);box(7,4.6,2.6,0x7a7e84,0,2.3,0,fs,true);[-1,1].forEach(q=>{const m=sph(2,0x8a8e94,q*4.1,1.2,.1,fs,1,1,.9);m.castShadow=true;sph(1.2,0x6a6e74,q*2.6,4.4,-.2,fs,1.2,.7,1)});
  sph(1,EISBLAU,0,4.7,-.4,fs,3.8,.8,1.5);sph(1,0xf4f8fb,1.4,5.2,-.6,fs,2,.5,1);sph(.8,0x6a6e74,-2.6,3.2,1.2,fs,1,.8,.6);sph(.7,0x7a7e84,2.7,2.4,1.3,fs,1,.9,.6);
  box(1.8,4.5,.14,0x9fd8f2,0,2.3,1.36,fs);box(1.1,4.5,.06,0xd8f0fa,0,2.3,1.45,fs);
  for(let i=0;i<7;i++){const sr=box(.18,.7,.05,0xffffff,-.75+i*.25,3,1.53,fs);const ph=i*.61;bewegt(sr,t=>{sr.position.y=4.2-((t*3.2+ph*4)%3.9)})}
  for(let i=0;i<5;i++){const gi=sph(.5,0xf6fbfe,-1+i*.5,.35,2.1+(i%2)*.3,fs);const ph=i*1.3;bewegt(gi,t=>{gi.scale.setScalar(.45+Math.abs(Math.sin(t*2.4+ph))*.35)})}
  R.k(0,-12.3,2.2);R.k(-3.9,-12.3,1.7);R.k(3.9,-12.3,1.7);
  /* Becken am Fuß des Wasserfalls (geht in den Bach über) */
  mesh(gDisc,WASSER,0,.07,-9.8,2.7,.1,2.4,g);mesh(gDisc,0x6ec0ea,0,.08,-10,1.4,.12,1.2,g);R.k(0,-10.2,2.6);
  /* Trittsteine quer durch den Bach (zum Anschauen) */
  let bi=0,bd=99;BL.forEach((q,i)=>{const d=Math.hypot(q[0]+10.7,q[1]+4.4);if(d<bd){bd=d;bi=i}});
  (function(){const a=BL[Math.max(0,bi-1)],e=BL[Math.min(BL.length-1,bi+1)];let nx=-(e[1]-a[1]),nz=e[0]-a[0];const l=Math.hypot(nx,nz)||1;nx/=l;nz/=l;
    for(let k=-2;k<=2;k++)R.i('sph',BL[bi][0]+nx*k*.95,.12,BL[bi][1]+nz*k*.95,.5,.2,.42,0x8a8e94,k)})();
  /* Eisschollen treiben den Bach hinunter (vom Eingang rechts bis kurz vor die Trittsteine, dort schmelzen sie weg und kommen neu) */
  const BC=[0];for(let i=1;i<BL.length;i++)BC.push(BC[i-1]+Math.hypot(BL[i][0]-BL[i-1][0],BL[i][1]-BL[i-1][1]));const LF=BC[bi]-1.6;
  const am=u=>{let i=1;while(i<BL.length-1&&BC[i]<u)i++;const f=(u-BC[i-1])/((BC[i]-BC[i-1])||1);return[BL[i-1][0]+(BL[i][0]-BL[i-1][0])*f,BL[i-1][1]+(BL[i][1]-BL[i-1][1])*f,.12]};
  [0,.33,.66].forEach((p,i)=>{const U=t=>((t*.9+p*LF)%LF+LF)%LF;let sc=null;const w=tuBahn(g,t=>am(U(t)),t=>{if(!sc)return;const u=U(t);sc.scale.setScalar(Math.max(.05,Math.min(1,u/2.5,(LF-u)/2.5)))});sc=grp(0,0,0,w);box(.9,.22,.65,i%2?EISBLAU:0xf2f8fc,0,0,0,sc);box(.4,.24,.4,0xffffff,.2,.05,.1,sc)});
  /* Pegellatte im Wasser (am Rand, die Schollen treiben vorbei) */
  const pg=grp(5.2,0,-2.5,g);box(.14,2.4,.14,0xf6f6f6,0,1.2,0,pg);for(let i=0;i<5;i++)box(.16,.2,.16,0xd8302a,0,.3+i*.45,0,pg);
  /* Pegelhäuschen mit Solarzelle und Antenne, Kisten */
  const ph=grp(-9.4,0,5,g);box(2.2,2.2,2.2,0xd8a84a,0,1.1,0,ph,true);giebel(ph,2.2,2.2,2.2,0x5a3a2a,0xd8a84a,.5);box(.8,1.6,.1,0x6a3a20,-.4,.8,1.12,ph);box(.6,.5,.1,0xcfe6f5,.6,1.4,1.12,ph);const so=box(1.2,.05,.7,0x2a3a6a,0,2.66,.5,ph);so.rotation.x=.5;cyl(.04,2,0xd8d8d8,.8,3.4,-.6,ph);R.kasten(-9.4,5,2.5,2.5);
  polarkiste(-6.8,6.8,.2,0x2a6fd0,g);R.k(-6.8,6.8,.8);fass(-7.4,8.4,0xd8302a,g);R.k(-7.4,8.4,.45);
  /* Forschende messen das Wasser: Messstab im Bach, Probenflasche; Kind mit Eimer; Kind zeigt zum Wasserfall */
  const m1=rfig(R,3.2,-1.2,2.36,polarO(2,{s:1.3}));tuStab(m1,0xf2c030,2.2);armSchwung(m1,'ar',.9,.12,1);
  const m2=rfig(R,-4.2,-3.2,-2.92,polarO(4,{s:1.3}));const fl=grp(0,-.85,.05,m2.ar);cyl(.08,.3,0xcfe6f5,0,-.1,0,fl);cyl(.05,.08,0x2a6fd0,0,.08,0,fl);armSchwung(m2,'ar',1.1,.35,.9);
  const k1=rfig(R,-1.6,-2.4,Math.PI,polarO(7,{s:1.05}));eimer(...R.P(-1,-3.4),0xf2c030,0x9fd8f2);k1.al.rotation.x=-.5;
  const k2=rfig(R,4.8,4.8,Math.PI*1.05,polarO(1,{s:1.05}));k2.ar.rotation.x=-2.4;const k3=rfig(R,6.2,5.6,Math.PI*.9,polarO(5,{s:1.05}));armSchwung(k3,'al',2.5,.3,3);
  /* Felsen, Moos-Steinbrech am Ufer, Wollgras, Steine */
  tuFels(R,-9.4,9,1);tuFels(R,6,8.6,.9);tuFels(R,-12.2,2,.8);
  const frei=(x,z)=>bachAb(x,z)>3.6&&!(Math.abs(x)<3&&z>-1)&&Math.hypot(x+9.4,z-5)>2.2&&z>-10.6;
  tuStreu(13.5,30,frei,(x,z)=>tuBlume(R,x,z,BLF[Math.floor(nr()*6)],.25));tuStreu(13.5,20,frei,(x,z)=>tuWollgras(R,x,z));tuStreu(13.5,10,frei,(x,z)=>tuBusch(R,x,z,.6+nr()*.4));
  for(let i=0;i<BL.length;i+=2){const q=BL[i],a=i>0?BL[i-1]:BL[i+1];let nx=-(q[1]-a[1]),nz=q[0]-a[0];const l=Math.hypot(nx,nz)||1;nx/=l;nz/=l;[-1,1].forEach(sg=>{const x=q[0]+nx*sg*3.5,z=q[1]+nz*sg*3.5;if(Math.hypot(x,z)>R.r-.5)return;R.i('blm',x,.08,z,.45,.1,.35,0x5a8a3a,i);R.i('blm',x+.2,.15,z,.16,.05,.16,i%4?TU_LILA:TU_WEISS)})}}

function etappeTundra(){ortBlumentundra();ortKaribu();ortMoschus();ortFuchsbau();ortLemming();ortPermafrost();ortWasserfall()}
/* ==================== Etappe Küste: Arktische Küste im Osten (7 Orte) ==================== */
/* Lokale Koordinaten je Ort: +z zeigt zum Stichweg (Eingang). Der Streifen |x|<2.5 vom Eingang bis etwa zur Mitte bleibt frei. */
/* Punkt (a,b) eines gedrehten Bauteils (bei x,z, Drehung rot) in Ortskoordinaten */
function kuL(x,z,rot,a,b){const c=Math.cos(rot),s=Math.sin(rot);return[x+a*c+b*s,z-a*s+b*c]}
/* Wasserfläche (Ellipse) im Ort: Kiesufer, Wasser, hellere Mitte; Sperre ringsum, außer einer Lücke bei Winkel ga (halber Winkel gw) */
function kuWasser(R,cx,cz,rx,rz,ga,gw){const g=R.g;mesh(gDisc,0x8f8c84,cx,.06,cz,rx+1.2,.12,rz+1.2,g).receiveShadow=true;mesh(gDisc,WASSER,cx,.1,cz,rx,.18,rz,g).receiveShadow=true;mesh(gDisc,0x3d7fae,cx-rx*.12,.12,cz+rz*.1,rx*.58,.18,rz*.52,g);
  const D=gw||0,A=6.283-2*D,n=Math.max(18,Math.round((rx+rz)*1.8));let pa=null;for(let i=0;i<=n;i++){const a=(ga||0)+D+A*i/n,x=cx+Math.cos(a)*(rx+.3),z=cz+Math.sin(a)*(rz+.3);if(pa)R.linie(pa[0],pa[1],x,z,.2);pa=[x,z]}
  for(let i=1;i<n;i+=2){const a=i/n*6.283;R.i('sph',cx+Math.cos(a)*(rx+.85),.14,cz+Math.sin(a)*(rz+.85),.38+nr()*.25,.22,.32,[0x8e949a,0x7a7e84][i%4?0:1],a)}}
/* Schwimmweste über der Jacke */
function kuWeste(m,col){box(.84,.62,.36,col||0xf27a20,0,1.34,0,m.g);box(.86,.07,.38,0xf6f6f2,0,1.46,0,m.g);return m}
/* Fernglas vor den Augen, beide Arme hoch */
function kuGlas(m){m.al.rotation.set(-2.3,0,.4);m.ar.rotation.set(-2.3,0,-.4);const b=grp(0,2.1,.64,m.g);[-1,1].forEach(s=>{const c=cyl(.08,.32,0x2a2a2e,s*.1,0,0,b);c.rotation.x=Math.PI/2});box(.12,.06,.1,0x2a2a2e,0,0,0,b);return m}
/* Schlittenhund (Husky): grau-weiß, Schwanz wedelt */
const kuHundM=automerge(function(par){return vier(par,{f:0x5a5e66,w:0xf2f2ee,d:0x1a1a1a,lf:0xe8e8e4,sc:0xf2f2ee,h:.62,bl:.6,bh:.27,bw:.22,lr:.055,bauch:1,na:.55,nl:.28,nr:.11,hr:.18,hl:1.45,ht:.15,gr:.25,oh:.9,tr:.13,tl:2,tw:7,tc:0x5a5e66})});
/* Kajak (schaut nach +x); k: Farbnummer der fahrenden Person (sonst leer). Gibt {g,pad} zurück */
function kuKajak(par,col,k){const g=grp(0,0,0,par);sph(1,col,0,.15,0,g,2.3,.26,.36).castShadow=true;sph(1,dk(col,.75),0,.13,0,g,2.32,.12,.37);const ck=cyl(.32,.08,0x2a2a2a,.1,.39,0,g);ck.scale.x=.46;let pad=null;
  if(k!=null){const m=mfig(.1,0,Math.PI/2,polarO(k,{s:1,sitzt:1,y:.2}),g);kuWeste(m,[0xf27a20,0xf2c030,0xd8302a][k%3]);m.al.rotation.x=-1.25;m.ar.rotation.x=-1.25;
    pad=grp(.82,.85,0,g);box(.05,.05,2.6,0x3a3a3a,0,0,0,pad);[-1,1].forEach(s=>box(.04,.18,.5,0xf2c030,0,0,s*1.3,pad))}
  return{g,pad}}
/* Holzhaus im Grönland-Stil: bunte Bretter, weiße Ecken und Fensterrahmen, dunkles Satteldach, Treppe zur Tür, Steinsockel */
function kuHaus(R,x,z,rot,col,w,d,rauchJa){const g=grp(x,0,z,R.g);g.rotation.y=rot;const h=2.7,W=0xf6f6f2,tx=-w*.22,wx=w*.2;
  box(w+.3,.5,d+.3,0x6a6a66,0,.25,0,g,true);box(w,h,d,col,0,.5+h/2,0,g,true);for(let i=1;i<5;i++)box(w+.03,.035,d+.03,dk(col,.82),0,.5+i*h/5,0,g);
  [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>box(.16,h,.16,W,p[0]*(w/2-.05),.5+h/2,p[1]*(d/2-.05),g));giebel(g,w,d,.5+h,0x2e3238,col,.6);
  box(.95,1.85,.1,W,tx,1.43,d/2+.05,g);box(.78,1.68,.06,0x2a4a6a,tx,1.4,d/2+.11,g);sph(.05,0xe8c050,tx+.28,1.4,d/2+.15,g);
  box(1.05,1.05,.06,W,wx,1.9,d/2+.03,g);box(.85,.85,.08,0xcfe6f5,wx,1.9,d/2+.05,g);box(1,.2,.26,0x8a5a32,wx,1.28,d/2+.15,g);[-.3,0,.3].forEach((q,i)=>sph(.12,[0xd8302a,0xf2c030,0xf6f6f6][i],wx+q,1.45,d/2+.16,g));
  [-1,1].forEach(s=>{box(.06,1.05,1.05,W,s*(w/2+.03),1.9,0,g);box(.08,.85,.85,0xcfe6f5,s*(w/2+.05),1.9,0,g)});box(1.05,1.05,.06,W,0,1.9,-d/2-.03,g);box(.85,.85,.08,0xcfe6f5,0,1.9,-d/2-.05,g);
  box(1.3,.5,.8,0x8a6a4a,tx,.25,d/2+.55,g);box(1.1,.25,.4,0x8a6a4a,tx,.125,d/2+1.15,g);box(.06,.9,.06,W,tx+.62,.95,d/2+.9,g);box(.06,.06,.8,W,tx+.62,1.38,d/2+.55,g);
  box(.4,1.2,.4,0x3a3a3a,w*.25,.5+h+1.1,-d*.15,g,true);if(rauchJa)rauch(g,w*.25,.5+h+1.75,-d*.15);
  R.kasten(x,z,w+.5,d+.5,rot);const p=kuL(x,z,rot,tx,d/2+1);R.k(p[0],p[1],.75);return g}
/* Wäscheleine zwischen zwei Pfosten, Wäsche flattert */
function kuWaesche(R,x,z,rot){const g=grp(x,0,z,R.g);g.rotation.y=rot;[-1.8,1.8].forEach(q=>{cyl(.06,2.3,0x8a6a4a,q,1.15,0,g,true);box(.06,.06,.6,0x8a6a4a,q,2.2,0,g);const p=kuL(x,z,rot,q,0);R.k(p[0],p[1],.25)});box(3.6,.02,.02,0xf6f6f6,0,2.17,0,g);
  const W=grp(0,2.17,0,g),T=[];[0xf2c030,0xd8302a,0x2a6fd0,0xf6f6f6,0x2a9a6a].forEach((c,i)=>{const p=grp(-1.4+i*.7,0,0,W);box(i%2?.45:.56,i%2?.72:.5,.03,c,0,i%2?-.37:-.26,0,p);box(.04,.08,.05,0xd8d8d8,0,-.03,0,p);T.push(p)});
  bewegt(W,t=>T.forEach((p,i)=>{p.rotation.x=.12+Math.sin(t*2.6+i*.9)*.22}));return g}
/* Trockengestell mit Fischen (zwei A-Böcke, zwei Stangen) */
function kuGestell(R,x,z,rot){const g=grp(x,0,z,R.g);g.rotation.y=rot;[-1.6,1.6].forEach(q=>{[-1,1].forEach(s=>{const p=box(.1,2.3,.1,0x7a5a3a,q,1.1,s*.38,g);p.rotation.x=-s*.17});const w=kuL(x,z,rot,q,0);R.k(w[0],w[1],.5)});[1.75,1.25].forEach(y=>box(3.5,.08,.08,0x6a4a2a,0,y,0,g));
  for(let i=0;i<7;i++){const fx=-1.35+i*.45;[1.75,1.25].forEach((y,k)=>{if((i+k)%2)return;box(.02,.12,.02,0x6a6a6a,fx,y-.08,0,g);sph(.1,k?0xb8a890:0xc8b8a0,fx,y-.42,0,g,.7,2.6,.35);box(.16,.1,.02,0x9a8a70,fx,y-.72,0,g)})}return g}
/* umgedrehtes Holzboot am Ufer */
function kuBoot(R,x,z,rot,col){const g=grp(x,0,z,R.g);g.rotation.y=rot;sph(1,col,0,.18,0,g,1.8,.55,.65);box(3.5,.1,.1,0x4a3a2a,0,.74,0,g);box(3.3,.05,1.22,0xf6f6f2,0,.06,0,g);R.kasten(x,z,3.8,1.5,rot);return g}

function ortSiedlung(){const R=rahmen('Bunte Holzhaus-Siedlung'),g=R.g;
  R.sch(0,0,14.6,0x96a066,.08);R.sch(0,-1,5.2,0xa8a090,.1);
  /* sechs bunte Holzhäuser im Halbkreis, Vorderseite zur Mitte */
  [[-10.2,-3.4,.9,0xc8302a,4.6,3.6,1],[-4.6,-9.6,.35,0xf2c030,4.6,3.6,0],[4.6,-9.8,-.35,0x2a6fd0,4.6,3.6,1],[10.4,-3.6,-.9,0x2a9a6a,4.6,3.6,0],[-10.2,5.6,1.75,0x2a6fd0,4,3.4,0],[10.2,5.8,-1.75,0xc8302a,4,3.4,0]].forEach(q=>kuHaus(R,q[0],q[1],q[2],q[3],q[4],q[5],q[6]));
  /* Wäscheleine mit Wäsche, Frau hängt Wäsche auf */
  kuWaesche(R,-6,3.2,.5);const wf=rfig(R,-5.57,4.0,.5+Math.PI,polarO(6,{s:1.3}));armSchwung(wf,'ar',2.5,.35,1.6);armSchwung(wf,'al',2.3,.3,1.6,1);
  /* Trockengestell mit Fisch, umgedrehtes Boot, Kisten und Fässer */
  kuGestell(R,6.2,2.6,-.4);kuBoot(R,7,10.6,.2,0x2a6fd0);
  polarkiste(8.2,-7.8,.4,0x8a6a3a,g);R.k(8.2,-7.8,.8);fass(-12.4,1.4,0x2a6fd0,g);R.k(-12.4,1.4,.45);fass(-12.9,2.7,0xd8302a,g);R.k(-12.9,2.7,.45);
  /* Kinder spielen Ball, ein Hund läuft mit */
  const A=[-7.2,8.6],B=[-4.2,10.4],ka=rfig(R,A[0],A[1],Math.atan2(B[0]-A[0],B[1]-A[1]),polarO(4,{s:1.05})),kb=rfig(R,B[0],B[1],Math.atan2(A[0]-B[0],A[1]-B[1]),polarO(1,{s:1.05}));
  armSchwung(ka,'ar',1.3,.6,Math.PI*.55);armSchwung(kb,'ar',1.3,.6,Math.PI*.55,Math.PI);
  const ball=sph(.22,0xd8302a,A[0],1.5,A[1],g);bewegt(ball,t=>{const u=(t*.55)%2,f=(1-Math.cos(Math.PI*u))/2;ball.position.set(A[0]+(B[0]-A[0])*f,1.5+Math.abs(Math.sin(Math.PI*u))*1.8,A[1]+(B[1]-A[1])*f)});
  const hu=kuHundM(g);hu.position.set(-6.2,0,11.8);hu.rotation.y=Math.atan2(-(10.4-11.8),-4.2+6.2);leben(hu);R.k(-6.2,11.8,.6);
  /* Älterer Mann auf der Bank und eine Frau grüßen die Ankommenden */
  const bk=grp(4.4,0,8.4,g);bk.rotation.y=-.3;box(2.2,.15,.6,0x9a6a3a,0,.6,0,bk,true);box(2.2,.5,.08,0x9a6a3a,0,.95,-.28,bk);[-1,1].forEach(s=>box(.12,.6,.5,0x6a4220,s*.9,.3,0,bk));R.kasten(4.4,8.4,2.4,1,-.3);
  const al=mfig(4.4,8.5,-.3,polarO(3,{s:1.3,sitzt:1,y:.52,hr:0xd8d8d8,bart:1,bartf:0xe8e8e8}),g);armSchwung(al,'ar',2.6,.3,4.5);
  const gr=rfig(R,3.6,5.2,-.3,polarO(2,{s:1.3,st:'zoepfe'}));armSchwung(gr,'ar',2.7,.35,5,1);
  rfig(R,8.4,1.2,-.8,polarO(5,{s:1.05}));
  [[-3.2,-3.4],[3.2,-3.4]].forEach(q=>mlaterne(...R.P(q[0],q[1])));
  /* Mohn, Steinbrech, Steine im Gras */
  for(let i=0;i<46;i++){const a=nr()*6.283,q=4.5+nr()*9.8,x=Math.cos(a)*q,z=Math.sin(a)*q;if(Math.abs(x)<3&&z>-1)continue;const h=.3+nr()*.2;if(i%3){R.i('cyl',x,h/2,z,.025,h,.025,0x5a8a3a);R.i('blm',x,h+.04,z,.13,.08,.13,i%2?0xf6d838:0xf6f2e0)}else R.i('sph',x,.08,z,.36,.12,.3,0x6a8a3a,i)}
  for(let i=0;i<10;i++){const a=i*.63+.3,q=13.2+nr()*.8;R.i('sph',Math.cos(a)*q,.2,Math.sin(a)*q-.5,.5+nr()*.3,.3,.45,0x8a867e,a)}}

function ortKajakBucht(){const R=rahmen('Kajak-Bucht'),g=R.g;
  R.sch(1,0,10.8,0xb0a48a,.08);
  /* kleine Bucht (geht ins Fjordwasser über) mit Steg; Lücke im Ufer-Hindernis nur für den Steg */
  const bx=-6.2,bz=-3.4,brx=5.4,brz=5;kuWasser(R,bx,bz,brx,brz,0,.15);
  const st=grp(-1.4,0,bz,g);box(4.2,.12,1.4,0x9a6a3a,0,.24,0,st,true);for(let i=0;i<8;i++)box(.06,.03,1.42,0x6a4a2a,-1.9+i*.55,.315,0,st);[[-2,-.62],[-2,.62],[-.6,-.62],[-.6,.62],[.9,-.62],[.9,.62]].forEach(p=>cyl(.1,.6,0x6a4a2a,p[0],.05,p[1],st));
  R.linie(-.4,bz-.75,-3.5,bz-.75,.15);R.linie(-.4,bz+.75,-3.5,bz+.75,.15);R.linie(-3.5,bz-.75,-3.5,bz+.75,.15);
  /* zwei Kajaks paddeln in der Bucht im Kreis */
  [[0xd8302a,0],[0xf2c030,2.2]].forEach((q,i)=>{const k=kuKajak(g,q[0],i?7:4);vm(k.g,k.pad);const ph=i*Math.PI;
    bewegt(k.g,t=>{const a=t*.32+ph,vx=-Math.sin(a)*2.6,vz=Math.cos(a)*2.4;k.g.position.set(-7+Math.cos(a)*2.6,.02+Math.sin(t*1.7+ph)*.03,-3.6+Math.sin(a)*2.4);k.g.rotation.y=Math.atan2(-vz,vx);k.pad.rotation.x=Math.sin(t*3+ph)*.5})});
  /* Bootsschuppen mit großem Tor, Westen und Paddel an der Wand */
  const sh=grp(4.8,0,-6.6,g);sh.rotation.y=-.35;box(5,2.8,4,0xb8402e,0,1.4,0,sh,true);giebel(sh,5,4,2.8,0x2e3238,0xb8402e,.55);box(3,2.3,.1,0x6a3a2a,0,1.15,2.03,sh);box(.08,2.3,.12,0xf6f6f2,0,1.15,2.06,sh);
  [-2.4,2.4].forEach(x=>box(.14,2.8,.14,0xf6f6f2,x,1.4,2.02,sh));[0xf27a20,0xf2c030,0xd8302a].forEach((c,i)=>box(.5,.55,.14,c,2.6,1.6,-1+i*.8,sh));[-.6,.6].forEach((z,i)=>{const p=box(.06,2,.06,0x3a3a3a,-2.56,1.1,z,sh);p.rotation.x=.1;box(.05,.5,.18,i?0xf2c030:0x2a6fd0,-2.58,.25,z+.08,sh)});R.kasten(4.8,-6.6,5.4,4.4,-.35);
  /* Kajak-Gestell mit drei Kajaks, zwei Kajaks liegen am Ufer */
  const rg=grp(8.6,0,-.6,g);rg.rotation.y=Math.PI/2;[-1.4,1.4].forEach(x=>{box(.12,2.2,.12,0x7a5a3a,x,1.1,-.3,rg);box(.12,2.2,.12,0x7a5a3a,x,1.1,.3,rg);[.55,1.15,1.75].forEach(y=>box(.14,.08,.8,0x6a4a2a,x,y,0,rg))});
  [0x2a6fd0,0x2a9a6a,0xf27a20].forEach((c,i)=>{const k=kuKajak(rg,c);k.g.position.y=.7+i*.6});R.kasten(8.6,-.6,1.2,4.8,0);
  [[4.8,3.2,.25,0xd8302a],[6.4,4.6,.5,0x2a6fd0]].forEach(q=>{const k=kuKajak(g,q[3]);k.g.position.set(q[0],.06,q[1]);k.g.rotation.y=q[2];R.kasten(q[0],q[1],4.4,.9,q[2])});
  /* Rettungsring am Pfosten */
  const rr=grp(-.2,0,-.9,g);cyl(.07,1.6,0x8a6a4a,0,.8,0,rr,true);const ring=new THREE.Mesh(new THREE.TorusGeometry(.38,.1,6,14),mat(0xf27a20));ring.position.set(0,1.2,.12);rr.add(ring);R.k(-.2,-.9,.3);
  /* Kinder mit Schwimmwesten, Trainerin auf dem Steg */
  const tr=rfig(R,-2.4,bz,-Math.PI/2,polarO(0,{s:1.3}));kuWeste(tr,0xd8302a);armSchwung(tr,'ar',1.6,.35,1.4);
  [[4.4,1.2,-.6,1],[6.6,1,-1.2,3],[-3.2,4.2,-2.4,6]].forEach((q,i)=>{const m=rfig(R,q[0],q[1],q[2],polarO(q[3],{s:1.05}));kuWeste(m,[0xf2c030,0xf27a20,0xd8302a][i]);if(i===2)armSchwung(m,'ar',1.5,.25,1.2)});
  /* Bank, Steine, Tang am Ufer, Möwe kreist über der Bucht */
  const bk=grp(9.6,0,3.8,g);bk.rotation.y=-1.2;box(2,.14,.55,0x9a6a3a,0,.55,0,bk,true);[-1,1].forEach(s=>box(.12,.55,.45,0x6a4220,s*.8,.28,0,bk));R.kasten(9.6,3.8,2.2,.9,-1.2);
  for(let i=0;i<22;i++){const a=nr()*6.283,q=8+nr()*3,x=1+Math.cos(a)*q,z=Math.sin(a)*q;if(Math.hypot((x-bx)/(brx+1.4),(z-bz)/(brz+1.4))<1||(Math.abs(x)<3&&z>0)||Math.hypot(x,z)>11.5)continue;R.i('sph',x,.15,z,.3+nr()*.3,.2+nr()*.12,.3,[0x8a867e,0x9a968c,0x7a766e][i%3],i)}
  for(let i=0;i<8;i++){const a=2.2+i*.26;R.i('box',bx+Math.cos(a)*(brx+1),.13,bz+Math.sin(a)*(brz+1),.7,.03,.2,0x5a6a2a,a)}
  moewe(...R.P(-6,-3.6),4.5,7,1.3,.45)}

/* Eisbär-Junges: tollt im Kreis auf der Scholle */
function kuJunges(g,cx,cz,r,y,ph){const c=eisbaerM(g,.5);leben(c);bewegt(c,t=>{const a=t*1.1+ph;c.position.set(cx+Math.cos(a)*r,y+Math.abs(Math.sin(t*4+ph))*.14,cz+Math.sin(a)*r);c.rotation.y=-(a+Math.PI/2);c.rotation.x=Math.sin(t*4+ph)*.08});return c}
function ortPackeis(){const R=rahmen('Eisbärmutter auf dem Packeis'),g=R.g;
  R.sch(0,0,13.6,0xa8aaa2,.08);
  /* offenes Wasser mit Packeis */
  kuWasser(R,0,-5.2,10.4,6,0,0);
  R.i('cyl',-1.6,.22,-6,3.9,.44,3.2,0xf2f8fc,.3);R.i('cyl',-1.6,.12,-6,4.1,.24,3.4,0x9ccaee,.3);
  [[1.6,.6,-7.6,1.2,.45,.5,.4],[-4.4,.58,-5,.8,.35,.5,1.2],[-1.2,.58,-8.6,.8,.3,.4,.8]].forEach(q=>R.i('box',q[0],q[1],q[2],q[3],q[4],q[5],0xe4f0f8,q[6]));
  [[6,-6.4,1.8,.2],[7.6,-2.6,1.1,1],[-7.4,-3.4,1.5,2],[4.2,-9.4,1.2,.6],[-6.2,-8.4,1.3,1.4]].forEach(q=>{R.i('cyl',q[0],.2,q[1],q[2],.16,q[2]*.8,0xf2f8fc,q[3]);R.i('cyl',q[0],.13,q[1],q[2]*1.06,.1,q[2]*.84,0x9ccaee,q[3])});
  for(let i=0;i<14;i++){const a=nr()*6.283,q=nr();R.i('box',Math.cos(a)*q*8.6,.2,-5.2+Math.sin(a)*q*4.8,.3+nr()*.4,.2+nr()*.2,.3+nr()*.3,i%2?EISBLAU:0xf2f8fc,a)}
  /* Eisbärmutter auf der großen Scholle, zwei Junge spielen */
  const mu=eisbaerM(g,1.05);mu.position.set(-2.8,.44,-6.6);mu.rotation.y=-1.4;leben(mu);
  kuJunges(g,0,-5.6,.7,.44,0);kuJunges(g,0,-5.6,.7,.44,Math.PI);
  /* zwei Schollen treiben langsam */
  [[3.6,-2.8,1.2,0,.8,.5],[-8.2,-6.2,1,2,.5,.4]].forEach(q=>{const s=grp(q[0],0,q[1],g);const a=cyl(q[2],.2,0xf2f8fc,0,.2,0,s);a.scale.z=q[2]*.75;const b=cyl(q[2]*1.06,.1,0x9ccaee,0,.13,0,s);b.scale.z=q[2]*.8;
    bewegt(s,t=>{const u=t*.12+q[3];s.position.set(q[0]+Math.cos(u)*q[4],Math.sin(t*.9+q[3])*.03,q[1]+Math.sin(u)*q[5]);s.rotation.y=u*.5})});
  /* Beobachtungsplattform mit Geländer */
  box(14,.1,2.6,0x9a6a3a,0,.13,2.9,g);for(let i=0;i<10;i++)box(.05,.02,2.62,0x6a4a2a,-6.3+i*1.4,.19,2.9,g);
  for(let i=0;i<=10;i++){const x=-7+i*1.4;box(.12,1.1,.12,0x6a4a2a,x,.7,1.7,g)}[.85,1.2].forEach(y=>box(14,.08,.08,0x7a5a3a,0,y,1.7,g));[-7,7].forEach(x=>{box(.12,1.1,.12,0x6a4a2a,x,.7,3,g);box(.08,.08,1.3,0x7a5a3a,x,1.2,2.35,g);R.linie(x,1.7,x,3,.15)});R.linie(-7,1.7,7,1.7,.15);
  /* Münzfernrohr */
  const fr=grp(-5.6,0,2.4,g);cyl(.1,1.2,0x2a6fd0,0,.75,0,fr,true);const ro=cyl(.16,.7,0x2a6fd0,0,1.45,0,fr);ro.rotation.x=-(Math.PI/2-.2);R.k(-5.6,2.4,.3);
  /* Beobachtende: Forscherin mit Fernglas, Kinder zeigen, Vater mit Kind */
  kuGlas(rfig(R,-3.8,2.6,Math.PI,polarO(2,{s:1.3})));const k1=rfig(R,3.6,2.5,Math.PI*1.1,polarO(5,{s:1.05}));armSchwung(k1,'ar',1.7,.2,1.3);
  rfig(R,5.4,2.7,Math.PI*.9,polarO(0,{s:1.3}));const k2=rfig(R,-6.6,4.2,Math.PI*.8,polarO(7,{s:1.05}));armSchwung(k2,'al',1.6,.25,1.1,2);
  /* Ufer: Felsen mit Schneeresten, Moos */
  [[-11.2,2.6,1.3],[11,1.8,1.5],[-9.6,6.6,1],[9.8,7,.9]].forEach(q=>{const p=R.P(q[0],q[1]);fels(p[0],p[1],q[2]);R.i('sph',q[0],q[2]*.95,q[1],q[2]*.7,q[2]*.2,q[2]*.6,0xf4f8fb)});
  for(let i=0;i<18;i++){const a=nr()*6.283,q=5+nr()*8,x=Math.cos(a)*q,z=Math.sin(a)*q;if(z<2||(Math.abs(x)<3)||Math.hypot(x,z)>13)continue;R.i('blm',x,.1,z,.6,.06,.5,[0x7a8a5a,0xf2f6f8,0x9a9a7a][i%3],a)}}

function ortWalrossStrand(){const R=rahmen('Walross-Strand'),g=R.g;
  R.sch(0,0,11.6,0x9a958a,.08);
  /* flaches Wasser am Strand, dahinter das Polarmeer */
  kuWasser(R,.5,-10,7,2.6,0,0);
  /* Walross-Gruppe liegt auf dem Kies, Köpfe heben sich */
  [[-6.5,-5,.3],[-2.6,-6.1,-.2],[1.6,-5.4,2.9],[5.6,-6.4,3.4],[-5.2,-1.4,-.5],[3.6,-2.2,3],[7.8,-2.6,2.5]].forEach(q=>{const w=walrossM(g);w.scale.setScalar(.8);w.position.set(q[0],0,q[1]);w.rotation.y=q[2];leben(w);
    const c=Math.cos(q[2]),s=Math.sin(q[2]);R.k(q[0]+c*.8,q[1]-s*.8,1.05);R.k(q[0]-c*1,q[1]+s*1,1)});
  /* ein Walross schwimmt im flachen Wasser */
  const ws=walrossM(g);ws.scale.setScalar(.7);leben(ws);bewegt(ws,t=>{const a=t*.28,vx=-Math.sin(a)*4.4,vz=Math.cos(a)*1.1;ws.position.set(.5+Math.cos(a)*4.4,-.45+Math.sin(t*1.2)*.05,-10+Math.sin(a)*1.1);ws.rotation.y=Math.atan2(-vz,vx)});
  /* Treibholz, Tang, Felsen, Kiesel */
  [[-9.8,2.8,.4],[8.8,2.4,-.7]].forEach(q=>{const l=cyl(.22,2.8,0xb8a890,q[0],.22,q[1],g,true);l.rotation.z=Math.PI/2;l.rotation.y=q[2];const p=kuL(q[0],q[1],q[2],0,0);R.k(p[0]+Math.cos(q[2])*.8,p[1]-Math.sin(q[2])*.8,.45);R.k(p[0]-Math.cos(q[2])*.8,p[1]+Math.sin(q[2])*.8,.45)});
  [[-10,-4.4,1.2],[9.6,-6.2,1.1],[-10.4,-.8,.8]].forEach(q=>{const p=R.P(q[0],q[1]);fels(p[0],p[1],q[2])});
  for(let i=0;i<70;i++){const a=nr()*6.283,q=Math.sqrt(nr())*11,x=Math.cos(a)*q,z=Math.sin(a)*q;R.i('sph',x,.08,z,.18+nr()*.2,.1,.15+nr()*.15,[0x7a766e,0x8a867e,0xa8a49a,0x6a6660][i%4],a)}
  for(let i=0;i<10;i++){const x=-6.5+i*1.45;R.i('box',x,.1,-7.2+Math.sin(i*1.7)*.3,.8,.03,.25,0x5a6a2a,i)}
  /* Seil-Absperrung an den Seiten, Rangerin erklärt, Kinder schauen */
  [[-9.4,.4,-3.6,1.6],[3.6,1.6,9.4,.4]].forEach(q=>{for(let i=0;i<=3;i++){const x=q[0]+(q[2]-q[0])*i/3,z=q[1]+(q[3]-q[1])*i/3;cyl(.08,1,0x8a6a4a,x,.5,z,g,true)}const l=box(Math.hypot(q[2]-q[0],q[3]-q[1]),.05,.05,0xd8302a,(q[0]+q[2])/2,.85,(q[1]+q[3])/2,g);l.rotation.y=-Math.atan2(q[3]-q[1],q[2]-q[0]);R.linie(q[0],q[1],q[2],q[3],.15)});
  const rg=rfig(R,5,3.8,-Math.PI*.85,polarO(3,{s:1.3,hutf:0x2a6a3a}));armSchwung(rg,'ar',1.6,.3,1.1);
  rfig(R,-4.6,3.6,Math.PI*.95,polarO(4,{s:1.05}));const kk=rfig(R,-6.4,4.6,Math.PI*.85,polarO(1,{s:1.05}));armSchwung(kk,'ar',1.5,.2,1.4,1);kuGlas(rfig(R,7,3,-Math.PI*.9,polarO(6,{s:1.3})));
  moewe(...R.P(0,-8),6,8,2,.38)}

/* Narwal: grau-weiß gefleckt, runder Kopf, langer gedrehter Zahn (nur Erwachsene); schaut nach +x */
function kuNarwal(par,s,zahn){const g=grp(0,0,0,par);g.scale.setScalar(s||1);const F=0x8a9096,D=0x4a5058,W=0xe8ecee;
  sph(1,F,0,0,0,g,2.4,.8,.85).castShadow=true;sph(1,W,.3,-.24,0,g,2.1,.55,.72);sph(.75,F,2.2,.05,0,g,1,.85,.85);sph(.8,F,-2.5,0,0,g,1,.38,.42);
  for(let i=0;i<10;i++){const x=-1.9+(i%5)*.9,z=(i<5?.3:-.3)*(1-Math.abs(x)/3),y=.8*Math.sqrt(Math.max(0,1-(x/2.4)*(x/2.4)-(z/.85)*(z/.85)));sph(.15,D,x,y-.02,z,g,1.3,.3,1)}
  [-1,1].forEach(q=>{sph(.06,0x111111,2.6,.1,q*.5,g);const f=box(.6,.06,.3,D,1.2,-.35,q*.78,g);f.rotation.y=-q*.5});const fl=box(.7,.06,1.7,D,-3.3,0,0,g);
  if(zahn){const z=grp(2.9,.02,-.08,g);z.rotation.z=.3;const c=cone(.07,2.6,0xf0e8d0,1.3,0,0,z);c.rotation.z=-Math.PI/2;for(let i=0;i<10;i++){const r=.055*(1-i/11),b=box(.1,.025,.025,0xb8ac90,.15+i*.24,Math.cos(i*1.7)*r,Math.sin(i*1.7)*r,z);b.rotation.x=i*1.7}}
  return g}
function ortNarwalFjord(){const R=rahmen('Narwal-Fjord'),g=R.g;
  /* Ufer bis zum Fjord (hinten liegt das Fjordwasser) */
  R.sch(0,4,8.5,0x8e8a7e,.08);
  /* Aussichtsplattform mit Geländer zum Wasser */
  box(7.4,.1,3.6,0x9a6a3a,0,.13,-.4,g);for(let i=0;i<6;i++)box(.05,.02,3.62,0x6a4a2a,-3+i*1.2,.19,-.4,g);
  for(let i=0;i<=6;i++)box(.12,1.1,.12,0x6a4a2a,-3.6+i*1.2,.7,-2.2,g);[.85,1.2].forEach(y=>box(7.3,.08,.08,0x7a5a3a,0,y,-2.2,g));[-3.6,3.6].forEach(x=>{box(.12,1.1,.12,0x6a4a2a,x,.7,-.9,g);box(.08,.08,1.3,0x7a5a3a,x,1.2,-1.55,g);R.linie(x,-2.2,x,-.9,.15)});R.linie(-3.6,-2.2,3.6,-2.2,.15);
  /* zwei Münzfernrohre am Geländer */
  [-1.2,1.2].forEach(x=>{const fr=grp(x,0,-1.7,g);cyl(.1,1.2,0x2a9a6a,0,.75,0,fr,true);const ro=cyl(.16,.7,0x2a9a6a,0,1.45,0,fr);ro.rotation.x=-(Math.PI/2-.2);R.k(x,-1.7,.3)});
  /* Narwale tauchen im Fjord auf und ab (unter Wasser beginnen sie die Runde neu) */
  /* lange an der Oberfläche (Rücken und Zahn sichtbar), kurz abtauchen in der Mitte und beim Neubeginn */
  [[-9,6,-8.8,1.4,0,1.1],[-6,4,-11.6,1.4,4,1],[-11,1,-6.4,.85,6,1]].forEach(q=>{const n=kuNarwal(g,q[3],q[3]>1);vm(n);const L=q[1]-q[0],P=L/q[5];
    const Y=u=>-1.9+1.55*Math.min(1,2.5*Math.abs(Math.sin(u*Math.PI*2)));
    bewegt(n,t=>{const u=(((t+q[4])%P)+P)%P/P;n.position.set(q[0]+u*L,Y(u)*q[3],q[2]);n.rotation.z=Math.atan((Y(Math.min(1,u+.01))-Y(u))*q[3]/(L*.01))*.8})});
  /* Felsen am Ufer, Steinbrech und Moos */
  [[-9.4,1.6,1.4],[-7.2,5.4,1],[8.4,-3.2,1.6],[10,1.8,1.2],[6.8,6.4,.9],[-10.6,-1.2,.9]].forEach(q=>{const p=R.P(q[0],q[1]);fels(p[0],p[1],q[2])});
  for(let i=0;i<30;i++){const a=nr()*6.283,q=3+nr()*9,x=Math.cos(a)*q,z=4+Math.sin(a)*q*.75;if(Math.abs(x)<3&&z>-1||Math.hypot(x,z-4)>8.4)continue;if(i%2){R.i('sph',x,.1,z,.36,.12,.3,0x5a7a3a,i);R.i('blm',x,.2,z,.09,.06,.09,0xb05ac8)}else R.i('sph',x,.12,z,.25+nr()*.2,.14,.22,0x8a867e,i)}
  /* Beobachtende auf der Plattform */
  kuGlas(rfig(R,-3.1,-1.2,Math.PI,polarO(5,{s:1.3})));const k1=rfig(R,3.3,-.8,Math.PI*1.1,polarO(2,{s:1.05}));armSchwung(k1,'ar',1.8,.25,1.3);
  rfig(R,4.8,1.6,Math.PI*1.2,polarO(0,{s:1.3}));const k2=rfig(R,-5,1.4,Math.PI*.85,polarO(7,{s:1.05}));armSchwung(k2,'al',1.5,.2,1.1,2);
  moewe(...R.P(-2,-9),5,9,3,.4)}

/* Papageitaucher (sitzt): schwarzer Rücken, weißer Bauch und weißes Gesicht, bunter Schnabel, orange Füße; schaut nach +x */
function kuPapag(par,fisch){const g=grp(0,0,0,par);sph(.22,PSCHWARZ,0,.3,0,g,1,1.25,.95);sph(.18,PWEISS,.07,.27,0,g,.95,1.1,.95);sph(.14,PSCHWARZ,.03,.6,0,g);sph(.13,0xe8e8e4,.05,.58,0,g,.85,.8,1.12);
  box(.08,.15,.09,0x6a7a8a,.17,.57,0,g);box(.04,.15,.095,0xf2c030,.21,.57,0,g);const sn=box(.1,.12,.08,0xe8602a,.27,.56,0,g);sn.rotation.z=-.25;
  [-1,1].forEach(q=>{box(.06,.06,.02,0xd8302a,.12,.63,q*.125,g);box(.035,.035,.02,0x111111,.13,.63,q*.135,g);box(.14,.04,.08,0xf27a20,.07,.02,q*.07,g);box(.22,.25,.04,PSCHWARZ,-.03,.33,q*.2,g)});
  if(fisch)[-1,1].forEach(q=>sph(.04,0xc8d0d8,.29,.5,q*.07,g,.5,2,.5));return g}
/* sitzender Papageitaucher als Instanzen (spart Dreiecke): Teile werden um rot gedreht und mit s vergrößert */
function kuPapagI(R,x,y,z,rot,s,fisch){const c=Math.cos(rot),sn=Math.sin(rot),T=(k,ox,oy,oz,sx,sy,sz,col)=>R.i(k,x+(ox*c+oz*sn)*s,y+oy*s,z+(-ox*sn+oz*c)*s,sx*s,sy*s,sz*s,col,rot);
  T('sph',0,.3,0,.22,.275,.21,PSCHWARZ);T('sph',.07,.27,0,.17,.2,.17,PWEISS);T('sph',.03,.6,0,.14,.14,.14,PSCHWARZ);T('sph',.05,.58,0,.11,.104,.146,0xe8e8e4);
  T('box',.17,.57,0,.08,.15,.09,0x6a7a8a);T('box',.21,.57,0,.04,.15,.095,0xf2c030);T('box',.27,.56,0,.1,.11,.08,0xe8602a);
  [-1,1].forEach(q=>{T('box',.13,.63,q*.13,.05,.05,.03,0x111111);T('box',.07,.02,q*.07,.14,.04,.08,0xf27a20);T('box',-.03,.33,q*.2,.22,.25,.04,PSCHWARZ)});if(fisch)T('box',.29,.5,0,.03,.16,.14,0xc8d0d8)}
/* fliegender Papageitaucher auf einer Ellipse */
function kuPapagFlug(par,cx,cz,rx,rz,y,ph,sp){const g=grp(0,y,0,par),b=kuPapag(g);b.rotation.z=-1.35;b.position.y=-.3;const fl=[-1,1].map(s=>{const w=grp(0,0,s*.15,g);box(.24,.03,.42,PSCHWARZ,0,0,s*.21,w);return w});vm(g,fl[0],fl[1]);g.scale.setScalar(1.7);
  bewegt(g,t=>{const a=t*sp+ph;g.position.set(cx+Math.cos(a)*rx,y+Math.sin(t*1.3+ph)*.3,cz+Math.sin(a)*rz);g.rotation.y=Math.atan2(-Math.cos(a)*rz,-Math.sin(a)*rx);fl[0].rotation.x=Math.sin(t*16)*.8;fl[1].rotation.x=-Math.sin(t*16)*.8});return g}
function ortVogelfelsen(){const R=rahmen('Vogelfelsen mit Papageitauchern'),g=R.g;
  R.sch(0,0,11.6,0x86a05c,.08);
  /* natürlicher Vogelfelsen: verschieden große, gedrehte und gekippte Felsmassen (grau-braun), unregelmäßige Gras-Simse, dezente Kotstreifen */
  /* Block: x, z, Breite, Höhe, Tiefe, Fuß-Höhe, Drehung, Kippung, Farbe, Papageitaucher-Plätze (x im Block), Sims-Tiefe (z im Block) */
  const BL=[[-4.2,-6.4,5.6,3.2,5,0,.15,.04,0x857b70,[-2.2,-1,.4,1.8],1.7],[1.2,-6.8,6,2.4,5.2,0,-.1,-.05,0x7a7268,[-2.4,-1,.6,2.2],1.8],[5.6,-6,3.4,1.8,4.2,0,.3,.06,0x8f8579,[-.8,.8],1.2],
    [-3.4,-7.4,4.4,2.8,3.6,3.1,-.2,-.05,0x948a7d,[-1.5,-.3,1],1.25],[1.8,-7.6,4.2,3.2,3.6,2.3,.12,.04,0x7f766b,[-1.2,0,1.2],1.15],[-1.4,-8.2,3.8,2.6,3,5.4,.25,.06,0x877d71,[-1.2,-.2],1.1],
    [2.6,-8.4,2.6,2,2.6,5.4,-.3,-.07,0x8a8074,[.6],.6],[.4,-8.6,2.6,1.8,2.2,7.8,.1,.1,0x958b7e,[-.6,.6],0]];
  const SP=[];BL.forEach((q,i)=>{const bg=grp(q[0],q[5],q[1],g);bg.rotation.set(0,q[6],q[7]);const w=q[2],h=q[3],d=q[4];box(w,h,d,q[8],0,h/2,0,bg,true);
    /* Buckel auf der Vorderseite und an den Kanten brechen die Kastenform */
    for(let k=0;k<3;k++){const bx=-w/2+w*(.2+k*.3)+(nr()-.5)*.4;sph(.7+nr()*.5,dk(q[8],.9+nr()*.2),bx,h*(.3+nr()*.4),d/2-.15,bg,1.1,.8,.4)}
    [-1,1].forEach(sx=>sph(.9,dk(q[8],.95),sx*w/2,h*.55,d*.1,bg,.45,h*.5,d*.4));
    /* Gras-Simse oben (unregelmäßig), Kotstreifen vorn */
    for(let k=0;k<2+i%2;k++)sph(1,[0x5f8a3a,0x6a9a44,0x557e34][k%3],-w/2+w*(.25+k*.35)+(nr()-.5)*.6,h,q[10]-.3+(nr()-.5)*.6,bg,.9+nr()*.7,.12,.5+nr()*.3);
    if(i%2===0)box(.12,h*.35,.03,0xd2cdc0,w*(nr()-.5)*.6,h*.72,d/2+.02,bg);
    const c=Math.cos(q[6]),sn=Math.sin(q[6]);q[9].forEach(px=>{const pz=q[10];SP.push([q[0]+px*c+pz*sn,q[5]+h+px*Math.sin(q[7])+.05,q[1]-px*sn+pz*c,q[6]])});
    if(q[5]===0)R.kasten(q[0],q[1],w,d,q[6])});
  /* gestauchte Felsmassen an den Seiten und dazwischen (wie fels), Umriss bleibt unsymmetrisch */
  [[-7.2,1.1,-5.6,2,1.6,2.2,.4,0x7d746a],[7.4,.8,-7,1.6,1.3,1.8,-.3,0x8a8076],[-5.8,3.6,-8.6,1.6,1.1,1.4,.2,0x8f8579],[4.6,3,-8.2,1.4,1.2,1.3,.5,0x7a7268],[-1.6,8.6,-9.2,1.2,.9,1.1,.3,0x857b70]].forEach(q=>{const m=sph(1,q[7],q[0],q[1],q[2],g,q[3],q[4],q[5]);m.rotation.set(.15,q[6],-.1)});
  R.k(-7.2,-5.6,1.9);R.k(7.4,-7,1.5);
  /* Papageitaucher sitzen auf den Simsen und vor dem Felsen (1,6-fach, aus 25 Einheiten erkennbar) */
  [[-2.4,.08,-3.2,0],[2.8,.08,-3.2,0],[4.4,.08,-2.6,0]].forEach(p=>SP.push(p));
  SP.forEach((p,i)=>kuPapagI(R,p[0],p[1],p[2],-Math.PI/2+p[3]+(nr()-.5)*1.2,1.62,i%5===2));R.k(-2.4,-3.2,.45);R.k(2.8,-3.2,.45);R.k(4.4,-2.6,.45);
  /* einige fliegen Kreise vor dem Felsen */
  [[0,0,7,2.6,5.9,0,.45],[0,-.6,5.5,2.2,7,2,.5],[0,.4,6.4,2.8,4.8,4,.42],[0,-.2,4.6,2,8.1,1,.55],[0,.2,7.4,3,9.2,3,.4]].forEach(q=>kuPapagFlug(g,q[0],q[1],q[2],q[3],q[4],q[5],q[6]));
  /* Felsblöcke an den Seiten, Seil-Absperrung vor dem Felsen */
  [[-8.2,-3,1.5],[8.4,-3.4,1.3],[-9.4,1.4,.9],[9.2,1.8,1]].forEach(q=>{const p=R.P(q[0],q[1]);fels(p[0],p[1],q[2])});
  [[-6.6,-1.4,-2.8,-1.4],[2.8,-1.4,6.6,-1.4]].forEach(q=>{for(let i=0;i<=3;i++)cyl(.07,.9,0x8a6a4a,q[0]+(q[2]-q[0])*i/3,.45,q[1],g,true);box(q[2]-q[0],.05,.05,0xf2c030,(q[0]+q[2])/2,.78,q[1],g);R.linie(q[0],q[1],q[2],q[3],.15)});
  /* Beobachtende mit Fernglas und Spektiv */
  kuGlas(rfig(R,-4.4,3.2,Math.PI,polarO(1,{s:1.3})));const k1=rfig(R,-6.4,4.4,Math.PI*.9,polarO(4,{s:1.05}));armSchwung(k1,'ar',2,.25,1.2);
  rfig(R,4.4,3.4,Math.PI*1.1,polarO(3,{s:1.3}));kuGlas(rfig(R,6.6,4.6,Math.PI*1.15,polarO(6,{s:1.05})));
  const sp=grp(5.4,0,2.3,g);[0,2.1,4.2].forEach(a=>{const b=cyl(.03,1.5,0x3a3a3a,Math.cos(a)*.25,.7,Math.sin(a)*.25,sp);b.rotation.set(-Math.sin(a)*.3,0,Math.cos(a)*.3)});const ro=cyl(.1,.8,0x2a9a6a,0,1.5,0,sp);ro.rotation.x=-(Math.PI/2-.4);R.k(5.4,2.3,.4);
  for(let i=0;i<30;i++){const a=nr()*6.283,q=3+nr()*8,x=Math.cos(a)*q,z=Math.sin(a)*q;if(z<-3||Math.abs(x)<3&&z>-1)continue;const h=.3+nr()*.2;R.i('cyl',x,h/2,z,.025,h,.025,0x5a8a3a);R.i('blm',x,h+.04,z,.12,.08,.12,[0xf6d838,0xf6f2e0,0xe878b0][i%3])}}

/* Eisstück bricht vom Gletscher ab: schiebt sich heraus, fällt ins Wasser (Spritzer), treibt weg und schmilzt; Runde von P Sekunden */
function kuKalben(g,x0,y0,zf,ph,P){const k=grp(x0,y0,zf,g);box(1.5,1.7,1.2,0xe8f4fc,0,0,0,k);box(.9,.8,.9,0xcfe6f5,.4,.7,.1,k);const sp=sph(1,0xf6fafc,0,.2,0,g,1,.25,1);sp.userData.keep=1;sp.visible=false;
  bewegt(k,t=>{const u=(((t+ph)%P)+P)%P;sp.visible=false;if(u<4){const f=u/4;k.position.set(x0,y0,zf-.9+f*1.2);k.rotation.set(Math.max(0,u-3)*.12,0,0);k.scale.setScalar(1)}
    else if(u<5.2){const f=(u-4)/1.2;k.position.set(x0,y0-(y0-.1)*f*f,zf+.3+f*1.2);k.rotation.set(.12+f*.9,0,f*.3)}
    else{const f=u-5.2,w=Math.max(0,1-Math.max(0,f-(P-8))/2.8);k.position.set(x0-f*.35,.12+Math.sin(t*1.4)*.05,zf+1.5);k.rotation.set(.3,f*.1,.08);k.scale.setScalar(w);
      if(f<1.4){sp.visible=true;sp.position.set(x0,.2,zf+1.5);const s=.4+f*1.4;sp.scale.set(s,.25+Math.sin(f/1.4*Math.PI)*.5,s)}}});return k}
function ortGletscher(){const R=rahmen('Kalbender Gletscher'),g=R.g;
  /* Moränen-Ufer vorn, hinten das Polarmeer */
  R.sch(2,5,8.6,0x9a968c,.08);
  /* Gletscherwand im Wasser: verschieden hohe, leicht gekippte Eissäulen, tiefblaue Spalten dazwischen, gezackte Oberkante */
  const zf=-7.6,FA=[0xf2f8fc,0xcfe6f5,0xa8e0dc,0xe4f2fa,0xbfe4ee],HS=[5.6,7.2,6.4,8.4,7,9,6.2,7.8,6],DZ=[.2,-.1,.35,-.25,.15,-.3,.25,0,.3];
  box(18,6.5,.6,0x3f86b8,0,3,zf-2.5,g);box(18,4,.6,0x5a9ac8,0,7.6,zf-2.7,g);
  HS.forEach((h,i)=>{const x=-8+i*2,w=1.7+(i%3)*.08,sg=grp(x,-.2,zf+DZ[i]-1.7,g);sg.rotation.set((i%2?.04:-.03),(i%3-1)*.06,(i%4-1.5)*.015);
    box(w,h,3.4,FA[i%5],0,h/2,0,sg,true);box(.12,h*.7,.04,0x3a7ab0,(i%2?.3:-.35),h*.4,1.72,sg);if(i%3===1)box(.08,h*.4,.04,0x4a90c4,-.5,h*.55,1.72,sg);
    box(w*.9,.5,1.2,0xa8e0dc,0,.6,1.2,sg);
    const sp=cone(.5+(i%3)*.15,1.1+(i*7%5)*.25,0xf6fafc,(i%2?.3:-.2),h+.45+(i*7%5)*.12,.2,sg);sp.rotation.z=(i%2?.15:-.12);
    const kb=box(.9,.8,1,i%2?0xe4f2fa:0xcfe6f5,(i%2?-.45:.4),h+.15,-.7,sg);kb.rotation.set(.3,.4,(i%2?.35:-.3))});
  /* Gletscherzunge: Schneefläche steigt nach hinten an, mit Spalten */
  const zu=box(18,.8,6,0xeef6fa,0,8.3,-11.4,g);zu.rotation.x=.28;const zu2=box(13,.8,3.4,0xf6fafc,.6,10,-13.4,g);zu2.rotation.x=.38;
  [[-5,-10.6],[-1,-11.8],[3.4,-10.9],[6,-12]].forEach((q,i)=>{const c=box(2.4,.12,.18,0x4a90c4,q[0],8.3+(-11.4-q[1])*Math.tan(.28)+.42,q[1],g);c.rotation.set(.28,(i%2?.3:-.25),0)});
  [-6,0,6].forEach(x=>R.kasten(x,-9.3,6,3.6));
  /* zwei Eisstücke kalben nacheinander (aus den Säulen 4 und 7) */
  kuKalben(g,-2,6.6,zf+DZ[3],0,16);kuKalben(g,4,4.6,zf+DZ[6],8,16);
  /* Eisbrocken im Wasser */
  [[-10,-4,1],[-6.4,-4.4,.8],[-11.6,-2.2,.7],[-9.4,-8.6,.9]].forEach(q=>{R.i('box',q[0],.25*q[2],q[1],.9*q[2],.7*q[2],.8*q[2],EISBLAU,q[0]);R.i('box',q[0]+.6*q[2],.15*q[2],q[1]+.3,.5*q[2],.45*q[2],.5*q[2],0xe8f4fc,q[1])});
  /* Aussichtspunkt mit Geländer */
  box(10,.1,3,0x9a6a3a,1,.13,-1.1,g);for(let i=0;i<8;i++)box(.05,.02,3.02,0x6a4a2a,-2.9+i*1.15,.19,-1.1,g);
  for(let i=0;i<=8;i++)box(.12,1.1,.12,0x6a4a2a,-4+i*1.25,.7,-2.6,g);[.85,1.2].forEach(y=>box(10,.08,.08,0x7a5a3a,1,y,-2.6,g));[-4,6].forEach(x=>{box(.12,1.1,.12,0x6a4a2a,x,.7,-.6,g);box(.08,.08,2,0x7a5a3a,x,1.2,-1.6,g);R.linie(x,-2.6,x,-.6,.15)});R.linie(-4,-2.6,6,-2.6,.15);
  /* Zeitraffer-Kamera der Forschung auf einem Dreibein, kleine Fahne */
  const kam=grp(5,0,-1.8,g);[0,2.1,4.2].forEach(a=>{const b=cyl(.03,1.5,0x3a3a3a,Math.cos(a)*.25,.7,Math.sin(a)*.25,kam);b.rotation.set(-Math.sin(a)*.3,0,Math.cos(a)*.3)});box(.4,.32,.5,0x2a2a2e,0,1.55,0,kam);const ob=cyl(.1,.2,0x111111,0,1.55,-.32,kam);ob.rotation.x=Math.PI/2;box(.4,.1,.5,0xf6f6f2,0,1.76,0,kam);R.k(5,-1.8,.4);
  fahne(7.4,.6,0xf27a20,g,2.4);R.k(7.4,.6,.2);polarkiste(8.2,2.2,.3,0x2a6fd0,g);R.k(8.2,2.2,.8);
  /* Besuchende und eine Forscherin */
  const k1=rfig(R,-2.6,-1.4,Math.PI*.95,polarO(4,{s:1.05}));armSchwung(k1,'ar',1.9,.25,1.4);rfig(R,-3.8,-.4,Math.PI*.9,polarO(7,{s:1.3}));
  const fo=rfig(R,3.8,-1.4,Math.PI*1.05,polarO(1,{s:1.3}));armSchwung(fo,'ar',1.3,.12,.8);kuGlas(rfig(R,-5.4,1.8,Math.PI*.8,polarO(2,{s:1.05})));rfig(R,4.8,1.8,Math.PI*1.2,polarO(5,{s:1.3}));
  /* Moränensteine */
  for(let i=0;i<40;i++){const a=nr()*6.283,q=Math.sqrt(nr())*8.2,x=2+Math.cos(a)*q,z=5+Math.sin(a)*q;if(Math.abs(x)<3&&z>-1&&nr()<.6)continue;R.i('sph',x,.1,z,.2+nr()*.3,.15+nr()*.1,.2+nr()*.2,[0x7a766e,0x8a867e,0x6a6660,0xa8a49a][i%4],a)}
  [[-7,3.2,1.2],[9.6,-1.4,1],[-4.2,7.4,.9]].forEach(q=>{const p=R.P(q[0],q[1]);fels(p[0],p[1],q[2])});
  moewe(...R.P(-4,-5),6,10,4,.42)}

function etappeKueste(){ortSiedlung();ortKajakBucht();ortPackeis();ortWalrossStrand();ortNarwalFjord();ortVogelfelsen();ortGletscher()}
/* ==================== Etappe Meer: Polarmeer und Eisberg-Lagune (5 Orte) ==================== */
/* Lokale Koordinaten je Ort: +z zeigt zum Stichweg (Eingang). Das Wasser (imSee) ist schon gesperrt: dort steht nur Schwimmendes (nicht begehbar). Wasserhöhe: Meer y≈.08, Lagune y≈.19 */
/* liegt der lokale Punkt im Wasser (mit Rand m)? */
function meNass(R,lx,lz,m){const p=R.P(lx,lz);return imSee(p[0],p[1],m||0)}
/* Bodenplatte nur an Land: Radius schrumpft, bis der Rand nicht mehr ans Ufer (mit Kiesstreifen) reicht */
function meSch(R,lx,lz,r,col){for(;r>2;r-=.5){let ok=true;for(let i=0;i<20&&ok;i++){const a=i/20*6.283;if(meNass(R,lx+Math.cos(a)*r,lz+Math.sin(a)*r,1.5))ok=false}if(ok)break}return R.sch(lx,lz,r,col,.08)}
/* Kleinteile an Land verstreuen: fn(lx,lz) an n freien Stellen (nicht im Wasser, nicht im Eingang, nicht in frei: Liste [x,z,halbe Breite,halbe Tiefe] oder Funktion) */
function meStreu(R,n,frei,fn){const blk=typeof frei==='function'?frei:(x,z)=>frei.some(q=>Math.abs(x-q[0])<q[2]&&Math.abs(z-q[1])<q[3]);let k=0;
  for(let v=0;v<n*15&&k<n;v++){const a=nr()*6.283,d=Math.sqrt(nr())*(R.r-1),x=Math.cos(a)*d,z=Math.sin(a)*d;if(Math.abs(x)<3&&z>-1)continue;if(meNass(R,x,z,1.8)||blk(x,z))continue;fn(x,z);k++}}
/* Geländer von (x1,z1) nach (x2,z2) mit Pfosten, ab Höhe y0 */
function meGel(par,x1,z1,x2,z2,h,col,y0){y0=y0||0;const l=Math.hypot(x2-x1,z2-z1),n=Math.max(1,Math.round(l/1.6)),a=Math.atan2(-(z2-z1),x2-x1);for(let i=0;i<=n;i++){const f=i/n;box(.1,h,.1,col,x1+(x2-x1)*f,y0+h/2,z1+(z2-z1)*f,par)}
  [h,h*.55].forEach(y=>{const b=box(l,.07,.07,col,(x1+x2)/2,y0+y,(z1+z2)/2,par);b.rotation.y=a})}
/* Hütte mit Satteldach, Tür und Fenster vorne (+z), Fenster an beiden Seiten */
function meHuette(par,x,z,w,d,h,wand,dach,rot){const g=grp(x,0,z,par);g.rotation.y=rot||0;box(w,h,d,wand,0,h/2,0,g,true);giebel(g,w,d,h,dach,wand,.5);
  box(1,1.9,.1,0x5a3a22,-w*.25,.95,d/2+.04,g);sph(.06,0xe8c050,-w*.25+.32,.95,d/2+.11,g);box(1.1,.8,.1,0xcfe6f5,w*.22,1.5,d/2+.04,g);box(1.25,.1,.18,0xf6f6f6,w*.22,1.05,d/2+.08,g);
  [-1,1].forEach(s=>{box(.1,.8,1,0xcfe6f5,s*(w/2+.04),1.5,0,g);box(.18,.1,1.15,0xf6f6f6,s*(w/2+.08),1.05,0,g)});cyl(.12,1.2,0x4a4a4a,w*.3,h+1.1,-d*.2,g);return g}
/* Bank (Sitz schaut nach +z) */
function meBank(par,x,z,rot){const g=grp(x,0,z,par);g.rotation.y=rot||0;box(2,.12,.6,0x9a6a3a,0,.55,0,g,true);box(2,.5,.08,0x9a6a3a,0,.9,-.28,g);[-.85,.85].forEach(q=>box(.1,.55,.55,0x4a4a4a,q,.27,0,g));return g}
/* Fernrohr auf Säule, schwenkt langsam (Objektiv zeigt bei rot=0 nach -z) */
function meFernrohr(par,x,z,rot,ph){const g=grp(x,0,z,par);cyl(.1,1.1,0x5a6a7a,0,.55,0,g,true);cyl(.3,.08,0x5a6a7a,0,.04,0,g);const k=grp(0,1.2,0,g);const r=cyl(.12,.8,0x2a5a9a,0,.05,0,k);r.rotation.x=Math.PI/2-.15;const o=cyl(.15,.12,0x2a2a2a,0,.1,-.42,k);o.rotation.x=Math.PI/2-.15;
  bewegt(k,t=>{k.rotation.y=(rot||0)+Math.sin(t*.3+ph)*.6});return g}
/* Fahrwasser-Tonne, schaukelt im Wasser */
function meBoje(par,x,z,col,ph,y0){y0=y0||0;const g=grp(x,y0,z,par);cyl(.42,.45,col,0,.1,0,g);cone(.3,.9,col,0,.75,0,g);box(.05,.5,.05,0x2a2a2a,0,1.4,0,g);sph(.11,0xfff0a0,0,1.7,0,g);
  bewegt(g,t=>{g.position.y=y0+Math.sin(t*1.3+ph)*.07;g.rotation.z=Math.sin(t*.9+ph)*.09;g.rotation.x=Math.sin(t*.7+ph)*.06});return g}
/* Messboje für das Meereis: gelber Körper, Mast mit Solarzelle und Antenne */
function meMessboje(par,x,z,ph){const g=grp(x,0,z,par);cyl(.5,.6,0xf2c030,0,.1,0,g);cyl(.52,.08,0x2a2a2a,0,.32,0,g);cyl(.12,.9,0xd8d8d8,0,.85,0,g);const p=box(.55,.04,.42,0x1a3a6a,0,1.32,0,g);p.rotation.x=.4;cyl(.02,.8,0x2a2a2a,.16,1.7,0,g);sph(.07,0xd8302a,.16,2.1,0,g);
  bewegt(g,t=>{g.position.y=Math.sin(t*1.1+ph)*.06;g.rotation.z=Math.sin(t*.8+ph)*.07});return g}
/* Eisscholle als Körper (für Tiere darauf): Oberkante bei y+.27 */
function meScholle(par,x,z,r,y,rot){const g=grp(x,y||0,z,par);g.rotation.y=rot||0;const a=cyl(1,.3,0xf2f8fc,0,.12,0,g);a.scale.set(r,.3,r*.75);const b=cyl(1,.14,0xa8d2ee,0,-.02,0,g);b.scale.set(r*1.05,.14,r*.8);return g}
/* Schlauchboot (schaut nach +x): zwei Luftschläuche, runder Bug, Boden, Außenborder */
function meSchlauch(par,col){const g=grp(0,0,0,par);col=col||0xf27a20;[-1,1].forEach(s=>{const c=cyl(.32,3.2,col,-.2,.3,s*.62,g);c.rotation.z=Math.PI/2});sph(.62,col,1.4,.3,0,g,.9,.5,1.1);box(3,.1,1,0x3a3a3e,-.1,.12,0,g);box(.45,.6,.4,0x2a2a2e,-1.9,.62,0,g);box(.1,.7,.12,0x2a2a2e,-1.95,.12,0,g);return g}
/* kleiner Eisbrecher (schaut nach +x): roter Rumpf mit spitzem Bug, weißer Aufbau, Schornstein, drehendes Radar */
function meEisbrecherK(par){const g=grp(0,0,0,par),R0=0xc8302a,W=0xf4f4f0;
  box(4.4,.9,1.5,R0,0,.25,0,g);const b=box(1.06,.9,1.06,R0,2.2,.25,0,g);b.rotation.y=Math.PI/4;box(4.5,.12,1.6,W,0,.76,0,g);
  box(1.6,.9,1.2,W,-.3,1.27,0,g);box(1.1,.5,1.1,W,-.2,1.97,0,g);[-1,1].forEach(s=>box(.9,.25,.04,0x2a3a4a,-.3,1.4,s*.62,g));box(.04,.25,.8,0x2a3a4a,.36,2.05,0,g);
  cyl(.18,.7,0xf2c030,-1.35,1.35,0,g);cyl(.19,.12,0x2a2a2a,-1.35,1.72,0,g);cyl(.03,1.4,0xd8d8d8,-.3,2.9,0,g);box(.5,.04,.04,0xd8d8d8,-.3,3.3,0,g);box(.6,.5,.06,0xf2c030,1.3,1.05,0,g);
  const rad=grp(-.3,3.6,0,g);box(.55,.05,.12,0x2a2a2a,0,0,0,rad);bewegt(rad,t=>{rad.rotation.y=t*2});sph(1,0xeef6fb,-2.7,.09,0,g,1.3,.04,.75);return g}
/* Eisberg zum Schaukeln: art 0 Tafel, 1 Bogen, 2 Zacken; Unterkante knapp unter der Wasserfläche */
function meEisberg(par,x,z,art,s,ph){const g=grp(x,.12,z,par),W=0xf4f9fc,B=0xd4eaf8,T=0xb8dcf2;g.scale.setScalar(s);
  if(art===0){box(4.6,1.5,3.2,B,0,.6,0,g);box(4.3,.5,2.9,W,0,1.55,0,g);box(4.8,.4,3.4,T,0,0,0,g);box(1.6,.6,1.4,W,1.2,2.05,.4,g);for(let i=0;i<5;i++)box(.06,1.2,.06,T,-2+i,.65,1.64,g)}
  else if(art===1){[-1,1].forEach(q=>{box(1.4,3.2,1.6,B,q*1.9,1.4,0,g);cone(.9,1,W,q*1.9,3.3,0,g)});const t=new THREE.Mesh(new THREE.TorusGeometry(1.9,.7,6,12,Math.PI),mat(W));t.position.y=2.6;g.add(t);box(6,.5,2.2,T,0,0,0,g)}
  else{[[0,0,1.3,5],[1.3,.4,.9,3.4],[-1.2,-.3,1,3.8],[.4,-1,.8,2.6],[-.5,1,.7,2.2]].forEach((q,i)=>cone(q[2],q[3],i%2?W:B,q[0],q[3]/2,q[1],g));box(4,.5,3,T,0,0,0,g)}
  bewegt(g,t=>{g.rotation.z=Math.sin(t*.45+ph)*.035;g.rotation.x=Math.sin(t*.37+ph*2)*.03;g.position.y=.12+Math.sin(t*.6+ph)*.06});return g}
/* Rundkurs (Stadion): zwei Geraden in z (Länge l), zwei Halbkreise (Halbmesser r); Punkt und Richtung bei Weglänge u, immer vorwärts */
function meStadion(cx,cz,l,r,u){const L=2*l+2*Math.PI*r;u=((u%L)+L)%L;if(u<l)return[cx+r,cz-l/2+u,0,1];u-=l;
  if(u<Math.PI*r){const a=u/r;return[cx+r*Math.cos(a),cz+l/2+r*Math.sin(a),-Math.sin(a),Math.cos(a)]}u-=Math.PI*r;
  if(u<l)return[cx-r,cz+l/2-u,0,-1];u-=l;const a=Math.PI+u/r;return[cx+r*Math.cos(a),cz-l/2+r*Math.sin(a),-Math.sin(a),Math.cos(a)]}
/* Motorschlitten (schaut nach +x) */
function meSkidoo(par,x,z,rot,col){const g=grp(x,0,z,par);g.rotation.y=rot||0;box(1.6,.35,.7,0x2a2a2a,-.3,.25,0,g);box(1.4,.45,.75,col,.1,.6,0,g,true);box(.8,.18,.5,0x1a1a1a,-.3,.92,0,g);const w=box(.05,.35,.6,0xbfe0f4,.7,1.0,0,g);w.rotation.z=-.4;box(.06,.06,.8,0x2a2a2a,.45,1.05,0,g);
  [-1,1].forEach(s=>{box(1.1,.05,.14,0x2a2a2a,1.1,.04,s*.42,g);box(.08,.4,.08,0x3a3a3a,.85,.25,s*.42,g)});sph(.1,0xfff0b8,.82,.72,0,g);return g}

/* ---------- 1. Eisberg-Lagune: Aussichtsplattform, Steg, schaukelnde Eisberge, Schlauchboot mit Forschenden ---------- */
function ortLagune(){const R=rahmen('Eisberg-Lagune'),g=R.g,HO=0x9a7a52,WE=0xf2f2f2;
  /* Kiesstrand nur an Land (Wasser beginnt bei lokal z ≈ -7) */
  meSch(R,0,5,10,0xb4ae9e);meSch(R,-8.5,-.5,6,0xb4ae9e);meSch(R,8.5,-.5,6,0xb4ae9e);
  /* Aussichtsplattform am Ufer mit Geländer; Steg in die Lagune hinter einem geschlossenen Tor */
  box(12.4,.14,3.4,HO,0,.07,-3.6,g,true);for(let i=0;i<7;i++)box(12.4,.02,.06,0x7a5a38,0,.15,-5.1+i*.53,g);
  meGel(g,-6.2,-5.25,3.85,-5.25,1.05,WE);meGel(g,5.35,-5.25,6.2,-5.25,1.05,WE);meGel(g,-6.2,-5.25,-6.2,-2,1.05,WE);meGel(g,6.2,-5.25,6.2,-2,1.05,WE);
  R.linie(-6.2,-5.25,6.2,-5.25,.2);R.linie(-6.2,-5.25,-6.2,-2,.15);R.linie(6.2,-5.25,6.2,-2,.15);
  [1.02,.55].forEach((y,i)=>box(1.4,.07,.06,i?WE:0xd8302a,4.6,y,-5.25,g));for(let i=0;i<4;i++)box(.05,.6,.05,WE,4.15+i*.3,.78,-5.25,g);
  box(1.4,.1,5.8,HO,4.6,.34,-8.2,g,true);for(let i=0;i<6;i++)box(1.4,.02,.05,0x7a5a38,4.6,.4,-5.7-i*.95,g);[-6.6,-8.6,-10.7].forEach(z=>[-.62,.62].forEach(q=>cyl(.1,.5,0x5a4a3a,4.6+q,.08,z,g)));
  meGel(g,3.95,-5.4,3.95,-11,.95,WE,.39);meGel(g,5.25,-5.4,5.25,-11,.95,WE,.39);meGel(g,3.95,-11,5.25,-11,.95,WE,.39);
  /* Kajak am Steg, schaukelt */
  const ka=grp(6.2,0,-9.4,g);sph(1,0xd8302a,0,.26,0,ka,.36,.17,1.55);sph(.22,0x2a2a2a,0,.37,.2,ka,1,.35,1.7);box(1.6,.04,.08,0xf2c030,0,.47,.1,ka);bewegt(ka,t=>{ka.position.y=Math.sin(t*1.1)*.05;ka.rotation.z=Math.sin(t*.8)*.06});
  /* Eisberge: Tafel, Bogen, Zacken (schaukeln langsam), dazu kleine Eisbrocken */
  const e0=meEisberg(g,-9.5,-13.5,0,1,0);e0.rotation.y=.2;meEisberg(g,1,-15.6,1,.9,2);meEisberg(g,8.5,-12.5,2,1,4);R.k(-9.5,-13.5,2.4);R.k(1,-15.6,2.2);R.k(8.5,-12.5,2);
  [[-4,-13.2],[-2.6,-14],[4.4,-13.6],[5.8,-14.6],[-7.4,-9.8]].forEach(q=>R.i('box',q[0],.22,q[1],.6+nr()*.4,.32,.5+nr()*.3,0xe4f2fa,nr()*3));
  /* Robbe auf einer Scholle */
  meScholle(g,-4.8,-15.6,1.5,.12,.3);const rb=robbeM(g,0);rb.position.set(-4.8,.37,-15.6);rb.rotation.y=.4;rb.scale.setScalar(.8);leben(rb);
  /* Schlauchboot mit zwei Forschenden fährt zwischen Ufer und Eisbergen im Kreis */
  const bt=grp(0,0,0,g);meSchlauch(bt,0xf27a20);[0,1].forEach(j=>{const m=mfig(.5-j*1.3,0,Math.PI/2,polarO(2+j*3,{s:1,sitzt:1}),bt);m.g.position.y+=.3});
  bewegt(bt,t=>{const a=t*.2,tx=-4*Math.sin(a),tz=1.1*Math.cos(a);bt.position.set(-2+4*Math.cos(a),.1+Math.sin(t*1.7)*.04,-10.6+1.1*Math.sin(a));bt.rotation.y=Math.atan2(-tz,tx)});
  /* Bootshaus, Kajak-Gestell, Fernrohr, Bank, Rettungsring, Tisch mit Wasserproben */
  meHuette(g,-10,3.4,5,3.8,2.6,0xb8402e,0x4a4e56);R.kasten(-10,3.4,5.4,4.2);fahne(-7.1,6,0x2a6fd0,g);R.k(-7.1,6,.2);
  const kr=grp(-10.8,0,-1.4,g);[-1.3,1.3].forEach(x=>{box(.12,1.8,.12,0x6a4a2a,x,.9,-.4,kr);box(.12,1.8,.12,0x6a4a2a,x,.9,.4,kr);[.8,1.45].forEach(y=>box(.12,.1,1,0x6a4a2a,x,y,0,kr))});
  [[.95,-.25,0xf2c030],[.95,.25,0x2a9a6a],[1.6,0,0xd8302a]].forEach(q=>sph(1,q[2],0,q[0],q[1],kr,1.7,.16,.24));R.kasten(-10.8,-1.4,3.4,1.2);
  meFernrohr(g,-3.6,-4.6,0,1);R.k(-3.6,-4.6,.35);meBank(g,8.8,2.6,-.3);R.kasten(8.8,2.6,2.1,.8,-.3);
  const rp=grp(-6.9,0,-4.2,g);box(.12,1.6,.12,0x6a6a6a,0,.8,0,rp);const rr=new THREE.Mesh(new THREE.TorusGeometry(.4,.11,6,14),mat(0xf27a20));rr.position.set(0,1.2,.1);rp.add(rr);R.k(-6.9,-4.2,.3);
  const ti=tischL(g,8.8,-1.6,1.8,1,0x9a9a9a);for(let i=0;i<5;i++)cyl(.07,.3,[0x9ad0f0,0xcfe6f5,0x9ad0f0,0xf2f0e0,0x9ad0f0][i],-.6+i*.3,1.17,0,ti);R.kasten(8.8,-1.6,1.8,1);polarkiste(10.6,-.6,.3,0x2a6fd0,g);R.k(10.6,-.6,.8);
  /* Menschen: Forscherin winkt vom Steg, Kinder am Geländer, Erwachsener am Fernrohr, Forscher am Probentisch */
  const f1=rfig(R,4.6,-10.2,Math.PI,polarO(0,{s:1.3,y:.39}));armSchwung(f1,'ar',2.5,.35,3);
  const k1=rfig(R,-1.2,-4.5,Math.PI,polarO(3,{s:1.05}));armSchwung(k1,'ar',1.4,.12,1.2);rfig(R,1,-4.4,Math.PI*1.08,polarO(6,{s:1.05}));
  rfig(R,-3.6,-3.6,Math.PI,polarO(5,{s:1.3}));const f2=rfig(R,8.8,-.5,Math.PI,polarO(1,{s:1.3}));armSchwung(f2,'al',.9,.2,1.4);
  moewe(...R.P(-1,-12),7,7,1,.3);
  /* Steine, Wollgras, Moos am Strand */
  meStreu(R,30,[[0,-3.6,6.8,2.2],[4.6,-8,1,3.5],[-10,3.4,3,2.4],[-10.8,-1.4,2,1],[8.8,-1.6,1.3,1],[8.8,2.6,1.4,.9],[10.6,-.6,1,1],[-7.1,6,.5,.5],[-6.9,-4.2,.5,.5]],(x,z)=>{const q=nr(),p=R.P(x,z);
    if(q<.4)R.i('sph',x,.08,z,.35+nr()*.35,.18,.3+nr()*.2,0x8e949a,nr()*3);else if(q<.75)wollgras(p[0],p[1]);else moosFl(p[0],p[1],.8)})}

/* ---------- 2. Fahrrinne des Eisbrechers: Kai mit Leuchtfeuer, kleiner Eisbrecher fährt im Rundkurs, gebrochene Schollen ---------- */
function ortFahrrinne(){const R=rahmen('Fahrrinne des Eisbrechers'),g=R.g,th=.31,c=Math.cos(th),s=Math.sin(th),KP=(kx,kz)=>[4.75+kx*c+kz*s,-kx*s+kz*c];
  /* K: Rahmen längs der Uferlinie (x>0 Wasser, x<0 Land); die Uferlinie verläuft schräg durch den Ort */
  const K=grp(4.75,0,0,g);K.rotation.y=th;
  meSch(R,-6,1,8,0xb5ad98);meSch(R,-4,-8,5,0xb5ad98);meSch(R,-3,8,4,0xb5ad98);
  /* Kai mit Kante und Pollern */
  box(3.6,.14,20,0xa8a8a2,-2.3,.07,-1,K,true);box(.3,.26,20,0x8a8a84,-.65,.13,-1,K);for(let i=0;i<9;i++)box(3.2,.02,.05,0x8e8e88,-2.5,.15,-10+i*2.2,K);
  [-6.5,-2,2.5,7].forEach(z=>{cyl(.2,.55,0x2a2a2a,-1.2,.42,z,K);sph(.25,0x2a2a2a,-1.2,.72,z,K,1,.5,1);const p=KP(-1.2,z);R.k(p[0],p[1],.3)});
  /* Leuchtfeuer am Kai-Ende: rot-weiß gestreift, Lampe blinkt */
  const lt=grp(-2.4,0,-9.6,K);cyl(1.1,.4,0x8a8a84,0,.2,0,lt,true);for(let i=0;i<5;i++)cyl(.75-i*.05,1.2,i%2?0xf6f6f2:0xd8302a,0,1+i*1.2,0,lt,true);
  cyl(1.05,.14,0x2a2a2a,0,6.47,0,lt);for(let i=0;i<8;i++){const a=i/8*6.283;box(.05,.5,.05,0x2a2a2a,Math.cos(a)*.95,6.79,Math.sin(a)*.95,lt)}
  cyl(.45,.9,0x3a4a5a,0,7,0,lt);cone(.6,.7,0xd8302a,0,7.8,0,lt);sph(.12,0xf2c030,0,8.2,0,lt);box(.6,1.2,.06,0x4a3a2a,0,1,.79,lt);box(.3,.4,.06,0xcfe6f5,0,3.6,.6,lt);
  const lam=new THREE.Mesh(gSph,new THREE.MeshBasicMaterial({color:0xfff2a0}));lam.position.set(0,7,0);lam.scale.setScalar(.5);lt.add(lam);bewegt(lam,t=>{const v=(t%2.5)<.7;if(lam.visible!==v)lam.visible=v});
  {const p=KP(-2.4,-9.6);R.k(p[0],p[1],1.2)}
  /* Fahrwasser-Tonnen rot und grün */
  meBoje(K,5.6,-6,0xd8302a,0);meBoje(K,5.6,4,0x2a9a6a,2);
  /* kleiner Eisbrecher: fährt immer vorwärts im Rundkurs und wendet an den Enden */
  const bo=grp(0,0,0,K);meEisbrecherK(bo);bewegt(bo,t=>{const p=meStadion(2.7,-1,13,1.3,t*1.1);bo.position.set(p[0],Math.sin(t*1.2)*.04,p[1]);bo.rotation.y=Math.atan2(-p[3],p[2])});
  /* gebrochene Eisschollen außen neben der Fahrrinne und kleine Brocken an der Kaikante */
  for(let i=0;i<30;i++){const kx=5+nr()*3.4,kz=-11+nr()*20;if(Math.abs(kx-5.6)<1&&(Math.abs(kz+6)<1.2||Math.abs(kz-4)<1.2))continue;const p=KP(kx,kz);if(Math.hypot(p[0],p[1])>R.r+1)continue;const r=.35+nr()*.6;R.i('cyl',p[0],.12,p[1],r,.2,r*.8,i%3?0xf2f8fc:0xdcecf6,nr()*3)}
  for(let i=0;i<8;i++){const p=KP(.3,-10+i*2.6);R.i('cyl',p[0],.1,p[1],.22+nr()*.1,.14,.2,0xeaf4fa,nr()*3)}
  /* Lotsenhaus mit Radar */
  const hh=meHuette(g,-8,-3.5,4.4,3.4,2.8,0x2a5a9a,0x4a4e56);cyl(.06,1.8,0xd8d8d8,-1.4,4.3,0,hh);const rad=grp(-1.4,5.25,0,hh);box(1.2,.08,.2,0x2a2a2a,0,0,0,rad);bewegt(rad,t=>{rad.rotation.y=t*1.5});R.kasten(-8,-3.5,4.8,3.8);
  /* Kisten, Fässer, Rettungsring */
  polarkiste(-10.5,1.5,.2,0xd8302a,g);R.k(-10.5,1.5,.8);fass(-11,3.2,0x2a6fd0,g);R.k(-11,3.2,.45);fass(-9.9,3.6,0xf2c030,g);R.k(-9.9,3.6,.45);
  const rp=grp(-3.4,0,6.2,K);box(.12,1.6,.12,0x6a6a6a,0,.8,0,rp);const rr=new THREE.Mesh(new THREE.TorusGeometry(.4,.11,6,14),mat(0xf27a20));rr.position.set(0,1.2,.1);rp.add(rr);{const p=KP(-3.4,6.2);R.k(p[0],p[1],.3)}
  /* Menschen: Lotsin mit Fernglas, Hafenarbeiter am Poller, zwei Kinder winken, Forscher mit Notizen */
  const zw=Math.PI/2+th,KF=(kx,kz,o)=>{const p=KP(kx,kz);return rfig(R,p[0],p[1],zw,o)};
  const lo=KF(-2,-1,polarO(3,{s:1.3,arme:1.5}));box(.36,.16,.22,0x2a2a2a,0,-.05,.55,lo.kopf);
  const ha=KF(-1.9,4.8,polarO(7,{s:1.3}));armSchwung(ha,'ar',.8,.4,2);
  const k1=KF(-2.1,1.6,polarO(4,{s:1.05}));armSchwung(k1,'ar',2.6,.4,3.5);KF(-1.9,-.6,polarO(1,{s:1.05}));
  const fo=rfig(R,-5.2,-.8,Math.PI*.4,polarO(5,{s:1.3}));armSchwung(fo,'al',.9,.15,1.3);
  moewe(...R.P(8,0),6,7,2,.32);
  /* Steine und Tundra-Pflanzen (nicht auf dem Kai) */
  meStreu(R,26,(x,z)=>{const kx=(x-4.75)*c-z*s;return kx>-5.2||(Math.abs(x+8)<3&&Math.abs(z+3.5)<2.5)||(x<-9&&z>.5&&z<4.4)||z>11},(x,z)=>{const q=nr(),p=R.P(x,z);
    if(q<.35)R.i('sph',x,.08,z,.35+nr()*.35,.18,.3+nr()*.2,0x8e949a,nr()*3);else if(q<.6)wollgras(p[0],p[1]);else if(q<.8)steinbrech(p[0],p[1]);else tgras(p[0],p[1],.45)})}

/* ---------- 3. Buckelwale im Krill-Schwarm: Aussichtsplattform, Beobachtungsturm, Wale tauchen auf, roter Krill ---------- */
function ortBuckelwale(){const R=rahmen('Buckelwale im Krill-Schwarm'),g=R.g,HO=0x9a7a52,WE=0xf2f2f2,ps=-.236,c=Math.cos(ps),s=Math.sin(ps),KP=(kx,kz)=>[kx*c+kz*s,-4.1-kx*s+kz*c],KR2=(kx,kz)=>R.P(...KP(kx,kz));
  /* K: Rahmen längs der Uferlinie (z<0 Wasser, z>0 Land) */
  const K=grp(0,0,-4.1,g);K.rotation.y=ps;
  meSch(R,0,5,8.5,0xd8e3ec);meSch(R,-8,1,5.5,0xd8e3ec);meSch(R,8,3,5.5,0xd8e3ec);
  /* Aussichtsplattform am Ufer */
  box(14,.14,3,HO,0,.07,2.3,K,true);for(let i=0;i<6;i++)box(14,.02,.05,0x7a5a38,0,.15,1+i*.55,K);
  meGel(K,-7,.85,7,.85,1.05,WE);meGel(K,-7,.85,-7,3.8,1.05,WE);meGel(K,7,.85,7,3.8,1.05,WE);
  [[-7,.85,7,.85],[-7,.85,-7,3.8],[7,.85,7,3.8]].forEach(q=>{const a=KP(q[0],q[1]),b=KP(q[2],q[3]);R.linie(a[0],a[1],b[0],b[1],.2)});
  [-3,3.5].forEach(x=>{meBank(K,x,3.3,Math.PI);const p=KP(x,3.3);R.kasten(p[0],p[1],2.1,.8,ps)});meFernrohr(K,-5.2,1.6,0,3);{const p=KP(-5.2,1.6);R.k(p[0],p[1],.35)}
  /* Hydrophon: Tisch mit Laptop, Kabel ins Wasser */
  const ti=tischL(K,5.4,3,1.4,.8,0x9a9a9a);box(.6,.04,.4,0x2a2a2a,0,1.04,0,ti);const sc=box(.6,.4,.03,0x3a6a9a,0,1.26,-.2,ti);sc.rotation.x=-.2;{const p=KP(5.4,3);R.kasten(p[0],p[1],1.4,.8,ps)}
  const kb=box(.04,.04,2.13,0x2a2a2a,5.9,.52,-.07,K);kb.rotation.x=-.52;
  /* zwei Buckelwale (Mutter und Kalb) ziehen vorwärts am Ufer entlang, tauchen auf, blasen und tauchen mit der Schwanzflosse ab; unter Wasser geht es zurück zum Anfang */
  [[0,.85],[1,.56]].forEach(([i,sk])=>{const w=grp(0,0,0,K),W=wal0(w,sk),fo=grp(2.3*sk,.9*sk,0,w);for(let j=0;j<3;j++)cone(.18+j*.1,1.6-j*.3,0xf6fbff,(j-1)*.15,.8+j*.25,0,fo);sph(.45,0xf6fbff,0,1.9,0,fo,1.2,.7,1.2);
    W.sw.userData.keep=1;fo.userData.keep=1;const P=18,ph=i*.5,x0=-9,len=12;
    bewegt(w,t=>{const f=((t/P+ph)%1+1)%1;let x,y,rz,sp=0;
      if(f<.78){const u=f/.78;x=x0+len*u;y=.12-.5*(.5-.5*Math.cos(u*12.566));rz=-Math.sin(u*12.566)*.12;sp=Math.max(0,(Math.cos(u*12.566)-.6)/.4)}
      else if(f<.9){const v=(f-.78)/.12;x=x0+len+v*2.5;y=-.1-v*2.6;rz=-.5*Math.min(1,v*3)}
      else{const v=(f-.9)/.1;x=x0-2.5+2.5*v;y=-2.7+2.6*v;rz=.25}
      w.position.set(x,y,-1.95);w.rotation.z=rz;w.visible=y>-2;W.sw.rotation.z=Math.sin(t*1.6+i)*.25;fo.visible=sp>.02;fo.scale.set(1,Math.max(.02,sp),1)})});
  /* roter Krill-Schwarm im Wasser, dazu rötliche Flecken */
  const KRL=[];for(let i=0;i<150;i++){const p=KR2(-8+nr()*15,-1-nr()*2.2);KRL.push([p[0],p[1],nr()*6.283,.3+nr()*.5])}
  schwarm(gBox,0xe0483a,KRL.length,(i,t)=>{const k=KRL[i],a=t*k[3]+k[2];return[k[0]+Math.cos(a)*.5,.1+Math.sin(t*2+k[2])*.02,k[1]+Math.sin(a)*.35,.16,.05,.07,-a]});
  [[-5,-2],[1,-2.2],[6,-1.8]].forEach(q=>{const p=KP(q[0],q[1]);R.i('cyl',p[0],.1,p[1],1.6,.01,.8,0xb86a64,ps)});
  moewe(...KR2(-2,-2.5),5,6,0,.4);moewe(...KR2(3,-2),4,8,2,.33);
  /* Beobachtungsturm mit Dach und Leiter, oben zwei Forschende */
  const tu=grp(-10.4,0,-2.9,g);[[-1.1,-1.1],[1.1,-1.1],[-1.1,1.1],[1.1,1.1]].forEach(p=>box(.18,3,.18,0x6a4a2a,p[0],1.5,p[1],tu,true));[-1,1].forEach(q=>{const st=box(.1,3.2,.1,0x6a4a2a,q*1.1,1.5,0,tu);st.rotation.x=.6});
  box(2.8,.16,2.8,HO,0,3.08,0,tu,true);meGel(tu,-1.35,-1.35,1.35,-1.35,1,WE,3.16);meGel(tu,-1.35,-1.35,-1.35,1.35,1,WE,3.16);meGel(tu,1.35,-1.35,1.35,1.35,1,WE,3.16);meGel(tu,-1.35,1.35,-.2,1.35,1,WE,3.16);
  [-1.3,1.3].forEach(x=>[-1.3,1.3].forEach(z=>box(.1,3.6,.1,0x6a4a2a,x,4.96,z,tu)));box(3.2,.14,3.2,0x2a5a9a,0,6.83,0,tu);
  [-.4,.4].forEach(x=>box(.08,3.2,.08,0x6a4a2a,.5+x,1.6,1.5,tu));for(let i=0;i<8;i++)box(.8,.06,.06,0x6a4a2a,.5,.35+i*.38,1.5,tu);R.kasten(-10.4,-2.7,2.6,3.2);
  const t1=rfig(R,-10.9,-3.4,Math.PI,polarO(7,{s:1.2,y:3.16,arme:1.4}));box(.36,.16,.22,0x2a2a2a,0,-.05,.55,t1.kopf);const t2=rfig(R,-9.9,-2.6,Math.PI*1.15,polarO(2,{s:1.2,y:3.16}));armSchwung(t2,'ar',1.6,.15,1);
  /* Hütte der Walforschung mit Antenne und Schüssel */
  const hu=meHuette(g,8.5,5,4.6,3.4,2.7,0xf27a20,0x3a3e46);cyl(.05,2.4,0xd8d8d8,-1.8,3.8,-1,hu);const sat=sph(.6,0xf2f2f2,1.4,2.2,1.75,hu,1,1,.3);sat.rotation.x=-.4;R.kasten(8.5,5,5,3.8);
  polarkiste(11,1.6,.4,0x2a6fd0,g);R.k(11,1.6,.8);fass(5.6,6.6,0xd8302a,g);R.k(5.6,6.6,.45);
  /* Menschen auf der Plattform: Forscherin mit Kopfhörer am Hydrophon, Kinder, Erwachsener am Fernrohr */
  const zw=Math.PI+ps,KF=(kx,kz,o)=>{const p=KP(kx,kz);return rfig(R,p[0],p[1],zw,o)};
  const fh=KF(5.8,2,polarO(0,{s:1.3}));const kh=new THREE.Mesh(new THREE.TorusGeometry(.5,.06,5,12,Math.PI),mat(0x2a2a2a));kh.rotation.y=Math.PI/2;kh.position.y=.15;fh.kopf.add(kh);armSchwung(fh,'al',.7,.1,1);
  const k1=KF(-1.5,1.6,polarO(6,{s:1.05}));armSchwung(k1,'ar',1.5,.12,1.4);KF(.5,1.5,polarO(3,{s:1.05}));KF(-5.2,2.6,polarO(4,{s:1.3}));
  /* Schneehügel, Steine, Eisbrocken */
  meStreu(R,26,[[0,-.5,8,3],[-10.4,-2.7,2,2.2],[8.5,5,3,2.4],[11,1.6,1,1],[5.6,6.6,.6,.6]],(x,z)=>{const q=nr(),p=R.P(x,z);if(q<.4)R.i('sph',x,.08,z,.6+nr()*.5,.25,.5+nr()*.3,0xf4f8fb,nr()*3);else if(q<.7)R.i('sph',x,.08,z,.3+nr()*.3,.18,.28,0x8e949a,nr()*3);else eisbrocken(p[0],p[1],.5)})}

/* ---------- 4. Meereis-Messstation: Bohrlöcher, Eisbohrer, Messstange, Messbojen, Solarzellen, Windrad, Hütte ---------- */
function ortMesseis(){const R=rahmen('Meereis-Messstation'),g=R.g;
  meSch(R,0,3,9,0xd6e7f3);meSch(R,-7,-1,4.5,0xd6e7f3);meSch(R,7,3,4.5,0xd6e7f3);
  /* Risse im Eis */
  [[-5,1.5,.4],[3.5,1,-.6],[-.5,4,1.1],[4.5,4.8,.2],[-4,-2.5,-.3]].forEach(q=>R.i('box',q[0],.095,q[1],1.6,.01,.05,0x9ab4c8,q[2]));
  /* Bohrloch mit Motor-Eisbohrer (Schnecke dreht sich und bohrt) */
  cyl(.38,.04,0x1e4a6e,-3.3,.1,-.8,g);cyl(.6,.02,0xf6fbff,-3.3,.09,-.8,g);
  const ab=grp(-3.3,0,-.8,g),bo=grp(0,0,0,ab);
  box(.45,.35,.35,0xf27a20,0,1.7,0,bo);box(1.1,.06,.06,0x2a2a2a,0,1.78,0,bo);bewegt(bo,t=>{bo.position.y=-.12+Math.sin(t*.5)*.1});const sn=grp(0,0,0,bo);cyl(.08,1.45,0x8a8a8a,0,.8,0,sn);for(let i=0;i<5;i++){const f=box(.3,.03,.07,0x6a6a6a,0,.25+i*.22,0,sn);f.rotation.y=i*1.2+.4}bewegt(sn,t=>{sn.rotation.y=t*7});
  R.k(-3.3,-.8,.5);const bh=rfig(R,-3.3,.25,Math.PI,polarO(0,{s:1.3,arme:1.1}));
  /* zweites Loch mit Messstange, Forscherin liest die Eisdicke ab, Eisblock zeigt die Dicke */
  cyl(.38,.04,0x1e4a6e,1.8,.1,-1.2,g);cyl(.6,.02,0xf6fbff,1.8,.09,-1.2,g);for(let i=0;i<6;i++)box(.1,.3,.1,i%2?0xf6f6f6:0xd8302a,1.8,.15+i*.3,-1.2,g);R.k(1.8,-1.2,.45);
  const le=rfig(R,2.9,-.5,Math.atan2(-1.1,-.7),polarO(5,{s:1.3}));armSchwung(le,'al',1,.15,1.2);
  box(1,.5,.7,0xbfe0f4,.4,.25,-2.4,g,true);box(1.02,.06,.72,0xf6fbff,.4,.53,-2.4,g);R.k(.4,-2.4,.6);
  const ki=rfig(R,3.4,1.6,Math.atan2(-1.6,-2.8),polarO(2,{s:1.05}));armSchwung(ki,'ar',1.3,.2,2);
  /* Messbojen im Wasser */
  meMessboje(g,-6,-7.9,0);meMessboje(g,2,-4.9,1.7);meMessboje(g,7,-2.6,3.3);
  /* Solarzellen mit Akkukasten */
  const so=grp(6,0,2.5,g);[-1,1].forEach(x=>{box(.08,.9,.08,0x8a8a8a,x,.45,-.4,so);box(.08,.4,.08,0x8a8a8a,x,.2,.5,so)});const pa=box(2.4,.06,1.3,0x1a3a6a,0,.68,.05,so);pa.rotation.x=.6;
  for(let i=0;i<3;i++){const l=box(.02,.08,1.3,0x8aa0c0,-.6+i*.6,.71,.03,so);l.rotation.x=.6}box(.6,.5,.4,0x6a6a6a,1.6,.25,.6,so);R.kasten(6,2.5,2.8,1.6);
  const sp=rfig(R,6,4.1,Math.PI,polarO(3,{s:1.3}));armSchwung(sp,'ar',1.1,.35,2.2);
  /* Stationshütte mit kleinem Windrad */
  meHuette(g,-6,4.6,5,3,2.6,0xc8302a,0x3a3e46);R.kasten(-6,4.6,5.4,3.4);
  const wr=grp(-9.2,0,.8,g);cyl(.1,4.5,0xd8d8d8,0,2.25,0,wr,true);box(.7,.35,.35,0xf6f6f6,0,4.6,0,wr);const ro=grp(.42,4.6,0,wr);for(let i=0;i<3;i++){const b=grp(0,0,0,ro);b.rotation.x=i*2.094;box(.05,1.3,.18,0xf6f6f6,0,.65,0,b)}sph(.12,0xd8302a,.05,0,0,ro);bewegt(ro,t=>{ro.rotation.x=t*3});R.k(-9.2,.8,.3);
  polarkiste(-9.4,3.6,.3,0x2a6fd0,g);R.k(-9.4,3.6,.8);fass(-9.3,5.6,0xd8302a,g);R.k(-9.3,5.6,.45);fahne(-3.2,5.6,0xf27a20,g);R.k(-3.2,5.6,.2);
  /* Motorschlitten mit Lastschlitten */
  meSkidoo(g,7,6.8,0,0xd8302a);schlitten(4.4,6.8,0,g,0x2a6fd0);R.kasten(7,6.8,2.4,1.1);R.kasten(4.4,6.8,2.6,1.1);
  /* Adéliepinguine schauen aufs Wasser */
  [[-8.6,-3.2,1.5],[-7.4,-3.6,1.7],[-9.8,-2.4,1.3]].forEach(q=>{const p=pingu(g,1);p.position.set(q[0],0,q[1]);p.rotation.y=q[2];leben(p);R.k(q[0],q[1],.4)});
  moewe(...R.P(0,-6),6,8,4,.3);
  meStreu(R,22,[[-.5,-.3,5.5,3.2],[6,2.5,1.8,1.2],[6,4.1,.8,.6],[-6,4.6,3,2],[-9.2,.8,.6,.6],[-9.4,4.6,1,1.6],[-3.2,5.6,.4,.4],[5.7,6.8,3,1],[-8.6,-3,1.8,1]],(x,z)=>{const q=nr(),p=R.P(x,z);
    if(q<.45)R.i('sph',x,.08,z,.6+nr()*.5,.25,.5+nr()*.3,0xf4f8fb,nr()*3);else if(q<.7)R.i('sph',x,.08,z,.3+nr()*.3,.18,.28,0x8e949a,nr()*3);else eisbrocken(p[0],p[1],.5)})}

/* ---------- 5. Treibeis-Feld mit Robbenrutsche: Robben rutschen vom Eishügel ins Wasser und klettern wieder hinauf ---------- */
function ortTreibeis(){const R=rahmen('Treibeis-Feld mit Robbenrutsche'),g=R.g,ps=2.783,c=Math.cos(ps),s=Math.sin(ps),KP=(kx,kz)=>[-3.12+kx*c+kz*s,-5-kx*s+kz*c];
  /* K: Rahmen an der Rutsche (x>0 Wasser, x<0 Land) */
  const K=grp(-3.12,0,-5,g);K.rotation.y=ps;
  meSch(R,7,-1,7,0xdde8f1);meSch(R,3,-9,5,0xdde8f1);meSch(R,6,8,5,0xdde8f1);
  /* Eishügel mit Rutsche ins Wasser */
  sph(2.2,0xeaf4fa,-4.5,0,0,K,1,.6,1.2);[[-5.6,1.6,.6],[-3.4,-2,.5],[-6.2,-.8,.5]].forEach(q=>box(q[2]*1.6,q[2],q[2]*1.2,0xd4eaf8,q[0],q[2]/2,q[1],K).rotation.y=q[0]);
  const ra=box(4.4,.3,1.6,0xd8ecf8,-1.15,.5,0,K);ra.rotation.z=-.25;[-1,1].forEach(q=>{const l=box(4.4,.2,.12,0xc4e0f4,-1.15,.62,q*.8,K);l.rotation.z=-.25});
  {const a=KP(-4.5,0),b=KP(-1.8,0);R.k(a[0],a[1],2.4);R.k(b[0],b[1],.9)}
  /* zwei Robben im Kreislauf: rutschen hinab, schwimmen eine Runde, robben an Land und klettern wieder auf den Hügel */
  const mH=(x,z)=>{const a=(x+4.5)/2.2,b=z/2.64,q=1-a*a-b*b;return q>0?1.32*Math.sqrt(q):0};
  const BP=[[-3.3,0,1.05,1.8,'p'],[-3.3,0,1.05,1.6,'r'],[1.1,0,-.15,.6,'w']];for(let i=1;i<=6;i++){const a=-Math.PI/2+i/6*Math.PI;BP.push([1.1+1.5*Math.cos(a),1.5+1.5*Math.sin(a),-.25-.1*Math.sin(i*1.3),i<6?.6:1,'w'])}
  BP.push([-.2,3,-.2,1,'w'],[-1,3,0,1.8,'l'],[-2.2,2.9,0,1.8,'l'],[-3.4,2.5,0,1.6,'l'],[-4.6,1.8,0,1.6,'l'],[-4.2,.6,0,1.2,'l']);
  const T=[0];BP.forEach((p,i)=>T.push(T[i]+p[3]));const TL=T[BP.length];
  [0,1].forEach(j=>{const w=grp(0,0,0,K),rb=robbeM(w,j?3:0);rb.scale.setScalar(.85);let hd=0;
    bewegt(w,t=>{const u=((t+j*TL/2)%TL+TL)%TL;let i=0;while(i<BP.length-1&&T[i+1]<=u)i++;const a=BP[i],b=BP[(i+1)%BP.length],f=Math.min(1,(u-T[i])/a[3]),x=a[0]+(b[0]-a[0])*f,z=a[1]+(b[1]-a[1])*f;
      const la=a[4]==='l',y=la?mH(x,z):a[2]+(b[2]-a[2])*f,dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz);if(L>.01)hd=Math.atan2(-dz,dx);
      w.position.set(x,y,z);w.rotation.y=hd;w.rotation.z=L>.01?Math.max(-.5,Math.min(.5,Math.atan2(la?mH(b[0],b[1])-mH(a[0],a[1]):b[2]-a[2],L))):0;if(rb.userData.anim)rb.userData.anim(t)})});
  /* Treibeis: Schollen mit liegenden Robben, eine Scholle treibt langsam im Kreis */
  [[-9.9,5.2,1.4,1.2,0,0],[-10.2,8.4,1.3,1.3,1,1],[-2.6,-11.4,1.2,1.4,2,1]].forEach(q=>{meScholle(g,q[0],q[1],q[2],0,q[3]);const r=robbeM(g,q[4]);r.position.set(q[0],.25,q[1]);r.rotation.y=q[3]+(q[5]?Math.PI:0);r.scale.setScalar(.75);leben(r);R.k(q[0],q[1],q[2])});
  const tr=meScholle(g,-8.4,1.6,1.1,0,.2),pu=robbeM(tr,2);pu.position.y=.25;pu.scale.setScalar(.55);bewegt(tr,t=>{const a=t*.12;tr.position.set(-8.4+Math.cos(a)*.3,Math.sin(t*.9)*.03,1.6+Math.sin(a)*1);tr.rotation.y=.2+Math.sin(t*.1)*.4;if(pu.userData.anim)pu.userData.anim(t)});
  [[-6.5,-1.5,.8],[-1.2,-12.8,.6],[-7.2,-2.9,.5]].forEach(q=>scholleI(...R.P(q[0],q[1]),q[2],nr()*3));
  /* Robben am Ufer */
  [[2.2,-11.2,.6,1],[3.6,-12.6,2.4,2]].forEach(q=>{const r=robbeM(g,q[3]);r.position.set(q[0],0,q[1]);r.rotation.y=q[2];r.scale.setScalar(.8);leben(r);R.k(q[0],q[1],1)});
  /* Seil-Absperrung (zwei Stücke mit Lücke), Beobachtungshütte, Bank */
  [[-9,-5.5],[-3,1]].forEach(q=>{for(let z=q[0];z<=q[1]+.01;z+=(q[1]-q[0])/3)cyl(.06,.9,0xf2c030,4.5,.45,z,g);box(.04,.04,q[1]-q[0],0xd8302a,4.5,.8,(q[0]+q[1])/2,g);R.linie(4.5,q[0],4.5,q[1],.15)});
  meHuette(g,9.3,-6.4,4,3,2.5,0x3a7a4a,0x4a4e56);R.kasten(9.3,-6.4,4.4,3.4);meBank(g,7.6,2.6,-Math.PI/2);R.kasten(7.6,2.6,2.1,.8,-Math.PI/2);
  /* Kamera auf Stativ */
  const ka=grp(5.3,0,-4.1,g);[0,1,2].forEach(i=>{const a=i*2.094,l=cyl(.03,1.3,0x2a2a2a,Math.cos(a)*.22,.62,Math.sin(a)*.22,ka);l.rotation.set(Math.sin(a)*.3,0,-Math.cos(a)*.3)});box(.35,.25,.4,0x2a2a2a,0,1.35,0,ka);const ob=cyl(.09,.3,0x4a4a4a,-.3,1.35,0,ka);ob.rotation.z=Math.PI/2;R.k(5.3,-4.1,.35);
  /* Beobachtende */
  rfig(R,6.2,-4,-Math.PI/2,polarO(1,{s:1.3}));const zl=rfig(R,5.8,-8,-Math.PI/2,polarO(4,{s:1.3}));armSchwung(zl,'ar',1.2,.12,4);
  const k1=rfig(R,6,-1.2,-Math.PI/2,polarO(6,{s:1.05}));armSchwung(k1,'ar',1.5,.12,1.3);rfig(R,5.8,.8,-Math.PI*.55,polarO(2,{s:1.05}));rfig(R,7.4,0,-Math.PI*.45,polarO(7,{s:1.25}));
  moewe(...R.P(-6,-3),6,8,3,.3);
  meStreu(R,26,[[1.1,-3.4,3,3],[4.5,-4,1,5.5],[9.3,-6.4,2.6,2],[7.6,2.6,1.2,1.4],[5.3,-4.1,.6,.6],[6.4,-3,1,5],[2.9,-11.9,1.8,1.6],[-1.3,-6.5,2,2]],(x,z)=>{const q=nr(),p=R.P(x,z);
    if(q<.45)R.i('sph',x,.08,z,.6+nr()*.5,.25,.5+nr()*.3,0xf4f8fb,nr()*3);else if(q<.65)R.i('sph',x,.08,z,.3+nr()*.3,.18,.28,0x8e949a,nr()*3);else eisbrocken(p[0],p[1],.55)})}
function etappeMeer(){ortLagune();ortFahrrinne();ortBuckelwale();ortMesseis();ortTreibeis()}
/* ==================== Etappe Antarktis: 7 Orte an der antarktischen Küste ==================== */
/* Lokale Koordinaten je Ort: +z zeigt zum Stichweg (Eingang). Der Streifen |x|<2.5 vom Eingang bis etwa zur Mitte bleibt frei. Tiere schauen nach +x, Menschen nach +z. */
const AN_SCHNEE=0xf4f8fb,AN_EIS=0xdcecf6,AN_EISB=0xb8d8f0,AN_TIEF=0x22608a,AN_STEIN=[0x7a7670,0x8a8680,0x6a6660,0x9a968e];
/* Halbkugel für Hügel (Oberfläche passt genau zur Höhenformel, Tiere stehen darauf) */
let AN_HALB=null;function anHalb(){return AN_HALB||(AN_HALB=new THREE.SphereGeometry(1,20,8,0,Math.PI*2,0,Math.PI/2))}
/* Blickrichtung zu (dx,dz): Tiere schauen nach +x, Menschen nach +z */
const anTierRot=(dx,dz)=>Math.atan2(-dz,dx),anMenschRot=(dx,dz)=>Math.atan2(dx,dz);
/* Tier ruhig stellen: ohne Bewegung, damit es mit allem Unbewegten verschmilzt */
function anStill(p){delete p.userData.anim;p.traverse(o=>{delete o.userData.frei;delete o.userData.keep});return p}
/* Pinguin: art 0 Kaiser, 1 Adélie, 2 Esels, 3 Küken; lebt = wackelt und schlägt mit den Flügeln */
function anPingu(par,x,z,art,rot,lebt,s){const p=pingu(par,art);p.position.set(x,0,z);p.rotation.y=rot||0;if(s)p.scale.setScalar(s);if(lebt)leben(p);else anStill(p);return p}
/* Tier läuft vorwärts im Kreis um (cx,cz); bau(c) baut das Tier in c (schaut nach +x) */
function anRunde(par,cx,cz,r,sp,ph,bau){const d=grp(cx,0,cz,par),c=grp(r,0,0,d);c.rotation.y=Math.PI/2;bau(c);bewegt(d,t=>{d.rotation.y=t*sp+ph});return d}
/* Tier geht von A nach B, dreht sich um und geht zurück (immer vorwärts); bau(c) darf eine Funktion zurückgeben, die erfährt, ob es gerade hin geht */
function anPendel(par,ax,az,bx,bz,v,bau){const c=grp(ax,0,az,par),dx=bx-ax,dz=bz-az,L=Math.hypot(dx,dz),r0=Math.atan2(-dz,dx),T1=L/v,T=2*T1+2,tr=bau(c);
  bewegt(c,t=>{const u=t%T;let f,r;if(u<T1){f=u/T1;r=r0}else if(u<T1+1){f=1;r=r0+Math.PI*(u-T1)}else if(u<2*T1+1){f=1-(u-T1-1)/T1;r=r0+Math.PI}else{f=0;r=r0+Math.PI*(u-2*T1)}
    c.position.set(ax+dx*f,0,az+dz*f);c.rotation.y=r;if(tr)tr(u<T1+.5||u>2*T1+1.5)});return c}
/* geschlossene Strecke pts [[x,z,rutscht]]: rutscht=1 heißt auf dem Bauch (schnell), sonst watscheln; h(x,z) Bodenhöhe; ph Anteil 0..1 */
function anStrecke(par,pts,h,ph,bau){const c=grp(0,0,0,par),lage=grp(0,0,0,c),S=[];let T=0;bau(lage);
  pts.forEach((a,i)=>{const b=pts[(i+1)%pts.length],L=Math.hypot(b[0]-a[0],b[1]-a[1]),d=L/(a[2]?3:.85);S.push({a,b,d,t0:T});T+=d});
  bewegt(c,t=>{const u=(t+ph*T)%T,s=S.find(q=>u<q.t0+q.d)||S[S.length-1],f=Math.min(1,(u-s.t0)/s.d),x=s.a[0]+(s.b[0]-s.a[0])*f,z=s.a[1]+(s.b[1]-s.a[1])*f;
    c.position.set(x,h(x,z)+(s.a[2]?.36:0),z);c.rotation.y=Math.atan2(-(s.b[1]-s.a[1]),s.b[0]-s.a[0]);lage.rotation.z=s.a[2]?-1.45:0});return c}
/* Schneewehen am Rand (Instanzen, flach, begehbar); frei(x,z) = true heißt dort nichts */
function anWehen(R,n,rmin,rmax,frei){for(let i=0;i<n;i++){const a=nr()*6.283,r=rmin+nr()*(rmax-rmin),x=Math.cos(a)*r,z=Math.sin(a)*r,sx=.8+nr()*.9,sy=.2+nr()*.15,sz=.5+nr()*.4,c=nr()<.5?AN_SCHNEE:0xeaf2f8,ry=nr()*3;if(frei&&frei(x,z))continue;R.i('sph',x,.08,z,sx,sy,sz,c,ry)}}
/* Sperre um eine Ellipse (lokal); ok(x,z) = false lässt das Stück weg */
function anEllSperre(R,cx,cz,rx,rz,n,ok){let pa=null;for(let i=0;i<=n;i++){const a=i/n*6.283,p=[cx+Math.cos(a)*rx,cz+Math.sin(a)*rz];if(pa&&(!ok||(ok(pa[0],pa[1])&&ok(p[0],p[1]))))R.linie(pa[0],pa[1],p[0],p[1],.2);pa=p}}
/* Sperrkreise entlang eines langen Tiers (Blick nach +x, gedreht um rot) */
function anKoll(R,x,z,rot,offs,r){const c=Math.cos(rot),s=Math.sin(rot);offs.forEach(o=>R.k(x+o*c,z-o*s,r))}
/* Fernglas vor den Augen, Klemmbrett zum Zählen, Messgerät mit Antenne */
function anFernglas(m){m.al.rotation.x=-2.3;box(.34,.16,.22,0x2a2a2a,0,-.8,0,m.ar);armSchwung(m,'ar',2.3,.06,.5)}
function anKlemmbrett(m){m.ar.rotation.x=-.9;box(.4,.5,.04,0x8a6a3a,0,-.78,.16,m.ar);box(.34,.42,.02,0xf6f6f2,0,-.78,.19,m.ar);armSchwung(m,'al',.95,.12,3.2)}
function anMessgeraet(m){box(.28,.36,.16,0xf2c030,0,-.82,.14,m.ar);cyl(.02,.6,0x2a2a2a,.08,-.45,.2,m.ar);armSchwung(m,'ar',1.1,.2,.9)}
/* Fernrohr auf einem Dreibein, schaut nach +z (rot wie Menschen) */
function anFernrohr(par,x,z,rot){const g=grp(x,0,z,par);g.rotation.y=rot||0;[0,2.1,4.2].forEach(a=>{const b=cyl(.04,1.5,0x3a3a3a,Math.cos(a)*.28,.72,Math.sin(a)*.28,g);b.rotation.set(-Math.sin(a)*.2,0,Math.cos(a)*.2)});box(.2,.14,.2,0x3a3a3a,0,1.48,0,g);const r=cyl(.12,.9,0x2a2a2a,0,1.62,.15,g);r.rotation.x=Math.PI/2-.12;return g}
/* Absperrung aus Pfosten und Seil zwischen (ax,z) und (bx,z) */
function anSeil(R,ax,bx,z,n){const g=R.g;for(let i=0;i<=n;i++){const x=ax+(bx-ax)*i/n;cyl(.07,1,0xd8302a,x,.5,z,g);sph(.1,0xf6f6f6,x,1.04,z,g)}box(Math.abs(bx-ax),.04,.04,0xf2c030,(ax+bx)/2,.86,z,g);R.linie(ax,z,bx,z,.15)}

/* ---------- 1. Kaiserpinguin-Kolonie ---------- */
function ortKaiserkolonie(){const R=rahmen('Kaiserpinguin-Kolonie'),g=R.g;
  R.sch(0,0,16.6,AN_SCHNEE,.08);R.sch(-1,-6,5.2,AN_EIS,.1);R.sch(7.5,-9.5,3.4,0xe6f0f8,.1);R.sch(-9,-2,3,0xe6f0f8,.1);
  /* Presseis-Rücken als Windschutz am hinteren Rand */
  [195,212,245,262,280,297,350].forEach(d=>{const a=d*Math.PI/180,x=Math.cos(a)*14.6,z=Math.sin(a)*14.6,h=1.6+nr()*1.8,ro=-a-Math.PI/2;R.i('box',x,h/2,z,2.8,h,1.9,nr()<.5?0xd4eaf8:0xe8f4fc,ro);R.i('box',x+.3,h+.15,z,1.6,.4,1.2,0xf6fafd,ro+.3);R.kasten(x,z,2.8,1.9,ro)});
  /* dicht kuschelnde Gruppe: dreht sich ganz langsam (die Pinguine wechseln sich am Rand ab) */
  const ku=grp(-1,0,-6,g);[[0,1,1],[1.05,6,6],[2.05,11,11],[3.05,16,8]].forEach((q,ri)=>{for(let i=0;i<q[2];i++){const a=i/q[1]*6.283+ri*.4;anPingu(ku,Math.cos(a)*q[0],Math.sin(a)*q[0],0,-Math.PI/2+(nr()-.5)*.5,false,.95+nr()*.1)}});
  bewegt(ku,t=>{ku.rotation.y=Math.sin(t*.25)*.12});R.k(-1,-6,3.7);
  /* Eltern mit Ei auf den Füßen */
  [[-6,1,.3],[-4,3.2,-.4],[5,1.2,3.4]].forEach((q,i)=>{const p=anPingu(g,q[0],q[1],0,q[2],i===1);sph(.13,0xf2eee0,.4,.13,0,p,1.2,.9,1);R.k(q[0],q[1],.6)});
  /* Eltern mit grauem Küken */
  [[6,-3.5],[-7,-4],[9.5,0],[-10,1]].forEach((q,i)=>{const rot=anTierRot(.9,.4);anPingu(g,q[0],q[1],0,rot,i%2===0);anPingu(g,q[0]+.95,q[1]+.4,3,rot+Math.PI,i===1);R.k(q[0]+.4,q[1]+.2,1.1)});
  /* Kindergarten der Küken mit einem Aufpasser */
  for(let i=0;i<6;i++){const a=i*1.1,r=i?1.1:0;anPingu(g,5.5+Math.cos(a)*r,-9.5+Math.sin(a)*r,3,nr()*6,i<2)}R.k(5.5,-9.5,1.7);anPingu(g,3.6,-11.2,0,anTierRot(1,.8),false);R.k(3.6,-11.2,.6);
  [[-8.5,-8.5],[-9.8,-6.8],[-4.6,-11.4],[7.4,-6.4],[2.6,-1]].forEach((q,i)=>{anPingu(g,q[0],q[1],0,nr()*6,i%2===0);R.k(q[0],q[1],.6)});
  /* ein Kaiserpinguin watschelt seine Runde */
  anRunde(g,10.5,-6.5,1.4,.35,0,c=>{leben(pingu(c,0))});
  /* Beobachtende mit Abstand hinter dem Seil */
  anSeil(R,-13,-3.5,6.5,4);anSeil(R,3.5,13,6.5,4);
  const f1=rfig(R,-7,8.6,Math.PI,polarO(2,{s:1.3}));anFernglas(f1);anFernrohr(g,-5,8.4,Math.PI+.15);R.k(-5,8.4,.5);
  rfig(R,-10.5,8.8,Math.PI-.2,polarO(4,{s:1.05}));const f2=rfig(R,6.5,8.8,Math.PI+.2,polarO(5,{s:1.3}));anKlemmbrett(f2);rfig(R,9,9.2,Math.PI+.3,polarO(6,{s:1.05}));rfig(R,4.4,9.4,Math.PI,polarO(1,{s:1.05}));
  schlitten(-12,10,.5,g,0xd8302a);R.k(-12,10,1.4);polarkiste(12,10.5,.3,0x2a6fd0,g);R.k(12,10.5,.8);fahne(-14.5,4,0xf27a20,g);R.k(-14.5,4,.2);fahne(14.5,3.5,0x2a6fd0,g);R.k(14.5,3.5,.2);
  anWehen(R,18,13,14.6,(x,z)=>(z>0&&Math.abs(x)<4)||Math.hypot(x+7,z-15)<4.5);
  moewe(...R.P(0,-4),9,8,0,.22)}

/* ---------- 2. Adéliepinguine mit Steinnestern ---------- */
function ortAdelie(){const R=rahmen('Adéliepinguine mit Steinnestern'),g=R.g;
  R.sch(0,0,13.6,AN_SCHNEE,.08);R.sch(-1.5,-4.5,8.6,0x8e8a84,.11);
  for(let i=0;i<70;i++){const a=nr()*6.283,r=Math.sqrt(nr())*8.2,s=.1+nr()*.1;R.i('sph',-1.5+Math.cos(a)*r,.12,-4.5+Math.sin(a)*r,s,s*.6,s*.8,AN_STEIN[i%4],nr()*3)}
  /* Nester als Ringe aus Steinchen, darin Adéliepinguine mit Eiern oder Küken */
  const NE=[[-7,-2],[-5,-5.8],[-8,-7.4],[-3.4,-9.4],[.6,-10.6],[3.8,-7.6],[4.8,-10],[-1.6,-6],[2.8,-3.6],[-6,1.6],[6,-5]];
  NE.forEach((q,i)=>{for(let k=0;k<10;k++){const a=k/10*6.283;R.i('sph',q[0]+Math.cos(a)*.62,.2,q[1]+Math.sin(a)*.62,.2,.14,.17,AN_STEIN[(k+i)%4],a)}R.i('cyl',q[0],.15,q[1],.5,.1,.5,0x6a6660);R.k(q[0],q[1],.85);
    const rot=nr()*6,typ=i%4;
    if(typ===3){anPingu(g,q[0]-.15,q[1]+.15,3,rot,i===7,.8);anPingu(g,q[0]+.25,q[1]-.3,3,rot+1.5,false,.75);anPingu(g,q[0]+1.1,q[1]+.4,1,anTierRot(-1,-.4),true);R.k(q[0]+1.1,q[1]+.4,.4)}
    else if(typ===1){const p=anPingu(g,q[0],q[1],1,rot,i===5);p.position.y=-.18}
    else{anPingu(g,q[0],q[1],1,rot,i%3===0);[-1,1].forEach(s=>R.i('sph',q[0]-.3,.26,q[1]+s*.16,.11,.13,.1,0xf2eee0))}});
  /* Steinhaufen: ein Pinguin bringt Stein um Stein zu seinem Nest */
  for(let i=0;i<18;i++){const a=nr()*6.283,r=nr()*.9;R.i('sph',7+Math.cos(a)*r,.14+(.9-r)*.35,1.5+Math.sin(a)*r,.18,.13,.16,AN_STEIN[i%4],a)}R.k(7,1.5,1.1);
  anPendel(g,6.2,1,3.4,-2.6,.7,c=>{leben(pingu(c,1));const st=sph(.13,0x6a6660,.43,.95,0,c,1.2,.8,1);st.userData.frei=1;return hin=>{st.visible=hin}});
  [[-10.2,-3.5,1.2],[-6,-10.6,1.1],[8.6,-8.8,1]].forEach(q=>{const f=felsen(q[0],q[1],q[2],g);f.material=mat(0x5a5650);R.k(q[0],q[1],q[2]*.95)});
  /* Forschende zählen die Nester, Kinder schauen zu */
  const f1=rfig(R,-10,1.5,Math.PI/2,polarO(3,{s:1.3}));anKlemmbrett(f1);const f2=rfig(R,8.6,-5.6,-Math.PI/2-.3,polarO(0,{s:1.3}));anFernglas(f2);
  anFernrohr(g,8.5,-2.5,-Math.PI/2-.4);R.k(8.5,-2.5,.5);rfig(R,-4.6,6.4,Math.PI-.2,polarO(5,{s:1.05}));rfig(R,4.4,6.6,Math.PI+.3,polarO(7,{s:1.05}));
  fahne(-11.5,5,0xd8302a,g);R.k(-11.5,5,.2);polarkiste(10.5,4.5,.4,0xf2c030,g);R.k(10.5,4.5,.8);
  anWehen(R,12,11,11.8,(x,z)=>(z>0&&Math.abs(x)<4)||x>9);
  moewe(...R.P(-1,-5),7,7,2,.25)}

/* ---------- 3. Eselspinguine auf der Bauchrutsche ---------- */
function ortEselsrutsche(){const R=rahmen('Eselspinguine auf der Bauchrutsche'),g=R.g;
  R.sch(0,0,12.6,AN_SCHNEE,.08);
  const hh=(x,z)=>{const a=x/8,b=(z+7)/5;return 3.6*Math.sqrt(Math.max(0,1-a*a-b*b))+.02};
  mesh(anHalb(),0xf8fbfd,0,.02,-7,8,3.6,5,g).receiveShadow=true;R.k(0,-6.6,4.6);R.k(-5,-7,3.6);R.k(5,-7,3.6);
  /* zwei glatte Rutschrinnen den Hang hinunter, unten ein Auslauf */
  [-1,1].forEach(s=>{for(let z=-9.6;z<-2.6;z+=.45){const y=hh(s*3,z),sl=(hh(s*3,z+.1)-hh(s*3,z-.1))/.2,b=box(1.1,.08,.5,0xcfe2f2,s*3,y+.03,z,g);b.rotation.x=-Math.atan(sl)}box(1.1,.04,3,0xdcebf6,s*3,.1,-.9,g);
    /* Rundweg: oben los, auf dem Bauch hinunter, unten herum und seitlich wieder hinauf */
    const P=[[-3,-9.6,1],[-3,-2.3,1],[-3,1,0],[-5.6,1,0],[-6.2,-2.6,0],[-5.6,-8.6,0],[-4,-10,0]].map(p=>[p[0]*s,p[1],p[2]]);
    for(let i=0;i<3;i++)anStrecke(g,P,hh,i/3+(s>0?.15:0),l=>{leben(pingu(l,2))})});
  /* Eselspinguine am Hangfuß und oben auf dem Hügel, zwei Steinnester */
  [[0,-7],[.9,-6.4]].forEach((q,i)=>{const p=anPingu(g,q[0],q[1],2,anTierRot(0,1)+i*.6,i===0);p.position.y=hh(q[0],q[1])-.02});
  [[-9.5,-1],[-8.6,1.6],[-10,-4],[8.8,-1.5],[9.6,1],[7.6,3.2]].forEach((q,i)=>{anPingu(g,q[0],q[1],2,nr()*6,i%2===0);R.k(q[0],q[1],.55)});
  [[-9.2,4],[3.8,2.8]].forEach(q=>{for(let k=0;k<9;k++){const a=k/9*6.283;R.i('sph',q[0]+Math.cos(a)*.6,.16,q[1]+Math.sin(a)*.6,.18,.13,.15,AN_STEIN[k%4],a)}const p=anPingu(g,q[0],q[1],2,nr()*6,false);p.position.y=-.15;R.k(q[0],q[1],.8)});
  nunatak(...R.P(10.2,-4.6),.7);
  /* Kinder und eine Begleiterin schauen zu */
  const k1=rfig(R,-5,5.4,Math.PI-.3,polarO(3,{s:1.05}));armSchwung(k1,'al',2.6,.35,3);rfig(R,4.6,5.8,Math.PI+.3,polarO(6,{s:1.05}));rfig(R,6.8,4.4,Math.PI+.6,polarO(1,{s:1.05}));
  const f=rfig(R,-7.6,4.6,Math.PI-.5,polarO(0,{s:1.3}));armSchwung(f,'ar',1.5,.25,1.2);
  schlitten(-10.6,6,.4,g,0x2a6fd0);R.k(-10.6,6,1.4);polarkiste(10.4,5,-.3,0xd8302a,g);R.k(10.4,5,.8);fahne(-11.6,-3,0xf2c030,g);R.k(-11.6,-3,.2);fahne(11.4,-.6,0xd8302a,g);R.k(11.4,-.6,.2);
  anWehen(R,12,10.5,10.8,(x,z)=>(z>0&&Math.abs(x)<4)||z<-2);
  moewe(...R.P(0,-3),8,9,4,.24)}

/* ---------- 4. See-Elefanten-Strand ---------- */
/* See-Elefant: art 0 Bulle (riesig, Rüsselnase), 1 Weibchen, 2 Jungtier; hebt den Kopf und ruft */
function anSeeEl0(par,art){const g=grp(0,0,0,par),s=[1,.62,.42][art],F=[0x7a6a5c,0x8a7a68,0x5a5a62][art],F2=[0x5e5046,0x6e6052,0x44444c][art],b=grp(0,0,0,g);b.scale.setScalar(s);
  sph(1,F,0,.8,0,b,2.4,.85,1.05).castShadow=true;sph(.85,F2,-2.2,.5,0,b,1.5,.6,.8);[-1,1].forEach(q=>{const h=sph(.45,F2,-3.5,.12,q*.32,b,1.3,.22,.7);h.rotation.y=q*.4;const v=sph(.42,F2,1,.18,q*.95,b,1,.25,1.2);v.rotation.y=-q*.5});
  if(art===0)sph(.75,0x9a8a7a,1.3,.75,0,b,1,.9,.95);
  const k=grp(1.5,1,0,b);sph(.75,F,.35,.15,0,k,1.2,1,1);sph(.55,F,1.05,.45,0,k,1.1,.9,.95);
  [-1,1].forEach(q=>{sph(.11,0x14100c,1.4,.7,q*.32,k);for(let i=-1;i<=1;i++){const h=box(.02,.02,.4,0xe8e0d0,1.55,.3+i*.05,q*.3,k);h.rotation.x=q*i*.2}});
  const mu=sph(.2,0xc86a6a,1.55,.12,0,k,1,.5,1.1);
  if(art===0){sph(.3,F2,1.75,.5,0,k,1.3,1,1);sph(.22,F2,1.95,.22,0,k,.9,1.4,.9)}else sph(.08,0x2a2420,1.68,.42,0,k);
  const ph=rnd()*6;g.userData.anim=t=>{const u=Math.max(0,Math.sin(t*.3+ph)),r=art===0?u*u:u*.5;k.rotation.z=r*.75;k.position.y=1+r*.35;mu.scale.y=.1+(art===0?r*.25:0)};return g}
const anSeeElM=automerge(anSeeEl0);
function anSeeEl(R,x,z,art,rot,lebt){const e=anSeeElM(R.g,art);e.position.set(x,0,z);e.rotation.y=rot;if(lebt)leben(e);else anStill(e);const s=[1,.62,.42][art];anKoll(R,x,z,rot,[-2.3*s,0,2*s],1.1*s);return e}
function ortSeeElefanten(){const R=rahmen('See-Elefanten-Strand'),g=R.g;
  R.sch(0,0,13.6,0x8e8476,.08);R.sch(9,5,2.6,AN_SCHNEE,.1);R.sch(-10,-4,2.4,AN_SCHNEE,.1);
  for(let i=0;i<80;i++){const a=nr()*6.283,r=Math.sqrt(nr())*13,s=.1+nr()*.12,x=Math.cos(a)*r,z=Math.sin(a)*r,ry=nr()*3;if(((x+5)/5)**2+((z+8)/3.6)**2<1)continue;R.i('sph',x,.09,z,s,s*.55,s*.8,AN_STEIN[i%4],ry)}
  /* Gezeitentümpel am Strand */
  mesh(gDisc,0x6e6a62,-5,.055,-8,4.8,.11,3.4,g);mesh(gDisc,AN_TIEF,-5,.07,-8,4,.14,2.6,g).receiveShadow=true;mesh(gDisc,0x3d7fae,-5.6,.08,-7.6,2.2,.14,1.3,g);anEllSperre(R,-5,-8,4.5,3.1,22);
  /* zwei Bullen rufen sich an, Weibchen und Jungtiere liegen dazwischen */
  anSeeEl(R,-4.5,-1.5,0,.2,true);anSeeEl(R,5,-8.5,0,Math.PI-.3,true);
  anSeeEl(R,1.5,-4,1,-.3,true);anSeeEl(R,7.5,-3,1,Math.PI,false);anSeeEl(R,-8,1.5,1,.1,true);
  anSeeEl(R,-5.4,4,2,-.6,true);anSeeEl(R,4.5,2.5,2,Math.PI+.4,true);anSeeEl(R,-1.8,-11.8,2,.2,false);
  /* Seetang, Treibholz, Schneereste */
  for(let i=0;i<12;i++){const a=nr()*6.283,r=6+nr()*6,x=Math.cos(a)*r,z=Math.sin(a)*r;if((z>0&&Math.abs(x)<3.5)||((x+5)/5)**2+((z+8)/3.6)**2<1)continue;R.i('sph',x,.1,z,.7+nr()*.4,.1,.35,i%2?0x4a5a2a:0x6a5a2a,nr()*3)}
  [[-11,-1,.4],[9,5.6,2.2],[2.6,-12,-.3]].forEach(q=>{const c=cyl(.2,2.6,0xa08a6a,q[0],.2,q[1],g);c.rotation.set(0,q[2],Math.PI/2);R.k(q[0],q[1],.6)});
  /* Forschende beobachten aus sicherem Abstand, Kinder staunen */
  const f1=rfig(R,-10.5,4.5,anMenschRot(1,-.6),polarO(4,{s:1.3}));anKlemmbrett(f1);anFernrohr(g,-8.6,6.8,anMenschRot(.6,-1));R.k(-8.6,6.8,.5);const f2=rfig(R,-7,7.6,anMenschRot(.4,-1),polarO(1,{s:1.3}));anFernglas(f2);
  rfig(R,4.6,6.8,Math.PI+.3,polarO(2,{s:1.05}));rfig(R,6.8,5.4,Math.PI+.5,polarO(7,{s:1.05}));
  fahne(11.2,3.6,0xf27a20,g);R.k(11.2,3.6,.2);polarkiste(-11.4,-6.2,.6,0x2a6fd0,g);R.k(-11.4,-6.2,.8);
  moewe(...R.P(1,-4),9,7.5,1.3,.2);moewe(...R.P(-2,-2),6,10,4,-.18)}

/* ---------- 5. Albatros-Nistplatz ---------- */
/* Albatros: modus 0 sitzt, 1 steht, 2 fliegt, 3 tanzt (Flügel offen); sehr lange, dunkle Flügel, weißer Körper, langer rosa Schnabel */
function anAlbatros(par,modus){const g=grp(0,0,0,par),b=grp(0,modus===0?-.22:0,0,g),W=0xf6f6f2,D=0x3a3e44;
  sph(.38,W,0,.6,0,b,1.9,.85,.85).castShadow=true;box(.45,.07,.4,D,-.78,.6,0,b);
  const k=grp(.62,.85,0,b);sph(.25,W,.05,.05,0,k,1.15,1,.95);const sn=cone(.075,.52,0xf2c0a8,.5,-.02,0,k);sn.rotation.z=-Math.PI/2;sph(.05,0xd89a80,.74,-.05,0,k);
  [-1,1].forEach(q=>{sph(.04,0x111111,.2,.11,q*.17,k);sph(.05,0x8a9098,.15,.14,q*.17,k,1.8,.5,.6)});
  let fl=null;if(modus>=2)fl=[-1,1].map(q=>{const f=grp(0,.66,q*.26,b);box(.5,.05,3,D,0,0,q*1.5,f);box(.36,.03,2.4,W,.02,-.04,q*1.2,f);return f});
  else[-1,1].forEach(q=>box(1.1,.3,.08,D,-.2,.66,q*.31,b));
  if(modus===1||modus===3)[-1,1].forEach(q=>{cyl(.045,.42,0xf0c0b0,.05,.21,q*.13,b);box(.22,.03,.16,0xf0c0b0,.12,.02,q*.13,b)});
  return {g,k,fl}}
function ortAlbatros(){const R=rahmen('Albatros-Nistplatz'),g=R.g;
  R.sch(0,0,12.6,0x9aa86a,.08);
  const hh=(x,z)=>{const a=(x+1)/7,b=(z+6)/4.5;return 2.2*Math.sqrt(Math.max(0,1-a*a-b*b))+.02};
  mesh(anHalb(),0x8a9a5a,-1,.02,-6,7,2.2,4.5,g).receiveShadow=true;R.k(-1,-6,4.2);R.k(-5,-6,2.4);R.k(3,-6,2.4);
  const NST=[[-5,-6],[-2.2,-8.6],[1.6,-4.8],[3,-8],[-3.6,-3.6],[-.4,-6.6]];
  /* Grasbüschel (Tussock) überall, auch auf dem Hügel */
  for(let i=0;i<90;i++){const x=(nr()-.5)*23,z=(nr()-.5)*23,s=.3+nr()*.25;if(Math.hypot(x,z)>11.6||(z>0&&Math.abs(x)<2.8)||Math.hypot(x-9,z-9)<3||(Math.abs(x-6.5)<2.2&&Math.abs(z+.5)<1.6)||NST.some(q=>Math.hypot(x-q[0],z-q[1])<1))continue;const y=hh(x,z);R.i('con',x,y+s*1.1,z,s,s*2.2,s,[0x9aa04a,0xb8b060,0x7a8a3a][i%3]);R.i('sph',x,y+.1,z,s*1.1,s*.5,s*1.1,0x6a7a3a)}
  /* Nesthügel aus Erde und Gras: Albatrosse brüten, zwei Küken warten auf Futter */
  NST.forEach((q,i)=>{const n=grp(q[0],hh(q[0],q[1])-.15,q[1],g);cyl(.6,.45,0x6a5a3a,0,.2,0,n);sph(.62,0x7a6a48,0,.45,0,n,1,.25,1);
    if(i===2||i===4){const kc=grp(0,.45,0,n);sph(.5,0x9a9088,0,.5,0,kc,1,1.1,.95);const kk=grp(.22,1.05,0,kc);sph(.28,0xa8a098,0,0,0,kk);const sb=cone(.05,.3,0x4a4a4a,.38,-.03,0,kk);sb.rotation.z=-Math.PI/2;[-1,1].forEach(z=>sph(.04,0x111111,.2,.08,z*.13,kk));kc.rotation.y=anTierRot(0,1)+i;
      const ph=i;bewegt(kk,t=>{kk.rotation.z=Math.sin(t*1.5+ph)*.25})}
    else{const a=anAlbatros(n,0);a.g.position.y=.45;a.g.rotation.y=nr()*6}});
  /* Balztanz: zwei Albatrosse mit offenen Flügeln nicken sich zu */
  [[5.6,-.5,0],[7.4,-.5,Math.PI]].forEach((q,i)=>{const a=anAlbatros(g,3);a.g.position.set(q[0],0,q[1]);a.g.rotation.y=q[2];a.fl.forEach((f,j)=>{f.scale.z=.7;bewegt(f,t=>{f.rotation.x=(j?-1:1)*(.45+Math.sin(t*1.2+i)*.3)})});bewegt(a.k,t=>{a.k.rotation.z=Math.sin(t*2+i*1.6)*.35})});R.k(6.5,-.5,1.4);
  /* zwei Albatrosse segeln Kreise über dem Nistplatz */
  [[5.5,9,.28,0],[4,12.5,.2,2.5]].forEach(q=>{const d=anRunde(g,-1,-4.5,q[0],q[2],q[3],c=>{const a=anAlbatros(c,2);a.g.rotation.x=-.3;a.fl.forEach((f,j)=>bewegt(f,t=>{f.rotation.x=(j?-1:1)*(.08+Math.sin(t*.9+q[3])*.06)}))});d.position.y=q[1]});
  [[-9,-5,1],[8.6,-8,1]].forEach(q=>{felsen(q[0],q[1],q[2],g);R.k(q[0],q[1],q[2]*.95)});
  /* Forscherin zählt die Nester, Besucher schauen zu */
  const f1=rfig(R,7.6,-5,-Math.PI/2,polarO(2,{s:1.3}));anKlemmbrett(f1);const f2=rfig(R,-7.6,2.4,anMenschRot(.6,-1),polarO(3,{s:1.3}));anFernglas(f2);
  rfig(R,-4.6,5,Math.PI-.2,polarO(5,{s:1.05}));rfig(R,4,4.6,Math.PI+.4,polarO(0,{s:1.05}));
  fahne(-10.6,1.6,0x2a6fd0,g);R.k(-10.6,1.6,.2);polarkiste(9.6,-2.2,.3,0xf27a20,g);R.k(9.6,-2.2,.8)}

/* ---------- 6. Weddellrobben am Atemloch ---------- */
function anLoch(R,x,z,r){const g=R.g;for(let k=0;k<Math.round(r*8);k++){const a=k/Math.round(r*8)*6.283;R.i('sph',x+Math.cos(a)*(r+.2),.14,z+Math.sin(a)*(r+.2),.42,.2,.32,k%2?AN_SCHNEE:0xe4eef6,-a)}mesh(gDisc,0x16405e,x,.1,z,r,.06,r,g);R.k(x,z,r+.6)}
function ortWeddell(){const R=rahmen('Weddellrobben am Atemloch'),g=R.g;
  R.sch(0,0,11.6,0xe2eef8,.08);R.sch(-5,4.2,2.2,AN_SCHNEE,.1);R.sch(6,-8,2.4,AN_SCHNEE,.1);
  [[-3,-1,3.6,.5],[3.4,-6,4,-.9],[2,1.2,3,1.2],[-6.8,-9,2.6,.2]].forEach(q=>{const c=box(.08,.03,q[2],0x9cc4e4,q[0],.095,q[1],g);c.rotation.y=q[3]});
  /* großes Atemloch: die Weddellrobbe taucht auf, atmet (Wölkchen) und taucht wieder ab */
  anLoch(R,0,-4,1.5);anLoch(R,5.5,-3.5,.8);
  const sg=grp(0,0,-4,g);sg.rotation.y=anTierRot(0,1);const kk=grp(0,0,0,sg),G=0x4e566a;sph(.55,G,0,0,0,kk,.85,1.6,.85);for(let i=0;i<5;i++)sph(.08,0x9aa4b4,Math.cos(i*2.4)*.4,-.2+i*.15,Math.sin(i*2.4)*.4,kk,1.3,1,.5);
  const hk=grp(0,.95,0,kk);sph(.42,G,0,0,0,hk);sph(.22,0x8a94a8,.32,-.08,0,hk,1,.8,1.2);sph(.06,0x14100c,.52,-.04,0,hk);[-1,1].forEach(q=>{sph(.08,0x14100c,.28,.12,q*.2,hk);[-1,0,1].forEach(i=>{const h=box(.015,.015,.34,0xf6f6f6,.4,-.1+i*.05,q*.3,hk);h.rotation.x=q*i*.25})});
  const hauch=sph(.3,0xffffff,.1,1.9,-4,g);
  bewegt(sg,t=>{const c=(t%11)/11;let y;if(c<.12)y=-1.7+c/.12*1.75;else if(c<.55)y=.05+Math.sin(t*2)*.04;else if(c<.67)y=.05-(c-.55)/.12*1.75;else y=-1.7;sg.position.y=y;sg.visible=y>-1.6;kk.rotation.z=Math.sin(t*.7)*.15;
    const w=c>.14&&c<.3?Math.sin((c-.14)/.16*Math.PI):0;hauch.visible=w>.05;hauch.scale.setScalar(.3+w*.5);hauch.position.y=1.7+w*.5});hauch.userData.keep=1;
  /* liegende Weddellrobben mit Jungtier */
  [[-6,-3,anTierRot(1,-.3),1,1.2,true],[-6.4,-.8,anTierRot(1,.4),2,.6,false],[-3.4,-8.2,anTierRot(1,.2),0,1.15,false],[6.5,1.2,anTierRot(-1,-.4),1,1.1,true]].forEach(q=>{const r=robbeM(g,q[3]);r.position.set(q[0],0,q[1]);r.rotation.y=q[2];r.scale.setScalar(q[4]);if(q[5])leben(r);else anStill(r);anKoll(R,q[0],q[1],q[2],[-1.2*q[4],.4*q[4]],.75*q[4])});
  /* Forschende: eine misst am Loch, einer bohrt ein Loch ins Eis (Bohrer dreht sich) */
  const f1=rfig(R,2.6,-6.8,anMenschRot(-2.6,2.8),polarO(2,{s:1.3}));anMessgeraet(f1);
  const bo=grp(6.2,0,-7.4,g);cyl(.1,1.7,0x8a8a8a,0,.85,0,bo);const dr=grp(0,1.7,0,bo);box(1,.08,.08,0x2a2a2a,0,0,0,dr);box(.3,.3,.3,0xf27a20,0,.15,0,dr);bewegt(dr,t=>{dr.rotation.y=t*2.5});R.k(6.2,-7.4,.5);
  const f2=rfig(R,7.2,-6.6,anMenschRot(-1,-.8),polarO(5,{s:1.3}));armSchwung(f2,'ar',1.3,.2,2.5);armSchwung(f2,'al',1.3,.2,2.5,Math.PI);
  rfig(R,-4,4.2,Math.PI-.3,polarO(1,{s:1.05}));rfig(R,4.2,4.4,Math.PI+.3,polarO(6,{s:1.05}));
  /* Zelt, Schlitten, Kiste, Fahnen */
  const ze=grp(-8.2,0,-5.6,g);const zm=new THREE.Mesh(new THREE.ConeGeometry(1,1,4),mat(0xf27a20));zm.scale.set(1.4,2.2,1.4);zm.position.y=1.1;zm.rotation.y=Math.PI/4;ze.add(zm);const tu=box(.7,1,.05,0x8a3a10,0,.5,.82,ze);tu.rotation.x=-.42;R.k(-8.2,-5.6,1.4);
  schlitten(8.6,-2,.2,g,0x2a6fd0);R.k(8.6,-2,1.4);polarkiste(-9.6,.4,.3,0xd8302a,g);R.k(-9.6,.4,.8);fahne(9.6,-5.6,0xd8302a,g);R.k(9.6,-5.6,.2);fahne(-2,-10.4,0xf2c030,g);R.k(-2,-10.4,.2)}

/* ---------- 7. Kante des Schelfeises ---------- */
function ortSchelfeis(){const R=rahmen('Kante des Schelfeises'),g=R.g,H=3.4;
  R.sch(0,0,14.6,AN_SCHNEE,.08);
  /* Schelfeis-Plateau mit Schichten; die steile Kante zeigt zum Wasserbecken */
  const LAG=[0xe8f4fc,0xcfe6f5,0xdcecf8,0xb8d8f0,0xe4f0fa];
  [[5,-5.5,10,9],[11.5,-3.25,3,5.5]].forEach(q=>{box(q[2],H,q[3],0xe4f0fa,q[0],H/2,q[1],g,true);LAG.forEach((c,i)=>box(q[2]+.04,.3,q[3]+.04,c,q[0],.35+i*.62,q[1],g));box(q[2]+.1,.22,q[3]+.1,0xf8fbfd,q[0],H+.08,q[1],g)});
  box(.8,.35,9.2,0xf8fbfd,-.25,H+.05,-5.5,g);for(let z=-9.5;z<-1.4;z+=.8){const c=cone(.08,.5+nr()*.4,0xcfe6f5,-.45,H-.4,z,g);c.rotation.x=Math.PI}
  [[4,-5,3,.4],[7.5,-3,2.2,-.6],[2.6,-6.8,1.6,1.1]].forEach(q=>{const c=box(.25,.02,q[2],0x7ab0d8,q[0],H+.2,q[1],g);c.rotation.y=q[3]});
  for(let ix=0;ix<3;ix++)for(let iz=0;iz<3;iz++)R.kasten(10/6+ix*10/3,-10+1.5+iz*3,3.4,3.1);R.kasten(11.5,-4.6,3,2.8);R.kasten(11.5,-1.85,3,2.8);
  /* Leiter hinauf */
  const le=grp(11.5,0,.3,g);[-.4,.4].forEach(x=>{const s=box(.08,3.9,.08,0x8a6a3a,x,1.85,0,le);s.rotation.x=-.3});for(let i=0;i<7;i++)box(.8,.06,.06,0x8a6a3a,0,.3+i*.5,.55-i*.16,le);R.kasten(11.5,.3,1.2,1.4);
  /* oben: Messpfähle, Fähnchen, Zelt, Kiste, Forschende */
  const tg=grp(0,H+.19,0,g);
  [[2.5,-2.5],[5,-3],[7.5,-2.2],[3,-8],[5.5,-8.6]].forEach(q=>{for(let i=0;i<4;i++)cyl(.06,.4,i%2?0xf6f6f6:0xd8302a,q[0],.2+i*.4,q[1],tg)});
  fahne(1.5,-9,0xf27a20,tg,2.4);fahne(9,-4.5,0x2a6fd0,tg,2.4);fahne(12,-1.5,0xd8302a,tg,2.4);
  const zm=new THREE.Mesh(new THREE.ConeGeometry(1,1,4),mat(0xf2c030));zm.scale.set(1.2,1.9,1.2);zm.position.set(8,.95,-7.6);zm.rotation.y=Math.PI/4;tg.add(zm);polarkiste(11.4,-4.5,.2,0xd8302a,tg);
  const o1=rfig(R,1.3,-5,-Math.PI/2,polarO(2,{s:1.3,y:H+.19}));anFernglas(o1);const o2=rfig(R,6.2,-6,anMenschRot(-1,.5),polarO(4,{s:1.3,y:H+.19}));armSchwung(o2,'ar',1.6,.55,3);
  /* Wasserbecken unter der Kante: Schollen, Tafeleisberg, Eisbrocken */
  mesh(gDisc,0xcfe2ee,-6,.055,-5,7,.11,6.8,g);mesh(gDisc,AN_TIEF,-6,.07,-5,6.2,.14,6,g).receiveShadow=true;mesh(gDisc,0x3d7fae,-7,.08,-4,3.4,.14,3,g);
  anEllSperre(R,-6,-5,6.7,6.5,30,(x,z)=>x<-.4);
  for(let a=.55;a<2.95;a+=.3){const x=-6+Math.cos(a)*6.9,z=-5+Math.sin(a)*6.7;cyl(.06,1,0x8a6a3a,x,.5,z,g)}
  R.i('box',-9.6,.9,-7.6,2.6,1.6,2,0xe8f4fc,.3);R.i('box',-9.6,1.8,-7.6,2.7,.3,2.1,0xf6fafd,.3);
  [[-4,-10,.8],[-1.6,-7,.7],[-10.4,-4.8,.6]].forEach(q=>R.i('cyl',q[0],.16,q[1],q[2],.12,q[2]*.8,0xf2f8fc,nr()*3));[[-.8,-3],[-1,-9.2]].forEach(q=>eisbrocken(...R.P(q[0],q[1]),.8));
  const sf=grp(-3.4,0,-1.2,g);const sc=cyl(1.3,.25,0xf2f8fc,0,.12,0,sf);sc.scale.z=1.04;const rb=robbeM(sf,0);rb.position.y=.25;rb.scale.setScalar(.8);leben(rb);bewegt(sf,t=>{sf.position.y=Math.sin(t*1.1)*.05;sf.rotation.z=Math.sin(t*.9)*.04;sf.rotation.y=Math.sin(t*.15)*.4});
  const af=grp(-9.4,0,-2.6,g);cyl(1,.25,0xf2f8fc,0,.12,0,af);[[-.3,-.2],[.35,.1],[-.1,.45]].forEach((q,i)=>anPingu(af,q[0],q[1],1,nr()*6,i===0).position.y=.25);
  anRunde(g,-5.6,-6.4,2.2,.5,0,c=>{const l=grp(0,0,0,c);l.rotation.z=-1.45;l.position.y=.15;leben(pingu(l,1));bewegt(c,t=>{c.position.y=Math.max(0,Math.sin(t*2.2))*.4})});
  /* unten: Besucher und Adéliepinguine am Fuß der Eiskante */
  rfig(R,-5,4.6,Math.PI,polarO(6,{s:1.05}));rfig(R,-8.4,3.6,Math.PI-.3,polarO(3,{s:1.05}));const b3=rfig(R,4.2,3.2,Math.PI-.2,polarO(1,{s:1.3}));armSchwung(b3,'ar',1.6,.2,1);
  [[5.6,1.2],[6.6,.6],[7.6,1.4]].forEach((q,i)=>{anPingu(g,q[0],q[1],1,nr()*6,i===1);R.k(q[0],q[1],.5)});
  anWehen(R,10,12.4,12.8,(x,z)=>(z>0&&Math.abs(x)<4)||(x>4&&z>4)||(x>-1&&z<0));
  moewe(...R.P(-4,-4),8,9,1,.23)}

function etappeAntarktis(){ortKaiserkolonie();ortAdelie();ortEselsrutsche();ortSeeElefanten();ortAlbatros();ortWeddell();ortSchelfeis()}
/* ==================== Etappe: Forschungsstation Antarktis (8 Orte) ==================== */
/* Lokale Koordinaten je Ort: +z zeigt zum Stichweg (Eingang). Der Streifen |x|<2.5 vom Eingang bis etwa zur Mitte bleibt frei. Keine Schrift auf Tafeln, Schildern oder Fahrzeugen. */
const ST_W=0xf2f4f6,ST_RO=0xd8302a,ST_BL=0x2a5aa0,ST_GR=0x8a9098,ST_DG=0x3a3e46,ST_FE=0x2a4a6a;
/* Schneewehen am Rand eines Orts (Instanzen), der Eingang bleibt frei */
function stWehen(R,n,r0,r1){for(let i=0;i<n;i++){const a=i/n*6.283+nr()*.3,r=r0+nr()*(r1-r0),lx=Math.cos(a)*r,lz=Math.sin(a)*r;if(lz>0&&Math.abs(lx)<4.5)continue;R.i('sph',lx,.12,lz,1+nr()*.9,.42+nr()*.2,.8+nr()*.5,nr()<.5?0xf6f9fc:0xe4eef6,nr()*3)}}
/* Schneemobil (schaut nach +x) */
function stSkidoo(par,x,z,rot,col){const g=grp(x,0,z,par);g.rotation.y=rot||0;col=col||ST_RO;
  [-1,1].forEach(s=>{box(1.3,.06,.16,0x2a2a2e,.75,.08,s*.42,g);const sp=box(.35,.06,.16,0x2a2a2e,1.5,.16,s*.42,g);sp.rotation.z=.5;box(.06,.32,.06,0x2a2a2e,.7,.26,s*.36,g)});
  box(1.3,.36,.55,0x2a2a2e,-.45,.28,0,g);box(1.9,.42,.8,col,.1,.6,0,g,true);const nase=box(.7,.36,.76,col,1.1,.5,0,g);nase.rotation.z=-.35;
  box(1,.18,.5,0x1e1e22,-.5,.9,0,g);const sch=box(.06,.4,.6,0x9ac8e0,.7,1.02,0,g);sch.rotation.z=.35;box(.08,.06,.9,0x2a2a2e,.5,1.05,0,g);box(.2,.12,.5,0xf6f6f6,1.4,.62,0,g);return g}
/* Schneemann mit Möhrennase, Hut und Stockarmen (schaut nach +z) */
function stSchneemann(par,x,z,s){s=s||1;const g=grp(x,0,z,par);g.scale.setScalar(s);sph(.8,0xf8fafc,0,.7,0,g);sph(.58,0xf8fafc,0,1.75,0,g);sph(.42,0xf8fafc,0,2.55,0,g);
  [-1,1].forEach(q=>{sph(.06,0x1a1a1a,q*.15,2.65,.38,g);const a=box(1,.06,.06,0x6a4a2a,q*.95,1.9,0,g);a.rotation.z=q*.4});const n=cone(.08,.45,0xf27a20,0,2.55,.6,g);n.rotation.x=Math.PI/2;
  [1.55,1.8,2.05].forEach(y=>sph(.06,0x1a1a1a,0,y,.56,g));cyl(.36,.06,0x2a2a2e,0,2.92,0,g);cyl(.24,.42,0x2a2a2e,0,3.15,0,g);box(.9,.16,.55,ST_RO,0,2.2,.05,g);return g}

/* ---------- 1. Forschungsstation auf Stelzen ---------- */
function ortStation(){const R=rahmen('Forschungsstation auf Stelzen'),g=R.g;
  R.sch(0,0,15.5,0xeef3f7,.08);box(17,.06,8.6,0xc4c9d0,0,.11,-7,g);
  /* Hauptgebäude auf hydraulischen Stelzen: weiß mit rotem Band und blauem Streifen */
  const h=grp(0,0,-7,g);
  [-6,-2,2,6].forEach(x=>[-2.3,2.3].forEach(z=>{cyl(.26,4,0xb8bcc2,x,2,z,h);cyl(.4,1.5,ST_DG,x,.9,z,h);box(1.1,.12,1.1,0x6a6e76,x,.2,z,h)}));
  box(14.4,.4,6.4,0x6a6e76,0,4,0,h);box(14,3.8,6,ST_W,0,6.1,0,h,true);box(14.06,1,6.06,ST_RO,0,4.75,0,h);box(14.06,.28,6.06,ST_BL,0,7.55,0,h);box(14.2,.14,6.2,0xb8bcc2,0,8.07,0,h);
  for(let i=0;i<9;i++){const x=-6+i*1.5;if(Math.abs(x-4.5)<1)continue;box(.9,.8,.06,ST_FE,x,6.25,3.04,h);box(.9,.8,.06,ST_FE,x,6.25,-3.04,h)}
  [-1,1].forEach(s=>{for(let i=0;i<3;i++)box(.06,.8,.9,ST_FE,s*7.03,6.25,-1.8+i*1.8,h)});
  box(1.1,2,.08,0x4a4e56,4.5,5.2,3.06,h);box(1.3,.12,.12,0xb8bcc2,4.5,6.26,3.08,h);
  /* Balkon vor der Tür und Treppe hinunter */
  box(3.4,.15,1.8,ST_GR,4.5,4.12,3.9,h);box(3.4,.06,.06,0xd8d8d8,4.5,5.1,4.76,h);[3,4.5,6].forEach(x=>box(.06,.95,.06,0xd8d8d8,x,4.62,4.76,h));box(.06,.06,1.8,0xd8d8d8,2.83,5.1,3.9,h);
  [3.1,5.9].forEach(x=>cyl(.1,4,0xb8bcc2,x,2.05,4.6,h));
  for(let i=0;i<10;i++)box(.45,.12,1.4,ST_GR,6.4+i*.4,4.2-(i+1)*.4,3.9,h);[3.2,4.6].forEach(z=>{const w=box(5.8,.15,.08,0x6a6e76,8.25,2.15,z,h);w.rotation.z=-.81});
  /* Dach: Radarkuppel, Funkmast, Satellitenschüssel */
  cyl(.5,.4,0xb8bcc2,-3,8.3,-1,h);sph(1.1,ST_W,-3,9.3,-1,h);cyl(.08,4,0xd8d8d8,4,10,-1.5,h);for(let i=0;i<3;i++)box(1-i*.25,.05,.05,0xd8d8d8,4,9+i*1,-1.5,h);
  cyl(.12,.8,0xb8bcc2,1,8.5,-1.8,h);const sat=sph(.8,0xf6f6f6,1,9.1,-1.6,h,1,1,.3);sat.rotation.x=-.5;
  R.kasten(0,-7,14.8,6.8);R.kasten(4.5,-3.1,3.6,1.9);R.kasten(8.4,-3.1,4.4,1.8);
  /* Windrad dreht sich */
  const wr=grp(-11.5,0,-4,g);cyl(.25,9,ST_W,0,4.5,0,wr,true);box(1.2,.6,.6,ST_W,0,9.1,.1,wr);sph(.25,0xd8d8d8,0,9.1,.55,wr);
  const rot=grp(0,9.1,.6,wr);for(let i=0;i<3;i++){const b=grp(0,0,0,rot);b.rotation.z=i*2.094;box(.24,3.2,.06,ST_W,0,1.75,0,b);box(.25,.4,.07,ST_RO,0,3.15,0,b)}bewegt(rot,t=>{rot.rotation.z=t*1.6});R.k(-11.5,-4,.6);
  /* Container-Module, Tanks, Kisten, Schneemobil, Fahnen */
  const c1=grp(-9.6,0,3,g);c1.rotation.y=.25;box(5,2.4,2.4,ST_BL,0,1.3,0,c1,true);for(let i=0;i<7;i++)box(.06,2.2,2.42,0x22508e,-2.1+i*.7,1.3,0,c1);box(.9,1.8,.06,0x4a4e56,1.5,1.1,1.22,c1);box(1.1,.7,.06,ST_FE,-1,1.6,1.22,c1);box(5.1,.12,2.5,0xd8d8d8,0,2.56,0,c1);R.kasten(-9.6,3,5.3,2.7,.25);
  const tk=grp(10.5,0,3.5,g);[-1,1].forEach(s=>{const t=cyl(.75,3.4,0xe8e8e0,s*.85,1.05,0,tk,true);t.rotation.x=Math.PI/2});[-1.2,1.2].forEach(z=>box(2.4,.35,.4,0x6a6e76,0,.2,z,tk));R.kasten(10.5,3.5,3.4,3.8);
  polarkiste(6,1.2,.3,0x2a6fd0,g);R.k(6,1.2,.8);polarkiste(7.4,.4,-.2,0x8a6a3a,g);R.k(7.4,.4,.8);fass(5.6,2.6,ST_RO,g);R.k(5.6,2.6,.45);fass(6.5,2.9,0xf2c030,g);R.k(6.5,2.9,.45);
  stSkidoo(g,-5.4,4.6,.4,ST_RO);R.k(-5.3,4.5,1.1);
  fahne(-5,-1.6,ST_BL,g);R.k(-5,-1.6,.2);fahne(-6.4,-1.6,ST_RO,g);R.k(-6.4,-1.6,.2);
  /* Menschen: eine Forscherin winkt vom Balkon, andere unten */
  const b1=rfig(R,4,-2.7,0,polarO(2,{s:1.3,y:4.2}));armSchwung(b1,'ar',2.5,.45,3.2);
  const f2=rfig(R,-3.6,2.4,Math.PI*.15,polarO(0,{s:1.3}));armSchwung(f2,'al',.6,.3,1.5,1);rfig(R,3.8,3.6,-Math.PI*.3,polarO(5,{s:1.05}));rfig(R,8.2,1.8,-Math.PI*.6,polarO(3,{s:1.3,ruck:0x2a4a6a}));
  stWehen(R,16,13.5,15)}

/* ---------- 2. Eisbohrkern-Labor ---------- */
/* liegender Eisbohrkern mit Jahresschichten */
function stKern(par,x,y,z,l){const k=grp(x,y,z,par);k.rotation.z=Math.PI/2;cyl(.2,l,0xcfe9f8,0,0,0,k);const n=Math.floor(l/.8);for(let i=0;i<n;i++)cyl(.205,.05,0x9ccbe8,0,-l/2+.4+i*.8,0,k);return k}
function ortEisbohr(){const R=rahmen('Eisbohrkern-Labor'),g=R.g;
  R.sch(0,0,11.5,0xeaf2f8,.08);
  /* Bohrturm (rot-weißes Gerüst) mit drehendem Bohrer, der sich hebt und senkt */
  const tw=grp(-4.5,0,-5,g);[[-1.1,-1.1],[1.1,-1.1],[-1.1,1.1],[1.1,1.1]].forEach(p=>{box(.2,7,.2,ST_RO,p[0],3.5,p[1],tw,true);box(.5,.1,.5,0x6a6e76,p[0],.13,p[1],tw)});
  [1.5,3.5,5.5].forEach(y=>{[-1.1,1.1].forEach(z=>box(2.4,.12,.12,0xf6f6f6,0,y,z,tw));[-1.1,1.1].forEach(x=>box(.12,.12,2.4,0xf6f6f6,x,y,0,tw))});
  box(2.8,.3,2.8,ST_GR,0,7.15,0,tw);const rad=new THREE.Mesh(new THREE.TorusGeometry(.45,.08,5,12),mat(0x2a2a2e));rad.position.set(0,7.75,0);tw.add(rad);
  cyl(.45,.03,0x1a2a3a,0,.1,0,tw);
  const bo=grp(0,0,0,tw);cyl(.1,5.6,0x9aa0a8,0,3.6,0,bo);cyl(.3,.8,0x6a6e76,0,.7,0,bo);box(.7,.6,.7,0xf2c030,0,6.6,0,bo);
  bewegt(bo,t=>{bo.rotation.y=t*2.5;bo.position.y=-.2+Math.sin(t*.35)*.2});R.kasten(-4.5,-5,2.8,2.8);
  /* Seilwinde und Stromerzeuger */
  const wi=grp(-8,0,-3.2,g);[-1,1].forEach(s=>box(.15,1,.15,0x6a6e76,0,.5,s*.6,wi));const tr=cyl(.4,1.1,0xf2c030,0,1,0,wi);tr.rotation.x=Math.PI/2;R.k(-8,-3.2,.8);
  const ge=grp(-7.8,0,-7,g);box(1.8,1.2,1.1,0x2a9a5a,0,.65,0,ge,true);for(let i=0;i<4;i++)box(.06,.8,1.12,0x1e7a46,-.5+i*.35,.7,0,ge);cyl(.06,.6,0x3a3a3a,.6,1.5,0,ge);R.kasten(-7.8,-7,2,1.3);
  /* Gestell mit Eisbohrkernen */
  const t=tischL(g,3.6,-1.4,4.8,1.3,ST_GR);[-1,1].forEach(s=>[-.55,.55].forEach(z=>box(.1,1.8,.1,0x6a6e76,s*2.3,1.85,z,t)));box(4.8,.08,1.3,ST_GR,0,1.8,0,t);
  [-.35,0,.35].forEach(z=>stKern(t,0,1.22,z,4.2));[-.3,.3].forEach(z=>stKern(t,.3,2.04,z,3.4));R.kasten(3.6,-1.4,5,1.5);
  /* Kühlcontainer für die Bohrkerne, Kühlgerät mit drehendem Lüfter */
  const kc=grp(4,0,-7.8,g);box(6,2.6,2.6,ST_W,0,1.4,0,kc,true);for(let i=0;i<9;i++)box(.05,2.4,2.62,0xdfe3e8,-2.6+i*.65,1.4,0,kc);box(1.8,2.2,.06,0xd8dce2,1.6,1.3,1.32,kc);[.8,2.4].forEach(x=>box(.06,2.2,.1,0x9aa0a8,x,1.3,1.36,kc));box(.15,.4,.12,0x6a6e76,1.5,1.3,1.4,kc);
  const ku=grp(-3.3,0,.2,kc);box(.6,1.6,1.6,0x9aa0a8,0,1.4,0,ku);const lu=grp(-.32,1.4,0,ku);[0,1,2].forEach(i=>{const b=box(.04,.12,1.1,0x2a2a2e,0,0,0,lu);b.rotation.x=i*1.047});bewegt(lu,t=>{lu.rotation.x=t*6});
  R.kasten(4,-7.8,6.2,2.8);R.k(.7,-7.6,.9);
  /* Kisten für die Kerne auf dem Schlitten, Fässer, Fahne */
  schlitten(-1.6,-9,.1,g,0x2a6fd0);R.k(-1.6,-9,1.4);polarkiste(7.8,-3.6,.2,0x2a6fd0,g);R.k(7.8,-3.6,.8);fass(-8.6,1.2,ST_RO,g);R.k(-8.6,1.2,.45);fass(-9.4,.4,0x2a6fd0,g);R.k(-9.4,.4,.45);
  fahne(8.6,1.6,ST_RO,g);R.k(8.6,1.6,.2);
  /* Forschende in Laborkitteln über dem Parka, Kinder schauen zu */
  const k1=rfig(R,3.4,.3,Math.PI,polarO(0,{s:1.3,j:0xf6f6f6,hutf:ST_RO}));armSchwung(k1,'ar',.9,.25,1.4);const k2=rfig(R,5.6,.4,Math.PI*1.1,polarO(5,{s:1.3,j:0xf6f6f6,hutf:0x2a6fd0}));armSchwung(k2,'al',.7,.2,1.1,2);
  rfig(R,-2,-4.2,-Math.PI/2,polarO(1,{s:1.3}));rfig(R,-4.2,2.4,Math.PI*.8,polarO(4,{s:1.05}));rfig(R,6.4,3.2,-Math.PI*.8,polarO(7,{s:1.05}));
  stWehen(R,12,10,11.4)}

/* ---------- 3. Sternwarte für die Polarnacht ---------- */
function ortSternwarte(){const R=rahmen('Sternwarte für die Polarnacht'),g=R.g;
  R.sch(0,0,11.5,0xe6eef6,.08);
  /* Turm mit drehender Kuppel, Spalt und Teleskop */
  const b=grp(0,0,-5.5,g);cyl(3.35,.4,ST_GR,0,.2,0,b);cyl(3.2,3.6,0xe8ecf0,0,1.8,0,b,true);cyl(3.25,.2,ST_BL,0,3.5,0,b);
  box(1.2,2.2,.3,ST_FE,0,1.2,3.12,b);box(1.5,.15,.4,0xb8bcc2,0,2.35,3.2,b);
  for(let i=0;i<5;i++){const a=Math.PI/2+(i-2)*.9;if(i===2)continue;const w=box(.6,.7,.12,ST_FE,Math.cos(a)*3.21,2.3,Math.sin(a)*3.21,b);w.rotation.y=Math.PI/2-a}
  const dm=grp(0,3.6,0,b);sph(3.1,0xd8dde3,0,0,0,dm);for(let i=0;i<8;i++){const a=i/7*1.35,s=box(.9,.5,.12,0x1a2238,0,3.08*Math.sin(a),3.08*Math.cos(a),dm);s.rotation.x=-a}
  const tel=cyl(.35,3.2,0xf6f6f6,0,1.2,1.2,dm);tel.rotation.x=Math.PI/4;cyl(.4,.3,0x2a2a2e,0,2.3,2.3,dm).rotation.x=Math.PI/4;
  bewegt(dm,t=>{dm.rotation.y=t*.12});R.k(0,-5.5,3.6);
  /* kleines Teleskop draußen auf dem Dreibein, neigt sich langsam */
  const ts=grp(-5.2,0,.2,g);[0,1,2].forEach(i=>{const a=i*2.094,l=box(.07,1.5,.07,0x2a2a2e,Math.cos(a)*.35,.7,Math.sin(a)*.35,ts);l.rotation.set(-Math.sin(a)*.25,0,Math.cos(a)*.25)});
  const tb=grp(0,1.45,0,ts);const ro=cyl(.15,1.4,0xf6f6f6,.2,0,0,tb);ro.rotation.z=-Math.PI/2;cyl(.18,.15,0x2a2a2e,.9,0,0,tb).rotation.z=Math.PI/2;
  bewegt(tb,t=>{tb.rotation.z=.5+Math.sin(t*.3)*.15;tb.rotation.y=Math.sin(t*.13)*.4});R.k(-5.2,.2,.6);
  /* Sternkarte auf einer Tafel (nur Punkte, Mond und Polarlicht, keine Schrift) */
  const sk=grp(5.6,0,-1,g);sk.rotation.y=-.35;[-1.4,1.4].forEach(x=>cyl(.07,2.8,0x6a6e76,x,1.4,0,sk));box(3,1.9,.1,0x1a2a5a,0,2,0,sk,true);
  for(let i=0;i<16;i++)box(.08,.08,.02,0xf6f6f6,-1.3+nr()*2.6,1.2+nr()*1.6,.06,sk);sph(.22,0xf2e8a0,1,2.6,.06,sk,1,1,.2);[0,1,2].forEach(i=>box(2.2-i*.4,.08,.02,[0x5ae0a0,0x3ac08a,0x8ad0f0][i],-.3,1.4+i*.14,.07,sk));R.kasten(5.6,-1,3.2,.6,-.35);
  /* Bank, Schneemann, Laterne */
  const bk=grp(-2.8,0,-.6,g);bk.rotation.y=.3;box(2.2,.1,.6,0x8a6a3a,0,.48,0,bk);box(2.2,.5,.08,0x8a6a3a,0,.8,-.28,bk);[-.9,.9].forEach(x=>box(.1,.45,.5,ST_DG,x,.22,0,bk));R.kasten(-2.8,-.6,2.3,.8,.3);
  stSchneemann(g,7.2,3.6,.9);R.k(7.2,3.6,.8);mlaterne(...R.P(-8.6,-3.4));mlaterne(...R.P(8.2,-5));
  polarkiste(-7.8,-6.2,.4,0x2a6fd0,g);R.k(-7.8,-6.2,.8);
  /* Sternenforscherin zeigt zum Himmel, Kinder am Teleskop */
  const a1=rfig(R,-3.2,2.6,-Math.PI*.2,polarO(6,{s:1.3}));armSchwung(a1,'ar',2.6,.25,1.2);
  rfig(R,-6.1,1.4,Math.PI*.75,polarO(1,{s:1.05}));rfig(R,-4.1,1.8,Math.PI*.9,polarO(3,{s:1.05}));const k3=rfig(R,4.6,1.6,Math.PI*.9,polarO(4,{s:1.05}));armSchwung(k3,'al',1.4,.3,1.8);
  stWehen(R,12,10,11.4)}

/* ---------- 4. Garage mit Pistenbully ---------- */
/* Pistenbully (rotes Kettenfahrzeug mit Räumschild, schaut nach +x) */
function stPistenbully(par){const g=grp(0,0,0,par);
  [-1,1].forEach(s=>{box(4,.9,.7,0x2a2a2e,0,.48,s*1,g);for(let i=0;i<4;i++){const r=cyl(.36,.1,0x6a6e76,-1.4+i*.93,.48,s*1.38,g);r.rotation.x=Math.PI/2}box(4.1,.08,.72,0x1a1a1e,0,.96,s*1,g)});
  box(3.2,1.1,2.1,ST_RO,-.3,1.5,0,g,true);box(1.9,1.4,1.9,ST_RO,.5,2.75,0,g);box(.06,.8,1.6,0x9ac8e0,1.46,2.9,0,g);[-1,1].forEach(s=>box(1.3,.7,.06,0x9ac8e0,.5,2.95,s*.96,g));
  box(2,.1,2,0x2a2a2e,.5,3.5,0,g);sph(.15,0xf27a20,.5,3.65,0,g);
  [-1,1].forEach(s=>{const a=box(.9,.15,.15,0x6a6e76,1.7,.95,s*.7,g);a.rotation.z=-.3});box(.2,1.1,2.9,0x9aa0a8,2.25,.75,0,g);box(.8,.5,2.3,0x6a6e76,-2.45,.5,0,g);
  box(3.22,.12,.06,0xf6f6f6,-.3,1.5,1.06,g);box(3.22,.12,.06,0xf6f6f6,-.3,1.5,-1.06,g);return g}
function ortPistenbully(){const R=rahmen('Garage mit Pistenbully'),g=R.g;
  R.sch(0,0,12.5,0xe2e8ee,.08);const pl=R.sch(-6,3,1,0xd2dae2,.1);pl.scale.set(5.6,.1,4.6);
  /* Halle mit offenem Tor (innen Werkbank und Werkzeugwand) */
  const hl=grp(0,0,-7.5,g),HF=0x2a5aa0;box(10.4,.04,5.6,0x6a6e76,0,.1,0,hl);
  box(11,5,.3,HF,0,2.5,-2.85,hl,true);[-1,1].forEach(s=>{box(.3,5,6,HF,s*5.35,2.5,0,hl,true);box(2.8,5,.3,HF,s*4.1,2.5,2.85,hl,true)});box(5.4,1,.3,HF,0,4.5,2.85,hl);
  for(let i=0;i<12;i++){const x=-5.2+i*.95;if(Math.abs(x)<2.9)continue;box(.06,4.9,.06,0x22508e,x,2.5,3.02,hl)}
  box(11.6,.3,6.6,0x5a5e66,0,5.15,0,hl);const rt=cyl(.35,5.6,0x9aa0a8,0,3.75,2.35,hl);rt.rotation.z=Math.PI/2;
  box(5,2.2,.06,0xc8a870,0,2.1,-2.66,hl);[[-1.8,0x9aa0a8],[-1.1,ST_RO],[-.4,0x9aa0a8],[.4,0xf2c030],[1.1,0x9aa0a8],[1.8,0x2a6fd0]].forEach((q,i)=>{box(.12,.9,.05,q[1],q[0],2.3,-2.6,hl);box(.35,.14,.05,0x2a2a2e,q[0],2.8+(i%2)*.1,-2.6,hl)});
  const wb=tischL(hl,-3,-2.2,3,.9,0x8a6a3a);box(.5,.3,.4,ST_RO,-.6,1.17,0,wb);box(.7,.2,.3,0x2a2a2e,.6,1.12,0,wb);
  stSkidoo(hl,2.6,-1.4,Math.PI,0xf2c030);
  R.kasten(0,-7.5,11.4,6.4);
  /* Pistenbully fährt vorwärts eine Runde vor der Garage */
  const pb=stPistenbully(g);bewegt(pb,t=>{const a=t*.35,x=-6+3.4*Math.cos(a),z=3+2.4*Math.sin(a);pb.position.set(x,0,z);pb.rotation.y=Math.atan2(-2.4*Math.cos(a),-3.4*Math.sin(a))});
  /* Schneemobile, Treibstofffässer auf der Palette */
  stSkidoo(g,5.2,.6,-.3,ST_RO);R.k(5.3,.6,1.1);stSkidoo(g,7.4,1.8,-.5,0x2a6fd0);R.k(7.5,1.8,1.1);
  box(3.2,.15,2.2,0x8a6a3a,7.6,.08,-2.4,g);[[-1,-.5],[0,-.5],[1,-.5],[-1,.5],[0,.5],[1,.5]].forEach((p,i)=>fass(7.6+p[0]*.95,-2.4+p[1]*.95,i%3?ST_RO:0x2a6fd0,g).position.y=.15);R.kasten(7.6,-2.4,3.2,2.2);
  polarkiste(-9.4,-2.4,.3,0x8a6a3a,g);R.k(-9.4,-2.4,.8);fass(-10.2,-1.2,0x2a9a5a,g);R.k(-10.2,-1.2,.45);
  /* Mechanikerin und Mechaniker, Kinder schauen dem Pistenbully zu */
  const m1=rfig(R,4.4,-2.6,-Math.PI*.4,polarO(1,{s:1.3,j:0xf27a20}));armSchwung(m1,'ar',1.1,.35,2.2);rfig(R,3.3,-.6,-Math.PI*.7,polarO(2,{s:1.3}));
  const k1=rfig(R,3.6,5.4,-Math.PI*.6,polarO(4,{s:1.05}));armSchwung(k1,'ar',2.3,.4,2.6);rfig(R,5,6.2,-Math.PI*.65,polarO(7,{s:1.05}));
  stWehen(R,12,11,12.4)}

/* ---------- 5. Eispiste mit Skiflugzeug ---------- */
/* Skiflugzeug mit zwei Propellern (rot-weiß, Kufen; schaut nach +x) */
function stFlieger(par){const g=grp(0,0,0,par);
  const f=cyl(.85,7,ST_RO,0,1.7,0,g,true);f.rotation.z=Math.PI/2;sph(.85,ST_RO,3.5,1.7,0,g,1.2,1,1);const hk=cone(.85,2.6,ST_RO,-4.8,1.9,0,g);hk.rotation.z=Math.PI/2;
  box(6.6,.25,1.74,0xf6f6f6,0,1.55,0,g);box(1.2,1.8,.12,ST_RO,-5.6,3,0,g);box(1,.1,3.4,0xf6f6f6,-5.6,2.25,0,g);
  [-1,1].forEach(s=>{for(let i=0;i<5;i++)box(.45,.35,.06,ST_FE,-2+i*.9,1.95,s*.86,g);const w=box(.6,.4,.06,ST_FE,3.5,2.05,s*.72,g);w.rotation.y=s*.5});box(.8,1.2,.06,0xb8bcc2,-2.8,1.5,.87,g);
  box(1.2,.2,.6,ST_RO,.8,2.6,0,g);box(1.6,.15,13,0xf6f6f6,.8,2.75,0,g,true);[-1,1].forEach(s=>{box(1.62,.17,1,ST_RO,.8,2.75,s*6,g);const st=box(.08,1.6,.08,0x6a6e76,.8,2.05,s*1.6,g);st.rotation.x=s*.75});
  [-1,1].forEach(s=>{const n=cyl(.35,1.8,0xf6f6f6,1.5,2.5,s*2.4,g);n.rotation.z=Math.PI/2;const sp=cone(.22,.4,0x2a2a2e,2.6,2.5,s*2.4,g);sp.rotation.z=-Math.PI/2;
    const pr=grp(2.5,2.5,s*2.4,g);box(.06,2.2,.18,0x2a2a2e,0,0,0,pr);box(.06,.18,2.2,0x2a2a2e,0,0,0,pr);bewegt(pr,t=>{pr.rotation.x=t*9+s})});
  [-1,1].forEach(s=>{const b=box(.12,1.2,.12,0x2a2a2e,.6,.75,s*.95,g);b.rotation.x=s*.35;box(2,.1,.4,0xd8d8d8,.6,.17,s*1.15,g);const sp=box(.5,.1,.4,0xd8d8d8,1.75,.3,s*1.15,g);sp.rotation.z=.5});
  box(.1,1,.1,0x2a2a2e,3,.75,0,g);box(1.2,.1,.35,0xd8d8d8,3,.17,0,g);box(.1,1.3,.1,0x2a2a2e,-5.2,.85,0,g);box(.8,.1,.3,0xd8d8d8,-5.2,.17,0,g);return g}
/* Hubschrauber (rot mit gelbem Streifen, schaut nach +x), Haupt- und Heckrotor drehen sich */
function stHeli(par){const h=grp(0,0,0,par);sph(1,ST_RO,0,1.5,0,h,1.5,1,1);sph(.8,0x9ac8e0,.8,1.7,0,h,.95,.75,.9);box(2.2,.2,2.02,0xf2c030,-.2,1.3,0,h);
  const bm=cyl(.18,3.2,ST_RO,-2.6,1.7,0,h);bm.rotation.z=Math.PI/2;box(.6,.9,.08,ST_RO,-4.1,2.1,0,h);box(.5,.06,1,ST_RO,-3.9,1.75,0,h);
  [-1,1].forEach(s=>{box(3,.08,.12,0x2a2a2e,0,.06,s*.8,h);[-.7,.7].forEach(x=>box(.08,.6,.08,0x2a2a2e,x,.38,s*.75,h))});cyl(.1,.5,0x2a2a2e,0,2.6,0,h);
  const ro=grp(0,2.85,0,h);box(6.4,.05,.25,0x2a2a2e,0,0,0,ro);box(.25,.05,6.4,0x2a2a2e,0,0,0,ro);sph(.18,0x6a6e76,0,.05,0,ro);bewegt(ro,t=>{ro.rotation.y=t*4});
  const hr=grp(-4.1,2,.12,h);box(.06,.9,.08,0x2a2a2e,0,0,0,hr);bewegt(hr,t=>{hr.rotation.z=t*7});return h}
/* Tankschlitten (Schneemobil mit Tank-Anhänger) fährt vorwärts eine Runde zum Flugzeug und zurück */
function stTankzug(g,cx,cz,rx,rz,v){const sm=stSkidoo(g,0,0,0,0xf2c030);const an=grp(0,0,0,g);[-1,1].forEach(s=>box(2,.06,.14,0x2a2a2e,0,.06,s*.4,an));box(2,.12,1,0x6a6e76,0,.3,0,an);const tk=cyl(.45,1.7,ST_RO,0,.82,0,an);tk.rotation.z=Math.PI/2;sph(.45,ST_RO,.85,.82,0,an,.3,1,1);sph(.45,ST_RO,-.85,.82,0,an,.3,1,1);box(.9,.06,.06,0x2a2a2e,1.45,.3,0,an);
  const setz=(o,a)=>{o.position.set(cx+rx*Math.cos(a),0,cz+rz*Math.sin(a));o.rotation.y=Math.atan2(-rz*Math.cos(a),-rx*Math.sin(a))};
  bewegt(sm,t=>setz(sm,t*v));bewegt(an,t=>setz(an,t*v-.8))}
function ortSkipiste(){const R=rahmen('Eispiste mit Skiflugzeug'),g=R.g;
  R.sch(0,0,16.5,0xeef3f7,.08);box(19,.04,5,0xfafcfd,-3.5,.1,-6.5,g);for(let i=0;i<5;i++)box(1.6,.02,.2,0x9ac8e0,-11+i*3.4,.13,-6.5,g);
  /* hohe, bunte Fähnchen in zwei Reihen an der Piste */
  const FF=[0xf27a20,0xd8302a,0xf2c030,0x2a6fd0];[-12,-9,-6,0,3,6].forEach((x,i)=>[-9.8,-3.2].forEach((z,j)=>{cyl(.04,2.2,0x2a2a2e,x,1.1,z,g);box(.05,.5,.8,FF[(i+j)%4],x,1.9,z+.4,g);R.k(x,z,.12)}));
  /* großes Skiflugzeug auf der Piste, Propeller drehen sich */
  const fl=stFlieger(g);fl.scale.setScalar(1.45);fl.position.set(-5,-.05,-6.5);[-11.3,-6.1,-.9].forEach(x=>R.kasten(x,-6.5,5.2,2.6));
  [-14.4,-11.3,-8.2,-4.8,-1.7,1.4].forEach(z=>R.kasten(-3.84,z,2.4,3.1));R.k(-2.2,-10,1.6);R.k(-2.2,-3,1.6);
  /* Hubschrauber-Landeplatz */
  R.sch(10,-7,3,0x8a9098,.14);R.sch(10,-7,2.4,0xf2c030,.16);R.sch(10,-7,2.1,0x8a9098,.18);
  const he=stHeli(g);he.position.set(10,.18,-7);he.rotation.y=Math.PI*.8;R.k(10,-7,2);R.k(...[10+Math.cos(Math.PI*.8)*-2.6,-7+Math.sin(Math.PI*.8)*2.6],.6);
  /* Tankschlitten fährt eine Runde vor der Piste */
  stTankzug(g,6,.3,3.6,2,.4);
  /* Tower-Hütte mit Glaskanzel und Antenne */
  const tw=grp(12.5,0,4,g);tw.rotation.y=-.5;box(3,2.6,3,0xf27a20,0,1.3,0,tw,true);box(1,2,.08,ST_DG,-.6,1,1.52,tw);box(.9,.7,.08,ST_FE,.7,1.6,1.52,tw);box(2.4,1.3,2.4,0x9ac8e0,0,3.25,0,tw);[-1,1].forEach(a=>[-1,1].forEach(b=>box(.1,1.3,.1,0xf6f6f6,a*1.15,3.25,b*1.15,tw)));
  box(2.8,.2,2.8,0xf6f6f6,0,4,0,tw);cyl(.05,2.4,0xd8d8d8,.9,5.3,-.9,tw);R.kasten(12.5,4,3.2,3.2,-.5);
  /* Windsack zeigt den Wind */
  const ws=grp(-12,0,4,g);cyl(.06,4,0x9aa0a8,0,2,0,ws,true);const sack=grp(0,3.9,0,ws);[0,1,2,3].forEach(i=>{const c=cyl(.3-i*.04,.5,i%2?0xf6f6f6:0xf27a20,.3+i*.48,0,0,sack);c.rotation.z=Math.PI/2});bewegt(sack,t=>{sack.rotation.y=Math.sin(t*.6)*.5;sack.rotation.z=-.12+Math.sin(t*2.1)*.06});R.k(-12,4,.2);
  /* Treibstoff-Schlitten, Fässer */
  schlitten(4,-12,0,g,0xf2c030);R.k(4,-12,1.4);fass(6.6,-12.2,ST_RO,g);R.k(6.6,-12.2,.45);fass(7.4,-11.4,ST_RO,g);R.k(7.4,-11.4,.45);
  /* Fracht- und Gepäckstapel auf der Palette, weitere Kisten */
  box(2.6,.15,1.8,0x8a6a3a,-8.5,.08,-2.4,g);[[-.65,-.4,0,0x2a6fd0],[.65,-.4,0,0x8a6a3a],[-.65,.45,0,0xf2c030],[.65,.45,0,0x2a6fd0],[0,0,1,0x8a6a3a]].forEach(q=>polarkiste(-8.5+q[0],-2.4+q[1],0,q[3],g).position.y=.15+q[2]*.8);R.kasten(-8.5,-2.4,2.8,2);
  [[-6.4,-2.2,0xd8302a],[-6.1,-1.4,0x2a9a6a],[-6.8,-1.2,0x8a4ad0],[-6.4,-1.8,0xf27a20]].forEach((q,i)=>R.i('box',q[0],.3+(i===3?.5:0),q[1],.8,.5,.5,q[2],i*.7));R.k(-6.4,-1.7,.8);
  [[-9.2,-.2,0x2a6fd0],[-10.6,.6,0x8a6a3a],[-9.4,1.4,0xf2c030]].forEach(q=>{polarkiste(q[0],q[1],nr(),q[2],g);R.k(q[0],q[1],.8)});polarkiste(-10.6,.6,.4,0x2a6fd0,g).position.y=.8;
  /* Pilotin, Einweiser mit Kellen, Forschende mit Gepäck, ein Kind winkt */
  rfig(R,2.6,-3.6,Math.PI*1.3,polarO(3,{s:1.3,j:0x2a3a5a}));const ew=rfig(R,4.6,-6.5,-Math.PI/2,polarO(1,{s:1.3,j:0xf27a20}));armSchwung(ew,'ar',1.6,.8,2.2);armSchwung(ew,'al',1.6,.8,2.2,Math.PI);
  const tr=rfig(R,-7.6,2.4,Math.PI*1.1,polarO(5,{s:1.3,ruck:0x2a4a6a}));armSchwung(tr,'ar',.8,.3,1.5);const k1=rfig(R,5.6,4.4,Math.PI*.9,polarO(6,{s:1.05}));armSchwung(k1,'ar',2.6,.4,3);
  stWehen(R,16,15,16.4)}

/* ---------- 6. Gewächshaus der Station ---------- */
function ortStGewaechshaus(){const R=rahmen('Gewächshaus der Station'),g=R.g;
  R.sch(0,0,10.5,0xeef3f7,.08);
  /* beheizter Container mit großem Fenster; drinnen Pflanzenregale unter rosa Pflanzenlampen */
  const gh=grp(0,0,-5,g);[-1.3,1.3].forEach(z=>box(8,.15,.3,ST_DG,0,.15,z,gh));box(8,.2,3.2,ST_GR,0,.32,0,gh);
  box(8,2.8,.15,ST_W,0,1.82,-1.525,gh,true);[-1,1].forEach(s=>box(.15,2.8,3.2,ST_W,s*3.925,1.82,0,gh,true));box(8.3,.2,3.4,ST_W,0,3.32,0,gh);box(8.32,.1,3.42,0x2a9a5a,0,3.18,0,gh);
  box(8,.7,.15,ST_W,0,.77,1.525,gh);box(8,.5,.15,ST_W,0,2.97,1.525,gh);[-1.3,1.3].forEach(x=>box(.15,1.6,.15,ST_W,x,1.92,1.525,gh));glas(7.7,1.6,.04,0,1.92,1.55,gh);
  [[-1,.75],[-1,1.55]].forEach(q=>{box(7.2,.06,.7,0xd8d8d8,0,q[1],q[0],gh);box(7.2,.05,.12,0xe070d0,0,q[1]+.62,q[0],gh)});box(7.2,.05,.15,0xe070d0,0,2.6,.9,gh);
  [[-1,.75],[-1,1.55]].forEach((q,j)=>{for(let i=0;i<12;i++){const lx=-3.3+i*.6;R.i('sph',lx,q[1]+.17,-5+q[0],.22,.2,.22,(i+j)%2?0x4caf50:0x6fcf5a);if((i+j)%4===0)R.i('sph',lx+.12,q[1]+.25,-5+q[0]+.15,.07,.07,.07,0xe0302a)}});
  const tr=tischL(gh,0,.9,6,.5,0xd8d8d8);tr.position.y=.42;for(let i=0;i<9;i++)R.i('sph',-3.2+i*.8,1.6,-4.1,.25,.22,.25,i%3?0x5abf4a:0x3a9a3a);
  box(.08,2,1,0x6a6e76,4.02,1.42,0,gh);box(.6,.25,1.2,ST_GR,4.3,.15,0,gh);
  R.kasten(0,-5,8.4,3.6);
  /* Technikbox mit drehendem Lüfter, Wassertank, Solarmodule */
  const tb=grp(-6,0,-4.6,g);box(1.6,2.2,2,0x9aa0a8,0,1.1,0,tb,true);const ring=new THREE.Mesh(new THREE.TorusGeometry(.5,.06,5,14),mat(0x2a2a2e));ring.position.set(0,1.3,1.03);tb.add(ring);
  const lu=grp(0,1.3,1.04,tb);[0,1,2].forEach(i=>{const b=box(.9,.12,.03,0x2a2a2e,0,0,0,lu);b.rotation.z=i*1.047});bewegt(lu,t=>{lu.rotation.z=t*5});R.kasten(-6,-4.6,1.8,2.2);
  cyl(.7,1.8,0x2a6fd0,-6.4,.9,-1.4,g,true);cyl(.05,1.2,0x6a6e76,-5.6,1.6,-1.6,g);R.k(-6.4,-1.4,.8);
  const so=grp(6.4,0,-1.6,g);[-1,1].forEach(s=>box(.1,1.2,.1,0x6a6e76,s*1.2,.6,0,so));const pn=box(2.8,.06,1.6,0x1e3a6a,0,1.3,0,so);pn.rotation.x=-.5;R.kasten(6.4,-1.6,2.8,1.2);
  /* Erntetisch mit Salat und Tomaten */
  const et=tischL(g,-5.2,1.6,2.2,1,0x8a6a3a);for(let i=0;i<4;i++)sph(.22,0x5abf4a,-.75+i*.5,1.2,-.15,et,1,.8,1);for(let i=0;i<3;i++)sph(.13,0xe0302a,-.5+i*.5,1.15,.25,et);R.kasten(-5.2,1.6,2.4,1.2);
  /* Gärtnerin drinnen, Forscher und Kinder draußen */
  const ga=rfig(R,.8,-5.2,0,polarO(4,{s:1.05,j:0x2a9a5a,y:.42}));armSchwung(ga,'ar',1,.3,1.6);
  rfig(R,-4.8,3,Math.PI*.9,polarO(0,{s:1.3}));const k1=rfig(R,-1.8,-1.6,Math.PI,polarO(3,{s:1.05}));armSchwung(k1,'al',1.6,.35,2.4);rfig(R,3.4,-.6,Math.PI*1.15,polarO(6,{s:1.05}));
  stWehen(R,12,9.3,10.4)}

/* ---------- 7. Umweltschutz- und Müllstation ---------- */
function ortMuellstation(){const R=rahmen('Umweltschutz- und Müllstation'),g=R.g;
  R.sch(0,0,10.5,0xe4eaf0,.08);box(13,.05,4.4,0xb8bcc2,0,.11,-5.4,g);
  /* fünf Container in Farben zum Trennen */
  [0xf2c030,0x2a6fd0,0x2a9a5a,0x8a5a3a,0x6a6e76].forEach((c,i)=>{const x=-4.4+i*2.2,k=grp(x,0,-6.5,g);box(1.9,1.4,1.4,c,0,.85,0,k,true);const d=box(2,.12,1.5,dk(c,.8),0,1.6,i===2?-.35:0,k);if(i===2){d.rotation.x=-1.1;d.position.y=2}
    [-.6,.6].forEach(q=>cyl(.12,.08,0x2a2a2e,q,.12,.55,k).rotation.x=Math.PI/2);sph(.22,0xf6f6f6,0,.95,.71,k,1,1,.1);R.kasten(x,-6.5,2,1.5)});
  /* Ballenpresse: die Platte drückt den Müll zusammen */
  const bp=grp(-7.2,0,-2.4,g);bp.rotation.y=.5;box(1.8,.4,1.6,0x6a6e76,0,.2,0,bp);[-1,1].forEach(s=>box(.2,3,1.6,0x2a6fd0,s*.8,1.6,0,bp,true));box(1.8,.4,1.6,0x2a6fd0,0,3.2,0,bp);box(1.4,.25,.06,0xf2c030,0,2.6,.82,bp);
  box(1.4,.7,1.2,0x9a8a6a,0,.75,0,bp);const pp=box(1.4,.15,1.2,0x9aa0a8,0,2,0,bp);cyl(.1,1,0x6a6e76,0,2.6,0,bp);bewegt(pp,t=>{pp.position.y=1.3+Math.abs(Math.cos(t*.6))*1.3});R.kasten(-7.2,-2.4,2,1.8,.5);
  [[-7.4,1.2,0,0x6a9ad0],[-8.4,.6,0,0xd8c890],[-7.9,.9,1,0x8ab06a]].forEach(q=>{box(.9,.9,.9,q[3],q[0],.45+q[2]*.9,q[1],g,true);box(.92,.06,.92,0x2a2a2e,q[0],.45+q[2]*.9,q[1],g)});R.kasten(-7.9,.9,2,1.6);
  /* großer Container und Kisten für den Abtransport mit dem Schiff */
  const sc=grp(7,0,-2.2,g);box(2.5,2.5,5,0x2a9a6a,0,1.3,0,sc,true);for(let i=0;i<7;i++)box(2.52,2.3,.06,0x1e7a52,0,1.3,-2.1+i*.7,sc);box(.06,2.2,2.2,0x1e7a52,-1.27,1.2,1.1,sc);R.kasten(7,-2.2,2.7,5.2);
  [[4.6,1,0x8a6a3a],[4.7,2.4,0x2a6fd0],[6.4,1.6,0x8a6a3a]].forEach(q=>{polarkiste(q[0],q[1],.1,q[2],g);R.k(q[0],q[1],.8)});polarkiste(4.6,1,.1,0x8a6a3a,g).position.y=.8;
  /* Gabelstapler hebt eine Kiste */
  const gs=grp(2.6,0,-2.4,g);box(2,.8,1.3,0xf2c030,-.2,.75,0,gs,true);box(.8,.5,1.2,ST_DG,-1.1,1.3,0,gs);[-1,1].forEach(s=>{[-.8,.5].forEach(x=>{const r=cyl(.32,.25,0x2a2a2e,x,.32,s*.62,gs);r.rotation.x=Math.PI/2})});
  [-1,1].forEach(a=>[-1,1].forEach(b=>box(.08,1.5,.08,0x2a2a2e,-.5+a*.55,1.9,b*.55,gs)));box(1.3,.08,1.3,0x2a2a2e,-.5,2.65,0,gs);box(.6,.9,.08,0x9ac8e0,.3,1.6,0,gs);box(.15,3,.15,0x6a6e76,1,1.5,-.4,gs);box(.15,3,.15,0x6a6e76,1,1.5,.4,gs);
  const ga=grp(1.1,0,0,gs);[-.3,.3].forEach(z=>box(1,.08,.18,0x6a6e76,.5,.1,z,ga));box(.08,.8,1,0x6a6e76,0,.45,0,ga);polarkiste(.8,0,0,0x8a6a3a,ga).position.y=.14;
  bewegt(ga,t=>{ga.position.y=.15+Math.max(0,Math.sin(t*.5))*1.4});R.kasten(3.1,-2.4,4.2,1.5);
  /* Menschen sortieren den Müll, ein Kind bringt einen Sack */
  [[-3.9,-4.6,2],[-1.4,-4.7,5],[.9,-4.6,1]].forEach((q,i)=>{const m=rfig(R,q[0],q[1],Math.PI,polarO(q[2],{s:i===1?1.05:1.3}));armSchwung(m,i%2?'al':'ar',1.2,.5,1.8,i)});
  const k1=rfig(R,-4.4,1.8,Math.PI*.8,polarO(7,{s:1.05}));sph(.4,0x3a6a3a,-.6,1.2,.3,k1.g,1,1.2,1);
  [[-5.6,-.8],[-6,-.1]].forEach(q=>R.i('sph',q[0],.35,q[1],.45,.4,.45,0x3a6a3a));
  stWehen(R,12,9.4,10.4)}

/* ---------- 8. Polarschule ---------- */
/* kleiner Globus auf einem Tischchen, dreht sich */
function stGlobus(par,x,z){const g=grp(x,0,z,par);cyl(.5,.08,0x8a6a3a,0,.9,0,g);[-1,1].forEach(a=>[-1,1].forEach(b=>box(.08,.88,.08,0x6a4a2a,a*.3,.44,b*.3,g)));cyl(.18,.12,0xc8a030,0,1,0,g);cyl(.04,.4,0xc8a030,0,1.2,0,g);
  const k=grp(0,1.5,0,g);k.rotation.z=.41;const in2=grp(0,0,0,k);sph(.4,0x2a6fd0,0,0,0,in2);sph(.18,0xf6f6f6,0,.34,0,in2,1,.4,1);sph(.2,0xf6f6f6,0,-.33,0,in2,1,.38,1);[[.6,.3,.5],[-.5,.2,.6],[.3,-.3,-.8],[-.7,-.1,-.5]].forEach(q=>{const l=Math.hypot(q[0],q[1],q[2]);sph(.15,0x4caf6a,q[0]/l*.35,q[1]/l*.35,q[2]/l*.35,in2,1,.6,1)});
  bewegt(in2,t=>{in2.rotation.y=t*.4});return g}
function ortPolarschule(){const R=rahmen('Polarschule'),g=R.g;
  R.sch(0,0,10.5,0xeef3f7,.08);
  /* Schule aus zwei bunten Containern mit großen Fenstern und Kinderbildern */
  const s=grp(1.5,0,-6,g);[-1,1].forEach(q=>box(8.2,.2,.3,ST_DG,0,.1,q*1.2,s));box(4,2.8,3,0xf2c030,-2,1.6,0,s,true);box(4,2.8,3,0x2a6fd0,2,1.6,0,s,true);box(8.4,.2,3.4,0xf6f6f6,0,3.1,0,s);
  [-3,-1].forEach(x=>{box(1.4,1,.06,ST_FE,x,1.9,1.52,s);box(1.6,.1,.15,0xf6f6f6,x,1.35,1.56,s);[0xd8302a,0x2a9a5a,0xf27a20].forEach((c,i)=>box(.25,.25,.02,c,x-.4+i*.4,2.05-(i%2)*.25,1.56,s))});
  box(1.4,1,.06,ST_FE,3,1.9,1.52,s);box(1,2.1,.08,0xf6f6f6,1.1,1.25,1.53,s);sph(.06,0x2a2a2e,1.45,1.25,1.6,s);box(1.6,.2,1,ST_GR,1.1,.1,2,s);
  cyl(.15,1,0x9aa0a8,3,3.7,-.8,s);R.kasten(1.5,-6,8.6,3.4);R.k(2.6,-4.1,.6);
  /* große Tafel draußen, nur Bilder (Erde, Sonne, Pinguin, Schneeflocke), keine Schrift */
  const tf=grp(-5.2,0,-2.2,g);tf.rotation.y=.2;[-1.6,1.6].forEach(x=>cyl(.08,2.9,0x6a4a2a,x,1.45,0,tf));box(3.2,1.8,.1,0x2a5a3a,0,2,0,tf,true);box(3.3,.08,.25,0x6a4a2a,0,1.08,.08,tf);
  const er=new THREE.Mesh(new THREE.TorusGeometry(.38,.03,4,16),mat(0xf6f6f6));er.position.set(-.9,2.2,.06);tf.add(er);sph(.2,0xf2d040,.1,2.5,.06,tf,1,1,.15);
  sph(.17,0x1e2228,.9,1.85,.06,tf,1,1.5,.2);sph(.11,0xf6f6f6,.92,1.82,.08,tf,.8,1.2,.2);sph(.1,0x1e2228,.9,2.17,.06,tf,1,1,.2);
  [0,1,2].forEach(i=>{const l=box(.5,.03,.02,0xf6f6f6,.2,1.6,.06,tf);l.rotation.z=i*1.047});R.kasten(-5.2,-2.2,3.5,.6,.2);
  /* Bänke vor der Tafel mit Kindern */
  [.2,1.9].forEach(z=>{const b=grp(-5.2,0,z,g);b.rotation.y=.2;box(3,.08,.5,0x8a6a3a,0,.4,0,b);[-1.3,1.3].forEach(x=>box(.1,.36,.4,ST_DG,x,.18,0,b));R.kasten(-5.2,z,3.1,.6,.2)});
  const sk=[[-5.9,.3,1],[-4.5,.0,3],[-5.4,2,5],[-4.1,1.8,6]].map(q=>rfig(R,q[0],q[1],Math.PI+.2,polarO(q[2],{s:1.05,sitzt:1,y:.33})));armSchwung(sk[1],'ar',2.8,.2,2);
  /* Lehrerin an der Tafel zeigt auf die Bilder */
  const le=rfig(R,-2.9,-1.6,-Math.PI*.35,polarO(2,{s:1.3}));armSchwung(le,'al',1.5,.3,1.2);
  /* Globus, Schneemann, Schlitten */
  stGlobus(g,4.2,-1.4);R.k(4.2,-1.4,.6);rfig(R,5.2,-.6,-Math.PI*.6,polarO(4,{s:1.05}));
  stSchneemann(g,6.4,2,.85);R.k(6.4,2,.8);const k2=rfig(R,7.6,2.8,-Math.PI*.6,polarO(0,{s:1.05}));armSchwung(k2,'ar',1.4,.5,2.4);
  schlitten(-7.6,-5.2,.4,g,ST_RO);R.k(-7.6,-5.2,1.4);fahne(7.8,-4,0x2a6fd0,g);R.k(7.8,-4,.2);
  stWehen(R,12,9.3,10.4)}

function etappeStation(){ortStation();ortEisbohr();ortSternwarte();ortPistenbully();ortSkipiste();ortStGewaechshaus();ortMuellstation();ortPolarschule()}
/* ==================== Etappe 4: Landschaft (grüne Tundra im Süden, Eis im Norden), Kleinteile, Rand ==================== */
const SGX0=-190,SGZ0=-258,SGW=191,SGH=206,SG=new Uint8Array(SGW*SGH);
function sgMark(x,z,r){const i0=Math.max(0,Math.floor((x-r-SGX0)/2)),i1=Math.min(SGW-1,Math.ceil((x+r-SGX0)/2)),j0=Math.max(0,Math.floor((z-r-SGZ0)/2)),j1=Math.min(SGH-1,Math.ceil((z+r-SGZ0)/2));for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const cx=i*2+SGX0,cz=j*2+SGZ0;if((cx-x)*(cx-x)+(cz-z)*(cz-z)<=r*r)SG[j*SGW+i]=1}}
function sgFrei(x,z){const i=Math.round((x-SGX0)/2),j=Math.round((z-SGZ0)/2);return i>=0&&i<SGW&&j>=0&&j<SGH&&!SG[j*SGW+i]}
const TH={};function thFrei(x,z,d){const i=Math.floor(x/8),j=Math.floor(z/8);for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++){const l=TH[(i+a)+'|'+(j+c)];if(l)for(let k=0;k<l.length;k++){const q=l[k];if((q[0]-x)*(q[0]-x)+(q[1]-z)*(q[1]-z)<d*d)return false}}return true}
function thSet(x,z){const k=Math.floor(x/8)+'|'+Math.floor(z/8);(TH[k]=TH[k]||[]).push([x,z])}
function sgFrei2(x,z){return EXTRAZONEN.every(e=>Math.hypot(x-e.x,z-e.z)>e.r+2)}
/* Mitte des Polarmeers bei x; südlich davon ist Arktis (grün), nördlich Antarktis (Eis) */
const MEERZ=(function(){const s=WL[0].s;return x=>{for(let i=1;i<s.length;i++){if(s[i][0]>=x){const a=s[i-1],b=s[i],f=(x-a[0])/((b[0]-a[0])||1);return a[1]+(b[1]-a[1])*f}}return s[s.length-1][1]}})();
function suedlich(x,z){return z>MEERZ(x)}
/* Landschafts-Gebiet an einer Stelle: H Hafen, T Tundra, K Küste (grün, südlich des Meers), A Antarktis-Küste, S Station (Eis, nördlich) */
function landArt(x,z){const g=gebAn(x,z);if(suedlich(x,z))return g==='Hafen'?'H':g==='Tundra'?'T':'K';return g==='Station'?'S':'A'}
/* Pflanzen und Kleinteile der Tundra */
function zwergweide(x,z,s){s=s||1;for(let i=0;i<4;i++){const a=i*1.7+x,q=i?.7*s:0;inst('sph',x+Math.cos(a)*q,.32*s,z+Math.sin(a)*q,.6*s,.34*s,.55*s,[0x6a8a3a,0x7a9a44,0x5a7a34][i%3])}if(nr()<.6)for(let i=0;i<3;i++)inst('blm',x+(nr()-.5)*1.2*s,.6*s,z+(nr()-.5)*1.2*s,.08,.14,.08,0xe8e0b0)}
function wollgras(x,z){const h=.5+nr()*.3;inst('con',x,h/2,z,.04,h,.04,0x7a9a4a);inst('blm',x,h+.08,z,.13,.15,.13,0xfafaf6)}
function steinbrech(x,z){inst('sph',x,.08,z,.38,.12,.34,0x5a7a3a,x);for(let i=0;i<4;i++)inst('blm',x+(nr()-.5)*.5,.17,z+(nr()-.5)*.5,.09,.06,.09,0xb05ac8)}
function mohn(x,z){const h=.35+nr()*.2;inst('cyl',x,h/2,z,.025,h,.025,0x5a8a3a);inst('blm',x,h+.04,z,.13,.08,.13,0xf6d838)}
function moosFl(x,z,s){s=s||1;inst('blm',x,.04,z,.7*s,.1,.6*s,[0x6a8a3a,0x9aa848,0xa86a3a,0xc8c8a0][Math.floor(nr()*4)],x*3)}
function tgras(x,z,h){h=h||.5;inst('con',x,h/2,z,.08,h,.08,0x7a9a48)}
/* Eis und Schnee */
function schneewehe(x,z,s,rot){s=s||1;inst('sphT',x,-.1,z,2.4*s,.7*s,1.3*s,0xf4f8fb,rot||0)}
function eisbrocken(x,z,s){s=s||1;inst('box',x,.35*s,z,.9*s,.7*s,.8*s,EISBLAU,nr()*3);if(nr()<.6)inst('box',x+.7*s,.22*s,z+.4*s,.5*s,.45*s,.55*s,0xdcecf6,nr()*3)}
function nunatak(x,z,s){s=s||1;const g=felsen(x,z,1.9*s);g.material=mat(0x5a5650);inst('sph',x,1.55*s,z,1.5*s,.4*s,1.3*s,0xf4f8fb);inst('sph',x+1.6*s,.45*s,z+.6*s,.9*s,.5*s,.8*s,0x6a6660)}
/* Eisscholle auf dem Wasser (flach, weiß, bläulicher Rand) */
function scholleI(x,z,r,rot){inst('cyl',x,.12,z,r,.22,r*.78,0xf2f8fc,rot||0);inst('cyl',x,.06,z,r*1.05,.12,r*.82,0x9ccaee,rot||0)}
/* Eisberg im Meer: mehrere Blöcke, unten breiter, bläulich */
function eisberg(x,z,s){s=s||1;const H=[[0,0,3.2,4.6,2.8],[1.6,.6,2,3.2,1.8],[-1.4,-.4,1.8,2.4,2],[.4,-1,1.4,5.6,1.2]];H.forEach((h,i)=>{inst('box',x+h[0]*s,h[3]*s/2,z+h[1]*s,h[2]*s,h[3]*s,h[4]*s,i%2?0xe8f4fc:0xd4eaf8,i*.7+x)});inst('con',x+.4*s,5.6*s+.9*s,z-s,.9*s,1.8*s,.7*s,0xf2f8fc)}
function fuellen(){
  let ns=6122027;const nr=()=>{ns=(ns*16807)%2147483647;return(ns-1)/2147483646};
  const belegt=[],zaehl={},ORTE2=EXTRAZONEN.concat([{x:0,z:132,r:22},{x:0,z:TORZ,r:12}]);
  const platz=(x,z,r)=>z>TORZ+5+r*.5&&z<GRENZE.z1-3-r*.5&&x>GRENZE.x0+4+r&&x<GRENZE.x1-4-r&&wegAbstand(x,z)>r+.8&&!imSee(x,z,r+1.5)&&!ORTE2.some(e=>Math.hypot(e.x-x,e.z-z)<e.r+r*.8)&&!belegt.some(b=>Math.hypot(b[0]-x,b[1]-z)<b[2]+r*.9)&&
    !colliders.some(c=>Math.hypot(c.x-x,c.z-z)<c.r+r*.75)&&!sperrKaesten.some(k=>Math.hypot(k.x-x,k.z-z)<Math.hypot(k.hb,k.ht)+r*.8)&&!sperrLinien.some(q=>{const vx=q.x2-q.x1,vz=q.z2-q.z1,l=vx*vx+vz*vz||1;let t=((x-q.x1)*vx+(z-q.z1)*vz)/l;t=t<0?0:t>1?1:t;return Math.hypot(x-q.x1-vx*t,z-q.z1-vz*t)<r*.8});
  const streu=(x,z,r,n,fn)=>{for(let i=0;i<n;i++){const a=nr()*6.283,q=Math.sqrt(nr())*r;fn(x+Math.cos(a)*q,z+Math.sin(a)*q,i)}};
  const steh=(fn,x,z,rot,sk,r,arg)=>{const t=fn(scene,arg);t.position.set(x,0,z);t.rotation.y=rot;t.scale.setScalar(sk);lebendig.push({o:t,ph:nr()*6});kreis(x,z,r);return t};
  const GRUEN='HTK',EIS='AS';
  const T=[
   /* Name, Radius, Mindestabstand gleicher Art, Gebiete (H Hafen, T Tundra, K Küste, A Antarktis-Küste, S Station), Bauplan */
   ['tuempel',6,80,'TK',(x,z)=>{teichBau(x,z,3.6,WASSER);streu(x,z,5.4,22,(a,b)=>{if(Math.hypot(a-x,b-z)>4.3)wollgras(a,b)});streu(x,z,5.6,8,(a,b)=>{if(Math.hypot(a-x,b-z)>4.4)steinbrech(a,b)})}],
   ['haeuschen',6.4,46,'HK',(x,z,k)=>{const r=zumWeg(x,z),C=[[0xc8302a,0xf6f6f6],[0xf2c030,0xf6f6f6],[0x2a6fd0,0xf6f6f6],[0x2a9a6a,0xf6f6f6],[0x8a4ad0,0xf6f6f6]][k%5],g=grp(x,0,z);g.rotation.y=r;
     box(4.6,2.8,3.6,C[0],0,1.4,0,g,true);giebel(g,4.6,3.6,2.8,0x2a2e36,C[0],.6);box(1,1.9,.08,C[1],0,.95,1.82,g);[-1,1].forEach(s=>{box(.9,.8,.06,0xcfe6f5,s*1.5,1.6,1.82,g);box(1.06,.96,.04,C[1],s*1.5,1.6,1.8,g)});[-2.32,2.32].forEach(q=>box(.1,2.8,3.66,C[1],q,1.4,0,g));
     box(.5,1.2,.5,0x6a6a6a,1.2,3.6,-.6,g);sperrKasten(x,z,5,4,r);const s=Math.sin(r),c=Math.cos(r);for(let i=0;i<5;i++)steinbrech(x+s*2.9+c*(i-2)*.9,z+c*2.9-s*(i-2)*.9)}],
   ['container',4.2,70,'H',(x,z,k)=>{const r=zumWeg(x,z)+Math.PI/2;[[0,0,0],[0,2.6,0],[0,0,2.7]].slice(0,2+k%2).forEach((q,i)=>{const b=box(5.6,2.5,2.5,[0x2a6fd0,0xd8302a,0xf2c030,0x2a9a6a,0xf27a20][(k+i)%5],x+Math.sin(r)*q[2],1.25+q[1],z+Math.cos(r)*q[2],scene,true);b.rotation.y=r});sperrKasten(x+Math.sin(r)*(k%2?1.35:0),z+Math.cos(r)*(k%2?1.35:0),5.9,k%2?5.6:2.8,r)}],
   ['kisten',3,40,'H',(x,z,k)=>{polarkiste(x,z,nr()*3,[0x8a6a3a,0x2a6fd0,0xd8302a][k%3]);polarkiste(x+1.5,z+.4,nr()*3,0x8a6a3a);fass(x-1.2,z+1,0x2a6fd0);fass(x-1.4,z-.4,0xd8302a)}],
   ['zelte',4.4,110,'T',(x,z,k)=>{const r=zumWeg(x,z),g=grp(x,0,z);g.rotation.y=r;[-1,1].forEach(s=>{const w=box(.1,2.2,2.8,[0xf27a20,0xf2c030][k%2],s*.68,.95,0,g,true);w.rotation.z=s*.6});box(.08,.1,2.9,0x6a6a6a,0,1.85,0,g);sperrKasten(x,z,2.6,3,r);fass(x+Math.cos(r)*2.2,z-Math.sin(r)*2.2,0x2a6fd0);feuerstelleK(x-Math.cos(r)*2.6,z+Math.sin(r)*2.6)}],
   ['steinmann',2,85,'TK',(x,z)=>{const g=grp(x,0,z);[[0,.35,0,.7,.45,.6],[0,.85,0,.55,.35,.5],[0,1.25,0,.45,.3,.4],[0,1.62,0,.32,.26,.3]].forEach(q=>sph(1,0x8a867e,q[0],q[1],q[2],g,q[3],q[4],q[5]));kreis(x,z,.6);streu(x,z,1.8,5,(a,b)=>steinbrech(a,b))}],
   ['felsflechten',3.8,30,'HTK',(x,z)=>{fels(x,z,1.5+nr()*.8);fels(x+2.2,z+1,.9);for(let i=0;i<5;i++)inst('blm',x+(nr()-.5)*2,1.1+nr()*.4,z+(nr()-.5)*2,.3,.06,.25,[0xe8962a,0xd8c030,0xc8c8a8][i%3]);streu(x,z,3.4,5,(a,b)=>moosFl(a,b,.8))}],
   ['beeren',3,26,'T',(x,z)=>{streu(x,z,2.6,7,(a,b)=>{inst('sph',a,.25,b,.5,.3,.45,0x3a5a2a);for(let i=0;i<3;i++)inst('blm',a+(nr()-.5)*.6,.42,b+(nr()-.5)*.6,.06,.06,.06,[0x2a2a6a,0xc8302a][i%2])})}],
   ['schneefeld',5,70,'T',(x,z)=>{inst('sph',x,.02,z,4+nr()*1.5,.08,2.6+nr(),0xf2f6f8,nr()*3);inst('sph',x+2,.03,z+1,2,.08,1.4,0xf6f9fb)}],
   ['huegel',8,34,'TK',(x,z)=>{const rx=5+nr()*2.6,h=1.6+nr()*1.4;inst('sphT',x,-.5,z,rx,h,rx*.8,[0x7f9e58,0x8aa660,0x76964e][Math.floor(nr()*3)],nr()*3);kreis(x,z,rx*.82);streu(x,z,rx*.75,12,(a,b,i)=>{const d=Math.hypot((a-x)/rx,(b-z)/(rx*.8));if(d<.9){const y=h*Math.sqrt(Math.max(0,1-d*d))-.5;if(i%3===0)inst('sph',a,y+.1,b,.5,.25,.45,0x8a867e,i);else if(i%3===1)inst('blm',a,y+.05,b,.12,.1,.12,[0xb05ac8,0xf6d838,0xfafaf6][i%3]);else inst('sph',a,y+.05,b,.6,.18,.5,0x6a8a3a,i)}});if(nr()<.5)fels(x+rx*.4,z-rx*.3,1.1)}],
   ['blockfeld',5,40,'HTK',(x,z)=>{for(let i=0;i<5;i++){const a=i*1.3+nr(),q=i?2+nr()*2:0;fels(x+Math.cos(a)*q,z+Math.sin(a)*q,.8+nr()*1.1)}streu(x,z,4.5,10,(a,b,i)=>i%2?moosFl(a,b,.7):steinbrech(a,b))}],
   ['heide',5,22,'TK',(x,z)=>{streu(x,z,4.4,6,(a,b,i)=>inst('blm',a,.03,b,1.6+nr()*1.2,.08,1.2+nr(),[0xa85a3a,0x9a6a3a,0xb8883a,0x7a8a3a][i%4],a));streu(x,z,4,8,(a,b)=>zwergweide(a,b,.7+nr()*.4))}],
   ['weidenhain',5,16,'HTK',(x,z)=>{streu(x,z,4.4,9,(a,b)=>zwergweide(a,b,.9+nr()*.6));streu(x,z,4.6,10,(a,b,i)=>i%3?wollgras(a,b):mohn(a,b))}],
   ['blumen',4,18,'HTK',(x,z,k)=>{streu(x,z,4,26,(a,b,i)=>{const w=(i+k)%5;if(w<2)steinbrech(a,b);else if(w<4)mohn(a,b);else wollgras(a,b)})}],
   ['moos',4.2,16,'HTK',(x,z)=>{streu(x,z,4,10,(a,b)=>moosFl(a,b,.8+nr()*.7));streu(x,z,3.6,5,(a,b)=>tgras(a,b,.4+nr()*.3))}],
   ['treibholz',3.6,60,'K',(x,z)=>{const r=nr()*6;const c=stamm(x,z,4+nr()*1.6,r,.35);if(c&&c.material)c.material=mat(0xc8bca8);stamm(x+1.4,z+1,2.6,r+.5,.25);streu(x,z,3,5,(a,b)=>wollgras(a,b))}],
   ['fischgestell',3.6,90,'K',(x,z)=>{const r=zumWeg(x,z),g=grp(x,0,z);g.rotation.y=r;[-1.6,1.6].forEach(q=>{box(.12,2.2,.12,0x6a5a4a,q,1.1,-.6,g);box(.12,2.2,.12,0x6a5a4a,q,1.1,.6,g)});[-.6,.6].forEach(zz=>{box(3.4,.08,.08,0x6a5a4a,0,2.1,zz,g);for(let i=0;i<7;i++)box(.1,.7,.25,0xd8c8a0,-1.4+i*.47,1.7,zz,g)});sperrKasten(x,z,3.6,1.6,r)}],
   ['boote',3.8,100,'K',(x,z,k)=>{const r=nr()*6;[0,1].forEach(i=>{const g=grp(x+i*1.8,0,z+i*.8);g.rotation.y=r;const b=sph(1,[0xd8302a,0x2a6fd0,0x2a9a6a][(k+i)%3],0,.35,0,g,1.9,.45,.6);b.rotation.x=Math.PI;box(3.6,.1,.08,0xf6f6f6,0,.55,0,g)});sperrKasten(x+.9,z+.4,5,2.6,r)}],
   /* Eis-Seite */
   ['nunatak',6,30,'AS',(x,z)=>{nunatak(x,z,1.2+nr()*1);if(nr()<.7)nunatak(x+3.2,z-1.6,.6+nr()*.4);streu(x,z,5,4,(a,b)=>eisbrocken(a,b,.5+nr()*.4))}],
   ['pinguine',4.6,30,'AS',(x,z,k)=>{const art=k%3,n=3+Math.floor(nr()*4);for(let i=0;i<n;i++){const a=i*1.9+nr(),q=i?1.4+nr()*1.6:0,px=x+Math.cos(a)*q,pz=z+Math.sin(a)*q,ar=i===n-1&&art===0?3:art;if(i===0)steh(pingu,px,pz,nr()*6,1,.45,ar);else{const t=pingu(scene,ar);t.position.set(px,0,pz);t.rotation.y=nr()*6;anStill(t);kreis(px,pz,.45)}}}],
   ['robbe',4,40,'A',(x,z,k)=>{const n=1+k%3;for(let i=0;i<n;i++)steh(robbeM,x+i*2.2,z+(i%2)*1.4,nr()*6,1.1,1.1,(k+i)%4);schneewehe(x-2,z+1.2,.5,0)}],
   ['markierung',2,36,'AS',(x,z,k)=>{for(let i=0;i<3;i++){const g=grp(x+i*1.6,0,z+i*.4);cyl(.04,2.2,0x9a7a4a,0,1.1,0,g);box(.04,.4,.6,[0xf27a20,0xd8302a,0x2a9a6a][(k+i)%3],0,1.95,.3,g)}kreis(x+1.6,z+.4,.2)}],
   ['fassdepot',3.8,70,'S',(x,z)=>{for(let i=0;i<6;i++){fass(x+(i%3)*1-1,z+Math.floor(i/3)*1-.5,[0x2a6fd0,0xd8302a,0xf2c030][i%3])}inst('box',x,.06,z,4,.12,3,0x6a5a4a,0)}],
   ['huetten',4.6,60,'S',(x,z,k)=>{const r=zumWeg(x,z),g=grp(x,0,z);g.rotation.y=r;const f=[0xd8302a,0x2a9a6a,0xf27a20,0x2a6fd0][k%4];[-1,1].forEach(s=>box(4.4,.2,.25,0x5a5a5a,0,.1,s*1,g));box(4,2.4,2.4,f,0,1.5,0,g,true);box(4.1,.2,2.5,0xf6f6f6,0,2.8,0,g);box(.8,1.6,.06,0xf6f6f6,-1,1.2,1.22,g);box(.9,.6,.06,0xcfe6f5,1,1.7,1.22,g);sperrKasten(x,z,4.4,2.8,r)}],
   ['messmast',2.2,70,'S',(x,z)=>{const g=grp(x,0,z);cyl(.06,5,0xd8d8d8,0,2.5,0,g,true);box(.6,.4,.4,0xf6f6f6,0,3.4,0,g);[0,1,2].forEach(i=>box(.9,.04,.04,0x9a9a9a,0,1.6+i*1.2,0,g).rotation.y=i*1.05);const sk=grp(0,5.1,0,g);for(let i=0;i<3;i++){const a=i/3*6.283;sph(.12,0xf2f2f2,Math.cos(a)*.4,0,Math.sin(a)*.4,sk,1,.8,.6)}sk.userData.keep=1;bewegt(sk,t=>{sk.rotation.y=t*3.4});kreis(x,z,.3)}],
   ['schneemobil',3,90,'S',(x,z,k)=>{const r=nr()*6,g=grp(x,0,z);g.rotation.y=r;box(2,.6,.9,[0xd8302a,0xf2c030][k%2],0,.6,0,g,true);box(.8,.5,.7,0x2a2a2a,-.3,1.05,0,g);[-1,1].forEach(s=>box(1.2,.06,.12,0x2a2a2a,.9,.12,s*.4,g));box(1.4,.35,.7,0x2a2a2a,-.6,.25,0,g);box(.3,.4,.08,0xcfe6f5,.55,1.2,0,g);sperrKasten(x,z,2.4,1.2,r)}],
   ['presseis',5.2,28,'AS',(x,z)=>{const r=nr()*3,c=Math.cos(r),s=Math.sin(r);for(let i=0;i<7;i++){const u=(i-3)*1.35,h=.7+nr()*1.6;inst('box',x+c*u,h/2,z-s*u,1.3+nr()*.6,h,.9+nr()*.5,i%2?0xd4eaf8:0xe8f4fc,r+(nr()-.5)*.8);if(nr()<.5)inst('box',x+c*u+s*.6,.3,z-s*u+c*.6,.8,.6,.7,EISBLAU,nr()*3)}sperrKasten(x,z,9.6,1.8,r)}],
   ['eisturm',4.4,46,'A',(x,z,k)=>{const h=4+nr()*3;inst('box',x,h/2,z,2.2,h,1.8,0xd4eaf8,nr()*3);inst('box',x+1.1,h*.35,z+.6,1.4,h*.7,1.3,0xe8f4fc,nr()*3);inst('con',x,h+.9,z,1.1,1.8,1,0xf2f8fc,k);inst('box',x-.9,h*.25,z-.5,1,h*.5,1,EISBLAU,nr()*3);kreis(x,z,2)}],
   ['zeltlager',5.4,55,'AS',(x,z,k)=>{const r=zumWeg(x,z);[[-1.6,0,0xf27a20],[1.6,-.4,0xf2c030],[0,-2.6,0xd8302a]].slice(0,2+k%2).forEach(q=>{const c=Math.cos(r),s=Math.sin(r),xx=x+c*q[0]+s*q[1],zz=z-s*q[0]+c*q[1];inst('sphT',xx,0,zz,1.3,1.15,1.3,q[2],r);inst('box',xx+s*1.1,.45,zz+c*1.1,.6,.8,.1,0x3a3a3a,r);kreis(xx,zz,1.3)});schlitten(x+Math.cos(r)*3.4,z-Math.sin(r)*3.4,r,null,[0xd8302a,0x2a6fd0][k%2]);kreis(x+Math.cos(r)*3.4,z-Math.sin(r)*3.4,1.2);fahne(x-Math.cos(r)*3.2,z+Math.sin(r)*3.2,[0x2a6fd0,0xd8302a][k%2])}],
   ['schlittenzug',4.6,60,'AS',(x,z,k)=>{const r=nr()*6;for(let i=0;i<3;i++){const xx=x+Math.cos(r)*(i-1)*2.3,zz=z-Math.sin(r)*(i-1)*2.3;schlitten(xx,zz,r,null,[0xd8302a,0x2a6fd0,0xf2c030][(k+i)%3]);polarkiste(xx,zz,r,[0x8a6a3a,0x2a6fd0][i%2]).position.y=.35}sperrKasten(x,z,7.4,1.6,r)}],
   ['wehen',5.4,15,'AS',(x,z)=>{const r=nr()*3;schneewehe(x,z,1+nr()*.6,r);if(nr()<.6)schneewehe(x+2.4,z+1.4,.6+nr()*.4,r+.4)}],
   ['eisbrocken',3.8,20,'AS',(x,z)=>{streu(x,z,3,3,(a,b)=>eisbrocken(a,b,.8+nr()*.9));kreis(x,z,1)}],
   ['rast',3.4,90,GRUEN+EIS,(x,z,k)=>{tisch(x,z,0);bankW(x,z+1.7,Math.PI);bankW(x,z-1.7,0);if(suedlich(x,z))mlaterne(x+2.8,z);else fahne(x+2.6,z,[0xf27a20,0x2a6fd0][k%2])}]];
  let k=0;
  for(const[name,r,ab,gb,fn] of T){zaehl[name]=[];const off=nr()*5;for(let z=TORZ+6+off;z<GRENZE.z1;z+=5)for(let x=GRENZE.x0+4+off;x<GRENZE.x1;x+=5){const xx=x+(nr()-.5)*3.6,zz=z+(nr()-.5)*3.6;if(gb.indexOf(landArt(xx,zz))<0||zaehl[name].some(q=>Math.hypot(q[0]-xx,q[1]-zz)<ab)||!platz(xx,zz,r))continue;fn(xx,zz,k++);belegt.push([xx,zz,r]);zaehl[name].push([xx,zz]);sgMark(xx,zz,r)}}
  window.__fuellen=Object.fromEntries(Object.entries(zaehl).map(e=>[e[0],e[1].length]));
  /* Blumen und Gras (Süden) bzw. kleine Schneehügel (Norden) an den Wegrändern */
  NETZ.forEach((q,w)=>{for(let i=3;i<q.s.length-3;i+=4){const a=q.s[i-1],b=q.s[i+1],p=q.s[i],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,sd=(i/4+w)%2?1:-1,x=p[0]-(b[1]-a[1])/l*sd*(q.w/2+1),z=p[1]+(b[0]-a[0])/l*sd*(q.w/2+1);
    if(z<TORZ+4||wegAbstand(x,z)<.4||imSee(x,z,1)||ORTE2.some(e=>Math.hypot(e.x-x,e.z-z)<e.r))continue;if(suedlich(x,z)){for(let j=0;j<3;j++){const a2=x+(nr()-.5)*1.3,b2=z+(nr()-.5)*1.3;if(j===0)tgras(a2,b2,.45);else if((w+j)%3)steinbrech(a2,b2);else mohn(a2,b2)}}else if(i%8===3)inst('sphT',x,-.05,z,.9,.35,.6,0xf4f8fb,i)}});
}
function feuerstelleK(x,z){for(let i=0;i<7;i++){const a=i/7*6.283;inst('sph',x+Math.cos(a)*.6,.12,z+Math.sin(a)*.6,.2,.15,.18,0x7a7670)}kreis(x,z,.7)}
/* ferne Berge: weiße Gletscherberge (Norden, Seiten im Norden) und grüne Tundrahügel mit Schneeresten (Seiten im Süden) */
function bergFern(x,z,s,weiss){inst('sphT',x,-4*s,z,24*s,(weiss?20:11)*s,18*s,weiss?0xeef4f8:0x7a9a58);inst('con',x+4*s,(weiss?18:8)*s,z-2*s,10*s,(weiss?20:9)*s,9*s,weiss?0xf6f9fb:0x8a8678);if(weiss){inst('con',x-8*s,12*s,z+3*s,8*s,15*s,7*s,0xe4eef4);inst('sph',x-3*s,9*s,z+6*s,6*s,3*s,4*s,0x6a6660)}else inst('sph',x+4*s,(8+4.2)*s,z-2*s,3*s,1.2*s,2.6*s,0xf2f6f8)}
function etappe4(){
  /* ---- Sperr-Raster: Wege, Orte, Eingang, Festplatz, Wasser ---- */
  WEGE.forEach(s=>s.forEach(q=>sgMark(q[0],q[1],4.4)));EXTRAZONEN.forEach(e=>sgMark(e.x,e.z,e.r+3));sgMark(0,130,22);sgMark(0,142,16);sgMark(FEST.x,FEST.z,28);sgMark(0,FEST.z-34,30);for(let z=TORZ-30;z<TORZ+12;z+=2)sgMark(0,z,6);
  WL.forEach(q=>q.s.forEach(p=>sgMark(p[0],p[1],q.w/2+4)));[LAG,HAF].forEach(E=>{for(let a=0;a<6.283;a+=.1)for(let q=0;q<1;q+=.15)sgMark(E.x+Math.cos(a)*E.rx*q,E.z+Math.sin(a)*E.rz*q,E.rx*.25+3)});
  /* ---- Ufer: Steine und Eisbrocken; auf dem Wasser treiben Eisschollen, manche mit Robben ---- */
  WL.forEach((q,k)=>{const s=q.s,w=q.w;s.forEach((p,i)=>{if(i%2)return;const a=s[Math.max(0,i-1)],c=s[Math.min(s.length-1,i+1)],tx=c[0]-a[0],tz=c[1]-a[1],l=Math.hypot(tx,tz)||1,nx=-tz/l,nz=tx/l;[-1,1].forEach(sg=>{const x=p[0]+nx*sg*(w/2+1.4),z=p[1]+nz*sg*(w/2+1.4);if(wegAbstand(x,z)<1.5||z>GRENZE.z1-1)return;if(nr()<.5)inst('sph',x,.18,z,.45+nr()*.35,.26,.4,0x8e949a);if(!suedlich(x,z)&&nr()<.35)eisbrocken(x+nx*sg*.8,z+nz*sg*.8,.7);else if(suedlich(x,z)&&nr()<.35)wollgras(x+nx*sg*1,z+nz*sg*1)})});
    if(w<10)return;const brN=b=>WEGE.some(ws=>ws.some(o=>Math.hypot(o[0]-b[0],o[1]-b[1])<w/2+6));
    for(let i=4;i<s.length-4;i+=3){const p=s[i];if(brN(p)||Math.abs(p[0])>200)continue;const sd=nr()-.5,x=p[0]+(nr()-.5)*2,z=p[1]+sd*w*.55;if(nr()<.55)scholleI(x,z,.9+nr()*1.4,nr()*3)}});
  /* große Eisberge im Polarmeer (nicht an Brücken) */
  const BRK=[];WL.forEach(q=>querungen(q.s).forEach(c=>BRK.push(c)));
  [-176,-118,-82,28,72,124,168].forEach((x,i)=>{const z=MEERZ(x)+(i%2?2:-2);if(BRK.some(b=>Math.hypot(b[0]-x,b[1]-z)<16))return;eisberg(x,z,.75+(i%3)*.2)});
  /* Treibende Schollen mit Robben (bewegt) */
  (function(){const s=WL[0].s.filter(p=>p[0]>-185&&p[0]<156);const B=pendel(s,3.2);for(let i=0;i<5;i++){const g=grp(0,0,0);const r=1.3+(i%3)*.4;const e=cyl(r,.3,0xf2f8fc,0,.12,0,g);e.scale.set(r,.3,r*.78);if(i%2){const rb=robbeM(g,i%4);rb.position.y=.25;rb.scale.setScalar(.8)}else{for(let k=0;k<2;k++){const p=pingu(g,1);p.position.set((k-.5)*.8,.25,(k-.5)*.4);p.scale.setScalar(.8)}}g.userData.anim=t=>{g.children.forEach(c=>{if(c.userData.anim)c.userData.anim(t)})};fahren(g,B,.35,i*B.L/5)}})();
  /* ---- Kleinteile an Haupt- und Rundwegen: Bänke, Laternen, Fahnen, Kisten ---- */
  (function(){const nahe=(x,z)=>EXTRAZONEN.some(e=>Math.hypot(x-e.x,z-e.z)<e.r+3)||Math.hypot(x,z-130)<22;let n=0;
    NETZ.slice(0,1+RINGE.length).forEach((q,w)=>{for(let i=8;i<q.s.length-8;i+=(w?17:12)){const a=q.s[i-2],b=q.s[i+2],p=q.s[i],tx=b[0]-a[0],tz=b[1]-a[1],l=Math.hypot(tx,tz)||1,sd=n%2?1:-1,x=p[0]-tz/l*sd*(q.w/2+1.6),z=p[1]+tx/l*sd*(q.w/2+1.6);n++;
      if(z<TORZ+5||nahe(x,z)||wegAbstand(x,z)<1||imSee(x,z,2)||!sgFrei2(x,z)||colliders.some(c=>Math.hypot(c.x-x,c.z-z)<c.r+1))continue;const rot=Math.atan2(-tz,tx),f=n%8,su=suedlich(x,z);
      if(f===0||f===4)bankW(x,z,rot+(sd>0?Math.PI:0));else if(f===1||f===5)mlaterne(x,z);else if(f===2)fahne(x,z,[0xf27a20,0x2a6fd0,0xd8302a][n%3]);else if(f===3)polarkiste(x,z,rot,su?0x8a6a3a:0x2a6fd0);else if(f===6){if(su)steinbrech(x,z);else eisbrocken(x,z,.8)}else fass(x,z,[0x2a6fd0,0xd8302a][n%2])}})})();
  /* ---- Gruppen zwischen den Orten ---- */
  fuellen();
  /* ---- Außenrand: Hügel und Berge hinter der Grenze ---- */
  for(let z=-254;z<=146;z+=6+nr()*4){[-1,1].forEach(s=>{const x=s*(187-nr()*3);if(wegAbstand(x,z)<3||imSee(x,z,3))return;if(suedlich(x,z)){zwergweide(x,z,1.4);if(nr()<.5)fels(x+s*2,z,1.4)}else{schneewehe(x,z,1.4,1.57);if(nr()<.4)nunatak(x+s*2,z,.8)}})}
  for(let x=-186;x<=186;x+=6+nr()*4){schneewehe(x,GRENZE.z0+4+nr()*4,1.6,0);if(nr()<.3)nunatak(x,GRENZE.z0+8,1)}
  [[-250,-190,1.6,1],[-245,-60,1.3,1],[-238,40,1.1,0],[-232,120,1,0],[250,-180,1.5,1],[246,-70,1.3,1],[240,30,1,0],[236,110,1.1,0],[-140,-320,1.9,1],[-40,-340,2.2,1],[70,-330,2,1],[170,-300,1.7,1]].forEach(b=>bergFern(b[0],b[1],b[2],b[3]));
  /* Eisberge im offenen Meer im Süden */
  [[-150,200,1.4],[-80,240,1.8],[60,230,1.5],[160,190,1.2],[230,240,2]].forEach(e=>eisberg(e[0],e[1],e[2]));
  /* ---- Unterwuchs (locker, nur abseits der Wege) ---- */
  const zuf=(fn,anz,arten)=>{let k=0,tt=0;while(k<anz&&tt++<anz*14){const x=GRENZE.x0+6+nr()*(GRENZE.x1-GRENZE.x0-12),z=TORZ+5+nr()*(GRENZE.z1-TORZ-12);if(!sgFrei(x,z)||wegAbstand(x,z)<1.5||imSee(x,z,1.5))continue;if(arten.indexOf(landArt(x,z))<0)continue;fn(x,z);k++}};
  zuf((x,z)=>inst('blm',x,.025,z,2.4+nr()*3,.06,1.8+nr()*2.4,[0x7a9a4e,0x9aa85a,0x6a8a44,0xa8a060,0x8a9a50][Math.floor(nr()*5)],nr()*3),300,'HTK');zuf((x,z)=>inst('blm',x,.025,z,2.6+nr()*3,.05,1.8+nr()*2,[0xdde8f0,0xf6f9fb,0xd4e4ee][Math.floor(nr()*3)],nr()*3),260,'AS');
  zuf((x,z)=>moosFl(x,z,.8+nr()*.6),180,'HTK');zuf((x,z)=>tgras(x,z,.4+nr()*.4),240,'HTK');zuf((x,z)=>steinbrech(x,z),150,'HTK');zuf((x,z)=>mohn(x,z),130,'TK');zuf((x,z)=>wollgras(x,z),160,'TK');zuf((x,z)=>zwergweide(x,z,.8+nr()*.5),120,'TK');
  zuf((x,z)=>schneewehe(x,z,.4+nr()*.5,nr()*3),240,'AS');zuf((x,z)=>eisbrocken(x,z,.4+nr()*.4),110,'AS');zuf((x,z)=>{inst('sph',x,.15,z,.4+nr()*.3,.25,.35,0x6a6660)},90,'AS')}
/* ==================== Etappe 5: Bewegung, Menschen und Tiere auf den Wegen, Finale ==================== */
/* Mensch geht auf Bahn B; o wie bei mfig */
function wandelt(B,v,ph,o){const w=grp(0,0,0);const m=mfig(0,0,Math.PI/2,Object.assign({s:1.25},o),w);
  vmVerschm(m.bl);m.bl.userData.frei=1;vmVerschm(m.br);m.br.userData.frei=1;vmVerschm(m.g);
  w.userData.anim=t=>{const q=Math.sin(t*6+ph)*.7;m.bl.rotation.x=q;m.br.rotation.x=-q};fahren(w,B,v,ph*B.L/6.3);return w}
function etappe5(){
  /* ---- Wolken ---- */
  for(let i=0;i<7;i++){const g=grp(0,48+nr()*10,0);for(let k=0;k<2;k++)sph(1,0xffffff,(k-.5)*4+nr()*2,nr()*1.5,(nr()-.5)*4,g,5+nr()*2,2+nr(),3+nr()*2);const x0=nr()*600,z=-240+nr()*400,v=1.2+nr()*1.4;bewegt(g,t=>{g.position.x=((x0+t*v)%600+600)%600-300;g.position.z=z})}
  /* ---- Möwen und Raubmöwen über Küste und Meer ---- */
  [[-100,-30,34,12,0,.3],[90,-40,30,13,2,.28],[40,120,26,11,4,.33],[130,60,24,14,1,.35],[0,-30,40,15,3,.25],[-140,90,24,10,5,.32],[-60,-120,30,12,1,.3],[120,-130,28,13,3,.27]].forEach(f=>moewe(f[0],f[1],f[2],f[3],f[4],f[5]));
  /* ---- Wege für Menschen und Tiere ---- */
  const NS=NETZ.slice(0,1+RINGE.length).map(q=>q.s.filter(p=>p[1]>TORZ+4&&p[1]<GRENZE.z1-8&&!imSee(p[0],p[1],-.5)));
  const mitteZ=r=>r.reduce((a,p)=>a+p[1],0)/Math.max(1,r.length);
  /* ---- Forschende und Besuchergruppen in Polarkleidung ---- */
  let k=0;NS.forEach((r,i)=>{if(r.length<8)return;const B=pendel(r,i?1.1:1.3);const anz=i===0?6:(r.length>110?2:1);for(let j=0;j<anz;j++){wandelt(B,1.8+((k+j)%3)*.4,j*2.1+i,polarO(k+j*3,{s:(k+j)%3?1.25:1.05,ruck:(k+j)%2?0x2a4a6a:null}));k++}});
  /* ---- Tiere unterwegs: im Süden Schneehasen, Polarfüchse, Karibus; im Norden Pinguine ---- */
  const sued=NS.map((r,i)=>[r,i]).filter(q=>q[0].length>20&&mitteZ(q[0])>10),nord=NS.map((r,i)=>[r,i]).filter(q=>q[0].length>20&&mitteZ(q[0])<-45);
  const lauf=r=>{let best=[],cur=[];r.forEach((p,i)=>{if(i&&Math.hypot(p[0]-r[i-1][0],p[1]-r[i-1][1])>3){if(cur.length>best.length)best=cur;cur=[]}cur.push(p)});return cur.length>best.length?cur:best};const teil=(r,a,b)=>{r=lauf(r);return r.slice(Math.floor(a*r.length),Math.floor(b*r.length))};
  sued.forEach((q,i)=>{const r=q[0];if(i%3===0)streif(schneehaseM,pendel(teil(r,.1,.6),1.9),1.8,i,1.5);else if(i%3===1)streif(polarfuchsM,pendel(teil(r,.2,.8),1.9),1.5,i*2,1.2);else streif(p=>karibuM(p,false),pendel(teil(r,.1,.5),2),1,i,1)});
  nord.forEach((q,i)=>{const r=q[0];for(let j=0;j<3;j++)streif(p=>pingu(p,(i+j)%3),pendel(teil(r,.1+j*.05,.55+j*.05),1.6+j*.25),.55,i*3+j*1.2,1.1)});
  /* Schneemobile mit Forschenden fahren auf den Wegen der Antarktis (vorwärts, hin und zurück auf der anderen Wegseite) */
  nord.forEach((q,i)=>{if(i%2)return;const r=q[0],B=pendel(teil(r,.15,.85),1.3);const g=grp(0,0,0),m=grp(0,0,0,g);m.rotation.y=Math.PI/2;box(2,.6,.9,[0xd8302a,0xf2c030,0x2a6fd0][i%3],0,.6,0,m,true);box(.8,.5,.7,0x2a2a2a,-.3,1.05,0,m);[-1,1].forEach(s=>box(1.2,.06,.12,0x2a2a2a,.9,.12,s*.4,m));box(1.4,.35,.7,0x2a2a2a,-.6,.25,0,m);box(.3,.4,.08,0xcfe6f5,.55,1.2,0,m);
    const p=mfig(-.3,0,Math.PI/2,polarO(i+2,{s:1,sitzt:1}),m);p.g.position.y=.55;fahren(g,B,2.6,i*7)});
  /* Pinguin Paul watschelt auf dem Hauptweg */
  (function(){const E=pendel(NS[0].filter(p=>p[1]<130&&p[1]>60),2.4);const w=grp(0,0,0),q=paulM(w);q.scale.setScalar(1.6);w.userData.anim=t=>{if(q.userData.anim)q.userData.anim(t)};fahren(w,E,1.6,E.L*.35)})();
  /* Schlauchboote auf dem Polarmeer */
  (function(){const s=WL[0].s.filter(p=>p[0]>-185&&p[0]<156);const B=pendel(s,-2.2);for(let i=0;i<2;i++){const g=grp(0,0,0);[-1,1].forEach(q=>{const c=cyl(.45,4.2,0x2a2a2e,0,.4,q*.75,g);c.rotation.z=Math.PI/2});box(4,.12,1.4,0x3a3a3e,0,.3,0,g);box(.6,.7,.5,0x2a2a2e,-1.8,.7,0,g);for(let j=0;j<2;j++){const m=mfig(.4-j*1.2,0,Math.PI/2,polarO(i*2+j,{s:1,sitzt:1,hut:'muetze'}),g);m.g.position.y+=.3}fahren(g,B,1.6,i*B.L/2)}})();
  /* ---- Glitzernder Schnee und Polarlicht-Funken am Abend (erscheinen beim Finale) ---- */
  (function(){const N=220,pos=new Float32Array(N*3),bas=[];for(let i=0;i<N;i++){const x=(nr()-.5)*120,z=-246+nr()*80,y=.6+nr()*7;bas.push([x,y,z,nr()*6,.3+nr()*.5]);pos.set([x,y,z],i*3)}
    const c=document.createElement('canvas');c.width=c.height=32;const cx=c.getContext('2d'),gr=cx.createRadialGradient(16,16,0,16,16,16);gr.addColorStop(0,'rgba(240,255,250,1)');gr.addColorStop(.4,'rgba(160,255,210,.7)');gr.addColorStop(1,'rgba(160,255,210,0)');cx.fillStyle=gr;cx.fillRect(0,0,32,32);
    const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));const pm=new THREE.PointsMaterial({color:0xe0fff0,size:1.4,map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:0}),pt=new THREE.Points(geo,pm);pt.frustumCulled=false;pt.visible=false;scene.add(pt);
    lebendig.push({o:{userData:{anim:t=>{const a=(typeof abend==='number')?abend:0;pt.visible=a>.05;if(!pt.visible)return;pm.opacity=Math.min(1,a)*(.75+Math.sin(t*3)*.25);for(let i=0;i<N;i++){const b=bas[i];pos[i*3]=b[0]+Math.sin(t*b[4]+b[3])*2.5;pos[i*3+1]=b[1]+Math.sin(t*b[4]*1.7+b[3])*.8;pos[i*3+2]=b[2]+Math.cos(t*b[4]+b[3])*2.5}geo.attributes.position.needsUpdate=true}}},ph:0})})();
  POLARLICHT=polarlicht();
}
/* Polarlicht (Südlicht über dem Südpol): wehende Bänder aus Licht im Himmel, nur beim Finale */
let POLARLICHT=null;
function polarlicht(){const L=[];[[0x2cff60,0x108a50,48,-285,0],[0x30c880,0xb030ff,62,-305,2.1],[0x50ff40,0xe030a0,40,-270,4.4]].forEach((q,i)=>{const NX=72,geo=new THREE.PlaneGeometry(330,34,NX,2),P=geo.attributes.position,n=P.count,col=new Float32Array(n*3),c1=new THREE.Color(q[0]),c2=new THREE.Color(q[1]),C=new THREE.Color(),B=[];
    for(let k=0;k<n;k++){const x=P.getX(k),y=P.getY(k),reihe=y>10?0:y>-10?1:2,u=x/330+.5,rand=Math.min(1,Math.min(u,1-u)*4),streif=.55+.45*Math.sin(u*70+i*3)*Math.sin(u*23+i);C.copy(c1).lerp(c2,reihe===0?1:reihe===1?.25:0).multiplyScalar(rand*(reihe===0?.3:reihe===1?.55*streif+.15:.9*streif));col.set([C.r,C.g,C.b],k*3);B.push([x,y,reihe])}
    geo.setAttribute('color',new THREE.BufferAttribute(col,3));const m=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:0,side:THREE.DoubleSide,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}));m.position.set(0,q[2],q[3]);m.frustumCulled=false;m.visible=false;scene.add(m);L.push({m,P,B,ph:q[4]})});return L}
function FINALESCHAU(t){if(!POLARLICHT)return;POLARLICHT.forEach(l=>{l.m.visible=true;l.m.material.opacity=Math.min(.95,t/5);for(let k=0;k<l.P.count;k++){const b=l.B[k],w=Math.sin(b[0]*.045+t*.7+l.ph),w2=Math.sin(b[0]*.019-t*.45+l.ph*2);l.P.setY(k,b[1]+w*5+w2*4+(b[2]===0?w2*5:0));l.P.setZ(k,w2*6+w*2.5)}l.P.needsUpdate=true})}
/* Parade beim Finale: Pinguin Paul, Pinguine, Forschende, Karibu, Eisbär, Robbe */
function paradeBauen(){const F=o=>p=>{const w=grp(0,0,0,p);mfig(0,0,Math.PI/2,o,w);return w},P=(fn,s)=>p=>{const w=grp(0,0,0,p),q=fn(w);q.scale.setScalar(s);w.userData.anim=t=>{if(q.userData.anim)q.userData.anim(t)};return w};
  const liste=[[P(paulM,2),1],[P(p=>pingu(p,0),1.4),1],[P(p=>pingu(p,0),1.4),1],[P(p=>pingu(p,3),1.4),1],[F(polarO(0)),1],[P(p=>karibuM(p,false),1),1],[F(polarO(3)),1],[P(p=>pingu(p,1),1.4),1],[P(p=>pingu(p,2),1.4),1],[P(eisbaerM,.8),1],[F(polarO(5)),1],[P(schneehaseM,1.5),1],[P(p=>pingu(p,2),1.4),1]];
  liste.forEach((f,i)=>{const o=f[0](scene);o.position.set(-20-i*3.8,0,FEST.z+2);o.scale.multiplyScalar(f[1]);parade.push({o,i})})}
function bewegteVerschmelzen(){if(typeof ausgang==='object'&&ausgang.fl)ausgang.fl.forEach(f=>{f.userData.frei=1});if(POLARLICHT)POLARLICHT.forEach(l=>{l.m.userData.frei=1});const snap=()=>{const M=new Map();scene.traverse(o=>{const m=o.material,e=m&&!Array.isArray(m)?m:null;M.set(o,[o.position.x,o.position.y,o.position.z,o.rotation.x,o.rotation.y,o.rotation.z,o.scale.x,o.scale.y,o.scale.z,o.visible?1:0,e&&e.color?e.color.getHex():0,e?e.opacity:1,e&&e.emissive?e.emissive.getHex():0].join(','))});return M};
  const A=snap();[.31,1.73,3.9,6.27,11.3,17.9].forEach(t=>lebendig.forEach(l=>{try{if(l.o.userData.anim)l.o.userData.anim(t+l.ph)}catch(e){}}));
  const B=snap();let n=0;B.forEach((v,o)=>{if(A.has(o)&&A.get(o)!==v&&!o.userData.keep&&!o.userData.anim){o.userData.frei=1;n++}});
  const L=[];scene.traverse(o=>{if(o!==scene&&!o.isMesh&&o.userData&&(o.userData.keep||o.userData.anim||o.userData.frei)){let d=0;for(let a=o;a;a=a.parent)d++;L.push([d,o])}});
  L.sort((a,b)=>b[0]-a[0]).forEach(q=>vmVerschm(q[1]));
  /* kleine bewegte Teile weit weg von der Spielfigur nicht zeichnen (wie FERNLEBEN der Engine) */
  scene.updateMatrixWorld(true);const schon=new Set();lebendig.forEach(l=>{if(l.o&&l.o.isObject3D)schon.add(l.o)});const R=[],bx=new THREE.Box3(),sp=new THREE.Sphere();
  L.forEach(q=>{const o=q[1];for(let a=o.parent;a&&a!==scene;a=a.parent)if(a.userData&&(a.userData.keep||a.userData.anim||a.userData.frei)||schon.has(a))return;if(schon.has(o))return;bx.setFromObject(o);if(bx.isEmpty())return;bx.getBoundingSphere(sp);if(sp.radius>2.5)return;R.push({o,x:sp.center.x,z:sp.center.z})});
  let ti=0;lebendig.push({o:{userData:{anim:()=>{if(++ti%6)return;const px=spieler.position.x,pz=spieler.position.z,w=(dist>35?FERNLEBEN:85);R.forEach(r=>{const v=Math.hypot(r.x-px,r.z-pz)<w;if(r.o.visible!==v)r.o.visible=v})}}},ph:0});return [n,R.length]}
/* ==================== Etappe 3: Gebiet Wasser (5 Orte) ==================== */
/* Lokale Koordinaten je Ort: +z zeigt zum Stichweg (Eingang). Der Streifen |x|<2.5 vom Eingang bis etwa zur Mitte bleibt frei. */
/* Steg der Fischerhütte: Weltpunkt, an dem der Steg das Seeufer (Ellipse SEE mit rx+.4, rz+.4) kreuzt. Liegt genau auf einem Eckpunkt der Seegrenze (i=10 von 72), damit seeBauen dort eine saubere Lücke lässt. */
/*@@F@@*/
function weltBauen(){
{const H=NETZ[0].s;wegX=z=>{if(z>=H[0][1])return H[0][0];for(let i=1;i<H.length;i++){const a=H[i-1],b=H[i];if(z<=a[1]&&z>=b[1])return a[0]+(b[0]-a[0])*((a[1]-z)/((a[1]-b[1])||1))}return 0}}
/* Leistung: gröbere Grundformen (Kugel 9x6, Zylinder 8, Kegel 7) für alle Teile dieser Welt */
gSph.copy(new THREE.SphereGeometry(1,9,6));gCyl.copy(new THREE.CylinderGeometry(1,1,1,8));gCone.copy(new THREE.ConeGeometry(1,1,7));
FARBEN={boden:SCHNEE,pfad:0xb8a582,platz:0xcdbb98,gehege:0x9ab070};
etappe1();
etappe2();
if(typeof etappeTundra==='function')etappeTundra();if(typeof etappeKueste==='function')etappeKueste();if(typeof etappeMeer==='function')etappeMeer();if(typeof etappeAntarktis==='function')etappeAntarktis();if(typeof etappeStation==='function')etappeStation();
etappe4();
etappe5();
spotWasser();
/*@@ENDE@@*/
instFlush();
bewegteVerschmelzen();
}
