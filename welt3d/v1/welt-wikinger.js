/* Welt: Wikingerdorf am Fjord (Kennwort wikinger). Fest, gehostet. Enthält nur Daten und Bauanleitungen; die Engine (engine.js) ruft weltBauen() auf. */
/* 20. Welt (begonnen 11.12.2026). Orteliste und Karte von der Lehrkraft freigegeben; Entwurf entwuerfe/wikinger-karte.py, Daten mit entwuerfe/wikinger-nach-js.py. Gebiete: Hafen am Fjord (Süden, Eingang), Handelsplatz (Mitte), Dorf (Westen), Bauernland (Osten), Handwerk und Thing (Nordosten), Fjord und Natur (Nordwesten). Sommertag. Kindgerecht: keine Waffen, keine Schilde, keine Kämpfe, keine Raubzüge. */
/* Schilder: keine Hinweisschilder. Nur Ausgang, Geschafft!, Spielname und Zahlen-Schilder der Rätsel. Orte erkennt man an ihrem Aussehen. */
const SCHILDER=['Ausgang','Geschafft!'];
const WEGMAX=0;
const MASKOTTCHEN='Katze Frida';
const WELTORT='im Wikingerdorf';
const START={x:8,z:174};
const VERTEXFARBEN=true,MERGEZELLE=75,FERNBESUCHER=65,FERNLEBEN=70;
const ZOOMMAX=45;
/* Sammelstücke: 25 mögliche Verstecke der 5 Edelsteine (mit werkzeuge/_verstecke.js gesucht, 11.12.2026) */
const SAMMELPOOL=[
  {x:-70,z:173,ort:'Drachenboot-Liegeplatz'},
  {x:172,z:-195,ort:'Feuerzeichen-Hügel'},
  {x:-174,z:-161,ort:'Robbenfelsen'},
  {x:180,z:153,ort:'Bienenkörbe'},
  {x:73,z:-14,ort:'Gemüsegarten mit Flechtzaun'},
  {x:-89,z:17,ort:'Langhaus des Dorfältesten'},
  {x:20,z:-147,ort:'Runenstein-Werkstatt'},
  {x:63,z:102,ort:'Bernsteinwerkstatt'},
  {x:-70,z:-87,ort:'Badehaus am Bach'},
  {x:163,z:36,ort:'Getreidefeld bei der Ernte'},
  {x:-148,z:115,ort:'Netzflicker-Platz mit Reusen'},
  {x:-157,z:-74,ort:'Fischerplatz mit Ruderbooten'},
  {x:30,z:183,ort:'Bootswerft mit Schiffsgerippe'},
  {x:111,z:-88,ort:'Holzschnitzerei'},
  {x:21,z:40,ort:'Brunnenplatz'},
  {x:-27,z:112,ort:'Silberwaage der Händlerin'},
  {x:87,z:-150,ort:'Thingplatz am Hügel'},
  {x:170,z:-117,ort:'Kohlenmeiler und Teersiederei'},
  {x:115,z:148,ort:'Schafweide'},
  {x:-82,z:81,ort:'Webhaus mit Webstuhl'},
  {x:-146,z:-13,ort:'Färberei mit Farbbottichen'},
  {x:-81,z:-148,ort:'Birkenwald mit Elchen'},
  {x:111,z:24,ort:'Dreschplatz mit Handmühle'},
  {x:-32,z:-168,ort:'Spielwiese'},
  {x:-140,z:63,ort:'Grubenhäuser'}
];
const BEREICHE={
  eingang:{name:'Ankunftssteg mit Holztor',x:8,z:184,plaetze:[]}
};
/* 40 Orte in 6 Gebieten (t = Seite des Eingangs: S, N, O, W; geb = Gebiet) */
const EXTRAZONEN=[
  {name:'Drachenboot-Liegeplatz',x:-63.5,z:169.7,r:13,t:'N',geb:'Hafen'},{name:'Handelsschiff beim Entladen',x:-114.5,z:154.5,r:13,t:'N',geb:'Hafen'},{name:'Bootswerft mit Schiffsgerippe',x:40,z:174,r:13,t:'N',geb:'Hafen'},{name:'Seilerei',x:78,z:148,r:12,t:'N',geb:'Hafen'},{name:'Fischräucherei',x:-30,z:140,r:10,t:'S',geb:'Hafen'},{name:'Netzflicker-Platz mit Reusen',x:-141.5,z:125.9,r:11,t:'O',geb:'Hafen'},
  {name:'Marktplatz mit Ständen',x:-1.3,z:92.3,r:17,t:'S',geb:'Markt'},{name:'Silberwaage der Händlerin',x:-34,z:114,r:8,t:'N',geb:'Markt'},{name:'Bernsteinwerkstatt',x:56,z:107.4,r:10,t:'S',geb:'Markt'},{name:'Kammmacherei',x:62,z:70,r:9,t:'S',geb:'Markt'},{name:'Glasperlen-Werkstatt',x:-40,z:72,r:9,t:'S',geb:'Markt'},{name:'Töpferei',x:-16.8,z:33.8,r:10,t:'S',geb:'Markt'},{name:'Brunnenplatz',x:30,z:42,r:8,t:'N',geb:'Markt'},
  {name:'Langhaus des Dorfältesten',x:-96.5,z:20.3,r:20,t:'N',geb:'Dorf'},{name:'Grubenhäuser',x:-142,z:63.7,r:13,t:'W',geb:'Dorf'},{name:'Webhaus mit Webstuhl',x:-82,z:84,r:11,t:'O',geb:'Dorf'},{name:'Färberei mit Farbbottichen',x:-140,z:-20,r:11,t:'W',geb:'Dorf'},{name:'Backhaus mit Brotofen',x:-53.6,z:-9.6,r:9,t:'S',geb:'Dorf'},{name:'Kräutergarten der Heilerin',x:-127.2,z:-55.4,r:11,t:'O',geb:'Dorf'},{name:'Brettspiel-Platz unter der Linde',x:-52,z:32,r:9,t:'S',geb:'Dorf'},
  {name:'Hof mit Stallhaus',x:150,z:108,r:17,t:'S',geb:'Bauern'},{name:'Getreidefeld bei der Ernte',x:172,z:46,r:18,t:'W',geb:'Bauern'},{name:'Schafweide',x:126,z:160,r:16,t:'S',geb:'Bauern'},{name:'Ziegen und Hühner',x:92.7,z:108.2,r:10,t:'O',geb:'Bauern'},{name:'Bienenkörbe',x:189.3,z:149.9,r:9,t:'O',geb:'Bauern'},{name:'Dreschplatz mit Handmühle',x:118,z:22,r:10,t:'O',geb:'Bauern'},{name:'Gemüsegarten mit Flechtzaun',x:86,z:-12,r:12,t:'N',geb:'Bauern'},
  {name:'Schmiede',x:58,z:-104,r:11,t:'S',geb:'Handwerk'},{name:'Holzschnitzerei',x:105.3,z:-92,r:11,t:'S',geb:'Handwerk'},{name:'Kohlenmeiler und Teersiederei',x:180,z:-112,r:14,t:'S',geb:'Handwerk'},{name:'Runenstein-Werkstatt',x:22,z:-140,r:10,t:'S',geb:'Handwerk'},{name:'Thingplatz am Hügel',x:100,z:-160,r:17,t:'N',geb:'Handwerk'},{name:'Feuerzeichen-Hügel',x:178.6,z:-187.3,r:14,t:'S',geb:'Handwerk'},
  {name:'Fischerplatz mit Ruderbooten',x:-152.1,z:-80,r:12,t:'W',geb:'Fjord'},{name:'Robbenfelsen',x:-169.7,z:-146.4,r:13,t:'O',geb:'Fjord'},{name:'Wasserfall am Fjord',x:-156,z:-176,r:13,t:'O',geb:'Fjord'},{name:'Birkenwald mit Elchen',x:-92,z:-150,r:18,t:'W',geb:'Fjord'},{name:'Badehaus am Bach',x:-60,z:-92,r:10,t:'S',geb:'Fjord'},{name:'Spielwiese',x:-22,z:-182,r:15,t:'S',geb:'Fjord'}
];
/* Wegenetz: Hauptweg, Rundwege, Stichwege zu den Orten */
const HAUPTP=[[8,198],[8,184],[-4,164],[14,140],[0,118],[20,94],[4,72],[-14,50],[6,26],[-8,2],[10,-24],[-6,-50],[16,-74],[-4,-100],[14,-124],[-10,-150],[8,-176],[-4,-198],[0,-214]];
const RINGE=[[[-4,164],[-34,160],[-70,154],[-104,144],[-124,128],[-140,104],[-152,70],[-158,30],[-162,-10],[-164,-50],[-166,-100]],[[14,140],[40,158],[72,172],[110,184],[150,182],[190,170],[204,130],[200,90]],[[20,94],[48,96],[80,84],[76,56],[46,30],[6,26]],[[0,118],[-28,100],[-58,96],[-72,64],[-48,44],[-14,50]],[[-8,2],[-38,8],[-76,-6],[-112,6],[-128,34],[-130,70],[-112,100],[-84,112],[-58,96]],[[-76,-6],[-98,-36],[-128,-72],[-150,-50],[-162,-10]],[[20,94],[58,122],[98,134],[132,138],[164,132],[194,112],[204,70],[198,26],[172,6],[140,-12],[110,-22],[76,-34],[40,-24],[10,-24]],[[98,134],[112,90],[142,74],[150,40],[140,-12]],[[16,-74],[50,-82],[90,-70],[130,-92],[164,-90],[198,-84],[204,-124],[196,-160],[168,-176],[138,-198],[98,-202],[56,-196],[8,-176]],[[90,-70],[80,-112],[58,-132],[30,-122],[-4,-100]],[[172,6],[176,-30],[150,-70],[164,-90]],[[-6,-50],[-40,-62],[-80,-72],[-112,-90],[-140,-96],[-166,-100]],[[-10,-150],[-42,-160],[-72,-180],[-100,-184],[-126,-172]],[[-112,-90],[-120,-130],[-126,-172]]];
const STICH=[[[-62.3,155.6],[-63.5,156.7],[-63.5,163.9]],[[-112.3,139.1],[-114.5,141.5],[-114.5,148.7]],[[42.1,159.1],[40,161],[40,168.2]],[[78.2,129.5],[78,135.8],[78,142.6]],[[-31.6,160.4],[-29,155.7],[-30,150.5],[-30,144.5]],[[-127.8,123.6],[-130.1,125.9],[-136.5,125.9]],[[2.7,113],[-1.3,108.8],[-1.3,100]],[[-32.3,98.9],[-34,105.2],[-34,110.4]],[[55.1,120.4],[56,117.9],[56,111.9]],[[66,91.9],[61.8,86.5],[62,79.7],[62,74]],[[-39.2,98.7],[-42.7,90.3],[-40,81.7],[-40,76]],[[-12.8,46.7],[-16.8,44.3],[-16.8,38.3]],[[30.8,26.8],[30,33.2],[30,38.4]],[[-98.1,-1.6],[-96.5,1.3],[-96.5,11.3]],[[-153.2,64.6],[-155,63.7],[-147.8,63.7]],[[-67.1,83.6],[-70.7,84],[-77,84]],[[-159,-22.1],[-151.3,-20],[-144.9,-20]],[[-53.8,2],[-53.6,0],[-53.6,-5.6]],[[-113,-57.2],[-115.9,-55.4],[-122.3,-55.4]],[[-50.1,44.6],[-52,41.6],[-52,36]],[[152.8,135.6],[149.4,130.5],[150,124.5],[150,115.7]],[[150,46],[154.7,46],[163.9,46]],[[127,184.6],[128.1,179.9],[126,175.6],[126,167.2]],[[104.1,109.2],[103.2,108.2],[97.2,108.2]],[[199.8,151.8],[199,149.9],[193.4,149.9]],[[146.4,16.2],[138.5,22.4],[128.5,22],[122.5,22]],[[88.5,-31.3],[86,-24.2],[86,-17.4]],[[55.4,-81],[58.8,-86.4],[58,-92.7],[58,-99]],[[107.5,-78.3],[105.3,-80.6],[105.3,-87]],[[177.3,-86.3],[180.8,-91.7],[180,-98.1],[180,-105.7]],[[13.5,-125.8],[17.1,-129.2],[22,-129.5],[22,-135.5]],[[98,-202],[103,-189.5],[100,-176.4],[100,-167.7]],[[176.7,-171.6],[178.6,-173.4],[178.6,-181]],[[-165.3,-81.5],[-164.3,-80],[-157.5,-80]],[[-123,-150.1],[-140.3,-152.2],[-156.6,-146.4],[-163.8,-146.4]],[[-126,-172],[-135.2,-170.9],[-142.9,-176],[-150.2,-176]],[[-122.5,-146.6],[-116.5,-150.7],[-109.3,-150],[-100.1,-150]],[[-63.1,-67.3],[-59,-73.8],[-60,-81.5],[-60,-87.5]],[[-26.7,-154.5],[-22.1,-160],[-22,-167.2],[-22,-175.2]]];
/* Wasser: [Breite, Punkte]: Fjord von der Hafenbucht nach Norden, Bach von den Hügeln im Osten in den Fjord, Wasserfall-Bach im Nordwesten */
const BAECHE=[[30,[[-92,190],[-126,174],[-152,146],[-168,108],[-176,64],[-180,10],[-182,-50],[-186,-110],[-192,-170],[-200,-216]]],[6,[[206,-60],[170,-58],[130,-48],[92,-58],[52,-66],[14,-78],[-24,-94],[-56,-104],[-96,-110],[-140,-110],[-170,-106]]],[5,[[-110,-216],[-128,-202],[-150,-196],[-176,-190],[-190,-188]]]];
const NETZ=[{s:spl(HAUPTP,1.5),w:5}].concat(RINGE.map(r=>({s:spl(r,1.5),w:3.8})),STICH.map(r=>({s:spl(r,1.5),w:3})));
const RASTER=new Map();NETZ.forEach(q=>q.s.forEach(p=>{const k=Math.floor(p[0]/10)+'|'+Math.floor(p[1]/10);if(!RASTER.has(k))RASTER.set(k,[]);RASTER.get(k).push([p[0],p[1],q.w])}));
function wegAbstand(x,z){let m=20;const i=Math.floor(x/10),j=Math.floor(z/10);for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++){const l=RASTER.get((i+a)+'|'+(j+b));if(l)for(const p of l){const d=Math.hypot(p[0]-x,p[1]-z)-p[2]/2;if(d<m)m=d}}return m}
/* Stellen, an denen ein Weg die Linie b kreuzt: [x,z,Wegrichtung x,Wegrichtung z] */
function querungen(b){const r=[];NETZ.forEach(q=>{let bi=-1,wi=0,bd=2.2;b.forEach((p,i)=>{q.s.forEach((w,j)=>{const d=Math.hypot(w[0]-p[0],w[1]-p[1]);if(d<bd){bd=d;bi=i;wi=j}})});if(bi>=0&&!r.some(o=>Math.hypot(o[0]-b[bi][0],o[1]-b[bi][1])<7)){const a=q.s[Math.max(0,wi-3)],c=q.s[Math.min(q.s.length-1,wi+3)];r.push([b[bi][0],b[bi][1],c[0]-a[0],c[1]-a[1]])}});return r}
/* Wasser: Speicherbecken oben am Hang und Naturteich als Ellipsen; Fluss und Bach als Bänder */
const SEE={x:-50,z:188,rx:46,rz:12},TEICH={x:-40,z:-108,rx:6,rz:4};
const WL=BAECHE.map(b=>({w:b[0],s:spl(b[1],2)}));
const RASTW=new Map();WL.forEach(q=>q.s.forEach(p=>{const k=Math.floor(p[0]/10)+'|'+Math.floor(p[1]/10);if(!RASTW.has(k))RASTW.set(k,[]);RASTW.get(k).push([p[0],p[1],q.w/2])}));
/* Abstand zum Ufer des nächsten Wasserbands (negativ = im Wasser) */
function nassAbst(x,z){let m=30;const i=Math.floor(x/10),j=Math.floor(z/10);for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++){const l=RASTW.get((i+a)+'|'+(j+b));if(l)for(const p of l){const d=Math.hypot(p[0]-x,p[1]-z)-p[2];if(d<m)m=d}}return m}
function imEll(E,x,z,r){r=r||0;const a=(x-E.x)/(E.rx+r),b=(z-E.z)/(E.rz+r);return a*a+b*b<1}
/* im Wasser (mit Rand rand): Speicherbecken, Teich oder eines der Bänder */
function imSee(x,z,rand){rand=rand||0;return imEll(SEE,x,z,rand)||imEll(TEICH,x,z,rand)||nassAbst(x,z)<rand}
/* Fluss für die kleine Karte */
const KARTENFLUSS={pts:[[-8,188],[-50,188]].concat(spl(BAECHE[0][1],2.4)),w:26};
const GRENZE={x0:-212,x1:212,z0:-276,z1:200};
const TORZ=-214, FEST={x:0,z:-238};const WEGBOGEN=0;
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
  for(const k in IR)IR[k].forEach(a=>{const m=Math.max(a[3],a[4],a[5]),c=m<.7?0:(m<1.15?1:2),key=k+'|'+c+'|'+Math.floor((a[0]+260)/CH)+'|'+Math.floor((a[2]+320)/CH);(gr[key]=gr[key]||{k,c,l:[]}).l.push(a)});
  for(const key in gr){const q=gr[key],l=q.l;let x0=1e9,x1=-1e9,y1=0,z0=1e9,z1=-1e9,ms=0;l.forEach(a=>{x0=Math.min(x0,a[0]);x1=Math.max(x1,a[0]);z0=Math.min(z0,a[2]);z1=Math.max(z1,a[2]);y1=Math.max(y1,a[1]+a[4]);ms=Math.max(ms,a[3],a[4],a[5])});
    const geo=G[q.k].clone(),im=new THREE.InstancedMesh(geo,new THREE.MeshLambertMaterial({color:0xffffff}),l.length);geo.boundingSphere=new THREE.Sphere(new THREE.Vector3((x0+x1)/2,y1/2,(z0+z1)/2),Math.hypot(x1-x0,z1-z0,y1)/2+ms*1.6+2);
    bl.push({im,x:geo.boundingSphere.center.x,z:geo.boundingSphere.center.z,r:geo.boundingSphere.radius,weit:[52,85,165][q.c]});im.frustumCulled=true;if(q.k==='sphT')im.castShadow=true;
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
function gebAn(x,z){let m=1e9,g='Ankunft';EXTRAZONEN.forEach(e=>{const d=Math.hypot(e.x-x,e.z-z)-e.r;if(d<m){m=d;g=e.geb}});return g}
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
  const kopf=grp(.28,.5,0,g);sph(.15,f,0,0,0,kopf);sph(.045,0x111111,.1,.04,.1,kopf);sph(.045,0x111111,.1,.04,-.1,kopf);sph(.03,0x111111,.16,-.02,0,kopf);[-1,1].forEach(s=>{cone(.04,.12,f,-.03,.17,s*.07,kopf);sph(.02,0x2a1a10,-.03,.27,s*.07,kopf)});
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
function falter(cx,cz,r,y,ph,farbe){const g=grp(cx,y,cz);sph(.07,0x3a2a22,0,0,0,g,2,.5,.5);const fl=[-1,1].map(s=>sph(.3,farbe,0,0,s*.3,g,.9,.1,1.1));g.userData.anim=t=>{const a=t*.5+ph;g.position.set(cx+Math.cos(a)*r,y+Math.sin(t*1.3+ph)*.4,cz+Math.sin(a)*r*.7);g.rotation.y=-a;fl[0].rotation.x=Math.sin(t*14)*.7;fl[1].rotation.x=-Math.sin(t*14)*.7};leben(g,ph);return vm(g,fl[0],fl[1])}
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
/* ---------- Wikinger-Menschen ---------- */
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
/* ---------- Wikinger-Tiere ---------- */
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
/* Katze Frida: getigerte Katze mit rotem Halstuch (Maskottchen) */
function frida0(par){const g=vier(par,{f:0xc8823a,w:0xf6f0e4,d:0x2a1a10,sc:0xf6f0e4,h:.5,bl:.48,bh:.23,bw:.2,lr:.05,bauch:1,na:.9,nl:.17,nr:.11,hr:.2,hl:1.15,ht:.9,gr:0,oh:.9,ef:0xb8722a,tr:.07,tl:5,tw:1.6,
  x:(g,kh,tl,nk)=>{for(let i=0;i<4;i++)box(.06,.16,.4,0x9a5a22,-.3+i*.2,.72,0,g);const t=cone(.2,.22,0xd02a2a,0,.02,0,nk);t.rotation.z=Math.PI;sph(.05,0xd02a2a,.12,-.08,0,nk)}});return g}
const fridaM=automerge(frida0);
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
/* ==================== Etappe 1: Boden, Wasser, Eingangstor mit Palisade, Tor, Festwiese ==================== */
const BRUECKEN=[];
/* Wasserfläche als Ellipse mit Ufer; rand = Farbe des Ufers; luecke: [x,z,r] dort keine Sperre (Steg) */
function ellWasser(E,rand,luecke){mesh(gDisc,rand,E.x,.055,E.z,E.rx+1.6,.1,E.rz+1.6,scene).receiveShadow=true;mesh(gDisc,WASSER,E.x,.1,E.z,E.rx,.18,E.rz,scene).receiveShadow=true;mesh(gDisc,0x6ec0ea,E.x-E.rx*.15,.12,E.z+E.rz*.1,E.rx*.6,.18,E.rz*.55,scene);
  let pa=null;for(let i=0;i<=72;i++){const a=i/72*6.283,x=E.x+Math.cos(a)*(E.rx+.4),z=E.z+Math.sin(a)*(E.rz+.4);if(pa&&!(luecke&&luecke.some(l=>Math.hypot(x-l[0],z-l[1])<l[2])))sperrLinie(pa[0],pa[1],x,z,.25);pa=[x,z]}}
/* Wasser für die Platzwahl der Rätsel sperren (außer auf Brücken) */
function spotWasser(){const X0=GRENZE.x0+14,Z0=TORZ+12,ST=5;for(let x=X0;x<=GRENZE.x1-14;x+=ST)for(let z=Z0;z<=GRENZE.z1-16;z+=ST){if(!imSee(x,z,0))continue;if(BRUECKEN.some(b=>Math.hypot(x-b[0],z-b[1])<b[2]/2+3))continue;kreis(x,z,.2)}}
/* ---------- Wikinger-Bausteine ---------- */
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
/* Eingang (Süden): Ankunftssteg in der Hafenbucht, geschnitztes Holztor mit zwei Drachenköpfen und Spielname, Flechtzaun nach beiden Seiten */
const STEG=[[-2.5,186],[-22,186]];
function eingangBauen(){const Z=190,X=8;scheibe(X,178,12,FARBEN.platz,.07);
  [-1,1].forEach(s=>{wkPfosten(scene,X+s*5,Z,7.2,s<0?0:Math.PI);kreis(X+s*5,Z,.8)});
  box(11.6,1.1,1,0x7a4a24,X,6.4,Z,scene,true);box(12.4,.3,1.3,0x5a3418,X,7.05,Z,scene);for(let i=0;i<6;i++)box(.9,.9,.06,i%2?0xc8302a:0x3a5a8a,X-4.2+i*1.7,5.55,Z+.53,scene);
  [1,-1].forEach(sd=>{const s=schildText(CONFIG.spielname,'#f6ecd2',8.6,1.2,CONFIG.spielname.length>12?44:58);s.position.set(X,6.4,Z+sd*.53);if(sd<0)s.rotation.y=Math.PI;scene.add(s)});
  flechtzaun(X-5.6,Z,-3.4,Z,1.2);flechtzaun(X+5.6,Z,36,Z+1,1.2);flechtzaun(36,Z+1,70,Z-1,1.2);
  /* Ankunftssteg: Bohlen auf Pfählen in die Hafenbucht, kleines Boot daneben */
  (function(){const a=STEG[0],b=STEG[1],L=Math.abs(a[0]-b[0]),cx=(a[0]+b[0])/2,z=a[1];box(L+1.5,.25,3.6,0x9a6a3a,cx-.6,.42,z,scene,true);for(let i=0;i<=Math.round(L/1.2);i++)box(.12,.04,3.5,0x6a4220,a[0]+.5-i*1.2,.56,z,scene);
    for(let i=0;i<=4;i++){const x=a[0]+.5-i*L/4;[-1,1].forEach(s=>{cyl(.18,1.9,0x6a4a32,x,.6,z+s*1.9,scene,true);if(i)box(.08,.08,1,0x4a3a2a,x,1.25,z+s*1.9,scene)})}
    sperrLinie(a[0]+1,z-2,b[0]-1.2,z-2,.15);sperrLinie(a[0]+1,z+2,b[0]-1.2,z+2,.15);sperrLinie(b[0]-1.2,z-2,b[0]-1.2,z+2,.15);
    const B=wkSchiff(scene,{L:6.4,B:1.9,D:.8,col:0x9a6a3a,baenke:3});const bt=B.g;bt.position.set(b[0]+8,B.y,z+3.4);bt.rotation.y=.05;bt.userData.keep=1;bewegt(bt,t=>{bt.position.y=B.y+Math.sin(t*1.3)*.06;bt.rotation.x=Math.sin(t)*.03});
    korbS(scene,a[0]-3,.55,z-1,0xc0c8d0,.8);sack(a[0]-5,z+1.1,0xd8c090,.8);sack(a[0]-5.8,z+.9,0xc8b078,.7)})();
  /* Feuerkörbe und Wimpel am Platz */
  [[-1,184],[17,184]].forEach(p=>{wkFeuerkorb(scene,p[0],p[1],.8);kreis(p[0],p[1],.5)});
  [[0,172],[16,172],[-2,180],[18,178]].forEach((p,i)=>fahne(p[0],p[1],WK_STOFF[[0,1,5,2][i]]));
  /* Begrüßung: Hafenmeisterin hebt die Hand, Junge mit Horn, Mädchen mit Korb, Hund */
  (function(){const m=wkFig(14,176,-1.9,wko(1,{j:0x3a5a8a,rock:0x3a5a8a,schurz:0xc89a30,hut:'kopftuch',hutf:0xf2ead8}),scene);kreis(14,176,.6);bewegt(m.ar,t=>{m.ar.rotation.x=-2.4-Math.sin(t*2)*.3});
    const k=wkFig(2,175,1.6,wko(4,{s:1}),scene);kreis(2,175,.5);const h=grp(0,-.7,.2,k.ar);cone(.12,.7,0xe8dcc0,0,0,0,h).rotation.x=-1.2;k.ar.rotation.x=-1.6;
    const k2=wkFig(3,171,1.2,wko(5,{s:1,korb:1}),scene);kreis(3,171,.5);const hd=hundM(scene);hd.position.set(15.5,0,173);hd.rotation.y=2.6;hd.scale.setScalar(1.1);leben(hd);kreis(15.5,173,.6)})();
  stammbank(-1,166,Math.PI/2);stammbank(17,166,-Math.PI/2)}
/* Ausgang (Norden): Holztor mit zwei Drachenpfosten, Flügel aus Bohlen */
function torBauen(){const g=grp(0,0,TORZ);g.userData.keep=1;
  [-1,1].forEach(s=>{wkPfosten(g,s*5.4,0,7.6,s<0?0:Math.PI,0x7a4a24)});
  box(11,1.1,1.1,0x6a4220,0,6.9,0,g,true);for(let i=0;i<5;i++)box(.8,.8,.06,i%2?0xc8302a:0x3a5a8a,-3.6+i*1.8,6.0,.58,g);
  const sc=schildText('Ausgang','#f6ecd2',5.2,1.1);sc.position.set(0,6.9,.6);g.add(sc);
  const fl=[-1,1].map(s=>{const p=grp(s*4.6,0,0,g);for(let i=0;i<6;i++){const x=s*-(.4+i*.7);box(.66,5.2,.22,i%2?0x8a5a32:0x7a4a28,x,2.7,0,p,i===2)}[1.1,4.3].forEach(y=>box(4.4,.24,.18,0x4a2e1a,s*-2.2,y,.2,p));const d=new THREE.Mesh(new THREE.TorusGeometry(.3,.05,5,10),mat(0x2a2a2e));d.position.set(s*-3.9,2.6,.3);p.add(d);return p});
  kreis(-5.4,TORZ,1);kreis(5.4,TORZ,1);return {g,fl,offen:0}}
/* Festwiese: Mittsommerfest mit großem Feuerkorb, Bühne mit Drachenpfosten, Mittsommerstange mit Blumenkränzen, Musik, Tafeln, Tanz */
function festplatzBauen(){const z0=FEST.z;scheibe(FEST.x,z0,20,FARBEN.platz,.08);
  const bue=grp(0,0,z0-13);box(16,1,6,0x8a6038,0,.5,0,bue,true);for(let i=0;i<16;i++)box(16,.06,.3,i%2?0x8a6038:0x7a5230,0,1.03,-2.6+i*.35,bue);
  [-1,1].forEach(s=>{wkPfosten(bue,s*7.6,-2.6,6.4,s<0?0:Math.PI);cyl(.3,6.4,0x6a4220,s*7.6,3.2,2.6,bue,true)});box(17,.4,7,0x8a5a32,0,6.6,0,bue);for(let i=0;i<8;i++)box(2,.9,.06,WK_STOFF[i%8],-7+i*2,6,3.5,bue);
  const gs=schildText('Geschafft!','#fff0b0',9,2);gs.position.set(0,3.3,-2.4);bue.add(gs);box(11,4.2,.2,0x6a4a30,0,3.6,-2.55,bue);kreis(0,z0-13,9);
  wkFeuerkorb(scene,7,z0+3,1.6);kreis(7,z0+3,1);
  /* Mittsommerstange mit Kränzen und Bändern */
  (function(){const x=-7,z=z0+3,g=grp(x,0,z);cyl(.2,8,0x8a6038,0,4,0,g,true);cyl(.12,3.2,0x8a6038,0,6.4,0,g).rotation.z=Math.PI/2;
    [[-1.4,6.1],[1.4,6.1],[0,8.1]].forEach(p=>{const r=new THREE.Mesh(new THREE.TorusGeometry(.62,.16,6,14),mat(0x4a8a3a));r.position.set(p[0],p[1]-.6,0);g.add(r);for(let i=0;i<6;i++){const a=i/6*6.283;sph(.11,BLF[i%6],p[0]+Math.cos(a)*.62,p[1]-.6+Math.sin(a)*.62,.12,g)}});
    const B=[];for(let i=0;i<6;i++){const a=i/6*6.283,b=box(.06,3,.18,WK_STOFF[i],Math.cos(a)*.35,5.6,Math.sin(a)*.35,g);b.rotation.y=-a;B.push(b)}bewegt(g,t=>{B.forEach((b,i)=>{b.rotation.z=Math.sin(t*2+i)*.15})});kreis(x,z,.4);
    /* Kinder tanzen im Kreis um die Stange */
    const ring=grp(x,0,z);ring.userData.keep=1;for(let i=0;i<5;i++){const a=i/5*6.283,m=wkFig(Math.cos(a)*3.2,Math.sin(a)*3.2,-a,wko(i+2,{s:1}),ring);m.al.rotation.x=-.4;m.ar.rotation.x=-.4}bewegt(ring,t=>{ring.rotation.y=t*.35})})();
  /* Wimpel im Kreis */
  for(let i=0;i<10;i++){const a=i/10*6.283+.3;if(Math.sin(a)>.8)continue;fahne(Math.cos(a)*19.5,z0+Math.sin(a)*19.5,WK_STOFF[i%8])}
  /* Tafeln mit Brot, Honig, Beeren und Fisch */
  [[-11,8],[11,8],[-10,14],[10,14]].forEach(p=>{const g=tischL(scene,p[0],z0+p[1],4.4,1.6,0x9a6a3a);[-1.4,0,1.4].forEach((q,k)=>{cyl(.32,.06,0xd8b878,q,1.04,0,g);sph(.12,[0x6a2a8a,0xd8a030,0xb0b8c0][k],q,1.12,.1,g)});gefaess(g,1.9,1,-.4,.5,0x9a6a42);sperrKasten(p[0],z0+p[1],4.4,1.6,0)});
  for(let i=0;i<36;i++){const a=i/36*6.283;if(Math.sin(a)>.85)continue;busch(Math.cos(a)*21.5,z0+Math.sin(a)*21.5,.9,0x3f8a3a)}
  /* Musik: Trommel, Leier, Horn; Leute an den Tafeln */
  [[-3.2,-7.4,.3,0,{}],[3.2,-7.4,-.3,1,{}],[-5.4,-7,.6,2,{}],[-11,6.4,Math.PI,3,{}],[11,6.4,Math.PI,4,{s:1}],[-10,15.6,0,5,{}],[10,15.6,0,6,{}],[12.8,13.6,-1.6,7,{s:1}]].forEach((p,i)=>{const m=wkFig(p[0],z0+p[1],p[2],wko(p[3],p[4]),scene);kreis(p[0],z0+p[1],.5);
    if(i===0){const d=grp(0,-.7,.35,m.ar);cyl(.3,.5,0x8a6038,0,0,0,d);cyl(.31,.04,0xe8d8b0,0,.26,0,d);m.al.rotation.x=-1.3;armSchwung(m,'ar',1.1,.35,6,0)}
    else if(i===1){const l=grp(0,-.7,.3,m.al);box(.5,.7,.08,0x9a6a3a,0,0,0,l);m.al.rotation.x=-1.2;armSchwung(m,'ar',1.1,.2,4,1)}
    else if(i===2){const h=grp(0,-.6,.3,m.ar);cone(.14,.9,0xe8dcc0,0,0,0,h).rotation.x=-1.3;m.ar.rotation.x=-2}
    else armSchwung(m,'al',.9,.3,1.5,i)})}
function etappe1(){
const boden=new THREE.Mesh(new THREE.PlaneGeometry(1400,1400),mat(FARBEN.boden));boden.rotation.x=-Math.PI/2;boden.receiveShadow=true;scene.add(boden);
WASSER=0x3a86ac;
/* offenes Meer südlich der Hafenbucht (nur Kulisse) */
mesh(gBox,WASSER,-60,.1,330,240,.18,260,scene).receiveShadow=true;mesh(gBox,0x6ab0d8,-60,.12,300,180,.18,120,scene);
NETZ.forEach(q=>weg(q.s.filter((p,i)=>i%2===0||i===q.s.length-1),q.w));
weg([[0,TORZ+2],[0,TORZ-24]],5,FARBEN.platz);
/* ---------- Wasser: Hafenbucht, Fjord, Bach, Wasserfall-Bach, Badeteich (Brücken dort, wo Wege kreuzen) ---------- */
ellWasser(SEE,0xc8b888,[[-4.4,186,2.1]]);ellWasser(TEICH,0xd8d0c0);
WL.forEach(q=>{const s=q.s.filter(p=>!imEll(SEE,p[0],p[1],-1.5)&&!imEll(TEICH,p[0],p[1],-1.5)),br=querungen(s).map(c=>{const b=bruecke(c[0],c[1],s,q.w);BRUECKEN.push([b[0],b[1],q.w]);return b});bachBauen(s,q.w,br);BACHS.push(s)});
ausgang=torBauen();
/* Flechtzaun entlang der Tor-Wand bis an den Fjord */
flechtzaun(-7.4,TORZ,-60,TORZ,1.6);flechtzaun(-60,TORZ,-120,TORZ,1.6);flechtzaun(-120,TORZ,-187,TORZ,1.6);[[7.4,70],[70,140],[140,211]].forEach(p=>flechtzaun(p[0],TORZ,p[1],TORZ,1.6));
eingangBauen();
festplatzBauen();
}
/* ---------- Kleine Wikinger-Dinge für die Landschaft ---------- */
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
/* ---------- Teil bauern.js ---------- */
/* ==================== Gebiet Bauernland (Osten, 7 Orte, Kürzel bh) ==================== */
/* Lokale Koordinaten je Ort: +z zeigt zum Stichweg (Eingang). Der Streifen |x|<2.5 vom Eingang bis etwa zur Mitte bleibt frei. */
/* Wiesenrand: Blumen, Gras, Büschel und Steine (instanziert) */
function bhRand(R,n,r0,r1,ohne){for(let i=0;i<n;i++){const a=i/n*6.283+i*.41,q=r0+(r1-r0)*((i*7)%10)/10,x=Math.cos(a)*q,z=Math.sin(a)*q;if(ohne&&ohne(x,z))continue;if(Math.abs(x)<3&&z>0)continue;const p=R.P(x,z);if(imSee(p[0],p[1],.6)||wegAbstand(p[0],p[1])<.8)continue;
  const k=i%4;if(k===0){R.i('cyl',x,.2,z,.03,.4,.03,0x3f9a46);R.i('blm',x,.42,z,.14,.1,.14,BLF[i%6])}else if(k===1)R.i('con',x,.32,z,.1,.64,.1,0x4aa040);else if(k===2)R.i('blm',x,.28,z,.5,.34,.45,0x4f9a3e,i);else R.i('sph',x,.14,z,.26,.16,.22,0x9aa0a6,i)}}
/* Blumenwiese in einem Kreis (instanziert), ohne(x,z) spart Stellen aus */
function bhWiese(R,cx,cz,r,n,ohne,farben){for(let i=0;i<n;i++){const a=i*2.39996,q=r*Math.sqrt((i+.5)/n),x=cx+Math.cos(a)*q,z=cz+Math.sin(a)*q;if(ohne&&ohne(x,z))continue;const h=.3+((i*13)%7)/14;
  if(i%3===2){R.i('con',x,h*.6,z,.08,h*1.2,.08,0x5aa848);continue}R.i('cyl',x,h/2,z,.025,h,.025,0x3f9a46);R.i('blm',x,h+.04,z,.13,.1,.13,(farben||BLF)[i%(farben||BLF).length])}}
/* Tier auf fester Runde im Ort (schaut nach vorn) */
/* Tier ohne Eigenbewegung (wird mit der Umgebung verschmolzen, spart Zeichenaufrufe) */
function bhStill(R,fn,lx,lz,rot,sk,r){const t=fn(R.g);t.traverse(o=>{if(o.userData.anim)delete o.userData.anim});t.position.set(lx,0,lz);t.rotation.y=rot||0;t.scale.setScalar(sk||1.2);if(r)R.k(lx,lz,r);return t}
function bhTierLauf(R,fn,pts,v,ph,sk){const B=bahn(pts),w=grp(0,0,0,R.g),t=fn(w);t.scale.setScalar(sk||1.2);leben(t);bewegt(w,tt=>{const p=B.at(tt*v+ph);w.position.set(p[0],0,p[1]);w.rotation.y=Math.atan2(-p[3],p[2])});return t}
/* Flechtzaun zwischen zwei lokalen Punkten */
function bhZaun(R,ax,az,bx,bz,h){const p=R.P(ax,az),q=R.P(bx,bz);flechtzaun(p[0],p[1],q[0],q[1],h||1.1)}
/* Zaun als Vieleck um (cx,cz) mit Radius r; Lücke bei Winkel ga (lokal, 0 = +x, PI/2 = +z) mit Breite gw; art(a) liefert 'stein' für Steinwall */
function bhRing(R,cx,cz,r,n,ga,gw,art){const D=Math.asin(Math.min(.9,gw/2/r));for(let i=0;i<n;i++){const a0=ga+D+(Math.PI*2-2*D)*i/n,a1=ga+D+(Math.PI*2-2*D)*(i+1)/n,ax=cx+Math.cos(a0)*r,az=cz+Math.sin(a0)*r,bx=cx+Math.cos(a1)*r,bz=cz+Math.sin(a1)*r;
  if(art&&art((a0+a1)/2)==='stein'){const L=Math.hypot(bx-ax,bz-az),m=Math.max(2,Math.round(L/.7));for(let k=0;k<m;k++){const t=(k+.5)/m,x=ax+(bx-ax)*t,z=az+(bz-az)*t;R.i('sph',x,.32,z,.5,.42,.42,[0x9aa0a6,0x8a8a84,0xa8a49a][(i+k)%3],k);if(k%2===0)R.i('sph',x+.1,.72,z,.36,.3,.34,[0x8a8a84,0x9a9a92][k%2],k+1)}R.i('blm',(ax+bx)/2,.9,(az+bz)/2,.5,.15,.4,0x5f9a3a);R.linie(ax,az,bx,bz,.45)}
  else bhZaun(R,ax,az,bx,bz,1.1)}}
/* Ochse: braun mit hellen Hörnern */
const bhOchseM=automerge(function(par){return vier(par,{f:0x8a5a32,w:0xa87a52,d:0x2a2420,sc:0xc8a888,h:1.45,bl:1.2,bh:.58,bw:.5,lr:.12,bauch:1,na:.3,nl:.4,nr:.26,hr:.32,hl:1.6,ht:.4,gr:.7,oh:.7,tr:.08,tl:1.5,
  x:(g,kh)=>{[-1,1].forEach(z=>{const h=cone(.07,.55,0xeae0c8,.05,.38,z*.26,kh);h.rotation.x=z*1.25})}})});
/* Werkzeuge in der rechten Hand */
function bhSichel(m){const h=inHand(m,0x6a4a32,.32,.06);const b=new THREE.Mesh(new THREE.TorusGeometry(.26,.035,4,10,Math.PI*1.15),mat(0xc0c8d0));b.position.set(-.26,-.32,.05);h.add(b);return h}
function bhGabel(m,l){const h=inHand(m,0xb8946a,l||1.7,.06),y=-(l||1.7);box(.36,.05,.05,0x6a6a70,0,y,.05,h);[-.15,0,.15].forEach(x=>cyl(.022,.4,0x6a6a70,x,y-.2,.05,h));return h}
function bhHacke(m){const h=inHand(m,0xb8946a,1.6,.06);box(.06,.08,.34,0x7a7a80,0,-1.6,.2,h);return h}
/* Dreschflegel: Stiel in der Hand, Klöppel schwingt am Ende */
function bhFlegel(m,ph){const h=inHand(m,0xb8946a,1.3,.06),k=grp(0,-1.3,.05,h);box(.09,.85,.09,0x8a6038,0,-.42,0,k);cyl(.05,.08,0x4a3a2a,0,0,0,k);bewegt(k,t=>{k.rotation.x=.9+Math.sin(t*3+ph-.8)*.9});return h}
/* Bienenkorb aus Stroh (geflochten, gewölbt, mit Flugloch) */
function bhKorb(par,x,y,z,s){s=s||1;const g=grp(x,y,z,par);g.scale.setScalar(s);sph(.5,0xd8b060,0,.3,0,g,1,1.25,1);for(let i=0;i<4;i++)cyl(.5-i*.09,.06,0xb8904a,0,.12+i*.2,0,g);cyl(.08,.08,0xb8904a,0,.92,0,g);box(.18,.1,.08,0x3a2a1a,0,.1,.48,g);box(1.1,.06,1.1,0x8a6038,0,-.02,0,g);return g}
/* Garbe (gebundenes Getreide), liegend */
function bhGarbe(par,x,y,z,ry,s){s=s||1;const g=grp(x,y,z,par);g.rotation.y=ry||0;g.scale.setScalar(s);const c=cyl(.24,1.2,0xd8b850,0,.24,0,g);c.rotation.z=Math.PI/2;const k=cone(.32,.4,0xc8a040,.75,.24,0,g);k.rotation.z=-Math.PI/2;const b=cyl(.26,.08,0x8a6a3a,.05,.24,0,g);b.rotation.z=Math.PI/2;return g}
/* Hocke: Garben gegeneinander gestellt (instanziert) */
function bhHocke(R,x,z,s){s=s||1;[[.28,0],[-.28,0],[0,.28],[0,-.28]].forEach((d,i)=>{R.i('con',x+d[0]*s,.75*s,z+d[1]*s,.42*s,1.5*s,.42*s,i%2?0xd8b850:0xccaa48,i);R.i('cyl',x+d[0]*s,.55*s,z+d[1]*s,.33*s,.1*s,.33*s,0x9a7a3a)});R.i('con',x,1.55*s,z,.35*s,.5*s,.35*s,0xe0c060);R.k(x,z,.65*s)}
/* gebogenes Langhaus (Längsachse x, Vorderseite +z): Wände aus Bohlen, gewölbtes Grassodendach, Walmenden mit Drachenköpfen; luecke [[x,breite],...] in der Vorderwand */
function bhLanghaus(R,lx,lz,L,B,o){o=o||{};const h=grp(lx,0,lz,R.g),H=o.H||3,a=.62,n=o.n||12,wand=o.wand||0x8a5a32,dach=o.dach||0x5a8a3a,ta=Math.tan(a),
  W=x=>B/2*(1-.16*Math.pow(x/(L/2),2)),lu=o.luecke||[];
  for(let i=0;i<n;i++){const x0=-L/2+i*L/n,x1=x0+L/n,xm=(x0+x1)/2,z0=W(x0),z1=W(x1),sl=Math.hypot(L/n,z1-z0),ang=Math.atan2(z1-z0,L/n),wm=W(xm);
    [-1,1].forEach(s=>{if(s>0&&lu.some(q=>Math.abs(xm-q[0])<q[1]/2+.2))return;const w=box(sl+.05,H,.3,i%2?wand:dk(wand,.9),xm,H/2,s*(z0+z1)/2,h,true);w.rotation.y=-s*ang;
      const st=box(.1,H,.36,dk(wand,.75),x0,H/2,s*z0,h);});
    const yr=H+wm*ta,l=(wm+.7)/Math.cos(a);[-1,1].forEach(s=>{const r=box(L/n+.08,.42,l,i%2?dach:dk(dach,.94),xm,yr-(wm+.7)/2*ta+.12,s*(wm+.7)/2,h,true);r.rotation.x=s*a});
    box(L/n+.08,.34,.8,dk(dach,.85),xm,yr+.2,0,h)}
  /* Walmenden */
  [-1,1].forEach(s=>{const we=W(L/2),yr=H+we*ta,dy=yr-H+.45,d=dy/Math.tan(.95),lg=Math.hypot(d,dy),hw=grp(s*(L/2+.7-d/2),H-.45+dy/2+.12,0,h);hw.rotation.z=-s*Math.atan2(dy,d);for(let j=0;j<4;j++)box(lg/4+.05,.42,(2*we+1.2)*(1-(j+.5)/4*.8),j%2?dach:dk(dach,.94),s*(lg/2-(j+.5)*lg/4),0,0,hw,true);
    box(.3,H,2*we,wand,s*L/2,H/2,0,h,true);[-1,1].forEach(q=>{const b=box(.12,1.6,.12,0x7a4a22,s*(L/2+.75-d),yr+.5,q*.35,h);b.rotation.x=q*.6});wkDrache(h,s*(L/2+.75-d),yr+1.1,0,.55,s>0?0:Math.PI,0x8a5a2a)});
  /* Grasbüschel und Blumen auf dem Sodendach */
  for(let i=0;i<70;i++){const x=-L/2+.6+((i*37)%100)/100*(L-1.2),s=i%2?1:-1,q=((i*53)%90)/100,w=W(x),z=s*(.3+q*w),y=H+w*ta-Math.abs(z)*ta+.36;R.i(i%5?'con':'blm',lx+x,y+(i%5?.16:.05),lz+z,i%5?.17:.16,i%5?.44:.12,i%5?.17:.16,i%5?(i%3?0x4a8a34:0x6aa848):BLF[i%6])}
  /* Steinsockel */
  for(let i=0;i<=n*2;i++){const x=-L/2+i*L/(n*2),w=W(x);[-1,1].forEach(s=>{if(s>0&&lu.some(q=>Math.abs(x-q[0])<q[1]/2))return;R.i('sph',lx+x,.12,lz+s*(w+.18),.32,.22,.26,[0x9aa0a6,0x8a8a84][i%2],i)})}
  R.kasten(lx,lz,L+1,B+1);return {g:h,W,H}}

/* ---------- Hof mit Stallhaus: Langhaus mit Wohnteil und Stall, Kühe schauen aus der Stalltür, Hofplatz mit Brunnen und Trog ---------- */
function ortHofStallhaus(){const R=rahmen('Hof mit Stallhaus'),g=R.g;
  R.sch(0,-1.5,11.5,0xc8b48a,.07);R.sch(4.5,1,4.2,0xb8a478,.09);
  /* Langhaus: links Wohnteil mit Tür, rechts Stallteil mit weit offener Stalltür */
  const LH=bhLanghaus(R,0,-8,20,7.2,{luecke:[[-4.4,1.4],[5.2,3.2]]}),h=LH.g,W=LH.W;
  {const zf=W(-4.4);[-1,1].forEach(s=>box(.22,2.6,.4,0x6a3a1a,-4.4+s*.78,1.3,zf,h));box(1.8,.24,.42,0x6a3a1a,-4.4,2.6,zf,h);for(let i=0;i<3;i++)box(.4,.12,.44,i%2?0x3a5a8a:0xc8302a,-4.9+i*.5,2.6,zf+.02,h);box(1.3,2.5,.06,0x1e1610,-4.4,1.25,zf-.18,h);
    const tu=grp(-5.1,0,zf+.1,h);tu.rotation.y=-1.9;box(1.3,2.4,.1,0x7a4a22,.65,1.2,0,tu);[.5,1.9].forEach(y=>box(1.2,.1,.14,0x3a3a3e,.65,y,.03,tu))}
  {const zf=W(5.2);[-1,1].forEach(s=>box(.24,2.6,.42,0x6a3a1a,5.2+s*1.7,1.3,zf,h));box(3.8,.26,.44,0x6a3a1a,5.2,2.6,zf,h);
    const tu=grp(6.9,0,zf+.12,h);tu.rotation.y=1.25;box(1.6,2.4,.1,0x7a4a22,-.8,1.2,0,tu);box(1.5,.1,.14,0x6a4220,-.8,.7,.05,tu).rotation.z=.9;
    box(9,.06,5.6,0xd8b850,5.5,.06,0,h);box(.12,2.7,5.6,dk(0x8a5a32,.8),1,1.35,0,h,true);[3.4,7].forEach(x=>{box(.12,1.2,2.4,0x9a6a3a,x,.6,-.6,h)});
    const k1=kuhM(h);k1.position.set(5.4,0,zf+.2);k1.rotation.y=-Math.PI/2;k1.scale.setScalar(1.15);leben(k1);
    const k2=kuhM(h);k2.position.set(8.6,0,zf-2.2);k2.rotation.y=-1.3;k2.scale.setScalar(1.1);leben(k2);
    for(let i=0;i<5;i++)R.i('sph',4+i*.7,.15,-8+zf+.6+(i%2)*.3,.35,.12,.3,0xd8c060,i)}
  rauch(h,-4,LH.H+3.2,0);rauch(h,-2,LH.H+3.2,.4);
  /* Werkzeug an der Wand: Rechen, Spaten, Sense ohne Blatt */
  [[1.8,.18,0x9a7a4a],[2.4,-.15,0x8a6a3a],[2.9,.1,0xa8845a]].forEach((q,i)=>{const t=box(.07,2.3,.07,q[2],q[0],1.15,-8+W(q[0])+.3,g);t.rotation.z=q[1];if(i===0)box(.6,.06,.08,0x7a5a3a,q[0]-.2,2.25,-8+W(q[0])+.3,g);if(i===1)box(.3,.4,.04,0x8a8a90,q[0]+.17,.2,-8+W(q[0])+.32,g)});
  /* Brunnen mit Grassodendach */
  brunnenM(g,-7.2,1.6,.8,0x5a8a3a);R.k(-7.2,1.6,1.25);
  /* Trog mit Wasser, Kalb trinkt */
  {const p=R.P(6.8,.8);trog(p[0],p[1],R.ry)}wkTier(R,kuhM,6.6,2.5,Math.PI/2,.7,.6);
  /* Misthaufen mit Mistgabel, Bauer gabelt */
  [[12.6,-1.6,1.5,.8],[13.4,-.8,1,.6],[11.9,-2.4,.9,.5]].forEach((q,i)=>R.i('sph',q[0],q[3]*.6,q[1],q[2],q[3],q[2]*.9,[0x6a4a2a,0x5a3e22,0x7a5632][i],i));R.i('sph',12.4,.9,-1.4,.5,.3,.5,0xd8c060);R.k(12.6,-1.6,1.7);
  const bauer=wkR(R,10.6,.4,2.3,0,{bart:1});bhGabel(bauer);armSchwung(bauer,'ar',.9,.5,2.4,0);armSchwung(bauer,'al',.9,.5,2.4,0);
  /* Hackklotz: Mann spaltet Holz, Holzstapel daneben */
  {const p=R.P(-13,-3.4);holzstapel(p[0],p[1],R.ry+Math.PI/2)}cyl(.45,.7,0x8a6038,-10.6,.35,.2,g,true);cyl(.42,.04,0xd8b47a,-10.6,.71,.2,g);R.k(-10.6,.2,.5);
  [[-9.6,-.6,.3],[-11.6,1,1.4],[-9.8,1,2.2],[-11.2,-.8,.8]].forEach(q=>{const s=box(.22,.22,.8,0xc89a5a,q[0],.11,q[1],g);s.rotation.y=q[2]});
  const holz=wkR(R,-10.6,1.5,Math.PI,6,{});{const ax=inHand(holz,0x8a6038,.8,.07);box(.08,.26,.36,0x8a929a,0,-.72,.2,ax)}armSchwung(holz,'ar',1.6,1,2.6,0);armSchwung(holz,'al',1.6,1,2.6,0);
  /* Großmutter spinnt auf der Bank vor der Tür, Katze */
  {const p=R.P(-7,-3.3);stammbank(p[0],p[1],R.ry)}const om=wkR(R,-7.2,-3.1,0,1,{y:.72,sitzt:1,hr:0xd8d0c0,hut:'kopftuch',hutf:0xe8e0cc});{const sp=inHand(om,0xb8946a,.5,.04);cyl(.1,.05,0x8a5a32,0,-.42,.05,sp);bewegt(sp,t=>{sp.rotation.y=t*6})}om.ar.rotation.x=-.6;om.al.rotation.x=-2.2;korbS(g,-5.8,0,-2.9,WK_WOLLE,.6);
  wkTier(R,p=>katzeM(p,0x8a8a8e),-2.6,-3,-.4,1.4,.3);
  /* Bäuerin trägt Wasser vom Brunnen zum Trog, Kind läuft mit dem Hund */
  {const m=wkLaeufer(R,[[-5.2,3.6],[0,4.6],[4.8,3.6],[3,1.6],[-3.6,1.8]],1,0,wko(3,{schuerze:1}));[m.ar,m.al].forEach((a,i)=>{const e=grp(0,-.85,0,a);cyl(.2,.32,0x8a5a32,0,-.12,0,e);cyl(.17,.03,0x4a9ad0,0,.02,0,e)})}
  {const k=wkLaeufer(R,[[-4,6.6],[3.6,7.4],[5,5.2],[-1,5.4]],1.6,0,wko(9,{s:1}));k.ar.rotation.x=-.8}bhTierLauf(R,hundM,[[-3.4,6.4],[4.2,7.2],[5.6,5],[-.4,5.2]],1.6,1.6,1);
  /* Junge trägt Heu in den Stall */
  {const k=wkLaeufer(R,[[12.2,-5.2],[9,-2.8],[4.8,-2.1],[7.8,-3.5],[11.6,-6.4]],.9,0,wko(4,{s:1}));k.ar.rotation.x=-1.5;k.al.rotation.x=-1.5;sph(.45,0xd8c060,0,1.55,.55,k.g,1.3,.7,.8)}
  {const p=R.P(13.4,-8.6);wkHeu(p[0],p[1],.9)}
  /* Karren, Gänse, Hofeinfahrt mit Schnitzpfosten, Flechtzaun an der Seite */
  {const p=R.P(11.6,6.4);wkKarren(p[0],p[1],R.ry+.4)}R.kasten(11.6,6.4,4.4,1.8,.4);wkTier(R,gansM,9.2,2.6,.6,1.1,.4);wkTier(R,gansM,8.4,3.8,2.4,1,.4);
  [-1,1].forEach(s=>{wkPfosten(g,s*3.3,9.4,2.4,0);R.k(s*3.3,9.4,.5)});bhZaun(R,-3.6,9.4,-10.6,7.6);bhZaun(R,3.6,9.4,9.4,8.6);bhZaun(R,-10.6,7.6,-14.6,3.4);
  {const p=R.P(-1,-3.6);sitz(p[0],.05,p[1],1,4,1.4)}
  /* Butterfass: Frau stampft Butter */
  {const m=wkR(R,1.4,-1.4,.5,5,{schuerze:1});const b=grp(1.85,0,-.6,g);cyl(.34,1.1,0x9a6a3a,0,.55,0,b,true);cyl(.36,.06,0x5a4a3a,0,.3,0,b);cyl(.36,.06,0x5a4a3a,0,.85,0,b);const st=grp(0,0,0,b);cyl(.04,1.2,0xb8946a,0,1.5,0,st);cyl(.12,.03,0xf2e8c0,0,1.12,0,st);bewegt(st,t=>{st.position.y=Math.sin(t*3)*.22});armSchwung(m,'ar',1.1,.25,3,0);armSchwung(m,'al',1.1,.25,3,0);R.k(1.85,-.6,.4)}
  [[10.2,4.2,.6],[11,3.4,2.2],[2.6,-2.6,1.4]].forEach(q=>wkTier(R,henneM,q[0],q[1],q[2],1.3,.3));
  /* Vorratshaus auf Pfosten hinter dem Langhaus, Büsche */
  {const v=grp(4.4,0,-14.8,g);[[-1.2,-.9],[1.2,-.9],[-1.2,.9],[1.2,.9]].forEach(p=>{cyl(.14,1.2,0x6a4a32,p[0],.6,p[1],v,true);cyl(.3,.12,0x8a8a84,p[0],1.22,p[1],v)});box(2.9,1.8,2.3,0x8a5a32,0,2.2,0,v,true);for(let i=0;i<5;i++)box(.08,1.8,2.36,0x6a4220,-1.4+i*.7,2.2,0,v);
    [-1,1].forEach(q=>{const d=box(3.5,.26,1.7,0x5a8a3a,0,3.45,q*.65,v,true);d.rotation.x=q*.62});box(3.5,.2,.4,0x4a7a2a,0,3.95,0,v);box(.8,1.3,.06,0x5a3a20,-.6,2.1,1.17,v);const l=leiterB(0,0,0,2);v.add(l);l.position.set(-.6,0,1.9);l.rotation.x=-.35;R.kasten(4.4,-14.8,3,2.4)}
  {const m=wkR(R,2.4,-13.4,-2.2,7,{});m.ar.rotation.x=-1.4;m.al.rotation.x=-1.4;wkSack(m.g,0,0,0xd8c090,.6).position.set(0,1.6,.6)}
  [[-9,-14],[-5,-15.4],[-.6,-15.8],[10,-13.2],[12.8,-11.2],[-13.4,-9]].forEach((q,i)=>{const p=R.P(q[0],q[1]);busch(p[0],p[1],1+(i%3)*.15)});
  bhRand(R,46,12,16.4,(x,z)=>z<-12.5&&Math.abs(x)<11)}

/* ---------- Getreidefeld bei der Ernte: Gerste, teils gemäht, Schnitter mit Sicheln, Hocken, Ochsenkarren ---------- */
function ortGetreidefeld(){const R=rahmen('Getreidefeld bei der Ernte'),g=R.g;
  /* Stoppelfeld und stehende Gerste (links bis lz -5, rechts bis lz -7), Pfad in der Mitte */
  const kante=x=>x<0?-5.2+Math.sin(x*.9)*.35:-7.2+Math.sin(x*.8)*.35,imKreis=(x,z,r)=>x*x+z*z<r*r;
  box(30,.05,15.4,0xd8c27a,0,.03,.3,g);box(2.6,.06,25,0xcdb88c,0,.045,-3.5,g);
  for(let x=-14.4;x<=14.4;x+=.9)for(let z=-6.8;z<=6.6;z+=.9){const xx=x+((z*7)%3)*.12;if(Math.abs(xx)<1.6||z<kante(xx)||!imKreis(xx,z,17.2))continue;R.i('cyl',xx,.15,z,.05,.3,.05,0xc8a850)}
  [[-1,-1.55,-14.6],[1,1.55,14.6]].forEach(q=>{const s=q[0];let n=0;for(let x=q[1];s*x<=s*q[2];x+=s*.62)for(let z=kante(x)-.1;z>-15.6;z-=.62){const xx=x+((Math.round(z*2))%2)*.2*s;if(!imKreis(xx,z,19.6))continue;const hh=1.15+((Math.round(x*7+z*3))%5)*.05;n++;
    R.i('cyl',xx,hh/2,z,.24,hh,.24,n%3?0xd4b450:0xccaa48,0);if(n%2)R.i('blm',xx,hh+.05,z,.27,.16,.27,0xe2c460,0)}});
  /* gelber Kern, damit das Feld dicht wirkt */
  box(12.4,1,9.6,0xc8a848,-8.3,.5,-10.6,g);box(12.4,1,7.6,0xc8a848,8.3,.5,-11.6,g);R.kasten(-8.1,-10.5,13.4,10.2);R.kasten(8.1,-11.5,13.4,8.2);
  /* Mohn und Kornblumen am Feldrand */
  for(let i=0;i<70;i++){const s=i%2?1:-1,x=s*(1.7+((i*37)%120)/10),z=kante(x)+.1-((i*13)%5)/10;if(!imKreis(x,z,15.6))continue;R.i('blm',x,1.05+((i*7)%4)/10,z,.16,.12,.16,i%3?0xd8302a:0x4a6ad8)}
  /* Hocken auf dem Stoppelfeld */
  [[-11,-2.2],[-7.4,.4],[-4.2,-1.4],[-11.6,1.8],[4.6,-4.8],[7.6,-2.4],[11.4,-4.4],[12.6,-2.2],[4.2,3.6],[-7.8,4.8],[-4.2,4.2],[10.6,5.8],[13.2,3.2],[6.4,6.2]].forEach((q,i)=>bhHocke(R,q[0],q[1],1+(i%3)*.06));
  [[-8.6,-3.8,.4],[-6.4,-4.2,1.2],[2.8,-6.4,.2],[8.4,-5.2,.3]].forEach(q=>bhGarbe(g,q[0],0,q[1],q[2],1));
  /* Schnitterinnen und Schnitter mit Sicheln an der Kante */
  [[-10.4,-4.2,0],[-5.4,-3.8,1],[6.2,-5.9,2],[10.6,-6,7]].forEach((q,i)=>{const m=wkR(R,q[0],q[1],Math.PI+(i%2?.2:-.2),q[2],{});bhSichel(m);armSchwung(m,'ar',.8,.55,2.2+i*.3,i);m.al.rotation.x=-1.1;const b=grp(0,-.8,.2,m.al);cyl(.14,.8,0xd8b850,0,.1,0,b)});
  /* Binderin bindet eine Garbe */
  {const m=wkR(R,-8,-1.6,Math.PI*.9,3,{hut:'kopftuch',hutf:0xf2ead8});armSchwung(m,'ar',.9,.35,3,0);armSchwung(m,'al',.9,.35,3,1.6);bhGarbe(g,-7.8,0,-2.7,.2,1)}
  /* Ochsenkarren wird beladen */
  {const k=grp(6,0,.4,g);k.rotation.y=.15;box(3.6,.14,1.8,0x9a6a3a,0,1,0,k,true);[-1,1].forEach(s=>{for(let i=0;i<6;i++)box(.07,.9,.07,0x7a5230,-1.6+i*.64,1.45,s*.9,k);box(3.6,.08,.08,0x7a5230,0,1.9,s*.9,k);const w=cyl(.75,.14,0x6a4220,-.3,.75,s*1.05,k,true);w.rotation.x=Math.PI/2;cyl(.18,.2,0x4a3220,-.3,.75,s*1.1,k).rotation.x=Math.PI/2});
    [-1,1].forEach(s=>box(2.6,.1,.1,0x7a5230,3,.95,s*.42,k));for(let i=0;i<7;i++)bhGarbe(k,-1.3+(i%4)*.75,1.1+Math.floor(i/4)*.42,-.3+(i%2)*.55,Math.PI/2+.1*(i%3),.9);
    const o=bhOchseM(k);o.position.set(4.6,0,0);leben(o);const st=wkFig(-.4,.3,-Math.PI/2,wko(5,{y:1.08}),k);st.al.rotation.x=-2.6;armSchwung(st,'ar',2.4,.3,2,0);R.kasten(7,.6,9.4,2.6,.15)}
  {const m=wkR(R,4.6,-1.8,.4,2,{});const gb=bhGabel(m,1.6);bhGarbe(gb,0,-1.95,0,0,.7);armSchwung(m,'ar',1.6,.9,1.6,0);armSchwung(m,'al',1.6,.9,1.6,0)}
  /* Kinder sammeln Ähren, Frau bringt Wasser */
  wkLaeufer(R,[[-12.4,-.8],[-9.4,2.6],[-5.8,2.4],[-9.6,.9]],.5,0,wko(9,{s:1,korb:1}));
  {const k=wkR(R,-4.6,.9,-2.2,4,{s:1,sitzt:1});armSchwung(k,'ar',1,.4,3,0);korbS(g,-5.3,0,1.6,0xd8b850,.6)}
  {const m=wkLaeufer(R,[[-2.4,5],[-2.4,-2.6],[-4.2,-3.2],[-2,-1.8],[-2,4.6]],.8,0,wko(7,{}));const kr=grp(0,-.8,.15,m.ar);gefaess(kr,0,-.3,0,.7,0x9a6a42);m.ar.rotation.x=-.3}
  /* Vögel auf den Hocken und über dem Feld, Hase am Rand */
  [[-7.4,.4,2],[12.6,-2.2,0],[-11.6,1.8,4]].forEach((q,i)=>{const p=R.P(q[0],q[1]);sitz(p[0],1.85,p[1],i*2,q[2],1.4)});
  {const p=R.P(0,-8);flieger(p[0],p[1],9,8,0,.35,0x3a3a3a,0x5a5a5a);flieger(p[0]+3,p[1]-2,7,10,2,.3,SV[2][0],SV[2][1])}
  wkTier(R,haseM,14.6,-3.6,2.4,1.2,.3);
  /* Mittagspause unter der Eiche: Decke, Brot, Milchkrug */
  {const p=R.P(-13.4,6.4);baum(p[0],p[1],0,.85)}box(2.4,.04,1.6,0x3a5a8a,-10.8,.08,5.6,g);box(2.4,.05,.2,0xc8302a,-10.8,.09,5.6,g);
  {const m=wkR(R,-11.6,5.2,.6,6,{sitzt:1,bart:1});m.ar.rotation.x=-1.2;sph(.18,0xc8904a,0,-.85,.1,m.ar,1.4,.8,1)}{const m=wkR(R,-10,6.2,-2.4,9,{s:1,sitzt:1});armSchwung(m,'ar',1.6,.5,2,0)}{const m=wkR(R,-10.2,4.8,-.6,1,{sitzt:1,hut:'kopftuch',hutf:0xf2ead8});m.al.rotation.x=-.9}
  gefaess(g,-10.8,0,5.8,.6,0x9a6a42);[[-11.2,5.9],[-10.6,5.3]].forEach(q=>sph(.22,0xc8904a,q[0],.2,q[1],g,1.3,.7,1));korbS(g,-9.6,0,5.4,0xc8904a,.5);
  /* Binder an der Hocke, Krähen auf den Stoppeln */
  {const m=wkR(R,8.4,4.4,-.6,0,{});armSchwung(m,'ar',.9,.35,3,0);armSchwung(m,'al',.9,.35,3,1.5)}
  [[-6,2.6,0],[3.6,-.2,1],[10.4,-1,2]].forEach((q,i)=>{const p=R.P(q[0],q[1]);sitz(p[0],.05,p[1],i*2,3,1.4)});
  for(let i=0;i<26;i++){const s=i%2?1:-1,z=6.8-((i*31)%220)/10;R.i('blm',s*(15.4+((i*7)%5)/10),.42,z,.6,.4,.5,0x4f9a3e,i);if(i%2)R.i('blm',s*15.2,.7,z+.4,.14,.1,.14,BLF[i%6])}
  /* vorne: Lesesteinhaufen, Hecke, Eberesche, Krähen und Hase */
  [[7.6,10.4,.9],[8.4,11,.7],[7.2,11.2,.6],[8,10.8,.5],[8.8,10.2,.55],[7.8,10.6,.45]].forEach((q,i)=>R.i('sph',q[0],q[2]*.55+(i>3?.5:0),q[1],q[2],q[2]*.7,q[2]*.9,[0x9aa0a6,0x8a8a84,0xa8a49a][i%3],i));R.k(7.9,10.7,1.3);
  {const p=R.P(12.6,10.6);baum(p[0],p[1],5,.8,0x6aa83a)}[[4.8,13.6],[10.4,13.4],[-5.6,13.8],[-9.4,12.2],[-12.6,9.8]].forEach((q,i)=>{const p=R.P(q[0],q[1]);busch(p[0],p[1],.9+(i%2)*.2)});
  {const p=R.P(-7,9.6);sitz(p[0],.05,p[1],1,3,1.4);sitz(p[0]+1.2,.05,p[1]-.6,2.4,3,1.4)}wkTier(R,haseM,-4.6,11.4,.4,1.2,.3);
  bhWiese(R,0,9,8.6,90,(x,z)=>Math.abs(x)<2.2||z<7.8,[0xd8302a,0x4a6ad8,0xffffff,0xffd45e]);
  bhRand(R,40,15.6,18,(x,z)=>z<-4)}

/* ---------- Schafweide: Weide mit Flechtzaun und Steinwall, viele Schafe, Schafschur, Hirtenkind, Hütehund, Unterstand ---------- */
function ortSchafweide(){const R=rahmen('Schafweide'),g=R.g,CZ=-1.5,RR=12.5;
  R.sch(0,CZ,RR+.2,0x86b85a,.06);
  bhRing(R,0,CZ,RR,22,Math.PI/2,3.6,a=>Math.sin(a)<-.2?'stein':'zaun');
  /* Tor in der Lücke: zwei Pfosten und ein offener Torflügel */
  [-1,1].forEach(s=>{cyl(.14,1.6,0x6a4a32,s*1.9,.8,CZ+RR-.15,g,true);R.k(s*1.9,CZ+RR-.15,.25)});{const t=grp(1.9,0,CZ+RR-.15,g);t.rotation.y=-1.7;for(let k=0;k<3;k++)box(1.8,.1,.06,0x9a7a4a,-.9,.4+k*.35,0,t);box(.08,1.2,.08,0x8a6a3a,-1.7,.6,0,t)}
  /* Unterstand mit Raufe hinten */
  {const u=grp(0,0,-10.4,g);[[-2.6,-.9],[2.6,-.9],[-2.6,.9],[2.6,.9]].forEach((p,i)=>{cyl(.13,i<2?2.2:2.7,0x6a4a32,p[0],i<2?1.1:1.35,p[1],u,true);R.k(p[0],-10.4+p[1],.2)});const d=box(6,.35,2.6,0x5a8a3a,0,2.6,0,u,true);d.rotation.x=.22;box(6,.22,2.7,0x6a4a32,0,2.4,0,u).rotation.x=.22;
    for(let i=0;i<6;i++)box(.95,1.8,.1,i%2?0x8a6038:0x7a5230,-2.5+i,.9,-.95,u);box(4,.08,.08,0x6a4a32,0,1.5,-.6,u);for(let i=0;i<9;i++)box(.05,.8,.05,0x6a4a32,-1.8+i*.45,1.15,-.6,u);sph(1,0xd8c060,0,1.4,-.75,u,1.9,.4,.3);R.kasten(0,-11.1,5.6,1.2)}
  {const p=R.P(-5.6,-9.4);trog(p[0],p[1],R.ry+.4)}
  /* Herde: weiß, braun, schwarz, Lämmer */
  const F=[WK_WOLLE,WK_WOLLE,0x8a6a48,WK_WOLLE,0x3a3430,WK_WOLLE,0xd8d0bc,0x8a6a48];
  [[2.8,.4,2.2],[-6,-4.6,.3],[-3.4,-7.4,1.4],[-8.2,-1.2,2.8],[2.6,-7.4,.9],[4,-2.2,3.6],[1.4,-10.1,Math.PI/2],[-1.6,-10,Math.PI/2],[9.4,-1.6,2.1],[-4.4,1.4,-2.6]].forEach((q,i)=>(i%3===0?wkTier:bhStill)(R,p=>wkSchafM(p,F[i%8]),q[0],q[1],q[2],1.15,.7));
  [[-5,-3.2,.5],[-2.4,-6.4,2],[3.6,-8.8,1.2],[1.4,-1.2,2.6]].forEach((q,i)=>(i%2?bhStill:wkTier)(R,p=>wkSchafM(p,i%2?WK_WOLLE:0xf2ece0),q[0],q[1],q[2],.65,.4));
  bhTierLauf(R,p=>wkSchafM(p,0x8a6a48),[[6,-8.6],[8.8,-5.6],[7,-3],[5.4,-5.6]],.45,2,1.15);
  bhTierLauf(R,hundM,[[-1.6,6.6],[2,7.4],[2.6,3.6],[-.6,2.6]],1.5,0,1.05);
  /* Schafschur: Schaf liegt still, Frau schert mit der Schere, Helfer hält, Wollhaufen */
  wkTier(R,p=>wkSchafM(p,0xf2ece0),5.6,3.4,.4,1.15,.7);
  {const s=wkR(R,6.2,2,-.3,1,{sitzt:1,hut:'kopftuch',hutf:0x3a5a8a});const sc=inHand(s,0x8a8a90,.3,.04);box(.04,.3,.04,0x9aa0a6,.06,-.3,.05,sc).rotation.z=.4;armSchwung(s,'ar',1,.3,5,0);s.al.rotation.x=-1.2}
  {const s=wkR(R,4,4.4,2.2,0,{bart:1});s.ar.rotation.x=-1.1;s.al.rotation.x=-1.1}
  [[7.6,3.8,.7],[8.2,4.6,.5],[7.4,4.8,.45]].forEach((q,i)=>R.i('sph',q[0],q[2]*.6,q[1],q[2],q[2]*.7,q[2],i?0xf2ece0:WK_WOLLE,i));R.k(7.8,4.3,.9);korbS(g,8.4,0,2.6,WK_WOLLE,.8);R.k(8.4,2.6,.4);
  /* Hirtenkind mit Stab, Kind trägt Wolle zur Großmutter vor dem Zaun */
  {const k=wkR(R,-3.6,5.2,.4,4,{s:1,bart:0});const st=inHand(k,0x8a6a3a,2.2,.06);k.ar.rotation.x=-.5;armSchwung(k,'al',.6,.6,3,0)}
  {const k=wkLaeufer(R,[[4.2,6.6],[1,9.4],[1,13],[-5,12.6],[-5.8,13.8],[-.6,14],[-.8,9.2],[2.6,5.6]],.9,0,wko(9,{s:1}));k.ar.rotation.x=-1.3;k.al.rotation.x=-1.3;sph(.4,WK_WOLLE,0,1.5,.55,k.g,1.2,.8,.9)}
  {const p=R.P(-7.4,13);stammbank(p[0],p[1],R.ry+.4)}{const om=wkR(R,-7.4,12.9,.4+Math.PI,7,{y:.72,sitzt:1,hr:0xd8d0c0});const sp=inHand(om,0xb8946a,.5,.04);cyl(.1,.05,0x8a5a32,0,-.42,.05,sp);bewegt(sp,t=>{sp.rotation.y=t*6});om.al.rotation.x=-2.2;om.ar.rotation.x=-.6;korbS(g,-9,0,12.4,WK_WOLLE,.7);R.k(-9,12.4,.4)}
  /* Mann flickt den Flechtzaun von außen */
  {const m=wkR(R,-11.2,6.2,2.17,2,{});const hm=inHand(m,0x8a6a3a,.6,.06);box(.24,.2,.4,0x8a6038,0,-.6,.05,hm);armSchwung(m,'ar',1.3,.6,3.2,0);R.i('box',-12.6,.1,5.4,.12,.1,1.6,0x9a7a4a,.7);R.i('box',-12.8,.2,5.6,.12,.1,1.6,0x8a6a3a,.5)}
  {const p=R.P(-1.9,CZ+RR);sitz(p[0],1.65,p[1],0,0,1.4)}
  bhWiese(R,0,CZ,11.5,120,(x,z)=>(x>3&&x<9&&z>1&&z<6)||z<-9,[0xffffff,0xffd45e,0xffffff,0xb06ae0]);
  bhRand(R,40,13.4,16.2,(x,z)=>x<-5&&z>10)}

/* ---------- Ziegen und Hühner: Ziegengehege mit Kletterbrett, Hühnerstall auf Pfosten, Melken, Füttern ---------- */
function ortZiegenHuehner(){const R=rahmen('Ziegen und Hühner'),g=R.g;
  R.sch(0,-1.5,7.6,0xc8b88a,.07);box(5.2,.04,7,0x9ab85a,-4.8,.1,-2.5,g);
  /* Ziegengehege aus Flechtzaun, Zugang zur Mitte */
  bhZaun(R,-7.4,1,-7.4,-6);bhZaun(R,-7.4,-6,-2.2,-6);bhZaun(R,-2.2,-6,-2.2,-3.6);bhZaun(R,-2.2,-.6,-2.2,1);bhZaun(R,-2.2,1,-7.4,1);
  /* Kletterstein mit Brett, Ziege oben */
  sph(1.3,0x9aa0a6,-5.6,.6,-4.2,g,1.1,.75,1).castShadow=true;R.k(-5.6,-4.2,1.3);{const b=grp(-4.5,.75,-2.75,g);b.rotation.y=.53;const q=grp(0,0,0,b);q.rotation.x=.65;box(.7,.1,2.6,0x9a6a3a,0,0,0,q);for(let i=0;i<5;i++)box(.7,.07,.08,0x6a4220,0,.08,-1+i*.5,q)}
  {const t=wkTier(R,p=>ziegeM(p,0xf2eee4),-5.7,-4.3,.8,1.15,0);t.position.y=1.5}
  wkTier(R,p=>ziegeM(p,0x8a6a48),-6.2,-.6,-.6,1.15,.55);bhStill(R,p=>ziegeM(p,0x3a3430),-3.4,-4.5,Math.PI/2,1.15,.55);bhStill(R,p=>ziegeM(p,0xe8dcc8),-6.4,-2.2,1.4,.7,.35);
  {box(1.6,.4,.5,0x8a5a32,-3.6,.2,-5.6,g,true);sph(.8,0xd8c060,-3.6,.5,-5.6,g,1,.3,.3);R.kasten(-3.6,-5.6,1.6,.5)}
  /* Melkerin mit Ziege vor dem Gehege */
  hocker(g,-4.4,2.1,.4);wkTier(R,p=>ziegeM(p,0xf2eee4),-4.8,3.4,Math.PI,1.15,.55);
  {const m=wkR(R,-4.4,2.1,.2,1,{y:.25,sitzt:1,hut:'kopftuch',hutf:0xc8302a});armSchwung(m,'ar',1.1,.25,5,0);armSchwung(m,'al',1.1,.25,5,Math.PI);R.k(-4.4,2.1,.5);const e=grp(-4.6,0,2.9,g);cyl(.24,.4,0x8a5a32,0,.2,0,e);cyl(.2,.03,0xf6f4ee,0,.41,0,e);cyl(.07,1.6,0x6a4a32,-6,.8,4.2,g,true);R.k(-6,4.2,.2)}
  /* Hühnerstall auf Pfosten mit Leiter */
  {const s=grp(4.6,0,-5.4,g);[[-1.1,-.8],[1.1,-.8],[-1.1,.8],[1.1,.8]].forEach(p=>cyl(.1,1.3,0x6a4a32,p[0],.65,p[1],s,true));box(2.6,1.4,1.9,0x9a6a3a,0,1.95,0,s,true);for(let i=0;i<5;i++)box(.08,1.4,1.95,0x7a4a22,-1.2+i*.6,1.95,0,s);
    [-1,1].forEach(q=>{const d=box(3,.24,1.4,0x5a8a3a,0,2.95,q*.55,s,true);d.rotation.x=q*.6});box(3,.2,.4,0x4a7a2a,0,3.35,0,s);box(.5,.6,.06,0x1e1610,.5,1.8,.96,s);
    const l=box(.5,.06,2.4,0x9a6a3a,.5,.68,2,s);l.rotation.x=.5;for(let i=0;i<6;i++)box(.5,.05,.06,0x6a4220,.5,.25+i*.18,2.95-i*.34,s);R.kasten(4.6,-5.4,2.8,2.2);
    const hn=henneM(s);hn.position.set(.5,.66,2.1);hn.rotation.y=-Math.PI/2;hn.scale.setScalar(1.2);leben(hn);const hh=hahnM(s);hh.position.set(-.6,3.4,0);hh.scale.setScalar(.95);leben(hh)}
  /* Hühner picken, Kind füttert, Körner am Boden */
  [[3,-2.4,.5],[5.6,-2.6,2.4],[3.6,-3.6,-1],[6.8,-1.6,1.8]].forEach((q,i)=>(i%2?bhStill:wkTier)(R,henneM,q[0],q[1],q[2],1.3,.3));
  bhTierLauf(R,henneM,[[2.4,-1],[5.6,-.6],[7,.8],[5,1.8],[4.6,.2]],.5,0,1.3);
  for(let i=0;i<24;i++){const a=i*2.4,q=.4+(i%6)*.25;R.i('sph',4+Math.cos(a)*q,.06,-1.6+Math.sin(a)*q,.05,.04,.05,0xe0c060)}
  {const k=wkR(R,3.2,.8,Math.PI*.85,9,{s:1});armSchwung(k,'ar',1.5,.6,2,0);const s=grp(0,-.8,.2,k.al);k.al.rotation.x=-1;cyl(.2,.25,0xc9a46a,0,0,0,s)}
  /* Mädchen sammelt Eier in den Korb */
  {korbS(g,7.2,0,-3.4,0xf6f2e8,.8);R.k(7.2,-3.4,.45);const m=wkR(R,7.6,-4.6,-.6,3,{s:1});m.ar.rotation.x=-1.2;sph(.1,0xf6f2e8,0,-.85,.08,m.ar,1,1.3,1)}
  /* Mann bringt Heu für die Ziegen */
  {const m=wkLaeufer(R,[[-.6,-.8],[.4,-6.6],[2.4,-7.2],[1.6,-1.2]],.8,0,wko(6,{}));m.ar.rotation.x=-1.4;m.al.rotation.x=-1.4;sph(.5,0xd8c060,0,1.5,.6,m.g,1.3,.7,.8)}
  /* Wassertrog, Futterrinne, Eimer */
  {const p=R.P(.6,-8.6);trog(p[0],p[1],R.ry,0x4aa3d8)}
  {const p=R.P(6.4,2.6);sitz(p[0],.05,p[1],2,2,1.4)}
  /* Sandbad der Hühner, Wanne mit Gänsen, Futtersack */
  R.sch(4.8,4.4,1.3,0xe2d2a0,.1);wkTier(R,henneM,4.4,4.2,1,1.2,0);bhStill(R,henneM,5.3,4.8,3.4,1.2,.5);
  {const w=grp(6.2,0,6.6,g);cyl(1,.4,0x8a5a32,0,.2,0,w,true);cyl(.9,.04,0x4aa3d8,0,.4,0,w);R.k(6.2,6.6,1)}wkTier(R,gansM,7.4,5.6,2.2,1.1,.45);wkTier(R,gansM,5.2,7.6,-.6,1.05,.45);
  wkSack(g,3.2,6.6,0xd8c090,.8);R.k(3.2,6.6,.4);korbS(g,3.8,0,7.4,0xe0c060,.6);
  bhWiese(R,0,0,9.6,90,(x,z)=>Math.hypot(x,z+1.5)<7.8||(x<-2&&z>5)||Math.abs(x)<2.6&&z>3,[0xffffff,0xffd45e,0xf47ab0]);
  bhRand(R,34,8.2,10.2,(x,z)=>x<-2&&z>5)}

/* ---------- Bienenkörbe: geflochtene Körbe auf einer Bank unter einem Schutzdach, Imkerin, Honig, Blumenwiese ---------- */
function ortBienenkoerbe(){const R=rahmen('Bienenkörbe'),g=R.g;
  R.sch(0,-1,8.6,0x86b85a,.06);
  /* Schutzdach mit Rückwand, Bank mit fünf Körben */
  {const d=grp(0,0,-5.6,g);[[-4.2,.8,2.9],[4.2,.8,2.9],[-4.2,-.8,2.2],[4.2,-.8,2.2],[0,.8,2.9]].forEach(p=>cyl(.12,p[2],0x6a4a32,p[0],p[2]/2,p[1],d,true));const r=box(9.2,.26,2.4,0xc8a860,0,2.6,-.1,d,true);r.rotation.x=-.4;box(9.2,.12,.16,0x7a5230,0,2.95,.9,d);
    for(let i=0;i<9;i++)box(1,1.8,.1,i%2?0x8a6038:0x7a5230,-4+i,.9,-.85,d);[-3,0,3].forEach(x=>{box(.2,.6,.6,0x6a4220,x,.3,0,d)});box(8.6,.12,.9,0x9a6a3a,0,.66,0,d);
    [-3.4,-1.7,0,1.7,3.4].forEach((x,i)=>bhKorb(d,x,.74,0,.95+(i%2)*.08));R.kasten(0,-5.8,8.8,2)}
  /* Bienen fliegen um die Körbe und über die Wiese */
  [[-3.4,-4.4,1.2,1.4],[0,-4,1.4,1.6],[3.4,-4.4,1.2,1.3],[-1.7,-4.6,.9,1.1],[1.7,-4.2,1,1.9],[-2.6,-3.4,1.6,2],[-2,-1,2.4,1.2],[2.6,1.2,2,1.1],[-4.4,2,1.8,1],[1,-2.4,1.6,1.8],[5,-2,1.4,1.4]].forEach((q,i)=>{const p=R.P(q[0],q[1]);biene(p[0],p[1],q[2],q[3],i*.8,i===5)});
  /* Tisch mit Honigtöpfen und Waben */
  {const t=tischL(g,4.4,-1.6,2.2,1.1,0x9a6a3a,.2);[[-.7,-.2,0xe8b030],[-.25,.25,0xd8a020],[.25,-.25,0xe8b030]].forEach(q=>{const p=gefaess(t,q[0],1.01,q[1],.55,0x9a6a42);cyl(.14,.04,q[2],0,.38,0,p)});
    for(let i=0;i<3;i++){const w=box(.55,.04,.4,0xe8b030,.65,1.04+i*.05,.05,t);w.rotation.y=i*.3}box(.2,.2,.2,0xf2e0a0,.9,1.12,-.35,t);R.kasten(4.4,-1.6,2.4,1.3,.2)}
  /* Imkerin hält eine Wabe, Kind nascht Honig */
  {const m=wkR(R,2.6,-2.6,1.3,1,{hut:'kopftuch',hutf:0xf2ead8,schuerze:1});const w=inHand(m,0xe8b030,.1,.04);box(.5,.4,.04,0xe8b030,0,-.3,.1,w);box(.52,.06,.06,0x8a6038,0,-.08,.1,w);armSchwung(m,'ar',1.3,.15,1.5,0);m.al.rotation.x=-1}
  {const k=wkR(R,5.8,-.2,-2.6,4,{s:1});armSchwung(k,'ar',1.8,.6,2.2,0);k.al.rotation.x=-1;gefaess(grp(0,-.85,.15,k.al),0,-.2,0,.4,0x9a6a42)}
  /* Imker trägt einen Bienenkorb */
  {const m=wkLaeufer(R,[[-5,-2.4],[-1.4,-3.4],[1,-2.8],[-1,-.6],[-4.2,-.4]],.7,0,wko(0,{bart:1}));m.ar.rotation.x=-1.3;m.al.rotation.x=-1.3;const kg=grp(0,1.3,.55,m.g);bhKorb(kg,0,0,0,.7)}
  /* Großvater auf der Bank, Mädchen pflückt Blumen */
  {const p=R.P(-5.4,1.2);stammbank(p[0],p[1],R.ry+1.3)}{const m=wkR(R,-5.4,1.2,1.3,8,{y:.72,sitzt:1,bart:1,bartf:0xf2f2f2,hr:0xd8d0c0});R.k(-5.4,1.2,.5);m.ar.rotation.x=-1;gefaess(grp(0,-.85,.15,m.ar),0,-.2,0,.45,0x9a6a42)}
  {const k=wkR(R,-3.4,4.2,-.4,9,{s:1,sitzt:1});armSchwung(k,'ar',.9,.5,1.8,0);korbS(g,-2.7,0,4.8,0xf47ab0,.5)}
  /* Blumenwiese ringsum, Wasserschale für die Bienen */
  bhWiese(R,0,-1,8.4,160,(x,z)=>(Math.abs(x)<2.6&&z>1.6)||(x>3.6&&z>.8&&z<4.8)||(z<-4.4)||(x>2.8&&z<0&&z>-3)||(x<-1.6&&z>5.4));
  {const p=R.P(-1.6,1.6);cyl(.5,.2,0x9a948a,-1.6,.1,1.6,g,true);cyl(.42,.03,0x4aa3d8,-1.6,.2,1.6,g);R.k(-1.6,1.6,.5);[0,1.6,3.2].forEach(a=>sph(.1,0x8a8a84,-1.6+Math.cos(a)*.25,.24,1.6+Math.sin(a)*.25,g))}
  /* Wachs schmelzen: Topf auf dem Dreibein über kleiner Glut, Kerzen auf dem Brett */
  feuer(...R.P(5.2,2.6),.42);{const t=grp(5.2,0,2.6,g);[0,2.09,4.19].forEach(a=>{const s=cyl(.05,1.7,0x2a2a2e,Math.cos(a)*.55,.8,Math.sin(a)*.55,t);s.rotation.set(Math.sin(a)*.32,0,-Math.cos(a)*.32)});cyl(.36,.5,0x3a3a40,0,1.05,0,t);cyl(.32,.04,0xf2d870,0,1.31,0,t)}
  {const m=wkR(R,6.6,3.6,-2.2,3,{hut:'kopftuch',hutf:0xc89a30});const r=inHand(m,0x8a6038,1.1,.05);armSchwung(m,'ar',1,.3,2,0)}
  {const b=box(1.4,.5,.5,0x8a6038,6.8,.25,1.4,g,true);for(let i=0;i<5;i++)cyl(.06,.5,0xf6eec0,6.3+i*.25,.75,1.4,g);R.kasten(6.8,1.4,1.4,.5)}
  falter(...R.P(2,3),2,1.4,0,0xf6d030);falter(...R.P(-3,-2),2.4,1.6,2,0xf08a2a);
  bhRand(R,28,8,9.6,(x,z)=>x<-1&&z>6)}

/* ---------- Dreschplatz mit Handmühle: gestampfter Platz, Dreschflegel, Worfeln, Drehmühle aus zwei Steinen ---------- */
function ortDreschplatz(){const R=rahmen('Dreschplatz mit Handmühle'),g=R.g;
  R.sch(0,-1.5,7.8,0xc8b88a,.07);R.sch(0,-2,4.6,0xd8c49a,.1);for(let i=0;i<22;i++){const a=i/22*6.283;R.i('sph',Math.cos(a)*4.7,.12,-2+Math.sin(a)*4.7,.3,.18,.26,[0x9aa0a6,0x8a8a84][i%2],i)}
  /* Stroh und Ähren auf der Tenne, Garben in der Mitte */
  for(let i=0;i<70;i++){const a=i*2.4,q=3.9*Math.sqrt((i+.5)/70);R.i('box',Math.cos(a)*q,.13,-2+Math.sin(a)*q,.9,.04,.12,i%3?0xe2c460:0xd0b050,a)}
  [[-.6,-1.4,.3],[.7,-2.4,1.2],[-.4,-3,2.4],[.6,-1,2],[0,-2,.9]].forEach(q=>bhGarbe(g,q[0],.1,q[1],q[2],1));R.k(0,-2,1.3);
  /* drei Drescher mit Flegeln */
  [[-2.7,-.8,0],[2.6,-.9,5],[.3,-5.1,7]].forEach((q,i)=>{const m=wkR(R,q[0],q[1],Math.atan2(-q[0],-2-q[1]),q[2],{});bhFlegel(m,i*2.1);armSchwung(m,'ar',1.75,.75,3,i*2.1);armSchwung(m,'al',1.75,.75,3,i*2.1)});
  /* Worflerin: wirft das Korn im flachen Korb hoch, die Spreu fliegt fort */
  {const m=wkR(R,-6.2,-3.4,Math.PI/2,3,{hut:'kopftuch',hutf:0xf2ead8});const b=grp(-.47,-.85,.35,m.ar);b.rotation.x=1.3;cyl(.6,.1,0xc9a46a,0,0,0,b);cyl(.5,.04,0xd8b850,0,.06,0,b);armSchwung(m,'ar',1.3,.35,4,0);armSchwung(m,'al',1.3,.35,4,0);
    const sp=grp(-5.2,1.6,-3.4,g),S=[0,1,2,3,4,5].map(i=>sph(.07,0xf2e8c0,0,0,0,sp,1.6,.5,1));bewegt(sp,t=>{S.forEach((p,i)=>{const f=(t*.5+i/6)%1;p.position.set((i%3-1)*.3*f,f*1.4+Math.sin(t*3+i)*.15,-f*2.6)})});wkSack(g,-6.6,-1.8,0xd8c090,.9);R.k(-6.6,-1.8,.5)}
  /* Handmühle: Unterstein fest, Läuferstein dreht sich, Müllerin dreht, Mehl */
  {const mu=grp(5.6,0,1,g);box(1.6,.4,1.6,0x8a6038,0,.2,0,mu,true);cyl(.62,.22,0x8a8a84,0,.51,0,mu,true);box(1.5,.03,1.5,0xf6f2e8,0,.41,0,mu);const ls=grp(0,.73,0,mu);cyl(.6,.22,0x9a9a92,0,0,0,ls);cyl(.12,.24,0x5a5a56,0,0,0,ls);cyl(.04,.6,0x8a6038,.42,.4,0,ls);bewegt(ls,t=>{ls.rotation.y=t*2.4});
    R.i('con',4.4,.2,1.6,.4,.36,.4,0xf6f4ee);R.k(5.6,1,1.1);const sch=grp(4.6,0,2.2,g);cyl(.35,.2,0x9a6a42,0,.1,0,sch);cyl(.3,.04,0xf6f4ee,0,.2,0,sch)}
  {const m=wkR(R,6.8,2,-2.3,1,{sitzt:1,y:.25});hocker(g,6.8,2,.4);R.k(6.8,2,.5);armSchwung(m,'ar',1.4,.45,2.4,0);m.al.rotation.x=-.9}
  /* Säcke voll Korn, Kind füllt mit der Schaufel, Kind fegt */
  [[6.6,-3.2],[7.4,-2.4],[7.6,-3.6],[6.9,-4.3]].forEach((q,i)=>wkSack(g,q[0],q[1],[0xd8c090,0xc8b078][i%2],1,i));R.kasten(7.2,-3.3,2,2.4);
  {const k=wkR(R,5.4,-4,1.2,4,{s:1});const s=inHand(k,0x8a6038,.6,.05);box(.3,.05,.3,0x9a7a4a,0,-.6,.15,s);armSchwung(k,'ar',1,.5,2.4,0)}
  {const k=wkR(R,2.4,3.4,-.8,9,{s:1});const b=inHand(k,0x8a6a3a,1,.05);cone(.2,.55,0xc8a050,0,-1.15,.05,b);armSchwung(k,'ar',.6,.5,3,0)}
  /* Garbenstapel und Strohhaufen */
  for(let i=0;i<8;i++)bhGarbe(g,-4.6+(i%4)*.25,(Math.floor(i/4))*.45,-7.2+(i%4)*.55,1.4,1.05);R.kasten(-4.3,-6.4,2.2,2.8,.2);
  [[4.6,-7.2,1.4],[5.6,-6.4,1],[3.8,-6.6,.9]].forEach((q,i)=>R.i('sph',q[0],q[2]*.45,q[1],q[2],q[2]*.75,q[2],i?0xe2c460:0xd8b850,i));R.k(4.6,-6.9,1.6);
  /* Mann trägt einen Sack zum Hof */
  {const m=wkLaeufer(R,[[-2.8,3.4],[-7,1.6],[-8.2,-.4],[-4.8,1.4]],.9,0,wko(10,{s:1.3}));m.ar.rotation.x=-2.6;m.al.rotation.x=-2.6;wkSack(m.g,0,0,0xd8c090,.7).position.set(0,2.6,-.1)}
  /* Huhn pickt Körner, Spatz */
  wkTier(R,henneM,1.6,1.4,2.6,1.3,.3);{const p=R.P(-2,2.2);sitz(p[0],.05,p[1],1,2,1.4)}
  /* Strohhaufen, Kinder hüpfen hinein */
  [[-6.2,5,1.5],[-5.2,5.8,1],[-7,4.2,.9]].forEach((q,i)=>R.i('sph',q[0],q[2]*.4,q[1],q[2],q[2]*.6,q[2],i?0xe2c460:0xd8b850,i));R.k(-6.2,5,1.6);
  {const w=grp(-6,0,4.8,g);const k=wkFig(0,0,1.2,wko(14,{s:1}),w);k.al.rotation.x=-2.6;k.ar.rotation.x=-2.6;bewegt(w,t=>{w.position.y=.6+Math.abs(Math.sin(t*2.6))*1.1})}
  {const k=wkR(R,-4,6.2,-2,7,{s:1});armSchwung(k,'ar',2.4,.4,4,0);armSchwung(k,'al',2.4,.4,4,1)}
  [[3.6,4.2,1],[4.6,5.4,2.8]].forEach(q=>wkTier(R,henneM,q[0],q[1],q[2],1.3,.3));
  bhWiese(R,0,0,9.8,80,(x,z)=>Math.hypot(x,z+1.5)<8||Math.abs(x)<2.6&&z>3);
  bhRand(R,32,8.2,10,(x,z)=>false)}

/* ---------- Gemüsegarten mit Flechtzaun: Beete mit Kohl, Erbsen, Bohnen an Stangen, Zwiebeln, Rüben, Vogelscheuche ---------- */
function ortGemuesegarten(){const R=rahmen('Gemüsegarten mit Flechtzaun'),g=R.g,CZ=-1,RR=10;
  R.sch(0,CZ,RR,0x9a8a5a,.06);box(3,.05,18,0xcdb88c,0,.1,0,g);
  bhRing(R,0,CZ,RR,24,Math.PI/2,3.6);
  [-1,1].forEach(s=>{cyl(.14,1.7,0x6a4a32,s*1.95,.85,CZ+RR-.1,g,true);R.k(s*1.95,CZ+RR-.1,.25)});{const t=grp(-1.95,0,CZ+RR-.1,g);t.rotation.y=-1.3;for(let k=0;k<4;k++)box(1.8,.1,.07,0x9a7a4a,.9,.35+k*.3,0,t);box(.08,1.2,.08,0x8a6a3a,1.7,.75,0,t)}
  /* Beete (erhöht, mit Brettkante) */
  const beet=(x0,x1,z0,z1)=>{const cx=(x0+x1)/2,cz=(z0+z1)/2,w=Math.abs(x1-x0),d=Math.abs(z1-z0);box(w,.32,d,0x6a4a30,cx,.16,cz,g);[-1,1].forEach(s=>{box(w+.1,.38,.08,0x9a7a4a,cx,.19,cz+s*d/2,g);box(.08,.38,d,0x9a7a4a,cx+s*w/2,.19,cz,g)});R.kasten(cx,cz,w,d);return[cx,cz,w,d]};
  const fuell=(B,fn,dx,dz)=>{for(let x=B[0]-B[2]/2+dx/2;x<B[0]+B[2]/2;x+=dx)for(let z=B[1]-B[3]/2+dz/2;z<B[1]+B[3]/2;z+=dz)fn(x,z)};
  const L1=beet(-6.2,-1.6,3.4,5.6),L2=beet(-8,-1.6,-.1,2.1),L3=beet(-8,-1.6,-3.6,-1.4),L4=beet(-6.6,-1.6,-7.1,-4.9),R1=beet(1.6,6.2,3.4,5.6),R2=beet(1.6,8,-.1,2.1),R3=beet(1.6,8,-3.6,-1.4),R4=beet(1.6,6.6,-7.1,-4.9);
  /* Kohl */
  fuell(L1,(x,z)=>{R.i('sph',x,.55,z,.42,.32,.42,0x7ab060);R.i('sph',x,.62,z,.26,.24,.26,0xa8d888)},.95,1.05);
  fuell(R3,(x,z)=>{R.i('sph',x,.55,z,.42,.32,.42,0x7a5a9a);R.i('sph',x,.62,z,.26,.24,.26,0x9a7ab8)},.95,1.05);
  /* Erbsen an Reisig */
  fuell(L2,(x,z)=>{R.i('cyl',x,.85,z,.03,1.1,.03,0x8a6a3a);R.i('blm',x,.9,z,.32,.45,.28,0x5aa848,x);R.i('sph',x+.12,1.1,z+.1,.06,.09,.06,0x9ad070);R.i('blm',x-.1,1.25,z,.08,.08,.08,0xffffff)},.6,.7);
  /* Zwiebeln */
  fuell(L3,(x,z)=>{R.i('sph',x,.4,z,.14,.12,.14,(Math.round(x*3)%2)?0xe8d8b0:0xa04a6a);R.i('con',x,.65,z,.04,.5,.04,0x5a9a48)},.45,.55);
  /* Lauch */
  fuell(L4,(x,z)=>{R.i('cyl',x,.55,z,.07,.5,.07,0xe8eed8);R.i('con',x,1,z,.12,.6,.12,0x3a8a5a)},.5,.55);
  /* Rüben */
  fuell(R1,(x,z)=>{R.i('sph',x,.36,z,.16,.1,.16,(Math.round(z*3)%2)?0xb8405a:0xf2ead8);R.i('blm',x,.55,z,.24,.22,.2,0x4a9a44,x*3)},.55,.6);
  /* Bohnen an Stangen (Zelte aus Stangen) */
  for(let i=0;i<3;i++){const x=2.7+i*2.1,z=1;const b=grp(x,.32,z,g);[0,1.57,3.14,4.71].forEach(a=>{const s=cyl(.05,2.8,0x8a6a3a,Math.cos(a)*.42,1.3,Math.sin(a)*.42,b);s.rotation.set(Math.sin(a)*.3,0,-Math.cos(a)*.3)});for(let k=0;k<14;k++){const a=k*1.9,f=.5*(1-k/16),y=.7+k*.16;R.i('blm',x+Math.cos(a)*f,y,z+Math.sin(a)*f,.3,.26,.3,k%2?0x3f9a3e:0x5aa848,k)}for(let k=0;k<6;k++){const a=k*1.1+.5;R.i('sph',x+Math.cos(a)*.42,.9+k*.22,z+Math.sin(a)*.42,.05,.2,.05,0x8ac060)}for(let k=0;k<3;k++)R.i('blm',x+Math.cos(k*2)*.45,1.1+k*.4,z+Math.sin(k*2)*.45,.09,.08,.09,0xe0605a)}
  /* Dill und Kerbel */
  fuell(R4,(x,z)=>{R.i('cyl',x,.65,z,.03,.7,.03,0x5a9a48);R.i('blm',x,1.02,z,.22,.06,.22,(Math.round(x*2)%2)?0xe8d040:0xffffff)},.5,.55);
  /* Vogelscheuche am Ende des Wegs, Ärmel wehen */
  {const v=grp(0,0,-8.6,g);cyl(.08,2.8,0x7a5a3a,0,1.4,0,v,true);box(1.8,.08,.08,0x7a5a3a,0,2.2,0,v);box(.8,1,.3,0x9a3a2a,0,1.85,0,v);sph(.32,0xd8c090,0,2.65,0,v);cyl(.5,.06,0xc8a860,0,2.92,0,v);cone(.3,.4,0xc8a860,0,3.1,0,v);[-.1,.1].forEach(x=>sph(.04,0x2a2a2a,x,2.7,.28,v));
    [-1,1].forEach(s=>{const a=grp(s*.4,2.2,0,v);const st=box(.6,.3,.32,0x3a5a8a,s*.3,0,0,a);bewegt(a,t=>{a.rotation.x=Math.sin(t*2.4+s)*.25})});const ba=box(.6,.08,.04,0xc8302a,.5,2.4,.2,v);R.k(0,-8.6,.4)}
  /* Gärtnerin hackt, Gärtner gießt, Kinder ernten, Frau pflückt Bohnen */
  {const m=wkR(R,-5,-.75,Math.PI-.3,3,{schuerze:1});bhHacke(m);armSchwung(m,'ar',1,.6,2,0);armSchwung(m,'al',1,.6,2,0)}
  {const m=wkR(R,5,-.75,Math.PI,0,{bart:1});const e=grp(0,-.85,.2,m.ar);const k=cyl(.22,.36,0x8a5a32,0,-.1,0,e);m.ar.rotation.x=-1.3;bewegt(m.ar,t=>{m.ar.rotation.x=-1.3-Math.sin(t*.8)*.15});
    const W=grp(5,0,-1.95,g),T=[0,1,2,3,4].map(i=>sph(.05,0x6ec0ea,0,0,0,W,1,1.6,1));bewegt(W,t=>{T.forEach((p,i)=>{const f=(t*1.6+i/5)%1;p.position.set((i%3-1)*.12,1.4-f*1.05,(i%2)*.1)})})}
  {const k=wkR(R,-4.4,6.2,Math.PI,9,{s:1,sitzt:1});armSchwung(k,'ar',1.2,.4,2.6,0);korbS(g,-5.3,0,6.5,0x7ab060,.6)}
  {const m=wkR(R,4.4,2.8,Math.PI,5,{});m.al.rotation.x=-2.4;armSchwung(m,'ar',2.2,.3,2.2,0);korbS(g,3.4,0,2.8,0x7ab050,.55)}
  wkLaeufer(R,[[-3,6.6],[3,6.6],[3.2,7.6],[-3.2,7.6]],.8,0,wko(4,{s:1,korb:1}));
  /* Wasserfass, Komposthaufen hinter dem Zaun, Vögel */
  wkFass(g,5.4,6.2,.9);R.k(5.4,6.2,.45);
  [[7.4,-8.6,1.2],[8.2,-7.8,.9]].forEach((q,i)=>R.i('sph',q[0],q[2]*.4,q[1],q[2],q[2]*.6,q[2],i?0x6a5a2a:0x5a4a2a,i));R.k(7.7,-8.3,1.3);
  {const p=R.P(0,-8.6);sitz(p[0],3.3,p[1],1,3,1.4);flieger(p[0],p[1],6,7,1,.4,0x3a3a3a,0x5a5a5a)}
  {const p=R.P(-6,-5.8);sitz(p[0],.4,p[1],2,0,1.3)}
  bhRand(R,36,10.6,12.2)}

function etappeBauern(){ortHofStallhaus();ortGetreidefeld();ortSchafweide();ortZiegenHuehner();ortBienenkoerbe();ortDreschplatz();ortGemuesegarten()}
/* ---------- Teil dorf.js ---------- */
/* ==================== Gebiet Dorf (Westen, 7 Orte, Kürzel df) ==================== */
/* Lokale Koordinaten je Ort: +z zeigt zum Stichweg (Eingang). Der Streifen |x|<2.5 vom Eingang bis etwa zur Mitte bleibt frei. */
const DF_BODEN=0xcdbb8e,DF_LEHMB=0xa8875e,DF_HOLZ=0x8a5a32,DF_HOLZD=0x6a4220,DF_SODE=[0x5a8a3a,0x5f903c,0x56863a,0x62943f,0x5a8a3a,0x66963f,0x54843a,0x6a9a44];
const DF_RINGGEO=new THREE.TorusGeometry(.12,.07,5,8),DF_HALB=new THREE.SphereGeometry(1,16,8,0,Math.PI*2,0,Math.PI/2),DF_GEO={};
/* Blickrichtung einer Figur von (x,z) nach (tx,tz) */
function dfBlick(x,z,tx,tz){return Math.atan2(tx-x,tz-z)}
/* Punkt in einer gedrehten Untergruppe (Mitte cx,cz, Drehung ry) in Ortskoordinaten */
function dfQ(cx,cz,ry,dx,dz){const c=Math.cos(ry),s=Math.sin(ry);return[cx+dx*c+dz*s,cz-dx*s+dz*c]}
/* Blumen, Gras und Steine am Rand eines Orts (instanziert) */
function dfRand(R,n,r0,r1,ohne){for(let i=0;i<n;i++){const a=i/n*6.283+i*.37,q=r0+(r1-r0)*((i*7)%10)/10,x=Math.cos(a)*q,z=Math.sin(a)*q;if(ohne&&ohne(x,z))continue;if(Math.abs(x)<3&&z>0)continue;const p=R.P(x,z);if(imSee(p[0],p[1],.6)||wegAbstand(p[0],p[1])<.6)continue;
  if(i%3===0){R.i('blm',x,.38,z,.13,.1,.13,BLF[i%6]);R.i('cyl',x,.19,z,.03,.38,.03,0x3f9a46)}else if(i%3===1)R.i('con',x,.3,z,.09,.6,.09,0x4aa040);else R.i('sph',x,.14,z,.28,.18,.24,0x9aa0a6,i)}}
/* Balken zwischen zwei Punkten (lokal) */
function dfBalken(par,a,b,d,col){const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],L=Math.hypot(dx,dy,dz),s=box(d,d,L,col,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,par);s.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),new THREE.Vector3(dx/L,dy/L,dz/L));return s}
/* Giebeldreieck (fest, mit Dicke d), Spitze oben */
function dfDreieck(par,w,h,d,col,x,y,z,ry){const k=w.toFixed(2)+'|'+h.toFixed(2)+'|'+d;let ge=DF_GEO[k];if(!ge){const s=new THREE.Shape();s.moveTo(-w/2,0);s.lineTo(w/2,0);s.lineTo(0,h);s.lineTo(-w/2,0);ge=new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:false});ge.translate(0,0,-d/2);DF_GEO[k]=ge}
  const m=new THREE.Mesh(ge,mat(col));m.position.set(x,y,z);m.rotation.y=ry||0;m.castShadow=true;par.add(m);return m}
/* Flammen (bewegt) */
function dfFlammen(par,x,y,z,s,n){const g=grp(x,y,z,par),fl=[];n=n||3;for(let i=0;i<n;i++){const a=i*2.4,q=i?.22*s:0,h=(i?.75:1.1)*s,f=new THREE.Mesh(gCone,new THREE.MeshBasicMaterial({color:[0xff7a20,0xffc040,0xffa030][i%3]}));f.scale.set(.3*s,h,.3*s);f.position.set(Math.cos(a)*q,h/2,Math.sin(a)*q);g.add(f);fl.push([f,h])}
  g.userData.keep=1;bewegt(g,t=>{fl.forEach((p,i)=>{const k=1+Math.sin(t*8+i*2.1)*.2;p[0].scale.y=p[1]*k;p[0].position.y=p[1]*k/2})});return g}
/* Glut (leuchtet, flackert) */
function dfGlut(par,x,y,z,sx,sy,sz){const m=new THREE.Mesh(gSph,new THREE.MeshBasicMaterial({color:0xff6a18}));m.scale.set(sx,sy,sz);m.position.set(x,y,z);par.add(m);m.userData.keep=1;bewegt(m,t=>{m.scale.y=sy*(1+Math.sin(t*6)*.25)});return m}
/* Dach wird durchsichtig, wenn die Spielfigur darunter steht (Rechteck in Ortskoordinaten) */
function dfDurchsicht(R,mats,x0,z0,x1,z1,teil){const c=Math.cos(R.ry),s=Math.sin(R.ry);teil.userData.keep=1;bewegt(teil,()=>{if(typeof spieler==='undefined'||!spieler)return;const dx=spieler.position.x-R.x,dz=spieler.position.z-R.z,lx=dx*c-dz*s,lz=dx*s+dz*c,ziel=(lx>x0&&lx<x1&&lz>z0&&lz<z1)?.1:1;
  if(mats[0].opacity===ziel)return;mats.forEach(m=>{m.opacity+=(ziel-m.opacity)*.2;if(Math.abs(m.opacity-ziel)<.02)m.opacity=ziel;m.depthWrite=m.opacity>.95});const sch=mats[0].opacity>.5;teil.traverse(o=>{if(o.isMesh)o.castShadow=sch})})}
/* eigenes Material für Dächer, die durchsichtig werden können */
function dfTMat(col,vc){return new THREE.MeshLambertMaterial({color:vc?0xffffff:col,vertexColors:!!vc,transparent:true,opacity:1,side:THREE.DoubleSide})}
/* Satteldach aus zwei Platten mit eigenem Material (für dfDurchsicht): w Länge (x), d Tiefe (z), y0 Traufe, a Neigung */
function dfSattel(par,w,d,y0,a,col){const m=dfTMat(col),m2=dfTMat(dk(col,.8)),g=grp(0,0,0,par),h=d/2*Math.tan(a),l=d/2/Math.cos(a)+.4;[-1,1].forEach(s=>{const q=grp(0,y0+h/2,s*d/4,g);q.rotation.x=s*a;const r=new THREE.Mesh(gBox,m);r.scale.set(w+.8,.24,l);r.castShadow=true;q.add(r);for(let k=0;k<4;k++){const st=new THREE.Mesh(gBox,m2);st.scale.set(w+.84,.06,.14);st.position.set(0,.13,-l/2+.5+k*(l-1)/3);q.add(st)}});
  const f=new THREE.Mesh(gBox,m2);f.scale.set(w+.8,.22,.5);f.position.set(0,y0+h+.03,0);g.add(f);return{g,mats:[m,m2],h}}
/* gewölbtes Grassoden-Dach eines Langhauses als ein Netz (Vertex-Farben); L Länge, hw0/hw1 halbe Breite Mitte/Ende, yE Traufe an der Wand, H Höhe, ov/oe Überstand; liefert Netz, Material und Höhenfunktion Y(x,z) */
function dfDach(par,L,hw0,hw1,yE,H,ov,oe,farben,giebelF){const p=1.8,hwu=x=>{const u=Math.min(1,Math.abs(x)/(L/2));return hw0-(hw0-hw1)*u*u},
  Y=(x,z)=>{const hw=hwu(x),half=hw+ov,vw=hw/half,v=Math.min(1,Math.abs(z)/half),u=Math.min(1.1,Math.abs(x)/(L/2));return yE-H*(1-Math.pow(vw,p))+H*(1-Math.pow(v,p))+.35*Math.pow(u,4)};
  const P=[],C=[],I=[],NU=30,NV=20,X=L/2+oe,col=new THREE.Color(),hs=(a,b)=>{const s=Math.sin(a*12.9898+b*78.233)*43758.5453;return s-Math.floor(s)};
  for(let i=0;i<=NU;i++)for(let j=0;j<=NV;j++){const x=-X+2*X*i/NU,half=hwu(x)+ov,v=-1+2*j/NV,z=v*half;P.push(x,Y(x,z),z);col.setHex(farben[Math.floor(hs(i,j)*farben.length)]);if(j===0||j===NV)col.multiplyScalar(.8);C.push(col.r,col.g,col.b)}
  for(let i=0;i<NU;i++)for(let j=0;j<NV;j++){const a=i*(NV+1)+j,b=a+NV+1;I.push(a,a+1,b,b,a+1,b+1)}
  /* Giebelfelder aus Brettern an beiden Enden */
  col.setHex(giebelF);[-1,1].forEach(s=>{const xs=s*(L/2-.05),n0=P.length/3;P.push(xs,yE-.05,0);C.push(col.r,col.g,col.b);const K=14;for(let k=0;k<=K;k++){const z=-hw1+2*hw1*k/K;P.push(xs,Y(xs,z)-.08,z);C.push(col.r,col.g,col.b)}for(let k=0;k<K;k++)I.push(n0,n0+1+k,n0+2+k)});
  const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(P,3));G.setAttribute('color',new THREE.Float32BufferAttribute(C,3));G.setIndex(I);G.computeVertexNormals();
  const M=dfTMat(0xffffff,1),m=new THREE.Mesh(G,M);m.castShadow=true;par.add(m);return{m,M,Y,hwu}}
/* senkrechter Gewichtswebstuhl: steht vorne (+z) für die Weberin, lehnt nach hinten; fb Stofffarben */
function dfWebstuhl(par,x,z,ry,s,fb){const g=grp(x,0,z,par);g.rotation.y=ry||0;g.scale.setScalar(s||1);const l=grp(0,0,-.3,g);l.rotation.x=-.2;const W=2.8,H=3.7;fb=fb||[0x3a5a8a,0xc8b078,0x9a3a2a];
  [-1,1].forEach(q=>box(.2,H,.2,0x7a5230,q*W/2,H/2,0,l,true));const ob=cyl(.14,W+.5,0x8a6038,0,H-.25,.05,l);ob.rotation.z=Math.PI/2;
  for(let i=0;i<7;i++)box(W-.5,.2,.06,fb[i%fb.length],0,H-.5-i*.2,.08,l);
  for(let i=0;i<12;i++)box(.025,1.75,.025,0xe8e0cc,-W/2+.35+i*(W-.7)/11,1.45,.02,l);
  const tr=cyl(.06,W+.2,0x8a6038,0,1.6,.14,l);tr.rotation.z=Math.PI/2;const tr2=cyl(.05,W+.1,0x7a5230,0,1.05,-.1,l);tr2.rotation.z=Math.PI/2;
  for(let i=0;i<12;i++)mesh(DF_RINGGEO,0x9a8a78,-W/2+.35+i*(W-.7)/11,.5,i%2?.07:-.07,1,1,1,l);
  /* Stützen nach hinten */[-1,1].forEach(q=>{const st=box(.12,2.2,.12,0x6a4a32,q*W/2,1.0,-.75,g);st.rotation.x=.55});return g}
/* Handspindel an der rechten Hand (dreht sich), Wollrocken in der linken Hand */
function dfSpinnt(m,phase){m.ar.rotation.x=-.9;const h=grp(0,-.8,.1,m.ar);h.rotation.x=.9;box(.02,.55,.02,0xf2ead8,0,-.27,0,h);const sp=grp(0,-.6,0,h);cyl(.03,.55,0x8a6038,0,-.2,0,sp);cyl(.11,.07,0x9a8a78,0,-.38,0,sp);sph(.09,0xf2ead8,0,-.05,0,sp,1,1.2,1);bewegt(sp,t=>{sp.rotation.y=t*9+(phase||0)});
  m.al.rotation.x=-2.3;const r=grp(0,-.8,.1,m.al);r.rotation.x=1.2;cyl(.035,1.1,0x7a5230,0,-.2,0,r);sph(.22,0xf2ead8,0,.3,0,r,1,1.4,1);return sp}
/* Wollknäuel-Korb, Stoffstapel */
function dfStoffStapel(par,x,z,n,ry){const g=grp(x,0,z,par);g.rotation.y=ry||0;for(let i=0;i<n;i++)box(1.1-(i%2)*.06,.16,.8,WK_STOFF[(i*3+1)%8],0,.08+i*.16,0,g);return g}

/* ---------- Langhaus des Dorfältesten: großes Langhaus mit gebogenen Wänden und gewölbtem Grassodendach, begehbar ---------- */
function ortLanghaus(){const R=rahmen('Langhaus des Dorfältesten'),g=R.g,HZ=-4,L=30,HW0=6,HW1=4.8,YE=3.6,HH=4.3,OV=.9,OE=.7;
  R.sch(0,0,18,DF_BODEN,.07);
  const h=grp(0,0,HZ,g),hk=(x,z,r)=>R.k(x,z+HZ,r),hl=(a,b,c,d,r)=>R.linie(a,b+HZ,c,d+HZ,r);
  const D=dfDach(h,L,HW0,HW1,YE,HH,OV,OE,DF_SODE,0x8a5a2a),hwu=D.hwu;
  /* Fußboden aus gestampftem Lehm */
  mesh(gDisc,0x9a7a56,0,.09,0,L/2-.3,.06,HW0-.4,h).receiveShadow=true;
  /* gebogene Bohlenwände mit rotem Band, Türen vorne (Mitte) und hinten */
  const wand=(xs,s)=>{for(let i=0;i<xs.length-1;i++){const xa=xs[i],xb=xs[i+1],za=s*hwu(xa),zb=s*hwu(xb),l=Math.hypot(xb-xa,zb-za),ry=Math.atan2(-(zb-za),xb-xa),mx=(xa+xb)/2,mz=(za+zb)/2;
    box(l+.1,YE,.34,DF_HOLZ,mx,YE/2,mz,h,true).rotation.y=ry;box(l+.12,.28,.38,0xa8402a,mx,YE-.5,mz,h).rotation.y=ry;box(l+.12,.12,.38,0xd8a840,mx,YE-.78,mz,h).rotation.y=ry;hl(xa,za,xb,zb,.32)}};
  wand([-15,-13,-11,-9,-7,-5,-3,-1.5],1);wand([1.5,3,5,7,9,11,13,15],1);wand([-15,-13,-11,-9,-7,-5,-3,-1,1,3,5,6.8],-1);wand([9.2,11,13,15],-1);
  [-1,1].forEach(s=>{box(.34,YE,2*HW1,DF_HOLZ,s*15,YE/2,0,h,true);box(.38,.28,2*HW1,0xa8402a,s*15,YE-.5,0,h);hl(s*15,-HW1,s*15,HW1,.32)});
  /* Türrahmen mit geschnitztem Sturz, offene Türflügel */
  [[0,1,1.5],[8,-1,1.2]].forEach(q=>{const x=q[0],s=q[1],z=s*hwu(x);[-1,1].forEach(k=>box(.36,3.5,.5,0x7a4a24,x+k*q[2],1.75,z,h,true));box(2*q[2]+.5,.4,.55,0x7a4a24,x,3.55,z,h);for(let i=0;i<5;i++)box(.3,.3,.58,i%2?0xc8302a:0x3a5a8a,x-.9*q[2]+i*.45*q[2],3.55,z,h);
    const t=box(1.3,3.2,.12,0x9a6a3a,x+q[2]-.1,1.6,z-s*.7,h);t.rotation.y=Math.PI/2;hl(x+q[2]-.1,z-s*1.35,x+q[2]-.1,z,.15)});
  /* Steinplatten vor der Tür */
  for(let i=0;i<5;i++)R.i('sph',(i%2?.5:-.4),.06,2.9+i*1.4,.7,.07,.55,0x9a948a,i);
  /* Drachenköpfe und Windbretter an beiden Giebeln, Rauch aus dem Dachloch */
  [-1,1].forEach(s=>{const xe=s*(L/2+OE-.1),half=HW1+OV,top=D.Y(xe,0);[-1,1].forEach(q=>{const pts=[0,.35,.7,1].map(v=>[xe,D.Y(xe,q*v*half*.97)+.16,q*v*half*.97]);for(let i=0;i<3;i++)dfBalken(h,pts[i],pts[i+1],.22,0xb8642a)});
    wkDrache(h,xe-s*.3,top-.35,0,.85,s>0?0:Math.PI,0x8a5a2a)});
  const RL=new THREE.Mesh(gBox,dfTMat(0x6a4a32));{const ry=D.Y(0,0);RL.scale.set(1.6,.3,1.2);RL.position.set(0,ry+.02,0);h.add(RL);rauch(h,.3,ry+.5,0)}
  /* Dach wird durchsichtig, wenn man drinnen steht */
  dfDurchsicht(R,[D.M,RL.material],-15.4,HZ-HW0-.3,15.4,HZ+HW0+.3,D.m);
  /* dachtragende Pfosten mit Querbalken */
  [-11.2,-6,6,11.2].forEach(x=>{const y=D.Y(x,3)-.05;[-3,3].forEach(z=>{cyl(.2,y,DF_HOLZD,x,y/2,z,h,true);hk(x,z,.32)});box(.26,.3,6.4,DF_HOLZD,x,y-.3,0,h)});
  /* Langfeuer in der Mitte: Steinkranz, Glut, Flammen, Kessel am Dreibein */
  for(let i=0;i<14;i++){[-1,1].forEach(s=>R.i('sph',-4.6+i*.7,.16,HZ+s*.85,.38,.22,.3,[0x8a8f96,0x9aa0a6,0x7a7e84][i%3],i))}[-1,1].forEach(s=>[-.4,.4].forEach(z=>R.i('sph',s*5,.16,HZ+z,.34,.22,.34,0x8a8f96)));
  box(9.2,.08,1.4,0x3a2a20,0,.12,0,h);for(let i=0;i<6;i++){const k=cyl(.12,1.3,0x3a2a1a,-3.6+i*1.4,.24,(i%2-.5)*.4,h);k.rotation.z=Math.PI/2;k.rotation.y=.4*(i%2?1:-1)}
  dfGlut(h,0,.16,0,4.2,.1,.55);dfFlammen(h,-2.6,.15,0,1,3);dfFlammen(h,2,.15,.1,.85,2);hl(-5,0,5,0,.95);
  {const t=grp(-2.6,0,0,h);[0,2.09,4.19].forEach(a=>{const b=cyl(.05,2.9,0x2a2a2e,Math.cos(a)*.75,1.35,Math.sin(a)*.75,t);b.rotation.set(Math.sin(a)*.27,0,-Math.cos(a)*.27)});box(.03,.7,.03,0x3a3a3e,0,2.3,0,t);cyl(.5,.6,0x2a2a2e,0,1.65,0,t);cyl(.46,.04,0xc8a060,0,1.94,0,t);sph(.5,0x2a2a2e,0,1.4,0,t,1,.5,1)}
  const ko=wkR(R,-2.6,HZ+1.75,Math.PI,1,{schuerze:1});const lo=inHand(ko,0x8a6038,1.1,.06);armSchwung(ko,'ar',1.25,.3,2.2,0);
  /* Bänke an den Wänden mit Fellen und Decken */
  const bank=(xs,s)=>{for(let i=0;i<xs.length-1;i++){const xa=xs[i],xb=xs[i+1],za=s*(hwu(xa)-.78),zb=s*(hwu(xb)-.78),l=Math.hypot(xb-xa,zb-za),ry=Math.atan2(-(zb-za),xb-xa),mx=(xa+xb)/2,mz=(za+zb)/2;
    box(l+.05,.55,1.15,0x9a6a3a,mx,.28,mz,h,true).rotation.y=ry;box(l-.3,.06,.95,[0x8a6a48,0xa8845a,0x9a3a2a,0x3a5a8a,0x6a4e34][(i+(s>0?0:2))%5],mx,.58,mz,h).rotation.y=ry;hl(xa,za,xb,zb,.62)}};
  bank([-12.4,-11,-9,-7,-5,-3,-1.7],1);bank([1.7,3,5,7,9,11,12.4],1);bank([-12.4,-11,-9,-7,-5,-3,-2.3],-1);bank([2.3,4,6.5],-1);bank([9.5,11,12.4],-1);
  /* Ehrensitz mit zwei Schnitzpfosten, der Dorfälteste */
  {const z=-(HW0-1.05);box(3.8,.75,1.7,0x7a4a24,0,.38,z,h,true);box(2.6,1.7,.25,0x8a5a2a,0,1.6,z-.65,h);for(let i=0;i<5;i++)box(.42,.16,.28,i%2?0xc8302a:0xd8a840,-.9+i*.45,2.3,z-.62,h);box(2.4,.08,1.2,0x9a3a2a,0,.79,z+.05,h);
    [-1,1].forEach(s=>{const p=grp(s*1.65,0,z+.1,h);box(.45,3.4,.45,0x8a5a2a,0,1.7,0,p,true);for(let i=0;i<4;i++)box(.5,.14,.5,i%2?0xc8302a:0x3a5a8a,0,.9+i*.6,0,p);wkDrache(p,0,3.35,-.15,.4,-Math.PI/2,0x8a5a2a)});hl(-2,z,2,z,.85);
    const al=wkR(R,0,HZ+z+.1,0,0,{sitzt:1,y:.78,bart:1,bartf:0xf2f2f2,hr:0xe8e8e0,j:0x9a2a2a,h:0x3a3a4a});armSchwung(al,'ar',.7,.35,1.3,0);
    const fr=wkR(R,2.6,HZ+z+1.5,-.5,3,{hr:0xd8d0c0,j:0x3a5a8a});fr.al.rotation.x=-.8;wkTier(R,hundM,-1.3,HZ+z+1.9,.4,.9,0)}
  /* Webstuhl am Westende, Weberin */
  dfWebstuhl(h,-13.4,0,Math.PI/2,1,[0x3a5a8a,0xe8e0cc,0xc89a30]);hl(-13.6,-1.6,-13.6,1.6,.7);
  const we=wkR(R,-11.4,HZ+.2,-Math.PI/2,5,{});armSchwung(we,'ar',1.9,.35,1.6,0);armSchwung(we,'al',1.7,.3,1.6,1.5);korbS(h,-11.6,0,-1.7,WK_WOLLE,.8);hk(-11.6,-1.7,.4);
  /* Familie beim Essen am Ostende */
  {const tx=8.6,tz=0;box(2.6,.1,1.2,0x9a6a3a,tx,.8,tz,h,true);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(q=>box(.1,.8,.1,DF_HOLZD,tx+q[0]*1.15,.4,tz+q[1]*.5,h));
    [[-.7,0,0xc8a060],[.2,.1,0xe8e0cc],[.9,-.1,0xc8a060]].forEach(q=>{cyl(.22,.12,0x8a5a32,tx+q[0],.91,tz+q[1],h);cyl(.18,.03,q[2],tx+q[0],.98,tz+q[1],h)});cyl(.32,.06,0xd8a860,tx-.1,.88,tz+.35,h);gefaess(h,tx+.4,.85,tz-.3,.55,0x7a7a74);
    [[-.6,-1.15,0,2,{}],[.7,-1.15,0,7,{}],[-.6,1.15,Math.PI,9,{s:1}],[.7,1.15,Math.PI,6,{s:1}]].forEach((q,i)=>{hocker(h,tx+q[0],tz+q[1]+(q[1]<0?-.15:.15),.5);const m=wkFig(tx+q[0],HZ+tz+q[1],q[2],wko(q[3],Object.assign({sitzt:1,y:.5},q[4])),g);armSchwung(m,'ar',1.5,.45,1.8+i*.3,i*1.7)});hk(tx,tz,1.9)}
  /* Vorräte am Ostende: Fässer, Säcke, Kisten, Kräuter und Zwiebeln am Balken */
  [[13.3,-2.6],[13.6,-1.6],[12.9,2.8]].forEach(q=>wkFass(h,q[0],q[1],.9));[[13.4,.2,0xd8c090],[13.7,1.1,0xc8b078],[12.9,-.6,0xd8c090]].forEach(q=>wkSack(h,q[0],q[1],q[2],.85));wkKiste(h,13.2,1.9,1.1,Math.PI/2,0x7a4a28);hl(13.3,-3.2,13.3,3.2,.95);
  for(let i=0;i<6;i++){const y=D.Y(11.2,3)-.45;box(.02,.6,.02,0x6a5a3a,11.2,y-.3,-2+i*.8,h);sph(.16,i%2?0xd8c8a0:0x6a8a3a,11.2,y-.7,-2+i*.8,h,1,1.3,1)}
  /* Spinnerin auf der Bank, Kind beim Feuer, Katze Frida */
  {const sm=wkR(R,-6.5,HZ+hwu(-6.5)-.95,Math.PI,8,{sitzt:1,y:.56,hr:0xd8d0c0});sm.al.rotation.x=0;dfSpinnt(sm,0);R.k(-6.5,HZ+hwu(-6.5)-.95,.4)}
  const ki=wkR(R,3.8,HZ-1.9,-.3,4,{s:1,sitzt:1});ki.ar.rotation.x=-1.2;bewegt(ki.ar,t=>{ki.ar.rotation.x=-1.1-Math.sin(t*2.5)*.3});
  wkTier(R,p=>katzeM(p,0x6a6a6e),4.4,HZ+1.6,-1.2,1.3,.3);
  /* draußen vorne: Holzhacker, Holzstapel, Kinder mit Ball, Hund, alte Frau auf der Bank, Wasserträgerin */
  {const p=R.P(-13.5,8);holzstapel(p[0],p[1],R.ry+.3)}cyl(.55,.8,0x7a5230,-9,.4,9,g,true);cyl(.5,.04,0xd8b47a,-9,.81,9,g);cyl(.22,.7,0xc8945a,-9,1.15,9,g);R.k(-9,9,.6);
  for(let i=0;i<9;i++)R.i('box',-10.6+(i%3)*.5+(i*.13)%.3,.1+(i>5?.18:0),10.4+Math.floor(i/3)*.35,.6,.16,.16,i%2?0xc8945a:0xb08050,i*.7);
  const hz=wkR(R,-9,10.4,Math.PI,2,{});const ax=inHand(hz,0x6a4a32,1,.08);box(.08,.24,.34,0x9aa4ae,0,-.95,.18,ax);armSchwung(hz,'ar',2,.9,3.2,0);armSchwung(hz,'al',2,.9,3.2,0);
  {const k1=wkR(R,-5.2,14.2,Math.PI/2,4,{s:1}),k2=wkR(R,5.4,13.6,-Math.PI/2,9,{s:1}),ba=sph(.28,0xc8302a,0,1.4,14,g);ba.userData.keep=1;
    bewegt(ba,t=>{const u=(Math.sin(t*1.4)+1)/2;ba.position.set(-4.5+9.2*u,1.6+Math.sin(u*Math.PI)*2.4,14.1-.6*u)});[k1,k2].forEach((k,i)=>{bewegt(k.ar,t=>{k.ar.rotation.x=-1.8-Math.sin(t*1.4+(i?Math.PI:0))*.7});bewegt(k.al,t=>{k.al.rotation.x=-1.8-Math.sin(t*1.4+(i?Math.PI:0))*.7})})}
  wkTier(R,hundM,-3.4,11.4,.5,1.05,.5);
  {const p=R.P(9.5,8.6);stammbank(p[0],p[1],R.ry)}const om=wkR(R,9.1,8.6,0,7,{sitzt:1,y:.62,hr:0xe8e8e0});dfSpinnt(om,1);
  wkFass(g,12.6,3.6,1);R.k(12.6,3.6,.55);cyl(.42,.04,0x4a8ab8,12.6,1.02,3.6,g);
  {const w=wkLaeufer(R,[[4,3.6],[11,3.6],[11.4,6.2],[4.6,6.4]],1.1,0,wko(11,{}));const j=grp(0,1.85,0,w.g);box(2.2,.1,.1,0x7a5230,0,0,0,j);[-1,1].forEach(s=>{box(.02,.7,.02,0x6a5a3a,s*1.05,-.35,0,j);cyl(.22,.4,0x8a5a32,s*1.05,-.85,0,j)});w.al.rotation.x=-.4;w.ar.rotation.x=-.4}
  /* Blumen und Kräuter am Haus */
  for(let i=0;i<26;i++){const s=i<13?-1:1,x=s*(2.3+(i%13)*.95),z=hwu(x)+HZ+.85+(i%2)*.3;if(Math.abs(x)>14)continue;if(i%2)R.i('blm',x,.4,z,.16,.12,.16,BLF[i%6]);R.i('con',x+.2,.3,z,.12,.6,.12,0x4a9a40)}
  wkTier(R,henneM,-6.2,6.6,.8,1.3,.3);wkTier(R,henneM,-7.4,5.6,2.6,1.3,.3);
  /* hinten: Vorratshaus auf Stelzen, Holzstapel, Ziege, Kind, Fässer */
  {const sp=grp(-7,0,-15,g);sp.rotation.y=.15;[[-1.3,-1.1],[1.3,-1.1],[-1.3,1.1],[1.3,1.1]].forEach(q=>{cyl(.16,1.3,DF_HOLZD,q[0],.65,q[1],sp,true);cyl(.32,.15,0x8a8f96,q[0],1.35,q[1],sp)});box(3.2,2,2.8,0x8a5a32,0,2.45,0,sp,true);box(.9,1.4,.06,0x5a3a20,0,2.3,1.42,sp);giebel(sp,3.2,2.8,3.45,0x5a8a3a,0x8a5a32,.62);{const q=R.P(-6.8,-13.2);leiterB(q[0],q[1],R.ry+.15,1.6)}R.kasten(-7,-15,3.4,3,.15)}
  {const p=R.P(9,-14.5),q=R.P(12.5,-12);holzstapel(p[0],p[1],R.ry+1.5);holzstapel(q[0],q[1],R.ry+1.3)}
  wkTier(R,p=>ziegeM(p,0xe8e0d0),3.4,-14.6,.4,1.2,.6);cyl(.07,1,DF_HOLZD,2,.5,-15.4,g,true);R.k(2,-15.4,.15);
  const kz=wkR(R,4.9,-13.4,-2.3,14,{s:1});kz.ar.rotation.x=-1.4;sph(.12,0x6a9a44,0,-.85,.1,grp(0,0,0,kz.ar));
  [[-1.5,-12],[-.6,-12.6]].forEach(q=>{wkFass(g,q[0],q[1],.9);R.k(q[0],q[1],.5)});wkTier(R,henneM,-3,-16,1.4,1.3,.3);
  {const p=R.P(-16.5,-10);baum(p[0],p[1],0,1.15)}{const p=R.P(16.6,-11);baum(p[0],p[1],5,1.05,0x7ab846)}{const p=R.P(-17.5,5.5);baum(p[0],p[1],3,1)}
  {const p=R.P(-11,-17);busch(p[0],p[1],1.2)}{const p=R.P(14,-16.5);busch(p[0],p[1],1.1)}
  dfRand(R,64,15.5,18.6,(x,z)=>x>10&&z>8)}

/* Grubenhaus: kleine, in den Boden eingetiefte Hütte mit Erdwall und Dach fast bis zum Boden; Tür vorne (+z); offen: eine Dachseite fehlt, man sieht hinein */
function dfGrubenhaus(R,cx,cz,ry,offen){const g=grp(cx,0,cz,R.g);g.rotation.y=ry;const W=4.4,D=5.2,FH=3.5,E=.45,a=Math.atan2(FH-E,W/2),l=Math.hypot(W/2,FH-E)+.45;
  box(W+.7,E,.7,0x6a8a44,0,E/2,-D/2,g,true);[-1,1].forEach(s=>{if(!(offen&&s<0))box(.7,E,D+.7,0x6a8a44,s*W/2,E/2,0,g,true);box(1.6,E,.7,0x6a8a44,s*(W/2-.45),E/2,D/2,g,true)});
  if(offen)box(.7,.2,D+.7,0x6a8a44,-W/2,.1,0,g,true);
  [-1,1].forEach(s=>{if(offen&&s<0)return;const r=box(l,.3,D+.5,REET,s*(W/4+.1),(FH+E)/2-.05,0,g,true);r.rotation.z=-s*a;for(let i=0;i<3;i++){const b=box(l-.2,.06,.12,dk(REET,.82),s*(W/4+.1),(FH+E)/2+.11,-D/3+i*D/3,g);b.rotation.z=-s*a}});
  box(.32,.32,D+.7,dk(REET,.75),0,FH+.05,0,g);
  [-1,1].forEach(s=>dfDreieck(g,W-.2,FH-E,.16,0xb8986a,0,E,s*(D/2-.1)));
  box(1.2,2,.24,0x2a1d14,0,1,D/2-.05,g);[-1,1].forEach(s=>box(.16,2.2,.3,DF_HOLZD,s*.7,1.1,D/2,g));box(1.6,.18,.32,DF_HOLZD,0,2.2,D/2,g);box(1.2,.04,.9,0x4a3a2a,0,.09,D/2+.55,g);box(1.2,.12,.3,0x7a5a3a,0,.06,D/2+.35,g);
  if(offen){for(let i=0;i<3;i++)dfBalken(g,[0,FH,-D/2+.3+i*(D-.6)/2],[-W/2-.1,E,-D/2+.3+i*(D-.6)/2],.14,DF_HOLZD);
    box(W-.4,.04,D-.4,0x5a4632,0,.08,0,g);dfWebstuhl(g,.2,-D/2+1.1,0,.55,[0xc89a30,0x3a5a8a]);
    for(let i=0;i<7;i++)mesh(DF_RINGGEO,0x9a8a78,-1.4+(i%4)*.3,.16+Math.floor(i/4)*.12,.6+(i%2)*.15,1.2,1.2,1.2,g).rotation.x=Math.PI/2;
    wkSack(g,1.3,.8,0xd8c090,.7);wkSack(g,1.5,1.6,0xc8b078,.65);gefaess(g,1.4,0,-.2,.8,0x7a5a3a);gefaess(g,-1.4,0,-.9,.7,0x9a6a42);korbS(g,-1.3,0,1.6,0xd8302a,.7);box(.9,.06,1.6,0x9a6a3a,-1.6,1.2,-.6,g);gefaess(g,-1.6,1.24,-1,.45,0xb08a5a);gefaess(g,-1.6,1.24,-.2,.45,0x7a7a74)}
  R.kasten(cx,cz,W+.9,D+.9,ry);return g}

/* ---------- Grubenhäuser: drei kleine eingetiefte Hütten, eine offen zum Hineinschauen, Leute bei der Arbeit davor ---------- */
function ortGrubenhaeuser(){const R=rahmen('Grubenhäuser'),g=R.g;
  R.sch(0,-1,9.4,DF_BODEN,.07);
  const H1=dfGrubenhaus(R,-6.5,-4.6,.3,0);dfGrubenhaus(R,6.5,-4.8,-.35,0);dfGrubenhaus(R,-7,3.4,1.25,1);
  rauch(H1,.2,3.8,-1);
  /* kleines Feuer mit Kochtopf in der Mitte */
  {const p=R.P(.6,-4.6);feuer(p[0],p[1],.6)}{const t=grp(.6,0,-4.6,g);[0,2.09,4.19].forEach(a=>{const b=cyl(.04,2,0x2a2a2e,Math.cos(a)*.55,.95,Math.sin(a)*.55,t);b.rotation.set(Math.sin(a)*.3,0,-Math.cos(a)*.3)});cyl(.32,.4,0x2a2a2e,0,1.15,0,t);cyl(.29,.03,0xc8a060,0,1.36,0,t)}
  /* Spinnerin auf dem Hocker */
  hocker(g,-2.6,-1.4,.5);const sp=wkR(R,-2.6,-1.4,.9,1,{sitzt:1,y:.5});dfSpinnt(sp,0);R.k(-2.6,-1.4,.5);korbS(g,-3.5,0,-.6,WK_WOLLE,.7);
  /* Töpfer formt Webgewichte aus Ton, sie trocknen auf dem Brett */
  {const t=tischL(g,3.6,-1.1,2.2,1,0x9a6a3a);for(let i=0;i<8;i++)mesh(DF_RINGGEO,i<4?0x9a7a58:0xb89a78,-.8+(i%4)*.5,1.02,(i<4?-.2:.2),1.3,1.3,1.3,t).rotation.x=Math.PI/2;sph(.3,0x9a7a58,.9,1.1,0,t,1,.6,1);R.kasten(3.6,-1.1,2.3,1.1)}
  const tp=wkR(R,3.6,.3,Math.PI,6,{schuerze:1});armSchwung(tp,'ar',1.1,.2,3,0);armSchwung(tp,'al',1.1,.2,3,1.6);
  {const b=grp(8.7,0,.6,g);box(.5,1.2,2,0x9a6a3a,0,.6,0,b,true);for(let i=0;i<10;i++)mesh(DF_RINGGEO,0xa88a68,.05,1.28,-.8+i*.18,1.2,1.2,1.2,b).rotation.y=Math.PI/2;R.kasten(8.7,.6,.6,2.1)}
  /* alter Mann schnitzt einen Kamm aus Geweih */
  {const p=R.P(8.6,3.4);stumpf(p[0],p[1],.75)}const sn=wkR(R,8.6,3.4,-1.6,0,{sitzt:1,y:.5,bart:1,bartf:0xe8e0d0,hr:0xd8d0c0});const ms=inHand(sn,0x9aa4ae,.25,.05);sn.al.rotation.x=-1.2;armSchwung(sn,'ar',1.2,.25,4,0);box(.5,.1,.2,0xeee4cc,0,-.9,.1,grp(0,0,0,sn.al));
  /* Frau trägt Feuerholz, Kind mit Gans */
  {const w=wkLaeufer(R,[[4.8,5.6],[-1.6,5.2],[-1.9,1.2],[1.6,.9],[1.8,3.6]],1,0,wko(3,{}));w.al.rotation.x=-1.4;w.ar.rotation.x=-1.4;const b=grp(0,1.45,.75,w.g);for(let i=0;i<3;i++){const c=cyl(.12,1.2,0x8a6038,-.15+i*.15,0,0,b);c.rotation.z=Math.PI/2}}
  const ki=wkR(R,5.6,1.7,-2.2,9,{s:1});ki.ar.rotation.x=-1.2;bewegt(ki.al,t=>{ki.al.rotation.x=-.6-Math.sin(t*3)*.4});wkTier(R,gansM,4.5,1.7,.4,1.1,.35);wkTier(R,gansM,6.7,2.7,2.4,1.1,.35);
  /* Holzstapel, Körbe, Gefäße, Vorräte */
  {const p=R.P(-11,-1.2);holzstapel(p[0],p[1],R.ry+1.4)}
  [[-3.4,-5.2,0xd8c090],[-2.8,-6.1,0xc8b078]].forEach(q=>{wkSack(g,q[0],q[1],q[2],.85);R.k(q[0],q[1],.45)});gefaess(g,-1.9,0,-6.6,1.1,0x7a5a3a);R.k(-1.9,-6.6,.45);
  [[3.3,-5.6],[3,-6.6]].forEach(q=>{korbS(g,q[0],0,q[1],0x8a5a32,.85);R.k(q[0],q[1],.45)});wkFass(g,10.3,-1.6,.9);R.k(10.3,-1.6,.5);
  for(let i=0;i<10;i++)R.i('box',-4.6+(i%5)*.35,.06,-3.2+Math.floor(i/5)*.5,.5,.06,.12,i%2?0xc8945a:0xb08050,i*.9);
  {const p=R.P(-11.8,-7.6);baum(p[0],p[1],3,1)}{const p=R.P(11.6,-7.4);baum(p[0],p[1],1,.95)}{const p=R.P(-4,-9.4);busch(p[0],p[1],1)}
  dfRand(R,44,9.4,12,(x,z)=>z>6.5||z<-8.6)}

/* ---------- Webhaus mit Webstuhl: offenes Haus mit zwei großen Gewichtswebstühlen; davor der Weg der Wolle: Schaf, Waschen, Kämmen, Spinnen, Garn, Stoff ---------- */
function ortWebhaus(){const R=rahmen('Webhaus mit Webstuhl'),g=R.g,HZ=-5.4,W=10,D=5.6,YH=3.8;
  R.sch(0,-1,10.4,DF_BODEN,.07);
  const h=grp(0,0,HZ,g);box(W-.2,.06,D-.2,0xb89a70,0,.1,0,h).receiveShadow=true;
  /* Wände aus Flechtwerk mit Lehm, Fachwerkständer, vorne offen */
  box(W,YH,.3,0xc8a878,0,YH/2,-D/2,h,true);[-1,1].forEach(s=>box(.3,YH,D,0xc8a878,s*W/2,YH/2,0,h,true));
  [-5,-2.5,0,2.5,5].forEach(x=>box(.34,YH,.36,DF_HOLZD,x,YH/2,-D/2+.02,h));[-1,1].forEach(s=>{[-D/2,0].forEach(z=>box(.36,YH,.34,DF_HOLZD,s*W/2,YH/2,z,h));cyl(.18,YH,DF_HOLZD,s*W/2,YH/2,D/2,h,true);R.k(s*W/2,HZ+D/2,.3)});cyl(.18,YH,DF_HOLZD,-2.6,YH/2,D/2,h,true);cyl(.18,YH,DF_HOLZD,2.6,YH/2,D/2,h,true);R.k(-2.6,HZ+D/2,.3);R.k(2.6,HZ+D/2,.3);
  box(W+.2,.3,.4,0x9a3a2a,0,YH-.15,D/2,h);for(let i=0;i<9;i++)box(.5,.18,.44,i%2?0xd8a840:0x3a5a8a,-4+i,YH-.15,D/2,h);
  R.linie(-W/2,HZ-D/2,W/2,HZ-D/2,.3);R.linie(-W/2,HZ-D/2,-W/2,HZ+D/2,.3);R.linie(W/2,HZ-D/2,W/2,HZ+D/2,.3);
  [-1,1].forEach(s=>{box(2.4,YH,.3,0xc8a878,s*3.8,YH/2,D/2,h,true);R.linie(s*2.6,HZ+D/2,s*W/2,HZ+D/2,.3)});const S=dfSattel(h,W,D,YH,.72,0xb89850);[-1,1].forEach(s=>dfDreieck(h,D,S.h,.2,0xc8a878,s*W/2,YH,0,Math.PI/2));
  dfDurchsicht(R,S.mats,-W/2,HZ-D/2,W/2,HZ+D/2,S.g);
  /* zwei Gewichtswebstühle an der Rückwand, Weberin und Weber */
  dfWebstuhl(h,-2.3,-1.8,0,1,[0x9a3a2a,0xd8a840,0x3a5a8a]);dfWebstuhl(h,2.3,-1.8,0,1,[0x5a7a3a,0xe8e0cc,0x7a5a8a]);R.linie(-3.8,HZ-1.9,3.8,HZ-1.9,.6);
  [[-2.3,1],[2.3,2]].forEach((q,i)=>{const m=wkR(R,q[0],HZ-.2,Math.PI,i?2:5,{});armSchwung(m,'ar',2,.4,1.5,i);armSchwung(m,'al',1.8,.35,1.5,i+1.4)});
  /* Regal mit Garnknäueln an der linken Wand, Truhe mit fertigem Stoff rechts */
  box(.5,.08,3.4,0x9a6a3a,-W/2+.5,1.7,0,h);box(.5,.08,3.4,0x9a6a3a,-W/2+.5,2.5,0,h);for(let i=0;i<14;i++)R.i('sph',-W/2+.5,(i<7?1.9:2.7),HZ-1.4+(i%7)*.45,.2,.2,.2,WK_STOFF[i%8]);R.linie(-W/2+.5,HZ-1.6,-W/2+.5,HZ+1.6,.4);
  dfStoffStapel(h,W/2-.9,.6,5,Math.PI/2);wkKiste(h,W/2-.9,-1.2,1.2,Math.PI/2,0x7a4a28);R.linie(W/2-.9,HZ-1.8,W/2-.9,HZ+1.2,.65);
  /* 1 Schafe im Pferch */
  {const c=[[-10,-1.6],[-6.6,-1.6],[-6.6,2.4],[-10,2.4]].map(q=>R.P(q[0],q[1]));for(let i=0;i<4;i++){const a=c[i],b=c[(i+1)%4];flechtzaun(a[0],a[1],b[0],b[1],1)}}
  wkTier(R,p=>wkSchafM(p),-8.9,-.6,.6,1.2,.6);wkTier(R,p=>wkSchafM(p,0xd8d0c0),-7.5,.3,2.2,1.1,.6);trog(...R.P(-8.3,2),R.ry,0x4aa3d8);
  /* 2 Wolle waschen im Bottich */
  {const b=grp(-5.2,0,1.6,g);cyl(.75,.7,0x7a5230,0,.35,0,b,true);cyl(.68,.04,0x6ab0d8,0,.68,0,b);for(let i=0;i<4;i++)sph(.2,WK_WOLLE,(i%2-.5)*.5,.72,(i>1?.2:-.2),b,1.2,.5,1);R.k(-5.2,1.6,.8)}
  const wa=wkR(R,-5.2,3,Math.PI,7,{schuerze:1});armSchwung(wa,'ar',.9,.3,2.4,0);armSchwung(wa,'al',.9,.3,2.4,1.2);
  {const t=grp(-5.6,0,-1.1,g);[-1,1].forEach(s=>cyl(.06,1.6,DF_HOLZD,s*1,.8,0,t,true));cyl(.04,2.1,DF_HOLZD,0,1.55,0,t).rotation.z=Math.PI/2;for(let i=0;i<4;i++)sph(.22,0xf2ead8,-.75+i*.5,1.35,0,t,1,1.3,.6);R.kasten(-5.6,-1.1,2.2,.5)}
  /* 3 Wolle kämmen */
  hocker(g,-3,1.6,.5);const ka=wkR(R,-3,1.6,.5,3,{sitzt:1,y:.5});const km=inHand(ka,0x8a6038,.35,.06);box(.35,.12,.06,0x9aa4ae,0,-.4,.08,km);armSchwung(ka,'ar',1,.4,2.6,0);ka.al.rotation.x=-1;R.k(-3,1.6,.5);korbS(g,-3.4,0,2.8,0xf2ead8,.8);R.k(-3.4,2.8,.4);
  /* 4 Spinnen mit der Handspindel */
  const sf=wkR(R,3.2,1.7,-.4,11,{});dfSpinnt(sf,0);
  /* 5 Garn: Strähnen am Gestell, Knäuel im Korb */
  {const t=grp(5.6,0,.6,g);t.rotation.y=-.3;[-1,1].forEach(s=>cyl(.06,1.9,DF_HOLZD,s*1.1,.95,0,t,true));cyl(.04,2.5,DF_HOLZD,0,1.85,0,t).rotation.z=Math.PI/2;
    for(let i=0;i<5;i++){const r=new THREE.Mesh(new THREE.TorusGeometry(.26,.06,4,10),mat(WK_STOFF[(i*2+1)%8]));r.scale.set(1,1.8,1);r.position.set(-.8+i*.4,1.4,0);t.add(r)}R.kasten(5.6,.6,2.5,.5,-.3)}
  korbS(g,5.1,0,2.3,0x9a3a2a,.85);R.k(5.1,2.3,.45);korbS(g,6.1,0,2.6,0x3a5a8a,.8);R.k(6.1,2.6,.45);
  /* 6 fertiger Stoff auf dem Tisch */
  {const t=tischL(g,8.1,-.4,1.4,2.2,0x9a6a3a,0);dfStoffStapel(t,0,-.5,4,Math.PI/2).position.y=1.02;dfStoffStapel(t,0,.5,3,Math.PI/2).position.y=1.02;R.kasten(8.1,-.4,1.5,2.3)}
  const hn=wkR(R,8.2,1.6,-2.6,0,{bart:1});hn.ar.rotation.x=-1.3;hn.al.rotation.x=-1.3;bewegt(hn.ar,t=>{hn.ar.rotation.x=-1.3-Math.sin(t*1.2)*.25});
  /* Kind bringt einen Korb mit Garn */
  wkLaeufer(R,[[-1.4,4.8],[1.6,4.4],[4.4,4.2],[7.4,4.4],[4,5],[-1,6]],.9,0,wko(4,{s:1,korb:1}));
  /* Wolle wird vom Schaf gezupft, Kind lernt spinnen */
  wkTier(R,p=>wkSchafM(p),-7.4,6.4,.3,1.2,.7);const zu=wkR(R,-6.2,7.4,-2.2,5,{sitzt:1});armSchwung(zu,'ar',1,.3,2.6,0);korbS(g,-5.4,0,6.6,WK_WOLLE,.8);R.k(-5.4,6.6,.4);for(let i=0;i<5;i++)R.i('sph',-6.8+i*.3,.12,5.4+(i%2)*.3,.3,.15,.25,0xf2ead8,i);
  {const p=R.P(6.6,6.4);stammbank(p[0],p[1],R.ry-.3)}const lk=wkR(R,6.2,6.5,-.3,14,{s:1,sitzt:1,y:.5});dfSpinnt(lk,2);const lf=wkR(R,7.4,6.1,-.3,13,{sitzt:1,y:.62,hr:0xe8e8e0});lf.ar.rotation.x=-.8;
  wkTier(R,katzeM,.3,2.9,-2.2,1.3,.3);
  {const p=R.P(-9.4,-6.4);baum(p[0],p[1],1,.95)}{const p=R.P(9.2,-6.2);baum(p[0],p[1],3,1)}
  dfRand(R,40,9.6,11.4,(x,z)=>z>8.5)}

/* ---------- Färberei mit Farbbottichen: Bottiche in Rot, Gelb und Blau über Feuern, Färbepflanzen, Stoffbahnen trocknen ---------- */
function ortFaerberei(){const R=rahmen('Färberei mit Farbbottichen'),g=R.g;
  R.sch(0,-1,10.6,DF_BODEN,.07);
  /* drei Bottiche: Krapp (rot), Wau (gelb), Waid (blau) */
  [[-5,-2.4,0xc0302a,0xa0402a,2],[0,-3.4,0xe8c030,0xc8c040,5],[5,-2.4,0x3050a0,0x4a7a4a,6]].forEach((q,i)=>{const x=q[0],z=q[1],b=grp(x,0,z,g);
    for(let k=0;k<9;k++){const a=k/9*6.283;R.i('sph',x+Math.cos(a)*1.15,.22,z+Math.sin(a)*1.15,.36,.3,.32,[0x8a8f96,0x9aa0a6,0x7a7e84][k%3],k)}
    cyl(.95,1.1,0x7a5230,0,1.0,0,b,true);[.6,1.3].forEach(y=>cyl(.98,.1,0x3a3a3e,0,y,0,b));cyl(.88,.05,q[2],0,1.53,0,b);
    for(let k=0;k<3;k++){const c=cyl(.08,1.2,0x3a2a1a,0,.18,(k-1)*.25,b);c.rotation.z=Math.PI/2}dfFlammen(b,0,.12,.95,.55,2);rauch(b,0,1.8,0);R.k(x,z,1.35);
    /* Färbepflanzen im Korb und als Bündel */
    korbS(g,x-1.6,0,z+1,q[3],.8);R.k(x-1.6,z+1,.42);for(let k=0;k<4;k++)R.i('con',x-1.7+k*.2,.25,z+1.5,.12,.5,.12,q[3],k);
    /* Färberin oder Färber mit Rührstange */
    const fx=x+1.55,fz=z+.5,m=wkR(R,fx,fz,dfBlick(fx,fz,x,z),q[4],{schuerze:1});const st=inHand(m,0x8a6038,1.6,.07);armSchwung(m,'ar',1.2,.18,1.4,i*2);m.al.rotation.x=-1.1});
  /* Leinen mit Stoffbahnen (wehen im Wind) */
  [[-7.4,0],[-9.2,1]].forEach((q,j)=>{const z=q[0],x0=-6+j,x1=6-j;[x0,0,x1].forEach(x=>{cyl(.1,3.2,DF_HOLZD,x,1.6,z,g,true);R.k(x,z,.2)});box(x1-x0,.04,.04,0xc8a870,(x0+x1)/2,3.05,z,g);
    const L=grp(0,3.05,z,g);L.userData.keep=1;const F=[0xc0302a,0xe8c030,0x3050a0,0x4a8a3a,0xe07a2a,0x7a4a8a,0xf2ead8];for(let i=0;i<5;i++)box(1.6,1.7+(i%2)*.3,.04,F[(i+j*3)%7],x0+1.2+i*(x1-x0-2.4)/4,-.9-(i%2)*.15,0,L);
    bewegt(L,t=>{L.rotation.x=Math.sin(t*1.6+j)*.16});R.linie(x0,z,x1,z,.25)});
  const hf=wkR(R,2.5,-6,Math.PI,9,{s:1.3});hf.al.rotation.x=-2.7;hf.ar.rotation.x=-2.7;bewegt(hf.ar,t=>{hf.ar.rotation.x=-2.6-Math.sin(t*2)*.2});
  /* links: weiße Wolle und Stoff, rechts: fertig gefärbte Stoffe */
  {const t=tischL(g,-7.6,2.4,2.2,1.1,0x9a6a3a,.3);dfStoffStapel(t,-.4,0,4).position.y=1.02;for(let i=0;i<4;i++)box(1,.16,.8,0xf2ead8,-.4,1.1+i*.16,0,t);sph(.4,WK_WOLLE,.6,1.25,0,t,1.2,.7,1);R.kasten(-7.6,2.4,2.3,1.2,.3)}
  const wf=wkR(R,-7.2,3.9,Math.PI+.3,7,{});wf.ar.rotation.x=-1.1;wf.al.rotation.x=-1.1;
  {const t=tischL(g,7.6,2.2,2.2,1.1,0x9a6a3a,-.3);dfStoffStapel(t,-.5,0,5).position.y=1.02;dfStoffStapel(t,.55,0,3,.2).position.y=1.02;R.kasten(7.6,2.2,2.3,1.2,-.3)}
  /* Gestell mit gefärbten Garnsträhnen */
  {const t=grp(-7.8,0,6.4,g);t.rotation.y=.5;[-1.2,1.2].forEach(x=>cyl(.07,2.2,DF_HOLZD,x,1.1,0,t,true));cyl(.05,2.7,DF_HOLZD,0,2.1,0,t).rotation.z=Math.PI/2;
    for(let i=0;i<6;i++){const r=new THREE.Mesh(new THREE.TorusGeometry(.2,.06,4,10),mat([0xc0302a,0xe8c030,0x3050a0,0x4a8a3a,0xe07a2a,0x7a4a8a][i]));r.scale.set(1,2.2,1);r.position.set(-1+i*.4,1.65,0);t.add(r)}R.kasten(-7.8,6.4,2.7,.4,.5)}
  /* Frau zerstampft Waidblätter im Trog */
  {const t=grp(6.8,0,-6.2,g);box(1.6,.6,.8,0x7a5230,0,.3,0,t,true);box(1.4,.06,.6,0x3a6a4a,0,.6,0,t);R.kasten(6.8,-6.2,1.7,.9)}const wd=wkR(R,6.8,-4.9,Math.PI,3,{});const sl=inHand(wd,0x8a6038,1.2,.1);armSchwung(wd,'ar',.7,.35,2.2,0);armSchwung(wd,'al',.7,.35,2.2,0);
  trog(...R.P(4.4,4.4),R.ry+.2,0x5a7ab8);
  /* Kind bringt Färbepflanzen, Holzstapel, Beet mit Färbepflanzen */
  wkLaeufer(R,[[-3.2,4.4],[2.2,5.4],[2,1.2],[-2.8,1.2]],.9,0,wko(14,{s:1,korb:1}));
  {const p=R.P(-9,-3.6);holzstapel(p[0],p[1],R.ry+1.5)}
  [[-4,6.6,0x4a7a4a,0xe8d040],[4.6,6.4,0x6a8a3a,0xb0402a],[8.6,-3.4,0x7a9a3a,0xd8c840]].forEach((q,i)=>{box(2.4,.25,1.6,0x6a4a30,q[0],.12,q[1],g);R.kasten(q[0],q[1],2.5,1.7);for(let k=0;k<10;k++){const x=q[0]-.9+(k%5)*.45,z=q[1]-.35+Math.floor(k/5)*.7;R.i('sph',x,.5,z,.25,.3,.25,q[2],k);R.i('blm',x,.85,z,.12,.08,.12,q[3])}});
  {const p=R.P(-9.4,5.4);baum(p[0],p[1],5,.9,0x7ab846)}{const p=R.P(9.2,-6.6);baum(p[0],p[1],0,.95)}
  dfRand(R,40,9.6,11.6)}

/* ---------- Backhaus mit Brotofen: Lehm-Kuppelofen mit Glut, Bäckerin mit Brotschieber, Fladenbrote, Mehl, Teigtrog ---------- */
function ortBackhaus(){const R=rahmen('Backhaus mit Brotofen'),g=R.g;
  R.sch(0,-1,8.7,DF_BODEN,.07);
  /* Kuppelofen aus Lehm auf Steinsockel, Glut in der Öffnung, Rauch */
  {const o=grp(1,0,-3.2,g);cyl(2.05,.6,0x8a8f96,0,.3,0,o,true);for(let i=0;i<14;i++){const a=i/14*6.283;sph(.32,[0x9aa0a6,0x7a7e84][i%2],Math.cos(a)*2,.32,Math.sin(a)*2,o,1.1,.9,1)}
    mesh(DF_HALB,0xc09a6a,0,.6,0,1.85,1.75,1.85,o,true);mesh(DF_HALB,0xa8845a,0,.6,0,1.9,.35,1.9,o);
    box(1,.9,.5,0x2a1a10,0,1.05,1.62,o);mesh(DF_HALB,0x2a1a10,0,1.5,1.62,.5,.32,.25,o);box(1.3,.2,.55,0xa8845a,0,.6,1.75,o);dfGlut(o,0,.85,1.78,.4,.14,.08);
    cyl(.22,.5,0xa8845a,.6,2.35,-.3,o);rauch(o,.6,2.7,-.3)}
  R.k(1,-3.2,2.2);
  /* Bäckerin mit langem Brotschieber */
  const bk=wkR(R,3.3,-1,dfBlick(3.3,-1,1,-1.5),1,{schuerze:1,hut:'kopftuch',hutf:0xf2ead8});const sc=inHand(bk,0x9a6a3a,2.4,.07);box(.5,.04,.6,0xb08a5a,0,-2.5,.05,sc);cyl(.24,.06,0xd8a860,0,-2.45,.05,sc);bk.al.rotation.x=-1.4;armSchwung(bk,'ar',1.5,.1,1.4,0);
  /* Teigtrog auf Böcken, Frau knetet */
  {const t=grp(5.4,0,-1.6,g);t.rotation.y=-.5;[-1,1].forEach(s=>{box(.12,.85,.9,DF_HOLZD,s*.8,.42,0,t,true)});box(2.2,.45,.9,0x9a6a3a,0,1.05,0,t,true);box(2,.1,.7,0xe8d8b0,0,1.3,0,t);sph(.35,0xf2e6c8,-.3,1.33,0,t,1.4,.4,1);R.kasten(5.4,-1.6,2.3,1,-.5)}
  const kn=wkR(R,6.1,-.3,Math.PI-.5,3,{schuerze:1});armSchwung(kn,'ar',.9,.3,3,0);armSchwung(kn,'al',.9,.3,3,Math.PI);
  /* Bank mit frischen Fladenbroten, Kinder warten */
  {const t=grp(4.6,0,2.6,g);t.rotation.y=-.2;box(2.6,.12,.9,0x9a6a3a,0,.8,0,t,true);[-1,1].forEach(s=>box(.12,.8,.8,DF_HOLZD,s*1.15,.4,0,t));for(let i=0;i<6;i++)cyl(.3,.08,i%2?0xd8a860:0xc89048,-.9+(i%3)*.9,.9+Math.floor(i/3)*.08,(i>2?.12:-.12),t);korbS(t,1.6,0,.1,0xd8a860,.7);R.kasten(4.6,2.6,2.7,1,-.2)}
  const k1=wkR(R,3.4,4.3,2.9,4,{s:1}),k2=wkR(R,5.4,4.4,-2.9,9,{s:1});bewegt(k1.ar,t=>{k1.ar.rotation.x=-1.3-Math.sin(t*3)*.4});k2.al.rotation.x=-1;bewegt(k2.g,t=>{k2.g.position.y=Math.max(0,Math.sin(t*4))*.25});
  /* Mann mahlt Korn an der Handmühle, Mehlsäcke */
  {const q=grp(-3.6,0,.2,g);cyl(.7,.5,0x9a6a3a,0,.25,0,q,true);cyl(.6,.22,0x8a8a84,0,.61,0,q);const ob=grp(0,.84,0,q);cyl(.6,.22,0x9a9a94,0,0,0,ob);cyl(.04,.5,DF_HOLZD,.42,.3,0,ob);bewegt(ob,t=>{ob.rotation.y=t*1.6});R.k(-3.6,.2,.8)}
  hocker(g,-3.6,1.5,.5);const ml=wkR(R,-3.6,1.5,Math.PI,2,{sitzt:1,y:.5});armSchwung(ml,'ar',1.1,.35,1.6,0);R.k(-3.6,1.5,.5);
  [[-5.6,-.6,1],[-6,.5,.9],[-5.2,.4,.85]].forEach(q=>{wkSack(g,q[0],q[1],0xf2ead8,q[2]);R.k(q[0],q[1],.45)});
  /* kleines Backhaus mit Mehlvorrat */
  {const hh=grp(-4.6,0,-5,g);hh.rotation.y=.35;box(4,2.6,3,0xc8a878,0,1.3,0,hh,true);[-2,2].forEach(x=>box(.3,2.6,.3,DF_HOLZD,x,1.3,1.5,hh));box(1.1,2,.08,0x5a3a20,.4,1,1.52,hh);giebel(hh,4,3,2.6,REET,0xc8a878,.62);wkSack(hh,-1.2,2,0xf2ead8,.8);R.kasten(-4.6,-5,4.2,3.2,.35)}
  /* Frau bringt einen Korb Brot, Holzstapel, Hühner */
  [[-6.6,3.4,.5],[-5.6,5.4,.45],[-7.2,1.6,.42]].forEach(q=>{const p=R.P(q[0],q[1]);wkHeu(p[0],p[1],q[2])});for(let i=0;i<8;i++)R.i('box',-4.6+(i%4)*.35,.05,4.6+Math.floor(i/4)*.4,.5,.05,.08,0xd8c060,i*.8);
  wkLaeufer(R,[[1.8,5.8],[-1.6,5],[-1.8,2.6],[1.8,2]],.9,0,wko(13,{korb:1}));
  {const p=R.P(6.4,-5.6);holzstapel(p[0],p[1],R.ry+.6)}
  /* Brotkörbe, Wassereimer, Katze, Getreide */
  [[-1.2,-5.8,0xd8a860],[-.2,-6.4,0xc89048]].forEach(q=>{korbS(g,q[0],0,q[1],q[2],.9);R.k(q[0],q[1],.45)});{const p=R.P(7.2,1.2);eimer(p[0],p[1],0x8a5a32,0x6ab0d8)}
  wkTier(R,p=>katzeM(p,0xe0a050),6.6,5.2,2.6,1.3,.3);wkSack(g,-6.8,-2.4,0xd8c090,1);R.k(-6.8,-2.4,.5);gefaess(g,-6.2,0,-3.3,1,0x9a6a42);R.k(-6.2,-3.3,.45);
  wkTier(R,henneM,-3.4,3.6,1,1.3,.3);wkTier(R,hahnM,-4.6,2.8,-.6,1.3,.3);
  {const p=R.P(-7.6,-2.4);busch(p[0],p[1],1)}{const p=R.P(7.8,-1);busch(p[0],p[1],.9)}
  dfRand(R,34,8,9.6,(x,z)=>x<-4&&z>4)}

/* ---------- Kräutergarten der Heilerin: Beete mit Kräutern, Flechtzaun, Hütte mit Kräuterbündeln, Heilerin mit Mörser ---------- */
function dfBeet(R,cx,cz,w,d,blatt,bluete,hoch){const g=R.g;box(w,.3,d,0x6a4a30,cx,.15,cz,g);[-1,1].forEach(s=>{box(w+.1,.38,.12,0x9a7a4a,cx,.19,cz+s*d/2,g);box(.12,.38,d,0x9a7a4a,cx+s*w/2,.19,cz,g)});
  const nx=Math.max(2,Math.round(w/.55)),nz=Math.max(2,Math.round(d/.6));for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){const x=cx-w/2+.3+i*(w-.6)/(nx-1),z=cz-d/2+.3+j*(d-.6)/(nz-1),hh=(hoch||.5)*(.8+((i*3+j*5)%4)*.1);R.i('sph',x,.3+hh/2,z,.24,hh/2,.24,blatt,i+j);if((i+j)%2===0||hoch)R.i('blm',x,.3+hh+.04,z,.12,.09,.12,bluete)}R.kasten(cx,cz,w+.1,d+.1)}
function ortKraeutergarten(){const R=rahmen('Kräutergarten der Heilerin'),g=R.g;
  R.sch(-.5,-1.6,9.6,0xb8a478,.07);
  /* Flechtzaun mit Tor */
  [[-8,4.6,-1.7,4.6],[1.7,4.6,7,4.6],[7,4.6,7,-8],[7,-8,-8,-8],[-8,-8,-8,4.6]].forEach(q=>{const a=R.P(q[0],q[1]),b=R.P(q[2],q[3]);flechtzaun(a[0],a[1],b[0],b[1],1.1)});
  [-1,1].forEach(s=>{cyl(.14,1.8,DF_HOLZD,s*1.75,.9,4.6,g,true);cone(.18,.3,0xc8302a,s*1.75,1.95,4.6,g);R.k(s*1.75,4.6,.2)});
  /* Beete: Salbei, Kamille, Ringelblume, Thymian, Minze, Schafgarbe */
  dfBeet(R,-5,-1.6,4.4,2.1,0x8aa080,0x8a6ab0,.55);dfBeet(R,-5,2.2,4.4,2,0x6aa040,0xf2f0e0);dfBeet(R,4.4,-1.6,3.6,2.1,0x5a9a44,0xf09030,.6);dfBeet(R,4.4,2.2,3.6,2,0x5a8a50,0xc070c0);dfBeet(R,4.4,-5.2,3.6,1.8,0x4ab050,0x9ad06a,.7);
  /* Hütte der Heilerin mit Kräuterbündeln unter dem Dach */
  {const hh=grp(-4.6,0,-5.7,g);box(4,2.8,3,0xc8a878,0,1.4,0,hh,true);[-2,2].forEach(x=>box(.3,2.8,.3,DF_HOLZD,x,1.4,1.5,hh));box(1.1,2.1,.08,0x5a3a20,.6,1.05,1.52,hh);giebel(hh,4,3,2.8,REET,0xc8a878,.62);
    box(4.4,.1,.1,DF_HOLZD,0,2.75,1.9,hh);for(let i=0;i<8;i++){const x=-1.9+i*.55;box(.02,.35,.02,0x6a5a3a,x,2.55,1.9,hh);const c=cone(.14,.6,[0x6a9a44,0x8aa080,0xd8c040,0x9a6ab0][i%4],x,2.1,1.9,hh);c.rotation.x=Math.PI}
    R.kasten(-4.6,-5.7,4.2,3.3)}
  /* Heilerin am Tisch mit Mörser, Töpfchen und Kräutern */
  {const t=tischL(g,.6,-5.4,2,1,0x9a6a3a);cyl(.22,.3,0x8a8a84,.3,1.12,0,t);cyl(.17,.02,0x6a9a44,.3,1.28,0,t);[[-.6,-.2,0x7a5a3a],[-.2,.25,0xb08a5a],[.8,.2,0x7a7a74]].forEach(q=>gefaess(t,q[0],1,q[1],.4,q[2]));for(let i=0;i<3;i++){const b=cone(.1,.5,[0x6a9a44,0xd8c040,0x9a6ab0][i],-.6+i*.25,1.1,-.25,t);b.rotation.z=Math.PI/2}R.kasten(.6,-5.4,2.1,1.1)}
  hocker(g,.9,-6.6,.5);const he=wkR(R,.9,-6.6,0,7,{sitzt:1,y:.5,hr:0xe8e8e0,hut:'kopftuch',hutf:0x5a7a3a});const st=inHand(he,0x8a6a48,.45,.09);he.al.rotation.x=-1.2;armSchwung(he,'ar',1.2,.2,5,0);R.k(.9,-6.6,.5);
  /* Bienenkorb aus Stroh, Bienen und Schmetterlinge */
  {const b=grp(5.6,0,-7.1,g);box(1,.8,.8,DF_HOLZD,0,.4,0,b,true);mesh(DF_HALB,0xd8b060,0,.8,0,.5,.75,.5,b);for(let i=0;i<4;i++)cyl(.51-i*.08,.05,0xb89040,0,.9+i*.16,0,b);box(.14,.1,.05,0x2a1a10,0,.9,.48,b);R.k(5.6,-7.1,.6)}
  [[5.6,-6.6,1.2,1.3],[4.4,-1.6,1.6,1.1],[-5,-1.6,1.8,1.2],[4.4,2.2,1.3,1]].forEach((q,i)=>{const p=R.P(q[0],q[1]);biene(p[0],p[1],q[2],q[3],i*1.7)});
  [[-5,2.2,2.2,1.6,0xf2d040],[4.4,-5.2,1.6,1.5,0xf2f2f2],[0,0,2.4,1.9,0xe07ab0]].forEach((q,i)=>{const p=R.P(q[0],q[1]);falter(p[0],p[1],q[2],q[3],i*2.1,q[4])});
  /* Kinder helfen: gießen und tragen Körbe; Frau schneidet Kräuter */
  const kg=wkR(R,-5,.3,Math.PI,4,{s:1});const kr=grp(0,-.85,.1,kg.ar);gefaess(kr,0,-.2,.15,.45,0x9a6a42);armSchwung(kg,'ar',1.2,.35,1.5,0);
  wkLaeufer(R,[[-1.3,3.6],[1.1,3.6],[1.2,-3.6],[-1.3,-3.6]],.8,0,wko(9,{s:1,korb:1}));
  const sf=wkR(R,4.4,.3,Math.PI,3,{sitzt:1});const kn=inHand(sf,0x9aa4ae,.2,.05);armSchwung(sf,'ar',1.1,.25,3,0);korbS(g,5.6,0,.4,0x8aa080,.7);
  /* draußen: Trockengestell mit Kräuterbündeln, Mutter und Kind holen Medizin */
  {const t=grp(-6.2,0,7,g);[-1.3,1.3].forEach(x=>cyl(.08,2.2,DF_HOLZD,x,1.1,0,t,true));cyl(.05,2.8,DF_HOLZD,0,2.1,0,t).rotation.z=Math.PI/2;for(let i=0;i<7;i++){const c=cone(.14,.6,[0x6a9a44,0x8aa080,0xd8c040,0x9a6ab0,0xf09030][i%5],-1.1+i*.37,1.6,0,t);c.rotation.x=Math.PI;box(.02,.25,.02,0x6a5a3a,-1.1+i*.37,1.95,0,t)}R.kasten(-6.2,7,2.8,.4)}
  const mu=wkR(R,-3.4,6.4,2.6,5,{}),mk=wkR(R,-4.4,6.9,2.8,14,{s:1});mu.al.rotation.x=-.5;mk.ar.rotation.x=-.6;
  {const p=R.P(-9.2,-6.4);baum(p[0],p[1],0,.9)}{const p=R.P(9.4,-3.4);baum(p[0],p[1],3,.95)}{const p=R.P(-9.4,2);busch(p[0],p[1],1.1,0x4a8a3a)}
  dfRand(R,40,9.4,11.2,(x,z)=>x>6&&z>1)}

/* ---------- Brettspiel-Platz unter der Linde: große Linde, Hnefatafl-Spieler, Zuschauer, Kinder mit Kreisel und Ball ---------- */
function ortBrettspiel(){const R=rahmen('Brettspiel-Platz unter der Linde'),g=R.g;
  R.sch(0,-1,8.7,0xc4b48a,.07);
  /* Linde mit Rundbank */
  cyl(.8,5.8,0x7a6a50,0,2.9,-4.6,g,true);for(let i=0;i<4;i++){const a=i*1.57+.4,w=cyl(.24,2.2,0x7a6a50,Math.cos(a)*.7,5.8,-4.6+Math.sin(a)*.7,g);w.rotation.set(Math.sin(a)*.5,0,-Math.cos(a)*.5)}
  R.i('sph',0,8.6,-4.6,3.9,3,3.9,0x7ab848);[[2.3,7.9,-3.6],[-2.2,8.1,-3.2],[1.3,9.6,-6.2],[-1.6,7.8,-6.6],[.2,10.6,-4.2]].forEach((q,i)=>R.i('blm',q[0],q[1],q[2],2.4,1.8,2.4,[0x86c458,0x6aa83a,0x78b844][i%3]));
  for(let i=0;i<10;i++){const a=i/10*6.283;const b=box(1,.12,.55,0x9a6a3a,Math.cos(a)*1.45,.62,-4.6+Math.sin(a)*1.45,g);b.rotation.y=-a+Math.PI/2;box(.12,.6,.12,DF_HOLZD,Math.cos(a)*1.45,.3,-4.6+Math.sin(a)*1.45,g)}R.k(0,-4.6,2);
  /* Spieltisch mit Hnefatafl-Brett: dunkle Angreifer, helle Verteidiger, goldener König */
  {const tx=-4,tz=.2;tischL(g,tx,tz,1.7,1.7,0x9a6a3a);box(1.42,.08,1.42,0x6a4220,tx,1.04,tz,g);box(1.3,.04,1.3,0xd8b47a,tx,1.09,tz,g);const c=1.3/11;
    for(let i=1;i<11;i++){box(1.3,.012,.015,0x8a6a3a,tx,1.115,tz-.65+i*c,g);box(.015,.012,1.3,0x8a6a3a,tx-.65+i*c,1.115,tz,g)}
    const P=(i,j,col,kg)=>R.i('cyl',tx-.65+(i+.5)*c,1.15,tz-.65+(j+.5)*c,kg?.05:.04,kg?.14:.07,kg?.05:.04,col);
    [[3,0],[4,0],[5,0],[6,0],[7,0],[5,1]].forEach(q=>{P(q[0],q[1],0x2a1d14);P(q[0],10-q[1],0x2a1d14);P(q[1],q[0],0x2a1d14);P(10-q[1],q[0],0x2a1d14)});
    [[5,3],[5,4],[5,6],[5,7],[3,5],[4,5],[6,5],[7,5],[4,4],[4,6],[6,4],[6,6]].forEach(q=>P(q[0],q[1],0xf2eee4));P(5,5,WK_GOLD,1);R.kasten(tx,tz,1.8,1.8)}
  hocker(g,-5.4,.2,.5);hocker(g,-2.6,.2,.5);const s1=wkR(R,-5.4,.2,Math.PI/2,0,{sitzt:1,y:.5,bart:1}),s2=wkR(R,-2.6,.2,-Math.PI/2,1,{sitzt:1,y:.5});R.k(-5.4,.2,.5);R.k(-2.6,.2,.5);
  armSchwung(s1,'ar',1.2,.25,.9,0);s2.al.rotation.x=-2.5;s2.ar.rotation.x=-1;bewegt(s2.ar,t=>{s2.ar.rotation.x=-1.05-Math.max(0,Math.sin(t*.6))*.35});
  /* Zuschauer */
  const z1=wkR(R,-4.2,1.9,Math.PI,2,{}),z2=wkR(R,-3.2,-1.5,-.3,3,{}),z3=wkR(R,-5.3,-1.3,.5,6,{});z1.ar.rotation.x=-.9;bewegt(z1.ar,t=>{z1.ar.rotation.x=-.9-Math.sin(t*1.1)*.3});z2.al.rotation.x=-2.4;z3.ar.rotation.x=-.4;
  /* Kind mit Kreisel und Peitsche */
  {const k=grp(4.4,0,.6,g);const kr=grp(0,0,0,k);cone(.3,.55,0xc8302a,0,.28,0,kr).rotation.x=Math.PI;cyl(.29,.08,0xd8a840,0,.52,0,kr);cyl(.04,.16,DF_HOLZD,0,.62,0,kr);bewegt(kr,t=>{kr.rotation.y=t*14;kr.rotation.z=Math.sin(t*2)*.08;kr.position.x=Math.sin(t*.7)*.35;kr.position.z=Math.cos(t*.9)*.25})}
  const kk=wkR(R,3.4,1.5,2.3,4,{s:1});const pe=inHand(kk,0x8a6038,.6,.04);box(.02,.5,.02,0x6a4a2a,0,-.85,.05,pe);armSchwung(kk,'ar',.8,.5,3,0);
  /* zwei Kinder werfen sich einen Ball zu */
  {const a=[6.4,-2.6],b=[6.1,3.4],k1=wkR(R,a[0],a[1],dfBlick(a[0],a[1],b[0],b[1]),9,{s:1}),k2=wkR(R,b[0],b[1],dfBlick(b[0],b[1],a[0],a[1]),14,{s:1}),ba=sph(.24,0x3a5a8a,0,1,0,g);ba.userData.keep=1;
    bewegt(ba,t=>{const u=(Math.sin(t*1.5)+1)/2;ba.position.set(a[0]+(b[0]-a[0])*u,1.4+Math.sin(u*Math.PI)*1.8,a[1]+(b[1]-a[1])*u)});[k1,k2].forEach((k,i)=>bewegt(k.ar,t=>{k.ar.rotation.x=-1.6-Math.sin(t*1.5+(i?Math.PI:0))*.6}))}
  /* Bänke, alter Mann schaut zu, Hund döst */
  {const p=R.P(3.6,-6.8);stammbank(p[0],p[1],R.ry-.6)}const am=wkR(R,3.6,-6.8,-.6+Math.PI*0,8,{sitzt:1,y:.62,hr:0xf2f2f2});am.al.rotation.x=-.4;
  {const p=R.P(-3.8,-6.6);stammbank(p[0],p[1],R.ry+.6)}
  wkTier(R,hundM,-1.2,2.8,2.6,1,.5);
  for(let i=0;i<20;i++){const a=i/20*6.283;R.i('con',Math.cos(a)*2.4,.25,-4.6+Math.sin(a)*2.4,.12,.5,.12,0x4a9a40);if(i%2)R.i('blm',Math.cos(a)*2.7,.35,-4.6+Math.sin(a)*2.7,.14,.1,.14,BLF[i%6])}
  /* zwei Kinder spielen Mühle auf einem Baumstumpf */
  {const p=R.P(-5.4,5);stumpf(p[0],p[1],1);box(.9,.03,.9,0xd8b47a,-5.4,.76,5,g);[.4,.26,.12].forEach(r=>{[-1,1].forEach(s=>{box(2*r,.02,.03,0x6a4220,-5.4,.785,5+s*r,g);box(.03,.02,2*r,0x6a4220,-5.4+s*r,.785,5,g)})});
    [[-.4,-.4,0],[0,-.4,1],[.26,.26,0],[-.12,.12,1],[.4,0,1],[-.26,.26,0]].forEach(q=>R.i('cyl',-5.4+q[0],.82,5+q[1],.05,.05,.05,q[2]?0xf2eee4:0x2a1d14));
    const a1=wkR(R,-6.6,5,Math.PI/2,4,{s:1,sitzt:1}),a2=wkR(R,-4.2,5,-Math.PI/2,9,{s:1,sitzt:1});armSchwung(a1,'ar',.9,.2,1.1,0);a2.al.rotation.x=-2.3}
  for(let i=0;i<24;i++){const a=i*2.39,q=3+((i*37)%50)/10,x=Math.cos(a)*q,z=-1+Math.sin(a)*q;if(Math.abs(x)<2.6&&z>2)continue;R.i('con',x,.2,z,.1,.4,.1,0x5a9a44,i)}
  {const p=R.P(-7.2,-3.6);busch(p[0],p[1],1)}{const p=R.P(7.4,-5.2);busch(p[0],p[1],.9,0x4a8a3a)}
  dfRand(R,36,8,9.6)}

function etappeDorf(){ortLanghaus();ortGrubenhaeuser();ortWebhaus();ortFaerberei();ortBackhaus();ortKraeutergarten();ortBrettspiel()}
/* ---------- Teil fjord.js ---------- */
/* ==================== Gebiet Fjord und Natur (6 Orte, Kürzel fj) ==================== */
/* Lokale Koordinaten je Ort: +z zeigt zum Stichweg (Eingang). Der Streifen |x|<2.5 vom Eingang bis etwa zur Mitte bleibt frei. */
const FJ_STEGE=[],FJ_WASSER=0x3a86ac,FJ_HELL=0x6ec0ea,FJ_FELS=0x8e938f,FJ_MOOS=0x5f9a3a;
/* Blumen, Gras und Steine am Rand eines Orts (instanziert) */
function fjRand(R,n,r0,r1,ohne){for(let i=0;i<n;i++){const a=i/n*6.283+i*.37,q=r0+(r1-r0)*((i*7)%10)/10,x=Math.cos(a)*q,z=Math.sin(a)*q;if(ohne&&ohne(x,z))continue;if(Math.abs(x)<3&&z>0)continue;const p=R.P(x,z);if(imSee(p[0],p[1],.6))continue;
  if(i%3===0)R.i('blm',x,.38,z,.13,.1,.13,BLF[i%6]);if(i%3===0)R.i('cyl',x,.19,z,.03,.38,.03,0x3f9a46);else if(i%3===1)R.i('con',x,.3,z,.09,.6,.09,0x4aa040);else R.i('sph',x,.14,z,.28,.18,.24,0x9aa0a6,i)}}
/* Blumenwiese: viele Blumen in einem Kreis (instanziert) */
function fjWiese(R,cx,cz,r,n,ohne){for(let i=0;i<n;i++){const a=i*2.39996,q=Math.sqrt((i+.5)/n)*r,x=cx+Math.cos(a)*q,z=cz+Math.sin(a)*q;if(ohne&&ohne(x,z))continue;const p=R.P(x,z);if(imSee(p[0],p[1],.6))continue;const h=.3+(i%5)*.07;
  if(i%4===3){R.i('con',x,.25,z,.08,.5,.08,0x4aa040);continue}R.i('cyl',x,h/2,z,.025,h,.025,0x3f9a46);R.i('blm',x,h+.03,z,.12,.09,.12,BLF[(i*7)%BLF.length])}}
/* Seil zwischen zwei lokalen Punkten */
function fjSeil(par,a,b,col,d){const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],L=Math.hypot(dx,dy,dz),s=box(d||.05,d||.05,L,col||0xc8a870,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,par);s.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),new THREE.Vector3(dx/L,dy/L,dz/L));return s}
/* erstes lokales z (von lz aus in Richtung d), an dem Wasser beginnt */
function fjUfer(R,lx,lz,d){for(let i=0;i<200;i++){const z=lz+d*i*.2,p=R.P(lx,z);if(imSee(p[0],p[1]))return z}return lz+d*40}
/* begehbarer Steg vom Land (lz0) ins Wasser (lz1) bei lx, Breite B; die Wasser-Sperre wird dort durch Uferlinien mit Lücke und Steg-Geländer ersetzt */
function fjSteg(R,lx,lz0,lz1,B,o){o=o||{};const g=R.g,L=Math.abs(lz1-lz0),zm=(lz0+lz1)/2,sg=lz1>lz0?1:-1,h=o.h||.5;
  const n=Math.floor(L/.55);for(let i=0;i<n;i++)box(B,.09,.5,i%3?0xa8784a:0x9a6a3a,lx,h,lz0+sg*(.28+i*.55),g,true);
  [-1,1].forEach(s=>box(.16,.2,L,0x6a4a32,lx+s*(B/2-.25),h-.14,zm,g));
  const np=Math.max(2,Math.round(L/2.2));for(let k=0;k<=np;k++){const z=lz0+sg*(.25+(L-.5)*k/np);[-1,1].forEach(s=>{const ph=o.gel?h+1.6:h+.95;cyl(.12,ph,0x5a4030,lx+s*(B/2+.04),ph/2-.6,z,g)})}
  if(o.gel){[-1,1].forEach(s=>{box(.09,.09,L,0x7a5230,lx+s*(B/2+.04),h+.95,zm,g);box(.07,.07,L,0x7a5230,lx+s*(B/2+.04),h+.5,zm,g)});box(B+.1,.09,.09,0x7a5230,lx,h+.95,lz1-sg*.25,g);box(B+.1,.07,.07,0x7a5230,lx,h+.5,lz1-sg*.25,g)}
  /* Kollision: Wasser-Sperren in der Nähe des Stegs durch dünne Uferlinien ersetzen, am Steg eine Lücke lassen */
  const A=R.P(lx,lz0),E=R.P(lx,lz1),dS=(x,z)=>{const vx=E[0]-A[0],vz=E[1]-A[1];let t=((x-A[0])*vx+(z-A[1])*vz)/(vx*vx+vz*vz);t=t<0?0:t>1?1:t;return Math.hypot(x-A[0]-vx*t,z-A[1]-vz*t)},
    dQ=(q,x,z)=>{const vx=q.x2-q.x1,vz=q.z2-q.z1;let t=((x-q.x1)*vx+(z-q.z1)*vz)/(vx*vx+vz*vz||1);t=t<0?0:t>1?1:t;return Math.hypot(x-q.x1-vx*t,z-q.z1-vz*t)};
  const weg=[];for(let i=sperrLinien.length-1;i>=0;i--){const q=sperrLinien[i];if(q.r<1)continue;let m=1e9;for(let k=0;k<=24;k++){const u=k/24;m=Math.min(m,dQ(q,A[0]+(E[0]-A[0])*u,A[1]+(E[1]-A[1])*u))}if(m<q.r+B/2+.6){weg.push(q);sperrLinien.splice(i,1)}}
  weg.forEach(q=>{const vx=q.x2-q.x1,vz=q.z2-q.z1,l=Math.hypot(vx,vz)||1,nx=-vz/l,nz=vx/l,of=q.r-.2,m=Math.max(1,Math.ceil(l/.5));[-1,1].forEach(s=>{for(let k=0;k<m;k++){const a=k/m,b=(k+1)/m,x1=q.x1+vx*a+nx*s*of,z1=q.z1+vz*a+nz*s*of,x2=q.x1+vx*b+nx*s*of,z2=q.z1+vz*b+nz*s*of;if(dS((x1+x2)/2,(z1+z2)/2)<B/2+.05)continue;sperrLinie(x1,z1,x2,z2,.2)}})});
  [-1,1].forEach(s=>R.linie(lx+s*B/2,lz0+sg*.3,lx+s*B/2,lz1,.1));R.linie(lx-B/2,lz1,lx+B/2,lz1,.1);FJ_STEGE.push({dS:dS,hb:B/2});return weg.length}
/* kleines Ruderboot (Bug nach +x) */
function fjBoot(par,col,L,ruder){L=L||5.6;return wkSchiff(par,{L:L,B:L*.31,D:.7,col:col||0x9a6a3a,baenke:2,ruder:ruder==null?2:ruder})}
/* Angelrute in der rechten Hand, Schnur hängt senkrecht mit rotem Schwimmer, Rute wippt */
function fjAngel(m,l,a0,ph,schnur){m.ar.rotation.x=a0;const h=inHand(m,0x8a6a3a,l,.05),sp=grp(0,-l,.05,h),ln=grp(0,0,0,sp),sl=schnur||2.2;box(.015,sl,.015,0xf2f2f2,0,-sl/2,0,ln);sph(.08,0xd8302a,0,-sl,0,ln);
  bewegt(m.ar,t=>{const a=a0+Math.sin(t*1.1+(ph||0))*.07;m.ar.rotation.x=a;ln.rotation.x=-a});return h}
/* Möwe sitzt (lokal) */
function fjMoewe(R,lx,y,lz,ry,s){const p=R.P(lx,lz),v=vogelM(scene,0xf4f4f4,0x9aa0a6,s||1.6);v.position.set(p[0],y,p[1]);v.rotation.y=(ry||0)+R.ry;return v}
/* fliegende Vögel über einem lokalen Punkt (weiß = Möwen) */
function fjFlieg(R,lx,lz,r,y,ph,sp,f1,f2){const p=R.P(lx,lz);flieger(p[0],p[1],r,y,ph,sp,f1||0xf4f4f4,f2||0x9aa0a6)}
/* Tier läuft auf einer festen Runde im Ort (lokale Punkte), schaut in Laufrichtung */
function fjLauf(R,fn,pts,v,ph,sk,y){const B=bahn(pts),w=grp(0,0,0,R.g),t=fn(w);t.scale.setScalar(sk||1);t.position.y=y||0;leben(t);bewegt(w,tt=>{const p=B.at(tt*v+ph);w.position.set(p[0],0,p[1]);w.rotation.y=Math.atan2(-p[3],p[2])});return t}
/* Baumstamm zum Sitzen (lokal, ry: Drehung, Sitzende schauen nach lokal +z der Bank) */
function fjBank(R,lx,lz,ry){const b=grp(lx,0,lz,R.g);b.rotation.y=ry||0;const s=cyl(.36,2.8,0x8a6038,0,.52,0,b,true);s.rotation.z=Math.PI/2;[-1,1].forEach(q=>{cyl(.34,.04,0xd8b47a,q*1.41,.52,0,b).rotation.z=Math.PI/2;box(.4,.3,.55,0x6a4a32,q*.95,.15,0,b)});R.kasten(lx,lz,2.8,.8,ry||0);return b}
/* Figur sitzt auf der Bank (Versatz entlang der Bank) */
function fjSitz(R,lx,lz,ry,off,i,o){const x=lx+Math.cos(ry)*off+Math.sin(ry)*.08,z=lz-Math.sin(ry)*off+Math.cos(ry)*.08;return wkFig(x,z,ry,wko(i,Object.assign({sitzt:1,y:.72},o||{})),R.g)}
/* Fels im Wasser oder am Ufer (lokal), flach, mit Tang am Fuß; gibt die Höhe der Oberseite zurück */
function fjStein(R,lx,lz,r,col,tang){const g=R.g,c=col||FJ_FELS;const m=sph(r,c,lx,0,lz,g,1.25,.42,1);m.castShadow=true;sph(r*.62,dk(c,.9),lx+r*.45,r*.12,lz-r*.3,g,1.2,.55,1);if(tang!==0)R.i('blm',lx,.17,lz,r*1.4,.05,r*1.15,0x5a6a2a);R.i('sph',lx-r*.2,r*.36,lz+r*.2,r*.5,.08,r*.4,FJ_MOOS);return r*.42}
/* Beerenstrauch (lokal) mit roten oder blauen Beeren */
function fjBeere(R,lx,lz,s,f){s=s||1;R.i('sph',lx,.5*s,lz,.95*s,.62*s,.85*s,0x3f8a3a,lx);R.i('sph',lx+.4*s,.62*s,lz+.25*s,.6*s,.45*s,.6*s,0x4a9a44);for(let k=0;k<9;k++){const a=k*2.3,q=.55+(k%3)*.2;R.i('sph',lx+Math.cos(a)*q*s,.55*s+(k%2)*.25*s,lz+Math.sin(a)*q*s*.85,.09,.09,.09,f||0xd8302a)}R.k(lx,lz,.75*s)}

/* ---------- Fischerplatz mit Ruderbooten: Steg in den Fjord, Boote, Angler, Fisch trocknet und wird am Feuer gebraten ---------- */
function ortFischerplatz(){const R=rahmen('Fischerplatz mit Ruderbooten'),g=R.g;
  R.sch(0,0,11.6,0xcdbb8e,.07);for(let i=0;i<46;i++){const a=i*2.4,q=2.5+((i*37)%90)/10,x=Math.cos(a)*q,z=Math.sin(a)*q;if(Math.abs(x)<2.8&&z>4)continue;R.i('sph',x,.07,z,.24,.07,.2,[0xa8a49a,0x9aa0a6,0xb8b0a0][i%3],i)}
  /* Steg in den Fjord (begehbar) */
  const s=fjUfer(R,-6,12,1),S0=s-1.6,S1=s+7.4;fjSteg(R,-6,S0,S1,2.4);
  /* Boot am Steg schaukelt, Fischer reicht einen Korb mit Fisch hinauf */
  {const B=fjBoot(g,0x8a5a32);B.g.position.set(-8.75,B.y,s+3.8);B.g.rotation.y=-Math.PI/2;bewegt(B.g,t=>{B.g.position.y=B.y+Math.sin(t*1.2)*.07;B.g.rotation.z=Math.sin(t*.9)*.03});
    const f=wkFig(.8,0,Math.PI,wko(6,{y:-.42}),B.g);armSchwung(f,'ar',1.5,.45,1.6,0);armSchwung(f,'al',1.5,.45,1.6,0);korbS(B.g,-.9,-.36,0,0xb0b8c0,.7);wkFisch(B.g,1.8,-.25,.3,.8,.4);wkNetz(B.g,-1.6,-.3,0,1.2,.8,0,1,0x6a7a6a);
    fjSeil(g,[-7.25,.85,s+1.2],[-8.6,.75,s+1.4])}
  /* Angler am Ende des Stegs: ein Fischer sitzt, ein Mädchen steht */
  const an=wkFig(-6.6,S1-.55,0,wko(0,{sitzt:1,y:.43,bart:1,bartf:0xd8d0c0}),g);fjAngel(an,2.4,-2.1,0,2.3);R.k(-6.6,S1-.6,.35);
  const ka=wkFig(-5.35,S1-.6,0,wko(9,{s:1,y:.55}),g);fjAngel(ka,1.6,-1.8,2,2.4);R.k(-5.35,S1-.6,.3);korbS(g,-7,.55,S1-1.6,0xb0b8c0,.55);
  fjMoewe(R,-4.76,.86,S0+4.5,1.2,1.5);
  /* Ruderboot fährt auf dem Fjord eine Runde, zwei rudern */
  {const w=grp(0,0,0,g),B=fjBoot(w,0x9a6a3a,5.4,0);B.g.position.y=B.y;
    [[.9,2],[-.7,7]].forEach((q,i)=>{const m=wkFig(q[0],0,-Math.PI/2,wko(q[1],{y:-.42,sitzt:1}),B.g);armSchwung(m,'ar',1.3,.45,2,0);armSchwung(m,'al',1.3,.45,2,0)});
    [-1,1].forEach(sd=>{const q=grp(.3,.25,sd*.72,B.g);box(.07,.07,2.4,0xb8946a,0,0,sd*1.1,q);box(.05,.34,.5,0xb8946a,0,0,sd*2.3,q);bewegt(q,t=>{q.rotation.y=sd*Math.sin(t*2)*.5;q.rotation.x=sd*(-.25+Math.cos(t*2)*.12)})});
    korbS(B.g,-2,-.4,0,0xb0b8c0,.6);
    const P=[[-1,20],[6,19.6],[13,20.4],[14.6,22.6],[13,25],[6,25.4],[-1,25],[-2.4,22.6]].map(q=>[q[0],q[1]+(s-17)]),BB=bahn(P);bewegt(w,t=>{const p=BB.at(t*1.1);w.position.set(p[0],Math.sin(t*1.4)*.04,p[1]);w.rotation.y=Math.atan2(-p[3],p[2])})}
  /* Boot auf Böcken an Land wird mit Teer abgedichtet */
  {const B=fjBoot(g,0x7a5030,6,0);B.g.position.set(7,1.52,1.6);[-1.6,1.6].forEach(x=>{const b=grp(7+x,0,1.6,g);[-.5,.5].forEach(z=>{const l=box(.12,1,.12,0x6a4a32,0,.45,z,b);l.rotation.x=z>0?-.35:.35});box(.14,.12,1.5,0x7a5230,0,.86,0,b)});R.kasten(7,1.6,6.2,2)}
  const tm=wkR(R,7.6,3.5,Math.PI,2,{schuerze:1});{const p=inHand(tm,0x6a4a32,.5,.06);box(.16,.2,.1,0x2a2a2e,0,-.55,.05,p)}armSchwung(tm,'ar',1.2,.4,2.6,0);
  {const t=grp(9.4,0,3.6,g);cyl(.3,.45,0x2a2a2e,0,.23,0,t);cyl(.27,.03,0x0e0e10,0,.46,0,t);R.k(9.4,3.6,.35)}
  /* Junge zeigt stolz einen Fisch */
  const kj=wkR(R,4.4,5,-2.4,4,{s:1});kj.ar.rotation.x=-2.3;{const h=grp(0,-.8,.12,kj.ar);wkFisch(h,0,-.15,0,.85,0).rotation.z=Math.PI/2}bewegt(kj.ar,t=>{kj.ar.rotation.x=-2.2-Math.sin(t*2.4)*.3});
  /* Fischerhütte mit Grassodendach, Ruder lehnen an der Wand */
  {const h=grp(-1,0,-8.6,g);box(4.6,2.1,3.2,0x7a5230,0,1.05,0,h,true);for(let i=0;i<5;i++)box(4.66,.06,3.26,0x5a3a20,0,.3+i*.42,0,h);giebel(h,4.6,3.2,2.1,0x5a8a3a,0x7a5230,.62);for(let i=0;i<8;i++)R.i('con',-3+i*.55,3.2+(i%2)*.1,-8.6+(i%3-1)*.4,.12,.45,.12,0x6aa040);
    box(1,1.75,.06,0x3a2618,.6,.88,1.62,h);box(.08,.08,.08,0xc8a050,.9,.9,1.67,h);
    for(let i=0;i<3;i++){const r=box(.08,2.6,.08,0xb8946a,-1.8+i*.42,1.25,1.85,h);r.rotation.x=-.18;box(.06,.6,.24,0xb8946a,-1.8+i*.42,.2,2.06,h)}
    R.kasten(-1,-8.6,4.8,3.5);R.kasten(-2.4,-6.6,1.6,.6)}
  fjMoewe(R,-1.6,3.42,-8.6,0,1.6);fjMoewe(R,.4,3.4,-8.6,2.6,1.5);
  /* Stockfisch trocknet an zwei Gestellen */
  trockengestell(g,-7.4,-4.6,.35,'fisch');R.kasten(-7.4,-4.6,3.6,.7,.35);trockengestell(g,5.8,-6.6,-.3,'fisch');R.kasten(5.8,-6.6,3.6,.7,-.3);
  /* Feuer: Fische am Stock werden gebraten, eine Frau dreht sie */
  {const c=R.P(2.8,-2.4);feuer(c[0],c[1],.55);for(let k=0;k<5;k++){const a=k/5*6.283+.3,st=grp(2.8+Math.cos(a)*1.2,0,-2.4+Math.sin(a)*1.2,g);st.rotation.y=Math.PI-a;const c2=cyl(.03,1.5,0x8a6a3a,.22,.62,0,st);c2.rotation.z=.42;const f=wkFisch(st,-.08,1.25,0,.6,0,0xc89a50);f.rotation.z=Math.PI/2}}
  const ff=wkR(R,5,-.9,Math.atan2(-2.2,-1.5),1,{sitzt:1});armSchwung(ff,'ar',1.1,.3,1.4,0);
  /* Tisch: Fische werden sortiert, Salzfass, Körbe mit Hering */
  {const t=tischL(g,-6.2,2.6,2.6,1.1,0x9a6a3a);for(let i=0;i<4;i++)wkFisch(t,-.9+i*.55,1.06,0,.9,.3*i);korbS(t,.95,1.02,.1,0xb0b8c0,.55);R.kasten(-6.2,2.6,2.6,1.1)}
  const tf=wkR(R,-6.2,1.25,0,3,{schuerze:1,hut:'kopftuch',hutf:0x3a5a8a});armSchwung(tf,'ar',1.2,.3,3,0);armSchwung(tf,'al',1.1,.2,3,1.4);
  wkFass(g,-8.5,2,.9);R.k(-8.5,2,.5);sph(.3,0xf2f2f2,-8.5,.95,2,g,1,.3,1);
  [[-3.9,7.6,0xb0b8c0],[-4.8,8.5,0xc89a50],[-3.7,9.2,0xb0b8c0]].forEach(p=>{korbS(g,p[0],0,p[1],p[2],.9);R.k(p[0],p[1],.45)});
  wkLaeufer(R,[[-3,5.6],[-3.4,1.4],[-5,-.7],[-8.8,-.4],[-10.2,3.4],[-7.4,6.2]],1,0,wko(5,{korb:1}));
  /* Netz hängt zum Trocknen an zwei Pfosten */
  {const a=[2.6,-9.8],b=[6.6,-9.4];[a,b].forEach(p=>{cyl(.1,2.4,0x6a4a32,p[0],1.2,p[1],g,true);R.k(p[0],p[1],.2)});box(4.1,.08,.08,0x6a4a32,4.6,2.3,-9.6,g).rotation.y=-.1;const n=wkNetz(g,4.6,.5,-9.6,3.8,1.8,-.1,0,0x5a6a5a);bewegt(n,t=>{n.rotation.x=Math.sin(t*1.3)*.07});R.linie(a[0],a[1],b[0],b[1],.15)}
  /* Boot liegt kieloben am Strand, Rudergestell mit Rudern, Möwe am Strand */
  {const B=fjBoot(g,0x8a6038,4.8,0);B.g.position.set(9.6,.62,-3.4);B.g.rotation.set(Math.PI,Math.PI/2,0);R.kasten(9.6,-3.4,1.7,4.8)}
  {const r=grp(-10.8,0,-1.6,g);r.rotation.y=Math.PI/2;[-1.6,1.6].forEach(x=>cyl(.08,1.6,0x6a4a32,x,.8,0,r,true));box(3.4,.1,.1,0x6a4a32,0,1.5,0,r);for(let i=0;i<6;i++){const o=box(.08,3,.08,0xb8946a,-1.3+i*.52,1.4,.35,r);o.rotation.x=-.2;box(.06,.6,.24,0xb8946a,-1.3+i*.52,.2,.62,r)}R.kasten(-10.8,-1.6,.9,3.6)}
  fjMoewe(R,1.2,.07,6.2,2.2,1.6);fjMoewe(R,-1.8,.07,3.4,-1,1.5);
  /* Katze Frida wartet bei den Fischkörben */
  wkTier(R,p=>katzeM(p,0xe8e0d0),-4.4,10.4,2.2,1.25,.35);
  fjFlieg(R,-2,24,7,8,1,.35);fjFlieg(R,6,-4,9,10,3,.3);
  fjRand(R,34,9.8,11.8,(x,z)=>z>6&&x<-2)}

/* ---------- Robbenfelsen: Aussichtssteg mit Geländer, Robben liegen auf flachen Felsen und schwimmen, Familien schauen zu ---------- */
function ortRobbenfelsen(){const R=rahmen('Robbenfelsen'),g=R.g;
  R.sch(0,-1.4,8.4,0xc8c0a8,.07);fjWiese(R,0,6,8,90,(x,z)=>Math.abs(x)<2.8||Math.hypot(x,z+1.4)<8.6);for(let i=0;i<40;i++){const a=i*2.4,q=2+((i*31)%60)/10,x=Math.cos(a)*q,z=-1.4+Math.sin(a)*q;if(Math.abs(x)<2.8&&z>3)continue;const p=R.P(x,z);if(imSee(p[0],p[1],.5))continue;R.i('sph',x,.08,z,.26,.08,.22,[0xa8a49a,0x9aa0a6,0xb8b0a0][i%3],i)}
  const s0=fjUfer(R,0,2,-1);
  /* Aussichtssteg in den Fjord */
  fjSteg(R,0,s0+2.4,s0-5.2,4,{gel:1});
  /* flache Felsen im Wasser mit Robben */
  const F=[[-7,-8.6,2.2],[-12.6,-12.2,1.3],[6.8,-9.2,2.4],[12,-5.8,1.4],[-12.4,-4.6,1.2]],top=F.map(f=>fjStein(R,f[0],f[1]+(s0+4.3),f[2]));
  const robbe=(i,dx,dz,ry,sk)=>{const f=F[i],t=wkRobbeM(g);t.position.set(f[0]+dx,top[i]-.12*sk,f[1]+(s0+4.3)+dz);t.rotation.y=ry;t.scale.setScalar(sk);leben(t);return t};
  robbe(0,-.4,.2,.4,1.25);robbe(0,1,-.6,2.6,.75);robbe(2,-.6,.3,-.3,1.3);robbe(2,.9,-.5,2.9,1.2);robbe(1,0,0,1.6,1.1);robbe(3,.1,.1,-2.2,1.1);robbe(4,0,0,.9,1);
  /* zwei Robben schwimmen um die Felsen (nur Kopf und Rücken über Wasser) */
  [[-7,-8.6,4.2,3.6,.55,0],[6.8,-9.2,4,3.6,.5,2.5]].forEach(q=>{const P=[];for(let k=0;k<16;k++){const a=k/16*6.283;P.push([q[0]+Math.cos(a)*q[2],q[1]+(s0+4.3)+Math.sin(a)*q[3]])}fjLauf(R,p=>{const t=wkRobbeM(p);return t},P,q[4],q[5]*3,1.1,-.3)});
  /* Kormoran trocknet die Flügel auf einem Pfahl */
  {const lz=-12.8+(s0+4.3);cyl(.14,2,0x5a4030,12.6,.9,lz,g,true);const v=grp(12.6,1.9,lz,g);v.rotation.y=-Math.PI/2;sph(.22,0x1e1e22,0,.35,0,v,1,1.6,.9);sph(.13,0x1e1e22,.06,.78,0,v);cone(.04,.24,0xd8a030,.24,.78,0,v).rotation.z=-Math.PI/2;
    [-1,1].forEach(z=>{const fl=grp(0,.5,z*.18,v);box(.36,.5,.04,0x26262a,0,0,z*.25,fl).rotation.x=z*.5;bewegt(fl,t=>{fl.rotation.x=z*(Math.sin(t*3)*.12)})})}
  /* Möwen auf den Felsen */
  fjMoewe(R,-6.2,top[0]+.02,-9.6+(s0+4.3),1,1.6);fjMoewe(R,7.6,top[2]+.02,-10.6+(s0+4.3),2.2,1.6);fjMoewe(R,12.2,top[3]+.02,-6+(s0+4.3),.4,1.5);
  /* Eiderenten schwimmen zwischen Steg und Felsen */
  [0,1,2].forEach(i=>fjLauf(R,ente,[[-2.4,-10.6+(s0+4.3)],[2.2,-10.9+(s0+4.3)],[2.8,-12.8+(s0+4.3)],[-2.6,-13.2+(s0+4.3)]],.45,i*1.8,.75,-.08));
  /* Kinder am Ende des Stegs zeigen auf die Robben */
  const k1=wkFig(-1.3,s0-4.3,Math.PI,wko(4,{s:1,y:.5}),g);R.k(-1.3,s0-4.3,.3);bewegt(k1.ar,t=>{k1.ar.rotation.x=-1.7-Math.sin(t*2.6)*.25});
  const k2=wkFig(1.35,s0-4.5,Math.PI-.4,wko(9,{s:1,y:.5}),g);R.k(1.35,s0-4.5,.3);k2.al.rotation.x=-1.2;k2.ar.rotation.x=-1.2;
  /* Mutter zeigt, Vater trägt ein Kind auf den Schultern */
  const mu=wkR(R,-4.4,s0+2.2,Math.PI+.3,1,{});bewegt(mu.ar,t=>{mu.ar.rotation.x=-1.6-Math.sin(t*1.5)*.15});
  {const ry=Math.PI-.2,va=wkR(R,3.6,s0+2.6,ry,2,{bart:1});va.al.rotation.x=-1.1;va.ar.rotation.x=-1.25;const ki=wkFig(3.6+Math.sin(ry)*.62,s0+2.6+Math.cos(ry)*.62,ry+.5,wko(7,{s:.85,y:1.22,sitzt:1}),g);ki.al.rotation.x=-.8;bewegt(ki.ar,t=>{ki.ar.rotation.x=-1.8-Math.sin(t*2.2)*.2})}
  /* Großeltern auf der Bank am Ufer */
  fjBank(R,7.4,1.4,Math.PI+.35);fjSitz(R,7.4,1.4,Math.PI+.35,-.6,8,{bart:1,bartf:0xf2f2f2,hr:0xd8d0c0});const om=fjSitz(R,7.4,1.4,Math.PI+.35,.65,11,{hr:0xe8e8e8,hut:'kopftuch',hutf:0xc8b078});armSchwung(om,'ar',1,.2,1.2,0);
  /* Fischerin flickt am Ufer ein Netz */
  {const n=wkR(R,-8.6,1.4,-2.2,5,{sitzt:1});armSchwung(n,'ar',1,.4,3,0);armSchwung(n,'al',.9,.3,3,1.6);wkNetz(g,-7.4,.08,.4,2.4,1.6,.4,1,0x6a7a6a);korbS(g,-9.8,0,3,0xb0b8c0,.8);R.k(-9.8,3,.45)}
  /* Familie macht Picknick auf einer Decke, Kind sitzt auf Treibholz */
  {box(2.6,.04,2,0x9a3a2a,-6.6,.09,6.4,g);for(let k=0;k<4;k++)box(.16,.045,2,0xe8c870,-7.6+k*.66,.1,6.4,g);gefaess(g,-6.4,.1,6.2,.7,0x9a6a42);sph(.28,0xc89050,-7,.2,6.8,g,1.3,.5,1);korbS(g,-5.8,.1,6.9,0xd8302a,.6);
    const a=wkFig(-7.6,5.9,.4,wko(3,{sitzt:1,y:.04}),g);armSchwung(a,'ar',1,.25,1.4,0);const b=wkFig(-5.6,5.6,-.5,wko(10,{s:1,sitzt:1,y:.04}),g);bewegt(b.ar,t=>{b.ar.rotation.x=-1.9-Math.sin(t*2)*.3});R.kasten(-6.6,6.2,3,2.4)}
  {const l=cyl(.3,3.2,0xb8a890,6.2,.3,6.6,g,true);l.rotation.z=Math.PI/2;l.rotation.y=.4;cyl(.18,.9,0xa89880,7.4,.55,7.2,g).rotation.z=1;R.kasten(6.2,6.6,3.2,.7,.4);const k=wkFig(5.8,6.8,.4,wko(4,{s:1,sitzt:1,y:.48}),g);armSchwung(k,'ar',1,.4,2,0)}
  {const p=R.P(9.4,4.4);steinmann(p[0],p[1],.8)}
  /* große Ufersteine, Strandhafer */
  [[-10.6,-1.4,1.1],[10.6,-2.6,1],[-5.4,2.6,.7]].forEach(f=>{const p=R.P(f[0],f[1]);fels(p[0],p[1],f[2])});
  for(let i=0;i<22;i++){const x=-11+((i*53)%220)/10,z=3+((i*29)%70)/10;if(Math.abs(x)<3)continue;R.i('con',x,.4,z,.1,.8,.1,0xa8b060);R.i('con',x+.2,.35,z+.15,.08,.7,.08,0x9ab050)}
  fjFlieg(R,0,-12,9,9,2,.32);fjFlieg(R,-4,-8,6,12,4,.4);
  fjRand(R,30,9.6,12.2,(x,z)=>z<s0+1.5)}

/* ---------- Wasserfall am Fjord: Felswand mit Wasserfall, Becken mit Gischt und Regenbogen, Aussichtsfels mit Wanderer, Wasserholerinnen ---------- */
function ortWasserfall(){const R=rahmen('Wasserfall am Fjord'),g=R.g;
  R.sch(0,0,12.4,0x86b45a,.05);
  /* Felswand (lx > 11) aus drei Blöcken mit Buckeln, oben Gras und kleine Fichten */
  [[12.6,-8.6,3.4,7.2,7.6],[12.4,-3,3,6.4,10.4],[12.8,2.8,3.6,7.4,8.8],[12.2,7.6,3,4.4,5.6]].forEach((b,i)=>{const c=[0x8a8f8c,0x969a96,0x7e8480,0x8e928a][i];box(b[2],b[4],b[3],c,b[0],b[4]/2,b[1],g,true);
    box(b[2]+.2,.3,b[3]+.1,0x5f9a3a,b[0],b[4]+.12,b[1],g);for(let k=0;k<3;k++){sph(1,dk(c,.92+k*.04),b[0]-b[2]/2+.1,b[4]*(.25+k*.25),b[1]+(k-1)*b[3]*.28,g,.6,b[4]*.18,b[3]*.22);R.i('sph',b[0]-b[2]/2-.05,b[4]*(.3+k*.27)+.3,b[1]-(k-1)*b[3]*.25,.3,.25,.9,FJ_MOOS)}
    if(i!==1)for(let k=0;k<2;k++){const z=b[1]+(k?.9:-.9)*b[3]*.25,x=b[0]+(k?.5:-.3);R.i('cyl',x,b[4]+.9,z,.14,1.8,.14,0x5a3a26);R.i('con',x,b[4]+2.2,z,1,2.6,1,0x2f6b44);R.i('con',x,b[4]+3.3,z,.7,1.8,.7,0x357a4e)}});
  R.kasten(12.6,-.6,3.8,21);
  /* Bach oben auf der Felswand bis zur Kante, Wasserfall fällt ins Becken */
  box(3.6,.08,2,FJ_HELL,12.6,10.62,-3,g);box(.34,10.4,2.4,0x8ed2f2,10.82,5.25,-3,g);box(.3,9.8,1.2,0xc8ecfa,10.7,5.2,-3,g);
  {const st=grp(0,0,0,g);for(let k=0;k<9;k++)box(.06,.9,.14,0xffffff,10.6,10-k*1.2,-3.9+((k*7)%9)*.22,st);bewegt(st,t=>{st.position.y=-((t*2.6)%1.2)})}
  /* Becken mit Steinrand, Schaum und Gischt */
  {const c=[8,-3];mesh(gDisc,FJ_WASSER,c[0],.1,c[1],3.3,.18,3.1,g).receiveShadow=true;mesh(gDisc,FJ_HELL,c[0]-.4,.12,c[1]+.2,2,.18,1.8,g);mesh(gDisc,0xeaf6fa,10,.14,-3,1.4,.1,1.3,g);
    for(let k=0;k<22;k++){const a=k/22*6.283;if(Math.cos(a)>.75)continue;R.i('sph',c[0]+Math.cos(a)*3.5,.16,c[1]+Math.sin(a)*3.3,.5+(k%3)*.12,.3,.42,[0x9aa0a6,0x8a8f96,0xa8aca8][k%3],k)}R.k(c[0],c[1],3.2);
    const gm=new THREE.MeshLambertMaterial({color:0xffffff,transparent:true,opacity:.6}),gi=grp(9.9,0,-3,g);for(let k=0;k<4;k++){const m=new THREE.Mesh(gSph,gm);m.position.set(-.3*(k%2),.5+k*.25,(k-1.5)*.55);gi.add(m)}gi.userData.keep=1;bewegt(gi,t=>{gi.children.forEach((m,k)=>{const u=(t*.8+k*.25)%1;m.scale.setScalar(.45+u*.55);m.position.y=.3+u*1.6})});
    /* Regenbogen im Sprühnebel */
    [0xe84a4a,0xf2a030,0xf2e040,0x5ac05a,0x4a8ae8].forEach((f,k)=>{const r=new THREE.Mesh(new THREE.TorusGeometry(3.4-k*.2,.1,4,28,Math.PI),new THREE.MeshBasicMaterial({color:f,transparent:true,opacity:.42,depthWrite:false}));r.position.set(8.4,.6,-3);r.rotation.y=Math.PI/2;g.add(r)});
    /* Wasseramsel auf einem Stein im Becken */
    sph(.45,0x8a8f96,6.6,.2,-4.2,g,1.2,.6,1);const v=vogelM(g,0x3a2a22,0xf2f2f2,1.7);v.position.set(6.6,.42,-4.2);v.rotation.y=-.5;bewegt(v,t=>{v.position.y=.42-Math.max(0,Math.sin(t*4))*.06})}
  /* Aussichtsfels mit Stufen, Wanderer mit Stab und Rucksack schaut zum Wasserfall */
  {const x=-3.6,z=-7.6;sph(2.4,FJ_FELS,x,.2,z,g,1.1,.75,1).castShadow=true;sph(1.4,dk(FJ_FELS,.92),x+1.6,.1,z-1.2,g,1,.8,1);R.i('sph',x-.3,1.92,z-.3,1.6,.14,1.3,FJ_MOOS);[[0,-4.8,.5],[.2,-5.5,1.1]].forEach(p=>box(1.2,p[2],.8,0x9aa0a6,x+p[0],p[2]/2,p[1],g,true));R.k(x,z,2.5);R.kasten(x+.1,-5.2,1.3,1.6);
    const w=wkFig(x+.2,z+.2,Math.atan2(11.6,4.6),wko(2,{y:1.95,ruck:0x8a5a32,hut:'muetze',hutf:0x9a3a2a}),g);const st=inHand(w,0x7a5a3a,1.9,.06);w.ar.rotation.x=-.4;bewegt(w.al,t=>{w.al.rotation.x=-2.2-Math.sin(t*1.3)*.25});
    const w2=wkFig(x-.9,z-.4,Math.atan2(11,5.4),wko(7,{y:1.95,ruck:0x5a7a3a}),g);w2.al.rotation.x=-.3}
  /* Wasserholerin kniet am Becken und schöpft, zweite trägt Eimer am Tragjoch */
  {const wh=wkR(R,4.3,-.6,Math.atan2(3.7,-2.4),1,{sitzt:1,hut:'kopftuch',hutf:0xf2f0e6});armSchwung(wh,'ar',.9,.5,1.5,0);const p=R.P(5,-1.4);eimer(p[0],p[1],0x8a5a32,null)}
  {const m=wkLaeufer(R,[[3.6,1.6],[4.6,6.4],[0,9.6],[-4.2,6.6],[-3,1.8]],.9,0,wko(3,{}));box(2,.1,.1,0x8a6038,0,1.84,-.2,m.g);[-1,1].forEach(q=>{box(.03,.5,.03,0x6a5a40,q*.92,1.58,-.2,m.g);cyl(.26,.42,0x9a6a3a,q*.92,1.12,-.2,m.g);cyl(.23,.03,FJ_HELL,q*.92,1.34,-.2,m.g)})}
  /* Kinder am Becken: eins zeigt auf den Regenbogen, eins wirft Steinchen */
  const k1=wkR(R,5,-6.8,.5,4,{s:1});k1.ar.rotation.x=-2.5;bewegt(k1.ar,t=>{k1.ar.rotation.x=-2.4-Math.sin(t*2)*.15});
  const k2=wkR(R,6.6,-7.5,.1,9,{s:1});armSchwung(k2,'ar',1.2,1.1,2.4,0);
  /* alte Frau ruht auf dem Baumstamm */
  fjBank(R,-6.8,2.4,Math.PI/2-.3);const al=fjSitz(R,-6.8,2.4,Math.PI/2-.3,.4,13,{hr:0xe8e8e8,hut:'kopftuch',hutf:0x7a5a8a});armSchwung(al,'ar',.8,.15,1,0);
  /* Hund trinkt am Becken */
  wkTier(R,hundM,4.4,-5.2,-.6,1.05,.5);
  /* Felsen mit Moos, Farne, Bäume */
  [[-8,-5,1.2],[-9.6,-9.6,1.4],[2.2,-10.2,1],[8.4,5.8,1.1],[-10.8,0,.9]].forEach(f=>{const p=R.P(f[0],f[1]);fels(p[0],p[1],f[2])});
  for(let i=0;i<26;i++){const a=i*2.4,q=5+((i*37)%70)/10,x=Math.cos(a)*q,z=Math.sin(a)*q*.9;if(Math.abs(x)<3&&z>0||Math.hypot(x-8,z+3)<4.4||Math.hypot(x+3.6,z+7.6)<3||x>9.4)continue;const p=R.P(x,z);farn(p[0],p[1],1+(i%3)*.2)}
  [[-9,6.4,4],[-11,-5.8,2],[2.6,-12,3],[7.6,9,3],[-6.4,-11.2,4]].forEach((b,i)=>{const p=R.P(b[0],b[1]);baum(p[0],p[1],b[2],.9+(i%2)*.2)});
  {const p=R.P(8,-3);libelle(p[0],p[1],2.6,1.2,1,0x2a9ad8)}
  {const p=R.P(-1.2,-10.4);steinmann(p[0],p[1],.9)}fjWiese(R,-2,2,10,110,(x,z)=>Math.abs(x)<2.8&&z>3||Math.hypot(x-8,z+3)<4||Math.hypot(x+3.6,z+7.6)<2.8||x>9.6);
  fjRand(R,30,9.6,12.4,(x,z)=>x>8)}

/* ---------- Birkenwald mit Elchen: Lichtung mit Elchkuh und Kalb, Beerensammlerinnen, Birkenrinde, Pilze, Eichhörnchen ---------- */
function ortBirkenwald(){const R=rahmen('Birkenwald mit Elchen'),g=R.g;
  R.sch(0,-3,8.6,0x8cc05a,.05);R.sch(0,0,17.6,0x6f9e48,.035);
  /* Pfad aus Laub und Erde durch den Wald zur Lichtung */
  for(let i=0;i<10;i++)R.i('sph',Math.sin(i*.9)*.6,.03,8-i*.9,1.3,.03,.9,0xb8a070,i);
  /* helle Birken rund um die Lichtung, dazwischen Kiefern */
  const BES=[[5.6,-12.4,2.6],[-7.6,1.8,1.8],[-9.2,3.6,1.6],[-6.4,4.4,1.6],[6.8,4.8,1.6],[8.6,3,1.6],[-3.4,-12.6,1.6],[-1.4,-13.6,1.6],[7.2,6.4,1.4],[8.2,6.6,1.2],[-2.4,-11.2,1.4],[-8.6,-6.6,2],[-7.4,-5.8,1.4],[-5.4,-7.3,1.6],[-6.4,-4.6,1.2],[8.4,-2,3.2],[-5.4,7.2,1.4],[-4.2,7.6,1.4],[3.6,8.4,1.4],[-11,-2.4,1.4],[11.4,-6.6,1.4],[-10.4,6.8,2]];
  let n=0;for(let i=0;i<90&&n<34;i++){const a=i*2.39996,q=9.2+((i*53)%80)/10,x=Math.cos(a)*q,z=-3+Math.sin(a)*q;if(Math.hypot(x,z)>17.4||Math.abs(x)<3.6&&z>3||BES.some(b=>Math.hypot(x-b[0],z-b[1])<b[2]))continue;const p=R.P(x,z);baum(p[0],p[1],i%6===5?4:3,.95+((i*7)%5)*.08);n++}
  {const p=R.P(-8.6,-6.6);baum(p[0],p[1],3,1.15)}
  /* Elchkuh und Kalb laufen langsam über die Lichtung, ein Elchbulle steht am Waldrand */
  const L=[];for(let k=0;k<18;k++){const a=k/18*6.283;L.push([Math.cos(a)*4.4,-4+Math.sin(a)*3.4])}
  fjLauf(R,p=>wkElchM(p,true),L,.32,0,1.05);fjLauf(R,p=>wkElchM(p,true),L,.32,-3.4,.62);
  wkTier(R,p=>wkElchM(p,false),5.6,-12.4,2.7,1.1,1.3);
  /* Beerensträucher, zwei Sammlerinnen mit Körben, ein Kind */
  [[-7.6,1.8,0xd8302a],[-9.2,3.6,0x3a3a8a],[-6.4,4.4,0xd8302a],[6.8,4.8,0x3a3a8a],[8.6,3,0xd8302a],[-3.4,-12.6,0x3a3a8a],[-1.4,-13.6,0xd8302a]].forEach((b,i)=>fjBeere(R,b[0],b[1],.95+(i%2)*.15,b[2]));
  const s1=wkR(R,-7.6,3.4,Math.PI-.3,1,{korb:1});armSchwung(s1,'ar',1,.35,2.2,0);s1.g.rotation.order='YXZ';s1.g.rotation.x=.18;
  const s2=wkR(R,7.2,6.4,Math.PI+.4,5,{hut:'kopftuch',hutf:0xd8302a});armSchwung(s2,'ar',1.1,.35,2.4,1);korbS(g,8.2,0,6.6,0x3a3a8a,.8);R.k(8.2,6.6,.4);
  const s3=wkR(R,-2.4,-11.2,Math.PI,9,{s:1,korb:1});armSchwung(s3,'ar',1,.4,2.6,2);
  /* Birkenrinde-Sammler schält Rinde, Rindenrollen im Korb und auf dem Stapel */
  {const p=R.P(-8.6,-6.6);cyl(.22,.7,0xc8783a,-8.6,1.6,-6.6,g);const m=wkR(R,-7.4,-5.8,Math.atan2(-1.2,-.8),0,{bart:1});const h=inHand(m,0x6a4a32,.35,.05);box(.04,.18,.12,0xc8ccd0,0,-.42,.05,h);armSchwung(m,'ar',1.4,.3,2,0);
    for(let k=0;k<6;k++){const r=cyl(.16,.9,k%2?0xf2eee4:0xe8e4da,-5.6+(k%3)*.36,.17+(k>2?.3:0),-7.4+(k>2?.15:0),g);r.rotation.x=Math.PI/2;cyl(.1,.92,0xc8783a,-5.6+(k%3)*.36,.17+(k>2?.3:0),-7.4+(k>2?.15:0),g).rotation.x=Math.PI/2}R.kasten(-5.2,-7.3,1.4,1.1);korbS(g,-6.4,0,-4.6,0xf2eee4,.8);R.k(-6.4,-4.6,.4)}
  /* umgestürzte Birke, Frau sitzt darauf und sortiert Pilze */
  {const l=cyl(.32,5.4,0xe8e4da,8.4,.32,-2,g,true);l.rotation.x=Math.PI/2;for(let k=0;k<6;k++)R.i('box',8.4+(k%2?.2:-.2),.5,-4.2+k*.85,.18,.05,.3,0x3a3a3a);cyl(.3,.04,0xd8c8a0,8.4,.32,.72,g).rotation.x=Math.PI/2;R.kasten(8.4,-2,.8,5.6);
    const f=wkFig(8.2,-1.4,-Math.PI/2,wko(3,{sitzt:1,y:.5}),g);armSchwung(f,'ar',1,.3,2,0);korbS(g,7,0,-1.2,0xa8703a,.75);R.k(7,-1.2,.4)}
  /* Großvater und Enkel beobachten die Elche hinter einer Birke */
  {const o=wkR(R,-5.4,7.2,Math.PI-.45,6,{bart:1,bartf:0xf2f2f2,hr:0xd8d0c0});o.al.rotation.x=-.4;const st=inHand(o,0x7a5a3a,1.5,.06);const k=wkR(R,-4.2,7.6,Math.PI-.35,4,{s:1});bewegt(k.ar,t=>{k.ar.rotation.x=-1.6-Math.sin(t*2)*.2})}
  /* Eichhörnchen auf Baumstümpfen, eins klettert am Stamm */
  [[3.6,8.4],[-11,-2.4],[11.4,-6.6]].forEach((q,i)=>{const p=R.P(q[0],q[1]);stumpf(p[0],p[1],.8);const e=wkTier(R,eichM,q[0],q[1],i*2,1.15);e.position.y=.58});
  {const p=R.P(-10.4,6.8);baum(p[0],p[1],3,1.05);const e=grp(-10.12,0,6.8,g),t=eichM(e);e.rotation.y=Math.PI;t.scale.setScalar(1.1);t.rotation.z=Math.PI/2;leben(t);bewegt(e,tt=>{e.position.y=1+Math.abs(Math.sin(tt*.5))*3})}
  /* Pilze, Moos, Farn, Heidekraut, Blumen */
  for(let i=0;i<40;i++){const a=i*2.4,q=8+((i*37)%90)/10,x=Math.cos(a)*q,z=-3+Math.sin(a)*q;if(Math.abs(x)<3&&z>3||Math.hypot(x,z)>17.5)continue;const p=R.P(x,z);if(i%4===0)pilz(p[0],p[1],1.1);else if(i%4===1)farn(p[0],p[1],1.1);else if(i%4===2)moos(p[0],p[1],1.2);else heide(p[0],p[1],1)}
  fjWiese(R,0,-3,8,90,(x,z)=>Math.abs(x)<2.6&&z>2);
  [[8.4,-3.4,1],[8.5,-.2,4]].forEach(q=>{const p=R.P(q[0],q[1]);sitz(p[0],.62,p[1],q[2],q[2],1.5)});
  fjFlieg(R,0,-3,8,9,1,.3,SV[0][0],SV[0][1]);{const p=R.P(-3,-1);falter(p[0],p[1],3,1.4,1,0xf6d030);falter(p[0]+4,p[1]+2,2.4,1.6,3,0xffffff)}}

/* ---------- Badehaus am Bach: Dampfbad mit Grassodendach, Steinofen, Holzbottiche, Badesteg, Handtücher auf der Leine ---------- */
function ortBadehaus(){const R=rahmen('Badehaus am Bach'),g=R.g;
  R.sch(0,-1,9.6,0xcdbb8e,.06);
  const s=fjUfer(R,2,0,-1);
  /* Badehaus aus Holz mit gewölbtem Grassodendach, Tür steht offen, Dampf kommt heraus */
  {const h=grp(-3.4,0,-4,g);box(4.6,2.1,3.6,0x8a5a32,0,1.05,0,h,true);for(let i=0;i<5;i++)box(4.66,.07,3.66,0x6a4220,0,.25+i*.42,0,h);giebel(h,4.6,3.6,2.1,0x5a8a3a,0x8a5a32,.55);
    box(1,1.7,.06,0x1e140c,.6,.85,1.82,h);const tr=grp(1.1,0,1.83,h);box(.95,1.68,.08,0x7a4a28,-.48,.84,0,tr);tr.rotation.y=-1.2;
    for(let i=0;i<9;i++)R.i('con',-5.6+i*.55,3.1+(i%3)*.08,-4+(i%3-1)*.6,.12,.45,.12,0x6aa040);rauch(h,.6,1.7,2);rauch(h,-1,3.4,0);R.kasten(-3.4,-4,4.8,3.8)}
  /* Mann im Badetuch kommt dampfend heraus */
  {const m=wkR(R,-2.2,-1,0,0,{j:0xf2f0e6,h:0xf2f0e6,hut:'kopftuch',hutf:0xf2f0e6});bewegt(m.al,t=>{m.al.rotation.x=-.6-Math.sin(t*1.8)*.2})}
  /* Steinofen: Steine werden im Feuer heiß gemacht, Frau holt sie mit der Zange */
  {const o=grp(-8,0,-1.6,g);for(let k=0;k<16;k++){const a=k/8*6.283,y=k<8?.3:.85,r=k<8?1:.7;sph(.34,[0x8a8f96,0x9aa0a6,0x7a7f86][k%3],Math.cos(a)*r,y,Math.sin(a)*r,o,1.2,.8,1)}sph(.5,0x8a8f96,0,1.3,0,o,1,.7,1);
    const gl=new THREE.Mesh(gSph,new THREE.MeshBasicMaterial({color:0xff7a20}));gl.scale.set(.45,.3,.2);gl.position.set(.55,.42,.6);o.add(gl);bewegt(gl,t=>{gl.scale.y=.28+Math.sin(t*5)*.06});rauch(o,0,1.6,0);R.k(-8,-1.6,1.3);
    const f=wkR(R,-9.2,.2,Math.atan2(1.2,-1.8),5,{schuerze:1});const z=inHand(f,0x3a3a3e,.9,.05);sph(.16,0x6a6e74,0,-.95,.05,z);armSchwung(f,'ar',1.1,.35,1.6,0);
    const p=R.P(-5.6,-1.2);eimer(p[0],p[1],0x8a5a32,null);kreis(p[0],p[1],.4)}
  {const p=R.P(-8.2,3);holzstapel(p[0],p[1],R.ry+.3)}
  wkLaeufer(R,[[-6.2,4.8],[-4.6,2.6],[-5.4,.6],[-6.8,.9],[-6.2,3.2]],.8,0,wko(2,{}));
  /* zwei Holzbottiche mit warmem Wasser, in einem sitzt eine Frau mit Kopftuch */
  [[3.4,-3.2],[6,-1.4]].forEach((q,i)=>{const b=grp(q[0],0,q[1],g);cyl(1,.9,0x8a5a32,0,.45,0,b,true);[.2,.7].forEach(y=>cyl(1.02,.08,0x4a3a2a,0,y,0,b));cyl(.92,.04,FJ_HELL,0,.86,0,b);R.k(q[0],q[1],1.05);if(i===0){const m=wkFig(0,0,Math.PI*.8,wko(1,{sitzt:1,y:.18,hut:'kopftuch',hutf:0xf2f0e6}),b);m.bl.rotation.x=0;m.br.rotation.x=0;armSchwung(m,'ar',.9,.3,1.4,0)}else rauch(b,0,.9,0)});
  /* Badesteg in den Bach, Mann sitzt am Ende und lässt die Füße baumeln */
  fjSteg(R,1.6,s+1.6,s-3.2,2.2);
  {const m=wkFig(1.3,s-2.7,Math.PI,wko(6,{sitzt:1,y:.43}),g);R.k(1.3,s-2.7,.35);armSchwung(m,'al',.6,.2,1.2,0);[-1,1].forEach(q=>box(.08,1.4,.08,0x6a4a32,1.6+q*.5,.1,s-3.35,g));for(let k=0;k<3;k++)box(1,.06,.06,0x6a4a32,1.6,-.25+k*.4,s-3.35,g)}
  /* Kinder planschen am Ufer, Wasser spritzt */
  {const z0=fjUfer(R,-4.6,0,-1);[[-4.6,z0+.8,4],[-6.4,fjUfer(R,-6.4,0,-1)+.8,9]].forEach((q,i)=>{const k=wkR(R,q[0],q[1],Math.PI,q[2],{s:1});armSchwung(k,'ar',1.6,.8,4,i);armSchwung(k,'al',1.6,.8,4,i+1.6)});
    const sp=grp(-5.5,0,z0-.8,g);for(let k=0;k<6;k++)sph(.12,0xeaf6fa,(k-2.5)*.35,.3,(k%2)*.3,sp);bewegt(sp,t=>{sp.children.forEach((c,k)=>{const u=(t*1.6+k*.17)%1;c.position.y=.25+Math.sin(u*Math.PI)*.8})})}
  /* Handtücher auf der Leine wehen */
  {const a=[3.6,2.6],b=[8.6,.8];[a,b].forEach(p=>{cyl(.08,2,0x6a4a32,p[0],1,p[1],g,true);R.k(p[0],p[1],.2)});fjSeil(g,[a[0],1.9,a[1]],[b[0],1.9,b[1]],0xe8e0cc,.04);R.linie(a[0],a[1],b[0],b[1],.12);
    const ry=Math.atan2(-(b[1]-a[1]),b[0]-a[0]);[0,1].forEach(j=>{const t=grp(0,1.9,0,g);t.userData.keep=1;for(let k=0;k<2;k++){const u=.2+(j*2+k)*.2,c=grp(a[0]+(b[0]-a[0])*u,0,a[1]+(b[1]-a[1])*u,t);c.rotation.y=ry;box(.8,.9,.03,[0xf2f0e6,0xc89a30,0x9a3a2a,0x6a8aa8][j*2+k],0,-.45,0,c);box(.8,.08,.035,0xd8d0c0,0,-.86,0,c)}bewegt(t,tt=>{t.children.forEach((c,k)=>{c.rotation.x=Math.sin(tt*2+j+k)*.18})})})}
  /* Bank: zwei in Tücher gewickelt ruhen sich aus, eine trinkt aus einem Becher */
  fjBank(R,5.8,5.8,-.25);fjSitz(R,5.8,5.8,-.25,-.6,7,{j:0xf2f0e6,hut:'kopftuch',hutf:0xf2f0e6});{const m=fjSitz(R,5.8,5.8,-.25,.65,8,{j:0xe8e0cc});const c=grp(0,-.8,.12,m.ar);cyl(.1,.22,0x9a6a3a,0,0,0,c);m.ar.rotation.x=-2.4;bewegt(m.ar,t=>{m.ar.rotation.x=-2.3-Math.max(0,Math.sin(t*.8))*.5})}
  /* Haufen Badesteine, Korb mit Tüchern, Wassertrog, geschnitzte Giebelbretter */
  for(let k=0;k<10;k++)R.i('sph',-6.4+(k%4)*.35,.2+(k>5?.3:0),-3.4+((k*3)%4)*.3,.32,.24,.3,[0x8a8f96,0x9aa0a6,0x6e7278][k%3],k);R.k(-5.9,-2.9,.9);
  korbS(g,-.6,0,1.4,0xf2f0e6,.9);R.k(-.6,1.4,.45);{const p=R.P(-3.2,5.4);trog(p[0],p[1],R.ry+.3,FJ_HELL)}
  {const h=grp(-3.4,0,-2.18,g);[-1,1].forEach(q=>{const b=box(.14,1.5,.08,0x6a4220,q*.42,3.05,0,h);b.rotation.z=q*.75});wkDrache(h,0,3.5,.05,.35,-Math.PI/2,0x6a4220)}
  /* Kleinteile: Eimer mit Kelle, Birkenbesen, Kiesel am Ufer */
  {const p=R.P(-.4,-2.4);eimer(p[0],p[1],0x9a6a3a,null);kreis(p[0],p[1],.4);box(.05,.9,.05,0x8a6a3a,-.25,.75,-2.4,g).rotation.z=.4}
  {const b=grp(-1,0,-1.9,g);b.rotation.z=.25;box(.06,1.1,.06,0x8a6a3a,0,.8,0,b);sph(.22,0x6a8a3a,0,.18,0,b,1,1.6,.8)}
  for(let i=0;i<16;i++){const x=-8+i*1.1,z=fjUfer(R,x,0,-1)+.6;if(Math.abs(x-1.6)<1.6)continue;R.i('sph',x,.1,z,.3,.12,.24,[0x9aa0a6,0xa8a49a][i%2],i)}
  {const p=R.P(-2,s-1.5);libelle(p[0],p[1],2,1,2,0x2a9ad8)}
  fjRand(R,26,8.4,10,(x,z)=>z<-5)}

/* ---------- Spielwiese: Schaukel an der Eiche, Tauziehen, Ballspiel, Stelzenlaufen, Kreisel, Steinewerfen, Wettlauf, Zuschauer ---------- */
function ortSpielwiese(){const R=rahmen('Spielwiese'),g=R.g;
  R.sch(0,-1,14.4,0x8cc05a,.05);fjWiese(R,0,-1,14,260,(x,z)=>Math.abs(x)<2.6&&z>5);
  /* Schaukel an der großen Eiche */
  {const p=R.P(-9.2,-6.5);baum(p[0],p[1],0,1.15);const a=cyl(.17,3.2,0x6a4a30,-7.6,3.55,-6.5,g);a.rotation.z=Math.PI/2;
    const pv=grp(-6.3,3.5,-6.5,g);[-.38,.38].forEach(z=>box(.04,2.85,.04,0xc8a870,0,-1.42,z,pv));box(.55,.08,.95,0x9a6a3a,0,-2.85,0,pv);const k=wkFig(0,0,Math.PI/2,wko(9,{s:1,sitzt:1,y:-2.93}),pv);k.al.rotation.x=-2.6;k.ar.rotation.x=-2.6;
    bewegt(pv,t=>{pv.rotation.z=Math.sin(t*1.7)*.5});R.k(-6.3,-6.5,1.2);
    const mu=wkR(R,-4,-6.5,-Math.PI/2,1,{});bewegt(mu.ar,t=>{const u=Math.sin(t*1.7);mu.ar.rotation.x=-1.4-Math.max(0,-u)*.4;mu.al.rotation.x=mu.ar.rotation.x})}
  /* Tauziehen: zwei Mannschaften ziehen am Seil hin und her */
  {const tg=grp(0,0,0,g),Z=-11.2;box(11,.07,.07,0xc8a870,1,1.15,Z,tg);box(.12,.5,.06,0xd8302a,1,.88,Z,tg);
    [[-4.4,0,1],[-3.3,7,1],[-2.2,4,1],[4.4,2,-1],[5.5,11,-1],[6.6,9,-1]].forEach((q,i)=>{const kind=q[1]%5===4||i===2||i===3,m=wkFig(q[0],Z+(i%2?.18:-.18),q[2]*Math.PI/2,wko(q[1],kind?{s:1}:{}),tg);m.g.rotation.order='YXZ';m.g.rotation.x=-.28;m.al.rotation.x=-1.35;m.ar.rotation.x=-1.35;R.k(q[0],Z,.5)});
    box(.1,.03,1.4,0xf2f0e6,1,.06,Z,g);bewegt(tg,t=>{tg.position.x=Math.sin(t*.7)*.45+Math.sin(t*2.3)*.08})}
  /* Ballspiel: drei Kinder werfen sich einen Lederball zu */
  {const K=[[4,-1.2],[8.2,-2.2],[5.6,-5.8]],c=[5.9,-3];const ks=K.map((q,i)=>{const m=wkR(R,q[0],q[1],Math.atan2(c[0]-q[0],c[1]-q[1]),[4,1,10][i],{s:1});m.al.rotation.x=-1.2;return m});
    const b=grp(0,0,0,g);sph(.24,0x8a5a32,0,0,0,b);box(.5,.03,.03,0x4a3220,0,0,0,b);bewegt(b,t=>{const u=t*.7,i=Math.floor(u)%3,f=u-Math.floor(u),A=K[i],B=K[(i+1)%3];b.position.set(A[0]+(B[0]-A[0])*f,1.7+Math.sin(f*Math.PI)*2.2,A[1]+(B[1]-A[1])*f);b.rotation.x=t*4;ks.forEach((m,k)=>{m.ar.rotation.x=(k===i&&f<.2)||(k===(i+1)%3&&f>.8)?-2.4:-1.1})})}
  /* Stelzenläufer auf einer Runde */
  {const m=wkLaeufer(R,[[-10.6,-1.6],[-7.6,-2.8],[-4.8,-.6],[-6.4,2.2],[-9.8,2.6]],.7,0,wko(4,{s:1,y:.95}));[m.bl,m.br].forEach(l=>{cyl(.05,1.9,0x9a6a3a,.06,-1.0,.12,l);box(.18,.05,.3,0x7a5230,.06,-.98,.12,l)});[m.al,m.ar].forEach(a=>a.rotation.x=-.5)}
  /* Kreisel: zwei Kreisel drehen auf einer flachen Steinplatte, ein Kind treibt sie mit der Peitsche an */
  {const c=[-4.4,5.4];cyl(1,.16,0x9aa0a6,c[0],.08,c[1],g,true);R.k(c[0],c[1],1);[0,1].forEach(i=>{const k=grp(c[0],.16,c[1],g);const t=grp(0,0,0,k);cone(.18,.36,0xd8302a-i*0x40000,0,.18,0,t).rotation.x=Math.PI;cyl(.2,.08,0xc89a30,0,.36,0,t);cyl(.03,.14,0x6a4a32,0,.46,0,t);bewegt(k,tt=>{const a=tt*.8+i*3;t.position.set(Math.cos(a)*.5,0,Math.sin(a)*.4);t.rotation.y=tt*9;t.rotation.z=Math.sin(tt*3+i)*.08})});
    const kk=wkR(R,c[0]+1.5,c[1]+.6,-2,0,{s:1});const pe=inHand(kk,0x7a5a3a,.8,.04);box(.02,.02,.8,0x4a3a2a,0,-.8,.4,pe);armSchwung(kk,'ar',1,.7,3,0);
    fjSitz(R,c[0]-1.6,c[1]+1.2,Math.PI*.75,0,7,{s:1,y:0});R.k(c[0]-1.6,c[1]+1.2,.4)}
  /* Steinewerfen: Kinder werfen flache Steine in einen Kreis am Pfahl */
  {const T=[10.4,4.4];cyl(.14,1.3,0x6a4a32,T[0],.65,T[1],g,true);R.k(T[0],T[1],.25);for(let k=0;k<12;k++){const a=k/12*6.283;R.i('sph',T[0]+Math.cos(a)*1.1,.07,T[1]+Math.sin(a)*1.1,.18,.08,.16,0xa8a49a,k)}for(let k=0;k<4;k++)R.i('sph',T[0]+(k-1.5)*.4,.06,T[1]+.2*(k%2),.16,.06,.14,0x8a8f96,k);
    const th=wkR(R,5.6,6.2,Math.atan2(T[0]-5.6,T[1]-6.2),2,{s:1});const st=sph(.14,0x8a8f96,0,0,0,g,1,.5,1);bewegt(st,t=>{const f=(t*.45)%1;st.position.set(5.6+(T[0]-.4-5.6)*f,1.4+Math.sin(f*Math.PI)*1.6-f*1.3,6.2+(T[1]-6.2)*f);th.ar.rotation.x=f<.12?-2.6+f*12:-.4});
    const w8=wkR(R,4.6,7.4,Math.atan2(T[0]-4.6,T[1]-7.4),11,{s:1,korb:1})}
  /* Wettlauf: drei Kinder und ein Hund rennen außen um die Wiese */
  {const P=[[-12,8.6],[-13,-3],[-9,-12.6],[0,-13.8],[8.6,-12.6],[13,-6],[13.4,2],[12.2,8.6],[5,13.6],[-4,12.4],[-10.4,10.6]];[[0,4],[2.4,7],[4.8,10]].forEach((q,i)=>{const m=wkLaeufer(R,P,2.6,q[0],wko(q[1],{s:1}));armSchwung(m,'ar',.8,.9,8.3,0);armSchwung(m,'al',.8,.9,8.3,3.1)});fjLauf(R,hundM,P,2.6,-2.6,1.05)}
  /* Zuschauer auf Baumstämmen klatschen */
  fjBank(R,-8.6,7.6,2.36);[[-.6,6],[.6,3]].forEach((q,i)=>{const m=fjSitz(R,-8.6,7.6,2.36,q[0],q[1]);armSchwung(m,'ar',1.3,.25,7,0);armSchwung(m,'al',1.3,.25,7,3.1)});
  fjBank(R,6.4,9.6,-2.6);[[-.6,13],[.6,8,{bart:1,bartf:0xf2f2f2,hr:0xd8d0c0}]].forEach((q,i)=>{const m=fjSitz(R,6.4,9.6,-2.6,q[0],q[1],q[2]);if(!i){armSchwung(m,'ar',1.3,.25,7,0);armSchwung(m,'al',1.3,.25,7,3.1)}});
  /* Schmetterlinge über der Blumenwiese, Bienen */
  {const p=R.P(-2,1);falter(p[0],p[1],4,1.4,0,0xf6d030);falter(p[0]+5,p[1]-3,3,1.7,2,0xf47ab0);falter(p[0]-6,p[1]+4,3,1.5,4,0xffffff);biene(p[0]+1,p[1]+2,2,1.2,1,false)}
  fjRand(R,30,13.6,15)}

function etappeFjord(){ortFischerplatz();ortRobbenfelsen();ortWasserfall();ortBirkenwald();ortBadehaus();ortSpielwiese();
  /* Die Welt setzt nach allen Gebieten kleine Sperrpunkte ins Wasser (spotWasser); auf den Stegen werden sie einmal wieder entfernt, damit man darauf gehen kann */
  let fertig=0;lebendig.push({o:{userData:{anim:()=>{if(fertig)return;fertig=1;for(let i=colliders.length-1;i>=0;i--){const c=colliders[i];if(c.r<.21&&FJ_STEGE.some(q=>q.dS(c.x,c.z)<q.hb+.2))colliders.splice(i,1)}}}},ph:0})}
/* ---------- Teil hafen.js ---------- */
/* ==================== Gebiet Hafen am Fjord (6 Orte, Kürzel hf) ==================== */
/* Lokale Koordinaten je Ort: +z zeigt zum Stichweg (Eingang). Der Streifen |x|<2.5 vom Eingang bis etwa zur Mitte bleibt frei. */
/* Blumen, Gras und Steine am Rand eines Orts (instanziert) */
function hfRand(R,n,r0,r1,ohne){for(let i=0;i<n;i++){const a=i/n*6.283+i*.37,q=r0+(r1-r0)*((i*7)%10)/10,x=Math.cos(a)*q,z=Math.sin(a)*q;if(ohne&&ohne(x,z))continue;if(Math.abs(x)<3&&z>0)continue;const p=R.P(x,z);if(imSee(p[0],p[1],.6))continue;
  if(i%3===0)R.i('blm',x,.38,z,.13,.1,.13,BLF[i%6]);if(i%3===0)R.i('cyl',x,.19,z,.03,.38,.03,0x3f9a46);else if(i%3===1)R.i('con',x,.3,z,.09,.6,.09,0x4aa040);else R.i('sph',x,.14,z,.28,.18,.24,0x9aa0a6,i)}}
/* Poller mit Tau */
function hfPoller(R,lx,lz){cyl(.24,1.1,0x6a4a32,lx,.55,lz,R.g,true);cyl(.28,.12,0x4a3a2a,lx,1.12,lz,R.g);const t=new THREE.Mesh(new THREE.TorusGeometry(.3,.06,4,10),mat(0xc8a870));t.rotation.x=Math.PI/2;t.position.set(lx,.85,lz);R.g.add(t);R.k(lx,lz,.35)}
/* Seil zwischen zwei lokalen Punkten (leicht durchhängend als gerade Linie) */
function hfSeil(par,a,b,col){const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],L=Math.hypot(dx,dy,dz),s=box(.05,.05,L,col||0xc8a870,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,par);s.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),new THREE.Vector3(dx/L,dy/L,dz/L));return s}
/* Ruder-Gestell mit angelehnten Rudern */
function hfRudergestell(R,lx,lz,ry){const g=grp(lx,0,lz,R.g);g.rotation.y=ry||0;[-1.6,1.6].forEach(x=>cyl(.08,1.6,0x6a4a32,x,.8,0,g,true));box(3.4,.1,.1,0x6a4a32,0,1.5,0,g);for(let i=0;i<6;i++){const r=box(.08,3,.08,0xb8946a,-1.3+i*.52,1.4,.35,g);r.rotation.x=-.2;box(.06,.6,.24,0xb8946a,-1.3+i*.52,.2,.62,g)}R.kasten(lx,lz,3.6,.9,ry)}

/* ---------- Drachenboot-Liegeplatz: langes Drachenboot an der Kaimauer, Segel wird geflickt, Fässer werden verladen ---------- */
function ortDrachenboot(){const R=rahmen('Drachenboot-Liegeplatz'),g=R.g;
  R.sch(0,1,11.5,0xcdbb8e,.07);
  /* Kai aus Bohlen am Ufer, Pfähle ins Wasser */
  box(23,.3,3.4,0x9a6a3a,0,.15,-5.4,g,true);for(let i=0;i<19;i++)box(.1,.04,3.3,0x6a4220,-10.8+i*1.2,.32,-5.4,g);for(let i=0;i<8;i++)cyl(.2,1.8,0x6a4a32,-10.5+i*3,.2,-7.2,g,true);
  [-8,0,8].forEach(x=>hfPoller(R,x,-6.4));
  /* Drachenboot mit gestreiftem Segel */
  const S=wkSchiff(g,{L:19,B:4.3,D:1.6,drache:1,segel:[0xc8302a,0xf2ead8],ruder:0});S.g.position.set(0,S.y,-11.6);S.g.userData.keep=1;bewegt(S.g,t=>{S.g.position.y=S.y+Math.sin(t*1.1)*.07;S.g.rotation.x=Math.sin(t*.8)*.025});
  const w1=wkFig(3,.6,Math.PI/2,wko(2,{y:-.86,s:1.25}),S.g);armSchwung(w1,'ar',1.6,.5,2.2,0);armSchwung(w1,'al',1.6,.5,2.2,1.6);
  const w2=wkFig(-4,-.4,-Math.PI/2,wko(7,{y:-.86,s:1.25}),S.g);w2.ar.rotation.x=-2.6;bewegt(w2.ar,t=>{w2.ar.rotation.x=-2.4-Math.sin(t*3)*.35});
  wkFass(S.g,6,-.3,.8);wkFass(S.g,5.2,.7,.8);wkSack(S.g,-6.5,.2,0xd8c090,.8);
  /* Laufplanke vom Kai zum Schiff */
  const lp=box(1,.12,4.2,0xb8844a,4.5,.6,-8.6,g);lp.rotation.x=.12;
  /* Seile von den Pollern zum Schiff */
  hfSeil(g,[-8,.9,-6.4],[-7.5,1.3,-10]);hfSeil(g,[8,.9,-6.4],[7.6,1.3,-10]);
  /* Segel wird geflickt: zweites Segel liegt ausgebreitet, zwei Frauen nähen */
  for(let i=0;i<6;i++)box(.9,.04,3.4,i%2?0xc8302a:0xf2ead8,-7.8+i*.9,.1,-.2,g);
  const n1=wkR(R,-9.4,1.9,Math.PI*.8,1,{sitzt:1});armSchwung(n1,'ar',1.2,.35,3,0);const n2=wkR(R,-4.6,2.1,-Math.PI*.8,3,{sitzt:1});armSchwung(n2,'ar',1.2,.35,3,2);
  wkSeilrolle(g,-6.6,0,2.4,.7,0xe8e0cc);korbS(g,-8,0,2.8,0xe8e0cc,.7);R.kasten(-5.6,-.2,5.6,3.6);
  /* Fässer und Kisten zum Verladen */
  [[7.6,-2.2],[8.6,-1.4],[7.7,-.6]].forEach(p=>{wkFass(g,p[0],p[1],1);R.k(p[0],p[1],.5)});wkFass(g,9.4,-3,1,1);R.k(9.4,-3,.6);
  wkKiste(g,6.4,1.6,1.3,.3);wkKiste(g,6.6,1.6,1.2,.25,0x8a5a32).position.y=.75;R.kasten(6.4,1.6,1.4,1,.3);wkSeilrolle(g,9.6,0,1.4,.9);R.k(9.6,1.4,.5);
  /* Mann rollt ein Fass zum Kai (geht hin und her) */
  wkLaeufer(R,[[3.5,4],[9,3.5],[9,.6],[3.5,1.2]],1.3,0,wko(0,{korb:0}));
  /* Ruder-Gestell, Feuerkorb, Kinder schauen zum Schiff */
  hfRudergestell(R,-8.6,6.2,.2);wkFeuerkorb(g,-10.6,-2.4,.75);R.k(-10.6,-2.4,.5);
  const k1=wkR(R,-2,-3.2,Math.PI,4,{s:1});k1.ar.rotation.x=-2.2;bewegt(k1.ar,t=>{k1.ar.rotation.x=-2.3-Math.sin(t*4)*.4});const k2=wkR(R,-.6,-3.4,Math.PI,9,{s:1});k2.al.rotation.x=-1.4;
  const fr=wkTier(R,p=>katzeM(p,0x3a3a3e),1.2,-3.5,-1.4,1.4,.3);
  /* Möwe auf dem Poller, Möwen über dem Schiff */
  {const p=R.P(0,-6.4);sitz(p[0],1.25,p[1],1,1,1.6)}
  {const p=R.P(0,-11);flieger(p[0],p[1],7,9,1,.4,0xf4f4f4,0x9aa0a6)}
  hfRand(R,40,9.5,12.2,(x,z)=>z<-3.5)}

/* ---------- Handelsschiff beim Entladen: breites Lastschiff (Knorr) am Ufer, Ladebaum hebt ein Fass, Waren aus fernen Ländern ---------- */
function ortHandelsschiff(){const R=rahmen('Handelsschiff beim Entladen'),g=R.g,ry=-.54;
  R.sch(-2,0,11.5,0xcdbb8e,.07);
  /* Knorr parallel zum Ufer im Wasser */
  const S=wkSchiff(g,{L:15,B:5,D:1.9,sp:1.2,col:0x7a5030,gerefft:1,baenke:3});S.g.position.set(7.2,S.y,-12.6);S.g.rotation.y=ry;S.g.userData.keep=1;bewegt(S.g,t=>{S.g.position.y=S.y+Math.sin(t)*.06;S.g.rotation.z=Math.sin(t*.7)*.02});
  [[-2,0],[-1.2,1],[0,.2],[-3,-1]].forEach((p,i)=>wkFass(S.g,p[0],p[1],.8));[[2,-.8],[2.8,.6],[3.6,-.4]].forEach(p=>wkSack(S.g,p[0],p[1],0xd8c090,.8));
  const b1=wkFig(1,-1.6,0,wko(6,{y:-1.05}),S.g);armSchwung(b1,'ar',1.4,.6,2,0);armSchwung(b1,'al',1.4,.6,2,0);
  /* Laufplanke vom Ufer an Bord */
  {const lp=grp(4.2,0,-7.6,g);lp.rotation.y=ry+Math.PI/2;const b=box(1,.12,4.6,0xb8844a,0,.7,1.2,lp);b.rotation.x=-.16}
  /* Ladebaum: Pfosten, schwenkender Arm, hängendes Fass geht auf und ab */
  {const p=grp(-.4,0,-6.2,g);cyl(.25,5.2,0x6a4a32,0,2.6,0,p,true);[0,2.09,4.19].forEach(a=>{const s=cyl(.1,2.6,0x6a4a32,Math.cos(a)*.8,1.1,Math.sin(a)*.8,p);s.rotation.set(Math.sin(a)*.32,0,-Math.cos(a)*.32)});
    const arm=grp(0,4.9,0,p);arm.userData.keep=1;box(7,.22,.22,0x7a5230,2.2,0,0,arm);box(.4,.4,.4,0x5a4a3a,-1.3,0,0,arm);const se=grp(5.4,0,0,arm),seil=box(.05,1,.05,0xc8a870,0,-.5,0,se),last=grp(0,0,0,se);wkFass(last,0,0,.75,1);
    bewegt(arm,t=>{arm.rotation.y=-.9+Math.sin(t*.35)*.9;const h=1.8+Math.sin(t*.7)*1.2;seil.scale.y=h;seil.position.y=-h/2;last.position.y=-h-.8});R.k(-.4,-6.2,1)}
  /* Waren am Ufer: Mühlsteine, Weinfässer, Specksteintöpfe, Fellbündel, Kisten */
  [[-7,-3,0],[-6.2,-3.6,.4]].forEach(p=>{const m=cyl(.9,.3,0x8a8a84,p[0],.9,p[1],g,true);m.rotation.x=Math.PI/2;m.rotation.z=p[2];cyl(.2,.34,0x5a5a56,p[0],.9,p[1],g).rotation.x=Math.PI/2});R.kasten(-6.6,-3.3,2.6,1.4);
  [[-3,-3],[-3.9,-2.2],[-2.2,-2.1]].forEach(p=>{wkFass(g,p[0],p[1],1);R.k(p[0],p[1],.5)});
  [[-8.6,.4],[-7.9,1.3],[-9,1.5]].forEach(p=>gefaess(g,p[0],0,p[1],1.2,0x7a7a74));R.k(-8.5,1,1.2);
  [[-5,2.6,0x8a6a48],[-4.2,3.2,0xa8845a],[-5.4,3.6,0x6a4e34]].forEach(p=>{const f=cyl(.42,1.6,p[2],p[0],.42,p[1],g,true);f.rotation.z=Math.PI/2;f.rotation.y=.4;cyl(.44,.1,0xc8a870,p[0],.42,p[1],g).rotation.z=Math.PI/2});R.kasten(-4.9,3.1,2.4,2);
  wkKiste(g,4.4,2.6,1.3,-.2);wkKiste(g,5.8,2.2,1.2,-.3,0x8a5a32);wkKiste(g,5,2.4,1.1,-.25,0x7a4a28).position.y=.75;R.kasten(5.1,2.4,3.2,1.2,-.25);
  [[7.6,.4],[8.4,1.3],[7.8,2]].forEach(p=>wkSack(g,p[0],p[1],0xd8c090,1));R.kasten(8,1.2,1.8,2.2);
  /* Ochsenkarren wartet */
  {const k=grp(-8.6,0,5.6,g);k.rotation.y=.25;box(2.4,.12,1.3,0x9a6a3a,0,.9,0,k,true);[-1,1].forEach(s=>{box(2.4,.4,.08,0x8a5a32,0,1.15,s*.62,k);const w=cyl(.55,.12,0x6a4220,0,.55,s*.75,k,true);w.rotation.x=Math.PI/2});[-1,1].forEach(s=>box(1.8,.08,.08,0x7a5230,1.9,.75,s*.45,k));wkFass(k,-.4,0,.6);wkSack(k,.6,.1,0xc8b078,.7);
    const o=kuhM(k);o.position.set(3.7,0,0);o.scale.setScalar(.95);leben(o);R.kasten(-7.6,5.9,6.4,1.8,.25)}
  /* Menschen: Händlerin zählt auf der Kerbholz-Liste, Träger, Junge mit Katze */
  const h=wkR(R,-1,1.8,-2.6,3,{hut:'kopftuch',hutf:0x3a5a8a});const kh=grp(0,-.7,.3,h.ar);box(.5,.08,.06,0xc8a870,0,0,0,kh);h.ar.rotation.x=-1.3;armSchwung(h,'al',1.2,.25,2.4,0);
  wkLaeufer(R,[[2.6,-4.6],[-1.4,-1.4],[-4.6,-.8],[-1,-4]],1.1,0,wko(8,{korb:1}));wkLaeufer(R,[[3.4,-3.8],[7,-.6],[5.6,.4],[2.4,-2.8]],1.2,2,wko(10));
  const j=wkR(R,3.2,5.6,-.8,4,{s:1});j.ar.rotation.x=-1.8;wkTier(R,p=>katzeM(p,0xe8e0d0),4.2,6.6,2.4,1.4,.3);
  hfRand(R,36,9.5,12.2,(x,z)=>x-z>8)}

/* ---------- Bootswerft mit Schiffsgerippe: Kiel und Spanten auf Böcken, erste Planken, Teerpott, Holzlager ---------- */
function ortBootswerft(){const R=rahmen('Bootswerft mit Schiffsgerippe'),g=R.g;
  R.sch(0,-1,11.8,0xd2b88a,.07);for(let i=0;i<60;i++){const a=i*2.4,q=2+((i*37)%100)/10;R.i('box',Math.cos(a)*q,.1,-3+Math.sin(a)*q*.6,.3,.05,.14,0xe8c890,i)}
  /* Gerippe in der Mitte */
  const G=wkGerippe(g,{L:15,B:4.2,D:1.5});G.position.set(0,0,-4.2);R.kasten(0,-4.2,15.6,3.4);
  /* Gerüst-Böcke und Planken an der Seite */
  [[-4,-1.6],[3,-1.6]].forEach(p=>{const b=grp(p[0],0,p[1],g);[-.6,.6].forEach(x=>{const l=box(.12,1.3,.12,0x6a4a32,x,.6,0,b);l.rotation.z=x>0?-.3:.3});box(1.6,.12,.3,0x7a5230,0,1.2,0,b)});
  {const pl=box(6,.08,.5,0xc8945a,-.5,1.32,-1.6,g);R.kasten(-.5,-1.6,8,.8)}
  /* Zimmermann behaut eine Planke mit dem Breitbeil (Arm schlägt), Bohrer am Rumpf, Planke wird getragen */
  const z1=wkR(R,-.6,-.7,Math.PI,0,{schuerze:1});const bb=inHand(z1,0x6a4a32,.7,.08);box(.36,.28,.06,0x9aa4ae,0,-.72,.1,bb);armSchwung(z1,'ar',1.2,.7,4,0);
  const z2=wkR(R,4.8,-6.8,0,5,{});const bo=inHand(z2,0x6a4a32,.6,.06);armSchwung(z2,'ar',1.5,.15,6,1);armSchwung(z2,'al',1.5,.15,6,2.6);
  const tr=wkLaeufer(R,[[-9,3.2],[-3,4.2],[3,4],[8,3.2],[3,5.4],[-3,5.6]],1,0,wko(2,{}));{const p=grp(0,-.6,.1,tr.ar);box(.2,.12,4,0xc8945a,0,0,0,p);tr.ar.rotation.x=-1.6;tr.al.rotation.x=-1.6}
  /* Teerpott über dem Feuer, Frau rührt */
  feuer(...R.P(-8,-6.8),.7);{const t=grp(-8,0,-6.8,g);[0,2.09,4.19].forEach(a=>{const s=cyl(.06,1.8,0x2a2a2e,Math.cos(a)*.5,.85,Math.sin(a)*.5,t);s.rotation.set(Math.sin(a)*.3,0,-Math.cos(a)*.3)});cyl(.45,.6,0x2a2a2e,0,1.1,0,t);cyl(.42,.04,0x0e0e10,0,1.41,0,t)}
  const tf=wkR(R,-9.6,-5.2,-2.4,1,{});const ru=inHand(tf,0x6a4a32,1.2,.06);armSchwung(tf,'ar',1,.3,2,0);
  /* Holzlager: Eichenstämme und gespaltene Planken */
  for(let i=0;i<5;i++){const c=cyl(.42,6,i%2?0x7a5230:0x8a6038,-8.6+(i%3)*.9,.42+(i>2?.75:0),3.6+(i>2?.4:0),g,true);c.rotation.z=Math.PI/2;c.rotation.y=Math.PI/2;cyl(.38,.04,0xd8b47a,-8.6+(i%3)*.9,.42+(i>2?.75:0),6.62+(i>2?.4:0),g).rotation.x=Math.PI/2}R.kasten(-7.7,3.8,3.2,6.2);
  for(let i=0;i<6;i++)box(.5,.1,5,0xc8945a,8.6+(i%2)*.1,.1+i*.12,4,g);R.kasten(8.6,4,1,5.2);
  /* offener Schuppen mit Werkzeug */
  {const s=grp(8.4,0,-7,g);s.rotation.y=-.4;[[-1.8,-1.2],[1.8,-1.2],[-1.8,1.2],[1.8,1.2]].forEach(p=>{cyl(.12,2.6,0x6a4a32,p[0],1.3,p[1],s,true)});giebel(s,4,2.8,2.6,0x5a8a3a,0x8a6038,.6);box(3.6,1.6,.1,0x8a6038,0,1.2,-1.2,s);
    for(let i=0;i<4;i++){const w=box(.06,.8,.06,0x6a4a32,-1.2+i*.8,1.4,-1.1,s);box(.24,.18,.05,0x9aa4ae,-1.2+i*.8,1.85,-1.08,s)}tischL(s,0,.1,2.4,.8,0x9a6a3a);korbS(s,.6,.96,.1,0x5a5a5e,.6);[[-1.8,-1.2],[1.8,-1.2],[-1.8,1.2],[1.8,1.2]].forEach(p=>{const q=R.P(8.4+p[0]*Math.cos(-.4)+p[1]*Math.sin(-.4),-7-p[0]*Math.sin(-.4)+p[1]*Math.cos(-.4));kreis(q[0],q[1],.2)});R.kasten(8.4,-8,3.8,1,-.4);R.kasten(8.4,-6.9,2.6,1,-.4)}
  /* Kinder sortieren Nieten im Korb, Hund */
  const k1=wkR(R,5.2,1.6,-2.2,9,{s:1,sitzt:1});armSchwung(k1,'ar',.9,.3,3,0);korbS(g,4.4,0,1.2,0x5a5a5e,.6);wkTier(R,hundM,-5.4,1.8,.6,1.05,.5);
  hfRand(R,40,10,12.4)}

/* ---------- Seilerei: Seilerrad dreht, der Seiler geht rückwärts und spinnt aus Fasern ein langes Seil ---------- */
function ortSeilerei(){const R=rahmen('Seilerei'),g=R.g;
  R.sch(0,-3,10.6,0xd8c8a0,.07);
  /* Seilerbahn: Böcke mit Haken in einer Reihe */
  const Z=-3.2;[-5,0,5].forEach(x=>{const b=grp(x,0,Z,g);cyl(.1,1.5,0x6a4a32,0,.75,0,b,true);box(.1,.1,1.2,0x6a4a32,0,1.5,0,b);[-.4,0,.4].forEach(z=>cyl(.03,.16,0x3a3a3e,0,1.6,z,b));R.k(x,Z,.25)});
  /* Seilerrad mit drei Haken, dreht sich */
  const ra=grp(-9.2,0,Z,g);[-1,1].forEach(s=>{const p=box(.16,2.6,.16,0x6a4a32,0,1.3,s*.8,ra,true);});box(.2,.2,1.8,0x6a4a32,0,.3,0,ra);const rad=grp(.2,1.6,0,ra);rad.userData.keep=1;const rr=new THREE.Mesh(new THREE.TorusGeometry(1,.08,5,18),mat(0x8a5a32));rr.rotation.y=Math.PI/2;rad.add(rr);for(let i=0;i<6;i++){const sp=box(.06,2,.06,0x8a5a32,0,0,0,rad);sp.rotation.x=i*Math.PI/6}
  [-.4,0,.4].forEach(z=>cyl(.04,.4,0x3a3a3e,.5,1.6,z,ra).rotation.z=Math.PI/2);bewegt(rad,t=>{rad.rotation.x=t*2});R.kasten(-9.2,Z,.8,2.2);
  const dr=wkR(R,-9.4,-1.4,Math.PI,6,{});dr.ar.rotation.x=-1.4;bewegt(dr.ar,t=>{dr.ar.rotation.x=-1.4-Math.sin(t*2)*.5});
  /* Seiler geht rückwärts, die drei Stränge werden länger und kürzer */
  const sei=grp(0,0,Z,g);sei.userData.keep=1;const sm=wkFig(0,0,-Math.PI/2,wko(3,{schuerze:1}),sei);sm.al.rotation.x=-1.2;sm.ar.rotation.x=-1.2;sph(.4,0xc8b080,0,1.1,-.3,sm.g,1,.8,1);
  const st=[-.35,0,.35].map(z=>box(.1,.1,1,0xb08850,0,1.6,Z+z,g));
  bewegt(sei,t=>{const u=(Math.sin(t*.18)+1)/2,x=-6.8+u*16;sei.position.x=x;const q=Math.sin(t*1.6)*.4;sm.bl.rotation.x=q;sm.br.rotation.x=-q;st.forEach((s,i)=>{const L=x-(-8.7);s.scale.z=1;s.scale.x=1;s.position.x=-8.7+L/2;s.rotation.y=Math.PI/2;s.scale.z=L})});
  R.linie(-8.4,Z,9.6,Z,.3);
  /* langes offenes Dach über der Seilerbahn (Reet auf Pfosten) */
  {const d=grp(.6,0,Z,g);[-7.6,-2.6,2.4,7.4].forEach(x=>[-1.9,1.9].forEach(z=>{cyl(.13,2.9,0x6a4a32,x,1.45,z,d,true);R.k(x+.6,Z+z,.2)}));[-1,1].forEach(s=>{const r=box(16.6,.24,2.5,REET,0,3.3,s*1.05,d,true);r.rotation.x=s*.5});box(16.6,.2,.4,dk(REET,.85),0,3.9,0,d)}
  for(let i=0;i<6;i++){const b=grp(-3.4+i*.55,0,-6.8,g);const f=cyl(.28,1.4,[0xc8b078,0xd8c090][i%2],0,.28,0,b);f.rotation.x=Math.PI/2;cyl(.3,.08,0x8a6a3a,0,.28,0,b).rotation.x=Math.PI/2}R.kasten(-2,-6.8,3.6,1.6);
  /* fertige Seilrollen und Fasern: Bastbündel trocknen am Gestell */
  [[-6,3.6,1],[-7.4,2.6,.9],[-5.6,2,.8],[-7.2,4.6,.7]].forEach(p=>wkSeilrolle(g,p[0],0,p[1],p[2],p[2]>.85?0xc8a870:0xb8946a));R.kasten(-6.5,3.2,3,3.4);
  {const t=grp(4.8,0,-8.4,g);[-2,2].forEach(x=>{cyl(.1,2.4,0x6a4a32,x,1.2,0,t,true)});box(4.4,.1,.1,0x6a4a32,0,2.3,0,t);for(let i=0;i<9;i++){const b=box(.18,1.6,.04,[0xd8c090,0xc8b078,0xb8a068][i%3],-1.8+i*.45,1.5,0,t);b.userData.keep=1;bewegt(b,tt=>{b.rotation.x=Math.sin(tt*2+i)*.12})}R.kasten(4.8,-8.4,4.6,.6)}
  /* Faserbündel und Bottich zum Einweichen */
  {const b=grp(-2.6,0,-8.2,g);cyl(.9,.8,0x8a5a32,0,.4,0,b,true);cyl(.82,.06,0x4a7a8a,0,.78,0,b);for(let i=0;i<5;i++){const f=box(.12,.08,1.6,0xc8b078,-.4+i*.2,.82,.1,b);f.rotation.x=.1}R.k(-2.6,-8.2,1)}
  /* Frau dreht Fasern mit der Hand, Kinder halten das Seilende, Hühner */
  const fr=wkR(R,3,1.6,-2.2,1,{sitzt:1});armSchwung(fr,'ar',1,.4,3,0);armSchwung(fr,'al',1,.4,3,1.5);hocker(g,3,1.6,.6);
  const k1=wkR(R,9.6,-1.6,-1.4,4,{s:1});k1.al.rotation.x=-1.2;k1.ar.rotation.x=-1.2;const k2=wkR(R,8,1.6,-2.4,9,{s:1});k2.ar.rotation.x=-2.4;bewegt(k2.ar,t=>{k2.ar.rotation.x=-2.3-Math.sin(t*3)*.4});
  wkTier(R,henneM,5.8,4.6,.4,1.3,.3);wkTier(R,henneM,6.8,5.4,2.4,1.3,.3);
  hfRand(R,36,9,11.4)}

/* ---------- Fischräucherei: Räucherhaus mit Grassodendach, Rauch steigt auf, Stockfisch trocknet ---------- */
function ortRaeucherei(){const R=rahmen('Fischräucherei'),g=R.g;
  R.sch(0,-1,9.4,0xcdbb8e,.07);
  /* Räucherhaus: Bohlenwände, vorne offen, Grassoden-Dach, Fische hängen an Stangen, Glut */
  {const h=grp(0,0,-5,g);[[-2.2,0,.25,3],[2.2,0,.25,3]].forEach(w=>box(w[2],2.2,w[3],0x7a5230,w[0],1.1,w[1],h,true));box(4.6,2.2,.25,0x7a5230,0,1.1,-1.5,h,true);
    [-1,1].forEach(s=>{const d=box(5.2,.35,2.2,0x5a8a3a,0,2.75,s*.85,h,true);d.rotation.x=s*.62;box(5.2,.08,2.2,0x6a4a32,0,2.55,s*.85,h).rotation.x=s*.62});box(5.2,.2,.4,0x4a7a2a,0,3.45,0,h);
    for(let r=0;r<2;r++){cyl(.04,4,0x6a4a32,0,1.7-r*.5,-.4+r*.3,h).rotation.z=Math.PI/2;for(let i=0;i<9;i++){const f=wkFisch(h,-1.7+i*.42,1.35-r*.5,-.4+r*.3,.8,0,0xc89a50);f.rotation.z=Math.PI/2}}
    const gl=new THREE.Mesh(gSph,new THREE.MeshBasicMaterial({color:0xff7a20}));gl.scale.set(.7,.2,.5);gl.position.set(0,.15,-.6);h.add(gl);gl.userData.keep=1;bewegt(gl,t=>{gl.scale.y=.18+Math.sin(t*5)*.06});
    rauch(h,-1,3.3,0);rauch(h,1.2,3.3,.2);R.kasten(0,-5,4.8,3.3)}
  /* Stockfisch-Gestelle */
  trockengestell(g,-6.2,-1.8,.4,'fisch');R.kasten(-6.2,-1.8,3.6,.7,.4);trockengestell(g,6.2,-2,-.4,'fisch');R.kasten(6.2,-2,3.6,.7,-.4);
  /* Tisch zum Fischputzen, Salzfässer, Fischkörbe */
  {const t=tischL(g,-4.2,2.6,2.6,1.1,0x9a6a3a);for(let i=0;i<4;i++)wkFisch(t,-.9+i*.6,1.06,0,.9,.3*i,0xb0b8c0);R.kasten(-4.2,2.6,2.6,1.1)}
  const p1=wkR(R,-4.4,1.4,0,1,{schuerze:1});armSchwung(p1,'ar',1.2,.3,3,0);const p2=wkR(R,-5.8,3.6,-1.9,5,{});armSchwung(p2,'al',1.1,.25,2.4,1);
  [[4,3],[4.8,3.8]].forEach(p=>{wkFass(g,p[0],p[1],.9);R.k(p[0],p[1],.5)});{const s=sph(.3,0xf2f2f2,4,1,3,g,1,.3,1)}
  [[2.6,4.8],[1.6,-1.2],[-2.2,-1.4]].forEach((p,i)=>{korbS(g,p[0],0,p[1],[0xb0b8c0,0xc89a50,0xb0b8c0][i],.9);R.k(p[0],p[1],.45)});
  /* Räucherer legt Wacholderholz nach, Mädchen trägt einen Fischkorb, alter Mann auf der Bank */
  const rm=wkR(R,2.6,-2.2,Math.PI*.85,0,{bart:1,bartf:0xd8d0c0});armSchwung(rm,'ar',.9,.5,1.6,0);
  holzstapel(...R.P(-7.6,-6.4),0);
  wkLaeufer(R,[[1.4,6.4],[6.6,3],[3.8,.8],[-.8,3.4]],1,0,wko(9,{s:1,korb:1}));
  {const p=R.P(7,4.6);stammbank(p[0],p[1],R.ry+1.2)}const al=wkR(R,7.4,5.4,R.ry*0-2,8,{sitzt:1,bart:1,bartf:0xf2f2f2,hr:0xd8d0c0});
  wkTier(R,p=>katzeM(p,0xe0a050),-2.4,.2,.8,1.4,.3);
  {const p=R.P(5.6,-4.2);const g2=grp(p[0],0,p[1]);cyl(.12,2,0x6a4a32,0,1,0,g2,true);kreis(p[0],p[1],.2);sitz(p[0],2.05,p[1],.6,1,1.6)}
  hfRand(R,30,8,9.8)}

/* ---------- Netzflicker-Platz mit Reusen: Netze trocknen am Gestell, Fischer flicken, Reusen am Ufer ---------- */
function ortNetzflicker(){const R=rahmen('Netzflicker-Platz mit Reusen'),g=R.g;
  R.sch(3,3,8.6,0xcdbb8e,.07);
  /* großes Netzgestell mit hängendem Netz (weht leicht) */
  {const s=grp(5.4,0,-2,g);s.rotation.y=.46;[-3.4,0,3.4].forEach(x=>{cyl(.12,3.4,0x6a4a32,x,1.7,0,s,true)});box(7.2,.12,.12,0x6a4a32,0,3.3,0,s);const n=wkNetz(s,0,.6,0,6.6,2.6,0,0,0x5a6a5a);n.userData.keep=1;bewegt(n,t=>{n.rotation.x=Math.sin(t*1.4)*.08});R.linie(...(function(){const a=[5.4-3.6*Math.cos(.46),-2+3.6*Math.sin(.46)],b=[5.4+3.6*Math.cos(.46),-2-3.6*Math.sin(.46)];return[a[0],a[1],b[0],b[1]]})(),.3)}
  /* Netz liegt am Boden, zwei sitzen und flicken */
  wkNetz(g,1.6,.06,3.6,4.4,3,.3,1,0x6a7a6a);
  const f1=wkR(R,-.8,3,1.6,0,{sitzt:1,bart:1});armSchwung(f1,'ar',1,.4,3.4,0);const f2=wkR(R,3.6,5.4,-2.6,1,{sitzt:1});armSchwung(f2,'ar',1,.4,3.4,1.4);armSchwung(f2,'al',.9,.2,3.4,2);
  /* Frau hängt das Netz auf (Arme oben) */
  const f3=wkR(R,3.4,-.6,Math.PI+.46,3,{});f3.al.rotation.x=-2.6;f3.ar.rotation.x=-2.6;bewegt(f3.ar,t=>{f3.ar.rotation.x=-2.5-Math.sin(t*2)*.3});
  /* Reusen aus Weiden: gestapelt am Land, zwei im flachen Wasser (schaukeln) */
  const reuse=(p,x,y,z,ry,s)=>{const r=grp(x,y,z,p);r.rotation.y=ry;r.scale.setScalar(s||1);const c=cone(.55,1.8,0xb89058,0,0,0,r,true);c.rotation.z=Math.PI/2;[-.45,0,.45,.82].forEach(x=>{const t=new THREE.Mesh(new THREE.TorusGeometry(.55*(x+.9)/1.8+.03,.04,4,10),mat(0x8a6a3a));t.rotation.y=Math.PI/2;t.position.x=x;r.add(t)});return r};
  reuse(g,7,.5,4.6,.4,1);reuse(g,7.8,.5,5.6,.9,1);reuse(g,7.3,1.3,5,.6,.9);R.kasten(7.4,5,2.2,2.2,.6);
  [[-7.6,-1.8,.6],[-6,-4.6,1.2]].forEach((q,i)=>{const r=reuse(g,q[0],.1,q[1],q[2],1);r.userData.keep=1;bewegt(r,t=>{r.position.y=.05+Math.sin(t*1.2+i)*.08;r.rotation.x=Math.sin(t+i)*.08});cyl(.08,2.2,0x6a4a32,q[0]+.6,.8,q[1]+.3,g)});
  /* Fischer prüft die Reuse am Ufer */
  const f4=wkR(R,-4.4,-.2,-2.2,6,{});f4.al.rotation.x=-1;f4.ar.rotation.x=-1;armSchwung(f4,'ar',1,.3,1.4,0);
  /* Ruderboot auf den Strand gezogen */
  {const B=wkSchiff(g,{L:6.4,B:1.9,D:.8,col:0x8a5a32,baenke:3});B.g.position.set(-1.2,.55,.6);B.g.rotation.set(0,-2.6,.06);[1,-1].forEach(s=>{const o=box(.06,.06,2.6,0xb8946a,-.4,.4,s*.6,B.g);o.rotation.y=s*.3});R.kasten(-1.2,.6,6.6,2.2,-2.6)}
  /* Netzschuppen, Schwimmer, Körbe mit Hering */
  {const h=grp(8,0,-6.2,g);h.rotation.y=.46;box(3.2,2.2,2.6,0x7a5230,0,1.1,0,h,true);giebel(h,3.2,2.6,2.2,0x5a8a3a,0x7a5230,.62);box(.9,1.7,.06,0x4a3220,0,.85,1.31,h);R.kasten(8,-6.2,3.4,2.8,.46)}
  {const k=korbS(g,5.6,0,6.6,0xd8a030,.9);R.k(5.6,6.6,.45)}korbS(g,-.6,0,6.6,0xb0b8c0,.9);R.k(-.6,6.6,.45);
  wkLaeufer(R,[[-2.6,8.2],[4.6,8.2],[5,6.6],[-2.2,6.2]],.9,0,wko(4,{s:1,korb:1}));
  {const p=R.P(-6,2);sitz(p[0],.5,p[1],2,1,1.6)}
  hfRand(R,34,8,10.6,(x,z)=>x+z*2<-3)}

function etappeHafen(){ortDrachenboot();ortHandelsschiff();ortBootswerft();ortSeilerei();ortRaeucherei();ortNetzflicker();
  /* Drachenboot fährt auf dem Fjord hin und her, Ruderboote in der Bucht */
  (function(){const s=BACHS[0].filter(p=>p[1]<160&&p[1]>-190);if(s.length<10)return;const B=pendel(s,2.2),S=wkSchiff(scene,{L:17,B:4,D:1.5,drache:1,segel:[0x3a5a8a,0xf2ead8],ruder:6});const w=grp(0,0,0);w.add(S.g);S.g.position.y=S.y;
    for(let i=0;i<5;i++){const m=wkFig(-5+i*2.4,i%2?-.6:.6,-Math.PI/2,wko(i+11,{y:-.9,sitzt:1}),S.g);m.al.rotation.x=-1.3;m.ar.rotation.x=-1.3}w.userData.fahrt=1;fahren(w,B,1.6,0)})();
  [[-36,192,7,.12,0],[-70,188,6,.1,2.4]].forEach((q,i)=>{const B=wkSchiff(scene,{L:5.6,B:1.7,D:.7,col:0x9a6a3a,baenke:2,ruder:2});const m=wkFig(0,0,Math.PI/2,wko(i+5,{y:-.4,sitzt:1,s:1.2}),B.g);m.al.rotation.x=-1.2;m.ar.rotation.x=-1.2;B.g.userData.keep=1;B.g.userData.fahrt=1;
    bewegt(B.g,t=>{const a=t*q[3]+q[4];B.g.position.set(q[0]+Math.cos(a)*q[2]*1.8,B.y+Math.sin(t*1.3)*.05,q[1]+Math.sin(a)*q[2]*.45);B.g.rotation.y=Math.atan2(-Math.cos(a)*.45,-Math.sin(a)*1.8)})})}
/* ---------- Teil handwerk.js ---------- */
/* ==================== Gebiet Handwerk und Thing (6 Orte, Kürzel hw) ==================== */
/* Lokale Koordinaten je Ort: +z zeigt zum Stichweg (Eingang). Der Streifen |x|<2.5 vom Eingang bis etwa zur Mitte bleibt frei. */
/* Blick von (x,z) nach (tx,tz) als Drehung einer Figur */
function hwBlick(x,z,tx,tz){return Math.atan2(tx-x,tz-z)}
/* Höhe auf einem Hügel (Halbkugel mit Radien rx, ry, rz) an der Stelle dx, dz von der Mitte */
function hwHy(rx,ry,rz,dx,dz){return ry*Math.sqrt(Math.max(0,1-(dx/rx)*(dx/rx)-(dz/rz)*(dz/rz)))}
/* Gras, Blumen, Farn und Steine am Rand eines Orts (instanziert) */
function hwRand(R,n,r0,r1,ohne){for(let i=0;i<n;i++){const a=i/n*6.283+i*.41,q=r0+(r1-r0)*((i*7)%10)/10,x=Math.cos(a)*q,z=Math.sin(a)*q;if(ohne&&ohne(x,z))continue;if(Math.abs(x)<3&&z>R.r*.35)continue;const p=R.P(x,z);if(imSee(p[0],p[1],.6)||wegAbstand(p[0],p[1])<.6)continue;
  const k=i%5;if(k===0){R.i('blm',x,.38,z,.13,.1,.13,BLF[i%6]);R.i('cyl',x,.19,z,.03,.38,.03,0x3f9a46);R.i('blm',x+.25,.32,z+.15,.11,.09,.11,BLF[(i+2)%6]);R.i('cyl',x+.25,.16,z+.15,.03,.32,.03,0x3f9a46)}
  else if(k===1){R.i('con',x,.3,z,.09,.6,.09,0x4aa040);R.i('con',x+.2,.25,z-.1,.07,.5,.07,0x5aa848)}
  else if(k===2)R.i('sph',x,.14,z,.3,.2,.26,[0x9aa0a6,0x8a8478][i%2],i);
  else if(k===3)R.i('sph',x,.28,z,.55,.38,.5,[0x4a8a3a,0x3f8a3a][i%2],i);
  else{R.i('con',x,.32,z,.22,.64,.22,0x5a9a44,i);R.i('con',x+.3,.26,z+.2,.18,.52,.18,0x4a8a3a,i)}}}
/* Hammer in der rechten Hand (Kopf quer zum Stiel) */
function hwHammer(m,kopf,holz){const h=inHand(m,0x6a4a32,.55,.07);if(holz)cyl(.13,.42,0x9a7a4a,0,-.56,.05,h).rotation.x=Math.PI/2;else box(.17,.17,.4,kopf||0x45454c,0,-.56,.05,h);return h}
/* Zange oder Meißel in der linken Hand */
function hwZange(m){const h=grp(0,-.8,.1,m.al);[-1,1].forEach(s=>{const b=box(.04,.75,.04,0x3a3a40,s*.04,-.36,.05,h);b.rotation.z=s*.05});return h}
function hwMeissel(m){const h=grp(0,-.8,.1,m.al);box(.06,.42,.06,0x8a929a,0,-.2,.05,h);box(.09,.14,.09,0x6a4a32,0,.02,.05,h);return h}
/* Funken über der Glut */
function hwFunken(par,x,y,z,n){const g=grp(x,y,z,par),M=new THREE.MeshBasicMaterial({color:0xffc040}),F=[];for(let i=0;i<n;i++){const f=new THREE.Mesh(gSph,M);f.scale.setScalar(.05);g.add(f);F.push(f)}
  bewegt(g,t=>{F.forEach((f,i)=>{const u=(t*1.1+i/n)%1,a=i*2.4;f.position.set(Math.cos(a)*u*.8,u*1.5-u*u*.6,Math.sin(a)*u*.6);f.scale.setScalar(.07*(1-u)+.015)})});return g}
/* Kessel aus Eisen mit Henkel */
function hwKessel(par,x,y,z,s){s=s||1;const g=grp(x,y,z,par);sph(.4*s,0x3a3a3e,0,.3*s,0,g,1,.75,1);const r=new THREE.Mesh(new THREE.TorusGeometry(.38*s,.035*s,4,12),mat(0x2a2a2e));r.rotation.x=Math.PI/2;r.position.y=.52*s;g.add(r);const h=new THREE.Mesh(new THREE.TorusGeometry(.36*s,.02*s,3,10,Math.PI),mat(0x2a2a2e));h.position.y=.52*s;g.add(h);return g}
/* Sichel (Bogen mit Griff) */
function hwSichel(par,x,y,z,ry,rz){const g=grp(x,y,z,par);g.rotation.set(0,ry||0,rz||0);const s=new THREE.Mesh(new THREE.TorusGeometry(.26,.035,3,10,Math.PI*1.15),mat(0xa8b0b8));g.add(s);box(.07,.3,.07,0x6a4a32,.27,-.14,0,g);return g}
/* Schere (zwei Klingen mit Bügel) */
function hwSchere(par,x,y,z,ry){const g=grp(x,y,z,par);g.rotation.y=ry||0;[-1,1].forEach(s=>{const b=box(.05,.03,.5,0x9aa4ae,s*.04,0,0,g);b.rotation.y=s*.08});const r=new THREE.Mesh(new THREE.TorusGeometry(.09,.02,3,8),mat(0x8a929a));r.rotation.x=Math.PI/2;r.position.z=-.3;g.add(r);return g}
/* Schlüssel (Ring, Schaft, Bart) */
function hwSchluessel(par,x,y,z,ry){const g=grp(x,y,z,par);g.rotation.y=ry||0;const r=new THREE.Mesh(new THREE.TorusGeometry(.06,.018,3,8),mat(0x7a6a50));r.rotation.x=Math.PI/2;g.add(r);box(.03,.03,.24,0x7a6a50,0,0,.17,g);box(.03,.03,.08,0x7a6a50,.04,0,.27,g);return g}
/* Holzschale */
function hwSchale(par,x,y,z,s,col){s=s||1;const g=grp(x,y,z,par);cyl(.26*s,.14*s,col||0xc8945a,0,.07*s,0,g);cyl(.2*s,.02,0x8a5a32,0,.145*s,0,g);return g}
/* Holzlöffel */
function hwLoeffel(par,x,y,z,ry){const g=grp(x,y,z,par);g.rotation.y=ry||0;box(.05,.03,.4,0xd8b07a,0,.02,0,g);sph(.08,0xd8b07a,0,.03,.24,g,1,.4,1.3);return g}
/* Spielzeug-Pferdchen aus Holz */
function hwPferdchen(par,x,y,z,ry,col){col=col||0xc8945a;const g=grp(x,y,z,par);g.rotation.y=ry||0;box(.36,.16,.14,col,0,.26,0,g);[[-.13,-.05],[-.13,.05],[.13,-.05],[.13,.05]].forEach(p=>box(.04,.18,.04,col,p[0],.09,p[1],g));const h=box(.08,.22,.1,col,.2,.4,0,g);h.rotation.z=-.4;box(.14,.08,.08,col,.27,.48,0,g);box(.03,.12,.12,0x3a5a8a,0,.3,0,g);return g}
/* Spielzeug-Boot aus Holz */
function hwSpielboot(par,x,y,z,ry,col){const g=grp(x,y,z,par);g.rotation.y=ry||0;sph(.25,col||0xa8784a,0,.08,0,g,1.6,.4,.6);cyl(.015,.45,0x6a4a32,0,.32,0,g);box(.02,.22,.2,0xc8302a,0,.38,0,g);return g}
/* Holzbündel (Reisig, zusammengebunden) */
function hwBuendel(par,x,y,z,ry,L){L=L||1.6;const g=grp(x,y,z,par);g.rotation.y=ry||0;for(let i=0;i<7;i++){const c=cyl(.06,L,[0x8a6a42,0x7a5a38,0x9a7a4a][i%3],0,.12+(i%3)*.1,-.16+(i>3?.1:0)+(i%2)*.1,g);c.rotation.z=Math.PI/2}[-.4,.4].forEach(xx=>{const r=new THREE.Mesh(new THREE.TorusGeometry(.2,.03,3,8),mat(0xc8a870));r.rotation.y=Math.PI/2;r.position.set(xx*L/1.6,.22,-.06);g.add(r)});return g}

/* ---------- Schmiede: offene Schmiede mit Esse, Glut und Funken, Blasebalg, Amboss, Schmiedin und Schmied, fertige Werkzeuge ---------- */
function ortSchmiede(){const R=rahmen('Schmiede'),g=R.g;
  R.sch(0,-.5,10.8,0xc4ac84,.07);R.sch(-1,-5.2,6,0x8a7a66,.1);
  for(let i=0;i<70;i++){const a=i*2.39,q=1.5+((i*37)%90)/10,x=Math.cos(a)*q,z=Math.sin(a)*q*.8-.5;if(Math.abs(x)<2.6&&z>3)continue;R.i('sph',x,.11,z,.16,.07,.13,[0x8a8478,0x6a625a,0xa89c88][i%3],i)}
  /* offener Schuppen: Pfosten, Grassoden-Dach, Bohlenwand hinten und im Westen, Drachenköpfe am First */
  {const s=grp(0,0,-5.1,g);[-6.2,-2.1,2.1,6.2].forEach(x=>[-3.3,3.3].forEach(z=>{cyl(.17,3.5,HOLZD,x,1.75,z,s,true);R.k(x,-5.1+z,.28)}));
    [-3.3,3.3].forEach(z=>box(12.8,.22,.22,HOLZD,0,3.4,z,s));giebel(s,12.8,7,3.5,0x5a8a3a,0x8a6038,.5);
    box(12.8,3.5,.18,0x7a5230,0,1.75,-3.45,s,true);for(let i=0;i<16;i++)box(.05,3.5,.04,0x5a3a20,-6+i*.8,1.75,-3.34,s);
    box(.18,3.5,6.8,0x7a5230,-6.38,1.75,0,s,true);for(let i=0;i<8;i++)box(.04,3.5,.05,0x5a3a20,-6.27,1.75,-3+i*.85,s);
    wkDrache(s,6.75,5.3,0,.55,0);wkDrache(s,-6.75,5.3,0,.55,Math.PI);R.kasten(0,-8.55,13,.5);R.kasten(-6.38,-5.1,.5,7)}
  /* Esse: gemauerter Herd mit Glut und glühendem Eisen, Lehmwand mit Düse, Rauch durch den First */
  box(2.8,.9,2,0x8a8478,-3.2,.45,-6.5,g,true);for(let i=0;i<8;i++)box(.66,.3,.06,i%2?0x7a746a:0x9a948a,-4.25+(i%4)*.7,.22+Math.floor(i/4)*.42,-5.47,g);
  box(2.2,.1,1.4,0x2a2420,-3.2,.95,-6.5,g);
  {const gl=new THREE.Mesh(gSph,new THREE.MeshBasicMaterial({color:0xff6a1a}));gl.scale.set(.85,.14,.5);gl.position.set(-3.2,1.0,-6.5);g.add(gl);bewegt(gl,t=>{gl.scale.y=.12+Math.sin(t*6)*.04+Math.sin(t*13)*.02});
    const e=new THREE.Mesh(gBox,new THREE.MeshBasicMaterial({color:0xffb040}));e.scale.set(.7,.06,.1);e.position.set(-2.9,1.1,-6.3);g.add(e);box(.9,.05,.05,0x3a3a40,-2.1,1.1,-6.3,g)}
  for(let i=0;i<14;i++)R.i('sph',-3.2+((i*37)%20)/10-1,1.0,-6.5+((i*53)%10)/10-.5,.16,.1,.14,i%3?0x2a2420:0x4a2a1a,i);
  box(2.8,2.4,.5,0xa8885a,-3.2,1.2,-7.75,g,true);box(3,.2,.62,0x8a6a48,-3.2,2.45,-7.75,g);cyl(.13,.1,0x1a1410,-3.2,1.12,-7.48,g).rotation.x=Math.PI/2;
  hwFunken(g,-3.2,1.05,-6.5,6);rauch(g,-3.4,5.45,-5.1);R.kasten(-3.2,-6.9,3,2.6);
  /* Blasebalg: oberes Brett hebt und senkt sich, der Lederbalg wird dick und dünn; Junge zieht am Griff */
  {const b=grp(-5.75,.55,-6.6,g);box(.5,.55,.5,0x6a4a32,0,-.28,0,b);box(1.4,.07,.8,0x8a6038,0,0,0,b);const sk=sph(.5,0x7a5030,-.05,.12,0,b,1.3,.3,.75);
    const ob=grp(.7,.07,0,b);box(1.4,.07,.8,0x8a6038,-.7,0,0,ob);box(.1,.1,.6,0x6a4a32,-1.45,.02,0,ob);const d=cone(.12,.5,0x5a5a5e,.9,.05,0,b);d.rotation.z=-Math.PI/2;
    bewegt(ob,t=>{const u=(Math.sin(t*2.4)+1)/2;ob.rotation.z=-u*.28;sk.scale.y=.2+u*.35;sk.position.y=.08+u*.18});R.kasten(-5.75,-6.6,1.6,1);
    const j=wkR(R,-6.95,-5.75,2.3,4,{bart:0,s:1});bewegt(j.ar,t=>{const u=(Math.sin(t*2.4)+1)/2;j.ar.rotation.x=-(.6+u*.5);j.al.rotation.x=-(.6+u*.5)})}
  /* Kohlenhaufen und Säcke mit Holzkohle, Eisenbarren auf einer Palette */
  for(let i=0;i<16;i++){const a=i*2.4,q=(i%4)*.22;R.i('sph',-1.3+Math.cos(a)*q,.2+(3-i%4)*.1,-7.7+Math.sin(a)*q*.6,.26,.2,.24,i%2?0x2a2826:0x3a3634,i)}R.k(-1.3,-7.7,.7);
  wkSack(g,-5.4,-4.4,0x3a3632,.9,.3);wkSack(g,-5.6,-3.5,0x45403a,.85,-.4);R.kasten(-5.5,-4,.9,1.8);
  box(1.3,.14,.9,0x8a6038,-4.6,.07,-2.6,g);for(let l=0;l<3;l++)for(let i=0;i<4;i++){const p=l%2?[-4.6,-2.95+i*.24]:[-5.05+i*.3,-2.6];R.i('box',p[0],.2+l*.12,p[1],l%2?.95:.16,.11,l%2?.16:.75,0x4a4a52)}R.kasten(-4.6,-2.6,1.4,1);
  /* Amboss auf dem Holzklotz mit glühendem Werkstück */
  cyl(.5,.66,0x6a4a32,.6,.33,-4.4,g,true);cyl(.46,.04,0xb8946a,.6,.67,-4.4,g);box(.45,.16,.3,0x3a3a40,.6,.76,-4.4,g);box(1,.26,.42,0x45454c,.6,.97,-4.4,g,true);{const ho=cone(.17,.5,0x45454c,1.35,1.0,-4.4,g);ho.rotation.z=-Math.PI/2}
  {const w=new THREE.Mesh(gBox,new THREE.MeshBasicMaterial({color:0xff8a2a}));w.scale.set(.5,.06,.09);w.position.set(.45,1.13,-4.4);g.add(w);bewegt(w,t=>{w.scale.y=.06+Math.max(0,Math.sin(t*4.2))*.02})}R.k(.6,-4.4,.6);
  /* Schmied und Schmiedin schlagen abwechselnd; sie hält das Eisen mit der Zange */
  const sm=wkR(R,2.3,-4.4,-Math.PI/2,0,{bart:1});box(.66,.95,.05,WK_LEDER,0,1.05,.17,sm.g);hwHammer(sm);armSchwung(sm,'ar',1.45,.6,4.2,0);sm.al.rotation.x=-.4;
  const sf=wkR(R,-.9,-4.4,Math.PI/2,1,{schurz:WK_LEDER});hwHammer(sf);armSchwung(sf,'ar',1.45,.6,4.2,Math.PI);hwZange(sf);sf.al.rotation.x=-1.05;
  /* Wassertrog zum Abkühlen */
  box(1.9,.6,.8,0x6a4a32,2.8,.3,-7.5,g,true);box(1.7,.06,.6,0x4a7a9a,2.8,.58,-7.5,g);R.kasten(2.8,-7.5,2,.9);
  /* Werkzeugleiste an der Rückwand: Zangen, Hämmer, Sicheln, Scheren */
  box(4.8,.1,.1,HOLZD,3.8,2.25,-8.33,g);
  for(let i=0;i<7;i++){const x=1.8+i*.65,k=i%4;if(k===0){[-1,1].forEach(d=>{const b=box(.04,.8,.04,0x3a3a40,x+d*.05,1.85,-8.3,g);b.rotation.z=d*.1})}
    else if(k===1){box(.05,.55,.05,0x6a4a32,x,1.95,-8.3,g);box(.3,.14,.14,0x45454c,x,1.62,-8.3,g)}
    else if(k===2)hwSichel(g,x,1.8,-8.28,0,0);else{[-1,1].forEach(s=>{const b=box(.05,.5,.03,0x8a929a,x+s*.03,1.9,-8.28,g);b.rotation.z=s*.12})}}
  /* Werkbank mit Nägeln, Schlüsseln, Beschlägen und Kessel; Frau feilt einen Schlüssel */
  {const t=tischL(g,5,-5.4,1,2.2,0x9a6a3a);for(let i=0;i<12;i++)R.i('box',4.75+(i%3)*.12,1.04,-6.3+Math.floor(i/3)*.14,.03,.03,.22,0x4a4a52,i*.3);
    [[-.2,.1],[.15,.35],[-.15,.55]].forEach((p,i)=>hwSchluessel(t,p[0],1.03,p[1],i*.8));[[.15,-.2],[-.2,-.3]].forEach(p=>{box(.3,.04,.12,0x3a3a40,p[0],1.03,p[1],t);box(.05,.045,.3,0x3a3a40,p[0]+.1,1.03,p[1],t)});hwKessel(t,0,1.01,.85,.8);R.kasten(5,-5.4,1.2,2.4)}
  const fw=wkR(R,3.8,-5.2,Math.PI/2,3,{});const fe=inHand(fw,0x8a929a,.35,.05);fw.al.rotation.x=-1.1;armSchwung(fw,'ar',1.2,.12,7,0);
  /* Verkaufstisch vorne: Sicheln, Scheren, Schlüssel, Kessel; Verkäuferin und Kunde */
  {const t=tischL(g,-4.6,2,2.6,1,0x9a6a3a);hwSichel(t,-.9,1.04,-.1,0,Math.PI/2);hwSichel(t,-.4,1.04,.15,.6,Math.PI/2);hwSchere(t,.2,1.03,-.15,.4);hwSchere(t,.5,1.03,.2,-.3);hwSchluessel(t,.9,1.03,-.2,.5);hwSchluessel(t,1.05,1.03,.15,2);hwKessel(t,-.15,1.01,.1,.55);R.kasten(-4.6,2,2.8,1.2)}
  const vk=wkR(R,-4.6,.75,0,5,{});armSchwung(vk,'al',.9,.4,1.4,0);vk.ar.rotation.x=-.5;
  const ku=wkR(R,-4.2,3.4,Math.PI,6,{korb:1});ku.al.rotation.x=-.9;
  /* Gestell mit hängenden Kesseln, Bratspieß und Sicheln */
  {const s=grp(5.6,0,1.6,g);[-1.2,1.2].forEach(x=>{cyl(.1,2.4,HOLZD,x,1.2,0,s,true);R.k(5.6+x,1.6,.2)});box(2.7,.12,.12,HOLZD,0,2.35,0,s);
    [-.7,.7].forEach((x,i)=>{box(.03,.5,.03,0x3a3a40,x,2.05,0,s);hwKessel(s,x,1.25,0,i?.7:.85)});box(2.9,.05,.05,0x4a4a52,0,1.65,.2,s);cone(.06,.2,0x4a4a52,1.5,1.65,.2,s).rotation.z=-Math.PI/2;
    [-1.1,1.1].forEach(x=>box(.06,.2,.06,0x4a4a52,x,1.75,.2,s));hwSichel(s,0,1.9,.06,0,0);R.kasten(5.6,1.6,2.6,.6)}
  /* Schleifstein: Kind dreht die Kurbel, der Mann schärft eine Sichel */
  {const s=grp(-8.1,0,.3,g);s.rotation.y=.3;[-.4,.4].forEach(x=>box(.12,1.1,.5,HOLZD,x,.55,0,s,true));box(.6,.3,1.2,0x6a4a32,0,.15,0,s);box(.5,.05,1,0x4a7a9a,0,.31,0,s);
    const w=grp(0,1.0,0,s);const st=cyl(.65,.22,0xb8b0a0,0,0,0,w);st.rotation.z=Math.PI/2;cyl(.08,1.1,0x6a4a32,0,0,0,w).rotation.z=Math.PI/2;box(.06,.5,.06,0x6a4a32,.6,-.25,0,w);box(.3,.06,.06,0x6a4a32,.73,-.5,0,w);bewegt(w,t=>{w.rotation.x=t*2.2});R.kasten(-8.1,.3,1.4,1.4,.3);
    const k=wkFig(1.4,.3,-Math.PI/2,wko(9,{bart:0,s:1}),s);R.k(-8.1+1.4*Math.cos(.3)+.3*Math.sin(.3),.3-1.4*Math.sin(.3)+.3*Math.cos(.3),.4);bewegt(k.ar,t=>{k.ar.rotation.x=-1.2-Math.sin(t*2.2)*.5});
    const m=wkFig(0,1.35,Math.PI,wko(2,{}),s);R.k(-8.1+1.35*Math.sin(.3),.3+1.35*Math.cos(.3),.55);hwSichel(m.ar,0,-.85,.25,Math.PI/2,0);m.ar.rotation.x=-1.1;m.al.rotation.x=-1.1}
  /* Rennofen aus Lehm: hier wird aus Raseneisenerz Eisen gewonnen; Erzhaufen, Schlacke */
  {const o=grp(7.2,0,5.2,g);cyl(.9,1.2,0xa8885a,0,.6,0,o,true);cone(.9,1.6,0xa8885a,0,2,0,o,true);cyl(.35,.3,0x8a6a48,0,2.85,0,o);box(.5,.45,.12,0x1a1410,0,.3,.86,o);const gl=new THREE.Mesh(gSph,new THREE.MeshBasicMaterial({color:0xff7a20}));gl.scale.set(.2,.15,.06);gl.position.set(0,.3,.9);o.add(gl);bewegt(gl,t=>{gl.scale.y=.13+Math.sin(t*5)*.04});rauch(o,0,3,0);const d=cone(.1,.6,0x6a4a32,-.75,.5,.5,o);d.rotation.z=1.2;R.k(7.2,5.2,1.05)}
  for(let i=0;i<16;i++){const a=i*2.39,k=((i*41)%100)/100;R.i('sph',5.3+Math.cos(a)*k*.9,.15+(1-k)*.35,7+Math.sin(a)*k*.7,.24,.18,.22,i%2?0x8a4a2a:0x9a5a32,a)}R.k(5.3,7,.9);korbS(g,4.4,0,6.2,0x8a4a2a,.8);
  for(let i=0;i<10;i++){const a=i*2.39,k=((i*41)%100)/100;R.i('sph',9+Math.cos(a)*k*.7,.12+(1-k)*.25,3.2+Math.sin(a)*k*.6,.22,.16,.2,0x3a3a40,a)}R.k(9,3.2,.7);
  /* Träger bringt einen Sack Holzkohle, Hund, Huhn */
  {const tr=wkLaeufer(R,[[3,8.6],[-6,7.4],[-7.6,4.4],[-3,5.4]],1.1,0,wko(8,{}));sph(.45,0x3a3632,0,2.0,-.5,tr.g,1.1,1.2,.8);tr.ar.rotation.x=-2.7;tr.al.rotation.x=-2.7}
  wkTier(R,hundM,7.8,-1.4,-.6,1.05,.5);wkTier(R,henneM,4.6,8.8,2.2,1.3,.3);
  hwRand(R,40,9.4,11.2,(x,z)=>z<-7.6&&Math.abs(x)<7)}

/* ---------- Holzschnitzerei: Schnitzer am großen Pfosten, Drachenkopf in Arbeit, Drechselbank mit Wippe, Schalen, Löffel, Spielzeug ---------- */
function ortHolzschnitzerei(){const R=rahmen('Holzschnitzerei'),g=R.g;
  R.sch(-1,-1,10.4,0xcdb487,.07);
  for(let i=0;i<110;i++){const a=i*2.39,q=.8+((i*53)%100)/11,x=-1+Math.cos(a)*q,z=-2+Math.sin(a)*q*.75;if(Math.abs(x)<2.6&&z>3)continue;R.i('box',x,.1,z,.26,.05,.12,[0xf0d8a0,0xe0c080,0xd8b070][i%3],i*.7)}
  /* Werkstatt mit Pultdach aus Reet, Bohlenwand mit Werkzeug */
  {const s=grp(-2,0,-6,g);[-5,-1.7,1.7,5].forEach(x=>{cyl(.16,3.7,HOLZD,x,1.85,-2.4,s,true);cyl(.16,2.8,HOLZD,x,1.4,2.5,s,true);R.k(-2+x,-3.5,.26)});
    box(10.4,.2,.2,HOLZD,0,2.75,2.5,s);box(10.4,.2,.2,HOLZD,0,3.65,-2.4,s);{const d=box(11.2,.28,6,REET,0,3.4,0,s,true);d.rotation.x=Math.atan(.9/5)}
    box(10.4,3.6,.18,0x7a5230,0,1.8,-2.62,s,true);for(let i=0;i<13;i++)box(.05,3.6,.04,0x5a3a20,-4.8+i*.8,1.8,-2.51,s);
    box(.18,3.2,4.8,0x8a6038,-5.2,1.6,-.1,s,true);R.kasten(-2,-8.62,10.6,.45);R.kasten(-7.2,-6.1,.45,5);
    /* Werkzeug an der Wand: Schnitzmesser, Hohleisen, Löffelbohrer, Zieheisen */
    box(4.4,.08,.1,HOLZD,2.4,2.2,-2.45,s);for(let i=0;i<9;i++){const x=.5+i*.45;box(.06,.3,.06,0x6a4a32,x,2.0,-2.42,s);box(i%3?.05:.12,.28,.03,0x9aa4ae,x,1.72,-2.42,s)}
    box(1.6,.08,.08,0x6a4a32,-3.6,2.3,-2.45,s);[-4.1,-3.6,-3.1].forEach(x=>{box(.05,.7,.05,0x9aa4ae,x,1.9,-2.42,s);box(.4,.06,.06,0x6a4a32,x,1.55,-2.42,s)})}
  /* Drechselbank mit Wippe: Schale dreht sich hin und her, die Stange federt, der Fuß tritt */
  {const X=-6.1,Z=-6.4;[-.9,.9].forEach(z=>[-.25,.25].forEach(x=>box(.16,1.1,.16,HOLZD,X+x,.55,Z+z,g)));[-.25,.25].forEach(x=>box(.14,.14,2.2,0x8a6038,X+x,1.12,Z,g));[-.5,.5].forEach(z=>box(.5,.5,.14,0x8a6038,X,1.42,Z+z,g));
    const sp=grp(X,1.5,Z,g);{const r=cyl(.3,.5,0xd8b47a,0,0,0,sp);r.rotation.x=Math.PI/2;cyl(.07,1.0,0xb08850,0,0,0,sp).rotation.x=Math.PI/2;box(.3,.05,.05,0x8a5a32,0,.28,0,sp)}
    const wp=grp(X,3.3,-8.4,g);box(.09,.09,2.6,0x9a7a4a,0,0,1.3,wp);const sn=box(.025,2.85,.025,0xe8e0cc,X,1.75,Z+.05,g);
    const tr=grp(X+2.2,.12,Z+.05,g);box(2.2,.08,.3,0x8a6038,-1.1,0,0,tr);
    const dr=wkR(R,X+1.25,Z+.1,-Math.PI/2,2,{schuerze:1});inHand(dr,0x9aa4ae,.45,.05);dr.ar.rotation.x=-1.2;dr.al.rotation.x=-1.25;
    bewegt(sp,t=>{const u=Math.sin(t*3.2);sp.rotation.z=u*2.4;wp.rotation.x=.04+u*.06;tr.rotation.z=-.08-u*.08;sn.scale.y=2.85-u*.15;dr.br.rotation.x=-.35-u*.3});R.kasten(X,Z,.9,2.4)}
  /* Schalen-Werkbank: Frau sitzt und glättet Schalen, Löffel liegen bereit */
  {const t=tischL(g,-1.6,-5.2,2.4,.9,0x9a6a3a);[-.8,-.3,.25].forEach((x,i)=>hwSchale(t,x,1.01,-.1,1,[0xc8945a,0xd8a86a,0xb8844a][i]));[.6,.8,1.0].forEach((x,i)=>hwLoeffel(t,x,1.02,.1,i*.4));hwSchale(t,-.5,1.01,.25,.7);R.kasten(-1.6,-5.2,2.6,1.1)}
  hocker(g,-1.6,-6.5,.55);{const f=wkR(R,-1.6,-6.5,0,1,{sitzt:1,y:.55});R.k(-1.6,-6.5,.45);armSchwung(f,'ar',1.2,.3,3.4,0);armSchwung(f,'al',1.1,.2,3.4,1.6);inHand(f,0x9aa4ae,.2,.05)}
  /* Löffelschnitzer auf dem Klotz mit Schale auf dem Schoß */
  cyl(.42,.55,0x7a5230,1.6,.27,-6.2,g,true);{const f=wkR(R,1.6,-6.2,0,6,{sitzt:1,y:.55});R.k(1.6,-6.2,.5);hwSchale(f.g,0,.95,.45,.9);inHand(f,0x9aa4ae,.22,.05);armSchwung(f,'ar',1.0,.35,4,0);f.al.rotation.x=-.9}
  /* großer geschnitzter Pfosten mit Drachenkopf, ein Schnitzer arbeitet oben */
  wkPfosten(g,-7.4,-1.6,5.2,.6,0x9a6a3a);R.k(-7.4,-1.6,.6);for(let i=0;i<12;i++)R.i('box',-7.4+Math.cos(i*2.1)*(.7+i*.06),.1,-1.6+Math.sin(i*2.1)*(.7+i*.06),.3,.05,.14,0xf0d8a0,i);
  box(.8,.4,.8,0x7a5230,-6.2,.2,-1.3,g,true);{const sc=wkFig(-6.2,-1.3,hwBlick(-6.2,-1.3,-7.4,-1.6),wko(0,{y:.4,bart:1}),g);R.k(-6.2,-1.3,.55);inHand(sc,0x9aa4ae,.25,.05);armSchwung(sc,'ar',2.1,.3,3,0);sc.al.rotation.x=-2.3}
  /* liegender Pfosten auf Böcken: vorne schon geschnitzt, hinten noch mit Rinde */
  {[-3.4,1].forEach(x=>{const b=grp(x,0,-1.6,g);[-1,1].forEach(z=>{const l=box(.12,1.1,.12,HOLZD,0,.5,z*.35,b);l.rotation.x=z*.3});box(.14,.14,.9,HOLZD,0,.95,0,b)});
    const p=cyl(.38,5.6,0x6a4a32,-1.2,1.35,-1.6,g,true);p.rotation.z=Math.PI/2;const q=cyl(.39,2.6,0xc8945a,.2,1.35,-1.6,g);q.rotation.z=Math.PI/2;
    for(let i=0;i<5;i++){const r=cyl(.41,.12,i%2?0x8a5a32:0xa87a4a,-.8+i*.5,1.35,-1.6,g);r.rotation.z=Math.PI/2}const kp=cyl(.36,.5,0xc8945a,1.85,1.35,-1.6,g);kp.rotation.z=Math.PI/2;sph(.42,0xc8945a,2.15,1.35,-1.6,g,.6,1,1);R.kasten(-1.2,-1.6,6,1)}
  {const sc=wkR(R,.5,-2.75,0,7,{});hwHammer(sc,0,1);armSchwung(sc,'ar',1.25,.35,4.6,0);hwMeissel(sc);sc.al.rotation.x=-1.25}
  /* Drachenkopf in Arbeit auf dem Hauklotz, Schnitzerin mit Messer */
  cyl(.55,.9,0x7a5230,3.8,.45,-1.5,g,true);cyl(.5,.04,0xc8a06a,3.8,.91,-1.5,g);wkDrache(g,3.55,.9,-1.5,.78,0,0xd8a86a);R.k(3.8,-1.5,.75);
  for(let i=0;i<10;i++)R.i('box',3.8+Math.cos(i*1.9)*(.8+i*.05),.1,-1.5+Math.sin(i*1.9)*(.8+i*.05),.28,.05,.14,0xf0d8a0,i);
  {const s=wkR(R,5.25,-1,hwBlick(5.25,-1,4.4,-1.5),3,{});inHand(s,0x9aa4ae,.25,.05);armSchwung(s,'ar',1.5,.3,3.6,1);s.al.rotation.x=-1.4}
  /* Regal mit Schalen, Löffeln und Spielzeug */
  {const s=grp(6,0,2.6,g);s.rotation.y=-.5;[-.9,.9].forEach(x=>box(.1,1.8,.5,HOLZD,x,.9,0,s,true));[.5,1.05,1.6].forEach(y=>box(1.9,.06,.5,0x9a6a3a,0,y,0,s));
    [-.6,0,.6].forEach((x,i)=>hwSchale(s,x,.53,0,.9,[0xc8945a,0xd8a86a,0xb8844a][i]));[-.5,-.1,.3,.6].forEach((x,i)=>hwLoeffel(s,x,1.09,0,1.57+i*.1));hwPferdchen(s,-.5,1.63,0,0);hwPferdchen(s,.1,1.63,0,.3,0xa8784a);hwSpielboot(s,.6,1.63,0,0);R.kasten(6,2.6,2.1,.7,-.5)}
  /* Kinder spielen mit Holzpferdchen und Booten auf einer Decke */
  box(2.6,.04,1.8,0xa8603a,-4.6,.09,4.4,g);for(let i=0;i<4;i++)box(2.6,.045,.08,0xd8b040,-4.6,.1,3.7+i*.45,g);
  hwPferdchen(g,-5.2,.11,4.6,.4);hwSpielboot(g,-3.9,.11,4.9,1.2,0x8a5a32);{const ph=hwPferdchen(g,-4.6,.11,3.9,0,0xa8784a);bewegt(ph,t=>{ph.position.x=-4.6+Math.sin(t*1.5)*.6;ph.position.y=.11+Math.abs(Math.sin(t*6))*.08})}
  {const k=wkR(R,-6.4,4.4,Math.PI/2,4,{bart:0,s:1,sitzt:1});armSchwung(k,'ar',.9,.3,1.5,0)}{const k=wkR(R,-3,3.4,-2.2,9,{bart:0,s:1,sitzt:1});armSchwung(k,'al',.8,.4,2.4,1);k.ar.rotation.x=-1}
  /* Hauklotz mit Beil und Holzklötzen, Holzlager im Westen */
  cyl(.5,.7,0x7a5230,3.4,.35,3.2,g,true);cyl(.46,.04,0xc8a06a,3.4,.71,3.2,g);{const b=grp(3.5,.74,3.2,g);b.rotation.z=-.5;box(.06,.7,.06,0x8a6a42,0,.35,0,b);box(.06,.22,.36,0x9aa4ae,0,0,.12,b)}R.k(3.4,3.2,.6);
  [[2.4,3.9],[4.2,4.0],[2.6,2.2]].forEach((p,i)=>{cyl(.3,.4+i*.1,0x8a6038,p[0],.2+i*.05,p[1],g);cyl(.27,.03,0xd8b47a,p[0],.41+i*.1,p[1],g)});
  holzstapel(...R.P(-9,-4.6),Math.PI/2+R.ry);holzstapel(...R.P(-9.4,-1.4),Math.PI/2+R.ry);for(let i=0;i<4;i++){const b=box(.12,2.8,.4,0xc8945a,-8.1+i*.25,1.3,-7.7,g);b.rotation.x=.25}R.kasten(-7.7,-7.6,1.4,.8);
  /* Träger mit Brett auf der Schulter, Katze */
  {const tr=wkLaeufer(R,[[-9,.6],[-4.6,1.6],[.6,2.4],[3.2,5.6],[-1.8,7.4],[-7.4,6.8]],1,0,wko(10,{}));const p=grp(0,2.5,0,tr.g);box(.2,.1,3,0xc8945a,.3,0,0,p);tr.ar.rotation.x=-2.9}
  wkTier(R,p=>katzeM(p,0x3a3a3e),-8,-2.9,.8,1.4,.3);
  hwRand(R,40,9.6,11.4,(x,z)=>z<-8)}

/* ---------- Kohlenmeiler und Teersiederei: rauchender Meiler, halb aufgebauter Meiler, Holzkohle, Teertopf und Teergrube ---------- */
function ortKohlenmeiler(){const R=rahmen('Kohlenmeiler und Teersiederei'),g=R.g;
  R.sch(0,-1,13.6,0xb8a682,.07);R.sch(-4,-4.5,5.6,0x5a4e42,.1);R.sch(-5,3.6,2.4,0x2a2622,.11);
  /* großer Meiler: Kuppel aus Erde und Grassoden, Rauch aus Löchern */
  const MX=-4,MZ=-4.5,MR=4.3,MH=3.1;sph(1,0x5e4e3c,MX,0,MZ,g,MR,MH,MR).castShadow=true;R.k(MX,MZ,MR+.1);
  for(let i=0;i<34;i++){const a=i*2.39,k=.25+((i*37)%70)/100,dx=Math.cos(a)*k*MR,dz=Math.sin(a)*k*MR;R.i('sph',MX+dx,hwHy(MR,MH,MR,dx,dz)-.1,MZ+dz,.6,.2,.5,[0x6a7a3a,0x7a6a48,0x5a6a34][i%3],a)}
  cyl(.35,.3,0x1a1612,MX,MH-.08,MZ,g);rauch(g,MX,MH+.2,MZ);
  [[.9,.7],[2.6,.72],[4.4,.68]].forEach(q=>{const dx=Math.cos(q[0])*q[1]*MR,dz=Math.sin(q[0])*q[1]*MR,y=hwHy(MR,MH,MR,dx,dz);sph(.18,0x1a1612,MX+dx,y,MZ+dz,g,1,.6,1);rauch(g,MX+dx,y+.2,MZ+dz)});
  /* Leiter lehnt am Meiler */
  {const l=grp(MX+.6,0,MZ+5,g);l.rotation.x=-.62;[-.35,.35].forEach(x=>box(.08,3.1,.08,0x7a5230,x,1.55,0,l));for(let i=1;i<7;i++)box(.75,.06,.06,0x8a5a32,0,i*.44,0,l);R.kasten(MX+.6,MZ+4.6,1,.8)}
  /* Köhlerin stochert mit der Stange */
  {const m=wkR(R,1.2,-2.6,hwBlick(1.2,-2.6,MX,MZ),1,{hut:'kopftuch',hutf:0x8a6a48});inHand(m,0x8a6a42,2.6,.08);armSchwung(m,'ar',1.72,.08,1.5,0);m.al.rotation.x=-1.6}
  /* halb aufgebauter Meiler: Scheite stehen im Kreis um den Schacht */
  {const X=5.5,Z=-7;[[.2,0],[-.2,.15],[0,-.2]].forEach(p=>cyl(.07,3,0x8a6a42,X+p[0],1.5,Z+p[1],g));
    [[1,8,2.1],[1.8,14,1.9],[2.5,13,1.6]].forEach((rg,j)=>{for(let i=0;i<rg[1];i++){const a=i/rg[1]*6.283+j*.3;if(j===2&&a>4.2)continue;R.i('cyl',X+Math.cos(a)*rg[0],rg[2]/2,Z+Math.sin(a)*rg[0],.17,rg[2],.17,[0x9a7a4a,0x8a6a42,0xa8845a][(i+j)%3],a)}});R.k(X,Z,2.75);
    const m=wkR(R,8.8,-5.4,hwBlick(8.8,-5.4,X,Z),0,{});m.al.rotation.x=-1.3;m.ar.rotation.x=-1.3;const s=grp(0,1.15,.75,m.g);const c=cyl(.16,1.6,0x9a7a4a,0,0,0,s);c.rotation.z=Math.PI/2;armSchwung(m,'ar',1.3,.08,2,0)}
  /* Holzscheite gestapelt */
  holzstapel(...R.P(10.4,-1.4),Math.PI/2+R.ry);holzstapel(...R.P(11,1.6),Math.PI/2+R.ry);
  /* Träger bringt Scheite zum neuen Meiler */
  {const tr=wkLaeufer(R,[[9.4,-3.6],[3.8,-3],[3.4,-1.2],[7.8,-.4]],1,0,wko(12,{}));tr.al.rotation.x=-1.3;tr.ar.rotation.x=-1.3;const s=grp(0,1.2,.7,tr.g);[-.12,.12].forEach(y=>{const c=cyl(.14,1.3,0x8a6a42,0,y,0,s);c.rotation.z=Math.PI/2})}
  /* fertige Holzkohle: Haufen, Säcke, Kind schaufelt, Karren */
  for(let i=0;i<40;i++){const a=i*2.39,k=((i*41)%100)/100;R.i('sph',-5+Math.cos(a)*k*1.5,.2+(1-k)*.55,3.6+Math.sin(a)*k*1.2,.32,.24,.28,i%2?0x1e1c1a:0x2e2a26,a)}R.k(-5,3.6,1.5);
  {const k=wkR(R,-3.1,3.8,-Math.PI/2,5,{bart:0,s:1});const sc=inHand(k,0x8a6a42,.8,.06);box(.3,.04,.36,0x5a5a5e,0,-.85,.1,sc);armSchwung(k,'ar',.9,.5,2.6,0);k.al.rotation.x=-.9}
  [[-3.6,5.4,.2],[-4.6,5.8,-.3],[-2.8,6.2,.6]].forEach(p=>wkSack(g,p[0],p[1],0x3a3632,.9,p[2]));R.kasten(-3.7,5.8,2.4,1.2);
  wkKarren(...R.P(-7.8,6.6),.4+R.ry);
  /* Köhlerhütte aus Stangen und Grassoden, alter Köhler ruht auf dem Klotz */
  {const h=grp(-10.2,0,-1.2,g);cone(2.1,3.9,0x7a6a4a,0,1.95,0,h,true);for(let i=0;i<14;i++){const a=i*2.2,y=.5+(i%5)*.6,r=2.1*(1-y/3.9);sph(.45,[0x6a7a3a,0x5a6a34][i%2],Math.cos(a)*r*.92,y,Math.sin(a)*r*.92,h,1,.5,.6)}
    const t=grp(Math.cos(.5)*1.55,0,Math.sin(.5)*1.55,h);t.rotation.y=-.5+Math.PI/2;box(.9,1.5,.1,0x1e1812,0,.75,0,t);[-.5,.5].forEach(x=>{const p=cyl(.07,1.9,0x6a4a32,x,.9,.05,t);p.rotation.z=-x*.35});
    [[.3,.2],[-.3,.1],[0,-.25]].forEach(p=>{const s=cyl(.05,1.2,0x6a4a32,p[0],4.2,p[1],h);s.rotation.z=p[0]})}R.k(-10.2,-1.2,2.2);
  {const p=R.P(-7.6,.6);stumpf(p[0],p[1],.75)}{const m=wkR(R,-7.6,.6,.9,4,{sitzt:1,y:.55,bart:1,bartf:0xe8e0d0,hr:0xd8d0c0,s:1.3});armSchwung(m,'ar',1.6,.5,.7,0);const b=grp(0,-.8,.12,m.ar);cyl(.12,.25,0x8a6a48,0,0,.1,b)}
  {const p=R.P(-10.2,-1.2);sitz(p[0],4.35,p[1],1,3,1.5)}
  /* Teersiederei: Teertopf über dem Feuer, Frau rührt */
  feuer(...R.P(5.4,3.4),.7);{const t=grp(5.4,0,3.4,g);[0,2.09,4.19].forEach(a=>{const s=cyl(.06,2,0x3a3a3e,Math.cos(a)*.6,.95,Math.sin(a)*.6,t);s.rotation.set(Math.sin(a)*.3,0,-Math.cos(a)*.3)});box(.04,.5,.04,0x3a3a3e,0,1.65,0,t);cyl(.55,.65,0x2a2a2e,0,1.1,0,t);cyl(.5,.04,0x0e0c0a,0,1.43,0,t)}
  {const m=wkR(R,6.9,2.3,hwBlick(6.9,2.3,5.4,3.4),3,{schurz:0x5a4a3a});inHand(m,0x6a4a32,1.5,.06);armSchwung(m,'ar',1.15,.25,1.8,0);m.al.rotation.x=-1.1}
  /* Teergrube: kleiner Erdhügel mit Kienholz, Rinne, Teer fließt in den Topf */
  sph(1,0x6a5a44,9.4,0,4.8,g,1.9,1.3,1.9).castShadow=true;R.k(9.4,4.8,2);rauch(g,9.4,1.3,4.8);for(let i=0;i<10;i++){const a=i*.63;R.i('sph',9.4+Math.cos(a)*1.3,.7-(i%2)*.1,4.8+Math.sin(a)*1.3,.4,.15,.35,0x5a6a34,a)}
  {const r=box(.3,.12,1.2,0x6a4a32,8.05,.22,6.45,g);r.rotation.y=-.66;r.rotation.x=-.12;box(.22,.04,1.1,0x0e0c0a,8.05,.29,6.45,g).rotation.y=-.66;gefaess(g,7.5,0,7.2,1,0x3a3a3e);cyl(.22,.02,0x0e0c0a,7.5,.69,7.2,g);R.k(7.6,7,.6)}
  for(let i=0;i<12;i++)R.i('box',11.6+((i*37)%10)/10-.5,.15+(i%3)*.18,1.9+((i*53)%14)/10-.7,.8,.16,.2,[0xb8783a,0xa86a32,0xc8884a][i%3],i);R.kasten(11.6,1.9,1.4,1.6);
  /* Teerfässer, Mann füllt Teer mit der Kelle ein */
  [[4.6,7.6,0],[5.6,8.4,0],[4.4,8.9,1]].forEach(p=>{wkFass(g,p[0],p[1],.9,p[2]);if(!p[2])cyl(.33,.03,0x0e0c0a,p[0],.91,p[1],g);R.k(p[0],p[1],.55)});
  {const m=wkR(R,6.6,6.4,hwBlick(6.6,6.4,7.5,7.2),2,{});const k=inHand(m,0x6a4a32,.9,.05);sph(.14,0x2a2a2e,0,-.95,.05,k,1,.6,1);armSchwung(m,'ar',1.1,.35,1.3,0);m.al.rotation.x=-.6}
  hwRand(R,46,12,13.6,(x,z)=>x>9&&z>3)}

/* ---------- Runenstein-Werkstatt: Steinmetzin und Steinmetz meißeln das Schlangenband, ein fertiger bemalter Runenstein, Farbtöpfe ---------- */
function ortRunenwerkstatt(){const R=rahmen('Runenstein-Werkstatt'),g=R.g;
  R.sch(0,-1,9.6,0xc8bca0,.07);
  for(let i=0;i<80;i++){const a=i*2.39,q=.9+((i*37)%60)/10,x=Math.cos(a)*q,z=-2.4+Math.sin(a)*q*.8;if(Math.abs(x)<2.6&&z>3.5)continue;R.i('sph',x,.1,z,.14,.08,.11,[0xb8b4aa,0x9a9890,0xd0ccc0][i%3],i)}
  /* 1. Rohblöcke hinten links */
  [[-6.4,-5.2,1.1,.3],[-5,-6.8,.9,1.2],[-7.4,-3.4,.75,.6]].forEach((p,i)=>{R.i('box',p[0],p[2]*.45,p[1],p[2]*1.5,p[2]*.9,p[2],[0x9a9890,0xa8a49a,0x8e8c84][i%3],p[3]);R.i('sph',p[0]+.2,p[2]*.9,p[1],p[2]*.6,p[2]*.25,p[2]*.45,0x8e8c84,p[3]);R.k(p[0],p[1],p[2]*.95)});
  /* 2. liegende Platte: der Umriss des Schlangenbands wird mit Kohle vorgezeichnet */
  {const t=grp(-3.4,0,-1.8,g);t.rotation.y=.2;box(1.5,.5,2.6,0xa8a49a,0,.25,0,t,true);[-.5,.5].forEach(x=>box(.05,.02,2,0x2a2a2a,x,.51,0,t));const r=new THREE.Mesh(new THREE.TorusGeometry(.5,.025,3,12,Math.PI),mat(0x2a2a2a));r.rotation.x=-Math.PI/2;r.position.set(0,.52,-1);t.add(r);box(.6,.02,.05,0x2a2a2a,0,.51,.2,t);R.kasten(-3.4,-1.8,1.7,2.8,.2)}
  {const m=wkR(R,-1.85,-1.5,-Math.PI/2-.2,6,{sitzt:1,y:.1});R.k(-1.85,-1.5,.6);const k=inHand(m,0x1a1a1a,.18,.05);armSchwung(m,'ar',.95,.15,1.6,0);m.al.rotation.x=-.5}
  /* 3. großer Stein in Arbeit: links schon rot bemalt, rechts erst gemeißelt; Stützbalken hinten */
  {const S=grp(.4,0,-5.2,g);box(2,3.3,.75,0x9a9890,0,1.65,0,S,true);sph(1,0x9a9890,0,3.3,0,S,1,.5,.37);
    box(.14,2.5,.06,0xc8302a,-.78,1.55,.39,S);box(.14,2.5,.06,0x6e6c66,.78,1.55,.39,S);const t=new THREE.Mesh(new THREE.TorusGeometry(.78,.07,4,14,Math.PI),mat(0x6e6c66));t.position.set(0,2.8,.39);S.add(t);const t2=new THREE.Mesh(new THREE.TorusGeometry(.78,.075,4,6,Math.PI*.4),mat(0xc8302a));t2.position.set(0,2.8,.4);t2.rotation.z=Math.PI*.6;S.add(t2);
    for(let i=0;i<9;i++)box(.04,.14,.03,i<5?0xf2f0e8:0x5a5854,i<5?-.78:.78,.5+i%5*.5,.43,S);box(1.3,.08,.06,0x6e6c66,0,.32,.39,S);box(.08,1.1,.06,0x3a5a8a,0,1.6,.39,S);box(.8,.08,.06,0x6e6c66,0,1.9,.39,S);
    [-.7,.7].forEach(x=>{const b=box(.16,2.8,.16,HOLZD,x,1.2,-.9,S);b.rotation.x=.38});R.kasten(.4,-5.2,2.2,1.4);R.kasten(.4,-6.2,1.8,.8)}
  for(let i=0;i<24;i++){const a=i*2.39,q=.6+((i*37)%20)/10;R.i('sph',.4+Math.cos(a)*q*1.2,.08,-4.4+Math.sin(a)*q*.5,.1,.06,.08,0xe0dcd0,i)}
  {const m=wkR(R,-1.4,-4.3,hwBlick(-1.4,-4.3,-.3,-4.75),1,{});hwHammer(m,0,1);hwMeissel(m);m.al.rotation.x=-1.6;armSchwung(m,'ar',1.6,.35,5,0)}
  {const m=wkR(R,2.25,-4.3,hwBlick(2.25,-4.3,1.1,-4.75),2,{bart:1});hwHammer(m,0,1);hwMeissel(m);m.al.rotation.x=-2;armSchwung(m,'ar',2.0,.35,5,1.7)}
  /* 4. fertiger, bunt bemalter Runenstein; Mädchen malt mit dem Pinsel nach; Rabe auf dem Stein */
  {const p=R.P(-5.4,.2);wkRunenstein(p[0],p[1],.5+R.ry,1.15);sitz(p[0],2.95,p[1],2,3,1.5)}R.k(-5.4,.2,.9);
  {const m=wkR(R,-6.6,1.2,hwBlick(-6.6,1.2,-5.6,.9),3,{});const b=inHand(m,0x8a6a42,.35,.04);box(.07,.1,.07,0xc8302a,0,-.38,.05,b);armSchwung(m,'ar',1.9,.18,3,0);gefaess(g,-7.2,0,2.2,.55,0xc8302a);gefaess(g,-6.7,0,2.6,.5,0x3a5a8a);R.k(-7,2.4,.5)}
  /* Farbtisch: Töpfe rot, schwarz, weiß, Pinsel, Mörser; Frau reibt Farbe an */
  {const t=tischL(g,5.8,-1.2,1,2.2,0x9a6a3a);[[0,-.75,0xc8302a],[0,-.25,0x2a2a2a],[0,.25,0xf2f0e8]].forEach(p=>{gefaess(t,p[0]-.1,1.01,p[1],.5,0x8a6a42);cyl(.12,.02,p[2],p[0]-.1,1.36,p[1],t)});
    [-.2,0,.2].forEach((x,i)=>{const b=box(.04,.04,.4,0x8a6a42,x+.1,1.04,.75,t);b.rotation.y=i*.3;box(.06,.06,.08,[0xc8302a,0x2a2a2a,0xf2f0e8][i],x+.1,1.05,.97,t)});
    cyl(.22,.18,0x8a8478,-.2,1.1,.6,t);cyl(.17,.02,0xc8302a,-.2,1.2,.6,t);R.kasten(5.8,-1.2,1.2,2.4)}
  {const m=wkR(R,4.6,-.6,Math.PI/2,5,{});inHand(m,0x8a8478,.3,.08);armSchwung(m,'ar',1.25,.12,3,0);m.al.rotation.x=-1.0}
  /* Stein auf Rollen zum Abtransport, Mann zieht am Seil */
  {[3.6,4.8,6].forEach(x=>{const r=cyl(.2,1.7,0x8a6a42,x,.2,-6.4,g);r.rotation.x=Math.PI/2});const s=box(3,.75,1.3,0x8e8c84,4.8,.78,-6.4,g,true);s.rotation.y=.05;sph(.7,0x8e8c84,6.3,.78,-6.4,g,.6,.5,.9);R.kasten(4.8,-6.4,3.4,1.7);
    const m=wkR(R,7.9,-4.9,hwBlick(7.9,-4.9,6.4,-6.2),0,{});m.al.rotation.x=-1.2;m.ar.rotation.x=-1.2;armSchwung(m,'ar',1.2,.12,1.6,0);hwSeil(g,[6.5,.9,-6.3],[7.55,1.5,-5.3])}
  /* Werkbank mit Meißeln und Klöpfeln, Schlitten mit Rohblock vorne */
  {const b=grp(-7.4,0,-1.6,g);b.rotation.y=1.2;box(2,.1,.6,0x9a6a3a,0,.6,0,b);[-.8,.8].forEach(x=>box(.12,.6,.5,HOLZD,x,.3,0,b));for(let i=0;i<4;i++)box(.05,.05,.35,0x8a929a,-.6+i*.25,.68,-.1,b);cyl(.1,.3,0x9a7a4a,.5,.75,.15,b).rotation.x=Math.PI/2;cyl(.1,.3,0x9a7a4a,.75,.75,.1,b).rotation.x=Math.PI/2;R.kasten(-7.4,-1.6,2.1,.7,1.2)}
  {const s=grp(-4.2,0,5.2,g);s.rotation.y=.5;[-.5,.5].forEach(z=>{box(2.6,.14,.14,0x8a6a42,0,.1,z,s);const k=box(.4,.14,.14,0x8a6a42,1.35,.22,z,s);k.rotation.z=.5});box(2,.1,1.1,0x9a7a4a,0,.22,0,s);box(1.6,.8,.9,0xa8a49a,0,.67,0,s);R.kasten(-4.2,5.2,2.8,1.4,.5)}
  /* Kinder schauen zu: eines zeigt auf den Stein, zwei sitzen auf der Bank */
  {const p=R.P(4,3.4);stammbank(p[0],p[1],-.6+R.ry)}
  [[3.45,3.0,9],[4.55,3.8,11]].forEach(q=>{const k=wkFig(q[0],q[1],hwBlick(q[0],q[1],.4,-4.6),wko(q[2],{bart:0,s:1,sitzt:1,y:.78}),g);armSchwung(k,'al',.7,.25,1.3,q[0])});
  {const k=wkR(R,2.8,.6,hwBlick(2.8,.6,.4,-4.6),4,{bart:0,s:1});bewegt(k.al,t=>{k.al.rotation.x=-2.2-Math.sin(t*2.5)*.3})}
  wkTier(R,p=>katzeM(p,0x8a8a8e),-2.2,2.6,.8,1.4,.3);
  hwRand(R,36,8.4,10,(x,z)=>z<-7.5)}
/* Seil zwischen zwei Punkten (gerade) */
function hwSeil(par,a,b,col){const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],L=Math.hypot(dx,dy,dz),s=box(.05,.05,L,col||0xc8a870,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,par);s.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),new THREE.Vector3(dx/L,dy/L,dz/L));return s}

/* ---------- Thingplatz am Hügel: Versammlung im Halbrund, Gesetzessprecherin auf dem Stein, Leute stimmen mit erhobenen Armen ab ---------- */
function ortThingplatz(){const R=rahmen('Thingplatz am Hügel'),g=R.g;
  R.sch(0,-1,15.4,0x9cb468,.065);R.sch(0,-6.5,3.4,0xc8bca0,.09);
  /* grüner Hügel hinter dem Platz, Schafe grasen darauf */
  const HX=0,HZ=-16.5,RX=13,RY=5.5,RZ=8;{const p=R.P(HX,HZ);huegel(p[0],p[1],RX,RY,RZ,0x6fa04a)}[[-6.5,5.8],[6.5,5.8],[-10.2,3.6],[10.2,3.6]].forEach(q=>R.k(HX+q[0],HZ,q[1]));
  for(let i=0;i<46;i++){const a=i*2.39,k=.2+((i*37)%75)/100,dx=Math.cos(a)*k*RX,dz=Math.sin(a)*k*RZ;if(HZ+dz>-8)continue;const y=hwHy(RX,RY,RZ,dx,dz);if(i%3)R.i('blm',HX+dx,y+.1,HZ+dz,.14,.1,.14,BLF[i%6]);else R.i('sph',HX+dx,y,HZ+dz,.7,.35,.6,0x5f9a3a,a)}
  [[-4,-13,.4],[5,-12.6,2.6]].forEach(q=>{const y=hwHy(RX,RY,RZ,q[0]-HX,q[1]-HZ),w=grp(q[0],y-.05,q[1],g);const s=wkSchafM(w);s.scale.setScalar(1.2);s.rotation.y=q[2];leben(s)});
  /* Sprecherstein mit der Gesetzessprecherin (Stab, Hand erklärt) */
  sph(1.6,0x9a948a,0,0,-6.5,g,1.4,.55,1.1).castShadow=true;sph(.6,0x8a8478,.2,.1,-4.9,g,1.2,.45,.9);R.k(0,-6.5,2);
  {const m=wkFig(0,-6.6,0,wko(3,{y:.82,hr:0xd8d0c0,hut:'kopftuch',hutf:0x3a5a8a}),g);inHand(m,0x8a6a42,1.6,.08);m.ar.rotation.x=-.25;armSchwung(m,'al',1.3,.55,1.1,0)}
  wkTier(R,p=>katzeM(p,0x2a2a2e),1.9,-5,.6,1.3,.3);
  /* Bänke aus Stämmen im Halbrund, Zuhörer sitzen und heben zur Abstimmung die Arme */
  const SX=0,SZ=-6.5,B=[[5.5,-1.2],[5.5,-.5],[5.5,.5],[5.5,1.2],[8.6,-1.3],[8.6,-.85],[8.6,-.38],[8.6,.38],[8.6,.85],[8.6,1.3]];let hn=0;
  B.forEach((q,bi)=>{const x=SX+q[0]*Math.sin(q[1]),z=SZ+q[0]*Math.cos(q[1]);const p=R.P(x,z);stammbank(p[0],p[1],q[1]+R.ry);
    [-.65,.65].forEach((o,si)=>{if((bi*2+si)%3===2)return;const fx=x+o*Math.cos(q[1]),fz=z-o*Math.sin(q[1]);const m=wkFig(fx,fz,hwBlick(fx,fz,SX,SZ),wko(hn+20,{sitzt:1,y:.72}),g);const ja=hn%4!==3;hn++;
      if(ja)bewegt(m.ar,t=>{const u=Math.min(1,Math.max(0,(Math.sin(t*.45)-.25)*3));m.ar.rotation.x=-(.4+u*2.6)});else m.ar.rotation.x=-.5;m.al.rotation.x=-.5})});
  /* zwei stehen am Rand und stimmen auch ab */
  [[-10.6,-.6,7],[10.8,-1.2,8]].forEach(q=>{const m=wkR(R,q[0],q[1],hwBlick(q[0],q[1],SX,SZ),q[2],{});bewegt(m.ar,t=>{const u=Math.min(1,Math.max(0,(Math.sin(t*.45)-.25)*3));m.ar.rotation.x=-(.3+u*2.7)})});
  /* Steinsetzung im Kreis mit Lücke zum Eingang */
  for(let s=-1;s<=1;s+=2)for(let i=0;i<7;i++){const a=s*(.42+i*.29),x=12.6*Math.sin(a),z=-1.5+12.6*Math.cos(a);if(z<-8.6)continue;const h=1.3+((i*7)%4)*.25;R.i('box',x,h/2,z,.8,h,.55,[0x9a948a,0x8a8478,0xa8a296][i%3],a);R.i('sph',x,h,z,.42,.2,.29,0x9a948a,a);R.k(x,z,.55)}
  /* Fahnen in Wikinger-Farben */
  [[-5.2,11.4,0xc8302a],[5.2,11.4,0x3a5a8a],[-6.5,-9.3,0xc89a30],[6.5,-9.3,0x5a7a3a]].forEach(q=>{const p=R.P(q[0],q[1]);fahne(p[0],p[1],q[2])});
  /* Bäume neben dem Hügel, Kinder spielen mit dem Hund */
  [[-14,-7,0,1.1],[14,-6,1,1]].forEach(q=>{const p=R.P(q[0],q[1]);baum(p[0],p[1],q[2],q[3]);kreis(p[0],p[1],.7)});
  {const k=wkR(R,-10.5,4.6,1.2,4,{bart:0,s:1});armSchwung(k,'ar',2.2,.5,3,0)}wkTier(R,hundM,-8.8,5.6,-.4,1.05,.5);{const k=wkR(R,-12,6.8,2.4,11,{bart:0,s:1,sitzt:1});armSchwung(k,'al',.6,.3,2,0)}
  /* hinten stehen Familien und hören zu */
  [[-5.6,6.6,16,{}],[-6.6,7.4,17,{bart:0,s:1}],[-4.6,7.6,18,{}],[5.8,6.8,19,{bart:1,bartf:0xf2f2f2,hr:0xd8d0c0}],[6.8,7.6,21,{}]].forEach(q=>{const m=wkR(R,q[0],q[1],hwBlick(q[0],q[1],SX,SZ),q[2],q[3]);m.al.rotation.x=-.3;if(q[2]===18)armSchwung(m,'ar',.3,.25,1,0)});
  korbS(g,-3.8,0,8.4,0xd8302a,.8);korbS(g,7.6,0,8.6,0x7aa84a,.8);
  /* Nachzügler kommen über den Platz */
  wkLaeufer(R,[[3.2,11],[-3.2,11],[-3.6,4.6],[3.6,4.6]],.8,0,wko(14,{}));wkLaeufer(R,[[-3.6,4.6],[3.6,4.6],[3.2,11],[-3.2,11]],.8,2,wko(15,{bart:0,s:1}));
  hwRand(R,52,14.4,16.4,(x,z)=>z<-8)}

/* ---------- Feuerzeichen-Hügel: Holzstoß als Signalfeuer oben, Wächterin mit Horn auf dem Ausguck, Weg hinauf, Holzbündel ---------- */
function ortFeuerzeichen(){const R=rahmen('Feuerzeichen-Hügel'),g=R.g;
  R.sch(-1,1,13.4,0xb8b07a,.07);
  const HX=2.5,HZ=-5.5,RX=8,RY=6.2,RZ=6.8,hy=(x,z)=>hwHy(RX,RY,RZ,x-HX,z-HZ);
  {const p=R.P(HX,HZ);huegel(p[0],p[1],RX,RY,RZ,0x72a44c)}[[-3,5],[3,5],[-5.5,2.5],[5.5,2.5]].forEach(q=>R.k(HX+q[0],HZ,q[1]));
  for(let i=0;i<50;i++){const a=i*2.39,k=.15+((i*37)%80)/100,dx=Math.cos(a)*k*RX,dz=Math.sin(a)*k*RZ,y=hwHy(RX,RY,RZ,dx,dz);if(i%3)R.i('blm',HX+dx,y+.08,HZ+dz,.13,.1,.13,BLF[i%6]);else R.i('sph',HX+dx,y-.05,HZ+dz,.6,.3,.5,0x5f9a3a,a)}
  /* Weg mit Stufen schraubt sich hinauf */
  const W=[];for(let i=0;i<=24;i++){const u=i/24,a=1.9-u*3.3,k=.98-u*.78;W.push([HX+Math.cos(a)*k*RX,HZ+Math.sin(a)*k*RZ])}
  W.forEach((p,i)=>{if(i===W.length-1)return;const q=W[i+1],y=hy(p[0],p[1]);const b=box(1.1,.14,.45,i%2?0x9a948a:0x8a8478,p[0],y+.02,p[1],g);b.rotation.y=Math.atan2(q[0]-p[0],q[1]-p[1])+Math.PI/2;R.i('sph',p[0]+.7,y+.05,p[1]+.1,.18,.1,.16,0x8a8478,i)});
  {const p=R.P(W[0][0]-1.1,W[0][1]+.6);steinmann(p[0],p[1],1)}
  /* oben: Holzstoß aus Stämmen, Glut im Feuerkorb, Fahne */
  {const y=hy(HX,HZ)-.15,s=grp(HX,y,HZ,g);for(let i=0;i<12;i++){const a=i/12*6.283,l=grp(Math.cos(a)*1.15,0,Math.sin(a)*1.15,s);l.rotation.y=-a;const c=cyl(.13,3,i%2?0x8a6a42:0x7a5a38,-.5,1.2,0,l);c.rotation.z=.4}
    sph(.9,0x8a7a48,0,.6,0,s,1,.7,1);cyl(.08,3.4,0x6a4a32,0,1.7,0,s);for(let i=0;i<6;i++){const a=i*1.05;hwBuendel(s,Math.cos(a)*1.9,0,Math.sin(a)*1.9,-a+Math.PI/2,1.3)}}
  {const x=HX+1.9,z=HZ+1.6,k=grp(x,hy(x,z)-.1,z,g);wkFeuerkorb(k,0,0,.6)}
  {const x=HX-1.4,z=HZ-1.8,f=grp(x,hy(x,z)-.1,z,g);cyl(.07,4,0x6a4a32,0,2,0,f);cone(.1,.3,WK_GOLD,0,4.1,0,f);const t=box(.06,1.1,1.2,0xc8302a,0,3.3,.6,f);bewegt(t,tt=>{t.rotation.y=Math.sin(tt*2)*.3})}
  /* Wächter oben schaut über das Land (Hand an der Stirn) */
  {const x=HX-1.6,z=HZ+1.5,m=wkFig(x,z,-.6,wko(0,{y:hy(x,z)-.05,bart:1}),g);m.al.rotation.x=-2.5;m.al.rotation.z=.4;bewegt(m.g,t=>{m.g.rotation.y=-.6+Math.sin(t*.3)*.5})}
  /* Ziegen klettern am Hügel */
  [[7.6,-3.4,1.8,0xe8e0d0],[6.6,-8.6,.4,0x8a6a48],[-2.6,-8,2.6,0xf2f0e8]].forEach(q=>{const w=grp(q[0],hy(q[0],q[1])-.05,q[1],g);const z=ziegeM(w,q[3]);z.scale.setScalar(1.2);z.rotation.y=q[2];leben(z)});
  /* Holzträger geht den Weg hinauf und herunter */
  {const w=grp(0,0,0,g),m=wkFig(0,0,0,wko(5,{}),w);const b=grp(0,1.9,-.45,m.g);hwBuendel(b,0,0,0,Math.PI/2,1.4);m.al.rotation.x=-2.6;m.ar.rotation.x=-2.6;
    bewegt(w,t=>{const u=(Math.sin(t*.09)+1)/2*(W.length-1.01),i=Math.floor(u),f=u-i,p=W[i],q=W[i+1],x=p[0]+(q[0]-p[0])*f,z=p[1]+(q[1]-p[1])*f,auf=Math.cos(t*.09)>0;w.position.set(x,hy(x,z),z);w.rotation.y=Math.atan2(q[0]-p[0],q[1]-p[1])+(auf?0:Math.PI);const s=Math.sin(t*3.4)*.5;m.bl.rotation.x=s;m.br.rotation.x=-s})}
  /* Ausguck aus Holz am Fuß des Hügels: Leiter, Plattform mit Geländer, Dach; Wächterin bläst ins Horn */
  {const t=grp(-7.8,0,-3.2,g);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>cyl(.14,7.5,HOLZD,p[0],3.75,p[1],t,true));[-1,1].forEach(s=>{const b=box(.1,2.9,.1,0x7a5230,s,1.9,0,t);b.rotation.x=.7;const c=box(.1,2.9,.1,0x7a5230,0,1.9,s,t);c.rotation.z=.7});
    plattform(t,2,3.6);cone(2,1.3,REET,0,7.95,0,t,true);
    const l=grp(0,0,2.3,t);l.rotation.x=-.22;[-.35,.35].forEach(x=>box(.08,3.9,.08,0x7a5230,x,1.95,0,l));for(let i=1;i<9;i++)box(.75,.06,.06,0x8a5a32,0,i*.44,0,l);
    const m=wkFig(-.3,-.2,-Math.PI/2,wko(1,{y:3.73,hut:'kopftuch',hutf:0x5a7a3a}),t);const h=grp(0,-.8,.1,m.ar);const ho=cone(.12,.8,0xe8dcc0,0,-.3,.25,h);ho.rotation.x=-1.2;cyl(.03,.3,0xd8b040,0,-.05,.1,h);
    bewegt(m.ar,tt=>{const u=Math.min(1,Math.max(0,(Math.sin(tt*.5)-.3)*4));m.ar.rotation.x=-(.5+u*2.3)});m.al.rotation.x=-.6;
    R.kasten(-7.8,-3.2,2.6,2.6);R.kasten(-7.8,-.8,1,.6);const p=R.P(-6.4,-3.2);sitz(p[0],4.85,p[1],1.5,2,1.4)}
  /* Holzbündel, Schleife mit Bündeln, Frau bindet Reisig, Kind trägt ein kleines Bündel */
  [[5.8,3.2,.3],[6.6,4.1,.1],[6.1,3.65,.2,1]].forEach(q=>hwBuendel(g,q[0],q[3]?.36:0,q[1],q[2]));R.kasten(6.2,3.6,2,1.4,.2);
  {const s=grp(9.2,0,1.8,g);s.rotation.y=-.7;[-.45,.45].forEach(z=>{const k=box(2.6,.12,.12,0x8a6a42,0,.12,z,s);});box(2.2,.06,1,0x9a7a4a,0,.22,0,s);hwBuendel(s,0,.25,0,0);hwBuendel(s,.1,.55,0,0);R.kasten(9.2,1.8,2.8,1.2,-.7)}
  {const m=wkR(R,4.4,4.6,2.2,7,{sitzt:1});armSchwung(m,'ar',1,.35,2.6,0);armSchwung(m,'al',1,.35,2.6,1.4);hwBuendel(g,3.6,0,3.9,.6,1.2)}
  wkLaeufer(R,[[-3.4,8],[4,10],[6.6,7.4],[1.8,6.8]],.9,1,wko(9,{bart:0,s:1}));
  /* Wächterhütte mit Grassodendach, Wasserfass, Kind übt mit dem Horn */
  {const h=grp(9.6,0,6,g);h.rotation.y=-.9;cyl(1.6,1.9,0xa8885a,0,.95,0,h,true);for(let i=0;i<10;i++)box(.06,1.9,.06,0x7a5a38,Math.cos(i*.63)*1.62,.95,Math.sin(i*.63)*1.62,h);cone(2.1,1.7,0x5a8a3a,0,2.7,0,h,true);box(.9,1.5,.1,0x2a1d14,0,.75,1.58,h);R.k(9.6,6,1.75);wkFass(g,7.6,4.6,.8);R.k(7.6,4.6,.45);korbS(g,8.1,0,3.7,0xd8c090,.8)}
  {const k=wkR(R,6.9,9.6,-2.6,13,{bart:0,s:1});const h=grp(0,-.8,.1,k.ar);const ho=cone(.08,.5,0xe8dcc0,0,-.2,.18,h);ho.rotation.x=-1.2;bewegt(k.ar,t=>{k.ar.rotation.x=-(1.2+Math.max(0,Math.sin(t*.8))*1.4)})}
  {const p=R.P(-4.2,3.8);stammbank(p[0],p[1],.3+R.ry)}{const m=wkR(R,-4.8,3.9,.3,2,{sitzt:1,y:.72});armSchwung(m,'ar',1.3,.3,1,0)}
  wkTier(R,hundM,-1.6,6.2,-1.2,1.05,.5);
  hwRand(R,44,11,13.4,(x,z)=>(x<-6&&z>3))}

function etappeHandwerk(){ortSchmiede();ortHolzschnitzerei();ortKohlenmeiler();ortRunenwerkstatt();ortThingplatz();ortFeuerzeichen()}
/* ---------- Teil markt.js ---------- */
/* ==================== Gebiet Handelsplatz (7 Orte, Kürzel mk) ==================== */
/* Lokale Koordinaten je Ort: +z zeigt zum Stichweg (Eingang). Der Streifen |x|<2.5 vom Eingang bis etwa zur Mitte bleibt frei. */
const MK_BERN=[0xe8a030,0xd88a20,0xf2b84a,0xc87018],MK_GLAS=[0x2a6ad8,0x2ab0c8,0xf2c830,0x3aa04a,0xd8402a,0xf6f6f0,0x8a3ab8,0x1e1e24],MK_TON=0xb8a07e,MK_TONB=0xa8643a,MK_GEWEIH=0xd8c8a0,MK_SILBER=0xd0d4d8,MK_BRONZE=0xc8902a;
/* Punkt (sx,sz) einer gedrehten Teilgruppe (bei lx,lz mit Drehung ry) in Ort-Koordinaten */
function mkP(lx,lz,ry,sx,sz){const c=Math.cos(ry),s=Math.sin(ry);return[lx+sx*c+sz*s,lz-sx*s+sz*c]}
/* Blumen, Gras und Steine am Rand eines Orts (instanziert) */
function mkRand(R,n,r0,r1,ohne){for(let i=0;i<n;i++){const a=i/n*6.283+i*.41,q=r0+(r1-r0)*((i*7)%10)/10,x=Math.cos(a)*q,z=Math.sin(a)*q;if(ohne&&ohne(x,z))continue;if(Math.abs(x)<3&&z>0)continue;const p=R.P(x,z);if(imSee(p[0],p[1],.6)||wegAbstand(p[0],p[1])<.6)continue;
  if(i%4===0){R.i('blm',x,.38,z,.13,.1,.13,BLF[i%6]);R.i('cyl',x,.19,z,.03,.38,.03,0x3f9a46)}else if(i%4===1)R.i('con',x,.3,z,.09,.6,.09,0x4aa040);else if(i%4===2)R.i('sph',x,.28,z,.5,.42,.5,[0x3f8a3a,0x4f9a44,0x5aa84a][i%3]);else R.i('sph',x,.14,z,.28,.18,.24,0x9aa0a6,i)}}
/* Dreieck (Giebelfeld), Spitze oben, in der x-y-Ebene */
function mkDreieck(par,w,h,col,x,y,z){const s=new THREE.Shape();s.moveTo(-w/2,0);s.lineTo(w/2,0);s.lineTo(0,h);s.lineTo(-w/2,0);const m=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:.18,bevelEnabled:false}),mat(col));m.position.set(x,y,z-.09);m.castShadow=true;par.add(m);return m}
/* Seil zwischen zwei Punkten (lokal in par) */
function mkSeil(par,a,b,col,d){const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],L=Math.hypot(dx,dy,dz),s=box(d||.04,d||.04,L,col||0xc8a870,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,par);s.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),new THREE.Vector3(dx/L,dy/L,dz/L));return s}
/* Werkstatt-Halle: Rückwand und Seitenwände aus Flechtwerk mit Lehm, vorne offen, Giebel nach vorn (+z), Dach aus Reet oder Grassoden, gekreuzte Giebelbretter */
function mkHalle(R,lx,lz,w,d,ry,o){o=o||{};const y0=o.h||3.4,a=o.a||.6,hh=w/2*Math.tan(a),wand=o.wand||LEHM,dach=o.dach||REET,g=grp(lx,0,lz,R.g);g.rotation.y=ry;
  box(w,y0,.25,wand,0,y0/2,-d/2,g,true);mkDreieck(g,w,hh,wand,0,y0,-d/2);
  [-1,1].forEach(s=>{if(o.offen!==s){box(.25,y0,d,wand,s*w/2,y0/2,0,g,true);box(.27,.22,d,0xa8402a,s*w/2,y0*.55,0,g)}});
  [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>box(.32,y0,.32,HOLZD,p[0]*w/2,y0/2,p[1]*d/2,g,true));for(let i=1;i<4;i++)box(.18,y0,.28,HOLZD,-w/2+i*w/4,y0/2,-d/2,g);
  mkDreieck(g,w,hh,dk(wand,.9),0,y0,d/2);box(w+.5,.28,.34,HOLZD,0,y0,d/2+.04,g);box(w*.5,.14,.36,0x3a5a8a,0,y0+hh*.35,d/2+.04,g);
  const L=w/2/Math.cos(a)+.5;[-1,1].forEach(s=>{const r=box(L,.32,d+.9,dach,s*(w/4+.1),y0+hh/2+.18,0,g,true);r.rotation.z=-s*a});box(.5,.36,d+.9,dk(dach,.82),0,y0+hh+.32,0,g);
  [-1,1].forEach(s=>{const b=box(.22,1.6,.18,0x8a5a2a,s*.35,y0+hh+.55,d/2+.48,g);b.rotation.z=s*.6;sph(.17,0xc8302a,s*.78,y0+hh+1.15,d/2+.48,g)});
  const P=(sx,sz)=>mkP(lx,lz,ry,sx,sz),lin=(u,v)=>{const p=P(u[0],u[1]),q=P(v[0],v[1]);R.linie(p[0],p[1],q[0],q[1],.3)};
  lin([-w/2,-d/2],[w/2,-d/2]);[-1,1].forEach(s=>{if(o.offen!==s)lin([s*w/2,-d/2],[s*w/2,d/2]);else{const p=P(s*w/2,-d/2);R.k(p[0],p[1],.3)}const p=P(s*w/2,d/2);R.k(p[0],p[1],.3)});
  return g}
/* Pultdach auf vier Pfosten (offener Unterstand), vorne niedriger */
function mkPult(R,lx,lz,w,d,ry,col,h,ng){h=h||3.7;ng=ng==null?.15:ng;const g=grp(lx,0,lz,R.g);g.rotation.y=ry;[[-1,-1,.5],[1,-1,.5],[-1,1,0],[1,1,0]].forEach(p=>{cyl(.13,h+p[2],HOLZD,p[0]*(w/2-.15),(h+p[2])/2,p[1]*(d/2-.15),g,true);const q=mkP(lx,lz,ry,p[0]*(w/2-.15),p[1]*(d/2-.15));R.k(q[0],q[1],.22)});
  const dg=grp(0,h+.36,0,g);dg.rotation.x=ng;box(w+.5,.26,d+.7,col||REET,0,0,0,dg,true);box(w+.6,.2,.24,HOLZD,0,-.06,(d+.7)/2,dg);box(w+.6,.2,.24,HOLZD,0,-.06,-(d+.7)/2,dg);return g}

/* ---------- Marktstand: vier Pfosten, gestreiftes Stoffdach mit Zacken, Theke, Regal hinten, Händlerin oder Händler, Ware ---------- */
function mkStand(R,lx,lz,ry,f1,f2,ware,fi,fo){const w=3.8,d=2.6,g=grp(lx,0,lz,R.g);g.rotation.y=ry;
  [[-1,-1,4.2],[1,-1,4.2],[-1,1,3.8],[1,1,3.8]].forEach(p=>cyl(.1,p[2],0x6a4a32,p[0]*(w/2-.1),p[2]/2,p[1]*(d/2-.1),g,true));
  const da=grp(0,4.02,0,g);da.rotation.x=.16;for(let i=0;i<4;i++)box(w/4+.02,.06,d+.6,i%2?f2:f1,-w/2+w/8+i*w/4,0,0,da);for(let i=0;i<6;i++){const z=cone(.2,.38,i%2?f1:f2,-w/2+.32+i*(w-.64)/5,-.2,(d+.6)/2,da);z.rotation.x=Math.PI}
  box(w-.2,1.1,.12,0x8a5a32,0,.55,1.1,g,true);box(w,.1,.7,0xa8743f,0,1.15,.85,g);[-1,1].forEach(s=>box(.12,1.1,.6,0x7a4a28,s*(w/2-.2),.55,.85,g));
  box(w-.4,.08,.45,0x8a5a32,0,1.5,-1.0,g);box(w-.4,.08,.45,0x8a5a32,0,2.3,-1.0,g);
  const m=wkFig(.2,-.25,0,wko(fi,fo||{}),g);m.al.rotation.x=-.9;m.ar.rotation.x=-.6;
  const S={lx,lz,ry,g,m};const I=(k,sx,y,sz,a,b,c,col,rr)=>{const p=mkP(lx,lz,ry,sx,sz);R.i(k,p[0],y,p[1],a,b,c,col,ry+(rr||0))};S.I=I;
  if(ware==='stoff'){for(let k=0;k<4;k++)for(let j=0;j<3;j++)I('box',-1.3+k*.85,1.26+j*.12,.85,.62,.12,.48,WK_STOFF[(k*3+j)%8]);
    cyl(.03,w-.5,0x6a4a32,0,3.2,-1.15,g).rotation.z=Math.PI/2;for(let k=0;k<4;k++){const b=box(.75,1.7,.04,[0xc8302a,0x3a5a8a,0xc89a30,0x5a7a3a][k],-1.2+k*.8,2.33,-1.15,g);if(k===1){b.userData.keep=1;bewegt(b,t=>{b.rotation.x=Math.sin(t*1.7+lx)*.12})}}
    for(let k=0;k<3;k++){const c=cyl(.16,.9,WK_STOFF[k+3],-1+k*1,1.68,-1,g);c.rotation.z=Math.PI/2}}
  else if(ware==='fell'){[[-1.1,0x8a6a48],[0,0xe8e0d0],[1.1,0xc8702a]].forEach(q=>{box(.95,.08,.8,q[1],q[0],1.22,.85,g);box(.95,.7,.06,q[1],q[0],.88,1.24,g)});
    cyl(.03,w-.5,0x6a4a32,0,3.25,-1.15,g).rotation.z=Math.PI/2;FELL.slice(0,4).forEach((c,k)=>box(.8,1.5+(k%2)*.3,.05,c,-1.2+k*.8,2.4-(k%2)*.15,-1.15,g));for(let k=0;k<3;k++)I('box',-1+k*1,1.62+k*.0,-1,.8,.16,.4,FELL[k+1])}
  else if(ware==='topf'){[[-1.3,0x9a6a42,.9],[-.5,0x7a7a74,.8],[.4,0xa8643a,1],[1.3,0x6e6e6a,.8]].forEach(q=>gefaess(g,q[0],1.2,.85,q[2],q[1]));
    for(let k=0;k<5;k++){I('cyl',-1.4+k*.7,1.66,-1,.28,.22,.28,k%2?0x7a7a74:0x8a8a84);I('sph',-1.4+k*.7,2.5,-1,.24,.2,.24,k%2?0x9a6a42:0xa8643a);I('cyl',-1.4+k*.7,2.62,-1,.14,.12,.14,0x6a4a32)}}
  else if(ware==='fisch'){for(let k=0;k<5;k++)wkFisch(g,-1.4+k*.7,1.28,.8,1,(k%2)*.3,k===2?0xd8a050:0xb0b8c0);
    cyl(.03,w-.5,0x6a4a32,0,3.0,-1.15,g).rotation.z=Math.PI/2;for(let k=0;k<7;k++)I('sph',-1.4+k*.47,2.5,-1.15,.14,.5,.1,0xc89a50)}
  else if(ware==='brot'){for(let k=0;k<7;k++)I('sph',-1.5+k*.5,1.3,.75+(k%2)*.2,.26,.16,.26,k%3?0xb87a3a:0xa8642a);for(let k=0;k<4;k++)I('cyl',-1.2+k*.8,1.6,-1,.32,.06,.32,0xc8904a);for(let k=0;k<4;k++)I('cyl',-1.2+k*.8,1.66,-1,.3,.06,.3,0xb8803a);
    for(let k=0;k<5;k++)I('sph',-1.4+k*.7,2.48,-1,.25,.17,.25,0xb07032)}
  else if(ware==='honig'){for(let k=0;k<4;k++){gefaess(g,-1.35+k*.9,1.2,.85,.7,0xd8b060);cyl(.17,.04,0xf2d060,-1.35+k*.9,1.69,.85,g)}
    for(let k=0;k<3;k++){const w2=box(.5,.32,.08,0xe8b030,-1.2+k*1.2,1.8,-1,g);w2.rotation.y=.2}for(let k=0;k<8;k++)I('cyl',-1.5+k*.42,2.55,-1,.05,.42,.05,0xf2e6b8);I('box',0,1.62,-1,1.6,.18,.3,0xd8a030)}
  else if(ware==='walross'){for(let k=0;k<6;k++){I('cyl',-1.4+k*.55,1.32,.75,.09,.22,.09,0xf2ead8);I('sph',-1.4+k*.55,1.5,.75,.1,.1,.1,0xf2ead8);I('con',-1.4+k*.55,1.66,.75,.06,.14,.06,0xe8dcc0)}
    [[-.8,-.3],[.8,.3]].forEach(q=>{const c=cone(.12,1.4,0xf2ead8,q[0],1.32,1.0,g);c.rotation.z=Math.PI/2+q[1]*.3;c.rotation.y=q[1]});
    for(let k=0;k<4;k++)I('box',-1.2+k*.8,1.64,-1,.4,.18,.3,[0x8a8a84,0xf2ead8,0x7a7a74,0xe8dcc0][k]);for(let k=0;k<5;k++)I('sph',-1.4+k*.7,2.46,-1,.14,.18,.14,0xf2ead8)}
  else if(ware==='gewuerz'){[[-1.25,0xc8302a],[-.4,0xe8b020],[.45,0x7a4a2a],[1.3,0x3a8a3a]].forEach(q=>{wkSack(g,q[0],.85,0xd8c090,.7).position.y=1.2;sph(.26,q[1],q[0],1.85,.85,g,1,.45,1)});
    [[0xd02a8a,-1.1],[0x2aa0a8,-.1],[0xe8c030,.9]].forEach(q=>{const c=cyl(.2,1.1,q[0],q[1],1.72,-1,g);c.rotation.z=Math.PI/2});for(let k=0;k<4;k++)I('cyl',-1.3+k*.85,2.5,-1,.12,.3,.12,[0x3aa06a,0x2a6ad8,0x3aa06a,0xd8402a][k]);
    {const st=box(.06,2,.06,0x6a4a32,1.75,3.3,.6,g);const fa=box(.04,.7,1,0x8a2ad0,1.75,3.8,1.1,g);fa.userData.keep=1;bewegt(fa,t=>{fa.rotation.y=Math.sin(t*2.2)*.3})}}
  else if(ware==='leder'){for(let k=0;k<4;k++){I('box',-1.3+k*.85,1.28,.7,.22,.18,.48,0x6a4a2a);I('box',-1.05+k*.85,1.28,.7,.22,.18,.48,0x6a4a2a)}for(let k=0;k<3;k++)I('box',-1+k*1,1.25,1.05,.7,.06,.12,0x8a5a32);
    cyl(.03,w-.5,0x6a4a32,0,3.15,-1.15,g).rotation.z=Math.PI/2;for(let k=0;k<6;k++)box(.08,1.3,.03,[0x6a4a2a,0x8a5a32,0xa07850][k%3],-1.4+k*.55,2.45,-1.15,g);for(let k=0;k<3;k++)I('sph',-1+k*1,1.68,-1,.3,.3,.18,0xa07850)}
  R.kasten(lx,lz,w+.2,d+.2,ry);return S}

/* ---------- Marktplatz mit Ständen: das Herz des Dorfes, Stände im Kreis um den Schnitzpfahl, Kundschaft, Kinder, Lastesel, Hühner ---------- */
function ortMarktplatz(){const R=rahmen('Marktplatz mit Ständen'),g=R.g,C=[0,-1.5];
  R.sch(0,-1,16.4,0xcdb88c,.04);
  /* Pflastersteine und Stroh auf dem gestampften Lehm */
  for(let i=0;i<150;i++){const a=i*2.39,q=1.6+Math.sqrt(i/150)*13.5,x=C[0]+Math.cos(a)*q,z=C[1]+Math.sin(a)*q;if(Math.abs(x)<1.6&&z>8)continue;const p=R.P(x,z);if(wegAbstand(p[0],p[1])<.4)continue;
    if(i%3)R.i('cyl',x,.05,z,.42+(i%4)*.1,.06,.34+(i%3)*.08,[0xa89c88,0xb8ac96,0x98907e,0xc0b49c][i%4],a);else R.i('box',x,.05,z,.5,.03,.06,0xe8c870,a)}
  /* Schnitzpfahl in der Mitte mit Steinkreis und Wimpelleinen zu den Ständen */
  wkPfosten(g,C[0],C[1],4.8,.4,0x8a5a2a);for(let i=0;i<12;i++){const a=i/12*6.283;R.i('sph',C[0]+Math.cos(a)*1.25,.2,C[1]+Math.sin(a)*1.25,.34,.26,.3,[0x9a948a,0x8a8478,0xa8a296][i%3])}R.k(C[0],C[1],1.4);
  for(let i=0;i<7;i++){const a=i/7*6.283;R.i('blm',C[0]+Math.cos(a)*.9,.3,C[1]+Math.sin(a)*.9,.14,.1,.14,BLF[i%6])}
  /* Stände (Lage, Dachfarben, Ware, Kleidung) */
  const ST=[[-12.2,-1.8,0xc8302a,0xf2ead8,'stoff',3,{hut:'kopftuch',hutf:0xf2f0e6}],[-9.4,-9.6,0x3a5a8a,0xf2ead8,'fell',0,{bart:1}],[-2.4,-13.2,0xc89a30,0x8a5a2a,'topf',5,{}],[4.8,-12.2,0x3a5a8a,0xe8e0cc,'fisch',1,{schuerze:1}],
    [10.8,-6.6,0xa8603a,0xf2ead8,'brot',7,{schuerze:1}],[12.4,1.6,0xc89a30,0xf2ead8,'honig',2,{}],[-12,6.2,0x5a7a3a,0xf2ead8,'walross',8,{bart:1,bartf:0xf2f2f2,hr:0xd8d0c0}],[8.6,9.2,0x8a2ad0,0xe8c030,'gewuerz',6,{hut:'kopftuch',hutf:0xf2f0e6,haut:SZ_HAUT[4],bart:1,bartf:0x2a1d14,j:0x2a6a8a}],[-7.2,11.6,0x6a8aa8,0xf2ead8,'leder',9,{haut:SZ_HAUT[2]}]];
  const S=ST.map(q=>mkStand(R,q[0],q[1],Math.atan2(C[0]-q[0],C[1]-q[1]),q[2],q[3],q[4],q[5],q[6]));
  /* Händler bewegen die Arme: Tuch zeigen, Fisch reichen, Brot verkaufen */
  armSchwung(S[0].m,'ar',1.3,.35,1.8,0);armSchwung(S[3].m,'ar',1.1,.4,2.4,1);armSchwung(S[4].m,'al',1,.45,2,2);armSchwung(S[7].m,'ar',1.6,.5,1.4,.5);
  /* Wimpelleinen vom Pfahl zu den Ständen */
  S.forEach((s,k)=>{if(k%2)return;const a=[C[0],4.6,C[1]],e=mkP(s.lx,s.lz,s.ry,0,1.3),b=[e[0],3.9,e[1]],n=9;const P2=[];for(let i=0;i<=3;i++){const t=i/3;P2.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t-Math.sin(t*Math.PI)*.5,a[2]+(b[2]-a[2])*t])}
    for(let i=0;i<3;i++)mkSeil(g,P2[i],P2[i+1],0xe8dcc0,.03);const ry=Math.atan2(-(b[2]-a[2]),b[0]-a[0]);for(let i=1;i<n;i++){const t=i/n,y=a[1]+(b[1]-a[1])*t-Math.sin(t*Math.PI)*.5;R.i('box',a[0]+(b[0]-a[0])*t,y-.22,a[2]+(b[2]-a[2])*t,.26,.4,.03,[0xc8302a,0xe8c030,0x3a5a8a,0x5a7a3a][(i+k)%4],ry)}});
  /* Kundschaft vor den Ständen */
  const kd=(k,dist,i,o,rr)=>{const s=S[k],p=mkP(s.lx,s.lz,s.ry,(rr||0),2.3+(dist||0));return wkR(R,p[0],p[1],s.ry+Math.PI,i,o||{})};
  const k1=kd(0,0,1,{korb:1});k1.al.rotation.x=-1.1;
  const k2=kd(2,0,4,{});k2.ar.rotation.x=-1.4;bewegt(k2.ar,t=>{k2.ar.rotation.x=-1.4-Math.sin(t*1.3)*.25});
  const k3=kd(4,0,3,{korb:1},-.6);const k3k=kd(4,.3,9,{s:1},.6);k3k.ar.rotation.x=-2.2;
  const k4=kd(7,0,10,{});k4.ar.rotation.x=-1.2;const k5=kd(7,.1,11,{haut:SZ_HAUT[2]},1.1);k5.al.rotation.x=-1;
  const k6=kd(5,0,12,{bart:1});k6.al.rotation.x=-1.2;
  /* Leute gehen über den Platz */
  const ring=[];for(let i=0;i<10;i++){const a=i/10*6.283;ring.push([C[0]+Math.cos(a)*6.2,C[1]+Math.sin(a)*5.4])}
  wkLaeufer(R,ring,.9,0,wko(13,{korb:1}));wkLaeufer(R,ring,.9,18,wko(14,{}));wkLaeufer(R,ring.slice().reverse(),.8,7,wko(15,{haut:SZ_HAUT[3]}));
  /* Kinder spielen Fangen neben dem Pfahl */
  const kr=[];for(let i=0;i<8;i++){const a=i/8*6.283;kr.push([5.6+Math.cos(a)*1.8,4.5+Math.sin(a)*1.5])}
  const c1=wkLaeufer(R,kr,1.9,0,wko(4,{s:1}));c1.ar.rotation.x=-1.4;const c2=wkLaeufer(R,kr,1.9,4.2,wko(9,{s:1}));c2.al.rotation.x=-2.4;
  /* Lastesel mit Packtaschen, Händler hält ihn am Strick */
  {const e=wkTier(R,eselM,-5.8,8.4,.15,1.25,0);const p=grp(0,0,0,e);[-1,1].forEach(s=>{sph(.32,s>0?0x8a6a48:0xa8845a,0,1.05,s*.48,p,1.2,1,.6)});box(.9,.12,1,0xc8302a,0,1.32,0,p);wkFass(p,0,0,.5).position.set(.1,1.36,0);
    R.kasten(-5.8,8.4,2.6,1.2,.15);const h=wkR(R,-3.6,9.4,-1.8,6,{hut:'hut',hutf:0x6a4a2a,haut:SZ_HAUT[4]});h.ar.rotation.x=-.8;mkSeil(g,[-4.2,1.9,9.3],[-4.7,1.6,8.6],0xc8a870,.04)}
  /* Hühner picken Krümel bei den Ständen, Frida sitzt auf einer Kiste beim Fischstand */
  wkTier(R,henneM,8.2,-2.4,.6,1.3,.3);wkTier(R,henneM,7.2,-4.6,2.4,1.3,.3);wkTier(R,hahnM,-7.6,-3.2,-.8,1.4,.3);
  {const p=mkP(4.8,-12.2,Math.atan2(-4.8,10.7),2.5,.7);wkKiste(g,p[0],p[1],1,.6);R.k(p[0],p[1],.7);const f=katzeM(g,0xe0a050);f.position.set(p[0],.82,p[1]);f.rotation.y=-.9;f.scale.setScalar(1.4);leben(f)}
  /* Vorräte zwischen den Ständen: Fässer, Kisten, Säcke, Körbe */
  [[-12.8,-6.2],[-5.6,-13.6],[1.4,-14.6],[8.8,-10.6],[13,-2.6],[11.8,5.8],[-13.4,2.4],[-10.4,9.4],[3.2,12.6]].forEach((q,i)=>{const p=R.P(q[0],q[1]);if(wegAbstand(p[0],p[1])<1.2)return;
    if(i%3===0){wkFass(g,q[0],q[1],.9);wkFass(g,q[0]+.8,q[1]+.5,.8);R.kasten(q[0]+.4,q[1]+.25,1.8,1.4)}else if(i%3===1){wkKiste(g,q[0],q[1],1.1,i*.7);wkSack(g,q[0]+.9,q[1]+.4,0xd8c090,.8);R.kasten(q[0]+.4,q[1]+.2,2,1.3,i*.7)}
    else{korbS(g,q[0],0,q[1],[0xd8302a,0x7a9a3a,0xe8c030][i%3],.8);korbS(g,q[0]+.7,0,q[1]-.4,0xb0b8c0,.7);wkSack(g,q[0]-.6,q[1]+.5,0xc8b078,.7);R.kasten(q[0],q[1],2,1.4)}});
  /* alter Mann auf der Bank schaut zu */
  {const p=R.P(-3.4,4.6);stammbank(p[0],p[1],R.ry+.2);wkR(R,-3.4,4.95,.2+Math.PI*0,8,{sitzt:1,y:.62,bart:1,bartf:0xf2f2f2,hr:0xd8d0c0}).g.position.y=-.33}
  /* Spatzen und Tauben auf den Dächern */
  {const p=R.P(-12.2,-1.8);sitz(p[0],4.25,p[1],1.2,0,1.2)}{const p=R.P(12.4,1.6);sitz(p[0],4.25,p[1],-1.4,0,1.2)}
  mkRand(R,50,14.6,16.6,(x,z)=>(x-z)>20||(x+z)>19||(z-x)>24)}

/* ---------- Silberwaage der Händlerin: Klappwaage mit Gewichten, Hacksilber, Münzen, Armringe, Kundin mit Ware zum Tauschen ---------- */
function ortSilberwaage(){const R=rahmen('Silberwaage der Händlerin'),g=R.g;
  R.sch(0,-.5,7.8,0xcdbb8e,.06);for(let i=0;i<40;i++){const a=i*2.39,q=1+Math.sqrt(i/40)*6;R.i('cyl',Math.cos(a)*q,.06,-.5+Math.sin(a)*q,.46,.06,.38,[0xa89c88,0xb8ac96,0x98907e][i%3],a)}
  /* Stand mit Stoffdach */
  mkPult(R,0,-3.4,6.4,3.6,0,0x3a5a8a,4,-.14);for(let i=0;i<7;i++){const z=cone(.22,.4,i%2?0xf2ead8:0x3a5a8a,-3+i,4.42,-1.1,g);z.rotation.x=Math.PI}
  /* Tisch mit Tuch */
  const T=tischL(g,0,-2.2,3.6,1.3,0x9a6a3a);box(3.7,.04,1.36,0x7a2a3a,0,1.03,0,T);box(3.7,.5,.04,0x7a2a3a,0,.8,.68,T);R.kasten(0,-2.2,3.8,1.4);
  /* Klappwaage auf einem kleinen Ständer: Balken neigt sich, Schalen bleiben waagerecht */
  {const st=grp(-.3,1.05,-2.3,g);box(.5,.06,.3,0x6a4a32,0,.03,0,st);cyl(.04,1.2,0x6a4a32,0,.63,0,st);const bal=grp(0,1.22,0,st);bal.userData.keep=1;box(1.2,.05,.05,MK_BRONZE,0,0,0,bal);cone(.05,.18,MK_BRONZE,0,.1,0,bal);
    const sch=[-1,1].map(s=>{const h=grp(s*.58,0,0,bal);[0,2.09,4.19].forEach(a=>mkSeil(h,[0,0,0],[Math.cos(a)*.18,-.62,Math.sin(a)*.18],0x8a7a5a,.015));cyl(.22,.04,MK_BRONZE,0,-.64,0,h);return h});
    sph(.06,MK_SILBER,-.58,-.58,0,bal);sph(.05,0x8a8a84,.58,-.58,.05,bal);
    bewegt(bal,t=>{const a=Math.sin(t*.9)*.14;bal.rotation.z=a;sch.forEach(h=>h.rotation.z=-a)})}
  /* Gewichte, Hacksilber, Münzen, Armringe auf dem Tisch */
  {const tt=(x,z)=>R.P(x,z);[[.6,-2.5],[.8,-2.4],[.95,-2.55],[.7,-2.25]].forEach((q,i)=>{cyl(.07+i*.015,.1+i*.02,0x6a6a68,q[0],1.12+i*.01,q[1],g)});
    for(let i=0;i<9;i++)box(.12,.04,.06,MK_SILBER,-1.2+(i%3)*.12,1.1+Math.floor(i/3)*.04,-2.0+(i%2)*.1,g).rotation.y=i;
    for(let i=0;i<6;i++)cyl(.07,.02+i*.02,i<3?MK_SILBER:WK_GOLD,1.3+(i%3)*.18,1.08+(i%3?0:.02),-2.0-(i>2?.2:0),g);
    [[1.4,-2.5,0],[1.1,-2.0,.5],[-1.4,-2.6,1]].forEach(q=>{const r=new THREE.Mesh(new THREE.TorusGeometry(.13,.025,5,12),mat(q[2]>.7?WK_GOLD:MK_SILBER));r.rotation.x=Math.PI/2;r.position.set(q[0],1.09,q[1]);g.add(r)})}
  /* Händlerin hinter dem Tisch hält die Waage, Gehilfe zählt in die Truhe */
  const h=wkR(R,-.3,-3.4,0,5,{hut:'kopftuch',hutf:0x3a5a8a});h.ar.rotation.x=-1.25;armSchwung(h,'al',1.1,.15,1.2,0);
  {const tr=grp(2.6,0,-3.6,g);tr.rotation.y=-.3;box(1.4,.7,.8,0x7a4a28,0,.35,0,tr,true);[-1,1].forEach(s=>box(.08,.72,.84,0x3a3a3e,s*.5,.36,0,tr));const de=grp(0,.7,-.4,tr);const dd=box(1.44,.1,.84,0x6a3a20,0,0,.42,de);de.rotation.x=-1.1;
    for(let i=0;i<8;i++)sph(.09,i%3?MK_SILBER:WK_GOLD,-.45+i*.13,.68,-.1+(i%2)*.16,tr,1,.5,1);R.kasten(2.6,-3.6,1.5,1,-.3)}
  const ge=wkR(R,3.6,-2.2,-1.9,4,{s:1});armSchwung(ge,'ar',1,.4,3,0);
  /* Kundin mit Fellbündel zum Tauschen, Mann mit Sack, Kind schaut */
  const ku=wkR(R,.4,-.4,Math.PI,3,{});ku.ar.rotation.x=-1.3;ku.al.rotation.x=-1.3;{const b=grp(0,-.65,.15,ku.ar);box(.7,.25,.4,FELL[0],-.47,0,0,b);box(.7,.22,.4,FELL[3],-.47,.22,0,b)}
  const ma=wkR(R,-2.2,.4,2.6,10,{bart:1});ma.al.rotation.x=-.4;wkSack(g,-2.9,1.2,0xc8b078,.8);R.k(-2.9,1.2,.4);
  const ki=wkR(R,1.9,.6,-2.6,9,{s:1});armSchwung(ki,'ar',1.6,.3,2.5,0);
  /* Körbe und Fässer mit Tauschware, Hund */
  [[-4.6,-1.2,0xd8302a],[-4,-.2,0xe8c030],[4.4,.2,0xb0b8c0]].forEach(q=>{korbS(g,q[0],0,q[1],q[2],.8);R.k(q[0],q[1],.4)});wkFass(g,-4.8,-3.4,.9);R.k(-4.8,-3.4,.5);wkFass(g,-4.2,-4.3,.8);R.k(-4.2,-4.3,.45);
  wkTier(R,hundM,3.4,1.6,2.2,1,.45);
  fahne(...R.P(4.4,-1.6),0xc8302a);
  /* Bauer wartet mit einer Ziege zum Tauschen, Frau mit Eierkorb, Bank, Kisten mit Tauschware */
  {const b=wkR(R,-4.6,2.6,2.4,2,{hut:'hut',hutf:0x6a4a2a});b.ar.rotation.x=-.7;wkTier(R,p=>ziegeM(p),-3.2,3.6,.4,1.1,.6);mkSeil(g,[-4.25,1.8,2.85],[-3,1.1,3.7],0xc8a870,.03)}
  {const f=wkR(R,4.6,3,-2.2,13,{korb:1});f.al.rotation.x=-.9;korbS(g,5.4,0,2.2,0xf6f0e0,.7);R.k(5.4,2.2,.4)}
  {const p=R.P(-5.6,-1.6);stammbank(p[0],p[1],R.ry+1.4)}wkKiste(g,5.4,-3.6,1.2,.3,0x8a5a32);wkKiste(g,5.5,-3.6,1,.25,0x7a4a28).position.y=.75;R.kasten(5.4,-3.6,1.4,1,.3);
  mkRand(R,26,6.8,8,(x,z)=>Math.abs(x)<3&&z>2)}

/* ---------- Bernsteinwerkstatt: vom Rohbernstein zur Kette, Schleifstein dreht, Bogenbohrer ---------- */
function ortBernstein(){const R=rahmen('Bernsteinwerkstatt'),g=R.g;
  R.sch(0,-1,9.6,0xd2c09a,.06);for(let i=0;i<40;i++){const a=i*2.39,q=1+Math.sqrt(i/40)*8;R.i('cyl',Math.cos(a)*q,.06,-1+Math.sin(a)*q,.4,.05,.32,[0xb8ac96,0xc8b89c,0xa89c88][i%3],a)}
  mkHalle(R,0,-4.6,8,4.6,0,{dach:REET});
  /* langer Arbeitstisch: fünf Holztabletts nebeneinander = fünf Arbeitsschritte */
  tischL(g,0,-5.6,6.6,1.2,0x9a6a3a);R.kasten(0,-5.6,6.8,1.3);
  for(let k=0;k<5;k++)box(1.1,.05,.8,0x7a5230,-2.6+k*1.3,1.04,-5.6,g);
  {const I=(x,y,z,a,b,c,col)=>R.i('sph',x,y,z,a,b,c,col);
    [[-2.8,-5.8,.2],[-2.4,-5.5,.16],[-2.7,-5.4,.14],[-2.4,-5.85,.12]].forEach((q,i)=>I(q[0],1.12,q[1],q[2],q[2]*.75,q[2]*.9,0xa86a24));
    for(let i=0;i<6;i++)R.i('box',-1.6+(i%3)*.22,1.11,-5.75+Math.floor(i/3)*.3,.14,.1,.14,0xd88a20,i);
    for(let i=0;i<6;i++)I(-.3+(i%3)*.2,1.12,-5.75+Math.floor(i/3)*.3,.09,.08,.09,0xf2b84a);
    box(.8,.03,.03,0x6a4a32,1,1.12,-5.6,g);for(let i=0;i<6;i++)R.i('box',.72+i*.11,1.12,-5.6,.06,.06,.06,MK_BERN[i%4]);
    for(let i=0;i<13;i++){const a=i/12*Math.PI;R.i('box',2.6+Math.cos(a)*.34,1.09,-5.5-Math.sin(a)*.3,.06,.06,.06,MK_BERN[i%4],a)}I(2.6,1.1,-5.82,.09,.1,.06,0xf2b84a)}
  /* Kettenmacherin am Tisch, Schleiferin am Schleifstein, Bohrer mit Bogen */
  const km=wkR(R,2.3,-4.4,Math.PI,1,{});armSchwung(km,'ar',1.2,.2,2.6,0);km.al.rotation.x=-1.2;
  const sh=wkR(R,-1.6,-4.3,Math.PI,6,{schuerze:1});sh.al.rotation.x=-1.1;sh.ar.rotation.x=-1.1;
  /* Schleifstein mit Kurbel und Wassertrog (rechts vor der Halle) */
  {const s=grp(5.6,0,-1.6,g);s.rotation.y=-.5;[-1,1].forEach(z=>box(.16,1.4,.16,HOLZD,0,.7,z*.5,s,true));const tr=box(1.2,.35,1.1,0x8a5a32,0,.18,0,s,true);box(1,.04,.9,0x4a8aaa,0,.36,0,s);
    const rad=grp(0,1.25,0,s);rad.userData.keep=1;const w=cyl(.62,.22,0x9a948a,0,0,0,rad);w.rotation.x=Math.PI/2;box(.08,.08,.24,0x5a5a56,.45,.1,0,rad);box(.08,.08,.24,0x5a5a56,-.4,-.25,0,rad);cyl(.04,1.4,0x3a3a3e,0,0,0,rad).rotation.x=Math.PI/2;
    const ku=grp(0,0,.72,rad);box(.06,.5,.06,0x3a3a3e,0,.25,0,ku);box(.06,.06,.4,0x6a4a32,0,.5,.18,ku);bewegt(rad,t=>{rad.rotation.z=t*2.2});R.k(5.6,-1.6,1)}
  const sc=wkR(R,6.6,-.1,-2.5,2,{});armSchwung(sc,'ar',1.2,.6,2.2,0);
  const sf=wkR(R,4.2,-2.7,.9,3,{});sf.al.rotation.x=-1.2;sf.ar.rotation.x=-1.25;
  /* Bogenbohrer: Mann sitzt am Block, Bogen fährt hin und her, Spindel dreht */
  {const b=grp(-5.2,0,-.8,g);cyl(.5,.75,0x8a6038,0,.38,0,b,true);cyl(.48,.04,0xd8b47a,0,.76,0,b);sph(.1,0xf2b84a,0,.82,0,b);const sp=grp(0,.82,0,b);sp.userData.keep=1;cyl(.03,.9,0x6a4a32,0,.45,0,sp);cyl(.12,.06,0x6a4a32,0,.9,0,sp);
    const bo=grp(0,1.2,.55,b);bo.userData.keep=1;box(1.2,.05,.05,0x8a5a32,0,0,0,bo);bewegt(sp,t=>{sp.rotation.y=Math.sin(t*6)*3});bewegt(bo,t=>{bo.position.x=Math.sin(t*6)*.35});R.k(-5.2,-.8,.6);
    hocker(g,-5.2,.7,.5);const bm=wkFig(-5.2,.75,Math.PI,wko(0,{sitzt:1,y:.42,bart:1}),g);bm.ar.rotation.x=-1.2;bm.al.rotation.x=-1.6;bewegt(bm.ar,t=>{bm.ar.rotation.x=-1.2;bm.ar.rotation.z=Math.sin(t*6)*.25});R.k(-5.2,.75,.55)}
  /* Körbe mit Rohbernstein vom Strand, Kind sortiert */
  [[-5.6,-3.4],[-6.4,-2.6],[-4.8,-2.6]].forEach((q,i)=>{korbS(g,q[0],0,q[1],MK_BERN[i],.85);R.k(q[0],q[1],.45)});
  const kk=wkR(R,-3.6,-1.5,-2,9,{s:1,sitzt:1});armSchwung(kk,'ar',1,.4,3,0);
  /* Gestell mit fertigen Ketten und Anhängern */
  {const s=grp(-6.4,0,2.4,g);s.rotation.y=.7;[-1,1].forEach(x=>cyl(.07,2.4,HOLZD,x*1.1,1.2,0,s,true));box(2.4,.08,.08,HOLZD,0,2.3,0,s);for(let k=0;k<4;k++){const x=-.8+k*.53;for(let i=0;i<11;i++){const a=i/10*Math.PI,p=mkP(-6.4,2.4,.7,x+Math.cos(a)*.18,0);R.i('box',p[0],2.25-Math.sin(a)*(.55+k%2*.25),p[1],.045,.045,.045,MK_BERN[(i+k)%4])}const p=mkP(-6.4,2.4,.7,x,0);R.i('sph',p[0],1.62-(k%2)*.25,p[1],.09,.11,.06,MK_BERN[k])}R.kasten(-6.4,2.4,2.6,.5,.7)}
  /* Kundin betrachtet die Ketten, Junge bringt einen Korb Bernstein vom Strand */
  const kn=wkR(R,-4.6,3.6,-2.3,11,{});kn.ar.rotation.x=-1.4;
  wkLaeufer(R,[[1.8,6.6],[5.8,4.4],[5.6,1.8],[2.2,2.2]],1,0,wko(12,{s:1,korb:1}));
  /* Verkaufstisch mit Anhängern auf Tuch, Händler, Kundin zeigt auf eine Kette */
  {const t=tischL(g,-1.6,1.8,2.2,1,0x9a6a3a,.2);box(2.2,.04,1,0x3a5a8a,0,1.03,0,t);for(let i=0;i<8;i++){const p=mkP(-1.6,1.8,.2,-.85+i*.24,-.1+(i%2)*.25);R.i('sph',p[0],1.1,p[1],.09,.06,.11,MK_BERN[i%4])}
    for(let k=0;k<2;k++)for(let i=0;i<11;i++){const a=i/10*Math.PI,p=mkP(-1.6,1.8,.2,-.4+k*.8+Math.cos(a)*.25,.2-Math.sin(a)*.2);R.i('box',p[0],1.08,p[1],.045,.045,.045,MK_BERN[(i+k)%4])}R.kasten(-1.6,1.8,2.3,1.1,.2)}
  const vh=wkR(R,-1.9,.7,.2,8,{bart:1,bartf:0xd8d0c0,hr:0xd8d0c0});armSchwung(vh,'ar',1.1,.2,1.4,0);
  const vk=wkR(R,-.9,3,Math.PI+.2,13,{korb:1});vk.ar.rotation.x=-1.5;
  wkKiste(g,4.4,-6.4,1.2,0,0x8a5a32);R.kasten(4.4,-6.4,1.3,.9);[[-6.8,-.4],[-7.4,.4]].forEach(q=>{wkFass(g,q[0],q[1],.8);R.k(q[0],q[1],.45)});
  /* Holzbank, Wasserkrug, Blumen */
  {const p=R.P(5.8,7.2);stammbank(p[0],p[1],R.ry-.5)}gefaess(g,-3.2,0,1.2,1.1,0x9a6a42);R.k(-3.2,1.2,.4);wkTier(R,p=>katzeM(p,0x3a3a3e),3.4,-1.6,2.4,1.3,.3);
  mkRand(R,34,8.4,10,(x,z)=>x<-5&&z>2)}

/* ---------- Kammmacherei: abgeworfene Geweihe, Sägen, Zuschnitt-Platten, fertige Kämme ---------- */
/* Geweihstange (abgeworfen): gebogene Stange mit Enden, liegt am Boden oder lehnt */
function mkGeweih(par,x,y,z,ry,s,liegt){const g=grp(x,y,z,par);g.rotation.y=ry||0;g.scale.setScalar(s||1);const k=grp(0,0,0,g);if(liegt)k.rotation.z=Math.PI/2-.2;
  sph(.12,0xa8946a,0,0,0,k,1,.6,1);[[0,.35,0,.07,.75,.15],[.12,1.0,0,.06,.7,.35],[.33,1.55,0,.05,.6,.6]].forEach(q=>{const c=cyl(q[3],q[4],MK_GEWEIH,q[0],q[1],q[2],k);c.rotation.z=-q[5]});
  [[-.05,.35,.6],[.05,.95,.8],[.25,1.5,.7]].forEach(q=>{const c=cone(.04,.45,MK_GEWEIH,q[0]-.15,q[1]+.15,0,k);c.rotation.z=q[2]});return g}
function ortKammmacherei(){const R=rahmen('Kammmacherei'),g=R.g;
  R.sch(0,-1,8.6,0xd2c09a,.06);for(let i=0;i<30;i++){const a=i*2.39,q=1+Math.sqrt(i/30)*7;R.i('box',Math.cos(a)*q,.07,-1+Math.sin(a)*q,.12,.03,.05,0xf2ead8,a)}
  mkHalle(R,0,-4.4,7.4,4.2,0,{dach:0x5a8a3a,wand:0xb8946a});
  /* Werkbank mit Arbeitsschritten: Geweihstange - Zuschnitt-Platten - Rohling - fertiger Kamm */
  tischL(g,0,-5.2,6,1.1,0x9a6a3a);R.kasten(0,-5.2,6.2,1.2);
  mkGeweih(g,-2.5,1.1,-5.2,0,.9,1);
  for(let i=0;i<6;i++)R.i('box',-1.1+(i%2)*.36,1.06+Math.floor(i/2)*.05,-5.2,.32,.04,.12,0xe8dcc0,i*.1);
  for(let k=0;k<2;k++){R.i('box',.5+k*.7,1.07,-5.3,.55,.05,.16,0xe8dcc0);for(let i=0;i<6;i++)R.i('box',.3+k*.7+i*.08,1.07,-5.13,.03,.05,.14,0xe8dcc0)}
  for(let k=0;k<2;k++){R.i('box',2.1+k*.7,1.08,-5.32,.55,.07,.14,0xf2ead8);R.i('box',2.1+k*.7,1.08,-5.3,.5,.08,.04,0xc8302a);for(let i=0;i<8;i++){R.i('box',1.88+k*.7+i*.065,1.07,-5.12,.025,.05,.18,0xf2ead8)}}
  /* Kammmacher sägt (Arm hin und her), Lehrling feilt Zähne */
  const km=wkR(R,-.8,-4,Math.PI,0,{schuerze:1,bart:1});const sa=inHand(km,0x6a4a32,.3,.06);box(.06,.6,.2,0xb8c0c8,0,-.5,.1,sa);km.ar.rotation.x=-1.3;bewegt(km.ar,t=>{km.ar.rotation.x=-1.3-Math.sin(t*5)*.25});
  const le=wkR(R,1.9,-4.1,Math.PI,5,{});inHand(le,0x6a6a70,.3,.04);armSchwung(le,'ar',1.2,.18,6,1);
  /* Haufen abgeworfener Geweihe in Körben und am Boden */
  [[-2.4,-2.8,.4],[-3.1,-2.4,1.6],[-2.8,-1.8,2.6],[-3.6,-3.0,4]].forEach(q=>mkGeweih(g,q[0],.12,q[1],q[2],1.05,1));R.kasten(-3,-2.5,2.2,1.8);
  korbS(g,3.1,0,-2.4,MK_GEWEIH,.9);R.k(3.1,-2.4,.45);mkGeweih(g,3.1,.3,-2.4,.5,.6,0);
  /* Tafel mit fertigen Kämmen in Reihen (rechts vorn) */
  {const s=grp(4.8,0,.6,g);s.rotation.y=-.9;[-1,1].forEach(x=>cyl(.07,2.5,HOLZD,x*1.3,1.25,0,s,true));box(2.8,1.6,.1,0x8a5a32,0,1.5,0,s);
    for(let r=0;r<3;r++)for(let c=0;c<4;c++){const sx=-.95+c*.63,y=2.05-r*.48,p=mkP(4.8,.6,-.9,sx,.08);R.i('box',p[0],y,p[1],.48,.1,.05,r===1?0xe8dcc0:0xf2ead8,-.9);for(let i=0;i<7;i++){const q=mkP(4.8,.6,-.9,sx-.2+i*.066,.08);R.i('box',q[0],y-.12,q[1],.022,.16,.03,0xf2ead8,-.9)}}
    R.kasten(4.8,.6,2.8,.5,-.9)}
  /* Kundin probiert einen Kamm, Kind, Händlerin mit Futteralen */
  const ku=wkR(R,3.3,2.4,2.4,3,{});ku.ar.rotation.x=-2.6;bewegt(ku.ar,t=>{ku.ar.rotation.x=-2.5-Math.sin(t*2)*.2});const kd=wkR(R,4.4,3.3,2.8,4,{s:1});kd.al.rotation.x=-1.6;
  const ha=wkR(R,-4.4,.6,1.4,7,{});ha.ar.rotation.x=-1;{const b=grp(0,-.8,.2,ha.ar);box(.3,.5,.08,0x8a5a32,0,0,0,b)}
  /* Holzbock mit Säge, Späne, Fass mit Wasser zum Einweichen der Geweihe */
  {const b=grp(-5.2,0,-1.4,g);b.rotation.y=.6;[-1,1].forEach(x=>{const l=box(.12,1,.12,HOLZD,x*.6,.45,0,b);l.rotation.z=x*.3});box(1.6,.1,.4,0x9a6a3a,0,.9,0,b);mkGeweih(b,-.2,.95,0,0,.8,1);R.kasten(-5.2,-1.4,1.8,.8,.6)}
  wkFass(g,-5.6,1.8,.9);cyl(.36,.04,0x4a8aaa,-5.6,.92,1.8,g);mkGeweih(g,-5.5,.5,1.7,0,.5,0);R.k(-5.6,1.8,.5);
  wkLaeufer(R,[[1.6,6],[-3.6,5.2],[-3,3],[1.8,3.6]],.9,0,wko(14,{korb:1}));
  wkTier(R,henneM,5.6,-2.8,1,1.3,.3);
  /* kleiner Verkaufstisch mit Kämmen, alter Kammmacher poliert auf dem Hocker */
  {const t=tischL(g,-2.9,1.1,1.8,.9,0x9a6a3a,-.15);box(1.8,.04,.9,0x5a7a3a,0,1.03,0,t);for(let k=0;k<6;k++){const p=mkP(-2.9,1.1,-.15,-.6+(k%3)*.6,-.2+Math.floor(k/3)*.4);R.i('box',p[0],1.1,p[1],.42,.05,.1,0xf2ead8,-.15);for(let i=0;i<6;i++){const q=mkP(-2.9,1.1,-.15,-.75+(k%3)*.6+i*.06,-.06+Math.floor(k/3)*.4);R.i('box',q[0],1.08,q[1],.022,.03,.16,0xf2ead8,-.15)}}R.kasten(-2.9,1.1,1.9,1,-.15)}
  hocker(g,2.6,-.6,.5);{const am=wkFig(2.6,-.6,-2.4,wko(16,{sitzt:1,y:.42,bart:1,bartf:0xf2f2f2,hr:0xd8d0c0}),g);R.k(2.6,-.6,.55);armSchwung(am,'ar',1.1,.2,4,0);am.al.rotation.x=-1.1}
  wkTier(R,hundM,-5.6,2.8,.4,1,.45);
  mkRand(R,30,7.6,9,(x,z)=>x>3&&z>0)}

/* ---------- Glasperlen-Werkstatt: kleiner Ofen mit Glut, Blasebalg, bunte Glasstäbe, Perlen auf Schnüren ---------- */
function ortGlasperlen(){const R=rahmen('Glasperlen-Werkstatt'),g=R.g;
  R.sch(0,-1,8.6,0xcdbb8e,.06);for(let i=0;i<40;i++){const a=i*2.39,q=1+Math.sqrt(i/40)*7.4;R.i('box',Math.cos(a)*q,.07,-1+Math.sin(a)*q,.08,.05,.08,MK_GLAS[i%8],a)}
  /* Unterstand mit Rückwand für Tisch und Vorräte (rechts hinten) */
  mkPult(R,1.8,-4.9,6,3.6,0,REET,3.8);box(5.8,3.4,.25,LEHM,1.8,1.7,-6.75,g,true);for(let i=0;i<4;i++)box(.18,3.4,.3,HOLZD,-1.1+i*1.95,1.7,-6.75,g);R.linie(-1.1,-6.75,4.7,-6.75,.3);
  /* Lehmofen mit Glut im Loch, Rauch steigt frei auf */
  {const o=grp(-3.2,0,-4,g);sph(1.15,LEHM,0,.4,0,o,1,1.05,1).castShadow=true;cyl(1.2,.4,dk(LEHM,.9),0,.2,0,o);box(.6,.5,.3,0x2a1a12,0,.75,1.02,o);const gl=new THREE.Mesh(gSph,new THREE.MeshBasicMaterial({color:0xff8a20}));gl.scale.set(.25,.2,.12);gl.position.set(0,.75,1.1);o.add(gl);gl.userData.keep=1;bewegt(gl,t=>{gl.scale.y=.18+Math.sin(t*6)*.06});cyl(.22,.3,dk(LEHM,.8),.2,1.6,0,o);rauch(o,.2,1.8,0);R.k(-3.2,-4,1.3)}
  /* Perlenmacherin sitzt am Ofen und dreht den Eisenstab in der Glut */
  hocker(g,-3.2,-1.8,.5);const pm=wkFig(-3.2,-1.8,Math.PI,wko(1,{sitzt:1,y:.42,schuerze:1}),g);R.k(-3.2,-1.8,.55);const st=inHand(pm,0x3a3a3e,.9,.04);sph(.07,0xff8a20,0,-.9,.05,st);pm.ar.rotation.x=-1.5;bewegt(pm.ar,t=>{pm.ar.rotation.x=-1.5;pm.ar.rotation.y=Math.sin(t*3)*.25});pm.al.rotation.x=-1.2;
  /* Blasebalg, ein Junge drückt ihn */
  {const b=grp(-4.9,0,-3.4,g);b.rotation.y=-.5;box(.7,.08,1,0x6a4a32,0,.15,0,b);const s=box(.66,.4,.9,0x8a6a48,0,.4,0,b);const ob=box(.7,.08,1,0x6a4a32,0,.62,0,b);ob.userData.keep=1;const ro=cyl(.06,1,0x3a3a3e,.7,.3,0,b);ro.rotation.z=Math.PI/2;
    bewegt(s,t=>{const h=.6+Math.sin(t*3)*.25;s.scale.y=h;s.position.y=.2+.2*h;ob.position.y=.22+.4*h});R.k(-4.9,-3.4,.6)}
  const ju=wkR(R,-5.7,-2.3,2.4,4,{s:1});ju.al.rotation.x=-1.1;armSchwung(ju,'ar',1.1,.3,3,0);
  /* Kühlkasten mit Sand, darin frische Perlen */
  {box(1.2,.35,.8,0x8a5a32,-1.4,.18,-2.6,g,true);box(1.1,.04,.7,0xe8d8a8,-1.4,.36,-2.6,g);for(let i=0;i<9;i++)R.i('box',-1.8+(i%3)*.4,.42,-2.85+Math.floor(i/3)*.25,.07,.06,.07,MK_GLAS[i%8]);R.kasten(-1.4,-2.6,1.3,.9)}
  /* Tisch mit Glasstäben im Topf und Schalen voller Perlen nach Farben, Händlerin dahinter */
  tischL(g,1.6,-4.6,3,1.1,0x9a6a3a);R.kasten(1.6,-4.6,3.1,1.2);
  {for(let i=0;i<14;i++){const a=i*2.4;R.i('cyl',.5+Math.cos(a)*.12,1.35,-4.6+Math.sin(a)*.12,.03,.85,.03,MK_GLAS[i%8])}cyl(.22,.4,0x9a6a42,.5,1.2,-4.6,g);
    for(let k=0;k<5;k++){cyl(.2,.08,0x8a5a32,1.1+k*.42,1.06,-4.6,g);for(let i=0;i<5;i++)R.i('box',1.02+k*.42+(i%3)*.07,1.12,-4.65+(i%2)*.1,.06,.05,.06,MK_GLAS[(k*2+1)%8])}}
  const pf=wkR(R,1.8,-5.8,0,3,{});armSchwung(pf,'ar',1.2,.2,2.4,0);
  /* Regal an der Rückwand mit Glasgefäßen und Stabbündeln */
  {box(2.6,.08,.4,0x8a5a32,3.4,1.6,-6.4,g);box(2.6,.08,.4,0x8a5a32,3.4,2.4,-6.4,g);for(let i=0;i<5;i++){R.i('cyl',2.4+i*.5,1.85,-6.4,.14,.42,.14,MK_GLAS[i]);R.i('sph',2.4+i*.5,2.6,-6.4,.16,.18,.16,MK_GLAS[(i+3)%8])}R.kasten(3.4,-6.4,2.6,.5)}
  /* Gestell mit Perlenschnüren in vielen Farben (vorn rechts) */
  {const s=grp(4.6,0,-.4,g);s.rotation.y=-1.1;[-1,1].forEach(x=>cyl(.07,2.6,HOLZD,x*1.3,1.3,0,s,true));box(2.8,.08,.08,HOLZD,0,2.55,0,s);
    for(let k=0;k<9;k++){const sx=-1.1+k*.275,n=8+(k%3)*2;for(let i=0;i<n;i++){const p=mkP(4.6,-.4,-1.1,sx,0);R.i('box',p[0],2.45-i*.13,p[1],.06,.06,.06,MK_GLAS[(k+i*(k%2+1))%8])}}R.kasten(4.6,-.4,2.8,.5,-1.1)}
  /* Kundinnen schauen die Schnüre an, Mädchen fädelt Perlen auf */
  const k1=wkR(R,3.4,1.4,2.6,5,{});k1.ar.rotation.x=-1.6;const k2=wkR(R,4.6,1.8,-2.8,10,{haut:SZ_HAUT[4]});armSchwung(k2,'al',1.3,.2,1.5,0);
  const mf=wkR(R,-1.4,.4,.4,9,{s:1,sitzt:1});armSchwung(mf,'ar',1,.2,2.6,0);mf.al.rotation.x=-1;korbS(g,-.6,0,.9,MK_GLAS[2],.6);
  /* Korb mit Glasscherben zum Einschmelzen, Holzscheite, Wassereimer */
  korbS(g,-5.6,0,-.6,MK_GLAS[1],.8);R.k(-5.6,-.6,.4);korbS(g,-4.9,0,.1,MK_GLAS[4],.7);R.k(-4.9,.1,.35);holzstapel(...R.P(-5.2,-6.2),Math.PI/2+R.ry);
  {const e=grp(-1.2,0,-4.4,g);cyl(.26,.4,0x8a5a32,0,.2,0,e,true);cyl(.24,.03,0x4a9ac8,0,.36,0,e);R.k(-1.2,-4.4,.3)}
  wkLaeufer(R,[[-1.4,6.4],[2.6,4.2],[.8,2.6],[-2.6,3.8]],.9,0,wko(15,{korb:1}));
  wkTier(R,p=>katzeM(p,0xe8e0d0),.6,-1.6,.6,1.3,.3);
  /* Händlerin sitzt auf einer Decke und bietet Perlenketten an, Fass, Blumen */
  {box(2.2,.04,1.6,0xa8402a,-4.6,.09,3.2,g).rotation.y=.3;for(let k=0;k<5;k++)for(let i=0;i<9;i++){const a=i/8*Math.PI,p=mkP(-4.6,3.2,.3,-.8+k*.4+Math.cos(a)*.14,.1-Math.sin(a)*.4);R.i('box',p[0],.15,p[1],.05,.05,.05,MK_GLAS[(k+i)%8])}
    const hd=wkR(R,-5.2,2.2,.3,7,{sitzt:1,hut:'kopftuch',hutf:0xe8c030});armSchwung(hd,'ar',1.3,.3,1.5,0);const kn=wkR(R,-4.6,5,Math.PI+.4,6,{s:1});kn.ar.rotation.x=-1.3}
  wkFass(g,-6.4,.8,.9);R.k(-6.4,.8,.5);
  mkRand(R,30,7.6,9,(x,z)=>x>3&&z>-2&&z<3)}

/* ---------- Töpferei: Töpferscheibe dreht, Tonhaufen, Brennofen mit Rauch, Gefäße trocknen in Reihen ---------- */
function ortToepferei(){const R=rahmen('Töpferei'),g=R.g;
  R.sch(0,-1,9.6,0xc8b48a,.06);for(let i=0;i<30;i++){const a=i*2.39,q=1+Math.sqrt(i/30)*8;R.i('cyl',Math.cos(a)*q,.05,-1+Math.sin(a)*q,.3,.05,.24,0xa8907a,a)}
  /* Unterstand mit Töpferscheibe */
  mkPult(R,-3.2,-4.2,5,4,0,REET,3.8);
  {const s=grp(-3.2,0,-4.6,g);cyl(.35,.6,0x6a4a32,0,.3,0,s,true);const sc=grp(0,.66,0,s);sc.userData.keep=1;cyl(.6,.1,0x8a6038,0,0,0,sc);box(.1,.02,.5,0x6a4a32,0,.06,.25,sc);const t=grp(0,.05,0,sc);cyl(.22,.4,MK_TON,0,.22,0,t);sph(.24,MK_TON,0,.38,0,t,1,.5,1);cyl(.15,.1,dk(MK_TON,.9),0,.48,0,t);bewegt(sc,tt=>{sc.rotation.y=tt*4});R.k(-3.2,-4.6,.7)}
  hocker(g,-3.2,-3.4,.42);const tp=wkFig(-3.2,-3.35,Math.PI,wko(3,{sitzt:1,y:.34,schuerze:1}),g);R.k(-3.2,-3.35,.5);tp.ar.rotation.x=-1.1;tp.al.rotation.x=-1.1;bewegt(tp.ar,t=>{tp.ar.rotation.x=-1.05-Math.sin(t*1.5)*.08});
  /* Regal mit frisch geformten Gefäßen unter dem Dach */
  {const s=grp(-3.2,0,-5.9,g);[-2,2].forEach(x=>box(.1,2,.4,HOLZD,x,1,0,s,true));[.7,1.5].forEach(y=>box(4.1,.08,.45,0x8a5a32,0,y,0,s));R.kasten(-3.2,-5.9,4.2,.5);
    for(let r=0;r<2;r++)for(let i=0;i<7;i++){const x=-3.2-1.7+i*.56,z=-5.9,y=.74+r*.8;R.i('sph',x,y+.2,z,.2,.22,.2,MK_TON);R.i('cyl',x,y+.42,z,.12,.1,.12,dk(MK_TON,.92))}}
  /* Tonhaufen und Mädchen knetet Ton */
  {const p=[[-6.4,-1.8,1.1],[-5.6,-1,.7],[-7,-.8,.6]];p.forEach(q=>sph(q[2],0x8a7a6a,q[0],q[2]*.35,q[1],g,1,.55,1));R.k(-6.3,-1.3,1.3);const sp=grp(-5.2,0,-2.4,g);sp.rotation.z=.4;box(.06,1.6,.06,0x6a4a32,0,.8,0,sp);box(.3,.4,.05,0x6a6a70,0,.1,0,sp)}
  {const tb=tischL(g,-4,.6,1.6,1,0x9a6a3a);sph(.3,0x8a7a6a,0,1.12,0,tb,1,.5,1);R.kasten(-4,.6,1.7,1.1)}
  const mk=wkR(R,-4,1.6,Math.PI,9,{s:1});mk.al.rotation.x=-1.2;mk.ar.rotation.x=-1.2;bewegt(mk.ar,t=>{mk.ar.rotation.x=-1.2-Math.abs(Math.sin(t*3))*.3;mk.al.rotation.x=-1.2-Math.abs(Math.cos(t*3))*.3});
  /* Brennofen aus Lehm mit Glut und Rauch, Holz daneben */
  {const o=grp(3.6,0,-4.8,g);sph(1.7,LEHM,0,.5,0,o,1,1.1,1).castShadow=true;cyl(1.75,.5,dk(LEHM,.88),0,.25,0,o);box(.8,.7,.4,0x2a1a12,0,.5,1.55,o);const gl=new THREE.Mesh(gSph,new THREE.MeshBasicMaterial({color:0xff7a20}));gl.scale.set(.32,.25,.12);gl.position.set(0,.45,1.72);o.add(gl);gl.userData.keep=1;bewegt(gl,t=>{gl.scale.y=.22+Math.sin(t*5)*.07});
    cyl(.35,.5,dk(LEHM,.8),0,2.3,0,o);rauch(o,0,2.5,0);rauch(o,.3,2.4,.2);R.k(3.6,-4.8,1.9)}
  holzstapel(...R.P(6.6,-4.6),R.ry+Math.PI/2);
  const ob=wkR(R,4.6,-2.4,-2.6,0,{bart:1,schuerze:1});armSchwung(ob,'ar',.8,.5,1.6,0);{const sc=grp(0,-.8,.15,ob.ar);cyl(.12,1,0x8a5a32,0,0,0,sc).rotation.x=Math.PI/2}
  /* zwei Bretter auf Böcken: Gefäße trocknen in Reihen (vorne ungebrannt hell, hinten gebrannt) */
  [[1.6,-.4,MK_TON],[1.6,1.4,MK_TONB]].forEach((q,k)=>{const b=grp(q[0],0,q[1],g);[-1.7,1.7].forEach(x=>{[-1,1].forEach(z=>{const l=box(.1,.75,.1,HOLZD,x,.36,z*.2,b);l.rotation.x=z*.25})});box(4,.08,.6,0x9a6a3a,0,.75,0,b);
    for(let i=0;i<8;i++){const x=q[0]-1.7+i*.48,col=k?(i%3?MK_TONB:0x8a4a2a):q[2];R.i('sph',x,.98,q[1],.2,.24,.2,col);R.i('cyl',x,1.24,q[1],.12,.12,.12,dk(col,.9));if(k&&i%2)R.i('cyl',x,1.28,q[1],.13,.02,.13,0xf2e6c0)}R.kasten(q[0],q[1],4.1,.7)});
  /* Kundin trägt einen Krug fort, Mann trägt fertige Töpfe im Korb */
  const ku=wkR(R,5.2,4.8,2.8,5,{});ku.ar.rotation.x=-1.4;gefaess(grp(0,-.85,.2,ku.ar),0,-.2,0,.7,MK_TONB);
  wkLaeufer(R,[[5.8,2.8],[6,-.9],[-.2,-1.7],[-1.6,.6],[-.6,3],[2.4,3.4]],.9,0,wko(12,{korb:1}));
  /* Wassertrog zum Tonanmachen, Gans */
  {const t=grp(-6.6,0,1.6,g);t.rotation.y=.4;box(1.8,.5,.8,0x8a5a32,0,.25,0,t,true);box(1.6,.06,.6,0x4a8aaa,0,.48,0,t);R.kasten(-6.6,1.6,1.9,.9,.4)}
  wkTier(R,gansM,-2.9,3.9,2.2,1.1,.35);
  /* fertige Töpfe zum Tauschen auf einer Matte, Stapel Schalen */
  {box(2.4,.04,1.6,0xc8b078,-6.2,.09,4.4,g).rotation.y=.4;[[-6.9,4.2,1,MK_TONB],[-6.2,4.7,.85,0x8a4a2a],[-5.5,4.3,.9,MK_TONB],[-6.6,5.1,.7,0x9a6a42]].forEach(q=>gefaess(g,q[0],.1,q[1],q[2],q[3]));for(let i=0;i<4;i++)cyl(.34-i*.02,.12,MK_TONB,-5.6,.16+i*.12,5.3,g);R.kasten(-6.2,4.6,2.4,1.6,.4)}
  mkRand(R,34,8.4,10,(x,z)=>x>6&&z>0)}

/* ---------- Brunnenplatz: Holzbrunnen mit Kurbel und Eimer, Tröge, Wasserträgerin, Kinder, Gänse ---------- */
function ortBrunnenplatz(){const R=rahmen('Brunnenplatz'),g=R.g;
  R.sch(0,-.5,7.8,0xcdbb8e,.06);for(let i=0;i<46;i++){const a=i*2.39,q=1.9+Math.sqrt(i/46)*5;R.i('cyl',Math.cos(a)*q,.06,-.6+Math.sin(a)*q,.42,.07,.36,[0x9a948a,0xa8a296,0x8a8478][i%3],a)}
  /* Brunnen aus Holzbohlen, zwei Pfosten, Dach, Kurbelwelle mit Seil und Eimer */
  {const b=grp(0,0,-1.2,g);for(let l=0;l<3;l++)[0,1,2,3].forEach(k=>{const r=k*Math.PI/2+(l%2)*0,bx=box(2.4,.28,.32,l%2?0x8a5a32:0x9a6a3a,Math.sin(r)*1.04,.15+l*.28,Math.cos(r)*1.04,b,true);bx.rotation.y=r});
    cyl(.95,.06,0x2a5a7a,0,.62,0,b);[-1,1].forEach(s=>{box(.24,2.9,.24,HOLZD,s*1.25,1.45,0,b,true)});
    const d=grp(0,2.9,0,b);[-1,1].forEach(s=>{const r=box(3.1,.16,1.5,0x5a8a3a,0,.45,s*.6,d,true);r.rotation.x=s*.75});box(3.1,.18,.2,0x4a7a2a,0,.7,0,d);wkDrache(d,1.45,.3,0,.35,0,0x8a5a2a);
    const w=grp(0,2.2,0,b);w.userData.keep=1;cyl(.16,2.3,0x8a6038,0,0,0,w).rotation.z=Math.PI/2;for(let i=0;i<3;i++){const t=new THREE.Mesh(new THREE.TorusGeometry(.19,.04,4,10),mat(0xc8a870));t.rotation.y=Math.PI/2;t.position.x=-.3+i*.12;w.add(t)}
    const ku=grp(1.3,0,0,w);box(.06,.6,.06,0x3a3a3e,.05,-.3,0,ku);box(.06,.06,.35,0x6a4a32,.08,-.6,.16,ku);
    const se=box(.03,1,.03,0xc8a870,0,1.2,0,b);const ei=grp(0,1,0,b);cyl(.22,.35,0x8a5a32,0,0,0,ei);cyl(.23,.05,0x3a3a3e,0,.1,0,ei);cyl(.2,.03,0x4a9ac8,0,.16,0,ei);ei.userData.keep=1;se.userData.keep=1;
    bewegt(w,t=>{const u=Math.sin(t*.6),h=1.1+u*.85;w.rotation.x=-u*5;se.scale.y=2.2-h-.1;se.position.y=h+(2.2-h)/2;ei.position.y=h-.15});R.kasten(0,-1.2,2.6,2.6)}
  /* Frau dreht die Kurbel */
  const fk=wkR(R,2.3,-1.4,-1.57,1,{});fk.ar.rotation.x=-1.4;bewegt(fk.ar,t=>{fk.ar.rotation.x=-1.4-Math.cos(t*.6*5)*.3});
  /* Tröge mit Wasser */
  [[-3.6,-3.2,.3],[3.4,-4.2,-.4]].forEach(q=>{const t=grp(q[0],0,q[1],g);t.rotation.y=q[2];box(2.6,.6,.9,0x8a5a32,0,.3,0,t,true);box(2.3,.06,.62,0x4a9ac8,0,.58,0,t);R.kasten(q[0],q[1],2.7,1,q[2])});
  /* Wasserträgerin mit Tragejoch und zwei Eimern geht zum Dorf und zurück */
  {const m=wkLaeufer(R,[[-1.4,4.4],[-4.6,2.2],[-5.2,-.6],[-3.6,1.2]],.7,0,wko(3,{}));const j=grp(0,1.76,-.05,m.g);box(2,.08,.1,0x8a5a32,0,0,0,j);[-1,1].forEach(s=>{mkSeil(j,[s*.95,0,0],[s*.95,-.7,0],0xc8a870,.03);cyl(.2,.35,0x8a5a32,s*.95,-.85,0,j);cyl(.18,.03,0x4a9ac8,s*.95,-.69,0,j)});m.al.rotation.x=-.2;m.ar.rotation.x=-.2;m.al.rotation.z=-.5;m.ar.rotation.z=.5}
  /* Mann füllt Eimer am Trog, zwei Kinder planschen am anderen Trog */
  const mf=wkR(R,-3.4,-2,Math.PI+.3,6,{bart:1});mf.ar.rotation.x=-.9;armSchwung(mf,'al',.9,.25,1.4,0);
  const k1=wkR(R,2.2,-3.2,2.4,4,{s:1});k1.ar.rotation.x=-1;bewegt(k1.ar,t=>{k1.ar.rotation.x=-1-Math.sin(t*5)*.5});const k2=wkR(R,4.6,-3.2,-2.4,9,{s:1});k2.al.rotation.x=-2.6;bewegt(k2.al,t=>{k2.al.rotation.x=-2.4-Math.sin(t*4)*.4});
  /* Eimer und Krüge am Boden, Bank mit zwei Frauen im Gespräch */
  [[1.6,.6],[-1.6,.8]].forEach(q=>{const e=grp(q[0],0,q[1],g);cyl(.26,.4,0x8a5a32,0,.2,0,e,true);cyl(.27,.04,0x3a3a3e,0,.3,0,e);R.k(q[0],q[1],.3)});gefaess(g,-2.4,0,-.4,1,0x9a6a42);R.k(-2.4,-.4,.35);
  {const p=R.P(5,-1.6);stammbank(p[0],p[1],R.ry-1.4)}const b1=wkR(R,5.35,-2.3,-1.4+Math.PI,7,{sitzt:1,y:.62,hr:0xd8d0c0});b1.g.position.y=-.33;const b2=wkR(R,5.6,-.9,-1.4+Math.PI,11,{sitzt:1,y:.62});b2.g.position.y=-.33;armSchwung(b2,'ar',.8,.3,1.4,0);
  /* Gänse am Wasser */
  wkTier(R,gansM,-1.4,-4.4,.6,1.15,.35);wkTier(R,gansM,-2.3,-5.2,1.2,1.15,.35);
  /* Junge bringt zwei Eimer zum Trog, Hund trinkt, gestapelte Eimer und Wasserfass */
  {const j=wkLaeufer(R,[[3.6,2.6],[1.6,4.2],[-1.2,3],[.6,1.2]],1,1,wko(2,{s:1}));[-1,1].forEach(s=>{const e=grp(s*.62,.95,0,j.g);cyl(.18,.3,0x8a5a32,0,-.15,0,e);cyl(.16,.03,0x4a9ac8,0,-.02,0,e)})}
  wkTier(R,hundM,4.6,-5,-1.2,1,.45);wkFass(g,6,2.6,1);cyl(.38,.04,0x4a9ac8,6,1.01,2.6,g);R.k(6,2.6,.55);
  for(let i=0;i<3;i++){const e=grp(-6.6+(i%2)*.5,i>1?.36:0,-1.8,g);cyl(.24,.36,0x8a5a32,0,.18,0,e,true);cyl(.25,.04,0x3a3a3e,0,.28,0,e)}R.kasten(-6.4,-1.8,1.2,.6);
  /* Birke spendet Schatten */
  baum(...R.P(-5.6,-4.4),3,.9);
  mkRand(R,28,6.6,8,(x,z)=>Math.abs(x)<2.6&&z>2)}

function etappeMarkt(){ortMarktplatz();ortSilberwaage();ortBernstein();ortKammmacherei();ortGlasperlen();ortToepferei();ortBrunnenplatz()}
/*@@TEILE-ENDE@@*/
/* ==================== Etappe 4: Landschaft je Gebiet, Kleinteile, Rand ==================== */
const SGX0=-212,SGZ0=-276,SGW=213,SGH=239,SG=new Uint8Array(SGW*SGH);
function sgMark(x,z,r){const i0=Math.max(0,Math.floor((x-r-SGX0)/2)),i1=Math.min(SGW-1,Math.ceil((x+r-SGX0)/2)),j0=Math.max(0,Math.floor((z-r-SGZ0)/2)),j1=Math.min(SGH-1,Math.ceil((z+r-SGZ0)/2));for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const cx=i*2+SGX0,cz=j*2+SGZ0;if((cx-x)*(cx-x)+(cz-z)*(cz-z)<=r*r)SG[j*SGW+i]=1}}
function sgFrei(x,z){const i=Math.round((x-SGX0)/2),j=Math.round((z-SGZ0)/2);return i>=0&&i<SGW&&j>=0&&j<SGH&&!SG[j*SGW+i]}
const TH={};function thFrei(x,z,d){const i=Math.floor(x/8),j=Math.floor(z/8);for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++){const l=TH[(i+a)+'|'+(j+c)];if(l)for(let k=0;k<l.length;k++){const q=l[k];if((q[0]-x)*(q[0]-x)+(q[1]-z)*(q[1]-z)<d*d)return false}}return true}
function thSet(x,z){const k=Math.floor(x/8)+'|'+Math.floor(z/8);(TH[k]=TH[k]||[]).push([x,z])}
function waldBaum(x,z,art,s,kreise){const alt=KREISE;KREISE=kreise!==false;baum(x,z,art,s);KREISE=alt;thSet(x,z)}
function sgFrei2(x,z){return EXTRAZONEN.every(e=>Math.hypot(x-e.x,z-e.z)>e.r+2)}
/* Bäume je Gebiet: Hafen und Fjord Kiefern und Birken, Dorf und Markt Eichen, Linden, Eschen, Bauernland Eichen und Apfelbäume, Handwerk Kiefern, Fichten, Birken */
function gebBaum(x,z,geb,s){
  if(geb==='Fjord'){if(nr()<.45)waldBaum(x,z,3,s*.9);else waldBaum(x,z,nr()<.5?2:4,s)}
  else if(geb==='Hafen')waldBaum(x,z,[4,3,4,0][Math.floor(nr()*4)],s);
  else if(geb==='Handwerk')waldBaum(x,z,[4,2,3,2,0][Math.floor(nr()*5)],s);
  else if(geb==='Bauern'){if(nr()<.3){apfelbaum(x,z,s*.9);thSet(x,z);kreis(x,z,.5)}else waldBaum(x,z,[0,0,5,1][Math.floor(nr()*4)],s)}
  else waldBaum(x,z,[0,0,1,5,3][Math.floor(nr()*5)],s)}
/* Haselstrauch mit Nüssen */
function hasel(x,z,s){s=s||1;for(let i=0;i<4;i++){const a=i*1.6;inst('sph',x+Math.cos(a)*.7*s,1.1*s,z+Math.sin(a)*.7*s,1.1*s,1.3*s,1.1*s,[0x4a8a3a,0x3f7a34,0x56963f][i%3])}for(let i=0;i<5;i++)inst('blm',x+Math.cos(i*1.3)*1.4*s,1.2*s+(i%2)*.4,z+Math.sin(i*1.3)*1.4*s,.12,.12,.12,0xb08040);kreis(x,z,1.2*s)}
/* Beerenstrauch: rot (Himbeere) oder blau (Heidelbeere) */
function beeren(x,z,s,blau){s=s||1;inst('sph',x,.5*s,z,.85*s,.6*s,.85*s,0x3f7a3a);for(let i=0;i<7;i++){const a=i*.9;inst('blm',x+Math.cos(a)*.7*s,.55*s+(i%3)*.15,z+Math.sin(a)*.7*s,.09,.09,.09,blau?0x3a3a8a:0xd8302a)}}
/* Steppengras (gelblich, in Büscheln) */
function steppengras(x,z,h){h=h||.9;inst('con',x,h/2,z,.14,h,.14,[0xb8b060,0xa8a858,0x9ab050][Math.floor(nr()*3)])}
/* großer Findling mit Moos und Flechten */
function findlingS(x,z,r){fels(x,z,r);inst('blm',x+r*.3,r*1.1,z-r*.2,r*.4,.08,r*.3,0xc8c890)}
/* Menhir: aufgerichteter Stein */
function menhir(x,z,h){inst('box',x,h/2,z,1.1,h,.8,0x8a8478,nr()*3);inst('sph',x,h,z,.62,.4,.45,0x8a8478);inst('blm',x+.3,h*.5,z+.42,.35,.5,.05,0x7a9a4a);kreis(x,z,.8)}
const BACHTEICHE=[];
function fuellen(){
  let ns=20122026;const nr=()=>{ns=(ns*16807)%2147483647;return(ns-1)/2147483646};
  const belegt=[],zaehl={},ORTE2=EXTRAZONEN.concat([{x:8,z:180,r:16},{x:0,z:TORZ,r:12},{x:SEE.x,z:SEE.z,r:SEE.rx+3},{x:TEICH.x,z:TEICH.z,r:TEICH.rx+2}],BACHTEICHE);
  const platz=(x,z,r)=>z>TORZ+5+r*.5&&z<GRENZE.z1-12-r*.5&&x>GRENZE.x0+4+r&&x<GRENZE.x1-4-r&&wegAbstand(x,z)>r+.8&&!imSee(x,z,r+1.5)&&!ORTE2.some(e=>Math.hypot(e.x-x,e.z-z)<e.r+r*.8)&&!belegt.some(b=>Math.hypot(b[0]-x,b[1]-z)<b[2]+r*.9)&&
    !BACHS.some(s=>s.some(q=>Math.hypot(q[0]-x,q[1]-z)<r+2.4))&&!colliders.some(c=>Math.hypot(c.x-x,c.z-z)<c.r+r*.75)&&!sperrKaesten.some(k=>Math.hypot(k.x-x,k.z-z)<Math.hypot(k.hb,k.ht)+r*.8)&&!sperrLinien.some(q=>{const vx=q.x2-q.x1,vz=q.z2-q.z1,l=vx*vx+vz*vz||1;let t=((x-q.x1)*vx+(z-q.z1)*vz)/l;t=t<0?0:t>1?1:t;return Math.hypot(x-q.x1-vx*t,z-q.z1-vz*t)<r*.8});
  const streu=(x,z,r,n,fn)=>{for(let i=0;i<n;i++){const a=nr()*6.283,q=Math.sqrt(nr())*r;fn(x+Math.cos(a)*q,z+Math.sin(a)*q,i)}};
  const steh=(fn,x,z,rot,sk,r)=>{const t=fn(scene);t.position.set(x,0,z);t.rotation.y=rot;t.scale.setScalar(sk);lebendig.push({o:t,ph:nr()*6});kreis(x,z,r)};
  const ALLE='HMDBWF';
  const T=[
   /* Name, Radius, Mindestabstand gleicher Art, Gebiete (H Hafen, M Handelsplatz, D Dorf, B Bauernland, W Handwerk und Thing, F Fjord und Natur), Bauplan */
   ['teich',6.4,110,'BDF',(x,z)=>{teichBau(x,z,3.9,WASSER);schilfAm(x,z,3.9,0,6.28,10);seerose(x+1,z-.6,1,true);seerose(x-1.4,z+.8,.8,false);for(let i=0;i<2;i++)streif(ente,pendel(spl([[x-1.5,z-1.1],[x+1.1,z-1.5],[x+1.5,z+.8],[x-.8,z+1.5]],1.2),.2),.7,i*5,1.2);froschAuf(x+3.6,.05,z+2,.8)}],
   ['hain',7.2,21,ALLE,(x,z)=>{const n=3+Math.floor(nr()*3),g=gebAn(x,z);for(let i=0;i<n;i++){const a=i*2.3+nr(),q=i?3.6+nr()*2:0;gebBaum(x+Math.cos(a)*q,z+Math.sin(a)*q,g,.8+nr()*.45)}streu(x,z,5.5,10,(a,b)=>{if(g==='Fjord'||g==='Handwerk'){if(nr()<.5)heide(a,b,.9);else farn(a,b,1)}else if(nr()<.5)busch(a,b,.7+nr()*.4);else farn(a,b,1)})}],
   ['schafe',8,64,'BDF',(x,z)=>{for(let i=0;i<5;i++){const a=i*1.3+nr(),q=i?2.2+nr()*2.4:0;steh(p=>wkSchafM(p,[WK_WOLLE,0xf2eee4,0x6a5a4a,WK_WOLLE,0x3a3430][i]),x+Math.cos(a)*q,z+Math.sin(a)*q,nr()*6,i===4?.7:1.05,.9)}streu(x,z,6,12,(a,b)=>gras(a,b,.7))}],
   ['boot',4.6,46,'HF',(x,z,k)=>{wkBootLand(x,z,zumWeg(x,z)+Math.PI/2,k);streu(x,z,3.4,5,(a,b)=>gras(a,b,.6))}],
   ['gestell',3,52,'HF',(x,z,k)=>{const r=zumWeg(x,z);trockengestell(scene,x,z,r,'fisch');sperrKasten(x,z,3.6,.6,r);korbS(scene,x+2.2,0,z+1.2,0x9aa8b0,.8);kreis(x+2.2,z+1.2,.4)}],
   ['findling',3.8,38,'FWD',(x,z)=>{findlingS(x,z,1.8+nr()*.9);fels(x+2.6,z+1.2,1.1);streu(x,z,3.6,6,(a,b)=>{if(nr()<.5)heide(a,b,.9);else farn(a,b,1)});streu(x,z,3,4,(a,b)=>moos(a,b,1))}],
   ['runenstein',2.6,58,'WFDB',(x,z)=>{wkRunenstein(x,z,zumWeg(x,z),1+nr()*.3);streu(x,z,2.4,6,(a,b,i)=>blumeI(a,b,i%6))}],
   ['hasel',4.2,22,'DBF',(x,z)=>{hasel(x,z,.9+nr()*.4);if(nr()<.6)hasel(x+2.6,z+1,.8);streu(x,z,3.6,5,(a,b)=>farn(a,b,.9))}],
   ['beeren',3.2,24,'DFB',(x,z,k)=>{streu(x,z,2.6,4,(a,b)=>beeren(a,b,.8+nr()*.3,k%2===0));kreis(x,z,2)}],
   ['holz',3.4,44,'DWBM',(x,z,k)=>{holzstapel(x,z,nr()*3);stumpf(x+2.4,z+.8,1);if(k%2)stamm(x-2.2,z+1.6,3.4,nr()*3,.35);kreis(x,z,1.4)}],
   ['feldchen',8.4,38,'BD',(x,z,k)=>{const r=zumWeg(x,z),c=Math.cos(r),s=Math.sin(r),L=(a,b)=>[x+a*c+b*s,z-a*s+b*c];for(let i=0;i<5;i++)for(let j=0;j<10;j++){const p=L(-5+j*1.1,-3.6+i*1.5);if(k%2)inst('box',p[0],.55,p[1],1,1,.7,0xd8c060,r);else{inst('con',p[0],.45,p[1],.35,.9,.35,0x8ab04a);inst('blm',p[0],.95,p[1],.14,.14,.14,0x6a8ae0)}}
     const E=[L(-6,-4.6),L(6,-4.6),L(6,3.6),L(-6,3.6)];for(let i=0;i<3;i++)flechtzaun(E[i][0],E[i][1],E[i+1][0],E[i+1][1],.9)}],
   ['ziegen',6,100,'BD',(x,z)=>{gehegeL({x,z,gap:nr()*6},5.2,0x8fb860,3);for(let i=0;i<3;i++)steh(p=>ziegeM(p,[0xf2eee4,0x8a6a48,0x3a3430][i]),x+(i-1)*1.8,z+(i%2?-1:1),nr()*6,1,.8)}],
   ['huehner',3.6,70,'DB',(x,z)=>{for(let i=0;i<5;i++){const a=i*1.25+nr(),q=i?1.4+nr()*1.6:0;steh(i?henneM:hahnM,x+Math.cos(a)*q,z+Math.sin(a)*q,nr()*6,1.3,.4)}streu(x,z,3,6,(a,b)=>inst('blm',a,.03,b,.08,.03,.08,0xe8d890))}],
   ['heu',3.6,46,'B',(x,z)=>{wkHeu(x,z,1+nr()*.3);if(nr()<.6)wkHeu(x+2.6,z+.8,.8)}],
   ['karren',3.4,80,'MBD',(x,z)=>{wkKarren(x,z,zumWeg(x,z)+Math.PI/2)}],
   ['flechtzaun',5.4,30,'DB',(x,z)=>{const r=nr()*3,c=Math.cos(r),s=Math.sin(r);flechtzaun(x-4*c,z+4*s,x+4*c,z-4*s,1);streu(x,z,4,6,(a,b,i)=>blumeI(a,b,i%6))}],
   ['steinmann',2,60,'FW',(x,z)=>{steinmann(x,z,1+nr()*.5);streu(x,z,2,5,(a,b)=>gras(a,b,.6))}],
   ['heide',4.6,18,'FW',(x,z,k)=>{streu(x,z,4.4,16,(a,b,i)=>{if(i%3)heide(a,b,.8+nr()*.4);else blumeI(a,b,[3,4,1][k%3])})}],
   ['wiese',4,20,'MDBF',(x,z,k)=>{const f=k%6;streu(x,z,4,30,(a,b,i)=>{if(i%4)blumeI(a,b,i%7?f:3);else gras(a,b,.6)})}],
   ['busch',2.4,13,ALLE,(x,z)=>{busch(x,z,.9+nr()*.5,[0x3f8a3a,0x2f7a34,0x4a8a3a][Math.floor(nr()*3)]);streu(x,z,2.2,6,(a,b)=>gras(a,b,.5+nr()*.5))}]];
  const KURZ={Hafen:'H',Markt:'M',Dorf:'D',Bauern:'B',Handwerk:'W',Fjord:'F'};
  let k=0;
  for(const[name,r,ab,gb,fn] of T){zaehl[name]=[];const off=nr()*5;for(let z=TORZ+6+off;z<GRENZE.z1;z+=5)for(let x=GRENZE.x0+4+off;x<GRENZE.x1;x+=5){const xx=x+(nr()-.5)*3.6,zz=z+(nr()-.5)*3.6;if(gb.indexOf(KURZ[gebAn(xx,zz)])<0||zaehl[name].some(q=>Math.hypot(q[0]-xx,q[1]-zz)<ab)||!platz(xx,zz,r))continue;fn(xx,zz,k++);belegt.push([xx,zz,r]);zaehl[name].push([xx,zz]);sgMark(xx,zz,r)}}
  window.__fuellen=Object.fromEntries(Object.entries(zaehl).map(e=>[e[0],e[1].length]));
  /* Blumen und Gras an den Wegrändern */
  NETZ.forEach((q,w)=>{for(let i=3;i<q.s.length-3;i+=4){const a=q.s[i-1],b=q.s[i+1],p=q.s[i],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,sd=(i/4+w)%2?1:-1,x=p[0]-(b[1]-a[1])/l*sd*(q.w/2+1),z=p[1]+(b[0]-a[0])/l*sd*(q.w/2+1);
    if(z<TORZ+4||wegAbstand(x,z)<.4||imSee(x,z,1)||ORTE2.some(e=>Math.hypot(e.x-x,e.z-z)<e.r))continue;const g=gebAn(x,z),st=g==='Fjord'||g==='Handwerk';for(let j=0;j<3;j++){const a2=x+(nr()-.5)*1.3,b2=z+(nr()-.5)*1.3;if(j)st&&j===2?steppengras(a2,b2,.7):blumeI(a2,b2,(w+Math.floor(i/24))%6);else gras(a2,b2,.5)}}});
}
/* Einbaum mit Paddlerin oder Paddler (fährt auf dem See) */
function einbaum(par,i){const g=grp(0,0,0,par);const s=cyl(.42,4.2,0x7a5230,0,.32,0,g,true);s.rotation.z=Math.PI/2;s.scale.z=.8;box(3.4,.05,.5,0x4a3220,0,.62,0,g);cone(.42,.6,0x7a5230,2.35,.32,0,g).rotation.z=-Math.PI/2;
  const m=szFig(-.4,0,Math.PI/2,szo(i,{sitzt:1,s:1}),g);m.g.position.y=.05;const p=grp(0,1.3,0,m.g);cyl(.04,1.8,0x8a6038,0,0,.5,p).rotation.x=.4;m.al.rotation.x=-1.2;m.ar.rotation.x=-1.2;bewegt(p,t=>{p.rotation.z=Math.sin(t*2.4+i)*.5});return g}
/* Fjordufer zwischen den Orten: Felsgruppen, Schilf, Reusenpfähle, an Land gezogene Boote, Treibholz */
function wkFjordUfer(){const s=BACHS[0],w=30;if(!s)return;let k=0;
  for(let i=6;i<s.length-6;i+=5){const a=s[i-1],c=s[i+1],dx=c[0]-a[0],dz=c[1]-a[1],L=Math.hypot(dx,dz)||1,nx=dz/L,nz=-dx/L,sg=nx>0?1:-1,ux=nx*sg,uz=nz*sg;
    const bx=s[i][0]+ux*(w/2+2.6),bz=s[i][1]+uz*(w/2+2.6);
    const wx=s[i][0]+ux*(w/2-1.4),wz=s[i][1]+uz*(w/2-1.4),frei=!EXTRAZONEN.some(e=>Math.hypot(wx-e.x,wz-e.z)<e.r+5)&&Math.hypot(wx-8,wz-184)>24&&wz>TORZ+10;
    if(frei&&i%2){if(i%4===1)schilfAm(wx,wz,.6,0,6.28,10);else for(let j=0;j<4;j++){inst('cyl',wx-uz*(j*1.4-2),.9,wz+ux*(j*1.4-2),.08,2.4,.08,0x6a4a32);if(j<3)inst('box',wx-uz*(j*1.4-1.3),.6,wz+ux*(j*1.4-1.3),.05,.5,1.3,0xb89058,Math.atan2(-uz,ux))}}
    if(imSee(bx,bz,.5)||wegAbstand(bx,bz)<4||EXTRAZONEN.some(e=>Math.hypot(bx-e.x,bz-e.z)<e.r+5)||Math.hypot(bx-8,bz-184)<24||bz<TORZ+10)continue;
    const art=k++%4,ry=Math.atan2(-uz,ux);
    if(art===0){fels(bx,bz,1.3);fels(bx+uz*2.2,bz-ux*2.2,.8);schilfAm(bx-ux*1.6,bz-uz*1.6,1.2,0,6.28,8)}
    else if(art===1){wkBootLand(bx+ux*.6,bz+uz*.6,ry+Math.PI/2,k);for(let j=0;j<3;j++)inst('cyl',s[i][0]+ux*(w/2-1.5)-uz*(j*1.6-1.6),.9,s[i][1]+uz*(w/2-1.5)+ux*(j*1.6-1.6),.09,2.2,.09,0x6a4a32)}
    else if(art===2){schilfAm(bx-ux*1.8,bz-uz*1.8,1.8,0,6.28,14);inst('cyl',bx+uz*1.5,.25,bz-ux*1.5,.22,3.2,.22,0xb8a888,ry);kreis(bx+uz*1.5,bz-ux*1.5,.4);busch(bx+ux*2.4,bz+uz*2.4,1)}
    else{fels(bx,bz,.9);busch(bx+ux*2,bz+uz*2,1.1);if(k%3===0)sitz(bx,1.2,bz,ry,0xf2f2f2,1)}}}
function etappe4(){
  /* ---- Sperr-Raster: Wege, Orte, Eingang, Festplatz, Wasser ---- */
  WEGE.forEach(s=>s.forEach(q=>sgMark(q[0],q[1],4.4)));EXTRAZONEN.forEach(e=>sgMark(e.x,e.z,e.r+3));sgMark(8,180,16);sgMark(FEST.x,FEST.z,28);for(let z=TORZ-30;z<TORZ+12;z+=2)sgMark(0,z,6);
  WL.forEach((q,k)=>BACHS[k].forEach(p=>sgMark(p[0],p[1],q.w/2+3.2)));[SEE,TEICH].forEach(E=>{for(let a=0;a<6.283;a+=.1)for(let f=0;f<1;f+=.15)sgMark(E.x+Math.cos(a)*E.rx*f,E.z+Math.sin(a)*E.rz*f,E.rx*.25+3)});
  /* ---- Ufer: Steine, Farn, Schilf; Fische schwimmen ---- */
  BACHS.forEach((s,k)=>{const w=WL[k].w;s.forEach((q,i)=>{if(i%2||i<2)return;const a=s[Math.max(0,i-1)],c=s[Math.min(s.length-1,i+1)],tx=c[0]-a[0],tz=c[1]-a[1],l=Math.hypot(tx,tz)||1,nx=-tz/l,nz=tx/l;[-1,1].forEach(sg=>{const x=q[0]+nx*sg*(w/2+1.1),z=q[1]+nz*sg*(w/2+1.1);if(wegAbstand(x,z)<1.5||EXTRAZONEN.some(e=>Math.hypot(x-e.x,z-e.z)<e.r+1))return;if(nr()<.55)inst('sph',x,.18,z,.4+nr()*.3,.25,.35,0x9aa0a6);if(nr()<.35)farn(q[0]+nx*sg*(w/2+1.8),q[1]+nz*sg*(w/2+1.8),1.1);if(nr()<.3){const h=1.4+nr();inst('con',x,h/2,z,.07,h,.07,0x6a9a4a)}})});
    const B=pendel(s.filter(q=>Math.abs(q[0])<205&&q[1]<196),w>6?1.6:.5);for(let i=0;i<(w>6?7:4);i++){const f=fischK(scene,[0x8aa0a8,0x7a9a8a,0xb8a070][i%3]);f.scale.setScalar(w>6?.5:.36);fahren(f,B,.8+i*.1,i*B.L/7)}
    libelle(s[Math.floor(s.length/3)][0],s[Math.floor(s.length/3)][1],3,1.3,k+1,0x2a9ad8)});
  /* ---- Hafenbucht: Steine und Tang am Ufer, Eiderenten ---- */
  for(let i=0;i<80;i++){const a=nr()*6.283,x=SEE.x+Math.cos(a)*(SEE.rx+1.9),z=SEE.z+Math.sin(a)*(SEE.rz+1.9);if(z>GRENZE.z1-2||wegAbstand(x,z)<2||Math.hypot(x+12,z-186)<14||EXTRAZONEN.some(e=>Math.hypot(x-e.x,z-e.z)<e.r+.5))continue;inst('sph',x,.2,z,.5+nr()*.4,.3,.45,[0x9aa0a6,0x8a8a84,0xa8a49a][i%3]);if(nr()<.3)inst('blm',x+.4,.08,z,.4,.06,.3,0x5a6a2a)}
  for(let i=0;i<3;i++)streif(ente,bahn(Array.from({length:30},(_,j)=>{const a=j/30*6.283;return[SEE.x-6+Math.cos(a)*SEE.rx*(.3+i*.12),SEE.z+Math.sin(a)*SEE.rz*(.3+i*.1)]})),.7,i*6,1.3);
  /* ---- Kleinteile an Haupt- und Rundwegen: Bänke (nur im Park), Steinmännchen, Stümpfe, Körbe, Pfosten mit Fellen ---- */
  (function(){const nahe=(x,z)=>EXTRAZONEN.some(e=>Math.hypot(x-e.x,z-e.z)<e.r+3)||Math.hypot(x-8,z-180)<18;let n=0;
    NETZ.slice(0,1+RINGE.length).forEach((q,w)=>{for(let i=8;i<q.s.length-8;i+=(w?17:12)){const a=q.s[i-2],b=q.s[i+2],p=q.s[i],tx=b[0]-a[0],tz=b[1]-a[1],l=Math.hypot(tx,tz)||1,sd=n%2?1:-1,x=p[0]-tz/l*sd*(q.w/2+1.6),z=p[1]+tx/l*sd*(q.w/2+1.6);n++;
      if(z<TORZ+5||nahe(x,z)||wegAbstand(x,z)<1||imSee(x,z,2)||!sgFrei2(x,z)||colliders.some(c=>Math.hypot(c.x-x,c.z-z)<c.r+1))continue;const rot=Math.atan2(-tz,tx),f=n%7,park=gebAn(x,z)==='Markt';
      if(f===0)park?stammbank(x,z,rot+(sd>0?Math.PI:0)):steinmann(x,z,.9);else if(f===1)stumpf(x,z,.9);else if(f===2){korbS(scene,x,0,z,[0x8a5a32,0xd8302a,0x3a3a8a][n%3],.9);kreis(x,z,.4)}else if(f===3){const g=grp(x,0,z);cyl(.1,2.4,0x6a4a32,0,1.2,0,g,true);box(.06,.9,.7,WK_STOFF[n%8],.12,1.8,0,g).rotation.y=rot;kreis(x,z,.2)}else if(f===4)findlingS(x,z,.8);else{busch(x,z,.9);blumeI(x+.9,z+.4,2)}}})})();
  /* ---- Gruppen zwischen den Orten ---- */
  fuellen();
  /* ---- einzelne Bäume in den Lücken, je Gebiet anders ---- */
  let n=0,t=0;while(n<190&&t++<18000){const x=GRENZE.x0+8+nr()*(GRENZE.x1-GRENZE.x0-16),z=TORZ+6+nr()*(GRENZE.z1-TORZ-22);if(!sgFrei(x,z)||wegAbstand(x,z)<3.5||imSee(x,z,4)||!thFrei(x,z,9))continue;gebBaum(x,z,gebAn(x,z),.85+nr()*.5);n++}
  /* ---- Außenrand: Bäume, dahinter Hügel mit Wald, im Nordosten Berge mit Schnee ---- */
  const ART=[0,0,1,2,2,3,4];
  for(let x=-208;x<=208;x+=7+nr()*5){waldBaum(x,GRENZE.z0+3+nr()*5,ART[Math.floor(nr()*7)],1.2+nr()*.4,false)}
  for(let z=-272;z<=194;z+=7+nr()*5){[-1,1].forEach(s=>{const x=s*(208-nr()*5);if(wegAbstand(x,z)>3&&!BACHS.some(b=>b.some(q=>Math.hypot(q[0]-x,q[1]-z)<9)))gebBaum(x,z,z>TORZ?gebAn(x,z):'Handwerk',1.1+nr()*.5)})}
  for(let x=-90;x<=110;x+=6+nr()*4){if(Math.abs(x-8)<10||imSee(x,197,3))continue;waldBaum(x,196+nr()*3,ART[Math.floor(nr()*7)],1.1+nr()*.3,false)}
  [[-266,-150,60,14,40],[-272,-40,50,18,46],[-260,70,56,12,40],[-90,236,58,12,30],[100,236,54,14,32],[266,80,58,16,44],[-140,-320,70,16,30],[0,-330,60,18,30],[-232,200,50,12,40],[236,200,50,13,40]].forEach(h=>{inst('sphT',h[0],-2,h[1],h[2]*.6,h[3],h[4]*.6,0x5f9a46);for(let i=0;i<14;i++){const a=nr()*6.283,q=Math.sqrt(nr())*.8,x=h[0]+Math.cos(a)*q*h[2]*.55,z=h[1]+Math.sin(a)*q*h[4]*.55,y=h[3]*Math.sqrt(Math.max(0,1-q*q))-3,s=1.8+nr()*.8;if(nr()<.5){inst('cyl',x,y+1.2*s,z,.3*s,2.4*s,.3*s,0x5a3a26);inst('con',x,y+4*s,z,2.4*s,5*s,2.4*s,0x2a5e3a)}else{inst('cyl',x,y+1.5*s,z,.4*s,3*s,.4*s,0x6a4a30);inst('sph',x,y+5*s,z,2.8*s,2.2*s,2.8*s,0x3f8a3a)}}});
  /* Berge mit Schneekappen: steile Fjordwände im Westen, Berge im Norden und Nordosten */
  [[290,-250,70,70],[200,-340,60,58],[330,-130,55,52],[90,-360,50,46],[-60,-370,46,40],[-290,-90,60,74],[-300,60,58,66],[-280,180,46,48],[-310,-240,70,80],[-200,-330,60,62]].forEach(b=>{inst('con',b[0],b[3]/2-2,b[1],b[2],b[3],b[2]*.8,0x7a8a78);inst('con',b[0],b[3]*.82,b[1],b[2]*.38,b[3]*.4,b[2]*.3,0xf2f4f6);inst('con',b[0]-b[2]*.3,b[3]*.3,b[1]+b[2]*.3,b[2]*.6,b[3]*.6,b[2]*.5,0x6a7a62)});
  /* Kulisse im Norden (hinter dem Tor) */
  t=0;n=0;while(n<60&&t++<6000){const x=GRENZE.x0+8+nr()*(GRENZE.x1-GRENZE.x0-16),z=GRENZE.z0+8+nr()*(TORZ-GRENZE.z0-12);if(!sgFrei(x,z)||!thFrei(x,z,7))continue;waldBaum(x,z,[1,2,0,5][Math.floor(nr()*4)],1,Math.abs(x)<70);n++}
  /* ferne Bäume hinter der Grenze (ohne Hindernis) */
  for(let i=0;i<60;i++){const a=nr()*6.283,rx=232+nr()*30,x=Math.cos(a)*rx,z=-40+Math.sin(a)*rx*1.15;if(Math.abs(x)<214&&z>-278&&z<214)continue;const s=1.6+nr()*.8;if(nr()<.6){inst('cyl',x,1.2*s,z,.3*s,2.4*s,.3*s,0x5a3a26);inst('con',x,4*s,z,2.4*s,5*s,2.4*s,0x2a5e3a)}else{inst('cyl',x,1.5*s,z,.4*s,3*s,.4*s,0x6a4a30);inst('sph',x,5*s,z,2.8*s,2.2*s,2.8*s,0x3f8a3a)}}
  /* ---- Unterwuchs (locker, nur abseits der Wege) ---- */
  const zuf=(fn,anz,geb)=>{let k=0,tt=0;while(k<anz&&tt++<anz*14){const x=GRENZE.x0+6+nr()*(GRENZE.x1-GRENZE.x0-12),z=TORZ+5+nr()*(GRENZE.z1-TORZ-14);if(!sgFrei(x,z)||wegAbstand(x,z)<1.5||imSee(x,z,1.5))continue;if(geb&&geb.indexOf(gebAn(x,z))<0)continue;fn(x,z);k++}};
  zuf((x,z)=>farn(x,z,1+nr()*.5),130,['Fjord','Dorf','Handwerk']);zuf((x,z)=>steppengras(x,z,.7+nr()*.6),160,['Fjord','Handwerk','Hafen']);zuf((x,z)=>gras(x,z,.6+nr()*.5),420);zuf((x,z)=>blumeI(x,z),380);zuf((x,z)=>busch(x,z,.7+nr()*.4),90);zuf((x,z)=>heide(x,z,1),140,['Fjord','Handwerk'])}
/* ==================== Etappe 5: Bewegung, Menschen, Tiere, Finale ==================== */
function wandelt(B,v,ph,o,stein){const w=grp(0,0,0);const m=wkFig(0,0,Math.PI/2,Object.assign({s:1.25},o),w);
  vmVerschm(m.bl);m.bl.userData.frei=1;vmVerschm(m.br);m.br.userData.frei=1;vmVerschm(m.g);
  w.userData.anim=t=>{const q=Math.sin(t*6+ph)*.7;m.bl.rotation.x=q;m.br.rotation.x=-q};fahren(w,B,v,ph*B.L/6.3);return w}
function etappe5(){
  /* ---- Wolken ---- */
  for(let i=0;i<8;i++){const g=grp(0,48+nr()*10,0);for(let k=0;k<2;k++)sph(1,0xffffff,(k-.5)*4+nr()*2,nr()*1.5,(nr()-.5)*4,g,5+nr()*2,2+nr(),3+nr()*2);const x0=nr()*640,z=-260+nr()*440,v=1.2+nr()*1.4;bewegt(g,t=>{g.position.x=((x0+t*v)%640+640)%640-320;g.position.z=z})}
  /* ---- Vögel am Himmel ---- */
  [[-100,80,30,12,0,.3,0],[90,-60,34,13,2,.28,1],[-60,-120,28,11,4,.33,2],[110,60,26,14,1,.35,3],[0,0,40,15,3,.25,4],[-130,-20,24,10,5,.32,0],[150,-150,30,16,2,.3,2]].forEach(f=>flieger(f[0],f[1],f[2],f[3],f[4],f[5],SV[f[6]][0],SV[f[6]][1]));
  /* ---- Wege für Figuren und Tiere ---- */
  const NS=NETZ.slice(0,1+RINGE.length).map(q=>q.s.filter(p=>p[1]>TORZ+4&&p[1]<GRENZE.z1-8));
  const hw=z0=>NS[0].filter(q=>q[1]<=z0[0]&&q[1]>=z0[1]),rg=(i,a,b)=>NS[i+1].slice(Math.floor(a*NS[i+1].length),Math.floor(b*NS[i+1].length));
  /* Wikingerinnen und Wikinger unterwegs auf allen Wegen (mit Körben, manche Kinder) */
  let k=0;NS.forEach((r,i)=>{if(r.length<8)return;const B=pendel(r,i?1.1:1.3);const anz=i===0?5:(r.length>110?2:1);for(let j=0;j<anz;j++){wandelt(B,1.5+((k+j)%3)*.35,j*6.283/anz+i*.7,wko(k*3+j,{korb:(k+j)%3===0}));k++}});
  /* Katze Frida läuft auf dem Hauptweg nahe dem Eingang */
  (function(){const E=pendel(hw([158,110]),2.4);const w=grp(0,0,0),q=fridaM(w);q.scale.setScalar(1.5);w.userData.anim=t=>{if(q.userData.anim)q.userData.anim(t)};fahren(w,E,1.4,E.L*.35)})();
  /* ---- Tiere streifen umher ---- */
  streif(hundM,pendel(rg(0,.2,.8),1.4),1.6,2,1.1);streif(p=>katzeM(p,0x3a3a3e),pendel(rg(4,.1,.6),1.2),1.3,3,1.6);streif(gansM,pendel(rg(5,.2,.7),1.1),.9,1,1);streif(gansM,pendel(rg(5,.25,.75),1.5),.9,4,.9);
  streif(henneM,pendel(rg(6,.1,.5),.8),.8,0,1.3);streif(haseM,pendel(rg(10,0,.6),.6),1.8,8,1.3);streif(fuchsM,pendel(rg(11,0,1),.7),1.6,4,1.1);streif(p=>rehM(p,false),pendel(rg(12,.2,.9),.9),1,0,1.05);
  streif(eichM,pendel(rg(3,0,1),1.6),2.2,0,2.2);streif(p=>pferdM(p,0x8a5a32,0x3a2a1a),pendel(rg(7,.2,.6),1.8),1.2,1,.9);streif(p=>wkSchafM(p),pendel(rg(8,.1,.6),1.4),.8,2,1);
  /* Möwen über Bucht und Fjord */
  [[-50,180,20,14,0,.3],[-150,60,24,16,2,.28],[-175,-120,22,15,4,.33]].forEach(f=>flieger(f[0],f[1],f[2],f[3],f[4],f[5],0xf4f4f4,0x9aa0a6));
  /* ---- Schmetterlinge und Bienen ---- */
  [[-40,120,0xf6d030],[50,130,0xf08a2a],[-100,40,0xffffff],[120,80,0xf6d030],[140,-20,0xf08a2a],[100,-120,0xffffff],[-80,-140,0xf6d030],[-130,-40,0xf08a2a],[-20,-60,0xffffff],[60,30,0xf6d030],[30,110,0xf47ab0],[-40,110,0xffffff],[0,-180,0xf6d030],[160,-90,0xf47ab0]].forEach((f,i)=>{falter(f[0],f[1],5,1.5+(i%3)*.4,i*1.7,f[2]);if(i%3===0)falter(f[0]+3,f[1]-2,4,1.9,i+1,0xf47ab0)});
  [[-30,150],[30,150],[-40,-20],[40,-90],[100,-40],[-60,-140]].forEach((p,i)=>biene(p[0],p[1],2.5,1.5,i,i%2===1));
  /* ---- Glühwürmchen am Abend (erscheinen beim Finale) ---- */
  (function(){const N=220,pos=new Float32Array(N*3),bas=[];for(let i=0;i<N;i++){const x=(nr()-.5)*120,z=-266+nr()*80,y=.6+nr()*6;bas.push([x,y,z,nr()*6,.3+nr()*.5]);pos.set([x,y,z],i*3)}
    const c=document.createElement('canvas');c.width=c.height=32;const cx=c.getContext('2d'),gr=cx.createRadialGradient(16,16,0,16,16,16);gr.addColorStop(0,'rgba(255,255,220,1)');gr.addColorStop(.4,'rgba(230,255,170,.7)');gr.addColorStop(1,'rgba(230,255,170,0)');cx.fillStyle=gr;cx.fillRect(0,0,32,32);
    const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));const pm=new THREE.PointsMaterial({color:0xf0ffd0,size:1.6,map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:0}),pt=new THREE.Points(geo,pm);pt.frustumCulled=false;pt.visible=false;scene.add(pt);
    lebendig.push({o:{userData:{anim:t=>{const a=(typeof abend==='number')?abend:0;pt.visible=a>.05;if(!pt.visible)return;pm.opacity=Math.min(1,a)*(.75+Math.sin(t*3)*.25);for(let i=0;i<N;i++){const b=bas[i];pos[i*3]=b[0]+Math.sin(t*b[4]+b[3])*2.5;pos[i*3+1]=b[1]+Math.sin(t*b[4]*1.7+b[3])*.8;pos[i*3+2]=b[2]+Math.cos(t*b[4]+b[3])*2.5}geo.attributes.position.needsUpdate=true}}},ph:0})})();
}
/* Parade beim Finale: Katze Frida, Wikinger mit Trommeln, Kinder, Schaf, Ziege, Gans, Pferd, Hund */
function paradeBauen(){const W=p=>{const g=fridaM(p);g.scale.setScalar(2.6);return g},S=(i,tr)=>p=>{const w=grp(0,0,0,p);const m=wkFig(0,0,Math.PI/2,wko(i),w);if(tr){const d=grp(0,-.7,.35,m.ar);cyl(.3,.5,0x8a6038,0,0,0,d);cyl(.31,.04,0xe8d8b0,0,.26,0,d);m.al.rotation.x=-1.4}return w};
  const liste=[[W,1],[S(0,1),1],[S(1,0),1],[S(4,0),1],[p=>wkSchafM(p),1],[S(2,1),1],[S(9,0),1],[p=>pferdM(p,0x8a5a32,0x3a2a1a),.75],[S(3,0),1],[p=>ziegeM(p),1],[S(6,1),1],[gansM,1.2],[hundM,1.1]];
  liste.forEach((f,i)=>{const o=f[0](scene);o.position.set(-20-i*3.8,0,FEST.z+2);o.scale.multiplyScalar(f[1]);parade.push({o,i})})}
function bewegteVerschmelzen(){if(typeof ausgang==='object'&&ausgang.fl)ausgang.fl.forEach(f=>{f.userData.frei=1});const snap=()=>{const M=new Map();scene.traverse(o=>{const m=o.material,e=m&&!Array.isArray(m)?m:null;M.set(o,[o.position.x,o.position.y,o.position.z,o.rotation.x,o.rotation.y,o.rotation.z,o.scale.x,o.scale.y,o.scale.z,o.visible?1:0,e&&e.color?e.color.getHex():0,e?e.opacity:1,e&&e.emissive?e.emissive.getHex():0].join(','))});return M};
  const A=snap();[.31,1.73,3.9,6.27,11.3,17.9].forEach(t=>lebendig.forEach(l=>{try{if(l.o.userData.anim)l.o.userData.anim(t+l.ph)}catch(e){}}));
  const B=snap();let n=0;B.forEach((v,o)=>{if(A.has(o)&&A.get(o)!==v&&!o.userData.keep&&!o.userData.anim){o.userData.frei=1;n++}});
  const L=[];scene.traverse(o=>{if(o!==scene&&!o.isMesh&&o.userData&&(o.userData.keep||o.userData.anim||o.userData.frei)){let d=0;for(let a=o;a;a=a.parent)d++;L.push([d,o])}});
  L.sort((a,b)=>b[0]-a[0]).forEach(q=>vmVerschm(q[1]));
  /* kleine bewegte Teile weit weg von der Spielfigur nicht zeichnen (wie FERNLEBEN der Engine) */
  scene.updateMatrixWorld(true);const schon=new Set();lebendig.forEach(l=>{if(l.o&&l.o.isObject3D)schon.add(l.o)});const R=[],bx=new THREE.Box3(),sp=new THREE.Sphere();
  L.forEach(q=>{const o=q[1];for(let a=o.parent;a&&a!==scene;a=a.parent)if(a.userData&&(a.userData.keep||a.userData.anim||a.userData.frei)||schon.has(a))return;if(schon.has(o))return;bx.setFromObject(o);if(bx.isEmpty())return;bx.getBoundingSphere(sp);if(sp.radius>2.5||o.userData.fahrt)return;o.userData.fernR=1;const f={o,x:sp.center.x,z:sp.center.z,fern:true};let ext=o.visible;Object.defineProperty(o,'visible',{configurable:true,get(){return ext&&f.fern},set(v){ext=v}});R.push(f)});
  let ti=0;lebendig.push({o:{userData:{anim:()=>{if(++ti%6)return;const px=spieler.position.x,pz=spieler.position.z,w=(dist>35?FERNLEBEN:85);R.forEach(r=>{r.fern=Math.hypot(r.x-px,r.z-pz)<w})}}},ph:0});return [n,R.length]}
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
FARBEN={boden:0x7fae52,pfad:0xcdb88c,platz:0xd8c8a0,gehege:0x8fb860};
etappe1();
/* Gebiete: ein Fehler in einem Gebiet hält die anderen nicht auf (Meldung in der Konsole) */
['etappeHafen','etappeMarkt','etappeDorf','etappeBauern','etappeHandwerk','etappeFjord','etappe4','wkFjordUfer','etappe5'].forEach(n=>{if(typeof window[n]==='function'){try{window[n]()}catch(e){console.error('Fehler in '+n+':',e)}}});
spotWasser();
instFlush();
kleinteileVereinfachen();
bewegteVerschmelzen();
personenZellen();
window.__weltTeile=new Set(scene.children);
}
