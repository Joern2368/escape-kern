/* Welt: Dino-Park und Urzeit (Kennwort urzeit). Fest, gehostet. Enthält nur Daten und Bauanleitungen; die Engine (engine.js) ruft weltBauen() auf. */
/* Zeitreise von Süden nach Norden: Forscherlager heute, Urmeer, Landgang, Trias, Jura, Kreide, Erdgewalten, Eiszeit und Steinzeit. Sommer, grün (die Eiszeit ist eine grüne Grassteppe). */
/* Fachlich: Menschen und Dinosaurier lebten nie gleichzeitig. In den Dino-Gebieten sind nur heutige Parkbesucher und Forschende. Friedlich: kein Jagen, keine Waffen, keine Totenköpfe. */
/* Schilder: keine Hinweisschilder. Nur Ausgang, Geschafft!, Spielname und Zahlen-Schilder der Rätsel. */
const SCHILDER=['Ausgang','Geschafft!'];
const WEGMAX=0;
const MASKOTTCHEN='Dreihorn Trixi';
const START={x:0,z:144};
const VERTEXFARBEN=true,MERGEZELLE=70,FERNBESUCHER=70,FERNLEBEN=80;
const ZOOMMAX=45;
const PITCHSTART=.5;
const WELTORT='im Dino-Park';
/* Sammelstücke: mögliche Verstecke der 5 Edelsteine (abseits der Wege). Gefunden und geprüft mit werkzeuge/_verstecke.js; die Engine lost je Spiel 5 aus. */
const SAMMELPOOL=[{x:-89,z:127,ort:'Urmeer-Lagune'},{x:-32,z:131,ort:'Parktor mit Forscherzelten'},{x:-134,z:109,ort:'Ammoniten-Riff'},{x:-66,z:87,ort:'Panzerfisch-Bucht'},{x:-119,z:54,ort:'Trilobiten-Becken'},
  {x:97,z:50,ort:'Steinkohlewald'},{x:75,z:8,ort:'Segelechsen-Felsen'},{x:120,z:-17,ort:'Paddelsaurier-See'},{x:-143,z:-37,ort:'Stegosaurus-Lichtung'},{x:130,z:-61,ort:'Dickkopf-Hügel'},
  {x:-96,z:-123,ort:'Meteoritenkrater'},{x:-5,z:-132,ort:'Geysirfeld'},{x:81,z:-136,ort:'Vulkan'},{x:-130,z:-157,ort:'Mammutsteppe'},{x:-25,z:-179,ort:'Steinzeitlager'},
  {x:60,z:-177,ort:'Bärenhöhle'},{x:-65,z:-24,ort:'Langhals-Tal'},{x:39,z:118,ort:'Fossilien-Museum'},{x:-86,z:-172,ort:'Säbelzahn-Felsen'},{x:125,z:110,ort:'Gesteinsschichten-Steinbruch'},
  {x:-123,z:8,ort:'Panzerechsen-Tümpel'},{x:24,z:-87,ort:'Segelrücken-Fluss'},{x:-138,z:-110,ort:'Panzersaurier-Hain'},{x:-55,z:-102,ort:'Dickicht der Federsaurier'},{x:119,z:-167,ort:'Bilderhöhle'}];
const BEREICHE={};
/* 40 Orte in Themengruppen. r = freizuhaltender Kern (Engine), R = Platzbedarf (Landschaft) */
const EXTRAZONEN=[
  {name:'Parktor mit Forscherzelten',x:-32,z:132,r:9,R:12},{name:'Zeitstrahl-Platz',x:-12,z:96,r:9,R:12},{name:'Fossilien-Museum',x:50,z:112,r:11,R:14},{name:'Ausgrabungsfeld',x:108,z:136,r:11,R:14},
  {name:'Präparier-Werkstatt',x:82,z:80,r:9,R:12},{name:'Gesteinsschichten-Steinbruch',x:134,z:102,r:10,R:13},
  {name:'Urmeer-Lagune',x:-80,z:124,r:12,R:15},{name:'Ammoniten-Riff',x:-136,z:104,r:9,R:12},{name:'Trilobiten-Becken',x:-118,z:50,r:9,R:12},{name:'Panzerfisch-Bucht',x:-60,z:98,r:10,R:13},
  {name:'Landgang-Ufer',x:46,z:40,r:8,R:11},{name:'Steinkohlewald',x:96,z:50,r:10,R:13},{name:'Riesenlibellen-Sumpf',x:136,z:26,r:10,R:13},{name:'Segelechsen-Felsen',x:84,z:14,r:9,R:12},
  {name:'Plateosaurus-Wiese',x:-52,z:17,r:10,R:13},{name:'Panzerechsen-Tümpel',x:-134,z:8,r:10,R:13},
  {name:'Langhals-Tal',x:-82,z:-24,r:15,R:18},{name:'Stegosaurus-Lichtung',x:-134,z:-44,r:11,R:14},{name:'Allosaurus-Revier',x:-134,z:-82,r:10,R:13},{name:'Urvogel-Wald',x:55,z:-14,r:9,R:12},
  {name:'Fischsaurier-Bucht',x:93,z:-34,r:10,R:13},{name:'Paddelsaurier-See',x:134,z:-12,r:12,R:15},
  {name:'T-Rex-Felsen',x:-40,z:-56,r:12,R:15},{name:'Dreihorn-Weide',x:-84,z:-92,r:11,R:14},{name:'Nestkolonie',x:-12,z:-96,r:9,R:12},{name:'Panzersaurier-Hain',x:-146,z:-120,r:9,R:12},
  {name:'Entenschnabel-Ufer',x:80,z:-65,r:10,R:13},{name:'Dickkopf-Hügel',x:134,z:-50,r:9,R:12},{name:'Dickicht der Federsaurier',x:-47,z:-110,r:9,R:12},{name:'Flugsaurier-Klippe',x:140,z:-96,r:11,R:14},
  {name:'Segelrücken-Fluss',x:23,z:-74,r:10,R:13},
  {name:'Vulkan',x:96,z:-130,r:14,R:17},{name:'Geysirfeld',x:2,z:-123,r:10,R:13},{name:'Meteoritenkrater',x:-96,z:-124,r:10,R:13},
  {name:'Mammutsteppe',x:-138,z:-166,r:12,R:15},{name:'Wollnashorn-Wiese',x:-60,z:-149,r:10,R:13},{name:'Säbelzahn-Felsen',x:-98,z:-172,r:10,R:13},{name:'Bärenhöhle',x:70,z:-169,r:11,R:14},
  {name:'Bilderhöhle',x:134,z:-165,r:10,R:13},{name:'Steinzeitlager',x:-24,z:-171,r:9,R:12}
];
const SEITENWEGE=[];
const WEGBOGEN=26; /* stark geschwungener Hauptweg */
const GRENZE={x0:-180,x1:180,z0:-234,z1:160};
const TORZ=-190, FEST={x:0,z:-212};
let FARBEN,ausgang;
const BPTS=[[0,146],[0,100],[0,60],[0,20],[0,-20]];
const GRAS=0x7fba4c,GRUEN1=0x3f8f3a,GRUEN2=0x56a83e,GRUEN3=0x2f7436,GRUEN4=0x7cb83c,STAMM=0x7a5232,STAMM2=0x5e3e26,HOLZ=0xa8743e,HOLZ2=0x7a5028,HOLZ3=0x4a3018,HELLHOLZ=0xd4a86a,
  STEIN=0x9c968c,STEIN2=0x7e786e,STEIN3=0xb8b0a0,SAND=0xe6d29c,ERDE=0xa87c4e,KNOCHEN=0xe8dcc0,WEISSW=0xffffff,CREME=0xf4e6c8,DUNKEL=0x2c2a30,METALL=0x8a94a4,
  ROTW=0xd0402e,BLAUW=0x2f70c4,GELBW=0xffcc2e,ORANGEW=0xee7c22,LILAW=0x8a5cc8,TUERKIS=0x1fa6a8,ROSA=0xe8709a,LAVA=0xff6a14,LAVA2=0xffc22a;
const BUNT=[ROTW,BLAUW,GELBW,TUERKIS,ORANGEW,LILAW,0x3c9a52,ROSA];
const HAUT=[0xf1c9a0,0xd9a77a,0x8a5a3a,0xe8b98f,0x6b4226,0xf1c9a0];
const HAARE=[0x6b4626,0xe8c24a,0x2a1d14,0xb5651d,0x1b1410,0x8a5a32];
const STILE=['kurz','zoepfe','pferd','locken','dutt','brille'];
/* ==================== Grundhelfer (bewährt aus dem Weihnachtsdorf) ==================== */
const nr=()=>rnd();
const dk=(c,f)=>new THREE.Color(c).multiplyScalar(f).getHex();
const ZN=n=>EXTRAZONEN.find(e=>e.name===n);
const GC={};
function gK(k,fn){return GC[k]||(GC[k]=fn())}
function ring(R,t,c,x,y,z,par,bogen,seg){const g=gK('t'+R+'_'+t+'_'+(bogen||0)+'_'+(seg||0),()=>new THREE.TorusGeometry(R,t,4,seg?Math.max(8,seg-4):14,bogen||Math.PI*2));const m=new THREE.Mesh(g,mat(c));m.position.set(x,y,z);(par||scene).add(m);return m}
function liegend(m){m.rotation.x=Math.PI/2;return m}
function teilG(geo,c,x,y,z,sx,sy,sz,par,cast){const m=new THREE.Mesh(geo,mat(c));m.position.set(x,y,z);m.scale.set(sx,sy,sz);if(cast)m.castShadow=true;(par||scene).add(m);return m}
function tonnendach(w,h,d,c,x,y,z,par){const g=gK('tonne',()=>{const q=new THREE.CylinderGeometry(1,1,1,12,1,false,0,Math.PI);q.rotateZ(Math.PI/2);return q});return teilG(g,c,x,y,z,w,h,d/2,par,true)}
function halbkugel(r,h,c,x,y,z,par){const g=gK('halb',()=>new THREE.SphereGeometry(1,16,6,0,Math.PI*2,0,Math.PI/2));return teilG(g,c,x,y,z,r,h,r,par,true)}
const gScheibe=new THREE.CylinderGeometry(1,1,1,24);
function scheibeW(r,h,c,x,y,z,par){const m=teilG(gScheibe,c,x,y,z,r,h,r,par);m.receiveShadow=true;return m}
const LM=new THREE.MeshBasicMaterial({vertexColors:true});
function lgeo(form,c){return gK('l'+form+c,()=>{const q=(form==='box'?new THREE.BoxGeometry(1,1,1):form==='scheibe'?new THREE.CylinderGeometry(1,1,1,12):new THREE.SphereGeometry(1,7,5));const n=q.attributes.position.count,a=new Float32Array(n*3),f=new THREE.Color(c);for(let i=0;i<n;i++){a[i*3]=f.r;a[i*3+1]=f.g;a[i*3+2]=f.b}q.setAttribute('color',new THREE.BufferAttribute(a,3));return q})}
function licht(r,c,x,y,z,par,sx,sy,sz){const m=new THREE.Mesh(lgeo('sph',c),LM);m.position.set(x,y,z);m.scale.set(r*(sx||1),r*(sy||1),r*(sz||1));(par||scene).add(m);return m}
function lbox(w,h,d,c,x,y,z,par){const m=new THREE.Mesh(lgeo('box',c),LM);m.position.set(x,y,z);m.scale.set(w,h,d);(par||scene).add(m);return m}
function lscheibe(r,h,c,x,y,z,par){const m=new THREE.Mesh(lgeo('scheibe',c),LM);m.position.set(x,y,z);m.scale.set(r,h,r);(par||scene).add(m);return m}
/* Teile eines Objekts zu wenigen Blöcken zusammenfassen (bewegte Untergruppen mit userData.frei bleiben) */
const VMAT2=new THREE.MeshLambertMaterial({vertexColors:true});
function blockGeo(L,vc){let nv=0,ni=0;L.forEach(e=>{nv+=e.attributes.position.count;ni+=e.index?e.index.count:e.attributes.position.count});const P=new Float32Array(nv*3),N=new Float32Array(nv*3),C=vc?new Float32Array(nv*3):null,I=new Uint32Array(ni);let vo=0,io=0;
  L.forEach(e=>{const c=e.attributes.position.count;P.set(e.attributes.position.array,vo*3);N.set(e.attributes.normal.array,vo*3);if(C)C.set(e.attributes.color.array,vo*3);if(e.index){const ix=e.index.array;for(let j=0;j<ix.length;j++)I[io+j]=ix[j]+vo;io+=ix.length}else{for(let j=0;j<c;j++)I[io+j]=vo+j;io+=c}vo+=c;e.dispose()});
  const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(P,3));G.setAttribute('normal',new THREE.BufferAttribute(N,3));if(C)G.setAttribute('color',new THREE.BufferAttribute(C,3));G.setIndex(new THREE.BufferAttribute(I,1));return G}
function vmVerschm(g){g.updateMatrixWorld(true);const inv=new THREE.Matrix4().copy(g.matrixWorld).invert(),gr={},alt=[];
  g.traverse(m=>{if(m===g||!m.isMesh||!m.visible)return;const mt=m.material;if(Array.isArray(mt)||mt.map)return;for(let o=m;o&&o!==g;o=o.parent){if(o.userData&&(o.userData.anim||o.userData.keep||o.userData.frei))return}
    const ge=m.geometry.clone();ge.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv,m.matrixWorld));const neu=mt.isMeshLambertMaterial&&!mt.vertexColors&&!mt.transparent,vc=neu||!!mt.vertexColors;
    if(neu){const n=ge.attributes.position.count,a=new Float32Array(n*3);for(let i=0;i<n;i++){a[i*3]=mt.color.r;a[i*3+1]=mt.color.g;a[i*3+2]=mt.color.b}ge.setAttribute('color',new THREE.BufferAttribute(a,3))}
    const zm=neu?VMAT2:mt,k=zm.uuid+'|'+(m.castShadow?1:0);(gr[k]=gr[k]||{mt:zm,vc,c:m.castShadow,l:[]}).l.push(ge);alt.push(m)});
  for(const k in gr){const q=gr[k],mm=new THREE.Mesh(blockGeo(q.l,q.vc),q.mt);mm.castShadow=q.c;g.add(mm)}
  alt.forEach(m=>{if(m.parent)m.parent.remove(m)})}
function vm(g){for(let i=1;i<arguments.length;i++){vmVerschm(arguments[i]);arguments[i].userData.frei=1}vmVerschm(g);return g}
function leben(g,fn,ph){g.userData.keep=1;g.userData.anim=fn;lebendig.push({o:g,ph:ph==null?nr()*6:ph});return g}
function dreh(g,v,achse){vm(g);return leben(g,t=>{g.rotation[achse||'y']=t*v})}
function bahn(P){const C=[0];for(let i=1;i<=P.length;i++){const a=P[i-1],b=P[i%P.length];C.push(C[i-1]+Math.hypot(b[0]-a[0],b[1]-a[1]))}const L=C[P.length];
  return{L,at:u=>{u=((u%L)+L)%L;if(!(u<L))u=0;let lo=0,hi=P.length;while(hi-lo>1){const m=(lo+hi)>>1;if(C[m]<=u)lo=m;else hi=m}const a=P[lo],b=P[(lo+1)%P.length],f=(u-C[lo])/((C[lo+1]-C[lo])||1);return[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,b[0]-a[0],b[1]-a[1]]}}}
function pendel(s,o,rund){const n=s.length,q=i=>{const a=s[Math.max(0,i-1)],b=s[Math.min(n-1,i+1)];let tx=b[0]-a[0],tz=b[1]-a[1];const l=Math.hypot(tx,tz)||1;return[-tz/l,tx/l]};const P=[];
  /* rund: halbrunde Wendebögen an beiden Enden */
  const kappe=(i,vz)=>{if(!rund)return;const v=q(i),tx=v[1],tz=-v[0];for(let k=1;k<10;k++){const a=k/10*Math.PI,c=Math.cos(a)*vz,sn=Math.sin(a)*vz;P.push([s[i][0]+v[0]*o*c+tx*o*sn,s[i][1]+v[1]*o*c+tz*o*sn])}};
  for(let i=0;i<n;i++){const v=q(i);P.push([s[i][0]+v[0]*o,s[i][1]+v[1]*o])}kappe(n-1,1);for(let i=n-1;i>=0;i--){const v=q(i);P.push([s[i][0]-v[0]*o,s[i][1]-v[1]*o])}kappe(0,-1);return bahn(P)}
function ohneSchatten(g){g.traverse(m=>{m.castShadow=false});return g}
function fahren(g,B,v,ph,fn){g.userData.keep=1;const f=t=>{const p=B.at(t*v+ph);g.position.x=p[0];g.position.z=p[1];g.rotation.y=Math.atan2(-p[3],p[2]);if(fn)fn(t)};g.userData.anim=f;f(0);lebendig.push({o:g,ph:0});return g}
function spl(pts,st){const n=pts.length,s=[];for(let i=0;i<n-1;i++){const p0=pts[Math.max(0,i-1)],p1=pts[i],p2=pts[i+1],p3=pts[Math.min(n-1,i+2)],k=Math.max(2,Math.ceil(Math.hypot(p2[0]-p1[0],p2[1]-p1[1])/(st||2.5)));
  for(let j=0;j<k;j++){const t=j/k,t2=t*t,t3=t2*t,f=(a,b,c,d)=>.5*((2*b)+(-a+c)*t+(2*a-5*b+4*c-d)*t2+(-a+3*b-3*c+d)*t3);s.push([f(p0[0],p1[0],p2[0],p3[0]),f(p0[1],p1[1],p2[1],p3[1])])}}s.push(pts[n-1]);return s}
const DS=[]; /* Bauten, die niedrig werden, wenn sie die Spielfigur verdecken */
function wandMerken(wg,alles,kaesten){DS.push({o:wg,k:kaesten,x:(alles.min.x+alles.max.x)/2,z:(alles.min.z+alles.max.z)/2})}
function durchsichtStart(){const ray=new THREE.Ray(),ziel=new THREE.Vector3(),tr=new THREE.Vector3();
  /* Nachlauf: nach dem letzten Treffer bleibt ein Bau noch kurz niedrig und wird so lange breiter geprüft (kein Flackern) */
  const NORMAL=[-.5,0,.5],BREIT=[-2.4,-1.5,-.75,0,.75,1.5,2.4];
  lebendig.push({o:{userData:{anim:t=>{const cx=camera.position.x,cz=camera.position.z,p=spieler.position;DS.forEach(w=>{const nah=Math.hypot(w.x-cx,w.z-cz)<(w.weit||150);if(!nah){w.o.visible=false;w.bis=0;return}let hit=false;const tief=w.bis>t&&w.bis-t<2;
    if(Math.abs(w.x-p.x)<30&&Math.abs(w.z-p.z)<(w.reich||32)){for(const y of [.5,1.6,2.8]){for(const dx of tief?BREIT:NORMAL){ziel.set(p.x+dx,y,p.z).sub(camera.position);const l=ziel.length();ray.set(camera.position,ziel.divideScalar(l));if(w.k.some(k=>ray.intersectBox(k,tr)&&tr.distanceTo(camera.position)<l-.3)){hit=true;break}}if(hit)break}
      if(!hit&&w.kam){const r=w.kam+(tief?1:0);hit=w.k.some(k=>Math.hypot(Math.max(k.min.x-cx,0,cx-k.max.x),Math.max(k.min.z-cz,0,cz-k.max.z))<r)}}
    if(hit)w.bis=t+(w.nach||1.1);const low=hit||tief;
    if(w.weg){w.o.visible=!low;return}w.o.visible=true;
    /* nie stauchen: was im Weg steht, wird durchsichtig (nichts schwebt dann in der Luft) */
    const soll=low?(w.f||.2):1;if(w.deck!==soll){w.deck=Math.abs(soll-w.deck)<.03?soll:w.deck+(soll-w.deck)*.25;const durch=w.deck<.999;w.m.forEach(m=>{m.opacity=w.deck*m.userData.voll;m.transparent=durch||m.userData.glas;m.depthWrite=!durch&&!m.userData.glas})}})}}},ph:0})}
function rohr(g,a,b,r,farbe){const d=new THREE.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]),L=d.length(),m=cyl(r,L,farbe,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,g);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.multiplyScalar(1/L));return m}
function sichtweite(){let L=null;lebendig.push({o:{userData:{anim:()=>{if(!L){L=[];scene.children.forEach(m=>{if(!m.isMesh||m.isInstancedMesh||m.userData.keep)return;const t=m.material;if(t!==window.__VMAT&&t!==LM&&t!==WASSER&&t!==VMAT2)return;if(!m.geometry.boundingSphere)m.geometry.computeBoundingSphere();const s=m.geometry.boundingSphere;if(s.radius<90)L.push({m,x:s.center.x,z:s.center.z,r:s.radius})})}
    const cx=camera.position.x,cz=camera.position.z;L.forEach(c=>{const v=Math.hypot(c.x-cx,c.z-cz)-c.r<168;if(c.m.visible!==v)c.m.visible=v})}}},ph:0})}
/* Durchsicht für Bauten und Felsen: Steht etwas zwischen Kamera und Spielfigur, wird es durchsichtig (f = Rest-Deckkraft) oder ausgeblendet (weg: Decken, Namensband).
   Tiere kommen nie in eine solche Gruppe. */
function verdeck(o,opt){opt=opt||{};o.userData.keep=1;o.updateWorldMatrix(true,true);const k=[],alles=new THREE.Box3().setFromObject(o);
  o.traverse(m=>{if(!m.isMesh)return;const b=new THREE.Box3().setFromObject(m);if(b.max.y>1.2&&Math.max(b.max.x-b.min.x,b.max.y-b.min.y,b.max.z-b.min.z)>.45)k.push(b);let frei=false;for(let q=m;q&&q!==o;q=q.parent)if(q.userData.anim||q.userData.keep||q.userData.frei)frei=true;if(!frei&&m.material.isMeshLambertMaterial&&!m.material.transparent)m.castShadow=true});
  vm(o);const M=new Map();if(!opt.weg)o.traverse(m=>{if(!m.isMesh)return;let n=M.get(m.material);if(!n){n=m.material.clone();n.userData={voll:m.material.opacity,glas:m.material.transparent};M.set(m.material,n)}m.material=n});
  DS.push({o,k,m:[...M.values()],deck:1,x:(alles.min.x+alles.max.x)/2,z:(alles.min.z+alles.max.z)/2,weg:opt.weg,f:opt.f,kam:opt.kam,weit:opt.weit,reich:opt.reich,bis:0})}
/* ==================== Wegenetz und Fluss ==================== */
/* gewachsene Parkwege: Ringe, Bögen und Verbindungen (Stützpunkte [x,z]) */
const WEGENETZ=[
  [[0,150],[-20,153],[-44,150],[-56,140],[-52,126],[-40,114],[-34,98],[-38,80],[-26,70],[-8,68],[8,76],['H',68]],
  [[-56,140],[-66,147],[-90,148],[-106,138],[-110,122],[-100,108],[-86,100],[-84,86],[-88,70],[-80,56],[-86,40],[-100,28]],
  [[-106,138],[-126,130],[-150,124],[-157,108],[-153,92],[-148,82],[-152,66],[-146,44],[-134,30],[-118,27],[-100,28]],
  [['H',132],[-10,129],[-20,133],[-24,134]],
  [[-100,28],[-96,12],[-108,-4],[-111,-18],[-105,-33],[-100,-50],[-108,-62],[-106,-80],[-110,-98],[-122,-108],[-119,-122],[-122,-137],[-113,-148],[-96,-149],[-82,-143],[-79,-131],[-66,-127],[-44,-129],[-30,-140],[-14,-145],[2,-141],['H',-146]],
  [[-106,-80],[-110,-68],[-124,-62],[-146,-64],[-157,-82],[-153,-100],[-138,-103],[-122,-108]],
  [[-122,-137],[-132,-144],[-150,-141],[-159,-129],[-160,-113],[-153,-100]],
  [[-96,12],[-82,2],[-66,-1],[-52,-2],[-34,-2],['H',-7]],
  [['H',-24],[-32,-30],[-46,-34],[-60,-42],[-63,-58],[-68,-72],[-86,-70],[-108,-62]],
  [[-68,-72],[-52,-79],[-34,-79],[-18,-74],['H',-79]],
  [[-68,-72],[-62,-86],[-64,-98],[-68,-112],[-79,-131]],
  [[-62,-90],[-44,-93],[-31,-104],[-27,-117],[-30,-140]],
  [[0,150],[22,150],[42,142],[60,143],[76,140],[86,124],[97,115],[110,113],[113,98],[112,80],[122,70],[142,74],[154,86],[155,110],[147,123],[134,119],[121,119],[110,113]],
  [[86,124],[74,106],[63,93],[60,77],[48,67],[34,70],['H',68]],
  [[112,80],[117,64],[118,46],[114,30],[106,20],[103,4],[100,-8],[110,-24],[112,-40],[107,-52],[108,-68],[117,-77],[110,-92],[115,-108],[126,-115],[144,-122],[153,-136],[142,-146],[120,-148],[103,-153],[88,-147],[70,-146],[56,-139],[40,-134],['H',-132]],
  [[48,67],[63,55],[66,40],[65,26],[69,5],[82,-2],[95,-8],[103,-4]],
  [[69,5],[74,-12],[75,-24],[72,-38],[62,-42],[50,-40],[32,-45],[14,-48],[-2,-43],['H',-45]],
  [[72,-38],[66,-46],[80,-47],[96,-47],[107,-52]]
];
const WEGBREITE=[4.4,3.6,3.2,3,4,3.4,3,3.6,3.8,3.2,3.4,3,4.2,3.6,3.4,3.8,3.4,3];
/* Plätze: [x,z,Radius,Schmuck] (Schmuck null = frei) */
const PLAETZE=[[-56,140,4,null],[-106,138,3.8,null],[-100,28,5.8,1],[-108,-62,5,2],[-122,-108,4.4,null],[-68,-72,5.6,0],[-122,-137,3.6,null],[-79,-131,3.8,null],[-30,-140,4.2,null],[-96,12,3.6,null],[86,124,4.8,null],[112,80,3.8,null],[103,-4,4.4,1],[69,5,3.8,null],[72,-38,5.2,0],[48,67,5,2],[117,-77,4.2,null]];
/* Plätze am Hauptweg: [z,Radius] */
const HPLAETZE=[[68,6],[-45,5],[-106,3.8]];
let NETZ=null;
/* ['H',z] = Einmündung genau auf dem Hauptweg bei z */
const wegPunkte=w=>w.map(p=>p[0]==='H'?[wegX(p[1]),p[1]]:p);
const netz=()=>NETZ||(NETZ=WEGENETZ.map(p=>spl(wegPunkte(p),2)));
const hauptPunkte=()=>{const p=[];for(let z=GRENZE.z1-2;z>TORZ+3;z-=2.5)p.push([wegX(z),z]);return p};
/* der Urzeitfluss: schlängelt sich von den Erdgewalten im Norden bis zum Urmeer im Westen */
const BACHP=[[40,-198],[32,-178],[44,-158],[36,-138],[46,-120],[64,-108],[58,-92],[38,-86],[32,-68],[44,-56],[46,-40],[28,-28],[10,-12],[22,2],[28,22],[12,30],[-4,44],[-22,44],[-34,56],[-52,62],[-66,80],[-92,83],[-110,68],[-134,78],[-160,74],[-186,82]];
let BACH=[],BACHBR=[];
const BACHB=6.4;
const KARTENFLUSS={pts:BACHP,w:BACHB};
/* Schnittpunkt zweier Strecken oder null */
function schnitt(a,b,c,d){const r=[b[0]-a[0],b[1]-a[1]],s=[d[0]-c[0],d[1]-c[1]],q=r[0]*s[1]-r[1]*s[0];if(Math.abs(q)<1e-6)return null;const t=((c[0]-a[0])*s[1]-(c[1]-a[1])*s[0])/q,u=((c[0]-a[0])*r[1]-(c[1]-a[1])*r[0])/q;return t>=0&&t<1&&u>=0&&u<1?[a[0]+r[0]*t,a[1]+r[1]*t]:null}
/* klares Wasser (durchsichtig), wird am Ende blockweise zusammengefasst */
const WASSER=new THREE.MeshPhongMaterial({color:0x48b4e0,specular:0xbfe8ff,shininess:60,transparent:true,opacity:.55,depthWrite:false});
function bachBauen(){
  BACH=spl(BACHP,2.4);KARTENFLUSS.pts=BACH;
  wegBand(BACH,BACHB+3,SAND,.03);wegBand(BACH,BACHB+.7,0x7cc8d8,.04);wegBand(BACH,BACHB,0x46a8d6,.046);wegBand(BACH,BACHB*.45,0x2e8cc4,.052);
  /* Brücken dort, wo ein Weg den Fluss kreuzt, in Wegrichtung gedreht */
  netz().concat([hauptPunkte()]).forEach(w=>{for(let k=0;k<w.length-1;k++)for(let i=0;i<BACH.length-1;i++){const p=schnitt(w[k],w[k+1],BACH[i],BACH[i+1]);if(!p||BACHBR.some(q=>Math.hypot(q.x-p[0],q.z-p[1])<9))continue;
    const a=w[Math.max(0,k-2)],b=w[Math.min(w.length-1,k+3)],tx=b[0]-a[0],tz=b[1]-a[1],l=Math.hypot(tx,tz)||1,bx=BACH[i+1][0]-BACH[i][0],bz=BACH[i+1][1]-BACH[i][1],bl=Math.hypot(bx,bz)||1,sw=Math.max(.6,Math.abs(tx*bz-tz*bx)/(l*bl));
    BACHBR.push({x:p[0],z:p[1],rot:Math.atan2(-tz,tx),sw})}});
  /* Flusssperre: überall breit; an den Brücken nur zwei schmale Uferlinien, die genau an die Geländer anschließen */
  for(let i=0;i<BACH.length-1;i++){const a=BACH[i],b=BACH[i+1],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/l,nz=(b[0]-a[0])/l,n=8;for(let k=0;k<n;k++){const p=[a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n],q=[a[0]+(b[0]-a[0])*(k+1)/n,a[1]+(b[1]-a[1])*(k+1)/n],mx=(p[0]+q[0])/2,mz=(p[1]+q[1])/2;
    if(!BACHBR.some(m=>Math.hypot(mx-m.x,mz-m.z)<11/m.sw)){if(k%2===0){const r=[a[0]+(b[0]-a[0])*(k+2)/n,a[1]+(b[1]-a[1])*(k+2)/n];sperrLinie(p[0],p[1],r[0],r[1],BACHB/2+.1)}continue}
    [-1,-.66,-.33,0,.33,.66,1].forEach(s=>{const o=s*BACHB/2,x=mx+nx*o,z=mz+nz*o;if(BACHBR.some(m=>{const v=brueckeV(m,x,z);return Math.abs(v)<BRB/2+.12&&Math.hypot(x-m.x,z-m.z)<bruLaenge(m)}))return;sperrLinie(p[0]+nx*o,p[1]+nz*o,q[0]+nx*o,q[1]+nz*o,.15)})}}
  /* Ufer: Steine, Schilf und Schachtelhalme (nicht an Brücken) */
  for(let i=1;i<BACH.length-1;i++){const p=BACH[i],a=BACH[i-1],b=BACH[i+1],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/l,nz=(b[0]-a[0])/l;if(p[1]>158||p[1]<-188||BACHBR.some(m=>Math.hypot(p[0]-m.x,p[1]-m.z)<10))continue;
    [-1,1].forEach(s=>{if(nr()<.55){const o=s*(BACHB/2+.7+nr()*.8),x=p[0]+nx*o,z=p[1]+nz*o,g=.28+nr()*.4;inst('fels',x,g*.45,z,g,g*.7,g,[0x9c968c,0x8a8478,0xb0a898][i%3],nr()*6)}
      if(nr()<.5){const o=s*(BACHB/2+.5+nr()*1.2),x=p[0]+nx*o+nr(),z=p[1]+nz*o+nr();if(!WEGE.some(w=>w.some(q=>Math.hypot(q[0]-x,q[1]-z)<3.4)))halme(x,z,.9+nr()*1.1,3)}})}
  BACHBR.forEach(m=>{bruecke(m);
    /* Keine Rätsel-Schilder und Karten auf oder direkt vor einer Brücke (Name kommt oft vor, steht darum nicht in der Legende) */
    EXTRAZONEN.push({name:'Brücke',x:m.x,z:m.z,r:Math.max(9,bruLaenge(m)/2+2.5),R:0})})}
const BRB=7.4; /* Brückenbreite */
function bruLaenge(m){return (BACHB+7)/Math.max(.7,m.sw)}
/* Abstand quer zur Brückenachse */
function brueckeV(m,x,z){return (x-m.x)*Math.sin(m.rot)+(z-m.z)*Math.cos(m.rot)}
function bruecke(m){const g=grp(m.x,0,m.z);g.rotation.y=m.rot;const L=bruLaenge(m),h=L/2-.5;box(L,.14,BRB,HOLZ,0,.13,0,g).receiveShadow=true;const n=Math.round(L/.8);for(let i=0;i<=n;i++)box(.1,.04,BRB-.1,HOLZ2,-L/2+.2+i*(L-.4)/n,.215,0,g);
  const cs=Math.cos(m.rot),sn=Math.sin(m.rot),W=(x,z)=>[m.x+x*cs+z*sn,m.z-x*sn+z*cs];
  [-1,1].forEach(s=>{const v=s*(BRB/2+.1);box(L-1,.16,.2,HOLZ2,0,1.12,v,g,true);box(L-1,.1,.12,HELLHOLZ,0,.7,v,g);for(let i=0;i<5;i++){const q=-h+i*h/2;cyl(.15,1.35,HOLZ3,q,.66,v,g,true);sph(.2,HELLHOLZ,q,1.4,v,g,1,.65,1)}
    const p=W(-h,v),q=W(h,v);sperrLinie(p[0],p[1],q[0],q[1],.12)})}
function kreisPlatz(x,z,r,mitte){scheibeW(r,.07,0x96724c,x,.045,z,scene);scheibeW(r-.6,.08,FARBEN.platz,x,.052,z,scene);
  if(mitte==null)return;const g=grp(x,0,z);cyl(1.55,.45,STEIN,0,.22,0,g,true);cyl(1.3,.12,ERDE,0,.5,0,g);
  if(mitte===0){farnbaum(x,z,3.4,true);for(let i=0;i<6;i++){const a=i*1.05;inst('wedel',x+Math.cos(a)*.3,.55,z+Math.sin(a)*.3,1.1,1.1,1.1,GRUEN2,-a,0,.35)}}
  else if(mitte===1){const s=grp(0,.45,0,g);cyl(1.05,.5,STEIN3,0,1.4,0,s,true).rotation.x=Math.PI/2;ammonit(s,0,1.4,.34,0,.95,1,true);box(1.4,.5,1,STEIN2,0,.3,0,s,true)}
  else{for(let i=0;i<5;i++){const a=i*1.26;felsK(Math.cos(a)*.6,Math.sin(a)*.6,.5,g,i%2?STEIN:STEIN3)}rohr(g,[0,.4,0],[.2,2.3,0],.22,STEIN2);sph(.6,0xc86a3a,.25,2.55,0,g,1.1,.9,1)}
  kreis(x,z,1.75)}
function etappe1(){
  const boden=new THREE.Mesh(new THREE.PlaneGeometry(1300,1300),mat(FARBEN.boden));boden.rotation.x=-Math.PI/2;boden.receiveShadow=true;scene.add(boden);
  hauptweg(5.6);
  WEGENETZ.forEach((p,i)=>weg(wegPunkte(p),WEGBREITE[i],null,.0135+(i%5)*.0011));
  PLAETZE.forEach(p=>kreisPlatz(p[0],p[1],p[2],p[3]));
  HPLAETZE.forEach(q=>kreisPlatz(wegX(q[0]),q[0],q[1],null));
  weg([[0,TORZ+2],[0,TORZ-16]],6,FARBEN.platz,.02);scheibeW(18,.09,FARBEN.platz,0,.052,FEST.z,scene);liegend(ring(13,.22,GRUEN3,0,.12,FEST.z,scene,0,56));
  bachBauen();
  torBauen();eingangBauen();festBauen()}
/* ---------- Ausgang: Steintor mit Ammoniten und Farnblättern, zwei Holzflügel ---------- */
let TORKOPF=null;
function steinPfeiler(g,x,z,h){for(let i=0;i<Math.round(h/.8);i++){const q=box(1.7-(i%2)*.12,.78,1.7-(i%2)*.12,[STEIN,STEIN3,STEIN2][i%3],x,.4+i*.8,z,g,true);q.rotation.y=(i%3-1)*.07}box(2,.35,2,STEIN2,x,h+.15,z,g,true)}
function farnWedelEcht(g,x,y,z,len,rz,ry,f){const m=new THREE.Mesh(GEO.wedel,wedelMat(f));m.position.set(x,y,z);m.scale.setScalar(len);m.rotation.set(0,ry||0,rz||0,'YZX');g.add(m);return m}
function torBauen(){
  ausgang=(function(){const g=grp(0,0,TORZ);g.userData.keep=1;const fest=grp(0,0,0,g);[-1,1].forEach(s=>{steinPfeiler(fest,s*4.9,0,6);ammonit(fest,s*4.9,3.4,.95,0,.72,1,true);const k=grp(s*4.9,6.3,0,fest);for(let i=0;i<9;i++)farnWedelEcht(k,0,0,0,2,.55,i*.7,i%2?GRUEN1:GRUEN2);sph(.5,0xc86a3a,0,.35,0,k)});
    const kp=grp(0,0,0,g);TORKOPF=kp;box(9,1.4,.55,HOLZ2,0,6,0,kp,true);box(9.4,.25,.8,HOLZ3,0,6.82,0,kp);for(let i=0;i<11;i++)farnWedelEcht(kp,-4+i*.8,6.9,0,1.1,1.1+((i%3)-1)*.35,i%2?0:3.14,GRUEN1);
    const s=schildText('Ausgang','#fff6e0',4.8,1.2);s.position.set(0,6,.3);kp.add(s);vm(kp);
    const fl=[-1,1].map(s=>{const p=grp(s*4.1,0,0,g);for(let i=0;i<7;i++)box(.55,3.3+Math.sin(i/6*Math.PI)*.4,.22,i%2?HOLZ:HOLZ2,s*-(.3+i*.57),1.75+Math.sin(i/6*Math.PI)*.2,0,p,true);[.7,2.8].forEach(y=>box(3.9,.28,.3,HOLZ3,s*-2,y,0,p));ammonit(p,s*-2,1.85,.24,0,.5,s,true);vmVerschm(p);return p});vmVerschm(fest);
    kreis(-4.9,TORZ,1.3);kreis(4.9,TORZ,1.3);return {g,fl,offen:0}})();
  /* Felsenwall entlang der Torlinie */
  for(let x=7.6;x<=180;x+=3)[-1,1].forEach(s=>{const h=1+((x*7)%3)*.35;inst('fels',s*x,h*.6,TORZ,2,h,1.5,[STEIN,STEIN2,STEIN3][Math.floor(x)%3],x,0,0,'a');if(Math.round(x/3)%2===0)halme(s*(x+1.4),TORZ+1.6,1.6,3);else for(let i=0;i<5;i++)inst('wedel',s*x,h*1.2,TORZ,2,2,2,i%2?GRUEN1:GRUEN3,i*1.26,0,.45);inst('krone',s*x,h*1.35,TORZ,1.7,1.6,1.7,GRUEN1,x)})}
/* Spielname auf einem Schild: bis zu zwei Zeilen, die Schrift passt sich an */
function namensSchild(w,h){const c=document.createElement('canvas');c.width=900;c.height=200;const t=c.getContext('2d');t.fillStyle='#fff3d4';t.fillRect(0,0,900,200);t.strokeStyle='#7a4a22';t.lineWidth=10;t.strokeRect(5,5,890,190);t.fillStyle='#3e2a10';t.textAlign='center';t.textBaseline='middle';
  const name=String(CONFIG.spielname),W=name.split(' '),setz=f=>{t.font='bold '+f+'px Andika,Arial,sans-serif'},breit=z=>Math.max(...z.map(q=>t.measureText(q).width));let best=null;
  const wahl=[[name]];for(let i=1;i<W.length;i++)wahl.push([W.slice(0,i).join(' '),W.slice(i).join(' ')]);
  wahl.forEach(z=>{let f=z.length>1?76:112;setz(f);while(f>20&&breit(z)>840){f-=2;setz(f)}if(!best||f>best.f)best={z,f}});setz(best.f);best.z.forEach((q,i)=>t.fillText(q,450,best.z.length>1?58+i*88:104,850));
  return new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c)}))}
/* ---------- Parktor am Eingang: Holzstämme mit Namensschild (blendet aus, wenn es die Figur verdeckt) ---------- */
function eingangBauen(){const ez=136;
  [-1,1].forEach(s=>{const x=s*7.6;cyl(1.1,.5,STEIN,x,.25,ez,scene,true);cyl(.55,5,STAMM,x,2.6,ez,scene,true);cyl(.65,.3,HOLZ3,x,1.2,ez,scene);cyl(.65,.3,HOLZ3,x,4.2,ez,scene);const kr=grp(x,5.1,ez);for(let i=0;i<10;i++)farnWedelEcht(kr,0,0,0,3.7,.22+(i%2)*.16,i*.628,i%2?GRUEN1:GRUEN2);for(let i=0;i<7;i++)farnWedelEcht(kr,0,.35,0,2.6,.75,i*.9+.3,i%2?GRUEN3:GRUEN4);sph(.85,GRUEN1,0,.3,0,kr,1.2,.8,1.2);sph(.5,GRUEN2,0,.95,0,kr,1,1.1,1);vm(kr);kreis(x,ez,1.15);laterneU(s*10.4,ez+2.5)});
  const bn=grp(0,0,ez);[-.9,.9].forEach(z=>rohr(bn,[-7.6,4.5+z*.35,0],[7.6,4.5+z*.35,0],.16,HOLZ2));box(8.7,2.05,.3,HOLZ3,0,3.1,0,bn,true);const s=namensSchild(8.3,1.84);s.position.set(0,3.1,.17);bn.add(s);const s2=s.clone();s2.rotation.y=Math.PI;s2.position.z=-.17;bn.add(s2);
  [-3.4,3.4].forEach(x=>{rohr(bn,[x,4.15,0],[x,4.8,0],.06,HOLZ3)});ammonit(bn,0,5.35,0,0,.62,1,false);[-5.6,5.6].forEach((x,k)=>{const d=dinoSilhouette(bn,x,4.55,0,k?-1:1);d.scale.setScalar(.8)});verdeck(bn,{weg:1});
  /* Trixi begrüßt am Eingang */
  const w=grp(4.6,0,139.6);cyl(1.1,.4,STEIN3,0,.2,0,w,true);const t=trixi(w,0,0,-2.1,1);t.g.position.y=.38;leben(w,u=>{t.kopf.rotation.y=Math.sin(u*.8)*.35;t.kopf.rotation.z=Math.max(0,Math.sin(u*1.7))*.18;t.schwanz.rotation.y=Math.sin(u*5)*.35},0);vm(t.kopf);vm(t.schwanz);vm(t.g,t.kopf,t.schwanz);kreis(4.6,139.6,1.35);
  winker(-6,141.6,.5,2);kreis(-6,141.6,.55)}
/* ==================== Körper aus gebogenen Schläuchen ==================== */
/* P: Stützpunkte [x,y,z,rHoch,rBreit]. Der Querschnitt ist eine Ellipse; oben f, am Bauch b. o: seg (Ecken), teil (Zwischenschritte), farbe(u,sin) für Muster, schatten */
let BILLIG=0; /* 1 = Tiere mit weniger Ecken (Herden zwischen den Orten) */
function loft(par,P,f,b,o){o=o||{};let seg=o.seg||8,teil=o.teil||3;if(BILLIG){seg=Math.max(4,Math.round(seg*.62));teil=Math.max(1,teil-2)}const Q=[],n=P.length;const R=p=>p[4]==null?p[3]:p[4];
  for(let i=0;i<n-1;i++){const a=P[Math.max(0,i-1)],p=P[i],q=P[i+1],d=P[Math.min(n-1,i+2)];for(let k=0;k<teil;k++){const t=k/teil,t2=t*t,t3=t2*t,c=(w,x,y,z)=>.5*((2*x)+(-w+y)*t+(2*w-5*x+4*y-z)*t2+(-w+3*x-3*y+z)*t3);
      Q.push([c(a[0],p[0],q[0],d[0]),c(a[1],p[1],q[1],d[1]),c(a[2],p[2],q[2],d[2]),Math.max(.004,c(a[3],p[3],q[3],d[3])),Math.max(.004,c(R(a),R(p),R(q),R(d)))])}}
  const L=P[n-1];Q.push([L[0],L[1],L[2],L[3],R(L)]);
  const m=Q.length,nv=m*seg+2,V=new Float32Array(nv*3),C=new Float32Array(nv*3),I=[];const fa=new THREE.Color(f),fb=new THREE.Color(b==null?f:b),cc=new THREE.Color(),T=new THREE.Vector3(),S=new THREE.Vector3(),U=new THREE.Vector3();
  const setz=(k,x,y,z,c)=>{V[k*3]=x;V[k*3+1]=y;V[k*3+2]=z;C[k*3]=c.r;C[k*3+1]=c.g;C[k*3+2]=c.b};
  for(let i=0;i<m;i++){const p=Q[i],a=Q[Math.max(0,i-1)],d=Q[Math.min(m-1,i+1)];T.set(d[0]-a[0],d[1]-a[1],d[2]-a[2]).normalize();if(Math.abs(T.z)>.85)S.set(1,0,0);else S.set(0,0,1);S.addScaledVector(T,-S.dot(T)).normalize();U.crossVectors(S,T);
    for(let j=0;j<seg;j++){const w=j/seg*Math.PI*2+Math.PI/2,cs=Math.cos(w),sn=Math.sin(w),hoch=U.y*sn+S.y*cs;
      const mi=Math.max(0,Math.min(1,(-hoch-.15)*2.2));cc.copy(fa).lerp(fb,mi);if(o.farbe){const x=o.farbe(i/(m-1),hoch,j);if(x!=null)cc.set(x)}
      setz(i*seg+j,p[0]+S.x*cs*p[4]+U.x*sn*p[3],p[1]+S.y*cs*p[4]+U.y*sn*p[3],p[2]+S.z*cs*p[4]+U.z*sn*p[3],cc)}}
  cc.copy(fa);setz(m*seg,Q[0][0],Q[0][1],Q[0][2],cc);setz(m*seg+1,Q[m-1][0],Q[m-1][1],Q[m-1][2],cc);
  for(let i=0;i<m-1;i++)for(let j=0;j<seg;j++){const a=i*seg+j,b2=(i+1)*seg+j,c=i*seg+(j+1)%seg,d=(i+1)*seg+(j+1)%seg;I.push(a,b2,c,c,b2,d)}
  for(let j=0;j<seg;j++){const c=(j+1)%seg;I.push(m*seg,j,c);I.push(m*seg+1,(m-1)*seg+c,(m-1)*seg+j)}
  const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(V,3));G.setAttribute('color',new THREE.BufferAttribute(C,3));G.setIndex(I);G.computeVertexNormals();
  const me=new THREE.Mesh(G,VMAT2);if(o.schatten!==false)me.castShadow=true;(par||scene).add(me);return me}
/* flache Haut zwischen Punkten (Segel, Flughaut, Flossen): beidseitig */
function haut(par,pts,f){const n=pts.length,V=[],N=[],C=[],I=[],c=new THREE.Color(f);const a=new THREE.Vector3(...pts[0]),u=new THREE.Vector3(...pts[1]).sub(a),v=new THREE.Vector3(...pts[Math.floor(n/2)+0]).sub(a),no=new THREE.Vector3().crossVectors(u,v).normalize();if(!isFinite(no.x))no.set(0,0,1);
  for(let s=0;s<2;s++){const o=V.length/3,q=s?-1:1;pts.forEach(p=>{V.push(p[0]+no.x*.012*q,p[1]+no.y*.012*q,p[2]+no.z*.012*q);N.push(no.x*q,no.y*q,no.z*q);C.push(c.r,c.g,c.b)});
    const T=THREE.ShapeUtils.triangulateShape(pts.map(p=>{const ax=Math.abs(no.x),ay=Math.abs(no.y),az=Math.abs(no.z);return new THREE.Vector2(...(az>=ax&&az>=ay?[p[0],p[1]]:ay>=ax?[p[0],p[2]]:[p[1],p[2]]))}),[]);
    T.forEach(t=>{const A=new THREE.Vector3(...pts[t[0]]),B=new THREE.Vector3(...pts[t[1]]).sub(A),D=new THREE.Vector3(...pts[t[2]]).sub(A),k=B.cross(D).dot(no)*q;if(k>=0)I.push(o+t[0],o+t[1],o+t[2]);else I.push(o+t[0],o+t[2],o+t[1])})}
  const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(new Float32Array(V),3));G.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(N),3));G.setAttribute('color',new THREE.BufferAttribute(new Float32Array(C),3));G.setIndex(I);
  const me=new THREE.Mesh(G,VMAT2);(par||scene).add(me);return me}
/* freundliche Augen auf beiden Seiten */
function augen(g,x,y,z,r){[-1,1].forEach(s=>{sph(r,0xfffdf4,x,y,s*z,g);sph(r*.62,0x1c1410,x+r*.28,y,s*(z+r*.52),g);sph(r*.2,WEISSW,x+r*.45,y+r*.26,s*(z+r*1.02),g)})}
function horn(g,a,b,r,f,m){const mx=m||[(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2];return loft(g,[[a[0],a[1],a[2],r],[mx[0],mx[1],mx[2],r*.66],[b[0],b[1],b[2],r*.06]],f,f,{seg:5,teil:2,schatten:false})}
function dunkler(f,q){return dk(f,q||.72)}
/* Fuß mit Zehen und Krallen, schaut nach +x */
function fuss(g,x,z,r,f,zehen,kralle){sph(r,f,x,r*.55,z,g,1.25,.6,1.05);const n=zehen||3;for(let i=0;i<n;i++){const q=(i-(n-1)/2)*r*.7;loft(g,[[x+r*.4,r*.42,z+q*.7,r*.34],[x+r*1.5,r*.24,z+q*1.25,r*.2]],f,f,{seg:5,teil:1,schatten:false});sph(r*.2,kralle||0xf0e4c8,x+r*1.62,r*.18,z+q*1.3,g,1.5,.7,.8)}}
/* Hinterbein eines Zweibeiners: Oberschenkel nach vorn, Unterschenkel nach hinten */
function laufbein(g,x,z,H,d,f,b){loft(g,[[x-d*.1,H+d*.3,z*.82,d*.9,d*.62],[x+H*.1,H*.8,z,d*1.02,d*.6],[x+H*.22,H*.55,z,d*.55,d*.42],[x-H*.1,H*.27,z,d*.34,d*.3],[x+H*.04,d*.34,z,d*.28,d*.28]],f,b,{seg:7,teil:3});fuss(g,x+H*.06,z,d*.46,f,3)}
/* Säulenbein (Langhals, Dreihorn, Mammut) */
function saeule(g,x,z,H,d,f,naegel){loft(g,[[x,H+d*.6,z*.7,d*1.05],[x+d*.12,H*.62,z,d*.95],[x-d*.1,H*.3,z,d*.66],[x,d*.5,z,d*.7],[x,.06,z,d*.8]],f,f,{seg:8,teil:2});for(let i=-1;i<=1;i++){const a=i*.62;sph(d*.2,naegel||0xe8dcc0,x+Math.cos(a)*d*.76,d*.2,z+Math.sin(a)*d*.76,g,.8,.9,.8)}}
/* Standardkopf: Hinterkopf bei (x,y), Länge l, Höhe h, Breite w. o: schnauze (Faktor), zunge, schnabel (Farbe) */
function kopfForm(g,x,y,l,h,w,f,b,o){o=o||{};const s=o.schnauze==null?.5:o.schnauze;
  loft(g,[[x-l*.04,y,0,h*.34,w*.34],[x+l*.14,y+h*.06,0,h*.52,w*.52],[x+l*.4,y+h*.05,0,h*.46,w*.46],[x+l*.7,y-h*.04,0,h*s*.62,w*s*.7],[x+l*.94,y-h*.08,0,h*s*.48,w*s*.52],[x+l,y-h*.1,0,h*s*.18,w*s*.2]],f,f,{seg:9,teil:3});
  loft(g,[[x+l*.06,y-h*.2,0,h*.22,w*.42],[x+l*.4,y-h*.36,0,h*.17,w*.36],[x+l*.72,y-h*(.25+s*.22),0,h*.12,w*s*.54],[x+l*.9,y-h*(.2+s*.2),0,h*.07,w*s*.36]],b,b,{seg:7,teil:2,schatten:false});
  [-1,1].forEach(q=>{loft(g,[[x+l*.14,y-h*.17,q*w*.47,.035],[x+l*.45,y-h*.27,q*w*.41,.035],[x+l*.7,y-h*(.1+s*.27),q*w*s*.66,.03],[x+l*.9,y-h*(.12+s*.2),q*w*s*.48,.02]],0x5a2c24,null,{seg:4,teil:2,schatten:false});
    sph(h*.055,0x2a1c14,x+l*.9,y+h*(s*.3-.1),q*w*s*.34,g,1.2,.8,1)});
  const ax=x+l*(o.ax||.28),ay=y+h*(o.ay||.22),r=o.auge||h*.15;augen(g,ax,ay,w*(o.az||.43),r);[-1,1].forEach(q=>loft(g,[[ax-r*1.3,ay+r*.9,q*w*.47,r*.35],[ax,ay+r*1.4,q*w*.5,r*.42],[ax+r*1.3,ay+r*.8,q*w*.42,r*.2]],o.braue||dunkler(f,.82),null,{seg:5,teil:2,schatten:false}))}
/* Tier als Gruppe: r Rumpf (fest), kopf und schwanz drehbar */
function tierGrp(par,x,z,dreh,s){const g=grp(x,0,z,par);g.rotation.y=dreh||0;g.scale.setScalar(s||1);g.userData.lebendig=true;return{g}}
/* ---------- Maskottchen Trixi: kleines Dreihorn mit rotem Halstuch ---------- */
function trixi(par,x,z,dreh,s){const t=tierGrp(par,x,z,dreh,s),g=t.g,F=0x7cc46a,B=0xf2e4b4,D=0x4f9a48;
  loft(g,[[-.35,.82,0,.55,.6],[.05,.9,0,.66,.72],[.5,.86,0,.52,.56]],F,B,{seg:10});
  [[.45,.42],[.45,-.42],[-.38,.42],[-.38,-.42]].forEach(p=>saeule(g,p[0],p[1],.62,.22,F));
  [[-.2,1.52],[.12,1.58],[-.5,1.38]].forEach(p=>sph(.09,D,p[0],p[1],0,g,1.3,.7,1));
  const sw=grp(-.75,.82,0,g);loft(sw,[[.12,0,0,.34],[-.4,-.12,0,.2],[-.9,-.2,0,.03]],F,B);t.schwanz=sw;
  const k=grp(.72,1.38,0,g);t.kopf=k;
  loft(k,[[-.16,.2,0,.62,.82],[-.02,.2,0,.66,.86],[.06,.2,0,.5,.7]],D,D,{seg:12,teil:2});for(let i=0;i<7;i++){const a=-.45+i*.62;sph(.1,GELBW,-.1,.2+Math.sin(a)*.66,Math.cos(a)*.86,k,.7,1,1)}
  loft(k,[[0,.08,0,.42,.5],[.38,.1,0,.46,.5],[.72,-.06,0,.3,.32],[.92,-.12,0,.2,.22]],F,F,{seg:10});loft(k,[[.84,-.1,0,.2,.2],[1.04,-.2,0,.11,.11],[1.12,-.32,0,.02,.02]],0xe8b848,null,{seg:7});
  augen(k,.56,.2,.37,.15);[-1,1].forEach(q=>{horn(k,[.4,.42,q*.24],[.66,.86,q*.34],.1,0xfff4d8);sph(.08,0xf49aa0,.52,-.04,q*.46,k,1,.7,.5);loft(k,[[.55,-.2,q*.35,.025],[.78,-.25,q*.24,.025],[.9,-.2,q*.15,.02]],0x5a3a22,null,{seg:4,schatten:false})});
  horn(k,[.82,.08,0],[1.04,.38,0],.1,0xfff4d8);
  liegend(ring(.5,.12,ROTW,.6,1.0,0,g,0,16)).rotation.y=-.85;const tu=cone(.26,.45,ROTW,.98,.72,0,g);tu.rotation.z=Math.PI-.35;tu.scale.z=.1;return t}
/* kleine Umriss-Figur für Schmuck (Langhals) */
function dinoSilhouette(par,x,y,z,r){const g=grp(x,y,z,par);g.rotation.y=r<0?Math.PI:0;const F=0x5a9e4a;loft(g,[[-1.1,.1,0,.03],[-.5,.3,0,.16],[0,.45,0,.3],[.4,.52,0,.22],[.62,.95,0,.12],[.78,1.2,0,.12],[1,1.18,0,.07]],F,F,{seg:7});[-.28,.28].forEach(q=>{cyl(.08,.45,F,q,.2,.12,g);cyl(.08,.45,F,q,.2,-.12,g)});augen(g,.86,1.24,.07,.045);return g}
/* ---------- Trias ---------- */
function plateosaurus(par,x,z,dreh,s,f){const t=tierGrp(par,x,z,dreh,s),g=t.g,F=f||0xb98a4a,B=0xf0dcae;
  loft(g,[[-1.1,2.2,0,.62,.6],[-.2,2.3,0,.92,.8],[.7,2.35,0,.78,.7],[1.25,2.6,0,.48,.46]],F,B,{seg:10,farbe:(u,h,j)=>h>.55&&Math.floor(u*11)%2?dunkler(F):null});
  [-1,1].forEach(q=>{laufbein(g,-.45,q*.72,1.9,.52,F,F);loft(g,[[.95,2.1,q*.55,.26],[1.2,1.45,q*.7,.18],[1.55,1.15,q*.68,.12]],F,B,{seg:6});sph(.14,F,1.62,1.1,q*.68,g);horn(g,[1.62,1.16,q*.55],[2.05,1.02,q*.45],.08,0xf6ecd4);horn(g,[1.68,1.04,q*.72],[1.95,.9,q*.74],.04,0xf6ecd4)});
  const sw=grp(-1.05,2.2,0,g);t.schwanz=sw;loft(sw,[[.2,0,0,.62],[-.9,-.18,0,.4],[-2.3,-.45,0,.2],[-3.6,-.5,0,.03]],F,B,{farbe:(u,h)=>h>.55&&Math.floor(u*12)%2?dunkler(F):null});
  const k=grp(1.15,2.55,0,g);t.kopf=k;loft(k,[[-.1,0,0,.48,.42],[.5,.55,0,.3],[.95,1.3,0,.23],[1.45,1.75,0,.21]],F,B);kopfForm(k,1.35,1.8,1.05,.56,.52,F,B,{schnauze:.52});return t}
function phytosaurus(par,x,z,dreh,s){const t=tierGrp(par,x,z,dreh,s),g=t.g,F=0x5e7a46,B=0xd8cc96;
  loft(g,[[-1.2,.55,0,.34,.52],[0,.64,0,.48,.72],[1.1,.58,0,.36,.52],[1.5,.6,0,.28,.38]],F,B,{seg:10});
  [[.95,1],[-.95,1],[.95,-1],[-.95,-1]].forEach(p=>{loft(g,[[p[0],.55,p[1]*.4,.24],[p[0]+.12,.36,p[1]*.9,.17],[p[0]+.2,.12,p[1]*.95,.12]],F,B,{seg:6});fuss(g,p[0]+.22,p[1]*.95,.15,F,4)});
  for(let i=0;i<10;i++){const u=-1.2+i*.27;[-.22,.22].forEach(q=>cone(.1,.22,dunkler(F),u,.66+.46*(1-Math.pow(u/1.9,2)),q,g))}
  const sw=grp(-1.15,.55,0,g);t.schwanz=sw;loft(sw,[[.15,0,0,.34,.5],[-.9,-.1,0,.28,.28],[-2,-.18,0,.2,.12],[-2.8,-.2,0,.02]],F,B);for(let i=0;i<6;i++)cone(.09,.22,dunkler(F),-.25-i*.33,.28-i*.045,0,sw);
  const k=grp(1.45,.6,0,g);t.kopf=k;loft(k,[[-.1,0,0,.3,.4],[.35,.08,0,.3,.34],[.75,0,0,.14,.2],[1.7,-.06,0,.1,.13],[2.05,-.07,0,.11,.14]],F,B,{seg:9});loft(k,[[.2,-.22,0,.1,.28],[.8,-.22,0,.08,.17],[1.95,-.2,0,.05,.1]],B,B,{seg:7,schatten:false});
  /* Nasenhöcker weit hinten, nahe bei den Augen */
  sph(.13,F,.82,.18,0,k,1.5,.9,1);[-.06,.06].forEach(q=>sph(.035,0x1c1410,.88,.3,q,k));augen(k,.38,.32,.18,.13);[-1,1].forEach(q=>loft(k,[[.1,-.12,q*.36,.025],[.8,-.14,q*.19,.022],[1.95,-.14,q*.12,.018]],0x3a2418,null,{seg:4,schatten:false}));return t}
function panzerechse(par,x,z,dreh,s){const t=tierGrp(par,x,z,dreh,s),g=t.g,F=0x9a6a42,B=0xe0c890;
  loft(g,[[-1,.72,0,.38,.5],[0,.86,0,.55,.74],[.9,.74,0,.4,.52]],F,B,{seg:10,farbe:(u,h)=>h>.3?(Math.floor(u*9)%2?0x6e4a30:0x8a5c38):null});
  [[.65,1],[-.7,1],[.65,-1],[-.7,-1]].forEach(p=>{loft(g,[[p[0],.7,p[1]*.45,.26],[p[0]+.05,.4,p[1]*.72,.18],[p[0]+.1,.12,p[1]*.74,.14]],F,B,{seg:6});fuss(g,p[0]+.12,p[1]*.74,.17,F,4)});
  [-1,1].forEach(q=>{for(let i=0;i<5;i++)horn(g,[-.8+i*.42,.95,q*.62],[-.95+i*.44,1.25+(i===3?.3:0),q*(1.05+(i===3?.45:0))],.12,0xf0dcae)});
  const sw=grp(-.95,.72,0,g);t.schwanz=sw;loft(sw,[[.1,0,0,.38,.46],[-.8,-.18,0,.24],[-1.9,-.4,0,.03]],F,B,{farbe:(u,h)=>h>.3&&Math.floor(u*8)%2?0x6e4a30:null});
  const k=grp(.9,.82,0,g);t.kopf=k;kopfForm(k,-.05,.05,1.15,.62,.66,F,B,{schnauze:.44});sph(.17,0xd89a78,1.1,0,0,k,.7,.8,1);return t}
/* ---------- Jura ---------- */
function brachiosaurus(par,x,z,dreh,s,f){const t=tierGrp(par,x,z,dreh,s),g=t.g,F=f||0x6e9a8a,B=0xd8e4c0;
  loft(g,[[-1.9,3.5,0,.9,.9],[-.8,3.7,0,1.4,1.35],[.6,4.2,0,1.65,1.4],[1.7,4.5,0,1.1,1]],F,B,{seg:12,farbe:(u,h,j)=>h>.35&&(Math.floor(u*9)+j)%4===0?dunkler(F,.84):null});
  [-1,1].forEach(q=>{saeule(g,1.35,q*1,3.5,.5,F);saeule(g,-1.35,q*.95,2.8,.55,F)});
  const sw=grp(-1.9,3.45,0,g);t.schwanz=sw;loft(sw,[[.3,0,0,.88],[-1.2,-.55,0,.55],[-2.8,-1.5,0,.28],[-4.4,-2.2,0,.05]],F,B,{seg:9});
  const k=grp(1.6,4.7,0,g);t.kopf=k;loft(k,[[-.4,-.15,0,1,.82],[.7,1,0,.6,.52],[1.5,2.5,0,.4,.36],[2.1,4,0,.3,.28],[2.65,4.55,0,.27,.26]],F,B,{seg:10,teil:4});
  kopfForm(k,2.5,4.7,1.25,.78,.62,F,B,{schnauze:.66,ay:.2});sph(.3,F,2.95,5.04,0,k,1.3,.8,.9);return t}
function diplodocus(par,x,z,dreh,s,f){const t=tierGrp(par,x,z,dreh,s),g=t.g,F=f||0xa8885c,B=0xeadcb4;
  loft(g,[[-1.7,2.5,0,.75,.72],[-.5,2.65,0,1.15,1.05],[.8,2.5,0,1,.9],[1.6,2.45,0,.65,.62]],F,B,{seg:11,farbe:(u,h)=>h>.45&&Math.floor(u*13)%2?dunkler(F,.8):null});
  [-1,1].forEach(q=>{saeule(g,1.05,q*.72,1.9,.36,F);saeule(g,-1.15,q*.75,2.1,.44,F)});for(let i=0;i<9;i++)cone(.11,.3,dunkler(F),-1.4+i*.32,3.5+Math.sin(i/8*3.14)*.3-.12,0,g);
  const sw=grp(-1.7,2.5,0,g);t.schwanz=sw;loft(sw,[[.3,0,0,.72],[-1.6,-.2,.1,.42],[-3.4,-.9,.5,.22],[-5.2,-1.55,1.2,.1],[-6.8,-1.75,1.9,.02]],F,B,{seg:8,farbe:(u,h)=>h>.45&&Math.floor(u*15)%2?dunkler(F,.8):null});
  const k=grp(1.55,2.55,0,g);t.kopf=k;loft(k,[[-.3,0,0,.66,.55],[1,.35,0,.38,.34],[2.4,.75,0,.26,.24],[3.4,1.15,0,.2,.2]],F,B,{seg:9,teil:4});kopfForm(k,3.28,1.18,.95,.46,.44,F,B,{schnauze:.6});return t}
function stegosaurus(par,x,z,dreh,s,f){const t=tierGrp(par,x,z,dreh,s),g=t.g,F=f||0x7e9a44,B=0xe4d89a,P=0xf4842c;
  loft(g,[[-1.7,2.05,0,.72,.68],[-.7,2.35,0,1.15,.98],[.5,2,0,1,.88],[1.45,1.45,0,.6,.55]],F,B,{seg:11});
  [-1,1].forEach(q=>{saeule(g,-.85,q*.74,1.75,.38,F);saeule(g,1.05,q*.66,1.1,.28,F)});
  /* zwei versetzte Reihen großer Rückenplatten */
  const platte=(par2,px,py,pz,gr)=>{const m=grp(px,py,pz,par2);m.rotation.x=pz*.75;haut(m,[[-.42*gr,-.1,0],[.42*gr,-.1,0],[.5*gr,.45*gr,0],[.12*gr,.98*gr,0],[-.12*gr,.98*gr,0],[-.5*gr,.45*gr,0]],P);haut(m,[[-.22*gr,.1,.04],[.22*gr,.1,.04],[.24*gr,.45*gr,.04],[0,.72*gr,.04],[-.24*gr,.45*gr,.04]],0xffd458);haut(m,[[-.22*gr,.1,-.04],[.22*gr,.1,-.04],[.24*gr,.45*gr,-.04],[0,.72*gr,-.04],[-.24*gr,.45*gr,-.04]],0xffd458)};
  [[1.4,1.95,.6],[1.0,2.4,.8],[.55,2.75,1],[.05,3.05,1.2],[-.5,3.3,1.35],[-1.05,3.1,1.25],[-1.55,2.65,1]].forEach((p,i)=>platte(g,p[0],p[1],i%2?.22:-.22,p[2]));
  const sw=grp(-1.7,2.05,0,g);t.schwanz=sw;loft(sw,[[.3,0,0,.7],[-.9,-.2,0,.44],[-2.1,-.55,0,.26],[-3.2,-.65,0,.08]],F,B,{seg:9});platte(sw,-.35,.4,-.18,.8);platte(sw,-.85,.2,.16,.6);platte(sw,-1.35,-.05,-.12,.45);
  [-1,1].forEach(q=>{horn(sw,[-2.5,-.55,q*.15],[-2.85,.45,q*1],.14,0xf6ecd4);horn(sw,[-3.0,-.6,q*.08],[-3.65,.2,q*.8],.12,0xf6ecd4)});
  const k=grp(1.4,1.4,0,g);t.kopf=k;loft(k,[[-.2,.05,0,.5,.45],[.45,-.1,0,.3,.28],[.95,-.2,0,.22,.22]],F,B);kopfForm(k,.85,-.14,.9,.46,.44,F,B,{schnauze:.42});return t}
/* Raubsaurier (Allosaurus, T-Rex): großer Kopf, kurze Arme, kräftige Beine, langer Schwanz */
function raubsaurier(par,x,z,dreh,s,o){const t=tierGrp(par,x,z,dreh,s),g=t.g,F=o.f,B=o.b,H=2.6,D=o.dick||.66,streif=(u,h)=>h>.35&&o.streifen&&Math.floor(u*10)%2?o.streifen:null;
  loft(g,[[-1.1,H+.35,0,D*1.15,D*1.05],[0,H+.55,0,D*1.5,D*1.25],[.9,H+.85,0,D*1.3,D*1.05],[1.55,H+1.35,0,D*.85,D*.75]],F,B,{seg:11,farbe:streif});
  [-1,1].forEach(q=>{laufbein(g,-.35,q*D*1.18,H,D,F,F);const ax=1.25,ay=H+.55,az=q*D*.95;loft(g,[[ax,ay,az,.24],[ax+.32,ay-.5,az+q*.14,.16],[ax+.78,ay-.55,az+q*.1,.11]],F,B,{seg:6});const n=o.finger;for(let i=0;i<n;i++)horn(g,[ax+.74,ay-.55,az+q*.1+(i-(n-1)/2)*.12],[ax+1.12,ay-.76,az+q*.12+(i-(n-1)/2)*.24],.065,0xf4ead0)});
  const sw=grp(-1.05,H+.35,0,g);t.schwanz=sw;loft(sw,[[.35,0,0,D*1.12,D],[-1.3,-.05,0,D*.7,D*.58],[-2.9,.05,0,D*.38,D*.3],[-4.6,.3,0,.04]],F,B,{seg:9,farbe:streif});
  const k=grp(1.45,H+1.4,0,g);t.kopf=k;loft(k,[[-.3,-.15,0,D*.9,D*.72],[.35,.35,0,D*.72,D*.6],[.75,.75,0,D*.62,D*.58]],F,B,{seg:10});
  kopfForm(k,.55,.95,o.kl,o.kh,o.kw,F,B,{schnauze:o.sn,ay:.28,auge:.15,braue:o.braue});
  if(o.hoecker)[-1,1].forEach(q=>horn(k,[.55+o.kl*.34,.95+o.kh*.4,q*o.kw*.34],[.55+o.kl*.28,.95+o.kh*.92,q*o.kw*.42],.17,o.hoecker));return t}
function allosaurus(par,x,z,dreh,s){return raubsaurier(par,x,z,dreh,s,{f:0xc0603a,b:0xf2d8a8,streifen:0x7a3626,dick:.55,kl:1.7,kh:.92,kw:.76,sn:.58,finger:3,hoecker:0xe8a030})}
function trex(par,x,z,dreh,s){return raubsaurier(par,x,z,dreh,s,{f:0x6e7c46,b:0xdccf9c,streifen:0x465230,dick:.72,kl:2.2,kh:1.35,kw:1.12,sn:.7,finger:2})}
/* Urvogel: Federn, Flügel mit Krallen, langer Federschwanz */
function feder(g,a,b,br,f){const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2];return haut(g,[a,[a[0]+dx*.35+br,a[1]+dy*.35,a[2]+dz*.35],[a[0]+dx*.82+br*.7,a[1]+dy*.82,a[2]+dz*.82],b,[a[0]+dx*.7-br*.6,a[1]+dy*.7,a[2]+dz*.7],[a[0]+dx*.25-br*.5,a[1]+dy*.25,a[2]+dz*.25]],f)}
function urvogel(par,x,y,z,dreh,s,fliegt){const g=grp(x,y,z,par);g.rotation.y=dreh||0;g.scale.setScalar(s||1);const F=0x3a4a6a,B=0xe8dcc4,R=0x8a3a30,K=0x2f9a8a;
  loft(g,[[-.38,.52,0,.14],[0,.6,0,.28,.25],[.32,.68,0,.2],[.48,.88,0,.11]],F,B,{seg:8});
  const kopf=grp(.52,.94,0,g);sph(.15,K,0,0,0,kopf,1.15,1,.95);
  /* spitze Echsenschnauze mit offenem Kiefer und sichtbaren kleinen Zähnen (kein Vogelschnabel) */
  loft(kopf,[[.06,.025,0,.085,.1],[.26,.03,0,.05,.07],[.46,.025,0,.018,.025]],K,K,{seg:7,schatten:false});loft(kopf,[[.05,-.1,0,.035,.075],[.24,-.135,0,.025,.05],[.43,-.13,0,.012,.018]],0x8a7a8a,null,{seg:6,schatten:false});
  for(let i=0;i<4;i++)[-1,1].forEach(q=>{const x=.2+i*.068,br=.062-i*.012;cone(.019,.062,0xffffff,x,-.035,q*br,kopf).rotation.x=Math.PI;cone(.016,.048,0xffffff,x+.033,-.09,q*br,kopf)});[-1,1].forEach(q=>sph(.013,0x1c1410,.4,.05,q*.025,kopf));
  augen(kopf,.07,.06,.11,.05);for(let i=0;i<3;i++)feder(kopf,[-.02,.1,0],[-.22+i*.04,.3-i*.07,0],.04,R);
  /* langer Schwanz mit Federn zu beiden Seiten */
  loft(g,[[-.35,.52,0,.1],[-.8,.46,0,.05],[-1.3,.44,0,.015]],F,F,{seg:5,schatten:false});for(let i=0;i<6;i++)[-1,1].forEach(q=>feder(g,[-.55-i*.14,.48-i*.006,0],[-.82-i*.15,.5,q*(.3-i*.012)],.06,i%2?R:K));
  if(!fliegt)[-1,1].forEach(q=>{rohr(g,[.02,.4,q*.12],[.06,.05,q*.14],.035,0xc89a50);[-.08,.08].forEach(d=>rohr(g,[.06,.05,q*.14],[.22,.02,q*.14+d],.022,0xc89a50))});
  const fl=[-1,1].map(q=>{const f=grp(.12,.72,q*.2,g);loft(f,[[.05,0,0,.07],[.12,.03,q*.45,.045],[.18,0,q*.82,.03]],F,F,{seg:5,schatten:false});for(let i=0;i<7;i++)feder(f,[.1-i*.01,0,q*(.08+i*.11)],[-.42-(i%2)*.04,-.03,q*(.16+i*.17)],.08,i<3?F:i<5?K:R);for(let i=0;i<3;i++)horn(f,[.18,0,q*(.76+i*.04)],[.36,-.02+i*.05,q*(.84+i*.06)],.025,0xf4ead0);if(!fliegt)f.rotation.x=q*.55;return f});return{g,kopf,fl}}
/* Fischsaurier: wie ein Delfin, lange Schnauze, großes Auge, senkrechte Schwanzflosse */
function fischsaurier(par,x,y,z,dreh,s,f){const g=grp(x,y,z,par);g.rotation.y=dreh||0;g.scale.setScalar(s||1);const F=f||0x3c6e9a,B=0xe4eef4;
  loft(g,[[-1.7,0,0,.13,.08],[-1,0,0,.4,.28],[0,0,0,.6,.46],[.8,0,0,.46,.36],[1.25,-.02,0,.27,.22],[1.7,-.07,0,.11,.1],[2.45,-.1,0,.045,.045]],F,B,{seg:10});
  augen(g,1.08,.1,.22,.17);loft(g,[[1.25,-.14,.2,.018],[1.8,-.13,.09,.015],[2.35,-.12,.04,.01]],0x1c2c3c,null,{seg:4,schatten:false});loft(g,[[1.25,-.14,-.2,.018],[1.8,-.13,-.09,.015],[2.35,-.12,-.04,.01]],0x1c2c3c,null,{seg:4,schatten:false});
  haut(g,[[.35,.52,0],[-.2,1.15,0],[-.35,1.12,0],[-.38,.52,0]],F);const sw=grp(-1.62,0,0,g);haut(sw,[[.1,.05,0],[-.55,.85,0],[-.72,.82,0],[-.38,0,0],[-.66,-.62,0],[-.5,-.66,0],[.1,-.05,0]],F);
  [-1,1].forEach(q=>{haut(g,[[.75,-.3,q*.28],[.1,-.62,q*.95],[-.12,-.6,q*.88],[.28,-.36,q*.34]],F);haut(g,[[-.7,-.2,q*.2],[-1.05,-.45,q*.55],[-1.15,-.42,q*.5],[-1,-.24,q*.18]],F)});vm(sw);return{g,schwanz:sw}}
/* Paddelsaurier: vier große Flossen, sehr langer Hals, kleiner Kopf */
function paddelsaurier(par,x,y,z,dreh,s,f){const g=grp(x,y,z,par);g.rotation.y=dreh||0;g.scale.setScalar(s||1);const F=f||0x4a8a7e,B=0xe0ecd0;
  loft(g,[[-1.7,0,0,.28,.3],[-.8,.02,0,.62,.82],[.3,.05,0,.7,.92],[1.1,.1,0,.4,.5]],F,B,{seg:10,farbe:(u,h,j)=>h>.4&&(Math.floor(u*8)+j)%3===0?dunkler(F,.8):null});
  loft(g,[[-1.6,0,0,.3],[-2.4,.02,0,.13],[-2.95,.06,0,.02]],F,B,{seg:7});
  const fl=[];[[.75,1],[-.9,1],[.75,-1],[-.9,-1]].forEach(p=>{const q=p[1],fg=grp(p[0],-.12,q*.65,g);loft(fg,[[0,0,0,.2],[-.15,-.12,q*.55,.09,.34],[-.5,-.22,q*1.2,.05,.24],[-.82,-.25,q*1.55,.02,.04]],F,B,{seg:7});vm(fg);fl.push(fg)});
  const k=grp(1.1,.15,0,g);loft(k,[[-.3,-.05,0,.4],[.45,.55,0,.22],[.75,1.5,0,.16],[1.15,2.35,0,.14],[1.6,2.6,0,.14]],F,B,{seg:8,teil:4});kopfForm(k,1.5,2.62,.75,.42,.4,F,B,{schnauze:.55});vm(k);return{g,kopf:k,fl}}
/* ---------- Kreide ---------- */
function dreihorn(par,x,z,dreh,s,f){const t=tierGrp(par,x,z,dreh,s),g=t.g,F=f||0x9a7ab0,B=0xe8dcc4,N=0xd2607a;
  loft(g,[[-1.5,1.75,0,.72,.78],[-.6,1.95,0,1.12,1.12],[.4,1.9,0,1.05,1],[1.15,1.8,0,.72,.72]],F,B,{seg:11,farbe:(u,h,j)=>h>.5&&(Math.floor(u*10)+j)%3===0?dunkler(F,.82):null});
  [-1,1].forEach(q=>{saeule(g,.85,q*.82,1.25,.36,F);saeule(g,-.95,q*.84,1.35,.42,F)});
  const sw=grp(-1.45,1.75,0,g);t.schwanz=sw;loft(sw,[[.3,0,0,.7],[-.7,-.3,0,.4],[-1.8,-.75,0,.05]],F,B,{seg:8});
  const k=grp(1.35,2.05,0,g);t.kopf=k;loft(k,[[-.55,-.05,0,.7,.66],[.1,0,0,.6,.58]],F,B);
  /* Nackenschild mit Zacken am Rand */
  const sc=grp(.05,.45,0,k);sc.rotation.z=.42;const rand=[];for(let i=0;i<=12;i++){const a=-.55+i/12*(Math.PI+1.1);rand.push([0,Math.sin(a)*1.25+.12,Math.cos(a)*1.42])}haut(sc,rand,N);haut(sc,rand.map(p=>[.06,p[1]*.7+.04,p[2]*.7]),F);haut(sc,rand.map(p=>[-.06,p[1]*.9,p[2]*.9]),F);
  rand.forEach(p=>{sph(.15,0xf2e2b8,0,p[1],p[2],sc,.55,1,1)});
  loft(k,[[0,.05,0,.6,.55],[.6,.02,0,.52,.48],[1.15,-.2,0,.34,.32],[1.45,-.34,0,.24,.22]],F,F,{seg:10});loft(k,[[1.35,-.3,0,.25,.23],[1.68,-.45,0,.14,.13],[1.78,-.68,0,.015]],0xd8a850,null,{seg:8});loft(k,[[.35,-.42,0,.22,.34],[.95,-.55,0,.14,.24],[1.4,-.6,0,.07,.1]],B,B,{seg:7,schatten:false});
  augen(k,.7,.14,.44,.15);[-1,1].forEach(q=>{horn(k,[.45,.4,q*.34],[1.75,1.28,q*.52],.2,0xfbf0d4,[.98,1.02,q*.44]);loft(k,[[.55,-.42,q*.42,.03],[1,-.46,q*.34,.03],[1.45,-.52,q*.18,.02]],0x4a2830,null,{seg:4,schatten:false})});horn(k,[1.2,.02,0],[1.5,.62,0],.15,0xfbf0d4);return t}
/* Entenschnabel-Saurier: langer Röhrenkamm, breiter Schnabel */
function entenschnabel(par,x,z,dreh,s,f,ohne){const t=tierGrp(par,x,z,dreh,s),g=t.g,F=f||0x4a9aa0,B=0xf0e4b8,KA=0xe05a34;
  loft(g,[[-1.1,2.3,0,.66,.6],[-.1,2.4,0,.98,.78],[.85,2.35,0,.78,.66],[1.4,2.55,0,.44,.4]],F,B,{seg:11,farbe:(u,h)=>h>.45&&Math.floor(u*9)%2?dunkler(F,.8):null});
  [-1,1].forEach(q=>{laufbein(g,-.4,q*.74,2,.52,F,F);loft(g,[[.95,2.05,q*.55,.24],[1.25,1.25,q*.66,.15],[1.4,.5,q*.62,.12],[1.46,.1,q*.62,.13]],F,B,{seg:6});fuss(g,1.46,q*.62,.16,F,3,0x4a4038)});
  const sw=grp(-1.05,2.3,0,g);t.schwanz=sw;loft(sw,[[.2,0,0,.66,.5],[-1,-.1,0,.52,.26],[-2.4,-.35,0,.3,.13],[-3.7,-.45,0,.03]],F,B);
  const k=grp(1.3,2.65,0,g);t.kopf=k;loft(k,[[-.2,-.15,0,.5,.4],[.4,.4,0,.32,.28],[.7,1.05,0,.27,.25]],F,B);kopfForm(k,.62,1.15,1.1,.6,.55,F,B,{schnauze:.45});
  sph(.28,0xf0a838,1.68,1.05,0,k,1.2,.42,1.15);if(ohne)sph(.16,KA,1.08,1.42,0,k,1.5,.6,.7);else{loft(k,[[1.08,1.34,0,.17,.12],[.45,1.75,0,.14,.1],[-.35,2.05,0,.13,.1],[-.95,2.08,0,.11,.09]],KA,0xf0a838,{seg:7,teil:4});sph(.12,KA,-.98,2.08,0,k)}return t}
/* Panzersaurier mit Knochenplatten, Stacheln und Schwanzkeule */
function panzersaurier(par,x,z,dreh,s){const t=tierGrp(par,x,z,dreh,s),g=t.g,F=0xa87a4c,B=0xe8d4a8,P=0x7a5234,SP=0xf2e4c0;
  loft(g,[[-1.5,1,0,.45,.8],[-.5,1.15,0,.72,1.35],[.5,1.15,0,.66,1.2],[1.25,1,0,.42,.7]],F,B,{seg:12});
  [-1,1].forEach(q=>{saeule(g,.75,q*.86,.72,.28,F);saeule(g,-.85,q*.9,.75,.32,F)});
  for(let i=0;i<7;i++){const u=-1.35+i*.43,br=1.35*(1-Math.pow(Math.abs(u+.1)/2.1,2)),hh=.7*(1-Math.pow(Math.abs(u+.1)/2.4,2));[-.66,-.22,.22,.66].forEach((a,j)=>sph(.2,P,u+(j%2)*.1,1.17+hh*Math.cos(a*1.15)-.02,Math.sin(a*1.15)*br,g,1.1,.55,.95));[-1,1].forEach(q=>horn(g,[u,1.05,q*br*.93],[u-.1,1.1,q*(br+.5)],.15,SP))}
  const sw=grp(-1.5,1,0,g);t.schwanz=sw;loft(sw,[[.2,0,0,.45,.66],[-.8,-.1,0,.26,.34],[-1.8,-.15,0,.16],[-2.5,-.15,0,.14]],F,B);[-1,1].forEach(q=>{for(let i=0;i<3;i++)horn(sw,[-.3-i*.5,-.02,q*(.5-i*.12)],[-.5-i*.5,0,q*(.82-i*.16)],.09,SP)});
  sph(.4,P,-2.75,-.14,.24,sw,1.1,.75,.95);sph(.4,P,-2.75,-.14,-.24,sw,1.1,.75,.95);sph(.2,F,-2.5,-.12,0,sw,1.3,.9,1);
  const k=grp(1.3,.98,0,g);t.kopf=k;kopfForm(k,-.05,.05,1.15,.68,.86,F,B,{schnauze:.55,ay:.2});[-1,1].forEach(q=>{horn(k,[.15,.28,q*.34],[-.15,.55,q*.72],.14,SP);horn(k,[.2,-.1,q*.4],[0,-.18,q*.75],.11,SP)});for(let i=0;i<3;i++)sph(.14,P,.18+i*.24,.4-i*.06,0,k,1,.5,1.6);return t}
/* Dickkopfsaurier: hohe runde Kuppel mit Höckerkranz */
function dickkopf(par,x,z,dreh,s,f){const t=tierGrp(par,x,z,dreh,s),g=t.g,F=f||0xc8843c,B=0xf4e0b0;
  loft(g,[[-.7,1.35,0,.36,.34],[0,1.42,0,.58,.48],[.6,1.5,0,.45,.4],[.95,1.72,0,.26]],F,B,{seg:10,farbe:(u,h)=>h>.45&&Math.floor(u*8)%2?0x8a4a24:null});
  [-1,1].forEach(q=>{laufbein(g,-.25,q*.46,1.2,.32,F,F);loft(g,[[.65,1.3,q*.34,.12],[.9,.9,q*.4,.08],[1.12,.82,q*.38,.06]],F,B,{seg:5});sph(.08,F,1.18,.8,q*.38,g)});
  const sw=grp(-.65,1.35,0,g);t.schwanz=sw;loft(sw,[[.15,0,0,.36,.32],[-.8,-.05,0,.2],[-1.9,-.1,0,.03]],F,B);
  const k=grp(.9,1.75,0,g);t.kopf=k;loft(k,[[-.15,-.1,0,.28],[.2,.25,0,.2],[.35,.5,0,.2]],F,B);kopfForm(k,.24,.52,.82,.48,.46,F,B,{schnauze:.5,ay:.1});sph(.34,0x7a8ac0,.45,.76,0,k,1.05,.86,.92);for(let i=0;i<11;i++){const a=1+i/10*4.3;sph(.075,0xf4e4c0,.45+Math.cos(a)*.37,.68,Math.sin(a)*.35,k)}[-.12,0,.12].forEach(q=>sph(.05,0xf4e4c0,.92,.62,q,k));return t}
/* Raubsaurier mit Federn (Velociraptor) und Oviraptor mit Kamm */
function federsaurier(par,x,z,dreh,s,art){const t=tierGrp(par,x,z,dreh,s),g=t.g,F=art?0x2f8a86:0x8a4a2c,B=art?0xf4e8cc:0xf0dcb4,D=art?0xf2a02c:0x3a2a20,H=.95;
  loft(g,[[-.45,H+.15,0,.28,.26],[.1,H+.22,0,.4,.32],[.55,H+.35,0,.27,.24],[.75,H+.55,0,.16]],F,B,{seg:9,farbe:(u,h)=>h>.5&&Math.floor(u*7)%2?D:null});
  [-1,1].forEach(q=>{laufbein(g,-.15,q*.3,H,.2,F,F);horn(g,[.04,.14,q*.2],[.24,.32,q*.17],.05,0x2a2018);
    /* Arme mit langen Federn */
    loft(g,[[.45,H+.28,q*.24,.09],[.6,H,q*.46,.06],[.92,H+.04,q*.48,.045]],F,F,{seg:5,schatten:false});for(let i=0;i<5;i++)feder(g,[.5+i*.1,H+.14-i*.03,q*(.32+i*.04)],[0+i*.13,H-.28+i*.02,q*(.5+i*.06)],.07,i%2?D:F);for(let i=0;i<3;i++)horn(g,[.92,H+.04,q*.48],[1.14,H-.06+i*.07,q*(.44+i*.06)],.028,0xf4ead0)});
  const sw=grp(-.4,H+.15,0,g);t.schwanz=sw;loft(sw,[[.1,0,0,.26],[-.7,.06,0,.12],[-1.6,.2,0,.04]],F,B,{seg:7});for(let i=0;i<5;i++)[-1,1].forEach(q=>feder(sw,[-.85-i*.17,.08+i*.03,0],[-1.25-i*.2,.12+i*.045,q*(.46-i*.03)],.08,i%2?D:F));feder(sw,[-1.45,.18,0],[-2.15,.3,0],.14,D);
  const k=grp(.72,H+.6,0,g);t.kopf=k;loft(k,[[-.08,-.08,0,.17],[.14,.2,0,.12],[.25,.42,0,.12]],F,B,{seg:7});
  if(art){kopfForm(k,.17,.46,.5,.36,.32,F,B,{schnauze:.55});loft(k,[[.62,.47,0,.1],[.76,.38,0,.05],[.8,.28,0,.008]],0xf0c040,null,{seg:6});haut(k,[[.28,.6,0],[.38,.95,0],[.54,.9,0],[.6,.56,0]],0xe0402c)}
  else{kopfForm(k,.17,.46,.72,.34,.3,F,B,{schnauze:.5});for(let i=0;i<5;i++)feder(k,[.28-i*.03,.6-i*.02,0],[-.04-i*.07,.86-i*.09,0],.05,i%2?D:F)}return t}
/* Segelrückensaurier (Spinosaurus): Krokodilschnauze, hohes Segel */
function segelruecken(par,x,z,dreh,s){const t=tierGrp(par,x,z,dreh,s),g=t.g,F=0x5a7090,B=0xdcd4b0,SE=0xe0602c,H=2.2;
  loft(g,[[-1.4,H+.3,0,.62,.6],[-.2,H+.4,0,.95,.8],[.9,H+.5,0,.75,.66],[1.7,H+.85,0,.45,.42]],F,B,{seg:11});
  const o=[],u=[];for(let i=0;i<=12;i++){const x2=-1.7+i*.28,h2=Math.sin(Math.PI*(i+.5)/13);o.push([x2,H+1+h2*2.15,0]);u.push([x2,H+.78+Math.sin(Math.PI*(i+.5)/13)*.4,0])}haut(g,o.concat(u.reverse()),SE);o.forEach((p,i)=>rohr(g,[p[0],H+.9,0],[p[0],p[1]+.04,0],.05,i%2?0x8a2c1c:0xa83a20));
  [-1,1].forEach(q=>{laufbein(g,-.6,q*.7,H-.1,.46,F,F);loft(g,[[1.05,H+.25,q*.6,.26],[1.35,H-.55,q*.82,.17],[1.9,H-.75,q*.8,.12]],F,B,{seg:6});for(let i=-1;i<=1;i++)horn(g,[1.9,H-.75,q*.8+i*.12],[2.3,H-1,q*.82+i*.24],.07,0xf4ead0)});
  const sw=grp(-1.35,H+.3,0,g);t.schwanz=sw;loft(sw,[[.35,0,0,.62,.55],[-1.2,-.35,0,.45,.3],[-3,-.7,0,.26,.12],[-4.4,-.8,0,.03]],F,B,{farbe:(u2,h)=>h>.4&&Math.floor(u2*10)%2?dunkler(F,.8):null});
  const k=grp(1.65,H+.85,0,g);t.kopf=k;loft(k,[[-.2,-.05,0,.5,.42],[.5,.4,0,.34,.3],[.95,.6,0,.3,.28]],F,B);loft(k,[[.85,.65,0,.34,.32],[1.35,.66,0,.28,.25],[1.9,.52,0,.14,.13],[2.65,.46,0,.14,.14],[2.95,.4,0,.09,.1]],F,F,{seg:9});loft(k,[[.95,.4,0,.14,.26],[1.7,.32,0,.09,.12],[2.8,.28,0,.08,.1]],B,B,{seg:7});augen(k,1.3,.84,.22,.12);sph(.14,SE,1.52,.96,0,k,1.6,.8,.5);
  [-1,1].forEach(q=>{loft(k,[[1.05,.46,q*.3,.03],[1.8,.4,q*.14,.025],[2.85,.38,q*.11,.02]],0x2a1c24,null,{seg:4,schatten:false});for(let i=0;i<5;i++)cone(.035,.12,0xfffbe8,1.9+i*.2,.35,q*.12,k).rotation.x=Math.PI;sph(.04,0x14100c,2.5,.58,q*.08,k)});return t}
/* Flugsaurier: Flughaut, langer Schnabel, Kamm */
function flugsaurier(par,x,y,z,dreh,s,k0){const g=grp(x,y,z,par);g.rotation.y=dreh||0;g.scale.setScalar(s||1);const F=[0x9a6a48,0x6a6e8a,0xa8845a][(k0||0)%3],H=[0xd8a070,0x9aa0c8,0xe0bc88][(k0||0)%3],K=[0xe04a2c,0xf0a020,0x2f9ac0][(k0||0)%3],B=0xf0e4cc;
  loft(g,[[-.55,0,0,.1],[-.1,0,0,.3,.28],[.35,.05,0,.2],[.7,.25,0,.11]],F,B,{seg:8});
  const kopf=grp(.72,.32,0,g);loft(kopf,[[-.1,-.08,0,.12],[.12,.15,0,.17,.15],[.4,.12,0,.12,.1],[.9,.02,0,.06,.05],[1.35,-.06,0,.012]],F,B,{seg:7});haut(kopf,[[.2,.24,0],[-.15,.32,0],[-.75,.6,0],[-.2,.1,0],[.1,.12,0]],K);augen(kopf,.24,.2,.12,.065);loft(kopf,[[.35,.02,0,.05,.09],[1.25,-.09,0,.012]],0xf0c050,null,{seg:5,schatten:false});
  const fl=[-1,1].map(q=>{const f=grp(.1,.05,q*.2,g);loft(f,[[.15,0,0,.09],[.4,.02,q*.8,.055],[.45,.02,q*1.5,.045],[.1,0,q*2.4,.025],[-.25,0,q*3.1,.008]],dunkler(F,.8),null,{seg:5,schatten:false});
    haut(f,[[.18,0,0],[.4,0,q*.8],[.45,0,q*1.5],[.1,0,q*2.4],[-.25,0,q*3.1],[-.35,0,q*2.1],[-.5,0,q*1.2],[-.72,0,q*.55],[-.65,0,q*.02]],H);[-.08,.05,.18].forEach(d=>horn(f,[.45,.02,q*1.5],[.7,.0,q*(1.55+d)],.025,0x3a2c20));return f});
  [-1,1].forEach(q=>{rohr(g,[-.4,-.05,q*.12],[-.75,-.3,q*.22],.04,F);sph(.06,F,-.8,-.32,q*.22,g,1.5,.6,1)});return{g,kopf,fl}}
/* ---------- Urmeer und Landgang ---------- */
/* Ammonit: eingerolltes, gekammertes Gehäuse; lebend mit Fangarmen und Auge. flach: nur Gehäuse (Fossil) */
function ammonit(par,x,y,z,dreh,r,seite,fossil){const g=grp(x,y,z,par);g.rotation.y=dreh||0;const P=[],n=34;for(let i=0;i<=n;i++){const u=i/n,a=-Math.PI*.55+(1-u)*Math.PI*4.3,R=r*(.08+.92*Math.pow(u,1.35));P.push([Math.cos(a)*R*.74,Math.sin(a)*R*.74,0,Math.max(.02,R*.3),Math.max(.02,R*.27)])}
  const f1=fossil?0xe4d2a8:0xe8803a,f2=fossil?0xb89a6e:0xfbe4b4;loft(g,P,f1,f1,{seg:7,teil:1,farbe:u=>Math.floor(u*26)%2?f2:null,schatten:false});
  if(!fossil){const e=P[n],tx=e[0]-P[n-2][0],ty=e[1]-P[n-2][1],l=Math.hypot(tx,ty)||1,ux=tx/l,uy=ty/l;sph(r*.2,0xf2a890,e[0]+ux*r*.12,e[1]+uy*r*.12,0,g,1,1,.9);augen(g,e[0]+ux*r*.2,e[1]+uy*r*.2+r*.04,r*.17,r*.09);
    for(let i=0;i<7;i++){const q=(i-3)*.28,vx=ux*Math.cos(q)-uy*Math.sin(q),vy=ux*Math.sin(q)+uy*Math.cos(q),zz=((i%3)-1)*r*.13;loft(g,[[e[0]+ux*r*.2,e[1]+uy*r*.2,zz,r*.07],[e[0]+vx*r*.62,e[1]+vy*r*.62,zz*1.5,r*.045],[e[0]+vx*r*.95+uy*r*.18*(i%2?1:-1),e[1]+vy*r*.95,zz*2,r*.012]],0xf2a890,null,{seg:4,teil:2,schatten:false})}}
  return g}
/* Trilobit: Kopfschild, viele Körperringe in drei Längslappen, Schwanzschild */
function trilobit(par,x,y,z,dreh,s,f){const g=grp(x,y,z,par);g.rotation.y=dreh||0;g.scale.setScalar(s||1);f=f||0x8a5a3a;const D=dunkler(f,.7);
  const k=halbkugel(.55,.34,f,.42,0,0,g);k.scale.set(.42,.34,.62);[-1,1].forEach(q=>{horn(g,[.4,.06,q*.52],[-.35,.04,q*.74],.07,f);sph(.1,0x14100c,.56,.3,q*.28,g);sph(.03,WEISSW,.62,.36,q*.3,g);rohr(g,[.75,.14,q*.14],[1.2,.22,q*.45],.018,D)});sph(.2,D,.5,.24,0,g,1.2,.7,.9);
  for(let i=0;i<7;i++){const px=.1-i*.17,w=.54-i*.035;sph(.1,f,px,.1,0,g,.95,1.1,w*10);sph(.12,D,px,.18,0,g,.85,.9,1.2);[-1,1].forEach(q=>sph(.05,f,px-.05,.06,q*(w+.06),g,1,.6,1.6))}
  const e=halbkugel(.3,.2,f,-1.12,0,0,g);e.scale.set(.28,.2,.34);sph(.09,D,-1.1,.17,0,g,2,.6,.9);return g}
/* Panzerfisch: Kopf und Vorderkörper in Knochenplatten */
function panzerfisch(par,x,y,z,dreh,s){const g=grp(x,y,z,par);g.rotation.y=dreh||0;g.scale.setScalar(s||1);const F=0x5a7486,P=0xc4a874,B=0xe8e0c8;
  loft(g,[[-1.7,0,0,.12,.07],[-1,0,0,.34,.22],[0,0,0,.62,.45]],F,B,{seg:10});loft(g,[[-.05,0,0,.7,.55],[.55,.08,0,.76,.6],[1.15,.06,0,.56,.46],[1.5,-.02,0,.28,.26]],P,B,{seg:9,teil:2,farbe:(u,h)=>h>.2&&Math.floor(u*5)%2?0x8a6e48:null});
  loft(g,[[.5,-.5,0,.14,.4],[1.05,-.44,0,.13,.3],[1.45,-.3,0,.07,.16]],0xb0a488,null,{seg:8});augen(g,1.0,.28,.46,.17);[-1,1].forEach(q=>{loft(g,[[.55,-.3,q*.55,.03],[1.05,-.28,q*.44,.028],[1.48,-.18,q*.22,.02]],0x2c241c,null,{seg:4,schatten:false});liegend(ring(.24,.035,0x5a5244,1.0,.28,q*.5,g,0,12)).rotation.x=0;haut(g,[[.1,-.35,q*.45],[-.5,-.7,q*1.05],[-.65,-.62,q*.95],[-.35,-.34,q*.4]],F)});
  haut(g,[[-.1,.58,0],[-.55,1,0],[-.8,.92,0],[-.65,.4,0]],F);const sw=grp(-1.6,0,0,g);haut(sw,[[.1,.05,0],[-.75,.8,0],[-.85,.65,0],[-.45,0,0],[-.65,-.4,0],[-.5,-.45,0],[.1,-.05,0]],F);vm(sw);return{g,schwanz:sw}}
/* einfacher Urzeitfisch; beine: Fisch mit kräftigen Beinflossen und flachem Kopf (Landgänger) */
function fisch(par,x,y,z,dreh,s,f,beine){const g=grp(x,y,z,par);g.rotation.y=dreh||0;g.scale.setScalar(s||1);
  if(!beine){loft(g,[[-.6,0,0,.05],[-.25,0,0,.2,.11],[.2,0,0,.26,.15],[.55,-.01,0,.12,.09],[.66,-.02,0,.03]],f,0xf4f0d8,{seg:7,teil:2,schatten:false});augen(g,.4,.07,.1,.06);haut(g,[[-.55,0,0],[-.95,.3,0],[-.82,0,0],[-.95,-.3,0]],f);haut(g,[[.1,.22,0],[-.2,.44,0],[-.28,.18,0]],f);return g}
  /* Landgänger: eindeutig ein Fisch (hoher, schuppiger Leib, Kiemenbogen, Rückenflosse, große Schwanzflosse), der sich auf vier fleischige Flossen mit Flossenstrahlen stützt */
  const B=0xf2f0dc,D=dunkler(f,.68),FL=0xf49a34;
  loft(g,[[-.95,.62,0,.13,.07],[-.5,.66,0,.3,.17],[.1,.7,0,.47,.27],[.65,.68,0,.4,.27],[1.05,.62,0,.27,.22],[1.32,.58,0,.1,.11],[1.4,.57,0,.025,.03]],f,B,{seg:12,teil:4,farbe:(u,h,j)=>u<.72&&h>-.5&&(Math.floor(u*17)+j)%2===0?D:null});
  /* Kiemenbogen, Maul, runde Augen an den Seiten */
  [-1,1].forEach(q=>{loft(g,[[.68,1.0,q*.17,.025],[.56,.78,q*.29,.028],[.58,.55,q*.28,.028],[.74,.36,q*.17,.02]],D,null,{seg:5,schatten:false});loft(g,[[1.38,.54,q*.03,.02],[1.22,.5,q*.15,.022],[1.05,.52,q*.22,.012]],0x5a2c24,null,{seg:4,schatten:false});
    sph(.15,0xffd23e,.98,.76,q*.17,g,1,1,.55);sph(.095,0xfffdf4,1.0,.76,q*.23,g,1,1,.5);sph(.058,0x14100c,1.02,.76,q*.27,g,1,1,.5);sph(.02,WEISSW,1.05,.8,q*.3,g)});
  /* große Rückenflosse mit Strahlen */
  haut(g,[[.45,1.08,0],[.12,1.55,0],[-.18,1.4,0],[-.42,1.42,0],[-.55,.92,0],[-.1,1.08,0]],FL);[[.3,.14,1.52],[.02,-.16,1.4],[-.22,-.4,1.38]].forEach(p=>rohr(g,[p[0],1.06,0],[p[1],p[2],0],.016,0x9a4a1c));
  haut(g,[[-.55,.42,0],[-.9,.18,0],[-.62,.16,0],[-.35,.4,0]],FL);
  /* Beinflossen: kurzer kräftiger Stiel, daran ein Flossenfächer mit Strahlen */
  [[.5,1],[-.4,1],[.5,-1],[-.4,-1]].forEach(p=>{const q=p[1],x=p[0];loft(g,[[x,.52,q*.2,.14],[x+.08,.34,q*.46,.1],[x+.18,.18,q*.56,.075]],f,B,{seg:7,schatten:false});
    const a=[x+.14,.2,q*.55],r=[[x+.6,.04,q*.52],[x+.56,.03,q*.72],[x+.36,.03,q*.86],[x+.1,.03,q*.86],[x-.08,.05,q*.72]];haut(g,[a].concat(r),FL);r.forEach(e=>rohr(g,a,[e[0],e[1]+.012,e[2]],.012,0x9a4a1c))});
  const sw=grp(-.92,.62,0,g);haut(sw,[[.08,.1,0],[-.4,.5,0],[-.78,.52,0],[-.66,.22,0],[-.82,0,0],[-.66,-.2,0],[-.74,-.46,0],[-.38,-.38,0],[.08,-.1,0]],FL);[[-.74,.46],[-.64,.2],[-.76,0],[-.64,-.2],[-.68,-.4]].forEach(p=>rohr(sw,[0,0,0],[p[0],p[1],0],.016,0x9a4a1c));vm(sw);g.userData.schwanz=sw;return g}
/* Qualle und Seelilie */
function qualle(par,x,y,z,s,f){const g=grp(x,y,z,par);g.scale.setScalar(s||1);halbkugel(.5,.42,f,0,0,0,g);liegend(ring(.46,.06,WEISSW,0,.02,0,g,0,14));for(let i=0;i<6;i++){const a=i*1.05;loft(g,[[Math.cos(a)*.3,0,Math.sin(a)*.3,.05],[Math.cos(a)*.36,-.4,Math.sin(a)*.36,.03],[Math.cos(a)*.26,-.8,Math.sin(a)*.26,.008]],f,null,{seg:4,teil:2,schatten:false})}augen(g,.4,.2,.14,.07);return g}
function seelilie(par,x,z,h,f){const g=grp(x,0,z,par);loft(g,[[0,0,0,.09],[.15,h*.55,0,.07],[0,h,0,.08]],0xc8a868,null,{seg:5,schatten:false});for(let i=0;i<8;i++){const a=i*.785;loft(g,[[0,h,0,.09],[Math.cos(a)*.42,h+.35,Math.sin(a)*.42,.05],[Math.cos(a)*.5,h+.75,Math.sin(a)*.5,.012]],f,null,{seg:4,teil:2,schatten:false})}return g}
function koralle(g,x,z,s,f){for(let i=0;i<5;i++){const a=i*1.26+x,r=.2+(i%3)*.16;loft(g,[[x,0,z,.14*s],[x+Math.cos(a)*r*s,.45*s,z+Math.sin(a)*r*s,.09*s],[x+Math.cos(a)*r*1.5*s,(.7+(i%3)*.22)*s,z+Math.sin(a)*r*1.5*s,.05*s]],f,null,{seg:5,teil:2,schatten:false});sph(.08*s,f,x+Math.cos(a)*r*1.5*s,(.72+(i%3)*.22)*s,z+Math.sin(a)*r*1.5*s,g)}}
/* Riesenlibelle: langer Leib, vier Flügel, große Augen, sechs Beine */
const FLUEGELM=new THREE.MeshLambertMaterial({color:0xd8f4ff,transparent:true,opacity:.62,side:THREE.DoubleSide,depthWrite:false});
function libelle(par,x,y,z,s,k){const g=grp(x,y,z,par);g.scale.setScalar(s||1);const f=[0x1f9a8a,0x3a62c8,0x6aa82c,0xc04a8a][k%4];
  loft(g,[[-1.25,0,0,.025],[-.7,0,0,.07],[-.2,0,0,.09],[.1,.02,0,.18]],f,0xe8e070,{seg:6,teil:3,farbe:u=>u<.8&&Math.floor(u*14)%2?0x1c2c3a:null,schatten:false});sph(.2,f,.18,.04,0,g,1.1,.9,.9);sph(.14,f,.42,.06,0,g);
  [-1,1].forEach(q=>{sph(.12,0x2a7a30,.52,.12,q*.1,g);sph(.035,WEISSW,.6,.18,q*.13,g);for(let i=0;i<3;i++)rohr(g,[.28-i*.14,-.05,q*.1],[.45-i*.2,-.36,q*.3],.018,0x26242a)});
  const fl=[-1,1].map(q=>{const w=grp(.12,.14,q*.08,g);[[.16,1.25,0],[-.22,1.05,-.25]].forEach(a=>{const fg=gK('fluegel',()=>{const sh=new THREE.Shape();sh.moveTo(0,0);sh.bezierCurveTo(.3,.25,.22,1,0,1);sh.bezierCurveTo(-.2,1,-.16,.2,0,0);const qq=new THREE.ShapeGeometry(sh,5);qq.rotateX(Math.PI/2);return qq});const m=new THREE.Mesh(fg,FLUEGELM);m.position.set(a[0],0,0);m.scale.set(1,1,a[1]*q);m.rotation.y=a[2]*q;w.add(m)});return w});return{g,fl}}
/* beide Flügelpaare zu einem Teil zusammenfassen (spart Zeichenaufrufe); sie flirren durch kurzes Zusammenziehen */
function libelleEins(l){const w=grp(0,0,0,l.g);l.fl.forEach(f=>w.add(f));[l.g,w].forEach(ohneSchatten);vm(l.g,w);l.w=w;return l}
/* Riesen-Tausendfüßer (Arthropleura): viele Glieder, viele Beine, freundliches Gesicht */
function tausendfuss(par,x,z,dreh,s){const g=grp(x,0,z,par);g.rotation.y=dreh||0;g.scale.setScalar(s||1);for(let i=0;i<9;i++){const px=1.5-i*.36,w=.55-Math.abs(i-3.5)*.035,zz=Math.sin(i*.7)*.18;sph(.26,i%2?0x8a3a28:0xa84e30,px,.34,zz,g,.95,.72,w*3.4);sph(.12,0xe8a050,px,.5,zz,g,1,.5,1.6);[-1,1].forEach(q=>rohr(g,[px,.28,zz+q*w*.7],[px+.06,.03,zz+q*(w+.34)],.045,0x4a241a))}
  sph(.3,0xa84e30,1.88,.4,Math.sin(-.4)*.1,g,1,.85,1.15);augen(g,2.08,.5,.17,.085);[-1,1].forEach(q=>loft(g,[[2.05,.55,q*.12,.035],[2.4,.78,q*.3,.025],[2.65,.7,q*.5,.01]],0x4a241a,null,{seg:4,schatten:false}));return g}
/* Segelechse (Dimetrodon): gespreizte Beine, großes Rückensegel */
function segelechse(par,x,z,dreh,s,f){const t=tierGrp(par,x,z,dreh,s),g=t.g,F=f||0x9a8438,B=0xecdca4;
  loft(g,[[-.9,.72,0,.3,.34],[-.1,.82,0,.44,.5],[.7,.78,0,.34,.4],[1.05,.85,0,.26,.3]],F,B,{seg:10});
  [[.65,1],[-.65,1],[.65,-1],[-.65,-1]].forEach(p=>{loft(g,[[p[0],.72,p[1]*.28,.2],[p[0]-.08,.55,p[1]*.8,.14],[p[0]+.15,.1,p[1]*.88,.1]],F,B,{seg:6});fuss(g,p[0]+.18,p[1]*.88,.13,F,4)});
  const o=[],u=[];for(let i=0;i<=10;i++){const x2=-.95+i*.19,h2=Math.sin(Math.PI*(i+.6)/11.2);o.push([x2,1.05+h2*1.35,0]);u.push([x2,1.02+h2*.12,0])}haut(g,o.concat(u.reverse()),0xe06a28);o.forEach((p,i)=>rohr(g,[p[0],1,0],[p[0],p[1]+.1,0],.035,i%2?0x8a3418:0xf0b040));
  const sw=grp(-.85,.72,0,g);t.schwanz=sw;loft(sw,[[.1,0,0,.3],[-.8,-.28,0,.16],[-1.9,-.52,0,.025]],F,B);
  const k=grp(1,.88,0,g);t.kopf=k;kopfForm(k,0,.1,.95,.62,.52,F,B,{schnauze:.52});return t}
/* ---------- Eiszeit ---------- */
/* zotteliges Fell: viele weiche, hängende Büschel, die einander überlappen */
function zottel(g,a,r,n,f,lang,ph){const m=n*2;for(let i=0;i<m;i++){const w=i/m*6.283+(ph||0),x=a[0]+Math.cos(w)*r[0],z=a[2]+Math.sin(w)*r[2]*.94,l=lang*(.8+((i*7)%5)*.1);sph(.5,i%3?f:dk(f,1.18),x,a[1]-l*.12,z,g,.52,l*1.05,.4)}}
function mammut(par,x,z,dreh,s,jung){const t=tierGrp(par,x,z,dreh,s),g=t.g,F=jung?0xa8703c:0x7a4c2c,D=dunkler(F,.78),S=0xfbf2dc;
  loft(g,[[-1.7,2.2,0,.75,.85],[-.9,2.55,0,1.2,1.2],[.2,2.95,0,1.55,1.28],[1.15,2.8,0,1.05,.95]],F,D,{seg:12});
  [-1,1].forEach(q=>{saeule(g,.75,q*.82,1.9,.46,F,0xd8c8a8);saeule(g,-1.15,q*.8,1.6,.46,F,0xd8c8a8)});
  for(let i=0;i<5;i++)zottel(g,[-1.4+i*.65,1.75+(i>2?.15:0),0],[.35,0,1.1+(i>0&&i<4?.15:0)],7,D,.85,i);
  const sw=grp(-1.9,2.3,0,g);t.schwanz=sw;loft(sw,[[.1,0,0,.2],[-.35,-.55,0,.09],[-.4,-1.1,0,.1]],F,D,{seg:6});
  const k=grp(1.45,3.05,0,g);t.kopf=k;loft(k,[[-.35,-.15,0,.9,.82],[.35,.15,0,1,.82],[.85,-.15,0,.66,.6]],F,F,{seg:11});sph(.5,F,.25,.85,0,k,1,.95,1);for(let i=0;i<6;i++)cone(.13,.4,D,.35+Math.cos(i)*.3,1.2-(i%2)*.1,Math.sin(i*1.3)*.3,k).rotation.z=(i%3-1)*.4;
  loft(k,[[.95,-.15,0,.4],[1.45,-.95,0,.29],[1.6,-1.85,0,.2],[1.78,-2.4,0,.16],[2.15,-2.35,0,.12]],F,F,{seg:8,teil:4,farbe:(u)=>Math.floor(u*16)%2?D:null});
  augen(k,.9,.12,.55,.12);[-1,1].forEach(q=>{const o=grp(0,0,q*.8,k);sph(.4,F,0,.05,q*.05,o,.35,1,.7);sph(.26,0xb88070,.08,.02,q*.14,o,.2,.9,.6);
    /* lange, nach oben gebogene Stoßzähne */
    if(!jung)loft(k,[[.85,-.65,q*.42,.17],[1.45,-1.7,q*.8,.15],[2.4,-1.85,q*.95,.12],[3.05,-1.15,q*.72,.08],[3.1,-.55,q*.42,.01]],S,S,{seg:7,teil:4});else horn(k,[.9,-.65,q*.34],[1.45,-1.05,q*.5],.1,S)});return t}
function wollnashorn(par,x,z,dreh,s){const t=tierGrp(par,x,z,dreh,s),g=t.g,F=0x9a7248,D=0x74522e,H=0x56463a;
  loft(g,[[-1.5,1.5,0,.62,.68],[-.6,1.65,0,.95,.92],[.4,1.9,0,1.1,.9],[1.1,1.7,0,.72,.68]],F,D,{seg:11});
  [-1,1].forEach(q=>{saeule(g,.75,q*.65,1.05,.32,D,H);saeule(g,-1,q*.66,1.05,.34,D,H)});for(let i=0;i<5;i++)zottel(g,[-1.2+i*.52,1.05,0],[.28,0,.82],6,D,.6,i);
  const sw=grp(-1.6,1.55,0,g);t.schwanz=sw;loft(sw,[[.1,0,0,.14],[-.3,-.5,0,.06],[-.34,-.8,0,.1]],D,D,{seg:6});
  const k=grp(1.4,1.65,0,g);t.kopf=k;loft(k,[[-.45,.1,0,.65,.6],[.15,-.05,0,.58,.52],[.75,-.4,0,.44,.4],[1.25,-.6,0,.36,.38],[1.42,-.65,0,.2,.24]],F,D,{seg:10});augen(k,.55,-.02,.42,.1);
  horn(k,[1.12,-.35,0],[1.85,.82,0],.24,0xd8ccb0,[1.6,.15,0]);horn(k,[.62,.02,0],[.78,.6,0],.17,0xd8ccb0);[-1,1].forEach(q=>{horn(k,[-.2,.55,q*.36],[-.45,1.05,q*.52],.17,D);sph(.05,0x1c120c,1.42,-.52,q*.18,k);loft(k,[[.8,-.74,q*.3,.025],[1.3,-.82,q*.2,.02]],0x2c1c12,null,{seg:4,schatten:false})});return t}
/* Säbelzahnkatze: gelbbraun, Flecken, zwei lange Eckzähne, kurzer Schwanz. liegt: ruht entspannt */
function saebelzahn(par,x,y,z,dreh,s,liegt){const t=tierGrp(par,x,z,dreh,s),g=t.g,F=0xd89a46,B=0xf8ecd0,D=0x8a5424,H=liegt?.55:1.25;g.position.y=y||0;
  loft(g,[[-1,H,0,.42,.42],[-.2,H+.04,0,.5,.48],[.55,H+.18,0,.62,.52],[.95,H+.34,0,.4,.38]],F,B,{seg:11,farbe:(u,h,j)=>h>.2&&(Math.floor(u*11)*3+j)%4===0?D:null});
  if(liegt){[-1,1].forEach(q=>{loft(g,[[.65,H-.1,q*.35,.24],[1.2,.22,q*.42,.2],[1.75,.17,q*.4,.16]],F,B,{seg:7});sph(.2,B,1.85,.16,q*.4,g,1.2,.8,1);sph(.44,F,-.68,.42,q*.4,g,1.2,.95,.7);loft(g,[[-.55,.2,q*.58,.18],[.15,.16,q*.66,.14]],F,B,{seg:6});sph(.17,B,.22,.14,q*.66,g,1.3,.7,1)})}
  else[[.65,1],[-.75,1],[.65,-1],[-.75,-1]].forEach(p=>{loft(g,[[p[0],H+.1,p[1]*.3,.3],[p[0]+(p[0]<0?-.2:.05),H*.55,p[1]*.42,.18],[p[0]+(p[0]<0?.02:.1),.18,p[1]*.42,.15]],F,B,{seg:7});sph(.2,B,p[0]+(p[0]<0?.08:.18),.13,p[1]*.42,g,1.25,.65,1)});
  const sw=grp(-1.05,H+.08,0,g);t.schwanz=sw;loft(sw,[[.1,0,0,.15],[-.3,.08,0,.11],[-.55,.2,0,.03]],F,B,{seg:6});
  const k=grp(.98,H+.55,0,g);t.kopf=k;sph(.45,F,.1,.08,0,k,1.05,.95,.98);sph(.24,B,.48,-.14,.14,k,1,.75,1);sph(.24,B,.48,-.14,-.14,k,1,.75,1);sph(.1,0x6a2c24,.72,-.02,0,k,.8,.8,1.2);loft(k,[[.15,-.38,0,.14,.24],[.5,-.42,0,.1,.18]],B,B,{seg:7});augen(k,.43,.22,.2,.11);
  [-1,1].forEach(q=>{horn(k,[.56,-.22,q*.18],[.58,-.8,q*.17],.085,0xfffbea,[.65,-.52,q*.18]);sph(.14,F,-.05,.47,q*.3,k,.7,1,.9);sph(.08,0x7a3c28,0,.48,q*.31,k,.5,.8,.7);for(let i=0;i<3;i++)rohr(k,[.6,-.1-i*.05,q*.26],[.72,-.06-i*.1,q*.68],.008,0xfffbea)});return t}
function baer(par,x,z,dreh,s,schlaeft){const t=tierGrp(par,x,z,dreh,s),g=t.g,F=0x80522e,B=0x9a6c42,H=schlaeft?.75:1.45;
  loft(g,[[-1.3,H,0,.55,.6],[-.5,H+.08,0,.9,.88],[.4,H+.25,0,.95,.82],[1,H+.35,0,.6,.55]],F,B,{seg:11});
  if(!schlaeft)[[.65,1],[-.9,1],[.65,-1],[-.9,-1]].forEach(p=>{loft(g,[[p[0],H,p[1]*.45,.44],[p[0],H*.5,p[1]*.58,.32],[p[0]+.06,.2,p[1]*.58,.28]],F,F,{seg:8});sph(.34,F,p[0]+.2,.16,p[1]*.58,g,1.35,.55,1);[-1,0,1].forEach(i=>sph(.06,0x2a1c10,p[0]+.64,.1,p[1]*.58+i*.15,g))});
  else[-1,1].forEach(q=>{sph(.45,F,-.85,.4,q*.6,g,1.4,.8,.8);loft(g,[[.6,.5,q*.55,.3],[1.5,.25,q*.45,.24]],F,B,{seg:7});sph(.25,B,1.65,.22,q*.45,g,1.2,.7,1)});
  sph(.18,F,-1.85,H+.1,0,g);
  const k=grp(1.15,H+(schlaeft?0:.55),0,g);t.kopf=k;sph(.62,F,.15,.08,0,k,1.05,1,.98);loft(k,[[.5,-.02,0,.34,.36],[1.0,-.18,0,.24,.26],[1.15,-.2,0,.12,.15]],0xc09468,null,{seg:9});sph(.13,0x1c120c,1.2,-.1,0,k,.9,.8,1.15);
  if(schlaeft)[-1,1].forEach(q=>loft(k,[[.58,.2,q*.4,.025],[.7,.14,q*.42,.025],[.82,.2,q*.36,.02]],0x1c120c,null,{seg:4,schatten:false}));else augen(k,.62,.24,.34,.095);
  [-1,1].forEach(q=>{sph(.2,F,-.05,.62,q*.4,k,.7,1,1);sph(.11,0xc09468,.07,.62,q*.4,k,.4,.9,.9)});return t}
function hirsch(par,x,z,dreh,s){const t=tierGrp(par,x,z,dreh,s),g=t.g,F=0xa87a48,B=0xecd8b0,G=0xd8c08c;
  loft(g,[[-.75,1.5,0,.34,.32],[0,1.55,0,.5,.4],[.65,1.62,0,.4,.34]],F,B,{seg:9});[[.5,.22],[.5,-.22],[-.55,.22],[-.55,-.22]].forEach(p=>{loft(g,[[p[0],1.45,p[1],.16],[p[0]+.05,.75,p[1],.075],[p[0],.1,p[1],.065]],F,F,{seg:6});sph(.09,0x2a1c12,p[0]+.03,.07,p[1],g,1.3,.8,1)});sph(.13,WEISSW,-.98,1.62,0,g,.6,1,1);
  const k=grp(.65,1.72,0,g);t.kopf=k;loft(k,[[-.1,-.05,0,.28],[.3,.4,0,.17],[.45,.75,0,.17]],F,B,{seg:7});kopfForm(k,.34,.82,.7,.42,.38,F,B,{schnauze:.42});
  [-1,1].forEach(q=>{sph(.1,F,.3,1.08,q*.3,k,.6,1.6,.6);loft(k,[[.45,1.05,q*.14,.07],[.25,1.55,q*.42,.055],[.35,1.95,q*.75,.025]],G,G,{seg:5});horn(k,[.4,1.2,q*.2],[.75,1.5,q*.35],.05,G);horn(k,[.25,1.55,q*.42],[.6,1.85,q*.55],.045,G);horn(k,[.27,1.65,q*.5],[-.05,2.05,q*.6],.04,G)});return t}
/* Wildpferd mit Stehmähne */
function wildpferd(par,x,z,dreh,s){const t=tierGrp(par,x,z,dreh,s),g=t.g,F=0xc8984e,B=0xf0dcb0,D=0x4a3220;
  loft(g,[[-.85,1.38,0,.4,.38],[0,1.34,0,.5,.44],[.7,1.45,0,.44,.38]],F,B,{seg:9});[[.55,.24],[.55,-.24],[-.65,.24],[-.65,-.24]].forEach(p=>{loft(g,[[p[0],1.25,p[1],.18],[p[0]+.03,.65,p[1],.085],[p[0],.12,p[1],.08]],F,D,{seg:6,farbe:u=>u>.55?D:null});sph(.11,0x1c120c,p[0]+.03,.08,p[1],g,1.2,.8,1)});
  const sw=grp(-1.05,1.5,0,g);t.schwanz=sw;loft(sw,[[.1,0,0,.1],[-.35,-.4,0,.15],[-.4,-.95,0,.03]],D,D,{seg:6});
  const k=grp(.75,1.6,0,g);t.kopf=k;loft(k,[[-.15,-.1,0,.34,.24],[.25,.35,0,.22,.17],[.45,.65,0,.2,.16]],F,B,{seg:8});kopfForm(k,.35,.72,.82,.46,.38,F,B,{schnauze:.5});[-1,1].forEach(q=>cone(.08,.3,F,.4,1.05,q*.14,k));for(let i=0;i<6;i++)cone(.09,.26,D,-.05+i*.085,.28+i*.13,0,k).rotation.z=.75;return t}
/* kleiner Frosch und Insekten */
function frosch(par,x,y,z,dreh,s){const g=grp(x,y,z,par);g.rotation.y=dreh||0;g.scale.setScalar(s||1);const f=0x62b030;sph(.22,f,0,.2,0,g,1.3,.8,1.1);sph(.15,f,.24,.3,0,g,1,.8,1.2);augen(g,.3,.44,.11,.07);[-1,1].forEach(q=>{sph(.12,f,-.16,.12,q*.24,g,1.5,.6,.8);sph(.05,f,.22,.05,q*.2,g,1.6,.6,1)});return g}
/* ==================== Pflanzen der Urzeit (instanziert: viele Pflanzen, wenige Zeichenaufrufe) ==================== */
const IR={};
/* Ebenen: 'n' nur nah, 'k' Kleinkram (sehr nah), 'a' immer bis in den Dunst (Stämme, Felsen, Zäune), 'f' billige Ersatzkrone, nur wenn die nahe Krone fehlt */
const EBENE={kies:'k',krone:'f'},DNAH=82,DKLEIN=56,DFERN=190;
function inst(k,x,y,z,sx,sy,sz,c,ry,rx,rz,L){if(k==='rund')k='stab';else if(k==='knoten'){k='stab';L=L||'k'}else if(k==='zapfen')k='kegel';L=L||EBENE[k]||'n';const q=k+'|'+L;(IR[q]=IR[q]||[]).push([x,y,z,sx,sy,sz,c,ry||0,rx||0,rz||0])}
/* gefiederter Farnwedel entlang +x, Länge 1, gebogen; beide Seiten sichtbar */
const GEO={wedel:(()=>{const V=[],N=[],n=3,P=u=>[u,.34*Math.sin(u*2.5)-.14*u*u,0],B=u=>.2*Math.sin(Math.PI*Math.min(1,u*.86+.1))+.012;
  for(let i=0;i<n;i++){const a=P(i/n),b=P((i+1)/n),m=(i+.95)/n,e=P(Math.min(1,m)),w=B((i+.5)/n);[-1,1].forEach(s=>{const A=a,C=b,D=[e[0],e[1]-.035,s*w];[[A,C,D],[A,D,C]].forEach(t=>t.forEach(p=>{V.push(p[0],p[1],p[2]);N.push(0,1,0)}))})}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(V),3));g.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(N),3));g.setIndex([...Array(V.length/3).keys()]);return g})()};
const WM_={};
function wedelMat(f){return WM_[f]||(WM_[f]=new THREE.MeshLambertMaterial({color:f,side:THREE.DoubleSide}))}
/* Ersatzkrone für die Ferne: hängender Stern mit zwölf Dreiecken (auch von der Seite voll) */
const KRONEGEO=()=>{const V=[],N=[],I=[];V.push(0,.55,0);N.push(0,1,0);for(let i=0;i<12;i++){const a=i*Math.PI/6,r=i%2?.62:1.12,y=i%2?.14:-.46;V.push(Math.cos(a)*r,y,Math.sin(a)*r);N.push(Math.cos(a)*.3,.95,Math.sin(a)*.3)}for(let i=0;i<12;i++)I.push(0,1+(i+1)%12,1+i);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(V),3));g.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(N),3));g.setIndex(I);return g};
function instFlush(){
  const G={fels:new THREE.IcosahedronGeometry(1,0),stab:new THREE.CylinderGeometry(1,1,1,5,1,true),box:new THREE.BoxGeometry(1,1,1),kugel:new THREE.SphereGeometry(1,6,3),kies:new THREE.IcosahedronGeometry(1,0),kegel:new THREE.ConeGeometry(1,1,5,1,true),blatt:new THREE.ConeGeometry(1,1,3,1,true),hell:new THREE.IcosahedronGeometry(1,0),wedel:GEO.wedel,krone:KRONEGEO()};
  const M=new THREE.Matrix4(),Q=new THREE.Quaternion(),P=new THREE.Vector3(),S=new THREE.Vector3(),E=new THREE.Euler(),C=new THREE.Color(),CH=96,gr={},bl=[],MM={norm:new THREE.MeshLambertMaterial({color:0xffffff}),beide:new THREE.MeshLambertMaterial({color:0xffffff,side:THREE.DoubleSide}),hell:new THREE.MeshBasicMaterial({color:0xffffff})};
  for(const k in IR)IR[k].forEach(a=>{const i=Math.floor((a[0]+280)/CH),j=Math.floor((a[2]+320)/CH),key=k+'|'+i+'|'+j;(gr[key]=gr[key]||{k:k.split('|')[0],L:k.split('|')[1],i,j,l:[]}).l.push(a)});
  for(const key in gr){const q=gr[key],l=q.l;let x0=1e9,x1=-1e9,y1=0,z0=1e9,z1=-1e9,ms=0;l.forEach(a=>{x0=Math.min(x0,a[0]);x1=Math.max(x1,a[0]);z0=Math.min(z0,a[2]);z1=Math.max(z1,a[2]);y1=Math.max(y1,a[1]+a[4]);ms=Math.max(ms,a[3],a[4],a[5])});
    const geo=G[q.k].clone(),im=new THREE.InstancedMesh(geo,q.k==='hell'?MM.hell:q.k==='krone'?MM.beide:MM.norm,l.length);geo.boundingSphere=new THREE.Sphere(new THREE.Vector3((x0+x1)/2,y1/2,(z0+z1)/2),Math.hypot(x1-x0,z1-z0,y1)/2+ms*1.4+2);
    /* Abstand zum Gebiet (Quadrat): nah und fern wechseln so für jedes Gebiet genau gleichzeitig */
    bl.push({im,L:q.L,x0:q.i*CH-280,z0:q.j*CH-320});im.userData.keep=1;im.userData.ebene=q.L;
    l.forEach((a,i)=>{P.set(a[0],a[1],a[2]);S.set(a[3],a[4],a[5]);Q.setFromEuler(E.set(a[8],a[7],a[9],'YXZ'));M.compose(P,Q,S);im.setMatrixAt(i,M);im.setColorAt(i,C.set(a[6]))});im.instanceMatrix.needsUpdate=true;im.instanceColor.needsUpdate=true;scene.add(im)}
  lebendig.push({o:{userData:{anim:()=>{const cx=camera.position.x,cz=camera.position.z;bl.forEach(c=>{const d=Math.hypot(Math.max(c.x0-cx,0,cx-c.x0-CH),Math.max(c.z0-cz,0,cz-c.z0-CH)),L=c.L,v=L==='n'?d<DNAH:L==='k'?d<DKLEIN:L==='f'?d>=DNAH&&d<DFERN:d<DFERN;if(c.im.visible!==v)c.im.visible=v})}}},ph:0})}
const FG=[0x3f9a38,0x57b43e,0x2f8436,0x6cb838,0x46a448];
const fg=()=>FG[Math.floor(nr()*FG.length)];
/* Bodenfarn (weich, man kann hindurchstreifen) */
function farn(x,z,s,f){f=f||fg();const a=nr()*6,n=4;for(let i=0;i<n;i++){const w=a+i*6.283/n;inst('wedel',x,.12*s,z,s*(1.15+(i%2)*.28),s,s*1.4,f,w,0,.32+(i%3)*.18)}inst('krone',x,.36*s,z,s,s*1.1,s,f,a)}
/* Riesenfarn mit Stamm */
function farnbaum(x,z,h,fest){const a=nr()*6,f=fg(),r=.14+h*.025;inst('rund',x,h/2,z,r,h,r,0x6e4a2a,0,0,0,'a');for(let i=1;i<4;i++)inst('knoten',x,i*h/4,z,r*1.25,.12,r*1.25,0x8a6438,i);inst('kies',x,h+.05,z,r*1.8,r*1.5,r*1.8,0x8a5a2a);
  for(let i=0;i<7;i++){const w=a+i*.898;inst('wedel',x,h,z,h*.62+.5,h*.55,h*.55+.7,i%2?f:dk(f,.85),w,0,.22+(i%3)*.12)}for(let i=0;i<2;i++)inst('wedel',x,h+.1,z,h*.34+.3,h*.3,h*.32+.4,0x8ac844,a+i*3.1+.4,0,.95);inst('krone',x,h+.25,z,h*.55+.5,h*.5,h*.55+.5,f,a);if(fest!==false)kreis(x,z,r+.25)}
/* Palmfarn: dicker schuppiger Stamm, steife dunkle Wedel, Zapfen */
function palmfarn(x,z,s,fest){const a=nr()*6,h=.8+nr()*.9;inst('rund',x,h*s/2,z,.38*s,h*s,.38*s,0x7a5a34,0,0,0,'a');for(let i=0;i<Math.floor(h/.32);i++)inst('zapfen',x,(i*.32+.25)*s,z,.52*s,.24*s,.52*s,i%2?0x8a683c:0x66482a,i);
  for(let i=0;i<9;i++)inst('wedel',x,h*s,z,2*s,1.3*s,1.45*s,i%2?0x2a7a34:0x347e2c,a+i*.698,0,.3+(i%3)*.28);inst('zapfen',x,h*s+.45*s,z,.24*s,.75*s,.24*s,0xe8982c);inst('krone',x,h*s+.45*s,z,1.65*s,1.9*s,1.65*s,0x2e7c30,a);if(fest!==false)kreis(x,z,.48*s)}
/* Schachtelhalm: gegliederte Stängel mit Zweigquirlen; fern nur ein grünes Büschel */
function halme(x,z,h,n){for(let i=0;i<n;i++){const px=x+(i?Math.cos(i*2.4)*(.35+i*.1):0),pz=z+(i?Math.sin(i*2.4)*(.35+i*.1):0),g=h*(1-i*.17),r=.035+g*.018;inst('rund',px,g/2,pz,r,g,r,i%2?0x5aa83c:0x4c9a34);
    for(let j=1;j<3;j++){const y=g*j*.33;inst('knoten',px,y,pz,r*1.5,.07,r*1.5,0x2c3a1c);if(g>1.6)for(let q=0;q<3;q++)inst('wedel',px,y+.05,pz,g*.2,g*.2,g*.08,0x7cc04a,q*2.09+j*.6,0,.65)}inst('zapfen',px,g+.16,pz,r*1.7,.34,r*1.7,0xa87c34)}
  inst('kegel',x,h*.5,z,.3+n*.12,h*1.05,.3+n*.12,0x5aa43a,x,0,0,'f')}
/* urzeitlicher Nadelbaum (wie eine Araukarie) */
function nadelbaum(x,z,h,fest){const a=nr()*6,f=[0x1f6234,0x2a7038,0x195430][Math.floor(nr()*3)];inst('rund',x,h*.42,z,h*.035+.05,h*.84,h*.035+.05,0x6a4a30,0,0,0,'a');
  [[.4,.27],[.54,.23],[.68,.19],[.8,.14],[.91,.09]].forEach((t,i)=>{inst('zapfen',x,h*(t[0]+.03),z,h*t[1],h*.11,h*t[1],i%2?dk(f,1.22):f,a+i)});inst('zapfen',x,h*1.02,z,h*.04,h*.14,h*.04,f);inst('kegel',x,h*.7,z,h*.25,h*.7,h*.25,f,a,0,0,'f');if(fest!==false)kreis(x,z,h*.04+.3)}
/* hohe Kiefernart mit runder Krone */
function schirmbaum(x,z,h,fest){inst('rund',x,h*.46,z,h*.04+.06,h*.92,h*.04+.06,0x7a5434,0,0,0,'a');for(let i=0;i<4;i++){const a=i*1.57+x;inst('kugel',x+Math.cos(a)*h*.15,h*(.9+(i%2)*.07),z+Math.sin(a)*h*.15,h*.19,h*.09,h*.19,i%2?0x3a8a3a:0x2c7434,a)}inst('kugel',x,h*.98,z,h*.16,h*.09,h*.16,0x48983c);inst('krone',x,h*.94,z,h*.32,h*.34,h*.32,0x358238,x);if(fest!==false)kreis(x,z,h*.04+.3)}
/* Birke der Eiszeit: heller Stamm mit dunklen Streifen, lockere kleine Krone */
function birke(x,z,h){inst('rund',x,h*.42,z,.13,h*.84,.13,0xf2efe4,0,0,0,'a');for(let i=1;i<5;i++)inst('knoten',x,h*i*.16,z,.14,.07,.14,0x3a3630);for(let i=0;i<4;i++){const a=i*1.57+z;inst('kugel',x+Math.cos(a)*h*.11,h*(.76+(i%3)*.1),z+Math.sin(a)*h*.11,h*.14,h*.13,h*.14,i%2?0x9cc44c:0x84b040,a)}inst('krone',x,h*.9,z,h*.24,h*.4,h*.24,0x90b844,x);kreis(x,z,.36)}
/* Schuppenbaum des Sumpfwalds (instanziert): dunkler gegabelter Stamm mit Nadelschöpfen */
function sumpfbaum(x,z,h){inst('rund',x,h*.4,z,.1+h*.03,h*.8,.1+h*.03,0x5c4c2c,0,0,0,'a');for(let i=0;i<3;i++)inst('knoten',x,h*(.18+i*.18),z,.14+h*.03,.1,.14+h*.03,0x8a7a4a,i);
  [-1,1].forEach(s=>{inst('rund',x+s*h*.09,h*.86,z,.07,h*.26,.07,0x5c4c2c,0,0,-s*.75,'a');inst('kugel',x+s*h*.18,h*.955,z,h*.062,h*.05,h*.062,0x3c8630,x,0,0,'n');for(let i=0;i<5;i++)inst('wedel',x+s*h*.18,h*.955,z,h*.25,h*.2,h*.22,i%2?0x2c6e2c:0x44902e,i*1.257+x,0,.05+(i%3)*.4);inst('krone',x+s*h*.18,h*.98,z,h*.17,h*.24,h*.17,0x367e2c,x+s)});kreis(x,z,.35+h*.02)}
function busch(x,z,r){const f=fg();inst('kugel',x,r*.5,z,r,r*.75,r,dk(f,.82),nr()*6,0,0,'a');for(let i=0;i<3;i++){const a=i*2.09+x;inst('wedel',x+Math.cos(a)*r*.2,r*.8,z+Math.sin(a)*r*.2,r*1.4,r,r*1.5,f,a,0,.4)}}
/* Blütenstrauch (Magnolie, ab der Kreidezeit): dunkles Laub mit großen weißen oder rosa Blüten */
function bluetenstrauch(x,z,r){const f=[0xffffff,0xf8a8c8,0xffd8e4,0xf4e070][Math.floor(nr()*4)];inst('kugel',x,r*.65,z,r,r*.85,r,0x2f7a34,nr()*6,0,0,'a');inst('kugel',x+r*.6,r*.45,z+r*.3,r*.65,r*.55,r*.65,0x3c8a3a,nr()*6);for(let i=0;i<7;i++){const a=i*2.4,q=.35+(i%3)*.28;inst('kies',x+Math.cos(a)*r*q,r*(1.45-q*.45),z+Math.sin(a)*r*q,r*.22,r*.16,r*.22,f,a,0,0,'n')}}
function gras(x,z,s,f){f=f||[0x5ca834,0x6cb83c,0x8cb844][Math.floor(nr()*3)];for(let i=0;i<2;i++){const a=i*3.14+x;inst('blatt',x+Math.cos(a)*.18*s,.25*s,z+Math.sin(a)*.18*s,.15*s,.54*s+(i%2)*.18*s,.11*s,f,a,Math.sin(a)*.3,-Math.cos(a)*.38)}}
function blume(x,z,f){inst('rund',x,.22,z,.025,.44,.025,0x3f8a30,0,0,0,'k');inst('kies',x,.47,z,.17,.11,.17,f,0,0,0,'n')}
function stein(x,z,r,f,fest){inst('fels',x,r*.42,z,r*1.15,r*.8,r,f||[STEIN,STEIN3,STEIN2][Math.floor(nr()*3)],nr()*6,nr()*.3,0,r>.55?'a':'n');if(fest!==false&&r>.5)kreis(x,z,r*.92)}
function felsK(x,z,r,par,f){const m=teilG(gK('dode',()=>new THREE.DodecahedronGeometry(1,0)),f||STEIN,x,r*.55,z,r*1.15,r*.85,r,par||scene,true);m.rotation.set(nr()*.4,nr()*6,nr()*.3);return m}
/* ==================== Figuren ==================== */
function sonnenhut(m,f){const q=grp(0,.34,-.1,m.kopf);q.rotation.x=-.22;cyl(.62,.06,f,0,0,0,q);mesh(gHalb,f,0,0,0,.47,.42,.47,q);cyl(.48,.1,HOLZ2,0,.07,0,q)}
function SPIELERMODELL(m){sonnenhut(m,0xe4c47c);box(.5,.55,.22,0x7a5a34,0,1.35,-.34,m.g,true)}
function sparsam(g){const klein=gK('kl',()=>new THREE.IcosahedronGeometry(1,0));g.traverse(m=>{if(!m.isMesh)return;if(m.geometry===gSph&&Math.max(m.scale.x,m.scale.y,m.scale.z)<.16)m.geometry=klein;else if(m.geometry.type==='TorusGeometry'&&m.geometry.parameters.radialSegments>4){const p=m.geometry.parameters;m.geometry=gK('sp'+p.radius+'_'+p.arc,()=>new THREE.TorusGeometry(p.radius,p.tube,3,8,p.arc))}});return g}
/* Figur: art 'gast' (Parkbesuch heute), 'forscher' (Forschende mit Tropenhut), 'stein' (Menschen der Steinzeit in Fellkleidung) */
function figur(par,k,art,s){let m;if(art==='stein'){const f=[0x8a6034,0xa87a44,0x6e4a2c][k%3];m=kindModell({jacke:f,hose:f,haut:HAUT[k%6],haar:HAARE[(k+3)%6],stil:['locken','pferd','zoepfe','dutt'][k%4],rucksack:null},par||scene);
      for(let i=0;i<7;i++){const a=i*.9;sph(.07,0xd8b888,Math.sin(a)*.36,1.05+(i%3)*.24,Math.cos(a)*.13,m.g,1.2,.8,.6)}box(.8,.12,.5,0x4a3018,0,1.02,0,m.g);cyl(.44,.3,f,0,.82,0,m.g).scale.z=.3;liegend(ring(.3,.1,0xd8c098,0,1.72,0,m.g,0,12))}
    else{const fo=art==='forscher';m=kindModell({jacke:fo?[0xc8a060,0x8a9a50,0xb88a5c][k%3]:BUNT[k%8],hose:fo?0x6a5434:[0x34466e,0x4a4a58,0x5a3a2a][k%3],haut:HAUT[k%6],haar:HAARE[(k+2)%6],stil:STILE[(k+1)%6],rucksack:k%2?null:BUNT[(k+3)%8]},par||scene);
      if(fo){sonnenhut(m,[0xe8d09c,0xd8b878][k%2]);box(.2,.2,.08,0x6a4a2a,-.16,1.4,.14,m.g);box(.2,.2,.08,0x6a4a2a,.16,1.4,.14,m.g)}else if(k%3===0)sonnenhut(m,BUNT[(k+5)%8])}
  m.g.scale.setScalar(s||1.12);sparsam(m.g);return m}
function steh(x,z,rot,k,art,par,y,s){const m=figur(par,k,art,s);m.g.userData.figur=1;m.g.position.set(x,y||0,z);m.g.rotation.y=rot||0;return m}
/* tätige Figur: 'winkt' | 'pinselt' | 'haemmert' | 'schaut' | 'jubelt' | 'sitzt' */
function tun(x,z,rot,k,was,par,art,y,s){const w=grp(x,y||0,z,par);w.userData.figur=1;const m=figur(w,k,art||'forscher',s);w.rotation.y=rot||0;
  if(was==='pinselt'||was==='sitzt'){m.g.position.y=-.66;m.bl.rotation.x=m.br.rotation.x=-1.45;if(was==='pinselt'){box(.08,.08,.4,HOLZ,0,-.8,.2,m.ar);box(.14,.1,.16,0xf0d890,0,-.8,.44,m.ar)}}
  if(was==='haemmert'){box(.07,.5,.07,HOLZ,0,-.86,.12,m.ar);box(.26,.15,.15,METALL,0,-1.1,.12,m.ar)}
  [m.kopf,m.al,m.ar,m.bl,m.br].forEach(ohneSchatten);vm(m.kopf);vm(m.al);vm(m.ar);vm(m.g,m.kopf,m.al,m.ar);m.g.userData.frei=0;vmVerschm(w);
  leben(w,t=>{if(was==='pinselt'){m.ar.rotation.x=-1.05+Math.sin(t*6)*.18;m.ar.rotation.z=Math.cos(t*6)*.25;m.al.rotation.x=-.6;m.kopf.rotation.x=.2}else if(was==='haemmert'){m.ar.rotation.x=-.9-Math.abs(Math.sin(t*4))*1.1;m.al.rotation.x=-.5;m.kopf.rotation.x=.15}
    else if(was==='schaut'){m.al.rotation.x=m.ar.rotation.x=-1.9;m.al.rotation.z=.35;m.ar.rotation.z=-.35;w.rotation.y=(rot||0)+Math.sin(t*.4)*.5}else if(was==='sitzt'){m.kopf.rotation.y=Math.sin(t*.7)*.5;m.ar.rotation.x=-.8+Math.sin(t*2)*.2;m.al.rotation.x=-.8}
    else if(was==='jubelt'){m.ar.rotation.z=2.5+Math.sin(t*5)*.3;m.al.rotation.z=-2.5-Math.sin(t*5)*.3;w.position.y=(y||0)+Math.abs(Math.sin(t*3.2))*.3}else{m.ar.rotation.z=2.4+Math.sin(t*4.5)*.4;m.kopf.rotation.y=Math.sin(t*.7)*.4}});return w}
function winker(x,z,rot,k,par,art){return tun(x,z,rot,k,'winkt',par,art||'gast')}
/* ==================== Bauteile ==================== */
function laterneU(x,z,par){const g=grp(x,0,z,par);cyl(.14,2.8,HOLZ2,0,1.4,0,g,true);cyl(.32,.24,STEIN,0,.12,0,g);box(.7,.1,.12,HOLZ3,.28,2.7,0,g);lbox(.38,.48,.38,0xffe28a,.55,2.28,0,g);cone(.34,.24,HOLZ3,.55,2.66,0,g);sph(.18,GRUEN2,0,2.86,0,g);if(!par)kreis(x,z,.35);return g}
function bank(g,x,z,rot){const b=grp(x,0,z,g);b.rotation.y=rot||0;box(2.3,.16,.75,HOLZ,0,.62,0,b,true);box(2.3,.5,.14,HOLZ,0,1.08,-.34,b);[-.95,.95].forEach(q=>box(.18,.62,.7,HOLZ3,q,.31,0,b));return b}
function kisteH(c,x,z,rot,s,y){s=s||1;const k=grp(x,y||0,z,c.g||c);k.rotation.y=rot||0;k.scale.setScalar(s);box(1.2,.9,1,HOLZ,0,.45,0,k,true);box(1.26,.14,1.06,HELLHOLZ,0,.82,0,k);box(1.26,.14,1.06,HELLHOLZ,0,.12,0,k);return k}
function fass(g,x,z,f,s){s=s||1;cyl(.55*s,1.2*s,f,x,.6*s,z,g,true);[.2,1].forEach(y=>cyl(.58*s,.1,DUNKEL,x,y*s,z,g));cyl(.5*s,.08,HELLHOLZ,x,1.24*s,z,g)}
function tisch(g,x,z,b,t,f,rot){const q=grp(x,0,z,g);q.rotation.y=rot||0;box(b,.14,t,f||HELLHOLZ,0,1,0,q,true);[-1,1].forEach(a=>[-1,1].forEach(c=>box(.14,1,.14,HOLZ2,a*(b/2-.16),.5,c*(t/2-.16),q)));return q}
/* Forscherzelt: Dachzelt aus Stoff, Eingang vorn (+z) offen */
const gGiebel=(()=>{const s=new THREE.Shape();s.moveTo(-.5,0);s.lineTo(.5,0);s.lineTo(0,1);s.closePath();const q=new THREE.ExtrudeGeometry(s,{depth:1,bevelEnabled:false});q.translate(0,0,-.5);return q})();
function giebel(w,h,d,c,x,y,z,par){return teilG(gGiebel,c,x,y,z,w,h,d,par,true)}
function zelt(c,x,z,w,t,h,f,rot){const g=grp(x,0,z,c.g);g.rotation.y=rot||0;giebel(w,h,t,f,0,0,0,g);giebel(w*.42,h*.68,.06,0x3a2a1c,0,0,t/2+.02,g);[-1,1].forEach(s=>{const k=giebel(w*.2,h*.66,.08,dk(f,1.12),s*w*.23,0,t/2+.05,g);k.rotation.z=s*.18});rohr(g,[0,h,-t/2-.3],[0,h,t/2+.3],.08,HOLZ2);cyl(.07,h+.5,HOLZ2,0,(h+.5)/2,t/2+.3,g);box(.8,.4,.04,ROTW,.42,h+.28,t/2+.3,g);
  [-1,1].forEach(s=>[-1,1].forEach(q=>{rohr(g,[0,h*.9,q*t*.45],[s*(w*.72),.05,q*t*.55],.015,CREME);cyl(.05,.25,HOLZ3,s*(w*.72),.12,q*t*.55,g)}));c.S(x,z,rot?t+.2:w+.1,rot?w+.1:t+.2);return g}
function schirm(g,x,z,f){cyl(.07,2.9,HOLZ2,x,1.45,z,g);const m=teilG(gK('schirm',()=>new THREE.ConeGeometry(1,1,10)),f,x,3.05,z,2,.75,2,g,true);teilG(gK('schirm',()=>new THREE.ConeGeometry(1,1,10)),CREME,x,3.2,z,1.1,.52,1.1,g);sph(.12,f,x,3.5,z,g);return m}
/* Holzzaun (instanziert) entlang einer Punktfolge, mit Hindernis */
function holzzaun(c,P,h){h=h||1;for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(l/2.4)),an=Math.atan2(-(b[1]-a[1]),b[0]-a[0]);
  for(let k=0;k<=n;k++){if(k===0&&i>0)continue;const x=c.x0+a[0]+(b[0]-a[0])*k/n,z=c.z0+a[1]+(b[1]-a[1])*k/n;inst('rund',x,.55*h,z,.13,1.1*h,.13,HOLZ2,0,0,0,'a');inst('kies',x,1.14*h,z,.18,.13,.18,HELLHOLZ,0,0,0,'n')}
  [.45,.86].forEach(y=>inst('box',c.x0+(a[0]+b[0])/2,y*h,c.z0+(a[1]+b[1])/2,l,.1,.09,HOLZ,an,0,0,'a'));c.L(a[0],a[1],b[0],b[1])}}
/* Gehege: unregelmäßiger Umriss mit einer Lücke von etwa 3,6 als Zugang (richtung: Winkel, Süden = PI/2).
   o.art: 'holz' (Lattenzaun), 'seil' (Pfosten mit Seilen), 'stamm' (liegende Stämme), 'stein' (Trockenmauer), 'pfahl' (Pfahlzaun); o.w, o.ph: Beulen im Umriss; o.n: Zahl der Ecken */
function gehege(c,x,z,rx,rz,richtung,o){o=o||{};const a0=richtung==null?Math.PI/2:richtung,l=Math.asin(Math.min(.9,2.2/(Math.abs(Math.cos(a0))>.7?rz:rx))),n=o.n||Math.max(14,Math.round((rx+rz)/1.6)),P=[],w=o.w||0;
  for(let i=0;i<=n;i++){const a=a0+l+(Math.PI*2-2*l)*i/n,f=1+w*Math.sin(3*a+(o.ph||0));P.push([x+Math.cos(a)*rx*f,z+Math.sin(a)*rz*f])}zaunArt(c,P,o.art||'holz');
  [P[0],P[n]].forEach(p=>{farnPfosten(c,p[0],p[1])})}
function zaunArt(c,P,art){if(art==='holz'){holzzaun(c,P);return}
  for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],l=Math.hypot(b[0]-a[0],b[1]-a[1]),an=Math.atan2(-(b[1]-a[1]),b[0]-a[0]),mx=c.x0+(a[0]+b[0])/2,mz=c.z0+(a[1]+b[1])/2,dx=(b[0]-a[0])/l,dz=(b[1]-a[1])/l;c.L(a[0],a[1],b[0],b[1],art==='stein'?.45:.25);
    if(art==='seil'){inst('rund',c.x0+a[0],.7,c.z0+a[1],.15,1.4,.15,HOLZ3,0,0,0,'a');inst('kies',c.x0+a[0],1.44,c.z0+a[1],.2,.18,.2,0xd0503a);[.62,1.08].forEach(y=>{[-1,1].forEach(s=>inst('box',mx+dx*s*l/4,y-.07,mz+dz*s*l/4,l/2+.06,.07,.07,0xe0c070,an,0,s*-Math.atan2(.14,l/2),'a'))})}
    else if(art==='stamm'){[[.24,.24],[.66,.18]].forEach((q,k)=>inst('box',mx,q[0],mz,l+.25,q[1]*1.7,q[1]*1.7,k?0x8a5c34:0x6e4628,an,.78,0,'a'));inst('rund',c.x0+a[0],.5,c.z0+a[1],.24,1,.24,HOLZ3,0,0,0,'a');inst('kies',c.x0+a[0],1.02,c.z0+a[1],.27,.14,.27,HELLHOLZ)}
    else if(art==='stein'){const m=Math.max(2,Math.round(l/.9));for(let k=0;k<m;k++){const u=(k+.5)/m,x=c.x0+a[0]+(b[0]-a[0])*u,z=c.z0+a[1]+(b[1]-a[1])*u,r=.46+((i+k)%3)*.08;inst('fels',x,.3,z,r*1.15,r*.8,r,[STEIN,STEIN3,0xa89478][(i+k)%3],an+k,0,0,'a');if((i+k)%2===0)inst('fels',x,.74,z,r*.65,r*.45,r*.6,STEIN3,k*2)}}
    else{const m=Math.max(2,Math.round(l/.62));for(let k=0;k<m;k++){const u=k/m,x=c.x0+a[0]+(b[0]-a[0])*u,z=c.z0+a[1]+(b[1]-a[1])*u,h=1.05+((i+k)%3)*.2;inst('rund',x,h/2,z,.13,h,.13,k%2?HOLZ:HOLZ2,0,0,0,'a');inst('zapfen',x,h+.11,z,.15,.24,.15,HELLHOLZ)}inst('box',mx,.6,mz,l,.1,.2,HOLZ3,an,0,0,'a')}}}
function farnPfosten(c,x,z){inst('rund',c.x0+x,.85,c.z0+z,.22,1.7,.22,HOLZ3,0,0,0,'a');inst('kies',c.x0+x,1.8,c.z0+z,.3,.22,.3,0xe8a030);c.K(x,z,.25)}
/* Hindernisse entlang des Körpers eines stehenden Tieres (n Kreise von hinten nach vorn) */
function tierK(c,x,z,dreh,von,bis,r,n){n=n||3;for(let i=0;i<n;i++){const u=von+(bis-von)*i/Math.max(1,n-1);c.K(x+Math.cos(dreh)*u,z-Math.sin(dreh)*u,r);colliders[colliders.length-1].tier=1}}
/* fertiges Standtier: verschmolzen, Kopf und Schwanz bewegen sich sacht. o: grasen, still */
function beseelt(t,o){o=o||{};const k=t.kopf,s=o.wedeln?t.schwanz:null; /* der Schwanz bleibt fest, außer o.wedeln (spart Zeichenaufrufe) */[k,s].forEach(q=>{if(q){ohneSchatten(q);vm(q)}});vm(t.g,...[k,s].filter(q=>q));
  if(o.still)return t;const ph=nr()*6,z0=k?k.rotation.z:0;t.g.userData.keep=1;
  (grossTier(t.g)?lebenWeit:leben)(t.g,u=>{if(k){if(o.grasen){const q=Math.max(0,Math.min(1,Math.sin(u*(o.v||.45))*1.8));k.rotation.z=z0-q*o.grasen;k.rotation.y=Math.sin(u*1.3)*.12}else{k.rotation.z=z0+Math.sin(u*(o.v||.7))*(o.nick==null?.09:o.nick);k.rotation.y=Math.sin(u*.43)*(o.dreh==null?.3:o.dreh)}}if(s)s.rotation.y=Math.sin(u*(o.sv||1.1))*(o.sw==null?.16:o.sw)},ph);return t}
/* große Tiere bleiben auch aus der Ferne sichtbar (sie sollen nicht mitten im Bild verschwinden) */
const _kb=new THREE.Box3(),_kv=new THREE.Vector3();
function grossTier(g){g.updateWorldMatrix(true,true);_kb.setFromObject(g).getSize(_kv);return Math.max(_kv.x,_kv.y,_kv.z)>4.2}
function lebenWeit(g,fn,ph,weit){g.userData.keep=1;g.userData.anim=fn;let p=null;lebendig.push({o:{userData:{anim:t=>{if(!p){g.updateWorldMatrix(true,false);p=g.getWorldPosition(new THREE.Vector3())}const v=Math.hypot(p.x-camera.position.x,p.z-camera.position.z)<(weit||152);if(g.visible!==v)g.visible=v;if(v&&Math.hypot(p.x-spieler.position.x,p.z-spieler.position.z)<90)fn(t+ph)}}},ph:0});return g}
/* Wasserbecken oder Tümpel: Sandrand, dunkler Grund, durchsichtiges Wasser in Höhe h, nicht begehbar */
function tuempel(c,x,z,rx,rz,o){o=o||{};const g=c.g,h=o.h||.34;const s=cyl(1,.08,o.rand||SAND,x,.07,z,g);s.scale.set(rx+1.1,.08,rz+1.1);const gr=cyl(1,.08,o.grund||0x2f86a8,x,.1,z,g);gr.scale.set(rx,.08,rz);
  const w=new THREE.Mesh(gK('wscheibe',()=>new THREE.CircleGeometry(1,28)),WASSER);w.rotation.x=-Math.PI/2;w.position.set(x,h,z);w.scale.set(rx,rz,1);w.renderOrder=2;g.add(w);
  const n=Math.max(18,Math.round((rx+rz)*1.6));for(let i=0;i<n;i++){const a=i/n*6.283,b=(i+1)/n*6.283;c.L(x+Math.cos(a)*(rx+.35),z+Math.sin(a)*(rz+.35),x+Math.cos(b)*(rx+.35),z+Math.sin(b)*(rz+.35));const q=.34+((i*7)%5)*.09;inst('fels',c.x0+x+Math.cos(a)*(rx+.45),q*.5,c.z0+z+Math.sin(a)*(rz+.45),q*1.25,q,q,o.stein||[STEIN,STEIN3,0xa89a84][i%3],a*3,0,0,'a')}
  /* Innenfläche ebenfalls sperren (keine abgeschlossenen freien Flecken im Wasser) */
  {const lang=rx>=rz,k=Math.min(rx,rz),L=Math.max(rx,rz)-k,m=Math.max(0,Math.ceil(L/(k*.45)));for(let i=0;i<=m;i++){const u=m?-L+2*L*i/m:0;c.K(x+(lang?u:0),z+(lang?0:u),Math.max(.3,k*.86))}}
  if(!o.kahl)for(let i=0;i<6;i++){const a=3.5+i*.52;halme(c.x0+x+Math.cos(a)*(rx+1.5),c.z0+z+Math.sin(a)*(rz+1.5),1+(i%3)*.45,3)}}
/* schwimmendes Tier oder Gruppe: kreist auf einer Ellipse (Blick in Fahrtrichtung) */
function kreisen(g,cx,cz,rx,rz,v,ph,y,wippen){g.userData.keep=1;const y0=y==null?g.position.y:y;leben(g,t=>{const a=t*v+ph;g.position.set(cx+Math.cos(a)*rx,y0+Math.sin(t*2+ph)*(wippen||0),cz+Math.sin(a)*rz);g.rotation.y=Math.atan2(-Math.cos(a)*rz*Math.sign(v),-Math.sin(a)*rx*Math.sign(v))},0);return g}
/* offene Halle: Boden, Rückwand, Pfosten, Dach nur über dem hinteren Teil (vorn offen) */
function dachform(g,x,y,z,w,t,h,f,wand){giebel(w,h,t-.2,wand,x,y,z,g);const a=Math.atan2(h,w/2),l=Math.hypot(h,w/2)+.45;[-1,1].forEach(s=>{const p=grp(x+s*w/4+s*.1,y+h/2+.02,z,g);p.rotation.z=-s*a;box(l,.18,t+.5,f,0,.05,0,p,true);for(let i=0;i<4;i++)box(.1,.08,t+.55,dk(f,.8),-l/2+.4+i*l/4,.17,0,p)});cyl(.2,t+.7,dk(f,.7),x,y+h+.1,z,g).rotation.x=Math.PI/2}
function fenster(g,x,y,z,w,h){box(w+.24,h+.24,.1,CREME,x,y,z+.02,g);box(w,h,.08,0x7ac4e8,x,y,z+.07,g);box(w,.08,.1,CREME,x,y,z+.1,g);box(.08,h,.1,CREME,x,y,z+.1,g);box(w+.4,.14,.28,HOLZ,x,y-h/2-.16,z+.14,g)}
function tuer(g,x,z,f,w,h){w=w||1.5;h=h||2.4;box(w+.3,h+.16,.1,CREME,x,(h+.16)/2,z+.02,g);box(w,h,.14,f,x,h/2,z+.05,g);sph(.09,GELBW,x+w*.3,h*.45,z+.16,g)}
/* Ort: Gruppe in der Mitte, vorne (+z) zeigt nach Süden. Ein Stichweg führt zum nächsten Wegstück südlich davor. */
/* Stichweg: E ist der Endpunkt relativ zur Ortsmitte; die Richtung dorthin bestimmt, von welcher Seite man den Ort betritt */
function stichweg(b,E){const x0=b.x,z0=b.z,F=[x0+E[0],z0+E[1]],ux=Math.abs(E[0])>Math.abs(E[1])?Math.sign(E[0]):0,uz=ux?0:Math.sign(E[1])||1,alle=netz().concat([hauptPunkte()]),R=b.R;let best=null,bd=1e9;
  alle.forEach(w=>w.forEach(a=>{const d=Math.hypot(a[0]-F[0],a[1]-F[1]),vor=(a[0]-x0)*ux+(a[1]-z0)*uz-R*.55;const wert=d+(vor<0?-vor*3+14:0);if(wert>=bd)return;
    if(BACHP.some((p,i)=>i&&schnitt(a,F,BACHP[i-1],p)))return;if(EXTRAZONEN.some(e=>e!==b&&e.R&&[.2,.4,.6,.8].some(t=>Math.hypot(a[0]+(F[0]-a[0])*t-e.x,a[1]+(F[1]-a[1])*t-e.z)<e.R)))return;bd=wert;best=a}));
  if(!best){if(window.console)console.warn('kein Stichweg: '+b.name);return}
  const q=((Math.abs(x0*7+z0*3)|0)%2?1:-1)*Math.min(3.2,bd*.12),px=-uz,pz=ux,vor=(best[0]-F[0])*ux+(best[1]-F[1])*uz;
  if(vor>5)weg([best,[(best[0]+F[0])/2+px*q,(best[1]+F[1])/2+pz*q],[F[0]+ux*3+px*q*.2,F[1]+uz*3+pz*q*.2],F],3.2,null,.008);
  else{const s=(best[0]-x0)*px+(best[1]-z0)*pz<0?-1:1;weg([best,[(best[0]+F[0]+ux*5)/2+px*s*2,(best[1]+F[1]+uz*5)/2+pz*s*2],[F[0]+ux*4+px*s*1.5,F[1]+uz*4+pz*s*1.5],F],3.2,null,.008)}}
let AKTC=null;
function O(name,fn,o){o=o||{};const b=ZN(name);if(!b)throw new Error('Ort fehlt: '+name);
  const x0=b.x,z0=b.z,ende=o.ende==null?4:o.ende;
  const g=grp(x0,0,z0);
  stichweg(b,o.zu||[0,ende]);
  /* Boden bis über das Wegende hinaus, damit kein Weg stumpf im Gras endet */
  if(o.boden!=null){const E=o.zu||[0,ende];scheibeW(Math.max(o.br||0,Math.hypot(E[0],E[1])+1.5),.02,o.boden,x0,.012,z0,scene)}
  if(o.platz!==0)scheibeW(o.platz||b.R-1.5,.04,o.farbe||0xcdb07a,x0,.022,z0,scene);
  const W=(x,z)=>[x0+x,z0+z];
  const c={g,b,x0,z0,W,V:[],K:(x,z,r)=>kreis(x0+x,z0+z,r),S:(x,z,w,t,rot)=>sperrKasten(x0+x,z0+z,w,t,rot||0),L:(a,b2,c2,d2,r)=>sperrLinie(x0+a,z0+b2,x0+c2,z0+d2,r||.2)};
  AKTC=c;fn(c,g);AKTC=null;c.V.forEach(q=>verdeck(q[0],q[1]))}
const ORTBAU=[];
/* ==================== Festplatz ==================== */
function festBauen(){
  const z0=FEST.z-12.5;
  const b=grp(0,0,z0);box(19,1,6,HOLZ2,0,.5,0,b,true);box(19.4,.22,6.4,HELLHOLZ,0,1.08,0,b);for(let i=0;i<18;i++)box(.5,.8,.1,i%2?GRUEN2:0xe8a030,-8.9+i*1.05,.55,3.05,b);
  const kul=grp(0,0,0,b);
  [-9,9].forEach(x=>{cyl(.4,8.6,STAMM,x,4.4,-2.2,kul,true);for(let i=0;i<9;i++)farnWedelEcht(kul,x,8.7,-2.2,3,.35,i*.7,i%2?GRUEN1:GRUEN2)});
  box(18,.45,.5,HOLZ3,0,8.2,-2.2,kul,true);box(14,5.2,.3,0x2f6a54,0,3.7,-2.7,kul,true);
  /* Kulisse: Berge, Vulkan und Farne */
  [[-4.5,2.2,3],[0,3,4],[4.8,2.4,3.2]].forEach((p,i)=>{const q=cone(p[1],p[2],i===1?0x7a5240:0x5a9a4a,p[0],1.2+p[2]/2,-2.55,kul);q.scale.z=.08});sph(.55,LAVA2,0,5.3,-2.5,kul,1.2,.6,.2);
  box(10.6,2.7,.3,CREME,0,6.9,-2.35,kul,true);const gs=schildText('Geschafft!','#fff0c8',10,2.5);gs.position.set(0,6.9,-2.17);kul.add(gs);verdeck(kul,{f:.22,weit:210,reich:48});
  const bf=grp(0,0,0,b);bf.userData.keep=1;
  /* die jubelnden Figuren auf der Bühne nur zeigen, wenn die Kamera beim Tor ist */
  lebendig.push({o:{userData:{anim:()=>{bf.visible=camera.position.z<TORZ+60}}},ph:0});
  const t=trixi(bf,-2.4,.6,-1.35,1.5);t.g.position.y=1.15;beseelt(t,{nick:.2,v:2.6,sv:5,sw:.4,wedeln:1});
  [-6.6,-4.9,2.2,4,5.8,7.6].forEach((x,i)=>tun(x,.3,0,i,'jubelt',bf,i%2?'forscher':'gast',1.15,1));
  sperrKasten(0,z0,19.6,6.6,0);
  const c={g:scene,x0:0,z0:0,K:(x,z,r)=>kreis(x,z,r),S:(x,z,w,t2,r)=>sperrKasten(x,z,w,t2,r||0),L:()=>{}};
  [-1,1].forEach(s=>{farnbaum(s*14.5,z0,6.4);farnbaum(s*18,z0+4,4.6);[-5.5,8.5,12.5].forEach(q=>{bank(scene,s*15.5,FEST.z+q,-s*1.5708);sperrKasten(s*15.5,FEST.z+q,.9,2.3,0)});winker(s*19,FEST.z+10.5,-s*1.8,s<0?2:5,scene);kreis(s*19,FEST.z+10.5,.55);winker(s*18.5,FEST.z+15,-s*2,s<0?4:3,scene,'forscher');kreis(s*18.5,FEST.z+15,.55);
    kisteH(c,s*20,FEST.z-9,s*.3);kisteH(c,s*20.3,FEST.z-9.1,s*-.2,.75,.9);sperrKasten(s*20,FEST.z-9,1.5,1.3,0);
    [[12,-18.5],[19,-4],[21,8],[12,15]].forEach(q=>{laterneU(s*q[0],FEST.z+q[1])})})}
/* ==================== Orte: Forscherlager (heute) ==================== */
/* Geländewagen der Forschenden: Räder, Scheiben, Lichter, Reserverad; schaut nach +x */
function jeepBau(par,x,z,dreh,f,fahrer){const g=grp(x,0,z,par);g.rotation.y=dreh||0;box(3.6,.7,1.9,f,0,.95,0,g,true);box(1.3,.4,1.8,f,1.1,1.45,0,g,true);box(.1,.8,1.75,METALL,.4,2,0,g);box(.06,.6,1.55,0xaee0f8,.46,2.02,0,g);
  [-1,1].forEach(s=>{box(1.8,.45,.1,f,-.85,1.5,s*.9,g);rohr(g,[.35,2.4,s*.84],[-1.65,2.4,s*.84],.06,DUNKEL);rohr(g,[-1.65,1.4,s*.84],[-1.65,2.4,s*.84],.06,DUNKEL);lscheibe(.17,.1,0xfff2b0,1.84,1.1,s*.62,g).rotation.z=Math.PI/2;box(.08,.2,.3,ROTW,-1.83,1.1,s*.65,g);
    [-1.15,1.15].forEach(q=>{cyl(.52,.42,DUNKEL,q,.52,s*1,g,true).rotation.x=Math.PI/2;cyl(.26,.46,STEIN3,q,.52,s*1,g).rotation.x=Math.PI/2;box(1.2,.16,.34,dk(f,.7),q,1.12,s*1.02,g)})});
  box(.2,.3,1.9,DUNKEL,1.9,.7,0,g);box(.2,.3,1.9,DUNKEL,-1.9,.7,0,g);for(let i=-2;i<=2;i++)box(.06,.38,.08,DUNKEL,1.82,1.12,i*.13,g);cyl(.5,.28,DUNKEL,-1.98,1.4,0,g).rotation.z=Math.PI/2;cyl(.22,.32,STEIN3,-1.99,1.4,0,g).rotation.z=Math.PI/2;ammonit(g,-.7,1.28,.98,0,.3,1,true);
  kisteH({g},-1.05,0,0,.55,1.3);if(fahrer!=null){const m=figur(g,fahrer,'forscher',.85);m.g.position.set(-.15,.45,-.32);m.g.rotation.y=Math.PI/2;m.bl.rotation.x=m.br.rotation.x=-1.45;m.al.rotation.x=m.ar.rotation.x=-1.1}return g}
function ortParktor(){O('Parktor mit Forscherzelten',(c,g)=>{
  zelt(c,-4.2,-4.2,5,4.6,3.1,0xc8aa6c,.25);zelt(c,3.2,-6,4.4,4,2.7,0xe08a38,-.2);
  tisch(g,2.8,-1,2.6,1.4);box(1.5,.04,1,CREME,2.6,1.1,-1,g);[[2.3,-1.2,GRUEN2],[2.8,-.9,BLAUW],[3,-1.15,ROTW]].forEach(p=>sph(.12,p[2],p[0],1.12,p[1],g,1,.3,1));ammonit(g,3.7,1.3,-.8,0,.24,1,true);c.S(2.8,-1,2.7,1.5);
  tun(5,-.9,-1.5,1,'schaut',g);c.K(5,-.9,.55);jeepBau(g,6.6,3.6,2.5,0x5a8a3a);c.S(6.6,3.6,3.9,2.2,2.5);
  kisteH(c,-7.8,.4,.3);kisteH(c,-8,.5,-.2,.7,.9);c.S(-7.8,.4,1.5,1.3);fass(g,-7.2,2.2,0x3a7a9a,.9);c.K(-7.2,2.2,.6);schirm(g,-4.6,1.4,ORANGEW);c.K(-4.6,1.4,.2);
  winker(-2.4,2.4,.4,3,g,'forscher');c.K(-2.4,2.4,.5);steinzeug(c,1,-9);laterneU(-9.6,4,g);c.K(-9.6,4,.35)},{ende:5,platz:10})}
/* kleiner Stapel Gesteinsproben mit Werkzeug */
function steinzeug(c,x,z){const g=c.g;[[0,0,.6],[.9,.2,.4],[-.7,.3,.35],[.2,.8,.28]].forEach((p,i)=>felsK(x+p[0],z+p[1],p[2],g,[STEIN,STEIN3,ERDE][i%3]));ammonit(g,x,.82,z+.3,.3,.3,1,true);rohr(g,[x+1.3,0,z],[x+1.5,1.3,z-.1],.06,HOLZ);box(.5,.12,.12,METALL,x+1.5,1.3,z-.1,g);c.K(x,z,1.1);c.K(x+1.3,z,.3)}
function ortZeitstrahl(){O('Zeitstrahl-Platz',(c,g)=>{
  /* Bogen aus acht Zeit-Säulen: von links (ganz alt) nach rechts (jünger) */
  const F=[0x3a8ac8,0x2fa8a0,0x62a83c,0xc8a030,0xe07830,0xc84a30,0x8a5ab8,0x7a96b8];
  for(let i=0;i<8;i++){const a=Math.PI*(1.06+i*.126),x=Math.cos(a)*8.2,z=Math.sin(a)*7.4+.6,h=1.1+i*.14;cyl(.85,h,STEIN3,x,h/2,z,g,true);cyl(.98,.22,F[i],x,h,z,g);cyl(.98,.2,F[i],x,.16,z,g);c.K(x,z,1);
    const t=grp(x,h+.1,z,g);t.rotation.y=-.15*(i-3.5);
    if(i===0)trilobit(t,0,.25,0,0,.75,0x8a4a2a).rotation.z=.35;else if(i===1)ammonit(t,0,.7,0,0,.75,1);else if(i===2)fisch(t,0,.05,0,0,.65,0x3aa0b8,true);else if(i===3)segelechse(t,0,0,-.2,.42);else if(i===4)plateosaurus(t,0,0,-.4,.28);else if(i===5)stegosaurus(t,0,0,-.2,.25);else if(i===6)trex(t,0,0,-.5,.22);else mammut(t,0,0,-.4,.25);
    /* Farbstreifen am Boden */
    for(let j=0;j<3;j++){const b=Math.PI*(1.06+(i+(j-1)*.31)*.126);inst('box',c.x0+Math.cos(b)*6.2,.1,c.z0+Math.sin(b)*5.5+.6,1.1,.06,.85,F[i],-b-Math.PI/2)}}
  /* große Sanduhr in der Mitte */
  cyl(1.2,.35,STEIN,0,.18,-.8,g,true);cyl(.85,.18,HOLZ2,0,.45,-.8,g);cyl(.85,.18,HOLZ2,0,3.05,-.8,g,true);[0,2.1,4.2].forEach(a=>cyl(.07,2.6,GELBW,Math.cos(a)*.72,1.75,-.8+Math.sin(a)*.72,g));cone(.6,1.2,0xbfe4f4,0,2.35,-.8,g).rotation.x=Math.PI;cone(.6,1.2,0xbfe4f4,0,1.15,-.8,g);cone(.45,.65,0xe8b850,0,.9,-.8,g).position.z=-.3;sph(.3,0xe8b850,0,2.55,-.3,g,1,.6,1);c.K(0,-.8,1.25);
  tun(3.8,1.6,-.6,4,'winkt',g,'gast');c.K(3.8,1.6,.5);steh(-3.4,1.2,2.7,2,'gast',g);c.K(-3.4,1.2,.5);steh(-4.4,1.8,2.9,5,'gast',g,0,.85);c.K(-4.4,1.8,.45);
  bank(g,-7,5.6,.5);c.S(-7,5.6,2.4,.9,.5);bank(g,7,5.6,-.5);c.S(7,5.6,2.4,.9,-.5)},{zu:[10.5,2.6],ende:5.5,platz:10.5,farbe:0xdcc490})}
/* Knochen mit verdickten Enden */
function knochen(g,a,b,r,f){f=f||KNOCHEN;rohr(g,a,b,r,f);[a,b].forEach(p=>sph(r*1.7,f,p[0],p[1],p[2],g))}
function ortMuseum(){O('Fossilien-Museum',(c,g)=>{
  const w=22,zh=-8.5;box(w,.14,13,0xd8c4a0,0,.08,-2.2,g).receiveShadow=true;for(let i=1;i<11;i++)box(.05,.02,13,0xb89c74,-w/2+i*2,.16,-2.2,g);
  const wand=grp(0,0,0,g);c.V.push([wand,{f:.2}]);box(w,4.8,.5,0xc8704a,0,2.4,zh,wand,true);box(w+.4,.35,.8,CREME,0,4.9,zh,wand);for(let i=0;i<5;i++){const x=-8.4+i*4.2;box(3,2.4,.12,HOLZ3,x,2.7,zh+.3,wand);box(2.7,2.1,.1,[0x7ab4c8,0xe0c890,0x9ac070,0xe0c890,0x7ab4c8][i],x,2.7,zh+.36,wand);
    const zb=zh+.43,F2=0x6a4a2a;
    if(i===0){ammonit(wand,x,2.7,zh+.62,0,.85,1,true)}
    else if(i===4){trilobit(wand,x,2.7,zh+.45,0,.9,0xa8845a).rotation.set(Math.PI/2,0,Math.PI/2)}
    else if(i===1){/* Fußabdrücke eines Raubsauriers: drei lange spitze Zehen */[[-.5,2.35,.12],[.5,3.05,-.15]].forEach(p=>{const q=grp(x+p[0],p[1],zb,wand);q.rotation.z=p[2];sph(.2,F2,0,-.1,0,q,1,1.2,.2);[-.62,0,.62].forEach(a=>{const l=a?.55:.72;loft(q,[[0,0,0,.12,.04],[Math.sin(a)*l*.6,Math.cos(a)*l*.6,0,.09,.035],[Math.sin(a)*l,Math.cos(a)*l,0,.008]],F2,F2,{seg:5,teil:2,schatten:false})})})}
    else if(i===2){/* Abdruck eines Farnwedels */const q=grp(x-.2,1.85,zb,wand);loft(q,[[0,0,0,.05,.025],[.15,.8,0,.035,.02],[.5,1.75,0,.006]],0x3a5a24,null,{seg:5,schatten:false});for(let j=1;j<10;j++){const u=j/10,px=.5*u*u+.05*u,py=1.75*u,l=.62*(1-u*.7);[-1,1].forEach(s=>loft(q,[[px,py,0,.012,.01],[px+s*l*.5,py+l*.22,0,.075*(1-u*.5),.015],[px+s*l,py+l*.52,0,.006]],0x4a6a2c,null,{seg:5,teil:2,schatten:false}))}}
    else{/* versteinerter Fisch mit Wirbelsäule und Schwanzflosse */const q=grp(x,2.7,zb,wand);loft(q,[[-.7,0,0,.02],[.3,.02,0,.025],[.7,.02,0,.02]],F2,null,{seg:4,schatten:false});for(let j=0;j<8;j++){const px=-.5+j*.14,h=.34*Math.sin(Math.PI*(j+1)/10);[-1,1].forEach(s=>rohr(q,[px,0,0],[px-.1,s*h,0],.018,F2))}sph(.27,F2,.85,.03,0,q,1.1,.85,.15);sph(.07,0xe0c890,.92,.08,.05,q,1,1,.3);haut(q,[[-.65,0,0],[-1.15,.45,0],[-.98,0,0],[-1.15,-.45,0]],F2)}}
  const dachG=grp(0,0,0,g);c.V.push([dachG,{weg:1}]);dachform(dachG,0,5,zh+.9,w,3,2.4,0x3a7a5a,0xc8704a);for(let i=0;i<6;i++){const x=-w/2+.5+i*(w-1)/5;cyl(.28,5,CREME,x,2.5,zh+2.2,wand,true);cyl(.42,.3,STEIN3,x,.2,zh+2.2,wand);c.K(x,zh+2.2,.35)}
  c.S(0,zh,w+.4,.7);[-1,1].forEach(s=>{box(.5,1.2,6,0xc8704a,s*w/2,.6,zh+3,g,true);box(.7,.2,6,CREME,s*w/2,1.3,zh+3,g);c.L(s*w/2,zh,s*w/2,zh+6)});
  /* Skelett eines Langhalssauriers auf einem Podest (ruhig, ohne Schädel-Schau) */
  box(11.5,.5,3.6,HOLZ2,0,.38,-3.4,g,true);box(11.9,.14,4,HELLHOLZ,0,.66,-3.4,g);c.S(0,-3.4,12,4.1);const sk=grp(.2,.7,-3.4,g);
  const wirb=[[-5.6,.4],[-4.8,.65],[-4,1],[-3.2,1.4],[-2.4,1.85],[-1.7,2.25],[-1,2.5],[-.2,2.65],[.6,2.7],[1.4,2.75],[2.1,3],[2.6,3.45],[3.1,3.95],[3.6,4.4],[4.15,4.7],[4.7,4.8]];
  wirb.forEach((p,i)=>{const r=.11+.13*Math.sin(Math.PI*Math.min(1,(i+1)/15));sph(r,KNOCHEN,p[0],p[1],0,sk,1.15,1,1);cone(r*.5,r*1.9,KNOCHEN,p[0],p[1]+r*1.3,0,sk);if(i)rohr(sk,[wirb[i-1][0],wirb[i-1][1],0],[p[0],p[1],0],.07,0xcfc0a0)});
  for(let i=0;i<6;i++){const x=-1.1+i*.46,y=2.45+Math.min(.28,i*.07),h=.95+Math.sin(Math.PI*(i+.5)/6)*.45;[-1,1].forEach(s=>loft(sk,[[x,y,s*.08,.1],[x+.05,y-.2,s*.8,.095],[x+.14,y-h,s*.66,.05]],KNOCHEN,null,{seg:5,teil:3,schatten:false}))}
  [[-1.1,2.3],[1.5,2.55]].forEach((p,i)=>[-1,1].forEach(s=>{knochen(sk,[p[0],p[1],s*.35],[p[0]+(i?.15:-.25),p[1]*.5,s*.7],.13);knochen(sk,[p[0]+(i?.15:-.25),p[1]*.5,s*.7],[p[0]+(i?.1:0),.16,s*.7],.11);for(let q=-1;q<=1;q++)sph(.09,KNOCHEN,p[0]+(i?.1:0)+.26,.08,s*.7+q*.15,sk,1.7,.7,.8)}));
  loft(sk,[[4.7,4.8,0,.2],[5.05,4.84,0,.22],[5.55,4.68,0,.13],[5.75,4.6,0,.06]],KNOCHEN,null,{seg:8});
  /* Vitrinen */
  [[-8,-1.6,0],[8,-1.6,1]].forEach(p=>{box(2.4,1,1.5,HOLZ,p[0],.65,p[1],g,true);box(2.2,.08,1.3,0x8a2a3a,p[0],1.18,p[1],g);[-1,1].forEach(a=>[-1,1].forEach(b=>box(.07,.9,.07,GELBW,p[0]+a*1.1,1.6,p[1]+b*.66,g)));[-1,1].forEach(b=>box(2.27,.06,.06,GELBW,p[0],2.05,p[1]+b*.66,g));
    if(p[2])[-.6,0,.6].forEach((d,i)=>sph(.24+i*.03,CREME,p[0]+d,1.45,p[1],g,.85,1.2,.85));else{ammonit(g,p[0]-.4,1.65,p[1],0,.45,1,true);ammonit(g,p[0]+.6,1.5,p[1]+.2,.4,.28,1,true)}c.S(p[0],p[1],2.5,1.6)});
  tun(-5,.9,3,1,'schaut',g,'gast');c.K(-5,.9,.55);steh(4.6,.4,2.8,4,'gast',g);c.K(4.6,.4,.5);steh(5.7,.9,3.3,6,'gast',g,0,.85);c.K(5.7,.9,.45);winker(9.4,3.6,-.4,2,g,'forscher');c.K(9.4,3.6,.5);
  [-12,12].forEach(x=>{laterneU(x,4.4,g);c.K(x,4.4,.35)})},{boden:0xd8c498,zu:[13,4.4],ende:5,platz:0})}
function ortGrabung(){O('Ausgrabungsfeld',(c,g)=>{
  scheibeW(8.6,.02,0xd0a460,0,.018,-1.5,g);scheibeW(6.8,.06,0xe0bc7c,-.3,.05,-1.8,g);
  /* Raster aus Pflöcken und Schnüren */
  for(let i=0;i<=4;i++){const x=-6+i*3;box(.04,.04,8,WEISSW,x,.45,-2,g);[-6,2].forEach(z=>cyl(.08,.55,HOLZ2,x,.27,z,g))}for(let j=0;j<=2;j++){const z=-6+j*4;box(12,.04,.04,WEISSW,0,.45,z,g);[-6,6].forEach(x=>cyl(.08,.55,HOLZ2,x,.27,z,g))}
  /* halb freigelegte Knochen */
  for(let i=0;i<10;i++){const x=-4.8+i*.62,z=-3.6+Math.sin(i*.5)*.8;sph(.26-i*.012,KNOCHEN,x,.14,z,g,1,.65,1);if(i>1&&i<8)[-1,1].forEach(s=>loft(g,[[x,.18,z+s*.2,.08],[x+.2,.3,z+s*.85,.065],[x+.42,.08,z+s*1.35,.03]],KNOCHEN,null,{seg:5,teil:2,schatten:false}))}
  knochen(g,[1.8,.16,-4.6],[5,.16,-3.4],.2);knochen(g,[2.2,.12,-1],[3.8,.12,.3],.13);ammonit(g,-4.2,.3,.2,.5,.42,1,true);
  c.S(-2,-3.6,6.4,2.4);c.S(3.4,-4,3.8,1.4,.36);
  tun(-3.6,-.9,2.7,0,'pinselt',g);c.K(-3.6,-.9,.7);tun(.8,-2.2,-1.4,3,'pinselt',g);c.K(.8,-2.2,.7);tun(4.4,-1.6,2.4,2,'haemmert',g);c.K(4.4,-1.6,.55);
  schirm(g,-6.8,-6.2,ROTW);c.K(-6.8,-6.2,.2);schirm(g,5.6,-7,TUERKIS);c.K(5.6,-7,.2);zelt(c,-1.4,-9.6,4,3.4,2.4,0xc8aa6c,0);
  /* Sieb auf Gestell, Eimer, Schubkarre */
  const s=grp(7,0,1.2,g);[-1,1].forEach(a=>{rohr(s,[a*.8,0,-.6],[a*.8,1.5,0],.07,HOLZ2);rohr(s,[a*.8,0,.6],[a*.8,1.5,0],.07,HOLZ2)});box(1.8,.3,1,HOLZ,0,1.15,0,s,true);box(1.6,.06,.85,STEIN3,0,1.32,0,s);c.S(7,1.2,1.9,1.3);steh(7,2.9,3.14,5,'forscher',g);c.K(7,2.9,.5);
  [[-7,1],[-6.3,1.8],[2,1.4]].forEach((p,i)=>{cyl(.34,.55,[BLAUW,ROTW,GELBW][i],p[0],.28,p[1],g,true);liegend(ring(.34,.04,METALL,p[0],.55,p[1],g,0,12));c.K(p[0],p[1],.4)});
  const k=grp(-8.4,0,-2.4,g);k.rotation.y=.7;box(1.5,.55,1,0x3a8a5a,0,.8,0,k,true);sph(.55,ERDE,0,1.05,0,k,1.2,.5,.8);cyl(.35,.18,DUNKEL,.85,.35,0,k).rotation.x=Math.PI/2;[-.4,.4].forEach(z=>{rohr(k,[-.6,.7,z],[-1.5,.9,z],.06,HOLZ);box(.1,.55,.1,DUNKEL,-.55,.28,z,k)});c.K(-8.4,-2.4,1.1)},{zu:[-10.4,3.8],ende:4.5,platz:12})}
function ortWerkstatt(){O('Präparier-Werkstatt',(c,g)=>{
  const w=13,zh=-6.4;box(w,.14,8.6,0xb88a58,0,.08,-2.4,g).receiveShadow=true;
  const wand=grp(0,0,0,g);c.V.push([wand,{f:.2}]);box(w,3.8,.45,0xe8c878,0,1.9,zh,wand,true);for(let i=0;i<w;i+=1.1)box(.08,3.8,.06,0xc8a458,-w/2+.5+i,1.9,zh+.25,wand);fenster(wand,-4,2.3,zh+.2,1.7,1.4);fenster(wand,4,2.3,zh+.2,1.7,1.4);
  /* Regal mit Fundstücken */
  [1.5,2.5].forEach(y=>{box(3.6,.14,.7,HOLZ,0,y,zh+.55,wand);for(let i=0;i<4;i++){const x=-1.3+i*.87;if(i%2)ammonit(wand,x,y+.38,zh+.65,0,.32,1,true);else felsK(x,zh+.6,.28,wand,[ERDE,STEIN3][i/2|0]).position.y=y+.25}});
  const da=grp(0,0,0,g);c.V.push([da,{weg:1}]);dachform(da,0,3.85,zh+.8,w,2.8,2,0xb8503a,0xe8c878);[-1,1].forEach(s=>{cyl(.2,3.9,HOLZ2,s*(w/2-.2),1.95,zh+2,wand,true);c.K(s*(w/2-.2),zh+2,.3);box(.4,1.2,4,0xe8c878,s*w/2,.6,zh+2,g,true);c.L(s*w/2,zh,s*w/2,zh+4)});c.S(0,zh,w+.4,.7);
  tisch(g,-3,-2.6,3.4,1.6);sph(.55,0xf4f2ea,-3.8,1.4,-2.6,g,1.2,.65,.9);sph(.35,0xf4f2ea,-2.6,1.3,-2.3,g,1,.6,1);knochen(g,[-3.2,1.18,-3.1],[-2,1.18,-2.9],.1);c.S(-3,-2.6,3.5,1.7);
  tisch(g,3,-2.6,3.4,1.6);ammonit(g,2.4,1.55,-2.6,0,.45,1,true);knochen(g,[3.3,1.2,-2.2],[4.4,1.2,-2.9],.13);[[2,-2],[2.4,-1.95],[2.8,-2.05]].forEach(p=>{box(.07,.06,.45,HOLZ3,p[0],1.12,p[1],g)});c.S(3,-2.6,3.5,1.7);
  /* Lupenlampe */
  rohr(g,[4.5,1.1,-3.2],[4.5,2.4,-3.2],.06,METALL);rohr(g,[4.5,2.4,-3.2],[3.2,2.3,-2.7],.06,METALL);liegend(ring(.42,.07,DUNKEL,3,2.2,-2.6,g,0,16));licht(.12,0xfff2b0,3.45,2.28,-2.75,g);
  tun(-3,-.9,3.14,2,'haemmert',g);c.K(-3,-.9,.55);tun(2.2,-4.2,.1,4,'schaut',g);c.K(2.2,-4.2,.5);winker(6.8,2.4,-.5,1,g,'forscher');c.K(6.8,2.4,.5);
  sph(.7,0xf4f2ea,-5.8,.4,2,g,1.3,.6,1);sph(.45,0xf4f2ea,-4.6,.28,2.7,g);c.K(-5.8,2,.9);c.K(-4.6,2.7,.5);fass(g,7.6,-1.4,0x8a6a3a,.9);c.K(7.6,-1.4,.6)},{boden:0xd0b078,zu:[-9,4.6],ende:4,platz:0})}
function ortSteinbruch(){O('Gesteinsschichten-Steinbruch',(c,g)=>{
  /* geschichtete Felswand im Halbkreis: jede Schicht hat eine eigene Farbe */
  const F=[0x7a4a34,0xb86a3c,0xe0b060,0xd8cca8,0x9a8a78,0xc8844c,0x6e8a48];const wand=grp(0,0,0,g);c.V.push([wand,{f:.22}]);
  for(let s=0;s<7;s++){const R=9.6+s*.28;for(let i=0;i<11;i++){const a=Math.PI*(1.12+i*.076),x=Math.cos(a)*R,z=Math.sin(a)*R*.82+.5,br=2.85;const m=box(br,s===6?.45:.9,2.2-s*.16,s===6?F[6]:(i%3===1?dk(F[s],.94):F[s]),x,.45+s*.88-(s===6?.2:0),z,wand,true);m.rotation.y=-a-Math.PI/2+Math.sin(i*3+s)*.04}}
  [[1.3,1.8,.5],[1.46,3.55,.4],[1.64,2.65,.55],[1.8,4.4,.35],[1.38,4.5,.3]].forEach((p,i)=>{const a=Math.PI*p[0],k0=(p[1]-.45)/.88|0,R=9.6+k0*.28-(2.2-k0*.16)/2-.3;const q=grp(Math.cos(a)*R,p[1],Math.sin(a)*R*.82+.5,wand);q.rotation.y=-a-Math.PI/2;q.scale.setScalar(1.55);if(i===2){for(let j=0;j<8;j++){sph(.15,KNOCHEN,-1+j*.28,Math.sin(j*.6)*.16,0,q,1,1,.5);if(j>1&&j<7)rohr(q,[-1+j*.28,0,0],[-.9+j*.28,-.42,0],.045,KNOCHEN)}}else if(i%2)ammonit(q,0,0,.1,0,p[2],1,true);else{const f=grp(0,0,0,q);for(let j=-2;j<=2;j++)rohr(f,[j*.2,0,0],[j*.2+.1,j%2?.28:-.28,0],.035,KNOCHEN);rohr(f,[-.6,0,0],[.6,0,0],.05,KNOCHEN)}});
  for(let i=0;i<=9;i++){const a=Math.PI*(1.12+i*.084);c.K(Math.cos(a)*10.2,Math.sin(a)*8.6+.5,1.75)}
  /* Leiter, kleiner Bagger, Gesteinsbrocken */
  [-.4,.4].forEach(x=>rohr(g,[x-3.4,0,-5.6],[x-3.9,4.2,-7],.07,HELLHOLZ));for(let i=1;i<8;i++)box(.9,.08,.1,HOLZ,-3.4-i*.062,i*.52,-5.6-i*.17,g);c.K(-3.5,-6,.8);
  const b=grp(4.6,0,-1.2,g);b.rotation.y=2.4;[-.8,.8].forEach(z=>{box(2.8,.6,.55,DUNKEL,0,.34,z,b,true);[-1.1,0,1.1].forEach(x=>cyl(.27,.62,STEIN2,x,.34,z,b).rotation.x=Math.PI/2)});box(2.2,.65,1.4,GELBW,-.2,.98,0,b,true);box(1,1.1,1,GELBW,-.55,1.85,0,b,true);box(.06,.75,.85,0x9ad4f4,-.03,1.9,0,b);box(.85,.75,.06,0x9ad4f4,-.55,1.9,.52,b);box(1.2,.14,1.2,DUNKEL,-.55,2.46,0,b);licht(.13,ORANGEW,-.55,2.65,0,b);
  const arm=grp(.8,1.2,.35,b);rohr(arm,[0,0,0],[1.2,1.2,0],.17,GELBW);rohr(arm,[1.2,1.2,0],[2.2,0,0],.14,GELBW);const sch=grp(2.2,0,0,arm);box(.8,.5,.9,METALL,.2,-.2,0,sch,true);for(let i=-1;i<=1;i++)cone(.09,.3,DUNKEL,.66,-.42,i*.3,sch).rotation.z=-1.9;vm(arm);leben(arm,t=>{arm.rotation.z=-.15+Math.sin(t*.8)*.22},0);c.S(4.6,-1.2,3.4,2.4,2.4);const bf=figur(b,3,'forscher',.7);bf.g.position.set(-.55,.95,0);bf.g.rotation.y=Math.PI/2;
  [[-6.6,-1,1],[-5.4,.2,.6],[-7.4,.8,.5],[1,-6,.8],[2.2,-5.4,.45]].forEach(p=>{felsK(p[0],p[1],p[2],g,F[(p[2]*9|0)%6]);c.K(p[0],p[1],p[2])});
  tun(-4.4,-2.4,-2.4,5,'haemmert',g);c.K(-4.4,-2.4,.55);steh(-1.6,1,3.1,2,'gast',g);c.K(-1.6,1,.5)},{ende:4.5,platz:10})}
/* ==================== Orte: Urmeer ==================== */
function riff(c,x,z,s){const g=c.g;koralle(g,x,z,s,[0xe8607a,0xf09030,0xb060d0,0xf0c030][Math.abs(Math.round(x*3+z))%4]);felsK(x+.5*s,z+.3,.35*s,g,0x8a7a8a)}
function schwimmFisch(c,cx,cz,rx,rz,v,ph,f,s,y){const q=fisch(c.g,cx,y||.38,cz,0,s,f);vm(q);kreisen(q,cx,cz,rx,rz,v,ph,y||.38,.05)}
function ortLagune(){O('Urmeer-Lagune',(c,g)=>{
  tuempel(c,0,-3.4,11.4,7.2,{grund:0x2a8ab0,h:.6});
  [[-7,-5,1.4],[-3,-8,1.1],[6,-6.6,1.5],[8.4,-2.4,1],[-8,-1,1],[2,-3,.8]].forEach(p=>riff(c,p[0],p[1],p[2]));
  [[-5,-6.8,2],[-4,-6,1.5],[4,-8,1.8],[8,-5,1.4]].forEach((p,i)=>seelilie(g,p[0],p[1],p[2],[0xe8484a,0xf0a030,0xc850a0][i%3]));
  /* Geradhörner: Kopffüßer mit langer gerader Schale */
  [[-3,-3,0xd8a860],[4.4,-1.6,0xc88a50]].forEach((p,i)=>{const q=grp(p[0],.5,p[1],g);loft(q,[[-2,0,0,.02],[-1,0,0,.2],[0,0,0,.34],[.6,0,0,.37]],p[2],0xf4e4c0,{seg:9,farbe:u=>Math.floor(u*9)%2?0x9a5a30:null});sph(.3,0xf09a80,.75,0,0,q);augen(q,.86,.12,.22,.12);for(let j=0;j<6;j++){const a=j*1.05;loft(q,[[.9,Math.cos(a)*.15,Math.sin(a)*.15,.07],[1.35,Math.cos(a)*.36,Math.sin(a)*.36,.045],[1.75,Math.cos(a)*.28,Math.sin(a)*.5,.012]],0xf09a80,null,{seg:4,teil:2,schatten:false})}vm(q);kreisen(q,i?3:-3,-3.6,i?4.4:4.8,i?3.4:2.6,i?-.17:.14,i*3,.5,.05)});
  [[-5,-2,0xf0a0d8],[1,-7,0x9ad0ff],[6,-4,0xffc890],[-1,-4.6,0xc8a8ff]].forEach((p,i)=>{const q=qualle(g,p[0],.3,p[1],.9,p[2]);vm(q);leben(q,t=>{q.position.set(p[0]+Math.sin(t*.25+i*2)*1.2,.3+Math.sin(t*1.4+i)*.06,p[1]+Math.cos(t*.2+i)*.9);q.scale.set(.9+Math.sin(t*2.8+i)*.07,.9-Math.sin(t*2.8+i)*.07,.9+Math.sin(t*2.8+i)*.07)},0)});
  for(let i=0;i<5;i++)schwimmFisch(c,(i-2)*1.2,-3.5+(i%2),3+i,2+(i%3),(i%2?-1:1)*(.45+i*.06),i*1.3,[0xe8b030,0x40a0e0,0xe86040][i%3],.75,.62);
  tun(-6,5.4,3.4,1,'schaut',g,'gast');c.K(-6,5.4,.55);steh(5,5.2,2.9,3,'gast',g);c.K(5,5.2,.5);steh(6.2,5.6,3.4,6,'gast',g,0,.85);c.K(6.2,5.6,.45);
  bank(g,-10,6,.5);c.S(-10,6,2.4,.9,.5);laterneU(10,6.4,g);c.K(10,6.4,.35)},{boden:0xdccb94,br:13,ende:6,platz:0})}
function ortAmmoniten(){O('Ammoniten-Riff',(c,g)=>{
  tuempel(c,0,-2.6,8,5.6,{grund:0x2c7a98,h:.45});
  [[-5,-5,1.2],[-1,-6.8,1.5],[4,-5.6,1.3],[5.6,-1.6,.9],[-5.4,-.6,.9]].forEach(p=>riff(c,p[0],p[1],p[2]));
  [[-3,-3.4,1.35,.2],[2,-4.4,1,-.5],[3.4,-1,.7,2.8],[-1.6,-.4,.55,3.4],[.4,-2.2,.45,.4]].forEach((p,i)=>{const q=grp(p[0],0,p[1],g);ammonit(q,0,0,0,0,p[2],1);vm(q);const ry=p[3];leben(q,t=>{q.position.set(p[0]+Math.sin(t*.22+i*1.7)*1.1,.45-p[2]*.2+Math.sin(t*1.1+i)*.05,p[1]+Math.cos(t*.17+i)*.7);q.rotation.y=ry+Math.sin(t*.25+i)*.5;q.rotation.z=Math.sin(t*.9+i*2)*.1},0)});
  /* großes Ammoniten-Denkmal */
  box(3,.7,1.8,STEIN2,6.2,.35,3.6,g,true);ammonit(g,6.2,2.2,3.6,-.2,1.75,1,true);c.S(6.2,3.6,3.1,1.9);
  winker(-6,4.4,.3,6,g);c.K(-6,4.4,.5);tun(-3.4,4,2.9,2,'schaut',g,'gast');c.K(-3.4,4,.55)},{boden:0xdccb94,zu:[10.2,0.8],ende:4.6,platz:0})}
function ortTrilobiten(){O('Trilobiten-Becken',(c,g)=>{
  tuempel(c,-.6,-3,7.6,5.2,{grund:0xc8b478,h:.33});
  /* sechs Trilobiten, jeder in seinem eigenen kleinen Bereich */
  [[-5.4,-3.2],[-2.8,-5.8],[1.8,-5.4],[3.9,-2.7],[1,-.6],[-2.2,-2.4]].forEach((p,i)=>{const q=grp(0,0,0,g);trilobit(q,0,0,0,0,.85+(i%3)*.15,[0x8a4a2a,0x5a6a3a,0x7a3a4a][i%3]);vm(q);kreisen(q,p[0],p[1],.55+(i%2)*.15,.45,(i%2?-1:1)*(.16+i*.012),i*2.1,.2,0)});
  [[-5.4,-5.6,1.7],[3.6,-6,1.4],[5,-3,1.2]].forEach((p,i)=>seelilie(g,p[0],p[1],p[2],i%2?0xf0a030:0xe8484a));[[-6,-2,.8],[1,-7,1],[4.4,-.4,.6]].forEach(p=>riff(c,p[0],p[1],p[2]));
  /* großes Trilobiten-Modell */
  box(3.8,.5,2.6,STEIN3,6.6,.25,3,g,true);const t=trilobit(g,6.6,.55,3,-.5,1.7,0xa86a3a);t.rotation.z=.22;c.S(6.6,3,3.9,2.7);
  tun(-4.8,4,2.6,3,'schaut',g,'forscher');c.K(-4.8,4,.55);steh(-6,3.4,2.4,0,'gast',g,0,.85);c.K(-6,3.4,.45)},{boden:0xdccb94,zu:[10.6,-2.4],ende:4.4,platz:0})}
function ortPanzerfisch(){O('Panzerfisch-Bucht',(c,g)=>{
  tuempel(c,0,-3,9.4,6,{grund:0x1c5c8a,h:.55});
  [[0,-3,5.6,3.4,.2,0,1.45],[.5,-3,3,1.8,-.3,2.5,.85]].forEach(p=>{const q=panzerfisch(g,0,0,0,0,p[6]);vm(q.g,q.schwanz);q.g.userData.keep=1;leben(q.g,t=>{const a=t*p[4]+p[5],v=Math.sign(p[4]);q.g.position.set(p[0]+Math.cos(a)*p[2],.5+Math.sin(t*.8+p[5])*.18,p[1]+Math.sin(a)*p[3]);q.g.rotation.y=Math.atan2(-Math.cos(a)*p[3]*v,-Math.sin(a)*p[2]*v);q.schwanz.rotation.y=Math.sin(t*4+p[5])*.4},0)});
  /* springende Fische */
  [[-4,-6,0],[5,-1,1.7],[-6,-1.4,3.4]].forEach((p,i)=>{const q=fisch(g,p[0],0,p[1],0,.8,[0xc0d0d8,0x50b0a0,0xe0a040][i]);vm(q);leben(q,t=>{const u=((t*.28+p[2]*.31)%1)*3.2,k=u<1;q.visible=true;q.position.set(p[0]+(k?u*2:0),k?.3+Math.sin(u*Math.PI)*2:-.6,p[1]);q.rotation.z=k?(.5-u)*2.2:0},0)});
  [[-7,-6,1],[3,-8,1.3],[7.6,-4.6,.9]].forEach(p=>riff(c,p[0],p[1],p[2]));felsK(-8.6,-6.6,1.7,g,0x7a8490);felsK(8,-7,1.9,g,0x8a8490);c.K(-8.6,-6.6,1.7);c.K(8,-7,1.9);
  steh(-4.4,5,3,1,'gast',g);c.K(-4.4,5,.5);winker(5.4,5,-.2,4,g);c.K(5.4,5,.5);laterneU(-8,5.4,g);c.K(-8,5.4,.35)},{boden:0xdccb94,zu:[10.8,2.8],ende:5,platz:0})}
ORTBAU.push(ortParktor,ortZeitstrahl,ortMuseum,ortGrabung,ortWerkstatt,ortSteinbruch,ortLagune,ortAmmoniten,ortTrilobiten,ortPanzerfisch);
/* ==================== Orte: Landgang und Trias ==================== */
/* langsames Hin- und Herlaufen eines Jungtieres auf einer kleinen Ellipse */
function streifen(c,t,x,z,rx,rz,v,ph){const g=t.g;ohneSchatten(g);vmVerschm(g);g.userData.keep=1;g.userData.streif=g.scale.x*1.6;
  leben(g,u=>{const a=u*v+ph;g.position.set(x+Math.cos(a)*rx,Math.abs(Math.sin(u*Math.abs(v)*14))*.1,z+Math.sin(a)*rz);g.rotation.set(Math.sin(u*Math.abs(v)*14)*.05,Math.atan2(-Math.cos(a)*rz*Math.sign(v),-Math.sin(a)*rx*Math.sign(v)),0,'YXZ')},0);return t}
function ortLandgang(){O('Landgang-Ufer',(c,g)=>{
  scheibeW(8.4,.02,0xa8905c,0,.022,-1.5,g);tuempel(c,0,-6,7,3.4,{grund:0x3a8a98,h:.3,rand:0x8a7448});
  [[-4.4,-1.4,.55,1.35],[.6,.4,-2.3,1.5],[4.6,-1.8,2.6,1.05]].forEach((p,i)=>{const q=fisch(g,p[0],.02,p[1],p[2],p[3],[0x3aa0b8,0x6a8ad0,0x4ab098][i],true),s=q.userData.schwanz;vm(q,s);q.userData.keep=1;leben(q,t=>{const u=Math.sin(t*.35+i*2);q.position.set(p[0]+Math.cos(p[2])*u*.8,.02+Math.abs(Math.sin(t*1.9+i))*.05,p[1]-Math.sin(p[2])*u*.8);q.rotation.y=p[2]+Math.sin(t*1.9+i)*.09;s.rotation.y=Math.sin(t*2+i)*.35},0);c.K(p[0],p[1],p[3]*1.05)});
  const w=fisch(g,0,0,0,0,.9,0x3a88b0,true);vm(w,w.userData.schwanz);kreisen(w,0,-6,4.4,1.8,.24,1,.1,.05);
  [[-8,-3],[8,-4.4],[-6.4,-8]].forEach(p=>{halme(c.x0+p[0],c.z0+p[1],2.2,5);c.K(p[0],p[1],.8)});
  tun(-6.4,3.6,2.4,1,'pinselt',g);c.K(-6.4,3.6,.7);steh(5.6,3.6,-2.6,4,'gast',g);c.K(5.6,3.6,.5)},{boden:0xa8905c,zu:[9.6,1.4],ende:4.4,platz:0})}
/* Schuppenbaum: Stamm mit Rautenmuster, gegabelte Krone; Siegelbaum: Stamm mit Längsreihen, Schopf */
function schuppenbaum(g,c,x,z,h,art){const q=grp(x,0,z,g);const F=art?0x6a7a44:0x8a7a4a;loft(q,[[0,0,0,h*.075],[0,h*.35,0,h*.058],[0,h*.7,0,h*.046]],F,F,{seg:8,teil:8,farbe:(u,s,j)=>art?(j%2?0x4e5c30:null):((Math.floor(u*24)+j)%2?0x5a4a2a:null)});
  for(let i=0;i<4;i++){const a=i*1.57+.4;rohr(q,[0,.15,0],[Math.cos(a)*h*.13,.05,Math.sin(a)*h*.13],h*.022,F)}
  const wx=c.x0+x,wz=c.z0+z;if(art){for(let i=0;i<16;i++){const a=i*.82;inst('wedel',wx,h*.7+(i%3)*.15,wz,h*.28,h*.22,h*.1,i%2?0x4a9a34:0x6ab43c,a,0,.7-(i%4)*.34)}
    /* dichter Schopf mit Kuppe, damit der Stamm nicht abgesägt wirkt; fern eine Ersatzkrone */
    sph(h*.085,0x4a9a34,0,h*.72,0,q,1.25,.85,1.25);sph(h*.055,0x6ab43c,0,h*.78,0,q,1,1.1,1);for(let i=0;i<9;i++){const a=i*.7+.2;inst('wedel',wx,h*.77,wz,h*.2,h*.18,h*.09,i%2?0x5aac38:0x3a8a30,a,0,.75+(i%3)*.22)}inst('krone',wx,h*.74,wz,h*.28,h*.4,h*.28,0x4a9a34,x)}
  else[-1,1].forEach(s=>{rohr(q,[0,h*.68,0],[s*h*.15,h*.84,0],h*.032,F);[-1,1].forEach(t=>{rohr(q,[s*h*.15,h*.84,0],[s*h*.2,h*.95,t*h*.12],h*.02,F);sph(h*.042,0x4a9a34,s*h*.2,h*.955,t*h*.12,q,1.35,.95,1.35);for(let i=0;i<8;i++)inst('wedel',wx+s*h*.2,h*.955,wz+t*h*.12,h*.21,h*.17,h*.13,i%2?0x3a8a30:0x5aac38,i*.785,0,.05+(i%3)*.42);inst('krone',wx+s*h*.2,h*.97,wz+t*h*.12,h*.14,h*.22,h*.14,0x449a32,s+t*2)})});
  c.K(x,z,h*.075+.25)}
function ortSteinkohle(){O('Steinkohlewald',(c,g)=>{
  scheibeW(11,.02,0x5c7a38,0,.016,-1,g);
  const baeume=grp(0,0,0,g);[[-8,-6,9,0],[-2.6,-9,10.5,1],[4,-8.4,8.6,0],[8.6,-4,9.6,1],[-9.6,.4,7,1],[8.6,7.6,6.4,0]].forEach(p=>schuppenbaum(baeume,c,p[0],p[1],p[2],p[3]));
  [[-5,-8],[1,-6],[7,-7.6],[-8.4,-2.8]].forEach((p,i)=>{farnbaum(c.x0+p[0],c.z0+p[1],2.6+(i%2));c.K(p[0],p[1],.5)});for(let i=0;i<14;i++){const a=i*.45+2.6;farn(c.x0+Math.cos(a)*7.4+(i%3),c.z0+Math.sin(a)*7-1,1+(i%3)*.3)}
  /* Kohleflöz: dunkle, glänzende Brocken */
  [[6,-1.6,.9],[7.2,-.8,.6],[5.4,-.4,.5],[6.6,.2,.35]].forEach(p=>{felsK(p[0],p[1],p[2],g,0x222028);sph(p[2]*.2,0x6a6880,p[0]-.2,p[2]*1.25,p[1],g);c.K(p[0],p[1],p[2])});
  const a=tausendfuss(g,-3.6,-1.6,.35,1.15);vm(a);a.userData.keep=1;leben(a,t=>{const u=Math.sin(t*.22);a.position.set(-3.6+u*1.5,Math.abs(Math.sin(t*3))*.03,-1.6-u*.5);a.rotation.y=.32+Math.sin(t*1.6)*.07},0);c.S(-3.6,-1.6,6.4,2,.32);
  const b=tausendfuss(g,2.6,-3.8,2.5,.65);c.K(2.6,-3.8,1.4);
  tun(3.6,2.6,-2.4,0,'schaut',g);c.K(3.6,2.6,.55)},{boden:0xa88c5c,zu:[11.4,3.2],ende:4.5,platz:0})}
function libellen(c,n,x,z,rx,rz,y){for(let i=0;i<n;i++){const l=libelle(c.g,x,y,z,.85+(i%3)*.2,i);libelleEins(l);const cx=x+Math.cos(i*2.4)*rx*.4,cz=z+Math.sin(i*2.4)*rz*.4,ax=rx*(.35+(i%3)*.2),az=rz*(.3+(i%4)*.15),v=(.45+(i%3)*.2)*(i%2?1:-1),ph=i*1.7;
  l.g.userData.keep=1;leben(l.g,t=>{const a=t*v+ph;l.g.position.set(cx+Math.cos(a)*ax+Math.sin(a*2.7)*.7,y+(i%3)*.6+Math.sin(t*2.2+i)*.35,cz+Math.sin(a)*az);l.g.rotation.y=Math.atan2(-Math.cos(a)*az*Math.sign(v),-Math.sin(a)*ax*Math.sign(v));l.w.scale.z=.72+Math.abs(Math.sin(t*26+i))*.3},0)}}
function ortLibellen(){O('Riesenlibellen-Sumpf',(c,g)=>{
  tuempel(c,-4,-4,5.4,3.8,{grund:0x3c6c40,h:.28,rand:0x6a5c34});tuempel(c,5.4,-2,3.8,3,{grund:0x44743c,h:.28,rand:0x6a5c34});tuempel(c,2,-8.4,4,2,{grund:0x3c6c40,h:.28,rand:0x6a5c34});
  [[-6,-5],[-3,-2.6],[-2,-5.6],[5,-1],[6.6,-3],[1,-8]].forEach((p,i)=>{scheibeW(.8,.06,0x5aa832,p[0],.32,p[1],g);if(i<4){const f=frosch(g,p[0],.36,p[1],i*1.9,1.1);vm(f);leben(f,t=>{const u=(t*.3+i*.27)%1;f.position.y=.36+(u<.18?Math.sin(u/.18*Math.PI)*.9:0)},0)}else for(let j=0;j<5;j++)sph(.13,0xf4a8d0,p[0]+Math.cos(j*1.26)*.18,.44,p[1]+Math.sin(j*1.26)*.18,g,1,.6,1)});
  [[-10,-2],[-8.6,-7.6],[-1,-9.6],[9.4,-6],[10,.6],[-1,-1]].forEach((p,i)=>{halme(c.x0+p[0],c.z0+p[1],2.4+(i%3)*.5,4);c.K(p[0],p[1],.6)});
  libellen(c,9,0,-3,9,6,2.2);
  /* große Libelle ruht auf einem Stamm */
  rohr(g,[6,.5,3],[9,.7,2],.45,STAMM2);const r=libelle(g,7.5,1.35,2.5,1.5,2);r.g.rotation.y=2.8;[r.g,...r.fl].forEach(ohneSchatten);vm(r.g,...r.fl);r.g.userData.keep=1;leben(r.g,t=>{r.fl.forEach((f,q)=>f.rotation.x=Math.sin(t*3)*.1*(q?1:-1))},0);c.L(6,3,9,2,.55);
  winker(-5.6,3.6,.5,2,g);c.K(-5.6,3.6,.5);tun(-3,4,-.4,3,'schaut',g);c.K(-3,4,.55)},{boden:0xa89060,zu:[-11,2.8],ende:4.5,platz:0})}
function ortSegelechsen(){O('Segelechsen-Felsen',(c,g)=>{
  scheibeW(9.4,.02,0xd0b070,0,.018,-1.5,g);
  [[-5.6,-6.4,2.2],[-1.6,-7.6,1.7],[6.4,-6,2.4],[8.6,-2.6,1.3],[-8.4,-2.4,1.2]].forEach((p,i)=>{felsK(p[0],p[1],p[2],g,[0xc89464,0xb87c50,0xd8aa78][i%3]);c.K(p[0],p[1],p[2]*1.05)});
  /* flacher Sonnenfelsen */
  cyl(3.1,1,0xc08c60,2.8,.5,-3.2,g,true);cyl(2.8,.25,0xd8aa78,2.8,1.1,-3.2,g,true);c.K(2.8,-3.2,3.2);const s=segelechse(g,2.8,-3.2,-.5,1.15);s.g.position.y=1.2;beseelt(s,{nick:.12});
  const s2=segelechse(g,-4.4,-2,-.9,1,0x8a7a30);beseelt(s2,{grasen:.28});tierK(c,-4.4,-2,-.9,-1.4,1.4,.9,3);
  streifen(c,segelechse(g,0,0,0,.42,0xa89440),-1.2,2.4,2.4,.9,.28,0);
  palmfarn(c.x0-7.6,c.z0+2.4,1);palmfarn(c.x0+7.6,c.z0+7.4,1.2);steh(5.4,3.8,-2.7,2,'gast',g);c.K(5.4,3.8,.5)},{boden:0xd0b070,zu:[10.4,2.4],ende:4.4,platz:0})}
function ortPlateo(){O('Plateosaurus-Wiese',(c,g)=>{
  scheibeW(10.4,.02,0xa8d060,0,.016,-1.4,g);gehege(c,0,-1.4,10.6,8.2,0,{art:'holz',w:.07,ph:1});
  const a=plateosaurus(g,-4.2,-4.6,-.35,1.15);beseelt(a,{nick:.16});tierK(c,-4.2,-4.6,-.35,-2.2,1.8,1,4);
  const b=plateosaurus(g,3.6,-5.6,-2.7,1,0xa87440);beseelt(b,{grasen:.75});tierK(c,3.6,-5.6,-2.7,-1.8,1.6,.9,4);
  streifen(c,plateosaurus(g,0,0,0,.42,0xc89a58),-.4,.4,2.6,1.5,.26,1);
  [[-1,-8],[2.4,-7.6],[8,-5]].forEach(p=>{palmfarn(c.x0+p[0],c.z0+p[1],1.1);c.K(p[0],p[1],.6)});for(let i=0;i<20;i++){const q=i*2.4;farn(c.x0+Math.cos(q)*(5+(i%4)),c.z0+Math.sin(q)*(3+(i%3))-3.4,.5)}
  winker(-6,9,.3,5,g,'gast');c.K(-6,9,.5)},{boden:0xa8d060,zu:[12,-1.4],ende:7.6,platz:0})}
function ortPanzerechsen(){O('Panzerechsen-Tümpel',(c,g)=>{
  scheibeW(10.6,.02,0xb8b468,0,.016,-1,g);tuempel(c,-3,-4.4,6,4,{grund:0x4a7c54,h:.42});
  const p=phytosaurus(g,-3.4,-4.4,-.35,1.15);p.g.position.y=.05;beseelt(p,{nick:.12,v:.5,sw:.28});
  const p2=phytosaurus(g,0,0,0,.6);streifen(c,p2,-3,-4.4,4,2.5,.14,3);p2.g.userData.anim=(f=>t=>{f(t);p2.g.position.y=.12})(p2.g.userData.anim);
  const a=panzerechse(g,5.2,-4.8,-2.6,1.25);beseelt(a,{grasen:.25});tierK(c,5.2,-4.8,-2.6,-1.8,1.7,1.25,3);
  const b=panzerechse(g,5.6,.6,.5,.95);beseelt(b,{nick:.15});tierK(c,5.6,.6,.5,-1.5,1.4,.95,3);
  palmfarn(c.x0+9,c.z0-2,1);c.K(9,-2,.6);tun(-5,3.6,2.8,1,'schaut',g);c.K(-5,3.6,.55);laterneU(-8.8,4,g);c.K(-8.8,4,.35)},{ende:4.6,platz:0})}
/* ==================== Orte: Jura ==================== */
function ortLanghals(){O('Langhals-Tal',(c,g)=>{
  scheibeW(15.6,.02,0x9cd058,0,.016,-1.6,g);gehege(c,0,-1.6,15.6,12.2,Math.PI,{art:'stamm',w:.06,ph:2.4,n:15});
  const a=brachiosaurus(g,-6.6,-6,-.45,1.12);beseelt(a,{nick:.1,v:.38,dreh:.22,sw:.1,sv:.6});tierK(c,-6.6,-6,-.45,-3,2.6,1.9,4);
  const b=diplodocus(g,5.6,-5.4,-2.75,1.05);beseelt(b,{grasen:.52,v:.3,sw:.07,sv:.5});tierK(c,5.6,-5.4,-2.75,-5.4,2.6,1.1,7);
  const j=brachiosaurus(g,0,0,0,.34,0x8ab4a0);streifen(c,j,3.4,3.2,4.4,2.4,.17,2);
  const j2=diplodocus(g,0,0,0,.26,0xc0a070);streifen(c,j2,-6,3.6,2.8,1.8,-.2,4);
  [[-13,-7,8.6],[-10,-12,7],[1,-13,8],[11,-10.4,9],[13.6,-3,6.4]].forEach(p=>{nadelbaum(c.x0+p[0],c.z0+p[1],p[2]*.9,false);c.K(p[0],p[1],.8)});[[-10.4,6.8],[12.4,3.6],[3.4,-10.6],[-1.4,-9]].forEach(p=>{farnbaum(c.x0+p[0],c.z0+p[1],2.8,false);c.K(p[0],p[1],.6)});
  for(let i=0;i<34;i++){const q=i*2.4;farn(c.x0+Math.cos(q)*(7+(i%6)),c.z0+Math.sin(q)*(5+(i%5))-2,.55+(i%3)*.18)}
  tun(10,13.6,3.2,4,'schaut',g,'gast');c.K(10,13.6,.55);steh(8.6,14,3,2,'gast',g,0,.85);c.K(8.6,14,.45);bank(g,-9,13.8,.25);c.S(-9,13.8,2.4,.9,.25)},{boden:0x9cd058,zu:[-15.6,-1.6],ende:11.8,platz:0})}
function ortStego(){O('Stegosaurus-Lichtung',(c,g)=>{
  scheibeW(11.6,.02,0xa4d45c,0,.016,-1.4,g);gehege(c,0,-1.4,11.6,9,0,{art:'seil',w:.08,ph:.6});
  const a=stegosaurus(g,-2.6,-4.4,-.25,1.25);beseelt(a,{grasen:.12,v:.5,sw:.22,sv:.8});tierK(c,-2.6,-4.4,-.25,-3.6,2.4,1.35,5);
  streifen(c,stegosaurus(g,0,0,0,.45,0x94b054),3.6,.8,3.6,1.8,-.2,1);
  [[-9,-5],[7.6,-6],[3,-8.6]].forEach(p=>{palmfarn(c.x0+p[0],c.z0+p[1],1.3);c.K(p[0],p[1],.7)});felsK(3.6,-8.2,1.1,g);c.K(3.6,-8.2,1.15);
  for(let i=0;i<24;i++){const q=i*2.4;farn(c.x0+Math.cos(q)*(5+(i%5)),c.z0+Math.sin(q)*(3.5+(i%3))-1.6,.55+(i%3)*.15)}
  winker(6,9.6,-.3,3,g,'forscher');c.K(6,9.6,.5)},{boden:0xa4d45c,zu:[11.8,-1.4],ende:8.4,platz:0})}
function ortAllo(){O('Allosaurus-Revier',(c,g)=>{
  scheibeW(10.6,.02,0xd8b878,0,.016,-1.4,g);gehege(c,0,-1.4,10.6,8.2,0,{art:'stein',w:.07,ph:4});
  const a=allosaurus(g,-.8,-3.6,-.55,1.12);beseelt(a,{nick:.13,v:.8,sw:.18});tierK(c,-.8,-3.6,-.55,-3,1.8,1.2,4);
  [[-7.4,-5.6,1.8],[6.2,-5.8,2.1],[5.6,3.2,1],[-8.4,0,.9],[2,-8.2,1.3]].forEach((p,i)=>{felsK(p[0],p[1],p[2],g,[0xb89470,0xa88060,0xc8a882][i%3]);c.K(p[0],p[1],p[2]*1.05)});
  /* große Fußspuren im Sand */
  [[-4,1.4],[-2.4,.2],[-1.8,2.8],[0,1.4]].forEach((p,i)=>{scheibeW(.34,.03,0xa88450,p[0],.065,p[1],g);for(let j=-1;j<=1;j++)sph(.15,0xa88450,p[0]+.5,.06,p[1]+j*.36,g,2,.18,.7)});
  palmfarn(c.x0-6,c.z0+2.6,1);c.K(-6,2.6,.6);for(let i=0;i<10;i++){const q=i*2.4;farn(c.x0+Math.cos(q)*8,c.z0+Math.sin(q)*5-2,.6)}
  tun(-3.6,9.4,3.1,2,'schaut',g,'gast');c.K(-3.6,9.4,.55)},{boden:0xd8b878,zu:[10.8,-1.4],ende:7.8,platz:0})}
function ortUrvogel(){O('Urvogel-Wald',(c,g)=>{
  scheibeW(9.6,.02,0x70b048,0,.016,-1,g);
  const baeume=grp(0,0,0,g);
  [[-6,-5,6.4],[0,-8,7.6],[6,-5.4,6],[-8,1,4.6],[8,7.6,4.8]].forEach((p,i)=>{nadelbaum(c.x0+p[0],c.z0+p[1],p[2],false);c.K(p[0],p[1],.75)});
  /* Äste mit sitzenden Urvögeln */
  [[-3.4,-3.4,3,.5],[3.6,-3,2.5,2.6]].forEach((p,i)=>{loft(baeume,[[p[0],0,p[1],.42],[p[0]+.1,p[2]*.6,p[1],.28],[p[0],p[2]+.9,p[1],.14]],STAMM,STAMM,{seg:7});rohr(baeume,[p[0],p[2]*.8,p[1]],[p[0]+(i?-1.9:1.9),p[2],p[1]+.7],.13,STAMM);for(let j=0;j<9;j++)inst('wedel',c.x0+p[0],p[2]+.9,c.z0+p[1],1.7,1.4,1.4,j%2?0x3a9034:0x58ac40,j*.7,0,.2+(j%3)*.35);inst('krone',c.x0+p[0],p[2]+1.05,c.z0+p[1],1.5,1.7,1.5,0x469c38,i*2);
    const v=urvogel(baeume,p[0]+(i?-1.5:1.5),p[2]*.958+.1,p[1]+.55,p[3]-1.57,1.25);[v.g,v.kopf,...v.fl].forEach(ohneSchatten);vm(v.g,v.kopf,...v.fl);v.g.userData.keep=1;leben(v.g,t=>{v.kopf.rotation.y=Math.sin(t*1.3+i*2)*.7;const f=Math.max(0,Math.sin(t*.7+i*3)-.6)*2.5;v.fl.forEach((q,k)=>q.rotation.x=(k?1:-1)*(.55-f*Math.abs(Math.sin(t*8))))},0);c.K(p[0],p[1],.6)});
  [[-1,0,.7],[2.4,1.2,2.9]].forEach((p,i)=>{const v=urvogel(g,p[0],0,p[1],p[2],1.15);[v.g,v.kopf,...v.fl].forEach(ohneSchatten);vm(v.g,v.kopf,...v.fl);v.g.userData.keep=1;leben(v.g,t=>{const q=Math.max(0,Math.sin(t*2.4+i*2));v.kopf.rotation.z=-q*.9;v.kopf.position.y=.94-q*.28;v.g.position.x=p[0]+Math.sin(t*.24+i)*.7},0);c.K(p[0],p[1],.8)});
  for(let i=0;i<4;i++){const v=urvogel(g,0,5,-3,0,1,true);[v.g,v.kopf,...v.fl].forEach(ohneSchatten);vm(v.g,v.kopf,...v.fl);const R=3.4+i*1.4,w=(.5-i*.05)*(i%2?1:-1);v.g.userData.keep=1;leben(v.g,t=>{const a=t*w+i*1.6;v.g.position.set(Math.cos(a)*R,4.6+i*.5+Math.sin(t+i)*.6,-3+Math.sin(a)*R*.6);v.g.rotation.y=Math.atan2(-Math.cos(a)*.6*Math.sign(w),-Math.sin(a)*Math.sign(w));v.fl.forEach((q,k)=>q.rotation.x=(k?1:-1)*Math.sin(t*7+i)*.55)},0)}
  for(let i=0;i<18;i++){const q=i*2.4;farn(c.x0+Math.cos(q)*(4+(i%5)),c.z0+Math.sin(q)*(3+(i%4))-3,.7)}
  tun(5,4,-2.8,0,'schaut',g);c.K(5,4,.55)},{boden:0xcdb47c,zu:[10.6,1.8],ende:4.4,platz:0})}
function ortFischsaurier(){O('Fischsaurier-Bucht',(c,g)=>{
  tuempel(c,0,-3,9.4,6,{grund:0x1a6aa4,h:.55});
  [[0,-3,5.8,3.4,.42,0,1.1,0x3c6e9a],[0,-3,3.4,2,-.5,2,.8,0x4a8ab0]].forEach((p,i)=>{const q=fischsaurier(g,0,0,0,0,p[6],p[7]);vm(q.g,q.schwanz);q.g.userData.keep=1;leben(q.g,t=>{const a=t*p[4]+p[5],v=Math.sign(p[4]);q.g.position.set(p[0]+Math.cos(a)*p[2],.5+Math.sin(a*3)*.45,p[1]+Math.sin(a)*p[3]);q.g.rotation.set(0,Math.atan2(-Math.cos(a)*p[3]*v,-Math.sin(a)*p[2]*v),Math.cos(a*3)*.3*v,'YZX');q.schwanz.rotation.y=Math.sin(t*7+i)*.35},0)});
  /* ein Fischsaurier springt */
  const s=fischsaurier(g,0,0,0,0,.9,0x2c5c8a);vm(s.g,s.schwanz);s.g.userData.keep=1;leben(s.g,t=>{const u=(t*.17)%1*2.6,k=u<1;s.g.position.set(-3+(k?u*6:0),k?-.3+Math.sin(u*Math.PI)*3:-1.4,-5.6);s.g.rotation.z=k?(.5-u)*1.9:0},0);
  [[-8,-6.6,1.5],[2,-9,1.7],[8.4,-6,1.2]].forEach(p=>{felsK(p[0],p[1],p[2],g,0x7a8894);c.K(p[0],p[1],p[2]*1.05)});for(let i=0;i<4;i++)schwimmFisch(c,-3+i*2,-3,2.2+i*.5,1.4+i*.3,(i%2?-1:1)*.55,i*1.7,0xd0d8e0,.55,.55);
  winker(-5,5,.4,7,g);c.K(-5,5,.5);steh(4,5.2,3.2,3,'gast',g);c.K(4,5.2,.5);laterneU(8,5,g);c.K(8,5,.35)},{boden:0xdccb94,zu:[-11,2.8],ende:5,platz:0})}
function ortPaddel(){O('Paddelsaurier-See',(c,g)=>{
  tuempel(c,0,-3.2,11.8,7.4,{grund:0x1c6890,h:.6});
  [[0,-3.2,7.2,4.2,.17,0,1.15,0x4a8a7e],[0,-3.2,3.8,2.4,-.23,2.4,.78,0x5a9a90],[0,-3.2,8.4,5,.17,3.14,.55,0x6aa89a]].forEach((p,i)=>{const q=paddelsaurier(g,0,0,0,0,p[6],p[7]);vm(q.g,q.kopf,...q.fl);q.g.userData.keep=1;leben(q.g,t=>{const a=t*p[4]+p[5],v=Math.sign(p[4]);q.g.position.set(p[0]+Math.cos(a)*p[2],.5+Math.sin(t*1.1+i)*.08,p[1]+Math.sin(a)*p[3]);q.g.rotation.y=Math.atan2(-Math.cos(a)*p[3]*v,-Math.sin(a)*p[2]*v);q.kopf.rotation.y=Math.sin(t*.7+i*2)*.3;q.fl.forEach((f,k)=>{f.rotation.x=Math.sin(t*2.2+(k>1?1.2:0))*.3*(k%2?-1:1)})},0)});
  [[-11,-8,1.6],[9.6,-9,2],[12,-3,1.1],[-12.6,-2.4,.9]].forEach(p=>{felsK(p[0],p[1],p[2],g);c.K(p[0],p[1],p[2]*1.05)});for(let i=0;i<3;i++)schwimmFisch(c,-4+i*4,-4,2.4,1.5,.5*(i%2?-1:1),i*2,0xe8c040,.6,.6);
  tun(-6.4,6.4,3.4,5,'schaut',g,'gast');c.K(-6.4,6.4,.55);steh(5,6.6,3,0,'forscher',g);c.K(5,6.6,.5);bank(g,9.6,6,-.5);c.S(9.6,6,2.4,.9,-.5)},{boden:0xdccb94,zu:[-12.6,3.8],ende:6,platz:0})}
ORTBAU.push(ortLandgang,ortSteinkohle,ortLibellen,ortSegelechsen,ortPlateo,ortPanzerechsen,ortLanghals,ortStego,ortAllo,ortUrvogel,ortFischsaurier,ortPaddel);
/* ==================== Orte: Kreide ==================== */
function ortTrex(){O('T-Rex-Felsen',(c,g)=>{
  scheibeW(12.6,.02,0xd0b474,0,.016,-1.4,g);gehege(c,0,-1.4,12.6,9.8,Math.PI,{art:'stein',w:.05,ph:.3,n:20});
  /* flaches Felsplateau, darauf der große Tyrannosaurus */
  cyl(5.2,1.2,0xa87c5c,-1.4,.6,-5,g,true);cyl(4.8,.3,0xc09874,-1.4,1.3,-5,g,true);for(let i=0;i<11;i++){const a=i*.571;felsK(-1.4+Math.cos(a)*5.1,-5+Math.sin(a)*4.8,.8+(i%3)*.25,g,i%2?0x98705a:0xb48c6c)}c.K(-1.4,-5,5.5);
  const a=trex(g,-1.6,-5.2,-.55,1.25);a.g.position.y=1.4;beseelt(a,{nick:.15,v:.75,dreh:.35,sw:.16});
  streifen(c,raubsaurier(g,0,0,0,.34,{f:0xb89a54,b:0xf4e4b8,streifen:0x7a6434,dick:.8,kl:2.1,kh:1.4,kw:1.2,sn:.7,finger:2}),5.4,1.4,2.8,2,.3,0);
  [[7.8,-7,2.2],[-10,-5,1.6],[10.4,-2.4,1.2],[-8.2,5.4,.9]].forEach((p,i)=>{felsK(p[0],p[1],p[2],g,i%2?0xa87c5c:0xc09874);c.K(p[0],p[1],p[2]*1.05)});[[3.6,-10],[-8,-8.6],[9.4,3]].forEach(p=>{farnbaum(c.x0+p[0],c.z0+p[1],3,false);c.K(p[0],p[1],.6)});
  [[-4.6,3.6],[-6,2.4]].forEach(p=>{scheibeW(.4,.03,0xa88450,p[0],.065,p[1],g);for(let j=-1;j<=1;j++)sph(.17,0xa88450,p[0]+.6,.06,p[1]+j*.42,g,2,.18,.7)});
  tun(8,11,3.3,1,'schaut',g,'gast');c.K(8,11,.55);steh(6.6,11.4,3.1,4,'gast',g,0,.85);c.K(6.6,11.4,.45);bank(g,-8,11,.3);c.S(-8,11,2.4,.9,.3)},{boden:0xd0b474,zu:[-12.8,-1.4],ende:9.4,platz:0})}
function ortDreihorn(){O('Dreihorn-Weide',(c,g)=>{
  scheibeW(11.6,.02,0xa8d45c,0,.016,-1.4,g);gehege(c,0,-1.4,11.6,8.8,Math.PI/2,{art:'holz',w:.09,ph:3.4,n:11});
  const a=dreihorn(g,-4.6,-4.2,-.35,1.15);beseelt(a,{grasen:.3,v:.42});tierK(c,-4.6,-4.2,-.35,-2.4,2.6,1.5,4);
  const b=dreihorn(g,4.8,-3.4,-2.45,1,0xb0805a);beseelt(b,{nick:.12,dreh:.3});tierK(c,4.8,-3.4,-2.45,-2.2,2.4,1.35,4);
  streifen(c,dreihorn(g,0,0,0,.42,0xb89ac8),0,1.6,3.2,1.5,.24,2);
  [[-1,-8.6],[8.6,-6],[-9.4,0]].forEach(p=>{palmfarn(c.x0+p[0],c.z0+p[1],1.2);c.K(p[0],p[1],.65)});for(let i=0;i<30;i++){const q=i*2.4,x=c.x0+Math.cos(q)*(4+(i%7)),z=c.z0+Math.sin(q)*(3+(i%5))-1.6;if(i%3)gras(x,z,.9);else blume(x,z,[0xffffff,0xf0a0c0,0xffd840][i%3|(i>15)])}
  winker(-6,9.6,.3,6,g);c.K(-6,9.6,.5)},{ende:8.4,platz:0})}
/* Ei und Nest */
function ei(g,x,y,z,s,f){const e=sph(.3*s,f||0xf4ecd4,x,y,z,g,1,1.35,1);sph(.05*s,0x9a8a60,x+.18*s,y+.18*s,z+.2*s,g);return e}
function nest(c,x,z,r){const g=c.g;scheibeW(r,.1,0x9a7040,x,.08,z,g);liegend(ring(r,r*.22,0x8a6034,x,.24,z,g,0,16));for(let i=0;i<10;i++){const a=i*.63;rohr(g,[x+Math.cos(a)*r*.9,.28,z+Math.sin(a)*r*.9],[x+Math.cos(a+.7)*r*1.2,.42,z+Math.sin(a+.7)*r*1.2],.035,0xc8a050)}c.K(x,z,r*1.12)}
/* schlüpfendes Junges in der halben Eierschale */
function schluepfling(g,x,z,dreh,i){const s=grp(x,.12,z,g);s.rotation.y=dreh;const F=[0x74b45a,0x5aa890,0xc0a050][i%3];cyl(.36,.3,0xf4ecd4,0,.15,0,s);sph(.36,0xf4ecd4,0,.05,0,s,1,.4,1);for(let j=0;j<8;j++){const a=j*.785;cone(.13,.22,0xf4ecd4,Math.cos(a)*.31,.38,Math.sin(a)*.31,s)}
  const j=grp(0,.25,0,s);loft(j,[[-.15,0,0,.22],[0,.2,0,.18],[.12,.45,0,.12]],F,0xe8e0b0,{seg:7,schatten:false});const k=grp(.14,.55,0,j);sph(.22,F,0,0,0,k,1.1,.95,1);sph(.13,F,.2,-.05,0,k,1.2,.7,.9);augen(k,.1,.09,.17,.085);sph(.025,0x3a2c20,.34,-.02,.05,k);sph(.025,0x3a2c20,.34,-.02,-.05,k);const kappe=halbkugel(.16,.12,0xf4ecd4,-.02,.18,0,k);kappe.rotation.z=.25;
  vm(s);s.userData.keep=1;const y0=s.position.y;leben(s,t=>{const q=Math.sin(t*.7+i*2.1);s.position.y=y0+Math.max(-.04,q*.12);s.rotation.y=dreh+Math.sin(t*2.2+i)*.3;s.rotation.z=q<-.4?Math.sin(t*17)*.1:0},0)}
function ortNest(){O('Nestkolonie',(c,g)=>{
  scheibeW(9.8,.02,0xd8bc7c,0,.016,-1.4,g);gehege(c,0,-1.4,9.8,7.8,0,{art:'seil',w:.1,ph:5,n:12});
  [[-3.4,-1.2,1.5],[.8,-2.2,1.4],[-.4,.8,1.1],[4.6,-.4,1.3],[-6,-2.3,1.2]].forEach((p,i)=>{nest(c,p[0],p[1],p[2]);const n=i%2?3:2;for(let j=0;j<n;j++){const a=j*6.283/(n+2)+i;ei(g,p[0]+Math.cos(a)*p[2]*.5,.46,p[1]+Math.sin(a)*p[2]*.5,.95,j%2?0xe8e0c0:0xf4ecd4).rotation.z=(j-1)*.25}for(let j=0;j<2;j++){const a=(j+n)*6.283/(n+2)+i;schluepfling(g,p[0]+Math.cos(a)*p[2]*.45,p[1]+Math.sin(a)*p[2]*.45,-a+(j?.8:-.4),i+j)}});
  /* kleine Ecken zwischen Nestern, Elterntieren und Zaun, die sonst abgeschlossen wären */c.K(-6,-3.4,1.5);c.K(.9,-6.2,1.4);
  /* zwei Elterntiere wachen */
  const a=entenschnabel(g,-2.8,-5.5,-.1,.7,0x8a9a44,true);beseelt(a,{grasen:.6,v:.4});tierK(c,-2.8,-5.5,-.1,-1.6,1.6,.8,3);
  const b=entenschnabel(g,2.8,-5,-2.7,.66,0xa88a40,true);beseelt(b,{grasen:.5,v:.33});tierK(c,2.8,-5,-2.7,-1.4,1.4,.75,3);
  streifen(c,entenschnabel(g,0,0,0,.2,0x9aaa54,true),.8,4,2.6,.6,.4,0);streifen(c,entenschnabel(g,0,0,0,.18,0xb89a50,true),-2.6,3,1.5,.6,-.5,3);
  [[0,-8],[4.4,-7.4],[-8.6,-.6]].forEach(p=>{palmfarn(c.x0+p[0],c.z0+p[1],1);c.K(p[0],p[1],.6)});tun(-4.6,8.6,2.9,2,'schaut',g);c.K(-4.6,8.6,.55)},{boden:0xd8bc7c,zu:[10,-1.4],ende:7.4,platz:0})}
function ortPanzerhain(){O('Panzersaurier-Hain',(c,g)=>{
  scheibeW(9.8,.02,0x98c458,0,.016,-1.4,g);gehege(c,0,-1.4,9.8,8,Math.PI/2,{art:'stamm',w:.09,ph:1.7,n:10});
  const a=panzersaurier(g,-.6,-3,-.4,1.3);beseelt(a,{grasen:.12,sw:.45,sv:.9});tierK(c,-.6,-3,-.4,-3.4,1.8,1.55,4);
  streifen(c,panzersaurier(g,0,0,0,.48),3.2,2.2,2,.9,.2,1);
  [[-7,-7],[2,-7.8],[6.8,-4.4],[7.6,.4],[-8,.6]].forEach((p,i)=>{if(i%2)farnbaum(c.x0+p[0],c.z0+p[1],2.6+i*.3,false);else palmfarn(c.x0+p[0],c.z0+p[1],1.3);c.K(p[0],p[1],.65)});for(let i=0;i<22;i++){const q=i*2.4;farn(c.x0+Math.cos(q)*(4+(i%5)),c.z0+Math.sin(q)*(3+(i%4))-1.6,.6)}
  steh(4,8.8,3.2,5,'gast',g);c.K(4,8.8,.5)},{ende:7.4,platz:0})}
function ortEntenschnabel(){O('Entenschnabel-Ufer',(c,g)=>{
  scheibeW(11,.02,0x9cd05c,0,.016,-1,g);tuempel(c,0,-6.8,9,3.6,{grund:0x2c80a8,h:.4});
  const a=entenschnabel(g,-5,-1.6,.9,1.05);beseelt(a,{grasen:.9,v:.38});tierK(c,-5,-1.6,.9,-2,1.8,1.05,4);
  const b=entenschnabel(g,5.4,-1,2.5,1,0x5aa874);beseelt(b,{nick:.14,dreh:.45});tierK(c,5.4,-1,2.5,-2,1.8,1,4);
  const j=entenschnabel(g,.8,-1.8,1.57,.45,0x6ab8b0);beseelt(j,{grasen:.75,v:.6});tierK(c,.8,-1.8,1.57,-.8,.8,.55,2);
  for(let i=0;i<3;i++)schwimmFisch(c,-4+i*4,-7,2,1.3,.45*(i%2?-1:1),i*2,0xe88040,.55,.42);
  [[-10,-4],[10,-3.4],[-8.4,2.6]].forEach(p=>{palmfarn(c.x0+p[0],c.z0+p[1],1.1);c.K(p[0],p[1],.65)});tun(4,4.4,-2.7,0,'schaut',g,'gast');c.K(4,4.4,.55);laterneU(9,4.6,g);c.K(9,4.6,.35)},{ende:4.6,platz:0})}
function ortDickkopf(){O('Dickkopf-Hügel',(c,g)=>{
  /* sanfter Hügel mit zwei Dickkopfsauriern */
  const h=halbkugel(7.6,1.7,0x80bc48,0,0,-3.4,g);h.receiveShadow=true;const h2=halbkugel(4.6,2.5,0x92c854,-.6,0,-4.2,g);c.K(0,-3.4,7.3);
  const a=dickkopf(g,-2.8,-3.4,-.15,1.25);a.g.position.y=2;beseelt(a,{nick:.3,v:1.1,dreh:.12});const b=dickkopf(g,2.2,-3.6,3.3,1.15,0xa86a48);b.g.position.y=1.9;beseelt(b,{nick:.3,v:1.25,dreh:.12});
  streifen(c,dickkopf(g,0,0,0,.55,0xd8a050),-3.4,5.4,2,1.1,.36,0);
  [[-8.6,-3.4,1],[8.6,-.6,1.3],[6.6,3.4,.6]].forEach(p=>{felsK(p[0],p[1],p[2],g);c.K(p[0],p[1],p[2]*1.05)});for(let i=0;i<14;i++){const q=i*.45+2.6;farn(c.x0+Math.cos(q)*8.6,c.z0+Math.sin(q)*7.6-2,.7)}
  [[-4,2],[3.6,2.4],[7,1]].forEach(p=>{blume(c.x0+p[0],c.z0+p[1],0xffd840);blume(c.x0+p[0]+.6,c.z0+p[1]+.3,0xffffff)});winker(5,6,-.4,2,g);c.K(5,6,.5)},{boden:0xd0bc80,zu:[-10.6,2.6],ende:5.6,platz:0})}
function ortFedern(){O('Dickicht der Federsaurier',(c,g)=>{
  scheibeW(10,.02,0x74b04a,0,.016,-1,g);gehege(c,0,-1.2,9.8,7.8,Math.PI/2,{art:'pfahl',w:.08,ph:2,n:13});
  [[-4.8,-3.2,-.35,1.35,0],[1.4,-5.4,-1.9,1.2,0],[4.8,-1.4,-2.7,1.15,1]].forEach((p,i)=>{const a=federsaurier(g,p[0],p[1],p[2],p[3],p[4]);beseelt(a,{nick:.22,v:1.5+i*.3,dreh:.55,sw:.28,sv:2});tierK(c,p[0],p[1],p[2],-1,1,.75,2)});
  nest(c,6.6,-4.4,1);[0,1,2,3].forEach(j=>ei(g,6.6+Math.cos(j*1.57)*.45,.4,-4.4+Math.sin(j*1.57)*.45,.65,0x9ac8c0));
  streifen(c,federsaurier(g,0,0,0,.55,0),0,1.2,3.6,1.6,.55,0);streifen(c,federsaurier(g,0,0,0,.45,0),-1,.8,2.4,2,-.7,2);
  [[-8,-4.6],[-1,-8.4],[8.2,.4],[-8.6,1.2],[4,-8]].forEach((p,i)=>{farnbaum(c.x0+p[0],c.z0+p[1],2.4+(i%3)*.6,false);c.K(p[0],p[1],.55)});for(let i=0;i<40;i++){const q=i*2.4;farn(c.x0+Math.cos(q)*(5+(i%5)),c.z0+Math.sin(q)*(4+(i%4))-2,.65+(i%3)*.25)}
  tun(-3.6,8.8,3.4,4,'schaut',g);c.K(-3.6,8.8,.55)},{ende:7.4,platz:0})}
function ortKlippe(){O('Flugsaurier-Klippe',(c,g)=>{
  scheibeW(10.6,.02,0xc8b488,0,.016,0,g);
  /* die Klippe wird ganz ausgeblendet, wenn sie die Figur verdeckt (durchsichtig gäbe es einen trüben Schleier); ihre sitzenden Flugsaurier verschwinden mit ihr */
  const kl=grp(0,0,0,g);c.V.push([kl,{weg:1}]);
  /* hohe Klippe aus Felsblöcken mit Vorsprüngen */
  [[0,-8,5,11],[-5.2,-7,3.8,7.4],[5.4,-7.2,3.6,8.2],[-8.6,-4.4,2.4,3.6],[8.8,-4.2,2.2,4.2]].forEach((p,i)=>{const n=Math.round(p[3]/1.7);for(let k=0;k<n;k++){const r=p[2]*(1-k/n*.55),m=felsK(p[0]+Math.sin(k*2.3+i)*.4,p[1]-k*.25,r,kl,[0x9a8878,0xb09c88,0x86766a][(k+i)%3]);m.position.y=k*1.7+r*.3;m.scale.set(r*1.15,1.35+r*.1,r*.9)}const so=felsK(p[0],p[1],p[2],g,[0x86766a,0x9a8878][i%2]);so.position.y=.15;so.scale.set(p[2]*1.17,.6,p[2]*1.02);c.K(p[0],p[1],p[2]*1.15)}); /* flacher Sockel bleibt sichtbar, auch wenn die Klippe ausgeblendet ist */
  
  /* sitzende Flugsaurier auf Vorsprüngen */
  [[-3.6,5.2,-3.6,-1.2,1.15,0],[4,6.2,-4.2,-1.9,1,1],[-7.8,4,-2.6,-.7,.9,2]].forEach((p,i)=>{const sims=felsK(p[0],p[2]-.7,1.5,kl,0xc0ac94);sims.position.y=p[1]-.75;sims.scale.set(1.5,.36,2.1);sims.rotation.set(0,.4+i,0);const f=flugsaurier(kl,p[0],p[1],p[2],p[3],p[4],p[5]);vm(f.g,f.kopf,...f.fl);f.g.userData.keep=1;const falt=a=>f.fl.forEach((q,k)=>{const s=k?1:-1;q.rotation.set(s*.22*(1-a),-s*1.15*(1-a),0);q.scale.z=.8+a*.2});falt(0);leben(f.g,t=>{f.kopf.rotation.y=Math.sin(t*.8+i*2)*.8;const a=Math.max(0,Math.sin(t*.5+i*2.4)-.7)*3;falt(Math.min(1,a));if(a>.5)f.fl.forEach((q,k)=>q.rotation.x=(k?1:-1)*Math.sin(t*7)*.4)},0)});
  const u=flugsaurier(g,3.4,1.15,-.4,2.4,1.05,0);vm(u.g,u.kopf,...u.fl);u.g.userData.keep=1;u.fl.forEach((q,k)=>{const s=k?1:-1;q.rotation.set(s*.34,-s*1.25,0);q.scale.z=.75});leben(u.g,t=>{u.kopf.rotation.z=-Math.max(0,Math.sin(t*1.2))*.5;u.kopf.rotation.y=Math.sin(t*.6)*.5},0);c.K(3.4,-.4,1.4);
  for(let i=0;i<5;i++){const f=flugsaurier(g,0,9,6,0,.75+(i%3)*.12,i);[f.g,f.kopf,...f.fl].forEach(ohneSchatten);vm(f.g,f.kopf,...f.fl);const R=4.5+i*1.9,w=(.36-i*.03)*(i%2?1:-1);f.g.userData.keep=1;leben(f.g,t=>{const a=t*w+i*1.3;f.g.position.set(Math.cos(a)*R,7+i*1.1+Math.sin(t*.7+i)*.7,7.5+Math.sin(a)*(2+i*.45));f.g.rotation.set(Math.sign(w)*.18,Math.atan2(-Math.cos(a)*((2+i*.45)/R)*Math.sign(w),-Math.sin(a)*Math.sign(w)),0,'YXZ');f.fl.forEach((q,k)=>q.rotation.x=(k?1:-1)*(Math.sin(t*2.4+i*2)*.34))},0)}
  [[-6,2,.8],[7.4,2.4,.6]].forEach(p=>{felsK(p[0],p[1],p[2],g,0xa89480);c.K(p[0],p[1],p[2])});tun(-3,4.6,3.3,3,'schaut',g);c.K(-3,4.6,.55);steh(-4.4,5.2,2.8,1,'gast',g);c.K(-4.4,5.2,.5)},{boden:0xc8b488,zu:[-11.6,3],ende:5,platz:0})}
function ortSegelruecken(){O('Segelrücken-Fluss',(c,g)=>{
  /* breite Wasserstelle am Urzeitfluss: der Segelrückensaurier steht im Wasser */
  tuempel(c,9,-2.6,6.6,6.6,{grund:0x2a7eb0,h:.36});
  const a=segelruecken(g,9,-2.6,3.45,1.15);a.g.position.y=-.2;beseelt(a,{grasen:.32,v:.55,sw:.28,sv:.8});
  for(let i=0;i<4;i++){const q=fisch(g,0,0,0,0,.7,[0xe0a030,0x70c0d8][i%2]);vm(q);const R=3.4+(i%2)*1.6,w=(.5+i*.05)*(i%2?1:-1);q.userData.keep=1;leben(q,t=>{const an=t*w+i*1.6,j=Math.max(0,Math.sin(t*1.2+i*2.2)-.8)*5;q.position.set(9+Math.cos(an)*R,.3+j,-2.6+Math.sin(an)*R);q.rotation.y=Math.atan2(-Math.cos(an)*Math.sign(w),-Math.sin(an)*Math.sign(w))},0)}
  scheibeW(6.6,.02,0xb0a060,-5,.016,0,g);[[-9,-5],[-4,-7.4],[-9.6,8.4]].forEach(p=>{farnbaum(c.x0+p[0],c.z0+p[1],3.2,false);c.K(p[0],p[1],.6)});felsK(-7.6,-2.6,1.2,g);c.K(-7.6,-2.6,1.25);
  tun(-1.4,3.4,1.9,2,'schaut',g,'forscher');c.K(-1.4,3.4,.55);steh(-3,4.6,2.3,6,'gast',g);c.K(-3,4.6,.5);laterneU(-8,5,g);c.K(-8,5,.35)},{zu:[-11,1.8],ende:4.4,platz:0})}
/* ==================== Orte: Erdgewalten ==================== */
const DAMPF=[]; /* Quellen für Dampf und Rauch: [x,y,z,Größe] in Weltkoordinaten */
function ortVulkan(){O('Vulkan',(c,g)=>{
  scheibeW(15.6,.02,0x6a544a,0,.018,-1.6,g);
  const v=grp(0,0,-2.6,g);c.V.push([v,{f:.3}]);
  loft(v,[[0,-.1,0,11.4],[0,1.6,0,9],[0,4.4,0,6.4],[0,7.6,0,4.5],[0,10.6,0,3.3],[0,12.4,0,2.9]],0x6e4c3c,0x6e4c3c,{seg:18,teil:3,farbe:(u,s,j)=>u>.84?0x453434:(j*5+Math.floor(u*9))%7===0?0x885c42:u<.18?0x7a6048:null});
  scheibeW(2.7,.2,0x2a1c1c,0,12.45,0,v);lscheibe(2.25,.12,LAVA,0,12.55,0,v);lscheibe(1.2,.14,LAVA2,.3,12.6,-.2,v);
  for(let i=0;i<11;i++){const a=i*.571;felsK(Math.cos(a)*2.85,Math.sin(a)*2.85,.55+(i%3)*.2,v,i%2?0x3c2c2c:0x544040).position.y=12.4+(i%2)*.25}
  /* Lavaströme laufen die Hänge hinab */
  const R=y=>y<1.6?11.4-(y*1.5):y<4.4?9-(y-1.6)*.93:y<7.6?6.4-(y-4.4)*.6:y<10.6?4.5-(y-7.6)*.4:3.3-(y-10.6)*.22;
  [[1.35,1],[2.35,-1],[.45,1],[-2.1,1]].forEach((q,i)=>{const L=[],L2=[];for(let j=0;j<=9;j++){const y=12.45-j*1.36*(i===3?.7:1),Y=Math.max(.25,y),a=q[0]+Math.sin(j*1.1+i)*.09*q[1],r=R(Y)+.1;L.push([Math.cos(a)*r,Y,Math.sin(a)*r,.2+j*.025,.36+j*.04]);L2.push([Math.cos(a)*(r+.2),Y+.05,Math.sin(a)*(r+.2),.07,.12+j*.015])}loft(v,L,0xe84410,0xe84410,{seg:6,teil:2,schatten:false}).material=LM;loft(v,L2,LAVA2,LAVA2,{seg:5,teil:2,schatten:false}).material=LM});
  c.K(0,-2.6,11.7);
  /* Lavatümpel am Fuß (mit Steinrand, nicht begehbar) */
  [[10.8,5.6,2.4],[-11.4,4.6,1.8]].forEach(p=>{scheibeW(p[2]+.5,.2,0x2c2020,p[0],.1,p[1],g);lscheibe(p[2],.1,LAVA,p[0],.22,p[1],g);lscheibe(p[2]*.5,.12,LAVA2,p[0]+.3,.24,p[1]-.2,g);for(let i=0;i<12;i++){const a=i*.524;felsK(p[0]+Math.cos(a)*(p[2]+.5),p[1]+Math.sin(a)*(p[2]+.5),.42+(i%3)*.12,g,0x4a3434)}c.K(p[0],p[1],p[2]+.9);
    const b=grp(p[0],.2,p[1],g);for(let i=0;i<5;i++)licht(.16,LAVA2,Math.cos(i*1.26)*p[2]*.6,0,Math.sin(i*1.26)*p[2]*.6,b);const K=b.children.slice();b.userData.keep=1;leben(b,t=>K.forEach((m,i)=>{const u=(t*.7+i*.23)%1;m.scale.setScalar(.34*Math.sin(u*Math.PI)+.02)}),0);DAMPF.push([c.x0+p[0],.6,c.z0+p[1],.5])});
  /* glühende Brocken fliegen im Bogen aus dem Krater */
  const gl=grp(0,12.5,-2.6,g);for(let i=0;i<9;i++)licht(.3,i%2?LAVA:LAVA2,0,0,0,gl);const K=gl.children.slice();gl.userData.keep=1;leben(gl,t=>K.forEach((m,i)=>{const u=(t*.45+i/9)%1,a=i*2.4;m.position.set(Math.cos(a)*u*4,u*(1-u)*17,Math.sin(a)*u*2.4);m.scale.setScalar(.32*(1-u*.7))}),0);
  DAMPF.push([c.x0,13.2,c.z0-2.6,2.6],[c.x0+1,13.6,c.z0-3.4,2]);
  [[-13.6,-2,1.5],[13.4,-3,1.7],[-8,10.4,.8],[8,11.4,.6],[13,10,1],[-13,9.4,.9]].forEach(p=>{felsK(p[0],p[1],p[2],g,0x4e3c38);c.K(p[0],p[1],p[2]*1.05)});
  tun(-5,12.4,3.4,2,'schaut',g);c.K(-5,12.4,.55);steh(4.6,12.8,3,5,'forscher',g);c.K(4.6,12.8,.5)},{ende:12,platz:0})}
const GEYSIRE=[];
function ortGeysir(){O('Geysirfeld',(c,g)=>{
  scheibeW(11.4,.02,0xe8d8b4,0,.018,-1,g);scheibeW(7,.02,0xf4e8cc,2,.022,-3,g);
  /* bunte heiße Quellen mit Sinterrändern */
  [[-6,-3.6,2.5],[5.6,-.8,2],[1,-7.6,1.8]].forEach((p,i)=>{[[1.3,0xe8842c],[1.12,0xf4c840],[.92,0x52c8a8],[.62,0x1f8cc0],[.3,0x15508c]].forEach((r,j)=>scheibeW(p[2]*r[0],.05,r[1],p[0],.07+j*.016,p[1],g));for(let j=0;j<14;j++){const a=j*.449;inst('fels',c.x0+p[0]+Math.cos(a)*p[2]*1.35,.18,c.z0+p[1]+Math.sin(a)*p[2]*1.35,.45,.28,.4,j%2?0xf4e4c4:0xe0c498,a)}c.K(p[0],p[1],p[2]*1.4);DAMPF.push([c.x0+p[0],.5,c.z0+p[1],.8])});
  /* Geysire: Sinterkegel mit Wasserfontäne */
  [[0,-1.8,1.2,6.4,0],[-4.4,-8,.9,4.4,2.6],[7.4,-6,1,5,4.4]].forEach((p,i)=>{[[1.6,.35],[1.15,.35],[.75,.35]].forEach((s,j)=>cyl(s[0]*p[2],s[1],j%2?0xe8cca0:0xf4e4c4,p[0],.18+j*.32,p[1],g,true));scheibeW(.38*p[2],.1,0x15508c,p[0],1.02,p[1],g);c.K(p[0],p[1],1.7*p[2]);GEYSIRE.push({x:c.x0+p[0],z:c.z0+p[1],h:p[3],ph:p[4],r:p[2]})});
  [[-9,2,.8],[9.2,7.2,1],[-9.6,-7,1.2]].forEach(p=>{felsK(p[0],p[1],p[2],g,0xc8a880);c.K(p[0],p[1],p[2]*1.05)});
  tun(-4,3.6,2.7,0,'schaut',g,'gast');c.K(-4,3.6,.55);winker(4,4.2,-.3,3,g);c.K(4,4.2,.5);bank(g,-7.6,5,.5);c.S(-7.6,5,2.4,.9,.5)},{boden:0xe8d8b4,zu:[11.2,2.4],ende:4.6,platz:0})}
function ortMeteorit(){O('Meteoritenkrater',(c,g)=>{
  scheibeW(11,.02,0xc09a70,0,.016,-1.4,g);scheibeW(7.4,.02,0x9a745a,0,.022,-2.4,g);scheibeW(4,.02,0x6c5048,0,.026,-2.8,g);
  /* Ringwall mit Eingang im Süden */
  for(let i=0;i<30;i++){const a=i/30*6.283,d=Math.atan2(Math.sin(a),Math.cos(a));if(Math.abs(d)<.46)continue;const x=Math.cos(a)*9.4,z=Math.sin(a)*7.8-2,h=z<-3?1.5:1;felsK(x,z,h+(i%3)*.22,g,[0xa87c5c,0x8e6450,0xbc9470][i%3]);c.K(x,z,h+.15)}
  /* Meteorit mit glimmenden Rissen */
  const m=teilG(gK('dode',()=>new THREE.DodecahedronGeometry(1,0)),0x3a3440,0,1.35,-3,2.1,1.7,1.9,g,true);m.rotation.set(.4,.7,.2);[[-1,2.2,-1.5,.5],[.8,2.6,-2,.4],[1.5,1.4,-1.7,.6],[-1.6,1,-1.9,.4],[.1,1.5,-1.15,.5]].forEach((p,i)=>{const q=lbox(p[3],.09,.09,i%2?LAVA2:LAVA,p[0],p[1],p[2],g);q.rotation.z=i*.8});[[-.7,2.7,-2.6,.5],[1,.8,-1.6,.35]].forEach(p=>sph(p[3],0x6a6478,p[0],p[1],p[2],g));c.K(0,-3,2.3);DAMPF.push([c.x0+.4,3,c.z0-3,.7]);
  [[3.6,-.6,.4],[-3.4,-5,.5],[4.4,-5.4,.3]].forEach(p=>{felsK(p[0],p[1],p[2],g,0x3a3440);c.K(p[0],p[1],p[2])});
  tun(-3.6,-.4,2.4,3,'pinselt',g);c.K(-3.6,-.4,.7);tun(3.8,-3.4,-1.5,1,'schaut',g);c.K(3.8,-3.4,.55);
  /* Messgerät mit drehender Schüssel */
  tisch(g,5.4,6.8,2,1.2,METALL);box(.9,.6,.5,DUNKEL,5.2,1.38,6.8,g);lbox(.6,.34,.06,0x60f0a0,5.2,1.42,7.08,g);c.S(5.4,6.8,2.1,1.3);cyl(.08,1.4,METALL,7.8,.7,5.6,g);const sch=grp(7.8,1.5,5.6,g);const s=halbkugel(.6,.28,WEISSW,0,0,0,sch);s.rotation.x=-2.1;rohr(sch,[0,0,0],[0,.35,.55],.03,DUNKEL);vm(sch);leben(sch,t=>{sch.rotation.y=t*.6},0);c.K(7.8,5.6,.5);
  steh(-6.6,5.4,2.6,4,'gast',g);c.K(-6.6,5.4,.5)},{boden:0xc09a70,zu:[11.4,-2],ende:4.6,platz:0})}
ORTBAU.push(ortTrex,ortDreihorn,ortNest,ortPanzerhain,ortEntenschnabel,ortDickkopf,ortFedern,ortKlippe,ortSegelruecken,ortVulkan,ortGeysir,ortMeteorit);
/* ==================== Orte: Eiszeit und Steinzeit (grüne Grassteppe) ==================== */
function steppe(c,rx,rz,z0,n){for(let i=0;i<n;i++){const q=i*2.39,r=Math.sqrt((i+.5)/n),x=c.x0+Math.cos(q)*rx*r,z=c.z0+z0+Math.sin(q)*rz*r;if(i%9===4)blume(x,z,[0xffffff,0xb080e0,0xffd840][i%3]);else gras(x,z,.8+(i%3)*.3,[0xb8b84c,0x9cbc48,0xc8bc5c][i%3])}}
function ortMammut(){O('Mammutsteppe',(c,g)=>{
  scheibeW(13.4,.02,0xb8c860,0,.016,-1.4,g);gehege(c,0,-1.4,13.4,10.2,Math.PI/2,{art:'stamm',w:.06,ph:4.4,n:17});
  const a=mammut(g,-5.6,-4.8,-.4,1.2);beseelt(a,{nick:.1,v:.6,dreh:.18,sw:.3});tierK(c,-5.6,-4.8,-.4,-2.2,2.8,1.7,4);
  const b=mammut(g,5.8,-4,-2.6,1);beseelt(b,{grasen:.16,v:.4,sw:.3});tierK(c,5.8,-4,-2.6,-2,2.4,1.45,4);
  streifen(c,mammut(g,0,0,0,.42,true),0,1.6,3.8,1.8,.22,1);
  [[-11,.6,.9],[10.8,1.4,1.1],[1,-9.8,1.3]].forEach(p=>{felsK(p[0],p[1],p[2],g);c.K(p[0],p[1],p[2]*1.05)});steppe(c,12,9,-1.4,90);
  tun(-7,11.4,2.9,0,'schaut',g,'gast');c.K(-7,11.4,.55);steh(-8.4,11.6,2.7,3,'gast',g,0,.85);c.K(-8.4,11.6,.45);bank(g,7.6,11.6,-.3);c.S(7.6,11.6,2.4,.9,-.3)},{ende:9.8,platz:0})}
function ortNashorn(){O('Wollnashorn-Wiese',(c,g)=>{
  scheibeW(11,.02,0xb0c458,0,.016,-1.4,g);gehege(c,0,-1.4,11,8.6,Math.PI/2,{art:'holz',w:.08,ph:5.6,n:12});
  const a=wollnashorn(g,-4,-4,-.4,1.15);beseelt(a,{grasen:.34,v:.4,sw:.35});tierK(c,-4,-4,-.4,-2,2.4,1.4,4);
  streifen(c,wollnashorn(g,0,0,0,.45),.4,.8,2.8,1.6,.24,0);
  const p=wildpferd(g,5,-4.6,-2.4,1);beseelt(p,{grasen:.85,v:.5,sw:.4});tierK(c,5,-4.6,-2.4,-1.2,1.4,.8,3);
  const h=hirsch(g,5.8,.2,2.6,1.15);beseelt(h,{nick:.2,dreh:.5});tierK(c,5.8,.2,2.6,-1,1.2,.75,3);
  [[-9,.2,.8],[0,-8.4,1.1]].forEach(q=>{felsK(q[0],q[1],q[2],g);c.K(q[0],q[1],q[2]*1.05)});steppe(c,10,7.4,-1.4,70);
  winker(5.4,9.6,-.3,5,g);c.K(5.4,9.6,.5)},{ende:8,platz:0})}
function ortSaebelzahn(){O('Säbelzahn-Felsen',(c,g)=>{
  scheibeW(11,.02,0xbcc462,0,.016,-1.4,g);gehege(c,0,-1.4,11,8.4,Math.PI/2,{art:'stein',w:.09,ph:2.8});
  /* Felsenkanzel mit ruhender Katze */
  [[-3.6,-5.4,2.3],[-6.4,-4,1.6],[-1,-6.6,1.5],[-5,-7.2,1.8]].forEach((p,i)=>{felsK(p[0],p[1],p[2],g,[0xa89c8c,0x948878,0xbcb09c][i%3])});cyl(2.6,.6,0xbcb09c,-3.4,2.5,-4.8,g,true);cyl(2,1.4,0x948878,-3.6,1.7,-5,g);c.K(-3.6,-5.2,2.8);c.K(-6.4,-4,1.6);c.K(-1,-6.6,1.5);
  const l=saebelzahn(g,-3.4,2.8,-4.6,-.65,1.15,true);beseelt(l,{nick:.1,v:.5,dreh:.5,sw:.5});
  const s=saebelzahn(g,4,0,-3.6,-2.35,1.2);beseelt(s,{nick:.14,dreh:.4,sw:.45});tierK(c,4,-3.6,-2.35,-1.2,1.5,.8,3);
  streifen(c,saebelzahn(g,0,0,0,.48),.6,1.2,3,1.5,.34,2);
  [[7.8,-5,1.4],[-8.8,1,.8]].forEach(p=>{felsK(p[0],p[1],p[2],g);c.K(p[0],p[1],p[2]*1.05)});steppe(c,10,7.4,-1.4,50);
  tun(-5,9.4,3.4,1,'schaut',g,'forscher');c.K(-5,9.4,.55)},{ende:8,platz:0})}
/* Höhle zum Durchgehen: Süd-Nord-Gang, Felswände an den Seiten, Felsdecke wird ausgeblendet, wenn man darunter steht */
function hoehle(c,farben){const g=c.g,za=-7.5,zb=5.5,bh=3.7,W=[];
  box(bh*2,.05,zb-za,0x8a7058,0,.05,(za+zb)/2,g).receiveShadow=true;
  [-1,1].forEach(s=>{const w=grp(0,0,0,g);W.push(w);c.V.push([w,{f:.25}]);
    box(.7,3.2,zb-za,farben[0],s*(bh+.35),1.6,(za+zb)/2,w,true);
    for(let i=0;i<8;i++){const z=za+.6+i*(zb-za-1.2)/7,r=1.45+((i*5+(s>0?2:0))%3)*.35;const m=felsK(s*(bh+1.75),z,r,w,farben[(i+(s>0?1:0))%3]);m.position.y=r*.75;m.scale.set(r*1.05,r*1.25,r);
      /* jeder Felsen hat sein eigenes Hindernis in voller Größe */c.K(s*(bh+1.75),z,r*1.05)}
    for(let i=0;i<3;i++){const z=za+(zb-za)*(i+.5)/3;c.S(s*(bh+1.1),z,2.2,(zb-za)/3+.1)}});
  [za+1.4,(za+zb)/2,zb-1.2].forEach((z,k)=>{const d=grp(0,0,0,g);c.V.push([d,{weg:1}]);for(let i=0;i<=8;i++){const a=Math.PI*(i/8),m=felsK(Math.cos(a)*(bh+1.2),z+((i%3)-1)*.35,1.35,d,farben[(i+k)%3]);m.position.y=2.9+Math.sin(a)*2.2;m.scale.set(1.5,1.05,2.35);
        /* unterste Deckensteine ragen seitlich vor: auch dort nicht hineinlaufen */if(i===0||i===8)c.K(Math.cos(a)*(bh+1.9),m.position.z,1.35)}
    for(let i=0;i<5;i++)cone(.2,.8+(i%2)*.4,farben[2],-2.6+i*1.3,4.2+Math.sin((i+.5)/5*3.14)*.4,z+(i%2)*.8,d).rotation.x=Math.PI;
    /* Grasbüschel auf der Decke (verschwinden mit ihr) */
    for(let i=0;i<4;i++){const x=-2.7+i*1.8+(k%2)*.4;cone(.16,.55,0x7cb844,x,6.1-Math.abs(x)*.28,z+((i%3)-1)*.6,d)}});
  return {li:W[0],re:W[1]}}
/* Fackel an der Höhlenwand; par = die Wandgruppe, damit sie mit ihr durchsichtig wird */
function fackel(par,x,y,z){rohr(par,[x,y-.7,z],[x+(x<0?.3:-.3),y,z],.08,HOLZ3);const f=grp(x+(x<0?.34:-.34),y+.22,z,par);licht(.2,LAVA,0,0,0,f);licht(.12,LAVA2,0,.16,0,f);f.userData.keep=1;vm(f);leben(f,t=>{f.scale.set(1+Math.sin(t*11+z)*.12,1+Math.sin(t*14+z)*.22,1)},0)}
function ortBaerenhoehle(){O('Bärenhöhle',(c,g)=>{
  scheibeW(11.6,.02,0xa8bc58,0,.016,-1,g);const H=hoehle(c,[0x8a8078,0x766c64,0x9c928a]);
  /* schlafender Höhlenbär im Gang an der Seite */
  const a=baer(g,-2.2,-3.6,1.75,.85,true);beseelt(a,{nick:.03,v:1.6,dreh:.02,sw:0});tierK(c,-2.2,-3.6,1.75,-1.2,1.3,.9,3);
  for(let i=0;i<14;i++)rohr(g,[-3.4+(i%3)*.3,.1,-5.8+i*.33],[-2.4+(i%4)*.2,.14,-5.6+i*.33],.025,0xd8c060);
  /* wacher Bär mit Jungtier draußen */
  const b=baer(g,-10.6,5.6,.7,1);beseelt(b,{nick:.16,dreh:.5});tierK(c,-10.6,5.6,.7,-1.3,1.7,1.05,3);streifen(c,baer(g,0,0,0,.42),10.6,6.2,1.2,1.1,.4,1);
  fackel(H.re,3.55,2,-1.4);fackel(H.re,3.55,2,2.8);fackel(H.li,-3.55,2,2);
  [[-11.2,-3.6,1.4],[11.2,-2,1.5],[9.6,-9,1.1]].forEach(p=>{felsK(p[0],p[1],p[2],g,0x8a8078);c.K(p[0],p[1],p[2]*1.05)});steppe(c,11,10,-1,40);
  tun(5,9.4,-2.9,0,'schaut',g,'forscher');c.K(5,9.4,.55)},{ende:6.5,platz:0})}
/* Höhlenmalerei auf Stein: Tiere in Ocker, Rot und Kohle, Handabdrücke */
function malerei(k){const cv=document.createElement('canvas');cv.width=512;cv.height=256;const t=cv.getContext('2d');t.fillStyle=['#d8bc8c','#cfae7c','#dcc496'][k%3];t.fillRect(0,0,512,256);
  let s=k*97+7;const z=()=>{s=(s*16807)%2147483647;return s/2147483647};for(let i=0;i<240;i++){t.fillStyle=i%2?'rgba(120,90,55,.12)':'rgba(255,240,210,.14)';t.beginPath();t.arc(z()*512,z()*256,2+z()*14,0,6.3);t.fill()}
  const tier=(x,y,g,art,f)=>{t.save();t.translate(x,y);t.scale(g,g);t.fillStyle=f;t.strokeStyle=f;t.lineWidth=6;t.lineCap='round';t.beginPath();
    if(art==='mammut'){t.ellipse(0,0,52,36,0,0,6.3);t.fill();t.beginPath();t.arc(44,-18,26,0,6.3);t.fill();t.lineWidth=11;t.beginPath();t.moveTo(62,-12);t.quadraticCurveTo(84,12,72,42);t.stroke();t.strokeStyle='#f4ead0';t.lineWidth=6;t.beginPath();t.moveTo(58,2);t.quadraticCurveTo(88,44,106,10);t.stroke();t.strokeStyle=f;t.lineWidth=14;[-34,-12,14,32].forEach(q=>{t.beginPath();t.moveTo(q,18);t.lineTo(q,52);t.stroke()})}
    else{t.ellipse(0,0,art==='bison'?48:42,art==='bison'?28:20,0,0,6.3);t.fill();if(art==='bison'){t.beginPath();t.arc(20,-16,28,0,6.3);t.fill()}t.lineWidth=art==='bison'?20:15;t.beginPath();t.moveTo(28,-6);t.lineTo(52,art==='bison'?-6:-34);t.stroke();t.beginPath();t.ellipse(60,art==='bison'?-2:-38,18,11,.4,0,6.3);t.fill();t.lineWidth=6;[-30,-14,16,30].forEach((q,i)=>{t.beginPath();t.moveTo(q,10);t.lineTo(q+(i%2?10:-8),48);t.stroke()});t.beginPath();t.moveTo(-40,-6);t.quadraticCurveTo(-66,0,-62,24);t.stroke();
      if(art==='hirsch'){t.lineWidth=4;[[54,-46,38,-80],[48,-62,30,-64],[62,-46,74,-82],[69,-65,86,-70]].forEach(q=>{t.beginPath();t.moveTo(q[0],q[1]);t.lineTo(q[2],q[3]);t.stroke()})}else if(art==='pferd'){t.lineWidth=5;for(let i=0;i<6;i++){t.beginPath();t.moveTo(26+i*5,-12-i*5);t.lineTo(18+i*5,-24-i*5);t.stroke()}}else{t.beginPath();t.moveTo(66,-12);t.quadraticCurveTo(80,-34,60,-34);t.stroke()}}t.restore()};
  const hand=(x,y,f)=>{t.fillStyle=f;t.beginPath();t.ellipse(x,y,13,17,0,0,6.3);t.fill();t.strokeStyle=f;t.lineWidth=7;t.lineCap='round';[[-.9,22],[-.4,28],[0,31],[.4,28],[1.3,20]].forEach(q=>{t.beginPath();t.moveTo(x+Math.sin(q[0])*10,y-Math.cos(q[0])*12);t.lineTo(x+Math.sin(q[0])*(16+q[1]),y-Math.cos(q[0])*(16+q[1]));t.stroke()})};
  const A=[[['mammut',150,140,1.25,'#8a3418'],['pferd',380,100,.85,'#3a2a22'],['hand',420,200,0,'#a84420']],[['bison',160,120,1.2,'#5a2c18'],['hirsch',370,150,1.05,'#a86418'],['hand',60,200,0,'#a84420'],['hand',110,215,0,'#8a3418']],[['pferd',130,90,.95,'#a86418'],['pferd',250,160,.8,'#5a2c18'],['mammut',390,130,.85,'#3a2a22'],['hand',60,190,0,'#a84420']],[['hirsch',130,160,.95,'#8a3418'],['bison',360,140,1.05,'#3a2a22'],['hand',250,70,0,'#a86418']]][k%4];
  A.forEach(a=>a[0]==='hand'?hand(a[1],a[2],a[4]):tier(a[1],a[2],a[3],a[0],a[4]));t.fillStyle='#a84420';for(let i=0;i<14;i++){t.beginPath();t.arc(200+i*17,232-Math.sin(i*.5)*8,4,0,6.3);t.fill()}
  return new THREE.MeshLambertMaterial({map:new THREE.CanvasTexture(cv)})}
function bild(par,x,y,z,ry,w,h,k){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),malerei(k));m.position.set(x,y,z);m.rotation.y=ry;par.add(m);return m}
function ortBilderhoehle(){O('Bilderhöhle',(c,g)=>{
  scheibeW(11,.02,0xb4c05c,0,.016,-1,g);const H=hoehle(c,[0xb09470,0x9a7e5c,0xc4a884]);
  /* Wandmalereien innen (an beiden Seitenwänden, mit der Wand zusammen ausgeblendet) */
  const li=H.li,re=H.re;[[li,-1,-3.4,0],[li,-1,1.9,1],[re,1,-2.6,2],[re,1,2.7,3]].forEach(q=>{const t=grp(q[1]*3,0,q[2],q[0]);t.rotation.y=-q[1]*(Math.PI/2-.5);box(4.1,2.7,.3,0xc4a884,0,1.65,-.18,t,true);bild(t,0,1.7,0,0,3.9,2.3,q[3])});
  fackel(li,-3.6,2.6,-.7);fackel(re,3.6,2.6,.1);fackel(li,-3.6,2.6,4.6);
  /* große bemalte Felswand draußen neben dem Eingang (mit Hindernissen in voller Breite) */
  const w=grp(-11.2,0,4.6,g),wr_=.5;w.rotation.y=wr_;c.V.push([w,{f:.3}]);box(5,3.6,.9,0xb09470,0,1.8,-.55,w,true);[[-2.6,1.1],[2.6,1.3],[-1.4,3.5],[1.2,3.7],[0,3.8]].forEach((p,i)=>{const m=felsK(p[0],-.8,.85+(i%2)*.2,w,i%2?0x9a7e5c:0xc4a884);m.position.y=p[1]});bild(w,0,1.85,-.08,0,4.6,2.7,2);c.S(-11.5,4.1,5.4,1.7,wr_);
  [-2.7,2.7].forEach(u=>c.K(-11.2+Math.cos(wr_)*u-Math.sin(wr_)*.8,4.6-Math.sin(wr_)*u-Math.cos(wr_)*.8,1.2));
  tun(-9.2,9,3.7,3,'pinselt',g);c.K(-9.2,9,.7);tun(6.6,8.2,-2.9,2,'schaut',g,'gast');c.K(6.6,8.2,.55);
  [[10.8,0,1.3],[-11,-4.6,1.5],[9.8,-8,1]].forEach(p=>{felsK(p[0],p[1],p[2],g,0xb09470);c.K(p[0],p[1],p[2]*1.05)});steppe(c,10,9,-1,36)},{ende:6.5,platz:0})}
/* Fellzelt der Steinzeit: Stangen, Häute, Eingang vorn */
function fellzelt(c,x,z,r,h,rot){const g=grp(x,0,z,c.g);g.rotation.y=rot||0;const geo=gK('fz',()=>new THREE.ConeGeometry(1,1,9));teilG(geo,0xb08454,0,h/2,0,r,h,r,g,true);for(let i=0;i<9;i++){const a=i*.698+.35;rohr(g,[Math.sin(a)*r*1.02,0,Math.cos(a)*r*1.02],[-Math.sin(a)*.28,h*1.22,-Math.cos(a)*.28],.075,HOLZ2);const y=h*(.22+(i%3)*.16),q=r*(1-y/h)+.03;sph(.34,i%2?0x8a6038:0xc89c6c,Math.sin(a)*q,y,Math.cos(a)*q,g,1,1.2,.35).rotation.y=a}
  const e=giebel(r*.8,h*.54,.1,0x2c1c10,0,0,r*.9,g);e.rotation.x=-Math.atan2(r,h)*.9;for(let i=0;i<10;i++){const a=i*.628;felsK(Math.sin(a)*r*1.1,Math.cos(a)*r*1.1,.24,g,STEIN)}c.K(x,z,r*1.12)}
function ortSteinzeit(){O('Steinzeitlager',(c,g)=>{
  scheibeW(10,.02,0xc8ac74,0,.016,-1.4,g);
  fellzelt(c,-5,-5.4,2.7,3.8,.4);fellzelt(c,3.8,-6.4,2.3,3.2,-.3);fellzelt(c,7.6,-1.6,1.9,2.7,-1.1);
  /* Lagerfeuer */
  for(let i=0;i<10;i++){const a=i*.628;felsK(Math.cos(a)*1.15,-1.6+Math.sin(a)*1.15,.3,g,STEIN2)}[0,1,2,3].forEach(i=>rohr(g,[Math.cos(i*1.57)*.9,.15,-1.6+Math.sin(i*1.57)*.9],[0,.7,-1.6],.12,HOLZ3));
  const f=grp(0,.3,-1.6,g);[[0,.55,0,.5,1.3,LAVA],[.25,.4,.15,.3,.85,LAVA2],[-.22,.35,-.1,.28,.75,0xff8a1c]].forEach(p=>{const m=cone(p[3],p[4],p[5],p[0],p[1],p[2],f);m.material=LM;m.geometry=lgeo('sph',p[5]);m.scale.set(p[3]*.8,p[4]*.55,p[3]*.8)});vm(f);leben(f,t=>f.scale.set(1+Math.sin(t*9)*.12,1+Math.sin(t*13)*.2+Math.sin(t*5.3)*.1,1+Math.cos(t*11)*.12),0);DAMPF.push([c.x0,1.8,c.z0-1.6,.5]);c.K(0,-1.6,1.4);
  tun(-2.2,-1,1.8,0,'sitzt',g,'stein');c.K(-2.2,-1,.65);tun(2.2,-2.2,-1.4,1,'sitzt',g,'stein');c.K(2.2,-2.2,.65);tun(-5.6,.8,.6,2,'haemmert',g,'stein');c.K(-5.6,.8,.55);felsK(-5.1,1.6,.5,g,0x4a4650);c.K(-5.1,1.6,.55);[[-4.4,2],[-4.9,2.5],[-4,1.5]].forEach(p=>cone(.12,.25,0x4a4650,p[0],.12,p[1],g));
  winker(3.4,2.8,-.3,3,g,'stein');c.K(3.4,2.8,.5);tun(6.2,2,-1,5,'pinselt',g,'stein');c.K(6.2,2,.7);
  /* gespanntes Fell und Gestell mit Kräutern */
  const r=grp(8,0,3.8,g);r.rotation.y=-.7;[-1.1,1.1].forEach(x=>cyl(.09,2.4,HOLZ2,x,1.2,0,r,true));[.5,2.2].forEach(y=>rohr(r,[-1.2,y,0],[1.2,y,0],.07,HOLZ2));box(1.8,1.35,.08,0xc89c6c,0,1.35,0,r);c.S(8,3.8,2.5,.5,-.7);
  const q=grp(-7.8,0,-1.4,g);q.rotation.y=1.2;[-1,1].forEach(x=>cyl(.08,2.2,HOLZ2,x,1.1,0,q,true));rohr(q,[-1.1,2.1,0],[1.1,2.1,0],.07,HOLZ2);for(let i=0;i<6;i++)cone(.16,.55,i%2?0x5a8a34:0x8a9a3c,-.8+i*.32,1.75,0,q).rotation.x=Math.PI;c.S(-7.8,-1.4,2.3,.5,1.2);
  /* Körbe mit Beeren und Nüssen */
  [[-2.4,2.4,0x6a2a8a],[-1.5,2.9,ROTW],[1.2,-4.8,0x9a6a34]].forEach(p=>{cyl(.42,.42,0xb8843c,p[0],.21,p[1],g,true);liegend(ring(.42,.06,0x8a5c24,p[0],.43,p[1],g,0,12));for(let i=0;i<6;i++)sph(.12,p[2],p[0]+Math.cos(i)*.22,.46,p[1]+Math.sin(i*1.9)*.22,g);c.K(p[0],p[1],.45)});
  steppe(c,10.4,9,-1.4,30)},{ende:4.6,platz:0})}
ORTBAU.push(ortMammut,ortNashorn,ortSaebelzahn,ortBaerenhoehle,ortBilderhoehle,ortSteinzeit);
/* ==================== Landschaft (instanziert) ==================== */
/* Belegungsraster: Wege, Fluss, Orte, Brücken, Eingang und Festplatz sind besetzt */
const SG=new Uint8Array(181*200);
function sgMark(x,z,r){for(let j=Math.max(0,Math.floor((z-r+238)/2));j<=Math.min(199,Math.ceil((z+r+238)/2));j++)for(let i=Math.max(0,Math.floor((x-r+180)/2));i<=Math.min(180,Math.ceil((x+r+180)/2));i++){const cx=i*2-180,cz=j*2-238;if((cx-x)*(cx-x)+(cz-z)*(cz-z)<=r*r)SG[j*181+i]=1}}
function frei(x,z,r){r=r||0;const P=[[0,0],[r,0],[-r,0],[0,r],[0,-r],[r*.7,r*.7],[-r*.7,r*.7],[r*.7,-r*.7],[-r*.7,-r*.7]];return P.every((q,k)=>{if(k&&!r)return true;const i=Math.round((x+q[0]+180)/2),j=Math.round((z+q[1]+238)/2);return i>=0&&i<181&&j>=0&&j<200&&!SG[j*181+i]})}
function sgBauen(){WEGE.forEach(w=>{for(let k=0;k<w.length-1;k++){const a=w[k],b=w[k+1],n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/1.5));for(let i=0;i<=n;i++)sgMark(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n,3.3)}});
  BACH.forEach(p=>sgMark(p[0],p[1],BACHB/2+2.2));BACHBR.forEach(m=>sgMark(m.x,m.z,10));EXTRAZONEN.forEach(e=>sgMark(e.x,e.z,e.R-.3));sgMark(0,141,13);sgMark(0,TORZ,9);sgMark(0,FEST.z,23);for(let x=-24;x<=24;x+=3)sgMark(x,FEST.z-10,7);
  PLAETZE.forEach(p=>sgMark(p[0],p[1],p[2]+1));HPLAETZE.forEach(q=>sgMark(wegX(q[0]),q[0],q[1]+2))}
/* Steht eine Baumkrone (Höhe h, Radius r) südlich eines Weges so, dass sie die Figur vor der Kamera verdeckt? */
let _wp=null;
function verdecktWeg(x,z,h,r){if(!_wp){_wp={};WEGE.forEach(w=>{for(let k=0;k<w.length-1;k++){const a=w[k],b=w[k+1],n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])));for(let i=0;i<n;i++){const px=a[0]+(b[0]-a[0])*i/n,pz=a[1]+(b[1]-a[1])*i/n;(_wp[Math.round(px)]=_wp[Math.round(px)]||[]).push(pz)}}})}
  for(let q=Math.round(x-r-1);q<=Math.round(x+r+1);q++){const L=_wp[q];if(L&&L.some(pz=>{const s=z-pz;if(s<.6||s>10)return false;const y=1.8+.55*s;return y<h*1.2&&y>h*.38}))return true}return false}
function zuf(fn,anz,r,x0,x1,z0,z1){let k=0,t=0;x0=x0==null?-162:x0;x1=x1==null?162:x1;z0=z0==null?TORZ+4:z0;z1=z1==null?157:z1;while(k<anz&&t++<anz*30){const x=x0+nr()*(x1-x0),z=z0+nr()*(z1-z0);if(!frei(x,z,r))continue;if(fn(x,z,k)!==false)k++}}
/* Gebiete der Zeitreise: heute (Forscherlager), meer (Urmeer), land (Landgang), jura (Trias und Jura), kreide, eis (Steppe der Eiszeit) */
const gebiet=(x,z)=>z>84?'heute':z>26?(x<18?'meer':'land'):z>-55?'jura':z>-138?'kreide':'eis';
const BLUETEN=[0xffffff,0xffd840,0xf47ab0,0xb070e0,0xff8a4a,0xe8484a];
/* ---------- Bodenflächen: unregelmäßig, flach, unter allen Wegen ---------- */
let _bk=0;
function bodenFleck(x,z,r,f){const n=13,V=[x,0,z],N=[0,1,0],I=[],y=.0018+(_bk++%8)*.0011;for(let i=0;i<n;i++){const a=i*6.283/n,q=r*(.68+nr()*.5);V.push(x+Math.cos(a)*q,0,z+Math.sin(a)*q*.86);N.push(0,1,0)}for(let i=0;i<n;i++)I.push(0,1+(i+1)%n,1+i);for(let i=1;i<V.length;i+=3)V[i]=y;
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(V),3));g.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(N),3));g.setIndex(I);const m=new THREE.Mesh(g,mat(f));m.receiveShadow=true;scene.add(m)}
/* Fußspur eines Sauriers: Reihe dreizehiger Abdrücke */
function fussspur(x,z,a,n,f){const cs=Math.cos(a),sn=Math.sin(a);for(let i=0;i<n;i++){const s=i%2?.5:-.5,px=x+cs*i*1.3-sn*s,pz=z+sn*i*1.3+cs*s;if(!frei(px,pz,0))continue;inst('kies',px,.02,pz,.26,.05,.22,f,-a,0,0,'n');[-.7,0,.7].forEach(w=>inst('kies',px+Math.cos(a+w)*.42,.02,pz+Math.sin(a+w)*.42,.26,.045,.09,f,-a-w,0,0,'n'))}}
/* halb vergrabenes Fossil: Rippenbogen oder eingerolltes Gehäuse (flach, man läuft darüber) */
function bodenFossil(x,z,a,art){const cs=Math.cos(a),sn=Math.sin(a);if(art%2){for(let i=0;i<14;i++){const u=i/14,w=a+u*9,R=.15+u*1.05;inst('kies',x+Math.cos(w)*R,.05,z+Math.sin(w)*R,.12+u*.24,.09,.12+u*.24,i%2?0xeadcb4:0xc8b084,i,0,0,'n')}}
  else for(let i=0;i<6;i++){const px=x+cs*(i-2.5)*.55,pz=z+sn*(i-2.5)*.55;inst('kies',px,.07,pz,.2,.14,.2,0xeadcb4,i,0,0,'n');[-1,1].forEach(s=>inst('box',px-sn*s*.55,.04,pz+cs*s*.55,.09,.07,.9-Math.abs(i-2.5)*.1,0xe4d4a8,-a,0,0,'n'))}}
/* einzelne weiche Pflanzen eines Gebiets (ohne Hindernis) */
function unterwuchs(x,z,ep){const q=nr();
  if(ep==='eis'){if(q<.72)gras(x,z,1.3+nr()*1.1,[0xc4bc50,0xaebc44,0xd4c260][Math.floor(nr()*3)]);else if(q<.9){const f=[0xb070e0,0xffd840,0xffffff][Math.floor(nr()*3)];for(let i=0;i<3;i++)blume(x+Math.cos(i*2.1)*.5,z+Math.sin(i*2.1)*.5,f)}else stein(x,z,.25+nr()*.25,null,false)}
  else if(ep==='meer'){if(q<.35)gras(x,z,1+nr()*.6,0xc8c870);else if(q<.6){for(let i=0;i<4;i++)inst('kies',x+(nr()-.5)*1.6,.07,z+(nr()-.5)*1.6,.16+nr()*.14,.08,.13+nr()*.1,[0xfff0e0,0xf4b8a8,0xe8d0f0,0xf8d890][i],nr()*6,0,0,'n')}else if(q<.82){const f=[0xe8607a,0xf09030,0xb060d0,0x40b8b0][Math.floor(nr()*4)];for(let i=0;i<4;i++){const a=i*1.6;inst('kegel',x+Math.cos(a)*.22,.36,z+Math.sin(a)*.22,.13,.72,.13,f,a,Math.sin(a)*.5,-Math.cos(a)*.5)}}else stein(x,z,.3+nr()*.3,0xd8c0a0,false)}
  else if(ep==='land'){if(q<.5)halme(x,z,1.1+nr()*.8,3);else farn(x,z,.7+nr()*.6,[0x2f7a30,0x3c8a32,0x286a30][Math.floor(nr()*3)])}
  else if(ep==='kreide'){if(q<.55)farn(x,z,.6+nr()*.7);else if(q<.8)gras(x,z,.9+nr());else{const f=BLUETEN[Math.floor(nr()*6)];for(let i=0;i<3;i++)blume(x+Math.cos(i*2.1)*.55,z+Math.sin(i*2.1)*.55,f)}}
  else if(ep==='jura'){if(q<.78)farn(x,z,.7+nr()*.8);else gras(x,z,.9+nr())}
  else{if(q<.3)farn(x,z,.6+nr()*.6);else if(q<.65)gras(x,z,.9+nr());else{const f=BLUETEN[Math.floor(nr()*6)];for(let i=0;i<3;i++)blume(x+Math.cos(i*2.1)*.55,z+Math.sin(i*2.1)*.55,f)}}}
/* Baum eines Gebiets; false, wenn er die Figur auf einem Weg verdecken würde oder kein Platz ist */
function gebietsBaum(x,z,ep,k){if(!frei(x,z,1.1))return false;const q=k%5;
  if(ep==='eis'){if(q<3){const h=3.4+nr()*2;if(verdecktWeg(x,z,h,1.4))return false;birke(x,z,h)}else{const h=3.6+nr()*2.6;if(verdecktWeg(x,z,h,1.5))return false;nadelbaum(x,z,h)}}
  else if(ep==='land'){if(q<3){const h=4+nr()*3;if(verdecktWeg(x,z,h,2))return false;sumpfbaum(x,z,h)}else{const h=2.8+nr()*1.8;if(verdecktWeg(x,z,h,1.2))return false;halme(x,z,h,5);kreis(x,z,.75)}}
  else if(ep==='jura'){if(q<3){const h=4.4+nr()*3.6;if(verdecktWeg(x,z,h,1.8))return false;nadelbaum(x,z,h)}else{const h=2.4+nr()*2.4;if(verdecktWeg(x,z,h+.8,2.8))return false;farnbaum(x,z,h)}}
  else if(ep==='kreide'){if(q<2){if(verdecktWeg(x,z,3.2,2))return false;palmfarn(x,z,.9+nr()*.55)}else if(q<4){const r=.8+nr()*.55;bluetenstrauch(x,z,r);kreis(x,z,r*.85)}else{const h=4+nr()*2.6;if(verdecktWeg(x,z,h,2.4))return false;schirmbaum(x,z,h)}}
  else if(ep==='meer'){if(q<3){stein(x,z,.75+nr()*.8,[0xcdb48c,0xb89a80,0xd8c4a8][k%3])}else{if(verdecktWeg(x,z,3,2))return false;palmfarn(x,z,.75+nr()*.35)}}
  else{if(q<2){const h=4.4+nr()*2.6;if(verdecktWeg(x,z,h,2.4))return false;schirmbaum(x,z,h)}else if(q<3){const r=.7+nr()*.5;bluetenstrauch(x,z,r);kreis(x,z,r*.85)}else if(q<4){const h=4+nr()*2.4;if(verdecktWeg(x,z,h,1.6))return false;nadelbaum(x,z,h)}else{const r=.65+nr()*.45;busch(x,z,r);kreis(x,z,r*.8)}}
  return true}
const BODENF={heute:0x7ab846,meer:0xdccc8e,land:0x5a8236,jura:0x6ea440,kreide:0x7cb244,eis:0xb8b852};
/* kleines Wasserloch (Gezeitentümpel am Urmeer, dunkles Sumpfloch beim Landgang) */
function wasserloch(x,z,ep){const g=grp(0,0,0),c={g,x0:0,z0:0,L:(a,b,c2,d)=>sperrLinie(a,b,c2,d,.2),K:(a,b,r)=>kreis(a,b,r)},meer=ep==='meer';tuempel(c,x,z,2.2+nr()*.7,1.5+nr()*.5,{grund:meer?0x38a0b0:0x2c4a30,h:.26,kahl:true,rand:meer?0xeedcaa:0x4c5a2c,stein:meer?[0xd8c0a8,0xc89c8c,0xb8b0a0]:[0x6a6a58,0x585c48,0x7a7260]});
  if(meer)for(let i=0;i<3;i++){const a=i*2.1+x;inst('kegel',x+Math.cos(a)*.9,.5,z+Math.sin(a)*.6,.18,.6,.18,[0xe8607a,0xf09030,0xb060d0][i],a,Math.sin(a)*.4,0)}else{scheibeW(.45,.04,0x5cb034,x+.5,.27,z-.2,g);for(let i=0;i<3;i++){const a=3.5+i*.9;halme(x+Math.cos(a)*3.5,z+Math.sin(a)*2.7,1.6+nr(),3)}}}
/* ---------- Haine: große dichte Gruppen zwischen den Wegen ---------- */
const HAINE=[];
function haine(){
  for(let t=0;t<9000&&HAINE.length<74;t++){const x=-152+nr()*304,z=TORZ+9+nr()*(146-TORZ);if(!frei(x,z,3.4)||HAINE.some(p=>Math.hypot(p[0]-x,p[1]-z)<(t<5000?19:13.5))||Math.abs(x)<14&&z>126)continue;HAINE.push([x,z]);const ep=gebiet(x,z),k=HAINE.length;
    bodenFleck(x,z,6.4+nr()*2.4,BODENF[ep]);if(k%2)bodenFleck(x+(nr()-.5)*8,z+(nr()-.5)*8,3.4+nr()*1.8,BODENF[ep]);
    if((ep==='meer'||ep==='land')&&k%2===0&&frei(x,z,3.6)){wasserloch(x,z,ep);sgMark(x,z,3.4)}
    /* Bäume */
    let n=0;const soll=ep==='meer'?5:ep==='heute'?5:7;for(let i=0;i<34&&n<soll;i++){const a=i*2.39+k,q=1+Math.sqrt(i/34)*7,px=x+Math.cos(a)*q,pz=z+Math.sin(a)*q;if(gebietsBaum(px,pz,ep,n+k)){sgMark(px,pz,1.9);n++}}
    /* Felsblöcke und Büsche am Boden */
    for(let i=0,m=0;i<14&&m<2;i++){const a=i*1.7+k,q=2+(i%5),px=x+Math.cos(a)*q,pz=z+Math.sin(a)*q;if(!frei(px,pz,1.1))continue;if(ep==='land'||ep==='jura'||ep==='heute'){const r=.6+nr()*.4;busch(px,pz,r);kreis(px,pz,r*.8)}else stein(px,pz,.6+nr()*.5,ep==='meer'?0xcdb48c:null);sgMark(px,pz,1.3);m++}
    /* dichter Teppich darunter */
    const dicht=ep==='eis'?17:ep==='land'?9:11;for(let i=0;i<dicht;i++){const a=i*2.39+k*.7,q=Math.sqrt((i+.5)/dicht)*7.4,px=x+Math.cos(a)*q,pz=z+Math.sin(a)*q;if(frei(px,pz,.5))unterwuchs(px,pz,ep)}
    if(ep==='eis'&&k%2){for(let i=0;i<8;i++){const px=x+(nr()-.5)*10,pz=z+(nr()-.5)*10;if(frei(px,pz,1.3)){stein(px,pz,.9+nr()*.8,[0xa8a498,0x948c80,0xb8b0a0][i%3]);sgMark(px,pz,1.6);break}}}}}
/* ---------- Wiesen beleben: Farnteppiche, Blütenfelder, erdige Stellen mit Spuren und Fossilien ---------- */
function wiesen(){
  const ort=(r,fn,anz,ab)=>{const P=[];for(let t=0;t<2600&&P.length<anz;t++){const x=-155+nr()*310,z=TORZ+7+nr()*(149-TORZ);if(!frei(x,z,r)||P.some(p=>Math.hypot(p[0]-x,p[1]-z)<ab))continue;P.push([x,z]);fn(x,z,P.length)}};
  /* erdige Stellen */
  ort(2.2,(x,z,k)=>{const ep=gebiet(x,z),f=ep==='meer'?0xe4d49c:ep==='land'?0x7c6a40:ep==='eis'?0xc4a868:0xbc9c64;bodenFleck(x,z,2.6+nr()*1.6,f);if(k%2)fussspur(x-1.8,z+(nr()-.5),(nr()-.5)*2.4,4,dk(f,.72));else if(ep!=='eis'||k%4===0)bodenFossil(x,z,nr()*6,k>>1);else for(let i=0;i<7;i++)stein(x+(nr()-.5)*3,z+(nr()-.5)*3,.2+nr()*.2,null,false);sgMark(x,z,2)},46,13);
  /* Blütenfelder: heute viele Blumen, in der Kreidezeit erste Blüten, in der Eiszeit Steppenblumen */
  ort(2,(x,z,k)=>{const ep=gebiet(x,z);if(ep==='heute'||ep==='kreide'||ep==='eis'){const f=ep==='eis'?[0xb070e0,0xffd840,0xffffff][k%3]:BLUETEN[k%6];bodenFleck(x,z,2.8,ep==='eis'?0xacb44a:0x74b240);for(let i=0;i<13;i++){const a=i*2.39,q=Math.sqrt(i/13)*2.8,px=x+Math.cos(a)*q,pz=z+Math.sin(a)*q;if(frei(px,pz,0))blume(px,pz,i%4?f:BLUETEN[(k+2)%6])}}
    else{bodenFleck(x,z,3.2,BODENF[ep]);for(let i=0;i<7;i++){const a=i*2.39,q=Math.sqrt(i/7)*3,px=x+Math.cos(a)*q,pz=z+Math.sin(a)*q;if(frei(px,pz,.4))farn(px,pz,.8+nr()*.7)}}sgMark(x,z,2.4)},48,12);
  /* einzelne Bäume und Büsche zwischen den Hainen */
  zuf((x,z,k)=>{if(!gebietsBaum(x,z,gebiet(x,z),k+Math.floor(nr()*5)))return false;sgMark(x,z,1.7)},150,1.6);
  zuf((x,z,k)=>{if(!gebietsBaum(x,z,gebiet(x,z),k+Math.floor(nr()*5)))return false;sgMark(x,z,1.7)},26,1.6,-150,150,80,152);
  /* Findlinge und Büsche auf den Wiesen */
  zuf((x,z,k)=>{const ep=gebiet(x,z);if(k%2&&(ep==='heute'||ep==='jura'||ep==='land'||ep==='kreide')){const r=.55+nr()*.45;busch(x,z,r);kreis(x,z,r*.8)}else stein(x,z,.55+nr()*.55,ep==='meer'?0xcdb48c:null);sgMark(x,z,1.3)},138,1.3);
  /* Forscherlager: Rabatten, Büsche und hohe Farne rund um den Start */
  zuf((x,z,k)=>{if(k%3===0){const r=.7+nr()*.5;bluetenstrauch(x,z,r);kreis(x,z,r*.85);sgMark(x,z,1.5)}else if(k%3===1){bodenFleck(x,z,2.2,0x6caa40);for(let i=0;i<3;i++)farn(x+Math.cos(i*2.1)*1.1,z+Math.sin(i*2.1)*1.1,1+nr()*.5)}else{const f=BLUETEN[k%6];bodenFleck(x,z,1.8,0x78b642);for(let i=0;i<7;i++){const a=i*2.39,q=Math.sqrt(i/7)*1.6;blume(x+Math.cos(a)*q,z+Math.sin(a)*q,f)}}},48,1,-60,60,60,150);
  /* gestreute Pflanzen auf den übrigen Flächen */
  zuf((x,z)=>unterwuchs(x,z,gebiet(x,z)),520,.5);
  zuf((x,z)=>gras(x,z,.7+nr()*.8,gebiet(x,z)==='eis'?0xc8bc5c:gebiet(x,z)==='meer'?0xb8c868:null),950,0);
  /* hohes Steppengras der Eiszeit, in Büscheln */
  zuf((x,z)=>{const f=[0xc4bc50,0xaebc44,0xd4c260][Math.floor(nr()*3)];gras(x,z,1.7+nr(),f);gras(x+.7,z+.4,1.3+nr()*.8,f)},170,.5,-155,155,TORZ+5,-139);
  /* Steinchen und kleine Blumen am Boden */
  zuf((x,z)=>{inst('kies',x,.08,z,.18+nr()*.22,.14,.16+nr()*.2,[0xb8b0a0,0xd0c4a8,0x9c968c][Math.floor(nr()*3)],nr()*6,0,0,'n')},260,.3)}
/* ---------- kleine besondere Gruppen ---------- */
function gTuempel(x,z){const g=grp(0,0,0),c={g,x0:0,z0:0,L:(a,b,c2,d)=>sperrLinie(a,b,c2,d,.2),K:(a,b,r)=>kreis(a,b,r)};tuempel(c,x,z,2.5+nr(),1.8+nr()*.6,{grund:0x2f8c98,h:.26,kahl:true});scheibeW(.55,.04,0x5cb034,x-.7,.27,z+.3,g);const f=frosch(g,x-.7,.3,z+.3,nr()*6,1);vm(f);const y0=.3,ph=nr()*6;leben(f,t=>{const u=(t*.24+ph)%1;f.position.y=y0+(u<.16?Math.sin(u/.16*Math.PI)*.8:0)},0);for(let i=0;i<4;i++){const a=3.4+i*.8;halme(x+Math.cos(a)*4.3,z+Math.sin(a)*3.4,1+nr(),3)}}
/* umgestürzter Stamm mit Farnen und Pilzen */
function gStamm(x,z){const a=(nr()-.5)*2.4,c=Math.cos(a),s=Math.sin(a),g=grp(0,0,0);rohr(g,[x-c*2.2,.45,z-s*2.2],[x+c*2.2,.55,z+s*2.2],.48,STAMM2);[-1,1].forEach(q=>sph(.44,0xc89c6c,x+q*c*2.22,q>0?.55:.45,z+q*s*2.22,g,.5,.9,.9));rohr(g,[x,.6,z],[x-s*1.1,1.5,z+c*1.1],.15,STAMM2);for(let i=0;i<3;i++){const px=x+c*(i-1)*1.1-s*.8,pz=z+s*(i-1)*1.1+c*.8;inst('rund',px,.22,pz,.07,.44,.07,CREME);inst('zapfen',px,.5,pz,.28,.2,.28,i%2?0xe87a30:0xd8b060)}sperrLinie(x-c*2.2,z-s*2.2,x+c*2.2,z+s*2.2,.5);farn(x+s*1.6,z-c*1.6,.9);farn(x-s*2,z+c*1.8,.7)}
function gRast(x,z,k){const g=grp(x,0,z);bank(g,0,0,0);sperrKasten(x,z,2.4,.9,0);laterneU(2.2,0,g);kreis(x+2.2,z,.35);fass(g,-2.2,.2,[0x3a7a9a,0x9a5a3a,0x5a8a4a][k%3],.7);kreis(x-2.2,z+.2,.45);busch(x-.4,z-2.2,.9);kreis(x-.4,z-2.2,.7);for(let i=0;i<6;i++)blume(x-3+i*1.2,z+2,BLUETEN[(k+i)%6])}
/* Forscherplatz: Kamera auf Stativ, Kisten, Rucksack, Fundstücke (nur noch beim Forscherlager) */
function gForscher(x,z,k){const g=grp(x,0,z);[0,2.1,4.2].forEach(a=>rohr(g,[Math.cos(a)*.5,0,Math.sin(a)*.5],[0,1.35,0],.05,DUNKEL));box(.6,.42,.4,DUNKEL,0,1.55,0,g,true);cyl(.15,.34,METALL,0,1.55,.32,g).rotation.x=Math.PI/2;kreis(x,z,.55);kisteH({g},1.9,-.4,.4,.8);kisteH({g},2.1,-.5,.1,.55,.74);sperrKasten(x+1.9,z-.4,1.2,1.1,.4);box(.6,.8,.4,BUNT[k%8],-1.6,.4,.3,g,true);box(.5,.35,.15,dk(BUNT[k%8],.8),-1.6,.3,.55,g);kreis(x-1.6,z+.3,.5);ammonit(g,.7,.35,1.2,.4,.34,1,true);stein(x-1,z-1.8,.8);gras(x+1,z+1.8,1);gras(x-2,z-.8,1)}
function gEier(x,z){const g=grp(0,0,0);scheibeW(1.3,.05,0x9a7040,x,.05,z,g);liegend(ring(1.25,.26,0x8a6034,x,.24,z,g,0,14));for(let i=0;i<5;i++)ei(g,x+Math.cos(i*1.26)*.62,.46,z+Math.sin(i*1.26)*.62,1,i%2?0xe8dcc0:0xdce8c8);kreis(x,z,1.5);for(let i=0;i<5;i++){const a=i*1.26+.5;farn(x+Math.cos(a)*2.4,z+Math.sin(a)*2.4,.75)}}
/* Findling mit eingeschlossenem Fossil */
function gFund(x,z,k){const g=grp(x,0,z);felsK(0,0,1.35,g,0xc0ac8c);const q=grp(.1,1.05,1.12,g);q.rotation.x=-.4;ammonit(q,0,0,.12,0,.62+(k%2)*.12,1,true);felsK(1.7,.5,.55,g,0xa8947a);kreis(x,z,1.5);kreis(x+1.7,z+.5,.55);for(let i=0;i<4;i++)gras(x+(nr()-.5)*5,z+1.8+nr(),.9)}
function sondergruppen(){
  const P=[],setz=(fn,anz,r,z0,z1)=>{let n=0;for(let t=0;t<1500&&n<anz;t++){const x=-150+nr()*300,z=z0+nr()*(z1-z0);if(!frei(x,z,r)||P.some(p=>Math.hypot(p[0]-x,p[1]-z)<17)||Math.abs(x)<13&&z>128)continue;P.push([x,z]);fn(x,z,n);sgMark(x,z,r+.8);n++}};
  setz(gForscher,2,2.8,88,150);setz(gRast,4,3.4,70,150);setz(gEier,5,3,-130,24);setz(gFund,8,2.8,TORZ+12,150);setz(gStamm,9,3,-130,80);setz(gTuempel,5,4,-130,60)}
/* ---------- große Blickfänge ---------- */
/* freie Stelle möglichst nah bei einem Wunschpunkt */
function suche(x,z,r,nur){for(let q=0;q<34;q+=1.5)for(let i=0;i<Math.max(1,Math.round(q*1.6));i++){const a=i*6.283/Math.max(1,Math.round(q*1.6))+q,px=x+Math.cos(a)*q,pz=z+Math.sin(a)*q;if(Math.abs(px)>156||pz<TORZ+8||pz>152)continue;if(frei(px,pz,r)&&!colliders.some(c=>Math.hypot(c.x-px,c.z-pz)<c.r+r*.6)&&(!nur||nur(px,pz)))return[px,pz]}return null}
/* grüner Hügel mit Felsen und Bäumen obenauf */
function grosserHuegel(x,z,r,h,ep){const f=ep==='eis'?0xa8ac4c:ep==='land'?0x4e7a34:0x66a040;const g=grp(x,0,z);halbkugel(r,h,f,0,-.15,0,g);halbkugel(r*.62,h*.55,dk(f,1.12),r*.12,h*.55,-r*.08,g);kreis(x,z,r*.98);
  for(let i=0;i<7;i++){const a=i*.9+x,q=r*(.2+(i%3)*.17),px=x+Math.cos(a)*q,pz=z+Math.sin(a)*q,y=h*Math.sqrt(Math.max(0,1-q*q/(r*r)))-.3,hh=2.6+(i%3);
    if(i%3===2){inst('fels',px,y+.4,pz,1,.8,.9,[STEIN,STEIN3][i%2],a,0,0,'a');continue}
    inst('rund',px,y+hh*.4,pz,.15,hh*.8,.15,0x6a4a30,0,0,0,'a');if(ep==='eis'||i%2===0){inst('kegel',px,y+hh*.68,pz,hh*.3,hh*.75,hh*.3,[0x1f6234,0x2a7038][i%2],a,0,0,'a')}else{for(let j=0;j<7;j++)inst('wedel',px,y+hh*.82,pz,hh*.62,hh*.5,hh*.55,j%2?0x3f9a38:0x2f8436,a+j*.9,0,.25);inst('krone',px,y+hh*.86,pz,hh*.55,hh*.5,hh*.55,0x3a8c34,a)}}
  for(let i=0;i<10;i++){const a=i*.63,q=r*1.06;if(frei(x+Math.cos(a)*q,z+Math.sin(a)*q,0))unterwuchs(x+Math.cos(a)*q,z+Math.sin(a)*q,ep)}}
/* Riesenbaum: dicker Stamm mit Wurzeln, mächtige Krone weit über den Köpfen */
function riesenbaum(x,z,h,ep){const g=grp(x,0,z),aeste=grp(x,0,z),F=ep==='eis'?0x2c6a34:0x2e7a34;loft(g,[[0,-.1,0,1.15],[0,1,0,.72],[.1,h*.45,0,.56],[0,h*.82,0,.36]],0x6e4a2e,0x6e4a2e,{seg:7,teil:2});for(let i=0;i<5;i++){const a=i*1.26;rohr(g,[0,.9,0],[Math.cos(a)*1.9,.02,Math.sin(a)*1.9],.3,0x6e4a2e)}
  const K=[[0,1,0,.3],[.2,.88,.12,.24],[-.22,.86,-.06,.25],[.05,.84,-.22,.22],[-.08,.9,.22,.21],[.02,1.12,0,.2]];K.forEach((k,i)=>{const px=x+k[0]*h,py=k[1]*h,pz=z+k[2]*h,r=k[3]*h;inst('kugel',px,py,pz,r,r*.52,r,i%2?F:dk(F,1.2),i,0,0,'a');for(let j=0;j<4;j++){const a=j*1.57+i;inst('wedel',px+Math.cos(a)*r*.6,py-.1,pz+Math.sin(a)*r*.6,r*.95,r*.7,r*.8,j%2?0x57b43e:0x3f9a38,a,0,-.15)}if(i)rohr(aeste,[0,h*.68,0],[k[0]*h,py,k[2]*h],.18,0x6e4a2e)});kreis(x,z,1.35);verdeck(g,{f:.3,weit:200});for(let i=0;i<9;i++){const a=i*.7+1,px=x+Math.cos(a)*(2.6+(i%3)),pz=z+Math.sin(a)*(2.6+(i%3));if(frei(px,pz,.4))unterwuchs(px,pz,ep)}}
/* Felsbogen über einem Weg: zwei Felspfeiler, darüber ein Bogen (wird ausgeblendet, wenn er die Figur verdeckt) */
const BOEGEN=[];
function felsbogen(wx,wz){let best=null,bd=1e9;netz().forEach((w,i)=>{for(let k=3;k<w.length-3;k++){const p=w[k],d=Math.hypot(p[0]-wx,p[1]-wz);if(d>=bd)continue;const a=w[k-2],b=w[k+2],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,tx=(b[0]-a[0])/l,tz=(b[1]-a[1])/l,nx=-tz,nz=tx;
    if(PLAETZE.some(q=>Math.hypot(q[0]-p[0],q[1]-p[1])<q[2]+5)||BACH.some(q=>Math.hypot(q[0]-p[0],q[1]-p[1])<13)||EXTRAZONEN.some(e=>e.R&&Math.hypot(e.x-p[0],e.z-p[1])<e.R+4)||p[1]>126||BOEGEN.some(q=>Math.hypot(q[0]-p[0],q[1]-p[1])<40))continue;
    const frei2=[-1,1].every(s=>[5.2,6.8].every(o=>{const x=p[0]+nx*o*s,z=p[1]+nz*o*s;return !WEGE.some(q=>q.some(r=>Math.hypot(r[0]-x,r[1]-z)<3.9))&&!colliders.some(c=>Math.hypot(c.x-x,c.z-z)<c.r+1.2)&&!EXTRAZONEN.some(e=>e.R&&Math.hypot(e.x-x,e.z-z)<e.R+.5)}));if(!frei2)continue;bd=d;best={x:p[0],z:p[1],nx,nz}}});
  if(!best)return;BOEGEN.push([best.x,best.z]);const g=grp(best.x,0,best.z);g.rotation.y=Math.atan2(-best.nz,best.nx);const F=[0xc89a6c,0xb4845c,0xdab084];
  [-1,1].forEach(s=>{const pf=grp(0,0,0,g);[[5.6,1.2,2.1],[5.5,3.4,1.75],[5.1,5.2,1.5]].forEach((q,i)=>{const m=felsK(s*q[0],(i%2-.5)*.4,q[2],pf,F[(i+(s>0?1:0))%3]);m.position.y=q[1];m.scale.set(q[2],q[2]*1.2,q[2]*.95)});verdeck(pf,{f:.3,weit:200});kreis(best.x+best.nx*s*5.6,best.z+best.nz*s*5.6,2.15);sgMark(best.x+best.nx*s*6,best.z+best.nz*s*6,3.4);
    for(let i=0;i<4;i++){const px=best.x+best.nx*s*(8+i%2)+(i-1.5)*best.nz,pz=best.z+best.nz*s*(8+i%2)-(i-1.5)*best.nx;if(frei(px,pz,0))unterwuchs(px,pz,gebiet(px,pz))}});
  const oben=grp(0,0,0,g);for(let i=0;i<=6;i++){const u=-4.2+i*1.4,m=felsK(u,((i%3)-1)*.2,1.25,oben,F[i%3]);m.position.y=6.4+Math.cos(u/4.4*1.5)*1.25;m.scale.set(1.35,.95,1.3)}for(let i=0;i<9;i++)cone(.3,.7,i%2?0x5aa838:0x7cbc44,-4+i,7.4+Math.cos((-4+i)/4.4*1.5)*1.2,(i%3-1)*.4,oben);verdeck(oben,{weg:1,weit:200})}
function blickfaenge(){
  [[-6,80],[-96,10],[100,-62],[30,-150]].forEach(q=>felsbogen(q[0],q[1]));
  [[28,100,13],[-58,70,14],[-24,40,12],[66,24,13],[-100,-52,14],[56,-100,13],[100,100,12],[-110,150,12]].forEach(q=>{const p=suche(q[0],q[1],2.6,(x,z)=>!verdecktWeg(x,z,8,1.2));if(!p)return;riesenbaum(p[0],p[1],q[2],gebiet(p[0],p[1]));sgMark(p[0],p[1],4.2)});
  [[26,128,6,3.4],[-24,66,7,4.2],[20,-6,7,4],[-96,-146,7,3.6],[40,-150,8,4.4],[-6,-52,6,3.2],[108,60,6,3.4]].forEach(q=>{for(let r=q[2];r>=4.2;r-=1.4){const p=suche(q[0],q[1],r+1);if(!p)continue;grosserHuegel(p[0],p[1],r,q[3]*r/q[2],gebiet(p[0],p[1]));sgMark(p[0],p[1],r+1.2);break}})}
/* ---------- Herden unterwegs: je Tier ein Teil, läuft langsam im Kreis (nicht fest, wie Besucher) ---------- */
const HERDEN=[];
function herdenTier(art,i){const w=grp(0,0,0);BILLIG=1;const s=i?.62:1;let t;
  if(art==='trixi')t=trixi(w,0,0,0,(i?.62:.85));else if(art==='dreihorn')t=dreihorn(w,0,0,0,.52*s,0xb0805a);else if(art==='plateo')t=plateosaurus(w,0,0,0,.56*s,0xc89a58);else if(art==='stego')t=stegosaurus(w,0,0,0,.46*s,0x94b054);
  else if(art==='segel')t=segelechse(w,0,0,0,.72*s,0xa89440);else if(art==='fisch'){t={g:fisch(w,0,0,0,0,.85*(i?.7:1),[0x3aa0b8,0x6a8ad0,0x4ab098][i%3],true)}}else if(art==='tausend')t={g:tausendfuss(w,0,0,0,.6*(i?.75:1))};
  else if(art==='diplo')t=diplodocus(w,0,0,0,.34*s,0xc0a070);else if(art==='brachio')t=brachiosaurus(w,0,0,0,.4*s,0x8ab4a0);else if(art==='enten')t=entenschnabel(w,0,0,0,.54*s,0x5aa874);else if(art==='feder')t={g:federsaurier(w,0,0,0,1*s+.1,i%3===2?1:0).g};
  else if(art==='panzer')t=panzersaurier(w,0,0,0,.52*s);else if(art==='dickkopf')t=dickkopf(w,0,0,0,.8*s,0xd8a050);else if(art==='mammut')t=mammut(w,0,0,0,.5*s,i>0);else if(art==='pferd')t=wildpferd(w,0,0,0,.95*s+.05);else if(art==='hirsch')t=hirsch(w,0,0,0,1*s+.05);else t=wollnashorn(w,0,0,0,.58*s);
  BILLIG=0;t.g.position.set(0,0,0);ohneSchatten(w);const klein=gK('kl',()=>new THREE.IcosahedronGeometry(1,0));w.traverse(m=>{if(m.isMesh&&m.geometry===gSph&&Math.max(m.scale.x,m.scale.y,m.scale.z)<.5)m.geometry=klein});vmVerschm(w);w.userData.herde=art;return w}
function herden(){
  /* [x,z,Art,Anzahl,Zeitalter]: jede Art nur in ihrem Gebiet (Wildpferde leben auch heute noch und grüßen am Start) */
  [[30,118,'pferd',3,'heute'],[14,92,'pferd',2,'heute'],[-60,14,'plateo',3,'jura'],[44,62,'segel',3,'land'],[30,44,'fisch',3,'land'],[-26,12,'plateo',3,'jura'],[36,30,'tausend',2,'land'],[66,66,'segel',3,'land'],[-24,-18,'brachio',2,'jura'],[30,-12,'diplo',3,'jura'],[-96,12,'plateo',2,'jura'],[-92,6,'stego',3,'jura'],[96,-84,'enten',3,'kreide'],[8,-74,'dreihorn',3,'kreide'],[52,-110,'feder',4,'kreide'],[-120,-82,'feder',3,'kreide'],[106,-92,'dickkopf',3,'kreide'],[-78,-90,'panzer',2,'kreide'],
   [-34,-154,'pferd',3,'eis'],[30,-168,'mammut',3,'eis'],[-112,-150,'hirsch',3,'eis'],[108,-150,'nashorn',2,'eis'],[-70,-181,'mammut',2,'eis'],[78,46,'fisch',2,'land']].forEach((q,k)=>{
    const ep=q[4];let p=null,R=7;for(;R>=4.6&&!p;R-=.8)p=suche(q[0],q[1],R,(x,z)=>[[0,0],[R,0],[-R,0],[0,R*.7],[0,-R*.7]].every(d=>gebiet(x+d[0],z+d[1])===ep)&&!(q[2]==='panzer'&&z<-108)&&!HERDEN.some(h=>Math.hypot(h.x-x,h.z-z)<16));if(!p)return;R+=.8;
    const eis=ep==='eis';sgMark(p[0],p[1],R+.3);bodenFleck(p[0],p[1],R*.72,eis?0xa4a448:q[2]==='fisch'?0xc4ac70:0x74a63e);
    const rx=Math.max(1.8,R-2.6),rz=Math.max(1.3,R-3.4),v=(.13+(k%3)*.02)*(k%2?1:-1),H={x:p[0],z:p[1],rx,rz,art:q[2],tiere:[]};HERDEN.push(H);
    /* keine Rätsel-Schilder und Karten in der Laufbahn (Name kommt oft vor, steht darum nicht in der Legende) */
    EXTRAZONEN.push({name:'Herde',x:p[0],z:p[1],r:rx*1.05+1.2,R:0});
    for(let i=0;i<q[3];i++){const g=herdenTier(q[2],i),ph=i*6.283/q[3],ex=i?.85:1.05;H.tiere.push(g);g.userData.streif=1;g.position.set(p[0],0,p[1]);const lauf=t=>{const a=t*v+ph;g.position.set(p[0]+Math.cos(a)*rx*ex,Math.abs(Math.sin(t*2.6+i))*.07,p[1]+Math.sin(a)*rz*ex);g.rotation.set(Math.sin(t*2.6+i)*.035,Math.atan2(-Math.cos(a)*rz*Math.sign(v),-Math.sin(a)*rx*Math.sign(v)),0,'YXZ')};lauf(0);lebenWeit(g,lauf,0,132)} /* lauf(0): jedes Tier steht sofort an seinem Platz der Bahn */
    /* ein paar Pflanzen am Rand der Herdenfläche */
    for(let i=0;i<12;i++){const a=i*.524+k,px=p[0]+Math.cos(a)*(R+.9),pz=p[1]+Math.sin(a)*(R+.9);if(frei(px,pz,.3))unterwuchs(px,pz,gebiet(px,pz))}})}
/* ---------- Horizont: bewaldete Hügelketten rund um die Welt (wandern mit der Figur, kosten zwei Zeichenaufrufe) ---------- */
function horizont(){const mach=(R,n,h0,h1,farbe,baum)=>{const V=[],C=[],f=new THREE.Color(farbe),f2=f.clone().multiplyScalar(.86);let s=R*7;const z=()=>{s=(s*16807)%2147483647;return s/2147483647};
    const tri=(a,b,c,q)=>{[a,b,c].forEach(p=>{V.push(p[0],p[1],p[2]);C.push(q.r,q.g,q.b)})};const P=(a,r,y)=>[Math.cos(a)*r,y,Math.sin(a)*r];
    for(let i=0;i<n;i++){const a=i/n*6.283+z()*.05,br=6.283/n*(1.05+z()*.5),h=h0+z()*(h1-h0),q=i%2?f:f2,A=P(a-br,R,-3),M=P(a-br*.45,R,h*.78),T=P(a+br*.1*(z()-.5),R,h),N=P(a+br*.5,R,h*.7),E=P(a+br,R,-3),r2=R+(i%3);A[0]*=r2/R;E[0]*=r2/R;
      tri(A,M,[0,0,0].map((_,k)=>P(a-br*.3,R,-3)[k]),q);tri(P(a-br*.3,R,-3),M,T,q);tri(P(a-br*.3,R,-3),T,P(a+br*.35,R,-3),q);tri(P(a+br*.35,R,-3),T,N,q);tri(P(a+br*.35,R,-3),N,E,q);
      if(baum)for(let j=0;j<7;j++){const b=a-br*.75+j*br*.25,y=h*Math.max(.15,1-Math.abs(b-a)/br*.85)-1.2,w=br*.1+z()*br*.06,hb=2.2+z()*2.6;tri(P(b-w,R-.6,y),P(b,R-.6,y+hb),P(b+w,R-.6,y),f2)}}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(V),3));g.setAttribute('color',new THREE.BufferAttribute(new Float32Array(C),3));const m=new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide,fog:false}),me=new THREE.Mesh(g,m);me.renderOrder=-8;me.frustumCulled=false;himmel.add(me);return m};
  const hinten=mach(222,30,15,34,0x96bcc0,false),vorn=mach(208,44,5,15,0x7aaa8a,true);
  /* abends werden die Hügel dunkel wie der Himmel */
  const T=new THREE.Color(1,1,1),A=new THREE.Color(.22,.28,.5);lebendig.push({o:{userData:{anim:()=>{hinten.color.copy(T).lerp(A,abend);vorn.color.copy(hinten.color)}}},ph:0})}
/* Laternen und Pfosten an den Wegen */
function wegschmuck(){const alle=netz().concat([hauptPunkte().filter(p=>p[1]<124)]),P=[];
  alle.forEach((w,wi)=>{let rest=9,seite=wi%2?1:-1;for(let i=1;i<w.length-1;i++){rest-=Math.hypot(w[i][0]-w[i-1][0],w[i][1]-w[i-1][1]);if(rest>0)continue;rest=19;seite=-seite;
    const a=w[i-1],b=w[i+1],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,o=(wi===alle.length-1?4.4:3.6)*seite,x=w[i][0]-(b[1]-a[1])/l*o,z=w[i][1]+(b[0]-a[0])/l*o;
    if(z<TORZ+7||Math.abs(x)>155||P.some(p=>Math.hypot(p[0]-x,p[1]-z)<9)||EXTRAZONEN.some(e=>Math.hypot(e.x-x,e.z-z)<e.R+.3)||WEGE.some(q=>q.some(p=>Math.hypot(p[0]-x,p[1]-z)<2.9))||BACH.some(p=>Math.hypot(p[0]-x,p[1]-z)<6)||BACHBR.some(m=>Math.hypot(m.x-x,m.z-z)<10)||PLAETZE.some(p=>Math.hypot(p[0]-x,p[1]-z)<p[2]+.6))continue;P.push([x,z]);
    if(P.length%2){inst('rund',x,1.4,z,.13,2.8,.13,HOLZ2,0,0,0,'a');inst('box',x+.28,2.7,z,.7,.1,.12,HOLZ3,0,0,0,'a');inst('hell',x+.55,2.28,z,.22,.3,.22,0xffe28a,0,0,0,'a');inst('zapfen',x+.55,2.66,z,.36,.26,.36,HOLZ3);inst('kies',x,2.88,z,.2,.16,.2,GRUEN2,0,0,0,'n');kreis(x,z,.35)}
    else{inst('rund',x,.55,z,.13,1.1,.13,HOLZ2);inst('kies',x,1.18,z,.22,.2,.22,[0xe8a030,0xd0503a,0x3a9ac0][P.length%3],0,0,0,'n');farn(x+.5,z+.4,.5);kreis(x,z,.24)}}})}
function landschaft(){
  wegschmuck();
  blickfaenge();
  herden();
  sondergruppen();
  haine();
  wiesen();
  rand();
  fuellen();
  horizont();
  /* Randsperre: der dichte Urwald ist nicht begehbar */
  [-1,1].forEach(s=>{sperrLinie(s*164,GRENZE.z0,s*164,GRENZE.z1,.15);for(let z=GRENZE.z0;z<GRENZE.z1+4;z+=8)sperrKasten(s*172.6,z,17,8.4,0)});}
/* letzte Lücken: lockere Grasbüschel auf freien Wiesen, eigener Zufall (verschiebt sonst nichts) */
function fuellen(){let q=4711;const z0=()=>{q=(q*16807)%2147483647;return q/2147483647};
  for(let gx=-155;gx<155;gx+=6)for(let gz=TORZ+8;gz<150;gz+=6){const x=gx+z0()*4,z=gz+z0()*4,s=.75+z0()*.6,k=Math.floor(z0()*12);if(!frei(x,z,.8))continue;const ep=gebiet(x,z),F=ep==='eis'?[0xc8bc5c,0xaebc44]:ep==='meer'?[0xb8c868,0xa6bc58]:ep==='land'?[0x4c8a30,0x5c9434]:[0x5ca834,0x6cb83c];
    gras(x,z,s,F[k%2]);gras(x+.8,z+.5,s*.75,F[(k+1)%2]);
    if(k>=9&&(ep==='jura'||ep==='kreide'||ep==='land')&&frei(x,z,1.5)){const g=.85+z0()*.7,a=z0()*6,c=[0x4c9c32,0x5cac38,0x3f8c34][k%3];for(let i=0;i<4;i++)inst('wedel',x-.5,.12*g,z-.4,g*(1.15+(i%2)*.28),g,g*1.4,c,a+i*1.57,0,.32+(i%3)*.18);inst('krone',x-.5,.36*g,z-.4,g,g*1.1,g,c,a)}if(k<4&&(ep==='heute'||ep==='kreide'||ep==='eis'))blume(x-.6,z+.4,ep==='eis'?[0xb070e0,0xffd840,0xffffff,0xffffff][k]:BLUETEN[k])}}
function rand(){
  /* Urwaldgürtel am Rand */
  for(let z=158;z>TORZ-42;z-=5.6)[-1,1].forEach(s=>{[167,176,187].forEach((q,i)=>{const x=s*(q+nr()*4),zz=z+nr()*3,h=4.8+nr()*4+i*.9;if((i+Math.round(zz/5))%4===0&&zz>-138)farnbaum(x,zz,h*.8,false);else nadelbaum(x,zz,h,false);if(i===0){farn(s*(165.5+nr()),zz+2,1.5);bodenFleck(s*(170+nr()*4),zz,6,0x6a9c40)}})});
  for(let x=-158;x<=158;x+=5.6)[0,1,2].forEach(i=>{const zz=163.5+i*8+nr()*3;if((i+Math.round(x/5))%3===0)farnbaum(x+nr()*3,zz,3+nr()*3,false);else nadelbaum(x+nr()*3,zz,4.4+nr()*4+i,false)});
  for(let x=-152;x<=152;x+=6.4)if(Math.abs(x)>26)[0,1,2].forEach(i=>{nadelbaum(x+nr()*4,-237-i*9+nr()*3,5+nr()*4+i,false)});
  /* Nordfläche hinter dem Tor: Wald und Wiese */
  zuf((x,z)=>{if(nr()<.5)nadelbaum(x,z,3+nr()*4,false);else gras(x,z,1.4,0xb8b44c)},200,1.5,-158,158,-233,TORZ-4)}
/* ==================== Bewegung: Besucher, Geländewagen, Flugsaurier, Libellen, Falter, Wolken, Dampf ==================== */
/* Punktfolge (geschlossen) im Bogen um eine Mitte führen: Mindestabstand R, auf der Seite, auf der die Spur ohnehin verläuft */
function umkreisen(P,m,R){const innen=P.map(p=>Math.hypot(p[0]-m[0],p[1]-m[1])<R);if(!innen.includes(true))return P;const start=innen.indexOf(false);if(start<0)return P;
  const Q=P.slice(start).concat(P.slice(0,start)),I=innen.slice(start).concat(innen.slice(0,start)),N=[];
  for(let i=0;i<Q.length;i++){if(!I[i]){N.push(Q[i]);continue}let j=i;while(j<Q.length&&I[j])j++;const A=Q[i-1],E=Q[j%Q.length];
    const a0=Math.atan2(A[1]-m[1],A[0]-m[0]),a1=Math.atan2(E[1]-m[1],E[0]-m[0]),mid=Q[(i+j-1)>>1];let d=Math.atan2(Math.sin(a1-a0),Math.cos(a1-a0));
    const seite=(E[0]-A[0])*(mid[1]-m[1])-(E[1]-A[1])*(mid[0]-m[0]),am=a0+d/2,probe=(E[0]-A[0])*(Math.sin(am)*R)-(E[1]-A[1])*(Math.cos(am)*R);
    if(Math.hypot(E[0]-A[0],E[1]-A[1])<1.5)d=seite>=0?6.2832-Math.abs(d):-(6.2832-Math.abs(d));else if(Math.abs(seite)>.3&&probe*seite<0)d=d>0?d-6.2832:d+6.2832;
    const k=Math.max(2,Math.ceil(Math.abs(d)*R/.5));for(let u=0;u<=k;u++){const a=a0+d*u/k;N.push([m[0]+Math.cos(a)*R,m[1]+Math.sin(a)*R])}i=j-1}return N}
/* Pendelbahn mit runden Wendebögen, die geschmückte Platzmitten umfährt und auf Brücken in der Mitte bleibt */
function rundweg(s,o,R){const B=pendel(s,o,1),n=Math.max(8,Math.ceil(B.L/.5));let P=[];for(let i=0;i<n;i++){const q=B.at(i*B.L/n);P.push([q[0],q[1]])}
  PLAETZE.forEach(m=>{if(m[3]!=null)P=umkreisen(P,m,R)});
  P=P.map(p=>{for(const b of BACHBR){const c=Math.cos(b.rot),s2=Math.sin(b.rot),dx=p[0]-b.x,dz=p[1]-b.z,u=dx*c-dz*s2,v=dx*s2+dz*c,L=bruLaenge(b)/2;if(Math.abs(u)<L+5&&Math.abs(v)<6){const f=Math.min(1,(L+5-Math.abs(u))/3),w=v+(Math.max(-.7,Math.min(.7,v))-v)*f;return[b.x+u*c+w*s2,b.z-u*s2+w*c]}}return p});
  const r=bahn(P);r.P=P;return r}
/* Rätselschilder und Karten stehen erst fest, wenn die Engine sie verteilt hat: beim ersten Bild weichen alle Bahnen ihnen aus */
function schilderAusweichen(){let fertig=false;lebendig.push({o:{userData:{anim:()=>{if(fertig)return;fertig=true;const S=stationen.concat(karten);
  BAHNEN.forEach(([B,typ])=>{if(typ)return;let P=B.P;const vorher=P;for(let r=0;r<2;r++)S.forEach(q=>{P=umkreisen(P,[q.x,q.z],1.5)});
    /* wo ausgewichen wurde, dürfen auch die Laternen und Büsche daneben nicht im Weg sein */
    if(P!==vorher){for(let r=0;r<2;r++){colliders.forEach(c=>{if(c.r<1&&S.some(q=>Math.hypot(q.x-c.x,q.z-c.z)<7&&(q.x!==c.x||q.z!==c.z)))P=umkreisen(P,[c.x,c.z],c.r+.45)});S.forEach(q=>{P=umkreisen(P,[q.x,q.z],1.3)})}}
    if(P!==vorher){const n=bahn(P);B.L=n.L;B.at=n.at;B.P=P}});
  /* Geländewagen weichen nicht aus: sie fahren nur auf dem längsten Wegstück ohne Schilder und Karten */
  const W=netz(),benutzt=[];BAHNEN.filter(q=>q[1]).forEach(([B],i)=>{const wunsch=JEEPWEGE[i],folge=[wunsch].concat(W.map((w,n)=>n)).filter(n=>!benutzt.includes(n)&&!(i>0&&JEEPWEGE.includes(n)&&n!==wunsch));
    let best=null;for(const n of folge){let lauf=[],lang=[];W[n].forEach(p=>{if(S.every(q=>Math.hypot(q.x-p[0],q.z-p[1])>6.8)){lauf.push(p);if(lauf.length>lang.length)lang=lauf}else lauf=[]});if(lang.length>=18){const r=rundweg(lang,1.1,4.8);if(r.P.every(p=>S.every(q=>Math.hypot(q.x-p[0],q.z-p[1])>3.2))){best={n,r};break}}}
    if(!best){B.L=1;B.at=()=>[0,-400,1,0];return}benutzt.push(best.n);const r=best.r;B.L=r.L;B.at=r.at;B.P=r.P})}}},ph:0})}
/* Fahrtrichtung weich: Blick von einem Punkt hinter zu einem Punkt vor der Figur (keine schlagartigen Knicke) */
function richtung(w,B,u,d,t,tempo){const a=B.at(u+d),b=B.at(u-d),q=w.userData||(w.userData={});let z=Math.hypot(a[0]-b[0],a[1]-b[1])>.05?Math.atan2(-(a[1]-b[1]),a[0]-b[0]):(q.ry!=null?q.ry:w.rotation.y);
  /* höchstens "tempo" Bogenmaß je Sekunde drehen; nach Sprüngen (neu sichtbar) sofort richtig stehen */
  if(t!=null){const dt=t-q.rt;if(q.ry!=null&&dt>=0&&dt<.5){const s=Math.atan2(Math.sin(z-q.ry),Math.cos(z-q.ry));z=q.ry+Math.max(-tempo*dt,Math.min(tempo*dt,s))}q.rt=t;q.ry=z}w.rotation.y=z}
const JEEPWEGE=[4,14,1,16];
const BAHNEN=[]; /* alle Bahnen der Figuren und Wagen (zum Nachmessen) */
/* spazierende Figur (schaut nach +x, läuft eine Bahn) */
function laeufer(B,v,ph,k){const w=grp(0,0,0);const m=figur(w,k,k%4===1?'forscher':'gast',k%5===2?.85:1.1);m.g.rotation.y=Math.PI/2;ohneSchatten(w);vm(m.g,m.bl,m.br);m.g.userData.frei=0;vmVerschm(w);fahren(w,B,v,ph,t=>{richtung(w,B,t*v+ph,.9,t,5);const q=Math.sin((t*v+ph)*2.6)*.65;m.bl.rotation.x=q;m.br.rotation.x=-q;w.position.y=Math.abs(Math.sin((t*v+ph)*2.6))*.08})}
function jeepFahrt(B,v,ph,k){const w=grp(0,0,0);const j=jeepBau(w,0,0,0,[0x5a8a3a,0xe0a030,0x3a7aa0,0xb8503a][k%4],k);j.scale.setScalar(.78);ohneSchatten(w);vm(w);
  fahren(w,B,v,ph,t=>{richtung(w,B,t*v+ph,2,t,2.6);w.position.y=Math.abs(Math.sin(t*9+k))*.04})}
function schwarm(){
  /* Falter über den Wiesen */
  const FM=BUNT.map(f=>new THREE.MeshLambertMaterial({color:f,side:THREE.DoubleSide}));
  const fg2=gK('falter',()=>{const s=new THREE.Shape();s.moveTo(0,0);s.bezierCurveTo(.35,.25,.45,.55,.12,.5);s.bezierCurveTo(0,.45,-.04,.3,-.06,.2);s.bezierCurveTo(-.3,.32,-.34,.1,0,0);const q=new THREE.ShapeGeometry(s,4);q.rotateX(Math.PI/2);return q});
  [[-16,140],[22,132],[-46,100],[40,106],[96,100],[-100,62],[14,70],[110,60],[-40,30],[44,22],[-96,-2],[78,-4],[-20,-20],[-96,-56],[110,-54],[40,-100],[-120,-148],[20,-150],[-40,-80],[130,-130]].forEach((p,i)=>{const g=grp(p[0],1.4,p[1]),fl=[-1,1].map(q=>{const f=grp(0,0,0,g),m=new THREE.Mesh(fg2,FM[i%8]);m.scale.set(1,1,q);f.add(m);return f});box(.34,.07,.07,DUNKEL,0,0,0,g);const ph=i*1.9;leben(g,t=>{const a=t*.5+ph,x=p[0]+Math.cos(a)*3+Math.sin(a*2.3)*1.2,z=p[1]+Math.sin(a*1.3)*3;g.rotation.y=Math.atan2(-(z-g.position.z),x-g.position.x);g.position.set(x,1.3+Math.sin(t*2.6+ph)*.5,z);const w=Math.sin(t*15+ph)*.9;fl[0].rotation.x=-w;fl[1].rotation.x=w},0)});
  /* Libellen und springende Fische am Urzeitfluss */
  [8,24,41,58,77,96,118,140,162,186].forEach((n,i)=>{if(n>=BACH.length-3)return;const p=BACH[n],q=BACH[n+2],tx=q[0]-p[0],tz=q[1]-p[1],l=Math.hypot(tx,tz)||1;
    const f=fisch(grp(0,0,0),0,0,0,0,.75,[0xc8d4e0,0xe0a040,0x60b8a0][i%3]);vm(f);const ry=Math.atan2(-tz,tx);leben(f,t=>{const u=((t*.3+i*.37)%1)*3,k=u<1;f.position.set(p[0]+tx/l*(k?u*2.4:0),k?Math.sin(u*Math.PI)*1.7:-.8,p[1]+tz/l*(k?u*2.4:0));f.rotation.set(0,ry,k?(.5-u)*2.2:0,'YZX')},0);
    if(i%2===0){const lb=libelleEins(libelle(scene,p[0],2,p[1],.8,i));lb.g.userData.keep=1;leben(lb.g,t=>{const a=t*.8+i;lb.g.position.set(p[0]+Math.cos(a)*3.4+Math.sin(a*2.7),1.8+Math.sin(t*2.4+i)*.5,p[1]+Math.sin(a)*2.6);lb.g.rotation.y=Math.atan2(-Math.cos(a)*2.6,-Math.sin(a)*3.4);lb.w.scale.z=.72+Math.abs(Math.sin(t*26+i))*.3},0)}});
  /* schwimmende Blätter auf dem Fluss */
  const BL=gK('blattg',()=>new THREE.CircleGeometry(.5,7));[14,50,88,126,170].forEach((n,i)=>{if(n>=BACH.length-6)return;const g=grp(0,.09,0),m=new THREE.Mesh(BL,mat(i%2?0x6cb834:0x4a9a30));m.rotation.x=-Math.PI/2;m.scale.set(1.2,.8,1);g.add(m);sph(.14,0xf4a8d0,.1,.08,0,g,1,.6,1);leben(g,t=>{const u=(t*.35+i)%5,k=Math.floor(u),f=u-k,a=BACH[n+k],b=BACH[n+k+1];g.position.set(a[0]+(b[0]-a[0])*f,.09,a[1]+(b[1]-a[1])*f);g.rotation.y=t*.4},0)});
  /* kreisende Flugsaurier hoch über dem Park */
  [[-20,110],[60,70],[-90,40],[30,-10],[-30,-50],[100,-80],[-110,-110],[20,-140]].forEach((p,i)=>{const f=flugsaurier(scene,p[0],12,p[1],0,1+(i%3)*.2,i);[f.g,f.kopf,...f.fl].forEach(ohneSchatten);vm(f.g,f.kopf,...f.fl);f.g.userData.keep=1;const R=9+(i%3)*4,w=(.26-(i%3)*.04)*(i%2?1:-1);leben(f.g,t=>{const a=t*w+i*1.7;f.g.position.set(p[0]+Math.cos(a)*R,12+(i%3)*1.5+Math.sin(t*.6+i)*1.2,p[1]+Math.sin(a)*R*.75);f.g.rotation.set(Math.sign(w)*.16,Math.atan2(-Math.cos(a)*.75*Math.sign(w),-Math.sin(a)*Math.sign(w)),0,'YXZ');f.fl.forEach((q,k)=>q.rotation.x=(k?1:-1)*Math.sin(t*2+i)*.3)},0)})}
/* Wolken */
function wolken(){const WM=new THREE.MeshLambertMaterial({color:0xffffff,emissive:0x6a7280});
  for(let i=0;i<14;i++){const g=grp(-190+i*29,40+(i%3)*5,[-175,-120,-60,0,55,110,150][i%7]);const L=[];[[0,0,0,4],[3.6,-.4,.5,3],[-3.8,-.5,-.4,3.2],[1.2,1.4,0,2.8],[6.2,-.9,0,2],[-6.4,-1,0,2]].forEach(q=>{const m=new THREE.Mesh(gSph,WM);m.position.set(q[0],q[1],q[2]);m.scale.set(q[3]*.9,q[3]*.55,q[3]*.7);m.updateMatrix();L.push(m.geometry.clone().applyMatrix4(m.matrix))});g.add(new THREE.Mesh(blockGeo(L,false),WM));const x0=g.position.x;leben(g,t=>{g.position.x=((x0+t*(.9+(i%4)*.25)+200)%400)-200},0)}}
const punktTx=()=>gK('punkt',()=>{const c=document.createElement('canvas');c.width=c.height=32;const t=c.getContext('2d'),g=t.createRadialGradient(16,16,0,16,16,16);g.addColorStop(0,'#fff');g.addColorStop(.55,'#fff');g.addColorStop(1,'#fff0');t.fillStyle=g;t.fillRect(0,0,32,32);return new THREE.CanvasTexture(c)});
/* Dampf und Vulkanrauch: kleine Wölkchen in einem Teil, der dicke Rauch in einem zweiten */
function dampfBauen(){[0,1].forEach(art=>{const L=DAMPF.filter(q=>(q[3]>1.5)===!!art);if(!L.length)return;const je=art?16:7,N2=L.length*je,P=new Float32Array(N2*3),geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(P,3));
  const m=new THREE.Points(geo,new THREE.PointsMaterial({color:art?0x9a929a:0xf4f8fa,size:art?4.2:1.1,map:punktTx(),transparent:true,opacity:art?.5:.55,depthWrite:false}));m.frustumCulled=false;scene.add(m);
  lebendig.push({o:{userData:{anim:t=>{const px=spieler.position.x,pz=spieler.position.z;L.forEach((q,i)=>{const nah=Math.hypot(q[0]-px,q[2]-pz)<(art?130:80),gr=art?3:q[3];for(let j=0;j<je;j++){const k=(i*je+j)*3;if(!nah){P[k+1]=-50;continue}const u=(t*(art?.13:.32)+j/je+i*.37)%1;P[k]=q[0]+Math.sin(u*5+i+j)*(art?1.2:.4)*u+u*u*(art?9:1.4);P[k+1]=q[1]+u*(art?13:3.6)*(art?1:Math.max(.6,gr));P[k+2]=q[2]+Math.cos(u*4+i+j)*(art?1.2:.35)*u}});geo.attributes.position.needsUpdate=true}}},ph:0})})}
/* Geysire: Wassersäule steigt und fällt, Tropfen fliegen */
function geysirBauen(){const WG=new THREE.MeshBasicMaterial({color:0xd8f4ff,transparent:true,opacity:.75,depthWrite:false});
  GEYSIRE.forEach((q,i)=>{const g=grp(q.x,1,q.z),a=new THREE.Mesh(gK('saeule',()=>{const c=new THREE.CylinderGeometry(.55,1,1,9,1,true);c.translate(0,.5,0);return c}),WG);a.scale.set(.5*q.r,.1,.5*q.r);g.add(a);const k=new THREE.Mesh(gSph,WG);g.add(k);g.userData.keep=1;
    leben(g,t=>{const u=((t+q.ph)%9)/9,s=u<.5?Math.min(1,Math.sin(u/.5*Math.PI)*1.8):0,h=Math.max(.05,s*q.h*(1+Math.sin(t*13+i)*.08));a.scale.y=h;a.visible=s>.02;k.visible=s>.02;k.position.y=h;k.scale.set(.5+s*.5,.3+s*.35,.5+s*.5);},0)});
  /* Tropfenregen für alle Geysire in einem Teil */
  const N2=GEYSIRE.length*20,P=new Float32Array(N2*3),geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(P,3));const m=new THREE.Points(geo,new THREE.PointsMaterial({color:0xeafaff,size:.42,map:punktTx(),transparent:true,depthWrite:false}));m.frustumCulled=false;scene.add(m);
  lebendig.push({o:{userData:{anim:t=>{GEYSIRE.forEach((q,i)=>{const u=((t+q.ph)%9)/9,s=u<.5?Math.min(1,Math.sin(u/.5*Math.PI)*1.8):0;for(let j=0;j<20;j++){const k=(i*20+j)*3,f=(t*.9+j/20)%1,a=j*2.4;P[k]=q.x+Math.cos(a)*f*1.9*q.r;P[k+1]=s>.1?1+s*q.h*(1-f*f*.8)+Math.sin(f*3.14)*.8:-50;P[k+2]=q.z+Math.sin(a)*f*1.9*q.r}});geo.attributes.position.needsUpdate=true}}},ph:0})}
function bewegung(){
  let k=0;const geh=(r,o,anz,v)=>{if(r.length<4)return;const B=rundweg(r,o,2.75);BAHNEN.push([B,0]);for(let j=0;j<anz;j++){laeufer(B,(v||1.4)+(k%4)*.25,B.L*j/anz+(k%3)*7,k);k++}};
  const W=netz(),H=hauptPunkte();
  W.forEach((w,i)=>{const n=[3,3,2,0,3,2,2,2,3,2,2,3,3,2,3,3,2,2][i];if(n&&!JEEPWEGE.includes(i))geh(w,1.05,n)});
  [[128,86],[76,30],[18,-36],[-52,-104]].forEach(q=>geh(H.filter(p=>p[1]<=q[0]&&p[1]>=q[1]),1.6,2));
  JEEPWEGE.forEach((n,i)=>{const B=rundweg(W[n],1.1,4.8);BAHNEN.push([B,1]);jeepFahrt(B,3.2+(i%3)*.5,i*61,i)});
  schwarm();wolken();dampfBauen();geysirBauen()}
/* ==================== Finale: Dino-Parade, Abendstimmung, Feuerwerk ==================== */
let SHOW=null;
/* Beim Finale kreisen Flugsaurier über dem Festplatz, und der Torbalken gibt den Blick frei */
function FINALESCHAU(t){if(TORKOPF)TORKOPF.visible=Math.abs(camera.position.z-TORZ)>=7;
  /* weit weg vom Tor sieht man das Fest nicht: dann ausblenden (spart Zeichenaufrufe und Dreiecke) */
  const nah=camera.position.z<TORZ+58&&Math.abs(camera.position.x)<80;parade.forEach(p=>p.o.visible=nah);
  if(!SHOW){SHOW=[0,1,2].map(i=>{const f=flugsaurier(scene,0,12,FEST.z,0,1.1,i);[f.g,f.kopf,...f.fl].forEach(ohneSchatten);vm(f.g,f.kopf,...f.fl);return f})}
  SHOW.forEach((f,i)=>{f.g.visible=nah;const a=t*.45+i*2.09,R=14;f.g.position.set(Math.cos(a)*R,10+i*.7+Math.sin(t+i)*.8,FEST.z-4+Math.sin(a)*7);f.g.rotation.set(.16,Math.atan2(-Math.cos(a)*7,-Math.sin(a)*R),0,'YXZ');f.fl.forEach((q,k)=>q.rotation.x=(k?1:-1)*Math.sin(t*3+i*2)*.45)})}
function paradeBauen(){
  /* Tier in einer Gruppe: Beine wippen über das Wippen der Engine, Kopf und Schwanz bewegen sich */
  const tier2=(fn,s)=>p=>{const w=grp(0,0,0,p),t=fn(w,s),teile=[t.kopf,t.schwanz].filter(q=>q);ohneSchatten(w);teile.forEach(q=>vm(q));vm(t.g,...teile);w.userData.anim=u=>{t.g.rotation.z=Math.sin(u*6)*.05;if(t.kopf)t.kopf.rotation.y=Math.sin(u*2.4)*.35;if(t.schwanz)t.schwanz.rotation.y=Math.sin(u*4)*.35;if(t.fl)t.fl.forEach((q,k)=>q.rotation.x=(k?1:-1)*Math.sin(u*7)*.5)};return w};
  const fahne=k=>p=>{const w=grp(0,0,0,p),m=figur(w,k,k%2?'forscher':'gast',1.15);m.g.rotation.y=Math.PI/2;cyl(.05,1.9,HOLZ2,0,-1.2,.1,m.ar);box(.06,.6,.9,BUNT[k%8],0,-1.9,.55,m.ar);ohneSchatten(w);vm(m.g,m.bl,m.br,m.al,m.ar);m.g.userData.frei=0;w.userData.anim=u=>{const q=Math.sin(u*6)*.7;m.bl.rotation.x=q;m.br.rotation.x=-q;m.al.rotation.x=-q;m.ar.rotation.z=2.5+Math.sin(u*5)*.2};return w};
  const liste=[tier2((w,s)=>trixi(w,0,0,0,s),1.35),fahne(1),tier2((w,s)=>stegosaurus(w,0,0,0,s),.46),tier2((w,s)=>brachiosaurus(w,0,0,0,s),.34),fahne(4),tier2((w,s)=>trex(w,0,0,0,s),.4),tier2((w,s)=>dreihorn(w,0,0,0,s),.52),tier2((w,s)=>federsaurier(w,0,0,0,s,1),1),tier2((w,s)=>entenschnabel(w,0,0,0,s),.45),fahne(6),tier2((w,s)=>mammut(w,0,0,0,s),.46),tier2((w,s)=>panzersaurier(w,0,0,0,s),.55),tier2((w,s)=>segelechse(w,0,0,0,s),.75),fahne(3),tier2((w,s)=>dickkopf(w,0,0,0,s),.8)];
  liste.forEach((f,i)=>{const o=f(scene);o.position.set(-20-i*3.8,0,FEST.z+2);parade.push({o,i})})}
/* ==================== Alles zusammensetzen ==================== */
function himmelBauen(){
  NEBEL_TAG.set(0xaed0c0);BOT_TAG.set(0xc6e4e4);TOP_TAG.set(0x4a9ae8);
  skyMat.uniforms.top.value.copy(TOP_TAG);skyMat.uniforms.bottom.value.copy(BOT_TAG);scene.fog.color.copy(NEBEL_TAG);scene.fog.near=82;scene.fog.far=204;
  hemi.color.set(0xd8ecff);hemi.groundColor.set(0xc8d8a0);hemi.intensity=.55;dir.color.set(0xfff0cc);dir.intensity=.8}
function weltBauen(){
  /* Leistung: gröbere Grundformen (Kugel 8x5, Zylinder 8, Kegel 7) für alle Teile dieser Welt */
  gSph.copy(new THREE.SphereGeometry(1,8,5));gCyl.copy(new THREE.CylinderGeometry(1,1,1,8));gCone.copy(new THREE.ConeGeometry(1,1,7));
  FARBEN={boden:GRAS,pfad:0xcfae76,platz:0xdcc08c,gehege:0xa8d070};
  himmelBauen();etappe1();
  ORTBAU.forEach(f=>f());
  if(typeof landschaft==='function'){sgBauen();landschaft()}
  if(typeof bewegung==='function'){bewegung();schilderAusweichen()}
  durchsichtStart();
  /* kleine Kugeln der festen Teile bekommen gröbere Formen (spart Dreiecke) */
  const klein=gK('kl',()=>new THREE.IcosahedronGeometry(1,0));scene.traverse(m=>{if(m.isMesh&&m.geometry===gSph&&Math.max(m.scale.x,m.scale.y,m.scale.z)<.46)m.geometry=klein});
  instFlush();wasserFlush();sichtweite()}
/* Wasserflächen blockweise zusammenfassen (ein Teil je Gebiet) */
function wasserFlush(){scene.updateMatrixWorld(true);const gr={},alt=[];scene.traverse(m=>{if(!m.isMesh||m.material!==WASSER)return;for(let o=m;o;o=o.parent){if(o.userData&&(o.userData.anim||o.userData.keep))return}
    const ge=m.geometry.clone();ge.applyMatrix4(m.matrixWorld);ge.computeBoundingSphere();const c=ge.boundingSphere.center,k=Math.floor(c.x/90)+'|'+Math.floor(c.z/90);(gr[k]=gr[k]||[]).push(ge);alt.push(m)});
  for(const k in gr){const m=new THREE.Mesh(blockGeo(gr[k],false),WASSER);m.renderOrder=2;scene.add(m)}alt.forEach(m=>m.parent.remove(m))}

