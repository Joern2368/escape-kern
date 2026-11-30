/* Welt: Ägypten am Nil (Kennwort aegypten). Fest, gehostet. Enthält nur Daten und Bauanleitungen; die Engine (engine.js) ruft weltBauen() auf. */
/* Altes Ägypten an einem Sommertag: grünes Niltal mit Fluss, Kanälen, Feldern und Palmen, Wüstensand nur am Westrand. */
/* Kinderfreundlich: friedlich, keine Waffen, keine Peitschen, keine Mumien, keine Totenköpfe, keine Götterfiguren und keine religiösen Zeichen. */
/* Schilder: keine Hinweisschilder. Nur Ausgang, Geschafft!, Spielname und Zahlen-Schilder der Rätsel. */
/* Aufbau: Nilufer im Osten, Felder und Dorf im Süden, Handwerk und Wissen in der Mitte, Tempel und Palast im Norden, Pyramiden im Wüstenrand am Westen. 40 Orte. Finale: Nilfest. */
const SCHILDER=['Ausgang','Geschafft!'];
const WEGMAX=0;
const MASKOTTCHEN='Katze Miu';
const START={x:0,z:144};
const VERTEXFARBEN=true,MERGEZELLE=62,FERNBESUCHER=70,FERNLEBEN=80;
const ZOOMMAX=45;
const PITCHSTART=.5;
const WELTORT='am Nil';
/* Sammelstücke: mögliche Verstecke der 5 Edelsteine (abseits der Wege). Gesucht und geprüft mit werkzeuge/_verstecke.js; die Engine lost je Spiel 5 aus. */
const SAMMELPOOL=[{x:40,z:143,ort:'Parktor mit Anlegesteg'},
  {x:46,z:-165,ort:'Sternwarte auf dem Tempeldach'},
  {x:-140,z:-27,ort:'Steinbruch'},
  {x:121,z:6,ort:'Nilpferd-Bucht'},
  {x:-6,z:-32,ort:'Schreiberschule'},
  {x:-77,z:91,ort:'Lehmhaus-Dorf'},
  {x:-102,z:-119,ort:'Große Sphinx'},
  {x:7,z:70,ort:'Schöpfbrunnen am Kanal'},
  {x:128,z:80,ort:'Bootshafen'},
  {x:-51,z:22,ort:'Dreschplatz'},
  {x:-145,z:89,ort:'Oase'},
  {x:48,z:-73,ort:'Nilmesser'},
  {x:-79,z:-37,ort:'Bildhauerwerkstatt'},
  {x:50,z:-7,ort:'Papyrus-Werkstatt'},
  {x:-142,z:27,ort:'Ausgrabungslager'},
  {x:42,z:-115,ort:'Heiliger See'},
  {x:-93,z:40,ort:'Getreidefelder'},
  {x:-40,z:113,ort:'Bäckerei'},
  {x:-121,z:-62,ort:'Pyramiden-Baustelle'},
  {x:74,z:127,ort:'Papyrusboot-Werft'},
  {x:-23,z:44,ort:'Kornspeicher'},
  {x:-81,z:4,ort:'Ziegelei'},
  {x:24,z:15,ort:'Weberei'},
  {x:-52,z:-31,ort:'Goldschmiede'},
  {x:-13,z:106,ort:'Marktplatz'}];
const BEREICHE={};
/* 40 Orte in Themengruppen. r = freizuhaltender Kern (Engine), R = Platzbedarf (Landschaft) */
const EXTRAZONEN=[
  /* Nilufer */
  {name:'Parktor mit Anlegesteg',x:42,z:136,r:5,R:12},{name:'Bootshafen',x:130,z:86,r:5,R:12},{name:'Papyrusboot-Werft',x:70,z:123,r:5,R:12},{name:'Fischerplatz',x:48,z:34,r:5,R:12},
  {name:'Papyrusdickicht',x:98,z:44,r:5,R:12},{name:'Nilpferd-Bucht',x:121,z:-3,r:6,R:13},{name:'Krokodil-Sandbank',x:97,z:-72,r:5,R:12},{name:'Nilmesser',x:54,z:-70,r:5,R:12},
  /* Felder und Dorf */
  {name:'Getreidefelder',x:-90,z:41,r:8,R:15},{name:'Dreschplatz',x:-53,z:30,r:6,R:12},{name:'Kornspeicher',x:-17,z:38,r:6,R:13},{name:'Schöpfbrunnen am Kanal',x:5,z:65,r:5,R:12},
  {name:'Gemüsegärten',x:-35,z:72,r:6,R:13},{name:'Dattelpalmen-Hain',x:49,z:93,r:6,R:13},{name:'Viehweide',x:-96,z:134,r:8,R:16},{name:'Lehmhaus-Dorf',x:-79,z:90,r:8,R:15},
  {name:'Bäckerei',x:-45,z:120,r:6,R:13},{name:'Marktplatz',x:-15,z:109,r:7,R:14},
  /* Handwerk und Wissen */
  {name:'Töpferei',x:-41,z:2,r:5,R:12},{name:'Weberei',x:17,z:12,r:5,R:12},{name:'Papyrus-Werkstatt',x:45,z:-10,r:5,R:12},{name:'Schreiberschule',x:5,z:-30,r:6,R:13},
  {name:'Goldschmiede',x:-45,z:-27,r:5,R:12},{name:'Ziegelei',x:-74,z:3,r:5,R:12},{name:'Bildhauerwerkstatt',x:-87,z:-37,r:5,R:12},{name:'Heilkräutergarten',x:30,z:-41,r:5,R:12},
  /* Tempel und Palast */
  {name:'Sphinx-Allee',x:-15,z:-73,r:5,R:12},{name:'Obelisken-Platz',x:-21,z:-108,r:5,R:12},{name:'Großer Tempel mit Säulenhalle',x:-15,z:-154,r:10,R:18},{name:'Heiliger See',x:46,z:-128,r:6,R:13},
  {name:'Sternwarte auf dem Tempeldach',x:40,z:-167,r:5,R:12},{name:'Palast des Pharaos',x:-63,z:-142,r:10,R:18},{name:'Palastgarten mit Lotosteich',x:-47,z:-90,r:6,R:13},
  /* Pyramiden und Wüstenrand */
  {name:'Pyramiden-Baustelle',x:-122,z:-68,r:6,R:14},{name:'Steinbruch',x:-142,z:-24,r:6,R:13},{name:'Große Pyramide mit begehbarer Kammer',x:-131,z:-153,r:16,R:21},{name:'Große Sphinx',x:-106,z:-107,r:6,R:13},
  {name:'Felsengräber mit Wandmalereien',x:-146,z:-104,r:5,R:12},{name:'Ausgrabungslager',x:-142,z:21,r:6,R:13},{name:'Oase',x:-141,z:84,r:8,R:15}
];
const SEITENWEGE=[];
const WEGBOGEN=26; /* stark geschwungener Hauptweg */
const GRENZE={x0:-180,x1:180,z0:-234,z1:160};
const TORZ=-190, FEST={x:0,z:-212};
let FARBEN,ausgang;
const BPTS=[[0,146],[0,100],[0,60],[0,20],[0,-20]];
const GRAS=0x8cbc46,SAND=0xe9cf90,SAND2=0xd8b874,SAND3=0xf2dca4,ERDE=0xa87a48,SCHLAMM=0x6e5032,LEHM=0xc99a66,LEHM2=0xb5845a,LEHM3=0xdab482,LEHM4=0xa8764e,KALK=0xf2e8d2,
  HOLZ=0xa8743e,HOLZ2=0x7a5028,HOLZ3=0x4a3018,HELLHOLZ=0xd4a86a,STEIN=0xb8a888,STEIN2=0x948468,STEIN3=0xd0c0a0,WEISSW=0xffffff,CREME=0xf4e8cc,LEINEN=0xf7f1df,DUNKEL=0x2c2420,
  GRUEN1=0x3f8f34,GRUEN2=0x58a83a,GRUEN3=0x2f742e,GRUEN4=0x86bc3c,STROH=0xe4c052,STROH2=0xcca23c,KORN=0xf0c83c,ROTW=0xc8402c,BLAUW=0x2a6cb8,GELBW=0xf6c42e,ORANGEW=0xe87a22,
  TUERKIS=0x1f9e9a,ROSA=0xe8709a,GOLD=0xe8b828,TON=0xc0663a,TON2=0xa8502e,TON3=0xd88a54,HAARSCHWARZ=0x1c140e;
const BUNT=[ROTW,BLAUW,GELBW,TUERKIS,ORANGEW,0x8a5cc8,0x3c9a52,0xe8709a];
const HAUT=[0xc8895a,0xb07448,0xd9a070,0x9a6238,0xe0ac7c,0xa86c40];
const nr=()=>rnd();
const dk=(c,f)=>new THREE.Color(c).multiplyScalar(f).getHex();
const ZN=n=>EXTRAZONEN.find(e=>e.name===n);
const GC={};
function gK(k,fn){return GC[k]||(GC[k]=fn())}
function ring(R,t,c,x,y,z,par,bogen,seg){const g=gK('t'+R+'_'+t+'_'+(bogen||0)+'_'+(seg||0),()=>new THREE.TorusGeometry(R,t,4,seg?Math.max(8,seg-4):14,bogen||Math.PI*2));const m=new THREE.Mesh(g,mat(c));m.position.set(x,y,z);(par||scene).add(m);return m}
function liegend(m){m.rotation.x=Math.PI/2;return m}
function teilG(geo,c,x,y,z,sx,sy,sz,par,cast){const m=new THREE.Mesh(geo,mat(c));m.position.set(x,y,z);m.scale.set(sx,sy,sz);if(cast)m.castShadow=true;(par||scene).add(m);return m}
function halbkugel(r,h,c,x,y,z,par){const g=gK('halb',()=>new THREE.SphereGeometry(1,16,6,0,Math.PI*2,0,Math.PI/2));return teilG(g,c,x,y,z,r,h,r,par,true)}
const gScheibe=new THREE.CylinderGeometry(1,1,1,24);
function scheibeW(r,h,c,x,y,z,par){const m=teilG(gScheibe,c,x,y,z,r,h,r,par);m.receiveShadow=true;return m}
const LM=new THREE.MeshBasicMaterial({vertexColors:true});
function lgeo(form,c){return gK('l'+form+c,()=>{const q=(form==='box'?new THREE.BoxGeometry(1,1,1):form==='scheibe'?new THREE.CylinderGeometry(1,1,1,12):new THREE.SphereGeometry(1,7,5));const n=q.attributes.position.count,a=new Float32Array(n*3),f=new THREE.Color(c);for(let i=0;i<n;i++){a[i*3]=f.r;a[i*3+1]=f.g;a[i*3+2]=f.b}q.setAttribute('color',new THREE.BufferAttribute(a,3));return q})}
function licht(r,c,x,y,z,par,sx,sy,sz){const m=new THREE.Mesh(lgeo('sph',c),LM);m.position.set(x,y,z);m.scale.set(r*(sx||1),r*(sy||1),r*(sz||1));(par||scene).add(m);return m}
function lbox(w,h,d,c,x,y,z,par){const m=new THREE.Mesh(lgeo('box',c),LM);m.position.set(x,y,z);m.scale.set(w,h,d);(par||scene).add(m);return m}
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
function durchsichtStart(){const ray=new THREE.Ray(),ziel=new THREE.Vector3(),tr=new THREE.Vector3();
  /* Nachlauf: nach dem letzten Treffer bleibt ein Bau noch kurz niedrig und wird so lange breiter geprüft (kein Flackern) */
  const NORMAL=[-.5,0,.5],BREIT=[-2.4,-1.5,-.75,0,.75,1.5,2.4];
  lebendig.push({o:{userData:{anim:t=>{const cx=camera.position.x,cz=camera.position.z,p=spieler.position;DS.forEach(w=>{const nah=Math.hypot(w.x-cx,w.z-cz)<(w.weit||150);if(!nah){w.o.visible=false;w.bis=0;return}let hit=false;const tief=w.bis>t&&w.bis-t<2;
    if(Math.abs(w.x-p.x)<30&&Math.abs(w.z-p.z)<(w.reich||32)){for(const y of [.5,1.6,2.8]){for(const dx of tief?BREIT:NORMAL){ziel.set(p.x+dx,y,p.z).sub(camera.position);const l=ziel.length();ray.set(camera.position,ziel.divideScalar(l));if(w.k.some(k=>ray.intersectBox(k,tr)&&tr.distanceTo(camera.position)<l-.3)){hit=true;break}}if(hit)break}
      if(!hit&&w.kam){const r=w.kam+(tief?1:0);hit=w.k.some(k=>Math.hypot(Math.max(k.min.x-cx,0,cx-k.max.x),Math.max(k.min.z-cz,0,cz-k.max.z))<r)}}
    if(hit)w.bis=t+(w.nach||1.1);const low=hit||tief;
    if(w.weg){w.o.visible=!low;return}w.o.visible=true;
    /* nie stauchen: was im Weg steht, wird durchsichtig (nichts schwebt dann in der Luft) */
    const soll=low?(w.f||.2):1;if(w.deck!==soll){w.deck=Math.abs(soll-w.deck)<.03?soll:w.deck+(soll-w.deck)*.25;const durch=w.deck<.999;w.m.forEach(m=>{m.opacity=w.deck*m.userData.voll;m.transparent=durch||m.userData.glas;m.depthWrite=!m.userData.glas})}})}}},ph:0})}
function rohr(g,a,b,r,farbe){const d=new THREE.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]),L=d.length(),m=cyl(r,L,farbe,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,g);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.multiplyScalar(1/L));return m}
function verdeck(o,opt){opt=opt||{};o.userData.keep=1;o.updateWorldMatrix(true,true);const k=[],alles=new THREE.Box3().setFromObject(o);
  o.traverse(m=>{if(!m.isMesh)return;const b=new THREE.Box3().setFromObject(m);if(b.max.y>1.2&&Math.max(b.max.x-b.min.x,b.max.y-b.min.y,b.max.z-b.min.z)>.45)k.push(b);let frei=false;for(let q=m;q&&q!==o;q=q.parent)if(q.userData.anim||q.userData.keep||q.userData.frei)frei=true;if(!frei&&m.material.isMeshLambertMaterial&&!m.material.transparent)m.castShadow=true});
  vm(o);const M=new Map();if(!opt.weg)o.traverse(m=>{if(!m.isMesh)return;let n=M.get(m.material);if(!n){n=m.material.clone();n.userData={voll:m.material.opacity,glas:m.material.transparent};M.set(m.material,n)}m.material=n});
  DS.push({o,k,m:[...M.values()],deck:1,x:(alles.min.x+alles.max.x)/2,z:(alles.min.z+alles.max.z)/2,weg:opt.weg,f:opt.f,kam:opt.kam,weit:opt.weit,reich:opt.reich,bis:0})}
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
function augen(g,x,y,z,r){[-1,1].forEach(s=>{sph(r,0xfffdf4,x,y,s*z,g);sph(r*.62,0x1c1410,x+r*.28,y,s*(z+r*.52),g);sph(r*.2,WEISSW,x+r*.45,y+r*.26,s*(z+r*1.02),g)})}
function sparsam(g){const klein=gK('kl',()=>new THREE.IcosahedronGeometry(1,0));g.traverse(m=>{if(!m.isMesh)return;if(m.geometry===gSph&&Math.max(m.scale.x,m.scale.y,m.scale.z)<.16)m.geometry=klein;else if(m.geometry.type==='TorusGeometry'&&m.geometry.parameters.radialSegments>4){const p=m.geometry.parameters;m.geometry=gK('sp'+p.radius+'_'+p.arc,()=>new THREE.TorusGeometry(p.radius,p.tube,3,8,p.arc))}});return g}
function tierK(c,x,z,dreh,von,bis,r,n){n=n||3;for(let i=0;i<n;i++){const u=von+(bis-von)*i/Math.max(1,n-1);c.K(x+Math.cos(dreh)*u,z-Math.sin(dreh)*u,r);colliders[colliders.length-1].tier=1}}
function beseelt(t,o){o=o||{};const k=t.kopf,s=o.wedeln?t.schwanz:null; /* der Schwanz bleibt fest, außer o.wedeln (spart Zeichenaufrufe) */[k,s].forEach(q=>{if(q){ohneSchatten(q);vm(q)}});vm(t.g,...[k,s].filter(q=>q));
  if(o.still)return t;const ph=nr()*6,z0=k?k.rotation.z:0;t.g.userData.keep=1;
  (grossTier(t.g)?lebenWeit:leben)(t.g,u=>{if(k){if(o.grasen){const q=Math.max(0,Math.min(1,Math.sin(u*(o.v||.45))*1.8));k.rotation.z=z0-q*o.grasen;k.rotation.y=Math.sin(u*1.3)*.12}else{k.rotation.z=z0+Math.sin(u*(o.v||.7))*(o.nick==null?.09:o.nick);k.rotation.y=Math.sin(u*.43)*(o.dreh==null?.3:o.dreh)}}if(s)s.rotation.y=Math.sin(u*(o.sv||1.1))*(o.sw==null?.16:o.sw)},ph);return t}
const _kb=new THREE.Box3(),_kv=new THREE.Vector3();
function grossTier(g){g.updateWorldMatrix(true,true);_kb.setFromObject(g).getSize(_kv);return Math.max(_kv.x,_kv.y,_kv.z)>4.2}
function lebenWeit(g,fn,ph,weit){g.userData.keep=1;g.userData.anim=fn;let p=null;lebendig.push({o:{userData:{anim:t=>{if(!p){g.updateWorldMatrix(true,false);p=g.getWorldPosition(new THREE.Vector3())}const v=Math.hypot(p.x-camera.position.x,p.z-camera.position.z)<(weit||152);if(g.visible!==v)g.visible=v;if(v&&Math.hypot(p.x-spieler.position.x,p.z-spieler.position.z)<90)fn(t+ph)}}},ph:0});return g}
function schnitt(a,b,c,d){const r=[b[0]-a[0],b[1]-a[1]],s=[d[0]-c[0],d[1]-c[1]],q=r[0]*s[1]-r[1]*s[0];if(Math.abs(q)<1e-6)return null;const t=((c[0]-a[0])*s[1]-(c[1]-a[1])*s[0])/q,u=((c[0]-a[0])*r[1]-(c[1]-a[1])*r[0])/q;return t>=0&&t<1&&u>=0&&u<1?[a[0]+r[0]*t,a[1]+r[1]*t]:null}
function felsK(x,z,r,par,f){const m=teilG(gK('dode',()=>new THREE.DodecahedronGeometry(1,0)),f||STEIN,x,r*.55,z,r*1.15,r*.85,r,par||scene,true);m.rotation.set(nr()*.4,nr()*6,nr()*.3);return m}
/* flache Haut zwischen Punkten (Segel, Flügel): beidseitig; die Normale wird aus allen Punkten gebildet und ist nie null */
function haut(par,pts,f){const n=pts.length,V=[],N=[],C=[],I=[],c=new THREE.Color(f);const no=new THREE.Vector3();
  for(let i=0;i<n;i++){const a=pts[i],b=pts[(i+1)%n];no.x+=(a[1]-b[1])*(a[2]+b[2]);no.y+=(a[2]-b[2])*(a[0]+b[0]);no.z+=(a[0]-b[0])*(a[1]+b[1])}if(no.length()<1e-6)no.set(0,0,1);else no.normalize();
  const ax=Math.abs(no.x),ay=Math.abs(no.y),az=Math.abs(no.z);const T=THREE.ShapeUtils.triangulateShape(pts.map(p=>az>=ax&&az>=ay?new THREE.Vector2(p[0],p[1]):ay>=ax?new THREE.Vector2(p[0],p[2]):new THREE.Vector2(p[1],p[2])),[]);
  for(let s=0;s<2;s++){const o=V.length/3,q=s?-1:1;pts.forEach(p=>{V.push(p[0]+no.x*.012*q,p[1]+no.y*.012*q,p[2]+no.z*.012*q);N.push(no.x*q,no.y*q,no.z*q);C.push(c.r,c.g,c.b)});
    T.forEach(t=>{const A=new THREE.Vector3(...pts[t[0]]),B=new THREE.Vector3(...pts[t[1]]).sub(A),D=new THREE.Vector3(...pts[t[2]]).sub(A),k=B.cross(D).dot(no)*q;if(k>=0)I.push(o+t[0],o+t[1],o+t[2]);else I.push(o+t[0],o+t[2],o+t[1])})}
  const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(new Float32Array(V),3));G.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(N),3));G.setAttribute('color',new THREE.BufferAttribute(new Float32Array(C),3));G.setIndex(I);
  const me=new THREE.Mesh(G,VMAT2);(par||scene).add(me);return me}
function sichtweite(){let L=null;lebendig.push({o:{userData:{anim:()=>{if(!L){L=[];scene.children.forEach(m=>{if(!m.isMesh||m.isInstancedMesh||m.userData.keep)return;const t=m.material;if(t!==window.__VMAT&&t!==LM&&t!==VMAT2)return;if(!m.geometry.boundingSphere)m.geometry.computeBoundingSphere();const s=m.geometry.boundingSphere;if(s.radius<90)L.push({m,x:s.center.x,z:s.center.z,r:s.radius})})}
    const cx=camera.position.x,cz=camera.position.z;L.forEach(c=>{const v=Math.hypot(c.x-cx,c.z-cz)-c.r<156;if(c.m.visible!==v)c.m.visible=v})}}},ph:0})}
/* ==================== Wegenetz, Nil und Kanäle ==================== */
/* gewachsene Dorf- und Uferwege: Ringe, Bögen und Verbindungen (Stützpunkte [x,z]; ['H',z] = Einmündung in den Hauptweg) */
const WEGENETZ=[
  /* 0 Dorfrunde im Südwesten */
  [[0,150],[-20,152],[-44,143],[-61,139],[-70,128],[-65,111],[-52,103],[-40,91],[-23,87],[-5,91],[8,99],['H',108]],
  /* 1 Runde um die Getreidefelder */
  [[-70,128],[-82,114],[-96,111],[-104,98],[-98,80],[-84,70],[-76,56],[-70,43],[-71,25],[-84,19],[-101,22],[-111,38],[-110,57],[-106,76],[-104,98]],
  /* 2 Speicherweg */
  [['H',50],[2,49],[-6,32],[-19,20],[-34,17],[-50,12],[-60,14],[-71,25]],
  /* 3 Gartenweg */
  [[-40,91],[-54,81],[-58,66],[-52,54],[-40,47],[-34,34],[-34,17]],
  /* 4 Südostrunde zur Werft */
  [[0,150],[18,153],[37,154],[54,149],[59,136],[55,122],[44,116],[31,115],[19,115],['H',116]],
  /* 5 Palmenweg und Nilbrücke Süd */
  [[31,115],[39,109],[56,107],[72,109],[88,111],[104,111],[119,113],[132,108]],
  /* 6 Fischerweg und zweite Nilbrücke */
  [['H',48],[29,43],[33,27],[44,19],[60,22],[74,22],[88,22],[102,24],[114,29]],
  /* 7 Töpferweg */
  [[-19,20],[-24,8],[-25,-6],[-38,-13],[-55,-9],[-60,5],[-71,25]],
  /* 8 Handwerkerrunde */
  [[-55,-9],[-66,-18],[-69,-33],[-61,-44],[-46,-46],[-30,-43],['H',-46]],
  /* 9 Weg zu Ziegelei und Bildhauern */
  [[-66,-18],[-84,-20],[-102,-24],[-107,-40],[-100,-55],[-84,-54],[-69,-33]],
  /* 10 Wüstenweg im Westen */
  [[-110,57],[-123,63],[-134,63],[-146,62],[-155,52],[-146,41],[-130,41],[-123,29],[-122,12],[-127,-1],[-118,-12],[-115,-28],[-107,-40]],
  /* 11 Pyramidenweg */
  [[-100,-55],[-101,-70],[-104,-85],[-121,-88],[-130,-97],[-127,-108],[-123,-123],[-108,-128],[-92,-123],[-86,-109],[-88,-95],[-101,-70]],
  /* 12 Nordbogen um den Palast */
  [[-108,-128],[-94,-143],[-90,-161],[-77,-173],[-55,-175],[-37,-171],[-20,-178],['H',-176]],
  /* 13 Tempel- und Palastweg */
  [[-88,-95],[-72,-109],[-54,-113],[-38,-121],[-36,-137],[-39,-153],[-37,-171]],
  /* 14 Gartenpfad am Palast */
  [[-61,-44],[-69,-62],[-68,-79],[-72,-96],[-72,-109]],
  /* 15 Prozessionsweg */
  [['H',-60],[-32,-62],[-33,-76],[-28,-91],['H',-97]],
  /* 16 Seeweg */
  [['H',-98],[27,-98],[30,-114],[26,-132],[30,-147],[22,-160],['H',-166]],
  /* 17 dritte Nilbrücke Nord */
  [[27,-98],[44,-104],[58,-109],[70,-110],[84,-110],[98,-109],[112,-110],[126,-103],[121,-88],[116,-73],[123,-58],[134,-52]],
  /* 18 Schreiberweg mit vierter Nilbrücke */
  [['H',-59],[18,-57],[34,-57],[46,-50],[56,-36],[68,-33],[86,-35],[104,-37],[118,-35],[134,-52]],
  /* 19 Weberrunde */
  [['H',-4],[11,-9],[24,-3],[31,7],[44,9],[58,2],[61,-17],[56,-36]],
  /* 20 Ostufer */
  [[134,-52],[130,-36],[133,-21],[139,-8],[137,10],[130,22],[114,29],[111,42],[116,56],[130,62],[145,73],[149,90],[143,105],[132,108]],
  /* 21 bis 23: äußerer Ostuferweg bis in den Nordosten, Weidenrunde im Südosten */
  [[149,90],[155,72],[148,54],[155,34],[148,14],[155,-6],[147,-26],[153,-42],[134,-52]],
  [[134,-52],[148,-63],[153,-80],[143,-96],[151,-116],[140,-132],[152,-150],[142,-168],[125,-175],[111,-165],[114,-148],[122,-135],[134,-120],[126,-103]],
  [[132,108],[147,117],[153,134],[142,149],[125,145],[116,129],[119,113]]
];
const WEGBREITE=[4.4,3.6,3.8,3.2,3.8,3.6,3.6,3.2,3.4,3,3.2,3.4,3.2,3.6,3,3.8,3.4,3.4,3.4,3,3.2,3.2,3.4,3];
/* Plätze: [x,z,Radius,Schmuck] (Schmuck null = frei) */
const PLAETZE=[[-70,128,4.2,null],[-40,91,4.6,0],[-71,25,4.6,1],[-104,98,3.8,null],[31,115,4,null],[-55,-9,4.4,null],[-107,-40,4,null],[-101,-70,3.8,null],[-108,-128,4,null],[56,-36,3.6,null],[134,-52,4.2,null],[132,108,4,null],[27,-98,4,null],[-37,-171,3.8,null]];
const HPLAETZE=[[116,5.4],[49,5],[-59,4.6]];
let NETZ=null;
const wegPunkte=w=>w.map(p=>p[0]==='H'?[wegX(p[1]),p[1]]:p);
const netz=()=>NETZ||(NETZ=WEGENETZ.map(p=>spl(wegPunkte(p),2)));
const hauptPunkte=()=>{const p=[];for(let z=GRENZE.z1-2;z>TORZ+3;z-=2.5)p.push([wegX(z),z]);return p};
/* Der Nil schlängelt sich von Süden nach Norden durch den Ostteil; zwei Kanäle zweigen nach Westen ab */
const NILP=[[54,196],[56,182],[67,156],[84,135],[103,113],[108,88],[91,67],[73,45],[73,22],[93,2],[109,-22],[100,-48],[78,-62],[68,-86],[82,-108],[103,-130],[97,-154],[73,-172],[62,-196],[72,-220],[64,-252]];
const NILB=14;
const KANAELE=[{p:[[77,40],[63,52],[45,62],[34,75],[18,79],[2,78],[-11,73],[-19,62],[-28,55],[-40,56],[-52,60],[-66,62],[-82,60],[-96,65],[-108,70],[-119,70]],w:4.6},
  {p:[[74,-93],[62,-84],[48,-86],[36,-82],[24,-84]],w:4}];
let GEW=[],BRUECKEN=[];
const KARTENFLUSS={pts:NILP,w:NILB};
const BRB=7.4; /* Brückenbreite */
/* Anlegesteg am Parktor: ragt von Westen in den Nil */
const STEG={x:65,z:140,L:28};
/* Abstand zur nächsten Wassermitte minus halbe Breite (negativ = im Wasser) */
function wasserAbstand(x,z){let m=1e9;GEW.forEach(w=>{const P=w.s;for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1];if(Math.abs(a[0]-x)>m+14&&Math.abs(b[0]-x)>m+14)continue;const vx=b[0]-a[0],vz=b[1]-a[1];let t=((x-a[0])*vx+(z-a[1])*vz)/(vx*vx+vz*vz||1);t=t<0?0:t>1?1:t;m=Math.min(m,Math.hypot(x-a[0]-vx*t,z-a[1]-vz*t)-w.w/2)}});return m}
/* x-Wert der Nilmitte auf Höhe z */
function nilX(z){const P=GEW[0].s;for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1];if((a[1]-z)*(b[1]-z)<=0&&a[1]!==b[1])return a[0]+(b[0]-a[0])*(z-a[1])/(b[1]-a[1])}return 80}
/* Westrand der Wüste */
const sandX=z=>-114+6*Math.sin(z*.05)+4*Math.sin(z*.137+1);
function gewaesserPlanen(){
  GEW=[{s:spl(NILP,2.4),w:NILB,nil:1}].concat(KANAELE.map(k=>({s:spl(k.p,2.2),w:k.w})));KARTENFLUSS.pts=GEW[0].s;
  /* Brücken dort, wo ein Weg Wasser kreuzt, in Wegrichtung gedreht */
  netz().concat([hauptPunkte()]).forEach(w=>{for(let k=0;k<w.length-1;k++)GEW.forEach(q=>{const P=q.s;for(let i=0;i<P.length-1;i++){const p=schnitt(w[k],w[k+1],P[i],P[i+1]);if(!p||BRUECKEN.some(b=>Math.hypot(b.x-p[0],b.z-p[1])<9))continue;
    const a=w[Math.max(0,k-3)],b=w[Math.min(w.length-1,k+4)],tx=b[0]-a[0],tz=b[1]-a[1],l=Math.hypot(tx,tz)||1,bx=P[i+1][0]-P[i][0],bz=P[i+1][1]-P[i][1],bl=Math.hypot(bx,bz)||1,sw=Math.max(.6,Math.abs(tx*bz-tz*bx)/(l*bl));
    BRUECKEN.push({x:p[0],z:p[1],rot:Math.atan2(-tz,tx),L:(q.w+7)/Math.max(.7,sw),w:q.w,nil:q.nil})}})})}
function gehwege(){return BRUECKEN.concat([{x:STEG.x,z:STEG.z,rot:0,L:STEG.L,steg:1}])}
/* Ist (x,z) auf einer Brücke oder dem Steg? rand = Zugabe */
function aufSteg(x,z,rand){return gehwege().some(m=>{const c=Math.cos(m.rot),s=Math.sin(m.rot),u=(x-m.x)*c-(z-m.z)*s,v=(x-m.x)*s+(z-m.z)*c;return Math.abs(u)<m.L/2+rand&&Math.abs(v)<BRB/2+rand})}
function wasserBauen(){
  GEW.forEach((q,n)=>{const s=q.s,w=q.w,dy=n*.0004;wegBand(s,w+(q.nil?4.6:2.2),q.nil?0xcdb878:0x8a6a40,.028+dy);wegBand(s,w+.8,0x86ccc0,.038+dy);wegBand(s,w,q.nil?0x3f9ec8:0x48a8c4,.044+dy);wegBand(s,w*.5,q.nil?0x2f86b8:0x3a94b8,.0485+dy)});
  /* Wassersperre: überall breite Linien; an Brücken und Steg viele schmale Linien, die den Gehweg freilassen */
  GEW.forEach(q=>{const s=q.s,W=q.w,off=[];const m=Math.ceil(W/1.1);for(let i=0;i<=m;i++)off.push(-W/2+W*i/m);
    for(let i=0;i<s.length-1;i++){const a=s[i],b=s[i+1],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/l,nz=(b[0]-a[0])/l;if(a[1]>166||a[1]<-240)continue;
      if(!aufSteg((a[0]+b[0])/2,(a[1]+b[1])/2,W/2+1.8)){sperrLinie(a[0],a[1],b[0],b[1],W/2+.1);if(W>8)[-1,1].forEach(g=>{const o=g*(W/2-1.4);sperrLinie(a[0]+nx*o,a[1]+nz*o,b[0]+nx*o,b[1]+nz*o,.15)});continue}
      for(let k=0;k<3;k++){const p=[a[0]+(b[0]-a[0])*k/3,a[1]+(b[1]-a[1])*k/3],r=[a[0]+(b[0]-a[0])*(k+1)/3,a[1]+(b[1]-a[1])*(k+1)/3];off.forEach(o=>{if(!aufSteg((p[0]+r[0])/2+nx*o,(p[1]+r[1])/2+nz*o,.15))sperrLinie(p[0]+nx*o,p[1]+nz*o,r[0]+nx*o,r[1]+nz*o,.15)})}}});
  BRUECKEN.forEach(m=>{bruecke(m);
    /* Keine Rätsel-Schilder und Karten auf oder direkt vor einer Brücke (der Name kommt oft vor und steht darum nicht in der Legende) */
    EXTRAZONEN.push({name:'Brücke',x:m.x,z:m.z,r:m.L/2+3,R:0})});
  anlegesteg();EXTRAZONEN.push({name:'Brücke',x:STEG.x-2,z:STEG.z,r:STEG.L/2+2,R:0})}
function bruecke(m){const g=grp(m.x,0,m.z);g.rotation.y=m.rot;const L=m.L,h=L/2-.5;box(L,.14,BRB,HOLZ,0,.13,0,g).receiveShadow=true;const n=Math.round(L/.9);for(let i=0;i<=n;i++)box(.1,.04,BRB-.1,HOLZ2,-L/2+.2+i*(L-.4)/n,.215,0,g);
  const cs=Math.cos(m.rot),sn=Math.sin(m.rot),W=(x,z)=>[m.x+x*cs+z*sn,m.z-x*sn+z*cs],np=m.nil?7:3;
  [-1,1].forEach(s=>{const v=s*(BRB/2+.1);box(L-1,.16,.22,HOLZ2,0,1.12,v,g,true);box(L-1,.1,.12,HELLHOLZ,0,.66,v,g);for(let i=0;i<np;i++){const q=-h+i*2*h/(np-1);cyl(.15,1.35,HOLZ3,q,.66,v,g,true);sph(.2,i%2?TUERKIS:GOLD,q,1.4,v,g,1,.65,1)}
    const p=W(-h,v),q=W(h,v);sperrLinie(p[0],p[1],q[0],q[1],.12)})}
function anlegesteg(){const g=grp(STEG.x,0,STEG.z),L=STEG.L,h=L/2;box(L,.14,BRB,HELLHOLZ,0,.13,0,g).receiveShadow=true;for(let i=0;i<=18;i++)box(.1,.04,BRB-.1,HOLZ2,-h+.2+i*(L-.4)/18,.215,0,g);
  const u0=62.5-STEG.x;[-1,1].forEach(s=>{const v=s*(BRB/2+.1);box(h-u0,.14,.18,HOLZ2,(h+u0)/2,.98,v,g,true);for(let i=0;i<5;i++){const q=u0+i*(h-.3-u0)/4;cyl(.2,1.5,HOLZ3,q,.7,v,g,true);sph(.23,GOLD,q,1.5,v,g,1,.6,1)}sperrLinie(STEG.x+u0,STEG.z+v,STEG.x+h,STEG.z+v,.12)});
  box(.18,.14,BRB+.2,HOLZ2,h,.98,0,g);sperrLinie(STEG.x+h,STEG.z-BRB/2,STEG.x+h,STEG.z+BRB/2,.15);cyl(.2,1.5,HOLZ3,h,.7,0,g)}
function kreisPlatz(x,z,r,mitte){scheibeW(r,.07,0x9a7a4c,x,.045,z,scene);scheibeW(r-.6,.08,FARBEN.platz,x,.052,z,scene);
  if(mitte==null)return;const g=grp(x,0,z);cyl(1.5,.5,LEHM2,0,.25,0,g,true);cyl(1.25,.12,SCHLAMM,0,.55,0,g);
  if(mitte===0){dattel(x,z,4.6,false);for(let i=0;i<8;i++){const a=i*.8;bluete(x+Math.cos(a)*.95,z+Math.sin(a)*.95,i%2?0xffffff:0xe86a8a,.45)}}
  else{for(let i=0;i<4;i++){const a=i*1.57+.4;krug(g,Math.cos(a)*.6,Math.sin(a)*.6,1.1,i%2?TON:TON3,.55)}krug(g,0,0,1.7,TON2,.55)}
  kreis(x,z,1.7)}
function gelaende(){
  const boden=new THREE.Mesh(new THREE.PlaneGeometry(1300,1300),mat(FARBEN.boden));boden.rotation.x=-Math.PI/2;boden.receiveShadow=true;scene.add(boden);
  /* Wüstensand nur am Westrand: Fläche mit gewelltem Ostrand, davor ein Streifen trockener Übergang */
  const band=(xl,xr,f,y)=>{const V=[],N=[],I=[];let n=0;for(let z=-420;z<=420;z+=6){V.push(xl(z),y,z,xr(z),y,z);N.push(0,1,0,0,1,0);n++}for(let i=0;i<n-1;i++){const k=i*2;I.push(k,k+2,k+1,k+1,k+2,k+3)}
    const q=new THREE.BufferGeometry();q.setAttribute('position',new THREE.BufferAttribute(new Float32Array(V),3));q.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(N),3));q.setIndex(I);const m=new THREE.Mesh(q,mat(f));m.receiveShadow=true;scene.add(m)};
  band(()=>-600,sandX,SAND,.0012);band(sandX,z=>sandX(z)+4+2*Math.sin(z*.21),0xc4bc68,.0014);
  gewaesserPlanen();
  hauptweg(5.8);
  WEGENETZ.forEach((p,i)=>weg(wegPunkte(p),WEGBREITE[i],null,.0135+(i%5)*.0011));
  PLAETZE.forEach(p=>kreisPlatz(p[0],p[1],p[2],p[3]));
  HPLAETZE.forEach(q=>kreisPlatz(wegX(q[0]),q[0],q[1],null));
  weg([[0,TORZ+2],[0,TORZ-16]],6,FARBEN.platz,.02);scheibeW(18,.09,FARBEN.platz,0,.052,FEST.z,scene);liegend(ring(13,.22,TUERKIS,0,.12,FEST.z,scene,0,56));
  wasserBauen();
  weg([[42,134],[46,139],[53,140]],4,null,.016)}
/* ==================== Pflanzen (instanziert: viele Pflanzen, wenige Zeichenaufrufe) ==================== */
const IR={};
/* Ebenen: 'n' nur nah, 'k' Kleinkram (sehr nah), 'a' immer bis in den Dunst, 'f' billige Ersatzkrone, nur wenn die nahe Krone fehlt */
const DNAH=76,DKLEIN=56,DFERN=178;
function inst(k,x,y,z,sx,sy,sz,c,ry,rx,rz,L){if(k==='fels')k='kies';L=L||(k==='krone'?'f':'n');const q=k+'|'+L;(IR[q]=IR[q]||[]).push([x,y,z,sx,sy,sz,c,ry||0,rx||0,rz||0])}
/* Palmwedel entlang +x, Länge 1, gebogen; beide Seiten sichtbar */
const wedelGeo=()=>gK('wedelg',()=>{const V=[],N=[],n=3,P=u=>[u,.34*Math.sin(u*2.5)-.14*u*u,0],B=u=>.19*Math.sin(Math.PI*Math.min(1,u*.86+.1))+.012;
  for(let i=0;i<n;i++){const a=P(i/n),b=P((i+1)/n),e=P(Math.min(1,(i+.95)/n)),w=B((i+.5)/n);[-1,1].forEach(s=>{const D=[e[0],e[1]-.035,s*w];[a,b,D].forEach(p=>{V.push(p[0],p[1],p[2]);N.push(0,1,0)})})}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(V),3));g.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(N),3));g.setIndex([...Array(V.length/3).keys()]);return g});
/* Ersatzkrone für die Ferne: hängender Stern mit zwölf Dreiecken */
const kronenGeo=()=>{const V=[0,.55,0],N=[0,1,0],I=[];for(let i=0;i<12;i++){const a=i*Math.PI/6,r=i%2?.55:1.12,y=i%2?.14:-.46;V.push(Math.cos(a)*r,y,Math.sin(a)*r);N.push(Math.cos(a)*.3,.95,Math.sin(a)*.3)}for(let i=0;i<12;i++)I.push(0,1+(i+1)%12,1+i);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(V),3));g.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(N),3));g.setIndex(I);return g};
/* Düne: Kamm entlang x mit flacher Luvseite und steiler Leeseite, an den Enden auslaufend */
const duenenGeo=()=>{const V=[],n=7,P=i=>{const t=i/n*2-1,h=Math.max(0,1-t*t),b=.12*Math.sin(t*2.2)+.28*t*t;return[[t,0,b+.95*h+.03],[t,h*(.85+.15*Math.cos(t*4)),b+.05*h],[t,0,b-.45*h-.03]]};
  for(let i=0;i<n;i++){const a=P(i),c=P(i+1);[[a[0],c[0],c[1]],[a[0],c[1],a[1]],[a[1],c[1],c[2]],[a[1],c[2],a[2]]].forEach(t=>t.forEach(p=>V.push(p[0],p[1],p[2])))}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(V),3));g.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(V.length),3));g.setIndex([...Array(V.length/3).keys()]);g.computeVertexNormals();return g};
function instFlush(){
  const G={stab:new THREE.CylinderGeometry(1,1,1,5,1,true),box:new THREE.BoxGeometry(1,1,1),kugel:new THREE.SphereGeometry(1,6,3),kies:new THREE.IcosahedronGeometry(1,0),okta:new THREE.OctahedronGeometry(1,0),kegel:new THREE.ConeGeometry(1,1,5,1,true),blatt:new THREE.ConeGeometry(1,1,3,1,true),wedel:wedelGeo(),krone:kronenGeo(),duene:duenenGeo()};
  const M=new THREE.Matrix4(),Q=new THREE.Quaternion(),P=new THREE.Vector3(),S=new THREE.Vector3(),E=new THREE.Euler(),C=new THREE.Color(),CH=104,gr={},bl=[],MM={norm:new THREE.MeshLambertMaterial({color:0xffffff}),beide:new THREE.MeshLambertMaterial({color:0xffffff,side:THREE.DoubleSide})};
  for(const k in IR)IR[k].forEach(a=>{const i=Math.floor((a[0]+280)/CH),j=Math.floor((a[2]+320)/CH),key=k+'|'+i+'|'+j;(gr[key]=gr[key]||{k:k.split('|')[0],L:k.split('|')[1],i,j,l:[]}).l.push(a)});
  for(const key in gr){const q=gr[key],l=q.l;let x0=1e9,x1=-1e9,y1=0,z0=1e9,z1=-1e9,ms=0;l.forEach(a=>{x0=Math.min(x0,a[0]);x1=Math.max(x1,a[0]);z0=Math.min(z0,a[2]);z1=Math.max(z1,a[2]);y1=Math.max(y1,a[1]+a[4]);ms=Math.max(ms,a[3],a[4],a[5])});
    const geo=G[q.k].clone(),im=new THREE.InstancedMesh(geo,q.k==='krone'||q.k==='wedel'||q.k==='duene'?MM.beide:MM.norm,l.length);geo.boundingSphere=new THREE.Sphere(new THREE.Vector3((x0+x1)/2,y1/2,(z0+z1)/2),Math.hypot(x1-x0,z1-z0,y1)/2+ms*1.4+2);
    bl.push({im,L:q.L,x0:q.i*CH-280,z0:q.j*CH-320});im.userData.keep=1;im.userData.ebene=q.L;
    l.forEach((a,i)=>{P.set(a[0],a[1],a[2]);S.set(a[3],a[4],a[5]);Q.setFromEuler(E.set(a[8],a[7],a[9],'YXZ'));M.compose(P,Q,S);im.setMatrixAt(i,M);im.setColorAt(i,C.set(a[6]))});im.instanceMatrix.needsUpdate=true;im.instanceColor.needsUpdate=true;scene.add(im)}
  lebendig.push({o:{userData:{anim:()=>{const cx=camera.position.x,cz=camera.position.z;bl.forEach(c=>{const d=Math.hypot(Math.max(c.x0-cx,0,cx-c.x0-CH),Math.max(c.z0-cz,0,cz-c.z0-CH)),L=c.L,v=L==='n'?d<DNAH:L==='k'?d<DKLEIN:L==='f'?d>=DNAH&&d<DFERN:d<DFERN;if(c.im.visible!==v)c.im.visible=v})}}},ph:0})}
/* Dattelpalme: schlanker Stamm mit Ringen, gefiederte Wedel, Dattelrispen; in der Ferne ein grüner Stern */
function dattel(x,z,h,fest){const a=nr()*6,f=[0x3f8a2e,0x519c34,0x357a30][Math.floor(nr()*3)],r=.17+h*.014,sx=Math.cos(a)*h*.035,sz=Math.sin(a)*h*.035;
  inst('stab',x+sx*.3,h*.27,z+sz*.3,r*1.15,h*.56,r*1.15,0x8a6438,0,0,0,'a');inst('stab',x+sx*.8,h*.75,z+sz*.8,r*.9,h*.5,r*.9,0x9a7242,0,0,0,'a');
  for(let i=1;i<5;i++)inst('stab',x+sx*i*.2,h*i*.2,z+sz*i*.2,r*1.35,.13,r*1.35,0x6e4c28,i,0,0,'k');
  const X=x+sx,Z=z+sz;inst('kies',X,h+.05,Z,r*1.9,r*2.2,r*1.9,0x6a5a26,a);
  for(let i=0;i<7;i++){const w=a+i*.898;inst('wedel',X,h+(i%2)*.18,Z,h*.3+1.4,h*.28+.9,h*.2+1.1,i%2?f:dk(f,1.2),w,0,.12+(i%3)*.16)}
  inst('wedel',X,h+.2,Z,h*.2+.8,h*.2+.6,h*.14+.7,0x9cc844,a+.4,0,.95);
  for(let i=0;i<3;i++){const w=a+i*2.1+.3;inst('kies',X+Math.cos(w)*.42,h-.42,Z+Math.sin(w)*.42,.24,.46,.24,i%2?0xd8781c:0xb85a14,w)}
  inst('krone',X,h+.3,Z,h*.3+1.15,h*.22+.7,h*.3+1.15,f,a);if(fest!==false)kreis(x,z,r+.22)}
/* Maulbeerfeige: breiter Stamm, dichte runde Krone */
function sykomore(x,z,h,fest){const a=nr()*6,f=[0x4a8a2c,0x3c7a28,0x5c9830][Math.floor(nr()*3)];inst('stab',x,h*.3,z,h*.08+.1,h*.6,h*.08+.1,0x8a6a48,a,0,0,'a');
  [-1,1].forEach(s=>inst('stab',x+s*Math.cos(a)*h*.14,h*.55,z+s*Math.sin(a)*h*.14,h*.035,h*.38,h*.035,0x7a5a3a,0,Math.sin(a)*s*.7,-Math.cos(a)*s*.7,'a'));
  inst('kugel',x,h*.82,z,h*.4,h*.27,h*.4,f,a,0,0,'a');for(let i=0;i<4;i++){const w=a+i*1.57;inst('kugel',x+Math.cos(w)*h*.28,h*(.7+(i%2)*.07),z+Math.sin(w)*h*.28,h*.24,h*.17,h*.24,i%2?dk(f,1.18):dk(f,.86),w)}
  inst('kugel',x+h*.06,h,z,h*.22,h*.13,h*.22,dk(f,1.25),a);if(fest!==false)kreis(x,z,h*.08+.35)}
/* Schirm-Akazie: dünner Stamm, flache Krone */
function akazie(x,z,h,fest){const a=nr()*6,f=[0x6a8a30,0x7c9a36,0x5c7c2c][Math.floor(nr()*3)];inst('stab',x,h*.45,z,h*.03+.08,h*.9,h*.03+.08,0x6e4e30,0,0,.08,'a');
  inst('kugel',x,h*.94,z,h*.46,h*.11,h*.42,f,a,0,0,'a');inst('kugel',x+h*.2,h*1.04,z-h*.1,h*.27,h*.08,h*.25,dk(f,1.2),a);inst('kugel',x-h*.24,h*.86,z+h*.12,h*.24,h*.07,h*.22,dk(f,.85),a);if(fest!==false)kreis(x,z,h*.03+.3)}
/* Tamariske: weicher Busch mit rosa Blütenwolken */
function tamariske(x,z,r,fest){const a=nr()*6;inst('kugel',x,r*.62,z,r,r*.78,r,0x5a8c46,a,0,0,'a');inst('kugel',x+r*.55,r*.45,z+r*.3,r*.6,r*.5,r*.6,0x6c9c50,a);inst('kugel',x-r*.4,r*.9,z-r*.2,r*.5,r*.42,r*.5,0xd890a8,a);for(let i=0;i<5;i++)inst('okta',x+Math.cos(a+i*1.26)*r*.8,r*(.8+(i%3)*.22),z+Math.sin(a+i*1.26)*r*.8,r*.2,r*.18,r*.2,0xe8a4b8,i);if(fest!==false)kreis(x,z,r*.82)}
/* Papyrus: hohe Stängel mit strahlenförmigen Dolden */
function papyrus(x,z,h,n){for(let i=0;i<n;i++){const px=x+(i?Math.cos(i*2.4)*(.3+i*.13):0),pz=z+(i?Math.sin(i*2.4)*(.3+i*.13):0),g=h*(1-(i%4)*.13),lx=Math.cos(i*2.4)*.1;
    inst('stab',px,g/2,pz,.05,g,.05,i%2?0x5ca032:0x4c8c2c,0,0,-lx);const tx=px+lx*g/2;inst('okta',tx,g+.08,pz,.2,.2,.2,0xb8c858,i);for(let j=0;j<3;j++)inst('wedel',tx,g,pz,g*.24+.2,g*.18,g*.12+.1,j%2?0x9cc440:0x7cae34,j*2.09+i,0,.45)}
  inst('kegel',x,h*.5,z,.35+n*.09,h,.35+n*.09,0x68a434,x,0,0,'f');inst('krone',x,h*.95,z,.5+n*.12,.7,.5+n*.12,0x8cb83c,x)}
function schilf(x,z,s){for(let i=0;i<4;i++){const a=i*1.6+x;inst('blatt',x+Math.cos(a)*.3*s,.6*s,z+Math.sin(a)*.3*s,.12*s,1.2*s+(i%2)*.5*s,.1*s,i%2?0x6aa436:0x88b844,a,Math.sin(a)*.22,-Math.cos(a)*.22)}inst('stab',x,.9*s,z,.035,1.8*s,.035,0x8aa040);inst('okta',x,1.85*s,z,.09,.3*s,.09,0x8a5a2a)}
function busch(x,z,r,fest){const a=nr()*6,f=[0x4c8c30,0x5ca034,0x3f7c2c][Math.floor(nr()*3)];inst('kugel',x,r*.52,z,r,r*.75,r,f,a,0,0,'a');inst('kugel',x+r*.6,r*.4,z+r*.2,r*.6,r*.52,r*.6,dk(f,1.2),a);if(fest!==false)kreis(x,z,r*.82)}
function gras(x,z,s,f){f=f||[0x62a832,0x76b83a,0x94bc42][Math.floor(nr()*3)];for(let i=0;i<2;i++){const a=i*3.14+x;inst('blatt',x+Math.cos(a)*.18*s,.25*s,z+Math.sin(a)*.18*s,.16*s,.54*s+(i%2)*.2*s,.12*s,f,a,Math.sin(a)*.3,-Math.cos(a)*.38)}}
function bluete(x,z,f,y){y=y||0;inst('stab',x,y+.2,z,.025,.4,.025,0x3f8a30,0,0,0,'k');inst('okta',x,y+.45,z,.2,.13,.2,f,x,0,0,'n')}
function stein(x,z,r,f,fest){inst('fels',x,r*.4,z,r*1.15,r*.78,r,f||[STEIN,STEIN3,STEIN2][Math.floor(nr()*3)],nr()*6,nr()*.3,0,r>.55?'a':'n');if(fest!==false&&r>.5)kreis(x,z,r*.92)}
/* Getreidehalme mit Ähre (ein Büschel) */
function aehre(x,z,h,f){f=f||KORN;const a=x*7+z*3;inst('blatt',x,h*.5,z,.2,h,.2,dk(f,.86),a,.08*Math.sin(a),.08*Math.cos(a));inst('okta',x+Math.cos(a)*.07,h+.05,z+Math.sin(a)*.07,.14,.27,.14,f,a);inst('okta',x-Math.sin(a)*.22,h*.82,z+Math.cos(a)*.22,.11,.22,.11,dk(f,1.08),a)}
/* flaches Beet oder Feld (man kann hindurchlaufen): Erde, Reihen und Pflanzen einer Sorte */
const SORTEN=['weizen','gerste','lein','zwiebel','lauch','melone','bohnen','salat','stoppel'];
function acker(x,z,w,d,rot,sorte){const cs=Math.cos(rot),sn=Math.sin(rot),P=(u,v)=>[x+u*cs+v*sn,z-u*sn+v*cs];
  const hoch=sorte==='weizen'||sorte==='gerste',boden=sorte==='weizen'?0xc8a038:sorte==='gerste'?0xa8a83c:sorte==='stoppel'?0xd0b468:SCHLAMM;
  inst('box',x,.03,z,w,.05,d,boden,rot,0,0,'a');[-1,1].forEach(s=>{const a=P(0,s*(d/2+.25)),b=P(s*(w/2+.25),0);inst('box',a[0],.1,a[1],w+.9,.2,.4,0x9a7446,rot,0,0,'a');inst('box',b[0],.1,b[1],.4,.2,d+.2,0x9a7446,rot,0,0,'a')});
  if(sorte!=='stoppel'){const nx=Math.ceil(w/3.2),nz=Math.ceil(d/3.2);for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){const q=P(-w/2+(i+.5)*w/nx,-d/2+(j+.5)*d/nz);sperrKasten(q[0],q[1],w/nx+.1,d/nz+.1,rot)}}
  const nr_=Math.max(2,Math.round(d/(hoch?1.15:1.35)));
  for(let r=0;r<nr_;r++){const v=-d/2+(r+.5)*d/nr_;if(!hoch){const m=P(0,v);inst('box',m[0],.09,m[1],w-.5,.12,.45,0x8a6038,rot,0,0,'a')}else{const m=P(0,v);inst('box',m[0],sorte==='weizen'?.3:.24,m[1],w-.4,sorte==='weizen'?.5:.38,.42,sorte==='weizen'?0xdcb43c:0x9cb440,rot,0,0,'a')}
    const nc=Math.round(w/(hoch?.95:1.05));for(let i=0;i<nc;i++){const q=P(-w/2+(i+.5)*w/nc,v+((i*7)%3-1)*.08),X=q[0],Z=q[1];
      if(sorte==='weizen')aehre(X,Z,.85+((i+r)%3)*.12);else if(sorte==='gerste')aehre(X,Z,.62+((i+r)%3)*.1,0xc4cc54);
      else if(sorte==='lein'){inst('blatt',X,.3,Z,.18,.5,.18,0x5c9a3a,i);inst('okta',X,.62,Z,.17,.1,.17,0x5a8ae8,i)}
      else if(sorte==='zwiebel'){inst('kies',X,.24,Z,.24,.2,.24,(r%2)?0xe8c890:0xb86a8a,i);inst('blatt',X,.52,Z,.1,.45,.1,0x5ca834,i,.15,.1)}
      else if(sorte==='lauch'){inst('stab',X,.28,Z,.1,.3,.1,0xe8f0d0,0,0,0,'n');inst('blatt',X,.6,Z,.22,.55,.14,0x2f7c3a,i,.2,-.1)}
      else if(sorte==='melone'){if(i%2){inst('kies',X,.28,Z,.38,.28,.3,r%2?0x3c8a2c:0xd8c438,i)}else inst('kugel',X,.2,Z,.45,.14,.45,0x58a032,i,0,0,'n')}
      else if(sorte==='bohnen'){inst('stab',X,.45,Z,.03,.9,.03,HOLZ,0,0,0,'k');inst('kies',X,.45,Z,.26,.42,.26,i%2?0x4c9830:0x68ac3a,i)}
      else if(sorte==='salat'){inst('kugel',X,.22,Z,.36,.24,.36,(i+r)%3?0x86c440:0x5ca434,i,0,0,'n')}
      else inst('blatt',X,.14,Z,.2,.22,.2,0xe0c45c,i)}}}
/* ==================== Kleinteile ==================== */
/* Tonkrug: bauchig mit Hals */
function krug(g,x,z,s,f,y){y=y||0;s=s||1;f=f||TON;const ico=gK('kl',()=>new THREE.IcosahedronGeometry(1,0));teilG(ico,f,x,y+.45*s,z,.4*s,.5*s,.4*s,g,true);cyl(.15*s,.34*s,f,x,y+.98*s,z,g);cyl(.23*s,.09*s,dk(f,.8),x,y+1.17*s,z,g)}
function korb(g,x,z,s,fr,y){y=y||0;s=s||1;cyl(.45*s,.4*s,0xc09450,x,y+.2*s,z,g,true);cyl(.5*s,.08*s,0x9a7036,x,y+.42*s,z,g);const ico=gK('kl',()=>new THREE.IcosahedronGeometry(1,0));if(fr!=null)for(let i=0;i<5;i++){const a=i*1.26;teilG(ico,fr,x+(i?Math.cos(a)*.25*s:0),y+(i?.5:.62)*s,z+(i?Math.sin(a)*.25*s:0),.19*s,.17*s,.19*s,g)}}
function sack(g,x,z,s,y){y=y||0;s=s||1;const ico=gK('kl',()=>new THREE.IcosahedronGeometry(1,0));teilG(ico,0xdcc494,x,y+.45*s,z,.48*s,.56*s,.4*s,g,true);cyl(.14*s,.2*s,0xc4a870,x,y+1.0*s,z,g);cyl(.18*s,.06*s,HOLZ2,x,y+.93*s,z,g)}
/* Fladenbrot und kegelförmiges Brot */
function brot(g,x,y,z,k){const ico=gK('kl',()=>new THREE.IcosahedronGeometry(1,0));if(k%2)cone(.2,.42,0xd8923c,x,y+.2,z,g);else teilG(ico,0xe0a44c,x,y+.09,z,.32,.11,.32,g)}
/* Matte oder niedriger Tisch */
function matte(g,x,z,b,t,f,rot){const m=box(b,.05,t,f||0xd4b060,x,.09,z,g);m.rotation.y=rot||0;return m}
function tisch(g,x,z,b,t,y,rot){const q=grp(x,0,z,g);q.rotation.y=rot||0;y=y||.9;box(b,.12,t,HELLHOLZ,0,y,0,q,true);[-1,1].forEach(a=>[-1,1].forEach(c=>box(.12,y,.12,HOLZ2,a*(b/2-.12),y/2,c*(t/2-.12),q)));return q}
/* Sonnendach aus Stoff auf vier Stangen (feste Pfosten) */
function sonnendach(c,x,z,w,t,h,f1,f2,rot){const g=grp(x,0,z,c.g);g.rotation.y=rot||0;const n=Math.max(3,Math.round(w/.9));for(let i=0;i<n;i++){const m=box(w/n+.02,.08,t+.5,i%2?f2:f1,-w/2+(i+.5)*w/n,h,0,g,true);m.rotation.x=.12}for(let i=0;i<n;i++)box(w/n*.8,.3,.05,i%2?f2:f1,-w/2+(i+.5)*w/n,h-.36,t/2+.24,g);
  const cs=Math.cos(rot||0),sn=Math.sin(rot||0);[-1,1].forEach(a=>[-1,1].forEach(b=>{const u=a*(w/2-.15),v=b*(t/2-.1);cyl(.09,h-b*t*.06,HOLZ2,u,(h-b*t*.06)/2,v,g,true);c.K(x+u*cs+v*sn,z-u*sn+v*cs,.15)}));return g}
function bank(g,x,z,rot){const b=grp(x,0,z,g);b.rotation.y=rot||0;box(2.3,.42,.8,LEHM2,0,.21,0,b,true);box(2.4,.1,.9,LEHM3,0,.47,0,b);return b}
function laterne(x,z,par){const g=grp(x,0,z,par);cyl(.13,2.6,HOLZ2,0,1.3,0,g,true);cyl(.34,.22,STEIN2,0,.11,0,g);cyl(.34,.3,TON,0,2.72,0,g);lbox(.34,.3,.34,0xffc040,0,3.02,0,g);cone(.16,.4,0xff8a20,0,3.34,0,g);if(!par)kreis(x,z,.35);return g}
/* Wimpel an einer Stange, weht im Wind */
function wimpel(x,z,h,f,f2){inst('stab',x,h/2,z,.09,h,.09,HOLZ2,0,0,0,'a');inst('okta',x,h+.14,z,.17,.24,.17,GOLD,0,0,0,'a');const g=grp(x,h-.55,z);for(let i=0;i<4;i++)box(.5,.7-i*.13,.05,i%2?(f2||LEINEN):f,.3+i*.5,0,0,g);ohneSchatten(g);vm(g);const ph=nr()*6;leben(g,t=>{g.rotation.y=Math.sin(t*1.3+ph)*.5-.3},0);kreis(x,z,.25)}
/* Schilfzaun (instanziert) entlang einer Punktfolge, mit Hindernis */
function schilfzaun(c,P){for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(l/2)),an=Math.atan2(-(b[1]-a[1]),b[0]-a[0]);
  for(let k=0;k<=n;k++){if(k===0&&i>0)continue;const x=c.x0+a[0]+(b[0]-a[0])*k/n,z=c.z0+a[1]+(b[1]-a[1])*k/n;inst('stab',x,.6,z,.13,1.2,.13,HOLZ2,0,0,0,'a');inst('okta',x,1.26,z,.18,.16,.18,0xd8b868)}
  [.42,.88].forEach(y=>inst('box',c.x0+(a[0]+b[0])/2,y,c.z0+(a[1]+b[1])/2,l,.16,.12,0xc4a04c,an,0,0,'a'));c.L(a[0],a[1],b[0],b[1])}}
/* niedrige Lehmmauer */
function lehmmauer(c,P,h){h=h||.8;for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],l=Math.hypot(b[0]-a[0],b[1]-a[1]),an=Math.atan2(-(b[1]-a[1]),b[0]-a[0]),mx=c.x0+(a[0]+b[0])/2,mz=c.z0+(a[1]+b[1])/2;inst('box',mx,h/2,mz,l+.4,h,.55,LEHM2,an,0,0,'a');inst('box',mx,h+.06,mz,l+.45,.14,.7,LEHM3,an,0,0,'a');c.L(a[0],a[1],b[0],b[1],.35)}}
/* Gehege mit Lücke im Süden (Zugang) */
function gehege(c,x,z,rx,rz,o){o=o||{};const a0=o.richtung==null?Math.PI/2:o.richtung,l=Math.asin(Math.min(.9,2.3/(Math.abs(Math.cos(a0))>.7?rz:rx))),n=Math.max(12,Math.round((rx+rz)/1.7)),P=[];
  for(let i=0;i<=n;i++){const a=a0+l+(Math.PI*2-2*l)*i/n,f=1+.07*Math.sin(3*a);P.push([x+Math.cos(a)*rx*f,z+Math.sin(a)*rz*f])}schilfzaun(c,P);[P[0],P[n]].forEach(p=>{inst('stab',c.x0+p[0],.85,c.z0+p[1],.22,1.7,.22,HOLZ3,0,0,0,'a');inst('okta',c.x0+p[0],1.84,c.z0+p[1],.3,.28,.3,TUERKIS);c.K(p[0],p[1],.25)})}
/* Strohhaufen und Garben */
function strohhaufen(g,x,z,s){const ico=gK('kl',()=>new THREE.IcosahedronGeometry(1,0));teilG(ico,STROH,x,.55*s,z,1.25*s,.75*s,1.15*s,g,true);cone(.85*s,1.0*s,STROH2,x,1.45*s,z,g);for(let i=0;i<6;i++){const a=i*1.05;const m=box(.08,.7*s,.08,0xf0d468,x+Math.cos(a)*1.2*s,.3*s,z+Math.sin(a)*1.2*s,g);m.rotation.z=Math.cos(a)*.8;m.rotation.x=-Math.sin(a)*.8}}
function garbe(g,x,z,s,rot){const q=grp(x,0,z,g);q.rotation.y=rot||0;q.scale.setScalar(s||1);cone(.42,.9,STROH2,0,.45,0,q,true);cone(.36,.6,KORN,0,1.12,0,q).rotation.x=Math.PI;cyl(.17,.12,0x9a6a2a,0,.82,0,q)}
/* ==================== Gebäude: Lehmhaus mit Flachdach (Tür vorn, +z) ==================== */
function lehmhaus(c,x,z,w,d,h,rot,k,o){o=o||{};const g=grp(x,0,z,c.g);g.rotation.y=rot||0;const F=o.f||[LEHM,LEHM3,LEHM2,KALK,LEHM][k%5],D=dk(F,.82),T=BUNT[(k*3+1)%8];
  box(w,h,d,F,0,h/2,0,g,true);box(w+.16,.45,d+.16,D,0,.22,0,g);
  [-1,1].forEach(s=>{box(w+.24,.5,.28,F,0,h+.2,s*(d/2-.1),g,true);box(.28,.5,d-.2,F,s*(w/2-.1),h+.2,0,g,true);box(w+.28,.09,.34,D,0,h+.5,s*(d/2-.1),g)});
  box(w-.5,.08,d-.5,0x9a7448,0,h+.05,0,g);
  for(let i=0;i<Math.floor(w/.9);i++)box(.2,.2,.3,HOLZ3,-w/2+.55+i*.9,h-.38,d/2+.1,g);
  const tx=o.tx!=null?o.tx:(k%2?-w*.18:w*.14);box(1.5,2.45,.12,T,tx,1.22,d/2+.02,g);box(1.1,2.15,.14,HOLZ2,tx,1.08,d/2+.05,g);box(.06,2.1,.04,HOLZ3,tx,1.08,d/2+.14,g);sph(.08,GOLD,tx+.3,1.1,d/2+.17,g);box(1.7,.16,.5,STEIN3,tx,.08,d/2+.3,g);
  const fx=tx>0?-w*.27:w*.27;[[fx,Math.min(h-1.15,2.1)]].concat(h>4?[[fx,h-1.1],[tx,h-1.1]]:[]).forEach(p=>{box(1.1,.9,.1,T,p[0],p[1],d/2+.02,g);box(.84,.66,.12,0x3a2a1c,p[0],p[1],d/2+.04,g);[-.2,.2].forEach(q=>box(.07,.66,.06,HELLHOLZ,p[0]+q,p[1],d/2+.12,g));box(1.24,.12,.3,D,p[0],p[1]-.52,d/2+.1,g)});
  [-1,1].forEach(s=>{box(.12,.75,.75,0x3a2a1c,s*(w/2),h*.66,0,g);box(.16,.1,.95,D,s*(w/2+.02),h*.66-.46,0,g)});
  if(o.treppe){const s=o.treppe,n=Math.round(h/.42);for(let i=0;i<n;i++)box(.9,(i+1)*h/n,d/n,D,s*(w/2+.45),(i+1)*h/n/2,d/2-(i+.5)*d/n,g,true)}
  if(o.dach!==0){if(k%3===0){krug(g,-w*.25,-d*.15,.8,TON,h+.1);korb(g,w*.2,-d*.2,.9,0x8a3a2a,h+.1)}else if(k%3===1){[-1,1].forEach(a=>[-1,1].forEach(b=>cyl(.07,1.6,HOLZ2,a*w*.28,h+.8,b*d*.24-.2,g)));box(w*.66,.1,d*.58,[0xe0b84c,LEINEN,0xd8a044][k%3],0,h+1.62,-.2,g,true)}else{box(w*.46,1.5,d*.42,F,-w*.2,h+.75,-d*.22,g,true);box(w*.5,.14,d*.46,D,-w*.2,h+1.55,-d*.22,g);box(.7,.95,.08,0x3a2a1c,-w*.2,h+.5,-d*.01,g)}}
  if(o.markise){const m=box(2.3,.08,1.5,T,tx,2.85,d/2+.75,g,true);m.rotation.x=.22;[-1,1].forEach(s=>{cyl(.07,2.6,HOLZ2,tx+s*1.05,1.3,d/2+1.45,g)})}
  const bw=w+(o.treppe?1.9:0);if(rot&&Math.abs(Math.abs(rot)-Math.PI/2)<.01)c.S(x,z,d+.1,bw);else c.S(x,z,bw,d+.1,rot||0);
  if(o.markise){const cs=Math.cos(rot||0),sn=Math.sin(rot||0);[-1,1].forEach(s=>{const u=tx+s*1.05,v=d/2+1.45;c.K(x+u*cs+v*sn,z-u*sn+v*cs,.12)})}
  if(o.verdeck!==0&&c.V)c.V.push([g,{f:.28}]);return g}
/* ==================== Tiere (schauen nach +x, mit Gesicht und richtiger Beinzahl) ==================== */
/* weniger Ecken für Figuren und Tiere: kleine Kugeln als Zwanzigflächner, Zylinder mit sechs Seiten, feine Ringe als Balken */
function schlank(g){const ico=gK('kl',()=>new THREE.IcosahedronGeometry(1,0)),ku=gK('ku6',()=>new THREE.SphereGeometry(1,6,4)),zy=gK('zy6',()=>new THREE.CylinderGeometry(1,1,1,6));
  g.traverse(m=>{if(!m.isMesh)return;if(m.geometry===gSph){const s=Math.max(m.scale.x,m.scale.y,m.scale.z);if(s<.34)m.geometry=ico;else if(s<.9)m.geometry=ku}else if(m.geometry===gCyl)m.geometry=zy;else if(m.geometry.type==='TorusGeometry'){const p=m.geometry.parameters;if(p.tube<.04){m.geometry=gBox;m.scale.set(p.radius*1.4,p.tube*2.4,p.tube*2)}else m.geometry=gK('rk'+p.radius+'_'+p.tube,()=>new THREE.TorusGeometry(p.radius,p.tube,3,8))}});return g}
/* Vierbeiner: Rumpf, vier Beine, Hals (grast), Kopf mit Augen, Nase und Ohren, Schwanz */
function vierbein(par,o){const g=grp(0,0,0,par),f=o.f,d=o.d||0x2a2018,h=o.h,bl=o.bl,bh=o.bh,bw=o.bw,hr=o.hr,lr=o.lr;
  sph(1,f,0,h,0,g,bl,bh,bw).castShadow=true;if(o.bauch)sph(1,o.bauch,bl*.1,h-bh*.42,0,g,bl*.82,bh*.55,bw*.86);
  const lh=h-bh*.25;[[-.62,1],[-.62,-1],[.6,1],[.6,-1]].forEach(p=>{cyl(lr,lh,o.lf||f,bl*p[0],lh/2,bw*.58*p[1],g,true);cyl(lr*1.2,lr*1.1,d,bl*p[0]+lr*.2,lr*.55,bw*.58*p[1],g)});
  const kopf=grp(bl*.76,h+bh*.2,0,g),kh=grp(0,o.nl,0,kopf);cyl(o.nr,o.nl,o.nf||f,0,o.nl/2,0,kopf,true);
  sph(hr,o.hf||f,hr*.35,0,0,kh,o.hl||1.5,1,.85).castShadow=true;sph(hr*.55,o.sc||f,hr*1.35,-hr*.26,0,kh,1.3,.8,.82);
  [-1,1].forEach(z=>{sph(hr*.13,0x1a1414,hr*2.0,-hr*.18,z*hr*.24,kh);sph(hr*.24,0xffffff,hr*.85,hr*.3,z*hr*.66,kh);sph(hr*.15,0x16110d,hr*.96,hr*.32,z*hr*.82,kh);const e=cone(hr*(o.ob||.34),hr*(o.oh||1.1),o.ef||f,-hr*.25,hr*.85+(o.oh||1.1)*hr*.15,z*hr*.62,kh);e.rotation.x=z*(o.oa!=null?o.oa:.5)});
  const schwanz=grp(-bl*.92,h+bh*.25,0,g);const t=cyl(o.tr||.06,o.tl||.7,f,-.12,-(o.tl||.7)/2,0,schwanz);t.rotation.z=-.25;sph((o.tr||.06)*2.2,o.tc||d,-.12-(o.tl||.7)*.13,-(o.tl||.7),0,schwanz,1,1.5,1);
  if(o.x)o.x(g,kh,schwanz,kopf);schlank(g);kopf.rotation.z=-o.na;kh.rotation.z=o.na-(o.ht||.2);return{g,kopf,schwanz,kh}}
/* Rind: massiger Rumpf, kurze dicke Beine, breiter Kopf, einfache seitliche Hörner */
function rind(par,k,s){const F=[0xb8784a,0xf0e6d4,0x8a5434,0xd8b07c,0x4a382e][k%5],P=F===0xf0e6d4?0x8a5434:0xf2e8d6;const t=vierbein(par,{f:F,d:0x3a2a22,h:1.12,bl:1.38,bh:.76,bw:.68,lr:.21,bauch:dk(F,1.1),na:.95,nl:.5,nr:.36,hr:.42,hl:1.25,ht:.2,oh:.75,oa:1.45,ob:.3,sc:0xe8bca8,tr:.06,tl:1.15,
  x:(g,kh)=>{box(1.7,.7,1.2,F,-.05,1.25,0,g,true);[[.45,.3,1],[-.55,.15,-1]].forEach(p=>sph(.34,P,p[0],1.15+p[1],p[2]*.62,g,1,.85,.22));box(.5,.2,.62,F,.05,.36,0,kh);
    [-1,1].forEach(z=>{rohr(kh,[.02,.3,z*.3],[.04,.42,z*.74],.085,0xf4ead0);rohr(kh,[.04,.42,z*.74],[.08,.68,z*.82],.055,0xf4ead0)});sph(.24,0xe8b0a0,-.45,.5,0,g,1.2,.7,1)}});t.g.scale.setScalar(s||1);return t}
function ziege(par,k,s){const F=[0xf0e8d8,0x6a4a32,0xc89c68,0x3c3430][k%4];const t=vierbein(par,{f:F,d:0x3a2e24,h:.82,bl:.62,bh:.34,bw:.3,lr:.065,na:.45,nl:.42,nr:.12,hr:.2,hl:1.45,ht:.3,oh:1.5,oa:1.5,ef:dk(F,.8),sc:dk(F,1.15),tr:.05,tl:.28,
  x:(g,kh)=>{[-1,1].forEach(z=>{rohr(kh,[.02,.14,z*.09],[-.12,.4,z*.17],.045,0xb8a078);rohr(kh,[-.12,.4,z*.17],[-.3,.45,z*.22],.03,0xb8a078)});cone(.08,.26,dk(F,.8),.28,-.25,0,kh).rotation.x=Math.PI}});t.g.scale.setScalar(s||1);return t}
function esel(par,k,s,last){const F=[0x8d8890,0xa8927a,0x6e6460][k%3];const t=vierbein(par,{f:F,d:0x2a2a2e,h:1.1,bl:.98,bh:.46,bw:.38,lr:.09,bauch:0xe8e4da,na:.62,nl:.7,nr:.19,hr:.26,hl:1.7,ht:.25,oh:2.6,oa:.35,ob:.28,sc:0xece6da,tr:.06,tl:.8,
  x:(g,kh,tl,nk)=>{box(.12,.7,.14,0x3a322e,-.17,.36,0,nk);if(last){box(1.0,.1,.95,ROTW,-.1,1.56,0,g,true);box(1.02,.12,.2,GELBW,-.1,1.565,0,g);[-1,1].forEach(z=>{if(last===2){garbe(g,-.1,z*.62,.8);g.children[g.children.length-1].position.y=.7}else{korb(g,-.1,z*.62,1,[0x8a3a2a,0x4c9830,0xd8901c][(k+(z>0?1:0))%3],.92)}})}}});t.g.scale.setScalar(s||1);return t}
function schaf(par,k,s){const F=k%3===2?0x8a6a4c:0xf2ead8;const t=vierbein(par,{f:F,d:0x2a2a2a,lf:0x4a3a2c,h:.82,bl:.7,bh:.44,bw:.4,lr:.065,na:.5,nl:.34,nr:.13,hr:.19,hl:1.45,ht:.35,hf:0x6a4c38,sc:0x8a6a50,oh:1.4,oa:1.6,ef:0x6a4c38,tr:.1,tl:.35,tc:F,
  x:(g)=>{for(let i=0;i<6;i++)sph(.27,F,Math.cos(i*2.1)*.42,.86+Math.sin(i*1.3)*.16+.08,Math.sin(i*2.1)*.24,g)}});t.g.scale.setScalar(s||1);return t}
/* Wasservögel: art 'gans' (Nilgans), 'ente', 'ibis'; zwei Beine */
function vogel(par,art,s){const g=grp(0,0,0,par),ib=art==='ibis',en=art==='ente';const F=ib?0xf8f4ec:en?0x8a6a46:0xc4a078,K=ib?0x24201e:en?0x2f7a4c:0xd8c4a0;
  sph(.4,F,0,ib?.85:.45,0,g,1.35,.82,.82).castShadow=true;const sw=cone(.2,.55,ib?0x24201e:dk(F,.65),-.6,ib?.92:.52,0,g);sw.rotation.z=1.35;[-1,1].forEach(z=>sph(.3,ib?0xe8e4dc:dk(F,.8),-.08,ib?.9:.5,z*.24,g,1.3,.72,.3));
  const kopf=grp(.38,ib?1.02:.6,0,g);const hl=ib?.62:en?.2:.38;rohr(kopf,[0,0,0],[.16,hl,0],ib?.07:.1,ib?K:F);sph(.17,K,.2,hl+.08,0,kopf,1.15,1,.9);
  if(ib){rohr(kopf,[.34,hl+.08,0],[.62,hl-.04,0],.04,0x2a241e);rohr(kopf,[.62,hl-.04,0],[.74,hl-.26,0],.03,0x2a241e)}else box(.24,.08,.15,0xe87a22,.43,hl+.04,0,kopf);
  [-1,1].forEach(z=>{sph(.055,0xffffff,.28,hl+.13,z*.12,kopf);sph(.035,0x111111,.3,hl+.13,z*.15,kopf);if(art==='gans')sph(.075,0x7a3c22,.25,hl+.12,z*.1,kopf,1,1,.5);
    cyl(.035,ib?.62:.26,ib?0x2a241e:0xe87a22,0,ib?.31:.13,z*.16,g);box(.2,.04,.13,ib?0x2a241e:0xe87a22,.07,.03,z*.16,g)});
  schlank(g);g.scale.setScalar(s||1);return{g,kopf}}
/* Katze, sitzend: Maskottchen Miu (mit Halsband) und Hofkatzen. Vier Pfoten, Ohren, Schnurrhaare */
function katze(par,x,y,z,dreh,s,o){o=o||{};const g=grp(x,y,z,par);g.rotation.y=dreh||0;g.scale.setScalar(s||1);const F=o.f||0xe0a050,H=o.h||0xf8e4bc,D=dk(F,.68);
  sph(.5,F,-.08,.55,0,g,.95,1.1,.9).castShadow=true;sph(.34,H,.2,.56,0,g,.7,1.15,.8);[-1,1].forEach(q=>{sph(.3,F,-.18,.28,q*.34,g,1.25,.9,.62);sph(.14,H,.24,.09,q*.4,g,1.4,.65,.9);cyl(.11,.62,F,.34,.34,q*.17,g,true);sph(.14,H,.42,.08,q*.17,g,1.35,.65,.95)});
  [-.28,-.08,.12].forEach((u,i)=>sph(.1,D,-.3+u*.2,.8+i*.14,0,g,.9,.35,2.7-i*.4));
  const kopf=grp(.22,1.28,0,g);sph(.4,F,0,0,0,kopf,.95,.92,1.08).castShadow=true;sph(.17,H,.3,-.13,.09,kopf,.8,.75,1);sph(.17,H,.3,-.13,-.09,kopf,.8,.75,1);sph(.055,0xd86a6a,.45,-.07,0,kopf,.8,.7,1.2);
  [-1,1].forEach(q=>{const e=cone(.17,.34,F,-.02,.38,q*.26,kopf);e.rotation.x=q*.3;const e2=cone(.09,.22,0xf0a8a0,.06,.36,q*.26,kopf);e2.rotation.x=q*.3;sph(.115,0xf6f0c0,.32,.07,q*.16,kopf,.6,1,1);sph(.075,0x2f8a4a,.375,.07,q*.16,kopf,.6,1.1,.9);sph(.04,0x111111,.41,.07,q*.16,kopf,.6,1.6,.7);sph(.018,0xffffff,.425,.11,q*.14,kopf);
    for(let i=0;i<3;i++){const w=box(.012,.012,.34,0xfff8e8,.36,-.1-i*.055+.05,q*.34,kopf);w.rotation.x=q*(i-1)*.22}});
  const schwanz=grp(-.45,.22,0,g);loft(schwanz,[[0,0,0,.12],[-.3,-.04,.25,.11],[-.1,-.05,.55,.1],[.3,-.05,.6,.08],[.52,.02,.5,.05]],F,F,{seg:6,teil:3});sph(.075,H,.54,.03,.49,schwanz);
  if(o.band){const r=ring(.27,.06,TUERKIS,.15,.98,0,g,0,14);r.rotation.x=Math.PI/2;sph(.09,GOLD,.46,.92,0,g,.7,1.15,.8)}
  return{g,kopf,schwanz}}
/* Fern-Fassung: ab einer Entfernung wird die ganze Figur als ein einziges ruhendes Teil gezeigt (spart Zeichenaufrufe) */
function fern(w){const hi=new THREE.Group();w.children.slice().forEach(q=>hi.add(q));w.add(hi);w.updateMatrixWorld(true);const inv=new THREE.Matrix4().copy(w.matrixWorld).invert(),L=[];let fremd=0,n=0;
  hi.traverse(m=>{if(!m.isMesh)return;if(m.material!==VMAT2){fremd=1;return}const q=m.geometry.clone();q.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv,m.matrixWorld));L.push(q);n++});if(fremd||n<2)return()=>{};
  const lo=new THREE.Mesh(blockGeo(L,true),VMAT2);lo.visible=false;w.add(lo);return f=>{if(lo.visible!==f){lo.visible=f;hi.visible=!f}}}
const _fp=new THREE.Vector3();
/* die Spielfigur gibt es erst nach dem Weltbau: beim ersten Bild merken */
let FIGUR=null;
function istFern(o,d){if(!FIGUR)return false;o.getWorldPosition(_fp);return Math.hypot(_fp.x-FIGUR.position.x,_fp.z-FIGUR.position.z)>d}
/* Standtier: fest, verschmolzen; Kopf (Hals) bewegt sich, beim Grasen senkt er sich */
function standTier(c,t,x,z,dreh,grasen,r){t.g.traverse(m=>{if(m.isMesh)m.castShadow=true});t.g.position.set(x,0,z);t.g.rotation.y=dreh;c.g.add(t.g);beseelt(t,{grasen:grasen,v:.4+nr()*.25,nick:.08,dreh:.25});const a=t.g.userData.anim;if(a){const lod=fern(t.g);t.g.userData.anim=u=>{const f=istFern(t.g,62);lod(f);if(!f)a(u)}}const q=r||.7;tierK(c,x,z,dreh,-q*.7,q*.8,q*.75,3)}
/* Tier für eine wandernde Gruppe: ein Teil, ohne Schatten (nicht fest, wie Besucher) */
function wanderTier(art,i,k){const w=grp(0,0,0);let t;if(art==='ziege')t=ziege(w,k+i,i>1?.65:1);else if(art==='rind')t=rind(w,k+i,i>1?.65:.95);else if(art==='esel')t=esel(w,k+i,.95,i%2?0:1+(k%2));else if(art==='schaf')t=schaf(w,k+i,i>1?.65:1);else if(art==='gazelle')t=gazelle(w,k+i,i>1?.7:1);else if(art==='katze')t=katze(w,0,0,0,0,.6,{f:[0xd89048,0x8a8480,0x3c3430][(k+i)%3]});else t=vogel(w,art,i>1?.75:1);
  ohneSchatten(w);const klein=gK('kl',()=>new THREE.IcosahedronGeometry(1,0));w.traverse(m=>{if(m.isMesh&&m.geometry===gSph&&Math.max(m.scale.x,m.scale.y,m.scale.z)<.5)m.geometry=klein});vmVerschm(w);return w}
/* Gruppe läuft langsam im Kreis um (x,z) */
const HERDEN=[];
function herde(x,z,art,n,rx,rz,v,k){const H={x,z,art,tiere:[]};HERDEN.push(H);EXTRAZONEN.push({name:'Herde',x,z,r:Math.max(rx,rz)*.8,R:0});
  for(let i=0;i<n;i++){const g=wanderTier(art,i,k),ph=i*6.283/n,ex=i%2?.78:1.05;H.tiere.push(g);const lauf=t=>{const a=t*v+ph;g.position.set(x+Math.cos(a)*rx*ex,Math.abs(Math.sin(t*3+i))*.05,z+Math.sin(a)*rz*ex);g.rotation.set(Math.sin(t*3+i)*.03,Math.atan2(-Math.cos(a)*rz*Math.sign(v),-Math.sin(a)*rx*Math.sign(v)),0,'YXZ')};lauf(0);lebenWeit(g,lauf,0,100)}}
/* ==================== Menschen im alten Ägypten ==================== */

/* Figur in Leinenkleidung. k wählt Farben; o.frau: langes Kleid, o.tuch: Kopftuch */
function mensch(par,k,o){o=o||{};const frau=o.frau!=null?o.frau:k%2===1,haut=HAUT[k%6],kl=[LEINEN,LEINEN,0xf0dcb0,LEINEN,0x7ac0bc,LEINEN,0xe8a860,LEINEN][k%8],band=BUNT[(k*3+2)%8];
  if(o.heute){const m=kindModell({jacke:[0xc8a060,0x8a9a50,0x5a8ac0][k%3],hose:0x6a5434,haut:HAUT[k%6],haar:0x6b4626,stil:frau?'pferd':'kurz',rucksack:null},par||scene);const q=grp(0,.34,-.1,m.kopf);q.rotation.x=-.2;cyl(.62,.06,0xe8d09c,0,0,0,q);mesh(gHalb,0xe8d09c,0,0,0,.47,.42,.47,q);m.g.scale.setScalar(o.s||1.12);schlank(m.g);return m}
  const tuch=o.tuch!=null?o.tuch:k%3===0;
  const m=kindModell({jacke:frau?kl:haut,hose:haut,haut:haut,haar:HAARSCHWARZ,stil:frau&&!tuch?['pferd','dutt','zoepfe'][k%3]:'kurz',rucksack:null},par||scene);
  if(frau){cyl(.43,.78,kl,0,.62,0,m.g,true).scale.z=.3;box(.76,.09,.3,band,0,1.05,0,m.g)}else{cyl(.41,.52,kl,0,.78,0,m.g,true).scale.z=.31;box(.78,.12,.3,band,0,1.06,0,m.g);box(.2,.45,.06,band,0,.8,.14,m.g);if(k%4===2)box(.74,.5,.28,kl,0,1.45,0,m.g)}
  const kr=liegend(ring(.3,.085,[TUERKIS,GOLD,BLAUW][k%3],0,1.72,.0,m.g,0,12));kr.scale.y=.55;
  if(tuch){const f=[LEINEN,BLAUW,GELBW,ROTW][k%4];const t=mesh(gHalb,f,0,.12,-.06,.57,.56,.58,m.kopf);t.rotation.x=-.18;[-1,1].forEach(s=>box(.12,.62,.3,f,s*.52,-.18,-.12,m.kopf));box(.7,.55,.1,f,0,-.14,-.52,m.kopf)}
  m.g.scale.setScalar(o.s||1.12);schlank(m.g);return m}
function steh(x,z,rot,k,par,y,o){const m=mensch(par,k,o);m.g.userData.figur=1;m.g.position.set(x,y||0,z);m.g.rotation.y=rot||0;return m}
/* tätige Figur: 'winkt' | 'knetet' | 'sitzt' | 'jubelt' | 'worfelt' | 'zieht' | 'traegt' | 'giesst' */
function tun(x,z,rot,k,was,par,y,o){const w=grp(x,y||0,z,par);w.userData.figur=1;const m=mensch(w,k,o);w.rotation.y=rot||0;const arme=[m.al,m.ar];
  if(was==='knetet'||was==='sitzt'){m.g.position.y=-.55;m.bl.rotation.x=m.br.rotation.x=-1.45}
  if(was==='worfelt'){const s=grp(.47,-.8,.2,m.ar);box(.5,.08,.5,HELLHOLZ,0,0,.1,s);for(let i=0;i<6;i++)sph(.07,KORN,Math.cos(i)*.15,.09,.1+Math.sin(i*2)*.15,s)}
  if(was==='traegt'){krug(m.kopf,0,0,.62,[TON,TON3,TON2][k%3],.52);m.al.rotation.z=-2.6}
  if(was==='giesst'){[-1,1].forEach(s=>krug(m.g,s*.78,0,.55,TON3,.35));box(1.9,.07,.1,HOLZ,0,1.78,-.12,m.g)}
  /* nur das, was sich bewegt, bleibt ein eigenes Teil (spart Zeichenaufrufe) */
  ohneSchatten(w);const paar=was==='worfelt'||was==='zieht'||was==='knetet';let beide=null;
  if(paar){beide=grp(0,1.62,0,m.g);arme.forEach(a=>{beide.add(a);a.position.y=0});}
  const lose=paar?[beide]:was==='jubelt'?arme:was==='winkt'?[m.ar]:was==='sitzt'?[m.kopf,m.ar]:was==='giesst'?[m.kopf]:[];
  lose.forEach(q=>vm(q));if(was==='sitzt'){m.al.rotation.x=-.7}if(was==='giesst'){m.al.rotation.z=-1.25;m.ar.rotation.z=1.25}if(was==='traegt')m.al.rotation.z=-2.6;
  vm(m.g,...lose);m.g.userData.frei=0;vmVerschm(w);
  const ph=nr()*6;
  const fn=t=>{if(was==='knetet'){beide.rotation.x=-1.1+Math.sin(t*4)*.25}
    else if(was==='sitzt'){m.kopf.rotation.y=Math.sin(t*.7)*.5;m.ar.rotation.x=-.8+Math.sin(t*2)*.2}
    else if(was==='jubelt'){m.ar.rotation.z=2.5+Math.sin(t*5)*.3;m.al.rotation.z=-2.5-Math.sin(t*5)*.3;w.position.y=(y||0)+Math.abs(Math.sin(t*3.2))*.3}
    else if(was==='worfelt'){beide.rotation.x=-1.25-Math.sin(t*2.4)*.75}
    else if(was==='zieht'){beide.rotation.x=-1.75+Math.sin(t*1.5)*.75}
    else if(was==='giesst'){w.rotation.y=(rot||0)+Math.sin(t*.5)*.6;m.kopf.rotation.y=Math.sin(t*.9)*.4}
    else if(was==='traegt'){w.rotation.y=(rot||0)+Math.sin(t*.35+ph)*.5}
    else if(was!=='traegt'){m.ar.rotation.z=2.4+Math.sin(t*4.5)*.4}};
  fn(0);const lod=fern(w);leben(w,t=>{const f=istFern(w,64);lod(f);if(!f)fn(t)},ph);return w}
function SPIELERMODELL(m){const q=grp(0,.34,-.1,m.kopf);q.rotation.x=-.22;cyl(.62,.06,0xe4c47c,0,0,0,q);mesh(gHalb,0xe4c47c,0,0,0,.47,.42,.47,q);cyl(.48,.1,TUERKIS,0,.07,0,q);box(.5,.55,.22,0xc89c58,0,1.35,-.34,m.g,true)}
/* ==================== Stichwege und Orte ==================== */
function kreuztWasser(a,b){return GEW.some(q=>q.s.some((p,i)=>i&&schnitt(a,b,q.s[i-1],p)))}
/* Stichweg: E ist der Endpunkt relativ zur Ortsmitte; die Richtung dorthin bestimmt, von welcher Seite man den Ort betritt */
function stichweg(b,E){const x0=b.x,z0=b.z,F=[x0+E[0],z0+E[1]],ux=Math.abs(E[0])>Math.abs(E[1])?Math.sign(E[0]):0,uz=ux?0:Math.sign(E[1])||1,alle=netz().concat([hauptPunkte()]),R=b.R;let best=null,bd=1e9;
  alle.forEach(w=>w.forEach(a=>{const d=Math.hypot(a[0]-F[0],a[1]-F[1]),vor=(a[0]-x0)*ux+(a[1]-z0)*uz-R*.55;const wert=d+(vor<0?-vor*2.2+8:0);if(wert>=bd)return;
    if(kreuztWasser(a,F)||aufSteg(a[0],a[1],1))return;if(EXTRAZONEN.some(e=>e!==b&&e.R&&[.2,.4,.6,.8].some(t=>Math.hypot(a[0]+(F[0]-a[0])*t-e.x,a[1]+(F[1]-a[1])*t-e.z)<e.R*.85)))return;bd=wert;best=a}));
  if(!best){if(window.console)console.warn('kein Stichweg: '+b.name);return}
  const q=((Math.abs(x0*7+z0*3)|0)%2?1:-1)*Math.min(3,bd*.12),px=-uz,pz=ux,vor=(best[0]-F[0])*ux+(best[1]-F[1])*uz;
  if(vor>5)weg([best,[(best[0]+F[0])/2+px*q,(best[1]+F[1])/2+pz*q],[F[0]+ux*3+px*q*.2,F[1]+uz*3+pz*q*.2],F],3.2,null,.008);
  else if(bd<9)weg([best,F],3.2,null,.008);
  else{const s=(best[0]-x0)*px+(best[1]-z0)*pz<0?-1:1;weg([best,[(best[0]+F[0]+ux*5)/2+px*s*2,(best[1]+F[1]+uz*5)/2+pz*s*2],[F[0]+ux*4+px*s*1.5,F[1]+uz*4+pz*s*1.5],F],3.2,null,.008)}}
const GEBAUT={},ORTBAU=[];
function O(name,fn,o){o=o||{};const b=ZN(name);if(!b)throw new Error('Ort fehlt: '+name);GEBAUT[name]=1;
  const x0=b.x,z0=b.z,E=o.zu||[0,4];const g=grp(x0,0,z0);stichweg(b,E);
  if(o.platz!==0)scheibeW(o.platz||b.R-1.5,.04,o.farbe||0xd4b880,x0,.022,z0,scene);
  const c={g,b,x0,z0,V:[],K:(x,z,r)=>kreis(x0+x,z0+z,r),S:(x,z,w,t,rot)=>sperrKasten(x0+x,z0+z,w,t,rot||0),L:(a,b2,c2,d2,r)=>sperrLinie(x0+a,z0+b2,x0+c2,z0+d2,r||.2)};
  fn(c,g);c.V.forEach(q=>verdeck(q[0],q[1]))}
/* ==================== Orte: Felder und Dorf ==================== */
/* Marktstand mit gestreiftem Dach, Tisch und Waren; schaut nach +z */
function stand(c,x,z,rot,art,k){const g=sonnendach(c,x,z,3.6,2.2,3.0,[ROTW,BLAUW,TUERKIS,ORANGEW,0x3c9a52,0x8a5cc8][k%6],LEINEN,rot),cs=Math.cos(rot),sn=Math.sin(rot);
  tisch(g,0,.35,3,1.1,.85);c.S(x+.35*sn,z+.35*cs,3.1,1.2,rot);
  if(art==='obst'){[[-.95,0x8a2a4a],[0,0xd8781c],[.95,0x7ab830]].forEach(p=>korb(g,p[0],.35,.85,p[1],.9))}
  else if(art==='krug'){for(let i=0;i<4;i++)krug(g,-1.15+i*.77,.35,.62,[TON,TON3,TON2,0x3a8a9a][i],.91);krug(g,1.9,.8,1.1,TON)}
  else if(art==='tuch'){[ROTW,LEINEN,BLAUW,GELBW].forEach((f,i)=>{cyl(.17,.95,f,-1.05+i*.7,1.08,.35,g,true).rotation.x=Math.PI/2});box(2.8,1.5,.06,LEINEN,0,1.85,-.95,g);[ROTW,TUERKIS,GELBW].forEach((f,i)=>box(2.8,.12,.04,f,0,1.4+i*.45,-.9,g))}
  else if(art==='brot'){for(let i=0;i<9;i++)brot(g,-1.2+(i%5)*.6,.91,.15+Math.floor(i/5)*.45,i);korb(g,1.9,.7,1,0xe0a44c)}
  else if(art==='gemuese'){[[-.95,0x4c9830],[0,0xb86a8a],[.95,0xe8d8a0]].forEach(p=>korb(g,p[0],.35,.85,p[1],.9));for(let i=0;i<5;i++)sph(.26,i%2?0x3c8a2c:0xd8c438,-2+((i*3)%4)*.15,.26+(i>2?.42:0),.5+(i%3)*.42,g,1.2,1,1)}
  else{[-.9,0,.9].forEach((u,i)=>{cyl(.36,.3,0xc09450,u,1.05,.35,g);cone(.34,.34,[0xd83a24,0xf0b020,0x7a8a2c][i],u,1.36,.35,g)});box(.08,.9,.08,HOLZ2,1.4,1.35,.35,g)}
  tun(x-.75*sn,z-.75*cs,rot,k+1,'winkt',c.g)}
function ortMarkt(){O('Marktplatz',(c,g)=>{
  scheibeW(11.6,.05,0xe4d0a4,c.x0,.026,c.z0,scene);liegend(ring(11.2,.17,0xb8905c,0,.07,0,g,0,40));
  stand(c,-7.2,-4.6,.75,'obst',0);stand(c,-1.4,-8.4,.12,'krug',1);stand(c,5.6,-6.6,-.6,'tuch',2);stand(c,9,1,-1.45,'brot',3);stand(c,-9.2,2.4,1.45,'gemuese',4);stand(c,-5.6,8.4,2.4,'gewuerz',5);
  /* Brunnenbecken mit Krügen und Palme in der Mitte */
  cyl(1.7,.75,STEIN3,-.6,.38,-1,g,true);cyl(1.38,.1,0x48a8d0,-.6,.78,-1,g);liegend(ring(1.62,.15,STEIN,-.6,.76,-1,g,0,18));dattel(c.x0-.6,c.z0-1,5.4,false);c.K(-.6,-1,1.85);
  [[1.5,-.2],[1.8,-1.4],[-2.8,-.4]].forEach((p,i)=>krug(g,p[0],p[1],.8,[TON,TON3,TON2][i]));c.K(1.65,-.8,.9);c.K(-2.8,-.4,.4);
  /* große Waage */
  const w=grp(5.2,0,3.6,g);cyl(.1,2.4,HOLZ2,0,1.2,0,w,true);cyl(.5,.2,STEIN2,0,.1,0,w);const balken=grp(0,2.35,0,w);box(2.4,.12,.12,HOLZ3,0,0,0,balken);[-1,1].forEach(s=>{[-.28,.28].forEach(q=>rohr(balken,[s*1.1,0,0],[s*1.1+q,-.9,0],.015,HOLZ3));cyl(.42,.08,GOLD,s*1.1,-.95,0,balken);for(let i=0;i<3;i++)sph(.14,s<0?KORN:STEIN2,s*1.1+(i-1)*.18,-.82,(i%2)*.1,balken)});ohneSchatten(balken);vm(balken);leben(balken,t=>{balken.rotation.z=Math.sin(t*1.1)*.13});c.K(5.2,3.6,.7);
  tun(3.4,4.1,1.7,6,'sitzt',g);c.K(3.4,4.1,.55);
  standTier(c,esel(g,1,1,1),7.4,7.2,2.6,0,1);tun(5.8,8.6,2.9,2,'traegt',g);c.K(5.8,8.6,.5);
  [[-10.6,-2],[10.2,-4.6],[2.8,-10.4]].forEach((p,i)=>{krug(g,p[0],p[1],1.2,TON);krug(g,p[0]+.8,p[1]+.5,.9,TON3);sack(g,p[0]-.5,p[1]+.8,.8);c.K(p[0],p[1]+.4,1.15)});
  [[-10,-8],[10.4,6.6],[-11,8],[9.2,-9]].forEach((p,i)=>wimpel(c.x0+p[0],c.z0+p[1],4.6,BUNT[i*2%8],BUNT[(i*2+3)%8]));
  [[-1.8,12.2],[3.4,-3.6]].forEach(()=>{});katze(g,-4.4,0,-3,-.6,.55,{f:0x9a9490});c.K(-4.4,-3,.4)},{zu:[0,8],platz:0})}
/* Kuppelofen mit Feuerloch */
function ofen(c,x,z,s){const g=grp(x,0,z,c.g);cyl(1.15*s,.7*s,LEHM2,0,.35*s,0,g,true);halbkugel(1.05*s,1.5*s,LEHM,0,.7*s,0,g);cyl(.3*s,.4*s,LEHM4,0,2.3*s,0,g);box(.85*s,.75*s,.2,0x2a1a10,0,.55*s,1.1*s,g);liegend(ring(.5*s,.1*s,LEHM3,0,.62*s,1.17*s,g,Math.PI,12)).rotation.x=0;
  const f=grp(0,.34*s,1.17*s,g);[[0xff6a14,.2,.42,-.14],[0xffc22a,.15,.52,.06],[0xff8a20,.17,.34,.22]].forEach(q=>{const m=new THREE.Mesh(lgeo('sph',q[0]),LM);m.position.set(q[3]*s,q[2]*.35,0);m.scale.set(q[1]*s,q[2]*s*.6,.1);f.add(m)});vm(f);const ph=nr()*6;leben(f,t=>{f.scale.y=1+Math.sin(t*9+ph)*.18+Math.sin(t*15)*.08},0);c.K(x,z,1.25*s);DAMPF.push([c.x0+x,2.7*s,c.z0+z,1.2])}
const DAMPF=[]; /* Quellen für Rauch: [x,y,z,Größe] in Weltkoordinaten */
function ortBaeckerei(){O('Bäckerei',(c,g)=>{
  lehmhaus(c,-4.6,-6.4,6,4.6,3.6,0,3,{tx:1.2,markise:1});
  ofen(c,2.4,-6.4,1.15);ofen(c,6.2,-3.4,.95);
  /* Brotregal und Backtisch */
  const r=grp(7.4,0,2,g);r.rotation.y=-1.2;[-1.2,1.2].forEach(u=>box(.12,2,.6,HOLZ2,u,1,0,r,true));[.65,1.3,1.95].forEach((y,j)=>{box(2.6,.09,.75,HELLHOLZ,0,y,0,r);for(let i=0;i<4;i++)brot(r,-.9+i*.6,y+.05,0,i+j)});c.S(7.4,2,2.7,.8,-1.2);
  tisch(g,-.6,-2.4,2.8,1.3,.8);for(let i=0;i<6;i++)brot(g,-1.5+(i%3)*.8,.88,-2.7+Math.floor(i/3)*.6,i);c.S(-.6,-2.4,2.9,1.4);tun(-.6,-3.8,0,1,'knetet',g);c.K(-.6,-3.8,.5);
  /* Mahlstein: Körner werden zu Mehl gerieben */
  const m=grp(-6.2,0,-.4,g);box(1.1,.4,1.7,STEIN2,0,.2,0,m,true).rotation.x=.12;sph(.34,KALK,0,.4,.7,m,1.2,.5,1);const st=grp(0,.5,0,m);sph(.3,STEIN,0,0,0,st,1.6,.6,.8);vm(st);leben(st,t=>{st.position.z=-.1+Math.sin(t*4)*.42});c.S(-6.2,-.4,1.2,1.8);tun(-6.2,-1.9,0,3,'knetet',g);c.K(-6.2,-1.9,.5);
  [[-8.4,2.6],[-7.4,3.4],[-8.8,4]].forEach(p=>sack(g,p[0],p[1],1.15));c.K(-8.2,3.3,1.3);korb(g,-4.6,2.8,1.2,KORN);c.K(-4.6,2.8,.65);
  /* Brennholz */
  for(let i=0;i<3;i++)for(let j=0;j<4-i;j++){cyl(.2,1.6,j%2?HOLZ:HOLZ2,9.2,.2+i*.36,-7+j*.42+i*.21,g,true).rotation.z=Math.PI/2}c.S(9.2,-6.4,1.7,1.9);
  [[1.6,-1.4],[2.4,-2],[8.4,-5.2]].forEach((p,i)=>krug(g,p[0],p[1],1,i%2?TON3:TON));c.K(2,-1.7,.85);c.K(8.4,-5.2,.45);
  tun(4.2,-1.2,-2.4,5,'traegt',g);c.K(4.2,-1.2,.5);katze(g,5.2,0,5.4,-1.8,.6);c.K(5.2,5.4,.4);
  dattel(c.x0-10,c.z0-4,6.6);sykomore(c.x0+10.6,c.z0+6.4,5)},{zu:[0,5],platz:11.2,farbe:0xd8bc8c})}
function ortDorf(){O('Lehmhaus-Dorf',(c,g)=>{
  lehmhaus(c,-8.6,-8,5.4,4.4,3.6,.35,0,{treppe:-1});lehmhaus(c,-1.4,-10.4,5,4.2,4.8,0,1,{});lehmhaus(c,6,-9,4.8,4,3.4,-.3,3,{markise:1});
  lehmhaus(c,10.4,-1.6,4.8,4,3.8,-1.25,2,{});lehmhaus(c,-11,.6,4.6,4,3.2,1.3,4,{markise:1});lehmhaus(c,9.4,7.8,4.2,3.6,3,-2.15,6,{});lehmhaus(c,-10,8.6,4.4,3.6,3.4,2.2,8,{});
  /* Dorfbrunnen */
  cyl(1.15,.9,LEHM4,0,.45,-1.2,g,true);cyl(.88,.08,0x2f86a8,0,.93,-1.2,g);liegend(ring(1.1,.15,STEIN3,0,.9,-1.2,g,0,16));[-1,1].forEach(s=>cyl(.1,2.1,HOLZ2,s*1.05,1.45,-1.2,g,true));rohr(g,[-1.15,2.45,-1.2],[1.15,2.45,-1.2],.08,HOLZ3);rohr(g,[.2,2.4,-1.2],[.2,1.5,-1.2],.02,0xc8a878);krug(g,.2,-1.2,.55,TON,.95);c.K(0,-1.2,1.3);
  /* Wäscheleine */
  const l=grp(-4.6,0,-4.8,g);[-2,2].forEach(u=>cyl(.08,2.3,HOLZ2,u,1.15,0,l,true));rohr(l,[-2,2.2,0],[2,2.2,0],.02,HOLZ3);const tuecher=grp(0,2.16,0,l);[[-1.3,LEINEN,1],[-.3,0x7ac0bc,.8],[.65,LEINEN,1.15],[1.45,0xe8a860,.7]].forEach(p=>box(.72,p[2],.05,p[1],p[0],-p[2]/2,0,tuecher));ohneSchatten(tuecher);vm(tuecher);leben(tuecher,t=>{tuecher.rotation.x=Math.sin(t*1.7)*.22});c.K(-6.6,-4.8,.15);c.K(-2.6,-4.8,.15);
  tun(-2.4,-3.2,.3,3,'traegt',g);c.K(-2.4,-3.2,.5);tun(3.4,-3.6,-.6,4,'sitzt',g);c.K(3.4,-3.6,.55);matte(g,3.9,-2.4,2,1.4,0xd8b058,.3);korb(g,4.6,-2.2,.8,0x8a3a2a);c.K(4.6,-2.2,.45);
  /* spielende Kinder mit Ball */
  tun(-4.6,3.2,1.6,0,'jubelt',g,0,{s:.8});tun(-1.2,3.4,-1.6,5,'winkt',g,0,{s:.82});const ball=grp(-2.9,.9,3.3,g);sph(.28,ROTW,0,0,0,ball);sph(.285,GELBW,0,0,0,ball,1.02,.3,1.02);vm(ball);leben(ball,t=>{const u=Math.sin(t*1.6);ball.position.set(-2.9+u*1.3,.6+Math.abs(Math.cos(t*1.6))*1.6,3.3)});
  [[5.4,3.2],[6.2,2.4],[-7.6,3.8]].forEach((p,i)=>{krug(g,p[0],p[1],1.05,[TON,TON3,TON2][i]);c.K(p[0],p[1],.45)});bank(g,6.6,.2,-1.4);c.S(6.6,.2,.9,2.4,.17);
  standTier(c,ziege(g,0,1),4.6,6.8,2.7,.9,.55);standTier(c,ziege(g,2,.75),6.4,5.4,-2.4,0,.45);
  sykomore(c.x0-5.4,c.z0-1.4,5.2);dattel(c.x0+2.8,c.z0-6,6.4);dattel(c.x0+13.4,c.z0+3.2,5.8);dattel(c.x0-13.2,c.z0-5,7)},{zu:[0,8],platz:13.5,farbe:0xd8bc88})}
function ortGaerten(){O('Gemüsegärten',(c,g)=>{
  /* Beete im Schachbrett, ringsum Lehmmäuerchen mit Lücke im Süden */
  const S=['zwiebel','lauch','melone','salat','bohnen','zwiebel','salat','melone'];let k=0;[[-6.6,-5.6],[-2.2,-6],[2.4,-5.8],[6.8,-5.2],[-6.8,-.8],[6.8,-.6],[-6.2,4],[6,4.2]].forEach(p=>acker(c.x0+p[0],c.z0+p[1],3.4,3.2,0,S[k++]));
  lehmmauer(c,[[-2.6,9.2],[-7.8,8],[-10,3],[-10,-6.4],[-6,-9.6],[5.6,-9.4],[10,-6],[10.2,3.4],[7.8,8],[2.6,9.2]],.75);
  /* Weinlaube mit Trauben */
  [-1.8,1.8].forEach(u=>[-1.4,1].forEach(v=>{cyl(.11,2.5,HOLZ2,u,1.25,v-.4,g,true);c.K(u,v-.4,.16)}));[-1.4,-.2,1].forEach(v=>rohr(g,[-2.1,2.5,v-.4],[2.1,2.5,v-.4],.08,HOLZ3));
  for(let i=0;i<16;i++){const x=c.x0-1.8+(i%4)*1.2,z=c.z0-1.8+Math.floor(i/4)*.8;inst('kugel',x,2.7,z,.62,.2,.55,i%2?0x4c9830:0x62ac38,i,0,0,'a');if(i%3===0)inst('kies',x+.2,2.28,z+.1,.2,.34,.2,0x6a2a6a,i)}
  /* Gärtner mit zwei Wasserkrügen am Tragholz */
  tun(-3.4,2.2,.7,2,'giesst',g);c.K(-3.4,2.2,.9);tun(4.2,-2.8,-1.2,5,'knetet',g);c.K(4.2,-2.8,.5);korb(g,3.2,-2.2,1,0x4c9830);korb(g,3.4,-3.8,.9,0xb86a8a);c.K(3.3,-3,.8);
  krug(g,3.6,2.8,1.2,TON);krug(g,4.5,2.4,1,TON3);c.K(4,2.6,.9);
  dattel(c.x0-9,c.z0+8.6,5.6);dattel(c.x0+9,c.z0-8.6,6.2);tamariske(c.x0+11.6,c.z0+7,1.2);
  for(let i=0;i<22;i++){const a=i*.41+.2,r=10.9;if(Math.abs(Math.cos(a))<.35&&Math.sin(a)>0)continue;bluete(c.x0+Math.cos(a)*r,c.z0+Math.sin(a)*r*.92,[0xffffff,0xf0c030,0xe8607a,0x7a8ae8][i%4])}},{zu:[0,7.4],platz:11,farbe:0xb4945c})}
/* Schöpfbrunnen (Schaduf): Lehmpfeiler, Wippbalken mit Gegengewicht, Eimer taucht ins Wasser */
function schaduf(c,x,z,ph){const g=grp(x,0,z,c.g);[-.55,.55].forEach(u=>{box(.45,2.3,.7,LEHM2,u,1.15,0,g,true);box(.52,.2,.8,LEHM3,u,2.35,0,g)});rohr(g,[-.8,2.45,0],[.8,2.45,0],.09,HOLZ3);
  const b=grp(0,2.55,0,g);rohr(b,[0,0,-2.4],[0,0,4.4],.11,HOLZ);teilG(gK('kl',()=>new THREE.IcosahedronGeometry(1,0)),SCHLAMM,0,-.05,-2.5,.62,.55,.62,b,true);rohr(b,[0,0,4.35],[0,-1.35,4.35],.025,0xc8a878);cyl(.32,.5,0x8a5a32,0,-1.55,4.35,b);cyl(.28,.06,0x48a8d0,0,-1.28,4.35,b);ohneSchatten(b);vm(b);
  const w=tun(x+1.15,z+1.5,-2.5,Math.round(ph)+2,'zieht',c.g);leben(b,t=>{b.rotation.x=.06+Math.sin(t*1.5+0)*.34},0);c.S(x,z,1.7,.9);c.K(x+1.15,z+1.5,.45)}
function ortSchoepf(){O('Schöpfbrunnen am Kanal',(c,g)=>{
  schaduf(c,-6.2,7.2,1);schaduf(c,-.8,8.2,3);schaduf(c,4.8,8.6,5);
  /* Auffangbecken und Bewässerungsrinne zu den Beeten */
  [[-5,1.4],[1.4,2.4]].forEach(p=>{box(2.6,.55,1.7,LEHM2,p[0],.27,p[1],g,true);box(2.2,.08,1.3,0x48a8d0,p[0],.56,p[1],g);c.S(p[0],p[1],2.7,1.8)});
  [[-5,-.8,.5,2.4],[-5,-2,3.4,.5],[1.4,.2,.5,2.4],[1.4,-1,3,.5]].forEach(q=>{box(q[2]+.4,.2,q[3]+(q[2]<1?0:.4),0x9a7446,q[0],.1,q[1],g);box(q[2],.08,q[3],0x48a8d0,q[0],.19,q[1],g)});
  acker(c.x0-5.4,c.z0-5,5,3.6,0,'salat');acker(c.x0+1.4,c.z0-5.4,5,4,0,'lauch');acker(c.x0-9.8,c.z0-.4,2.8,4,0,'bohnen');
  tun(3.8,.4,-.8,6,'traegt',g);c.K(3.8,.4,.5);tun(-2,-1.8,.4,4,'giesst',g);c.K(-2,-1.8,.9);
  [[3.6,2.8],[4.5,3.6],[-8,3.4]].forEach((p,i)=>{krug(g,p[0],p[1],1.1,[TON,TON3,TON2][i]);c.K(p[0],p[1],.45)});
  dattel(c.x0-9.6,c.z0-6.4,6.6);dattel(c.x0+7.6,c.z0-7,7.2);sykomore(c.x0-10.8,c.z0+4.6,4.4);
  for(let i=0;i<16;i++){const x=-9+i*1.1;if(wasserAbstand(c.x0+x,c.z0+9.6)>.4)papyrus(c.x0+x,c.z0+9.8,1.3+(i%3)*.3,3)}},{zu:[10,-2],platz:10.4,farbe:0xbc9c66})}
function ortFelder(){O('Getreidefelder',(c,g)=>{
  /* vier Felder mit Wegen dazwischen; die dichten Ähren sind nicht begehbar (kleine Sperrkästen) */
  const feld=(x,z,w,d,s)=>{acker(c.x0+x,c.z0+z,w,d,0,s);};
  feld(-7,-6.4,8.4,7.6,'weizen');feld(5.8,-7,8,7,'gerste');feld(-8,4.4,7,7,'weizen');feld(7.4,4,7,7.4,'stoppel');
  /* Ernte: Garben, Leute beim Bündeln, Esel mit Last */
  [[5.2,2.2],[8.6,3.4],[6,6.2],[9.4,6],[8,1.2]].forEach((p,i)=>{garbe(g,p[0],p[1],1.15,i);garbe(g,p[0]+.55,p[1]+.35,.95,i*2);c.K(p[0]+.2,p[1]+.15,.8)});
  tun(3.4,4.6,-1.2,1,'knetet',g);c.K(3.4,4.6,.5);tun(10.4,2.2,.9,4,'knetet',g);c.K(10.4,2.2,.5);tun(-1,-4.6,-1.6,2,'worfelt',g);c.K(-1,-4.6,.5);tun(-2.8,5.4,-1.5,7,'traegt',g);c.K(-2.8,5.4,.5);
  standTier(c,esel(g,0,1,2),1.8,-1.6,-.3,0,1);
  /* Vogelscheuche */
  const v=grp(.6,0,-9.8,g);cyl(.1,2.6,HOLZ2,0,1.3,0,v,true);rohr(v,[-1,1.95,0],[1,1.95,0],.08,HOLZ2);box(.9,.85,.3,0x7ac0bc,0,1.7,0,v,true);[-1,1].forEach(s=>{cone(.2,.5,STROH,s*1.05,1.82,0,v).rotation.z=s*1.57});sph(.38,0xe4c88c,0,2.55,0,v);[-1,1].forEach(s=>sph(.06,DUNKEL,s*.13,2.62,.34,v));cone(.62,.4,STROH2,0,2.95,0,v);c.K(.6,-9.8,.3);
  sonnendach(c,0,9.4,3.2,2,2.4,0xe0b84c,0xc89c38,0);krug(g,-.7,9.2,1,TON);krug(g,.4,9,.8,TON3);matte(g,.6,10,1.6,.9);c.K(-.2,9.1,.8);
  dattel(c.x0-12.6,c.z0-1,6.4);dattel(c.x0+12,c.z0-1.6,7);akazie(c.x0-12,c.z0+10,5)},{zu:[10,10],platz:13.6,farbe:0xc4a25c})}
function ortDresch(){O('Dreschplatz',(c,g)=>{
  const R=6;scheibeW(R,.06,0xe8c860,c.x0,.05,c.z0-2,scene);liegend(ring(R+.15,.2,0xa88448,0,.1,-2,g,0,36));
  for(let i=0;i<200;i++){const a=i*2.39,q=Math.sqrt(i/200)*(R-.4);inst('blatt',c.x0+Math.cos(a)*q,.12,c.z0-2+Math.sin(a)*q,.07,.55,.05,i%3?0xf4d468:0xd8ac40,a,1.45,0)}
  cyl(.25,1.8,HOLZ2,0,.9,-2,g,true);sph(.34,GOLD,0,1.9,-2,g);c.K(0,-2,.5);
  /* drei Rinder treten im Kreis das Korn aus den Ähren */
  for(let i=0;i<3;i++){const w=grp(c.x0,0,c.z0-2);const t=rind(w,i,.82);ohneSchatten(w);vm(w);const ph=i*2.094;lebenWeit(w,u=>{const a=u*.32+ph;w.position.set(c.x0+Math.cos(a)*3.6,Math.abs(Math.sin(u*3+i))*.06,c.z0-2+Math.sin(a)*3.6);w.rotation.y=Math.atan2(-Math.cos(a),-Math.sin(a))},0,132);w.userData.anim(0)}
  tun(-7.4,.6,1.9,2,'winkt',g);c.K(-7.4,.6,.5);
  /* Worfeln: Korn hochwerfen, der Wind trägt die Spreu fort */
  matte(g,7,3.6,3.4,3,0xe4c478,.2);tun(6.2,3,.9,1,'worfelt',g);tun(8.4,4.4,-2.2,3,'worfelt',g);c.K(6.2,3,.5);c.K(8.4,4.4,.5);
  cone(1.15,1.1,KORN,8.8,.55,.8,g,true);c.K(8.8,.8,1);spreuBauen(c.x0+7.4,c.z0+3.7);
  strohhaufen(g,-6.8,-8,1.5);c.K(-6.8,-8,1.8);strohhaufen(g,7.2,-6.6,1.2);c.K(7.2,-6.6,1.45);strohhaufen(g,-9,5,.9);c.K(-9,5,1.1);
  for(let i=0;i<5;i++){garbe(g,-2.6+i*1.1,-10.2+(i%2)*.4,1.1,i)}c.S(-.4,-10,5.4,1.2);
  [[-7,5.8],[-6,6.6],[4.6,7]].forEach(p=>{sack(g,p[0],p[1],1.15);c.K(p[0],p[1],.55)});
  dattel(c.x0+10,c.z0-3.4,6)},{zu:[0,6],platz:11,farbe:0xccac6c})}
/* Spreu: kleine helle Teilchen, die beim Worfeln mit dem Wind fliegen */
function spreuBauen(x,z){const n=60,P=new Float32Array(n*3),geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(P,3));const m=new THREE.Points(geo,new THREE.PointsMaterial({color:0xf8e090,size:.22,map:punktTx(),transparent:true,depthWrite:false}));m.frustumCulled=false;scene.add(m);
  lebendig.push({o:{userData:{anim:t=>{const nah=Math.hypot(x-spieler.position.x,z-spieler.position.z)<70;for(let i=0;i<n;i++){const u=(t*.55+i/n*3.7)%1,a=i*2.4;P[i*3]=x+Math.cos(a)*.6+u*u*2.6;P[i*3+1]=nah?1.1+Math.sin(u*Math.PI)*1.9+(i%5)*.1:-50;P[i*3+2]=z+Math.sin(a)*.8}geo.attributes.position.needsUpdate=true}}},ph:0})}
/* Kornspeicher: hoher Lehmkegel mit Einfüllluke oben und Schieber unten */
function silo(c,x,z,r,h,k){const g=grp(x,0,z,c.g),F=[LEHM3,KALK,LEHM][k%3];cyl(r*1.08,.5,LEHM4,0,.25,0,g,true);cyl(r,h*.62,F,0,h*.31+.2,0,g,true);halbkugel(r,h*.42,F,0,h*.62+.15,0,g);cyl(r*.34,.35,LEHM4,0,h*1.05+.2,0,g);cyl(r*.26,.12,HOLZ3,0,h*1.05+.42,0,g);
  liegend(ring(r*1.01,.09,[ROTW,TUERKIS,GELBW][k%3],0,h*.55,0,g,0,18));box(.75,.7,.2,HOLZ2,0,.8,r,g);box(.9,.12,.3,LEHM4,0,1.2,r,g);box(.6,.55,.15,0x3a2a1c,0,h*.72,r*.93,g);c.K(x,z,r*1.1);c.V.push([g,{f:.3}]);return g}
function ortSpeicher(){O('Kornspeicher',(c,g)=>{
  silo(c,-7.4,-5.6,2.1,5,0);silo(c,-2.4,-7.6,2.4,6.2,1);silo(c,3.2,-7.4,2.1,5.2,2);silo(c,7,-4.6,1.8,4.4,0);
  /* Leiter an einem Speicher */
  [-.35,.35].forEach(u=>rohr(g,[-7.4+u,0,-2.7],[-7.4+u,3.9,-3.8],.07,HOLZ2));for(let i=1;i<8;i++)rohr(g,[-7.75,i*.48,-2.7-i*.135],[-7.05,i*.48,-2.7-i*.135],.045,HOLZ);c.K(-7.4,-3.1,.5);
  lehmmauer(c,[[-5,8.4],[-9.8,5],[-11,-3],[-10.4,-8.4]],1.1);lehmmauer(c,[[9.4,-6.6],[9.8,2],[8.4,6.6],[5,8.4]],1.1);
  /* Schreiber zählt die Säcke, Träger bringen Korn */
  matte(g,5.8,1,2,1.6,0xd4b060,-.4);tun(6,.8,-1.7,0,'sitzt',g,0,{frau:false,tuch:true});const p=grp(5.2,0,1,g);box(.6,.05,.8,KALK,0,.42,0,p);c.K(6,.8,.65);
  [[-6.8,1.4],[-5.8,2],[-6.4,2.9],[-7.5,2.4]].forEach((q,i)=>{sack(g,q[0],q[1],1.2);});sack(g,-6.6,2.1,1.1,.75);c.S(-6.6,2.2,2.4,2);
  tun(-3.8,.4,-.8,2,'traegt',g);c.K(-3.8,.4,.5);tun(1.6,-3.4,.2,5,'traegt',g);c.K(1.6,-3.4,.5);
  for(let i=0;i<3;i++){korb(g,2.8+i*1.1,-2.6+(i%2)*.4,1.15,KORN)}c.S(3.9,-2.5,3.2,1.3);
  standTier(c,esel(g,2,1,1),6.6,4,2.9,0,1);katze(g,-1.4,0,-4.5,-1.3,.6,{f:0x4a403a,h:0xe8e0d4});c.K(-1.4,-4.5,.4);
  dattel(c.x0-12,c.z0+5.4,6.2);dattel(c.x0+11.6,c.z0-9,6.8)},{zu:[0,7],platz:11.6,farbe:0xcfae74})}
function ortDatteln(){O('Dattelpalmen-Hain',(c,g)=>{
  [[-8.6,-6],[-3.6,-9],[2.8,-7.4],[8.4,-7],[-10,.8],[9.8,-.6],[-6.6,6.6],[7.8,6.2],[-4,-3],[4.6,-2.4],[-10.4,-10],[10.8,8.4]].forEach((p,i)=>{dattel(c.x0+p[0],c.z0+p[1],5.6+(i%4)*.9);if(i%2)for(let j=0;j<5;j++)gras(c.x0+p[0]+Math.cos(j*1.3)*1.2,c.z0+p[1]+Math.sin(j*1.3)*1.2,1.1)});
  /* Kletterer holt Datteln vom Stamm */
  const k=tun(-4,-2.35,Math.PI,2,'zieht',g,2.6,{s:.95,frau:false});liegend(ring(.5,.06,0xc8a878,-4,3.5,-2.85,g,0,12));
  [-.35,.35].forEach(u=>rohr(g,[4.6+u,0,-.7],[4.6+u,4.4,-2.05],.07,HOLZ2));for(let i=1;i<9;i++)rohr(g,[4.25,i*.48,-.7-i*.147],[4.95,i*.48,-.7-i*.147],.045,HOLZ);c.K(4.6,-1.1,.55);
  /* Trockenmatten mit Datteln und volle Körbe */
  [[-.8,1.4,.2],[2.6,2.2,-.3]].forEach(q=>{matte(g,q[0],q[1],2.8,1.9,0xdcbc6c,q[2]);for(let i=0;i<22;i++){const a=i*2.39,r=Math.sqrt(i/22);inst('okta',c.x0+q[0]+Math.cos(a)*r*1.1,.17,c.z0+q[1]+Math.sin(a)*r*.75,.17,.11,.12,i%3?0xc86a1c:0x8a3a14,a)}});
  [[-2.8,.2],[4.6,1],[1,-.2]].forEach((p,i)=>{korb(g,p[0],p[1],1.15,i%2?0xc86a1c:0x9a4414);c.K(p[0],p[1],.6)});
  tun(-1,-.9,.1,3,'knetet',g);c.K(-1,-.9,.5);tun(6,2.8,-1.9,1,'traegt',g);c.K(6,2.8,.5);
  standTier(c,esel(g,1,.95,1),-7.6,2.8,.5,0,.95);
  sonnendach(c,-2,-6,3.4,2.2,2.5,0x6a9c34,0xc4a04c,0);bank(g,-2,-6.2,0);c.S(-2,-6.2,2.4,.9)},{zu:[0,6],platz:11.4,farbe:0xbca862})}
function ortWeide(){O('Viehweide',(c,g)=>{
  scheibeW(13,.03,0x84b43c,c.x0,.03,c.z0-1,scene);
  gehege(c,0,-1,13.4,11.4);
  standTier(c,rind(g,0,1),-6.4,-3.6,.3,.75,1.1);standTier(c,rind(g,1,1),-1.2,-7,2.7,.7,1.1);standTier(c,rind(g,2,1.05),6.6,-3.4,-2.6,.75,1.1);standTier(c,rind(g,3,.6),4.2,-5.8,-1.9,.6,.7);standTier(c,rind(g,4,.95),-7.6,3,-.5,.7,1);
  standTier(c,schaf(g,0,1),2.2,1.2,1.2,.9,.55);standTier(c,schaf(g,1,.7),3.8,2.4,2.1,.8,.45);standTier(c,ziege(g,1,1),8,2.6,3.6,.9,.55);standTier(c,ziege(g,3,.9),-2.8,3.2,.9,0,.5);
  /* Tränke, Heu und Unterstand mit Schilfdach */
  box(3.4,.6,1.2,STEIN,.4,.3,-2.6,g,true);box(3,.08,.8,0x48a8d0,.4,.62,-2.6,g);c.S(.4,-2.6,3.5,1.3);
  const u=sonnendach(c,8.6,-6.6,3.6,3,2.7,0xc4a04c,0xa8843c,-.5);strohhaufen(g,8.8,-7,.8);c.K(8.8,-7,.95);
  strohhaufen(g,-9.4,-5.2,1);c.K(-9.4,-5.2,1.2);
  /* Hirtin am Tor */
  tun(3.4,12.6,-.3,3,'winkt',g);c.K(3.4,12.6,.5);krug(g,-3.6,12.4,1.1,TON);korb(g,-4.6,12,1,STROH);c.K(-4,12.2,1);
  for(let i=0;i<110;i++){const a=i*2.39,q=Math.sqrt(i/110)*11.4;gras(c.x0+Math.cos(a)*q,c.z0-1+Math.sin(a)*q*.84,.7+(i%4)*.18);if(i%9===0)bluete(c.x0+Math.cos(a+1)*q,c.z0-1+Math.sin(a+1)*q*.8,0xffffff)}
  sykomore(c.x0-4,c.z0+6.4,5.4);dattel(c.x0-14.4,c.z0+7,6.6);dattel(c.x0+15,c.z0+4,6)},{zu:[0,12],platz:0})}
ORTBAU.push(ortMarkt,ortBaeckerei,ortDorf,ortGaerten,ortSchoepf,ortFelder,ortDresch,ortSpeicher,ortDatteln,ortWeide);
/* ==================== Gemeinsames für Handwerk, Tempel, Wüste und Ufer ==================== */
const IKO=()=>gK('kl',()=>new THREE.IcosahedronGeometry(1,0));
/* Ort-Figuren und Tiere (Weltkoordinaten über c) */
function leute(c,L){L.forEach(q=>{tun(q[0],q[1],q[2],q[3],q[4],c.g,q[5]||0,q[6]);if(!q[5])c.K(q[0],q[1],.5)})}
/* Wasserbecken, rechteckig: Steinrand, Wasser, nicht begehbar */
function becken(c,x,z,w,d,rand){const g=c.g;rand=rand||STEIN3;box(w,.05,d,0x3a9ac4,x,.08,z,g);box(w*.66,.05,d*.62,0x2c80ac,x,.09,z,g);[-1,1].forEach(s=>{box(w+1.2,.42,.6,rand,x,.21,z+s*(d/2+.3),g,true);box(.6,.42,d,rand,x+s*(w/2+.3),.21,z,g,true)});
  const a=w/2+.4,b=d/2+.4;c.L(x-a,z-b,x+a,z-b,.25);c.L(x-a,z+b,x+a,z+b,.25);c.L(x-a,z-b,x-a,z+b,.25);c.L(x+a,z-b,x+a,z+b,.25);
  for(let u=-w/2+1.2;u<=w/2-1.1;u+=2.1)for(let v=-d/2+1.2;v<=d/2-1.1;v+=2.1)c.K(x+u,z+v,1.2)}
/* ovale Wasserfläche mit Uferrand (Buchten, Teiche), nicht begehbar */
function tuempelO(c,x,z,rx,rz,o){o=o||{};const g=c.g,s=teilG(gScheibe,o.rand||0xb89860,x,.03,z,rx+.9,.04,rz+.9,g);s.receiveShadow=true;teilG(gScheibe,o.f||0x48a8c4,x,.055,z,rx,.04,rz,g);teilG(gScheibe,o.t||0x358cb0,x-rx*.1,.065,z,rx*.62,.04,rz*.6,g);
  const n=Math.max(16,Math.round((rx+rz)*2));for(let i=0;i<n;i++){const a=i/n*6.283,b=(i+1)/n*6.283;c.L(x+Math.cos(a)*(rx+.3),z+Math.sin(a)*(rz+.3),x+Math.cos(b)*(rx+.3),z+Math.sin(b)*(rz+.3),.2)}
  for(let u=-rx+1.4;u<rx-1;u+=2.2)for(let v=-rz+1.4;v<rz-1;v+=2.2)if(u*u/((rx-.8)*(rx-.8))+v*v/((rz-.8)*(rz-.8))<1)c.K(x+u,z+v,1.2)}
function lotos(g,x,z,k,y){y=y||.12;cyl(.45,.05,k%2?0x3c8c34:0x58a43c,x,y,z,g);if(k%3){const f=k%2?0xffffff:0x8aa8f0;for(let i=0;i<6;i++){const a=i*1.047,m=cone(.12,.42,f,x+Math.cos(a)*.17,y+.2,z+Math.sin(a)*.17,g);m.rotation.set(Math.sin(a)*.6,0,-Math.cos(a)*.6)}sph(.11,GELBW,x,y+.22,z,g)}}
/* Bildzeichen aus Formen (für Wandbilder, Säulen, Tafeln): 0 Welle, 1 Vogel, 2 Sonne, 3 Schilfblatt, 4 Krug, 5 Haus */
function zeichen(g,x,y,z,k,f,s){const q=grp(x,y,z,g);q.scale.setScalar(s||1);k%=6;
  if(k===0)for(let i=0;i<4;i++){const m=box(.2,.07,.05,f,-.24+i*.16,(i%2)*.09,0,q);m.rotation.z=i%2?-.6:.6}
  else if(k===1){sph(.16,f,0,0,0,q,1.4,.8,.2);sph(.09,f,.2,.16,0,q,1,1,.3);box(.13,.04,.03,f,.31,.14,0,q);box(.05,.2,.03,f,-.02,-.19,0,q);box(.22,.05,.03,f,-.24,-.05,0,q).rotation.z=.4}
  else if(k===2){sph(.17,f,0,0,0,q,1,1,.25);sph(.07,KALK,0,0,.05,q,1,1,.25)}
  else if(k===3){box(.06,.44,.04,f,-.05,0,0,q);box(.16,.26,.04,f,.04,.07,0,q).rotation.z=-.25}
  else if(k===4){sph(.15,f,0,-.06,0,q,1,1.1,.25);box(.1,.14,.04,f,0,.13,0,q);box(.2,.05,.04,f,0,.2,0,q)}
  else{box(.4,.07,.04,f,0,-.15,0,q);[-.17,.17].forEach(u=>box(.07,.3,.04,f,u,0,0,q));box(.4,.07,.04,f,0,.15,0,q)}return q}
/* Wandbild aus Formen: Menschen von der Seite, Boote, Pflanzen, Sonne; liegt in der x-y-Ebene */
function wandbild(g,x,y,z,ry,w,h,k){const q=grp(x,y,z,g);q.rotation.y=ry||0;box(w+.3,h+.3,.12,[TUERKIS,ROTW,BLAUW][k%3],0,0,0,q);box(w,h,.08,0xf0dcae,0,0,.06,q);box(w,.14,.04,0x3a8ac0,0,-h/2+.12,.12,q);box(w,.1,.04,ROTW,0,h/2-.1,.12,q);
  const n=Math.max(2,Math.floor(w/1.1)),s=Math.min(1,h/2);for(let i=0;i<n;i++){const u=-w/2+(i+.5)*w/n,t=(i+k)%4,p=grp(u,-h/2+.2,.12,q);p.scale.setScalar(s);
    if(t<2){box(.1,.5,.03,0xa85c34,-.1,.25,0,p).rotation.z=-.15;box(.1,.5,.03,0xa85c34,.12,.25,0,p).rotation.z=.2;box(.38,.3,.03,LEINEN,0,.62,.01,p);box(.5,.44,.03,0xa85c34,0,.96,0,p).scale.x=.34;sph(.17,0xa85c34,.02,1.34,0,p,1,1,.2);box(.24,.3,.03,DUNKEL,-.09,1.36,.02,p);box(.5,.08,.03,0xa85c34,.26,1.0,.01,p).rotation.z=.45;sph(.12,[GOLD,GRUEN2,TON][i%3],.5,1.18,0,p,1,1,.25)}
    else if(t===2){box(.9,.18,.03,HOLZ,0,.32,0,p);[-1,1].forEach(a=>box(.28,.12,.03,HOLZ,a*.48,.46,0,p).rotation.z=a*.7);box(.05,.9,.03,HOLZ3,0,.84,0,p);box(.5,.55,.03,LEINEN,.02,.98,.01,p)}
    else{[-.22,0,.22].forEach((a,j)=>{box(.05,.8,.03,GRUEN1,a,.4+j%2*.08,0,p).rotation.z=-a*.5;cone(.16,.24,GRUEN2,a*1.4,.9+j%2*.14,0,p).rotation.x=Math.PI});sph(.18,GOLD,0,1.35,0,p,1,1,.2)}}return q}
/* Säule mit Pflanzenkapitell */
function saeuleE(g,x,z,h,r,k){cyl(r*1.35,.3,STEIN3,x,.15,z,g,true);cyl(r,h,KALK,x,h/2+.2,z,g,true);[[.22,TUERKIS],[.3,ROTW],[.82,BLAUW]].forEach(q=>cyl(r*1.07,.18,q[1],x,h*q[0]+.2,z,g));
  const m=cone(r*1.75,r*1.9,k%2?0x3c9a48:TUERKIS,x,h+.2+r*.5,z,g);m.rotation.x=Math.PI;m.castShadow=true;cyl(r*1.55,.14,GOLD,x,h+.2+r*1.45,z,g);box(r*2.4,.26,r*2.4,STEIN3,x,h+r*1.7+.2,z,g)}
/* Obelisk: schlanker Pfeiler mit goldener Spitze und Bildzeichen */
function obelisk(g,x,z,h){box(h*.24,.6,h*.24,STEIN2,x,.3,z,g,true);const geo=gK('pyl',()=>{const q=new THREE.CylinderGeometry(.76,1,1,4,1,false);q.rotateY(Math.PI/4);return q});teilG(geo,0xd89a78,x,h/2+.6,z,h*.1,h,h*.1,g,true);
  const t=teilG(gK('spitze',()=>{const q=new THREE.ConeGeometry(1,1,4);q.rotateY(Math.PI/4);return q}),GOLD,x,h+.6+h*.055,z,h*.077,h*.11,h*.077,g,true);for(let i=0;i<6;i++){const y=1.4+i*h*.14,w=h*.1*.707*(1-.24*(y-.6)/h);zeichen(g,x,y,z+w+.04,i,0x7a3a20,h*.07)}return t}
/* Sphinx: lang gestreckter liegender Löwenleib mit zwei langen Vorderpfoten, Hinterschenkeln, Schwanz, Menschenkopf und breitem gestreiftem Kopftuch; schaut nach +z */
function sphinx(c,x,z,rot,s,o){o=o||{};const g=grp(x,0,z,c.g);g.rotation.y=rot||0;g.scale.setScalar(s);const F=o.f||0xdcb478,D=dk(F,.8),H=0xeccb98;
  box(2.7,.4,8,o.sockel||STEIN3,0,.2,0,g,true);box(2.9,.14,8.2,D,0,.45,0,g);
  /* Vorderpfoten: lang, mit Lücke dazwischen */
  [-1,1].forEach(q=>{box(.52,.5,2.7,F,q*.72,.8,2.35,g,true);sph(.32,F,q*.72,.78,3.68,g,.95,.8,.9);for(let i=-1;i<=1;i++)box(.07,.3,.22,D,q*.72+i*.17,.7,3.92,g);box(.5,.9,.7,F,q*.72,1.1,1.2,g,true)});
  /* Rumpf: waagerecht und lang, hinten die Hinterschenkel */
  box(1.65,1.15,3.6,F,0,1.15,-1,g,true);sph(.9,F,0,1.45,-1.1,g,.95,.75,2.1).castShadow=true;[-1,1].forEach(q=>{sph(.85,F,q*.78,1.2,-2.5,g,.6,1,1.15).castShadow=true;box(.46,.36,1.5,F,q*1.0,.72,-1.55,g,true);sph(.2,D,q*1.0,.7,-.8,g,1.1,.8,1)});
  rohr(g,[0,.85,-3.4],[1.1,.72,-3.5],.15,F);rohr(g,[1.1,.72,-3.5],[1.25,.7,-1.6],.13,F);sph(.26,D,1.25,.72,-1.4,g,.9,.9,1.5);
  /* Brust und Kopf */
  box(1.3,1.7,.9,F,0,1.65,.75,g,true);box(1,.5,.3,H,0,2.35,1.15,g);const k=grp(0,3.15,.95,g);box(.95,1,.85,H,0,0,.05,k,true);sph(.5,H,0,-.12,.12,k,.95,.9,.9);
  [-1,1].forEach(q=>{box(.24,.14,.06,0xffffff,q*.23,.1,.5,k);box(.1,.12,.06,0x2a1a10,q*.23,.1,.53,k);box(.32,.06,.08,0x5a3a20,q*.23,.25,.5,k);sph(.13,H,q*.54,-.02,.18,k,.6,1.3,.7)});box(.13,.3,.14,D,0,-.06,.54,k);box(.34,.07,.08,0xa8543a,0,-.3,.52,k);
  box(1.15,.32,1.05,TUERKIS,0,.62,-.02,k,true);box(1.2,.12,.14,GOLD,0,.5,.52,k);sph(.1,GOLD,0,.7,.52,k);[-1,1].forEach(q=>{for(let i=0;i<5;i++)box(.34+i*.09,.27,.62,i%2?GOLD:TUERKIS,q*(.72+i*.09),.34-i*.27,-.12,k,true);box(.4,.8,.2,i2(q),q*.62,-1.15,.2,k)});box(1,1.1,.4,TUERKIS,0,-.15,-.45,k);box(.22,.55,.2,GOLD,0,-.72,.42,k);
  const cs=Math.cos(rot||0),sn=Math.sin(rot||0);[-3.2,-2,-.8,.4,1.6,2.8,3.6].forEach(v=>c.K(x+v*s*sn,z+v*s*cs,(v>1?1.1:1.35)*s));return g}
function i2(){return TUERKIS}
/* steinerne Katze als Standbild */
function katzenStatue(c,x,z,dreh,s,f){box(1.1*s,.7*s,1.1*s,STEIN3,x,.35*s,z,c.g,true);box(1.2*s,.12,1.2*s,GOLD,x,.72*s,z,c.g);const k=katze(c.g,x,.76*s,z,dreh,s,{f:f||0x6a6a74,h:f?0xf0e4c8:0x84848e,band:1});c.K(x,z,.75*s);return k}
/* sitzendes Königsstandbild */
function koenigStatue(c,x,z,rot,s,f){const g=grp(x,0,z,c.g);g.rotation.y=rot||0;g.scale.setScalar(s);const D=dk(f,.82);box(1.8,.5,1.8,D,0,.25,0,g,true);box(1.5,1.0,1.1,D,0,1.0,-.2,g,true);box(1.5,2.0,.35,D,0,1.9,-.75,g,true);
  [-1,1].forEach(q=>{box(.45,1.1,.5,f,q*.35,1.0,.55,g,true);box(.5,.4,1.0,f,q*.35,1.65,.15,g);box(.55,.25,.8,f,q*.35,.62,.8,g);box(.3,1.1,.35,f,q*.78,2.2,-.15,g);box(.34,.25,.9,f,q*.72,1.8,.25,g)});box(1.2,1.4,.65,f,0,2.55,-.3,g,true);sph(.48,f,0,3.65,-.25,g).castShadow=true;[-1,1].forEach(q=>{box(.3,.95,.4,D,q*.52,3.35,-.35,g);sph(.07,DUNKEL,q*.18,3.72,.2,g)});mesh(gHalb,D,0,3.75,-.3,.58,.55,.58,g);box(.3,.07,.08,D,0,3.42,.2,g);
  c.S(x,z,1.9*s,1.9*s,rot||0)}
/* Zelt aus Stoffbahnen */
const gGiebel=()=>gK('giebel',()=>{const s=new THREE.Shape();s.moveTo(-.5,0);s.lineTo(.5,0);s.lineTo(0,1);s.closePath();const q=new THREE.ExtrudeGeometry(s,{depth:1,bevelEnabled:false});q.translate(0,0,-.5);return q});
function zelt(c,x,z,w,t,h,f,rot){const g=grp(x,0,z,c.g);g.rotation.y=rot||0;teilG(gGiebel(),f,0,0,0,w,h,t,g,true);teilG(gGiebel(),0x4a3420,0,0,t/2+.03,w*.45,h*.7,.06,g);[-1,1].forEach(s=>{const k=teilG(gGiebel(),dk(f,1.12),s*w*.24,0,t/2+.07,w*.2,h*.68,.08,g);k.rotation.z=s*.18});teilG(gGiebel(),ROTW,0,h*.72,0,w*.3,h*.3,t+.08,g);rohr(g,[0,h,-t/2-.3],[0,h,t/2+.3],.08,HOLZ2);cyl(.07,h+.5,HOLZ2,0,(h+.5)/2,t/2+.3,g);
  [-1,1].forEach(s=>[-1,1].forEach(q=>{rohr(g,[0,h*.9,q*t*.45],[s*w*.68,.05,q*t*.55],.015,CREME)}));c.S(x,z,w+.1,t+.2,rot||0);return g}
/* Fackelschale mit flackernder Flamme (alle Flammen der Welt sind zusammen ein einziges Teil) */
const FLAMMEN=[];
function flamme(g,x,y,z){cyl(.12,y,HOLZ3,x,y/2,z,g);cyl(.34,.2,TON2,x,y+.1,z,g);g.updateWorldMatrix(true,false);const p=new THREE.Vector3(x,y+.35,z).applyMatrix4(g.matrixWorld);FLAMMEN.push(p)}
function flammenBauen(){const n=FLAMMEN.length,im=new THREE.InstancedMesh(new THREE.OctahedronGeometry(1,0),new THREE.MeshBasicMaterial({color:0xffffff}),n*2);im.frustumCulled=false;im.userData.keep=1;
  const M=new THREE.Matrix4(),Q=new THREE.Quaternion(),P=new THREE.Vector3(),S=new THREE.Vector3(),C=new THREE.Color();
  const setz=t=>{FLAMMEN.forEach((p,i)=>{const a=t==null?0:t,q=1+Math.sin(a*11+i)*.12,h=1+Math.sin(a*14+i*2)*.22;M.compose(P.set(p.x,p.y+.08,p.z),Q,S.set(.26*q,.42*h,.26*q));im.setMatrixAt(i*2,M);M.compose(P.set(p.x,p.y+.42*h,p.z),Q,S.set(.12*q,.3*h,.12*q));im.setMatrixAt(i*2+1,M)});im.instanceMatrix.needsUpdate=true};
  setz();for(let i=0;i<n;i++){im.setColorAt(i*2,C.set(0xff8a18));im.setColorAt(i*2+1,C.set(0xffd848))}im.instanceColor.needsUpdate=true;scene.add(im);lebendig.push({o:{userData:{anim:setz}},ph:0})}
/* Stoffbahnen an einer Leine, wehen im Wind */
function leine(c,x,z,rot,farben){const g=grp(x,0,z,c.g);g.rotation.y=rot||0;const n=farben.length,w=n*.9+.4;[-1,1].forEach(s=>cyl(.08,2.5,HOLZ2,s*w/2,1.25,0,g,true));rohr(g,[-w/2,2.4,0],[w/2,2.4,0],.025,HOLZ3);const t=grp(0,2.36,0,g);farben.forEach((f,i)=>{const h=1+((i*7)%3)*.25;box(.74,h,.05,f,-w/2+.65+i*.9,-h/2,0,t)});ohneSchatten(t);vm(t);const ph=x+z;leben(t,u=>{t.rotation.x=Math.sin(u*1.7+ph)*.22},0);const cs=Math.cos(rot||0),sn=Math.sin(rot||0);[-1,1].forEach(s=>c.K(x+s*w/2*cs,z-s*w/2*sn,.15))}
/* Schlitten mit Steinblock */
function schlitten(g,x,z,rot,block){const q=grp(x,0,z,g);q.rotation.y=rot||0;[-.8,.8].forEach(s=>{box(3.2,.25,.25,HOLZ2,0,.18,s,q,true);box(.7,.22,.25,HOLZ2,1.75,.36,s,q).rotation.z=.55});for(let i=0;i<4;i++)box(.24,.16,2,HOLZ,-1.2+i*.8,.38,0,q);if(block!==0){box(2.1,1.3,1.5,STEIN3,-.2,1.12,0,q,true);box(2.14,.08,1.54,HOLZ3,-.2,1.2,0,q);[-.9,.5].forEach(u=>box(.08,1.36,1.56,0xc8a878,u,1.12,0,q))}return q}
/* Tisch voller Töpfe, Regal */
function regal(c,x,z,rot,k){const g=grp(x,0,z,c.g);g.rotation.y=rot||0;[-1.5,1.5].forEach(u=>box(.14,2.2,.7,HOLZ2,u,1.1,0,g,true));[.55,1.3,2.05].forEach((y,j)=>{box(3.2,.1,.85,HELLHOLZ,0,y,0,g);for(let i=0;i<4;i++)krug(g,-1.1+i*.72,0,.45,[TON,TON3,TON2,0x3a8a9a][(i+j+k)%4],y+.04)});c.S(x,z,3.3,.9,rot||0)}
/* ==================== Orte: Handwerk und Wissen ==================== */
function werkhof(c,k,f){/* kleine Werkstatt im Hintergrund */lehmhaus(c,k%2?-4.6:4.4,-7.4,5,3.6,3.3,0,k,{tx:k%2?1:-1,markise:k%3===0,verdeck:0,f:f})}
function ortToepferei(){O('Töpferei',(c,g)=>{werkhof(c,1);
  /* Brennofen */
  cyl(1.6,2,LEHM4,4.6,1,-5.4,g,true);halbkugel(1.5,1.2,LEHM2,4.6,2,-5.4,g);box(.9,.9,.3,0x2a1a10,4.6,.6,-3.85,g);const f=grp(4.6,.4,-3.7,g);licht(.28,0xff7a18,-.15,.1,0,f,1,1.4,.5);licht(.2,0xffc828,.18,.2,0,f,1,1.6,.5);vm(f);leben(f,t=>{f.scale.y=1+Math.sin(t*11)*.2},0);c.K(4.6,-5.4,1.75);DAMPF.push([c.x0+4.6,3.4,c.z0-5.4,1.4]);
  /* zwei Töpferscheiben, die sich drehen */
  [[-1.6,-1.4],[2.4,.4]].forEach((p,i)=>{cyl(.5,.55,STEIN2,p[0],.28,p[1],g,true);const d=grp(p[0],.66,p[1],g);cyl(.7,.14,STEIN,0,0,0,d);sph(.34,0xc87a44,0,.34,0,d,1,1.2,1);cyl(.2,.28,0xc87a44,.02,.72,0,d);cyl(.27,.07,0xe09458,.04,.88,0,d);box(.12,.08,.12,TON2,.5,.1,.2,d);ohneSchatten(d);vm(d);leben(d,t=>{d.rotation.y=t*3.4},0);c.K(p[0],p[1],.75);leute(c,[[p[0],p[1]+(-1.25),0,i*2+1,'knetet']])});
  regal(c,-6.8,.4,1.35,0);regal(c,-3,-6,0,2);
  /* Tongrube und Reihen frischer Töpfe */
  cyl(1.9,.2,SCHLAMM,6.2,.1,2.6,g);liegend(ring(1.95,.24,LEHM2,6.2,.18,2.6,g,0,14));c.K(6.2,2.6,2.1);leute(c,[[6.2,5.2,3.14,4,'worfelt']]);
  for(let i=0;i<10;i++){const u=-7+(i%5)*1.05,v=4+Math.floor(i/5)*1.1;krug(g,u,v,.8,i%3?TON3:0xc89060)}c.S(-4.9,4.55,5.2,2);
  leute(c,[[-.2,3.2,.6,6,'traegt']]);dattel(c.x0-8.4,c.z0-4.6,6);dattel(c.x0+8.8,c.z0-.6,6.8)},{zu:[0,6],platz:10.4,farbe:0xc89c6c})}
function webstuhl(c,x,z,f1,f2){const g=grp(x,0,z,c.g);[-1.35,1.35].forEach(u=>{box(.22,3,.22,HOLZ2,u,1.5,0,g,true)});box(3.1,.2,.2,HOLZ2,0,2.9,0,g);box(3.1,.2,.2,HOLZ2,0,.5,0,g);for(let i=0;i<13;i++)box(.04,1.3,.04,CREME,-1.15+i*.19,2.2,0,g);for(let i=0;i<7;i++)box(2.4,.15,.07,i%3?f1:f2,0,.68+i*.15,.02,g,true);const s=grp(0,1.75,.12,g);box(2.7,.09,.09,HELLHOLZ,0,0,0,s);ohneSchatten(s);vm(s);leben(s,t=>{s.position.y=1.8+Math.sin(t*2.2+x)*.18},0);c.S(x,z,3.1,.5)}
function ortWeberei(){O('Weberei',(c,g)=>{werkhof(c,2);webstuhl(c,-4.4,-3.8,ROTW,GELBW);webstuhl(c,.6,-4.4,TUERKIS,LEINEN);
  leute(c,[[-4.4,-2.5,3.14,1,'knetet'],[.6,-3.1,3.14,3,'knetet']]);
  /* Farbkessel */
  [[4.6,-4,0xc83a30],[6.4,-2,0x2a6cc0],[6.6,.6,0xe8b020]].forEach(p=>{cyl(.85,.75,LEHM4,p[0],.38,p[1],g,true);cyl(.7,.06,p[2],p[0],.78,p[1],g);c.K(p[0],p[1],.9)});leute(c,[[4.6,-.8,1.9,5,'zieht']]);
  leine(c,-5.8,2.6,1.25,[0xc83a30,0x2a6cc0,LEINEN,0xe8b020]);leine(c,5.2,5,-.35,[LEINEN,0x3c9a52,ROSA]);
  /* Flachsbündel und Stoffballen */
  for(let i=0;i<5;i++)garbe(g,-8+(i%2)*.8,-2.8+i*.7,.95,i);c.S(-7.6,-1.4,1.8,3.6);tisch(g,-1.4,3.8,2.6,1.2,.8);[ROTW,LEINEN,BLAUW,GELBW].forEach((f,i)=>cyl(.2,1,f,-2.3+i*.6,1.06,3.8,g,true).rotation.x=Math.PI/2);c.S(-1.4,3.8,2.7,1.3);leute(c,[[1,3.4,-1.2,7,'winkt']]);
  akazie(c.x0+8.2,c.z0-6.6,4.6);dattel(c.x0-9,c.z0+5,6)},{zu:[0,6.5],platz:10.4,farbe:0xd0ac78})}
function ortPapyrus(){O('Papyrus-Werkstatt',(c,g)=>{werkhof(c,3,KALK);
  /* Bündel grüner Papyrusstängel */
  [[-6.6,-4.2],[-5,-5.4]].forEach((p,j)=>{const q=grp(p[0],0,p[1],g);for(let i=0;i<9;i++){const u=(i%3-1)*.24,v=(Math.floor(i/3)-1)*.24;rohr(q,[u,0,v],[u*2.2,2.4,v*2.2],.08,i%2?0x58a034:0x74b83c);cone(.22,.5,0x9cc440,u*2.3,2.6,v*2.3,q).rotation.x=Math.PI}cyl(.45,.14,0xc8a878,0,.8,0,q);c.K(p[0],p[1],.7)});
  /* Tische: Streifen kreuzweise, Pressstein, fertige Rollen */
  [[-3,-1],[2.2,-2]].forEach((p,j)=>{tisch(g,p[0],p[1],3,1.5,.8);if(!j){for(let i=0;i<7;i++)box(1.3,.04,.14,0xd8d488,p[0]-.5,.88,p[1]-.5+i*.17,g);for(let i=0;i<6;i++)box(.15,.04,1.15,0xc4c870,p[0]-1+i*.2,.92,p[1],g)}else{box(1.2,.12,1,0xe8dca8,p[0]-.6,.92,p[1],g);box(1.1,.35,.9,STEIN,p[0]-.6,1.15,p[1],g,true)}for(let i=0;i<3;i++){cyl(.14,.9,0xeedfae,p[0]+.65+i*.3,1.02,p[1],g).rotation.x=Math.PI/2;cyl(.15,.08,ROTW,p[0]+.65+i*.3,1.02,p[1],g).rotation.x=Math.PI/2}c.S(p[0],p[1],3.1,1.6);leute(c,[[p[0],p[1]-1.5,0,j*2,'knetet']])});
  /* Trockengestell mit Blättern */
  [[5.8,1.8],[-6,2.8]].forEach(p=>{[-1.5,1.5].forEach(u=>cyl(.09,2.4,HOLZ2,p[0]+u,1.2,p[1],g,true));[1.2,2.3].forEach(y=>{rohr(g,[p[0]-1.5,y,p[1]],[p[0]+1.5,y,p[1]],.05,HOLZ3);for(let i=0;i<3;i++){box(.75,.85,.05,0xeedfae,p[0]-.95+i*.95,y-.48,p[1],g);for(let k=0;k<3;k++)box(.6,.04,.02,0xc8b070,p[0]-.95+i*.95,y-.2-k*.24,p[1]+.04,g)}});c.S(p[0],p[1],3.2,.3)});
  korb(g,4.4,-4.8,1.2,0x6aa832);c.K(4.4,-4.8,.65);leute(c,[[.6,3.4,.5,5,'traegt'],[-2,2.2,2.5,6,'sitzt']]);
  for(let i=0;i<7;i++)papyrus(c.x0+8.4+(i%2),c.z0-7+i*1.7,1.6+(i%3)*.4,3);dattel(c.x0-9,c.z0-.6,5.8)},{zu:[0,6],platz:10.4,farbe:0xccb47c})}
function ortSchreiber(){O('Schreiberschule',(c,g)=>{
  /* offene Schulhalle: vier Säulen, Sonnensegel, große Zeichentafel */
  box(15,.2,9,STEIN3,0,.08,-3.2,g);[-6.8,6.8].forEach(u=>[-6.8,.6].forEach(v=>{saeuleE(g,u,v,3.6,.36,1);c.K(u,v,.55)}));
  const dach=grp(0,0,0,g);for(let i=0;i<7;i++)box(14.4,.1,.5,i%2?LEINEN:TUERKIS,0,4.75,-6.8+i*.55,dach);c.V.push([dach,{weg:1}]);
  box(12,4,.5,LEHM3,0,2,-7.6,g,true);box(12.3,.3,.7,TUERKIS,0,4.1,-7.6,g);box(9,2.7,.12,KALK,0,2.2,-7.28,g);for(let j=0;j<3;j++)for(let i=0;i<9;i++)zeichen(g,-3.6+i*.9,3+-j*.78,-7.18,i*5+j*2,[DUNKEL,ROTW,BLAUW][(i+j)%3],1.15);c.S(0,-7.6,12.2,.7);
  tun(-4.9,-5.4,.5,6,'winkt',g,0,{frau:false,tuch:true});c.K(-4.9,-5.4,.55);
  /* Schülerinnen und Schüler auf Matten */
  [[-3.4,-2.2],[0,-2.6],[3.4,-2.2],[-1.8,.2],[1.9,.3]].forEach((p,i)=>{matte(g,p[0],p[1]-.3,1.5,1.6,0xd8b860);tun(p[0],p[1],Math.PI,i+1,'sitzt',g,0,{s:.82});box(.75,.07,.55,0xeedfae,p[0],.55,p[1]-.75,g);zeichen(g,p[0],.62,p[1]-.75,i,DUNKEL,.6).rotation.x=-1.57;cyl(.1,.2,[ROTW,DUNKEL][i%2],p[0]+.55,.2,p[1]-.7,g);c.K(p[0],p[1]-.3,.8)});
  /* Rollenregal und Tintentisch */
  [[-8.6,-3.6],[8.6,-3.6]].forEach((p,j)=>{box(.7,2.6,2.8,HOLZ2,p[0],1.3,p[1],g,true);for(let y=0;y<3;y++)for(let i=0;i<4;i++){const m=cyl(.2,.9,0xeedfae,p[0]+(j?-.15:.15),.55+y*.75,p[1]-1+i*.66,g);m.rotation.z=Math.PI/2;sph(.1,[ROTW,TUERKIS,GOLD][(i+y)%3],p[0]+(j?-.62:.62),.55+y*.75,p[1]-1+i*.66,g)}c.S(p[0],p[1],1,2.9)});
  katze(g,6,0,1.8,-2.2,.6,{f:0xb0a8a0});c.K(6,1.8,.4);krug(g,-6,2,1.2,TON);c.K(-6,2,.5);dattel(c.x0-10.4,c.z0+3,6.4);dattel(c.x0+10.6,c.z0+2.4,5.8);sykomore(c.x0+9.4,c.z0-9,4.4)},{zu:[0,6],platz:11.4,farbe:0xd8c090})}
function ortGold(){O('Goldschmiede',(c,g)=>{werkhof(c,4,KALK);
  /* Schmelzofen mit Blasrohr */
  cyl(1,1.3,STEIN2,-4.6,.65,-3.6,g,true);cyl(.75,.2,0x2a1a10,-4.6,1.35,-3.6,g);const f=grp(-4.6,1.55,-3.6,g);licht(.34,0xff7a18,0,0,0,f,1,1.1,1);licht(.2,0xffd038,.08,.24,0,f,1,1.5,1);licht(.1,0xfff0a0,-.2,.14,.1,f);vm(f);leben(f,t=>{f.scale.set(1+Math.sin(t*9)*.14,1+Math.sin(t*13)*.25,1)},0);c.K(-4.6,-3.6,1.15);DAMPF.push([c.x0-4.6,2.2,c.z0-3.6,1]);
  rohr(g,[-3.3,1.2,-2.7],[-4.2,1.5,-3.3],.06,HOLZ);leute(c,[[-2.9,-2.2,-2.3,2,'knetet']]);
  /* Werkbank mit Goldschmuck */
  tisch(g,1.4,-2.4,3.4,1.5,.85);for(let i=0;i<4;i++){liegend(ring(.22+((i%2)*.08),.055,GOLD,.1+i*.7,.96,-2.4,g,0,10))}for(let i=0;i<5;i++)sph(.09,[TUERKIS,ROTW,BLAUW][i%3],.3+i*.55,.99,-1.9,g);box(.5,.35,.4,STEIN2,2.7,1.1,-2.9,g);c.S(1.4,-2.4,3.5,1.6);leute(c,[[1.4,-4,0,4,'knetet'],[4,-1,-1.9,1,'sitzt']]);
  /* Schaugestell mit Halskragen und Truhe */
  [[-6.2,1.8],[5.8,2.6],[6.8,.2]].forEach((p,i)=>{cyl(.09,1.5,HOLZ2,p[0],.75,p[1],g,true);cyl(.4,.14,STEIN3,p[0],.07,p[1],g);sph(.3,0x8a5a3a,p[0],1.85,p[1],g);[GOLD,TUERKIS,GOLD].forEach((f,j)=>liegend(ring(.3+j*.14,.08,f,p[0],1.5-j*.07,p[1],g,0,12)));c.K(p[0],p[1],.55)});
  const t=grp(3.8,0,3.8,g);box(1.5,.9,1,HOLZ2,0,.45,0,t,true);box(1.6,.25,1.1,GOLD,0,1.0,0,t);[-.5,.5].forEach(u=>box(.12,.95,1.04,GOLD,u,.47,0,t));c.S(3.8,3.8,1.6,1.1);
  wimpel(c.x0-8,c.z0+4,4.4,GOLD,TUERKIS);dattel(c.x0+8.6,c.z0-5,6.6);tamariske(c.x0-9,c.z0-2,1.1)},{zu:[0,6],platz:10.4,farbe:0xd0b078})}
function ortZiegel(){O('Ziegelei',(c,g)=>{
  /* Lehmgrube: Lehm und Stroh werden gestampft */
  cyl(2.7,.16,SCHLAMM,-5,.08,-3.6,g);liegend(ring(2.75,.3,LEHM4,-5,.2,-3.6,g,0,16));for(let i=0;i<26;i++){const a=i*2.4,r=Math.sqrt(i/26)*2.3;inst('blatt',c.x0-5+Math.cos(a)*r,.22,c.z0-3.6+Math.sin(a)*r,.07,.5,.05,STROH,a,1.45,0)}
  tun(-5.6,-3.4,.7,0,'jubelt',g,-.12,{frau:false});tun(-4.1,-4.2,-.9,2,'jubelt',g,-.12,{frau:false});c.K(-5,-3.6,3);
  /* Ziegel in Reihen zum Trocknen */
  for(let i=0;i<8;i++)for(let j=0;j<5;j++)inst('box',c.x0+.2+i*.95,.2,c.z0-6.8+j*1.15,.7,.34,.45,[0xb88454,0xa8744a,0xc89460][(i+j)%3],((i*j)%3-1)*.06,0,0,'a');c.S(1.9,-4.5,3.9,5.4);c.S(5.5,-4.5,3.3,5.4);
  leute(c,[[-.8,-.8,-.4,4,'knetet'],[3.6,-.9,.3,6,'knetet']]);box(1.1,.2,.7,HOLZ,-.8,.12,.2,g);
  /* Stapel fertiger Ziegel */
  [[-7,3],[7,1.6]].forEach((p,j)=>{for(let y=0;y<4;y++)for(let i=0;i<4-y*.5;i++)inst('box',c.x0+p[0]-1+i*.75+y*.18,.22+y*.38,c.z0+p[1],.66,.34,1.1,[0xb88454,0xc89460][(i+y)%2],0,0,0,'a');c.S(p[0]+.1,p[1],3.1,1.3)});
  standTier(c,esel(g,1,1,0),5.6,5,2.5,0,1);strohhaufen(g,-8,-8,1.2);c.K(-8,-8,1.5);leute(c,[[-3,3.4,1.2,1,'giesst'],[2.4,2.8,-.7,3,'traegt']]);
  for(let i=0;i<3;i++){krug(g,-2+i*.8,-8.4,1,TON3)}c.S(-1.2,-8.4,2.6,.9);akazie(c.x0+9.6,c.z0-8,4.8)},{zu:[0,6],platz:11,farbe:0xbc9064})}
function ortBildhauer(){O('Bildhauerwerkstatt',(c,g)=>{
  koenigStatue(c,-4.8,-5.4,.25,1.35,0x8a8480);koenigStatue(c,4.6,-5.8,-.3,1,0xd8c8a4);
  const k=katzenStatue(c,0,-5.6,-1.57,1.2);
  /* großer Kopf in Arbeit mit Gerüst */
  const h=grp(-5.8,0,1,g);box(2.2,.6,2.2,STEIN2,0,.3,0,h,true);sph(1.05,0xd0b890,0,1.55,0,h,1,1.1,1).castShadow=true;box(.8,1.3,.9,STEIN3,-.9,1.35,0,h,true);[-1,1].forEach(q=>sph(.14,0x8a7458,q*.36+.1,1.75,.95,h));cone(.17,.4,0xc0a880,.1,1.45,1.05,h);box(.5,.1,.14,0x9a8464,.1,1.08,.95,h);c.S(-5.8,1,2.4,2.4);
  [-1,1].forEach(q=>cyl(.09,3,HOLZ2,-7.4,1.5,1+q*1.1,g,true));box(.25,.14,2.5,HOLZ,-7.4,2.2,1,g);c.S(-7.4,1,.4,2.5);
  [[5.6,.4],[6.8,2.2],[3.4,-1.6],[-1.8,-1.8]].forEach((p,i)=>{box(1.3,.9+(i%2)*.4,1.1,[STEIN3,0xd89a78,STEIN][i%3],p[0],.5+(i%2)*.2,p[1],g,true).rotation.y=i*.5;c.K(p[0],p[1],.85)});
  tun(-4,2.6,-2.3,2,'knetet',g,0,{frau:false});c.K(-4,2.6,.5);leute(c,[[3.4,-.2,3.1,4,'knetet'],[.4,-3.6,3.14,6,'winkt'],[5.4,4.8,-2.4,1,'zieht']]);
  for(let i=0;i<60;i++){const a=i*2.39,r=Math.sqrt(i/60)*8;inst('okta',c.x0+Math.cos(a)*r,.07,c.z0+Math.sin(a)*r*.8,.12,.09,.1,STEIN3,a)}
  schlitten(g,5.8,-2.2,.3,0);c.S(5.8,-2.2,3.4,2,.3);dattel(c.x0-9.4,c.z0-3,6.2);akazie(c.x0+9.6,c.z0-3.6,4.4)},{zu:[0,6],platz:10.6,farbe:0xd4b488})}
function ortKraeuter(){O('Heilkräutergarten',(c,g)=>{
  const F=[0x8a6ad8,0xf0d040,0xffffff,0xe86a9a,0x5a9ae8,0xf08a30];
  [[-5.8,4.6],[0,6.2],[5.8,4.6],[-6.4,-1.2],[6.4,-1.2],[0,1.4]].forEach((p,k)=>{cyl(1.9,.34,LEHM2,p[0],.17,p[1],g,true);cyl(1.65,.12,SCHLAMM,p[0],.38,p[1],g);c.K(p[0],p[1],2);for(let i=0;i<18;i++){const a=i*2.39,r=Math.sqrt((i+.5)/18)*1.5,x=c.x0+p[0]+Math.cos(a)*r,z=c.z0+p[1]+Math.sin(a)*r;
    if(k%3===0){inst('blatt',x,.7,z,.16,.7,.16,0x5a9a54,i);inst('okta',x,1.12,z,.15,.26,.15,F[k],i)}else if(k%3===1){inst('kugel',x,.58,z,.32,.24,.32,i%2?0x6ab04a:0x8ac45a,i,0,0,'n');if(i%3===0)bluete(x,z,F[k],.4)}else{inst('blatt',x,.62,z,.3,.55,.1,0x3c8c40,i,.35,.2);if(i%2)inst('okta',x+.1,.95,z,.12,.1,.12,F[k],i)}}});
  /* Trockengestell mit Kräuterbündeln, Mörsertisch */
  [-2.2,2.2].forEach(u=>cyl(.1,2.6,HOLZ2,u,1.3,-3.4,g,true));rohr(g,[-2.3,2.5,-3.4],[2.3,2.5,-3.4],.07,HOLZ3);for(let i=0;i<7;i++){cone(.26,.8,[0x6a8a3a,0x8aa850,0x9a8a4a][i%3],-1.8+i*.6,1.98,-3.4,g);sph(.1,F[i%6],-1.8+i*.6,1.62,-3.4,g)}c.S(0,-3.4,4.7,.4);
  tisch(g,-5,-5.4,2.4,1.2,.8);cyl(.3,.35,STEIN2,-5.6,1.05,-5.4,g);rohr(g,[-5.6,1.1,-5.4],[-5.3,1.55,-5.3],.07,HOLZ);for(let i=0;i<3;i++)krug(g,-4.9+i*.42,-5.4,.35,[TON,0x3a8a9a,TON3][i],.86);c.S(-5,-5.4,2.5,1.3);leute(c,[[-5,-6.9,0,3,'knetet'],[3,3.4,1.3,5,'giesst'],[4.4,-5,-2.4,7,'winkt']]);
  lehmmauer(c,[[-2.8,-9],[-7.6,-7.8],[-10,-3],[-9.8,4],[-5.8,8.6],[0,9.8],[5.8,8.6],[9.8,4],[10,-3],[7.6,-7.8],[2.8,-9]],.7);dattel(c.x0+9.8,c.z0-8,6);tamariske(c.x0-9.6,c.z0-8.4,1.2)},{zu:[0,-9.5],platz:10.6,farbe:0xc8b084})}
/* ==================== Orte: Nilufer ==================== */
/* Fischernetz zwischen zwei Stangen */
function netzG(c,x,z,rot){const g=grp(x,0,z,c.g);g.rotation.y=rot||0;[-1.8,1.8].forEach(u=>cyl(.09,2.5,HOLZ2,u,1.25,0,g,true));for(let i=0;i<5;i++)rohr(g,[-1.8,.9+i*.36,0],[1.8,.75+i*.36,0],.018,0x9a8a64);for(let i=0;i<11;i++)rohr(g,[-1.6+i*.32,.8,0],[-1.6+i*.32,2.3,0],.015,0x9a8a64);for(let i=0;i<4;i++)sph(.13,TON3,-1.2+i*.8,.78,0,g);c.S(x,z,3.8,.3,rot||0)}
function fischM(g,x,y,z,s,k){const f=[0xa8bcc8,0xc8a070,0x8ab0a0][k%3];sph(.22,f,x,y,z,g,.55,1.7,.4);cone(.17,.24,dk(f,.8),x,y+.45,z,g).rotation.x=Math.PI;sph(.045,DUNKEL,x+.05,y-.24,z+.08,g)}
/* vertäutes Boot (liegt still) */
function bootFest(g,x,z,rot,k,y){const b=segelboot(k);b.position.set(x,y||0,z);b.rotation.y=rot;g.add(b);return b}
function ortParktorNil(){O('Parktor mit Anlegesteg',(c,g)=>{
  /* großes Eingangstor aus zwei Türmen mit Holzbalken und Fahnen: man geht hindurch zum Steg am Nil */
  const t=grp(0,0,0,g);[-4.6,4.6].forEach((u,i)=>{pylon(t,u,-2.6,3.2,2.4,6.6,0xe0c494);cyl(.11,2.4,HOLZ2,u,8,-2.6,t);box(1.3,.75,.07,i?BLAUW:ROTW,u+.72,8.8,-2.6,t);wandbild(t,u,2.6,-1.25,0,1.7,2,i*2+3)});
  box(6.6,.8,.9,HOLZ2,0,5.5,-2.6,t,true);box(7,.22,1.1,GOLD,0,6,-2.6,t);box(5,.5,.12,TUERKIS,0,5.5,-2.1,t);for(let i=0;i<7;i++)zeichen(t,-2.1+i*.7,5.5,-2,i,KALK,.9);[-1.9,1.9].forEach(u=>box(1,1.5,.06,u<0?ROTW:TUERKIS,u,4.35,-2.2,t));c.V.push([t,{f:.28}]);c.S(-4.6,-2.6,3.3,2.5);c.S(4.6,-2.6,3.3,2.5);
  /* Poller und Gepäck am Beginn des Stegs, vertäutes Boot daneben */
  [-1,1].forEach(s=>{const v=STEG.z+s*4.3-c.z0;[9,11.4].forEach(u=>{cyl(.26,1.3,HOLZ3,u,.65,v,g,true);sph(.3,GOLD,u,1.4,v,g,1,.6,1);c.K(u,v,.35)});rohr(g,[9,1.15,v],[11.4,1.15,v],.05,0xc8a878)});wimpel(c.x0+9.4,c.z0-1.4,5,BLAUW,LEINEN);
  const p=sonnendach(c,-7.4,5.2,3.8,2.6,2.9,TUERKIS,LEINEN,.5);tisch(g,-7.4,5,2.4,1,.85);for(let i=0;i<3;i++)krug(g,-8.1+i*.7,5,.55,[TON,0x3a8a9a,TON3][i],.92);c.S(-7.4,5,2.5,1.2,.5);tun(-8.2,3.4,.5,3,'winkt',g);c.K(-8.2,3.4,.5);
  [[-6.6,-7],[-4.8,-7.6],[6.2,-7]].forEach((q,i)=>{sack(g,q[0],q[1],1.2);korb(g,q[0]+.9,q[1]+.7,1,[KORN,0x4c9830,0xc86a1c][i]);c.K(q[0]+.4,q[1]+.3,1)});
  leute(c,[[2.2,-6,-.4,5,'traegt'],[7.2,1.6,1.5,2,'winkt'],[6.4,-3.4,1.2,6,'zieht']]);standTier(c,esel(g,0,1,1),-10,.6,1.8,0,.95);
  const bz=STEG.z+8.4,bx=nilX(bz)-3;const bb=bootFest(scene,bx,bz,1.9,1,-.05);vmVerschm(bb);
  palme(c.x0-10,c.z0-5,6.4);tamariske(c.x0+1,c.z0+10,1.2)},{zu:[0,-7],platz:10,farbe:0xd8bc88})}
function ortHafen(){O('Bootshafen',(c,g)=>{
  lehmhaus(c,4.4,-7,6,4,3.6,0,2,{tx:-1.4,markise:1,verdeck:0});
  /* Boote am Ufer vertäut, mit Pfosten und Leinen */
  [-9,.5,9.5].forEach((v,i)=>{const z=c.z0+v,x=nilX(z)+3.6,b=bootFest(scene,x,z,1.57+(i-1)*.2,i,-.05);vmVerschm(b);const bx=nilX(z)+9.4-c.x0;cyl(.24,1.4,HOLZ3,bx,.7,v,g,true);c.K(bx,v,.3);rohr(g,[bx,1.2,v],[x-c.x0+1,.7,v+.6],.03,0xc8a878)});
  /* Holzkran, der Lasten schwenkt */
  cyl(.8,.5,STEIN2,-6.4,.25,4.6,g,true);cyl(.22,4.4,HOLZ2,-6.4,2.2,4.6,g,true);c.K(-6.4,4.6,.9);const a=grp(-6.4,4.3,4.6,g);rohr(a,[1.2,-.5,0],[-4,.7,0],.14,HOLZ);box(.8,.8,.8,STEIN2,1.4,-.7,0,a);rohr(a,[-3.9,.65,0],[-3.9,-1.6,0],.03,0xc8a878);sack(a,-3.9,0,1.2,-2.7);ohneSchatten(a);vm(a);leben(a,t=>{a.rotation.y=Math.sin(t*.35)*1.1},0);
  /* Ladung */
  [[-2,-3.6],[-.4,-4.2],[-1.4,-2]].forEach((q,i)=>{box(1.4,1,1.2,[HOLZ,HELLHOLZ,HOLZ2][i],q[0],.5,q[1],g,true);box(1.45,.14,1.25,HOLZ3,q[0],.85,q[1],g);c.K(q[0],q[1],.85)});
  for(let i=0;i<5;i++)krug(g,1+i*.85,5.6+(i%2)*.5,1.1,i%2?TON3:TON);c.S(2.7,5.8,4.4,1.4);[[4,-1.6],[-3.4,7.6]].forEach(q=>{liegend(ring(.6,.18,0xc8a878,q[0],.2,q[1],g,0,12));liegend(ring(.34,.15,0xb89868,q[0],.4,q[1],g,0,10));c.K(q[0],q[1],.8)});
  leute(c,[[-3.6,.6,1.5,2,'zieht'],[1.4,-1,-1.4,4,'traegt'],[2.6,2.6,1.9,0,'traegt'],[6.4,2,-.8,5,'winkt']]);netzG(c,8.4,6.4,-.7);
  wimpel(c.x0-3,c.z0-9.4,5.4,BLAUW,LEINEN);dattel(c.x0+10,c.z0-2,6.6);dattel(c.x0+.6,c.z0+10.4,5.6)},{zu:[9,2],platz:10.4,farbe:0xd4bc8c})}
/* Papyrusboot: gebündelte Rohre, Enden hochgebogen */
function papyrusBoot(g,x,y,z,rot,L,fertig){const q=grp(x,y,z,g);q.rotation.y=rot||0;const F=[0xd8bc58,0xc4a844,0xe4cc6c];[[0,0,0],[0,.12,.42],[0,.12,-.42],[0,.34,.7],[0,.34,-.7]].slice(0,fertig?5:3).forEach((o,i)=>loft(q,[[-L/2-.6,o[1]+1.3,o[2]*.15,.1],[-L/2+.5,o[1]+.45,o[2]*.5,.22],[-L*.2,o[1]+.25,o[2],.3],[L*.2,o[1]+.25,o[2],.3],[L/2-.5,o[1]+.45,o[2]*.5,.22],[L/2+.6,o[1]+1.2,o[2]*.15,.1]],F[i%3],null,{seg:6,teil:3}));
  [-.28,0,.28].forEach(u=>box(.18,.12,fertig?1.7:1.3,0x8a5a28,u*L,fertig?.66:.56,0,q));return q}
function ortWerft(){O('Papyrusboot-Werft',(c,g)=>{
  [[-4.4,.6,1.45,6,0],[2.6,-2.2,1.75,7,1]].forEach(p=>{[-1.6,1.6].forEach(u=>{const bx=p[0]+Math.cos(p[2])*u,bz=p[1]-Math.sin(p[2])*u;box(2.2,.2,.3,HOLZ2,bx,.75,bz,g).rotation.y=p[2];[-.8,.8].forEach(v=>box(.18,.75,.2,HOLZ2,bx+Math.sin(p[2])*v,.37,bz+Math.cos(p[2])*v,g))});papyrusBoot(g,p[0],.75,p[1],p[2],p[3],p[4]);const cs=Math.cos(p[2]),sn=Math.sin(p[2]);for(let u=-p[3]/2;u<=p[3]/2;u+=1.2)c.K(p[0]+u*cs,p[1]-u*sn,1)});
  leute(c,[[-6.6,.2,1.6,0,'knetet'],[-2.2,2,-1.5,2,'knetet'],[.4,-1.4,1.7,4,'zieht'],[5,-3,-1.7,6,'knetet'],[-1.6,7,.4,3,'traegt']]);
  for(let i=0;i<5;i++){const q=grp(6.6+(i%2)*.9,0,1.4+i*1.15,g);q.rotation.y=.2*i;for(let j=0;j<5;j++){const m=cyl(.12,2.8,j%2?0x74b83c:0x9cb844,0,.16+(j>2?.22:0),(j%3-1)*.22,q);m.rotation.z=Math.PI/2}box(.12,.55,.8,0xc8a878,0,.28,0,q)}c.S(7,3.7,3.2,5.8);
  papyrusBoot(g,-6.4,.1,6.4,.35,4.6,1);c.S(-6.4,6.4,5.8,2,.35);
  sonnendach(c,-6.6,-6.4,3.4,2.4,2.6,0x6a9c34,0xc4a04c,0);matte(g,-6.6,-6.4,2.6,1.6,0xd8b058);tun(-6.9,-6.5,.4,5,'sitzt',g);c.K(-6.6,-6.4,1);
  for(let i=0;i<12;i++){const z=c.z0-8+i*1.6,x=c.x0+10+(i%3);if(wasserAbstand(x,z)>.6)papyrus(x,z,1.7+(i%3)*.4,3)}dattel(c.x0+3,c.z0+10.4,6.2)},{zu:[0,-8],platz:10.6,farbe:0xc8b474})}
function ortFischer(){O('Fischerplatz',(c,g)=>{
  /* Trockengestelle mit Fischen */
  [[2,-6],[6,.6]].forEach((p,j)=>{const q=grp(p[0],0,p[1],g);q.rotation.y=j?1.57:0;[-2,2].forEach(u=>cyl(.1,2.7,HOLZ2,u,1.35,0,q,true));[1.6,2.6].forEach(y=>{rohr(q,[-2.1,y,0],[2.1,y,0],.06,HOLZ3);for(let i=0;i<7;i++)fischM(q,-1.65+i*.55,y-.5,0,1,i+j)});c.S(p[0],p[1],j?.4:4.3,j?4.3:.4)});
  netzG(c,-1.4,8.4,.2);netzG(c,7.8,-3.6,1.4);
  /* ans Ufer gezogene Boote */
  papyrusBoot(g,5.4,.05,7,-.6,4.6,1);c.S(5.4,7,5.8,2,-.6);
  [[2.2,2.2],[3.2,3],[-3.4,-5.4]].forEach((p,i)=>{korb(g,p[0],p[1],1.3,null);for(let j=0;j<5;j++){const m=sph(.14,[0xa8bcc8,0xc8a070][j%2],p[0]+Math.cos(j*1.3)*.25,.72,p[1]+Math.sin(j*1.3)*.25,g,2.2,.6,.8);m.rotation.y=j}c.K(p[0],p[1],.7)});
  lehmhaus(c,-6.6,4.6,4,3.2,2.9,1.2,4,{verdeck:0});
  matte(g,-1,.4,2.4,1.8,0xd4b060);tun(-1.2,.2,1,2,'sitzt',g,0,{frau:false});c.K(-1,.4,.9);leute(c,[[3.6,-3.8,.3,4,'knetet'],[1.2,4.6,-.9,6,'traegt'],[8,4,1.5,0,'zieht']]);
  katze(g,3.9,0,1.4,-.3,.65,{f:0xd89048});katze(g,-2.6,0,-3,-1.8,.55,{f:0x3c3430,h:0xf0e8dc});c.K(3.9,1.4,.4);c.K(-2.6,-3,.4);
  for(let i=0;i<14;i++){const z=c.z0-9+i*1.5,x=c.x0+10.4+(i%3)*.7;if(wasserAbstand(x,z)>.6)(i%2?papyrus(x,z,1.4+(i%3)*.4,3):schilf(x,z,1))}dattel(c.x0-9.8,c.z0+8,6.4)},{zu:[-6,-4],platz:10,farbe:0xd0bc80})}
function ortDickicht(){O('Papyrusdickicht',(c,g)=>{
  scheibeW(11.6,.03,0x6a9c34,c.x0,.028,c.z0,scene);
  tuempelO(c,-4.6,-.4,5.6,7.4,{rand:0x6a7a34,f:0x3a98a0,t:0x2a7c88});tuempelO(c,4.6,-7,3.6,2.8,{rand:0x6a7a34,f:0x3a98a0});
  /* dichter Papyrus rings um das Wasser, der Zugang von Osten bleibt frei */
  for(let i=0;i<46;i++){const a=i/46*6.283,x=-4.6+Math.cos(a)*(6.6+(i%3)*.8),z=-.4+Math.sin(a)*(8.4+(i%3)*.8);if(x>3.4&&Math.abs(z)<4)continue;if(Math.hypot(x,z)>11.8)continue;papyrus(c.x0+x,c.z0+z,2+(i%4)*.6,3+(i%2));if(i%3===0)c.K(x,z,.7)}
  [[-7.6,-3],[-2.6,3.6],[-8,3],[-1.4,-4.6],[5.6,-7.4]].forEach((p,i)=>{papyrus(c.x0+p[0],c.z0+p[1],2.4,5);lotos(g,p[0]+1.1,p[1]+.8,i+1,.16)});
  for(let i=0;i<12;i++){const a=i*2.39,r=1+Math.sqrt(i/12)*4;lotos(g,-4.6+Math.cos(a)*r*.8,-.4+Math.sin(a)*r,i,.14)}
  /* Kind im Schilfboot, Ibisse im flachen Wasser, Frosch */
  const b=grp(-4.6,-.1,.4,g);papyrusBoot(b,0,0,0,0,3,1);const m=mensch(b,3,{s:.8});m.g.position.set(0,.1,0);m.g.rotation.y=1.57;m.bl.rotation.x=m.br.rotation.x=-1.4;ohneSchatten(b);vm(b);leben(b,t=>{b.position.set(-4.6+Math.sin(t*.2)*1.4,-.1+Math.sin(t*1.7)*.04,.4+Math.cos(t*.16)*2);b.rotation.y=Math.sin(t*.2)*.8},0);
  [[-6.8,-5,.4],[-1.8,5,2.4],[6,-6,3.8]].forEach(p=>{const v=vogel(g,'ibis',1);v.g.position.set(p[0],-.25,p[1]);v.g.rotation.y=p[2];vm(v.kopf);vm(v.g,v.kopf);leben(v.g,t=>{v.kopf.rotation.z=-Math.max(0,Math.sin(t*.8+p[0]))*.9},0)});
  const fr=grp(-6.2,.14,2.6,g);sph(.28,0x62b030,0,.22,0,fr,1.3,.8,1.1);sph(.18,0x62b030,.3,.36,0,fr);[-1,1].forEach(s=>{sph(.08,0xffffff,.38,.5,s*.11,fr);sph(.045,DUNKEL,.43,.51,s*.11,fr);sph(.14,0x4a8a24,-.12,.1,s*.28,fr,1.6,.6,.8)});vm(fr);leben(fr,t=>{const u=(t*.25)%1;fr.position.y=.14+(u<.16?Math.sin(u/.16*3.14)*.8:0)},0);
  matte(g,5.2,1.6,3,2.2,0xd8b058,.3);leute(c,[[4.8,2.2,-1.9,1,'sitzt'],[6.8,-1.8,-1.4,4,'winkt'],[2.6,6.8,2.5,6,'knetet']]);korb(g,6.6,3.6,1.1,0x6aa832);c.K(6.6,3.6,.6);dattel(c.x0+4,c.z0+9.6,6)},{zu:[8,0],platz:0})}
/* Nilpferd: runder Leib, breites Maul, kleine Ohren, vier kurze Beine */
function nilpferd(par,s){const g=grp(0,0,0,par),F=0x8a7a8c,D=0x74647a,R=0xd89aa0;sph(1,F,-.2,1.05,0,g,1.65,.95,1.05).castShadow=true;sph(.8,R,-.2,.66,0,g,1.5,.55,.95);[[-1,1],[-1,-1],[.7,1],[.7,-1]].forEach(p=>{cyl(.33,.85,F,p[0],.42,p[1]*.6,g,true);for(let i=-1;i<=1;i++)sph(.08,0xf0e0d8,p[0]+.3,.08,p[1]*.6+i*.16,g)});sph(.12,D,-1.85,1.2,0,g,1,1.6,1);
  const k=grp(1.45,1.25,0,g);sph(.66,F,.1,.1,0,k,1,.95,1).castShadow=true;sph(.55,F,.82,-.16,0,k,1.15,.82,1.18).castShadow=true;sph(.48,R,.88,-.38,0,k,1.1,.5,1.1);[-1,1].forEach(q=>{sph(.15,D,1.28,.2,q*.28,k);sph(.07,DUNKEL,1.4,.24,q*.28,k);sph(.19,F,.42,.66,q*.36,k);sph(.12,0xffffff,.55,.68,q*.38,k);sph(.07,DUNKEL,.64,.69,q*.4,k);sph(.18,F,-.12,.72,q*.46,k,.6,1.2,1);sph(.09,R,-.04,.74,q*.46,k,.6,1.2,1);box(.12,.2,.14,0xfff8e8,1.3,-.38,q*.3,k)});g.scale.setScalar(s||1);return{g,kopf:k}}
function ortNilpferd(){O('Nilpferd-Bucht',(c,g)=>{
  tuempelO(c,-6.6,0,6.8,9,{rand:0xc4a86c,f:0x3f9ec8,t:0x2f86b8});
  [[-8,-4,.5,1],[-5,2.4,-.4,1.15],[-8.6,4.8,.9,.9],[-4.2,-3.2,.2,.55]].forEach((p,i)=>{const t=nilpferd(g,p[3]);t.g.position.set(p[0],-.85*p[3],p[1]);t.g.rotation.y=p[2];ohneSchatten(t.g);vm(t.kopf);vm(t.g,t.kopf);const ph=i*1.7;leben(t.g,u=>{t.g.position.y=(-.82+Math.sin(u*.5+ph)*.3)*p[3];t.kopf.rotation.z=Math.max(0,Math.sin(u*.37+ph*2))*.35},0);liegend(ring(1.5*p[3],.07,0xa8dcec,p[0],.1,p[1],g,0,16))});
  const m=nilpferd(g,1.05);standTier(c,m,3,-6.4,.7,.35,1.5);
  /* Aussichtsstelle mit Seil */
  const P=[];for(let i=0;i<=8;i++){const a=-1.15+i*2.3/8;P.push([-6.6+Math.cos(a)*8.6,Math.sin(a)*10])}schilfzaun(c,P);
  sonnendach(c,6,5.6,3.4,2.4,2.7,TUERKIS,LEINEN,-.5);bank(g,6,5.6,-.5);c.S(6,5.6,2.4,.9,-.5);leute(c,[[3.8,.8,-1.6,2,'winkt'],[4,3,-1.9,5,'winkt',0,{s:.82}],[7,-2,-1.4,4,'traegt']]);
  for(let i=0;i<20;i++){const a=1.4+i*.18,x=-6.6+Math.cos(a)*8.2,z=Math.sin(a)*10.4;if(i%2)papyrus(c.x0+x,c.z0+z,1.6+(i%3)*.5,3);else schilf(c.x0+x,c.z0+z,1.2)}
  for(let i=0;i<7;i++)lotos(g,-11+(i%3)*1.2,-5+i*1.8,i,.14);dattel(c.x0+9.6,c.z0-7,6.4);dattel(c.x0+9.4,c.z0+9,5.8)},{zu:[8,2],platz:10,farbe:0xc8b478})}
/* Krokodil: flach und lang, gezackter Rücken, lange Schnauze, vier Beine */
function krokodil(par,s){const g=grp(0,0,0,par),F=0x5a8a3a,D=0x3f6a2a,B=0xd8d890;sph(.7,F,0,.55,0,g,1.9,.55,.85).castShadow=true;sph(.6,B,0,.4,0,g,1.9,.4,.8);
  const schwanz=grp(-1.25,.5,0,g);loft(schwanz,[[0,0,0,.34,.42],[-.8,-.12,0,.24,.28],[-1.6,-.22,.2,.14,.16],[-2.3,-.28,.55,.04]],F,B,{seg:7,teil:2});for(let i=0;i<5;i++)cone(.11,.24,D,-.25-i*.36,.34-i*.1,i*i*.022,schwanz);
  for(let i=0;i<6;i++)[-1,1].forEach(q=>cone(.1,.22,D,-1+i*.38,.98-Math.abs(i-2.5)*.03,q*.2,g));
  [[-.75,1],[-.75,-1],[.7,1],[.7,-1]].forEach(p=>{rohr(g,[p[0],.5,p[1]*.45],[p[0]+.12,.28,p[1]*.85],.16,F);rohr(g,[p[0]+.12,.28,p[1]*.85],[p[0]+.2,.08,p[1]*.9],.12,F);for(let i=-1;i<=1;i++)sph(.07,D,p[0]+.42,.06,p[1]*.9+i*.12,g,1.4,.7,.8)});
  const k=grp(1.25,.62,0,g);sph(.42,F,.1,.04,0,k,1.2,.72,1);box(1.25,.2,.46,F,.95,0,0,k,true);sph(.23,F,1.58,.02,0,k,1,.55,1.05);box(1.2,.1,.4,B,.95,-.17,0,k);[-1,1].forEach(q=>{for(let i=0;i<5;i++)cone(.045,.11,0xfffdf0,.6+i*.23,-.1,q*.22,k).rotation.x=Math.PI;sph(.17,F,.18,.34,q*.24,k);sph(.11,0xfff8c0,.28,.38,q*.26,k);sph(.055,DUNKEL,.36,.39,q*.28,k);sph(.06,D,1.66,.14,q*.1,k)});g.scale.setScalar(s||1);return{g,kopf:k,schwanz}}
function ortKrokodil(){O('Krokodil-Sandbank',(c,g)=>{
  tuempelO(c,-3.4,0,9,8.8,{rand:0xc4a86c,f:0x3f9ec8,t:0x3490c0});
  /* Sandbank mitten im Wasser */
  const sb=teilG(gScheibe,0xf0d894,-3.2,.12,.2,5.6,.12,4.6,g);sb.receiveShadow=true;teilG(gScheibe,SAND3,-3.6,.16,0,3.6,.12,2.8,g);
  [[-4.6,-1.8,.35,1.15],[-2,2,2.7,1],[-.6,-1,-1.1,.7],[-6.4,1.6,4.4,.55]].forEach((p,i)=>{const t=krokodil(g,p[3]);t.g.position.set(p[0],.18,p[1]);t.g.rotation.y=p[2];ohneSchatten(t.g);vm(t.kopf);vm(t.schwanz);vm(t.g,t.kopf,t.schwanz);const ph=i*2.1;leben(t.g,u=>{t.kopf.rotation.z=Math.max(0,Math.sin(u*.45+ph))*.28;t.schwanz.rotation.y=Math.sin(u*.8+ph)*.22},0)});
  /* kleiner Vogel am Ufer der Sandbank */
  const v=vogel(g,'ibis',.6);v.g.position.set(-7.2,.15,-2.6);v.g.rotation.y=-.4;vm(v.kopf);vm(v.g,v.kopf);leben(v.g,t=>{v.kopf.rotation.z=-Math.max(0,Math.sin(t*1.3))*.9},0);
  const P=[];for(let i=0;i<=8;i++){const a=-1.1+i*2.2/8;P.push([-3.4+Math.cos(a)*10.6,Math.sin(a)*10])}schilfzaun(c,P);
  leute(c,[[9,-3,-1.5,3,'winkt'],[9.4,3.4,-1.8,0,'winkt',0,{s:.82}]]);bank(g,9.6,6.6,-1.2);c.S(9.6,6.6,.9,2.4,.35);
  for(let i=0;i<26;i++){const a=1.3+i*.15,x=-3.4+Math.cos(a)*10.4,z=Math.sin(a)*10.2;if(wasserAbstand(c.x0+x,c.z0+z)<.5)continue;if(i%2)papyrus(c.x0+x,c.z0+z,1.5+(i%3)*.5,3);else schilf(c.x0+x,c.z0+z,1.1)}
  [[8,-8],[5,9.4]].forEach(p=>dattel(c.x0+p[0],c.z0+p[1],6));stein(c.x0+8.6,c.z0-5.6,.9)},{zu:[10,1],platz:0})}
function ortNilmesser(){O('Nilmesser',(c,g)=>{
  /* gemauerter Schacht mit Wasser, Stufen hinunter und einer Messsäule mit Marken */
  [-1,1].forEach(s=>{box(1.2,.3,10,STEIN3,s*4.4,.12,-2.4,g);});box(7.6,.3,1.2,STEIN3,0,.12,-6.8,g);box(7.6,.3,2.2,STEIN3,0,.12,1.7,g);becken(c,0,-2.8,6,6,STEIN);
  for(let i=0;i<3;i++)box(2.6-i*.3,.12,.5,[STEIN,STEIN3][i%2],0,.36-i*.09,.1-i*.5,g,true);
  cyl(.55,.5,STEIN2,0,.35,-3.4,g,true);cyl(.34,6,KALK,0,3.4,-3.4,g,true);for(let i=0;i<14;i++){const y=.8+i*.38,l=i%5===0;box(l?.84:.56,.07,l?.84:.56,l?ROTW:DUNKEL,0,y,-3.4,g)}cyl(.46,.25,GOLD,0,6.5,-3.4,g);sph(.28,GOLD,0,6.9,-3.4,g);
  [-4.6,4.6].forEach(u=>[-7,1.4].forEach(v=>{saeuleE(g,u,v,3,.34,0);c.K(u,v,.55)}));[-4.6,4.6].forEach(u=>box(.5,.3,8.8,STEIN3,u,3.85,-2.8,g,true));
  [-1,1].forEach(s=>{box(.7,1.4,6.6,LEHM3,s*3.7,.7,-2.8,g,true);wandbild(g,s*4.1,1.1,-2.8,s*1.5708,3.2,1.3,s+2);c.S(s*3.9,-2.8,.9,6.8)});
  matte(g,-2.4,3.6,2,1.5,0xd4b060);tun(-2.4,3.8,2.8,0,'sitzt',g,0,{frau:false,tuch:true});box(.7,.06,.5,0xeedfae,-2.2,.55,3,g);c.K(-2.4,3.6,.8);leute(c,[[2.6,3,3.4,2,'winkt'],[6.8,-5,-1.2,5,'traegt']]);
  krug(g,3.8,4.4,1.2,TON);krug(g,4.8,3.8,.9,TON3);c.K(4.2,4.2,.9);for(let i=0;i<10;i++){const z=c.z0-9+i*2,x=c.x0+9+(i%2);if(wasserAbstand(x,z)>.6)papyrus(x,z,1.5+(i%3)*.4,3)}dattel(c.x0-8.6,c.z0-5,6.6);dattel(c.x0-3,c.z0-10.6,5.8)},{zu:[-5,5],platz:9.6,farbe:0xd0c098})}
ORTBAU.push(ortToepferei,ortWeberei,ortPapyrus,ortSchreiber,ortGold,ortZiegel,ortBildhauer,ortKraeuter,ortParktorNil,ortHafen,ortWerft,ortFischer,ortDickicht,ortNilpferd,ortKrokodil,ortNilmesser);
/* ==================== Orte: Tempel und Palast ==================== */
function ortSphinxAllee(){O('Sphinx-Allee',(c,g)=>{
  box(5.4,.06,19,0xe0c898,0,.05,-.5,g);for(let i=0;i<9;i++)box(5.2,.02,.12,0xc4a874,0,.09,-9+i*2.1,g);
  [-7.4,-2.6,2.2,7].forEach((v,i)=>{[-1,1].forEach(s=>{sphinx(c,s*6.2,v,-s*1.5708,.74,{f:i%2?0xdcb478:0xd0a870});if(s<0||i<3)tamariske(c.x0+s*9.8,c.z0+v+2.4,.7,false)})});
  [-1,1].forEach(s=>{obelisk(g,s*3.9,-10.4,4.6);c.K(s*3.9,-10.4,.8);wimpel(c.x0+s*3.8,c.z0+9.6,4.4,s<0?ROTW:TUERKIS,GELBW);flamme(g,s*3.4,1.7,-.2);c.K(s*3.4,-.2,.4);
    [-9,-4.8,4.6,9].forEach((v,i)=>{if(s<0||i<3)dattel(c.x0+s*9.4,c.z0+v,5.4+(i%3)*.7)})});
  leute(c,[[1.4,-4.6,-.2,1,'traegt'],[-1.6,4,2.9,4,'winkt']])},{zu:[0,11],platz:11,farbe:0xd4bc90})}
function ortObelisken(){O('Obelisken-Platz',(c,g)=>{
  scheibeW(10.6,.05,0xe4d4b0,c.x0,.026,c.z0,scene);liegend(ring(10.2,.2,TUERKIS,0,.08,0,g,0,40));liegend(ring(6,.14,GOLD,0,.08,0,g,0,30));
  [-4.4,4.4].forEach(u=>{const q=grp(0,0,0,g);obelisk(q,u,-3.2,10.5);c.S(u,-3.2,2.7,2.7);c.V.push([q,{f:.35}])});
  /* Sonnenuhr: Stab und Schattenmarken */
  cyl(1.7,.4,STEIN3,0,.2,2.6,g,true);cone(.18,2,GOLD,0,1.4,2.6,g);for(let i=0;i<12;i++){const a=i*.524;box(.18,.08,.5,DUNKEL,Math.sin(a)*1.35,.43,2.6+Math.cos(a)*1.35,g).rotation.y=a}c.K(0,2.6,1.75);
  /* Leute richten mit Seilen einen kleinen Pfeiler auf */
  const p=grp(5.6,0,4.6,g);p.rotation.z=.55;box(.7,4,.7,0xd89a78,0,2,0,p,true);cone(.5,.7,GOLD,0,4.35,0,p);c.K(5.6,4.6,.8);box(1.6,.4,1.4,STEIN2,5.8,.2,4.6,g);rohr(g,[3.4,3.4,4.6],[-.2,1.1,6.8],.03,0xc8a878);rohr(g,[3.4,3.4,4.8],[1,1.1,8.2],.03,0xc8a878);leute(c,[[-.6,7,1.9,2,'zieht'],[.8,8.6,2.5,4,'zieht'],[7.8,6.4,-2.3,6,'knetet'],[-5.6,4,1,3,'winkt']]);
  [[-7.4,-6],[7.4,-6],[-8.6,1.6],[8.8,-.6]].forEach((q,i)=>{flamme(g,q[0],1.9,q[1]);c.K(q[0],q[1],.4)});katzenStatue(c,-7,6.4,-.7,1);
  for(let i=0;i<30;i++){const a=i*.21+.1,x=c.x0+Math.cos(a)*11.4,z=c.z0+Math.sin(a)*11.4;if(Math.abs(Math.cos(a))<.4&&Math.sin(a)>0)continue;bluete(x,z,i%2?0xf47a9a:0xffffff)}
  [[-11,-7.6],[11,-7],[-11.4,6]].forEach(p=>dattel(c.x0+p[0],c.z0+p[1],6.4))},{zu:[0,9.5],platz:0})}
function ortTempel(){O('Großer Tempel mit Säulenhalle',(c,g)=>{
  box(28,.12,31,0xd8c8a0,0,.06,-.5,g).receiveShadow=true;box(6.4,.05,31,0xe8dcbc,0,.13,-.5,g);
  /* Eingang: zwei hohe Tortürme mit Bildern und Fahnen */
  [-1,1].forEach(s=>{const t=grp(0,0,0,g);pylon(t,s*8.4,12.6,9.4,3.4,8.6,0xe0c494);wandbild(t,s*8.4,3.6,13.9+.2,0,5.2,2.2,s+3);[-2,2].forEach(u=>{cyl(.13,5,HOLZ2,s*8.4+u*1.15,9.5,13.4,t);box(1,.6,.06,u<0?ROTW:LEINEN,s*8.4+u*1.15+.55,11.6,13.4,t)});c.V.push([t,{f:.25,reich:40}]);for(let i=0;i<3;i++)c.S(s*(5.2+i*3.1),12.6,3.2,3.2);
    koenigStatue(c,s*5,16,0,.9,0xd89a78)});
  /* Seitenmauern und Rückwand mit Wandbildern */
  [-1,1].forEach(s=>{const w=grp(0,0,0,g);for(let i=0;i<7;i++){const z=9.2-i*3.7;box(.9,3.4,3.75,0xe0c494,s*13.4,1.7,z,w,true);box(1.1,.35,3.8,TUERKIS,s*13.4,3.55,z,w);if(i%2===0)wandbild(w,s*12.85,1.8,z,-s*1.5708,3,1.7,i+s+1)}c.V.push([w,{f:.2,reich:42}]);c.L(s*13.4,11,s*13.4,-15.4,.5)});
  const hin=grp(0,0,0,g);for(let i=0;i<7;i++){box(3.9,4.2,.9,0xd8b884,-11.4+i*3.8,2.1,-15.4,hin,true);box(3.95,.35,1.1,ROTW,-11.4+i*3.8,4.35,-15.4,hin)}[-8,0,8].forEach((u,i)=>wandbild(hin,u,2.3,-14.85,0,5,2.1,i));c.V.push([hin,{f:.25,reich:40}]);c.L(-13.4,-15.4,13.4,-15.4,.5);
  /* Säulenhalle: zwölf Säulen, darüber Steinbalken und ein blauer Sternenhimmel an den Seiten */
  [2,-3.4,-8.8].forEach((v,j)=>{const r=grp(0,0,0,g);[-9.8,-4.4,4.4,9.8].forEach((u,i)=>{saeuleE(r,u,v,6,.62,i+j);c.K(u,v,.85);zeichen(r,u,2.6,v+.66,i+j*2,0x7a3a20,.9)});c.V.push([r,{f:.3,reich:40}])});
  const dach=grp(0,0,0,g);[-9.8,-4.4,4.4,9.8].forEach(u=>box(1,.55,12.6,0xe0c494,u,7.6,-3.4,dach,true));[-7.1,7.1].forEach(u=>{box(4.6,.16,12.6,0x2a58a8,u,7.98,-3.4,dach);for(let i=0;i<14;i++)sph(.14,GOLD,u+((i*7)%5-2)*.8,8.12,-9+i*.86,dach,1,.4,1)});c.V.push([dach,{weg:1,reich:44}]);
  /* hinten: Barke auf einem Steinsockel, Fackeln; vorn Opfertische */
  box(3.6,1,1.6,STEIN3,0,.5,-12.6,g,true);const b=grp(0,1.3,-12.6,g);sph(1,GOLD,0,0,0,b,1.8,.26,.5);[-1,1].forEach(s=>rohr(b,[s*1.5,.05,0],[s*2.1,.8,0],.1,GOLD));box(1,.7,.55,TUERKIS,0,.5,0,b);box(1.2,.12,.7,GOLD,0,.92,0,b);c.S(0,-12.6,3.8,1.8);
  [[-3.2,-12.4],[3.2,-12.4],[-3,9],[3,9]].forEach(p=>{flamme(g,p[0],1.8,p[1]);c.K(p[0],p[1],.4)});
  [-1,1].forEach(s=>{tisch(g,s*8.4,7.2,2.4,1.1,.8);for(let i=0;i<4;i++)brot(g,s*8.4-.8+i*.55,.88,7.2,i);krug(g,s*10,7.4,1,0x3a8a9a);for(let i=0;i<5;i++)lotos(g,s*8.4-.8+i*.42,7.7,i,.9);c.S(s*8.4,7.2,2.5,1.2);dattel(c.x0+s*11,c.z0+4.2,4.2)});
  leute(c,[[-7,5.4,.3,0,'traegt',0,{frau:false,tuch:false}],[6.6,9.2,-1.9,2,'winkt',0,{frau:false}],[-7,-6,.8,4,'knetet'],[7.2,-.8,-1.2,6,'traegt'],[1.8,-9.4,.1,1,'winkt']])},{zu:[0,16],platz:0})}
function ortSee(){O('Heiliger See',(c,g)=>{
  box(17,.1,18,0xd8c8a0,2,.05,0,g).receiveShadow=true;becken(c,3,0,10,13,STEIN3);
  /* Stufen ins Wasser, Ecksäulen, Lotos */
  for(let i=0;i<3;i++)box(.5,.16,5-i*.6,[STEIN,STEIN3][i%2],-2.6+i*.5,.4-i*.1,0,g);
  [-3,9].forEach(u=>[-7.6,7.6].forEach(v=>{saeuleE(g,u,v,2.8,.38,1);c.K(u,v,.6)}));for(let i=0;i<14;i++)lotos(g,-.6+((i*5)%9),-5.2+(i*7)%11,i,.15);
  [[1,-3,0],[5,2,2],[3.4,4.4,4]].forEach((p,i)=>{const v=vogel(g,i===2?'ente':'gans',.95);vm(v.g);leben(v.g,t=>{const a=t*.25+p[2];v.g.position.set(p[0]+Math.cos(a)*1.8,-.14,p[1]+Math.sin(a)*1.8);v.g.rotation.y=Math.atan2(-Math.cos(a),-Math.sin(a))},0)});
  leute(c,[[-5,3.4,1.4,0,'giesst',0,{frau:false}],[-5.4,-3.6,1.9,3,'traegt'],[-3.6,.4,1.6,6,'knetet',0,{frau:false}]]);
  [[-6.4,-6.6],[-6.8,6.4]].forEach(p=>{flamme(g,p[0],1.7,p[1]);c.K(p[0],p[1],.4)});krug(g,-4.4,6,1.3,0x3a8a9a);c.K(-4.4,6,.55);
  for(let i=0;i<8;i++)bluete(c.x0-7.6,c.z0-5+i*1.4,i%2?0xffffff:0x8aa8f0);dattel(c.x0+11.8,c.z0-3,6);dattel(c.x0+11.6,c.z0+5.6,5.4);sykomore(c.x0-7.4,c.z0-10,4.6)},{zu:[-10,3],platz:0})}
function ortSternwarte(){O('Sternwarte auf dem Tempeldach',(c,g)=>{
  /* Tempelbau mit flachem Dach, oben die Himmelsbeobachter; außen eine Treppe */
  const h=grp(0,0,0,g);box(11,4,6,0xe0c494,0,2,-4.4,h,true);box(11.5,.4,6.5,TUERKIS,0,4.2,-4.4,h);for(let i=0;i<12;i++)box(.4,.45,.3,0xe0c494,-5.3+i*.96,4.62,-1.35,h);
  [-3.6,-1.2,1.2,3.6].forEach((u,i)=>{box(.55,3.2,.4,KALK,u,1.6,-1.3,h,true);box(.75,.3,.5,[ROTW,BLAUW][i%2],u,3.3,-1.3,h)});box(1.6,2.7,.15,0x3a2a1c,0,1.35,-1.38,h);
  for(let i=0;i<10;i++)box(1.1,(i+1)*.42,.55,0xd0ac78,6.1,(i+1)*.21,-2.2-i*.55,h,true);c.V.push([h,{f:.28}]);c.S(-2.7,-4.4,5.6,6.2);c.S(2.9,-4.4,5.6,6.2);c.S(6.1,-4.7,1.2,5.6);
  /* Säulenvorhalle mit bemaltem Gebälk und zwei Tortürme: so sieht man, dass die Sternwarte auf einem Tempel steht */
  const v=grp(0,0,0,g);[-4.4,-1.9,1.9,4.4].forEach((u,i)=>{saeuleE(v,u,-.2,2.9,.34,i);c.K(u,-.2,.55)});box(10.2,.4,1.2,0xe0c494,0,3.95,-.4,v,true);box(10.4,.16,1.3,ROTW,0,4.22,-.4,v);for(let i=0;i<9;i++)zeichen(v,-4+i,3.95,.24,i,BLAUW,.75);c.V.push([v,{f:.28}]);
  [-1,1].forEach(s=>{const t=grp(0,0,0,g);pylon(t,s*8.4,-3.6,3.4,3,5.6,0xe0c494);wandbild(t,s*8.4,2.3,-2.0,0,1.9,1.8,s+4);cyl(.1,2,HOLZ2,s*8.4,6.9,-3.6,t);box(1,.6,.06,s<0?ROTW:BLAUW,s*8.4+.55,7.6,-3.6,t);c.V.push([t,{f:.28}]);c.S(s*8.4,-3.6,3.5,3.1)});
  /* Beobachter mit Peilstab und Himmelsscheibe */
  const o=grp(0,0,0,g);tun(-3.4,-3,.2,0,'winkt',o,4.4,{frau:false,tuch:true});tun(.4,-3.4,-.3,3,'knetet',o,4.4);tun(3.2,-3,.6,6,'winkt',o,4.4,{frau:false});cyl(.07,2.2,HOLZ2,-1.8,5.5,-3,o);box(1,.08,.08,GOLD,-1.8,6.5,-3,o);rohr(o,[-1.8,6.5,-3],[-1.8,5.4,-2.7],.012,DUNKEL);sph(.1,GOLD,-1.8,5.35,-2.7,o);const s=cyl(.85,.12,0x1c3a78,1.9,5.5,-4.4,o);s.rotation.x=1.25;for(let i=0;i<8;i++)sph(.08,0xfff0a0,1.9+Math.cos(i*2.4)*.5,5.55+Math.sin(i*2.4)*.35,-4.28,o);
  /* Sternenkarte am Boden, Wasseruhr, Sonnenuhr */
  scheibeW(4.2,.08,0x1c3a78,c.x0,.06,c.z0+4.2,scene);liegend(ring(4.2,.2,GOLD,0,.12,4.2,g,0,32));liegend(ring(2.2,.08,GOLD,0,.12,4.2,g,0,22));
  [[-2.8,3.4],[-1.4,5.8],[.4,2.4],[1.8,5],[3,3],[-.4,6.9],[.9,4.2],[-2,1.8],[2.4,6.4],[-3.2,5.6]].forEach((p,i)=>{inst('okta',c.x0+p[0],.15,c.z0+p[1],.3-(i%3)*.06,.07,.3-(i%3)*.06,i%4?0xfff0a0:0xffffff,i,0,0,'a');if(i%2===0&&i<8)rohr(g,[p[0],.13,p[1]],[p[0]+1.4,.13,p[1]+.9],.025,0x8ab0e8)});
  cyl(.7,1.5,TON,-6.4,.75,2.4,g,true);cyl(.55,.1,0x48a8d0,-6.4,1.52,2.4,g);cyl(.45,.5,TON3,-5.3,.25,2.9,g);rohr(g,[-6,.7,2.6],[-5.4,.55,2.9],.04,0x48a8d0);c.K(-6,2.6,1.1);cyl(.9,.5,STEIN3,6.4,.25,4,g,true);cone(.13,1.2,GOLD,6.4,1.1,4,g);c.K(6.4,4,.95);
  leute(c,[[-4.6,6.6,1.2,2,'knetet'],[5,7,-2.2,4,'winkt']]);[[-7.4,.2],[8.2,1]].forEach(p=>{flamme(g,p[0],1.9,p[1]);c.K(p[0],p[1],.4)});dattel(c.x0-9.4,c.z0-9,6);dattel(c.x0+9.6,c.z0-9,5.4)},{zu:[-6,7],platz:10.4,farbe:0xd4c094})}
function ortPalast(){O('Palast des Pharaos',(c,g)=>{
  box(30,.1,27,0xe4d4ac,0,.05,-1,g).receiveShadow=true;box(5,.05,20,0xb04a38,0,.12,4,g);
  /* Hauptbau mit Säulengang, Balkon und Fahnen */
  const h=grp(0,0,0,g);box(24,5.4,5,0xf4e8c8,0,2.7,-11,h,true);box(24.5,.5,5.4,TUERKIS,0,5.6,-11,h);for(let i=0;i<24;i++)box(.5,.7,.35,i%2?ROTW:GOLD,-11.5+i,6.2,-8.7,h);box(8,2.6,5,0xf4e8c8,0,7.1,-11.4,h,true);box(8.5,.4,5.4,GOLD,0,8.55,-11.4,h);[-2.4,0,2.4].forEach(u=>{box(1.2,1.5,.15,0x3a2a1c,u,7.2,-8.86,h);box(1.4,.2,.3,BLAUW,u,8.05,-8.8,h)});
  box(2.6,3.4,.15,0x3a2a1c,0,1.7,-8.46,h);box(3,.4,.2,GOLD,0,3.6,-8.45,h);[-8.4,-4.8,4.8,8.4].forEach((u,i)=>wandbild(h,u,2.6,-8.42,0,2.8,2.4,i+1));[-12.4,12.4].forEach((u,i)=>{cyl(.12,8,HOLZ2,u,4,-8.6,h);box(1.4,.9,.07,i?BLAUW:ROTW,u+.75,7.4,-8.6,h)});c.V.push([h,{f:.25,reich:44}]);for(let i=0;i<6;i++)c.S(-10+i*4,-11,4.05,5.2);
  const v=grp(0,0,0,g);[-10.2,-6.8,-3.4,3.4,6.8,10.2].forEach((u,i)=>{saeuleE(v,u,-6.4,3.6,.42,i);c.K(u,-6.4,.6)});box(22,.3,2.8,TUERKIS,0,4.75,-7.3,v,true);c.V.push([v,{f:.3,reich:40}]);
  /* Thron unter einem Baldachin */
  box(6,.6,4,STEIN3,0,.3,-2,g,true);box(6.4,.12,4.4,GOLD,0,.64,-2,g);c.S(0,-2,6.2,4.2);const th=grp(0,.65,-2.4,g);box(1.5,1,1.2,GOLD,0,.5,0,th,true);box(1.5,2.2,.25,GOLD,0,1.4,-.6,th,true);[-.8,.8].forEach(u=>box(.2,.4,1.2,TUERKIS,u,1.15,0,th));
  const k=mensch(th,0,{frau:false,s:1.25,tuch:false});k.g.position.set(0,-.05,.25);k.bl.rotation.x=k.br.rotation.x=-1.45;cone(.4,.95,WEISSW,0,.82,-.08,k.kopf);cyl(.5,.35,ROTW,0,.42,-.06,k.kopf);sph(.1,GOLD,0,.42,.45,k.kopf);ohneSchatten(k.g);vm(k.kopf);vm(k.g,k.kopf);leben(th,t=>{k.kopf.rotation.y=Math.sin(t*.5)*.45},0);
  const bd=grp(0,0,0,g);[-2.7,2.7].forEach(u=>[-3.8,-.2].forEach(w=>cyl(.11,4.4,GOLD,u,2.8,w,bd)));for(let i=0;i<7;i++)box(.82,.12,4.2,i%2?ROTW:GOLD,-2.5+i*.83,5.05,-2,bd,true);c.V.push([bd,{weg:1}]);
  /* Fächerträger mit Federfächern */
  [-1,1].forEach((s,i)=>{const w=tun(s*4.4,-1.6,-s*.5,i*2+1,'sitzt',g,.55);const f=grp(s*4.9,0,-2,g);cyl(.07,3.4,HOLZ2,0,1.7,0,f,true);const q=grp(0,3.4,0,f);for(let j=0;j<7;j++){const a=-1.2+j*.4;sph(.2,[WEISSW,TUERKIS,GELBW][j%3],Math.sin(a)*.75,Math.cos(a)*.75,0,q,.8,2.2,.3).rotation.z=-a}ohneSchatten(q);vm(q);leben(q,t=>{q.rotation.z=Math.sin(t*1.3+i*3)*.28},0);c.K(s*4.6,-1.8,.8)});
  /* Wasserbecken, Mauern mit Tor, Gäste */
  [-1,1].forEach(s=>{becken(c,s*8.4,3.4,4.4,6);for(let i=0;i<5;i++)lotos(g,s*8.4+((i*3)%3-1)*1.3,1.4+i*1.1,i,.15);const w=grp(0,0,0,g);for(let i=0;i<6;i++){const z=9.5-i*3.9;box(.8,2.2,3.95,0xf4e8c8,s*14.6,1.1,z,w,true);box(1,.3,4,ROTW,s*14.6,2.35,z,w)}for(let i=0;i<3;i++){box(3.75,2.2,.8,0xf4e8c8,s*(5.4+i*3.7),1.1,11.6,w,true);box(3.8,.3,1,TUERKIS,s*(5.4+i*3.7),2.35,11.6,w)}c.V.push([w,{f:.3,reich:42}]);c.L(s*14.6,11.6,s*14.6,-11,.45);c.L(s*3.6,11.6,s*14.6,11.6,.45);
    pylon(g,s*3.9,11.6,1.6,1.6,3.8,0xf4e8c8);c.K(s*3.9,11.6,1.1);katzenStatue(c,s*3.6,7.6,-1.57,.95,0xd8a050);dattel(c.x0+s*12,c.z0+8.8,5);dattel(c.x0+s*12,c.z0-3,6.4);krug(g,s*13,-6.4,1.5,0x3a8a9a)});
  leute(c,[[-2.4,3,2.9,2,'winkt'],[2.6,6,3.3,5,'traegt'],[-11.6,-4.6,1.2,4,'knetet'],[11.4,8.4,-2,6,'winkt']]);katze(g,2,.66,-.7,-1.57,.55,{band:1,f:0x4a4048})},{zu:[0,14],platz:0})}
function ortPalastgarten(){O('Palastgarten mit Lotosteich',(c,g)=>{
  scheibeW(12,.03,0x6cb438,c.x0,.03,c.z0,scene);becken(c,0,-2.4,9,6.4,STEIN3);
  for(let i=0;i<16;i++)lotos(g,-3.8+((i*5)%16)*.5,-4.8+((i*7)%11)*.46,i,.15);[[-1,-2,0],[2,-3.4,3]].forEach(p=>{const v=vogel(g,'ente',.9);vm(v.g);leben(v.g,t=>{const a=t*.3+p[2];v.g.position.set(p[0]+Math.cos(a)*1.6,-.14,p[1]+Math.sin(a)*1.4);v.g.rotation.y=Math.atan2(-Math.cos(a),-Math.sin(a))},0)});
  /* Pavillon und Weinlaube */
  box(5,.25,3.6,STEIN3,-6.2,.12,4.4,g);const pv=grp(0,0,0,g);[-8.3,-4.1].forEach(u=>[3,5.8].forEach(v=>{saeuleE(pv,u,v,2.8,.24,0);c.K(u,v,.4)}));for(let i=0;i<7;i++)box(.75,.12,3.8,i%2?ROSA:LEINEN,-8.4+i*.74,3.55,4.4,pv,true);c.V.push([pv,{weg:1}]);tun(-7.2,4.2,.8,3,'sitzt',g);c.K(-7.2,4.2,.55);tisch(g,-5.4,4.6,1.2,.9,.6);korb(g,-5.4,4.6,.6,0x8a2a4a,.66);c.K(-5.4,4.6,.7);
  [5,8].forEach(u=>[2.6,6.4].forEach(v=>{cyl(.12,2.6,HOLZ2,u,1.3,v,g,true);c.K(u,v,.2)}));for(let i=0;i<20;i++){const x=c.x0+5+(i%4),z=c.z0+2.6+Math.floor(i/4)*.95;inst('kugel',x,2.75,z,.66,.22,.6,i%2?0x4c9830:0x62ac38,i,0,0,'a');if(i%3===0)inst('kies',x+.2,2.3,z+.1,.18,.32,.18,0x6a2a6a,i)}bank(g,6.5,4.5,1.57);c.S(6.5,4.5,.9,2.4);
  /* Blumenbeete und niedrige Hecke mit Lücke im Süden */
  [[-7.6,-3],[7.6,-3],[-4,-8.4],[4,-8.4],[0,-8.8]].forEach((p,k)=>{inst('box',c.x0+p[0],.18,c.z0+p[1],2.6,.34,1.8,0x8a6038,0,0,0,'a');c.S(p[0],p[1],2.7,1.9);for(let i=0;i<15;i++)bluete(c.x0+p[0]-1+(i%5)*.5,c.z0+p[1]-.55+Math.floor(i/5)*.55,[0xf47a9a,0xffffff,0x8a8ae8,0xff8a4a,0xf6d040][k],.3)});
  const P=[];for(let i=0;i<=30;i++){const a=2.2+i*5.05/30;P.push([Math.cos(a)*11.6,Math.sin(a)*11.2])}for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1];c.L(a[0],a[1],b[0],b[1],.5);busch(c.x0+(a[0]+b[0])/2,c.z0+(a[1]+b[1])/2,.78,false)}
  leute(c,[[-2,3.4,.4,0,'jubelt',0,{s:.8}],[1.2,3.8,-.5,5,'winkt',0,{s:.82}],[7.8,-6.4,-.8,2,'giesst']]);katze(g,3,0,6.6,-1.2,.6,{band:1});c.K(3,6.6,.4);
  dattel(c.x0-9.2,c.z0-6.6,6);dattel(c.x0+9.2,c.z0-6.4,6.4);sykomore(c.x0-9.4,c.z0+.6,4.4);tamariske(c.x0+9.4,c.z0+.4,1.1)},{zu:[0,6],platz:0})}
ORTBAU.push(ortSphinxAllee,ortObelisken,ortTempel,ortSee,ortSternwarte,ortPalast,ortPalastgarten);
/* ==================== Orte: Pyramiden und Wüstenrand ==================== */
const SANDST=[0xe4c280,0xd4ac6c,0xecd098];
function ortBaustelle(){O('Pyramiden-Baustelle',(c,g)=>{
  /* halb fertige Stufenpyramide aus Blöcken */
  const p=grp(0,0,0,g);for(let l=0;l<4;l++){const h=6.2-l*1.3;for(let i=0;i<Math.ceil(h*2/2.1);i++)for(let j=0;j<Math.ceil(h*2/2.1);j++){const n=Math.ceil(h*2/2.1),w=h*2/n;if(l<3&&i>0&&j>0&&i<n-1&&j<n-1)continue;if(l===3&&(i*3+j*5)%4===0)continue;box(w-.07,1.15,w-.07,SANDST[(i+j+l)%3],-4.2-h+(i+.5)*w,l*1.15+.58,-4-h+(j+.5)*w,p,true)}}c.V.push([p,{f:.3,reich:36}]);
  for(let i=0;i<3;i++)for(let j=0;j<3;j++)c.S(-8.3+i*4.1,-8.1+j*4.1,4.2,4.2);
  /* Rampe aus Ziegeln und Sand */
  const r=box(8.4,.35,2.6,0xc89c64,3.9,1.15,-5.4,g,true);r.rotation.z=-.29;for(let i=0;i<5;i++){const x=2.6+i*1.3,y=2.2-i*.4;box(1.2,Math.max(.2,y),2.4,0xb88c58,x,y/2-.05,-5.4,g)}c.S(4.8,-5.4,6.8,2.8);
  /* Schlitten mit Block, drei ziehen am Seil, einer macht den Sand nass */
  const s=grp(2.2,0,3.2,g);schlitten(s,0,0,0,1);const z=[];[[3.6,-.5],[4.9,.5],[6.2,-.45]].forEach((q,i)=>{const w=grp(q[0],0,q[1],s),m=mensch(w,i*2,{frau:false});m.g.rotation.y=1.57;m.g.rotation.x=0;m.al.rotation.x=m.ar.rotation.x=-1.1;ohneSchatten(w);vm(m.g,m.bl,m.br);z.push(m)});rohr(s,[1.8,.5,0],[6.4,1.35,0],.035,0xc8a878);ohneSchatten(s);vmVerschm(s);leben(s,t=>{const q=Math.sin(t*.45);s.position.x=1.4+q*1.1;z.forEach((m,i)=>{const b=Math.sin(t*3+i)*.45*Math.abs(Math.cos(t*.45));m.bl.rotation.x=b;m.br.rotation.x=-b})},0);
  for(let i=0;i<3;i++){sperrKasten(c.x0-.6+i*2.6,c.z0+3.2,.1,.1,0)}leute(c,[[9.8,6.2,-2.4,1,'giesst'],[-3.6,5.2,1.2,4,'knetet'],[-6.6,3.4,.3,6,'winkt',0,{frau:false,tuch:true}],[1.4,-8.6,.4,2,'zieht']]);
  [[-8.4,4.4],[-7,6.6],[-4,8.4],[8,-9],[9.6,-1.6]].forEach((q,i)=>{box(1.8,1,1.4,SANDST[i%3],q[0],.5,q[1],g,true).rotation.y=i*.4;c.K(q[0],q[1],1.1)});
  [[-1.2,7],[.4,8.2]].forEach(q=>{krug(g,q[0],q[1],1.3,TON);c.K(q[0],q[1],.55)});rohr(g,[-9.4,.15,.6],[-6.6,.15,1.4],.12,HOLZ2);for(let i=0;i<4;i++){const m=cyl(.2,2.4,HOLZ,4+i*.6,.2,7.6+i*.05,g);m.rotation.x=1.57}c.S(4.9,7.6,2.4,2.5);
  zelt(c,9.2,-6,3,2.8,2,LEINEN,-.3);DAMPF.push([c.x0-3,.6,c.z0+8,1])},{zu:[10,1],platz:12.4,farbe:0xd8b474})}
function ortSteinbruch(){O('Steinbruch',(c,g)=>{
  /* Felswand in Stufen im Westen, Süden bleibt offen */
  const w=grp(0,0,0,g);[[-10.2,5.4,2.6],[-8,3.4,2],[-6,1.6,1.8]].forEach((st,k)=>{for(let i=0;i<7-k;i++){const v=-8.2+i*2.5+k*.7,H=st[1]*(1-((i*3+k)%4)*.08);box(st[2],H,2.42,[0xd8b478,0xc8a064,0xe4c48c][(i+k)%3],st[0],H/2,v,w,true);box(st[2]+.06,.1,2.46,0xb08850,st[0],H*.55,v,w);if(!k&&i%2)felsK(st[0]-1.8,v,1.8,w,0xc09860);c.S(st[0],v,st[2]+.1,2.45)}});c.V.push([w,{f:.3}]);
  for(let i=0;i<5;i++){const m=felsK(-4+i*2.8,-10.2,1.7,g,SANDST[i%3]);m.scale.set(1.8,1.3+(i%2)*.5,1.4);c.K(-4+i*2.8,-10.2,1.7)}
  /* herausgeschlagene Blöcke, Rollen, Schlitten */
  [[-2.6,-5.4],[-.4,-6.2],[-1.4,-5.8],[3.4,-5],[-2.4,5.6]].forEach((q,i)=>{box(1.7,1,1.3,SANDST[i%3],q[0],.5+(i===2?1:0),q[1],g,true);if(i!==2)c.K(q[0],q[1],1.05)});
  schlitten(g,3.2,.6,.35,1);c.S(3.2,.6,3.6,2.1,.35);for(let i=0;i<5;i++){const m=cyl(.2,2.2,HOLZ2,5.8+i*.75,.2,-1.2-i*.28,g);m.rotation.set(1.57,0,.35)}
  tun(-4.4,-2.4,-1.57,2,'knetet',g,0,{frau:false});tun(-4.2,1.6,-1.57,4,'knetet',g,0,{frau:false});tun(-4.6,4.6,-1.4,0,'zieht',g,0,{frau:false});c.K(-4.4,-2.4,.55);c.K(-4.2,1.6,.55);c.K(-4.6,4.6,.55);[[-5.2,-2.4],[-5,1.6]].forEach(q=>{box(.9,.7,.9,SANDST[2],q[0],.35,q[1],g,true)});
  leute(c,[[.6,2.4,1.9,6,'zieht'],[1.4,6.4,-.4,1,'traegt'],[6.6,5.6,-1.9,3,'winkt',0,{frau:false,tuch:true}]]);for(let i=0;i<70;i++){const a=i*2.39,r=Math.sqrt(i/70)*9;inst('kies',c.x0-1+Math.cos(a)*r*.8,.1,c.z0+Math.sin(a)*r,.14+(i%3)*.08,.12,.15,SANDST[i%3],a,0,0,'n')}
  standTier(c,esel(g,2,1,0),3.4,-8,2.7,0,1);[[6.4,8.4],[7.6,7.6]].forEach(q=>{krug(g,q[0],q[1],1.2,TON);c.K(q[0],q[1],.5)});sonnendach(c,-1,9.2,3.4,2.2,2.4,0xc4a04c,0xe0c070,0)},{zu:[8,2],platz:11,farbe:0xd4ac6c})}
function ortPyramide(){O('Große Pyramide mit begehbarer Kammer',(c,g)=>{
  const H=15,N=9,LH=1.8,SH=1.6;box(28,.1,28,0x9a7a54,0,.05,0,g).receiveShadow=true;
  /* Stufen aus Steinblöcken; jede Seite in zwei Höhen, damit nur das Störende durchsichtig wird */
  const T=[];for(let s=0;s<8;s++)T.push(grp(0,0,0,g));
  for(let l=0;l<N;l++){const h=H-l*SH,y=l*LH+LH/2,o=l<3?0:4;for(let s=0;s<4;s++){const len=s<2?2*h:2*h-3.4,n=Math.max(1,Math.round(len/3.9)),w=len/n;for(let i=0;i<n;i++){let u=-len/2+(i+.5)*w,bw=w;const f=SANDST[(i+l*2+s)%3],t=T[o+s];
        if(s===0&&l<2){const li=u-w/2,re=u+w/2;if(re>-2.6&&li<2.6){if(li<-2.6){bw=-2.6-li;u=li+bw/2}else if(re>2.6){bw=re-2.6;u=2.6+bw/2}else continue}}
        if(s<2)box(bw-.05,LH-.04,1.7,f,u,y,(s?-1:1)*(h-.85),t,true);else box(1.7,LH-.04,bw-.05,f,(s===2?1:-1)*(h-.85),y,u,t,true)}}}
  const top=H-N*SH;box(top*2+1.6,.5,top*2+1.6,SANDST[2],0,N*LH+.2,0,T[4],true);teilG(gK('spitze',()=>{const q=new THREE.ConeGeometry(1,1,4);q.rotateY(Math.PI/4);return q}),GOLD,0,N*LH+1.7,0,1.9,2.4,1.9,T[4],true);
  /* Eingang mit Torsturz */
  [-2.9,2.9].forEach(u=>box(.8,4.4,.9,KALK,u,2.2,15.3,T[0],true));box(7,.8,1,KALK,0,4.7,15.3,T[0],true);box(7.2,.25,1.1,TUERKIS,0,5.2,15.3,T[0]);
  T.forEach((t,i)=>c.V.push([t,{f:i%4===0?.2:.26,reich:44,kam:2}]));
  /* Gang und Kammer: Wände mit Bildern */
  const gang=grp(0,0,0,g);[-1,1].forEach(s=>{for(let i=0;i<3;i++){box(.6,3,2.8,0xc8a874,s*2.9,1.5,6.6+i*2.85,gang,true)}wandbild(gang,s*2.55,1.7,9.4,-s*1.5708,6.4,1.8,s+2)});c.V.push([gang,{f:.18,reich:40}]);
  const nord=grp(0,0,0,g);for(let i=0;i<4;i++)box(3.55,3.6,.6,0xd0b07c,-5.25+i*3.5,1.8,-7.3,nord,true);wandbild(nord,-3.4,2,-6.95,0,5.8,2.4,0);wandbild(nord,3.4,2,-6.95,0,5.8,2.4,1);c.V.push([nord,{f:.2,reich:36}]);
  [-1,1].forEach(s=>{const w=grp(0,0,0,g);for(let i=0;i<4;i++)box(.6,3.4,3,0xd0b07c,s*7,1.7,-5.7+i*3,w,true);wandbild(w,s*6.65,1.9,-1.2,-s*1.5708,10,2.2,s+4);c.V.push([w,{f:.18,reich:36}])});
  const sued=grp(0,0,0,g);[-1,1].forEach(s=>{box(4.3,3.4,.6,0xd0b07c,s*4.85,1.7,4.9,sued,true);zeichen(sued,s*4.9,2,4.56,s+2,0x7a3a20,2.2)});c.V.push([sued,{f:.16,reich:40}]);
  box(13,.05,11.4,0x7a5a44,0,.12,-1.2,g);box(4.6,.05,10,0x7a5a44,0,.12,9.8,g);box(3,.04,15,0xb04a38,0,.16,6,g);
  /* Wände: nichts betretbar außer Gang und Kammer */
  c.L(-15,15,-2.8,15,.5);c.L(2.8,15,15,15,.5);c.L(15,15,15,-15,.5);c.L(-15,-15,15,-15,.5);c.L(-15,15,-15,-15,.5);
  c.L(-2.8,15,-2.8,4.9,.4);c.L(2.8,15,2.8,4.9,.4);c.L(-2.8,4.9,-7,4.9,.4);c.L(2.8,4.9,7,4.9,.4);c.L(-7,4.9,-7,-7.3,.4);c.L(7,4.9,7,-7.3,.4);c.L(-7,-7.3,7,-7.3,.4);
  for(let u=-13.6;u<=13.7;u+=2.4)for(let v=-13.6;v<=13.7;v+=2.4){const kammer=Math.abs(u)<8.4&&v<6.2&&v>-8.8,flur=Math.abs(u)<4.2&&v>=6.2;if(!kammer&&!flur)c.K(u,v,1.4)}
  /* Schätze: Truhen, goldener Stuhl, Krüge, Bootsmodell, Katzenfigur, Lampen */
  [[-5.4,-5.8],[5.4,-5.8],[-5.6,3.4],[5.6,3.4]].forEach(p=>{flamme(g,p[0],1.6,p[1]);c.K(p[0],p[1],.4)});[[-2.4,13.4],[2.4,13.4],[-2.4,7.2],[2.4,7.2]].forEach(p=>flamme(g,p[0]*.92,1.8,p[1]));
  const st=grp(0,0,-5.6,g);box(1.4,.8,1.1,GOLD,0,.4,0,st,true);box(1.4,1.7,.2,GOLD,0,1.2,-.55,st,true);box(1.1,.2,.9,TUERKIS,0,.85,0,st);c.S(0,-5.6,1.6,1.3);
  [[-3.4,-5.8],[3.4,-5.8]].forEach((p,i)=>{box(1.8,.8,1.1,HOLZ2,p[0],.4,p[1],g,true);box(1.9,.3,1.2,GOLD,p[0],.95,p[1],g);for(let j=0;j<5;j++)sph(.13,[GOLD,TUERKIS,ROTW][j%3],p[0]-.5+j*.25,1.18,p[1]+.1,g);c.S(p[0],p[1],2,1.3)});
  [[-5.8,-3.4],[-5.8,-1.8],[-5.9,-.4]].forEach((p,i)=>krug(g,p[0],p[1],1.3,[GOLD,0x3a8a9a,TON][i]));c.S(-5.8,-1.9,1.1,4.2);
  tisch(g,5.6,-1.4,1.5,3.4,.7);const bo=grp(5.6,1,-1.4,g);sph(1,HOLZ,0,0,0,bo,.35,.22,1.5);cyl(.05,1.3,HOLZ2,0,.7,0,bo);box(.05,.8,.9,LEINEN,0,.9,.1,bo);[-.5,.5].forEach(v=>{sph(.14,TON3,0,.38,v,bo);cyl(.09,.24,LEINEN,0,.2,v,bo)});c.S(5.6,-1.4,1.6,3.5);
  katzenStatue(c,5.6,1.6,-3.14,.7,0x3a3440);tun(-3.6,1.6,1.2,2,'winkt',g,0,{frau:true});
  /* vor dem Eingang: Führerin, Fackeln, Palmen */
  leute(c,[[5.4,18,-.7,5,'winkt']]);[-4.6,4.6].forEach(u=>{flamme(g,u,2,17);c.K(u,17,.4)});[-1,1].forEach(s=>{obelisk(g,s*8.6,17.6,4.4);c.K(s*8.6,17.6,.75)})},{zu:[0,19],platz:0})}
function ortGrosseSphinx(){O('Große Sphinx',(c,g)=>{
  const t=grp(0,0,0,g);const q={g:t,x0:c.x0,z0:c.z0,K:c.K};sphinx(q,-.6,-1.2,.82,1.9,{f:0xe0b878});c.V.push([t,{f:.3,reich:34}]);
  /* Gedenkstein zwischen den Pfoten */
  box(1.5,2.2,.35,STEIN3,-8.2,1.1,5.2,g,true);cyl(.75,.35,STEIN3,-8.2,2.2,5.2,g).rotation.x=1.57;[0,1,2].forEach(i=>zeichen(g,-8.2,1.8-i*.55,5.4,i+1,0x7a3a20,.9));c.K(-8.2,5.2,.85);
  /* Leute kehren den Sand weg */
  tun(-6.8,2,2,1,'zieht',g);tun(8.6,-1.6,-2,6,'knetet',g);c.K(-6.8,2,.55);c.K(8.6,-1.6,.55);[[-6.6,-.6],[8.4,.8]].forEach((q,i)=>{cone(.8,.6,SAND3,q[0],.3,q[1],g);c.K(q[0],q[1],.65);korb(g,q[0]+(i?.2:-1.3),q[1]+1.3,.9,SAND2)});
  [-1,1].forEach(s=>{flamme(g,s*8,2,8);c.K(s*8,8,.4)});leute(c,[[-4,9.4,2.6,3,'winkt'],[-9.4,-2.4,1.4,4,'traegt']]);
  for(let i=0;i<8;i++){const a=3.4+i*.36,x=Math.cos(a)*10.6,z=Math.sin(a)*10.6;inst('duene',c.x0+x,0,c.z0+z,2.8,.9,1.6,SAND3,1.57-a,0,0,'a');c.K(x,z,1.4)}},{zu:[0,9],platz:12,farbe:0xe0c080})}
function ortGraeber(){O('Felsengräber mit Wandmalereien',(c,g)=>{
  /* Felswand im Westen mit drei Grabtüren und großen Wandbildern; Vorderseite nach Osten */
  const w=grp(0,0,0,g);for(let i=0;i<8;i++){const v=-10+i*2.85,H=6+((i*5)%4)*.8;box(3.4,H,2.9,[0xd4ac70,0xc49c60,0xe0bc84][i%3],-8,H/2,v,w,true);felsK(-10.4,v,2.2,w,0xb89058);felsK(-8+((i%3)-1)*.4,v,1.2,w,0xdcb87c).position.y=H+.4;c.S(-8.4,v,4.4,2.9)}
  [-7,0,7].forEach((v,i)=>{box(.3,3,1.9,0x241810,-6.25,1.5,v,w);[-1,1].forEach(s=>box(.4,3.4,.35,KALK,-6.1,1.7,v+s*1.15,w,true));box(.5,.45,3,[TUERKIS,ROTW,BLAUW][i],-6.1,3.55,v,w);});
  [-3.5,3.5].forEach((v,i)=>wandbild(w,-6.2,1.9,v,1.5708,4,2.5,i*2+1));c.V.push([w,{f:.3,reich:36}]);
  /* freistehende Malwand mit Gerüst: eine Malerin arbeitet */
  const m=grp(1,0,-8,g);box(7,3.8,.6,0xe0bc84,0,1.9,0,m,true);wandbild(m,0,2,.38,0,6,2.8,3);c.S(1,-8,7.2,.8);c.V.push([m,{f:.35}]);[-2.4,-.2].forEach(u=>[-6.8,-6].forEach(v=>cyl(.08,1.4,HOLZ2,u+1,.7,v,g)));box(2.8,.12,1.2,HOLZ,-.3,1.45,-6.4,g,true);tun(-.3,-6.4,3.14,5,'winkt',g,1.5);c.S(-.3,-6.4,2.9,1.3);
  tisch(g,3.6,-5,1.8,1.1,.75);[ROTW,BLAUW,GELBW,GRUEN2,DUNKEL].forEach((f,i)=>{cyl(.18,.22,TON3,3+i*.34,.94,-5+((i%2)-.5)*.4,g);cyl(.15,.04,f,3+i*.34,1.07,-5+((i%2)-.5)*.4,g)});c.S(3.6,-5,1.9,1.2);
  leute(c,[[-3.6,-4.4,-1.57,2,'knetet'],[-3.4,3.8,-1.8,0,'winkt'],[3.8,.6,-1,4,'traegt']]);[[-4.8,-1.8],[-4.8,1.8],[-4.8,5.2],[-4.8,-5.2]].forEach(p=>{flamme(g,p[0],1.7,p[1]);c.K(p[0],p[1],.4)});
  sonnendach(c,2.4,6.6,3.6,2.4,2.6,ROTW,LEINEN,-.5);matte(g,2.4,6.6,2.6,1.7,0xd8b058,-.5);krug(g,3,6.4,1,TON);c.K(3,6.4,.45);
  for(let i=0;i<8;i++)if(i%3)stein(c.x0-2+i*1.6,c.z0+10.4+(i%2),.5+(i%3)*.15,SANDST[i%3]);},{zu:[8,0],platz:10.4,farbe:0xd8b474})}
/* Forscherin oder Forscher von heute mit Tropenhut */
function forscher(c,x,z,rot,k,was,y){const w=tun(x,z,rot,k,was,c.g,y,{heute:1});c.K(x,z,.5);return w}
function ortAusgrabung(){O('Ausgrabungslager',(c,g)=>{
  zelt(c,-7,-6.4,4.2,3.8,2.8,0xd8c490,.4);zelt(c,-1,-9,3.8,3.4,2.5,0xc8a86c,0);zelt(c,5.4,-7.4,3.4,3,2.2,0xa8b080,-.4);
  /* Grabungsfelder mit Schnüren, Funde liegen frei */
  [[-5.6,.6],[-.6,1.2],[-4.6,5.8]].forEach((p,k)=>{box(3.8,.06,3.4,0xa87848,p[0],.07,p[1],g);box(3.2,.05,2.8,0x8a5c34,p[0],.1,p[1],g);for(let a=-1;a<=1;a+=1)for(let b=-1;b<=1;b+=1){inst('stab',c.x0+p[0]+a*1.9,.35,c.z0+p[1]+b*1.7,.06,.7,.06,HOLZ,0,0,0,'a')}[-1,1].forEach(s=>{rohr(g,[p[0]-1.9,.6,p[1]+s*1.7],[p[0]+1.9,.6,p[1]+s*1.7],.015,CREME);rohr(g,[p[0]+s*1.9,.6,p[1]-1.7],[p[0]+s*1.9,.6,p[1]+1.7],.015,CREME)});
    if(k===0){krug(g,p[0]-.5,p[1],1,TON3,-.35);krug(g,p[0]+.7,p[1]+.5,.7,TON,-.15)}else if(k===1){sph(.5,0xc8b090,p[0],.2,p[1],g,1,.8,1);box(.9,.25,.5,STEIN3,p[0]+.8,.2,p[1]-.6,g).rotation.y=.5}else{for(let i=0;i<6;i++)box(.4,.1,.3,[TON,TON3,GOLD][i%3],p[0]-1+i*.4,.18,p[1]+((i*3)%4-1.5)*.4,g).rotation.y=i}c.S(p[0],p[1],3.9,3.5)});
  forscher(c,-5.6,-2,0,1,'knetet');forscher(c,1.9,1.4,-1.57,4,'knetet');forscher(c,-4.6,8.6,3.14,6,'winkt');
  tisch(g,2.6,-3.4,3,1.4,.85);for(let i=0;i<3;i++)krug(g,1.7+i*.8,-3.4,.55,[TON,TON3,0x3a8a9a][i],.92);box(.8,.04,.6,CREME,3.7,.93,-3.1,g);c.S(2.6,-3.4,3.1,1.5);forscher(c,2.6,-5,0,3,'winkt');
  /* Sieb, Schubkarre, Kisten, Fahne */
  [1,2.2].forEach(u=>{rohr(g,[u+2.4,0,4.6],[u+2.4,1.4,5.2],.06,HOLZ2);rohr(g,[u+2.4,0,5.8],[u+2.4,1.4,5.2],.06,HOLZ2)});const si=grp(4,1.3,5.2,g);box(1.5,.14,1,HOLZ,0,0,0,si);box(1.3,.05,.8,0xc89c5c,0,.09,0,si);ohneSchatten(si);vm(si);leben(si,t=>{si.position.x=4+Math.sin(t*7)*.16},0);c.S(4,5.2,1.8,1.4);forscher(c,4,6.9,3.14,0,'knetet');
  [[6.6,-2],[7.2,-.8],[6.8,-1.4]].forEach((q,i)=>{box(1.2,.8,1,[HOLZ,HELLHOLZ,HOLZ2][i],q[0],.4+(i===2?.8:0),q[1],g,true)});c.S(6.9,-1.4,1.9,2.4);const k=grp(-8,0,3,g);box(1.4,.5,.9,0x3a8a9a,0,.75,0,k,true);sph(.6,SAND2,0,.95,0,k,1,.5,.65);liegend(ring(.36,.1,DUNKEL,.9,.38,0,k,0,10)).rotation.x=0;[-.3,.3].forEach(v=>rohr(k,[-.6,.7,v],[-1.7,.8,v],.05,HOLZ2));c.S(-8,3,2.6,1.2);
  standTier(c,esel(g,0,1,1),-9,-1.4,1.2,0,1);wimpel(c.x0+8.4,c.z0-5.4,4.6,ROTW,LEINEN);leine(c,8.2,3,1.57,[LEINEN,0x7ac0bc,0xe8a860]);cone(1.2,1,SAND2,-8.6,.5,6.6,g);c.K(-8.6,6.6,1)},{zu:[10,3],platz:11.4,farbe:0xd4ac6c})}
/* Gazelle: schlank, geschwungene Hörner */
function gazelle(par,k,s){const t=vierbein(par,{f:0xd89850,d:0x4a3020,h:.95,bl:.6,bh:.32,bw:.26,lr:.05,bauch:0xfaf0dc,na:.4,nl:.6,nr:.1,hr:.17,hl:1.55,ht:.3,oh:1.7,oa:.9,ob:.26,sc:0xfaf0dc,tr:.05,tl:.3,tc:0x3a2818,x:(g,kh)=>{[-1,1].forEach(q=>{rohr(kh,[0,.14,q*.07],[-.08,.46,q*.12],.03,0x3a2c20);rohr(kh,[-.08,.46,q*.12],[.02,.68,q*.09],.02,0x3a2c20)})}});t.g.scale.setScalar(s||1);return t}
function ortOase(){O('Oase',(c,g)=>{
  scheibeW(14,.03,0x84b43c,c.x0,.028,c.z0,scene);tuempelO(c,-3.4,-1.4,6,4.6,{rand:0xb8a458,f:0x3aa8c4});
  for(let i=0;i<5;i++)lotos(g,-5.4+i*1.1,-2.6+(i%3)*1.2,i,.15);[[-3,-1.4,0],[-5,-.4,3]].forEach(p=>{const v=vogel(g,'ente',.85);vm(v.g);leben(v.g,t=>{const a=t*.28+p[2];v.g.position.set(p[0]+Math.cos(a)*1.8,-.14,p[1]+Math.sin(a)*1.4);v.g.rotation.y=Math.atan2(-Math.cos(a),-Math.sin(a))},0)});
  for(let i=0;i<13;i++){const a=2.1+i*.37,r=9.4+(i%3)*1.4,x=-3.4+Math.cos(a)*r,z=-1.4+Math.sin(a)*r*.82;if(Math.hypot(x,z)<14.4)dattel(c.x0+x,c.z0+z,5.4+(i%4)*.9)}
  for(let i=0;i<26;i++){const a=i*.242,x=-3.4+Math.cos(a)*7.4,z=-1.4+Math.sin(a)*5.9;if(x>1.8&&z>-2)continue;if(i%2)schilf(c.x0+x,c.z0+z,1.1);else if(i%4===0)papyrus(c.x0+x,c.z0+z,1.7,3);else gras(c.x0+x,c.z0+z,1.5)}
  zelt(c,7,-6.4,4,3.4,2.6,0xc86a3a,-.5);zelt(c,9.4,2,3.4,3,2.3,0x3a8a9a,-1.2);matte(g,5.4,1.4,3,2.4,ROTW,.3);matte(g,5.4,1.4,2.2,1.7,GELBW,.3);tun(5,.8,.6,2,'sitzt',g);tun(6.4,2,-2,5,'sitzt',g);c.K(5.6,1.4,1.4);
  standTier(c,esel(g,1,1,1),4.4,-9.2,2.8,0,1);standTier(c,gazelle(g,0,1),-10.4,5,.2,.9,.55);standTier(c,gazelle(g,1,.75),-8.2,7,-.6,.8,.45);standTier(c,ziege(g,2,1),4.2,-4,2.2,.9,.55);leute(c,[[2.2,-6.4,-.9,1,'traegt'],[2.4,3.8,-1.6,6,'giesst']]);
  const f=grp(7.6,0,-1.8,g);liegend(ring(.5,.14,STEIN2,0,.12,0,f,0,10));licht(.22,0xff8a18,0,.35,0,f,1,1.5,1);c.K(7.6,-1.8,.65);DAMPF.push([c.x0+7.6,.8,c.z0-1.8,1]);krug(g,8.6,-3,1.3,TON);sack(g,8.2,5.4,1.2);c.K(8.6,-3,.5);c.K(8.2,5.4,.6)},{zu:[2,-11],platz:0})}
ORTBAU.push(ortBaustelle,ortSteinbruch,ortPyramide,ortGrosseSphinx,ortGraeber,ortAusgrabung,ortOase);
/* ==================== Landschaft der übrigen Gebiete ==================== */
const gebiet=(x,z)=>x>nilX(z)+8?'ufer':x<sandX(z)-1?'sand':z>15?'feld':z>-52?'hand':'tempel';
const imG=(G,x,z,r)=>z>TORZ+7+(r||0)&&z<156&&Math.abs(x)<158&&gebiet(x,z)===G&&gebiet(x+(r||0),z)===G&&gebiet(x-(r||0),z)===G&&wasserAbstand(x,z)>1+(r||0)*.6;
/* Palme nur, wenn sie von keinem Weg aus die Figur verdeckt */
function palme(x,z,h){if(!verdecktWeg(x,z,h+.8,3.4))dattel(x,z,h);else busch(x,z,.7)}
/* Hilfsobjekt für Gruppen außerhalb der Orte */
function gc(x,z){return{g:grp(x,0,z),x0:x,z0:z,V:[],K:(a,b,r)=>kreis(x+a,z+b,r),S:(a,b,w,t,r)=>sperrKasten(x+a,z+b,w,t,r||0),L:(a,b,c2,d,r)=>sperrLinie(x+a,z+b,x+c2,z+d,r||.2)}}
function gHof(x,z,k){const c=gc(x,z);lehmhaus(c,-1.8,-1.2,3.8,3,2.7+(k%2)*.7,(k%3-1)*.35,k*3+1,{tx:.5,verdeck:0});if(k%2)lehmhaus(c,2.7,.2,3,2.8,2.5,-.5,k*5+2,{tx:-.3,verdeck:0,dach:k%4===1?0:1});else{leine(c,2.8,-.4,-.9,[LEINEN,BUNT[k%8],BUNT[(k+3)%8]])}
  krug(c.g,.6,2.4,1.1,TON);krug(c.g,1.4,2.2,.8,TON3);c.K(1,2.3,.9);korb(c.g,-3.6,2,1,[KORN,0x4c9830,0xc86a1c][k%3]);c.K(-3.6,2,.55);if(k%3===0){tun(-1,2.6,.4,k,['winkt','sitzt','traegt'][k%9/3|0],c.g);c.K(-1,2.6,.55)}palme(x-4.4,z-2.6,5+(k%3));busch(x+4.2,z-2.4,.9)}
function gStapel(x,z,k){const c=gc(x,z);if(k%3===0){for(let y=0;y<3;y++)for(let i=0;i<4-y;i++)inst('box',x-1+i*.75+y*.37,.22+y*.38,z,.68,.34,1.1,[0xb88454,0xc89460][(i+y)%2],0,0,0,'a');for(let i=0;i<10;i++)inst('box',x-1.8+(i%5)*.9,.12,z+1.5+Math.floor(i/5)*.7,.6,.22,.4,0xa8744a);sperrKasten(x,z,3.2,1.3,0);sperrKasten(x,z+1.85,4.4,1.2,0)}
  else if(k%3===1){regal(c,0,0,(k%5-2)*.3,k);for(let i=0;i<4;i++)krug(c.g,-1.4+i*.9,1.5,.9,[TON,TON3,TON2][i%3]);c.S(0,1.5,3.6,.9)}
  else{for(let i=0;i<4;i++){const q=grp((i%2)*1.1-.5,0,Math.floor(i/2)*1-.5,c.g);for(let j=0;j<3;j++)cyl(.2,2.4,j%2?HOLZ:HOLZ2,0,.22+(j===2?.34:0),(j-1)*(j===2?0:.24),q).rotation.z=1.57}c.S(0,0,3.2,2.3);cone(.9,.8,STROH,2.6,.4,.6,c.g);c.K(2.6,.6,.85)}gras(x+2.4,z-1.6,1.2);gras(x-2.4,z+1,1.1)}
function gBeet(x,z,k){const c=gc(x,z),w=4.4+(k%2)*1.2,d=3;inst('box',x,.14,z,w,.26,d,0x8a6038,0,0,0,'a');[-1,1].forEach(s=>{inst('box',x,.22,z+s*(d/2+.2),w+.8,.44,.4,STEIN3,0,0,0,'a');inst('box',x+s*(w/2+.2),.22,z,.4,.44,d,STEIN3,0,0,0,'a')});c.S(0,0,w+.8,d+.8);const f=[0xf47a9a,0xffffff,0x8a8ae8,0xff8a4a,0xf6d040,0xe8484a][k%6];for(let i=0;i<24;i++){const px=x-w/2+.4+(i%8)*(w-.8)/7,pz=z-1+Math.floor(i/8);bluete(px,pz,(i+k)%5?f:0xffffff,.26);if(i%4===0)inst('blatt',px+.2,.5,pz+.2,.26,.5,.2,0x3c8c40,i)}[-1,1].forEach(s=>tamariske(x+s*(w/2+1.6),z,.7,true))}
function gStatue(x,z,k){const c=gc(x,z);scheibeW(2.8,.05,0xe0cca0,x,.04,z,scene);if(k%4===0)katzenStatue(c,0,0,-1.57+(k%3-1)*.4,1.2,k%8?0xd8a050:0x4a4450);else if(k%4===1){obelisk(c.g,0,0,5.2+(k%3));c.K(0,0,.9)}else if(k%4===2)koenigStatue(c,0,0,(k%5-2)*.2,.95,k%8>4?0xd89a78:0xc8b898);else{const q=grp(0,0,0,c.g);sphinx({g:q,x0:x,z0:z,K:c.K},0,0,.9+(k%3)*.3,.5,{})}
  [-1,1].forEach(s=>{krug(c.g,s*2,1.1,.9,0x3a8a9a);c.K(s*2,1.1,.4)});for(let i=0;i<8;i++){const a=i*.785;bluete(x+Math.cos(a)*3.2,z+Math.sin(a)*3.2,i%2?0xffffff:0xf47a9a)}}
function gSaeulen(x,z,k){const c=gc(x,z);scheibeW(3.4,.05,0xdcc898,x,.04,z,scene);for(let i=0;i<3;i++){const u=-2.4+i*2.4;if((i+k)%4===0){cyl(.55,1.3,KALK,u,.65,0,c.g,true);const m=cyl(.5,1.9,KALK,u+.4,.5,1.6,c.g);m.rotation.set(1.57,0,.5);c.K(u+.4,1.6,.8)}else saeuleE(c.g,u,0,3+((i+k)%3)*.7,.42,i+k);c.K(u,0,.65)}tamariske(x-4.2,z+.4,.8);palme(x+4.4,z-1.4,5.4)}
function gHuette(x,z,k){const c=gc(x,z);lehmhaus(c,-1.4,-1.6,3.6,3,2.6,(k%3-1)*.3,k*3+4,{tx:.4,verdeck:0});netzG(c,2.6,.8,-.5-(k%2)*.5);korb(c.g,.4,1.8,1.1,0xa8bcc8);c.K(.4,1.8,.55);krug(c.g,-3.2,1.2,1,TON);c.K(-3.2,1.2,.45);if(k%2){tun(-1,2.4,.3,k,'knetet',c.g);c.K(-1,2.4,.55)}palme(x+3,z-2.4,5.2+(k%3))}
function gBootLand(x,z,k){const c=gc(x,z),r=(k%5-2)*.5;papyrusBoot(c.g,0,.05,0,r,4,1);c.S(0,0,5.2,2,r);korb(c.g,2,1.9,.9,0x6aa832);c.K(2,1.9,.5);for(let i=0;i<6;i++)schilf(x-3+i*1.1,z-2.2,1)}
function gSchilf(x,z,k){for(let i=0;i<7;i++){const a=i*.9+k,q=i?1.2+(i%3)*.9:0,px=x+Math.cos(a)*q,pz=z+Math.sin(a)*q;if(i%2)papyrus(px,pz,1.8+(i%3)*.5,4);else schilf(px,pz,1.2)}scheibeW(3,.02,0x5c9a34,x,.012,z,scene);kreis(x,z,.9)}
function gFelsen(x,z,k){for(let i=0;i<6;i++){const a=i*1.1+k,q=i?1.4+(i%3)*.7:0,r=i?.55+(i%3)*.35:1.7+(k%3)*.4,f=[0xd4a868,0xbc8c54,0xe0bc80][(i+k)%3];inst('fels',x+Math.cos(a)*q,r*(i?.45:.7),z+Math.sin(a)*q,r*1.15,r*(i?.8:1.25),r,f,a,.1,0,'a');if(r>.8)kreis(x+Math.cos(a)*q,z+Math.sin(a)*q,r*.95)}for(let i=0;i<5;i++)gras(x+Math.cos(i*1.3)*3.4,z+Math.sin(i*1.3)*3.4,.9,0xc4a848)}
function gLager(x,z,k){const c=gc(x,z);zelt(c,-.8,-.8,3.4,3,2.3,[0xd8c490,0xc86a3a,0x3a8a9a,0xa8b080][k%4],(k%5-2)*.3);matte(c.g,1,2.2,2.2,1.6,[ROTW,TUERKIS,GELBW][k%3],.2);krug(c.g,2.6,.2,1.2,TON);sack(c.g,2.6,-1.2,1);c.K(2.6,-.4,1);if(k%2){tun(.8,2.2,-.4,k,'sitzt',c.g);c.K(.8,2.2,.6)}akazie(x-3.8,z+1.6,3.4)}
function gScherben(x,z,k){const c=gc(x,z);for(let i=0;i<4;i++){const q=grp(Math.cos(i*1.8)*1.1,-.2-(i%2)*.15,Math.sin(i*1.8)*.9,c.g);q.rotation.z=(i%3-1)*.7;krug(q,0,0,.8+(i%2)*.3,[TON,TON3,TON2][(i+k)%3])}c.K(0,0,1.7);for(let i=0;i<9;i++)inst('kies',x+Math.cos(i*2.4)*(1+i*.2),.08,z+Math.sin(i*2.4)*(1+i*.2),.2,.1,.16,TON3,i);gras(x+2.4,z,.9,0xc4a848)}
/* kleine alte Stufenpyramide als Blickfang in der Wüste */
function kleinPyramide(x,z,h){const g=grp(x,0,z);for(let i=0;i<5;i++){const w=h*(1.3-i*.25);box(w,h*.2,w,[0xe0bc7c,0xd0a864][i%2],0,h*.1+i*h*.2,0,g,true).rotation.y=0}cone(h*.13,h*.2,0xecd098,0,h*1.08,0,g).rotation.y=.78;sperrKasten(x,z,h*1.32,h*1.32,0);verdeck(g,{f:.3,weit:190});for(let i=0;i<8;i++){const a=i*.8,r=h*1.05+(i%3)*.5;inst('fels',x+Math.cos(a)*r,.2,z+Math.sin(a)*r,.6,.4,.5,0xc89c60,a,0,0,'a')}}
const GRUPPEN={};
function gebietsGruppen(){
  const P=[];const setz=(G,fn,anz,r,abst)=>{let n=0;const xr=G==='sand'?[-160,-104]:G==='ufer'?[70,158]:[-112,104];const zr=G==='feld'?[17,154]:G==='hand'?[-52,14]:G==='tempel'?[TORZ+9,-53]:[TORZ+9,154];
    for(let t=0;t<2600&&n<anz;t++){const x=xr[0]+nr()*(xr[1]-xr[0]),z=zr[0]+nr()*(zr[1]-zr[0]);if(!imG(G,x,z,r*.8)||!frei(x,z,r)||P.some(p=>Math.hypot(p[0]-x,p[1]-z)<(abst||11))||verdecktWeg(x,z,4,r*.55))continue;P.push([x,z]);fn(x,z,GRUPPEN[G]=(GRUPPEN[G]||0),n);GRUPPEN[G]++;sgMark(x,z,r+.7);n++}};
  const k=fn=>(x,z,a,n)=>fn(x,z,n);
  setz('hand',k(gHof),8,4.6,14);setz('hand',k(gStapel),9,2.8,9);setz('hand',k(gTeich),2,4.4);setz('hand',k(gRast),3,2.6);setz('hand',k(gKarren),4,2.4,9);setz('hand',k(gKruege),3,2.2,9);
  setz('tempel',k(gStatue),12,3.4,13);setz('tempel',k(gSaeulen),6,4,13);setz('tempel',k(gBeet),11,3.4,10);setz('tempel',k(gTeich),4,4.4);setz('tempel',k(gRast),4,2.6);setz('tempel',k(gHof),3,4.6);
  setz('ufer',k(gHuette),9,4.2,15);setz('ufer',k(gTeich),8,4.4,12);setz('ufer',k(gBootLand),6,3,11);setz('ufer',k(gSchilf),18,2.6,8);setz('ufer',k(gStroh),4,2.8);setz('ufer',k(gRast),3,2.6);
  setz('sand',k(gFelsen),18,3.4,12);setz('sand',k(gLager),7,4,17);setz('sand',k(gSaeulen),4,4,15);setz('sand',k(gScherben),8,2.4,9);setz('sand',k(gKarren),3,2.4)}
function gebietsFelder(){let n=0;[['ufer',22],['hand',7]].forEach(Q=>{const G=Q[0];let m=0;const xr=G==='ufer'?[72,156]:[-110,100],zr=G==='ufer'?[TORZ+8,152]:[-52,14];
    const passt=(x,z,w,d)=>{for(let u=-w/2-.6;u<=w/2+.61;u+=(w+1.2)/5)for(let v=-d/2-.6;v<=d/2+.61;v+=(d+1.2)/4)if(!frei(x+u,z+v,0)||!imG(G,x+u,z+v))return false;return true};
    [[8.6,6.4],[6,4.6],[4.2,3.6]].forEach((S,j)=>{for(let t=0;t<900&&m<Q[1]*(j+1.4)/3.4;t++){const x=xr[0]+nr()*(xr[1]-xr[0]),z=zr[0]+nr()*(zr[1]-zr[0]),dreh=nr()<.5,w=dreh?S[1]:S[0],d=dreh?S[0]:S[1];if(!passt(x,z,w,d))continue;const s=['gerste','lein','zwiebel','weizen','lauch','melone','bohnen','salat'][(n*3+j)%8];acker(x,z,w,d,0,s);for(let u=-w/2;u<=w/2;u+=1.8)for(let v=-d/2;v<=d/2;v+=1.8)sgMark(x+u,z+v,1.5);if(n%7===3)tun(0,0,nr()*6,n,['knetet','worfelt','traegt'][n%3],grp(x,0,z));n++;m++}})})}
const BODEN={hand:[0xa8a850,0xc0a060,0x7cac38],tempel:[0x74b438,0xdcc898,0x86bc44],ufer:[0x5c9c30,0x8aac48,0x6a8c34],sand:[0xeed696,0xe2c484,0xddca82]};
function gebietsHaine(){const H=[];[['hand',11,13],['tempel',17,14],['ufer',16,12],['sand',10,17]].forEach(Q=>{const G=Q[0];let m=0;const xr=G==='sand'?[-160,-104]:G==='ufer'?[70,156]:[-112,104],zr=G==='hand'?[-52,14]:G==='tempel'?[TORZ+9,-53]:[TORZ+9,152];
    for(let t=0;t<3500&&m<Q[1];t++){const x=xr[0]+nr()*(xr[1]-xr[0]),z=zr[0]+nr()*(zr[1]-zr[0]);if(!imG(G,x,z,1.6)||!frei(x,z,2.4)||H.some(p=>Math.hypot(p[0]-x,p[1]-z)<(t<1800?Q[2]:Q[2]*.7)))continue;H.push([x,z]);const k=H.length;m++;
      bodenFleck(x,z,4.4+nr()*2,BODEN[G][k%3]);
      const arten_=0,arten=G==='hand'?[[3,0,4,5],[4,4,6,0],[0,6,3,5]]:G==='tempel'?[[0,0,0,5],[3,5,6,3],[0,5,0,6]]:G==='ufer'?[[0,0,5,6],[5,3,5,6],[0,3,0,6]]:[[4,4,6],[0,0,4],[4,6,4]];const A=arten[k%3];
      let n=0;for(let i=0;i<26&&n<A.length;i++){const a=i*2.39+k,q=.6+Math.sqrt(i/26)*5.2,px=x+Math.cos(a)*q,pz=z+Math.sin(a)*q;if(wasserAbstand(px,pz)>1.2&&baum(px,pz,A[n])){sgMark(px,pz,1.7);n++}}
      for(let i=0;i<(G==='sand'?7:11);i++){const a=i*2.39+k*.7,q=Math.sqrt((i+.5)/11)*5.6,px=x+Math.cos(a)*q,pz=z+Math.sin(a)*q;if(!frei(px,pz,.4))continue;
        if(G==='sand'){if(i%3===0)stein(px,pz,.35+nr()*.35,[0xd4a868,0xbc8c54][i%2],false);else gras(px,pz,.9+nr()*.5,[0xc4a848,0xb0a850,0xd0b860][i%3])}else if(G==='ufer'){if(i%3===0)papyrus(px,pz,1.3+nr(),2);else gras(px,pz,1.2+nr()*.8)}else if(i%4===3){const f=BLUETEN[k%6];for(let j=0;j<4;j++)bluete(px+Math.cos(j*1.6)*.5,pz+Math.sin(j*1.6)*.5,f)}else gras(px,pz,1+nr()*.7)}}})}
function gebietsWiesen(){
  const F=(G,fn,anz,r)=>{const xr=G==='sand'?[-162,-102]:G==='ufer'?[68,158]:[-112,104],zr=G==='hand'?[-52,14]:G==='tempel'?[TORZ+7,-53]:[TORZ+7,156];zuf((x,z,k)=>{if(!imG(G,x,z,0)||!frei(x,z,r))return false;return fn(x,z,k)},anz,r,xr[0],xr[1],zr[0],zr[1])};
  ['hand','tempel','ufer'].forEach((G,j)=>{F(G,(x,z,k)=>{if(!baum(x,z,[[3,4,6,0,6],[0,5,3,0,6],[0,5,5,3,6]][j][k%5]))return false;sgMark(x,z,1.6)},[16,22,28][j],1.6);
    F(G,(x,z,k)=>{bodenFleck(x,z,2.2+nr(),BODEN[G][k%3]);const f=BLUETEN[(k+j)%6];for(let i=0;i<7;i++){const a=i*2.39,q=Math.sqrt(i/7)*2;if(frei(x+Math.cos(a)*q,z+Math.sin(a)*q,0))bluete(x+Math.cos(a)*q,z+Math.sin(a)*q,f)}sgMark(x,z,1.3)},[8,20,14][j],1.5);
    F(G,(x,z,k)=>{stein(x,z,.45+nr()*.4,[STEIN,0xc4b494,STEIN3][k%3]);gras(x+.9,z+.4,1);sgMark(x,z,1.1)},[7,4,6][j],1.1);
    F(G,(x,z)=>{gras(x,z,1+nr()*.8);gras(x+.8,z+.5,.8+nr()*.5)},[60,70,110][j],.4)});
  F('sand',(x,z,k)=>{stein(x,z,.5+nr()*.7,[0xd4a868,0xbc8c54,0xe0bc80][k%3]);sgMark(x,z,1.1)},30,1.1);
  F('sand',(x,z,k)=>{const r=1.8+nr()*2.4;inst('duene',x,.0,z,r*1.9,.5+r*.3,r*1.1,k%2?SAND3:SAND2,nr()*.7-.35,0,0,'a');sgMark(x,z,r)},46,2.6);
  F('sand',(x,z,k)=>{gras(x,z,.7+nr()*.7,[0xc4a848,0xa8a448,0xd0b860][k%3]);inst('kies',x+1.1,.08,z+.6,.2,.12,.18,0xc89c60,k)},130,.4);
  /* letzte Lücken im gleichmäßigen Raster */
  let q=9173;const z0=()=>{q=(q*16807)%2147483647;return q/2147483647};
  for(let gx=-158;gx<158;gx+=6)for(let gz=TORZ+8;gz<156;gz+=6){const x=gx+z0()*4,z=gz+z0()*4,k=Math.floor(z0()*12),G=gebiet(x,z);if(G==='feld'||!frei(x,z,.5)||wasserAbstand(x,z)<1)continue;
    if(G==='sand'){if(k<7)gras(x,z,.6+z0()*.5,0xc8ac50);else if(k<10)inst('kies',x,.1,z,.3,.18,.26,[0xd4a868,0xbc8c54][k%2],k);continue}gras(x,z,.8+z0()*.6,[0x62a832,0x7cb23c,0xa4bc48][k%3]);if(k<(G==='tempel'?4:2))bluete(x+.7,z+.3,BLUETEN[k+1])}}
/* Ostufer und Nordosten: Gehöfte, Haine, Felder, Herden und Leute entlang der äußeren Wege */
function ostufer(){const W=netz();let n=0;
  [21,22,23,20,17].forEach(wi=>{const w=W[wi];let rest=7,seite=wi%2?1:-1;for(let i=2;i<w.length-2;i++){rest-=Math.hypot(w[i][0]-w[i-1][0],w[i][1]-w[i-1][1]);if(rest>0)continue;rest=13;seite=-seite;
      for(const q of [seite,-seite]){const a=w[i-2],b=w[i+2],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;let ok=false;for(const o of [8.5,11]){const x=w[i][0]-(b[1]-a[1])/l*o*q,z=w[i][1]+(b[0]-a[0])/l*o*q;const art=n%6,r=art===0||art===3?4:art===2?3.4:2.6;
          if(x<112&&z>-128||Math.abs(x)>160||z<TORZ+8||z>155||wasserAbstand(x,z)<r+.5||!frei(x,z,r)||verdecktWeg(x,z,4,r*.5))continue;
          if(art===0)gHof(x,z,n);else if(art===3)gHuette(x,z,n);else if(art===1){herde(x,z,['rind','schaf','ziege','gans'][(n>>1)%4],3,1.5,1.1,.15*(n%2?1:-1),n);bodenFleck(x,z,3.2,BODEN.ufer[n%3])}
          else if(art===2){const s=['gerste','lein','zwiebel','weizen','bohnen'][n%5];if(!frei(x,z,4))continue;acker(x,z,5.4,4.2,0,s);tun(0,0,n,n,['worfelt','traegt'][n%2],grp(x+3.4,0,z))}
          else if(art===4){bodenFleck(x,z,3.6,BODEN.ufer[n%3]);[[0,0,0],[1.9,1.2,5],[-1.6,1.5,6],[-1,-1.8,3]].forEach(p=>baum(x+p[0],z+p[1],p[2]))}else gSchilf(x,z,n);
          sgMark(x,z,r+.4);n++;ok=true;break}if(ok)break}}});
  /* lockere Wäldchen in den noch freien Flächen */
  for(let t=0,k=0;t<2500&&k<30;t++){const x=108+nr()*52,z=TORZ+8+nr()*340;if(x<122&&z>-128||!frei(x,z,2.2)||wasserAbstand(x,z)<2.5)continue;bodenFleck(x,z,3+nr()*1.5,BODEN.ufer[k%3]);let m=0;for(let i=0;i<12&&m<3;i++){const a=i*2.39+k,px=x+Math.cos(a)*(.5+i*.35),pz=z+Math.sin(a)*(.5+i*.35);if(baum(px,pz,[0,5,3,6][(k+m)%4])){sgMark(px,pz,1.7);m++}}for(let i=0;i<4;i++)if(i%2)papyrus(x+Math.cos(i*1.6)*3,z+Math.sin(i*1.6)*3,1.3,2);else gras(x+Math.cos(i*1.6)*3,z+Math.sin(i*1.6)*3,1.4);k++}}
function gebietsHerden(){[[-20,-8,'esel',2,'hand'],[-88,-8,'ziege',3,'hand'],[62,-24,'gans',4,'hand'],[-14,-48,'ziege',3,'hand'],[26,-18,'katze',3,'hand'],
    [14,-90,'gans',4,'tempel'],[44,-104,'ibis',4,'tempel'],[-38,-62,'katze',3,'tempel'],[16,-142,'ibis',3,'tempel'],[-88,-72,'schaf',3,'tempel'],
    [124,134,'rind',3,'ufer'],[140,60,'ente',5,'ufer'],[124,-20,'gans',4,'ufer'],[140,-82,'rind',3,'ufer'],[112,-134,'ibis',5,'ufer'],[138,112,'ziege',3,'ufer'],[100,-160,'ente',4,'ufer'],[146,26,'schaf',4,'ufer'],
    [-140,46,'gazelle',4,'sand'],[-146,-50,'gazelle',3,'sand'],[-120,122,'ziege',3,'sand'],[-126,-44,'esel',2,'sand'],[-150,-132,'gazelle',3,'sand'],[-146,135,'gazelle',4,'sand']].forEach((q,k)=>{
    let p=null,R=5;for(;R>=2.8&&!p;R-=.5)p=suche(q[0],q[1],R,(x,z)=>imG(q[4],x,z,R)&&!HERDEN.some(h=>Math.hypot(h.x-x,h.z-z)<11));if(!p)return;R+=.5;const gross=q[2]==='rind'||q[2]==='esel';
    sgMark(p[0],p[1],R+.2);bodenFleck(p[0],p[1],R*.8,BODEN[q[4]][k%3]);herde(p[0],p[1],q[2],q[3],Math.max(1.4,R-(gross?2:1.3)),Math.max(1,R-(gross?2.8:2)),(.14+(k%3)*.03)*(k%2?1:-1),k);
    for(let i=0;i<9;i++){const a=i*.7+k,px=p[0]+Math.cos(a)*(R+.9),pz=p[1]+Math.sin(a)*(R+.9);if(frei(px,pz,.3))gras(px,pz,1,q[4]==='sand'?0xc4a848:null)}})}
function gebietsBlickfaenge(){
  [[-146,112,6.4],[-148,-66,7.6],[-152,-40,4.4],[-122,50,5],[-150,150,5.4],[-116,-182,6]].forEach(q=>{for(let h=q[2];h>=3.4;h-=1.2){const p=suche(q[0],q[1],h*.95,(x,z)=>x<sandX(z)-h&&!verdecktWeg(x,z,h+1,h*.7));if(!p)continue;kleinPyramide(p[0],p[1],h);sgMark(p[0],p[1],h+1.5);break}});
  [[-96,-8,10],[64,8,9],[130,62,10.5],[140,-138,11],[14,-60,9],[-100,-176,10],[150,148,9]].forEach(q=>{const p=suche(q[0],q[1],3.6,(x,z)=>!verdecktWeg(x,z,10,1.4)&&wasserAbstand(x,z)>4);if(p){riesenSykomore(p[0],p[1],q[2]);sgMark(p[0],p[1],4.6)}});
  [[-58,10,7],[148,6,6.6]].forEach(q=>{const p=suche(q[0],q[1],3.2,(x,z)=>!verdecktWeg(x,z,9,1.6)&&wasserAbstand(x,z)>3);if(p){taubenturm(p[0],p[1],q[2]);sgMark(p[0],p[1],4)}});
  [[20,-130,8.5],[-96,-60,7],[20,-182,8]].forEach(q=>{const p=suche(q[0],q[1],2.2,(x,z)=>!verdecktWeg(x,z,9,1)&&wasserAbstand(x,z)>3);if(p){const g=grp(p[0],0,p[1]);obelisk(g,0,0,q[2]);verdeck(g,{f:.35});kreis(p[0],p[1],1.4);sgMark(p[0],p[1],2.8);for(let i=0;i<14;i++){const a=i*.45;bluete(p[0]+Math.cos(a)*2.4,p[1]+Math.sin(a)*2.4,i%2?0xffffff:0xf6d040)}}})}
/* ==================== Eingang, Ausgang und Festplatz ==================== */
/* sich verjüngender Torturm (vier Seiten) */
function pylon(g,x,z,w,d,h,f){const geo=gK('pyl',()=>{const q=new THREE.CylinderGeometry(.76,1,1,4,1,false);q.rotateY(Math.PI/4);return q});teilG(geo,f||LEHM3,x,h/2,z,w*.707,h,d*.707,g,true);box(w*.84,.4,d*.86,KALK,x,h+.2,z,g,true);box(w*.9,.14,d*.92,TUERKIS,x,h+.45,z,g);[.3,.72].forEach((q,i)=>{const s=1-.24*q;box(w*s+.1,.3,d*s+.1,i?ROTW:TUERKIS,x,h*q,z,g)})}
let TORKOPF=null;
function torBauen(){
  ausgang=(function(){const g=grp(0,0,TORZ);g.userData.keep=1;const fest=grp(0,0,0,g);[-1,1].forEach(s=>{pylon(fest,s*5.6,0,3.4,2.6,6.8);cyl(.1,2.4,HOLZ2,s*5.6,8.4,0,fest);box(1.2,.7,.07,s<0?ROTW:BLAUW,s*5.6+.65,9.2,0,fest)});
    const kp=grp(0,0,0,g);TORKOPF=kp;box(8.4,1.3,.6,KALK,0,5.7,0,kp,true);box(8.8,.26,.85,TUERKIS,0,6.5,0,kp);
    const s=schildText('Ausgang','#fff6e0',4.8,1.15);s.position.set(0,5.7,.33);kp.add(s);vm(kp);
    const fl=[-1,1].map(s=>{const p=grp(s*4.05,0,0,g);for(let i=0;i<7;i++)box(.55,4,.22,i%2?HOLZ:HOLZ2,s*-(.3+i*.57),2.05,0,p,true);[.7,2.1,3.5].forEach(y=>box(3.9,.24,.3,GOLD,s*-2,y,0,p));sph(.28,GOLD,s*-3.5,2.1,.2,p);vmVerschm(p);return p});vmVerschm(fest);
    kreis(-5.6,TORZ,1.8);kreis(5.6,TORZ,1.8);return {g,fl,offen:0}})();
  /* Lehmmauer mit Palmen entlang der Torlinie (am Nil unterbrochen) */
  for(let x=8.6;x<=180;x+=3)[-1,1].forEach(s=>{const X=s*x;if(Math.abs(X-nilX(TORZ))<NILB/2+2)return;inst('box',X,1.1,TORZ,3.05,2.2,1.1,LEHM2,0,0,0,'a');inst('box',X,2.3,TORZ,3.1,.25,1.35,LEHM3,0,0,0,'a');const q=nr();if(q<.16)palmeFern(X+nr()*3,TORZ-3-nr()*7,4+nr()*4);else if(q<.34)tamariske(X+nr()*2,TORZ+1.6+nr()*1.6,.6+nr()*.8,false)})}
function namensSchild(w,h){const c=document.createElement('canvas');c.width=900;c.height=200;const t=c.getContext('2d');t.fillStyle='#fff3d4';t.fillRect(0,0,900,200);t.strokeStyle='#1f7a76';t.lineWidth=12;t.strokeRect(6,6,888,188);t.fillStyle='#3e2a10';t.textAlign='center';t.textBaseline='middle';
  const name=String(CONFIG.spielname),W=name.split(' '),setz=f=>{t.font='bold '+f+'px Andika,Arial,sans-serif'},breit=z=>Math.max(...z.map(q=>t.measureText(q).width));let best=null;
  const wahl=[[name]];for(let i=1;i<W.length;i++)wahl.push([W.slice(0,i).join(' '),W.slice(i).join(' ')]);
  wahl.forEach(z=>{let f=z.length>1?76:112;setz(f);while(f>20&&breit(z)>840){f-=2;setz(f)}if(!best||f>best.f)best={z,f}});setz(best.f);best.z.forEach((q,i)=>t.fillText(q,450,best.z.length>1?58+i*88:104,850));
  return new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c)}))}
/* Eingangstor mit zwei Türmen, Namensschild und Katze Miu */
function eingangBauen(){const ez=136;
  [-1,1].forEach(s=>{const g=grp(s*8.4,0,ez);pylon(g,0,0,2.6,2.2,5.4);verdeck(g,{f:.3});kreis(s*8.4,ez,1.4);dattel(s*12.6,ez-2,6.6);laterne(s*10.6,ez+3)});
  const bn=grp(0,0,ez);[-.1].forEach(()=>rohr(bn,[-7.4,4.9,0],[7.4,4.9,0],.17,HOLZ2));box(8.7,2.05,.3,TUERKIS,0,3.75,0,bn,true);const s=namensSchild(8.3,1.84);s.position.set(0,3.75,.17);bn.add(s);const s2=s.clone();s2.rotation.y=Math.PI;s2.position.z=-.17;bn.add(s2);[-3.4,3.4].forEach(x=>rohr(bn,[x,4.75,0],[x,4.9,0],.06,HOLZ3));verdeck(bn,{weg:1});
  /* Katze Miu begrüßt auf einem Sockel */
  const w=grp(5.2,0,139.4);cyl(1.2,.6,STEIN3,0,.3,0,w,true);cyl(1.28,.14,TUERKIS,0,.62,0,w);const m=katze(w,0,.68,0,-2.2,1.35,{band:1});leben(w,u=>{m.kopf.rotation.y=Math.sin(u*.8)*.35;m.kopf.rotation.x=Math.sin(u*1.7)*.1;m.schwanz.rotation.y=Math.sin(u*2.6)*.35},0);vm(m.kopf);vm(m.schwanz);vm(m.g,m.kopf,m.schwanz);kreis(5.2,139.4,1.4);
  tun(-6.2,141,.5,2,'winkt',scene);kreis(-6.2,141,.55);
  [[-5.2,131.6],[5.4,131.4],[-4.6,146.4],[4.8,147.4]].forEach((p,i)=>{if(i>1)wimpel(p[0]*1.5,p[1],4,BUNT[i],BUNT[i+2]);else{const g=grp(p[0]*1.25,0,p[1]);krug(g,0,0,1.5,TON);krug(g,.9,.4,1,TON3);kreis(p[0]*1.25+.3,p[1]+.2,1.1)}})}
function festBauen(){
  const z0=FEST.z-12.5;
  const b=grp(0,0,z0);box(19,1,6,LEHM2,0,.5,0,b,true);box(19.4,.22,6.4,KALK,0,1.08,0,b);for(let i=0;i<18;i++)box(.55,.8,.1,i%2?TUERKIS:GOLD,-8.9+i*1.05,.55,3.05,b);
  const kul=grp(0,0,0,b);[-9,-4.6,4.6,9].forEach(x=>{cyl(.42,7,KALK,x,4.6,-2.2,kul,true);[2,6.8].forEach(y=>cyl(.48,.35,TUERKIS,x,y,-2.2,kul));cyl(.75,.7,0x5aa83c,x,8.4,-2.2,kul).scale.set(.75,.7,.75)});
  box(19.4,.55,1,LEHM3,0,9,-2.2,kul,true);box(19.6,.22,1.2,ROTW,0,9.4,-2.2,kul);box(14,5.2,.3,0x2a6a8a,0,3.7,-2.9,kul,true);
  box(10.6,2.7,.3,KALK,0,6.6,-2.35,kul,true);const gs=schildText('Geschafft!','#fff0c8',10,2.5);gs.position.set(0,6.6,-2.17);kul.add(gs);verdeck(kul,{f:.22,weit:210,reich:48});
  const bf=grp(0,0,0,b);bf.userData.keep=1;lebendig.push({o:{userData:{anim:()=>{bf.visible=camera.position.z<TORZ+60}}},ph:0});
  const m=katze(bf,0,1.18,.6,-1.57,1.5,{band:1});vm(m.kopf);vm(m.schwanz);vm(m.g,m.kopf,m.schwanz);
  [-7,-5.2,-3.2,3.2,5.2,7].forEach((x,i)=>tun(x,.3,0,i,'jubelt',bf,1.15,{s:1}));
  sperrKasten(-4.9,z0,9.8,6.6,0);sperrKasten(4.9,z0,9.8,6.6,0);
  [-1,1].forEach(s=>{dattel(s*14.5,z0,7);dattel(s*18,z0+5,5.6);[-5,8,13].forEach(q=>{const g=grp(s*15.5,0,FEST.z+q);bank(g,0,0,1.5708);sperrKasten(s*15.5,FEST.z+q,.9,2.4,0)});[[12,-18],[19,-3],[21,9],[12,15]].forEach(q=>laterne(s*q[0],FEST.z+q[1]))})}
/* ==================== Finale: Nilfest mit Laternenbooten, Parade, Abendstimmung, Feuerwerk ==================== */
let HIMMELSLATERNEN=null;
function FINALESCHAU(t){if(TORKOPF)TORKOPF.visible=Math.abs(camera.position.z-TORZ)>=7;const nah=camera.position.z<TORZ+58&&Math.abs(camera.position.x)<80;parade.forEach(p=>p.o.visible=nah);
  /* Himmelslaternen steigen von den Festbecken auf */
  if(!HIMMELSLATERNEN){const n=60,P=new Float32Array(n*3),geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(P,3));const m=new THREE.Points(geo,new THREE.PointsMaterial({color:0xffb040,size:1.5,map:punktTx(),transparent:true,depthWrite:false}));m.frustumCulled=false;scene.add(m);HIMMELSLATERNEN={P,geo,n,m}}
  const H=HIMMELSLATERNEN;H.m.visible=nah;for(let i=0;i<H.n;i++){const u=(t*.045+i*.0618*3)%1,s=i%2?1:-1;H.P[i*3]=s*(18+((i*7)%23))+Math.sin(t*.5+i)*1.5;H.P[i*3+1]=t*.045+i*.185<1?-50:1+u*30;H.P[i*3+2]=FEST.z-16+((i*11)%27)}H.geo.attributes.position.needsUpdate=true}
/* Laterne: leuchtet immer hell */
function lampion(g,x,y,z,k,s){s=s||1;const f=[0xffb030,0xff7a3a,0xffe060,0xff5a7a,0x6ae0d0][k%5];lbox(.42*s,.5*s,.42*s,f,x,y,z,g);box(.5*s,.1*s,.5*s,HOLZ3,x,y+.3*s,z,g);box(.5*s,.1*s,.5*s,HOLZ3,x,y-.3*s,z,g)}
function nilfest(){const nur=g=>{g.userData.keep=1;lebendig.push({o:{userData:{anim:()=>{g.visible=camera.position.z<TORZ+64}}},ph:0})};
  [-1,1].forEach(s=>{const x=s*29,z=FEST.z-2,w=17,d=28;const g=grp(0,0,0);nur(g);
    box(w,.05,d,0x2a6a9c,x,.1,z,g);[-1,1].forEach(q=>{box(w+1.2,.44,.6,STEIN3,x,.22,z+q*(d/2+.3),g);box(.6,.44,d,STEIN3,x+q*(w/2+.3),.22,z,g)});
    [[x-w/2-.4,z-d/2-.4,x+w/2+.4,z-d/2-.4],[x-w/2-.4,z+d/2+.4,x+w/2+.4,z+d/2+.4],[x-w/2-.4,z-d/2-.4,x-w/2-.4,z+d/2+.4],[x+w/2+.4,z-d/2-.4,x+w/2+.4,z+d/2+.4]].forEach(q=>sperrLinie(q[0],q[1],q[2],q[3],.25));for(let u=-w/2+1.6;u<w/2-1;u+=2.6)for(let v=-d/2+1.6;v<d/2-1;v+=2.6)kreis(x+u,z+v,1.5);
    /* Schwimmlaternen und Laternen auf dem Rand */
    for(let i=0;i<22;i++){const px=x-w/2+1.4+((i*37)%140)/10,pz=z-d/2+1.4+((i*61)%250)/10;lampion(g,px,.42,pz,i,.75);cyl(.5,.06,0x3c8c34,px,.15,pz,g)}for(let i=0;i<8;i++){const pz=z-d/2+i*d/7;cyl(.09,2.2,HOLZ2,x-s*(w/2+.9),1.1,pz,g);lampion(g,x-s*(w/2+.9),2.45,pz,i)}vm(g);
    /* zwei Boote mit Laternen gleiten im Becken */
    [0,1].forEach(j=>{const b=segelboot(j+(s>0?1:0));for(let i=0;i<5;i++)lampion(b,-2+i,1.35+(i%2)*.15,j?-.9:.9,i+j,.8);vm(b);const f=t=>{const a=t*.18*s+j*3.14;b.position.set(x+Math.cos(a)*(w/2-4.6),-.05,z+Math.sin(a)*(d/2-5));b.rotation.y=Math.atan2(-Math.cos(a)*(d/2-5)*s,-Math.sin(a)*(w/2-4.6)*s)};f(0);b.userData.keep=1;b.userData.anim=f;lebendig.push({o:{userData:{anim:t=>{b.visible=camera.position.z<TORZ+64;if(b.visible)f(t)}}},ph:0})})});
  /* Laternenketten über dem Festplatz */
  const k=grp(0,0,0);nur(k);[-20.5,-8,6].forEach((dz,r)=>{[-1,1].forEach(s=>cyl(.14,6.4,HOLZ2,s*17.5,3.2,FEST.z+dz,k));for(let i=0;i<=20;i++){const x=-17.5+i*1.75,y=6.3-Math.sin(i/20*Math.PI)*1.1;lampion(k,x,y-.4,FEST.z+dz,i+r,.7);if(i<20){const y2=6.3-Math.sin((i+1)/20*Math.PI)*1.1;rohr(k,[x,y,FEST.z+dz],[x+1.75,y2,FEST.z+dz],.02,HOLZ3)}}[-1,1].forEach(s=>kreis(s*17.5,FEST.z+dz,.3))});vm(k)}
function paradeBauen(){
  const tier2=(fn,s)=>p=>{const w=grp(0,0,0,p),t=fn(w);t.g.scale.setScalar(s);const teile=[t.kopf,t.schwanz].filter(q=>q);ohneSchatten(w);teile.forEach(q=>vm(q));vm(t.g,...teile);w.userData.anim=u=>{t.g.rotation.z=Math.sin(u*6)*.05;if(t.kopf)t.kopf.rotation.y=Math.sin(u*2.4)*.35;if(t.schwanz)t.schwanz.rotation.y=Math.sin(u*4)*.35};return w};
  const fahne=k=>p=>{const w=grp(0,0,0,p),m=mensch(w,k,{});m.g.rotation.y=Math.PI/2;cyl(.05,1.9,HOLZ2,0,-1.2,.1,m.ar);box(.06,.6,.9,BUNT[k%8],0,-1.9,.55,m.ar);ohneSchatten(w);vm(m.g,m.bl,m.br,m.al,m.ar);m.g.userData.frei=0;w.userData.anim=u=>{const q=Math.sin(u*6)*.7;m.bl.rotation.x=q;m.br.rotation.x=-q;m.al.rotation.x=-q;m.ar.rotation.z=2.5+Math.sin(u*5)*.2};return w};
  [tier2(w=>katze(w,0,0,0,0,1,{band:1}),1.4),fahne(1),tier2(w=>rind(w,1),.95),fahne(4),tier2(w=>esel(w,0,1,1),1),tier2(w=>vogel(w,'gans'),1.5),fahne(3),tier2(w=>ziege(w,2),1.1),tier2(w=>vogel(w,'ibis'),1.2),fahne(6),tier2(w=>schaf(w,0),1.1),p=>{const w=grp(0,0,0,p);schlitten(w,0,0,0,0);const b=segelboot(2);b.scale.setScalar(.55);b.position.set(0,.35,0);w.add(b);vmVerschm(w);return w},fahne(7),tier2(w=>rind(w,3),.8)].forEach((f,i)=>{const o=f(scene);o.position.set(-20-i*3.8,0,FEST.z+2);parade.push({o,i})})}
  
/* ==================== Landschaft (instanziert) ==================== */
/* Belegungsraster: Wege, Wasser, Orte, Brücken, Eingang und Festplatz sind besetzt */
const SG=new Uint8Array(181*200);
function sgMark(x,z,r){for(let j=Math.max(0,Math.floor((z-r+238)/2));j<=Math.min(199,Math.ceil((z+r+238)/2));j++)for(let i=Math.max(0,Math.floor((x-r+180)/2));i<=Math.min(180,Math.ceil((x+r+180)/2));i++){const cx=i*2-180,cz=j*2-238;if((cx-x)*(cx-x)+(cz-z)*(cz-z)<=r*r)SG[j*181+i]=1}}
function frei(x,z,r){r=r||0;const P=[[0,0],[r,0],[-r,0],[0,r],[0,-r],[r*.7,r*.7],[-r*.7,r*.7],[r*.7,-r*.7],[-r*.7,-r*.7]];return P.every((q,k)=>{if(k&&!r)return true;const i=Math.round((x+q[0]+180)/2),j=Math.round((z+q[1]+238)/2);return i>=0&&i<181&&j>=0&&j<200&&!SG[j*181+i]})}
let _wp=null;
function verdecktWeg(x,z,h,r){/* auch südlich vor einem Ort keine hohen Kronen */if(h>3&&EXTRAZONEN.some(e=>e.R&&Math.abs(x-e.x)<e.R&&z>e.z+3&&z<e.z+e.R+8))return true;if(!_wp){_wp={};WEGE.forEach(w=>{for(let k=0;k<w.length-1;k++){const a=w[k],b=w[k+1],n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])));for(let i=0;i<n;i++){const px=a[0]+(b[0]-a[0])*i/n,pz=a[1]+(b[1]-a[1])*i/n;(_wp[Math.round(px)]=_wp[Math.round(px)]||[]).push(pz)}}})}
  for(let q=Math.round(x-r-1);q<=Math.round(x+r+1);q++){const L=_wp[q];if(L&&L.some(pz=>{const s=z-pz;if(s<.6||s>10)return false;const y=1.8+.55*s;return y<h*1.2&&y>h*.38}))return true}return false}
function zuf(fn,anz,r,x0,x1,z0,z1){let k=0,t=0;x0=x0==null?-162:x0;x1=x1==null?162:x1;z0=z0==null?TORZ+4:z0;z1=z1==null?157:z1;while(k<anz&&t++<anz*30){const x=x0+nr()*(x1-x0),z=z0+nr()*(z1-z0);if(!frei(x,z,r))continue;if(fn(x,z,k)!==false)k++}}
function sgBauen(){WEGE.forEach(w=>{for(let k=0;k<w.length-1;k++){const a=w[k],b=w[k+1],n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/1.5));for(let i=0;i<=n;i++)sgMark(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n,3.3)}});
  GEW.forEach(q=>q.s.forEach(p=>sgMark(p[0],p[1],q.w/2+2.2)));BRUECKEN.forEach(m=>sgMark(m.x,m.z,m.L/2+2));sgMark(STEG.x-5,STEG.z,9);EXTRAZONEN.forEach(e=>{if(e.R)sgMark(e.x,e.z,e.R-.3)});sgMark(0,139,13);sgMark(0,150,8);sgMark(0,TORZ,9);sgMark(0,FEST.z,23);for(let x=-24;x<=24;x+=3)sgMark(x,FEST.z-10,7);
  PLAETZE.forEach(p=>sgMark(p[0],p[1],p[2]+1));HPLAETZE.forEach(q=>sgMark(wegX(q[0]),q[0],q[1]+2))}
/* Gebiet Felder und Dorf (diese Etappe voll ausgebaut): zwischen Wüstenrand und Nil, südlich der Handwerker */
const imFeld=(x,z,r)=>z>15+(r||0)*.5&&z<157&&x>sandX(z)+5&&x<nilX(z)-NILB/2-2;
const BLUETEN=[0xffffff,0xf6d040,0xf47a9a,0x8a8ae8,0xff8a4a,0xe8484a];
let _bk=0;
function bodenFleck(x,z,r,f){const n=13,V=[x,0,z],N=[0,1,0],I=[],y=.0022+(_bk++%8)*.0011;for(let i=0;i<n;i++){const a=i*6.283/n,q=r*(.68+nr()*.5);V.push(x+Math.cos(a)*q,0,z+Math.sin(a)*q*.86);N.push(0,1,0)}for(let i=0;i<n;i++)I.push(0,1+(i+1)%n,1+i);for(let i=1;i<V.length;i+=3)V[i]=y;
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(V),3));g.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(N),3));g.setIndex(I);const m=new THREE.Mesh(g,mat(f));m.receiveShadow=true;scene.add(m)}
function suche(x,z,r,nur){for(let q=0;q<30;q+=1.5)for(let i=0;i<Math.max(1,Math.round(q*1.6));i++){const a=i*6.283/Math.max(1,Math.round(q*1.6))+q,px=x+Math.cos(a)*q,pz=z+Math.sin(a)*q;if(Math.abs(px)>156||pz<TORZ+8||pz>154)continue;if(frei(px,pz,r)&&!colliders.some(c=>Math.hypot(c.x-px,c.z-pz)<c.r+r*.5)&&(!nur||nur(px,pz)))return[px,pz]}return null}
function baum(x,z,k){if(!frei(x,z,1.1))return false;const q=k%7;
  if(q<3){const h=5+nr()*2.8;if(verdecktWeg(x,z,h+.8,3.4))return false;dattel(x,z,h)}else if(q===3){const h=4.6+nr()*2.4;if(verdecktWeg(x,z,h,2.4))return false;sykomore(x,z,h)}else if(q===4){const h=4+nr()*1.8;if(verdecktWeg(x,z,h+.3,2.4))return false;akazie(x,z,h)}else if(q===5){tamariske(x,z,.8+nr()*.55)}else{busch(x,z,.7+nr()*.5)}return true}
/* ---------- große Blickfänge ---------- */
/* Taubenturm aus Lehm: Kegel mit vielen Nistlöchern, oben und ringsum Tauben */
function taubenturm(x,z,h){const g=grp(x,0,z),F=KALK;cyl(2.3,.5,LEHM4,0,.25,0,g,true);cyl(1.9,h*.7,F,0,h*.35+.3,0,g,true);halbkugel(1.9,h*.36,F,0,h*.7+.2,0,g);cone(.45,1,LEHM2,0,h*1.1+.5,0,g);
  [.34,.55,.75].forEach((q,j)=>{liegend(ring(2.0,.09,[TUERKIS,LEHM4,ROTW][j],0,h*q+.35,0,g,0,18));for(let i=0;i<10;i++){const a=i*.628+j*.3;sph(.17,0x3a2618,Math.cos(a)*1.86,h*q-.15,Math.sin(a)*1.86,g,1,1.2,1);rohr(g,[Math.cos(a)*1.8,h*q-.42,Math.sin(a)*1.8],[Math.cos(a)*2.35,h*q-.42,Math.sin(a)*2.35],.05,HOLZ2)}});
  [[.4,.34,2.25],[2.6,.55,2.25],[4.7,.75,2.2]].forEach(t=>{const a=t[0],y=h*t[1]-.2;sph(.22,0x9aa4b0,Math.cos(a)*t[2],y,Math.sin(a)*t[2],g,1.4,.85,.85);sph(.12,0xb8c0cc,Math.cos(a)*(t[2]+.25),y+.18,Math.sin(a)*(t[2]+.25),g)});
  kreis(x,z,2.35);verdeck(g,{f:.3,weit:200});
  /* Taubenschwarm kreist um den Turm */
  const s=grp(x,h+2,z);for(let i=0;i<9;i++){const a=i*.7,b=grp(Math.cos(a)*(3.4+(i%3)*.7),(i%4)*.5,Math.sin(a)*(3.4+(i%3)*.7),s);b.rotation.y=-a-1.57;sph(.2,0xf4f2ee,0,0,0,b,1.5,.7,.7);[-1,1].forEach(q=>{const f=box(.26,.04,.55,0xd8dce4,0,.05,q*.3,b);f.rotation.x=-q*.4})}ohneSchatten(s);vm(s);leben(s,t=>{s.rotation.y=-t*.55;s.position.y=h+2+Math.sin(t*1.1)*.6},0)}
function riesenSykomore(x,z,h){sykomore(x,z,h,false);for(let i=0;i<6;i++){const a=i*1.05;inst('stab',x+Math.cos(a)*1.1,.45,z+Math.sin(a)*1.1,.32,1.8,.32,0x7a5a3c,0,Math.sin(a)*.8,-Math.cos(a)*.8,'a')}kreis(x,z,1.7);
  const g=grp(x,0,z);[[2.7,.4],[-2.6,1.2]].forEach((p,i)=>{bank(g,p[0],p[1],i?1.3:-1.4);sperrKasten(x+p[0],z+p[1],.9,2.3,i?1.3:-1.4)});krug(g,1,2.6,1.2,TON);kreis(x+1,z+2.6,.45)}
/* ---------- kleine Gruppen zwischen den Wegen ---------- */
function gKruege(x,z,k){const g=grp(x,0,z);[[0,0,1.5],[1.1,.3,1.1],[-.9,.5,1],[.2,1,.8],[-.5,-.8,1.2]].forEach((p,i)=>krug(g,p[0],p[1],p[2],[TON,TON3,TON2][(i+k)%3]));kreis(x,z,1.6);gras(x+2,z,1);gras(x-1.9,z-.5,1.2)}
function gStroh(x,z,k){const g=grp(x,0,z);strohhaufen(g,0,0,1.25);strohhaufen(g,2.1,.8,.8);for(let i=0;i<3;i++)garbe(g,-2+i*.5,1.4-i*.8,1,i);kreis(x,z,1.5);kreis(x+2.1,z+.8,1);kreis(x-1.6,z+.6,1)}
function gSchuppen(x,z,k){const g=grp(x,0,z),c={g,x0:x,z0:z,V:[],K:(a,b,r)=>kreis(x+a,z+b,r),S:(a,b,w,t,r)=>sperrKasten(x+a,z+b,w,t,r||0),L:()=>{}};const rot=(nr()-.5)*.9;lehmhaus(c,0,0,3.6+(k%2),3,2.7,rot,k*3+1,{tx:.4});krug(g,2.9,1.2,1.1,TON);kreis(x+2.9,z+1.2,.45);korb(g,-2.8,1.4,1,[KORN,0x4c9830,0xc86a1c][k%3]);kreis(x-2.8,z+1.4,.5);c.V.forEach(q=>verdeck(q[0],q[1]));dattel(x-3.6,z-2,5.4+(k%3));busch(x+3.2,z-1.6,.9)}
function gRast(x,z,k){const g=grp(x,0,z),c={g,x0:x,z0:z,K:(a,b,r)=>kreis(x+a,z+b,r)};sonnendach(c,0,0,3.2,2.3,2.4,[ROTW,TUERKIS,ORANGEW,BLAUW][k%4],LEINEN,0);matte(g,0,.1,2.6,1.6,0xd8b058);tun(-.6,-.2,.3,k,'sitzt',g);kreis(x-.6,z-.2,.55);krug(g,.9,0,.8,TON);korb(g,.4,.5,.6,0xc86a1c);kreis(x+.7,z+.2,.6);for(let i=0;i<4;i++)gras(x-2.4+i*1.6,z-1.9,1.1)}
function gKarren(x,z,k){const g=grp(x,0,z);g.rotation.y=nr()*6;box(2.8,.25,1.6,HOLZ,0,.95,0,g,true);[-1,1].forEach(s=>{const r=liegend(ring(.68,.1,HOLZ3,-.4,.76,s*.98,g,0,14));r.rotation.x=0;for(let i=0;i<3;i++){const q=box(.08,1.3,.08,HOLZ2,-.4,.76,s*.98,g);q.rotation.z=i*1.047}box(2.8,.4,.1,HOLZ2,0,1.25,s*.75,g)});[-1,1].forEach(s=>rohr(g,[1.4,.95,s*.5],[3,.1,s*.35],.07,HOLZ2));
  if(k%3===0)for(let i=0;i<4;i++){garbe(g,-.9+i*.6,(i%2-.5)*.5,.8,i);g.children.slice(-1)[0].position.y=1}else if(k%3===1)for(let i=0;i<4;i++)krug(g,-.9+i*.62,(i%2-.5)*.5,.75,TON,1.05);else for(let i=0;i<3;i++)sack(g,-.8+i*.75,(i%2-.5)*.3,.9,1.05);kreis(x,z,1.7)}
/* kleiner Teich mit Seerosen, Schilf und Papyrus (Wasser, nicht begehbar) */
function gTeich(x,z,k){const rx=2.6+nr()*.8,rz=1.8+nr()*.5,g=grp(0,0,0);[[rx+.8,rz+.8,0xb89860,.03],[rx,rz,0x4aa8c4,.05],[rx*.55,rz*.55,0x358cb0,.06]].forEach(q=>{const m=cyl(1,.04,q[2],x,q[3],z,g);m.scale.set(q[0],.04,q[1])});
  const n=16;for(let i=0;i<n;i++){const a=i/n*6.283,b=(i+1)/n*6.283;sperrLinie(x+Math.cos(a)*(rx+.2),z+Math.sin(a)*(rz+.2),x+Math.cos(b)*(rx+.2),z+Math.sin(b)*(rz+.2),.2)}sperrKasten(x,z,rx*1.2,rz*1.2,0);
  for(let i=0;i<5;i++){const a=i*1.4+k,px=x+Math.cos(a)*rx*.62,pz=z+Math.sin(a)*rz*.62;cyl(.38,.04,0x4c9c34,px,.1,pz,g);if(i%2)bluete(px,pz,i%4===1?0xffffff:0x8aa0f0,-.28)}
  for(let i=0;i<5;i++){const a=3.3+i*.7;papyrus(x+Math.cos(a)*(rx+.9),z+Math.sin(a)*(rz+.9),1.4+(i%3)*.4,2)}for(let i=0;i<6;i++){const a=.3+i*.5;schilf(x+Math.cos(a)*(rx+.7),z+Math.sin(a)*(rz+.7),.8)}
  if(k%2===0){const t=vogel(null||scene,'ente',.9);const w=t.g;ohneSchatten(w);vmVerschm(w);leben(w,u=>{const a=u*.35+k;w.position.set(x+Math.cos(a)*rx*.4,-.12,z+Math.sin(a)*rz*.4);w.rotation.y=Math.atan2(-Math.cos(a)*rz,-Math.sin(a)*rx)},0)}}
function sondergruppen(){
  const P=[],setz=(fn,anz,r)=>{let n=0;for(let t=0;t<2500&&n<anz;t++){const x=-108+nr()*190,z=18+nr()*136;if(!imFeld(x,z,r)||!frei(x,z,r)||P.some(p=>Math.hypot(p[0]-x,p[1]-z)<15)||verdecktWeg(x,z,4,r*.6))continue;P.push([x,z]);fn(x,z,n);sgMark(x,z,r+.7);n++}};
  setz(gTeich,3,4.4);setz(gSchuppen,5,4);setz(gRast,3,2.6);setz(gStroh,4,2.8);setz(gKarren,4,2.5);setz(gKruege,4,2.2)}
/* ---------- Felder zwischen den Orten ---------- */
function felder(){let n=0;
  const passt=(x,z,w,d)=>{for(let u=-w/2-.6;u<=w/2+.61;u+=(w+1.2)/6)for(let v=-d/2-.6;v<=d/2+.61;v+=(d+1.2)/5)if(!frei(x+u,z+v,0)||!imFeld(x+u,z+v))return false;return true};
  [[11,8],[8.6,6.4],[6,5],[4.4,3.8]].forEach((G,j)=>{for(let t=0;t<2600&&n<[9,20,34,48][j];t++){const x=-110+nr()*196,z=18+nr()*138,dreh=nr()<.5,w=dreh?G[1]:G[0],d=dreh?G[0]:G[1];if(!passt(x,z,w,d))continue;
    const s=['weizen','gerste','lein','zwiebel','weizen','lauch','melone','bohnen','salat','stoppel'][(n*3+j)%10];acker(x,z,w,d,0,s);for(let u=-w/2;u<=w/2;u+=1.8)for(let v=-d/2;v<=d/2;v+=1.8)sgMark(x+u,z+v,1.5);
    if(n%6===2){const g=grp(x,0,z);tun(0,0,nr()*6,n,['knetet','worfelt','winkt','traegt'][n%4],g)}n++}})}
const HAINE=[];
function haine(){
  for(let t=0;t<7000&&HAINE.length<30;t++){const x=-108+nr()*190,z=17+nr()*139;if(!imFeld(x,z,2)||!frei(x,z,2.6)||HAINE.some(p=>Math.hypot(p[0]-x,p[1]-z)<(t<4000?16:11)))continue;HAINE.push([x,z]);const k=HAINE.length,art=k%3;
    bodenFleck(x,z,5+nr()*2,[0x74ac38,0x9abc48,0x6aa434][art]);
    let n=0;const soll=5;for(let i=0;i<30&&n<soll;i++){const a=i*2.39+k,q=.6+Math.sqrt(i/30)*5.6,px=x+Math.cos(a)*q,pz=z+Math.sin(a)*q;if(baum(px,pz,art===0?[0,1,2,0,5][n]:art===1?[3,5,6,0,3][n]:[4,5,1,6,2][n])){sgMark(px,pz,1.7);n++}}
    for(let i=0;i<12;i++){const a=i*2.39+k*.7,q=Math.sqrt((i+.5)/12)*6,px=x+Math.cos(a)*q,pz=z+Math.sin(a)*q;if(!frei(px,pz,.4))continue;if(i%4===3){const f=BLUETEN[k%6];for(let j=0;j<4;j++)bluete(px+Math.cos(j*1.6)*.5,pz+Math.sin(j*1.6)*.5,f)}else gras(px,pz,1+nr()*.7)}}}
function wiesen(){
  const F=(fn,anz,r)=>zuf((x,z,k)=>{if(!imFeld(x,z,r))return false;return fn(x,z,k)},anz,r,-112,92,17,156);
  F((x,z,k)=>{if(!baum(x,z,k*3+Math.floor(nr()*7)))return false;sgMark(x,z,1.6)},60,1.6);
  F((x,z,k)=>{bodenFleck(x,z,2.4+nr(),[0xa4c450,0x72aa36,0xc0b058][k%3]);const f=BLUETEN[k%6];for(let i=0;i<8;i++){const a=i*2.39,q=Math.sqrt(i/8)*2.2;if(frei(x+Math.cos(a)*q,z+Math.sin(a)*q,0))bluete(x+Math.cos(a)*q,z+Math.sin(a)*q,f)}sgMark(x,z,1.4)},30,1.6);
  F((x,z,k)=>{stein(x,z,.5+nr()*.45,[STEIN,0xc4b494,STEIN2][k%3]);gras(x+.9,z+.4,1);sgMark(x,z,1.1)},22,1.2);
  F((x,z)=>{gras(x,z,1.1+nr()*.8);gras(x+.8,z+.5,.8+nr()*.5)},230,.4);
  F((x,z)=>{gras(x,z,.6+nr()*.7)},260,0);
  /* letzte Lücken: lockere Grasbüschel in gleichmäßigem Raster */
  let q=4711;const z0=()=>{q=(q*16807)%2147483647;return q/2147483647};
  for(let gx=-110;gx<92;gx+=5.4)for(let gz=18;gz<156;gz+=5.4){const x=gx+z0()*3.6,z=gz+z0()*3.6,k=Math.floor(z0()*12);if(!imFeld(x,z)||!frei(x,z,.5))continue;gras(x,z,.8+z0()*.6,[0x62a832,0x7cb23c,0xa4bc48][k%3]);if(k<3)bluete(x+.7,z+.3,BLUETEN[k*2])}}
/* Herden und Leute unterwegs zwischen den Orten */
function herden(){[[-63,106,'ziege',4],[-27,124,'gans',5],[-70,143,'rind',3],[22,135,'ente',5],[-87,110,'schaf',4],[10,36,'rind',2],[-18,52,'gans',4],[55,67,'ibis',4],[-100,68,'ziege',3],[22,100,'esel',2],[-3,134,'schaf',3],[-62,44,'esel',2],[63,95,'ente',4],[-25,143,'rind',2]].forEach((q,k)=>{
    let p=null,R=5.4;for(;R>=2.8&&!p;R-=.5)p=suche(q[0],q[1],R,(x,z)=>imFeld(x,z,R)&&!HERDEN.some(h=>Math.hypot(h.x-x,h.z-z)<11));if(!p)return;R+=.5;const gross=q[2]==='rind'||q[2]==='esel';
    sgMark(p[0],p[1],R+.2);bodenFleck(p[0],p[1],R*.8,k%2?0xa8b44c:0x78aa38);herde(p[0],p[1],q[2],q[3],Math.max(1.4,R-(gross?2:1.3)),Math.max(1,R-(gross?2.8:2)),(.14+(k%3)*.03)*(k%2?1:-1),k);
    for(let i=0;i<10;i++){const a=i*.63+k,px=p[0]+Math.cos(a)*(R+.9),pz=p[1]+Math.sin(a)*(R+.9);if(frei(px,pz,.3))gras(px,pz,1.1)}})}
function blickfaenge(){
  [[-64,134,7.4],[27,50,8],[-109,119,6.6]].forEach(q=>{const p=suche(q[0],q[1],3.2,(x,z)=>x>sandX(z)+3&&!verdecktWeg(x,z,9,1.6));if(p){taubenturm(p[0],p[1],q[2]);sgMark(p[0],p[1],4);for(let i=0;i<8;i++){const a=i*.8;gras(p[0]+Math.cos(a)*3.4,p[1]+Math.sin(a)*3.4,1.2)}}});
  [[20,122,10.5],[-66,10,11],[-30,52,9.5],[44,72,10]].forEach(q=>{const p=suche(q[0],q[1],3.6,(x,z)=>!verdecktWeg(x,z,10,1.4));if(p){riesenSykomore(p[0],p[1],q[2]);sgMark(p[0],p[1],4.6)}})}
/* Ufer: Schilf, Papyrus und Steine entlang aller Wasserläufe; Dattelpalmen am Nil */
function ufer(){GEW.forEach(q=>{const s=q.s;for(let i=1;i<s.length-1;i++){const p=s[i],a=s[i-1],b=s[i+1],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/l,nz=(b[0]-a[0])/l;if(p[1]>162||p[1]<-236)continue;
    [-1,1].forEach(se=>{const o=se*(q.w/2+.7+nr()*.7),x=p[0]+nx*o+(nr()-.5),z=p[1]+nz*o+(nr()-.5);if(aufSteg(x,z,2.6)||wasserAbstand(x,z)<.35||WEGE.some(w=>w.some(v=>Math.abs(v[0]-x)<3&&Math.hypot(v[0]-x,v[1]-z)<3))||EXTRAZONEN.some(e=>e.R&&Math.hypot(e.x-x,e.z-z)<e.R-2))return;const w=nr();
      if(w<(q.nil?.34:.5))schilf(x,z,.7+nr()*.6);else if(w<(q.nil?.52:.62))papyrus(x,z,1.2+nr()*1.1,2+(i%2));else if(w<.68)stein(x,z,.3+nr()*.35,0xb8a888,false);else gras(x,z,1.2)})}});
  /* Palmenreihen an beiden Nilufern */
  for(let z=156;z>TORZ+8;z-=7.5)[-1,1].forEach(se=>{const x=nilX(z)+se*(NILB/2+5+nr()*4),zz=z+nr()*3;if(frei(x,zz,1.3)&&wasserAbstand(x,zz)>1.5&&!verdecktWeg(x,zz,7,2.2)){dattel(x,zz,4.8+nr()*2.8);sgMark(x,zz,1.7);gras(x+1.4,zz+.6,1.4)}})}
/* Rand der Welt: unregelmäßiger Gürtel aus Palmen und Büschen, im Westen Felsen und Dünen; hinten sparsame Palmen */
function palmeFern(x,z,h){const a=nr()*6;inst('stab',x,h*.5,z,.22,h,.22,0x8a6438,0,0,0,'a');for(let i=0;i<3;i++)inst('wedel',x,h+(i%2)*.15,z,h*.34+1.4,h*.3+.9,h*.24+1.2,i%2?0x3f8a2e:0x519c34,a+i*2.09,0,.12,'a');inst('krone',x,h+.3,z,h*.26+1.1,h*.22+.8,h*.26+1.1,0x458e30,a,0,0,'a')}
function rand_(){
  for(let z=160;z>TORZ-42;){[166,176,187].forEach((q,i)=>{const x=q+nr()*9-2,zz=z+nr()*9-4.5;if(Math.abs(x-nilX(zz))<NILB/2+2||nr()<.2)return;const w=nr();if(w<.2)sykomore(x,zz,4+nr()*4+i,false);else if(w<.32)tamariske(x,zz,1.2+nr()*1.2,false);else if(i===0&&w<.6)dattel(x,zz,4+nr()*4.5,false);else palmeFern(x,zz,4+nr()*5+i)});
    [[168,2.2],[177,4.4],[188,6.6]].forEach((q,i)=>{const x=-q[0]-nr()*5;inst('fels',x,q[1]*.4,z+nr()*5-2,3.4+i,q[1]*(.8+nr()*.8),3.6,[0xa8743c,0x94622e,0xbc8a50][Math.floor(nr()*3)],nr()*6,0,0,'a');if(i===0&&nr()<.2)inst('duene',x+5,0,z,6,1.4,4,SAND2,nr()-.5,0,0,'a')});z-=4+nr()*5}
  for(let z=158;z>TORZ-30;z-=4.4){const x=161+nr()*22,zz=z+nr()*3;if(Math.abs(x-nilX(zz))>NILB/2+3){busch(x,zz,1+nr()*1.4,false);gras(x-1.6,zz+1.4,1.5)}}
  for(let x=-160;x<=160;x+=4+nr()*5)[0,1,2].forEach(i=>{const zz=164+i*8+nr()*6,X=x+nr()*7-3.5;if(Math.abs(X-nilX(zz))<NILB/2+2.5||nr()<.18)return;if(X<sandX(zz))inst('fels',X,.8+i,zz+i*2,2.6,1.6+i*1.2,2.4,[0xa8743c,0x94622e][i%2],X,0,0,'a');else if(nr()<.25)tamariske(X,zz,1.2+nr()*1.2,false);else palmeFern(X,zz,3.6+nr()*5+i)});
  zuf((x,z,k)=>{if(x<sandX(z))inst('duene',x,0,z,5+nr()*3,1.1,3,SAND2,nr()-.5,0,0,'a');else if(k%3)palmeFern(x,z,3.5+nr()*4);else gras(x,z,1.6)},100,1.5,-162,162,-234,TORZ-6)}
/* ---------- Horizont: Felswände im Westen, bewachsene Hügel ringsum, ferne Pyramiden (wandert mit der Figur) ---------- */
function horizont(){const netzW=[],fertig=(V,C)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(V),3));g.setAttribute('color',new THREE.BufferAttribute(new Float32Array(C),3));const m=new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide,fog:false}),me=new THREE.Mesh(g,m);me.frustumCulled=false;himmel.add(me);netzW.push(m);return me};
  const P=(a,r,y)=>[Math.cos(a)*r,y,Math.sin(a)*r];const west=a=>Math.cos(a)<-.62;
  let s=977;const z=()=>{s=(s*16807)%2147483647;return s/2147483647};
  const maler=()=>{const V=[],C=[],c=new THREE.Color();return{V,C,tri:(a,b,d,f)=>{c.set(f);[a,b,d].forEach(p=>{V.push(p[0],p[1],p[2]);C.push(c.r,c.g,c.b)})}}};
  /* hinten: blasse Bergkette (ringsum), im Westen und Osten sandfarben */
  const h=maler();for(let i=0;i<34;i++){const a=i/34*6.283,br=6.283/34*1.25,H=12+z()*14,w=Math.abs(Math.cos(a))>.55,f=w?[0xd0ac7c,0xc09c70][i%2]:[0x9cbcb8,0x8cb0ac][i%2],R=222+(i%3);
    h.tri(P(a-br,R,-3),P(a-br*.35,R,H*(w?1:.75)),P(a+br*.4,R,-3),f);h.tri(P(a-br*.35,R,H*(w?1:.75)),P(a+br*.35,R,H*(w?.95:1)),P(a+br*.4,R,-3),f);h.tri(P(a+br*.4,R,-3),P(a+br*.35,R,H*(w?.95:1)),P(a+br,R,-3),f)}
  fertig(h.V,h.C).renderOrder=-9;
  /* Pyramiden: zwei Seiten, helle Spitze; stehen weit im Westen und Nordwesten */
  const py=maler();[[3.86,42,.15],[4.14,30,.11],[4.37,20,.075]].forEach(q=>{const a=q[0],H=q[1],b=q[2],R=215,A=P(a-b,R,-2),B=P(a+b*.25,R-1,-2),E=P(a+b,R,-2),T=P(a,R-.5,H);py.tri(A,T,B,0xe8c078);py.tri(B,T,E,0xb88850);
    const k=.8,L=(X)=>[X[0]+(T[0]-X[0])*k,X[1]+(T[1]-X[1])*k,X[2]+(T[2]-X[2])*k];const n=p=>[p[0]*.996,p[1],p[2]*.996];py.tri(n(L(A)),n(T),n(L(B)),0xfae4b0);py.tri(n(L(B)),n(T),n(L(E)),0xd8b078)});
  fertig(py.V,py.C).renderOrder=-8;
  /* vorn: Felswände (Westen) mit Schichten, sonst grüne Hügel mit Palmen */
  const v=maler();for(let i=0;i<46;i++){const a=i/46*6.283+z()*.03,br=6.283/46*(1.1+z()*.35),R=207+(i%3)*1.2;
    if(west(a)){const H=7+z()*9,o=br*.5,A=P(a-br*.62,R,-3),B=P(a-o,R,H),D=P(a+o,R,H*(.86+z()*.2)),E=P(a+br*.62,R,-3);v.tri(A,B,D,i%2?0xb87e44:0xa46c38);v.tri(A,D,E,i%2?0xb87e44:0xa46c38);
      [.34,.68].forEach(q=>{const y=H*q,n=R-.4;v.tri(P(a-br*.55,n,y),P(a+br*.55,n,y),P(a+br*.55,n,y+.9),0xd09c5c);v.tri(P(a-br*.55,n,y),P(a+br*.55,n,y+.9),P(a-br*.55,n,y+.9),0xd09c5c)});
      v.tri(P(a-br*.4,R-.8,-3),P(a,R-.8,H*.3),P(a+br*.45,R-.8,-3),0xd4a468)}
    else{const H=4+z()*7,f=[0x74a456,0x669a50,0x86ac58][i%3],A=P(a-br,R,-3),M=P(a-br*.45,R,H*.78),T=P(a,R,H),N=P(a+br*.5,R,H*.72),E=P(a+br,R,-3),B=P(a,R,-3);v.tri(A,M,B,f);v.tri(M,T,B,f);v.tri(T,N,B,f);v.tri(N,E,B,f);
      for(let j=0;j<4;j++){const b=a-br*.6+j*br*.4+z()*br*.15,y=H*Math.max(.1,1-Math.abs(b-a)/br*.8)-1,hh=3+z()*2.6,n=R-.7,w=.0016;v.tri(P(b-w,n,y),P(b+w,n,y),P(b+w*.6,n,y+hh),0x6a5a34);
        for(let q=0;q<5;q++){const d=(q-2)*br*.075,dy=q===2?1.5:Math.abs(q-2)===1?.8:-.5;v.tri(P(b,n-.1,y+hh-.35),P(b+d*.55,n-.1,y+hh+dy*.75+.3),P(b+d*1.25,n-.1,y+hh+dy*.2),q%2?0x3f7c34:0x4c8c3a)}}}}
  fertig(v.V,v.C).renderOrder=-7;
  const T=new THREE.Color(1,1,1),A=new THREE.Color(.24,.28,.5);lebendig.push({o:{userData:{anim:()=>{netzW.forEach(m=>m.color.copy(T).lerp(A,abend))}}},ph:0})}
/* Lampen und Palmpfosten an den Wegen */
function wegschmuck(){const alle=netz().concat([hauptPunkte().filter(p=>p[1]<124)]),P=[];
  alle.forEach((w,wi)=>{let rest=8,seite=wi%2?1:-1;for(let i=1;i<w.length-1;i++){rest-=Math.hypot(w[i][0]-w[i-1][0],w[i][1]-w[i-1][1]);if(rest>0)continue;rest=18;seite=-seite;
    const a=w[i-1],b=w[i+1],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,o=(wi===alle.length-1?4.4:3.4)*seite,x=w[i][0]-(b[1]-a[1])/l*o,z=w[i][1]+(b[0]-a[0])/l*o;
    if(z<TORZ+8||z>154||Math.abs(x)>156||x<sandX(z)||P.some(p=>Math.hypot(p[0]-x,p[1]-z)<9)||EXTRAZONEN.some(e=>Math.hypot(e.x-x,e.z-z)<(e.R||e.r)+.3)||WEGE.some(q=>q.some(p=>Math.hypot(p[0]-x,p[1]-z)<2.8))||wasserAbstand(x,z)<2||aufSteg(x,z,3)||PLAETZE.some(p=>Math.hypot(p[0]-x,p[1]-z)<p[2]+.6))continue;P.push([x,z]);
    if(P.length%3===0){inst('stab',x,1.3,z,.13,2.6,.13,HOLZ2,0,0,0,'a');inst('stab',x,2.72,z,.32,.3,.32,TON,0,0,0,'n');inst('okta',x,3.1,z,.24,.34,.24,0xffb020);kreis(x,z,.35)}
    else if(P.length%3===1){inst('stab',x,.6,z,.14,1.2,.14,LEHM4);inst('okta',x,1.34,z,.24,.28,.24,[TUERKIS,ROTW,GOLD][P.length%3]);gras(x+.6,z+.3,.9);kreis(x,z,.24)}
    else{for(let j=0;j<5;j++)bluete(x+Math.cos(j*1.26)*.6,z+Math.sin(j*1.26)*.6,BLUETEN[P.length%6]);gras(x,z,1)}}})}
function landschaft(){
  wegschmuck();blickfaenge();gebietsBlickfaenge();herden();gebietsHerden();ostufer();sondergruppen();gebietsGruppen();felder();gebietsFelder();haine();gebietsHaine();ufer();wiesen();gebietsWiesen();rand_();horizont();
  /* Randsperre: der Palmengürtel ist nicht begehbar */
  [-1,1].forEach(s=>{sperrLinie(s*164,GRENZE.z0,s*164,GRENZE.z1,.15);for(let z=GRENZE.z0;z<GRENZE.z1+4;z+=8)sperrKasten(s*172.6,z,17,8.4,0)})}
/* ==================== Bewegung: Leute, Esel, Boote, Vögel, Falter, Wolken, Rauch ==================== */
function umkreisen(P,m,R){const innen=P.map(p=>Math.hypot(p[0]-m[0],p[1]-m[1])<R);if(!innen.includes(true))return P;const start=innen.indexOf(false);if(start<0)return P;
  const Q=P.slice(start).concat(P.slice(0,start)),I=innen.slice(start).concat(innen.slice(0,start)),N=[];
  for(let i=0;i<Q.length;i++){if(!I[i]){N.push(Q[i]);continue}let j=i;while(j<Q.length&&I[j])j++;const A=Q[i-1],E=Q[j%Q.length];
    const a0=Math.atan2(A[1]-m[1],A[0]-m[0]),a1=Math.atan2(E[1]-m[1],E[0]-m[0]),mid=Q[(i+j-1)>>1];let d=Math.atan2(Math.sin(a1-a0),Math.cos(a1-a0));
    const seite=(E[0]-A[0])*(mid[1]-m[1])-(E[1]-A[1])*(mid[0]-m[0]),am=a0+d/2,probe=(E[0]-A[0])*(Math.sin(am)*R)-(E[1]-A[1])*(Math.cos(am)*R);
    if(Math.hypot(E[0]-A[0],E[1]-A[1])<1.5)d=seite>=0?6.2832-Math.abs(d):-(6.2832-Math.abs(d));else if(Math.abs(seite)>.3&&probe*seite<0)d=d>0?d-6.2832:d+6.2832;
    const k=Math.max(2,Math.ceil(Math.abs(d)*R/.5));for(let u=0;u<=k;u++){const a=a0+d*u/k;N.push([m[0]+Math.cos(a)*R,m[1]+Math.sin(a)*R])}i=j-1}return N}
function richtung(w,B,u,d,t,tempo){const a=B.at(u+d),b=B.at(u-d),q=w.userData||(w.userData={});let z=Math.hypot(a[0]-b[0],a[1]-b[1])>.05?Math.atan2(-(a[1]-b[1]),a[0]-b[0]):(q.ry!=null?q.ry:w.rotation.y);
  /* höchstens "tempo" Bogenmaß je Sekunde drehen; nach Sprüngen (neu sichtbar) sofort richtig stehen */
  if(t!=null){const dt=t-q.rt;if(q.ry!=null&&dt>=0&&dt<.5){const s=Math.atan2(Math.sin(z-q.ry),Math.cos(z-q.ry));z=q.ry+Math.max(-tempo*dt,Math.min(tempo*dt,s))}q.rt=t;q.ry=z}w.rotation.y=z}
const punktTx=()=>gK('punkt',()=>{const c=document.createElement('canvas');c.width=c.height=32;const t=c.getContext('2d'),g=t.createRadialGradient(16,16,0,16,16,16);g.addColorStop(0,'#fff');g.addColorStop(.55,'#fff');g.addColorStop(1,'#fff0');t.fillStyle=g;t.fillRect(0,0,32,32);return new THREE.CanvasTexture(c)});
function wolken(){const WM=new THREE.MeshLambertMaterial({color:0xffffff,emissive:0x6a7280});
  for(let i=0;i<14;i++){const g=grp(-190+i*29,40+(i%3)*5,[-175,-120,-60,0,55,110,150][i%7]);const L=[];[[0,0,0,4],[3.6,-.4,.5,3],[-3.8,-.5,-.4,3.2],[1.2,1.4,0,2.8],[6.2,-.9,0,2],[-6.4,-1,0,2]].forEach(q=>{const m=new THREE.Mesh(gSph,WM);m.position.set(q[0],q[1],q[2]);m.scale.set(q[3]*.9,q[3]*.55,q[3]*.7);m.updateMatrix();L.push(m.geometry.clone().applyMatrix4(m.matrix))});g.add(new THREE.Mesh(blockGeo(L,false),WM));const x0=g.position.x;leben(g,t=>{g.position.x=((x0+t*(.9+(i%4)*.25)+200)%400)-200},0)}}
const BAHNEN=[];
function rundweg(s,o){const B=pendel(s,o,1),n=Math.max(8,Math.ceil(B.L/.5));let P=[];for(let i=0;i<n;i++){const q=B.at(i*B.L/n);P.push([q[0],q[1]])}
  PLAETZE.forEach(m=>{if(m[3]!=null)P=umkreisen(P,m,2.75)});
  /* auf Brücken in der Mitte bleiben */
  P=P.map(p=>{for(const b of BRUECKEN){const c=Math.cos(b.rot),s2=Math.sin(b.rot),dx=p[0]-b.x,dz=p[1]-b.z,u=dx*c-dz*s2,v=dx*s2+dz*c,L=b.L/2;if(Math.abs(u)<L+5&&Math.abs(v)<6){const f=Math.min(1,(L+5-Math.abs(u))/3),w=v+(Math.max(-.8,Math.min(.8,v))-v)*f;return[b.x+u*c+w*s2,b.z-u*s2+w*c]}}return p});
  const r=bahn(P);r.P=P;return r}
/* Rätselschilder und Karten stehen erst fest, wenn die Engine sie verteilt hat: beim ersten Bild weichen alle Bahnen ihnen aus */
function schilderAusweichen(){let fertig=false;lebendig.push({o:{userData:{anim:()=>{if(fertig)return;fertig=true;const S=stationen.concat(karten);
  BAHNEN.forEach(B=>{let P=B.P;const vorher=P;for(let r=0;r<2;r++)S.forEach(q=>{P=umkreisen(P,[q.x,q.z],1.5)});if(P!==vorher){const n=bahn(P);B.L=n.L;B.at=n.at;B.P=P}})}}},ph:0})}
/* Katze Miu unterwegs: auf vier Pfoten, mit Halsband, Schwanz nach oben (schaut nach +x) */
function miuLaeuft(B,v,ph){const w=grp(0,0,0),F=0xe0a050,H=0xf8e4bc,D=dk(F,.68);sph(.5,F,0,.66,0,w,1.35,.75,.7);sph(.36,H,.15,.52,0,w,1.4,.6,.75);[-.3,0,.3].forEach(u=>sph(.1,D,u,.98,0,w,.8,.35,2.8));
  const k=grp(.72,1.06,0,w);sph(.4,F,0,0,0,k,.95,.92,1.05);sph(.17,H,.3,-.13,.09,k,.8,.75,1);sph(.17,H,.3,-.13,-.09,k,.8,.75,1);sph(.055,0xd86a6a,.45,-.07,0,k);[-1,1].forEach(q=>{const e=cone(.17,.34,F,-.02,.38,q*.26,k);e.rotation.x=q*.3;sph(.11,0xf6f0c0,.32,.07,q*.16,k,.6,1,1);sph(.07,0x2f8a4a,.38,.07,q*.16,k,.6,1.1,.9);sph(.036,0x111111,.42,.07,q*.16,k,.6,1.6,.7);box(.012,.012,.34,0xfff8e8,.36,-.1,q*.34,k)});
  const r=ring(.27,.06,TUERKIS,.52,.84,0,w,0,14);r.rotation.y=Math.PI/2;sph(.09,GOLD,.62,.62,0,w,.7,1.15,.8);
  const paar=[0,1].map(()=>grp(0,.55,0,w));[[.42,.22,0],[.42,-.22,1],[-.42,.22,1],[-.42,-.22,0]].forEach(p=>{cyl(.1,.5,F,p[0],-.27,p[1],paar[p[2]]);sph(.13,H,p[0]+.06,-.5,p[1],paar[p[2]],1.3,.65,.9)});
  const s=grp(-.62,.8,0,w);loft(s,[[0,0,0,.11],[-.35,.25,0,.1],[-.45,.72,0,.08],[-.25,1.0,0,.05]],F,F,{seg:6,teil:3});sph(.08,H,-.24,1.02,0,s);
  w.scale.setScalar(1.25);ohneSchatten(w);vm(k);vm(s);paar.forEach(q=>vm(q));vm(w,k,s,...paar);fahren(w,B,v,ph,t=>{richtung(w,B,t*v+ph,.9,t,5);const q=Math.sin((t*v+ph)*5)*.45;paar[0].position.x=q*.22;paar[1].position.x=-q*.22;paar[0].position.y=.55+Math.max(0,q)*.12;paar[1].position.y=.55+Math.max(0,-q)*.12;s.rotation.x=Math.sin(t*3)*.25;k.rotation.y=Math.sin(t*.9)*.25});w.userData.miu=1}
/* spazierende Leute (schauen nach +x, laufen eine Bahn); manche tragen etwas */
function laeufer(B,v,ph,k){const w=grp(0,0,0);const m=mensch(w,k,{s:k%6===4?.86:1.1});m.g.rotation.y=Math.PI/2;
  if(k%4===1){krug(m.kopf,0,0,.65,[TON,TON3,TON2][k%3],.52)}else if(k%4===3){korb(m.kopf,0,0,.95,[KORN,0x4c9830,0xc86a1c][k%3],.5)}else if(k%8===2){sack(m.g,0,-.5,.75,1.05)}
  ohneSchatten(w);vm(m.g,m.bl,m.br);m.g.userData.frei=0;vmVerschm(w);const lod=fern(w);fahren(w,B,v,ph,t=>{richtung(w,B,t*v+ph,.9,t,5);const f=istFern(w,66);lod(f);if(f)return;const q=Math.sin((t*v+ph)*2.6)*.65;m.bl.rotation.x=q;m.br.rotation.x=-q;w.position.y=Math.abs(Math.sin((t*v+ph)*2.6))*.08})}
function lastesel(B,v,ph,k){const w=grp(0,0,0);const t=esel(w,k,.82,1+(k%2));t.g.position.x=-.7;const m=mensch(w,k+2,{s:1.05});m.g.rotation.y=Math.PI/2;m.g.position.set(1.25,0,.4);ohneSchatten(w);vm(m.g,m.bl,m.br);m.g.userData.frei=0;vmVerschm(w);
  const lod=fern(w);fahren(w,B,v,ph,u=>{richtung(w,B,u*v+ph,1.8,u,3);const f=istFern(w,66);lod(f);if(f)return;const q=Math.sin((u*v+ph)*2.6)*.6;m.bl.rotation.x=q;m.br.rotation.x=-q;w.position.y=Math.abs(Math.sin((u*v+ph)*5))*.04})}
/* Nilboot mit Segel (schaut nach +x) */
function segelboot(k){const w=grp(0,0,0),F=[0xa8703a,0x8a5a30,0xc08a4a][k%3];const rumpf=sph(1,F,0,.35,0,w,3.1,.55,1.15);box(3.8,.14,1.35,HELLHOLZ,0,.72,0,w);[-1,1].forEach(s=>{rohr(w,[s*2.5,.5,0],[s*3.5,1.5,0],.2,F);sph(.22,TUERKIS,s*3.55,1.55,0,w);box(3.6,.1,.08,s>0?ROTW:TUERKIS,0,.58,s*1.06,w)});
  cyl(.1,4.6,HOLZ2,.4,3,0,w);rohr(w,[-1.3,4.9,0],[2.2,4.2,0],.06,HOLZ3);const se=[LEINEN,0xf0dcb0,LEINEN][k%3];haut(w,[[-1.2,4.85,0],[2.1,4.18,0],[.55,1.3,.45]],se);haut(w,[[-.4,4.45,.02],[1.3,4.12,.02],[.5,2.65,.28]],[ROTW,TUERKIS,ORANGEW][k%3]);
  const m=mensch(w,k+4,{s:.95,frau:false});m.g.rotation.y=Math.PI/2;m.g.position.set(-1.7,.05,0);m.bl.rotation.x=m.br.rotation.x=-1.4;krug(w,1.6,.3,.7,TON,.75);korb(w,1.5,-.35,.7,0xc86a1c,.75);ohneSchatten(w);vmVerschm(w);return w}
function boote(){
  /* je Abschnitt zwischen zwei Brücken pendelt ein Boot */
  const P=GEW[0].s,gesperrt=p=>aufSteg(p[0],p[1],6.5)||p[1]>166||p[1]<TORZ-30;let lauf=[],k=0;const teile=[];
  P.forEach(p=>{if(gesperrt(p)){if(lauf.length>7)teile.push(lauf);lauf=[]}else lauf.push(p)});if(lauf.length>7)teile.push(lauf);
  teile.forEach(s=>{const n=s.length>22?2:1,B=pendel(s,2.3,1);for(let j=0;j<n;j++){const w=segelboot(k),ph=B.L*j/n+k*5,v=1.5+(k%3)*.35;k++;const f=t=>{const u=t*v+ph;const p=B.at(u);w.position.set(p[0],Math.sin(t*1.6+ph)*.05,p[1]);richtung(w,B,u,2.4,t,1.2);w.rotation.x=Math.sin(t*1.1+ph)*.025};w.userData.keep=1;f(0);lebenWeit(w,f,0,150)}});
  /* Enten und Gänse auf dem Nil */
  [10,34,57,82,104].forEach((n,i)=>{if(n>=P.length-2)return;const p=P[n],g=grp(p[0],0,p[1]);for(let j=0;j<4;j++){const q=grp(Math.cos(j*1.57)*(1+j*.3),-.18,Math.sin(j*1.57)*(1+j*.3),g);q.rotation.y=-j*1.57-1.57;vogel(q,i%2?'gans':'ente',j>1?.65:.9)}ohneSchatten(g);vm(g);leben(g,t=>{g.rotation.y=t*.28+i},0)})}
/* Ibisse ziehen ihre Kreise, Falter flattern über Wiesen und Gärten */
function schwarm(){
  [[-20,100],[60,60],[-80,40],[40,140],[100,-30],[-50,-90],[110,-140]].forEach((p,i)=>{const g=grp(p[0],19,p[1]),fl=[];sph(.4,WEISSW,0,0,0,g,1.8,.65,.7);rohr(g,[.5,.05,0],[1.15,.25,0],.09,0x24201e);sph(.17,0x24201e,1.2,.27,0,g);rohr(g,[1.3,.25,0],[1.75,.02,0],.045,0x24201e);rohr(g,[-.6,-.05,0],[-1.45,-.16,0],.04,0x24201e);
    [-1,1].forEach(s=>{const f=grp(0,.08,s*.2,g);haut(f,[[.4,0,0],[.15,0,s*1.5],[-.25,0,s*1.6],[-.4,0,0]],WEISSW);haut(f,[[.15,.01,s*1.5],[-.1,.01,s*2],[-.25,.01,s*1.6]],0x24201e);fl.push(f)});ohneSchatten(g);fl.forEach(q=>vm(q));vm(g,...fl);const R=10+(i%3)*4,w=(.24-(i%3)*.03)*(i%2?1:-1);
    leben(g,t=>{const a=t*w+i*1.7;g.position.set(p[0]+Math.cos(a)*R,18+(i%3)*1.6+Math.sin(t*.6+i),p[1]+Math.sin(a)*R*.75);g.rotation.set(0,Math.atan2(-Math.cos(a)*.75*Math.sign(w),-Math.sin(a)*Math.sign(w)),0);fl.forEach((q,k)=>q.rotation.x=(k?1:-1)*Math.sin(t*4+i)*.45)},0)});
  const FM=BUNT.map(f=>new THREE.MeshLambertMaterial({color:f,side:THREE.DoubleSide}));
  const form=gK('falter',()=>{const s=new THREE.Shape();s.moveTo(0,0);s.bezierCurveTo(.35,.25,.45,.55,.12,.5);s.bezierCurveTo(0,.45,-.04,.3,-.06,.2);s.bezierCurveTo(-.3,.32,-.34,.1,0,0);const q=new THREE.ShapeGeometry(s,3);q.rotateX(Math.PI/2);return q});
  [[-14,138],[22,128],[-34,96],[-58,70],[8,54],[46,106],[-92,60],[-100,140],[28,-34],[-46,-84],[12,-120],[130,44],[-138,76],[40,2]].forEach((p,i)=>{const g=grp(p[0],1.4,p[1]),fl=[-1,1].map(q=>{const f=grp(0,0,0,g),m=new THREE.Mesh(form,FM[i%8]);m.scale.set(1,1,q);f.add(m);return f});box(.34,.07,.07,DUNKEL,0,0,0,g);const ph=i*1.9;leben(g,t=>{const a=t*.5+ph,x=p[0]+Math.cos(a)*3+Math.sin(a*2.3)*1.2,z=p[1]+Math.sin(a*1.3)*3;g.rotation.y=Math.atan2(-(z-g.position.z),x-g.position.x);g.position.set(x,1.3+Math.sin(t*2.6+ph)*.5,z);const w=Math.sin(t*15+ph)*.9;fl[0].rotation.x=-w;fl[1].rotation.x=w;if(istFern(g,70))g.visible=false},0)})}
function rauchBauen(){const L=DAMPF;if(!L.length)return;const je=10,n=L.length*je,P=new Float32Array(n*3),geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(P,3));const m=new THREE.Points(geo,new THREE.PointsMaterial({color:0xe8e2da,size:1.1,map:punktTx(),transparent:true,opacity:.6,depthWrite:false}));m.frustumCulled=false;scene.add(m);
  lebendig.push({o:{userData:{anim:t=>{L.forEach((q,i)=>{const nah=Math.hypot(q[0]-spieler.position.x,q[2]-spieler.position.z)<80;for(let j=0;j<je;j++){const k=(i*je+j)*3,u=(t*.28+j/je+i*.37)%1;P[k]=q[0]+Math.sin(u*5+i+j)*.35*u+u*u*1.4;P[k+1]=nah?q[1]+u*3.8:-50;P[k+2]=q[2]+Math.cos(u*4+j)*.35*u}});geo.attributes.position.needsUpdate=true}}},ph:0})}
function bewegung(){
  let k=0,e=0;const W=netz(),H=hauptPunkte();
  /* Leute auf allen Wegen */
  [[0,3],[1,3],[2,2],[3,1],[4,2],[5,2],[6,2],[7,2],[8,1],[9,2],[10,2],[11,2],[12,2],[13,2],[14,1],[15,1],[16,2],[17,2],[18,2],[19,2],[20,3],[21,2],[22,3],[23,1]].forEach(q=>{const B=rundweg(W[q[0]],1.05);BAHNEN.push(B);for(let j=0;j<q[1];j++){laeufer(B,1.4+(k%4)*.25,B.L*j/q[1]+(k%3)*7,k);k++}});
  [[130,86,2],[78,32,1],[16,-40,2],[-66,-94,1],[-116,-170,1]].forEach(q=>{const B=rundweg(H.filter(p=>p[1]<=q[0]&&p[1]>=q[1]),1.5);BAHNEN.push(B);for(let j=0;j<q[2];j++){laeufer(B,1.5,B.L*j/q[2]+k*3,k);k++}});
  [[1,.5],[0,.8],[4,.3],[8,.2],[10,.7],[11,.4],[20,.55],[13,.1],[21,.5],[22,.25]].forEach(q=>{const B=rundweg(W[q[0]],1.1);BAHNEN.push(B);lastesel(B,1.15+(e%3)*.15,B.L*q[1],e++)});
  [[0,2.2,.02],[3,1.9,.4]].forEach(q=>{const B=rundweg(W[q[0]],-.7);BAHNEN.push(B);miuLaeuft(B,q[1],B.L*q[2])});
  boote();schwarm();wolken();rauchBauen();flammenBauen()}
/* ==================== Alles zusammensetzen ==================== */
function himmelBauen(){
  NEBEL_TAG.set(0xe2e4cc);BOT_TAG.set(0xe8ead8);TOP_TAG.set(0x3f98e8);
  skyMat.uniforms.top.value.copy(TOP_TAG);skyMat.uniforms.bottom.value.copy(BOT_TAG);scene.fog.color.copy(NEBEL_TAG);scene.fog.near=112;scene.fog.far=262;
  hemi.color.set(0xe4f0ff);hemi.groundColor.set(0xd8c890);hemi.intensity=.55;dir.color.set(0xfff0cc);dir.intensity=.8}
function weltBauen(){
  /* Leistung: gröbere Grundformen (Kugel 8x5, Zylinder 8, Kegel 7) für alle Teile dieser Welt */
  gSph.copy(new THREE.SphereGeometry(1,8,5));gCyl.copy(new THREE.CylinderGeometry(1,1,1,8));gCone.copy(new THREE.ConeGeometry(1,1,7));
  FARBEN={boden:GRAS,pfad:0xd0ac70,platz:0xe2c690,gehege:0x9cc450};
  himmelBauen();gelaende();torBauen();eingangBauen();festBauen();nilfest();
  ORTBAU.forEach(f=>f());
  sgBauen();landschaft();bewegung();schilderAusweichen();
  lebendig.push({o:{userData:{anim:()=>{FIGUR=spieler}}},ph:0});
  durchsichtStart();
  /* kleine Kugeln der festen Teile bekommen gröbere Formen (spart Dreiecke) */
  const klein=gK('kl',()=>new THREE.IcosahedronGeometry(1,0));scene.traverse(m=>{if(m.isMesh&&m.geometry===gSph&&Math.max(m.scale.x,m.scale.y,m.scale.z)<.46)m.geometry=klein});
  schattenGleich();instFlush();sichtweite();plaetzeNurNah()}
/* Rätsel-Schilder und Wissenskarten nur nah an Wegen oder Orten: jeder abgelegene Rasterpunkt der Platzwahl bekommt einen winzigen Sperrpunkt (Raster wie in der Engine) */
function plaetzeNurNah(){const P=[];WEGE.forEach(w=>w.forEach(p=>P.push(p)));const O_=EXTRAZONEN.filter(e=>e.R);
  for(let x=GRENZE.x0+14;x<=GRENZE.x1-14;x+=5)for(let z=TORZ+12;z<=GRENZE.z1-16;z+=5){const R=x>nilX(z)?14:12;if(P.some(p=>Math.abs(p[0]-x)<=R&&Math.hypot(p[0]-x,p[1]-z)<=R)||O_.some(e=>Math.hypot(e.x-x,e.z-z)<=e.R+2))continue;EXTRAZONEN.push({name:'Wiese',x,z,r:0,R:0})}}
/* feste Teile gleich behandeln: dann fasst die Engine je Gebiet alles zu höchstens zwei Teilen zusammen (flache Böden ohne Schattenwurf) */
function schattenGleich(){scene.updateMatrixWorld(true);const v=new THREE.Vector3();scene.traverse(m=>{if(!m.isMesh||m.isInstancedMesh||!m.material.isMeshLambertMaterial||m.material.transparent)return;for(let o=m;o;o=o.parent)if(o.userData&&(o.userData.anim||o.userData.keep))return;const sx=Math.max(m.scale.x,m.scale.z);if(m.geometry===gSph&&Math.max(sx,m.scale.y)<.9)m.geometry=gK('kl',()=>new THREE.IcosahedronGeometry(1,0));else if(m.geometry===gSph&&Math.max(sx,m.scale.y)<2.2)m.geometry=gK('ku6',()=>new THREE.SphereGeometry(1,6,4));else if(m.geometry===gCyl&&sx<.45)m.geometry=gK('zy5',()=>new THREE.CylinderGeometry(1,1,1,5));const g=m.geometry;if(!g.boundingBox)g.computeBoundingBox();const h=(g.boundingBox.max.y-g.boundingBox.min.y)*m.scale.y;m.receiveShadow=true;m.castShadow=h>1.15})}
