/* Welt: Europa-Reise (Kennwort europa). Fest, gehostet. Enthält nur Daten und Bauanleitungen; die Engine (engine.js) ruft weltBauen() auf. */
/* 21. Welt (begonnen 12.12.2026). Orteliste und Karte von der Lehrkraft freigegeben; Entwurf entwuerfe/europa-karte.py, Daten mit entwuerfe/europa-nach-js.py. Gebiete wie eine grobe Europakarte: Ankunft und Deutschland (Mitte, Eingang Reisebahnhof im Süden), Frankreich (Westen), Niederlande und Großbritannien (Nordwesten, Ärmelkanal), Spanien und Portugal (Südwesten), Italien (Süden), Griechenland und Südosten (Südosten), Mittel- und Osteuropa (Osten), Skandinavien (Norden). Wahrzeichen als kleine Nachbauten. Sommertag. Kindgerecht: keine Waffen, keine Soldaten, keine Kämpfe, keine Klischees über Menschen (Länder erkennt man an Bauwerken, Landschaft und Essen). */
/* Schilder: keine Hinweisschilder. Nur Ausgang, Geschafft!, Spielname und Zahlen-Schilder der Rätsel. Orte erkennt man an ihrem Aussehen. */
const SCHILDER=['Ausgang','Geschafft!'];
const WEGMAX=0;
const MASKOTTCHEN='Storch Karla';
const WELTORT='auf der Europa-Reise';
const START={x:-10,z:172};
const VERTEXFARBEN=true,MERGEZELLE=75,FERNBESUCHER=65,FERNLEBEN=70;
const ZOOMMAX=45;
/* Sammelstücke: 25 mögliche Verstecke der 5 Edelsteine (vorläufig; nach dem Bau mit werkzeuge/_verstecke.js suchen) */
const SAMMELPOOL=[
  {x:-199,z:154,ort:'Olivenhain mit Ölpresse'},
  {x:144,z:-173,ort:'Rentiere'},
  {x:172,z:188,ort:'Hafen mit Fischerbooten'},
  {x:-187,z:-164,ort:'Teestube'},
  {x:49,z:9.3,ort:'Picknickplatz am Rhein'},
  {x:-21,z:192.5,ort:'Reisebahnhof'},
  {x:-123,z:20,ort:'Malerinnen und Maler am Fluss'},
  {x:-39,z:-146,ort:'Elche im Wald'},
  {x:172,z:-45,ort:'Thermalbad'},
  {x:140,z:76,ort:'Küste mit Inseln'},
  {x:-57,z:108,ort:'Straßencafé mit Croissants'},
  {x:-52,z:-46,ort:'Grachten mit Hausbooten'},
  {x:-203,z:-70,ort:'Leuchtturm an der Kreideküste'},
  {x:74,z:-73,ort:'Sauna am See'},
  {x:53,z:-174,ort:'Fjord mit Fähre'},
  {x:64,z:117,ort:'Schiefer Turm'},
  {x:-13.5,z:55.5,ort:'Schwarzwaldhaus mit Kuckucksuhr'},
  {x:-109,z:-146,ort:'Holzschuh-Werkstatt'},
  {x:-106,z:157,ort:'Platz mit Flamenco'},
  {x:135,z:8,ort:'Marktplatz mit Tuchhallen'},
  {x:-164,z:69,ort:'Lavendelfeld'},
  {x:125,z:151,ort:'Eisdiele'},
  {x:177,z:120,ort:'Akropolis'},
  {x:-96,z:-93,ort:'Tulpenfelder mit Windmühlen'},
  {x:19,z:132,ort:'Brandenburger Tor'}
];
const BEREICHE={
  eingang:{name:'Reisebahnhof',x:-10,z:184,plaetze:[]}
};
/* 46 Orte in 8 Gebieten (t = Seite des Eingangs: S, N, O, W; geb = Gebiet) */
const EXTRAZONEN=[
  {name:'Brandenburger Tor',x:14.5,z:132.2,r:11,t:'N',geb:'DE'},{name:'Fachwerkstraße mit Bäckerei',x:36,z:100,r:14,t:'S',geb:'DE'},{name:'Rheinufer mit Burg und Ausflugsschiff',x:51.3,z:41.6,r:15,t:'O',geb:'DE'},{name:'Schwarzwaldhaus mit Kuckucksuhr',x:-26,z:46,r:12,t:'N',geb:'DE'},{name:'Picknickplatz am Rhein',x:54.5,z:17.8,r:10,t:'O',geb:'DE'},{name:'Europa-Reisebüro',x:-36,z:150,r:10,t:'N',geb:'DE'},
  {name:'Eiffelturm',x:-80,z:86,r:16,t:'S',geb:'FR'},{name:'Straßencafé mit Croissants',x:-65.6,z:112.2,r:10,t:'N',geb:'FR'},{name:'Malerinnen und Maler am Fluss',x:-112,z:24,r:10,t:'O',geb:'FR'},{name:'Lavendelfeld',x:-150,z:76,r:15,t:'N',geb:'FR'},{name:'Schloss mit Garten',x:-165.3,z:14.9,r:17,t:'W',geb:'FR'},{name:'Käsemarkt',x:-71.2,z:38.7,r:10,t:'W',geb:'FR'},
  {name:'Tulpenfelder mit Windmühlen',x:-84,z:-90,r:17,t:'S',geb:'NL'},{name:'Grachten mit Hausbooten',x:-57.3,z:-58.6,r:13,t:'N',geb:'NL'},{name:'Holzschuh-Werkstatt',x:-104,z:-136,r:9,t:'W',geb:'NL'},{name:'Big Ben mit Doppeldeckerbus',x:-180,z:-110,r:15,t:'W',geb:'NL'},{name:'Teestube',x:-176,z:-164,r:10,t:'O',geb:'NL'},{name:'Leuchtturm an der Kreideküste',x:-194.2,z:-69.2,r:11,t:'N',geb:'NL'},
  {name:'Orangenhain',x:-130,z:146,r:14,t:'S',geb:'ES'},{name:'Platz mit Flamenco',x:-96,z:164,r:11,t:'S',geb:'ES'},{name:'Kathedrale mit bunten Türmen',x:-170,z:118,r:14,t:'N',geb:'ES'},{name:'Fliesenwerkstatt',x:-63.9,z:167,r:9,t:'S',geb:'ES'},{name:'Strand mit Fischerbooten',x:-170,z:178,r:12,t:'N',geb:'ES'},{name:'Olivenhain mit Ölpresse',x:-198,z:165,r:12,t:'O',geb:'ES'},
  {name:'Schiefer Turm',x:62.7,z:125.5,r:11,t:'S',geb:'IT'},{name:'Kolosseum',x:104,z:112,r:15,t:'S',geb:'IT'},{name:'Kanal mit Gondeln',x:79.6,z:163.7,r:12,t:'S',geb:'IT'},{name:'Pizzeria',x:40,z:168,r:10,t:'N',geb:'IT'},{name:'Eisdiele',x:116,z:150,r:8,t:'N',geb:'IT'},{name:'Vulkan mit Weinbergen',x:140.2,z:184,r:15,t:'N',geb:'IT'},
  {name:'Akropolis',x:182,z:108,r:15,t:'O',geb:'GR'},{name:'Weißes Inseldorf',x:194,z:175.2,r:14,t:'N',geb:'GR'},{name:'Hafen mit Fischerbooten',x:165,z:186.8,r:11,t:'N',geb:'GR'},{name:'Olympia-Laufbahn',x:150.4,z:139.8,r:15,t:'W',geb:'GR'},{name:'Schafe und Ziegen am Berghang',x:195,z:140,r:11,t:'O',geb:'GR'},
  {name:'Alpenwiese mit Musikpavillon',x:96,z:22,r:14,t:'W',geb:'OST'},{name:'Marktplatz mit Tuchhallen',x:145.5,z:13.8,r:15,t:'W',geb:'OST'},{name:'Brücke mit Statuen',x:178,z:40,r:11,t:'S',geb:'OST'},{name:'Thermalbad',x:186,z:-48,r:12,t:'O',geb:'OST'},{name:'Küste mit Inseln',x:152.2,z:77.3,r:13,t:'S',geb:'OST'},
  {name:'Fjord mit Fähre',x:68.2,z:-166.5,r:14,t:'S',geb:'SK'},{name:'Rote Holzhäuser',x:9.5,z:-173.4,r:14,t:'W',geb:'SK'},{name:'Elche im Wald',x:-32.7,z:-145.4,r:16,t:'S',geb:'SK'},{name:'Sauna am See',x:84,z:-84,r:12,t:'S',geb:'SK'},{name:'Rentiere',x:150,z:-180,r:14,t:'S',geb:'SK'}
];
/* Wegenetz: Hauptweg, Rundwege, Stichwege zu den Orten */
const HAUPTP=[[-10,200],[-10,184],[4,164],[-8,140],[10,116],[-4,92],[14,66],[0,40],[16,14],[-4,-14],[12,-40],[-6,-66],[10,-92],[-8,-120],[8,-146],[-6,-172],[4,-196],[0,-214]];
const RINGE=[[[4,164],[-30,172],[-70,178],[-110,176],[-150,164],[-184,160],[-200,128],[-184,100],[-150,104],[-112,112],[-74,102],[-40,98],[-4,92]],[[-40,98],[-60,74],[-96,62],[-130,58],[-170,58],[-192,80],[-184,100]],[[0,40],[-40,26],[-74,16],[-104,0],[-130,-22],[-160,-28],[-186,-20],[-200,10],[-196,40],[-170,58]],[[-96,62],[-90,30],[-104,0]],[[12,-40],[-26,-58],[-60,-72],[-96,-66],[-122,-70],[-130,-22]],[[-122,-70],[-112,-100],[-120,-140],[-150,-148],[-170,-136],[-196,-130],[-204,-90],[-180,-80],[-160,-90],[-150,-118]],[[-120,-140],[-96,-170],[-60,-150],[-30,-118],[-8,-120]],[[-150,-148],[-160,-186],[-190,-196],[-204,-170],[-196,-130]],[[4,164],[26,150],[50,148],[70,136],[96,136],[126,132],[146,162],[176,160],[204,156],[206,120],[196,90],[170,86],[140,98],[120,96],[90,92],[58,86],[30,80],[14,66]],[[70,136],[64,172],[90,182],[120,176],[146,162]],[[10,116],[44,120],[58,100],[44,78],[14,66]],[[-8,140],[-40,136],[-58,124],[-40,98]],[[0,40],[-14,20],[-30,4],[-4,-14]],[[56,62],[74,32],[62,0],[44,-30],[30,-54]],[[14,66],[56,62],[90,54],[126,48],[160,56],[204,60],[206,20],[204,-20],[206,-60],[196,-100],[160,-104],[130,-84],[96,-70],[60,-62],[30,-54],[12,-40]],[[126,48],[130,20],[124,-20],[130,-50],[130,-84]],[[170,86],[160,56]],[[10,-92],[44,-112],[84,-118],[120,-108],[160,-104]],[[84,-118],[96,-150],[120,-162],[150,-156],[176,-150],[200,-170],[186,-198],[150,-204],[116,-198],[100,-186]],[[-8,-120],[-40,-120],[-72,-150],[-66,-186],[-36,-200],[-6,-172]],[[8,-146],[36,-150],[56,-148],[96,-150]]];
const STICH=[[[15.4,117],[14.5,120.8],[14.5,127.2]],[[34.8,120.5],[36,113.9],[36,106.3]],[[69,44.1],[66.1,41.6],[58.1,41.6]],[[-24.5,31.3],[-26,33.8],[-26,40.6]],[[70.2,16],[65,17.8],[59,17.8]],[[-35.9,137],[-36,139.5],[-36,145.5]],[[-79.2,103.3],[-80,101.6],[-80,93.2]],[[-66.5,100.8],[-65.6,101.7],[-65.6,107.7]],[[-93,20.4],[-97.9,20.7],[-101.5,24],[-107.5,24]],[[-150.8,56.4],[-150,61.2],[-150,69.2]],[[-200.3,12.2],[-190.5,10.2],[-181.8,14.9],[-173,14.9]],[[-90.1,37.3],[-81.7,38.7],[-75.7,38.7]],[[-83.8,-68.2],[-84,-73.5],[-84,-82.3]],[[-57.5,-71.6],[-57.3,-71.6],[-57.3,-64.4]],[[-116.5,-133.4],[-113.7,-136],[-108,-136]],[[-203.1,-110.2],[-194.8,-110],[-186.8,-110]],[[-153.1,-166.4],[-158.9,-163],[-165.5,-164],[-171.5,-164]],[[-193.8,-81.9],[-194.2,-80.5],[-194.2,-74.1]],[[-133.3,169.1],[-130,165.1],[-130,159.9],[-130,152.3]],[[-95.7,177.8],[-96,175.3],[-96,168.9]],[[-168.4,99.8],[-170,104.1],[-170,111.7]],[[-64.2,177.6],[-63.9,176.6],[-63.9,171]],[[-171,163.3],[-170,165.8],[-170,172.6]],[[-184,160],[-185.8,165],[-192.6,165]],[[64,138.8],[62.7,136.8],[62.7,130.4]],[[106.8,133.5],[104,126.8],[104,118.8]],[[79.1,180.7],[79.6,175.9],[79.6,169.1]],[[39.9,148.9],[40,157.5],[40,163.5]],[[113.6,131.5],[116.6,135.9],[116,141.2],[116,146.4]],[[138.8,166.3],[140.2,169.2],[140.2,177.2]],[[203.4,105.4],[196.8,108],[188.8,108]],[[193.9,160.1],[194,161.3],[194,168.9]],[[162.8,162.7],[161.6,169.5],[165,175.5],[165,181.9]],[[133.5,141.5],[135.6,139.8],[143.6,139.8]],[[207.4,139.6],[206.3,140],[199.9,140]],[[73.5,25.2],[78.4,25.2],[82.1,22],[89.7,22]],[[129.6,14.8],[130.8,13.8],[138.8,13.8]],[[176.7,59.5],[178,51.4],[178,45]],[[206.2,-48.6],[198.2,-48],[191.4,-48]],[[152.4,93],[152.2,90.4],[152.2,83.2]],[[67.1,-148.3],[68.2,-152.6],[68.2,-160.2]],[[-6,-173.8],[-4.4,-173.4],[3.2,-173.4]],[[-37.8,-125],[-32.7,-129.8],[-32.7,-138.2]],[[85.7,-67.3],[84,-71.8],[84,-78.6]],[[148,-156.5],[147.2,-161.7],[150,-166.1],[150,-173.7]]];
/* Wasser: [Breite, Punkte]: Ärmelkanal, Rhein, Seine, Donau, Fjord im Norden, Kanal in Venedig */
const BAECHE=[[20,[[-330,-24],[-270,-26],[-212,-34],[-180,-46],[-152,-62],[-138,-92],[-134,-130],[-138,-170],[-144,-216]]],[8,[[76,104],[64,76],[42,44],[30,14],[8,-18],[-30,-34],[-70,-42],[-108,-54],[-140,-76]]],[6,[[-48,70],[-80,52],[-110,36],[-134,16],[-160,-14],[-176,-42]]],[8,[[330,52],[268,46],[212,34],[186,24],[162,0],[146,-30],[158,-62],[184,-78],[212,-88],[268,-96],[330,-100]]],[16,[[40,-218],[46,-200],[60,-186],[78,-176]]],[6,[[71.6,149.2],[86,160],[94,176],[100,194]]]];
const NETZ=[{s:spl(HAUPTP,1.5),w:5}].concat(RINGE.map(r=>({s:spl(r,1.5),w:3.8})),STICH.map(r=>({s:spl(r,1.5),w:3})));
const RASTER=new Map();NETZ.forEach(q=>q.s.forEach(p=>{const k=Math.floor(p[0]/10)+'|'+Math.floor(p[1]/10);if(!RASTER.has(k))RASTER.set(k,[]);RASTER.get(k).push([p[0],p[1],q.w])}));
function wegAbstand(x,z){let m=20;const i=Math.floor(x/10),j=Math.floor(z/10);for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++){const l=RASTER.get((i+a)+'|'+(j+b));if(l)for(const p of l){const d=Math.hypot(p[0]-x,p[1]-z)-p[2]/2;if(d<m)m=d}}return m}
/* Stellen, an denen ein Weg die Linie b kreuzt: [x,z,Wegrichtung x,Wegrichtung z] */
function querungen(b){const r=[];NETZ.forEach(q=>{const tr=[];b.forEach((p,i)=>{let wi=0,bd=2.2;q.s.forEach((w,j)=>{const d=Math.hypot(w[0]-p[0],w[1]-p[1]);if(d<bd){bd=d;wi=j}});if(bd<2.2)tr.push([bd,i,wi])});tr.sort((u,v)=>u[0]-v[0]).forEach(T=>{const bi=T[1],wi=T[2];if(!r.some(o=>Math.hypot(o[0]-b[bi][0],o[1]-b[bi][1])<7)){const a=q.s[Math.max(0,wi-3)],c=q.s[Math.min(q.s.length-1,wi+3)];r.push([b[bi][0],b[bi][1],c[0]-a[0],c[1]-a[1]])}})});return r}
/* Wasser: Mittelmeer (SEE) und Atlantikbucht (TEICH) als Ellipsen; Kanal und Flüsse als Bänder */
const SEE={x:120,z:204,rx:80,rz:15},TEICH={x:-172,z:204,rx:42,rz:13};
const WL=BAECHE.map(b=>({w:b[0],s:spl(b[1],2)}));
const RASTW=new Map();WL.forEach(q=>q.s.forEach(p=>{const k=Math.floor(p[0]/10)+'|'+Math.floor(p[1]/10);if(!RASTW.has(k))RASTW.set(k,[]);RASTW.get(k).push([p[0],p[1],q.w/2])}));
/* Abstand zum Ufer des nächsten Wasserbands (negativ = im Wasser) */
function nassAbst(x,z){let m=30;const i=Math.floor(x/10),j=Math.floor(z/10);for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++){const l=RASTW.get((i+a)+'|'+(j+b));if(l)for(const p of l){const d=Math.hypot(p[0]-x,p[1]-z)-p[2];if(d<m)m=d}}return m}
function imEll(E,x,z,r){r=r||0;const a=(x-E.x)/(E.rx+r),b=(z-E.z)/(E.rz+r);return a*a+b*b<1}
/* im Wasser (mit Rand rand): Speicherbecken, Teich oder eines der Bänder */
function imSee(x,z,rand){rand=rand||0;return imEll(SEE,x,z,rand)||imEll(TEICH,x,z,rand)||nassAbst(x,z)<rand}
/* Fluss für die kleine Karte */
const KARTENFLUSS={pts:spl(BAECHE[0][1],2.4),w:20};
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
function bachBauen(s,w,br){wegBand(s,w+1.4,0xb9a577,.056);wegBand(s,w,WASSER,.082);wegBand(s.filter(p=>!BACHS.some(b=>b.some(q=>Math.hypot(q[0]-p[0],q[1]-p[1])<13))),w*.5,0x6ec0ea,.088);const r=w/2+.15;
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
function gebAn(x,z){let m=1e9,g='DE';EXTRAZONEN.forEach(e=>{const d=Math.hypot(e.x-x,e.z-z)-e.r;if(d<m){m=d;g=e.geb}});return g}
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
/* ==================== Etappe 1: Boden, Wasser, Reisebahnhof, Tor, Festwiese ==================== */
const BRUECKEN=[];
/* Wasserfläche als Ellipse mit Ufer; rand = Farbe des Ufers; luecke: [x,z,r] dort keine Sperre (Steg) */
function ellWasser(E,rand,luecke){mesh(gDisc,rand,E.x,.055,E.z,E.rx+1.6,.1,E.rz+1.6,scene).receiveShadow=true;mesh(gDisc,WASSER,E.x,.1,E.z,E.rx,.18,E.rz,scene).receiveShadow=true;mesh(gDisc,0x6ec0ea,E.x-E.rx*.15,.12,E.z+E.rz*.1,E.rx*.6,.18,E.rz*.55,scene);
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
/* ---------- Europa-Bausteine ---------- */
/* Flaggen: [Art, Farben]; h = Streifen waagrecht, v = senkrecht, k = Kreuz (Grund, Kreuz, inneres Kreuz), eu = blau mit Sternenkreis */
const EU_FLAGGEN={de:['h',[0x1a1a1a,0xd8302a,0xf2c230]],fr:['v',[0x2a4aa8,0xf6f6f2,0xd8302a]],it:['v',[0x2a8a4a,0xf6f6f2,0xd8302a]],nl:['h',[0xc8302a,0xf6f6f2,0x2a4a98]],es:['h',[0xc8302a,0xf2c230,0xf2c230,0xc8302a]],pt:['pt',[0x2a7a3a,0xc8302a,0xf2c230]],gr:['gr',[0x2a68b8,0xf6f6f2,0x2a68b8,0xf6f6f2,0x2a68b8,0xf6f6f2,0x2a68b8,0xf6f6f2,0x2a68b8]],at:['h',[0xc8302a,0xf6f6f2,0xc8302a]],pl:['h',[0xf6f6f2,0xd8302a]],hu:['h',[0xc8302a,0xf6f6f2,0x2a7a3a]],cz:['cz',[0xf6f6f2,0xd8302a,0x2a4a98]],hr:['hr',[0xd8302a,0xf6f6f2,0x2a4a98]],be:['v',[0x1a1a1a,0xf2c230,0xd8302a]],ie:['v',[0x2a8a4a,0xf6f6f2,0xe8862a]],se:['k',[0x2a68b8,0xf2c230]],dk:['k',[0xc8302a,0xf6f6f2]],fi:['k',[0xf6f6f2,0x2a4a98]],no:['k',[0xc8302a,0xf6f6f2,0x2a3a88]],gb:['gb',[0x2a3a88,0xf6f6f2,0xc8302a]],eu:['eu',[0x2a3a98,0xf2c230]]};
const EU_LAENDER=Object.keys(EU_FLAGGEN);
/* Flaggentuch (w breit, h hoch) in der x-y-Ebene, links an der Stange (x = 0) */
let EU_KEIL=null;
function euTuch(par,land,w,h){const f=EU_FLAGGEN[land]||EU_FLAGGEN.eu,t=f[0],c=f[1],g=grp(0,0,0,par);
  const quer=cc=>cc.forEach((col,i)=>box(w,h/cc.length,.05,col,w/2,h/2-h/cc.length*(i+.5),0,g));
  if(t==='cz'){quer([c[0],c[1]]);EU_KEIL=EU_KEIL||new THREE.CylinderGeometry(1,1,1,3).rotateX(Math.PI/2).rotateZ(-Math.PI/2);mesh(EU_KEIL,c[2],w*.17,0,0,w*.34,h*.577,.08,g)}
  else if(t==='hr'){quer(c);const u=h*.1;for(let i=0;i<5;i++)for(let j=0;j<5;j++)box(u,u,.08,(i+j)%2?c[1]:c[0],w/2+(i-2)*u,(2-j)*u,0,g)}
  else if(t==='gr'){quer(c);const u=h/9*5;box(u,u,.07,c[0],u/2,h/2-u/2,0,g);box(u,u*.2,.09,c[1],u/2,h/2-u/2,0,g);box(u*.2,u,.09,c[1],u/2,h/2-u/2,0,g)}
  else if(t==='pt'){box(w*.4,h,.05,c[0],w*.2,0,0,g);box(w*.6,h,.05,c[1],w*.7,0,0,g);cyl(h*.22,.09,c[2],w*.4,0,0,g).rotation.x=Math.PI/2;box(h*.18,h*.22,.11,c[1],w*.4,0,0,g);box(h*.1,h*.13,.13,0xf6f6f2,w*.4,0,0,g)}
  else if(t==='gb'){const a=Math.atan2(h,w),L=Math.hypot(w,h)*.86;box(w,h,.04,c[0],w/2,0,0,g);[-1,1].forEach(q=>{box(L,h*.18,.06,c[1],w/2,0,0,g).rotation.z=q*a;box(L,h*.065,.08,c[2],w/2,0,0,g).rotation.z=q*a});box(w,h*.33,.1,c[1],w/2,0,0,g);box(h*.33,h,.1,c[1],w/2,0,0,g);box(w,h*.19,.12,c[2],w/2,0,0,g);box(h*.19,h,.12,c[2],w/2,0,0,g)}
  else if(t==='h')c.forEach((col,i)=>box(w,h/c.length,.05,col,w/2,h/2-h/c.length*(i+.5),0,g));
  else if(t==='v')c.forEach((col,i)=>box(w/c.length,h,.05,col,w/c.length*(i+.5),0,0,g));
  else if(t==='k'){box(w,h,.05,c[0],w/2,0,0,g);box(w,h*.22,.07,c[1],w/2,0,0,g);box(h*.22,h,.07,c[1],w*.36,0,0,g);if(c[2]){box(w,h*.1,.09,c[2],w/2,0,0,g);box(h*.1,h,.09,c[2],w*.36,0,0,g)}}
  else{box(w,h,.05,c[0],w/2,0,0,g);for(let i=0;i<12;i++){const a=i/12*6.283;box(h*.08,h*.08,.08,c[1],w/2+Math.cos(a)*h*.3,Math.sin(a)*h*.3,0,g)}}
  return g}
/* Fahnenmast mit Flagge (weht im Wind); ohne par in Weltkoordinaten mit Hindernis */
function euFahne(x,z,land,h,par){h=h||4.6;const g=grp(x,0,z,par);cyl(.07,h,0xd8dce0,0,h/2,0,g,true);sph(.12,0xd8b040,0,h+.08,0,g);const t=grp(0,h-.55,0,g);euTuch(t,land,1.6,1);bewegt(t,q=>{t.rotation.y=Math.sin(q*1.8+x*.3)*.35});if(!par)kreis(x,z,.25);return g}
/* Land zu einer Stelle (für Fahnen am Weg) */
function landAn(x,z){const g=gebAn(x,z);if(g==='FR')return 'fr';if(g==='NL')return x<-136?'gb':'nl';if(g==='ES')return x<-180?'pt':'es';if(g==='IT')return 'it';if(g==='GR')return 'gr';if(g==='OST')return z>50?'at':z>10?'cz':z>-30?'pl':'hu';if(g==='SK')return x<-10?'no':x<60?'se':x<130?'fi':'dk';return 'de'}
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
/* Storch Karla: weißer Storch mit schwarzen Schwungfedern, rotem Schnabel und blauem Halstuch mit gelben Punkten (Maskottchen); schaut nach +x */
function storch0(par){const g=grp(0,0,0,par),W=0xf6f4ee,S=0x1a1a1e,R=0xe0502a;
  sph(.5,W,0,1.7,0,g,1.4,.78,.74).castShadow=true;[-1,1].forEach(s=>sph(.42,S,-.32,1.7,s*.26,g,1.25,.5,.35));
  cone(.22,.55,W,-.85,1.66,0,g).rotation.z=Math.PI/2;
  cyl(.11,.8,W,.6,2.2,0,g).rotation.z=-.25;
  const kopf=grp(.7,2.68,0,g);sph(.19,W,0,0,0,kopf);cone(.07,.78,R,.44,-.06,0,kopf).rotation.z=-Math.PI/2-.12;[-1,1].forEach(s=>sph(.045,S,.1,.06,s*.15,kopf));
  const tuch=new THREE.Mesh(new THREE.TorusGeometry(.15,.07,5,10),mat(0x2a3a98));tuch.rotation.x=Math.PI/2;tuch.position.set(.56,1.98,0);g.add(tuch);[-1,1].forEach(s=>sph(.045,0xf2c230,.7,1.97,s*.09,g));
  const beine=[-1,1].map(s=>{const b=grp(0,1.38,s*.14,g);cyl(.04,1.3,R,0,-.65,0,b);cone(.1,.3,R,.12,-1.28,0,b).rotation.z=-Math.PI/2;return b});
  g.userData.anim=t=>{beine[0].rotation.z=Math.sin(t*5)*.35;beine[1].rotation.z=-Math.sin(t*5)*.35;kopf.position.y=2.68+Math.abs(Math.sin(t*5))*.06};return g}
const storchM=automerge(storch0);
/* Storchennest auf einem Pfahl oder Dach (lokal in par oder Welt), mit Storch, der klappert */
function euNest(par,x,y,z,s){s=s||1;const g=grp(x,y,z,par||scene);g.scale.setScalar(s);cyl(1.1,.5,0x8a6a42,0,.25,0,g);for(let i=0;i<10;i++){const a=i/10*6.283;cyl(.05,1.4,0x6a4a2a,Math.cos(a)*.9,.4,Math.sin(a)*.9,g).rotation.set(Math.sin(a)*1.2,0,Math.cos(a)*1.2)}
  const st=storchM(g);st.position.set(0,.1,0);st.scale.setScalar(.75);leben(st);return g}
/* Zug: Lok und Wagen in Weiß mit rotem Streifen (fährt nach +x) */
function euZug(par,n){const g=grp(0,0,0,par);for(let i=0;i<n;i++){const x=-i*7.4,w=grp(x,0,0,g);box(7,2.5,2.6,0xf2f2ee,0,1.95,0,w,true);box(7.02,.32,2.62,0xd8302a,0,1.4,0,w);for(let k=0;k<5;k++)box(.9,.7,2.64,0x2a3a4a,-2.6+k*1.3,2.35,0,w);box(6.4,.5,2,0x5a5a60,0,.55,0,w);
    if(i===0){const v=sph(1.25,0xf2f2ee,3.5,1.95,0,w,1.6,1,1.03);box(.5,.6,2.2,0x2a3a4a,4.4,2.45,0,w);box(.2,.2,2.4,0xd8302a,4.9,1.4,0,w)}}return g}
/* Eingang (Süden): Reisebahnhof aus Backstein mit Uhrturm, Spielname über dem Eingang, Fahnen der Länder; dahinter Bahnsteig und Gleise von Tunnel zu Tunnel */
const BHF={x:-10,z:184};
function eingangBauen(){const X=BHF.x,Z=197;scheibe(X,180,13,FARBEN.platz,.07);
  /* Empfangshalle (Vorderseite nach Norden, -z) */
  box(26,6.4,6,0xb8644a,X,3.2,Z,scene,true);box(26.6,.5,6.6,0x6a3a2a,X,6.6,Z,scene);for(let i=0;i<7;i++)box(26.1,.12,6.1,0x9a523c,X,.8+i*.85,Z,scene);
  box(8,4.4,.2,0x9ac8e0,X,3.4,Z-3.05,scene);sph(4,0x9ac8e0,X,4.6,Z-3.05,scene,1,.45,.05);box(3.4,3,.25,0x3a2a22,X,1.5,Z-3.1,scene);
  [-1,1].forEach(s=>{[7.5,11].forEach(d=>{box(2,2.6,.2,0x9ac8e0,X+s*d,3.4,Z-3.05,scene);box(2.3,.25,.3,0xe8dcc8,X+s*d,2.05,Z-3.1,scene)});box(.7,6.4,.3,0xe8dcc8,X+s*4.6,3.2,Z-3.1,scene)});
  /* Uhrturm */
  box(5,4,5,0xb8644a,X,8.6,Z+.5,scene,true);cone(3.8,2.6,0x3a5a6a,X,11.9,Z+.5,scene).rotation.y=Math.PI/4;
  const uhr=grp(X,8.8,Z-2.05);cyl(1.4,.15,0xf6f4ee,0,0,0,uhr).rotation.x=Math.PI/2;cyl(1.5,.1,0x2a2a2e,0,0,.03,uhr).rotation.x=Math.PI/2;box(.12,1.1,.05,0x1a1a1a,0,.45,-.12,uhr);const zeiger=grp(0,0,-.14,uhr);box(.08,1.3,.04,0x1a1a1a,0,.55,0,zeiger);bewegt(zeiger,t=>{zeiger.rotation.z=-t*.2});
  /* Spielname über dem Eingang */
  const s=schildText(CONFIG.spielname,'#f6ecd2',12,1.4,CONFIG.spielname.length>14?44:56);s.position.set(X,5.7,Z-3.45);s.rotation.y=Math.PI;scene.add(s);
  sperrKasten(X,Z,26,6,0);
  /* Vordach über dem Eingang */
  box(8,.25,3,0x3a5a6a,X,3.6,Z-4.6,scene);[-1,1].forEach(s=>{cyl(.1,3.6,0x3a5a6a,X+s*3.8,1.8,Z-6,scene,true);kreis(X+s*3.8,Z-6,.3)});
  /* Fahnen der Länder am Platz, Bänke, Blumenkübel, Fahrradständer */
  ['de','fr','it','es','nl','gr'].forEach((l,i)=>euFahne(X-14,175+i*2.2,l,5));
  ['pl','at','se','gb','pt','eu'].forEach((l,i)=>euFahne(X+14,175+i*2.2,l,5));
  mbank(X-9,176,Math.PI/2);mbank(X+9,176,-Math.PI/2);[[-11,189],[-6,189],[6,189],[11,189]].forEach(p=>kuebel(X+p[0],p[1]));
  for(let i=0;i<4;i++){euFahrrad(X+17.5,176.6+i*.9,0,EU_KOFFER[i],scene)}sperrKasten(X+17.5,178,1.8,4,0);
  /* Begrüßung: Bahnmitarbeiterin winkt, Reisende mit Koffern, Kind mit Stadtplan, Hund */
  (function(){const m=euFig(X+5,178,-2.2,heuteO(1,{j:0x2a3a98,hut:'hut',hutf:0x2a3a98}),scene);kreis(X+5,178,.6);bewegt(m.ar,t=>{m.ar.rotation.x=-2.4-Math.sin(t*2)*.3});
    euFig(X-6,182,2.6,heuteO(2,{koffer:2}),scene);kreis(X-6,182,.6);euFig(X-7.4,180.4,2.3,heuteO(5,{s:1,karte:1}),scene);kreis(X-7.4,180.4,.5);
    euFig(X+11,181,-.6,heuteO(3,{koffer:4}),scene);kreis(X+11,181,.6);const hd=hundM(scene);hd.position.set(X+6.6,0,176);hd.rotation.y=2.6;hd.scale.setScalar(1.1);leben(hd);kreis(X+6.6,176,.6)})();
  /* Bahnsteig, Gleise und Zug hinter dem Bahnhof (nur Kulisse) */
  box(130,.8,3,0xb8b0a0,-37,.4,201.5,scene);box(30,.2,3.4,0x3a5a6a,X,4.2,201.5,scene);[-12,-4,4,12].forEach(d=>cyl(.12,4,0x3a5a6a,X+d,2,202.8,scene));
  box(140,.15,.18,0x8a8a90,-37,.32,204.3,scene);box(140,.15,.18,0x8a8a90,-37,.32,205.7,scene);for(let x=-105;x<=30;x+=1.4)inst('box',x,.12,205,.4,.12,2.4,0x6a5a48);
  [[-112,0],[38,Math.PI]].forEach(p=>{const h=grp(p[0],0,205);sph(1,0x5f9a46,0,0,0,h,14,10,10);{const d=p[1]?-1:1;box(4.6,5.6,6,0xa89c8c,d*11.6,2.8,0,h,true);box(5,.5,6.6,0x8c8072,d*11.6,5.8,0,h,true);box(.2,4.7,4.4,0x1e1e22,d*13.86,2.35,0,h);[-1,1].forEach(s=>{box(.3,5,.5,0xc4b8a6,d*13.9,2.5,s*2.45,h)});box(.3,.6,5.4,0xc4b8a6,d*13.9,5,0,h)};scene.add(h)});
  const zug=euZug(scene,4);zug.position.set(-120,0,205);zug.userData.keep=1;
  /* Wagen sind nur zwischen den beiden Tunnelbergen zu sehen */
  zug.children.forEach(w=>{w.userData.frei=1});bewegt(zug,t=>{const x=-112+((t*6)%180);zug.position.x=x;zug.children.forEach(w=>{const q=x+w.position.x;w.visible=q>-110&&q<36})})}
/* Ausgang (Norden): blaues Tor mit Sternenkreis, Flügel aus Metallstäben */
function torBauen(){const g=grp(0,0,TORZ);g.userData.keep=1;
  [-1,1].forEach(s=>{box(1.4,7.6,1.4,0x2a3a98,s*5.4,3.8,0,g,true);sph(.5,0xf2c230,s*5.4,7.95,0,g)});
  box(12.2,1.3,1.2,0x2a3a98,0,7,0,g,true);
  const ring=cyl(2,.2,0x2a3a98,0,9.8,0,g);ring.rotation.x=Math.PI/2;for(let i=0;i<12;i++){const a=i/12*6.283;[-1,1].forEach(z=>box(.3,.3,.1,0xf2c230,Math.cos(a)*1.45,9.8+Math.sin(a)*1.45,z*.12,g))}
  const sc=schildText('Ausgang','#f6ecd2',5.2,1.1);sc.position.set(0,7,.62);g.add(sc);
  const fl=[-1,1].map(s=>{const p=grp(s*4.6,0,0,g);for(let i=0;i<7;i++)cyl(.07,4.8,0x5a6a7a,s*-(.3+i*.62),2.7,0,p,i===3);[.5,2.6,4.9].forEach(y=>box(4.4,.16,.14,0x5a6a7a,s*-2.2,y,0,p));for(let i=0;i<2;i++)box(.3,.3,.08,0xf2c230,s*-(1.4+i*1.6),3.6,.1,p);return p});
  kreis(-5.4,TORZ,1);kreis(5.4,TORZ,1);return {g,fl,offen:0}}
/* Festwiese: Europafest mit Bühne „Geschafft!“, Europa-Säule mit Bändern, Fahnen aller Länder, Tafeln mit Essen aus vielen Ländern, Musik und Tanz */
function festplatzBauen(){const z0=FEST.z;scheibe(FEST.x,z0,20,FARBEN.platz,.08);
  const bue=grp(0,0,z0-13);box(16,1,6,0x8a6038,0,.5,0,bue,true);for(let i=0;i<16;i++)box(16,.06,.3,i%2?0x8a6038:0x7a5230,0,1.03,-2.6+i*.35,bue);
  [-1,1].forEach(s=>{cyl(.3,6.4,0x2a3a98,s*7.6,3.2,-2.6,bue,true);cyl(.3,6.4,0x2a3a98,s*7.6,3.2,2.6,bue,true)});box(17,.4,7,0x2a3a98,0,6.6,0,bue);
  for(let i=0;i<8;i++){const f=EU_FLAGGEN[['de','fr','it','es','nl','gr','pl','se'][i]][1];box(2,.9,.06,f[i%f.length],-7+i*2,6,3.5,bue)}
  const gs=schildText('Geschafft!','#fff0b0',9,2);gs.position.set(0,3.3,-2.4);bue.add(gs);box(11,4.2,.2,0x2a3a6a,0,3.6,-2.55,bue);kreis(0,z0-13,9);
  /* Europa-Säule mit Sternenkranz und Bändern in Landesfarben; Kinder tanzen im Kreis */
  (function(){const x=3.6,z=z0+10,g=grp(x,0,z);cyl(.22,7.6,0xf2f2ee,0,3.8,0,g,true);const k=new THREE.Mesh(new THREE.TorusGeometry(.9,.12,6,16),mat(0x2a3a98));k.rotation.x=Math.PI/2;k.position.y=7.2;g.add(k);for(let i=0;i<12;i++){const a=i/12*6.283;sph(.13,0xf2c230,Math.cos(a)*.9,7.35,Math.sin(a)*.9,g)}
    const B=[];['de','fr','it','es','nl','gr','pl','se'].forEach((l,i)=>{const a=i/8*6.283,c=EU_FLAGGEN[l][1],b=box(.06,3.4,.2,c[i%c.length],Math.cos(a)*.32,5.4,Math.sin(a)*.32,g);b.rotation.y=-a;B.push(b)});bewegt(g,t=>{B.forEach((b,i)=>{b.rotation.z=Math.sin(t*2+i)*.15})});kreis(x,z,.4);
    const ring=grp(x,0,z);ring.userData.keep=1;for(let i=0;i<6;i++){const a=i/6*6.283,m=euFig(Math.cos(a)*3.2,Math.sin(a)*3.2,-a,heuteO(i+2,{s:1}),ring);m.al.rotation.x=-.4;m.ar.rotation.x=-.4}bewegt(ring,t=>{ring.rotation.y=t*.35})})();
  /* Fahnen aller Länder im Kreis */
  let fi=0;for(let i=0;i<14;i++){const a=i/14*6.283+.2;if(Math.sin(a)<-.75||Math.sin(a)>.9||Math.cos(a)<-.8&&Math.sin(a)>-.15&&Math.sin(a)<.35)continue;euFahne(Math.cos(a)*19.5,z0+Math.sin(a)*19.5,EU_LAENDER[fi++%EU_LAENDER.length])}
  /* Tafeln: Pizza, Brezeln, Croissants, Oliven, Käse, Obst */
  [[-11,8],[11,8],[-10,14],[10,14]].forEach((p,k)=>{const g=tischL(scene,p[0],z0+p[1],4.4,1.6,0x9a6a3a);[-1.4,0,1.4].forEach((q,j)=>{const a=(k*3+j)%6;if(a===0){cyl(.5,.06,0xe8b860,q,1.04,0,g);cyl(.42,.03,0xd8402a,q,1.08,0,g)}else if(a===1){const b=new THREE.Mesh(new THREE.TorusGeometry(.22,.07,5,10),mat(0x9a5a2a));b.rotation.x=Math.PI/2;b.position.set(q,1.07,0);g.add(b)}else if(a===2)sph(.22,0xd8a050,q,1.08,0,g,1.6,.6,.8);else if(a===3){cyl(.3,.06,0xf2f2ee,q,1.04,0,g);for(let i=0;i<5;i++)sph(.06,0x3a4a2a,q+(i-2)*.1,1.1,0,g)}else if(a===4)box(.5,.3,.4,0xf2d060,q,1.17,0,g);else{cyl(.34,.08,0xc8a060,q,1.05,0,g);sph(.12,0xd8302a,q-.1,1.15,0,g);sph(.12,0xf08a1a,q+.12,1.15,.05,g)}});sperrKasten(p[0],z0+p[1],4.4,1.6,0)});
  for(let i=0;i<36;i++){const a=i/36*6.283;if(Math.sin(a)>.85||Math.cos(a)<-.8&&Math.sin(a)>-.15&&Math.sin(a)<.35)continue;busch(Math.cos(a)*21.5,z0+Math.sin(a)*21.5,.9,0x3f8a3a)}
  /* Musik: Trommel, Gitarre, Akkordeon; Leute an den Tafeln */
  [[-3.2,-7.4,.3,0,{}],[3.2,-7.4,-.3,1,{}],[-5.4,-7,.6,2,{}],[-11,6.4,Math.PI,3,{}],[11,6.4,Math.PI,4,{s:1}],[-10,15.6,0,5,{}],[10,15.6,0,6,{}],[12.8,13.6,-1.6,7,{s:1}]].forEach((p,i)=>{const m=euFig(p[0],z0+p[1],p[2],heuteO(p[3],p[4]),scene);kreis(p[0],z0+p[1],.5);
    if(i===0){const d=grp(0,-.7,.35,m.ar);cyl(.3,.5,0xd8302a,0,0,0,d);cyl(.31,.04,0xf2f2ee,0,.26,0,d);m.al.rotation.x=-1.3;armSchwung(m,'ar',1.1,.35,6,0)}
    else if(i===1){const l=grp(0,-.7,.3,m.al);box(.36,.8,.1,0xc8843a,0,0,0,l);m.al.rotation.x=-1.2;armSchwung(m,'ar',1.1,.2,4,1)}
    else if(i===2){const h=grp(0,-.7,.35,m.ar);box(.5,.5,.3,0xd8302a,0,0,0,h);m.ar.rotation.x=-1.3;armSchwung(m,'al',1.2,.25,3,2)}
    else armSchwung(m,'al',.9,.3,1.5,i)})}
function etappe1(){
const boden=new THREE.Mesh(new THREE.PlaneGeometry(1400,1400),mat(FARBEN.boden));boden.rotation.x=-Math.PI/2;boden.receiveShadow=true;scene.add(boden);
WASSER=0x2f8ab8;
/* offenes Meer südlich von Mittelmeer und Atlantikbucht (nur Kulisse) */
mesh(gBox,WASSER,170,.1,350,260,.18,280,scene).receiveShadow=true;mesh(gBox,WASSER,-280,.1,350,280,.18,280,scene).receiveShadow=true;mesh(gBox,0x5ab0d8,170,.12,300,200,.18,120,scene);
NETZ.forEach(q=>weg(q.s.filter((p,i)=>i%2===0||i===q.s.length-1),q.w));
weg([[0,TORZ-.5],[0,TORZ-24]],5,FARBEN.platz,.012);
/* ---------- Wasser: Mittelmeer, Atlantikbucht, Ärmelkanal, Rhein, Seine, Donau, Fjord, Kanal in Venedig (Brücken dort, wo Wege kreuzen) ---------- */
ellWasser(SEE,0xe8d8a8);ellWasser(TEICH,0xe8d8a8);
WL.forEach(q=>{const s=q.s.filter(p=>!imEll(SEE,p[0],p[1],-1.5)&&!imEll(TEICH,p[0],p[1],-1.5)),br=querungen(s).map(c=>{const b=bruecke(c[0],c[1],s,q.w);BRUECKEN.push([b[0],b[1],q.w]);return b});bachBauen(s,q.w,br);BACHS.push(s)});
  /* Quellteiche: Seine und Rhein beginnen in einem runden Teich mit Steinen */
  [[-48,70,5,.9],[76,104,6,-1.2]].forEach(q=>{mesh(gDisc,0xb9a577,q[0],.03,q[1],q[2]+.8,.066,q[2]+.8,scene);mesh(gDisc,WASSER,q[0],.05,q[1],q[2],.084,q[2],scene);mesh(gDisc,0x6ec0ea,q[0],.06,q[1],q[2]*.6,.084,q[2]*.6,scene);kreis(q[0],q[1],q[2]+.1);for(let i=0;i<11;i++){const a=i/11*6.283,x=q[0]+Math.cos(a)*(q[2]+.7),z=q[1]+Math.sin(a)*(q[2]+.7);if(nassAbst(x,z)<.8)continue;inst('sph',x,.25,z,.5+(i%3)*.2,.4,.45,0x9aa0a6);if(i%3===0)inst('con',x*.97+q[0]*.03,.9,z*.97+q[1]*.03,.08,1.8,.08,0x6a9a4a)}});
ausgang=torBauen();
/* Hecke entlang der Tor-Wand (Lücken nur am Wasser) */
[[-7.4,-60],[-60,-130],[-158,-211],[7.4,30],[52,130],[130,211]].forEach(p=>euHecke(p[0],TORZ,p[1],TORZ,1.6));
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
/* ---------- Teil de.js ---------- */
/* ==================== Gebiet Ankunft und Deutschland (6 Orte, Kürzel de) ==================== */
/* Lokale Koordinaten je Ort: +z zeigt zum Stichweg (Eingang). Der Streifen |x|<2.5 vom Eingang bis etwa zur Mitte bleibt frei. */
/* Blumen, Gras und Steine am Rand eines Orts (instanziert) */
function deRand(R,n,r0,r1,ohne){for(let i=0;i<n;i++){const a=i/n*6.283+i*.37,q=r0+(r1-r0)*((i*7)%10)/10,x=Math.cos(a)*q,z=Math.sin(a)*q;if(ohne&&ohne(x,z))continue;if(Math.abs(x)<3&&z>0)continue;const p=R.P(x,z);if(imSee(p[0],p[1],.6))continue;
  if(i%3===0){R.i('blm',x,.38,z,.13,.1,.13,BLF[i%6]);R.i('cyl',x,.19,z,.03,.38,.03,0x3f9a46)}else if(i%3===1)R.i('con',x,.3,z,.09,.6,.09,0x4aa040);else R.i('sph',x,.14,z,.28,.18,.24,0x9aa0a6,i)}}
/* Kopfsteinpflaster: Fläche w x d mit Steinreihen (instanziert) */
function dePflaster(R,cx,cz,w,d,col){box(w,.06,d,col||0xa8a098,cx,.04,cz,R.g);for(let i=0;i<Math.floor(w/1.2);i++)for(let j=0;j<Math.floor(d/1.6);j++)if((i+j)%3===0)R.i('box',cx-w/2+.6+i*1.2,.075,cz-d/2+.8+j*1.6,.9,.03,.6,0x8a8478)}
/* Brezel aus Teig (Ring mit Knoten), golden; liegt flach oder steht */
let DE_BREZ=null;
function deBrezel(par,x,y,z,s,steht,col){DE_BREZ=DE_BREZ||new THREE.TorusGeometry(.3,.09,5,12);const g=grp(x,y,z,par);g.scale.setScalar(s||1);if(!steht)g.rotation.x=-Math.PI/2;
  [-.17,.17].forEach(dx=>{const r=new THREE.Mesh(DE_BREZ,mat(col||0x9a5a2a));r.position.set(dx,0,0);r.scale.set(.75,1,1);g.add(r)});box(.5,.1,.1,col||0x9a5a2a,0,-.22,0,g);return g}
/* Kirschtorte: dunkler Boden, Sahne, Kirschen */
function deTorte(par,x,y,z,s){s=s||1;const g=grp(x,y,z,par);cyl(.42*s,.18*s,0x4a2a1a,0,.09*s,0,g);cyl(.43*s,.08*s,0xf6f0e6,0,.22*s,0,g);cyl(.42*s,.12*s,0x4a2a1a,0,.32*s,0,g);cyl(.44*s,.1*s,0xf6f0e6,0,.43*s,0,g);for(let i=0;i<8;i++){const a=i/8*6.283;sph(.06*s,0xc81a2a,Math.cos(a)*.32*s,.53*s,Math.sin(a)*.32*s,g)}return g}

/* Stuhl mit Lehne, Sitzhöhe .67 (Figuren mit y:.67) */
function deStuhl(par,x,z,rot,col){const g=grp(x,0,z,par);g.rotation.y=rot||0;box(.72,.08,.7,col,0,.63,0,g);box(.72,.7,.07,col,0,1.05,-.36,g);[[-.3,-.3],[.3,-.3],[-.3,.3],[.3,.3]].forEach(p=>box(.07,.6,.07,col,p[0],.3,p[1],g));return g}
/* ---------- Brandenburger Tor: Tor aus Sandstein mit Säulen und Quadriga, Platz mit Führung, Musik, Fahrradrikscha fährt durch das Tor ---------- */
function ortBrandenburgerTor(){const R=rahmen('Brandenburger Tor'),g=R.g,SA=0xe6dcc2,SD=0xcfc2a2,PA=0x5a9a88;
  R.sch(0,0,10.8,0xc8c0b0,.07);for(let i=-4;i<=4;i++)R.i('box',i*2.2,.085,0,.08,.02,2*Math.sqrt(10.4*10.4-i*i*4.84),0xb0a898);
  /* Tor: zwei Säulenreihen, Gebälk, Aufsatz, Seitenflügel */
  const T=grp(0,0,-3,g);
  [-6,-3.6,-1.2,1.2,3.6,6].forEach(x=>[-1.2,1.2].forEach(z=>{box(.95,.45,.95,SD,x,.22,z,T);cyl(.34,5.4,SA,x,3.1,z,T,true);box(.8,.25,.8,SD,x,5.9,z,T);R.k(x,-3+z,.5)}));
  box(13.6,1.1,3.4,SA,0,6.55,0,T,true);box(13.8,.2,3.6,SD,0,7.15,0,T);for(let i=0;i<20;i++)box(.3,.3,.1,SD,-6.3+i*.66,6.55,1.72,T);
  box(8.4,1.3,3,SA,0,7.9,0,T);box(5,.5,2.6,SD,0,8.8,0,T);
  [-1,1].forEach(s=>{box(2.4,5.6,3.6,SA,s*8.1,2.8,0,T,true);box(2.6,.5,3.8,SD,s*8.1,5.85,0,T);for(let i=0;i<2;i++)box(.7,1.6,.1,0x7a7468,s*8.1,2+i*2.2,1.82,T);R.kasten(s*8.1,-3,2.4,3.6)});
  /* Quadriga: vier Pferde, Wagen und Figur mit Kranz (alles grüne Patina) */
  const Q=grp(0,9.05,0,T);[-1.35,-.45,.45,1.35].forEach(x=>{const p=pferdM(Q,PA,PA);p.traverse(o=>{if(o.userData.anim)delete o.userData.anim});p.scale.setScalar(.55);p.position.set(x,0,.5);p.rotation.y=-Math.PI/2});
  box(1.4,.7,1,PA,0,.5,-.6,Q);[-1,1].forEach(s=>{const r=new THREE.Mesh(new THREE.TorusGeometry(.35,.07,4,10),mat(PA));r.rotation.y=Math.PI/2;r.position.set(s*.75,.35,-.6);Q.add(r)});
  const vik=mfig(0,-.7,0,{j:PA,h:PA,hr:PA,haut:PA,rock:PA,lang:1,s:.9},Q);vik.ar.rotation.x=-2.9;const st=grp(0,-.8,0,vik.ar);cyl(.04,1.6,PA,0,-.6,0,st);const kr=new THREE.Mesh(new THREE.TorusGeometry(.28,.06,4,10),mat(PA));kr.position.set(0,-1.5,0);st.add(kr);
  /* Fahnen am Platz */
  euFahne(...R.P(-9.4,2.5),'de',5);euFahne(...R.P(9.4,2.5),'eu',5);
  /* Stadtführerin mit Fähnchen, Gruppe hört zu */
  const fu=euR(R,-5.2,3.4,.5,1,{j:0x3a9a5a});const fs=grp(0,-.85,.1,fu.ar);cyl(.03,1.4,0xd8dce0,0,.55,0,fs);const ft=grp(0,1.2,0,fs);euTuch(ft,'de',.5,.32);armSchwung(fu,'ar',2.5,.25,1.5,0);
  [[-6.6,6.2,2.6,2],[-4.4,6.8,3.3,3],[-3.2,5.4,-2.3,4,{s:1}],[-7.4,4.4,2.2,6,{koffer:3}]].forEach(p=>euR(R,p[0],p[1],p[2],p[3],p[4]));
  /* Familie macht ein Foto vor dem Tor */
  const ph=euR(R,5.6,6.4,Math.PI,5,{});ph.ar.rotation.x=-1.5;ph.al.rotation.x=-1.5;box(.4,.3,.2,0x2a2a2e,0,-.95,.15,ph.ar);
  const k1=euR(R,5.2,2.6,0,7,{s:1});armSchwung(k1,'ar',2.6,.4,4,0);euR(R,6.4,2.4,0,8,{});
  /* Straßenmusiker mit Gitarre */
  const mu=euR(R,8.2,5.6,-2.2,9,{hut:'hut',hutf:0x3a3a4a});const gi=grp(0,-.6,.3,mu.al);box(.38,.85,.12,0xc8843a,0,0,0,gi);mu.al.rotation.x=-1.1;armSchwung(mu,'ar',1,.25,6,1);
  {const k=grp(7.4,0,6.6,g);cyl(.3,.15,0x2a2a2e,0,.08,0,k);for(let i=0;i<4;i++)cyl(.06,.02,0xe8c050,(i-1.5)*.1,.17,0,k)}
  /* bunter Bär aus Kunststoff auf einem Sockel */
  {const b=grp(-8.4,0,-7.6,g);box(1.4,.6,1.4,0xf2f2ee,0,.3,0,b,true);const B=0x2a68b8;sph(.7,B,0,1.5,0,b,1,1.2,.8);sph(.45,B,0,2.55,0,b);[-1,1].forEach(s=>{sph(.15,B,s*.32,2.92,0,b);const a=cyl(.16,.9,B,s*.72,2.1,0,b);a.rotation.z=s*-2.4;cyl(.18,.7,B,s*.3,.9,0,b)});sph(.18,0xf2d8b0,0,2.45,.38,b);sph(.06,0x1a1a1a,0,2.5,.55,b);[-1,1].forEach(s=>sph(.05,0x1a1a1a,s*.15,2.68,.38,b));for(let i=0;i<10;i++)sph(.09,0xf2c230,Math.cos(i*2.4)*.55,1.2+(i%5)*.25,.55,b);R.k(-8.4,-7.6,1)}
  /* Fahrradrikscha fährt durch das mittlere Tor hinein und durch ein anderes zurück */
  {const w=grp(0,0,0,g);const rk=grp(0,0,0,w);{const b=euFahrrad(1.1,0,0,0x2a8a4a,rk);b.scale.setScalar(1.45)}box(1.3,.4,1.3,0xf2c230,-.9,.78,0,rk);box(.16,1.1,1.3,0xf2c230,-1.5,1.4,0,rk);[-1,1].forEach(s=>{box(1.2,.3,.1,0xf2c230,-.85,1.1,s*.6,rk);const r=cyl(.48,.1,0x2a2a2e,-1,.48,s*.78,rk);r.rotation.x=Math.PI/2;const n=cyl(.3,.12,0xd8dce0,-1,.48,s*.78,rk);n.rotation.x=Math.PI/2});box(1.7,.12,1.6,0x2a8a4a,-.85,3.75,0,rk);[[-.15,.62],[-1.5,.62],[-.15,-.62],[-1.5,-.62]].forEach(p=>cyl(.04,2.9,0x2a2a2e,p[0],2.3,p[1],rk));
    const fa=mfig(.75,0,Math.PI/2,heuteO(3,{sitzt:1,y:1.4,s:1.25}),rk);fa.ar.rotation.x=-1;fa.al.rotation.x=-1;fa.bl.rotation.x=-.75;fa.br.rotation.x=-.4;mfig(-.95,0,Math.PI/2,heuteO(6,{sitzt:1,y:1,s:1}),rk);
    const B=bahn([[0,-9.4],[0,3],[1.2,4.4],[2.4,3],[2.4,-9.4],[1.2,-10.4]]);bewegt(w,t=>{const p=B.at(t*1.6);w.position.set(p[0],0,p[1]);w.rotation.y=Math.atan2(-p[3],p[2])})}
  /* Tauben auf dem Platz, eine fliegt Runden */
  [[1.8,6.6],[2.6,7.4],[-1.8,8.6],[3.4,5.8]].forEach((p,i)=>{const q=R.P(p[0],p[1]);sitz(q[0],.05,q[1],i*1.7,2,1.1)});{const q=R.P(0,-3);flieger(q[0],q[1],5,10.5,2,.5,0x8a8a90,0x6a6a70)}
  deRand(R,40,9.6,11.4,(x,z)=>z>3&&Math.abs(x)<6)}

/* ---------- Fachwerkstraße mit Bäckerei: Gasse mit Kopfsteinpflaster, Fachwerkhäuser, Bäckerei mit Brezeln, Café, Brunnen ---------- */
function ortFachwerk(){const R=rahmen('Fachwerkstraße mit Bäckerei'),g=R.g;
  R.sch(0,0,13.6,0xb8b0a0,.06);dePflaster(R,0,-1,6.4,26);
  /* Häuser links (Vorderseite zur Gasse) */
  const H=[[-7.4,-8.6,5,4.6,5.6,{wand:0xf4ead2,balken:0x5a3a22,dach:0xb8442e}],[-7.4,-2.6,5,4.6,6.2,{wand:0xf2e0b8,balken:0x6a4226,dach:0x9a3a2a,tuer:0x3a6a4a}],[-7.6,3.6,5,4.4,5.4,{wand:0xf6f0e0,balken:0x4a2e1a,dach:0xa84a32}],
    [7.4,-8.6,5,4.6,6,{wand:0xe8d8c0,balken:0x5a3a22,dach:0x8a3a2a}],[7.4,-2.6,5,4.6,5.4,{wand:0xf4ead2,balken:0x7a4a2a,dach:0xb8442e,tuer:0x3a4a7a}],[7.6,3.6,5,4.4,5.8,{wand:0xf2e8d0,balken:0x5a3a22,dach:0x9a4a32}]];
  H.forEach((h,i)=>{const rot=h[0]<0?Math.PI/2:-Math.PI/2,o=Object.assign({rot},h[5]),f=fachwerk(g,h[0],h[1],h[2],h[3],h[4],o);R.kasten(h[0],h[1],h[3]+.3,h[2]+.4);if(i===1)rauch(f,h[2]*.28,h[4]+3.4,-h[3]*.18)});
  /* Bäckerei (linkes Haus Mitte): Ladentheke vor dem Haus, Brot und Brezeln, Brezel aus Gold als Zeichen */
  {const B=grp(-4.3,0,-2.6,g);box(1,1,3.4,0x9a6a3a,0,.5,0,B,true);box(1.2,.1,3.6,0xc89a5a,0,1.04,0,B);[-1.2,-.4,.4,1.2].forEach((z,i)=>{if(i%2)deBrezel(B,0,1.12,z,.8);else{sph(.28,0xb8783a,0,1.25,z,B,1.4,.7,.8);sph(.22,0xc8884a,.1,1.2,z+.2,B,1,.6,1)}});
    [-1.6,1.6].forEach(z=>cyl(.06,2.6,0x5a3a22,-.2,1.3,z,B));box(1.6,.12,4.2,0xd8302a,0,2.65,0,B);for(let i=0;i<6;i++)box(.04,.4,.7,i%2?0xf6f2ea:0xd8302a,.8,2.4,-1.75+i*.7,B);R.kasten(-4.3,-2.6,1.2,3.6)}
  {const a=grp(-4.9,0,.6,g);box(1.4,.08,.08,0x2a2a2e,.7,4.2,0,a);const z=grp(1.2,3.75,0,a);deBrezel(z,0,0,0,1.4,true,0xe8b840);bewegt(z,t=>{z.rotation.x=Math.sin(t*1.4)*.12})}
  const bk=euR(R,-5.4,-2.2,Math.PI/2,1,{schuerze:1,hut:'muetze',hutf:0xf6f2ea,j:0xf6f2ea});armSchwung(bk,'ar',1.2,.3,2,0);
  [[-2.4,-1.6,-Math.PI/2,2],[-2.2,0,-Math.PI/2,5,{s:1}],[-2.6,1.6,-Math.PI/2,4]].forEach(p=>euR(R,p[0],p[1],p[2],p[3],p[4]));
  /* Café vor dem rechten Haus: Tische, Stühle, Leute mit Kaffee und Kuchen */
  [[4,-1.4],[4,1.8]].forEach((p,k)=>{const t=tischL(g,p[0],p[1],1.2,1.2,0xf2f2ee);cyl(.1,.12,0xf2f2ee,.2,1.08,.1,t);deTorte(t,-.2,1.02,-.2,.45);cyl(.1,.12,0xf2f2ee,-.25,1.08,.3,t);R.kasten(p[0],p[1],1.3,1.3);
    [[-.9,0,Math.PI/2],[.9,0,-Math.PI/2]].forEach((q,j)=>{const m=euR(R,p[0]+q[0],p[1]+q[1],q[2],6+k*2+j,{sitzt:1,y:.67});deStuhl(g,p[0]+q[0],p[1]+q[1],q[2],0xf2f2ee);R.k(p[0]+q[0],p[1]+q[1],.5);if(j===0)armSchwung(m,'ar',1.2,.25,1.2,k)})});
  {const s=grp(5.6,0,.2,g);box(.1,.5,2.6,0xd8302a,0,3.2,0,s);for(let i=0;i<5;i++)box(1.2,.04,.52,i%2?0xf6f2ea:0xd8302a,-.55,2.95-0.02,-1.04+i*.52,s)}
  /* Platz am Ende der Gasse: Brunnen, Linde, spielende Kinder */
  brunnenM(g,0,-10.4,.9);R.k(0,-10.4,1.4);
  const k1=euR(R,-2.2,-7.6,.3,3,{s:1});armSchwung(k1,'ar',.6,.6,5,0);armSchwung(k1,'al',.6,.6,5,3);
  {const ball=grp(0,0,-7.4,g);sph(.25,0xd8302a,0,0,0,ball);bewegt(ball,t=>{const u=Math.sin(t*2.4);ball.position.set(-.4+u*1.4,.3+Math.abs(Math.cos(t*2.4))*.9,-7.4)})}
  const k2=euR(R,1.6,-7.2,-1.9,10,{s:1});armSchwung(k2,'al',.6,.6,5,1);
  {const lu=grp(2.6,0,-8.6,g);cyl(.012,2.2,0xf2f2ee,0,2.4,0,lu);const b=sph(.38,0xf2c230,0,3.6,0,lu,1,1.2,1);bewegt(lu,t=>{lu.rotation.z=Math.sin(t*1.3)*.15})}
  euR(R,3,-8.4,-1.2,11,{s:1}).al.rotation.x=-2.6;
  /* Spaziergängerin geht die Gasse auf und ab */
  euLaeufer(R,[[-1.2,8],[-1.2,-6],[1.2,-6],[1.2,8]],1.1,0,heuteO(12,{korb:1}));
  /* Katze auf der Fensterbank, Fahrrad an der Wand, Blumenkübel */
  {const k=katzeM(g,0xe0a050);k.position.set(5,1.05,-8.6);k.rotation.y=Math.PI;k.scale.setScalar(1.1);leben(k)}
  euFahrrad(4.8,-4.8,Math.PI/2,0x3a6ac8,g);R.kasten(4.8,-4.8,.5,1.3);
  [[-4.4,5.6],[4.4,5.6],[-4.4,-6],[4.4,-6.2]].forEach(p=>{cyl(.5,.6,0x9a5a30,p[0],.3,p[1],g,true);for(let i=0;i<5;i++)R.i('sph',p[0]+Math.cos(i*1.3)*.25,.75,p[1]+Math.sin(i*1.3)*.25,.18,.16,.18,BLF[i])});[[-4.4,5.6],[4.4,5.6],[-4.4,-6],[4.4,-6.2]].forEach(p=>R.k(p[0],p[1],.6));
  {const q=R.P(0,-4);flieger(q[0],q[1],4,9,1,.5,0x8a8a90,0x6a6a70)}
  deRand(R,44,11.6,13.4)}

/* ---------- Rheinufer mit Burg und Ausflugsschiff: Promenade, Anleger, Burg auf dem Felsen, Weinberg, Schiff fährt auf dem Rhein ---------- */
function ortRheinufer(){const R=rahmen('Rheinufer mit Burg und Ausflugsschiff'),g=R.g;
  const land=(x,z)=>{const p=R.P(x,z);return !imSee(p[0],p[1],1.2)};
  R.sch(4,4,10,0xc8bc98,.06);
  /* Burg auf einem Felsen (hinten rechts) */
  {const B=grp(8,0,-3,g);sph(1,0x8a8478,0,0,0,B,5.4,3.2,4.6);sph(1,0x6a9a4a,0,.2,0,B,5.6,3,4.8).scale.y=2.6;
    const W=grp(0,3,0,B);box(6.4,2.2,5,0xd8ccb0,0,1.1,0,W,true);for(let i=0;i<8;i++){box(.5,.5,.4,0xd8ccb0,-2.9+i*.83,2.45,2.5,W);box(.5,.5,.4,0xd8ccb0,-2.9+i*.83,2.45,-2.5,W)}
    box(2.4,5.4,2.4,0xe2d8bc,-1.2,2.7,-.6,W,true);cone(1.9,2.4,0xb8442e,-1.2,6.6,-.6,W).rotation.y=Math.PI/4;[1.6,2.6,3.8].forEach(y=>box(.4,.6,.1,0x3a3a4a,-1.2,y,.62,W));
    [[2.8,2.2],[2.8,-2.2],[-3,2.2]].forEach(p=>{cyl(.9,3.6,0xe2d8bc,p[0],1.8,p[1],W,true);cone(1.1,1.8,0xb8442e,p[0],4.5,p[1],W)});box(1.2,1.6,.2,0x5a3a22,1,.8,2.55,W);
    const f=grp(-1.2,7.8,-.6,W);cyl(.04,1.6,0xd8dce0,0,.4,0,f);const ft=grp(0,1,0,f);euTuch(ft,'de',1,.6);bewegt(ft,t=>{ft.rotation.y=Math.sin(t*2)*.3});for(let i=0;i<9;i++)box(1.5,.6,.34,i%2?0xb8b0a0:0xa8a090,1,-.2-i*.33,2.8+i*.32,W);R.kasten(8,-3,9.6,7.8);R.kasten(9,1.5,1.7,1.6)}
  /* Weinberg am Hang rechts */
  for(let i=0;i<4;i++)for(let j=0;j<9;j++){const x=10.4+i*1.5,z=2.4+j*.95;if(!land(x,z)||x*x+z*z>14.6*14.6)continue;if(j%2===0)R.i('cyl',x,.75,z,.05,1.5,.05,0x8a6a4a);R.i('sph',x,.85,z,.28,.42,.62,j%2?0x5a9a3a:0x4a8a34);R.i('sph',x-.24,.62,z+.2,.12,.18,.12,0x5a2a6a);R.i('sph',x+.24,.6,z-.2,.12,.18,.12,0x5a2a6a)}R.kasten(12.7,5.4,5.6,7);
  /* Anleger: Steg ins Wasser mit Geländer, Häuschen, Wartende */
  const sa=R.P(-1,-1),sb=R.P(-5.05,-4.66);steg(sa[0],sa[1],sb[0],sb[1],2.6);
  {const h=grp(1.6,0,1.2,g);box(2,2.2,1.6,0xf2f2ee,0,1.1,0,h,true);box(2.4,.2,2,0x2a68b8,0,2.3,0,h);box(1.2,.7,.1,0x9ac8e0,0,1.4,.82,h);R.kasten(1.6,1.2,2.1,1.7)}
  [[-2.4,-.2,-2.3,1,{koffer:2}],[-1,1.4,-2.4,2,{}],[-3.4,1.2,-2,7,{s:1}],[3.4,2.6,-1.6,4,{karte:1}]].forEach((p,i)=>{const m=euR(R,p[0],p[1],p[2],p[3],p[4]);if(i===2)armSchwung(m,'ar',2.6,.4,4,0)});
  /* Promenade: Bänke mit Leuten, Laternen */
  [[5,9,Math.PI],[-6,7.6,Math.PI*.9]].forEach((p,k)=>{const q=R.P(p[0],p[1]);mbank(q[0],q[1],p[2]+R.ry);euFig(p[0]-.5,p[1]-.1,p[2],heuteO(5+k*3,{sitzt:1,y:.67}),g);euFig(p[0]+.6,p[1]-.1,p[2],heuteO(6+k*3,{sitzt:1,y:.67,s:k?1:1.3}),g)});
  [[2,6],[8,7],[-4,5]].forEach(p=>{const q=R.P(p[0],p[1]);mlaterne(q[0],q[1])});
  /* Angler mit Rute am Ufer, Kind füttert Enten */
  const an=euR(R,-10,2,-2.33,9,{hut:'hut',hutf:0x6a7a4a,sitzt:1,y:.42});R.k(-10,2,.6);hocker(g,-10,2,.4);an.ar.rotation.x=-1.15;an.al.rotation.x=-1.15;an.ar.rotation.z=-.35;an.al.rotation.z=.35;
  {const ru=grp(0,1.3,.75,an.g),st=cyl(.03,3.6,0x6a4a2a,0,.9,1.28,ru);st.rotation.x=.96;cyl(.012,2.7,0xf2f2ee,0,.55,2.75,ru);sph(.1,0xd8302a,0,-.8,2.75,ru);bewegt(ru,t=>{ru.rotation.x=Math.sin(t*.8)*.02})}
  const ki=euR(R,-6.2,-1,-2.6,3,{s:1});armSchwung(ki,'ar',1.6,.4,3,0);
  {const q=R.P(-9,-1.6);for(let i=0;i<3;i++){const e=ente(scene);e.scale.setScalar(1.1);fahren(e,bahn(Array.from({length:16},(_,j)=>{const a=j/16*6.283+i*2.094;return[q[0]+Math.cos(a)*1.5,q[1]+Math.sin(a)*1.5]})),.45,0)}}
  /* Ausflugsschiff fährt auf dem Rhein hin und her */
  {/* nur zwischen den beiden Bruecken, etwas zur Westseite versetzt */const S0=WL[1].s.filter(p=>p[1]<53&&p[1]>-8&&p[0]>12),S=S0.map((p,i)=>{const a=S0[Math.max(0,i-1)],b=S0[Math.min(S0.length-1,i+1)],dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz)||1,v=dz<0?1:-1;return[p[0]+v*dz/L*1.2,p[1]-v*dx/L*1.2]});if(S.length>4){const sch=grp(0,0,0);box(7.4,1,2.3,0xf6f6f2,0,.45,0,sch,true);box(7.5,.25,2.36,0x2a68b8,0,.75,0,sch);cone(1.15,1.4,0xf6f6f2,4.2,.45,0,sch).rotation.z=-Math.PI/2;box(4.6,1.1,2,0xf2f2ee,-.6,1.5,0,sch);for(let i=0;i<5;i++)box(.6,.5,2.02,0x2a3a4a,-2.4+i*.9,1.6,0,sch);box(5,.12,2.2,0xd8302a,-.6,2.12,0,sch);
    for(let i=0;i<4;i++)mfig(-2.4+i*1.2,(i%2?.6:-.6),Math.PI/2,heuteO(i+20,{s:.8,y:2.15}),sch);const f=grp(-3.6,2.2,0,sch);cyl(.03,1.2,0xd8dce0,0,.6,0,f);const ft=grp(0,1.1,0,f);euTuch(ft,'de',.6,.36);
    fahren(sch,pendel(S,0),1.6,0)}}
  {const q=R.P(-6,-6);flieger(q[0],q[1],6,8,3,.4,0xf4f4f4,0x9aa0a6)}
  deRand(R,40,11,14.2,(x,z)=>!land(x,z))}

/* ---------- Schwarzwaldhaus mit Kuckucksuhr: Hof mit großem Walmdach, Balkon mit Blumen, riesige Kuckucksuhr, Uhrmacherin, Wasserrad, Kirschtorte ---------- */
function ortSchwarzwaldhaus(){const R=rahmen('Schwarzwaldhaus mit Kuckucksuhr'),g=R.g,HO=0x6a4226,HD=0x4a2e1a;
  R.sch(0,0,11.6,0x8fb860,.06);R.sch(0,2.5,6,0xc8b890,.07);
  /* Haus: unten weiß mit offener Stube (rechts zum Hineingehen), oben dunkles Holz mit Balkon, tiefes Dach */
  {const H=grp(0,0,-5,g),W=0xf2ece0;box(10,.12,7,0xa87a4a,0,.06,0,H);
    box(10,3.6,.3,W,0,1.8,-3.35,H,true);[-1,1].forEach(s=>box(.3,3.6,7,W,s*4.85,1.8,0,H,true));box(4.6,3.6,.3,W,-2.7,1.8,3.35,H,true);box(.3,3.6,6.4,W,-.4,1.8,0,H);box(.35,3.6,.35,HD,4.8,1.8,3.35,H);box(5.2,.35,.35,HD,2.3,3.4,3.35,H);
    box(10.1,2.2,7.1,HO,0,4.7,0,H,true);for(let i=0;i<11;i++)box(.08,2.2,7.16,HD,-4.9+i*.98,4.7,0,H);
    for(let i=0;i<8;i++)box(9.9,.5,7*(1-(i+.6)/8),HO,0,6.05+i*.45,0,H);
    [-1,1].forEach(s=>{const r=box(11.8,.3,6.5,0x5a3a2a,0,7.55,s*2.2,H,true);r.rotation.x=s*.8});box(11.9,.25,.5,0x4a2e20,0,9.85,0,H);
    box(1.4,2.7,.12,HD,-2.6,1.35,3.56,H);sph(.07,0xc8a040,-2.1,1.4,3.66,H);[-4.1,-1.2].forEach(x=>{box(.8,1,.1,0xcfe6f0,x,2,3.56,H);box(.06,1,.14,W,x,2,3.56,H);[-.55,.55].forEach(d=>box(.24,1.1,.08,0x2a6a3a,x+d,2,3.6,H))});
    /* Balkon mit Geranien */
    box(9.8,.15,1,HD,0,3.7,4,H);box(9.8,.7,.1,HO,0,4.1,4.46,H);for(let i=0;i<19;i++)R.i('sph',-4.5+i*.5,4.55,-.55,.24,.22,.22,i%3?0xd8202a:0x3f8a3a);[-3,0,3].forEach(x=>box(.9,.8,.1,0xcfe6f0,x,4.9,3.57,H));
    /* Stube: Kachelofen mit Ofenbank, Esstisch mit Eckbank, Uhren an der Wand */
    box(1.5,2.4,1.5,0x3a8a6a,3.9,1.2,-2.3,H,true);for(let i=0;i<4;i++)for(let j=0;j<3;j++)box(.42,.42,.04,0x5aaa8a,3.4+j*.5,.5+i*.52,-1.54,H);box(1.7,.2,1.7,0x2a6a50,3.9,2.45,-2.3,H);box(.7,.15,1.8,0x9a6a3a,2.75,.55,-2.3,H);
    tischL(H,1.4,-1.6,1.5,1.1,0x9a6a3a);deBrezel(H,1.2,1.06,-1.6,.8);cyl(.1,.3,0x4a7ac0,1.8,1.15,-1.5,H);box(1.8,.15,.6,0x9a6a3a,1.2,.55,-2.7,H);
    [.4,1.4,2.4].forEach((x,i)=>{box(.5,.6,.2,[0x8a5a32,0x5a3a22,0x9a6a3a][i],x,2.5,-3.1,H);const d1=box(.45,.06,.3,HD,x-.15,2.88,-3.1,H),d2=box(.45,.06,.3,HD,x+.15,2.88,-3.1,H);d1.rotation.z=.6;d2.rotation.z=-.6;cyl(.17,.03,0xf6f0e0,x,2.5,-2.98,H).rotation.x=Math.PI/2;const P=grp(x,2.2,-3.05,H);box(.02,.5,.02,0xc8a040,0,-.25,0,P);sph(.07,0xc8a040,0,-.5,0,P);bewegt(P,t=>{P.rotation.z=Math.sin(t*4+i)*.35})});
    box(2,.03,1.4,0xb8343a,2.4,.14,1,H);
    rauch(H,2.4,10.4,-1);R.kasten(-2.7,-5,4.9,7.3);R.kasten(0,-8.35,10.2,.5);R.kasten(4.85,-5,.5,7.2);R.kasten(1.4,-6.9,2,2.2);R.kasten(3.6,-7.3,2.2,1.6)}
  const ob=euR(R,3.2,-4.6,-.9,5,{schuerze:1});armSchwung(ob,'ar',1.1,.3,2,1);
  /* riesige Kuckucksuhr auf einem Pfosten: Pendel, Zeiger, Kuckuck kommt heraus */
  {const U=grp(-7.2,0,2,g);U.rotation.y=.5;cyl(.2,2.4,HD,0,1.2,0,U,true);const K=grp(0,2.4,0,U);box(2,2.2,.8,HO,0,1.1,0,K,true);[-1,1].forEach(s=>{const d=box(1.5,.15,1.1,0x3a2a1a,s*.55,2.45,0,K);d.rotation.z=s*-.6});
    for(let i=0;i<7;i++)sph(.13,0x3a6a2a,-.9+i*.3,2.25,.45,K);sph(.2,0x5a3a22,0,2.55,.45,K);
    cyl(.68,.08,0xf6f0e0,0,1.1,.42,K).rotation.x=Math.PI/2;for(let i=0;i<12;i++){const a=i/12*6.283;box(.05,.12,.03,0x1a1a1a,Math.sin(a)*.58,1.1+Math.cos(a)*.58,.47,K)}
    const z1=grp(0,1.1,.49,K),z2=grp(0,1.1,.5,K);box(.05,.4,.02,0x1a1a1a,0,.2,0,z1);box(.04,.55,.02,0x1a1a1a,0,.27,0,z2);
    const tuer=grp(-.3,1.95,.41,K);box(.5,.4,.04,0x5a3a22,.25,0,0,tuer);const kv=grp(0,1.95,.2,K);sph(.14,0x8a5a2a,0,0,0,kv);cone(.05,.16,0xe8a030,0,0,.16,kv).rotation.x=Math.PI/2;
    const P=grp(0,0,.3,K);box(.03,1.4,.03,0xc8a040,0,-.7,0,P);cyl(.18,.05,0xc8a040,0,-1.45,.0,P).rotation.x=Math.PI/2;
    [-.4,.4].forEach((x,i)=>{box(.02,1.1+i*.3,.02,0xc8a040,x,-.55-i*.15,.2,K);const zp=cone(.13,.5,0x6a4226,x,-1.25-i*.3,.2,K);zp.rotation.x=Math.PI});
    bewegt(K,t=>{P.rotation.z=Math.sin(t*3.2)*.35;z1.rotation.z=-t*.05;z2.rotation.z=-t*.6;const f=Math.max(0,Math.sin(t*.9))>.92?1:0;kv.position.z=.2+f*.5;tuer.rotation.y=-f*1.6});R.k(-7.2,2,1)}
  /* Uhrmacherin an der Werkbank, kleine Uhren im Regal, Kinder schauen zu */
  {const W=grp(-6.2,0,-2.6,g);W.rotation.y=.4;box(2.6,.12,1,0x9a6a3a,0,.95,0,W,true);[[-1.2,-.4],[1.2,-.4],[-1.2,.4],[1.2,.4]].forEach(p=>box(.1,.95,.1,HD,p[0],.47,p[1],W));box(2.6,1.6,.3,HO,0,1.9,-.6,W);for(let i=0;i<5;i++){box(.36,.42,.22,[0x6a4226,0x8a5a32,0x5a3a22][i%3],-1+i*.5,1.9,-.38,W);cyl(.12,.03,0xf6f0e0,-1+i*.5,1.92,-.26,W).rotation.x=Math.PI/2}
    box(.4,.3,.3,HO,-.4,1.15,.1,W);R.kasten(-6.2,-2.6,2.8,1.4,.4)}
  const uh=euR(R,-5.8,-1.2,Math.PI+.4,1,{schuerze:1});armSchwung(uh,'ar',1.3,.2,5,0);
  euR(R,-4,-.6,-1.6,3,{s:1});euR(R,-4.2,.8,-1.9,10,{s:1}).al.rotation.x=-1.8;
  /* Tisch mit Kirschtorte, zwei essen */
  {const t=tischL(g,4.6,2.6,1.8,1.2,0x9a6a3a);deTorte(t,0,1.01,0,.8);cyl(.14,.05,0xf2f2ee,-.6,1.04,.3,t);cyl(.14,.05,0xf2f2ee,.6,1.04,-.3,t);R.kasten(4.6,2.6,1.9,1.3);
    const a=euR(R,3.4,2.6,Math.PI/2,5,{sitzt:1,y:.67});armSchwung(a,'ar',1.3,.3,2,0);const b=euR(R,5.8,2.6,-Math.PI/2,6,{sitzt:1,y:.67});[[3.4,1],[5.8,-1]].forEach(q=>{deStuhl(g,q[0],2.6,q[1]*Math.PI/2,0x9a6a3a);R.k(q[0],2.6,.5)});armSchwung(b,'ar',1.3,.3,2,1.4)}
  /* Wasserrad an einer Holzrinne */
  {const M=grp(8.4,0,-3,g);M.rotation.y=-.3;box(.6,.4,5,0x8a5a32,0,3.2,1.6,M);[0,2,4].forEach(z=>[-.3,.3].forEach(x=>cyl(.08,3,HD,x,1.5,-.4+z,M)));mesh(gBox,0x5ab0d8,0,3.42,1.6,.45,.05,4.9,M);
    const rad=grp(0,1.6,-1.4,M);for(let i=0;i<8;i++){const sp=box(.1,3,.12,0x7a4a28,0,0,0,rad);sp.rotation.x=i/8*Math.PI;box(.7,.5,.08,0x8a5a32,0,1.4*Math.cos(i/4*Math.PI),1.4*Math.sin(i/4*Math.PI),rad)}const ri=new THREE.Mesh(new THREE.TorusGeometry(1.45,.08,4,16),mat(0x6a4226));ri.rotation.y=Math.PI/2;rad.add(ri);bewegt(rad,t=>{rad.rotation.x=t*.9});
    wasserRund(...R.P(8.6,-4.8),1.4,WASSER,0);R.kasten(8.4,-3,1.6,5.4,-.3)}
  /* Holzstapel, Tannen, Kuh auf der Wiese */
  {const p=R.P(4,-10);holzstapel(p[0],p[1],R.ry)}R.k(4,-10,1.4);
  [[-9,-7,1.1],[9.4,-8.4,1.2],[-10.6,-1.4,1],[10,4,.9]].forEach(p=>{const q=R.P(p[0],p[1]);baum(q[0],q[1],2,p[2])});
  euTier(R,kuhM,8.2,6.4,2.4,1,1.2);
  {const q=R.P(0,-6);flieger(q[0],q[1],7,11,2,.35,0x2a2a2a,0x3a3a3a)}
  deRand(R,40,10.4,12,(x,z)=>z<-1&&Math.abs(x)<6)}

/* ---------- Picknickplatz am Rhein: karierte Decken, Körbe mit Brotzeit, Familien, Drachen steigt, Kinder spielen Ball, Hund ---------- */
function ortPicknick(){const R=rahmen('Picknickplatz am Rhein'),g=R.g;
  R.sch(0,0,9.6,0x8fc060,.05);
  /* große Eiche hinten */
  {const q=R.P(0,-7.4);baum(q[0],q[1],0,1.3)}
  /* drei Decken mit Karomuster und Essen */
  const D=[[-4,-1.6,.3,0xd8302a],[3.6,-2.2,-.4,0x2a68b8],[-1.2,-5.2,.1,0x3a9a5a]];
  D.forEach((d,k)=>{const G=grp(d[0],0,d[1],g);G.rotation.y=d[2];box(3,.04,2.4,0xf6f2ea,0,.06,0,G);for(let i=0;i<6;i++)for(let j=0;j<5;j++)if((i+j)%2)box(.5,.045,.48,d[3],-1.25+i*.5,.07,-.96+j*.48,G);
    korbS(G,.9,.08,-.6,0xd8302a,.7);sph(.26,0xb8783a,-.4,.22,.2,G,1.6,.7,.8);box(.4,.2,.3,0xf2d060,.2,.17,.5,G);[0,1,2].forEach(i=>sph(.12,i%2?0xd8302a:0x8ac030,-.9+i*.25,.17,-.5,G));cyl(.1,.4,0xe89a2a,.9,.28,.6,G);cyl(.1,.4,0xf2f2ee,1.1,.28,.4,G);deBrezel(G,-.2,.12,-.6,.7)});
  [[-5.2,-1,Math.PI/2+.3,1],[-3,-.6,-Math.PI/2+.3,2],[-4.2,-2.8,.3,7,{s:1}],[2.6,-1.4,Math.PI/2-.4,4],[4.6,-2.8,-Math.PI/2-.4,5],[-2.2,-5.4,Math.PI/2,6],[-.2,-4.8,-Math.PI/2,8,{s:1}]].forEach((p,i)=>{const m=euR(R,p[0],p[1],p[2],p[3],Object.assign({sitzt:1},p[4]||{}));if(i%2===0)armSchwung(m,'ar',1.4,.3,1.8,i)});
  /* Kind lässt einen Drachen steigen */
  {const k=euR(R,5.6,2.6,Math.PI*.8,3,{s:1});k.ar.rotation.x=-2.4;const D=grp(5.6,0,2.6,g);const dr=grp(0,9,-6,D);const fl=grp(0,0,0,dr);box(1.2,1.6,.05,0xf2c230,0,0,0,fl).rotation.z=Math.PI/4;box(.04,1.8,.06,0xd8302a,0,0,.03,fl);for(let i=0;i<5;i++)box(.2,.12,.04,BLF[i],0,-1.2-i*.4,0,fl);
    const sn=box(.02,1,.02,0xf2f2ee,0,0,0,D);bewegt(D,t=>{dr.position.set(Math.sin(t*.6)*1.5,8.6+Math.sin(t*.9)*.8,-6);fl.rotation.z=Math.sin(t*1.3)*.3;const dx=dr.position.x,dy=dr.position.y-2.4,dz=dr.position.z,L=Math.hypot(dx,dy,dz);sn.scale.y=L;sn.position.set(dx/2,2.4+dy/2,dz/2);sn.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),new THREE.Vector3(dx/L,dy/L,dz/L))})}
  /* zwei Kinder werfen sich einen Ball zu */
  {const a=euR(R,-6,4.4,Math.PI/2,9,{s:1}),b=euR(R,-1.6,4.6,-Math.PI/2,11,{s:1});armSchwung(a,'ar',1.6,.8,2.4,0);armSchwung(b,'ar',1.6,.8,2.4,3.14);const ball=grp(0,0,0,g);sph(.25,0xf2f2ee,0,0,0,ball);sph(.26,0x2a68b8,0,0,0,ball,1,.3,1);bewegt(ball,t=>{const u=(Math.sin(t*1.2)+1)/2;ball.position.set(-5.4+u*3.2,1.8+Math.sin(u*Math.PI)*1.6,4.5)})}
  /* Hund läuft eine Runde */
  {const w=grp(0,0,0,g),h=hundM(w);h.scale.setScalar(1.1);const B=bahn([[-6,6.6],[-2,7.4],[2,7],[6,5.4],[7,1],[4,6.8],[-4,7.6]]);bewegt(w,t=>{const p=B.at(t*2.2);w.position.set(p[0],0,p[1]);w.rotation.y=Math.atan2(-p[3],p[2]);if(h.userData.anim)h.userData.anim(t)})}
  /* Bank, Mülleimer, Fahrräder abgestellt */
  {const q=R.P(7.4,-4.6);mbank(q[0],q[1],R.ry-1.2)}{const m=grp(6.6,0,-6.4,g);cyl(.35,1,0x3a7a4a,0,.5,0,m,true);R.k(6.6,-6.4,.45)}
  euFahrrad(-7.4,-5,.8,0xd8302a,g);euFahrrad(-7.8,-4.2,.8,0x2a68b8,g);R.kasten(-7.6,-4.6,1.6,2,.8);
  for(let i=0;i<4;i++){const q=R.P(-5+i*3,-8.6);falter(q[0],q[1],2,1.4,i,BLF[i])}
  deRand(R,46,8.6,10.2)}

/* ---------- Europa-Reisebüro: Pavillon mit Glas, Beraterin am Tisch, Globus dreht sich, große Europakarte am Boden, Postkartenständer ---------- */
function ortReisebuero(){const R=rahmen('Europa-Reisebüro'),g=R.g;
  R.sch(0,0,9.6,0xd8d0c0,.06);
  /* Pavillon hinten: Dach auf Säulen, Glas an drei Seiten */
  {const P=grp(0,0,-5.4,g);box(9,.25,4.6,0xe8e4dc,0,.12,0,P);box(9.6,.35,5.2,0x2a3a98,0,3.6,0,P);cyl(1.25,.14,0x2a3a98,0,4.7,2.2,P,true).rotation.x=Math.PI/2;for(let i=0;i<12;i++){const a=i/12*6.283;sph(.13,0xf2c230,Math.cos(a)*.95,4.7+Math.sin(a)*.95,2.3,P)}
    [[-4.3,-2.1],[4.3,-2.1],[-4.3,2.1],[4.3,2.1]].forEach(p=>cyl(.15,3.4,0xd8dce0,p[0],1.8,p[1],P,true));glas(8.6,3.2,.1,0,1.85,-2.1,P);glas(.1,3.2,4.2,-4.3,1.85,0,P);glas(.1,3.2,4.2,4.3,1.85,0,P);
    /* Beratungstisch mit Bildschirm und Prospekten */
    box(3,.1,1.2,0xf2f2ee,1.4,1,-.6,P,true);[[0,-1.1],[2.8,-1.1],[0,-.1],[2.8,-.1]].forEach(p=>box(.08,1,.08,0x8a8a90,p[0],.5,p[1],P));box(.9,.6,.06,0x2a2a2e,1.6,1.4,-.95,P);box(.8,.5,.02,0x5ab0d8,1.6,1.4,-.91,P);
    for(let i=0;i<4;i++)box(.4,.02,.55,[0xd8302a,0xf2c230,0x2a68b8,0x3a9a5a][i],.4+i*.5,1.06,-.3,P);
    R.k(-3,-6.5,.7);const pr=grp(-3.2,0,-1.2,P);box(.9,1.8,.3,0xd8dce0,0,.9,0,pr);for(let i=0;i<3;i++)for(let j=0;j<2;j++)box(.36,.46,.03,[0xd8302a,0x2a68b8,0x3a9a5a,0xf2c230,0x8a4ab0,0xe8862a][(i*2+j)%6],-.2+j*.4,.5+i*.55,.17,pr);
    R.kasten(0,-7.4,9.2,.6);R.kasten(-4.3,-5.4,.6,4.6);R.kasten(4.3,-5.4,.6,4.6);R.kasten(1.4,-6,3.2,1.4)}
  const be=euR(R,1.4,-7.1,0,1,{sitzt:1,y:.67,j:0x2a3a98});deStuhl(g,1.4,-7.1,0,0x3a5a7a);armSchwung(be,'ar',1.3,.3,2,0);
  euR(R,.8,-4.6,Math.PI,2,{koffer:5});euR(R,2.2,-4.8,Math.PI,3,{});
  /* Globus auf einem Ständer, dreht sich */
  {const G=grp(-2.6,0,-4.2,g);cyl(.5,.15,0x6a4226,0,.08,0,G,true);cyl(.08,1,0x6a4226,0,.6,0,G);const k=grp(0,1.9,0,G);k.rotation.z=.4;sph(.8,0x2a7ab8,0,0,0,k);[[.3,.4,0,.5],[-.4,.1,.5,.4],[.1,-.3,-.6,.35],[.6,0,-.3,.3]].forEach(p=>{const n=Math.hypot(p[0],p[1],p[2])||1;sph(p[3],0x5aa04a,p[0]/n*.62,p[1]/n*.62,p[2]/n*.62,k)});const ri=new THREE.Mesh(new THREE.TorusGeometry(.92,.04,4,16),mat(0xc8a040));G.add(ri);ri.position.y=1.9;ri.rotation.z=.4;bewegt(k,t=>{k.rotation.y=t*.5});R.k(-2.6,-4.2,.7)}
  /* große Europakarte am Boden: Meer, Land, Stecknadeln; Kinder laufen darauf */
  {const M=grp(0,0,1.4,g);box(8,.04,5,0x4a9ad0,0,.09,0,M);const L=0x9ac86a,L2=0xc8d890;
    [[-.4,-.2,3,1.8,0,L],[-2.6,1.6,1.4,1.2,.2,L2],[-1.5,.7,1.6,1.2,0,L],[.6,1.6,.5,1.8,-.6,L2],[1.9,1.6,1,.7,0,L],[-.6,-2,1,1.6,.4,L],[-2.5,-1.3,.8,1.2,0,L2],[1.5,-.6,1.8,1.4,0,L2],[2.8,.4,1.4,2.4,0,L]].forEach(p=>{const b=box(p[2],.05,p[3],p[5],p[0],.12,p[1],M);b.rotation.y=p[4]});
    [[-.4,-.2,0xd8302a],[-1.5,.6,0x2a68b8],[.7,1.8,0x3a9a5a],[-2.5,1.6,0xf2c230],[-.6,-2.1,0x8a4ab0],[2,1.6,0xe8862a]].forEach(p=>{cyl(.03,.5,0xd8dce0,p[0],.37,p[1],M);sph(.1,p[2],p[0],.66,p[1],M)})}
  euLaeufer(R,[[-3,3.4],[0,0],[3,2.6],[1,3.6]],1,0,heuteO(4,{s:1}));
  const kz=euR(R,-3.8,-.4,.8,7,{s:1});kz.ar.rotation.x=-1.7;
  /* Postkartenständer dreht sich */
  {const S=grp(5.6,0,-1.6,g);cyl(.06,2,0x8a8a90,0,1,0,S,true);const d=grp(0,0,0,S);for(let i=0;i<4;i++){const a=i/4*6.283;for(let j=0;j<3;j++)box(.36,.26,.02,[0xf2c230,0x5ab0d8,0xd8302a,0x3a9a5a,0xf27aa0][(i+j)%5],Math.cos(a)*.22,.9+j*.34,Math.sin(a)*.22,d).rotation.y=-a+Math.PI/2}bewegt(d,t=>{d.rotation.y=t*.4});R.k(5.6,-1.6,.4)}
  euR(R,6.6,-.6,-2.2,9,{karte:1});
  /* Koffer, Rucksäcke, Fahnen, Papierflieger kreist */
  [[-6.4,-1.6,0],[-6,-1.2,1],[-6.6,-.9,3]].forEach((p,i)=>{box(.55,.7+i*.1,.3,EU_KOFFER[p[2]],p[0],.4,p[1],g,true)});R.kasten(-6.3,-1.2,1.2,1.4);
  euFahne(...R.P(-7.6,4.4),'eu',4.4);euFahne(...R.P(7.6,4.4),'de',4.4);
  {const f=grp(0,0,1.4,g),p=grp(2.4,3,0,f);box(.5,.02,.3,0xf6f6f2,0,0,0,p);cone(.15,.4,0xf6f6f2,.35,0,0,p).rotation.z=-Math.PI/2;bewegt(f,t=>{f.rotation.y=t*.7;p.position.y=3+Math.sin(t*1.4)*.4})}
  deRand(R,40,8.6,10)}

function etappeDE(){[ortBrandenburgerTor,ortFachwerk,ortRheinufer,ortSchwarzwaldhaus,ortPicknick,ortReisebuero].forEach(f=>{try{f()}catch(e){console.error('Fehler in '+f.name+':',e)}})}
/* ---------- Teil es.js ---------- */
/* ==================== Gebiet Spanien und Portugal (6 Orte, Kürzel es) ==================== */
/* Lokale Koordinaten je Ort: +z zeigt zum Stichweg (Eingang). Der Streifen |x|<2.5 vom Eingang bis etwa zur Mitte bleibt frei. */
const ES_WEISS=0xf6f2e8,ES_ZIEGEL=0xc8643a,ES_BLAU=0x2a5ab0,ES_HELL=0x6a9ad8,ES_BUNT=[0x1f9aa8,0xe0483a,0xf2c230,0x7a4ab8,0x4aa84a,0xf08a2a,0x2a68c8,0xe86a9a];
/* sparsame Kugel für Blüten, Blätter und Zierrat */
const ES_KUGEL=new THREE.SphereGeometry(1,6,4);
function esK(r,col,x,y,z,par,sx,sy,sz){return mesh(ES_KUGEL,col,x,y,z,r*(sx||1),r*(sy||1),r*(sz||1),par)}
/* Blickrichtung von einer Stelle zu einer anderen */
function esZu(x,z,tx,tz){return Math.atan2(tx-x,tz-z)}
/* instanzierte Kleinteile in einem gedrehten Teil eines Orts */
function esRI(R,x,z,rot){const c=Math.cos(rot||0),s=Math.sin(rot||0);return (k,ox,y,oz,sx,sy,sz,col,ry)=>R.i(k,x+ox*c+oz*s,y,z-ox*s+oz*c,sx,sy,sz,col,(ry||0)+(rot||0))}
/* Stuhl mit Lehne (Lehne bei lokal -z) und sitzende Figur */
function esStuhl(par,x,z,rot,col){const g=grp(x,0,z,par);g.rotation.y=rot||0;col=col||0x2a68b8;box(.95,.1,.85,0xd8b878,0,.58,0,g,true);[-1,1].forEach(s=>{box(.09,.58,.09,col,s*.42,.29,.36,g);box(.09,1.55,.09,col,s*.42,.78,-.38,g)});[1.05,1.4].forEach(y=>box(.85,.14,.06,col,0,y,-.38,g));return g}
function esBeine(m,w){m.bl.rotation.x=-w;m.br.rotation.x=-w*.92;return m}
function esSitz(R,x,z,rot,i,o,col){if(col!==0)esStuhl(R.g,x,z,rot,col);const m=euFig(x,z,rot,heuteO(i,Object.assign({sitzt:1,y:.5},o||{})),R.g);esBeine(m,1.15);R.k(x,z,.62);return m}
/* beide Arme klatschen vor dem Körper */
function esKlatsch(m,v,ph){[['al',1],['ar',-1]].forEach(a=>{const A=m[a[0]];A.rotation.x=-1.35;bewegt(A,t=>{A.rotation.x=-1.35;A.rotation.z=a[1]*(.34+Math.sin(t*v+(ph||0))*.22)})})}
/* dreieckiger Giebelkeil (First entlang x) */
function esKeil(par,w,d,h,col,x,y,z){const p=(a,b,c)=>[a*w/2,b*h,c*d/2],A=p(-1,0,1),B=p(1,0,1),C=p(1,1,0),D=p(-1,1,0),E=p(-1,0,-1),F=p(1,0,-1),T=[A,B,C,A,C,D,F,E,D,F,D,C,B,F,C,E,A,D],G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute([].concat.apply([],T),3));G.computeVertexNormals();const m=new THREE.Mesh(G,mat(col));m.position.set(x,y,z);par.add(m);return m}
/* runder Bogen mit Rahmen: w breit, h bis zum Bogenansatz */
function esBogen(par,x,y,z,w,h,frame,innen,dick){box(w,h,.1,innen,x,y+h/2,z,par);const c=cyl(w/2,.1,innen,x,y+h,z,par);c.rotation.x=Math.PI/2;const t=new THREE.Mesh(new THREE.TorusGeometry(w/2+.08,dick||.16,5,12,Math.PI),mat(frame));t.position.set(x,y+h,z+.04);par.add(t);[-1,1].forEach(s=>box((dick||.16)*2,h,(dick||.16)*2,frame,x+s*(w/2+.08),y+h/2,z+.04,par))}
/* Kletterpflanze an einer Wand: Stamm vom Boden, Blätter überlappen, einzelne Blüten; s = Seite der Wand (1 vorn, -1 hinten) */
function esRanke(par,x,z,h,s){for(let y=.3;y<h;y+=.42){const u=y/h,dx=Math.sin(y*1.7+x)*.22,b=.46-.16*u;esK(b*1.25,[0x3f8a3a,0x4a9a3a,0x358034][Math.round(y*10)%3],x+dx-.2,y,z,par,1,.85,.4);esK(b,0x4f9f40,x+dx+.32,y+.16,z,par,1,.85,.4);if(u>.25)esK(.17,0xd84ab0,x+dx+(y%1>.5?.35:-.3),y+.12,z+s*.17,par,1,1,.6)}cyl(.07,h*.7,0x6a4a30,x,h*.35,z,par)}
/* Balkon mit Gitter und Blumen; Vorderkante zeigt nach +z */
function esBalkon(par,x,y,z,w,k){box(w,.14,1,0xd8ccb8,x,y,z+.5,par,true);box(w,.07,.07,0x2a2a2e,x,y+1,z+.95,par);const n=Math.round(w/.32);for(let i=0;i<=n;i++)box(.04,1,.04,0x2a2a2e,x-w/2+i*w/n,y+.5,z+.95,par);[-1,1].forEach(s=>box(.05,.07,.95,0x2a2a2e,x+s*w/2,y+1,z+.5,par));
  const m=Math.round(w/.5);for(let i=0;i<m;i++){const q=x-w/2+(i+.5)*w/m;esK(.24,0x3f8a3a,q,y+.95,z+1.06,par);esK(.17,[0xe02a3a,0xf27ab0,0xe02a3a,0xffffff][(i+k)%4],q+.05,y+1.12,z+1.14,par);if(i%2)esK(.15,[0xe02a3a,0xf27ab0][(i+k)%2],q,y+.66,z+1.2,par)}}
/* weiß gekalktes Landhaus mit flachem Ziegeldach, farbigem Sockel, Tür und Läden */
function esHaus(R,x,z,w,d,h,rot,o){o=o||{};const g=grp(x,0,z,R.g);g.rotation.y=rot||0;const wa=o.wand||ES_WEISS,so=o.sockel||ES_BLAU,a=.46,dh=(d/2+.5)*Math.tan(a);
  box(w,h,d,wa,0,h/2,0,g,true);box(w+.08,.7,d+.08,so,0,.35,0,g);esKeil(g,w,d,d/2*Math.tan(a),wa,0,h,0);
  [-1,1].forEach(s=>{const r=grp(0,h+d/2*Math.tan(a)+.1,0,g);r.rotation.x=s*a;const l=(d/2+.5)/Math.cos(a);box(w+.8,.2,l,ES_ZIEGEL,0,0,s*l/2,r,true);const n=Math.round((w+.8)/.55);for(let i=0;i<n;i++){const t=cyl(.14,l,i%2?0xd87a4a:0xb8542e,-(w+.8)/2+.28+i*.55,.12,s*l/2,r);t.rotation.x=Math.PI/2}});box(w+.9,.22,.4,0xa84a2a,0,h+d/2*Math.tan(a)+.22,0,g);
  const tx=o.tuerX||0;box(1.5,2.8,.12,o.tuer||ES_BLAU,tx,1.4,d/2+.06,g);box(1.8,.2,.2,so,tx,2.9,d/2+.08,g);sph(.07,0xe8c050,tx+.5,1.4,d/2+.16,g);
  (o.fen||[]).forEach(f=>{box(.9,1.1,.1,0x8ac0d8,f,2.1,d/2+.06,g);box(.07,1.1,.13,wa,f,2.1,d/2+.06,g);[-1,1].forEach(s=>box(.42,1.2,.09,o.tuer||ES_BLAU,f+s*.7,2.1,d/2+.08,g));box(1.1,.25,.35,0xa8643a,f,1.4,d/2+.2,g);[-.35,0,.35].forEach((q,i)=>esK(.17,[0xe02a3a,0xf27ab0,0xffffff][i],f+q,1.63,d/2+.24,g))});
  [-w*.3,w*.3].forEach((f,q)=>{box(.9,1.1,.1,0x8ac0d8,f,2.1,-d/2-.06,g);box(.07,1.1,.13,wa,f,2.1,-d/2-.06,g);[-1,1].forEach(s=>box(.42,1.2,.09,o.tuer||ES_BLAU,f+s*.7,2.1,-d/2-.08,g))});esRanke(g,0,-d/2-.1,h-.4,-1);
  if(o.kamin){box(.7,1.5,.7,wa,w*.3,h+dh*.75,-d*.2,g,true);box(.85,.15,.85,ES_ZIEGEL,w*.3,h+dh*.75+.8,-d*.2,g)}
  R.kasten(x,z,w+.2,d+.2,rot||0);return g}
/* Leiter lehnt in Richtung rot; Figur steht in Höhe y darauf und arbeitet */
function esLeiter(R,x,z,rot,h,y,i,o){const g=grp(x,0,z,R.g);g.rotation.y=rot;const k=grp(0,0,0,g);k.rotation.x=.3;[-1,1].forEach(s=>box(.09,h,.09,0xa87a4a,s*.42,h/2,0,k,true));for(let q=.4;q<h;q+=.45)box(.8,.07,.08,0xb88a5a,0,q,0,k);R.k(x,z,.6);const dz=y*Math.tan(.3)-.25;R.k(x+Math.sin(rot)*(dz+.2),z+Math.cos(rot)*(dz+.2),.6);
  return euFig(0,dz,0,heuteO(i,Object.assign({y,s:1.15},o||{})),g)}
/* offene Kiste mit Früchten */
function esKiste(R,x,z,rot,col,y){y=y||0;const g=grp(x,y,z,R.g),f=esRI(R,x,z,rot);g.rotation.y=rot||0;box(1.3,.08,.9,0xb88a52,0,.06,0,g);[-1,1].forEach(s=>{box(1.3,.5,.07,0xc89a62,0,.28,s*.43,g,true);box(.07,.5,.9,0xb88a52,s*.63,.28,0,g,true)});for(let i=0;i<4;i++)for(let j=0;j<3;j++)f('blm',-.45+i*.3,y+.46+((i*j)%2)*.06,-.27+j*.27,.17,.17,.17,(i+j)%3?col:dk(col,.9));if(!y)R.kasten(x,z,1.3,.9,rot||0);return g}
/* Blumentopf aus Ton */
function esTopf(R,x,z,s,k){cyl(.42*s,.6*s,0xb8603a,x,.3*s,z,R.g,true);cyl(.48*s,.12*s,0xc8704a,x,.6*s,z,R.g);R.i('sph',x,.95*s,z,.55*s,.5*s,.55*s,0x3f8a3a);for(let i=0;i<6;i++)R.i('sph',x+Math.cos(i*1.05)*.42*s,(.95+(i%3)*.18)*s,z+Math.sin(i*1.05)*.42*s,.15*s,.14*s,.15*s,[0xe02a3a,0xf27ab0,0xffffff,0xf2c230][(i+k)%4]);R.k(x,z,.55*s)}

/* ---------- Orangenhain: Baumreihen, Pflückende auf Leitern, Saftpresse, Landhaus, Esel mit Körben, Wasserrinne ---------- */
function ortOrangenhain(){const R=rahmen('Orangenhain'),g=R.g,OR=0xf08a1a;
  R.sch(0,0,13.6,0xb8b868,.06);R.sch(-2,2,6.4,0xd8bc88,.08);
  /* Baumreihen rechts und hinten, unter den Bäumen Erde mit gefallenen Orangen */
  const B=[[4.6,-10.4],[8.6,-9],[4.6,-6.4],[8.8,-5],[12,-3.6],[4.8,-2],[8.8,-.6],[12.4,.6],[8.6,4],[7,8],[10.8,6.6],[-11.8,2],[-8.6,5],[-10.6,7.4],[-6,9.4],[.4,-11.4]];
  B.forEach((p,i)=>{const q=R.P(p[0],p[1]),s=1.22+(i%3)*.1;orangenbaum(q[0],q[1],s);R.k(p[0],p[1],.6);R.sch(p[0],p[1],1.25,0x9a7a4a,.09+(i%2)*.01);for(let k=0;k<3;k++)R.i('blm',p[0]+Math.cos(i+k*2.1)*(1+k*.3),.2,p[1]+Math.sin(i+k*2.1)*(1+k*.3),.16,.16,.16,OR);
    for(let k=0;k<8;k++){const a=k*.8+i;R.i('blm',p[0]+Math.cos(a)*1.5,2.2+(k*5%7)*.2,p[1]+Math.sin(a)*1.5,.2,.2,.2,k%3?OR:0xf5a53a)}});
  /* Bewässerung: steinernes Becken mit Pumpe, Rinne mit laufendem Wasser zwischen den Reihen */
  {const W=grp(6.7,0,-3.5,g),ST=0xb8ae9c;[-.42,.42].forEach(x=>box(.2,.42,15,ST,x,.21,0,W,true));box(.66,.06,15,0x4aa8d8,0,.27,0,W);for(let i=0;i<14;i++)R.i('box',6.7+(i%2?.42:-.42),.44,-10.4+i*1.05,.26,.06,.5,0xa89c88);
    const gl=grp(0,.31,0,W);for(let i=0;i<9;i++)box(.2+(i%3)*.1,.02,.5,0xd8f2fa,(i%3-1)*.12,0,-6.4+i*1.45,gl);bewegt(gl,t=>{gl.position.z=(t*1.1)%1.45-.72});R.linie(6.7,-10.8,6.7,-5.6,.5);R.linie(6.7,-2.4,6.7,3.9,.5);
    /* kleine Brücke zum Überqueren */box(2.2,.1,2.6,0xa87a4a,0,.48,-.5,W,true);
    const C=grp(6.7,0,-11.6,g);cyl(1.1,.9,ST,0,.45,0,C,true);cyl(.9,.06,0x4aa8d8,0,.9,0,C);cyl(.12,1.5,0x3a7a4a,0,1.6,-.5,C);box(.12,.12,.8,0x3a7a4a,0,2.1,-.2,C);const st=cyl(.06,1.1,0xbfeaf8,0,1.5,.15,C);bewegt(st,t=>{st.scale.x=.06+Math.sin(t*9)*.012});R.k(6.7,-11.6,1.2)}
  /* Landhaus mit Pergola, Orangenkisten an der Wand */
  esHaus(R,-6.6,-8,6.6,4.4,3.8,.25,{fen:[-2.1,2.1],kamin:1});
  {const P=grp(-5.9,0,-4.3,g);P.rotation.y=.25;[[-2.6,1],[2.6,1]].forEach(p=>cyl(.12,3.4,0xf6f2e8,p[0],1.7,p[1],P,true));box(6,.16,.16,0x8a5a32,0,3.45,1,P);for(let i=0;i<7;i++)box(.12,.12,2.6,0x9a6a3a,-2.7+i*.9,3.58,0,P);for(let i=0;i<12;i++)sph(.5,i%3?0x4a9a3a:0xd84ab0,-2.7+i*.49,3.75,-.6+(i%4)*.5,P,1,.45,1);R.k(-8.7,-4.1,.25);R.k(-3.2,-2.7,.25)}
  /* Pflückende auf Leitern und am Boden */
  const a=esLeiter(R,2.1,-6.2,Math.PI/2,3.6,1.15,2,{hut:'hut',hutf:0xe8d8a0});armSchwung(a,'ar',2.3,.4,2,0);a.al.rotation.x=-1.9;
  const b=esLeiter(R,11,3.3,-Math.PI/2-.3,3.6,1.15,5,{hut:'hut',hutf:0xd8b060,s:1.15});armSchwung(b,'ar',2.4,.4,1.8,1);b.al.rotation.x=-1.8;
  const c=esLeiter(R,-9.6,2.8,-Math.PI*.6,3.2,.75,9,{});armSchwung(c,'al',2.4,.4,2.1,2);
  const d=euR(R,2.6,-1.4,1.8,4,{hut:'hut',hutf:0xf2e2b0});armSchwung(d,'ar',2.4,.5,1.7,0);{const k=grp(0,-.85,.1,d.al);cyl(.3,.3,0xc9a46a,0,-.1,0,k);sph(.26,OR,0,.1,0,k,1,.5,1)}
  /* Kisten voller Orangen, gestapelt am Weg */
  [[-11,-2.8,1.4],[3,2.4,.2],[4.4,2.6,-.1],[3.6,5,.1],[-3.2,-1.6,.3],[-1.6,-1.8,.1],[-12,-1.2,1.6]].forEach(p=>esKiste(R,p[0],p[1],p[2],OR));esKiste(R,3.7,2.5,.05,OR,.56);esKiste(R,-2.4,-1.7,.2,OR,.56);
  for(let i=0;i<18;i++){const q=i*2.4,r=.95*Math.sqrt(i/18);R.i('blm',-.2+Math.cos(q)*r,.2+.5*(1-r),-4.2+Math.sin(q)*r,.21,.21,.21,i%3?OR:0xf5a53a)}R.sch(-.2,-4.2,1.4,0xe8dcc0,.12);R.k(-.2,-4.2,1.2);
  /* Saftstand: große Presse mit Hebel, Saft läuft ins Glas, Gläser, halbe Orangen */
  {const S=grp(-5.2,0,1.4,g);S.rotation.y=.5;box(4,.14,1.5,0xb8844a,0,1.1,0,S,true);box(3.9,1,.1,0xf2ead2,0,.55,.66,S);for(let i=0;i<5;i++)box(.4,1,.12,OR,-1.6+i*.8,.55,.67,S);[[-1.8,-.6],[1.8,-.6]].forEach(p=>box(.14,1.1,.14,0x8a5a32,p[0],.55,p[1],S));
    [-1.9,1.9].forEach(x=>cyl(.07,3.9,0x8a5a32,x,1.95,-.6,S,true));for(let i=0;i<6;i++)box(.7,.08,2,i%2?0xf6f2ea:OR,-1.75+i*.7,3.9,.1,S).rotation.x=.16;
    const P=grp(-.2,1.17,0,S);box(.9,.12,.8,0x8a8a90,0,.06,0,P);box(.16,1.5,.16,0xd8302a,0,.8,-.3,P);cone(.34,.4,0xd8dce0,0,.62,.1,P).rotation.x=Math.PI;cyl(.16,.3,0xfaf6ea,0,.28,.12,P);const he=grp(0,1.45,-.3,P);box(.12,.12,1.3,0xd8302a,0,0,.5,he);sph(.11,0x2a2a2e,0,0,1.15,he);sph(.24,OR,0,-.4,.4,he,1,.8,1);box(.1,.4,.1,0xd8dce0,0,-.2,.4,he);bewegt(he,t=>{he.rotation.x=.05+Math.max(0,Math.sin(t*1.5))*.38});const sa=cyl(.03,.22,0xf5a020,0,.38,.12,P);bewegt(sa,t=>{sa.scale.y=.02+.2*Math.max(0,Math.sin(t*1.5-.4))});
    [[.9,.3],[1.2,.1],[1.5,.35],[1.35,-.3]].forEach((p,i)=>{cyl(.12,.34,OR,p[0],1.34,p[1],S);cyl(.125,.05,0xf6fbff,p[0],1.53,p[1],S);const h=box(.02,.3,.02,[0xd8302a,0x2a68b8][i%2],p[0]+.04,1.62,p[1],S);h.rotation.z=-.2});[[-1.5,.2],[-1.2,-.2],[-1,.35]].forEach(p=>{sph(.18,OR,p[0],1.24,p[1],S,1,.6,1);cyl(.16,.02,0xffc860,p[0],1.33,p[1],S)});cyl(.28,.6,0xf6a838,.5,1.47,-.35,S);R.kasten(-5.2,1.4,4.1,1.5,.5)}
  const v=euR(R,-5.9,0,.5,1,{schuerze:1});armSchwung(v,'ar',1.7,.3,1.5,0);v.al.rotation.x=-1.2;
  const t1=euR(R,-3.4,3,-2.4,6,{}),t2=euR(R,-5,3.8,-2.8,9,{s:1});[t1,t2].forEach((m,i)=>{const q=grp(0,-.85,.06,m.ar);cyl(.11,.32,OR,0,0,0,q);armSchwung(m,'ar',1.7,.45,1.1,i*2)});
  /* Esel mit zwei Körben, Kind streichelt ihn */
  {const e=euTier(R,eselM,-.6,-7.6,-.3,1.25,1.3);const k=grp(0,1.15,0,e);box(.9,.1,1,0xb8443a,0,.45,0,k);[-1,1].forEach(s=>{cyl(.36,.55,0xc9a46a,0,.05,s*.62,k);for(let i=0;i<4;i++)sph(.15,OR,(i%2-.5)*.28,.38,s*.62+(i>1?.12:-.12),k)})}
  const ki=euR(R,1.1,-8.8,-1.1,3,{s:1});armSchwung(ki,'ar',1.5,.2,2,0);
  /* Helferin trägt Körbe zwischen Bäumen und Haus */
  euLaeufer(R,[[-1.5,4.6],[1.4,3],[1,-.6],[-1.2,.2],[-2.2,2.4]],1,0,heuteO(8,{korb:1,hut:'hut',hutf:0xe8d8a0}));
  for(let i=0;i<3;i++){const q=R.P(5-i*5,3-i*4);biene(q[0],q[1],1.4,2.6,i*2)}{const q=R.P(8,-3);falter(q[0],q[1],2,1.5,1,0xffffff)}
  euFahne(...R.P(-10.4,-5),'es',4.6);[[-3.4,-5.2,.9,0],[-9.6,-4.4,.8,1]].forEach(p=>esTopf(R,p[0],p[1],p[2],p[3]));
  deRand(R,52,11,13.8)}

/* ---------- Platz mit Flamenco: Bühne, Tanzpaar, Gitarre, Klatschende, Publikum, Hausfront mit Bögen und Blumenbalkonen, Lichterkette ---------- */
function esTanzkleid(m,f1,f2){const g=m.g;cone(.6,1,f1,0,.95,0,g);[[.72,.5,.62,f1],[.86,.46,.42,f2],[1,.42,.24,f1]].forEach(q=>{cone(q[0],q[1]*1.6,q[3],0,q[2]+q[1]*.3,0,g);cyl(q[0]*.97,.05,0xffffff,0,q[2]-q[1]*.48,0,g)});for(let i=0;i<10;i++){const a=i/10*6.283;esK(.055,0xffffff,Math.cos(a)*.53,.64,Math.sin(a)*.53,g)}
  [m.al,m.ar].forEach(a=>{cone(.24,.24,f2,0,-.1,0,a)});esK(.15,0xffffff,.36,.34,.1,m.kopf);esK(.1,f1,.42,.36,.2,m.kopf)}
function esGitarre(m){const q=grp(.1,1.12,.36,m.g);q.rotation.z=-1.15;const K=0xc8843a;sph(.36,K,0,-.2,0,q,1,1,.28);sph(.28,K,0,.22,0,q,1,1,.32);cyl(.13,.03,0x3a2414,0,.08,.1,q).rotation.x=Math.PI/2;box(.1,1,.06,0x4a2e1a,0,.85,.03,q);box(.18,.28,.06,0x3a2414,0,1.45,.03,q);box(.05,1.2,.01,0xf2f2ee,0,.5,.13,q)}
function ortFlamenco(){const R=rahmen('Platz mit Flamenco'),g=R.g;
  /* Mosaikboden: Kreise und Strahlenstern aus bunten Steinen */
  R.sch(0,0,10.8,0xe2cfa8,.06);R.sch(0,2.4,5.6,0xf2e6cc,.08);for(let i=0;i<32;i++){const a=i/32*6.283;R.i('box',Math.cos(a)*5.4,.1,2.4+Math.sin(a)*5.4,.5,.04,.8,ES_BUNT[i%2?0:5],-a);R.i('box',Math.cos(a)*3.9,.1,2.4+Math.sin(a)*3.9,.34,.04,.5,ES_BUNT[i%2?6:2],-a)}
  for(let i=0;i<8;i++){const a=i/8*6.283;for(let k=0;k<5;k++)R.i('box',Math.cos(a)*(.6+k*.55),.1,2.4+Math.sin(a)*(.6+k*.55),.48,.04,.75-k*.14,ES_BUNT[(i+k)%2?1:2],-a)}R.i('cyl',0,.1,2.4,.5,.05,.5,ES_BLAU);
  for(let i=0;i<26;i++){const a=i/26*6.283+.1;if(Math.abs(Math.cos(a)*8.6)<3&&Math.sin(a)>0)continue;R.i('box',Math.cos(a)*8.6,.09,Math.sin(a)*8.6,.8,.03,.5,i%2?0xd8a878:0xc8906a,-a)}
  /* Hausfront hinten: Bogengang, Balkone, Ziegeldach */
  {const H=grp(0,0,-9.4,g),W=0xf8f0dc;box(13,7.6,2.6,W,0,3.8,0,H,true);box(13.1,.8,2.7,0xd89a3a,0,.4,0,H);box(13.3,.3,2.9,0xd89a3a,0,4.1,0,H);
    [-4.6,0,4.6].forEach((x,i)=>{esBogen(H,x,0,1.34,2.6,2.2,i===1?0xc8503a:0xd89a3a,[0x3a6a9a,0x4a2e2a,0x3a6a9a][i]);for(let k=0;k<6;k++)for(let j=0;j<3;j++)if(i!==1)box(.34,.34,.03,(k+j)%2?0xf2f6fa:ES_HELL,x-.95+k*.38,.3+j*.38,1.42,H);
      box(1.3,2.4,.1,[0x2a6a5a,0x2a5ab0,0x2a6a5a][i],x,5.6,1.34,H);box(.06,2.4,.13,W,x,5.6,1.34,H);[-1,1].forEach(s=>box(.1,2.5,.14,0xd89a3a,x+s*.72,5.6,1.34,H));esBalkon(H,x,4.35,1.3,2.8,i)});
    [-4.6,-1.5,1.5,4.6].forEach((x,i)=>[2.1,5.6].forEach(y=>{box(.9,1.3,.1,0x8ac0d8,x,y,-1.34,H);[-1,1].forEach(s=>box(.45,1.4,.1,i%2?0x2a5ab0:0x2a6a5a,x+s*.72,y,-1.36,H));box(1.2,.12,.2,0xd89a3a,x,y-.75,-1.38,H)}));esRanke(H,-3,-1.4,5.2,-1);esRanke(H,3,-1.4,3.8,-1);
    const r=box(14,.24,2.6,ES_ZIEGEL,0,8.05,.75,H,true);r.rotation.x=.35;const r2=box(14,.24,2,ES_ZIEGEL,0,8.05,-1.1,H,true);r2.rotation.x=-.5;for(let i=0;i<24;i++){const t=cyl(.13,2.6,i%2?0xd87a4a:0xb8542e,-6.7+i*.58,8.18,.78,H);t.rotation.x=Math.PI/2+.35}box(14.1,.25,.4,0xa84a2a,0,8.55,-.4,H);
    R.kasten(-3.4,-9.4,6.2,2.8);R.kasten(3.4,-9.4,6.2,2.8)}
  /* Seitenhaus links mit Balkon und Blumentöpfen an der Wand */
  {const H=grp(-9,0,-3,g);H.rotation.y=Math.PI/2;const W=0xf2c8a0;box(5.4,6,2.2,W,0,3,0,H,true);box(5.5,.7,2.3,0xb85a3a,0,.35,0,H);esBogen(H,-1.1,0,1.14,1.5,2.1,0xfaf4e6,0x3a7a5a,.13);esBogen(H,1.4,1.5,1.12,.9,.8,0xfaf4e6,0x6ab0d0,.1);esBalkon(H,0,3.7,1.1,3.6,1);[-.9,.9].forEach(x=>box(1,1.7,.1,0x3a7a5a,x,4.75,1.12,H));
    box(6,.22,2.9,ES_ZIEGEL,0,6.15,0,H,true);box(5.4,.3,2.2,0xb8542e,0,6.35,0,H);for(let i=0;i<6;i++){cyl(.13,.2,0xb8603a,-2.4+(i%2)*.5+(i>2?4:0),2.2+(i%3)*.5,1.2,H);sph(.18,[0xe02a3a,0xf27ab0][i%2],-2.4+(i%2)*.5+(i>2?4:0),2.4+(i%3)*.5,1.24,H)}R.kasten(-9,-3,2.4,5.6)}
  /* Bühne aus Holz mit Treppe */
  {const S=grp(0,0,-4.9,g);box(8,.7,4.8,0x8a5230,0,.35,0,S,true);for(let i=0;i<10;i++)box(.76,.08,4.9,i%2?0xc88a52:0xb87a44,-3.6+i*.8,.74,0,S);for(let i=0;i<9;i++){const b=esK(.42,i%2?0xf6f2ea:0xd8302a,-3.6+i*.9,.66,2.44,S,1,.8,.2)}[0,1].forEach(i=>box(1.8,.25+i*.25,.45,0x9a6238,3,.12+i*.12,3.1-i*.42,S));R.kasten(0,-4.9,8.1,4.9);R.kasten(3,-2.1,1.8,.8)}
  /* Tanzpaar: Tänzerin dreht sich, Tänzer stampft mit den Füßen */
  {const w=grp(-.9,.78,-4.4,g),m=euFig(0,0,0,{j:0xd8202a,h:0xf2d0b0,hr:0x1b1410,haut:0xd8a07a,st:'pferd',s:1.3},w);esTanzkleid(m,0xd8202a,0x9a1422);m.al.rotation.set(-2.9,0,-.3);m.ar.rotation.set(-2.9,0,.3);bewegt(w,t=>{w.rotation.y=Math.sin(t*.8)*2.6;w.position.x=-.9+Math.sin(t*.8)*.5;w.position.y=.78+Math.abs(Math.sin(t*4))*.05});bewegt(m.al,t=>{m.al.rotation.x=-2.95+Math.sin(t*1.6)*.22});bewegt(m.ar,t=>{m.ar.rotation.x=-2.95-Math.sin(t*1.6)*.22});
    const n=euFig(1.4,-4.4,-.5,{j:0xf6f2ea,h:0x1e1e26,hr:0x3a2414,haut:0xc08a62,st:'kurz',s:1.3,y:.78},g);box(.62,.6,.1,0x1e1e26,0,1.42,-.1,n.g);box(.7,.14,.5,0xc8202a,0,1.02,0,n.g);bewegt(n.bl,t=>{n.bl.rotation.x=-Math.max(0,Math.sin(t*8))*.5});bewegt(n.br,t=>{n.br.rotation.x=-Math.max(0,-Math.sin(t*8))*.5});n.al.rotation.set(-2.8,0,.3);esKlatsch(n,4,0)}
  /* Gitarrist und Gitarristin, zwei Klatschende auf der Bühne */
  {[[-3.1,-5.6,.45,2],[-2.4,-6.6,.3,6]].forEach((p,k)=>{const S=esStuhl(g,p[0],p[1],p[2],0xd8a030);S.position.y=.78;const m=euFig(p[0],p[1],p[2],heuteO(p[3],{sitzt:1,y:1.28,s:1.3,j:k?0x7a4ab8:0x2a3a5a}),g);esBeine(m,1.15);if(!k){esGitarre(m);m.al.rotation.set(-1.25,0,.1);armSchwung(m,'ar',.9,.18,9,0)}else esKlatsch(m,8,0)});
    const c=euFig(3,-6,-.45,heuteO(4,{s:1.3,y:.78,j:0xe86a9a}),g);esKlatsch(c,8,1.5);}
  /* Publikum auf bunten Stühlen, Mittelgang frei */
  const F=[0x2a68b8,0xd8302a,0x2a8a5a,0xf2b230];[[-2.4,.6,7],[-4.1,.9,10,{s:1}],[2.4,.6,12],[4.1,.9,5,{s:1}],[-2.6,3.2,1],[-4.5,3.5,15],[2.6,3.2,8],[4.5,3.5,14]].forEach((p,i)=>{const r=esZu(p[0],p[1],0,-4.6);if(i===5){esStuhl(g,p[0],p[1],r,F[1]);R.k(p[0],p[1],.6);return}const m=esSitz(R,p[0],p[1],r,p[2],p[3],F[i%4]);if(i%3===0)esKlatsch(m,6+i*.2,i)});
  /* Lichterkette an Masten */
  {const M=[[-6.6,4.8],[-6.8,-2.2],[6.8,-2.2],[6.6,4.8]];M.forEach(p=>{cyl(.1,5.2,0x3a3a3e,p[0],2.6,p[1],g,true);sph(.18,0xd8a030,p[0],5.3,p[1],g);R.k(p[0],p[1],.25)});for(let k=0;k<4;k++){const a=M[k],b=M[(k+1)%4],n=11;let v=null;for(let i=0;i<=n;i++){const u=i/n,x=a[0]+(b[0]-a[0])*u,z=a[1]+(b[1]-a[1])*u,y=5.15-Math.sin(u*Math.PI)*.7;if(i&&i<n)R.i('sph',x,y-.16,z,.15,.18,.15,[0xffe27a,0xff8a6a,0x9ae8ff,0xffc0e0][i%4]);if(v){const L=Math.hypot(x-v[0],z-v[2]),q=box(L,.035,.035,0x2a2a2e,(x+v[0])/2,(y+v[1])/2,(z+v[2])/2,g);q.rotation.set(0,Math.atan2(v[2]-z,x-v[0]),Math.atan2(y-v[1],L))}v=[x,y,z]}}}
  /* gekachelter Wandbrunnen rechts, Wasser läuft */
  {const W=grp(8.6,0,-4,g);W.rotation.y=-Math.PI/2+.25;box(3,3,.5,0xf8f0dc,0,1.5,0,W,true);cyl(1.5,.5,0xf8f0dc,0,3,0,W).rotation.x=Math.PI/2;for(let i=0;i<7;i++)for(let j=0;j<5;j++)box(.36,.36,.04,(i+j)%2?0xf6f8fa:[ES_BLAU,0x1f9aa8,0xf2c230][(i*2+j)%3],-1.15+i*.385,1.2+j*.385,.27,W);box(3,.8,1.3,0xe0c89a,0,.4,.8,W,true);box(2.6,.06,1,0x4aa8d8,0,.82,.8,W);sph(.2,0xc8a040,0,2,.35,W);const s=box(.14,1.1,.06,0xbfeaf8,0,1.4,.55,W);bewegt(s,t=>{s.scale.x=.14+Math.sin(t*9)*.04});esRanke(W,-.8,-.3,2.6,-1);esRanke(W,.8,-.3,3.4,-1);R.kasten(8.2,-3.9,1.9,3.1,.25)}
  {const q=R.P(8.2,1.4);orangenbaum(q[0],q[1],1.2);R.sch(8.2,1.4,1.2,0xc87a4a,.2);R.k(8.2,1.4,.7)}{const q=R.P(-8.4,2.4);orangenbaum(q[0],q[1],1.1);R.sch(-8.4,2.4,1.2,0xc87a4a,.2);R.k(-8.4,2.4,.7)}
  [[-5,-2.4,1,0],[5,-2.4,1,1],[-7.4,5.6,.9,2],[7.4,5.4,.9,3],[6.4,-7.4,1,0],[-6.2,-7.2,1,2],[-4.4,8.4,.9,1],[4.4,8.4,.9,0]].forEach(p=>esTopf(R,p[0],p[1],p[2],p[3]));
  /* zwei Kinder tanzen im Publikum mit, Eisverkäuferin nicht nötig: ein Paar schlendert */
  {const k=euR(R,6.2,1.6,-2.2,13,{s:1,rock:0xf2c230});armSchwung(k,'ar',2.5,.5,3,0);armSchwung(k,'al',2.5,.5,3,3);const k2=euR(R,-6.4,1.6,2,3,{s:1});esKlatsch(k2,7,1)}
  {const q=R.P(0,-9);sitz(q[0]-3,8.75,q[1]-.6,1,2,1.2);sitz(q[0]+2,8.75,q[1]-.6,2,2,1.2)}
  deRand(R,38,10,11.2,(x,z)=>z<-7)}

/* ---------- Kathedrale mit bunten Türmen (eigener Entwurf): wellige Türme mit Mosaikspitzen, geschwungenes Portal, Gerüst, Kran, Steinmetzin, Mosaikbank ---------- */
/* gewellter Turm; oben Knospe aus Mosaik (art 0 Knospe, 1 Muschelhut, 2 Blüte) */
/* heller Stein: die Schauseite liegt im Schatten, darum etwas aufgehellt */
const ES_HM={};function esHell(col,f){if(!ES_HM[col]){const m=new THREE.MeshLambertMaterial({color:col});m.color.multiplyScalar(f||1.28);ES_HM[col]=m}return ES_HM[col]}
function esTurm(par,x,z,H,r0,col,c1,c2,art,offen){const g=grp(x,0,z,par),P=[],rad=y=>{const u=y/H;return r0*(1-.6*Math.pow(u,1.5))+Math.sin(y*1.7)*.07};for(let i=0;i<=18;i++){const y=H*i/18;P.push(new THREE.Vector2(rad(y),y))}const m=new THREE.Mesh(new THREE.LatheGeometry(P,12),esHell(col));m.castShadow=true;g.add(m);
  const n=Math.floor((H-5)/1.5);for(let j=0;j<n;j++)for(let k=0;k<6;k++){const y=4.4+j*1.5,a=k/6*6.283+j*.35,q=rad(y)+.02,b=box(.3,.85,.14,(j+k)%3===0?0x5a6a8a:ES_BUNT[(j*3+k*2)%8],Math.sin(a)*q,y,Math.cos(a)*q,g);b.rotation.y=a}
  [3.2,H*.55,H*.86].forEach((y,i)=>{const t=new THREE.Mesh(new THREE.TorusGeometry(rad(y)+.05,.13,4,10),mat(i%2?c2:c1));t.rotation.x=Math.PI/2;t.position.y=y;g.add(t)});
  if(offen){cyl(rad(H)-.1,.1,0x6a5a48,0,H+.01,0,g);for(let i=0;i<7;i++)box(.5,.3+(i%3)*.25,.35,dk(col,.94),Math.cos(i*.9)*rad(H)*.85,H+.15,Math.sin(i*.9)*rad(H)*.85,g);return g}
  const T=grp(0,H,0,g),q=r0*.5;
  if(art===0){sph(q*1.35,c1,0,q*1.1,0,T,1,1.5,1);for(let i=0;i<8;i++){const a=i/8*6.283;sph(q*.3,i%2?c2:0xf6f2ea,Math.cos(a)*q*1.22,q*(.9+(i%2)*.7),Math.sin(a)*q*1.22,T)}cone(q*.6,q*1.7,c2,0,q*3.3,0,T)}
  else if(art===1){for(let i=0;i<4;i++)cone(q*(1.6-i*.34),q*1.25,i%2?c2:c1,0,q*(.55+i*.8),0,T);for(let i=0;i<6;i++){const a=i/6*6.283;sph(q*.26,0xf2c230,Math.cos(a)*q*1.35,q*.2,Math.sin(a)*q*1.35,T)}}
  else{sph(q*.9,0xf2c230,0,q*1,0,T);for(let i=0;i<7;i++){const a=i/7*6.283,b=sph(q*.62,i%2?c2:c1,Math.cos(a)*q*1.05,q*1.1,Math.sin(a)*q*1.05,T,.7,1.5,.7)}cone(q*.5,q*1.8,c1,0,q*2.6,0,T)}
  const y=q*(art===0?4.3:art===1?3.8:3.6);sph(q*.34,0xf2c230,0,y,0,T);for(let i=0;i<5;i++){const a=i/5*6.283;sph(q*.16,0xffe27a,Math.cos(a)*q*.42,y+Math.sin(a)*q*.42,0,T)}return g}
/* rundes buntes Fenster mit Blütenblättern */
function esRose(par,x,y,z,r,k){cyl(r,.12,0x2a4a7a,x,y,z,par).rotation.x=Math.PI/2;const t=new THREE.Mesh(new THREE.TorusGeometry(r,.17,4,r>1?16:10),mat(0xf2dcae));t.position.set(x,y,z+.05);par.add(t);const n=r>1?10:7;for(let i=0;i<n;i++){const a=i/n*6.283,b=esK(r*.2,ES_BUNT[(i+k)%8],x+Math.cos(a)*r*.64,y+Math.sin(a)*r*.64,z+.07,par,1.5,.95,.25);b.rotation.z=a;if(r>1)esK(r*.1,ES_BUNT[(i+k+3)%8],x+Math.cos(a+.31)*r*.86,y+Math.sin(a+.31)*r*.86,z+.07,par,1,1,.3)}esK(r*.24,0xf2c230,x,y,z+.08,par,1,1,.3)}
function ortKathedrale(){const R=rahmen('Kathedrale mit bunten Türmen'),g=R.g,SA=0xfcecc8,SB=0xf8dcb0,SC=0xfcd0b4;
  R.sch(0,0,13.6,0xe0d0b0,.06);R.sch(0,4.2,6.4,0xf0e4ca,.08);
  /* Mosaikwellen im Platz */
  for(let j=0;j<4;j++)for(let i=0;i<24;i++){const x=-5.6+i*.49,z=2.2+j*1.5+Math.sin(i*.55+j)*.42;if(Math.hypot(x,z-4.2)<6.1)R.i('box',x,.1,z,.42,.04,.3,ES_BUNT[(j*2+(i%2))%8],-.25*Math.cos(i*.55+j))}
  /* Schiff mit rundem Dach, farbigen Bögen und Seitenfenstern */
  {const N=grp(0,0,-8.6,g);box(8.4,6,7,SA,0,3,0,N,true);const d=cyl(1,7,0xd88a5a,0,6,0,N,true);d.rotation.x=Math.PI/2;d.scale.set(4.2,6.8,2.6);for(let i=0;i<4;i++){const t=new THREE.Mesh(new THREE.TorusGeometry(4.2,.22,5,14,Math.PI),mat(ES_BUNT[[0,2,1,4][i]]));t.scale.y=.64;t.position.set(0,6,-2.6+i*1.75);N.add(t)}
    [-1,1].forEach(s=>[-2,0,2].forEach((z,i)=>{const f=grp(s*4.22,3.4,z,N);f.rotation.y=s*Math.PI/2;esRose(f,0,0,0,.75,i*2+1);box(.4,6,.5,SB,1,-.4,.1,f)}));
    const b=grp(0,4.6,-3.55,N);b.rotation.y=Math.PI;esRose(b,0,.2,0,1.3,3);esBogen(b,0,-4.6,.02,1.6,2.1,0x1f9aa8,0x7a4a2a,.13);[-2.7,2.7].forEach((x,i)=>{esBogen(b,x,-3.2,.02,.8,1.6,0xe0a060,ES_BUNT[i?6:3],.1);for(let k=0;k<3;k++)sph(.18,ES_BUNT[(k*2+i)%8],x,-2.9+k*.6,.1,b,1,1,.3)})}
  /* Front mit welligem Umriss und tiefem geschwungenem Portal */
  {const S=new THREE.Shape();S.moveTo(-5.2,0);S.lineTo(-5.2,6);S.bezierCurveTo(-4.8,8,-3.6,7,-3,8.6);S.bezierCurveTo(-2.4,10.6,-1.2,9.8,0,11.8);S.bezierCurveTo(1.2,9.8,2.4,10.6,3,8.6);S.bezierCurveTo(3.6,7,4.8,8,5.2,6);S.lineTo(5.2,0);S.lineTo(2.2,0);S.bezierCurveTo(2.1,2.6,1.6,4.6,0,5.6);S.bezierCurveTo(-1.6,4.6,-2.1,2.6,-2.2,0);S.lineTo(-5.2,0);
    const m=new THREE.Mesh(new THREE.ExtrudeGeometry(S,{depth:1.5,bevelEnabled:false,curveSegments:6}),esHell(0xfbe4b6,1.6));m.position.set(0,0,-5);m.castShadow=true;g.add(m);
    const F=grp(0,0,-3.5,g);[[1.06,0,0xe0a060],[1.2,.06,0x1f9aa8],[1.34,.02,0xc8503a]].forEach(q=>{const k=q[0],c=new THREE.CatmullRomCurve3([[-2.2,0],[-2.05,2],[-1.35,4],[0,5.5],[1.35,4],[2.05,2],[2.2,0]].map(p=>new THREE.Vector3(p[0]*k,p[1]*(1+(k-1)*.3),.04+q[1])));F.add(new THREE.Mesh(new THREE.TubeGeometry(c,18,.15,5,false),mat(q[2])))});
    /* Türflügel und buntes Glas im Bogen */
    box(3.9,5.4,.2,0x3a5a8a,0,2.7,-1.35,F);[-1,1].forEach(s=>{box(1.35,3.1,.14,0x7a4a2a,s*.72,1.55,-1.2,F);for(let i=0;i<3;i++)esK(.22,ES_BUNT[(i*2+(s>0?1:0))%8],s*.72,.75+i*.8,-1.12,F,1,1,.3);esK(.08,0xf2c230,s*.16,1.5,-1.08,F)});for(let i=0;i<9;i++)esK(.26,ES_BUNT[i%8],-1.15+(i%5)*.58,3.55+Math.floor(i/5)*.6,-1.22,F,1,1,.3);
    esRose(F,0,8.15,.02,1.35,0);[-1,1].forEach((s,i)=>esRose(F,s*3.7,4.9,.02,.72,i*3+2));for(let i=0;i<15;i++){const u=-1+i/7,x=u*4.9,y=Math.abs(u)<.6?9.9-Math.abs(x)*.75:6.6;if(Math.abs(x)>.8)esK(.2,ES_BUNT[i%8],x,y-1.1,.05,F,1,1,.5)}
    /* Blüten und Ranken aus Stein am Portal */
    [-1,1].forEach(s=>{for(let i=0;i<5;i++){const y=.6+i*.75;esK(.2,i%2?0xf2c230:0xe86a9a,s*(3.5+Math.sin(i*1.3)*.2),y,.06,F,1,1,.5);esK(.14,0x4aa84a,s*(3.25+Math.sin(i*1.3)*.2),y+.35,.05,F,1.3,.8,.5)}});
    R.kasten(0,-8.4,9,8);R.kasten(-3.8,-4.3,2.9,1.7);R.kasten(3.8,-4.3,2.9,1.7);for(let i=0;i<3;i++)box(5.4-i*.4,.14,1.2-i*.3,0xd8c49a,0,.07+i*.12,.8-i*.2,F)}
  /* Türme */
  esTurm(g,-6.8,-4.6,15.5,1.9,SB,0x1f9aa8,0xf2c230,0);esTurm(g,-3.6,-7.2,19,1.7,SA,0xe0483a,0xf2c230,1);esTurm(g,3.6,-7.2,18,1.7,SC,0x7a4ab8,0xf08a2a,2);esTurm(g,0,-10,22.5,2,SB,0x2a68c8,0x4aa84a,0);esTurm(g,-6.2,-10,13,1.5,SC,0xe86a9a,0x1f9aa8,2);esTurm(g,6.2,-10.2,14,1.5,SA,0x4aa84a,0xe0483a,1);
  [[-6.8,-4.6,2],[-6.2,-10,1.6],[6.2,-10.2,1.6]].forEach(p=>R.k(p[0],p[1],p[2]));
  /* vierter Frontturm wird gerade gebaut: Gerüst mit zwei Ebenen, Bauleute, Leitern */
  {const X=7.2,Z=-4.6;esTurm(g,X,Z,8.4,1.9,SB,0xf08a2a,0x2a68c8,0,1);const G=grp(X,0,Z,g),HO=0x9a6a3a;[-2.3,0,2.3].forEach(x=>[2.2,3.5].forEach(z=>cyl(.08,8.2,HO,x,4.1,z,G,true)));[3.1,6.4].forEach(y=>{box(4.9,.12,1.5,0xc89a5a,0,y,2.85,G,true);[2.2,3.5].forEach(z=>box(5,.09,.09,HO,0,y-.1,z,G));box(5,.08,.08,0xd8302a,0,y+1.1,3.55,G)});[-1,1].forEach(s=>{const q=box(.08,5.6,.08,HO,s*1.15,4.7,3.56,G);q.rotation.z=s*.62});
    [[1.7,0,3.4,1],[-1.7,3.1,3.4,-1]].forEach(q=>{const L=grp(q[0],q[1],2.9,G);[-.3,.3].forEach(d=>box(.07,q[2],.07,0xb88a52,d,q[2]/2,0,L));for(let i=1;i<8;i++)box(.6,.06,.06,0xb88a52,0,i*.42,0,L)});
    const a=euFig(-.8,2.8,Math.PI,heuteO(2,{y:3.17,s:1.1,hut:'muetze',hutf:0xf2c230}),G),b=euFig(.7,2.8,Math.PI,heuteO(9,{y:6.47,s:1.15,hut:'muetze',hutf:0xf2c230}),G);armSchwung(a,'ar',1.5,.5,5,0);armSchwung(b,'ar',1.4,.35,2.4,1);{const h=inHand(a,0x8a5a32,.5);box(.28,.16,.16,0x5a5a60,0,-.5,.05,h)}{const h=inHand(b,0x8a8a90,.3);box(.3,.03,.2,0xc8ccd0,0,-.35,.05,h)}cyl(.2,.34,0x3a3a3e,1.6,6.63,3.2,G);cyl(.2,.34,0x2a68b8,-1.7,3.33,3.2,G);for(let i=0;i<5;i++)box(.45,.25,.3,SB,-1.9+(i%3)*.5,6.6+(i>2?.26:0),3.15,G);
    R.k(X,Z,2);R.kasten(X,Z+2.4,5,2.6)}
  /* kleiner Kran: Ausleger schwenkt, Stein hängt am Seil */
  {const K=grp(11.2,0,-.2,g),Y=0xf2b230;box(1.8,.4,1.8,0x8a8a90,0,.2,0,K,true);[[-.4,-.4],[.4,-.4],[-.4,.4],[.4,.4]].forEach(p=>box(.12,10,.12,Y,p[0],5,p[1],K,true));for(let i=0;i<11;i++){box(.8,.08,.08,Y,0,.8+i*.9,.4,K);box(.08,.08,.8,Y,.4,.8+i*.9,0,K);box(.8,.08,.08,Y,0,.8+i*.9,-.4,K);box(.08,.08,.8,Y,-.4,.8+i*.9,0,K)}
    const A=grp(0,10.2,0,K);box(1,.9,1,0x2a68b8,0,0,0,A);box(5.4,.16,.16,Y,2.6,.5,0,A);box(5.4,.1,.1,Y,2.6,1,0,A);for(let i=0;i<8;i++){const q=box(.07,.62,.07,Y,.5+i*.62,.75,0,A);q.rotation.z=i%2?.6:-.6}box(1.8,.16,.3,Y,-1.1,.5,0,A);box(.7,.7,.6,0x8a8a90,-1.8,.4,0,A);
    const S=grp(4.8,.4,0,A),sl=box(.04,1,.04,0x2a2a2e,0,-.5,0,S),st=grp(0,0,0,S);box(1,.7,.8,SB,0,-.5,0,st);sph(.22,0xe86a9a,0,-.5,.42,st,1,1,.4);box(.08,.8,.86,0x2a2a2e,0,-.46,0,st);bewegt(A,t=>{A.rotation.y=2.95+Math.sin(t*.28)*.75});bewegt(S,t=>{const L=3.4+Math.sin(t*.4)*1.1;sl.scale.y=L;sl.position.y=-L/2;st.position.y=-L;S.rotation.z=Math.sin(t*1.2)*.04});R.kasten(11.2,-.2,1.9,1.9)}
  /* Steinmetzin an der Bank, Blüte aus Stein entsteht; Steinblöcke */
  {const W=grp(6.2,0,3.4,g);W.rotation.y=-.5;box(2.2,.9,1.3,0x9a6a3a,0,.45,0,W,true);box(1.3,.7,1,SA,0,1.25,0,W,true);for(let i=0;i<6;i++){const a=i/6*6.283;sph(.2,SB,Math.cos(a)*.3,1.64,Math.sin(a)*.3,W,1,.5,1)}sph(.16,0xf6ecd0,0,1.7,0,W);R.kasten(6.2,3.4,2.3,1.4,-.5)}
  const sm=euR(R,6.9,4.9,Math.PI-.5,1,{schuerze:1,hut:'kopftuch',hutf:0x2a8a8a});{const h=inHand(sm,0x8a5a32,.45);box(.3,.2,.2,0x9a7a4a,0,-.48,.05,h)}armSchwung(sm,'ar',1.5,.45,5,0);sm.al.rotation.x=-1.2;
  [[9.6,4.4,.3],[10.6,3.6,-.2],[9.2,6.2,.1],[10.2,5.3,.6]].forEach((p,i)=>{box(1.3,.9,1,i%2?SA:SB,p[0],.45,p[1],g,true).rotation.y=p[2];R.kasten(p[0],p[1],1.3,1,p[2])});box(1.2,.8,.9,SC,9.9,1.3,4.6,g,true).rotation.y=.5;for(let i=0;i<14;i++)R.i('box',5.4+(i%5)*.5,.14,2.2+(i%4)*.7+i*.08,.2,.14,.16,SA,i);
  /* Mosaikbank in Schlangenform links, Leute sitzen mit Blick zum Platz */
  {const C=spl([[-11.6,-1.2],[-10.2,1],[-11.2,3.2],[-9.4,5.2],[-9.6,7.6],[-7.4,9.2]],.75);for(let i=0;i<C.length-1;i++){const a=C[i],b=C[i+1],dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz),ry=Math.atan2(-dz,dx),x=(a[0]+b[0])/2,z=(a[1]+b[1])/2,nx=dz/L,nz=-dx/L,s=nx>0?1:1;const S=grp(x,0,z,g);S.rotation.y=ry;box(L+.14,.55,1,0xf6f0e2,0,.28,0,S,true);box(L+.14,.1,1.06,ES_BUNT[i%8],0,.58,0,S);box(L+.16,.85,.24,0xf6f0e2,0,1,.46,S,true);esK(.2,ES_BUNT[(i+3)%8],0,1.48,.46,S,1.6,.7,.8);const f=esRI(R,x,z,ry);for(let k=0;k<4;k++)f('box',-.28+(k%2)*.4,.85+(k>1?.3:0),.32,.26,.2,.04,ES_BUNT[(i*3+k)%8]);R.kasten(x,z,L+.2,1.1,ry)}
    [[4,3],[8,7,{s:1}],[11,12]].forEach((q,k)=>{const a=C[Math.min(C.length-2,q[0]-1+(k?1:0))],b=C[Math.min(C.length-1,q[0]+(k?1:0))],dx=b[0]-a[0],dz=b[1]-a[1],r=Math.atan2(dz,-dx);const m=euFig(a[0]+Math.sin(r)*.1,a[1]+Math.cos(r)*.1,r,heuteO(q[1],Object.assign({sitzt:1,y:.55},q[2]||{})),g);esBeine(m,1.2);if(k===1)armSchwung(m,'ar',2.5,.4,3,0)})}
  /* Mosaiklegerin kniet an einer Sonne aus bunten Steinen */
  {R.sch(-5.2,2,1.5,0xf6f0e2,.14);for(let i=0;i<16;i++){const a=i/16*6.283;if(i<13)R.i('box',-5.2+Math.cos(a)*1.15,.17,2+Math.sin(a)*1.15,.36,.05,.28,i%2?0xf2c230:0xf08a2a,-a);R.i('box',-5.2+Math.cos(a)*.65,.17,2+Math.sin(a)*.65,.28,.05,.2,i%2?0xe0483a:0xf2c230,-a)}const m=euR(R,-5,.1,-.1,4,{sitzt:1,hut:'kopftuch',hutf:0xf2c230});armSchwung(m,'ar',1,.25,2.2,0);[[-3.4,1,0],[-3.5,1.8,1],[-6.9,.6,6]].forEach(p=>{cyl(.26,.3,0xd8d0c0,p[0],.2,p[1],g);for(let i=0;i<4;i++)R.i('box',p[0]+(i%2-.5)*.2,.4,p[1]+(i>1?.1:-.1),.14,.1,.14,ES_BUNT[(p[2]+i)%8],i)})}
  /* Baumeisterin mit Plan, Besuch fotografiert */
  euR(R,3.6,5.6,2.4,5,{karte:1,s:1.3,hut:'muetze',hutf:0xf6f6f2});const ph=euR(R,-3.6,8.4,esZu(-3.6,8.4,0,-4),8,{});ph.ar.rotation.x=-1.6;ph.al.rotation.x=-1.6;box(.4,.3,.2,0x2a2a2e,0,-.95,.1,ph.ar);const kz=euR(R,-2.6,6.6,Math.PI,13,{s:1});armSchwung(kz,'ar',2.4,.2,2,0);
  euLaeufer(R,[[-2,2.4],[2.2,1],[3.4,3.2],[1,5],[-1.6,4.6]],1,0,heuteO(10,{}));
  /* Palmen, Blumenkübel, Tauben */
  [[-12.2,-4,1],[8.6,10.6,1.05],[-11.4,7.8,.95]].forEach(p=>{const q=R.P(p[0],p[1]);palme(q[0],q[1],p[2]);R.k(p[0],p[1],.5)});[[-3.8,-1.6,1,0],[4,-.8,1,2],[7.6,8.4,.9,1],[-3.9,11.6,.8,3]].forEach(p=>esTopf(R,p[0],p[1],p[2],p[3]));
  {const q=R.P(0,-6);flieger(q[0],q[1],8,17,0,.45,0xf2f2f2,0xc8c8d0);flieger(q[0],q[1],6,14,3,.5,0x8a8a90,0x6a6a70)}[[1.6,7.6],[2.2,8.4],[-1,9.4]].forEach((p,i)=>{const q=R.P(p[0],p[1]);sitz(q[0],.06,q[1],i*2,2,1.1)});
  deRand(R,48,11.6,13.6,(x,z)=>x>8&&z<3)}

/* ---------- Fliesenwerkstatt: gekachelte Wand mit Bild, Schritte Ton, Platte, Malen, Brennofen, fertige Fliesen, Katze ---------- */
/* eine Fliese mit blauem Muster; f = esRI-Setzer, Blick nach +z */
function esKachel(f,x,y,z,s,k,rnd2){f('box',x,y,z,s*.95,s*.95,.06,k%5===4?0xdce8f6:0xfafcff);const b=k%2?ES_BLAU:0x1a4490,z1=z+.035;
  if(k%4===0){f('sph',x,y,z1,s*.4,s*.4,.03,b);f('sph',x,y,z1+.012,s*.24,s*.24,.03,0xfafcff);f('blm',x,y,z1+.024,s*.11,s*.11,.03,0xf2c230)}
  else if(k%4===1){f('box',x,y,z1,s*.16,s*.92,.02,b);f('box',x,y,z1+.004,s*.92,s*.16,.02,b);f('sph',x,y,z1+.01,s*.2,s*.2,.03,ES_HELL)}
  else if(k%4===2){[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(q=>f('blm',x+q[0]*s*.27,y+q[1]*s*.27,z1,s*.17,s*.17,.03,ES_HELL));f('sph',x,y,z1,s*.16,s*.16,.03,b)}
  else{f('con',x,y+s*.2,z1,s*.3,s*.4,.02,b);f('con',x,y-s*.22,z1,s*.3,s*.4,.02,ES_HELL)}}
function ortFliesen(){const R=rahmen('Fliesenwerkstatt'),g=R.g;
  R.sch(0,0,8.8,0xd8ccb4,.06);for(let i=-4;i<=4;i++)for(let j=-3;j<=4;j++){const x=i*1.5,z=-.6+j*1.5;if(Math.hypot(x,z)<7.4)R.i('box',x,.1,z,1.2,.03,1.2,(i+j)%2?0xf2f4f6:0xa8c0e0)}
  /* große Kachelwand hinten mit Segelbootbild */
  {const f=esRI(R,0,-6.6,0),W=grp(0,0,-6.6,g);box(10.4,4.8,.6,0xf2ece0,0,2.4,-.35,W,true);box(10.8,.3,1,ES_ZIEGEL,0,4.95,-.35,W,true);box(10.5,.6,.62,ES_HELL,0,.3,-.36,W);box(10.45,.3,.64,ES_BLAU,0,4.2,-.36,W);[-4.2,-1.4,1.4,4.2].forEach((x,i)=>esRanke(W,x,-.72,i%2?3.2:4,-1));[-2.8,0,2.8].forEach((x,i)=>{box(1,1,.06,0xfafcff,x,2.3,-.67,W);sph(.4,i%2?ES_BLAU:ES_HELL,x,2.3,-.7,W,1,1,.1);sph(.2,0xf2c230,x,2.3,-.73,W,1,1,.1)});const s=.74;for(let i=0;i<14;i++)for(let j=0;j<6;j++){const x=-4.81+i*s,y=.5+j*s;if(i>3&&i<10&&j>0&&j<5)continue;esKachel(f,x,y,0,s,(i%2)+(j%2)*2)}
    /* Bild aus Fliesen: Meer, Boot, Sonne */
    box(4.36,2.9,.08,0xeaf2fc,0,2.35,0,W);for(let i=0;i<5;i++)box(.025,2.9,.1,0xb8ccE4,-1.45+i*.74,2.35,0,W);for(let i=0;i<3;i++)box(4.36,.025,.1,0xb8ccE4,0,1.62+i*.74,0,W);[[4.5,.12,0,3.82],[4.5,.12,0,.9]].forEach(q=>box(q[0],q[1],.14,ES_BLAU,q[2],q[3],0,W));[-2.2,2.2].forEach(x=>box(.12,3,.14,ES_BLAU,x,2.36,0,W));
    for(let j=0;j<3;j++)for(let i=0;i<7;i++)f('sph',-1.85+i*.62+(j%2)*.2-.1,1.12+j*.2,.06,.34,.1,.03,j%2?ES_HELL:ES_BLAU);f('sph',-.1,1.78,.1,1,.28,.04,0x1a4490);f('box',-.1,2.5,.08,.07,1.5,.03,0x1a4490);f('con',.35,2.6,.08,.62,1.2,.02,ES_HELL);f('con',-.5,2.45,.08,.42,.9,.02,ES_BLAU);f('sph',1.5,3.25,.07,.3,.3,.03,ES_HELL);f('sph',-1.5,3.2,.07,.4,.13,.03,ES_HELL);f('sph',-1.2,3.35,.07,.26,.12,.03,ES_HELL);
    R.kasten(0,-6.95,10.6,.9)}
  /* Haus links: schmale Front ganz mit Kacheln */
  {const H=grp(-7,0,-2.4,g),f=esRI(R,-7,-2.4,Math.PI/2);H.rotation.y=Math.PI/2;box(4.4,6,2,0xf6f2e8,0,3,0,H,true);box(4.8,.25,2.5,ES_ZIEGEL,0,6.1,0,H,true);box(4.5,.5,2.1,0xb8ac98,0,.25,0,H);box(4.5,.2,2.1,0xf2c230,0,3.55,0,H);const s=.54;for(let i=0;i<8;i++)for(let j=0;j<10;j++){const x=-1.89+i*s,y=.8+j*s;if(y>3.3&&y<3.8)continue;if(Math.abs(x-.8)<.95&&y<3.1)continue;if(Math.abs(x+1.1)<.6&&y>1.3&&y<2.9)continue;if(y>4&&y<5.5&&Math.abs(Math.abs(x)-1)<.55)continue;esKachel(f,x,y,1.02,s,((i+j)%2)*2)}
    box(1.5,2.75,.12,0x2a7a4a,.8,1.4,1.05,H);box(.06,2.75,.16,0x1a5a34,.8,1.4,1.05,H);box(.9,1.2,.12,0x8ac0d8,-1.1,2.1,1.05,H);[-1,1].forEach(x=>{box(.9,1.5,.12,0x8ac0d8,x,4.7,1.05,H);box(.07,1.5,.16,0xf6f2e8,x,4.7,1.05,H)});esBalkon(H,0,3.75,1,3.4,2);R.kasten(-7,-2.4,2.2,4.5)}
  /* 1 Ton: Tonhaufen, jemand knetet */
  {cyl(.95,.12,0x9a6a3a,-5.6,.1,2.8,g);sph(.8,0xb8805a,-5.6,.35,2.8,g,1,.8,.9);sph(.45,0xa8704a,-5.2,.8,2.7,g);tischL(g,-4.4,1,1.6,1.1,0x9a6a3a,.6);box(.7,.4,.5,0xb8805a,-4.4,1.2,1,g).rotation.y=.4;R.k(-5.6,2.8,.95);R.kasten(-4.4,1,1.7,1.2,.6)}
  const to=euR(R,-3.5,2.4,Math.PI+.6,0,{schuerze:1});armSchwung(to,'ar',1.3,.25,3,0);armSchwung(to,'al',1.3,.25,3,0);
  /* 2 Platten ausrollen und schneiden, Rahmen zum Trocknen */
  {const T=tischL(g,-3.95,-3,2.4,1.3,0x9a6a3a);box(1.2,.08,.9,0xc8906a,-.4,1.05,0,T);const ro=grp(-.4,1.2,0,T),r=cyl(.12,1.3,0xe0b878,0,0,0,ro);r.rotation.x=Math.PI/2;bewegt(ro,t=>{ro.position.x=-.4+Math.sin(t*1.8)*.45;ro.rotation.z=-Math.sin(t*1.8)*3.5});for(let i=0;i<4;i++)box(.36,.07,.36,0xd09a74,.6+(i%2)*.42,1.04,-.25+(i>1?.42:0),T);R.kasten(-3.95,-3,2.5,1.4)}
  const ro=euR(R,-4.2,-4.4,0,6,{schuerze:1});armSchwung(ro,'ar',1.35,.2,1.8,0);armSchwung(ro,'al',1.35,.2,1.8,0);
  /* 3 Malen: langer Tisch, Farbtöpfe, zwei malen */
  {const T=tischL(g,1.1,-2.2,3.3,1.4,0xb8844a);[[-1.2,.3,0],[-.4,.3,1],[.9,.3,2],[1.4,-.3,0],[.2,-.35,3]].forEach(p=>{box(.6,.06,.6,0xfafcff,p[0],1.04,p[1],T);sph(.2,ES_BLAU,p[0],1.07,p[1],T,1,.1,1);if(p[2])[[-1,-1],[1,1],[1,-1],[-1,1]].forEach(q=>sph(.07,ES_HELL,p[0]+q[0]*.2,1.08,p[1]+q[1]*.2,T,1,.2,1))});[[-.8,-.4,ES_BLAU],[-.55,-.4,ES_HELL],[-1.1,-.42,0xf2c230]].forEach(p=>{cyl(.11,.2,0xf2f2ee,p[0],1.11,p[1],T);cyl(.09,.03,p[2],p[0],1.22,p[1],T)});R.kasten(1.1,-2.2,3.3,1.5)}
  [[.2,-.8,Math.PI,3],[2,-.8,Math.PI,5,{s:1}],[1.4,-3.6,0,10]].forEach((p,i)=>{const m=esSitz(R,p[0],p[1],p[2],p[3],Object.assign({schuerze:1},p[4]||{}),0x2a5ab0);const h=inHand(m,0x8a5a32,.4,.05);sph(.06,ES_BLAU,0,-.45,.05,h);armSchwung(m,'ar',1.15,.12,2.6,i*2)});
  /* 4 Brennofen mit Glut, Rauch und Fliesen davor */
  {const O=grp(5.2,0,-4,g);cyl(1.6,1.4,0xb8603a,0,.7,0,O,true);sph(1.6,0xc87048,0,1.4,0,O,1,.95,1).castShadow=true;cyl(.35,1.6,0xa85030,0,3.2,0,O,true);for(let i=0;i<14;i++){const a=i/14*6.283;box(.5,.2,.1,0x9a4a2c,Math.cos(a)*1.6,.4+(i%3)*.35,Math.sin(a)*1.6,O).rotation.y=Math.PI/2-a}
    const F=grp(-.3,.95,1.35,O);F.rotation.y=-.2;esBogen(F,0,-.5,.15,1.1,.5,0x7a3a22,0x2a1a14,.12);const gl=grp(0,-.2,.24,F);sph(.4,0xff7a2a,0,0,0,gl,1,.6,.15);sph(.24,0xffd45e,0,-.05,.06,gl,1,.7,.15);bewegt(gl,t=>{const q=1+Math.sin(t*7)*.1;gl.scale.set(q,1+Math.sin(t*9)*.16,1)});rauch(O,0,4.1,0);R.k(5.2,-4,1.8)}
  const br=euR(R,3.8,-1.2,2.5,9,{schuerze:1,s:1.3});{const h=grp(0,-.8,.1,br.ar);const s=box(.07,.07,1.7,0x8a5a32,0,0,.6,h);box(.6,.05,.6,0x8a8a90,0,0,1.6,h);box(.45,.06,.45,0xfafcff,0,.06,1.6,h);h.rotation.x=.62;bewegt(h,t=>{h.position.z=.1+Math.sin(t*.9)*.22})}br.ar.rotation.x=-.5;
  /* 5 fertige Fliesen: Regal und Stapel, dazwischen trocknende Fliesen auf Brettern */
  {const X=6.6,Z=.8,f=esRI(R,X,Z,-Math.PI/2),S=grp(X,0,Z,g);S.rotation.y=-Math.PI/2;[-1.6,1.6].forEach(x=>box(.12,2.7,.7,0x8a5a32,x,1.35,0,S,true));[.35,1.2,2.05].forEach((y,j)=>{box(3.3,.08,.7,0x9a6a3a,0,y,0,S);for(let i=0;i<5;i++)esKachel(f,-1.25+i*.62,y+.33,.1,.56,(i+j*3)%4)});R.kasten(X,Z,.8,3.4)}
  {const D=grp(4.2,0,4,g);D.rotation.y=-.4;[.5,1.05].forEach(y=>{box(2.4,.06,1,0xb88a52,0,y,0,D,true);for(let i=0;i<6;i++){box(.5,.05,.4,y>1?0xfafcff:0xe8c8a8,-.8+(i%3)*.75,y+.06,i>2?.25:-.25,D);if(y>1)sph(.13,ES_BLAU,-.8+(i%3)*.75,y+.1,i>2?.25:-.25,D,1,.15,1)}});[[-1.1,-.4],[1.1,-.4],[-1.1,.4],[1.1,.4]].forEach(p=>box(.09,1.05,.09,0x8a5a32,p[0],.52,p[1],D));R.kasten(4.2,4,2.5,1.1,-.4)}
  /* Käuferin mit Kind, Katze auf der Mauer, Möwe, Blumen */
  const kf=euR(R,4.9,1.6,1.4,7,{korb:1});armSchwung(kf,'al',1.5,.2,1.4,0);euR(R,4.4,.4,1.2,1,{s:1}).al.rotation.x=-1.9;
  {const k=katzeM(g,0xe0964a);k.position.set(3,5.1,-6.9);k.rotation.y=.3;k.scale.setScalar(1.2);leben(k);const k2=euTier(R,p=>katzeM(p,0x5a5a60),-2.9,4.8,-.6,1.2,.5)}
  [[-5.2,-5,.9,1],[6.4,3.6,.9,0],[-6.8,.9,.8,2],[-3.4,6.4,.8,3],[3.4,6.6,.8,0]].forEach(p=>esTopf(R,p[0],p[1],p[2],p[3]));euFahne(...R.P(-6.2,4.8),'pt',4.6);
  {const q=R.P(0,-4);flieger(q[0],q[1],5,8.6,1,.45,0xf4f4f4,0x9aa0a6);falter(q[0]+6.4,q[1]+7.4,1,1.7,0,0xf2c230)}
  deRand(R,36,8,9.2,(x,z)=>z<-6)}

/* ---------- Strand mit Fischerbooten: bunte Boote mit hohem Bug, Netze, Sonnenschirme, Sandburg, Ball, gestreifte Strandhäuschen ---------- */
/* Rumpf mit hochgezogenem Bug (+x), Farbbänder quer */
const ES_RUMPF={};
function esRumpf(L,B,D,h1,h2,cols){const key=[L,B,D,h1,h2].concat(cols).join('|');if(ES_RUMPF[key])return ES_RUMPF[key];const N=16,M=10,P=[],C=[],cc=cols.map(c=>new THREE.Color(c)),pt=(u,v)=>{const w=B/2*Math.pow(Math.max(0,1-u*u),.5),top=(u>0?h1:h2)*Math.pow(Math.abs(u),2.6),bo=D*Math.pow(Math.max(0,1-Math.pow(Math.abs(v),2.4)),.6)*Math.pow(Math.max(0,1-Math.pow(Math.abs(u),3)),.5);return[u*L/2,top-bo-(1-Math.abs(v))*top*.35,v*w]};
  for(let i=0;i<N;i++)for(let j=0;j<M;j++){const u0=-1+2*i/N,u1=-1+2*(i+1)/N,a0=-1+2*j/M,a1=-1+2*(j+1)/M,sv=q=>Math.sign(q)*Math.pow(Math.abs(q),.45),va=sv(a0),vb=sv(a1),a=pt(u0,va),b=pt(u1,va),c=pt(u1,vb),d=pt(u0,vb),e=Math.min(j,M-1-j),co=cc[Math.min(e,cc.length-1)],ci=new THREE.Color(0xd8b078);[[a,b,c,0],[a,c,d,0],[a,c,b,1],[a,d,c,1]].forEach(t=>{const f=t[3]?ci:co;for(let k=0;k<3;k++){P.push(t[k][0],t[k][1]+(t[3]?.02:0),t[k][2]);C.push(f.r,f.g,f.b)}})}
  const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(P,3));G.setAttribute('color',new THREE.Float32BufferAttribute(C,3));G.computeVertexNormals();return ES_RUMPF[key]=G}
function esBoot(par,x,y,z,rot,k,L){L=L||5.6;const F=[[0xf2c230,0xd8302a,0x2a68b8,0xf6f2ea],[0xf6f2ea,0x2a68c8,0xf2c230,0x1f8a5a],[0xd8302a,0xf6f2ea,0x1f9aa8,0x1f9aa8],[0x2a8a4a,0xf2c230,0xd8302a,0xf6f2ea]][k%4],B=L*.36,g=grp(x,y,z,par);g.rotation.y=rot||0;const m=new THREE.Mesh(esRumpf(L,B,.85,2.1,.9,F),wkVMat());m.castShadow=true;g.add(m);
  const st=cyl(.1,1.1,F[1],L/2+.05,2.1,0,g);st.rotation.z=-.25;sph(.17,F[0],L/2+.2,2.68,0,g);[-.45,-.05,.35].forEach(u=>box(.36,.08,B*.86*Math.sqrt(1-u*u),0xc89a5a,u*L/2,-.14,0,g));[-1,1].forEach(s=>{const r=box(L*.62,.07,.09,0xc8a06a,-.3,.06,s*B*.2,g);r.rotation.y=s*.04;box(.6,.05,.22,0xc8a06a,-.3-L*.31,.06,s*B*.2,g);
    /* bunte Sonne am Bug */const q=grp(L*.34,.28,s*B*.335,g);q.rotation.y=s*.42;sph(.2,0xffffff,0,0,0,q,1,1,.4);sph(.11,0xf08a2a,0,0,s*.06,q,1,1,.4)});return g}
/* Sonnenschirm mit farbigen Feldern */
const ES_SEK=[];
function esSchirm(R,x,z,c1,c2,nei){if(!ES_SEK.length)for(let i=0;i<8;i++)ES_SEK.push(new THREE.ConeGeometry(1,1,2,1,true,i*Math.PI/4,Math.PI/4));const g=grp(x,0,z,R.g),k=grp(0,0,0,g);k.rotation.z=nei||0;cyl(.06,3.9,0xf2f2ee,0,1.95,0,k,true);ES_SEK.forEach((G,i)=>{const m=new THREE.Mesh(G,mat(i%2?c1:c2));m.scale.set(2,.8,2);m.position.y=3.9;m.castShadow=true;k.add(m)});cyl(1.9,.04,dk(c2,.9),0,3.5,0,k);sph(.11,c1,0,4.36,0,k);R.k(x,z,.2);return g}
function ortStrand(){const R=rahmen('Strand mit Fischerbooten'),g=R.g,SA=0xf2dfa6;
  R.sch(0,-.6,12,SA,.07);{const n=R.sch(0,-9.4,5.4,0xe6cf94,.075);n.scale.z=2.6}for(let i=0;i<34;i++){const a=i*2.4,r=10.6*Math.sqrt((i+1)/35),x=Math.cos(a)*r,z=Math.sin(a)*r-.4;for(let k=0;k<3;k++)R.i('box',x+k*.5,.1,z+Math.sin(k*1.6+i)*.1,.5,.02,.07,0xe2c888,(k%2-.5)*.4)}
  /* Boote auf dem Sand, Bug zum Wasser, auf Rundhölzern */
  [[-8.6,-5.4,1.35,0],[-4.4,-8,1.75,1],[8.2,-6.2,1.9,2]].forEach(p=>{esBoot(g,p[0],.82,p[1],p[2],p[3]);R.kasten(p[0],p[1],5.6,1.9,p[2]);const c=Math.cos(p[2]),s=Math.sin(p[2]);[-1.3,1.3].forEach(q=>{const b=cyl(.13,2.8,0x9a7a52,p[0]+c*q,.14,p[1]-s*q,g);b.rotation.set(Math.PI/2,0,0);b.rotation.z=-p[2]})});
  R.k(-1.7,-10.3,.6);
  /* Boot schaukelt im Wasser, Fischerin winkt, Seil zum Pfahl */
  {const W=grp(2.4,.42,-16.4,g);esBoot(W,0,0,0,0,3,5.2);const m=euFig(-.5,0,0,heuteO(5,{y:-.5,s:1.2,hut:'hut',hutf:0xf2e2b0}),W);armSchwung(m,'ar',2.6,.4,3,0);bewegt(W,t=>{W.position.y=.42+Math.sin(t*1.1)*.1;W.rotation.x=Math.sin(t*1.3)*.07;W.rotation.z=Math.sin(t*.9)*.05;W.rotation.y=.3+Math.sin(t*.4)*.12});cyl(.12,1.4,0x7a5a3a,-2.4,.6,-12,g,true);R.k(-2.4,-12,.25)}
  /* Schaum am Ufer */
  for(let i=0;i<3;i++){const w=grp(-5+i*5,.14,-13.4,g);for(let k=0;k<5;k++)sph(.5,0xffffff,-2+k,0,Math.sin(k*1.4+i)*.25,w,1.3,.08,.22);bewegt(w,t=>{w.position.z=-13.5+Math.sin(t*.9+i*1.3)*.45})}
  /* Netze: Gestell zum Trocknen, jemand flickt; Schwimmer und Reusenkörbe */
  {[-11,-8.6,-6.2].forEach(x=>{cyl(.09,2.6,0x8a6a4a,x,1.3,.2,g,true);R.k(x,.2,.2)});wkNetz(g,-9.8,.3,.2,2.2,2.1,0,false,0x3a7a8a);wkNetz(g,-7.4,.3,.2,2.2,2.1,0,false,0xc8703a);R.linie(-11,.2,-6.2,.2,.15);wkNetz(g,-5,.16,-2.4,2.4,1.8,.3,true,0x3a7a8a);const m=esSitz(R,-5.2,-2,2.8,2,{hut:'hut',hutf:0x4a6a8a},0xc8703a);armSchwung(m,'ar',1.1,.25,3,0);m.al.rotation.x=-1.1;for(let i=0;i<9;i++)R.i('sph',-11+(i%3)*.5,.28+(i>5?.3:0),1.6+(i%2)*.5,.24,.24,.24,[0xf08a2a,0xf6f2ea,0xd8302a][i%3]);wkKiste(g,-9.2,1.8,1.2,.2,0x2a68b8);wkKiste(g,-7.8,1.7,1.2,-.1,0xd8a030);R.kasten(-8.5,1.75,2.8,1);R.k(-10.5,1.9,.7);korbS(g,-6.6,.06,1.6,null,1.1);wkSeilrolle(g,-5.6,.1,-5.2,1,0xd8c090)}
  /* drei gestreifte Strandhäuschen */
  [[9.6,.2,0xd8302a],[9.9,3,0x2a68b8],[9.3,5.8,0x2a9a5a]].forEach((p,i)=>{const r=-Math.PI/2-(i-1)*.12,H=grp(p[0],0,p[1],g);H.rotation.y=r;box(2.4,3,1.9,0xf8f6f0,0,1.5,0,H,true);for(let k=0;k<5;k++)box(.26,3,1.94,p[2],-1.05+k*.525,1.5,0,H);const K=grp(0,3,0,H);K.rotation.y=Math.PI/2;esKeil(K,1.9,2.4,1,0xf8f6f0,0,0,0);[-1,1].forEach(s=>{const d=box(2.3,.12,1.75,p[2],0,.52,s*.66,K,true);d.rotation.x=s*.69});box(1.1,2.5,.1,0xf8f6f0,0,1.25,1,H);box(.9,2.3,.12,dk(p[2],.85),0,1.2,1.01,H);sph(.07,0xf2c230,.3,1.2,1.1,H);cyl(.2,.05,0xf2f8ff,0,3.4,1,H).rotation.x=Math.PI/2;R.kasten(p[0],p[1],2.5,2,r)});
  /* Sonnenschirme, Handtücher, Leute in der Sonne */
  [[4.2,-3.6,0xd8302a,0xf6f2ea,.1],[5,1.8,0x2a68b8,0xf2c230,-.1],[-4.6,4.6,0x2a9a5a,0xf6f2ea,.08]].forEach((p,k)=>{esSchirm(R,p[0],p[1],p[2],p[3],p[4]);[-1,1].forEach(s=>{const T=grp(p[0]+s*1.25,.12,p[1]+.5,g);T.rotation.y=s*.12;const c=[ES_BUNT[(k*2+(s>0?1:0))%8],0xf6f2ea];for(let i=0;i<6;i++)box(1.3,.04,.42,c[i%2],0,0,-1.05+i*.42,T)})});
  [[5.5,-3.6,Math.PI,1,{s:1}],[2.9,-3.6,Math.PI,6],[6.3,1.8,-2.6,8],[-5.9,4.5,2.6,11]].forEach((p,i)=>{const m=euFig(p[0],p[1],p[2],heuteO(p[3],Object.assign({sitzt:1,y:.04,j:ES_BUNT[(i*3+1)%8],h:ES_BUNT[(i*2)%8]},p[4]||{})),g);R.k(p[0],p[1],.6);if(i===1)armSchwung(m,'ar',1.6,.3,1.3,0)});
  {const b=grp(5,0,-2.2,g);box(.6,.45,.45,0x2a9ad8,0,.3,0,b);box(.62,.1,.47,0xf6f2ea,0,.55,0,b)}
  /* Sandburg mit Türmen und Fähnchen, zwei Kinder bauen */
  {const S=grp(.2,0,-6.6,g),C=0xe2c27e;cyl(1.5,.3,C,0,.2,0,S,true);box(1.5,.7,1.5,C,0,.6,0,S,true);[[-.8,-.8],[.8,-.8],[-.8,.8],[.8,.8]].forEach((p,i)=>{cyl(.3,1.1,C,p[0],.75,p[1],S,true);cone(.34,.45,0xd8b468,p[0],1.5,p[1],S);box(.02,.4,.02,0x8a5a32,p[0],1.85,p[1],S);box(.26,.16,.02,ES_BUNT[i+1],p[0]+.14,1.96,p[1],S)});cyl(.35,1.3,C,0,1.3,0,S);cone(.4,.5,0xd8b468,0,2.2,0,S);box(.4,.45,.06,0x8a6a3a,0,.5,.76,S);for(let i=0;i<8;i++){const a=i/8*6.283;R.i('sph',.2+Math.cos(a)*1.4,.38,-6.6+Math.sin(a)*1.4,.13,.07,.13,[0xf6f2ea,0xf2b8a0][i%2])}R.k(.2,-6.6,1.5)}
  const s1=euR(R,-1.9,-6,1.8,9,{s:1,hut:'muetze',hutf:0xf2c230}),s2=euR(R,2.4,-6.8,-1.5,5,{s:1,sitzt:1,j:0xf08a2a});{const h=inHand(s1,0xd8302a,.6);box(.24,.3,.05,0x2a68b8,0,-.7,.05,h)}armSchwung(s1,'ar',.9,.4,2.6,0);armSchwung(s2,'ar',1.2,.3,3,1);cyl(.24,.36,0xd8302a,1.7,.25,-5.2,g);
  /* zwei Kinder werfen sich einen Wasserball zu */
  {const a=euR(R,-3.4,.6,Math.PI/2,13,{s:1,h:0x2a9ad8}),b=euR(R,2.4,.6,-Math.PI/2,3,{s:1,h:0xe86a9a});[a,b].forEach((m,i)=>{armSchwung(m,'ar',1.8,.6,2,i*3.14);armSchwung(m,'al',1.8,.6,2,i*3.14)});const w=grp(0,0,0,g);sph(.42,0xf6f2ea,0,0,0,w);sph(.43,0xd8302a,0,0,0,w,.35,1,1);sph(.43,0x2a68b8,0,0,0,w,1,1,.3);bewegt(w,t=>{const u=(Math.sin(t)+1)/2;w.position.set(-2.6+u*4.2,2+Math.sin(u*Math.PI)*1.9,.6);w.rotation.z=-u*5})}
  /* Möwen, Muscheln, Seestern, Palmen, Fahne */
  [[-1.2,-10.6],[4.6,-10],[6.4,-10.4]].forEach((p,i)=>{const q=R.P(p[0],p[1]),v=vogelM(scene,0xf6f6f6,0xc8ccd4,1.9);v.position.set(q[0],.1,q[1]);v.rotation.y=i*2});{const q=R.P(0,-10);flieger(q[0],q[1],7,7.5,0,.4,0xf6f6f6,0xaab0b8);flieger(q[0]+3,q[1],5,9,2.4,.45,0xf6f6f6,0xaab0b8)}
  for(let i=0;i<26;i++){const a=i*2.1,r=4+(i*7%8);const x=Math.cos(a)*r,z=-3+Math.sin(a)*r*.9;R.i(i%3?'sph':'con',x,.14,z,.13,.08,.11,[0xf6f2ea,0xf2b8a0,0xe8a0a8,0xf08a2a][i%4],i)}
  [[-9,8,1.1],[7.2,8.8,1],[-12,-2,1]].forEach(p=>{const q=R.P(p[0],p[1]);palme(q[0],q[1],p[2]);R.k(p[0],p[1],.5)});euFahne(...R.P(-4.6,9.6),'pt',4.6);
  deRand(R,30,11,12.4,(x,z)=>z<2)}

/* ---------- Olivenhain mit Ölpresse: knorrige Bäume, Ernte mit Netzen und Stangen, Mühle mit Esel, Pressmatten, Ölkrüge, Brot ---------- */
function ortOlivenhain(){const R=rahmen('Olivenhain mit Ölpresse'),g=R.g,ST=0xb0a692,OL=0x5a6a2a;
  R.sch(0,0,11.8,0xb4ae72,.06);R.sch(0,-2.4,5.6,0xd2bc8e,.08);R.sch(0,6,3.2,0xd2bc8e,.072);
  /* knorrige Olivenbäume mit verdrehtem Stamm */
  [[-9.6,-4,1.15],[-5.8,-9.4,1.1],[0,-10.6,1.2],[6,-9.6,1.1],[10.4,-4.4,1.1],[-7.2,4.4,1.2],[-9.8,1.2,1],[9.8,5,1.1],[6,8.8,1.05],[-5.4,9,1]].forEach((p,i)=>{const q=R.P(p[0],p[1]);olivenbaum(q[0],q[1],p[2]);R.k(p[0],p[1],.75);for(let k=0;k<3;k++){const a=k*2.1+i,b=cyl(.17,1.7*p[2],k%2?0x8a7a66:0x6e6050,p[0]+Math.cos(a)*.28,1*p[2],p[1]+Math.sin(a)*.28,g);b.rotation.set(Math.cos(a)*.35,0,Math.sin(a+1)*.4)}R.i('sph',p[0],.14,p[1],.75,.25,.75,0x7a6a58);
    for(let k=0;k<9;k++){const a=k*.7+i;R.i('sph',p[0]+Math.cos(a)*1.55*p[2],(2+(k*3%5)*.24)*p[2],p[1]+Math.sin(a)*1.55*p[2],.09,.13,.09,k%3?OL:0x3a2a3a)}});
  /* Mühle: rundes Becken, zwei Mahlsteine rollen, Esel geht im Kreis */
  {const M=grp(0,0,-2.6,g);cyl(2,.9,ST,0,.45,0,M,true);cyl(1.75,.05,0x6a7a34,0,.93,0,M);for(let i=0;i<18;i++){const a=i/18*6.283;box(.62,.3,.3,i%2?0xbcb29e:0xa0967f,Math.cos(a)*1.9,.98,Math.sin(a)*1.9,M).rotation.y=-a+Math.PI/2;box(.5,.32,.1,i%2?0x9a907a:0xbab09a,Math.cos(a)*1.98,.35+(i%3)*.15,Math.sin(a)*1.98,M).rotation.y=-a+Math.PI/2}cyl(.16,3,0x7a5230,0,2.2,0,M,true);
    const D=grp(0,0,0,M);const w=[-1,1].map(s=>{const r=grp(s*1,1.72,0,D);const c=cyl(.8,.42,0xc4baa6,0,0,0,r,true);c.rotation.z=Math.PI/2;for(let i=0;i<6;i++){const a=i/6*6.283;box(.46,.14,.14,0x8e8470,0,Math.cos(a)*.6,Math.sin(a)*.6,r)}return r});
    const ba=box(6.2,.16,.16,0x8a5a32,1.3,2.2,0,D,true);box(.12,.9,.12,0x8a5a32,4.2,1.8,0,D);const e=eselM(D);e.position.set(4.3,0,-.3);e.rotation.y=-Math.PI/2;e.scale.setScalar(1.15);const k=grp(0,1.2,0,e);box(.7,.08,.9,0xb8443a,0,.42,0,k);
    bewegt(D,t=>{D.rotation.y=-t*.28;w.forEach((r,i)=>{r.rotation.x=(i?1:-1)*t*.35});if(e.userData.anim)e.userData.anim(t)});R.k(0,-2.6,2.2)}
  /* ausgetretene Spur des Esels und Steinplatten um die Mühle */
  for(let i=0;i<26;i++){const a=i/26*6.283;R.i('box',Math.cos(a)*4.3,.085,-2.6+Math.sin(a)*4.3,1,.02,1.1,i%2?0xbfa472:0xc6ac7a,-a);if(i%2)R.i('box',Math.cos(a)*2.9,.1,-2.6+Math.sin(a)*2.9,.8,.04,.9,0xb4aa96,-a)}
  /* Presse: Holzgestell mit Spindel, Matten gestapelt, Öl läuft in die Wanne */
  {const P=grp(7,0,-2.2,g);P.rotation.y=-.9;box(2.6,.5,1.8,ST,0,.25,0,P,true);[-1.1,1.1].forEach(x=>box(.3,3.6,.4,0x7a4a28,x,2,0,P,true));box(2.8,.4,.5,0x7a4a28,0,3.8,0,P,true);box(1.9,.22,1,0x8a5a32,0,2.35,0,P);for(let i=0;i<8;i++){cyl(.72,.14,i%2?0xb89a5a:0xa08244,0,.66+i*.2,0,P);cyl(.68,.05,0x6a7a34,0,.76+i*.2,0,P)}const sp=grp(0,3.1,0,P);cyl(.14,1.9,0xa87a4a,0,0,0,sp);for(let i=0;i<5;i++)cyl(.19,.05,0x7a5230,0,-.6+i*.28,0,sp);box(2.2,.12,.12,0x9a6a3a,0,-.35,0,sp);bewegt(sp,t=>{sp.rotation.y=Math.sin(t*.7)*.9});const oe=box(.1,.5,.06,0xd8c030,0,.45,.95,P);bewegt(oe,t=>{oe.scale.x=.1+Math.sin(t*5)*.03});box(1.1,.35,.7,0x9a6a3a,0,.2,1.3,P);box(.95,.05,.55,0xd8c030,0,.37,1.3,P);R.kasten(7,-2.2,2.9,2.2,-.9)}
  const pr=euR(R,5.3,-.4,2.3,2,{schuerze:1});armSchwung(pr,'ar',1.8,.25,1.4,0);armSchwung(pr,'al',1.8,.25,1.4,1.5);
  /* Ernte: ausgelegte Netze, Stangen klopfen, Oliven im Netz, Körbe */
  {wkNetz(g,-6.4,.12,6,4.6,3.2,.2,true,0x3a9a5a);wkNetz(g,-8,.1,3.6,3,2.6,-.4,true,0x3a9a5a);for(let i=0;i<46;i++){const a=i*2.4,r=2.1*Math.sqrt(i/46);R.i('sph',-6.8+Math.cos(a)*r,.18,4.8+Math.sin(a)*r,.11,.09,.1,i%3?OL:0x3a2a3a)}
    const a=euR(R,-4,4.6,-Math.PI/2-.1,9,{hut:'hut',hutf:0xe8d8a0}),b=euR(R,-8.4,7.2,2.7,4,{hut:'hut',hutf:0xd8b060});[a,b].forEach((m,i)=>{const h=grp(0,-.78,.05,m.ar),s=cyl(.04,3,0xc8a060,0,-1,0,h);armSchwung(m,'ar',2.3,.25,4,i*2);m.al.rotation.x=-1.7});const c=euR(R,-5.6,7.2,-2.5,13,{s:1,sitzt:1});armSchwung(c,'ar',1.1,.3,2.4,0);
    [[-4.2,6.4],[-3.8,2.9],[-9.6,5.6]].forEach(p=>{korbS(g,p[0],.08,p[1],OL,1.4);R.k(p[0],p[1],.6)})}
  /* Tisch mit Brot, Ölschälchen und Krügen zum Probieren */
  {const T=tischL(g,5.4,3.6,3,1.4,0xa87a4a,.3);box(3.1,.03,1,0xf6f2ea,0,1.02,0,T);[[-1,0],[-.7,.25],[.2,-.1]].forEach(p=>{sph(.28,0xb8783a,p[0],1.16,p[1],T,1.4,.6,.8)});for(let i=0;i<4;i++)box(.34,.06,.24,0xf0d8a0,-.2+i*.22,1.07,.35,T);[[.75,.2],[1.1,-.25]].forEach(p=>{cyl(.2,.08,0xfafcff,p[0],1.08,p[1],T);cyl(.16,.03,0xd8c030,p[0],1.12,p[1],T)});[[.8,-.35],[-1.2,-.4]].forEach(p=>{cyl(.12,.45,0x9ab04a,p[0],1.26,p[1],T);cyl(.05,.2,0x9ab04a,p[0],1.55,p[1],T)});R.kasten(5.4,3.6,3.1,1.5,.3)}
  const vk=euR(R,6.1,2.2,.2,1,{schuerze:1});armSchwung(vk,'ar',1.5,.25,1.5,0);[[4.2,5.4,2.9,6],[5.8,5.4,-2.9,13,{s:1}]].forEach((p,i)=>{const m=euR(R,p[0],p[1],p[2],p[3],p[4]);box(.3,.06,.22,0xf0d8a0,0,-.85,.1,m.ar);armSchwung(m,'ar',1.8,.4,1.2,i*2)});
  /* große Tonkrüge mit Öl, Kisten mit Oliven */
  [[8.8,1.2,1.7],[9.7,2.2,1.4],[9.9,.2,1.5],[4,-7.6,1.5],[5,-6.9,1.2],[2.9,-7.9,1.2]].forEach((p,i)=>{gefaess(g,p[0],.05,p[1],p[2],[0xb8703a,0xa8603a,0xc8804a][i%3]);R.k(p[0],p[1],.36*p[2])});[[-4.4,-6.4,.4],[-3,-7.2,.2]].forEach(p=>esKiste(R,p[0],p[1],p[2],OL));
  const mu=euR(R,-5.4,-5.2,.9,10,{hut:'kopftuch',hutf:0xf2c230});armSchwung(mu,'ar',1.1,.4,2,0);{const h=inHand(mu,0x9a6a3a,1,.06);box(.5,.06,.4,0xc89a5a,0,-1.05,.1,h)}
  /* Trockenmauer aus Feldsteinen hinten und seitlich */
  {const L=[[[-11.4,.4],[-10.4,-5.2]],[[-10,-6],[-4,-11]],[[-2,-11.6],[4.4,-11.3]],[[6.4,-10.9],[11,-5.4]]];L.forEach((l,q)=>{const a=l[0],b=l[1],dx=b[0]-a[0],dz=b[1]-a[1],W=Math.hypot(dx,dz),ry=Math.atan2(-dz,dx),n=Math.round(W/.62);for(let j=0;j<3;j++)for(let i=0;i<n;i++){const u=(i+.5+(j%2)*.3)/n;R.i('box',a[0]+dx*u,.2+j*.34,a[1]+dz*u,.56+((i+j)%3)*.06,.32,.6+((i*j)%2)*.1,[0xb8ae9a,0xa39a86,0xc6bca8,0x968c78][(i*3+j+q)%4],ry+((i%3)-1)*.06)}R.linie(a[0],a[1],b[0],b[1],.4)})}
  /* Lavendel, Eidechse, Schmetterlinge, Fahne, Bank */
  R.kasten(8.6,6.1,2.6,1.4,.75);for(let i=0;i<30;i++){const x=7.4+(i%6)*.5,z=6.2+Math.floor(i/6)*.45-(i%6)*.5;if(Math.hypot(x,z)<11.6){R.i('con',x,.4,z,.16,.8,.16,0x6a9a5a);R.i('sph',x,.8,z,.11,.26,.11,0x8a5ac8)}}
  {const q=R.P(8.2,6);falter(q[0],q[1],1.6,1.6,0,0xf2c230);falter(q[0],q[1],2,1.9,2,0xffffff);const p=R.P(0,-5);flieger(p[0],p[1],7,8,1,.45,0x6a5038,0xd8c8a8)}
  deRand(R,44,9.8,11.8,(x,z)=>z<-5)}

function etappeES(){[ortOrangenhain,ortFlamenco,ortKathedrale,ortFliesen,ortStrand,ortOlivenhain].forEach(f=>{try{f()}catch(e){console.error('Fehler in '+f.name+':',e)}})}
/* ---------- Teil fr.js ---------- */
/* ==================== Gebiet Frankreich (6 Orte, Kürzel fr) ==================== */
/* Lokale Koordinaten je Ort: +z zeigt zum Stichweg (Eingang). Der Streifen |x|<2.5 vom Eingang bis etwa zur Mitte bleibt frei. */
/* Feinere Rundformen (16 Ecken) für Türme, Käseräder und Brunnen; Walmdach-Stumpf mit flachen Seiten; Käsekeil */
const FR_ZYL=new THREE.CylinderGeometry(1,1,1,16),FR_KEG=new THREE.ConeGeometry(1,1,16),FR_SCHIEFER=0x56687e,FR_STEIN=0xfffaee,FR_STEIND=0xeaddc0;
const FR_WALM=(function(){const g=new THREE.CylinderGeometry(.36,.7071,1,4).toNonIndexed();g.rotateY(Math.PI/4);g.computeVertexNormals();return g})();
const FR_KEIL=(function(){const s=new THREE.Shape();s.moveTo(0,0);for(let i=0;i<=5;i++){const a=-.36+i*.144;s.lineTo(Math.cos(a),Math.sin(a))}s.lineTo(0,0);const g=new THREE.ExtrudeGeometry(s,{depth:1,bevelEnabled:false});g.rotateX(-Math.PI/2);return g})();
const FR_HOERN=new THREE.TorusGeometry(.17,.075,4,6,Math.PI*1.15);
/* hellerer Farbton (ohne Überlauf) */
const frHell=(c,f)=>{const q=new THREE.Color(c);return q.lerp(new THREE.Color(0xffffff),f).getHex()};
function frZyl(r,h,c,x,y,z,par,s){return mesh(FR_ZYL,c,x,y,z,r,h,r,par,s)}
function frKeg(r,h,c,x,y,z,par,s){return mesh(FR_KEG,c,x,y,z,r,h,r,par,s)}
/* Walmdach: unten w x d, Höhe h, Unterkante bei y */
function frWalm(w,d,h,c,x,y,z,par){return mesh(FR_WALM,c,x,y+h/2,z,w,h,d,par,true)}
/* viele Streben (von a nach b, Dicke t) als ein einziges Teil: spart Zeichenaufrufe */
function frGitter(par,liste,col){const P=[],N=[],gb=gBox.toNonIndexed(),bp=gb.attributes.position,bn=gb.attributes.normal,M=new THREE.Matrix4(),Q=new THREE.Quaternion(),v=new THREE.Vector3(),U=new THREE.Vector3(0,1,0);
  liste.forEach(s=>{const a=s[0],b=s[1],t=s[2]||.1,dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],L=Math.hypot(dx,dy,dz);if(L<.01)return;Q.setFromUnitVectors(U,v.set(dx/L,dy/L,dz/L));M.compose(new THREE.Vector3((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2),Q,new THREE.Vector3(t,L+t*.5,t));
    for(let i=0;i<bp.count;i++){v.fromBufferAttribute(bp,i).applyMatrix4(M);P.push(v.x,v.y,v.z);v.fromBufferAttribute(bn,i).applyQuaternion(Q);N.push(v.x,v.y,v.z)}});
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));const m=new THREE.Mesh(g,mat(col));m.castShadow=true;par.add(m);return m}
/* Bistrostuhl: Sitz bei 0,66, Lehne hinten (lokal -z) */
function frStuhl(par,x,z,rot,col){const g=grp(x,0,z,par),c=col||0x3a8a6a;g.rotation.y=rot||0;frZyl(.4,.07,c,0,.64,0,g);[[-.26,-.26],[.26,-.26],[-.26,.26],[.26,.26]].forEach(p=>box(.05,.62,.05,0x2a2a2e,p[0],.31,p[1],g));[-.28,.28].forEach(s=>box(.05,.75,.05,0x2a2a2e,s,1,-.32,g));box(.66,.3,.06,c,0,1.25,-.32,g);return g}
/* sitzende Person auf einem Stuhl (mit Hindernis) */
function frSitz(R,x,z,rot,i,o,col){frStuhl(R.g,x,z,rot,col);const oo=o||{};R.k(x,z,.5);return euR(R,x,z,rot,i,Object.assign({sitzt:1,y:(oo.s===1?.5:.6)},oo))}
/* rundes Tischchen */
function frTisch(R,x,z,col){const g=grp(x,0,z,R.g);frZyl(.78,.08,col||0xf2f2ee,0,1,0,g,true);frZyl(.8,.04,0xc8a860,0,.97,0,g);cyl(.06,.95,0x2a2a2e,0,.48,0,g);cyl(.34,.06,0x2a2a2e,0,.03,0,g);R.k(x,z,.7);return g}
function frTasse(par,x,y,z,col){cyl(.14,.02,0xf6f6f2,x,y+.01,z,par);cyl(.075,.11,col||0xf6f6f2,x,y+.07,z,par);cyl(.06,.02,0x5a3a22,x,y+.125,z,par)}
/* Croissant: gebogenes Hörnchen mit dicker Mitte und Streifen */
function frCroissant(par,x,y,z,s,ry){const g=grp(x,y,z,par);g.rotation.y=ry||0;g.scale.setScalar(s||1);const m=new THREE.Mesh(FR_HOERN,mat(0xd8923a));m.rotation.x=-Math.PI/2;g.add(m);sph(.12,0xe0a048,0,.02,-.17,g,1.15,.85,.9);[-1,1].forEach(q=>sph(.1,0xc8822e,q*.12,.02,-.12,g,.9,.85,1));return g}
/* Baguette (liegt entlang x) mit hellen Schnitten */
function frBaguette(par,x,y,z,l,ry){const g=grp(x,y,z,par);g.rotation.y=ry||0;sph(1,0xc88a3e,0,0,0,g,l/2,.1,.12);for(let i=0;i<4;i++)box(.06,.03,.16,0xf0d090,(i-1.5)*l*.18,.09,0,g).rotation.y=.6;return g}
/* Markise: gestreiftes schräges Dach, Vorderkante bei +z, mit Zackenrand */
function frMarkise(par,x,y,z,w,t,c1,c2,nei){const v=Math.tan(nei||.28), g=grp(x,y,z,par),n=Math.round(w/.7),b=w/n;for(let i=0;i<n;i++){const c=i%2?c2:c1,q=box(b,.07,t,c,-w/2+b*(i+.5),-t*v/2,t/2,g);q.rotation.x=nei||.28;box(b,.3,.06,c,-w/2+b*(i+.5),-t*v-.13,t*.98,g)}return g}
/* geschnittener Würfelbaum in Kübel oder Erde (instanziert, mit Hindernis) */
function frWuerfelbaum(R,x,z,s){s=s||1;R.i('cyl',x,1.3*s,z,.16*s,2.6*s,.16*s,0x6a5a48);R.i('box',x,3.7*s,z,2.3*s,2.3*s,2.3*s,0x4a9040);R.i('box',x,4.95*s,z,1.9*s,.3*s,1.9*s,0x5aa04c);R.i('box',x,.05,z,1.5*s,.1,1.5*s,0x8a6a48);R.k(x,z,.4*s)}
/* Wiesenblumen und Gras am Rand (wie deRand, mit eigenen Farben) */
function frRand(R,n,r0,r1,farben,ohne){for(let i=0;i<n;i++){const a=i/n*6.283+i*.29,q=r0+(r1-r0)*((i*7)%10)/10,x=Math.cos(a)*q,z=Math.sin(a)*q;if(Math.abs(x)<3&&z>0||ohne&&ohne(x,z))continue;const p=R.P(x,z);if(imSee(p[0],p[1],.6)||wegAbstand(p[0],p[1])<2.4)continue;
  if(i%4===0)R.i('con',x,.32,z,.1,.64,.1,0x4aa040);else{R.i('cyl',x,.2,z,.03,.4,.03,0x3f9a46);R.i('blm',x,.42,z,.14,.11,.14,farben[i%farben.length])}}}
/* Picknickdecke mit Karos, Baguette, Käse, Trauben, Korb */
function frDecke(par,x,z,ry,col){const G=grp(x,0,z,par);G.rotation.y=ry;box(3,.04,2.4,0xf6f2ea,0,.13,0,G);for(let i=0;i<6;i++)for(let j=0;j<5;j++)if((i+j)%2)box(.5,.045,.48,col,-1.25+i*.5,.14,-.96+j*.48,G);
  korbS(G,1,.15,-.7,0xd8302a,.7);frBaguette(G,-.2,.27,.1,1.1,.4);frKeilK(G,.5,.16,.5,.4,.18,0xf2c84a,1);frTrauben(G,-.8,.3,-.5,.8,0x6a3a8a);cyl(.09,.4,0xe89a2a,.2,.36,-.5,G);cyl(.07,.16,0xd8eef6,.45,.24,-.2,G);return G}
/* Käsekeil (Spitze bei x=0), r lang, h hoch; kleine Löcher */
function frKeilK(par,x,y,z,r,h,col,ry){const g=grp(x,y,z,par);g.rotation.y=ry||0;mesh(FR_KEIL,col||0xf2c84a,0,0,0,r,h,r,g);sph(r*.09,dk(col||0xf2c84a,.78),r*.6,h,0,g,1,.2,1);sph(r*.07,dk(col||0xf2c84a,.78),r*.8,h,r*.15,g,1,.2,1);return g}
/* Käserad mit heller Oberseite */
function frRad(par,x,y,z,r,h,rinde,hell){frZyl(r,h,rinde,x,y+h/2,z,par,true);frZyl(r*.9,.02,hell||frHell(rinde,.3),x,y+h+.005,z,par)}
function frTrauben(par,x,y,z,s,col){for(let i=0;i<9;i++)sph(.1*s,i%3?col:frHell(col,.2),x+((i%3)-1)*.13*s,y-.04*s*(i%2)-(i>5?.1*s:0),z+(Math.floor(i/3)-1)*.12*s,par);box(.03,.14*s,.03,0x6a8a3a,x,y+.14*s,z,par)}

/* ---------- Eiffelturm: Gitterturm mit vier geschwungenen Beinen, Bögen, drei Plattformen, Aufzügen; Rasen, Karussell, Crêpe-Stand ---------- */
function ortEiffelturm(){const R=rahmen('Eiffelturm'),g=R.g,E=0x8a6546,EH=0xa47c58,ED=0x6e4e36;
  R.sch(0,0,15.4,0xd8cba8,.06);
  [-1,1].forEach(s=>{box(6.2,.08,8,0x86bd58,s*7.8,.06,8,g);box(1.7,.16,7,0x6a4a32,s*3.5,.08,9,g);R.kasten(s*3.5,9,1.7,7);
    for(let i=0;i<11;i++)for(let j=0;j<3;j++){const x=s*3.5+(j-1)*.5,z=5.8+i*.64;R.i('blm',x,.36,z,.22,.2,.24,[0x3a5ac8,0xf6f6f2,0xd8303a][j]);R.i('con',x+.12,.22,z+.2,.1,.3,.1,0x3f8a3a)}});
  const T=grp(0,0,-4,g),PW=[[0,5.9],[2.4,4.85],[5,3.9],[7.2,3.05],[9.6,2.3],[13,1.5],[17,1],[21.6,.62]],PL=[[0,2.4],[2.4,1.95],[5,1.6],[9.6,1.15]];
  const f=(L,y)=>{for(let i=1;i<L.length;i++)if(y<=L[i][0]){const a=L[i-1],b=L[i];return a[1]+(b[1]-a[1])*(y-a[0])/(b[0]-a[0])}return L[L.length-1][1]},w=y=>f(PW,y),lw=y=>f(PL,y);
  const gr=[],du=[];
  /* vier Beine: je vier Kanten, gekreuzte Streben */
  [[1,1],[1,-1],[-1,1],[-1,-1]].forEach(s=>{const ecke=(y,k)=>{const o=w(y),i=o-lw(y),q=[[o,o],[o,i],[i,i],[i,o]][k];return[s[0]*q[0],y,s[1]*q[1]]};
    [[.6,1.9,3.3,4.7],[5.3,6.7,8.1,9.4]].forEach((Y,e)=>{for(let j=0;j<3;j++)for(let k=0;k<4;k++){const k2=(k+1)%4;gr.push([ecke(Y[j],k),ecke(Y[j+1],k),e?.2:.28]);du.push([ecke(Y[j],k),ecke(Y[j+1],k2),.1],[ecke(Y[j],k2),ecke(Y[j+1],k),.1],[ecke(Y[j+1],k),ecke(Y[j+1],k2),.12])}});
    const c=s.map(q=>q*4.7);box(3.1,.5,3.1,0xc8bfa8,c[0],.25,c[1],T,true);box(2.7,.35,2.7,0xdcd4be,c[0],.65,c[1],T);R.kasten(c[0],c[1]-4,3.1,3.1)});
  /* Säule darüber */
  {const Y=[9.9,11.5,13,14.5,15.9,17.2,18.4,19.6,20.6,21.5],e=(y,k)=>{const o=w(y);return[[1,1],[1,-1],[-1,-1],[-1,1]][k].map(q=>q*o)};for(let j=0;j<9;j++)for(let k=0;k<4;k++){const a=e(Y[j],k),b=e(Y[j+1],k),c=e(Y[j],(k+1)%4),d=e(Y[j+1],(k+1)%4);gr.push([[a[0],Y[j],a[1]],[b[0],Y[j+1],b[1]],.2]);du.push([[a[0],Y[j],a[1]],[d[0],Y[j+1],d[1]],.09],[[c[0],Y[j],c[1]],[b[0],Y[j+1],b[1]],.09],[[b[0],Y[j+1],b[1]],[d[0],Y[j+1],d[1]],.1])}}
  /* Bögen zwischen den Beinen */
  for(let k=0;k<4;k++){const pt=(u,r)=>{const x=-Math.cos(u*Math.PI)*(3.55+r),y=.9+Math.sin(u*Math.PI)*(3.2+r*.9),z=w(Math.max(0,y))-.1;return k===0?[x,y,z]:k===1?[z,y,-x]:k===2?[-x,y,-z]:[-z,y,x]};
    for(let i=0;i<12;i++){gr.push([pt(i/12,0),pt((i+1)/12,0),.16],[pt(i/12,.55),pt((i+1)/12,.55),.16]);du.push([pt(i/12,0),pt((i+1)/12,.55),.08],[pt(i/12,0),pt(i/12,.55),.08])}}
  frGitter(T,gr,E);frGitter(T,du,EH);
  /* Plattformen mit Geländer und Pavillons */
  [[5,9.2,.5],[9.6,5.9,.45],[21.7,2.2,.3]].forEach((p,i)=>{box(p[1],p[2],p[1],E,0,p[0],0,T,true);box(p[1]+.3,.14,p[1]+.3,ED,0,p[0]+p[2]/2,0,T);const q=[],h=p[1]/2+.05,y=p[0]+p[2]/2,n=i===0?12:i===1?8:4,H=i===2?.6:.8;
    [[1,0],[-1,0],[0,1],[0,-1]].forEach(d=>{const P=u=>d[0]?[d[0]*h,0,u*h]:[u*h,0,d[1]*h];const a=P(-1),b=P(1);q.push([[a[0],y+H,a[2]],[b[0],y+H,b[2]],.09]);for(let j=0;j<n;j++){const c=P(-1+2*j/n);q.push([[c[0],y,c[2]],[c[0],y+H,c[2]],.06])}});frGitter(T,q,EH)});
  [[0,3.2,0],[0,-3.2,0],[3.2,0,1],[-3.2,0,1]].forEach(p=>{const b=grp(p[0],5.2,p[1],T);b.rotation.y=p[2]*Math.PI/2;box(3.4,1.1,1.1,0xb8482e,0,.6,0,b);box(3.2,.6,1.14,0xbfe0ea,0,.7,0,b);box(3.6,.12,1.3,ED,0,1.2,0,b)});
  box(1.3,.9,1.3,E,0,22.3,0,T);box(1.1,.4,1.34,0xbfe0ea,0,22.4,0,T);box(1.34,.4,1.1,0xbfe0ea,0,22.4,0,T);frKeg(.9,.9,ED,0,23.2,0,T);cyl(.1,2.2,0xd8dce0,0,24.6,0,T);sph(.18,0xffe070,0,25.8,0,T);
  euFahne(0,0,'fr',1.4,grp(1,21.8,-1,T));
  /* Gäste auf der ersten Plattform */
  [[-2.6,4.15,0,21],[2.7,4.15,.1,24]].forEach((p,i)=>{const m=euFig(p[0],p[1],p[2],heuteO(p[3],{s:.8,y:5.25}),T);if(i===0)armSchwung(m,'ar',2.7,.3,4,0)});
  /* Aufzug schräg im Bein bis zur zweiten Plattform, zweiter Aufzug oben in der Säule */
  {const c=grp(0,0,0,T);box(1,1.3,1,0xe8b830,0,0,0,c);box(1.04,.5,.7,0x9ad0e8,0,.15,0,c);box(.7,.5,1.04,0x9ad0e8,0,.15,0,c);box(1.1,.12,1.1,0xb8482e,0,.7,0,c);bewegt(c,t=>{const u=.5-.5*Math.cos(t*.28),y=1.3+u*7.2,q=w(y)-lw(y)/2;c.position.set(q,y,q)});
    const d=grp(0,0,0,T);box(.62,.9,.62,0xd8302a,0,0,0,d);box(.65,.35,.45,0xbfe0ea,0,.1,0,d);box(.45,.35,.65,0xbfe0ea,0,.1,0,d);bewegt(d,t=>{d.position.y=15.4-5*Math.cos(t*.33+1)})}
  /* Fotos vor dem Turm */
  const ph=euR(R,-2,5,Math.PI,6,{});ph.ar.rotation.x=-1.5;ph.al.rotation.x=-1.5;box(.4,.3,.2,0x2a2a2e,0,-.95,.15,ph.ar);
  euR(R,-2.7,1.3,0,1,{});const ps=euR(R,-1.3,1.2,0,2,{s:1});armSchwung(ps,'ar',2.8,.3,3.4,0);
  const sf=euR(R,5.4,3.4,.3,11,{});sf.ar.rotation.x=-2;box(.2,.36,.05,0x2a2a2e,0,-.95,.12,sf.ar);
  /* Picknick auf dem Rasen */
  frDecke(g,-8.4,8,.3,0xd8302a);frDecke(g,7.8,9,-.3,0x2a68b8);
  [[-10,8.2,Math.PI/2+.3,3],[-6.9,7.4,-Math.PI/2+.3,4],[6.2,8.7,Math.PI/2-.3,10],[9.4,9.5,-Math.PI/2-.3,13,{s:1}]].forEach((p,i)=>{const m=euR(R,p[0],p[1],p[2],p[3],Object.assign({sitzt:1,y:.12},p[4]||{}));R.k(p[0],p[1],.5);if(i%2===0)armSchwung(m,'ar',1.4,.3,1.8,i)});
  /* Karussell mit Pferden */
  {const K=grp(11,0,1.4,g);frZyl(2.6,.3,0xd8b878,0,.15,0,K,true);frZyl(.35,4,0xf2e6c8,0,2.2,0,K);const d=grp(0,.3,0,K);frZyl(2.4,.1,0xb8442e,0,.05,0,d);
    for(let i=0;i<4;i++){const a=i/4*6.283,q=grp(Math.cos(a)*1.75,0,Math.sin(a)*1.75,d);q.rotation.y=-a-Math.PI/2;cyl(.05,3.3,0xe8c050,0,1.65,0,q);const p=pferdM(q,[0xf6f2ea,0xc88a4a,0xf2c8d0,0x8ab8d8,0xf6e0a0][i],[0xd8302a,0x2a68b8,0xf2c230,0x8a4ab0,0x3a9a5a][i]);delete p.userData.anim;p.traverse(o=>{if(o.userData.anim)delete o.userData.anim});p.scale.setScalar(.6);p.position.y=.35;if(i%2===0)mfig(-.05,0,Math.PI/2,heuteO(30+i,{s:.75,sitzt:1,y:1.5}),q)}
    for(let i=0;i<10;i++){const a=(i+.5)/10*6.283,b=box(1.55,.5,.06,i%2?0xf6f2ea:0x2a68b8,Math.cos(a)*2.45,3.45,Math.sin(a)*2.45,d);b.rotation.y=-a+Math.PI/2;sph(.09,0xffe070,Math.cos(a)*2.5,3.15,Math.sin(a)*2.5,d)}
    frKeg(2.75,1.5,0xd8303a,0,4.4,0,K,true);frKeg(1.5,.82,0xf6f2ea,0,4.78,0,K);sph(.2,0xe8c050,0,5.25,0,K);bewegt(d,t=>{d.rotation.y=t*.45});R.k(11,1.4,2.75)}
  /* Crêpe-Stand */
  {const C=grp(-11.2,0,-4.6,g);C.rotation.y=Math.PI/2;box(3.4,1.05,1.2,0x2a6a9a,0,.52,0,C,true);box(3.6,.1,1.4,0xf2e6c8,0,1.08,0,C);[-1.6,1.6].forEach(x=>[-1.3,.5].forEach(z=>{const q=z>0?3.25:3.8;cyl(.06,q,0xf2f2ee,x,q/2,z,C)}));frMarkise(C,0,3.9,-1.5,3.8,2.6,0x2a6a9a,0xf6f2ea);
    cyl(.42,.08,0x2a2a2e,-.8,1.17,0,C);cyl(.38,.02,0xe8b868,-.8,1.22,0,C);cyl(.42,.08,0x2a2a2e,.2,1.17,0,C);cyl(.38,.02,0xf0cc80,.2,1.22,0,C);[0,1,2].forEach(i=>cyl(.09,.26,[0xd8302a,0x6a3a1a,0xf2c230][i],1+i*.25,1.26,-.2,C));cone(.16,.4,0xf0cc80,1.3,1.25,.3,C).rotation.x=Math.PI;R.kasten(-11.2,-4.6,1.5,3.6)}
  const cr=euR(R,-12.9,-4.4,Math.PI/2,14,{schuerze:1});armSchwung(cr,'ar',1.2,.25,3,0);inHand(cr,0xb88a50,.5,.06);
  const ck=euR(R,-9,-4.8,-1.7,5,{s:1});{const h=grp(0,-.85,.1,ck.ar);cone(.2,.5,0xf0cc80,0,-.1,0,h).rotation.x=Math.PI}armSchwung(ck,'ar',1.9,.2,2,1);
  /* Kind läuft mit einem Luftballon */
  {const m=euLaeufer(R,[[-1.9,-1.4],[1.9,-1.4],[2,-6.4],[-2,-6.4]],1.7,0,heuteO(7,{s:1}));m.ar.rotation.x=-2.3;const b=grp(0,-.8,0,m.ar);b.rotation.x=2.3;cyl(.015,1.3,0xf6f6f2,0,.65,0,b);sph(.36,0xe0303a,0,1.6,0,b,1,1.2,1)}
  /* Kugelspiel (Boule) hinter dem Turm */
  {const K=grp(0,0,-12.9,g);box(9,.06,2.8,0xc8b48c,0,.08,0,K);[[0,1.4,9,.14],[0,-1.4,9,.14],[4.5,0,.14,2.9],[-4.5,0,.14,2.9]].forEach(p=>box(p[2],.2,p[3],0x8a6a44,p[0],.1,p[1],K));[[2.6,.3],[3.2,-.4],[2.1,-.6],[3.5,.5]].forEach(p=>sph(.17,0xb8c0c8,p[0],.27,p[1],K));sph(.09,0xd8303a,2.9,.2,0,K);
    const b=grp(0,0,0,K);sph(.17,0xd0d8e0,0,0,0,b);bewegt(b,t=>{const u=Math.min(1,(t*.45)%1.6);b.position.set(-3.1+u*5.3,.28+Math.sin(u*Math.PI)*2+(1-u)*1,-.1)});
    const w=euR(R,-3.9,-12.9,Math.PI/2,20,{});armSchwung(w,'ar',.9,.8,2.83,0);euR(R,.6,-14.6,.5,23,{hr:0xe0dcd4});const z=euR(R,4.9,-11.4,-2.2,26,{});armSchwung(z,'ar',2,.3,2.6,1);}
  {R.sch(9.2,-8.6,1.5,0x6a4a32,.14);for(let i=0;i<34;i++){const a=i*2.4,q=.22*Math.sqrt(i);R.i('blm',9.2+Math.cos(a)*q,.36,-8.6+Math.sin(a)*q,.2,.2,.2,i<8?0xf2c230:i<20?0xf6f6f2:0xd8303a)}R.k(9.2,-8.6,1.4)}
  /* geschnittene Bäume, Bänke, Laternen, Tauben */
  [[-13.2,1.2],[-12.6,-9],[-8.6,-12],[7.6,-13.2],[12.6,-6.6],[-12.4,5.4],[13.2,5.8]].forEach(p=>frWuerfelbaum(R,p[0],p[1],.95));
  [[9.8,-4.2,-1.2],[-9.4,-8.6,.6]].forEach((p,k)=>{const q=R.P(p[0],p[1]);mbank(q[0],q[1],p[2]+R.ry,0x3a7a4a);});[[5,13.2],[-5,13.2]].forEach(p=>{const q=R.P(p[0],p[1]);mlaterne(q[0],q[1])});
  [[1.2,3.6],[2,4.4],[.6,4.9],[3,3.2]].forEach((p,i)=>{const q=R.P(p[0],p[1]);sitz(q[0],.07,q[1],i*1.7,2,1.2)});
  euFahrrad(9.6,12,.4,0x2a68b8,g);R.kasten(9.6,12,1.6,.5,.4);
  frRand(R,50,13.8,15.4,[0xf6f6f2,0xd8303a,0x5a7ad8],(x,z)=>z>12)}

/* ---------- Straßencafé: Stadthaus mit offenem Laden, Markise, runde Tische, Bedienung mit Tablett, Akkordeon ---------- */
function ortStrassencafe(){const R=rahmen('Straßencafé mit Croissants'),g=R.g;
  R.sch(0,0,9.8,0xcfc6b4,.06);for(let i=0;i<11;i++)for(let j=0;j<11;j++){const x=-8+i*1.6,z=-3+j*1.15+(i%2)*.5;if((i*3+j*5)%4||x*x+z*z>84)continue;R.i('box',x,.07,z,1,.03,.7,0xb4aa98)}
  /* Haus: unten offener Laden, oben zwei Stockwerke mit Balkonen, graublaues Dach mit Gauben */
  const X=1,H=grp(X,0,-5.8,g),W=0xfff8e6,WD=0xeaddc0;
  box(10.6,.12,4.6,0xc88a5a,0,.06,0,H);for(let i=0;i<8;i++)for(let j=0;j<4;j++)if((i+j)%2)box(1.2,.03,1.05,0xf2e6d0,-4.2+i*1.2,.125,-1.65+j*1.1,H);
  box(11,4,.3,0xe8d2a8,0,2,-2.3,H,true);[-1,1].forEach(s=>box(.35,4,4.8,W,s*5.35,2,0,H,true));[-1,1].forEach(s=>{box(1.5,4,.4,0x1f5a4a,s*4.6,2,2.2,H,true);box(1,2,.08,0xbfe0ea,s*4.6,2.2,2.42,H)});box(11,.6,.42,0x1f5a4a,0,3.85,2.2,H);
  box(11,3.8,4.9,W,0,5.9,0,H,true);box(11.4,.22,5.2,WD,0,4.1,0,H);box(11.4,.25,5.3,WD,0,7.85,0,H);frWalm(11.2,5.1,2.4,FR_SCHIEFER,0,7.95,0,H);box(5.9,.18,2.8,dk(FR_SCHIEFER,.8),0,10.35,0,H);
  [-3.9,-1.3,1.3,3.9].forEach((x,i)=>{box(1.15,2.3,.1,0xbfe0ea,x,5.85,2.48,H);box(.07,2.3,.14,0xf6f6f2,x,5.85,2.5,H);[-.82,.82].forEach(d=>box(.42,2.4,.1,0x7a9ab0,x+d,5.85,2.5,H));box(1.9,.1,.6,WD,x,4.62,2.72,H);const q=[];for(let j=0;j<8;j++)q.push([[x-.9+j*.257,4.65,2.98],[x-.9+j*.257,5.3,2.98],.04]);q.push([[x-.95,5.3,2.98],[x+.95,5.3,2.98],.07]);frGitter(H,q,0x2a2a2e);
    for(let j=0;j<4;j++)sph(.16,i%2?0xe0405a:0xf6f2ea,x-.6+j*.4,5.02,2.82,H);
    if(i<3){const d=grp(-3+i*3,8.95,1.7,H);box(1.1,1.4,1,W,0,0,0,d);box(.75,.95,.1,0xbfe0ea,0,.02,.52,d);frWalm(1.35,1.3,.5,dk(FR_SCHIEFER,.9),0,.7,0,d)}});
  /* Rückseite und Seiten: Fenster, Hintertür, Efeu */
  [-3.9,-1.3,1.3,3.9].forEach((x,i)=>{box(1.1,1.7,.1,0x8ab8d0,x,5.95,-2.48,H);box(.07,1.7,.14,0xf6f6f2,x,5.95,-2.5,H);[-.78,.78].forEach(d=>box(.4,1.8,.1,0x7a9ab0,x+d,5.95,-2.5,H));if(i!==1){box(1.1,1.4,.1,0x8ab8d0,x,2.3,-2.48,H);box(1.35,.12,.3,WD,x,1.5,-2.55,H)}});box(1.3,2.8,.12,0x1f5a4a,-1.3,1.45,-2.5,H);sph(.07,0xe8c050,-.85,1.4,-2.6,H);box(11.05,.5,.12,WD,0,.3,-2.46,H);
  [-1,1].forEach(s=>[-1.1,1.1].forEach(z=>[2.3,5.95].forEach(y=>{box(.1,1.5,.9,0x8ab8d0,s*(y>4?5.53:5.55),y,z,H);box(.14,1.5,.07,0xf6f6f2,s*(y>4?5.53:5.55),y,z,H)})));for(let i=0;i<26;i++)R.i('blm',X+5.1-((i*7)%10)*.16,.5+i*.17,-8.35,.42,.34,.16,[0x3f8a3a,0x4f9a44,0x357a34][i%3]);
  [-4.4,4.4].forEach(x=>{box(.8,2.4,1.1,0xc87a52,x,9.9,-1.2,H,true);[-.2,.2].forEach(d=>cyl(.12,.4,0x9a4a32,x+d,11.2,-1.2,H))});rauch(H,4.4,11.3,-1.2);
  frMarkise(H,0,4.06,2.4,9.2,2.3,0xd8303a,0xf6f2ea,.1);
  R.kasten(X,-8.1,11,.4);R.kasten(X-5.35,-5.8,.4,4.8);R.kasten(X+5.35,-5.8,.4,4.8);R.kasten(X-4.6,-3.6,1.5,.45);R.kasten(X+4.6,-3.6,1.5,.45);
  /* Theke mit Croissants, Baguettes, Törtchen; Regal dahinter */
  {const T=grp(X,0,-5.7,g);box(5,1,.9,0x8a5a32,0,.5,0,T,true);box(5.2,.1,1.05,0xf2ece0,0,1.05,0,T);for(let i=0;i<5;i++)box(.8,.7,.04,0x2f7a64,-2+i,.5,.46,T);
    box(2.7,.04,.8,0xd8dce0,-1.1,1.12,0,T);for(let i=0;i<5;i++)for(let j=0;j<2;j++)frCroissant(T,-2.1+i*.5,1.22,-.15+j*.4,1.15,.3);[0,1,2].forEach(i=>{cyl(.17,.1,0xd8a050,.75+i*.4,1.15,.1,T);sph(.12,[0xe0304a,0xf2c230,0x6a3a8a][i],.75+i*.4,1.23,.1,T,1,.6,1)});deTorte(T,2.1,1.1,0,.55);
    box(.45,.8,.45,0xb8482e,2.2,1.5,-1.75,T);
    const S=grp(0,0,-1.95,T);[1.3,2.1,2.9].forEach(y=>box(4.6,.08,.6,0x8a5a32,-.4,y,0,S));[-2.7,1.9].forEach(x=>box(.1,3,.6,0x6a4226,x,1.5,0,S));for(let i=0;i<6;i++)frBaguette(S,-2.1+i*.62,1.46,0,1,1.35);for(let i=0;i<5;i++)sph(.26,0xb8783a,-2+i*.75,2.32,0,S,1.1,.8,.9);for(let i=0;i<5;i++)gefaess(S,-2+i*.75,2.94,0,.6,[0xd8303a,0x2a68b8,0xf2c230,0x3a9a5a,0xf6f2ea][i]);
    R.kasten(X,-5.7,5.2,1.1);R.kasten(X-.4,-7.65,4.8,.7)}
  const bk=euR(R,X-.4,-6.75,0,1,{schuerze:1,s:1.3,st:'kurz',hut:'muetze',hutf:0xf6f2ea});armSchwung(bk,'ar',1.3,.25,2,0);
  const kd=euR(R,X+1.1,-4.3,Math.PI,6,{});bk.g.position.y=kd.g.position.y=.12;{const h=inHand(kd,0xc9a46a,.45,.3);h.rotation.x=0;frBaguette(h,0,.15,.1,1.1,0).rotation.z=1.4}
  /* Korb mit langen Baguettes am Eingang */
  {const b=grp(X-2.9,0,-3.1,g);cyl(.42,.85,0xb88a50,0,.43,0,b,true);cyl(.45,.07,0x8a6238,0,.85,0,b);for(let i=0;i<6;i++){const q=frBaguette(b,Math.cos(i)*.2,1.2,Math.sin(i)*.2,1.5,0);q.rotation.z=1.45+(i%3)*.08}R.k(X-2.9,-3.1,.5)}
  /* Tische mit Gästen */
  const TI=[[-4.9,.2,0xd8303a],[5,0,0x2a6a9a],[-5.2,4.1,0x2a6a9a],[5.2,4,0xd8303a]];TI.forEach((p,k)=>{const t=frTisch(R,p[0],p[1]);frTasse(t,-.4,1.04,.1);frTasse(t,.4,1.04,-.15,[0xf2c230,0x9ad0e8][k%2]);cyl(.26,.02,0xf6f6f2,0,1.05,.35,t);frCroissant(t,0,1.1,.35,1.1,.5);if(k%2===0){cyl(.06,.22,0x9ad0e8,0,1.15,-.35,t);sph(.1,0xe0405a,0,1.32,-.35,t)}
    const G=[[[1,6,{}],[-1,3,{}]],[[-1,10,{}],[1,12,{s:1}]],[[-1,15,{lang:1}]],[[1,18,{}],[-1,8,{}]]][k];[-1,1].forEach(s=>{const q=G.find(a=>a[0]===s),x=p[0]+s*1.25,rot=s>0?-Math.PI/2:Math.PI/2;if(q){const m=frSitz(R,x,p[1],rot,q[1],q[2],p[2]);if(s===(k%2?-1:1)){const h=grp(0,-.82,.12,m.ar);cyl(.075,.12,0xf6f6f2,0,0,0,h);armSchwung(m,'ar',1.35,.35,1.1,k)}}else{frStuhl(g,x,p[1],rot,p[2]);R.k(x,p[1],.45)}})});
  /* großer Sonnenschirm über einem Tisch */
  [[5.2,4,0x2f7a64],[-5.2,4.1,0xd8303a]].forEach(p=>{cyl(.05,3.6,0xf2f2ee,p[0],1.8,p[1],g);frKeg(1.9,.8,p[2],p[0],3.8,p[1],g,true);sph(.1,0xe8c050,p[0],4.25,p[1],g)});
  /* Bedienung geht mit dem Tablett ihre Runde */
  {const m=euLaeufer(R,[[-1.6,-2],[-1.7,5.4],[0,6.2],[1.8,5.4],[1.8,-2],[0,-2.6]],1.2,0,heuteO(5,{schuerze:1,s:1.3,j:0xf6f6f2,h:0x2a2a2e}));m.ar.rotation.x=-1.6;const h=grp(0,-.86,0,m.ar);h.rotation.x=1.6;frZyl(.5,.04,0xc8ccd0,0,.1,0,h);frTasse(h,-.2,.12,.1);frTasse(h,.2,.12,.15);frCroissant(h,0,.2,-.2,1,0)}
  /* Akkordeonspielerin mit Noten in der Luft */
  {const m=euR(R,-7.4,-1.8,1,4,{});m.ar.rotation.x=-1;m.al.rotation.x=-1;const A=grp(0,1.22,.5,m.g);const e1=grp(-.42,0,0,A),e2=grp(.42,0,0,A),ba=grp(0,0,0,A);[e1,e2].forEach((e,i)=>{box(.16,.66,.36,0xb8202a,0,0,0,e);box(.05,.6,.1,0xf6f6f2,i?.09:-.09,0,.14,e)});for(let i=0;i<7;i++)box(.07,.6,i%2?.3:.34,i%2?0x2a2a2e:0xf2ece0,-.3+i*.1,0,0,ba);
    bewegt(A,t=>{const u=1+Math.sin(t*2.2)*.22;ba.scale.x=u;e1.position.x=-.42*u;e2.position.x=.42*u});
    const no=grp(-7,0,-1,g);[[0,3.6,0],[.7,4.2,.3],[-.5,4.6,.2]].forEach((p,i)=>{sph(.13,0x2a2a4a,p[0],p[1],p[2],no,1.2,.8,.6);box(.04,.55,.04,0x2a2a4a,p[0]+.13,p[1]+.28,p[2],no);if(i)box(.2,.06,.04,0x2a2a4a,p[0]+.22,p[1]+.52,p[2],no)});bewegt(no,t=>{no.position.y=Math.sin(t*1.1)*.35;no.position.x=-7+Math.sin(t*.7)*.3})}
  {const k=grp(-6.6,0,-.5,g);cyl(.3,.12,0x3a3a4a,0,.1,0,k);for(let i=0;i<4;i++)cyl(.06,.02,0xe8c050,(i-1.5)*.1,.17,0,k)}
  /* runde grüne Plakatsäule mit bunten Bildern (ohne Schrift) */
  {const S=grp(8,0,-1,g);frZyl(.72,.4,0x1f4a3a,0,.2,0,S,true);frZyl(.62,2.6,0x2f6a50,0,1.7,0,S,true);for(let i=0;i<5;i++){const a=i*1.257,b=grp(Math.cos(a)*.6,1.75,Math.sin(a)*.6,S);b.rotation.y=-a+Math.PI/2;box(.62,1.5,.06,[0xf2c230,0x5ab0d8,0xe86a5a,0xf6f2ea,0x8a6ac0][i],0,0,0,b);sph(.18,[0xd8303a,0xf6f2ea,0xf2c230,0x3a9a5a,0xf47ab0][i],0,.25,.03,b,1,1,.25);box(.46,.3,.07,[0x2a68b8,0x3a9a5a,0x2a3a5a,0xd8303a,0xf2c230][i],0,-.45,.01,b)}
    frZyl(.82,.16,0x1f4a3a,0,3.05,0,S);mesh(FR_ZYL,0x1f4a3a,0,3.25,0,.6,.35,.6,S);sph(.62,0x2f6a50,0,3.4,0,S,1,.75,1);cone(.1,.5,0xe8c050,0,4.05,0,S);R.k(8,-1,.8)}
  /* Fahrrad mit Baguettekorb, Blumenkübel, Laternen, Spatzen, Hund */
  {euFahrrad(7.6,2,1.3,0x3a8ac8,g);const b=grp(7.75,0,1.4,g);box(.4,.35,.4,0xb88a50,0,1.05,0,b);[0,1].forEach(i=>{const q=frBaguette(b,-.06+i*.12,1.4,0,1,0);q.rotation.z=1.3+i*.2});R.kasten(7.6,2,.5,1.5,-.27)}
  [[-3.3,7.6],[3.3,7.6],[-8.2,2],[8.4,4.6],[7.4,-3.4]].forEach((p,k)=>{box(.9,.8,.9,0x2f6a50,p[0],.4,p[1],g,true);R.i('sph',p[0],1.3,p[1],.6,.65,.6,0x3f8a3a);for(let i=0;i<6;i++)R.i('blm',p[0]+Math.cos(i*1.05)*.5,1.35+(i%3)*.2,p[1]+Math.sin(i*1.05)*.5,.14,.13,.14,BLF[(i+k)%6]);R.kasten(p[0],p[1],.9,.9)});
  [[-7.2,5.8],[7.2,6.4]].forEach(p=>{const q=R.P(p[0],p[1]);mlaterne(q[0],q[1])});
  euTier(R,hundM,-3.4,1.9,2.4,.85,.5);
  {const q=R.P(0,2);[[2.6,1.8],[3.1,2.4],[-2.8,-1.4]].forEach((p,i)=>{const s=R.P(p[0],p[1]);sitz(s[0],.07,s[1],i*2,2,1.1)})}
  {const v=grp(2.9,.07,6.1,g);const s=vogelM(v,0x9a7a5a,0xe8dcc8,1.3);bewegt(v,t=>{const u=t%3;v.position.y=.07+(u<.6?Math.abs(Math.sin(u*10.5))*.25:0);s.rotation.z=u>1.2&&u<2.4?-Math.abs(Math.sin(t*6))*.6:0})}
  frRand(R,34,9,10,[0xe0405a,0xf6f2ea,0xf2c230],(x,z)=>z<-6)}

/* ---------- Malerinnen und Maler am Fluss: Staffeleien, Bilder, Farbkästen, Ruderboot auf der Seine, Bücherkästen am Ufer ---------- */
/* gemaltes Landschaftsbild (Vorderseite +z), n wählt das Motiv; Breite 1.7, Höhe 1.25 */
function frBild(par,x,y,z,n,s){const g=grp(x,y,z,par);g.scale.setScalar(s||1);box(1.8,1.35,.07,0xf6f2ea,0,0,0,g);const b=(w,h,c,px,py,d)=>box(w,h,.03,c,px,py,.04+(d||0)*.012,g),k=(r,c,px,py,d,sx,sy)=>sph(r,c,px,py,.05+(d||0)*.012,g,sx||1,sy||1,.12/r*.2);
  if(n===0){b(1.64,.7,0x9ad4f0,0,.25);b(1.64,.5,0x3a7ab8,0,-.35);b(1.64,.16,0x5aa84a,0,-.07,1);b(.1,.75,0x8a6546,.35,.25,1);b(.26,.3,0x8a6546,.35,.02,2);k(.14,0xf6d030,-.5,.38,1);for(let i=0;i<5;i++)b(.36,.04,0xd8eef6,-.6+i*.3,-.25-(i%3)*.1,1)}
  else if(n===1){b(1.64,.6,0xf6c890,0,.3);k(.22,0xf0603a,.3,.2,1);b(1.64,.3,0x6a9a5a,0,-.1,1);for(let i=0;i<6;i++){b(1.64,.07,i%2?0x8a5ac8:0x5a8a4a,0,-.24-i*.065,2)}}
  else if(n===2){b(1.64,1.2,0x8ac8e8,0,0);b(1.64,.45,0x6ab04a,0,-.38,1);b(.5,.4,0xf6f2ea,-.3,-.05,2);b(.6,.16,0xc84a32,-.3,.2,3);b(.1,.24,0x2a68b8,-.3,-.12,3);k(.26,0x3a8a3a,.45,.12,2);b(.08,.4,0x6a4a2a,.45,-.18,1)}
  else if(n===3){b(1.64,1.2,0xf2d8a8,0,0);b(1.64,.35,0x9a6a3a,0,-.43,1);b(.36,.4,0x2a68b8,0,-.2,2);[[0,.3],[-.25,.15],[.25,.18],[-.12,.4],[.18,.42]].forEach((p,i)=>{k(.15,0xf2b020,p[0],p[1]+.05,2+i%2);k(.06,0x5a3a1a,p[0],p[1]+.05,4)})}
  else if(n===4){b(1.64,.6,0xc8e4f4,0,.3);b(1.64,.6,0x4a90c0,0,-.3);b(.6,.12,0xb8482e,-.2,-.2,2);b(.05,.55,0x6a4a2a,-.2,.1,2);b(.3,.4,0xf6f6f2,-.02,.12,3);for(let i=0;i<4;i++)b(.3,.035,0xf6f6f2,-.5+i*.35,-.4-(i%2)*.08,1)}
  else if(n===6){b(1.64,1.2,0xa8d8c0,0,0);b(.7,.4,0xb06ae0,0,-.42,1);k(.34,0x3a2a1a,0,.14,1);k(.29,0xe0a880,0,.05,2);[-1,1].forEach(s=>k(.04,0x1a1a1a,s*.1,.08,5));b(.14,.03,0xb84040,0,-.1,4)}
  else{b(1.64,.75,0x5a6ab0,0,.22);b(1.64,.45,0x2a4a6a,0,-.37);for(let i=0;i<7;i++)k(.06,0xf6e070,-.65+i*.22,.2+((i*3)%4)*.1,1);k(.15,0xf6f0c0,.5,.38,1);for(let i=0;i<3;i++)b(.14,.4+i*.1,0x3a4a3a,-.5+i*.2,-.05,2)}
  return g}
/* Staffelei mit Bild: Bild schaut nach lokal +z */
function frStaffelei(R,x,z,rot,n){const g=grp(x,0,z,R.g);g.rotation.y=rot;const q=[[[-.7,0,.25],[-.12,2.9,-.1],.08],[[.7,0,.25],[.12,2.9,-.1],.08],[[0,0,-.8],[0,2.7,-.12],.08],[[-.8,.98,.22],[.8,.98,.22],.1]];frGitter(g,q,0xa8743f);const b=frBild(g,0,1.72,.16,n);b.rotation.x=-.1;R.k(x,z,.65);return g}
/* Malende Person vor einer Staffelei: steht seitlich, Pinsel und Palette in den Händen */
function frMaler(R,x,z,rot,i,o,n,ph){const c=Math.cos(rot),s=Math.sin(rot),lx=.95,lz=1.35,m=euR(R,x+lx*c+lz*s,z-lx*s+lz*c,rot+Math.PI+.45,i,Object.assign({schuerze:1},o||{}));const h=inHand(m,0xc89a5a,.5,.05);sph(.07,BLF[n%6],0,-.45,.05,h);
  m.al.rotation.x=-1.15;const p=grp(0,-.82,.1,m.al);p.rotation.x=1.15;frZyl(.34,.04,0xc89a5a,0,.02,.1,p);for(let k=0;k<5;k++)sph(.07,BLF[k],Math.cos(k*1.2)*.2,.05,.1+Math.sin(k*1.2)*.2,p,1,.4,1);armSchwung(m,'ar',1.5,.22,2.6,ph||0);return m}
function ortMaler(){const R=rahmen('Malerinnen und Maler am Fluss'),g=R.g,FL=.95,land=(x,z,r)=>{const p=R.P(x,z);return !imSee(p[0],p[1],r==null?1.2:r)};
  R.sch(2,3,7.4,0xd8c8a0,.06);R.sch(1.2,-3.4,4.6,0xd8c8a0,.065);
  /* niedrige Ufermauer aus hellem Stein entlang der Seine */
  {const S=WL[2].s,U=[];S.forEach((p,i)=>{if(!i||i>=S.length-1)return;const a=S[i-1],b=S[i+1],dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz)||1;let nx=-dz/L,nz=dx/L;if((R.x-p[0])*nx+(R.z-p[1])*nz<0){nx=-nx;nz=-nz}const w=[p[0]+nx*4.1,p[1]+nz*4.1],dX=w[0]-R.x,dZ=w[1]-R.z;if(Math.hypot(dX,dZ)<12)U.push([dX*Math.cos(R.ry)-dZ*Math.sin(R.ry),dX*Math.sin(R.ry)+dZ*Math.cos(R.ry)])});
    for(let i=1;i<U.length;i++){const a=U[i-1],b=U[i],L=Math.hypot(b[0]-a[0],b[1]-a[1]),m=grp((a[0]+b[0])/2,0,(a[1]+b[1])/2,g);m.rotation.y=Math.atan2(-(b[1]-a[1]),b[0]-a[0]);box(L+.1,.6,.5,0xe0d6c0,0,.3,0,m,true);box(L+.12,.12,.62,0xc8bca0,0,.64,0,m);if(i%2)box(.06,.5,.53,0xc0b498,0,.28,0,m)}
    for(let i=1;i<U.length;i++)R.linie(U[i-1][0],U[i-1][1],U[i][0],U[i][1],.3)}
  /* Staffeleien mit Malerinnen und Malern */
  [[-5.2,3.6,0,1,{st:'kurz',hut:'hut',hutf:0xe0c880}],[-2.6,.2,4,6,{}],[.9,-3.4,2,3,{bart:1,bartf:0xd8d4cc,hr:0xd8d4cc}]].forEach((p,k)=>{frStaffelei(R,p[0],p[1],FL,p[2]);frMaler(R,p[0],p[1],FL,p[3],Object.assign({s:1.3},p[4]),k+1,k*1.9)});
  /* Farbkästen, Töpfe, Hocker bei jeder Staffelei */
  [[-6.6,5.2],[-4,2.4],[-.5,-1.9]].forEach((p,k)=>{const b=grp(p[0],0,p[1],g);b.rotation.y=.4+k;box(1,.55,.6,0x9a6a3a,0,.28,0,b,true);box(1.05,.05,.65,0x7a4a28,0,.57,0,b);const d=box(1,.5,.05,0xb07a44,0,.82,-.32,b);d.rotation.x=-.3;for(let i=0;i<8;i++)box(.16,.08,.18,[0xd8303a,0xf2c230,0x2a68b8,0x3a9a5a,0x8a4ab0,0xf6f6f2,0xe8862a,0x2a2a2e][i],-.36+(i%4)*.24,.62,-.1+Math.floor(i/4)*.22,b);R.k(p[0],p[1],.6);
    for(let i=0;i<7;i++)R.i('cyl',p[0]+Math.cos(i*2.1)*(.9+i*.12),.075,p[1]+Math.sin(i*2.1)*(.9+i*.12),.1+(i%3)*.05,.02,.1+(i%3)*.05,BLF[(i+k)%6])});
  /* Tisch mit Stillleben: Obst und Sonnenblumen; eine Malerin malt sie */
  {const t=tischL(g,6.2,-2.6,1.5,1.1,0x8a5a32);box(1.55,.03,1.15,0xf6f2ea,0,1.03,0,t);cyl(.3,.12,0x3a7ac0,-.35,1.1,.2,t);[[0xd8303a,-.5,.2],[0xf2a030,-.25,.1],[0x8ac030,-.35,.35]].forEach(p=>sph(.15,p[0],p[1],1.24,p[2],t));gefaess(t,.35,1.04,-.1,.8,0x2a68b8);for(let i=0;i<5;i++){const a=i*1.257,x=.35+Math.cos(a)*.28,z=-.1+Math.sin(a)*.28;cyl(.025,.6,0x4a8a3a,x*.7+.1,1.85,z*.7,t);sph(.2,0xf2b820,x,2.15,z,t,1,1,.45);sph(.1,0x5a3a1a,x,2.15,z+.07,t,1,1,.45)}R.kasten(6.2,-2.6,1.6,1.2);
    const s=grp(0,0,0,g);frStaffelei(R,4.7,.4,.35,3);const m=frMaler(R,4.7,.4,.35,9,{s:1.3},5,.7)}
  /* Kind malt mit Kreide ein großes Bild auf den Boden */
  {const B=grp(-3.6,0,6.4,g);B.rotation.y=.2;box(2.6,.02,1.9,0xb8ac94,0,.085,0,B);sph(.34,0xf6d030,-.8,.1,-.5,B,1,.05,1);for(let i=0;i<8;i++){const a=i*.785;box(.3,.015,.06,0xf6d030,-.8+Math.cos(a)*.55,.1,-.5+Math.sin(a)*.55,B).rotation.y=-a}box(.8,.015,.6,0xe86a5a,.5,.1,.2,B);const d=box(.6,.015,.6,0x2a68b8,.5,.1,-.2,B);d.rotation.y=Math.PI/4;box(.2,.018,.35,0xf6f2ea,.5,.11,.3,B);box(2.4,.015,.12,0x5ab04a,0,.1,.75,B);for(let i=0;i<5;i++)cyl(.05,.22,BLF[i],1.6,.1,-.6+i*.22,B).rotation.x=Math.PI/2}
  {const k=euR(R,-4.9,7.2,1.9,13,{s:1,sitzt:1,y:.05});R.k(-4.9,7.2,.4);const h=inHand(k,0xf47ab0,.2,.07);armSchwung(k,'ar',.9,.25,4,0)}
  const k2=euR(R,-3.1,8.1,Math.PI-.3,8,{s:1});k2.ar.rotation.x=-.9;
  /* grüne Bücherkästen mit Büchern und kleinen Bildern, Verkäufer */
  {const K=grp(7.4,0,3.6,g);K.rotation.y=-Math.PI/2;[-1.1,1.1].forEach((x,k)=>{box(2,.9,.9,0x2f6a50,x,.95,0,K,true);[-.8,.8].forEach(d=>box(.1,.5,.7,0x1f4a3a,x+d,.25,0,K));const d=box(2,.08,.95,0x3a7a5e,x,1.95,-.6,K);d.rotation.x=-1.05;for(let i=0;i<9;i++)box(.14,.4+(i%3)*.06,.5,[0xb8303a,0x2a4a8a,0xe8c050,0x5a3a6a,0xf2e6c8,0x3a8a6a][(i+k*2)%6],x-.8+i*.2,1.5,.05,K);if(k)frBild(K,x,2.2,-.15,5,.5);else frBild(K,x,2.2,-.15,1,.5)});R.kasten(7.4,3.6,1,4.4);
    euR(R,8.6,3.2,-Math.PI/2,17,{st:'kurz',hut:'muetze',hutf:0x4a5a6a});const kf=euR(R,5.9,4.3,Math.PI/2,14,{});kf.ar.rotation.x=-1.2;box(.36,.46,.08,0xb8303a,0,-.95,.1,kf.ar)}
  /* Porträt: ein Kind sitzt still, eine Malerin malt es */
  {hocker(g,6.8,8,.6);euR(R,6.8,8,-2.2,21,{s:1,sitzt:1,y:.45});R.k(6.8,8,.5);const q=frStaffelei(R,4.6,7.6,-.5,6);frMaler(R,4.6,7.6,-.5,7,{s:1.3},2,2.4)}
  /* Leine mit fertigen Bildern zum Trocknen */
  {const a=[2.6,-7.6],b=[6.8,-5.6];[a,b].forEach(p=>{cyl(.08,3,0x8a5a32,p[0],1.5,p[1],g,true);R.k(p[0],p[1],.2)});frGitter(g,[[[a[0],2.9,a[1]],[b[0],2.9,b[1]],.03]],0xf2f2ee);const r=-Math.atan2(b[1]-a[1],b[0]-a[0]);[0,5,1].forEach((n,i)=>{const u=.2+i*.3,L=grp(a[0]+(b[0]-a[0])*u,2.88,a[1]+(b[1]-a[1])*u,g);L.rotation.y=r;const q=grp(0,0,0,L);frBild(q,0,-.5,0,n,.62);[-.4,.4].forEach(d=>box(.06,.18,.08,0xe8c050,d,0,0,q));bewegt(q,t=>{q.rotation.x=Math.sin(t*1.5+i)*.12})});R.linie(a[0],a[1],b[0],b[1],.15)}
  /* Ruderboot fährt auf der Seine (nur auf dem freien Stück ohne Brücken) */
  {const S=WL[2].s.filter(p=>p[0]>-126&&p[0]<-98&&!BRUECKEN.some(b=>Math.hypot(b[0]-p[0],b[1]-p[1])<6));if(S.length>4){const w=grp(0,0,0),b=grp(0,.3,0,w),s=frRuderboot(b);const m=mfig(.1,0,-Math.PI/2,heuteO(11,{s:1,sitzt:1,y:.25,st:'kurz',hut:'hut',hutf:0xe8d8a0}),b);m.ar.rotation.x=-1.2;m.al.rotation.x=-1.2;mfig(-1.2,0,Math.PI/2,heuteO(22,{s:1,sitzt:1,y:.25}),b);const ru=grp(.1,.45,0,b);[-1,1].forEach(q=>{const r=box(.07,.07,2.4,0xc89a5a,0,-.05,q*1.5,ru);r.rotation.x=q*.2;box(.2,.04,.5,0xd8303a,0,-.28,q*2.75,ru)});bewegt(ru,t=>{ru.rotation.y=Math.sin(t*1.8)*.35;ru.rotation.x=0;ru.position.y=.45+Math.cos(t*1.8)*.08});fahren(w,pendel(S,0),1.1,6)}}
  /* Enten, Weide, Pappeln, Schilf, Falter */
  {const p=R.P(-8.6,-1.8);if(imSee(p[0],p[1],-1))for(let i=0;i<2;i++){const e=ente(scene);schwimm(e,p[0],p[1],.9,.9,.4,i*2.6,.02)}}
  [[8.6,-3.4,3],[9.4,6.2,5],[-7.6,7.2,3]].forEach(p=>{if(land(p[0],p[1],1)){const q=R.P(p[0],p[1]);baum(q[0],q[1],p[2],.8)}});
  {const q=R.P(8.2,-.6);mbank(q[0],q[1],R.ry-Math.PI/2);euFig(8.2,-.6,-Math.PI/2,heuteO(19,{sitzt:1,y:.55}),g)}
  {const q=R.P(1,3);falter(q[0],q[1],3,1.8,0,0xf6d030);falter(q[0],q[1],4,2.1,2,0xffffff)}
  frRand(R,44,8.4,10,[0xd8303a,0xf6d030,0x8a6ad8,0xf6f6f2],(x,z)=>!land(x,z,2.2))}
/* kleines Ruderboot (Bug bei +x) */
function frRuderboot(par){const g=grp(0,0,0,par),c=0x2a6a9a;const m=new THREE.Mesh(wkRumpfGeo(4.4,1.5,.5,.22,c),wkVMat());m.castShadow=true;g.add(m);box(2.8,.05,.8,0xb88a50,0,-.22,0,g);[-1.2,.1,1.2].forEach(x=>box(.35,.07,1.15,0xd8b070,x,.08,0,g));return g}

/* ---------- Lavendelfeld: lila Reihen, Steinhaus mit blauen Läden, Bienenkästen, Ernte, Kupferkessel für Duftöl ---------- */
function ortLavendelfeld(){const R=rahmen('Lavendelfeld'),g=R.g,LV=[0x8a5ad0,0x9a6ae0,0x7a4ac0];
  R.sch(0,0,14.6,0xa8c070,.09);R.sch(0,-4.6,7.6,0xdccba0,.11);box(5,.05,12,0xdccba0,0,.095,5,g);
  /* Reihen: grüne Polster mit lila Blüten; dazwischen kann man gehen */
  const reihe=(x,z0,z1,ernte)=>{const n=Math.round((z1-z0)/.72);for(let i=0;i<=n;i++){const z=z0+(z1-z0)*i/n,ge=ernte!=null&&z<ernte;R.i('sph',x,.3,z,.55,.42,.48,ge?0x6a9a5a:0x7a9a78,i);if(!ge){R.i('blm',x,.72,z,.52,.36,.44,LV[i%3],i*.7);R.i('con',x+((i%2)-.5)*.5,1,z+.2,.1,.5,.1,LV[(i+1)%3]);R.i('con',x-((i%2)-.5)*.45,1.02,z-.16,.1,.5,.1,LV[(i+2)%3])}}R.linie(x,z0,x,z1,.25);box(1.1,.08,z1-z0+1,0x9a7a52,x,.07,(z0+z1)/2,g)};
  [-11.9,-9.8,-7.7,-5.6,-3.6].forEach((x,i)=>{const m=Math.sqrt(13.4*13.4-x*x);reihe(x,[-1.5,-1.5,-.5,.5,1.5][i],Math.min(m-.4,12.6),i===2?3.6:null)});
  [3.6,5.7,7.8,9.9,12].forEach((x,i)=>{const m=Math.sqrt(13.4*13.4-x*x);reihe(x,[2,2,1.6,1.6,1.6][i],Math.min(m-.4,12.6),i===1?4:null)});
  /* Steinhaus mit blauen Fensterläden, Ziegeldach, Laube mit Reben */
  {const H=grp(6.4,0,-8.2,g);H.rotation.y=-.25;box(7.6,4,4.4,0xe4d2a8,0,2,0,H,true);giebel(H,7.6,4.4,4,0xd08a5a,0xe4d2a8,.5);for(let i=0;i<26;i++)box(.5+(i%3)*.15,.26,.06,[0xd0bc90,0xf0e2bc,0xc4ae84][i%3],-3.4+(i*1.37)%6.9,.4+((i*7)%9)*.4,2.2,H);
    box(1.3,2.8,.14,0x3a6ab0,-.2,1.4,2.24,H);box(.07,2.7,.18,0x2a4a88,-.2,1.4,2.24,H);sph(.07,0xe8c050,.2,1.4,2.36,H);[-2.5,2.2].forEach(x=>{box(.95,1.2,.12,0xbfe0ea,x,2.1,2.25,H);box(.07,1.2,.16,0xf6f2ea,x,2.1,2.26,H);[-.78,.78].forEach(d=>box(.52,1.3,.12,0x3a6ab0,x+d,2.1,2.28,H));box(1.2,.22,.35,0xb8703a,x,1.35,2.4,H);for(let j=0;j<4;j++)sph(.15,LV[j%3],x-.4+j*.27,1.55,2.4,H)});
    [-2.2,1.6].forEach(x=>{box(.95,1.2,.12,0xbfe0ea,x,2.3,-2.25,H);[-.78,.78].forEach(d=>box(.52,1.3,.12,0x3a6ab0,x+d,2.3,-2.28,H))});for(let i=0;i<22;i++)box(.5+(i%3)*.15,.26,.06,[0xd0bc90,0xf0e2bc,0xc4ae84][i%3],-3.4+(i*1.37)%6.9,.4+((i*7)%9)*.4,-2.2,H);[-1,1].forEach(s=>{box(.12,1.1,.8,0xbfe0ea,s*3.82,2.3,0,H);[-.65,.65].forEach(d=>box(.12,1.2,.42,0x3a6ab0,s*3.84,2.3,d,H))});
    box(.7,1.6,.7,0xd0bc90,2.4,5.6,-.5,H,true);rauch(H,2.4,6.4,-.5);[-3,-1.7,1.4].forEach(x=>cyl(.07,3.2,0x8a6a4a,x,1.6,3.9,H));box(5.2,.1,.12,0x8a6a4a,-.8,3.2,3.9,H);for(let i=0;i<6;i++)box(.08,.08,1.8,0x8a6a4a,-3.1+i*.92,3.28,3,H);for(let i=0;i<9;i++){sph(.45,i%2?0x5a9a3a:0x6aaa48,-3.1+i*.58,3.4,3.1+(i%3)*.4,H,1.1,.4,1)}[-2.4,-.9,.6].forEach(x=>frTrauben(H,x,3,3.5,1,0x5a3a8a));
    R.kasten(6.4,-8.2,7.7,4.6,-.25);const c=Math.cos(-.25),s=Math.sin(-.25);[-3,-1.7,1.4].forEach(x=>R.k(6.4+x*c+3.9*s,-8.2-x*s+3.9*c,.2))}
  /* Sonnenblumen an der Hauswand */
  for(let i=0;i<6;i++){const p=R.P(10.6+(i%2)*.7,-7+i*.8);sonnenblume(p[0],p[1],2+(i%3)*.4)}
  /* Destille: Kupferkessel auf gemauertem Ofen, Schwanenhals, Kühlfass, Duftöl läuft in die Flasche */
  {const D=grp(-2.6,0,-10,g);frZyl(1.25,1.1,0xb87a5a,0,.55,0,D,true);for(let i=0;i<10;i++){const a=i/10*6.283;box(.5,.22,.1,0x9a5a42,Math.cos(a)*1.22,.35+(i%2)*.4,Math.sin(a)*1.22,D).rotation.y=-a+Math.PI/2}box(.7,.6,.2,0x2a2018,0,.4,1.2,D);const fl=grp(0,.3,1.28,D);cone(.16,.4,0xf28a2a,-.12,0,0,fl);cone(.13,.32,0xf6d040,.12,0,0,fl);bewegt(fl,t=>{fl.scale.y=1+Math.sin(t*9)*.25});
    frZyl(1,1.5,0xd0783a,0,1.85,0,D,true);frZyl(1.04,.1,0xa85a28,0,1.3,0,D);frZyl(1.04,.1,0xa85a28,0,2.5,0,D);sph(1,0xd88a4a,0,2.6,0,D,1,.75,1);const q=[];let a0=[0,3.2,0];for(let i=1;i<=9;i++){const u=i/9,b=[-u*3.1,3.2+Math.sin(u*2.6)*1-u*u*.9,0];q.push([a0,b,.22]);a0=b}q.push([a0,[-3.1,1.9,0],.2]);frGitter(D,q,0xd0783a);
    frZyl(.85,1.9,0x9a6a3a,-3.1,.95,0,D,true);[.4,1.5].forEach(y=>frZyl(.88,.1,0x4a3a2a,-3.1,y,0,D));frZyl(.75,.04,0x7ac0e0,-3.1,1.9,0,D);const h=cyl(.05,.5,0xd0783a,-3.1,.75,1,D);h.rotation.x=1.3;
    cyl(.18,.5,0xd8c8f4,-3.1,.35,1.35,D);cyl(.07,.16,0xd8c8f4,-3.1,.67,1.35,D);const tr=grp(-3.1,0,1.3,D);sph(.06,0xf2d050,0,0,0,tr);bewegt(tr,t=>{const u=(t*.9)%1;tr.position.y=.95-u*.3;tr.scale.setScalar(u<.9?1:.01)});rauch(D,-.2,3.3,0);R.k(-2.6,-10,1.3);R.k(-5.7,-10,.9);R.k(-5.7,-8.65,.25)}
  {const m=euR(R,-.5,-9.2,-Math.PI/2-.3,5,{schuerze:1,s:1.3});armSchwung(m,'ar',1.7,.3,1.8,0);inHand(m,0x8a5a32,.7,.06)}
  /* Tisch mit Fläschchen, Seifen, Sträußen und Säckchen */
  {const t=tischL(g,-7.6,-5.6,2.8,1.2,0xb88a58,.25);for(let i=0;i<5;i++){cyl(.1,.3,[0xb890e8,0xe8d070,0xc8a8f0][i%3],-1.1+i*.3,1.16,-.3,t);cyl(.05,.1,0x9a6a3a,-1.1+i*.3,1.36,-.3,t)}for(let i=0;i<4;i++)box(.26,.16,.18,[0xe0d0f6,0xf6f0e0,0xc8b0ea][i%3],-1.1+i*.36,1.09,.3,t);for(let i=0;i<3;i++){const b=grp(.6+i*.28,1.08,.1,t);b.rotation.x=1.4;cyl(.06,.5,0x7a9a5a,0,0,0,b);sph(.14,LV[i],0,.35,0,b,1,1.6,1);}R.kasten(-7.6,-5.6,2.9,1.3,.25)}
  {const m=euR(R,-7.4,-7,.25,10,{st:'kurz',hut:'hut',hutf:0xe8d498,s:1.3});armSchwung(m,'al',1.2,.2,2.4,1);armSchwung(m,'ar',1.2,.2,2.4,0);euR(R,-6.9,-3.9,Math.PI+.2,12,{});euR(R,-8.5,-3.8,Math.PI-.2,17,{s:1})}
  /* Bienenkästen, Imker mit Schleier */
  {[[11.6,-3.6,0xf2c230],[12.4,-1.8,0x5ab0d8],[10,-3.2,0xf6f2ea]].forEach((p,i)=>{const b=grp(p[0],0,p[1],g);b.rotation.y=-.9;[-.35,.35].forEach(x=>box(.1,.4,.7,0x6a4a2a,x,.2,0,b));box(1.05,.6,.9,p[2],0,.68,0,b,true);box(1.05,.45,.9,dk(p[2],.88),0,1.22,0,b);box(1.2,.1,1.05,0x8a8a90,0,1.5,0,b);box(.6,.08,.06,0x3a2a1a,0,.48,.46,b);R.k(p[0],p[1],.7)});
    const im=euR(R,9.4,-1.2,2.5,6,{j:0xf6f6f2,h:0xf2f2ee,st:'kurz',hut:'hut',hutf:0xf2e6b8,s:1.3});const ra=grp(0,-.85,.1,im.ar);box(.5,.4,.06,0xc89a5a,0,-.1,.1,ra);box(.42,.3,.08,0xe8b030,0,-.1,.1,ra);armSchwung(im,'ar',1.4,.15,1.5,0);
    for(let i=0;i<4;i++){const q=R.P([11.4,12,10,7][i],[-3,-1.6,-2.6,5][i]);biene(q[0],q[1],[1,1.2,1,2.4][i],1.8,i*1.7,i===3)}}
  /* Ernte: zwei Leute schneiden, Körbe voller Lavendel, Karren */
  {const a=euR(R,-6.7,3,-1.5,3,{st:'kurz',hut:'hut',hutf:0xe8d498});a.kopf.rotation.x=.3;armSchwung(a,'ar',.9,.35,2.2,0);const b=grp(0,-.8,.1,a.al);sph(.18,LV[0],0,-.2,.1,b,1,1.6,1);a.al.rotation.x=-.9;
    const c=euR(R,4.7,3.4,1.5,4,{s:1.3});armSchwung(c,'ar',.9,.35,2.2,2);c.kopf.rotation.x=.3;
    [[-6.6,1.2,1.1],[4.6,5.2,1],[-3,-2.6,1.2],[-1.9,-3.4,1]].forEach((p,k)=>{const q=korbS(g,p[0],0,p[1],null,1.3*p[2]);for(let i=0;i<7;i++)R.i('blm',p[0]+Math.cos(i)*.3,.75+(i%2)*.12,p[1]+Math.sin(i)*.3,.2,.28,.2,LV[i%3]);R.k(p[0],p[1],.5)});
    const p=R.P(2.9,-4.4);const w=wkKarren(p[0],p[1],R.ry+.5);for(let i=0;i<12;i++)R.i('blm',2.9+((i%4)-1.5)*.45,1.35+(i>7?.3:0),-4.4+(Math.floor(i/4)-1)*.35,.36,.32,.3,LV[i%3])}
  /* Mädchen läuft mit einem Strauß durch die Mitte und um den Platz */
  {const m=euLaeufer(R,[[-1.4,9],[-1.4,-1],[0,-2.2],[1.5,-1],[1.5,9],[0,10]],1.4,3,heuteO(1,{s:1,korb:0,st:'kurz',hut:'hut',hutf:0xf2e0a8}));m.ar.rotation.x=-1.3;const h=grp(0,-.85,.05,m.ar);h.rotation.x=1.3;cyl(.05,.5,0x7a9a5a,0,0,0,h);sph(.2,LV[1],0,.4,0,h,1,1.4,1)}
  [[-4,5],[6,7],[-9,3],[9,4]].forEach((p,i)=>{const q=R.P(p[0],p[1]);falter(q[0],q[1],2.4,1.8,i*1.5,[0xffffff,0xf6d030,0xf08a2a,0xffffff][i])});
  euTier(R,p=>katzeM(p,0xe0a050),1.4,-6.2,.6,1.1,.35);
  [[-10.8,-7.6],[-9.2,-10.2],[12.6,-5.6],[1.6,-13]].forEach(p=>{const q=R.P(p[0],p[1]);zypresse(q[0],q[1],1.05)});{const q=R.P(-12.6,-4.4);olivenbaum(q[0],q[1],1)}
  frRand(R,60,13,14.8,[0xd8303a,0xf6d030,0xb890e8,0xf6f6f2])}

/* ---------- Schloss mit Garten: helles Schloss mit runden Türmen, Barockgarten mit Hecken-Mustern, Springbrunnen, Kutsche ---------- */
/* Gartenbeet mit niedrigen Hecken als Rahmen und Muster (n=0 Kreis mit Strahlen, n=1 Schnörkel); Hindernis */
function frBeet(R,cx,cz,w,d,n){box(w,.1,d,0xa8cc78,cx,.07,cz,R.g);const G=[0x3a7a36,0x2f6e30],h=(x,z,l,b,ry,y)=>R.i('box',cx+x,(y||.75)/2+.05,cz+z,l,y||.75,b,G[(Math.round(x*3)+Math.round(z*3))&1],ry||0);
  const nx=Math.round(w/.95),nz=Math.round(d/.95);for(let i=0;i<nx;i++)[-1,1].forEach(s=>h(-w/2+(i+.5)*w/nx,s*(d/2-.22),w/nx,.45));for(let i=1;i<nz-1;i++)[-1,1].forEach(s=>h(s*(w/2-.22),-d/2+(i+.5)*d/nz,.45,d/nz));
  [-1,1].forEach(a=>[-1,1].forEach(b=>{const x=cx+a*(w/2-.3),z=cz+b*(d/2-.3);R.i('con',x,1.5,z,.55,2,.55,0x2f7434);R.i('sph',x,2.55,z,.2,.2,.2,0x3a8a3c)}));
  const F=n?[0xf2c230,0xd8303a,0xf6f6f2]:[0xe0508a,0xf6f6f2,0x8a6ad8];
  if(n){for(let s=-1;s<=1;s+=2)for(let i=0;i<14;i++){const u=i/13,x=(u-.5)*(w-1.7),z=s*Math.sin(u*6.283)*(d/2-1.2);h(x,z,.5,.34,-Math.atan2(s*Math.cos(u*6.283)*6.283*(d/2-1.2)/(w-1.7),1),.5)}for(let i=0;i<26;i++){const x=((i%13)/12-.5)*(w-1.8),z=(i<13?1:-1)*(Math.abs(Math.sin(((i%13)/12)*6.283))*.45)*(d/2-1.2);R.i('blm',cx+x,.32,cz+z,.2,.2,.2,F[i%3])}}
  else{for(let i=0;i<14;i++){const a=i/14*6.283;h(Math.cos(a)*1.35,Math.sin(a)*1.35,.62,.34,-a+Math.PI/2,.5);if(i%2)R.i('blm',cx+Math.cos(a)*.85,.32,cz+Math.sin(a)*.85,.22,.2,.22,F[0])}[-1,1].forEach(a=>[-1,1].forEach(b=>{for(let i=0;i<3;i++){const u=.3+i*.27;h(a*(1.05+u*(w/2-1.6)),b*(.85+u*(d/2-1.3)),.62,.34,-Math.atan2(b*(d/2-1.3),a*(w/2-1.6)),.5)}}));for(let i=0;i<28;i++){const a=i/28*6.283,x=Math.cos(a)*(w/2-.9),z=Math.sin(a)*(d/2-.85);R.i('blm',cx+x,.32,cz+z,.2,.2,.2,F[i%3])}}
  R.i('sph',cx,.75,cz,.6,.6,.6,0x3a8a3c);R.i('sph',cx,1.6,cz,.42,.42,.42,0x3a8a3c);R.i('sph',cx,2.2,cz,.26,.26,.26,0x3a8a3c);R.kasten(cx,cz,w,d)}
/* Pfau mit aufgestelltem Rad, schaut nach +x */
function frPfau(R,x,z,rot){const g=grp(x,0,z,R.g);g.rotation.y=rot;const B=0x1f5ab8;sph(.42,B,0,.75,0,g,1.3,.9,.85);const k=grp(.4,1,0,g);cyl(.12,.8,B,.08,.3,0,k).rotation.z=-.2;sph(.18,B,.2,.75,0,k);cone(.06,.2,0xe8d8a0,.42,.73,0,k).rotation.z=-Math.PI/2;[-1,1].forEach(s=>sph(.035,0x111111,.3,.8,s*.13,k));for(let i=0;i<3;i++){box(.02,.22,.02,0x3a8ac8,.14,1,(i-1)*.07,k);sph(.04,0x3ac8c8,.14,1.12,(i-1)*.08,k)}[-1,1].forEach(s=>cyl(.04,.45,0x8a7a5a,0,.22,s*.16,g));
  const r=grp(-.45,.75,0,g);for(let i=0;i<13;i++){const a=-1.35+i*.225,f=grp(0,0,0,r);f.rotation.x=a;box(.04,1.7,.26,i%2?0x2f8a5a:0x3a9a6a,0,.9,0,f);sph(.2,0x3ac0a0,0,1.75,0,f,.25,1,.9);sph(.11,0x1f3a98,.04,1.75,0,f,.3,1,.9)}r.rotation.z=.25;bewegt(r,t=>{r.rotation.x=Math.sin(t*9)*.02*(1+Math.sin(t*.6));r.scale.y=r.scale.z=.94+Math.sin(t*.6)*.06});bewegt(k,t=>{k.rotation.y=Math.sin(t*.8)*.5});R.k(x,z,.8);return g}
function ortSchloss(){const R=rahmen('Schloss mit Garten'),g=R.g,S=FR_STEIN,SD=FR_STEIND,B=FR_SCHIEFER;
  R.sch(0,.6,15.8,0xe4d8ba,.06);
  const H=grp(0,0,-10.6,g),fen=(x,y,z,par,w,h,ry)=>{const f=grp(x,y,z,par);f.rotation.y=ry||0;box((w||.8)+.28,(h||1.5)+.28,.08,SD,0,0,0,f);box(w||.8,h||1.5,.12,0x8ab8d0,0,0,.02,f);box(.06,h||1.5,.16,0xf6f6f2,0,0,.02,f);box(w||.8,.06,.16,0xf6f6f2,0,.2,.02,f)};
  /* Hauptbau */
  box(15,6.6,4.6,S,0,3.3,0,H,true);box(15.3,.5,4.9,SD,0,.25,0,H);box(15.2,.2,4.8,SD,0,3.5,0,H);box(15.4,.3,5,SD,0,6.6,0,H);frWalm(15.4,5,3,B,0,6.75,0,H);box(8,.16,2.6,dk(B,.8),0,9.75,0,H);
  [-1,1].forEach(s=>[3.2,5].forEach(x=>{fen(s*x,2.1,2.32,H);fen(s*x,5,2.32,H);const d=grp(s*x,7.5,1.75,H);box(1.1,1.5,1,S,0,0,0,d);box(.6,.9,.1,0x8ab8d0,0,0,.52,d);frKeg(.75,.9,B,0,1.2,0,d)}));[-1,1].forEach(s=>[2.6,5.4].forEach((x,i)=>{box(.7,2.6,.8,S,s*x,10,-.8,H,true);box(.85,.2,.95,SD,s*x,11.2,-.8,H);box(.72,.5,.82,0xb8644a,s*x,10.6,-.8,H)}));
  [-5,-3,-1,1,3,5].forEach(x=>[2.1,5].forEach(y=>fen(x,y,-2.32,H,0,0,Math.PI)));[-3.2,0,3.2].forEach(x=>{const d=grp(x,7.5,-1.75,H);box(1.1,1.5,1,S,0,0,0,d);box(.6,.9,.1,0x8ab8d0,0,0,-.52,d);frKeg(.75,.9,B,0,1.2,0,d)});[-1,1].forEach(s=>[2.1,5].forEach(y=>fen(s*7.52,y,-.2,H,.8,1.5,s*Math.PI/2)));
  /* Mittelbau mit Portal, Treppe, Balkon und Laternenturm */
  box(4.2,8,1.2,S,0,4,2.7,H,true);box(4.5,.3,1.6,SD,0,8.1,2.7,H);frWalm(4.4,5.4,3.4,B,0,8.2,.6,H);[[-1.3,5.1],[0,5.1],[1.3,5.1]].forEach(p=>fen(p[0],p[1],3.32,H,.7,1.9));box(1.9,3,.14,0x2a4a7a,0,1.95,3.34,H);frZyl(.95,.14,0x2a4a7a,0,3.45,3.34,H).rotation.x=Math.PI/2;box(.08,3.9,.2,0xe8c050,0,2.1,3.34,H);[-1.3,1.3].forEach(x=>{cyl(.2,3.7,0xfaf4e4,x,2.1,3.6,H,true)});box(3.4,.25,.9,SD,0,4,3.6,H);for(let i=0;i<9;i++)cyl(.07,.45,0xfaf4e4,-1.5+i*.375,4.33,3.95,H);box(3.3,.1,.14,0xfaf4e4,0,4.58,3.95,H);
  [[4.4,.15,2.2],[3.8,.3,1.6],[3.2,.45,1]].forEach(p=>box(p[0],.16,p[2],0xf2ecdc,0,p[1]-.07,3.3+p[2]/2,H));
  {const L=grp(0,11.4,.6,H);frZyl(.8,.3,SD,0,.1,0,L);for(let i=0;i<6;i++){const a=i*1.047;cyl(.09,1.5,S,Math.cos(a)*.6,.95,Math.sin(a)*.6,L)}frZyl(.85,.2,SD,0,1.75,0,L);frKeg(.9,1.7,B,0,2.7,0,L,true);const f=grp(0,3.4,0,L);cyl(.05,1.8,0xd8dce0,0,.8,0,f);const t=grp(0,1.35,0,f);euTuch(t,'fr',1.3,.8);bewegt(t,q=>{t.rotation.y=Math.sin(q*1.8)*.35})}
  /* runde Türme mit Kegeldächern */
  [[-7.6,1.9],[7.6,1.9],[-7.2,-2.2],[7.2,-2.2]].forEach((p,i)=>{const T=grp(p[0],0,p[1],H),r=i<2?1.65:1.45,h=i<2?7.8:8.6;frZyl(r,h,S,0,h/2,0,T,true);frZyl(r+.12,.6,SD,0,.3,0,T);[3.5,h-.9].forEach(y=>frZyl(r+.08,.2,SD,0,y,0,T));frZyl(r+.3,.35,SD,0,h,0,T);for(let k=0;k<12;k++){const a=k/12*6.283;box(.2,.35,.25,SD,Math.cos(a)*(r+.16),h-.34,Math.sin(a)*(r+.16),T).rotation.y=-a}frKeg(r+.45,4.4,B,0,h+2.35,0,T,true);cyl(.05,.9,0xe8c050,0,h+4.8,0,T);sph(.14,0xe8c050,0,h+5.2,0,T);
    (i<2?[0,p[0]<0?-1.2:1.2]:[p[0]<0?-1.6:1.6,p[0]<0?-2.8:2.8]).forEach(a=>[2,5.2].forEach(y=>fen(Math.sin(a)*(r+.02),y,Math.cos(a)*(r+.02),T,.6,1.3,a)));R.k(p[0],p[1]-10.6,r+.1)});
  R.kasten(0,-10.6,15.2,4.8);R.kasten(0,-7.6,4.4,1.6);
  /* Springbrunnen: zwei Becken, Wasser steigt und fällt */
  {const F=grp(0,0,-.2,g);F.scale.setScalar(.9);frZyl(2.5,.55,0xf2ecdc,0,.28,0,F,true);frZyl(2.65,.14,0xfaf6ea,0,.58,0,F);frZyl(2.25,.04,0x5ab8e0,0,.66,0,F);frZyl(.35,1.5,0xf2ecdc,0,1.1,0,F);frZyl(1.15,.2,0xfaf6ea,0,1.75,0,F,true);frZyl(1,.05,0x6ac8ea,0,1.86,0,F);frZyl(.2,.9,0xf2ecdc,0,2.2,0,F);sph(.25,0xe8c050,0,2.7,0,F);
    const W=0xc8ecfa,j=grp(0,2.8,0,F);cone(.16,1.5,W,0,.75,0,j);for(let i=0;i<6;i++){const a=i*1.047;sph(.1,W,Math.cos(a)*.25,1.3-(i%2)*.3,Math.sin(a)*.25,j,1,1.5,1)}bewegt(j,t=>{j.scale.y=.85+Math.sin(t*3.1)*.2;j.rotation.y=t});
    [0,1].forEach(k=>{const q=grp(0,0,0,F);for(let i=0;i<8;i++){const a=(i+k*.5)/8*6.283;for(let n=0;n<6;n++){const u=(n+k*.5)/5.5,r=2.1-u*1.25,y=.75+Math.sin(u*2.5)*1.5+u*.35;sph(.085,W,Math.cos(a)*r,y,Math.sin(a)*r,q,1,1.3,1)}}bewegt(q,t=>{const u=Math.sin(t*2.4+k*3.14);q.scale.y=1+u*.1;q.rotation.y=u*.03})});
    const ri=grp(0,.7,0,F);for(let i=0;i<8;i++){const a=i*.785;frZyl(.2,.015,0xe8f8ff,Math.cos(a)*1.75,0,Math.sin(a)*1.75,ri)}bewegt(ri,t=>{ri.rotation.y=t*.25});R.k(0,-.2,2.35)}
  /* vier Beete */
  frBeet(R,7.3,6.6,7.4,5.4,0);frBeet(R,-7.3,6.6,7.4,5.4,0);frBeet(R,7.8,-1.4,6.6,4.9,1);frBeet(R,-7.8,-1.4,6.6,4.9,1);
  /* Gärtnerin schneidet mit der Heckenschere, Gärtner mit Schubkarre */
  {const m=euR(R,12,-1,-Math.PI/2,5,{schuerze:1,st:'kurz',hut:'hut',hutf:0xe0cc90,s:1.3});m.al.rotation.x=-1.2;const h=grp(0,-.85,.1,m.ar);const q=box(.06,.9,.05,0xc0c8d0,-.1,-.4,0,h);q.rotation.z=.14;const q2=box(.06,.9,.05,0xd8dce0,.1,-.4,0,h);q2.rotation.z=-.14;box(.08,.3,.07,0xd8303a,0,.1,0,h);armSchwung(m,'ar',1.25,.22,5,0);for(let i=0;i<9;i++)R.i('sph',11.4+Math.cos(i*2)*.6,.1,.4+Math.sin(i*2)*.5,.12,.06,.12,0x5a9a48);
    const p=R.P(-12.8,1.4);schubkarre(p[0],p[1],R.ry+1.2,0x5a9a48);R.k(-12.8,1.4,.9);const k=euR(R,-12.2,-.8,Math.PI/2,14,{schuerze:1});armSchwung(k,'ar',1,.3,2.4,1);const c=grp(0,-.85,.1,k.ar);cyl(.2,.4,0x3a8ac8,0,-.1,.05,c);const tu=cyl(.04,.5,0x3a8ac8,0,-.05,.4,c);tu.rotation.x=1.1}
  /* Kutsche mit Pferd, Kutscherin hält die Zügel, Kind streichelt das Pferd */
  {const K=grp(-6.4,0,12.2,g);K.rotation.y=Math.PI;const RO=0x2a4a8a;box(2.6,.8,1.5,RO,-1.1,1.35,0,K,true);box(2.7,.1,1.6,0xe8c050,-1.1,1.78,0,K);[-.1,-1.9].forEach((x,i)=>{box(.6,.14,1.3,0xb8303a,x-.15,1.55,0,K);box(.14,.7,1.3,0xb8303a,x+(i?-.45:.2),1.9,0,K)});box(.9,.12,1.2,0x3a2a1a,.6,1.95,0,K);box(.1,.8,1.2,RO,.4,1.5,0,K);
    [[-2.1,.75],[.4,.6]].forEach(w=>[-1,1].forEach(s=>{const t=new THREE.Mesh(new THREE.TorusGeometry(w[1],.07,5,14),mat(0xe8c050));t.position.set(w[0],w[1]+.06,s*.95);K.add(t);const q=[];for(let i=0;i<4;i++){const a=i*.785,c=Math.cos(a)*w[1],d=Math.sin(a)*w[1];q.push([[w[0]-c,w[1]+.06-d,s*.95],[w[0]+c,w[1]+.06+d,s*.95],.05])}frGitter(K,q,0xc8a040)}));
    [-.55,.55].forEach(z=>box(3.4,.08,.08,0x5a3a22,2.4,1.2,z,K));const pf=pferdM(K,0xf4f2ee,0xd8d0c0);pf.position.set(3.2,0,0);pf.scale.setScalar(.95);leben(pf);mfig(.55,0,Math.PI/2,heuteO(9,{s:1.2,sitzt:1,y:2,st:'kurz',hut:'hut',hutf:0x2a3a5a}),K).ar.rotation.x=-1.2;mfig(-2,0,Math.PI/2,heuteO(16,{s:1.2,sitzt:1,y:1.6}),K);
    R.kasten(-5.4,12.2,3.8,2.2);R.kasten(-9.6,12.2,3,1.2)}
  {const m=euR(R,-10.2,10.6,0,13,{s:1});armSchwung(m,'ar',1.8,.2,2,0)}
  /* Spaziergang um das rechte Beet, Kinder am Brunnen, Bank */
  euLaeufer(R,[[2.9,3.2],[11.9,3.1],[12,10],[3,10.2]],1.1,0,heuteO(2,{s:1.3}));euLaeufer(R,[[2.9,3.2],[11.9,3.1],[12,10],[3,10.2]],1.1,-1.5,heuteO(12,{s:1.3,karte:0}));
  {const a=euR(R,-1.6,2.9,Math.PI+.4,7,{s:1});armSchwung(a,'ar',1.4,.5,3.4,0);euR(R,-.4,3.1,Math.PI+.1,10,{s:1})}
  {const q=R.P(13.8,6.4);mbank(q[0],q[1],R.ry-Math.PI/2,0xf2f2ee);R.kasten(13,6.4,.8,2.2);euFig(13.8,6,-Math.PI/2,heuteO(20,{sitzt:1,y:.55,hr:0xe0dcd4}),g)}
  frPfau(R,5.6,12.6,.5);
  [[-13.8,5.4],[-13.4,8.6],[13.2,10],[14,2.6],[-11.2,-5],[11.4,-5.4],[-4,14.6],[4,14.6]].forEach(p=>{R.i('cyl',p[0],.5,p[1],.5,1,.5,0xf2ecdc);R.i('sph',p[0],1.7,p[1],.95,.95,.95,0x3a8a3c);R.i('sph',p[0],2.9,p[1],.6,.6,.6,0x3a8a3c);R.k(p[0],p[1],.55)});
  frRand(R,56,15,16.6,[0xf6f6f2,0xe0508a,0xf2c230,0x8a6ad8])}

/* ---------- Käsemarkt: drei Stände mit großen Käserädern, Waage, Käserin am Kessel, Ziegen im Gatter ---------- */
/* Marktstand: Theke mit Markise, Vorderseite lokal +z; c1, c2 Farben der Streifen */
function frStand(R,x,z,rot,c1,c2){const S=grp(x,0,z,R.g);S.rotation.y=rot;box(4.6,.95,1.3,0xa8743f,0,.48,0,S,true);for(let i=0;i<6;i++)box(.05,.9,.04,0x7a5230,-1.9+i*.76,.46,.67,S);box(4.8,.1,1.5,0xf2e8d0,0,1,0,S);[-2.25,2.25].forEach(a=>[-1.7,.7].forEach(b=>cyl(.07,b>0?2.98:3.66,0x7a5230,a,b>0?1.49:1.83,b,S,true)));frMarkise(S,0,3.75,-1.85,5,3.1,c1,c2);R.kasten(x,z,4.8,1.5,rot);const c=Math.cos(rot),s=Math.sin(rot);[-2.25,2.25].forEach(a=>R.k(x+a*c-1.7*s,z-a*s-1.7*c,.2));return S}
function ortKaesemarkt(){const R=rahmen('Käsemarkt'),g=R.g;
  R.sch(0,0,9.8,0xcabfa6,.06);for(let i=0;i<12;i++)for(let j=0;j<12;j++){const x=-8.6+i*1.5+(j%2)*.6,z=-8.6+j*1.5;if(x*x+z*z>84||(i+j*2)%3)continue;R.i('box',x,.07,z,1,.03,.8,[0xb4a88e,0xd8ceb6][i%2])}
  const GE=0xf2c040,OR=0xe8923a,WE=0xf6efd8,RO=0xc83a30,GR=0x9a8a6a;
  /* Stand hinten: große gelbe Räder; Verkäuferin schneidet */
  {const S=frStand(R,0,-6,0,0xf2c230,0xf6f2ea);frRad(S,-1.5,1.05,-.1,.62,.42,GE,0xf8dc80);frRad(S,-1.5,1.47,-.1,.55,.38,OR,0xf4b860);frRad(S,0,1.05,-.15,.68,.36,GR,0xe0d0a0);for(let i=0;i<4;i++)frKeilK(S,.95+(i%2)*.55,1.05+(i>1?.0:0),-.3+(i>1?.5:0),.5,.3,[GE,WE,OR,GE][i],2.2+i*.5);frTrauben(S,.55,1.25,.45,1.1,0x6a3a8a);frTrauben(S,-.75,1.25,.45,1.1,0x8ab83a);box(.7,.05,.45,0x9a6a3a,-.1,1.08,.45,S);frKeilK(S,-.3,1.1,.45,.35,.2,GE,.2)}
  const v1=euR(R,-.1,-7.5,0,5,{schuerze:1});armSchwung(v1,'ar',1.3,.22,3.2,0);{const h=inHand(v1,0x9a6a3a,.25,.08);box(.04,.4,.1,0xd0d6da,0,-.4,.05,h)}
  /* Stand links: rote Kugeln, weiße Weichkäse, Waage */
  {const S=frStand(R,-6.2,-1.6,Math.PI/2,0xd8303a,0xf6f2ea);for(let i=0;i<5;i++)sph(.3,RO,-1.9+(i%3)*.58,1.3+(i>2?.45:0),-.1+(i>2?.05:0),S,1,.92,1);for(let i=0;i<6;i++)frRad(S,.1+(i%3)*.5,1.05+Math.floor(i/3)*.2,-.25,.23,.18,WE,0xfffaf0);for(let i=0;i<3;i++)box(.36,.2,.36,0xf2e6c0,.1+i*.5,1.15,.4,S);
    /* Waage: zwei Schalen wippen */
    const w=grp(1.75,1.05,.1,S);cyl(.22,.08,0xc8a040,0,.04,0,w);cyl(.04,.9,0xc8a040,0,.5,0,w);const ar=grp(0,.95,0,w);box(1.1,.05,.06,0xc8a040,0,0,0,ar);[-1,1].forEach(s=>{const q=grp(s*.5,0,0,ar);[-.12,.12].forEach(d=>box(.015,.5,.015,0xa88030,d,-.25,0,q));frZyl(.22,.04,0xe8c860,0,-.5,0,q);if(s<0)frKeilK(q,-.12,-.48,0,.26,.14,GE,0);else{cyl(.08,.16,0x6a6a70,0,-.4,0,q);cyl(.03,.06,0x6a6a70,0,-.3,0,q)}});bewegt(ar,t=>{ar.rotation.z=Math.sin(t*1.3)*.14*(1+Math.sin(t*.4))*.6})}
  const v2=euR(R,-7.8,-1.4,Math.PI/2,14,{schuerze:1,s:1.3});armSchwung(v2,'ar',1.5,.3,1.6,0);
  /* Stand rechts: Blauschimmel, Asche-Rollen, Körbe mit Nüssen und Brot */
  {const S=frStand(R,6.2,-1.6,-Math.PI/2,0x2a6a9a,0xf6f2ea);frRad(S,-1.6,1.05,-.15,.5,.5,0xe8e2d0,0xdfe4e0);for(let i=0;i<9;i++)sph(.06,0x5a7a98,-1.6+Math.cos(i*2.4)*.35,1.56,-.15+Math.sin(i*2.4)*.32,S,1.2,.2,.8);[0,1].forEach(i=>{const q=frKeilK(S,-.75,1.05,-.35+i*.6,.55,.34,0xece6d4,.2);for(let k=0;k<3;k++)sph(.05,0x5a7a98,.25+k*.12,.34,(k-1)*.07,q,1,.3,1)});for(let i=0;i<5;i++){const c=cyl(.12,.6,i%2?0x8a8a88:WE,.15+(i%3)*.27,1.17+(i>2?.2:0),-.2,S);c.rotation.x=Math.PI/2}korbS(S,1.4,1.05,-.2,0xa87a4a,.75);frBaguette(S,1.5,1.16,.45,1.2,.1);frBaguette(S,1.4,1.16,.25,1.2,-.1);frTrauben(S,.3,1.22,.45,1.1,0x6a3a8a)}
  const v3=euR(R,7.8,-1.8,-Math.PI/2,6,{schuerze:1});armSchwung(v3,'al',1.4,.25,2,0);
  /* Kundschaft: probieren, zeigen, tragen */
  {const a=euR(R,-1.1,-4,Math.PI,10,{korb:1});const b=euR(R,.8,-3.9,Math.PI+.1,17,{s:1});armSchwung(b,'ar',1.9,.25,2.4,0);frKeilK(b.ar,-.05,-.95,.1,.22,.1,GE,0);const c=euR(R,-4.2,-1.2,-Math.PI/2,12,{});armSchwung(c,'ar',1.5,.2,1.6,1);euR(R,4.2,-2.2,Math.PI/2,19,{hr:0xe0dcd4})}
  /* Probiertisch aus einem Fass in der Mitte */
  {wkFass(g,0,-.4,1.1);const t=grp(0,0,-.4,g);frZyl(.75,.08,0xb8844a,0,1.14,0,t,true);frKeilK(t,-.3,1.18,.1,.4,.16,GE,.4);for(let i=0;i<6;i++)box(.11,.11,.11,i%2?GE:WE,.1+(i%3)*.17,1.23,-.25+Math.floor(i/3)*.2,t);frTrauben(t,.35,1.3,.3,.7,0x6a3a8a);R.k(0,-.4,.8)}
  /* Käserin am Kupferkessel: rührt, Dampf; Kannen und Formen */
  {const K=grp(-5.4,0,4.6,g);for(let i=0;i<8;i++){const a=i*.785;R.i('sph',-5.4+Math.cos(a)*.95,.2,4.6+Math.sin(a)*.95,.3,.24,.26,[0x8a847a,0x9a948a][i%2])}[0,1.05,2.1].forEach(a=>{const c=cyl(.1,1.5,0x5a3a22,0,.14,0,K);c.rotation.set(Math.PI/2,0,a)});const f=grp(0,.35,0,K);cone(.25,.6,0xf28a2a,.1,.1,0,f);cone(.18,.5,0xf6d040,-.15,.05,.1,f);bewegt(f,t=>{f.scale.y=1+Math.sin(t*8)*.25});
    frZyl(.95,.95,0xd0783a,0,1.25,0,K,true);sph(.95,0xc06a30,0,.85,0,K,1,.45,1);frZyl(1.02,.1,0xe09050,0,1.74,0,K);frZyl(.88,.04,0xfaf4dc,0,1.72,0,K);[-1,1].forEach(s=>{cyl(.07,2.7,0x5a3a22,s*1.35,1.35,0,K);cyl(.03,.9,0x3a3a3e,s*.9,2.15,0,K)});box(3,.12,.12,0x5a3a22,0,2.65,0,K);rauch(K,0,1.9,0);R.k(-5.4,4.6,1.35);
    const m=euR(R,-3.7,5.3,-2,1,{schuerze:1,s:1.3,hut:'kopftuch',hutf:0xf6f2ea});m.ar.rotation.x=-1.5;const ru=grp(0,1.6,0,K);const s=box(.09,2,.09,0xc89a5a,.5,.5,.1,ru);s.rotation.z=-.35;bewegt(ru,t=>{ru.rotation.y=-.5+Math.sin(t*1.8)*.45});armSchwung(m,'ar',1.5,.12,1.8,0);m.al.rotation.x=-1.3;
    [[-7.4,4.6],[-7.3,5.6]].forEach((p,i)=>{const k=grp(p[0],0,p[1],g);cyl(.36,1,0xc4cad0,0,.5,0,k,true);cyl(.26,.24,0xc4cad0,0,1.1,0,k);cyl(.28,.08,0x9aa4ac,0,1.25,0,k);R.k(p[0],p[1],.45)});
    const t=tischL(g,-5.6,7.2,2.2,.9,0xa8743f,-.3);for(let i=0;i<4;i++){frZyl(.23,.22,0xc9a46a,-.75+i*.5,1.12,0,t);frZyl(.2,.03,WE,-.75+i*.5,1.23,0,t)}R.kasten(-5.6,7.2,2.3,1,-.3)}
  /* Gatter mit Ziegen und Heu, Kind füttert */
  {const z=(a,b)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),q=[];[.5,1].forEach(y=>q.push([[a[0],y,a[1]],[b[0],y,b[1]],.1]));for(let i=0;i<=Math.round(L/1.3);i++){const u=i/Math.round(L/1.3);q.push([[a[0]+(b[0]-a[0])*u,0,a[1]+(b[1]-a[1])*u],[a[0]+(b[0]-a[0])*u,1.2,a[1]+(b[1]-a[1])*u],.14])}frGitter(g,q,0x9a6a3a);R.linie(a[0],a[1],b[0],b[1],.15)};
    box(4,.04,3.9,0x9ac060,6,.08,4.2,g);const E=[[4,2.2],[8,2.2],[8,6.2],[4,6.2]];E.forEach((p,i)=>z(p,E[(i+1)%4]));euTier(R,ziegeM,5.4,4.9,-2.4,1.15,.6);euTier(R,p=>ziegeM(p,0xb88a5a),6.9,3.6,.6,1,.6);{const h=R.P(7,4.9);wkHeu(h[0],h[1],.42)}for(let i=0;i<14;i++)R.i('con',4.4+(i*1.7)%3.3,.25,2.6+(i*1.1)%3.2,.07,.4,.07,0x4aa040);box(1.1,.35,.5,0x7a5230,5,.2,2.8,g);box(.9,.05,.36,0x6ac0e0,5,.38,2.8,g);
    const k=euR(R,3,5.2,Math.PI/2,9,{s:1});armSchwung(k,'ar',1.5,.2,2.2,0);const h=grp(0,-.85,.1,k.ar);for(let i=0;i<4;i++)box(.03,.5,.03,0x5ab040,(i-1.5)*.06,-.1,0,h).rotation.x=(i-1.5)*.2}
  /* Käseregal mit reifenden Rädern, Milchkisten, Säcke, Wimpel */
  {const S=grp(-4.6,0,-7.2,g);S.rotation.y=.65;[.35,1.2,2.05].forEach((y,j)=>{box(3,.1,.8,0x9a6a3a,0,y,0,S);for(let i=0;i<4;i++)frRad(S,-1.08+i*.72,y+.05,0,.32,.4,[GE,OR,GR,WE,0xd8b060][(i+j*2)%5])});[-1.5,1.5].forEach(x=>box(.12,2.9,.8,0x6a4226,x,1.45,0,S,true));box(3.3,.12,1,0x6a4226,0,2.9,0,S);R.kasten(-4.6,-7.2,3.1,.9,.65)}
  {const C=grp(4.6,0,-7.2,g);C.rotation.y=-.6;wkKiste(C,-.7,0,1.2,0);wkKiste(C,.7,.1,1.2,.1,0xb8844a);const t=grp(0,.8,0,C);wkKiste(t,0,0,1.1,.2,0x8a5a32);frRad(C,.9,.82,0,.35,.22,GE);wkSack(C,-1.8,.4,0xe8dcc0,1);wkSack(C,1.9,.3,0xd8c090,.9);R.kasten(4.6,-7.2,4,1.1,-.6)}
  {const P=[[-8.6,1.6],[8.6,1.6]];P.forEach(p=>{cyl(.08,5,0x7a5230,p[0],2.5,p[1],g,true);R.k(p[0],p[1],.2)});const w=grp(0,4.8,1.6,g),q=[];for(let i=0;i<14;i++){const u=i/14,v=(i+1)/14,y=a=>-Math.sin(a*Math.PI)*.7;q.push([[-8.6+u*17.2,y(u),0],[-8.6+v*17.2,y(v),0],.03]);const c=cone(.28,.6,[0x2a4aa8,0xf6f6f2,0xd8303a][i%3],-8.6+(u+v)/2*17.2,y((u+v)/2)-.32,0,w);c.rotation.x=Math.PI;c.scale.z=.04}frGitter(w,q,0xf2f2ee);bewegt(w,t=>{w.rotation.x=Math.sin(t*1.7)*.18})}
  {const b=grp(3.9,0,8,g);b.rotation.y=.35;euFahrrad(0,0,0,0xd8303a,b);box(.8,.5,.75,0xa8743f,1.1,.75,0,b,true);frRad(b,1.1,1,0,.3,.2,GE);frRad(b,1.1,1.2,0,.24,.16,RO,0xf2e6c0);[-.42,.42].forEach(z=>cyl(.25,.06,0x2a2a2e,1.2,.27,z,b).rotation.x=Math.PI/2);R.kasten(4.2,7.9,2.3,.9,.35)}
  /* Besucherin mit Korb geht eine Runde, Hund hofft auf Käse */
  euLaeufer(R,[[-2.2,1.8],[2,1.8],[2.1,-2.2],[1.2,-2.6],[-1.8,-2.6],[-2.4,-1]],1.1,0,heuteO(8,{korb:1}));
  euTier(R,hundM,2.6,-4.6,2.4,.9,.5);
  frRand(R,36,9,10,[0xf2c230,0xf6f6f2,0xd8303a])}

/* bewegte Gruppen: entweder alle Teile mit Schatten (gehende Menschen) oder alle ohne, dann verschmelzen sie zu einem einzigen Teil */
function frSchatten(ab){for(let i=ab;i<scene.children.length;i++)scene.children[i].traverse(o=>{if(!o.userData.keep)return;let p=0;o.traverse(q=>{if(q.userData.person)p=1});o.traverse(m=>{if(m.isMesh)m.castShadow=!!p})})}
function etappeFR(){const ab=scene.children.length;[ortEiffelturm,ortStrassencafe,ortMaler,ortLavendelfeld,ortSchloss,ortKaesemarkt].forEach(f=>{try{f()}catch(e){console.error('Fehler in '+f.name+':',e)}});frSchatten(ab)}
/* ---------- Teil gr.js ---------- */
/* ==================== Gebiet Griechenland (5 Orte, Kürzel gr) ==================== */
/* Lokale Koordinaten je Ort: +z zeigt zum Stichweg (Eingang). Der Streifen |x|<2.5 vom Eingang bis etwa zur Mitte bleibt frei. */
const GR_MARMOR=0xefe6d0,GR_MARMOR2=0xd8ccb0,GR_FELS=[0xc8b48c,0xb8a47c,0xd2c09a,0xa89878],GR_BLAU=0x2468b8,GR_WEISS=0xfbfaf4,GR_PINK=[0xe0409a,0xc82a8a,0xf06ab0,0xd83a7a];
let GR_SAEULE=null,GR_PRISMA=null,GR_STEIN=null;
/* kannelierte Säule (Grundform: Radius 1, Höhe 1, nach oben schmaler) */
function grSaeulenGeo(){if(GR_SAEULE)return GR_SAEULE;const c=new THREE.CylinderGeometry(.8,1,1,20,1,false),p=c.attributes.position;for(let i=0;i<p.count;i++){const a=Math.round(Math.atan2(p.getX(i),p.getZ(i))/(Math.PI/10));if(Math.abs(a)%2){p.setX(i,p.getX(i)*.86);p.setZ(i,p.getZ(i)*.86)}}const g=c.toNonIndexed();g.computeVertexNormals();return GR_SAEULE=g}
/* Säule mit Kapitell (kopf) oder Stumpf */
function grSaeule(par,x,y,z,h,r,kopf,col){const g=grp(x,y,z,par),k=kopf?r*1.1:0,m=new THREE.Mesh(grSaeulenGeo(),mat(col||GR_MARMOR));m.scale.set(r,h-k,r);m.position.y=(h-k)/2;m.castShadow=true;g.add(m);
  if(kopf){cyl(r*1.12,r*.5,GR_MARMOR2,0,h-k+r*.25,0,g);box(r*2.6,r*.6,r*2.6,GR_MARMOR,0,h-r*.3,0,g)}return g}
/* liegende Säulentrommel */
function grTrommel(par,x,z,r,l,ry,y){const g=grp(x,y||0,z,par);g.rotation.y=ry||0;const k=grp(0,r*.9,0,g);k.rotation.z=Math.PI/2;const m=new THREE.Mesh(grSaeulenGeo(),mat(GR_MARMOR));m.scale.set(r,l,r);m.castShadow=true;k.add(m);return g}
/* Tier steht still (wird mit dem Ort verschmolzen, spart Zeichenaufrufe); u = Haltung */
function grEins(g){g.traverse(m=>{if(m.isMesh)m.castShadow=true});return g}
function grStill(t,u){if(t.userData.anim)t.userData.anim(u||0);delete t.userData.anim;return t}
/* dreieckiges Prisma (Giebel, Dach): w breit, h hoch, d tief, Grundseite bei y */
function grPrisma(par,x,y,z,w,h,d,col,sch){if(!GR_PRISMA){const c=new THREE.CylinderGeometry(1,1,1,3);c.rotateX(-Math.PI/2);c.translate(0,.5,0);c.scale(1/1.7321,1/1.5,1);GR_PRISMA=c.toNonIndexed();GR_PRISMA.computeVertexNormals()}
  const m=new THREE.Mesh(GR_PRISMA,mat(col));m.position.set(x,y,z);m.scale.set(w,h,d);m.castShadow=!!sch;par.add(m);return m}
/* kantiger Felsbrocken */
function grFels(par,x,y,z,sx,sy,sz,ry,col){if(!GR_STEIN){const c=new THREE.DodecahedronGeometry(1,0);GR_STEIN=c.index?c.toNonIndexed():c;GR_STEIN.computeVertexNormals()}const m=new THREE.Mesh(GR_STEIN,mat(col));m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.rotation.set((ry||0)*.7,ry||0,(ry||0)*.4);m.castShadow=true;par.add(m);return m}
/* weiß gekalkte Fläche: bleibt auch im Schatten hell */
let GR_KALK=null,GR_KUPPEL=null;
function grHell(m){if(!GR_KALK){GR_KALK=new THREE.MeshLambertMaterial({color:0xffffff});GR_KALK.color.setRGB(1.32,1.31,1.26)}m.material=GR_KALK;return m}
/* Mensch sitzt auf einer Fläche der Höhe h (mit Hindernis) */
function grSitz(R,x,z,rot,i,h,o,ohne){const oo=heuteO(i,Object.assign({sitzt:1,y:h},o||{})),m=euFig(x,z,rot,oo,R.g);if(!ohne)R.k(x,z,.5);return m}
/* Olivenkranz auf dem Kopf */
function grKranz(m){const g=grp(0,.3,-.04,m.kopf);g.rotation.x=-.15;const t=new THREE.Mesh(new THREE.TorusGeometry(.53,.06,4,12),mat(0x6a9a4a));t.rotation.x=Math.PI/2;g.add(t);for(let i=0;i<10;i++){const a=i/10*6.283;sph(.11,i%2?0x7aaa52:0x5a8a42,Math.cos(a)*.54,.07,Math.sin(a)*.54,g,1.2,.6,.8)}return m}
/* Krug mit zwei Henkeln */
let GR_HENKEL=null;
function grKrug(par,x,y,z,s,col){GR_HENKEL=GR_HENKEL||new THREE.TorusGeometry(.2,.04,4,8);const g=grp(x,y,z,par);g.scale.setScalar(s||1);col=col||0xb8643a;cyl(.2,.1,col,0,.05,0,g);sph(.36,col,0,.5,0,g,1,1.15,1);cyl(.365,.1,dk(col,.45),0,.5,0,g);cyl(.15,.36,col,0,.98,0,g);cyl(.21,.08,dk(col,.7),0,1.18,0,g);[-1,1].forEach(q=>{const h=new THREE.Mesh(GR_HENKEL,mat(dk(col,.7)));h.position.set(q*.26,.92,0);g.add(h)});return g}
/* Bougainvillea: pinke Blüten und Blätter auf einer Linie, hängt über h Höhe */
function grBlueten(R,x0,z0,x1,z1,y,h,n){for(let i=0;i<n;i++){const u=n<2?.5:i/(n-1),q=((i*37)%17)/17,w=((i*23)%11)/11-.5;R.i(i%4?'blm':'sph',x0+(x1-x0)*u+w*.3,y-h*q,z0+(z1-z0)*u+w*.36,.3+q*.16,.26+q*.12,.3+w*.1,i%3===2?0x4a8a3a:GR_PINK[i%4])}}
/* trockene Gräser und Blumen auf einer Höhe y */
function grBewuchs(R,x,y,z,r,n){for(let i=0;i<n;i++){const a=i*2.4,q=r*Math.sqrt((i+.5)/n),X=x+Math.cos(a)*q,Z=z+Math.sin(a)*q;if(i%4===3){R.i('cyl',X,y+.2,Z,.03,.4,.03,0x6a9a46);R.i('blm',X,y+.42,Z,.13,.1,.13,[0xe04a3a,0xf2d040,0xffffff,0xb06ae0][(i>>2)%4])}else R.i('con',X,y+.24,Z,.12,.48,.12,i%2?0x8aa04a:0xb8a860)}}

/* ---------- Akropolis: Felsenhügel mit Säulentempel (wird restauriert), Treppenweg, Theater, Werkplatz der Restauratorin ---------- */
function ortAkropolis(){const R=rahmen('Akropolis'),g=R.g,H=3.4,HZ=-5.8;
  R.sch(0,0,14.2,0xd8c496,.06);R.sch(0,8.6,4.4,0xe4d8b8,.1);
  for(let i=0;i<26;i++){const a=i*2.4,q=1+i*.13;R.i('box',Math.cos(a)*q,.11,8.6+Math.sin(a)*q,.9,.03,.6,i%2?0xcfc0a0:0xc4b492,a)}
  /* Felsenhügel mit flacher Kuppe */
  mesh(gDisc,0xbca77c,0,.6,HZ,9.6,1.2,8.6,g).castShadow=true;mesh(gDisc,0xcab68c,0,H/2,HZ,9,H,8.1,g).castShadow=true;mesh(gDisc,0xe0d2ac,0,H+.02,HZ,8.6,.06,7.7,g);
  for(let i=0;i<34;i++){const a=i/34*6.283,b=a>Math.PI?a-6.283:a;if(b>-1&&b<.24)continue;const q=((i*7)%5)/5;grFels(g,Math.sin(a)*(8.9+q*.5),.9+q*.5,HZ+Math.cos(a)*(8+q*.4),1.25+q*.5,1.4+q*.5,1.1+q*.4,i*1.3,GR_FELS[i%4]);if(i%2)grFels(g,Math.sin(a+.1)*8.7,2.5+q*.4,HZ+Math.cos(a+.1)*7.8,.9+q*.4,.9,.8,i*2.1,GR_FELS[(i+2)%4])}
  for(let i=0;i<16;i++){const a=.5+i*.36;R.i('sph',Math.sin(a)*8.2,H+.1,HZ+Math.cos(a)*7.3,.5,.28,.45,i%2?0x7a9a4a:0x8aa45a);grBewuchs(R,Math.sin(a)*10.6,.05,HZ+Math.cos(a)*9.6,.6,3)}
  R.k(0,HZ,8.7);R.k(-3.6,HZ,6.9);R.k(3.6,HZ,6.9);
  /* Treppenweg: steigt links vorn am Felsen zur Kuppe hinauf */
  const N=13,st=i=>{const a=-.92+i*.076;return[Math.sin(a)*9.5,HZ+Math.cos(a)*8.6,a,(i+1)*H/N]};
  for(let i=0;i<N;i++){const s=st(i);box(.86,s[3]-.1,1.9,i%2?0xbfab80:0xb6a278,s[0],s[3]/2-.05,s[1],g,true).rotation.y=s[2];box(.98,.12,2.1,0xf4ecd6,s[0],s[3]-.06,s[1],g).rotation.y=s[2];if(i>0&&i%2===0&&i<12)grFels(g,s[0]+Math.sin(s[2])*1.15,s[3]*.22,s[1]+Math.cos(s[2])*1.1,.6,.3+s[3]*.28,.45,i,GR_FELS[i%4]);if(i%2===0)R.k(s[0],s[1],1.05)}
  grFels(g,1.5,1.2,3.1,1.3,1.7,1,.8,GR_FELS[2]);grFels(g,-8.4,.7,-.2,1,1.1,.9,2,GR_FELS[1]);R.k(1.5,3.1,1);
  [[4,2],[9,5]].forEach(p=>{const s=st(p[0]);euFig(s[0],s[1],Math.atan2(Math.cos(s[2]),-Math.sin(s[2])),heuteO(p[1],{y:s[3],ruck:p[1]===2?0xd8302a:null}),g)});
  /* Tempel (leicht gedreht) */
  const T=grp(0,H,HZ,g);T.rotation.y=.26;box(8.8,.25,10.2,GR_MARMOR2,0,.12,0,T,true);box(8.3,.25,9.7,GR_MARMOR,0,.37,0,T);box(7.8,.25,9.2,GR_MARMOR2,0,.62,0,T);
  const ZS=[4.1,2.73,1.37,0,-1.37,-2.73,-4.1],XS=[-3.4,-2.04,-.68,.68,2.04,3.4],Y=.75,SH=3.3;
  XS.forEach(x=>grSaeule(T,x,Y,4.1,SH,.4,1));ZS.slice(1).forEach(z=>grSaeule(T,-3.4,Y,z,SH,.4,1));
  grSaeule(T,3.4,Y,2.73,SH,.4,1);grSaeule(T,3.4,Y,1.37,SH,.4,1);grSaeule(T,3.4,Y,0,2.1,.4,0);grSaeule(T,3.4,Y,-1.37,1.3,.4,0);grSaeule(T,3.4,Y,-4.1,2.5,.4,0);[-2.04,-.68].forEach(x=>grSaeule(T,x,Y,-4.1,SH,.4,1));grSaeule(T,.68,Y,-4.1,1.5,.4,0);
  /* Gebälk mit Verzierung, Giebel, Dach über der vorderen Hälfte */
  const GY=Y+SH;box(7.8,.8,.95,GR_MARMOR,0,GY+.4,4.1,T,true);box(.95,.8,8.2,GR_MARMOR,-3.4,GY+.4,-.4,T,true);box(.95,.8,3.1,GR_MARMOR,3.4,GY+.4,2.5,T,true);box(3,.8,.95,GR_MARMOR,-2,GY+.4,-4.1,T,true);
  for(let i=0;i<10;i++)box(.34,.5,.08,0x8ab0c8,-3.4+i*.755,GY+.5,4.6,T);for(let i=0;i<10;i++)box(.08,.5,.34,0x8ab0c8,-3.9,GY+.5,3.8-i*.85,T);
  box(8.3,.18,5.4,GR_MARMOR2,0,GY+.88,2.2,T);grPrisma(T,0,GY+.97,2.1,8.3,1.7,5,0xd8b48a,true);grPrisma(T,0,GY+.97,4.72,8.4,1.74,.2,GR_MARMOR,true);grPrisma(T,0,GY+1.1,4.84,6.6,1.3,.06,0x7a9ab8);
  [[0,.75,.3],[-.75,.5,.24],[.75,.5,.24],[-1.5,.36,.19],[1.5,.36,.19],[-2.2,.24,.14],[2.2,.24,.14]].forEach(p=>{sph(p[2],GR_MARMOR,p[0],GY+1.1+p[1]*.55,4.9,T,.8,1.5,.5);sph(p[2]*.5,GR_MARMOR,p[0],GY+1.15+p[1]*1.15,4.94,T)});
  for(let i=0;i<6;i++)[-1,1].forEach(s=>{const b=box(.1,.08,4.9,0xb89068,s*(.5+i*.66),GY+2.6-i*.27,2.1,T);b.rotation.z=-s*.39});
  /* Innenraum: halbhohe Mauern, Platten */
  box(.4,2.6,6,GR_MARMOR2,-1.9,Y+1.3,-.2,T,true);box(.4,1.5,4,GR_MARMOR2,1.9,Y+.75,.8,T,true);box(3.6,2,.4,GR_MARMOR2,-.2,Y+1,-3,T,true);
  /* Gerüst an der rechten Seite mit Restaurator */
  {const G=grp(4.55,.2,.7,T);[[-.55,-1.5],[.55,-1.5],[-.55,0],[.55,0],[-.55,1.5],[.55,1.5]].forEach(p=>cyl(.06,5,0x5a7a9a,p[0],2.5,p[1],G));[1.7,3.5].forEach(y=>{box(1.3,.1,3.3,0xc89a5a,0,y,0,G,true);[-1,1].forEach(s=>box(.06,.06,3.2,0x5a7a9a,s*.55,y+1,0,G))});[-1,1].forEach(s=>{const d=box(.05,3.8,.05,0x5a7a9a,.6,2.3,s*.75,G);d.rotation.x=s*.4});
    const r=euFig(.1,.1,-Math.PI/2,heuteO(6,{y:1.75,schuerze:1,st:'kurz',hut:'muetze',hutf:0xf2c230}),G);const w=inHand(r,0xc8a060,.4,.06);box(.16,.14,.1,0xf2ead8,0,-.46,.05,w);armSchwung(r,'ar',1.5,.3,4,0)}
  /* Kran hebt eine Säulentrommel auf den Stumpf */
  {const K=grp(5.5,0,-1.37,T);box(1,.3,1,0x6a6a70,0,.15,0,K,true);box(.24,6.4,.24,0xf2b830,0,3.3,0,K,true);box(3.4,.22,.22,0xf2b830,-1,6.4,0,K);const b=box(2.1,.1,.1,0xf2b830,-.75,5.8,0,K);b.rotation.z=-.5;box(.6,.5,.5,0x6a6a70,.6,6.2,0,K);
    const s=box(.04,1,.04,0x2a2a2e,-2.1,5.8,0,K),L=grp(-2.1,4,0,K);const m=new THREE.Mesh(grSaeulenGeo(),mat(GR_WEISS));m.scale.set(.38,.8,.38);L.add(m);box(.05,.9,.9,0xc8302a,0,.05,0,L).scale.z=.82;box(.82,.06,.06,0x2a2a2e,0,.5,0,L);
    bewegt(L,t=>{L.position.y=3.5+Math.sin(t*.5)*.75;L.rotation.y=Math.sin(t*.3)*.3});bewegt(s,t=>{const y=L.position.y+.5;s.scale.y=6.35-y;s.position.y=(6.35+y)/2})}
  /* Werkplatz: Sonnensegel, Tisch mit Bruchstücken, Säulentrommeln, Restauratorin und Helfer */
  {const W=grp(-9.4,0,5.8,g);W.rotation.y=.35;[[-2,-1.5],[2,-1.5],[-2,1.5],[2,1.5]].forEach(p=>cyl(.08,p[1]<0?3.9:3.5,0x8a6a4a,p[0],p[1]<0?1.95:1.75,p[1],W));const se=box(4.6,.08,3.5,0xf6f0e0,0,3.75,0,W,true);se.rotation.x=.13;for(let i=0;i<3;i++){const q=box(.5,.1,3.52,GR_BLAU,-1.6+i*1.6,3.75,0,W);q.rotation.x=.13}
    const t=tischL(W,0,-.5,2.6,1.1,0xb8864a);box(.5,.3,.4,GR_MARMOR,-.8,1.16,0,t).rotation.y=.4;sph(.24,GR_MARMOR,0,1.24,-.1,t,.8,1.2,.9);cyl(.12,.16,GR_MARMOR,0,1.06,-.1,t);box(.3,.18,.5,GR_MARMOR2,.7,1.1,.1,t).rotation.y=-.5;cyl(.1,.2,0x3a7ab8,.4,1.1,-.35,t);box(.05,.04,.5,0x6a4220,.1,1.03,.35,t);
    R.kasten(-9.4-.17,5.8-.47,2.7,1.2,.35);[[-2,-1.5],[2,-1.5],[-2,1.5],[2,1.5]].forEach(p=>{const c=Math.cos(.35),s=Math.sin(.35);R.k(-9.4+p[0]*c+p[1]*s,5.8-p[0]*s+p[1]*c,.15)})}
  const re=euR(R,-9.9,6.5,Math.PI+.35,1,{schuerze:1,s:1.3,st:'kurz',hut:'kopftuch',hutf:0xe8862a}),rb=inHand(re,0x8a5a32,.35,.05);box(.12,.12,.06,0xf2e8c8,0,-.4,.05,rb);armSchwung(re,'ar',1.25,.22,5,0);
  grTrommel(g,-6.2,6.6,.55,1,.5);grTrommel(g,-5.1,5.3,.55,1.1,1.1);grSaeule(g,-6.6,0,4.7,.95,.55,0);R.k(-6.2,6.6,.7);R.k(-5.1,5.3,.7);R.k(-6.6,4.7,.6);
  const he=euR(R,-7.3,8.3,-2.2,4,{});he.ar.rotation.x=he.al.rotation.x=-1.2;box(1,.5,.4,GR_MARMOR,-.47,-.75,.1,he.ar);
  {const k=katzeM(g,0xe0a050);k.position.set(-6.6,.95,4.7);k.rotation.y=-.6;leben(k)}
  /* umgestürzte Säule rechts am Fuß des Felsens */
  for(let i=0;i<4;i++){const x=4.2+i*1.28,z=3.5-i*.25;grTrommel(g,x,z,.5,1.05,.18+i*.07);R.k(x,z,.6)}box(1.3,.35,1.3,GR_MARMOR,3,.45,3.9,g,true).rotation.z=1.1;R.k(3,3.9,.6);
  /* Freilichttheater: halbrunde Stufen, Spielfläche, zwei spielen eine Szene, andere schauen zu */
  {const cx=7.8,cz=8;cyl(2.2,.06,0xe8dcc0,cx,.1,cz,g);cyl(.5,.04,0xc8b890,cx,.14,cz,g);
    for(let j=0;j<3;j++){const r=2.75+j*.95,h=.5*(j+1),n=9+j*2;for(let i=0;i<n;i++){const a=-1.35+2.7*i/(n-1);box(.98,h,2.7/(n-1)*(r+.48)+.03,(i+j)%2?GR_MARMOR:0xe4d8bc,cx+Math.cos(a)*r,h/2,cz+Math.sin(a)*r,g,j===2).rotation.y=-a}}
    for(let i=0;i<7;i++){const a=-1.35+2.7*i/6;R.k(cx+Math.cos(a)*3.6,cz+Math.sin(a)*3.6,1.3)}
    const sp=euR(R,cx-.7,cz-.6,1.5,3,{rock:0x2a8a7a,j:0x2a8a7a,s:1.3}),s2=euR(R,cx-.5,cz+1.1,1.9,9,{s:1,j:0xd8a030,rock:0xd8a030});armSchwung(sp,'ar',1.9,.6,1.6,0);armSchwung(s2,'al',1.7,.7,1.9,1);grKranz(sp);
    [[-.7,0,5],[.1,1,8],[.85,0,13]].forEach(p=>{const r=2.75+p[1]*.95+.15,a=p[0];grSitz(R,cx+Math.cos(a)*r,cz+Math.sin(a)*r,-Math.PI/2-a,p[2],.5*(p[1]+1),{s:p[2]===13?1:1.3},1)})}
  /* Besuchergruppe mit Führerin, jemand fotografiert */
  const fu=euR(R,-3.4,6.2,.15,7,{j:0xd8302a,s:1.3});armSchwung(fu,'al',2.4,.25,1.4,0);
  [[-4.7,8.6,2.7,16,{}],[-3.2,9.2,-3.05,12,{karte:1,s:1.3}],[-5.4,10,2.6,5,{s:1}]].forEach(p=>euR(R,p[0],p[1],p[2],p[3],p[4]));
  /* Bäume, Fahne, Vögel, Rand */
  [[-12.5,-2.6,.95],[12.4,-3.2,1],[-11.6,9.4,.75],[4.4,13,.75]].forEach(p=>{const q=R.P(p[0],p[1]);olivenbaum(q[0],q[1],p[2])});[[12.8,.8,.8],[-13.2,1.4,.75],[10.6,-9.6,.85]].forEach(p=>{const q=R.P(p[0],p[1]);zypresse(q[0],q[1],p[2])});
  euFahne(...R.P(-4.2,12.4),'gr',4.8);{const q=R.P(0,HZ);flieger(q[0],q[1],7,12,0,.5,0x3a3a44,0x2a2a30);flieger(q[0],q[1],8,13.5,2.6,.45,0x3a3a44,0x2a2a30)}
  deRand(R,52,12.4,14.6,(x,z)=>z>2&&x>5&&z<12)}

/* ---------- Weißes Inseldorf: verschachtelte Würfelhäuser, blaue Kuppeln, Treppen, Bougainvillea, Windmühle ---------- */
/* Würfelhaus: Vorderseite lokal +z; o: y Sockelhöhe, kup Kuppelradius, tx Türversatz, fen Fenster rechts/links, ohne Tür */
function grHaus(R,x,z,w,d,h,rot,o){o=o||{};const g=grp(x,o.y||0,z,R.g);g.rotation.y=rot||0;grHell(box(w,h,d,GR_WEISS,0,h/2,0,g,true));grHell(box(w+.14,.24,d+.14,GR_WEISS,0,h+.02,0,g));box(w-.5,.05,d-.5,0xd8d2c2,0,h+.16,0,g);
  const tx=o.tx||0;if(!o.zu){grHell(box(1.5,2.95,.1,GR_WEISS,tx,1.47,d/2+.03,g));box(1.2,2.7,.14,GR_BLAU,tx,1.35,d/2+.05,g);box(.05,2.5,.16,0x184a88,tx,1.3,d/2+.06,g);sph(.07,0xe8c050,tx+.2,1.35,d/2+.15,g);box(1.5,.14,.6,0xd8d2c2,tx,.07,d/2+.3,g)}
  (o.fen||[]).forEach(f=>{const y=f[1];box(.8,.95,.1,0x3a5a7a,f[0],y,d/2+.02,g);box(.06,.95,.13,0xf6f6f2,f[0],y,d/2+.03,g);[-1,1].forEach(s=>box(.4,1.02,.1,0x3a80cc,f[0]+s*.62,y,d/2+.06,g));grHell(box(1,.1,.3,GR_WEISS,f[0],y-.55,d/2+.12,g))});
  /* Fenster hinten (und an freien Seiten: o.sei) */
  if(!o.y)[-1,1].forEach(q=>{box(1.1,1.15,.08,0x3a80cc,q*w*.25,2.1,-d/2-.02,g);box(.75,.85,.1,0x3a5a7a,q*w*.25,2.1,-d/2-.03,g);box(.06,.85,.12,0xf6f6f2,q*w*.25,2.1,-d/2-.04,g)});
  (o.sei||[]).forEach(q=>{box(.08,1.15,1.1,0x3a80cc,q*(w/2+.02),2.1,0,g);box(.1,.85,.75,0x3a5a7a,q*(w/2+.03),2.1,0,g);box(.12,.85,.06,0xf6f6f2,q*(w/2+.04),2.1,0,g)});
  if(o.kup){const k=o.kup;grHell(cyl(k*1.15,.6,GR_WEISS,0,h+.42,0,g));GR_KUPPEL=GR_KUPPEL||new THREE.MeshLambertMaterial({color:0x2a72c8});GR_KUPPEL.color.setRGB(.2,.56,1.15);const ku=sph(k,0x2a72c8,0,h+.7,0,g,1,.92,1);ku.material=GR_KUPPEL;ku.castShadow=true;sph(.14,GR_WEISS,0,h+.7+k*.92,0,g)}
  if(!o.y)R.kasten(x,z,w,d,rot||0);return g}
function ortInseldorf(){const R=rahmen('Weißes Inseldorf'),g=R.g;
  R.sch(0,0,13.4,0xf0ece0,.07);
  /* Pflaster: graue Steine mit weißen Fugen */
  for(let i=0;i<190;i++){const a=i*2.4,q=.85*Math.sqrt(i)+.3,x=Math.cos(a)*q,z=Math.sin(a)*q;if(q>12.6)continue;R.i('box',x,.085,z,.74+(i%3)*.12,.03,.62+(i%2)*.14,[0xb8b4a8,0xc6c0b2,0xaaa69c][i%3],a)}
  /* hintere Reihe */
  grHaus(R,-4.8,-10,4.8,4.2,3.8,0,{tx:-1,sei:[-1],fen:[[1.2,1.9]]});grHaus(R,-5.6,-10.6,3,2.8,3,0,{y:3.85,tx:-.6,fen:[[.8,1.7]]});
  grHaus(R,.2,-10.6,4.6,4,4.8,0,{kup:1.65,tx:.9,fen:[[-1.2,1.9],[-1.2,3.8],[1.1,3.9]]});grHaus(R,5,-10.2,4.4,4,3.7,0,{tx:1,sei:[1],fen:[[-1,1.9]]});
  /* linke Reihe, Vorderseite zur Mitte */
  grHaus(R,-10.2,-5,4.2,4,4.1,Math.PI/2,{kup:1.2,tx:-.9,fen:[[1.1,1.9]]});grHaus(R,-10.8,-.4,4.6,4,4.9,Math.PI/2,{tx:.9,fen:[[-1.2,1.9],[-1.2,3.9],[1,4]]});grHaus(R,-10.2,4.3,4.4,3.8,3.7,Math.PI/2,{tx:1.2,fen:[[-1,1.9]]});
  /* rechte Reihe */
  grHaus(R,10.8,-1.2,4.8,4,4.2,-Math.PI/2,{kup:1.6,tx:1,fen:[[-1.2,1.9]]});grHaus(R,10.4,3.9,4.6,3.8,3.8,-Math.PI/2,{tx:-1.3,sei:[1],fen:[[1.1,1.9]]});grHaus(R,11,4.3,2.8,2.4,2.9,-Math.PI/2,{y:3.85,fen:[[.9,1.8]],tx:-.5});
  /* zwei Häuser in der Mitte: dazwischen und dahinter enge Gassen */
  grHaus(R,-3.9,-4.5,3.6,3.4,3.7,0,{tx:.7,fen:[[-.95,1.9]]});grHaus(R,4.7,-4.8,3.6,3.2,3.6,0,{tx:-.8,fen:[[.95,1.9]]});
  /* Treppe außen am Haus links vorn und am Haus rechts in der Mitte */
  const tr=(x,z,dx,dz,n,h,ry)=>{for(let i=0;i<n;i++){const b=box(.56,h*(i+1)/n-.1,1.2,GR_WEISS,x+dx*i,h*(i+1)/n/2-.05,z+dz*i,g,true);grHell(b).rotation.y=ry||0;box(.58,.1,1.26,0xb4b0a4,x+dx*i,h*(i+1)/n-.05,z+dz*i,g).rotation.y=ry||0}};
  tr(-7.7,7.2,-.5,0,7,3.4,0);R.kasten(-9.2,7.2,3.7,1.3);tr(6.95,-2.2,0,-.5,7,3.4,Math.PI/2);R.kasten(6.95,-3.7,1.2,3.7);
  /* Windmühle mit Stoffflügeln */
  {const M=grp(10,0,-7.4,g);M.rotation.y=-.75;cyl(1.9,.5,0xe4dfd2,0,.25,0,M);grHell(cyl(1.65,5.3,GR_WEISS,0,2.65,0,M,true));cone(2.05,1.9,0x9a8050,0,6.2,0,M,true);cyl(2.06,.16,0x7a6440,0,5.3,0,M);box(1,2.6,.2,GR_BLAU,0,1.3,1.62,M);box(.6,.7,.2,0x3a5a7a,0,3.6,1.6,M);cyl(.12,1.2,0x6a4a2a,0,5.3,1.8,M).rotation.x=Math.PI/2;
    const W=grp(0,5.3,2.25,M);sph(.22,0x6a4a2a,0,0,0,W);for(let i=0;i<10;i++){const a=i/10*6.283,A=grp(0,0,0,W);A.rotation.z=a;cyl(.035,2.2,0x6a4a2a,0,1.1,0,A);const s=grPrisma(A,.3,2.12,.03,.62,1.7,.03,i%2?0xfdfbf4:0xeee8da);s.rotation.z=Math.PI;grHell(s)}
    const ri=new THREE.Mesh(new THREE.TorusGeometry(2.1,.03,4,20),mat(0x8a7a5a));W.add(ri);bewegt(W,t=>{W.rotation.z=-t*.7});R.k(10,-7.4,1.9)}
  /* Bougainvillea an Wänden und über Türen */
  grBlueten(R,-6.2,-7.75,-5.2,-7.75,3.6,1.1,16);grBlueten(R,-5.6,-2.75,-5.4,-2.75,3.4,3,18);grBlueten(R,-8.5,2.3,-8.2,1.3,3.5,3,20);grBlueten(R,8.7,1.1,8.6,1.7,3.9,3.3,22);grBlueten(R,2.2,-8.5,3,-8.1,3.5,3.2,18);grBlueten(R,3,-3.1,4.4,-3.1,3.55,.5,12);grBlueten(R,8.35,5.3,8.35,5.8,3.7,3.2,16);
  /* Laube mit Tisch: Salat, Käse, Brot, Wasser; vier Leute */
  {const L=grp(4.4,0,3,g);[[-2,-1.7],[2,-1.7],[-2,1.7],[2,1.7]].forEach(p=>{cyl(.09,3.5,GR_WEISS,p[0],1.75,p[1],L,true);R.k(4.4+p[0],3+p[1],.18)});[-1.7,1.7].forEach(z=>box(4.5,.12,.14,0x3a80cc,0,3.5,z,L));for(let i=0;i<7;i++)box(.1,.1,3.9,0x3a80cc,-2+i*.667,3.6,0,L);
    for(let i=0;i<30;i++){const x=2.5+((i*13)%29)/29*3.9,z=1.2+((i*7)%31)/31*3.6;R.i('blm',x,3.75,z,.48,.18,.42,i%3?0x4f9040:GR_PINK[i%4])}
    const t=tischL(L,0,0,2.4,1.3,0xf6f6f2);box(2.5,.03,.5,0x3a80cc,0,1.03,0,t);cyl(.4,.14,0xf8f8f4,0,1.11,0,t);for(let i=0;i<9;i++)sph(.09,[0xd8302a,0x6ab040,0xd8302a,0x3a2a3a][i%4],Math.cos(i*2.4)*.24,1.21,Math.sin(i*2.4)*.24,t);box(.3,.12,.24,0xfffdf6,0,1.28,0,t);
    box(.5,.14,.36,0xfffdf6,-.8,1.12,.25,t);cyl(.24,.04,0x3a80cc,-.8,1.04,.25,t);sph(.2,0xc8884a,.75,1.12,-.3,t,1.5,.7,.8);cyl(.1,.34,0x9ad0e0,.75,1.19,.3,t);[[-.5,-.45],[.4,.5],[-.3,.48],[.35,-.48]].forEach(p=>cyl(.17,.03,0xf8f8f4,p[0],1.03,p[1],t));R.kasten(4.4,3,2.5,1.4);
    [[-.7,-1.25,0,1,{s:1.3}],[.7,-1.25,0,16,{}],[-.65,1.25,Math.PI,11,{}],[.7,1.25,Math.PI,9,{s:1}]].forEach((p,i)=>{hocker(L,p[0],p[1],.6);const m=grSitz(R,4.4+p[0],3+p[1],p[2],p[3],.62,p[4]);if(i%2)armSchwung(m,'ar',1.35,.3,1.8,i)})}
  /* jemand streicht eine Wand frisch weiß (mit Rolle und Eimer, unten noch grau) */
  {box(.06,1.7,1.5,0xcfc4ac,8.45,1.3,3.2,g);box(.08,.9,1.1,GR_WEISS,8.43,1.7,3.1,g);const m=euR(R,7.3,3,Math.PI/2,2,{hut:'muetze',hutf:0xf2c230,j:0xf2f2ee,st:'kurz'});const h=inHand(m,0x8a6a42,.7,.06);const r=cyl(.11,.6,0xfdfdf8,0,-.75,.05,h);r.rotation.z=Math.PI/2;armSchwung(m,'ar',1.6,.35,2.2,0);cyl(.28,.5,0x9aa0a6,7.5,.25,4.2,g,true);cyl(.24,.04,0xffffff,7.5,.51,4.2,g);R.k(7.5,4.2,.3)}
  /* Frau fegt vor dem Haus, jemand gießt Blumen auf der Dachterrasse, Spaziergänger in den Gassen */
  {const m=euR(R,-7.7,.9,1.2,5,{schuerze:1});const b=inHand(m,0x9a6a3a,1.5,.05);box(.5,.3,.14,0xd8b860,0,-1.6,.05,b);armSchwung(m,'ar',.55,.3,2.6,0);m.al.rotation.x=-.7}
  {const m=euFig(5,-5.2,-.5,heuteO(8,{y:3.8,s:1.3}),g);const k=grp(0,-.85,.1,m.ar);cyl(.18,.34,0x3a80cc,0,-.05,0,k);const t=cyl(.04,.5,0x3a80cc,0,-.05,.3,k);t.rotation.x=1;armSchwung(m,'ar',1.1,.15,1.5,0);[[3.4,-3.7],[4.4,-3.6],[5.6,-3.7],[6,-4.6]].forEach((p,i)=>{cyl(.24,.4,0xb8643a,p[0],3.98,p[1],g);R.i('sph',p[0],4.4,p[1],.34,.3,.34,i%2?0x4a9040:0xd8304a)})}
  euLaeufer(R,[[-1.1,-6.95],[-6.9,-6.95],[-6.9,-4],[-6.6,-.9],[-1.1,-1.2]],1,0,heuteO(12,{korb:1}));
  {const k=euR(R,-5.2,7.6,-1.9,3,{s:1});armSchwung(k,'ar',1.1,.2,2,0)}
  /* Katzen: auf der Mauer, auf der Treppe, auf dem Pflaster */
  const mau=(x0,z0,x1,z1)=>{const L=Math.hypot(x1-x0,z1-z0),b=grHell(box(L,1.1,.5,GR_WEISS,(x0+x1)/2,.55,(z0+z1)/2,g,true)),a=Math.atan2(-(z1-z0),x1-x0);b.rotation.y=a;box(L+.1,.12,.6,0x3a80cc,(x0+x1)/2,1.14,(z0+z1)/2,g).rotation.y=a;R.linie(x0,z0,x1,z1,.3)};
  mau(-8.4,9.4,-4.6,11.6);mau(4.6,11.6,9.4,8.4);
  [[-6.6,1.2,10.4,.5,0xe0a050],[7,1.2,10,2.8,0xf2f0ea],[-6.5,0,7,-.6,0x5a5a60]].forEach((p,i)=>{const k=katzeM(g,p[4]);k.position.set(p[0],p[1],p[2]);k.rotation.y=p[3];k.scale.setScalar(1.15);if(i===1)grStill(k,2);else leben(k)});
  /* Wäscheleine, Blumentöpfe, Fahne, Möwen */
  {const p0=[-7.9,2.6],p1=[-3.6,5.2];[p0,p1].forEach(p=>{cyl(.07,3.1,GR_WEISS,p[0],1.55,p[1],g);R.k(p[0],p[1],.2)});const a=Math.atan2(-(p1[1]-p0[1]),p1[0]-p0[0]),W=grp((p0[0]+p1[0])/2,3,(p0[1]+p1[1])/2,g);W.rotation.y=a;box(5,.03,.03,0x4a4a4a,0,0,0,W);const T=grp(0,0,0,W);[[-1.8,.7,0x3a80cc],[-.9,.9,0xfdfdf8],[.2,.8,0xe0605a],[1.2,.8,0xf2d060]].forEach((q,i)=>box(q[1],.9+i%2*.25,.03,q[2],q[0],-.5-i%2*.12,0,T));bewegt(T,t=>{T.rotation.x=Math.sin(t*1.7)*.2})}
  [[-2.6,-2.3],[2.5,-2.4],[-7.8,-3.2],[8.3,.9],[-2.2,-8.2],[-7.8,6],[2.4,-7.9],[-4,12.2],[4,12.2]].forEach((p,i)=>{cyl(.32,.55,i%2?0xb8643a:0x3a80cc,p[0],.28,p[1],g,true);R.i('sph',p[0],.75,p[1],.42,.34,.42,0x4a9040);for(let k=0;k<4;k++)R.i('blm',p[0]+Math.cos(k*1.6)*.26,.98,p[1]+Math.sin(k*1.6)*.26,.16,.14,.16,BLF[(i+k)%6]);R.k(p[0],p[1],.35)});
  /* Orangenbaum mit runder Sitzmauer, daran ein Leser */
  {const x=-3.4,z=1.6,q=R.P(x,z);orangenbaum(q[0],q[1],1.15);grHell(cyl(1.15,.62,GR_WEISS,x,.31,z,g,true));cyl(1.2,.08,0x3a80cc,x,.64,z,g);cyl(.85,.1,0x7a5a3a,x,.68,z,g);R.k(x,z,1.25);const m=grSitz(R,x+.75,z+.75,.8,14,.68,{s:1.3,st:'kurz'},1);m.ar.rotation.x=m.al.rotation.x=-1;box(.5,.36,.04,0xd8302a,-.47,-.75,.22,m.ar).rotation.x=1}
  {const q=R.P(0,2);flieger(q[0],q[1],8,11,1,.4,0xf4f4f4,0x9aa0a6)}
  {const q=R.P(-12.2,9);olivenbaum(q[0],q[1],.8)}{const q=R.P(12,8.4);zypresse(q[0],q[1],.8)}
  deRand(R,40,12.8,14.2,(x,z)=>z<-4&&Math.abs(x)<9)}

/* ---------- Hafen mit Fischerbooten: Kaimauer, bunte Boote, Netze und Schwämme, Fischerin, Leuchtturm ---------- */
/* Fischerboot (Bug +x), Wasserlinie bei y = 0 */
function grBoot(par,L,c1,c2,haus){const g=grp(0,0,0,par),B=L*.36,D=L*.17,sp=L*.07,m=new THREE.Mesh(wkRumpfGeo(L,B,D,sp,c1),wkVMat());m.castShadow=true;m.position.y=D*.62;g.add(m);const y=D*.62;
  [-1,1].forEach(s=>{for(let i=0;i<9;i++){const u=-.86+i*.2,v=u+.2,w=q=>B/2*Math.pow(Math.max(0,1-q*q),.55),a=[u*L/2,s*w(u)],b=[v*L/2,s*w(v)],h=(sp*Math.pow(Math.abs(u),3.2)+sp*Math.pow(Math.abs(v),3.2))/2,l=Math.hypot(b[0]-a[0],b[1]-a[1]);const r=box(l+.06,.14,.12,c2,(a[0]+b[0])/2,y+h+.03,(a[1]+b[1])/2,g);r.rotation.y=Math.atan2(-(b[1]-a[1]),b[0]-a[0])}});
  box(L*.62,.06,B*.6,0xc8a070,0,y-D*.5,0,g);[-.5,.1,.55].forEach(u=>box(.3,.08,B*.72*Math.pow(1-u*u,.4),0xd8b480,u*L/2,y-D*.12,0,g));const s=cyl(.07,.9,c2,L/2+.02,y+sp+.15,0,g);s.rotation.z=-.2;
  [-1,1].forEach(q=>{sph(.1,0xffffff,L*.42,y-.02,q*B*.21,g);sph(.055,0x1a3a6a,L*.45,y-.02,q*B*.23,g)});
  if(haus){box(1.3,1.9,B*.5,0xf8f8f4,-L*.16,y+.55,0,g,true);box(1.6,.12,B*.64,c2,-L*.16,y+1.55,0,g);box(.04,.55,B*.36,0x3a5a7a,-L*.16+.66,y+1,0,g);box(.8,.55,B*.52,0x3a5a7a,-L*.16,y+1,0,g)}else{cyl(.04,2,0x8a6a42,.1,y+.8,0,g);const f=grp(.1,y+1.7,0,g);euTuch(f,'gr',.6,.38)}
  return g}
function ortFischerhafen(){const R=rahmen('Hafen mit Fischerbooten'),g=R.g,uf=x=>-4.85+x*.127;
  R.sch(0,2.2,8.9,0xd8cdb4,.06);
  for(let i=0;i<80;i++){const a=i*2.4,q=.95*Math.sqrt(i)+.4,x=Math.cos(a)*q,z=2.2+Math.sin(a)*q;if(z<uf(x)+1)continue;R.i('box',x,.07,z,1,.03,.7,i%2?0xc4b89e:0xb8ac92,a)}
  /* Kaimauer an der Uferlinie */
  for(let i=0;i<15;i++){const x=-9.8+i*1.3;box(1.34,.62,1.3,i%2?0xc8bea8:0xbab098,x,.2,uf(x)+.25,g,true).rotation.y=-.127;if(i%3===1&&x<7){cyl(.16,.5,0x3a3a44,x,.76,uf(x)+.3,g,true);cyl(.22,.1,0x3a3a44,x,1.03,uf(x)+.3,g)}}
  R.linie(-10,uf(-10)+.5,9.8,uf(9.8)+.5,.4);
  /* bunte Boote liegen am Kai und schaukeln */
  [[-8.2,5.6,0x2a72c8,0xf2c230,0],[-4.4,6.2,0xf6f4ea,0x2a72c8,1],[-.6,5.6,0xd8402a,0xf6f4ea,0],[3.3,6.2,0x2a9a7a,0xf2802a,1]].forEach((b,i)=>{const z=uf(b[0])-.75-b[1]/2,k=grp(b[0],.12,z,g);k.rotation.y=-Math.PI/2-.127;const s=grBoot(k,b[1],b[2],b[3],b[4]);box(.03,.03,.9,0xd8c8a0,b[0],.55,uf(b[0])-.25,g).rotation.x=-.3;bewegt(s,t=>{s.rotation.x=Math.sin(t*1.3+i*1.7)*.09;s.rotation.z=Math.sin(t*.9+i)*.03;s.position.y=Math.sin(t*1.1+i*2)*.06})});
  /* Boot fährt draußen vorbei */
  {const p=x=>R.P(x,-16.4),A=[];for(let i=0;i<=14;i++)A.push(p(-13+i*3));const B=grp(0,0,0),s=grBoot(B,6.6,0xf2c230,0x2a72c8,1);s.position.y=.12;const f=euFig(-2,0,Math.PI/2,heuteO(3,{s:1,y:.5}),s);f.ar.rotation.x=-2.5;fahren(B,pendel(A,.8),1.1,0)}
  /* Mole mit kleinem Leuchtturm */
  {const x=8.4,z0=uf(8.4);box(2.4,.7,5.4,0xb8ae98,x,.25,z0-2.5,g,true);for(let i=0;i<9;i++)grFels(g,x+(i%2?1.35:-1.35),.2,z0-.7-i*.55,.55,.45,.5,i*1.7,0xa8a090);
    const L=grp(x,.6,z0-3.9,g);cyl(1.05,.4,0xc8bea8,0,.2,0,L);[0,1,2,3].forEach(i=>cyl(.8-i*.09,1.1,i%2?0x2a72c8:GR_WEISS,0,.95+i*1.1,0,L,true));cyl(.85,.12,0xe8e4d8,0,4.86,0,L);cyl(.36,.75,0xfff0a8,0,5.28,0,L);cone(.6,.6,0xd8402a,0,5.95,0,L,true);for(let i=0;i<8;i++)cyl(.02,.4,0x3a3a44,Math.cos(i*.785)*.78,5.1,Math.sin(i*.785)*.78,L);box(.5,1,.1,0x2a72c8,0,.95,.78,L);
    const li=grp(0,5.28,0,L);box(.12,.35,.9,0xffffff,0,0,0,li);bewegt(li,t=>{li.rotation.y=t*1.2});const q=R.P(x-.2,z0-1.2);sitz(q[0],.6,q[1],.6,3,1.8)}
  /* Netze trocknen auf Gestellen */
  [[-8.6,2.2,.9],[-8.8,5.4,1.2]].forEach((p,i)=>{const G=grp(p[0],0,p[1],g);G.rotation.y=p[2];[-1.4,1.4].forEach(x=>cyl(.07,2.5,0x8a6a42,x,1.25,0,G,true));cyl(.05,3.1,0x8a6a42,0,2.45,0,G).rotation.z=Math.PI/2;wkNetz(G,0,.35,.05,2.7,2.1,0,0,i?0xd8802a:0x3a8a9a);R.kasten(p[0],p[1],3,.4,p[2])});
  {const n=grp(-5.4,0,4.4,g);sph(.8,0xd8a02a,0,.1,0,n,1.2,.45,1);sph(.55,0xe8b840,.4,.35,.2,n,1.1,.5,1);for(let i=0;i<7;i++)sph(.12,0xd8402a,Math.cos(i)*.8,.34,Math.sin(i)*.6,n);R.k(-5.4,4.4,.8)}
  /* Netz flicken */
  {hocker(g,-6.2,3,.6);const m=grSitz(R,-6.2,3,.5,4,.62,{st:'kurz',hut:'hut',hutf:0xe0c888});armSchwung(m,'ar',1.15,.2,4,0);m.al.rotation.x=-1.1}
  /* Schwämme: aufgefädelt an der Leine und im Korb */
  {const S=grp(6.6,0,4.6,g);S.rotation.y=-1.1;[-1.8,1.8].forEach(x=>cyl(.07,2.7,0x8a6a42,x,1.35,0,S,true));box(3.7,.04,.04,0x6a5a42,0,2.6,0,S);const T=grp(0,2.6,0,S);for(let i=0;i<7;i++){const x=-1.5+i*.5;box(.02,1.3,.02,0x6a5a42,x,-.65,0,T);for(let j=0;j<3;j++)sph(.2+((i+j)%3)*.04,[0xe8c060,0xd8a848,0xf0d080][(i+j)%3],x,-.35-j*.42,0,T,1,.85,.9)}bewegt(T,t=>{T.rotation.x=Math.sin(t*1.5)*.1});R.kasten(6.6,4.6,3.8,.4,-1.1);korbS(g,5.2,.06,3.4,0xe8c060,1.5);korbS(g,5.7,.06,2.4,0xd8a848,1.3);R.k(5.4,2.9,.9)}
  euR(R,5,6.2,2.1,16,{j:0x2a9a7a}).ar.rotation.x=-2.2;
  /* Fischerin sortiert den Fang in Kisten mit Eis; Katzen warten */
  {const t=tischL(g,3.8,-.6,2.6,1.1,0x8ab0c0);for(let i=0;i<5;i++)wkFisch(t,-.9+i*.42,1.1,(i%2)*.3-.15,.75,.4+i*.3,[0xb0c0d0,0xe08a7a,0x8aa8c8][i%3]);R.kasten(3.8,-.6,2.7,1.2);
    [[2,-2.5,0x2a72c8],[3.4,-2.7,0xd8402a],[4.8,-2.5,0x2a9a7a]].forEach((k,i)=>{const K=grp(k[0],0,k[1],g);box(1.1,.4,.8,k[2],0,.2,0,K,true);box(.98,.06,.68,0xeaf6fa,0,.4,0,K);for(let j=0;j<3;j++)wkFisch(K,-.1,.48,-.22+j*.22,.65,j*.2,[0xb0c0d0,0xe08a7a,0x8aa8c8][i]);R.kasten(k[0],k[1],1.1,.8)});
    const m=euR(R,3.6,.7,Math.PI,1,{schuerze:1,hut:'kopftuch',hutf:0x3a80cc});armSchwung(m,'ar',1.35,.35,2,0);armSchwung(m,'al',1.2,.25,2,1.6)}
  [[1.2,-.2,-.5,0xe0a050],[1.5,1.2,.2,0x3a3a3e],[6.2,-.9,2.9,0xf2f0ea]].forEach(p=>{const k=katzeM(g,p[3]);k.position.set(p[0],0,p[1]);k.rotation.y=p[2];k.scale.setScalar(1.15);if(p[0]>1.4)grStill(k,p[0]);else leben(k);R.k(p[0],p[1],.3)});
  /* Fischer trägt eine Kiste, Kind angelt auf der Kaimauer, jemand streicht ein Boot an Land */
  {const m=euLaeufer(R,[[-3.6,-2.4],[-.6,-2.2],[-.4,.6],[-3.4,1]],.9,0,heuteO(0,{hut:'muetze',hutf:0x2a4a8a}));m.ar.rotation.x=m.al.rotation.x=-1.2;box(1,.4,.6,0xd8a860,-.47,-.85,.1,m.ar)}
  {const x=-6.6,z=uf(x)+.1,m=grSitz(R,x,z,Math.PI,9,.52,{s:1});m.ar.rotation.x=-1.3;const r=grp(0,-.75,.1,m.ar);const s=cyl(.02,2.8,0x8a6a42,0,-.9,.5,r);s.rotation.x=-.45;bewegt(r,t=>{r.rotation.x=Math.sin(t*.9)*.08})}
  {const K=grp(-5,0,8,g);K.rotation.y=-.5;[-1.1,1.1].forEach(x=>box(.3,.5,1.5,0x8a6a42,x,.25,0,K,true));const s=grBoot(K,4.4,0x8a4ab0,0xf6f4ea,0);s.position.y=.42;R.kasten(-5,8,4.4,1.5,-.5);const m=euR(R,-2.95,6.9,-.95,14,{s:1.3,j:0xf2c230,st:'pferd'}),h=inHand(m,0x8a6a42,.35,.05);box(.16,.16,.06,0x8a4ab0,0,-.42,.05,h);armSchwung(m,'ar',1.2,.3,2.4,0);cyl(.2,.32,0x8a4ab0,-3.3,.16,8.9,g)}
  /* Fässer, Seilrollen, Laterne, Möwen, Palme */
  wkFass(g,7.4,.8,1.1);wkFass(g,8.4,1.4,1.1);R.k(7.4,.8,.5);R.k(8.4,1.4,.5);wkSeilrolle(g,-2.2,.06,-3.5,1,0xd8b870);wkSeilrolle(g,6.6,.06,-2.8,1.1,0xd8b870);R.k(6.6,-2.8,.5);{const q=R.P(8.4,7.2);mlaterne(q[0],q[1])}{const q=R.P(9.6,4.2);palme(q[0],q[1],.8)}{const q=R.P(-9.8,-1.2);olivenbaum(q[0],q[1],.7)}
  [[0,-7,6,7,0,.5],[3,-6,5,9,2,.42],[-4,-5,7,10,4,.36]].forEach(f=>{const q=R.P(f[0],f[1]);flieger(q[0],q[1],f[2],f[3],f[4],f[5],0xf6f6f2,0x9aa0a6)});[[-1.8,.52],[5,.52]].forEach((p,i)=>{const q=R.P(p[0],uf(p[0])+.4);const v=vogelM(scene,0xf6f6f2,0xffffff,2);v.position.set(q[0],p[1],q[1]);v.rotation.y=i*2+1});
  deRand(R,36,9.6,11.2,(x,z)=>z<0)}

/* ---------- Olympia-Laufbahn: Sandbahn mit Startlinie aus Stein, Wettlauf, Weitsprung, Grashang, Olivenkränze ---------- */
function ortOlympia(){const R=rahmen('Olympia-Laufbahn'),g=R.g;
  R.sch(0,0,13.2,0x9aba5e,.05);R.sch(1,8.2,4.6,0xdccba0,.08);
  /* Bahn aus Sand mit Steinrand, Start und Ziel */
  box(22.4,.06,5.4,0xe0c08c,0,.06,-3.2,g).receiveShadow=true;for(let i=0;i<19;i++)[-.4,-6].forEach(z=>R.i('box',-10.8+i*1.2,.12,z,1.05,.2,.34,i%2?0xd8d0bc:0xc8bea6));for(let i=0;i<60;i++)R.i('box',-10.6+((i*17)%59)/59*21,.095,-5.5+((i*7)%31)/31*4.6,.5,.012,.1,0xcfae78,i);
  [-9.4,9.4].forEach(x=>{for(let i=0;i<5;i++)box(.8,.1,1.02,GR_MARMOR,x,.09,-5.3+i*1.06,g);[-.16,.16].forEach(d=>box(.08,.11,5.2,0x9a907a,x+d,.092,-3.2,g))});
  [-9.4,9.4].forEach((x,k)=>[-6.2,-.2].forEach(z=>{box(.34,1.1,.34,GR_MARMOR,x,.55,z,g,true);R.k(x,z,.3)}));
  /* vier Kinder laufen um die Wette, dann locker zurück */
  for(let i=0;i<4;i++){const w=grp(-9,0,-1.4-i*1.2,g),m=mfig(0,0,Math.PI/2,heuteO(i*3+1,{s:1,j:[0xe0402a,0x2a78d0,0xf2c230,0x2aa05a][i],h:[0xf6f4ea,0x2a3a5a,0x3a3a4a,0xf6f4ea][i],lang:0}),w);grKranz(m);m.ar.rotation.x=-.7;m.al.rotation.x=.6;
    bewegt(w,t=>{const T=t/15,n=Math.floor(T),u=T-n,d=.3+((n*3+i*(n%2?3:1)+i)%4)*.028;let x=-9,v=0,r=0;if(u<.05)x=-9.1;else if(u<.05+d){x=-9.1+19.2*(u-.05)/d;v=1}else if(u<.5)x=10.1;else if(u<.92){x=10.1-19.2*(u-.5)/.42;v=.6;r=Math.PI}w.position.x=x;w.rotation.y=r;const q=v?Math.sin(t*(v===1?13:8)+i)*(v===1?.95:.6):0;m.bl.rotation.x=q;m.br.rotation.x=-q;w.position.y=v===1?Math.abs(Math.sin(t*13+i))*.1:0})}
  /* Trainerin am Start, Helfer mit Fahne am Ziel */
  {const m=euR(R,-9.6,.9,2.6,1,{j:0xf27a2a,s:1.3,st:'kurz',hut:'muetze',hutf:0xf6f4ea});armSchwung(m,'ar',2.6,.35,1.7,0);box(.3,.4,.05,0xf6f2ea,0,-.85,.15,m.al)}
  {const m=euR(R,9.8,.9,-2.8,4,{});const f=grp(0,-.85,.1,m.ar);cyl(.03,1.2,0xd8dce0,0,.5,0,f);const q=grp(0,.85,0,f);euTuch(q,'gr',.8,.5);armSchwung(m,'ar',2,.5,2.4,0)}
  /* Grashang mit drei Stufen, Zuschauende */
  [[8.2,.6,-7.6],[7.4,1.2,-9.4],[5.8,1.8,-11.2]].forEach((b,k)=>{box(b[0]*2,b[1],1.9,[0x86b04e,0x8eb856,0x96be5c][k],0,b[1]/2,b[2],g,true);[-1,1].forEach(s=>sph(1,[0x86b04e,0x8eb856,0x96be5c][k],s*b[0],0,b[2],g,1.3,b[1]*1.02,1.1));for(let i=0;i<15;i++){const x=-b[0]+i*b[0]/7+((i*5)%3)*.2;R.i('con',x,b[1]+.15,b[2]+.75-((i*7)%4)*.1,.08,.34,.08,0x5a9a3a);if(i%3===0){R.i('blm',x+.3,b[1]+.12,b[2]-.6,.13,.1,.13,BLF[(i+k)%6])}}});
  R.kasten(0,-9.5,17.6,5.4);[-1,1].forEach(s=>R.k(s*8.4,-8,1.3));
  [[-6.2,0,2,{st:'pferd'}],[-4.8,0,5,{s:1}],[-.8,0,3,{}],[4.4,0,7,{}],[5.8,0,9,{s:1}],[-3,1,8,{}],[1.6,1,6,{st:'kurz',hut:'hut',hutf:0xe8d8a0}],[3,1,13,{s:1}],[-.6,2,16,{}]].forEach((p,i)=>{const m=grSitz(R,p[0],-7.35-p[1]*1.8,0,p[2],.6*(p[1]+1),p[3],1);if(i===1||i===3||i===6)armSchwung(m,'ar',2.6,.4,4,i);else if(i===4){m.ar.rotation.x=m.al.rotation.x=-2.8}});
  /* Weitsprunggrube mit Anlauf; ein Kind springt, ein anderes harkt den Sand */
  {box(4.6,.14,.2,0x9a6a3a,-9.2,.09,3,g);box(4.6,.14,.2,0x9a6a3a,-9.2,.09,5.8,g);[-11.4,-7].forEach(x=>box(.2,.14,3,0x9a6a3a,x,.09,4.4,g));box(4.3,.08,2.7,0xf4e2b0,-9.2,.07,4.4,g);for(let i=0;i<8;i++)R.i('sph',-10.6+i*.4,.1,3.7+((i*5)%7)*.22,.3,.07,.22,0xe8d298);box(3.6,.05,1.3,0xd89a62,-5,.07,4.4,g);box(.3,.07,1.3,0xfdfdf8,-6.8,.08,4.4,g);
    const w=grp(-3.2,0,4.4,g),m=mfig(0,0,-Math.PI/2,heuteO(6,{s:1,j:0xb04ad0,h:0x2a3a5a,lang:0}),w);grKranz(m);
    bewegt(w,t=>{const u=(t/8)%1;let x,y=0,z=4.4,r=0,q=0;if(u<.1)x=-3.3;else if(u<.28){x=-3.3-3.4*(u-.1)/.18;q=Math.sin(t*13)*.9}else if(u<.4){const f=(u-.28)/.12;x=-6.7-2.7*f;y=Math.sin(f*Math.PI)*1.1;q=-1.1}else if(u<.55)x=-9.4;else if(u<.62){const f=(u-.55)/.07;x=-9.4;z=4.4+2.3*f;r=Math.PI/2;q=Math.sin(t*7)*.5}else if(u<.92){const f=(u-.62)/.3;x=-9.4+6.1*f;z=6.7;r=Math.PI;q=Math.sin(t*7)*.5}else{const f=(u-.92)/.08;x=-3.3;z=6.7-2.3*f;r=-Math.PI/2;q=Math.sin(t*7)*.5}
      w.position.set(x,y,z);w.rotation.y=r;m.bl.rotation.x=q;m.br.rotation.x=u>=.28&&u<.4?q*.8:-q;m.ar.rotation.x=m.al.rotation.x=u>=.28&&u<.5?-2.4:-.3});
    const h=euR(R,-12,3.4,1.1,9,{s:1.3}),s=inHand(h,0x9a6a3a,1.5,.05);box(.9,.1,.1,0x6a4a2a,0,-1.5,.05,s);armSchwung(h,'ar',.7,.25,2,0)}
  /* Tisch mit Olivenkränzen für alle und Wasserkrügen */
  {const t=tischL(g,6.6,6.6,2.8,1.1,0xb8864a);box(2.9,.03,.5,0xf6f4ea,0,1.03,0,t);const T=new THREE.TorusGeometry(.26,.07,4,10);for(let i=0;i<5;i++){const k=new THREE.Mesh(T,mat(i%2?0x6a9a4a:0x7aaa52));k.rotation.x=Math.PI/2;k.position.set(-1.05+i*.52,1.1+(i%2)*.06,(i%2)*.24-.1);t.add(k)}R.kasten(6.6,6.6,2.9,1.2);
    grKrug(g,8.7,0,7.2,1.15);grKrug(g,9.3,0,6.3,1,0xc87a4a);grKrug(g,8.5,0,5.8,.9,0xa8542e);R.k(8.8,6.4,1);
    const a=euR(R,6.8,5.3,0,5,{j:0x3a80cc,s:1.3});a.ar.rotation.x=a.al.rotation.x=-1.4;const k=new THREE.Mesh(new THREE.TorusGeometry(.3,.07,4,10),mat(0x6a9a4a));k.rotation.x=Math.PI/2;k.position.set(-.47,-.85,.15);a.ar.add(k);
    const b=grKranz(euR(R,5.8,8.1,-2.9,9,{s:1,j:0x2aa05a}));armSchwung(b,'ar',2.5,.4,4,0);const c=grKranz(euR(R,7.4,8.3,2.9,2,{s:1,j:0xe0402a}));c.al.rotation.x=-1.6;cyl(.1,.2,0xb8643a,0,-.85,.1,c.al)}
  [[-3.6,6.2],[-10,8.2],[10.8,9],[4.2,1.4],[-5.8,1.8],[6,11.2],[-2.8,10],[-12.4,.4],[12.8,-2]].forEach(p=>grBewuchs(R,p[0],.05,p[1],1.1,9));
  for(let i=0;i<22;i++){const a=i*2.4,q=.8+i*.16;R.i('box',1+Math.cos(a)*q,.095,8.2+Math.sin(a)*q,.8,.03,.55,i%2?0xc8b488:0xbca87c,a)}
  /* zwei Kinder spielen mit einem Reifen */
  {const k=euR(R,4,4.6,2.6,13,{s:1,st:'zoepfe'});armSchwung(k,'ar',1.5,.4,3,0);const q=euR(R,3.4,2.2,.4,8,{s:1});q.al.rotation.x=-1.6;const h=grp(0,.62,0,g),t=new THREE.Mesh(new THREE.TorusGeometry(.6,.05,5,16),mat(0xd8302a));h.add(t);box(.05,1.1,.05,0xf2c230,0,0,0,h);bewegt(h,w=>{const f=Math.sin(w*.8);h.position.set(4.9,.67,3.3+f*1.2);h.rotation.set(0,Math.PI/2,-f*2)})}
  /* Säulenreste einer alten Halle rechts */
  {const P=[[6.2,2.6,3.6,1],[8.3,2.5,3.6,1],[10.2,2.6,2.2,0],[12.1,2.8,1.2,0]];P.forEach(p=>{box(1.3,.3,1.3,GR_MARMOR2,p[0],.15,p[1],g,true);grSaeule(g,p[0],.3,p[1],p[2],.45,p[3]);R.k(p[0],p[1],.75)});box(3.2,.6,.9,GR_MARMOR,7.2,4.2,2.55,g,true);box(3.4,.14,1.1,GR_MARMOR2,7.2,4.56,2.55,g);grTrommel(g,11.4,4.8,.45,1,.7);grTrommel(g,10.4,5.5,.45,.9,1.9);R.k(11,5.1,1.1)}
  [[-4,1.6],[-4.2,9.2],[3.6,.9]].forEach((p,i)=>{if(i===2)return;grSaeule(g,p[0],0,p[1],.6+i*.3,.45,0);R.k(p[0],p[1],.5)});{const q=R.P(-4,1.6);sitz(q[0],.6,q[1],1,1,1.4)}
  /* Bank mit Sporttaschen, Bäume, Fahne, Schmetterlinge */
  {const q=R.P(-6.4,8.6);mbank(q[0],q[1],R.ry+2.7);const c=Math.cos(2.7),s=Math.sin(2.7);grSitz(R,-6.4+.6*c+.05*s,8.6-.6*s+.05*c,2.7,11,.68,{},1);box(.6,.4,.35,0xd8302a,-6.4-.6*c,.88,8.6+.6*s,g).rotation.y=2.7;box(.6,.4,.35,0x2a72c8,-7.9,.25,7.8,g,true)}
  [[-9.2,10.2,.8],[-11.8,-7.8,.9],[11.6,-7.6,.95],[12,7.4,.7]].forEach(p=>{const q=R.P(p[0],p[1]);olivenbaum(q[0],q[1],p[2])});euFahne(...R.P(-3.6,11.6),'gr',4.8);{const q=R.P(8,10);falter(q[0],q[1],2,1.5,1,0xffffff)}
  deRand(R,56,12.6,14.4,(x,z)=>z<-6&&Math.abs(x)<8)}

/* ---------- Schafe und Ziegen am Berghang: Felshang, kletternde Ziegen, Hirtin mit Hund, Steinhütte, Käse ---------- */
const grZiegeM=automerge(function(par,f){f=f||0xf2eee4;return grEins(vier(par,{f:f,w:f,d:0x3a3430,sc:0xf6f2ea,h:.95,bl:.7,bh:.34,bw:.28,lr:.06,bauch:1,na:.6,nl:.42,nr:.13,hr:.2,hl:1.6,ht:.25,gr:.8,oh:1,tr:.08,tl:1.4,tw:6,
  x:(g,kh)=>{[-1,1].forEach(z=>{const h=cone(.05,.42,0x8a7a62,-.1,.32,z*.1,kh);h.rotation.z=.7});sph(.07,0xd8d0c0,.32,-.3,0,kh,.6,1.6,.6);sph(.09,0xe8b840,-.02,-.34,0,kh,1,1.2,1);cyl(.07,.04,0xc8302a,-.02,-.24,0,kh)}}))});
const grSchafM=automerge(function(par,f){f=f||WK_WOLLE;return grEins(vier(par,{f:f,w:f,d:0x2a2420,lf:0x4a3a2e,sc:0x4a3a2e,hf:0x5a4636,nf:f,h:.82,bl:.72,bh:.4,bw:.36,lr:.06,bauch:1,na:.5,nl:.3,nr:.15,hr:.18,hl:1.5,ht:.3,gr:.9,oh:.9,ef:0x5a4636,tr:.1,tl:1,tw:4,
  x:(g,kh)=>{for(let i=0;i<6;i++)sph(.26,dk(f,.94+(i%2)*.06),-.5+(i%3)*.45,.98+(i>2?.08:0),(i>2?.14:-.14),g,1,.8,1);sph(.08,0xe8b840,-.02,-.3,0,kh,1,1.2,1)}}))});
function ortBerghang(){const R=rahmen('Schafe und Ziegen am Berghang'),g=R.g;
  R.sch(0,0,9.7,0xa8b868,.05);R.sch(0,6,3,0xd0bc8a,.08);R.sch(-5.6,4.8,3.4,0xd0bc8a,.07);
  /* Felshang in drei Absätzen mit Grasdecken */
  const A=[[9,5,1,-5.2],[7,3.7,2.1,-6.1],[4.3,2.4,3.5,-6.9]];A.forEach((a,k)=>{mesh(gDisc,GR_FELS[(k+1)%4],0,a[2]/2,a[3],a[0],a[2],a[1],g).castShadow=true;mesh(gDisc,[0x96ac56,0x9eb25c,0xa8b866][k],0,a[2]+.02,a[3],a[0]*.95,.06,a[1]*.94,g);
    const n=[24,18,12][k];for(let i=0;i<n;i++){const w=i/n*6.283,q=((i*7)%5)/5;grFels(g,Math.sin(w)*a[0],a[2]-.55+q*.2,a[3]+Math.cos(w)*a[1],.9+q*.5,.55+q*.15,.75+q*.3,i*1.7+k,GR_FELS[(i+k)%4])}});
  grFels(g,1.6,3.8,-7.8,1.5,1.4,1.2,.6,GR_FELS[0]);grFels(g,2.8,3.4,-7.2,.9,.9,.8,1.9,GR_FELS[3]);grFels(g,-2.2,3.6,-8,1,1,.9,2.6,GR_FELS[1]);
  R.k(-4.8,-5.3,4.5);R.k(0,-5.3,5.2);R.k(4.8,-5.3,4.5);R.k(-8,-4.6,1.9);R.k(8,-4.6,1.9);
  [[-6.5,1.02,-3.4],[6.4,1.02,-3],[-3,1.02,-1.5],[4.2,1.02,-1.6],[-4.6,2.12,-4.2],[4.9,2.12,-4.6],[-1.8,2.12,-3.2],[-1.4,3.52,-6],[8,1.02,-5],[-8,1.02,-5.4]].forEach((p,i)=>{grBewuchs(R,p[0],p[1],p[2],.8,6);for(let k=0;k<3;k++)R.i('sph',p[0]+k*.35-.4,p[1]+.16,p[2]+(k%2)*.4-.5,.3,.26,.28,i%2?0x9a80b8:0x6a8a4a)});
  /* Ziegen klettern, eine springt von Absatz zu Absatz */
  const zi=(x,y,z,r,f,s,u)=>{const t=grZiegeM(g,f);t.position.set(x,y,z);t.rotation.y=r;t.scale.setScalar(s||1.15);if(u)grStill(t,u);else leben(t)};
  zi(-.2,3.5,-6.1,-1.2,0xf2eee4);zi(-5,2.1,-5.6,2.4,0x8a6a4a,0,3);zi(4.6,2.1,-5.4,.3,0x4a3e38,0,9);zi(-5.6,1,-2.6,-.4,0xe8dcc8);zi(6.8,1,-3.8,-2.2,0xb8906a,.8,5);
  {const w=grp(0,1,-1.5,g),t=grZiegeM(w,0xd8c8b0);t.scale.setScalar(1.05);bewegt(w,q=>{const u=(q/9)%1;let f=0,y=0,r=0;if(u<.4)f=0;else if(u<.46){f=(u-.4)/.06;y=Math.sin(f*Math.PI)*.8}else if(u<.5){f=1;r=(u-.46)/.04}else if(u<.9){f=1;r=1}else if(u<.96){f=1-(u-.9)/.06;r=1;y=Math.sin(f*Math.PI)*.8}else{f=0;r=1-(u-.96)/.04}w.position.set(1.4+f*.2,1.03+f*1.1+y,-1.6-f*2);w.rotation.y=1.5+r*Math.PI;t.userData.anim(q*(u>.4&&u<.46?0:1))})}
  /* Schafe grasen rechts auf der Wiese, Hund läuft um die Herde, Hirtin mit Stab */
  [[5,1,.4,0],[7.7,3,2.3,0xf6f2e8],[7.7,.4,-1.4,0x5a4a3e],[5.5,3.5,-2.4,0],[6.5,1.8,3.4,0xf2eadc]].forEach((p,i)=>{if(i<2)euTier(R,par=>grSchafM(par,p[3]||WK_WOLLE),p[0],p[1],p[2],1.1,.55);else{const t=grSchafM(g,p[3]||WK_WOLLE);t.position.set(p[0],0,p[1]);t.rotation.y=p[2];t.scale.setScalar(i===4?.75:1.1);grStill(t,i*2.3);R.k(p[0],p[1],.55)}});
  {const w=grp(0,0,0,g),h=hundM(w);h.scale.setScalar(1.15);const B=bahn(Array.from({length:18},(_,i)=>{const a=i/18*6.283;return[6.5+Math.cos(a)*2.8,2.1+Math.sin(a)*2.5]}));bewegt(w,t=>{const p=B.at(t*2);w.position.set(p[0],0,p[1]);w.rotation.y=Math.atan2(-p[3],p[2]);h.userData.anim(t)})}
  {const m=euR(R,3.2,5.4,1.9,1,{s:1.3,st:'kurz',hut:'hut',hutf:0xe0c888,j:0x4a8a6a});const s=grp(0,-.78,.12,m.ar);cyl(.05,2.5,0x8a6238,0,.2,0,s);const k=new THREE.Mesh(new THREE.TorusGeometry(.18,.05,4,8),mat(0x8a6238));k.position.set(0,1.6,0);s.add(k);m.kopf.rotation.y=.35;armSchwung(m,'al',1.8,.3,1.6,0)}
  /* Tränke mit Wasser, Kind füttert ein Lamm, Wandernde */
  {const t=grp(6,0,7.2,g);t.rotation.y=.5;box(2.6,.6,1,0xa89c86,0,.3,0,t,true);box(2.3,.06,.7,0x5ab0d8,0,.6,0,t);box(.5,1.5,.5,0x9a8e78,1.6,.75,0,t,true);box(.5,.1,.12,0x6a6a70,1.2,1.2,0,t);const w=cyl(.05,.6,0xbfe4f4,1,.9,0,t);bewegt(w,q=>{w.scale.x=.05+Math.sin(q*12)*.012});R.kasten(6,7.2,2.7,1.1,.5);R.k(7.4,6.4,.4)}
  {const m=euR(R,3.05,8.1,2.3,9,{s:1});m.ar.rotation.x=-1.2;cyl(.08,.34,0xf8f8f4,0,-.9,.15,m.ar);const l=grSchafM(g,0xfaf6ee);l.position.set(4.1,0,7.2);l.rotation.y=Math.PI+.75;l.scale.setScalar(.65);leben(l);R.k(4.1,7.2,.35)}
  euR(R,-3.2,8.7,2.6,6,{ruck:0xd8302a,karte:1,s:1.3});
  /* Steinhütte mit Plattendach */
  {const h=grp(-7,0,.6,g);h.rotation.y=.45;box(4.2,3.3,3.4,0xb8aa8c,0,1.65,0,h,true);for(let i=0;i<62;i++){const s=i%2?1:-1;if(i<26)box(.6+(i%3)*.12,.34,.08,[0xa89a7c,0xc8bc9c,0x9a8e74][i%3],-1.75+(i%7)*.58,.25+Math.floor(i/7)*.82+(i%2)*.1,1.71,h);else box(.08,.34,.62,[0xa89a7c,0xc8bc9c,0x9a8e74][i%3],s*2.11,.3+((i>>1)%6)*.5,-1.25+(Math.floor(i/12)*.85+((i>>1)%2)*.42)%2.7,h)}
    box(1.5,2.9,.1,0x8a7e66,.5,1.45,1.74,h);box(1.2,2.7,.12,0x6a8a9a,.5,1.35,1.78,h);sph(.07,0x3a3a3e,.9,1.35,1.88,h);box(.7,.7,.12,0x3a4a5a,-1.2,1.9,1.76,h);box(.9,.12,.3,0x8a6a42,-1.2,1.5,1.85,h);
    [-1,1].forEach(s=>{for(let k=0;k<3;k++){const q=box(4.9,.16,.95,[0x8e8676,0x9c9484,0x827a6a][k],0,3.4+k*.5,s*(1.65-k*.66),h,true);q.rotation.x=s*.62}});grPrisma(h,0,3.3,0,3.4,1.3,4.1,0xb0a284).rotation.y=Math.PI/2;box(4.9,.2,.5,0x7a7262,0,4.78,0,h);R.kasten(-7,.6,4.3,3.5,.45)}
  /* Käse: Kessel mit Milch, Tücher tropfen ab, Tisch mit Fetablöcken, Fässer */
  {const K=grp(-3.9,0,2.9,g);[0,2.1,4.2].forEach(a=>{const b=cyl(.05,2.4,0x5a4a3a,Math.cos(a)*.6,1.15,Math.sin(a)*.6,K);b.rotation.set(Math.sin(a)*-.5,0,Math.cos(a)*.5)});sph(.6,0xb86a3a,0,.95,0,K,1,.75,1);cyl(.54,.06,0xfdfaf0,0,1.28,0,K);for(let i=0;i<7;i++)sph(.18,0x9a9488,Math.cos(i*.9)*.6,.1,Math.sin(i*.9)*.6,K);cone(.22,.5,0xf28a2a,0,.28,0,K);R.k(-3.9,2.9,.85);
    const m=euR(R,-3.5,4.3,-2.9,2,{schuerze:1,s:1.3,st:'pferd'}),l=inHand(m,0x9a6a3a,1.1,.05);l.rotation.x=.5;bewegt(m.ar,t=>{m.ar.rotation.x=-1.35+Math.sin(t*2)*.08;m.ar.rotation.z=Math.cos(t*2)*.18})}
  {const t=tischL(g,-6.4,5.4,2.6,1.1,0xb8864a,.3);for(let i=0;i<5;i++)box(.42,.3,.36,0xfffdf4,-1+i*.48,1.16,(i%2)*.2-.1,t,true).rotation.y=i*.2;box(.4,.28,.34,0xfffdf4,-.5,1.45,0,t);box(.5,.02,.5,0x8ab0d8,.95,1.02,.2,t);cyl(.16,.3,0xb8643a,1,1.17,-.2,t);R.kasten(-6.4,5.4,2.7,1.2,.3);
    const m=euR(R,-6.1,6.6,Math.PI+.2,7,{schuerze:1,hut:'kopftuch',hutf:0xf6f4ea});armSchwung(m,'ar',1.3,.22,3,0);armSchwung(m,'al',1.3,.22,3,3.1)}
  {const G=grp(-9.1,0,4.2,g);G.rotation.y=1.1;[-1.2,1.2].forEach(x=>cyl(.08,2.5,0x8a6a42,x,1.25,0,G,true));cyl(.07,2.8,0x8a6a42,0,2.45,0,G).rotation.z=Math.PI/2;const T=grp(0,2.4,0,G);[-.75,0,.75].forEach(x=>{cyl(.02,.4,0xd8d0c0,x,-.2,0,T);sph(.27,0xfdfaf0,x,-.62,0,T,1,1.2,1);cone(.14,.25,0xfdfaf0,x,-.3,0,T)});bewegt(T,t=>{T.rotation.x=Math.sin(t*1.6)*.08});[-.75,0,.75].forEach(x=>cyl(.3,.24,0x9a6a3a,x,.12,0,G));R.kasten(-9.1,4.2,2.8,.6,1.1)}
  wkFass(g,-8.4,7,1);wkFass(g,-7.6,7.8,1.1);R.k(-8.4,7,.5);R.k(-7.6,7.8,.5);[[-4.6,7.2],[-5.1,7.8]].forEach(p=>{cyl(.22,.6,0xc8ccd0,p[0],.3,p[1],g,true);cyl(.13,.2,0xb0b4b8,p[0],.68,p[1],g)});R.k(-4.85,7.5,.5);
  /* Trockenmauer am Rand */
  const mau=(x0,z0,x1,z1)=>{const L=Math.hypot(x1-x0,z1-z0),n=Math.round(L/.55),a=Math.atan2(-(z1-z0),x1-x0);for(let i=0;i<n;i++){const u=(i+.5)/n,x=x0+(x1-x0)*u,z=z0+(z1-z0)*u;[0,1].forEach(k=>R.i('box',x,.2+k*.36,z,.6,.34,.5-k*.06,[0xb0a488,0xc4b89a,0x9a8e74][(i+k)%3],a+(i%3-1)*.12));if(i%2)R.i('box',x,.85,z,.5,.26,.36,0xbcb092,a+.2)}R.linie(x0,z0,x1,z1,.25)};mau(10.2,-1.2,10.3,4);mau(10.3,4,8.6,7.6);mau(-10.4,-1.6,-10.6,2.4);
  {const q=R.P(-10.6,-4.8);olivenbaum(q[0],q[1],.8)}{const q=R.P(4.2,9.4);olivenbaum(q[0],q[1],.7)}{const q=R.P(0,-5);flieger(q[0],q[1],6,9,1,.35,0x6a5038,0x8a6a48)}{const q=R.P(-1,-2);falter(q[0],q[1],2,2.4,0,0xffffff)}
  deRand(R,40,9.2,10.8,(x,z)=>z<1)}

/* bewegte Teile: Schatten je Teil einheitlich (ganze Figuren, Boote: ja; Arme, Tücher: nein), damit jedes nur ein Zeichenaufruf ist */
function grSparen(n0){scene.children.slice(n0).forEach(c=>c.traverse(o=>{if(!o.userData.keep||o.isMesh)return;let n=0,p=0;o.traverse(m=>{if(m.isMesh)n++;if(m.userData.person)p=1});o.traverse(m=>{if(m.isMesh)m.castShadow=!!p||n>14})}))}
function etappeGR(){const n0=scene.children.length;[ortAkropolis,ortInseldorf,ortFischerhafen,ortOlympia,ortBerghang].forEach(f=>{try{f()}catch(e){console.error('Fehler in '+f.name+':',e)}});grSparen(n0)}
/* ---------- Teil it.js ---------- */
/* ==================== Gebiet Italien (6 Orte, Kürzel it) ==================== */
/* Lokale Koordinaten je Ort: +z zeigt zum Stichweg (Eingang). */
/* Wandstück mit Bogenöffnung (Breite w, Höhe h, Tiefe d, Öffnung ow x oh; spitz = venezianischer Spitzbogen); Form wird gemerkt */
const IT_GEO={};
function itBogGeo(w,h,d,ow,oh,spitz){const k=[w,h,d,ow,oh,spitz?1:0].join('|');if(IT_GEO[k])return IT_GEO[k];const s=new THREE.Shape(),o=ow/2,y=spitz?oh-ow*.95:oh-o;
  s.moveTo(-w/2,0);s.lineTo(-o,0);s.lineTo(-o,y);
  if(spitz){s.quadraticCurveTo(-o,y+ow*.5,-o*.35,y+ow*.68);s.lineTo(0,oh);s.lineTo(o*.35,y+ow*.68);s.quadraticCurveTo(o,y+ow*.5,o,y)}else for(let i=1,n=h<.7?4:ow<1.2?6:8;i<=n;i++){const a=Math.PI-i/n*Math.PI;s.lineTo(Math.cos(a)*o,y+Math.sin(a)*o)}
  s.lineTo(o,0);s.lineTo(w/2,0);s.lineTo(w/2,h);s.lineTo(-w/2,h);s.closePath();const g=new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:false,curveSegments:3});g.translate(0,0,-d/2);return IT_GEO[k]=g}
/* Tier ohne eigene Bewegung (spart Zeichenaufrufe) */
function itStill(t){t.traverse(o=>{delete o.userData.anim;delete o.userData.frei});return t}
/* bewegte Teile sparsam machen: Arme, Beine und kleine Teile ohne Schatten, große bewegte Dinge einheitlich mit Schatten (sonst je Teil drei statt ein bis zwei Aufrufe) */
function itSparen(n0){scene.children.slice(n0).forEach(c=>c.traverse(k=>{if(!k.userData.keep)return;let per=null,n=0;k.traverse(o=>{if(o.userData.person){per=per||[];per.push(o)}if(o.isMesh)n++});const gross=per||n>30;k.traverse(o=>{if(o.isMesh)o.castShadow=!!gross&&o.geometry!==gDisc});if(per&&per.length===1)per[0].children.slice(0,2).forEach(b=>b.traverse(o=>{if(o.isMesh)o.castShadow=false}))}))}
function itBogen(par,x,y,z,w,h,d,ow,oh,col,rot,spitz){const m=mesh(itBogGeo(w,h,d,ow,oh,spitz),col,x,y,z,1,1,1,par,h>2&&!spitz);m.rotation.y=rot||0;return m}
/* leuchtendes Teil (Glut) */
const IT_GLUT={};
function itGlut(geo,c,x,y,z,sx,sy,sz,par){const m=new THREE.Mesh(geo,IT_GLUT[c]=IT_GLUT[c]||new THREE.MeshBasicMaterial({color:c}));m.position.set(x,y,z);m.scale.set(sx,sy,sz);par.add(m);return m}
/* sanfter Rauch, Größe s */
function itRauch(par,x,y,z,s,n,col){const g=grp(x,y,z,par),P=Array.from({length:n||4},()=>sph(.5,col||0xeeeeee,0,0,0,g));bewegt(g,t=>{P.forEach((p,i)=>{const f=(t*.14+i/P.length)%1;p.position.set(f*f*2.4*s,f*4.2*s,Math.sin(i*2+f*3)*.3*s);p.scale.setScalar(s*(f<.85?.25+f*.75:(1-f)*5.9+.01))})});return g}
/* sitzende Figur auf einem Hocker */
function itSitz(R,x,z,rot,i,o){hocker(R.g,x,z,.5);R.k(x,z,.55);return euR(R,x,z,rot,i,Object.assign({sitzt:1,y:.55},o||{}))}
/* Sonnenschirm, zweifarbig */
function itSchirm(R,x,z,c1,c2,h){h=h||3.9;const g=grp(x,0,z,R.g);cyl(.3,.14,0x8a8a90,0,.07,0,g);cyl(.05,h,0xf2f2ee,0,h/2,0,g);for(let i=0;i<8;i++){const a=i/8*6.283,s=new THREE.Mesh(itKeil(),mat(i%2?c1:c2));s.rotation.y=a;s.position.y=h;s.castShadow=true;g.add(s)}sph(.09,c1,0,h+.05,0,g);R.k(x,z,.2);return g}
function itKeil(){if(IT_GEO.keil)return IT_GEO.keil;const r=1.75,y=-.65,a=Math.PI/8,A=[0,0,0],B=[Math.cos(a)*r,y,Math.sin(a)*r],C=[Math.cos(a)*r,y,-Math.sin(a)*r],B2=[B[0],y-.22,B[2]],C2=[C[0],y-.22,C[2]],t=[A,B,C,B,B2,C2,B,C2,C],p=[];t.forEach(q=>p.push(...q));for(let i=0;i<t.length;i+=3)p.push(...t[i],...t[i+2],...t[i+1]);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(p),3));g.computeVertexNormals();return IT_GEO.keil=g}
/* Eiswaffel mit Kugeln */
function itWaffel(par,x,y,z,s,F){const g=grp(x,y,z,par);cone(.17*s,.5*s,0xd8a050,0,.25*s,0,g).rotation.x=Math.PI;F.forEach((c,i)=>sph(.17*s,c,F.length===1?0:(i===2?0:(i?.1:-.1)*s),(i===2?.78:.56)*s,0,g));return g}
/* Eiswaffel in der rechten Hand, Arm nach vorn */
function itEis(m,F){m.ar.rotation.x=-1.75;const h=grp(0,-.82,.06,m.ar);h.rotation.x=1.75;itWaffel(h,0,-.2,.05,1.1,F);return h}
/* Motorroller (Vorderrad bei +x) */
function itRoller(x,z,rot,col,par){const g=grp(x,0,z,par);g.rotation.y=rot||0;[-.75,.8].forEach(a=>{const r=cyl(.36,.16,0x2a2a2e,a,.36,0,g);r.rotation.x=Math.PI/2;const n=cyl(.17,.18,0xd8dce0,a,.36,0,g);n.rotation.x=Math.PI/2});
  sph(.62,col,-.62,.78,0,g,1.15,.75,.62);box(1,.14,.5,col,.1,.42,0,g);const s=box(.14,1.05,.72,col,.62,.95,0,g,true);s.rotation.z=.18;sph(.3,col,.82,.62,0,g,1.1,.6,.45);box(.95,.16,.42,0x5a3a22,-.5,1.28,0,g);cyl(.04,.5,0xd8dce0,.48,1.6,0,g).rotation.z=.18;box(.07,.07,.95,0x2a2a2e,.44,1.82,0,g);sph(.16,0xf6f2d8,.58,1.72,0,g);[-1,1].forEach(q=>{cyl(.11,.03,0xbfe0f0,.46,2.05,q*.42,g).rotation.z=Math.PI/2;sph(.06,0xd8302a,-1.3,.85,q*.12,g)});return g}
/* Tisch mit rot-weiß kariertem Tuch (Karos instanziert) */
function itKaroTisch(R,x,z,w,d){const t=tischL(R.g,x,z,w,d,0xf6f2ea);box(w+.1,.34,d+.1,0xf6f2ea,0,.86,0,t);const n=Math.round(w/.3),m=Math.round(d/.3),a=(w+.1)/n,b=(d+.1)/m;for(let i=0;i<n;i++)for(let j=0;j<m;j++)if((i+j)%2)R.i('box',x-(w+.1)/2+a*(i+.5),1.035,z-(d+.1)/2+b*(j+.5),a,.03,b,0xd8302a);for(let i=0;i<n;i+=2)[-1,1].forEach(s=>R.i('box',x-(w+.1)/2+a*(i+.5),.86,z+s*(d/2+.06),a,.34,.03,0xd8302a));R.kasten(x,z,w+.1,d+.1);return t}
/* Pizza in fünf Schritten: 0 Teigkugel, 1 Teig, 2 Soße, 3 belegt, 4 gebacken */
function itPizza(par,x,y,z,s,k){const g=grp(x,y,z,par);g.scale.setScalar(s||1);if(k===0){sph(.3,0xf6ead0,0,.2,0,g,1,.75,1);return g}cyl(.5,.07,k===4?0xc88a3a:0xf2e2bc,0,.035,0,g);if(k>1)cyl(.42,.04,0xd03a22,0,.07,0,g);if(k>2){for(let i=0;i<6;i++){const a=i*1.05+.3;cyl(.1,.03,k===4?0xf6e2a0:0xfaf6ea,Math.cos(a)*.26,.1,Math.sin(a)*.26,g)}for(let i=0;i<4;i++){const a=i*1.57;sph(.06,0x3a9a3a,Math.cos(a)*.13,.12,Math.sin(a)*.13,g,1.4,.4,.8)}}return g}
/* Bodensteine locker über eine Fläche */
function itPlatten(R,n,r,cx,cz,c1,c2,ohne){for(let i=0;i<n;i++){const a=i*2.4,q=Math.sqrt((i+.5)/n)*r,x=cx+Math.cos(a)*q,z=cz+Math.sin(a)*q;if(ohne&&ohne(x,z))continue;R.i('box',x,.085,z,.9+(i%3)*.2,.03,.7+(i%2)*.3,i%2?c1:c2,i*.8)}}

/* ---------- Schiefer Turm: weißer Rundturm mit Säulengalerien, Wiese, Foto mit stützenden Händen, Andenkenstand ---------- */
function ortSchieferTurm(){const R=rahmen('Schiefer Turm'),g=R.g,W=0xf4f0e6,S=0xe0dacb,D=0x8a8478;
  R.sch(0,0,10.6,0x84c05a,.05);R.sch(.6,-3.5,4.7,0xe2dccb,.08);R.sch(.6,-3.5,3.7,0xc8c2b2,.1);box(3.2,.06,7,0xe2dccb,.2,.05,3.4,g);
  for(let i=0;i<26;i++){const a=i/26*6.283;if(Math.abs(Math.sin(a)-1)<.12)continue;R.i('box',.6+Math.cos(a)*4.6,.22,-3.5+Math.sin(a)*4.6,.95,.34,.3,0xf2eee2,-a+1.57)}
  /* Turm: unten geschlossen mit Blendbögen, darüber sechs offene Säulengalerien, oben die Glockenstube; alles zusammen geneigt */
  const T=grp(.6,-.3,-3.5,g);T.rotation.z=-.135;const RU=IT_GEO.rund=IT_GEO.rund||new THREE.CylinderGeometry(1,1,1,18),ring=(r,h,c,y,s)=>mesh(RU,c,0,y,0,r,h,r,T,s);
  ring(2.95,.8,S,.35);ring(2.6,3.4,W,2.2,true);ring(2.9,.22,S,3.95);
  for(let i=0;i<12;i++){const a=i/12*6.283,x=Math.sin(a),z=Math.cos(a);itBogen(T,x*2.72,.7,z*2.72,1.42,3.15,.22,1,2.75,i%6===3?S:W,a);const b=a+.2618;cyl(.11,2.7,S,Math.sin(b)*2.86,1.95,Math.cos(b)*2.86,T)}
  box(1,2.1,.2,0x6a4a2a,0,1.7,2.62,T);
  for(let k=0;k<6;k++){const y=4.06+k*1.62;ring(2.02,1.62,k%2?0xece6d8:W,y+.81,k===2);ring(2.75,.16,S,y+1.56,true);ring(2.66,.06,W,y+.02);
    for(let i=0;i<12;i++){const a=i/12*6.283,b=a+.2618;itBogen(T,Math.sin(a)*2.5,y+.92,Math.cos(a)*2.5,1.32,.58,.16,1,.5,W,a);cyl(.08,1.1,W,Math.sin(b)*2.52,y+.5,Math.cos(b)*2.52,T);if(i%2===k%2)box(.4,.8,.06,D,Math.sin(b)*2.02,y+.55,Math.cos(b)*2.02,T).rotation.y=b}}
  {const y=13.8;ring(1.95,.2,S,y+.05);ring(.7,2,0xd8d0c0,y+1);for(let i=0;i<8;i++){const a=i/8*6.283+.39;itBogen(T,Math.sin(a)*1.72,y+.1,Math.cos(a)*1.72,1.4,2.2,.22,.9,1.75,W,a)}ring(1.95,.2,S,y+2.35,true);ring(1.5,.18,W,y+2.5);
    for(let i=0;i<4;i++){const a=i*1.57+.39,b=grp(Math.sin(a)*1.5,y+1.6,Math.cos(a)*1.5,T);cyl(.16,.3,0xc8963a,0,-.2,0,b);cone(.3,.5,0xc8963a,0,-.42,0,b);sph(.08,0x6a4a1a,0,-.7,0,b);if(i===0||i===3)bewegt(b,t=>{b.rotation.z=Math.sin(t*2.6+i*.8)*.4;b.rotation.x=Math.cos(t*2.6+i*.8)*.15})}
    const f=grp(0,y+2.6,0,T);cyl(.05,1.7,0xd8dce0,0,.85,0,f);const ft=grp(0,1.35,0,f);euTuch(ft,'it',1.3,.8);bewegt(ft,t=>{ft.rotation.y=Math.sin(t*1.9)*.35})}
  R.k(.6,-3.5,3.5);R.k(1.5,-3.5,3.2);
  /* Foto mit den stützenden Händen: zwei tun so, als hielten sie den Turm */
  const st=(x,z,rot,i,o)=>{const m=euR(R,x,z,rot,i,o);m.ar.rotation.x=-1.75;m.al.rotation.x=-1.75;m.ar.rotation.z=.12;m.al.rotation.z=-.12;m.bl.rotation.x=-.45;m.br.rotation.x=.35;return m};
  st(4.2,1.6,-Math.PI/2,2);const ph=euR(R,5.4,6.2,Math.PI+.2,7,{s:1.3});ph.ar.rotation.x=-1.5;ph.al.rotation.x=-1.5;box(.34,.5,.08,0x2a2a2e,-.42,-.95,.1,ph.ar);
  st(-3.6,2.4,Math.PI/2,1,{s:1});const p2=euR(R,-4.6,6.4,Math.PI-.15,3,{hut:'hut',hutf:0xe8d8a0});p2.ar.rotation.x=-1.5;p2.al.rotation.x=-1.5;box(.4,.3,.2,0x2a2a2e,-.42,-.95,.1,p2.ar);
  /* Andenkenstand mit kleinen Türmen, Bildern und Tüchern */
  {const B=grp(-7.2,0,-1.4,g);B.rotation.y=.95;box(3.2,1,1.2,0x9a6a3a,0,.5,0,B,true);box(3.4,.1,1.4,0xf2ece0,0,1.05,0,B);[[-1.6,-.6],[1.6,-.6],[-1.6,.6],[1.6,.6]].forEach(p=>cyl(.06,3.5,0x6a4220,p[0],1.75,p[1],B));for(let i=0;i<6;i++){const d=box(.6,.08,2.1,i%2?0xf6f2ea:0x2a8a6a,-1.5+i*.6,3.55,.1,B,true);d.rotation.x=.16;box(.6,.35,.05,i%2?0xf6f2ea:0x2a8a6a,-1.5+i*.6,3.2,1.14,B)}
    for(let i=0;i<5;i++){const t=grp(-1.3+i*.42,1.1,.25-(i%2)*.4,B);t.rotation.z=-.13;cyl(.12,.62,W,0,.31,0,t);for(let k=0;k<4;k++)cyl(.15,.03,S,0,.1+k*.16,0,t);cyl(.09,.14,W,0,.7,0,t)}
    for(let i=0;i<6;i++)box(.36,.26,.03,[0x5ab0d8,0xf2c230,0xd8302a,0x3a9a5a,0xf27aa0,0x8a4ab0][i],.9+(i%2)*.4-.1,1.35+Math.floor(i/2)*.32,-.2,B);box(1,1.1,.04,0x8a8a90,1,1.65,-.24,B);
    const tu=grp(-.6,2.9,-.6,B);for(let i=0;i<4;i++)box(.34,.9,.04,BLF[i],-.6+i*.42,-.45,0,tu);bewegt(tu,t=>{tu.rotation.x=Math.sin(t*1.7)*.16});R.kasten(-7.2,-1.4,3.3,1.5,.95)}
  const vk=euR(R,-8.5,-2.4,.95,10,{schuerze:1});armSchwung(vk,'ar',1.2,.3,2,0);const ku=euR(R,-5.2,.1,-2.2,4,{});ku.al.rotation.x=-1.1;
  /* zwei picknicken auf der Wiese, Hund, Ball */
  {const D2=grp(7,0,-.8,g);D2.rotation.y=.4;box(2.6,.04,2,0xf2c230,0,.08,0,D2);for(let i=0;i<4;i++)box(.2,.05,2,0xf6f2ea,-1+i*.66,.085,0,D2);korbS(D2,.8,.1,-.5,0xd8302a,.7);sph(.22,0x5a9a3a,-.2,.28,.3,D2,1.3,.9,.9);cyl(.22,.04,0xf2f2ee,.3,.13,.4,D2)}
  euR(R,6.2,-1.6,.6,5,{sitzt:1});const pk=euR(R,8,-.4,-1.4,13,{sitzt:1,s:1});armSchwung(pk,'ar',1.4,.35,2,1);
  /* Zypressen, Blumenbeete, Tauben */
  [[-4.6,-8.6,1.15],[-7.2,-6.4,1],[5.6,-8.2,1.1],[8,-5.6,1],[9.6,1.6,.8]].forEach(p=>zypresse(...R.P(p[0],p[1]),p[2]));
  [[-3.1,8.6],[3.2,8.8],[-7.6,3.4]].forEach((p,k)=>{for(let i=0;i<9;i++){const a=i*2.4,q=.25*Math.sqrt(i)*1.1;R.i('blm',p[0]+Math.cos(a)*q,.34,p[1]+Math.sin(a)*q,.16,.13,.16,[0xd8302a,0xf6f2ea,0xf2c230][(i+k)%3]);R.i('sph',p[0]+Math.cos(a)*q,.14,p[1]+Math.sin(a)*q,.2,.16,.2,0x3f8a3a)}});
  [[2.9,3.6],[3.3,4.4],[-2.8,4.6]].forEach((p,i)=>{const q=R.P(p[0],p[1]);sitz(q[0],.05,q[1],i*1.9,2,1.1)});{const q=R.P(.6,-3.5);flieger(q[0],q[1],5.5,12,1,.45,0xe8e6e0,0x9a9aa0)}
  deRand(R,44,8.8,10.6,(x,z)=>Math.hypot(x+7.2,z+1.4)<2.4||Math.hypot(x-7,z+.8)<1.8)}

/* ---------- Kolosseum: große ovale Ruine, eine Seite hoch, eine eingestürzt; Führung, Schulklasse, Ausgrabung, Katzen ---------- */
const IT_KOL=[0,1,1,1,1,-1,-1,-1,1,1,2,2,3,3,4,4,4,4,4,4,4,3,3,2,1,0];
function ortKolosseum(){const R=rahmen('Kolosseum'),g=R.g,A=0xdac8a4,B=0xc6b08a,Z=0xb07c56,N=26,E=(i,f)=>{const a=i/N*6.2832;return[Math.cos(a)*11.3*f,-3.2+Math.sin(a)*8.6*f]};
  R.sch(0,0,14,0xcfc09a,.05);{const m=mesh(gDisc,0xe2cf9c,0,.05,-3.2,8.4,.1,6.4,g);m.receiveShadow=true}
  itPlatten(R,110,13.4,0,0,0xbcae90,0xd8cba8,(x,z)=>(x/12.4)**2+((z+3.2)/9.6)**2<1||Math.abs(x)<2.4&&z>0);
  const Y=[0,4.05,7.85],H=[3.75,3.5,3.5];
  for(let i=0;i<N;i++){const n=IT_KOL[i];if(n<0)continue;const fo=1+(i%2)*.005,p=E(i,fo),q=E(i+1,fo),cx=(p[0]+q[0])/2,cz=(p[1]+q[1])/2,L=Math.hypot(q[0]-p[0],q[1]-p[1]),ro=Math.atan2(-(q[1]-p[1]),q[0]-p[0]);
    for(let k=0;k<Math.min(n,3);k++){const m=itBogen(g,cx,Y[k],cz,2.4,H[k],1,1.55,H[k]-.65,(i+k)%3?A:B,ro);m.scale.x=(L+.3)/2.4;const c=box(L+.3,.3,1.35,B,cx,Y[k]+H[k]+.15,cz,g,k===1);c.rotation.y=ro}
    if(n>3){const at=box(L+.1,2.1,.9,A,cx,12.7,cz,g,true);at.rotation.y=ro;const c=box(L+.3,.28,1.2,B,cx,13.85,cz,g);c.rotation.y=ro;const f=box(.5,.6,.96,0x5a4a3a,cx,12.8,cz,g);f.rotation.y=ro}
    /* Halbsäulen außen an den Pfeilern */
    const o=E(i,1.055),nv=Math.max(n,IT_KOL[(i+N-1)%N]);for(let k=0;k<Math.min(nv,3);k++){cyl(.2,H[k]-.1,0xe8dabc,o[0],Y[k]+H[k]/2,o[1],g);box(.5,.2,.5,B,o[0],Y[k]+H[k]-.1,o[1],g)}
    /* abgebrochene Kanten */
    const nx=IT_KOL[(i+1)%N];if(n>0&&nx<n&&nx>=0){const t=Math.min(n,3)-1;for(let u=0;u<3;u++)box(.75-u*.12,H[t]*(.8-u*.26),.85,u%2?B:A,q[0]+(q[0]-p[0])/L*(.2+u*.55),Y[t]+H[t]*(.4-u*.13),q[1]+(q[1]-p[1])/L*(.2+u*.55),g).rotation.y=ro}const vo=IT_KOL[(i+N-1)%N];if(n>0&&vo<n&&vo>=0){const t=Math.min(n,3)-1;for(let u=0;u<3;u++)box(.75-u*.12,H[t]*(.8-u*.26),.85,u%2?B:A,p[0]-(q[0]-p[0])/L*(.2+u*.55),Y[t]+H[t]*(.4-u*.13),p[1]-(q[1]-p[1])/L*(.2+u*.55),g).rotation.y=ro}
    if(n>0&&i<12||n===1){R.k(p[0],p[1],.42);R.k(q[0],q[1],.42)}else if(n>0)R.linie(p[0],p[1],q[0],q[1],.55)}
  /* Eingang vorn: zwei stehen gebliebene Pfeiler, der Bogen darüber fehlt (freier Blick in die Arena) */
  {const p=E(5,1),q=E(8,1),cz=(p[1]+q[1])/2+.55,L=Math.hypot(q[0]-p[0],q[1]-p[1]);[-1,1].forEach(q=>{const h=q<0?4.5:3.3,x=q*3.1;box(L/2-2,h,1.2,A,x,h/2,cz,g,true);box(L/2-1.7,.3,1.5,B,x,h+.15,cz,g);[-.62,.62].forEach(d=>{cyl(.24,h-.3,0xe8dabc,x+d,h/2,cz+.74,g);box(.6,.22,.5,B,x+d,h-.18,cz+.74,g)})});box(1.2,.7,1.1,A,-2.9,5.15,cz,g,true);box(1.1,.5,1,B,3.5,3.85,cz,g,true);
    R.linie(2.6,cz,p[0],cz,.5);R.linie(-2.6,cz,q[0],cz,.5)}
  /* Sitzstufen innen (hohe Hälfte) */
  for(let i=12;i<24;i++)[[.865,2.7],[.79,1.8],[.715,.9]].forEach((f,k)=>{if(k===0&&i%5===2)return;const p=E(i,f[0]),q=E(i+1,f[0]),b=box(Math.hypot(q[0]-p[0],q[1]-p[1])+.22,f[1],.95,[Z,0xc49a70,0xd2b48a][k],(p[0]+q[0])/2,f[1]/2,(p[1]+q[1])/2,g,k===0);b.rotation.y=Math.atan2(-(q[1]-p[1]),q[0]-p[0]);R.linie(p[0],p[1],q[0],q[1],.5)});
  /* unterirdische Gänge: niedrige Ziegelmauern */
  [[1.2,-6.3,5.6],[1.4,-5,6.4]].forEach((m,j)=>{for(let i=0;i<4;i++)box(m[2]/4-.14,.55+((i+j)%3)*.18,.4,Z,m[0]-m[2]/2+m[2]/4*(i+.5),.35,m[1],g,true);R.kasten(m[0],m[1],m[2],.4)});box(6.6,.04,1,0x8a6a48,1.3,.13,-5.65,g);
  /* eingestürzte Seite: Steinblöcke, Säulentrommeln */
  [[11,-2.6,1.5,1,1.2,.3],[9.8,-1.2,1.2,.8,1,.9],[11.6,-4.3,1.1,.9,1.3,.2],[10.4,-3.6,1.2,1.7,1,.5],[12.8,-1.4,1,.7,.8,1.2],[9.4,7,1.4,.9,1,.5],[10.8,5.9,1,1.4,1,.2],[-9.8,7.2,1.3,.9,1.1,.7],[6.9,9.6,1,.6,.8,.4],[12.9,2.4,1.1,.8,1,.8]].forEach((b,i)=>{const m=box(b[2],b[3],b[4],i%2?A:B,b[0],b[3]/2,b[1],g,true);m.rotation.y=b[5];R.k(b[0],b[1],Math.max(b[2],b[4])*.58)});
  [[8,8.4,.3],[-8.2,9.2,1.2],[12.2,4.4,.7]].forEach(p=>{const c=cyl(.5,1.3,0xe8dabc,p[0],.5,p[1],g,true);c.rotation.set(Math.PI/2,0,p[2]);R.k(p[0],p[1],.8)});[[-11.2,4.8,2.2],[-12.4,2.8,1.3]].forEach(p=>{box(1.1,.3,1.1,B,p[0],.15,p[1],g);cyl(.4,p[2],0xe8dabc,p[0],.3+p[2]/2,p[1],g,true);R.k(p[0],p[1],.65)});
  for(let i=0;i<26;i++){const a=i*2.4,q=.4+Math.sqrt(i)*.55;R.i('box',10.7+Math.cos(a)*q*.7,.16,-2.3+Math.sin(a)*q,.4+(i%3)*.15,.3,.35,i%2?A:B,i)}
  /* Stadtführerin mit Fähnchen und Schulklasse */
  const fu=euR(R,4.4,-2.2,-1.3,1,{j:0x2a68b8});{const s=grp(0,-.8,.1,fu.ar);cyl(.03,1.5,0xd8dce0,0,-.6,0,s);const t=grp(0,-1.15,0,s);t.rotation.z=Math.PI;box(.6,.4,.04,0xf2c230,.3,0,0,t);armSchwung(fu,'ar',2.7,.18,1.6,0)}fu.al.rotation.x=-1;
  [[2.2,-3.4,1.1,4],[1.5,-2.1,1.5,9],[2.2,-.8,2,13],[3.6,0,2.7,17]].forEach((p,i)=>{const k=euR(R,p[0],p[1],p[2],p[3],{s:1,ruck:EU_KOFFER[i]});if(i===1)armSchwung(k,'ar',2.8,.25,3.4,0)});
  /* Ausgrabung: abgestecktes Feld, Archäologin mit Pinsel, Fundtisch */
  {const D=grp(-4.2,0,-3.6,g);box(3,.05,2.2,0x9a7048,0,.12,0,D);[[-1.5,-1.1],[1.5,-1.1],[-1.5,1.1],[1.5,1.1]].forEach(p=>cyl(.05,.6,0xe8e0cc,p[0],.3,p[1],D));[-1.1,1.1].forEach(z=>box(3,.03,.03,0xf6f2ea,0,.5,z,D));[-1.5,0,1.5].forEach(x=>box(.03,.03,2.2,0xf6f2ea,x,.5,0,D));
    for(let i=0;i<20;i++)R.i('box',-4.9+(i%5)*.24,.17,-4.3+Math.floor(i/5)*.24,.2,.05,.2,[0xd8302a,0xf2ead2,0x2a68b8,0xe8b050][(i*3+Math.floor(i/5))%4]);gefaess(D,.8,.12,-.4,.8,0xb8623a);R.kasten(-4.6,-3.9,1.8,1.5)}
  const ar=euR(R,-3.1,-2.2,-2.4,3,{sitzt:1,hut:'hut',hutf:0xd8c890});{const h=inHand(ar,0x9a6a3a,.35,.06);box(.16,.16,.1,0xf2e8cc,0,-.42,.05,h);armSchwung(ar,'ar',.9,.22,5,0)}
  {const t=tischL(g,-6,-.9,1.9,.9,0x9a6a3a,.4);gefaess(t,-.6,1.02,0,.55,0xc8743a);gefaess(t,-.05,1.02,.1,.4,0xa8562a);cyl(.16,.05,0xd8b040,.45,1.04,-.1,t);box(.4,.05,.3,0xf2ead2,.65,1.04,.2,t);R.kasten(-6,-.9,2,1,.4)}const as=euR(R,-5.4,.5,Math.PI+.4,6,{});as.al.rotation.x=-1;as.ar.rotation.x=-.9;box(.4,.05,.5,0xf2ead2,0,-.85,.1,as.al);
  /* Gäste sitzen auf den Stufen, einer fotografiert */
  {const e=E(17.5,.715);euR(R,e[0],e[1]+.15,.5,8,{sitzt:1,y:.9});}
  const fo=euR(R,-5.4,9.6,Math.PI-.3,5,{});fo.ar.rotation.x=-1.6;fo.al.rotation.x=-1.6;box(.4,.3,.2,0x2a2a2e,-.42,-.95,.1,fo.ar);
  euLaeufer(R,[[4.4,8.4],[4.6,11.2],[8,11.5],[11.4,9.6],[12,10.4],[8,12.6],[3.6,12.2],[3.2,9]],1.1,0,heuteO(7,{karte:1}));
  /* Katzen auf den Steinen */
  [[10.4,1.7,-3.6,2.4,0xe0a050],[9.4,.9,7,1.2,0x5a5a60]].forEach((p,i)=>{const k=katzeM(g,p[4]);k.position.set(p[0],p[1],p[2]);k.rotation.y=p[3];k.scale.setScalar(1.25);if(i===1)leben(k);else itStill(k)});
  [[-12.6,-8.2,.95],[12,-9.4,1.05],[-12.2,7.6,.7]].forEach(p=>pinie(...R.P(p[0],p[1]),p[2]));euFahne(...R.P(-6.6,8.6),'it',5);
  {const q=R.P(0,-3);flieger(q[0],q[1],8,15.5,2,.35,0x8a8a90,0x6a6a70)}
  deRand(R,40,13.2,14.6)}

/* ---------- Kanal mit Gondeln: bunte Häuser mit Spitzbögen am Wasser, zwei Gondeln, gestreifte Pfähle, Anleger, Maskenwerkstatt ---------- */
/* Gondelrumpf: schmal, schwarz, vorn und hinten hochgezogen (Bug bei +x) */
function itRumpf(){if(IT_GEO.gondel)return IT_GEO.gondel;const n=18,L=3.6,Q=[],pr=u=>{const a=Math.abs(u),b=.64*(1-Math.pow(a,2.6))+.03,o=.62+Math.pow(a,5)*(u>0?1.5:1.1),k=.02+Math.pow(a,4)*(u>0?1.35:1),x=u*L;return{o:[x,o,b],k:[x,k,b*.55],i:[x,o-.02,b*.86],f:[x,Math.max(k+.14,.24),b*.5]}},M=p=>[p[0],p[1],-p[2]];
  const V=(a,b,c,d)=>{[a,b,c,a,c,d].forEach(p=>Q.push(...p));[a,c,b,a,d,c].forEach(p=>Q.push(...p))};
  for(let j=0;j<n;j++){const p=pr(-1+2*j/n),q=pr(-1+2*(j+1)/n);V(p.k,q.k,q.o,p.o);V(M(p.k),M(q.k),M(q.o),M(p.o));V(p.o,q.o,q.i,p.i);V(M(p.o),M(q.o),M(q.i),M(p.i));V(p.i,q.i,q.f,p.f);V(M(p.i),M(q.i),M(q.f),M(p.f));V(p.f,q.f,M(q.f),M(p.f));V(p.k,q.k,M(q.k),M(p.k))}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(Q),3));g.computeVertexNormals();return IT_GEO.gondel=g}
function itGondel(par,i,c,fs){fs=fs||1.1;const g=grp(0,.06,0,par);mesh(itRumpf(),0x1c1c22,0,0,0,1,1,1,g,true);
  /* Bugeisen mit Zacken, Zierleisten, Sitz mit Polster */
  const b=grp(3.5,1.7,0,g);box(.1,1,.08,0xd8dce4,.12,.1,0,b);box(.42,.12,.08,0xd8dce4,.25,.62,0,b);for(let k=0;k<5;k++)box(.26,.07,.07,0xd8dce4,.28,-.28+k*.16,0,b);sph(.1,0xd8b040,-3.5-3.5,.1,0,b);
  [-1,1].forEach(s=>{box(2.6,.05,.05,0xd8b040,0,.66,s*.6,g);sph(.09,0xd8b040,.9,.78,s*.56,g)});box(.75,.16,.8,c,-.5,.5,0,g);box(.14,.75,.9,c,-.92,.85,0,g);box(.5,.14,.7,c,.95,.46,0,g);box(1.1,.1,.62,0x5a3a22,-2.2,.62,0,g);
  mfig(-.45,-.24,Math.PI/2,heuteO(i,{sitzt:1,y:.62,s:fs}),g);mfig(-.45,.28,Math.PI/2,heuteO(i+3,{sitzt:1,y:.62,s:fs}),g);
  const m=mfig(-2.2,.05,Math.PI/2,heuteO(i+1,{j:0xf6f6f2,h:0x2a2a3a,hut:'hut',hutf:0xe8d090,y:.7,s:fs+.05}),g);m.al.rotation.x=-1.1;const ru=grp(-1.7,2,.5,g);const st=cyl(.04,4,0x8a5a32,.1,-.5,.35,ru);st.rotation.x=-.55;box(.06,.9,.2,0x8a5a32,.1,-2.1,1.35,ru).rotation.x=-.55;bewegt(ru,t=>{ru.rotation.z=Math.sin(t*1.8+i)*.28});bewegt(m.ar,t=>{m.ar.rotation.x=-1.2-Math.sin(t*1.8+i)*.3});return g}
/* schmales Stadthaus mit Spitzbogenfenstern, Vorderseite +z */
function itPalazzo(R,x,z,w,d,h,rot,col,o){o=o||{};const par=R.g,p0=[x,z];const g=grp(x,0,z,par),W=0xf6f2e8;g.rotation.y=rot;box(w,h,d,col,0,h/2,0,g,true);box(w+.14,.5,d+.14,0xd8d0c0,0,.25,0,g);[3.15,h-.1].forEach(y=>box(w+.2,.18,d+.2,W,0,y,0,g));giebel(g,w,d,h,0xc0583a,col,.4);
  const n=Math.floor(w/1.45),s=w/n,zz=d/2+.06,fe=(fx,y,fh)=>{box(.74,fh-.25,.08,0x3a5a6a,fx,y+fh/2-.1,zz-.02,g);itBogen(g,fx,y,zz+.04,1.06,fh+.16,.14,.72,fh,W,0,true)};
  for(let i=0;i<n;i++){const fx=-w/2+s*(i+.5);if(i===(o.tuer==null?1:o.tuer)){box(1.2,2.7,.08,0x2a5a4a,fx,1.4,zz,g);itBogen(g,fx,.05,zz+.05,1.6,3,.16,1.15,2.75,W,0,true)}else if(!o.laden)fe(fx,1,1.6);for(let y=3.7;y+2<h;y+=2.5)fe(fx,y,1.8)}
  for(let i=0;i<n;i++)for(let y=1;y+2<h;y+=2.6){const fx=-w/2+s*(i+.5);if(y===1&&i===1){box(1.15,2.5,.08,0x6a4a3a,fx,1.35,-zz,g);box(1.45,.18,.14,W,fx,2.68,-zz,g);continue}box(.98,1.75,.08,W,fx,y+.8,-zz+.01,g);box(.72,1.5,.1,0x3a5a6a,fx,y+.8,-zz,g);[-1,1].forEach(q=>box(.3,1.6,.07,o.laeden||0x2a6a5a,fx+q*.62,y+.8,-zz,g))}
  [-1,1].forEach(q=>{for(let y=3.7;y+2<h;y+=2.5){box(.08,1.7,.95,W,q*(w/2+.02),y+.8,0,g);box(.1,1.45,.7,0x3a5a6a,q*(w/2+.03),y+.8,0,g)}});
  box(w*.62,.14,.8,W,0,3.55,d/2+.4,g);for(let i=0;i<6;i++)cyl(.05,.6,W,-w*.29+i*w*.58/5,3.9,d/2+.72,g);box(w*.62,.1,.14,W,0,4.2,d/2+.74,g);for(let i=0;i<5;i++)R.i('blm',p0[0]+Math.cos(rot)*(-w*.25+i*w*.125)+Math.sin(rot)*(d/2+.74),4.35,p0[1]-Math.sin(rot)*(-w*.25+i*w*.125)+Math.cos(rot)*(d/2+.74),.2,.17,.17,[0xd8302a,0xf27aa0,0xf6f2ea][i%3]);
  cyl(.2,1.4,col,w*.3,h+1.1,-d*.1,g);cone(.45,.7,0xc0583a,w*.3,h+1.75,-d*.1,g).rotation.x=Math.PI;return g}
function itMaske(par,x,y,z,s,c,k,ry){const g=grp(x,y,z,par);g.scale.setScalar(s);g.rotation.y=ry||0;sph(.34,c,0,0,0,g,1,1.25,.4);[-1,1].forEach(q=>{sph(.1,0x1a1a22,q*.13,.08,.1,g,1.2,.75,.5);sph(.13,0xe8c050,q*.15,.17,.07,g,1.3,.4,.5)});sph(.06,c,0,-.05,.16,g,.8,1.4,1);box(.16,.05,.04,0xd83a4a,0,-.2,.13,g);
  if(k%3===0)for(let i=0;i<5;i++){const f=cone(.08,.5,BLF[(i+k)%6],(i-2)*.14,.6-Math.abs(i-2)*.08,0,g);f.rotation.z=-(i-2)*.3}else if(k%3===1)[-1,0,1].forEach(q=>{const f=cone(.12,.5,q?0xd8302a:0x2a68b8,q*.24,.52,0,g);f.rotation.z=-q*.7;sph(.06,0xe8c050,q*.42,q?.7:.8,0,g)});else for(let i=0;i<7;i++){const a=i/6*Math.PI;sph(.07,0xe8c050,Math.cos(a)*.38,.1+Math.sin(a)*.38,0,g)}return g}
function ortKanal(){const R=rahmen('Kanal mit Gondeln'),g=R.g,S=WL[5].s;
  /* Stelle am Kanal: Punkt nahe (wx,wz), Seite q (1 = jenseits), Abstand von der Mitte; liefert lokal [x,z,Drehung zum Wasser] */
  const U=(wx,wz,q,ab)=>{let b=1e9,j=1;S.forEach((p,i)=>{const d=Math.hypot(p[0]-wx,p[1]-wz);if(d<b&&i>0&&i<S.length-1){b=d;j=i}});const tx=S[j+1][0]-S[j-1][0],tz=S[j+1][1]-S[j-1][1],l=Math.hypot(tx,tz),nx=tz/l*q,nz=-tx/l*q;return[S[j][0]+nx*ab-R.x,S[j][1]+nz*ab-R.z,Math.atan2(-nx,-nz)]};
  R.sch(-2.6,3.4,8.4,0xd2c8b4,.06);itPlatten(R,64,8,-2.6,3.4,0xc0b49c,0xe2dac8);
  /* Häuser jenseits des Kanals, Wäsche an der Leine */
  [[74.6,151.8,5.6,3.4,7.9,0xe8846a],[80.4,156.2,5.2,3.6,9.6,0xf2c86a],[85.6,160.8,5.4,3.4,7.6,0x7ab8a8],[89.6,166.4,5,3.2,8.8,0xe8a0a8]].forEach((h,i)=>{const p=U(h[0],h[1],1,3.55+h[3]/2);itPalazzo(R,p[0],p[1],h[2],h[3],h[4],p[2],h[5],{tuer:i%3});R.kasten(p[0],p[1],h[2]+.1,h[3]+.1,p[2])});
  /* Kaimauer aus hellem Stein */
  for(let i=1;i<S.length-1;i++){const wx=S[i][0],wz=S[i][1];if(Math.hypot(wx-R.x,wz-R.z)>13.5)continue;[-1,1].forEach(q=>{const p=U(wx,wz,q,3.35);R.i('box',p[0],.14,p[1],2.1,.28,.55,i%2?0xe6dfd0:0xd6cebc,p[2])})}
  /* gestreifte Pfähle */
  [[76.5,154,1],[84.6,159.6,1],[88.6,165,1],[90.6,169,1],[82.1,160.7,-1],[86.2,164.6,-1],[88,168.6,-1]].forEach((w,k)=>{const p=U(w[0],w[1],w[2],2.75),c=k%2?0xd8302a:0x2a5ab8;for(let i=0;i<6;i++)cyl(.14,.45,i%2?0xf6f2ea:c,p[0],.2+i*.45,p[1],g);sph(.2,0xe8c050,p[0],2.85,p[1],g)});
  /* Anleger mit wartender Gondel */
  {const a=U(84.2,162.6,-1,3.1);const A=grp(a[0],0,a[1],g);A.rotation.y=a[2];box(3.6,.18,2,0x9a6a3a,0,.3,-.3,A,true);for(let i=0;i<6;i++)box(.06,.03,2,0x6a4220,-1.5+i*.6,.41,-.3,A);[[-1.7,.6],[1.7,.6]].forEach(p=>cyl(.12,1.5,0x6a4220,p[0],.75,p[1],A));
    const b=U(83.8,162.4,-1,1.95),G=grp(b[0],0,b[1],g);G.rotation.y=b[2]+Math.PI;const w=grp(0,0,0,G);itGondel(w,4,0x2a5ab8);bewegt(w,t=>{w.position.y=Math.sin(t*1.1)*.04;w.rotation.x=Math.sin(t*.9)*.025})}
  /* fahrende Gondel auf dem freien Stück des Kanals, jenseits der Mitte */
  /* (etwas kleiner, damit sie an den Enden in der Kanalmitte langsam wenden kann, ohne die Ufer zu berühren) */
  {const P=S.filter(p=>p[1]>153.2&&p[1]<173.2),C=[0];for(let i=1;i<P.length;i++)C.push(C[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));const L=C[C.length-1],V=1,W=6,G=grp(0,0,0);itGondel(G,11,0xc8302a,1.4);G.scale.setScalar(.76);
    const ort=u=>{u=Math.max(0,Math.min(L,u));let i=1;while(i<P.length-1&&C[i]<u)i++;const f=(u-C[i-1])/(C[i]-C[i-1]),tx=P[i][0]-P[i-1][0],tz=P[i][1]-P[i-1][1],l=Math.hypot(tx,tz),e=Math.min(1,Math.min(u,L-u)/5),o=1*e*e*(3-2*e);return[P[i-1][0]+tx*f+tz/l*o,P[i-1][1]+tz*f-tx/l*o]},
    blick=(u,s)=>{const a=ort(Math.max(0,u-.8)),b=ort(Math.min(L,u+.8));return Math.atan2(-(b[1]-a[1])*s,(b[0]-a[0])*s)},weich=f=>f*f*(3-2*f);
    bewegt(G,t=>{const T=L/V;let z=(t+9)%(2*T+2*W),u,r;if(z<T){u=z*V;r=blick(u,1)}else if(z<T+W){u=L;r=blick(L,1)+Math.PI*weich((z-T)/W)}else if(z<2*T+W){u=L-(z-T-W)*V;r=blick(u,-1)}else{u=0;r=blick(0,-1)+Math.PI*weich((z-2*T-W)/W)}const p=ort(u);G.position.set(p[0],Math.sin(t*1.2)*.03,p[1]);G.rotation.y=r})}
  /* Maskenwerkstatt: offene Vorderseite zum Platz */
  {const H=grp(-8,0,-3.2,g);H.rotation.y=Math.PI/2;const C=0xd87a5a;box(5.4,.1,4,0xb88a5a,0,.05,0,H);box(5.4,3.9,.25,C,0,1.95,-1.9,H,true);[-1,1].forEach(s=>{box(.25,3.9,4,C,s*2.6,1.95,0,H,true);itBogen(H,s*2.22,0,1.95,.95,3.9,.25,.5,2.6,0xf6f2e8,0,true)});box(5.5,.5,.3,0xf6f2e8,0,4,1.95,H);giebel(H,5.4,4,4.2,0xc0583a,C,.42);
    box(4.8,2.5,.08,0x5a3a52,0,2.25,-1.72,H);for(let i=0;i<10;i++)itMaske(H,-1.9+(i%5)*.95,1.75+Math.floor(i/5)*1.15,-1.55,.95,[0xf6f2ea,0xf2c86a,0x7ab8d8,0xe88aa8,0x9ad0a0][(i*2+Math.floor(i/5))%5],i);
    tischL(H,-.5,.5,2.4,1,0x9a6a3a);itMaske(H,-1.2,1.15,.5,.8,0xf6f2ea,2).rotation.x=-1.4;itMaske(H,-.5,1.15,.6,.8,0xf2c86a,1).rotation.x=-1.4;[0xd8302a,0x2a68b8,0xf2c230].forEach((c,i)=>{cyl(.1,.2,0xf2f2ee,.15+i*.24,1.11,.35,H);cyl(.085,.04,c,.15+i*.24,1.22,.35,H)});
    R.kasten(-9.9,-3.2,.4,5.4);R.kasten(-8,-5.8,4,.4);R.kasten(-8,-.6,4,.4);R.kasten(-7.5,-2.7,1.1,2.5)}
  const ma=euR(R,-8.75,-2.7,Math.PI/2,1,{schuerze:1});{const h=inHand(ma,0x8a5a32,.4,.05);box(.07,.12,.07,0xd8302a,0,-.45,.05,h);armSchwung(ma,'ar',1.35,.18,4,0)}
  const kk=euR(R,-5.2,-1.3,-.9,9,{s:1});{const h=grp(0,2.05,.56,kk.g);itMaske(h,0,0,0,1.25,0x7ab8d8,0)}kk.ar.rotation.x=-2.2;const mu=euR(R,-4.4,-.1,-2.3,6,{});armSchwung(mu,'al',1.5,.3,2,0);
  /* zweites Haus am Platz */
  {itPalazzo(R,-8.3,3.6,4.6,3.6,7,Math.PI/2,0xb8c86a,{tuer:1});R.kasten(-8.3,3.6,3.7,4.7)}
  /* Wäscheleine zwischen den Häusern am Platz */
  {const l=grp(-6.2,3.15,.55,g);box(.03,.03,2.2,0xf2f2ee,0,.05,0,l);[0xf6f2ea,0xd8302a,0x5ab0d8].forEach((c,i)=>box(.05,.8-i*.12,.5,c,0,-.36,-.68+i*.66,l));bewegt(l,t=>{l.rotation.z=Math.sin(t*1.8)*.22})}
  /* Platz: Brunnen ohne Dach, Bank mit Paar am Wasser, Laternen, Fotografin, Spaziergänger */
  brunnenM(g,-3.4,-5,.75,false);R.k(-3.4,-5,1.15);
  {const p=R.P(4.2,2),rot=2.35;mbank(p[0],p[1],rot);euFig(4.2-.4,2-.42,rot,heuteO(8,{sitzt:1,y:.6}),g);euFig(4.2+.42,2+.4,rot,heuteO(3,{sitzt:1,y:.6}),g)}
  [[1.4,-3.6],[6.6,5.6],[-4.6,8.6]].forEach(p=>mlaterne(...R.P(p[0],p[1])));
  const fo=euR(R,-1,-4.4,2.5,12,{});fo.ar.rotation.x=-1.5;fo.al.rotation.x=-1.5;box(.4,.3,.2,0x2a2a2e,-.42,-.95,.1,fo.ar);
  euLaeufer(R,[[-4.6,6],[-1,7.4],[2.8,6.2],[2.2,-.6],[-.6,-2.2],[-3,0]],1.1,0,heuteO(14,{korb:1}));
  [[-5.6,6.8],[5,8],[-5.6,-5.6+.4]].forEach(p=>{cyl(.45,.6,0xb8623a,p[0],.3,p[1],g,true);for(let i=0;i<5;i++)R.i('sph',p[0]+Math.cos(i*1.3)*.25,.75,p[1]+Math.sin(i*1.3)*.25,.2,.18,.2,BLF[i]);R.k(p[0],p[1],.55)});
  [[-1.6,1.8],[-2.2,2.5],[.8,2.2]].forEach((p,i)=>{const q=R.P(p[0],p[1]);sitz(q[0],.06,q[1],i*2,2,1.1)});
  {const q=R.P(3,-3);flieger(q[0],q[1],7,11,1,.4,0xf4f4f4,0x9aa0a6)}}

/* ---------- Pizzeria: offenes Haus mit Steinofen, Pizza in Schritten, Teig fliegt, Tische mit Karodecken ---------- */
function ortPizzeria(){const R=rahmen('Pizzeria'),g=R.g,W=0xf2dcb0,ZI=0xb8623a;
  R.sch(0,0,9.8,0xd8c49a,.05);itPlatten(R,70,9.2,0,0,0xc8a878,0xe2d2ac,(x,z)=>z<-1.7&&Math.abs(x)<5.8);
  /* Haus: hinten und seitlich Wände, vorn offen */
  {const H=grp(0,0,-4.6,g);box(11,.12,5.4,0xc87a52,0,.06,0,H);for(let i=0;i<6;i++)for(let j=0;j<3;j++)if((i+j)%2)R.i('box',-4.6+i*1.84,.13,-6.4+j*1.8,1.8,.03,1.76,0xe0a078);
    box(11,4,.3,W,0,2,-2.55,H,true);[-1,1].forEach(s=>{box(.3,4,5.4,W,s*5.35,2,0,H,true);box(.7,4.02,.7,ZI,s*5.24,2.01,2.42,H,true)});box(11,.5,.4,0x7a4a2a,0,4,2.5,H,true);giebel(H,11,5.4,4.2,0xc0583a,W,.5);
    for(let i=0;i<10;i++){const c=[0x2a8a4a,0xf6f2ea,0xd8302a,0xf6f2ea][i%4],m=box(1.06,.08,1.15,c,-4.77+i*1.06,3.62,3.15,H);m.rotation.x=.35;box(1.06,.28,.05,c,-4.77+i*1.06,3.32,3.68,H)}
    [-3.4,0,3.4].forEach((x,i)=>{box(1.5,1.4,.08,0xf6f2ea,x,2.1,-2.73,H);box(1.2,1.1,.1,0x8ab8d0,x,2.1,-2.75,H);[-1,1].forEach(q=>box(.5,1.4,.08,0x2a7a4a,x+q*1,2.1,-2.76,H));box(1.5,.3,.4,ZI,x,1.25,-2.9,H);for(let k=0;k<5;k++)R.i('sph',x-.55+k*.27,1.5,-7.5,.2,.2,.18,k%2?0x4aaa40:BLF[(k+i)%6])});box(11.1,.7,.12,0xb8805a,0,.35,-2.72,H);
    /* Steinofen mit Glut */
    const O=grp(3.5,0,-1.1,H);box(2.9,1.1,2.4,0x9a8a7a,0,.55,0,O,true);for(let i=0;i<5;i++)box(.5,.3,.05,i%2?0xa89888:0x8a7a6a,-1.1+i*.55,.3+(i%2)*.4,1.22,O);sph(1.35,ZI,0,1.1,0,O,1,1,.88).castShadow=true;const bo=itBogen(O,0,1.1,1.1,1.9,1.35,.35,1.15,1,0xa04a2a,0);bo.castShadow=false;box(1.15,.8,.06,0x3a1a12,0,1.5,1.06,O);
    const fl=grp(0,1.12,1.13,O);[[-.3,.34,0xff8a1a],[0,.5,0xffb030],[.28,.3,0xff6a1a]].forEach(f=>itGlut(gCone,f[2],f[0],f[1]/2,0,.14,f[1],.05,fl));itGlut(gBox,0xff5a1a,0,.04,.02,.95,.07,.06,fl);bewegt(fl,t=>{fl.scale.y=1+Math.sin(t*8)*.16+Math.sin(t*13)*.08});
    box(.75,4.6,.75,ZI,0,4.2,-.5,O,true);box(.95,.2,.95,0x8a4a2a,0,6.55,-.5,O);itRauch(O,0,6.7,-.5,.85,3,0xe8e4e0);
    for(let i=0;i<6;i++){const c=cyl(.13,.9,0x8a5a32,-.75+(i%3)*.28,.2+Math.floor(i/3)*.26,1.5,O);c.rotation.x=Math.PI/2}
    /* langer Arbeitstisch: Teig, flach, Soße, Belag */
    const T=grp(-2,0,.7,H);box(5,.14,1.1,0xe8dcc8,0,1.02,0,T,true);[[-2.3,-.4],[2.3,-.4],[-2.3,.4],[2.3,.4]].forEach(p=>box(.14,1,.14,0x7a4a2a,p[0],.5,p[1],T));box(4.8,.08,.9,0x9a6a3a,0,.4,0,T);[0,1,2,3].forEach((k,i)=>itPizza(T,-1.95+i*1.3,1.1,.05,1.05,k));[.5,-1].forEach((x,i)=>{cyl(.2,.2,0xf2f2ee,-.65+i*1.95,1.19,-.35,T);cyl(.17,.04,i?0xfaf6ea:0xd03a22,-.65+i*1.95,1.3,-.35,T)});
    /* Regal mit Gläsern, Mehlsäcke, Knoblauch- und Tomatenzöpfe */
    [2,2.8].forEach(y=>{box(4.6,.1,.5,0x7a4a2a,-2.3,y,-2.2,H);for(let i=0;i<8;i++)cyl(.15,.4,[0xd03a22,0x5a9a3a,0xf2c230,0x8a5a32][(i+(y>2.5?1:0))%4],-4.3+i*.57,y+.25,-2.2,H)});[[-4.7,-1.7],[-4,-1.9]].forEach(p=>wkSack(H,p[0],p[1],0xf2ead8,1,0));for(let i=0;i<2;i++)for(let k=0;k<5;k++)sph(.12,i?0xf6f2e6:0xd8302a,1.2+i*.5,3.4-k*.2,-2.3,H);
    R.kasten(0,-7.15,11,.4);R.kasten(-5.35,-4.6,.5,5.4);R.kasten(5.35,-4.6,.5,5.4);R.kasten(3.5,-5.7,2.9,2.6);R.kasten(-2,-3.9,5,1.1)}
  /* Köchin belegt, Bäcker mit Schieber am Ofen */
  const be=euR(R,-1,-5.1,0,5,{schuerze:1,hut:'muetze',j:0xf6f2ea});armSchwung(be,'ar',1.2,.25,2.4,0);armSchwung(be,'al',1.2,.2,2.4,2);
  const of=euR(R,1.9,-2.9,2.45,12,{schuerze:1,j:0x2a8a4a,s:1.3});{const h=grp(.1,-.75,.1,of.ar);const s=grp(0,0,0,h);s.rotation.x=1.25;box(.07,.07,2,0x9a6a3a,0,0,.4,s);box(.9,.05,.8,0xc89a5a,0,0,1.6,s);itPizza(s,0,.03,1.6,.75,4);armSchwung(of,'ar',1.1,.1,1.2,0)}of.al.rotation.x=-1;
  /* Pizzabäckerin wirft Teig in die Luft (vor dem Haus) */
  const pz=euR(R,-3.9,.4,.15,1,{schuerze:1,hut:'muetze',j:0xf6f2ea,s:1.3});armSchwung(pz,'ar',2.5,.4,3,0);armSchwung(pz,'al',2.5,.4,3,0);
  {const d=grp(-3.8,4,.75,g);cyl(.72,.06,0xf6e6c2,0,0,0,d);sph(.3,0xf2deb4,0,.02,0,d,1,.22,1);box(.4,.08,.2,0xeed8a8,.4,.01,.2,d);bewegt(d,t=>{const u=Math.abs(Math.sin(t*1.5));d.position.y=3.75+u*1.7;d.rotation.y=t*7;d.rotation.x=Math.sin(t*3)*.14})}
  {const t=tischL(g,-3.9,1.9,2.2,.9,0xe8dcc8);[0,0,0].forEach((k,i)=>itPizza(t,-.75+i*.55,1,0,.8,0));cyl(.07,.8,0xc89a5a,.7,1.08,.1,t).rotation.z=Math.PI/2;R.kasten(-3.9,1.9,2.3,1)}
  /* Tische draußen */
  const ti=(x,z,i,k2)=>{const t=itKaroTisch(R,x,z,1.8,1.3);itPizza(t,-.4,1.05,0,.8,4);itPizza(t,.45,1.05,.1,.8,4);cyl(.09,.5,0x5a8a4a,0,1.28,-.35,t);cyl(.08,.22,0xf2c230,.2,1.15,.45,t);const a=itSitz(R,x-1.5,z,Math.PI/2,i),b=itSitz(R,x+1.5,z,-Math.PI/2,i+3,k2?{s:1}:{});armSchwung(a,'ar',1.5,.35,2,i);return b};
  ti(-5.4,4.8,4,1);armSchwung(ti(5.5,1.2,9,0),'al',1.5,.3,1.8,1);ti(5,5.6,13,1);itSchirm(R,-5.4,3.75,0xd8302a,0xf6f2ea,4.1);itSchirm(R,5.5,2.25,0x2a8a4a,0xf6f2ea,4.1);
  /* Kellner bringt Pizza */
  {const k=euLaeufer(R,[[.2,-1.7],[1.4,0],[2.6,3.4],[0,4.4],[-2,3.6],[-.6,0]],1.2,0,heuteO(15,{schuerze:1,j:0x2a2a3a,s:1.3}));k.ar.rotation.x=-1.6;const h=grp(0,-.8,.1,k.ar);h.rotation.x=1.6;itPizza(h,0,.1,.2,.8,4)}
  /* Basilikum und Tomaten im Garten */
  for(let i=0;i<5;i++){const x=-8+i*.2,z=-4.6+i*1.25;R.i('cyl',x,1,z,.04,2,.04,0x9a6a3a);R.i('sph',x,.8,z,.42,.6,.42,0x3f8a3a);R.i('sph',x,1.5,z,.32,.45,.32,0x4a9a40);for(let k=0;k<6;k++)R.i('sph',x+Math.cos(k*1.2)*.4,.6+k*.2,z+Math.sin(k*1.2)*.4,.12,.12,.12,k%4?0xd8302a:0x8ac030)}box(1.4,.2,6.4,0x6a4a2a,-7.6,.1,-2.1,g);R.linie(-8,-4.8,-7.2,.6,.5);
  [[6.7,-2.6],[7.6,-1.5],[7.9,-.1],[2.9,7.2],[-2.9,7.4]].forEach(p=>{cyl(.38,.6,ZI,p[0],.3,p[1],g,true);R.i('sph',p[0],.85,p[1],.46,.4,.46,0x4aaa40);R.i('sph',p[0]+.15,1.1,p[1],.26,.22,.26,0x6ac050);R.k(p[0],p[1],.5)});
  itRoller(7.2,-4.6,-1.9,0xd8302a,g);R.kasten(7.2,-4.6,2.2,.9,-1.9);box(.7,.6,.7,0xf6f2ea,6.95,1.75,-5.4,g);
  euFahne(...R.P(-7,6.2),'it',4.6);zypresse(...R.P(-7.6,-6),.95);zypresse(...R.P(6.9,-7),1);
  {const q=R.P(-7.4,-1);falter(q[0],q[1],1.6,2.4,1,0xffffff)}
  deRand(R,38,8.6,9.8,(x,z)=>z<-5&&Math.abs(x)<6.2||x<-6.6&&z<1.4)}

/* ---------- Eisdiele: Theke mit vielen Sorten, Riesenwaffel auf dem Dach, Eismaschine, Kinder mit Eis, Roller ---------- */
const IT_EIS=[0xf6a8c0,0xfaf2d8,0x6a3e26,0x9ad08a,0xf2d040,0xd8405a,0x8ac8e8,0xf2a050,0xc8a0e0,0xe8d0a8];
function ortEisdiele(){const R=rahmen('Eisdiele'),g=R.g,M=0x9adcc8,RO=0xf6b0c0,W=0xfbf8f0;
  R.sch(0,0,7.8,0xf0e2d0,.05);itPlatten(R,44,6.7,0,.4,0xf6c8cc,0xfaf4e8,(x,z)=>z<-1.2&&Math.abs(x)<3.6);
  {const H=grp(0,0,-3.4,g);box(7,.12,3.4,0xd8c8b0,0,.06,0,H);box(7,3.8,.25,M,0,1.9,-1.6,H,true);[-1,1].forEach(s=>{box(.25,3.8,2.1,M,s*3.4,1.9,-.6,H,true);cyl(.1,3.8,W,s*3.35,1.9,1.5,H)});
    box(7.6,.35,4.2,W,0,3.95,.1,H,true);for(let i=0;i<10;i++){box(.76,.45,.08,i%2?RO:W,-3.42+i*.76,3.85,2.25,H);const a=box(.76,.07,1.1,i%2?RO:W,-3.42+i*.76,3.55,2.65,H);a.rotation.x=.3}
    for(let i=0;i<9;i++)box(.78,1,.06,i%2?RO:W,-3.1+i*.775,.5,-1.75,H);[-2,2].forEach(x=>{box(1.6,1.3,.06,W,x,2.3,-1.74,H);box(1.35,1.05,.08,0x8ac8e0,x,2.3,-1.75,H)});itWaffel(H,0,1.25,-1.82,2.5,[IT_EIS[0],IT_EIS[1],IT_EIS[2]]).scale.z=.35;for(let i=0;i<10;i++)box(.76,.45,.08,i%2?RO:W,-3.42+i*.76,3.85,-2.02,H);
    /* Theke mit Glasscheibe und zehn Sorten */
    box(6.4,1.1,1.2,W,0,.55,1.1,H,true);for(let i=0;i<8;i++)box(.4,.8,.05,i%2?RO:M,-2.8+i*.8,.55,1.72,H);box(6.6,.08,1.35,0xd8dce0,0,1.12,1.1,H);for(let i=0;i<10;i++){const x=-2.5+(i%5)*1.05,z=.85+Math.floor(i/5)*.5;box(.95,.12,.44,0xd8dce0,x,1.2,z,H);sph(.4,IT_EIS[i],x,1.28,z,H,1.05,.65,.5);sph(.16,IT_EIS[i],x+.12,1.5,z,H);box(.05,.4,.05,0xb0b4ba,x-.2,1.55,z,H).rotation.z=.5}
    const gl=glas(5.5,.75,.05,-.4,1.6,1.72,H);gl.rotation.x=-.15;[0,1,2].forEach(i=>{for(let k=0;k<4;k++){const c=cone(.15,.4,0xd8a050,2.75,1.35+k*.16,.7+i*.35,H);c.rotation.x=Math.PI}});
    /* Regal mit Bechern und Streuseln, Leuchtkugeln */
    [2.1,2.9].forEach((y,j)=>{box(5.6,.08,.4,W,-.4,y,-1.3,H);for(let i=0;i<9;i++)cyl(.15,.35,IT_EIS[(i+j*3)%10],-2.8+i*.6,y+.22,-1.3,H)});
    R.kasten(0,-2.3,6.6,1.3);R.kasten(0,-5,7,.4);R.kasten(-3.4,-4,.4,2.2);R.kasten(3.4,-4,.4,2.2);R.kasten(0,-3.5,6.4,1.4)}
  const v1=euR(R,-1.4,-3.6,0,1,{schuerze:1,hut:'muetze',hutf:RO,j:W});{const h=inHand(v1,0xb0b4ba,.4,.07);sph(.13,IT_EIS[0],0,-.45,.05,h);armSchwung(v1,'ar',1.3,.3,2.2,0)}const v2=euR(R,1.5,-3.6,0,2,{schuerze:1,hut:'muetze',hutf:M,j:W});itEis(v2,[IT_EIS[4],IT_EIS[5]]);
  /* Riesenwaffel auf dem Dach, dreht sich langsam */
  {cyl(.75,.5,0xe8c050,0,4.35,-3.4,g,true);const E=grp(0,4.5,-3.4,g);const c=cone(1.25,3.2,0xd8a050,0,1.7,0,E,true);c.rotation.x=Math.PI;for(let i=0;i<4;i++){const y=.9+i*.65,r=new THREE.Mesh(new THREE.TorusGeometry(.39*(y-.1)+.02,.05,4,12),mat(0xb07830));r.rotation.x=Math.PI/2;r.position.y=y;E.add(r)}for(let i=0;i<7;i++){const a=i/7*6.283,l=box(.06,3.1,.06,0xb07830,Math.cos(a)*.62,1.75,Math.sin(a)*.62,E);l.rotation.order='YXZ';l.rotation.y=-a;l.rotation.z=-.37}
    [[-.62,3.75,.25,IT_EIS[0]],[.62,3.75,.25,IT_EIS[1]],[0,3.75,-.62,IT_EIS[3]],[0,4.75,.05,IT_EIS[2]]].forEach(p=>sph(.92,p[3],p[0],p[1],p[2],E).castShadow=true);sph(.26,0xd8202a,0,5.8,.05,E);cyl(.03,.5,0x3a7a3a,.08,6.15,.05,E).rotation.z=-.4;for(let i=0;i<12;i++){const a=i*2.4;box(.07,.24,.07,BLF[i%6],Math.cos(a)*.74,5.05+(i%3)*.11,.05+Math.sin(a)*.74,E).rotation.set(a,0,a)}bewegt(E,t=>{E.rotation.y=t*.35})}
  /* Eismaschine: offener Kessel mit Rührflügeln */
  {const K=grp(5,0,-1.4,g);box(1.6,1,1.4,0xd8dce0,0,.5,0,K,true);box(1.2,.5,.05,RO,0,.5,.72,K);mesh(gDisc,0xb8bec6,0,1.25,0,.72,.5,.72,K);mesh(gDisc,IT_EIS[5],0,1.47,0,.64,.1,.64,K);box(.2,1.9,.2,0xd8dce0,-.7,1.9,-.5,K);box(.9,.2,.2,0xd8dce0,-.35,2.8,-.25,K).rotation.y=-.5;const r=grp(0,1.5,0,K);cyl(.05,1.3,0x8a8a90,0,.6,0,r);[0,1].forEach(k=>{const f=box(1.1,.35,.07,W,0,.15,0,r);f.rotation.y=k*Math.PI/2});sph(.2,0xe87a90,.35,.02,.3,r,1.2,.6,1);sph(.18,0xe87a90,-.35,.02,-.3,r,1.2,.6,1);bewegt(r,t=>{r.rotation.y=t*2});R.kasten(5,-1.4,1.7,1.5)}
  const em=euR(R,5.6,.3,Math.PI+.4,5,{schuerze:1});armSchwung(em,'ar',1.4,.2,2,0);
  /* Kundschaft vor der Theke */
  const ku=euR(R,-1.2,-.4,Math.PI,9,{s:1});armSchwung(ku,'ar',2.3,.3,3,0);euR(R,.2,.2,Math.PI,4,{});const k3=euR(R,2.6,-.2,.7,6,{s:1});itEis(k3,[IT_EIS[2],IT_EIS[3],IT_EIS[0]]);
  /* Tische mit Sonnenschirmen, Kinder mit Eiswaffeln */
  [[-4.6,2.2,RO],[4.6,3.2,M]].forEach((p,k)=>{const t=grp(p[0],0,p[1],g);mesh(gDisc,W,0,1,0,.75,.08,.75,t,true);cyl(.35,.08,0x8a8a90,0,.06,0,t);R.k(p[0],p[1],.8);itSchirm(R,p[0],p[1],p[2],W,4);cyl(.14,.22,0xbfe0f0,.35,1.15,.25,t);sph(.14,IT_EIS[k+5],.35,1.3,.25,t);
    [[-1.4,.1,Math.PI/2],[1.4,-.1,-Math.PI/2]].forEach((q,j)=>{const m=itSitz(R,p[0]+q[0],p[1]+q[1],q[2],10+k*3+j*5,{s:j?1.25:1});itEis(m,[IT_EIS[(k*4+j*3)%10],IT_EIS[(k*4+j*3+1)%10]])})});
  /* Hund leckt an einer heruntergefallenen Kugel */
  sph(.18,IT_EIS[0],2.55,.12,1.75,g,1.2,.6,1);cyl(.3,.03,0xf8c0d0,2.55,.08,1.75,g);euTier(R,hundM,1.6,1.8,.1,.95,.6);
  itRoller(-5.6,-2.2,1.2,0x5ab0c8,g);R.kasten(-5.6,-2.2,2.2,.9,1.2);
  [[-4.2,-4.8],[4.4,-5],[6.6,1.6],[-6.8,.4],[-2.9,6.4],[2.9,6.6]].forEach((p,k)=>{cyl(.42,.6,k%2?RO:M,p[0],.3,p[1],g,true);for(let i=0;i<5;i++)R.i('sph',p[0]+Math.cos(i*1.3)*.24,.74,p[1]+Math.sin(i*1.3)*.24,.2,.18,.2,BLF[(i+k)%6]);R.k(p[0],p[1],.5)});
  orangenbaum(...R.P(-6.2,-4.2),.8);orangenbaum(...R.P(6.6,-3.6),.8);
  {const q=R.P(3,2);falter(q[0],q[1],2.4,3.9,2,0xf6d030)}
  deRand(R,30,6.8,7.8)}

/* ---------- Vulkan mit Weinbergen: Kegel mit Krater, Rauch und Glut, Rebzeilen, Traubenlese, Bottich, Forscherin, Steinhaus ---------- */
function itVulkanTeil(par,P,col,x,z){const geo=new THREE.LatheGeometry(P.map(p=>new THREE.Vector2(p[0],p[1])),22),a=geo.attributes.position;for(let i=0;i<a.count;i++){const X=a.getX(i),Y=a.getY(i),Z=a.getZ(i),w=Math.atan2(Z,X),f=1+(Y>.05?.055*Math.sin(w*3+1)+.045*Math.sin(w*7)+.03*Math.sin(w*5+Y):0);a.setXYZ(i,X*f,Y,Z*f)}geo.computeVertexNormals();return mesh(geo,col,x,0,z,1,1,1,par,true)}
function itRebe(R,x,z,k){if(k%3===0)R.i('cyl',x,.85,z,.06,1.7,.06,0x8a6a4a);R.i('sph',x,1,z,.36,.6,.75,k%2?0x5a9a3a:0x4a8a34);R.i('sph',x+(k%2?.1:-.1),1.42,z+.3,.26,.28,.5,0x6aaa44);R.i('sph',x-.34,.72,z+.25,.13,.22,.13,0x5a2a6a);R.i('sph',x+.34,.78,z-.2,.13,.22,.13,k%4===1?0x9ac040:0x5a2a6a)}
function ortVulkan(){const R=rahmen('Vulkan mit Weinbergen'),g=R.g,VX=6.4,VZ=1,land=(x,z)=>{const p=R.P(x,z);return !imSee(p[0],p[1],1)};
  R.sch(-7.6,2.4,6.9,0x9ac060,.05);R.sch(-7.4,9,4.1,0x9ac060,.055);R.sch(7,6.6,4.4,0x9ac060,.05);
  /* Kegel in drei Farben, Krater mit Glut, erkalteter Lavastreifen */
  itVulkanTeil(g,[[5.9,-.1],[5.1,.9],[4.3,2.2],[3.75,3.2]],0x6a9a48,VX,VZ);itVulkanTeil(g,[[3.75,3.2],[3.1,4.6],[2.55,6.1],[2.2,7.3]],0x8a6a50,VX,VZ);itVulkanTeil(g,[[2.2,7.3],[1.85,8.8],[1.6,10.1],[1.2,10.15],[.95,9.4]],0x5e4a44,VX,VZ);
  {const K=grp(VX,9.55,VZ,g);itGlut(gDisc,0xff7a2a,0,0,0,1.12,.1,1.12,K);itGlut(gSph,0xffb040,.25,.05,.1,.5,.14,.4,K);itGlut(gSph,0xffa030,-.4,.05,-.3,.35,.12,.3,K);bewegt(K,t=>{K.position.y=9.55+Math.sin(t*1.2)*.12})}
  itRauch(g,VX,10.1,VZ,1.7,5,0xe4e0de);
  [[.2,1.62,9.9],[.17,1.75,9.2],[.2,1.95,8.4],[.14,2.12,7.7]].forEach((p,i)=>{const a=1.9+(i%2)*.12;itGlut(gSph,i%2?0xff9a3a:0xff7a2a,VX+Math.cos(a)*p[1],p[2],VZ+Math.sin(a)*p[1],p[0],.42,.14,g)});for(let i=0;i<8;i++){const y=7-i*.7,r=[2.35,2.6,2.85,3.1,3.4,3.7,4.1,4.4][i],a=1.95+Math.sin(i*1.3)*.1;sph(.42,0x4a3e3c,VX+Math.cos(a)*r,y,VZ+Math.sin(a)*r,g,1.1,1.1,.6)}
  [[.4,5.4],[2.7,5.5],[3.6,5.6],[1.2,5.7],[-.5,5.5]].forEach((p,i)=>{const x=VX+Math.cos(p[0])*p[1],z=VZ+Math.sin(p[0])*p[1];sph(.6+(i%2)*.2,0x6a5a52,x,.35,z,g,1.1,.8,1).castShadow=true});
  R.k(VX,VZ,5.7);
  /* Reben auf den unteren Hängen, Büsche höher */
  [[4.95,1.15],[4.25,2.35]].forEach((h,j)=>{for(let a=.3;a<2.95;a+=.95/h[0]/1.15){if(Math.abs(a-1.95)<.16)continue;const f=1+.055*Math.sin(a*3+1)+.045*Math.sin(a*7)+.03*Math.sin(a*5+h[1]);R.i('sph',VX+Math.cos(a)*h[0]*f,h[1]+.32,VZ+Math.sin(a)*h[0]*f,.68,.5,.42,j?0x5aa03c:0x4a8a34,-a+1.57);R.i('sph',VX+Math.cos(a)*(h[0]*f+.4),h[1]+.1,VZ+Math.sin(a)*(h[0]*f+.4),.12,.2,.12,0x5a2a6a)}});
  for(let i=0;i<9;i++){const a=i*.7+3.2;R.i('sph',VX+Math.cos(a)*3.4,3.9,VZ+Math.sin(a)*3.4,.6,.45,.6,0x5a8a40)}
  /* Rebzeilen als durchgehende Hecken, dazwischen Gassen */
  const X=[-12,-9.7,-7.4,-5.1,-2.8];X.forEach((x,j)=>{const z0=-4,z1=j===0?3:j===4?3.6:4.2;let a=null,b=null;for(let z=z0,k=0;z<=z1;z+=.72,k++){if(!land(x,z))continue;itRebe(R,x,z,k+j);a=a==null?z:a;b=z}if(a!=null)R.linie(x,a,x,b,.3);R.i('box',x,.07,(z0+z1)/2,1,.05,z1-z0+1,0x9a7a52)});
  /* Traubenlese */
  [[-10.8,-1.4,-Math.PI/2,1],[-8.5,.8,Math.PI/2,6],[-6.2,-2,-Math.PI/2,11]].forEach((p,i)=>{const m=euR(R,p[0]+(p[2]>0?.15:-.15),p[1],p[2],p[3],{s:1.25,hut:i===1?'hut':null,hutf:0xe8d8a0});armSchwung(m,'ar',1.3,.35,2.4,i);m.al.rotation.x=-1;korbS(g,p[0]+(p[2]>0?-.3:.3),.05,p[1]+1,0x5a2a6a,.95)});
  euLaeufer(R,[[-11,5.5],[-6,5.6],[-3.4,5.5],[-3.6,6.2],[-6,6.1],[-11,6]],1.1,0,heuteO(3,{korb:1}));
  /* Bottich: zwei Kinder stampfen Trauben, Saft läuft in den Krug */
  {const B=grp(-6.4,0,8.7,g);mesh(gDisc,0x9a6a3a,0,.5,0,1.5,1,1.5,B,true);[.2,.8].forEach(y=>mesh(gDisc,0x5a5a60,0,y,0,1.53,.1,1.53,B));mesh(gDisc,0x6a2a6a,0,1,0,1.36,.06,1.36,B);for(let i=0;i<14;i++){const a=i*2.4,q=.33*Math.sqrt(i);sph(.15,i%3?0x5a2a7a:0x7a3a8a,Math.cos(a)*q,1.05,Math.sin(a)*q,B)}
    [[-.6,.1,1.2,4],[.6,-.1,-1.2,9]].forEach((p,i)=>{const w=grp(p[0],0,p[1],B),m=euFig(0,0,p[2],heuteO(p[3],{s:1,y:.95,h:0x3a6ab8}),w);m.ar.rotation.z=.9;m.al.rotation.z=-.9;bewegt(w,t=>{w.position.y=Math.abs(Math.sin(t*3.4+i*1.57))*.28})});
    cyl(.07,.6,0x8a5a32,1.65,.35,0,B).rotation.z=1.2;cyl(.3,.45,0xc8743a,2.15,.25,0,B);cyl(.25,.03,0x7a2a6a,2.15,.49,0,B);R.k(-6.4,8.7,1.7);R.k(-4.2,8.7,.4)}
  {const t=tischL(g,-9.8,8,1.8,1,0x9a6a3a,.3);for(let i=0;i<4;i++){cyl(.11,.28,0xcfe6f0,-.6+i*.32,1.15,.15,t);cyl(.09,.2,0x7a2a6a,-.6+i*.32,1.14,.15,t)}cyl(.18,.5,0xc8743a,.6,1.26,-.15,t);korbS(t,-.3,1.02,-.2,0x5a2a6a,.7);R.kasten(-9.8,8,1.9,1.1,.3)}
  const sa=euR(R,-10.3,9.5,Math.PI-.3,5,{schuerze:1});armSchwung(sa,'ar',1.3,.2,2,0);wkFass(g,-8.2,10.2,1.1);R.k(-8.2,10.2,.6);wkFass(g,-3.6,10.9,1,false);R.k(-3.6,10.9,.5);
  [[-3.2,7.2],[-4,6.9+.5],[-8.9,6.9]].forEach((p,i)=>{korbS(g,p[0],.05,p[1],i%2?0x9ac040:0x5a2a6a,1.05);R.k(p[0],p[1],.45)});
  /* Forscherin mit Messgerät auf Stativ, Helfer schreibt auf */
  {const S=grp(3.9,0,8.4,g);[0,2.1,4.2].forEach(a=>{const b=cyl(.05,1.8,0x5a5a60,Math.cos(a)*.35,.85,Math.sin(a)*.35,S);b.rotation.set(-Math.sin(a)*.4,0,Math.cos(a)*.4)});const k=grp(0,1.9,0,S);k.rotation.y=.2;box(.6,.5,.5,0xf2c230,0,0,0,k);const l=cyl(.14,.7,0x2a2a2e,0,.15,-.45,k);l.rotation.x=Math.PI/2-.4;box(.36,.26,.03,0x5ac0d8,0,0,.27,k);const an=grp(0,.3,0,k);cyl(.02,.7,0xd8dce0,0,.35,0,an);const sc=grp(0,.7,0,an);[0,2.1,4.2].forEach(a=>{box(.36,.03,.05,0x2a2a2e,Math.cos(a)*.18,0,-Math.sin(a)*.18,sc).rotation.y=a;sph(.09,0xd8302a,Math.cos(a)*.38,0,-Math.sin(a)*.38,sc)});bewegt(sc,t=>{sc.rotation.y=t*3});R.k(3.9,8.4,.55)}
  const fo=euR(R,4,9.8,Math.PI,2,{j:0xe8862a,ruck:0x2a68b8});fo.ar.rotation.x=-1.2;armSchwung(fo,'al',1.3,.12,3,0);const he=euR(R,5.6,9.4,Math.PI+.6,7,{s:1.3,hut:'muetze',hutf:0xd8302a});he.al.rotation.x=-1.1;box(.5,.04,.6,0xf2f2ee,0,-.85,.15,he.al);armSchwung(he,'ar',1.1,.1,6,0);
  /* kleines Steinhaus */
  {const H=grp(9.6,0,8.6,g);H.rotation.y=-.35;const s=0xb8aa98;box(4.4,3.4,3.4,s,0,1.7,0,H,true);giebel(H,4.4,3.4,3.4,0xb8583a,s,.5);for(let i=0;i<26;i++){const q=i%2?1:-1;box(.5+(i%3)*.12,.26,.06,i%3?0xa09280:0xcabda8,-1.9+((i*7)%10)*.42,.3+(i*.37)%2.9,q*1.71,H)}box(1.3,2.7,.1,0x3a6a8a,-.8,1.4,1.75,H);box(1.5,.2,.16,0xe8dcc8,-.8,2.85,1.75,H);box(.9,.9,.1,0xcfe6f0,1.1,1.8,1.75,H);[-.62,.62].forEach(d=>box(.3,1,.08,0x3a6a8a,1.1+d,1.8,1.78,H));box(1,.25,.3,0x9a5a30,1.1,1.2,1.9,H);for(let i=0;i<4;i++)sph(.14,0xd8302a,.75+i*.24,1.4,1.95,H);box(.5,1.3,.5,s,1.3,4.6,-.4,H);R.kasten(9.6,8.6,4.5,3.5,-.35)}
  {const e=itStill(eselM(g));e.position.set(-12,0,7.9);e.rotation.y=.5;e.scale.setScalar(1.1);R.k(-12,7.9,1)}
  [[12.4,5.6,.9],[-13.2,5.2,.7]].forEach(p=>olivenbaum(...R.P(p[0],p[1]),p[2]));[[7,11.6,.75],[12.3,9,.8]].forEach(p=>{const q=R.P(p[0],p[1]);if(wegAbstand(q[0],q[1])>.8)zypresse(q[0],q[1],p[2])});euFahne(...R.P(3,11),'it',4.4);
  {const q=R.P(-6,0);falter(q[0],q[1],3,2,1,0xffffff)}{const q=R.P(VX,VZ);flieger(q[0],q[1],7.5,9,3,.35,0xf4f4f4,0x9aa0a6)}
  deRand(R,46,12,14.2,(x,z)=>!land(x,z)||z<-4)}

function etappeIT(){const n0=scene.children.length;[ortSchieferTurm,ortKolosseum,ortKanal,ortPizzeria,ortEisdiele,ortVulkan].forEach(f=>{try{f()}catch(e){console.error('Fehler in '+f.name+':',e)}});itSparen(n0)}
/* ---------- Teil nl.js ---------- */
/* ==================== Gebiet Niederlande und Großbritannien (6 Orte und Fähre, Kürzel nl) ==================== */
/* Lokale Koordinaten je Ort: +z zeigt zum Stichweg (Eingang). Der Streifen |x|<2.5 vom Eingang bis etwa zur Mitte bleibt frei. */
const NL_GEO={};
/* Kegelstumpf mit n Ecken (Türme, Dächer, Felsen); Radius unten rb, oben rt */
function nlStumpf(par,rt,rb,h,col,x,y,z,n,rot,schatten){const k='s'+[rt,rb,h,n].join('|'),q=NL_GEO[k]||(NL_GEO[k]=new THREE.CylinderGeometry(rt,rb,h,n||8));const m=new THREE.Mesh(q,mat(col));m.position.set(x,y,z);if(rot)m.rotation.y=rot;if(schatten)m.castShadow=true;par.add(m);return m}
/* Ring (Geländer, Zifferblatt-Rand); liegt flach, wenn flach=true */
function nlRing(par,r,d,col,x,y,z,flach,n){const k='r'+[r,d,n].join('|'),q=NL_GEO[k]||(NL_GEO[k]=new THREE.TorusGeometry(r,d,4,n||20));const m=new THREE.Mesh(q,mat(col));m.position.set(x,y,z);if(flach)m.rotation.x=Math.PI/2;par.add(m);return m}
/* Scheibe, die nach +z zeigt */
function nlRund(par,r,d,col,x,y,z){const c=cyl(r,d,col,x,y,z,par);c.rotation.x=Math.PI/2;return c}
/* Stuhl und sitzende Figur (Sitzhöhe .45), Lehne bei lokal -z */
function nlStuhl(par,x,z,rot,col){const c=col||0x8a5a32,g=grp(x,0,z,par);g.rotation.y=rot||0;box(.8,.1,.75,c,0,.4,0,g);box(.8,.8,.08,c,0,.85,-.38,g);[[-.33,-.3],[.33,-.3],[-.33,.3],[.33,.3]].forEach(p=>box(.08,.38,.08,c,p[0],.19,p[1],g));return g}
function nlSitz(R,x,z,rot,i,o,col){nlStuhl(R.g,x,z,rot,col);R.k(x,z,.55);return euR(R,x,z,rot,i,Object.assign({sitzt:1,y:.45},o||{}))}
/* Bank (Lehne bei lokal -z), dazu Leute */
function nlBank(R,x,z,rot,leute){const p=R.P(x,z);mbank(p[0],p[1],rot+R.ry);if((leute||[]).length)R.kasten(x+Math.sin(rot)*.8,z+Math.cos(rot)*.8,2.2,.8,rot);(leute||[]).forEach((i,k)=>{const d=(k-(leute.length-1)/2)*1.1;euR(R,x+Math.cos(rot)*d,z-Math.sin(rot)*d,rot,i,{sitzt:1,y:.67})})}
/* Runde in Ortskoordinaten als Bahn in Weltkoordinaten (Fahrzeuge weichen so aus) */
function nlBahn(R,pts){return bahn(pts.map(p=>R.P(p[0],p[1])))}
function nlOval(cx,cz,rx,rz,n,k){k=k||1;const a=[];for(let i=0;i<n;i++){const w=i/n*6.283,c=Math.cos(w),s=Math.sin(w);a.push([cx+rx*Math.sign(c)*Math.pow(Math.abs(c),k),cz+rz*Math.sign(s)*Math.pow(Math.abs(s),k)])}return a}
/* Radfahrerin oder Radfahrer (Vorderrad bei +x) */
function nlRad(par,col,i,o){const g=grp(0,0,0,par);g.scale.setScalar(1.35);euFahrrad(0,0,0,col,g);const m=mfig(-.3,0,Math.PI/2,heuteO(i,Object.assign({s:.95,sitzt:1,y:.92},o||{})),g);m.ar.rotation.x=m.al.rotation.x=-.95;m.bl.rotation.x=-.75;m.br.rotation.x=-.35;
  const t=m;bewegt(t.bl,q=>{t.bl.rotation.x=-.6+Math.sin(q*5)*.35});bewegt(t.br,q=>{t.br.rotation.x=-.6-Math.sin(q*5)*.35});return g}
/* Dampf aus Kanne oder Tasse */
function nlDampf(par,x,y,z,s){s=s||1;const g=grp(x,y,z,par),p=[0,1].map(()=>sph(.2,0xf6f6f4,0,0,0,g));bewegt(g,t=>{p.forEach((q,i)=>{const f=(t*.45+i*.5)%1;q.position.set(Math.sin(f*5+i)*.1*s,f*1.1*s,0);q.scale.setScalar(Math.max(.02,Math.sin(f*3.14)*.17*s))})})}
/* Tulpe (instanziert): Blatt und Blüte */
function nlTulpe(R,x,z,col,s,k){s=s||1;R.i('box',x,.36*s,z,.1*s,.72*s,.05*s,k%2?0x4a9a44:0x3f8a3c,k);R.i('blm',x,.84*s,z,.19*s,.27*s,.19*s,col,k)}
/* Tulpenstrauß in einem Gefäß */
function nlStrauss(par,x,y,z,col,s){s=s||1;const g=grp(x,y,z,par);for(let i=0;i<6;i++){const a=i*1.05,r=i?.16:0;cyl(.02,.34,0x4a9a44,Math.cos(a)*r*s,.17*s,Math.sin(a)*r*s,g);sph(.1*s,col,Math.cos(a)*r*1.3*s,.42*s,Math.sin(a)*r*1.3*s,g,1,1.35,1)}return g}
/* Windmühle: hb Höhe des Sockels, gal Galerie, col Farbe des Körpers; Flügel zeigen nach +z und drehen sich */
function nlMuehle(R,lx,lz,rot,s,o){const g=grp(lx,0,lz,R.g);g.rotation.y=rot;g.scale.setScalar(s);const hb=o.hb,K=o.col,W=0xf4f2ea,D=0x4a3a28,top=hb+6.4,ny=hb+7.3;
  nlStumpf(g,2.65,3,hb,o.stein||0xa85a3e,0,hb/2,0,8,Math.PI/8,true);nlStumpf(g,2.72,2.72,.16,W,0,hb-.06,0,8,Math.PI/8);
  nlStumpf(g,1.5,2.5,6.4,K,0,hb+3.2,0,8,Math.PI/8,true);nlStumpf(g,1.62,1.62,.3,W,0,top-.05,0,8,Math.PI/8);
  [.35,.62].forEach((f,i)=>{const r=2.5-f*1-.02,y=hb+f*6.4;[0,1,2,3].forEach(q=>{const w=grp(0,y,0,g);w.rotation.y=q*Math.PI/2+(i?Math.PI/4:0);const e=r*.93;box(.75,1,.16,W,0,0,e,w);box(.55,.8,.18,0x3a5a6a,0,0,e+.02,w);box(.06,.8,.2,W,0,0,e+.03,w)})});
  /* Haube mit Schmuckbrett, Welle, Flügelkreuz */
  sph(1,o.haube||0x6a5a3e,0,top+.55,-.15,g,1.75,1.45,2.15).castShadow=true;box(1.5,.5,.2,0x2a6a4a,0,top+.35,1.72,g);box(1.5,.14,.24,0xd8302a,0,top+.68,1.72,g);box(1.5,.14,.24,W,0,top+.04,1.72,g);
  const we=cyl(.22,2,D,0,ny,1.9,g);we.rotation.x=Math.PI/2;[-1,1].forEach(q=>{const b=box(.14,o.gal?4.4:ny-1,.14,D,q*.9,ny-2.9+(o.gal?0:.2),-3.1,g);b.rotation.x=.3});
  const F=grp(0,ny,2.85,g);nlRund(F,.42,.4,0xd8a030,0,0,0);for(let a=0;a<4;a++){const A=grp(0,0,0,F);A.rotation.z=a*Math.PI/2;box(.2,6.1,.18,0x7a5230,0,3.05,0,A);box(.07,4.9,.07,0x7a5230,1,3.55,.04,A);for(let k=0;k<8;k++)box(1.1,.06,.06,0x7a5230,.5,1.15+k*.69,.04,A);box(.82,4.7,.03,o.tuch||0xf6f0e0,.52,3.55,-.03,A)}
  const v=o.v||.5,ph=o.ph||0;bewegt(F,t=>{F.rotation.z=-(t*v+ph)});
  if(o.gal){nlStumpf(g,3.85,3.85,.18,0x8a6a42,0,hb+.02,0,16,0,true);nlRing(g,3.72,.06,W,0,hb+1.05,0,true,16);nlRing(g,3.72,.05,W,0,hb+.6,0,true,16);for(let i=0;i<16;i++){const a=i/16*6.283;box(.1,1,.1,W,Math.cos(a)*3.72,hb+.55,Math.sin(a)*3.72,g);if(i%2===0){const b=box(.12,1.9,.12,0x6a4a2a,Math.cos(a)*3.15,hb-.85,Math.sin(a)*3.15,g);b.rotation.set(Math.sin(a)*.55,0,-Math.cos(a)*.55)}}}
  /* Tür und Fenster unten */
  if(!o.ohneTuer){const t=Math.min(2.8/s,hb>3?2.9:2.5);box(1.3,t,.2,0x2a6a4a,0,t/2,2.76,g);box(1.6,.16,.3,W,0,t+.05,2.74,g);sph(.08,0xd8b040,.42,t*.5,2.9,g);if(hb>3)[-1,1].forEach(q=>{const w=grp(0,2,0,g);w.rotation.y=q*Math.PI/4;box(.8,1.1,.16,W,0,0,2.6,w);box(.6,.9,.2,0x3a5a6a,0,0,2.61,w)})}
  R.k(lx,lz,3*s);return g}

/* ---------- Tulpenfelder mit Windmühlen: Farbstreifen, Wassergraben mit Brücken, drei Mühlen, Pflückende, Blumenfahrrad ---------- */
function ortTulpen(){const R=rahmen('Tulpenfelder mit Windmühlen'),g=R.g,TF=[0xe0303a,0xf2c230,0xf27ab0,0xf6f2ea,0x8a3ab0,0xf08a2a,0xd8306a];
  R.sch(0,0,16.4,0x86b858,.05);box(3.6,.05,22,0xd2bc8c,0,.045,-1,g);box(26,.05,1.5,0xd2bc8c,0,.042,-3.1,g);
  /* Beet: Farbstreifen von (x0,z0) bis (x1,z1), Reihen längs z (laengs) oder längs x */
  const beet=(x0,x1,z0,z1,n,laengs,f0)=>{const b=((laengs?x1-x0:z1-z0)-(n-1)*.5)/n;for(let i=0;i<n;i++){const c=TF[(i+f0)%7],m=(laengs?x0:z0)+b/2+i*(b+.5);
    let a=laengs?z0:x0,e=laengs?z1:x1;const gr=Math.sqrt(Math.max(0,15.9*15.9-Math.pow(Math.abs(m)+b/2,2)));a=Math.max(a,-gr);e=Math.min(e,gr);const L=e-a,M=(a+e)/2;
    if(laengs){box(b+.2,.14,L,0x6a4a2e,m,.07,M,g);box(b-.1,.3,L-.2,dk(c,.72),m,.22,M,g)}else{box(L,.14,b+.2,0x6a4a2e,M,.07,m,g);box(L-.2,.3,b-.1,dk(c,.72),M,.22,m,g)}
    const N=Math.floor((L-.3)/.6),q=Math.max(2,Math.round(b/.48));for(let k=0;k<=N;k++)for(let j=0;j<q;j++){const u=a+.2+k*.6+(j%2)*.28,v=m-b/2+.16+j*(b-.32)/(q-1);if(u>e-.1)continue;if(laengs)nlTulpe(R,v,u,c,1,k+j);else nlTulpe(R,u,v,c,1,k+j)}}};
  beet(3.2,14.4,.9,12.6,7,true,0);beet(-10.9,-3.2,.9,9.8,5,true,3);beet(3.4,15,-8.3,-4.3,3,false,1);
  /* Wassergraben quer durch die Felder, zwei Holzbrücken */
  box(31,.05,1.9,0xb9a577,0,.05,-1.1,g);box(31,.05,1.5,WASSER,0,.075,-1.1,g);box(30,.03,.6,0x6ec0ea,0,.092,-1.1,g);
  [[0,3.6],[-8,2.6]].forEach(p=>{box(p[1],.12,2.7,0x9a6a3a,p[0],.16,-1.1,g,true);for(let i=0;i<5;i++)box(p[1],.04,.1,0x6a4220,p[0],.23,-2.2+i*.55,g);[-1,1].forEach(s=>{const x=p[0]+s*p[1]/2;box(.12,.12,2.7,0xf4f2ea,x,1.1,-1.1,g);[-1.2,0,1.2].forEach(z=>box(.14,1.1,.14,0xf4f2ea,x,.55,-1.1+z,g));R.linie(x,-2.4,x,.2,.1)})});
  [[-15.4,-9.5],[-6.5,-2],[2,15.4]].forEach(p=>R.linie(p[0],-1.1,p[1],-1.1,.7));
  for(let i=0;i<26;i++){const x=-15+i*1.2;if(Math.abs(x)<2.2||Math.abs(x+8)<1.8)continue;R.i('con',x,.5,-1.95+(i%2)*1.75,.07,1+(i%3)*.2,.07,0x5a9a3a)}
  /* drei Mühlen: groß mit Galerie, mittlere mit Reetdach, kleine Wassermühle am Graben */
  nlMuehle(R,-8,-8.4,.12,1,{hb:4.2,gal:1,col:0x2f5f4a,v:.55});
  nlMuehle(R,9.6,-11.6,-.25,.72,{hb:1.5,col:0x8a7448,haube:0x7a6440,tuch:0xc8502e,v:.7,ph:.5});
  nlMuehle(R,-13.5,1.9,.5,.4,{hb:1.6,col:0x5a3a24,haube:0x2a2a2e,v:1.1,ph:.2,ohneTuer:1});
  /* Scheune mit Blumenstand hinten in der Mitte */
  {const S=grp(.6,0,-13.2,g);box(4.6,3,3,0x2f5f4a,0,1.5,0,S,true);for(let i=0;i<8;i++)box(.06,3,3.06,0x24493a,-2.1+i*.6,1.5,0,S);giebel(S,4.6,3,3,0xb8442e,0x2f5f4a);box(1.6,2.7,.1,0xf4f2ea,0,1.35,1.54,S);box(1.4,2.5,.12,0x8a2a22,0,1.25,1.55,S);R.kasten(.6,-13.2,4.7,3.1)}
  /* Sortiertisch mit Sträußen, Kisten voller Tulpen */
  {const t=tischL(g,-2.9,-6.6,1.1,2.6,0xb8946a);[-.85,0,.85].forEach((z,i)=>nlStrauss(t,0,1,z,TF[i*2],1.2));R.kasten(-2.9,-6.6,1.2,2.7)}
  [[3,-9.6,0],[3.1,-11,1],[-2.6,-10.6,2],[-3.6,-11.2,4]].forEach((p,i)=>{const k=grp(p[0],0,p[1],g);k.rotation.y=i*.5;box(1.2,.5,.8,0xb8844a,0,.25,0,k,true);box(1.25,.08,.86,0x9a6a3a,0,.45,0,k);for(let a=0;a<3;a++)for(let b=0;b<2;b++)nlStrauss(k,-.36+a*.36,.36,-.18+b*.36,TF[(p[2]+a)%7],.8);R.k(p[0],p[1],.7)});
  /* Pflückende mit Körben in den Furchen, Sortiererin, Familie mit Foto */
  [[4.63,4.2,.5,1,{schuerze:1}],[9.6,6.6,-2.2,2,{st:'kurz',hut:'hut',hutf:0xe8c860}],[-5.05,5.6,-.6,8,{st:'kurz',hut:'kopftuch',hutf:0xf2c230}]].forEach((p,i)=>{const m=euR(R,p[0],p[1],p[2],p[3],p[4]);armSchwung(m,'ar',.8,.35,1.8,i);const k=grp(0,-.8,.2,m.al);k.rotation.x=.5;korbS(k,0,-.45,.1,TF[i*2],.8);m.al.rotation.x=-.5});
  korbS(g,-12.3,.05,5.6,TF[0],1.2);korbS(g,-12.6,.05,6.8,TF[1],1.2);R.k(-12.4,6.2,1);
  {const m=euR(R,-4.2,-6.6,Math.PI/2,3,{schuerze:1});armSchwung(m,'ar',1.2,.3,2.4,0);armSchwung(m,'al',1.2,.3,2.4,2)}
  {const ph=euR(R,-5,12.4,2.2,6,{});ph.ar.rotation.x=ph.al.rotation.x=-1.5;box(.4,.3,.2,0x2a2a2e,0,-.95,.15,ph.ar);const k=euR(R,-3.4,11,-.9,9,{s:1});armSchwung(k,'ar',2.6,.4,4,0)}
  euR(R,-8.1,11.6,Math.PI,13,{s:1}).ar.rotation.x=-.9;
  /* Fahrrad mit Blumenkiste fährt über die Brücke hin und zurück */
  {const w=grp(0,0,0),q=nlRad(w,0xd8302a,4,{});box(.6,.35,.6,0xb8844a,.95,.75,0,q);nlStrauss(q,.85,.85,.15,0xf2c230,.9);nlStrauss(q,1.05,.85,-.15,0xe0303a,.9);fahren(w,nlBahn(R,[[-1,10],[-1,6],[-1,0],[-1,-5],[-.9,-9],[0,-10.2],[.9,-9],[1,-5],[1,0],[1,6],[1,10],[0,11.2]]),2.2,0);const zb=R.P(0,-1.1)[1];w.userData.anim=()=>{q.position.y=Math.max(0,Math.min(.22,(2-Math.abs(w.position.z-zb))*.35))}}
  /* Holzschuhe am Weg, Enten im Graben, Falter */
  {const e=ente(scene);e.scale.setScalar(.9);fahren(e,nlBahn(R,[[3,-1],[8,-.95],[13,-1],[13.2,-1.2],[8,-1.25],[3,-1.2]]),.5,0)}
  [[7,5,0xffffff],[-7,6,0xf6d030],[9,-6,0xf08a2a]].forEach((f,i)=>{const p=R.P(f[0],f[1]);falter(p[0],p[1],2.4,1.7,i*2,f[2])});
  [[14.4,-4.9,1],[-14.6,-4.4,.9],[4.6,-14.6,.9],[-4,-15,.9]].forEach(p=>{const q=R.P(p[0],p[1]);baum(q[0],q[1],1,p[2])});
  deRand(R,56,14.6,16.8,(x,z)=>Math.abs(z+1.1)<1.4)}

/* schmales Grachtenhaus: w breit, h hoch, art treppe/glocke/hals/spitz; Vorderseite +z, Fenster vorn und hinten */
function nlGiebelhaus(par,x,z,w,d,h,col,art,o){o=o||{};const g=grp(x,0,z,par),W=0xf6f2ea,f=d/2;if(o.rot)g.rotation.y=o.rot;box(w,h,d,col,0,h/2,0,g,true);box(w+.02,.5,d+.08,0x5a5550,0,.25,0,g);box(w+.08,.14,d+.14,W,0,3.1,0,g);
  const rh=w*.72,a=Math.atan2(rh,w/2),l=Math.hypot(rh,w/2);[-1,1].forEach(s=>{const r=box(l+.1,.16,d-.2,o.dach||0x8a3a2a,s*w/4,h+rh/2,-.12,g,true);r.rotation.z=-s*a});
  for(let i=0;i<5;i++)box(Math.max(.1,w*(1-(i+1)/5)),rh/5,.12,col,0,h+rh*(i+.5)/5,-f+.1,g);
  const y0=h,v=f-.18;
  if(art==='treppe'){for(let i=0;i<4;i++){const b=w*(1-i*.25);box(b,.62,.36,col,0,y0+.31+i*.6,v,g);box(b+.08,.1,.46,W,0,y0+.64+i*.6,v,g)}box(.3,.5,.3,W,0,y0+2.85,v,g)}
  else if(art==='glocke'){[1,.93,.82,.68,.58,.53,.5].forEach((q,i)=>{box(w*q,.36,.36,col,0,y0+.18+i*.34,v,g);[-1,1].forEach(s=>box(.14,.38,.42,W,s*w*q/2,y0+.18+i*.34,v,g))});const t=nlRund(g,w*.27,.4,W,0,y0+2.42,v);t.scale.z=w*.2}
  else if(art==='hals'){box(w*.5,2.3,.36,col,0,y0+1.15,v,g);[-1,1].forEach(s=>{nlRund(g,w*.17,.4,W,s*w*.36,y0+.4,v);nlRund(g,w*.1,.42,W,s*w*.3,y0+1,v);box(.12,2.3,.42,W,s*w*.25,y0+1.15,v,g)});box(w*.62,.16,.5,W,0,y0+2.35,v,g);const t=nlStumpf(g,.02,w*.3,.6,W,0,y0+2.72,v,4,Math.PI/4);t.scale.z=.4}
  else{for(let i=0;i<12;i++)box(w*(1-(i+.9)/12.4),rh/12+.01,.36,col,0,y0+rh*(i+.5)/12,v,g);[-1,1].forEach(s=>{const b=box(l+.2,.2,.46,W,s*w/4,y0+rh/2+.06,v,g);b.rotation.z=-s*a})}
  /* Hebebalken mit Seil für Möbel */
  box(.14,.14,1.1,0x4a3a2a,0,y0+1.75,f+.4,g);box(.03,.7,.03,0xd8c8a0,0,y0+1.35,f+.8,g);nlRund(g,.24,.06,0x3a5a6a,0,y0+1.2,f+.01);
  const n=w>2.75?3:2,et=Math.floor((h-3.2)/1.9);for(let e=0;e<et;e++)for(let i=0;i<n;i++){const X=(i-(n-1)/2)*(w/n)*.94,Y=4.15+e*1.95;box(.66,1.3,d+.1,W,X,Y,0,g);box(.5,1.12,d+.14,0x3a5a6a,X,Y,0,g);box(.5,.06,d+.18,W,X,Y+.12,0,g);box(.05,1.12,d+.18,W,X,Y,0,g)}
  const s=o.s||1,tx=s*(w/2-.75);box(1.15,2.95,.12,W,tx,1.5,f+.04,g);box(.95,2.7,.14,o.tuer||0x2a5a4a,tx,1.4,f+.06,g);sph(.06,0xd8b040,tx-s*.3,1.35,f+.16,g);box(1.3,.2,.6,0x9a948a,tx,.1,f+.3,g);
  const fx=-s*(w/2-.85);box(1.15,1.5,.12,W,fx,1.75,f+.04,g);box(.98,1.32,.14,0x3a5a6a,fx,1.75,f+.06,g);box(.06,1.32,.18,W,fx,1.75,f+.06,g);box(1.2,.28,.34,0x8a5a32,fx,.85,f+.2,g);for(let i=0;i<4;i++)sph(.14,BLF[(i+(w*10|0))%6],fx-.42+i*.28,1.07,f+.22,g);
  if(o.seite)for(let e=0;e<3;e++)[-.8,.8].forEach(q=>{const X=o.seite*(w/2+.03),Y=e?2.1+e*1.95:1.9;box(.1,1.3,.7,W,X,Y,q,g);box(.14,1.12,.54,0x3a5a6a,X,Y,q,g);box(.18,.06,.54,W,X,Y+.12,q,g);box(.18,1.12,.05,W,X,Y,q,g)});
  box(.8,1.1,.08,W,0,1.8,-f-.04,g);box(.64,.94,.1,0x3a5a6a,0,1.8,-f-.05,g);return g}
/* Rumpf mit spitzem Bug: Umriss L x B, Höhe h, unten bei y */
function nlRumpf(par,L,B,h,col,y,heck){const k='b'+[L,B,h,heck].join('|');let q=NL_GEO[k];if(!q){const s=new THREE.Shape(),b=B/2,hk=heck||.7;s.moveTo(-L/2,-b*hk);s.lineTo(-L/2+.7,-b);s.lineTo(L*.2,-b);s.quadraticCurveTo(L*.42,-b*.9,L/2,0);s.quadraticCurveTo(L*.42,b*.9,L*.2,b);s.lineTo(-L/2+.7,b);s.lineTo(-L/2,b*hk);s.closePath();q=NL_GEO[k]=new THREE.ExtrudeGeometry(s,{depth:h,bevelEnabled:false,curveSegments:5});q.rotateX(-Math.PI/2)}const m=new THREE.Mesh(q,mat(col));m.position.y=y;par.add(m);return m}
/* Hausboot mit Kajüte, Blumenkästen und Schornstein; schaukelt leicht */
function nlHausboot(R,x,z,c1,c2,ph,dreh){const B=grp(x,0,z,R.g);B.rotation.y=dreh||0;nlRumpf(B,7,2.2,.55,c1,0,.8).castShadow=true;nlRumpf(B,7.1,2.3,.14,0xf6f2ea,.52,.8);nlRumpf(B,6.6,1.9,.06,0xb8946a,.64,.8);box(4,1.7,1.7,c2,-.8,1.5,0,B,true);box(4.4,.16,2,0xf6f2ea,-.8,2.4,0,B);
  for(let i=0;i<3;i++){box(.8,.8,1.76,0xf6f2ea,-2.1+i*1.15,1.65,0,B);box(.64,.64,1.8,0x3a5a6a,-2.1+i*1.15,1.65,0,B)}box(.7,1.5,.08,0x2a5a4a,.95,1.42,.87,B);
  [-1,1].forEach(s=>{box(3.1,.24,.26,0x8a5a32,-1.2,1.05,s*1,B);for(let i=0;i<9;i++)sph(.15,[0xe0304a,0xf27aa0,0xf2c230,0xffffff][(i+(ph|0))%4],-2.6+i*.35,1.26,s*1,B)});
  [-2.4,-1.4,.3].forEach((X,i)=>{box(.7,.3,.5,0x9a5a30,X,2.62,-.4,B);for(let k=0;k<3;k++)sph(.17,i%2?0xf2c230:0xe0605a,X-.2+k*.2,2.85,-.4,B)});cyl(.13,.8,0x3a3a3e,-2.5,2.85,.4,B);cyl(.2,.1,0x3a3a3e,-2.5,3.28,.4,B);
  box(.1,.5,1.2,0xf6f2ea,1.55,.95,0,B);sph(.22,0xe8862a,3.1,.75,0,B);bewegt(B,t=>{B.position.y=Math.sin(t*1.1+ph)*.05;B.rotation.x=Math.sin(t*.8+ph)*.015});return B}

/* ---------- Grachten mit Hausbooten: Giebelhäuser, Wasserlauf mit Hausbooten, Bogenbrücke, Fahrräder, Pfannkuchenhaus ---------- */
function ortGrachten(){const R=rahmen('Grachten mit Hausbooten'),g=R.g,ZI=0xa85a44;
  R.sch(0,0,12.7,0xb08a74,.05);for(let i=-8;i<=8;i++)for(let j=0;j<7;j++)if((i+j)%2===0&&i*i*1.7+(j+.9)*(j+.9)*1.4<130)R.i('box',i*1.3,.065,1+j*1.15,1.05,.03,.5,j%2?0x9a7460:0xbc9884);
  for(let i=-6;i<=6;i++)R.i('box',i*1.35,.065,-5.9,1.1,.03,.5,i%2?0x9a7460:0xbc9884);
  /* Wasserlauf mit gemauerten Ufern */
  box(24.4,.05,4.3,WASSER,0,.075,-2.5,g);box(24,.03,2,0x5ab0d8,0,.098,-2.3,g);
  [[-.25,0],[-4.75,0]].forEach(p=>[-1,1].forEach(s=>{box(10.3,.36,.4,ZI,s*7.05,.18,p[0],g);box(10.4,.1,.5,0xd8d0c0,s*7.05,.4,p[0],g);R.linie(s*2.1,p[0],s*12.2,p[0],.15)}));
  [-1,1].forEach(s=>{box(.5,.5,4.6,ZI,s*12.2,.25,-2.5,g);R.linie(s*12.2,-4.7,s*12.2,-.3,.3);R.linie(s*4.1,-2.5,s*11.8,-2.5,1.8);for(let i=0;i<4;i++)cyl(.1,.8,0x3a3a3e,s*(3.4+i*2.6),.6,-.25,g)});
  /* Bogenbrücke: gemauerte Bögen rechts und links, Fahrbahn zum Hinübergehen */
  {const B=grp(0,0,-2.5,g);box(3.5,.12,5.7,0xb8907a,0,.15,0,B);for(let i=0;i<7;i++)box(3.3,.03,.5,i%2?0x9a7460:0xc8a490,0,.22,-2.4+i*.8,B);
    [-1,1].forEach(s=>{const X=s*1.8;for(let i=0;i<9;i++){const u=-1+i/4,h=.55+.95*Math.cos(u*1.35);box(.34,h,.66,ZI,X,h/2,u*2.65,B,true);const c=box(.5,.14,.74,0xe8e0d0,X,h+.05,u*2.65,B);c.rotation.x=Math.sin(u*1.35)*.42}
      const b=cyl(1,.4,0x2a4a5a,X,.12,0,B);b.rotation.z=Math.PI/2;b.scale.set(.75,.4,1.3);R.linie(X,-5.2,X,.2,.2)});
    [[-1.8,3.1],[1.8,3.1],[-1.8,-3.1],[1.8,-3.1]].forEach(p=>{cyl(.08,3,0x2a3a34,p[0],1.5,p[1],B);box(.4,.5,.4,0xfff0b8,p[0],3.2,p[1],B);cone(.36,.35,0x2a3a34,p[0],3.6,p[1],B);R.k(p[0],-2.5+p[1],.2)})}
  /* sechs Giebelhäuser */
  let X=-8.5;[[2.8,7.4,0xb85a44,'treppe',0x2a5a4a],[3,8.6,0xfff2d4,'glocke',0x8a2a22],[2.6,7.6,0x6a92b8,'hals',0xd8b040],[2.9,9.2,0xd8704a,'treppe',0x2a3a5a],[2.7,7.8,0x8ab88a,'glocke',0xf2efe6],[3,8.4,0xf2b468,'hals',0x2a5a4a]].forEach((h,i)=>{nlGiebelhaus(g,X+h[0]/2,-8.9,h[0],3.4,h[1],h[2],h[3],{tuer:h[4],s:i%2?1:-1,seite:i===0?-1:i===5?1:0,dach:i%2?0x8a3a2a:0x5a3a34});X+=h[0]});R.kasten(0,-8.9,17.2,3.4);
  /* Pfannkuchenhaus rechts mit Tischen */
  nlGiebelhaus(g,9.9,4.6,4.4,2.8,5.2,0xf0e4c8,'spitz',{rot:-Math.PI/2,tuer:0xd8602a,dach:0xb8442e});R.kasten(9.9,4.6,2.9,4.5);{const s=grp(7.8,0,4.6,g);for(let i=0;i<6;i++){const b=box(1.5,.06,.7,i%2?0xf6f2ea:0xe8862a,0,3.25,-1.75+i*.7,s);b.rotation.z=.18}}
  [[5.9,2.7],[5.9,7]].forEach((p,k)=>{const t=tischL(g,p[0],p[1],1.3,1.3,0xb8844a);[-.3,.3].forEach((z,j)=>{cyl(.28,.04,0xf6f6f2,j?.25:-.25,1.03,z,t);cyl(.23,.08,0xe0a850,j?.25:-.25,1.08,z,t);sph(.07,0xd8203a,j?.25:-.25,1.15,z,t)});cyl(.08,.22,0xf2c230,.3,1.12,-.35,t);R.kasten(p[0],p[1],1.3,1.3);
    const a=nlSitz(R,p[0],p[1]-1.35,0,5+k*3,k?{s:1}:{},0x2a5a4a);armSchwung(a,'ar',1.3,.25,1.6,k);nlSitz(R,p[0],p[1]+1.35,Math.PI,6+k*3,{},0x2a5a4a)});
  /* Hausboote, Enten, Ruderboot */
  const b1=nlHausboot(R,-7.2,-3.45,0x2a4a7a,0xd8604a,0);nlHausboot(R,7.6,-3.45,0x2a5a4a,0xe8c060,2,Math.PI);
  {const m=mfig(1.6,.35,.2,heuteO(10,{y:.7,s:1.15}),b1);const k=grp(0,-.8,.2,m.ar);cyl(.2,.32,0x3a9a5a,0,-.05,0,k);const t=cyl(.04,.5,0x3a9a5a,0,.05,.32,k);t.rotation.x=1;armSchwung(m,'ar',1.1,.2,1.5,0)}
  for(let i=0;i<3;i++){const e=ente(scene);e.scale.setScalar(.85);fahren(e,nlBahn(R,nlOval(-6.6,-1.4,3.2,.42,20)),.5,i*4.4)}
  {const w=grp(0,0,0),q=grp(0,.1,0,w);nlRumpf(q,3.2,1.05,.4,0xb8743a,0,.7);nlRumpf(q,2.8,.8,.04,0x7a4a28,.39,.7);const m=mfig(-.3,0,Math.PI/2,heuteO(12,{sitzt:1,y:.4,s:.95}),q);[-1,1].forEach(s=>{const r=grp(.1,.75,s*.45,q);box(.06,.06,1.1,0xd8b888,0,0,s*.15,r);r.rotation.x=s*.35});armSchwung(m,'ar',1,.35,2.2,0);armSchwung(m,'al',1,.35,2.2,0);
    fahren(w,nlBahn(R,[[4.6,-1.15],[7,-1.1],[9.6,-1.15],[10,-1.35],[9.6,-1.5],[7,-1.5],[4.6,-1.5],[4.2,-1.35]]),.6,0)}
  /* Fahrräder: abgestellt am Geländer und im Ständer, zwei fahren eine Runde */
  [[-4.4,.45,0,0x2a68b8],[-6.2,.5,.1,0xd8302a],[3.7,.45,-.1,0x3a3a3e]].forEach(p=>{euFahrrad(p[0],p[1],p[2],p[3],g);R.kasten(p[0],p[1],1.5,.35)});
  {for(let i=0;i<5;i++)euFahrrad(-9.6,2.4+i*.75,.15,[0xf2c230,0x3a9a5a,0x2a2a2e,0xe8862a,0x8a4ab0][i],g);box(.12,.12,3.8,0x8a8a90,-9,.5,3.9,g);R.kasten(-9.6,3.9,1.8,3.8)}
  [[0x3a9a5a,14,0],[0x2a68b8,3,11]].forEach((p,i)=>{const w=grp(0,0,0);const q=nlRad(w,p[0],p[1],{});korbS(q,.75,.8,0,i?0xe0605a:0xf2c230,.6);fahren(w,nlBahn(R,nlOval(-1.6,4.6,4.8,2.1,40,.8)),1.9,p[2])});
  /* Leute am Wasser: Kind füttert Enten, Vater, Reisende mit Karte auf der anderen Seite */
  {const k=euR(R,-7.9,.75,Math.PI,1,{});armSchwung(k,'ar',1.5,.4,2.6,0);euR(R,-9.1,.85,2.8,4,{s:1.3})}
  {const a=euFig(-3.45,-6.85,.2,heuteO(7,{y:.2}),g);armSchwung(a,'ar',2.6,.35,3.6,0);euFig(3.55,-6.85,-.3,heuteO(8,{y:.2,s:1.2,schuerze:1}),g)}
  /* Ulmen am Ufer, Bänke, Blumentöpfe */
  [[-10.4,7,1],[10.2,8.4,.8],[-11.2,-6.4,.85],[11.3,-6.4,.85]].forEach(p=>{const q=R.P(p[0],p[1]);baum(q[0],q[1],0,p[2])});
  nlBank(R,-5.6,8.8,Math.PI,[15,16]);
  [[3.3,10],[-3.3,10],[8,7.7]].forEach(p=>{cyl(.5,.6,0x2a5a4a,p[0],.3,p[1],g,true);for(let i=0;i<6;i++)nlTulpe(R,p[0]+Math.cos(i*1.05)*.28,p[1]+Math.sin(i*1.05)*.28,[0xe0303a,0xf2c230,0xf08a2a][i%3],1,i);R.k(p[0],p[1],.55)});
  euFahne(...R.P(3.4,8.4),'nl',4.6);
  deRand(R,30,11.6,12.8,(x,z)=>Math.abs(z+2.5)<3||z<-4)}

/* Holzschuh (Länge 1, Spitze bei +x, Sohle bei y=0); offen: Ferse offen zum Hineingehen; muster: 0 glatt, 1 Streifen, 2 roh (eckig) */
function nlSchuhGeo(col,muster,offen,fein){const k='h'+[col,muster,offen,fein].join('|');if(NL_GEO[k])return NL_GEO[k];const N=fein?20:7,M=fein?12:4,P=[],C=[],u0=offen?.04:0;
  const wi=u=>u<.15&&!offen?.15*Math.sqrt(Math.max(0,1-Math.pow((.15-u)/.15,2))):u<.66?.15+.045*Math.max(0,(u-.15)/.51):.195*Math.sqrt(Math.max(0,1-Math.pow((u-.66)/.34,2))),yb=u=>u>.7?Math.pow((u-.7)/.3,2)*.17:0,ho=u=>{const q=Math.max(0,Math.min(1,(u-.2)/.36));return u<.56?.24+.11*q*q*(3-2*q):.35-(u-.56)*.62},oz=u=>u<.27?.2:Math.min(.5,.2+.3*Math.pow((u-.27)/.27,.6));
  const pt=(u,v,e)=>{const a=v*Math.PI,c=Math.cos(a),s=Math.sin(a),w=Math.max(0,wi(u)-e),h=Math.max(.01,ho(u)-e);return[u-.5,yb(u)+h*Math.pow(Math.max(0,s),.62),w*Math.sign(c)*Math.pow(Math.abs(c),.62)]};
  const f=(a,b,c,d,col2)=>{const q=new THREE.Color(col2);[[a,b,c],[a,c,d],[a,c,b],[a,d,c]].forEach(t=>t.forEach(p=>{P.push(p[0],p[1],p[2]);C.push(q.r,q.g,q.b)}))};
  const inn=0xe8c898,far=(u,v)=>muster===2?(Math.floor(u*N+v*M)%2?col:dk(col,.9)):muster===1&&u>.8&&u<.9?0xd8302a:muster===1&&u>.62&&u<.7?0xf6f2ea:u<.07?dk(col,.92):col;
  for(let i=0;i<N;i++){const a=u0+(1-u0)*i/N,b=u0+(1-u0)*(i+1)/N,m=(a+b)/2,off=oz(a)<.499,h=M/2;for(let j=0;j<M;j++){const V=(u,k)=>k<=h&&j<h?k/h*oz(u):1-(M-k)/h*oz(u);
      f(pt(a,V(a,j),0),pt(b,V(b,j),0),pt(b,V(b,j+1),0),pt(a,V(a,j+1),0),far(m,(j+.5)/M));if(off)f(pt(a,V(a,j),.018),pt(b,V(b,j),.018),pt(b,V(b,j+1),.018),pt(a,V(a,j+1),.018),inn)}
    if(off)[0,1].forEach(q=>{const v=u=>q?1-oz(u):oz(u);f(pt(a,v(a),0),pt(b,v(b),0),pt(b,v(b),.018),pt(a,v(a),.018),dk(inn,.9))})}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.computeVertexNormals();return NL_GEO[k]=g}
function nlSchuh(par,x,y,z,L,rot,col,muster,offen,fein){const m=new THREE.Mesh(nlSchuhGeo(col,muster||0,!!offen,!!fein),wkVMat());m.position.set(x,y,z);m.scale.set(L,L,L*(offen?1.25:1.1));m.rotation.y=rot||0;par.add(m);return m}
/* bunte Schuhe an die Füße (Figur m) */
function nlAnziehen(m,col){[m.bl,m.br].forEach(b=>{const q=grp(0,-.94,.12,b);nlSchuh(q,0,0,0,.72,-Math.PI/2,col,1)})}

/* ---------- Holzschuh-Werkstatt: begehbarer Riesenschuh, offene Werkstatt mit vier Arbeitsschritten, Regal, Anprobe ---------- */
function ortHolzschuh(){const R=rahmen('Holzschuh-Werkstatt'),g=R.g,HO=0x8a5a32,HD=0x5a3a22;
  R.sch(0,0,9.3,0xc8b48c,.06);
  /* Riesenschuh: Spitze nach links, hinten offen zum Hineingehen */
  {const s=nlSchuh(g,-4.4,.02,2,8,Math.PI,0xf2c230,1,true,true);s.castShadow=true;box(4.6,.06,2.4,0xe0bc84,-2.9,.05,2,g);
    [[-6.25,1.4,2],[-5.7,2.6,2.3]].forEach(p=>{const f=grp(p[0],p[2],p[1],g);f.rotation.z=.55;f.rotation.x=(p[1]-2)*.25;for(let i=0;i<5;i++)sph(.2,0xd8302a,Math.cos(i*1.257)*.27,0,Math.sin(i*1.257)*.27,f,1,.4,1);sph(.16,0x2a68b8,0,.04,0,f,1,.6,1)});
    [.55,3.45].forEach(z=>R.linie(-.7,z,-4.6,z,.18));R.linie(-5.1,.6,-5.1,3.4,.2);R.k(-6.2,2,1.6);R.k(-7.6,2,.7)}
  /* Werkstatt hinten: offen nach vorn, Giebeldach auf Pfosten */
  {const W=grp(1.2,0,-5,g);box(9,.1,4.4,0xa87a4a,0,.05,0,W);box(9,3.8,.2,HO,0,1.9,-2.1,W,true);for(let i=0;i<12;i++)box(.06,3.8,.24,HD,-4.4+i*.8,1.9,-2.1,W);box(.2,3.8,4.2,HO,4.4,1.9,0,W,true);[-4.4,-1.5,1.5,4.4].forEach(x=>{box(.26,3.8,.26,HD,x,1.9,2,W);R.k(1.2+x,-3,.25)});box(9.2,.3,.3,HD,0,3.85,2,W);giebel(W,9,4.4,3.95,0xb8442e,0x2f5f4a);
    R.kasten(1.2,-7.1,9,.4);R.kasten(5.6,-5,.4,4.4);
    /* Regal mit bunten Schuhen */
    [1.55,2.35,3.1].forEach((y,j)=>{box(8.2,.08,.6,0xc89a5a,-.1,y,-1.75,W);for(let i=0;i<9;i++){const c=[0xf2c230,0xd8302a,0x2a68b8,0x3a9a5a,0xf6f2ea,0xf08a2a,0xf27aa0][(i*2+j*3)%7];[-.12,.12].forEach(d=>nlSchuh(W,-3.8+i*.92+d,y+.04,-1.68,.56,-Math.PI/2,c,c===0xd8302a?0:1))}});
    /* Werkbänke mit den Schritten: Klotz, grob, geschnitzt, bemalt */
    [-3,-1,1,3].forEach((x,k)=>{box(1.8,.14,.9,0xb8844a,x,.95,.4,W,true);[[-.75,-.3],[.75,-.3],[-.75,.3],[.75,.3]].forEach(p=>box(.13,.9,.13,HD,x+p[0],.48,.4+p[1],W));
      if(k===0){box(.85,.42,.42,0xd8b07a,x-.3,1.23,.4,W);box(.85,.42,.42,0xe0bc88,x+.45,1.23,.4,W).rotation.y=.9}else if(k===1){nlSchuh(W,x-.3,1.02,.4,1,.2,0xd0a870,2);box(.5,.3,.36,0xd8b07a,x+.55,1.17,.4,W)}else if(k===2){nlSchuh(W,x-.35,1.02,.4,1,.1,0xe8c898,0);nlSchuh(W,x+.45,1.02,.4,1,.1,0xe8c898,0)}
      else{nlSchuh(W,x-.35,1.02,.4,1,-.1,0xf2c230,1);nlSchuh(W,x+.45,1.02,.35,1,-.1,0x2a68b8,1);[0xd8302a,0x2a68b8,0x3a9a5a].forEach((c,i)=>{cyl(.1,.18,0xf2f2ee,x-.5+i*.28,1.11,.72,W);cyl(.08,.02,c,x-.5+i*.28,1.21,.72,W)})}});
    R.kasten(1.2,-4.6,7.8,1)}
  /* Säger, Schnitzerin, Schnitzer, Malerin hinter den Bänken */
  [[-1.8,6,{schuerze:1}],[.2,1,{schuerze:1,s:1.3}],[2.2,3,{schuerze:1,st:'kurz',hut:'muetze',hutf:0x3a5a8a}],[4.2,10,{schuerze:1,st:'kurz',hut:'kopftuch',hutf:0xf2c230}]].forEach((p,i)=>{const m=euR(R,p[0],-5.75,0,p[1],p[2]);m.al.rotation.x=-1.05;armSchwung(m,'ar',1.15,i===3?.12:.28,i===0?5:i===3?2:3.4,i);const w=grp(0,-.85,.12,m.ar);if(i===0){box(.05,.8,.22,0xc8ccd0,0,-.42,.08,w);box(.09,.24,.3,0x8a5a32,0,0,.06,w)}else if(i<3){box(.06,.34,.12,0xc8ccd0,0,-.2,0,w);box(.1,.16,.14,0x8a5a32,0,0,0,w)}else{box(.05,.44,.05,0xc89a5a,0,-.16,0,w);sph(.07,0xd8302a,0,-.4,0,w)}});
  /* Späne auf dem Boden (instanziert) */
  for(let i=0;i<46;i++)R.i('box',-2.6+((i*37)%80)/10,.12,-5.2+((i*23)%31)/10,.16,.05,.07,i%3?0xe8c898:0xf2dcb0,i);
  /* Anprobe: Bank, zwei Kinder, eines stapft in gelben Schuhen im Kreis */
  nlBank(R,6.4,2.6,-Math.PI/2);{const k=euR(R,6.35,2.1,-Math.PI/2,5,{s:1,sitzt:1,y:.67});nlAnziehen(k,0xd8302a);bewegt(k.bl,t=>{k.bl.rotation.x=-1.45+Math.sin(t*3)*.2});const m=euR(R,6.35,3.3,-Math.PI/2,2,{sitzt:1,y:.67});m.ar.rotation.x=-.9}
  {const k=euR(R,4.2,4.6,-2.6,9,{s:1});nlAnziehen(k,0x2a68b8);armSchwung(k,'al',1.8,.5,4,0);armSchwung(k,'ar',1.8,.5,4,2)}
  for(let i=0;i<4;i++)nlSchuh(g,4.5+(i%2)*.5,.07,1.6+Math.floor(i/2)*.8,.75,2.8+(i%2)*.2,[0x3a9a5a,0x3a9a5a,0xf08a2a,0xf08a2a][i],1);
  euR(R,3.4,-.6,Math.PI,11,{koffer:2});
  {const k=euR(R,-4.4,2,.4,13,{s:1});armSchwung(k,'ar',2.6,.35,4,0)}
  /* Schuhe als Blumentöpfe, Holzstapel, Pappeln, Katze, kleines Windrad */
  [[-6.2,5.6,.5],[5.6,6,-2.4]].forEach((p,i)=>{nlSchuh(g,p[0],.05,p[1],2.2,p[2],i?0xd8302a:0x3a9a5a,i?0:1);const a=p[2],c=Math.cos(a),s=Math.sin(a);for(let k=0;k<6;k++){const u=-.75+k*.16,v=(k%2-.5)*.3,x=p[0]+u*c+v*s,z=p[1]-u*s+v*c;R.i('con',x,.65,z,.1,.7,.1,0x4a9a44);R.i('blm',x,1.05,z,.17,.24,.17,[0xe0303a,0xf2c230,0xf27ab0][k%3])}R.k(p[0],p[1],.95)});
  {const p=R.P(-5.2,-4.6);holzstapel(p[0],p[1],R.ry+.3);R.k(-5.2,-4.6,1.4)}
  [[-7.6,-2.4,.9],[-3.6,-8,.9],[7.9,-2,.8]].forEach(p=>{const q=R.P(p[0],p[1]);baum(q[0],q[1],1,p[2])});
  {const k=euTier(R,p=>katzeM(p,0xe0a050),-3.6,-1.4,-.5,1.6,.5);k.position.y=0}
  {const r=grp(-7.4,0,-.2,g);cyl(.06,2.6,HD,0,1.3,0,r);const f=grp(0,2.6,.15,r);for(let i=0;i<4;i++){const a=grp(0,0,0,f);a.rotation.z=i*Math.PI/2;box(.28,.8,.04,i%2?0xd8302a:0xf6f2ea,.12,.5,0,a)}sph(.1,0xf2c230,0,0,.05,f);bewegt(f,t=>{f.rotation.z=-t*2.2});R.k(-7.4,-.2,.2)}
  deRand(R,34,8.2,9.6,(x,z)=>z<-3&&x>-4&&x<7)}

/* ---------- Big Ben mit Doppeldeckerbus: Uhrturm mit laufenden Zeigern, roter Bus und schwarzes Taxi fahren rundherum, Telefonzelle ---------- */
function nlBus(par){const g=grp(0,0,0,par),RO=0xd0202a,FE=0x2a3a4a,CR=0xf4ecd8;box(7.6,1.9,2.5,RO,0,1.55,0,g,true);box(7.6,1.3,2.5,RO,0,3.2,0,g,true);box(7.7,.14,2.56,CR,0,2.5,0,g);box(7.5,.5,2.3,0x2a2a2e,0,.5,0,g);
  box(6.6,.8,2.56,FE,-.2,1.95,0,g);for(let i=0;i<5;i++)box(.12,.82,2.6,RO,-2.4+i*1.15,1.95,0,g);box(6.9,.7,2.56,FE,0,3.35,0,g);for(let i=0;i<6;i++)box(.12,.72,2.6,RO,-2.9+i*1.15,3.35,0,g);
  box(.1,1.1,2.1,FE,3.8,1.95,0,g);box(.1,.75,2.1,FE,3.8,3.35,0,g);box(.1,.7,1.8,FE,-3.8,3.35,0,g);[-1,1].forEach(s=>{sph(.17,0xfff0b8,3.8,.95,s*.9,g);box(.1,.2,.3,0xff6a5a,-3.82,.95,s*.95,g);[-2.3,2.3].forEach(x=>{const r=cyl(.55,.3,0x1a1a1e,x,.55,s*1.15,g);r.rotation.x=Math.PI/2;const n=cyl(.25,.34,0xc8ccd0,x,.55,s*1.16,g);n.rotation.x=Math.PI/2})});
  box(1,1.9,.1,FE,-3,1.45,-1.26,g);
  /* vorn überdacht, hinten offenes Oberdeck mit Fahrgästen */
  box(3.4,.14,2.5,RO,2.1,4.75,0,g,true);box(.12,.95,2.4,FE,3.7,4.25,0,g);[-1,1].forEach(s=>{box(3.2,.75,.06,FE,2.1,4.3,s*1.2,g);box(4,.1,.1,CR,-1.75,4.35,s*1.2,g);[-3.6,-2.4,-1.2].forEach(x=>box(.08,.5,.08,CR,x,4.1,s*1.2,g))});box(.1,.1,2.4,CR,-3.75,4.35,0,g);
  [[-2.8,.55,4],[-2.8,-.55,7],[-1.5,.55,2],[-1.5,-.55,12],[-.3,.5,5]].forEach((p,i)=>{const m=mfig(p[0],p[1],Math.PI/2,heuteO(p[2],{s:.95,sitzt:1,y:3.95}),g);if(i===1)armSchwung(m,'al',2.7,.3,5,0);if(i===2)m.ar.rotation.x=-1.4});return g}
function nlTaxi(par){const g=grp(0,0,0,par),S=0x1e1e24;box(4.2,.8,1.8,S,0,.85,0,g,true);sph(.9,S,-.2,1.35,0,g,1.5,.95,.92);box(1.9,.5,1.72,0x8ab0c8,-.2,1.6,0,g);box(.1,.5,1.76,S,-.2,1.6,0,g);box(.5,.2,.6,0xf2b230,-.1,2.3,0,g);[-1,1].forEach(s=>{sph(.15,0xfff0b8,2.08,.9,s*.65,g);[-1.3,1.3].forEach(x=>{const r=cyl(.4,.25,0x2a2a2e,x,.4,s*.85,g);r.rotation.x=Math.PI/2;const n=cyl(.18,.28,0xc8ccd0,x,.4,s*.86,g);n.rotation.x=Math.PI/2})});box(.1,.3,1.1,0xc8ccd0,2.1,.85,0,g);return g}
/* Fahnenmast mit britischer Flagge (mit den schrägen Kreuzen) */
function nlFlaggeGB(R,x,z,h){const g=grp(x,0,z,R.g);cyl(.07,h,0xd8dce0,0,h/2,0,g,true);sph(.12,0xd8b040,0,h+.08,0,g);const t=grp(0,h-.65,0,g),q=grp(.95,0,0,t),a=Math.atan2(1.1,1.8);box(1.8,1.1,.04,0x2a3a88,0,0,0,q);[-1,1].forEach(s=>{const b=box(1.82,.2,.06,0xf6f6f2,0,0,0,q),c=box(1.86,.07,.08,0xc8302a,0,0,0,q);b.rotation.z=c.rotation.z=s*a});box(1.8,.36,.1,0xf6f6f2,0,0,0,q);box(.36,1.1,.1,0xf6f6f2,0,0,0,q);box(1.8,.2,.12,0xc8302a,0,0,0,q);box(.2,1.1,.12,0xc8302a,0,0,0,q);bewegt(t,u=>{t.rotation.y=Math.sin(u*1.8)*.35});R.k(x,z,.25)}
function ortBigBen(){const R=rahmen('Big Ben mit Doppeldeckerbus'),g=R.g,ST=0xf4e2b8,SD=0xe0c890,GO=0xe0ac30,DA=0x4a5a68,VX=9.9,VZ=8.6,CZ=-2.2;
  R.sch(0,0,14.6,0x8fb860,.05);
  /* Ringstraße mit Bordstein und hellen Strichen, Platz in der Mitte */
  {const a=mesh(gDisc,0xc8c4bc,0,.035,CZ,VX+2.1,.07,VZ+2.1,g);a.receiveShadow=true;const b=mesh(gDisc,0x5a5c62,0,.045,CZ,VX+1.8,.09,VZ+1.8,g);b.receiveShadow=true;mesh(gDisc,0xd8d4cc,0,.055,CZ,VX-1.8,.11,VZ-1.8,g).receiveShadow=true;mesh(gDisc,0xc4b8a4,0,.06,CZ,VX-2.2,.13,VZ-2.2,g).receiveShadow=true;
    nlOval(0,CZ,VX,VZ,30).forEach((p,i)=>{if(i%2===0)R.i('box',p[0],.1,p[1],.9,.02,.14,0xf2f2ee,Math.atan2(VX*Math.sin(i/30*6.283),VZ*Math.cos(i/30*6.283))+0)});
    for(let i=0;i<6;i++)R.i('box',-1.9+i*.76,.1,CZ+VZ,.4,.02,3.2,0xf2f2ee)}
  /* Uhrturm */
  {const T=grp(0,0,-4.6,g);box(5.6,.5,5.6,SD,0,.25,0,T);box(5,1.4,5,SD,0,.9,0,T,true);box(4.4,12.4,4.4,ST,0,7.2,0,T,true);
    [0,1,2,3].forEach(q=>{const S=grp(0,0,0,T);S.rotation.y=q*Math.PI/2;for(let i=0;i<7;i++)box(.16,11.6,.16,SD,-1.8+i*.6,7.4,2.24,S);[3.4,6,8.6,11.2].forEach(y=>{box(4.5,.22,.2,SD,0,y,2.26,S);for(let i=0;i<6;i++)box(.26,1.2,.06,0x4a4438,-1.5+i*.6,y+1.1,2.22,S)});
      [-1,1].forEach(s=>box(.55,14.4,.55,ST,s*2.2,7.2,2.2,S));
      /* Uhrgeschoss mit Zifferblatt, Strichen und Zeigern */
      nlRund(S,1.95,.1,GO,0,15.5,2.56);nlRund(S,1.78,.12,0xf8f6ee,0,15.5,2.58);nlRing(S,1.3,.03,0x2a3a68,0,15.5,2.66,false,20);for(let i=0;i<12;i++){const a=i/12*6.283,b=box(i%3?.07:.13,.3,.04,0x2a3a68,Math.sin(a)*1.52,15.5+Math.cos(a)*1.52,2.66,S);b.rotation.z=-a}
      const z1=grp(0,15.5,2.69,S),z2=grp(0,15.5,2.72,S);box(.17,1.05,.03,0x2a3a68,0,.4,0,z1);box(.11,1.65,.03,0x2a3a68,0,.65,0,z2);nlRund(z2,.14,.05,GO,0,0,0);bewegt(z1,t=>{z1.rotation.z=-1-t*.02});bewegt(z2,t=>{z2.rotation.z=-2-t*.24});
      [-1,1].forEach(s=>{box(.5,.5,.1,GO,s*2.05,17.2,2.55,S);box(.5,.5,.1,GO,s*2.05,13.8,2.55,S)});
      /* Glockengeschoss mit Öffnungen */
      for(let i=0;i<5;i++)box(.5,1.3,.1,0x3a342c,-1.6+i*.8,18.9,2.21,S);nlStumpf(S,.05,.55,.9,GO,0,21.4,1.75,3,0)});
    box(5,4.3,5,ST,0,15.5,0,T,true);box(5.3,.3,5.3,SD,0,13.3,0,T);box(5.4,.35,5.4,GO,0,17.75,0,T);box(4.4,2,4.4,ST,0,18.9,0,T,true);box(4.8,.25,4.8,GO,0,19.95,0,T);
    nlStumpf(T,1.1,3.2,2.4,DA,0,21.2,0,4,Math.PI/4,true);box(1.7,1.1,1.7,GO,0,22.8,0,T);box(1.5,.8,1.74,0x3a342c,0,22.8,0,T);nlStumpf(T,.06,1.35,3.2,DA,0,24.9,0,4,Math.PI/4,true);sph(.18,GO,0,26.6,0,T);box(.06,.8,.06,GO,0,26.9,0,T);
    [[-2.3,-2.3],[2.3,-2.3],[-2.3,2.3],[2.3,2.3]].forEach(p=>{nlStumpf(T,.02,.4,1.5,GO,p[0],18.7,p[1],4,Math.PI/4)});
    box(1.5,2.9,.2,0x5a3a22,0,1.6,2.55,T);box(1.9,.3,.3,ST,0,3.15,2.55,T);R.kasten(0,-4.6,5.2,5.2);
    /* Flügel des Parlaments rechts und links, niedrig mit Spitzen */
    [-1,1].forEach(s=>{const F=grp(s*3.85,0,-.2,T);box(2.6,4.6,2.8,ST,0,2.3,0,F,true);box(2.7,.2,2.9,SD,0,4.6,0,F);nlStumpf(F,.5,1.85,1.2,DA,0,5.25,0,4,Math.PI/4,true);[[-1.2,1.3],[1.2,1.3],[-1.2,-1.3],[1.2,-1.3]].forEach(p=>{box(.3,5.2,.3,ST,p[0],2.6,p[1],F);nlStumpf(F,.02,.26,1,GO,p[0],5.6,p[1],4,Math.PI/4)});[1.6,3.4].forEach(y=>{for(let i=0;i<3;i++){box(.46,1.1,2.9,0x3a4a5a,-.7+i*.7,y,0,F)}});R.kasten(s*3.85,-4.8,2.7,2.9)})}
  /* rote Telefonzelle und roter Briefkasten */
  {const Z=grp(5.4,0,.2,g);Z.rotation.y=-.5;const RO=0xd0202a;box(1.5,.2,1.5,RO,0,.1,0,Z);box(1.4,3,1.4,0x9ac0d0,0,1.65,0,Z);[[-.68,-.68],[.68,-.68],[-.68,.68],[.68,.68]].forEach(p=>box(.2,3.2,.2,RO,p[0],1.7,p[1],Z,true));[.9,1.5,2.1,2.7].forEach(y=>box(1.46,.07,1.46,RO,0,y,0,Z));[-.22,.22].forEach(x=>{box(.06,2.6,1.46,RO,x,1.7,0,Z);box(1.46,2.6,.06,RO,0,1.7,x,Z)});box(1.46,.6,1.46,RO,0,.45,0,Z);box(1.6,.45,1.6,RO,0,3.3,0,Z);box(1,.2,1.62,0xf6f2ea,0,3.3,0,Z);sph(.72,RO,0,3.5,0,Z,1.05,.45,1.05);R.kasten(5.4,.2,1.6,1.6,-.5)}
  {const p=grp(-5.6,0,.4,g);cyl(.42,2,0xd0202a,0,1,0,p,true);cyl(.46,.2,0x1a1a1e,0,.1,0,p);cyl(.5,.14,0xd0202a,0,2,0,p);sph(.46,0xd0202a,0,2.05,0,p,1,.4,1);box(.5,.1,.1,0x1a1a1e,0,1.6,.4,p);R.k(-5.6,.4,.55)}
  /* Reisende auf dem Platz */
  {const m=euR(R,-3.3,1.2,2.9,1,{koffer:1});const s=grp(0,-.8,0,m.al);m.al.rotation.x=-2.9;cyl(.03,1.7,0x3a3a3e,0,-.6,0,s);const k=cone(1.1,.5,0x2a4a9a,0,-1.5,0,s);k.rotation.x=Math.PI;sph(.06,0x3a3a3e,0,-1.8,0,s)}
  euR(R,-4.6,1.9,2.2,2,{karte:1});{const k=euR(R,-2.4,2.6,2.9,5,{s:1});armSchwung(k,'ar',2.7,.3,4,0)}
  {const p=euR(R,3.2,2.9,Math.PI,8,{});p.ar.rotation.x=p.al.rotation.x=-1.8;box(.4,.3,.2,0x2a2a2e,0,-.95,.15,p.ar)}
  euR(R,4.3,1.4,1.2,4,{});euR(R,5.2,2.4,-1.2,11,{koffer:3});
  /* Tauben, eine Taubenschar wird gefüttert */
  [[1.2,1.6],[.4,2.4],[1.8,.9],[-.6,1],[2.2,-.4]].forEach((p,i)=>{const q=R.P(p[0],p[1]);sitz(q[0],.12,q[1],i*1.9,2,1.5)});{const q=R.P(0,-4.6);flieger(q[0],q[1],6.5,15,1,.5,0x8a8a90,0x6a6a70);flieger(q[0],q[1],5.5,19,3.5,.42,0xc8c8cc,0x8a8a90)}
  /* Bus und Taxi fahren die Runde (Linksverkehr: im Uhrzeigersinn), gleich schnell, nie zusammen */
  {const B=nlBahn(R,nlOval(0,CZ,VX,VZ,110).reverse()),b=grp(0,0,0),t=grp(0,0,0);nlBus(b);nlTaxi(t);fahren(b,B,2.6,0);fahren(t,B,2.6,B.L*.5)}
  /* Rand: Platanen, Bänke, Laternen, Blumenbeete am Turm */
  [[-12.2,5.6,.9],[12.2,5.6,.9],[-13.2,-8.4,.9],[13,-8.6,.9],[-6.6,-13.6,.85],[6.6,-13.6,.85]].forEach(p=>{const q=R.P(p[0],p[1]);baum(q[0],q[1],0,p[2])});
  nlBank(R,-7.2,9.6,0,[9,10]);nlBank(R,7.2,9.6,0,[14]);
  [[-4.6,8.9],[4.6,8.9],[-7,-5.2],[7,-5.2]].forEach(p=>{const q=R.P(p[0],p[1]);mlaterne(q[0],q[1])});
  for(let i=0;i<16;i++){const x=i<8?-5+i*.36:2.5+(i-8)*.36;R.i('sph',x,.28,-1.1+(i%2)*.25,.24,.26,.24,0x3f8a3a);R.i('blm',x,.55,-1.1+(i%2)*.25,.18,.18,.18,[0xd8302a,0xf6f2ea,0x3a5ac8][i%3])}R.kasten(-3.7,-1,2.8,.5);R.kasten(3.8,-1,2.8,.5);
  nlFlaggeGB(R,8.6,11.3,5.4);
  deRand(R,46,12.9,14.6,(x,z)=>Math.hypot(x/(VX+2.4),(z-CZ)/(VZ+2.4))<1)}

/* Teekanne mit Tülle und Henkel */
function nlKanne(par,x,y,z,col,s){const g=grp(x,y,z,par);g.scale.setScalar(s||1);sph(.2,col,0,.18,0,g,1,.85,1);sph(.06,0xf2c230,0,.38,0,g);const t=cyl(.04,.26,col,.24,.22,0,g);t.rotation.z=-.8;box(.05,.22,.05,col,-.26,.2,0,g);box(.12,.05,.05,col,-.21,.31,0,g);return g}
function nlTasse(par,x,y,z,col){cyl(.14,.02,0xf6f2ea,x,y+.01,z,par);cyl(.08,.1,col||0xf6f2ea,x,y+.07,z,par);cyl(.06,.02,0x9a5a2a,x,y+.125,z,par)}
/* Etagere mit drei Tellern: Scones, Kuchenstücke, Beeren */
function nlEtagere(par,x,y,z,s){const g=grp(x,y,z,par);g.scale.setScalar(s||1);cyl(.03,1,0xd8b040,0,.5,0,g);sph(.06,0xd8b040,0,1.02,0,g);[[.42,.06],[.32,.4],[.22,.72]].forEach((p,j)=>{cyl(p[0],.03,0xf6f2ea,0,p[1],0,g);const n=6-j;for(let i=0;i<n;i++){const a=i/n*6.283,X=Math.cos(a)*p[0]*.68,Z=Math.sin(a)*p[0]*.68;if(j===0)cyl(.1,.12,0xd8a860,X,p[1]+.08,Z,g);else if(j===1){box(.13,.12,.13,i%2?0xf27aa0:0x6a3a22,X,p[1]+.08,Z,g);sph(.04,0xd8203a,X,p[1]+.16,Z,g)}else sph(.07,i%2?0xd8203a:0x4a3a8a,X,p[1]+.07,Z,g)}});return g}
/* Tisch mit Tischtuch und Tee (Höhe .95) */
function nlTeetisch(par,x,z,col,k){const g=grp(x,0,z,par);cyl(.1,.9,0x6a4a2a,0,.45,0,g);cyl(.45,.08,0x6a4a2a,0,.06,0,g);cyl(.82,.08,0xf8f4ec,0,.95,0,g,true);cyl(.5,.02,col,0,1,0,g);nlKanne(g,0,1,.22,[0x3a6ab0,0xe0708a,0x3a8a6a][k%3],1);nlTasse(g,-.45,1,-.1);nlTasse(g,.45,1,.1);cyl(.16,.02,0xf6f2ea,.1,1.01,-.4,g);cyl(.1,.1,0xd8a860,.1,1.07,-.4,g);return g}

/* ---------- Teestube: Backsteinhäuschen zum Hineingehen mit Kamin und Teetischen, Rosengarten mit Rosenbogen ---------- */
function ortTeestube(){const R=rahmen('Teestube'),g=R.g,ZI=0xa84e3a,ZD=0x8a3e2e,W=0xf6f2ea;
  R.sch(0,0,9.6,0x84b858,.09);box(3.2,.05,7.4,0xd0c0a0,0,.1,4.6,g);for(let i=0;i<12;i++)R.i('box',-.75+(i%2)*1.5,.13,1.6+i*.55,1.1,.03,.42,i%3?0xb8ac98:0xc8bca8,(i%5-2)*.06);R.sch(0,1,2.6,0xd0c0a0,.115);
  /* Haus: 9 breit, 6 tief, offen nach vorn (Mitte 5.6), Dach aus Schiefer, Schornstein */
  {const H=grp(0,0,-4.3,g);box(9,.1,6,0xb88a5a,0,.05,0,H);for(let i=0;i<8;i++)box(.04,.02,5.9,0x9a6e42,-4+i*1.14,.11,0,H);box(9,3.8,.3,ZI,0,1.9,-2.85,H,true);[-1,1].forEach(s=>{box(.3,3.8,6,ZI,s*4.35,1.9,0,H,true);box(1.5,3.8,.3,ZI,s*3.6,1.9,2.85,H,true);box(.14,3.8,.36,W,s*2.8,1.9,2.85,H);R.kasten(s*4.35,-4.3,.4,6);R.kasten(s*3.6,-1.45,1.6,.4)});R.kasten(0,-7.15,9,.4);
    for(let i=0;i<9;i++)for(let j=0;j<6;j++)if((i+j)%2===0){[-1,1].forEach(s=>R.i('box',s*4.52,.4+j*.62,-7+i*.66,.05,.16,.4,j%2?ZD:0xb86450));if(Math.abs(-4+i)>2.9)R.i('box',-4+i,.4+j*.62,-1.28,.4,.16,.05,ZD)}
    box(6,.5,.36,W,0,3.6,2.85,H);for(let i=0;i<10;i++)box(.56,.5,.1,i%2?W:0xe0708a,-2.52+i*.56,3.3,3.1,H);{const b=box(5.8,.08,1.1,0xe0708a,0,3.75,3.4,H,true);b.rotation.x=.35}
    /* Dach: Giebel links und rechts, Schieferplatten */
    for(let i=0;i<6;i++)box(8.9,.4,6*(1-(i+.6)/6),ZI,0,4+i*.4,0,H);[-1,1].forEach(s=>{const r=box(9.9,.22,4.2,0x4a5260,0,5.15,s*1.72,H,true);r.rotation.x=s*.73;for(let i=0;i<4;i++){const q=box(9.94,.05,.1,0x3a424e,0,6.2-i*.75+.14,s*(.55+i*.84),H);q.rotation.x=s*.73}});box(10,.2,.4,0x3a424e,0,6.62,0,H);
    box(1,3.4,1,ZD,-3.3,6,-1.9,H,true);box(1.2,.2,1.2,W,-3.3,7.7,-1.9,H);[-.25,.25].forEach(x=>cyl(.16,.5,0xc8603a,-3.3+x,8,-1.9,H));rauch(H,-3.3,8.3,-1.9);
    /* Fenster mit Gittern, Efeu und Blumenkästen */
    [-1,1].forEach(s=>{[-1.3,1].forEach(z=>{box(.4,1.3,1.2,W,s*4.35,2.1,z,H);box(.44,1.1,1,0xbfe0ec,s*4.35,2.1,z,H);box(.48,.06,1,W,s*4.35,2.1,z,H);box(.48,1.1,.06,W,s*4.35,2.1,z,H);box(.4,.26,1.3,0x8a5a32,s*4.72,1.3,z,H)});for(let i=0;i<5;i++)R.i('blm',s*4.75,1.52,-5.6+(i-2)*.25,.16,.16,.16,BLF[i]);for(let i=0;i<5;i++)R.i('blm',s*4.75,1.52,-3.3+(i-2)*.25,.16,.16,.16,BLF[(i+2)%6]);for(let i=0;i<16;i++)R.i('sph',s*(3+((i*7)%10)*.14),.4+i*.21,-1.22,.3,.24,.12,i%3?0x3a7a34:0x4a8a3e)});
    /* Kamin mit Feuer, Kaminsims mit Uhr und Tellern */
    {const K=grp(-2.9,0,-2.35,H);box(2.2,2.2,.8,0xc8b8a0,0,1.1,0,K,true);box(1.3,1.3,.5,0x2a2422,0,.75,.2,K);box(2.5,.16,1,0x6a4a2a,0,2.25,.05,K);box(1.5,1.3,.5,ZD,0,3,-.1,K);[-.3,.3].forEach(x=>{const l=cyl(.09,1,0x6a4a2a,x*.5,.22,.4,K);l.rotation.z=Math.PI/2});const f=grp(0,.2,.42,K);cone(.3,.8,0xf08a2a,0,.4,0,f);cone(.18,.6,0xf2c230,.12,.3,.06,f);cone(.16,.5,0xf2c230,-.2,.25,.04,f);bewegt(f,t=>{f.scale.y=1+Math.sin(t*9)*.16;f.scale.x=1+Math.sin(t*7+1)*.08});
      box(.4,.5,.2,0x8a5a32,0,2.6,.1,K);nlRund(K,.15,.04,W,0,2.62,.22);[-.8,.8].forEach(x=>nlRund(K,.2,.04,x>0?0x3a6ab0:0xe0708a,x,2.56,.1));R.kasten(-2.9,-6.65,2.3,1)}
    /* Theke mit Kuchen hinten rechts, Regal mit Kannen */
    {const T=grp(2.2,0,-1.5,H);box(3.4,1.05,.8,0x3a6a5a,0,.52,0,T,true);box(3.6,.1,1,0xb8844a,0,1.1,0,T);nlEtagere(T,-.9,1.15,0,1);deTorte(T,.2,1.15,0,.75);nlKanne(T,1.1,1.15,0,0x3a6ab0,1.4);nlDampf(T,1.4,1.65,0,1);R.kasten(2.2,-5.8,3.6,1);[2.1,2.8].forEach((y,j)=>{box(3.4,.08,.4,0x6a4a2a,0,y,-1.1,T);for(let i=0;i<5;i++)if((i+j)%2)nlTasse(T,-1.4+i*.7,y+.04,-1.1,0xe0708a);else nlKanne(T,-1.4+i*.7,y+.04,-1.1,[0x3a8a6a,0xf2c230,0x3a6ab0][i%3],.8)})}
    /* Ohrensessel mit Katze vor dem Kamin */
    {const S=grp(-3.3,0,.2,H);S.rotation.y=Math.PI*.8;box(1.4,.5,1.2,0x3a6a8a,0,.35,0,S,true);box(1.4,1.4,.3,0x3a6a8a,0,1.2,-.5,S,true);[-1,1].forEach(s=>box(.25,.85,1.2,0x2a5a7a,s*.65,.6,0,S));const k=katzeM(S,0xe8a050);k.position.set(-.1,.6,.1);k.rotation.y=-.9;k.scale.setScalar(1.15);leben(k);R.k(-3.3,-4.1,.95)}
    box(2.6,.03,2,0xb8343a,-2.3,.125,-.9,H);box(2.2,.03,1.6,0xe8c890,-2.3,.14,-.9,H)}
  /* Wirt hinter der Theke, Gäste an zwei Tischen drinnen */
  {const m=euR(R,2,-6.5,0,7,{schuerze:1});armSchwung(m,'ar',1.2,.2,2,0)}
  nlTeetisch(g,2.9,-3,0xe0708a,0);R.k(2.9,-3,.8);{const a=nlSitz(R,1.55,-3,Math.PI/2,5,{},0x6a4a2a);armSchwung(a,'ar',1.35,.3,1.4,0);nlSitz(R,2.9,-4.4,0,2,{st:'kurz',hut:'hut',hutf:0xe0a0b8},0x6a4a2a)}
  /* Garten: Teetisch draußen mit Sonnenschirm, Familie */
  nlTeetisch(g,5.6,2.4,0x3a6ab0,1);R.k(5.6,2.4,.8);nlDampf(g,5.85,1.45,2.62,.8);{const s=grp(5.6,0,2.4,g);cyl(.05,3.6,W,0,1.8,0,s);nlStumpf(s,.1,2,.8,0xe0708a,0,3.8,0,8,0,true);nlStumpf(s,.3,2.02,.14,W,0,3.42,0,8,0)}
  {const a=nlSitz(R,4.2,2.4,Math.PI/2,3,{},W);armSchwung(a,'ar',1.3,.3,1.6,1);nlSitz(R,7,2.4,-Math.PI/2,10,{},W);nlSitz(R,5.6,3.8,Math.PI,9,{s:1},W)}
  /* Rosenbogen am Eingang, Rosenbeete, Lattenzaun, Vogelbad, Gärtnerin mit Gießkanne */
  {const B=grp(0,0,8,g);[-1,1].forEach(s=>{[-.4,.4].forEach(z=>box(.14,3.6,.14,W,s*2.5,1.8,z,B));R.k(s*2.5,8,.5)});for(let i=0;i<9;i++){const a=i/8*Math.PI,x=Math.cos(a)*2.5,y=3.5+Math.sin(a)*1.3;const b=box(.14,1.1,.95,W,x,y,0,B);b.rotation.z=a;R.i('sph',x,y+.15,8.1,.5,.36,.5,0x3a7a34);for(let k=0;k<3;k++)R.i('blm',x+(k-1)*.28,y+.4,8+(k%2?.45:-.4),.19,.19,.19,[0xe0304a,0xf27aa0,0xffffff][(i+k)%3])}for(let i=0;i<14;i++)[-1,1].forEach(s=>{R.i('sph',s*2.5,.3+i*.24,8+(i%2-.5)*.5,.34,.24,.34,0x3a7a34);if(i%2)R.i('blm',s*2.35,.4+i*.24,8.35,.17,.17,.17,[0xe0304a,0xf27aa0,0xffffff][i%3])})}
  [[-4,3.2],[-6,2.2],[-7.6,.4],[-4.2,5.6],[-6.4,4.6],[4.4,6.2],[6.4,5.4],[7.9,-.6]].forEach((p,i)=>{const q=R.P(p[0],p[1]);rosenbusch(q[0],q[1],.95,[0xe0304a,0xf27aa0,0xffffff,0xf2c030][i%4]);R.k(p[0],p[1],.8)});
  for(let i=0;i<40;i++){const a=.42+i*.1385;if(a>5.87)break;const x=Math.sin(a)*9.3,z=Math.cos(a)*9.3;if(z<-5.4)continue;R.i('box',x,.6,z,.2,1.1,.07,W,a);R.i('con',x,1.25,z,.13,.22,.08,W,a)}
  [1,-1].forEach(s=>{let v=null;for(let i=0;i<=9;i++){const a=.42+i*.19,x=s*Math.sin(a)*9.3,z=Math.cos(a)*9.3;if(v){R.linie(v[0],v[1],x,z,.15);const m=[(v[0]+x)/2,(v[1]+z)/2],L=Math.hypot(x-v[0],z-v[1]);[.4,.85].forEach(y=>{const b=box(L,.09,.06,W,m[0],y,m[1],g);b.rotation.y=Math.atan2(-(z-v[1]),x-v[0])})}v=[x,z]}});
  {const v=grp(-2.9,0,1.4,g);cyl(.14,.9,0xc8c0b0,0,.45,0,v);cyl(.6,.14,0xc8c0b0,0,.95,0,v,true);cyl(.5,.03,0x7ac0e0,0,1.03,0,v);R.k(-2.9,1.4,.6);const q=R.P(-2.6,1.2);sitz(q[0],1.02,q[1],1,1,1.4)}
  {const m=euR(R,-5.2,6.6,2.8,14,{st:'kurz',hut:'hut',hutf:0xe8c860,schuerze:1});const k=grp(0,-.85,.2,m.ar);cyl(.22,.36,0x6a9ab0,0,-.1,0,k);const t=cyl(.04,.55,0x6a9ab0,0,0,.36,k);t.rotation.x=1;armSchwung(m,'ar',1,.18,1.4,0)}
  [[-8,-4.4,.8],[7.8,-5,.8]].forEach(p=>{const q=R.P(p[0],p[1]);baum(q[0],q[1],0,p[2])});
  {const q=R.P(-5,3.6);falter(q[0],q[1],2,1.6,0,0xffffff);const r=R.P(5,5.6);biene(r[0],r[1],1.6,1.4,1,false)}
  deRand(R,34,9.5,10.2)}

/* ---------- Leuchtturm an der Kreideküste: rot-weißer Turm mit drehendem Licht, weiße Felsen am Kanal, Schafwiese, Fernrohr ---------- */
let NL_LICHT=null;
function ortLeuchtturm(){const R=rahmen('Leuchtturm an der Kreideküste'),g=R.g,W=0xf6f4ee,RO=0xd0282e;
  const land=(x,z,r)=>{const p=R.P(x,z);return !imSee(p[0],p[1],r==null?.6:r)};
  R.sch(0,0,10.8,0x8cc05a,.09);box(2.6,.05,7,0xe8e0cc,0,.1,4.4,g);{const w=box(6,.05,1.8,0xe8e0cc,2.2,.115,.6,g);w.rotation.y=.35}
  /* Leuchtturm */
  {const T=grp(4.6,0,-2.8,g);nlStumpf(T,2.7,2.9,.5,0xc8c4bc,0,.25,0,12,0);for(let i=0;i<6;i++){const a=2.25-i*.16,b=2.25-(i+1)*.16;nlStumpf(T,b,a,2,i%2?RO:W,0,1.5+i*2,0,12,0,true)}
    nlStumpf(T,1.95,1.5,.4,0x3a3a42,0,12.7,0,12,0);nlRing(T,1.85,.05,W,0,13.8,0,true,12);nlRing(T,1.85,.04,W,0,13.35,0,true,12);for(let i=0;i<12;i++){const a=i/12*6.283;box(.07,.95,.07,W,Math.cos(a)*1.85,13.35,Math.sin(a)*1.85,T)}
    nlStumpf(T,.95,.95,1.8,0xffe9a0,0,13.8,0,8,0);for(let i=0;i<8;i++){const a=i/8*6.283;box(.1,1.8,.1,0x3a3a42,Math.cos(a)*1,13.8,Math.sin(a)*1,T)}nlStumpf(T,.15,1.35,1.1,RO,0,15.2,0,12,0,true);sph(.2,0xd8b040,0,15.85,0,T);
    box(1.3,2.9,.4,W,0,1.9,2.1,T);box(1.05,2.7,.46,0x2a4a7a,0,1.8,2.1,T);box(1.6,.5,.8,0xc8c4bc,0,.25,2.5,T);[[5.5,1.75],[8.5,1.5],[10.8,1.32]].forEach(p=>{box(.55,.9,.3,0x3a4a5a,0,p[0],p[1],T);box(.7,.1,.4,W,0,p[0]-.5,p[1],T)});
    /* Lichtkegel */
    NL_LICHT=NL_LICHT||new THREE.MeshBasicMaterial({color:0xfff2b0,transparent:true,opacity:.34,depthWrite:false,side:THREE.DoubleSide});const L=grp(0,13.8,0,T),q=new THREE.CylinderGeometry(1.5,.35,9,10,1,true);[-1,1].forEach(s=>{const m=new THREE.Mesh(q,NL_LICHT);m.position.x=s*5.2;m.rotation.z=-s*Math.PI/2;L.add(m)});bewegt(L,t=>{L.rotation.y=t*.6});R.k(4.6,-2.8,2.75)}
  /* Häuschen der Wärterin */
  {const H=grp(-5.8,0,-1.6,g);H.rotation.y=.7;box(4,2.9,3,W,0,1.45,0,H,true);giebel(H,4,3,2.9,0x4a5a68,W);box(1,2.5,.1,RO,-.9,1.25,1.54,H);box(1,1,.1,0x3a6ab0,.8,1.7,1.53,H);box(.8,.8,.12,0xbfe0ec,.8,1.7,1.54,H);box(.06,.8,.14,W,.8,1.7,1.54,H);box(1.1,.25,.3,0x8a5a32,.8,1.05,1.65,H);for(let i=0;i<4;i++)sph(.14,BLF[i],.45+i*.24,1.25,1.66,H);box(.6,1.4,.6,0xa85a3e,1.2,4.2,-.3,H);R.kasten(-5.8,-1.6,4.1,3.1,.7);rauch(H,1.2,4.9,-.3)}
  /* Kreidefelsen: Wellen aus weißen Klippen zum Meer hin, in der Mitte niedrig (Ausblick) */
  const K=[[-10.2,-5.6,1.9,2.8],[-8.6,-7.6,2,3.6],[-6.4,-8.9,1.9,2.7],[-4.4,-10.2,1.6,1.5],[-2.2,-10.7,1.6,.95],[.2,-11,1.6,.9],[2.4,-10.6,1.7,1.7],[4.8,-9.6,2,2.9],[7.2,-8.4,2.1,4],[9.2,-6.4,1.9,3.1],[10.4,-4.2,1.5,2]];
  K.forEach((k,i)=>{if(!land(k[0],k[1],k[2]))return;const c=grp(k[0],0,k[1],g),n=K[Math.min(K.length-1,i+1)],v=K[Math.max(0,i-1)];c.rotation.y=Math.atan2(-(n[1]-v[1]),n[0]-v[0]);c.scale.x=1.3;nlStumpf(c,k[2]*.86,k[2]*1.08,k[3],0xf8f6f0,0,k[3]/2,0,7,0,true);nlStumpf(c,k[2]*.98,k[2]*1.02,.14,0xd8d4c8,0,k[3]*.55,0,7,0);nlStumpf(c,k[2]*.74,k[2]*.87,.16,0x86bc56,0,k[3]+.07,0,7,0);for(let j=0;j<3;j++)R.i('con',k[0]+(j-1)*.6,k[3]+.35,k[1]+(j%2)*.5-.2,.09,.45,.09,0x5aa040);if(k[3]>2)nlStumpf(c,k[2]*1.04,k[2]*1.08,.1,0xe0dcd0,0,k[3]*.26,0,7,0);R.k(k[0],k[1],k[2]*1.02)});
  /* Brocken am Fuß der Felsen bis ans Wasser */
  for(let i=0;i<44;i++){const a=Math.PI*(1.06+i/44*.88),q=12.6+((i*7)%10)*.28,x=Math.cos(a)*q,z=Math.sin(a)*q;if(land(x,z,.3)&&z>-18)R.i('sph',x,.2,z,.5+(i%4)*.14,.36+(i%3)*.14,.45,i%3?0xf4f2ea:0xe0dcd0,i)}
  /* Trockenmauer um die Schafwiese, Schafe und ein Lamm */
  [[-9.6,2,-8,5.8],[-8,5.8,-3.6,8.6]].forEach(p=>{const L=Math.hypot(p[2]-p[0],p[3]-p[1]),n=Math.round(L/.6);for(let i=0;i<=n;i++){const x=p[0]+(p[2]-p[0])*i/n,z=p[1]+(p[3]-p[1])*i/n;R.i('sph',x,.28,z,.42,.34,.36,i%2?0xb8b4a8:0xa8a498,i);R.i('sph',x+.15,.72,z,.36,.26,.32,i%2?0xa09c90:0xc4c0b4,i)}R.linie(p[0],p[1],p[2],p[3],.35)});
  euTier(R,wkSchafM,-6.6,3.4,.6,1.25,.9);euTier(R,wkSchafM,-4.4,5.4,2.4,1.2,.9);euTier(R,wkSchafM,-3.6,3.2,-1.2,.75,.6);euTier(R,wkSchafM,7.6,3.2,2.6,1.2,.9);
  /* Wärterin winkt mit Laterne, Kind am Fernrohr, Vogelbeobachter */
  {const m=euR(R,2.2,-.2,.1,2,{j:0x2a4a7a,st:'kurz',hut:'muetze',hutf:0x2a3a5a});armSchwung(m,'al',2.6,.35,3.4,0);const l=grp(0,-.95,0,m.ar);box(.3,.4,.3,0x3a3a42,0,-.2,0,l);box(.24,.28,.32,0xffe9a0,0,-.2,0,l)}
  {const F=grp(-1.4,0,-7.6,g);[0,2.1,4.2].forEach(a=>{const b=cyl(.05,1.7,0x6a4a2a,Math.cos(a)*.3,.8,Math.sin(a)*.3,F);b.rotation.set(-Math.sin(a)*.35,0,Math.cos(a)*.35)});const r=grp(0,1.75,0,F);const a=cyl(.16,.9,0xd8b040,0,0,-.35,r);a.rotation.x=Math.PI/2;const b=cyl(.12,.7,0x8a5a32,0,0,.4,r);b.rotation.x=Math.PI/2;bewegt(r,t=>{r.rotation.y=Math.sin(t*.4)*.35});R.k(-1.4,-7.6,.5);const k=euR(R,-1.4,-6.2,Math.PI,5,{s:1});k.ar.rotation.x=-1.3;const v=euR(R,.6,-6.8,2.9,4,{});v.ar.rotation.x=v.al.rotation.x=-2;box(.5,.22,.3,0x2a2a2e,.35,-.85,.1,v.al)}
  /* Wanderfamilie geht eine Runde am Turm vorbei */
  {const P=[[-1.4,5.6],[-1.9,1.6],[-2.2,-3],[-.6,-4.6],[.6,-3],[1,2.4],[1.2,5.6],[0,6.8]],w=(ph,i,o)=>{const q=grp(0,0,0);const m=euFig(0,0,Math.PI/2,heuteO(i,o),q);const B=nlBahn(R,P);q.userData.anim=t=>{const s=Math.sin(t*4.4+ph)*.55;m.bl.rotation.x=s;m.br.rotation.x=-s};fahren(q,B,1.25,ph)};w(4.2,3,{ruck:0xd8602a,st:'kurz',hut:'hut',hutf:0xd8b870});w(2.1,1,{ruck:0x2a68b8,s:1});w(0,8,{ruck:0x3a9a5a})}
  /* Möwen: auf Felsen und Dach, zwei fliegen */
  [[-8.6,-7.6,3.95,.6],[7.2,-8.4,4.35,2.2],[2.4,-10.6,2.05,1.2]].forEach(p=>{const q=R.P(p[0],p[1]);const v=vogelM(scene,0xf6f6f4,0x9aa0a6,2.2);v.position.set(q[0],p[2],q[1]);v.rotation.y=p[3]});
  {const q=R.P(0,-9);flieger(q[0],q[1],8,8.5,0,.42,0xf6f6f4,0x9aa0a6);flieger(q[0],q[1],6,10.5,2.5,-.36,0xf6f6f4,0x9aa0a6)}
  nlBank(R,5.6,5.4,Math.PI*.9,[12,15]);
  /* Boje, Anker und Taue vor dem Häuschen, Grasnelken am Rand */
  {const a=grp(-2.6,0,-.1,g);a.rotation.y=.4;box(.16,1.9,.16,0x4a5058,0,.95,0,a);box(1,.14,.14,0x4a5058,0,1.6,0,a);nlRing(a,.2,.05,0x4a5058,0,2.05,0,false,10);[-1,1].forEach(s=>{const b=box(.16,.9,.16,0x4a5058,s*.4,.35,0,a);b.rotation.z=-s*1});R.k(-2.6,-.1,.6)}
  [[-8.2,.6],[-7.6,1.2]].forEach((p,i)=>{cyl(.35,.7,i?0xf2c230:RO,p[0],.35,p[1],g,true);cone(.35,.5,W,p[0],.95,p[1],g);R.k(p[0],p[1],.4)});
  for(let i=0;i<60;i++){const a=i*2.4,q=2.8+((i*13)%80)/10,x=Math.cos(a)*q,z=Math.sin(a)*q;if(Math.abs(x)<1.8&&z>0||!land(x,z)||Math.hypot(x-4.6,z+2.8)<3.2||Math.hypot(x+5.8,z+1.6)<3)continue;if(i%2){R.i('con',x,.25,z,.1,.5,.1,0x5aa040)}else{R.i('blm',x,.34,z,.14,.12,.14,i%4?0xf27aa0:0xf6f2ea);R.i('cyl',x,.17,z,.025,.34,.025,0x3f9a46)}}
  deRand(R,30,9.8,11,(x,z)=>z<-3)}

/* ---------- Fähre über den Ärmelkanal: weiß-blaues Schiff mit Leuten, fährt vor der Kreideküste hin und her (freies Stück zwischen Meer und Rheinmündung) ---------- */
function nlFaehre(){const S=WL[0].s.filter(p=>p[0]>-200&&p[0]<-155);if(S.length<8)return;const w=grp(0,0,0),f=grp(0,0,0,w),W=0xf6f6f2,B=0x2458a8;
  nlRumpf(f,11,3.7,.6,B,-.05,.85).castShadow=true;nlRumpf(f,11.2,3.8,.75,W,.5,.85).castShadow=true;nlRumpf(f,11.22,3.84,.14,0xf2c230,.5,.85);nlRumpf(f,10.6,3.4,.05,0xb8a080,1.22,.85);
  box(5.4,1.5,2.8,W,-1.4,1.95,0,f,true);for(let i=0;i<6;i++)box(.62,.62,2.86,0x2a4a68,-3.5+i*.85,2.1,0,f);box(5.8,.12,3.3,B,-1.4,2.75,0,f);
  box(1.5,1.2,2.2,W,.7,3.4,0,f,true);box(1.56,.5,2.26,0x2a4a68,.75,3.6,0,f);box(1.8,.12,2.5,B,.7,4.05,0,f);cyl(.5,1.4,B,-2.9,3.5,0,f,true);cyl(.52,.3,W,-2.9,3.8,0,f);cyl(.42,.1,0x2a2a2e,-2.9,4.22,0,f);
  [-1,1].forEach(s=>{box(4.2,.06,.06,W,-2,3.4,s*1.6,f);for(let i=0;i<5;i++)box(.06,.65,.06,W,-4+i*1,3.1,s*1.6,f);nlRund(f,.26,.1,0xe8862a,-.3,2,s*1.46);box(1.8,.06,.06,W,2.5,1.95,s*1.55,f);[1.7,2.5,3.3].forEach(x=>box(.06,.7,.06,W,x,1.6,s*1.55,f))});
  {const h=grp(-5,1.2,0,f);cyl(.04,1.8,0xd8dce0,0,.9,0,h);const t=grp(0,1.5,0,h);t.rotation.y=Math.PI;euTuch(t,'eu',1,.6);bewegt(t,q=>{t.rotation.y=Math.PI+Math.sin(q*2)*.3})}
  [[2.4,.8,1.57,4,1.25],[2.2,-.8,1.9,7,1.25],[3.4,0,1.57,1,1.25],[-1,.9,.3,9,2.8],[-1.3,-.9,2.9,12,2.8],[-4.2,.6,-.6,3,2.8]].forEach((p,i)=>{const m=mfig(p[0],p[1],p[2],heuteO(p[3],{s:i===2||i===4?.8:1.05,y:p[4]}),f);if(i===2||i===3)armSchwung(m,'ar',2.6,.35,4,i)});
  /* Schaum am Heck und am Bug */
  const a=grp(-5.9,.1,0,w);[-.9,0,.9].forEach((z,i)=>sph(.5,0xf2f8fa,-.2-(i===1?.6:0),0,z,a,1.5,.25,.8));bewegt(a,t=>{a.scale.x=1+Math.sin(t*5)*.25});[-1,1].forEach(s=>{const b=box(1.6,.08,.22,0xf2f8fa,4.5,.1,s*1.1,f);b.rotation.y=s*.5});
  f.userData.keep=1;w.userData.anim=t=>{f.rotation.x=Math.sin(t*.9)*.02;f.position.y=Math.sin(t*1.1)*.05};fahren(w,pendel(S,2.8),2.4,0)}

function etappeNL(){[ortTulpen,ortGrachten,ortHolzschuh,ortBigBen,ortTeestube,ortLeuchtturm,nlFaehre].forEach(f=>{try{f()}catch(e){console.error('Fehler in '+f.name+':',e)}})}
/* ---------- Teil ost.js ---------- */
/* ==================== Gebiet Mittel- und Osteuropa (5 Orte, Kürzel os) ==================== */
/* Lokale Koordinaten je Ort: +z zeigt zum Stichweg (Eingang). Der Streifen |x|<2.5 vom Eingang bis etwa zur Mitte bleibt frei. */
const OS_GEO={};
/* Fahne mit Wappen-Zusatz: Tschechien blauer Keil, Kroatien rot-weißes Schachbrett */
function osFahne(R,x,z,land,h){return euFahne(...R.P(x,z),land,h)}
/* halbe Kugel (Kuppel) und halber Ring (Bogenrippe) mit Radius 1 */
function osKuppel(par,r,h,col,x,y,z){OS_GEO.k=OS_GEO.k||new THREE.SphereGeometry(1,18,6,0,Math.PI*2,0,Math.PI/2);return mesh(OS_GEO.k,col,x,y,z,r,h,r,par,true)}
function osRippen(par,n,r,h,col,x,y,z){OS_GEO.r=OS_GEO.r||new THREE.TorusGeometry(1.012,.018,4,14,Math.PI);for(let i=0;i<n;i++)mesh(OS_GEO.r,col,x,y,z,r,h,r,par).rotation.y=i/n*Math.PI}
/* Wandstück mit Rundbogen-Öffnung: Breite W, Höhe H, Öffnung w, Kämpferhöhe hs (darüber Halbkreis), Dicke t; Mitte unten bei (x,y,z) */
function osBogen(par,x,y,z,W,H,w,hs,t,col,rot){const k=[W,H,w,hs,t].join('|');if(!OS_GEO[k]){const s=new THREE.Shape(),r=w/2;s.moveTo(-W/2,0);s.lineTo(-r,0);s.lineTo(-r,hs);for(let i=1;i<=10;i++){const a=Math.PI-i/10*Math.PI;s.lineTo(Math.cos(a)*r,hs+Math.sin(a)*r)}s.lineTo(r,0);s.lineTo(W/2,0);s.lineTo(W/2,H);s.lineTo(-W/2,H);s.lineTo(-W/2,0);
    const q=new THREE.ExtrudeGeometry(s,{depth:t,bevelEnabled:false});q.translate(0,0,-t/2);q.deleteAttribute('uv');OS_GEO[k]=q}
  const m=new THREE.Mesh(OS_GEO[k],mat(col));m.position.set(x,y,z);m.rotation.y=rot||0;m.castShadow=true;par.add(m);return m}
/* bewegter Arm (ein Zeichenaufruf); erst aufrufen, wenn alles in der Hand ist */
function osArm(m,arm,fn){const A=m[arm];A.traverse(o=>{if(o.isMesh)o.castShadow=false});bewegt(A,t=>fn(t,A))}
/* Tier oder Figur stillstellen (zählt dann nicht als bewegt) */
function osStill(t){const an=t.userData.anim;if(an){let b=0,m=-1;const x=new THREE.Box3();for(let i=0;i<20;i++){an(i);x.setFromObject(t);if(x.max.y>m){m=x.max.y;b=i}}an(b)}t.traverse(o=>{delete o.userData.anim;delete o.userData.frei});return t}
/* sitzende Figur mit gebeugten Knien; h = Höhe der Sitzfläche */
function osSitz(par,x,z,rot,i,h,o){const oo=heuteO(i,Object.assign({sitzt:1},o||{})),s=oo.s;oo.y=h-.1;const m=euFig(x,z,rot,oo,par),d=Math.min(.75,(h+.08)/s+.04);
  [m.bl,m.br].forEach(b=>{b.rotation.x=-Math.PI/2;const l=b.children[0],f=b.children[1];l.scale.y=.5;l.position.y=-.25;f.scale.set(.3,.46,.2);f.position.set(0,-.56,-(d-.1));const u=cyl(.12,d-.1,oo.h,0,-.48,-(d-.1)/2,b);u.rotation.x=Math.PI/2});return m}
/* Bank im Ort mit Leuten: L = Liste von [Versatz, Nummer, Optionen] */
function osBank(R,x,z,rot,L){const q=R.P(x,z);mbank(q[0],q[1],rot+R.ry);return (L||[]).map(l=>osSitz(R.g,x+Math.cos(rot)*l[0]+Math.sin(rot)*.08,z-Math.sin(rot)*l[0]+Math.cos(rot)*.08,rot,l[1],.67,l[2]))}
/* Haus mit Dachfirst quer, hoher Tür, Fenstern mit Läden; o: wand, dach, tuer, laden, winkel, blumen, kamin */
function osHaus(par,x,z,rot,w,d,h,o){o=o||{};const g=grp(x,0,z,par);g.rotation.y=rot||0;const wa=o.wand||0xeadfc6;
  box(w,h,d,wa,0,h/2,0,g,true);box(w+.16,.4,d+.16,dk(wa,.75),0,.2,0,g);giebel(g,w,d,h,o.dach||0xc0482e,wa,o.winkel||.6);
  const tx=o.tuerX==null?0:o.tuerX;box(1.6,2.9,.1,dk(wa,.8),tx,1.45,d/2+.04,g);box(1.3,2.7,.12,o.tuer||0x7a4a2a,tx,1.35,d/2+.08,g);sph(.07,0xe8c050,tx+.45,1.3,d/2+.17,g);
  const nf=Math.max(2,Math.round(w/1.7)),rf=h>5?[1.9,4.3]:[1.9];rf.forEach((fy,k)=>{for(let i=0;i<nf;i++){const fx=-w/2+(i+.5)*w/nf;if(!k&&Math.abs(fx-tx)<1.2)continue;box(.8,1.1,.1,0xf6f2e6,fx,fy,d/2+.03,g);box(.64,.94,.12,0xa8d0e4,fx,fy,d/2+.05,g);box(.05,.94,.14,0xf6f2e6,fx,fy,d/2+.06,g);
    if(o.laden)[-.58,.58].forEach(q=>box(.32,1.1,.08,o.laden,fx+q,fy,d/2+.06,g));if(o.blumen){box(1,.2,.28,0x8a5a32,fx,fy-.68,d/2+.18,g);[-.3,0,.3].forEach((q,j)=>sph(.14,[0xd8302a,0xf27aa0,0xd8302a][j],fx+q,fy-.52,d/2+.2,g))}}});
  const FE=(x,y,z,quer)=>{box(quer?.1:.76,1.06,quer?.76:.1,0xf6f2e6,x,y,z,g);box(quer?.13:.6,.9,quer?.6:.13,0xa8d0e4,x,y,z,g);if(o.laden)[-.54,.54].forEach(q=>box(quer?.09:.28,1.06,quer?.28:.09,o.laden,quer?x:x+q,y,quer?z+q:z,g))};rf.forEach(fy=>{for(let i=0;i<nf;i++)FE(-w/2+(i+.5)*w/nf,fy,-d/2-.04);[-1,1].forEach(q=>FE(q*(w/2+.04),fy,0,true))});
  if(o.kamin){box(.6,1.4,.6,dk(wa,.7),w*.28,h+d*.28,-d*.15,g,true)}return g}
/* schmales Stadthaus mit Treppengiebel zur Platzseite */
function osStadthaus(par,x,z,rot,w,d,h,wa,o){o=o||{};const g=grp(x,0,z,par);g.rotation.y=rot||0;const dk2=o.zier||0xf6f0e0,hh=w/2*.9,L=Math.hypot(w/2,hh)+.2;
  box(w,h,d,wa,0,h/2,0,g,true);box(w+.12,.45,d+.12,dk(wa,.7),0,.22,0,g);
  [-1,1].forEach(s=>{const r=box(L,.2,d-.3,o.dach||0xb04a34,s*w/4,h+hh/2+.05,-.15,g,true);r.rotation.z=-s*Math.atan2(hh,w/2)});
  [[1,.5],[.76,.62],[.52,.62],[.28,.6]].reduce((y,q,i)=>{box(w*q[0]+.1,q[1],.4,wa,0,y+q[1]/2,d/2-.18,g,true);box(w*q[0]+.26,.12,.5,dk2,0,y+q[1],d/2-.18,g);return y+q[1]},h);
  [[.98,.5],[.7,.5],[.4,.5]].forEach((q,i)=>box(w*q[0],q[1],.3,wa,0,h+.25+i*.5,-d/2+.16,g));sph(.18,0xe8c050,0,h+2.5,d/2-.18,g);
  box(1.5,2.9,.12,dk2,0,1.45,d/2+.02,g);box(1.2,2.7,.14,o.tuer||0x5a3a22,0,1.35,d/2+.05,g);sph(.07,0xe8c050,.4,1.3,d/2+.15,g);
  const n=w>3.4?3:2;for(let fy=4;fy<h-.4;fy+=1.9)for(let i=0;i<n;i++){const fx=-w/2+(i+.5)*w/n;box(.78,1.2,.1,dk2,fx,fy,d/2+.03,g);box(.58,1,.12,0x9ac0d8,fx,fy,d/2+.05,g)}
  box(w+.1,.14,.2,dk2,0,3.1,d/2+.05,g);
  /* Fenster auch hinten und an den Seiten */
  for(let fy=1.9;fy<h-.4;fy+=1.95){for(let i=0;i<n;i++){const fx=-w/2+(i+.5)*w/n;box(.74,1.15,.1,dk2,fx,fy,-d/2-.03,g);box(.56,.97,.12,0x9ac0d8,fx,fy,-d/2-.05,g)}[-1,1].forEach(q=>[-.25,.25].forEach(u=>{box(.1,1.15,.74,dk2,q*(w/2+.03),fy,u*d,g);box(.12,.97,.56,0x9ac0d8,q*(w/2+.05),fy,u*d,g)}))}return g}
/* Dampf: helle durchscheinende Wölkchen steigen auf */
let OS_DAMPF=null;
function osDampf(par,x,y,z,n,br,ph){OS_DAMPF=OS_DAMPF||new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.3,depthWrite:false});for(let i=0;i<n;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(1,8,5),OS_DAMPF);par.add(m);const q=i*2.39+(ph||0),px=x+Math.cos(q)*br,pz=z+Math.sin(q)*br*.45;
  bewegt(m,t=>{const f=(t*.16+i/n)%1,s=Math.sin(f*Math.PI);m.position.set(px+f*.8,y+f*2.2,pz);m.scale.set(.15+s*.9,.1+s*.45,.15+s*.7)})}}
/* Marktstand: Theke, vier Pfosten, gestreiftes Dach (Vorderseite +z) */
function osStand(R,x,z,rot,w,f1,f2,holz){const g=grp(x,0,z,R.g),H=holz||0x9a6a3a;g.rotation.y=rot;box(w,1,1.1,H,0,.5,0,g,true);box(w+.2,.08,1.3,dk(H,1.15),0,1.04,0,g);for(let i=0;i<w/.6-1;i++)box(.06,.9,.06,dk(H,.75),-w/2+.6+i*.6,.5,.56,g);
  [-1,1].forEach(s=>{box(.12,3.5,.12,dk(H,.8),s*(w/2),1.75,-1.5,g);box(.12,3,.12,dk(H,.8),s*(w/2),1.5,.5,g)});const D=grp(0,3.3,-.4,g);D.rotation.x=.2;const n=Math.round(w/.55),b=(w+.5)/n;for(let i=0;i<n;i++){box(b,.1,2.9,i%2?f2:f1,-(w+.5)/2+b*(i+.5),0,0,D,true);box(b,.34,.06,i%2?f2:f1,-(w+.5)/2+b*(i+.5),-.18,1.46,D)}
  R.kasten(x,z,w+.2,1.2,rot);[-1,1].forEach(s=>[-1.5,.5].forEach(q=>{const c=Math.cos(rot),n=Math.sin(rot),u=s*w/2;R.k(x+u*c+q*n,z-u*n+q*c,.15)}));return g}

/* ---------- Alpenwiese mit Musikpavillon: runder Pavillon mit Kuppel, kleines Orchester, Publikum, Almhütte, Kühe mit Glocken, Felsgipfel ---------- */
const osKuhM=automerge(function(par,f){f=f||0x9a6a42;return vier(par,{f:f,w:dk(f,1.12),d:0x2a2420,sc:0xf0dcc8,h:1.45,bl:1.15,bh:.55,bw:.46,lr:.11,bauch:1,na:.35,nl:.45,nr:.24,hr:.3,hl:1.6,ht:.4,gr:.9,oh:.7,tr:.08,tl:1.5,
  x:(g,kh,tl,nk)=>{sph(.2,0xf2a8b0,-.25,.95,0,g,1,.6,1);sph(.4,0xf4f0e6,-.35,1.66,0,g,1.3,.75,1.1);sph(.26,0xf4f0e6,.35,1.5,.3,g,1.2,1,.6);[-1,1].forEach(z=>{const h=cone(.05,.3,0xeae0c8,.1,.32,z*.22,kh);h.rotation.x=z*1.1});
    const b=grp(.06,.18,0,nk);b.rotation.z=.2;cyl(.29,.14,0xb83028,0,0,0,b);cone(.2,.36,0xe0b040,.34,-.22,0,b);sph(.07,0x8a6a20,.34,-.42,0,b)}})});
/* Felsgipfel mit Schneekappe */
function osGipfel(R,x,z,r,h){const g=grp(x,0,z,R.g);const K=(q,a,b,c,e,f)=>{const m=cone(q,a,b,c,e,f,g,true);m.rotation.y=c+f;return m};
  K(r,h,0x8e9298,0,h/2,0);K(r*.42,h*.42,0xf8fafc,0,h*.8,0);K(r*.62,h*.55,0x9aa0a6,r*.5,h*.275,r*.35);K(r*.22,h*.2,0xf8fafc,r*.5,h*.47,r*.35);K(r*.6,h*.4,0x82868c,-r*.55,h*.2,r*.3);K(r*.55,h*.5,0x9ea4aa,-r*.45,h*.25,-r*.45);K(r*.2,h*.18,0xf8fafc,-r*.45,h*.425,-r*.45);K(r*.45,h*.3,0x868a90,r*.6,h*.15,-r*.4);for(let i=0;i<5;i++)R.i('blm',x+Math.cos(i*1.3+.6)*r*1.1,.3,z+Math.sin(i*1.3+.6)*r*1.1,.5,.4,.45,i%2?0x5a9a3a:0x4a8a34);
  for(let i=0;i<9;i++){const a=i/9*6.283;R.i('sph',x+Math.cos(a)*r*1.02,.25,z+Math.sin(a)*r*1.02,.5+i%3*.15,.45,.5,i%2?0x8a8e94:0x9aa0a6,a)}R.k(x,z,r*1.05)}
/* Geige in der linken Hand, Bogen in der rechten; der Bogen streicht */
function osGeige(m,ph){const v=grp(-.26,1.74,.5,m.g);v.rotation.set(.1,-.25,0);sph(.17,0xa85a28,0,0,0,v,.9,.35,1);sph(.14,0xa85a28,0,0,.2,v,.9,.35,1);box(.06,.05,.5,0x2a1a12,0,.05,.5,v);box(.03,.02,.8,0xf2f2ee,0,.08,.25,v);
  m.al.rotation.x=-1.5;m.al.rotation.z=.15;const b=grp(0,-.78,0,m.ar);box(1.15,.035,.035,0x5a3018,-.42,.03,0,b);box(1.1,.015,.03,0xf6f2e6,-.42,-.03,0,b);osArm(m,'ar',(t,A)=>{A.rotation.x=-1.45;A.rotation.z=-.42+Math.sin(t*2.6+ph)*.3})}
function osPult(par,x,z,rot,h){const g=grp(x,h,z,par);g.rotation.y=rot;cyl(.035,1.2,0x2a2a2e,0,.6,0,g);box(.3,.05,.3,0x2a2a2e,0,.03,0,g);const p=box(.72,.5,.04,0x2a2a2e,0,1.35,0,g);p.rotation.x=.4;const q=box(.6,.42,.02,0xfaf6ea,0,1.38,-.04,g);q.rotation.x=.4}
function ortMusikpavillon(){const R=rahmen('Alpenwiese mit Musikpavillon'),g=R.g,OR={j:0xf6f4ee,h:0x2a2a3a,st:'kurz'};
  R.sch(0,0,13.6,0x84bc54,.06);R.sch(0,.8,6.9,0xdccfa8,.07);for(let i=0;i<34;i++){const a=i/34*6.283;if(Math.abs(Math.cos(a)*7)<2.6&&Math.sin(a)>0)continue;R.i('sph',Math.cos(a)*7,.12,.8+Math.sin(a)*7,.3,.18,.26,i%2?0xb8b0a0:0xa8a094,a)}
  /* Pavillon: Sockel mit Stufen, acht Säulen, Geländer mit Blumen, Kuppel aus Kupfer */
  {const P=grp(0,0,-3.8,g),W=0xfaf6ea,GO=0xe8b840,KU=0x5aa08c;mesh(gDisc,0xd8cfb8,0,.4,0,4.6,.8,4.6,P,true);mesh(gDisc,0xb8885a,0,.83,0,4.45,.08,4.45,P);mesh(gDisc,0xc8bea4,0,.1,0,4.85,.2,4.85,P);
    [0,1].forEach(i=>box(2.6-i*.3,.28,.5,0xd8cfb8,0,.14+i*.28,5-i*.4,P,true));R.kasten(0,1.2,2.6,.6);R.k(0,-3.8,4.75);
    for(let i=0;i<8;i++){const a=(i+.5)/8*6.283,c=Math.cos(a)*4.1,s=Math.sin(a)*4.1;cyl(.16,3.9,W,c,2.8,s,P,true);box(.5,.3,.5,W,c,1,s,P);box(.5,.22,.5,GO,c,4.6,s,P);
      const b=(i+1)/8*6.283;if(i!==1){const x=Math.cos(b)*3.85,z=Math.sin(b)*3.85,r=box(2.9,.12,.14,W,x,1.75,z,P);r.rotation.y=-b+Math.PI/2;for(let k=-3;k<=3;k++){const u=k*.4;R.i('box',x-Math.sin(b)*u,1.3,z-3.8+Math.cos(b)*u,.08,.85,.08,W,-b)}
        for(let k=-2;k<=2;k++)R.i('sph',Math.cos(b)*4.1-Math.sin(b)*k*.5,1.82,Math.sin(b)*4.1-3.8+Math.cos(b)*k*.5,.24,.2,.22,[0xd8302a,0xf27aa0,0x3f8a3a,0xffffff,0xd8302a][k+2])}}
    mesh(gDisc,W,0,4.95,0,4.65,.5,4.65,P,true);mesh(gDisc,GO,0,5.2,0,4.8,.1,4.8,P);osKuppel(P,4.7,2.7,KU,0,5.22,0);osRippen(P,6,4.7,2.7,0x3f8272,0,5.22,0);
    cyl(.6,.8,W,0,8.2,0,P);osKuppel(P,.75,.6,KU,0,8.6,0);sph(.2,GO,0,9.35,0,P);cyl(.04,.7,GO,0,9.7,0,P);
    for(let i=0;i<32;i++){const a=i/32*6.283,u=i%4;R.i('sph',Math.cos(a)*4.68,4.62-(u===2?.22:u?.14:0),-3.8+Math.sin(a)*4.68,.1,.1,.1,[0xf2c230,0xffffff][i%2])}
    /* Orchester: zwei Geigen, Cello, Flöte, Klarinette; Dirigentin auf einem Podest */
    const Y=.87,M=(x,z,r,i,o)=>euFig(x,z,r,heuteO(i,Object.assign({y:Y},OR,o||{})),P);
    box(1.1,.22,1.1,0x8a5a32,0,Y+.11,2.7,P);const di=M(0,2.7,Math.PI,1,{y:Y+.22,j:0x2a3a6a,s:1.3});box(.025,.6,.025,0xf6f2e6,0,-1,.1,di.ar);osArm(di,'ar',(t,A)=>{A.rotation.x=-1.9-Math.sin(t*2.6)*.35;A.rotation.z=Math.sin(t*1.3)*.4});osArm(di,'al',(t,A)=>{A.rotation.x=-1.6-Math.cos(t*1.3)*.3});
    osGeige(M(-2.9,.9,.95,2,{}),0);osGeige(M(-2.5,-1,.6,5,{s:1.3}),.5);
    const fl=M(-.8,-2.2,.2,3,{});{const f=grp(.1,1.95,.55,fl.g);const r=cyl(.035,1.2,0xd8dce4,.35,0,0,f);r.rotation.z=Math.PI/2}fl.ar.rotation.x=-1.75;fl.ar.rotation.z=.2;fl.al.rotation.x=-1.8;fl.al.rotation.z=.75;
    const kl=M(1.1,-2.1,-.25,4,{});{const f=grp(0,1.45,.5,kl.g);f.rotation.x=-.7;cyl(.045,.95,0x2a2a2e,0,0,0,f);cone(.12,.2,0x2a2a2e,0,-.5,0,f)}kl.ar.rotation.x=-1.1;kl.ar.rotation.z=-.5;kl.al.rotation.x=-1.25;kl.al.rotation.z=.5;
    hocker(P,2.75,.1,1.5);const ce=osSitz(P,2.75,.1,-.9,6,.7,Object.assign({s:1.3},OR));ce.g.position.y+=Y;{const c=grp(0,.72,.62,ce.g);c.rotation.x=-.25;sph(.34,0xa85a28,0,.1,0,c,1,1.1,.42);sph(.26,0xa85a28,0,.55,0,c,1,1.1,.42);box(.08,1,.08,0x2a1a12,0,1.2,0,c);box(.04,1.5,.03,0xf2f2ee,0,.75,.13,c);ce.bl.rotation.z=.5;ce.br.rotation.z=-.5;ce.al.rotation.x=-1.9;ce.al.rotation.z=.45;const b=grp(0,-.78,0,ce.ar);box(1.2,.04,.04,0x5a3018,-.45,0,.04,b);osArm(ce,'ar',(t,A)=>{A.rotation.x=-.95;A.rotation.z=-.3+Math.sin(t*1.3)*.3})}
    [[-1.9,1.7,-2.2],[-1.5,-.1,-2.5],[-.5,-1.1,-2.9],[.9,-1,3],[1.7,.9,2.3]].forEach(p=>osPult(P,p[0],p[1],p[2]+Math.PI,Y))}
  /* Publikum auf Bänken, die zum Pavillon zeigen */
  [[-4.4,4.1,2.63,[[-.6,7],[.55,9,{s:1}]]],[4.4,4.1,-2.63,[[-.6,10],[.6,12]]],[-5.2,7,2.7,[[0,11]]],[5.2,7,-2.7,[[.2,13,{s:1}]]]].forEach((b,k)=>{const L=osBank(R,b[0],b[1],b[2],b[3]);if(k===0)osArm(L[1],'ar',(t,A)=>{A.rotation.x=-1.3;A.rotation.z=-.35+Math.sin(t*8)*.2});if(k===2){L[0].al.rotation.x=-1.2;L[0].ar.rotation.x=-1.2}});
  /* zwei Kinder tanzen Hand in Hand im Kreis */
  {const w=grp(7.4,0,.6,g);const a=euFig(-.85,0,Math.PI/2,heuteO(5,{s:1,rock:0xf2c230}),w),b=euFig(.85,0,-Math.PI/2,heuteO(8,{s:1}),w);[a,b].forEach(m=>{m.al.rotation.x=-1.4;m.ar.rotation.x=-1.4;m.g.traverse(o=>{if(o.isMesh)o.castShadow=false})});bewegt(w,t=>{w.rotation.y=t*1.1;w.position.y=Math.abs(Math.sin(t*3))*.12});R.k(7.4,.6,1.5)}
  /* Almhütte aus Holz mit Steinen auf dem Dach, Bank und Milchkannen */
  {const H=osHaus(g,-9.3,-4.6,1.05,5,4,3.3,{wand:0x9a6438,dach:0x6a5a4a,tuer:0x5a3a22,laden:0x3a7a4a,blumen:1,winkel:.5,kamin:1});for(let i=0;i<7;i++)box(5.04,.05,4.04,0x7a4a28,0,.5+i*.42,0,H);for(let i=0;i<6;i++)[-1,1].forEach(s=>sph(.2,0xb0b0aa,-2.2+i*.88,3.3+.78,s*.95,H,1.2,.7,1));rauch(H,1.4,5.2,-.6);R.kasten(-9.3,-4.6,5.2,4.3,1.05);
    [[-5.6,-5.9],[-6.3,-7.1]].forEach(p=>{cyl(.34,.9,0xc8ccd2,p[0]-.4,.45,p[1]+1,g,true);cyl(.22,.3,0xb8bcc4,p[0]-.4,1.02,p[1]+1,g);R.k(p[0]-.4,p[1]+1,.4)})}
  /* Tisch mit Apfelstrudel: Bäcker schneidet, Gäste essen */
  {const t=tischL(g,9.6,-3.2,3,1.5,0x9a6a3a,-.9);box(3.05,.05,1.1,0xf6f2ea,0,1.03,0,t);for(let i=0;i<10;i++)box(.15,.055,1.11,0xc8302a,-1.35+i*.3,1.03,0,t);
    box(1.3,.06,.5,0xe8dcc0,-.5,1.09,0,t);const S=grp(-.5,1.25,0,t);const r=cyl(.2,1,0xd89a4a,0,0,0,S);r.rotation.z=Math.PI/2;r.scale.z=.26;for(let i=0;i<5;i++)box(.04,.06,.4,0xb8742a,-.4+i*.2,.17,0,S);for(let i=0;i<6;i++)sph(.04,0xffffff,-.42+i*.17,.2,(i%2-.5)*.16,S);sph(.12,0xf2e0a8,.5,-.02,0,S,.4,1,1);
    [.5,1.1].forEach((x,i)=>{cyl(.22,.04,0xfafaf6,x,1.08,i?-.3:.3,t);box(.2,.14,.28,0xd89a4a,x,1.16,i?-.3:.3,t);sph(.09,0xffffff,x+.14,1.13,i?-.2:.4,t)});cyl(.14,.42,0xf2d060,1.2,1.25,.3,t);sph(.13,0xc8302a,-1.25,1.17,.35,t);sph(.13,0x8ac030,-1.25,1.17,-.35,t);R.kasten(9.6,-3.2,3.1,1.6,-.9);
    const bk=euR(R,10.7,-4.1,-.9,6,{schuerze:1,st:'kurz',hut:'muetze',s:1.3});box(.04,.5,.1,0xc8ccd4,0,-.95,.1,bk.ar);osArm(bk,'ar',(q,A)=>{A.rotation.x=-1.05+Math.sin(q*3)*.14});euR(R,9,-1.2,2.7,15,{s:1.3})}
  /* Felsgipfel mit Schnee, Tannen, Kühe, Zaun */
  osGipfel(R,-4.6,-11,3.2,8.8);osGipfel(R,1,-11.8,2.8,6.8);osGipfel(R,6.2,-10.2,3.4,10);
  [[-8.4,-9.4,.8],[-1.2,-10.6,.6],[10.4,-7.4,.8],[-12.6,-1.4,.75],[12.6,2.4,.8]].forEach(p=>{const q=R.P(p[0],p[1]);baum(q[0],q[1],2,p[2])});
  euTier(R,osKuhM,-10.2,2.6,.5,1.05,1.3);euTier(R,p=>osKuhM(p,0xb8885a),9.6,5.6,2.5,1.05,1.3);{const k=osStill(osKuhM(g,0x7a5232));k.position.set(-8.4,0,6.6);k.rotation.y=2.2;k.scale.setScalar(.72);R.k(-8.4,6.6,1)}
  [[[-13,4.4],[-9.8,9.2]],[[13,4.4],[9.8,9.2]]].forEach(z=>{const a=z[0],b=z[1],n=5,ry=Math.atan2(-(b[1]-a[1]),b[0]-a[0]),L=Math.hypot(b[0]-a[0],b[1]-a[1]);for(let i=0;i<=n;i++)R.i('cyl',a[0]+(b[0]-a[0])*i/n,.6,a[1]+(b[1]-a[1])*i/n,.09,1.2,.09,0x8a6038);[.5,.95].forEach(y=>R.i('box',(a[0]+b[0])/2,y,(a[1]+b[1])/2,L,.1,.08,0xa8784a,ry));R.linie(a[0],a[1],b[0],b[1],.15)});
  euFahne(...R.P(-4.2,10),'at',4.8);
  /* Blumenwiese: Enzian, Margeriten, Alpenrosen, Gräser */
  for(let i=0;i<150;i++){const a=i*2.39996,q=7.6+(i*.7548%1)*5.9,x=Math.cos(a)*q,z=Math.sin(a)*q;if(Math.abs(x)<2.4&&z>0)continue;if(Math.hypot(x+9.3,z+4.6)<3.2)continue;const h=.3+(i%4)*.08;R.i('cyl',x,h/2,z,.03,h,.03,0x3f9a46);R.i('blm',x,h+.04,z,.17,.12,.17,[0x2a4ac8,0xffffff,0xf2c230,0xe84a8a,0xffffff,0x8a5ad0][i%6]);if(i%3===0)R.i('con',x+.3,.3,z+.2,.1,.6,.1,0x4aa040)}
  {const q=R.P(-6,1),p=R.P(6,8);falter(q[0],q[1],2,1.6,0,0xf6d030);falter(p[0],p[1],2,1.6,2,0x6a9ae8)}}

/* ---------- Marktplatz mit Tuchhallen: lange Halle mit Bögen zum Durchgehen, Stände, Kutsche, Glockenturm mit Trompeterin, Tauben ---------- */
function osStoffrolle(par,x,y,z,l,col,rot){const g=grp(x,y,z,par);g.rotation.y=rot||0;const r=cyl(.2,l,col,0,0,0,g);r.rotation.x=Math.PI/2;const k=cyl(.07,l+.1,0xe8dcc0,0,0,0,g);k.rotation.x=Math.PI/2;return g}
function ortTuchhallen(){const R=rahmen('Marktplatz mit Tuchhallen'),g=R.g,WA=0xecd2a0,ZI=0xfaf2de,ZB=0xb0523a,HZ=-7.6;
  R.sch(0,0,14.6,0xc2b8a6,.06);for(let i=-9;i<=9;i++)for(let j=-3;j<=10;j++)if((i*3+j*5+40)%7<4&&Math.hypot(i*1.4,j*1.3)<13.8)R.i('box',i*1.4,.07,j*1.3,1.15,.03,.95,(i+j)%3?0xaaa08e:0x9c9484);
  for(let i=0;i<40;i++){const a=i/40*6.283;R.i('box',Math.cos(a)*4.1,.075,1.7+Math.sin(a)*2.5,.5,.035,.3,0xd8ccb4,-a)}
  /* Tuchhalle: vorn und an den Enden offene Rundbögen, innen Stände vor der Rückwand, oben Zierwand mit Aufsätzen */
  {const H=grp(0,0,HZ,g);box(20.4,.12,5.6,0xd0bea0,0,.07,0,H);
    for(let i=0;i<5;i++){osBogen(H,-8+i*4,0,2.5,4.02,4.3,3.5,2.05,.5,WA);box(.62,.35,.62,ZI,-10+i*4,.2,2.5,H);box(.62,.22,.62,ZI,-10+i*4,2.05,2.5,H);R.k(-10+i*4,HZ+2.5,.28);box(.5,.6,.14,ZI,-8+i*4,4,2.76,H)}R.k(10,HZ+2.5,.28);box(.62,.35,.62,ZI,10,.2,2.5,H);box(.62,.22,.62,ZI,10,2.05,2.5,H);
    [-1,1].forEach(s=>{osBogen(H,s*9.98,0,0,5,4.3,3.5,2.05,.46,WA,Math.PI/2);R.kasten(s*10,HZ-2.2,.5,.8)});box(20.4,4.3,.4,WA,0,2.15,-2.5,H,true);R.kasten(0,HZ-2.5,20.4,.5);
    box(20.8,.3,5.9,ZI,0,4.42,0,H,true);box(20.3,1.9,5.3,WA,0,5.5,0,H,true);box(20.8,.22,5.8,ZI,0,6.5,0,H);
    for(let i=0;i<15;i++){const x=-9.45+i*1.35;box(.9,1.25,.08,0xd4b078,x,5.45,2.67,H);box(.16,1.6,.14,ZI,x-.67,5.45,2.69,H)}
    for(let i=0;i<11;i++){const x=-9.6+i*1.92;[-1,1].forEach(s=>{box(.9,.5,.4,ZI,x,6.85,s*2.5,H);sph(.24,ZI,x,7.25,s*2.5,H);if(i<10)cone(.16,.5,ZI,x+.96,6.85,s*2.5,H)})}
    [-1,1].forEach(s=>{const r=box(19.8,.2,2.9,ZB,0,7.2,s*1.15,H,true);r.rotation.x=s*.5});box(19.9,.2,.3,0x8a3a2a,0,7.85,0,H);
    /* Rückseite: Blendbögen mit Fenstern */
    for(let i=0;i<5;i++){osBogen(H,-8+i*4,.4,-2.74,4.02,3.8,2.6,1.7,.12,0xf4e2bc);box(1.1,1.5,.1,ZI,-8+i*4,2.1,-2.72,H);box(.85,1.25,.12,0x8ab0c8,-8+i*4,2.1,-2.74,H);box(.06,1.25,.14,ZI,-8+i*4,2.1,-2.75,H)}for(let i=0;i<15;i++){const x=-9.45+i*1.35;box(.9,1.25,.08,0xd4b078,x,5.45,-2.67,H);box(.16,1.6,.14,ZI,x-.67,5.45,-2.69,H)}
    /* Mittelbau mit Giebel und Uhr */
    box(4.6,3,.5,WA,0,6.08,2.78,H,true);[[4.9,7.65],[3.4,8.35],[1.9,9.05]].forEach((q,i)=>{if(i)box(q[0]-.2,.7,.5,WA,0,q[1]-.4,2.7,H);box(q[0],.16,.66,ZI,0,q[1],2.7,H)});sph(.28,0xe8b840,0,9.35,2.7,H);const u=cyl(.75,.12,0x2a4a8a,0,6.4,3,H);u.rotation.x=Math.PI/2;for(let i=0;i<12;i++){const a=i/12*6.283;box(.07,.16,.04,0xf2d070,Math.sin(a)*.58,6.4+Math.cos(a)*.58,3.08,H)}const ze=grp(0,6.4,3.1,H);box(.06,.5,.03,0xf2d070,0,.2,0,ze);box(.34,.06,.03,0xf2d070,.14,0,0,ze);
    /* innen: drei Stände mit Tuch, Keramik und Holzsachen, Laternen an der Decke */
    [[-6.6,0xb8342a],[0,0x2a5aa8],[6.6,0x3a8a5a]].forEach((s,k)=>{box(4.4,1,1,0x8a5a32,s[0],.5,-.95,H,true);box(4.5,.08,1.1,0xb07a44,s[0],1.04,-.95,H);R.kasten(s[0],HZ-.95,4.4,1);for(let i=0;i<5;i++){const x=s[0]-1.7+i*.85,F=[0xd8302a,0xf2c230,0x2a68b8,0x3a9a5a,0x8a4ab0,0xe8862a,0xf27aa0];
        if(k===0){osStoffrolle(H,x,1.28,-.95,.8,F[i]);if(i<4)osStoffrolle(H,x+.42,1.62,-.95,.8,F[(i+3)%7])}else if(k===1){box(.6,.18,.7,F[(i+2)%7],x,1.17,-.95,H);box(.56,.16,.66,F[(i+5)%7],x,1.34,-.95,H);box(.5,.14,.6,0xf6f0e0,x,1.49,-.95,H)}else{sph(.2,0xc8884a,x,1.25,-1.1,H,1,.8,1);box(.34,.2,.24,F[i],x,1.18,-.68,H);sph(.1,0xe8c08a,x,1.42,-.68,H)}
        box(.7,1.5,.06,F[(i+k*2)%7],x,2.6,-2.26,H);box(.7,.16,.08,0xf6f0e0,x,2.2,-2.26,H);box(.7,.1,.08,F[(i+k*2+3)%7],x,2.95,-2.26,H)}box(4.5,.08,.1,0x5a3a22,s[0],3.38,-2.26,H)});
    [-8,-4,0,4,8].forEach(x=>{cyl(.03,.5,0x2a2a2e,x,4.05,.6,H);box(.36,.44,.36,0xffe8a0,x,3.62,.6,H);cone(.3,.2,0x2a2a2e,x,3.95,.6,H)});
    const V=(x,i)=>euFig(x,HZ-1.7,0,heuteO(i,{schuerze:1,s:1.3}),g);const v1=V(-6.6,3),v2=V(0,7),v3=V(6.6,4);osArm(v1,'ar',(t,A)=>{A.rotation.x=-1.1+Math.sin(t*1.6)*.25});v2.al.rotation.x=-1.2;v2.ar.rotation.x=-1.2;box(1.1,.06,.5,0xf2c230,-.47,-.8,.02,v2.ar);v3.ar.rotation.x=-.9;
    euR(R,-5.6,HZ+.9,Math.PI,8,{korb:1,s:1.3})}
  /* Keramik mit blauen Punkten (links) */
  {const S=osStand(R,-10.2,-.6,Math.PI/2,3.8,0x2a5aa8,0xf6f4ee);const P=(x,y,z,r)=>{for(let i=0;i<7;i++){const a=i/7*6.283;sph(.045,0x2a4ab0,x+Math.cos(a)*r,y,z+Math.sin(a)*r,S)}};
    [[-1.5,.2,.26],[-.75,.1,.2],[0,.25,.28],[.75,.1,.2],[1.5,.2,.26]].forEach((p,i)=>{if(i%2){cyl(p[2],.36,0xf8f8f4,p[0],1.27,p[1],S);P(p[0],1.2,p[1],p[2]+.01);P(p[0]+.02,1.36,p[1],p[2]+.01);const h=cyl(.05,.24,0x2a4ab0,p[0]+p[2]+.08,1.27,p[1],S)}else{sph(p[2]+.04,0xf8f8f4,p[0],1.34,p[1],S,1,.95,1);cyl(.1,.2,0x2a4ab0,p[0],1.66,p[1],S);P(p[0],1.34,p[1],p[2]+.04);P(p[0],1.2,p[1],p[2]);const n=cone(.06,.3,0xf8f8f4,p[0]+p[2]+.12,1.42,p[1],S);n.rotation.z=-.8}});
    box(3.8,.08,.4,0x8a5a32,0,2.1,-1.4,S);[-1.4,-.5,.4,1.3].forEach((x,i)=>{const t=cyl(.34,.05,0xf8f8f4,x,2.5,-1.4,S);t.rotation.x=Math.PI/2-.15;const q=cyl(.14,.06,0x2a4ab0,x,2.5,-1.38,S);q.rotation.x=Math.PI/2-.15;for(let k=0;k<8;k++){const a=k/8*6.283;sph(.04,0x2a4ab0,x+Math.cos(a)*.25,2.5+Math.sin(a)*.25,-1.36,S)}});
    const m=euR(R,-11.3,-.4,Math.PI/2,11,{schuerze:1,s:1.3});const pi=grp(0,-.8,.1,m.ar);box(.04,.4,.04,0x8a5a32,0,0,.1,pi);m.al.rotation.x=-1.3;m.al.rotation.z=.5;cyl(.18,.26,0xf8f8f4,.1,-.9,.1,m.al);osArm(m,'ar',(t,A)=>{A.rotation.x=-1.3+Math.sin(t*3)*.1;A.rotation.z=-.45});euR(R,-8.3,-1.4,-Math.PI/2,12,{s:1.3})}
  /* Piroggen (rechts): dampfender Topf, Teller mit gefüllten Teigtaschen */
  {const S=osStand(R,10.2,-.6,-Math.PI/2,3.8,0xc8302a,0xf6f4ee);cyl(.42,.6,0x8a9098,1.2,1.38,0,S,true);cyl(.45,.06,0x5a6068,1.2,1.68,0,S);cyl(.38,.04,0xf2ecd8,1.2,1.71,0,S);rauch(S,1.2,1.7,0).scale.setScalar(.6);
    [-1.4,-.6,.2].forEach((x,k)=>{cyl(.36,.05,0xfafaf6,x,1.11,.15,S);for(let i=0;i<5;i++){const a=i*1.257+k,q=grp(x+Math.cos(a)*.2,1.18,.15+Math.sin(a)*.2,S);q.rotation.y=-a;sph(.11,k===1?0xe0b060:0xf2e2b8,0,0,0,q,.75,.6,1.3);box(.03,.03,.26,0xd8c090,.08,0,0,q)}sph(.06,0x3f9a46,x,1.26,.15,S)});
    box(1,.05,.6,0xe8dcc0,-.6,1.1,-.35,S);sph(.16,0xf2e6c8,-.9,1.2,-.35,S,1,.7,1);sph(.14,0xf2e6c8,-.4,1.2,-.35,S,1,.7,1);
    const m=euR(R,11.3,-.6,-Math.PI/2,14,{schuerze:1,st:'kurz',hut:'muetze',s:1.3});box(.05,.7,.05,0x8a5a32,0,-1,.1,m.ar);osArm(m,'ar',(t,A)=>{A.rotation.x=-1.2+Math.sin(t*2)*.12;A.rotation.z=Math.cos(t*2)*.18});euR(R,8.5,.4,Math.PI/2+.2,13,{s:1})}
  /* Glockenturm mit offener Glockenstube; oben spielt eine Trompeterin */
  {const T=grp(10.6,0,6.4,g);T.rotation.y=-2.1;const BA=0xb8684a,ST=0xe8dcc0;box(3.6,6,3.6,BA,0,3,0,T,true);[-1,1].forEach(a=>[-1,1].forEach(b=>{box(.5,6,.5,ST,a*1.65,3,b*1.65,T);box(.55,2.3,.55,BA,a*1.45,7.2,b*1.45,T,true)}));box(4,.3,4,ST,0,6.1,0,T);box(1.5,3,.12,ST,0,1.5,1.82,T);box(1.2,2.7,.14,0x4a2e1a,0,1.35,1.86,T);for(let i=0;i<4;i++){const q=grp(0,0,0,T);q.rotation.y=i*Math.PI/2;box(.95,1.3,.1,ST,0,4.5,1.82,q);box(.65,1,.12,0x4a5a6a,0,4.5,1.84,q);if(i){box(.95,1.3,.1,ST,0,2,1.82,q);box(.65,1,.12,0x4a5a6a,0,2,1.84,q)}box(3.64,.14,.1,ST,0,3.3,1.81,q)}
    const G=grp(0,8.1,0,T);cyl(.06,2.6,0x5a3a22,0,0,0,G).rotation.z=Math.PI/2;cone(.75,1.2,0xd8a83a,0,-.75,0,G);cyl(.78,.14,0xc09030,0,-1.32,0,G);sph(.16,0x8a6a20,0,-1.5,0,G);bewegt(G,t=>{G.rotation.x=Math.sin(t*1.8)*.28});
    box(4.2,.3,4.2,ST,0,8.5,0,T,true);[-1,1].forEach(s=>{box(4,.1,.1,0x3a3a3e,0,9.5,s*1.95,T);box(.1,.1,4,0x3a3a3e,s*1.95,9.5,0,T);for(let i=0;i<8;i++){box(.05,.9,.05,0x3a3a3e,-1.75+i*.5,9.05,s*1.95,T);box(.05,.9,.05,0x3a3a3e,s*1.95,9.05,-1.75+i*.5,T)}[-1,1].forEach(q=>cyl(.14,3.8,ST,s*1.7,10.5,q*1.7,T))});
    box(4,.3,4,ST,0,12.45,0,T);const K=cone(2.7,3.6,0x4a8a78,0,14.4,0,T,true);K.rotation.y=0;[-1,1].forEach(a=>[-1,1].forEach(b=>cone(.3,1.1,0x4a8a78,a*1.8,13.1,b*1.8,T)));sph(.28,0xe8b840,0,16.3,0,T);R.kasten(10.6,6.4,3.9,3.9,-2.1);
    const m=euFig(0,.9,0,heuteO(3,{y:8.65,j:0x2a5aa8,s:1.3}),T);m.al.rotation.x=-1.6;m.al.rotation.z=.4;const tr=grp(0,-.72,.05,m.ar);tr.rotation.x=1.6;cyl(.045,1.1,0xf2c230,0,0,.5,tr).rotation.x=Math.PI/2;cone(.24,.36,0xf2c230,0,0,1.15,tr).rotation.x=-Math.PI/2;box(.08,.26,.36,0xe0b020,0,-.12,.3,tr);m.ar.rotation.x=-1.65;m.ar.rotation.z=-.55;const tk=box(.5,.42,.03,0xd8302a,0,-.3,.75,tr);bewegt(m.g,t=>{m.g.rotation.y=Math.sin(t*.5)*.9})}
  /* kleiner Garten hinter der Halle */
  [[-3.4,-12.2,5,.75],[3.6,-12.6,3,.8],[8.4,-11.6,5,.7]].forEach(p=>{const q=R.P(p[0],p[1]);if(!imSee(q[0],q[1],1))baum(q[0],q[1],p[2],p[3])});for(let i=0;i<16;i++){const x=-8+i*1.15,q=R.P(x,-10.9);if(!imSee(q[0],q[1],1)&&i!==8){R.i('sph',x,.35,-10.9,.6,.5,.5,[0x4a9040,0x3f8a3a][i%2]);R.i('blm',x+.1,.82,-10.7,.2,.16,.2,[0xd8302a,0xf27aa0,0xffffff][i%3])}}R.linie(-6,-10.9,9.2,-10.9,.3);osBank(R,.4,-12.4,Math.PI,[]);
  /* schmale bunte Stadthäuser links */
  {osStadthaus(g,-10.9,4.6,1.9,3.3,3,6.6,0x8ab8c8,{});osStadthaus(g,-9.4,7.9,2.15,3.3,3,7.6,0xe8a878,{tuer:0x2a5a4a});R.kasten(-10.9,4.6,3.4,3.1,1.9);R.kasten(-9.4,7.9,3.4,3.1,2.15)}
  /* Kutsche mit zwei Pferden auf fester Runde um die Platzmitte */
  {const B=bahn(Array.from({length:40},(_,i)=>{const a=i/40*6.283;return[Math.cos(a)*5.7,1.7+Math.sin(a)*3.5]})),K=grp(0,0,0,g),Pf=grp(0,0,0,g);
    [-.62,.62].forEach((z,i)=>{const p=pferdM(Pf,i?0xf4f2ee:0xb8bcc2,i?0xe8e0d0:0x6a6e74);osStill(p);p.position.set(0,0,z);p.scale.setScalar(.82);sph(1,0xc8302a,-.05,1.517,z,Pf,.42,.56,.43);sph(1,0xe8b840,-.05,1.5,z,Pf,.52,.54,.41)});[-.15,.15].forEach(z=>box(2.6,.07,.07,0x5a3a22,-1.2,1.05,z,Pf));box(.1,.08,1.5,0x5a3a22,-1.15,1.05,0,Pf);
    const W=0xf8f4ea;box(2.2,.5,1.3,W,-.1,1,0,K,true);box(.9,.5,1.3,W,-.95,1.4,0,K);box(.2,.9,1.3,W,-1.35,1.6,0,K);box(.5,.14,1.2,0xc8302a,-.95,1.3,0,K);box(.5,.14,1.2,0xc8302a,.45,1.3,0,K);box(.6,.12,1.1,0x5a3a22,1.15,1.6,0,K);box(.1,.7,1.1,W,.85,1.3,0,K);box(2.3,.08,1.36,0xe8b840,-.1,.78,0,K);
    const R1=[[-.85,.5],[1,.42]].map(q=>{const a=grp(q[0],q[1],0,K);[-.78,.78].forEach(z=>{const r=new THREE.Mesh(OS_GEO.rad=OS_GEO.rad||new THREE.TorusGeometry(1,.1,4,14),mat(0xe8b840));r.scale.setScalar(q[1]-.04);r.position.z=z;a.add(r);for(let i=0;i<3;i++)box((q[1]-.06)*2,.05,.05,0xc8302a,0,0,z,a).rotation.z=i*1.047});box(.08,.08,1.6,0x5a3a22,0,0,0,a);return a});
    const ku=osSitz(K,1.15,0,Math.PI/2,10,1.66,{s:1,st:'kurz',hut:'hut',hutf:0x2a2a3a});ku.al.rotation.x=-1;ku.ar.rotation.x=-1;osSitz(K,-.85,-.32,Math.PI/2,19,1.36,{s:1});osSitz(K,-.85,.34,Math.PI/2,21,1.36,{s:.85});
    bewegt(K,t=>{const p=B.at(t*1.5);K.position.set(p[0],0,p[1]);K.rotation.y=Math.atan2(-p[3],p[2]);R1.forEach((r,i)=>{r.rotation.z=-t*1.5/(i?.42:.5)})});bewegt(Pf,t=>{const p=B.at(t*1.5+3.5);Pf.position.set(p[0],Math.abs(Math.sin(t*4))*.06,p[1]);Pf.rotation.y=Math.atan2(-p[3],p[2])})}
  /* Platzmitte: Kind füttert Tauben, Blumenkübel am Rand */
  const ki=euR(R,-.3,1.5,.5,5,{s:1});osArm(ki,'ar',(t,A)=>{A.rotation.x=-1.1-Math.max(0,Math.sin(t*1.5))*.5});euR(R,-1.4,1,1.1,6,{s:1.3});
  [[.7,2.6],[1.4,1.9],[.2,3],[1.8,2.8],[1,1.2],[-.9,2.9]].forEach((p,i)=>{const q=R.P(p[0],p[1]);const v=vogelM(scene,0x8a8e98,0xa8acb4,1.7);v.position.set(q[0],.06,q[1]);v.rotation.y=i*1.9});{const q=R.P(0,-1);flieger(q[0],q[1],6,10,0,.5,0x8a8e98,0x6a6e78);flieger(q[0],q[1],6,10.8,.35,.5,0x9a9ea8,0x6a6e78)}
  [[-4.6,9],[4.6,9],[7.2,10.2]].forEach(p=>{cyl(.6,.7,0x8a5a3a,p[0],.35,p[1],g,true);for(let i=0;i<7;i++)R.i('sph',p[0]+Math.cos(i*.9)*(i?.34:0),.85+(i?0:.12),p[1]+Math.sin(i*.9)*(i?.34:0),.22,.2,.22,[0xd8302a,0xffffff,0xf27aa0][i%3]);R.k(p[0],p[1],.65)});
  osBank(R,6.4,7.6,-2.5,[[-.5,20]]);{const q=R.P(-5.6,7.2);mlaterne(q[0],q[1])}{const q=R.P(4.6,6.9);mlaterne(q[0],q[1])}euFahne(...R.P(4.2,11.6),'pl',5);
  deRand(R,34,13.6,14.6,(x,z)=>z<-9&&x<0)}

/* ---------- Brücke mit Statuen: Steinbrücke über einen Wasserarm, Statuen auf der Brüstung, Brückenturm, Marionette, Porträtzeichnerin, Schwäne ---------- */
/* Schwan (schaut nach +x) */
function osSchwan(par){const g=grp(0,0,0,par),W=0xfafaf6;sph(.55,W,0,.28,0,g,1.5,.7,.85);[-1,1].forEach(s=>sph(.4,0xf0f0ea,-.2,.5,s*.28,g,1.5,.6,.4));cone(.22,.5,W,-.95,.42,0,g).rotation.z=1.2;
  [[.72,.6,-.5],[.84,.98,-.12],[.8,1.36,.28]].forEach(p=>{cyl(.11,.46,W,p[0],p[1],0,g).rotation.z=p[2]});sph(.17,W,.82,1.62,0,g,1.35,1,1);cone(.07,.32,0xf08a2a,1.15,1.57,0,g).rotation.z=-Math.PI/2-.2;sph(.07,0x1a1a1a,.98,1.64,0,g);[-1,1].forEach(s=>sph(.035,0x111111,.92,1.68,s*.13,g));return g}
/* Statue aus Sandstein auf der Brüstung; art 0 Buch, 1 Kugel, 2 Harfe, 3 Korb, 4 Kind an der Hand, 5 Schriftrolle */
function osStatue(par,x,y,z,rot,art){const S=[0x9a9484,0x8a8476][art%2],g=grp(x,y,z,par);g.rotation.y=rot;box(.95,.7,.95,S,0,.35,0,g,true);box(1.1,.14,1.1,dk(S,1.15),0,.72,0,g);const m=mfig(0,0,0,{j:S,h:S,hr:dk(S,.9),haut:dk(S,1.1),rock:S,lang:art%2,s:.92,y:.75,bart:art===5?1:0,bartf:S},g);
  m.g.traverse(o=>{if(o.isMesh&&o.scale.x<.1)o.material=mat(dk(S,.6))});sph(.42,S,0,1.25,-.12,m.g,1,1.2,.7);delete m.g.userData.person;
  if(art===0){box(.5,.36,.1,dk(S,1.2),0,1.35,.55,m.g);m.al.rotation.x=-1.2;m.ar.rotation.x=-1.2;m.al.rotation.z=.5;m.ar.rotation.z=-.5}else if(art===1){m.ar.rotation.x=-2.2;sph(.24,0xd8b050,0,-.95,.05,m.ar)}else if(art===2){const h=grp(-.35,1.35,.5,m.g);box(.08,1,.08,0xd8b050,-.2,0,0,h);box(.6,.08,.08,0xd8b050,.08,.5,0,h).rotation.z=.2;box(.08,.95,.08,0xd8b050,.14,0,0,h).rotation.z=-.5;m.al.rotation.x=-1.1;m.ar.rotation.x=-1.2;m.ar.rotation.z=-.5}
  else if(art===3){cyl(.28,.26,dk(S,1.2),0,1.2,.55,m.g);for(let i=0;i<4;i++)sph(.12,S,Math.cos(i*1.6)*.14,1.38,.55+Math.sin(i*1.6)*.14,m.g);m.al.rotation.x=-1;m.ar.rotation.x=-1;m.al.rotation.z=.4;m.ar.rotation.z=-.4}else if(art===4){m.ar.rotation.x=-2.6}else{m.ar.rotation.x=-1.5;const r=cyl(.07,.6,0xd8b050,0,-.85,0,m.ar);r.rotation.z=Math.PI/2}return g}
function ortStatuenbruecke(){const R=rahmen('Brücke mit Statuen'),g=R.g,SA=0xb0a68e,SD=0x8c8470,WZ=-2,RX=9.4,RZ=3.9;
  R.sch(0,0,10.8,0xb8b0a0,.06);for(let i=-7;i<=7;i++)for(let j=2;j<=7;j++)if((i*3+j*5+60)%7<4&&Math.hypot(i*1.35,j*1.25)<10)R.i('box',i*1.35,.06,j*1.25,1.05,.03,.85,(i+j)%2?0xa29a88:0x968e7e);
  /* Wasserarm als länglicher Teich mit Steinrand */
  mesh(gDisc,0x9a9282,0,.06,WZ,RX+.9,.12,RZ+.9,g);mesh(gDisc,WASSER,0,.1,WZ,RX,.2,RZ,g);mesh(gDisc,0x5ab0d8,0,.115,WZ,RX*.75,.2,RZ*.62,g);
  {const n=44;let pa=null;for(let i=0;i<=n;i++){const a=i/n*6.283,x=Math.cos(a)*(RX+.35),z=WZ+Math.sin(a)*(RZ+.35);if(Math.abs(x)>2.5)R.i('sph',Math.cos(a)*(RX+.55),.18,WZ+Math.sin(a)*(RZ+.55),.45,.28,.4,i%2?0x8e8878:0xa49c8a,a);if(pa&&Math.abs(x)>2.4&&Math.abs(pa[0])>2.4)R.linie(pa[0],pa[1],x,z,.25);pa=[x,z]}}
  [[-2.9,-4.7],[2.9,.6],[3.1,-4.8],[-3,.7]].forEach((p,i)=>{const q=R.P(p[0],p[1]);seerose(q[0],q[1],.7,i%2===0)});
  /* Brücke: Fahrbahn auf Bodenhöhe, Brüstungen mit Bögen nach außen, Pfeiler mit Statuen */
  {const L=10.6,B=grp(0,0,WZ-.1,g);box(4.7,.14,L,0xa89e88,0,.17,0,B);for(let i=0;i<9;i++)for(let j=0;j<3;j++)R.i('box',-1.35+j*1.35+(i%2)*.3-.15,.245,WZ-5+i*1.2,1.1,.03,.9,(i+j)%2?0x968c76:0xb4aa94);
    [-1,1].forEach(s=>{const x=s*2.6;for(let i=0;i<3;i++){const z=-3.4+i*3.4;osBogen(B,x,.1,z,3.4,1.5,2.5,.02,.5,SA,Math.PI/2);box(.05,1.2,2.4,0x2a4a5a,x-s*.1,.7,z,B);for(let k=0;k<7;k++){const a=(k+.5)/7*Math.PI,q=box(.1,.28,.3,SD,x+s*.27,.14+Math.sin(a)*1.36,z+Math.cos(a)*1.36,B);q.rotation.x=a-Math.PI/2;q.rotation.x=-(a-Math.PI/2)}}
      box(.66,.16,10.4,dk(SA,1.12),x,1.66,0,B,true);[-5.1,-1.7,1.7,5.1].forEach((z,i)=>{box(.95,1.75,.95,SD,x,.87,z,B,true);if(Math.abs(z)<3){const c=box(.7,1.1,.7,SD,x+s*.45,.55,z,B);c.rotation.y=Math.PI/4}});
      [-5.1,-1.7,1.7,5.1].forEach((z,i)=>osStatue(B,x,1.72,z,-s*Math.PI/2,(i+(s>0?3:0))%6));R.linie(x,WZ-.1-5.3,x,WZ-.1+5.3,.35)})}
  /* Brückenturm am Ende: Tor zum Durchgehen, steiles Dach mit Türmchen */
  {const T=grp(0,0,-9.3,g),W=0x9a8c70;[1.35,-1.35].forEach(z=>osBogen(T,0,0,z,6,5.2,3.6,2.4,.5,W));[-1,1].forEach(s=>{box(.95,5.2,3.2,W,s*2.5,2.6,0,T,true);R.kasten(s*2.45,-9.3,1.1,3.3)});for(let k=0;k<9;k++){const a=(k+.5)/9*Math.PI;const q=box(.46,.4,.12,dk(W,1.25),Math.cos(a)*1.98,2.4+Math.sin(a)*1.98,1.64,T);q.rotation.z=a}
    box(6,4.4,3.2,W,0,7.4,0,T,true);[5.2,7.5,9.5].forEach(y=>box(6.3,.24,3.5,dk(W,1.2),0,y,0,T));[-1.6,0,1.6].forEach(x=>{box(.9,1.5,.1,dk(W,1.25),x,6.4,1.62,T);box(.6,1.2,.12,0x3a4a5a,x,6.4,1.64,T)});[-1.9,1.9].forEach(x=>{box(.8,1.2,.1,dk(W,1.25),x,8.5,1.62,T);box(.5,.9,.12,0x3a4a5a,x,8.5,1.64,T)});const w=box(.9,1.1,.1,0xd8302a,0,8.5,1.64,T);box(.9,.36,.12,0xf6f2ea,0,8.86,1.65,T);box(.96,.1,.14,0xe8b840,0,9.08,1.65,T);
    [-1.6,0,1.6].forEach(x=>{box(.9,1.5,.1,dk(W,1.25),x,6.4,-1.62,T);box(.6,1.2,.12,0x3a4a5a,x,6.4,-1.64,T);box(.8,1.2,.1,dk(W,1.25),x,8.5,-1.62,T);box(.5,.9,.12,0x3a4a5a,x,8.5,-1.64,T)});[-1,1].forEach(q=>[[2.6,0],[6.4,-.8],[6.4,.8],[8.5,0]].forEach(p=>{box(.1,1.3,.8,dk(W,1.25),q*3.02,p[0],p[1],T);box(.12,1,.5,0x3a4a5a,q*3.04,p[0],p[1],T)}));for(let k=0;k<9;k++){const a=(k+.5)/9*Math.PI;const q=box(.46,.4,.12,dk(W,1.25),Math.cos(a)*1.98,2.4+Math.sin(a)*1.98,-1.64,T);q.rotation.z=a}
    const D=new THREE.Mesh(OS_GEO.p4=OS_GEO.p4||new THREE.ConeGeometry(1,1,4),mat(0x3a4454));D.rotation.y=Math.PI/4;const dg=grp(0,11.7,0,T);dg.scale.set(1,1,.6);D.scale.set(3.9,4.2,3.9);D.castShadow=true;dg.add(D);[-1,1].forEach(a=>{sph(.2,0xe8b840,a*.5,13.5,0,T);[-1,1].forEach(b=>{cyl(.5,2.2,W,a*2.75,9.9,b*1.45,T,true);cone(.64,1.9,0x3a4454,a*2.75,11.9,b*1.45,T);sph(.13,0xe8b840,a*2.75,12.95,b*1.45,T)})});box(1.2,.12,.12,0x3a4454,0,13.4,0,T)}
  /* Häuser am anderen Ufer */
  osStadthaus(g,-6.2,-8.3,.25,3.2,2.6,5.6,0xf2c878,{dach:0xb8482e});R.kasten(-6.2,-8.3,3.3,2.7,.25);osStadthaus(g,6.2,-8.3,-.25,3.2,2.6,6.2,0xe8a0a0,{dach:0xb8482e,tuer:0x2a5a4a});R.kasten(6.2,-8.3,3.3,2.7,-.25);
  /* Marionettenspieler mit tanzender Marionette auf kleiner Bühne, Kinder schauen zu */
  {const B=grp(-6.6,0,4.6,g);B.rotation.y=.75;box(3,.5,1.8,0x8a5a32,0,.25,0,B,true);box(3.1,.06,1.9,0xb8804a,0,.52,0,B);[-1,1].forEach(s=>{box(.14,2.2,.14,0x6a4226,s*1.45,1.6,-.85,B);box(.3,1.9,.1,0xb8302a,s*1.3,1.5,-.8,B)});box(3.1,.3,.14,0xe8b840,0,2.65,-.85,B);
    R.kasten(-6.6,4.6,3.1,1.9,.75);const sp=euFig(0,-1.5,0,heuteO(6,{s:1.3,st:'kurz',hut:'hut',hutf:0x5a3a22}),B);{const c=Math.cos(.75),s=Math.sin(.75);R.k(-6.6-1.5*s,4.6-1.5*c,.65)}sp.al.rotation.x=-1.75;const kr=grp(0,-.8,0,sp.ar);box(.7,.06,.06,0x6a4226,-.35,0,.1,kr);box(.06,.06,.6,0x6a4226,-.35,0,.1,kr);osArm(sp,'ar',(t,A)=>{A.rotation.x=-1.75+Math.sin(t*3)*.12});
    const P=grp(.2,.56,.1,B),k=grp(0,.95,0,P);sph(.24,0xf0c898,0,.36,0,k);sph(.25,0x6a3a1a,0,.44,-.05,k,1,.8,1);[-1,1].forEach(s=>sph(.035,0x1a1a1a,s*.09,.38,.22,k));sph(.05,0xd8302a,0,.32,.24,k);box(.34,.46,.2,0x2a68b8,0,-.05,0,k);cone(.16,.36,0xd8302a,0,.74,0,k);[[-.14,.3],[.14,.3],[0,.75]].forEach(p=>box(.015,1.1,.015,0xf2f2ee,p[0],p[1]+.55,0,k));
    const G=[[-.24,.12,0x2a68b8,.4],[.24,.12,0x2a68b8,.4],[-.1,-.26,0xd8302a,.5],[.1,-.26,0xd8302a,.5]].map(p=>{const a=grp(p[0],p[1],0,k);box(.1,p[3],.1,p[2],0,-p[3]/2,0,a);sph(.08,p[3]>.45?0x3a2a1a:0xf0c898,0,-p[3],.02,a);return a});bewegt(k,t=>{k.position.y=.9+Math.abs(Math.sin(t*3))*.14;k.position.x=Math.sin(t*1.5)*.35;k.rotation.y=Math.sin(t*.8)*.5;G[0].rotation.z=-1.2+Math.sin(t*3)*.7;G[1].rotation.z=1.2+Math.sin(t*3+1)*.7;G[2].rotation.x=-Math.max(0,Math.sin(t*3))*1.1;G[3].rotation.x=-Math.max(0,-Math.sin(t*3))*1.1});
    euR(R,-4.3,6.4,-2.2,5,{s:1});const z2=euR(R,-5.5,7.5,-2.75,9,{s:1});osArm(z2,'ar',(t,A)=>{A.rotation.x=-1.3;A.rotation.z=-.35+Math.sin(t*8)*.2});euR(R,-3.6,8,-2.4,14,{s:1.3})}
  /* Porträtzeichnerin mit Staffelei, Modell sitzt auf einem Hocker, Bilder zum Anschauen */
  {const E=grp(6.2,0,5.2,g);E.rotation.y=2.4;[[-.45,.15],[.45,.15],[0,-.5]].forEach((p,i)=>{const b=box(.07,2.5,.07,0x8a5a32,p[0]*.7,1.2,p[1]*.7,E);b.rotation.x=i===2?.25:-.08});box(1.2,.08,.2,0x8a5a32,0,1.15,.16,E);const q=grp(0,1.85,.18,E);box(1.1,1.35,.05,0xfaf6ea,0,0,0,q);sph(.28,0xe8b98f,0,.12,.04,q,1,1.2,.12);sph(.31,0x6a4226,0,.28,.03,q,1,.8,.1);[-1,1].forEach(s=>sph(.04,0x1a1a1a,s*.1,.14,.075,q));box(.14,.03,.02,0xb84040,0,-.04,.075,q);box(.6,.3,.03,0x4a8ac8,0,-.45,.03,q);R.k(6.2,5.2,.6);
    const ze=euR(R,7.15,4.2,-.72,1,{s:1.3,st:'kurz',hut:'muetze',hutf:0xb8302a});cyl(.03,.34,0x2a2a2e,0,-.85,.12,ze.ar).rotation.x=1.2;osArm(ze,'ar',(t,A)=>{A.rotation.x=-1.45+Math.sin(t*3.4)*.16;A.rotation.z=-.15+Math.sin(t*2.1)*.16});ze.al.rotation.x=-.9;
    hocker(g,4.4,7.3,.6);osSitz(g,4.4,7.3,2.4,12,.64,{s:1.3});R.k(4.4,7.3,.55);
    const S=grp(8.6,0,2.9,g);S.rotation.y=-.9;box(2,2.2,.1,0x7a5232,0,1.3,0,S,true);for(let i=0;i<4;i++){const x=i%2?.48:-.48,y=i>1?.85:1.85;box(.8,.85,.04,0xfaf6ea,x,y,.07,S);sph(.2,SZ_HAUT[i],x,y+.04,.09,S,1,1.2,.15);sph(.22,HRF[i],x,y+.18,.085,S,1,.7,.12)}R.kasten(8.6,2.9,2.1,.4,-.9)}
  /* Schwäne schwimmen auf beiden Seiten der Brücke */
  [[-6,0],[6,2.4]].forEach((p,i)=>{const s=osSchwan(g);s.scale.setScalar(1.05);bewegt(s,t=>{const a=t*.3*(i?-1:1)+p[1],d=i?-1:1;s.position.set(p[0]+Math.cos(a)*1.9,.12,WZ+Math.sin(a)*1.6);s.rotation.y=Math.atan2(-Math.cos(a)*1.6*d,-Math.sin(a)*1.9*d)})});{const s=osSchwan(g);s.position.set(-7.7,.12,-1.2);s.rotation.y=-.6;s.scale.setScalar(.62);s.traverse(o=>{if(o.isMesh&&o.material===mat(0xfafaf6))o.material=mat(0xb8b4ac)})}
  euLaeufer(R,[[-1,7.4],[-1,-11.6],[1,-11.6],[1,7.4]],1.1,0,heuteO(4,{s:1.3}));
  [[-3.6,3.6],[3.6,3.6],[-3.9,-7.2],[3.9,-7.2]].forEach(p=>{const q=R.P(p[0],p[1]);mlaterne(q[0],q[1])});osBank(R,8.2,7,-2.3,[]);osFahne(R,-8.9,2.9,'cz',4.8);
  {const q=R.P(0,-3);flieger(q[0],q[1],8,11,1,.4,0xf4f4f4,0x9aa0a6)}
  deRand(R,44,10.1,11.2,(x,z)=>Math.abs(x)<3.2||(z>-5&&z<2))}

/* ---------- Thermalbad: gelbes Badehaus mit Kuppel, türkises Becken mit Dampf, Schach im Wasser, Wasserstrahl, Liegen ---------- */
/* Badegast: Haut an Armen und Beinen, Badeanzug oder Badeshirt und Hose in Farbe col */
function osBad(par,x,y,z,rot,i,col,o){const ha=SZ_HAUT[(i+1)%5],m=mfig(x,z,rot,Object.assign({j:ha,h:ha,hr:HRF[(i*5)%6],st:STF[[0,1,3][i%3]],haut:ha,lang:i%3===2,s:1.3,y:y},o||{}),par);
  const a=cyl(.385,.82,col,0,1.28,0,m.g);a.scale.z=.325;box(.8,.2,.6,col,0,.9,0,m.g);[m.bl,m.br].forEach(b=>{cyl(.17,.34,col,0,-.16,0,b);b.children[1].material=mat(ha)});return m}
function osLiege(R,x,z,rot,tuch,i){const g=grp(x,0,z,R.g);g.rotation.y=rot;box(1.1,.14,2.6,0xf6f2ea,0,.55,.2,g,true);const l=box(1.1,.12,1.2,0xf6f2ea,0,.95,-1.45,g);l.rotation.x=-.75+1.57;[[-.45,-.9],[.45,-.9],[-.45,1.3],[.45,1.3]].forEach(p=>box(.1,.5,.1,0x9a6a3a,p[0],.25,p[1],g));box(.95,.06,2.5,tuch,0,.65,.22,g);[-.6,.2,1].forEach(q=>box(.96,.065,.16,0xffffff,0,.65,q,g));R.kasten(x,z,1.2,3.4,rot);
  if(i!=null){const m=osBad(g,0,.58,-.75,0,i,[0x2a68b8,0xd8302a,0x3a9a5a][i%3],{});m.g.position.y=.6;m.bl.rotation.x=-1.52;m.br.rotation.x=-1.52;m.g.position.y=.72-.85*1.3+.02;m.g.rotation.x=0;return m}return g}
function osSchirm(R,x,z,f1,f2){const g=grp(x,0,z,R.g);cyl(.07,3.7,0xf2f2ee,0,1.85,0,g,true);OS_GEO.s8=OS_GEO.s8||[0,1].map(k=>{const P=[],N=8;for(let i=k;i<N;i+=2){const a=i/N*6.283,b=(i+1)/N*6.283;P.push(0,1,0,Math.cos(b),0,Math.sin(b),Math.cos(a),0,Math.sin(a),0,.97,0,Math.cos(a),-.03,Math.sin(a),Math.cos(b),-.03,Math.sin(b))}const q=new THREE.BufferGeometry();q.setAttribute('position',new THREE.Float32BufferAttribute(P,3));q.computeVertexNormals();return q});[f1,f2].forEach((f,k)=>mesh(OS_GEO.s8[k],f,0,3.2,0,2,.75,2,g,true));cyl(.4,.14,0x9a948a,0,.07,0,g);R.k(x,z,.3)}
function ortThermalbad(){const R=rahmen('Thermalbad'),g=R.g,GE=0xf2c84a,GD=0xd8a030,WE=0xfdf6e4,TU=0x3ac8d0;
  R.sch(0,0,11.6,0xe8dfc8,.06);for(let i=-7;i<=7;i++)for(let j=-5;j<=7;j++)if((i+j)%2===0&&Math.hypot(i*1.4,j*1.4)<11)R.i('box',i*1.4,.07,j*1.4,1.32,.03,1.32,0xd4e4dc);
  /* Badehaus: Mittelbau mit Kuppel und großem Bogen, Flügel mit Bogenfenstern */
  {const H=grp(0,0,-8.9,g);box(14.4,5,3.4,GE,0,2.5,0,H,true);box(14.7,.35,3.7,WE,0,5.1,0,H);box(14.6,.5,3.6,GD,0,.25,0,H);for(let i=0;i<15;i++)box(.24,.7,.24,WE,-6.9+i*.985,5.6,1.65,H);box(14.3,.12,.32,WE,0,6,1.65,H);
    [-6.05,-4.3,-2.95].concat([2.95,4.3,6.05]).forEach(x=>{if(Math.abs(x)===4.3){osBogen(H,x,.5,1.74,1.9,4.1,1.3,2.4,.16,WE);box(1.3,2.4,.06,0x5a8aa0,x,1.7,1.72,H);const c=cyl(.65,.06,0x5a8aa0,x,2.9,1.72,H);c.rotation.x=Math.PI/2;box(.07,3,.08,WE,x,2,1.77,H);box(1.3,.07,.08,WE,x,2.9,1.77,H)}else{osBogen(H,x,.9,1.74,1.15,3.4,.75,1.9,.16,WE);box(.75,1.9,.06,0x5a8aa0,x,1.85,1.72,H);cyl(.37,.06,0x5a8aa0,x,2.8,1.72,H).rotation.x=Math.PI/2}});
    box(5,7,4.2,GE,0,3.5,.1,H,true);osBogen(H,0,0,2.24,5,6,3,3,.3,WE);box(3,3,.1,0x7a5a3a,0,1.5,2.22,H);{const c=cyl(1.48,.1,0x6a9ab0,0,3,2.19,H);c.rotation.x=Math.PI/2}[-.72,.72].forEach(x=>{box(1.3,2.7,.1,0x8a5a32,x,1.35,2.28,H);box(.9,1.2,.12,0x8ac0d0,x,1.8,2.29,H);sph(.07,0xe8c050,x*.25,1.2,2.36,H)});[-1,0,1].forEach(q=>{const b=box(.08,1.5,.1,WE,q*.55,3.65,2.27,H);b.rotation.z=-q*.6});
    [-1,1].forEach(s=>{box(.5,7,.3,WE,s*2.35,3.5,2.28,H);cyl(.2,5.9,WE,s*1.9,2.95,2.55,H,true);sph(.34,WE,s*2.3,7.6,2,H)});box(5.4,.4,4.6,WE,0,7.1,.1,H,true);cyl(2,1,GE,0,7.7,0,H,true);mesh(gDisc,WE,0,8.2,0,2.2,.2,2.2,H);for(let i=0;i<8;i++){const a=(i+.5)/8*6.283;box(.4,.6,.08,0x5a8aa0,Math.sin(a)*1.93,7.75,Math.cos(a)*1.93,H).rotation.y=a}osKuppel(H,2.1,2,0x4a9a8a,0,8.28,0);osRippen(H,4,2.1,2,0xe8c050,0,8.28,0);cyl(.3,.6,WE,0,10.5,0,H);cone(.36,.6,0x4a9a8a,0,11.1,0,H);sph(.14,0xe8c050,0,11.5,0,H);
    [-1,1].forEach(s=>{osKuppel(H,1.2,1,0x4a9a8a,s*6,5.3,-.2);sph(.13,0xe8c050,s*6,6.4,-.2,H)});R.kasten(0,-8.9,14.6,3.6);R.kasten(0,-7.5,5.1,2.2)}
  /* Becken: heller Rand, türkises Wasser, innen Stufen; rundherum begehbar */
  const BZ=-.9,BW=11,BT=6;{[-1,1].forEach(s=>{box(BW+1,.42,.5,0xfaf4e2,0,.21,BZ+s*(BT/2+.25),g,true);box(.5,.42,BT,0xfaf4e2,s*(BW/2+.25),.21,BZ,g);for(let i=0;i<18;i++)R.i('box',-5.1+i*.6,.43,BZ+s*(BT/2+.25),.3,.03,.3,0x2a8aa0);for(let i=0;i<9;i++)R.i('box',s*(BW/2+.25),.43,BZ-2.6+i*.65,.3,.03,.3,0x2a8aa0)});
    box(BW,.3,BT,TU,0,.15,BZ,g);box(BW-1.6,.3,BT-1.6,0x5adce0,.3,.162,BZ+.1,g);[0,1].forEach(i=>box(2.4,.02,.5,0x9aecec,-3.6,.32-i*.004,BZ+BT/2-.3-i*.55,g));R.kasten(0,BZ,BW+1,BT+1);
    /* Wellenringe */
    [[-2.6,-1.6],[2.2,.6],[3.6,-2]].forEach((p,i)=>{const r=new THREE.Mesh(OS_GEO.we=OS_GEO.we||new THREE.TorusGeometry(1,.035,3,18),mat(0xc8f6f6));r.rotation.x=Math.PI/2;g.add(r);bewegt(r,t=>{const f=(t*.35+i*.33)%1,s=.5+f*1.1;r.position.set(p[0],.33-f*.06,p[1]);r.scale.set(s,s,.6*(1-f)+.05)})})}
  /* Badende: zwei spielen Schach auf einem schwimmenden Brett, andere schwimmen und genießen den Wasserstrahl */
  {const y=-1.15;const a=osBad(g,-3.5,y,-.4,Math.PI/2,3,0x2a3a98),b=osBad(g,-.7,y,-.4,-Math.PI/2,0,0xb8302a,{bart:1});[a,b].forEach(m=>{m.al.rotation.x=-.9});osArm(a,'ar',(t,A)=>{A.rotation.x=-1.25-Math.max(0,Math.sin(t*.9))*.35});b.ar.rotation.x=-2.3;b.ar.rotation.z=-.75;
    const S=grp(-2.1,.36,-.4,g);box(1.5,.12,1.5,0x8a5a32,0,0,0,S);box(1.28,.04,1.28,0xf6ecd2,0,.07,0,S);for(let i=0;i<8;i++)for(let j=0;j<8;j++)if((i+j)%2)box(.16,.02,.16,0x4a2e1a,-.56+i*.16,.095,-.56+j*.16,S);[[0,1,0],[0,5,0],[1,3,0],[1,6,0],[2,2,0],[3,4,0],[7,2,1],[7,5,1],[6,1,1],[6,4,1],[5,6,1],[4,3,1]].forEach((p,i)=>{const c=p[2]?0x2a1a12:0xffffff,x=-.56+p[0]*.16,z=-.56+p[1]*.16,h=i%3?.14:.22;cyl(.05,h,c,x,.1+h/2,z,S);sph(.055,c,x,.12+h,z,S)});bewegt(S,t=>{S.position.y=.37+Math.sin(t*1.2)*.025;S.rotation.z=Math.sin(t*.9)*.02});
    const st=osBad(g,3.2,y+.1,-2.6,.2,4,0x3a9a5a);st.al.rotation.x=-.3;st.ar.rotation.x=-.3;osBad(g,4.6,y-.05,-.9,-2.3,2,0x8a4ab0);const ki=osBad(g,1.6,y+.35,1.2,-.4,5,0xf2a230,{s:1});osArm(ki,'ar',(t,A)=>{A.rotation.x=-2.5-Math.sin(t*5)*.3});
    const ri=new THREE.Mesh(new THREE.TorusGeometry(.55,.18,6,14),mat(0xf2f2ee));ri.rotation.x=Math.PI/2;ri.position.set(1.6,.36,1.2);g.add(ri);for(let i=0;i<4;i++){const c=i/4*6.283+.4;box(.4,.3,.22,0xd8302a,1.6+Math.cos(c)*.55,.37,1.2+Math.sin(c)*.55,g).rotation.y=-c}}
  /* Wasserstrahl aus einer Löwenfigur am hinteren Beckenrand, Wasser plätschert */
  [3.2,-4.4].forEach((x,k)=>{const L=grp(x,.4,BZ-BT/2-.3,g);box(1,1.5,.7,0xf0e6cc,0,.75,0,L,true);box(1.2,.16,.9,WE,0,1.55,0,L);sph(.34,GD,0,2,.08,L,1,1,.8);sph(.24,GE,0,1.95,.3,L,1,.9,.7);[-1,1].forEach(s=>{sph(.05,0x2a1a12,s*.12,2.06,.45,L);sph(.1,GD,s*.26,2.3,.1,L)});sph(.06,0x5a3a22,0,1.95,.5,L);
    OS_GEO.st=OS_GEO.st||new THREE.TorusGeometry(1,.085,5,9,Math.PI/2);const s=new THREE.Mesh(OS_GEO.st,mat(0xc8f4f8));s.position.set(0,.02,.42);s.rotation.y=-Math.PI/2;s.scale.set(.85,1.75,.95);L.add(s);const p=grp(x,.34,BZ-BT/2+1,g);sph(.36,0xeafcfc,0,0,0,p,1,.35,1);[0,2.1,4.2].forEach(a=>sph(.12,0xf6ffff,Math.cos(a)*.34,.12,Math.sin(a)*.34,p));bewegt(p,t=>{const q=1+Math.sin(t*9+k)*.16;p.scale.set(q,1+Math.sin(t*13)*.3,q);p.rotation.y=t*2})});
  osDampf(g,-2.6,.4,-1.6,4,2.2,0);osDampf(g,2.8,.4,-.4,4,2,2);
  /* Liegen mit Handtüchern, Sonnenschirme, Bademeisterin, Handtuchregal */
  osLiege(R,-8.8,-2.6,Math.PI/2,0xd8302a,null);osLiege(R,-8.8,-.4,Math.PI/2,0x2a68b8,2);osLiege(R,8.8,-2.4,-Math.PI/2,0xf2c230,4);osLiege(R,8.8,.2,-Math.PI/2,0x3a9a5a,null);osSchirm(R,-9.9,-1.5,0xd8302a,0xfdf6e4);osSchirm(R,9.9,-1.1,0x2a8aa0,0xfdf6e4);
  {const m=euR(R,6.4,4,-2.5,6,{j:0xf6f4ee,h:0xd8302a,st:'kurz',hut:'muetze',hutf:0xd8302a,s:1.3});const w=sph(.06,0xe8b840,0,1.45,.42,m.g);osArm(m,'ar',(t,A)=>{A.rotation.x=-2.5-Math.sin(t*2)*.25});
    const S=grp(8.1,0,3.9,g);box(.14,2.2,.14,0xf2f2ee,0,1.1,0,S,true);const r=new THREE.Mesh(new THREE.TorusGeometry(.5,.15,6,14),mat(0xd8302a));r.position.set(0,1.5,.16);S.add(r);[0,1.57,3.14,4.71].forEach(a=>{box(.3,.32,.32,0xf6f4ee,Math.cos(a)*.5,1.5+Math.sin(a)*.5,.16,S).rotation.z=a});S.rotation.y=-.5;R.k(8.1,3.9,.5)}
  {const S=grp(-7.8,0,4.6,g);S.rotation.y=2.3-Math.PI/2+.6;box(2.4,2.3,.12,0x9a6a3a,0,1.15,-.4,S,true);[.2,.95,1.7].forEach((y,k)=>{box(2.4,.08,.8,0xb8804a,0,y,0,S);for(let i=0;i<4;i++){box(.5,.16,.6,[0xd8302a,0xf6f4ee,0x2a8aa0,0xf2c230][(i+k)%4],-.85+i*.57,y+.12,0,S);box(.48,.14,.58,[0xf6f4ee,0x3a9a5a,0xf2a0b8,0xf6f4ee][(i+k)%4],-.85+i*.57,y+.27,0,S)}});R.kasten(-7.8,4.6,2.5,1.1,2.3-Math.PI/2+.6);
    const b=osBad(g,-5.4,0,5.4,2.6,1,0xe84a8a,{});R.k(-5.4,5.4,.6);box(.5,.7,.1,0xf6f4ee,0,-.9,.1,b.al);b.al.rotation.x=-.8}
  osBank(R,4.6,6.8,Math.PI-.3,[[-.5,16],[.6,18,{s:1}]]);
  [[-3.4,-6.2],[3.4,-6.2],[-3.6,5],[3.6,5]].forEach((p,i)=>{const G=[0x2f7a34,0x3a8a3e];if(i<2){box(.9,.7,.9,0xfaf4e2,p[0],.35,p[1],g,true);R.i('sph',p[0],1.35,p[1],.62,.8,.62,G[i]);R.k(p[0],p[1],.55)}else{cyl(.55,.6,0xc87a4a,p[0],.3,p[1],g,true);for(let k=0;k<6;k++)R.i('sph',p[0]+Math.cos(k)*.3,.75,p[1]+Math.sin(k)*.3,.22,.2,.22,[0xf27aa0,0xffffff,0xf2c230][k%3]);R.k(p[0],p[1],.6)}});
  euFahne(...R.P(-4.4,9.6),'hu',4.8);[[-10.6,4.2],[10.6,3.8],[-9.4,7]].forEach(p=>{const q=R.P(p[0],p[1]);baum(q[0],q[1],5,.7)});
  {const q=R.P(0,-4);flieger(q[0],q[1],7,11,3,.4,0xf4f4f4,0x9aa0a6)}
  deRand(R,44,10.4,12,(x,z)=>z<-5)}

/* ---------- Küste mit Inseln: flaches türkises Wasser mit Felseninseln und Pinien, Segelboot, Steinhäuser mit roten Dächern, Badesteg, Schnorcheln, Delfin, Fischstand ---------- */
/* Delfin (schaut nach +x) */
function osDelfin(par){const g=grp(0,0,0,par),D=0x5a7a98,H=0xd8e4ec;sph(.5,D,0,0,0,g,2,.75,.7);sph(.4,H,.1,-.14,0,g,2,.6,.62);sph(.32,D,.95,.04,0,g,1.1,.9,.9);const s=cyl(.1,.5,D,1.38,-.04,0,g);s.rotation.z=Math.PI/2;cone(.2,.5,D,-.1,.5,0,g).rotation.z=.5;sph(.2,D,-1.05,0,0,g,1.6,.7,.6);[-1,1].forEach(z=>{const f=box(.34,.06,.42,D,-1.42,.04,z*.2,g);f.rotation.y=z*.5;const q=box(.24,.06,.5,D,.35,-.25,z*.4,g);q.rotation.x=z*.5;sph(.05,0x111111,1.12,.1,z*.24,g)});return g}
/* Schnorchelnde Person: liegt flach im Wasser, Maske und Schnorchel */
function osSchnorchler(par,x,z,rot,i,col,ph){const w=grp(x,.02,z,par);w.rotation.y=rot;const k=grp(0,0,0,w);k.rotation.x=1.42;const m=osBad(k,0,-1.3,0,0,i,col,{s:.95});m.g.position.y=-1.3;m.g.traverse(o=>{if(o.isMesh)o.castShadow=false});cyl(.05,.75,0xf2c230,.5,.28,.25,m.kopf).rotation.x=-1.45;box(1.05,.1,.12,0x2a2a2e,0,.06,-.5,m.kopf);[m.bl,m.br].forEach((b,j)=>{b.children[1].material=mat(0xf2a230);b.children[1].scale.set(.4,.14,.8);b.children[1].position.z=.25;b.rotation.x=j?.18:-.18});m.al.rotation.x=-2.6;m.ar.rotation.x=-2.6;
  bewegt(w,t=>{w.position.y=.02+Math.sin(t*1.4+ph)*.05;w.position.x=x+Math.sin(t*.35+ph)*.5*Math.sin(rot);w.position.z=z+Math.sin(t*.35+ph)*.5*Math.cos(rot)});return w}
function osInsel(R,x,z,r,h,pin){const F=[0xb8b0a0,0xa8a090,0xc4bcac];for(let i=0;i<8;i++){const a=i/8*6.283;R.i('sphT',x+Math.cos(a)*r*.72,.2,z+Math.sin(a)*r*.72,r*.42,h*(.45+(i%3)*.12),r*.4,F[i%3],a)}sph(1,F[0],x,.1,z,R.g,r*.85,h,r*.8);sph(1,0x8aa85a,x,h*.42,z,R.g,r*.62,h*.72,r*.6);
  (pin||[]).forEach(p=>{const q=R.P(x+p[0],z+p[1]),s=p[2],y0=h*.75;inst('cyl',q[0],y0+1.5*s,q[1],.2*s,3.4*s,.2*s,0x8a5a3a);inst('sph',q[0],y0+3.6*s,q[1],2*s,.75*s,2*s,0x3a6a3a);inst('sph',q[0]+.5*s,y0+4.1*s,q[1],1.3*s,.6*s,1.3*s,0x447a40)});for(let i=0;i<6;i++)R.i('blm',x+Math.cos(i*1.1)*r*.4,h*.98,z+Math.sin(i*1.1)*r*.4,.22,.22,.22,i%2?0x6a9a4a:0xb06ac0)}
function ortInselkueste(){const R=rahmen('Küste mit Inseln'),g=R.g,WZ=-3.9,RX=9.6,RZ=6.2,ST=0xe6d8bc,DA=0xd0542e;
  R.sch(0,0,12.6,0xe6dcc0,.06);for(let i=0;i<90;i++){const a=i*2.4,q=6.6+(i*.7548%1)*5.6,x=Math.cos(a)*q,z=Math.sin(a)*q;if(Math.pow(x/RX,2)+Math.pow((z-WZ)/RZ,2)<1.15||Math.hypot(x-4.6,z-8.3)<1.7||Math.hypot(x+7.8,z-6.6)<1.7)continue;R.i('sph',x,.07,z,.2+i%3*.06,.08,.18,[0xffffff,0xd8ccb0,0xc4bca8][i%3],i)}
  /* Wasser: heller Saum, türkis, in der Mitte tiefer */
  mesh(gDisc,0xf4eed8,0,.055,WZ,RX+.8,.11,RZ+.8,g);mesh(gDisc,0x8ae4e0,0,.08,WZ,RX,.16,RZ,g);mesh(gDisc,0x4acad6,0,.09,WZ-.1,RX*.86,.165,RZ*.83,g);mesh(gDisc,0x2aa8c8,.6,.1,WZ-.5,RX*.62,.17,RZ*.6,g);
  const SX=-5.2;{const n=52;let pa=null;for(let i=0;i<=n;i++){const a=i/n*6.283,x=Math.cos(a)*(RX+.3),z=WZ+Math.sin(a)*(RZ+.3);if(Math.abs(x-SX)>1.9||z<WZ)R.i('sph',Math.cos(a)*(RX+.6),.12,WZ+Math.sin(a)*(RZ+.6),.36+i%3*.1,.24,.34,[0xc4bcac,0xb0a898,0xd8d0c0][i%3],a);if(pa&&(Math.abs((x+pa[0])/2-SX)>1.6||z<WZ))R.linie(pa[0],pa[1],x,z,.22);pa=[x,z]}}
  /* drei Felseninseln mit Pinien */
  osInsel(R,-6.2,-6.3,1.5,1.1,[[-.2,0,.6],[.7,.4,.42]]);osInsel(R,3.4,-4.7,1.7,1.4,[[-.3,-.2,.7],[.7,.5,.5],[.2,-.9,.42]]);osInsel(R,7.9,-1.5,.65,.6,[]);
  /* Segelboot fährt um die große Insel */
  {const B=bahn(Array.from({length:36},(_,i)=>{const a=-i/36*6.283;return[3.6+Math.cos(a)*3.5,-4.7+Math.sin(a)*3.3]})),b=grp(0,0,0,g),k=grp(0,.16,0,b);k.scale.setScalar(.62);const m=new THREE.Mesh(wkRumpfGeo(4.2,1.5,.8,.5,0xf6f4ee),wkVMat());k.add(m);box(2.6,.08,.9,0xb8804a,-.1,-.12,0,k);cyl(.06,4.6,0x8a5a32,.4,2.1,0,k);box(1.9,.07,.07,0x8a5a32,-.5,.75,0,k);
    OS_GEO.se=OS_GEO.se||(()=>{const q=new THREE.BufferGeometry(),V=[0,0,0,-1,0,0,0,1,0,0,0,0,0,1,0,-1,0,0];q.setAttribute('position',new THREE.Float32BufferAttribute(V,3));q.computeVertexNormals();return q})();mesh(OS_GEO.se,0xffffff,.34,.85,.02,1.8,3.4,1,k);mesh(OS_GEO.se,0xd8302a,.5,.9,.02,-1.3,2.8,1,k);
    const f=osSitz(k,-1,.1,Math.PI/2,9,.25,{s:1});f.al.rotation.x=-1;osSitz(k,-.1,-.2,Math.PI/2,11,.2,{s:.8});bewegt(b,t=>{const p=B.at(t*.8);b.position.set(p[0],Math.sin(t*1.5)*.03,p[1]);b.rotation.y=Math.atan2(-p[3],p[2]);k.rotation.x=.08+Math.sin(t*1.1)*.05})}
  /* Delfin springt im Bogen, Wasser spritzt */
  {const w=grp(-2.8,0,-4.6,g),d=osDelfin(w);d.scale.setScalar(.9);const s=grp(0,.2,0,w);[0,1,2,3,4].forEach(i=>sph(.13,0xf4ffff,Math.cos(i*1.257)*.4,.1+i%2*.14,Math.sin(i*1.257)*.4,s));bewegt(d,t=>{const f=(t*.28)%1,u=Math.min(1,f*2.2),a=u*Math.PI;d.position.set(-1.4+u*2.8,-1.5+Math.sin(a)*3.4,0);d.rotation.z=Math.cos(a)*1.1});bewegt(s,t=>{const f=(t*.28)%1,u=Math.min(1,f*2.2),e=Math.max(0,1-Math.abs(u-.14)*9)+Math.max(0,1-Math.abs(u-.86)*9);s.position.x=u<.5?-.95:1.0;s.scale.setScalar(.01+e)})}
  /* Steinhäuser mit roten Dächern und Turm am hinteren Ufer */
  {const H=[[-9.6,-9.2,.75,3.6,2.8,4.4,{tuerX:-.8,laden:0x3a7a5a,tuer:0x3a7a5a}],[5,-11.6,-.15,3.8,2.8,5.6,{tuerX:.85,wand:0xf0e6d0,laden:0x3a6a9a,tuer:0x3a6a9a}],[-5.2,-11.7,.2,3.6,2.8,5.4,{tuerX:-.8,wand:0xf0e6d0,laden:0x7a3a2a,kamin:1}]];H.forEach(h=>{osHaus(g,h[0],h[1],h[2],h[3],h[4],h[5],Object.assign({wand:ST,dach:DA,winkel:.45,blumen:1},h[6]));R.kasten(h[0],h[1],h[3]+.2,h[4]+.2,h[2])});
    const T=grp(0,0,-12,g);box(2.4,8,2.4,ST,0,4,0,T,true);for(let i=0;i<7;i++)box(2.46,.05,2.46,0xcabb9a,0,1+i*1,0,T);[0,1,2,3].forEach(i=>{const q=grp(0,0,0,T);q.rotation.y=i*Math.PI/2;box(1,1.2,.1,0x4a5a6a,0,6.2,1.22,q);box(1.2,.14,.2,0xf6eeda,0,5.55,1.22,q);if(i){box(.7,1,.1,0xf6eeda,0,3,1.2,q);box(.5,.8,.12,0x4a5a6a,0,3,1.22,q)}else{box(1.3,2.8,.1,0xf6eeda,0,1.4,1.2,q);box(1,2.7,.14,0x7a4a2a,0,1.35,1.22,q)}});box(2.8,.25,2.8,0xf6eeda,0,8.05,0,T);const D=new THREE.Mesh(OS_GEO.p4=OS_GEO.p4||new THREE.ConeGeometry(1,1,4),mat(DA));D.position.y=9.2;D.scale.set(1.95,2.1,1.95);D.rotation.y=Math.PI/4;D.castShadow=true;T.add(D);R.kasten(0,-12,2.6,2.6)}
  wkFass(g,8.7,-9,1);wkFass(g,9.6,-8.3,.9);wkKiste(g,8,-9.9,1,.3,0x2a68b8);R.k(9.1,-8.7,.8);R.k(8,-9.9,.7);
  /* Badesteg mit Leiter; ein Kind sitzt am Ende, Handtuch */
  {const a=R.P(SX,3.6),b=R.P(SX,-1.2);steg(a[0],a[1],b[0],b[1],2.8,0xc89a5a);const m=osBad(g,SX-.6,.18,-.75,Math.PI,5,0xf2c230,{s:1,sitzt:1});m.g.position.y=.3-.73+.0;box(.8,.03,1.4,0x2a8aa0,SX-.5,.29,.6,g);[-.2,.2].forEach(d=>cyl(.04,1.5,0xd8dce0,SX+.6+d,.6,-1.5,g));
    const w=euFig(SX+.75,.6,-.2+Math.PI,heuteO(2,{s:1.3,y:.22,j:0xf6f4ee}),g);R.k(SX+.75,.6,.45);R.k(SX-.6,-.75,.45);osArm(w,'ar',(t,A)=>{A.rotation.x=-2.5-Math.sin(t*3)*.3})}
  /* Schnorchelnde und eine Schwimmerin mit Ball */
  osSchnorchler(g,-2.4,-1.9,1.2,0,0xd8302a,0);osSchnorchler(g,-8,-3.4,.3,3,0x2a68b8,2);{const m=osBad(g,-1.2,-1.35,.4,-.6,2,0x8a4ab0,{});m.al.rotation.x=-1.2;m.ar.rotation.x=-1.2;const b=grp(-1.75,.5,1.15,g);sph(.34,0xf6f4ee,0,0,0,b);sph(.35,0xd8302a,0,0,0,b,1,.35,1);bewegt(b,t=>{b.position.y=.42+Math.abs(Math.sin(t*2.2))*.8})}
  /* Fischstand: Fische auf Eis, Muscheln, Zitronen */
  {const S=osStand(R,8.4,5.2,-2.3,3.6,0x2a68b8,0xf6f4ee,0xb8c8d0);box(3.4,.16,1,0xeaf6fa,0,1.14,0,S);[0,1,2,3,4,5].forEach(i=>wkFisch(S,-1.4+i*.42,1.3,i%2?.2:-.15,.8,1.3,[0xb0b8c0,0xe88a6a,0x9ab0c8][i%3]));[0,1,2,3].forEach(i=>sph(.11,i%2?0x3a3a4a:0xf2d8c0,1.2+(i%2)*.24,1.28,-.2+i*.16,S,1,.5,1.2));[0,1].forEach(i=>sph(.1,0xf2d830,1.5,1.28,.3-i*.2,S,1.3,1,1));
    const v=grp(0,0,0,g);const c=Math.cos(-2.3),s=Math.sin(-2.3);const m=euR(R,8.4-1.2*s,5.2-1.2*c,-2.3,13,{schuerze:1,s:1.3,st:'kurz',hut:'muetze',hutf:0x2a68b8});wkFisch(m.ar,0,-.95,.1,.8,1.57,0xb0b8c0);osArm(m,'ar',(t,A)=>{A.rotation.x=-1.3+Math.sin(t*1.8)*.2});euR(R,6.2,4.2,.95,15,{korb:1,s:1.3})}
  /* Strand: Handtücher mit Leuten, Schirm, Kisten mit Netz, Schlauchboot, Pinien */
  [[4.6,8.3,-.5,0xf2c230],[-7.8,6.6,.4,0xd8302a]].forEach((p,k)=>{const t=grp(p[0],0,p[1],g);t.rotation.y=p[2];box(1.3,.05,2.6,p[3],0,.09,0,t);[-.9,0,.9].forEach(q=>box(1.31,.055,.2,0xffffff,0,.09,q,t));const m=osBad(t,0,0,-.6,Math.PI,k*4+1,k?0x3a9a5a:0x2a68b8,{sitzt:1,s:k?1.3:1});m.g.position.y=.1-.73*(k?1.3:1);m.g.rotation.y=k?0:Math.PI;R.k(p[0],p[1],.9)});
  osSchirm(R,-9.6,5.2,0x2a9ac8,0xffffff);osSchirm(R,6.6,8.9,0xd8302a,0xffffff);
  {const k=grp(-3.7,0,6.2,g),c=osBad(k,0,0,0,2.4,7,0x2a9ac8,{s:1});osArm(c,'ar',(t,A)=>{A.rotation.x=-1+Math.sin(t*3)*.4});R.k(-3.7,6.2,.5);const b=grp(-2.9,0,5.1,g);[[0,0],[.6,.1],[.3,.5]].forEach(p=>{cyl(.24,.44,0xdcc890,p[0],.22,p[1],b);cone(.22,.3,0xdcc890,p[0],.58,p[1],b)});box(.8,.3,.2,0xdcc890,.3,.15,.25,b);cyl(.16,.3,0xd8302a,-.5,.15,.5,b);R.k(-2.7,5.3,.65)}
  wkKiste(g,10.6,2.4,1,.4,0x2a68b8);wkNetz(g,10,1.2,3.6,1.8,1.4,.3,1,0x3a8a7a);R.k(10.6,2.4,.7);
  [[-11.2,2,.62],[11.2,-4.6,.6],[-11.6,-4.4,.6],[-5.2,10,.62]].forEach(p=>{const q=R.P(p[0],p[1]);pinie(q[0],q[1],p[2])});osFahne(R,3.9,10.6,'hr',4.8);
  {const q=R.P(-1,-5);flieger(q[0],q[1],6,7.6,0,.5,0xf8f8f6,0x9aa0a6);flieger(q[0],q[1],8,9,2.4,.4,0xf8f8f6,0x9aa0a6)}
  deRand(R,34,11.6,12.8,(x,z)=>z<-6||Math.abs(x)<3)}

function etappeOST(){[ortMusikpavillon,ortTuchhallen,ortStatuenbruecke,ortThermalbad,ortInselkueste].forEach(f=>{try{f()}catch(e){console.error('Fehler in '+f.name+':',e)}})}
/* ---------- Teil sk.js ---------- */
/* ==================== Gebiet Skandinavien (5 Orte, Kürzel sk) ==================== */
/* Lokale Koordinaten je Ort: +z zeigt zum Stichweg (Eingang). Der Streifen |x|<2.5 vom Eingang bis etwa zur Mitte bleibt frei. */
const SK_ROT=0xac3426,SK_W=0xf6f4ee,SK_FLECHTE=[0xd8dcc4,0xe4e6d2,0xc8d0b0];
/* geschlossene, runde Laufbahn durch die Punkte P */
function skRund(P,st){const n=P.length,o=[];for(let i=0;i<n;i++){const a=P[(i+n-1)%n],b=P[i],c=P[(i+1)%n],d=P[(i+2)%n],k=Math.max(2,Math.ceil(Math.hypot(c[0]-b[0],c[1]-b[1])/st));for(let j=0;j<k;j++){const t=j/k,f=q=>.5*(2*b[q]+(c[q]-a[q])*t+(2*a[q]-5*b[q]+4*c[q]-d[q])*t*t+(3*b[q]-a[q]-3*c[q]+d[q])*t*t*t);o.push([f(0),f(1)])}}return o}
/* fester Zufall 0..1 je Nummer */
function skZ(i){const v=Math.sin(i*12.9898+4.1)*43758.5453;return v-Math.floor(v)}
/* Bodenbewuchs streuen (instanziert); lässt Zugang, Wasser und alles Feste frei; arten: g Gras, b Blume, h Heide, f Flechte, s Stein, m Moos, w Wollgras, p Pilz, e Blaubeere */
function skStreu(R,n,r0,r1,arten,ohne){for(let i=0;i<n;i++){const a=i*2.39996+r1,q=Math.sqrt(r0*r0+(r1*r1-r0*r0)*skZ(i+r0*7)),x=Math.cos(a)*q,z=Math.sin(a)*q;if(Math.abs(x)<2.2&&z>0)continue;if(ohne&&ohne(x,z))continue;const p=R.P(x,z);if(imSee(p[0],p[1],.9)||wegAbstand(p[0],p[1])<.4)continue;
  const h=hindernisse(p[0],p[1]);if(Math.hypot(h[0]-p[0],h[1]-p[1])>.25)continue;const k=arten[i%arten.length],s=.8+skZ(i*3)*.5;
  if(k==='g'){for(let j=0;j<3;j++)R.i('con',x+(j-1)*.17,.28*s,z+(j%2)*.16,.08,.56*s,.08,j%2?0x4aa040:0x5cae48)}
  else if(k==='b'){R.i('cyl',x,.2*s,z,.03,.4*s,.03,0x3f9a46);R.i('blm',x,.42*s,z,.14,.1,.14,BLF[i%6])}
  else if(k==='h'){R.i('sph',x,.18*s,z,.46*s,.22*s,.46*s,0x6a8a4a);R.i('blm',x+.16,.34*s,z+.1,.16,.12,.16,0xa04ab0);R.i('blm',x-.18,.32*s,z-.08,.15,.11,.15,0xc070c8)}
  else if(k==='f'){R.i('blm',x,.07,z,.5*s,.14,.42*s,SK_FLECHTE[i%3],i);R.i('blm',x+.4,.06,z+.25,.28*s,.12,.26*s,SK_FLECHTE[(i+1)%3],i)}
  else if(k==='s')R.i('sph',x,.14*s,z,.32*s,.2*s,.27*s,[0x9aa0a6,0x8a8f90,0xa8a49a][i%3],i);
  else if(k==='m')R.i('blm',x,.05,z,.6*s,.14,.5*s,0x5f9a3a,i);
  else if(k==='w'){R.i('cyl',x,.4*s,z,.02,.8*s,.02,0x6a9a4a);R.i('blm',x,.84*s,z,.1,.11,.1,0xffffff)}
  else if(k==='p'){R.i('cyl',x,.16*s,z,.07,.32*s,.07,0xf0e8d8);R.i('sph',x,.34*s,z,.2*s,.12*s,.2*s,[0xa8703a,0xd8302a,0xe8b040][i%3])}
  else if(k==='e'){R.i('sph',x,.24*s,z,.46*s,.28*s,.46*s,0x4a8a3e);for(let j=0;j<4;j++)R.i('blm',x+Math.cos(j*1.7)*.36*s,.34*s+(j%2)*.08,z+Math.sin(j*1.7)*.36*s,.07,.07,.07,0x34347e)}}}
/* Giebelkörper (Dreiecksprisma, First entlang x) und Satteldach mit geschlossenen Giebeln */
let SK_PR=null;
function skDach(g,w,d,y0,a,dach,wand,ov){ov=ov||.45;if(!SK_PR){const P=[[-.5,0,-.5],[-.5,0,.5],[-.5,1,0],[.5,0,-.5],[.5,0,.5],[.5,1,0]],F=[[0,1,2],[3,5,4],[1,4,5],[1,5,2],[0,2,5],[0,5,3]],v=[];F.forEach(f=>f.forEach(i=>v.push(P[i][0],P[i][1],P[i][2])));SK_PR=new THREE.BufferGeometry();SK_PR.setAttribute('position',new THREE.Float32BufferAttribute(v,3));SK_PR.setAttribute('uv',new THREE.Float32BufferAttribute(new Float32Array(F.length*6),2));SK_PR.computeVertexNormals()}
  const h=d/2*Math.tan(a),q=d/2+ov;mesh(SK_PR,wand,0,y0,0,w,h,d,g,true);[-1,1].forEach(s=>{const r=box(w+ov*2,.2,q/Math.cos(a),dach,0,y0+h-q/2*Math.tan(a)+.12,s*q/2,g,true);r.rotation.x=s*a});box(w+ov*2+.04,.16,.4,dk(dach,.85),0,y0+h+.2,0,g);return h}
/* Fenster mit weißem Rahmen und Kreuz (schaut nach +z) */
function skFenster(g,x,y,z,w,h,ry){const f=grp(x,y,z,g);f.rotation.y=ry||0;box(w+.28,h+.28,.1,SK_W,0,0,0,f);box(w,h,.14,0x9ccbe0,0,0,0,f);box(.07,h,.18,SK_W,0,0,0,f);box(w,.07,.18,SK_W,0,h*.12,0,f);return f}
/* falunrotes Holzhaus: weiße Ecken und Rahmen, Steinsockel, Schornstein; o: rot, w, d, h, tuer (x), dach, tuerf, veranda */
function skHaus(R,x,z,o){const w=o.w||5,d=o.d||4.2,h=o.h||3.4,g=grp(x,0,z,R.g),V=o.wand||SK_ROT;g.rotation.y=o.rot||0;
  box(w+.16,.35,d+.16,0x8a8880,0,.17,0,g);box(w,h,d,V,0,.3+h/2,0,g,true);const n=Math.round(w/.62);for(let i=1;i<n;i++)[-1,1].forEach(s=>box(.07,h,.06,dk(V,.84),-w/2+i*w/n,.3+h/2,s*d/2,g));
  [-1,1].forEach(a=>[-1,1].forEach(b=>box(.3,h+.04,.3,SK_W,a*w/2,.3+h/2,b*d/2,g)));const a=o.a||.72,gh=skDach(g,w,d,h+.3,a,o.dach||0x4a4a50,V);
  [-1,1].forEach(s=>{[-1,1].forEach(q=>{const L=(d/2+.45)/Math.cos(a),b=box(.12,.26,L,SK_W,s*(w/2+.46),h+.3+gh-(d/2+.45)/2*Math.tan(a)+.08,q*(d/2+.45)/2,g);b.rotation.x=q*a});skFenster(g,s*(w/2+.02),h+.3+gh*.3,0,.7,.7,Math.PI/2);skFenster(g,s*(w/2+.02),1.9,0,.95,1.1,Math.PI/2)});
  const tx=o.tuer||0;box(1.5,2.9,.1,SK_W,tx,1.6,d/2+.03,g);box(1.2,2.7,.14,o.tuerf||0x3a6a5a,tx,1.6,d/2+.04,g);box(.7,.8,.18,0x9ccbe0,tx,2.3,d/2+.04,g);sph(.07,0xd8b040,tx+.42,1.5,d/2+.14,g);box(1.6,.25,.8,0xa8a49a,tx,.12,d/2+.4,g);
  [-w*.34,w*.34].forEach(fx=>{if(Math.abs(fx-tx)>1.3){skFenster(g,fx,1.95,d/2+.03,.95,1.15);box(1.2,.24,.3,SK_W,fx,1.14,d/2+.2,g);for(let i=0;i<4;i++)sph(.14,[0xe0304a,0xf27aa0,0xf6f4ee,0xf2c230][(i+Math.round(x+9))%4],fx-.4+i*.27,1.34,d/2+.22,g,1,.9,1)}skFenster(g,fx,1.95,-d/2-.03,.95,1.15)});
  box(.75,1.7,.75,0xa85a44,w*.22,h+gh+.1,-d*.12,g,true);box(.9,.16,.9,0x6a3a2e,w*.22,h+gh+.98,-d*.12,g);R.kasten(x,z,w+.3,d+.3,o.rot||0);return{g,y:h+gh+1.2,sx:w*.22,sz:-d*.12}}
/* kleines Ruderboot (Bug +x) mit Bänken und Rudern */
function skBoot(par,x,y,z,ry,col,L){L=L||3.8;const g=grp(x,y,z,par);g.rotation.y=ry||0;const m=new THREE.Mesh(wkRumpfGeo(L,L*.4,.62,.22,col),wkVMat());m.castShadow=true;m.position.y=.34;g.add(m);[-.25,.2].forEach(u=>box(.3,.07,L*.34,0xd8b480,u*L,.2,0,g));[-1,1].forEach(s=>{const r=cyl(.035,2.4,0xd8b480,-.1,.36,s*L*.17,g);r.rotation.z=Math.PI/2-.08;box(.5,.05,.2,0xd8b480,-1.35,.28,s*L*.17,g)});return g}
/* Möwe, die auf etwas sitzt (Ort-Koordinaten) */
function skMoewe(R,x,y,z,ry){const v=vogelM(R.g,0xf4f4f4,0xffffff,1.7);v.position.set(x,y,z);v.rotation.y=ry||0;return v}
/* Gegenstand in einer Hand: Gruppe am Handende */
function skHand(m,arm){return grp(0,-.8,.1,m[arm||'ar'])}

/* ---------- Fjord mit Fähre ---------- */
/* Felsmassiv mit steilen, kantigen Wänden und grüner Kuppe (Ecken-Farben) */
/* leuchtend helles Teil ohne Schatten (Wasserfall) */
const SK_HM={};
function skHell(c,w,h,d,x,y,z,par){const m=new THREE.Mesh(gBox,SK_HM[c]=SK_HM[c]||new THREE.MeshBasicMaterial({color:c}));m.scale.set(w,h,d);m.position.set(x,y,z);par.add(m);return m}
function skFels(par,x,z,r,h,n,sx,sz,rot){const N=11,LV=[[1.02,-.05],[1,.02],[.95,.3],[.9,.62],[.8,.84],[.56,.96]],P=[],C=[],gr=[0x8a9096,0x7c8288,0x969ca0,0x868a88].map(c=>new THREE.Color(c)),gn=[0x5c9a44,0x6aa84c,0x528e3e].map(c=>new THREE.Color(c));
  const pt=(j,i)=>{i=i%N;const a=i/N*6.283+(j%2)*.12,q=r*LV[j][0]*(.84+.3*skZ(n*31+i*7))*(.96+.08*skZ(n*5+i*3+j*11));return[Math.cos(a)*q,h*LV[j][1]*(j>2?.9+.2*skZ(n*13+i*5+j):1),Math.sin(a)*q]};
  const tri=(a,b,c,f)=>{[a,b,c].forEach(p=>{P.push(p[0],p[1],p[2]);C.push(f.r,f.g,f.b)})};
  for(let j=0;j<5;j++)for(let i=0;i<N;i++){const a=pt(j,i),b=pt(j,i+1),c=pt(j+1,i+1),d=pt(j+1,i),f=j>=4?gn[(i+n)%3]:j===3&&skZ(n+i*9)>.45?gn[i%3]:gr[(i*3+j+n)%4];tri(a,d,b,f);tri(b,d,c,j<3?gr[(i+j*3+n+1)%4]:f)}
  const t=[0,h*1.06,0];for(let i=0;i<N;i++)tri(pt(5,i),t,pt(5,i+1),gn[(i*2+n)%3]);
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.computeVertexNormals();const m=new THREE.Mesh(g,wkVMat());m.position.set(x,0,z);m.scale.set(sx||1,1,sz||1);m.rotation.y=rot||0;m.castShadow=true;par.add(m);return m}
/* Fährschiff mit zwei gleichen Enden (fährt vor und zurück, ohne zu wenden), Leute auf dem Oberdeck */
function skFaehre(par){const g=grp(0,0,0,par),W=0xf6f6f2,B=0x1f5f9a;box(7.4,.9,3.3,B,0,.45,0,g,true);box(7.5,.2,3.4,W,0,.98,0,g);[-1,1].forEach(s=>{box(1.4,.8,2.6,B,s*4.1,.5,0,g);box(1.1,.7,1.7,B,s*4.9,.5,0,g);box(2.2,.14,2.5,0x8a8f96,s*4.5,.98,0,g);const k=box(.14,1.5,2.4,0xf2c230,s*5.5,1.5,0,g);k.rotation.z=s*-.25});
  box(4.4,1.5,3,W,0,1.8,0,g,true);for(let i=0;i<5;i++)box(.6,.6,3.04,0x2a3a4a,-1.7+i*.85,1.95,0,g);box(5.6,.16,3.3,0xc8302a,0,2.62,0,g);
  [-1,1].forEach(s=>{box(5.6,.07,.07,W,0,3.4,s*1.6,g);box(5.6,.05,.05,W,0,3.05,s*1.6,g);for(let i=0;i<5;i++)box(.07,.8,.07,W,-2.7+i*1.35,3,s*1.6,g);box(.07,.07,3.2,W,s*2.75,3.4,0,g)});
  box(1.5,1.4,2,W,0,3.4,0,g,true);box(1.54,.5,2.04,0x2a3a4a,0,3.65,0,g);box(1.9,.14,2.4,0xc8302a,0,4.15,0,g);cyl(.06,1.5,0xd8dce0,0,4.9,0,g);box(.9,.12,.18,0xd8dce0,0,5.68,0,g);cyl(.3,1.2,0xf2c230,-1.4,3.3,-.8,g);cyl(.31,.25,B,-1.4,3.7,-.8,g);
  [[-2.2,.8,.2,3],[2.2,.9,-.3,6],[1.6,-.9,2.9,9],[2.3,-.2,1.5,13]].forEach(p=>mfig(p[0],p[1],p[2],heuteO(p[3],{s:.85,y:2.7}),g));
  const f=grp(-2.7,3.4,0,g);cyl(.03,1.5,0xd8dce0,0,.7,0,f);const t=grp(0,1.2,0,f);t.rotation.y=Math.PI;euTuch(t,'no',.8,.5);[-1,1].forEach(s=>{const r=new THREE.Mesh(new THREE.TorusGeometry(.26,.08,5,10),mat(0xf08a1a));r.position.set(s*1.3,3.1,1.66);g.add(r)});return g}
/* Bootshaus: Tor zum Wasser (+x), Fenster und Netze hinten */
function skBootshaus(R,x,z,ry,col){const g=grp(x,0,z,R.g);g.rotation.y=ry;const L=3.9,d=3.1,h=2.5;box(L+.2,.3,d+.2,0x7a5a3a,0,.15,0,g);box(L,h,d,col,0,.3+h/2,0,g,true);for(let i=1;i<6;i++)[-1,1].forEach(s=>box(.06,h,.05,dk(col,.84),-L/2+i*L/6,.3+h/2,s*d/2,g));[-1,1].forEach(a=>[-1,1].forEach(b=>box(.24,h,.24,SK_W,a*L/2,.3+h/2,b*d/2,g)));const gh=skDach(g,L,d,h+.3,.78,0x4e5258,col,.35);
  box(.1,2.1,2.1,SK_W,L/2+.02,1.4,0,g);box(.14,1.95,.9,0x5a3a26,L/2+.03,1.35,.48,g);box(.14,1.95,.9,0x5a3a26,L/2+.03,1.35,-.48,g);skFenster(g,-L/2-.02,1.8,-.6,.7,.8,Math.PI/2);box(.1,2,.9,SK_W,-L/2-.02,1.3,.7,g);box(.14,1.86,.74,0x3a5a7a,-L/2-.02,1.25,.7,g);skFenster(g,-L/2-.02,h+.3+gh*.35,0,.4,.4,Math.PI/2);skFenster(g,0,1.8,d/2+.02,.8,.8);R.kasten(x,z,L+.3,d+.3,ry);return g}
function ortFjordFaehre(){const R=rahmen('Fjord mit Fähre'),g=R.g;
  /* Ende des Fjords rund auslaufen lassen (gleiche Höhen wie das Wasserband) */
  mesh(gDisc,0xb9a577,9.8,.027,-9.5,8.7,.054,8.7,g);mesh(gDisc,WASSER,9.8,.04,-9.5,8,.08,8,g);mesh(gDisc,0x6ec0ea,9.8,.043,-9.5,4,.086,4,g);
  R.sch(0,2.4,5.6,0xb8b4a8,.05);
  /* steile Felswände auf der anderen Seite, grüne Kuppen */
  [[19.4,-19.6,6,8.4,1],[9.6,-25.4,7.2,13,2],[-.4,-31,6.2,10,3],[-8,-37.5,5,7,4],[22.6,-9.4,4.6,5.4,5],[26,-16,4,6.4,6],[15.4,-29.6,5.6,9.6,7],[21.4,-2.4,2.6,2.6,8]].forEach(f=>{skFels(g,f[0],f[1],f[2],f[3],f[4]);R.k(f[0],f[1],f[2]*.95)});
  [[19,-20,8.6],[10,-27,13.4],[-.6,-32,10.2],[22.8,-9.8,5.5],[15.6,-30.4,9.8],[-8,-38,7.2]].forEach((p,i)=>{for(let k=0;k<3;k++){const x=p[0]+Math.cos(k*2.1+i)*1.8,z=p[1]+Math.sin(k*2.1+i)*1.6,s=.5+skZ(i*4+k)*.25,y=p[2]-.5;if(k%2)R.i('sph',x,y+2.4*s,z,1.2*s,1.7*s,1.2*s,0x78b84c),R.i('cyl',x,y+.8*s,z,.12*s,1.8*s,.12*s,0xe8e4da);else{R.i('cyl',x,y+.6*s,z,.2*s,1.4*s,.2*s,0x5a3a26);R.i('con',x,y+2.4*s,z,1.5*s,2.8*s,1.5*s,0x2a5e3a);R.i('con',x,y+4*s,z,1*s,2.2*s,1*s,0x357a4e)}}});
  /* Wasserfall: fällt von der höchsten Wand in den Fjord */
  {const W=grp(9.6,0,-25.4,g);W.rotation.y=-.5;const H=11.6,S=grp(0,H,4.9,W);S.rotation.x=-.15;const hg=H/Math.cos(.15)+.3;skHell(0x8fd2f2,1.9,hg,1.6,0,-hg/2,.9,S);box(3,hg,1.2,0x6e757c,0,-hg/2,.2,S);skHell(0x8fd2f2,2.2,.5,2.6,0,.05,-.4,S);[-1,1].forEach(s=>{sph(.9,0x8a9096,s*1.5,-.1,.7,S,1,.8,1.2);sph(.8,0x5c9a44,s*1.6,.5,.2,S,1.2,.5,1.3)});
    const B=grp(0,0,1.72,S);for(let k=0;k<4;k++)[[-.72,.16,1.7,0],[-.42,.3,1.1,1.5],[-.08,.14,2.1,.6],[.24,.34,1.3,2],[.5,.12,1.8,.2],[.76,.2,1.2,1.2]].forEach(q=>skHell(q[0]*q[0]>.3?0xc8ebfa:0xf4fcff,q[1],q[2],.06,q[0],-.9-k*3-q[3],0,B));bewegt(B,t=>{B.position.y=.2-(t*4.2)%3});
    const F=grp(0,0,7.9,W),fs=[0,1,2,3,4].map(i=>sph(.8,0xf4fcff,(i-2)*.62,.15,(i%2)*.5,F,1,.6,1));bewegt(F,t=>{fs.forEach((f,i)=>{const s=.75+Math.sin(t*5+i*1.9)*.22;f.scale.set(.8*s,.6*s,.7*s)})})}
  /* Fähre: hin und her, nur auf dem freien Stück, ohne Wenden; hält am Anleger */
  {const F=skFaehre(g),S=spl([[4.9,-6.5],[1.5,-9],[-3,-13.9],[-9,-18.6],[-15.2,-25.4],[-19.6,-32.4],[-22.4,-39]],.8),C=[0];for(let i=1;i<S.length;i++)C.push(C[i-1]+Math.hypot(S[i][0]-S[i-1][0],S[i][1]-S[i-1][1]));const L=C[C.length-1];
    bewegt(F,t=>{const c=(t*.0165)%1,d=c<.12?0:c<.5?(c-.12)/.38:c<.58?1:c<.96?1-(c-.58)/.38:0,u=d*d*(3-2*d)*L;let i=1;while(i<S.length-1&&C[i]<u)i++;const f=(u-C[i-1])/(C[i]-C[i-1]||1),a=S[i-1],b=S[i],a0=S[Math.max(0,i-3)],b0=S[Math.min(S.length-1,i+2)];F.position.set(a[0]+(b[0]-a[0])*f,Math.sin(t*1.1)*.05,a[1]+(b[1]-a[1])*f);F.rotation.y=Math.atan2(b0[1]-a0[1],-(b0[0]-a0[0]));F.rotation.x=Math.sin(t*.9)*.02})}
  /* Anleger: Holzdeck am Ufer mit Pollern, Rettungsring, Landebrücke */
  {const A=grp(1.9,0,-2.6,g);A.rotation.y=-.52;box(8.6,.12,3.2,0x9a7a52,0,.07,-.2,A,true);for(let i=0;i<12;i++)box(.07,.03,3.2,0x6a4a2e,-3.95+i*.72,.14,-.2,A);box(8.6,.3,.25,0x5a4030,0,.14,-1.7,A);[-4,-1.6,1.6,4].forEach(x=>{cyl(.2,1.3,0x4a3426,x,.5,-1.75,A,true);cyl(.22,.14,SK_W,x,1.12,-1.75,A)});
    const r=box(2.2,.1,1.4,0x8a8f96,0,.4,-2.15,A);r.rotation.x=.28;[-1,1].forEach(s=>{const q=box(.07,.8,1.4,0xf2c230,s*1.08,.85,-2.15,A);q.rotation.x=.28});
    const p=grp(-4,0,-.2,A);cyl(.07,2.4,SK_W,0,1.2,0,p);const t=new THREE.Mesh(new THREE.TorusGeometry(.38,.12,6,12),mat(0xf08a1a));t.position.set(0,1.8,.12);p.add(t);wkSeilrolle(A,3.2,.13,.6,1,0xe8dcc0)}
  R.k(-1.6,-4.6,.3);
  /* Wartende Reisende mit Fahrrädern und Gepäck */
  euR(R,-.6,-2.2,2.7,1,{koffer:3});euR(R,1,-.9,2.8,4,{});euR(R,5.2,.6,2.6,7,{karte:1});const wi=euR(R,3.6,-.6,2.7,5,{s:1});armSchwung(wi,'ar',2.6,.4,4,0);
  euFahrrad(6.6,1.6,-.5,0xd8302a,g);euFahrrad(7.2,2.5,-.5,0x2a68b8,g);R.kasten(6.9,2.1,1.7,1.5,-.5);{const q=grp(6.1,0,1.45,g);q.rotation.y=-.5;[-1,1].forEach(s=>box(.5,.45,.2,0xf2c230,0,.62,s*.2,q))}
  euFahrrad(-4.4,-1.4,.9,0x3a9a5a,g);R.kasten(-4.4,-1.4,1.5,.5,.9);euR(R,-5.4,-.6,2.3,10,{j:0xf2c230});
  /* Bootshäuser in Rot, Gelb und Weiß am Ufer */
  [[-6.6,-5.4,0xa83428],[-10.2,-8.6,0xe0a83a],[-13.6,-12.2,0xe8e6de],[-16.8,-16.2,0x3f6f9a]].forEach((b,i)=>skBootshaus(R,b[0],b[1],.86,b[2]));
  {const b=skBoot(g,-2.4,.1,-8.9,.55,0xc83a2a,3.4);bewegt(b,t=>{b.rotation.z=Math.sin(t*1.4)*.04;b.position.y=.1+Math.sin(t*1.1)*.04})}
  wkNetz(g,-9.2,.4,-3.6,2.6,1.5,.5);[-1.3,1.3].forEach(s=>cyl(.07,2.2,0x6a4a32,-9.2+s*.88,1.1,-3.6-s*.48,g));R.kasten(-9.2,-3.6,2.8,.4,.5);wkKiste(g,-7.4,-2.2,1.1,.4,0x3f6f9a);R.k(-7.4,-2.2,.7);wkFass(g,-11.8,-5.2,.9);wkFass(g,-12.7,-5.9,.9);R.k(-12.2,-5.5,1);
  const nf=euR(R,-9.6,-2.3,2.7,3,{hut:'muetze',hutf:0x2a4a6a,j:0x3a5a7a});armSchwung(nf,'ar',1.5,.3,2.4,0);nf.al.rotation.x=-1.5;
  /* Aussichtspunkt mit Fernrohr am Ende des Fjords */
  {const A=grp(11.6,0,1.6,g);box(5.4,.12,3.6,0x9a7a52,0,.07,0,A,true);for(let i=0;i<8;i++)box(.07,.03,3.6,0x6a4a2e,-2.4+i*.68,.14,0,A);[-2.6,-.9,.9,2.6].forEach(x=>box(.14,1.3,.14,0x6a4a32,x,.7,-1.75,A));[.7,1.3].forEach(y=>box(5.4,.1,.12,0x7a5a3a,0,y,-1.75,A));box(.12,.1,3.4,0x7a5a3a,2.65,1.3,0,A);box(.14,1.3,.14,0x6a4a32,2.6,.7,1.6,A);R.linie(8.9,-.2,14.3,-.2,.15);R.linie(14.3,-.2,14.3,3.2,.15);
    const f=grp(.3,0,-.9,A);cyl(.12,1.7,0x4a5a6a,0,.95,0,f,true);cyl(.35,.12,0x4a5a6a,0,.18,0,f);const k=grp(0,1.95,0,f);const tu=cyl(.2,1.3,0x2a6a8a,0,0,0,k);tu.rotation.x=Math.PI/2-.12;const t2=cyl(.26,.3,0xd8b040,0,.08,-.7,k);t2.rotation.x=Math.PI/2-.12;bewegt(k,t=>{k.rotation.y=Math.sin(t*.35)*.5});R.k(11.9,.7,.4)}
  euR(R,11.9,2.1,Math.PI,8,{s:1.3}).ar.rotation.x=-1.3;const zk=euR(R,13.2,1.2,2.6,9,{s:1});zk.ar.rotation.x=-1.7;euR(R,10,1.4,Math.PI-.4,11,{});
  /* Robben auf Steinen, Möwen */
  {sph(1.3,0x7c8288,12.6,.1,-6.4,g,1.5,.55,1.1);sph(.9,0x8a9096,14.2,.05,-5.6,g,1.2,.5,1);const r=wkRobbeM(g);r.position.set(12.6,.62,-6.4);r.rotation.y=-1.9;r.scale.setScalar(1.25);leben(r);sph(1.1,0x868a88,14.4,.1,-10.4,g,1.4,.5,1.1);const r2=wkRobbeM(g,0x9a9a94);r2.position.set(14.4,.48,-10.4);r2.rotation.y=-2.4;r2.scale.setScalar(.95);leben(r2)}
  {const q=R.P(4,-12);flieger(q[0],q[1],7,7.5,0,.5,0xf6f6f6,0x9aa0a6);flieger(q[0],q[1],10,10,2.4,.4,0xf6f6f6,0x9aa0a6);flieger(q[0]-6,q[1]-4,5,6,4,.55,0xf6f6f6,0x9aa0a6)}
  skMoewe(R,9,1.4,-.15,1.6);skMoewe(R,-.1,1.2,-5.1,1);
  /* Wohnmobil wartet, Norwegenfahne, Bank, kleine Birken und Steine */
  {const w=grp(8.4,0,7.4,g);w.rotation.y=2.75;box(4.6,2.5,2.1,0xf2f0e8,-.3,1.75,0,w,true);box(4.62,.3,2.14,0xe0843a,-.3,1.5,0,w);box(1.5,1.4,2,0xf2f0e8,2.5,1.2,0,w,true);box(.12,.8,1.7,0x2a3a4a,3.22,1.5,0,w).rotation.z=.15;[-1,1].forEach(s=>{box(1,.7,.06,0x2a3a4a,-1.2,2.2,s*1.07,w);box(.8,.6,.06,0x2a3a4a,.6,2.2,s*1.07,w);[-1.4,2.2].forEach(x=>{cyl(.42,.28,0x2a2a2e,x,.44,s*.95,w).rotation.x=Math.PI/2});box(.1,.2,.35,0xfff2b0,3.26,.95,s*.7,w)});R.kasten(8.3,7.3,6.4,2.4,2.75)}
  euFahne(...R.P(-4.2,4.2),'no',6);{const q=R.P(-6.6,2.6);mbank(q[0],q[1],2.6);euFig(-6.9,2.5,2.6,heuteO(12,{sitzt:1,y:.55}),g);euFig(-6,2.95,2.6,heuteO(6,{sitzt:1,y:.55}),g)}
  [[-11.6,1.6,3,.7],[-9.6,6.4,2,.75],[13,6.2,3,.75],[-13,-3,2,.8]].forEach(p=>{const q=R.P(p[0],p[1]);baum(q[0],q[1],p[2],p[3])});[[-8,9,1],[4.6,10.4,.8],[-12.6,4.4,1.2],[15.8,2.6,1.1]].forEach(p=>{const q=R.P(p[0],p[1]);fels(q[0],q[1],p[2])});
  skStreu(R,170,5.6,15.4,['g','h','s','b','g','m','h','w'],(x,z)=>Math.hypot(x,z-2.4)<5.9||(x>8.4&&x<14.8&&z>-.8&&z<3.9)||(Math.abs(x-1.9)<4.6&&z>-6&&z<0))}

/* ---------- Rote Holzhäuser ---------- */
/* Kranz aus Blättern und Blumen (liegt oder hängt); s = Radius */
function skKranz(par,x,y,z,s,steht){const g=grp(x,y,z,par);if(!steht)g.rotation.x=Math.PI/2;const r=new THREE.Mesh(new THREE.TorusGeometry(s,s*.24,5,12),mat(0x4a8a3a));g.add(r);for(let i=0;i<7;i++){const a=i/7*6.283;sph(s*.26,BLF[i%6],Math.cos(a)*s,Math.sin(a)*s,steht?s*.16:-s*.16,g)}return g}
/* Zimtschnecke: heller Teig mit dunkler Spirale */
function skSchnecke(par,x,y,z){const g=grp(x,y,z,par);cyl(.17,.12,0xd8984a,0,.06,0,g);cyl(.12,.02,0x7a4420,0,.125,0,g);cyl(.085,.03,0xd8984a,0,.13,0,g);cyl(.035,.03,0x7a4420,0,.145,0,g);return g}
function ortRoteHaeuser(){const R=rahmen('Rote Holzhäuser'),g=R.g;
  R.sch(0,-1.4,6.6,0xcbb98e,.055);R.sch(0,4.6,3.2,0xcbb98e,.05);
  const A=skHaus(R,-.4,-10.6,{w:7,d:4.6,h:3.6,tuer:0,tuerf:0x3a6a8a,dach:0x54565c});
  /* Veranda mit weißem Geländer am großen Haus */
  {const V=A.g;box(5,.3,2,0xb8a488,0,.16,3.3,V,true);box(5.4,.16,2.4,0x54565c,0,3.35,3.4,V,true).rotation.x=.12;[-2.35,-1,1,2.35].forEach(x=>box(.2,3.1,.2,SK_W,x,1.7,4.15,V));[-1,1].forEach(s=>{box(1.35,.12,.12,SK_W,s*1.68,1.35,4.15,V);box(1.35,.1,.1,SK_W,s*1.68,.6,4.15,V);for(let i=0;i<4;i++)box(.09,.8,.09,SK_W,s*(1.2+i*.32),.95,4.15,V);box(.12,.12,1.8,SK_W,s*2.35,1.35,3.2,V)});
    R.kasten(-2.1,-6.5,1.6,.4);R.kasten(1.3,-6.5,1.6,.4);R.linie(-2.8,-8.2,-2.8,-6.5);R.linie(2,-8.2,2,-6.5);
    box(1.4,.12,.55,SK_W,-1.65,.85,2.75,V);[-.6,.6].forEach(x=>box(.1,.6,.5,SK_W,-1.65+x,.55,2.75,V));mfig(-1.65,2.85,0,heuteO(2,{sitzt:1,y:.85,hr:0xe8e8e8}),V);rauch(V,A.sx,A.y,A.sz)}
  const B=skHaus(R,-9,-6.2,{rot:.75,tuerf:0xe0b040});rauch(B.g,B.sx,B.y,B.sz);
  skHaus(R,8.6,-6.6,{rot:-.7,w:5.4,tuerf:0xf2f0e8,dach:0xa8523a});
  skHaus(R,-9.8,2.2,{rot:1.45,w:4.6,d:4,h:3.1,tuerf:0x3a6a5a,dach:0xa8523a});
  skHaus(R,9.8,2.6,{rot:-1.5,w:4.8,d:4,h:3.2,tuer:-1.3,tuerf:0x3a6a8a});
  /* Fahnenmast */
  euFahne(...R.P(5.2,-8.6),'se',7.4);
  /* geschmückte Mittsommerstange: grün umwickelt, Querbalken mit zwei Kränzen; Kinder laufen darum */
  {const M=grp(-.4,0,-2.6,g);cyl(.14,6.2,0x4a9040,0,3.1,0,M,true);for(let i=0;i<9;i++)sph(.2,BLF[i%6],(i%2?.1:-.1),.7+i*.62,(i%3-1)*.12,M);box(3.2,.24,.24,0x4a9040,0,4.9,0,M);[-1,1].forEach(s=>{const k=grp(s*1.35,4.75,0,M);skKranz(k,0,-.62,0,.48,true);bewegt(k,t=>{k.rotation.z=Math.sin(t*1.2+s)*.1})});sph(.26,0xf2c230,0,6.3,0,M);for(let i=0;i<8;i++)R.i('sph',-.4+Math.cos(i*.785)*.75,.12,-2.6+Math.sin(i*.785)*.75,.26,.2,.24,0x9aa0a6);R.k(-.4,-2.6,.8)}
  const ring=Array.from({length:18},(_,i)=>{const a=i/18*6.283;return[-.4+Math.cos(a)*1.95,-2.6+Math.sin(a)*1.95]});[[0,1],[4.1,6],[8.2,9]].forEach(p=>{const m=euLaeufer(R,ring,1.5,p[0],heuteO(p[1],{s:1}));const k=skKranz(m.kopf,0,.42,0,.4);m.al.rotation.x=-.5;m.ar.rotation.x=-.5});
  /* Kränze binden: Tisch mit Blumen, zwei arbeiten */
  {const t=tischL(g,-4.4,1,2.2,1.2,0xd8c8a8,.3);skKranz(t,-.6,1.06,0,.3);skKranz(t,.5,1.06,.2,.26);for(let i=0;i<6;i++){sph(.08,BLF[i],-.2+i*.14,1.07,-.35,t);box(.3,.02,.03,0x4a9040,-.2+i*.14,1.03,-.25,t)}R.kasten(-4.4,1,2.3,1.3,.3);korbS(g,-5.9,0,2.2,0xf27ab0,1.1);R.k(-5.9,2.2,.5);
    const a=euR(R,-4.7,-.2,.3,5,{});armSchwung(a,'ar',1.2,.25,2.6,0);a.al.rotation.x=-1.2;const b=euR(R,-4,2.3,Math.PI+.3,3,{});armSchwung(b,'al',1.2,.25,2.4,1);b.ar.rotation.x=-1.2;skKranz(b.kopf,0,.42,0,.42)}
  /* Tisch mit Zimtschnecken und Saft */
  {const t=tischL(g,4.2,-2.6,2.6,1.3,0xf2f0e8);cyl(.5,.04,0x3a6a9a,-.5,1.04,0,t);[[0,0],[.28,.1],[-.26,.12],[.05,-.28],[.02,.3]].forEach(p=>skSchnecke(t,-.5+p[0],1.06,p[1]));skSchnecke(t,-.48,1.18,.02);cyl(.14,.4,0xd84a5a,.35,1.2,-.2,t);[[.7,.3],[1,-.1]].forEach(p=>cyl(.08,.18,0xd84a5a,p[0],1.1,p[1],t));cyl(.1,.14,SK_W,.1,1.08,.4,t);R.kasten(4.2,-2.6,2.7,1.4);
    [[3.4,-4.1],[5,-4.1],[4.2,-1.1]].forEach(p=>hocker(g,p[0],p[1],.62));const a=euR(R,3.4,-4.1,0,4,{sitzt:1,y:.55});R.k(3.4,-4.1,.6);const h=skHand(a);skSchnecke(h,0,0,.05);armSchwung(a,'ar',1.5,.35,1.6,0);euR(R,5,-4.1,0,7,{sitzt:1,y:.55});R.k(5,-4.1,.6);R.k(4.2,-1.1,.4)}
  const be=euR(R,6.4,-2.2,-1.5,8,{schuerze:1});be.ar.rotation.x=-1.3;be.al.rotation.x=-1.3;{const k=grp(0,-.86,.02,be.ar);k.rotation.x=1.3;box(1.3,.06,.8,0x8a5a32,-.47,0,.3,k);[-.9,-.5,-.1].forEach(x=>{skSchnecke(k,x,.03,.15);skSchnecke(k,x+.1,.03,.48)})}
  /* Schaukel mit Kind, zweites Kind schubst an */
  {const S=grp(5.4,0,5.8,g);S.rotation.y=.5;[-1.5,1.5].forEach(x=>[-1,1].forEach(s=>{const b=cyl(.1,4.1,0xb08a5a,x,2,s*.7,S,true);b.rotation.x=s*-.35}));const q=cyl(.11,3.4,0xb08a5a,0,3.9,0,S);q.rotation.z=Math.PI/2;const P=grp(0,3.85,0,S);[-.5,.5].forEach(x=>box(.05,3,.05,0xe8dcc0,x,-1.5,0,P));box(1.2,.1,.5,0xc8302a,0,-3,0,P);const k=mfig(0,0,0,heuteO(13,{s:1,sitzt:1,y:-2.95}),P);k.al.rotation.x=-.5;k.ar.rotation.x=-.5;bewegt(P,t=>{P.rotation.x=Math.sin(t*1.9)*.5});R.kasten(5.4,5.8,3.6,3,.5)}
  /* Beeren sammeln */
  [[-5.8,5.6],[-7.2,6.8],[-5,7.4],[-8.8,7.6]].forEach((p,i)=>{const q=R.P(p[0],p[1]);R.i('sph',p[0],.6,p[1],.95,.75,.95,i%2?0x3f7a3a:0x4a8a40);for(let k=0;k<9;k++)R.i('blm',p[0]+Math.cos(k*.8)*.86,.5+(k%3)*.25,p[1]+Math.sin(k*.8)*.86,.1,.1,.1,0xd8202a);R.k(p[0],p[1],.85)});
  {const a=euR(R,-4,6,-1.7,10,{});armSchwung(a,'ar',1.3,.4,2,0);const k=grp(0,-.85,.1,a.al);korbS(k,0,-.35,0,0xd8202a,.6);const b=euR(R,-6.6,8.6,-2.6,14,{s:1});armSchwung(b,'ar',1.2,.4,2.4,1)}
  /* Hühner mit rotem Hühnerhaus */
  {const H=grp(6.6,0,9.2,g);H.rotation.y=-.9;box(1.7,1.1,1.3,SK_ROT,0,1,0,H,true);[[-.7,-.5],[.7,-.5],[-.7,.5],[.7,.5]].forEach(p=>box(.12,.5,.12,SK_W,p[0],.25,p[1],H));skDach(H,1.7,1.3,1.55,.65,0x54565c,SK_ROT,.2);box(.5,.6,.06,0x2a1a14,0,.9,.67,H);const l=box(.5,.06,1.3,0xb08a5a,0,.3,1.15,H);l.rotation.x=.45;R.k(6.6,9.2,1.1)}
  [[4.6,8.6,1,0],[8.4,7.4,2.4,1],[4.2,10.2,-.6,2]].forEach((p,i)=>euTier(R,i?henneM:hahnM,p[0],p[1],p[2],1.35,.35));for(let i=0;i<14;i++)R.i('blm',4.4+skZ(i)*2.4,.03,8+skZ(i+20)*2.4,.07,.03,.07,0xe8d070);
  /* Holzplatz: gestapelte Scheite mit kleinem Dach, Hackklotz ohne Werkzeug */
  {const H=grp(-12,0,-1.6,g);H.rotation.y=1.2;[-1.4,1.4].forEach(x=>{box(.12,2.3,.12,0x6a4a32,x,1.15,.45,H);box(.12,2,.12,0x6a4a32,x,1,-.5,H)});box(3.3,.1,1.5,0x54565c,0,2.25,0,H,true).rotation.x=.25;for(let j=0;j<5;j++)for(let i=0;i<8;i++){const c=cyl(.16,.9,(i+j)%3?0xc89a62:0xa87848,-1.2+i*.34,.2+j*.33,0,H);c.rotation.x=Math.PI/2}R.kasten(-12,-1.6,3.3,1.3,1.2)}
  {const q=R.P(-10.4,-1.2);stumpf(q[0],q[1],.7)}[[-10.9,-.2],[-10,-.4]].forEach((p,i)=>R.i('cyl',p[0],.12,p[1],.16,.24,.16,0xc89a62));
  /* Briefkästen am Eingang, weißer Lattenzaun */
  {const K=grp(4.6,0,10.6,g);K.rotation.y=-.5;box(2.7,.14,.14,0x8a6a4a,0,1.15,0,K);[-1.1,1.1].forEach(x=>box(.14,1.2,.14,0x8a6a4a,x,.6,0,K));[0xf2c230,0x3a6a9a,0xc8302a,0x3a8a5a].forEach((c,i)=>{const x=-1+i*.66;box(.5,.5,.7,c,x,1.47,0,K,true);const r=cyl(.25,.7,c,x,1.72,0,K);r.rotation.x=Math.PI/2;box(.36,.05,.04,0x2a2a2e,x,1.6,.36,K);box(.05,.3,.05,SK_W,x+.28,1.75,.1,K)});R.kasten(4.6,10.6,2.8,.8,-.5)}
  [[-3.4,12.6,-7.6,10.6],[-13,-3.6,-13,-7.6],[13,-.6,13,-5]].forEach(z=>{const L=Math.hypot(z[2]-z[0],z[3]-z[1]),n=Math.round(L/.42),ry=Math.atan2(-(z[3]-z[1]),z[2]-z[0]);for(let i=0;i<=n;i++){const x=z[0]+(z[2]-z[0])*i/n,y=z[1]+(z[3]-z[1])*i/n;R.i('box',x,.55,y,.2,1.1,.07,0xf6f4ee,ry);R.i('con',x,1.16,y,.12,.16,.06,0xf6f4ee,ry)}[.4,.85].forEach(y=>R.i('box',(z[0]+z[2])/2,y,(z[1]+z[3])/2,L,.1,.05,0xf6f4ee,ry));R.linie(z[0],z[1],z[2],z[3],.15)});
  /* Birken, Apfelbaum, Katze, Stauden */
  [[-13.4,-10.2,3,1],[4.6,-12.8,3,1.05],[13.4,-8,3,.95],[12.6,7.6,3,.85],[-5.2,-12.6,2,1]].forEach(p=>{const q=R.P(p[0],p[1]);baum(q[0],q[1],p[2],p[3])});
  {const k=katzeM(g,0xe0a050);k.position.set(1.2,.3,-7.6);k.rotation.y=-1.2;k.scale.setScalar(1.1);leben(k);R.k(1.2,-7.6,.4)}
  [[-6.4,-4],[6,-5.4],[-7.4,.4],[7.4,4.6],[-3.6,-7.6],[2.6,-7.4]].forEach((p,i)=>{for(let k=0;k<5;k++){const x=p[0]+Math.cos(k*1.3)*.4,z=p[1]+Math.sin(k*1.3)*.4,h=.9+skZ(i*5+k)*.6;R.i('con',x,h/2,z,.1,h,.1,0x4a9040);R.i('con',x,h*.85,z,.13,h*.6,.13,[0x8a5ac8,0xe86a9a,0x5a7ad8][(i+k)%3])}});
  {const q=R.P(0,0);falter(q[0],q[1],4,3.9,0,0xf6d030)}
  skStreu(R,130,6,14.2,['g','b','g','s','b','b','g','m'])}

/* ---------- Elche im Wald ---------- */
/* Beine eines Vierbeiners (aus vier) an der Hüfte drehbar machen: geht wirklich, wenn er zieht */
function skGang(g,o,v){const L=[];g.children.slice().forEach(c=>{if(c.isMesh&&c.geometry===gCyl&&c.position.y<o.h*.6)L.push({c,f:null})});g.children.slice().forEach(c=>{if(c.isMesh&&c.geometry===gSph&&c.position.y<o.lr)L.forEach(l=>{if(!l.f&&Math.hypot(l.c.position.x-c.position.x,l.c.position.z-c.position.z)<o.lr*1.2)l.f=c})});
  const B=L.map(l=>{const y=l.c.position.y*2,q=grp(l.c.position.x,y,l.c.position.z,g);[l.c,l.f].forEach(m=>{if(!m)return;g.remove(m);m.position.x-=q.position.x;m.position.y-=y;m.position.z-=q.position.z;q.add(m)});return q});const alt=g.userData.anim;g.userData.anim=t=>{alt(t);B.forEach((b,i)=>{b.rotation.z=Math.sin(t*v+(i===0||i===3?0:Math.PI))*.32})};return g}
/* Elch: hohe helle Beine, Höcker, hängende Nase, Kehlbart; Bulle mit breiten Schaufeln */
function skElch0(par,kuh,geht){const o={f:0x5e4330,w:0x6e5240,d:0x1a1410,lf:0xa89880,sc:0x7a6048,hf:0x5e4330,nf:0x543a28,h:2.15,bl:1.25,bh:.62,bw:.48,lr:.1,bauch:1,na:.5,nl:.65,nr:.3,hr:.3,hl:2.1,ht:.45,gr:geht?.2:.9,oh:1.1,tr:.08,tl:1,
  x:(g,kh,tl,nk)=>{sph(.52,0x543a28,.72,2.62,0,g,1.25,.6,.8);sph(.15,0x4a3424,.55,-.36,0,kh,1,2,.6);sph(.24,0x7a6048,.62,-.12,0,kh,1.1,.95,1);if(!kuh)[-1,1].forEach(z=>{const a=grp(-.12,.2,z*.2,kh);a.rotation.x=z*.95;cyl(.06,.5,0xcdb88e,0,.25,0,a);const s=grp(0,.62,0,a);s.rotation.x=z*-.35;sph(.42,0xd8c69c,-.05,.22,0,s,1.35,1,.16);for(let i=0;i<5;i++){const k=cone(.07,.42,0xe4d6b2,-.55+i*.27,.62-Math.abs(i-2)*.1,0,s);k.rotation.z=.35-i*.18}const f=cone(.07,.5,0xe4d6b2,.5,.02,0,s);f.rotation.z=-1.1})}};const g=vier(par,o);return geht?skGang(g,o,3.2):g}
const skElchM=automerge(skElch0);
function ortElche(){const R=rahmen('Elche im Wald'),g=R.g;
  R.sch(0,0,15.4,0x6f9a48,.025);R.sch(0,7,2.6,0xb8a070,.05);R.sch(0,2.2,3.2,0xb8a070,.055);R.sch(3.4,-3,2.2,0xb8a070,.05);R.sch(4.4,-7.6,2.4,0xb8a070,.05);
  /* Wald: hinten hoch, vorn niedrig, Gassen frei */
  [[-12.6,-7.6,2,1.2],[-9.4,-11.4,2,1.3],[-4.8,-13.6,3,1.2],[-.8,-14.4,2,1.25],[3.4,-13.2,4,1],[7.6,-12.4,2,1.3],[11.4,-9.4,3,1.15],[13.8,-5.4,2,1.15],[14.4,-.6,3,1],[-14.6,-2.4,3,1.1],[-14,2.6,2,.95],[-12.4,7,3,.85],[-8.6,10.6,2,.7],[12.8,6.4,2,.85],[9.2,10.4,3,.75],[-9,4.6,3,.8],[8.4,-6.6,3,.9],[.6,-9.8,3,.95],[-5.2,12.8,3,.65],[-11.6,-2.4,2,.85]].forEach(p=>{const q=R.P(p[0],p[1]);baum(q[0],q[1],p[2],p[3])});
  /* Moorteich mit Schilf, Seerosen, Wollgras */
  {const q=R.P(-5.4,-5.6);teichBau(q[0],q[1],3.3,0x3a6a6a);schilfAm(q[0],q[1],3.3,2.4,5.4,16);seerose(q[0]+.8,q[1]+.6,1,true);seerose(q[0]-1.2,q[1]+.9,.9,true);seerose(q[0]-.4,q[1]-1.2,.8,false);libelle(q[0],q[1],2,1.2,0,0x2a9ad8);froschAuf(q[0]+3.9,.1,q[1]+1.2,.8);const e=ente(scene);schwimm(e,q[0],q[1],1.7,1.4,.3,1,.12);for(let i=0;i<22;i++){const a=i*.9,rr=4.6+skZ(i)*1.1,x=-5.4+Math.cos(a)*rr,z=-5.6+Math.sin(a)*rr;R.i('cyl',x,.4,z,.02,.8,.02,0x6a9a4a);R.i('blm',x,.85,z,.11,.12,.11,0xffffff)}}
  /* Elche: Bulle am Teich, Kuh mit Kalb frisst, junger Bulle zieht langsam seine Runde */
  euTier(R,p=>skElchM(p,false),-.2,-5.6,2.9,1.3,1.7);
  euTier(R,p=>skElchM(p,true),7.6,-9.4,2.5,1.2,1.5);euTier(R,p=>skElchM(p,true),5.2,-11,.9,.68,.9);
  euTier(R,p=>skElchM(p,true),-8.4,.8,.5,1.18,1.5);
  {const w=grp(0,0,0,g),e=skElchM(w,false,true);e.scale.setScalar(1.1);const K=bahn(skRund([[3.4,-2.6],[5.6,-3.6],[6,-6],[4.4,-7.6],[2.9,-5.4]],.5));bewegt(w,t=>{const p=K.at(t*.6);w.position.set(p[0],0,p[1]);const n=K.at(t*.6+.7);w.rotation.y=Math.atan2(-(n[1]-p[1]),n[0]-p[0]);if(e.userData.anim)e.userData.anim(t)})}
  /* Beobachtungsstand auf Pfosten mit Dach und Leiter; Familie schaut mit Ferngläsern */
  {const S=grp(9.6,0,1.4,g);S.rotation.y=-2.1;const H=0x8a6038;[[-1.9,-1.5],[1.9,-1.5],[-1.9,1.5],[1.9,1.5]].forEach(p=>cyl(.16,6.4,0x6a4a32,p[0],3.2,p[1],S,true));box(4.3,.2,3.5,H,0,2.2,0,S,true);for(let i=0;i<6;i++)box(4.3,.04,.06,0x6a4a32,0,2.32,-1.4+i*.56,S);[2.9,3.45].forEach(y=>{box(4,.12,.12,H,0,y,1.55,S);[-1,1].forEach(s=>box(.12,.12,3,H,s*1.95,y,0,S))});
    [-1,1].forEach(s=>{const b=box(.12,4.2,.12,0x6a4a32,s*1.95,1.2,0,S);b.rotation.x=.9*s});skDach(S,4.2,3.4,6.1,.45,0x5a6a3a,H,.5);const l=grp(0,0,-2.5,S);l.rotation.x=.3;[-.45,.45].forEach(x=>box(.1,3.2,.1,0x7a5230,x,1.5,0,l));for(let i=0;i<7;i++)box(.9,.08,.12,0x9a6a3a,0,.3+i*.38,0,l);
    const a=mfig(-.9,.7,0,heuteO(2,{y:2.3,j:0x4a7a4a}),S);fernglasM(a);a.ar.rotation.x=-2.1;a.al.rotation.x=-2.1;const b=mfig(.3,.8,-.2,heuteO(5,{s:1,y:2.3}),S);b.ar.rotation.x=-1.6;const c=mfig(1.3,.5,.1,heuteO(8,{y:2.3}),S);armSchwung(c,'al',1.5,.12,1.2,0);R.kasten(9.6,1.4,4.4,3.6,-2.1);R.k(11.8,2.8,.7)}
  /* Beeren und Pilze sammeln, Fotograf, Kind am Wurzelwerk */
  {const a=euR(R,-5,4.4,-2,1,{s:1.3,j:0xc8502a});armSchwung(a,'ar',1.2,.4,2,0);const k=grp(0,-.85,.1,a.al);korbS(k,0,-.35,0,0x34347e,.6);a.al.rotation.x=-.4;const b=euR(R,-6.4,6.4,2.6,9,{s:1});armSchwung(b,'ar',1.2,.4,2.4,1);const c=euR(R,5.4,6.2,-.6,11,{});const q=grp(0,-.85,.1,c.ar);korbS(q,0,-.35,0,0xa8703a,.7);c.al.rotation.x=-1.3;sph(.14,0xa8703a,0,-.9,.1,c.al,1,.6,1);
    const f=euR(R,-2.6,.6,2.7,6,{hut:'hut',hutf:0x6a7a4a});f.ar.rotation.x=-1.6;f.al.rotation.x=-1.6;box(.45,.32,.3,0x2a2a2e,-.1,-.98,.1,f.ar)}
  for(let i=0;i<16;i++){const a=i*1.1,x=-6.6+Math.cos(a)*(1+skZ(i)*1.6),z=5+Math.sin(a)*(1+skZ(i+9)*1.4);if(Math.hypot(x+5,z-4.4)<.8||Math.hypot(x+6.4,z-6.4)<.7)continue;R.i('sph',x,.26,z,.5,.32,.5,i%2?0x4a8a3e:0x3f7a36);for(let j=0;j<5;j++)R.i('blm',x+Math.cos(j*1.3)*.42,.36+(j%2)*.1,z+Math.sin(j*1.3)*.42,.08,.08,.08,0x34347e)}
  [[6.4,7.2],[7.2,6.4],[6.8,8],[4.2,7.6],[8,4.6],[-2.8,9.6],[3.4,10.4]].forEach((p,i)=>{const q=R.P(p[0],p[1]);pilz(q[0],q[1],1.5,i%3);pilz(q[0]+.5,q[1]+.3,1,i%3)});
  /* Baumstämme, Stumpf mit Eichhörnchen, Wurzelteller, Vögel, Findlinge */
  {let q=R.P(-10.6,-5);stamm(q[0],q[1],4.4,.5,.42);q=R.P(5.6,3.2);stamm(q[0],q[1],3.4,-.35,.4);q=R.P(3.6,5.4);stumpf(q[0],q[1],.9)}
  {const e=eichM(g);e.position.set(3.6,.7,5.4);e.rotation.y=-1;e.scale.setScalar(1.8);leben(e)}{const q=R.P(6.2,3.4);sitz(q[0],.78,q[1],2,1,2);const q2=R.P(-10.2,-5.2);sitz(q2[0],.8,q2[1],.6,0,2);const q3=R.P(0,-4);flieger(q3[0],q3[1],8,9,1,.45,0x6a5038,0xd8c8a8)}
  [[-3.6,-10.6,1.3],[11.6,-3,1],[-12,4.8,1],[6.8,12.6,.8]].forEach(p=>{const q=R.P(p[0],p[1]);findlingS(q[0],q[1],p[2])});
  for(let i=0;i<26;i++){const a=i*2.4,r=6+skZ(i+3)*8.6,x=Math.cos(a)*r,z=Math.sin(a)*r;if(Math.abs(x)<3&&z>0)continue;const p=R.P(x,z),h=hindernisse(p[0],p[1]);if(Math.hypot(h[0]-p[0],h[1]-p[1])>.2||wegAbstand(p[0],p[1])<1)continue;farn(p[0],p[1],1.1)}
  skStreu(R,170,3.4,15.6,['e','m','g','h','e','p','g','m'],(x,z)=>Math.hypot(x-3.4,z+5.4)<3.2)}

/* ---------- Sauna am See ---------- */
/* Mensch in Badekleidung oder Handtuch; art: 't' Handtuch, 'h' Badehose, 'a' Badeanzug */
function skBade(x,z,rot,i,art,col,o,par){const ht=SZ_HAUT[(i+1)%5],m=mfig(x,z,rot,heuteO(i,Object.assign({j:ht,h:ht,s:1.2},o||{})),par),g=m.g;[m.bl,m.br].forEach(b=>{b.children[1].material=mat(ht)});if(art!=='h'){const t=cyl(.4,art==='t'?.72:.86,col,0,art==='t'?1.2:1.28,0,g);t.scale.z=.34}box(.82,art==='t'?.36:.22,.62,col,0,.88,0,g);if(art==='t')box(.84,.06,.64,dk(col,.8),0,.76,0,g);return m}
function skBadeR(R,x,z,rot,i,art,col,o){const m=skBade(x,z,rot,i,art,col,o,R.g);R.k(x,z,.55);return m}
/* Bündel aus Birkenzweigen */
function skReisig(par,x,y,z,s,rz){const g=grp(x,y,z,par);g.scale.setScalar(s||1);g.rotation.z=rz||0;cyl(.05,.5,0xe8e4da,0,.2,0,g);for(let i=0;i<6;i++)sph(.2,i%2?0x78b84c:0x5fa040,Math.cos(i*1.05)*.14,.62+(i%3)*.16,Math.sin(i*1.05)*.14,g,1,1.3,1);return g}
function ortSauna(){const R=rahmen('Sauna am See'),g=R.g,HZ=0xa8743f,HD=0x6a4628,LX=4,LZ=-5.2,LR=5;
  R.sch(0,4,3.4,0xc8b48a,.05);R.sch(-4.4,3,3.6,0xc8b48a,.055);
  /* See mit Badesteg */
  {const q=R.P(LX,LZ);teichBau(q[0],q[1],LR,WASSER,Math.PI/2,2.6);schilfAm(q[0],q[1],LR,3.6,5.9,16);seerose(q[0]-2.6,q[1]-2.6,1,true);seerose(q[0]-1.6,q[1]-3.4,.9,false);seerose(q[0]+3.2,q[1]-2.2,1,true);const a=R.P(LX,1),b=R.P(LX,LZ+.6);steg(a[0],a[1],b[0],b[1],2.2)}
  /* Leiter am Stegende (rechts) */
  {const l=grp(LX+1.5,0,LZ+1.4,g);[-.3,.3].forEach(z=>cyl(.05,1.5,0xd8dce0,0,.6,z,l));[.3,.65].forEach(y=>box(.06,.06,.6,0xd8dce0,0,y,0,l))}
  /* Kind läuft auf dem Steg, springt ins Wasser, schwimmt zur Leiter zurück */
  {const K=grp(0,0,0,g),m=skBade(0,0,0,5,'h',0xf08a1a,{s:1},K),ring=new THREE.Mesh(new THREE.TorusGeometry(.8,.07,4,16),mat(0xffffff)),E=LZ+.9,sp=grp(LX,.24,E-2.4,g);ring.rotation.x=Math.PI/2;sp.add(ring);sp.userData.keep=1;const tr=[0,1,2,3,4].map(i=>sph(.14,0xe8f6ff,Math.cos(i*1.26)*.5,0,Math.sin(i*1.26)*.5,sp));
    const W=[[0,LX,.26,.2,Math.PI],[2,LX,.26,E,Math.PI],[2.5,LX,.26,E,Math.PI],[2.85,LX,1.7,E-1.1,Math.PI],[3.3,LX,-.2,E-2.4,Math.PI],[3.6,LX,-2.9,E-2.4,Math.PI],[4.6,LX,-1.5,E-2.6,1.57],[5,LX+.8,-1.5,E-2.5,1.2],[7.4,LX+2.4,-1.5,E+.2,0],[7.9,LX+2.1,-1.5,E+.5,-1.57],[8.9,LX+1.3,.26,E+.5,-1.57],[9.3,LX+.3,.26,E+.5,-1.57],[9.8,LX,.26,E+.6,0],[11.6,LX,.26,.2,0],[12,LX,.26,.2,Math.PI]];
    bewegt(K,t=>{const u=t%12;let i=1;while(i<W.length-1&&W[i][0]<u)i++;const a=W[i-1],b=W[i],f=Math.min(1,Math.max(0,(u-a[0])/(b[0]-a[0])));K.position.set(a[1]+(b[1]-a[1])*f,a[2]+(b[2]-a[2])*f,a[3]+(b[3]-a[3])*f);K.rotation.y=a[4]+(b[4]-a[4])*f;const geht=(u<2||u>9.8&&u<11.6),q=geht?Math.sin(u*9)*.6:0;m.bl.rotation.x=q;m.br.rotation.x=-q;const arm=u>2.2&&u<3.6?-2.8:u>4.4&&u<7.8?-1.4+Math.sin(u*6)*.5:geht?-q:0;m.ar.rotation.x=arm;m.al.rotation.x=u>4.4&&u<7.8?-1.4-Math.sin(u*6)*.5:arm*(geht?-1:1);
      const s=u>3.2&&u<4.4?(u-3.2)/1.2:-1;sp.position.y=s<0?-2:.24;ring.scale.setScalar(s<0?.1:.4+s*1.4);tr.forEach((d,k)=>{d.position.y=s<0?0:Math.max(0,Math.sin(s*Math.PI)*(1.1+(k%2)*.5));d.position.x=Math.cos(k*1.26)*(.4+Math.max(0,s)*.8);d.position.z=Math.sin(k*1.26)*(.4+Math.max(0,s)*.8)})})}
  /* Schwimmerin zieht Bahnen links im See */
  {const w=grp(0,0,0,g),m=skBade(0,0,0,8,'a',0xc8302a,{},w);m.g.position.y=-1.9;m.g.rotation.y=Math.PI/2;bewegt(w,t=>{const a=t*.35;w.position.set(LX-2.9+Math.cos(a)*1.1,0,LZ-.6+Math.sin(a)*1.9);w.rotation.y=Math.atan2(-Math.cos(a)*1.9,-Math.sin(a)*1.1);m.ar.rotation.x=-1.5+Math.sin(t*2.2)*.5;m.al.rotation.x=-1.5-Math.sin(t*2.2)*.5})}
  /* Ruderboot am Ufer vertäut, schaukelt */
  {const b=skBoot(g,LX+3,.14,LZ+.2,1.25,0x3a7a9a,3.4);const m=mfig(-.6,0,Math.PI/2,heuteO(9,{s:1.05,sitzt:1,y:.3}),b);m.ar.rotation.x=-1.1;m.al.rotation.x=-1.1;bewegt(b,t=>{b.rotation.x=Math.sin(t*1.3)*.05;b.position.y=.14+Math.sin(t*1.1)*.03})}
  /* Holzsauna, vorn offen: Blockwände, Ofen mit heißen Steinen, zwei Bankreihen */
  {const S=grp(-6,0,-3.4,g);box(7,.16,5.2,0xb88a54,0,.08,0,S,true);box(6.8,4.2,.3,HZ,0,2.1,-2.4,S,true);[-1,1].forEach(s=>box(.3,4.2,5,HZ,s*3.3,2.1,0,S,true));
    for(let i=0;i<9;i++){const c=cyl(.25,7.4,i%2?0x9a6838:0xb07c46,0,.26+i*.48,-2.6,S);c.rotation.z=Math.PI/2;[-1,1].forEach(s=>{const e=cyl(.25,5.5,i%2?0xb07c46:0x9a6838,s*3.5,.26+i*.48,0,S);e.rotation.x=Math.PI/2})}
    box(7,.3,.35,HD,0,4.12,2.4,S);skDach(S,7,5.2,4.25,.5,0x4e6a3a,HZ,.5);for(let i=0;i<7;i++)R.i('con',-9+i,5.2+(i%3)*-.28+.35,-2.2+(i%3)*.5,.1,.5,.1,0x6aa84c);
    /* Bänke */
    box(4.6,.14,1,0xd8b480,-.8,1.2,-1.8,S);box(4.6,.9,.1,0xc09a66,-.8,.7,-1.35,S);box(4.6,.14,.9,0xd8b480,-.8,.66,-.85,S);[-2.9,-.8,1.3].forEach(x=>box(.14,.6,.8,HD,x,.36,-.85,S));box(4.6,.14,.1,0xd8b480,-.8,2.1,-2.2,S);
    /* Ofen mit Steinen und Dampf, Ofenrohr durch das Dach */
    const O=grp(2.35,0,-1.1,S);box(1.2,1.2,1.2,0x3a3a40,0,.76,0,O,true);box(.7,.5,.06,0xff8a2a,0,.6,.62,O);box(.8,.08,.1,0x2a2a2e,0,.9,.64,O);for(let i=0;i<9;i++)sph(.24,[0x8a8f94,0x74787e,0x9a9a98][i%3],(i%3-1)*.34,1.46+(i>5?.12:0),(Math.floor(i/3)-1)*.34,O);cyl(.16,5.4,0x4a4a50,.3,4.1,-.4,O);cyl(.26,.14,0x3a3a40,.3,6.85,-.4,O);const d=grp(0,1.6,0,O);d.scale.setScalar(.7);rauch(d,0,0,0);rauch(O,.3,7,-.4);
    box(.12,.5,.12,HD,1.6,.4,-.2,S);{const e=grp(1.5,.16,.6,S);cyl(.3,.45,0xb88a54,0,.24,0,e);cyl(.31,.05,0x6a4628,0,.36,0,e);cyl(.26,.02,0x4aa3d8,0,.46,0,e);const k=cyl(.035,.9,HD,.25,.6,0,e);k.rotation.z=-.5}
    [-1,0,1].forEach(i=>skReisig(S,-3,2.6,.4+i*.7,.9,Math.PI));box(.1,.1,2.4,HD,-3.05,2.9,.4,S);
    skBade(-2.4,-1.75,0,1,'t',0xf2f0e8,{sitzt:1,y:1.2},S);const h=skBade(-.9,-1.75,0,7,'h',0x2a68b8,{sitzt:1,y:1.2},S);armSchwung(h,'ar',.5,.2,1.4,0);skBade(.5,-.8,0,11,'t',0xe08a9a,{sitzt:1,y:.68},S);
    R.kasten(-6,-5.9,7.2,.6);[-1,1].forEach(s=>R.kasten(-6+s*3.4,-3.4,.6,5.4));R.kasten(-6.8,-4.7,4.7,1.8);R.k(-3.65,-4.5,.85);R.k(-4.5,-2.8,.4)}
  /* gießt Wasser auf: steht am Ofen mit Kelle */
  {const m=skBadeR(R,-5.2,-2.2,2.1,3,'a',0x2a8a7a,{});const k=skHand(m);cyl(.03,.9,HD,0,0,.35,k).rotation.x=Math.PI/2;cyl(.12,.12,HD,0,0,.85,k);armSchwung(m,'ar',1.3,.25,1.6,0)}
  /* Holzdeck mit Bank: abkühlen, Saft trinken */
  box(7,.1,2.4,0xb88a54,-6,.06,.4,g,true);for(let i=0;i<11;i++)box(.06,.03,2.4,0x8a6238,-9.2+i*.64,.12,.4,g);
  {const q=R.P(-8.6,3.6);mbank(q[0],q[1],1.2,0xb88a54);const a=skBade(-8.45,3.1,1.2,4,'t',0x4aa3c8,{sitzt:1,y:.55},g);const k=skHand(a);cyl(.1,.24,0xd84a5a,0,0,.05,k);armSchwung(a,'ar',1.3,.3,1.2,0);skBade(-8.75,4.2,1.2,13,'t',0xf2c230,{sitzt:1,y:.55,s:1},g)}
  {const t=tischL(g,-6.2,5,1.5,1,0xb88a54);cyl(.16,.5,0xd84a5a,-.3,1.26,0,t);[.1,.4].forEach(x=>cyl(.1,.22,0xd84a5a,x,1.12,.1,t));for(let i=0;i<5;i++)sph(.07,0x34347e,.1+i*.08,1.05,-.25,t);R.kasten(-6.2,5,1.6,1.1)}
  /* Korb mit Birkenreisig, Frau bindet ein Bündel */
  {korbS(g,-3.4,0,3.4,null,1.5);for(let i=0;i<4;i++)skReisig(g,-3.4+(i%2-.5)*.4,.3,3.4+(Math.floor(i/2)-.5)*.4,1,(i%2-.5)*.5);R.k(-3.4,3.4,.7);const m=euR(R,-4.6,3.6,1.4,2,{j:0x4a8aa8});const k=skHand(m);skReisig(k,0,-.1,.15,.9);m.al.rotation.x=-1.2;armSchwung(m,'ar',1.2,.2,2.6,0)}
  /* Holzstapel, Hackklotz, Handtücher auf der Leine, Fahne, Birken, Laterne */
  {const q=R.P(-10.3,.9);holzstapel(q[0],q[1],R.ry+.1)}
  {const L=grp(8.6,0,4.4,g);L.rotation.y=.9;[-1.8,1.8].forEach(x=>{cyl(.08,2.6,HD,x,1.3,0,L,true);box(.1,.1,.8,HD,x,2.5,0,L)});box(3.6,.04,.04,SK_W,0,2.5,0,L);[0xd8302a,0xf2f0e8,0x3a7ac0].forEach((c,i)=>{const k=grp(-1.1+i*1.1,2.5,0,L);box(.85,1.3,.06,c,0,-.65,0,k);box(.85,.12,.07,dk(c,.8),0,-1.1,0,k);bewegt(k,t=>{k.rotation.x=Math.sin(t*1.7+i)*.18})});R.linie(7.5,5.8,9.7,3,.2)}
  euFahne(...R.P(6.4,7.2),'fi',5.4);{const q=R.P(-2.9,6.6);mlaterne(q[0],q[1])}
  {const m=euR(R,7.2,2.4,-2.4,10,{s:1});armSchwung(m,'ar',2.5,.4,4,0);euR(R,8.4,1.4,-2.2,6,{})}
  [[-10.4,-7.2,3,1.1],[-6.6,-9.6,3,1.15],[-2.4,-9,2,.95],[-11.2,-2.6,2,.85],[10.4,-4.2,3,1],[10.4,-8.4,2,.85],[1.6,-12,3,1],[6.4,-12,3,.9],[11.2,1,3,.85],[-10,7,3,.8]].forEach(p=>{const q=R.P(p[0],p[1]);baum(q[0],q[1],p[2],p[3])});[[10.2,7,1],[-8,8.6,.9]].forEach(p=>{const q=R.P(p[0],p[1]);fels(q[0],q[1],p[2])});
  {const q=R.P(LX,LZ);libelle(q[0]-2,q[1],2.4,1.4,1,0x2a9ad8)}
  skStreu(R,140,4,12.6,['g','e','s','b','m','g','w','h'],(x,z)=>(x>-10&&x<-2&&z>-6.6&&z<2)||Math.hypot(x,z-4)<3.4||Math.hypot(x+4.4,z-3)<3.5)}

/* ---------- Rentiere ---------- */
/* Rentier: graubraun, heller Hals mit Mähne, helle Nase, nach hinten und vorn gebogenes Geweih (auch die Kühe) */
function skRen0(par,klein,geht){const o={f:0x8a7a68,w:0xe8e0d0,d:0x2a2420,lf:0x6a5a4a,sc:0xd8d0c0,nf:0xe8e0d0,h:1.3,bl:.95,bh:.46,bw:.38,lr:.085,bauch:1,na:.6,nl:.6,nr:.19,hr:.22,hl:1.6,ht:.25,gr:geht?.2:1,oh:.9,tr:.13,tl:1,tc:0xf2eee4,
  x:(g,kh,tl,nk)=>{sph(.31,0xeee8da,.07,.22,0,nk,1.1,1.5,1.2);const G=0xcdbb98,q=klein?.6:1;[-1,1].forEach(z=>{const a=grp(-.06,.2,z*.11,kh);a.scale.setScalar(q);a.rotation.x=z*.42;let x=0,y=0;[[.5,.45],[.5,-.05],[.42,-.55],[.3,-.9]].forEach((p,i)=>{const L=p[0],r=p[1],c=cyl(.042-i*.006,L+.04,G,x-Math.sin(r)*L/2,y+Math.cos(r)*L/2,0,a);c.rotation.z=r;x-=Math.sin(r)*L;y+=Math.cos(r)*L;if(i<3){const e=cone(.032,.34,G,x-(i===1?.14:-.12),y+.1,0,a);e.rotation.z=i===1?.9:-.8}});const f=cyl(.03,.36,G,.17,.1,0,a);f.rotation.z=-1.15;sph(.09,G,.36,.2,0,a,1,1.2,.25)})}};const g=vier(par,o);return geht?skGang(g,o,4):g}
const skRenM=automerge(skRen0);
/* Husky: grau und weiß, aufrechte Ohren, geringelter Schwanz */
const skHuskyM=automerge(function(par){return vier(par,{f:0x5a626c,w:0xf4f4f2,d:0xe8e8e4,lf:0xf0f0ec,sc:0xf6f6f4,h:.86,bl:.72,bh:.33,bw:.27,lr:.08,bauch:1,na:.5,nl:.32,nr:.17,hr:.25,hl:1.35,ht:.2,gr:.3,oh:1.3,ef:0x3a4048,tr:.1,tl:1,tw:7,
  x:(g,kh,tl)=>{sph(.17,0xf4f4f2,.26,-.02,0,kh,.9,.9,1.2);const r=new THREE.Mesh(new THREE.TorusGeometry(.2,.1,6,10,4.4),mat(0x5a626c));r.position.set(.02,.22,0);r.rotation.z=.2;tl.add(r);sph(.11,0xf4f4f2,.1,.06,0,tl,1,1,.9);[-1,1].forEach(z=>sph(.035,0x6ac0f0,.28,.09,z*.19,kh))}})});
/* Same oder Samin: heutige Jacke mit einzelnen farbigen Borten an Saum und Ärmeln */
function skBorten(m,c1,c2){const g=m.g;box(.82,.1,.6,c1,0,1.0,0,g);box(.84,.05,.62,c2,0,.93,0,g);[m.al,m.ar].forEach(a=>{cyl(.125,.08,c1,0,-.58,0,a);cyl(.128,.04,c2,0,-.51,0,a)});return m}
function ortRentiere(){const R=rahmen('Rentiere'),g=R.g,GX=3.6,GZ=-5.4,GR=7;
  R.sch(0,0,14,0x8aa458,.025);R.sch(GX,GZ,GR-.1,0xa8ac70,.045);R.sch(-4,3,4.2,0xb8a878,.055);R.sch(0,8,2.6,0xb8a878,.05);
  /* Gatter aus Rundholz mit Lücke nach vorn */
  {const q=R.P(GX,GZ);zaunL(q[0],q[1],GR,24,Math.PI*.62,3.8,0x9a7a52)}
  /* Herde */
  [[.6,-8.4,.6,1.2],[4.2,-9.6,2.6,1.25],[7.6,-7.6,2.2,1.2],[8,-3.8,-2.6,1.15],[5.6,-5.4,.4,1.2],[-1.2,-5.4,-.4,1.1],[2.4,-6,-1.6,.75],[6,-1.6,-2.9,.8]].forEach((p,i)=>euTier(R,q=>skRenM(q,i%2===1||i>5),p[0],p[1],p[2],p[3],p[3]>1?1:.7));
  /* zwei Tiere ziehen draußen ihre Runde durch die Flechten */
  {const B=bahn(skRund([[-10.4,-8.8],[-7,-9.4],[-2.6,-12.2],[-4.6,-13.2],[-9.4,-11.4]],.6));[0,2.6].forEach((o,i)=>{const w=grp(0,0,0,g),r=skRenM(w,!!i,true);r.scale.setScalar(i?.8:1.15);bewegt(w,t=>{const p=B.at(t*.6-o),n=B.at(t*.6-o+.6);w.position.set(p[0],0,p[1]);w.rotation.y=Math.atan2(-(n[1]-p[1]),n[0]-p[0]);if(r.userData.anim)r.userData.anim(t)})})}
  /* Zelt (Lavvu) mit Stangen, offenem Eingang und Rauch */
  {const Z=grp(-8.6,0,-3.4,g),N=12,r=3.1,H=5.6;Z.rotation.y=.75;const ver=[];for(let i=0;i<N;i++){const a=i/N*6.283+.262+Math.PI/2,b=a+6.283/N;if(i===N-1)continue;ver.push([a,b,i])}
    const P=[],C=[],c1=new THREE.Color(0xe8dcc0),c2=new THREE.Color(0xd8c8a4),c3=new THREE.Color(0xb8483a),c4=new THREE.Color(0x3a5a8a);const pu=(a,f)=>[Math.cos(a)*r*(1-f*.9),H*f,Math.sin(a)*r*(1-f*.9)],t3=(a,b,c,f)=>[a,b,c,a,c,b].forEach(p=>{P.push(p[0],p[1],p[2]);C.push(f.r,f.g,f.b)});
    ver.forEach(q=>{[[0,.1,c1],[.1,.14,c3],[.14,.17,c4],[.17,.88,q[2]%2?c1:c2]].forEach(b=>{const A=pu(q[0],b[0]),B=pu(q[1],b[0]),D=pu(q[1],b[1]),E=pu(q[0],b[1]);t3(A,E,B,b[2]);t3(B,E,D,b[2])})});
    const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(P,3));G.setAttribute('color',new THREE.Float32BufferAttribute(C,3));G.computeVertexNormals();const m=new THREE.Mesh(G,wkVMat());m.castShadow=true;Z.add(m);
    for(let i=0;i<N;i++){const a=i/N*6.283+.262+Math.PI/2,x=Math.cos(a),z=Math.sin(a),s=grp(0,0,0,Z),L=Math.hypot(r*1.06,H*1.18),c=cyl(.05,L,0x6a4a32,0,0,0,s);c.position.set(x*r*.47,H*.59-.02,z*r*.47);c.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),new THREE.Vector3(-x*r*1.06,H*1.18,-z*r*1.06).normalize())}
    cyl(2.5,.06,0xa8845a,0,.06,0,Z);box(1.5,.1,.9,0xb8483a,-1.2,.14,-.6,Z).rotation.y=.9;box(1.5,.1,.9,0x3a6a8a,1.2,.14,-.6,Z).rotation.y=-.9;for(let i=0;i<7;i++)sph(.14,0x8a8f96,Math.cos(i*.9)*.5,.14,Math.sin(i*.9)*.5,Z);rauch(Z,0,H+.5,0);R.k(-8.6,-3.4,3.1)}
  /* Feuerstelle mit Dreibein und Kessel */
  {const q=R.P(-4.6,2.6);feuer(q[0],q[1],.75);const D=grp(-4.6,0,2.6,g);[0,2.09,4.19].forEach(a=>{const c=cyl(.06,3.4,0x6a4a32,0,0,0,D);const x=Math.cos(a)*1.25,z=Math.sin(a)*1.25;c.position.set(x/2,1.5,z/2);c.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),new THREE.Vector3(-x,3.1,-z).normalize())});box(.03,1.2,.03,0x2a2a2e,0,2.4,0,D);const k=grp(0,1.75,0,D);sph(.42,0x2e2e34,0,0,0,k,1,.85,1);cyl(.4,.08,0x3a3a40,0,.22,0,k);cyl(.34,.03,0xb87a3a,0,.27,0,k);bewegt(k,t=>{k.rotation.z=Math.sin(t*1.4)*.06})}
  {const a=R.P(-7.2,3.6),b=R.P(-4.8,5.6);stammbank(a[0],a[1],1.3);stammbank(b[0],b[1],3.0)}
  const s1=euFig(-7.1,3.9,1.3,heuteO(1,{sitzt:1,y:.8,s:1.3,j:0x2a5a9a}),g);skBorten(s1,0xd8302a,0xf2c230);{const k=skHand(s1);cyl(.13,.2,0xa8743f,0,0,.06,k);armSchwung(s1,'ar',1.3,.3,1.2,0)}
  euFig(-5.3,5.6,3.0,heuteO(6,{sitzt:1,y:.8}),g).ar.rotation.x=-1.2;euFig(-4.3,5.55,3.0,heuteO(9,{sitzt:1,y:.8,s:1}),g).al.rotation.x=-1.3;
  /* Hüterin füttert mit Flechten, Hüter lehnt am Gatter, Kind streichelt den Husky */
  const h1=euR(R,3.4,-3.6,.5,3,{j:0x3a7a5a});skBorten(h1,0xd8302a,0xf2c230);{const k=grp(0,-.8,.15,h1.ar);sph(.26,SK_FLECHTE[1],0,0,.1,k,1,.6,1);armSchwung(h1,'ar',1.35,.15,1.4,0);const q=grp(0,-.85,.1,h1.al);korbS(q,0,-.35,0,SK_FLECHTE[0],.7)}
  const h2=euR(R,-.6,1.4,2.4,12,{j:0x8a3a3a,hut:'muetze',hutf:0x2a4a7a});skBorten(h2,0x2a68b8,0xf2c230);armSchwung(h2,'ar',2.3,.3,1.6,0);
  const ki=euR(R,4.4,5.4,-.3,5,{s:1});armSchwung(ki,'ar',1.1,.3,2,0);
  euTier(R,skHuskyM,4.4,6.8,2.7,1.35,.8);euTier(R,skHuskyM,-9.4,1.4,.4,1.35,.8);euR(R,6.4,4,-2.6,11,{});
  /* Schlitten aus Holz, im Sommer abgestellt */
  {const S=grp(9,0,6.2,g);S.rotation.y=.5;[-.6,.6].forEach(z=>{box(3.6,.12,.16,0x8a6038,0,.1,z,S);const b=box(1,.12,.16,0x8a6038,2.1,.36,z,S);b.rotation.z=.65;[-1.3,0,1.3].forEach(x=>box(.1,.5,.1,0x7a5230,x,.38,z,S))});for(let i=0;i<5;i++)box(3.3,.07,.22,i%2?0xb88a54:0xa8743f,0,.66,-.56+i*.28,S);box(.1,.9,.1,0x7a5230,-1.6,1.1,-.55,S);box(.1,.9,.1,0x7a5230,-1.6,1.1,.55,S);box(.1,.1,1.3,0x7a5230,-1.6,1.55,0,S);box(.9,.4,.8,0xb8483a,.2,.9,0,S);box(.92,.08,.82,0xf2c230,.2,.95,0,S);wkSeilrolle(S,1.1,.7,0,.6);R.kasten(9,6.2,4.2,1.7,.5)}
  /* Brennholz, Krüge, Boulder, kleine Birken */
  {const q=R.P(-11,4.4);holzstapel(q[0],q[1],.4)}korbS(g,-6.4,0,.6,0xe08a2a,1.1);R.k(-6.4,.6,.5);
  [[-12.4,0,3,.55],[-11.4,-6.8,3,.6],[-3.6,-9.6,3,.5],[12.4,-4,3,.6],[12,1.4,3,.55],[11,-11,2,.7],[-8.4,8.8,3,.55],[6.6,9.8,3,.5],[4.6,-13.6,3,.6],[-13,-6,2,.65]].forEach(p=>{const q=R.P(p[0],p[1]);baum(q[0],q[1],p[2],p[3])});
  [[10.4,-1.2,1.2],[-12.6,-3.2,1],[1.6,4.4,.5],[8.6,9.6,.9],[-6.8,9.8,.8]].forEach(p=>{const q=R.P(p[0],p[1]);if(p[2]>.6)findlingS(q[0],q[1],p[2])});{const q=R.P(-4,10.4);steinmann(q[0],q[1],1.1)}
  {const q=R.P(0,-3);flieger(q[0],q[1],8,9,0,.4,0x4a4a50,0xd8d8d4)}
  skStreu(R,90,0,7,['f','g','f','s'],(x,z)=>Math.hypot(x-GX,z-GZ)>GR-.6);skStreu(R,190,4,14.6,['f','h','f','g','s','f','w','h'])}

function etappeSK(){[ortFjordFaehre,ortRoteHaeuser,ortElche,ortSauna,ortRentiere].forEach(f=>{try{f()}catch(e){console.error('Fehler in '+f.name+':',e)}})}
/*@@TEILE-ENDE@@*/
/* ==================== Etappe 4: Landschaft je Gebiet, Kleinteile, Rand ==================== */
const SGX0=-212,SGZ0=-276,SGW=213,SGH=239,SG=new Uint8Array(SGW*SGH);
function sgMark(x,z,r){const i0=Math.max(0,Math.floor((x-r-SGX0)/2)),i1=Math.min(SGW-1,Math.ceil((x+r-SGX0)/2)),j0=Math.max(0,Math.floor((z-r-SGZ0)/2)),j1=Math.min(SGH-1,Math.ceil((z+r-SGZ0)/2));for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const cx=i*2+SGX0,cz=j*2+SGZ0;if((cx-x)*(cx-x)+(cz-z)*(cz-z)<=r*r)SG[j*SGW+i]=1}}
function sgFrei(x,z){const i=Math.round((x-SGX0)/2),j=Math.round((z-SGZ0)/2);return i>=0&&i<SGW&&j>=0&&j<SGH&&!SG[j*SGW+i]}
const TH={};function thFrei(x,z,d){const i=Math.floor(x/8),j=Math.floor(z/8);for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++){const l=TH[(i+a)+'|'+(j+c)];if(l)for(let k=0;k<l.length;k++){const q=l[k];if((q[0]-x)*(q[0]-x)+(q[1]-z)*(q[1]-z)<d*d)return false}}return true}
function thSet(x,z){const k=Math.floor(x/8)+'|'+Math.floor(z/8);(TH[k]=TH[k]||[]).push([x,z])}
function waldBaum(x,z,art,s,kreise){const alt=KREISE;KREISE=kreise!==false;baum(x,z,art,s);KREISE=alt;thSet(x,z)}
function sgFrei2(x,z){return EXTRAZONEN.every(e=>Math.hypot(x-e.x,z-e.z)>e.r+2)}
/* Bäume des Südens (instanziert): Olivenbaum, Zypresse, Pinie, Palme, Orangenbaum */
function olivenbaum(x,z,s){s=s||1;inst('cyl',x,.9*s,z,.32*s,1.8*s,.32*s,0x7a6a58);inst('sph',x,2.6*s,z,1.9*s,1.2*s,1.9*s,0x8a9a6a);inst('blm',x+.8*s,2.9*s,z+.4*s,1.2*s,.9*s,1.2*s,0x9aa878);inst('blm',x-.7*s,2.4*s,z-.5*s,1.1*s,.8*s,1.1*s,0x7a8a5a);if(KREISE)kreis(x,z,.5*s)}
function zypresse(x,z,s){s=s||1;inst('cyl',x,.5*s,z,.2*s,1*s,.2*s,0x5a4a3a);inst('sph',x,3.6*s,z,.9*s,3.4*s,.9*s,0x2a5a32);if(KREISE)kreis(x,z,.45*s)}
function pinie(x,z,s){s=s||1;inst('cyl',x,2.6*s,z,.28*s,5.2*s,.28*s,0x8a5a3a);inst('sph',x,5.8*s,z,3*s,1*s,3*s,0x3a6a3a);inst('blm',x+.8*s,6.3*s,z,2*s,.7*s,2*s,0x447a40);if(KREISE)kreis(x,z,.5*s)}
function palme(x,z,s){s=s||1;for(let i=0;i<6;i++)inst('cyl',x+i*.12*s,(.55+i)*s,z,(.3-i*.02)*s,1.05*s,(.3-i*.02)*s,i%2?0x9a7a50:0x8a6a44);for(let i=0;i<7;i++){const a=i/7*6.283;inst('sph',x+.7*s+Math.cos(a)*1.4*s,6.2*s,z+Math.sin(a)*1.4*s,1.6*s,.18*s,.5*s,0x4a9a3a,-a)}if(KREISE)kreis(x,z,.45*s)}
function orangenbaum(x,z,s){s=s||1;inst('cyl',x,.8*s,z,.22*s,1.6*s,.22*s,0x6a4a30);inst('sph',x,2.3*s,z,1.4*s,1.2*s,1.4*s,0x2f7a34);for(let i=0;i<7;i++){const a=i*.9;inst('sph',x+Math.cos(a)*1.25*s,(2+i%3*.4)*s,z+Math.sin(a)*1.25*s,.18*s,.18*s,.18*s,0xf08a1a)}if(KREISE)kreis(x,z,.45*s)}
/* Bäume je Gebiet: Norden Fichten, Birken, Kiefern; Mitte Laubbäume; Süden Oliven, Zypressen, Pinien, Palmen, Orangen */
function gebBaum(x,z,geb,s){const r=nr(),T=(fn,k)=>{fn(x,z,s*(k||1));thSet(x,z)};
  if(geb==='SK'){if(r<.45)waldBaum(x,z,2,s);else if(r<.8)waldBaum(x,z,3,s);else waldBaum(x,z,4,s)}
  else if(geb==='NL'){if(r<.35)waldBaum(x,z,3,s);else waldBaum(x,z,[0,1,5][Math.floor(nr()*3)],s)}
  else if(geb==='ES'){if(r<.35)T(olivenbaum);else if(r<.6)T(orangenbaum);else if(r<.8)T(pinie,.9);else T(palme)}
  else if(geb==='IT'){if(r<.4)T(zypresse);else if(r<.7)T(pinie,.9);else T(olivenbaum)}
  else if(geb==='GR'){if(r<.5)T(olivenbaum);else if(r<.75)T(zypresse);else T(pinie,.85)}
  else if(geb==='FR'){if(r<.2)T(zypresse);else waldBaum(x,z,[0,0,1,5][Math.floor(nr()*4)],s)}
  else if(geb==='OST')waldBaum(x,z,[0,2,2,1,3][Math.floor(nr()*5)],s);
  else waldBaum(x,z,[0,0,1,5,2][Math.floor(nr()*5)],s)}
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
  const belegt=[],zaehl={},ORTE2=EXTRAZONEN.concat([{x:BHF.x,z:184,r:18},{x:0,z:TORZ,r:12},{x:SEE.x,z:SEE.z,r:SEE.rx+3},{x:TEICH.x,z:TEICH.z,r:TEICH.rx+2}],BACHTEICHE);
  const platz=(x,z,r)=>z>TORZ+5+r*.5&&z<GRENZE.z1-12-r*.5&&x>GRENZE.x0+4+r&&x<GRENZE.x1-4-r&&wegAbstand(x,z)>r+.8&&!imSee(x,z,r+1.5)&&!ORTE2.some(e=>Math.hypot(e.x-x,e.z-z)<e.r+r*.8)&&!belegt.some(b=>Math.hypot(b[0]-x,b[1]-z)<b[2]+r*.9)&&
    !BACHS.some(s=>s.some(q=>Math.hypot(q[0]-x,q[1]-z)<r+2.4))&&!colliders.some(c=>Math.hypot(c.x-x,c.z-z)<c.r+r*.75)&&!sperrKaesten.some(k=>Math.hypot(k.x-x,k.z-z)<Math.hypot(k.hb,k.ht)+r*.8)&&!sperrLinien.some(q=>{const vx=q.x2-q.x1,vz=q.z2-q.z1,l=vx*vx+vz*vz||1;let t=((x-q.x1)*vx+(z-q.z1)*vz)/l;t=t<0?0:t>1?1:t;return Math.hypot(x-q.x1-vx*t,z-q.z1-vz*t)<r*.8});
  const streu=(x,z,r,n,fn)=>{for(let i=0;i<n;i++){const a=nr()*6.283,q=Math.sqrt(nr())*r;fn(x+Math.cos(a)*q,z+Math.sin(a)*q,i)}};
  const steh=(fn,x,z,rot,sk,r)=>{const t=fn(scene);t.position.set(x,0,z);t.rotation.y=rot;t.scale.setScalar(sk);lebendig.push({o:t,ph:nr()*6});kreis(x,z,r)};
  const ALLE='DFNEIGOS';
  const T=[
   /* Name, Radius, Mindestabstand gleicher Art, Gebiete (D Deutschland, F Frankreich, N Niederlande und Großbritannien, E Spanien und Portugal, I Italien, G Griechenland, O Mittel- und Osteuropa, S Skandinavien), Bauplan */
   ['teich',6.4,110,'DFOS',(x,z)=>{teichBau(x,z,3.9,WASSER);schilfAm(x,z,3.9,0,6.28,10);seerose(x+1,z-.6,1,true);seerose(x-1.4,z+.8,.8,false);for(let i=0;i<2;i++)streif(ente,pendel(spl([[x-1.5,z-1.1],[x+1.1,z-1.5],[x+1.5,z+.8],[x-.8,z+1.5]],1.2),.2),.7,i*5,1.2);froschAuf(x+3.6,.05,z+2,.8)}],
   ['hain',7.2,21,ALLE,(x,z)=>{const n=3+Math.floor(nr()*3),g=gebAn(x,z);for(let i=0;i<n;i++){const a=i*2.3+nr(),q=i?3.6+nr()*2:0;gebBaum(x+Math.cos(a)*q,z+Math.sin(a)*q,g,.8+nr()*.45)}streu(x,z,5.5,10,(a,b)=>{if(g==='SK'){if(nr()<.5)heide(a,b,.9);else farn(a,b,1)}else if(g==='ES'||g==='IT'||g==='GR'){if(nr()<.6)steppengras(a,b,.8);else busch(a,b,.6,0x6a8a4a)}else if(nr()<.5)busch(a,b,.7+nr()*.4);else farn(a,b,1)})}],
   ['schafe',8,64,'GNSE',(x,z)=>{for(let i=0;i<5;i++){const a=i*1.3+nr(),q=i?2.2+nr()*2.4:0;steh(p=>wkSchafM(p,[WK_WOLLE,0xf2eee4,0x6a5a4a,WK_WOLLE,0x3a3430][i]),x+Math.cos(a)*q,z+Math.sin(a)*q,nr()*6,i===4?.7:1.05,.9)}streu(x,z,6,12,(a,b)=>gras(a,b,.7))}],
   ['kuehe',8,80,'DOF',(x,z)=>{for(let i=0;i<3;i++){const a=i*2.1+nr(),q=i?2.8+nr()*2:0;steh(kuhM,x+Math.cos(a)*q,z+Math.sin(a)*q,nr()*6,1,1.1)}streu(x,z,6,14,(a,b,i)=>i%3?gras(a,b,.7):blumeI(a,b,3))}],
   ['boot',4.6,46,'NSG',(x,z,k)=>{/* Boote nur am Wasser, sonst Rastplatz mit Tisch und zwei Baenken */if(imSee(x,z,14))wkBootLand(x,z,zumWeg(x,z)+Math.PI/2,k);else{const r=zumWeg(x,z),c=Math.cos(r),q=Math.sin(r);tischL(scene,x,z,2.4,1.1,0x9a6a3a,r);sperrKasten(x,z,2.5,1.2,r);mbank(x+q*1.5,z+c*1.5,r+Math.PI);mbank(x-q*1.5,z-c*1.5,r);if(k%2){korbS(scene,x,1,z,0xd8302a,.6)}}streu(x,z,3.4,5,(a,b)=>gras(a,b,.6))}],
   ['findling',3.8,38,'SOG',(x,z)=>{findlingS(x,z,1.8+nr()*.9);fels(x+2.6,z+1.2,1.1);streu(x,z,3.6,6,(a,b)=>{if(nr()<.5)heide(a,b,.9);else farn(a,b,1)});streu(x,z,3,4,(a,b)=>moos(a,b,1))}],
   ['weinberg',8.4,40,'FIE',(x,z)=>{const r=zumWeg(x,z),c=Math.cos(r),s=Math.sin(r),L=(a,b)=>[x+a*c+b*s,z-a*s+b*c];for(let i=0;i<4;i++)for(let j=0;j<9;j++){const p=L(-5.4+j*1.35,-3.6+i*2.4);if(j%2===0)inst('cyl',p[0],.75,p[1],.05,1.5,.05,0x8a6a4a);inst('sph',p[0],.85,p[1],.85,.42,.3,[0x4a8a3a,0x5a9a3a][j%2],r);if(j%2)inst('sph',p[0]+.2,.85,p[1],.12,.18,.12,0x5a2a6a)}sperrKasten(x,z,12.4,9.4,r)}],
   ['olivenhain',8,46,'EIG',(x,z)=>{for(let i=0;i<4;i++){const a=i*1.57+nr()*.4,q=3.6+nr();olivenbaum(x+Math.cos(a)*q,z+Math.sin(a)*q,.8+nr()*.3);thSet(x+Math.cos(a)*q,z+Math.sin(a)*q)}streu(x,z,6,12,(a,b)=>steppengras(a,b,.7))}],
   ['zypressen',7,60,'IF',(x,z)=>{const r=zumWeg(x,z),c=Math.cos(r),s=Math.sin(r);for(let i=0;i<5;i++){const d=-5.6+i*2.8;zypresse(x+d*c,z-d*s,.9+nr()*.25);thSet(x+d*c,z-d*s)}streu(x,z,5,6,(a,b)=>steppengras(a,b,.6))}],
   ['lavendel',7.4,40,'F',(x,z)=>{const r=zumWeg(x,z),c=Math.cos(r),s=Math.sin(r);for(let i=0;i<5;i++)for(let j=0;j<10;j++){const a=-5+j*1.1,b=-3.6+i*1.8;inst('sph',x+a*c+b*s,.4,z-a*s+b*c,.5,.42,.5,j%2?0x8a6ac8:0x9a7ad8)}sperrKasten(x,z,11.4,8.4,r)}],
   ['tulpen',7.6,34,'N',(x,z,k)=>{const r=zumWeg(x,z),c=Math.cos(r),s=Math.sin(r),F=[0xd8302a,0xf2c230,0xf27aa0,0xffffff,0xf08a1a,0x9a4ab0];for(let i=0;i<6;i++)for(let j=0;j<11;j++){const a=-5.5+j*1.1,b=-3.75+i*1.5,px=x+a*c+b*s,pz=z-a*s+b*c;inst('cyl',px,.25,pz,.04,.5,.04,0x4a8a3a);inst('sph',px,.55,pz,.14,.2,.14,F[(i+k)%6])}sperrKasten(x,z,12,9,r)}],
   ['fahrraeder',3,80,'ND',(x,z,k)=>{const r=zumWeg(x,z);for(let i=0;i<3;i++)euFahrrad(x+Math.sin(r)*i*.9,z+Math.cos(r)*i*.9,r+Math.PI/2,EU_KOFFER[(i+k)%6],scene);sperrKasten(x+Math.sin(r)*.9,z+Math.cos(r)*.9,1.6,3.2,r)}],
   ['heu',3.6,46,'DO',(x,z)=>{ballen(x,z,nr()*3);if(nr()<.6)ballen(x+2.4,z+.8,nr()*3)}],
   ['feldchen',8.4,38,'DFO',(x,z,k)=>{const r=zumWeg(x,z),c=Math.cos(r),s=Math.sin(r),L=(a,b)=>[x+a*c+b*s,z-a*s+b*c];for(let i=0;i<5;i++)for(let j=0;j<10;j++){const p=L(-5+j*1.1,-3.6+i*1.5);if(k%2)inst('box',p[0],.55,p[1],1,1,.7,0xd8c060,r);else{inst('con',p[0],.45,p[1],.35,.9,.35,0x8ab04a);inst('blm',p[0],.95,p[1],.14,.14,.14,0xf2d030)}}sperrKasten(x,z,11.4,8,r)}],
   ['huehner',3.6,90,'DOF',(x,z)=>{for(let i=0;i<5;i++){const a=i*1.25+nr(),q=i?1.4+nr()*1.6:0;steh(i?henneM:hahnM,x+Math.cos(a)*q,z+Math.sin(a)*q,nr()*6,1.3,.4)}streu(x,z,3,6,(a,b)=>inst('blm',a,.03,b,.08,.03,.08,0xe8d890))}],
   ['steinmann',2,60,'S',(x,z)=>{steinmann(x,z,1+nr()*.5);streu(x,z,2,5,(a,b)=>gras(a,b,.6))}],
   ['heide',4.6,18,'S',(x,z,k)=>{streu(x,z,4.4,16,(a,b,i)=>{if(i%3)heide(a,b,.8+nr()*.4);else blumeI(a,b,[3,4,1][k%3])})}],
   ['wiese',4,20,'DFNOS',(x,z,k)=>{const f=k%6;streu(x,z,4,30,(a,b,i)=>{if(i%4)blumeI(a,b,i%7?f:3);else gras(a,b,.6)})}],
   ['trockenwiese',4,20,'EIG',(x,z,k)=>{streu(x,z,4,22,(a,b,i)=>{if(i%3)steppengras(a,b,.6+nr()*.4);else blumeI(a,b,[1,2,0][k%3])})}],
   ['busch',2.4,13,ALLE,(x,z)=>{const g=gebAn(x,z),sued=g==='ES'||g==='IT'||g==='GR';busch(x,z,.9+nr()*.5,sued?[0x6a8a4a,0x5a7a3a][Math.floor(nr()*2)]:[0x3f8a3a,0x2f7a34,0x4a8a3a][Math.floor(nr()*3)]);streu(x,z,2.2,6,(a,b)=>sued?steppengras(a,b,.5):gras(a,b,.5+nr()*.5))}]];
  const KURZ={DE:'D',FR:'F',NL:'N',ES:'E',IT:'I',GR:'G',OST:'O',SK:'S'};
  let k=0;
  for(const[name,r,ab,gb,fn] of T){zaehl[name]=[];const off=nr()*5;for(let z=TORZ+6+off;z<GRENZE.z1;z+=5)for(let x=GRENZE.x0+4+off;x<GRENZE.x1;x+=5){const xx=x+(nr()-.5)*3.6,zz=z+(nr()-.5)*3.6;if(gb.indexOf(KURZ[gebAn(xx,zz)])<0||zaehl[name].some(q=>Math.hypot(q[0]-xx,q[1]-zz)<ab)||!platz(xx,zz,r))continue;fn(xx,zz,k++);belegt.push([xx,zz,r]);zaehl[name].push([xx,zz]);sgMark(xx,zz,r)}}
  window.__fuellen=Object.fromEntries(Object.entries(zaehl).map(e=>[e[0],e[1].length]));
  /* Blumen und Gras an den Wegrändern */
  NETZ.forEach((q,w)=>{for(let i=3;i<q.s.length-3;i+=4){const a=q.s[i-1],b=q.s[i+1],p=q.s[i],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,sd=(i/4+w)%2?1:-1,x=p[0]-(b[1]-a[1])/l*sd*(q.w/2+1),z=p[1]+(b[0]-a[0])/l*sd*(q.w/2+1);
    if(z<TORZ+4||wegAbstand(x,z)<.4||imSee(x,z,1)||ORTE2.some(e=>Math.hypot(e.x-x,e.z-z)<e.r))continue;const g=gebAn(x,z),st=g==='SK'||g==='ES'||g==='IT'||g==='GR';for(let j=0;j<3;j++){const a2=x+(nr()-.5)*1.3,b2=z+(nr()-.5)*1.3;if(j)st&&j===2?steppengras(a2,b2,.7):blumeI(a2,b2,(w+Math.floor(i/24))%6);else gras(a2,b2,.5)}}});
}
/* Einbaum mit Paddlerin oder Paddler (fährt auf dem See) */
function einbaum(par,i){const g=grp(0,0,0,par);const s=cyl(.42,4.2,0x7a5230,0,.32,0,g,true);s.rotation.z=Math.PI/2;s.scale.z=.8;box(3.4,.05,.5,0x4a3220,0,.62,0,g);cone(.42,.6,0x7a5230,2.35,.32,0,g).rotation.z=-Math.PI/2;
  const m=szFig(-.4,0,Math.PI/2,szo(i,{sitzt:1,s:1}),g);m.g.position.y=.05;const p=grp(0,1.3,0,m.g);cyl(.04,1.8,0x8a6038,0,0,.5,p).rotation.x=.4;m.al.rotation.x=-1.2;m.ar.rotation.x=-1.2;bewegt(p,t=>{p.rotation.z=Math.sin(t*2.4+i)*.5});return g}
function etappe4(){
  /* ---- Sperr-Raster: Wege, Orte, Eingang, Festplatz, Wasser ---- */
  WEGE.forEach(s=>s.forEach(q=>sgMark(q[0],q[1],4.4)));EXTRAZONEN.forEach(e=>sgMark(e.x,e.z,e.r+3));sgMark(BHF.x,186,18);sgMark(FEST.x,FEST.z,28);for(let z=TORZ-30;z<TORZ+12;z+=2)sgMark(0,z,6);
  WL.forEach((q,k)=>BACHS[k].forEach(p=>sgMark(p[0],p[1],q.w/2+3.2)));[SEE,TEICH].forEach(E=>{for(let a=0;a<6.283;a+=.1)for(let f=0;f<1;f+=.15)sgMark(E.x+Math.cos(a)*E.rx*f,E.z+Math.sin(a)*E.rz*f,E.rx*.25+3)});
  /* ---- Ufer: Steine, Farn, Schilf; Fische schwimmen ---- */
  BACHS.forEach((s,k)=>{const w=WL[k].w;s.forEach((q,i)=>{if(i%2||i<2)return;const a=s[Math.max(0,i-1)],c=s[Math.min(s.length-1,i+1)],tx=c[0]-a[0],tz=c[1]-a[1],l=Math.hypot(tx,tz)||1,nx=-tz/l,nz=tx/l;[-1,1].forEach(sg=>{const x=q[0]+nx*sg*(w/2+1.1),z=q[1]+nz*sg*(w/2+1.1);if(imSee(x,z,.5)||wegAbstand(x,z)<1.5||EXTRAZONEN.some(e=>Math.hypot(x-e.x,z-e.z)<e.r+1))return;if(nr()<.55)inst('sph',x,.18,z,.4+nr()*.3,.25,.35,0x9aa0a6);if(nr()<.35)farn(q[0]+nx*sg*(w/2+1.8),q[1]+nz*sg*(w/2+1.8),1.1);if(nr()<.3){const h=1.4+nr();inst('con',x,h/2,z,.07,h,.07,0x6a9a4a)}})});
    const B=pendel(s.filter(q=>Math.abs(q[0])<205&&q[1]<196),w>6?1.6:.5);for(let i=0;i<(w>6?7:4);i++){const f=fischK(scene,[0x8aa0a8,0x7a9a8a,0xb8a070][i%3]);f.scale.setScalar(w>6?.5:.36);fahren(f,B,.8+i*.1,i*B.L/7)}
    libelle(s[Math.floor(s.length/3)][0],s[Math.floor(s.length/3)][1],3,1.3,k+1,0x2a9ad8)});
  /* ---- Mittelmeer und Atlantikbucht: Steine am Strand, Enten ---- */
  for(let i=0;i<80;i++){const a=nr()*6.283,x=SEE.x+Math.cos(a)*(SEE.rx+1.9),z=SEE.z+Math.sin(a)*(SEE.rz+1.9);if(z>GRENZE.z1-2||wegAbstand(x,z)<2||Math.hypot(x-BHF.x,z-190)<16||EXTRAZONEN.some(e=>Math.hypot(x-e.x,z-e.z)<e.r+.5))continue;inst('sph',x,.2,z,.5+nr()*.4,.3,.45,[0x9aa0a6,0x8a8a84,0xa8a49a][i%3]);if(nr()<.3)inst('blm',x+.4,.08,z,.4,.06,.3,0x5a6a2a)}
  for(let i=0;i<3;i++)streif(ente,bahn(Array.from({length:30},(_,j)=>{const a=j/30*6.283;return[SEE.x-6+Math.cos(a)*SEE.rx*(.3+i*.12),SEE.z+Math.sin(a)*SEE.rz*(.3+i*.1)]})),.7,i*6,1.3);
  /* ---- Kleinteile an Haupt- und Rundwegen: Bänke, Laternen, Blumenkübel, Fahnen des Landes, Steine, Büsche ---- */
  (function(){const nahe=(x,z)=>EXTRAZONEN.some(e=>Math.hypot(x-e.x,z-e.z)<e.r+3)||Math.hypot(x-BHF.x,z-184)<20;let n=0;
    NETZ.slice(0,1+RINGE.length).forEach((q,w)=>{for(let i=8;i<q.s.length-8;i+=(w?17:12)){const a=q.s[i-2],b=q.s[i+2],p=q.s[i],tx=b[0]-a[0],tz=b[1]-a[1],l=Math.hypot(tx,tz)||1,sd=n%2?1:-1,x=p[0]-tz/l*sd*(q.w/2+1.6),z=p[1]+tx/l*sd*(q.w/2+1.6);n++;
      if(z<TORZ+5||nahe(x,z)||wegAbstand(x,z)<1||imSee(x,z,2)||!sgFrei2(x,z)||colliders.some(c=>Math.hypot(c.x-x,c.z-z)<c.r+1))continue;const rot=Math.atan2(-tz,tx),f=n%7;
      if(f===0)mbank(x,z,rot+(sd>0?Math.PI:0));else if(f===1)mlaterne(x,z);else if(f===2)kuebel(x,z);else if(f===3)euFahne(x,z,landAn(x,z),3.8);else if(f===4)findlingS(x,z,.8);else{busch(x,z,.9);blumeI(x+.9,z+.4,2)}}})})();
  /* ---- Gruppen zwischen den Orten ---- */
  fuellen();
  /* ---- einzelne Bäume in den Lücken, je Gebiet anders ---- */
  let n=0,t=0;while(n<190&&t++<18000){const x=GRENZE.x0+8+nr()*(GRENZE.x1-GRENZE.x0-16),z=TORZ+6+nr()*(GRENZE.z1-TORZ-22);if(!sgFrei(x,z)||wegAbstand(x,z)<3.5||imSee(x,z,4)||!thFrei(x,z,9))continue;gebBaum(x,z,gebAn(x,z),.85+nr()*.5);n++}
  /* ---- Außenrand: Bäume, dahinter Hügel mit Wald, im Nordosten Berge mit Schnee ---- */
  const ART=[0,0,1,2,2,3,4];
  for(let x=-208;x<=208;x+=7+nr()*5){waldBaum(x,GRENZE.z0+3+nr()*5,ART[Math.floor(nr()*7)],1.2+nr()*.4,false)}
  for(let z=-272;z<=194;z+=7+nr()*5){[-1,1].forEach(s=>{const x=s*(208-nr()*5);if(sgFrei2(x,z)&&wegAbstand(x,z)>3&&!BACHS.some(b=>b.some(q=>Math.hypot(q[0]-x,q[1]-z)<9)))gebBaum(x,z,z>TORZ?gebAn(x,z):'SK',1.1+nr()*.5)})}
  for(let x=-124;x<=32;x+=6+nr()*4){if(Math.abs(x-BHF.x)<18||imSee(x,197,3))continue;waldBaum(x,196+nr()*3,ART[Math.floor(nr()*7)],1.1+nr()*.3,false)}
  [[-252,158,50,11,46],[-300,190,80,14,50],[-266,-150,60,14,40],[-272,-40,50,18,46],[-260,70,56,12,40],[-80,240,50,12,26],[-10,246,40,10,20],[266,80,58,16,44],[-140,-320,70,16,30],[0,-330,60,18,30]].forEach(h=>{inst('sphT',h[0],-2,h[1],h[2]*.6,h[3],h[4]*.6,0x5f9a46);for(let i=0;i<14;i++){const a=nr()*6.283,q=Math.sqrt(nr())*.8,x=h[0]+Math.cos(a)*q*h[2]*.55,z=h[1]+Math.sin(a)*q*h[4]*.55,y=h[3]*Math.sqrt(Math.max(0,1-q*q))-3,s=1.8+nr()*.8;if(nr()<.5){inst('cyl',x,y+1.2*s,z,.3*s,2.4*s,.3*s,0x5a3a26);inst('con',x,y+4*s,z,2.4*s,5*s,2.4*s,0x2a5e3a)}else{inst('cyl',x,y+1.5*s,z,.4*s,3*s,.4*s,0x6a4a30);inst('sph',x,y+5*s,z,2.8*s,2.2*s,2.8*s,0x3f8a3a)}}});
  /* Berge mit Schneekappen: steile Fjordwände im Westen, Berge im Norden und Nordosten */
  [[290,-250,70,70],[200,-340,60,58],[330,-130,55,52],[90,-360,50,46],[-60,-370,46,40],[-290,-90,60,74],[-300,60,58,66],[-310,-240,70,80],[-200,-330,60,62]].forEach(b=>{inst('con',b[0],b[3]/2-2,b[1],b[2],b[3],b[2]*.8,0x7a8a78);inst('con',b[0],b[3]*.82,b[1],b[2]*.38,b[3]*.4,b[2]*.3,0xf2f4f6);inst('con',b[0]-b[2]*.3,b[3]*.3,b[1]+b[2]*.3,b[2]*.6,b[3]*.6,b[2]*.5,0x6a7a62)});
  /* Kulisse im Norden (hinter dem Tor) */
  t=0;n=0;while(n<60&&t++<6000){const x=GRENZE.x0+8+nr()*(GRENZE.x1-GRENZE.x0-16),z=GRENZE.z0+8+nr()*(TORZ-GRENZE.z0-12);if(!sgFrei(x,z)||!thFrei(x,z,7))continue;waldBaum(x,z,[1,2,0,5][Math.floor(nr()*4)],1,Math.abs(x)<70);n++}
  /* ferne Bäume hinter der Grenze (ohne Hindernis) */
  for(let i=0;i<60;i++){const a=nr()*6.283,rx=232+nr()*30,x=Math.cos(a)*rx,z=-40+Math.sin(a)*rx*1.15;if(Math.abs(x)<214&&z>-278&&z<214||z>186&&(x>-9||x<-136))continue;const s=1.6+nr()*.8;if(nr()<.6){inst('cyl',x,1.2*s,z,.3*s,2.4*s,.3*s,0x5a3a26);inst('con',x,4*s,z,2.4*s,5*s,2.4*s,0x2a5e3a)}else{inst('cyl',x,1.5*s,z,.4*s,3*s,.4*s,0x6a4a30);inst('sph',x,5*s,z,2.8*s,2.2*s,2.8*s,0x3f8a3a)}}
  /* ---- Unterwuchs (locker, nur abseits der Wege) ---- */
  const zuf=(fn,anz,geb)=>{let k=0,tt=0;while(k<anz&&tt++<anz*14){const x=GRENZE.x0+6+nr()*(GRENZE.x1-GRENZE.x0-12),z=TORZ+5+nr()*(GRENZE.z1-TORZ-14);if(!sgFrei(x,z)||wegAbstand(x,z)<1.5||imSee(x,z,1.5))continue;if(geb&&geb.indexOf(gebAn(x,z))<0)continue;fn(x,z);k++}};
  zuf((x,z)=>farn(x,z,1+nr()*.5),130,['SK','DE','NL','OST']);zuf((x,z)=>steppengras(x,z,.7+nr()*.6),200,['ES','IT','GR']);zuf((x,z)=>gras(x,z,.6+nr()*.5),420);zuf((x,z)=>blumeI(x,z),380);zuf((x,z)=>busch(x,z,.7+nr()*.4),90);zuf((x,z)=>heide(x,z,1),140,['SK'])}
/* ==================== Etappe 5: Bewegung, Menschen, Tiere, Finale ==================== */
function wandelt(B,v,ph,o,stein){const w=grp(0,0,0);const m=euFig(0,0,Math.PI/2,Object.assign({s:1.25},o),w);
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
  /* Reisende und Einheimische auf allen Wegen (manche mit Koffer oder Stadtplan, manche Kinder) */
  let k=0;NS.forEach((r,i)=>{if(r.length<8)return;const B=pendel(r,i?1.1:1.3);const anz=i===0?5:(r.length>110?2:1);for(let j=0;j<anz;j++){wandelt(B,1.5+((k+j)%3)*.35,j*6.283/anz+i*.7,heuteO(k*3+j,{koffer:(k+j)%3===0?1+k%6:0,karte:(k+j)%5===1}));k++}});
  /* Storch Karla stakst auf dem Hauptweg nahe dem Bahnhof */
  (function(){const E=pendel(hw([158,110]),2.4);const w=grp(0,0,0),q=storchM(w);q.scale.setScalar(1.1);w.userData.anim=t=>{if(q.userData.anim)q.userData.anim(t)};fahren(w,E,1.4,E.L*.35)})();
  /* ---- Tiere streifen umher ---- */
  streif(hundM,pendel(rg(0,.2,.8),1.4),1.6,2,1.1);streif(p=>katzeM(p,0x3a3a3e),pendel(rg(4,.1,.6),1.2),1.3,3,1.6);streif(gansM,pendel(rg(5,.2,.7),1.1),.9,1,1);streif(gansM,pendel(rg(5,.25,.75),1.5),.9,4,.9);
  streif(henneM,pendel(rg(6,.1,.5),.8),.8,0,1.3);streif(haseM,pendel(rg(10,0,.6),.6),1.8,8,1.3);streif(fuchsM,pendel(rg(11,0,1),.7),1.6,4,1.1);streif(p=>rehM(p,false),pendel(rg(12,.2,.9),.9),1,0,1.05);
  streif(eichM,pendel(rg(3,0,1),1.6),2.2,0,2.2);streif(p=>pferdM(p,0x8a5a32,0x3a2a1a),pendel(rg(7,.2,.6),1.8),1.2,1,.9);streif(p=>wkSchafM(p),pendel(rg(8,.1,.6),1.4),.8,2,1);
  /* Möwen über Meer und Kanal, Störche über dem Land */
  [[120,194,24,14,0,.3],[-150,-100,24,16,2,.28],[-170,194,22,15,4,.33],[60,-180,20,14,1,.3]].forEach(f=>flieger(f[0],f[1],f[2],f[3],f[4],f[5],0xf4f4f4,0x9aa0a6));
  [[-20,60,30,20,1,.2],[70,-40,34,22,3,.18],[-110,40,26,19,5,.22]].forEach(f=>flieger(f[0],f[1],f[2],f[3],f[4],f[5],0xf6f4ee,0x1a1a1e));
  /* ---- Schmetterlinge und Bienen ---- */
  [[-40,120,0xf6d030],[50,130,0xf08a2a],[-100,40,0xffffff],[120,80,0xf6d030],[140,-20,0xf08a2a],[100,-120,0xffffff],[-80,-140,0xf6d030],[-130,-40,0xf08a2a],[-20,-60,0xffffff],[60,30,0xf6d030],[30,110,0xf47ab0],[-40,110,0xffffff],[0,-180,0xf6d030],[160,-90,0xf47ab0]].forEach((f,i)=>{falter(f[0],f[1],5,1.5+(i%3)*.4,i*1.7,f[2]);if(i%3===0)falter(f[0]+3,f[1]-2,4,1.9,i+1,0xf47ab0)});
  [[-30,150],[30,150],[-40,-20],[40,-90],[100,-40],[-60,-140]].forEach((p,i)=>biene(p[0],p[1],2.5,1.5,i,i%2===1));
  /* ---- Glühwürmchen am Abend (erscheinen beim Finale) ---- */
  (function(){const N=220,pos=new Float32Array(N*3),bas=[];for(let i=0;i<N;i++){const x=(nr()-.5)*120,z=-266+nr()*80,y=.6+nr()*6;bas.push([x,y,z,nr()*6,.3+nr()*.5]);pos.set([x,y,z],i*3)}
    const c=document.createElement('canvas');c.width=c.height=32;const cx=c.getContext('2d'),gr=cx.createRadialGradient(16,16,0,16,16,16);gr.addColorStop(0,'rgba(255,255,220,1)');gr.addColorStop(.4,'rgba(230,255,170,.7)');gr.addColorStop(1,'rgba(230,255,170,0)');cx.fillStyle=gr;cx.fillRect(0,0,32,32);
    const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));const pm=new THREE.PointsMaterial({color:0xf0ffd0,size:1.6,map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:0}),pt=new THREE.Points(geo,pm);pt.frustumCulled=false;pt.visible=false;scene.add(pt);
    lebendig.push({o:{userData:{anim:t=>{const a=(typeof abend==='number')?abend:0;pt.visible=a>.05;if(!pt.visible)return;pm.opacity=Math.min(1,a)*(.75+Math.sin(t*3)*.25);for(let i=0;i<N;i++){const b=bas[i];pos[i*3]=b[0]+Math.sin(t*b[4]+b[3])*2.5;pos[i*3+1]=b[1]+Math.sin(t*b[4]*1.7+b[3])*.8;pos[i*3+2]=b[2]+Math.cos(t*b[4]+b[3])*2.5}geo.attributes.position.needsUpdate=true}}},ph:0})})();
}
/* Parade beim Finale: Storch Karla, Kinder und Erwachsene mit den Fahnen vieler Länder, Hund */
function paradeBauen(){const K=p=>{const g=storchM(p);g.scale.setScalar(1.6);return g},S=(i,land)=>p=>{const w=grp(0,0,0,p);const m=euFig(0,0,Math.PI/2,heuteO(i,{s:i%3?1.3:1}),w);if(land){const f=grp(0,-.8,.15,m.ar);cyl(.04,2.2,0xd8dce0,0,.9,0,f);const t=grp(0,1.7,0,f);euTuch(t,land,1,.65);m.ar.rotation.x=-.9}return w};
  const liste=[[K,1],[S(0,'eu'),1],[S(1,'de'),1],[S(2,'fr'),1],[S(3,'it'),1],[hundM,1.1],[S(4,'es'),1],[S(5,'nl'),1],[S(6,'gr'),1],[S(7,'pl'),1],[S(8,'se'),1],[S(9,'at'),1],[S(10,'gb'),1]];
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
      const w=new THREE.Vector3();m.getWorldPosition(w);const sc=m.getWorldScale(new THREE.Vector3()),kl=Math.max(sc.x,sc.y,sc.z)<.17,k=Math.floor(w.x/Z)+'|'+Math.floor(w.z/Z)+(kl?'|k':'');(gr[k]=gr[k]||{x:0,z:0,n:0,l:[],kl}).l.push(g);gr[k].x+=w.x;gr[k].z+=w.z;gr[k].n++;alt.push(m)})});
  const mat2=window.__VMAT=window.__VMAT||new THREE.MeshLambertMaterial({vertexColors:true}),B=[];
  for(const k in gr){const q=gr[k];let nv=0,ni=0;q.l.forEach(g=>{nv+=g.attributes.position.count;ni+=g.index?g.index.count:g.attributes.position.count});
    const P=new Float32Array(nv*3),N=new Float32Array(nv*3),C=new Float32Array(nv*3),I=new Uint32Array(ni);let vo=0,io=0;
    q.l.forEach(g=>{const c=g.attributes.position.count;P.set(g.attributes.position.array,vo*3);N.set(g.attributes.normal.array,vo*3);C.set(g.attributes.color.array,vo*3);
      if(g.index){const ix=g.index.array;for(let j=0;j<ix.length;j++)I[io+j]=ix[j]+vo;io+=ix.length}else{for(let j=0;j<c;j++)I[io+j]=vo+j;io+=c}vo+=c;g.dispose()});
    const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(P,3));G.setAttribute('normal',new THREE.BufferAttribute(N,3));G.setAttribute('color',new THREE.BufferAttribute(C,3));G.setIndex(new THREE.BufferAttribute(I,1));G.computeBoundingSphere();
    const mm=new THREE.Mesh(G,mat2);mm.castShadow=!q.kl;mm.userData.keep=1;mm.userData.fernR=1;scene.add(mm);B.push({o:mm,x:q.x/q.n,z:q.z/q.n,kl:q.kl,r:G.boundingSphere.radius})}
  alt.forEach(m=>{if(m.parent)m.parent.remove(m)});
  let ti=0;lebendig.push({o:{userData:{anim:()=>{if(++ti%5)return;const px=spieler.position.x,pz=spieler.position.z,w=(dist>35?82:100);B.forEach(r=>{const v=Math.hypot(r.x-px,r.z-pz)<(r.kl?Math.min(w,r.r+22):w);if(r.o.visible!==v)r.o.visible=v})}}},ph:0});
  window.__personenZellen=[B.length,alt.length];
  /* nach dem Aufbau (erstes Bild): weit ausgedehnte flache Teile (Wegstreifen, Ränder) gleicher Farbe zu je einem Teil verschmelzen */
  let fertig=0;lebendig.push({o:{userData:{anim:()=>{if(fertig++!==2)return;breiteZusammen();fernAusblenden();if(window.__statisch&&window.__personenStatisch)window.__personenStatisch.forEach(q=>window.__statisch.push(q))}}},ph:0})}
function breiteZusammen(){const tr=g=>(g.index?g.index.count:g.attributes.position.count)/3,gr={};
  scene.children.slice().forEach(o=>{if(!o.isMesh||o.isInstancedMesh||!o.visible||o.userData.keep||o.userData.anim||o.userData.frei||o.children.length)return;const g=o.geometry,m=o.material;if(Array.isArray(m)||!g.attributes.normal||g.attributes.color||tr(g)>3000)return;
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
/* Leistung: kleine feste Dinge (Geschirr, Knäufe, Blüten, Obst) je Zelle zu einem Block ohne Schatten verschmelzen; nur in der Nähe zeichnen */
function kleinZellen(){scene.updateMatrixWorld(true);const Z=45,gr={},alt=[],v=new THREE.Vector3(),sc=new THREE.Vector3(),PS=window.__personenStatisch||[],PR=/pruefung/.test(location.search),frei=o=>o.userData&&(o.userData.keep||o.userData.anim||o.userData.frei||o.userData.person||o.userData.fernR);
  scene.traverse(m=>{if(!m.isMesh||m.isInstancedMesh||m.children.length||!m.visible)return;const mt=m.material;if(Array.isArray(mt)||!mt.isMeshLambertMaterial||mt.transparent||mt.map||mt.vertexColors||!mt.color||(mt.emissive&&mt.emissive.getHex()))return;for(let a=m;a&&a!==scene;a=a.parent)if(frei(a)||!a.visible)return;
    const g0=m.geometry;if(!g0.attributes.normal)return;if(!g0.boundingSphere)g0.computeBoundingSphere();m.getWorldScale(sc);if(g0.boundingSphere.radius*Math.max(sc.x,sc.y,sc.z)>(g0===gBox?.75:.5))return;m.getWorldPosition(v);if(v.y>7||v.z<TORZ)return;
    const g=g0.clone();g.applyMatrix4(m.matrixWorld);if(PR&&/^(Box|Cylinder)(Buffer)?Geometry$/.test(g0.type)){g0.computeBoundingBox();const bb=g0.boundingBox,ww=bb.clone().applyMatrix4(m.matrixWorld);if(!(ww.max.y<.23||ww.min.y>1.2))PS.push({w:ww,bb:bb.clone(),inv:new THREE.Matrix4().copy(m.matrixWorld).invert(),farbe:mt.color.getHexString()})}
    const k=Math.floor(v.x/Z)+'|'+Math.floor(v.z/Z);(gr[k]=gr[k]||[]).push([g,mt.color]);alt.push(m)});
  const B=[];for(const k in gr){const L=gr[k];let nv=0,ni=0;L.forEach(q=>{const c=q[0].attributes.position.count;nv+=c;ni+=q[0].index?q[0].index.count:c});const P=new Float32Array(nv*3),N=new Float32Array(nv*3),C=new Float32Array(nv*3),I=new Uint32Array(ni);let vo=0,io=0;
    L.forEach(q=>{const g=q[0],c=g.attributes.position.count;P.set(g.attributes.position.array,vo*3);N.set(g.attributes.normal.array,vo*3);for(let i=0;i<c;i++){C[(vo+i)*3]=q[1].r;C[(vo+i)*3+1]=q[1].g;C[(vo+i)*3+2]=q[1].b}if(g.index){const ix=g.index.array;for(let j=0;j<ix.length;j++)I[io+j]=ix[j]+vo;io+=ix.length}else{for(let j=0;j<c;j++)I[io+j]=vo+j;io+=c}vo+=c;g.dispose()});
    const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(P,3));G.setAttribute('normal',new THREE.BufferAttribute(N,3));G.setAttribute('color',new THREE.BufferAttribute(C,3));G.setIndex(new THREE.BufferAttribute(I,1));G.computeBoundingSphere();
    const mm=new THREE.Mesh(G,window.__VMAT=window.__VMAT||new THREE.MeshLambertMaterial({vertexColors:true}));mm.userData.keep=1;mm.userData.fernR=1;scene.add(mm);const b=G.boundingSphere;B.push({o:mm,x:b.center.x,z:b.center.z,r:b.radius})}
  alt.forEach(m=>{if(m.parent)m.parent.remove(m)});
  let ti=0;lebendig.push({o:{userData:{anim:()=>{if(++ti%5)return;const px=spieler.position.x,pz=spieler.position.z;B.forEach(q=>{const n=Math.hypot(q.x-px,q.z-pz)-q.r<(dist>35?30:45);if(q.o.visible!==n)q.o.visible=n})}}},ph:0});window.__kleinZellen=[B.length,alt.length]}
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
['etappeDE','etappeFR','etappeNL','etappeES','etappeIT','etappeGR','etappeOST','etappeSK','etappe4','etappe5'].forEach(n=>{if(typeof window[n]==='function'){try{window[n]()}catch(e){console.error('Fehler in '+n+':',e)}}});
spotWasser();
instFlush();
kleinteileVereinfachen();
bewegteVerschmelzen();
personenZellen();
kleinZellen();
window.__weltTeile=new Set(scene.children);
}
