/* Welt: Steinzeit (Kennwort steinzeit). Fest, gehostet. Enthält nur Daten und Bauanleitungen; die Engine (engine.js) ruft weltBauen() auf. */
/* 19. Welt (begonnen 10.12.2026). Orteliste und Karte von der Lehrkraft freigegeben; Entwurf entwuerfe/steinzeit-karte.py. Zeitreise von Süden nach Norden: Archäologie-Park heute (Eingang), Eiszeit-Steppe (Altsteinzeit), Feuerstein und Werkzeug, Flüsse und Seen (Mittelsteinzeit), Bauerndorf (Jungsteinzeit), Neue Erfindungen. Kindgerecht: kein Jagen, keine Waffen (keine Speere, Pfeile, Bögen); Fische nur mit Reusen und Netzen. */
/* Schilder: keine Hinweisschilder. Nur Ausgang, Geschafft!, Spielname und Zahlen-Schilder der Rätsel. Orte erkennt man an ihrem Aussehen. */
const SCHILDER=['Ausgang','Geschafft!'];
const WEGMAX=0;
const MASKOTTCHEN='Wolfswelpe Wanja';
const WELTORT='in der Steinzeit';
const START={x:0,z:172};
const VERTEXFARBEN=true,MERGEZELLE=75,FERNBESUCHER=65,FERNLEBEN=70;
const ZOOMMAX=45;
/* Sammelstücke: 25 mögliche Verstecke der 5 Edelsteine (vorläufig; nach dem Bau aller Gebiete mit werkzeuge/_verstecke.js neu suchen) */
const SAMMELPOOL=[
  {x:-160,z:186,ort:'Sammelhang'},
  {x:173,z:-204,ort:'Gletscherpass mit Fundstelle'},
  {x:-193,z:-170,ort:'Wolfslichtung'},
  {x:166,z:159,ort:'Feuerstein-Bergwerk'},
  {x:17,z:-40,ort:'Mahlstein- und Backplatz'},
  {x:-202,z:11,ort:'Wildpferde-Steppe'},
  {x:-8,z:140,ort:'Zeitspirale'},
  {x:-23,z:-190,ort:'Steinkreis mit Sonnenkalender'},
  {x:169,z:-58,ort:'Flachsfeld und Webhütte'},
  {x:107,z:40,ort:'Tauschplatz'},
  {x:-98,z:-15,ort:'Biberdamm'},
  {x:-124,z:-101,ort:'Pfahlbau-Dorf am See'},
  {x:95,z:-102,ort:'Töpferei mit Grubenofen'},
  {x:92,z:-195,ort:'Kupfer-Schmelzplatz'},
  {x:-86,z:157,ort:'Forscherlabor'},
  {x:-170,z:83,ort:'Fellgerberei mit Trockengestellen'},
  {x:-55,z:48,ort:'Schnitz- und Flötenplatz'},
  {x:179,z:52,ort:'Birkenpech-Kocher'},
  {x:-22,z:-119,ort:'Rodungsplatz mit Steinbeilen'},
  {x:105,z:-32,ort:'Emmer- und Einkornfeld'},
  {x:39,z:32,ort:'Sternenplatz'},
  {x:157,z:-120,ort:'Viehweide'},
  {x:-131,z:-178,ort:'Salzsiederei an der Solequelle'},
  {x:48,z:161,ort:'Fundstück-Museum'},
  {x:71,z:84,ort:'Geweih- und Knochenwerkstatt'}
];
const BEREICHE={
  eingang:{name:'Eingangstor mit Palisade',x:0,z:182,plaetze:[]}
};
/* 41 Orte in 6 Gebieten (t = Seite des Eingangs: S, N, O, W; geb = Gebiet) */
const EXTRAZONEN=[
  {name:'Ausgrabung mit Grabungszelten',x:-56,z:160,r:14,t:'S',geb:'Ankunft'},{name:'Fundstück-Museum',x:52,z:162,r:14,t:'S',geb:'Ankunft'},{name:'Mitmach-Werkstatt',x:56,z:124,r:10,t:'W',geb:'Ankunft'},{name:'Zeitspirale',x:-12.5,z:127.2,r:12,t:'O',geb:'Ankunft'},{name:'Forscherlabor',x:-94,z:156,r:10,t:'N',geb:'Ankunft'},
  {name:'Mammutknochen-Hütten',x:-120,z:120,r:15,t:'S',geb:'Eiszeit'},{name:'Felsdach mit Handabdrücken',x:-186,z:150,r:13,t:'S',geb:'Eiszeit'},{name:'Feuerplatz',x:-70,z:92,r:9,t:'N',geb:'Eiszeit'},{name:'Fellgerberei mit Trockengestellen',x:-160,z:84,r:11,t:'S',geb:'Eiszeit'},{name:'Schnitz- und Flötenplatz',x:-50,z:52,r:9,t:'S',geb:'Eiszeit'},{name:'Rentierfurt',x:-111.8,z:33,r:14,t:'O',geb:'Eiszeit'},{name:'Wildpferde-Steppe',x:-184,z:14,r:18,t:'N',geb:'Eiszeit'},{name:'Sammelhang',x:-150,z:184,r:11,t:'N',geb:'Eiszeit'},
  {name:'Feuerstein-Bergwerk',x:176,z:150,r:16,t:'O',geb:'Werkzeug'},{name:'Faustkeil-Werkstatt',x:140,z:96,r:10,t:'N',geb:'Werkzeug'},{name:'Geweih- und Knochenwerkstatt',x:80,z:84,r:10,t:'N',geb:'Werkzeug'},{name:'Birkenpech-Kocher',x:184,z:60,r:9,t:'S',geb:'Werkzeug'},{name:'Tauschplatz',x:116,z:36,r:12,t:'S',geb:'Werkzeug'},{name:'Sternenplatz',x:52,z:30,r:11,t:'N',geb:'Werkzeug'},
  {name:'Fischreusen-Bucht',x:-160,z:-106,r:12,t:'N',geb:'Seen'},{name:'Einbaum-Werft',x:-76,z:-60,r:11,t:'S',geb:'Seen'},{name:'Muschelhaufen-Strand',x:-147.1,z:-63.2,r:11,t:'S',geb:'Seen'},{name:'Haselnuss-Röstplatz',x:-30,z:-14,r:10,t:'N',geb:'Seen'},{name:'Wolfslichtung',x:-180,z:-160,r:14,t:'W',geb:'Seen'},{name:'Biberdamm',x:-94.1,z:-23.2,r:10,t:'O',geb:'Seen'},
  {name:'Langhaus-Dorf',x:40,z:-64,r:20,t:'S',geb:'Dorf'},{name:'Emmer- und Einkornfeld',x:120,z:-30,r:18,t:'S',geb:'Dorf'},{name:'Mahlstein- und Backplatz',x:12.8,z:-35.9,r:9,t:'S',geb:'Dorf'},{name:'Töpferei mit Grubenofen',x:96,z:-100,r:10,t:'S',geb:'Dorf'},{name:'Flachsfeld und Webhütte',x:180,z:-56,r:15,t:'O',geb:'Dorf'},{name:'Viehweide',x:176,z:-124,r:18,t:'S',geb:'Dorf'},{name:'Holzbrunnen',x:62,z:-10,r:7,t:'S',geb:'Dorf'},{name:'Pfahlbau-Dorf am See',x:-112,z:-96.9,r:14,t:'N',geb:'Dorf'},{name:'Rodungsplatz mit Steinbeilen',x:-10.8,z:-123.4,r:13,t:'S',geb:'Dorf'},{name:'Vorratsspeicher auf Stelzen',x:130,z:-150,r:9,t:'S',geb:'Dorf'},
  {name:'Salzsiederei an der Solequelle',x:-120,z:-184,r:12,t:'N',geb:'Erfindung'},{name:'Rad-und-Wagen-Werkstatt',x:50,z:-176,r:12,t:'O',geb:'Erfindung'},{name:'Kupfer-Schmelzplatz',x:104,z:-190,r:11,t:'N',geb:'Erfindung'},{name:'Steinkreis mit Sonnenkalender',x:-30,z:-176,r:15,t:'N',geb:'Erfindung'},{name:'Gletscherpass mit Fundstelle',x:183.8,z:-189,r:16,t:'W',geb:'Erfindung'}
];
/* Wegenetz: Hauptweg, Rundwege, Stichwege zu den Orten */
const HAUPTP=[[0,206],[0,182],[-14,160],[10,140],[-6,108],[18,82],[4,58],[-14,34],[8,12],[-4,-10],[2,-36],[-18,-62],[-26,-84],[-12,-104],[16,-130],[-4,-150],[12,-172],[-6,-194],[0,-214]];
const RINGE=[[[-14,160],[-36,182],[-78,192],[-124,178],[-160,164],[-196,176]],[[10,140],[34,180],[80,190],[130,180],[160,184],[198,170],[204,120]],[[-6,108],[-40,116],[-80,138],[-124,148],[-156,134],[-190,122],[-202,90],[-196,40]],[[4,58],[-30,72],[-70,70],[-100,88],[-140,100],[-184,102]],[[-14,34],[-52,28],[-90,12],[-130,6],[-160,-8],[-196,-20],[-204,-60]],[[2,-36],[-40,-34],[-76,-40],[-104,-44],[-140,-48],[-170,-58],[-204,-60]],[[-26,-84],[-56,-106],[-86,-130],[-130,-132],[-162,-128],[-196,-140],[-200,-180],[-170,-202],[-130,-206],[-80,-200],[-50,-198],[-6,-194]],[[-204,-60],[-206,-100],[-196,-140]],[[8,12],[36,8],[76,14],[100,4],[150,8],[186,24],[204,0]],[[18,82],[50,64],[100,60],[150,76],[196,96],[204,120]],[[100,60],[80,30],[76,14]],[[-4,-10],[28,-32],[70,-38],[92,-62],[130,-78],[160,-94],[196,-92],[204,-40],[204,0]],[[92,-62],[70,-96],[56,-124],[30,-140],[16,-130]],[[130,-78],[126,-110],[110,-140],[90,-156],[76,-178],[80,-204],[130,-206],[160,-204]],[[12,-172],[40,-200],[80,-204]]];
const STICH=[[[-52.4,188.4],[-56.8,181.8],[-56,173.9],[-56,166.3]],[[48.6,186.6],[52.2,181.9],[52,175.9],[52,168.3]],[[9.5,136],[26.2,126.2],[45.5,124],[51.5,124]],[[2,124.4],[-0.3,127.2],[-7.1,127.2]],[[-95.9,143.4],[-94,145.5],[-94,151.5]],[[-118.3,147.9],[-121.5,141.6],[-120,134.8],[-120,126.8]],[[-183.1,170.3],[-186,163.1],[-186,155.8]],[[-74.7,71.6],[-74.3,77.8],[-70,82.3],[-70,88]],[[-160.9,101.7],[-160,95.3],[-160,89]],[[-50.2,70.8],[-51.8,66.2],[-50,61.6],[-50,56]],[[-92.8,11.3],[-91.5,23.1],[-97.9,33],[-105.5,33]],[[-182.2,-13],[-184.9,-8.5],[-184,-3.3],[-184,5.9]],[[-147.6,167.1],[-150,172.7],[-150,179.1]],[[202.8,152.7],[197.7,149.4],[191.6,150],[183.2,150]],[[143.1,73.3],[139.3,78.9],[140,85.5],[140,91.5]],[[77.6,59.6],[81.3,66.1],[80,73.5],[80,79.5]],[[175.6,85.5],[177,76.1],[184,69.7],[184,64]],[[110.8,62],[115.9,56.1],[116,48.2],[116,41.4]],[[53.1,10.7],[52,18.6],[52,25.1]],[[-159.7,-127.8],[-158.1,-122.9],[-160,-118.2],[-160,-111.4]],[[-78.2,-40.3],[-76,-48.6],[-76,-55]],[[-146.8,-49.9],[-147.1,-51.9],[-147.1,-58.3]],[[-30.6,-33.9],[-32,-29.1],[-30,-24.5],[-30,-18.5]],[[-202,-159.4],[-193.9,-160],[-186.3,-160]],[[-80.3,-40.7],[-85.1,-32.5],[-83.6,-23.2],[-89.6,-23.2]],[[39.9,-34.4],[38,-39.7],[40,-45],[40,-55]],[[120.3,4.1],[117.1,-4.2],[120,-12.7],[120,-21.9]],[[14.5,-24.4],[12.8,-26.2],[12.8,-31.8]],[[80,-80.1],[86.3,-87.7],[96,-89.5],[96,-95.5]],[[203.1,-55.4],[194.8,-56],[186.8,-56]],[[176.5,-97],[178,-101.9],[176,-106.7],[176,-115.9]],[[59.3,12],[63.2,5.5],[62,-2],[62,-6.8]],[[-111.2,-132.7],[-115.6,-121.9],[-112,-110.8],[-112,-103.2]],[[-8.3,-107.5],[-10.8,-110.4],[-10.8,-117.6]],[[115.2,-132.5],[124,-133.8],[130,-140.3],[130,-145.9]],[[-119.6,-205.3],[-118.2,-200.7],[-120,-196.2],[-120,-189.4]],[[76,-178],[68.7,-179.5],[62.2,-176],[55.4,-176]],[[103.4,-206.8],[104,-201.3],[104,-194.9]],[[-29.8,-196.2],[-30,-190.8],[-30,-182.8]],[[160,-204],[166.8,-198],[168.2,-189],[176.6,-189]]];
/* Wasser: [Breite, Punkte]: Fluss in den See und aus dem See nach Süden und Westen, Gletscherbach vom Pass in den See */
const BAECHE=[[10,[[-224,-128],[-200,-112],[-176,-96],[-156,-82],[-142,-74]]],[10,[[-104,-58],[-100,-36],[-108,-8],[-118,22],[-132,46],[-166,60],[-196,64],[-224,58]]],[5,[[196,-170],[160,-160],[140,-128],[118,-118],[80,-128],[40,-110],[10,-90],[-30,-88],[-62,-84],[-88,-76]]]];
const NETZ=[{s:spl(HAUPTP,1.5),w:5}].concat(RINGE.map(r=>({s:spl(r,1.5),w:3.8})),STICH.map(r=>({s:spl(r,1.5),w:3})));
const RASTER=new Map();NETZ.forEach(q=>q.s.forEach(p=>{const k=Math.floor(p[0]/10)+'|'+Math.floor(p[1]/10);if(!RASTER.has(k))RASTER.set(k,[]);RASTER.get(k).push([p[0],p[1],q.w])}));
function wegAbstand(x,z){let m=20;const i=Math.floor(x/10),j=Math.floor(z/10);for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++){const l=RASTER.get((i+a)+'|'+(j+b));if(l)for(const p of l){const d=Math.hypot(p[0]-x,p[1]-z)-p[2]/2;if(d<m)m=d}}return m}
/* Stellen, an denen ein Weg die Linie b kreuzt: [x,z,Wegrichtung x,Wegrichtung z] */
function querungen(b){const r=[];NETZ.forEach(q=>{let bi=-1,wi=0,bd=2.2;b.forEach((p,i)=>{q.s.forEach((w,j)=>{const d=Math.hypot(w[0]-p[0],w[1]-p[1]);if(d<bd){bd=d;bi=i;wi=j}})});if(bi>=0&&!r.some(o=>Math.hypot(o[0]-b[bi][0],o[1]-b[bi][1])<7)){const a=q.s[Math.max(0,wi-3)],c=q.s[Math.min(q.s.length-1,wi+3)];r.push([b[bi][0],b[bi][1],c[0]-a[0],c[1]-a[1]])}});return r}
/* Wasser: Speicherbecken oben am Hang und Naturteich als Ellipsen; Fluss und Bach als Bänder */
const SEE={x:-112,z:-72,rx:34,rz:20},TEICH={x:-140,z:-196,rx:7,rz:5};
const WL=BAECHE.map(b=>({w:b[0],s:spl(b[1],2)}));
const RASTW=new Map();WL.forEach(q=>q.s.forEach(p=>{const k=Math.floor(p[0]/10)+'|'+Math.floor(p[1]/10);if(!RASTW.has(k))RASTW.set(k,[]);RASTW.get(k).push([p[0],p[1],q.w/2])}));
/* Abstand zum Ufer des nächsten Wasserbands (negativ = im Wasser) */
function nassAbst(x,z){let m=30;const i=Math.floor(x/10),j=Math.floor(z/10);for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++){const l=RASTW.get((i+a)+'|'+(j+b));if(l)for(const p of l){const d=Math.hypot(p[0]-x,p[1]-z)-p[2];if(d<m)m=d}}return m}
function imEll(E,x,z,r){r=r||0;const a=(x-E.x)/(E.rx+r),b=(z-E.z)/(E.rz+r);return a*a+b*b<1}
/* im Wasser (mit Rand rand): Speicherbecken, Teich oder eines der Bänder */
function imSee(x,z,rand){rand=rand||0;return imEll(SEE,x,z,rand)||imEll(TEICH,x,z,rand)||nassAbst(x,z)<rand}
/* Fluss für die kleine Karte */
const KARTENFLUSS={pts:spl(BAECHE[0][1],2.4).concat([[SEE.x,SEE.z]],spl(BAECHE[1][1],2.4)),w:10};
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
  for(let i=0;i<s.length-1;i++){const gap=Math.max(3.9,w/2+3.2);if(br.some(q=>Math.hypot(s[i][0]-q[0],s[i][1]-q[1])<gap||Math.hypot(s[i+1][0]-q[0],s[i+1][1]-q[1])<gap))continue;sperrLinie(s[i][0],s[i][1],s[i+1][0],s[i+1][1],r)}}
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
/* ==================== Hilfen für die Steinzeit-Welt ==================== */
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
function mammutModell(par,s){const g=vier(par,{f:0x6a4a30,w:0x5a3e28,d:0x2a1d14,lf:0x5a3e28,sc:0x5a3e28,hf:0x6a4a30,h:2.6,bl:1.8,bh:1.25,bw:1.05,lr:.3,bauch:1,na:.2,nl:.4,nr:.75,hr:.85,hl:1.2,ht:.9,gr:0,oh:.4,tr:.15,tl:1.5,
  x:(g,kh)=>{sph(1.1,0x5a3e28,1.2,3.6,0,g,1,.85,.9);for(let i=0;i<14;i++){const a=i/14*6.283;cone(.32,1.2,0x5a3e28,Math.cos(a)*1.3,1.55,Math.sin(a)*.95,g)}
    const r=grp(1.15,-.25,0,kh);for(let i=0;i<6;i++)cyl(.26-i*.03,.55,0x5a3e28,i*.06,-.3-i*.5,0,r);r.rotation.z=-.15;
    [-1,1].forEach(z=>{const t=new THREE.Mesh(new THREE.TorusGeometry(.9,.09,6,14,Math.PI*.8),mat(KNOCHEN));t.position.set(1.1,-.75,z*.42);t.rotation.set(0,0,-.9);kh.add(t)})}});
  g.userData.anim=null;g.scale.setScalar(s||1);return g}
/* ---------- Dinge der Steinzeit ---------- */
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
  let pa=null;for(let i=0;i<=72;i++){const a=i/72*6.283,x=E.x+Math.cos(a)*(E.rx+.4),z=E.z+Math.sin(a)*(E.rz+.4);if(pa&&!(luecke&&Math.hypot(x-luecke[0],z-luecke[1])<luecke[2]))sperrLinie(pa[0],pa[1],x,z,.25);pa=[x,z]}}
/* Wasser für die Platzwahl der Rätsel sperren (außer auf Brücken) */
function spotWasser(){const X0=GRENZE.x0+14,Z0=TORZ+12,ST=5;for(let x=X0;x<=GRENZE.x1-14;x+=ST)for(let z=Z0;z<=GRENZE.z1-16;z+=ST){if(!imSee(x,z,0))continue;if(BRUECKEN.some(b=>Math.hypot(x-b[0],z-b[1])<b[2]/2+3))continue;kreis(x,z,.2)}}
/* Turm aus Stämmen (für Eingangstor und Ausgang) */
function stammTurm(par,x,z,h){const g=grp(x,0,z,par);cyl(1.05,h,0x7a5230,0,h/2,0,g,true);for(let i=0;i<9;i++){const a=i/9*6.283,hh=h+(i%3)*.35;cyl(.3,hh,i%2?0x8a6038:0x6e4a2c,Math.cos(a)*1.05,hh/2,Math.sin(a)*1.05,g);cone(.3,.7,0x9a7048,Math.cos(a)*1.05,hh+.35,Math.sin(a)*1.05,g)}
  [1.4,h-1.2].forEach(y=>{const r=new THREE.Mesh(new THREE.TorusGeometry(1.36,.09,5,16),mat(0x5a3a22));r.rotation.x=Math.PI/2;r.position.y=y;g.add(r)});return g}
/* Eingang (Süden): Tor aus zwei Stammtürmen mit Querbalken und Spielname, Palisade nach beiden Seiten, Kasse unter Reetdach, Fell-Fahnen */
function eingangBauen(){const Z=190;scheibe(0,180,14,FARBEN.platz,.07);
  [-1,1].forEach(s=>{stammTurm(scene,s*5.4,Z,8.4);kreis(s*5.4,Z,1.5)});
  box(13.6,1.1,1.3,0x6a4220,0,7.3,Z,scene,true);box(13.6,.25,1.5,0x4a2e1a,0,7.95,Z,scene);[-3.6,3.6].forEach(x=>{cyl(.1,1.6,0x6a4a32,x,6.3,Z+.7,scene);box(.7,1.1,.06,FELL[Math.abs(x)>3?1:3],x,5.8,Z+.75,scene)});
  [1,-1].forEach(sd=>{const s=schildText(CONFIG.spielname,'#f6ecd2',8.6,1.6,CONFIG.spielname.length>12?44:60);s.position.set(0,7.3,Z+sd*.68);if(sd<0)s.rotation.y=Math.PI;scene.add(s)});
  palisade(-7.2,Z,-34,Z+1,4.6);palisade(-34,Z+1,-70,Z-1,4.2);palisade(7.2,Z,34,Z+1,4.6);palisade(34,Z+1,72,Z-1,4.2);
  /* Kasse: kleine Hütte mit Reetdach und Fenster, Mitarbeiterin dahinter */
  (function(){const g=grp(-11,0,182);box(4,2.4,3,LEHM,0,1.2,0,g,true);giebel(g,4,3,2.4,REET,LEHM,.7);box(2,.9,.08,0x3a2a1a,0,1.5,1.52,g);box(2.4,.12,.5,0x8a6038,0,1.05,1.7,g);mfig(0,.5,0,heuteO(4,{j:0x4caf6a,s:1.25}),g);sperrKasten(-11,182,4.2,3.2,0)})();
  /* Fahnen aus Fell und Leder, Fackel-Pfosten */
  [[-9,186],[9,186],[-16,176],[16,176]].forEach((p,i)=>fahne(p[0],p[1],[0xb8642a,0xa8845a,0xd8b878,0x8a6a48][i]));
  [[-20,183],[20,183],[-19,170],[19,170]].forEach(p=>{const g=grp(p[0],0,p[1]);cyl(.14,2.6,0x6a4a32,0,1.3,0,g,true);cyl(.24,.5,0x4a3220,0,2.7,0,g);const f=new THREE.Mesh(gCone,new THREE.MeshBasicMaterial({color:0xffa030}));f.scale.set(.22,.6,.22);f.position.y=3.2;g.add(f);kreis(p[0],p[1],.3)});
  /* Gruppe am Eingang: Führerin mit Hut, Kinder hören zu */
  (function(){const R={g:scene,k:(x,z,r)=>kreis(x,z,r)};const m=mfig(9,172,-1.9,heuteO(1,{j:0x4caf6a,hut:'hut',hutf:0xc8a870,s:1.3}),scene);kreis(9,172,.6);m.ar.rotation.x=-1.4;bewegt(m.ar,t=>{m.ar.rotation.x=-1.2-Math.sin(t*1.5)*.25});
    [[12.4,170.4],[12.8,173.4],[11.6,175.6],[14.4,171.8],[14.2,174.8]].forEach((p,i)=>{mfig(p[0],p[1],Math.atan2(9-p[0],172-p[1]),heuteO(i+2,{s:1,ruck:[0xb83a2e,0x3b6fc4,0xe0a030][i%3]}),scene);kreis(p[0],p[1],.5)})})();
  stammbank(-14,166,Math.PI/2);stammbank(14,164,-Math.PI/2)}
/* Ausgang (Norden): Palisaden-Tor mit zwei Stammtürmen, Flügel aus Stämmen */
function torBauen(){const g=grp(0,0,TORZ);g.userData.keep=1;
  [-1,1].forEach(s=>{stammTurm(g,s*5.6,0,8.2)});
  box(9.6,1.2,1.4,0x6a4220,0,7.4,0,g,true);
  const sc=schildText('Ausgang','#f6ecd2',5.2,1.2);sc.position.set(0,7.4,.75);g.add(sc);
  const fl=[-1,1].map(s=>{const p=grp(s*4.3,0,0,g);for(let i=0;i<7;i++){const x=s*-(.32+i*.6);cyl(.29,5.4,i%2?0x8a6038:0x7a5230,x,2.7,0,p,i===3);cone(.29,.55,0x9a7048,x,5.68,0,p)}[1.2,4.2].forEach(y=>box(4.2,.22,.2,0x5a3a22,s*-2.1,y,.32,p));return p});
  kreis(-5.6,TORZ,1.9);kreis(5.6,TORZ,1.9);return {g,fl,offen:0}}
/* Festwiese: Sonnwendfest mit großem Feuer, Bühne aus Stämmen, Pfahlkreis mit Fackeln, Trommeln, Tafeln */
function festplatzBauen(){const z0=FEST.z;scheibe(FEST.x,z0,20,FARBEN.platz,.08);
  const bue=grp(0,0,z0-13);box(16,1,6,0x8a6038,0,.5,0,bue,true);for(let i=0;i<16;i++)cyl(.5,16,i%2?0x8a6038:0x7a5230,0,1.02,-2.6+i*.35,bue).rotation.z=Math.PI/2;
  [-1,1].forEach(s=>{cyl(.35,7.4,0x6a4220,s*7.6,4.1,-2.6,bue,true);cyl(.35,7.4,0x6a4220,s*7.6,4.1,2.6,bue,true)});box(17,.4,7,0xb8946a,0,7.8,0,bue);for(let i=0;i<8;i++)box(2,.9,.06,FELL[i%5],-7+i*2,7.2,3.5,bue);
  const gs=schildText('Geschafft!','#fff0b0',9,2);gs.position.set(0,5.4,-2.4);bue.add(gs);box(11,4.4,.2,0x6a4a30,0,4.2,-2.55,bue);kreis(0,z0-13,9);
  feuer(0,z0-4.5,2);
  /* Pfahlkreis mit Fackeln */
  for(let i=0;i<14;i++){const a=i/14*6.283+.22;if(Math.sin(a)>.75)continue;const x=Math.cos(a)*17,z=z0+Math.sin(a)*17,g=grp(x,0,z);cyl(.32,3.6,0x7a5230,0,1.8,0,g,true);cone(.32,.5,0x9a7048,0,3.85,0,g);cyl(.2,.4,0x3a2a1a,.0,4.2,0,g);const f=new THREE.Mesh(gCone,new THREE.MeshBasicMaterial({color:0xffa030}));f.scale.set(.2,.55,.2);f.position.y=4.65;g.add(f);f.userData.keep=1;bewegt(f,t=>{f.scale.y=.55+Math.sin(t*9+i)*.12});kreis(x,z,.4)}
  /* Trommeln aus Holz und Fell */
  [[-9,-8],[9,-8],[-12,-2],[12,-2]].forEach(p=>{const g=grp(p[0],0,z0+p[1]);cyl(.55,.9,0x8a6038,0,.45,0,g,true);cyl(.57,.06,0xe8d8b0,0,.92,0,g);kreis(p[0],z0+p[1],.6)});
  /* Tafeln mit Fladenbrot, Beeren und Nüssen */
  [[-11,5],[11,5],[-10,12],[10,12]].forEach(p=>{const g=tischL(scene,p[0],z0+p[1],4.4,1.6,0x9a6a3a);[-1.4,0,1.4].forEach((q,k)=>{cyl(.32,.06,0xd8b878,q,1.04,0,g);sph(.1,[0x6a2a8a,0xd8302a,0x8a5a32][k],q,1.12,.1,g)});sperrKasten(p[0],z0+p[1],4.4,1.6,0)});
  for(let i=0;i<10;i++){const a=i/10*6.283+.3;if(Math.sin(a)>.8)continue;fahne(Math.cos(a)*19.5,z0+Math.sin(a)*19.5,[0xb8642a,0xa8845a,0xd8b878,0x8a6a48,0xe8d8b0,0x6a8a3a][i%6])}
  for(let i=0;i<36;i++){const a=i/36*6.283;if(Math.sin(a)>.85)continue;busch(Math.cos(a)*21.5,z0+Math.sin(a)*21.5,.9,0x3f8a3a)}
  /* Menschen bereiten das Fest vor: am Feuer, an den Trommeln, an den Tafeln */
  [[-3.4,-7.4,.5,0,{sitzt:1}],[3.4,-7.6,-.5,1,{sitzt:1,s:1}],[-9,-6.6,Math.PI,2,{}],[9,-6.6,Math.PI,3,{}],[-11,6.6,Math.PI,4,{}],[11,6.6,Math.PI,5,{s:1}],[-10,13.4,Math.PI,6,{}],[10,13.4,Math.PI,7,{}]].forEach((p,i)=>{const m=szFig(p[0],z0+p[1],p[2],szo(p[3],p[4]),scene);kreis(p[0],z0+p[1],.5);
    if(i===2||i===3)armSchwung(m,'ar',1.2,.5,5,i);else if(i>3)armSchwung(m,'al',.9,.3,1.5,i)})}
function fahne(x,z,col){const g=grp(x,0,z);cyl(.07,4,0x6a4a32,0,2,0,g,true);const f=box(.06,1.1,1.0,col,0,3.3,.5,g);f.userData.keep=1;bewegt(f,t=>{f.rotation.y=Math.sin(t*2+x)*.3});kreis(x,z,.2)}
function etappe1(){
const boden=new THREE.Mesh(new THREE.PlaneGeometry(1400,1400),mat(FARBEN.boden));boden.rotation.x=-Math.PI/2;boden.receiveShadow=true;scene.add(boden);
WASSER=0x3f93b8;
NETZ.forEach(q=>weg(q.s.filter((p,i)=>i%2===0||i===q.s.length-1),q.w));
weg([[0,TORZ+2],[0,TORZ-24]],5,FARBEN.platz);
/* ---------- Wasser: Fluss, Gletscherbach, See, Solequelle (Brücken dort, wo Wege kreuzen) ---------- */
ellWasser(SEE,0xc8b888);ellWasser(TEICH,0xd8d0c0);
WL.forEach(q=>{const s=q.s.filter(p=>!imEll(SEE,p[0],p[1],-1.5)&&!imEll(TEICH,p[0],p[1],-1.5)),br=querungen(s).map(c=>{const b=bruecke(c[0],c[1],s,q.w);BRUECKEN.push([b[0],b[1],q.w]);return b});bachBauen(s,q.w,br);BACHS.push(s)});
ausgang=torBauen();
/* Palisade entlang der Tor-Wand */
[-1,1].forEach(s=>palisade(s*7.4,TORZ,s*211,TORZ,5));
eingangBauen();
festplatzBauen();
}
/* ==================== Etappe Archäologie-Park heute (5 Orte) ==================== */
/* Lokale Koordinaten je Ort: +z zeigt zum Stichweg (Eingang). Der Streifen |x|<2.5 vom Eingang bis etwa zur Mitte bleibt frei. */
/* Pavillon (Zelt ohne Wände) über einer Grabungsfläche */
function pavillon(R,lx,lz,w,d,col){const g=grp(lx,0,lz,R.g);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>{cyl(.07,2.7,0xc8ccd2,p[0]*w/2,1.35,p[1]*d/2,g);R.k(lx+p[0]*w/2,lz+p[1]*d/2,.15)});
  [-1,1].forEach(s=>{const r=box(w+.3,.06,d/2+.4,col,0,2.95,s*d/4,g);r.rotation.x=s*.32});box(w+.3,.3,.06,dk(col,.85),0,2.55,d/2+.15,g);box(w+.3,.3,.06,dk(col,.85),0,2.55,-d/2-.15,g);return g}
/* ---------- Ausgrabung mit Grabungszelten ---------- */
function ortAusgrabung(){const R=rahmen('Ausgrabung mit Grabungszelten'),g=R.g;
  R.sch(0,0,13.4,0xb89a6a,.08);
  /* fünf Grabungsflächen mit Pflöcken und Schnüren */
  const Q=[[-4.4,-4.2],[0,-4.2],[4.4,-4.2],[-2.2,0],[2.2,0]];
  Q.forEach((q,i)=>{box(3.8,.06,3.8,i%2?0x7a5a3a:0x6a4a2e,q[0],.13,q[1],g);[[-1.9,-1.9],[1.9,-1.9],[-1.9,1.9],[1.9,1.9]].forEach(p=>cyl(.05,.6,0xe8e0d0,q[0]+p[0],.3,q[1]+p[1],g));[-1.9,1.9].forEach(s=>{box(3.8,.02,.02,0xf2f2f2,q[0],.52,q[1]+s,g);box(.02,.02,3.8,0xf2f2f2,q[0]+s,.52,q[1],g)})});
  /* Funde: Stoßzahn eines Mammuts, Pfostenlöcher, Scherben, Feuersteine */
  (function(){const t=new THREE.Mesh(new THREE.TorusGeometry(1.3,.17,6,14,Math.PI*.75),mat(KNOCHEN));t.rotation.set(-Math.PI/2,0,.3);t.position.set(-4.9,.2,-4.6);g.add(t);sph(.32,KNOCHEN,-3.6,.2,-3.4,g,1.4,.5,1)})();
  [[-.8,-4.8],[.8,-4.8],[-.8,-3.4],[.8,-3.4]].forEach(p=>cyl(.32,.02,0x3a2a1a,p[0],.17,p[1],g));
  for(let i=0;i<7;i++)box(.3,.05,.22,0xa85a3a,4+((i*37)%10)/10*1.6-.8,.18,-4.6+((i*53)%10)/10*1.6-.8,g).rotation.y=i;
  for(let i=0;i<5;i++)faustkeil(g,-2.6+i*.4,.2,.4-((i*3)%3)*.3,.8,i);
  /* zwei Grabungszelte (Pavillons) über den Flächen */
  pavillon(R,-4.4,-4.2,4.4,4.4,0xf4f4f0);pavillon(R,2.2,0,4.4,4.4,0xf2f0e6);
  /* Archäologinnen und Archäologen knien und pinseln, einer misst, eine zeichnet */
  [[-4.8,-3.6,.6,0],[.4,-4.6,-.4,1],[2.6,.4,2.6,2],[-2.0,.6,-2.2,3]].forEach((p,i)=>{const m=heuteR(R,p[0],p[1],p[2],i+5,{sitzt:1,hut:i%2?'hut':null,hutf:0xe8d8a8,s:1.2});inHand(m,0xf2d030,.3);bewegt(m.ar,t=>{m.ar.rotation.x=-1.1-Math.sin(t*4+i)*.35})});
  (function(){const m=heuteR(R,4.6,-1.2,-1.4,1,{hut:'hut',hutf:0xe8d8a8});inHand(m,0xf2c030,.9,.05)})();
  /* Zeichentisch mit Plan */
  (function(){const t=tischL(g,7.6,-6.8,2.4,1.4,0x9a6a3a,.3);box(1.6,.02,1,0xf6f2e6,0,1.03,0,t);box(.4,.02,.3,0x3a5a8a,.4,1.04,.2,t);R.kasten(7.6,-6.8,2.4,1.4,.3);heuteR(R,7.6,-5.4,Math.PI,6,{st:'pferd'})})();
  /* Sieb auf Böcken: Erde wird gesiebt */
  (function(){const s=grp(-8.4,0,1.4,g);[[-.9,-.5],[.9,-.5],[-.9,.5],[.9,.5]].forEach(p=>cyl(.06,1,0x6a4a32,p[0],.5,p[1],s));const sb=grp(0,1.05,0,s);box(1.9,.18,1.1,0x8a6038,0,0,0,sb);box(1.7,.02,.9,0x9a9a9a,0,.02,0,sb);sph(.3,ERDE,0,.1,0,sb,1.6,.4,1.1);bewegt(sb,t=>{sb.position.x=Math.sin(t*7)*.12});R.k(-8.4,1.4,1.1);
    const m=heuteR(R,-8.4,2.8,Math.PI,7,{s:1.25});m.al.rotation.x=-1;m.ar.rotation.x=-1})();
  /* Erdhaufen, Schubkarre, Eimer, Fundkisten */
  [[-9.4,-5.4,1.5],[-7.6,-8.2,1.1],[9.6,-2.6,1.2]].forEach(p=>{sph(p[2],ERDE,p[0],0,p[1],g,1.3,.75,1.1).castShadow=true;R.k(p[0],p[1],p[2]*1.1)});
  schubkarre(...R.P(-6.6,-1.4),R.ry+.8,ERDE);
  [[6.4,2.4],[7.4,2.6],[6.8,3.6]].forEach((p,i)=>{const k=kiste(p[0],p[1],[KNOCHEN,FLINT,0xa85a3a][i],g);k.rotation.y=i*.4;R.k(p[0],p[1],.6)});
  [[-6.2,2.6],[-5.6,3.4]].forEach(p=>{const q=R.P(p[0],p[1]);eimer(q[0],q[1],0x3b8fc4,ERDE)});
  /* Absperrung aus Seil vorne; Kinder schauen zu */
  for(let i=0;i<6;i++){const x=-7.5+i*3;cyl(.06,.9,0xe0605a,x,.45,5.2,g);if(i<5)box(3,.03,.03,0xf2f2f2,x+1.5,.8,5.2,g)}R.linie(-7.5,5.2,-3,5.2,.1);R.linie(3,5.2,7.5,5.2,.1);
  [[-5.6,6.4],[-4.4,6.8],[4.2,6.6],[5.6,6.2]].forEach((p,i)=>heuteR(R,p[0],p[1],Math.PI,i+1,{s:1,ruck:[0xb83a2e,0x3b6fc4][i%2]}));
  /* vorne links: Tisch mit Fundschalen, Forscherin zeigt den Kindern einen Faustkeil */
  (function(){const t=tischL(g,-7.6,7.6,2.8,1.2,0x9a6a3a,.2);R.kasten(-7.6,7.6,2.8,1.2,.2);[-1,0,1].forEach((q,i)=>{box(.7,.08,.5,0xe8e4dc,q*.9,1.0,0,t);for(let k=0;k<3;k++)sph(.08,[KNOCHEN,FLINT,0xa85a3a][i],q*.9+(k-1)*.18,1.08,0,t)});
    const m=heuteR(R,-7.4,6.2,Math.PI+.2,3,{hut:'hut',hutf:0xe8d8a8});m.ar.rotation.x=-1.6;faustkeil(grp(0,-.8,.2,m.ar),0,0,0,.8,0);[[-9.4,9.4],[-6.4,9.6]].forEach((p,i)=>heuteR(R,p[0],p[1],Math.PI*.9,i+6,{s:1}))})();
  /* vorne rechts: Werkzeugkiste, Schaufeln im Erdhaufen, Eimerreihe */
  (function(){box(1.4,.6,.8,0x3b8fc4,8.4,.3,7.4,g,true);R.k(8.4,7.4,.8);sph(1,ERDE,10.6,0,6.2,g,1.3,.7,1.1);R.k(10.6,6.2,1.1);[0,.5].forEach((d,i)=>{const s=grp(10.4+d,0,6.2-d,g);s.rotation.z=.3-i*.5;cyl(.04,1.4,0xa8743f,0,1.2,0,s);box(.3,.4,.05,0x8a9098,0,.45,0,s)});for(let i=0;i<4;i++){const q=R.P(6.6+i*.9,9.4);eimer(q[0],q[1],[0x3b8fc4,0xe0605a,0xf2c030,0x4caf6a][i],ERDE)}})();
  [[-11.4,4],[11.2,4.6],[10.8,-8.8],[-11,-8]].forEach((p,i)=>{const q=R.P(p[0],p[1]);busch(q[0],q[1],.9+i%2*.2)})}
/* ---------- Fundstück-Museum ---------- */
function ortMuseum(){const R=rahmen('Fundstück-Museum'),g=R.g;
  R.sch(0,0,13.4,0xd8cdb4,.08);
  /* Holzbau mit großer Glasfront und begrüntem Dach */
  (function(){const h=grp(1.6,0,-5.4,g);box(13,4.6,.3,0x9a6a3a,0,2.3,-3.35,h,true);[-1,1].forEach(q=>{box(.3,4.6,6.4,0x9a6a3a,q*6.35,2.3,-.3,h,true);box(1.5,4.6,.3,0x9a6a3a,q*5.75,2.3,2.75,h,true);for(let i=0;i<2;i++)box(.12,4.6,.1,0x7a5230,q*(5.3+i*.9),2.3,2.95,h)});box(13,.8,.3,0x9a6a3a,0,4.2,2.75,h);box(12.6,.08,6.2,0xd8cdb4,0,.06,-.3,h);
    box(13.8,.5,7.4,0x5a7a3a,0,4.85,-.3,h);box(13.8,.2,7.4,0x6a4a30,0,4.55,-.3,h);
    glas(10,3.5,.12,0,2.05,2.8,h);box(10.2,.14,.2,0x4a3220,0,3.8,2.85,h);box(10.2,.14,.2,0x4a3220,0,.28,2.85,h);[-2.5,0,2.5].forEach(x=>box(.12,3.5,.16,0x4a3220,x,2.05,2.85,h));
    /* drinnen: Vitrinen mit Faustkeil, Gefäß und Knochenflöte, an der Wand eine Höhlenmalerei */
    [[-3,1.6],[0,1.4],[3,1.6]].forEach((p,i)=>{box(1.2,1,1,0xe8e0d0,p[0],.5,p[1],h);if(i===0)faustkeil(h,p[0],1.15,p[1],1.2,.4);else if(i===1)gefaess(h,p[0],1,p[1],.8,0xa86a42);else{const f=cyl(.07,.8,KNOCHEN,p[0],1.12,p[1],h);f.rotation.z=Math.PI/2;for(let k=0;k<3;k++)cyl(.03,.02,0x3a2a1a,p[0]-.2+k*.2,1.19,p[1],h)}});
    box(6,2.2,.05,0xd8c098,0,2.4,-3.3,h);[[-2,2.6,0],[-.4,2.2,1],[1.4,2.7,0],[2.4,2.0,1]].forEach(p=>{sph(.35,p[2]?OCKER:0x3a2a1a,p[0],p[1],-3.26,h,1.6,.8,.1);[-1,1].forEach(s=>box(.06,.4,.04,p[2]?OCKER:0x3a2a1a,p[0]+s*.3,p[1]-.45,-3.26,h))});
    for(let i=0;i<14;i++)box(.12,4.4,.08,0x7a5230,-6.3+i*.97,2.3,-3.54,h);[-3.6,0,3.6].forEach(x=>{box(2,1.1,.1,0x3a5a7a,x,3.1,-3.56,h);box(2.2,.12,.14,0x4a3220,x,2.5,-3.58,h)});box(1.1,2.2,.1,0x6a4a30,5.2,1.1,-3.58,h);cyl(.45,1.1,0x6a4a30,6.6,.55,-4.1,h,true);
    for(let i=0;i<12;i++){R.i('sph',1.6-6+i*1.05,.35,-9.6+(i%2)*.3,.5,.4,.5,i%3?0x4f8a3a:0x5f9a44,0);R.i('blm',1.6-6+i*1.05+.3,.7,-9.5,.12,.12,.12,BLF[i%BLF.length],0)}
    R.kasten(1.6,-5.7,13.2,6.8)})();
  /* Besucherinnen und Besucher drinnen hinter der Glasfront und draußen */
  (function(){const h=grp(1.6,0,-5.4,g);[[-3,-.2,Math.PI],[.6,-.4,Math.PI],[3.6,-.2,Math.PI]].forEach((p,i)=>mfig(p[0],p[1],p[2],heuteO(i+3,{s:i===1?1:1.25}),h))})();
  /* lebensgroßes Mammut als Modell auf einem Steinsockel */
  (function(){box(7.4,.5,4.2,STEIN,-7.4,.25,2.2,g,true);const m=mammutModell(g,1.15);m.position.set(-7.6,.5,2.2);m.rotation.y=.35;vmVerschm(m);R.kasten(-7.4,2.2,7.4,4.2)})();
  [[-4.6,5.6],[-8,5.8],[-10.4,5]].forEach((p,i)=>{const m=heuteR(R,p[0],p[1],Math.PI+(i-1)*.3,i+4,{s:i===1?1:1.25});if(i===0){m.ar.rotation.x=-2.2}});
  /* Bänke, Büsche, Fahrradbügel */
  stammbank(...R.P(7.4,3.4),R.ry);stammbank(...R.P(10.4,1),R.ry+Math.PI/2);
  [[11.6,-8],[-12,-6],[-12.2,-1],[12,6.4]].forEach((p,i)=>{const q=R.P(p[0],p[1]);busch(q[0],q[1],.9+(i%2)*.3)});
  [[6,7.2],[9,7.6]].forEach((p,i)=>heuteR(R,p[0],p[1],-.4+i*.8,i+1,{}))}
/* ---------- Mitmach-Werkstatt ---------- */
function ortMitmach(){const R=rahmen('Mitmach-Werkstatt'),g=R.g;
  R.sch(0,0,9.6,0xc8b48a,.08);
  /* offenes Dach auf Pfosten mit Reet */
  (function(){const h=grp(0,0,-3.4,g);[[-4.2,-2.2],[4.2,-2.2],[-4.2,2.2],[4.2,2.2],[0,-2.2],[0,2.2]].forEach(p=>{cyl(.16,2.8,0x6a4a32,p[0],1.4,p[1],h,true);R.k(p[0],p[1]-3.4,.2)});giebel(h,9,4.8,2.8,REET,0x8a6038,.62)})();
  /* zwei lange Tische: Kinder bohren Steine mit dem Bogenbohrer und schleifen Beile */
  [[-2.2,-2.6],[2.4,-2.6]].forEach((p,k)=>{const t=tischL(g,p[0],p[1],3.4,1.2,0x9a6a3a,0);R.kasten(p[0],p[1],3.4,1.2);for(let i=0;i<3;i++){const x=-1.1+i*1.1;box(.4,.12,.3,STEIN,x,1.05,0,t);if(k)faustkeil(t,x,1.14,-.3,.6,i)}
    [-1.1,0,1.1].forEach((x,i)=>{const m=mfig(p[0]+x,p[1]-1.1,0,heuteO(k*3+i,{s:1}),g);R.k(p[0]+x,p[1]-1.1,.45);m.al.rotation.x=-1.1;m.ar.rotation.x=-1.1;bewegt(m.ar,t=>{m.ar.rotation.z=Math.sin(t*(k?3:9)+i)*.35})})});
  /* Werkstattleiterin im Fellkleid zeigt, wie es geht */
  (function(){const m=szR(R,4.4,-.6,-2.3,1,{s:1.3});inHand(m,FLINT,.25,.12);armSchwung(m,'ar',1,.4,3,0)})();
  /* Mahlstein mit Läufer: ein Kind mahlt Körner; Tisch mit Ton zum Formen */
  (function(){box(1.4,.35,.8,STEIN,-4.6,.18,1.4,g,true);const l=sph(.3,0x8a8478,-4.6,.45,1.4,g,1.3,.5,.8);bewegt(l,t=>{l.position.x=-4.6+Math.sin(t*3)*.35});R.k(-4.6,1.4,.8);const m=mfig(-4.6,2.4,Math.PI,heuteO(7,{s:1}),g);m.al.rotation.x=-1;m.ar.rotation.x=-1;R.k(-4.6,2.4,.45)})();
  (function(){const t=tischL(g,5.6,.6,1.8,1.1,0x9a6a3a,Math.PI/2);R.kasten(5.6,.6,1.1,1.8);for(let i=0;i<3;i++)gefaess(t,0,1,-.5+i*.5,.35+i*.08,LEHM)})();
  /* Feuerstelle zum Ausprobieren, Körbe mit Steinen und Nüssen, Holzstapel */
  feuerstelle(...R.P(-5.6,3.2),.8,false);
  [[5.2,2.6,FLINT],[6,3.4,0x8a5a32],[5.4,4.2,STEIN]].forEach(p=>{korbS(g,p[0],0,p[1],p[2],1);R.k(p[0],p[1],.45)});
  holzstapel(...R.P(-7,-1.4),R.ry+Math.PI/2,null);R.kasten(-7,-1.4,1.8,2.6);
  [[-3.6,5.6],[3.4,6]].forEach((p,i)=>heuteR(R,p[0],p[1],Math.PI*.9,i+6,{s:1.25}));
  [[8,-4],[-8.4,-5.4],[8.2,5]].forEach(p=>{const q=R.P(p[0],p[1]);busch(q[0],q[1],.85)})}
/* ---------- Zeitspirale ---------- */
function ortZeitspirale(){const R=rahmen('Zeitspirale'),g=R.g;
  R.sch(0,0,11.6,0xa8c070,.06);
  /* Spiralweg aus flachen Steinen von außen nach innen */
  const SP=[];for(let i=0;i<70;i++){const u=i/69,a=Math.PI/2+u*4.2*Math.PI,r=10.2-u*8.6;SP.push([Math.cos(a)*r,Math.sin(a)*r])}
  SP.forEach((p,i)=>{const c=cyl(.72,.08,[0xb8b0a0,0xa8a090,0xc8c0b0][i%3],p[0],.1,p[1],g);c.rotation.y=i});
  /* sieben Stelen am Weg, jede mit einem Zeichen ihrer Zeit: Faustkeil, Hand, Fisch, Ähre, Gefäß, Rad, Kupferbeil */
  const ST=[3,12,22,32,42,52,62];ST.forEach((k,j)=>{const p=SP[k],a=Math.atan2(p[1],p[0]),x=p[0]+Math.cos(a)*1.4,z=p[1]+Math.sin(a)*1.4,s=grp(x,0,z,g);s.rotation.y=-a+Math.PI/2;box(.9,2.2,.6,[0x9a948a,0x8a8478,0xa8a296][j%3],0,1.1,0,s,true);box(1.1,.2,.8,0x7a746a,0,2.3,0,s);R.k(x,z,.6);
    const o=grp(0,2.65,0,s);
    if(j===0)faustkeil(o,0,.1,0,1.3,0);
    else if(j===1){sph(.22,OCKER,0,.15,0,o,1,1,.3);for(let f=0;f<5;f++)box(.07,.28,.06,OCKER,-.18+f*.09,.42,0,o)}
    else if(j===2){sph(.2,0x8aa0a8,0,.2,0,o,2,.8,.5);cone(.18,.3,0x8aa0a8,-.48,.2,0,o).rotation.z=Math.PI/2}
    else if(j===3){cyl(.03,.8,0xd8b850,0,.4,0,o);for(let f=0;f<6;f++)sph(.07,0xe8c860,(f%2?.06:-.06),.5+f*.07,0,o,1,1.5,1)}
    else if(j===4)gefaess(o,0,0,0,.6,0xa86a42);
    else if(j===5){const r=new THREE.Mesh(new THREE.TorusGeometry(.38,.08,6,14),mat(0x8a6038));r.position.y=.4;o.add(r);box(.06,.7,.06,0x6a4220,0,.4,0,o);box(.7,.06,.06,0x6a4220,0,.4,0,o)}
    else{box(.08,.7,.08,0x8a6038,0,.35,0,o);box(.35,.22,.1,0xd8783a,.15,.7,0,o)}});
  /* in der Mitte ein großer Stein mit einer Sonne aus Ocker */
  sph(1.2,0x9a948a,0,1.1,0,g,1,1.4,.8).castShadow=true;R.k(0,0,1.1);sph(.45,OCKER,0,1.7,.62,g,1,1,.2);
  /* Kinder gehen die Spirale entlang, zwei lesen an Stelen */
  (function(){const B=bahn(SP.concat(SP.slice().reverse()));for(let i=0;i<3;i++){const w=grp(0,0,0,g),m=mfig(0,0,Math.PI/2,heuteO(i+1,{s:1}),w);bewegt(w,t=>{const p=B.at(t*.9+i*B.L/3);w.position.set(p[0],0,p[1]);w.rotation.y=Math.atan2(-p[3],p[2]);const q=Math.sin(t*6+i)*.6;m.bl.rotation.x=q;m.br.rotation.x=-q})}})();
  [[ST[1],-1],[ST[4],1]].forEach((q,i)=>{const p=SP[q[0]],a=Math.atan2(p[1],p[0]);heuteR(R,p[0]-Math.cos(a)*.4,p[1]-Math.sin(a)*.4,-a-Math.PI/2+Math.PI,i+3,{s:i?1.25:1})});
  for(let i=0;i<24;i++){const a=i/24*6.283;if(Math.abs(Math.sin(a)-1)<.25)continue;const q=R.P(Math.cos(a)*11.2,Math.sin(a)*11.2);blumeI(q[0],q[1],i%6)}}
/* ---------- Forscherlabor ---------- */
function ortForscherlabor(){const R=rahmen('Forscherlabor'),g=R.g;
  R.sch(0,0,9.6,0xd0c8b8,.08);
  /* Laborhaus: weiß mit Holzleisten, Fenster, Tür, Dach mit Überstand */
  (function(){const h=grp(0,0,-4.6,g);box(8,3,3.6,0xf2f0ea,0,1.5,0,h,true);for(let i=0;i<9;i++)box(.1,3,.06,0xa8743f,-3.9+i*.98,1.5,1.82,h);box(8.6,.25,4.4,0x5a5e66,0,3.12,.2,h);
    [-2.4,2.4].forEach(x=>{box(1.6,1,.08,0x3a5a7a,x,1.9,1.84,h);box(1.7,.1,.1,0xf2f0ea,x,1.38,1.86,h)});box(1,2.1,.08,0x4a6a8a,0,1.05,1.84,h);R.kasten(0,-4.6,8.2,3.8)})();
  /* Vordach mit Tisch: Mikroskop, Bohrkerne aus dem Moor, Knochen in Kisten */
  (function(){const h=grp(0,0,-.6,g);[[-3,-1],[3,-1],[-3,1.2],[3,1.2]].forEach(p=>cyl(.07,2.6,0xc8ccd2,p[0],1.3,p[1],h));box(6.6,.1,2.8,0xe8ecf0,0,2.65,.1,h);
    const t=tischL(h,0,0,4.6,1.4,0xe8e4dc,0);R.kasten(0,-.6,4.6,1.4);box(.4,.1,.3,0x2a2e36,-1.2,1.02,0,t);cyl(.06,.5,0x2a2e36,-1.2,1.3,-.08,t);cyl(.07,.26,0x2a2e36,-1.2,1.52,.06,t).rotation.x=.5;
    for(let i=0;i<3;i++){const c=grp(.8,1.06,-.35+i*.35,t);for(let k=0;k<4;k++){const s=cyl(.12,.45,[0x6a4a30,0x3a2a1a,0x8a7a5a,0xb8a888][(k+i)%4],-.7+k*.45,0,0,c);s.rotation.z=Math.PI/2}}
    const m=heuteR(R,-1.2,.6,Math.PI,2,{j:0xf4f4f0,st:'pferd',lang:1});m.al.rotation.x=-1.3;m.ar.rotation.x=-1.3;
    const m2=heuteR(R,1.8,1.2,Math.PI*1.1,5,{j:0xf4f4f0});inHand(m2,0x2a2e36,.05,.4)})();
  /* Kisten mit Knochen und Steinen, Bohrgerät auf drei Beinen */
  [[-6.2,0],[-6.6,1.4],[-5.6,2.4]].forEach((p,i)=>{const k=kiste(p[0],p[1],[KNOCHEN,STEIN,FLINT][i],g);R.k(p[0],p[1],.6)});
  (function(){const s=grp(6,0,2,g);[0,2.09,4.19].forEach(a=>{const c=cyl(.06,3.4,0x9aa4ae,Math.cos(a)*.7,1.6,Math.sin(a)*.7,s);c.rotation.set(Math.sin(a)*.2,0,-Math.cos(a)*.2)});cyl(.1,2,0xe0605a,0,1,0,s);R.k(6,2,.9)})();
  /* Rückseite des Laborhauses: Holzleisten und Fenster */
  (function(){const h=grp(0,0,-4.6,g);for(let i=0;i<9;i++)box(.1,3,.06,0xa8743f,-3.9+i*.98,1.5,-1.82,h);[-2,2].forEach(x=>box(1.6,1,.08,0x3a5a7a,x,1.9,-1.84,h))})();
  /* Siebtisch: eine Forscherin siebt Erde, drei Kinder schauen zu */
  (function(){const t=tischL(g,-5.6,4.6,2.4,1.2,0xe8e4dc,0);R.kasten(-5.6,4.6,2.4,1.2);const sb=grp(0,1.08,0,t);box(1,.1,.7,0xa8743f,0,0,0,sb);box(.9,.02,.6,0x6a6a6a,0,.04,0,sb);bewegt(sb,u=>{sb.position.x=Math.sin(u*7)*.12});
    for(let k=0;k<5;k++)sph(.08,[FLINT,KNOCHEN,0xa85a3a,STEIN,FLINT][k],.6+k*.12,1.02,.3,t);const m=heuteR(R,-5.6,3.4,0,6,{j:0xf4f4f0});m.al.rotation.x=-1.2;m.ar.rotation.x=-1.2;armSchwung(m,'ar',1.2,.15,7,0);
    [[-7,6.2,Math.PI+.3],[-5.6,6.4,Math.PI],[-4.2,6.2,Math.PI-.3]].forEach((p,i)=>{const k=heuteR(R,p[0],p[1],p[2],i+1,{s:1});if(i===1)armSchwung(k,'ar',1.4,.3,2,1)})})();
  /* Wettermast mit drehendem Windmesser */
  (function(){const p=grp(7.2,0,-4.8,g);cyl(.07,4.6,0xc8ccd2,0,2.3,0,p,true);const r=grp(0,4.7,0,p);for(let k=0;k<3;k++){const a=k*2.09;cyl(.02,.6,0x9aa4ae,Math.cos(a)*.3,0,Math.sin(a)*.3,r).rotation.set(0,-a,Math.PI/2);sph(.1,0xe0605a,Math.cos(a)*.6,0,Math.sin(a)*.6,r)}bewegt(r,u=>{r.rotation.y=u*3});R.k(7.2,-4.8,.4)})();
  /* Regal mit Bohrkernen */
  (function(){const h=grp(7.8,0,5.6,g);h.rotation.y=-.5;[-1,1].forEach(x=>box(.12,1.6,.5,0xa8743f,x*1.1,.8,0,h));for(let j=0;j<3;j++){box(2.3,.06,.5,0xa8743f,0,.3+j*.55,0,h);for(let k=0;k<3;k++){const c=cyl(.08,2,[0x6a4a30,0x3a2a1a,0x8a7a5a][(j+k)%3],0,.42+j*.55,-.15+k*.15,h);c.rotation.z=Math.PI/2}}R.kasten(7.8,5.6,2.4,.7,-.5)})();
  /* Pflanzen und Blumen rund um den Platz */
  for(let i=0;i<22;i++){const a=i/22*6.283;if(Math.sin(a)>.75)continue;R.i('sph',Math.cos(a)*9.2,.3,Math.sin(a)*9.2,.55,.4,.55,i%2?0x4f8a3a:0x5f9a44,0);R.i('blm',Math.cos(a)*8.6,.35,Math.sin(a)*8.6,.13,.13,.13,BLF[i%BLF.length],0)}
  [[-8.4,-3],[8.2,-2.4],[-8,1.4]].forEach(p=>{const q=R.P(p[0],p[1]);busch(q[0],q[1],.9)})}
function etappeAnkunft(){ortAusgrabung();ortMuseum();ortMitmach();ortZeitspirale();ortForscherlabor()}
/* ==================== Teile der Gebiete (je Gebiet eine Datei in quellen/steinzeit-teile/, eingesetzt von werkzeuge/_steinzeit_teile.py) ==================== */
/*@@TEILE-ANFANG@@*/
/* ---------- Teil dorf.js ---------- */
/* Gebiet Bauerndorf (Jungsteinzeit), Dorfmitte: Langhaus-Dorf, Emmer- und Einkornfeld, Mahlstein- und Backplatz, Töpferei mit Grubenofen, Holzbrunnen. Kürzel df. */
const DF_LEHM=0xcdb08a,DF_LEHMD=0xa88a64,DF_EMMER=0xc8a24a,DF_EINKORN=0xe2c46a,DF_TON=0xa8603a,DF_TONROH=0xc9a27a,DF_WASSER=0x3f86b8,DF_BODEN=0xb8a47a;
/* Dreiecks-Prisma (First entlang x, Grundfläche 1 x 1, Spitze bei y=1) für Giebeldreiecke */
const DF_PRISMA=(function(){const v=[.5,0,.5,.5,0,-.5,.5,1,0,-.5,0,-.5,-.5,0,.5,-.5,1,0,-.5,0,.5,.5,0,.5,.5,1,0,-.5,0,.5,.5,1,0,-.5,1,0,.5,0,-.5,-.5,0,-.5,-.5,1,0,.5,0,-.5,-.5,1,0,.5,1,0];
  const ge=new THREE.BufferGeometry();ge.setAttribute('position',new THREE.BufferAttribute(new Float32Array(v),3));ge.computeVertexNormals();return ge})();
/* Hauskoordinaten -> Ortskoordinaten */
function dfHP(H,x,z){const c=Math.cos(H.rot),s=Math.sin(H.rot);return[H.x+x*c+z*s,H.z-x*s+z*c]}
/* Steinzeit-Figur, die auf einer Bahn läuft (Ortskoordinaten); gibt die Figur zurück */
function dfLaeufer(g,B,v,ph,o){const w=grp(0,0,0,g),m=szFig(0,0,Math.PI/2,o,w);bewegt(w,t=>{const p=B.at(t*v+ph);w.position.set(p[0],0,p[1]);w.rotation.y=Math.atan2(-p[3],p[2]);const q=Math.sin(t*v*3.2+ph)*.55;m.bl.rotation.x=q;m.br.rotation.x=-q});return m}
/* Tier im Ort (schaut nach +x), lebendig, mit Hindernis */
function dfTier(R,fn,lx,lz,rot,r){const t=fn(R.g);t.position.set(lx,0,lz);t.rotation.y=rot;t.scale.setScalar(1.2);leben(t);if(r)R.k(lx,lz,r);return t}
/* Schaf der Jungsteinzeit: kleiner, oft braun, wenig Wolle */
const dfSchafM=automerge(function(par,f){f=f||0xe8e0cc;return vier(par,{f:f,w:f,d:0x2a2420,lf:0x4a3a2e,sc:0x4a3a2e,hf:0x5a4636,nf:f,h:.82,bl:.72,bh:.4,bw:.36,lr:.06,bauch:1,na:.5,nl:.3,nr:.15,hr:.18,hl:1.5,ht:.3,gr:.9,oh:.9,ef:0x5a4636,tr:.1,tl:1,tw:4,
  x:g=>{for(let i=0;i<6;i++)sph(.26,dk(f,.94+(i%2)*.06),-.5+(i%3)*.45,.98+(i>2?.08:0),(i>2?.14:-.14),g,1,.8,1)}})});
/* Langhaus: Pfostenbau, lehmverputzte Flechtwände, steiles Reetdach. Längsachse = Haus-x, Tür im Giebel bei +x. o.offen: vordere Hälfte offen (Dach wird gerade neu gedeckt) */
function dfLanghaus(R,hx,hz,rot,L,B,o){o=o||{};const h=grp(hx,0,hz,R.g);h.rotation.y=rot;const H={x:hx,z:hz,rot,h,L,B},hw=2.3,a=.85,ta=Math.tan(a),yR=hw+B/2*ta,ov=.8,l=(B/2+ov)/Math.cos(a),of=!!o.offen,x0=of?-.2:L/2;
  H.P=(x,z)=>dfHP(H,x,z);H.yR=yR;H.hw=hw;
  const wand=(x,z,w,d)=>{box(w,hw,d,DF_LEHM,x,hw/2,z,h,true);box(w+.08,.42,d+.08,DF_LEHMD,x,.21,z,h)};
  /* Längswände (hinten ganz, vorne beim offenen Haus nur halb) */
  wand(0,-B/2,L,.3);wand((x0-L/2)/2,B/2,x0+L/2,.3);
  /* Giebelwände: hinten geschlossen, vorne mit Tür */
  wand(-L/2,0,.3,B);wand(L/2,-(B/2+.6)/2,.3,B/2-.6);wand(L/2,(B/2+.6)/2,.3,B/2-.6);
  box(.4,.24,1.7,HOLZD,L/2,hw-.05,0,h);[-.68,.68].forEach(z=>cyl(.11,hw,HOLZD,L/2+.12,hw/2,z,h));box(.5,.08,1.4,STEIN,L/2+.4,.1,0,h);
  if(o.tuerAuf){const tg=grp(L/2+.1,0,-.62,h);tg.rotation.y=1.25;box(.08,2.15,1.2,HOLZD,0,1.08,.6,tg);[.3,.9].forEach(z=>box(.1,2.1,.05,dk(HOLZD,.8),0,1.08,z,tg))}
  else{box(.08,2.15,1.2,HOLZD,L/2+.12,1.08,0,h);[-.3,.3].forEach(z=>box(.1,2.1,.05,dk(HOLZD,.8),L/2+.14,1.08,z,h));sph(.06,0x3a2a1a,L/2+.2,1.1,.4,h)}
  /* Giebeldreiecke mit Rauchloch */
  [-1,1].forEach(s=>{mesh(DF_PRISMA,DF_LEHM,s*L/2,hw,0,.3,yR-hw,B,h);mesh(DF_PRISMA,0x2a1d14,s*(L/2+.16),yR-1.25,0,.02,1,1.1,h)});
  /* Wandpfosten und Flechtwerk, wo der Lehm abgeplatzt ist */
  for(let x=-L/2+.6;x<=L/2-.5;x+=1.55){cyl(.15,hw+.1,HOLZD,x,(hw+.1)/2,-B/2-.1,h);if(x<x0-.3)cyl(.15,hw+.1,HOLZD,x,(hw+.1)/2,B/2+.1,h)}
  [[-L/4,1.3],[L/5,.9]].forEach((p,i)=>{if(i&&of)return;box(.9,.55,.02,0x8a6a3a,p[0],p[1],B/2+.16,h);for(let k=0;k<3;k++)box(.9,.06,.03,0x6a4a2a,p[0],p[1]-.18+k*.18,B/2+.17,h)});
  box(.8,.5,.02,0x8a6a3a,L/6,1.2,-B/2-.16,h);
  /* Reetdach: zwei dicke Schrägen mit Lagen, Traufkante, First mit gekreuzten Stangen */
  [-1,1].forEach(s=>{const sg=grp(0,yR,0,h);sg.rotation.x=s*a;const teil=of&&s>0,w=teil?L/2+.5:L+1,cx=teil?-(L/2+.5)/2:0;
    box(w,.45,l,REET,cx,.2,s*l/2,sg,true);[.3,.55,.8].forEach(f=>box(w+.02,.05,.14,dk(REET,.8),cx,.43,s*l*f,sg));box(w,.5,.3,dk(REET,.86),cx,.15,s*(l-.12),sg);
    if(teil){const w2=L/2+.5;for(let x=.35;x<=L/2+.45;x+=1.5){const sp=cyl(.07,l,HOLZ,x,.05,s*l/2,sg);sp.rotation.x=Math.PI/2}[.3,.62].forEach(f=>box(w2,.07,.09,HOLZD,w2/2,.15,s*l*f,sg));
      for(let i=0;i<5;i++){const b=cyl(.16,1.2,REET,.45+i*.33,.33,s*(l-.65),sg);b.rotation.x=Math.PI/2}}});
  const fl=of?L/2+.5:L+1;cyl(.28,fl,dk(REET,.72),of?-fl/2:0,yR+.33,0,h).rotation.z=Math.PI/2;if(of){cyl(.14,L/2+.5,HOLZD,(L/2+.5)/2,yR,0,h).rotation.z=Math.PI/2}
  for(let x=-L/2;x<=(of?-.3:L/2);x+=1.7)[-1,1].forEach(q=>{const st=cyl(.05,1.2,HOLZD,x,yR+.5,0,h);st.rotation.x=q*.75});
  rauch(h,L/2+.35,yR-.9,0);
  /* Hindernis bis zur Traufe (Dach reicht dort bis etwa 1,4 herab) und über den Giebelüberstand */
  R.kasten(hx,hz,L+1,B+2*ov,rot);
  return H}
/* ---------- Langhaus-Dorf ---------- */
function ortLanghausDorf(){const R=rahmen('Langhaus-Dorf'),g=R.g;
  R.sch(0,-1.6,17.2,DF_BODEN,.08);R.sch(0,3.6,6.4,0xcbb690,.13);R.sch(0,13,3.4,DF_BODEN,.06);
  /* drei Langhäuser, die Giebel mit den Türen zeigen zum Dorfplatz */
  dfLanghaus(R,0,-11.2,-Math.PI/2,14,5.6,{});
  dfLanghaus(R,12.6,-2,Math.PI,12,5.2,{tuerAuf:1});
  const C=dfLanghaus(R,-12.6,-2,0,12,5.6,{offen:1,tuerAuf:1}),h=C.h;
  /* offenes Haus: Hindernisse nur an Wänden, Pfosten und Möbeln */
  [[-6,-2.8,6,-2.8],[-6,-2.8,-6,2.8],[-6,2.8,-.2,2.8],[6,-2.8,6,-.62],[6,.62,6,2.8]].forEach(q=>{const a=C.P(q[0],q[1]),b=C.P(q[2],q[3]);R.linie(a[0],a[1],b[0],b[1],.25)});
  R.kasten(...C.P(-3.1,0),6.4,6,0);
  [1.5,3.05,4.6].forEach(x=>{cyl(.17,C.hw+.1,HOLZD,x,(C.hw+.1)/2,2.9,h);R.k(...C.P(x,2.9),.25)});
  box(6.2,.16,.16,HOLZD,3,C.hw,2.85,h);
  box(11.6,.05,5.2,0xa48c64,0,.11,0,h);
  [-3.4,.4,5].forEach(x=>{cyl(.18,C.yR,HOLZD,x,C.yR/2,0,h);box(.16,.16,5.6,HOLZD,x,C.hw,0,h);R.k(...C.P(x,0),.3)});
  /* Herdfeuer mit Kochtopf */
  feuer(...R.P(...C.P(3,.6)),.5);gefaess(h,3.75,.1,1.05,.5,0x5a3e2a);
  /* Gewichtswebstuhl an der Rückwand: Rahmen, Kettfäden, Webgewichte aus Ton, fertiges Tuch mit Streifen */
  (function(){const lg=grp(1.7,0,-2.25,h);lg.rotation.x=-.1;[-1,1].forEach(s=>cyl(.07,2.5,HOLZ,s*.95,1.25,0,lg));cyl(.08,2.3,HOLZD,0,2.35,0,lg).rotation.z=Math.PI/2;cyl(.04,2,HOLZ,0,1.05,.05,lg).rotation.z=Math.PI/2;
    box(1.8,.75,.04,0xe8dcc0,0,1.9,0,lg);[1.72,1.98].forEach((y,i)=>box(1.8,.08,.05,i?0x4a6a9a:OCKER,0,y,0,lg));
    for(let i=0;i<11;i++){const x=-.85+i*.17;box(.02,1.05,.02,0xf2ead8,x,1.0,0,lg);sph(.08,DF_TONROH,x,.42,0,lg,1,1.25,.7)}
    const m=szFig(1.7,-1.3,Math.PI,szo(1,{}),h);m.al.rotation.x=-1.7;armSchwung(m,'ar',1.6,.35,1.6,0);R.k(...C.P(1.7,-1.3),.6)})();
  /* Mann am Feuer rührt, Kind sitzt auf einem Fell */
  (function(){const m=szFig(3.4,1.9,Math.PI,szo(2,{sitzt:1}),h);inHand(m,HOLZ,.9,.05);armSchwung(m,'ar',1.2,.25,2.2,1);R.k(...C.P(3.4,1.9),.6);
    box(1.3,.06,.9,FELL[1],1.6,.15,1.2,h);const k=szFig(1.6,1.2,Math.PI/2,szo(4,{s:1,sitzt:1}),h);k.al.rotation.x=-.8;R.k(...C.P(1.6,1.2),.5)})();
  /* Vorräte: große Gefäße, Körbe mit Getreide und Haselnüssen, Kräuterbündel am Balken */
  [[4.4,-2.1,1.5],[5.3,-2.15,1.3],[5.6,-1.3,1.1]].forEach((p,i)=>gefaess(h,p[0],.1,p[1],p[2],[0x9a6a42,0x8a5a3a,DF_TON][i]));
  korbS(h,4.1,.1,-1.2,DF_EMMER,1);korbS(h,4.9,.1,-.7,0x8a5a32,.9);R.k(...C.P(4.9,-1.6),.9);
  for(let i=0;i<5;i++){const z=-2+i*.9;cyl(.01,.5,0x8a7a5a,5,C.hw-.3,z,h);sph(.14,i%2?0x6a8a3a:0x9a7a4a,5,C.hw-.6,z,h,1,1.6,1)}
  /* Dachdecker auf der Leiter, Helferin reicht ein Reetbündel, Stapel Reetbündel */
  (function(){const lg=grp(2.25,0,5,h);lg.rotation.x=-.72;[-1,1].forEach(s=>cyl(.05,3.5,HOLZ,s*.3,1.75,0,lg));for(let y=.35;y<3.4;y+=.45)cyl(.035,.62,HOLZ,0,y,0,lg).rotation.z=Math.PI/2;R.k(...C.P(2.25,5),.4);
    const m=szFig(2.25,4.05,Math.PI,szo(3,{y:1}),h);m.al.rotation.x=-2.2;armSchwung(m,'ar',2.1,.3,1.8,0);const b=grp(0,-.85,.2,m.ar);cyl(.15,1,REET,0,0,0,b).rotation.x=Math.PI/2;
    const m2=szFig(3.6,6.1,Math.PI*.95,szo(0,{}),h);m2.al.rotation.x=-2;m2.ar.rotation.x=-2;const b2=grp(.2,-.9,.2,m2.ar);cyl(.17,1.3,REET,0,0,0,b2).rotation.z=Math.PI/2;R.k(...C.P(3.6,6.1),.65);
    for(let r=0;r<3;r++)for(let i=0;i<4-r;i++){cyl(.2,1.5,i%2?REET:dk(REET,.92),0,.3+r*.36,0,grp(.4+i*.42+r*.21,0,7,h)).rotation.z=Math.PI/2}R.k(...C.P(1.05,7),1.1)})();
  /* Dorfplatz: Kinder spielen Fangen, ein Hund läuft mit */
  (function(){const P=[];for(let i=0;i<24;i++){const u=i/24*6.283;P.push([1.4+Math.cos(u)*3.2,3.4+Math.sin(u)*2.6])}const B=bahn(P);
    [0,1].forEach(i=>dfLaeufer(g,B,1.6,i*B.L/2.3,szo(i+5,{s:1})));const w=grp(0,0,0,g),d=hundM(w);leben(d);bewegt(w,t=>{const p=B.at(t*1.6+B.L*.75);w.position.set(p[0],0,p[1]);w.rotation.y=Math.atan2(-p[3],p[2])})})();
  /* Frau mit Korb geht zwischen den Häusern hin und her */
  dfLaeufer(g,pendel([[-5.4,-.4],[-2,-2.4],[2,-2.4],[5.4,-.4]],.5),1.1,0,szo(6,{korb:1}));
  /* Dorfeiche: Großvater erzählt, drei Kinder hören zu, ein Hund schläft */
  baum(...R.P(-13.2,10.4),0,.9);
  (function(){const s=grp(-8.4,0,8.8,g);s.rotation.y=-.5;const st=cyl(.35,2.4,0x8a6038,0,.38,0,s,true);st.rotation.z=Math.PI/2;R.k(-8.4,8.8,1.2);
    const m=szR(R,-8.4,8.8,Math.PI/2-.5,7,{sitzt:1,y:.38,hr:0xe8e4dc,bart:1,bartf:0xe8e4dc});armSchwung(m,'ar',1.1,.45,1.3,0);
    [[-5.8,7.2,-2.2],[-5.4,8.9,-1.6],[-6.2,10.5,-.9]].forEach((p,i)=>szR(R,p[0],p[1],p[2],i+2,{s:1,sitzt:1}));
    const d=hundM(g);d.position.set(-7.2,0,11.2);d.rotation.y=.4;d.scale.setScalar(.95);leben(d);R.k(-7.2,11.2,.6)})();
  /* Trockengestell mit Fellen */
  trockengestell(g,-15,6.2,.5,'fell');R.linie(-16.4,6.9,-13.6,5.5,.2);
  /* Gehege mit Ziegen und Schafen, ein Kind füttert durch die Lücke */
  (function(){const E=[[7.6,9.8],[7.6,12.2],[14.6,12.2],[14.6,6.8],[7.6,6.8],[7.6,7.8]];for(let i=0;i<E.length-1;i++){if(i===4)continue;flechtzaun(...R.P(E[i][0],E[i][1]),...R.P(E[i+1][0],E[i+1][1]),1)}
    flechtzaun(...R.P(14.6,6.8),...R.P(7.6,6.8),1);
    dfTier(R,p=>ziegeM(p),10.4,9.6,2.6,.7);dfTier(R,p=>ziegeM(p,0x8a6a48),12.8,8.2,-.6,.7);dfTier(R,p=>dfSchafM(p,0x7a5a3e),12.6,10.8,.4,.7);dfTier(R,p=>dfSchafM(p),10.2,11.4,-.2,.7);
    for(let i=0;i<5;i++)R.i('sph',13.4+(i%2)*.3,.2,7.6+i*.2,.55,.3,.5,0xc8b060);
    const k=szR(R,6.4,8.8,Math.PI/2,8,{s:1});k.ar.rotation.x=-1.4;const b=grp(0,-.8,.1,k.ar);for(let i=0;i<3;i++)sph(.12,0x5a9a3a,0,0,(i-1)*.1,b)})();
  /* Nutzgarten hinter dem Haus: Erbsen, Linsen und Mohn, eine Frau jätet */
  (function(){const X0=6,X1=15,Z0=-15.4,Z1=-8.4;flechtzaun(...R.P(X0,Z1),...R.P(X0,Z0),.9);flechtzaun(...R.P(X0,Z0),...R.P(X1,Z0),.9);flechtzaun(...R.P(X1,Z0),...R.P(X1,Z1-2),.9);
    box(X1-X0-.4,.05,Z1-Z0-.4,0x7a5a38,(X0+X1)/2,.1,(Z0+Z1)/2,g);
    for(let r=0;r<6;r++)for(let i=0;i<10;i++){const x=X0+.8+i*.82,z=Z0+.9+r*1.05;if(r<2){R.i('sph',x,.45,z,.32,.38,.32,0x4f9a3e);R.i('sph',x+.1,.65,z,.08,.06,.12,0x8ac85a)}else if(r<4){R.i('sph',x,.3,z,.3,.24,.3,0x6aa84a)}else{R.i('cyl',x,.45,z,.03,.8,.03,0x5a8a4a);R.i('blm',x,.88,z,.14,.1,.14,r===4?0xe0302a:0xf2ece8)}}
    const m=szR(R,10.8,-9.2,Math.PI,9,{sitzt:1});armSchwung(m,'ar',1.2,.3,2,0);korbS(g,12.2,0,-9,0x6a9a3a,.8);R.k(12.2,-9,.4)})();
  /* Holzplatz: Mann spaltet Holz mit dem Steinbeil, Scheite, Hackklotz */
  (function(){cyl(.42,.7,0x8a6038,-10.4,.35,-10.6,g,true);R.k(-10.4,-10.6,.6);const m=szR(R,-10.4,-9.2,Math.PI,10,{});const ax=inHand(m,HOLZ,.8,.07);box(.16,.14,.32,FLINT,0,-.75,.18,ax);armSchwung(m,'ar',1.6,.9,2.6,0);
    holzstapel(...R.P(-14.6,-9.8),R.ry,null);for(let i=0;i<6;i++)R.i('box',-8.6+(i%3)*.3,.15+Math.floor(i/3)*.2,-11.6+(i%2)*.2,.7,.16,.16,0x9a6a3a,i*.5)})();
  /* Flechtzaun am Dorfrand */
  flechtzaun(...R.P(-19,3.4),...R.P(-17.2,9),1.1);flechtzaun(...R.P(-17.2,9),...R.P(-14,13.4),1.1);flechtzaun(...R.P(-14,13.4),...R.P(-8,17.2),1.1);flechtzaun(...R.P(-8,17.2),...R.P(-4,18.4),1.1);
  flechtzaun(...R.P(4,18.4),...R.P(8,17.2),1.1);flechtzaun(...R.P(8,17.2),...R.P(12.4,15),1.1);
  /* Dorfeingang: zwei hohe Pfosten mit Querholz und Reetbündeln */
  [-3.6,3.6].forEach(x=>{cyl(.22,3.4,HOLZD,x,1.7,18.4,g,true);cone(.24,.4,HOLZD,x,3.6,18.4,g);R.k(x,18.4,.3)});cyl(.13,7.8,HOLZ,0,3.1,18.4,g).rotation.z=Math.PI/2;[-2,0,2].forEach(x=>{cyl(.012,.4,0x8a7a5a,x,2.88,18.4,g);cyl(.12,.6,REET,x,2.45,18.4,g)});
  /* Schweine mit Ferkeln wühlen am Dorfrand */
  (function(){[[-7.4,14.6,.6,1],[-5.4,15.8,2.4,1],[-6.6,16.4,1.2,.55],[-5.9,13.8,-.4,.55]].forEach(p=>{const t=schweinM(g,0x9a7262);t.position.set(p[0],0,p[1]);t.rotation.y=p[2];t.scale.setScalar(p[3]);leben(t);R.k(p[0],p[1],.7*p[3])})})();
  for(let i=0;i<90;i++){const a=(i*137.5)%360/57.3,r=12+(i*.61)%7.5,x=Math.cos(a)*r,z=-1.6+Math.sin(a)*r;if(Math.hypot(x,z+1.6)<16.6&&!(z>11))continue;if(Math.hypot(x,z)>19.5||(Math.abs(x)<3.4&&z>9))continue;R.i('con',x,.32,z,.15,.64,.15,i%2?0x5aa040:0x6ab04a);if(i%3===0)R.i('blm',x+.3,.42,z,.12,.09,.12,BLF[i%6])}
  /* Kleinteile: Mahlstein vor dem Haus, Gefäße, Körbe, Wasserkrug, Steine, Gras und Blumen */
  [[-5,-.8],[5.4,1.6]].forEach((p,i)=>{gefaess(g,p[0],.13,p[1],.9,i?DF_TON:0x8a5a3a);R.k(p[0],p[1],.4)});
  [[3.4,-6.2,DF_EMMER],[-3.6,-5.8,0x8a5a32],[4.2,-5.4,0xd84a3a]].forEach(p=>{korbS(g,p[0],0,p[1],p[2],1);R.k(p[0],p[1],.45)});
  for(let i=0;i<60;i++){const a=i/60*6.283+.07,r=17.6+(i%3)*.7,x=Math.cos(a)*r,z=Math.sin(a)*r;if(z>8&&Math.abs(x)<4)continue;R.i('con',x,.35,z,.14,.7,.14,i%2?0x5aa040:0x6ab04a);if(i%3===0)R.i('blm',x+.4,.4,z,.13,.1,.13,BLF[i%6])}
  for(let i=0;i<22;i++){const a=i*2.4,r=7+(i*1.7)%3;R.i('sph',Math.cos(a)*r,.12,3.6+Math.sin(a)*r*.8,.22,.12,.2,0x9a948a,i)}
  [[17.6,-9],[-17.8,-8],[17.2,6],[-4.4,-17.6],[4.6,-18.4]].forEach((p,i)=>busch(...R.P(p[0],p[1]),.9+(i%2)*.25))}
/* ---------- Emmer- und Einkornfeld ---------- */
function ortEmmerfeld(){const R=rahmen('Emmer- und Einkornfeld'),g=R.g;
  R.sch(0,7.6,6,DF_BODEN,.06);
  /* Ackerboden mit Furchen; hinten steht das Getreide, vorne ist schon geerntet */
  box(24.4,.07,14.6,0x7a5a3a,0,.04,-5,g);box(24.2,.04,5.2,0xa8905a,0,.09,-.4,g);
  for(let i=0;i<32;i++)R.i('box',-11.6+i*.75,.09,-7.3,.18,.04,9.2,0x6a4a2e);
  /* Emmer (links, mit langen Grannen) und Einkorn (rechts, heller) */
  box(10.9,1.5,8.6,0xa8a24a,-6.15,.78,-7.5,g);box(10.9,1.25,8.6,0xc2b45a,6.3,.66,-7.5,g);R.kasten(-6.15,-7.6,11.2,8.8);R.kasten(6.3,-7.6,11.2,8.8);
  for(let x=-11.4;x<-.7;x+=.95)for(let z=-11.7;z<-3.2;z+=.72){const j=((x*13+z*7)%1+1)%1,hh=1.95+j*.4,xx=x+(j-.5)*.2;R.i('con',xx,hh/2,z,.24,hh,.24,j>.5?0x9aa048:0xb8a848);R.i('sph',xx,hh+.12,z,.11,.28,.11,DF_EMMER);R.i('con',xx,hh+.42,z,.03,.32,.03,0xd8b860)}
  for(let x=1;x<11.8;x+=.95)for(let z=-11.7;z<-3.2;z+=.72){const j=((x*11+z*5)%1+1)%1,hh=1.65+j*.3,xx=x+(j-.5)*.2;R.i('con',xx,hh/2,z,.23,hh,.23,j>.5?0xc8b860:0xb0b050);R.i('sph',xx,hh+.08,z,.1,.22,.1,DF_EINKORN)}
  /* Stoppeln im geernteten Teil */
  for(let x=-11.4;x<11.6;x+=1.1)for(let z=-2.8;z<1.8;z+=.8)R.i('con',x+((z*3)%.3),.22,z,.05,.26,.05,0xd8c070);
  /* Garben in Hocken (je vier aneinandergelehnt) */
  const garbe=(x,z,rx,rz)=>{const s=grp(x,.1,z,g);s.rotation.set(rx,0,rz);cyl(.2,1.1,0xd8b858,0,.55,0,s);sph(.26,DF_EMMER,0,1.2,0,s,1,1.3,1);cyl(.21,.08,0x8a6a3a,0,.6,0,s)};
  [[-8,0],[-4.6,.6],[4.4,.2],[8.2,.8],[10.4,-1.6]].forEach(p=>{[[.2,0],[-.2,0],[0,.2],[0,-.2]].forEach(q=>garbe(p[0]+q[1]*1.4,p[1]+q[0]*1.4,q[0],-q[1]));R.k(p[0],p[1],.6)});
  /* zwei Erntende mit Sicheln aus Holz und Feuerstein */
  [[-6.4,-2.5,1],[6.2,-2.5,0]].forEach((p,i)=>{const m=szR(R,p[0],p[1],Math.PI,i?1:0,{});m.al.rotation.x=-1.3;const s=inHand(m,HOLZ,.38,.07);for(let k=0;k<4;k++)box(.05,.09,.05,FLINT,.07,-.38-k*.09,.08+k*.03,s);armSchwung(m,'ar',.8,.55,2.4,i*1.7)});
  /* Binderin kniet und bindet eine Garbe, Kind sammelt Ähren in den Korb */
  (function(){const m=szR(R,-1.6,-1,Math.PI/2,2,{sitzt:1});armSchwung(m,'ar',1.1,.3,3,0);armSchwung(m,'al',1.1,.3,3,1.6);const s=grp(-.4,.2,-1,g);s.rotation.z=Math.PI/2;cyl(.2,1.1,0xd8b858,0,0,0,s);sph(.26,DF_EMMER,0,.6,0,s,1,1.3,1);
    const k=szR(R,2.4,-1.4,-2.5,4,{s:1});k.ar.rotation.x=-.6;korbS(g,3.2,0,-.8,DF_EMMER,.8);R.k(3.2,-.8,.35)})();
  /* Vogelscheuche aus Stöcken und Fell im Emmer; das Fell bewegt sich im Wind */
  (function(){const v=grp(-6,0,-8,g);cyl(.08,3.4,HOLZD,0,1.7,0,v);cyl(.06,2.4,HOLZD,0,2.5,0,v).rotation.z=Math.PI/2;sph(.32,REET,0,3.4,0,v,1,1.1,1);cone(.42,.4,0x8a6a48,0,3.8,0,v);
    const f=grp(0,2.6,0,v);box(1.7,1.3,.06,FELL[2],0,-.6,.05,f);bewegt(f,t=>{f.rotation.x=Math.sin(t*1.7)*.18;f.rotation.z=Math.sin(t*1.1)*.05});[-1,1].forEach(s=>{const b=grp(s*1.15,2.5,0,v);box(.5,.08,.3,0xd8d0b8,0,-.2,0,b);bewegt(b,t=>{b.rotation.x=Math.sin(t*3+s)*.5})})})();
  /* Flechtzaun um das Feld (vorne offen) */
  flechtzaun(...R.P(-12.6,-12.6),...R.P(12.6,-12.6),1);flechtzaun(...R.P(-12.6,-12.6),...R.P(-12.6,2.6),1);flechtzaun(...R.P(12.6,-12.6),...R.P(12.6,2.6),1);
  /* vorne: Worfeln (Körner werden im flachen Korb hochgeworfen, die Spreu fliegt weg) */
  (function(){const m=szR(R,-7.6,7.4,Math.PI*.15,3,{});m.al.rotation.x=-1.2;m.ar.rotation.x=-1.2;const k=grp(-7.4,1.9,8.4,g);cyl(.6,.1,0xc9a46a,0,0,0,k);for(let i=0;i<6;i++)sph(.07,DF_EMMER,(i%3-1)*.2,.08,(i>2?.12:-.12),k);
    const sp=[0,1,2,3].map(i=>sph(.06,0xf2e8c8,0,0,0,g));bewegt(k,t=>{const u=Math.max(0,Math.sin(t*4));k.position.y=1.9+u*.25;m.al.rotation.x=m.ar.rotation.x=-1.2-u*.25;sp.forEach((p,i)=>{const f=(t*.6+i*.25)%1;p.position.set(-7.4+f*2.2,2.1+f*.8,8.4+f*.6)})})})();
  /* Körbe mit Ähren, Sack, Sicheln auf einer Matte, Gefäße mit Körnern */
  [[-10.2,6,DF_EMMER],[-9.6,4.8,DF_EINKORN],[-5.2,9.6,DF_EMMER]].forEach(p=>{korbS(g,p[0],0,p[1],p[2],1.1);R.k(p[0],p[1],.5)});
  box(2.2,.05,1.2,LEDER,6.8,.1,5.4,g);for(let i=0;i<3;i++){const s=grp(6.2+i*.6,.16,5.4,g);s.rotation.y=.3;box(.06,.06,.5,HOLZ,0,0,0,s);for(let k=0;k<3;k++)box(.04,.05,.08,FLINT,.05,0,-.15+k*.12,s)}
  [[8.6,6.6],[9.4,5.8]].forEach((p,i)=>{gefaess(g,p[0],0,p[1],1.1+i*.2,i?DF_TON:0x8a5a3a);R.k(p[0],p[1],.45)});
  /* Garbenhaufen am Feldrand */
  for(let i=0;i<7;i++){const s=grp(10.6+(i%3)*.5-.5,.3+Math.floor(i/3)*.38,4.2,g);s.rotation.z=Math.PI/2;s.rotation.y=(i%2)*.3;cyl(.2,1.2,0xd8b858,0,0,0,s);sph(.25,DF_EMMER,0,.68,0,s,1,1.2,1)}R.k(10.6,4.2,1.1);
  /* Trägerin mit Korb auf dem Weg am Feldrand */
  dfLaeufer(g,pendel([[-9.6,3.4],[-4,3.6],[4,3.6],[8.6,3.2]],.6),1,0,szo(5,{korb:1}));
  /* Vorratsgrube mit Lehmdeckel (darin bleibt das Korn trocken) und eine ältere Frau, die Ähren sortiert */
  (function(){R.sch(5.6,10.2,1.1,0x9a7a52,.12);sph(.9,LEHM,5.6,.1,10.2,g,1,.35,1);sph(.25,STEIN,5.6,.42,10.2,g,1,.6,1);R.k(5.6,10.2,1.1);
    const s=grp(-5.2,0,11.2,g);const st=cyl(.3,1.8,0x8a6038,0,.3,0,s,true);st.rotation.z=Math.PI/2;R.k(-5.2,11.2,.9);const m=szR(R,-5.2,11.2,Math.PI*.9,7,{sitzt:1,y:.3,hr:0xd8d4cc});armSchwung(m,'ar',1,.3,2.2,0);korbS(g,-4.2,0,10.4,DF_EINKORN,.8);R.k(-4.2,10.4,.35)})();
  for(let i=0;i<70;i++){const a=(i*137.5)%360/57.3,r=6.6+(i*.37)%5.5,x=Math.cos(a)*r,z=7.6+Math.sin(a)*r*.8;if(z<3.4||Math.abs(x)<3)continue;R.i('con',x,.3,z,.14,.6,.14,i%2?0x5aa040:0x6ab04a);if(i%3===0)R.i('blm',x+.3,.42,z,.12,.09,.12,BLF[i%6])}
  /* Kornblumen und Mohn am Feldrand, Gras, Schmetterlinge */
  for(let i=0;i<70;i++){const t=i/69,x=i<35?-12.9+(i%2)*.4:12.9-(i%2)*.4,z=-12.4+(i%35)/34*15;R.i('cyl',x,.3,z,.025,.6,.025,0x4a8a3a);R.i('blm',x,.62,z,.12,.09,.12,i%3?0x3a6ad8:0xe0302a);if(i%2)R.i('con',x+.3,.3,z+.2,.12,.6,.12,0x5aa040)}
  for(let i=0;i<30;i++)R.i('blm',-12+i*.83,.5,-13.1,.12,.09,.12,i%2?0xe0302a:0x3a6ad8);
  falter(...R.P(-3,-6),3,2,0,0xf2d030);falter(...R.P(5,-8),2.5,2.2,2,0xf4f4f0);
  [[-15.6,2],[15.4,-4],[15,6],[-14.6,-9]].forEach((p,i)=>busch(...R.P(p[0],p[1]),.9+(i%2)*.2))}
/* ---------- Mahlstein- und Backplatz ---------- */
function ortMahlstein(){const R=rahmen('Mahlstein- und Backplatz'),g=R.g;
  R.sch(0,0,8.8,0xc0a87e,.08);
  /* Lehmofen (Kuppel auf Steinsockel), Glut im Ofenloch, Rauch */
  (function(){for(let i=0;i<14;i++){const a=i/14*6.283;sph(.36,i%2?STEIN:0x8a8478,Math.cos(a)*2.2,.2,-5.2+Math.sin(a)*2.05,g,1,.6,1)}sph(2.15,LEHM,0,.12,-5.2,g,1,.9,1).castShadow=true;sph(1.5,dk(LEHM,.9),0,1.55,-5.4,g,1,.45,1);cyl(.3,.4,dk(LEHM,.8),0,2.05,-5.4,g);
    sph(.65,0x2a1a10,0,.62,-3.2,g,1,1.05,.3);const gl=sph(.42,0xff8a2a,0,.45,-3.12,g,1,.8,.25);bewegt(gl,t=>{gl.scale.set(.38*(1+Math.sin(t*7)*.1),.3*(1+Math.sin(t*9)*.15),.1)});rauch(g,0,2.2,-5.4);R.k(0,-5.2,2.4);
    const m=szR(R,2.1,-2.2,Math.PI*.78,0,{});const s=inHand(m,HOLZ,1.6,.06);box(.4,.03,.5,HOLZ,0,-1.6,0,s);armSchwung(m,'ar',1,.25,1.5,0)})();
  /* offenes Sonnendach aus Reet über den Mahlsteinen */
  (function(){const h=grp(-4.6,0,.3,g);h.rotation.y=Math.PI/2;[[-3,-1.7],[3,-1.7],[-3,1.7],[3,1.7]].forEach(p=>{cyl(.12,2.9,HOLZD,p[0],1.45,p[1],h,true);R.k(-4.6+p[1],.3-p[0],.2)});giebel(h,6.4,3.8,2.9,REET,HOLZ,.6);
    for(let i=0;i<4;i++){const b=sph(.16,i%2?0x6a8a3a:0xb89a5a,-2+i*1.3,2.5,1.4,h,1,1.7,1);cyl(.01,.4,0x8a7a5a,-2+i*1.3,2.85,1.4,h)}})();
  /* Holz für den Ofen */
  holzstapel(...R.P(-4.6,-5.4),R.ry+.5,null);
  /* drei Mahlsteine mit Läufern: Körner werden zu Mehl zerrieben */
  [[-4.6,-1.4,1],[-4.8,2.0,1],[4.8,-1.2,-1]].forEach((p,i)=>{const d=p[2],qx=p[0]+d*1.2,q=grp(qx,0,p[1],g);box(1.5,.32,.75,STEIN,0,.16,0,q,true);box(1.1,.04,.5,0xece4d4,0,.33,0,q);box(.5,.05,.4,0xece4d4,-d*.95,.05,0,q);
    const l=sph(.28,0x7a746a,0,.45,0,q,.9,.45,1.1);bewegt(l,t=>{l.position.x=Math.sin(t*2.6+i)*.32});R.k(qx,p[1],.85);
    const m=szR(R,p[0]-d*.2,p[1],d>0?Math.PI/2:-Math.PI/2,i+2,{sitzt:1});bewegt(m.ar,t=>{const u=Math.sin(t*2.6+i);m.ar.rotation.x=m.al.rotation.x=-1.15;m.g.position.x=p[0]-d*.2+u*d*.12})});
  /* Körbe mit Körnern, Mehlgefäße, Holzschale mit Mehl */
  [[-7.4,-1.4,DF_EMMER],[-7.2,.6,DF_EINKORN]].forEach(p=>{korbS(g,p[0],0,p[1],p[2],.9);R.k(p[0],p[1],.4)});
  [[-3.6,4.6,1],[-2.4,-3.6,1.2],[6.6,.6,1]].forEach((p,i)=>{gefaess(g,p[0],.08,p[1],p[2],[0x9a6a42,DF_TON,0x8a5a3a][i]);R.k(p[0],p[1],.4)});
  (function(){const s=grp(3.4,.08,-2.8,g);cyl(.45,.18,HOLZ,0,.09,0,s);sph(.38,0xf4eee0,0,.18,0,s,1,.3,1);R.k(3.4,-2.8,.5)})();
  /* Fladenbrot auf heißen Steinen über der Glut */
  (function(){const q=grp(4.6,0,3,g);for(let i=0;i<9;i++){const a=i/9*6.283;sph(.24,0x8a8f96,Math.cos(a)*1,.14,Math.sin(a)*1,q,1,.7,1)}cyl(.75,.06,0x4a3a2e,0,.11,0,q);
    const gl=[0,1,2].map(i=>sph(.18,0xff7a2a,-.3+i*.3,.18,(i%2)*.2-.1,q,1,.4,1));bewegt(q,t=>gl.forEach((m,i)=>m.scale.y=.4+Math.sin(t*6+i*2)*.15));
    [[-.4,-.3],[.4,-.3],[0,.45]].forEach(p=>sph(.2,0x6a6a68,p[0],.25,p[1],q,1,.8,1));box(1.5,.12,1.1,0x7a7470,0,.42,0,q,true);
    [[-.4,0],[.35,.15]].forEach(p=>sph(.32,0xd8b878,p[0],.52,p[1],q,1,.18,1));sph(.32,0xc89a58,-.05,.52,-.32,q,1,.18,1);rauch(q,0,.6,0);R.k(4.6,3,1.2);
    const m=szR(R,4.6,4.8,Math.PI,5,{sitzt:1});inHand(m,HOLZ,.5,.05);armSchwung(m,'ar',1,.35,2,0);m.al.rotation.x=-.8;
    const s=grp(6.6,.1,3.6,g);for(let i=0;i<4;i++)sph(.32,i%2?0xd8b878:0xc89a58,0,.05+i*.07,0,s,1,.16,1);R.k(6.6,3.6,.4)})();
  /* Kind trägt Fladenbrote auf einem Brett zum Dorf */
  (function(){const B=pendel([[-6.4,5.6],[-4,6.6],[4,6.6],[6.4,5.8]],.4);const m=dfLaeufer(g,B,.9,2,szo(9,{s:1}));m.al.rotation.x=m.ar.rotation.x=-1.4;const b=grp(0,-.75,.3,m.ar);box(.2,.04,.7,HOLZ,-.2,0,0,b);sph(.2,0xd8b878,-.2,.05,0,b,1,.2,1)})();
  /* Steine, Gras und Blumen am Rand */
  for(let i=0;i<34;i++){const a=i/34*6.283,x=Math.cos(a)*8.5,z=Math.sin(a)*8.5;if(z>3&&Math.abs(x)<3)continue;R.i('con',x,.3,z,.13,.6,.13,0x5aa040);if(i%2)R.i('sph',x*.94,.12,z*.94,.22,.13,.2,0x9a948a,i);if(i%3===0)R.i('blm',x*1.02,.4,z*1.02,.12,.09,.12,BLF[i%6])}
  [[-7.8,-4.6],[7.4,-4.6]].forEach(p=>busch(...R.P(p[0],p[1]),.85))}
/* ---------- Töpferei mit Grubenofen ---------- */
/* Tongefäß mit Bandkeramik-Muster (Bänder aus Linien und Bögen); roh = ungebrannt (hell) */
function dfBandtopf(par,x,y,z,s,col){const g=grp(x,y,z,par);sph(.42*s,col,0,.36*s,0,g,1,.85,1);cyl(.3*s,.16*s,col,0,.72*s,0,g);cyl(.24*s,.02,0x3a2418,0,.81*s,0,g);
  const d=dk(col,.55);for(let i=0;i<8;i++){const a=i/8*6.283,b=box(.04*s,.05*s,.2*s,d,Math.cos(a)*.42*s,.42*s+(i%2?.06:-.06)*s,Math.sin(a)*.42*s,g);b.rotation.y=-a+(i%2?.5:-.5)}
  [.28,.56].forEach(yy=>cyl(.39*s,.025,d,0,yy*s,0,g));return g}
function ortToepferei(){const R=rahmen('Töpferei mit Grubenofen'),g=R.g;
  R.sch(0,0,9.8,0xb8a07a,.08);
  /* Tongrube: nasser Ton, Aushub am Rand, eine Frau gräbt mit dem Grabstock */
  (function(){R.sch(-5,-4.6,1.7,0x7a6e62,.12);R.sch(-5.2,-4.4,.8,0x6a8aa0,.14);for(let i=0;i<11;i++){const a=i/11*6.283;sph(.5,i%2?0x8a7a66:0x9a8670,-5+Math.cos(a)*1.9,.1,-4.6+Math.sin(a)*1.9,g,1,.55,1)}R.k(-5,-4.6,1.9);
    const m=szR(R,-3,-3,-2.3,0,{});const st=inHand(m,HOLZD,1.4,.06);armSchwung(m,'ar',.9,.4,2,0);m.al.rotation.x=-.9;
    korbS(g,-2.4,0,-4.6,0x8a7a66,1);R.k(-2.4,-4.6,.45)})();
  /* zwei Töpferinnen formen Gefäße aus Tonwülsten auf einer Matte */
  (function(){box(4.4,.05,2.2,LEDER,-2.1,.11,.9,g);const brett=grp(-2.1,.14,.9,g);box(.9,.06,.9,HOLZ,0,0,0,brett);
    const t=grp(0,.03,0,brett);cyl(.3,.12,DF_TONROH,0,.06,0,t);for(let i=0;i<4;i++)cyl(.3+i*.02,.08,dk(DF_TONROH,i%2?.92:1),0,.16+i*.08,0,t);
    for(let i=0;i<4;i++){const w=cyl(.05,.7,DF_TONROH,-1.2+i*.12,.17,1.6+(i%2)*.1,g);w.rotation.z=Math.PI/2;w.rotation.y=.3*i}for(let i=0;i<3;i++)sph(.2,DF_TONROH,-3.6+i*.4,.22,1.7,g,1,.7,1);
    const m1=szR(R,-3.6,.9,Math.PI/2,1,{sitzt:1}),m2=szR(R,-.6,.9,-Math.PI/2,6,{sitzt:1});armSchwung(m1,'ar',1.25,.25,2.6,0);armSchwung(m1,'al',1.25,.25,2.6,2);armSchwung(m2,'ar',1.2,.2,3,1);m2.al.rotation.x=-1.2;
    dfBandtopf(g,-1.2,.13,.2,.7,DF_TONROH);gefaess(g,-3,.13,.1,.6,DF_TONROH)})();
  /* Pultdach aus Rinde über der Töpfermatte */
  (function(){[[-5,-.9,3],[.8,-.9,3],[-5,2.9,2.2],[.8,2.9,2.2]].forEach(p=>{cyl(.11,p[2],HOLZD,p[0],p[2]/2,p[1],g,true);R.k(p[0],p[1],.2)});const d=grp(-2.1,2.6,1,g);d.rotation.x=.21;box(6.6,.14,4.6,0x7a5a3e,0,0,0,d,true);for(let i=0;i<6;i++)box(.9,.05,4.6,i%2?0x6a4a32:0x8a6a48,-2.75+i*1.1,.09,0,d);
    for(let i=0;i<3;i++)gefaess(g,-4.6+i*.5,.1,-.5,.45,DF_TONROH)})();
  /* Verzieren: Bänder werden mit einem Knochenstift eingeritzt */
  (function(){const m=szR(R,2,-1.4,0,3,{sitzt:1});inHand(m,KNOCHEN,.25,.04);armSchwung(m,'ar',1.25,.15,4,0);m.al.rotation.x=-1.1;const t=dfBandtopf(g,2,.1,-.3,.85,DF_TONROH);bewegt(t,tt=>{t.rotation.y=tt*.4});R.k(2,-.3,.4)})();
  /* Trockenregal unter einem kleinen Reetdach: ungebrannte Gefäße */
  (function(){const h=grp(4.4,0,-6,g);h.rotation.y=-.35;[[-1.6,-.5],[1.6,-.5],[-1.6,.5],[1.6,.5]].forEach(p=>cyl(.08,2.3,HOLZD,p[0],1.15,p[1],h));[.6,1.35].forEach(y=>box(3.5,.08,1.1,HOLZ,0,y,0,h));giebel(h,3.6,1.4,2.3,REET,HOLZ,.7);
    for(let r=0;r<2;r++)for(let i=0;i<5;i++){const s=.38+((i+r)%3)*.08;if((i+r)%2)dfBandtopf(h,-1.3+i*.65,.64+r*.75,0,s,DF_TONROH);else gefaess(h,-1.3+i*.65,.64+r*.75,0,s,DF_TONROH)}R.kasten(4.4,-6,3.6,1.4,-.35)})();
  /* Grubenofen: Gefäße liegen in der Grube unter brennendem Holz, viel Rauch */
  (function(){const p=R.P(5.4,1.8);feuer(p[0],p[1],.85);[0,1.6,3.2,4.8].forEach((a,i)=>gefaess(g,5.4+Math.cos(a)*.55,.1,1.8+Math.sin(a)*.55,.5,0x3a2a22));for(let i=0;i<6;i++){const b=box(.9,.18,.3,0x3a2a1a,5.4+Math.cos(i)*.7,.35,1.8+Math.sin(i)*.7,g);b.rotation.y=i}
    rauch(g,5.8,1.6,1.4);rauch(g,5,2,2.2);const m=szR(R,7.3,3.4,-2.3,4,{});const s=inHand(m,HOLZD,1.8,.06);armSchwung(m,'ar',1.1,.2,1.3,0);
    holzstapel(...R.P(8,-1),R.ry+Math.PI/2,null)})();
  /* fertig gebrannte Gefäße zum Tauschen, ein Kind trägt eine Schale */
  (function(){box(2.6,.05,1.4,FELL[3],-5.4,.11,4.2,g);[[-6.3,3.9,.7],[-5.6,4.5,.55],[-4.8,3.9,.8],[-4.4,4.6,.5]].forEach((p,i)=>i%2?gefaess(g,p[0],.13,p[1],p[2],DF_TON):dfBandtopf(g,p[0],.13,p[1],p[2],DF_TON));R.kasten(-5.4,4.2,2.6,1.4);
    const B=pendel([[-7.2,6.4],[-3.6,6.6],[3,6.6]],.4),k=dfLaeufer(g,B,.8,1,szo(4,{s:1}));k.al.rotation.x=k.ar.rotation.x=-1.2;dfBandtopf(grp(-.2,-.75,.3,k.ar),0,0,0,.4,DF_TON)})();
  /* Ton wird mit Wasser und Sand geknetet */
  (function(){const t=grp(4.9,0,4.6,g);box(1.4,.35,.9,HOLZ,0,.18,0,t,true);box(1.2,.06,.7,0x8a7a66,0,.36,0,t);sph(.32,DF_TONROH,-.2,.42,0,t,1.3,.45,1);R.k(4.9,4.6,.8);gefaess(g,4.6,.08,3.4,.8,0x8a5a3a);R.k(4.6,3.4,.35);
    const m=szR(R,6.3,4.6,-Math.PI/2,9,{sitzt:1});armSchwung(m,'ar',1.2,.3,3.5,0);armSchwung(m,'al',1.2,.3,3.5,3.1)})();
  /* Sand zum Magern, Wasserkrug, Steine, Gras */
  sph(.8,0xd8c8a0,-7.2,0,1.2,g,1,.5,1);R.k(-7.2,1.2,.8);gefaess(g,-6.4,.08,-1.4,1,0x8a5a3a);R.k(-6.4,-1.4,.4);
  for(let i=0;i<36;i++){const a=i/36*6.283,x=Math.cos(a)*9.4,z=Math.sin(a)*9.4;if(z>4&&Math.abs(x)<3)continue;R.i('con',x,.3,z,.13,.6,.13,0x5aa040);if(i%3===0)R.i('blm',x*1.03,.4,z*1.03,.12,.09,.12,BLF[i%6]);if(i%2)R.i('sph',x*.95,.12,z*.95,.22,.13,.2,0x9a948a,i)}
  [[-8.6,-5.6],[8.8,-4.4],[8.4,5.4]].forEach(p=>busch(...R.P(p[0],p[1]),.85))}
/* ---------- Holzbrunnen ---------- */
function ortHolzbrunnen(){const R=rahmen('Holzbrunnen'),g=R.g;
  R.sch(0,0,6.8,0xa89c84,.08);R.sch(0,-1.4,3,0x8a8070,.12);
  /* Kastenbrunnen aus übereinanderliegenden Holzbohlen, die Ecken überkreuzt; unten Wasser */
  (function(){const b=grp(0,0,-1.4,g);for(let k=0;k<5;k++){const y=.14+k*.2,o=k%2?.12:0;box(2.9,.2,.24,k%2?HOLZ:HOLZD,0,y,1.2+o,b,true);box(2.9,.2,.24,k%2?HOLZ:HOLZD,0,y,-1.2-o,b,true);box(.24,.2,2.9,k%2?HOLZD:HOLZ,1.2+o,y,0,b,true);box(.24,.2,2.9,k%2?HOLZD:HOLZ,-1.2-o,y,0,b,true)}
    box(2.15,.6,2.15,0x2a3a40,0,.3,0,b);box(2.15,.02,2.15,DF_WASSER,0,.62,0,b);R.kasten(0,-1.4,3,3)})();
  /* Hebelbaum (Wippe) auf einer Gabelstütze: Eimer am Seil geht auf und ab */
  (function(){const px=-3.3,pz=-1.4,py=3.1,La=3.3,Lb=1.6,rope=2;const st=grp(px,0,pz,g);cyl(.18,py,HOLZD,0,py/2,0,st,true);[-1,1].forEach(s=>{const f=cyl(.08,.7,HOLZD,0,py+.25,s*.2,st);f.rotation.x=s*.4});R.k(px,pz,.4);
    const be=grp(px,py,pz,g);cyl(.09,La+Lb,HOLZ,(La-Lb)/2,0,0,be).rotation.z=Math.PI/2;sph(.38,STEIN,-Lb+.1,-.25,0,be,1.1,.9,1);cyl(.1,.5,0x6a5a3a,-Lb+.1,0,0,be);
    const ei=grp(0,0,pz,g);cyl(.025,rope,0x8a7a5a,0,rope/2+.45,0,ei);cyl(.24,.45,HOLZ,0,.22,0,ei);cyl(.25,.04,HOLZD,0,.35,0,ei);
    const m=szR(R,2.25,-.9,-Math.PI/2,1,{});
    bewegt(be,t=>{const th=-.05+Math.sin(t*.8)*.3;be.rotation.z=th;const tx=px+La*Math.cos(th),ty=py+La*Math.sin(th);ei.position.set(tx,ty-rope-.45,pz);m.ar.rotation.x=m.al.rotation.x=-1.9-th*1.5})})();
  /* Futtertrog aus einem ausgehöhlten Stamm, zwei Ziegen trinken */
  (function(){const q=grp(3.4,0,1.5,g);q.rotation.y=-.3;const s=cyl(.5,2.4,0x8a6038,0,.42,0,q,true);s.rotation.z=Math.PI/2;box(2.1,.04,.55,DF_WASSER,0,.86,0,q);R.kasten(3.4,1.5,2.5,1.1,-.3);
    dfTier(R,p=>ziegeM(p),2.9,.3,-Math.PI/2+.2,.6);dfTier(R,p=>ziegeM(p,0x3a3430),4.3,.6,-Math.PI/2-.3,.6)})();
  /* Wasserträgerinnen: eine geht mit dem Krug auf dem Kopf, eine füllt ihren Krug, ein Kind mit Zicklein */
  (function(){const P=[];for(let i=0;i<30;i++){const u=i/30*6.283;P.push([Math.cos(u)*6,-1.2+Math.sin(u)*5])}const B=bahn(P);const m=dfLaeufer(g,B,.9,0,szo(3,{}));gefaess(m.kopf,0,.5,0,.7,DF_TON);m.al.rotation.x=-2.6;
    const m2=szR(R,-1.6,1.2,Math.PI*.9,8,{sitzt:1});m2.al.rotation.x=m2.ar.rotation.x=-1;gefaess(g,-1.4,.1,.3,.8,0x8a5a3a);R.k(-1.4,.3,.35);
    const k=szR(R,-3.5,1.3,.8,4,{s:1});k.ar.rotation.x=-.9;const z=ziegeM(g,0xe8dcc8);z.position.set(-2.7,0,2.1);z.rotation.y=-2.4;z.scale.setScalar(.75);leben(z);R.k(-2.7,2.1,.4);
    gefaess(g,-1.2,.1,-3.9,1.1,DF_TON);gefaess(g,-.4,.1,-4.3,.9,0x8a5a3a);R.k(-.8,-4.1,.7)})();
  /* Bank aus einem halben Stamm, Holzeimer und Schöpfkelle */
  (function(){const b=grp(2.8,0,-3.8,g);b.rotation.y=.5;const st=cyl(.32,2.2,0x8a6038,0,.5,0,b,true);st.rotation.z=Math.PI/2;st.scale.z=.6;[-1,1].forEach(q=>box(.35,.4,.45,HOLZD,q*.8,.2,0,b));R.kasten(2.8,-3.8,2.3,.8,.5);
    [[.8,-4.4],[1.4,-4.95]].forEach(p=>{cyl(.24,.45,HOLZ,p[0],.22,p[1],g,true);cyl(.25,.04,HOLZD,p[0],.38,p[1],g);R.k(p[0],p[1],.3)});const k=grp(2.8,.74,-3.8,g);k.rotation.z=.2;cyl(.03,.8,HOLZ,0,0,0,k).rotation.z=Math.PI/2;sph(.12,HOLZ,.42,0,0,k,1,.6,1)})();
  /* nasse Steine, Pfütze, Gras */
  R.sch(1.8,.6,.7,0x6a9ac0,.14);
  for(let i=0;i<26;i++){const a=i/26*6.283,x=Math.cos(a)*6.7,z=Math.sin(a)*6.7;if(z>3&&Math.abs(x)<3)continue;R.i('con',x,.3,z,.13,.6,.13,0x5aa040);if(i%2)R.i('sph',x*.93,.12,z*.93,.24,.13,.22,0x8a8478,i);if(i%4===0)R.i('blm',x*1.03,.4,z*1.03,.12,.09,.12,BLF[i%6])}
  for(let i=0;i<12;i++){const a=i/12*6.283;R.i('sph',Math.cos(a)*2.3,.14,-1.4+Math.sin(a)*2.3,.26,.1,.22,0x7a746a,i)}}
function etappeDorf(){ortLanghausDorf();ortEmmerfeld();ortMahlstein();ortToepferei();ortHolzbrunnen()}
/* ---------- Teil dorfrand.js ---------- */
/* ==================== Bauerndorf (Jungsteinzeit), Dorfrand (Kürzel dr) ==================== */
/* Orte: Flachsfeld und Webhütte, Viehweide, Pfahlbau-Dorf am See, Rodungsplatz mit Steinbeilen, Vorratsspeicher auf Stelzen */
const DR_BLAU=0x6f8fe8,DR_HALM=0x6a9a48,DR_LEINEN=0xeee2c8,DR_FASER=0xd8c89a,DR_WAND=0xc8a676,DR_KORN=0xe8c860,DR_GELB=0xd8b040,DR_ROT=0xb8664a;
/* einfache Zufallszahl (immer gleich) */
function drZ(i){const v=Math.sin(i*127.1+311.7)*43758.5453;return v-Math.floor(v)}
/* Stelle frei: nicht auf dem Weg, nicht im Wasser (lokale Koordinaten) */
function drFrei(R,lx,lz,ab){const p=R.P(lx,lz);return wegAbstand(p[0],p[1])>(ab==null?1.2:ab)&&!imSee(p[0],p[1],.6)}
/* Hausrind der Jungsteinzeit: dunkelbraun, lange helle Hörner */
const drRind=automerge(function(par,f){f=f||0x5a3a26;return vier(par,{f:f,w:0x8a6a4a,d:0x2a2018,sc:0x3a2a20,lf:dk(f,.85),h:1.4,bl:1.1,bh:.55,bw:.44,lr:.11,bauch:1,na:.3,nl:.45,nr:.26,hr:.3,hl:1.6,ht:.4,gr:.9,oh:.6,tr:.08,tl:1.6,tw:3,
  x:(g,kh)=>{[-1,1].forEach(z=>{const h=grp(.05,.3,z*.24,kh);h.rotation.x=z*1.2;h.rotation.z=.4;cone(.07,.62,0xe8dcc0,0,.31,0,h);cone(.036,.16,0x3a3028,0,.66,0,h)})}})});
/* Schaf der Jungsteinzeit: klein, zottelige Wolle, dunkles Gesicht und dunkle Beine */
const drSchaf=automerge(function(par,f){f=f||0xd8c8a8;return vier(par,{f:f,w:f,d:0x2a2018,lf:0x4a3a2a,hf:0x5a4434,nf:f,sc:0x6a5444,ef:0x5a4434,h:.85,bl:.62,bh:.38,bw:.34,lr:.055,na:.45,nl:.28,nr:.15,hr:.17,hl:1.5,ht:.3,gr:.9,oh:.7,tr:.09,tl:1,tw:5,
  x:(g)=>{for(let i=0;i<6;i++)sph(.22,f,-.4+(i%3)*.4,1.1+(i>2?.04:0),i>2?-.17:.17,g,1,.8,1)}})});
/* Steinbeil mit Holzstiel in der rechten Hand */
function drBeil(m){const h=inHand(m,HOLZD,1,.09),k=grp(0,-.92,.08,h);box(.13,.17,.16,0x6a4a30,0,0,0,k);sph(.1,0x6a7a70,0,0,.2,k,.8,1.1,1.5);return h}
/* Figur hackt oder schlägt: beide Arme gehen auf und ab */
function drHacken(m,a0,amp,v,ph){m.al.userData.keep=1;bewegt(m.ar,t=>{const a=a0+Math.sin(t*v+ph)*amp;m.ar.rotation.x=-a;m.al.rotation.x=-a})}
/* Garnknäuel */
function drKnaeuel(par,x,y,z,col,s){s=s||1;sph(.16*s,col,x,y+.15*s,z,par);const r=new THREE.Mesh(new THREE.TorusGeometry(.13*s,.03*s,4,10),mat(dk(col,.85)));r.position.set(x,y+.15*s,z);r.rotation.x=1.2;par.add(r)}
/* Haus aus Pfosten, Flechtwerk mit Lehm und Reetdach (lokal in par, Tür nach +z) */
function drHaus(par,x,z,w,d,hh,rot,o){o=o||{};const h=grp(x,o.y||0,z,par);h.rotation.y=rot||0;const wf=o.wand||DR_WAND;
  if(o.offen){box(w,hh,.22,wf,0,hh/2,-d/2,h,true);[-1,1].forEach(s=>box(.22,hh,d,wf,s*w/2,hh/2,0,h,true));[-1,0,1].forEach(s=>cyl(.15,hh,HOLZD,s*(w/2-.1),hh/2,d/2,h,true));box(w+.2,.2,.2,HOLZD,0,hh-.1,d/2,h)}
  else{box(w,hh,d,wf,0,hh/2,0,h,true);box(1,Math.min(1.9,hh-.2),.08,0x3a2a1a,0,Math.min(1.9,hh-.2)/2,d/2+.02,h);[-1,1].forEach(s=>cyl(.12,hh,HOLZD,s*w/2,hh/2,d/2,h))}
  for(let i=0;i<3;i++)box(w+.02,.06,.04,dk(wf,.82),0,.5+i*(hh-.8)/2,-d/2-.12,h);
  giebel(h,w,d,hh,o.dach||REET,wf,o.a||.78);return h}

/* ---------- 1. Flachsfeld und Webhütte ---------- */
function ortFlachsfeld(){const R=rahmen('Flachsfeld und Webhütte'),g=R.g;
  R.sch(0,0,14.6,0x8ab85c,.06);R.sch(7.2,2.6,4.6,0xc8b088,.1);
  /* Flachsfeld: blau blühende Halme in Reihen, vorne schon gerauft (Stoppeln) */
  box(11.4,.05,10,0x7a6a48,-7.4,.1,-6.2,g);
  let n=0;for(let x=-13;x<=-1.8;x+=.55)for(let z=-11.2;z<=-1.3;z+=.46){n++;const jx=x+(drZ(n)-.5)*.25,jz=z+(drZ(n+.5)-.5)*.2;if(Math.hypot(jx,jz)>13.6)continue;
    if(jz>-3.4&&jx<-3){R.i('cyl',jx,.12,jz,.05,.24,.05,0xa8a060);continue}
    const h=1.3+drZ(n*3)*.4;R.i('con',jx,h/2,jz,.06,h,.06,DR_HALM);if(drZ(n*7)<.8)R.i('blm',jx,h,jz,.13,.08,.13,drZ(n*5)<.15?0xf2f2ff:DR_BLAU)}
  /* zwei Leute raufen den Flachs mit der Wurzel aus der Erde */
  [[-9.6,-2.7,0],[-6,-3,1]].forEach((p,i)=>{const m=szR(R,p[0],p[1],Math.PI,i?2:1,{st:i?'kurz':'zoepfe',lang:!i,s:1.3});m.al.userData.keep=1;bewegt(m.ar,t=>{const a=.5+Math.max(0,Math.sin(t*2+i*2))*.7;m.ar.rotation.x=-a;m.al.rotation.x=-a+.2});
    const b=grp(0,-.85,.1,m.ar);cyl(.12,.9,DR_HALM,0,-.2,0,b)});
  /* gerauftes Flachsbündel am Feldrand */
  [[-11.6,-1.6],[-8,-1.4],[-4.4,-1.6]].forEach((p,i)=>{R.i('cyl',p[0],.18,p[1],.22,.36,.22,0xb8b070);R.i('box',p[0],.2,p[1],1.5,.18,.32,0xa8a060,i)});
  /* Tauröste: Bündel liegen zum Rösten auf der Wiese, Hocken zum Trocknen */
  for(let k=0;k<4;k++)for(let i=0;i<5;i++){const x=-12.6+i*1.5,z=1.4+k*1.2;if(Math.hypot(x,z)>13.4)continue;R.i('box',x,.12,z,1.3,.1,.28,[0xb8b080,0xa8a078,0x9a9070][(i+k)%3],.1*(i%2))}
  [[-11.6,7],[-9.2,8.4],[-6.8,9.4],[-12.6,5.2]].forEach((p,i)=>{if(Math.hypot(p[0],p[1])>13.6)return;R.i('con',p[0],.85,p[1],.55,1.7,.55,0xc8b070,i);R.i('cyl',p[0],1.15,p[1],.3,.14,.3,0x9a8048);R.k(p[0],p[1],.55)});
  /* Breche: das Holz bricht die Stängel, die Fasern bleiben */
  (function(){const b=grp(3.8,0,1.6,g);[[-1,-.2],[1,-.2],[-1,.2],[1,.2]].forEach(q=>cyl(.07,.9,HOLZD,q[0],.45,q[1],b));box(2.4,.14,.38,HOLZ,0,.92,0,b,true);box(2.2,.06,.3,DR_FASER,0,1.02,0,b);
    const p=grp(-1.15,1.12,0,b);box(2.3,.12,.12,0x7a5230,1.15,0,0,p);bewegt(p,t=>{p.rotation.z=.18+Math.max(0,Math.sin(t*3.2))*.35});R.kasten(3.8,1.6,2.6,.7);
    const m=szR(R,4.6,.3,0,3,{st:'kurz',bart:1,bartf:0x6a5a4a});m.al.rotation.x=-.9;m.ar.userData.keep=1;bewegt(m.al,t=>{m.al.rotation.x=-.8-Math.max(0,Math.sin(t*3.2))*.4})})();
  /* Hechel: Nagelbrett kämmt die Fasern */
  (function(){box(1,.8,.6,HOLZD,7.6,.4,3.2,g,true);box(1,.08,.5,HOLZ,7.6,.84,3.2,g);for(let i=0;i<12;i++)R.i('con',7.25+(i%4)*.24,1,3.05+Math.floor(i/4)*.15,.03,.28,.03,0x3a3430);R.k(7.6,3.2,.65);
    const m=szR(R,7.6,2,0,6,{st:'pferd',lang:1});m.ar.rotation.x=-1;bewegt(m.al,t=>{m.al.rotation.x=-.9-Math.sin(t*2.4)*.45});const f=grp(0,-.85,.15,m.al);box(.12,.6,.12,DR_FASER,0,-.1,0,f)})();
  /* Spinnerin auf einem Klotz: die Spindel mit dem Wirtel dreht sich */
  (function(){cyl(.42,.6,0x7a5a3a,10.2,.3,5.4,g,true);cyl(.4,.03,0xcfa86a,10.2,.61,5.4,g);R.k(10.2,5.4,.6);
    const m=szFig(10.2,5.4,-.5,szo(7,{sitzt:1,y:.6,st:'zoepfe',lang:1,j:0x9a7a5a}),g);m.ar.rotation.x=-1.9;m.al.rotation.x=-.7;
    const s=grp(9.85,.72,6.25,g);cyl(.025,.75,0xd8c8a0,0,.3,0,s);cyl(.14,.07,LEHM,0,.08,0,s);sph(.09,DR_LEINEN,0,.42,0,s,1,1.4,1);bewegt(s,t=>{s.rotation.y=t*5});box(.012,1.3,.012,DR_LEINEN,9.88,1.7,6.15,g);
    cyl(.035,1.7,HOLZD,10.9,.85,6.3,g);sph(.22,DR_FASER,10.9,1.6,6.3,g,1,1.6,1);R.k(10.9,6.3,.2)})();
  /* Kind wickelt Garn zu Knäueln; Korb voller Knäuel in Naturfarben und gefärbt */
  (function(){szR(R,8.4,7,.9,9,{s:1,sitzt:1,st:'pferd'});korbS(g,9.4,0,7.8,null,1.2);[DR_LEINEN,DR_GELB,DR_ROT,0x8a7a5a,DR_LEINEN].forEach((c,i)=>drKnaeuel(g,9.15+(i%3)*.25,.32,7.65+Math.floor(i/3)*.3,c,1));R.k(9.4,7.8,.5);
    [DR_LEINEN,DR_GELB,0x6a7aa8].forEach((c,i)=>drKnaeuel(g,7.6+i*.4,0,8.3,c,1.2));gefaess(g,6.4,0,7.6,1.1,0x9a6a42);R.k(6.4,7.6,.45)})();
  /* Webhütte, vorne offen, mit stehendem Gewichtswebstuhl */
  (function(){const H=[6,-7.2];const h=drHaus(g,H[0],H[1],8,5,2.5,0,{offen:1});box(7.6,.05,4.6,0xc8b088,0,.14,0,h);
    R.kasten(H[0],H[1]-2.5,8.2,.5);R.kasten(H[0]-4,H[1],.5,5.2);R.kasten(H[0]+4,H[1],.5,5.2);[-1,0,1].forEach(s=>R.k(H[0]+s*3.9,H[1]+2.5,.25));
    const w=grp(0,0,-1.55,h);[-1.7,1.7].forEach(x=>{const p=cyl(.1,2.9,HOLZD,x,1.45,0,w,true);p.rotation.x=-.12});const tb=cyl(.11,3.8,0x8a5a32,0,2.75,-.17,w);tb.rotation.z=Math.PI/2;
    box(3.1,1,.05,DR_LEINEN,0,2.2,-.12,w);for(let i=0;i<4;i++)box(3.1,.05,.06,i%2?DR_ROT:0x6a7aa8,0,1.85+i*.22,-.09,w);
    for(let i=0;i<16;i++){const x=-1.42+i*.19;box(.025,1.05,.025,0xf2ead8,x,1.17,(i%2?.08:-.08),w);if(i%2===0)sph(.13,0xb07a4a,x+.09,.55,0,w,1,.8,.55)}
    const ts=cyl(.05,3.4,0x8a6038,0,1.35,.05,w);ts.rotation.z=Math.PI/2;
    /* Weberin schlägt den Faden mit dem Webschwert an, ein Kind reicht Garn */
    const m=szFig(.9,-.25,Math.PI-.5,szo(2,{st:'zoepfe',lang:1,j:0x8a6a48}),h);armSchwung(m,'ar',1.5,.35,2.2,0);const sw=inHand(m,0xb08850,.7,.06);
    const k=szFig(-1.6,.4,Math.PI-.9,szo(4,{s:1,st:'kurz'}),h);k.ar.rotation.x=-1.2;drKnaeuel(grp(0,-.85,.2,k.ar),0,-.1,0,DR_GELB,1.1);
    R.k(H[0]+.9,H[1]-.25,.6);R.k(H[0]-1.6,H[1]+.4,.5);R.kasten(H[0],H[1]-1.6,3.8,.7);
    /* Bank mit Knäueln und Webgewichten, Körbe */
    box(1.6,.5,.7,HOLZ,-3.2,.25,-1.2,h,true);[DR_LEINEN,DR_ROT,DR_GELB,0x8a7a5a].forEach((c,i)=>drKnaeuel(h,-3.7+i*.33,.5,-1.2,c,.9));
    for(let i=0;i<6;i++)sph(.14,0xb07a4a,2.6+(i%3)*.32,.12,-1.6+Math.floor(i/3)*.3,h,1,.55,1);korbS(h,3.2,0,.6,DR_FASER,1.1);
    R.kasten(H[0]-3.2,H[1]-1.2,1.7,.8);R.k(H[0]+3.2,H[1]+.6,.5)})();
  /* Riffelbank: ein Kamm streift die Samenkapseln ab (aus den Samen wird Leinöl) */
  (function(){box(2,.5,.5,HOLZ,-5.4,.25,9.6,g,true);const k=grp(-5.4,.5,9.6,g);for(let i=0;i<9;i++)cone(.03,.35,0x6a4a30,-.4+i*.1,.17,0,k);R.kasten(-5.4,9.6,2.1,.6);
    for(let i=0;i<10;i++)R.i('sph',-6.2+drZ(i+700)*1.8,.1,10.2+drZ(i+710)*.5,.07,.07,.07,0xa8884a);gefaess(g,-3.8,0,10.4,.8,0x9a6a42);R.k(-3.8,10.4,.4);
    const m=szR(R,-5.4,8.4,0,8,{st:'kurz',j:0xa8845a});m.al.rotation.x=-.9;bewegt(m.ar,t=>{m.ar.rotation.x=-.9-Math.sin(t*2.2)*.5});const f=grp(0,-.85,.15,m.ar);box(.14,.7,.14,DR_HALM,0,-.2,0,f);sph(.12,0x8a8050,0,-.6,0,f)})();
  /* Färbeplatz: Garn wird im Topf mit Pflanzen gelb gefärbt und trocknet am Stock */
  (function(){feuerstelle(...R.P(5.6,10.6),.6,false);gefaess(g,5.6,.1,10.6,1,0x5a4a3a);cyl(.22,.04,DR_GELB,5.6,.82,10.6,g);rauch(g,5.6,.9,10.6);
    const s=grp(7.6,0,11,g);[-.9,.9].forEach(x=>cyl(.05,1.6,HOLZD,x,.8,0,s,true));const q=cyl(.04,2,0x8a6038,0,1.55,0,s);q.rotation.z=Math.PI/2;[DR_GELB,DR_GELB,DR_ROT,DR_LEINEN].forEach((c,i)=>box(.16,.8,.06,c,-.6+i*.4,1.15,0,s));R.kasten(7.6,11,2,.4);
    const m=szR(R,4.4,9.6,.9,2,{st:'zoepfe',lang:1,j:0x8a6a48});inHand(m,0x7a5232,1.1,.06);armSchwung(m,'ar',1,.25,1.6,0);for(let i=0;i<5;i++)R.i('sph',3.4+i*.25,.12,11.4,.12,.08,.12,[0xd8c040,0x8aa040][i%2])})();
  /* Leine mit Stoffbahnen, die im Wind wehen */
  (function(){const c=grp(12,0,.6,g);[-2.2,2.2].forEach(z=>{cyl(.08,2.6,HOLZD,0,1.3,z,c,true);R.k(12,.6+z,.25)});const l=cyl(.02,4.4,0xd8c8a0,0,2.5,0,c);l.rotation.x=Math.PI/2;
    [[-1.3,DR_LEINEN],[0,DR_GELB],[1.3,0xc89070]].forEach((q,i)=>{const p=grp(0,2.5,q[0],c);box(.04,1.4,1.1,q[1],0,-.7,0,p);box(.05,.08,1.1,dk(q[1],.8),0,-1.3,0,p);bewegt(p,t=>{p.rotation.z=Math.sin(t*1.6+i*1.3)*.22})})})();
  /* Kind bringt Flachsbündel vom Feld zur Breche */
  (function(){const P=[R.P(-3.6,-.4),R.P(-.6,.6),R.P(2,.4)];wandelt(pendel(P,.55),1.1,1,szo(9,{s:1,st:'zoepfe',lang:1,korb:1}),1)})();
  /* Falter und Bienen über den Blüten */
  falter(...R.P(-8,-6.5),3,1.9,0,0xffffff);falter(...R.P(-5,-8.5),2.4,2.1,2,0xf2c040);biene(...R.P(-9.5,-5),2.2,1.7,1);
  [[-13.4,-3],[13.6,-2.6],[1.4,-12.8],[-3,12.6],[3.6,12.4]].forEach((p,i)=>{if(!drFrei(R,p[0],p[1],1.5))return;const q=R.P(p[0],p[1]);busch(q[0],q[1],.8+(i%2)*.2)});
  for(let i=0;i<26;i++){const a=i/26*6.283,r=13.9+drZ(i)*.6,x=Math.cos(a)*r,z=Math.sin(a)*r;if(!drFrei(R,x,z,1.2))continue;const q=R.P(x,z);if(i%3)blumeI(q[0],q[1],i%6);else gras(q[0],q[1],.9)}}

/* ---------- 2. Viehweide ---------- */
function ortViehweide(){const R=rahmen('Viehweide'),g=R.g;
  R.sch(0,0,17.6,0x7fb050,.06);R.sch(0,8,5,0xb8a070,.1);
  /* Flechtzaun um die Weide, vorne ein Tor */
  const F=[[1.8,5],[6,5],[12.5,4],[15.5,0],[15,-6],[11,-12],[5,-15.5],[-2,-16],[-9,-14.5],[-14,-10],[-15.5,-4],[-13,2],[-8,4.6],[-1.8,5]];
  for(let i=0;i<F.length-1;i++){const a=R.P(F[i][0],F[i][1]),b=R.P(F[i+1][0],F[i+1][1]);flechtzaun(a[0],a[1],b[0],b[1],1.15)}
  [-1.8,1.8].forEach(x=>{cyl(.13,1.9,HOLZD,x,.95,5,g,true);R.k(x,5,.3)});
  /* Unterstand mit Rindendach */
  (function(){const h=grp(-1,0,-12.6,g);[[-3.4,-1.5],[3.4,-1.5],[-3.4,1.5],[3.4,1.5],[0,-1.5],[0,1.5]].forEach(p=>{cyl(.14,p[1]<0?2.4:2.9,HOLZD,p[0],p[1]<0?1.2:1.45,p[1],h,true);R.k(-1+p[0],-12.6+p[1],.25)});
    const d=box(7.6,.16,3.8,0x6a5038,0,2.68,0,h,true);d.rotation.x=-.17;for(let i=0;i<6;i++){const s=box(1.2,.06,3.9,i%2?0x7a5a40:0x5a4430,-3.1+i*1.25,2.79,0,h);s.rotation.x=-.17}
    box(7,.9,.15,0x8a6a3a,0,.45,-1.5,h);for(let i=0;i<6;i++)R.i('sph',-3.2+i*1.1,.25,-13.6,.5,.25,.45,0xd8b850);
    const r=drRind(h,0x4a3020);r.position.set(1.6,0,0);r.rotation.y=Math.PI;leben(r);R.k(.6,-12.6,1.1)})();
  /* Rinder auf der Weide */
  [[-9,-6,.5,0x5a3a26],[-5.5,-9.5,-2.6,0x7a5232],[6,-9.5,2.9,0x3a2a1e]].forEach(p=>{const r=drRind(g,p[3]);r.position.set(p[0],0,p[1]);r.rotation.y=p[2];leben(r);R.k(p[0]+Math.cos(p[2])*.6,p[1]-Math.sin(p[2])*.6,.8);R.k(p[0]-Math.cos(p[2])*.6,p[1]+Math.sin(p[2])*.6,.8)});
  /* Melkerin am Tor melkt eine Kuh in ein Tongefäß */
  (function(){const r=drRind(g,0x8a5a36);r.position.set(-6,0,.4);leben(r);R.kasten(-6,.4,2.8,1.1);
    cyl(.3,.12,HOLZ,-5.9,.45,1.75,g);[0,2.1,4.2].forEach(a=>cyl(.04,.45,HOLZD,-5.9+Math.cos(a)*.2,.22,1.75+Math.sin(a)*.2,g));
    const m=szFig(-5.9,1.75,Math.PI,szo(1,{sitzt:1,y:.5,st:'zoepfe',lang:1,j:0xa8845a}),g);R.k(-5.9,1.75,.5);m.al.userData.keep=1;bewegt(m.ar,t=>{m.ar.rotation.x=-1-Math.sin(t*5)*.15;m.al.rotation.x=-1-Math.sin(t*5+3.1)*.15});
    gefaess(g,-5.7,0,1.05,.8,0x9a6a42);cyl(.17,.02,0xf6f4ee,-5.7,.62,1.05,g)})();
  /* Ziegen auf dem Felsenhaufen */
  (function(){const a=R.P(11,-7.6);fels(a[0],a[1],1.5);const b=R.P(12.6,-5.6);fels(b[0],b[1],1);
    const z1=ziegeM(g,0x8a6a48);z1.position.set(11,1.3,-7.6);z1.rotation.y=2.4;leben(z1);
    [[9,-4,1.2,0xf2eee4],[13,-2.4,-2.2,0x3a3430]].forEach(p=>{const z=ziegeM(g,p[3]);z.position.set(p[0],0,p[1]);z.rotation.y=p[2];leben(z);R.k(p[0],p[1],.6)})})();
  /* Schafe */
  [[-11.6,-2,.3,0xd8c8a8],[-12,-6,1.2,0x8a6a4a],[-9.6,-.8,-.5,0xe2d6bc],[-10.6,-9.6,2,0xc8b898]].forEach(p=>{const s=drSchaf(g,p[3]);s.position.set(p[0],0,p[1]);s.rotation.y=p[2];leben(s);R.k(p[0],p[1],.6)});
  /* Tränke aus einem ausgehöhlten Stamm */
  (function(){const t=grp(8.4,0,.6,g);const s=cyl(.5,3.2,0x7a5232,0,.5,0,t,true);s.rotation.z=Math.PI/2;s.scale.x=.9;box(2.9,.06,.6,WASSER,0,.86,0,t);[-1.6,1.6].forEach(x=>{const e=cyl(.46,.05,0xcfa86a,x,.5,0,t);e.rotation.z=Math.PI/2});R.kasten(8.4,.6,3.3,1.1);
    gefaess(g,10.4,0,1.5,.9,0x9a6a42);R.k(10.4,1.5,.4)})();
  /* Dung auf der Weide */
  for(let i=0;i<14;i++){const x=-12+drZ(i+40)*24,z=-13+drZ(i+70)*15;if(Math.hypot(x,z)>14)continue;R.i('sph',x,.08,z,.32,.1,.28,0x5a4a2a);R.i('sph',x+.1,.16,z,.18,.08,.16,0x4a3a22)}
  /* Hirtenkind, Hund und zwei Schafe gehen eine Runde über die Weide */
  (function(){const P=[];for(let i=0;i<28;i++){const a=i/28*6.283;P.push(R.P(2+Math.cos(a)*5.2,-4.6+Math.sin(a)*3.3))}const B=bahn(P);
    const w=wandelt(B,1.2,0,szo(4,{s:1,st:'kurz',j:0x8a6a48}),1);streif(hundM,B,1.2,1.6,1);streif(drSchaf,B,1.2,4,1);streif(drSchaf,B,1.2,5.5,1.05)})();
  /* vorne links: Laubheu zum Trocknen (Futter für den Winter), eine Frau bringt Zweige */
  (function(){const h=grp(-9,0,8.6,g);[-1.6,1.6].forEach(x=>cyl(.1,2.3,HOLZD,x,1.15,0,h,true));const q=cyl(.07,3.6,0x8a5a32,0,2.2,0,h);q.rotation.z=Math.PI/2;
    for(let i=0;i<5;i++){const x=-1.3+i*.65;cyl(.05,.9,0x7a5a3a,x,1.75,0,h);sph(.36,[0x5a8a3a,0x6a9a44,0x7a9a3a][i%3],x,1.45,0,h,.9,1.3,.8)}R.kasten(-9,8.6,3.6,.6);
    const m=szR(R,-6.6,10,-1.1,5,{st:'pferd',lang:1});m.ar.rotation.x=-.9;m.al.rotation.x=-.9;const b=grp(0,-.85,.4,m.ar);sph(.4,0x5a9a40,0,0,.2,b,1.2,.8,1.4);
    for(let i=0;i<4;i++)R.i('sph',-12+i*.7,.3,11.2-i*.2,.45,.3,.4,[0x6a8a3a,0x7a9a44][i%2])})();
  /* Kind trägt Milch, alter Hirte lehnt am Zaun, Mann flickt den Zaun */
  (function(){const k=szR(R,-3.2,7.6,.4,9,{s:1,st:'zoepfe',lang:1});k.ar.rotation.x=-.5;gefaess(grp(0,-.85,.25,k.ar),0,-.35,0,.55,0x9a6a42);
    const a=szR(R,4.2,6.4,Math.PI+.3,3,{st:'kurz',bart:1,hr:0xd8d4cc,bartf:0xe8e4dc});a.ar.rotation.x=-.4;inHand(a,0x8a6038,1.8,.07);
    const z=szR(R,9.6,6,Math.PI+.15,0,{st:'kurz'});drHacken(z,.9,.35,2.6,0);for(let i=0;i<5;i++)R.i('box',11+i*.15,.05,7+i*.12,1.6,.06,.06,0x8a6a3a,1.5)})();
  /* Misthaufen (Dünger für die Felder) mit Holzgabel, Haselsträucher */
  (function(){sph(1.4,0x5a4428,13.4,0,10.2,g,1.2,.6,1).castShadow=true;sph(.8,0x6a5030,13.1,.5,10,g,1,.6,1);const f=grp(12.2,0,10.8,g);f.rotation.z=.5;cyl(.05,2,0x8a6038,0,1,0,f);[-.12,0,.12].forEach(x=>cyl(.025,.5,0x8a6038,x,2.2,0,f));R.k(13.4,10.2,1.6)})();
  [[-16,3],[16.2,9],[-13.6,12.2]].forEach(p=>{if(!drFrei(R,p[0],p[1],1.8))return;const q=R.P(p[0],p[1]);hasel(q[0],q[1],1)});
  [[-15,7],[15,7.4],[-16.8,-1],[16.8,-6]].forEach((p,i)=>{if(!drFrei(R,p[0],p[1],1.5))return;const q=R.P(p[0],p[1]);busch(q[0],q[1],.9+(i%2)*.2)});
  for(let i=0;i<30;i++){const x=-13+drZ(i+3)*26,z=-14+drZ(i+9)*17;if(Math.hypot(x,z)>14)continue;R.i('blm',x,.2,z,.12,.1,.12,BLF[i%6])}}

/* ---------- 3. Pfahlbau-Dorf am See ---------- */
/* Haus auf Pfählen im Wasser mit Plattform, Leiter zum Ufer und Menschen auf der Plattform */
function drPfahlhaus(R,lx,lz,i){const g=R.g,p=grp(lx,0,lz,g),Y=2.1;
  for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)cyl(.16,Y+.15,a===0&&b===0?HOLZD:0x5a3a22,a*2.9,(Y+.15)/2,b*2.5,p,true);[[-3.2,2.8],[3.2,2.8],[-3.2,-2.8],[3.2,-2.8],[-1.4,2.9],[1.4,2.9]].forEach(q=>cyl(.12,Y,HOLZD,q[0],Y/2,q[1],p));
  [-1.5,1.5].forEach(x=>{const k=box(.08,.08,5.6,0x6a4220,x,Y*.45,0,p);k.rotation.x=.5});
  box(6.8,.22,5.8,HOLZ,0,Y,0,p,true);for(let k=0;k<7;k++)box(6.8,.03,.05,HOLZD,0,Y+.12,-2.6+k*.87,p);
  [[-3.35,0,.08,5.8],[3.35,0,.08,5.8],[0,-2.85,6.8,.08]].forEach(q=>{box(q[2],.08,q[3],0x7a5230,q[0],Y+.9,q[1],p);for(let k=-2;k<=2;k++)cyl(.05,.85,0x7a5230,q[2]>1?k*1.5:q[0],Y+.5,q[2]>1?q[1]:k*1.3,p)});
  const h=drHaus(p,0,-.6,5,3.8,2.4,0,{y:Y+.1,a:.85});rauch(h,.8,4.6,0);
  /* Ufer-Brett und Leiter */
  const L=grp(i?-2:2,0,2.9,p);[-.35,.35].forEach(x=>{const s=box(.08,2.5,.08,0x7a5230,x,1.15,.4,L);s.rotation.x=.3});for(let k=0;k<5;k++)box(.75,.06,.06,0x8a5a32,0,.3+k*.45,.66-k*.135,L);
  box(1.2,.1,2.2,HOLZ,i?-2:2,.26,4.1,p);[-.55,.55].forEach(d=>cyl(.1,.6,HOLZD,(i?-2:2)+d,.15,5,p));
  /* Dinge auf der Plattform */
  gefaess(p,i?2.5:-2.5,Y+.1,1.8,.9,0x9a6a42);korbS(p,i?2.6:-2.6,Y+.1,.7,0x9aa8b0,1);
  const n=grp(i?-3.4:3.4,Y+.85,0,p);for(let k=0;k<6;k++)box(.02,.9,.02,0x5a5040,0,-.45,-1.2+k*.48,n);for(let k=0;k<4;k++)box(.02,.02,2.4,0x5a5040,0,-.15-k*.22,0,n);
  return p}
function ortPfahlbau(){const R=rahmen('Pfahlbau-Dorf am See'),g=R.g;
  R.sch(0,3,10.5,0xc2b088,.07);
  const L=drPfahlhaus(R,-8.2,-9,0),Rr=drPfahlhaus(R,8.2,-9,1);
  /* Menschen auf den Plattformen */
  (function(){const y=2.22;const a=szFig(-8.2,-6.6,0,szo(1,{y:y,st:'zoepfe',lang:1}),g);a.ar.rotation.x=-.4;
    const k=szFig(-10.3,-7,.2,szo(4,{y:y,s:1,sitzt:1,st:'kurz'}),g);
    const b=szFig(7.2,-7.2,.5,szo(0,{y:y,st:'kurz'}),g);b.ar.rotation.x=-.9;b.al.rotation.x=-.9;korbS(grp(0,-.85,.3,b.ar),0,-.3,0,0x9aa8b0,.9);
    const c=szFig(9.8,-7.4,-.6,szo(7,{y:y,sitzt:1,st:'pferd',lang:1}),g);drHacken(c,.9,.25,3,1);korbS(g,9.6,y,-6.5,null,.8)})();
  /* Steg vom Ufer hinaus, begehbar */
  (function(){const A=R.P(0,-2.4),B=R.P(0,-10.6);steg(A[0],A[1],B[0],B[1],2.4,0x9a6a3a);
    for(let z=-4;z>=-10.4;z-=1.6)[-1.3,1.3].forEach(x=>cyl(.12,.9,HOLZD,x,.3,z,g));
    for(let i=sperrLinien.length-1;i>=0;i--){const q=sperrLinien[i],ml=R.x-(q.x1+q.x2)/2,mz=R.z-(q.z1+q.z2)/2;if(Math.abs(q.r-.25)>.01||Math.abs(ml)>1.6||mz<-8||mz>-3)continue;sperrLinien.splice(i,1);
      [[q.x1,q.z1],[q.x2,q.z2]].forEach(e=>{const lx=R.x-e[0],lz=R.z-e[1];if(Math.abs(lx)<1.35)return;const s=R.P(lx>0?1.3:-1.3,lz);sperrLinie(e[0],e[1],s[0],s[1],.2)})}
    for(let z=-3;z>=-10.6;z-=1){const p=R.P(0,z);BRUECKEN.push([p[0],p[1],-4])}
    /* Fischerin am Stegende wirft das Netz aus, Fischer zieht eine Reuse */
    const m=szR(R,-.4,-9.6,Math.PI,2,{st:'pferd',lang:1});drHacken(m,1.2,.6,1.6,0);const nz=grp(0,-.85,.2,m.ar);for(let k=0;k<4;k++)box(.02,.7,.02,0x5a5040,-.2+k*.13,-.35,0,nz);
    const f=szR(R,3,-3.9,Math.PI+.5,0,{st:'kurz',bart:1,bartf:0x3a2a1a});f.al.userData.keep=1;bewegt(f.ar,t=>{const q=.8+Math.sin(t*1.2)*.25;f.ar.rotation.x=-q;f.al.rotation.x=-q});
    const re=grp(3.8,.3,-5.3,g);re.rotation.y=.9;cone(.42,1.6,0xc9a46a,0,0,0,re).rotation.z=Math.PI/2;[-.5,0,.5].forEach(x=>{const r=new THREE.Mesh(new THREE.TorusGeometry(.33-x*.25,.03,4,10),mat(0xa8843a));r.position.x=x;r.rotation.y=Math.PI/2;re.add(r)})})();
  /* Einbaum am Steg festgemacht, schaukelt leicht */
  (function(){const b=grp(2.5,0,-8.6,g);b.rotation.y=Math.PI/2;const s=cyl(.42,4.2,0x7a5230,0,.32,0,b,true);s.rotation.z=Math.PI/2;s.scale.z=.8;box(3.4,.05,.5,0x4a3220,0,.62,0,b);cone(.42,.6,0x7a5230,2.35,.32,0,b).rotation.z=-Math.PI/2;
    sph(.35,0x6a6050,-.8,.68,0,b,1.4,.4,.8);const p=cyl(.04,2,0x8a6038,.6,.7,.12,b);p.rotation.z=1.4;const t=box(.02,.02,1.3,0xd8c8a0,0,.5,0,g);t.position.set(1.5,.5,-8.2);t.rotation.y=.5;
    bewegt(b,t=>{b.position.y=Math.sin(t*1.4)*.05;b.rotation.z=Math.sin(t*1.1)*.03})})();
  /* Ufer: Netz am Gestell, zwei flicken es; Fische trocknen; Feuer mit Topf */
  (function(){const n=grp(-5,0,-.6,g);[-1.8,1.8].forEach(x=>cyl(.08,2.4,HOLZD,x,1.2,0,n,true));const q=cyl(.06,4,0x7a5a3a,0,2.35,0,n);q.rotation.z=Math.PI/2;
    for(let k=0;k<12;k++)box(.02,1.8,.02,0x4a4438,-1.6+k*.29,1.4,0,n);for(let k=0;k<7;k++)box(3.3,.02,.02,0x4a4438,0,.55+k*.27,0,n);for(let k=0;k<5;k++)sph(.07,0xd8c8a0,-1.5+k*.75,.5,0,n);R.kasten(-5,-.6,4,.5);
    [[-6.2,.8,Math.PI],[-3.8,.8,Math.PI]].forEach((p,i)=>{const m=szR(R,p[0],p[1],p[2]+(i?.3:-.3),i?6:3,{sitzt:1,st:i?'pferd':'kurz',lang:i===1});bewegt(m.ar,t=>{m.ar.rotation.x=-1.3-Math.sin(t*4+i*2)*.3});m.al.rotation.x=-1.2});
    trockengestell(g,6,1.2,0,'fisch');R.kasten(6,1.2,3.6,.4);
    feuer(...R.P(-8.8,3.4),.75);gefaess(g,-8.8,.3,3.4,.7,0x5a4a3a);const k=szR(R,-10.2,4.6,2.2,5,{st:'zoepfe',lang:1});armSchwung(k,'ar',1,.3,2,0);inHand(k,0x8a6038,1.1,.06);
    /* Reusen aus Weidenruten; ein Mann flicht eine neue */
    [[3.6,6.4,.4],[4.6,7.6,1.6],[7.8,7.4,2.6]].forEach(p=>{const r=grp(p[0],.34,p[1],g);r.rotation.y=p[2];cone(.34,1.3,0xc9a46a,0,0,0,r).rotation.z=Math.PI/2;[-.3,.2].forEach(x=>{const q=new THREE.Mesh(new THREE.TorusGeometry(.3-x*.4,.025,4,10),mat(0xa8843a));q.position.x=x;q.rotation.y=Math.PI/2;r.add(q)});R.k(p[0],p[1],.6)});
    (function(){const m=szR(R,6.2,6,-.6,8,{sitzt:1,st:'kurz',bart:1,hr:0xd8d4cc,bartf:0xe8e4dc});drHacken(m,1,.25,3.4,0);const r=grp(5.6,.35,6.9,g);cone(.3,1,0xd8b47a,0,0,0,r).rotation.z=Math.PI/2;for(let i=0;i<6;i++)R.i('box',4.6+i*.2,.04,5.4,1.5,.05,.05,0xb08850,1.4+i*.05)})();
    /* Räucherhütte: Fische hängen im Rauch */
    (function(){const h=grp(10.4,0,1.6,g);[[-1.2,-1],[1.2,-1],[-1.2,1],[1.2,1]].forEach(q=>{cyl(.1,2.2,HOLZD,q[0],1.1,q[1],h,true);R.k(10.4+q[0],1.6+q[1],.2)});
      giebel(h,2.8,2.4,2.2,REET,0x8a6a48,.8);const q=cyl(.05,2.6,0x7a5a3a,0,1.8,0,h);q.rotation.z=Math.PI/2;for(let i=0;i<6;i++)sph(.12,0xb8884a,-1+i*.4,1.45,0,h,.6,2.2,.5);
      feuerstelle(...R.P(10.4,1.6),.5,false);rauch(h,0,.4,0);rauch(h,-.4,1.8,.3)})();
    korbS(g,4.2,0,3.2,0x9aa8b0,1.1);R.k(4.2,3.2,.5);[[-2.6,4.6],[-2,5.4]].forEach(p=>{gefaess(g,p[0],0,p[1],1,0x9a6a42);R.k(p[0],p[1],.4)});
    holzstapel(...R.P(-11.4,.4),R.ry+.3);
    /* zwei Kinder spielen am Ufer und laufen am Wasser entlang */
    wandelt(pendel([R.P(-2.6,-1.7),R.P(3,-1.7),R.P(8.6,-1.9)],.55),1.2,0,szo(9,{s:1,st:'pferd',lang:1}),1);wandelt(pendel([R.P(-2.2,-1.6),R.P(3.4,-1.6),R.P(8.2,-1.8)],.55),1.2,3,szo(4,{s:1}),1)})();
  /* Schilf und Steine am Ufer, Büsche hinten */
  for(let i=0;i<30;i++){const x=-13+drZ(i+200)*26,z=-5.4-drZ(i+230)*1.6;if(Math.abs(x)<2.2||Math.abs(Math.abs(x)-8.2)<3.6)continue;const h=1.4+drZ(i)*.9;R.i('cyl',x,h/2,z,.04,h,.04,0x8a9a4a);if(i%2)R.i('con',x,h,z,.09,.38,.09,0x6a3a22)}
  for(let i=0;i<16;i++){const x=-12+drZ(i+300)*24,z=-4.4+drZ(i+330)*1.4;if(Math.abs(x)<1.8)continue;R.i('sph',x,.12,z,.3+drZ(i)*.2,.16,.26,0x9a948a)}
  [[-12.6,6],[12.4,6.6],[-13.4,1.2],[13.2,1]].forEach((p,i)=>{if(!drFrei(R,p[0],p[1],1.5))return;const q=R.P(p[0],p[1]);busch(q[0],q[1],.9+(i%2)*.2)})}

/* ---------- 4. Rodungsplatz mit Steinbeilen ---------- */
function ortRodung(){const R=rahmen('Rodungsplatz mit Steinbeilen'),g=R.g;
  R.sch(0,0,12.8,0x8aa052,.06);
  /* Waldrand hinten: Eichen, Buchen, Birken */
  for(let i=0;i<13;i++){const a=Math.PI*1.08+i/12*Math.PI*.84,r=11+drZ(i+5)*2.2,x=Math.cos(a)*r,z=Math.sin(a)*r;if(!drFrei(R,x,z,2.5))continue;const q=R.P(x,z);baum(q[0],q[1],[0,1,0,3,1][i%5],.85+drZ(i)*.3)}
  /* der Baum, der gerade gefällt wird: Kerbe im Stamm, Späne am Boden */
  (function(){const q=R.P(-3,-7.4);baum(q[0],q[1],0,1.05);box(.5,.5,.35,0xe8c890,-3,.95,-7.05,g);for(let i=0;i<14;i++)R.i('box',-3.6+drZ(i+50)*1.6,.08,-6.2+drZ(i+60)*1.4,.22,.04,.12,0xe0c080,i);
    [[-4.9,-6,2.2,1],[-1.1,-6.1,-2.2,6]].forEach((p,i)=>{const m=szR(R,p[0],p[1],p[2],p[3],{st:i?'zoepfe':'kurz',lang:i===1});drBeil(m);drHacken(m,1.5,1,3.2,i*2.4)})})();
  /* gefällte Stämme, Baumstümpfe */
  [[5,-6.6,.25,6,.45],[-8.8,-1.6,1.2,5,.4]].forEach(p=>{const q=R.P(p[0],p[1]);stamm(q[0],q[1],p[3],p[2]+R.ry,p[4])});
  [[2.4,-9.4,1.1],[-7.6,-5.2,1],[8.6,-6.6,.9],[-1.2,1.8,.8],[-10.6,-5.4,.9]].forEach(p=>{if(!drFrei(R,p[0],p[1],1.5))return;const q=R.P(p[0],p[1]);stumpf(q[0],q[1],p[2])});
  /* Mann entastet einen Stamm mit dem Steinbeil, Zweige liegen daneben */
  (function(){const m=szR(R,4.8,-5.2,Math.PI+.2,8,{st:'kurz',bart:1,bartf:0x5a3a22});drBeil(m);drHacken(m,1.2,.8,2.6,1);for(let i=0;i<8;i++)R.i('box',2.4+drZ(i+90)*5,.06,-4.3-drZ(i+95)*.6,1.4,.07,.07,0x6a5038,1.4+drZ(i)*.4);
    for(let i=0;i<6;i++)R.i('sph',2+drZ(i+80)*5.5,.3,-4.6+drZ(i+85)*.4,.35,.25,.3,[0x4a8a3a,0x5a9a44][i%2])})();
  /* Holzstapel und Kind mit Reisig */
  holzstapel(...R.P(10.6,-2.4),R.ry+Math.PI/2);holzstapel(...R.P(8.4,-9),R.ry+.5);
  (function(){const k=szR(R,8.8,1.4,-1.2,9,{s:1,st:'zoepfe',lang:1});k.ar.rotation.x=-.6;k.al.rotation.x=-.6;const b=grp(0,-.8,.3,k.ar);for(let i=0;i<5;i++)cyl(.03,1.2,0x6a5038,0,0,-.1+i*.05,b).rotation.x=1.4})();
  /* Rind zieht einen Stamm auf einer Schleppe, ein Mann führt es */
  (function(){const P=pendel([R.P(-.6,-3.2),R.P(3,-2.4),R.P(7.4,-1.8)],1.05),v=1,ph=0;
    const w=grp(0,0,0);const r=drRind(w,0x6a4a30);const fu=szFig(.2,1.25,Math.PI/2,szo(3,{st:'kurz'}),w);fu.ar.rotation.x=-.6;const strick=box(.03,.03,1.1,0xd8c8a0,.6,1.2,.7,w);strick.rotation.y=.5;
    box(.16,.16,1.1,HOLZD,.75,1.95,0,w);vmVerschm(fu.bl);fu.bl.userData.frei=1;vmVerschm(fu.br);fu.br.userData.frei=1;
    w.userData.anim=t=>{if(r.userData.anim)r.userData.anim(t);const q=Math.sin(t*5)*.6;fu.bl.rotation.x=q;fu.br.rotation.x=-q};fahren(w,P,v,ph);
    const s=grp(0,0,0);const st=cyl(.36,3.6,0x6a4a32,0,.38,0,s,true);st.rotation.z=Math.PI/2;[-1.8,1.8].forEach(x=>{const e=cyl(.33,.05,0xcfa86a,x,.38,0,s);e.rotation.z=Math.PI/2});
    [-1,1].forEach(z=>{const l=box(1.9,.04,.04,0xb8a070,2.6,.75,z*.25,s);l.rotation.z=.32});s.userData.keep=1;
    bewegt(s,t=>{const a=P.at(t*v+ph-4.3),b=P.at(t*v+ph-1.6);s.position.set(a[0],0,a[1]);s.rotation.y=Math.atan2(-(b[1]-a[1]),b[0]-a[0])})})();
  /* Brandstelle: Reste werden verbrannt, die Asche macht den Boden fruchtbar */
  (function(){R.sch(-7.4,2.8,2.6,0x5a5048,.1);R.sch(-7.4,2.8,1.4,0x8a8478,.12);for(let i=0;i<5;i++){const c=cyl(.16,1.4,0x2a2420,-7.4+Math.cos(i*1.3)*.6,.25,2.8+Math.sin(i*1.3)*.6,g);c.rotation.set(Math.PI/2,0,i*1.3)}
    for(let i=0;i<6;i++)sph(.12,i%2?0xf08030:0xe05a20,-7.8+drZ(i+20)*.9,.18,2.4+drZ(i+25)*.9,g);rauch(g,-7.4,.4,2.8);rauch(g,-6.9,.4,3.2);R.k(-7.4,2.8,1.5);
    const m=szR(R,-5,3.6,-2.2,2,{st:'pferd',lang:1});inHand(m,0x5a3a22,1.7,.07);armSchwung(m,'ar',.9,.35,1.8,0)})();
  /* Frau sät mit dem Grabstock in die Asche, erste Keimlinge */
  (function(){for(let i=0;i<40;i++){const x=-11.4+(i%8)*.55,z=5+Math.floor(i/8)*.6;if(Math.hypot(x,z)>12.2)continue;R.i('con',x,.15,z,.07,.3,.07,0x7ac050)}box(4.4,.04,3,0x6a5a40,-9.5,.09,6.2,g);
    const m=szR(R,-7.6,6.8,-1.4,7,{st:'zoepfe',lang:1,j:0x8a6a48});inHand(m,0x7a5232,1.3,.06);armSchwung(m,'ar',.5,.4,2,0);korbS(g,-7,0,8,DR_KORN,.9);R.k(-7,8,.45)})();
  /* Werkbank: vom Rohstein zum fertigen Beil mit Stiel; ein Mann schleift auf dem Sandstein */
  (function(){const t=grp(3.6,0,2.4,g);const s=cyl(.4,2.6,0x7a5a3a,0,.42,0,t,true);s.rotation.z=Math.PI/2;s.scale.x=.8;
    sph(.22,0x7a7a70,-.95,.86,0,t,1.3,.8,1);sph(.2,0x6a7a70,-.4,.85,0,t,1.4,.6,.9);sph(.2,0x5a6a62,.15,.84,0,t,1.4,.5,.8);const b=grp(.75,.84,0,t);box(.9,.08,.08,HOLZD,0,0,0,b);sph(.12,0x6a7a70,.45,.04,0,b,.9,1.1,1.4);R.kasten(3.6,2.4,2.8,.9);
    box(1.4,.5,.9,0xc8a878,6.6,.25,4.2,g,true);box(.9,.04,.6,0x4a8ac8,6.6,.52,4.2,g);R.k(6.6,4.2,.8);gefaess(g,7.8,0,3.6,.6,0x9a6a42);
    const m=szFig(6.6,2.7,0,szo(6,{sitzt:1,st:'kurz'}),g);R.k(6.6,2.7,.5);m.al.userData.keep=1;bewegt(m.ar,t=>{const a=1+Math.sin(t*4)*.25;m.ar.rotation.x=-a;m.al.rotation.x=-a})})();
  for(let i=0;i<18;i++){const x=-11+drZ(i+400)*22,z=-4+drZ(i+420)*14;if(!drFrei(R,x,z,1.4)||Math.hypot(x,z)>12)continue;const q=R.P(x,z);if(i%3)farn(q[0],q[1],.8);else blumeI(q[0],q[1],i%6)}}

/* ---------- 5. Vorratsspeicher auf Stelzen ---------- */
function ortSpeicher(){const R=rahmen('Vorratsspeicher auf Stelzen'),g=R.g;
  R.sch(0,0,8.8,0xc8b088,.08);
  /* Speicher auf vier hohen Pfosten; Steinplatten oben halten die Mäuse ab */
  (function(){const h=grp(0,0,-3.8,g);[[-1.9,-1.9],[1.9,-1.9],[-1.9,1.9],[1.9,1.9]].forEach(p=>{cyl(.19,2.6,HOLZD,p[0],1.3,p[1],h,true);cyl(.55,.12,0x9a948a,p[0],2.66,p[1],h,true)});
    box(4.6,.2,4.6,HOLZ,0,2.82,0,h,true);for(let i=0;i<6;i++)box(4.6,.03,.05,HOLZD,0,2.935,-2+i*.8,h);[-1,1].forEach(s=>box(4.8,.12,.14,HOLZD,0,2.68,s*2.2,h));
    const H=grp(0,2.92,-.9,h);box(3.6,2.2,2.6,0x9a6a3a,0,1.1,0,H,true);for(let i=0;i<8;i++)box(.05,2.2,.04,0x7a5230,-1.7+i*.485,1.1,1.31,H);box(1,1.6,.06,0x2a1d14,0,.8,1.32,H);
    giebel(H,3.6,2.6,2.2,REET,0x9a6a3a,.8);korbS(H,1.3,0,1.8,DR_KORN,.9);R.kasten(0,-3.8,4.2,4.2)})();
  /* Leiter; ein Mann reicht einen Korb mit Korn hinauf, eine Frau oben nimmt ihn */
  (function(){const q=R.P(.9,-.95);leiterB(q[0],q[1],R.ry,3.2);R.k(.9,-.95,.45);
    const m=szFig(.9,-.5,Math.PI,szo(3,{st:'kurz',y:1}),g);m.al.userData.keep=1;bewegt(m.ar,t=>{const a=2.3+Math.sin(t*1.4)*.4;m.ar.rotation.x=-a;m.al.rotation.x=-a});korbS(grp(0,-.95,.1,m.ar),0,-.2,0,DR_KORN,.9);
    const o=szFig(.5,-2.3,0,szo(1,{st:'zoepfe',lang:1,sitzt:1,y:2.94}),g);o.al.userData.keep=1;bewegt(o.ar,t=>{const a=.9+Math.sin(t*1.4)*.3;o.ar.rotation.x=-a;o.al.rotation.x=-a})})();
  /* Vorratsgruben: offen mit Korn, mit Holzdeckel und Stein, mit Lehm verschlossen */
  (function(){cyl(1.1,.16,LEHM,-5.6,.08,-1.6,g);cyl(.88,.17,0x2a1d14,-5.6,.09,-1.6,g);cyl(.72,.18,DR_KORN,-5.6,.1,-1.6,g);R.k(-5.6,-1.6,1.1);
    const m=szR(R,-5.4,-.1,Math.PI+.3,5,{sitzt:1,st:'pferd',lang:1});bewegt(m.ar,t=>{m.ar.rotation.x=-1.2-Math.sin(t*2.5)*.3});gefaess(g,-4.4,0,-.2,.8,0x9a6a42);R.k(-4.4,-.2,.4);
    cyl(1.05,.14,LEHM,-5.2,.07,-4.8,g);cyl(.95,.12,HOLZ,-5.2,.18,-4.8,g);for(let i=0;i<4;i++)box(1.8,.03,.04,HOLZD,-5.2,.25,-4.8-.6+i*.4,g);sph(.35,0x8a8478,-5.2,.38,-4.8,g,1.2,.7,1);R.k(-5.2,-4.8,1.1);
    sph(1,LEHM,-2.6,0,-7,g,1,.35,1);sph(.5,0xa88458,-2.5,.28,-6.9,g,1,.25,1);R.k(-2.6,-7,1)})();
  /* große Vorratsgefäße, Körbe und Säcke mit Getreide */
  [[4.6,-1.2,1.5],[5.6,-2.4,1.3],[5.2,-3.8,1.6],[6.4,-.6,1.1]].forEach((p,i)=>{gefaess(g,p[0],0,p[1],p[2],[0x9a6a42,0x8a5a38,0xa87a4a][i%3]);R.k(p[0],p[1],.45*p[2])});
  [[3.4,1.4,DR_KORN],[4.3,2.1,0x8a5a32],[-3.9,4.4,DR_KORN]].forEach(p=>{korbS(g,p[0],0,p[1],p[2],1.1);R.k(p[0],p[1],.45)});
  [[6.2,1.6],[-6.4,1.2]].forEach(p=>{const q=R.P(p[0],p[1]);sack(q[0],q[1],0xc8b080,.9)});
  /* Frau zählt die Gefäße, ein Mann trägt einen Sack auf der Schulter */
  szR(R,6.6,-3.4,-1.6,8,{sitzt:1,st:'zoepfe',lang:1,hr:0xd8d4cc});
  (function(){const m=szR(R,-6.8,-3.4,1.63,0,{st:'kurz'});m.ar.rotation.x=-2.8;sph(.4,0xc8b080,.25,2.65,-.05,m.g,1.3,.8,.9)})();
  /* Kind trägt einen Korb von der Grube zum Speicher */
  wandelt(pendel([R.P(-4.2,1.2),R.P(-1.8,1.4),R.P(.2,.4)],.5),1,2,szo(9,{s:1,korb:1,st:'pferd',lang:1}),1);
  /* eine Maus versucht es am Pfosten, ein Vogel sitzt auf dem Dach */
  (function(){const mg=grp(0,0,0,g);const c=grp(0,0,0,mg);sph(.13,0x8a8078,0,.1,0,c,1.6,1,1);sph(.08,0x8a8078,.2,.12,0,c);[-1,1].forEach(z=>sph(.05,0xc8a8a0,.18,.2,z*.06,c));cyl(.015,.35,0xc8a8a0,-.32,.06,0,c).rotation.z=1.3;
    bewegt(mg,t=>{const a=t*1.3;mg.position.set(-1.9+Math.cos(a)*.55,0,-1.9+Math.sin(a)*.55);mg.rotation.y=-a-Math.PI/2})})();
  sitz(...(function(){const q=R.P(0,-4.7);return[q[0],6.55,q[1]]})(),R.ry,0,1.4);
  for(let i=0;i<16;i++){const a=i/16*6.283,r=8.4+drZ(i+500)*.5,x=Math.cos(a)*r,z=Math.sin(a)*r;if(!drFrei(R,x,z,1.3))continue;const q=R.P(x,z);if(i%4===0)busch(q[0],q[1],.7);else blumeI(q[0],q[1],i%6)}}

function etappeDorfrand(){ortFlachsfeld();ortViehweide();ortPfahlbau();ortRodung();ortSpeicher()}
/* ---------- Teil eiszeit.js ---------- */
/* ==================== Gebiet Eiszeit-Steppe (Altsteinzeit), Kürzel ez ==================== */
/* Acht Orte: Mammutknochen-Hütten, Felsdach mit Handabdrücken, Feuerplatz, Fellgerberei, Schnitz- und Flötenplatz, Rentierfurt, Wildpferde-Steppe, Sammelhang */
const EZ_KN=[0xeee4cc,0xe4d8bc,0xd8ccae,0xf2ead6],EZ_FELS=[0x8a8478,0x969084,0x7e786c,0xa29c90],EZ_ROT=[0xb8442a,0xa83a22,0xc8582e,0x9a3420];
/* Blickrichtung von (x,z) nach (tx,tz) als Drehung (0 = nach +z) */
function ezSieh(x,z,tx,tz){return Math.atan2(tx-x,tz-z)}
/* Knochen (instanziert): längliche Kugel mit zwei Gelenkköpfen; ry = Richtung der Längsachse */
function ezKn(R,lx,y,lz,len,d,ry,col){col=col||EZ_KN[0];R.i('sph',lx,y,lz,len/2,d,d,col,ry);const c=Math.cos(ry),s=Math.sin(ry);[-1,1].forEach(k=>R.i('sph',lx+k*c*len/2,y,lz-k*s*len/2,d*1.45,d*1.3,d*1.45,col,ry))}
/* Stoßzahn als Bogen (Mesh) */
function ezZahn(par,x,y,z,r,dick,bogen,rx,ry,rz){const m=new THREE.Mesh(new THREE.TorusGeometry(r,dick,6,14,bogen||Math.PI*.8),mat(KNOCHEN));m.position.set(x,y,z);m.rotation.set(rx||0,ry||0,rz||0);par.add(m);return m}
/* Glut, die leuchtet und pulsiert */
function ezGlut(par,x,y,z,r){const m=new THREE.Mesh(gSph,new THREE.MeshBasicMaterial({color:0xff7a20}));m.position.set(x,y,z);m.scale.setScalar(r);par.add(m);bewegt(m,t=>{m.scale.setScalar(r*(1+Math.sin(t*7)*.25))});return m}
/* Steppengras, Blumen und Heide im Ring um einen Ort (Weltkoordinaten über R.P), Eingangsstreifen frei */
function ezRand(R,n,r0,r1,blumen,zmin){for(let i=0;i<n;i++){const a=rnd()*6.283,q=r0+(r1-r0)*Math.sqrt(rnd()),lx=Math.sin(a)*q,lz=Math.cos(a)*q;if((Math.abs(lx)<3.2&&lz>R.r*.3)||(zmin!=null&&lz<zmin))continue;const p=R.P(lx,lz);if(imSee(p[0],p[1],1)||wegAbstand(p[0],p[1])<.6)continue;const k=i%7;if(k<4)steppengras(p[0],p[1],.6+rnd()*.7);else if(k===4&&blumen!==false)blumeI(p[0],p[1],[3,1,4,0][i%4]);else if(k===5)heide(p[0],p[1],.8);else if(i%14===6&&q>r1-2.6&&wegAbstand(p[0],p[1])>2)busch(p[0],p[1],.75+rnd()*.3);else gras(p[0],p[1],.6)}}
/* Bewuchs-Fleck (lokal, instanziert): Grasbüschel, Heide, Blumen, Steine, wahlweise ein niedriger Busch mit Hindernis */
function ezFleck(R,lx,lz,mitBusch,k){k=k||0;for(let i=0;i<9;i++){const a=i*2.4+k,q=.4+(i%4)*.45,x=lx+Math.sin(a)*q,z=lz+Math.cos(a)*q;if(i%4===0)R.i('blm',x,.05,z,.45,.06,.38,[0x6a9a44,0x7aa84a,0x5f8f3e][i%3],a);else if(i%4===1){const h=.5+(i%3)*.3;R.i('con',x,h/2,z,.13,h,.13,[0xb8b060,0xa8a858,0x9ab050][i%3])}else if(i%4===2){R.i('cyl',x,.2,z,.03,.4,.03,0x3f9a46);R.i('blm',x,.42,z,.12,.09,.12,BLF[(i+k)%6])}else R.i('sph',x,.12,z,.28,.18,.24,EZ_FELS[i%4],a)}
  if(mitBusch){R.i('sph',lx+.2,.5,lz-.2,.8,.6,.8,0x4a8a3a);R.i('sph',lx+.7,.45,lz+.2,.5,.45,.5,0x56a04a);R.k(lx+.3,lz-.1,.8)}}
/* Baum am Rand des Orts (lokal), nur wenn Platz */
function ezBaum(R,lx,lz,art,s){const p=R.P(lx,lz);if(imSee(p[0],p[1],2)||wegAbstand(p[0],p[1])<2)return;baum(p[0],p[1],art,s)}
/* Kind (oder Erwachsene) läuft eine Ellipse im Ort; v < 0 läuft andersherum */
function ezRenner(R,cx,cz,rx,rz,v,ph,i,o){const w=grp(0,0,0,R.g),m=szFig(0,0,Math.PI/2,szo(i,Object.assign({s:1},o||{})),w),sg=v<0?-1:1;
  bewegt(w,t=>{const a=t*v+ph,x=cx+Math.cos(a)*rx,z=cz+Math.sin(a)*rz,dx=-Math.sin(a)*rx*sg,dz=Math.cos(a)*rz*sg;w.position.set(x,0,z);w.rotation.y=Math.atan2(-dz,dx);const q=Math.sin(t*9+ph)*.7;m.bl.rotation.x=q;m.br.rotation.x=-q;m.al.rotation.x=-q*.8;m.ar.rotation.x=q*.8});return m}
/* Arm bewegt sich um zwei Achsen (Schaben, Nähen, Schnitzen) */
function ezArm(m,arm,ax,amp,v,ph,az){const A=m[arm];bewegt(A,t=>{A.rotation.x=-(ax+Math.sin(t*v+(ph||0))*amp);if(az)A.rotation.z=Math.sin(t*v*.5+(ph||0))*az})}
/* Sitzstamm (lokal) mit Hindernis */
function ezStamm(R,lx,lz,ry,len,r){len=len||2.8;r=r||.36;const s=grp(lx,0,lz,R.g);s.rotation.y=ry||0;const c=cyl(r,len,0x6a4a32,0,r,0,s,true);c.rotation.z=Math.PI/2;[-1,1].forEach(k=>{const e=cyl(r*.92,.04,0xc8a070,k*len/2,r,0,s);e.rotation.z=Math.PI/2});R.kasten(lx,lz,len,r*2.2,ry||0);return s}
/* Fell am Boden (flach), lokal */
function ezFell(R,lx,lz,w,d,col,ry,y){const f=box(w,.05,d,col,lx,y||.1,lz,R.g);f.rotation.y=ry||0;[-1,1].forEach(k=>R.i('sph',lx+Math.cos(ry||0)*k*w*.42,(y||.1)+.02,lz-Math.sin(ry||0)*k*w*.42,.22,.05,.18,dk(col,.85),ry||0));return f}

/* ---------- Hütte aus Mammutknochen: Wand aus Kieferknochen und langen Knochen, Kuppel aus Fell, Stoßzähne als Tür und auf dem Dach ---------- */
function ezHuette(R,hx,hz,rr,fa,fellF){const h=grp(hx,0,hz,R.g);h.rotation.y=fa;const cf=Math.cos(fa),sf=Math.sin(fa),HL=(ax,az)=>[hx+ax*cf+az*sf,hz-ax*sf+az*cf];
  const reihe=(n,rad,y,art,ver)=>{for(let i=0;i<n;i++){const a=(i+ver)/n*6.283-Math.PI;if(Math.abs(a)<.44)continue;const p=HL(Math.sin(a)*rad,Math.cos(a)*rad),col=EZ_KN[(i+Math.round(y*3))%4];
    if(art===0)R.i('sph',p[0],y,p[1],.62,.46,.3,col,a+fa);else ezKn(R,p[0],y,p[1],1.35,.15,a+fa,col)}};
  reihe(18,rr,.42,0,0);reihe(14,rr-.02,.95,1,.5);reihe(18,rr-.06,1.4,0,.25);reihe(14,rr-.16,1.84,1,0);
  /* senkrechte Knochen als Stützen außen */
  for(let i=0;i<8;i++){const a=(i+.5)/8*6.283-Math.PI;if(Math.abs(a)<.6)continue;const p=HL(Math.sin(a)*(rr+.28),Math.cos(a)*(rr+.28));R.i('cyl',p[0],1.1,p[1],.11,2.2,.11,EZ_KN[i%4]);R.i('sph',p[0],2.22,p[1],.17,.14,.17,EZ_KN[i%4])}
  /* Kuppel aus Fell mit Flicken in anderen Fellfarben */
  const D=rr-.12,V=.75*D;sph(D,fellF,0,1.9,0,h,1,.75,1).castShadow=true;
  for(let i=0;i<11;i++){const a=i*2.1+.4,e=.25+(i%3)*.32,p=HL(Math.sin(a)*D*Math.cos(e)*.97,Math.cos(a)*D*Math.cos(e)*.97);if(Math.abs(((a+Math.PI)%6.283)-Math.PI)<.5&&e<.5)continue;R.i('sph',p[0],1.9+V*Math.sin(e)*.97,p[1],.6,.2,.5,dk(fellF,.82),a+fa)}
  /* zwei Stoßzähne halten die Felle auf dem Dach */
  [0,Math.PI/2].forEach(q=>{const z=ezZahn(h,0,1.9,0,D+.06,.12,Math.PI,0,q,0);z.scale.y=(V+.07)/(D+.06)});
  /* Türloch, Bogen aus Stoßzahn, Fell vor dem Eingang */
  box(1.25,2.0,.6,0x2a1d14,0,1.0,rr-.1,h);ezZahn(h,0,1.22,rr+.14,.8,.11,Math.PI,0,0,0);[-1,1].forEach(k=>cyl(.11,1.24,KNOCHEN,k*.8,.62,rr+.14,h));
  box(1.6,.05,1.1,FELL[(Math.round(hx)+5)%5],0,.1,rr+1.0,h);
  rauch(h,0,4.0,0);R.k(hx,hz,rr+.32);return {h,HL}}
function ortMammutHuetten(){const R=rahmen('Mammutknochen-Hütten'),g=R.g;
  R.sch(0,0,14.6,0x9ea66a,.06);R.sch(0,-1.4,10.4,0xa89a70,.08);R.sch(0,-.6,4.4,0x8a7a58,.1);
  /* drei Hütten, Türen zum Feuer in der Mitte */
  const H=[[-7,-5,3.2,FELL[0]],[6.6,-6,3.4,FELL[2]],[-10.2,4.6,2.6,FELL[3]]].map(q=>Object.assign(ezHuette(R,q[0],q[1],q[2],ezSieh(q[0],q[1],0,-.5),q[3]),{x:q[0],z:q[1],r:q[2],fa:ezSieh(q[0],q[1],0,-.5)}));
  feuer(...R.P(0,-.5),.9);
  /* Kochbeutel aus Leder auf drei Stangen: heiße Steine bringen das Wasser zum Kochen */
  (function(){const t=grp(-2.1,0,-2.7,g);[0,2.09,4.19].forEach(a=>{const c=cyl(.05,2.6,0x6a4a32,Math.cos(a)*.6,1.25,Math.sin(a)*.6,t);c.rotation.set(Math.sin(a)*.24,0,-Math.cos(a)*.24)});sph(.42,LEDER,0,1.15,0,t,1,1.15,1);cyl(.3,.06,0x6a8aa0,0,1.62,0,t);cyl(.015,.5,0x3a2a1a,0,2.05,0,t);R.k(-2.1,-2.7,.7);
    const m=szR(R,-3.3,-1.7,ezSieh(-3.3,-1.7,-2.1,-2.7),0,{});ezArm(m,'ar',1.1,.45,2.2,0);sph(.14,0x6a6a68,0,-.85,.1,grp(0,0,0,m.ar))})();
  /* Frau am Feuer legt Holz nach */
  (function(){const m=szR(R,2.4,1.4,ezSieh(2.4,1.4,0,-.5),1,{sitzt:1});ezArm(m,'ar',.9,.3,1.6,1);inHand(m,0x7a5230,.9,.08)})();
  /* Ältere Person vor der ersten Hütte dreht eine Schnur aus Pflanzenfasern */
  (function(){const q=H[0],p=q.HL(1.5,q.r+1.0),m=szR(R,p[0],p[1],q.fa,3,{sitzt:1,hr:0xd8d4cc,bart:1,bartf:0xd8d4cc});ezArm(m,'ar',.9,.25,3,0,.3);ezArm(m,'al',.9,.25,3,2,.3)})();
  /* Mann setzt einen Knochen an die Wand der zweiten Hütte */
  (function(){const q=H[1],p=q.HL(q.r+1.0,-.4),m=szR(R,p[0],p[1],q.fa-Math.PI/2,2,{});bewegt(m.ar,t=>{const u=Math.sin(t*1.2);m.ar.rotation.x=-2.3-u*.25;m.al.rotation.x=-2.3-u*.25});const k=grp(0,-.85,.1,m.ar);sph(.6,KNOCHEN,0,0,0,k,.25,.25,1);
    for(let i=0;i<5;i++){const p2=q.HL(q.r+1.4+(i%2)*.5,1.2+i*.4);ezKn(R,p2[0],.18+(i>2?.3:0),p2[1],1.4,.16,q.fa+i*.3,EZ_KN[i%4])}})();
  /* Frau schabt ein Fell am Boden, daneben ein Kind mit Spielfigur */
  (function(){ezFell(R,-5.4,7.6,2.4,1.6,FELL[1],.3);for(let i=0;i<4;i++)R.i('cyl',-5.4+[-1.1,1.1,-1.1,1.1][i]*Math.cos(.3)+[-.7,-.7,.7,.7][i]*Math.sin(.3),.12,7.6-[-1.1,1.1,-1.1,1.1][i]*Math.sin(.3)+[-.7,-.7,.7,.7][i]*Math.cos(.3),.05,.25,.05,0x6a4a32);
    const m=szR(R,-5.6,9.4,Math.PI-.1,1,{sitzt:1,s:1.25});ezArm(m,'ar',1.25,.3,3.4,0);ezArm(m,'al',1.25,.3,3.4,0);faustkeil(grp(0,-.85,.15,m.ar),0,0,0,.7,0);
    const k=szR(R,-3.4,4.6,-1.2,4,{sitzt:1});ezArm(k,'ar',.7,.4,1.4,0);const f=grp(-4.3,.12,4.4,g);sph(.22,0x6a4a30,0,.12,0,f,1.4,.9,1);sph(.1,0x6a4a30,.32,.18,0,f);for(let i=0;i<4;i++)cyl(.04,.14,0x6a4a30,(i<2?-.12:.12),0,(i%2?-.1:.1),f)})();
  /* zwei Kinder spielen Fangen */
  ezRenner(R,6.4,5,1.9,1.4,1.9,0,4,{});ezRenner(R,6.4,5,1.9,1.4,1.9,2.6,9,{j:FELL[3],hr:0xb08850,st:'zoepfe'});
  /* vorne rechts: zweites Fell im Rahmen, ein Kind hilft beim Spannen; Steine und Geweihstangen */
  ezRahmen(R,9.8,8.6,-.7,FELL[4],1);(function(){const k=szR(R,8.1,10.0,ezSieh(8.1,10,9.8,8.6),9,{s:1});ezArm(k,'ar',1.6,.2,2,0);k.al.rotation.x=-1.5;for(let i=0;i<9;i++)R.i('sph',6.2+(i%3)*.9,.14,11.6+Math.floor(i/3)*.7,.32,.2,.28,EZ_FELS[i%4],i);const ge=grp(4.6,.1,10.4,g);ge.rotation.set(Math.PI/2.2,.8,0);geweih(ge,.22,.9)})();
  /* vorne: Flecken mit Gras, Heide, Blumen und Steinen */
  [[-9,10.6,1],[-3.8,12.2,0],[4.2,12.8,1],[12.2,2.6,1],[-7.8,13,0],[3.4,8.4,0],[11.6,12.2,0],[-12.6,6.6,0]].forEach((p,i)=>ezFleck(R,p[0],p[1],p[2],i));
  /* Knochenhaufen: Vorrat für neue Hütten, abgeworfene Geweihstangen */
  (function(){for(let i=0;i<14;i++){const a=i*.9,q=(i%4)*.35;ezKn(R,10.8+Math.cos(a)*q,.18+Math.floor(i/5)*.26,.6+Math.sin(a)*q,1.3+(i%3)*.3,.15,a*1.7,EZ_KN[i%4])}
    ezZahn(g,11.4,.15,-.6,1.4,.16,Math.PI*.7,-Math.PI/2,0,.5);ezZahn(g,10.2,.15,1.8,1.2,.14,Math.PI*.7,-Math.PI/2,0,2.4);
    for(let i=0;i<3;i++){const ge=grp(9.6+i*.6,.1,-1.2+i*.3,g);ge.rotation.set(Math.PI/2.2,i,0);geweih(ge,.22,.9)}R.k(10.8,.6,1.9)})();
  /* Trockengestell mit Fellen hinter dem Feuer, Holzstapel, Körbe mit Wurzeln */
  trockengestell(g,0,-11,0,'fell');R.kasten(0,-11,3.6,.6);
  holzstapel(...R.P(-12.4,-.6),R.ry+Math.PI/2);
  [[3.6,-1.6,0x8a5a32],[4.2,-.8,0xb08040],[-12,2,0x9a7a4a]].forEach(p=>{korbS(g,p[0],0,p[1],p[2],.9);R.k(p[0],p[1],.42)});
  [[2.8,-3.2,FELL[4],.8],[-8.8,-.6,FELL[1],2.1],[9.8,4.6,FELL[0],1.2]].forEach(p=>ezFell(R,p[0],p[1],1.7,1.1,p[2],p[3]));
  for(let i=0;i<6;i++)R.i('sph',3.2+(i%3)*.35,.1,-3.1+Math.floor(i/3)*.3,.12,.08,.1,FLINT,i);
  /* Birken und Kiefern am Rand, Steppengras */
  [[-12.6,-9.4,3,.9],[12.4,-10.4,4,.95],[-2.6,-13.6,3,.85],[13.4,8.4,3,.8],[-13.6,9.6,4,.85]].forEach(p=>ezBaum(R,p[0],p[1],p[2],p[3]));
  ezRand(R,70,11.5,14.8)}

/* ---------- Felsdach mit Handabdrücken ---------- */
function ezHand(R,x,y,z,s,col){R.i('sph',x,y,z,.2*s,.23*s,.04,col);[-.13,-.045,.045,.13].forEach((d,i)=>R.i('box',x+d*s,y+(.32+(i===1||i===2?.04:0))*s,z,.07*s,(.26+(i===1||i===2?.06:0))*s,.03,col));R.i('box',x+.24*s,y+.02*s,z,.22*s,.07*s,.03,col)}
function ortFelsdach(){const R=rahmen('Felsdach mit Handabdrücken'),g=R.g;
  R.sch(0,0,12.8,0x9ea66a,.06);R.sch(0,-3.4,8.2,0xa89a70,.08);box(16,.06,5.6,0xb0a080,0,.12,-6.7,g).receiveShadow=true;
  /* Felswand mit überhängendem Dach, seitliche Felsen tragen es */
  box(21,8.6,3.4,EZ_FELS[0],0,4.3,-11.2,g,true);box(19,1.6,6.6,EZ_FELS[1],0,6.4,-7.0,g,true);box(18.6,.08,6.2,0x5e5850,0,5.57,-7.0,g);
  [-1,1].forEach(k=>{sph(2.4,EZ_FELS[2],k*9.6,3.1,-7.2,g,1,1.45,1.35).castShadow=true;sph(1.6,EZ_FELS[3],k*10.4,1.2,-3.6,g,1.2,.8,1.1);R.k(k*9.6,-7.2,2.6);R.k(k*10.4,-3.6,1.7)});
  R.kasten(0,-11.2,21,3.4);
  for(let i=0;i<8;i++){const x=-8.2+i*2.35;R.i('sph',x,6.15,-3.75,1.05,.72,.85,EZ_FELS[i%4],i);R.i('blm',x+.3,5.6,-3.4,.12,.5,.12,0x5a8a3a)}
  for(let i=0;i<7;i++){const x=-9+i*3;R.i('sph',x,8.6+(i%2)*.3,-10.6,1.9,.9,1.6,EZ_FELS[(i+1)%4],i);R.i('sph',x+.6,9.2+(i%2)*.3,-10.2,1.6,.4,1.3,0x6a9a4a,i)}
  [[-10.4,-9.4],[-7.6,-10.4],[6.8,-10.2],[9.6,-9.6]].forEach((p,i)=>{R.i('sph',p[0],4.8+i%2,p[1]+.2,1.3,1.4,.6,EZ_FELS[i%4],i)});
  [[-6,-11.4],[4.4,-11],[8.6,-11.6]].forEach((p,i)=>{R.i('cyl',p[0],9.9,p[1],.18,1.6,.18,0x6a4a32);R.i('con',p[0],11.2,p[1],1.1,2.4,1.1,0x2f6a3a);R.i('con',p[0],12.4,p[1],.75,1.6,.75,0x3a7a44)});
  /* Handabdrücke aus rotem Ocker: große von Erwachsenen, kleine von Kindern; Punktreihen */
  const WZ=-9.47;[[-4.2,2.6,1.15],[-3.4,3.2,1.1],[-2.6,2.4,1.2],[-1.6,3.5,1.1],[-.4,2.8,1.15],[.8,3.4,1.1],[2.2,2.7,1.2],[3.2,3.6,1.1],[4.4,2.5,1.15],[1.6,1.6,.8],[2.4,1.9,.8],[3.4,1.5,.8],[-2.2,1.5,.8]].forEach((p,i)=>ezHand(R,p[0],p[1],WZ,p[2],EZ_ROT[i%4]));
  for(let i=0;i<14;i++)R.i('sph',-5.8+i*.85,4.3+Math.sin(i*.9)*.15,WZ,.09,.09,.03,i%3?OCKER:0x3a2a1a);
  for(let i=0;i<6;i++)R.i('sph',5.6+(i%2)*.4,1.6+i*.45,WZ,.08,.08,.03,0x3a2a1a);
  /* Kind drückt die Hand an die Wand, eine Frau bläst Farbe durch einen hohlen Knochen um eine Hand */
  (function(){const k=szR(R,1.2,-8.65,Math.PI,4,{});bewegt(k.ar,t=>{k.ar.rotation.x=-1.72-Math.max(0,Math.sin(t*1.1))*.12});k.al.rotation.x=-.4;
    const m=szR(R,-.9,-8.35,Math.PI,1,{});m.al.rotation.x=-1.6;m.al.rotation.z=-.25;bewegt(m.ar,t=>{m.ar.rotation.x=-2.1+Math.sin(t*2)*.06});const r=grp(0,-.12,.5,m.kopf);cyl(.05,.5,KNOCHEN,0,0,.2,r).rotation.x=Math.PI/2;
    const sp=grp(-1.1,2.75,-9.35,g);for(let i=0;i<5;i++)sph(.05,EZ_ROT[0],0,0,0,sp);bewegt(sp,t=>{sp.children.forEach((c,i)=>{const f=(t*1.6+i*.2)%1;c.position.set(Math.sin(i*2.4)*.25*f,Math.cos(i*1.7)*.2*f,.35-f*.3)})})})();
  /* Farbe anreiben: flacher Stein mit Ocker, Holzkohle und Kreide, Muschelschalen mit Farbe */
  (function(){box(1.3,.32,.9,STEIN,3.6,.16,-5.6,g,true);[[0,EZ_ROT[0]],[1,0xd8a040],[2,0x2a2018],[3,0xf2eee0]].forEach(q=>{cyl(.15,.07,0xe8dcc8,3.15+q[0]*.3,.36,-5.85,g);cyl(.12,.04,q[1],3.15+q[0]*.3,.39,-5.85,g)});sph(.2,OCKER,3.8,.42,-5.4,g,1,.6,1);R.k(3.6,-5.6,.85);
    const m=szR(R,3.6,-4.2,Math.PI,3,{sitzt:1,s:1.25});ezArm(m,'ar',1.05,.18,4,0,.35);sph(.12,0x8a8478,0,-.85,.1,grp(0,0,0,m.ar));[[5.2,-6.4,EZ_ROT[1]],[5.6,-5.6,0xd8a040]].forEach(p=>{R.i('sph',p[0],.2,p[1],.3,.2,.3,p[2])})})();
  /* Schlafplatz mit Fellen: ein Kind schläft unter einer Felldecke */
  (function(){ezFell(R,-5.6,-7.4,2.4,1.6,FELL[0],0);ezFell(R,-3.2,-7.6,2,1.5,FELL[3],.15);ezFell(R,-7.4,-5.6,1.6,1.4,FELL[2],-.3);
    [[-6.8,-8.4],[-4.6,-8.5]].forEach(p=>{const c=cyl(.28,1.3,FELL[4],p[0],.3,p[1],g);c.rotation.z=Math.PI/2});
    const m=szFig(-3.2,-6.7,0,szo(9,{s:1}),g);m.g.rotation.x=-Math.PI/2;m.g.position.y=.2;const d=box(1.15,.28,1.7,FELL[1],-3.2,.42,-7.65,g);bewegt(d,t=>{d.scale.y=1+Math.sin(t*1.4)*.12})})();
  /* kleines Feuer vorne, ältere Person wärmt sich, ein Mann bringt Holz */
  feuer(...R.P(5.4,-1.6),.6);
  (function(){const m=szR(R,6.9,-.6,ezSieh(6.9,-.6,5.4,-1.6),3,{sitzt:1,hr:0xe0dcd4});m.al.rotation.x=-1.2;m.ar.rotation.x=-1.2;bewegt(m.kopf,t=>{m.kopf.rotation.x=Math.sin(t*.6)*.12});
    const w=szR(R,-6.8,-1.4,.9,2,{});w.al.rotation.x=-1.1;w.ar.rotation.x=-1.1;const b=grp(0,1.7,.55,w.g);for(let i=0;i<4;i++){const c=cyl(.09,1.4,0x7a5230,(i-1.5)*.18,(i%2)*.14,0,b);c.rotation.z=Math.PI/2}
    holzstapel(...R.P(-8.2,-2.6),R.ry);
    [[7.4,-4.6,0x6a4a32],[6.6,-5.4,0x9a7a4a]].forEach(p=>{korbS(g,p[0],0,p[1],p[2],.85);R.k(p[0],p[1],.4)})})();
  /* Trockengestell mit Fellen, ein Kind läuft vor dem Felsdach herum */
  trockengestell(g,-8.6,3.8,.5,'fell');R.kasten(-8.6,3.8,3.6,.6,.5);ezRenner(R,-2.8,1.4,1.7,1.1,1.5,0,9,{st:'zoepfe'});
  /* getrocknete Kräuter hängen am Felsdach und schaukeln */
  for(let i=0;i<5;i++){const x=-6+i*1.5,b=grp(x,5.5,-4.4,g);cyl(.012,.6,0x5a4a3a,0,-.3,0,b);sph(.18,[0x7a9a4a,0x9aa860,0xb0a050][i%3],0,-.7,0,b,1,1.6,1);bewegt(b,t=>{b.rotation.x=Math.sin(t*1.3+i)*.18})}
  /* Steinlampe in einer Nische: Schale mit Fett und kleiner Flamme */
  (function(){box(.5,.16,.35,STEIN,6.4,1.6,-9.3,g);const fl=new THREE.Mesh(gCone,new THREE.MeshBasicMaterial({color:0xffb030}));fl.position.set(6.4,1.82,-9.3);fl.scale.set(.07,.22,.07);g.add(fl);bewegt(fl,t=>{fl.scale.y=.22*(1+Math.sin(t*11)*.2)})})();
  [[-11.6,6.4,3,.9],[11.4,5.8,4,.9],[-12.2,1.4,4,.8],[12.4,1,3,.85]].forEach(p=>ezBaum(R,p[0],p[1],p[2],p[3]));
  [[-5.6,4.8,1.1],[6.4,6.6,.9],[-8.8,8.8,.8]].forEach(p=>{const q=R.P(p[0],p[1]);fels(q[0],q[1],p[2])});
  [[-4.6,8.4,1],[4,9.6,0],[8.8,3.2,1],[-10.8,-.6,0],[3.4,3.8,0],[-6,11.2,0],[9.6,9.8,1],[-1.2,5,0],[-9.6,6.4,1]].forEach((p,i)=>ezFleck(R,p[0],p[1],p[2],i));
  ezRand(R,70,4.5,12.8,true,-3.2)}

/* ---------- Feuerplatz ---------- */
function ortFeuerplatz(){const R=rahmen('Feuerplatz'),g=R.g;
  R.sch(0,0,8.8,0x8e7e5c,.07);R.sch(0,-.5,3.6,0x6e6250,.09);
  feuer(...R.P(0,-.5),1.4);
  for(let i=0;i<20;i++){const a=i/20*6.283;R.i('sph',Math.sin(a)*3.25,.16,-.5+Math.cos(a)*3.25,.34,.24,.3,[0x8a8f96,0x7a7e84,0x9a9a92][i%3],a)}
  /* Sitzstämme im Kreis, vorne offen */
  [-2.4,-1.5,-.5,.5,1.5,2.4].forEach(a=>{const lx=Math.sin(a+Math.PI)*5.2,lz=-.5+Math.cos(a+Math.PI)*5.2;ezStamm(R,lx,lz,a,2.6,.34)});
  /* Erzählerin steht hinten und erzählt mit beiden Armen */
  (function(){const m=szR(R,0,-7.3,0,1,{hr:0xc8c4bc,lang:1});ezArm(m,'ar',1.2,.5,1.3,0,.3);ezArm(m,'al',1.0,.55,1.1,1.8,.3);bewegt(m.kopf,t=>{m.kopf.rotation.y=Math.sin(t*.5)*.4})})();
  /* Kinder sitzen auf den Stämmen und hören zu */
  [[-1.5,.6],[1.5,4],[2.4,9],[-2.4,14]].forEach((q,i)=>{const a=q[0]+Math.PI,lx=Math.sin(a)*5.2,lz=-.5+Math.cos(a)*5.2,m=szR(R,lx,lz,ezSieh(lx,lz,0,-.5),q[1],{sitzt:1,s:1,y:.72});R.k(lx,lz,.45);bewegt(m.bl,t=>{m.bl.rotation.x=-1.35+Math.sin(t*2+i)*.25})});
  /* Feuer machen mit dem Feuerbohrer: Stab dreht sich zwischen den Händen, unten glimmt Glut */
  (function(){const x=-4,z=2.4,m=szR(R,x,z,ezSieh(x,z,0,-.5),2,{sitzt:1});const d=ezSieh(x,z,0,-.5),bx=x+Math.sin(d)*1.05,bz=z+Math.cos(d)*1.05;
    box(.9,.07,.28,0x9a7048,bx,.08,bz,g).rotation.y=d+Math.PI/2;const st=grp(bx,.12,bz,g);cyl(.035,1.1,0x8a6038,0,.55,0,st);box(.12,.04,.04,0x5a3a22,.05,.8,0,st);bewegt(st,t=>{st.rotation.y=Math.sin(t*8)*2.5});
    ezGlut(g,bx,.12,bz,.09);const rr=rauch(g,bx,.3,bz);rr.scale.setScalar(.35);for(let i=0;i<5;i++)R.i('blm',bx+.25+i*.06,.1,bz-.15+i*.07,.08,.05,.06,0xd8c070);
    bewegt(m.ar,t=>{const q=Math.sin(t*8);m.ar.rotation.x=-1.0;m.ar.rotation.z=q*.25;m.al.rotation.x=-1.0;m.al.rotation.z=q*.25})})();
  /* älterer Mann legt Holz nach */
  (function(){const x=3.6,z=2.2,m=szR(R,x,z,ezSieh(x,z,0,-.5),3,{bart:1,bartf:0xc8c4bc,hr:0xc8c4bc});ezArm(m,'ar',.8,.35,1.1,0);inHand(m,0x7a5230,1.0,.09)})();
  /* Holzvorrat, Zunderkorb, Wasserbeutel, Steine zum Erhitzen */
  holzstapel(...R.P(-6.8,-3),R.ry+.4);
  (function(){const b=grp(6.6,0,-2.6,g);for(let i=0;i<7;i++){const c=cyl(.06,1.8,0x8a6a3a,(i%4-1.5)*.13,1.0,Math.floor(i/4)*.13,b);c.rotation.z=.08*(i%3-1)}cyl(.12,.1,0x6a8a3a,0,.9,.06,b);R.k(6.6,-2.6,.5)})();
  korbS(g,5.8,0,.6,0xd8c070,.9);R.k(5.8,.6,.42);sph(.36,LEDER,6.4,.36,1.5,g,1,1.2,.9);R.k(6.4,1.5,.4);
  for(let i=0;i<6;i++)R.i('sph',-2.2+(i%3)*.32,.12,3.4+Math.floor(i/3)*.3,.15,.12,.14,0x7a7e84,i);
  ezRand(R,40,7.4,9.2)}

/* ---------- Fellgerberei mit Trockengestellen ---------- */
/* Rahmen mit gespanntem Fell (lokal), Fell wölbt sich im Wind */
function ezRahmen(R,lx,lz,ry,col,ph){const f=grp(lx,0,lz,R.g);f.rotation.y=ry;const t=grp(0,0,0,f);t.rotation.x=-.16;
  [-1.25,1.25].forEach(k=>cyl(.08,3.3,0x6a4a32,k,1.6,0,t,true));[.45,2.95].forEach(y=>{const c=cyl(.065,2.9,0x7a5a3a,0,y,0,t);c.rotation.z=Math.PI/2});
  const fe=box(2.0,2.05,.06,col,0,1.7,0,t);for(let i=0;i<5;i++){[-1,1].forEach(k=>{box(.25,.02,.02,0xd8c8a0,k*1.12,.75+i*.47,0,t);box(.02,.25,.02,0xd8c8a0,-.8+i*.4,k*1.0+1.7+k*.12,0,t)})}
  bewegt(fe,tt=>{const q=Math.sin(tt*1.6+ph);fe.position.z=q*.07;fe.rotation.x=q*.05});R.kasten(lx,lz,2.9,.7,ry);return f}
function ortGerberei(){const R=rahmen('Fellgerberei mit Trockengestellen'),g=R.g;
  R.sch(0,0,10.6,0x9ea66a,.06);R.sch(0,-1,8.2,0xb09a72,.08);R.sch(-3.6,1.2,3,0x9e8a64,.1);
  /* drei Rahmen mit gespannten Fellen hinten */
  [[-5,-6.2,.45,FELL[0]],[0,-7.4,0,FELL[3]],[5,-6.2,-.45,FELL[1]]].forEach((q,i)=>ezRahmen(R,q[0],q[1],q[2],q[3],i*1.7));
  /* Leine mit hängenden Fellen, die im Wind schaukeln */
  (function(){const z=-1.6,x0=6,x1=9.8;[x0,x1].forEach(x=>{cyl(.09,2.9,0x6a4a32,x,1.45,z,g,true);R.k(x,z,.2)});const l=cyl(.025,x1-x0,0xc8b890,(x0+x1)/2,2.7,z,g);l.rotation.z=Math.PI/2;
    for(let i=0;i<4;i++){const p=grp(x0+.55+i*.9,2.7,z,g),f=box(.7,1.2+(i%2)*.3,.05,FELL[(i+2)%5],0,-.65-(i%2)*.15,0,p);bewegt(p,t=>{p.rotation.x=Math.sin(t*1.3+i*.8)*.22+.06})}R.linie(x0,z,x1,z,.2)})();
  /* Schabebaum: schräger Stamm mit Fell, eine Person schabt mit dem Schaber */
  (function(){const s=grp(3.6,0,-1.6,g);s.rotation.y=-.5;const st=cyl(.3,3.4,0x8a6038,0,.85,0,s,true);st.rotation.x=Math.PI/2-.48;[-1,1].forEach(k=>{const b=cyl(.06,1.5,0x6a4a32,k*.4,.7,-1.1,s);b.rotation.z=k*.35});const fe=box(.95,.05,1.8,FELL[4],0,1.32,-.55,s);fe.rotation.x=-.46;R.kasten(3.6,-1.6,1.2,3.2,-.5);
    const m=szR(R,3.6+Math.sin(-.5)*2.3,-1.6+Math.cos(-.5)*2.3,Math.PI-.5,0,{});ezArm(m,'ar',1.2,.32,3.2,0);ezArm(m,'al',1.2,.32,3.2,0);const h=grp(0,-.85,.15,m.ar);box(.5,.08,.12,FLINT,-.2,0,0,h)})();
  /* Sonnendach aus Fell: darunter wird genäht */
  (function(){const d=grp(-3.8,0,.6,g);[[-2.2,-1.5,2.7],[2.2,-1.5,2.7],[-2.2,1.5,2.1],[2.2,1.5,2.1]].forEach(p=>{cyl(.08,p[2],0x6a4a32,p[0],p[2]/2,p[1],d);R.k(-3.8+p[0],.6+p[1],.2)});const r=box(4.8,.06,3.4,FELL[2],0,2.45,0,d,true);r.rotation.x=.2;
    for(let i=0;i<4;i++)box(.05,.05,3.4,0x5a3a22,-1.8+i*1.2,2.5,0,d).rotation.x=.2;
    const m=szR(R,-4.6,1.0,.5,1,{sitzt:1});ezArm(m,'ar',.8,.5,2.4,0,.2);m.al.rotation.x=-.9;inHand(m,KNOCHEN,.28,.03);ezFell(R,-4.3,1.6,1.4,.9,LEDER,.5,.12);
    const m2=szR(R,-2.6,-.2,-.6,7,{sitzt:1,bart:1,bartf:0x5a4030});ezArm(m2,'ar',1.0,.2,2,1);m2.al.rotation.x=-1.0;box(.9,.06,.6,STEIN,-2.2,.2,.5,g);ezFell(R,-2.0,.6,.7,.5,LEDER,.2,.25);
    korbS(g,-5.6,0,-.6,0xd8c8a0,.8);R.k(-5.6,-.6,.4);for(let i=0;i<4;i++)R.i('cyl',-3.4+i*.18,.24,-.9,.02,.3,.02,KNOCHEN)})();
  /* Steinplatte mit Werkzeug: Schaber, Klingen, Knochennadeln, Ahlen */
  (function(){box(1.8,.4,1.0,STEIN,1.2,.2,2.6,g,true);R.kasten(1.2,2.6,1.8,1.0);for(let i=0;i<5;i++)faustkeil(g,.5+i*.35,.46,2.4,.55,i);for(let i=0;i<4;i++){const c=cyl(.02,.35,KNOCHEN,.6+i*.3,.43,2.9,g);c.rotation.z=Math.PI/2}gefaess(g,1.9,.4,2.9,.5,0x8a6a48)})();
  /* Kleidung am Gestell: Fellhemd mit Fransen, Hose, Schuhe */
  (function(){const k=grp(7.4,0,3,g);k.rotation.y=-.9;cyl(.08,2.9,0x6a4a32,0,1.45,0,k,true);const q=cyl(.06,2,0x7a5a3a,0,2.7,0,k);q.rotation.z=Math.PI/2;
    const h=grp(-.45,2.65,0,k);box(.8,1.1,.1,LEDER,0,-.6,0,h);[-1,1].forEach(s=>{const a=box(.26,.75,.09,LEDER,s*.5,-.4,0,h);a.rotation.z=s*.5});for(let i=0;i<6;i++)box(.05,.18,.04,0xc89a6a,-.33+i*.13,-1.22,0,h);
    const b=grp(.55,2.65,0,k);[-1,1].forEach(s=>box(.26,1.2,.09,FELL[1],s*.15,-.65,0,b));bewegt(h,t=>{h.rotation.x=Math.sin(t*1.1)*.1});bewegt(b,t=>{b.rotation.x=Math.sin(t*1.1+1)*.1});
    [[-.2,.4],[.2,.45]].forEach(p=>sph(.18,0x5a4030,p[0],.12,p[1],k,1,.6,1.6));R.k(7.4,3,.4)})();
  /* Kinder helfen: eines trägt Fellreste im Korb herum, eines hält ein Fell */
  (function(){ezRenner(R,4.4,5.6,1.3,.8,.8,0,4,{korb:1});const k=szR(R,-6.2,4.2,.8,9,{s:1});k.al.rotation.x=-1.2;k.ar.rotation.x=-1.2;const f=box(.9,1.0,.05,FELL[3],0,-.9,.4,grp(0,0,0,k.ar));bewegt(f,t=>{f.rotation.x=Math.sin(t*1.5)*.15})})();
  /* Person spannt das mittlere Fell nach */
  (function(){const m=szR(R,-1.6,-5.6,Math.PI-.3,3,{});ezArm(m,'ar',1.9,.15,1.8,0);ezArm(m,'al',1.7,.15,1.8,1)})();
  [[-8.8,-4.6,3,.85],[9.2,-5.4,4,.9],[-9.6,4.6,3,.8]].forEach(p=>ezBaum(R,p[0],p[1],p[2],p[3]));
  ezRand(R,40,9,11.2)}

/* ---------- Schnitz- und Flötenplatz ---------- */
/* kleine Tierfigur aus Elfenbein (lokal in par) */
function ezFigur(par,x,y,z,art,ry){const f=grp(x,y,z,par);f.rotation.y=ry||0;const c=art===3?0xb89a6a:0xeee0c0;
  if(art===0){sph(.13,c,0,.15,0,f,1.3,1,.9);sph(.08,c,.15,.2,0,f);cyl(.02,.12,c,.22,.08,0,f);[-1,1].forEach(a=>[-1,1].forEach(b=>cyl(.03,.1,c,a*.07,.05,b*.05,f)))}
  else if(art===1){sph(.1,c,0,.16,0,f,1.5,.8,.7);const h=cyl(.035,.16,c,.13,.24,0,f);h.rotation.z=-.6;sph(.05,c,.2,.3,0,f,1.4,.8,.8);[-1,1].forEach(a=>[-1,1].forEach(b=>cyl(.02,.12,c,a*.08,.06,b*.04,f)))}
  else if(art===2){sph(.08,c,0,.1,0,f,1.4,.9,.8);sph(.05,c,.1,.18,0,f);box(.16,.02,.1,c,-.05,.13,.08,f);box(.16,.02,.1,c,-.05,.13,-.08,f)}
  else{sph(.06,c,0,.12,0,f,1,1.6,1);sph(.05,c,0,.26,0,f)}return f}
function ortSchnitzplatz(){const R=rahmen('Schnitz- und Flötenplatz'),g=R.g;
  R.sch(0,0,8.8,0x9ea66a,.06);R.sch(.6,-1.6,6.4,0xa89a70,.08);R.sch(-4.6,1.8,3.5,0x9a8c66,.1);
  /* Unterstand mit Rindendach hinten */
  (function(){const u=grp(2.2,0,-4.6,g);[[-2.8,1.4,2.8],[2.8,1.4,2.8],[-2.8,-1.4,2.2],[2.8,-1.4,2.2]].forEach(p=>{cyl(.1,p[2],0x6a4a32,p[0],p[2]/2,p[1],u,true);R.k(2.2+p[0],-4.6+p[1],.2)});
    const d=grp(0,2.52,0,u);d.rotation.x=.21;box(6.4,.12,3.6,0x6a5038,0,0,0,d,true);for(let i=0;i<7;i++)box(.8,.06,3.7,[0x7a5e44,0x5e4630,0x8a6a4a][i%3],-2.7+i*.9,.08,0,d);
    /* Werkbank aus einem halben Stamm, Rohstoffe: Elfenbein, Geweih, Holz */
    const w=cyl(.4,3.6,0x8a6038,0,.4,-.6,u,true);w.rotation.z=Math.PI/2;w.scale.z=.6;R.kasten(2.2,-5.2,3.6,.7);
    ezZahn(u,-1.2,.72,-.6,.6,.08,Math.PI*.7,-Math.PI/2,0,.3);for(let i=0;i<3;i++){const b=box(.25,.2,.25,0xc8a070,.2+i*.4,.75,-.6,u);b.rotation.y=i}
    const ge=grp(1.3,.7,-.7,u);ge.rotation.set(Math.PI/2.1,.3,0);geweih(ge,.22,.8);
    for(let i=0;i<4;i++)ezFigur(u,-1.5+i*.45,.66+.02,-.35,i,i*.5)})();
  /* zwei Schnitzende sitzen vor der Werkbank */
  [[1.2,-3.6,0],[3.4,-3.5,3]].forEach((p,i)=>{box(.6,.5,.6,0x7a5a3a,p[0],.25,p[1],g);const m=szR(R,p[0],p[1],Math.PI,p[2]+i,{sitzt:1,y:.5});R.k(p[0],p[1],.5);
    ezArm(m,'ar',1.0,.25,3.4,i,.25);m.al.rotation.x=-1.0;sph(.1,i?0xc8a070:0xeee0c0,0,-.85,.1,grp(0,0,0,m.al));const h=grp(0,-.85,.1,m.ar);box(.04,.04,.2,FLINT,0,0,.08,h)});
  for(let i=0;i<12;i++)R.i('blm',.6+(i%6)*.6,.03,-2.6+Math.floor(i/6)*.3,.1,.03,.06,0xe8d8b0,i);
  /* Regal aus Brett und Steinen mit fertigen Figuren: Mammut, Pferd, Vogel, Mensch */
  (function(){[-1,1].forEach(k=>box(.4,.5,.4,STEIN,6.2+k*.8,.25,-1.2,g));box(2.2,.08,.5,0x9a7048,6.2,.54,-1.2,g);for(let i=0;i<4;i++)ezFigur(g,5.4+i*.5,.58,-1.2,i,-.3);R.kasten(6.2,-1.2,2.2,.6)})();
  /* Musikkreis: Steine im Kreis, Flöte, Trommel, Kinder tanzen in der Mitte */
  const MX=-4.6,MZ=1.8,MR=3.1;for(let i=0;i<9;i++){const a=i/9*6.283;R.i('sph',MX+Math.sin(a)*MR,.2,MZ+Math.cos(a)*MR,.38,.3,.34,EZ_FELS[i%4],a)}
  (function(){const a=-2.2,x=MX+Math.sin(a)*MR,z=MZ+Math.cos(a)*MR,m=szR(R,x,z,ezSieh(x,z,MX,MZ),1,{sitzt:1,y:.42});R.k(x,z,.45);
    m.al.rotation.x=-1.25;m.al.rotation.z=-.35;m.ar.rotation.x=-1.15;m.ar.rotation.z=.35;const f=grp(0,-.22,.45,m.kopf);const fl=cyl(.045,.8,KNOCHEN,0,-.25,.25,f);fl.rotation.x=1.05;for(let i=0;i<3;i++)sph(.025,0x3a2a1a,0,-.2-i*.12,.2+i*.07,f);
    bewegt(m.kopf,t=>{m.kopf.rotation.x=Math.sin(t*2.2)*.12;m.kopf.rotation.z=Math.sin(t*1.1)*.08});bewegt(m.ar,t=>{m.ar.rotation.z=.35+Math.sin(t*6)*.06})})();
  (function(){const a=2.0,x=MX+Math.sin(a)*MR,z=MZ+Math.cos(a)*MR,r=ezSieh(x,z,MX,MZ),m=szR(R,x,z,r,2,{sitzt:1,y:.42});R.k(x,z,.45);
    const tr=grp(x+Math.sin(r)*.75,.0,z+Math.cos(r)*.75,g);cyl(.42,.75,0x8a6038,0,.38,0,tr);cyl(.43,.04,0xe8d8b8,0,.77,0,tr);
    ezArm(m,'ar',.75,.4,7,0);ezArm(m,'al',.75,.4,7,Math.PI);[m.ar,m.al].forEach(A=>cyl(.03,.45,0x6a4a32,0,-.9,.15,grp(0,0,0,A)).rotation.x=1.2)})();
  (function(){const ring=grp(MX,0,MZ,g);for(let i=0;i<3;i++){const a=i/3*6.283,m=szFig(Math.sin(a)*1.5,Math.cos(a)*1.5,a+Math.PI/2,szo(i*5+4,{s:1}),ring);m.al.rotation.z=-1.0;m.ar.rotation.z=1.0;bewegt(m.bl,t=>{const q=Math.sin(t*6+i)*.5;m.bl.rotation.x=q;m.br.rotation.x=-q})}bewegt(ring,t=>{ring.rotation.y=t*.7});R.k(MX,MZ,2.1)})();
  /* jemand klatscht im Takt */
  (function(){const a=2.8,x=MX+Math.sin(a)*(MR+1.1),z=MZ+Math.cos(a)*(MR+1.1),m=szR(R,x,z,ezSieh(x,z,MX,MZ),3,{});bewegt(m.ar,t=>{const q=Math.abs(Math.sin(t*3.5));m.ar.rotation.x=-1.4;m.al.rotation.x=-1.4;m.ar.rotation.z=.15+q*.35;m.al.rotation.z=-.15-q*.35})})();
  [[-7.6,-4.2,3,.85],[7.8,3.6,4,.85],[-1.6,-8.2,3,.8]].forEach(p=>ezBaum(R,p[0],p[1],p[2],p[3]));
  [[6.4,1.8,.9]].forEach(p=>{const q=R.P(p[0],p[1]);fels(q[0],q[1],p[2])});
  ezRand(R,40,7.6,9.2)}

/* ---------- Rentierfurt ---------- */
function ortRentierfurt(){const R=rahmen('Rentierfurt'),g=R.g,c=Math.cos(R.ry),s=Math.sin(R.ry);
  const L=(X,Z)=>{const dx=X-R.x,dz=Z-R.z;return[dx*c-dz*s,dx*s+dz*c]};
  /* Flussmitte im Ort (Weltkoordinaten), daraus die Runde der Herde: am Ufer entlang, an beiden Enden durch das Wasser */
  const S=WL[1].s.filter(p=>{const q=L(p[0],p[1]);return q[0]>-7&&q[0]<3&&Math.abs(q[1])<20});
  const B=pendel(S,5.9);
  /* Furtsteine dort, wo die Herde im Ort durch das Wasser geht */
  (function(){let e=S[0],f=S[1];if(L(S[S.length-1][0],S[S.length-1][1])[0]>L(S[0][0],S[0][1])[0]){e=S[S.length-1];f=S[S.length-2]}const tx=e[0]-f[0],tz=e[1]-f[1],l=Math.hypot(tx,tz)||1,ux=tx/l,uz=tz/l,cx=e[0]+ux*5.9,cz=e[1]+uz*5.9;
    for(let i=-5;i<=5;i++){const x=cx-uz*i*1.05+ux*((i*37)%3-1)*.25,z=cz+ux*i*1.05+uz*((i*53)%3-1)*.25;inst('cyl',x,.13,z,.5+(i%2)*.1,.22,.45,[0x9a948a,0x8a8478,0xa8a296][(i+6)%3],i);inst('sph',x,.24,z,.42,.1,.38,0xa8a296,i)}
    for(let i=0;i<8;i++){const x=cx+ux*(1.5+i%2)-uz*(i-4)*1.3,z=cz+uz*(1.5+i%2)+ux*(i-4)*1.3;if(imSee(x,z,-.5))inst('blm',x,.2,z,.5,.03,.25,0xd8eef8,i)}})();
  /* Rentierherde zieht durch die Furt */
  for(let i=0;i<7;i++){const w=grp(0,0,0,scene),r=rentierM(w,i%3!==0);if(i===6)r.scale.setScalar(.65);const an=r.userData.anim;w.userData.anim=t=>{if(an)an(t);r.position.y=Math.abs(Math.sin(t*5+i))*.12};fahren(w,B,1.5,i*2.3+(i>3?3:0))}
  /* Ufer: Kies, Steine, Schilf, Weidenröschen */
  for(let i=0;i<90;i++){const a=rnd()*6.283,q=Math.sqrt(rnd())*14,lx=Math.sin(a)*q,lz=Math.cos(a)*q,p=R.P(lx,lz);if(imSee(p[0],p[1],.3)||wegAbstand(p[0],p[1])<.8||(Math.abs(lx)<3&&lz>4))continue;const d=nassAbst(p[0],p[1]);
    if(d<2.2){if(i%3)inst('sph',p[0],.08,p[1],.3+rnd()*.25,.12,.25,[0xb8b0a0,0xa8a090,0xc8c0b0][i%3],i);else{const h=1.2+rnd()*.8;inst('con',p[0],h/2,p[1],.07,h,.07,0x6a9a4a)}}
    else if(d<5)inst('blm',p[0],.04,p[1],.5,.05,.4,0xc8bc98,i);
    else if(i%4===0)blumeI(p[0],p[1],[4,5,1][i%3]);else steppengras(p[0],p[1],.6+rnd()*.6)}
  /* Menschen schauen vom Ufer zu: sie sitzen auf Steinen, ein Kind zeigt auf die Herde */
  const RX=-4,RZ=-11;
  [[5.4,3.2,1],[7.6,2.4,3]].forEach((p,i)=>{const q=R.P(p[0],p[1]);felsen(q[0],q[1],.55,scene);const m=szR(R,p[0],p[1],ezSieh(p[0],p[1],RX,RZ),p[2],{sitzt:1,y:.62});R.k(p[0],p[1],.6);if(i)bewegt(m.kopf,t=>{m.kopf.rotation.y=Math.sin(t*.4)*.5})});
  (function(){const m=szR(R,3.8,1.6,ezSieh(3.8,1.6,RX,RZ),4,{});bewegt(m.ar,t=>{m.ar.rotation.x=-1.9-Math.sin(t*1.5)*.15});const m2=szR(R,4.4,2.6,ezSieh(4.4,2.6,RX,RZ),2,{});m2.al.rotation.x=-.5;m2.al.rotation.z=-.4})();
  (function(){const m=szR(R,-5.2,-1.6,ezSieh(-5.2,-1.6,RX,RZ),0,{sitzt:1,hr:0xd8d4cc});m.al.rotation.x=-1.1;m.ar.rotation.x=-1.1;ezFell(R,-5.2,-1.0,1.4,1,FELL[2],.3);korbS(g,-6.6,0,-.2,0x8a5a32,.85);R.k(-6.6,-.2,.42)})();
  /* Reiher am Ufer, Birken und Kiefern */
  (function(){for(let i=0;i<40;i++){const lx=10+(i%8)*.5,lz=-1-Math.floor(i/8)*.8,p=R.P(lx,lz),d=nassAbst(p[0],p[1]);if(d>.6&&d<1.6){reiher(p[0],p[1],R.ry+2.2);break}}})();
  /* Fische trocknen am Gestell, kleines Feuer, eine Reuse aus Weidenruten liegt im Wasser */
  trockengestell(g,-9,1.8,.4,'fisch');R.kasten(-9,1.8,3.6,.6,.4);feuer(...R.P(-7.4,4.6),.5);
  (function(){for(let i=0;i<40;i++){const lx=-7+(i%8)*.4,lz=-6-Math.floor(i/8)*.7,p=R.P(lx,lz),d=nassAbst(p[0],p[1]);if(d<-1.2&&d>-2.6){const r=grp(p[0],0,p[1],scene);r.rotation.y=R.ry+.9;const k=cone(.45,1.8,0xa8843a,0,.28,0,r);k.rotation.z=Math.PI/2;cyl(.47,.08,0x7a5a3a,-.85,.28,0,r).rotation.z=Math.PI/2;[-1,1].forEach(q=>cyl(.05,1.4,0x6a4a32,-.9,.6,q*.55,r));break}}})();
  [[9.6,6.4,3,.9],[-9.4,4.4,4,.9],[11.4,-1.8,3,.8],[-11.6,-2.2,3,.85]].forEach(p=>ezBaum(R,p[0],p[1],p[2],p[3]))}

/* ---------- Wildpferde-Steppe ---------- */
function ortWildpferde(){const R=rahmen('Wildpferde-Steppe'),g=R.g;
  R.sch(0,0,17.6,0x8fae5a,.06);[[-10,9,5,0x9ab060],[10,6,5.5,0x86a852],[-11,-8,5,0x94ac5a],[2,-12,4.5,0x9cb466]].forEach(p=>R.sch(p[0],p[1],p[2],p[3],.08));
  /* Hügel zum Beobachten mit Steinmännchen, drei Menschen schauen über die Steppe */
  const HX=8.4,HZ=-8.6;sph(5.2,0x8aa858,HX,0,HZ,g,1,.42,1).receiveShadow=true;R.k(HX,HZ,5.1);
  for(let i=0;i<16;i++){const a=i*2.4,q=1.5+(i%5)*.65;R.i(i%3?'con':'blm',HX+Math.sin(a)*q,2.18*Math.sqrt(1-(q/5.2)**2)+(i%3?.2:.01),HZ+Math.cos(a)*q,i%3?.12:.4,i%3?.5:.06,i%3?.12:.3,i%3?0xa8a858:0xd8c8a0,i)}
  [.55,.42,.32,.22].forEach((r,i)=>R.i('sph',HX+1.2,2.02+i*.42,HZ-1.4,r,r*.65,r*.9,EZ_FELS[i%4],i));
  [[HX-1.2,HZ+.8,2],[HX+.4,HZ+1.4,0],[HX-.4,HZ-.6,4]].forEach((p,i)=>{const m=szR(R,p[0],p[1],ezSieh(p[0],p[1],-4,-1)+(i-1)*.3,p[2],{y:2.18*Math.sqrt(1-(Math.hypot(p[0]-HX,p[1]-HZ)/5.2)**2)});if(i===0)bewegt(m.ar,t=>{m.ar.rotation.x=-1.6-Math.sin(t*.8)*.2});if(i===1){m.al.rotation.x=-2.6;m.ar.rotation.x=-2.6;m.al.rotation.z=-.3;m.ar.rotation.z=.3}if(i===2)bewegt(m.kopf,t=>{m.kopf.rotation.y=Math.sin(t*.5)*.6})});
  /* Herde im Galopp auf einer Runde, eine Stute mit Fohlen hinterher */
  const CX=-4,CZ=-1,RXX=8,RZZ=5.4;
  for(let i=0;i<6;i++){const w=grp(0,0,0,g),h=wildpferdM(w);if(i===5)h.scale.setScalar(.6);leben(h);const ph=i*.55+(i===5?.15:0);
    bewegt(w,t=>{const a=-(t*.28)-ph,x=CX+Math.cos(a)*RXX,z=CZ+Math.sin(a)*RZZ,dx=Math.sin(a)*RXX,dz=-Math.cos(a)*RZZ;w.position.set(x,Math.abs(Math.sin(t*6+i))*.18,z);w.rotation.y=Math.atan2(-dz,dx)})}
  /* grasende Pferde */
  [[11,8.6,2.2],[13.6,2.4,-.8],[-9.6,11,1],[-15.6,-2.2,.4],[12.4,11,2.6]].forEach((p,i)=>{const h=wildpferdM(g);h.position.set(p[0],0,p[1]);h.rotation.y=p[2];if(i===4)h.scale.setScalar(.62);leben(h);R.k(p[0],p[1],i===4?.8:1.3)});
  /* Findlinge, kleine Rast mit Fell und Wasserbeutel */
  [[-12.6,-10.6,2.2],[-15,8.4,1.6],[3,-15,1.8],[15.2,-4.4,1.4]].forEach(p=>{const q=R.P(p[0],p[1]);findlingS(q[0],q[1],p[2])});
  (function(){ezFell(R,-6.2,12.4,1.8,1.2,FELL[1],.4);const m=szR(R,-6.6,12.8,ezSieh(-6.6,12.8,CX,CZ),1,{sitzt:1});m.al.rotation.x=-.8;const k=szR(R,-4.8,12.2,ezSieh(-4.8,12.2,CX,CZ),4,{});bewegt(k.ar,t=>{k.ar.rotation.x=-2.0-Math.sin(t*2)*.4});sph(.32,LEDER,-7.4,.3,11.8,g,1,1.2,.9);R.k(-7.4,11.8,.4)})();
  /* dichtes Steppengras, Blumen, Birken und Kiefern am Rand */
  const EZ_STEH=[[11,8.6,2],[13.6,2.4,2],[-9.6,11,2],[-15.6,-2.2,2],[12.4,11,1.4],[-12.6,-10.6,2.8],[-15,8.4,2.2],[3,-15,2.4],[15.2,-4.4,2],[-6.2,12.4,2.2],[-4.8,12.2,1],[-7.4,11.8,1]];
  const ezFrei=(lx,lz,r)=>{const e=((lx-CX)/RXX)**2+((lz-CZ)/RZZ)**2;if(Math.abs(Math.sqrt(e)-1)<.3)return false;if(Math.abs(lx)<3&&lz>6)return false;if(Math.hypot(lx-HX,lz-HZ)<5.4+r)return false;return EZ_STEH.every(q=>Math.hypot(lx-q[0],lz-q[1])>q[2]+r)};
  for(let i=0;i<26;i++){const a=i*2.39+.3,q=Math.sqrt((i+.5)/26)*16.4,lx=Math.sin(a)*q,lz=Math.cos(a)*q;if(ezFrei(lx,lz,1.2)){const p=R.P(lx,lz);if(wegAbstand(p[0],p[1])>1.5)ezFleck(R,lx,lz,i%3===0,i)}}
  for(let i=0;i<520;i++){const a=rnd()*6.283,q=Math.sqrt(rnd())*17.4,lx=Math.sin(a)*q,lz=Math.cos(a)*q;if(Math.abs(lx)<3&&lz>6)continue;if(Math.hypot(lx-HX,lz-HZ)<5.4)continue;const p=R.P(lx,lz);if(wegAbstand(p[0],p[1])<.6)continue;if(i%9===0)blumeI(p[0],p[1],[3,1,4][i%3]);else if(i%9===1)heide(p[0],p[1],.8);else steppengras(p[0],p[1],.5+rnd()*.7)}
  [[-16.4,-6,4,.9],[16.6,6.4,3,.85],[-12.4,-15,3,.9],[14.8,-12.6,4,.95],[-17,3.8,3,.8]].forEach(p=>ezBaum(R,p[0],p[1],p[2],p[3]))}

/* ---------- Sammelhang ---------- */
function ortSammelhang(){const R=rahmen('Sammelhang'),g=R.g;
  R.sch(0,0,10.8,0x7aa850,.06);
  /* Hang: grüner Hügel hinten, darauf Beerensträucher, Haselbüsche und zwei Birken */
  const HZ=-8.2,HW=9.4,HT=6.2,HH=4.2;sph(1,0x6a9a48,0,0,HZ,g,HW,HH,HT).receiveShadow=true;[[-5.2,-7.6,4.4],[0,-8.6,5.4],[5.2,-7.6,4.4]].forEach(p=>R.k(p[0],p[1],p[2]));
  /* Hangfuß als Linie sperren (sonst steht man bis zu den Knien im Hang) */
  for(let i=0;i<28;i++){const a=i/28*6.283,b=(i+1)/28*6.283;R.linie(Math.cos(a)*(HW+.1),HZ+Math.sin(a)*(HT+.1),Math.cos(b)*(HW+.1),HZ+Math.sin(b)*(HT+.1),.3)}
  const hy=(lx,lz)=>{const u=1-(lx/HW)**2-((lz-HZ)/HT)**2;return u>0?HH*Math.sqrt(u):0};
  const busch=(lx,lz,s,art)=>{const y=hy(lx,lz);if(art===2){for(let i=0;i<3;i++)R.i('sph',lx+Math.cos(i*2.1)*.5*s,y+.9*s,lz+Math.sin(i*2.1)*.5*s,.9*s,1.1*s,.9*s,[0x4a8a3a,0x3f7a34,0x56963f][i]);for(let i=0;i<4;i++)R.i('blm',lx+Math.cos(i*1.6)*1.0*s,y+1.1*s,lz+Math.sin(i*1.6)*1.0*s,.11,.11,.11,0xb08040);return}
    R.i('sph',lx,y+.45*s,lz,.85*s,.6*s,.85*s,0x3f7a3a);for(let i=0;i<7;i++)R.i('blm',lx+Math.cos(i*.9)*.72*s,y+.5*s+(i%3)*.15,lz+Math.sin(i*.9)*.72*s,.09,.09,.09,art?0x3a3a8a:0xd8302a)};
  for(let i=0;i<16;i++){const a=i*2.39,q=Math.sqrt((i+.5)/16),lx=Math.sin(a)*q*HW*.82,lz=HZ+Math.cos(a)*q*HT*.82;busch(lx,lz,.9+(i%3)*.15,i%5===0?2:i%2)}
  for(let i=0;i<30;i++){const a=i*1.7,q=Math.sqrt((i+.5)/30)*.9,lx=Math.sin(a)*q*HW,lz=HZ+Math.cos(a)*q*HT;R.i(i%3?'con':'blm',lx,hy(lx,lz)+(i%3?.3:.06),lz,i%3?.1:.18,i%3?.6:.12,i%3?.1:.18,i%3?0x5a9a3a:BLF[i%6],i)}
  [[-3.6,-11.6],[4.4,-12.4]].forEach((p,i)=>{const y=hy(p[0],p[1]);R.i('cyl',p[0],y+2.2,p[1],.22,4.4,.22,0xf2f0ea);for(let k=0;k<4;k++)R.i('box',p[0],y+.8+k*.9,p[1],.24,.06,.24,0x2a2a2a);R.i('sphT',p[0],y+5.2,p[1],1.9,2.4,1.9,0x8ac04a);R.i('sphT',p[0]+.6,y+4.4,p[1]+.3,1.2,1.4,1.2,0x9ad058)});
  /* vorne: Beerensträucher, Haseln, Pilze am Baumstumpf, Kräuter */
  [[-6.4,-1.4,0],[-4.6,.4,1],[5.8,-1.2,1],[7.4,.6,0],[3.8,3.6,0],[-7.8,3.4,1]].forEach(p=>{busch(p[0],p[1],.95,p[2]);R.k(p[0],p[1],.8)});
  [[-9,-3.4,.9],[8.8,-4.4,.85]].forEach(p=>{const q=R.P(p[0],p[1]);hasel(q[0],q[1],p[2])});
  (function(){const q=R.P(6.4,6.2);stumpf(q[0],q[1],1.1);for(let i=0;i<7;i++){const a=i*.9;const p=R.P(6.4+Math.cos(a)*1.1,6.2+Math.sin(a)*1.1);pilz(p[0],p[1],1+(i%3)*.3,i%3)}})();
  for(let i=0;i<40;i++){const a=rnd()*6.283,q=4+rnd()*6.6,lx=Math.sin(a)*q,lz=Math.cos(a)*q;if(lz<-1.6||(Math.abs(lx)<3&&lz>4))continue;const p=R.P(lx,lz);if(wegAbstand(p[0],p[1])<.6)continue;if(i%3===0)blumeI(p[0],p[1],i%6);else if(i%3===1)farn(p[0],p[1],.9);else{inst('blm',p[0],.15,p[1],.22,.2,.22,0x6aaa4a);inst('blm',p[0],.32,p[1],.08,.08,.08,0xf2f2f2)}}
  /* Sammlerinnen und Sammler mit Körben, Kinder */
  (function(){const m=szR(R,-5.6,.6,ezSieh(-5.6,.6,-6.4,-1.4),1,{korb:1});ezArm(m,'ar',1.2,.3,1.8,0);m.g.rotation.x=.15;
    const m2=szR(R,0,-1.4,Math.PI,2,{});bewegt(m2.ar,t=>{const u=Math.sin(t*1.4);m2.ar.rotation.x=-2.5-u*.2;m2.al.rotation.x=-2.3+u*.2});korbS(g,1,0,-.6,0xb08040,.9);R.k(1,-.6,.42);
    const m3=szR(R,5.0,.4,ezSieh(5,.4,5.8,-1.2),3,{sitzt:1});ezArm(m3,'ar',1.1,.3,2.4,1);korbS(g,4.2,0,.2,0x3a3a8a,.8);R.k(4.2,.2,.4);
    const k=szR(R,6.8,2.2,ezSieh(6.8,2.2,7.4,.6),4,{});bewegt(k.ar,t=>{const u=(Math.sin(t*1.6)+1)/2;k.ar.rotation.x=-.6-u*1.9;k.ar.rotation.z=u*.5});
    const k2=szR(R,-2.6,2.6,-.6,9,{s:1,st:'zoepfe'});k2.al.rotation.x=-1.4;k2.ar.rotation.x=-1.4;korbS(grp(0,-.85,.4,k2.ar),0,0,0,0xd8302a,.6);
    const m4=szR(R,-8.4,1.2,ezSieh(-8.4,1.2,-9,-3.4),0,{sitzt:1,hr:0xd8d4cc});ezArm(m4,'ar',.6,.35,2,2);inHand(m4,0x7a5230,.9,.06);for(let i=0;i<4;i++)R.i('sph',-8.6+i*.3,.1,2.3,.12,.06,.1,0xa8743f,i)})();
  /* Fell mit gesammelten Nüssen, Pilzen und Kräutern zum Trocknen */
  (function(){ezFell(R,2.6,6.2,2,1.4,FELL[3],-.2);for(let i=0;i<14;i++)R.i('sph',1.9+(i%5)*.35,.17,5.8+Math.floor(i/5)*.35,.09,.07,.09,[0xa8743f,0xe8c050,0x6aaa4a][Math.floor(i/5)],i)})();
  /* Schmetterlinge und Bienen über den Sträuchern */
  [[-4,-1,0xf2a830],[5,0,0xf2f2f2],[0,3,0x6a8ae0]].forEach((p,i)=>{const q=R.P(p[0],p[1]);falter(q[0],q[1],1.6,1.6,i*2,p[2])});
  (function(){const q=R.P(-5.6,-1.2);biene(q[0],q[1],1.1,1.1,0);const q2=R.P(6.6,-.4);biene(q2[0],q2[1],1,1.2,2,true)})()}

function etappeEiszeit(){ortMammutHuetten();ortFelsdach();ortFeuerplatz();ortGerberei();ortSchnitzplatz();ortRentierfurt();ortWildpferde();ortSammelhang()}
/* ---------- Teil erfindung.js ---------- */
/* ==================== Gebiet Neue Erfindungen (späte Jungsteinzeit, Übergang zur Kupferzeit), Kürzel ef ==================== */
/* Orte: Salzsiederei an der Solequelle, Rad-und-Wagen-Werkstatt, Kupfer-Schmelzplatz, Steinkreis mit Sonnenkalender, Gletscherpass mit Fundstelle */
const EF_KUPFER=0xd8783a,EF_ERZ=[0x2f9a7a,0x3aa88a,0x4ab89a,0x2a7a62],EF_SALZ=0xf6f4ee,EF_SCHNEE=0xf4f8fc,EF_EIS=0xcfe6f2,EF_RINDE=0x6e5640,EF_TON=0xc0784a,EF_KOHLE=0x2a2624;
const EF_GM={};
/* leuchtendes Material (Glut, Flammen) */
function efLeucht(c){return EF_GM[c]||(EF_GM[c]=new THREE.MeshBasicMaterial({color:c}))}
function efGlut(geo,c,x,y,z,sx,sy,sz,par){const m=new THREE.Mesh(geo,efLeucht(c));m.position.set(x,y,z);m.scale.set(sx,sy,sz);par.add(m);return m}
/* flackernde Flammen in einer Reihe (lokale Punkte [x,y,z]); Gruppe wird bewegt */
function efFlammen(par,x,z,pts,s){const f=grp(x,0,z,par);const L=pts.map((p,i)=>({m:efGlut(gCone,i%3?0xff9a2a:(i%2?0xffd040:0xff5a1a),p[0],p[1],p[2],.2*s,.5*s,.2*s,f),y:p[1],h:.5*s,w:.2*s}));
  bewegt(f,t=>{L.forEach((q,i)=>{const k=1+Math.sin(t*9+i*2.1)*.2+Math.sin(t*15+i)*.08;q.m.scale.set(q.w*(2-k),q.h*k,q.w*(2-k));q.m.position.y=q.y+q.h*(k-1)/2})});return f}
/* liegender Holzstoß aus Stämmen (lokal, mit Hindernis) */
function efHolz(R,lx,lz,ry,n){const h=grp(lx,0,lz,R.g);h.rotation.y=ry||0;n=n||4;for(let i=0;i<n;i++)for(let j=0;j<n+1-i;j++){const c=cyl(.22,2,i%2?0x9a6a3a:0x8a5a32,0,.24+i*.4,-(n-i)*.22+j*.44,h,true);c.rotation.z=Math.PI/2;if(j===0||j===n-i)cyl(.18,.03,0xd8b880,1.01,.24+i*.4,-(n-i)*.22+j*.44,h).rotation.z=Math.PI/2}R.kasten(lx,lz,2.2,n*.5+.4,ry||0);return h}
/* Kupferbeil (Werkzeug): Holzstiel mit Klinge aus Kupfer, liegend oder in einer Gruppe */
function efBeil(par,x,y,z,ry,s,liegt){s=s||1;const g=grp(x,y,z,par);g.rotation.y=ry||0;if(liegt)g.rotation.z=Math.PI/2;box(.07*s,.8*s,.07*s,0x8a6038,0,0,0,g);box(.06*s,.18*s,.28*s,EF_KUPFER,0,.36*s,.12*s,g);return g}
/* Figur, die auf einer Bahn hin und her geht (lokale Punkte im Ort); Rückgabe: Figur */
function efGeher(R,pts,off,o,v,ph,mit){const B=pendel(pts,off),w=grp(0,0,0,R.g),m=szFig(0,0,Math.PI/2,o,w);if(mit)mit(m,w);
  bewegt(w,t=>{const p=B.at(t*v+ph*B.L);w.position.set(p[0],0,p[1]);w.rotation.y=Math.atan2(-p[3],p[2]);const q=Math.sin(t*6*v+ph*9)*.6;m.bl.rotation.x=q;m.br.rotation.x=-q});return m}
/* Rind mit Hörnern (Ochse), schaut nach +x */
const efRind=automerge(function(par,f){f=f||0x9a6a42;return vier(par,{f:f,w:0xe8dcc8,d:0x2a2018,sc:0xd8c0a8,hf:f,h:1.35,bl:1.1,bh:.52,bw:.44,lr:.11,bauch:1,na:.25,nl:.38,nr:.26,hr:.3,hl:1.5,ht:.3,gr:0,oh:.6,tr:.08,tl:1.6,tw:2,
  x:(g,kh)=>{[-1,1].forEach(z=>{const h=cone(.06,.5,0xeee2c8,.05,.34,z*.3,kh);h.rotation.x=z*1.25});sph(.2,0xe8dcc8,.25,.1,0,kh,1,.8,1)}})});
/* Steinbock: kräftige, nach hinten gebogene Hörner */
const efSteinbock=automerge(function(par,jung){const s=jung?.6:1;return vier(par,{f:0x8a7a62,w:0xd8ccb4,d:0x2a2018,sc:0xc8bca4,lf:0x6a5a48,h:1.0,bl:.75,bh:.38,bw:.3,lr:.07,bauch:1,na:.7,nl:.45,nr:.15,hr:.2,hl:1.5,ht:.3,gr:.5,oh:.8,tr:.08,tl:1,tw:4,
  x:(g,kh)=>{[-1,1].forEach(z=>{const t=new THREE.Mesh(new THREE.TorusGeometry(.32*s,.05*s,5,10,Math.PI*.85),mat(0x5a4a3a));t.position.set(-.3*s,.16,z*.08);kh.add(t)});sph(.07,0x5a4a3a,.3,-.32,0,kh,.6,1.6,.6)}})});
/* Murmeltier: rundlich, kurze Beine */
const efMurmel=automerge(function(par){return vier(par,{f:0x9a7a52,w:0xc8b08a,d:0x2a2018,sc:0xc8b08a,h:.34,bl:.42,bh:.26,bw:.24,lr:.06,bauch:1,na:.6,nl:.1,nr:.15,hr:.16,hl:1.25,ht:.2,gr:.3,oh:.5,tr:.07,tl:2.4,tw:2})});

/* ---------- Salzsiederei an der Solequelle ---------- */
function ortSalzsiederei(){const R=rahmen('Salzsiederei an der Solequelle'),g=R.g;
  R.sch(0,0,11.8,0xb8a27c,.08);R.sch(10.4,9.2,3.4,0xb8a27c,.1);
  /* Siedegraben: langes Feuer, darüber Tongefäße auf Lehmstützen, in den Gefäßen kocht die Sole, oben bleibt Salz */
  box(9.4,.04,2.6,0x6a5a48,3,.1,-2.6,g);box(8,.05,1.2,0x2a1d14,3,.13,-2.6,g);
  for(let i=0;i<15;i++)R.i('sph',-.6+i*.52,.16,-2.6+((i*7)%3-1)*.28,.2,.08,.2,i%2?0xe0601a:0xf08a2a);
  for(let i=0;i<16;i++)[-1,1].forEach(s=>R.i('sph',-1.1+i*.55,.2,-2.6+s*.78,.28,.2,.24,[0x8a8478,0x9a948a,0xa8a296][(i+s+2)%3]));
  for(let i=0;i<8;i++)[-2.95,-2.25].forEach((z,k)=>{const x=-.4+i*.9+k*.3;R.i('cyl',x,.45,z,.09,.7,.09,LEHM);R.i('cyl',x,.98,z,.23,.36,.23,i%3?EF_TON:0xb06a3a);R.i('cyl',x,1.17,z,.18,.03,.18,EF_SALZ)});
  efFlammen(g,3,-2.6,[[-3.4,.3,.1],[-2.3,.35,-.15],[-1.2,.3,.12],[0,.35,-.1],[1.2,.3,.12],[2.3,.35,-.12],[3.4,.3,.1]],1);
  [[.8,1.3,-2.6],[3.6,1.3,-2.3],[6,1.3,-2.8]].forEach(p=>rauch(g,p[0],p[1],p[2]));
  [[7.4,-2.4,.2],[7.6,-2.9,-.2]].forEach(p=>{const c=cyl(.14,1.8,0x8a5a32,p[0],.22,p[1],g,true);c.rotation.z=Math.PI/2;c.rotation.y=p[2]});
  R.kasten(3,-2.6,8.8,1.9);
  /* Feuerhüterin schiebt Holz nach, Sieder schöpft Sole in die Gefäße */
  (function(){const m=szR(R,2.4,-.8,Math.PI,1);inHand(m,0x7a5a3a,1.6,.07);armSchwung(m,'ar',.9,.3,2.2,0)})();
  (function(){const m=szR(R,4.8,-4.4,0,2);const h=inHand(m,0x8a6038,.7,.05);gefaess(h,0,-.75,.12,.35,EF_TON);armSchwung(m,'ar',1.2,.35,1.6,1);gefaess(g,6,-4.6,0,.9,EF_TON);R.k(6,-4.6,.4)})();
  /* Salzhütte: offenes Reetdach, Flechtwand, Bretter voller Salzkuchen, Körbe zum Tragen */
  (function(){const h=grp(-5.2,0,-6.6,g);[[-3,-1.6],[0,-1.6],[3,-1.6],[-3,1.6],[0,1.6],[3,1.6]].forEach(p=>{cyl(.13,2.5,0x6a4a32,p[0],1.25,p[1],h,true);R.k(-5.2+p[0],-6.6+p[1],.2)});
    giebel(h,6.4,3.6,2.5,REET,0x8a6038,.62);box(6.2,1.6,.12,0x8a6a3a,0,.8,-1.7,h);for(let k=0;k<4;k++)box(6.2,.06,.14,k%2?0x9a7a4a:0x7a5a32,0,.3+k*.4,-1.62,h);
    [.9,1.7].forEach(y=>{box(5.6,.08,.8,HOLZ,0,y,-1.1,h);[-2.6,0,2.6].forEach(x=>box(.08,y,.08,HOLZD,x,y/2,-.75,h))});R.linie(-8.3,-8.3,-2.1,-8.3,.2);R.kasten(-5.2,-7.7,5.8,1);
    for(let i=0;i<10;i++)[.98,1.78].forEach((y,k)=>R.i('con',-7.6+i*.52,y+.15,-7.7+((i+k)%2)*.25,.17,.3,.17,EF_SALZ));
    [[-7.4,-5.6],[-6.6,-5.2],[-3.2,-5.4]].forEach(p=>korbS(g,p[0],0,p[1],EF_SALZ,1.1));R.k(-7,-5.4,1);R.k(-3.2,-5.4,.5);
    const m=szR(R,-5,-5.4,0,3,{sitzt:1});m.al.rotation.x=-1;bewegt(m.ar,t=>{m.ar.rotation.x=-1-Math.sin(t*2.6)*.4});korbS(g,-5,0,-4.2,EF_SALZ,.9)})();
  /* Kühlgraben: ausgekühlte Gefäße; eine Salzsiederin schlägt sie auf, dahinter der Scherbenhaufen */
  (function(){box(1.3,.05,5,0x5a5a58,-6.4,.11,2,g);for(let i=0;i<6;i++)[-6.75,-6.05].forEach((x,k)=>{const z=-.2+i*.85+k*.25;R.i('cyl',x,.4,z,.09,.6,.09,LEHM);if(i<4){R.i('cyl',x,.88,z,.23,.36,.23,EF_TON);R.i('cyl',x,1.07,z,.18,.03,.18,EF_SALZ)}});R.kasten(-6.4,2,1.6,5.4);
    box(.9,.4,.8,STEIN,-5.3,.2,5.3,g,true);R.k(-5.3,5.3,.6);box(.32,.3,.32,EF_SALZ,-5.3,.55,5.3,g);
    const m=szR(R,-4.2,5.3,-Math.PI/2,0,{sitzt:1});const h=inHand(m,STEIN,.05,.05);sph(.16,0x8a8478,0,-.1,.1,h);armSchwung(m,'ar',.9,.5,5,0);
    for(let i=0;i<6;i++)R.i('con',-3.8+(i%3)*.35,.15,6.4+Math.floor(i/3)*.35,.16,.3,.16,EF_SALZ);
    sph(1.2,0xa8603a,-9.2,0,4.4,g,1.1,.55,1).castShadow=true;R.k(-9.2,4.4,1.3);for(let i=0;i<22;i++){const a=i*2.4,r=.5+(i%5)*.25;R.i('box',-9.2+Math.cos(a)*r,.45+((i*3)%4)*.06,4.4+Math.sin(a)*r,.3,.06,.22,i%2?EF_TON:0xa86040,i)}})();
  /* Solebecken aus Holz: Trägerinnen holen Sole an der Quelle, eine schöpft am Ufer */
  (function(){const t=grp(6.6,0,4.2,g);box(2.6,.6,1.1,HOLZD,0,.3,0,t,true);box(2.3,.06,.8,0xa8cdd8,0,.58,0,t);R.kasten(6.6,4.2,2.7,1.2);
    efGeher(R,[[7.2,5.7],[9.4,7.3],[11.3,8.3]],.55,szo(4,{s:1.3}),.9,0,m=>{gefaess(m.kopf,0,.42,0,.8,EF_TON);m.ar.rotation.x=-2.8;m.ar.rotation.z=-.3});
    const m=szR(R,12.1,9.6,1.27,0,{sitzt:1,lang:1});const h=inHand(m,0x8a6038,.05,.05);gefaess(h,0,-.25,.15,.55,EF_TON);armSchwung(m,'ar',1.1,.45,1.3,0);
    [[10.6,10.8],[11.6,8],[9.2,10.2]].forEach((p,i)=>R.i('sph',p[0],.08,p[1],.5,.12,.42,[0x9a948a,0x8a8478,0xa8a296][i]))})();
  /* Kind trägt einen Korb mit Salz zwischen Hütte und Graben */
  efGeher(R,[[-2.6,-4],[-2,-1],[-1.2,1.6]],.4,szo(4,{korb:1,s:1}),.8,.3);
  /* Vorrat: Stapel neuer Tongefäße, Holzstoß, Lehmgrube zum Formen */
  for(let i=0;i<9;i++)R.i('con',8.6+(i%3)*.5,.25+Math.floor(i/3)*.02,-.6+Math.floor(i/3)*.5,.22,.45,.22,i%2?EF_TON:0xb87a4a);R.k(9.1,-.1,1);
  efHolz(R,9,-4.8,.4,4);
  R.sch(-5.4,8.6,1.3,0x9a7a52,.12);sph(.6,LEHM,-5.6,.1,9.4,g,1.2,.5,1);R.k(-5.4,8.8,1.3);
  [[-10.6,-2],[10.4,-8.2],[-10.2,8.2],[-9,-9.6],[5,10.6]].forEach((p,i)=>{const q=R.P(p[0],p[1]);busch(q[0],q[1],.8+(i%2)*.25)});
  for(let i=0;i<14;i++){const a=i/14*6.283;if(Math.abs(Math.sin(a)-1)<.3)continue;const q=R.P(Math.cos(a)*11.4,Math.sin(a)*11.4);blumeI(q[0],q[1],i%6)}}

/* ---------- Rad-und-Wagen-Werkstatt ---------- */
function ortRadWerkstatt(){const R=rahmen('Rad-und-Wagen-Werkstatt'),g=R.g;
  R.sch(0,0,11.8,0xc4ac80,.08);
  /* Werkstatt: Dach aus Rinde auf Pfosten, Flechtwand hinten, zwei Werkbänke mit Brettern und Dechseln */
  (function(){const h=grp(0,0,-8.8,g);[-5.8,-1.9,1.9,5.8].forEach(x=>[-1.6,1.6].forEach(z=>{cyl(.14,2.5,0x6a4a32,x,1.25,z,h,true);R.k(x,-8.8+z,.2)}));
    giebel(h,12,3.6,2.5,EF_RINDE,HOLZ,.5);box(11.8,1.4,.12,0x8a6a3a,0,.7,-1.7,h);R.linie(-5.9,-10.5,5.9,-10.5,.2);
    [[-3,.2],[2.8,.2]].forEach((p,k)=>{const t=tischL(h,p[0],p[1],3,1,HOLZ,0);R.kasten(p[0],-8.8+p[1],3,1);box(2.2,.1,.6,0xc8a070,0,1.06,0,t);box(.6,.12,.12,0x6a4a32,1,1.12,.3,t);box(.1,.1,.25,FLINT,1.3,1.14,.3,t)});
    [[-5,-1.2],[5,-1.2]].forEach(p=>{for(let i=0;i<3;i++){const r=cyl(.6,.1,0xb88a5a,p[0]+(i-1)*.15,.6,p[1]+i*.12,h);r.rotation.x=Math.PI/2-.25}})})();
  [[-3,-7.1],[2.8,-7.1]].forEach((p,i)=>{const m=szR(R,p[0],p[1],Math.PI,i+1);inHand(m,FLINT,.2,.12);armSchwung(m,'ar',1.1,.35,3+i,i)});
  /* Arbeitsschritte vom Stamm zum Rad: Stamm, gespaltene Bohlen, Bohlen mit Querleisten, rund geschnittene Scheibe, fertiges Rad auf der Achse */
  (function(){const X=-8.2;
    const st=cyl(.42,2.1,0x7a5a3a,X,.42,-4.6,g,true);st.rotation.z=Math.PI/2;[-1,1].forEach(s=>cyl(.38,.03,0xd8b880,X+s*1.06,.42,-4.6,g).rotation.z=Math.PI/2);
    for(let i=0;i<3;i++)box(1.8,.1,.42,0xc8a070,X+(i-1)*.15,.14+i*.1,-2.3+(i-1)*.5,g,true).rotation.y=(i-1)*.15;
    for(let i=0;i<3;i++)box(1.5,.1,.46,0xc8a070,X,.15,-.48+i*.48,g,true);[-.45,.45].forEach(x=>box(.12,.08,1.45,0x9a6a3a,X+x,.24,0,g));
    const d=cyl(.72,.1,0xc8a070,X,.15,2.2,g,true);[-.24,.24].forEach(z=>box(1.4,.02,.03,0x8a6a42,X,.21,2.2+z,g));[-.35,.35].forEach(x=>box(.1,.06,1.3,0x9a6a3a,X+x,.23,2.2,g));
    const r=grp(X,.85,4.4,g);const sc=cyl(.72,.12,0xc09060,0,0,0,r,true);sc.rotation.z=Math.PI/2;const nb=cyl(.16,.34,0x8a6038,0,0,0,r);nb.rotation.z=Math.PI/2;const ax=cyl(.07,1.6,0x7a5230,0,0,0,r);ax.rotation.z=Math.PI/2;[-.25,.25].forEach(z=>box(.14,1.3,.03,0x8a6a42,0,0,z,r));
    [-.75,.75].forEach(x=>box(.3,.45,.4,STEIN,X+x,.22,4.4,g));
    [-4.6,-2.3,0,2.2,4.4].forEach(z=>R.k(X,z,1.05));
    for(let i=0;i<40;i++){const a=i*2.39,rr=1.2+(i%7)*.32;R.i('box',X+2+Math.cos(a)*rr*.7,.12,Math.sin(a)*rr*2.2,.22,.04,.12,i%3?0xe0c490:0xc8a070,i)}
    const m1=szR(R,-6.6,-2.3,-Math.PI/2,3,{sitzt:1});const h1=inHand(m1,STEIN,.05,.05);sph(.15,0x8a8478,0,-.1,.1,h1);armSchwung(m1,'ar',.9,.5,4,0);box(.08,.25,.3,FLINT,-7.6,.35,-2.2,g);
    const m2=szR(R,-6.6,2.2,-Math.PI/2,0,{sitzt:1});inHand(m2,FLINT,.16,.1);armSchwung(m2,'ar',1.2,.3,2.4,1)})();
  /* Ochsenkarren mit zwei Rindern fährt eine kleine Runde, die Räder drehen sich; in der Mitte Achsen auf Böcken */
  (function(){const C=[2.4,-.2],P=[];for(let i=0;i<48;i++){const a=-i/48*6.283;P.push([C[0]+Math.cos(a)*6,C[1]+Math.sin(a)*3.7])}const B=bahn(P);
    const w=grp(0,0,0,g),wz=grp(0,0,0,w),k=grp(0,0,0,wz);wz.scale.setScalar(1.35);box(2.6,.14,1.5,HOLZ,-1.6,1.0,0,k,true);[-1,1].forEach(s=>{box(2.6,.35,.08,HOLZD,-1.6,1.25,s*.72,k);box(.08,.35,1.5,HOLZD,-1.6+s*1.26,1.25,0,k)});
    const ax=cyl(.07,2.1,0x7a5230,-1.6,.6,0,k);ax.rotation.x=Math.PI/2;const db=box(3.8,.12,.12,HOLZD,1.4,1.12,0,k);db.rotation.z=.08;box(.18,.16,1.9,HOLZD,3.5,1.62,0,k);
    korbS(k,-2.2,1.07,-.3,0x8a5a32,.9);korbS(k,-1.3,1.07,.3,EF_SALZ,.9);sph(.4,0xd8c090,-1.1,1.4,-.35,k,1.2,.8,.8);
    const RAD=[-1,1].map(s=>{const wg=grp(-1.6,.6,s*.92,wz);const d=cyl(.6,.12,0xc09060,0,0,0,wg,true);d.rotation.x=Math.PI/2;const n=cyl(.15,.3,0x8a6038,0,0,0,wg);n.rotation.x=Math.PI/2;[-.2,.2].forEach(x=>box(.03,1.15,.14,0x8a6a42,x,0,0,wg));box(.95,.1,.15,0x9a6a3a,0,.3,0,wg);return wg});
    const O=[-1,1].map(s=>{const o=efRind(wz,s>0?0x9a6a42:0x7a5a3a);o.position.set(2.6,0,s*.64);leben(o);return o});
    const m=szFig(3.4,2.2,Math.PI/2,szo(2,{}),w);inHand(m,0x7a5a3a,1.4,.05);m.ar.rotation.x=-.6;
    bewegt(w,t=>{const u=t*.8,p=B.at(u);w.position.set(p[0],0,p[1]);w.rotation.y=Math.atan2(-p[3],p[2]);RAD.forEach(r=>{r.rotation.z=-u/.81});const q=Math.sin(t*4)*.5;m.bl.rotation.x=q;m.br.rotation.x=-q});
    [-.6,.6].forEach(x=>{[-.5,.5].forEach(z=>{const b=box(.1,.8,.1,HOLZD,C[0]+x,.4,C[1]+z,g);b.rotation.x=z*.3})});for(let i=0;i<3;i++){const a=cyl(.08,2.2,0x8a6038,C[0],.85+(i===2?.15:0),C[1]-.15+(i%2)*.3-(i===2?.15:0),g,true);a.rotation.z=Math.PI/2}R.kasten(C[0],C[1],2.4,1.2)})();
  /* Kind rollt ein Rad mit einem Stock */
  (function(){const B=pendel([[-4.4,5],[-4.6,7.4],[-4.2,9.4]],.3),w=grp(0,0,0,g),m=szFig(0,0,Math.PI/2,szo(4,{s:1}),w);const s=inHand(m,0x7a5a3a,.9,.04);s.rotation.x=-.6;m.ar.rotation.x=-.7;
    const r=grp(.95,.42,0,w),d=cyl(.42,.08,0xc09060,0,0,0,r);d.rotation.x=Math.PI/2;box(.02,.8,.09,0x8a6a42,0,0,0,r);
    bewegt(w,t=>{const u=t*1.1,p=B.at(u);w.position.set(p[0],0,p[1]);w.rotation.y=Math.atan2(-p[3],p[2]);r.rotation.z=-u/.42;const q=Math.sin(t*7)*.6;m.bl.rotation.x=q;m.br.rotation.x=-q})})();
  /* vorn: Stammholz, Arbeitsbock mit Brett, Hackklotz, Körbe mit Holznägeln, Rindenbündel, Späne; am Rand Farn und Gras */
  efHolz(R,-8.6,7.4,.3,3);
  (function(){const b=grp(5.4,0,8.4,g);b.rotation.y=.25;[-.8,.8].forEach(x=>[-.3,.3].forEach(z=>{const l=box(.1,.9,.1,HOLZD,x,.42,z,b);l.rotation.z=x>0?-.15:.15}));box(2.4,.12,.55,0xc8a070,0,.9,0,b,true);box(.5,.1,.5,0xc8a070,.4,1.01,0,b);R.kasten(5.4,8.4,2.4,.9,.25);
    const m=szR(R,5.6,9.6,Math.PI+.25,3);inHand(m,FLINT,.2,.12);armSchwung(m,'ar',1.1,.35,3.4,2)})();
  (function(){const k=cyl(.5,.7,0x7a5a3a,9.4,.35,3.8,g,true);cyl(.46,.04,0xd8b880,9.4,.72,3.8,g);const a=efBeil(g,9.4,1.05,3.8,.4,.9);a.rotation.z=.5;R.k(9.4,3.8,.6);for(let i=0;i<5;i++)box(.6,.12,.12,0xc8a070,8.8+(i%3)*.35,.08,4.8+Math.floor(i/3)*.3,g).rotation.y=i})();
  [[-6.6,9.8,0x8a6038],[8.4,6.6,0xc8a070]].forEach(p=>{korbS(g,p[0],0,p[1],p[2],1);R.k(p[0],p[1],.5)});
  for(let i=0;i<3;i++){const r=box(1.6,.18,.4,EF_RINDE,-9.6+i*.2,.1+i*.18,3.2+i*.15,g);r.rotation.y=.5+i*.2}R.k(-9.4,3.4,1);
  for(let i=0;i<70;i++){const a=i*2.39,rr=3+(i%11)*.75,x=Math.cos(a)*rr,z=Math.sin(a)*rr;if(z<5&&z>-6.2&&x>-4&&x<9)continue;R.i('box',x,.1,z,.24,.04,.13,i%3?0xe0c490:0xc8a070,i)}
  for(let i=0;i<40;i++){const a=i/40*6.283;if(Math.abs(Math.sin(a)-1)<.25)continue;const r=10.8+(i%3)*.4;R.i(i%2?'con':'blm',Math.cos(a)*r,i%2?.3:.18,Math.sin(a)*r,i%2?.1:.5,i%2?.6:.15,i%2?.1:.2,i%2?0x4aa040:0x3f9a3a,a)}
  /* fertige Räder und Bretter als Vorrat, ältere Frau schaut dem Karren zu */
  [[6.8,-7.6],[7.6,-7.3],[8.4,-7]].forEach((p,i)=>{const r=cyl(.6,.12,0xc09060,p[0],.6,p[1],g,true);r.rotation.x=Math.PI/2-.3;R.k(p[0],p[1],.5)});
  (function(){for(let i=0;i<6;i++)box(2.4,.12,.45,i%2?0xc8a070:0xb89060,9.6,.08+i*.13,-1.8+(i%2)*.1,g,true).rotation.y=Math.PI/2;R.kasten(9.6,-1.8,.8,2.6)})();
  (function(){const m=szR(R,7.6,6,Math.PI*1.1,1,{hr:0xa8a49e,lang:false});inHand(m,0x6a4a32,1.4,.06)})();
  [[-10.4,-4],[10.6,4.6],[9.8,-8.2],[-9.6,7.6],[-6,-10.2]].forEach((p,i)=>{const q=R.P(p[0],p[1]);busch(q[0],q[1],.8+(i%2)*.25)});
  for(let i=0;i<14;i++){const a=i/14*6.283;if(Math.abs(Math.sin(a)-1)<.3)continue;const q=R.P(Math.cos(a)*11.4,Math.sin(a)*11.4);blumeI(q[0],q[1],(i+2)%6)}}

/* ---------- Kupfer-Schmelzplatz ---------- */
function ortKupferplatz(){const R=rahmen('Kupfer-Schmelzplatz'),g=R.g;
  R.sch(0,0,10.8,0xb09874,.08);R.sch(0,-1.8,3.4,0x6a5a48,.1);
  /* kleiner Lehmofen mit Glut; drei Menschen knien und blasen mit Blasrohren Luft hinein */
  (function(){const O=[0,-1.8];for(let i=0;i<12;i++){const a=i/12*6.283;R.i('sph',Math.cos(a)*1.3,.2,O[1]+Math.sin(a)*1.3,.34,.24,.3,[0x8a8478,0x9a948a,0xa8a296][i%3])}
    sph(1.15,0xa8784a,0,.55,O[1],g,1,.85,1).castShadow=true;cyl(.36,.55,0x9a6a40,0,1.5,O[1],g);cyl(.26,.05,0x1a1410,0,1.78,O[1],g);sph(.4,0x1a1410,0,.38,O[1]+.98,g,1,.9,.4);
    const gl=grp(0,0,0,g),a=efGlut(gSph,0xff8a2a,0,.38,O[1]+1.0,.3,.26,.12,gl),b=efGlut(gCyl,0xffb040,0,1.8,O[1],.2,.02,.2,gl);bewegt(gl,t=>{const k=.85+Math.abs(Math.sin(t*3))*.3;a.scale.set(.3*k,.26*k,.12);b.scale.set(.2*k,.02,.2*k)});
    rauch(g,0,1.9,O[1]);R.k(0,O[1],1.3);
    [[-2.2,-1.6],[2.2,-1.6],[0,-4]].forEach((p,i)=>{const m=szR(R,p[0],p[1],Math.atan2(O[0]-p[0],O[1]-p[1]),i+1,{sitzt:1});m.al.rotation.x=-1.25;m.ar.rotation.x=-1.25;
      const pg=grp(0,-.14,.48,m.kopf);const r=cyl(.03,.95,0x9a7a4a,0,0,.47,pg);r.rotation.x=Math.PI/2;const d=cyl(.06,.14,LEHM,0,0,.95,pg);d.rotation.x=Math.PI/2;pg.rotation.x=.04;
      bewegt(m.kopf,t=>{m.kopf.rotation.x=Math.sin(t*3+i*1.3)*.07})})})();
  /* Schutzdach mit Gussformen aus Stein; eine Gießerin hält den Tiegel mit einer Zange aus frischem Holz */
  (function(){[[-2.8,-5.4,3.8],[2.8,-5.4,3.8],[-2.8,-7.6,3.2],[2.8,-7.6,3.2]].forEach(p=>{cyl(.11,p[2],0x6a4a32,p[0],p[2]/2,p[1],g,true);R.k(p[0],p[1],.2)});const d=box(6.4,.12,2.8,EF_RINDE,0,3.5,-6.5,g,true);d.rotation.x=.27;
    box(3.2,.5,1.2,STEIN,0,.25,-6.6,g,true);R.kasten(0,-6.6,3.4,1.4);
    for(let i=0;i<4;i++){const x=-1.2+i*.8;box(.6,.16,.36,0x8a8478,x,.58,-6.6,g);if(i===1){efGlut(gBox,0xff8a2a,x,.67,-6.6,.36,.02,.14,g);efGlut(gBox,0xff8a2a,x+.2,.67,-6.6,.1,.02,.22,g)}else{box(.36,.02,.14,EF_KUPFER,x,.67,-6.6,g);box(.1,.02,.22,EF_KUPFER,x+.2,.67,-6.6,g)}}
    const m=szR(R,1.4,-5,Math.PI+.4,2,{lang:1});m.al.rotation.x=-1.2;m.ar.rotation.x=-1.2;const z=grp(0,-.75,.1,m.ar);[-.06,.06].forEach(x=>{const c=cyl(.025,.9,0x5a8a3a,x,0,.4,z);c.rotation.x=Math.PI/2});const tg=grp(0,0,.85,z);cyl(.16,.2,0x8a6a4a,0,0,0,tg);efGlut(gCyl,0xffa030,0,.11,0,.13,.02,.13,tg);
    bewegt(m.ar,t=>{m.ar.rotation.x=-1.2-Math.max(0,Math.sin(t*.8))*.3})})();
  /* Kupfererz: grüne Brocken auf einem Haufen und in Körben; ein Mann zerkleinert sie auf dem Mahlstein */
  (function(){sph(1.3,0x5a7a62,-6.2,0,-1.6,g,1,.45,1).castShadow=true;for(let i=0;i<26;i++){const a=i*2.4,r=(i%6)*.2;R.i('sph',-6.2+Math.cos(a)*r,.45-r*.25+(i%3)*.05,-1.6+Math.sin(a)*r,.2+(i%3)*.07,.17,.2,EF_ERZ[i%4],i)}R.k(-6.2,-1.6,1.4);
    [[-4.4,-3.8],[-5.2,-4.6]].forEach(p=>korbS(g,p[0],0,p[1],EF_ERZ[1],1));R.k(-4.8,-4.2,.9);
    box(1.2,.3,.9,STEIN,-6.6,.15,1.4,g,true);R.k(-6.6,1.4,.8);for(let i=0;i<6;i++)R.i('sph',-6.8+(i%3)*.25,.34,1.2+Math.floor(i/3)*.3,.1,.05,.1,EF_ERZ[i%4]);
    const m=szR(R,-5.4,1.4,-Math.PI/2,0,{sitzt:1});const h=inHand(m,STEIN,.05,.05);sph(.17,0x8a8478,0,-.12,.1,h);armSchwung(m,'ar',.9,.45,4.5,0)})();
  /* Holzkohle: Meiler mit Rauch, Haufen und Korb */
  (function(){sph(1.5,0x5a4a3a,6.2,.1,-2.6,g,1,.7,1).castShadow=true;for(let i=0;i<10;i++){const a=i*.63;R.i('sph',6.2+Math.cos(a)*1.1,.7,-2.6+Math.sin(a)*1.1,.28,.12,.28,0x6a8a4a)}rauch(g,6.2,1.2,-2.6);R.k(6.2,-2.6,1.6);
    for(let i=0;i<16;i++){const a=i*2.4,r=(i%5)*.18;R.i('sph',6.4+Math.cos(a)*r,.2+(4-i%5)*.05,.8+Math.sin(a)*r,.2,.14,.18,EF_KOHLE,i)}R.k(6.4,.8,1);korbS(g,7.6,0,1.8,EF_KOHLE,1);R.k(7.6,1.8,.5)})();
  /* Brennholz, Lehmbrocken für den Ofen, Wassergefäß zum Abkühlen */
  efHolz(R,7.6,-6.8,.5,3);for(let i=0;i<8;i++)R.i('box',-8.2+(i%4)*.5,.2+Math.floor(i/4)*.36,4.6+(i%2)*.1,.45,.34,.3,i%2?LEHM:0xa88458,i*.2);R.k(-7.5,4.6,1.2);
  gefaess(g,-1.7,0,4.8,1,EF_TON);R.k(-1.7,4.8,.45);for(let i=0;i<18;i++){const a=i*2.4,r=3+(i%6)*1.2;R.i('sph',Math.cos(a)*r,.06,Math.sin(a)*r-1,.14,.08,.12,i%4?0x8a8478:EF_ERZ[i%4])}
  /* Amboss-Stein: Ein Schmied klopft ein Kupferbeil zurecht */
  (function(){sph(.55,STEIN,-3,.3,4,g,1.2,.6,1);R.k(-3,4,.7);box(.12,.04,.32,EF_KUPFER,-3,.66,4,g);const m=szR(R,-3,5.2,Math.PI,3,{sitzt:1});const h=inHand(m,STEIN,.05,.05);sph(.15,0x8a8478,0,-.1,.1,h);armSchwung(m,'ar',.9,.5,5.5,.5)})();
  /* fertige Dinge aus Kupfer auf einem Fell: Beile, Ahlen, Spiralen als Schmuck; eine Ältere zeigt einem Kind ein Beil */
  (function(){const f=box(2.4,.04,1.6,FELL[1],5.4,.12,4.4,g);f.rotation.y=.2;for(let i=0;i<3;i++)efBeil(g,4.7+i*.55,.2,4.1,.3,.9,true);
    for(let i=0;i<3;i++){const t=new THREE.Mesh(new THREE.TorusGeometry(.12,.025,5,12),mat(EF_KUPFER));t.rotation.x=Math.PI/2;t.position.set(5.2+i*.35,.17,5);g.add(t)}
    for(let i=0;i<3;i++){const a=cyl(.02,.35,EF_KUPFER,6.2,.17,4.2+i*.2,g);a.rotation.z=Math.PI/2}for(let i=0;i<7;i++)R.i('sph',4.6+i*.18,.17,4.9,.05,.05,.05,i%2?EF_KUPFER:0xe8e0d0);R.k(5.4,4.4,1.1);
    const m=szR(R,7,5.8,-2.2,0,{hr:0xa8a49e});m.ar.rotation.x=-1.5;efBeil(grp(0,-.8,.1,m.ar),0,0,0,0,.9);szR(R,5.8,6.6,2.3,4,{s:1})})();
  [[-9.4,-5],[9.2,-6.4],[-9.6,5.6],[9.6,4.2]].forEach((p,i)=>{const q=R.P(p[0],p[1]);busch(q[0],q[1],.8+(i%2)*.2)});
  for(let i=0;i<12;i++){const a=i/12*6.283;if(Math.abs(Math.sin(a)-1)<.35)continue;const q=R.P(Math.cos(a)*10.4,Math.sin(a)*10.4);blumeI(q[0],q[1],(i+4)%6)}}

/* ---------- Steinkreis mit Sonnenkalender ---------- */
function ortSteinkreis(){const R=rahmen('Steinkreis mit Sonnenkalender'),g=R.g;
  R.sch(0,0,14.6,0x9cc068,.06);R.sch(0,0,9.4,0xc8b48a,.09);
  const nahe=(a,b,d)=>Math.abs(Math.atan2(Math.sin(a-b),Math.cos(a-b)))<d;
  /* Erdwall mit drei Lücken: Eingang, Morgentor (Sonnenaufgang) und Abendtor */
  const LUECK=[Math.PI/2,Math.PI,0];
  for(let i=0;i<80;i++){const a=i/80*6.283;if(LUECK.some(b=>nahe(a,b,.2)))continue;R.i('sph',Math.cos(a)*13.2,.1,Math.sin(a)*13.2,1.05,.6,1.05,i%2?0x86a856:0x7a9c4c,a);if(i%3===0)R.i('blm',Math.cos(a)*13.2,.68,Math.sin(a)*13.2,.14,.1,.14,BLF[i%6])}
  for(let i=0;i<64;i++){const a0=i/64*6.283,a1=(i+1)/64*6.283;if(LUECK.some(b=>nahe(a0,b,.22)||nahe(a1,b,.22)))continue;R.linie(Math.cos(a0)*13.2,Math.sin(a0)*13.2,Math.cos(a1)*13.2,Math.sin(a1)*13.2,.8)}
  /* Kreis aus Holzpfosten und Steinen im Wechsel */
  for(let i=0;i<24;i++){const a=i/24*6.283;if(LUECK.some(b=>nahe(a,b,.14)))continue;const x=Math.cos(a)*10,z=Math.sin(a)*10;
    if(i%2===0){cyl(.42,3.6,i%4?HOLZ:0x8a5a32,x,1.8,z,g,true);cyl(.43,.12,0x5a3a22,x,2.8,z,g);cone(.42,.5,0x9a7048,x,3.85,z,g);R.k(x,z,.5)}
    else{const s=sph(.7,[0x9a948a,0x8a8478,0xa8a296][i%3],x,.9,z,g,.9,1.45,.65);s.castShadow=true;s.rotation.y=-a;R.k(x,z,.65)}}
  /* Morgentor nach Osten mit Sonne, die sich langsam dreht; kleineres Abendtor gegenüber */
  (function(){[-1.6,1.6].forEach(z=>{cyl(.42,4.8,0x7a5230,-10,2.4,z,g,true);R.k(-10,z,.5)});box(.6,.5,4.2,0x6a4220,-10,4.95,0,g,true);
    const s=grp(-10,6,0,g);const d=cyl(.7,.14,0xf2b830,0,0,0,s);d.rotation.z=Math.PI/2;for(let i=0;i<10;i++){const b=i/10*6.283,r=box(.1,.38,.12,0xf2c840,0,Math.cos(b)*1.0,Math.sin(b)*1.0,s);r.rotation.x=b}bewegt(s,t=>{s.rotation.x=t*.25});
    [-1.3,1.3].forEach(z=>{cyl(.34,3.8,0x7a5230,10,1.9,z,g,true);R.k(10,z,.42)});box(.5,.4,3.2,0x6a4220,10,3.95,0,g,true);const e=cyl(.5,.12,0xe8703a,10,4.65,0,g);e.rotation.z=Math.PI/2})();
  /* Mitte: Stab auf runder Steinplatte; sein Schatten fällt auf eine Linie, Pflöcke merken sich die Schattenspitze */
  (function(){cyl(1.7,.16,0xb0a898,0,.1,0,g);cyl(.13,4.4,HOLZD,0,2.3,0,g,true);sph(.2,OCKER,0,4.55,0,g);R.k(0,0,1.75);
    const th=-.57,sl=grp(0,0,0,g);sl.rotation.y=th;box(3.9,.02,.18,0x4a4a40,3.65,.1,0,sl);
    for(let i=0;i<7;i++){const a=th+(i-3)*.28,x=Math.cos(a)*5.4,z=-Math.sin(a)*5.4;cyl(.07,.55,HOLZ,x,.36,z,g);sph(.1,[0xe0605a,0xffd45e,0x3b8fc4][i%3],x,.66,z,g);
      for(let k=1;k<5;k++)R.i('box',Math.cos(a)*(1.8+k*.85),.11,-Math.sin(a)*(1.8+k*.85),.3,.04,.22,0xa8a296,-a)}})();
  /* Der Älteste zeigt mit einem Stock auf den Schatten, eine Frau klopft einen neuen Pflock ein */
  (function(){const m=szR(R,3.4,3.9,-2.5,0,{sitzt:1,hr:0xe8e4dc,bart:1,bartf:0xe8e4dc});const h=inHand(m,0x7a5a3a,1.3,.04);h.rotation.x=-.3;bewegt(m.ar,t=>{m.ar.rotation.x=-1-Math.sin(t*.9)*.25});
    const a=.57,x=Math.cos(a)*6.1,z=-Math.sin(a)*6.1;const m2=szR(R,x,z,Math.atan2(-x,-z),3,{sitzt:1,lang:1});const h2=inHand(m2,STEIN,.05,.05);sph(.15,0x8a8478,0,-.1,.1,h2);armSchwung(m2,'ar',.9,.5,4,0);
    const px=Math.cos(a)*5.4,pz=-Math.sin(a)*5.4;cyl(.07,.3,HOLZ,px,.24,pz,g)})();
  /* Kinder gehen innen am Kreis entlang und zählen die Steine und Pfosten */
  (function(){const P=[];for(let i=0;i<48;i++){const a=i/48*6.283;P.push([Math.cos(a)*7.2,Math.sin(a)*7.2])}const B=bahn(P);
    for(let i=0;i<3;i++){const w=grp(0,0,0,g),m=szFig(0,0,Math.PI/2,szo(i*2+1,{s:1}),w);m.ar.rotation.x=-1.7;m.ar.rotation.y=0;if(i===1)m.al.rotation.x=-.6;
      bewegt(w,t=>{const p=B.at(t*.85+i*3.2);w.position.set(p[0],0,p[1]);w.rotation.y=Math.atan2(-p[3],p[2]);const q=Math.sin(t*5.5+i)*.6;m.bl.rotation.x=q;m.br.rotation.x=-q;m.ar.rotation.z=-.5-Math.sin(t*2+i)*.25})}})();
  /* zwei Menschen am Morgentor schauen nach Osten, wo die Sonne aufgeht */
  (function(){const m=szR(R,-8.9,2.3,-Math.PI/2+.2,2);m.al.rotation.x=-2.5;m.al.rotation.z=-.5;const m2=szR(R,-8.9,-2.4,-Math.PI/2-.2,4,{s:1});m2.ar.rotation.x=-1.6})();
  /* Bänke aus Stämmen für die Zuschauenden, Korb mit neuen Pflöcken */
  [[-6.3,-6.1,.8],[6.2,-6.5,-.8]].forEach(p=>{const q=R.P(p[0],p[1]);stammbank(q[0],q[1],R.ry+p[2])});korbS(g,4.2,0,-2.4,0x8a6038,1);R.k(4.2,-2.4,.5);for(let i=0;i<4;i++){const c=cyl(.05,.6,HOLZ,4+i*.15,.5,-2.4,g);c.rotation.z=.2}
  szR(R,-6.45,-6.25,.8,1,{sitzt:1,y:.76});
  /* Blumen und Gräser zwischen Wall und Kreis */
  for(let i=0;i<30;i++){const a=i*.83,r=11.2+(i%3)*.5;if(LUECK.some(b=>nahe(a,b,.25)))continue;R.i('con',Math.cos(a)*r,.3,Math.sin(a)*r,.1,.6,.1,0x4aa040);if(i%2)R.i('blm',Math.cos(a+.2)*r,.45,Math.sin(a+.2)*r,.13,.1,.13,BLF[i%6])}}

/* ---------- Gletscherpass mit Fundstelle ---------- */
/* hoher Fels (lokal), oben mit Schnee */
function efFels(R,lx,lz,r,h,schnee){const g=R.g,f=sph(r,[0x8a8e92,0x7a7e82,0x9a9ea2][Math.floor(Math.abs(lx*3+lz))%3],lx,0,lz,g,1.15,h/r,1);f.castShadow=true;f.rotation.y=lx+lz;
  sph(r*.7,0x6a6e72,lx+r*.35,h*.35,lz+r*.2,g,1,h/r*.6,.9);if(schnee)sph(r*.62,EF_SCHNEE,lx,h*.9,lz,g,1.15,.3,1);else R.i('sph',lx,h*.94,lz,r*.5,.12,r*.45,0x7a9a5a);R.k(lx,lz,r*1.1);return h}
function ortGletscherpass(){const R=rahmen('Gletscherpass mit Fundstelle'),g=R.g;
  R.sch(0,0,15.8,0xa9a59c,.07);R.sch(-6.5,8,4,0x8ab060,.09);R.sch(7.5,9,3.6,0x8ab060,.09);R.sch(-7,-11,4.2,EF_SCHNEE,.11);
  /* Felswände links und rechts, der Pass führt in der Mitte nach Osten */
  const F=[[-14,-12,3.6,5.5,1],[-14.5,-5,3,4.2,0],[-13.5,1,2.6,3.2,0],[-14,6.5,2.4,2.6,0],[-10.5,-15,3,4.6,1],[13.5,-3,3,4,1],[14,3,2.6,3,0],[13,8.5,2.2,2.2,0],[-4.5,-16.5,2.6,3.6,1],[3,-17,2.4,3.2,0]];
  F.forEach(f=>efFels(R,f[0],f[1],f[2],f[3],f[4]));
  [[-8,-8,1],[9.4,6.6,.7],[-10.4,4,.9],[6,-11,1],[-2.4,-12,.8]].forEach(p=>{felsen(p[0],p[1],p[2],g);R.k(p[0],p[1],p[2]*1.05)});
  for(let i=0;i<9;i++)R.i('sph',-7+((i*37)%9)-4,.2,-11+((i*53)%7)-3,.9,.32,.7,EF_SCHNEE,i);
  /* Gletscherzunge am Rand mit Spalten und Schmelzwasser, das in den Bach läuft */
  (function(){const z=grp(10,0,-14,g);z.rotation.y=-.35;sph(5.6,EF_EIS,0,0,0,z,1.5,.5,.72).castShadow=true;sph(4.6,EF_SCHNEE,-2,.9,0,z,1.4,.45,.7);sph(2,0xb8dcec,7,0,0,z,.9,.9,1.2);
    [-3,-1.5,0,1.5,3].forEach((x,i)=>box(.1,.08,2+((i*3)%3)*.4,0x6aa8d0,x,2.75-x*x*.06,0,z));
    [[5,-15.8,2.4],[8.5,-14.6,2.8],[12,-13.4,2.8],[15.5,-12.2,2.2]].forEach(p=>R.k(p[0],p[1],p[2]));R.sch(18.6,-9.6,1.5,0x7ec4e8,.12);for(let i=0;i<5;i++)R.i('sph',17.4+i*.5,.12,-10.6+i*.25,.35,.1,.25,0xe8f2f8)})();
  /* hohe Felszacken mit Schnee zu beiden Seiten hinter dem Pass */
  [[-13,-21,5,10],[-19,-14,4,8],[14,-20,4.4,9],[3,-25,4,7.5],[-6,-24,4.2,8.5]].forEach(c=>{const q=grp(c[0],0,c[1],g);cone(c[2],c[3],0x7a7e82,0,c[3]/2,0,q,true);cone(c[2]*.4,c[3]*.35,EF_SCHNEE,0,c[3]*.83,0,q);cone(c[2]*.7,c[3]*.6,0x8a8e92,c[2]*.4,c[3]*.3,c[2]*.3,q);q.rotation.y=c[0];R.k(c[0],c[1],c[2]*.9)});
  for(let i=0;i<40;i++){const a=i*2.4,r=3+(i%8)*1.5,x=Math.cos(a)*r,z=Math.sin(a)*r;if(Math.abs(x)<2.8&&z>5)continue;R.i('sph',x,.08,z,.18+(i%3)*.1,.12,.16,[0x8a8478,0x9a948a,0x7a7670][i%3],i)}
  /* Fundstelle in der Felsrinne: Schnüre, Fähnchen und Funde (Rückentrage, Beil, Gefäß aus Birkenrinde, Grasmantel, Fellmütze) */
  (function(){const C=[-4,-4];R.sch(C[0],C[1],2.4,0x6a6a66,.1);felsen(-6.6,-4.6,1.1,g);felsen(-1.8,-5.8,.9,g);R.k(-6.6,-4.6,1.1);R.k(-1.8,-5.8,.95);
    [[-1.2,-1.2],[1.2,-1.2],[-1.2,1.2],[1.2,1.2]].forEach(p=>cyl(.04,.5,0xe8e0d0,C[0]+p[0],.3,C[1]+p[1],g));[-1.2,0,1.2].forEach(s=>{box(2.4,.02,.02,0xf2f2f2,C[0],.48,C[1]+s,g);box(.02,.02,2.4,0xf2f2f2,C[0]+s,.48,C[1],g)});
    const tr=grp(C[0]-.6,.14,C[1]-.5,g);tr.rotation.y=.4;[-.25,.25].forEach(x=>{const c=cyl(.035,1.3,0x8a6a42,x,.03,0,tr);c.rotation.x=Math.PI/2});const bo=new THREE.Mesh(new THREE.TorusGeometry(.25,.03,4,8,Math.PI),mat(0x8a6a42));bo.rotation.x=-Math.PI/2;bo.position.set(0,.04,.65);tr.add(bo);box(.5,.03,.08,0x8a6a42,0,.04,-.3,tr);
    efBeil(g,C[0]+.5,.15,C[1]-.6,.8,.8,true);
    const bg=cyl(.18,.3,0xeee4cc,C[0]+.6,.25,C[1]+.4,g);[0,1].forEach(k=>cyl(.185,.03,0x3a2a1a,C[0]+.6,.18+k*.12,C[1]+.4,g));
    box(.8,.04,.6,0xb8a050,C[0]-.4,.13,C[1]+.6,g).rotation.y=.3;sph(.22,FELL[2],C[0]+.2,.12,C[1]+.9,g,1,.6,1);
    const fl=grp(0,0,0,g);[[-.6,-.5],[.5,-.6],[.6,.4],[-.4,.6],[.2,.9]].forEach((p,i)=>{cyl(.015,.6,0xe8e0d0,C[0]+p[0]+.15,.4,C[1]+p[1]+.15,g);const q=box(.2,.14,.01,0xf08a2a,C[0]+p[0]+.25,.64,C[1]+p[1]+.15,fl)});bewegt(fl,t=>{fl.children.forEach((q,i)=>{q.scale.x=.2*(.85+Math.sin(t*5+i)*.15)})});
    R.k(C[0],C[1],1.5)})();
  /* Forscherzelt, Kiste, Kamera auf Stativ; zwei Forschende von heute */
  (function(){const p=R.P(5,-6.4);zeltK(p[0],p[1],R.ry-1.32,0xf08a2a);const k=kiste(2.6,-8,0xe8e0d0,g);k.rotation.y=.4;R.k(2.6,-8,.7);
    const s=grp(1.4,0,-1.6,g);[0,2.09,4.19].forEach(a=>{const c=cyl(.03,1.5,0x2a2e36,Math.cos(a)*.3,.72,Math.sin(a)*.3,s);c.rotation.set(Math.sin(a)*.2,0,-Math.cos(a)*.2)});box(.3,.22,.2,0x2a2e36,0,1.55,0,s);cyl(.07,.12,0x1a1a1a,0,1.55,-.15,s).rotation.x=Math.PI/2;s.rotation.y=Math.PI+.7;R.k(1.4,-1.6,.4);
    const m=heuteR(R,-2.3,-2.4,-2.3,3,{sitzt:1,j:0xe0605a,hut:'hut',hutf:0xe8d8a8});inHand(m,0xf2d030,.3);bewegt(m.ar,t=>{m.ar.rotation.x=-1.1-Math.sin(t*4)*.35});
    const m2=heuteR(R,1.2,-4.6,-1.5,6,{j:0x3b8fc4});m2.al.rotation.x=-1.1;box(.45,.6,.04,0xf6f2e6,0,-.75,.2,grp(0,0,0,m2.al))})();
  /* Wanderer aus der Steinzeit: Fellmütze, Fellmantel, darüber ein Mantel aus Gras, Rückentrage, Kupferbeil in der Hand; er grüßt */
  (function(){const m=szR(R,-5.8,-.4,.5,2,{hut:'muetze',hutf:FELL[2],bart:1,bartf:0x3a2a1a,rock:null,j:FELL[0],h:LEDER});
    cone(.6,1.15,0xb8a050,0,1.42,-.02,m.g);for(let i=0;i<8;i++){const a=i/8*6.283;box(.05,.7,.03,0x9a8440,Math.cos(a)*.42,1.15,Math.sin(a)*.42,m.g).rotation.y=-a}
    const t=grp(0,0,-.42,m.g);[-.3,.3].forEach(x=>cyl(.04,1.7,0x8a6a42,x,1.5,0,t));const bo=new THREE.Mesh(new THREE.TorusGeometry(.3,.04,4,8,Math.PI),mat(0x8a6a42));bo.position.y=2.35;t.add(bo);box(.66,.06,.06,0x8a6a42,0,.9,0,t);box(.66,.06,.06,0x8a6a42,0,1.9,0,t);sph(.3,FELL[3],0,1.45,-.12,t,1,1.2,.7);
    m.ar.rotation.x=-.35;const h=grp(0,-.8,.1,m.ar);box(.07,.8,.07,0x8a6038,0,.2,.05,h);box(.06,.16,.28,EF_KUPFER,0,.56,.18,h);
    bewegt(m.al,t2=>{m.al.rotation.x=-2.6;m.al.rotation.z=-.2+Math.sin(t2*4)*.35})})();
  /* zwei Wandernde von heute schauen zu */
  (function(){const m=heuteR(R,2.6,3.2,-2.4,1,{ruck:0xb83a2e});m.ar.rotation.x=-1.5;heuteR(R,3.8,4.2,-2.2,5,{ruck:0x3b6fc4,s:1})})();
  /* Steinmänner zeigen den Weg über den Pass */
  [[-3.6,9.4,1],[3.8,11.2,.9],[-1.8,-9.6,1.1],[2.2,-13,1]].forEach(p=>{const q=R.P(p[0],p[1]);steinmann(q[0],q[1],p[2])});
  /* Murmeltiere an ihren Bauen (tauchen auf und ab), eines sitzt auf einem Stein */
  (function(){[[6,7],[8.6,8.8],[7.2,11]].forEach((p,i)=>{R.sch(p[0],p[1],.4,0x2a2018,.14);for(let k=0;k<5;k++){const a=k*1.25;R.i('sph',p[0]+Math.cos(a)*.55,.1,p[1]+Math.sin(a)*.55,.25,.12,.22,0x8a7a5a)}
      if(i<2){const h=grp(p[0],0,p[1],g),o=efMurmel(h);o.rotation.y=i*2;leben(o);bewegt(h,t=>{h.position.y=-.5+Math.min(1,Math.max(0,Math.sin(t*.6+i*2)*1.6))*.5})}});
    const o=efMurmel(g);o.position.set(9.4,.7,6.6);o.rotation.y=2.6;leben(o)})();
  /* Steinböcke auf den Felsen links */
  (function(){[[-14.5,-5,4.2-.15,.4,0],[-13.5,1,3.2-.15,1.2,0],[-13.1,1.5,3.2-.3,1.6,1]].forEach(p=>{const o=efSteinbock(g,!!p[4]);o.position.set(p[0],p[2],p[1]);o.rotation.y=p[3];leben(o)})})();
  /* Geröll, Moos, Schneereste, Grasbüschel auf der Kiesfläche (Fundstelle, Zelt und Zugang bleiben frei) */
  for(let i=0;i<160;i++){const a=i*2.399,r=1.5+Math.sqrt(i/160)*13.5,x=Math.cos(a)*r,z=Math.sin(a)*r;if(Math.hypot(x+4,z+4)<2.7||Math.hypot(x-5,z+6.4)<2.4||(Math.abs(x)<1.6&&z>-2))continue;const k=i%6;
    if(k<2)R.i('sph',x,.1,z,.2+(i%4)*.09,.13+(i%3)*.04,.18+(i%5)*.06,[0x8a8478,0x9a948a,0x7a7670,0xa8a49a][i%4],i);
    else if(k===2)R.i('blm',x,.08,z,.5+(i%3)*.2,.06,.4+(i%4)*.12,[0x6a9a4a,0x5f8a3a][i%2],i);
    else if(k===3){R.i('con',x,.22,z,.08,.45,.08,0x7aa050);R.i('con',x+.15,.18,z+.1,.07,.36,.07,0x8ab060)}
    else if(k===4&&z<4)R.i('sph',x,.06,z,.7+(i%3)*.3,.1,.5+(i%4)*.2,EF_SCHNEE,i);
    else R.i('blm',x,.22,z,.12,.09,.12,[0x3a5ad8,0xf6f4ee,0xffd45e,0xe0605a][i%4])}
  /* Alpenblumen und Gras */
  for(let i=0;i<46;i++){const a=i*2.4,r=2+(i%9)*1.4,x=Math.cos(a)*r,z=Math.sin(a)*r;if(Math.abs(x)<2.6&&z>6)continue;if(z<-7||Math.abs(x)>12)continue;R.i('con',x,.25,z,.09,.5,.09,0x6a9a4a);R.i('blm',x+.2,.3,z+.1,.12,.09,.12,[0x3a5ad8,0xf6f4ee,0xffd45e,0xb06ae0][i%4])}}

function etappeErfindung(){[ortSalzsiederei,ortRadWerkstatt,ortKupferplatz,ortSteinkreis,ortGletscherpass].forEach(f=>{try{f()}catch(e){console.error('Fehler in etappeErfindung/'+f.name+':',e)}})}
/* ---------- Teil seen.js ---------- */
/* ==================== Gebiet Flüsse und Seen (Mittelsteinzeit), Kürzel se ====================
   Orte: Fischreusen-Bucht, Einbaum-Werft, Muschelhaufen-Strand, Haselnuss-Röstplatz, Wolfslichtung, Biberdamm.
   Kindgerecht: Fische nur mit Reusen und Netzen, keine Waffen, Wölfe zahm und freundlich. */
const SE_GM={},SE_TOR=new THREE.TorusGeometry(1,.09,4,12);
/* leuchtende Glut (unbeleuchtetes Material) */
function seGlut(par,x,y,z,sx,sy,sz,c){c=c||0xff7a2a;const m=new THREE.Mesh(gSph,SE_GM[c]||(SE_GM[c]=new THREE.MeshBasicMaterial({color:c})));m.position.set(x,y,z);m.scale.set(sx,sy,sz);par.add(m);return m}
/* Blickrichtung: Menschen schauen nach +z, Tiere nach +x */
function seRot(dx,dz){return Math.atan2(dx,dz)}
function seTierRot(dx,dz){return Math.atan2(-dz,dx)}
/* Ring aus Bindewerk (liegt in einer Ebene um die y-Achse) */
function seReif(par,r,y,f,dick){const t=new THREE.Mesh(SE_TOR,mat(f));t.rotation.x=Math.PI/2;t.scale.set(r,r,dick||1);t.position.y=y;par.add(t);return t}
/* kleines Wasserbecken im Ort (lokal), Sandrand tiefer als Fluss und See */
function seWasser(R,lx,lz,rx,rz){const g=R.g;mesh(gDisc,0xc8b888,lx,.035,lz,rx+1.3,.07,rz+1.3,g).receiveShadow=true;mesh(gDisc,WASSER,lx,.1,lz,rx,.18,rz,g).receiveShadow=true;mesh(gDisc,0x6ec0ea,lx-rx*.12,.12,lz+rz*.1,rx*.55,.18,rz*.5,g)}
/* Ufer-Hindernis als Ring (lokal); ohne(x,z) in Weltkoordinaten lässt Stücke aus */
function seRing(R,cx,cz,r,ohne){const n=Math.max(16,Math.round(r*6.283/.6));let pa=null;for(let i=0;i<=n;i++){const a=i/n*6.283,p=R.P(cx+Math.cos(a)*r,cz+Math.sin(a)*r);if(pa&&!(ohne&&ohne((pa[0]+p[0])/2,(pa[1]+p[1])/2)))sperrLinie(pa[0],pa[1],p[0],p[1],.25);pa=p}}
/* Lücke im Ufer-Hindernis (Linien mit r .25) für einen Steg von a nach b (Welt); Ränder werden an die Steg-Geländer angeschlossen */
function seStegLuecke(ax,az,bx,bz,w){const dx=bx-ax,dz=bz-az,L=Math.hypot(dx,dz),ux=dx/L,uz=dz/L,nx=-uz,nz=ux,h=w/2+.15;
  const nahe=(x,z)=>{const t=(x-ax)*ux+(z-az)*uz,s=(x-ax)*nx+(z-az)*nz;return t>-.6&&t<L+.6&&Math.abs(s)<h};
  const schn=q=>{const ex=q.x2-q.x1,ez=q.z2-q.z1,den=dx*ez-dz*ex;if(Math.abs(den)<1e-9)return false;const t=((q.x1-ax)*ez-(q.z1-az)*ex)/den,u=((q.x1-ax)*dz-(q.z1-az)*dx)/den;return t>=0&&t<=1&&u>=0&&u<=1};
  const weg=[];for(let i=sperrLinien.length-1;i>=0;i--){const q=sperrLinien[i];if(q.r>.2&&q.r<.3&&(schn(q)||nahe(q.x1,q.z1)||nahe(q.x2,q.z2))){weg.push(q);sperrLinien.splice(i,1)}}
  weg.forEach(q=>[[q.x1,q.z1],[q.x2,q.z2]].forEach(p=>{if(nahe(p[0],p[1]))return;const t=Math.max(0,Math.min(L,(p[0]-ax)*ux+(p[1]-az)*uz)),sd=((p[0]-ax)*nx+(p[1]-az)*nz)>0?1:-1;sperrLinie(p[0],p[1],ax+ux*t+nx*sd*(w/2+.1),az+uz*t+nz*sd*(w/2+.1),.35)}));
  /* dicke Sperre außen an den Geländern und quer vor dem Stegende (dünne Geländer-Linien allein lassen sich überspringen) */
  const o=w/2+.45,Q=(t,q)=>[ax+ux*t+nx*q,az+uz*t+nz*q];[-1,1].forEach(sd=>{const p=Q(-.2,sd*o),q=Q(L+.45,sd*o);sperrLinie(p[0],p[1],q[0],q[1],.45)});const e1=Q(L+.45,-o),e2=Q(L+.45,o);sperrLinie(e1[0],e1[1],e2[0],e2[1],.45)}
/* Fischreuse: geflochtener Trichter, Öffnung nach +x */
function seReuse(par,x,y,z,ry,s){s=s||1;const g=grp(x,y,z,par);g.rotation.y=ry||0;const k=cone(.42*s,1.7*s,0xb8945a,0,0,0,g,true);k.rotation.z=Math.PI/2;
  [[.6,.37],[.15,.26],[-.3,.15]].forEach(q=>{const t=new THREE.Mesh(SE_TOR,mat(0x7a5a32));t.rotation.y=Math.PI/2;t.scale.set(q[1]*s,q[1]*s,1);t.position.x=q[0]*s;g.add(t)});
  const m=new THREE.Mesh(SE_TOR,mat(0x6a4a2a));m.rotation.y=Math.PI/2;m.scale.set(.43*s,.43*s,1.4);m.position.x=.84*s;g.add(m);return g}
/* Gestell mit Fischernetz zum Trocknen (Netz bewegt sich im Wind) */
function seNetz(par,x,z,ry){const g=grp(x,0,z,par);g.rotation.y=ry||0;[-1.5,1.5].forEach(s=>{cyl(.08,2.6,0x6a4a32,s,1.3,0,g,true);cyl(.07,.9,0x6a4a32,s,.45,.45,g).rotation.x=-.5});cyl(.06,3.4,0x7a5a3a,0,2.5,0,g).rotation.z=Math.PI/2;
  const n=grp(0,2.48,0,g);for(let i=0;i<8;i++)box(.025,1.75,.025,0x4a4030,-1.3+i*.37,-.88,0,n);for(let j=0;j<5;j++)box(2.65,.025,.025,0x4a4030,0,-.2-j*.37,0,n);for(let i=0;i<6;i++)sph(.08,0xd8c08a,-1.1+i*.44,-1.78,0,n);
  bewegt(n,t=>{n.rotation.x=Math.sin(t*1.3+x)*.09});return g}
/* großes Fisch-Trockengestell mit drei Stangen */
function seFischGestell(par,x,z,ry){const g=grp(x,0,z,par);g.rotation.y=ry||0;[[-2,-.35],[2,-.35],[-2,.35],[2,.35]].forEach(p=>cyl(.08,2.8,0x6a4a32,p[0],1.4,p[1],g,true));
  [2.6,2.0,1.4].forEach((y,j)=>{[-.35,.35].forEach(q=>cyl(.045,4.3,0x7a5a3a,0,y,q,g).rotation.z=Math.PI/2);for(let i=0;i<6;i++)sph(.13,[0x9aa8b0,0xb8a888,0x8a9aa0][(i+j)%3],-1.5+i*.6,y-.3,(i%2?.35:-.35),g,.55,2.1,.45)});return g}
/* Kuppelhütte aus Ästen mit Reet- oder Rindendeckung, Eingang nach +z */
function seKuppel(par,x,z,ry,r,dach,band,qualm){const g=grp(x,0,z,par);g.rotation.y=ry||0;sph(r,dach,0,0,0,g,1,.82,1).castShadow=true;
  [.3,.62].forEach(f=>seReif(g,r*Math.sqrt(1-f*f)+.02,r*.82*f,band,1.2));
  const d=grp(0,0,r*.86,g);box(1.3,1.7,1.1,dk(dach,.85),0,.85,0,d,true);box(.9,1.4,.06,0x2a1d14,0,.7,.56,d);[-1,1].forEach(s=>cyl(.08,1.9,0x6a4a32,s*.7,.95,.55,d));box(1.6,.12,.2,0x6a4a32,0,1.85,.55,d);
  cone(.35,.5,dk(dach,.7),0,r*.82+.1,0,g);if(qualm)rauch(g,0,r*.82+.4,0);return g}
/* Rundhaus mit Flechtwand und Grassodendach, Tür nach +z */
function seRundhaus(par,x,z,ry){const g=grp(x,0,z,par);g.rotation.y=ry||0;cyl(2.6,1.9,0x9a7a52,0,.95,0,g,true);for(let i=0;i<14;i++){const a=i/14*6.283;cyl(.09,2,0x6a4a32,Math.cos(a)*2.62,1,Math.sin(a)*2.62,g)}
  for(let j=0;j<3;j++)seReif(g,2.64,.45+j*.55,0x7a5a3a,.8);
  cone(3.3,2.6,0x6a9a4a,0,3.2,0,g,true);cone(3.36,.5,0x7a5a3a,0,2.05,0,g);for(let i=0;i<10;i++){const a=i/10*6.283+.2;sph(.25,0x5a8a3a,Math.cos(a)*1.75,3.12,Math.sin(a)*1.75,g,1,.5,1)}
  box(1.1,1.75,.2,0x2a1d14,0,.88,2.55,g);[-1,1].forEach(s=>cyl(.1,2.1,0x6a4a32,s*.68,1.05,2.62,g));box(1.6,.14,.25,0x6a4a32,0,2.08,2.62,g);rauch(g,0,4.4,0);return g}
/* Einbaum ohne Menschen (Bug nach +x) */
function seBoot(par,x,y,z,ry,L){const g=grp(x,y,z,par);g.rotation.y=ry||0;const h=cyl(.5,L,0x7a5230,0,.42,0,g,true);h.rotation.z=Math.PI/2;h.scale.z=.42;
  box(L-.7,.05,.5,0x3a2a1a,0,.9,0,g);cone(.42,.7,0x7a5230,L/2+.32,.42,0,g).rotation.z=-Math.PI/2;cyl(.42,.05,0x9a7048,-L/2,.42,0,g).rotation.z=Math.PI/2;
  [-1,1].forEach(s=>{const p=grp(s*.6,.95,s*.08,g);p.rotation.y=s*.15;cyl(.035,1.7,0x9a6a3a,0,0,0,p).rotation.z=Math.PI/2;box(.55,.04,.2,0x9a6a3a,s*.95,0,0,p)});return g}
/* Kochgrube mit heißen Steinen, Wasser dampft */
function seKochgrube(par,x,z){const g=grp(x,0,z,par);cyl(1.05,.1,0x6a5038,0,.05,0,g);cyl(.85,.04,0x7a6a4a,0,.11,0,g);cyl(.8,.03,0x8a9a90,0,.14,0,g);
  for(let i=0;i<10;i++){const a=i/10*6.283;sph(.2,0x8a8f96,Math.cos(a)*1.05,.12,Math.sin(a)*1.05,g,1.2,.7,1)}for(let i=0;i<3;i++)sph(.15,0x5a5a58,(i-1)*.3,.14,.1*(i%2),g);rauch(g,0,.4,0);return g}
/* flache Röstgrube: Sand über Glut, darauf Haselnüsse (Nüsse als Instanzen über R.i) */
function seRoestgrube(R,lx,lz,r){const g=grp(lx,0,lz,R.g);cyl(r+.25,.08,0x5a4030,0,.04,0,g);cyl(r,.05,0xd8c090,0,.1,0,g);for(let i=0;i<14;i++){const a=i/14*6.283;sph(.18,0x8a8f96,Math.cos(a)*(r+.2),.12,Math.sin(a)*(r+.2),g,1.2,.7,1)}
  for(let i=0;i<6;i++)seGlut(g,(i%3-1)*r*.45,.12,(i>2?.4:-.3)*r,.22,.05,.18,0xff6a2a);for(let i=0;i<26;i++){const a=i*2.4,q=Math.sqrt((i+.5)/26)*r*.85;R.i('sph',lx+Math.cos(a)*q,.16,lz+Math.sin(a)*q,.1,.08,.1,[0x8a5a2a,0x9a6a32,0x7a4a22][i%3])}rauch(g,0,.3,0);R.k(lx,lz,r+.35);return g}
/* Vorratsgrube mit Rinde ausgekleidet, Deckel halb offen */
function seVorrat(par,x,z){const g=grp(x,0,z,par);cyl(1.3,.12,0x5a4030,0,.06,0,g);cyl(1.05,.04,0x1e140c,0,.13,0,g);for(let i=0;i<12;i++){const a=i/12*6.283;box(.5,.46,.08,0x8a6a48,Math.cos(a)*1.08,.2,Math.sin(a)*1.08,g).rotation.y=-a+Math.PI/2}
  const d=box(1.7,.08,1.1,0x7a5a3a,.3,.47,.5,g);d.rotation.x=-.12;for(let i=0;i<4;i++)box(.06,.09,1.1,0x5a4030,-.3+i*.4,.5,.5,g).rotation.x=-.12;return g}
/* Gehende Figur oder laufendes Tier auf einer geschlossenen Runde (lokal); bau(w) baut nach +x schauend und liefert {bl,br} oder {anim} */
function seGeher(R,pts,v,ph,bau){const B=bahn(spl(pts.concat([pts[0]]),.6)),w=grp(0,0,0,R.g),m=bau(w);bewegt(w,t=>{const p=B.at(t*v+ph*B.L);w.position.set(p[0],0,p[1]);w.rotation.y=Math.atan2(-p[3],p[2]);if(m&&m.bl){const q=Math.sin(t*6+ph*6)*.6;m.bl.rotation.x=q;m.br.rotation.x=-q}if(m&&m.anim)m.anim(t)});return w}
function seMensch(i,o){return w=>szFig(0,0,Math.PI/2,szo(i,o),w)}
function seTier(fn,s){return w=>{const q=fn(w);q.scale.setScalar(s||1);return{anim:t=>{if(q.userData.anim)q.userData.anim(t)}}}}
/* Kleinteile im Ort */
function seSteine(R,cx,cz,r,n,f){for(let i=0;i<n;i++){const a=i*2.39+cx,q=Math.sqrt((i+.5)/n)*r;R.i('sph',cx+Math.cos(a)*q,.1,cz+Math.sin(a)*q,.18+(i%3)*.07,.12,.16,f||[0x9aa0a6,0x8a8f96,0xa8a49a][i%3],a)}}
function seBlumen(R,cx,cz,r,n,k){for(let i=0;i<n;i++){const a=i*2.39+cz,q=Math.sqrt((i+.5)/n)*r,x=cx+Math.cos(a)*q,z=cz+Math.sin(a)*q,h=.3+(i%3)*.12;R.i('cyl',x,h/2,z,.03,h,.03,0x3f9a46);R.i('blm',x,h+.04,z,.13,.1,.13,BLF[(k==null?i:k+i%2)%6])}}
function seSchilf(R,lx,lz,n,r){for(let i=0;i<n;i++){const a=i*2.39,q=Math.sqrt((i+.5)/n)*r,x=lx+Math.cos(a)*q,z=lz+Math.sin(a)*q,h=1.4+(i%4)*.3;R.i('cyl',x,h/2,z,.04,h,.04,0x8a9a4a);if(i%2)R.i('con',x,h+.1,z,.08,.38,.08,0x6a3a22);else R.i('con',x,h*.9,z,.05,h*.5,.05,0x7aa84a)}}
function seSpaene(R,cx,cz,r,n,f){for(let i=0;i<n;i++){const a=i*2.39+cz,q=Math.sqrt((i+.5)/n)*r;R.i('box',cx+Math.cos(a)*q,.07,cz+Math.sin(a)*q,.3,.04,.12,f||[0xd8b880,0xc8a46a,0xe0c890][i%3],a*1.7)}}

/* ---------- 1. Fischreusen-Bucht ---------- */
function ortFischreusen(){const R=rahmen('Fischreusen-Bucht'),g=R.g,P=R.P;
  R.sch(0,1,11.4,0x8fb060,.03);R.sch(-4,2.6,5.8,0xc0aa7e,.05);
  /* Bucht am Fluss (zum Fluss hin offen), Steg hinein */
  const BX=4.3,BZ=-6.7,BR=5.2;seWasser(R,BX,BZ,BR,BR);seWasser(R,6.4,-10,3,3);
  seRing(R,BX,BZ,BR+.35,(x,z)=>{const q=R.P(6.4,-10);return nassAbst(x,z)<-.6||Math.hypot(x-q[0],z-q[1])<3.2});seRing(R,6.4,-10,3.35,(x,z)=>{const q=R.P(BX,BZ);return nassAbst(x,z)<-.6||Math.hypot(x-q[0],z-q[1])<BR+.2});
  const A=P(.85,-1.3),B=P(3.6,-5.6);steg(A[0],A[1],B[0],B[1],1.8);seStegLuecke(A[0],A[1],B[0],B[1],1.8);
  /* Reusen im Flachwasser mit Markierungs-Pfählen, Flechtzaun lenkt die Fische zur Reuse */
  [[6.6,-4.6,.6],[5.6,-9.4,2.2],[1.8,-8.2,-2.6],[8.2,-8.6,1.2]].forEach(p=>{seReuse(g,p[0],.16,p[1],p[2],1);cyl(.05,1.6,0x6a4a32,p[0]+.4,.7,p[1]+.45,g)});
  [[7.4,-2.9,6.9,-4.1],[5.0,-3.2,6.2,-4.2]].forEach(q=>{for(let i=0;i<=4;i++)cyl(.045,1.3,0x6a4a32,q[0]+(q[2]-q[0])*i/4,.6,q[1]+(q[3]-q[1])*i/4,g);const L=Math.hypot(q[2]-q[0],q[3]-q[1]),a=Math.atan2(-(q[3]-q[1]),q[2]-q[0]);[.45,.75].forEach(y=>cyl(.035,L,0x9a7a4a,(q[0]+q[2])/2,y,(q[1]+q[3])/2,g).rotation.set(0,a,Math.PI/2))});
  for(let i=0;i<5;i++){const a=i*1.3+.4,q=2+i*.5;seerose(...P(BX+Math.cos(a)*q,BZ+Math.sin(a)*q),.8,i%2===0)}
  /* Fischerin auf dem Steg hebt eine Reuse aus dem Wasser */
  (function(){const m=szR(R,3.2,-5.0,2.36,0,{y:.25});const r=grp(4.25,0,-6.05,g);seReuse(r,0,0,0,-.8,.9);for(let i=0;i<2;i++)sph(.12,0x9aa8b0,-.2+i*.3,.08,.05,r,1.6,.6,.5);bewegt(r,t=>{const u=Math.max(0,Math.sin(t*.8));r.position.y=.05+u*1.1;r.rotation.z=u*.5;m.al.rotation.x=-(.6+u*.9);m.ar.rotation.x=-(.6+u*.9)})})();
  /* Fischer steht im Wasser und leert eine Reuse */
  (function(){const m=szR(R,6.3,-7.3,-2.85,3,{y:-.6});armSchwung(m,'ar',.9,.35,1.6,0);armSchwung(m,'al',.9,.35,1.6,.5)})();
  /* Fische und eine Ente in der Bucht */
  for(let i=0;i<4;i++){const f=fischK(g,[0x8aa0a8,0x7a9a8a,0xb8a070][i%3]);f.scale.setScalar(.42);const rr=.8+i*.35,ph=i*1.7,v=(i%2?.55:-.45);bewegt(f,t=>{const a=t*v+ph;f.position.set(5.6+Math.cos(a)*rr,.16,-8+Math.sin(a)*rr*.8);f.rotation.y=Math.atan2(-Math.cos(a)*rr*.8*v,-Math.sin(a)*rr*v)})}
  (function(){const e=ente(g);bewegt(e,t=>{const a=t*.35;e.position.set(2.2+Math.cos(a)*.9,0,-8.6+Math.sin(a)*.7);e.rotation.y=Math.atan2(-Math.cos(a)*.7,-Math.sin(a)*.9);if(e.userData.anim)e.userData.anim(t)})})();
  reiher(...P(8.8,-6.0),-2.2);
  /* Kuppelhütte mit Reet, Vorräte davor */
  seKuppel(g,-6.6,-5.4,.885,2.6,REET,0x8a6a3a,true);R.k(-6.6,-5.4,2.7);
  gefaess(g,-3.4,0,-5.4,.8,0x9a6a42);gefaess(g,-3.0,0,-6.1,.6,LEHM);R.k(-3.2,-5.7,.6);
  for(let i=0;i<6;i++)R.i('cyl',-8.6+i*.3,1.1,-2.4-i*.12,.12,2.2,.12,REET);R.k(-7.8,-2.7,.6);
  /* Netze trocknen auf Gestellen, eine Frau flickt ein Netz */
  seNetz(g,-9.2,2.2,1.35);R.kasten(-9.2,2.2,3.4,.6,1.35);seNetz(g,-3.6,-9.6,.35);R.kasten(-3.6,-9.6,3.4,.6,.35);
  (function(){const m=szR(R,-7.4,3.9,-2.39,1,{sitzt:1});m.al.rotation.x=-1;armSchwung(m,'ar',1,.25,5,0);box(1.4,.03,.9,0x4a4030,-6.9,.03,3.2,g).rotation.y=.4})();
  /* großes Fisch-Trockengestell, ein Mann hängt Fische auf */
  seFischGestell(g,-5.2,5.6,-.25);R.kasten(-5.2,5.6,4.4,1,-.25);
  (function(){const m=szR(R,-5.0,7.1,-3.0,2,{});armSchwung(m,'ar',2.3,.35,1.4,0);armSchwung(m,'al',2.0,.25,1.4,1)})();
  korbS(g,-3.2,0,7.4,0x9aa8b0,1);R.k(-3.2,7.4,.45);
  /* zweites Gestell über dem Räucherfeuer, Ältere dreht Fische am Feuer */
  trockengestell(g,7.6,2.6,-.5,'fisch');R.kasten(7.6,2.6,3.6,.6,-.5);feuer(...P(5.6,5.4),.6);
  (function(){const m=szR(R,7.3,6.7,-2.2,4,{sitzt:1,s:1.25,hr:0xd8d4cc});const h=inHand(m,HOLZ,1.1,.05);sph(.12,0x9aa8b0,0,-1.05,.05,h,.6,1.6,.5);armSchwung(m,'ar',1.1,.2,1.1,0)})();
  /* Kind trägt einen Korb mit Fischen vom Steg zur Hütte */
  seGeher(R,[[-1.2,1.2],[-3.4,-1.2],[-2.2,-3.4],[-.6,-1.6]],.9,0,seMensch(9,{s:1,korb:1}));
  /* Kind sitzt am Ufer und zählt Fische im Korb */
  (function(){const m=szR(R,8.6,-.8,-2.51,6,{s:1,sitzt:1});armSchwung(m,'ar',.8,.3,2,0);korbS(g,8.0,0,-1.7,0x9aa8b0,.8)})();
  /* Körbe, Paddel, Steine, Schilf, Blumen */
  [[-2.6,.2,0x9aa8b0],[2.8,.6,0x8a5a32],[-1.6,4.4,0x9aa8b0]].forEach(p=>{korbS(g,p[0],0,p[1],p[2],.9);R.k(p[0],p[1],.42)});
  (function(){const p=grp(-5.0,0,-1.6,g);p.rotation.set(0,.6,-.32);cyl(.04,2.1,0x9a6a3a,0,1.05,0,p);box(.24,.7,.05,0x9a6a3a,0,.35,0,p)})();
  seSteine(R,BX,BZ,BR+.9,26);seSchilf(R,9.2,-3.6,14,1.4);seSchilf(R,-.6,-6.6,12,1.3);seSchilf(R,1.2,-11.2,10,1.2);
  seBlumen(R,-9.6,-1.4,1.6,10,0);seBlumen(R,9.6,5.2,1.8,10,3);seBlumen(R,-1,9.4,1.2,6,1);
  [[-10.4,6.2],[10.2,1.2],[-9.6,-8.6]].forEach(p=>{const q=P(p[0],p[1]);busch(q[0],q[1],.9)});weide(...P(-1.6,-11.6),.85)}

/* ---------- 2. Einbaum-Werft ---------- */
function ortWerft(){const R=rahmen('Einbaum-Werft'),g=R.g,P=R.P;
  R.sch(2.5,1,9,0xb89a6a,.05);seSpaene(R,6.8,3,3.2,40);seSpaene(R,5.4,-3,3,30);seSpaene(R,-3.9,2.4,2.2,18);
  /* Schritt 1: ganzer Stamm auf Böcken, die Rinde wird mit dem Steinbeil abgeschlagen */
  (function(){const s=grp(6.8,0,3.2,g);[-1.6,1.6].forEach(x=>[-1,1].forEach(q=>{const b=box(.14,1.3,.14,0x6a4a32,x,.6,0,s,true);b.rotation.x=q*.45}));const L=cyl(.55,5,0x6a4a32,0,1.05,0,s,true);L.rotation.z=Math.PI/2;[-1,1].forEach(q=>cyl(.5,.04,0xcfa86a,q*2.51,1.05,0,s).rotation.z=Math.PI/2);box(1.6,.03,.6,0xcfa86a,.6,1.6,0,s);R.kasten(6.8,3.2,5.4,1.4)})();
  (function(){const m=szR(R,6.2,4.7,Math.PI,1,{});const h=inHand(m,HOLZ,.75,.07);box(.14,.2,.34,STEIN,0,-.72,.2,h);armSchwung(m,'ar',1.5,.75,3.2,0);m.al.rotation.x=-.9})();
  (function(){const m=szR(R,9.0,4.3,-2.6,7,{s:1});inHand(m,FLINT,.2,.1);armSchwung(m,'ar',.9,.4,4,1)})();
  for(let i=0;i<7;i++)R.i('box',5.2+i*.5,.06,4.4+(i%2)*.4,.9,.05,.22,[0x6a4a32,0x5a3a26][i%2],i);
  /* Schritt 2: Stamm wird mit Glut ausgehöhlt, unter einem Rindendach */
  (function(){const s=grp(5.6,0,-3.2,g);const L=cyl(.6,5,0x7a5230,0,.6,0,s,true);L.rotation.z=Math.PI/2;box(4.2,.06,.72,0x2a1d14,0,1.16,0,s);[-1,1].forEach(q=>cyl(.56,.04,0xcfa86a,q*2.51,.6,0,s).rotation.z=Math.PI/2);
    for(let i=0;i<6;i++)seGlut(s,-1.7+i*.68,1.2,(i%2-.5)*.18,.24,.08,.2,i%2?0xff8a2a:0xff5a1a);rauch(s,-1,1.3,0);rauch(s,1.2,1.3,0);R.kasten(5.6,-3.2,5.4,1.4)})();
  (function(){const s=grp(5.6,0,-3.2,g);[[-3,-2.7,3.95],[3,-2.7,3.95],[-3,-.3,3.45],[3,-.3,3.45]].forEach(p=>{cyl(.12,p[2],0x6a4a32,p[0],p[2]/2,p[1],s,true);R.k(5.6+p[0],-3.2+p[1],.2)});const d=grp(0,3.72,-1.5,s);d.rotation.x=.21;box(7.2,.12,2.9,0x7a5a40,0,0,0,d,true);for(let i=0;i<7;i++)box(.5,.05,3,0x5a4030,-3.1+i*1.03,.08,0,d)})();
  (function(){const m=szR(R,4.8,-1.6,Math.PI,3,{});inHand(m,FLINT,.22,.12);m.al.rotation.x=-1;armSchwung(m,'ar',1,.35,2.6,0)})();
  (function(){const m=szR(R,7.4,-4.9,-.3,0,{});const h=inHand(m,HOLZ,1.3,.06);seGlut(h,0,-1.32,.05,.1,.1,.1,0xff7a2a);armSchwung(m,'ar',.8,.3,1.4,0);gefaess(g,7.6,0,-5.9,.8,0x9a6a42);R.k(7.6,-5.9,.45)})();
  /* Glutmulde: hier wird die Glut geholt */
  feuer(...P(1.8,-6.2),.75);seSteine(R,1.8,-6.2,2.2,8);
  /* Schritt 3: fertiger Einbaum wird glatt geschliffen */
  seBoot(g,-3.9,0,2.2,0,4.6);R.kasten(-3.9,2.2,5.2,1.2);
  (function(){const m=szR(R,-3.7,3.5,Math.PI,4,{sitzt:1});m.al.rotation.x=-1.1;m.ar.rotation.x=-1.1;bewegt(m.ar,t=>{m.ar.rotation.z=Math.sin(t*4)*.3});bewegt(m.al,t=>{m.al.rotation.z=-Math.sin(t*4+1)*.3})})();
  /* Steg in den See, dort liegt ein Einbaum mit Paddlerin bereit */
  (function(){const A=P(-5.2,-2.6),B=P(-10.4,-7.0);steg(A[0],A[1],B[0],B[1],2);seStegLuecke(A[0],A[1],B[0],B[1],2);
    const w=grp(-7.5,0,-7.0,g);w.rotation.y=2.44;einbaum(w,4);bewegt(w,t=>{w.position.y=Math.sin(t*1.4)*.04;w.rotation.x=Math.sin(t*1.1)*.03});
    for(let i=0;i<3;i++){const t=1.5+i*2;cyl(.1,1.7,0x6a4a32,-6.23-.763*t,.6,-1.38-.646*t,g)}})();
  /* Paddel-Ständer, Holzstapel, Stämme für die nächsten Boote */
  (function(){const s=grp(9.2,0,-.6,g);s.rotation.y=Math.PI/2;[-1.2,1.2].forEach(x=>cyl(.07,1.6,0x6a4a32,x,.8,0,s,true));cyl(.05,2.6,0x7a5a3a,0,1.55,0,s).rotation.z=Math.PI/2;for(let i=0;i<5;i++){const p=grp(-1+i*.5,0,.35,s);p.rotation.x=-.25;cyl(.035,1.9,0x9a6a3a,0,1.2,0,p);box(.22,.6,.05,0x9a6a3a,0,.3,0,p)}R.kasten(9.2,-.6,2.8,.9,Math.PI/2)})();
  holzstapel(...P(9.6,-4.6),0);stamm(...P(7.2,7.4),4.6,.35,.5);stamm(...P(7.6,8.6),4,.25,.42);
  /* Kind trägt Holz zur Glutmulde */
  seGeher(R,[[.6,.6],[1.8,-3.4],[0,-4.4],[-1.4,-1]],.8,0,w=>{const m=szFig(0,0,Math.PI/2,szo(8,{s:1}),w);const h=grp(0,1.2,.45,m.g);[-1,0,1].forEach(i=>cyl(.1,1,0x8a5a32,0,i*.15,0,h).rotation.z=Math.PI/2);m.al.rotation.x=-1.2;m.ar.rotation.x=-1.2;return{bl:m.bl,br:m.br}});
  /* Werkzeuge auf einem flachen Stein, Körbe, Gefäße */
  (function(){box(1.4,.35,.9,STEIN,2.4,.18,1.6,g,true);for(let i=0;i<3;i++)faustkeil(g,2.0+i*.4,.42,1.6,.6,i);R.k(2.4,1.6,.8)})();
  [[-2.2,-4.6,FLINT],[-6.4,4.6,0x8a5a32],[9.4,2.2,0x8a5a32]].forEach(p=>{korbS(g,p[0],0,p[1],p[2],.9);R.k(p[0],p[1],.42)});
  seBlumen(R,-7.4,6.4,1.6,10,1);seBlumen(R,10.2,6,1.2,8,4);seSteine(R,-6.6,-4.4,1.4,8);
  [[-8.6,4.4],[4,9.6],[10.6,-6.8]].forEach(p=>{const q=P(p[0],p[1]);busch(q[0],q[1],.85)})}

/* ---------- 3. Muschelhaufen-Strand ---------- */
function ortMuschel(){const R=rahmen('Muschelhaufen-Strand'),g=R.g,P=R.P;
  R.sch(-4,2.6,7,0x9cbc68,.02);R.sch(1.2,-3.2,8.4,0xe6d6a4,.06);
  /* großer Muschelhaufen (Abfall vieler Muschel-Mahlzeiten) */
  sph(2.7,0xd8d0c0,-4.6,0,-4.8,g,1,.55,1).castShadow=true;R.k(-4.6,-4.8,2.75);
  for(let i=0;i<80;i++){const a=i*2.4,q=Math.sqrt((i+.5)/80)*.95,x=-4.6+Math.cos(a)*q*2.7,z=-4.8+Math.sin(a)*q*2.7,y=1.485*Math.sqrt(1-q*q);R.i('sph',x,y,z,.17,.07,.13,[0xf4f0e6,0x8a98b8,0xe8dcc0,0x5a6a88,0xf0e0d0][i%5],a)}
  for(let i=0;i<30;i++){const a=i*2.4,q=2.9+(i%5)*.35;R.i('sph',-4.6+Math.cos(a)*q,.08,-4.8+Math.sin(a)*q,.13,.05,.1,[0xf4f0e6,0x8a98b8,0xe8dcc0][i%3],a)}
  /* Kinder sammeln Muscheln am Ufer und im flachen Wasser */
  (function(){const m=szR(R,-1.6,-6.0,2.6,5,{s:1});m.al.rotation.x=-.5;armSchwung(m,'ar',.3,.6,2.2,0);korbS(g,-2.3,0,-7.2,0xf0ead8,.8);R.k(-2.3,-7.2,.4)})();
  (function(){const m=szR(R,4.2,-5.6,2.2,6,{s:1,y:-.35});armSchwung(m,'ar',.4,.5,2.6,1);armSchwung(m,'al',.4,.5,2.6,2)})();
  (function(){const m=szR(R,6.6,-3.0,1.9,2,{y:-.55,korb:1});armSchwung(m,'al',.5,.45,1.8,0)})();
  seGeher(R,[[-1.6,-1.0],[-1.0,-4.4],[1.2,-3.6],[.8,-.4]],.7,.3,seMensch(7,{s:1,korb:1}));
  /* Kochgruben mit heißen Steinen: ein Stein wandert mit der Holzzange vom Feuer ins Wasser */
  feuer(...P(2.6,3.8),.7);seKochgrube(g,4.8,1.6);R.k(4.8,1.6,1.25);seKochgrube(g,5.4,4.4);R.k(5.4,4.4,1.25);
  for(let i=0;i<4;i++)seGlut(g,1.6+i*.35,.16,4.9+(i%2)*.2,.16,.13,.15,0xd8602a);
  (function(){const m=szR(R,3.0,1.4,.49,0,{});m.al.rotation.x=-1;const h=inHand(m,HOLZ,1,.05);armSchwung(m,'ar',1,.3,1.26,0);
    const st=seGlut(g,0,0,0,.16,.14,.16,0xe0702a);bewegt(st,t=>{const u=(t*.2)%1;st.position.set(2.6+(4.8-2.6)*u,.35+Math.sin(u*Math.PI)*1.3,3.8+(1.6-3.8)*u)})})();
  (function(){const m=szR(R,6.7,5.5,-2.27,4,{sitzt:1,hr:0xd8d4cc,bart:1});inHand(m,HOLZ,1.2,.05);armSchwung(m,'ar',1.2,.25,1.5,0)})();
  /* Schilfhütte (Firstdach bis zum Boden) */
  (function(){const h=grp(-9,0,-.8,g);giebel(h,3.4,3.6,0,REET,0x8a6a3a,.95);box(.12,1.2,1.6,REET,-1.7,.6,0,h);box(.08,1.5,.9,0x2a1d14,1.72,.75,0,h);[-1,1].forEach(s=>cyl(.07,1.6,0x6a4a32,1.75,.8,s*.55,h));R.kasten(-9,-.8,3.6,3.8)})();
  /* Muschelketten: Gestell mit Ketten, eine Frau fädelt Muscheln auf */
  (function(){const s=grp(-8.4,0,4.4,g);s.rotation.y=.3;[-1.2,1.2].forEach(x=>cyl(.07,2.2,0x6a4a32,x,1.1,0,s,true));cyl(.05,2.8,0x7a5a3a,0,2.1,0,s).rotation.z=Math.PI/2;
    for(let k=0;k<4;k++){const x0=-.9+k*.6;for(let i=0;i<9;i++){const a=i/8*Math.PI;sph(.06,[0xf4f0e6,0x8a98b8,0xf0d8c0][(i+k)%3],x0+Math.cos(a)*.2,2.05-Math.sin(a)*.6,0,s,1,.7,.6)}}R.kasten(-8.4,4.4,2.8,.6,.3)})();
  (function(){const m=szR(R,-6.6,3.2,-.98,1,{sitzt:1});m.al.rotation.x=-1.1;armSchwung(m,'ar',1,.2,3,0);box(1.2,.03,.9,FELL[3],-6.3,.04,2.4,g);for(let i=0;i<7;i++)R.i('sph',-6.7+i*.13,.08,2.3+(i%2)*.1,.06,.04,.05,[0xf4f0e6,0x8a98b8][i%2])})();
  /* Einbaum liegt am Strand, Treibholz, Körbe mit Muscheln */
  seBoot(g,-4.8,0,-9.0,.6,4.2);R.kasten(-4.8,-9.0,4.8,1.1,.6);
  [[-2.6,-1.6],[-2.8,1.4],[-7.6,-4.4]].forEach(p=>{korbS(g,p[0],0,p[1],0xf0ead8,.9);R.k(p[0],p[1],.42)});
  cyl(.18,2.6,0xa89a80,-2.4,.18,-9.6,g).rotation.set(0,.8,Math.PI/2);cyl(.12,1.8,0xb0a088,3.2,.12,-1.6,g).rotation.set(0,-.4,Math.PI/2);
  seSteine(R,.8,-7.4,2.2,14,[0xd8d0c0,0xa8a49a,0xc8c0b0]);for(let i=0;i<24;i++){const a=i*2.4,q=Math.sqrt((i+.5)/24)*4;R.i('sph',1.4+Math.cos(a)*q,.09,-3.6+Math.sin(a)*q,.1,.04,.08,[0xf4f0e6,0x8a98b8,0xe8dcc0][i%3],a)}
  seBlumen(R,-7.6,7.2,1.6,10,2);seBlumen(R,-3.6,8.4,1.4,8,5);seSchilf(R,-10.4,-4.4,10,1.2);
  [[-10.4,3],[-6.2,8.6]].forEach(p=>{const q=P(p[0],p[1]);busch(q[0],q[1],.85)})}

/* ---------- 4. Haselnuss-Röstplatz ---------- */
function ortHasel(){const R=rahmen('Haselnuss-Röstplatz'),g=R.g,P=R.P;
  R.sch(0,0,9.8,0x8fb85a,.03);R.sch(0,-1.4,6.8,0xb89a6a,.06);
  /* Haselsträucher rundum (Eingang bleibt frei) */
  for(let i=0;i<11;i++){const a=i/11*6.283+.25;if(Math.sin(a)>.3&&Math.abs(Math.cos(a))<.62)continue;const rr=8.4+(i%2)*.7;if(Math.hypot(Math.cos(a)*rr-5.6,Math.sin(a)*rr+6)<3.6)continue;hasel(...P(Math.cos(a)*rr,Math.sin(a)*rr),1.05+(i%3)*.15)}
  /* zwei flache Röstgruben, Nüsse werden im heißen Sand gewendet */
  seRoestgrube(R,-3.2,-1.8,1.3);seRoestgrube(R,1.6,-4.2,1.2);
  (function(){const m=szR(R,-3.2,.3,Math.PI,0,{});m.al.rotation.x=-.9;inHand(m,HOLZ,1.4,.06);m.ar.rotation.x=-1;bewegt(m.ar,t=>{m.ar.rotation.z=Math.sin(t*2)*.35})})();
  (function(){const m=szR(R,3.3,-3.1,-2.13,6,{s:1});inHand(m,HOLZ,1,.05);armSchwung(m,'ar',.9,.3,2.4,1)})();
  /* Feuer für die Glut */
  feuer(...P(-1.6,-6.4),.8);(function(){const m=szR(R,-3.2,-7.8,.86,3,{sitzt:1});armSchwung(m,'ar',.8,.4,1.2,0)})();holzstapel(...P(-4.6,-5.6),.4);
  /* Knackplatz: auf Amboss-Steinen werden Nüsse mit Klopfsteinen geknackt */
  [[5.2,.4,5.2,1.5,Math.PI,1],[6.2,-1.8,7.3,-1.4,-1.92,4]].forEach((q,k)=>{sph(.45,STEIN,q[0],.15,q[1],g,1.2,.4,1);R.k(q[0],q[1],.55);for(let i=0;i<4;i++)R.i('sph',q[0]-.15+i*.1,.33,q[1]+(i%2)*.1,.08,.06,.08,0x8a5a2a);
    const m=szR(R,q[2],q[3],q[4],q[5],{sitzt:1,s:k?1:1.3});m.al.rotation.x=-.9;inHand(m,STEIN,.1,.2);armSchwung(m,'ar',.9,.45,k?7:6,k);seSpaene(R,q[0],q[1],1.4,14,0x6a4220)});
  /* Körbe voller Nüsse, Nüsse trocknen auf einem Fell */
  [[4.2,-.8],[7.4,.6],[-5.6,-3.4],[-1.2,1.8],[1.4,-6.8]].forEach(p=>{korbS(g,p[0],0,p[1],0x8a5a32,1);R.k(p[0],p[1],.45)});
  box(2.2,.04,1.5,FELL[1],4.4,.04,3.2,g).rotation.y=.3;for(let i=0;i<30;i++)R.i('sph',3.5+(i%6)*.36,.1,2.7+Math.floor(i/6)*.25,.09,.07,.09,[0x8a5a2a,0x9a6a32][i%2]);
  /* Vorratsgrube für den Winter */
  seVorrat(g,-6.2,1);R.k(-6.2,1,1.4);
  (function(){const m=szR(R,-6.2,2.9,Math.PI,2,{sitzt:1,korb:1});m.al.rotation.x=-1.2;armSchwung(m,'ar',1,.3,1.6,0)})();
  /* kleine Vorratshütte mit Rindendach */
  seKuppel(g,5.6,-6,-.75,2,0x7a5a40,0x5a4030,false);R.k(5.6,-6,2.1);
  /* Kind bringt Körbe von den Sträuchern */
  seGeher(R,[[1.4,2.0],[-.6,.4],[-.4,-2.8],[1.0,-1.2],[3.0,.6]],.7,0,seMensch(9,{s:1,korb:1}));
  /* Eichhörnchen: eines sitzt am Strauch, eines hüpft umher */
  (function(){const e=eichM(g);e.position.set(-7.2,0,-3.4);e.rotation.y=.8;e.scale.setScalar(1.3);leben(e)})();
  seGeher(R,[[-4.8,5.0],[-5.8,5.8],[-4.8,6.4],[-3.9,5.6]],.5,.2,seTier(eichM,1.3));
  falter(...P(-6.4,-6.4),1.4,1.5,1,0xf2c230);falter(...P(6.8,3.6),1.2,1.3,2,0xffffff);biene(...P(-7.8,2.4),1.2,1.4,3);
  seBlumen(R,-2.4,5.2,1.2,8,0);seBlumen(R,3.8,5.6,1,6,3);seSteine(R,0,-1.4,6.4,18)}

/* ---------- 5. Wolfslichtung ---------- */
function ortWolf(){const R=rahmen('Wolfslichtung'),g=R.g,P=R.P;
  R.sch(0,0,13.6,0x86b858,.03);R.sch(0,-1,8,0xa8a878,.06);
  /* Waldrand rund um die Lichtung (Eingang und Hütte frei) */
  for(let i=0;i<16;i++){const a=i/16*6.283+.1;if(Math.sin(a)>.25&&Math.abs(Math.cos(a))<.6)continue;const rr=12.8+(i%2)*1.3,x=Math.cos(a)*rr,z=Math.sin(a)*rr;if(Math.hypot(x,z+10)<5.4)continue;baum(...P(x,z),[0,1,5,3][i%4],.9+(i%3)*.12)}
  for(let i=0;i<14;i++){const a=i/14*6.283+.3;if(Math.sin(a)>.25&&Math.abs(Math.cos(a))<.6)continue;const q=P(Math.cos(a)*11.4,Math.sin(a)*11.4);if(i%2)farn(q[0],q[1],1.2);else busch(q[0],q[1],.8)}
  /* Rundhaus am Rand */
  seRundhaus(g,0,-10,0);R.k(0,-10,2.9);holzstapel(...P(4.8,-9.6),0);
  /* Wolfslager auf einem Fell, ein Wolf ruht dort */
  box(2.6,.05,1.8,FELL[2],-6,.05,-7.4,g).rotation.y=.5;for(let i=0;i<20;i++)R.i('box',-6+(i%5-2)*.5,.09,-7.4+(Math.floor(i/5)-1.5)*.45,.5,.04,.08,0xd8c070,i);
  (function(){const w=wolfM(g);w.position.set(-6,.05,-7.4);w.rotation.y=seTierRot(6,7.4);leben(w);R.k(-6,-7.4,.8)})();
  trog(...P(-3.2,-6.6),R.ry+.4,0x4aa3d8);
  /* Füttern: eine Frau hält einen Knochen hin */
  (function(){const m=szR(R,-7.6,-1.6,Math.PI/2,1,{});inHand(m,KNOCHEN,.45,.1);armSchwung(m,'ar',1.1,.12,1.5,0);
    const w=wolfM(g);w.position.set(-5.9,0,-1.5);w.rotation.y=Math.PI;leben(w);R.k(-5.9,-1.5,.7);
    cyl(.4,.18,HOLZ,-6.7,.09,-.3,g);cyl(.33,.04,0x7a5a3a,-6.7,.19,-.3,g);R.k(-6.7,-.3,.45)})();
  /* Streicheln: ein Mann kniet beim Wolf */
  (function(){const m=szR(R,1.4,-5.2,Math.PI/2,3,{sitzt:1});armSchwung(m,'ar',.9,.25,2,0);const w=wolfM(g);w.position.set(2.8,0,-5.1);w.rotation.y=Math.PI;leben(w);R.k(2.8,-5.1,.7)})();
  /* ein Wolf läuft seine Runde am Waldrand */
  seGeher(R,[[6,2],[9.5,0],[10,-5],[7,-8],[4.8,-7],[5.2,-2.2]],.9,0,seTier(wolfM,1));
  /* Kinder spielen mit Welpen: Fangen im Kreis */
  (function(){const C=[4,5.2],K=[];for(let i=0;i<24;i++){const a=i/24*6.283;K.push([C[0]+Math.cos(a)*2,C[1]+Math.sin(a)*2])}
    seGeher(R,K,1.2,0,seTier(wolfM,.5));seGeher(R,K,1.2,.3,seTier(wolfM,.45));seGeher(R,K,1.2,.62,seMensch(5,{s:1}))})();
  /* Wolfswelpe Wanja und ein Kind laufen um die Wette */
  (function(){const C=[-5,5.4],K=[];for(let i=0;i<24;i++){const a=-i/24*6.283;K.push([C[0]+Math.cos(a)*1.7,C[1]+Math.sin(a)*1.7])}
    seGeher(R,K,1.3,0,seTier(wanjaM,1.3));seGeher(R,K,1.3,.45,seMensch(8,{s:1}))})();
  /* Kind sitzt im Gras und krault einen Welpen */
  (function(){const m=szR(R,-10,2,Math.PI/2,6,{s:1,sitzt:1});armSchwung(m,'ar',.9,.3,2.2,0);const w=wolfM(g);w.scale.setScalar(.5);w.position.set(-8.9,0,2.1);w.rotation.y=Math.PI;leben(w);R.k(-8.9,2.1,.4)})();
  /* Ältere sitzt auf einer Bank und schaut zu */
  (function(){const r=seRot(-8.6,-6.8);stammbank(...P(8.6,6.8),r+R.ry);szR(R,8.6,6.8,r,4,{sitzt:1,y:.75,hr:0xd8d4cc})})();
  /* Spielzeug: Ast und Fellball, abgeworfene Geweihstange */
  cyl(.06,1.6,0x8a6038,1.6,.06,2.2,g).rotation.set(0,.7,Math.PI/2);sph(.25,FELL[1],-2.4,.25,2.4,g);(function(){const a=grp(7.6,.05,-1,g);a.rotation.z=Math.PI/2-.1;cyl(.05,1.1,0xd8c8a0,0,.55,0,a);cone(.04,.4,0xd8c8a0,.12,.6,0,a).rotation.z=-.8})();
  seBlumen(R,-8,-3.6,1.8,12,0);seBlumen(R,8.2,-3.2,1.6,10,3);seBlumen(R,-3,10.4,1.4,8,1);seBlumen(R,5.6,10.2,1.4,8,4);
  for(let i=0;i<30;i++){const a=i*2.39,q=Math.sqrt((i+.5)/30)*12;R.i('con',Math.cos(a)*q,.3,Math.sin(a)*q,.1,.6,.1,0x5a9a40)}
  stumpf(...P(-2.6,-3.4),.8);stumpf(...P(3.6,1.4),.7);korbS(g,-3.8,0,-4.4,0x8a5a32,.9);R.k(-3.8,-4.4,.42);
  falter(...P(-4,-2),1.6,1.4,4,0xf2c230);falter(...P(6,6),1.4,1.6,5,0xb06ae0)}

/* ---------- 6. Biberdamm ---------- */
function ortBiber(){const R=rahmen('Biberdamm'),g=R.g,P=R.P;
  R.sch(0,3.4,6.6,0x8fb060,.03);R.sch(-1,1.4,3,0xa89a70,.05);
  /* Fluss hier: Mitte bei (2.1,-8.1), Richtung flussab (-.96,-.29), quer zum Ufer (-.29,.96) */
  const C=[2.1,-8.1],UP=[.96,.29],Q=[-.29,.96],FP=(a,b)=>[C[0]+UP[0]*a+Q[0]*b,C[1]+UP[1]*a+Q[1]*b];
  /* Damm aus Ästen und Schlamm quer durch den Fluss */
  (function(){const d=grp(C[0],0,C[1],g);d.rotation.y=Math.atan2(-Q[1],Q[0]);sph(1,0x6a5038,0,.05,0,d,6.8,.8,1.15).castShadow=true;
    for(let i=0;i<44;i++){const x=-6+(i*.29%1)*12,z=((i*.61)%1-.5)*1.5,y=.42+((i*.37)%1)*.35+(1-Math.abs(x)/7)*.2,c=cyl(.06+(i%3)*.02,1.4+(i%4)*.35,[0x7a5a3a,0x6a4a32,0x9a7a52,0xcfa86a][i%4],x,y,z,d);c.rotation.set(0,(i*1.7)%3.1,Math.PI/2+((i%5)-2)*.08)}
    const s=grp(0,.12,1.3,d);for(let i=0;i<13;i++)sph(.2+(i%3)*.08,0xf2f6f8,-4.6+i*.76,0,((i*.37)%1-.5)*.6,s,1.5,.22,1.1);bewegt(s,t=>{s.scale.y=1+Math.sin(t*5)*.5;s.position.z=1.3+Math.sin(t*3)*.08})})();
  (function(){const a=FP(0,4.5),b=FP(0,6.6);R.linie(a[0],a[1],b[0],b[1],.9)})();
  /* flussauf: aufgestauter, breiter und ruhiger Teich (reicht über das andere Ufer), mit eigener Ufer-Sperre */
  (function(){const c=FP(4.2,-2.5),p=grp(c[0],0,c[1],g);p.rotation.y=Math.atan2(-UP[1],UP[0]);mesh(gDisc,0xb9a577,0,.0225,0,5.6,.045,7.6,p).receiveShadow=true;mesh(gDisc,0x3a86ae,0,.1,0,5,.06,7,p).receiveShadow=true;mesh(gDisc,0x5aa8d0,-.6,.11,-1,3,.06,4.2,p);
    for(let i=0;i<9;i++){const a=i*.7+.3;seerose(...P(...FP(4.2+Math.cos(a)*3.6,-2.5-Math.abs(Math.sin(a))*5)),.7,i%3===0)}
    const n=64;let pa=null;for(let i=0;i<=n;i++){const a=i/n*6.283,q=P(...FP(4.2+Math.cos(a)*5.4,-2.5+Math.sin(a)*7.4));if(pa){const mx=(pa[0]+q[0])/2,mz=(pa[1]+q[1])/2;if(nassAbst(mx,mz)>-.6)sperrLinie(pa[0],pa[1],q[0],q[1],.3)}pa=q}})();
  /* flussab: Überlauf-Rinne in der Dammmitte, Wasser stürzt schäumend hinunter, darunter ruhiges flaches Wasser mit Steinen */
  (function(){const d=grp(C[0],0,C[1],g);d.rotation.y=Math.atan2(-Q[1],Q[0]);const r=box(1.4,.06,2,0x9ad8f2,.8,.48,.95,d);r.rotation.x=.33;
    const f=grp(.8,.12,2.1,d);for(let i=0;i<6;i++)sph(.22,0xffffff,((i%3)-1)*.45,0,(i>2?.45:0),f,1.3,.35,1);bewegt(f,t=>{f.scale.set(1+Math.sin(t*6)*.15,1+Math.sin(t*7)*.6,1+Math.sin(t*5)*.2)});
    for(let i=0;i<7;i++)sph(.3+(i%3)*.1,0x8a8f96,-4+i*1.3,.12,2.8+(i%2)*.9,d,1.2,.5,1)})();
  /* Biberburg flussauf, nah am anderen Ufer: Hügel aus Schlamm und kreuz und quer liegenden Ästen */
  (function(){const p=FP(4.4,-2.4),b=grp(p[0],0,p[1],g);sph(2.1,0x6a5038,0,0,0,b,1,.7,1).castShadow=true;for(let i=0;i<26;i++){const a=i*2.4,q=(i%6)*.34,y=1.47*Math.sqrt(Math.max(0,1-(q/2.1)*(q/2.1)))-.06,h=grp(Math.cos(a)*q,y,Math.sin(a)*q,b);h.rotation.y=a*1.3+i;cyl(.06+(i%3)*.015,1.1+(i%4)*.3,[0x7a5a3a,0x9a7a52,0x6a4a32,0xcfa86a][i%4],0,0,0,h).rotation.set(0,0,Math.PI/2+((i%5)-2)*.12)}for(let i=0;i<8;i++){const a=i*.8;sph(.3,0x5a4030,Math.cos(a)*1.9,.15,Math.sin(a)*1.9,b,1.3,.5,1)}})();
  /* Biber schwimmen: einer unterhalb des Damms, einer flussauf am Ufer */
  (function(){const K1=[],K2=[];for(let i=0;i<24;i++){const a=i/24*6.283;K1.push(FP(-4+Math.cos(a)*2.2,Math.sin(a)*2));K2.push(FP(4.2+Math.cos(a)*1.6,2.6+Math.sin(a)*.9))}
    [K1,K2].forEach((K,k)=>{const B=bahn(spl(K.concat([K[0]]),.6)),w=grp(0,0,0,g),q=biber(w);q.scale.setScalar(.85);bewegt(w,t=>{const p=B.at(t*.5+k*3);w.position.set(p[0],-.25,p[1]);w.rotation.y=Math.atan2(-p[3],p[2]);if(q.userData.anim)q.userData.anim(t)})})})();
  /* Biber nagt am Ufer einen Baum an (Sanduhr-Form), Späne liegen herum */
  (function(){const x=-4.2,z=-2.6;cyl(.32,.5,0x6a4a32,x,.25,z,g,true);cone(.32,.36,0xd8b880,x,.68,z,g);cyl(.06,.12,0xd8b880,x,.88,z,g);const c=cone(.32,.36,0xd8b880,x,1.08,z,g);c.rotation.x=Math.PI;cyl(.32,2.8,0x6a4a32,x,2.66,z,g,true);
    const q=P(x,z);inst('sph',q[0],4.6,q[1],1.9,1.6,1.9,0x4a9a44);inst('blm',q[0]+.8,5.4,q[1]+.3,1.3,1.1,1.3,0x56a04a);R.k(x,z,.45);seSpaene(R,x,z,1.3,20);
    const b=biber(g);b.scale.setScalar(.9);b.position.set(-3.2,0,-3.1);b.rotation.y=seTierRot(-1,.5);leben(b);R.k(-3.2,-3.1,.6)})();
  /* abgenagte Stümpfe mit Spitze und ein gefällter Stamm */
  [[4.0,1.4,1],[6.8,2.4,.8],[-6.2,-3.0,.9],[-7.8,3.2,.7]].forEach(p=>{const s=p[2];cyl(.3*s,.45*s,0x6a4a32,p[0],.22*s,p[1],g,true);cone(.3*s,.42*s,0xd8b880,p[0],.45*s+.21*s,p[1],g);R.k(p[0],p[1],.38*s);seSpaene(R,p[0],p[1],.9,8)});
  (function(){const s=grp(7.2,0,-.2,g);const c=cyl(.3,4.6,0x6a4a32,0,.3,0,s,true);c.rotation.z=Math.PI/2;cone(.3,.5,0xd8b880,-2.55,.3,0,s).rotation.z=Math.PI/2;box(1.2,.03,.4,0xcfa86a,.6,.6,0,s);box(.8,.03,.35,0xcfa86a,-1,.59,.05,s);R.linie(4.6,-.2,9.6,-.2,.35)})();
  /* Menschen beobachten die Biber vom Ufer */
  (function(){const r=seRot(4.6,-7.4);const m=szR(R,-.6,-.6,r,2,{});m.ar.rotation.x=-2.1;bewegt(m.ar,t=>{m.ar.rotation.z=Math.sin(t*1.5)*.15})})();
  (function(){const m=szR(R,1.8,-.8,2.7,7,{s:1,sitzt:1});armSchwung(m,'al',.6,.2,1,1)})();
  (function(){stammbank(...P(-4.6,.8),R.ry);szR(R,-4.6,.8,Math.PI,4,{sitzt:1,y:.75,hr:0xd8d4cc})})();
  (function(){const m=szR(R,-2.4,2.2,2.4,9,{s:1});armSchwung(m,'ar',1.2,.3,1.8,0)})();
  /* eine Frau sammelt Biberspäne als Zunder */
  (function(){const m=szR(R,2.8,2.8,-2.6,1,{korb:1});armSchwung(m,'ar',.3,.4,1.6,0);m.al.rotation.x=-.4})();
  /* Ufer: Schilf, Weiden, Libelle */
  seSchilf(R,-8.4,-4.6,10,1.3);seSchilf(R,8.6,-1.8,10,1.1);seSchilf(R,-5.6,-4.2,6,.8);
  weide(...P(-8.6,1.2),.85);weide(...P(8.8,4.4),.8);libelle(...P(2,-5.6),2.2,1.2,3,0x2a9ad8);
  seBlumen(R,-3,6.2,1.6,10,2);seBlumen(R,4.6,6.4,1.4,8,0);seSteine(R,0,-3.2,4,14);
  [[-6.8,6.4],[7.6,7.2]].forEach(p=>{const q=P(p[0],p[1]);busch(q[0],q[1],.8)})}

function etappeSeen(){[ortFischreusen,ortWerft,ortMuschel,ortHasel,ortWolf,ortBiber].forEach(f=>{try{f()}catch(e){console.error('Fehler in etappeSeen/'+f.name+':',e)}})}
/* ---------- Teil werkzeug.js ---------- */
/* ==================== Gebiet Feuerstein und Werkzeug (Kürzel wz) ==================== */
/* Sechs Orte auf hellen Kalkhügeln mit Wiese: Feuerstein-Bergwerk, Faustkeil-Werkstatt, Geweih- und Knochenwerkstatt, Birkenpech-Kocher, Tauschplatz, Sternenplatz.
   Lokale Koordinaten je Ort: +z zeigt zum Eingang (Stichweg); der Streifen |x|<2.5 vom Eingang bis etwa zur Mitte bleibt frei. */
const WZ_KALK=0xeae4d4,WZ_KALKD=0xd6cebb,WZ_RINDE=0xf4f1e8,WZ_GEWEIH=0xcdb88e,WZ_BERN=0xe8962a,WZ_PECH=0x1e1a18,WZ_GLUT=0xff6a1a,WZ_SAND=0xc6a272,WZ_GRAU=0xd8d4cc;
/* fester Zufall (immer gleich) */
const wzZ=i=>{const v=Math.sin(i*127.1+311.7)*43758.5453;return v-Math.floor(v)};
/* Drehung, damit eine Figur bei (x,z) nach (tx,tz) schaut */
function wzRot(x,z,tx,tz){return Math.atan2(tx-x,tz-z)}
/* Punkt (px,pz) einer gedrehten Untergruppe (Lage lx,lz, Drehung ry) in Ortskoordinaten */
function wzP(lx,lz,ry,px,pz){const c=Math.cos(ry),s=Math.sin(ry);return[lx+px*c+pz*s,lz-px*s+pz*c]}
/* Haufen Feuersteinknollen (weiße Kalkrinde, einige aufgeschlagen und dunkel) */
function wzKnollen(R,lx,lz,n,ra,y0,k0){for(let i=0;i<n;i++){const a=i*2.4+(k0||0),r=ra*Math.sqrt((i+.5)/n),x=lx+Math.cos(a)*r,z=lz+Math.sin(a)*r,s=.15+wzZ(i+(k0||0))*.1,h=(1-r/ra)*ra*.45;R.i('sph',x,(y0||0)+h+s*.6,z,s*1.25,s*.85,s,i%4?WZ_KALK:FLINT,a)}}
/* Splitter beim Zuschlagen */
function wzSplitter(R,lx,lz,n,ra,k0){for(let i=0;i<n;i++){const a=i*2.4+(k0||0),r=ra*Math.sqrt((i+.5)/n);R.i('box',lx+Math.cos(a)*r,.11,lz+Math.sin(a)*r,.1+wzZ(i)*.08,.03,.07+wzZ(i+9)*.06,[FLINT,0x5e5e66,0x75757c,WZ_KALK][i%4],a)}}
/* Wiesenrand: Gras und Blumen als Instanzen */
function wzWiese(R,lx,lz,n,ra,k0){for(let i=0;i<n;i++){const a=i*2.4+(k0||0),r=ra*Math.sqrt((i+.5)/n),x=lx+Math.cos(a)*r,z=lz+Math.sin(a)*r;
  if(i%3===0){const h=.35+wzZ(i+k0)*.3;R.i('cyl',x,h/2,z,.03,h,.03,0x3f9a46);R.i('blm',x,h+.04,z,.13,.1,.13,BLF[(i+(k0||0))%6])}else{const h=.5+wzZ(i*3+(k0||0))*.5;R.i('con',x,h/2,z,.1,h,.1,i%2?0x4aa040:0x5fae48)}}}
/* Ring aus Büschen, Gras und Blumen am Rand eines Orts; die Eingangsseite (+z) bleibt frei */
function wzRand(R,ra,n,k0){for(let i=0;i<n;i++){const a=i/n*6.283+(k0||0)*.1,x=Math.cos(a)*ra,z=Math.sin(a)*ra;if(z>0&&Math.abs(x)<4.6)continue;const q=R.P(x,z);if(i%3===0)busch(q[0],q[1],.8+wzZ(i+k0)*.35,i%2?0x3f8a3a:0x4a9440);else wzWiese(R,x,z,6,1.1,i*7+(k0||0))}}
/* ausgebreitetes Fell (flach, mit Beinlappen) */
function wzFell(par,x,y,z,w,d,col,ry){const g=grp(x,y,z,par);g.rotation.y=ry||0;box(w,.05,d,col,0,.025,0,g);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>sph(.2,col,p[0]*w*.5,.025,p[1]*d*.32,g,1.4,.12,1));sph(.22,col,0,.025,d*.5,g,1,.12,1.3);return g}
/* Leiter aus Stangen (Untergruppe; kippt mit tilt nach +z) */
function wzLeiter(par,x,y,z,h,ry,tilt){const g=grp(x,y,z,par);g.rotation.order='YXZ';g.rotation.y=ry||0;g.rotation.x=tilt||0;[-.32,.32].forEach(s=>cyl(.06,h,HOLZD,s,h/2,0,g));for(let i=1;i<h/.42;i++){const c=cyl(.04,.7,HOLZ,0,i*.42,0,g);c.rotation.z=Math.PI/2}return g}
/* Geweihhacke in der rechten Hand (Stiel und Sprosse als Spitze) */
function wzHacke(m){const h=inHand(m,WZ_GEWEIH,.8,.08);const c=cone(.06,.5,WZ_GEWEIH,0,-.74,-.22,h);c.rotation.x=-Math.PI/2;return h}
/* abgeworfene Geweihstange, liegend (Instanzen): Stange in zwei Stücken, Sprossen nach oben */
function wzStange(R,lx,lz,a,s,y0){s=s||1;y0=y0||0;const c=Math.cos(a),sn=-Math.sin(a);R.i('box',lx,y0+.08*s,lz,1.1*s,.13*s,.13*s,WZ_GEWEIH,a);R.i('box',lx+c*.95*s,y0+.08*s,lz+sn*.95*s,.9*s,.11*s,.11*s,WZ_GEWEIH,a+.45);R.i('sph',lx-c*.55*s,y0+.1*s,lz-sn*.55*s,.14*s,.12*s,.14*s,0xb8a27a);
  [[-.2,.34],[.3,.42],[1.2,.38]].forEach((t,k)=>{const d=t[0]*s,x=lx+c*d+(k===2?Math.cos(a+.45)*.3*s:0),z=lz+sn*d+(k===2?-Math.sin(a+.45)*.3*s:0);R.i('con',x,y0+.1*s+t[1]*s/2,z,.05*s,t[1]*s,.05*s,WZ_GEWEIH)})}
/* einzelner Knochen (Instanzen) */
function wzKnochen(R,lx,lz,a,s){s=s||1;const c=Math.cos(a)*.26*s,sn=-Math.sin(a)*.26*s;R.i('box',lx,.11,lz,.5*s,.08*s,.08*s,KNOCHEN,a);R.i('sph',lx+c,.12,lz+sn,.08*s,.07*s,.1*s,KNOCHEN,a);R.i('sph',lx-c,.12,lz-sn,.08*s,.07*s,.1*s,KNOCHEN,a)}
/* Dach auf Pfosten (Pultdach: vorne hoch, hinten tief), Untergruppe in Ortskoordinaten; Pfosten werden Hindernisse */
function wzPultdach(R,lx,lz,ry,w,d,hv,hh,farben){const g=grp(lx,0,lz,R.g);g.rotation.y=ry;const xs=[-w/2+.2,0,w/2-.2];xs.forEach(x=>{cyl(.13,hv,HOLZD,x,hv/2,d/2,g,true);cyl(.13,hh,HOLZD,x,hh/2,-d/2,g,true);const p=wzP(lx,lz,ry,x,d/2),q=wzP(lx,lz,ry,x,-d/2);R.k(p[0],p[1],.25);R.k(q[0],q[1],.25)});
  const L=Math.hypot(d+.6,hv-hh),th=-Math.atan2(hv-hh,d),n=farben.length;farben.forEach((f,i)=>{const r=box(w/n+.05,.12,L,f,-w/2+(i+.5)*w/n,(hv+hh)/2+.08,0,g,true);r.rotation.x=th});
  const bv=box(w+.2,.16,.16,HOLZ,0,hv,d/2,g);const bh=box(w+.2,.16,.16,HOLZ,0,hh,-d/2,g);
  /* Rückseite und Seiten sperren (dort hängt das Dach tief); nur vorne offen */
  [[-w/2,-d/2,w/2,-d/2],[-w/2,-d/2,-w/2,d/2],[w/2,-d/2,w/2,d/2]].forEach(l=>{const a=wzP(lx,lz,ry,l[0],l[1]),b=wzP(lx,lz,ry,l[2],l[3]);R.linie(a[0],a[1],b[0],b[1],.3)});return g}
/* Figur läuft eine feste Runde (geschlossen) oder hin und zurück (pendel) */
function wzGehen(R,pts,i,o,v,ph,geschlossen){const B=geschlossen?bahn(pts):pendel(pts,.75);const w=grp(0,0,0,R.g),m=szFig(0,0,Math.PI/2,szo(i,o),w);
  bewegt(w,t=>{const p=B.at(t*v+ph*B.L);w.position.set(p[0],0,p[1]);w.rotation.y=Math.atan2(-p[3],p[2]);const q=Math.sin(t*5.5+ph*7)*.6;m.bl.rotation.x=q;m.br.rotation.x=-q});return m}
/* liegende Figur auf einem Fell, schaut in den Himmel; (lx,lz) = Füße, Kopf zeigt in Richtung ry (lokal -z der Untergruppe) */
function wzLiegen(R,lx,lz,ry,i,o){const oo=szo(i,o),s=oo.s,w=grp(lx,.2*s+.05,lz,R.g);w.rotation.y=ry;wzFell(w,0,-.2*s-.03,-1.3*s,1.4*s,3.2*s,FELL[(i+3)%5],0);cyl(.24*s,.9*s,FELL[(i+1)%5],0,.05*s,-2.4*s,w).rotation.z=Math.PI/2;
  const m=szFig(0,0,0,oo,w);m.g.rotation.x=-Math.PI/2+.15;const c=wzP(lx,lz,ry,0,-1.3*s);R.k(c[0],c[1],.9*s);return m}
/* Korb mit Henkel und Inhalt (Ortskoordinaten), mit Hindernis */
function wzKorb(R,lx,lz,inhalt,s){const k=korbS(R.g,lx,0,lz,inhalt,s||1);R.k(lx,lz,.45*(s||1));return k}

/* ---------- 1. Feuerstein-Bergwerk ---------- */
function wzSchacht(R,lx,lz,ra){const g=R.g;cyl(ra,.04,0x1a1612,lx,.13,lz,g);cyl(ra*.7,.04,0x0e0c0a,lx,.14,lz,g);
  const t=new THREE.Mesh(new THREE.TorusGeometry(ra+.25,.34,6,18),mat(WZ_KALK));t.rotation.x=Math.PI/2;t.position.set(lx,.12,lz);t.scale.z=.7;g.add(t);
  [-1,1].forEach(s=>{const a=cyl(.15,2*ra+1.3,HOLZD,lx,.3,lz+s*(ra+.45),g,true);a.rotation.z=Math.PI/2;const b=cyl(.15,2*ra+1.3,HOLZ,lx+s*(ra+.45),.52,lz,g,true);b.rotation.x=Math.PI/2});
  R.k(lx,lz,ra+.75)}
function ortBergwerk(){const R=rahmen('Feuerstein-Bergwerk'),g=R.g;
  R.sch(0,0,15.6,0xd8d0b8,.08);
  /* helle, zertretene Kalkflächen um die Schächte und am Lager */
  [[-6,-1,3.4],[5,-2,3.2],[-6,8,2.9],[9.6,6.6,3.2]].forEach(p=>R.sch(p[0],p[1],p[2],0xe9e3d2,.1));
  /* Kalkhügel hinten mit Abbaukante, Feuerstein liegt darin in dunklen Bändern; oben Gras */
  sph(1,WZ_KALK,0,0,-12.6,g,7.5,3,3.4).castShadow=true;sph(1,0x7fae52,0,.8,-13.4,g,7,2.6,3);
  for(let i=0;i<22;i++){const x=-5.6+i*.53,y=i%2?.95:1.75,f=1-(x/7.5)*(x/7.5)-(y/3)*(y/3);if(f<=0)continue;R.i('sph',x,y,-12.6+3.4*Math.sqrt(f)-.02,.2,.16,.14,FLINT,i)}
  for(let i=0;i<16;i++){const x=-6+i*.8;R.i('blm',x,2.6+wzZ(i)*.5,-12.8-wzZ(i+3),.5,.3,.4,0x6aa84a,i)}
  [-5,-2.5,0,2.5,5].forEach(x=>R.k(x,-12.6,3.4*Math.sqrt(1-(x/7.5)*(x/7.5))));
  /* Kalkbrocken und Knollen am Fuß des Hügels */
  for(let i=0;i<18;i++){const x=-6+i*.7,z=-8.9+wzZ(i)*.7;R.i('sph',x,.18,z,.22+wzZ(i+4)*.18,.16,.2,i%3?WZ_KALK:WZ_KALKD,i)}
  wzKnollen(R,-.4,-8.6,9,.8,0,3);
  /* zwei Bergleute schlagen mit Geweihhacken Kalk und Feuerstein aus der Wand */
  [[-3,-8.1,0],[2.8,-8.2,1]].forEach(p=>{const m=szR(R,p[0],p[1],Math.PI+(p[2]?.2:-.2),p[2]?2:5,{});wzHacke(m);armSchwung(m,'ar',1.9,.7,3,p[2]*2);armSchwung(m,'al',1.7,.6,3,p[2]*2)});
  /* Abraumhalden aus Kalk mit etwas Gras */
  [[-11.6,-5,2.8],[11.6,-6,2.6]].forEach((p,k)=>{sph(1,WZ_KALKD,p[0],0,p[1],g,p[2],p[2]*.55,p[2]).castShadow=true;R.k(p[0],p[1],p[2]*.95);for(let i=0;i<6;i++){const a=i*1.1+k;R.i('blm',p[0]+Math.cos(a)*p[2]*.6,p[2]*.38,p[1]+Math.sin(a)*p[2]*.6,.4,.15,.3,0x7aae50,a)}});
  /* Schacht 1: Dreibein über dem Schacht, ein Korb mit Knollen wird am Seil hochgezogen */
  wzSchacht(R,-6,-1,1.3);
  (function(){const d=grp(-6,0,-1,g),ph=.42;[0,2.094,4.189].forEach(a=>{const c=cyl(.1,Math.hypot(1.9,4.3),HOLZD,Math.cos(a)*.95,2.15,Math.sin(a)*.95,d,true);c.rotation.set(-Math.sin(a)*ph,0,Math.cos(a)*ph)});sph(.22,HOLZ,0,4.3,0,d);
    const seil=cyl(.03,1,0xb89a6a,0,3,0,d),kb=grp(0,0,0,d);korbS(kb,0,0,0,WZ_KALK,1.1);seil.userData.keep=1;
    bewegt(kb,t=>{const u=(Math.sin(t*.5)+1)/2,y=-1.1+u*3.2;kb.position.y=y;const L=4.2-(y+.5);seil.scale.y=L;seil.position.y=4.2-L/2});
    const m=szR(R,-3.2,.5,wzRot(-3.2,.5,-6,-1),1,{});bewegt(m.ar,t=>{m.ar.rotation.x=-(2.2+Math.sin(t*2)*.45)});bewegt(m.al,t=>{m.al.rotation.x=-(2.2-Math.sin(t*2)*.45)})})();
  /* Schacht 2: Hebebaum mit Gegengewicht, am Ende hängt ein Korb */
  wzSchacht(R,5,-2,1.3);
  (function(){const L=grp(7.2,0,-2,g);cyl(.18,2.9,HOLZD,0,1.45,0,L,true);[-1,1].forEach(s=>{const c=cyl(.07,.6,HOLZD,0,3.05,s*.16,L);c.rotation.x=s*.3});R.k(7.2,-2,.35);
    const pv=grp(0,2.9,0,L);box(5,.2,.2,HOLZ,.2,0,0,pv,true);sph(.5,STEIN,2.45,-.35,0,pv,1,.9,1);cyl(.03,.4,0xb89a6a,2.45,.05,0,pv);
    const tip=grp(-2.2,0,0,pv);cyl(.03,2.2,0xb89a6a,0,-1.1,0,tip);korbS(tip,0,-2.6,0,WZ_KALK,1.05);
    bewegt(pv,t=>{pv.rotation.z=Math.sin(t*.55)*.4;tip.rotation.z=-pv.rotation.z});R.k(9.6,-2,.7);
    const m=szR(R,10.2,-.4,wzRot(10.2,-.4,9.6,-2),3,{});bewegt(m.ar,t=>{m.ar.rotation.x=-(1.9+Math.sin(t*.55)*.35)});bewegt(m.al,t=>{m.al.rotation.x=-(1.9+Math.sin(t*.55)*.35)})})();
  /* Schacht 3: Leiter, ein Bergmann steigt heraus und reicht eine Knolle nach oben */
  wzSchacht(R,-6,8,1.2);wzLeiter(g,-6,-1.6,8.5,3.8,0,.3);
  (function(){const m=szR(R,-6,7.7,0,4,{y:-1.55,j:FELL[2]});m.ar.rotation.x=-2.5;sph(.2,WZ_KALK,0,-.1,.12,grp(0,-.85,.1,m.ar),1.2,.9,1);bewegt(m.ar,t=>{m.ar.rotation.x=-(2.4+Math.sin(t*1.2)*.2)});m.al.rotation.x=-1.4;
    const n=szR(R,-6,10.9,Math.PI,6,{st:'zoepfe'});n.al.rotation.x=-1.3;n.ar.rotation.x=-1.3;korbS(grp(0,-.85,.25,n.ar),0,0,0,WZ_KALK,.7)})();
  /* Lagerplatz: Pultdach aus Rinde, darunter wird sortiert; davor ein Haufen Knollen und Körbe */
  wzPultdach(R,12,6.4,-Math.PI/2,5.2,2.8,3.3,1.8,[0x8a6a48,0x7a5a3a,0x9a7a52]);
  (function(){const m=szR(R,12.4,6.2,-Math.PI/2,7,{sitzt:1});m.ar.rotation.x=-1;bewegt(m.ar,t=>{m.ar.rotation.x=-(.9+Math.sin(t*2.4)*.35);m.ar.rotation.z=Math.sin(t*1.2)*.3});m.al.rotation.x=-.9;
    wzKorb(R,11,5.2,WZ_KALK,.9);wzKorb(R,11,7.3,FLINT,.9)})();
  wzKnollen(R,8.6,7.9,26,1.4,0,11);R.k(8.6,7.9,1.3);
  [[10.4,10.2,WZ_KALK],[11.4,9.4,FLINT],[9.2,10.9,null]].forEach(p=>wzKorb(R,p[0],p[1],p[2],1));
  /* Stapel Geweihhacken und ein Wasserkrug */
  for(let i=0;i<4;i++)wzStange(R,12.6-i*.2,1.6+i*.5,.3+i*.3,.8,i*.06);R.k(12.4,2.4,1);
  gefaess(g,13.2,0,3.8,.9,0x9a6a42);
  /* Trägerin bringt Knollen vom Schacht zum Lager */
  (function(){const m=wzGehen(R,[[6.4,.7],[8,2.6],[8,5.4],[6.8,6.3],[5.6,4.2],[5.3,1.8]],8,{st:'pferd',lang:1},.9,0,true);korbS(m.kopf,0,.42,0,WZ_KALK,.75)})();
  /* Sortierplatz in der Mitte: Knollen, Körbe, eine Trage aus Stangen */
  wzKnollen(R,.2,-4.4,14,1,0,21);R.k(.2,-4.4,1);wzKorb(R,1.8,-3.2,WZ_KALK,.9);wzKorb(R,-2.2,-4.8,FLINT,.9);
  (function(){const t=grp(-.6,0,-1.6,g);t.rotation.y=.25;[-.45,.45].forEach(x=>{const c=cyl(.06,3.2,HOLZ,x,.2,0,t);c.rotation.x=Math.PI/2});for(let i=0;i<6;i++)box(1.1,.06,.12,HOLZD,0,.27,-1+i*.4,t);for(let i=0;i<7;i++)sph(.2,i%3?WZ_KALK:FLINT,-.25+(i%3)*.25,.42,-.8+Math.floor(i/3)*.6,t,1.2,.85,1);R.k(-.6,-1.6,.9);R.k(-.25,-.3,.6);R.k(-.95,-2.9,.6)})();
  /* Stangen zum Abstützen der Schächte und eine zweite Halde am dritten Schacht */
  for(let i=0;i<5;i++){const c=cyl(.12,3.4,HOLZ,-10.2+(i%3)*.26,.14+Math.floor(i/3)*.24,-1+(i>2?.13:0),g);c.rotation.x=Math.PI/2}R.k(-10,-1,.8);R.k(-10,.6,.6);R.k(-10,-2.6,.6);
  sph(1,WZ_KALKD,-10,0,10.2,g,2,1.1,1.8).castShadow=true;R.k(-10,10.2,1.8);for(let i=0;i<4;i++)R.i('blm',-10+Math.cos(i*1.6)*1.2,.75,10.2+Math.sin(i*1.6)*1.1,.35,.12,.3,0x7aae50,i);
  for(let i=0;i<30;i++){const a=i*2.4,r=3+Math.sqrt(i/30)*10,x=Math.cos(a)*r,z=Math.sin(a)*r;if(z>4&&Math.abs(x)<3.5)continue;const h=.4+wzZ(i)*.4;R.i('con',x,h/2,z,.09,h,.09,i%2?0x7aae50:0x8ab45a)}
  /* Kind schaut dem Hochziehen zu */
  szR(R,-2.8,3.6,wzRot(-2.8,3.6,-6,-1),4,{s:1});
  /* Rastplatz mit kleinem Feuer und Holzscheiten */
  feuer(...R.P(-11.2,2.8),.65);
  for(let i=0;i<5;i++){const c=cyl(.16,1.6,i%2?HOLZ:HOLZD,-12.8,.18+Math.floor(i/3)*.3,5.2+(i%3)*.34+(i>2?.17:0),g);c.rotation.z=Math.PI/2}R.k(-12.8,5.6,.9);
  /* Wiese, Büsche und Steine am Rand */
  wzRand(R,14.6,26,1);
  [[-9,4.6],[4,10],[-13,-1]].forEach((p,i)=>wzWiese(R,p[0],p[1],10,1.2,i*13));
  for(let i=0;i<10;i++){const a=i*.63+.2,x=Math.cos(a)*(9+wzZ(i)*4),z=Math.sin(a)*(9+wzZ(i)*4)-2;if(z>4&&Math.abs(x)<4)continue;R.i('sph',x,.15,z,.3,.2,.26,WZ_KALK,a)}}

/* ---------- 2. Faustkeil-Werkstatt ---------- */
function ortFaustkeil(){const R=rahmen('Faustkeil-Werkstatt'),g=R.g;
  R.sch(0,0,9.6,0xcbc0a4,.08);R.sch(0,-1.8,4.6,0xb6ac94,.1);
  /* Windschutz mit Felldach hinten; darunter die Reihe vom Knollen bis zum fertigen Faustkeil */
  wzPultdach(R,0,-7.3,0,8.4,2.6,3,1.7,[FELL[0],FELL[1],FELL[3]]);
  box(6.8,.55,1.0,0xb8b0a0,0,.275,-6.9,g,true);R.kasten(0,-7.2,8.8,2.9);
  sph(.44,WZ_KALK,-2.9,.86,-6.9,g,1.1,.8,1);
  sph(.42,WZ_KALK,-1.75,.86,-6.9,g,1.1,.8,1);sph(.34,FLINT,-1.75,.88,-6.55,g,1,.85,.25);
  sph(.4,0x55555c,-.6,.82,-6.9,g,.9,.7,1.15);sph(.15,WZ_KALK,-.45,1.05,-6.95,g);
  sph(.48,0x5a5a62,.5,.98,-6.9,g,.8,1,.45);
  sph(.48,FLINT,1.6,1.0,-6.9,g,.62,1.12,.24);
  for(let i=0;i<3;i++)box(.1,.03,.75,0x5e5e66,2.45+i*.24,.57,-6.9,g).rotation.y=(i-1)*.15;
  [3.15,3.25].forEach((x,i)=>cyl(.2,.05,0x60606a,x,.58,-6.75+i*.4-.2,g));
  /* drei Personen schlagen am Schlagplatz Feuerstein zu; vor jeder ein Amboss-Stein und viele Splitter */
  [[-3.2,-2.4],[0,-3.8],[3.2,-2.4]].forEach((p,i)=>{const r=wzRot(p[0],p[1],0,1),ax=p[0]+Math.sin(r)*1,az=p[1]+Math.cos(r)*1;
    wzFell(g,p[0],.1,p[1],1.3,1.1,FELL[(i+2)%5],r);const m=szR(R,p[0],p[1],r,[1,3,5][i],{sitzt:1});
    const h=grp(0,-.8,.12,m.ar);sph(.15,0x9a9488,0,0,0,h,1,.8,1);armSchwung(m,'ar',.95,.35,7,i*1.7);
    const hl=grp(0,-.8,.14,m.al);sph(.17,FLINT,0,0,.05,hl,1.1,.8,1);m.al.rotation.x=-.85;
    sph(.45,STEIN,ax,.2,az,g,1.2,.55,1);R.k(ax,az,.55);wzSplitter(R,ax,az,26,1.3,i*5);wzKnollen(R,p[0]+Math.sin(r+1.6)*.9,p[1]+Math.cos(r+1.6)*.9,3,.3,0,i)});
  /* links: Fell mit fertigen Klingen und Schabern, eine Frau prüft eine Klinge */
  (function(){wzFell(g,-6.6,.1,-1.6,2.2,1.6,FELL[3],.35);for(let i=0;i<5;i++)R.i('box',-7.3+i*.32,.15,-1.9+i*.08,.07,.03,.55,0x5a5a62,.35+(i%2)*.2);for(let i=0;i<3;i++)R.i('cyl',-6.3+i*.36,.15,-1.0-i*.1,.15,.04,.15,0x60606a);R.k(-6.6,-1.6,1.1);
    const m=szR(R,-6.9,-3.4,wzRot(-6.9,-3.4,-6.6,-1.6),2,{sitzt:1});m.ar.rotation.x=-1.5;box(.07,.03,.5,0x5a5a62,0,-.05,.1,grp(0,-.85,.1,m.ar));bewegt(m.ar,t=>{m.ar.rotation.z=Math.sin(t*.9)*.25})})();
  /* vorne links: Lehrerin zeigt zwei Kindern einen fertigen Faustkeil */
  (function(){const m=szR(R,-5.8,2.4,wzRot(-5.8,2.4,-5.4,4.4),6,{hr:WZ_GRAU});const h=grp(0,-.85,.1,m.ar);sph(.3,FLINT,0,-.1,.14,h,.7,1.1,.3);armSchwung(m,'ar',1.7,.15,1.3,0);
    szR(R,-4.4,4.4,wzRot(-4.4,4.4,-5.8,2.4),4,{s:1});szR(R,-6.8,4.4,wzRot(-6.8,4.4,-5.8,2.4),9,{s:1})})();
  /* rechts: Nachschub aus dem Bergwerk; Knollenhaufen und Körbe */
  wzKnollen(R,6.8,-2.6,18,1.1,0,5);R.k(6.8,-2.6,1.1);
  [[7.8,-.4,WZ_KALK],[8.2,.8,FLINT]].forEach(p=>wzKorb(R,p[0],p[1],p[2],1));
  (function(){const m=wzGehen(R,[[4.4,4.4],[6.4,4.6],[7.2,2.6],[5.8,1],[4.4,2.2]],7,{},.8,.3,true);korbS(m.kopf,0,.42,0,WZ_KALK,.75)})();
  /* Rand: Büsche, Wiese, ein paar Knollen */
  wzRand(R,9,18,2);wzWiese(R,5.6,6.6,8,1,21);wzWiese(R,-8,1.6,8,1,23)}

/* ---------- 3. Geweih- und Knochenwerkstatt ---------- */
function ortGeweih(){const R=rahmen('Geweih- und Knochenwerkstatt'),g=R.g;
  R.sch(0,0,9.6,0xc9bea0,.08);R.sch(0,-5.9,4.6,0xb8ab8a,.1);
  /* Unterstand mit Grassodendach */
  (function(){const h=grp(0,0,-6,g);[-3.8,0,3.8].forEach(x=>[-1.7,1.7].forEach(z=>cyl(.14,3.4,HOLZD,x,1.7,z,h,true)));giebel(h,8,3.4,3.4,0x6a7a3a,HOLZD,.5);R.kasten(0,-6,8.2,3.7)})();
  /* Werkbank aus einem Stamm, darauf Geweih, Nadeln, Haken */
  (function(){const c=cyl(.32,4,HOLZ,0,.72,-6.1,g,true);c.rotation.z=Math.PI/2;[-1.6,1.6].forEach(x=>box(.5,.45,.6,STEIN,x,.22,-6.1,g));
    wzStange(R,-1.2,-6.1,.1,.8,.95);for(let i=0;i<5;i++)box(.025,.025,.4,KNOCHEN,.3+i*.12,1.06,-6.1,g);
    for(let i=0;i<3;i++){const t=new THREE.Mesh(new THREE.TorusGeometry(.1,.025,4,8,Math.PI*1.3),mat(KNOCHEN));t.rotation.x=Math.PI/2;t.position.set(1.2+i*.28,1.06,-6.05);g.add(t)}})();
  /* Schnitzer an der Werkbank und eine Frau, die mit einer Knochennadel näht */
  (function(){const m=szR(R,.4,-7.2,0,0,{});m.ar.rotation.x=-1.2;inHand(m,FLINT,.25,.08);bewegt(m.ar,t=>{m.ar.rotation.x=-(1.15+Math.sin(t*4)*.2)});m.al.rotation.x=-1.1;
    const n=szR(R,-2.8,-6.9,.2,1,{sitzt:1,lang:1});box(.9,.06,.7,FELL[4],0,1.3,.35,n.g);n.al.rotation.x=-1;n.ar.rotation.x=-1.1;inHand(n,KNOCHEN,.2,.03);bewegt(n.ar,t=>{n.ar.rotation.x=-(1.0+Math.max(0,Math.sin(t*2.6))*.5)})})();
  /* Haufen abgeworfener Geweihstangen; ein Kind sucht sich eine aus */
  for(let i=0;i<14;i++){const a=i*2.1,r=Math.sqrt(i/14)*1.5;wzStange(R,-6+Math.cos(a)*r,.5+Math.sin(a)*r,a,1.25+wzZ(i)*.35,(1-r/1.5)*.5)}R.k(-6,.5,1.8);
  /* Gestell, an dem Geweihstangen zum Trocknen hängen */
  (function(){const h=grp(6.2,0,3.6,g);h.rotation.y=-.5;[-1.4,1.4].forEach(x=>cyl(.1,2.8,HOLZD,x,1.4,0,h,true));const q=cyl(.08,3.2,HOLZ,0,2.7,0,h);q.rotation.z=Math.PI/2;
    for(let i=0;i<4;i++){const a=grp(-1+i*.66,2.65,0,h);a.rotation.z=(i%2?.15:-.15);cyl(.07,1.3,WZ_GEWEIH,0,-.65,0,a);[[-.35,.5],[-.8,-.5],[-1.1,.4]].forEach(t=>{const c=cone(.04,.4,WZ_GEWEIH,t[1]*.2,t[0],0,a);c.rotation.z=-t[1]*1.6})}
    const A=wzP(6.2,3.6,-.5,-1.4,0),B=wzP(6.2,3.6,-.5,1.4,0);R.linie(A[0],A[1],B[0],B[1],.25);wzKorb(R,4.6,4.8,WZ_GEWEIH,1.1);wzKorb(R,7.6,1.6,KNOCHEN,.9)})();
  (function(){const m=szR(R,-4.1,2.4,wzRot(-4.1,2.4,-6,.5),4,{s:1});m.ar.rotation.x=-1;const h=grp(0,-.8,.1,m.ar);const c=cyl(.06,.9,WZ_GEWEIH,0,-.1,.3,h);c.rotation.x=1.2;cone(.04,.3,WZ_GEWEIH,0,.1,.55,h);armSchwung(m,'ar',.9,.25,1.5,0)})();
  /* ein Mann spaltet eine Geweihstange mit Keil und Schlagstein */
  (function(){box(.9,.45,.7,STEIN,-3.4,.22,-1.4,g,true);R.k(-3.4,-1.4,.6);const a=grp(-3.4,.5,-1.4,g);a.rotation.y=.4;box(1.2,.12,.12,WZ_GEWEIH,0,.06,0,a);cone(.05,.3,WZ_GEWEIH,-.3,.25,0,a);cone(.05,.3,WZ_GEWEIH,.25,.25,0,a);cone(.06,.25,HOLZ,0,.25,.04,a);
    const m=szR(R,-3.4,-2.7,0,8,{sitzt:1});const h=grp(0,-.8,.12,m.ar);sph(.15,0x8a8478,0,0,0,h,1,.8,1);armSchwung(m,'ar',1.1,.4,4,0);m.al.rotation.x=-1.1;
    for(let i=0;i<14;i++){const a2=i*2.4,r=.6+Math.sqrt(i/14)*.9;R.i('box',-3.4+Math.cos(a2)*r,.12,-1.4+Math.sin(a2)*r,.12,.03,.05,i%2?KNOCHEN:WZ_GEWEIH,a2)}})();
  /* zwei Schleifsteine aus Sandstein: hier werden Nadeln und Spitzen glatt geschliffen */
  [[4.4,-1.8,.4],[6.6,.6,-.5]].forEach((p,i)=>{const s=box(1.3,.35,.75,WZ_SAND,p[0],.18,p[1],g,true);s.rotation.y=p[2];R.k(p[0],p[1],.75);for(let k=0;k<3;k++)R.i('box',p[0]+(k-1)*.3,.37,p[1],.04,.02,.3,KNOCHEN,p[2]+.3*k);
    const fx=p[0]+Math.sin(p[2]+(i?-1.3:1.3))*1.1,fz=p[1]+Math.cos(p[2]+(i?-1.3:1.3))*1.1,m=szR(R,fx,fz,wzRot(fx,fz,p[0],p[1]),[3,7][i],{sitzt:1});inHand(m,KNOCHEN,.35,.05);
    bewegt(m.ar,t=>{m.ar.rotation.x=-(1.15+Math.sin(t*3+i)*.22)});bewegt(m.al,t=>{m.al.rotation.x=-(1.15+Math.sin(t*3+i)*.22)})});
  /* vorne links: Fell mit fertigen Dingen aus Geweih und Knochen; eine Ältere zeigt sie */
  (function(){wzFell(g,-5.2,.1,5,2.6,1.7,FELL[1],-.25);const I=(k,x,y,z,sx,sy,sz,c,r)=>{const q=wzP(-5.2,5,-.25,x,z);R.i(k,q[0],y,q[1],sx,sy,sz,c,(r||0)-.25)};
    for(let k=0;k<2;k++){I('box',-.7+k*.6,.16,.1,.08,.07,.95,HOLZ);I('box',-.7+k*.6,.18,-.42,.42,.11,.13,WZ_GEWEIH);I('con',-.92+k*.6,.2,-.42,.05,.14,.05,WZ_GEWEIH)}
    for(let k=0;k<6;k++)I('box',.4+k*.12,.14,-.3,.025,.025,.42,KNOCHEN);for(let k=0;k<4;k++){I('box',.5+k*.2,.14,.35,.05,.04,.18,KNOCHEN,.4);I('box',.56+k*.2,.14,.47,.12,.04,.04,KNOCHEN)}R.k(-5.2,5,1.2);
    const m=szR(R,-6.4,6.6,wzRot(-6.4,6.6,-3.5,5.5),2,{sitzt:1,hr:WZ_GRAU,lang:1});m.ar.rotation.x=-1.9;inHand(m,KNOCHEN,.4,.03);armSchwung(m,'ar',1.8,.15,1.4,0)})();
  /* einzelne Knochen in einem Korb und am Boden */
  wzKorb(R,-7.6,-2.2,KNOCHEN,1);for(let i=0;i<5;i++)wzKnochen(R,-7.2+i*.45,-1+wzZ(i)*.6,i*1.3,1);
  /* Trockengestell mit Fellen, zwei bewegen sich im Wind */
  (function(){const x0=6.8,z0=-4.8,ry=-.9,h=grp(x0,0,z0,g);h.rotation.y=ry;[-1.7,1.7].forEach(s=>cyl(.08,2.6,HOLZD,s,1.3,0,h,true));const st=cyl(.06,3.8,HOLZ,0,2.55,0,h);st.rotation.z=Math.PI/2;
    for(let i=0;i<4;i++){const f=grp(-1.2+i*.8,2.5,0,h);box(.65,1.2-(i%2)*.2,.05,FELL[(i+1)%5],0,-.62,0,f);if(i%2===0)bewegt(f,t=>{f.rotation.x=Math.sin(t*1.7+i)*.22})}
    const a=wzP(x0,z0,ry,-1.7,0),b=wzP(x0,z0,ry,1.7,0);R.linie(a[0],a[1],b[0],b[1],.3)})();
  wzRand(R,9,18,3);wzWiese(R,5.6,5.6,9,1.2,31);wzWiese(R,-8.4,-4.6,6,.8,33)}

/* ---------- 4. Birkenpech-Kocher ---------- */
function ortBirkenpech(){const R=rahmen('Birkenpech-Kocher'),g=R.g;
  R.sch(0,0,8.8,0xc8ba92,.08);R.sch(0,-1.6,4.4,0xb6a47e,.1);
  /* Birken nur am Rand hinten und an den Seiten: hohe, helle Stämme, kleine Kronen weit oben (der Ort bleibt von oben sichtbar) */
  const BI=[[.1,8.4],[-.55,8.5],[-1.2,8.6],[-1.95,8.5],[-2.6,8.6],[-3.2,8.3],[2.95,8.2]];
  BI.forEach((b,i)=>{const x=Math.cos(b[0])*b[1],z=Math.sin(b[0])*b[1],s=.9+wzZ(i)*.2;R.i('cyl',x,3.4*s,z,.16*s,6.8*s,.16*s,0xeeeae0);for(let k=0;k<4;k++)R.i('box',x,1+k*1.3*s,z,.34*s,.08,.34*s,0x3a3430,k);R.i('sph',x,7.6*s,z,1.05*s,1.6*s,1.05*s,0x86c458);R.i('blm',x+.4*s,6.8*s,z+.2*s,.8*s,1.1*s,.8*s,0x78b84c);R.k(x,z,.35)});
  /* an einer Birke wird Rinde abgeschält */
  (function(){const tx=Math.cos(-1.95)*8.5,tz=Math.sin(-1.95)*8.5,fx=tx+.6,fz=tz+1.15,d=Math.atan2(fx-tx,fz-tz);sph(.16,0xc8904a,tx+Math.sin(d)*.15,1.7,tz+Math.cos(d)*.15,g,1,4,.5);
    const m=szR(R,fx,fz,wzRot(fx,fz,tx,tz),3,{});inHand(m,FLINT,.22,.08);armSchwung(m,'ar',1.6,.35,2.4,0);m.al.rotation.x=-1.7;for(let i=0;i<4;i++)R.i('box',fx-.6+i*.3,.12,fz+.7-wzZ(i)*.3,.5,.03,.35,WZ_RINDE,i)})();
  /* Feuer zum Aufheizen */
  feuer(...R.P(-3.2,-2.4),.75);
  /* die Pech-Grube groß in der Mitte: unten ein Auffangtopf, oben ein umgedrehter Topf voll Rinde, ringsum Glut */
  (function(){const px=0,pz=-.2,S=1.6;cyl(1.6,.04,0x2a2018,px,.12,pz,g);cyl(.3*S,.14,0x8a5a3a,px,.18,pz,g);const gp=grp(px,1.02*S,pz,g);gp.rotation.x=Math.PI;gefaess(gp,0,0,0,S,0x9a6a42);cyl(.34*S,.14,LEHM,px,.32,pz,g);
    for(let i=0;i<22;i++){const a=i*.9,r=.8+wzZ(i)*.6;R.i('sph',px+Math.cos(a)*r,.2+wzZ(i+2)*.18,pz+Math.sin(a)*r,.22,.15,.2,i%3?0x3a3430:(i%2?WZ_GLUT:0xd8401a),a)}
    for(let i=0;i<6;i++){const a=i*1.05+.3;R.i('sph',px+Math.cos(a)*1.55,.2,pz+Math.sin(a)*1.55,.3,.2,.26,0x8a8f96,a)}
    rauch(g,px,1.9,pz);R.k(px,pz,1.75)})();
  /* zweiter Weg zum Pech: Topf auf Steinen, darin wird Pech warm gehalten und umgerührt */
  (function(){const px=2.9,pz=-3.4;for(let i=0;i<6;i++){const a=i*1.05;R.i('sph',px+Math.cos(a)*.7,.18,pz+Math.sin(a)*.7,.26,.18,.24,0x8a8f96,a)}for(let i=0;i<6;i++)R.i('sph',px+Math.cos(i*1.05+.5)*.4,.15,pz+Math.sin(i*1.05+.5)*.4,.12,.09,.12,i%2?WZ_GLUT:0x3a3430);
    gefaess(g,px,.22,pz,1.05,0x7a5a3a);cyl(.24,.02,WZ_PECH,px,1.0,pz,g);R.k(px,pz,1);
    const m=szR(R,px-1.5,pz-.6,wzRot(px-1.5,pz-.6,px,pz),5,{sitzt:1});inHand(m,HOLZD,1.1,.05);armSchwung(m,'ar',1.25,.18,2.2,1);m.al.rotation.x=-.8})();
  /* Stapel Birkenrinde und Rindenrollen */
  (function(){const sx=-5,sz=1;for(let i=0;i<8;i++){R.i('box',sx,.12+i*.08,sz,1.3-(i%2)*.1,.07,.85,WZ_RINDE,i*.08);if(i===7)for(let k=0;k<5;k++)R.i('box',sx-.4+k*.2,.72,sz-.2+(k%2)*.3,.12,.02,.03,0x3a3430)}
    for(let i=0;i<4;i++){const c=cyl(.2,.8,WZ_RINDE,sx-.6+i*.42-(i===3?.63:0),.22+(i===3?.36:0),sz+1.1,g);c.rotation.x=Math.PI/2}
    R.k(sx,sz+.4,1.1)})();
  /* Kind trägt Rindenrollen vom Stapel zur Grube */
  (function(){const m=wzGehen(R,[[-3.4,3.3],[-2.6,2.6],[-2,1.9]],9,{s:1},.6,0,false);m.al.rotation.x=-1.2;m.ar.rotation.x=-1.2;const c=cyl(.16,.7,WZ_RINDE,0,-.85,.3,m.ar);c.rotation.z=Math.PI/2})();
  /* Klebeplatz: flacher Stein mit Pech, Griffen und Klingen; ein Mann klebt eine Klinge in einen Holzgriff */
  (function(){const tx=4.2,tz=1.6;box(1.7,.5,1.05,0xa8a090,tx,.25,tz,g,true);R.k(tx,tz,.9);gefaess(g,tx-.5,.5,tz-.2,.45,0x5a4030);cyl(.1,.02,WZ_PECH,tx-.5,.83,tz-.2,g);
    box(.09,.09,.6,HOLZ,tx+.1,.55,tz+.2,g);box(.09,.09,.6,HOLZ,tx+.3,.55,tz+.2,g);box(.06,.03,.35,0x5a5a62,tx+.5,.52,tz-.3,g);box(.06,.03,.35,0x5a5a62,tx+.65,.52,tz-.3,g);
    const b=grp(tx+.1,.55,tz-.3,g);b.rotation.y=.4;box(.1,.1,.7,HOLZ,0,0,0,b);box(.05,.03,.4,0x5a5a62,0,0,.5,b);sph(.08,WZ_PECH,0,0,.32,b,1,.8,1.4);
    const fx=5.7,fz=.9,m=szR(R,fx,fz,wzRot(fx,fz,tx,tz),0,{sitzt:1});const h=inHand(m,HOLZ,.5,.09);box(.05,.3,.03,0x5a5a62,0,-.62,.05,h);sph(.07,WZ_PECH,0,-.5,.05,h,1.3,1,1.3);armSchwung(m,'ar',1.2,.2,1.6,0);m.al.rotation.x=-1.2;
    szR(R,3.6,3.4,wzRot(3.6,3.4,tx,tz),4,{s:1})})();
  /* eine Ältere passt auf die Grube auf */
  (function(){const m=szR(R,2.6,-1.4,wzRot(2.6,-1.4,0,-.2),6,{hr:WZ_GRAU,st:'pferd'});m.ar.rotation.x=-1.4;armSchwung(m,'ar',1.3,.15,1.1,0)})();
  /* Rand: Wiese, Blumen, Farn unter den Birken */
  wzRand(R,8.4,16,4);wzWiese(R,-5.4,4.4,8,1,41);wzWiese(R,6.4,-1,6,.8,43)}

/* ---------- 5. Tauschplatz ---------- */
function wzBuendel(R,lx,lz,col,ry){const g=grp(lx,0,lz,R.g);g.rotation.y=ry||0;sph(.55,col,0,.42,0,g,1.25,.75,.85);cyl(.42,.08,0x6a4a32,0,.45,0,g).rotation.z=Math.PI/2;R.k(lx,lz,.6)}
function ortTauschplatz(){const R=rahmen('Tauschplatz'),g=R.g;
  R.sch(0,0,11.6,0xccc09c,.08);R.sch(0,-1,3.8,0xdcd2b4,.1);
  /* Tauschstein in der Mitte: Bernstein gegen Feuerstein; zwei handeln */
  sph(1,0xa8a296,0,.35,-1,g,1.3,.45,1.05).castShadow=true;box(1.6,.12,1.1,0xb8b2a6,0,.72,-1,g);R.k(0,-1,1.3);
  sph(.17,WZ_BERN,-.35,.86,-1,g,1.2,.9,1);sph(.22,WZ_KALK,.38,.88,-1,g,1.2,.85,1);sph(.12,FLINT,.5,.9,-.88,g,1,.8,.4);
  [[-2,-1.3,1],[2,-1.3,2]].forEach((p,i)=>{const m=szR(R,p[0],p[1],wzRot(p[0],p[1],0,-1),[1,8][i],{});armSchwung(m,'ar',1.35,.3,1.8,i*2);if(i)m.al.rotation.x=-.4});
  /* fünf Gruppen mit ihren Waren auf Fellen; jede Händlerin, jeder Händler sitzt dahinter */
  const ST=[[-7.4,1.6,'muschel'],[-5.6,-5.6,'flint'],[0,-7.8,'fell'],[5.6,-5.6,'bern'],[7.4,1.6,'salz']];
  ST.forEach((s,i)=>{const px=s[0],pz=s[1],r=wzRot(px,pz,0,-1),st=grp(px,0,pz,g);st.rotation.y=r;wzFell(st,0,.1,0,2.5,1.8,FELL[(i+1)%5],0);R.k(px,pz,1.05);
    const I=(k,x,y,z,sx,sy,sz,c,ro)=>{const q=wzP(px,pz,r,x,z);R.i(k,q[0],y,q[1],sx,sy,sz,c,(ro||0)+r)};
    const tp=wzP(px,pz,r,0,-1.55),m=szFig(0,-1.55,0,szo([2,5,7,0,9][i],{sitzt:1,hr:i===2?WZ_GRAU:undefined}),st);R.k(tp[0],tp[1],.65);
    if(i===1||i===3){bewegt(m.ar,t=>{m.ar.rotation.x=-(1.1+Math.sin(t*1.3+i)*.35)})}else m.ar.rotation.x=-.9;
    if(s[2]==='muschel'){for(let k=0;k<30;k++){const a=k*2.4,rr=Math.sqrt(k/30)*.95;I('sph',Math.cos(a)*rr*1.1,.16,Math.sin(a)*rr*.7,.1,.05,.09,[0xf6efe2,0xf2d2c4,0xe6d8bc][k%3],a)}
      [-.7,.7].forEach(x=>{const t=new THREE.Mesh(new THREE.TorusGeometry(.25,.035,4,14),mat(0xf2e8d8));t.rotation.x=Math.PI/2;t.position.set(x,.16,.55);st.add(t)});korbS(st,1.6,0,-.6,0xf6efe2,.8)}
    else if(s[2]==='flint'){for(let k=0;k<7;k++)I('sph',-.8+k*.27,.22,-.35+(k%2)*.2,.24,.18,.2,k%3?WZ_KALK:FLINT,k);for(let k=0;k<8;k++)I('box',-.8+k*.22,.14,.4,.07,.03,.5,0x5a5a62,(k%2)*.2);faustkeil(st,.9,.16,-.1,1.2,.5);faustkeil(st,.6,.16,.1,1,.2)}
    else if(s[2]==='fell'){[-.7,0,.7].forEach((x,k)=>{const c=cyl(.22,1.3,FELL[(k+2)%5],x,.32,-.2,st);c.rotation.x=Math.PI/2});for(let k=0;k<4;k++)box(1,.08,.7,FELL[k%5],.2,.16+k*.08,.55,st).rotation.y=k*.1}
    else if(s[2]==='bern'){for(let k=0;k<16;k++){const a=k*2.4,rr=Math.sqrt(k/16)*.6;I('sph',-.3+Math.cos(a)*rr,.16,Math.sin(a)*rr*.7,.08,.07,.08,k%2?WZ_BERN:0xd8781a)}for(let k=0;k<4;k++)I('sph',.6+(k%2)*.3,.2,-.3+Math.floor(k/2)*.4,.17,.13,.15,WZ_BERN,k);
      const t=new THREE.Mesh(new THREE.TorusGeometry(.28,.045,4,14),mat(WZ_BERN));t.rotation.x=Math.PI/2;t.position.set(.6,.16,.55);st.add(t);sph(.2,LEDER,-.8,.25,.5,st,1,1.2,1)}
    else{[-.7,0,.7].forEach((x,k)=>{korbS(st,x,.08,-.2,null,.75);cone(.26,.32,0xf8f8f4,x,.5,-.2,st)});box(.5,.3,.35,0xf4f4ee,-.5,.25,.55,st);box(.45,.28,.33,0xeeeee6,.2,.24,.6,st);
      [[1.9,.3],[1.9,-.5],[2.05,-.1]].forEach((p,k)=>korbS(st,p[0],k===2?.4:0,p[1],null,.85));const q=wzP(px,pz,r,1.95,-.1);R.k(q[0],q[1],.6)}});
  /* Käuferin vor dem Salz und Käufer vor den Muscheln zeigen auf die Ware */
  [[0,7.4,1.6],[4,-7.4,1.6]].forEach((p,i)=>{const px=ST[p[0]][0],pz=ST[p[0]][1],r=wzRot(px,pz,0,-1),q=wzP(px,pz,r,0,1.7),m=szR(R,q[0],q[1],r+Math.PI,[6,3][i],{});armSchwung(m,'ar',1.5,.3,1.2,i);if(i)m.al.rotation.x=-1.2});
  /* ein Hund liegt beim Fellhändler */
  (function(){const p=grp(1.8,0,-7.4,g);p.rotation.y=2.6;const t=hundM(p);leben(t);R.k(1.8,-7.4,.7)})();
  /* Lastträger kommen mit Bündeln an (hin und zurück) */
  [0,.5].forEach((ph,i)=>{const m=wzGehen(R,[[.2,11.2],[.5,7.4],[-.3,3.6]],[4,8][i],{},.85,ph,false);box(.7,.85,.42,FELL[(i+3)%5],0,1.45,-.4,m.g);sph(.3,FELL[i],0,2.05,-.42,m.g,1.3,.7,.8);m.ar.rotation.x=-.3;m.al.rotation.x=-.3});
  /* abgelegte Bündel und Körbe der Ankommenden */
  [[-3.8,6.4,FELL[0]],[-4.6,5.2,FELL[3]],[3.8,6.6,FELL[2]]].forEach((p,i)=>wzBuendel(R,p[0],p[1],p[2],i));wzKorb(R,4.8,5.6,0x8a5a32,1);wzKorb(R,-5.6,6.6,0x6a2a8a,.9);
  /* Rastbänke hinten an den Seiten */
  for(let i=0;i<6;i++)wzKnochen(R,-2.6+i*1.1,-10.2+wzZ(i)*.6,i,1.1);
  wzRand(R,11.2,24,5);wzWiese(R,-8.6,7,8,1,51);wzWiese(R,8.6,7,8,1,53);wzWiese(R,-3,-9.6,6,.8,55);wzWiese(R,3,-9.8,6,.8,57)}

/* ---------- 6. Sternenplatz ---------- */
function ortSternenplatz(){const R=rahmen('Sternenplatz'),g=R.g;
  R.sch(0,0,10.8,0x8fbc60,.08);R.sch(0,-.6,8.6,0xd2c8ac,.11);
  /* Anhöhe: grasbewachsener Wall hinten und an den Seiten, Steinkreis als Rand */
  for(let i=0;i<26;i++){const a=i/26*6.283;if(Math.sin(a)>.3)continue;R.i('sph',Math.cos(a)*10.3,.1,Math.sin(a)*10.3,2.1,1.15,1.5,i%2?0x78a84a:0x6a9a44,-a);R.k(Math.cos(a)*10.3,Math.sin(a)*10.3,1.3)}
  for(let i=0;i<24;i++){const a=i/24*6.283+.13;if(Math.sin(a)>.55&&Math.abs(Math.cos(a))<.42)continue;const x=Math.cos(a)*9.4,z=Math.sin(a)*9.4-.4;R.i('sph',x,.3,z,.55+wzZ(i)*.2,.45,.5,[0x9a948a,0x8a8478,0xaaa498][i%3],a);R.k(x,z,.5)}
  /* Sternbilder aus hellen Steinen: Großer Wagen und Kassiopeia, dazu der Polarstern */
  const W=[[-6.4,-2.2],[-6.0,-.2],[-4.0,.2],[-3.8,-1.8],[-2.4,-2.8],[-1.2,-4.0],[.4,-5.4]],K=[[2.6,-2.4],[3.8,-.6],[5.0,-2.2],[6.2,-.4],[7.0,-2.4]];
  const linie=(a,b)=>{const n=Math.floor(Math.hypot(b[0]-a[0],b[1]-a[1])/.42);for(let k=1;k<n;k++)R.i('sph',a[0]+(b[0]-a[0])*k/n,.13,a[1]+(b[1]-a[1])*k/n,.09,.05,.09,0xb4ac98)};
  [[0,1],[1,2],[2,3],[3,0],[3,4],[4,5],[5,6]].forEach(l=>linie(W[l[0]],W[l[1]]));for(let i=0;i<4;i++)linie(K[i],K[i+1]);
  W.concat(K).forEach((p,i)=>{R.i('cyl',p[0],.15,p[1],.38,.1,.38,0xf6f2e4);R.i('sph',p[0],.2,p[1],.16,.08,.16,0xfff8d8)});
  R.i('cyl',-2.8,.16,-6.6,.55,.12,.55,0xfff2b0);R.i('sph',-2.8,.24,-6.6,.24,.1,.24,0xfff8d8);
  /* Holzstangen zum Anpeilen der Sterne und ein Rahmen mit Peilring */
  [[-3.6,-8.2],[-1.8,-8.7],[0,-8.9]].forEach((p,i)=>{cyl(.12,4.4+i*.3,HOLZD,p[0],2.2+i*.15,p[1],g,true);for(let k=0;k<3;k++)cyl(.14,.08,0xe8d8b0,p[0],1.6+k*1.1,p[1],g);R.k(p[0],p[1],.3)});
  (function(){const h=grp(2.4,0,-8.2,g);h.rotation.y=-.3;[-.7,.7].forEach(x=>cyl(.1,2.6,HOLZD,x,1.3,0,h,true));const q=cyl(.08,1.7,HOLZ,0,2.5,0,h);q.rotation.z=Math.PI/2;const t=new THREE.Mesh(new THREE.TorusGeometry(.22,.04,5,12),mat(HOLZ));t.position.set(0,2.85,0);h.add(t);R.k(2.4,-8.2,1)})();
  /* auf Fellen liegen ein Erwachsener und zwei Kinder und schauen in den Himmel */
  [[-6.6,5.6,3,{}],[5.8,5.4,4,{s:1}],[7.6,2.2,9,{s:1}]].forEach((p,i)=>{const m=wzLiegen(R,p[0],p[1],Math.atan2(p[0],p[1]),p[2],p[3]);if(i===1){bewegt(m.bl,t=>{m.bl.rotation.x=Math.sin(t*1.5)*.35});bewegt(m.br,t=>{m.br.rotation.x=-Math.sin(t*1.5)*.35})}if(i===2){m.ar.rotation.x=-2.9;armSchwung(m,'ar',2.9,.2,1,0)}});
  /* ein Älterer zeigt den Kindern die Sterne */
  (function(){const m=szR(R,2.8,-.2,wzRot(2.8,-.2,6.4,3.6),2,{hr:WZ_GRAU,bart:1,bartf:WZ_GRAU});armSchwung(m,'ar',2.75,.2,.9,0);m.al.rotation.x=-.6})();
  /* auf einem Stein: eine Ältere erzählt einem Kind von den Sternbildern */
  (function(){sph(.55,0x9a948a,-7.2,.35,-4.6,g,1.2,.65,1);R.k(-7.2,-4.6,.7);const m=szFig(-7.2,-4.6,wzRot(-7.2,-4.6,-6.4,-2.2),szo(1,{sitzt:1,y:.45,hr:WZ_GRAU,lang:1}),g);armSchwung(m,'ar',1.6,.35,1.2,0);
    szR(R,-5.6,-5.6,wzRot(-5.6,-5.6,-7.2,-4.6),5,{s:1,sitzt:1})})();
  /* kleines Feuer, ein Kind sitzt daneben auf einem Stamm */
  feuer(...R.P(5.4,-5.8),.6);
  (function(){const c=cyl(.3,1.6,HOLZ,4.0,.3,-6.9,g,true);c.rotation.z=Math.PI/2;c.rotation.y=.5;R.k(4,-6.9,.8);const m=szFig(4.0,-6.6,wzRot(4,-6.6,5.4,-5.8),szo(7,{s:1,sitzt:1,y:.35}),g);m.ar.rotation.x=-1.2;m.al.rotation.x=-1.2})();
  /* Kind läuft die Linie des Großen Wagens ab */
  wzGehen(R,[W[1],W[2],W[3],W[4],W[5]],8,{s:1},.6,0,false);
  wzRand(R,10.4,22,6);wzWiese(R,-8.2,1.6,6,.8,61);wzWiese(R,8.4,-2,6,.8,63)}

function etappeWerkzeug(){ortBergwerk();ortFaustkeil();ortGeweih();ortBirkenpech();ortTauschplatz();ortSternenplatz()}
/*@@TEILE-ENDE@@*/
/* ==================== Etappe 4: Landschaft je Gebiet, Kleinteile, Rand ==================== */
const SGX0=-212,SGZ0=-276,SGW=213,SGH=239,SG=new Uint8Array(SGW*SGH);
function sgMark(x,z,r){const i0=Math.max(0,Math.floor((x-r-SGX0)/2)),i1=Math.min(SGW-1,Math.ceil((x+r-SGX0)/2)),j0=Math.max(0,Math.floor((z-r-SGZ0)/2)),j1=Math.min(SGH-1,Math.ceil((z+r-SGZ0)/2));for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const cx=i*2+SGX0,cz=j*2+SGZ0;if((cx-x)*(cx-x)+(cz-z)*(cz-z)<=r*r)SG[j*SGW+i]=1}}
function sgFrei(x,z){const i=Math.round((x-SGX0)/2),j=Math.round((z-SGZ0)/2);return i>=0&&i<SGW&&j>=0&&j<SGH&&!SG[j*SGW+i]}
const TH={};function thFrei(x,z,d){const i=Math.floor(x/8),j=Math.floor(z/8);for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++){const l=TH[(i+a)+'|'+(j+c)];if(l)for(let k=0;k<l.length;k++){const q=l[k];if((q[0]-x)*(q[0]-x)+(q[1]-z)*(q[1]-z)<d*d)return false}}return true}
function thSet(x,z){const k=Math.floor(x/8)+'|'+Math.floor(z/8);(TH[k]=TH[k]||[]).push([x,z])}
function waldBaum(x,z,art,s,kreise){const alt=KREISE;KREISE=kreise!==false;baum(x,z,art,s);KREISE=alt;thSet(x,z)}
function sgFrei2(x,z){return EXTRAZONEN.every(e=>Math.hypot(x-e.x,z-e.z)>e.r+2)}
/* Bäume je Gebiet: Eiszeit Birken und Kiefern, Seen Weiden und Erlen, Dorf und Erfindungen Eichen und Buchen */
function gebBaum(x,z,geb,s){
  if(geb==='Eiszeit'){if(nr()<.5)waldBaum(x,z,3,s*.85);else waldBaum(x,z,nr()<.5?2:4,s*.9)}
  else if(geb==='Werkzeug')waldBaum(x,z,[4,3,2,0][Math.floor(nr()*4)],s);
  else if(geb==='Seen'){if(nr()<.4){weide(x,z,s);thSet(x,z)}else waldBaum(x,z,[0,3,5][Math.floor(nr()*3)],s)}
  else if(geb==='Ankunft')waldBaum(x,z,[0,5,3,1][Math.floor(nr()*4)],s);
  else waldBaum(x,z,[0,0,1,1,5,2][Math.floor(nr()*6)],s)}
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
  let ns=19122026;const nr=()=>{ns=(ns*16807)%2147483647;return(ns-1)/2147483646};
  const belegt=[],zaehl={},ORTE2=EXTRAZONEN.concat([{x:0,z:180,r:22},{x:0,z:TORZ,r:12},{x:SEE.x,z:SEE.z,r:SEE.rx+3},{x:TEICH.x,z:TEICH.z,r:TEICH.rx+2}],BACHTEICHE);
  const platz=(x,z,r)=>z>TORZ+5+r*.5&&z<GRENZE.z1-12-r*.5&&x>GRENZE.x0+4+r&&x<GRENZE.x1-4-r&&wegAbstand(x,z)>r+.8&&!imSee(x,z,r+1.5)&&!ORTE2.some(e=>Math.hypot(e.x-x,e.z-z)<e.r+r*.8)&&!belegt.some(b=>Math.hypot(b[0]-x,b[1]-z)<b[2]+r*.9)&&
    !BACHS.some(s=>s.some(q=>Math.hypot(q[0]-x,q[1]-z)<r+2.4))&&!colliders.some(c=>Math.hypot(c.x-x,c.z-z)<c.r+r*.75)&&!sperrKaesten.some(k=>Math.hypot(k.x-x,k.z-z)<Math.hypot(k.hb,k.ht)+r*.8)&&!sperrLinien.some(q=>{const vx=q.x2-q.x1,vz=q.z2-q.z1,l=vx*vx+vz*vz||1;let t=((x-q.x1)*vx+(z-q.z1)*vz)/l;t=t<0?0:t>1?1:t;return Math.hypot(x-q.x1-vx*t,z-q.z1-vz*t)<r*.8});
  const streu=(x,z,r,n,fn)=>{for(let i=0;i<n;i++){const a=nr()*6.283,q=Math.sqrt(nr())*r;fn(x+Math.cos(a)*q,z+Math.sin(a)*q,i)}};
  const steh=(fn,x,z,rot,sk,r)=>{const t=fn(scene);t.position.set(x,0,z);t.rotation.y=rot;t.scale.setScalar(sk);lebendig.push({o:t,ph:nr()*6});kreis(x,z,r)};
  const ALLE='AEWSDN';
  const T=[
   /* Name, Radius, Mindestabstand gleicher Art, Gebiete (A Archäologie-Park, E Eiszeit, W Feuerstein und Werkzeug, S Seen, D Bauerndorf, N Neue Erfindungen), Bauplan */
   ['teich',6.4,100,'SDN',(x,z)=>{teichBau(x,z,3.9,WASSER);schilfAm(x,z,3.9,0,6.28,10);seerose(x+1,z-.6,1,true);seerose(x-1.4,z+.8,.8,false);for(let i=0;i<2;i++)streif(ente,pendel(spl([[x-1.5,z-1.1],[x+1.1,z-1.5],[x+1.5,z+.8],[x-.8,z+1.5]],1.2),.2),.7,i*5,1.2);froschAuf(x+3.6,.05,z+2,.8)}],
   ['lager',6.4,46,'EW',(x,z,k)=>{const r=zumWeg(x,z);fellzelt(x-2,z-1,FELL[k%5],.95,r);fellzelt(x+2.4,z+.6,FELL[(k+2)%5],.8,r+.8);sperrKasten(x-2,z-1,3.6,3.6,0);sperrKasten(x+2.4,z+.6,3,3,0);feuerstelle(x+.2,z+3,.7,k%3===0);
     trockengestell(scene,x-1,z+5.2,r+.2,k%2?'fisch':'fell');sperrKasten(x-1,z+5.2,3.6,.6,r+.2);korbS(scene,x+3.6,0,z+3.2,0x8a5a32,.9);kreis(x+3.6,z+3.2,.4)}],
   ['hain',7.2,21,ALLE,(x,z)=>{const n=3+Math.floor(nr()*3),g=gebAn(x,z);for(let i=0;i<n;i++){const a=i*2.3+nr(),q=i?3.6+nr()*2:0;gebBaum(x+Math.cos(a)*q,z+Math.sin(a)*q,g,.8+nr()*.45)}streu(x,z,5.5,10,(a,b)=>{if(g==='Eiszeit'||g==='Werkzeug'){if(nr()<.5)steppengras(a,b);else heide(a,b,.9)}else if(nr()<.5)busch(a,b,.7+nr()*.4);else farn(a,b,1)})}],
   ['rentiere',9,70,'E',(x,z)=>{for(let i=0;i<5;i++){const a=i*1.3+nr(),q=i?2.4+nr()*2.6:0;steh(p=>rentierM(p,i%2===1),x+Math.cos(a)*q,z+Math.sin(a)*q,nr()*6,i===4?.7:1,1.1)}streu(x,z,6,12,(a,b)=>steppengras(a,b))}],
   ['pferde',8,80,'EW',(x,z)=>{for(let i=0;i<4;i++){const a=i*1.6+nr(),q=i?2.6+nr()*2:0;steh(wildpferdM,x+Math.cos(a)*q,z+Math.sin(a)*q,nr()*6,i===3?.6:.82,1.2)}streu(x,z,5,10,(a,b)=>steppengras(a,b,1.1))}],
   ['wisente',8,95,'WDN',(x,z)=>{for(let i=0;i<3;i++){const a=i*2.1+nr(),q=i?2.8+nr()*1.6:0;steh(wisentM,x+Math.cos(a)*q,z+Math.sin(a)*q,nr()*6,i===2?.65:.95,1.5)}streu(x,z,5,8,(a,b)=>gras(a,b,.8))}],
   ['findling',3.8,38,'EWNA',(x,z)=>{findlingS(x,z,1.8+nr()*.9);fels(x+2.6,z+1.2,1.1);streu(x,z,3.6,6,(a,b)=>{if(nr()<.5)heide(a,b,.9);else farn(a,b,1)});streu(x,z,3,4,(a,b)=>moos(a,b,1))}],
   ['hasel',4.2,22,'SDNA',(x,z)=>{hasel(x,z,.9+nr()*.4);if(nr()<.6)hasel(x+2.6,z+1,.8);streu(x,z,3.6,5,(a,b)=>farn(a,b,.9))}],
   ['beeren',3.2,24,'ESDN',(x,z,k)=>{streu(x,z,2.6,4,(a,b)=>beeren(a,b,.8+nr()*.3,k%2===0));kreis(x,z,2)}],
   ['holz',3.4,48,'SDN',(x,z,k)=>{holzstapel(x,z,nr()*3);stumpf(x+2.4,z+.8,1);if(k%2)stamm(x-2.2,z+1.6,3.4,nr()*3,.35);kreis(x,z,1.4)}],
   ['feldchen',8.4,38,'DN',(x,z,k)=>{const r=zumWeg(x,z),c=Math.cos(r),s=Math.sin(r),L=(a,b)=>[x+a*c+b*s,z-a*s+b*c];for(let i=0;i<5;i++)for(let j=0;j<10;j++){const p=L(-5+j*1.1,-3.6+i*1.5);if(k%2)inst('box',p[0],.55,p[1],1,1,.7,0xd8c060,r);else{inst('con',p[0],.45,p[1],.35,.9,.35,0x8ab04a);inst('blm',p[0],.95,p[1],.14,.14,.14,0x6a8ae0)}}
     const E=[L(-6,-4.6),L(6,-4.6),L(6,3.6),L(-6,3.6)];for(let i=0;i<3;i++)flechtzaun(E[i][0],E[i][1],E[i+1][0],E[i+1][1],.9)}],
   ['ziegen',6,100,'D',(x,z)=>{gehegeL({x,z,gap:nr()*6},5.2,0x8fb860,3);for(let i=0;i<3;i++)steh(p=>ziegeM(p,[0xf2eee4,0x8a6a48,0x3a3430][i]),x+(i-1)*1.8,z+(i%2?-1:1),nr()*6,1,.8)}],
   ['flechtzaun',5.4,30,'DN',(x,z)=>{const r=nr()*3,c=Math.cos(r),s=Math.sin(r);flechtzaun(x-4*c,z+4*s,x+4*c,z-4*s,1);streu(x,z,4,6,(a,b,i)=>blumeI(a,b,i%6))}],
   ['menhir',3,64,'NDA',(x,z,k)=>{menhir(x,z,3.4+nr()*1.6);if(k%2)menhir(x+2.4,z+.6,2.4);streu(x,z,2.8,6,(a,b,i)=>blumeI(a,b,i%6))}],
   ['steinmann',2,60,ALLE,(x,z)=>{steinmann(x,z,1+nr()*.5);streu(x,z,2,5,(a,b)=>gras(a,b,.6))}],
   ['gestell',3,70,'ES',(x,z,k)=>{const r=zumWeg(x,z);trockengestell(scene,x,z,r,k%2?'fisch':'fell');sperrKasten(x,z,3.6,.6,r);korbS(scene,x+2.2,0,z+1.2,k%2?0x9aa8b0:0x8a5a32,.8);kreis(x+2.2,z+1.2,.4)}],
   ['schilf',3,26,'S',(x,z)=>{streu(x,z,2.6,16,(a,b)=>{const h=1.4+nr()*1;inst('con',a,h/2,b,.07,h,.07,0x6a9a4a);if(nr()<.5)inst('cyl',a,h+.1,b,.07,.35,.07,0x7a5a3a)})}],
   ['weiden',5,34,'S',(x,z)=>{weide(x,z,.9+nr()*.3);thSet(x,z);streu(x,z,4,8,(a,b)=>{inst('con',a,.7,b,.08,1.4,.08,0x6a9a4a);inst('cyl',a,1.45,b,.07,.3,.07,0x7a5a3a)})}],
   ['rast',3.4,70,'A',(x,z)=>{stammbank(x,z+1.6,0);stammbank(x,z-1.6,Math.PI);feuerstelle(x+3,z,.6,false)}],
   ['steppe',4.6,15,'EW',(x,z,k)=>{streu(x,z,4.4,22,(a,b,i)=>{if(i%5)steppengras(a,b,.7+nr()*.6);else blumeI(a,b,[3,1,4][k%3])})}],
   ['wiese',4,20,'ASDN',(x,z,k)=>{const f=k%6;streu(x,z,4,30,(a,b,i)=>{if(i%4)blumeI(a,b,i%7?f:3);else gras(a,b,.6)})}],
   ['busch',2.4,13,ALLE,(x,z)=>{busch(x,z,.9+nr()*.5,[0x3f8a3a,0x2f7a34,0x4a8a3a][Math.floor(nr()*3)]);streu(x,z,2.2,6,(a,b)=>gras(a,b,.5+nr()*.5))}]];
  const KURZ={Ankunft:'A',Eiszeit:'E',Werkzeug:'W',Seen:'S',Dorf:'D',Erfindung:'N'};
  let k=0;
  for(const[name,r,ab,gb,fn] of T){zaehl[name]=[];const off=nr()*5;for(let z=TORZ+6+off;z<GRENZE.z1;z+=5)for(let x=GRENZE.x0+4+off;x<GRENZE.x1;x+=5){const xx=x+(nr()-.5)*3.6,zz=z+(nr()-.5)*3.6;if(gb.indexOf(KURZ[gebAn(xx,zz)])<0||zaehl[name].some(q=>Math.hypot(q[0]-xx,q[1]-zz)<ab)||!platz(xx,zz,r))continue;fn(xx,zz,k++);belegt.push([xx,zz,r]);zaehl[name].push([xx,zz]);sgMark(xx,zz,r)}}
  window.__fuellen=Object.fromEntries(Object.entries(zaehl).map(e=>[e[0],e[1].length]));
  /* Blumen und Gras an den Wegrändern */
  NETZ.forEach((q,w)=>{for(let i=3;i<q.s.length-3;i+=4){const a=q.s[i-1],b=q.s[i+1],p=q.s[i],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,sd=(i/4+w)%2?1:-1,x=p[0]-(b[1]-a[1])/l*sd*(q.w/2+1),z=p[1]+(b[0]-a[0])/l*sd*(q.w/2+1);
    if(z<TORZ+4||wegAbstand(x,z)<.4||imSee(x,z,1)||ORTE2.some(e=>Math.hypot(e.x-x,e.z-z)<e.r))continue;const g=gebAn(x,z),st=g==='Eiszeit'||g==='Werkzeug';for(let j=0;j<3;j++){const a2=x+(nr()-.5)*1.3,b2=z+(nr()-.5)*1.3;if(j)st&&j===2?steppengras(a2,b2,.7):blumeI(a2,b2,(w+Math.floor(i/24))%6);else gras(a2,b2,.5)}}});
}
/* Einbaum mit Paddlerin oder Paddler (fährt auf dem See) */
function einbaum(par,i){const g=grp(0,0,0,par);const s=cyl(.42,4.2,0x7a5230,0,.32,0,g,true);s.rotation.z=Math.PI/2;s.scale.z=.8;box(3.4,.05,.5,0x4a3220,0,.62,0,g);cone(.42,.6,0x7a5230,2.35,.32,0,g).rotation.z=-Math.PI/2;
  const m=szFig(-.4,0,Math.PI/2,szo(i,{sitzt:1,s:1}),g);m.g.position.y=.05;const p=grp(0,1.3,0,m.g);cyl(.04,1.8,0x8a6038,0,0,.5,p).rotation.x=.4;m.al.rotation.x=-1.2;m.ar.rotation.x=-1.2;bewegt(p,t=>{p.rotation.z=Math.sin(t*2.4+i)*.5});return g}
function etappe4(){
  /* ---- Sperr-Raster: Wege, Orte, Eingang, Festplatz, Wasser ---- */
  WEGE.forEach(s=>s.forEach(q=>sgMark(q[0],q[1],4.4)));EXTRAZONEN.forEach(e=>sgMark(e.x,e.z,e.r+3));sgMark(0,180,22);sgMark(FEST.x,FEST.z,28);for(let z=TORZ-30;z<TORZ+12;z+=2)sgMark(0,z,6);
  WL.forEach((q,k)=>BACHS[k].forEach(p=>sgMark(p[0],p[1],q.w/2+3.2)));[SEE,TEICH].forEach(E=>{for(let a=0;a<6.283;a+=.1)for(let f=0;f<1;f+=.15)sgMark(E.x+Math.cos(a)*E.rx*f,E.z+Math.sin(a)*E.rz*f,E.rx*.25+3)});
  /* ---- Ufer: Steine, Farn, Schilf; Fische schwimmen ---- */
  BACHS.forEach((s,k)=>{const w=WL[k].w;s.forEach((q,i)=>{if(i%2||i<2)return;const a=s[Math.max(0,i-1)],c=s[Math.min(s.length-1,i+1)],tx=c[0]-a[0],tz=c[1]-a[1],l=Math.hypot(tx,tz)||1,nx=-tz/l,nz=tx/l;[-1,1].forEach(sg=>{const x=q[0]+nx*sg*(w/2+1.1),z=q[1]+nz*sg*(w/2+1.1);if(wegAbstand(x,z)<1.5||EXTRAZONEN.some(e=>Math.hypot(x-e.x,z-e.z)<e.r+1))return;if(nr()<.55)inst('sph',x,.18,z,.4+nr()*.3,.25,.35,0x9aa0a6);if(nr()<.35)farn(q[0]+nx*sg*(w/2+1.8),q[1]+nz*sg*(w/2+1.8),1.1);if(nr()<.3){const h=1.4+nr();inst('con',x,h/2,z,.07,h,.07,0x6a9a4a)}})});
    const B=pendel(s.filter(q=>Math.abs(q[0])<205&&q[1]<196),w>6?1.6:.5);for(let i=0;i<(w>6?7:4);i++){const f=fischK(scene,[0x8aa0a8,0x7a9a8a,0xb8a070][i%3]);f.scale.setScalar(w>6?.5:.36);fahren(f,B,.8+i*.1,i*B.L/7)}
    libelle(s[Math.floor(s.length/3)][0],s[Math.floor(s.length/3)][1],3,1.3,k+1,0x2a9ad8)});
  /* ---- See: Schilfgürtel, Seerosen, Enten, zwei Einbäume ---- */
  for(let i=0;i<110;i++){const a=nr()*6.283,f=1+.06+nr()*.12,x=SEE.x+Math.cos(a)*SEE.rx*f+Math.cos(a)*1.6,z=SEE.z+Math.sin(a)*SEE.rz*f+Math.sin(a)*1.6;if(wegAbstand(x,z)<2||EXTRAZONEN.some(e=>Math.hypot(x-e.x,z-e.z)<e.r+.5))continue;const h=1.5+nr()*1.1;inst('con',x,h/2,z,.08,h,.08,0x6a9a4a);if(nr()<.5)inst('cyl',x,h+.1,z,.07,.35,.07,0x7a5a3a)}
  for(let i=0;i<14;i++){const a=nr()*6.283,q=.55+nr()*.35;seerose(SEE.x+Math.cos(a)*SEE.rx*q,SEE.z+Math.sin(a)*SEE.rz*q,1,i%3===0)}
  for(let i=0;i<3;i++)streif(ente,bahn(Array.from({length:30},(_,j)=>{const a=j/30*6.283;return[SEE.x+Math.cos(a)*SEE.rx*(.35+i*.15),SEE.z+Math.sin(a)*SEE.rz*(.35+i*.15)]})),.7,i*6,1.3);
  [[.62,.08,0],[.42,-.06,3]].forEach((q,i)=>{const g=einbaum(scene,i+2);g.userData.keep=1;g.userData.fahrt=1;const v=q[1];bewegt(g,t=>{const a=t*v+q[2];g.position.set(SEE.x+Math.cos(a)*SEE.rx*q[0],0,SEE.z+Math.sin(a)*SEE.rz*q[0]);g.rotation.y=Math.atan2(-Math.cos(a)*SEE.rz*v,-Math.sin(a)*SEE.rx*v)})});
  /* ---- Kleinteile an Haupt- und Rundwegen: Bänke (nur im Park), Steinmännchen, Stümpfe, Körbe, Pfosten mit Fellen ---- */
  (function(){const nahe=(x,z)=>EXTRAZONEN.some(e=>Math.hypot(x-e.x,z-e.z)<e.r+3)||Math.hypot(x,z-180)<22;let n=0;
    NETZ.slice(0,1+RINGE.length).forEach((q,w)=>{for(let i=8;i<q.s.length-8;i+=(w?17:12)){const a=q.s[i-2],b=q.s[i+2],p=q.s[i],tx=b[0]-a[0],tz=b[1]-a[1],l=Math.hypot(tx,tz)||1,sd=n%2?1:-1,x=p[0]-tz/l*sd*(q.w/2+1.6),z=p[1]+tx/l*sd*(q.w/2+1.6);n++;
      if(z<TORZ+5||nahe(x,z)||wegAbstand(x,z)<1||imSee(x,z,2)||!sgFrei2(x,z)||colliders.some(c=>Math.hypot(c.x-x,c.z-z)<c.r+1))continue;const rot=Math.atan2(-tz,tx),f=n%7,park=gebAn(x,z)==='Ankunft';
      if(f===0)park?stammbank(x,z,rot+(sd>0?Math.PI:0)):steinmann(x,z,.9);else if(f===1)stumpf(x,z,.9);else if(f===2){korbS(scene,x,0,z,[0x8a5a32,0xd8302a,0x3a3a8a][n%3],.9);kreis(x,z,.4)}else if(f===3){const g=grp(x,0,z);cyl(.1,2.4,0x6a4a32,0,1.2,0,g,true);box(.06,.9,.7,FELL[n%5],.12,1.8,0,g).rotation.y=rot;kreis(x,z,.2)}else if(f===4)findlingS(x,z,.8);else{busch(x,z,.9);blumeI(x+.9,z+.4,2)}}})})();
  /* ---- Gruppen zwischen den Orten ---- */
  fuellen();
  /* ---- einzelne Bäume in den Lücken, je Gebiet anders ---- */
  let n=0,t=0;while(n<190&&t++<18000){const x=GRENZE.x0+8+nr()*(GRENZE.x1-GRENZE.x0-16),z=TORZ+6+nr()*(GRENZE.z1-TORZ-22);if(!sgFrei(x,z)||wegAbstand(x,z)<3.5||imSee(x,z,4)||!thFrei(x,z,9))continue;gebBaum(x,z,gebAn(x,z),.85+nr()*.5);n++}
  /* ---- Außenrand: Bäume, dahinter Hügel mit Wald, im Nordosten Berge mit Schnee ---- */
  const ART=[0,0,1,2,2,3,4];
  for(let x=-208;x<=208;x+=7+nr()*5){waldBaum(x,GRENZE.z0+3+nr()*5,ART[Math.floor(nr()*7)],1.2+nr()*.4,false)}
  for(let z=-272;z<=194;z+=7+nr()*5){[-1,1].forEach(s=>{const x=s*(208-nr()*5);if(wegAbstand(x,z)>3&&!BACHS.some(b=>b.some(q=>Math.hypot(q[0]-x,q[1]-z)<9)))gebBaum(x,z,z>TORZ?gebAn(x,z):'Erfindung',1.1+nr()*.5)})}
  for(let x=-90;x<=90;x+=6+nr()*4){if(Math.abs(x)<10)continue;waldBaum(x,196+nr()*3,ART[Math.floor(nr()*7)],1.1+nr()*.3,false)}
  [[-266,-150,60,14,40],[-272,-40,50,18,46],[-260,70,56,12,40],[-90,236,58,12,30],[100,236,54,14,32],[266,80,58,16,44],[-140,-320,70,16,30],[0,-330,60,18,30],[-232,200,50,12,40],[236,200,50,13,40]].forEach(h=>{inst('sphT',h[0],-2,h[1],h[2]*.6,h[3],h[4]*.6,0x5f9a46);for(let i=0;i<14;i++){const a=nr()*6.283,q=Math.sqrt(nr())*.8,x=h[0]+Math.cos(a)*q*h[2]*.55,z=h[1]+Math.sin(a)*q*h[4]*.55,y=h[3]*Math.sqrt(Math.max(0,1-q*q))-3,s=1.8+nr()*.8;if(nr()<.5){inst('cyl',x,y+1.2*s,z,.3*s,2.4*s,.3*s,0x5a3a26);inst('con',x,y+4*s,z,2.4*s,5*s,2.4*s,0x2a5e3a)}else{inst('cyl',x,y+1.5*s,z,.4*s,3*s,.4*s,0x6a4a30);inst('sph',x,y+5*s,z,2.8*s,2.2*s,2.8*s,0x3f8a3a)}}});
  /* Berge mit Schneekappen im Nordosten und Norden (Blickfang, hinter dem Gletscherpass) */
  [[290,-250,70,70],[200,-340,60,58],[330,-130,55,52],[90,-360,50,46],[-60,-370,46,40]].forEach(b=>{inst('con',b[0],b[3]/2-2,b[1],b[2],b[3],b[2]*.8,0x7a8a78);inst('con',b[0],b[3]*.82,b[1],b[2]*.38,b[3]*.4,b[2]*.3,0xf2f4f6);inst('con',b[0]-b[2]*.3,b[3]*.3,b[1]+b[2]*.3,b[2]*.6,b[3]*.6,b[2]*.5,0x6a7a62)});
  /* Kulisse im Norden (hinter dem Tor) */
  t=0;n=0;while(n<60&&t++<6000){const x=GRENZE.x0+8+nr()*(GRENZE.x1-GRENZE.x0-16),z=GRENZE.z0+8+nr()*(TORZ-GRENZE.z0-12);if(!sgFrei(x,z)||!thFrei(x,z,7))continue;waldBaum(x,z,[1,2,0,5][Math.floor(nr()*4)],1,Math.abs(x)<70);n++}
  /* ferne Bäume hinter der Grenze (ohne Hindernis) */
  for(let i=0;i<60;i++){const a=nr()*6.283,rx=232+nr()*30,x=Math.cos(a)*rx,z=-40+Math.sin(a)*rx*1.15;if(Math.abs(x)<214&&z>-278&&z<214)continue;const s=1.6+nr()*.8;if(nr()<.6){inst('cyl',x,1.2*s,z,.3*s,2.4*s,.3*s,0x5a3a26);inst('con',x,4*s,z,2.4*s,5*s,2.4*s,0x2a5e3a)}else{inst('cyl',x,1.5*s,z,.4*s,3*s,.4*s,0x6a4a30);inst('sph',x,5*s,z,2.8*s,2.2*s,2.8*s,0x3f8a3a)}}
  /* ---- Unterwuchs (locker, nur abseits der Wege) ---- */
  const zuf=(fn,anz,geb)=>{let k=0,tt=0;while(k<anz&&tt++<anz*14){const x=GRENZE.x0+6+nr()*(GRENZE.x1-GRENZE.x0-12),z=TORZ+5+nr()*(GRENZE.z1-TORZ-14);if(!sgFrei(x,z)||wegAbstand(x,z)<1.5||imSee(x,z,1.5))continue;if(geb&&geb.indexOf(gebAn(x,z))<0)continue;fn(x,z);k++}};
  zuf((x,z)=>farn(x,z,1+nr()*.5),110,['Seen','Dorf','Erfindung']);zuf((x,z)=>steppengras(x,z,.7+nr()*.6),520,['Eiszeit','Werkzeug']);zuf((x,z)=>gras(x,z,.6+nr()*.5),420);zuf((x,z)=>blumeI(x,z),380);zuf((x,z)=>busch(x,z,.7+nr()*.4),90);zuf((x,z)=>heide(x,z,1),140,['Eiszeit','Werkzeug'])}
/* ==================== Etappe 5: Bewegung, Menschen, Tiere, Finale ==================== */
function wandelt(B,v,ph,o,stein){const w=grp(0,0,0);const m=(stein?szFig:mfig)(0,0,Math.PI/2,Object.assign({s:1.25},o),w);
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
  /* Besucherinnen und Besucher von heute auf allen Wegen */
  let k=0;NS.forEach((r,i)=>{if(r.length<8)return;const B=pendel(r,i?1.1:1.3);const anz=i===0?5:(r.length>110?2:1);for(let j=0;j<anz;j++){const o={j:JKF[(k*3+j)%8],h:[0x3a3a4a,0x4a4a5a,0x2a3a5a][k%3],hr:HRF[(k+j*2)%6],st:STF[(k+j)%4],ruck:[0xb83a2e,0x3b6fc4,null,0xe0a030][(k+j)%4],lang:(k+j)%3===0,haut:SZ_HAUT[(k+j)%5],s:(k+j)%4===1?1.0:1.3};wandelt(B,1.7+((k+j)%3)*.4,j*6.283/anz+i*.7,o);k++}});
  /* Steinzeit-Menschen unterwegs (mit Körben, Fellen, Holz) */
  NS.forEach((r,i)=>{if(r.length<40||i===0||i%3===1)return;const B=pendel(r,i%2?-1.2:-1.5);const w=wandelt(B,1.4,i*1.3,szo(i+k),true);k++});
  /* Wolfswelpe Wanja läuft auf dem Hauptweg nahe dem Eingang */
  (function(){const E=pendel(hw([176,110]),2.4);const w=grp(0,0,0),q=wanjaM(w);q.scale.setScalar(2.2);w.userData.anim=t=>{if(q.userData.anim)q.userData.anim(t)};fahren(w,E,1.6,E.L*.35)})();
  /* ---- Tiere streifen umher ---- */
  streif(p=>rentierM(p,false),pendel(rg(2,.2,.8),1.4),1.3,2,1);streif(p=>rentierM(p,true),pendel(rg(2,.3,.9),1.8),1.3,6,.9);streif(wildpferdM,pendel(rg(4,.1,.6),1.6),1.6,3,.8);streif(wildpferdM,pendel(rg(4,.2,.7),2),1.6,8,.6);
  streif(haseM,pendel(rg(3,.1,.6),.6),1.8,0,1.3);streif(haseM,pendel(rg(10,0,.6),.6),1.8,8,1.3);streif(fuchsM,pendel(rg(5,0,1),.7),1.6,4,1.1);streif(p=>rehM(p,false),pendel(rg(11,.3,.9),.9),1,0,1.05);
  streif(wildschweinM,pendel(rg(13,0,.7),.8),1.1,2,.9);streif(eichM,pendel(rg(6,0,1),1.6),2.2,0,2.2);streif(dachsM,pendel(rg(12,.2,.8),.7),1,5,1.1);streif(wolfM,pendel(rg(7,.1,.7),2.2),1.7,1,1.1);
  /* ---- Schmetterlinge und Bienen ---- */
  [[-60,140,0xf6d030],[50,140,0xf08a2a],[-100,40,0xffffff],[120,80,0xf6d030],[140,-20,0xf08a2a],[100,-120,0xffffff],[-80,-140,0xf6d030],[-130,-40,0xf08a2a],[-20,-60,0xffffff],[60,30,0xf6d030],[30,110,0xf47ab0],[-40,110,0xffffff],[0,-180,0xf6d030],[160,-90,0xf47ab0]].forEach((f,i)=>{falter(f[0],f[1],5,1.5+(i%3)*.4,i*1.7,f[2]);if(i%3===0)falter(f[0]+3,f[1]-2,4,1.9,i+1,0xf47ab0)});
  [[-30,150],[30,150],[-40,-20],[40,-90],[100,-40],[-60,-140]].forEach((p,i)=>biene(p[0],p[1],2.5,1.5,i,i%2===1));
  /* ---- Glühwürmchen am Abend (erscheinen beim Finale) ---- */
  (function(){const N=220,pos=new Float32Array(N*3),bas=[];for(let i=0;i<N;i++){const x=(nr()-.5)*120,z=-266+nr()*80,y=.6+nr()*6;bas.push([x,y,z,nr()*6,.3+nr()*.5]);pos.set([x,y,z],i*3)}
    const c=document.createElement('canvas');c.width=c.height=32;const cx=c.getContext('2d'),gr=cx.createRadialGradient(16,16,0,16,16,16);gr.addColorStop(0,'rgba(255,255,220,1)');gr.addColorStop(.4,'rgba(230,255,170,.7)');gr.addColorStop(1,'rgba(230,255,170,0)');cx.fillStyle=gr;cx.fillRect(0,0,32,32);
    const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));const pm=new THREE.PointsMaterial({color:0xf0ffd0,size:1.6,map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:0}),pt=new THREE.Points(geo,pm);pt.frustumCulled=false;pt.visible=false;scene.add(pt);
    lebendig.push({o:{userData:{anim:t=>{const a=(typeof abend==='number')?abend:0;pt.visible=a>.05;if(!pt.visible)return;pm.opacity=Math.min(1,a)*(.75+Math.sin(t*3)*.25);for(let i=0;i<N;i++){const b=bas[i];pos[i*3]=b[0]+Math.sin(t*b[4]+b[3])*2.5;pos[i*3+1]=b[1]+Math.sin(t*b[4]*1.7+b[3])*.8;pos[i*3+2]=b[2]+Math.cos(t*b[4]+b[3])*2.5}geo.attributes.position.needsUpdate=true}}},ph:0})})();
}
/* Parade beim Finale: Wolfswelpe Wanja, Steinzeit-Menschen mit Trommeln, Kinder von heute, Rentier, Wildpferd, Ziege */
function paradeBauen(){const W=p=>{const g=wanjaM(p);g.scale.setScalar(2.4);return g},S=(i,tr)=>p=>{const w=grp(0,0,0,p);const m=szFig(0,0,Math.PI/2,szo(i),w);if(tr){const d=grp(0,-.7,.35,m.ar);cyl(.3,.5,0x8a6038,0,0,0,d);cyl(.31,.04,0xe8d8b0,0,.26,0,d);m.al.rotation.x=-1.4}return w},F=o=>p=>{const w=grp(0,0,0,p);mfig(0,0,Math.PI/2,o,w);return w};
  const liste=[[W,1],[S(0,1),1],[S(1,0),1],[F(heuteO(2,{s:1})),1],[p=>rentierM(p,false),1],[S(2,1),1],[F(heuteO(5,{s:1.05,st:'zoepfe'})),1],[wildpferdM,.75],[S(3,0),1],[p=>ziegeM(p),1],[S(4,1),1],[wolfM,1]];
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
['etappeAnkunft','etappeEiszeit','etappeWerkzeug','etappeSeen','etappeDorf','etappeDorfrand','etappeErfindung','etappe4','etappe5'].forEach(n=>{if(typeof window[n]==='function'){try{window[n]()}catch(e){console.error('Fehler in '+n+':',e)}}});
spotWasser();
instFlush();
kleinteileVereinfachen();
bewegteVerschmelzen();
personenZellen();
window.__weltTeile=new Set(scene.children);
}
