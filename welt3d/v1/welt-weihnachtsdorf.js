/* Welt: Weihnachtsdorf am Nordpol (Kennwort weihnachtsdorf). Fest, gehostet. Enthält nur Daten und Bauanleitungen; die Engine (engine.js) ruft weltBauen() auf. */
/* Freigegebene Ausnahme von der Regel Sommer: verschneiter Boden, helles Winterlicht mit blauem Himmel, fallender Schnee, leuchtende Fenster. Nur diese Welt. */
/* Keine religiösen Zeichen, keine Sternspitzen, keine roten Rentiernasen, keine Pinguine, kein Alkohol, kein Fleisch. */
/* Aufbau von Süden nach Norden: Ankunft und Dorfplatz, Weihnachtsmarkt, Wichtelviertel, Rentiere und Schlitten, Eisvergnügen, Natur und Forschung. */
/* Schilder: keine Hinweisschilder. Nur Ausgang, Geschafft!, Spielname und Zahlen-Schilder der Rätsel. */
const SCHILDER=['Ausgang','Geschafft!'];
const WEGMAX=0;
const MASKOTTCHEN='Schnee-Eule Frieda';
const START={x:0,z:144};
const VERTEXFARBEN=true,MERGEZELLE=70,FERNBESUCHER=70,FERNLEBEN=80;
const ZOOMMAX=45;
const PITCHSTART=.46;
const ABENDWERTE={hemi:[.6,.38],dir:[.57,.24]}; /* Licht am Tag und beim Finale */
const FEUERWERK=false; /* beim Finale: Polarlicht, Wichtel-Parade und fliegender Rentierschlitten statt Feuerwerk (siehe FINALESCHAU) */
const WELTORT='im Weihnachtsdorf';
/* Sammelstücke: mögliche Verstecke der 5 Edelsteine (abseits der Wege). Gefunden und geprüft mit werkzeuge/_verstecke.js; die Engine lost je Spiel 5 aus. */
const SAMMELPOOL=[
  {x:-73,z:120,ort:'Nordpol-Bahnhof mit Dampfzug'},{x:128,z:-139,ort:'Eisbären-Bucht'},{x:-152,z:-136,ort:'Iglu-Dorf'},{x:146,z:78,ort:'Kerzenwerkstatt'},{x:27,z:-30,ort:'Schlittenhalle'},
  {x:-112,z:0,ort:'Nähstube'},{x:-49,z:-136,ort:'Eispalast'},{x:126,z:-31,ort:'Futterscheune'},{x:53,z:106,ort:'Uhrenturm'},{x:-152,z:71,ort:'Wichtelhäuser'},
  {x:-43,z:-50,ort:'Eislaufbahn auf dem See'},{x:75,z:38,ort:'Holzschnitzer-Buden'},{x:57,z:-131,ort:'Eisloch-Forschung'},{x:-26,z:69,ort:'Dorfplatz mit großem Tannenbaum'},{x:-122,z:-79,ort:'Eisskulpturen-Garten'},
  {x:-60,z:23,ort:'Weihnachtsbäckerei'},{x:103,z:115,ort:'Karussell'},{x:38,z:-79,ort:'Wetterstation'},{x:28,z:21,ort:'Rentierstall'},{x:127,z:-80,ort:'Winterwald mit Futterstellen'},
  {x:-105,z:-154,ort:'Hundeschlitten-Station'},{x:133,z:14,ort:'Flug-Übungsplatz'},{x:-71,z:72,ort:'Spielzeugwerkstatt'},{x:-146,z:-43,ort:'Rodelhang'},{x:-75,z:-102,ort:'Kletter-Schneeburg'}
];
const BEREICHE={};
/* 39 Orte in lockeren Themengruppen. r = freizuhaltender Kern (Engine), R = Platzbedarf (Landschaft) */
const EXTRAZONEN=[
  {name:'Musikpavillon mit Wichtelchor',x:136,z:58,r:9,R:12},{name:'Wunschzettel-Postamt',x:-112,z:104,r:9,R:12},{name:'Nordpol-Bahnhof mit Dampfzug',x:-66,z:114,r:9,R:12},{name:'Uhrenturm',x:46,z:104,r:9,R:12},
  {name:'Lebkuchen-Café',x:-24,z:100,r:9,R:12},{name:'Riesen-Adventskalender',x:136,z:122,r:9,R:12},{name:'Holzschnitzer-Buden',x:86,z:38,r:9,R:12},{name:'Karussell',x:92,z:112,r:9,R:12},
  {name:'Dorfplatz mit großem Tannenbaum',x:-12,z:62,r:13,R:15},{name:'Waffel- und Mandelbuden',x:58,z:68,r:9,R:12},{name:'Kakaostand',x:105,z:74,r:9,R:12},{name:'Kerzenwerkstatt',x:139,z:87,r:9,R:12},
  {name:'Wichtelhäuser',x:-144,z:72,r:9,R:12},{name:'Wichtelschule',x:-141,z:28,r:9,R:12},{name:'Spielzeugwerkstatt',x:-62,z:68,r:11,R:14},{name:'Weihnachtsbäckerei',x:-50,z:27,r:9,R:12},
  {name:'Geschenke-Packhalle mit Förderband',x:-103,z:57,r:9,R:12},{name:'Nähstube',x:-100,z:10,r:9,R:12},{name:'Rentierweide',x:92,z:-5,r:13,R:14},{name:'Rentierstall',x:39,z:24,r:9,R:12},
  {name:'Haus des Weihnachtsmanns',x:-64,z:-14,r:11,R:14},{name:'Schlittenhalle',x:33,z:-28,r:9,R:12},{name:'Flug-Übungsplatz',x:141,z:10,r:9,R:12},{name:'Futterscheune',x:137,z:-35,r:9,R:12},
  {name:'Rodelhang',x:-143,z:-30,r:12,R:14},{name:'Schneemann-Wiese',x:-101,z:-43,r:9,R:12},{name:'Eislaufbahn auf dem See',x:-50,z:-62,r:14,R:15},{name:'Eisskulpturen-Garten',x:-116,z:-84,r:9,R:12},
  {name:'Kletter-Schneeburg',x:-68,z:-105,r:9,R:12},{name:'Iglu-Dorf',x:-147,z:-127,r:9,R:12},{name:'Winterwald mit Futterstellen',x:138,z:-84,r:9,R:12},{name:'Hundeschlitten-Station',x:-106,z:-138,r:9,R:12},
  {name:'Eispalast',x:-40,z:-143,r:12,R:14},{name:'Wetterstation',x:45,z:-79,r:9,R:12},{name:'Polarlicht-Turm',x:95,z:-106,r:9,R:12},{name:'Tannenschonung',x:87,z:-53,r:9,R:12},
  {name:'Eisbären-Bucht',x:139,z:-142,r:13,R:14},{name:'Eisloch-Forschung',x:47,z:-137,r:9,R:12},{name:'Robben auf Eisschollen',x:93,z:-160,r:9,R:12}
];
const SEITENWEGE=[];
const WEGBOGEN=26; /* stark geschwungener Hauptweg */
const GRENZE={x0:-180,x1:180,z0:-234,z1:160};
const TORZ=-190, FEST={x:0,z:-212};
let FARBEN,ausgang;
const BPTS=[[0,146],[0,100],[0,60],[0,20],[0,-20]];
const SCHNEEW=0xf4f8ff,ROTW=0xc8362a,DUNKELROT=0x8e241c,GRUENW=0x2f7d46,TANNE=0x22603a,TANNE2=0x2e7646,BLAUW=0x2f6cc0,GELBW=0xffcf30,ORANGEW=0xee7c22,GOLDW=0xe6b422,LILAW=0x8a5cc8,TUERKISW=0x1fa6b0,ROSA=0xe8709a,
  HOLZ=0xa06a38,HOLZ2=0x74482a,HOLZ3=0x4a2e18,HELLHOLZ=0xd0a468,STEINW=0x8c8a90,METALLW=0x8a94a4,DUNKELW=0x33343c,WEISSW=0xffffff,CREME=0xf4e6c8,EISB=0x9fd4f0,WASSERW=0x2f78b0,STAMM=0x5a3a22;
const BUNT=[ROTW,GRUENW,BLAUW,GELBW,ORANGEW,LILAW,TUERKISW,ROSA];
const HAUT=[0xf1c9a0,0xd9a77a,0x8a5a3a,0xe8b98f,0x6b4226,0xf1c9a0];
const HAARE=[0x6b4626,0xe8c24a,0x2a1d14,0xb5651d,0x1b1410,0x8a5a32];
const STILE=['kurz','zoepfe','pferd','kurz','dutt','brille'];
/* ==================== Grundhelfer ==================== */
const nr=()=>rnd();
const dk=(c,f)=>new THREE.Color(c).multiplyScalar(f).getHex();
const ZN=n=>EXTRAZONEN.find(e=>e.name===n);
const GC={};
function gK(k,fn){return GC[k]||(GC[k]=fn())}
/* Ring oder Bogen (Torus), Rohrstärke t */
function ring(R,t,c,x,y,z,par,bogen,seg){const g=gK('t'+R+'_'+t+'_'+(bogen||0)+'_'+(seg||0),()=>new THREE.TorusGeometry(R,t,4,seg?Math.max(8,seg-4):14,bogen||Math.PI*2));const m=new THREE.Mesh(g,mat(c));m.position.set(x,y,z);(par||scene).add(m);return m}
function liegend(m){m.rotation.x=Math.PI/2;return m}
function teilG(geo,c,x,y,z,sx,sy,sz,par,cast){const m=new THREE.Mesh(geo,mat(c));m.position.set(x,y,z);m.scale.set(sx,sy,sz);if(cast)m.castShadow=true;(par||scene).add(m);return m}
/* Tonnendach: halber Zylinder, Achse in x-Richtung, Breite w, Höhe h, Tiefe d */
function tonnendach(w,h,d,c,x,y,z,par){const g=gK('tonne',()=>{const q=new THREE.CylinderGeometry(1,1,1,12,1,false,0,Math.PI);q.rotateZ(Math.PI/2);return q});return teilG(g,c,x,y,z,w,h,d/2,par,true)}
/* Halbkugel (Kuppel, Helm) */
function halbkugel(r,h,c,x,y,z,par){const g=gK('halb',()=>new THREE.SphereGeometry(1,16,6,0,Math.PI*2,0,Math.PI/2));return teilG(g,c,x,y,z,r,h,r,par,true)}
const gScheibe=new THREE.CylinderGeometry(1,1,1,24);
function scheibeW(r,h,c,x,y,z,par){const m=teilG(gScheibe,c,x,y,z,r,h,r,par);m.receiveShadow=true;return m}
/* leuchtende Teile: ein gemeinsames Material mit Farben je Eckpunkt (lässt sich gut zusammenfassen) */
const LM=new THREE.MeshBasicMaterial({vertexColors:true});
function lgeo(form,c){return gK('l'+form+c,()=>{const q=(form==='box'?new THREE.BoxGeometry(1,1,1):form==='scheibe'?new THREE.CylinderGeometry(1,1,1,12):new THREE.SphereGeometry(1,7,5));const n=q.attributes.position.count,a=new Float32Array(n*3),f=new THREE.Color(c);for(let i=0;i<n;i++){a[i*3]=f.r;a[i*3+1]=f.g;a[i*3+2]=f.b}q.setAttribute('color',new THREE.BufferAttribute(a,3));return q})}
function licht(r,c,x,y,z,par,sx,sy,sz){const m=new THREE.Mesh(lgeo('sph',c),LM);m.position.set(x,y,z);m.scale.set(r*(sx||1),r*(sy||1),r*(sz||1));(par||scene).add(m);return m}
function lbox(w,h,d,c,x,y,z,par){const m=new THREE.Mesh(lgeo('box',c),LM);m.position.set(x,y,z);m.scale.set(w,h,d);(par||scene).add(m);return m}
function lscheibe(r,h,c,x,y,z,par){const m=new THREE.Mesh(lgeo('scheibe',c),LM);m.position.set(x,y,z);m.scale.set(r,h,r);(par||scene).add(m);return m}
/* Eis: durchsichtig hellblau, wird am Ende blockweise zusammengefasst */
const GLAS=new THREE.MeshPhongMaterial({color:0x9fd8f8,specular:0xffffff,shininess:70,transparent:true,opacity:.62,depthWrite:false});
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
/* Bewegtes: g bekommt eine Zeitfunktion; die Engine blendet weit Entferntes aus */
function leben(g,fn,ph){g.userData.keep=1;g.userData.anim=fn;lebendig.push({o:g,ph:ph==null?nr()*6:ph});return g}
/* Gruppe an der Stelle (x,y,z) im Ort, die sich bewegt: Teile zuerst bauen, dann bewegen */
function dreh(g,v,achse){vm(g);return leben(g,t=>{g.rotation[achse||'y']=t*v})}
function bahn(P){const C=[0];for(let i=1;i<=P.length;i++){const a=P[i-1],b=P[i%P.length];C.push(C[i-1]+Math.hypot(b[0]-a[0],b[1]-a[1]))}const L=C[P.length];
  return{L,at:u=>{u=((u%L)+L)%L;if(!(u<L))u=0;let lo=0,hi=P.length;while(hi-lo>1){const m=(lo+hi)>>1;if(C[m]<=u)lo=m;else hi=m}const a=P[lo],b=P[(lo+1)%P.length],f=(u-C[lo])/((C[lo+1]-C[lo])||1);return[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,b[0]-a[0],b[1]-a[1]]}}}
/* Hin und zurück entlang eines Weges, mit seitlichem Abstand o */
function pendel(s,o,rund){const n=s.length,q=i=>{const a=s[Math.max(0,i-1)],b=s[Math.min(n-1,i+1)];let tx=b[0]-a[0],tz=b[1]-a[1];const l=Math.hypot(tx,tz)||1;return[-tz/l,tx/l]};const P=[];
  /* rund: halbrunde Wendebögen an beiden Enden */
  const kappe=(i,vz)=>{if(!rund)return;const v=q(i),tx=v[1],tz=-v[0];for(let k=1;k<10;k++){const a=k/10*Math.PI,c=Math.cos(a)*vz,sn=Math.sin(a)*vz;P.push([s[i][0]+v[0]*o*c+tx*o*sn,s[i][1]+v[1]*o*c+tz*o*sn])}};
  for(let i=0;i<n;i++){const v=q(i);P.push([s[i][0]+v[0]*o,s[i][1]+v[1]*o])}kappe(n-1,1);for(let i=n-1;i>=0;i--){const v=q(i);P.push([s[i][0]-v[0]*o,s[i][1]-v[1]*o])}kappe(0,-1);return bahn(P)}
/* bewegte Dinge werfen keinen Schatten (spart Zeichenaufrufe) */
function ohneSchatten(g){g.traverse(m=>{m.castShadow=false});return g}
/* Figur oder Fahrzeug (schaut nach +x) fährt eine Bahn */
function fahren(g,B,v,ph,fn){g.userData.keep=1;const f=t=>{const p=B.at(t*v+ph);g.position.x=p[0];g.position.z=p[1];g.rotation.y=Math.atan2(-p[3],p[2]);if(fn)fn(t)};g.userData.anim=f;f(0);lebendig.push({o:g,ph:0});return g}
function spl(pts,st){const n=pts.length,s=[];for(let i=0;i<n-1;i++){const p0=pts[Math.max(0,i-1)],p1=pts[i],p2=pts[i+1],p3=pts[Math.min(n-1,i+2)],k=Math.max(2,Math.ceil(Math.hypot(p2[0]-p1[0],p2[1]-p1[1])/(st||2.5)));
  for(let j=0;j<k;j++){const t=j/k,t2=t*t,t3=t2*t,f=(a,b,c,d)=>.5*((2*b)+(-a+c)*t+(2*a-5*b+4*c-d)*t2+(-a+3*b-3*c+d)*t3);s.push([f(p0[0],p1[0],p2[0],p3[0]),f(p0[1],p1[1],p2[1],p3[1])])}}s.push(pts[n-1]);return s}
/* Durchsichtiges blockweise zusammenfassen; ferne Blöcke ausblenden (der Dunst verdeckt sie ohnehin) */
function glasFlush(){scene.updateMatrixWorld(true);const gr={},alt=[];scene.traverse(m=>{if(!m.isMesh||(m.material!==GLAS))return;for(let o=m;o;o=o.parent){if(o.userData&&(o.userData.anim||o.userData.keep))return}
    const ge=m.geometry.clone();ge.applyMatrix4(m.matrixWorld);ge.computeBoundingSphere();const c=ge.boundingSphere.center,k=m.material.uuid+'|'+Math.floor(c.x/70)+'|'+Math.floor(c.z/70);(gr[k]=gr[k]||{mt:m.material,l:[]}).l.push(ge);alt.push(m)});
  for(const k in gr){const m=new THREE.Mesh(blockGeo(gr[k].l,false),gr[k].mt);m.renderOrder=2;scene.add(m)}alt.forEach(m=>m.parent.remove(m))}
function sichtweite(){let L=null;lebendig.push({o:{userData:{anim:()=>{if(!L){L=[];scene.children.forEach(m=>{if(!m.isMesh||m.isInstancedMesh||m.userData.keep)return;const t=m.material;if(t!==window.__VMAT&&t!==LM&&t!==GLAS&&t!==VMAT2)return;if(!m.geometry.boundingSphere)m.geometry.computeBoundingSphere();const s=m.geometry.boundingSphere;if(s.radius<90)L.push({m,x:s.center.x,z:s.center.z,r:s.radius})})}
    const cx=camera.position.x,cz=camera.position.z;L.forEach(c=>{const v=Math.hypot(c.x-cx,c.z-cz)-c.r<146;if(c.m.visible!==v)c.m.visible=v})}}},ph:0})}
/* Durchsicht: Steht eine hohe Wand zwischen Kamera und Spielfigur, wird sie niedrig (wie ein Schnittmodell) */
const DS=[];
function durchsicht(c,za,zb){const g=c.g;g.updateMatrixWorld(true);const wg=grp(0,0,0,g);wg.userData.keep=1;const m=new THREE.Vector3(),b=new THREE.Box3();
  g.children.slice().forEach(ch=>{if(ch===wg||ch.userData.figur)return;b.setFromObject(ch);if(b.isEmpty())return;b.getCenter(m);g.worldToLocal(m);if(m.z>=za&&m.z<=zb)wg.add(ch)});
  if(!wg.children.length)return;
  /* Prüfhilfe (?pruefung): hohe Teile nahe der Wand, unter denen nichts Stehendes bleibt (sie würden schweben) */
  if(/pruefung/.test(location.search)){const rest=g.children.filter(ch=>ch!==wg).map(ch=>({ch,k:new THREE.Box3().setFromObject(ch)}));rest.forEach(a=>{if(a.k.isEmpty()||a.k.min.y<.9)return;a.k.getCenter(m);g.worldToLocal(m);if(m.z>zb+2.2||m.z<za-.5)return;
      const traegt=rest.some(o=>o!==a&&o.k.min.y<a.k.min.y-.05&&o.k.max.y>a.k.min.y-.2&&o.k.min.x<a.k.max.x&&o.k.max.x>a.k.min.x&&o.k.min.z<a.k.max.z&&o.k.max.z>a.k.min.z);if(!traegt)(window.__schweb=window.__schweb||[]).push([c.b.name,+m.x.toFixed(1),+a.k.min.y.toFixed(2),+m.z.toFixed(1),+zb.toFixed(1)])})}
  wg.updateMatrixWorld(true);
  /* je Teil ein eigener Kasten: nur was wirklich zwischen Kamera und Figur steht, zählt */
  const kaesten=wg.children.map(ch=>new THREE.Box3().setFromObject(ch)).filter(k=>!k.isEmpty()&&k.max.y>1);const alles=new THREE.Box3().setFromObject(wg);vm(wg);wandMerken(wg,alles,kaesten)}
function wandMerken(wg,alles,kaesten){DS.push({o:wg,k:kaesten,x:(alles.min.x+alles.max.x)/2,z:(alles.min.z+alles.max.z)/2})}
function durchsichtStart(){const ray=new THREE.Ray(),ziel=new THREE.Vector3(),tr=new THREE.Vector3();
  /* Nachlauf: nach dem letzten Treffer bleibt ein Bau noch kurz niedrig und wird so lange breiter geprüft (kein Flackern) */
  const NORMAL=[-.5,0,.5],BREIT=[-2.4,-1.5,-.75,0,.75,1.5,2.4];
  lebendig.push({o:{userData:{anim:t=>{const cx=camera.position.x,cz=camera.position.z,p=spieler.position;DS.forEach(w=>{const nah=Math.hypot(w.x-cx,w.z-cz)<150;if(!nah){w.o.visible=false;w.bis=0;return}let hit=false;const tief=w.bis>t&&w.bis-t<2;
    if(Math.abs(w.x-p.x)<30&&Math.abs(w.z-p.z)<32){for(const y of [.5,1.6,2.8]){for(const dx of tief?BREIT:NORMAL){ziel.set(p.x+dx,y,p.z).sub(camera.position);const l=ziel.length();ray.set(camera.position,ziel.divideScalar(l));if(w.k.some(k=>ray.intersectBox(k,tr)&&tr.distanceTo(camera.position)<l-.3)){hit=true;break}}if(hit)break}
      if(!hit&&w.kam){const r=w.kam+(tief?1:0);hit=w.k.some(k=>Math.hypot(Math.max(k.min.x-cx,0,cx-k.max.x),Math.max(k.min.z-cz,0,cz-k.max.z))<r)}}
    if(hit)w.bis=t+(w.nach||1.1);const low=hit||tief;
    if(w.weg){w.o.visible=!low;return}w.o.visible=true;const soll=low?(w.f||.15):1,ist=w.o.scale.y;w.o.scale.y=Math.abs(soll-ist)<.02?soll:ist+(soll-ist)*.25})}}},ph:0})}
function rohr(g,a,b,r,farbe){const d=new THREE.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]),L=d.length(),m=cyl(r,L,farbe,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,g);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.multiplyScalar(1/L));return m}
/* ==================== Weihnachtsfiguren (aus dem Escape Game übertragen) ==================== */
const W_ROT=0xc8362a,W_WEISS=0xfaf6ee,W_GOLD=0xe8b830,W_HOLZ2=0x74502a,W_HOLZ3=0x4a3018,W_HELLHOLZ=0xd0a468,W_HAUT=[0xf0c8a0,0xa8704a,0xe8b890,0x7a4a30],W_SCHNEE=0xf6faff,W_FELL=0x9a6a40,W_FELL2=0x74482a,W_FELLHELL=0xe8d4b4,W_GEWEIH=0xd8bc8c,W_BART=0xfaf8f2,W_MANTEL=0xd02a26,W_SCHWARZ=0x1a1410,W_METALL2=0x626a74;
const Wg=(p,x,y,z)=>grp(x,y,z,p);
const Wbox=(p,w,h,d,c,x,y,z)=>box(w,h,d,c,x,y,z,p);
const Wb=(p,r,c,x,y,z,sx,sy,sz)=>sph(r,c,x,y,z,p,sx,sy,sz);
const Wz=(p,r,h,c,x,y,z)=>cyl(r,h,c,x,y,z,p);
const Wk=(p,r,h,c,x,y,z)=>cone(r,h,c,x,y,z,p);
function Wr(p,r1,r2,h,c,x,y,z,seg){const q=gK('wr'+r1+'_'+r2+'_'+h+'_'+(seg||10),()=>new THREE.CylinderGeometry(r1,r2,h,Math.min(10,seg||10)));const m=new THREE.Mesh(q,mat(c));m.position.set(x,y,z);p.add(m);return m}
function Wring(p,r,d,c,x,y,z,bogen){const q=gK('wt'+r+'_'+d+'_'+(bogen||0),()=>new THREE.TorusGeometry(r,d,4,12,bogen||Math.PI*2));const m=new THREE.Mesh(q,mat(c));m.position.set(x,y,z);p.add(m);return m}
function Ws(p,a,b,r,c){const A=new THREE.Vector3(a[0],a[1],a[2]),d=new THREE.Vector3(b[0],b[1],b[2]).sub(A),l=d.length(),m=cyl(r,l,c,0,0,0,p);m.position.copy(A).addScaledVector(d,.5);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());return m}
const V3=(x,y,z)=>new THREE.Vector3(x,y,z);
function Wgeschenk(par,x,y,z,w,h,d,farbe,band,dreh){
  const g=Wg(par,x,y,z); g.rotation.y=dreh||0; const c=farbe===undefined?W_ROT:farbe, b=band===undefined?W_GOLD:band;
  Wbox(g,w,h,d,c,0,h/2,0); Wbox(g,w+.02,h+.012,d*.16,b,0,h/2,0); Wbox(g,w*.16,h+.014,d+.02,b,0,h/2,0);
  const s=Math.min(w,d); [-1,1].forEach(v=>{ const r=Wring(g,s*.14,s*.045,b,v*s*.13,h+s*.1,0); r.rotation.y=.3*v; r.rotation.z=v*.5; }); Wb(g,s*.07,b,0,h+s*.04,0);
  return g;
}
function Wzucker(par,x,y,z,h,dreh){
  const g=Wg(par,x,y,z); g.rotation.y=dreh||0; const r=h*.055, n=8;
  for(let i=0;i<n;i++) Wz(g,r,h*.8/n,i%2?W_WEISS:W_ROT,0,(i+.5)*h*.8/n,0);
  const R=h*.14; let alt=[0,h*.8,0]; for(let i=1;i<=6;i++){ const a=Math.PI-i*Math.PI*1.1/6, p=[R+Math.cos(a)*R,h*.8+Math.sin(a)*R,0]; Ws(g,alt,p,r,i%2?W_ROT:W_WEISS); Wb(g,r,i%2?W_ROT:W_WEISS,p[0],p[1],0); alt=p; }
  vmVerschm(g); return g;
}
function Wmann(k,par,x,z,dreh,o){
  o=o||{}; const g=Wg(par,x,0,z); g.rotation.y=dreh||0; g.scale.setScalar(o.gr||1.15); g.userData.lebendig=true; const H=W_HAUT[0], r=Wg(g,0,0,0);
  [-1,1].forEach(v=>{ if(o.sitzt){ const b=Wz(r,.16,.5,W_MANTEL,v*.2,.5,.3); b.rotation.x=Math.PI/2; Wz(r,.15,.45,W_SCHWARZ,v*.2,.28,.55); Wb(r,.17,W_SCHWARZ,v*.2,.09,.63,1,.65,1.45); }
    else { Wz(r,.16,.5,W_MANTEL,v*.2,.45,0); Wz(r,.17,.3,W_SCHWARZ,v*.2,.22,0); Wb(r,.17,W_SCHWARZ,v*.2,.09,.08,1,.65,1.45); } });
  Wb(r,.52,W_MANTEL,0,1.03,0,1,1.05,.92); Wr(r,.3,.46,.42,W_MANTEL,0,1.43,0,18); Wr(r,.505,.52,.12,W_BART,0,.65,0,18).scale.z=.93;
  const g1=Wring(r,.505,.065,W_SCHWARZ,0,.93,0); g1.rotation.x=Math.PI/2; g1.scale.y=.93; Wbox(r,.24,.19,.07,W_GOLD,0,.93,.52); Wbox(r,.12,.08,.09,W_SCHWARZ,0,.93,.52);
  Wbox(r,.12,.2,.05,W_BART,0,.78,.48).rotation.x=.1;
  const kopf=Wg(g,0,1.87,0), k2=Wg(kopf,0,0,0); Wb(k2,.3,H,0,0,0); [-.11,.11].forEach(v=>{ Wb(k2,.036,0x20140e,v,.05,.285); Wb(k2,.075,W_BART,v,.14,.27,1,.35,.5); Wb(k2,.06,0xf08878,v*1.6,-.05,.24,1,.75,.5); });
  Wb(k2,.06,0xe89080,0,-.03,.31); [-1,1].forEach(v=>Wb(k2,.12,W_BART,v*.11,-.11,.27,1.25,.55,.6)); Wb(k2,.05,0xa83a30,0,-.17,.29,1.3,.7,.5);
  [[0,-.34,.17,.19],[-.17,-.24,.15,.15],[.17,-.24,.15,.15],[0,-.52,.17,.13],[-.13,-.43,.17,.13],[.13,-.43,.17,.13],[-.26,-.1,.08,.11],[.26,-.1,.08,.11]].forEach(e=>Wb(k2,e[3],W_BART,e[0],e[1],e[2],1,1,.8));
  Wb(k2,.3,W_BART,0,.02,-.09,1.04,1,.95);
  Wring(k2,.28,.075,W_BART,0,.23,0).rotation.x=Math.PI/2; Wr(k2,.12,.28,.3,W_MANTEL,0,.39,0,14); const sp=Wr(k2,.04,.14,.38,W_MANTEL,.17,.55,0,12); sp.rotation.z=-1.2; Wb(k2,.1,W_BART,.37,.5,0);
  vmVerschm(k2);
  const arm=v=>{ const a=Wg(g,v*.43,1.47,0); Wb(a,.135,W_MANTEL,0,.02,0); Wz(a,.13,.54,W_MANTEL,0,-.25,0); Wz(a,.15,.12,W_BART,0,-.5,0); Wb(a,.12,0x2c6a40,0,-.62,0); a.rotation.z=v*.35; vmVerschm(a); return a; };
  const armL=arm(-1), armR=arm(1); vmVerschm(r);
  if(k&&k.anim){ const p=o.phase||0; k.anim.push(t=>{ kopf.rotation.y=Math.sin(t*.6+p)*.25; if(o.winkt!==false) armR.rotation.z=2.35+Math.sin(t*4+p)*.3; }); }
  return { g, armL, armR, kopf };
}
function Wrentier(k,par,x,z,dreh,o){
  o=o||{}; const g=Wg(par,x,0,z); g.rotation.y=dreh||0; g.scale.setScalar(o.gr||1); g.userData.lebendig=true; const F=o.fell===undefined?W_FELL:o.fell, r=Wg(g,0,0,0);
  Wb(r,.46,F,0,1.0,0,1.65,.92,.9); Wb(r,.3,W_FELLHELL,.52,.9,0,.9,1.1,1.05); Wb(r,.25,W_FELLHELL,-.66,1.04,0,.55,1,1); Wb(r,.12,W_SCHNEE,-.79,1.2,0,.8,1.1,.9);
  Ws(r,[.52,1.1,0],[.86,1.55,0],.17,F); Wb(r,.2,W_FELLHELL,.72,1.22,0,.75,1.25,.95);
  const hals=Wring(r,.2,.05,W_ROT,.7,1.34,0); hals.rotation.x=Math.PI/2; hals.rotation.y=-.62; [-.14,0,.14].forEach(v=>Wb(r,.055,W_GOLD,.88,1.2+Math.abs(v)*.15,v));
  const kopf=Wg(g,.88,1.6,0), k2=Wg(kopf,0,0,0); Wb(k2,.23,F,.04,.04,0,1.15,.95,.95); Wb(k2,.15,W_FELLHELL,.27,-.05,0,1.35,.85,.9); Wb(k2,.075,W_SCHWARZ,.47,-.02,0);
  [-1,1].forEach(v=>{ Wb(k2,.05,0x181008,.2,.12,v*.16); Wb(k2,.016,W_WEISS,.235,.14,v*.185); const ohr=Wb(k2,.07,F,-.08,.2,v*.24,.7,.55,1.9); ohr.rotation.x=-v*.5; Wb(k2,.04,0xe8a8a0,-.05,.2,v*.25,.5,.35,1.6);
    const A=[-.02,.2,v*.09], B=[-.12,.5,v*.22], C=[-.08,.72,v*.36]; Ws(k2,A,B,.04,W_GEWEIH); Ws(k2,B,C,.033,W_GEWEIH); Wb(k2,.042,W_GEWEIH,C[0],C[1],C[2]);
    [[A,[.2,.38,v*.14]],[B,[.1,.68,v*.25]],[B,[-.34,.62,v*.3]],[C,[.08,.84,v*.4]]].forEach(([p,q])=>{ const m=[(p[0]+B[0])/2,(p[1]+B[1])/2,(p[2]+B[2])/2], s=p===C?C:(p===A?m:B); Ws(k2,s,q,.028,W_GEWEIH); Wb(k2,.032,W_GEWEIH,q[0],q[1],q[2]); }); });
  vmVerschm(k2);
  const beine=[[.5,.22],[.5,-.22],[-.48,.22],[-.48,-.22]].map(p=>{ const b=Wg(g,p[0],.84,p[1]); Ws(b,[0,0,0],[.03,-.4,0],.09,F); Ws(b,[.03,-.4,0],[0,-.74,0],.062,W_FELL2); Wz(b,.085,.12,W_SCHWARZ,.01,-.78,0); vmVerschm(b); return b; });
  vmVerschm(r);
  if(k&&k.anim){ const p=o.phase||0; k.anim.push(t=>{ if(o.nickt!==false){ kopf.rotation.z=-Math.max(0,Math.sin(t*.9+p))*.35; kopf.rotation.y=Math.sin(t*.55+p)*.3; }
      if(o.laeuft) beine.forEach((b,i)=>b.rotation.z=Math.sin(t*9+p+(i<2?0:2.4)+(i%2)*.5)*.55); }); }
  return { g, kopf, beine };
}
function Wschlitten(par,x,y,z,o){
  o=o||{}; const C=o.farbe===undefined?W_MANTEL:o.farbe, g=Wg(par,x,y,z); g.userData.lebendig=true; const r=Wg(g,0,0,0);
  [-1,1].forEach(v=>{ const s=v*.95; Ws(r,[-1.9,.1,s],[1.5,.1,s],.08,W_GOLD); let alt=[1.5,.1,s]; for(let i=1;i<=8;i++){ const a=-Math.PI/2+i*Math.PI*1.35/8, p=[1.5+Math.cos(a)*.55,.65+Math.sin(a)*.55,s]; Ws(r,alt,p,.075,W_GOLD); Wb(r,.075,W_GOLD,p[0],p[1],s); alt=p; } Wb(r,.13,W_GOLD,alt[0],alt[1],s); Wb(r,.09,W_GOLD,-1.9,.1,s);
    [-1.2,0,1.0].forEach(q=>Ws(r,[q,.1,s],[q,.52,v*.86],.055,W_GOLD));
    Wbox(r,3.0,.72,.12,C,-.15,.9,v*.92); Wbox(r,3.04,.09,.17,W_GOLD,-.15,1.28,v*.92); Wbox(r,2.5,.06,.15,W_GOLD,-.2,.72,v*.92);
    Wb(r,.62,C,-1.38,1.3,v*.9,1,1.05,.13); const rr=Wring(r,.62,.06,W_GOLD,-1.38,1.3,v*.98,Math.PI*1.25); rr.rotation.z=.2;
    Wb(r,.42,C,1.15,1.05,v*.9,1,1,.15); });
  Wbox(r,3.2,.14,1.86,W_HOLZ2,-.1,.56,0); Wbox(r,.14,1.35,1.86,C,-1.7,1.25,0); const rolle=Wz(r,.13,1.96,W_GOLD,-1.72,1.93,0); rolle.rotation.x=Math.PI/2;
  Wbox(r,.14,.9,1.86,C,1.38,1.0,0); const vr=Wz(r,.1,1.96,W_GOLD,1.4,1.47,0); vr.rotation.x=Math.PI/2;
  Wbox(r,.75,.3,1.7,0x2c6a40,-1.2,.82,0); Wbox(r,.2,.85,1.7,0x2c6a40,-1.55,1.35,0);
  vmVerschm(r);
  return { g, sitz:V3(-1.1,.7,0) };
}
/* ==================== Wegenetz und Bach ==================== */
/* gewachsene Dorfwege: Zufahrten, Ringwege und Bögen (Stützpunkte [x,z]) */
const WEGENETZ=[
  /* Bahnhofsweg im Süden, hinauf nach Westen */
  [[0,152],[-15,151],[-32,145],[-54,143],[-78,147],[-101,141],[-118,128],[-131,111],[-128,93]],
  /* Ring durch das Wichtelviertel */
  [[-128,93],[-125,74],[-129,60],[-121,45],[-120,33],[-102,31],[-82,35],[-77,49],[-84,66],[-86,83],[-104,91],[-128,93]],
  [[-86,83],[-68,90],[-50,87],[-34,80],[-12,83],[8,88],[22,85]],
  /* Backstubengasse und Weg zum Weihnachtsmann */
  [[8,42],[-12,45],[-30,49],[-52,50],[-68,44],[-77,49]],
  [[-82,35],[-77,18],[-80,3],[-62,6],[-40,12],[-29,28],[-14,34],[2,32]],
  /* Eisbogen im Westen */
  [[-23,-26],[-40,-31],[-62,-30],[-82,-22],[-103,-22],[-120,-11],[-133,-8]],
  [[-120,-11],[-123,-28],[-122,-48],[-134,-62],[-139,-82],[-133,-101],[-128,-108],[-111,-115],[-95,-112],[-82,-121],[-62,-124],[-42,-119],[-18,-122],[24,-118]],
  [[-122,-48],[-104,-65],[-91,-71],[-88,-87],[-66,-86],[-44,-84],[-24,-93],[13,-94]],
  /* Südbogen mit Karussell und Adventskalender */
  [[1,122],[15,126],[30,128],[46,125],[62,134],[80,133],[96,134],[113,141],[135,140],[151,127],[157,111],[152,106]],
  [[152,106],[124,100],[119,90],[104,93],[89,90],[72,86],[52,87],[40,91],[23,90]],
  [[119,90],[121,76],[123,69],[113,58],[97,58],[82,56],[64,51],[48,51],[30,55],[17,52]],
  [[123,69],[137,73],[153,67],[155,50],[152,34],[140,31],[121,33],[107,19],[104,6],[112,1],[117,-12],[127,-16],[146,-14],[154,-23]],
  /* Rentierweg und Naturpfad im Osten */
  [[-14,4],[10,3],[24,-1],[38,-4],[55,6],[68,10],[82,17],[96,18],[107,19]],
  [[117,-12],[111,-28],[111,-43],[113,-59],[124,-66],[139,-64],[153,-70],[156,-88],[152,-104]],
  [[-17,-49],[5,-54],[24,-58],[46,-59],[63,-45],[72,-34],[88,-33],[105,-37],[111,-43]],
  [[113,-59],[112,-77],[110,-87],[96,-88],[78,-96],[62,-106],[44,-108],[26,-105]],
  [[110,-87],[117,-104],[120,-119],[138,-124],[154,-114],[152,-104]],
  [[120,-119],[112,-134],[106,-143],[93,-143],[81,-150],[58,-150.5],[44,-156],[22,-162],[4,-162]]
];
/* Plätze: [x,z,Radius,Schmuck] (Schmuck null = frei) */
const PLAETZE=[[-128,93,6.5,1],[-86,83,5,null],[-77,49,4.5,null],[-120,-11,5.5,2],[-122,-48,6,0],[-128,-108,4.2,null],[119,90,5.5,1],[123,69,4,null],[107,19,5,2],[111,-43,5.5,0],[113,-59,4,null],[110,-87,4.5,1],[120,-119,4.2,null],[152,106,4,null],[152,-104,3.8,null]];
let NETZ=null; /* Stützstellen aller Querwege (für Bach, Figuren, Landschaft) */
const netz=()=>NETZ||(NETZ=WEGENETZ.map(p=>spl(p,2)));
const hauptPunkte=()=>{const p=[];for(let z=GRENZE.z1-2;z>TORZ+3;z-=2.5)p.push([wegX(z),z]);return p};
/* vereister Bach: schlängelt sich von Norden nach Süden zwischen den Orten */
const BACHP=[[63,160],[62,148],[70,134],[75,121],[68,106],[69,96],[75,86],[78,75],[76,62],[66,52],[58,41],[62,29],[64,17],[66,6],[58,-8],[52,-18],[55,-29],[66,-39],[70,-50],[65,-62],[70,-75],[69,-90],[67,-102],[71,-117],[67,-130],[72,-146],[64,-160],[68,-176],[63,-190]];
let BACH=[],BACHBR=[];
const BACHB=5.2;
const KARTENFLUSS={pts:BACHP,w:BACHB};
/* Schnittpunkt zweier Strecken oder null */
function schnitt(a,b,c,d){const r=[b[0]-a[0],b[1]-a[1]],s=[d[0]-c[0],d[1]-c[1]],q=r[0]*s[1]-r[1]*s[0];if(Math.abs(q)<1e-6)return null;const t=((c[0]-a[0])*s[1]-(c[1]-a[1])*s[0])/q,u=((c[0]-a[0])*r[1]-(c[1]-a[1])*r[0])/q;return t>=0&&t<1&&u>=0&&u<1?[a[0]+r[0]*t,a[1]+r[1]*t]:null}
const WASSERMAT=new THREE.MeshLambertMaterial({color:0x7cc2ea});
function bachBauen(){
  BACH=spl(BACHP,2.4);KARTENFLUSS.pts=BACH;
  wegBand(BACH,BACHB+2.2,0xc2d6ec,.074);wegBand(BACH,BACHB,0x82c6ee,.094);wegBand(BACH,BACHB*.42,0x4d9cd4,.098);
  /* Brücken dort, wo ein Weg den Bach kreuzt, in Wegrichtung gedreht */
  netz().forEach(w=>{for(let k=0;k<w.length-1;k++)for(let i=0;i<BACH.length-1;i++){const p=schnitt(w[k],w[k+1],BACH[i],BACH[i+1]);if(!p||BACHBR.some(q=>Math.hypot(q.x-p[0],q.z-p[1])<8))continue;
    const a=w[Math.max(0,k-2)],b=w[Math.min(w.length-1,k+3)],tx=b[0]-a[0],tz=b[1]-a[1],l=Math.hypot(tx,tz)||1,bx=BACH[i+1][0]-BACH[i][0],bz=BACH[i+1][1]-BACH[i][1],bl=Math.hypot(bx,bz)||1,sw=Math.max(.6,Math.abs(tx*bz-tz*bx)/(l*bl));
    BACHBR.push({x:p[0],z:p[1],rot:Math.atan2(-tz,tx),sw})}});
  for(let i=0;i<BACH.length-1;i++){const a=BACH[i],b=BACH[i+1],n=4;for(let k=0;k<n;k++){const p=[a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n],q=[a[0]+(b[0]-a[0])*(k+1)/n,a[1]+(b[1]-a[1])*(k+1)/n],mx=(p[0]+q[0])/2,mz=(p[1]+q[1])/2;
    if(BACHBR.some(m=>Math.hypot(mx-m.x,mz-m.z)<4.7/m.sw))continue;sperrLinie(p[0],p[1],q[0],q[1],BACHB/2+.2)}}
  /* Eisschollen und Steine am Ufer */
  for(let i=1;i<BACH.length-1;i++){const p=BACH[i],a=BACH[i-1],b=BACH[i+1],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/l,nz=(b[0]-a[0])/l;if(p[1]>158||p[1]<-188||BACHBR.some(m=>Math.hypot(p[0]-m.x,p[1]-m.z)<7))continue;
    if(nr()<.4){const o=(nr()-.5)*2.6;inst('fels',p[0]+nx*o,.1,p[1]+nz*o,.35+nr()*.5,.12,.3+nr()*.4,0xeef6ff,nr()*6)}
    [-1,1].forEach(s=>{if(nr()<.6){const o=s*(BACHB/2+.75+nr()*.4),x=p[0]+nx*o,z=p[1]+nz*o,g=.35+nr()*.35;inst('fels',x,.15,z,g,g*.75,g,0x8c93a4,nr()*6);inst('kugel',x,.15+g*.6,z,g*.85,g*.4,g*.8,0xf6f9ff,nr()*6)}})}
  BACHBR.forEach(m=>bruecke(m))}
function bruecke(m){const g=grp(m.x,0,m.z);g.rotation.y=m.rot;const L=(BACHB+6.4)/Math.max(.75,m.sw),h=L/2-.7;box(L,.14,5.4,HOLZ,0,.14,0,g).receiveShadow=true;for(let i=0;i<10;i++)box(.12,.06,5.3,HOLZ2,-L/2+.6+i*(L-1.2)/9,.22,0,g);
  const cs=Math.cos(m.rot),sn=Math.sin(m.rot),W=(x,z)=>[m.x+x*cs+z*sn,m.z-x*sn+z*cs];
  [-1,1].forEach(s=>{box(L-1,.18,.18,ROTW,0,1.15,s*2.8,g,true);box(L-1,.12,.14,SCHNEEW,0,1.3,s*2.8,g);for(let i=0;i<5;i++){const q=-h+i*h/2;cyl(.13,1.2,HOLZ2,q,.6,s*2.8,g);sph(.19,SCHNEEW,q,1.36,s*2.8,g,1,.7,1)}licht(.2,0xffe090,-h,1.65,s*2.8,g);licht(.2,0xffe090,h,1.65,s*2.8,g);const p=W(-h,s*2.8),q=W(h,s*2.8);sperrLinie(p[0],p[1],q[0],q[1],.1)})}
function kreisPlatz(x,z,r,mitte){scheibeW(r,.07,0x93694a,x,.045,z,scene);scheibeW(r-.6,.08,FARBEN.platz,x,.052,z,scene);
  if(mitte==null)return;cyl(1.5,.5,STEINW,x,.25,z,scene,true);cyl(1.38,.2,SCHNEEW,x,.55,z,scene);
  if(mitte===0){verdeck(tannchen(scene,x,z,3.8,.5,true),{f:.2})}else if(mitte===1){cyl(.14,3.4,DUNKELW,x,2,z,scene,true);licht(.42,0xffe28a,x,3.9,z,scene);cone(.6,.35,GRUENW,x,4.35,z,scene);for(let i=0;i<4;i++){const a=i*1.571+.3;rohr(scene,[x,2.9,z],[x+Math.cos(a)*1.1,3.3,z+Math.sin(a)*1.1],.05,DUNKELW);licht(.2,0xffc860,x+Math.cos(a)*1.1,3.2,z+Math.sin(a)*1.1,scene)}}
  else{const sm=schneemannBau(scene,x,z,0,1,mitte);sm.position.y=.55;verdeck(sm,{f:.25})}kreis(x,z,1.7)}
function etappe1(){
  const boden=new THREE.Mesh(new THREE.PlaneGeometry(1300,1300),mat(0xdbe6f6));boden.rotation.x=-Math.PI/2;boden.receiveShadow=true;scene.add(boden);
  hauptweg(5.4);
  WEGENETZ.forEach((p,i)=>weg(p,[4.2,3.8,4,3.4,3.6,4,3.6,3.4,4.4,3.8,4,3.6,3.6,3.4,3.4,3.2,3.2,3.4][i],null,.002+(i%5)*.0012));
  PLAETZE.forEach(p=>kreisPlatz(p[0],p[1],p[2],p[3]));
  /* Plätze am Hauptweg */
  [[86,7.5],[32,5.5],[-26,6.5],[-93,5],[-119,4.5]].forEach(q=>kreisPlatz(wegX(q[0]),q[0],q[1],null));
  weg([[0,TORZ+2],[0,TORZ-16]],6,FARBEN.platz);scheibeW(18,.09,FARBEN.platz,0,.05,FEST.z,scene);liegend(ring(13,.2,ROTW,0,.11,FEST.z,scene,0,56));
  bachBauen();
  torBauen();eingangBauen();festBauen()}
function bogenGirlande(g,x0,x1,y,durch,z,n){for(let i=0;i<=n;i++){const t=i/n,x=x0+(x1-x0)*t,yy=y-Math.sin(Math.PI*t)*durch;sph(.34,i%2?TANNE:TANNE2,x,yy,z,g);if(i%2===0)licht(.13,[0xffd34a,0xff5a4a,0x6ae06a,0x5ab4ff][(i/2)%4],x,yy-.34,z+.15,g)}}
function stangeGross(g,x,z,h,r){const n=Math.round(h/.62);for(let i=0;i<n;i++)cyl(r,h/n,i%2?SCHNEEW:ROTW,x,(i+.5)*h/n,z,g,true)}
/* ---------- Ausgang: Zuckerstangen-Tor mit Girlande und zwei Flügeln ---------- */
let TORKOPF=null;
function torBauen(){
  ausgang=(function(){const g=grp(0,0,TORZ);g.userData.keep=1;[-1,1].forEach(s=>{cyl(1.2,.5,STEINW,s*4.6,.25,0,g);stangeGross(g,s*4.6,0,6.4,.75);sph(.95,GOLDW,s*4.6,6.9,0,g)});
    const kp=grp(0,0,0,g);TORKOPF=kp;box(10.4,1.5,.6,GRUENW,0,6.1,0,kp,true);box(10.6,.35,.85,SCHNEEW,0,7,0,kp);bogenGirlande(kp,-4.4,4.4,5.2,.5,.35,14);
    const s=schildText('Ausgang','#fff6e0',4.8,1.2);s.position.set(0,6.1,.34);kp.add(s);vm(kp);
    const fl=[-1,1].map(s=>{const p=grp(s*4,0,0,g);box(3.85,3.4,.22,ROTW,s*-1.92,1.85,0,p,true);[.6,3.1].forEach(y=>box(3.6,.3,.3,GOLDW,s*-1.92,y,0,p));liegend(ring(.75,.16,GRUENW,s*-1.92,1.95,.2,p,0,18)).rotation.x=0;box(.5,.22,.1,GOLDW,s*-1.92,2.75,.25,p);return p});
    kreis(-4.6,TORZ,1.25);kreis(4.6,TORZ,1.25);return {g,fl,offen:0}})();
  /* Schneemauer mit Laternen entlang der Torlinie */
  for(let x=7;x<=180;x+=3.4)[-1,1].forEach(s=>{inst('kugel',s*x,.35,TORZ,2.1,.9+((x*7)%3)*.14,1.1,0xf2f6ff);if(Math.round(x/3.4)%3===0){inst('rund',s*x,1.2,TORZ,.12,2.4,.12,0x33343c);inst('hell',s*x,2.55,TORZ,.28,.32,.28,0xffe28a);inst('kugel',s*x,2.88,TORZ,.34,.18,.34,0xffffff)}})}
/* Spielname auf einem Schild: bis zu zwei Zeilen, die Schrift passt sich an */
function namensSchild(w,h){const c=document.createElement('canvas');c.width=900;c.height=200;const t=c.getContext('2d');t.fillStyle='#fff6d8';t.fillRect(0,0,900,200);t.strokeStyle='#8b5a2b';t.lineWidth=10;t.strokeRect(5,5,890,190);t.fillStyle='#4a2f12';t.textAlign='center';t.textBaseline='middle';
  const name=String(CONFIG.spielname),W=name.split(' '),setz=f=>{t.font='bold '+f+'px Andika,Arial,sans-serif'},breit=z=>Math.max(...z.map(q=>t.measureText(q).width));let best=null;
  const wahl=[[name]];for(let i=1;i<W.length;i++)wahl.push([W.slice(0,i).join(' '),W.slice(i).join(' ')]);
  wahl.forEach(z=>{let f=z.length>1?76:112;setz(f);while(f>20&&breit(z)>840){f-=2;setz(f)}if(!best||f>best.f)best={z,f}});setz(best.f);best.z.forEach((q,i)=>t.fillText(q,450,best.z.length>1?58+i*88:104,850));
  return new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c)}))}
/* ---------- Eingangsbogen: niedriges Namensband, vom Start aus gut zu lesen (beide Seiten); steht es vor der Figur, wird es ausgeblendet ---------- */
function eingangBauen(){const ez=136;
  [-1,1].forEach(s=>{const x=s*7.6;cyl(1.1,.5,STEINW,x,.25,ez,scene,true);stangeGross(scene,x,ez,4.4,.55);sph(.7,GOLDW,x,4.85,ez,scene);kreis(x,ez,1.15);laterneM(s*10.4,ez+2.5)});
  const bn=grp(0,0,ez);box(14.4,.28,.4,GRUENW,0,4.4,0,bn,true);box(8.7,2.05,.3,DUNKELROT,0,3.2,0,bn);const s=namensSchild(8.3,1.84);s.position.set(0,3.2,.17);bn.add(s);const s2=s.clone();s2.rotation.y=Math.PI;s2.position.z=-.17;bn.add(s2);
  for(let i=0;i<15;i++){sph(.24,i%2?TANNE:TANNE2,-7+i,4.6,0,bn);licht(.11,[0xffd34a,0xff5a4a,0x6ae06a,0x5ab4ff][i%4],-7+i,4.77,.08,bn)}verdeck(bn,{weg:1});
  /* Frieda begrüßt am Eingang */
  const w=grp(5.8,0,141.5);cyl(.7,1.1,HOLZ2,0,.55,0,w,true);cyl(.85,.2,SCHNEEW,0,1.18,0,w);const e=eule(w,1.25);e.g.position.y=1.2;e.g.rotation.y=-.45;leben(e.g,u=>{e.kopf.rotation.y=Math.sin(u*.8)*.6;e.fl[1].rotation.z=.25+Math.max(0,Math.sin(u*2.2))*1.5},0);vm(e.kopf);vm(e.fl[0]);vm(e.fl[1]);vm(e.g,e.kopf,e.fl[0],e.fl[1]);kreis(5.8,141.5,.95);
  winker(-6,141.6,.5,2);kreis(-6,141.6,.55);geschenkberg(scene,-9.5,143,1);kreis(-9.5,143,1.4);geschenkberg(scene,10.5,144,2);kreis(10.5,144,1.4)}
/* ==================== Figuren und Tiere ==================== */
/* Wintermütze und Schal */
function wintermuetze(m,f){const k=mesh(gHalb,f,0,.2,-.02,.57,.5,.58,m.kopf);k.userData.m=1;liegend(ring(.52,.09,SCHNEEW,0,.24,-.02,m.kopf,0,14));sph(.17,SCHNEEW,0,.78,-.02,m.kopf)}
function schal(m,f){liegend(ring(.3,.11,f,0,1.68,0,m.g,0,14));box(.2,.55,.12,f,.18,1.4,.24,m.g);box(.22,.1,.14,SCHNEEW,.18,1.12,.24,m.g)}
function SPIELERMODELL(m){const t=m.g.children.find(o=>o.isMesh&&o.geometry===gCyl),f=t&&t.material.color.getHex()===0xc8362a?0x2f7d46:0xc8362a;schal(m,f)}
/* Kind oder Besucherin in Winterkleidung */
function kind(par,k,s){const f=BUNT[((k%8)+8)%8],m=kindModell({jacke:f,hose:[0x34466e,0x4a4a58,0x5a3a2a][k%3],haut:HAUT[k%6],haar:HAARE[(k+2)%6],stil:STILE[(k+1)%6],rucksack:null},par||scene);wintermuetze(m,BUNT[(k+3)%8]);schal(m,BUNT[(k+5)%8]);m.g.scale.setScalar(s||1);sparsam(m.g);return m}
/* Wichtel: grün oder rot, spitze Mütze mit Goldkugel, spitze Ohren, Gürtel */
function wicht(par,k,s){const f=[GRUENW,ROTW,0x3c9a52,DUNKELROT,TUERKISW,0x6a4cb0][k%6],f2=k%2?GRUENW:ROTW,m=kindModell({jacke:f,hose:f2,haut:HAUT[k%6],haar:HAARE[(k+1)%6],stil:'kurz',rucksack:null},par||scene);
  const h=grp(0,.4,-.02,m.kopf);liegend(ring(.5,.1,SCHNEEW,0,0,0,h,0,14));cone(.46,.95,f2,0,.5,0,h).rotation.z=0;sph(.14,GOLDW,0,1.04,0,h);
  [-1,1].forEach(q=>{const o=cone(.14,.42,HAUT[k%6],q*.62,.02,0,m.kopf);o.rotation.z=-q*1.2});
  if(k%5===3){sph(.3,SCHNEEW,0,-.34,.3,m.kopf,1.2,.9,.7)}
  box(.72,.14,.34,HOLZ3,0,1,0,m.g);box(.18,.13,.08,GOLDW,0,1,.2,m.g);liegend(ring(.3,.08,SCHNEEW,0,1.73,0,m.g,0,14));
  m.g.scale.setScalar(s||.82);sparsam(m.g);return m}
/* kleine Kugeln und Mund bekommen gröbere Formen (spart Dreiecke) */
function sparsam(g){const klein=gK('kl',()=>new THREE.IcosahedronGeometry(1,0));g.traverse(m=>{if(!m.isMesh)return;if(m.geometry===gSph&&Math.max(m.scale.x,m.scale.y,m.scale.z)<.16)m.geometry=klein;else if(m.geometry.type==='TorusGeometry'&&m.geometry.parameters.radialSegments>4){const p=m.geometry.parameters;m.geometry=gK('sp'+p.radius+'_'+p.arc,()=>new THREE.TorusGeometry(p.radius,p.tube,3,8,p.arc))}});return g}
/* stehende Figur (fest) */
function steh(x,z,rot,k,s,par,w){const m=w===false?kind(par,k,s||1.15):wicht(par,k,s||.95);m.g.userData.figur=1;m.g.position.set(x,0,z);m.g.rotation.y=rot||0;return m}
/* arbeitende, winkende, singende Figur: art 'winkt' | 'haemmert' | 'ruehrt' | 'singt' | 'jubelt' */
function tun(x,z,rot,k,art,par,mensch,y,s){const w=grp(x,y||0,z,par);w.userData.figur=1;const m=mensch?kind(w,k,s||1.15):wicht(w,k,s||.95);w.rotation.y=rot||0;
  [m.kopf,m.al,m.ar,m.bl,m.br].forEach(ohneSchatten);vm(m.kopf);vm(m.al);vm(m.ar);vm(m.g,m.kopf,m.al,m.ar,m.bl,m.br);m.g.userData.frei=0;vmVerschm(w);
  if(art==='haemmert'){m.al.rotation.x=-.5}
  w.userData.keep=1;leben(w,t=>{if(art==='haemmert'){m.ar.rotation.x=-1-Math.abs(Math.sin(t*4))*1.1;m.kopf.rotation.x=.15}else if(art==='ruehrt'){m.ar.rotation.x=-1+Math.sin(t*4)*.3;m.ar.rotation.z=Math.cos(t*4)*.3;m.al.rotation.x=-.5}
    else if(art==='singt'){m.kopf.rotation.z=Math.sin(t*2.4)*.18;m.kopf.rotation.x=-.15-Math.abs(Math.sin(t*4.8))*.12;m.g.rotation.z=Math.sin(t*2.4)*.07;m.al.rotation.x=m.ar.rotation.x=-.7}
    else if(art==='jubelt'){m.ar.rotation.z=2.5+Math.sin(t*5)*.3;m.al.rotation.z=-2.5-Math.sin(t*5)*.3;w.position.y=(y||0)+Math.abs(Math.sin(t*3.2))*.35}
    else{m.ar.rotation.z=2.4+Math.sin(t*4.5)*.4;m.kopf.rotation.y=Math.sin(t*.7)*.4}});return w}
function winker(x,z,rot,k,par,mensch){return tun(x,z,rot,k,'winkt',par,mensch)}
/* spazierende Figur (schaut nach +x, läuft eine Bahn) */
function laeufer(B,v,ph,k){const w=grp(0,0,0);const mensch=k%3===0,m=mensch?kind(w,k,1.12):wicht(w,k,.95);m.g.rotation.y=Math.PI/2;ohneSchatten(w);vm(m.g,m.bl,m.br);m.g.userData.frei=0;fahren(w,B,v,ph,t=>{richtung(w,B,t*v+ph,.9,t,5);const q=Math.sin((t*v+ph)*2.6)*.65;m.bl.rotation.x=q;m.br.rotation.x=-q;w.position.y=Math.abs(Math.sin((t*v+ph)*2.6))*.08})}
/* Schnee-Eule Frieda: weiß mit dunklen Tupfen, großen gelben Augen, schwarzem Schnabel und rotem Schal; schaut nach +z */
function eule(par,s){const g=grp(0,0,0,par),W=0xfcfcff;g.scale.setScalar(s||1);sph(.62,W,0,.78,0,g,1,1.18,.9);sph(.42,0xe8ecf6,0,.7,.28,g,1,1.1,.7);
  [-1,1].forEach(q=>{sph(.14,ORANGEW,q*.24,.1,.22,g,1,.55,1.5);[-1,0,1].forEach(i=>sph(.045,DUNKELW,q*.24+i*.07,.07,.42,g))});sph(.22,W,0,.3,-.5,g,1.2,.6,1.6);
  for(let i=0;i<12;i++){const a=i*.55+1.8,y=.55+(i%4)*.17;sph(.05,0x4a4e5c,Math.sin(a)*.58,y,Math.cos(a)*.52,g,1.5,.7,1)}
  const kopf=grp(0,1.62,0,g);sph(.55,W,0,0,0,kopf,1.08,.94,.95);[-1,1].forEach(q=>{sph(.25,0xe6eaf4,q*.23,.02,.4,kopf,1,1,.45);sph(.17,GELBW,q*.22,.04,.5,kopf,1,1,.5);sph(.09,0x14100c,q*.22,.04,.58,kopf,1,1,.5);sph(.03,WEISSW,q*.19,.09,.63,kopf)});
  const sn=cone(.09,.24,DUNKELW,0,-.14,.55,kopf);sn.rotation.x=2.5;for(let i=0;i<7;i++){const a=i*.9;sph(.04,0x5a5e6c,Math.sin(a*2)*.3,.4+Math.cos(a)*.08,.12-i%3*.2,kopf,1.5,.6,1)}
  liegend(ring(.46,.12,ROTW,0,1.22,0,g,0,18));box(.2,.55,.12,ROTW,.22,.92,.55,g);box(.22,.1,.14,GOLDW,.22,.64,.56,g);
  const fl=[-1,1].map(q=>{const f=grp(q*.55,1.05,0,g);sph(.34,0xf0f2fa,q*.08,-.28,0,f,.4,1.35,.9);for(let i=0;i<4;i++)sph(.045,0x4a4e5c,q*.22,-.1-i*.17,(i%2?.1:-.08),f,.6,.7,1.4);return f});return{g,kopf,fl}}
/* Rentier (schaut nach +x). laeuft: Beine bewegen. */
function renn(par,x,z,dreh,s,o){o=o||{};const r=Wrentier(o.anim?{anim:[]}:null,par,x,z,dreh,{gr:s||1,fell:o.fell});return r}
/* lebendiges Rentier an einer Stelle: nickt und schaut sich um */
function tierR(par,x,z,dreh,s,k){const r=renn(par,x,z,dreh,s,{fell:[0x9a6a40,0x8a5a34,0xb08054,0x74482a][k%4]});[r.kopf,...r.beine].forEach(ohneSchatten);vm(r.kopf,...r.beine);r.g.userData.keep=1;leben(r.g,t=>{r.kopf.rotation.z=-Math.max(0,Math.sin(t*.8+k*2))*.5;r.kopf.rotation.y=Math.sin(t*.5+k)*.35});return r}
/* Husky: grau-weiß, spitze Ohren, blaue Augen, Ringelschwanz; schaut nach +x */
function husky(par,x,z,dreh,s,k,sitzt){const g=grp(x,0,z,par);g.rotation.y=dreh||0;g.scale.setScalar(s||1);const F=[0x6a707e,0x3c4048,0x8a7a6a,0x585e6c][(k||0)%4],W=0xf6f6fa;
  const r=grp(0,0,0,g);if(sitzt)r.rotation.z=.42;sph(.38,F,0,.66,0,r,1.55,.88,.82);sph(.27,W,.3,.57,0,r,1.2,.95,.92);
  const kopf=grp(.62,sitzt?1.38:1.02,0,g);sph(.27,F,0,0,0,kopf);sph(.2,W,.1,-.06,0,kopf,1,.85,1.15);sph(.12,W,.28,-.08,0,kopf,1.4,.8,.85);sph(.058,0x14100c,.45,-.05,0,kopf);
  [-1,1].forEach(q=>{sph(.05,0x4ab0f0,.23,.07,q*.12,kopf);sph(.022,0x101014,.275,.07,q*.123,kopf);const o=cone(.1,.24,F,-.03,.29,q*.15,kopf);o.rotation.x=q*.28;cone(.055,.14,0xe8a8a0,.02,.27,q*.15,kopf).rotation.x=q*.28});
  const beine=[[.38,.2],[.38,-.2],[-.36,.2],[-.36,-.2]].map((p,i)=>{const b=grp(p[0]+(sitzt&&i>1?.18:0),sitzt&&i>1?.3:.55,p[1],g);cyl(.085,sitzt&&i>1?.3:.5,i>1?F:W,0,sitzt&&i>1?-.14:-.25,0,b);sph(.11,W,.05,sitzt&&i>1?-.26:-.5,0,b,1.4,.6,1);return b});
  const sw=ring(.2,.085,F,-.62,sitzt?.45:.95,0,g,4.4,12);sph(.1,W,-.62+Math.cos(4.4)*.2,(sitzt?.45:.95)+Math.sin(4.4)*.2,0,g);sph(.19,sitzt?ROTW:BLAUW,.45,sitzt?1.02:.78,0,g,.5,.35,1.2);return{g,kopf,beine,r}}
/* Eisbär: cremeweiß, kleine runde Ohren, schwarze Nase; schaut nach +x */
function eisbaer(par,x,z,dreh,s){const g=grp(x,0,z,par);g.rotation.y=dreh||0;g.scale.setScalar(s||1);const F=0xf6efd8,F2=0xe6dcc0;
  sph(.85,F,-.1,1.15,0,g,1.5,.9,.85);sph(.7,F,-.8,1.2,0,g,.95,1,.95);sph(.16,F,-1.5,1.35,0,g);
  [[.75,.45],[.75,-.45],[-.85,.45],[-.85,-.45]].forEach(p=>{cyl(.27,.95,F2,p[0],.55,p[1],g,true);sph(.34,F,p[0]+.12,.16,p[1],g,1.35,.5,1);[-1,0,1].forEach(i=>sph(.05,0x2a2620,p[0]+.53,.1,p[1]+i*.13,g))});
  const kopf=grp(1.15,1.55,0,g);sph(.45,F,0,0,0,kopf,1.15,.95,.95);sph(.27,F2,.45,-.08,0,kopf,1.4,.8,.85);sph(.11,0x14100c,.84,-.04,0,kopf,.8,.8,1.1);box(.28,.03,.2,0x4a3a30,.68,-.22,0,kopf);
  [-1,1].forEach(q=>{sph(.06,0x14100c,.38,.16,q*.24,kopf);sph(.018,WEISSW,.43,.19,q*.25,kopf);sph(.14,F,-.1,.4,q*.3,kopf);sph(.075,0xd8b0a0,-.03,.4,q*.3,kopf,.5,1,1)});return{g,kopf}}
/* Robbe: grau mit Tupfen, großen Augen, Schnurrhaaren und Flossen; schaut nach +x */
function robbe(par,x,y,z,dreh,s,k){const g=grp(x,y,z,par);g.rotation.y=dreh||0;g.scale.setScalar(s||1);const F=[0x8a94a8,0x6c768c,0xb8bcc8,0x9a8e80][(k||0)%4];
  sph(.55,F,0,.46,0,g,1.9,.8,.9);sph(.4,F,-.85,.32,0,g,1.5,.65,.75);sph(.3,0xd8dce6,.3,.34,0,g,1.5,.8,1);[-1,1].forEach(q=>{const f=sph(.24,F,-1.5,.16,q*.24,g,1.3,.28,.8);f.rotation.y=q*.5;sph(.28,F,.35,.15,q*.55,g,.9,.28,1.2).rotation.y=-q*.4});
  for(let i=0;i<6;i++)sph(.09,0x5a6276,-.7+i*.24,.82-Math.abs(i-2.5)*.05,(i%2?.18:-.2),g,1.3,.4,1);
  const kopf=grp(.95,.85,0,g);sph(.38,F,0,0,0,kopf);sph(.2,0xe4e6ee,.28,-.1,0,kopf,.95,.75,1.25);sph(.08,0x14100c,.47,-.04,0,kopf);
  [-1,1].forEach(q=>{sph(.085,0x14100c,.3,.12,q*.17,kopf);sph(.028,WEISSW,.37,.16,q*.17,kopf);[-1,0,1].forEach(i=>{const h=box(.015,.015,.34,WEISSW,.4,-.09+i*.05,q*.32,kopf);h.rotation.x=q*i*.25})});return{g,kopf}}
function hase(par,x,z,dreh,f){const g=grp(x,0,z,par);g.rotation.y=dreh||0;f=f||0xb89878;sph(.3,f,0,.34,0,g,1.3,1,1);sph(.14,WEISSW,-.42,.4,0,g);sph(.21,f,.36,.66,0,g);[-1,1].forEach(q=>{sph(.065,f,.3,1.02,q*.1,g,.8,3.2,1);sph(.04,0xe8a0a0,.34,1.02,q*.1,g,.6,3,.8);sph(.04,0x14100c,.53,.72,q*.1,g);sph(.1,f,.18,.1,q*.18,g,1.8,.7,1)});sph(.045,0xd87880,.58,.62,0,g);return g}
function hoernchen(par,x,y,z,dreh){const g=grp(x,y,z,par);g.rotation.y=dreh||0;const f=0xc8642a;sph(.22,f,0,.3,0,g,1,1.25,.9);sph(.12,CREME,.14,.28,0,g,.8,1.2,1);sph(.17,f,.1,.65,0,g);[-1,1].forEach(q=>{cone(.05,.18,f,.04,.85,q*.09,g);sph(.032,0x14100c,.24,.69,q*.08,g);sph(.07,f,.1,.08,q*.12,g,1.7,.7,1)});sph(.03,0x14100c,.28,.62,0,g);sph(.17,f,-.28,.34,0,g,1,1.2,.8);sph(.21,f,-.36,.66,0,g,1,1.25,.75);sph(.13,0xd8783a,-.25,.9,0,g);sph(.07,HOLZ2,.28,.36,0,g);return g}
function reh(par,x,z,dreh,s){const g=grp(x,0,z,par);g.rotation.y=dreh||0;g.scale.setScalar(s||1);const f=0x9a6838;sph(.4,f,0,.95,0,g,1.55,.85,.75);sph(.18,CREME,-.58,1.02,0,g,.6,1,1);
  [[.42,.18],[.42,-.18],[-.4,.18],[-.4,-.18]].forEach(p=>{cyl(.065,.75,f,p[0],.4,p[1],g,true);cyl(.075,.1,DUNKELW,p[0],.06,p[1],g)});rohr(g,[.45,1.05,0],[.75,1.6,0],.13,f);
  const k=grp(.82,1.7,0,g);sph(.22,f,0,0,0,k,1.2,.95,.9);sph(.12,CREME,.22,-.06,0,k,1.4,.8,.85);sph(.055,0x14100c,.4,-.03,0,k);[-1,1].forEach(q=>{sph(.04,0x14100c,.15,.07,q*.16,k);const o=sph(.085,f,-.08,.27,q*.2,k,.7,1.9,.5);o.rotation.x=q*.5});return{g,kopf:k}}
const VOGELF=[[0x8a5a34,0xe8482a],[0x2f8ad8,0xffd23e],[0xd8402a,0xffe0c0],[0x2fa060,0xfff4d8]];
function vogel(par,x,y,z,k,s){const g=grp(x,y,z,par);g.scale.setScalar(s||1);const [f,b]=VOGELF[k%4];sph(.2,f,0,0,0,g,1.3,1,1);sph(.15,b,.08,-.05,0,g,1.1,1,1.12);sph(.15,f,.23,.14,0,g);sph(.07,b,.29,.09,0,g,1,.8,1.5);[-1,1].forEach(q=>{sph(.05,WEISSW,.31,.18,q*.09,g);sph(.028,0x14100c,.345,.18,q*.1,g)});cone(.05,.14,ORANGEW,.43,.12,0,g).rotation.z=-Math.PI/2;sph(.09,f,-.32,.05,0,g,1.8,.35,.8);return g}
/* Schneemann: drei Kugeln, Hut oder Mütze, Möhrennase, Kohleaugen, Schal, Astarme */
function schneemannBau(par,x,z,dreh,s,k){const g=grp(x,0,z,par);if(AKTC&&par===AKTC.g&&(s||1)>=.85)AKTC.V.push([g,{f:.25}]);g.rotation.y=dreh||0;g.scale.setScalar(s||1);const f=BUNT[(k+1)%8];sph(.85,WEISSW,0,.7,0,g,1,.95,1);sph(.6,WEISSW,0,1.75,0,g);sph(.43,WEISSW,0,2.55,0,g);
  [-1,1].forEach(q=>{sph(.06,DUNKELW,q*.15,2.68,.4,g);rohr(g,[q*.5,1.9,0],[q*1.25,2.3+(q>0?.2:-.15),.1],.05,HOLZ3);rohr(g,[q*1,2.15,.06],[q*1.12,2.5,.1],.035,HOLZ3)});cone(.09,.45,ORANGEW,0,2.52,.62,g).rotation.x=Math.PI/2;
  for(let i=-2;i<=2;i++)sph(.035,DUNKELW,i*.08,2.34+Math.abs(i)*.035,.41,g);[1.95,1.65,1.1].forEach((y,i)=>sph(.07,DUNKELW,0,y,i<2?.58:.82,g));liegend(ring(.42,.11,f,0,2.17,0,g,0,16));box(.22,.6,.12,f,.28,1.85,.52,g);
  if(k%3===0){cyl(.44,.07,DUNKELW,0,2.9,0,g);cyl(.28,.46,DUNKELW,0,3.14,0,g);cyl(.29,.1,f,0,2.98,0,g)}else if(k%3===1){cyl(.36,.4,f,0,3.0,0,g);sph(.14,WEISSW,0,3.28,0,g)}else{cone(.32,.6,f,0,3.16,0,g);liegend(ring(.3,.07,WEISSW,0,2.9,0,g,0,14))}return g}
/* ==================== Bauteile des Dorfes ==================== */
/* Ort: Gruppe in der Mitte, vorne (+z) zeigt nach Süden. Ein Stichweg führt zum nächsten Wegstück südlich davor. */
function stichweg(b,ende){const x0=b.x,z0=b.z,F=[x0,z0+ende],alle=netz().concat([hauptPunkte()]),R=b.R;let best=null,bd=1e9;
  alle.forEach(w=>w.forEach(a=>{const d=Math.hypot(a[0]-F[0],a[1]-F[1]),sued=a[1]-(z0+R*.55);const wert=d+(sued<0?-sued*3+14:0);if(wert>=bd)return;
    if(BACHP.some((p,i)=>i&&schnitt(a,F,BACHP[i-1],p)))return;if(EXTRAZONEN.some(e=>e!==b&&[.2,.4,.6,.8].some(t=>Math.hypot(a[0]+(F[0]-a[0])*t-e.x,a[1]+(F[1]-a[1])*t-e.z)<e.R)))return;bd=wert;best=a}));
  if(!best)return;const q=((Math.abs(x0*7+z0*3)|0)%2?1:-1)*Math.min(3.2,bd*.12);
  if(b.eigen){weg(b.eigen.concat([F]),3.2,null,.008);return}
  if(b.gerade){weg([best,[x0,Math.max(F[1]+5,best[1]-6)],[x0,F[1]+2.5],F],3.2,null,.008);return}
  if(best[1]>F[1]+5)weg([best,[(best[0]+x0)/2+q,(best[1]+F[1])/2+1],[x0+q*.2,F[1]+3],F],3.2,null,.008);
  else{const s=best[0]<x0?-1:1;weg([best,[(best[0]+x0+s*R*.7)/2,Math.max(best[1],F[1]+4)+1],[x0+s*2.5,F[1]+4],F],3.2,null,.008)}}
let AKTC=null; /* Ort, der gerade gebaut wird: große Deko meldet sich zur Durchsicht an */
function O(name,fn,o){o=o||{};const b=ZN(name);if(!b)throw new Error('Ort fehlt: '+name);b.gerade=o.gerade;b.eigen=o.weg;
  const x0=b.x,z0=b.z,ende=o.ende==null?4:o.ende;
  const g=grp(x0,0,z0);
  stichweg(b,ende);
  if(o.platz!==0)scheibeW(o.platz||b.R-1.5,.04,o.farbe||0xc8b4a0,x0,.022,z0,scene);
  const W=(x,z)=>[x0+x,z0+z];
  const c={g,b,x0,z0,W,V:[],K:(x,z,r)=>kreis(x0+x,z0+z,r),S:(x,z,w,t,rot)=>sperrKasten(x0+x,z0+z,w,t,rot||0),L:(a,b2,c2,d2,r)=>sperrLinie(x0+a,z0+b2,x0+c2,z0+d2,r||.2),weg:P=>P.map(p=>W(p[0],p[1]))};
  AKTC=c;fn(c,g);AKTC=null;c.V.forEach(q=>verdeck(q[0],q[1]));if(c.wand){durchsicht(c,c.wand[0],c.wand[1]);if(c.wandF)DS[DS.length-1].f=c.wandF;DS[DS.length-1].nach=1.6}}
/* dreieckiger Giebel und Dach mit Schnee: First in x-Richtung (quer=false) */
const gGiebel=(()=>{const s=new THREE.Shape();s.moveTo(-.5,0);s.lineTo(.5,0);s.lineTo(0,1);s.closePath();const q=new THREE.ExtrudeGeometry(s,{depth:1,bevelEnabled:false});q.translate(0,0,-.5);return q})();
function giebel(w,h,d,c,x,y,z,par){const m=teilG(gGiebel,c,x,y,z,w,h,d,par,true);return m}
/* Satteldach mit Giebel nach vorn (+z) und hinten, Breite w, Höhe h, Tiefe t, Unterkante y */
function dach(g,x,y,z,w,t,h,farbe,wand){giebel(w,h,t-.2,wand,x,y,z,g);const a=Math.atan2(h,w/2),l=Math.hypot(h,w/2)+.45;
  [-1,1].forEach(s=>{const p=grp(x+s*w/4+s*.1,y+h/2+.02,z,g);p.rotation.z=-s*a;box(l,.18,t+.5,farbe,0,.05,0,p,true);box(l*.8,.16,t+.62,SCHNEEW,-s*l*.1,.2,0,p);for(let i=0;i<Math.floor(t/.7);i++)sph(.14,SCHNEEW,s*l*.46,.05,-t/2+.35+i*.7,p,1,1.2,1.6)});
  cyl(.2,t+.7,SCHNEEW,x,y+h+.14,z,g).rotation.x=Math.PI/2}
/* leuchtendes Fenster auf einer Wand, die nach +z zeigt */
function fenster(g,x,y,z,w,h,rahmen){box(w+.22,h+.22,.1,rahmen||SCHNEEW,x,y,z+.02,g);lbox(w,h,.08,0xffd870,x,y,z+.07,g);box(w,.08,.08,rahmen||SCHNEEW,x,y,z+.12,g);box(w+.35,.14,.26,SCHNEEW,x,y-h/2-.16,z+.14,g)}
function tuer(g,x,z,farbe,w,h){w=w||1.5;h=h||2.4;box(w+.3,h+.16,.1,SCHNEEW,x,(h+.16)/2,z+.02,g);box(w,h,.14,farbe,x,h/2,z+.05,g);sph(.09,GOLDW,x+w*.28,h*.45,z+.16,g);liegend(ring(w*.22,.09,TANNE2,x,h*.72,z+.15,g,0,14)).rotation.x=0;sph(.08,ROTW,x,h*.72-w*.22,z+.2,g)}
const RAUCH=[]; /* Schornsteine für den Rauch (Weltkoordinaten) */
function schornstein(g,x,y,z){box(.6,1.5,.6,0x9a4a3a,x,y,z,g,true);box(.76,.2,.76,SCHNEEW,x,y+.82,z,g);g.updateMatrixWorld(true);const p=new THREE.Vector3(x,y+1,z).applyMatrix4(g.matrixWorld);RAUCH.push([p.x,p.y,p.z])}
/* Häuschen: Breite w, Höhe h, Tiefe t; Mitte (x,z) im Ort c; Tür und Fenster vorn, Fenster seitlich und hinten */
function hausW(c,x,z,w,h,t,farbe,dachf,o){o=o||{};const g=grp(x,0,z,o.par||c.g);box(w+.2,.35,t+.2,STEINW,0,.17,0,g);box(w,h,t,farbe,0,h/2,0,g,true);dach(g,0,h,0,w,t,o.dh||w*.34,dachf,farbe);
  [-1,1].forEach(a=>[-1,1].forEach(b=>box(.24,h,.24,SCHNEEW,a*w/2,h/2,b*t/2,g)));
  const f=grp(0,0,t/2,g);if(o.tuer!==false)tuer(f,o.tx||0,0,o.tf||DUNKELROT,o.tb,o.th);
  const fx=w/2-1.15;if(fx>=1.2){fenster(f,-fx,Math.min(1.6,h*.55),0,1.1,1.05);fenster(f,fx,Math.min(1.6,h*.55),0,1.1,1.05)}if(h>4.4){fenster(f,-w*.25,h-1.15,0,1,1);fenster(f,w*.25,h-1.15,0,1,1)}
  lbox(.6,.6,.08,0xffd870,0,h+(o.dh||w*.34)*.36,t/2-.02,g);
  [-1,1].forEach(s=>{const q=grp(s*w/2,0,0,g);q.rotation.y=s*Math.PI/2;fenster(q,0,Math.min(1.6,h*.55),0,1,1)});const r=grp(0,0,-t/2,g);r.rotation.y=Math.PI;fenster(r,-w*.22,Math.min(1.6,h*.55),0,1,1);fenster(r,w*.22,Math.min(1.6,h*.55),0,1,1);
  if(o.rauch!==false)schornstein(g,w*.26,h+(o.dh||w*.34)*.75,-t*.18);
  for(let i=0;i<Math.floor(w/.7);i++)licht(.09,[0xffd34a,0xff5a4a,0x6ae06a,0x5ab4ff][i%4],-w/2+.4+i*.7,h-.08-(i%2)*.08,t/2+.2,g);
  if(!o.par){c.S(x,z,w+.3,t+.3);c.V.push([g,{f:.16}])}return g}
/* offene Halle: Boden, Rückwand, niedrige Seitenwände, Satteldach nur über dem hinteren Streifen (vorn offen) */
function halleW(c,w,t,z,farbe,dachf,h){const g=c.g;h=h||3.8;const zh=z-t/2;c.wand=[zh-1.2,zh+2.3];
  box(w,.12,t,0xb08458,0,.08,z,g).receiveShadow=true;for(let i=1;i<w/1.6;i++)box(.06,.02,t,HOLZ2,-w/2+i*1.6,.15,z,g);
  box(w,h,.4,farbe,0,h/2,zh,g,true);dach(g,0,h,zh+.5,w,2.4,w*.17,dachf,farbe);
  [-1,1].forEach(s=>{box(.45,1.25,t*.6,farbe,s*w/2,.62,zh+t*.3,g,true);box(.65,.2,t*.6,SCHNEEW,s*w/2,1.35,zh+t*.3,g);cyl(.2,h,HOLZ2,s*w/2,h/2,zh+1.6,g,true);licht(.22,0xffe28a,s*w/2,h-.5,zh+1.95,g);c.L(s*w/2,zh,s*w/2,zh+t*.6)});
  c.S(0,zh,w+.4,.6);for(let i=0;i<Math.floor(w/4);i++){const x=-w/2+2.4+i*4;fenster(g,x,h*.62,zh+.2,1.2,1.1)}
  const q=grp(0,0,zh-.2,g);q.rotation.y=Math.PI;tuer(q,-w*.28,0,DUNKELROT);fenster(q,w*.08,h*.55,0,1.1,1);fenster(q,w*.32,h*.55,0,1.1,1);
  bogenGirlande(g,-w/2+.3,w/2-.3,h+.1,.45,zh+1.75,Math.round(w*.9))}
/* Marktstand: Holztheke, zwei Pfosten, gestreiftes Dach, Verkäufer-Wichtel; vorn +z */
function stand(c,x,z,f1,f2,k,waren){const g=grp(x,0,z,c.g);box(5,1.15,1.3,HOLZ,0,.58,.5,g,true);box(5.2,.14,1.5,HELLHOLZ,0,1.2,.5,g);box(5,.5,.1,f1,0,.55,1.18,g);for(let i=0;i<6;i++)sph(.12,SCHNEEW,-2.1+i*.84,.78,1.24,g,1.4,.7,.5);
  box(5,2.9,.25,HOLZ2,0,1.45,-1.35,g,true);[-2.4,2.4].forEach(a=>{cyl(.13,3.1,HOLZ2,a,1.55,1,g,true)});
  for(let i=0;i<8;i++){const q=grp(-2.45+i*.7,3.28,-.1,g);q.rotation.x=.2;box(.7,.16,3.2,i%2?f2:f1,0,0,0,q,true);cyl(.35,.12,i%2?f2:f1,0,-.02,1.62,q).rotation.x=Math.PI/2}box(5.6,.22,1.6,SCHNEEW,0,3.72,-.85,g).rotation.x=.2;
  for(let i=0;i<9;i++)licht(.1,[0xffd34a,0xff5a4a,0x6ae06a,0x5ab4ff][i%4],-2.2+i*.55,2.86-(i%2)*.1,1.55,g);
  const v=tun(0,-.55,0,k,k%2?'winkt':'ruehrt',g,false,0,.9);if(waren)waren(g);c.S(x,z,5.4,3.1);c.V.push([g,{f:.2}]);return g}
/* ==================== kleine Dinge ==================== */
function laterneM(x,z,par){const g=grp(x,0,z,par);cyl(.12,2.9,DUNKELW,0,1.45,0,g,true);cyl(.3,.2,DUNKELW,0,.1,0,g);lbox(.5,.6,.5,0xffe28a,0,3.15,0,g);box(.62,.1,.62,DUNKELW,0,2.82,0,g);cone(.52,.35,DUNKELW,0,3.62,0,g).rotation.y=Math.PI/4;sph(.28,SCHNEEW,0,3.72,0,g,1.2,.5,1.2);liegend(ring(.24,.08,ROTW,0,2.5,0,g,0,12));if(!par)kreis(x,z,.35);return g}
function bank(g,x,z,rot,farbe){const b=grp(x,0,z,g);b.rotation.y=rot||0;box(2.3,.16,.75,farbe||ROTW,0,.62,0,b,true);box(2.3,.55,.14,farbe||ROTW,0,1.08,-.34,b);[-.95,.95].forEach(q=>box(.16,.62,.7,DUNKELW,q,.31,0,b));box(2.3,.1,.2,SCHNEEW,0,1.42,-.34,b);return b}
function rodel(par,x,z,rot,f,y){const g=grp(x,y||0,z,par);g.rotation.y=rot||0;[-.35,.35].forEach(s=>{box(1.7,.09,.09,GOLDW,0,.08,s,g);rohr(g,[.85,.08,s],[1.15,.45,s],.05,GOLDW);[-.55,.4].forEach(q=>box(.1,.35,.08,HOLZ2,q,.25,s,g))});for(let i=-1;i<=1;i++)box(1.6,.08,.2,f||ROTW,-.05,.45,i*.27,g,true);return g}
function geschenkberg(par,x,z,k){const g=grp(x,0,z,par);[[0,0,0,1.1],[1,0,.35,.75],[-.85,0,.55,.65],[.1,1.1,0,.6],[-.5,0,-.7,.8]].forEach((p,i)=>Wgeschenk(g,p[0],p[1],p[2],p[3],p[3]*.85,p[3]*.9,BUNT[(k+i*3)%8],i%2?W_GOLD:W_WEISS,i*.5));return g}
function kisteH(c,x,z,rot,s,y){s=s||1;const k=grp(x,y||0,z,c.g||c);k.rotation.y=rot||0;k.scale.setScalar(s);box(1.2,.9,1,HOLZ,0,.45,0,k,true);box(1.26,.14,1.06,HELLHOLZ,0,.82,0,k);box(1.26,.14,1.06,HELLHOLZ,0,.12,0,k);return k}
function fass(g,x,z,farbe,s){s=s||1;cyl(.55*s,1.2*s,farbe,x,.6*s,z,g,true);[.2,1].forEach(y=>cyl(.58*s,.1,DUNKELW,x,y*s,z,g));cyl(.5*s,.08,SCHNEEW,x,1.24*s,z,g)}
function tisch(g,x,z,r,farbe){cyl(r,.14,farbe||HELLHOLZ,x,1,z,g,true);cyl(.13,1,HOLZ2,x,.5,z,g);cyl(r*.55,.08,HOLZ3,x,.05,z,g)}
function hocker(g,x,z,farbe){cyl(.36,.18,farbe||ROTW,x,.62,z,g,true);cyl(.11,.55,HOLZ2,x,.3,z,g)}
function tasse(g,x,y,z,f){cyl(.17,.3,f,x,y+.15,z,g);cyl(.14,.04,0x6a3a20,x,y+.31,z,g);liegend(ring(.1,.035,f,x+.2,y+.16,z,g,0,10)).rotation.x=0}
function holzzaun(c,P){for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(l/2.2)),an=Math.atan2(-(b[1]-a[1]),b[0]-a[0]),g=c.g;
  for(let k=0;k<=n;k++){const x=a[0]+(b[0]-a[0])*k/n,z=a[1]+(b[1]-a[1])*k/n;cyl(.13,1.25,HOLZ2,x,.62,z,g,true);sph(.17,SCHNEEW,x,1.3,z,g,1,.65,1)}
  [.5,.98].forEach(y=>{box(l,.12,.1,HOLZ,(a[0]+b[0])/2,y,(a[1]+b[1])/2,g).rotation.y=an});c.L(a[0],a[1],b[0],b[1])}}
/* runder Zaun um eine Fläche mit Lücke vorn (halber Winkel luecke) */
function zaunBogen(c,cx,cz,rx,rz,luecke,n){const P=[];for(let i=0;i<=n;i++){const a=Math.PI/2+luecke+(Math.PI*2-2*luecke)*i/n;P.push([cx+Math.cos(a)*rx,cz+Math.sin(a)*rz])}holzzaun(c,P)}
/* kleine Tanne aus Einzelteilen (für Plätze und Töpfe), ohne Sternspitze */
function tannchen(par,x,z,h,y,deko){const g=grp(x,y||0,z,par);cyl(h*.05,h*.2,STAMM,0,h*.1,0,g);[[.34,.42,.16],[.26,.36,.4],[.18,.32,.62]].forEach((l,i)=>{cone(h*l[0],h*l[1],i%2?TANNE2:TANNE,0,h*(l[2]+l[1]/2),0,g,true);cone(h*l[0]*.52,h*l[1]*.46,SCHNEEW,0,h*(l[2]+l[1]*.8),0,g);
    if(deko)for(let j=0;j<5-i;j++){const a=j*6.283/(5-i)+i;licht(h*.028,[0xffd34a,0xff5a4a,0x6ae06a,0x5ab4ff][(i+j)%4],Math.cos(a)*h*l[0]*.76,h*(l[2]+.1),Math.sin(a)*h*l[0]*.76,g)}});sph(h*.06,deko?GOLDW:SCHNEEW,0,h*.96,0,g);if(AKTC&&par===AKTC.g&&h>=3.4)AKTC.V.push([g,{f:.2}]);return g}
function felsK(x,z,r,par,f){const m=teilG(gK('dode',()=>new THREE.DodecahedronGeometry(1,0)),f||0x8a92a8,x,r*.5,z,r*1.15,r*.85,r,par||scene,true);m.rotation.set(nr()*.4,nr()*6,nr()*.3);return m}
/* Durchsicht für ganze Bauten: Steht der Bau (Gruppe mit Fußpunkt am Boden) zwischen Kamera und Spielfigur,
   wird er niedrig (f) oder ausgeblendet (weg). Die Gruppe bekommt eigene verschmolzene Teile. */
function verdeck(o,opt){opt=opt||{};o.userData.keep=1;o.updateWorldMatrix(true,true);const k=[],alles=new THREE.Box3().setFromObject(o);
  o.traverse(m=>{if(!m.isMesh)return;const b=new THREE.Box3().setFromObject(m);if(b.max.y>1.2&&Math.max(b.max.x-b.min.x,b.max.y-b.min.y,b.max.z-b.min.z)>.45)k.push(b);let frei=false;for(let q=m;q&&q!==o;q=q.parent)if(q.userData.anim||q.userData.keep||q.userData.frei)frei=true;if(!frei&&m.material.isMeshLambertMaterial&&!m.material.transparent)m.castShadow=true});
  vm(o);DS.push({o,k,x:(alles.min.x+alles.max.x)/2,z:(alles.min.z+alles.max.z)/2,weg:opt.weg,f:opt.f,kam:opt.kam,bis:0})}
/* ==================== Orte: Ankunft und Dorfplatz ==================== */
/* Dampfzug: fährt auf dem Gleis westlich des Hauptwegs hin und her und hält am Bahnsteig */
const GLEISZ=130;
function ortBahnhof(){O('Nordpol-Bahnhof mit Dampfzug',(c,g)=>{
  /* Bahnsteig am Gleis, Bahnhofsgebäude mit Vordach und Uhr */
  box(20,.06,5,0xa89c92,0,.05,9.6,g).receiveShadow=true;box(20,.03,.35,GELBW,0,.09,11.85,g);
  hausW(c,0,-1.5,11,4.4,6.4,0xb8503a,0x2a4a7a,{dh:2.6,tf:GRUENW,tb:2});
  const vd=grp(0,0,0,g);c.V.push([vd,{f:.18}]);box(14,.22,3.4,0x2a4a7a,0,3.5,3.3,vd,true).rotation.x=.14;box(14,.16,2.4,SCHNEEW,0,3.75,2.8,vd).rotation.x=.14;[-6.6,6.6].forEach(x=>{cyl(.17,3.3,HOLZ2,x,1.65,4.6,vd,true);c.K(x,4.6,.3)});bogenGirlande(vd,-6.4,6.4,3.2,.4,5,12);
  uhr(g,0,5.45,1.9,.75);
  [[-4.6,4.2],[4.6,4.2]].forEach(p=>{bank(g,p[0],p[1],0,GRUENW);c.S(p[0],p[1],2.4,.9)});
  kisteH(c,-8.6,3.5,.2);kisteH(c,-8.2,3.4,-.3,.75,.92);c.S(-8.5,3.4,1.8,1.4);
  [[8,3.4,ROTW],[8.9,3.7,BLAUW],[8.4,3,GRUENW]].forEach((p,i)=>{box(.9,.6,.45,p[2],p[0],i===2?.95:.32,p[1],g,true);box(.3,.12,.1,HOLZ3,p[0],i===2?1.3:.67,p[1],g)});c.S(8.4,3.4,2,1.1);
  const s=steh(-6.2,7.4,.1,1,1.1,g);box(.1,.9,.1,HOLZ2,-5.5,1.5,7.6,g);cyl(.36,.1,GRUENW,-5.5,2.1,7.6,g).rotation.x=Math.PI/2;c.K(-6.2,7.4,.55);
  winker(3.4,8.2,-.2,4,g,true);winker(6.8,8.4,.3,6,g,true);c.K(3.4,8.2,.5);c.K(6.8,8.4,.5);
  [-9.5,9.5].forEach(x=>{laterneM(x,8,g);c.K(x,8,.35)})},{ende:3,platz:11,weg:[[-15,151],[-25,140],[-26.5,128],[-31,123],[-43,121],[-55,119.5]]});
  /* Gleis: Schwellen und Schienen (man kann darüber laufen) */
  for(let x=-162;x<=-32;x+=1.3){inst('box',x,.07,GLEISZ,.55,.08,3.1,0x6a4a30);if(Math.round(x/1.3)%2)inst('kugel',x,.04,GLEISZ+(x%3?1.9:-1.9),.5,.12,.4,0xa8b0c4)}
  [-.95,.95].forEach(q=>{inst('box',-97,.16,GLEISZ+q,131,.1,.14,0x5a6070)});
  [-31,-162.4].forEach(x=>{const p=grp(x,0,GLEISZ);box(.4,.9,3.2,ROTW,0,.45,0,p,true);box(.46,.24,3.3,SCHNEEW,0,.78,0,p);[-.9,.9].forEach(z=>licht(.2,0xffd060,0,1.15,z,p));kreis(x,GLEISZ-1,.8);kreis(x,GLEISZ+1,.8)});
  /* Bahnübergänge: Holzbohlen zwischen und neben den Schienen, rot-weiße Pfosten */
  netz().forEach(w=>{for(let k=0;k<w.length-1;k++){const p=schnitt(w[k],w[k+1],[-162,GLEISZ],[-31,GLEISZ]);if(!p)continue;for(let i=-5;i<=5;i++){const x=p[0]+i*.56;[0,-1.45,1.45].forEach(dz=>inst('box',x,.19,GLEISZ+dz,.5,.07,dz?.7:1.6,i%2?0xa06a38:0x8c5a2e))}
    const dx2=w[k+1][0]-w[k][0],dz2=w[k+1][1]-w[k][1],tl=Math.hypot(dx2,dz2)||1,tx=dx2/tl,tz=dz2/tl,a=Math.min(4,2.5/Math.max(.4,Math.abs(tz)));[-1,1].forEach(q=>[-1,1].forEach(r=>{const x=p[0]+tx*a*r-tz*3.5*q,z=p[1]+tz*a*r+tx*3.5*q;for(let j=0;j<4;j++)inst('rund',x,.2+j*.4,z,.13,.4,.13,j%2?0xffffff:0xd02a22);inst('hell',x,1.8,z,.17,.17,.17,0xffd060);kreis(x,z,.2)}))}});
  dampfzug()}
function uhr(g,x,y,z,r,beweg){const u=grp(x,y,z,g);cyl(r*1.18,.16,GOLDW,0,0,-.04,u).rotation.x=Math.PI/2;lscheibe(r,.1,0xfff8e0,0,0,.03,u).rotation.x=Math.PI/2;for(let i=0;i<12;i++){const a=i*Math.PI/6;box(r*.08,r*(i%3?.1:.2),.04,DUNKELW,Math.sin(a)*r*.8,Math.cos(a)*r*.8,.1,u).rotation.z=-a}
  const z1=grp(0,0,.13,u);box(r*.1,r*.5,.04,DUNKELW,0,r*.22,0,z1);const z2=grp(0,0,.17,u);box(r*.07,r*.75,.04,ROTW,0,r*.34,0,z2);sph(r*.09,GOLDW,0,0,.2,u);z1.rotation.z=-1;z2.rotation.z=.9;vm(z1);vm(z2);u.userData.figur=0;leben(z1,t=>{z1.rotation.z=-1-t*.02});leben(z2,t=>{z2.rotation.z=.9-t*.24});return u}
function rad(g,x,y,z,r,f){const w=grp(x,y,z,g);cyl(r,.22,DUNKELW,0,0,0,w).rotation.x=Math.PI/2;cyl(r*.65,.25,f||ROTW,0,0,0,w).rotation.x=Math.PI/2;cyl(r*.18,.3,GOLDW,0,0,0,w).rotation.x=Math.PI/2;box(r*1.2,.09,.27,GOLDW,0,0,0,w);return w}
function dampfzug(){
  const zug=grp(-52,0,GLEISZ);zug.userData.keep=1;const teileZ=[];
  /* Lokomotive an der Ostseite (Spitze nach +x) */
  const l=grp(0,0,0,zug);box(7.6,.5,2,DUNKELW,0,.95,0,l,true);const kessel=cyl(1,4.6,0x1f6e48,1.2,2.1,0,l,true);kessel.rotation.z=Math.PI/2;[-.5,.9,2.3,3.3].forEach(x=>{const r=ring(1.02,.08,GOLDW,x,2.1,0,l,0,18);r.rotation.y=Math.PI/2});cyl(.8,.2,DUNKELW,3.55,2.1,0,l).rotation.z=Math.PI/2;sph(.25,GOLDW,3.7,2.1,0,l);lscheibe(.28,.1,0xfff2a0,3.72,2.75,0,l).rotation.z=Math.PI/2;
  cyl(.32,1.1,DUNKELW,2.6,3.5,0,l,true);cyl(.52,.35,ROTW,2.6,4.1,0,l);sph(.45,GOLDW,.8,3.1,0,l,1,.8,1);
  box(2.4,2.5,2.2,ROTW,-2.4,2.45,0,l,true);box(2.9,.25,2.6,DUNKELW,-2.4,3.85,0,l);box(2.5,.2,2.2,SCHNEEW,-2.4,4.06,0,l);[-1,1].forEach(s=>{lbox(1.2,.9,.06,0xffd870,-2.35,3,s*1.12,l);box(7.7,.12,.1,GOLDW,0,1.22,s*1.02,l)});
  const kuh=cone(1.1,1.1,ROTW,4.35,.75,0,l);kuh.rotation.z=-Math.PI/2;kuh.scale.set(.75,1.1,1);const f=tun(-2.3,1.3,0,3,'winkt',l,false,1.4,.75);
  [-2.6,-.9,.8].forEach(x=>[-1,1].forEach(s=>rad(l,x,.8,s*1.05,.72)));[2.4,3.4].forEach(x=>[-1,1].forEach(s=>rad(l,x,.5,s*1.05,.42)));
  /* Wagen: Kohlentender, Personenwagen, Geschenkewagen */
  let x=-6.3;const t=grp(x,0,0,zug);box(3.4,.4,2,DUNKELW,0,.95,0,t);box(3.2,1.3,2,0x1f6e48,0,1.8,0,t,true);box(3.3,.14,2.1,GOLDW,0,2.5,0,t);for(let i=0;i<9;i++)sph(.45,0x2a2a30,-1.1+(i%3)*1.1,2.55,-.5+Math.floor(i/3)*.5,t,1,.7,1);[-1.1,1.1].forEach(q=>[-1,1].forEach(s=>rad(t,q,.6,s*1.05,.52)));
  [[-11.4,ROTW],[-18,0x2f6cc0]].forEach((q,i)=>{const w=grp(q[0],0,0,zug);box(5.8,.4,2,DUNKELW,0,.95,0,w);box(5.6,2.1,2.15,q[1],0,2.2,0,w,true);box(5.9,.3,2.45,DUNKELW,0,3.38,0,w);box(5.6,.22,2.1,SCHNEEW,0,3.6,0,w);[-1,1].forEach(s=>{for(let k=0;k<4;k++){lbox(.85,.85,.06,0xffd870,-2+k*1.33,2.5,s*1.09,w);if((k+i)%2===0)sph(.24,HAUT[(k+i)%6],-2+k*1.33,2.35,s*1.1,w,1,1,.3),sph(.24,BUNT[(k+2)%8],-2+k*1.33,2.58,s*1.1,w,1.1,.6,.32)}box(5.7,.14,.06,GOLDW,0,1.7,s*1.1,w)});[-2,2].forEach(a=>[-1,1].forEach(s=>rad(w,a,.6,s*1.05,.52,GOLDW)));box(1,.14,.2,DUNKELW,3.1,1,0,w)});
  const gw=grp(-24.2,0,0,zug);box(5,.5,2.1,0x1f6e48,0,1.05,0,gw,true);[-1,1].forEach(s=>box(5,.6,.14,0x1f6e48,0,1.55,s*.98,gw));[[-1.6,0,1.1],[-.3,.2,.9],[1,-.15,1.2],[1.9,.4,.6],[-.9,-.4,.7]].forEach((p,i)=>Wgeschenk(gw,p[0],1.3,p[1],p[2],p[2],p[2]*.9,BUNT[i],W_GOLD,i));[-1.7,1.7].forEach(a=>[-1,1].forEach(s=>rad(gw,a,.6,s*1.05,.52,GOLDW)));
  ohneSchatten(zug);vmVerschm(zug);
  /* Fahrplan: Halt am Bahnhof, nach Westen, Halt, zurück */
  const xHalt=-50,xWest=-82,D=14,W=7,per=2*(D+W);const weich=u=>u*u*(3-2*u);
  const pos=t2=>{const u=(t2+W*.6)%per;if(u<W)return xHalt;if(u<W+D)return xHalt+(xWest-xHalt)*weich((u-W)/D);if(u<2*W+D)return xWest;return xWest+(xHalt-xWest)*weich((u-2*W-D)/D)};
  leben(zug,t2=>{zug.position.x=pos(t2)},0);
  /* Dampf aus dem Schornstein */
  RAUCH.push({o:zug,x:2.6,y:4.4,z:0,stark:1})}
function ortUhr(){O('Uhrenturm',(c,g0)=>{const g=grp(0,0,0,g0);c.V.push([g,{f:.12}]);
  box(6.4,.7,6.4,STEINW,0,.35,-2,g,true);box(6.6,.2,6.6,SCHNEEW,0,.78,-2,g);box(4.6,9,4.6,0xc06848,0,5.2,-2,g,true);[-1,1].forEach(a=>[-1,1].forEach(b=>box(.45,9,.45,CREME,a*2.3,5.2,-2+b*2.3,g)));[3.6,7].forEach(y=>box(5,.3,5,SCHNEEW,0,y,-2,g));
  tuer(g,0,.32,GRUENW,1.7,2.7);fenster(g,0,5.3,.3,1.3,1.6);
  uhr(g,0,8.5,.34,1.4);[[2.34,Math.PI/2],[-2.34,-Math.PI/2]].forEach(q=>{const s=grp(q[0],8.5,-2,g);s.rotation.y=q[1];uhr(s,0,0,0,1.4)});
  [-1,1].forEach(a=>[-1,1].forEach(b=>cyl(.2,2,CREME,a*1.9,10.7,-2+b*1.9,g,true)));box(5,.3,5,CREME,0,11.8,-2,g);
  const gl=grp(0,11.6,-2,g);cyl(.55,.7,GOLDW,0,-.8,0,gl);sph(.55,GOLDW,0,-.45,0,gl,1,.8,1);cyl(.72,.16,GOLDW,0,-1.16,0,gl);sph(.16,DUNKELW,0,-1.3,0,gl);vm(gl);leben(gl,t=>{gl.rotation.z=Math.sin(t*2)*.4});
  cone(3.9,4.4,0x2a5a4a,0,14.1,-2,g,true).rotation.y=Math.PI/4;cone(2.1,2.3,SCHNEEW,0,15.3,-2,g).rotation.y=Math.PI/4;sph(.5,GOLDW,0,16.6,-2,g);
  c.S(0,-2,6.6,6.6);
  [[-6,3],[6,3],[-6.5,-5],[6.5,-5]].forEach(p=>{laterneM(p[0],p[1],g0);c.K(p[0],p[1],.35)});bank(g0,-6.6,-1,1.57,GRUENW);c.S(-6.6,-1,.9,2.4);geschenkberg(g0,6.6,-.8,3);c.K(6.6,-.8,1.4);
  tannchen(g0,-8.5,-6,5,0,true);c.K(-8.5,-6,1.3);tannchen(g0,8.5,-6.5,4.2,0,true);c.K(8.5,-6.5,1.1);winker(3.8,3.4,-.2,5,g0);c.K(3.8,3.4,.5);
  const kl=grp(-3,0,4.6,g0);steh(0,0,.4,2,1.1,kl,false);c.K(-3,4.6,.55)},{ende:5})}
function ortPost(){O('Wunschzettel-Postamt',(c,g)=>{
  hausW(c,-1,-3.5,10,4,6,0xc23a30,0x2a4a7a,{dh:2.8,tf:GOLDW,tb:1.8});
  /* großer weißer Briefumschlag mit rotem Siegel im Giebel */
  const u=grp(-1,5.05,-.12,g);box(2.5,1.6,.1,DUNKELROT,0,0,-.04,u);lbox(2.3,1.4,.1,0xffffff,0,0,.02,u);[-1,1].forEach(q=>{box(1.36,.08,.06,0x5a6a90,q*.56,.31,.09,u).rotation.z=q*.55;box(.9,.06,.06,0x9aa8c8,q*.72,-.4,.09,u).rotation.z=-q*.5});sph(.2,ROTW,0,0,.12,u,1,1,.4);c.V.push([u,{weg:1,kam:4.5}]);
  /* großer roter Briefkasten */
  const k=grp(6.4,0,1,g);c.V.push([k,{f:.25}]);cyl(.35,.9,DUNKELW,0,.45,0,k);box(2.2,2.3,1.5,ROTW,0,1.95,0,k,true);cyl(1.1,1.5,ROTW,0,3.1,0,k).rotation.x=Math.PI/2;cyl(.8,1.62,SCHNEEW,0,3.66,0,k).rotation.x=Math.PI/2;box(1.3,.18,.1,DUNKELW,0,2.6,.78,k);box(1.2,.75,.06,WEISSW,0,1.7,.78,k);[-1,1].forEach(s=>box(.72,.06,.04,0xa8a090,s*.28,1.82,.83,k).rotation.z=s*.5);sph(.1,GOLDW,.8,1.2,.8,k);c.K(6.4,1,1.35);
  /* Postsäcke voller Wunschzettel */
  [[-8,1],[-6.8,2.2],[-8.6,-.6],[4,-.2]].forEach((p,i)=>{sph(.75,0xb89868,p[0],.65,p[1],g,1,.95,1);cyl(.3,.4,0xb89868,p[0],1.4,p[1],g);liegend(ring(.3,.07,ROTW,p[0],1.38,p[1],g,0,12));[-.2,.15].forEach((q,j)=>box(.45,.3,.05,WEISSW,p[0]+q,1.7+j*.08,p[1],g).rotation.z=q*2);c.K(p[0],p[1],.75)});
  tisch(g,2.8,3,1.1);box(.7,.05,.5,WEISSW,2.5,1.1,3,g).rotation.y=.3;box(.5,.05,.4,0xfff0c0,3.2,1.1,2.7,g);rohr(g,[3,1.1,3.3],[3.4,1.65,3.2],.04,ROTW);c.K(2.8,3,1.2);
  tun(2.8,1.4,0,2,'ruehrt',g);tun(-4,2.4,.5,0,'winkt',g);c.K(-4,2.4,.5);c.K(2.8,1.4,.5);
  const sl=Wschlitten(g,9,0,-5,{farbe:0x1f6e48});sl.g.rotation.y=2;sl.g.scale.setScalar(.8);Wgeschenk(sl.g,-.2,.65,0,1,.8,1,BLAUW,W_GOLD,.3);Wgeschenk(sl.g,.7,.65,.2,.7,.6,.7,GELBW,W_ROT,-.3);c.S(9,-5,3.6,2.2,2);
  /* fliegende Briefe */
  const br=grp(0,0,0,g);br.userData.keep=1;const L=[];for(let i=0;i<9;i++){const b=grp(0,0,0,br);box(.7,.45,.05,i%3?WEISSW:0xfff0c0,0,0,0,b);sph(.09,ROTW,0,0,.05,b);vm(b);L.push(b)}
  leben(br,t=>L.forEach((b,i)=>{const p=(t*.16+i/9)%1,a=p*Math.PI;b.position.set(6.4-p*7.4+Math.sin(i*2)*.5,2.6+Math.sin(a)*4.2,1-p*3.2);b.rotation.set(Math.sin(t*3+i)*.4,t+i,Math.sin(t*2+i)*.5);b.visible=p<.96}));
  laterneM(8.6,4.5,g);c.K(8.6,4.5,.35)},{ende:4})}
function ortCafe(){O('Lebkuchen-Café',(c,g)=>{
  const h=hausW(c,0,-4.5,9.6,3.8,5.6,0xa8602c,0x8a4a22,{dh:3.2,tf:0xe8508a,tb:1.7});
  /* Zuckerguss, bunte Bonbons und Zuckerstangen */
  const a=Math.atan2(3.2,4.8);[-1,1].forEach(s=>{for(let i=0;i<10;i++){const q=i/9;sph(.2,SCHNEEW,s*4.9*(1-q),3.85+3.25*q,3.05,h);if(i%2)sph(.26,BUNT[i%8],s*(4.9*(1-q)+.15),4.3+3.2*q,2.7,h)}});
  [-4.3,-1.5,1.5,4.3].forEach((x,i)=>sph(.24,BUNT[(i*3)%8],x,.55,2.9,h,1,1,.5));[-4.9,4.9].forEach(x=>{const z=Wzucker(h,x,0,3.1,3.4,x<0?Math.PI:0)});
  /* großes Lebkuchenherz */
  const hz=grp(0,3.15,3,h);[-1,1].forEach(s=>sph(.5,0x8a4a22,s*.34,.2,0,hz,1,1,.35));const sp=box(.85,.85,.3,0x8a4a22,0,-.14,0,hz);sp.rotation.z=Math.PI/4;for(let i=0;i<22;i++){const a=i/22*6.2832,x=Math.pow(Math.sin(a),3),y=(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))/16;sph(.065,i%2?SCHNEEW:0xffd0e0,x*.68,y*.66+.07,.22,hz)}
  /* Tische mit Kakao und Gebäck, Lebkuchenfiguren */
  [[-6.8,1.6],[6.8,1.4],[-7.4,6.2],[7.4,6.2]].forEach((p,i)=>{tisch(g,p[0],p[1],1.05,i%2?0xffe0d0:HELLHOLZ);tasse(g,p[0]-.45,1.07,p[1],BUNT[i]);tasse(g,p[0]+.4,1.07,p[1]+.3,BUNT[i+3]);cyl(.4,.06,WEISSW,p[0],1.1,p[1]-.35,g);sph(.2,0xb0702c,p[0],1.2,p[1]-.35,g,1,.5,1);hocker(g,p[0]-1.6,p[1],ROTW);hocker(g,p[0]+1.6,p[1],GRUENW);c.K(p[0],p[1],1.9)});
  [-8,8].forEach((x,i)=>{const f=grp(x,0,-3,g);const T=0xb0702c;cyl(.28,1,T,-.35,.5,0,f).rotation.z=-.2;cyl(.28,1,T,.35,.5,0,f).rotation.z=.2;sph(.72,T,0,1.55,0,f,1,1.15,.4);sph(.55,T,0,2.65,0,f,1,1,.45);[-1,1].forEach(s=>{const arm=cyl(.23,1,T,s*.85,1.8,0,f);arm.rotation.z=s*1.25;sph(.09,DUNKELW,s*.2,2.78,.27,f)});const m=ring(.22,.04,SCHNEEW,0,2.52,.27,f,Math.PI,12);m.rotation.z=Math.PI;[1.8,1.4].forEach(y=>sph(.13,i?ROTW:GRUENW,0,y,.32,f));c.K(x,-3,1)});
  tun(-3.6,-.6,.4,1,'winkt',g);c.K(-3.6,-.6,.5);steh(9.6,-1.2,-.6,3,1.05,g,false);c.K(9.6,-1.2,.5);tun(-9.6,-1,.5,5,'ruehrt',g,true);c.K(-9.6,-1,.5)},{ende:0,gerade:1})}
function ortKalender(){O('Riesen-Adventskalender',(c,g)=>{
  /* großes Kalenderhaus mit 24 Türchen und Bildern */
  const br=grp(0,0,0,g);c.V.push([br,{f:.14}]);
  box(13,8,1,0x24547a,0,4.7,-5,br,true);[-6.2,6.2].forEach(x=>{cyl(.45,8.6,ROTW,x,4.3,-4.4,br,true);[1.5,3.5,5.5,7.5].forEach(y=>cyl(.48,.4,SCHNEEW,x,y,-4.4,br));sph(.65,GOLDW,x,9,-4.4,br)});dach(br,0,8.7,-5,13,1.4,2.6,DUNKELROT,0x24547a);box(13.4,.7,1.6,STEINW,0,.35,-5,br);
  uhr(br,0,9.8,-4.15,.7);
  const bilder=['geschenk','tanne','kerze','glocke','herz','apfel'];
  for(let i=0;i<24;i++){const x=-4.8+(i%6)*1.92,y=1.65+Math.floor(i/6)*1.82,offen=[1,8,15,20].indexOf(i)>=0,f=[ROTW,GRUENW,GOLDW,ROSA,0x3a9ad0,ORANGEW][(i*5+Math.floor(i/6))%6],art=bilder[(i+Math.floor(i/6)*2)%6];
    box(1.62,1.5,.1,SCHNEEW,x,y,-4.45,br);if(offen){lbox(1.42,1.3,.08,0xffe9a0,x,y,-4.38,br);const k=grp(x-.74,y,-4.3,br);k.rotation.y=-2;box(1.42,1.3,.08,f,.71,0,0,k)}else box(1.42,1.3,.14,f,x,y,-4.38,br);
    const b=grp(x,y,offen?-4.25:-4.24,br),F=offen?ROTW:SCHNEEW;
    if(art==='geschenk'){box(.62,.52,.1,offen?BLAUW:SCHNEEW,0,-.1,0,b);box(.66,.12,.12,offen?GOLDW:ROTW,0,-.1,0,b);box(.12,.56,.12,offen?GOLDW:ROTW,0,-.1,0,b);[-1,1].forEach(s=>sph(.13,offen?GOLDW:ROTW,s*.13,.25,0,b,1.2,.8,.4))}
    else if(art==='tanne'){[[.42,0,-.26],[.32,0,.02],[.22,0,.28]].forEach(q=>{const k=cone(q[0],.42,offen?GRUENW:TANNE,0,q[2],0,b);k.scale.z=.1});box(.12,.2,.08,HOLZ2,0,-.52,0,b)}
    else if(art==='kerze'){box(.24,.6,.1,F,0,-.15,0,b);sph(.14,0xffb020,0,.3,.02,b,.8,1.5,.5);box(.6,.1,.12,GOLDW,0,-.48,0,b)}
    else if(art==='glocke'){sph(.3,offen?GOLDW:GELBW,0,.06,0,b,1,1.1,.35);box(.7,.14,.12,offen?GOLDW:GELBW,0,-.24,0,b);sph(.1,DUNKELW,0,-.38,.02,b)}
    else if(art==='herz'){[-1,1].forEach(s=>sph(.22,F,s*.17,.1,0,b,1,1,.35));const h=box(.4,.4,.1,F,0,-.07,0,b);h.rotation.z=Math.PI/4}
    else{sph(.32,offen?0xd82a20:SCHNEEW,0,-.04,0,b,1,.95,.35);box(.06,.2,.08,HOLZ2,0,.32,.04,b);sph(.12,0x5ac050,.16,.36,.04,b,1.4,.6,.4)}}
  c.S(0,-5,13.8,1.8);
  /* Leiter, Wichtel und Geschenke davor */
  const lt=grp(7.6,0,-3,g);[-.4,.4].forEach(q=>rohr(lt,[q,0,1.4],[q,4.4,-.6],.08,HOLZ));for(let i=1;i<9;i++)box(.9,.08,.14,HELLHOLZ,0,i*.49,1.4-i*.222,lt);c.K(7.6,-2.4,.9);
  tun(7.6,-2.05,-.2,4,'winkt',g,false,2.3,.8);tun(-4,-1.6,.3,1,'jubelt',g);c.K(-4,-1.6,.5);tun(3.4,-.6,-.4,2,'winkt',g,true);c.K(3.4,-.6,.5);
  geschenkberg(g,-7.6,-2,1);c.K(-7.6,-2,1.4);geschenkberg(g,5.2,-2.8,5);c.K(5.2,-2.8,1.3);[[-7,3.5],[7,3.5]].forEach(p=>{laterneM(p[0],p[1],g);c.K(p[0],p[1],.35)});bank(g,-3.8,4.4,3.14,ROTW);c.S(-3.8,4.4,2.4,.9)},{ende:2})}
function ortDorfplatz(){O('Dorfplatz mit großem Tannenbaum',(c,g)=>{
  scheibeW(14.6,.05,0xb4866a,c.x0,.03,c.z0,scene);liegend(ring(10.5,.16,SCHNEEW,0,.08,0,g,0,48));
  /* der große Baum: sechs Etagen, Kugeln, Lichter, Schleife an der Spitze */
  const bm=grp(0,0,0,g);c.V.push([bm,{f:.1}]);cyl(1,3,STAMM,0,1.5,0,bm,true);const L=[[5.2,3.8,2],[4.6,3.5,3.9],[3.9,3.3,5.7],[3.1,3,7.5],[2.3,2.7,9.2],[1.5,2.4,10.8]];
  L.forEach((l,i)=>{teilG(gK('baumk',()=>new THREE.ConeGeometry(1,1,14)),i%2?TANNE2:TANNE,0,l[2]+l[1]/2,0,l[0],l[1],l[0],bm,true);const n=Math.round(l[0]*3.2);
    for(let j=0;j<n;j++){const a=j*6.283/n+i*.5,r=l[0]*.86,y=l[2]+l[1]*.16;sph(.28,[ROTW,GOLDW,BLAUW,0xe8e8f4][(i+j)%4],Math.cos(a)*r,y-.15,Math.sin(a)*r,bm);const b=a+3.1416/n,r2=l[0]*.66;licht(.16,[0xffe060,0xffffff][j%2],Math.cos(b)*r2,l[2]+l[1]*.38,Math.sin(b)*r2,bm);if(j%2===0)sph(.55,SCHNEEW,Math.cos(b)*l[0]*.9,l[2]+.14,Math.sin(b)*l[0]*.9,bm,1,.3,1)}});
  sph(.55,GOLDW,0,13.4,0,bm);[-1,1].forEach(s=>{const q=sph(.5,ROTW,s*.55,13.1,0,bm,1.2,.55,.5);q.rotation.z=s*.45;box(.2,.9,.12,ROTW,s*.34,12.5,.35,bm).rotation.z=s*.35});
  for(let i=0;i<10;i++){const a=i*.628+.3;Wgeschenk(g,Math.cos(a)*(5.8+(i%2)*.7),0,Math.sin(a)*(5.8+(i%2)*.7),1+(i%3)*.3,.8+(i%2)*.35,1,BUNT[i%8],i%2?W_GOLD:W_WEISS,a)}
  c.K(0,0,7.2);
  /* Pfosten mit Lichterketten, Bänke */
  const P=[];for(let i=0;i<8;i++){const a=i*.785+.39,x=Math.cos(a)*13.4,z=Math.sin(a)*13.4;P.push([x,z]);stangeGross(g,x,z,4.4,.2);sph(.28,GOLDW,x,4.6,z,g);c.K(x,z,.35)}
  P.forEach((p,i)=>{const q=P[(i+1)%8],pt=t=>[p[0]+(q[0]-p[0])*t,4.55-Math.sin(t*3.1416)*.8,p[1]+(q[1]-p[1])*t];for(let k=0;k<9;k++)rohr(g,pt(k/9),pt((k+1)/9),.025,0x24301f);for(let k=1;k<9;k++){const t=k/9;licht(.15,[0xffd34a,0xff5a4a,0x6ae06a,0x5ab4ff][k%4],p[0]+(q[0]-p[0])*t,4.4-Math.sin(t*3.1416)*.8,p[1]+(q[1]-p[1])*t,g)}});
  [.62,2.52,3.76,5.66].forEach(a=>{const x=Math.cos(a)*11.4,z=Math.sin(a)*11.4;bank(g,x,z,Math.atan2(-x,-z),GRUENW);sperrKasten(c.x0+x,c.z0+z,2.4,.9,Math.atan2(-x,-z))});
  /* Wichtel tanzen im Kreis um den Baum */
  for(let i=0;i<6;i++){const w=grp(0,0,0);const m=wicht(w,i,.9);m.g.rotation.y=Math.PI/2;m.al.rotation.z=-1.7;m.ar.rotation.z=1.7;ohneSchatten(w);vm(m.g,m.bl,m.br);m.g.userData.frei=0;const P2=[];for(let k=0;k<40;k++){const a=k/40*6.283;P2.push([c.x0+Math.cos(a)*9,c.z0+Math.sin(a)*9])}fahren(w,bahn(P2),1.5,i*9.4,t=>{const q=Math.sin(t*6+i)*.6;m.bl.rotation.x=q;m.br.rotation.x=-q;w.position.y=Math.abs(Math.sin(t*3+i))*.3})}},{ende:9.5,platz:0})}
/* ==================== Orte: Weihnachtsmarkt ==================== */
function ortSchnitzer(){O('Holzschnitzer-Buden',(c,g)=>{
  const figur=(q,x,y,z,art)=>{const f=grp(x,y,z,q);if(art===0){cyl(.14,.5,HELLHOLZ,0,.25,0,f);sph(.17,HELLHOLZ,0,.66,0,f);cone(.18,.3,ROTW,0,.92,0,f)}else if(art===1){box(.5,.22,.22,HOLZ,0,.34,0,f);box(.18,.24,.16,HOLZ,.3,.55,0,f);[-.18,.18].forEach(a=>box(.08,.28,.18,HOLZ,a,.14,0,f))}else{cone(.24,.4,0x2e7646,0,.3,0,f);cone(.18,.34,0x2e7646,0,.55,0,f);cyl(.06,.14,HOLZ2,0,.06,0,f)}};
  stand(c,-5.6,-4,GRUENW,CREME,0,s=>{for(let i=0;i<7;i++)figur(s,-2+i*.66,1.27,.5,i%3);for(let i=0;i<5;i++)figur(s,-1.7+i*.85,2.2,-1.1,(i+1)%3);box(4.6,.1,.4,HELLHOLZ,0,2.16,-1.15,s)});
  stand(c,5.6,-4,0x8a4a24,CREME,1,s=>{for(let i=0;i<6;i++){const x=-1.9+i*.76;cyl(.22,.18,BUNT[i],x,1.37,.5,s);cone(.18,.3,HELLHOLZ,x,1.62,.5,s)}for(let i=0;i<7;i++){liegend(ring(.2,.06,BUNT[(i+2)%8],-2+i*.67,2.35,-1.15,s,0,10)).rotation.x=0}});
  /* Schnitzbank mit Schnitzer, Holzstapel, großes geschnitztes Rentier */
  box(3,.3,1.1,HOLZ,0,1,2.6,g,true);[-1.2,1.2].forEach(x=>box(.3,.9,.9,HOLZ2,x,.45,2.6,g));cyl(.35,.9,HELLHOLZ,-.3,1.5,2.6,g).rotation.z=Math.PI/2;sph(.3,HELLHOLZ,.35,1.5,2.6,g);for(let i=0;i<8;i++)box(.2,.05,.08,CREME,-.9+i*.26,.07,3.5+(i%3)*.2,g).rotation.y=i;
  tun(.3,1.5,0,0,'haemmert',g);c.S(0,2.4,3.2,2);
  for(let i=0;i<14;i++){const r=Math.floor(i/5),k=i%5;const s=cyl(.34,2,i%2?HOLZ:HOLZ2,8.2,.34+r*.6,-1+k*.68+(r*.34),g,true);s.rotation.z=Math.PI/2;[-1,1].forEach(q=>cyl(.28,.04,HELLHOLZ,8.2+q*1.02,.34+r*.6,-1+k*.68+(r*.34),g).rotation.z=Math.PI/2)}c.S(8.2,.5,2.3,3.8);
  const r=Wrentier(null,g,-8,1.6,.5,{gr:1.15,fell:HELLHOLZ});r.g.traverse(m=>{if(m.isMesh){const h=m.material.color.getHex();m.material=mat(h===0xe8d4b4||h===0xd8bc8c?0xe8c488:h===0x1a1410?0x5a3a20:0xc49050)}});box(3,.3,1.6,HOLZ3,-8,.15,1.6,g).rotation.y=.5;c.S(-8,1.6,3,1.8,.5);
  [[-3,6],[4.4,5.6]].forEach(p=>{laterneM(p[0],p[1],g);c.K(p[0],p[1],.35)});steh(-3.4,1.2,.3,6,1.05,g,false);c.K(-3.4,1.2,.5)},{ende:5})}
function ortKarussell(){O('Karussell',(c,g)=>{
  cyl(9.4,.5,DUNKELROT,0,.25,-1,g,true);cyl(9.6,.14,GOLDW,0,.52,-1,g);
  const k=grp(0,0,-1,g);k.userData.keep=1;cyl(8.6,.2,0xf4d8a0,0,.66,0,k);const ob=grp(0,0,0,k);cyl(1.4,5.4,GRUENW,0,3.4,0,ob,true);for(let i=0;i<8;i++){const a=i*.785;lbox(.5,2.2,.1,0xffe9a0,Math.sin(a)*1.44,3.3,Math.cos(a)*1.44,ob).rotation.y=a}
  const tiere=[];for(let i=0;i<8;i++){const a=i*.785+.39,p=grp(Math.cos(a)*6.4,0,Math.sin(a)*6.4,k);p.rotation.y=-a-Math.PI/2;cyl(.1,5.2,GOLDW,0,3.2,0,p);const t=grp(0,1.55,0,p),f=[WEISSW,0x9a6a40,0x3a3a44,0xe8b060][i%4];
    sph(.55,f,0,.4,0,t,1.6,.9,.75);rohr(t,[.55,.55,0],[.95,1.2,0],.2,f);sph(.32,f,1.1,1.34,0,t,1.35,.9,.8);sph(.07,DUNKELW,1.46,1.3,0,t);[-1,1].forEach(q=>{sph(.06,DUNKELW,1.3,1.46,q*.2,t);cone(.09,.28,f,.92,1.7,q*.14,t);[.55,-.55].forEach(x=>rohr(t,[x,.2,q*.25],[x+(x>0?.35:-.25),-.38,q*.28],.1,f))});box(.8,.16,.75,BUNT[i],-.1,.92,0,t,true);if(i%2){[-1,1].forEach(q=>{rohr(t,[1.05,1.6,q*.1],[.85,2.15,q*.4],.05,GOLDW);rohr(t,[.95,1.9,q*.25],[1.3,2.05,q*.35],.04,GOLDW)})}else{sph(.2,i%4?DUNKELW:ORANGEW,.7,1.45,0,t,1,2,.5);sph(.2,i%4?DUNKELW:ORANGEW,-.95,.6,0,t,1.2,1.4,.6)}
    if(i%2===0){const m=wicht(t,i,.62);m.g.position.set(-.1,.35,0);m.g.rotation.y=Math.PI/2;m.bl.rotation.x=m.br.rotation.x=-1.4}vm(t);tiere.push(t)}
  /* Zeltdach in Streifen mit Lichtern */
  cyl(9.4,.7,ROTW,0,6.2,0,ob,true);for(let i=0;i<20;i++){const a=i*.314;licht(.2,[0xffd34a,0xffffff][i%2],Math.cos(a)*9.46,6.2,Math.sin(a)*9.46,ob);sph(.45,i%2?SCHNEEW:GOLDW,Math.cos(a+.15)*9.3,5.78,Math.sin(a+.15)*9.3,ob,1,.7,1)}
  const gd=gK('karodach',()=>{const q=new THREE.ConeGeometry(1,1,16,1,true).toNonIndexed(),n=q.attributes.position.count,a=new Float32Array(n*3),c1=new THREE.Color(ROTW),c2=new THREE.Color(SCHNEEW);for(let i=0;i<n;i++){const c3=Math.floor(i/3)%2?c1:c2;a.set([c3.r,c3.g,c3.b],i*3)}q.setAttribute('color',new THREE.BufferAttribute(a,3));q.computeVertexNormals();return q});
  const d=new THREE.Mesh(gd,VMAT2);d.position.set(0,8.2,0);d.scale.set(9.6,3.4,9.6);ob.add(d);sph(.6,GOLDW,0,10.1,0,ob);verdeck(ob,{weg:1});
  vm(k,...tiere);leben(k,t=>{k.rotation.y=t*.34;tiere.forEach((p,i)=>p.position.y=1.55+Math.sin(t*2.1+i*1.57)*.4)});
  c.K(0,-1,9.9);
  /* Kassenhäuschen, Zuschauer */
  const h=hausW(c,-9.6,8,2.8,2.6,2.4,GRUENW,DUNKELROT,{rauch:false,tuer:false,dh:1.3});fenster(h,0,1.6,1.2,1.4,.9);
  tun(7.6,9,2.7,3,'winkt',g,true);c.K(7.6,9,.5);tun(10.4,5.6,-2.1,6,'jubelt',g,true);c.K(10.4,5.6,.5);bank(g,5,10.8,3.14,ROTW);c.S(5,10.8,2.4,.9)},{ende:11.2,platz:12})}
function ortWaffel(){O('Waffel- und Mandelbuden',(c,g)=>{
  stand(c,-6,-3.5,ROTW,SCHNEEW,2,s=>{/* Waffeleisen und Waffeln */[-1.5,.1].forEach(x=>{cyl(.55,.22,DUNKELW,x,1.38,.6,s);const d=cyl(.55,.16,DUNKELW,x,1.9,.2,s);d.rotation.x=-1.1;rohr(s,[x+.55,1.4,.6],[x+1,1.45,.9],.07,HOLZ3);cyl(.46,.08,0xe8a838,x,1.52,.6,s)});for(let i=0;i<4;i++){const y=1.32+i*.1;cyl(.42,.08,0xd89830,1.5,y,.6,s);box(.7,.02,.06,0xa86a20,1.5,y+.05,.6,s)}
    const w=grp(0,4.6,1,s);cyl(1,.22,0xe8a838,0,0,0,w).rotation.x=Math.PI/2;[-.45,0,.45].forEach(q=>{box(.12,1.7,.06,0xb87420,q,0,.14,w);box(1.7,.12,.06,0xb87420,0,q,.15,w)})});
  stand(c,5.4,-3.5,0x7a3a90,GELBW,3,s=>{/* Kupferkessel und Tüten */[-1.2,.4].forEach(x=>{sph(.62,0xc8743c,x,1.5,.5,s,1,.55,1);liegend(ring(.6,.07,0xe8a060,x,1.62,.5,s,0,16));for(let i=0;i<9;i++)sph(.14,i%2?0x9a5a28:0xb87030,x+Math.cos(i*2.4)*.32*(i%3)/2,1.7,.5+Math.sin(i*2.4)*.32*(i%3)/2,s,1.3,.8,1)});[1.5,1.95,2.3].forEach((x,i)=>{const t=cone(.22,.62,BUNT[i*2],x,1.6,.5,s);t.rotation.z=Math.PI;sph(.16,0xa86428,x,1.95,.5,s)});
    const m=grp(0,4.7,1,s);sph(.75,0xa86428,0,0,0,m,1.25,.85,.5);[-.5,0,.45].forEach(q=>box(.06,1,.05,0x7a4218,q,0,.4,m).rotation.z=.4)});
  RAUCH.push({p:c.W(-6.7,-3),y:2.2,klein:1});RAUCH.push({p:c.W(4.6,-3),y:2.2,klein:1});
  [[-4,3.5],[4.6,3]].forEach((p,i)=>{tisch(g,p[0],p[1],.9);cyl(.35,.08,WEISSW,p[0],1.1,p[1],g);sph(.22,i?0xa86428:0xe8a838,p[0],1.2,p[1],g,1,.5,1);c.K(p[0],p[1],1);steh(p[0]+1.5,p[1],-1.4,i*3+1,1.05,g,i===1);c.K(p[0]+1.5,p[1],.5)});
  tun(-6.2,2.8,1.2,5,'winkt',g,true);c.K(-6.2,2.8,.5);kisteH(c,10.2,-.4,.3);c.S(10.2,-.4,1.3,1.1,.3);[[-8.4,5.6],[8.4,5.6]].forEach(p=>{laterneM(p[0],p[1],g);c.K(p[0],p[1],.35)});
  const s=grp(0,0,-5.6,g);tannchen(s,0,0,5,0,true);c.V.push([s,{f:.15}]);c.K(0,-5.6,1.4)},{ende:2})}
function ortKakao(){O('Kakaostand',(c,g)=>{
  stand(c,0,-4,0x6a3a22,CREME,4,s=>{[-1.7,-1.1,.9,1.5].forEach((x,i)=>tasse(s,x,1.27,.7,BUNT[i*2]));cyl(.55,.9,0xc8743c,-.1,1.72,.4,s,true);cyl(.58,.1,0xe8a060,-.1,2.2,.4,s);box(.4,.1,.1,DUNKELW,.55,1.55,.4,s);[1.9,2.15].forEach(x=>cyl(.07,.7,x>2?ROTW:SCHNEEW,x,1.62,.4,s));
  /* Riesentasse mit Sahne und Zuckerstange auf dem Dach */
  const t=grp(0,3.8,-.6,s);cyl(1.5,2.1,ROTW,0,1.05,0,t,true);cyl(1.53,.3,SCHNEEW,0,1.15,0,t);const h=ring(.7,.2,ROTW,1.6,1.05,0,t,0,16);cyl(1.35,.12,0x5a2e18,0,2.1,0,t);[[0,0,.8],[.55,.2,.5],[-.5,-.2,.55],[0,.4,.45]].forEach((p,i)=>sph(p[2],SCHNEEW,p[0],2.3+i*.04,p[1],t));Wzucker(t,-.9,1.8,.4,1.8,-.4);
  });
  RAUCH.push({p:c.W(0,-4.6),y:7,klein:0});
  [[-6,1],[6,1.4],[-3.4,5.4],[4.2,5.8]].forEach((p,i)=>{tisch(g,p[0],p[1],.95,i%2?0xbfe4ff:0xffe0d0);tasse(g,p[0]-.35,1.07,p[1],BUNT[i]);tasse(g,p[0]+.4,1.07,p[1]+.2,BUNT[i+4]);cyl(.34,.06,WEISSW,p[0],1.1,p[1]-.4,g);sph(.18,0xb0702c,p[0],1.18,p[1]-.4,g,1,.5,1);hocker(g,p[0],p[1]-1.4,BUNT[i+1]);c.K(p[0],p[1],1);c.K(p[0],p[1]-1.4,.4)});
  steh(-7.6,1.4,1.5,0,1.05,g,false);c.K(-7.6,1.4,.5);tun(4.5,1.6,1.4,2,'jubelt',g,true);c.K(4.5,1.6,.5);steh(-2,5.8,-1.4,5,1.1,g,false);c.K(-2,5.8,.5);
  [[-8,-4],[8,-4]].forEach((p,i)=>{tannchen(g,p[0],p[1],4.6,0,true);c.K(p[0],p[1],1.3)});geschenkberg(g,7.6,5.4,2);c.K(7.6,5.4,1.3)},{ende:3})}
function ortKerzen(){O('Kerzenwerkstatt',(c,g)=>{
  hausW(c,-3.6,-4.6,7,3.6,5,0x4a7a9a,0x7a3a2a,{dh:2.4,tf:ORANGEW});
  /* drehbares Tauchrad mit hängenden Kerzen über dem Wachskessel */
  cyl(1.35,1,DUNKELW,4,.5,-1,g,true);cyl(1.2,.12,0xffd870,4,1.04,-1,g);liegend(ring(1.36,.1,METALLW,4,1,-1,g,0,20));cyl(.14,4.4,HOLZ2,6.2,2.2,-1,g,true);rohr(g,[6.2,4.3,-1],[4,4.3,-1],.1,HOLZ2);c.K(4,-1,1.5);c.K(6.2,-1,.3);
  const r=grp(4,4.1,-1,g);liegend(ring(1.2,.08,HOLZ,0,0,0,r,0,20));box(2.4,.08,.08,HOLZ,0,0,0,r);box(.08,.08,2.4,HOLZ,0,0,0,r);for(let i=0;i<10;i++){const a=i*.628,x=Math.cos(a)*1.2,z=Math.sin(a)*1.2;box(.025,1,.025,DUNKELW,x,-.5,z,r);cyl(.13,.9,[ROTW,CREME,GRUENW,GOLDW,ROSA][i%5],x,-1.45,z,r)}vm(r);leben(r,t=>{r.rotation.y=t*.5;r.position.y=4.1+Math.sin(t*.8)*.35});
  /* Tisch mit großen Kerzen, Flammen flackern */
  box(5.4,.18,1.5,HELLHOLZ,5.2,1,3.6,g,true);[3,7.4].forEach(x=>box(.2,.95,1.3,HOLZ2,x,.48,3.6,g));c.S(5.2,3.6,5.6,1.7);
  const fl=grp(0,0,0,g);fl.userData.keep=1;const F=[];const kerz=(x,y,z,h,r,f)=>{cyl(r,h,f,x,y+h/2,z,g,true);cyl(.03,.14,DUNKELW,x,y+h+.05,z,g);const q=grp(x,y+h+.28,z,fl);licht(.14,0xffb028,0,0,0,q,1,1.8,1);licht(.07,0xfff2b0,0,-.04,.08,q,1,1.6,1);vm(q);F.push(q)};
  [[3.4,.9,.22,ROTW],[4.2,.55,.28,CREME],[5.1,1.2,.2,GRUENW],[6,.7,.25,LILAW],[6.9,.95,.2,GOLDW]].forEach(k=>kerz(k[0],1.1,3.6,k[1],k[2],k[3]));[[-8.4,2.4,2.4,ROTW],[-7.2,3.4,1.6,CREME],[-8.8,4,1.1,GRUENW],[9,2,2,ORANGEW]].forEach(k=>{cyl(.75,.2,GOLDW,k[0],.1,k[1],g);kerz(k[0],.2,k[1],k[2],.48,k[3]);c.K(k[0],k[1],.75)});
  leben(fl,t=>F.forEach((q,i)=>{const s=1+Math.sin(t*9+i*2)*.16+Math.sin(t*23+i)*.07;q.scale.set(1,s,1)}));
  tun(1.8,-1.4,.9,3,'ruehrt',g);c.K(1.8,-1.4,.5);tun(5.2,2.2,0,4,'haemmert',g);c.K(5.2,2.2,.5);laterneM(-6.4,6.6,g);c.K(-6.4,6.6,.35);kisteH(c,8.6,-4,.3);kisteH(c,8.3,-4,-.2,.7,.92);c.S(8.5,-4,1.7,1.5)},{ende:3.5})}
/* ==================== Orte: Wichtelviertel ==================== */
function pilzhaus(c,x,z,r,wand,dachf){const g=grp(x,0,z,c.g);cyl(r,r*1.5,wand,0,r*.75,0,g,true);cyl(r+.1,.25,STEINW,0,.12,0,g);const d=cone(r*1.5,r*1.55,dachf,0,r*1.5+r*.76,0,g,true);cone(r*.9,r*.9,SCHNEEW,0,r*1.5+r*1.14,0,g);sph(r*.2,GOLDW,0,r*1.5+r*1.62,0,g);for(let i=0;i<9;i++){const a=i*.698;sph(r*.17,SCHNEEW,Math.sin(a)*r*1.34,r*1.7,Math.cos(a)*r*1.34,g,1,.7,1)}
  /* runde Tür und Fenster */
  const t=cyl(r*.34,.14,ROTW===dachf?GRUENW:ROTW,0,r*.62,r,g);t.rotation.x=Math.PI/2;box(r*.68,r*.62,.14,ROTW===dachf?GRUENW:ROTW,0,r*.31,r,g);sph(.08,GOLDW,r*.18,r*.5,r+.12,g);
  [-.8,.8].forEach(a=>{const f=grp(Math.sin(a)*r,r*.95,Math.cos(a)*r,g);f.rotation.y=a;const q=cyl(r*.23,.1,SCHNEEW,0,0,.02,f);q.rotation.x=Math.PI/2;lscheibe(r*.18,.08,0xffd870,0,0,.07,f).rotation.x=Math.PI/2});
  const h=grp(0,0,0,g);h.rotation.y=Math.PI;lscheibe(r*.2,.1,0xffd870,0,r*.95,r+.02,h).rotation.x=Math.PI/2;
  schornstein(g,r*.62,r*2.35,-r*.4);c.V.push([g,{f:.18}]);c.K(x,z,r+.15)}
function ortHaeuser(){O('Wichtelhäuser',(c,g)=>{
  pilzhaus(c,-7.4,-4.8,2.2,CREME,ROTW);pilzhaus(c,0,-7,2.6,0xf4d8a0,GRUENW);pilzhaus(c,7.6,-4.4,2,0xcfe6f4,0x7a3a90);pilzhaus(c,-8.4,3.4,1.8,0xf8d0d8,0x2f6cc0);pilzhaus(c,8.8,3.2,1.9,0xe0f0c8,ORANGEW);
  /* Wäscheleine mit Hemd, Hose, gestreiftem Tuch und Ringelsocken an Holzklammern */
  [-4.2,.4].forEach(x=>{cyl(.11,2.55,HOLZ2,x,1.27,-1.2,g,true);sph(.16,SCHNEEW,x,2.6,-1.2,g);c.K(x,-1.2,.3)});box(4.6,.035,.035,DUNKELW,-1.9,2.45,-1.2,g);
  const w=grp(-1.9,2.43,-1.2,g);const klammer=x=>box(.07,.18,.1,HELLHOLZ,x,-.02,0,w);
  /* Hemd mit schrägen Ärmeln und Knöpfen */
  box(.6,.75,.06,ROTW,-1.55,-.47,0,w);[-1,1].forEach(q=>{box(.24,.55,.055,ROTW,-1.55+q*.42,-.34,0,w).rotation.z=q*.7;klammer(-1.55+q*.22)});sph(.12,SCHNEEW,-1.55,-.1,.02,w,1.3,.6,.4);[-.32,-.5,-.68].forEach(y=>sph(.035,SCHNEEW,-1.55,y,.05,w));
  /* Hose mit zwei Beinen */
  box(.6,.24,.07,BLAUW,-.45,-.2,0,w);box(.62,.07,.08,HOLZ3,-.45,-.1,0,w);[-1,1].forEach(q=>{box(.24,.72,.06,BLAUW,-.45+q*.2,-.66,0,w).rotation.z=q*.1;klammer(-.45+q*.22)});
  /* gestreiftes Tuch */
  box(.7,.95,.05,SCHNEEW,.5,-.55,0,w);[-.35,-.6,-.85].forEach(y=>box(.72,.1,.06,GRUENW,.5,y,0,w));[.24,.76].forEach(klammer);
  /* zwei Ringelsocken */
  [1.35,1.78].forEach(x=>{box(.22,.55,.07,GELBW,x,-.33,0,w);sph(.15,GELBW,x+.1,-.65,0,w,1.5,.8,.4);[-.2,-.38].forEach(y=>box(.23,.08,.08,ORANGEW,x,y,0,w));sph(.08,ORANGEW,x+.27,-.65,0,w,.8,1,.6);klammer(x)});
  vm(w);leben(w,t=>{w.rotation.x=Math.sin(t*1.7)*.18});
  zaunBogen(c,.2,1.2,3.4,1.8,1.1,12);tannchen(g,2.6,1.5,2,0,true);c.K(2.6,1.5,.6);
  tun(-4.4,4.6,.6,1,'winkt',g);c.K(-4.4,4.6,.45);tun(5,-.2,-.9,2,'jubelt',g);c.K(5,-.2,.45);steh(4.8,5.6,-.3,3,.8,g);c.K(4.8,5.6,.45);
  rodel(g,-5.6,.4,.7,ROTW);c.K(-5.6,.4,1);geschenkberg(g,5.2,-6.6,4);c.K(5.2,-6.6,1.2);laterneM(-3.6,7.4,g);c.K(-3.6,7.4,.35);
  const sm=schneemannBau(g,-10,8,.5,.7,2);c.K(-10,8,.7)},{ende:4.5})}
function schultisch(c,g,x,z,k){box(1.5,.12,.8,HELLHOLZ,x,.85,z,g,true);[-.62,.62].forEach(q=>box(.12,.82,.6,HOLZ2,x+q,.41,z,g));box(.5,.04,.36,WEISSW,x-.2,.93,z,g);rohr(g,[x+.15,.93,z+.2],[x+.55,.93,z-.1],.035,BUNT[k]);box(.8,.12,.45,HOLZ,x,.5,z+.85,g);
  const m=wicht(g,k,.68);m.g.position.set(x,.05,z+.8);m.g.rotation.y=Math.PI;m.bl.rotation.x=m.br.rotation.x=-1.45;m.al.rotation.x=m.ar.rotation.x=-.9;m.g.userData.figur=1;c.S(x,z+.45,1.6,1.7)}
function ortSchule(){O('Wichtelschule',(c,g)=>{
  const h=hausW(c,-5.2,-5.4,7.4,3.6,5,0xd89830,0x8a2a20,{dh:2.6,tf:GRUENW,rauch:true});
  /* Glockentürmchen */
  const q=grp(0,6,.8,h);[-.7,.7].forEach(x=>box(.2,1.6,.2,SCHNEEW,x,.8,0,q));cone(1.3,1,0x8a2a20,0,2.1,0,q).rotation.y=Math.PI/4;sph(.22,GOLDW,0,2.75,0,q);const gl=grp(0,1.45,0,q);sph(.4,GOLDW,0,-.35,0,gl,1,.9,1);cyl(.5,.12,GOLDW,0,-.65,0,gl);sph(.12,DUNKELW,0,-.78,0,gl);vm(gl);leben(gl,t=>{gl.rotation.z=Math.sin(t*2.6)*.5});
  /* Tafel mit gemalten Bildern */
  const tf=grp(0,0,0,g);c.V.push([tf,{f:.2}]);
  box(5.2,2.8,.24,HOLZ,4.4,2.2,-5,tf,true);box(4.8,2.4,.2,0x1f4a3a,4.4,2.2,-4.93,tf);[2.2,6.6].forEach(x=>cyl(.14,1,HOLZ2,x,.5,-5,tf));box(5.4,.2,.5,SCHNEEW,4.4,3.72,-5,tf);
  [[.9,.14],[.65,.5],[.4,.82]].forEach(p=>{const k=cone(p[0]*.7,.5,WEISSW,2.9,1.3+p[1],-4.82,tf);k.scale.z=.05});[-1,1].forEach(s=>sph(.22,ROSA,4.4+s*.17,2.7,-4.82,tf,1,1,.2));const hz=box(.4,.4,.05,ROSA,4.4,2.52,-4.82,tf);hz.rotation.z=.785;[0,1,2].forEach(i=>{liegend(ring(.2,.04,GELBW,5.4+i*.45,1.6,-4.82,tf,0,12)).rotation.x=0});for(let i=0;i<4;i++)box(1.1,.06,.03,WEISSW,3.4+((i*37)%3)*.6,1.2+i*.2,-4.81,tf);c.S(4.4,-5,5.4,.7);
  tun(7.2,-3.2,-.5,0,'winkt',g,false,0,1.05);c.K(7.2,-3.2,.55);
  [[1.6,-1.8],[4.4,-1.8],[7.2,-.8],[1.6,1.4],[4.4,1.4],[7.2,2.2]].forEach((p,i)=>schultisch(c,g,p[0],p[1],i%6));
  /* Globus, Bücherstapel, Bäumchen */
  const gk=grp(-1,0,-1,g);cyl(.5,.14,HOLZ3,0,.07,0,gk);cyl(.09,1.1,HOLZ2,0,.6,0,gk);const ku=grp(0,1.75,0,gk);sph(.72,0x3a8ad0,0,0,0,ku);[[.4,.3,.45],[-.5,0,.4],[.1,-.35,.55],[.5,-.1,-.4],[-.2,.45,-.4]].forEach(p=>sph(.27,0x4aaa58,p[0],p[1],p[2],ku,1,1,.8));sph(.35,SCHNEEW,0,.6,0,ku,1,.4,1);vm(ku);leben(ku,t=>{ku.rotation.y=t*.5});c.K(-1,-1,.8);
  for(let i=0;i<5;i++)box(.9,.22,.65,BUNT[i*3%8],-8.8,.11+i*.23,-.6,g,true).rotation.y=i*.3;c.K(-8.8,-.6,.7);bank(g,-7.2,2.6,0,GRUENW);c.S(-7.2,2.6,2.4,.9);steh(-8.6,4.8,.8,4,.8,g);c.K(-8.6,4.8,.45);
  tannchen(g,-9.6,-1,3.8,0,false);c.K(-9.6,-1,1);schneemannBau(g,10,-5.4,-.5,.75,1);c.K(10,-5.4,.75);laterneM(-3.6,6.4,g);c.K(-3.6,6.4,.35)},{ende:3.5})}
function spielzeug(g,x,y,z,art,s){const t=grp(x,y,z,g);t.scale.setScalar(s||1);
  if(art===0){/* Teddy */sph(.32,0xb87838,0,.32,0,t,1,1.15,.85);sph(.24,0xb87838,0,.82,0,t);sph(.12,0xe8c890,0,.76,.2,t);sph(.04,DUNKELW,0,.8,.31,t);[-1,1].forEach(q=>{sph(.1,0xb87838,q*.18,1.03,0,t);sph(.035,DUNKELW,q*.09,.88,.21,t);sph(.12,0xb87838,q*.32,.42,.1,t,1,1.5,1);sph(.14,0xb87838,q*.2,.1,.2,t,1,.8,1.4)});sph(.08,ROTW,0,.58,.26,t,1.8,.7,.6)}
  else if(art===1){/* Holzeisenbahn */[[-.5,ROTW],[.05,BLAUW],[.6,GELBW]].forEach((q,i)=>{box(.48,.3,.34,q[1],q[0],.28,0,t);[-.15,.15].forEach(a=>[-1,1].forEach(b=>cyl(.1,.07,DUNKELW,q[0]+a,.1,b*.19,t).rotation.x=Math.PI/2))});cyl(.09,.3,GRUENW,.7,.55,0,t);box(.22,.28,.32,GRUENW,-.55,.55,0,t)}
  else if(art===2){/* Bauklötze */[[-.3,.18,ROTW],[.12,.18,BLAUW],[.54,.18,GELBW],[-.1,.54,GRUENW],[.34,.54,ORANGEW],[.12,.9,LILAW]].forEach(q=>box(.36,.34,.34,q[2],q[0],q[1],0,t))}
  else if(art===3){/* Ball */sph(.36,ROTW,0,.36,0,t);liegend(ring(.36,.06,SCHNEEW,0,.36,0,t,0,16));liegend(ring(.3,.05,BLAUW,0,.56,0,t,0,14))}
  else{/* Holzboot */sph(.45,BLAUW,0,.2,0,t,1.4,.45,.65);cyl(.04,.9,HOLZ2,0,.75,0,t);const s2=box(.5,.55,.04,SCHNEEW,.27,.82,0,t);box(.3,.18,.05,ROTW,.2,1.2,0,t)}return t}
function ortSpielzeug(){O('Spielzeugwerkstatt',(c,g)=>{
  halleW(c,18,9,-4.4,0xb84430,0x1f5a40,4.2);
  /* Regale voller Spielzeug an der Rückwand */
  [1.35,2.5].forEach((y,j)=>{[-5.6,5.6].forEach(x=>{box(5.2,.14,.9,HELLHOLZ,x,y,-8.2,g);for(let i=0;i<5;i++)spielzeug(g,x-2+i*1,y+.07,-8.1,(i+j*2+(x>0?3:0))%5,.75)})});c.S(-5.6,-8.2,5.4,1);c.S(5.6,-8.2,5.4,1);
  /* großes Zahnrad an der Wand */
  const z=grp(0,2.9,-8.55,g);const za=(q,r,n,f)=>{cyl(r,.2,f,0,0,0,q).rotation.x=Math.PI/2;for(let i=0;i<n;i++){const a=i*6.283/n;box(.3,.3,.2,f,Math.cos(a)*(r+.1),Math.sin(a)*(r+.1),0,q).rotation.z=a}cyl(r*.35,.28,DUNKELW,0,0,0,q).rotation.x=Math.PI/2};za(z,1.1,12,GOLDW);vm(z);leben(z,t=>{z.rotation.z=t*.5});const z2=grp(1.75,2.2,-8.55,g);za(z2,.6,8,METALLW);vm(z2);leben(z2,t=>{z2.rotation.z=-t*.88+.2});
  /* Werkbänke mit arbeitenden Wichteln */
  [[-5,-3.2,0],[1,-4.4,1],[5.4,-1.6,2]].forEach((p,i)=>{box(3,.2,1.2,HOLZ,p[0],1,p[1],g,true);[-1.3,1.3].forEach(q=>box(.22,.95,1,HOLZ2,p[0]+q,.48,p[1],g));spielzeug(g,p[0]+.7,1.1,p[1],p[2],.9);box(.5,.14,.16,METALLW,p[0]-.9,1.17,p[1]+.2,g);rohr(g,[p[0]-1.15,1.15,p[1]+.45],[p[0]-.6,1.15,p[1]+.2],.04,HELLHOLZ);tun(p[0]-.1,p[1]-1.1,0,i+1,'haemmert',g);c.S(p[0],p[1]-.4,3.2,2.2)});
  /* Kreisel dreht sich, Schaukelpferd wippt */
  const k=grp(-2,0,.6,g);const kk=grp(0,0,0,k);cone(.9,1,ROTW,0,.55,0,kk,true).rotation.x=Math.PI;cyl(.9,.18,GELBW,0,1.14,0,kk);cone(.9,.45,BLAUW,0,1.45,0,kk);cyl(.09,.5,HOLZ3,0,1.9,0,kk);[0,1,2,3].forEach(i=>sph(.16,SCHNEEW,Math.cos(i*1.57)*.86,1.14,Math.sin(i*1.57)*.86,kk));vm(kk);leben(kk,t=>{kk.rotation.y=t*5;kk.rotation.z=Math.sin(t*1.3)*.09});c.K(-2,.6,1);
  const sp=grp(7,0,2.8,g);const sw=grp(0,0,0,sp);[-.4,.4].forEach(q=>{const b=ring(1.3,.09,ROTW,0,1.35,q,sw,1.9,14);b.rotation.z=-Math.PI/2-.95});sph(.55,WEISSW,0,1.05,0,sw,1.5,.85,.7);rohr(sw,[.55,1.2,0],[.9,1.85,0],.2,WEISSW);sph(.3,WEISSW,1.05,1.98,0,sw,1.35,.85,.75);[-1,1].forEach(q=>{sph(.05,DUNKELW,1.25,2.06,q*.2,sw);cone(.08,.24,WEISSW,.9,2.3,q*.13,sw);rohr(sw,[.4,.85,q*.25],[.6,.15,q*.4],.1,WEISSW);rohr(sw,[-.4,.85,q*.25],[-.6,.15,q*.4],.1,WEISSW)});sph(.18,ORANGEW,.62,1.9,0,sw,.8,2,.6);sph(.2,ORANGEW,-.9,1.1,0,sw,1,1.8,.6);box(.65,.14,.65,BLAUW,-.1,1.52,0,sw);vm(sw);leben(sw,t=>{sw.rotation.z=Math.sin(t*2)*.16});c.K(7,2.8,1.5);
  spielzeug(g,-8,.1,2,0,2.2);c.K(-8,2,1);spielzeug(g,-6.6,.1,3.8,2,1.6);c.K(-6.5,3.8,1);geschenkberg(g,9.8,-4.6,6);c.K(9.8,-4.6,1.4);kisteH(c,-10,-4.5,.2);kisteH(c,-10,-3,-.3,.9);c.S(-10,-3.8,1.5,2.8);
  tun(2.6,1.4,.2,4,'jubelt',g);c.K(2.6,1.4,.5);[[-10,6],[10,6.4]].forEach(p=>{laterneM(p[0],p[1],g);c.K(p[0],p[1],.35)})},{ende:3.5,platz:12.5})}
function plaetzchen(g,x,y,z,art,s){const p=grp(x,y,z,g);p.scale.setScalar(s||1);const T=[0xd89a48,0xc07830,0xe8b868][art%3];if(art%3===0){cyl(.18,.07,T,0,0,0,p);sph(.07,ROTW,0,.05,0,p,1,.5,1)}else if(art%3===1){[-1,1].forEach(q=>cyl(.11,.07,T,q*.08,0,-.04,p));box(.17,.07,.17,T,0,0,.05,p).rotation.y=.785}else{cone(.18,.08,T,0,0,0,p);const k=cone(.2,.4,0x4aa050,0,.02,0,p);k.rotation.x=Math.PI/2;k.scale.y=.12;k.scale.x=.2;k.scale.z=.4}}
function ortBaeckerei(){O('Weihnachtsbäckerei',(c,g)=>{
  const h=hausW(c,-4.2,-4.6,9,4,5.8,0xf0c890,0xa83a28,{dh:3,tf:0x7a3a2a,tx:-.8,tb:1.7});schornstein(h,-2.6,6,-1.4);
  /* große Brezel als Zeichen am Giebel */
  const b=grp(0,5,3,h);[-.4,.4].forEach(x=>liegend(ring(.5,.14,0xc07830,x,0,0,b,0,16)).rotation.x=0);rohr(b,[-.6,-.45,.05],[.35,.35,.05],.13,0xc07830);rohr(b,[.6,-.45,.05],[-.35,.35,.05],.13,0xc07830);
  /* Steinofen mit Feuerschein */
  const o=grp(6.2,0,-4.4,g);box(4.4,1.1,3.2,STEINW,0,.55,0,o,true);halbkugel(2,2,0xb8603a,0,1.1,-.1,o);for(let i=0;i<16;i++){const a=i*.9,y=1.4+(i%4)*.34,r=Math.sqrt(Math.max(.1,1-Math.pow((y-1.1)/2,2)))*2;box(.55,.22,.14,0x9a4a30,Math.sin(a)*r,y,Math.cos(a)*r-.1,o).rotation.y=a}
  const m=cyl(1,.3,DUNKELW,0,1.55,1.78,o);m.rotation.x=Math.PI/2;const fe=grp(0,1.5,1.9,o);licht(.5,0xff8a18,0,0,0,fe,1.4,.8,.2);licht(.28,0xffd040,0,.05,.08,fe,1.2,1.2,.3);vm(fe);leben(fe,t=>{fe.scale.set(1+Math.sin(t*8)*.08,1+Math.sin(t*13)*.16,1)});box(2.5,.2,.7,SCHNEEW,0,1.1,1.9,o);schornstein(o,0,3.4,-.8);c.S(6.2,-4.4,4.6,3.4);
  /* Tische mit Teig und Plätzchen */
  [[-5.4,1.8],[2.6,1]].forEach((p,i)=>{box(4,.18,1.6,HELLHOLZ,p[0],1,p[1],g,true);[-1.7,1.7].forEach(q=>box(.22,.95,1.3,HOLZ2,p[0]+q,.48,p[1],g));for(let k=0;k<8;k++)plaetzchen(g,p[0]-1.5+(k%4)*.55+(i?0:1.2),1.14,p[1]-.35+Math.floor(k/4)*.65,k+i,1.25);sph(.38,0xf4dca8,p[0]+(i?1.2:-1.3),1.2,p[1],g,1.2,.55,1);const w=cyl(.16,1,HOLZ,p[0]+(i?1.2:-1.3),1.5,p[1],g);w.rotation.z=Math.PI/2;tun(p[0]+(i?1.2:-1.3),p[1]-1.35,0,i*2+1,'ruehrt',g);c.S(p[0],p[1]-.45,4.2,2.8)});
  /* Bleche im Gestell, Mehlsäcke, Zuckerstangen */
  const r=grp(9.8,0,1.4,g);[-.8,.8].forEach(x=>[-.4,.4].forEach(z=>box(.1,2.4,.1,METALLW,x,1.2,z,r)));[.6,1.3,2].forEach(y=>{box(1.7,.08,.9,DUNKELW,0,y,0,r);for(let k=0;k<4;k++)plaetzchen(r,-.6+k*.4,y+.1,0,k,.9)});c.S(9.8,1.4,1.9,1.1);
  [[-10.4,-1],[-10,.4],[9.8,-1.2]].forEach(p=>{sph(.7,0xe8dcc0,p[0],.65,p[1],g,1,1.1,.9);cyl(.25,.3,0xe8dcc0,p[0],1.45,p[1],g);box(.5,.4,.05,BLAUW,p[0],.7,p[1]+.64,g);c.K(p[0],p[1],.75)});
  Wzucker(g,-2.2,0,6,2.6,0);c.K(-2.2,6,.35);Wzucker(g,2.2,0,6,2.6,Math.PI);c.K(2.2,6,.35);tun(8.4,3.6,-.6,4,'winkt',g);c.K(8.4,3.6,.5);steh(-8.6,4.6,.7,2,1.05,g,false);c.K(-8.6,4.6,.5)},{ende:3.5,gerade:1})}
function ortPackhalle(){O('Geschenke-Packhalle mit Förderband',(c,g)=>{
  halleW(c,18,9,-4.4,0x2c6c8c,0x8a2a30,4);
  /* ovales Förderband mit fahrenden Geschenken */
  const P=[];for(let i=0;i<48;i++){const a=i/48*6.283,cs=Math.cos(a),sn=Math.sin(a);P.push([Math.sign(cs)*Math.pow(Math.abs(cs),.5)*6.6,-2.2+Math.sign(sn)*Math.pow(Math.abs(sn),.5)*2.1])}
  for(let i=0;i<48;i++){const a=P[i],b=P[(i+1)%48],l=Math.hypot(b[0]-a[0],b[1]-a[1]),an=Math.atan2(-(b[1]-a[1]),b[0]-a[0]);const q=grp((a[0]+b[0])/2,0,(a[1]+b[1])/2,g);q.rotation.y=an;box(l+.15,.14,1.3,DUNKELW,0,.9,0,q,true);[-.7,.7].forEach(s=>box(l+.15,.2,.1,METALLW,0,.92,s,q));if(i%4===0)[-.55,.55].forEach(s=>box(.14,.85,.14,GELBW,0,.43,s,q))}
  c.S(0,-2.2,14.6,5.6);const B=bahn(P);const band=grp(0,0,0,g);band.userData.keep=1;const L=[];for(let i=0;i<16;i++){const p=grp(0,.97,0,band);Wgeschenk(p,0,0,0,.6+(i%3)*.12,.45+(i%2)*.2,.6,BUNT[i%8],i%2?W_GOLD:W_WEISS,0);vm(p);L.push(p)}
  leben(band,t=>L.forEach((p,i)=>{const q=B.at(t*1.3+i*B.L/16);p.position.set(q[0],.97,q[1]);p.rotation.y=Math.atan2(-q[3],q[2])}));
  /* Stanzmaschine über dem Band und Schornstein-Rohr */
  [-1,1].forEach(s=>box(.35,2.8,.35,GELBW,2.4,1.4,-4.3+s*1.2,g,true));box(1.8,.8,2.8,ROTW,2.4,3,-4.3,g,true);licht(.2,0x60ff90,2,3.55,-3,g);licht(.2,0xffd040,2.8,3.55,-3,g);const st=grp(2.4,2.3,-4.3,g);cyl(.18,1,METALLW,0,.2,0,st);box(1,.2,1,METALLW,0,-.35,0,st);vm(st);leben(st,t=>{st.position.y=2.3-Math.max(0,Math.sin(t*3))*.5});
  tun(-3.6,-.9,Math.PI,0,'ruehrt',g,false,1.1,.8);tun(3.6,.8,Math.PI,3,'haemmert',g);c.K(3.6,.8,.5);tun(-4,1.4,2.9,1,'ruehrt',g);c.K(-4,1.4,.5);tun(0,-2.2,0,5,'jubelt',g,false,0,.9);
  /* Geschenkpapier-Rollen, Stapel, Karren */
  [[-10,-2.5],[-10,-.8]].forEach((p,i)=>{for(let k=0;k<5;k++){const r=cyl(.22,2.2,BUNT[(i*3+k)%8],p[0]+(k%3-1)*.4,1.3+(k>2?.3:0),p[1]+(k%2)*.4,g);r.rotation.z=(k%3-1)*.14}cyl(.7,.8,HOLZ,p[0],.4,p[1],g,true);c.K(p[0],p[1],.8)});
  geschenkberg(g,9.8,-3.4,0);c.K(9.8,-3.4,1.4);geschenkberg(g,9.4,.4,3);c.K(9.4,.4,1.4);geschenkberg(g,-8,4,5);c.K(-8,4,1.4);
  const kw=grp(6.8,0,4.6,g);box(2.4,.3,1.4,ROTW,0,.65,0,kw,true);[-.8,.8].forEach(x=>[-1,1].forEach(s=>cyl(.35,.18,DUNKELW,x,.35,s*.75,kw).rotation.x=Math.PI/2));rohr(kw,[1.2,.7,0],[1.9,1.5,0],.07,METALLW);Wgeschenk(kw,-.4,.8,0,1,.7,.9,GRUENW,W_GOLD,.2);Wgeschenk(kw,.65,.8,0,.65,1,.7,LILAW,W_WEISS,-.2);c.S(6.8,4.6,2.8,1.7);
  [[-10.4,6],[7.2,11]].forEach(p=>{laterneM(p[0],p[1],g);c.K(p[0],p[1],.35)})},{ende:3,platz:12})}
function ortNaehstube(){O('Nähstube',(c,g)=>{
  halleW(c,14,8,-4.8,0xa85888,0x2f5a8a,3.6);
  /* Nähmaschinen mit auf und ab laufender Nadel */
  [[-3.8,-3],[2.6,-3.6]].forEach((p,i)=>{box(2.6,.18,1.2,HELLHOLZ,p[0],1,p[1],g,true);[-1.1,1.1].forEach(q=>box(.16,.95,1,HOLZ2,p[0]+q,.48,p[1],g));const f=i?0x2f8a7a:DUNKELW;box(1.2,.18,.5,f,p[0],1.18,p[1],g);box(.35,.8,.4,f,p[0]+.45,1.6,p[1],g);box(1.15,.3,.36,f,p[0]+.05,2,p[1],g);cyl(.22,.14,GOLDW,p[0]+.74,1.9,p[1],g).rotation.z=Math.PI/2;
    const n=grp(p[0]-.42,1.65,p[1],g);cyl(.04,.6,METALLW,0,-.1,0,n);sph(.09,METALLW,0,.18,0,n);vm(n);leben(n,t=>{n.position.y=1.65+Math.abs(Math.sin(t*9+i))*.18});box(.9,.04,.8,BUNT[i*3],p[0]-.5,1.11,p[1]+.1,g);tun(p[0]-.3,p[1]-1.15,0,i*3,'ruehrt',g);c.S(p[0],p[1]-.4,2.8,2.1)});
  /* Stoffballen, Strümpfe an der Leine, Schneiderpuppe, Wollknäuel */
  for(let i=0;i<10;i++){const r=cyl(.3,1.6,BUNT[(i*3)%8],-5.6+(i%5)*.72+(i>4?.36:0),2.2+Math.floor(i/5)*.55,-8.4,g);r.rotation.x=Math.PI/2}box(4,.14,1.2,HOLZ,-4.2,1.85,-8.3,g);
  box(6,.05,.05,DUNKELW,2.6,3.1,-8.4,g);const so=grp(2.6,3.08,-8.35,g);for(let i=0;i<5;i++){const x=-2.4+i*1.2,f=[ROTW,GRUENW,BLAUW,ROSA,GELBW][i];box(.45,.8,.14,f,x,-.45,0,so);box(.7,.32,.15,f,x+.14,-.95,0,so);box(.52,.2,.18,SCHNEEW,x,-.08,0,so)}vm(so);leben(so,t=>{so.rotation.x=Math.sin(t*1.4)*.12});
  const pu=grp(6,0,-.6,g);cyl(.5,.12,HOLZ3,0,.06,0,pu);cyl(.08,1.1,HOLZ2,0,.6,0,pu);sph(.55,ROTW,0,1.75,0,pu,1,1.25,.8);cone(.8,.9,ROTW,0,1.25,0,pu,true);liegend(ring(.25,.09,SCHNEEW,0,2.35,0,pu,0,12));liegend(ring(.7,.09,SCHNEEW,0,.85,0,pu,0,16));sph(.14,GOLDW,0,2.55,0,pu);box(.1,.9,.05,SCHNEEW,0,1.75,.46,pu);c.K(6,-.6,.85);
  [[-6.6,1.4,.85,ROTW],[-5,2.8,.65,0x2f9a8a],[-7.4,3.4,.5,GELBW],[8,2,.75,LILAW]].forEach((p,i)=>{sph(p[2],p[3],p[0],p[2],p[1],g);[0,1,2].forEach(k=>{const r=ring(p[2],.05,dk(p[3],.75),p[0],p[2],p[1],g,0,16);r.rotation.set(k*1.1,k*.7+i,0)});rohr(g,[p[0]+p[2]*.8,.1,p[1]],[p[0]+p[2]+1,.06,p[1]+.7],.05,p[3]);c.K(p[0],p[1],p[2]+.1)});
  cyl(1.1,.12,HOLZ,3.8,.95,2.6,g,true);cyl(.15,.9,HOLZ2,3.8,.45,2.6,g);[[-.4,0,ROTW],[.3,.3,GRUENW],[.2,-.4,SCHNEEW]].forEach(q=>cyl(.2,.3,q[2],3.8+q[0],1.17,2.6+q[1],g));box(.7,.04,.1,METALLW,3.8,1.04,2.9,g).rotation.y=.5;c.K(3.8,2.6,1.2);
  tun(5.4,5.2,-.4,2,'winkt',g);c.K(5.4,5.2,.45);[[-8.4,6],[8.4,6]].forEach(p=>{laterneM(p[0],p[1],g);c.K(p[0],p[1],.35)});tannchen(g,9.4,-5,4,0,true);c.K(9.4,-5,1.1);tannchen(g,-9.6,-3,3.4,0,false);c.K(-9.6,-3,.9)},{ende:2.5})}
/* ==================== Orte: Rentiere und Schlitten ==================== */
function heuballen(g,x,z,rot,y){const h=grp(x,y||0,z,g);h.rotation.y=rot||0;box(1.7,.9,1,0xe8bc48,0,.45,0,h,true);[-.45,.45].forEach(q=>box(.1,.94,1.04,0xa8782c,q,.45,0,h));return h}
function ortWeide(){O('Rentierweide',(c,g)=>{
  zaunBogen(c,0,-.6,13,11.4,.22,34);
  tierR(g,-6,-4,.4,1.1,0);tierR(g,3.6,-6.2,2.6,1,1);tierR(g,6.6,.6,3.5,1.15,2);tierR(g,-1,2.6,5.6,.7,3);c.S(-6,-4,2.8,1.4,.4);c.S(3.6,-6.2,2.5,1.3,2.6);c.S(6.6,.6,2.9,1.5,3.5);c.S(-1,2.6,1.8,.9,5.6);
  /* grasendes Rentier läuft eine Runde */
  const w=grp(0,0,0);const r=Wrentier(null,w,0,0,0,{gr:.95});r.g.userData.lebendig=true;ohneSchatten(w);vm(r.kopf,...r.beine);vm(w);const WB=bahn(c.weg([[-6,6.2],[-2,7.4],[2.6,7.2],[5.8,5.4],[4.2,4],[1,5.4],[-3,5.2]]));fahren(w,WB,1,0,t=>{richtung(w,WB,t,1.2,t,2);r.beine.forEach((b,i)=>b.rotation.z=Math.sin(t*4+(i<2?0:2.4)+(i%2)*.5)*.4)});
  /* Futterraufe und Tränke */
  const q=grp(-5.6,0,3.2,g);[-1.2,1.2].forEach(x=>[-.5,.5].forEach(z=>rohr(q,[x,0,z],[x,1.5,z*1.3],.09,HOLZ2)));box(2.8,.16,1.2,HOLZ,0,.85,0,q);for(let i=0;i<24;i++){const s=box(.07,.8,.07,i%2?0xe8bc48:0x8aa048,-1.1+(i%12)*.2,1.3,-.3+Math.floor(i/12)*.55,q);s.rotation.z=((i*7)%5-2)*.24}box(3,.14,1.6,HOLZ3,0,2.15,0,q);box(2.9,.18,1.5,SCHNEEW,0,2.3,0,q);[-1.3,1.3].forEach(x=>cyl(.08,1.3,HOLZ2,x,1.5,0,q));c.S(-5.6,3.2,3,1.6);
  box(2.2,.6,1,HOLZ,1.6,.4,-1,g,true);box(1.95,.1,.75,0x6ab8e8,1.6,.72,-1,g);c.S(1.6,-1,2.4,1.2);
  tannchen(g,-9.4,-6.6,5,0,false);c.K(-9.4,-6.6,1.3);tannchen(g,9.6,-5.6,4,0,false);c.K(9.6,-5.6,1.1);[[-2,-8.4],[-3.6,-8]].forEach((p,i)=>{heuballen(g,p[0],p[1],i*.4);c.S(p[0],p[1],1.8,1.2)});tun(-2.4,9.4,.4,2,'winkt',g);c.K(-2.4,9.4,.5)},{ende:12,platz:0})}
function ortStall(){O('Rentierstall',(c,g)=>{
  halleW(c,19,9,-4.6,0x8a3a28,0x5a3a28,4.4);
  /* Boxen mit Rentieren und Stroh */
  [-6.3,0,6.3].forEach((x,i)=>{box(5.4,.14,3.6,0xe0b850,x,.19,-6.6,g);for(let k=0;k<14;k++)box(.7,.04,.07,0xf0d070,x-2.2+(k%5)*1.1,.28,-8+(k%3)*1.1,g).rotation.y=k;tierR(g,x,-6.4,-Math.PI/2+(i-1)*.25,1.1,i+1);c.S(x,-6.5,2,3.2);box(1.8,.5,.08,GOLDW,x,3.45,-8.82,g);sph(.18,BUNT[i*2],x,3.45,-8.72,g,2,.8,.5)});
  [-9.35,-3.15,3.15,9.35].forEach(x=>{box(.2,1.35,3.4,HOLZ,x,.68,-7,g,true);cyl(.17,1.9,HOLZ2,x,.95,-5.2,g,true);sph(.25,GOLDW,x,2,-5.2,g);c.L(x,-8.8,x,-5.2)});
  /* Geschirr mit Glöckchen an der Wand, Sattelbock, Möhrenkorb */
  [-3.15,3.15].forEach(x=>{liegend(ring(.55,.09,ROTW,x,2.9,-8.7,g,0,16)).rotation.x=0;for(let i=0;i<5;i++)sph(.13,GOLDW,x+Math.cos(3.6+i*.55)*.55,2.9+Math.sin(3.6+i*.55)*.55,-8.58,g)});
  const sb=grp(-6.6,0,.4,g);[-.8,.8].forEach(x=>[-.4,.4].forEach(z=>rohr(sb,[x,0,z],[x*.85,1,z*.4],.08,HOLZ2)));cyl(.3,2,HOLZ,0,1.05,0,sb).rotation.z=Math.PI/2;box(1.2,.16,.9,ROTW,0,1.36,0,sb);[-.45,0,.45].forEach(x=>sph(.11,GOLDW,x,1.2,.46,sb));c.S(-6.6,.4,2.2,1);
  const mk=grp(5.6,0,.6,g);cyl(.8,.8,0xb88a48,0,.4,0,mk,true);liegend(ring(.82,.08,HOLZ2,0,.8,0,mk,0,16));for(let i=0;i<10;i++){const a=i*.9,r=(i%3)*.22,m=cone(.12,.6,ORANGEW,Math.cos(a)*r,.98,Math.sin(a)*r,mk);m.rotation.set(Math.cos(a)*.8+Math.PI,0,Math.sin(a)*.8);sph(.09,0x4aa040,Math.cos(a)*r*1.8,1.22,Math.sin(a)*r*1.8,mk,1,1.6,1)}c.K(5.6,.6,.9);
  tun(4,1.6,.7,1,'ruehrt',g);c.K(4,1.6,.45);tun(-3.6,-.8,-.4,4,'winkt',g);c.K(-3.6,-.8,.45);heuballen(g,9.6,-1.8,1.5);heuballen(g,9.7,-1.8,1.7,.92);heuballen(g,9.2,-.1,.4);c.S(9.5,-1,2,3);fass(g,-9.8,-1.4,0x9a5a30);c.K(-9.8,-1.4,.65);
  [[-10.4,5.6],[10.4,5.6]].forEach(p=>{laterneM(p[0],p[1],g);c.K(p[0],p[1],.35)})},{ende:2.5,platz:12})}
function ortWeihnachtsmann(){O('Haus des Weihnachtsmanns',(c,g)=>{
  const h=hausW(c,0,-5.6,12,5.6,7,0xb82a22,0x1f5a3a,{dh:3.8,tf:GRUENW,tb:2,th:2.8});
  /* Anbauten, Veranda, Girlanden, zweiter Schornstein, Herzfenster */
  [-8,8].forEach((x,i)=>{hausW(c,x,-6.2,3.6,3.4,4.6,0x9a2a20,0x1f5a3a,{dh:1.8,tuer:false,rauch:i===1})});
  box(13,.3,2.8,HOLZ,0,.15,-.8,g).receiveShadow=true;const ve=grp(0,0,0,g);c.V.push([ve,{f:.16}]);box(13.4,.2,3,0x1f5a3a,0,3.35,-.75,ve,true).rotation.x=.16;box(13.4,.16,2.2,SCHNEEW,0,3.62,-1.15,ve).rotation.x=.16;[-6.4,-2.6,2.6,6.4].forEach(x=>{stangeGross(ve,x,.45,3.1,.17);c.K(x,.45,.28)});
  bogenGirlande(ve,-6.4,-2.6,3,.45,.6,8);bogenGirlande(ve,2.6,6.4,3,.45,.6,8);schornstein(h,-3.6,8,-1.6);
  [-1,1].forEach(q=>sph(.5,SCHNEEW,q*.36,6.9,3.5,h,1,1,.2));const hz=box(.9,.9,.1,SCHNEEW,0,6.55,3.5,h);hz.rotation.z=.785;[-1,1].forEach(q=>licht(.34,0xffd870,q*.3,6.88,3.6,h,1,1,.2));lbox(.58,.58,.08,0xffd870,0,6.6,3.6,h).rotation.z=.785;
  [-4.4,4.4].forEach(x=>{tannchen(g,x,-.9,2.5,.3,true);c.K(x,-.9,.7)});
  /* der Weihnachtsmann winkt vor dem Haus */
  const w=grp(2.2,0,3.2,g);w.userData.figur=1;const m=Wmann(null,w,0,0,-.25,{gr:1.25});vm(m.kopf);vm(m.armL);vm(m.armR);vm(m.g,m.kopf,m.armL,m.armR);m.g.userData.frei=0;w.userData.keep=1;leben(w,t=>{m.armR.rotation.z=2.35+Math.sin(t*3.4)*.35;m.kopf.rotation.y=Math.sin(t*.6)*.3});c.K(2.2,3.2,.9);
  /* Lehnstuhl, Wunschzettelsack, Geschenke, Schlitten */
  const s=grp(-3.8,0,2.2,g);s.rotation.y=.4;box(1.6,.5,1.3,0x2c6a40,0,.65,0,s,true);box(1.6,1.8,.36,0x2c6a40,0,1.55,-.6,s,true);[-.88,.88].forEach(x=>box(.3,.65,1.3,HOLZ2,x,1.02,0,s));[-.65,.65].forEach(x=>[-.5,.5].forEach(z=>cyl(.1,.4,HOLZ3,x,.2,z,s)));sph(.3,ROTW,.1,1.05,-.2,s,1.6,.8,.8);c.K(-3.8,2.2,1.15);
  sph(1,0x9a2a22,6.4,.85,2.6,g,1,.95,1);cyl(.38,.45,0x9a2a22,6.4,1.85,2.6,g);liegend(ring(.38,.1,GOLDW,6.4,1.82,2.6,g,0,14));Wgeschenk(g,6.2,1.9,2.6,.5,.5,.5,BLAUW,W_GOLD,.4);Wzucker(g,6.75,1.6,2.8,1.1,0);c.K(6.4,2.6,1.1);
  geschenkberg(g,-7.8,.4,2);c.K(-7.8,.4,1.4);geschenkberg(g,9.6,0,5);c.K(9.6,0,1.4);
  [[-6,6.6],[6.4,6.8],[-11,2],[11,3.4]].forEach(p=>{laterneM(p[0],p[1],g);c.K(p[0],p[1],.35)});schneemannBau(g,-10,6.4,.5,.9,0);c.K(-10,6.4,.9);tun(-6,3.8,.8,1,'jubelt',g);c.K(-6,3.8,.45);tannchen(g,11.4,-3.6,5.4,0,true);c.K(11.4,-3.6,1.4);tannchen(g,-11.6,-4,4.6,0,true);c.K(-11.6,-4,1.2)},{ende:5.5})}
function ortSchlittenhalle(){O('Schlittenhalle',(c,g)=>{
  halleW(c,19,9,-4.6,0x2a5a72,0xa83a28,4.4);
  /* der große rote Schlitten und zwei weitere */
  cyl(3.4,.3,DUNKELW,0,.15,-4,g);const s=Wschlitten(g,0,.3,-4,{});s.g.rotation.y=-.35;s.g.scale.setScalar(1.35);Wgeschenk(s.g,-.3,.65,.2,1.1,.9,1,GRUENW,W_GOLD,.3);Wgeschenk(s.g,.7,.65,-.3,.8,1.1,.8,BLAUW,W_WEISS,-.2);c.S(0,-4,6.4,3.8,-.35);
  [[-6.8,GRUENW],[6.8,0x2f6cc0]].forEach((p,i)=>{const q=Wschlitten(g,p[0],.1,-5.4,{farbe:p[1]});q.g.rotation.y=i?-2.1:-1;q.g.scale.setScalar(.85);c.S(p[0],-5.4,3.8,2.4,i?-2.1:-1)});
  /* Farbtöpfe, Werkzeugwand, Kufen */
  [[-4.6,.2,ROTW],[-3.7,.8,GOLDW],[-4.9,1.2,GRUENW],[-3.6,-.3,BLAUW]].forEach(p=>{cyl(.36,.6,METALLW,p[0],.3,p[1],g,true);cyl(.32,.08,p[2],p[0],.62,p[1],g);sph(.1,p[2],p[0]+.34,.5,p[1]+.1,g,.4,1.8,.6)});rohr(g,[-3.7,.6,.8],[-3.2,1.3,1],.05,HELLHOLZ);box(.16,.24,.1,DUNKELW,-3.17,1.36,1.02,g);c.K(-4.2,.5,1.2);
  for(let i=0;i<4;i++){const x=-7.8+i*.8;box(.14,1.6,.1,METALLW,x,2.6,-8.78,g);if(i%2)box(.55,.3,.14,DUNKELW,x,3.5,-8.75,g);else liegend(ring(.26,.07,DUNKELW,x,3.5,-8.75,g,4.5,12)).rotation.x=0}
  [3.2,3.7].forEach((y,i)=>{box(3.4,.14,.1,GOLDW,6.2,y,-8.76,g);liegend(ring(.28,.07,GOLDW,7.9,y+.28,-8.76,g,Math.PI*1.2,12)).rotation.x=0});
  const bk=grp(5,0,.4,g);box(2.6,.2,1,HOLZ,0,.9,0,bk,true);[-1.1,1.1].forEach(x=>box(.2,.85,.8,HOLZ2,x,.43,0,bk));box(2.2,.12,.16,GOLDW,0,1.1,0,bk);box(.4,.22,.2,ROTW,-.8,1.13,.28,bk);c.S(5,.4,2.8,1.2);
  tun(5,-.7,0,2,'haemmert',g);c.K(5,-.7,.45);tun(-2.4,-.8,-.9,5,'ruehrt',g);c.K(-2.4,-.8,.45);tun(2.2,1.6,-.2,0,'winkt',g);c.K(2.2,1.6,.45);
  rodel(g,-8.2,1.8,1.2,ROTW);rodel(g,-8.4,3.6,1.4,GRUENW);c.S(-8.3,2.7,2,3.2);geschenkberg(g,9.6,-1.6,1);c.K(9.6,-1.6,1.4);[[-10.4,5.8],[10.4,5.8]].forEach(p=>{laterneM(p[0],p[1],g);c.K(p[0],p[1],.35)})},{ende:2.5,platz:12})}
function ortFlugplatz(){O('Flug-Übungsplatz',(c,g)=>{
  liegend(ring(7,.16,ROTW,0,.08,-1,g,0,32));liegend(ring(3.4,.14,SCHNEEW,0,.09,-1,g,0,24));
  /* Startrampe */
  const r=grp(-8,0,-6,g);r.rotation.y=-.6;const sl=box(6.4,.25,3,HOLZ,.2,1.3,0,r,true);sl.rotation.z=.4;[-1,1].forEach(s=>{const q=box(6.4,.14,.18,ROTW,.2,1.5,s*1.45,r);q.rotation.z=.4;[-2.2,0,2.2].forEach(x=>box(.2,1.3+x*.4,.2,HOLZ2,.2+x*.92,(1.3+x*.4)/2,s*1.3,r))});for(let i=-2;i<=2;i++)licht(.16,0xffe060,.2+i*1.2,1.56+i*.5,1.55,r);c.S(-7.9,-5.9,6.6,3.4,-.6);
  /* Flugringe auf Stangen, Windsack */
  [[-9.4,2.8,4,0],[8.6,-6.4,5.2,1],[9.2,3.4,4.2,2]].forEach(p=>{const rg=grp(0,0,0,g);c.V.push([rg,{f:.18}]);cyl(.14,p[2],HOLZ2,p[0],p[2]/2,p[1],rg,true);const q=ring(1.4,.18,[ROTW,GOLDW,GRUENW][p[3]],p[0],p[2]+1.4,p[1],rg,0,22);q.rotation.y=.5+p[3];for(let i=0;i<8;i++){const a=i*.785;licht(.12,0xffffff,p[0]+Math.cos(a)*1.4*Math.cos(.5+p[3]),p[2]+1.4+Math.sin(a)*1.4,p[1]-Math.cos(a)*1.4*Math.sin(.5+p[3]),rg)}c.K(p[0],p[1],.35)});
  cyl(.12,5,METALLW,1,2.5,-9,g,true);c.K(1,-9,.3);const ws=grp(1,4.9,-9,g);for(let i=0;i<5;i++){const k=cyl(.5-i*.07,.5,i%2?SCHNEEW:ORANGEW,.4+i*.48,0,0,ws);k.rotation.z=Math.PI/2}vm(ws);leben(ws,t=>{ws.rotation.y=.5+Math.sin(t*.4)*.4;ws.rotation.z=Math.sin(t*3)*.08-.1});
  /* zwei Rentiere üben das Fliegen */
  [0,1].forEach(i=>{const w=grp(0,0,0);const rn=Wrentier(null,w,0,0,0,{gr:.9,fell:i?0x8a5a34:0xb08054});liegend(ring(.55,.09,ROTW,.15,1,0,rn.g,0,14)).rotation.set(0,Math.PI/2,0);ohneSchatten(w);vm(rn.kopf,...rn.beine);vm(w);const cx=c.x0,cz=c.z0-1;w.userData.keep=1;leben(w,t=>{const a=t*.55+i*Math.PI,x=cx+Math.cos(a)*(6.4+i),z=cz+Math.sin(a)*(5.4+i*.6);w.position.set(x,2.6+Math.sin(a*2+i)*1.4,z);w.rotation.y=Math.atan2(-Math.cos(a),-Math.sin(a));w.rotation.z=Math.cos(a*2+i)*.2;rn.beine.forEach((b,k)=>b.rotation.z=Math.sin(t*7+(k<2?0:2.4))*.6)},0)});
  tierR(g,-4,5,.3,.9,3);c.S(-4,5,2.2,1.1,.3);tun(4.4,5.2,-.5,1,'jubelt',g);c.K(4.4,5.2,.45);tun(1.6,-1,.2,3,'winkt',g);c.K(1.6,-1,.45);steh(6.4,5.8,-.7,5,1.1,g,false);c.K(6.4,5.8,.45);
  bank(g,-8.4,7,.5,BLAUW);sperrKasten(c.x0-8.4,c.z0+7,2.4,.9,.5);heuballen(g,10.4,-1.4,1.4);c.S(10.4,-1.4,1.2,1.9)},{ende:7.5,platz:0})}
function ortScheune(){O('Futterscheune',(c,g)=>{
  const h=hausW(c,-1.6,-5,10.4,4.6,6.4,0xa8342a,0x5a3a28,{dh:3.6,tuer:false,rauch:false});
  /* großes offenes Scheunentor mit Heu */
  box(4.4,3.6,.14,0x2a1a10,0,1.8,3.24,h);[-1,1].forEach(s=>{const t=box(2.1,3.6,.16,0x7a2a20,s*3.35,1.8,3.34,h);[-1,1].forEach(q=>box(.12,4,.08,SCHNEEW,s*3.35,1.8,3.44,h).rotation.z=q*.52);box(2.2,.16,.1,SCHNEEW,s*3.35,3.65,3.44,h)});[0,1,2,3,4].forEach(i=>heuballen(h,-1.2+(i%3)*1.2,3.5-(i>2?0:.1),0,i>2?.92:0).scale.set(.65,1,.4));
  c.S(-1.6,-1.7,4.6,.8);
  [[-9,-1],[-9.2,1],[-8.8,0]].forEach((p,i)=>{heuballen(g,p[0],p[1],i*.2+1.4,i===2?.92:0)});c.S(-9,0,1.8,3.8);
  /* Möhrenkisten, Moossäcke, Äpfel */
  [[6.4,-3],[7.8,-2.6],[7,-1.4]].forEach((p,i)=>{kisteH(c,p[0],p[1],i*.3);for(let k=0;k<8;k++){const x=p[0]-.4+(k%4)*.27,z=p[1]-.2+Math.floor(k/4)*.35;if(i<2){const m=cone(.1,.5,ORANGEW,x,1.05,z,g);m.rotation.x=Math.PI+(k%3-1)*.4;sph(.08,0x4aa040,x,1.35,z,g,1,1.6,1)}else sph(.18,k%3?0xd8302a:0x9ac040,x,1.02,z,g)}});c.S(7,-2.4,3,2.6);
  [[8.6,1.6],[9.4,3],[7.8,3.2]].forEach(p=>{sph(.65,0xc8a468,p[0],.58,p[1],g,1,1,.95);cyl(.22,.3,0xc8a468,p[0],1.25,p[1],g);sph(.25,0x6a9a50,p[0],1.45,p[1],g,1,.7,1);c.K(p[0],p[1],.7)});
  /* Heuwagen */
  const w=grp(-4.6,0,4.4,g);w.rotation.y=.25;box(3.4,.25,1.8,HOLZ,0,.85,0,w,true);[-1,1].forEach(s=>{box(3.4,.6,.12,HOLZ2,0,1.25,s*.9,w);[-1.1,1.1].forEach(x=>{cyl(.55,.18,HOLZ3,x,.55,s*1.05,w).rotation.x=Math.PI/2;cyl(.2,.22,GOLDW,x,.55,s*1.05,w).rotation.x=Math.PI/2})});for(let i=0;i<9;i++)sph(.6,i%2?0xe8bc48:0xd8aa38,-1.1+(i%3)*1.1,1.5+(i>5?.4:0),-.4+Math.floor(i/3)%2*.8,w,1.1,.75,1);rohr(w,[1.7,.8,0],[3,.25,0],.09,HOLZ2);c.S(-4.6,4.4,3.8,2.3,.25);
  tierR(g,2.6,3.6,2.7,.75,2);c.S(2.6,3.6,1.9,1,2.7);tun(4.6,1.2,-.3,0,'ruehrt',g);c.K(4.6,1.2,.45);tun(-5,.2,.4,3,'winkt',g);c.K(-5,.2,.45);
  tannchen(g,9,-7,4.6,0,false);c.K(9,-7,1.2);laterneM(6,6.4,g);c.K(6,6.4,.35)},{ende:3.5})}
/* ==================== Orte: Eisvergnügen ==================== */
function ortRodelhang(){O('Rodelhang',(c,g)=>{
  const hu=grp(0,0,0,g);c.V.push([hu,{f:.1}]); /* alles auf dem Hügel wird gemeinsam niedrig, wenn er die Figur verdeckt */
  /* Schneehügel mit Bahn nach vorn */
  const hg=gK('hang',()=>new THREE.SphereGeometry(1,24,10,0,Math.PI*2,0,Math.PI/2));const H=7.4,RX=9.4,RZ=9,CZ=-3.4;
  teilG(hg,0xd4e2f8,0,0,CZ,RX,H,RZ,hu,true);teilG(hg,0xc8d8f4,-6.6,0,CZ-2.6,5,4,4.6,hu,true);teilG(hg,0xdce8fc,7,0,CZ-2,4.6,3.4,4.2,hu,true);
  const hh=(x,z)=>{const q=1-(x*x)/(RX*RX)-((z-CZ)*(z-CZ))/(RZ*RZ);return q>0?H*Math.sqrt(q):0};
  /* flache Auslauframpe aus Schnee: schließt an den Hügel an und läuft sanft aus */
  const ZT2=CZ+6.2,ZE=CZ+14.6,Y0=hh(0,ZT2),rampe=z=>z<=ZT2?0:z>=ZE?0:Y0*Math.pow(1-(z-ZT2)/(ZE-ZT2),1.35),breit=x=>{const u=Math.max(0,Math.min(1,(Math.abs(x)-2.8)/3.8));return 1-u*u*(3-2*u)};
  const hp=(x,z)=>Math.max(hh(x,z),rampe(z)*breit(x));
  {const NX=24,NZ=30,P=[],I=[],X0=-6.8,X1=6.8,Z0=ZT2-.4,Z1=ZE;for(let j=0;j<=NZ;j++)for(let i=0;i<=NX;i++){const x=X0+(X1-X0)*i/NX,z=Z0+(Z1-Z0)*j/NZ;P.push(x,j===0?Math.max(0,hh(x,z)-.12):hp(x,z)+.012,z)}
    for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++){const a=j*(NX+1)+i;I.push(a,a+NX+1,a+1,a+1,a+NX+1,a+NX+2)}const q=new THREE.BufferGeometry();q.setAttribute('position',new THREE.Float32BufferAttribute(P,3));q.setIndex(I);q.computeVertexNormals();const m=new THREE.Mesh(q,mat(0xd4e2f8));m.receiveShadow=true;hu.add(m)}
  /* Bahn: Randfähnchen, Treppe an der Seite, Gipfelfahne */
  for(let i=0;i<=11;i++){const z=CZ+1+i*1.05;[-1,1].forEach(s=>{const x=s*(2.7+Math.min(i,8)*.12),y=hp(x,z);cyl(.06,1,HOLZ2,x,y+.5,z,hu);box(.5,.3,.04,s>0?ROTW:0x2f6cc0,x+.25,y+.88,z,hu)})}
  /* Treppe: feste Stufen vom Boden bis auf den Hügel */
  {const zs=CZ+.6,y7=hh(-7,zs);for(let i=0;i<14;i++){const x=-11.4+i*.62,y=x<-7?Math.max(.2,(x+11.7)/4.7*y7):hh(x,zs);box(.64,y+.1,1.5,i%2?HOLZ:0x8e5a2c,x,(y+.1)/2,zs,hu,true);box(.66,.08,1.56,SCHNEEW,x-.1,y+.14,zs,hu).scale.x=.4;if(i%2===0)cyl(.07,1.1,HOLZ2,x,y+.6,zs+.85,hu)}}
  c.S(-9.6,CZ+.6,4.2,1.8);
  /* blau schimmernde Rodelbahnen, kleine Tannen und Steine auf dem Hügel */
  [-1.5,1.5].forEach(bx=>{for(let i=0;i<24;i++){const z=CZ+.9+i*.56,z2=z+.56,x=bx*(.55+Math.min(i,14)*.045),y=hp(x*.95,z),y2=hp(x*.95,z2),l=Math.hypot(z2-z,y2-y),q=grp(x*.95,(y+y2)/2+.045,(z+z2)/2,hu);q.rotation.x=Math.atan2(y-y2,z2-z);box(1.05,.05,l+.08,i%2?0x9cc8f4:0xaed4f8,0,0,0,q)}});
  [[-6.2,-2.6,1.8],[-5,-6.4,2.4],[5.6,-5.6,2.2],[6.4,-1.8,1.7],[-3.6,-9,2],[3.4,-9.4,2.6],[0,-10.6,1.8],[7.2,.4,1.5]].forEach(p=>tannchen(hu,p[0],p[1],p[2],hh(p[0],p[1])-.25,false));
  [[-7.6,-4],[7.8,-4.4],[4.8,-2.4]].forEach((p,i)=>felsK(p[0],p[1],.55+(i%2)*.25,hu,0x7a849c).position.y=hh(p[0],p[1]));
  cyl(.14,2.6,HOLZ2,0,H+1.2,CZ-.4,hu,true);box(1.5,.8,.06,ROTW,.76,H+2,CZ-.4,hu);box(1.5,.22,.08,SCHNEEW,.76,H+2,CZ-.4,hu);
  steh(-1.6,CZ,0,2,.9,hu).g.position.y=hh(-1.6,CZ)-.1;
  c.K(0,CZ,8.9);c.K(-6.6,CZ-2.6,4.6);c.K(7,CZ-2,4.3);c.K(-4.6,CZ+4,4);c.K(4.6,CZ+4,4);c.S(0,CZ+9.6,9.6,6.8);
  /* Kinder und Wichtel rodeln */
  for(let i=0;i<5;i++){const w=grp(0,0,0,hu);rodel(w,0,0,0,BUNT[(i*3)%8]);const m=i%2?kind(w,i,.8):wicht(w,i,.68);m.g.position.set(-.1,.05,0);m.g.rotation.y=Math.PI/2;m.bl.rotation.x=m.br.rotation.x=-1.45;m.al.rotation.x=m.ar.rotation.x=-1.1;ohneSchatten(w);vm(w);w.userData.keep=1;
    const sp=-1.6+(i%3)*1.6;leben(w,t=>{const p=((t*.18+i*.2)%1),q=Math.min(1,p/.86),s=q*q*(1.5-.5*q),z=CZ+.6+s*(ZE+.2-CZ-.6),x=sp*(.4+Math.min(.75,s)),y=hp(x*.95,z-.5),y2=hp(x*.95,z+.5);w.position.set(x*.95,hp(x*.95,z)+.07,z);w.rotation.set(0,-Math.PI/2,Math.max(-.75,Math.min(0,Math.atan2(y2-y,1))));w.visible=p>.03},0)}
  /* Rodelverleih unten */
  rodel(g,-9.6,6.4,.3,GRUENW);rodel(g,-9.4,8,-.2,GELBW);c.S(-9.5,7.2,2.2,2.6);tun(8.8,7,-.8,1,'jubelt',g,true);c.K(8.8,7,.5);winker(-6.6,9.6,.5,4,g);c.K(-6.6,9.6,.45);laterneM(10.6,4,g);c.K(10.6,4,.35);tannchen(g,11.6,-.6,4.4,0,false);c.K(11.6,-.6,1.2);tannchen(g,-11.8,2,3.8,0,false);c.K(-11.8,2,1)},{ende:11.5,platz:0})}
function ortSchneemann(){O('Schneemann-Wiese',(c,g)=>{
  [[-8.4,-6,1.35,0],[-2.8,-8,1,1],[3.6,-6.6,1.55,2],[8.8,-3.6,.9,3],[-9.2,1.6,1.05,4],[-3.4,-2,.75,5],[8.2,4,1.2,6],[1.2,-1.4,.6,7],[-6,7,.65,8]].forEach((p,i)=>{schneemannBau(g,p[0],p[1],-p[0]*.04,p[2],p[3]);c.K(p[0],p[1],p[2]*.9)});
  /* ein Schneemann wird gebaut: Wichtel rollen eine große Kugel */
  const ro=grp(3.4,0,2.4,g);const ku=grp(0,.95,0,ro);sph(.95,0xe8f0fc,0,0,0,ku);[[.7,.4,.4],[-.5,-.6,.5],[0,.6,-.7],[-.8,.3,-.2]].forEach(p=>sph(.28,0xd0def4,p[0],p[1],p[2],ku));vm(ku);const w=tun(-1.7,0,Math.PI/2,2,'haemmert',ro,false);
  ro.userData.keep=1;leben(ro,t=>{const s=Math.sin(t*.5)*1.6;ro.position.x=c.x0*0+3.4+s;ku.rotation.z=-s*1.1},0);c.S(3.4,2.4,6,2.2);
  /* halbfertiger Schneemann, Kiste mit Hüten, Möhren */
  sph(.8,WEISSW,-3.6,.65,3.4,g);sph(.55,WEISSW,-3.6,1.65,3.4,g);c.K(-3.6,3.4,.85);tun(-2,3.8,-1.5,5,'ruehrt',g,true);c.K(-2,3.8,.5);
  kisteH(c,-3.4,7.4,.2);cyl(.45,.07,DUNKELW,-3.6,.98,7.4,g);cyl(.28,.45,DUNKELW,-3.6,1.24,7.4,g);cone(.3,.55,ROTW,-2.9,1.2,7.3,g);[0,1,2].forEach(i=>cone(.09,.4,ORANGEW,-3.2+i*.18,1,7.75,g).rotation.x=1.5);c.S(-3.4,7.4,1.4,1.2);
  winker(5.6,6.8,-.5,0,g);c.K(5.6,6.8,.45);for(let i=0;i<14;i++){const a=i*2.4;sph(.2+(i%3)*.08,WEISSW,Math.cos(a)*(3+i*.55),.12,Math.sin(a)*(3+i*.4)-1,g)}
  bank(g,10.6,1,-1.57,BLAUW);c.S(10.6,1,.9,2.4);tannchen(g,11,-8,4.8,0,false);c.K(11,-8,1.3);laterneM(-10.4,6,g);c.K(-10.4,6,.35)},{ende:6,platz:0})}
function ortEisbahn(){O('Eislaufbahn auf dem See',(c,g)=>{
  const RX=13.6,RZ=10.4,CZ=-2.2;
  const eis=cyl(1,.12,0x78c4ee,0,.08,CZ,g);eis.scale.set(RX,.12,RZ);eis.receiveShadow=true;const e2=cyl(1,.04,0x96d4f6,0,.15,CZ,g);e2.scale.set(RX*.72,.04,RZ*.72);
  for(let i=0;i<26;i++){const a=i*2.4,r=.15+((i*37)%70)/100;const q=ring(1+((i*13)%5)*.45,.03,0xe4f6ff,Math.cos(a)*r*RX*.8,.18,CZ+Math.sin(a)*r*RZ*.8,g,2.2+(i%3),14);q.rotation.x=Math.PI/2;q.rotation.z=a}
  /* rote Bande rundum */
  const n=44;for(let i=0;i<n;i++){const a=i/n*6.283,b=(i+1)/n*6.283,p=[Math.cos(a)*(RX+.5),CZ+Math.sin(a)*(RZ+.5)],q=[Math.cos(b)*(RX+.5),CZ+Math.sin(b)*(RZ+.5)],l=Math.hypot(q[0]-p[0],q[1]-p[1]),an=Math.atan2(-(q[1]-p[1]),q[0]-p[0]);box(l+.08,.7,.3,ROTW,(p[0]+q[0])/2,.4,(p[1]+q[1])/2,g,true).rotation.y=an;box(l+.1,.16,.42,SCHNEEW,(p[0]+q[0])/2,.82,(p[1]+q[1])/2,g).rotation.y=an;c.L(p[0],p[1],q[0],q[1])}
  /* Eisläuferinnen und Eisläufer drehen Runden und Pirouetten */
  for(let i=0;i<14;i++){const w=grp(0,0,0);const m=i%2?kind(w,i,.95):wicht(w,i,.82);m.g.rotation.y=Math.PI/2;[m.bl,m.br].forEach(b=>box(.1,.08,.7,METALLW,0,-1.02,.07,b));ohneSchatten(w);vm(m.g,m.bl,m.br,m.al,m.ar);m.g.userData.frei=0;w.userData.keep=1;
    if(i<12){const ri=i<3?0:i<7?1:2,nr2=i-[0,3,7][ri],anz=[3,4,5][ri],rx=[5,8.3,11.6][ri],rz=[3.5,5.9,8.4][ri],v=[.5,-.36,.3][ri];leben(w,t=>{const a=t*v+nr2*6.2832/anz+ri*.4,x=Math.cos(a)*rx,z=Math.sin(a)*rz;w.position.set(c.x0+x,.12,c.z0+CZ+z);const dx=-Math.sin(a)*rx*Math.sign(v),dz=Math.cos(a)*rz*Math.sign(v);w.rotation.y=Math.atan2(-dz,dx);w.rotation.x=Math.sin(t*4+i)*.08;const q=Math.sin(t*3.4+i)*.5;m.bl.rotation.x=q;m.br.rotation.x=-q;m.al.rotation.z=-1.1;m.ar.rotation.z=1.1},0)}
    else leben(w,t=>{w.position.set(c.x0+(i===12?-1.6:1.8),.12,c.z0+CZ+(i===12?.8:-.8));w.rotation.y=t*(i===12?4:-3.2);m.al.rotation.z=-2;m.ar.rotation.z=2;m.bl.rotation.x=.5},0)}
  /* Schlittschuh-Verleih und Zuschauer */
  const h=hausW(c,-10.6,10.2,3.6,2.5,2.4,0x2f6cc0,DUNKELROT,{rauch:false,tuer:false,dh:1.3});fenster(h,0,1.5,1.2,1.8,1);[-1.2,0,1.2].forEach(x=>{box(.28,.35,.4,WEISSW,x,.55,1.45,h);box(.06,.08,.6,METALLW,x,.33,1.45,h)});
  [[-4.6,10.4],[6,10.4]].forEach(p=>{bank(g,p[0],p[1],3.14,GRUENW);c.S(p[0],p[1],2.4,.9)});tun(9,9.8,3,3,'jubelt',g,true);c.K(9,9.8,.5);winker(11,8.4,2.5,0,g);c.K(11,8.4,.45);
  [[-15,1],[15,1],[-9,-12.6],[9,-12.6],[3.2,11.6],[-2.8,11.6]].forEach((p,i)=>{stangeGross(g,p[0],p[1],3.6,.17);licht(.35,0xffe28a,p[0],3.9,p[1],g);c.K(p[0],p[1],.35)})},{ende:10.2,platz:0})}
function ortSkulpturen(){O('Eisskulpturen-Garten',(c,g)=>{
  scheibeW(11.2,.05,0xa89484,c.x0,.028,c.z0,scene);
  const sockel=(x,z,r)=>{cyl(r,.8,0x3a4c7a,x,.4,z,g,true);cyl(r+.12,.14,SCHNEEW,x,.84,z,g);c.K(x,z,r+.15);for(let i=0;i<4;i++){const a=i*1.571+.78;licht(.14,[0x60d8ff,0xc890ff,0x60ffc0,0xffa0d0][i],x+Math.cos(a)*(r+.25),.18,z+Math.sin(a)*(r+.25),g)}const q=grp(x,.9,z,g);return q};
  const E=(r,x,y,z,par,sx,sy,sz)=>{const m=new THREE.Mesh(gSph,GLAS);m.position.set(x,y,z);m.scale.set(r*(sx||1),r*(sy||1),r*(sz||1));par.add(m);return m};
  const Z=(r,a,b,par)=>{const d=new THREE.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]),l=d.length(),m=new THREE.Mesh(gCyl,GLAS);m.position.set((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2);m.scale.set(r,l,r);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());par.add(m);return m};
  /* Schwan */
  let s=sockel(-6.4,-4.4,1.8);E(1,0,.8,0,s,1.4,.75,.9);Z(.24,[.8,1,0],[1.35,2.1,0],s);Z(.22,[1.35,2.1,0],[1,2.8,0],s);E(.36,1.15,2.9,0,s,1.2,.9,.9);const sn=cone(.14,.55,0xffa030,1.65,2.84,0,s);sn.rotation.z=-1.8;[-1,1].forEach(q=>{sph(.06,DUNKELW,1.32,3,q*.29,s);const f=E(.85,-.4,1.2,q*.75,s,1.3,.7,.25);f.rotation.z=.35;E(.4,-1.4,1.45,q*.4,s,1.3,.6,.3)});
  /* Rentier */
  s=sockel(0,-7,1.8);E(.6,0,1.35,0,s,1.7,.9,.8);[[.6,.3],[.6,-.3],[-.6,.3],[-.6,-.3]].forEach(p=>Z(.13,[p[0],0,p[1]],[p[0],1.2,p[1]],s));Z(.2,[.65,1.5,0],[1,2.3,0],s);E(.34,1.15,2.45,0,s,1.4,.9,.9);[-1,1].forEach(q=>{sph(.06,DUNKELW,1.4,2.55,q*.27,s);Z(.08,[.9,2.65,q*.12],[.6,3.6,q*.5],s);Z(.06,[.76,3.1,q*.3],[1.2,3.45,q*.45],s);Z(.06,[.68,3.35,q*.4],[.25,3.7,q*.6],s)});sph(.1,DUNKELW,1.62,2.42,0,s);
  /* Rakete */
  s=sockel(6.4,-4.4,1.6);Z(.7,[0,.5,0],[0,2.8,0],s);const sp=new THREE.Mesh(gCone,GLAS);sp.position.set(0,3.5,0);sp.scale.set(.72,1.4,.72);s.add(sp);for(let i=0;i<3;i++){const q=grp(0,0,0,s);q.rotation.y=i*2.09;const f=new THREE.Mesh(gBox,GLAS);f.position.set(0,.65,.9);f.scale.set(.14,1.1,.6);q.add(f)}liegend(ring(.3,.07,0x60d8ff,0,2.2,.7,s,0,14)).rotation.x=0;licht(.3,0xffa030,0,.3,0,s,1.4,.6,1.4);
  /* Herz */
  s=sockel(-7.6,2.6,1.4);{const geo=gK('eisherz',()=>{const f=new THREE.Shape();for(let i=0;i<=40;i++){const a=i/40*6.2832,x=Math.pow(Math.sin(a),3)*1.15,y=(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))/16*1.15;if(i)f.lineTo(x,y);else f.moveTo(x,y)}const q=new THREE.ExtrudeGeometry(f,{depth:.5,bevelEnabled:false});q.translate(0,0,-.25);return q});const m=new THREE.Mesh(geo,GLAS);m.position.set(0,2.15,0);s.add(m);Z(.14,[0,0,0],[0,.95,0],s);
    for(let i=0;i<34;i++){const a=i/34*6.2832,x=Math.pow(Math.sin(a),3)*1.15,y=(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))/16*1.15;licht(.095,0xff5a9a,x,2.15+y,.27,s)}}
  /* Bär */
  s=sockel(7.6,2.6,1.4);E(.85,0,.85,0,s,1,1.1,.85);E(.55,0,2.15,0,s);E(.28,0,2.02,.46,s);sph(.1,DUNKELW,0,2.08,.72,s);[-1,1].forEach(q=>{E(.22,q*.42,2.65,0,s);sph(.07,DUNKELW,q*.2,2.3,.5,s);E(.3,q*.8,1.1,.2,s,.8,1.5,.8);E(.34,q*.5,.2,.55,s,1,.8,1.4)});
  /* Schloss in der Mitte, dreht sich langsam */
  s=sockel(3.5,1.1,1.8);const sch=grp(0,0,0,s);sch.userData.frei=1;const bl=(x,z,r,h)=>{Z(r,[x,0,z],[x,h,z],sch);const m=new THREE.Mesh(gCone,GLAS);m.position.set(x,h+r*1.1,z);m.scale.set(r*1.35,r*2.2,r*1.35);sch.add(m);sph(.1,GOLDW,x,h+r*2.3,z,sch)};bl(0,0,.55,2.2);[[1.1,1.1],[-1.1,1.1],[1.1,-1.1],[-1.1,-1.1]].forEach(p=>bl(p[0],p[1],.32,1.3));const w=new THREE.Mesh(gBox,GLAS);w.position.set(0,.45,0);w.scale.set(2.3,.9,2.3);sch.add(w);box(.5,.7,.06,0x2a3a6a,0,.36,1.18,sch);
  /* Bildhauerin an einem Eisblock */
  const q=new THREE.Mesh(gBox,GLAS);q.position.set(-3.4,1.1,4.8);q.scale.set(1.4,2.2,1.4);g.add(q);c.S(-3.4,4.8,1.6,1.6);tun(-1.8,5.2,-1.6,2,'haemmert',g,true);c.K(-1.8,5.2,.5);for(let i=0;i<10;i++){const m=new THREE.Mesh(gBox,GLAS);m.position.set(-4.6+(i*7%11)*.28,.15,3.6+(i*5%9)*.34);m.scale.setScalar(.14+(i%3)*.08);m.rotation.set(i,i*2,0);g.add(m)}
  steh(4.4,5.4,-.4,5,1.1,g,false);c.K(4.4,5.4,.45);winker(5.8,5,-.7,1,g);c.K(5.8,5,.45);bank(g,-10.4,-1,1.57,BLAUW);c.S(-10.4,-1,.9,2.4);[[-9.6,6.6],[9.6,6.6],[-10.6,-7],[10.6,-7]].forEach(p=>{laterneM(p[0],p[1],g);c.K(p[0],p[1],.35)})},{ende:7,platz:0})}
function ortSchneeburg(){O('Kletter-Schneeburg',(c,g)=>{
  const B=0xe4eefc,B2=0xc4d6f4;
  const mauerS=(x0,z0,x1,z1,h)=>{const l=Math.hypot(x1-x0,z1-z0),an=Math.atan2(-(z1-z0),x1-x0),q=grp((x0+x1)/2,0,(z0+z1)/2,g);q.rotation.y=an;box(l,h,1.1,B,0,h/2,0,q,true);for(let r=1;r<h/.7;r++){box(l+.02,.07,1.14,B2,0,r*.7,0,q);for(let i=0;i<l/1.5-1;i++)box(.07,.7,1.14,B2,-l/2+.8+i*1.5+(r%2)*.7,r*.7-.35,0,q)}for(let i=0;i<Math.floor(l/1.5);i++)box(.75,.55,1.15,B,-l/2+.7+i*1.5,h+.27,0,q);c.L(x0,z0,x1,z1,.65);c.V.push([q,{f:.14}])};
  const TUERME=[];const turm=(x,z,r,h,f)=>{const tg=grp(0,0,0,g);TUERME.push(tg);c.V.push([tg,{f:.12}]);cyl(r,h,B,x,h/2,z,tg,true);for(let y=.8;y<h;y+=.8)cyl(r+.03,.08,B2,x,y,z,tg);for(let i=0;i<8;i++){const a=i*.785;box(.55,.6,.4,B,x+Math.cos(a)*r*.85,h+.3,z+Math.sin(a)*r*.85,tg).rotation.y=-a}lbox(.5,.7,.1,0x2a4a8a,x,h*.62,z+r+.02,tg);cyl(.08,2,HOLZ2,x,h+1.2,z,tg);const fl=grp(x,h+2,z,tg);box(1.2,.65,.06,f,.62,0,0,fl);vm(fl);leben(fl,t=>{fl.rotation.y=Math.sin(t*1.8+x)*.5});c.K(x,z,r+.1)};
  mauerS(-8,-7.6,8,-7.6,3);turm(-8.6,-7.4,1.7,4.8,ROTW);turm(8.6,-7.4,1.7,4.8,0x2f6cc0);turm(-8.6,.4,1.5,3.4,GELBW);turm(8.6,.4,1.5,3.4,GRUENW);mauerS(-8.6,-6,-8.6,-1,1.9);mauerS(8.6,-6,8.6,-1,1.9);mauerS(-7.2,.4,-2.6,.4,1.6);mauerS(2.6,.4,7.2,.4,1.6);
  /* Torbogen */
  const bg2=grp(0,0,0,g);c.V.push([bg2,{f:.14}]);[-2.2,2.2].forEach(x=>{box(.9,3.6,1.3,B,x,1.8,.4,bg2,true);c.S(x,.4,.9,1.3)});box(5.4,.9,1.3,B,0,4,.4,bg2,true);[-1.8,-.6,.6,1.8].forEach(x=>box(.7,.55,1.35,B,x,4.7,.4,bg2));bogenGirlande(bg2,-2,2,3.4,.35,1.15,8);
  /* Rutsche, Kletternetz, Leiter mit kletternden Kindern */
  const ru=grp(-4.6,0,-4.6,g);box(2.2,.25,2.2,B2,0,2.5,-1.4,ru,true);[-.9,.9].forEach(x=>box(.2,2.5,.2,HOLZ2,x,1.25,-2.2,ru));const bahnR=box(1.4,.16,4.2,0x4ab0e8,0,1.35,1.35,ru,true);bahnR.rotation.x=.6;[-.75,.75].forEach(x=>box(.14,.35,4.2,ROTW,x,1.5,1.35,ru).rotation.x=.6);c.S(-4.6,-4.6,2.4,5.6);
  const ki=grp(0,0,0,ru);const m=kind(ki,3,.7);m.bl.rotation.x=m.br.rotation.x=-1.4;m.al.rotation.z=-2.4;m.ar.rotation.z=2.4;ohneSchatten(ki);vm(ki);leben(ki,t=>{const p=(t*.3)%1,q=Math.min(1,p/.55);ki.position.set(0,2.5-q*q*2.6,-.5+q*q*3.9);ki.visible=p<.72},0);
  const nz=grp(5,0,-6.8,g);for(let i=0;i<5;i++)rohr(nz,[-1.6+i*.8,0,1.4],[-1.6+i*.8,2.9,0],.05,HOLZ2);for(let j=1;j<5;j++)box(3.3,.08,.08,ROTW,0,j*.6,1.4-j*.28,nz);c.S(5,-6,3.4,1.6);
  [[4.4,0],[5.8,1]].forEach(p=>{const w=grp(p[0],0,-5.6,g);const k=kind(w,p[1]*3+1,.72);k.g.rotation.y=Math.PI;k.al.rotation.x=-2.5;k.ar.rotation.x=-2.5;ohneSchatten(w);vm(k.g,k.al,k.ar,k.bl,k.br);k.g.userData.frei=0;leben(w,t=>{const s=Math.sin(t*.8+p[1]*2.4)*.5+.5;w.position.set(p[0],s*1.6,-5.5-s*.75);k.al.rotation.x=-2.5+Math.sin(t*6)*.5;k.ar.rotation.x=-2.5-Math.sin(t*6)*.5;k.bl.rotation.x=Math.sin(t*6)*.5;k.br.rotation.x=-Math.sin(t*6)*.5},0)});
  tun(-8.6,-7.4,0,2,'jubelt',TUERME[0],false,4.8,.8);tun(2.4,-5.4,.1,4,'jubelt',g);c.K(2.4,-5.4,.45);winker(-4.4,3,.3,1,g,true);c.K(-4.4,3,.5);steh(4.8,3.4,-.4,3,1.05,g,false);c.K(4.8,3.4,.45);
  [[-10,5.4],[10,5.4]].forEach(p=>{laterneM(p[0],p[1],g);c.K(p[0],p[1],.35)});rodel(g,8.4,6.6,2.4,ROTW);c.S(8.4,6.6,1.8,1.8)},{ende:4,platz:12})}
function iglu(c,x,z,r,rot){const g=grp(x,0,z,c.g);g.rotation.y=rot||0;halbkugel(r,r*.94,0xe6f0fe,0,0,0,g);for(let i=1;i<5;i++){const y=i*r*.19,q=Math.sqrt(1-Math.pow(y/(r*.94),2))*r;liegend(ring(q+.005,.035,0xa8c0e4,0,y,0,g,0,22))}for(let i=0;i<18;i++){const a=i*.76,y=(i%4)*r*.19+r*.1,q=Math.sqrt(1-Math.pow(y/(r*.94),2))*r;box(.06,r*.19,.06,0xa8c0e4,Math.cos(a)*q,y,Math.sin(a)*q,g)}
  /* Eingangstunnel mit warmem Licht */
  const t=cyl(r*.42,r*.7,0xdae8fc,0,0,r*.98,g);t.rotation.x=Math.PI/2;liegend(ring(r*.42,.12,0xa8c0e4,0,0,r*1.33,g,Math.PI,16)).rotation.x=0;const d=cyl(r*.3,.08,0x6a3a20,0,0,r*1.34,g);d.rotation.x=Math.PI/2;lscheibe(r*.2,.1,0xffc860,0,.05,r*1.36,g).rotation.x=Math.PI/2;sph(.2,GOLDW,0,r*.96,0,g);
  const cs=Math.cos(rot||0),sn=Math.sin(rot||0);c.K(x,z,r+.1);c.K(x+sn*r*1.05,z+cs*r*1.05,r*.48)}
function feuerschale(c,x,z){const g=c.g;[-1,1].forEach(a=>rohr(g,[x+a*.6,0,z],[x-a*.2,.8,z],.08,DUNKELW));sph(.75,DUNKELW,x,.85,z,g,1,.45,1);liegend(ring(.72,.09,DUNKELW,x,.98,z,g,0,16));[0,1,2].forEach(i=>{const h=cyl(.12,1,HOLZ2,x,1.05,z,g);h.rotation.set(1.57,i*1.05,0)});
  const f=grp(x,1.1,z,g);const fl=(r,h,f2,x2,z2)=>{const m=new THREE.Mesh(gK('fk'+f2,()=>lgeo('sph',f2)),LM);m.position.set(x2,h*.45,z2);m.scale.set(r,h*.6,r);f.add(m)};fl(.42,1,0xff6a10,0,0);fl(.26,1.35,0xffa820,.1,.1);fl(.16,.9,0xffe860,-.15,.2);fl(.2,.8,0xff8a18,-.25,-.15);vm(f);leben(f,t=>{f.scale.set(1+Math.sin(t*11)*.1,1+Math.sin(t*7+x)*.22+Math.sin(t*17)*.1,1+Math.cos(t*9)*.1)});c.K(x,z,.85)}
function ortIglus(){O('Iglu-Dorf',(c,g)=>{
  iglu(c,-7.6,-4.4,2.8,.6);iglu(c,.2,-7.4,3.2,0);iglu(c,7.8,-4.2,2.6,-.6);iglu(c,-8.6,3.8,2.1,1.3);iglu(c,8.8,3.4,2.2,-1.3);
  feuerschale(c,0,-.4);[[-2.8,-.4],[2.8,-.4],[0,-3.2]].forEach((p,i)=>{box(i===2?2:.7,.55,i===2?.7:2,0xc4d6f4,p[0],.28,p[1],g,true);box(i===2?1.9:.65,.12,i===2?.65:1.9,[ROTW,GRUENW,BLAUW][i],p[0],.6,p[1],g);c.S(p[0],p[1],i===2?2.1:.8,i===2?.8:2.1)});
  tun(-1.9,1.8,2.3,1,'ruehrt',g,true);c.K(-1.9,1.8,.5);winker(2.4,2,-2.4,4,g);c.K(2.4,2,.45);steh(-4.6,-2.6,.9,2,1.05,g,false);c.K(-4.6,-2.6,.45);tun(4.6,-1.4,-.8,5,'jubelt',g);c.K(4.6,-1.4,.45);
  rodel(g,-5,5.6,.4,GRUENW);c.S(-5,5.6,1.9,1.1);rodel(g,4.6,6,-.8,ROTW);c.S(4.6,6,1.7,1.5);
  /* Schneeblöcke zum Weiterbauen */
  for(let i=0;i<9;i++){const x=5.4+(i%3)*.95+(i>5?.4:0),y=.3+Math.floor(i/3)*.55;box(.85,.5,.7,i%2?0xdce8fc:0xc8dcf8,x,y,-.2+(i%2)*.1+7*0,g,true)}c.S(6.4,-.2,3,.9);
  [[-3.4,5],[3,7],[-11,-1],[11,-.8]].forEach(p=>{laterneM(p[0],p[1],g);c.K(p[0],p[1],.35)});tannchen(g,-11.4,-7,4.2,0,false);c.K(-11.4,-7,1.1);tannchen(g,11,-8,3.6,0,false);c.K(11,-8,1)},{ende:3,platz:0})}
/* ==================== Orte: Natur und Forschung ==================== */
function ortWinterwald(){O('Winterwald mit Futterstellen',(c,g)=>{
  [[-11,-8,6.4],[-6,-10.4,5],[0,-11,6.8],[6.4,-10,5.4],[11,-7.4,6],[-12,-1,5],[12,-.6,5.6],[-11,6.4,4.2],[11.4,6.6,4.6],[-3,-8,3.4],[8.6,-4,3.2]].forEach((p,i)=>{const tg=grp(0,0,0,g);if(p[2]>4)c.V.push([tg,{f:.2}]);tannchen(tg,p[0],p[1],p[2],0,false);c.K(p[0],p[1],p[2]*.22)});
  /* Futterraufe für Rehe */
  const q=grp(-5.4,0,-4,g);[-1.4,1.4].forEach(x=>[-.7,.7].forEach(z=>cyl(.12,2.2,HOLZ2,x,1.1,z,q,true)));[-1,1].forEach(s=>{const d=box(3.6,.14,1.2,HOLZ3,0,2.5,s*.5,q,true);d.rotation.x=s*.45;box(3.5,.12,.9,SCHNEEW,0,2.66,s*.42,q).rotation.x=s*.45});box(2.8,.5,.9,HOLZ,0,1,0,q);for(let i=0;i<22;i++){const s=box(.07,.6,.07,i%2?0xe8bc48:0xc89c34,-1.2+(i%11)*.24,1.45,-.25+Math.floor(i/11)*.45,q);s.rotation.z=((i*7)%5-2)*.3}c.S(-5.4,-4,3.2,1.8);
  [[-2.4,-3,3.3,1.1],[-7.4,-.8,1.1,1],[-8.2,-5.8,.3,.75]].forEach((p,i)=>{const r=reh(g,p[0],p[1],p[2],p[3]);vm(r.kopf);r.g.userData.keep=1;vm(r.g,r.kopf);leben(r.g,t=>{const s=Math.max(0,Math.sin(t*.7+i*2.4));r.kopf.rotation.z=-s*1.1;r.kopf.position.y=1.7-s*.55});c.S(p[0],p[1],1.9*p[3],.8*p[3],p[2])});
  /* Vogelhäuser mit Futter, Vögel */
  [[4.4,-3.4],[7.4,2],[2.4,3.4]].forEach((p,i)=>{cyl(.12,1.8,HOLZ2,p[0],.9,p[1],g,true);box(1.4,.14,1.2,HOLZ,p[0],1.85,p[1],g);[-.55,.55].forEach(x=>[-.45,.45].forEach(z=>cyl(.05,.8,HOLZ2,p[0]+x,2.3,p[1]+z,g)));dach(g,p[0],2.65,p[1],1.8,1.4,.6,BUNT[i*2],HELLHOLZ);for(let k=0;k<7;k++)sph(.07,0xe8c050,p[0]-.3+(k%4)*.2,1.96,p[1]-.2+(k%2)*.3,g);
    for(let k=0;k<2;k++){const v=grp(p[0]+(k?-.45:.5),2.08,p[1]+(k?.35:.1),g);vogel(v,0,0,0,i+k,1);v.rotation.y=k?.6:2.6;vm(v);leben(v,t=>{v.rotation.z=-Math.max(0,Math.sin(t*5+i+k*2))*.6;v.position.y=2.08+Math.max(0,Math.sin(t*1.3+i*3+k))*.18})}c.K(p[0],p[1],.5)});
  /* Baumstumpf mit Eichhörnchen, Hasen */
  [[5.4,-6.2],[-3.6,3.8]].forEach((p,i)=>{cyl(.75,.8,HOLZ2,p[0],.4,p[1],g,true);cyl(.68,.08,HELLHOLZ,p[0],.84,p[1],g);const h=grp(p[0],.86,p[1],g);hoernchen(h,0,0,0,i?-.5:2.4);vm(h);leben(h,t=>{h.rotation.y=Math.sin(t*1.7+i*3)*.8;h.position.y=.86+Math.max(0,Math.sin(t*3+i))*.12});c.K(p[0],p[1],.8)});
  [[1.4,-5,.4],[8.6,.2,2.6],[-6.4,4,5.4]].forEach((p,i)=>{const h=grp(p[0],0,p[1],g);hase(h,0,0,p[2],i===1?0x8a7c74:0xb89878);vm(h);leben(h,t=>{const s=Math.max(0,Math.sin(t*2+i*2.1));h.position.y=s*s*.55});c.K(p[0],p[1],.45)});
  tun(3.4,6.8,-.5,0,'ruehrt',g);c.K(3.4,6.8,.45);sph(.5,0xc8a468,4.4,.45,7,g);cyl(.18,.25,0xc8a468,4.4,.98,7,g);c.K(4.4,7,.55);bank(g,-6.8,8.4,2.9,GRUENW);c.S(-6.8,8.4,2.4,.9)},{ende:6,platz:0})}
function huette(c,x,z,f){const g=grp(x,0,z,c.g);box(1.8,1.3,1.8,f,0,.65,0,g,true);dach(g,0,1.3,0,2.1,1.9,.8,HOLZ3,f);const e=cyl(.45,.1,0x24180e,0,.5,.9,g);e.rotation.x=Math.PI/2;box(.9,.5,.1,0x24180e,0,.25,.9,g);c.S(x,z,2.1,2.1)}
function ortHunde(){O('Hundeschlitten-Station',(c,g)=>{
  [[-9.4,-7,ROTW],[-5.8,-8.4,0x2f6cc0],[-2.2,-9,GELBW],[1.4,-8.4,GRUENW]].forEach((p,i)=>{huette(c,p[0],p[1],p[2]);const h=husky(g,p[0]+.2,p[1]+2.2,-Math.PI/2+(i-1.5)*.3,1,i,i%2===0);vm(h.kopf);h.g.userData.keep=1;vm(h.g,h.kopf);leben(h.g,t=>{h.kopf.rotation.y=Math.sin(t*1.1+i*2)*.55;h.kopf.rotation.z=Math.sin(t*.7+i)*.18});c.K(p[0]+.2,p[1]+2.2,.75)});
  /* Schlittengespann läuft eine große Runde */
  const w=grp(0,0,0);const T=[];for(let i=0;i<6;i++){const q=grp(1.2+Math.floor(i/2)*1.75,0,(i%2?-.55:.55),w),h=husky(q,0,0,0,.72,i,false);vm(h.g,...h.beine);T.push(h)}rodel(w,-2.8,0,0,0x8a4a24).scale.set(1.35,1.3,1.5);const m=wicht(w,1,.8);m.g.position.set(-3.9,.5,0);m.g.rotation.y=Math.PI/2;m.al.rotation.x=m.ar.rotation.x=-1.3;box(1,.55,.75,0x8a6a3a,-2.5,1,0,w);box(1.05,.14,.8,SCHNEEW,-2.5,1.32,0,w);box(8,.04,.05,DUNKELW,1.2,.62,0,w);ohneSchatten(w);vm(m.g);
  const P=[];for(let i=0;i<48;i++){const a=i/48*6.283;P.push([c.x0+1+Math.cos(a)*9.6,c.z0+1.4+Math.sin(a)*6])}
  const B=bahn(P);fahren(w,B,3.2,0,t=>{T.forEach((h,i)=>{h.beine.forEach((b,k)=>b.rotation.z=Math.sin(t*10+(k<2?0:2.6)+i*.9)*.7);h.g.position.y=Math.abs(Math.sin(t*10+i))*.12})});
  /* Näpfe, Futterkisten, Geschirrständer */
  [[-9.4,-3],[-4,-4.4],[3.8,-8]].forEach(p=>{cyl(.35,.22,ROTW,p[0],.11,p[1],g);cyl(.27,.05,0x9a7a50,p[0],.23,p[1],g)});
  const gs=grp(7.4,0,-8,g);[-1.2,1.2].forEach(x=>cyl(.1,2,HOLZ2,x,1,0,gs,true));box(2.8,.14,.14,HOLZ,0,1.9,0,gs);[-.8,0,.8].forEach((x,i)=>{liegend(ring(.4,.07,[ROTW,BLAUW,GRUENW][i],x,1.45,0,gs,0,14)).rotation.x=0});c.S(7.4,-8,2.8,.5);kisteH(c,10,-6,.3);kisteH(c,9.8,-4.8,-.2,.8);c.S(9.9,-5.4,1.4,2.4);
  tun(-12,-2.6,1.2,3,'winkt',g,true);c.K(-12,-2.6,.5);tun(-3.2,.8,.1,4,'jubelt',g);const h2=husky(g,-4.6,1.4,.3,.62,2,true);vm(h2.g);c.K(-3.9,1.1,1.4);
  [[-11,6],[11,7.4]].forEach(p=>{laterneM(p[0],p[1],g);c.K(p[0],p[1],.35)});tannchen(g,-12.4,-9,5,0,false);c.K(-12.4,-9,1.3);tannchen(g,12.4,-10,4.2,0,false);c.K(12.4,-10,1.1)},{ende:3,platz:0})}
const EISM=new THREE.MeshLambertMaterial({color:0xa8dcf8,emissive:0x14344a});
function ortEispalast(){O('Eispalast',(c,g)=>{
  const W=0x9cd4f6,W2=0x6ab0e4,W3=0xcdeeff;
  /* Boden mit Muster, begehbar */
  box(20,.12,16,0x5c9cd8,0,.07,-3,g).receiveShadow=true;for(let i=-4;i<=4;i++)for(let j=-3;j<=3;j++)if((i+j)%2===0){const q=box(1.5,.03,1.5,0x8cc8f2,i*2.1,.15,-3+j*2.1,g);q.rotation.y=.785}liegend(ring(3.4,.14,W3,0,.19,-3,g,0,30));
  c.wand=[-13.4,-9.4];c.wandF=.07;
  /* Rückwand hoch mit Spitzbogenfenstern, Seitenwände halbhoch, vorn niedrig mit Tor */
  box(20,5.4,.7,W,0,2.7,-11,g,true);box(20.4,.35,.95,SCHNEEW,0,5.5,-11,g);for(let i=0;i<13;i++)box(.8,.6,.75,W,-9+i*1.5,5.9,-11,g);[-6.4,-2.2,2.2,6.4].forEach((x,i)=>{lbox(1.3,2.2,.1,[0x8ae8ff,0xd8b0ff,0x8affd0,0xffc0e0][i],x,2.6,-10.6,g);const s=lbox(.92,.92,.1,[0x8ae8ff,0xd8b0ff,0x8affd0,0xffc0e0][i],x,3.7,-10.6,g);s.rotation.z=.785;box(.1,2.4,.14,W3,x,2.7,-10.55,g)});c.L(-10,-11,10,-11,.5);
  const zinne=(x0,z0,x1,z1,h)=>{const l=Math.hypot(x1-x0,z1-z0),an=Math.atan2(-(z1-z0),x1-x0),q=grp((x0+x1)/2,0,(z0+z1)/2,g);q.rotation.y=an;box(l,h,.6,W,0,h/2,0,q,true);box(l+.1,.2,.8,SCHNEEW,0,h+.08,0,q);for(let i=0;i<Math.floor(l/1.6);i++){const k=cone(.28,.8,W3,-l/2+.8+i*1.6,h+.55,0,q);}for(let i=0;i<Math.floor(l/2.4);i++)box(.14,h,.68,W2,-l/2+1.2+i*2.4,h/2,0,q);c.L(x0,z0,x1,z1,.35)};
  zinne(-10,-11,-10,5,2.1);zinne(10,-11,10,5,2.1);zinne(-10,5,-3,5,1.3);zinne(3,5,10,5,1.3);
  /* Türme */
  const turm=(x,z,r,h,f)=>{cyl(r,h,W,x,h/2,z,g,true);[.5,h-.4].forEach(y=>cyl(r+.18,.32,W2,x,y,z,g));cyl(r+.28,.28,SCHNEEW,x,h+.08,z,g);const k=cone(r*1.45,r*3,f,x,h+r*1.55,z,g,true);cone(r*.8,r*1.5,SCHNEEW,x,h+r*2.3,z,g);sph(r*.3,GOLDW,x,h+r*3.15,z,g);for(let y=2;y<h-1;y+=1.8)lbox(.35,.7,.1,0xd8f4ff,x,y,z+r+.02,g);c.K(x,z,r+.2)};
  turm(-10,-11,1.5,7,0x3a7ac8);turm(10,-11,1.5,7,0x3a7ac8);turm(0,-12.4,2,8.6,0x5a58c0);turm(-4.6,-11.6,.9,7,0x2a9ab8);turm(4.6,-11.6,.9,7,0x2a9ab8);turm(-10,5,.9,2.8,0x2a9ab8);turm(10,5,.9,2.8,0x2a9ab8);
  /* Torbogen am Eingang */
  const et=grp(0,0,0,g);c.V.push([et,{f:.2}]);[-3,3].forEach(x=>{cyl(.55,3.8,W3,x,1.9,5,et,true);cone(.8,1.6,0x3a7ac8,x,4.6,5,et);sph(.22,GOLDW,x,5.5,5,et);c.K(x,5,.6)});const bo=ring(3,.24,W3,0,3.5,5,et,Math.PI,24);for(let i=1;i<8;i++){const a=i*Math.PI/8;licht(.17,[0x8ae8ff,0xffffff][i%2],Math.cos(a)*3,3.5+Math.sin(a)*3,5.2,et)}
  /* Eisthron, Säulen, Leuchter, Eisblumen */
  box(3.4,.35,2.2,W2,0,.3,-8.6,g,true);box(2,.7,1.2,W3,0,.8,-8.8,g,true);box(2,2.6,.4,W3,0,2,-9.5,g,true);[-1.15,1.15].forEach(x=>{box(.35,1.2,1.3,W,x,1.1,-8.8,g);sph(.28,GOLDW,x,1.85,-8.2,g)});box(1.7,.24,1,ROTW,0,1.25,-8.75,g);sph(.35,GOLDW,0,3.5,-9.5,g);c.S(0,-8.8,3.6,2.4);
  [[-6.4,-7],[6.4,-7],[-6.4,-1],[6.4,-1]].forEach((p,i)=>{cyl(.5,3.4,W3,p[0],1.7,p[1],g,true);cyl(.75,.3,W2,p[0],.28,p[1],g);cyl(.75,.3,W2,p[0],3.4,p[1],g);licht(.45,[0x8ae8ff,0xd8b0ff][i%2],p[0],3.95,p[1],g);for(let k=0;k<3;k++){const r=ring(.52,.05,SCHNEEW,p[0],.9+k*.8,p[1],g,0,14);r.rotation.x=Math.PI/2+.2}c.K(p[0],p[1],.7)});
  /* schwebender Kristall in der Mitte */
  const kh=grp(0,0,0,g),kr=grp(0,3.4,-3,kh);const km=new THREE.Mesh(gK('kristall',()=>new THREE.OctahedronGeometry(1,0)),EISM);km.scale.set(.75,1.15,.75);kr.add(km);for(let i=0;i<6;i++){const a=i*1.047;licht(.14,[0x8ae8ff,0xffffff,0xd8b0ff][i%3],Math.cos(a)*1.4,Math.sin(i*2)*.3,Math.sin(a)*1.4,kr)}vm(kr);leben(kr,t=>{kr.rotation.y=t*.6;kr.position.y=3.6+Math.sin(t*1.2)*.3});c.V.push([kh,{weg:1}]);
  [[-8,2.4],[8,2.4],[-8,-9],[8,-9]].forEach((p,i)=>{for(let k=0;k<5;k++){const q=cone(.22,1+((k*3+i)%4)*.4,k%2?W3:W2,p[0]+Math.cos(k*1.26)*.5*(k?1:0),.5+((k*3+i)%4)*.2,p[1]+Math.sin(k*1.26)*.5*(k?1:0),g);q.rotation.z=Math.cos(k*1.26)*.25*(k?1:0);q.rotation.x=-Math.sin(k*1.26)*.25*(k?1:0)}c.K(p[0],p[1],.8)});
  tun(-4.2,-5.6,.5,0,'winkt',g);c.K(-4.2,-5.6,.45);tun(4.2,1,-.7,3,'jubelt',g,true);c.K(4.2,1,.5);steh(-4.6,2,.6,4,.95,g);c.K(-4.6,2,.45);
  [[-6,8],[6,8]].forEach(p=>{laterneM(p[0],p[1],g);c.K(p[0],p[1],.35)})},{ende:8,platz:0,gerade:1})}
function ortWetter(){O('Wetterstation',(c,g)=>{
  /* Messhaus auf Stelzen */
  const h=grp(-4.4,0,-5,g);c.V.push([h,{f:.16}]);[-2,2].forEach(x=>[-1.4,1.4].forEach(z=>cyl(.17,1.4,HOLZ3,x,.7,z,h,true)));box(5.4,.3,4,HOLZ,0,1.5,0,h,true);box(4.8,2.5,3.4,ORANGEW,0,2.9,0,h,true);dach(h,0,4.15,0,5.2,3.8,1.4,0x34466e,ORANGEW);tuer(h,-1,1.72,BLAUW,1.2,2);fenster(h,1.2,3,1.72,1.3,1.1);for(let i=0;i<3;i++)box(1.4,.2,.4,HOLZ2,-1,1.3-i*.4,2.2+i*.4,h);c.S(-4.4,-5,5.4,4.2);c.S(-5.4,-2.2,1.6,1.4);
  /* großes Thermometer */
  const th=grp(2,0,-6.4,g);c.V.push([th,{f:.18}]);box(1.5,5.2,.3,WEISSW,0,2.9,0,th,true);cyl(.2,.4,HOLZ2,0,.2,0,th);cyl(.17,3.6,0xcfe0ee,-.15,3.35,.2,th);sph(.42,ROTW,-.15,1.3,.2,th);for(let i=0;i<10;i++)box(i%2?.25:.42,.07,.05,DUNKELW,.35,1.9+i*.33,.18,th);const fl=grp(-.15,1.55,.26,th);cyl(.11,1,ROTW,0,.5,0,fl);vm(fl);leben(fl,t=>{fl.scale.y=1.1+Math.sin(t*.35)*.55});c.S(2,-6.4,1.7,.6);
  /* Windmesser, Windfahne, Windsack */
  cyl(.13,4.8,METALLW,6.6,2.4,-4.4,g,true);const an=grp(6.6,4.95,-4.4,g);sph(.18,DUNKELW,0,0,0,an);for(let i=0;i<3;i++){const a=i*2.094,x=Math.cos(a),z=Math.sin(a);rohr(an,[0,0,0],[x*1.1,0,z*1.1],.05,METALLW);const s=sph(.3,ROTW,x*1.15,0,z*1.15,an,1,1,.65);s.rotation.y=-a}vm(an);leben(an,t=>{an.rotation.y=t*3.4});c.K(6.6,-4.4,.35);
  cyl(.11,3.6,METALLW,8.8,1.8,-.6,g,true);const wf=grp(8.8,3.7,-.6,g);box(1.8,.09,.09,DUNKELW,0,0,0,wf);const sp=cone(.24,.55,GOLDW,1.05,0,0,wf);sp.rotation.z=-1.571;box(.55,.6,.07,GOLDW,-.85,0,0,wf);vm(wf);leben(wf,t=>{wf.rotation.y=Math.sin(t*.45)*1.2+.4});c.K(8.8,-.6,.35);
  /* Wetterhäuschen, Regenmesser, Satellitenschüssel, Solarplatte */
  const wh=grp(2.6,0,-1.6,g);[-.5,.5].forEach(x=>[-.4,.4].forEach(z=>cyl(.07,1.2,HOLZ2,x,.6,z,wh)));box(1.4,1,1.1,WEISSW,0,1.7,0,wh,true);for(let i=0;i<5;i++)box(1.44,.05,1.14,0xa8b0c0,0,1.32+i*.2,0,wh);box(1.7,.18,1.4,SCHNEEW,0,2.3,0,wh);c.S(2.6,-1.6,1.6,1.3);
  cyl(.3,1.2,METALLW,5.4,.6,1,g,true);cone(.45,.4,METALLW,5.4,1.35,1,g).rotation.x=Math.PI;c.K(5.4,1,.45);
  const sc2=grp(-8.8,0,1,g);cyl(.14,1.6,METALLW,0,.8,0,sc2,true);const n=grp(0,1.9,0,sc2);n.rotation.set(-.7,.5,0);cyl(1,.18,WEISSW,0,0,0,n,true);cyl(.82,.2,0xc4ccdc,0,.03,0,n);cyl(.05,.9,DUNKELW,0,.5,0,n);sph(.13,ROTW,0,.98,0,n);c.K(-8.8,1,.7);
  const so=grp(8.8,0,-7.6,g);cyl(.1,1,METALLW,0,.5,0,so);const f=grp(0,1.2,0,so);f.rotation.x=.7;box(2.4,.1,1.5,0x24407a,0,0,0,f,true);for(let i=-1;i<=1;i++)box(.05,.12,1.5,METALLW,i*.6,0,0,f);c.S(8.8,-7.6,2.6,1.4);
  /* Wetterballon schwebt an der Leine */
  const ba=grp(-8,0,-6.6,g);ba.userData.keep=1;const bk=grp(0,0,0,ba);sph(1.4,0xff7a50,0,7.4,0,bk,1,1.15,1);sph(.18,DUNKELW,0,5.75,0,bk);box(.04,3.6,.04,DUNKELW,0,3.9,0,bk);box(.7,.55,.55,WEISSW,0,2.2,0,bk);licht(.1,ROTW,0,2.55,.2,bk);vm(bk);leben(bk,t=>{bk.position.y=Math.sin(t*.9)*.35},0);box(1,.4,1,HOLZ,-8,.2,-6.6,g);box(.14,.2,.14,DUNKELW,-8,.48,-6.6,g);const le=grp(-8,.4,-6.6,g);box(.045,1,.045,DUNKELW,0,.5,0,le);vm(le);leben(le,t=>{le.scale.y=1.55+Math.sin(t*.9)*.35},0);c.K(-8,-6.6,.8);
  tun(.4,1,.5,2,'ruehrt',g,true);c.K(.4,1,.5);tisch(g,-2.6,2.4,.9);box(.8,.55,.1,DUNKELW,-2.6,1.4,2.2,g);lbox(.68,.44,.06,0x70f0b0,-2.6,1.4,2.27,g);c.K(-2.6,2.4,1);tun(-4.6,2.8,1.8,5,'winkt',g);c.K(-4.6,2.8,.45);
  [[-7.4,6.4],[7.4,6]].forEach(p=>{laterneM(p[0],p[1],g);c.K(p[0],p[1],.35)})},{ende:3.5})}
function ortPolarturm(){O('Polarlicht-Turm',(c,g)=>{
  /* hoher Holzturm mit Aussichtsplattform und Fernrohr */
  const H=9.4,t=grp(0,0,-4,g);c.V.push([t,{f:.12}]);box(7,.4,7,STEINW,0,.2,0,t);
  [-1,1].forEach(a=>[-1,1].forEach(b=>rohr(t,[a*3,0,b*3],[a*1.9,H,b*1.9],.24,HOLZ)));
  for(let i=0;i<3;i++){const y0=i*H/3+.3,y1=(i+1)*H/3,q0=3-1.1*y0/H,q1=3-1.1*y1/H;[[1,0],[0,1],[-1,0],[0,-1]].forEach(d=>{const p=(s,q)=>d[0]?[d[0]*q,0,s*q]:[s*q,0,d[1]*q];const a=p(-1,q0),b=p(1,q1),e=p(1,q0),f=p(-1,q1);rohr(t,[a[0],y0,a[2]],[b[0],y1,b[2]],.09,HOLZ2);rohr(t,[e[0],y0,e[2]],[f[0],y1,f[2]],.09,HOLZ2)});box(q1*2+.3,.18,.18,HOLZ3,0,y1,q1,t);box(q1*2+.3,.18,.18,HOLZ3,0,y1,-q1,t);box(.18,.18,q1*2,HOLZ3,q1,y1,0,t);box(.18,.18,q1*2,HOLZ3,-q1,y1,0,t)}
  box(5.8,.35,5.8,HOLZ,0,H+.15,0,t,true);[-1,1].forEach(s=>{box(5.8,.16,.16,ROTW,0,H+1.3,s*2.8,t);box(.16,.16,5.8,ROTW,s*2.8,H+1.3,0,t);for(let i=0;i<5;i++){box(.14,1.1,.14,ROTW,-2.8+i*1.4,H+.8,s*2.8,t);box(.14,1.1,.14,ROTW,s*2.8,H+.8,-2.8+i*1.4,t)}});
  [-1,1].forEach(a=>[-1,1].forEach(b=>cyl(.13,2.8,HOLZ2,a*2.3,H+1.7,b*2.3,t)));cone(4.3,2.2,0x2a3a6a,0,H+4.1,0,t,true).rotation.y=.785;cone(2.1,1.1,SCHNEEW,0,H+4.75,0,t).rotation.y=.785;sph(.35,GOLDW,0,H+5.4,0,t);
  for(let i=0;i<12;i++){const a=i*.524;licht(.18,[0x60ffb0,0x60d8ff,0xc890ff][i%3],Math.cos(a)*2.9,H-.1,Math.sin(a)*2.9,t)}
  const fr=grp(1,H+1.5,1.8,t);const r=cyl(.28,1.8,GOLDW,0,.2,0,fr,true);r.rotation.x=1.1;cyl(.36,.16,DUNKELW,0,.6,.82,fr).rotation.x=1.1;cyl(.08,1.1,DUNKELW,0,-.5,0,fr);vm(fr);leben(fr,u=>{fr.rotation.y=Math.sin(u*.35)*.9});
  const w=tun(-.8,.8,.1,1,'winkt',t,false,H+.3,.85);
  /* Leiter */
  [-.5,.5].forEach(x=>rohr(t,[x,0,3.7],[x,H+.4,2.5],.09,HOLZ3));for(let i=1;i<15;i++)box(1,.1,.18,HELLHOLZ,0,i*.64,3.7-i*.08,t);
  c.S(0,-4,6.6,6.6);c.S(0,-.4,1.4,1);
  /* Leuchtsäulen in Polarlichtfarben, Feldstecher, Karte */
  [[-7,1,0x50ffa0],[-8.6,-3,0x60d0ff],[7,1,0xc080ff],[8.6,-3,0x50ffd8]].forEach((p,i)=>{cyl(.5,.5,STEINW,p[0],.25,p[1],g);const s=grp(p[0],.5,p[1],g);licht(.32,p[2],0,1.3,0,s,1,4,1);vm(s);leben(s,u=>{s.scale.set(1+Math.sin(u*2+i)*.1,1+Math.sin(u*1.3+i*1.7)*.3,1+Math.cos(u*2+i)*.1)});c.K(p[0],p[1],.55)});
  const fg=grp(4.4,0,4,g);cyl(.1,1.3,METALLW,0,.65,0,fg,true);[-.18,.18].forEach(x=>cyl(.15,.7,DUNKELW,x,1.45,0,fg).rotation.x=1.57);c.K(4.4,4,.45);tun(5.4,4.8,-2.2,4,'ruehrt',g,true);c.K(5.4,4.8,.5);
  bank(g,-5,4.6,.35,BLAUW);sperrKasten(c.x0-5,c.z0+4.6,2.4,.9,.35);steh(-2.8,5.6,.4,5,.9,g);c.K(-2.8,5.6,.45);[[-9,6],[9,6.6]].forEach(p=>{laterneM(p[0],p[1],g);c.K(p[0],p[1],.35)});tannchen(g,-10,-8,4.4,0,false);c.K(-10,-8,1.2);tannchen(g,10,-8.4,5,0,false);c.K(10,-8.4,1.3)},{ende:5,platz:11})}
function ortSchonung(){O('Tannenschonung',(c,g)=>{
  zaunBogen(c,0,-1.6,12.4,10.4,.24,32);
  /* Reihen junger Tannen in verschiedenen Größen */
  for(let j=0;j<4;j++)for(let i=0;i<7;i++){const x=-8.4+i*2.8,z=-9+j*2.9;if(Math.abs(x)<2&&j>1)continue;if(x*x/144+(z+1.6)*(z+1.6)/100>.78)continue;const h=1.1+j*.55+((i+j)%3)*.18;tannchen(g,x,z,h,0,false);c.K(x,z,h*.2);inst('platte',c.x0+x,.05,c.z0+z,.75,.05,.75,0x7a5a44);if((i+j*3)%5===0)liegend(ring(h*.2,.07,[ROTW,GELBW,BLAUW][(i+j)%3],x,h*.45,z,g,0,12))}
  /* Schubkarre mit Tanne, Gießkanne, Pflanztisch */
  const k=grp(4.6,0,3.6,g);k.rotation.y=.5;box(1.5,.55,1,GRUENW,0,.8,0,k,true);cyl(.35,.18,DUNKELW,.85,.35,0,k).rotation.x=Math.PI/2;[-.4,.4].forEach(z=>{rohr(k,[-.6,.7,z],[-1.5,.9,z],.06,HOLZ);box(.1,.55,.1,DUNKELW,-.55,.28,z,k)});tannchen(k,0,0,1.3,.95,false);c.K(4.6,3.6,1.2);
  box(2.4,.18,1,HOLZ,-5.4,.95,3.6,g,true);[-1,1].forEach(x=>box(.18,.9,.8,HOLZ2,-5.4+x,.45,3.6,g));[-6,-5.2,-4.5].forEach((x,i)=>{cyl(.25,.4,0xb8603a,x,1.25,3.6,g);cone(.28,.6,TANNE2,x,1.75,3.6,g)});c.S(-5.4,3.6,2.6,1.2);
  tun(-3,1.8,.5,3,'ruehrt',g,true);c.K(-3,1.8,.5);tun(2.4,.8,-.5,0,'winkt',g);c.K(2.4,.8,.45);steh(7,1.4,-1,2,.9,g);c.K(7,1.4,.45);
  tannchen(g,-13,6,5.4,0,false);c.K(-13,6,1.4);tannchen(g,12.6,6.4,6,0,true);c.K(12.6,6.4,1.6);laterneM(-4,10.6,g);c.K(-4,10.6,.35);laterneM(4,10.6,g);c.K(4,10.6,.35)},{ende:6,platz:0})}
/* Wasserfläche mit Eisrand: nicht begehbar */
function eisSee(c,x,z,rx,rz){const g=c.g;const r=cyl(1,.1,0xd4e8ff,x,.07,z,g);r.scale.set(rx+.9,.1,rz+.9);const w=cyl(1,.1,0x1c5c98,x,.12,z,g);w.scale.set(rx,.1,rz);const w2=cyl(1,.03,0x2f7ab8,x,.18,z,g);w2.scale.set(rx*.6,.03,rz*.6);
  const n=30;for(let i=0;i<n;i++){const a=i/n*6.283,b=(i+1)/n*6.283;c.L(x+Math.cos(a)*(rx+.3),z+Math.sin(a)*(rz+.3),x+Math.cos(b)*(rx+.3),z+Math.sin(b)*(rz+.3));if(i%2===0){const s=.5+((i*7)%5)*.14;inst('fels',c.x0+x+Math.cos(a+.07)*(rx+1),.2,c.z0+z+Math.sin(a+.07)*(rz+1),s,s*.6,s*.8,i%4?0xe8f2ff:0xb8d4f4,i)}}
  /* kleine Wellenringe */
  const wl=grp(x,.2,z,g);for(let i=0;i<5;i++){const q=ring(.6+(i%3)*.3,.035,0x7ab8e8,Math.cos(i*1.9)*rx*.55,0,Math.sin(i*1.9)*rz*.55,wl,3.6,14);q.rotation.x=Math.PI/2;q.rotation.z=i}vm(wl);leben(wl,t=>{wl.position.y=.2+Math.sin(t*1.5)*.025;wl.rotation.y=Math.sin(t*.3)*.12})}
/* Eisscholle, die auf dem Wasser schaukelt; Rückgabe Gruppe zum Daraufstellen */
function scholle(c,x,z,r,i){const s=grp(x,.25,z,c.g);const e=cyl(r,.45,0xeaf4ff,0,.1,0,s,true);e.scale.set(r,.45,r*.82);cyl(r*.9,.3,0x9ccaee,0,-.14,0,s);sph(r*.25,0xdcecff,-r*.5,.35,-r*.25,s,1,.5,1);return s}
function schaukle(s,i){leben(s,t=>{s.position.y=.25+Math.sin(t*1.1+i*1.8)*.1;s.rotation.z=Math.sin(t*.8+i)*.05;s.rotation.x=Math.cos(t*.7+i*2)*.045})}
function ortEisbaeren(){O('Eisbären-Bucht',(c,g)=>{
  eisSee(c,-.6,-4.4,10.6,6.6);
  /* Eisfelsen hinten */
  [[-9.6,-11,3],[-5,-12.4,2.3],[0,-12.8,3.4],[5.4,-12,2.2],[9.4,-10.4,2.8]].forEach((p,i)=>{const fg2=grp(0,0,0,g);c.V.push([fg2,{f:.25}]);const m=felsK(p[0],p[1],p[2],fg2,i%2?0xcde4fc:0xeaf4ff);m.scale.y=p[2]*1.2;felsK(p[0]+1,p[1]+.8,p[2]*.5,fg2,0xa8ccf0);c.K(p[0],p[1],p[2])});
  const a=eisbaer(g,-2,-9.8,-1.2,1.15);vm(a.kopf);a.g.userData.keep=1;a.g.position.y=1.2;vm(a.g,a.kopf);leben(a.g,t=>{a.kopf.rotation.y=Math.sin(t*.7)*.5;a.kopf.rotation.z=Math.sin(t*.5)*.2});const fl=cyl(2.4,1.2,0xdcecff,-2,.6,-9.8,g,true);
  const s=scholle(c,3.4,-3.4,2.5,1);const b=eisbaer(s,0,0,2.7,.95);b.g.position.y=.55;vm(b.kopf);vm(s,b.kopf);schaukle(s,1);leben(b.kopf,t=>{b.kopf.rotation.z=-Math.max(0,Math.sin(t*.8))*.5});
  const s2=scholle(c,-6,-3.2,1.5,3);const k=eisbaer(s2,0,0,-.4,.5);k.g.position.y=.55;vm(s2);schaukle(s2,3);
  /* ein Bär schwimmt */
  const sw=grp(0,0,0,g);const kb=eisbaer(sw,0,0,0,.8);kb.g.position.y=-.95;vm(sw);leben(sw,t=>{const q=t*.3;sw.position.set(-1.8+Math.cos(q)*1.25,Math.sin(t*2)*.08,-2.5+Math.sin(q)*2.8);sw.rotation.y=Math.atan2(-Math.cos(q)*2.8,-Math.sin(q)*1.25)},0);
  /* Aussichtssteg mit Geländer, Forscherin mit Fernglas */
  box(9,.25,2.2,HOLZ,0,.16,4.6,g).receiveShadow=true;for(let i=0;i<10;i++)box(.1,.06,2.2,HOLZ2,-4.2+i*.94,.31,4.6,g);box(9,.16,.16,ROTW,0,1.15,3.55,g);for(let i=0;i<7;i++)cyl(.1,1.1,HOLZ2,-4.4+i*1.47,.6,3.55,g,true);c.L(-4.5,3.5,4.5,3.5);
  tun(-2.4,4.4,Math.PI,2,'winkt',g,true);c.K(-2.4,4.4,.5);const f=grp(2.4,0,4.2,g);cyl(.09,1.2,METALLW,0,.6,0,f);const r=cyl(.2,1,DUNKELW,0,1.35,-.1,f);r.rotation.x=1.45;c.K(2.4,4.2,.45);
  [[-9.4,5],[9.4,5.4]].forEach(p=>{laterneM(p[0],p[1],g);c.K(p[0],p[1],.35)});tannchen(g,-13,0,5,0,false);c.K(-13,0,1.3);tannchen(g,12.4,-.6,4.2,0,false);c.K(12.4,-.6,1.1)},{ende:6.4,platz:0})}
function ortRobben(){O('Robben auf Eisschollen',(c,g)=>{
  eisSee(c,0,-3.6,10.8,7.4);
  [[-6,-6,2.3,2],[1,-8,2,1],[6.4,-4.6,2.4,2],[-2.4,-2.2,2.1,1],[-7.4,-.8,1.6,1],[3.8,.4,1.7,1],[.8,-5,1,0]].forEach((p,i)=>{const s=scholle(c,p[0],p[1],p[2],i),K=[];for(let k=0;k<p[3];k++){const r=robbe(s,(k-(p[3]-1)/2)*p[2]*.75,.3,(k%2?-.4:.3),i*1.7+k*2.6,.68+((i+k)%3)*.1,i+k);vm(r.kopf);K.push(r.kopf)}vm(s,...K);schaukle(s,i);K.forEach((q,k)=>leben(q,t=>{q.rotation.z=Math.max(0,Math.sin(t*.9+i+k*2))*.55;q.rotation.y=Math.sin(t*.6+i*2+k)*.5}))});
  /* zwei Robben tauchen auf und ab */
  [[-2,-6.4],[8,-.8]].forEach((p,i)=>{const w=grp(p[0],0,p[1],g);const r=robbe(w,0,0,0,-1.2+i*2,.75,i+1);r.g.rotation.z=.8;vm(w);leben(w,t=>{w.position.y=-1.1+Math.max(-.4,Math.sin(t*.9+i*3))*.8})});
  [[-11,-10,2.4],[-4,-12.6,1.8],[6,-12.4,2.6],[11.4,-9,2]].forEach((p,i)=>{const fg2=grp(0,0,0,g);c.V.push([fg2,{f:.25}]);const m=felsK(p[0],p[1],p[2],fg2,i%2?0xcde4fc:0xeaf4ff);m.scale.y=p[2]*1.15;c.K(p[0],p[1],p[2])});
  /* Steg und Zuschauer */
  box(8,.25,2.2,HOLZ,0,.16,6,g).receiveShadow=true;for(let i=0;i<9;i++)box(.1,.06,2.2,HOLZ2,-3.7+i*.93,.31,6,g);box(8,.16,.16,0x2f6cc0,0,1.15,4.95,g);for(let i=0;i<6;i++)cyl(.1,1.1,HOLZ2,-3.9+i*1.56,.6,4.95,g,true);c.L(-4,4.9,4,4.9);
  winker(-2,6,Math.PI+.3,0,g);c.K(-2,6,.45);steh(2.4,6.2,Math.PI-.2,3,1.05,g,false);c.K(2.4,6.2,.45);liegend(ring(.55,.16,ROTW,5,1,6,g,0,16)).rotation.x=0;cyl(.12,1.1,HOLZ2,5,.55,6,g,true);c.K(5,6,.45);
  [[-9,7],[9,7]].forEach(p=>{laterneM(p[0],p[1],g);c.K(p[0],p[1],.35)})},{ende:7.4,platz:0})}
function ortEisloch(){O('Eisloch-Forschung',(c,g)=>{
  /* dickes Eis mit Messfeld */
  const e=cyl(1,.08,0x8cc4ee,0,.065,-2,g);e.scale.set(10,.08,8.4);e.receiveShadow=true;for(let i=0;i<22;i++){const a=i*.2856+.1;if(Math.sin(a)>.82)continue;sph(.8+((i*7)%4)*.16,i%2?0xf6faff:0xe2eefc,Math.cos(a)*10.5,0,-2+Math.sin(a)*8.9,g,1.3,.75,1);c.K(Math.cos(a)*10.5,-2+Math.sin(a)*8.9,1)}for(let i=0;i<16;i++)box(.06,.02,1+((i*7)%4)*.7,0xe4f4ff,Math.cos(i*2.4)*(2+i%6),.12,-2+Math.sin(i*2.4)*(2+i%5),g).rotation.y=i*1.3;
  /* das Eisloch mit dicker Kante */
  cyl(1.9,.06,0x0e3a66,0,.13,-3.4,g);liegend(ring(2.05,.3,0xeaf6ff,0,.2,-3.4,g,0,24));c.K(0,-3.4,2.3);
  const bl=grp(0,.16,-3.4,g);for(let i=0;i<5;i++)sph(.1+(i%2)*.05,0x9ad8ff,Math.cos(i*1.7)*.8,0,Math.sin(i*1.7)*.8,bl,1,.4,1);vm(bl);leben(bl,t=>{bl.position.y=.14+Math.sin(t*3)*.03;bl.rotation.y=t*.4});
  /* Dreibein mit Messgerät, das ins Wasser taucht */
  [0,2.1,4.2].forEach(a=>{rohr(g,[Math.cos(a)*3,0,-3.4+Math.sin(a)*3],[0,4.4,-3.4],.1,GELBW);c.K(Math.cos(a)*3,-3.4+Math.sin(a)*3,.25)});cyl(.3,.4,DUNKELW,0,4.3,-3.4,g);
  const so=grp(0,0,-3.4,g);box(.04,2.4,.04,DUNKELW,0,2.9,0,so);cyl(.35,.9,ORANGEW,0,1.3,0,so,true);sph(.35,ORANGEW,0,.86,0,so);licht(.12,0x70ff90,0,1.5,.33,so);vm(so);leben(so,t=>{so.position.y=Math.sin(t*.6)*.75-.2});
  /* Eisbohrer, Bohrkern, Probenkiste */
  const bo=grp(-5.6,0,-3,g);[-.5,.5].forEach(x=>cyl(.08,2.4,METALLW,x,1.2,0,bo,true));box(1.3,.5,.7,ROTW,0,2.5,0,bo,true);const dr=grp(0,0,0,bo);cyl(.14,2.2,METALLW,0,1.15,0,dr);for(let i=0;i<7;i++){const r=ring(.3,.07,DUNKELW,0,.25+i*.26,0,dr,5,12);r.rotation.x=Math.PI/2;r.rotation.z=i*.9}vm(dr);leben(dr,t=>{dr.rotation.y=t*6});c.S(-5.6,-3,1.6,1);tun(-7.2,-3,1.57,1,'ruehrt',g,true);c.K(-7.2,-3,.5);
  box(3,.12,.9,HELLHOLZ,5.4,.95,-2,g,true);[4.2,6.6].forEach(x=>box(.14,.9,.7,HOLZ2,x,.45,-2,g));[4.5,5.2,5.9,6.4].forEach((x,i)=>{const m=new THREE.Mesh(gCyl,GLAS);m.position.set(x,1.35,-2);m.scale.set(.18,.7,.18);g.add(m);box(.2,.08,.2,[ROTW,BLAUW,GELBW,GRUENW][i],x,1.74,-2,g)});c.S(5.4,-2,3.2,1.1);tun(5.4,-3.4,0,4,'ruehrt',g,true);c.K(5.4,-3.4,.5);
  /* Forschungszelt */
  const z=grp(-5,0,-8.6,g);halbkugel(2.6,2.2,ORANGEW,0,0,0,z);[0,.785,1.57,2.36].forEach(a=>{const r=ring(2.58,.07,DUNKELW,0,0,0,z,Math.PI,18);r.rotation.y=a;r.scale.y=.85});liegend(ring(2.62,.12,DUNKELW,0,.12,0,z,0,24));const d=cyl(.9,.2,DUNKELW,0,0,2.45,z);d.rotation.x=Math.PI/2;lscheibe(.6,.22,0xffd870,0,.15,2.5,z).rotation.x=Math.PI/2;c.K(-5,-8.6,2.8);
  const fz=grp(5.6,0,-8,g);box(3,1,1.7,ROTW,0,.9,0,fz,true);box(1.5,.9,1.6,ROTW,-.5,1.8,0,fz,true);lbox(1.2,.55,1.66,0xbfe8ff,-.5,1.9,0,fz);box(1.7,.14,1.75,SCHNEEW,-.5,2.32,0,fz);[-1,1].forEach(s=>{box(3.4,.5,.45,DUNKELW,0,.3,s*.9,fz,true);[-1.1,0,1.1].forEach(x=>cyl(.2,.5,METALLW,x,.3,s*.9,fz).rotation.x=Math.PI/2)});licht(.18,0xfff0a0,1.55,1,.5,fz);licht(.18,0xfff0a0,1.55,1,-.5,fz);c.S(5.6,-8,3.6,2.4);
  [[-3,1.4,ROTW],[3,1.4,ROTW],[-8,2,GELBW],[8,2,GELBW]].forEach((p,i)=>{cyl(.06,1.8,HOLZ2,p[0],.9,p[1],g);const f=grp(p[0],1.65,p[1],g);box(.75,.45,.05,p[2],.4,0,0,f);vm(f);leben(f,t=>{f.rotation.y=Math.sin(t*1.6+i)*.5});c.K(p[0],p[1],.2)});
  winker(2.6,3.6,-.4,2,g);c.K(2.6,3.6,.45);[[-8.4,6],[8.4,6]].forEach(p=>{laterneM(p[0],p[1],g);c.K(p[0],p[1],.35)})},{ende:3.5,platz:0})}
/* ==================== Himmel und Winterlicht ==================== */
function himmelBauen(){
  NEBEL_TAG.set(0xcadcf2);BOT_TAG.set(0xd2e6fc);TOP_TAG.set(0x3f87d8);NEBEL_ABEND.set(0x263868);BOT_ABEND.set(0x31487e);TOP_ABEND.set(0x060c28);
  skyMat.uniforms.top.value.copy(TOP_TAG);skyMat.uniforms.bottom.value.copy(BOT_TAG);scene.fog.color.copy(NEBEL_TAG);scene.fog.near=78;scene.fog.far=215;
  hemi.color.set(0xdfeaff);hemi.groundColor.set(0x8494bc);hemi.intensity=.6;dir.color.set(0xffefd2);dir.intensity=.57;sonne.material.color.set(0xfff4c8)}
/* ==================== Landschaft (instanziert) ==================== */
const IR={};
function inst(k,x,y,z,sx,sy,sz,c,ry,rx,rz){(IR[k]=IR[k]||[]).push([x,y,z,sx,sy,sz,c,ry||0,rx||0,rz||0])}
function instFlush(){
  const G={fels:new THREE.DodecahedronGeometry(1,0),platte:new THREE.CylinderGeometry(1,1,1,10),rund:new THREE.CylinderGeometry(1,1,1,6,1,true),box:new THREE.BoxGeometry(1,1,1),kugel:new THREE.SphereGeometry(1,6,3),kies:new THREE.IcosahedronGeometry(1,0),kegel:new THREE.ConeGeometry(1,1,7,1,true),kappe:new THREE.ConeGeometry(1,1,7,1,true),hell:new THREE.IcosahedronGeometry(1,0),berg:new THREE.ConeGeometry(1,1,7,1,true)};
  const M=new THREE.Matrix4(),Q=new THREE.Quaternion(),P=new THREE.Vector3(),S=new THREE.Vector3(),E=new THREE.Euler(),C=new THREE.Color(),CH=80,gr={},bl=[];
  for(const k in IR)IR[k].forEach(a=>{const key=k+'|'+Math.floor((a[0]+260)/CH)+'|'+Math.floor((a[2]+320)/CH);(gr[key]=gr[key]||{k,l:[]}).l.push(a)});
  for(const key in gr){const q=gr[key],l=q.l;let x0=1e9,x1=-1e9,y1=0,z0=1e9,z1=-1e9,ms=0;l.forEach(a=>{x0=Math.min(x0,a[0]);x1=Math.max(x1,a[0]);z0=Math.min(z0,a[2]);z1=Math.max(z1,a[2]);y1=Math.max(y1,a[1]+a[4]);ms=Math.max(ms,a[3],a[4],a[5])});
    const geo=G[q.k].clone(),im=new THREE.InstancedMesh(geo,q.k==='hell'?new THREE.MeshBasicMaterial({color:0xffffff}):new THREE.MeshLambertMaterial({color:0xffffff}),l.length);geo.boundingSphere=new THREE.Sphere(new THREE.Vector3((x0+x1)/2,y1/2,(z0+z1)/2),Math.hypot(x1-x0,z1-z0,y1)/2+ms*1.6+2);
    bl.push({im,x:geo.boundingSphere.center.x,z:geo.boundingSphere.center.z,r:geo.boundingSphere.radius,w:q.k==='kies'?66:q.k==='berg'?250:122});if(q.k==='platte')im.receiveShadow=true;
    l.forEach((a,i)=>{P.set(a[0],a[1],a[2]);S.set(a[3],a[4],a[5]);Q.setFromEuler(E.set(a[8],a[7],a[9],'YXZ'));M.compose(P,Q,S);im.setMatrixAt(i,M);im.setColorAt(i,C.set(a[6]))});im.instanceMatrix.needsUpdate=true;im.instanceColor.needsUpdate=true;scene.add(im)}
  lebendig.push({o:{userData:{anim:()=>{const cx=camera.position.x,cz=camera.position.z;bl.forEach(c=>{const v=Math.hypot(c.x-cx,c.z-cz)-c.r<c.w;if(c.im.visible!==v)c.im.visible=v})}}},ph:0})}
/* Belegungsraster: Wege, Bach, Gleis, Orte, Eingang, Festplatz sind besetzt */
const SG=new Uint8Array(181*200);
function sgMark(x,z,r){for(let j=Math.max(0,Math.floor((z-r+238)/2));j<=Math.min(199,Math.ceil((z+r+238)/2));j++)for(let i=Math.max(0,Math.floor((x-r+180)/2));i<=Math.min(180,Math.ceil((x+r+180)/2));i++){const cx=i*2-180,cz=j*2-238;if((cx-x)*(cx-x)+(cz-z)*(cz-z)<=r*r)SG[j*181+i]=1}}
function frei(x,z,r){r=r||0;const P=[[0,0],[r,0],[-r,0],[0,r],[0,-r],[r*.7,r*.7],[-r*.7,r*.7],[r*.7,-r*.7],[-r*.7,-r*.7]];return P.every((q,k)=>{if(k&&!r)return true;const i=Math.round((x+q[0]+180)/2),j=Math.round((z+q[1]+238)/2);return i>=0&&i<181&&j>=0&&j<200&&!SG[j*181+i]})}
function sgBauen(){WEGE.forEach(w=>{for(let k=0;k<w.length-1;k++){const a=w[k],b=w[k+1],n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/1.5));for(let i=0;i<=n;i++)sgMark(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n,3.4)}});
  BACH.forEach(p=>sgMark(p[0],p[1],BACHB/2+2.4));for(let x=-164;x<=-28;x+=2)sgMark(x,GLEISZ,3.2);EXTRAZONEN.forEach(e=>sgMark(e.x,e.z,e.R-.4));sgMark(0,141,13);sgMark(0,TORZ,9);sgMark(0,FEST.z,23);for(let x=-72;x<=20;x+=3)sgMark(x,FEST.z+2,6.5);
  PLAETZE.forEach(p=>sgMark(p[0],p[1],p[2]+1));[86,32,-26,-93,-119].forEach(z=>sgMark(wegX(z),z,8))}
function zuf(fn,anz,r,x0,x1,z0,z1){let k=0,t=0;x0=x0==null?-176:x0;x1=x1==null?176:x1;z0=z0==null?TORZ+3:z0;z1=z1==null?156:z1;while(k<anz&&t++<anz*25){const x=x0+nr()*(x1-x0),z=z0+nr()*(z1-z0);if(!frei(x,z,r))continue;fn(x,z,k);k++}}
/* verschneite Tanne aus Instanzen */
function baum(x,z,h){const a=nr()*6;inst('rund',x,h*.1,z,h*.05,h*.22,h*.05,0x5a3a22);const f=[0x1d5636,0x25663f,0x184a34][Math.floor(nr()*3)];
  [[.3,.42,.14],[.23,.36,.4],[.16,.32,.63]].forEach(l=>{inst('kegel',x,h*(l[2]+l[1]/2),z,h*l[0],h*l[1],h*l[0],f,a);inst('kappe',x,h*(l[2]+l[1]*.775),z,h*l[0]*.5,h*l[1]*.47,h*l[0]*.5,0xf4f8ff,a)})}
function busch(x,z,r){inst('kugel',x,r*.55,z,r*1.15,r*.8,r,[0x2e6a44,0x3a7a4c,0x5a6a50][Math.floor(nr()*3)],nr()*6);inst('kugel',x,r*1.05,z,r*.8,r*.4,r*.75,0xf2f6ff);if(nr()<.35)for(let i=0;i<4;i++)inst('kies',x+Math.cos(i*1.7)*r*.9,r*(.5+(i%2)*.35),z+Math.sin(i*1.7)*r*.9,.11,.11,.11,0xd8241c)}
/* ---------- erkennbare Gruppen zwischen den Orten ---------- */
const LICHTF=[0xffd34a,0xff5a4a,0x6ae06a,0x5ab4ff];
/* gewölbter Schneehügel */
function huegel(x,z,r){inst('kugel',x,r*.06,z,r*1.2,r*.8,r,[0xeef4ff,0xdce8fc,0xf8faff][Math.floor(nr()*3)],nr()*6);kreis(x,z,r*.95)}
function gruppeTannen(x,z){const n=3+Math.floor(nr()*3);for(let i=0;i<n;i++){const a=i*2.4+nr(),q=i?1.7+nr()*1.3:0,px=x+Math.cos(a)*q,pz=z+Math.sin(a)*q;if(!frei(px,pz,.8))continue;const h=i?2.4+nr()*2:4.4+nr()*1.6;baum(px,pz,h);kreis(px,pz,h*.16);
    if(!i&&nr()<.6)for(let j=0;j<12;j++){const hh=h*(.22+j*.05),rr=h*(.3-j*.019),b=j*2.1;inst('hell',px+Math.cos(b)*rr,hh,pz+Math.sin(b)*rr,.13,.15,.13,LICHTF[j%4])}}}
function gruppeHuegel(x,z){const r=1.4+nr()*.8;huegel(x,z,r);huegel(x+r*1.25,z+.5,r*.65);huegel(x-r*.9,z+r*.75,r*.55);baum(x-r*.4,z-r*1.2,2.4+nr());kreis(x-r*.4,z-r*1.2,.5)}
function gruppeZaun(x,z,rot){const c=Math.cos(rot),s=Math.sin(rot),P=[];for(let i=0;i<=5;i++){const u=-5+i*2,v=Math.sin(i*.63)*1.3-.6;P.push([x+c*u-s*v,z+s*u+c*v])}
  P.forEach((p,i)=>{inst('rund',p[0],.62,p[1],.13,1.25,.13,0x74482a);inst('kugel',p[0],1.3,p[1],.2,.14,.2,0xffffff);if(i){const a=P[i-1],l=Math.hypot(p[0]-a[0],p[1]-a[1]),an=Math.atan2(-(p[1]-a[1]),p[0]-a[0]);[.5,.98].forEach(y=>inst('box',(a[0]+p[0])/2,y,(a[1]+p[1])/2,l,.12,.1,0xa06a38,an));sperrLinie(a[0],a[1],p[0],p[1],.15)}});
  const m=P[2];inst('hell',m[0],1.62,m[1],.22,.28,.22,0xffe28a);inst('kegel',m[0],1.98,m[1],.34,.24,.34,0x2c2e38);for(let i=0;i<4;i++){const q=P[i+1];inst('kies',q[0],.75,q[1],.15,.15,.15,i%2?0xd8241c:0x2f7d46)}
  const bx=x-s*3,bz=z+c*3;if(frei(bx,bz,1)){baum(bx,bz,3+nr()*1.5);kreis(bx,bz,.6)}}
function gruppeLichter(x,z,rot,k){const c=Math.cos(rot),s=Math.sin(rot),A=[x-c*3,z-s*3],B=[x+c*3,z+s*3];[A,B].forEach(p=>{for(let i=0;i<6;i++)inst('rund',p[0],.25+i*.5,p[1],.16,.5,.16,i%2?0xffffff:0xd02a22);inst('kies',p[0],3.2,p[1],.28,.28,.28,0xf0c030);kreis(p[0],p[1],.3)});
  const an=Math.atan2(-s,c);for(let i=0;i<10;i++){const t=(i+.5)/10,y=3-Math.sin(t*3.1416)*.9,y2=3-Math.sin((i+1.5)/10*3.1416)*.9,px=A[0]+(B[0]-A[0])*t,pz=A[1]+(B[1]-A[1])*t;inst('box',px,y+.04,pz,.66,.05,.05,0x24301f,an,0,i<9?Math.atan2(y2-y,.6):0);inst('hell',px,y-.17,pz,.13,.18,.13,LICHTF[(i+k)%4])}
  const g=grp(x-s*1.6,0,z+c*1.6);if(k%2){geschenkberg(g,0,0,k)}else{const w=wicht(g,k,.82);w.g.userData.figur=1;vm(w.g);Wgeschenk(g,.95,0,.2,.6,.55,.6,BUNT[k%8],W_WEISS,.3)}kreis(g.position.x,g.position.z,k%2?1.4:1)}
/* Schlittenspur: zwei geschwungene Rillen, am Ende ein Schlitten */
function gruppeSpur(x,z,rot,k){let P=[];for(let i=0;i<=14;i++){const u=-7.7+i*1.1,v=Math.sin(i*.45+k)*1.7,c=Math.cos(rot),s=Math.sin(rot),p=[x+c*u-s*v,z+s*u+c*v];if(Math.abs(p[0])<155&&p[1]<154&&frei(p[0],p[1],.5))P.push(p);else if(P.length>=7)break;else P=[]}
  if(P.length<7)return false;
  for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]),an=Math.atan2(-(b[1]-a[1]),b[0]-a[0]),nx=-(b[1]-a[1])/l,nz=(b[0]-a[0])/l;[-.3,.3].forEach(q=>inst('box',(a[0]+b[0])/2+nx*q,.014,(a[1]+b[1])/2+nz*q,l+.04,.008,.07,0xbacbea,an))}
  const e=P[P.length-1],d=P[P.length-2],an=Math.atan2(-(e[1]-d[1]),e[0]-d[0]),g=grp(e[0],0,e[1]);rodel(g,0,0,an,BUNT[k%8]).scale.setScalar(1.15);Wgeschenk(g,0,.55,0,.55,.45,.55,BUNT[(k+3)%8],W_GOLD,an);kreis(e[0],e[1],1.05);P.forEach(p=>sgMark(p[0],p[1],1.2));return true}
function gruppeTiere(x,z,k){const g=grp(0,0,0);if(k%3===0){[[0,0,.4,1],[2.2,1.1,2.8,.75]].forEach(p=>{const r=reh(g,x+p[0],z+p[1],p[2],p[3]);kreis(x+p[0],z+p[1],p[3])})}
  else if(k%3===1){[[0,0,.3,0xb89878],[1.5,.8,2.5,0x8a7c74],[-1.2,1.2,5,0xb89878]].forEach(p=>{hase(g,x+p[0],z+p[1],p[2],p[3]);kreis(x+p[0],z+p[1],.45)});cyl(.6,.7,HOLZ2,x+.4,.35,z-1.4,g,true);cyl(.54,.08,HELLHOLZ,x+.4,.74,z-1.4,g);hoernchen(g,x+.4,.76,z-1.4,1.2);kreis(x+.4,z-1.4,.65)}
  else{const r=renn(g,x,z,nr()*6,.95,{fell:[0x9a6a40,0xb08054][k%2]});r.g.userData.lebendig=false;kreis(x,z,1.3);heuballen(g,x+2.4,z+.8,nr()*3);kreis(x+2.4,z+.8,1.1)}
  baum(x-2.6,z-2,3.4+nr()*1.6);kreis(x-2.6,z-2,.65);baum(x+2.4,z-2.6,2.4+nr());kreis(x+2.4,z-2.6,.5)}
function gruppeSchneemaenner(x,z,k){const g=grp(x,0,z);schneemannBau(g,-.9,0,.25,.85,k);schneemannBau(g,1,.5,-.3,.6,k+1);kreis(x-.9,z,.8);kreis(x+1,z+.5,.6);huegel(x+.3,z-2,1.3)}
function gruppeBank(x,z,k){const g=grp(x,0,z);bank(g,0,0,0,BUNT[k%8]);sperrKasten(x,z,2.4,.9,0);laterneM(2.2,0,g);kreis(x+2.2,z,.35);baum(x-2.6,z-.8,3.6);kreis(x-2.6,z-.8,.6);huegel(x+.2,z-2.3,1.2)}
const GRUPPEN=[];
function gruppenSetzen(){
  /* gleichmäßig verteilte freie Stellen, jede bekommt eine Gruppe */
  const art=[0,3,1,4,5,0,2,6,3,1,5,0,1,2,7,3,0,5];let k=0;
  /* Platzbedarf je Gruppenart: Tannen, Hügel, Zaun, Lichter, Spur, Tiere, Schneemänner, Bank */
  const BEDARF=[2.4,3.8,6.2,4.4,2.5,4.4,3.4,4];
  [[16,5.8],[12.5,4.6],[10,3]].forEach(q=>{for(let t=0;t<3200;t++){const x=-153+nr()*306,z=TORZ+9+nr()*(150-TORZ);if(!frei(x,z,q[1])||GRUPPEN.some(p=>Math.hypot(p[0]-x,p[1]-z)<q[0])||Math.abs(x)<13&&z>128)continue;let a=art[k%art.length];if(!frei(x,z,BEDARF[a]))a=[0,6,1][k%3];if(!frei(x,z,BEDARF[a]))a=0;if(!frei(x,z,2.4))continue;GRUPPEN.push([x,z]);const rot=(nr()-.5)*1.4;
    if(a===0)gruppeTannen(x,z);else if(a===1)gruppeHuegel(x,z);else if(a===2)gruppeZaun(x,z,rot);else if(a===3)gruppeLichter(x,z,rot*.6,k);else if(a===4)gruppeSpur(x,z,rot*2,k);else if(a===5)gruppeTiere(x,z,k);else if(a===6)gruppeSchneemaenner(x,z,k);else gruppeBank(x,z,k);sgMark(x,z,q[1]);k++}});
  /* Schlittenspuren und kleine Schneehügel auf den noch offenen Wiesen */
  {let n=0;for(let t=0;t<500&&n<9;t++){const x=-150+nr()*300,z=TORZ+10+nr()*(146-TORZ);if(frei(x,z,2.5)&&gruppeSpur(x,z,(nr()-.5)*3,n))n++}}
  zuf((x,z,i)=>{const r=.85+nr()*.5;huegel(x,z,r);huegel(x+r*1.3,z+.3,r*.6);sgMark(x,z,r*2.2)},45,2.4,-153,153,TORZ+8,152)}
/* Laternen, Zuckerstangen und Lichterpfosten an den Wegen */
function wegschmuck(){const alle=netz().concat([hauptPunkte().filter(p=>p[1]<124)]),P=[];
  alle.forEach((w,wi)=>{let rest=6,seite=wi%2?1:-1;for(let i=1;i<w.length-1;i++){rest-=Math.hypot(w[i][0]-w[i-1][0],w[i][1]-w[i-1][1]);if(rest>0)continue;rest=12.5;seite=-seite;
    const a=w[i-1],b=w[i+1],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,o=(wi===alle.length-1?4.5:3.8)*seite,x=w[i][0]-(b[1]-a[1])/l*o,z=w[i][1]+(b[0]-a[0])/l*o;
    if(z<TORZ+7||Math.abs(x)>155||P.some(p=>Math.hypot(p[0]-x,p[1]-z)<8)||EXTRAZONEN.some(e=>Math.hypot(e.x-x,e.z-z)<e.R)||WEGE.some(q=>q.some(p=>Math.hypot(p[0]-x,p[1]-z)<3))||BACH.some(p=>Math.hypot(p[0]-x,p[1]-z)<5.4)||Math.abs(z-GLEISZ)<4&&x<-28||PLAETZE.some(p=>Math.hypot(p[0]-x,p[1]-z)<p[2]+.6))continue;P.push([x,z]);const art=P.length%4;
    if(art<2){inst('rund',x,1.4,z,.11,2.8,.11,0x2c2e38);inst('rund',x,.12,z,.3,.24,.3,0x2c2e38);inst('hell',x,3.02,z,.3,.36,.3,0xffe28a);inst('kegel',x,3.5,z,.46,.34,.46,art?0x1f6a40:0x2c2e38);inst('kugel',x,3.66,z,.28,.14,.28,0xffffff);inst('box',x,2.5,z,.5,.2,.16,0xc8261c);kreis(x,z,.3)}
    else if(art===2){for(let j=0;j<5;j++)inst('rund',x,.2+j*.4,z,.14,.4,.14,j%2?0xffffff:0xd02a22);inst('box',x+.2,2.1,z,.55,.2,.2,0xd02a22);inst('rund',x+.42,1.9,z,.13,.35,.13,0xffffff);kreis(x,z,.26)}
    else{inst('rund',x,.5,z,.11,1,.11,0x6a4220);inst('hell',x,1.14,z,.24,.28,.24,LICHTF[P.length%4>>0]);inst('kugel',x,1.36,z,.22,.11,.22,0xffffff);kreis(x,z,.22)}}})}
function landschaft(){
  wegschmuck();
  gruppenSetzen();
  /* einzelne Tannen und verschneite Büsche */
  zuf((x,z)=>{const h=2.6+nr()*3;baum(x,z,h);kreis(x,z,h*.16);sgMark(x,z,1.6)},110,1.8,-155,155,TORZ+6,156);
  zuf((x,z)=>{const r=.55+nr()*.45;busch(x,z,r);kreis(x,z,r*.85);sgMark(x,z,r)},110,1.4,-155,155,TORZ+6,156);
  zuf((x,z)=>{const r=1.1+nr()*.9;huegel(x,z,r);sgMark(x,z,r*1.2)},45,2.4,-155,155,TORZ+6,156);
  /* Waldgürtel am Rand */
  for(let z=157;z>TORZ-42;z-=5.2)[-1,1].forEach(s=>{[165,173,181,190].forEach((q,i)=>{const x=s*(q+nr()*4),zz=z+nr()*3,h=4.5+nr()*4+i*.4;baum(x,zz,h)})});
  for(let x=-154;x<=154;x+=5)[0,1,2].forEach(i=>{const zz=163+i*7+nr()*3;baum(x+nr()*3,zz,4+nr()*4)});
  for(let x=-150;x<=150;x+=6)if(Math.abs(x)>26)[0,1,2,3].forEach(i=>{baum(x+nr()*4,-236-i*7+nr()*3,5+nr()*4)});
  /* Berge am Horizont */
  for(let i=0;i<90;i++){const seite=i%4,u=nr(),r=20+nr()*22,h=14+nr()*24,x=seite===0?-(208+r*.8+nr()*20):seite===1?208+r*.8+nr()*20:-240+u*480,z=seite===2?196+r*.7+nr()*20:seite===3?-(270+r*.8+nr()*18):-260+u*450;inst('berg',x,h/2,z,r,h,r,[0x7c8eb8,0x8ea0c8,0x6c7ea8][i%3],nr()*6);inst('berg',x,h*.8,z,r*.4,h*.41,r*.4,0xf4f8ff,nr()*6)}
  /* Nordfläche hinter dem Tor */
  zuf((x,z)=>{baum(x,z,3+nr()*4)},150,1.5,-155,155,-232,TORZ-3);
  zuf((x,z,k)=>{const r=1+nr()*1.4;inst('kugel',x,0,z,r*1.3,r*.8,r,0xeef4ff,nr()*6)},60,1,-155,155,-232,TORZ-3);
  [[-90,-218],[-112,-204],[70,-210],[116,-214],[-44,-226],[46,-226]].forEach((p,i)=>{if(i%2)iglu({g:scene,K:()=>{}},p[0],p[1],3,0);else hausW({g:scene,K:()=>{},S:()=>{},V:[]},p[0],p[1],6,3.4,5,BUNT[i%8],0x34466e,{par:scene,rauch:false});kreis(p[0],p[1],4)})}
/* ==================== Bewegung: Wichtel, Besucher, Rentierschlitten, Vögel, Wolken, Rauch, Schnee ==================== */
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
  P=P.map(p=>{for(const b of BACHBR){const c=Math.cos(b.rot),s2=Math.sin(b.rot),dx=p[0]-b.x,dz=p[1]-b.z,u=dx*c-dz*s2,v=dx*s2+dz*c,L=(BACHB+6.4)/Math.max(.75,b.sw)/2;if(Math.abs(u)<L+5&&Math.abs(v)<6){const f=Math.min(1,(L+5-Math.abs(u))/3),w=v+(Math.max(-.7,Math.min(.7,v))-v)*f;return[b.x+u*c+w*s2,b.z-u*s2+w*c]}}return p});
  const r=bahn(P);r.P=P;return r}
/* Rätselschilder und Karten stehen erst fest, wenn die Engine sie verteilt hat: beim ersten Bild weichen alle Bahnen ihnen aus */
function schilderAusweichen(){let fertig=false;lebendig.push({o:{userData:{anim:()=>{if(fertig)return;fertig=true;const S=stationen.concat(karten);
  BAHNEN.forEach(([B,typ])=>{if(typ)return;let P=B.P;const vorher=P;for(let r=0;r<2;r++)S.forEach(q=>{P=umkreisen(P,[q.x,q.z],1.5)});
    /* wo ausgewichen wurde, dürfen auch die Laternen und Büsche daneben nicht im Weg sein */
    if(P!==vorher){for(let r=0;r<2;r++){colliders.forEach(c=>{if(c.r<1&&S.some(q=>Math.hypot(q.x-c.x,q.z-c.z)<7&&(q.x!==c.x||q.z!==c.z)))P=umkreisen(P,[c.x,c.z],c.r+.45)});S.forEach(q=>{P=umkreisen(P,[q.x,q.z],1.3)})}}
    if(P!==vorher){const n=bahn(P);B.L=n.L;B.at=n.at;B.P=P}});
  /* Rentierschlitten weichen nicht aus (sie sind zu lang): sie fahren nur auf dem längsten Wegstück ohne Schilder und Karten */
  const W=netz(),benutzt=[];BAHNEN.filter(q=>q[1]).forEach(([B],i)=>{const wunsch=SCHLITTENWEGE[i],folge=[wunsch].concat(W.map((w,n)=>n)).filter(n=>!benutzt.includes(n)&&!(i>0&&SCHLITTENWEGE.includes(n)&&n!==wunsch));
    let best=null;for(const n of folge){let lauf=[],lang=[];W[n].forEach(p=>{if(S.every(q=>Math.hypot(q.x-p[0],q.z-p[1])>6.8)){lauf.push(p);if(lauf.length>lang.length)lang=lauf}else lauf=[]});if(lang.length>=18){const r=rundweg(lang,1.1,4.8);if(r.P.every(p=>S.every(q=>Math.hypot(q.x-p[0],q.z-p[1])>3.2))){best={n,r};break}}}
    if(!best){B.L=1;B.at=()=>[0,-400,1,0];return}benutzt.push(best.n);const r=best.r;B.L=r.L;B.at=r.at;B.P=r.P})}}},ph:0})}
/* Fahrtrichtung weich: Blick von einem Punkt hinter zu einem Punkt vor der Figur (keine schlagartigen Knicke) */
function richtung(w,B,u,d,t,tempo){const a=B.at(u+d),b=B.at(u-d),q=w.userData||(w.userData={});let z=Math.hypot(a[0]-b[0],a[1]-b[1])>.05?Math.atan2(-(a[1]-b[1]),a[0]-b[0]):(q.ry!=null?q.ry:w.rotation.y);
  /* höchstens "tempo" Bogenmaß je Sekunde drehen; nach Sprüngen (neu sichtbar) sofort richtig stehen */
  if(t!=null){const dt=t-q.rt;if(q.ry!=null&&dt>=0&&dt<.5){const s=Math.atan2(Math.sin(z-q.ry),Math.cos(z-q.ry));z=q.ry+Math.max(-tempo*dt,Math.min(tempo*dt,s))}q.rt=t;q.ry=z}w.rotation.y=z}
function gespann(B,v,ph,k){const w=grp(0,0,0);const R=[-.8,.8].map((z,i)=>{const r=Wrentier(null,w,2.5,z,0,{gr:.72,fell:[0x9a6a40,0x8a5a34,0xb08054][(k+i)%3]});vm(r.kopf,...r.beine);return r});
  const s=Wschlitten(w,-.9,0,0,{farbe:[0xd02a26,0x1f6e48,0x2f6cc0,0x7a3a90][k%4]});s.g.scale.setScalar(.7);const m=k===0?Wmann(null,w,-1.4,0,Math.PI/2,{gr:.75,sitzt:true}):null;if(m){m.g.position.y=.25;vm(m.g)}else{const q=wicht(w,k,.75);q.g.position.set(-1.3,.2,0);q.g.rotation.y=Math.PI/2;q.bl.rotation.x=q.br.rotation.x=-1.4}Wgeschenk(w,-2,.75,0,.7,.6,.8,BUNT[(k+2)%8],W_GOLD,.3);[-.85,.85].forEach(z=>box(2.6,.04,.04,HOLZ3,.9,.75,z*.7,w));ohneSchatten(w);vm(w);
  fahren(w,B,v,ph,t=>{richtung(w,B,t*v+ph,2.2,t,2.4);R.forEach((r,j)=>r.beine.forEach((b,i)=>b.rotation.z=Math.sin(t*8+(i<2?0:2.4)+j*1.3)*.5))})}
const SCHLITTENWEGE=[1,6,11,8,13];
const BAHNEN=[]; /* alle Bahnen der Figuren und Schlitten (zum Nachmessen) */
function bewegung(){
  let k=0;const geh=(r,o,anz,v)=>{if(r.length<4)return;const B=rundweg(r,o,2.75);BAHNEN.push([B,0]);for(let j=0;j<anz;j++){laeufer(B,(v||1.5)+(k%4)*.25,B.L*j/anz+(k%3)*7,k);k++}};
  const W=netz(),H=hauptPunkte();
  W.forEach((w,i)=>geh(w,1.1,[3,4,3,2,3,2,4,3,3,3,2,4,2,2,3,2,2,2][i]));
  [[126,84],[80,30],[24,-30],[-36,-96],[-100,-150]].forEach((q,i)=>geh(H.filter(p=>p[1]<=q[0]&&p[1]>=q[1]),1.6,i<2?2:1));
  /* Rentierschlitten auf den Wegen */
  SCHLITTENWEGE.forEach((n,i)=>{const B=rundweg(W[n],1.1,4.8);BAHNEN.push([B,1]);gespann(B,3+(i%3)*.5,i*61,i)});
  /* Wintervögel fliegen */
  [[0,100],[-66,60],[66,20],[0,-30],[-114,-60],[66,-100],[0,-130],[-66,-150],[114,40],[-120,90],[30,-60],[-30,40]].forEach((p,i)=>{for(let j=0;j<2;j++){const g=grp(p[0],8,p[1]);const v=vogel(g,0,0,0,i+j,.95);const fl=[-1,1].map(q=>{const f=grp(0,.08,q*.14,v),fa=VOGELF[(i+j)%4];sph(.2,fa[0],-.02,0,q*.17,f,.9,.28,1.15);sph(.11,fa[1],-.04,.01,q*.38,f,.9,.28,.9);vm(f);return f});ohneSchatten(g);vm(v,...fl);const R=6+(i%4)*2+j*2,w=(.35+(i%3)*.1)*(i%2?1:-1);leben(g,t=>{const a=t*w+j*2.2+i;g.position.set(p[0]+Math.cos(a)*R,7+(i%3)+Math.sin(t*1.3+j)*.6,p[1]+Math.sin(a)*R*.7);g.rotation.y=Math.atan2(-Math.cos(a)*.7*w,-Math.sin(a)*w);fl.forEach((f,q)=>f.rotation.x=Math.sin(t*14+j)*(q?.8:-.8))},0)}});
  /* Wolken */
  const WM=new THREE.MeshLambertMaterial({color:0xffffff,emissive:0x5a6478});
  for(let i=0;i<14;i++){const g=grp(-190+i*29,38+(i%3)*5,[-175,-120,-60,0,55,110,150][i%7]);const L=[];[[0,0,0,4],[3.6,-.4,.5,3],[-3.8,-.5,-.4,3.2],[1.2,1.4,0,2.8],[6.2,-.9,0,2],[-6.4,-1,0,2]].forEach(q=>{const m=new THREE.Mesh(gSph,WM);m.position.set(q[0],q[1],q[2]);m.scale.set(q[3]*.9,q[3]*.55,q[3]*.7);g.add(m);L.push(m.geometry.clone().applyMatrix4((m.updateMatrix(),m.matrix)))});g.children.slice().forEach(m=>g.remove(m));g.add(new THREE.Mesh(blockGeo(L,false),WM));const x0=g.position.x;leben(g,t=>{g.position.x=((x0+t*(.9+(i%4)*.25)+200)%400)-200},0)}
  rauchBauen();schneeBauen()}
const flockenTx=()=>gK('flocke',()=>{const c=document.createElement('canvas');c.width=c.height=32;const t=c.getContext('2d'),g=t.createRadialGradient(16,16,0,16,16,16);g.addColorStop(0,'#fff');g.addColorStop(.55,'#fff');g.addColorStop(1,'#fff0');t.fillStyle=g;t.fillRect(0,0,32,32);return new THREE.CanvasTexture(c)});
/* Rauch und Dampf: alle Wölkchen in einem einzigen Teil */
function rauchBauen(){const N2=RAUCH.length*7,P=new Float32Array(N2*3),geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(P,3));
  const mk=(gr,deck)=>{const m=new THREE.Points(geo,new THREE.PointsMaterial({color:0xe4e8f2,size:gr,map:flockenTx(),transparent:true,opacity:deck,depthWrite:false}));m.frustumCulled=false;scene.add(m)};mk(1.15,.62);
  lebendig.push({o:{userData:{anim:t=>{const px=spieler.position.x,pz=spieler.position.z;RAUCH.forEach((q,i)=>{let x,y,z,lang=1;if(Array.isArray(q)){x=q[0];y=q[1];z=q[2]}else if(q.o){x=q.o.position.x+q.x;y=q.y;z=q.o.position.z+q.z;lang=1.6}else{x=q.p[0];y=q.y;z=q.p[1];lang=.55}const nah=Math.hypot(x-px,z-pz)<80;
      for(let j=0;j<7;j++){const k=(i*7+j)*3;if(!nah){P[k+1]=-50;continue}const u=(t*.34+j/7+i*.13)%1;P[k]=x+Math.sin(u*5+i+j)*.35*u+u*u*1.6*lang;P[k+1]=y+u*4.2*lang;P[k+2]=z+Math.cos(u*4+i)*.3*u}});geo.attributes.position.needsUpdate=true}}},ph:0})}
/* fallender Schnee rund um die Spielfigur */
function schneeBauen(){const N2=750,P=new Float32Array(N2*3),B=[];for(let i=0;i<N2;i++)B.push([(nr()-.5)*70,nr()*24,(nr()-.5)*70,1.1+nr()*1.4,nr()*7]);const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(P,3));
  const m=new THREE.Points(geo,new THREE.PointsMaterial({color:0xffffff,size:.24,map:flockenTx(),transparent:true,opacity:.95,depthWrite:false}));m.frustumCulled=false;scene.add(m);const mod=(v,q)=>((v%q)+q)%q;
  lebendig.push({o:{userData:{anim:t=>{const px=spieler.position.x,pz=spieler.position.z-6;for(let i=0;i<N2;i++){const f=B[i];P[i*3]=px+mod(f[0]-px+Math.sin(t*.8+f[4])*.7,70)-35;P[i*3+1]=mod(f[1]-t*f[3],24);P[i*3+2]=pz+mod(f[2]-pz,70)-35;const c=camera.position;if(Math.abs(P[i*3]-c.x)<5&&Math.abs(P[i*3+1]-c.y)<5&&Math.abs(P[i*3+2]-c.z)<5)P[i*3+1]=-60}geo.attributes.position.needsUpdate=true}}},ph:0})}
/* ==================== Festplatz, Parade, Finale ==================== */
let SHOW=null;
function festBauen(){
  const z0=FEST.z-12.5;
  const b=grp(0,0,z0);box(19,1,6,DUNKELROT,0,.5,0,b,true);box(19.4,.22,6.4,SCHNEEW,0,1.08,0,b);for(let i=0;i<17;i++)licht(.18,[0xffd34a,0xff5a4a,0x6ae06a,0x5ab4ff][i%4],-8.8+i*1.1,.55,3.1,b);
  [-9,9].forEach(x=>{stangeGross(b,x,-2.2,9.4,.42);sph(.7,GOLDW,x,9.9,-2.2,b)});box(19,.55,.6,GRUENW,0,9.2,-2.2,b,true);bogenGirlande(b,-8.6,8.6,8.8,.7,-1.8,24);
  box(14,5.4,.3,0x1f3a6a,0,3.8,-2.7,b,true);{const zf=v=>{v=Math.sin(v)*43758.5453;return v-Math.floor(v)};for(let i=0;i<30;i++)licht(.05+zf(i*3.7+9)*.07,0xffffff,-6.5+zf(i*12.99+1)*13,1.6+zf(i*78.23+2)*4.6,-2.5,b)}
  box(10.6,2.9,.3,CREME,0,7.4,-2.35,b,true);const gs=schildText('Geschafft!','#fff0c8',10,2.5);gs.position.set(0,7.4,-2.17);b.add(gs);
  const man=Wmann(null,b,-2.6,.2,.1,{gr:1.3});man.g.position.y=1.15;const man2=man.g;vm(man.kopf);vm(man.armL);vm(man.armR);vm(man2,man.kopf,man.armL,man.armR);man2.userData.frei=1;man2.userData.keep=1;
  const fr=grp(1.2,1.15,.6,b);const e=eule(fr,1.8);vm(e.kopf);vm(e.fl[0]);vm(e.fl[1]);vm(e.g,e.kopf,e.fl[0],e.fl[1]);
  [-6.4,-4.8,4.2,5.8,7.4].forEach((x,i)=>tun(x,.4,0,i,'jubelt',b,false,1.15,.95));
  sperrKasten(0,z0,19.6,6.6,0);
  [-1,1].forEach(s=>{tannchen(scene,s*14.5,z0,9,0,true);kreis(s*14.5,z0,2.4);[-5.5,8.5,12.5].forEach((q,i)=>{bank(scene,s*15.5,FEST.z+q,-s*1.5708,i%2?GRUENW:ROTW);sperrKasten(s*15.5,FEST.z+q,.9,2.3,0)});winker(s*19,FEST.z+10.5,-s*1.8,s<0?2:5,scene);kreis(s*19,FEST.z+10.5,.55);winker(s*18.5,FEST.z+15,-s*2,s<0?4:3,scene,true);kreis(s*18.5,FEST.z+15,.55);geschenkberg(scene,s*20,FEST.z-9,s+3);kreis(s*20,FEST.z-9,1.4);
    [[12,-18.5],[19,-4],[21,8],[12,15]].forEach(q=>{laterneM(s*q[0],FEST.z+q[1])})});
  /* Schlitten mit Rentieren fliegt beim Finale durch den Nachthimmel */
  const f=grp(0,30,-60);f.userData.keep=1;const R=[];[[3.4,-.9],[3.4,.9],[6.4,-.9],[6.4,.9]].forEach((p,i)=>{const w=grp(p[0],0,p[1],f);const r=Wrentier(null,w,0,0,0,{gr:.85,fell:[0x9a6a40,0x8a5a34,0xb08054,0x74482a][i]});vm(r.kopf,...r.beine);vm(w);R.push({w,r})});
  const s=Wschlitten(f,-1.2,0,0,{});s.g.scale.setScalar(.95);const m=Wmann(null,f,-1.7,0,Math.PI/2,{gr:1.05,sitzt:true});m.g.position.y=.45;vm(m.kopf);vm(m.armL);vm(m.armR);vm(m.g,m.kopf,m.armL,m.armR);Wgeschenk(f,-2.9,1,0,1,.9,1.2,BLAUW,W_GOLD,.3);[-.9,.9].forEach(z=>box(6.4,.06,.06,HOLZ3,2.6,.95,z,f));ohneSchatten(f);vm(f);f.scale.setScalar(.8);f.visible=false;
  /* goldene Glitzerspur hinter dem Schlitten */
  const NG=90,gp=new Float32Array(NG*3),gg=new THREE.BufferGeometry();gg.setAttribute('position',new THREE.BufferAttribute(gp,3));const glitzer=new THREE.Points(gg,new THREE.PointsMaterial({color:0xffe27a,size:.75,map:flockenTx(),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}));glitzer.frustumCulled=false;glitzer.visible=false;scene.add(glitzer);
  SHOW={buehne:man2,f,R,m,glitzer,gp,NG,alt:[],licht:polarlicht()}}
/* Polarlicht: wehende Bänder aus Licht im nördlichen Himmel */
function polarlicht(){const L=[];[[0x2cff60,0x108a50,34,-175,0],[0x30c880,0xb030ff,50,-195,2.1],[0x50ff40,0xe030a0,22,-150,4.4]].forEach((q,i)=>{const NX=72,geo=new THREE.PlaneGeometry(330,34,NX,2),P=geo.attributes.position,n=P.count,col=new Float32Array(n*3),c1=new THREE.Color(q[0]),c2=new THREE.Color(q[1]),C=new THREE.Color(),B=[];
    for(let k=0;k<n;k++){const x=P.getX(k),y=P.getY(k),reihe=y>10?0:y>-10?1:2,u=x/330+.5,rand=Math.min(1,Math.min(u,1-u)*4),streif=.55+.45*Math.sin(u*70+i*3)*Math.sin(u*23+i);C.copy(c1).lerp(c2,reihe===0?1:reihe===1?.25:0).multiplyScalar(rand*(reihe===0?.3:reihe===1?.55*streif+.15:.9*streif));col.set([C.r,C.g,C.b],k*3);B.push([x,y,reihe])}
    geo.setAttribute('color',new THREE.BufferAttribute(col,3));const m=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:0,side:THREE.DoubleSide,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}));m.position.set(0,q[2],q[3]);m.frustumCulled=false;m.visible=false;himmel.add(m);L.push({m,B,P,ph:q[4],i})});return L}
function FINALESCHAU(t){const S2=SHOW;if(!S2)return;
  S2.buehne.visible=false; /* der Weihnachtsmann ist jetzt im Schlitten unterwegs */
  /* Torbalken, Girlande und Schild geben den Himmel frei, solange die Kamera beim Tor steht */
  if(TORKOPF)TORKOPF.visible=Math.abs(camera.position.z-TORZ)>=7;
  S2.licht.forEach(l=>{l.m.visible=true;l.m.material.opacity=Math.min(.95,t/5);for(let k=0;k<l.P.count;k++){const b=l.B[k],w=Math.sin(b[0]*.045+t*.7+l.ph),w2=Math.sin(b[0]*.019-t*.45+l.ph*2);l.P.setY(k,b[1]+w*5+w2*4+(b[2]===0?w2*5:0));l.P.setZ(k,w2*16+w*5)}l.P.needsUpdate=true});
  /* Anflug von Süden über das Dorf, danach große Runden über dem Festplatz */
  const bahn2=u=>{const a=(u-5)*.42,AX=Math.max(4.5,Math.min(12,5+(camera.aspect-.7)*9.5)),K=[Math.sin(a)*AX,10+Math.sin(a*2)*.8,FEST.z-9-Math.cos(a)*7];if(u>=5)return K;const q=Math.max(0,u/5),w=q*q*(3-2*q);return[-46*(1-w)+K[0]*w,24*(1-w)+K[1]*w,(FEST.z+75)*(1-w)+K[2]*w]};
  const p=bahn2(t),n=bahn2(t+.08),f=S2.f;f.visible=true;/* die Mitte des Gespanns (nicht der Schlitten) folgt der Bahn */
  const rl=Math.hypot(n[0]-p[0],n[2]-p[2])||1;f.position.set(p[0]-(n[0]-p[0])/rl*1.4,p[1],p[2]-(n[2]-p[2])/rl*1.4);f.rotation.set(0,Math.atan2(-(n[2]-p[2]),n[0]-p[0]),Math.atan2(n[1]-p[1],Math.hypot(n[0]-p[0],n[2]-p[2])),'YZX');
  S2.R.forEach((q,j)=>{q.w.position.y=Math.sin(t*5+j*1.4)*.25;q.r.beine.forEach((b,i)=>b.rotation.z=Math.sin(t*8+(i<2?0:2.4)+j)*.6)});
  S2.glitzer.visible=true;for(let i=0;i<S2.NG;i++){const q=bahn2(Math.max(0,t-.25-(i%30)*.07));S2.gp[i*3]=q[0]+Math.sin(i*7.3+t*3)*.8;S2.gp[i*3+1]=q[1]+.4+Math.cos(i*3.1+t*4)*.6-(i%30)*.03;S2.gp[i*3+2]=q[2]+Math.sin(i*2.2)*.8}S2.glitzer.geometry.attributes.position.needsUpdate=true}
/* Wichtel-Parade beim Finale */
function paradeBauen(){
  const fig=(k,art)=>p=>{const w=grp(0,0,0,p);const m=wicht(w,k,1.2);m.g.rotation.y=Math.PI/2;
    if(art==='trommel'){cyl(.42,.5,ROTW,0,1.15,.55,m.g).rotation.x=.25;cyl(.44,.08,CREME,0,1.42,.62,m.g).rotation.x=.25}
    if(art==='laterne'){cyl(.04,1.3,HOLZ2,.1,-.4,.2,m.ar);lbox(.3,.36,.3,0xffd860,.1,-1.1,.25,m.ar)}
    if(art==='fahne'){cyl(.05,1.9,HOLZ2,0,-1.2,.1,m.ar);box(.06,.6,.9,BUNT[k%8],0,-1.9,.55,m.ar)}
    if(art==='geschenk')Wgeschenk(m.g,0,1.05,.6,.6,.55,.55,BUNT[(k+3)%8],W_GOLD,.2);
    vm(m.g,m.bl,m.br,m.al,m.ar);m.g.userData.frei=0;w.userData.anim=t=>{const q=Math.sin(t*6)*.7;m.bl.rotation.x=q;m.br.rotation.x=-q;if(art==='laterne'||art==='fahne'){m.ar.rotation.z=2.5;m.al.rotation.x=-q}else if(art==='geschenk'){m.al.rotation.x=m.ar.rotation.x=-1.3}else if(art==='trommel'){m.al.rotation.x=-1.1+Math.sin(t*12)*.3;m.ar.rotation.x=-1.1-Math.sin(t*12)*.3}else{m.al.rotation.z=-2.2-Math.sin(t*5)*.3;m.ar.rotation.z=2.2+Math.cos(t*5)*.3}};return w};
  const ren=k=>p=>{const w=grp(0,0,0,p);const r=Wrentier(null,w,0,0,0,{gr:1,fell:[0x9a6a40,0xb08054][k%2]});vm(r.kopf,...r.beine);vm(w);w.userData.anim=t=>r.beine.forEach((b,i)=>b.rotation.z=Math.sin(t*7+(i<2?0:2.4))*.5);return w};
  const schneem=p=>{const w=grp(0,0,0,p);const q=schneemannBau(w,0,0,Math.PI/2,1,2);vm(q);w.userData.anim=t=>{q.rotation.z=Math.sin(t*4)*.15};return w};
  const sl=p=>{const w=grp(0,0,0,p);const s=Wschlitten(w,0,0,0,{farbe:0x1f6e48});s.g.scale.setScalar(.75);for(let i=0;i<4;i++)Wgeschenk(w,-1+i*.65,.55,(i%2?.2:-.2),.7,.6+(i%2)*.3,.7,BUNT[i*2],W_GOLD,i);vm(w);return w};
  const liste=[fig(2,'fahne'),fig(0,'fahne'),fig(1,'trommel'),ren(0),sl,fig(2,'laterne'),fig(3,'trommel'),schneem,fig(4,'geschenk'),ren(1),fig(5,'laterne'),fig(6,'fahne'),fig(7)];
  liste.forEach((f,i)=>{const o=f(scene);o.position.set(-20-i*3.8,0,FEST.z+2);parade.push({o,i})})}
/* ==================== Alles zusammensetzen ==================== */
function weltBauen(){
  /* Leistung: gröbere Grundformen (Kugel 8x5, Zylinder 8, Kegel 7) für alle Teile dieser Welt */
  gSph.copy(new THREE.SphereGeometry(1,8,5));gCyl.copy(new THREE.CylinderGeometry(1,1,1,8));gCone.copy(new THREE.ConeGeometry(1,1,7));
  FARBEN={boden:0xdbe6f6,pfad:0xb08662,platz:0xbe9874,gehege:0xc8d4ea};
  himmelBauen();etappe1();
  [ortBahnhof,ortUhr,ortPost,ortCafe,ortKalender,ortDorfplatz,ortSchnitzer,ortKarussell,ortWaffel,ortKakao,ortKerzen,ortHaeuser,ortSchule,ortSpielzeug,ortBaeckerei,ortPackhalle,ortNaehstube,
   ortWeide,ortStall,ortWeihnachtsmann,ortSchlittenhalle,ortFlugplatz,ortScheune,ortRodelhang,ortSchneemann,ortEisbahn,ortSkulpturen,ortSchneeburg,ortIglus,
   ortWinterwald,ortHunde,ortEispalast,ortWetter,ortPolarturm,ortSchonung,ortEisbaeren,ortEisloch,ortRobben].forEach(f=>f());
  /* Musikpavillon am westlichen Ende der Bahnhofsreihe */
  ortPavillon();
  sgBauen();landschaft();bewegung();schilderAusweichen();durchsichtStart();
  /* kleine Kugeln der festen Teile bekommen gröbere Formen (spart Dreiecke) */
  const klein=gK('kl',()=>new THREE.IcosahedronGeometry(1,0));scene.traverse(m=>{if(m.isMesh&&m.geometry===gSph&&Math.max(m.scale.x,m.scale.y,m.scale.z)<.3)m.geometry=klein});
  waldPflege();instFlush();glasFlush();sichtweite()}
/* einzelne Tannen, die Wege verdecken, entfernen; der dichte Waldrand ist nicht begehbar */
function waldPflege(){
  [-1,1].forEach(s=>{sperrLinie(s*164,TORZ,s*164,GRENZE.z1,.15);for(let z=TORZ;z<GRENZE.z1+4;z+=8)sperrKasten(s*172.6,z,17,8.4,0)})}
function ortPavillon(){O('Musikpavillon mit Wichtelchor',(c,g)=>{
  cyl(8,.5,STEINW,0,.25,-3,g,true);cyl(8.2,.14,SCHNEEW,0,.5,-3,g);cyl(7.2,.14,HELLHOLZ,0,.56,-3,g);
  const pf=grp(0,0,0,g),da=grp(0,0,0,g),ch=grp(0,0,0,g);c.V.push([pf,{f:.18}],[da,{weg:1}],[ch,{weg:1}]);
  for(let i=0;i<8;i++){const a=i*.785+.39,x=Math.cos(a)*7.2,z=-3+Math.sin(a)*7.2;stangeGross(pf,x,z,5,.2);if(Math.sin(a)<.8){const b=i*.785+.39+.785,x2=Math.cos(b)*7.2,z2=-3+Math.sin(b)*7.2;if(Math.sin((a+b)/2)<.5)box(5.4,.12,.12,GOLDW,(x+x2)/2,1.4,(z+z2)/2,pf).rotation.y=Math.atan2(-(z2-z),x2-x)}}
  cyl(8,.5,GRUENW,0,5.2,-3,da,true);for(let i=0;i<24;i++){const a=i*.262;licht(.18,[0xffd34a,0xff5a4a,0x6ae06a,0x5ab4ff][i%4],Math.cos(a)*8.05,5.2,-3+Math.sin(a)*8.05,da)}
  teilG(gK('pavd',()=>new THREE.ConeGeometry(1,1,8)),ROTW,0,6.95,-3,8.4,3,8.4,da,true);teilG(gK('pavd',()=>new THREE.ConeGeometry(1,1,8)),SCHNEEW,0,7.75,-3,4.6,1.65,4.6,da);sph(.55,GOLDW,0,8.75,-3,da);
  /* Chor auf Stufen, Dirigentin vorn */
  box(9,.5,1.6,0x8a4a24,0,.86,-6,ch,true);box(8,1,1.4,0x8a4a24,0,1.1,-7.4,ch,true);
  [[-3.3,-6,1.1],[-1.1,-6,1.1],[1.1,-6,1.1],[3.3,-6,1.1],[-2.4,-7.4,1.6],[0,-7.4,1.6],[2.4,-7.4,1.6]].forEach((p,i)=>{tun(p[0],p[1],0,i,'singt',ch,false,p[2],.82);box(.6,.45,.07,i%2?ROTW:0x2f6cc0,p[0],p[2]+1.12,p[1]+.55,ch).rotation.x=-.5});
  const d=tun(0,-1.6,Math.PI,2,'jubelt',g,false,.62,.95);box(1.1,.1,.6,HOLZ3,0,1.7,-2.7,g).rotation.x=.45;cyl(.07,1.1,HOLZ3,0,1.15,-2.7,g);
  /* Trommel, Hörner, schwebende Noten */
  cyl(.8,.9,ROTW,5,1.05,-3.4,g,true);cyl(.82,.1,CREME,5,1.54,-3.4,g);liegend(ring(.82,.07,GOLDW,5,.75,-3.4,g,0,16));liegend(ring(.5,.14,GOLDW,-5,1.8,-3.2,g,0,16)).rotation.x=.2;const tr=cone(.5,.8,GOLDW,-4.4,2.2,-3.2,g);tr.rotation.z=2.4;cyl(.06,1.2,HOLZ2,-5,1.2,-3.2,g);
  const nt=grp(0,0,-5,g);nt.userData.keep=1;const N3=[];for(let i=0;i<9;i++){const n=grp(0,0,0,nt),f=[DUNKELW,0x24407a,0x7a1a40][i%3];sph(.24,f,0,0,0,n,1.25,.9,.7);box(.08,.95,.08,f,.26,.46,0,n);box(.4,.2,.08,f,.42,.84,0,n);vm(n);N3.push(n)}
  leben(nt,t=>N3.forEach((n,i)=>{const p=(t*.16+i/9)%1;n.position.set(-4+i+Math.sin(t+i*2)*1,3+p*3.6,-p*4);const k=camera.position;n.visible=Math.hypot(c.x0+n.position.x-k.x,n.position.y-k.y,c.z0-5+n.position.z-k.z)>11;n.rotation.z=Math.sin(t*2+i)*.35;n.scale.setScalar(Math.min(1,Math.sin(p*3.14)*2)*.95+.05)}));
  c.K(0,-3,8.2);
  bank(g,-4.4,8,3.14,ROTW);c.S(-4.4,8,2.4,.9);bank(g,4.4,8,3.14,GRUENW);c.S(4.4,8,2.4,.9);winker(-8.4,6.6,.6,3,g,true);c.K(-8.4,6.6,.5);steh(7.6,6.4,-2.6,5,1.1,g,false);c.K(7.6,6.4,.45);
  [[-10.4,3],[10.4,3]].forEach(p=>{laterneM(p[0],p[1],g);c.K(p[0],p[1],.35)})},{ende:7.6,platz:11.5})}
