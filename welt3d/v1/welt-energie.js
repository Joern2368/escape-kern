/* Welt: Energie und Umwelt (Kennwort energie). Fest, gehostet. Enthält nur Daten und Bauanleitungen; die Engine (engine.js) ruft weltBauen() auf. */
/* 18. Welt (begonnen 10.12.2026). Orteliste und Karte von der Lehrkraft freigegeben; Entwurf entwuerfe/energie-karte.py. Ankunft am Bahnhof, Wind und Sonne auf dem Hügel im Osten, Wasser am Fluss im Westen, Kreislauf und Müll, Natur und Garten, Zukunftsviertel. */
/* Schilder: keine Hinweisschilder. Nur Ausgang, Geschafft!, Spielname und Zahlen-Schilder der Rätsel. Orte erkennt man an ihrem Aussehen. */
const SCHILDER=['Ausgang','Geschafft!'];
const WEGMAX=0;
const MASKOTTCHEN='Igel Ida';
const WELTORT='im Energie-Tal';
const START={x:0,z:140};
const VERTEXFARBEN=true,MERGEZELLE=75,FERNBESUCHER=65,FERNLEBEN=70;
const ZOOMMAX=45;
/* Sammelstücke: 25 mögliche Verstecke der 5 Edelsteine (gesucht mit werkzeuge/_verstecke.js, 10.12.2026) */
const SAMMELPOOL=[
  {x:11,z:124,ort:'Bahnhof mit Solardach'},{x:149,z:-178,ort:'Heizwerk mit Holzschnitzeln'},{x:-153,z:-140,ort:'Speicherbecken am Hang'},{x:-168,z:125,ort:'Kläranlage'},{x:18,z:-69,ort:'Naturteich mit Fröschen'},
  {x:160,z:-17,ort:'Windpark auf dem Höhenzug'},{x:155,z:128,ort:'Stromspeicher und Umspannwerk'},{x:-79,z:13,ort:'Kompostplatz mit Wurmkiste'},{x:-23,z:-170,ort:'Moor mit Holzsteg'},{x:86,z:49,ort:'Beerenfeld unter Solardächern'},
  {x:-171,z:-18,ort:'Wasserwerk mit Wasserturm'},{x:8,z:21,ort:'Schulgarten mit Hochbeeten'},{x:-68,z:-105,ort:'Klimawald zum Bäumepflanzen'},{x:94,z:-53,ort:'Strom- und Wasserstoff-Tankstelle'},{x:-53,z:130,ort:'Fahrradstation mit Lastenrädern'},
  {x:58,z:-119,ort:'Energiespar-Haus zum Hineinschauen'},{x:-96,z:-60,ort:'Naturbach mit Biberdamm'},{x:100,z:-177,ort:'Alte Zeche als Museum'},{x:-144,z:69,ort:'Wasserkraftwerk mit Wehr'},{x:133,z:-124,ort:'Holzhaus-Baustelle'},
  {x:36,z:-171,ort:'Umweltlabor mit Messstation'},{x:-33,z:-45,ort:'Streuobstwiese mit Saftpresse'},{x:65,z:118,ort:'Unverpackt-Laden mit Tauschregal'},{x:124,z:87,ort:'Solarpark mit Schafen'},{x:46,z:-12,ort:'Blühwiese mit Bienenstöcken'}
];
const BEREICHE={
  eingang:{name:'Bahnhof mit Solardach',x:0,z:136,plaetze:[]}
};
/* 40 Orte in 6 Gebieten (t = Seite des Eingangs: S, N, O, W; geb = Gebiet) */
const EXTRAZONEN=[
  {name:'Fahrradstation mit Lastenrädern',x:-44,z:128,r:11,t:'S',geb:'Ankunft'},{name:'E-Bus-Haltestelle mit Ladesäulen',x:44,z:130,r:10,t:'S',geb:'Ankunft'},{name:'Wochenmarkt',x:-24,z:96,r:14,t:'N',geb:'Ankunft'},{name:'Reparatur-Café',x:38,z:100,r:10,t:'N',geb:'Ankunft'},{name:'Unverpackt-Laden mit Tauschregal',x:72.7,z:127.7,r:10,t:'S',geb:'Ankunft'},{name:'Besucherzentrum mit Strampel-Rad',x:10.7,z:72.7,r:13,t:'S',geb:'Ankunft'},
  {name:'Wertstoffhof',x:-82.3,z:60.4,r:15,t:'S',geb:'Kreislauf'},{name:'Sortierhalle mit Förderbändern',x:-50,z:36,r:15,t:'S',geb:'Kreislauf'},{name:'Kompostplatz mit Wurmkiste',x:-88,z:16,r:11,t:'N',geb:'Kreislauf'},{name:'Biogasanlage mit Kuhstall',x:-64,z:-18,r:16,t:'S',geb:'Kreislauf'},{name:'Papier-Werkstatt',x:-18,z:50,r:10,t:'S',geb:'Kreislauf'},{name:'Kleidertausch-Pavillon',x:-26.4,z:10.8,r:9,t:'S',geb:'Kreislauf'},
  {name:'Wasserkraftwerk mit Wehr',x:-132,z:56,r:15,t:'N',geb:'Wasser'},{name:'Fischtreppe',x:-132.5,z:90.2,r:11,t:'S',geb:'Wasser'},{name:'Kläranlage',x:-160,z:126,r:15,t:'N',geb:'Wasser'},{name:'Wasserwerk mit Wasserturm',x:-177,z:-9.4,r:13,t:'N',geb:'Wasser'},{name:'Naturbach mit Biberdamm',x:-104,z:-62,r:12,t:'S',geb:'Wasser'},{name:'Regenwasser-Garten mit Zisterne',x:-124,z:-112,r:10,t:'N',geb:'Wasser'},{name:'Speicherbecken am Hang',x:-160,z:-152,r:16,t:'S',geb:'Wasser'},
  {name:'Windpark auf dem Höhenzug',x:162,z:-36,r:22,t:'O',geb:'Wind'},{name:'Windrad-Baustelle mit Riesenkran',x:150,z:42,r:15,t:'S',geb:'Wind'},{name:'Solarpark mit Schafen',x:132,z:104,r:18,t:'N',geb:'Wind'},{name:'Beerenfeld unter Solardächern',x:92,z:62,r:14,t:'W',geb:'Wind'},{name:'Stromspeicher und Umspannwerk',x:166.7,z:120.8,r:12,t:'S',geb:'Wind'},{name:'Sonnen-Spielplatz',x:76,z:92,r:10,t:'W',geb:'Wind'},{name:'Windspiel-Garten',x:108,z:4,r:10,t:'S',geb:'Wind'},
  {name:'Schulgarten mit Hochbeeten',x:22,z:22,r:12,t:'N',geb:'Natur'},{name:'Blühwiese mit Bienenstöcken',x:56,z:-12,r:13,t:'O',geb:'Natur'},{name:'Streuobstwiese mit Saftpresse',x:-20,z:-44.6,r:14,t:'S',geb:'Natur'},{name:'Klimawald zum Bäumepflanzen',x:-56,z:-104,r:16,t:'N',geb:'Natur'},{name:'Moor mit Holzsteg',x:-21.7,z:-159.7,r:15,t:'W',geb:'Natur'},{name:'Naturteich mit Fröschen',x:30,z:-64,r:10,t:'S',geb:'Natur'},
  {name:'Siedlung mit Gründächern',x:84,z:-108,r:18,t:'N',geb:'Zukunft'},{name:'Holzhaus-Baustelle',x:139.6,z:-115.9,r:13,t:'O',geb:'Zukunft'},{name:'Umweltlabor mit Messstation',x:36,z:-160,r:11,t:'S',geb:'Zukunft'},{name:'Heizwerk mit Holzschnitzeln',x:163.1,z:-171.3,r:13,t:'O',geb:'Zukunft'},{name:'Strom- und Wasserstoff-Tankstelle',x:104,z:-58,r:11,t:'S',geb:'Zukunft'},{name:'Alte Zeche als Museum',x:100,z:-170,r:15,t:'S',geb:'Zukunft'},{name:'Energiespar-Haus zum Hineinschauen',x:54.6,z:-107,r:11,t:'W',geb:'Zukunft'}
];
const HAUPTP=[[0,152],[0,134],[-8,114],[6,92],[-6,72],[10,50],[-8,30],[4,8],[-10,-14],[6,-36],[-12,-60],[2,-84],[-14,-108],[4,-128],[-8,-150],[6,-172],[0,-198]];
const RINGE=[[[-8,114],[-30,140],[-66,144],[-96,136],[-112,118],[-100,96],[-90,86]],[[-8,114],[22,140],[62,146],[100,138],[126,142],[160,140],[184,120],[180,92]],[[6,92],[30,82],[58,86],[70,108],[100,138]],[[-6,72],[-30,70],[-52,60],[-90,86],[-112,96],[-140,104],[-176,100],[-184,70],[-176,40]],[[10,50],[-14,30],[-36,18],[-70,4],[-96,-2],[-118,12],[-124,38],[-176,40]],[[-36,18],[-40,-8],[-44,-36],[-86,-40],[-118,-34],[-162,-30],[-184,-50],[-180,-80]],[[-12,-60],[-34,-58],[-70,-60],[-92,-88],[-100,-118],[-130,-132],[-150,-128],[-180,-80]],[[-100,-118],[-96,-150],[-120,-176],[-150,-186],[-184,-174],[-186,-130],[-180,-80]],[[-14,-108],[-38,-124],[-62,-132],[-96,-150]],[[4,8],[30,0],[42,-26],[30,-44],[10,-50],[-12,-60]],[[6,-36],[-24,-30],[-44,-36]],[[2,-84],[28,-90],[56,-84],[70,-60],[74,-34],[72,-6],[84,18]],[[4,-128],[-24,-130],[-38,-160],[-30,-182],[6,-172]],[[10,50],[40,40],[64,36],[84,18],[110,24],[128,18],[150,10],[178,24],[186,52],[180,92]],[[64,36],[70,62],[76,74],[58,86]],[[128,18],[126,-4],[132,-20],[126,-60],[150,-76],[176,-84],[186,-56],[182,-12],[178,24]],[[110,24],[122,60],[120,78],[150,76],[178,70],[186,52]],[[-10,-14],[26,-16],[50,-34],[74,-34],[96,-36],[126,-60]],[[2,-84],[30,-98],[60,-134],[70,-146],[100,-146],[124,-150],[140,-140],[176,-84]],[[70,-146],[68,-176],[84,-190],[130,-192],[164,-190],[184,-160],[184,-120],[176,-84]],[[-8,-150],[20,-142],[30,-126],[60,-134]],[[6,-172],[40,-186],[68,-176]]];
const STICH=[[[-44.8,143.9],[-44,139.3],[-44,132.9]],[[44.5,145.5],[44,140.5],[44,134.5]],[[-22.6,71.2],[-25.3,76.4],[-24,82.1],[-24,89.7]],[[38.2,81.6],[38,89.5],[38,95.5]],[[73.4,144.4],[72.7,138.2],[72.7,132.2]],[[12.6,88.6],[10.7,85.7],[10.7,78.5]],[[-79.8,78.7],[-82.3,75.1],[-82.3,67.1]],[[-49.9,59.6],[-50,50.8],[-50,42.8]],[[-87.3,-1.7],[-88,4.7],[-88,11.1]],[[-67.8,4.8],[-64,-2.4],[-64,-10.8]],[[-18.6,71.5],[-16.3,66.1],[-18,60.5],[-18,54.5]],[[-27.3,22.1],[-26.4,20.4],[-26.4,14.8]],[[-133,40.1],[-132,41.3],[-132,49.3]],[[-131.2,102.6],[-132.5,101.5],[-132.5,95.1]],[[-159.2,104.4],[-160,111.2],[-160,119.2]],[[-170.6,-33.7],[-171.8,-26.9],[-177,-22.5],[-177,-15.3]],[[-101.9,-37.5],[-100.7,-44],[-104,-49.8],[-104,-56.6]],[[-121.5,-129.8],[-124,-122.5],[-124,-116.5]],[[-186.7,-140.4],[-172.7,-142.4],[-160,-136.4],[-160,-144.8]],[[184.9,-34.5],[182.7,-36],[171.9,-36]],[[152.1,75.7],[147.6,66.6],[150,56.8],[150,48.8]],[[130.7,78.8],[132,86.7],[132,95.9]],[[72.4,66.4],[78.1,62],[85.7,62]],[[168.4,135.8],[166.7,133],[166.7,126.2]],[[62.7,92.2],[65.5,92],[71.5,92]],[[104.8,23.1],[104.9,18.2],[108,14.5],[108,8.5]],[[20.7,4.5],[22,9.8],[22,16.6]],[[71.6,-11.8],[69,-12],[61.9,-12]],[[-20,-30.3],[-20,-30.7],[-20,-38.3]],[[-52.7,-128.7],[-52.7,-123.6],[-56,-119.6],[-56,-111.2]],[[-38,-160],[-36.5,-159.7],[-28.5,-159.7]],[[26.3,-46],[30,-53.5],[30,-59.5]],[[86.5,-146.3],[89,-135.4],[84,-125.3],[84,-116.1]],[[155.9,-116.3],[152.7,-115.9],[145.5,-115.9]],[[22.2,-139.9],[27.5,-146.8],[36,-148.7],[36,-155.1]],[[178.9,-172.6],[176.1,-171.3],[168.9,-171.3]],[[107.4,-43.9],[104,-46.6],[104,-53]],[[100,-146],[101.7,-150.6],[100,-155.2],[100,-163.2]],[[41.4,-110.2],[43.2,-107],[49.6,-107]]];
/* Wasser: [Breite, Punkte]: Fluss von Nordwesten nach Süden, Bach vom Naturteich zum Fluss */
const BAECHE=[[11,[[-200,-118],[-176,-96],[-150,-84],[-136,-56],[-140,-26],[-158,0],[-160,26],[-148,52],[-132,74],[-118,100],[-124,126],[-114,146],[-112,156]]],[5,[[30,-64],[10,-78],[-24,-72],[-56,-80],[-84,-70],[-110,-76],[-136,-66]]]];
/* Wegenetz: Hauptweg, Rundwege, Stichwege zu den Orten */
const NETZ=[{s:spl(HAUPTP,1.5),w:5}].concat(RINGE.map(r=>({s:spl(r,1.5),w:3.8})),STICH.map(r=>({s:spl(r,1.5),w:3})));
const RASTER=new Map();NETZ.forEach(q=>q.s.forEach(p=>{const k=Math.floor(p[0]/10)+'|'+Math.floor(p[1]/10);if(!RASTER.has(k))RASTER.set(k,[]);RASTER.get(k).push([p[0],p[1],q.w])}));
function wegAbstand(x,z){let m=20;const i=Math.floor(x/10),j=Math.floor(z/10);for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++){const l=RASTER.get((i+a)+'|'+(j+b));if(l)for(const p of l){const d=Math.hypot(p[0]-x,p[1]-z)-p[2]/2;if(d<m)m=d}}return m}
/* Stellen, an denen ein Weg die Linie b kreuzt: [x,z,Wegrichtung x,Wegrichtung z] */
function querungen(b){const r=[];NETZ.forEach(q=>{let bi=-1,wi=0,bd=2.2;b.forEach((p,i)=>{q.s.forEach((w,j)=>{const d=Math.hypot(w[0]-p[0],w[1]-p[1]);if(d<bd){bd=d;bi=i;wi=j}})});if(bi>=0&&!r.some(o=>Math.hypot(o[0]-b[bi][0],o[1]-b[bi][1])<7)){const a=q.s[Math.max(0,wi-3)],c=q.s[Math.min(q.s.length-1,wi+3)];r.push([b[bi][0],b[bi][1],c[0]-a[0],c[1]-a[1]])}});return r}
/* Wasser: Speicherbecken oben am Hang und Naturteich als Ellipsen; Fluss und Bach als Bänder */
const SEE={x:-160,z:-152,rx:13,rz:8},TEICH={x:30,z:-64,rx:8,rz:6};
const WL=BAECHE.map(b=>({w:b[0],s:spl(b[1],2)}));
const RASTW=new Map();WL.forEach(q=>q.s.forEach(p=>{const k=Math.floor(p[0]/10)+'|'+Math.floor(p[1]/10);if(!RASTW.has(k))RASTW.set(k,[]);RASTW.get(k).push([p[0],p[1],q.w/2])}));
/* Abstand zum Ufer des nächsten Wasserbands (negativ = im Wasser) */
function nassAbst(x,z){let m=30;const i=Math.floor(x/10),j=Math.floor(z/10);for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++){const l=RASTW.get((i+a)+'|'+(j+b));if(l)for(const p of l){const d=Math.hypot(p[0]-x,p[1]-z)-p[2];if(d<m)m=d}}return m}
function imEll(E,x,z,r){r=r||0;const a=(x-E.x)/(E.rx+r),b=(z-E.z)/(E.rz+r);return a*a+b*b<1}
/* im Wasser (mit Rand rand): Speicherbecken, Teich oder eines der Bänder */
function imSee(x,z,rand){rand=rand||0;return imEll(SEE,x,z,rand)||imEll(TEICH,x,z,rand)||nassAbst(x,z)<rand}
/* Fluss für die kleine Karte */
const KARTENFLUSS={pts:spl(BAECHE[0][1],2.4),w:11};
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
  for(let i=0;i<s.length-1;i++){const gap=Math.max(3.9,w/2+3.2);if(br.some(q=>Math.hypot(s[i][0]-q[0],s[i][1]-q[1])<gap||Math.hypot(s[i+1][0]-q[0],s[i+1][1]-q[1])<gap))continue;sperrLinie(s[i][0],s[i][1],s[i+1][0],s[i+1][1],r)}}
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
/* ==================== Hilfen für die Energie-Welt ==================== */
const GRAS=0x74ad50,HOLZ=0x9a6a3a,HOLZD=0x6a4220,PV=0x1f3d78,PVR=0xc8d0d8,METALL=0x9aa4ae,DUNKEL=0x2a2e36,FENSTER=0x3a5a7a,WEISS=0xf4f2ec,GRUEN=0x4caf6a,GRUEND=0x2f7a3a;
/* Solarmodul-Feld: w breit, d tief, um a zur Seite +z geneigt (Sonne im Süden) */
function pvTafel(par,x,y,z,w,d,a,ry){const g=grp(x,y,z,par);g.rotation.y=ry||0;const t=grp(0,0,0,g);t.rotation.x=a||0;box(w,.08,d,PV,0,0,0,t);
  const nx=Math.max(1,Math.round(w/1.05)),nz=Math.max(1,Math.round(d/1.65));for(let i=1;i<nx;i++)box(.04,.1,d,PVR,-w/2+i*w/nx,0,0,t);for(let j=1;j<nz;j++)box(w,.1,.04,PVR,0,0,-d/2+j*d/nz,t);[-1,1].forEach(s=>{box(w+.08,.11,.07,PVR,0,0,s*d/2,t);box(.07,.11,d,PVR,s*w/2,0,0,t)});return g}
/* Solarmodul auf zwei Stützen (Freifläche) */
function pvGestell(par,x,z,w,d,ry){const g=grp(x,0,z,par);g.rotation.y=ry||0;[-1,1].forEach(s=>{cyl(.07,1.0,METALL,s*(w/2-.3),.5,-d*.3,g);cyl(.07,1.9,METALL,s*(w/2-.3),.95,d*.3,g)});pvTafel(g,0,1.45,0,w,d,-.42,0);return g}
/* Windrad: Turm, Gondel, Nabe, drei Flügel; der Rotor dreht sich. Rotor zeigt nach +z */
function windrad(par,x,z,h,ry,v,ph){const g=grp(x,0,z,par);g.rotation.y=ry||0;const s=h/40;
  cyl(1.4*s,h*.5,0xeef0f2,0,h*.25,0,g,true);cyl(1.0*s,h*.5,0xeef0f2,0,h*.75,0,g,true);cyl(1.6*s,.8*s,GRUEND,0,.4*s,0,g);
  box(2.2*s,2.2*s,5*s,0xeef0f2,0,h+1*s,-.6*s,g);const r=grp(0,h+1*s,2.2*s,g);sph(1.1*s,0xeef0f2,0,0,.3*s,r,1,1,1.4);
  for(let k=0;k<3;k++){const b=grp(0,0,0,r);b.rotation.z=k*2.094;box(1.3*s,18*s,.35*s,0xf4f6f8,.2*s,9.6*s,0,b);box(1.32*s,2.2*s,.37*s,0xe0443a,.2*s,17.4*s,0,b)}
  bewegt(r,t=>{r.rotation.z=t*(v||.6)+(ph||0)});return {g,r}}
/* kleines Windrad auf einem Mast (Garten, Hof) */
function kleinwindrad(par,x,z,h,ph){const g=grp(x,0,z,par);cyl(.08,h,METALL,0,h/2,0,g,true);box(.3,.3,.8,WEISS,0,h+.1,0,g);const r=grp(0,h+.1,.5,g);sph(.14,WEISS,0,0,0,r);for(let k=0;k<3;k++){const b=grp(0,0,0,r);b.rotation.z=k*2.094;box(.18,1.2,.05,WEISS,0,.65,0,b)}bewegt(r,t=>{r.rotation.z=t*2.4+(ph||0)});return g}
/* Fahrrad (fährt nach +x) */
const gReif=new THREE.TorusGeometry(.4,.05,5,14);
function reif(g,x,y,s){const r=new THREE.Mesh(gReif,mat(0x2a2a2a));r.position.set(x,y,0);r.scale.setScalar(s||1);g.add(r);return r}
function fahrrad(par,col,s){const g=grp(0,0,0,par);reif(g,-.55,.45);reif(g,.55,.45);
  box(.95,.06,.06,col,.02,.78,0,g);const d=box(.85,.06,.06,col,-.02,.6,0,g);d.rotation.z=.55;const h=box(.6,.05,.05,col,-.32,.5,0,g);h.rotation.z=-.25;
  cyl(.03,.45,col,-.3,.82,0,g);box(.3,.06,.15,0x2a2a2a,-.32,1.05,0,g);cyl(.03,.5,col,.48,.8,0,g);box(.06,.06,.6,0x2a2a2a,.48,1.07,0,g);cyl(.06,.05,METALL,0,.45,0,g);
  if(s)g.scale.setScalar(s);return g}
/* Lastenrad mit Kiste vorn; inhalt: 'kinder', 'pflanzen', 'kisten' */
function lastenrad(par,col,inhalt,s){const g=grp(0,0,0,par);reif(g,-.9,.45);reif(g,1.25,.32,.75);
  box(1.0,.6,.85,col,.75,.72,0,g);box(1.04,.08,.89,dk(col,.7),.75,1.04,0,g);box(1.1,.06,.06,0x3a3a3a,-.2,.72,0,g);
  cyl(.03,.45,0x3a3a3a,-.6,.85,0,g);box(.3,.06,.15,0x2a2a2a,-.62,1.08,0,g);cyl(.03,.65,0x3a3a3a,.15,.95,0,g);box(.06,.06,.62,0x2a2a2a,.15,1.27,0,g);
  if(inhalt==='kinder'){[[.55,0xe8b98f,0xe8c24a],[.95,0xd8a07a,0x2a1d14]].forEach(q=>{sph(.17,q[1],q[0],1.3,0,g);sph(.18,q[2],q[0],1.38,-.02,g,1,.75,1);box(.3,.28,.3,[0xe0605a,0x3b8fc4][q[0]>.7?1:0],q[0],1.12,0,g)})}
  else if(inhalt==='pflanzen'){[[.5,-.2],[.95,.2],[.75,0]].forEach((q,i)=>{cyl(.17,.25,0xb8642e,q[0],1.15,q[1],g);sph(.24,[0x4a9a3a,0x5aa844,0x3f8a3a][i],q[0],1.42,q[1],g);if(i===2)sph(.08,0xe0304a,q[0],1.6,q[1],g)})}
  else{box(.4,.3,.35,0xc8a070,.55,1.2,-.15,g);box(.35,.25,.3,0x8ac860,.95,1.18,.18,g);sph(.07,0xd8302a,.95,1.35,.18,g)}
  if(s)g.scale.setScalar(s);return g}
/* Figur auf einem Rad (in die Gruppe des Rads, Blick nach +x) */
function radler(rad,o,lasten){const m=mfig(lasten?-.62:-.3,.12,Math.PI/2,Object.assign({s:1},o),rad);m.bl.rotation.x=-.95;m.br.rotation.x=-.5;m.al.rotation.x=-1.2;m.ar.rotation.x=-1.2;return m}
/* Auto (fährt nach +x) */
function auto(par,col){const g=grp(0,0,0,par);box(3.8,.75,1.7,col,0,.62,0,g,true);box(2.1,.7,1.56,col,-.25,1.32,0,g);box(2.12,.5,1.58,FENSTER,-.25,1.36,0,g);box(.05,.5,1.4,FENSTER,.81,1.36,0,g);
  [[-1.25,-.86],[-1.25,.86],[1.2,-.86],[1.2,.86]].forEach(p=>{const c=cyl(.33,.22,0x2a2a2a,p[0],.33,p[1],g);c.rotation.x=Math.PI/2});[-.55,.55].forEach(zz=>{sph(.12,0xfff6c0,1.9,.75,zz,g);sph(.1,0xd8302a,-1.9,.75,zz,g)});return g}
/* E-Bus (fährt nach +x), grün-weiß */
function ebus(par){const g=grp(0,0,0,par);box(10,2.6,2.5,WEISS,0,1.75,0,g,true);box(10.02,.55,2.52,GRUEN,0,.72,0,g);box(9.4,1.05,2.54,0x24384a,-.2,2.15,0,g);box(.06,1.7,2.3,0x24384a,5.01,1.95,0,g);
  box(8,.35,2.1,0xd8dadc,-.4,3.2,0,g);box(1.6,.25,1.8,METALL,3.6,3.12,0,g);[-1,1].forEach(s=>{box(1.0,2.05,.05,0x3a5a7a,s*2+.8,1.5,1.27,g);box(.04,2.05,.06,0xf2c030,s*2+.8,1.5,1.28,g)});
  [[-3.2,1.2],[-3.2,-1.2],[3.3,1.2],[3.3,-1.2]].forEach(p=>{const c=cyl(.5,.32,0x2a2a2a,p[0],.5,p[1],g);c.rotation.x=Math.PI/2;cyl(.25,.34,METALL,p[0],.5,p[1],g).rotation.x=Math.PI/2});
  [-.8,.8].forEach(zz=>sph(.15,0xfff6c0,5.02,.95,zz,g));box(.05,.4,1.6,0x1a1a1a,5.03,3.0,0,g);return g}
/* Haus mit Satteldach; o: dach, wand, pv (Solardach auf der Südseite), gruen (Gründach statt Satteldach), kamin, tuerX */
function solarHaus(par,x,z,w,d,h,o){o=o||{};const g=grp(x,0,z,par);g.rotation.y=o.rot||0;const wa=o.wand||WEISS,da=o.dach||0xb8442e;
  box(w,h,d,wa,0,h/2,0,g,true);box(w+.1,.35,d+.1,dk(wa,.85),0,.18,0,g);
  const nf=Math.max(1,Math.floor(w/2.2));for(let i=0;i<nf;i++){const fx=-w/2+(i+.5)*w/nf;if(Math.abs(fx-(o.tuerX||0))<.9)continue;[h*.38,h*.75].forEach(fy=>{if(fy+.6>h)return;box(.9,.9,.06,FENSTER,fx,fy,d/2+.02,g);box(1.0,.08,.12,0xf4f4f0,fx,fy-.5,d/2+.05,g)})}
  box(1.0,1.9,.06,o.tuer||0x8a5a32,o.tuerX||0,.95,d/2+.03,g);
  if(o.gruen){box(w+.3,.3,d+.3,0x6a9a4a,0,h+.15,0,g);for(let i=0;i<Math.round(w*d/3);i++)sph(.18,[0xf2c830,0xffffff,0xb06ae0,0x5aa844][i%4],(nr()-.5)*(w-.4),h+.33,(nr()-.5)*(d-.4),g,1,.6,1);if(o.pv)pvTafel(g,0,h+.9,0,w*.55,d*.55,.35,0)}
  else{giebel(g,w,d,h,da,wa,.55);if(o.pv){const a=.55,l=d/2/Math.cos(a);pvTafel(g,0,h+d/4*Math.tan(a)+.2,d/4,w*.78,l*.78,a,0)}}
  if(o.kamin)box(.5,1.6,.5,0x9a5a4a,w*.3,h+1.4,-d*.2,g);return g}
/* Marktstand mit gestreiftem Dach und Ware; vorn ist +z */
function marktstand(par,x,z,ry,farbe,ware){const g=grp(x,0,z,par);g.rotation.y=ry||0;
  box(3.2,.12,1.3,HOLZ,0,.95,0,g,true);box(3.1,.85,.08,dk(HOLZ,.8),0,.5,-.55,g);[[-1.5,-.6],[1.5,-.6],[-1.5,.6],[1.5,.6]].forEach(p=>cyl(.06,p[1]<0?2.9:2.5,HOLZD,p[0],p[1]<0?1.45:1.25,p[1],g));
  for(let i=0;i<6;i++){const s=box(.56,.06,1.8,i%2?WEISS:farbe,-1.4+i*.56,2.75,.05,g);s.rotation.x=-.25}box(3.4,.3,.06,farbe,0,2.42,.92,g);
  const K=(kx,kz,c)=>{box(.8,.28,.55,0xc8a070,kx,1.15,kz,g);return[kx,kz]};
  if(ware==='gemuese'){K(-1,0,0);K(0,.05,0);K(1,0,0);for(let i=0;i<6;i++){const c=cone(.07,.4,0xf2862a,-1.2+i*.08,1.35,-.1+(i%2)*.15,g);c.rotation.z=1.4}for(let i=0;i<4;i++)sph(.17,0x6ab84a,-.2+(i%2)*.3,1.38,-.1+(i>>1)*.22,g,1,.8,1);for(let i=0;i<7;i++)sph(.1,0xd8302a,.75+(i%4)*.15,1.36,-.12+(i>>2)*.2,g)}
  else if(ware==='obst'){K(-1,0);K(0,0);K(1,0);[0xd8302a,0x9ac83a,0xf2c830].forEach((c,k)=>{for(let i=0;i<8;i++)sph(.11,c,-1.25+k+(i%4)*.15,1.38+(i>>2)*.06,-.12+(i>>2)*.18,g)})}
  else if(ware==='brot'){for(let i=0;i<5;i++){sph(.22,0xc8863a,-1.1+i*.55,1.13,-.15,g,1.6,.7,.9);sph(.16,0xb87a2a,-1.0+i*.5,1.1,.3,g)}box(2.6,.06,.3,HOLZ,0,1.7,-.45,g);for(let i=0;i<6;i++)sph(.12,0xd89a4a,-1.1+i*.44,1.86,-.45,g)}
  else if(ware==='honig'){for(let i=0;i<12;i++){cyl(.1,.24,0xf2a820,-1.2+(i%6)*.45,1.13+(i>5?.0:0),-.2+(i>5?.35:0),g);cyl(.105,.05,0xf2f0e6,-1.2+(i%6)*.45,1.27,-.2+(i>5?.35:0),g)}box(.7,.5,.5,0xf2c830,1.1,1.6,-.4,g)}
  else if(ware==='blumen'){for(let i=0;i<5;i++){cyl(.22,.4,METALL,-1.2+i*.6,1.21,0,g);for(let k=0;k<6;k++)sph(.09,BLF[(i+k)%6],-1.2+i*.6+Math.cos(k)*.14,1.55+(k%2)*.12,Math.sin(k)*.14,g)}}
  else if(ware==='kaese'){for(let i=0;i<4;i++){cyl(.3,.2,0xf2d060,-1.1+i*.7,1.11,0,g);cyl(.31,.04,0xd8a830,-1.1+i*.7,1.2,0,g)}}
  return g}
/* Glühbirne, die von der Spielweise (Funktion an) angeschaltet wird */
function birne(par,x,y,z){const m=new THREE.Mesh(gSph,new THREE.MeshBasicMaterial({color:0x6a6a5a}));m.position.set(x,y,z);m.scale.setScalar(.2);m.userData.keep=1;par.add(m);return m}
/* Igel Ida (Maskottchen) mit roter Schleife */
function ida0(par){const g=igel(par);sph(.16,0xe0304a,.35,.72,.0,g,.6,1,1.6);sph(.08,0xc8202a,.35,.72,0,g);return g}

/* ==================== Etappe 1: Boden, Wasser, Bahnhof (Eingang), Tor, Festplatz ==================== */
const BRUECKEN=[];
/* Wasserfläche als Ellipse mit Ufer; rand = Farbe des Ufers; luecke: [x,z,r] dort keine Sperre (Steg) */
function ellWasser(E,rand,luecke){mesh(gDisc,rand,E.x,.055,E.z,E.rx+1.6,.1,E.rz+1.6,scene).receiveShadow=true;mesh(gDisc,WASSER,E.x,.1,E.z,E.rx,.18,E.rz,scene).receiveShadow=true;mesh(gDisc,0x6ec0ea,E.x-E.rx*.15,.12,E.z+E.rz*.1,E.rx*.6,.18,E.rz*.55,scene);
  let pa=null;for(let i=0;i<=72;i++){const a=i/72*6.283,x=E.x+Math.cos(a)*(E.rx+.4),z=E.z+Math.sin(a)*(E.rz+.4);if(pa&&!(luecke&&Math.hypot(x-luecke[0],z-luecke[1])<luecke[2]))sperrLinie(pa[0],pa[1],x,z,.25);pa=[x,z]}}
/* Wasser für die Platzwahl der Rätsel sperren (außer auf Brücken) */
function spotWasser(){const X0=GRENZE.x0+14,Z0=TORZ+12,ST=5;for(let x=X0;x<=GRENZE.x1-14;x+=ST)for(let z=Z0;z<=GRENZE.z1-16;z+=ST){if(!imSee(x,z,0))continue;if(BRUECKEN.some(b=>Math.hypot(x-b[0],z-b[1])<b[2]/2+3))continue;kreis(x,z,.2)}}
/* Regionalzug: drei Wagen, fährt ein, hält am Bahnsteig, fährt weiter */
function zugWagen(par,x,kopf){const g=grp(x,0,0,par);box(12,3.1,3,WEISS,0,2.3,0,g,true);box(12.02,.7,3.02,GRUEN,0,1.1,0,g);box(11,1.0,3.04,0x24384a,0,2.65,0,g);box(11.6,.4,2.6,0xd8dadc,0,4.0,0,g);
  [-3,3].forEach(dx=>{box(1.2,2.2,3.06,0xf2c030,dx,1.95,0,g);box(1.0,1.6,3.08,0x3a5a7a,dx,2.15,0,g)});[-4.5,4.5].forEach(dx=>[-1,1].forEach(s=>{const c=cyl(.45,.3,0x2a2a2a,dx,.45,s*1.2,g);c.rotation.x=Math.PI/2}));
  if(kopf){box(1.2,2.8,2.9,WEISS,6.5,2.1,0,g);box(.1,1.4,2.6,0x24384a,7.1,2.7,0,g);[-.9,.9].forEach(zz=>sph(.18,0xfff6c0,7.12,1.2,zz,g));const p=grp(0,4.2,0,g);const a1=box(1.6,.08,.08,0x3a3a3a,0,.4,0,p);a1.rotation.z=.6;box(.1,.08,1.8,0x3a3a3a,.6,.85,0,p)}return g}
function bahnhofBauen(){const ZB=164.2,ZG=169;
  /* Gleisbett, Schienen, Schwellen */
  box(700,.25,5.6,0x8a8478,0,.12,ZG,scene).receiveShadow=true;[-.72,.72].forEach(d=>box(700,.16,.12,0x6a6a70,0,.33,ZG+d,scene));for(let x=-340;x<=340;x+=1.3)inst('box',x,.27,ZG,.3,.08,2.2,0x5a4a3a);
  /* Bahnsteig mit Dach aus Solarmodulen */
  box(60,.6,4.2,0xc8c4bc,0,.3,ZB,scene,true);box(60,.04,.3,0xf2f2f0,0,.62,ZB+1.9,scene);
  for(let x=-26;x<=26;x+=6.5){cyl(.12,3.6,0x4a5a6a,x,2.1,ZB-1.2,scene,true)}box(56,.15,3.6,0x4a5a6a,0,3.95,ZB,scene);pvTafel(scene,0,4.15,ZB,55,3.4,.12,0);
  [-16,0,16].forEach(x=>{const g=grp(x,.6,ZB-.6);box(2.4,.12,.6,HOLZ,0,.6,0,g);box(2.4,.6,.1,HOLZ,0,.95,-.28,g);[-1,1].forEach(s=>box(.1,.6,.5,0x3a3a3a,s*1.1,.3,0,g))});
  /* Bahnhofsgebäude über dem Eingang: zwei Flügel, offener Durchgang, Solardach, Uhr */
  const ez=158.5,H=grp(0,0,ez);[-1,1].forEach(s=>{const x=s*8.5;box(9,5,6,0xe8d8b8,x,2.5,0,H,true);box(9.1,.5,6.1,0xb86a4a,x,.25,0,H);
      for(let i=0;i<3;i++){[2,3.7].forEach(fy=>{box(1.3,1.2,.06,FENSTER,x-3+i*3,fy,3.02,H);box(1.3,1.2,.06,FENSTER,x-3+i*3,fy,-3.02,H)})}sperrKasten(x,ez,9,6,0)});
  box(28,.4,7.4,0x5a3a2a,0,5.2,0,H,true);box(7.4,1.1,.6,0xe8d8b8,0,4.6,2.7,H);box(7.4,1.1,.6,0xe8d8b8,0,4.6,-2.7,H);
  pvTafel(H,-7,5.9,0,12.5,6.8,.3,0);pvTafel(H,7,5.9,0,12.5,6.8,.3,0);
  /* Eingangstor am Platz: zwei Säulen, Balken mit Solarmodulen und dem Namen des Spiels */
  (function(){const ez2=147;[-1,1].forEach(s=>{const x=s*7.6;cyl(1.1,7,0xe8d8b8,x,3.5,ez2,scene,true);cyl(1.3,.4,0xb86a4a,x,.2,ez2,scene);cyl(1.3,.35,0x8a5a32,x,7.1,ez2,scene);kleinwindrad(scene,x,ez2,9.4,s);kreis(x,ez2,1.3)});
    box(16,1.1,1,0x8a5a32,0,7.2,ez2,scene,true);pvTafel(scene,0,7.95,ez2,15,1.4,.2,0);
    const s=schildText(CONFIG.spielname,'#fff8e6',8,1.6,CONFIG.spielname.length>12?44:60);s.position.set(0,7.2,ez2+.56);scene.add(s)})();
  (function(){const u=grp(0,8.4,0,H);cyl(.12,2.4,0x3a3a3a,0,-1.2,0,u);[1,-1].forEach(sg=>{const c=cyl(.85,.14,0xf6f6f2,0,.4,sg*.1,u);c.rotation.x=Math.PI/2;const r=cyl(.9,.08,0x2a2a2a,0,.4,sg*.04,u);r.rotation.x=Math.PI/2;const z1=box(.06,.6,.04,0x1a1a1a,0,.62,sg*.18,u),z2=box(.06,.45,.04,0x1a1a1a,.12,.5,sg*.18,u);z2.rotation.z=-1.1});
    const sz=box(.04,.7,.03,0xd8302a,0,.4,.21,u);sz.userData.keep=1;bewegt(sz,t=>{sz.rotation.z=-t*.6})})();
  /* Zug: fährt von Westen ein, hält 9 s, fährt nach Osten weiter; dann von vorn */
  const Z=grp(0,0,ZG);Z.userData.keep=1;zugWagen(Z,-13,false);zugWagen(Z,0,false);zugWagen(Z,13,true);
  bewegt(Z,t=>{const T=46,u=((t%T)+T)%T;let x;if(u<14){const f=u/14;x=-330+330*(1-(1-f)*(1-f))}else if(u<23)x=0;else{const f=(u-23)/23;x=330*f*f}Z.position.x=x});
  /* Eingangsplatz: Sonnenbaum (Solarmodule als Blätter), Igel Ida auf dem Sockel, Bänke, Solarlaternen, Fahrradbügel */
  (function(){const g=grp(-13,0,131);cyl(.35,5,0x5a6a7a,0,2.5,0,g,true);for(let k=0;k<6;k++){const a=k*1.05,b=grp(Math.cos(a)*.3,3.6+(k%3)*.9,Math.sin(a)*.3,g);b.rotation.y=-a;const ast=box(2.2,.12,.12,0x5a6a7a,1.1,0,0,b);ast.rotation.z=.35;pvTafel(b,2.3,.55,0,1.6,1.1,.25,Math.PI/2)}sph(.5,0xf2c830,0,7.2,0,g);kreis(-13,131,.6);
    for(let i=0;i<16;i++){const a=i/16*6.283;blumeI(-13+Math.cos(a)*2.4,131+Math.sin(a)*2.4,i%6)}})();
  (function(){const g=grp(13,0,126);cyl(1.4,1.2,0x9a948a,0,.6,0,g,true);cyl(1.6,.2,0x8a8478,0,1.25,0,g);const q=ida0(g);q.position.y=1.5;q.scale.setScalar(3.4);q.rotation.y=Math.PI/2;leben(q);kreis(13,126,1.6);for(let i=0;i<14;i++){const a=i/14*6.283;blumeI(13+Math.cos(a)*2.3,126+Math.sin(a)*2.3,i%6)}})();
  mbank(-16,124,Math.PI/2);mbank(18,120.5,-Math.PI/2);[[-6,139],[6,139],[-11,121],[11,121]].forEach(p=>solarlaterne(p[0],p[1]));
  [[-20,138],[20,138]].forEach(p=>{const g=grp(p[0],0,p[1]);for(let i=0;i<4;i++){const b=new THREE.Mesh(new THREE.TorusGeometry(.4,.04,4,10,Math.PI),mat(METALL));b.position.set(i*.9-1.35,0,0);g.add(b)}kreis(p[0],p[1],1.6);[0,2].forEach(i=>{const r=fahrrad(g,[0x3b8fc4,0xe0605a][i/2],1);r.position.set(i*.9-1.35,0,.1);r.rotation.y=Math.PI/2})});
  for(let i=0;i<34;i++){const a=nr()*6.28,rr=2+nr()*2.5;blumeI(-22+Math.cos(a)*rr,130+Math.sin(a)*rr*.6,i%6);blumeI(23+Math.cos(a)*rr,130+Math.sin(a)*rr*.6,(i+3)%6)}}
/* Solarlaterne: kleines Modul oben */
function solarlaterne(x,z){const g=grp(x,0,z);cyl(.08,3.4,0x3a4a56,0,1.7,0,g,true);const l=new THREE.Mesh(gSph,new THREE.MeshBasicMaterial({color:0xfff2b0}));l.scale.set(.28,.22,.28);l.position.y=3.3;g.add(l);pvTafel(g,0,3.65,0,.8,.6,.4,0);kreis(x,z,.25);return g}
/* Ausgang: Holztor mit zwei Türmen, auf jedem ein kleines Windrad */
function torBauen(){const g=grp(0,0,TORZ);g.userData.keep=1;
  [-1,1].forEach(s=>{const x=s*5.6;box(2.6,8,2.6,0xb8884a,x,4,0,g,true);for(let i=0;i<5;i++)box(2.66,.12,2.66,0x7a5230,x,1+i*1.6,0,g);box(3.2,.4,3.2,0x5a7a3a,x,8.2,0,g);sph(1.4,0x5aa844,x,8.6,0,g,1.1,.45,1.1);
    const w=grp(x,8.4,0,g);cyl(.1,3,METALL,0,1.5,0,w);box(.4,.4,1,WEISS,0,3.1,0,w);const r=grp(0,3.1,.6,w);for(let k=0;k<3;k++){const b=grp(0,0,0,r);b.rotation.z=k*2.094;box(.3,1.8,.06,WEISS,0,.95,0,b)}bewegt(r,t=>{r.rotation.z=t*1.6+s})});
  box(9.6,1.2,1.4,0x7a5230,0,7.4,0,g,true);pvTafel(g,0,8.2,0,9,1.6,.2,0);
  const sc=schildText('Ausgang','#fff4d8',5.2,1.2);sc.position.set(0,7.4,.75);g.add(sc);
  const fl=[-1,1].map(s=>{const p=grp(s*4.3,0,0,g);box(4.2,5.6,.25,0x9a6a3a,s*-2.1,2.8,0,p,true);for(let i=0;i<4;i++)box(.14,5.4,.32,0x6a4220,s*-2.1+(i-1.5)*.95,2.8,0,p);[1.2,4.4].forEach(y=>box(4.2,.16,.34,0x6a4220,s*-2.1,y,0,p));return p});
  kreis(-5.6,TORZ,1.9);kreis(5.6,TORZ,1.9);return {g,fl,offen:0}}
/* Festplatz: Bühne mit Solardach, Lichterketten, Tafeln, Fahnen */
function festplatzBauen(){const z0=FEST.z;scheibe(FEST.x,FEST.z,20,FARBEN.platz,.08);
  const bue=grp(0,0,z0-12);box(16,1,6,0xd8c8a8,0,.5,0,bue,true);box(16.4,.3,6.4,GRUEN,0,1.05,0,bue);[-1,1].forEach(s=>{cyl(.3,7,METALL,s*7.6,4,-2.6,bue,true);cyl(.3,7,METALL,s*7.6,4,2.6,bue,true)});pvTafel(bue,0,7.6,0,16.5,6.6,.15,0);
  const gs=schildText('Geschafft!','#fff0b0',9,2);gs.position.set(0,5.4,-2.4);bue.add(gs);box(11,4.4,.2,0x2a6a4a,0,4.2,-2.55,bue);kreis(0,z0-12,9);
  const farben=[0xe0605a,0xffd45e,0x4caf6a,0x3b8fc4,0xf47ab0];for(let r=0;r<2;r++)for(let i=0;i<24;i++){const t=i/23,x=-15+t*30,y=6.2-Math.sin(t*Math.PI)*2;const l=new THREE.Mesh(gSph,new THREE.MeshBasicMaterial({color:farben[i%5]}));l.position.set(x,y,z0-6+r*12);l.scale.set(.4,.5,.4);scene.add(l)}
  [-15,15].forEach(x=>[z0-6,z0+6].forEach(z=>{solarlaterne(x,z)}));
  [[-11,4],[11,4],[-10,13],[10,13]].forEach(p=>{const g=tischL(scene,p[0],z0+p[1],4.4,1.6,0xf2eadc);box(4.5,.05,1.7,0xffffff,0,1.03,0,g);[-1.4,0,1.4].forEach(q=>{cyl(.25,.05,0xffffff,q,1.08,0,g);sph(.14,[0xd8302a,0xf2c830,0x9ac83a][Math.abs(q*10)%3],q,1.2,0,g)});sperrKasten(p[0],z0+p[1],4.4,1.6,0)});
  for(let i=0;i<10;i++){const a=i/10*6.283+.3;if(Math.sin(a)>.8)continue;fahne(Math.cos(a)*19,z0+Math.sin(a)*19,BLF[i%6])}
  for(let i=0;i<36;i++){const a=i/36*6.283;if(Math.sin(a)>.85)continue;busch(Math.cos(a)*21.5,z0+Math.sin(a)*21.5,.9,0x3f8a3a)}
  windrad(scene,-40,z0-30,34,0,.5,0);windrad(scene,40,z0-34,34,0,.55,2)}
function fahne(x,z,col){const g=grp(x,0,z);cyl(.06,4,0xd8d8d8,0,2,0,g,true);const f=box(.06,.8,1.3,col,0,3.5,.65,g);f.userData.keep=1;bewegt(f,t=>{f.rotation.y=Math.sin(t*2+x)*.3});kreis(x,z,.2)}
function etappe1(){
const boden=new THREE.Mesh(new THREE.PlaneGeometry(1400,1400),mat(FARBEN.boden));boden.rotation.x=-Math.PI/2;boden.receiveShadow=true;scene.add(boden);
WASSER=0x3f93b8;
NETZ.forEach(q=>weg(q.s.filter((p,i)=>i%2===0||i===q.s.length-1),q.w));
weg([[0,TORZ+2],[0,TORZ-24]],5,FARBEN.platz);scheibe(0,130,15,FARBEN.platz,.07);
/* ---------- Wasser: Fluss, Bach, Speicherbecken, Naturteich (Brücken dort, wo Wege kreuzen) ---------- */
ellWasser(SEE,0xa8a49a);ellWasser(TEICH,0xb9a577);
WL.forEach(q=>{const s=q.s.filter(p=>!imEll(SEE,p[0],p[1],-1.5)&&!imEll(TEICH,p[0],p[1],-1.5)),br=querungen(s).map(c=>{const b=bruecke(c[0],c[1],s,q.w);BRUECKEN.push([b[0],b[1],q.w]);return b});bachBauen(s,q.w,br);BACHS.push(s)});
ausgang=torBauen();
/* Wildblumenhecke entlang der Tor-Wand */
[-1,1].forEach(s=>{for(let x=7.4;x<196;x+=3){const xx=s*(x+1.5);inst('box',xx,1.2,TORZ,3.1,2.4,1.6,x%6<3?0x3f7a34:0x4a8a3a);for(let k=0;k<3;k++){inst('blm',xx-1+k,1.5+((k*7+x)%3)*.3,TORZ+.85,.24,.22,.14,[0xf2c830,0xffffff,0xb06ae0][k]);inst('blm',xx-1+k,1.6+((k*5+x)%3)*.3,TORZ-.85,.24,.22,.14,[0xffffff,0xf2c830,0xe0605a][k])}}sperrLinie(s*7,TORZ,s*197,TORZ,.9)});
bahnhofBauen();
festplatzBauen();
}
/* ==================== Etappe Ankunft und Markt (6 Orte) ==================== */
/* Lokale Koordinaten je Ort: +z zeigt zum Stichweg (Eingang). Der Streifen |x|<2.5 vom Eingang bis etwa zur Mitte bleibt frei. */
/* ---------- Fahrradstation mit Lastenrädern ---------- */
function ortFahrradstation(){const R=rahmen('Fahrradstation mit Lastenrädern'),g=R.g;
  R.sch(0,0,10.5,0xcfc8b8,.1);
  /* überdachte Abstellanlage mit Solardach, darunter Räder */
  (function(){const d=grp(0,0,-6,g);for(let x=-7;x<=7;x+=3.5){cyl(.1,2.8,0x4a5a6a,x,1.4,-1.6,d,true);cyl(.1,2.5,0x4a5a6a,x,1.25,1.6,d,true)}box(15,.15,3.8,0x4a5a6a,0,2.75,0,d);pvTafel(d,0,2.95,0,14.6,3.6,.12,0);
    for(let i=0;i<9;i++){const x=-6.4+i*1.6;if(i===4)continue;const r=fahrrad(d,[0x3b8fc4,0xe0605a,0x2a2a2a,0x4caf6a,0xf2c030,0x9a6ad0][i%6],1);r.position.set(x,0,-.2);r.rotation.y=Math.PI/2}R.kasten(0,-6,15,3.6)})();
  /* Verleih-Häuschen mit Theke, Verleiherin */
  (function(){const h=grp(-6.4,0,1.4,g);h.rotation.y=Math.PI/2;box(3.4,2.6,2.6,0x4caf6a,0,1.3,0,h,true);box(3.6,.2,2.9,WEISS,0,2.7,0,h);box(2.4,1,.06,0x24384a,0,1.7,1.32,h);box(2.6,.12,.5,HOLZ,0,1.15,1.5,h);
    const m=mfig(0,-.3,0,{j:GRUEN,h:0x3a3a4a,hr:0xb5651d,st:'pferd',s:1.25},h);m.ar.rotation.x=-.6;R.kasten(-6.4,1.4,2.8,3.6)})();
  /* drei Lastenräder in einer Reihe, eins mit Kindern */
  [['kinder',0x3b8fc4],['pflanzen',0xf2c030],['kisten',0xe0605a]].forEach((q,i)=>{const r=lastenrad(g,q[1],q[0],1.1);r.position.set(4.6,0,1.8-i*1.9);r.rotation.y=Math.PI;R.k(4.6,1.8-i*1.9,1)});
  /* Reparatursäule mit Pumpe, ein Kind pumpt */
  (function(){const s=grp(6.6,0,5,g);box(.4,1.5,.3,0x4caf6a,0,.75,0,s,true);box(.3,.3,.32,DUNKEL,0,1.3,0,s);cyl(.03,.9,0x2a2a2a,.25,.8,.15,s);const r=fahrrad(s,0xe0605a,1);r.position.set(-1.4,0,.5);R.k(6.6,5,.5);
    const m=mfig(-1,1.3,Math.PI,{j:0xf59e3f,hr:0x2a1d14,st:'zoepfe',s:1},s);armSchwung(m,'ar',.9,.4,6,0);armSchwung(m,'al',.9,.4,6,0);R.k(5.6,6.3,.5)})();
  /* Frau mit Lastenrad, Mann mit Helm schiebt ein Rad */
  rfig(R,-3.6,4.6,2.4,{j:0x9b6fd0,h:0x3a3a4a,hr:0xe8c24a,lang:1,s:1.3});rfig(R,3.4,-1.6,-1.1,{j:0x3b8fc4,h:0x4a4a5a,hr:0x6b4626,s:1.35,hut:'muetze',hutf:0xf2c030});
  /* Radler fährt Runden über den Platz */
  (function(){const w=grp(0,0,0,g);const r=fahrrad(w,0x2fb5a8,1);radler(r,{j:0xe0605a,h:0x3a3a4a,hr:0x2a1d14,st:'cap'});bewegt(w,t=>{const a=t*.45;w.position.set(Math.cos(a)*5.5-1,0,Math.sin(a)*3.2+2.6);w.rotation.y=-a-Math.PI/2+Math.PI})})();
  [[-9.4,-1.5],[9.4,-2.2],[-8.6,6.2]].forEach(p=>{const q=R.P(p[0],p[1]);busch(q[0],q[1],.9)});solarlaterne(...R.P(-9.2,4.2));}
/* ---------- E-Bus-Haltestelle mit Ladesäulen ---------- */
function ortEBus(){const R=rahmen('E-Bus-Haltestelle mit Ladesäulen'),g=R.g;
  R.sch(0,0,9.6,0xc8c4bc,.1);box(15,.02,3.6,0x5a5e66,0,.12,-4.6,g);
  /* Bus steht unter dem Ladebügel und lädt */
  const b=ebus(g);b.position.set(0,0,-4.6);R.kasten(0,-4.6,10.2,2.7);
  (function(){const m=grp(3.4,0,-7.4,g);cyl(.2,5.2,METALL,0,2.6,0,m,true);box(.3,.3,3.4,METALL,0,5.1,1.6,m);box(1.4,.3,1.6,0x4a5a6a,0,4.35,2.8,m);[-1,1].forEach(s=>cyl(.05,.9,0x2a2a2a,s*.4,3.8,2.8,m));R.k(3.4,-7.4,.4);
    const l=new THREE.Mesh(gSph,new THREE.MeshBasicMaterial({color:0x40e070}));l.scale.setScalar(.15);l.position.set(0,4.6,.3);m.add(l);l.userData.keep=1;bewegt(l,t=>{l.material.color.setHex(Math.sin(t*3)>0?0x40e070:0x1a6a3a)})})();
  /* Wartehäuschen aus Glas mit Gründach, Bank, Wartende */
  (function(){const h=grp(-4.6,0,.6,g);[-1.8,1.8].forEach(x=>cyl(.07,2.6,0x4a5a6a,x,1.3,-.7,h,true));glas(3.6,2.3,.05,0,1.3,-.8,h);glas(.05,2.3,1.4,-1.8,1.3,-.1,h);box(4,.2,1.8,0x6a9a4a,0,2.65,-.1,h);for(let i=0;i<8;i++)sph(.15,BLF[i%6],-1.6+i*.45,2.8,-.1+(i%2?.4:-.4),h);
    box(3,.12,.5,HOLZ,0,.6,-.45,h);R.kasten(-4.6,0,4,1.8);
    mfig(-.8,-.45,0,{j:0xe0605a,h:0x3a3a4a,hr:0x9a9a9a,sitzt:1,s:1.3,y:.0},h);mfig(.6,-.45,0,{j:0xffd45e,h:0x4a4a5a,hr:0x2a1d14,st:'zoepfe',sitzt:1,s:1.05},h)})();
  /* zwei Ladesäulen für Autos, ein Auto lädt */
  [[5.6,1.6],[7.8,1.6]].forEach((p,i)=>{const s=grp(p[0],0,p[1],g);box(.5,1.6,.35,WEISS,0,.8,0,s,true);box(.52,.3,.37,GRUEN,0,1.55,0,s);box(.3,.25,.05,DUNKEL,0,1.15,.18,s);R.k(p[0],p[1],.4)});
  (function(){const a=auto(g,0x3b8fc4);a.position.set(6.6,0,4.6);a.rotation.y=Math.PI/2;R.kasten(6.6,4.6,1.8,3.9);const k=cyl(.04,2.4,0x2a2a2a,6.1,.9,3.0,g);k.rotation.x=.9})();
  rfig(R,2.6,2.8,-2.4,{j:0x2fb5a8,h:0x3a3a4a,hr:0x6b4626,s:1.35,ruck:0x3b6fc4});rfig(R,-1.6,3.6,2.6,{j:0x9b6fd0,h:0x3a3a4a,hr:0xe8c24a,lang:1,s:1.3,korb:1});
  solarlaterne(...R.P(-8.4,-2));solarlaterne(...R.P(8.6,-1.2));}
/* ---------- Wochenmarkt ---------- */
function ortWochenmarkt(){const R=rahmen('Wochenmarkt'),g=R.g;
  R.sch(0,0,13.4,0xd8ccb0,.1);for(let i=0;i<40;i++){const a=i*2.4,q=2.6+((i*53)%95)/10;R.i('box',Math.cos(a)*q,.12,Math.sin(a)*q,.55,.04,.42,0xc0b498,a)}
  /* Linde in der Mitte mit Rundbank */
  {const p=R.P(0,-2.4);baum(p[0],p[1],0,1.35);const g2=grp(0,0,-2.4,g);for(let k=0;k<8;k++){const a=k/8*6.283;const b=box(1.4,.12,.5,HOLZ,Math.cos(a)*1.7,.55,Math.sin(a)*1.7,g2);b.rotation.y=-a+Math.PI/2}R.k(0,-2.4,2.1)}
  /* sechs Stände im Halbkreis, vorn zur Mitte */
  const ST=[['gemuese',0x4caf6a],['obst',0xe0605a],['brot',0xc8863a],['honig',0xf2c030],['blumen',0xb06ae0],['kaese',0x3b8fc4]];
  ST.forEach((q,i)=>{const a=Math.PI*(.08+i*.168)+Math.PI,x=Math.cos(a)*9.2,z=Math.sin(a)*8.6-1.2;const ry=Math.atan2(-x,-(z+1.2));marktstand(g,x,z,ry,q[1],q[0]);R.kasten(x,z,3.4,1.6,ry);
    const vx=x-Math.sin(ry)*1.2,vz=z-Math.cos(ry)*1.2;mfig(vx,vz,ry,{j:[0x4caf6a,0xe0605a,0xf2ead8,0xf2c030,0x9b6fd0,0x3b8fc4][i],h:0x3a3a4a,hr:[0x6b4626,0x2a1d14,0x9a9a9a,0xe8c24a,0xb5651d,0x1b1410][i],st:['kurz','zoepfe','kurz','pferd','cap','kurz'][i],schuerze:i%2===0,s:1.3},g)});
  /* Kundschaft mit Körben und Stoffbeuteln, Kind mit Apfel */
  [[-3.6,2.6,-2.6,0xe0605a,0xe8c24a],[3.8,2.2,2.4,0x2fb5a8,0x2a1d14],[-6.2,-1,-1.4,0xffd45e,0x6b4626],[6,-2.8,1.3,0x9b6fd0,0xb5651d],[1.6,4.2,3.0,0x3b8fc4,0x1b1410]].forEach((q,i)=>rfig(R,q[0],q[1],q[2],{j:q[3],h:0x3a3a4a,hr:q[4],st:i%2?'kurz':'pferd',lang:i%2===0,s:i===4?1.0:1.3,korb:i<3}));
  /* Lastenrad-Anhänger mit Kisten, Fahrrad mit Korb */
  (function(){const r=lastenrad(g,0x4caf6a,'kisten',1.1);r.position.set(10.2,0,3.6);r.rotation.y=-.6;R.k(10.2,3.6,1.1)})();
  [[-11.6,2.4],[11.8,-3],[-10.6,-7],[2,-12.4]].forEach(p=>{const q=R.P(p[0],p[1]);busch(q[0],q[1],.9)});solarlaterne(...R.P(-12,5));solarlaterne(...R.P(12.2,5.4));}
/* ---------- Reparatur-Café ---------- */
function ortReparaturCafe(){const R=rahmen('Reparatur-Café'),g=R.g;
  R.sch(0,0,9.6,0xd8ccb0,.1);
  solarHaus(g,0,-5.2,8.4,5,3.6,{wand:0xf2d6a0,dach:0x8a5a3a,pv:1,tuerX:-2.6});R.kasten(0,-5.2,8.6,5.2);
  /* Werkbank vor dem Haus: Toaster, Lampe, Radio, Werkzeugwand */
  (function(){const w=grp(1.8,0,-1.8,g);box(3.6,.12,1.2,HOLZ,0,1,0,w,true);[-1.6,1.6].forEach(x=>box(.12,1,1,HOLZD,x,.5,0,w));box(.6,.4,.35,METALL,-1,1.26,0,w);box(.5,.06,.25,0x2a2a2a,-1,1.48,0,w);
    box(.7,.4,.3,0xc8443a,.2,1.26,0,w);cyl(.06,.02,0xf2f2f0,.05,1.3,.16,w).rotation.x=Math.PI/2;cyl(.04,.6,0x2a2a2a,1.2,1.35,0,w);cone(.25,.3,0xf2c030,1.2,1.68,0,w);
    box(3.4,1.6,.08,0xc8a070,0,2.1,-.62,w);[[-1.2,0xd8302a],[-.6,0x3b8fc4],[0,0xf2c030],[.6,0x2a2a2a],[1.2,0x4caf6a]].forEach(q=>box(.1,.8,.06,q[1],q[0],2.1,-.56,w));R.kasten(1.8,-1.8,3.6,1.2)})();
  /* Rad im Montageständer, ein Helfer dreht am Pedal */
  (function(){const s=grp(-4.6,0,-.6,g);cyl(.05,1.2,0x3a3a3a,0,.6,0,s);const r=fahrrad(s,0xf2c030,1);r.position.set(0,.5,0);r.rotation.y=.3;const m=mfig(.4,1.1,Math.PI,{j:0x3b6fc4,h:0x3a3a4a,hr:0x9a9a9a,schuerze:1,s:1.35},s);armSchwung(m,'ar',1.1,.5,3,0);R.k(-4.6,-.6,1)})();
  /* Tische mit Sonnenschirm, Gäste mit Kaffee */
  [[-5.4,4.2],[5.6,3.6]].forEach((p,i)=>{const t=grp(p[0],0,p[1],g);cyl(.6,.08,WEISS,0,.95,0,t,true);cyl(.06,.95,METALL,0,.48,0,t);cyl(.04,2.6,METALL,0,1.3,0,t);cone(1.8,.6,i?0xe0605a:0x4caf6a,0,2.6,0,t);
    [[.2,.1],[-.2,-.1]].forEach(c=>{cyl(.07,.1,WEISS,c[0],1.04,c[1],t)});R.k(p[0],p[1],.7);
    [-1,1].forEach(sd=>{mfig(sd*1.05,0,sd>0?-Math.PI/2:Math.PI/2,{j:[0xe0605a,0x2fb5a8,0xf59e3f,0x9b6fd0][i*2+(sd>0?1:0)],h:0x3a3a4a,hr:[0xe8c24a,0x2a1d14,0x6b4626,0x9a9a9a][i*2+(sd>0?1:0)],sitzt:1,s:1.3,arme:.5},t);box(.5,.5,.5,HOLZ,sd*1.05,.25,0,t)})});
  /* Kiste mit geretteten Dingen: Lampe, Radio, Wecker */
  (function(){const k=grp(6.6,0,-1.6,g);box(1.4,.6,1,0xc8a070,0,.3,0,k,true);box(.4,.3,.3,0xd8302a,-.3,.75,0,k);sph(.2,0xf2c030,.3,.8,0,k);R.k(6.6,-1.6,.8)})();
  [[-8.6,-3],[8.8,-4.2]].forEach(p=>{const q=R.P(p[0],p[1]);busch(q[0],q[1],1)});}
/* ---------- Unverpackt-Laden mit Tauschregal ---------- */
function ortUnverpackt(){const R=rahmen('Unverpackt-Laden mit Tauschregal'),g=R.g;
  R.sch(0,0,9.6,0xd8ccb0,.1);
  solarHaus(g,0,-5,8,5,3.6,{wand:0xd8e8d0,dach:0x4a6a5a,pv:1,tuerX:2.4});R.kasten(0,-5,8.2,5.2);
  /* Markise, Schaufenster mit Gläsern und Spendern */
  [-1,1].forEach(s=>cyl(.05,2.8,METALL,s*3.6,1.4,-.8,g));for(let i=0;i<8;i++){const m=box(.92,.05,2,i%2?WEISS:0x4caf6a,-3.2+i*.92,2.85,-1.6,g);m.rotation.x=-.3}
  glas(4.2,2,.05,-1.4,1.4,-2.42,g);for(let r=0;r<3;r++){box(4,.06,.4,HOLZ,-1.4,.6+r*.6,-2.7,g);for(let i=0;i<7;i++){cyl(.15,.36,0xe8f2f4,-3.1+i*.55,.82+r*.6,-2.7,g);cyl(.13,.2,[0xf2d060,0xa8743f,0xf2f0e6,0x9ac83a,0xd8302a,0x6a4a2a,0xf2a820][(i+r)%7],-3.1+i*.55,.78+r*.6,-2.7,g)}}
  /* Kisten mit Äpfeln und Kartoffeln vor dem Laden */
  [[-2.6,0],[-1.1,.3]].forEach((p,i)=>{box(1.2,.5,.8,0xc8a070,p[0],.25,p[1],g,true);for(let k=0;k<8;k++)sph(.13,i?0xc8a060:0xd8302a,p[0]-.42+(k%4)*.28,.55,p[1]-.18+(k>>2)*.34,g)});R.kasten(-1.9,.15,2.8,1);
  /* Tauschregal mit Büchern, Spielzeug und Tassen */
  (function(){const t=grp(6.4,0,.4,g);t.rotation.y=-Math.PI/2;box(2.6,2.4,.7,HOLZ,0,1.2,-.3,t,true);box(2.8,.15,1,0x7a5230,0,2.5,-.2,t);
    [.45,1.15,1.85].forEach((y,r)=>{box(2.4,.06,.6,0xc8a070,0,y,0,t);for(let i=0;i<9;i++)box(.2,.45+(i%3)*.08,.4,[0xd8302a,0x3b8fc4,0xf2c030,0x4caf6a,0x9b6fd0][(i+r)%5],-1.05+i*.25,y+.26,0,t)});R.kasten(6.4,.4,.9,2.7)})();
  /* Leute mit Stoffbeuteln und Gläsern; Kind bringt ein Buch */
  rfig(R,2.6,3,-2.6,{j:0x4caf6a,h:0x3a3a4a,hr:0x2a1d14,lang:1,s:1.3,korb:1});rfig(R,-3.8,2.8,2.4,{j:0xf59e3f,h:0x4a4a5a,hr:0x9a9a9a,s:1.35});
  (function(){const m=rfig(R,4.8,2,-1.2,{j:0xffd45e,h:0x3a3a4a,hr:0xb5651d,st:'zoepfe',s:1});m.ar.rotation.x=-.9;box(.35,.08,.25,0x3b8fc4,0,-.85,.1,m.ar)})();
  [[-8.6,-2.4],[8.6,-3.8],[-7.8,4.4]].forEach(p=>{const q=R.P(p[0],p[1]);busch(q[0],q[1],.95)});}
/* ---------- Besucherzentrum mit Strampel-Rad ---------- */
function ortBesucherzentrum(){const R=rahmen('Besucherzentrum mit Strampel-Rad'),g=R.g;
  R.sch(0,0,12.6,0xd8ccb0,.1);
  /* Pavillon aus Holz, vorn offen, Gründach und Solarmodule */
  (function(){const h=grp(0,0,-6.4,g);box(16,4.2,.4,0xc8a070,0,2.1,-2.9,h,true);[-1,1].forEach(s=>box(.4,4.2,6,0xc8a070,s*7.8,2.1,0,h,true));box(16,.2,6,0xb8946a,0,.1,0,h);
    for(let x=-6;x<=6;x+=4)cyl(.2,4.2,0x8a5a32,x,2.1,2.8,h,true);box(16.8,.4,6.8,0x8a5a32,0,4.4,0,h);box(16.6,.3,6.6,0x6a9a4a,0,4.75,0,h);for(let i=0;i<30;i++)sph(.2,[0xf2c830,0xffffff,0xb06ae0,0x5aa844][i%4],-7.6+(i%10)*1.7,4.95,-2.6+Math.floor(i/10)*1.4,h,1,.6,1);pvTafel(h,0,5.6,1.6,13,2.6,.35,0);
    R.linie(-8,-9.3,8,-9.3,.3);R.linie(-7.8,-9.3,-7.8,-3.4,.3);R.linie(7.8,-9.3,7.8,-3.4,.3);[-6,-2,2,6].forEach(x=>R.k(x,-3.6,.3));
    /* Energiewand: Bilder von Sonne, Wind und Wasser */
    [[-4.6,0xffd45e],[0,0x8ad0f0],[4.6,0x3b8fc4]].forEach((q,i)=>{box(3.6,2.6,.1,0xf6f2e6,q[0],2.2,-2.65,h);const c=grp(q[0],2.2,-2.58,h);
      if(i===0){sph(.6,0xf2c030,0,0,0,c,1,1,.2);for(let k=0;k<8;k++){const a=k/8*6.283,b=box(.12,.45,.05,0xf2a020,Math.cos(a)*.95,Math.sin(a)*.95,0,c);b.rotation.z=a-Math.PI/2}}
      else if(i===1){box(.1,1.5,.05,0x6a7a8a,0,-.4,0,c);for(let k=0;k<3;k++){const b=box(.12,.8,.05,0x4a5a6a,Math.cos(k*2.094+1.57)*.4,.35+Math.sin(k*2.094+1.57)*.4,0,c);b.rotation.z=k*2.094}}
      else{sph(.55,0x3b8fc4,0,-.2,0,c,1,1.1,.2);cone(.4,.7,0x3b8fc4,0,.55,0,c)}});
    /* Modell eines Windrads und Tisch mit Kugel (Erde) */
    const w=windrad(h,-5.4,-1,2.2,0,1.4,0);box(1.2,.8,1.2,0xf2f2f0,-5.4,.4,-1,h);R.k(-5.4,-7.4,.8);
    tischL(h,4.6,-.6,2.6,1.2,0xf2eadc);sph(.55,0x3b8fc4,4.6,1.6,-.6,h);sph(.3,0x4caf6a,4.4,1.8,-.4,h,1.2,.7,1);R.kasten(4.6,-7,2.6,1.2)})();
  /* Strampel-Rad: ein Kind strampelt, die Lampen am Mast gehen nacheinander an */
  (function(){const s=grp(-3.4,0,1.6,g);s.rotation.y=Math.PI/2;box(1.8,.25,.6,0x4a5a6a,0,.12,0,s,true);const r=fahrrad(s,0xe0605a,1);r.position.y=.25;
    const m=radler(r,{j:0x4caf6a,h:0x3a3a4a,hr:0xe8c24a,st:'zoepfe',s:1});bewegt(m.bl,t=>{m.bl.rotation.x=-.75-Math.sin(t*5)*.45});bewegt(m.br,t=>{m.br.rotation.x=-.75+Math.sin(t*5)*.45});
    const mast=grp(0,0,-1.6,s);cyl(.08,3.4,0x4a5a6a,0,1.7,0,mast,true);const B=[];for(let i=0;i<6;i++){B.push(birne(mast,.3,.8+i*.48,0));cyl(.06,.12,0x8a8a8a,.3,.6+i*.48,0,mast)}
    const k=cyl(.03,1.7,0x2a2a2a,.4,.3,-.8,s);k.rotation.x=1.4;
    lebendig.push({o:{userData:{anim:t=>{const n=Math.floor((Math.sin(t*.5)*.5+.5)*7);B.forEach((b,i)=>b.material.color.setHex(i<n?0xfff070:0x6a6a5a))}}},ph:0});R.k(-3.4,1.6,1.1);R.k(-3.4,0,.3)})();
  /* Schulklasse mit Lehrerin hört zu */
  rfig(R,3,3.2,Math.PI*.85,{j:0x3b6fc4,h:0x3a3a4a,hr:0x6b4626,lang:1,s:1.35,arme:.8});
  [[1.6,.6],[3,.2],[4.4,.6],[5.8,1.2],[2.2,-1.2],[3.8,-1.4]].forEach((p,i)=>rfig(R,p[0],p[1],-.3+i*.1,{j:JKF[i%8],h:0x3a3a4a,hr:HRF[i%6],st:STF[i%4],ruck:i%2?0x3b6fc4:0xe0a030,s:1}));
  [[-11.4,2],[11.6,1.4],[-9,8],[9.4,7.6]].forEach(p=>{const q=R.P(p[0],p[1]);busch(q[0],q[1],1)});solarlaterne(...R.P(-10.6,5.2));solarlaterne(...R.P(10.8,5));}
const JKF=[0xe0605a,0x4caf6a,0xb06ae0,0xf59e3f,0x2fb5a8,0xffd45e,0x3b8fc4,0x9b6fd0],HRF=[0x6b4626,0xe8c24a,0x2a1d14,0xb5651d,0x1b1410,0x8a6a4a],STF=['kurz','zoepfe','cap','pferd'];
function etappeAnkunft(){ortFahrradstation();ortEBus();ortWochenmarkt();ortReparaturCafe();ortUnverpackt();ortBesucherzentrum()}
/* ==================== Teile der Gebiete (je Gebiet eine Datei in quellen/energie-teile/, eingesetzt von werkzeuge/_energie_teile.py) ==================== */
/*@@TEILE-ANFANG@@*/
/* ---------- Teil 20-kreislauf.js ---------- */
/* ==================== Gebiet Kreislauf: Müll, Wiederverwerten, Kompost, Biogas (Kürzel kr) ==================== */
/* Hauttöne für gemischte Figuren */
const KR_HAUT=[0xe8b98f,0xd8a07a,0xa86a42,0x7a4a2a,0xf2cfae];
/* eigene Achteck-Geometrie (Pavillon-Dach) */
const KR_G8=new THREE.ConeGeometry(1,1,8);
/* Figur geht eine kleine Runde (Ellipse) im Ort; Beine schwingen. Gibt {w,m} zurück */
function krGeher(R,cx,cz,rx,rz,v,ph,o,px){const p0=R.P(cx+rx,cz),w=grp(p0[0],0,p0[1],scene),w2=grp(0,0,0,w);if(px)w2.rotation.y=Math.PI/2;const m=mfig(0,0,0,o,w2);
  [m.bl,m.br].forEach(b=>b.traverse(o=>{if(o.isMesh)o.castShadow=false}));bewegt(m.bl,t=>{m.bl.rotation.x=Math.sin(t*6+ph)*.55});bewegt(m.br,t=>{m.br.rotation.x=-Math.sin(t*6+ph)*.55});
  bewegt(w,t=>{const a=t*v+ph,p=R.P(cx+Math.cos(a)*rx,cz+Math.sin(a)*rz);w.position.set(p[0],0,p[1]);w.rotation.y=Math.atan2(-Math.sin(a)*rx,Math.cos(a)*rz)+R.ry-(px?Math.PI/2:0)});return {w:w2,m}}
/* Arm schwingt (wie armSchwung), ohne Schattenwurf: spart Zeichenaufrufe */
function krArm(m,a,a0,amp,v,ph){armSchwung(m,a,a0,amp,v,ph);m[a].traverse(o=>{if(o.isMesh)o.castShadow=false})}
/* Fahrzeug (schaut nach +x, hängt in der Szene) fährt eine Ellipse im Ort R */
function krRunde(R,g,cx,cz,rx,rz,v,ph){bewegt(g,t=>{const a=t*v+ph,p=R.P(cx+Math.cos(a)*rx,cz+Math.sin(a)*rz);g.position.set(p[0],0,p[1]);g.rotation.y=Math.atan2(-Math.cos(a)*rz,-Math.sin(a)*rx)+R.ry})}
/* Gewächs und Blumen am Rand eines Orts (instanziert) */
function krRand(R,n,r0,r1,ohne){for(let i=0;i<n;i++){const a=i*2.399+.3,q=r0+((i*37)%10)/10*(r1-r0),x=Math.cos(a)*q,z=Math.sin(a)*q;if(z>R.r*.3&&Math.abs(x)<4)continue;if(ohne&&ohne(x,z))continue;
  if(i%3===0){const p=R.P(x,z);busch(p[0],p[1],.7+(i%4)*.1)}else{R.i('cyl',x,.2,z,.03,.4,.03,0x3f9a46);R.i('blm',x,.45,z,.14,.1,.14,BLF[i%6])}}}
/* Mulde (Container) mit Inhalt; lokale Koordinaten im Rahmen R */
function krMulde(R,x,z,w,d,h,farbe,art){const g=R.g;box(w,h,d,farbe,x,h/2,z,g,true);box(w-.3,.16,d-.3,{papier:0xe8e4dc,metall:0x6a6e74,holz:0xa8743f,gruen:0x4a8a3a}[art],x,h,z,g);
  for(let i=-1;i<=1;i++)[-1,1].forEach(s=>box(.12,h-.1,.06,dk(farbe,.75),x+i*w*.32,h/2,z+s*(d/2+.03),g));[-1,1].forEach(s=>box(.06,.3,.5,dk(farbe,.6),x+s*(w/2+.03),h-.35,z,g));
  for(let i=0;i<9;i++){const lx=x+((i*37)%10/10-.5)*(w-.7),lz=z+((i*53)%10/10-.5)*(d-.7),ry=i*.9;
    if(art==='papier')R.i('box',lx,h+.12+(i%3)*.05,lz,.5+(i%2)*.2,.06,.4,[0xffffff,0xd8c8a8,0xa8c8e8,0xc8a070][i%4],ry);
    else if(art==='metall'){R.i('cyl',lx,h+.15,lz,.12,.3,.12,[0xb8c0c8,0xd8302a,0x9aa4ae][i%3],ry);if(i%3===0)R.i('box',lx,h+.12,lz,.6,.12,.3,0x7a8088,ry)}
    else if(art==='holz')R.i('box',lx,h+.12+(i%3)*.08,lz,1.3,.1,.22,[0xc8a070,0x9a6a3a,0xb88a5a][i%3],ry);
    else{R.i('sph',lx,h+.2,lz,.45,.3,.4,[0x4a9a3a,0x3f8a3a,0x5aa844][i%3]);if(i%2)R.i('cyl',lx,h+.25,lz+.2,.05,1,.05,0x7a5a3a,ry)}}}
/* Glas-Iglu für Altglas */
function krIglu(R,x,z,farbe){const g=R.g;cyl(.8,1.25,farbe,x,.63,z,g,true);sph(.8,farbe,x,1.25,z,g,1,.5,1);cyl(.83,.1,dk(farbe,.8),x,1.22,z,g);sph(.16,0x2a2a2a,x,1.55,z+.55,g,1,1,.5);box(.6,.18,.04,0xf4f4f0,x,.9,z+.81,g);R.k(x,z,.95)}
/* kleiner Radlader (fährt nach +x), Schaufel hebt und senkt sich */
function krRadlader(par){const g=grp(0,0,0,par),Y=0xf2b830;box(2.0,.8,1.3,Y,-.4,.95,0,g,true);box(.7,.6,1.25,0x4a4a50,-1.35,1.0,0,g);box(1.2,.12,1.35,Y,-.2,2.65,0,g);
  [[-.75,-.6],[-.75,.6],[.35,-.6],[.35,.6]].forEach(p=>box(.08,1.3,.08,DUNKEL,p[0],2.0,p[1],g));box(.04,.9,1.1,0x9ad0e0,.36,2.0,0,g);
  [[-1.05,.72],[-1.05,-.72],[.75,.72],[.75,-.72]].forEach(p=>{const c=cyl(.48,.3,0x2a2a2a,p[0],.48,p[1],g);c.rotation.x=Math.PI/2;const h=cyl(.2,.32,Y,p[0],.48,p[1],g);h.rotation.x=Math.PI/2});
  mfig(-.25,0,Math.PI/2,{j:0xf59e3f,h:0x3a3a4a,hr:0x2a1d14,haut:0xa86a42,s:.7,sitzt:1,y:1.32},g).g.userData.person=0;
  const a=grp(.55,1.25,0,g);[-.45,.45].forEach(s=>box(1.5,.14,.14,Y,.7,0,s,a));const b=grp(1.45,0,0,a);box(.12,.65,1.5,0x6a6a70,.3,-.3,0,b);box(.55,.1,1.5,0x6a6a70,.55,-.6,0,b);sph(.35,0xb8a888,.55,-.45,0,b,1,.6,2.4);
  bewegt(a,t=>{a.rotation.z=-.22+Math.sin(t*.9)*.2;b.rotation.z=-a.rotation.z});return g}
/* Gabelstapler (fährt nach +x) mit Ballen auf der Gabel */
function krStapler(par,ballenF){const g=grp(0,0,0,par);box(1.7,.8,1.1,GRUEN,-.3,.75,0,g,true);box(.6,.9,1.1,0x3a3e46,-1.2,.85,0,g);[[-.9,-.5],[-.9,.5],[.3,-.5],[.3,.5]].forEach(p=>box(.07,1.4,.07,DUNKEL,p[0],1.85,p[1],g));box(1.3,.08,1.1,DUNKEL,-.3,2.55,0,g);
  [[-.85,.58],[-.85,-.58],[.45,.58],[.45,-.58]].forEach(p=>{const c=cyl(.34,.24,0x2a2a2a,p[0],.34,p[1],g);c.rotation.x=Math.PI/2});
  mfig(-.45,0,Math.PI/2,{j:0x3b8fc4,h:0x3a3a4a,hr:0xe8c24a,lang:1,haut:0xf2cfae,s:.7,sitzt:1,y:1.17},g).g.userData.person=0;
  [-.35,.35].forEach(s=>box(.1,2.4,.1,0x4a4a50,.7,1.2,s,g));const f=grp(.8,.3,0,g);[-.3,.3].forEach(s=>box(1.0,.06,.14,0x4a4a50,.5,0,s,f));box(.06,.8,.8,0x4a4a50,0,.4,0,f);
  box(.95,.75,.8,ballenF||0xb8c4cc,.55,.43,0,f);[-.2,.2].forEach(s=>box(.97,.77,.04,0x3a3a3a,.55,.43,s,f));bewegt(f,t=>{f.position.y=.3+(Math.sin(t*.8)*.5+.5)*.6});return g}
/* Traktor mit kleinem Güllefass (fährt nach +x) */
function krTraktor(par){const g=grp(0,0,0,par),G=0x3f8a3a;box(1.6,.7,.9,G,1.3,1.0,0,g,true);box(1.1,1.2,1.2,G,.1,1.3,0,g);box(.04,1.1,1.0,0x9ad0e0,.62,2.5,0,g);[[-.45,-.52],[-.45,.52],[.6,-.52],[.6,.52]].forEach(p=>box(.07,1.45,.07,DUNKEL,p[0],2.62,p[1],g));box(1.3,.1,1.2,G,.1,3.38,0,g);
  [-.7,.7].forEach(s=>{const c=cyl(.7,.36,0x2a2a2a,.0,.7,s,g);c.rotation.x=Math.PI/2;const h=cyl(.32,.38,0xf2c030,0,.7,s,g);h.rotation.x=Math.PI/2;const v=cyl(.42,.28,0x2a2a2a,1.6,.42,s*.6,g);v.rotation.x=Math.PI/2});
  sph(.12,0xfff6c0,2.12,1.15,.3,g);sph(.12,0xfff6c0,2.12,1.15,-.3,g);
  mfig(.0,0,Math.PI/2,{j:0xe0605a,h:0x3a3a4a,hr:0x6b4626,bart:1,bartf:0x6b4626,s:.75,sitzt:1,y:1.88},g).g.userData.person=0;
  box(1.0,.08,.08,0x3a3a3a,-1.0,.7,0,g);const f=cyl(.6,2.2,0x3a6a9a,-2.4,1.05,0,g);f.rotation.z=Math.PI/2;[-1,1].forEach(s=>{const e=sph(.6,0x3a6a9a,-2.4+s*1.1,1.05,0,g,.3,1,1)});
  cyl(.12,.3,METALL,-2.4,1.75,0,g);[-.6,.6].forEach(s=>{const c=cyl(.42,.24,0x2a2a2a,-2.4,.42,s,g);c.rotation.x=Math.PI/2});return g}
/* Ballen aus gepresstem Material mit Bändern und bunten Flecken (lokal) */
function krBallen(R,x,y,z,farbe,flecken){const g=R.g;box(1.3,.95,1.0,farbe,x,y+.475,z,g,true);[-.35,.35].forEach(s=>box(.04,.97,1.02,0x3a3a3a,x+s,y+.475,z,g));
  for(let i=0;i<4;i++)R.i('box',x-.45+i*.3,y+.2+(i%2)*.45,z+.51,.18,.12,.02,flecken[i%flecken.length]);R.i('box',x,y+.96,z,.6,.02,.4,flecken[0],.4)}
/* Schubkarre ohne Hindernis (zum Schieben) */
function krKarre(par,fr){const g=grp(0,0,0,par);box(1.1,.35,.75,0x3b8fc4,.1,.7,0,g);const r=cyl(.26,.1,0x2a2a2a,.72,.26,0,g);r.rotation.x=Math.PI/2;[-1,1].forEach(s=>{box(.07,.45,.07,0x6a4220,-.3,.25,s*.28,g);const h=box(1.4,.06,.06,0x6a4220,-.8,.82,s*.28,g);h.rotation.z=.2});
  if(fr)sph(.45,fr,.1,.9,0,g,1.1,.4,.75);return g}

/* ---------- Wertstoffhof ---------- */
function ortWertstoffhof(){const R=rahmen('Wertstoffhof'),g=R.g;
  R.sch(0,0,14.6,0xc4c2bc,.1);R.sch(0,4.6,5.2,0xd2cfc6,.14);for(let i=0;i<34;i++){const a=i*2.4,q=3+((i*53)%95)/10;const x=Math.cos(a)*q,z=Math.sin(a)*q;if(z<-3.8)continue;R.i('box',x,.12,z,.7,.04,.5,0xb4b2aa,a)}
  /* Rampe aus Beton mit Auffahrt und Geländer */
  box(17.5,1.3,3.6,0xbab6ac,-1.6,.65,-6.2,g,true);box(17.6,.12,3.7,0x9a968e,-1.6,1.32,-6.2,g);{const s=box(4.6,.22,3.6,0xbab6ac,9.35,.65,-6.2,g);s.rotation.z=-.287;box(2.2,.65,3.6,0xbab6ac,8.25,.33,-6.2,g)}
  for(let x=-10.2;x<=7;x+=2.4)cyl(.05,.65,0x4caf6a,x,1.62,-7.9,g);box(17.4,.08,.08,0x4caf6a,-1.6,1.95,-7.9,g);[-1,1].forEach(s=>{cyl(.05,.9,0x4caf6a,-10.3,1.75,-6.2+s*1.6,g)});box(.08,.08,3.3,0x4caf6a,-10.3,2.2,-6.2,g);
  R.kasten(-6,-6.2,9,3.7);R.kasten(3.2,-6.2,8,3.7);R.kasten(9.4,-6.2,4.4,3.7);
  /* Mulden hinter der Rampe: Papier, Metall, Holz, Grünschnitt */
  [[-8,0x2f6fc0,'papier'],[-3.9,0x8a949e,'metall'],[.2,0x8a5a32,'holz'],[4.3,0x3f8a3a,'gruen']].forEach(q=>{krMulde(R,q[0],-10,3.7,2.2,1.9,q[1],q[2]);R.kasten(q[0],-10,3.8,2.3)});
  /* Holzunterstand mit Gründach über den Mulden */
  [-10.3,-5.95,-1.85,2.25,6.4].forEach(x=>{cyl(.13,5.9,HOLZD,x,2.95,-12,g,true);cyl(.13,4.6,HOLZD,x,3.6,-7.6,g,true);R.k(x,-12,.25)});
  box(17.4,.3,.3,HOLZD,-1.95,5.8,-7.6,g);box(17.4,.3,.3,HOLZD,-1.95,5.8,-12,g);box(17.8,.22,5.2,HOLZ,-1.95,6.02,-9.8,g);box(17.6,.3,5.0,0x6a9a4a,-1.95,6.28,-9.8,g);
  for(let i=0;i<30;i++)R.i('blm',-10.4+(i%10)*1.9,6.46,-11.8+Math.floor(i/10)*1.9+(i%2)*.4,.24,.13,.24,[0xf2c830,0xffffff,0xb06ae0,0x5aa844,0xe0605a][i%5]);
  for(let i=0;i<14;i++)R.i('sph',-10.6+i*1.3,6.42,-7.5-(i%2)*.3,.3,.18,.3,0x5aa844);
  /* Leute auf der Rampe werfen Dinge in die Mulden */
  (function(){const m=rfig(R,-8,-5.3,Math.PI*.82,{j:0x9b6fd0,h:0x3a3a4a,hr:0xe8c24a,lang:1,s:1.3,y:1.3});krArm(m,'ar',1.2,.7,2.2,0);krArm(m,'al',1.0,.5,2.2,0);box(.6,.08,.45,0xc8a070,0,-.8,.15,m.ar)})();
  (function(){const m=rfig(R,-3.6,-5.2,-Math.PI*.82,{j:0x2fb5a8,h:0x4a4a5a,hr:0x9a9a9a,haut:0xd8a07a,s:1.35,y:1.3,bart:1,bartf:0x9a9a9a});krArm(m,'ar',1.0,.8,2.6,1.5);cyl(.2,.25,METALL,0,-.85,.1,m.ar)})();
  (function(){const m=rfig(R,4.2,-5.4,Math.PI*.9,{j:0xf59e3f,h:0x3a3a4a,hr:0x2a1d14,haut:0x7a4a2a,st:'pferd',s:1.3,y:1.3});krArm(m,'ar',1.1,.6,1.8,.7);krArm(m,'al',1.1,.6,1.8,.7);
    const z=grp(0,-.8,.2,m.ar);for(let i=0;i<4;i++){const c=cyl(.04,1.1,0x6a4a2a,(i-1.5)*.1,0,0,z);c.rotation.x=1.4}sph(.3,0x4a9a3a,0,0,.5,z,1,.6,1.2)})();
  /* Glas-Iglus (weiß, grün, braun), eine Frau wirft Flaschen ein */
  krIglu(R,-11.2,1.2,0xf2f2ee);krIglu(R,-11.4,3.6,0x3f8a3a);krIglu(R,-10.4,5.9,0x7a4a2a);
  (function(){const m=rfig(R,-8.7,3.2,-1.6,{j:0xe0605a,h:0x3a3a4a,hr:0x1b1410,haut:0xa86a42,lang:1,s:1.3});krArm(m,'ar',1.3,.4,3,0);cyl(.07,.35,0x4caf6a,0,-.85,.12,m.ar);
    box(.7,.35,.5,0x4caf6a,-8.2,.18,4.5,g);for(let i=0;i<6;i++)R.i('cyl',-8.45+(i%3)*.25,.5,4.35+(i>2?.25:0),.07,.35,.07,[0x4caf6a,0xf2f2ee,0x7a4a2a][i%3])})();
  /* Gitterboxen mit alten Elektrogeräten und Paletten */
  (function(){const b=grp(10.4,0,-1.2,g);[[-0.75,0],[.75,0]].forEach(p=>{box(1.4,1.1,1.1,0x8a949e,p[0],.6,p[1],b);box(1.3,1.0,1.0,0x5a5e64,p[0],.6,p[1],b)});box(.7,.8,.7,0xf4f2ec,-.75,1.5,0,b);box(.55,.55,.05,0x2a2a2e,-.75,1.55,.36,b);
    box(.9,.6,.3,0x2a2a2e,.75,1.45,0,b);box(.8,.5,.02,0x3a5a7a,.75,1.45,.16,b);R.kasten(10.4,-1.2,3,1.3)})();
  for(let i=0;i<4;i++){box(1.2,.14,.8,0xc8a070,10.6,.08+i*.15,2.2,g)}R.kasten(10.6,2.2,1.3,.9);
  /* Auto mit Anhänger voller Grünschnitt */
  (function(){const a=auto(g,0xd8dadc);a.position.set(9.2,0,6.2);a.rotation.y=Math.PI/2;R.kasten(9.2,6.2,1.8,3.9);const t=grp(9.2,0,9.6,g);box(1.6,.5,1.8,0x6a6e74,0,.75,0,t);[-1,1].forEach(s=>{const c=cyl(.32,.2,0x2a2a2a,s*.9,.32,0,t);c.rotation.z=Math.PI/2});box(.08,.08,1,0x3a3a3a,0,.55,-1.3,t);
    for(let i=0;i<5;i++)sph(.45,[0x4a9a3a,0x5aa844,0x3f8a3a][i%3],-.4+(i%3)*.4,1.15,-.5+(i>>1)*.4,t,1,.7,1);R.kasten(9.2,9.6,1.8,1.9)})();
  /* Mitarbeiterin in Warnweste zeigt den Weg */
  (function(){const m=rfig(R,1.4,-2.8,.3,{j:0xf2a020,h:0x3a4a5a,hr:0xb5651d,st:'zoepfe',haut:0xf2cfae,s:1.3});krArm(m,'ar',1.6,.35,2.4,0);box(.5,.08,.06,0xe8e4d8,0,1.15,.15,m.g)})();
  /* Radlader fährt Runden über den Hof */
  (function(){const l=krRadlader(scene);krRunde(R,l,3.6,2.0,3.4,1.8,.38,0)})();
  /* Kind trägt einen großen Karton */
  (function(){const q=krGeher(R,-4.6,3.2,1.9,1.2,.5,1,{j:0x4caf6a,h:0x3a3a4a,hr:0xe8c24a,st:'zoepfe',s:1});q.m.al.rotation.x=-1.25;q.m.ar.rotation.x=-1.25;box(.95,.7,.75,0xc8a070,0,1.3,.75,q.m.g);box(.97,.06,.77,0xa8804a,0,1.62,.75,q.m.g)})();
  /* Pförtnerhäuschen mit Gründach, Kiste für alte Batterien */
  solarHaus(g,-6.6,9.6,2.8,2.4,2.5,{gruen:1,wand:0xd8e8d0,rot:Math.PI/2});R.kasten(-6.6,9.6,2.6,3);box(.8,.9,.6,0xf2c030,-4.6,.45,7.4,g,true);box(.82,.1,.62,0x4caf6a,-4.6,.92,7.4,g);for(let i=0;i<6;i++)R.i('cyl',-4.85+(i%3)*.25,1.0,7.3+(i>2?.2:0),.06,.14,.06,[0x2a2a2a,0xd8a030,0x3b8fc4][i%3]);R.k(-4.6,7.4,.55);
  /* Familie bringt Kartons mit dem Lastenrad */
  (function(){const r=lastenrad(g,0xe0605a,'kisten',1.1);r.position.set(5.0,0,10.2);r.rotation.y=Math.PI/2;R.kasten(5.0,10.4,1.2,2.6);const m=rfig(R,6.6,9.4,-1.4,{j:0x2fb5a8,h:0x3a3a4a,hr:0x6b4626,haut:0xd8a07a,s:1.3,bart:1,bartf:0x6b4626});m.al.rotation.x=-1.1;m.ar.rotation.x=-1.1;box(.8,.5,.6,0xc8a070,0,1.3,.6,m.g);
    rfig(R,4.0,8.4,-.4,{j:0xffd45e,h:0x3a3a4a,hr:0x2a1d14,haut:0xa86a42,st:'cap',s:1})})();
  /* Rand: Büsche, Blumen, Laternen */
  krRand(R,26,12.6,14.4,(x,z)=>z<-5||(x>7.5&&z>-3&&z<11.5)||(x<-9&&z>-1&&z<7.5)||(x<-4.5&&z>7&&z<12.5));solarlaterne(...R.P(-12.8,8.8));solarlaterne(...R.P(12.4,-4.6));}

/* ---------- Sortierhalle mit Förderbändern ---------- */
function ortSortierhalle(){const R=rahmen('Sortierhalle mit Förderbändern'),g=R.g;
  R.sch(0,0,14.6,0xcac6be,.1);box(22.4,.12,12.4,0xb4b6b4,0,.08,-4.5,g);
  /* Halle: Rückwand, Seitenwände mit Fensterband, vorn offen; hinten Solardach, vorn Glasdach */
  box(22.4,5.6,.3,0xeef0ec,0,2.8,-10.6,g,true);box(22.4,.6,.32,GRUEN,0,.3,-10.6,g);box(20,.9,.06,FENSTER,0,3.9,-10.77,g);for(let x=-9;x<=9;x+=4.5){box(1.4,3.4,.12,0x4a9a3a,x,1.7,-10.82,g);for(let i=0;i<5;i++)R.i('sph',x-.5+(i%3)*.5,.6+i*.6,-10.9,.35,.3,.12,[0x5aa844,0x3f8a3a][i%2])}
  for(let i=0;i<9;i++){const p=R.P(-10+i*2.5,-12.2);busch(p[0],p[1],.75+(i%3)*.1)}
  [-1,1].forEach(s=>{box(.3,5.6,12,0xeef0ec,s*11.1,2.8,-4.6,g,true);box(.32,.6,12,GRUEN,s*11.1,.3,-4.6,g);box(.34,.9,10,FENSTER,s*11.1,3.9,-4.6,g)});
  box(22.6,.6,.4,GRUEN,0,5.5,1.4,g);[-5.6,5.6].forEach(x=>{cyl(.2,5.4,METALL,x,2.7,1.4,g,true);R.k(x,1.4,.3)});
  box(22.6,.3,5.9,0xd8dcd8,0,5.75,-7.65,g);pvTafel(g,0,6.1,-7.65,21.4,5.4,-.12,0);
  for(let x=-11;x<=11;x+=4.4)box(.2,.3,6.2,METALL,x,5.7,-1.7,g);glas(22.2,.06,6.2,0,5.82,-1.7,g);
  R.linie(-11.2,-10.6,11.2,-10.6,.3);R.linie(-11.1,-10.6,-11.1,1.4,.3);R.linie(11.1,-10.6,11.1,1.4,.3);
  /* Förderband A (vorn): Bunker links, Ballenpresse rechts; Flaschen, Dosen, Papier fahren nach rechts */
  box(15.6,.25,1.5,0x4a5a6a,-.7,.88,-1.6,g);box(15.4,.06,1.2,0x2a2a2e,-.7,1.04,-1.6,g);[-1,1].forEach(s=>box(15.6,.24,.08,0xf2c030,-.7,1.16,-1.6+s*.68,g));for(let x=-8;x<=6.6;x+=2.4)[-1,1].forEach(s=>box(.12,.8,.12,0x4a5a6a,x,.4,-1.6+s*.6,g));
  (function(){const P=2.4,I=grp(0,0,-1.6,g);for(let x=-8-P;x<6.7;x+=P){
      cyl(.12,.5,0x4caf6a,x+.2,1.33,-.2,I).rotation.z=Math.PI/2;cyl(.1,.22,0xc0c8d0,x+.8,1.18,.25,I);box(.55,.04,.4,0xf4f4f0,x+1.4,1.1,-.1,I).rotation.y=.4;cyl(.11,.45,0x3b8fc4,x+2.0,1.3,.2,I).rotation.z=Math.PI/2+.4;box(.3,.2,.3,0xf2d030,x+1.1,1.17,.35,I)}
    bewegt(I,t=>{I.position.x=(t*.9)%P})})();
  box(2.6,2.6,2.6,0x8a949e,-9.4,1.3,-1.6,g,true);box(2.8,.4,2.8,0x6a7078,-9.4,2.7,-1.6,g);for(let i=0;i<6;i++)sph(.4,[0xf2d030,0x4caf6a,0xe8e4dc][i%3],-9.9+(i%3)*.5,2.9,-2.1+(i>>1)*.4,g,1,.7,1);R.kasten(-9.4,-1.6,2.7,2.7);
  (function(){box(3,2.3,2.1,GRUEN,8.1,1.15,-1.6,g,true);box(3.1,.25,2.2,0x2f7a3a,8.1,2.35,-1.6,g);const k=grp(8.1,2.5,-1.6,g);cyl(.25,1.2,METALL,0,.6,0,k);box(.9,.2,.9,0x4a4a50,0,1.2,0,k);bewegt(k,t=>{k.children[0].position.y=.4+Math.sin(t*1.2)*.25});
    krBallen(R,8.1,0,.3,0xf2d030,[0x4caf6a,0x3b8fc4,0xe0605a]);R.kasten(8.1,-1.3,3.1,3)})();
  R.kasten(-4.2,-1.6,8,1.6);R.kasten(3.0,-1.6,7,1.6);
  /* Magnet über dem Band zieht Dosen heraus; er dreht sich */
  (function(){[-.3,-2.9].forEach(z=>{cyl(.12,3.6,0x4a5a6a,-2.4,1.8,z,g,true);R.k(-2.4,z,.25)});box(.3,.3,2.9,0x4a5a6a,-2.4,3.6,-1.6,g);const m=grp(-2.4,2.55,-1.6,g);cyl(.7,.45,0xd8302a,0,.2,0,m);cyl(.72,.08,0x3a3a3a,0,-.06,0,m);
    for(let i=0;i<5;i++){const a=i*1.256;cyl(.1,.22,0xc0c8d0,Math.cos(a)*.45,-.2,Math.sin(a)*.45,m)}bewegt(m,t=>{m.rotation.y=t*.8});
    const r=box(.6,.06,1.6,METALL,-1.4,1.7,-1.6,g);r.rotation.z=.5;box(1,.8,.9,0x8a949e,-.2,.45,.3,g);for(let i=0;i<4;i++)R.i('cyl',-.5+i*.2,.9,.3,.1,.2,.1,0xc0c8d0)})();
  /* Förderband B (hinten): Papier fährt aus der Siebtrommel nach links in die Papierpresse */
  box(11.6,.25,1.4,0x4a5a6a,-1.2,.88,-7,g);box(11.4,.06,1.1,0x2a2a2e,-1.2,1.04,-7,g);[-1,1].forEach(s=>box(11.6,.24,.08,0x3b8fc4,-1.2,1.16,-7+s*.64,g));for(let x=-6.6;x<=4.4;x+=2.2)[-1,1].forEach(s=>box(.12,.8,.12,0x4a5a6a,x,.4,-7+s*.55,g));
  (function(){const P=1.8,I=grp(0,0,-7,g);for(let x=-7-P;x<4.6+P;x+=P){box(.6,.04,.45,0xf4f4f0,x,1.1,-.15,I).rotation.y=.3;box(.5,.04,.4,0xc8a070,x+.7,1.1,.2,I).rotation.y=-.5;box(.45,.04,.35,0xa8c8e8,x+1.25,1.12,-.1,I)}
    bewegt(I,t=>{I.position.x=-((t*.8)%P)})})();
  (function(){const d=grp(6.4,1.75,-7,g);[-1.3,1.3].forEach(x=>{box(.3,1.6,1.8,0x4a5a6a,6.4+x,.8,-7,g,true)});const tr=grp(0,0,0,d);const c=cyl(1.05,3,0x9aa4ae,0,0,0,tr);c.rotation.z=Math.PI/2;
    for(let i=0;i<6;i++){const a=i*1.047;const s=box(3.05,.12,.12,0x5a6068,0,Math.cos(a)*1.02,Math.sin(a)*1.02,tr)}bewegt(tr,t=>{tr.rotation.x=t*1.2});R.kasten(6.4,-7,3.4,2.4)})();
  (function(){box(2.8,2.4,2.2,0x3b8fc4,-8.2,1.2,-7,g,true);box(2.9,.25,2.3,0x2f6aa8,-8.2,2.45,-7,g);const k=grp(-8.2,2.6,-7,g);cyl(.25,1.1,METALL,0,.55,0,k);bewegt(k,t=>{k.position.y=2.45+Math.sin(t*1.1+1)*.2});R.kasten(-8.2,-7,2.9,2.3)})();
  R.kasten(-3.6,-7,6,1.4);R.kasten(2.2,-7,4.8,1.4);
  /* Arbeiterinnen und Arbeiter sortieren mit Handschuhen; Gitterboxen hinter ihnen */
  [[-5.2,-3.3,0,0x4caf6a,0xe8c24a,'zoepfe',0xe8b98f,0],[.9,-3.3,0,0xf2a020,0x2a1d14,'kurz',0x7a4a2a,1.3],[-.6,-5.6,Math.PI,0x3b8fc4,0xb5651d,'pferd',0xd8a07a,2.2]].forEach(q=>{const m=rfig(R,q[0],q[1],q[2],{j:q[3],h:0x3a4a5a,hr:q[4],st:q[5],haut:q[6],s:1.3,lang:q[5]!=='kurz'});
    krArm(m,'ar',1.0,.45,3.2,q[7]);krArm(m,'al',.9,.4,3.2,q[7]+1.6);sph(.2,0xf2c030,0,.6,.1,m.kopf,1.4,.7,1.4)});
  [[-2.6,-4.3,0x2f6fc0],[2.7,-4.1,0xf2d030],[-7.2,-4.2,0x9aa4ae]].forEach(q=>{box(1.1,.85,.85,q[2],q[0],.43,q[1],g,true);box(1.0,.1,.75,dk(q[2],.6),q[0],.88,q[1],g);R.kasten(q[0],q[1],1.15,.9)});
  /* Steuerpult an der Trommel, Technikerin mit Tablet */
  box(.8,1.1,.5,0xeef0ec,9.6,.55,-4.6,g);box(.7,.3,.05,0x3a5a7a,9.6,1.0,-4.33,g);R.k(9.6,-4.6,.5);(function(){const m=rfig(R,9.4,-3.6,-2.6,{j:0x9b6fd0,h:0x3a3a4a,hr:0x1b1410,haut:0xa86a42,lang:1,s:1.3});m.ar.rotation.x=-.9;box(.4,.05,.3,0x2a2a2e,0,-.8,.12,m.ar)})();
  /* Geländer für Besucher, Lehrer und Kinder schauen zu */
  for(let x=-7.6;x<=5.4;x+=2.6)if(Math.abs(x)>1){cyl(.05,1.1,0xf2c030,x,.55,.6,g)}box(13,.08,.08,0xf2c030,-1.1,1.1,.6,g);R.linie(-7.6,.6,5.4,.6,.15);
  rfig(R,-5.4,3,-.2+Math.PI,{j:0x3b6fc4,h:0x3a3a4a,hr:0x6b4626,s:1.35,arme:.7,bart:1,bartf:0x6b4626});
  [[-4,2.4,0xe0605a,0x2a1d14,'cap',0xd8a07a],[-6.8,2.2,0xffd45e,0xe8c24a,'zoepfe',0xe8b98f]].forEach(q=>rfig(R,q[0],q[1],Math.PI+.1,{j:q[2],h:0x3a3a4a,hr:q[3],st:q[4],haut:q[5],ruck:0x3b6fc4,s:1}));
  /* Ballen-Stapel vor der Halle: Papier, Plastik, Dosen, Karton */
  [[8.6,4.6],[10,4.6],[8.6,6]].forEach((p,i)=>{krBallen(R,p[0],0,p[1],[0xb8c4cc,0xf2d030,0xa8b0b8][i],[[0xffffff,0x3b8fc4],[0x4caf6a,0xe0605a,0x3b8fc4],[0xd8302a,0xe8e8e8]][i]);if(i<2)krBallen(R,p[0],.95,p[1],[0xb8c4cc,0xf2d030][i],[[0xffffff,0x3b8fc4],[0x4caf6a,0xe0605a]][i])});R.kasten(9.3,5.3,2.8,2.4);
  [[-9,5],[-10.4,5],[-9.7,6.2]].forEach((p,i)=>{krBallen(R,p[0],0,p[1],0xb8946a,[0xd8c8a0,0x8a6a4a]);if(i===0)krBallen(R,p[0],.95,p[1],0xb8946a,[0xd8c8a0])});R.kasten(-9.7,5.6,2.8,2.4);
  /* Gabelstapler fährt Ballen über den Hof */
  (function(){const s=krStapler(scene,0xb8c4cc);krRunde(R,s,2.4,4.6,4.6,1.3,.35,2)})();
  krRand(R,22,12.8,14.4,(x,z)=>z<-1||(Math.abs(x)>7.5&&z<8));solarlaterne(...R.P(-12.4,3));solarlaterne(...R.P(12.6,2));}

/* ---------- Kompostplatz mit Wurmkiste ---------- */
function krKompost(R,x,z,stufe){const g=R.g,w=4,d=3.2;
  for(let i=0;i<4;i++){box(w,.24,.1,HOLZ,x,.2+i*.32,z-d/2,g,true);[-1,1].forEach(s=>box(.1,.24,d,HOLZ,x+s*w/2,.2+i*.32,z,g,true))}
  for(let i=0;i<2;i++)box(w,.24,.1,HOLZ,x,.2+i*.32,z+d/2,g);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>box(.16,1.4,.16,HOLZD,x+p[0]*w/2,.7,z+p[1]*d/2,g));
  const F=[0x6a5a3a,0x5a4228,0x3a2a1a][stufe],hy=[.55,.45,.35][stufe];sph(1.65,F,x,hy,z,g,1.15,.55,.9);
  if(stufe===0)for(let i=0;i<16;i++){const a=i*2.4,q=((i*37)%10)/10*1.3;R.i(i%2?'sph':'box',x+Math.cos(a)*q*1.2,1.2+(1.3-q)*.3,z+Math.sin(a)*q*.8,.2,.08,.15,[0xf2862a,0x6ab84a,0xf2d030,0xd8302a,0xa8c860,0x8a5a32][i%6],a)}
  else if(stufe===1)for(let i=0;i<8;i++){const a=i*2.4,q=((i*37)%10)/10*1.2;R.i('box',x+Math.cos(a)*q,1.1+(1.2-q)*.25,z+Math.sin(a)*q*.8,.22,.05,.16,[0x6a7a3a,0x8a6a3a][i%2],a)}
  R.kasten(x,z,w+.2,d+.2)}
function ortKompostplatz(){const R=rahmen('Kompostplatz mit Wurmkiste'),g=R.g;
  R.sch(0,0,10.6,0x9a8462,.1);R.sch(0,1.5,4.4,0xa8946e,.13);for(let i=0;i<40;i++){const a=i*2.4,q=1+((i*53)%90)/10;R.i('box',Math.cos(a)*q,.14,Math.sin(a)*q,.3,.03,.12,[0x8a7050,0x6a5a3a,0xb89a6a][i%3],a)}
  /* drei Kompostkästen: frisch, halb fertig, fertige Erde */
  krKompost(R,-4.3,-6.2,0);krKompost(R,0,-6.2,1);krKompost(R,4.3,-6.2,2);
  {const f=grp(0,1.7,-6.0,g);f.rotation.x=-.5;cyl(.04,1.5,HOLZD,0,.7,0,f);box(.4,.05,.3,METALL,0,-.1,0,f)}
  for(let i=0;i<5;i++)R.i('cyl',4.3-1+i*.5,1.3,-6.2+(i%2)*.4,.04,.25,.04,0x5aa844);
  /* Wurmkiste mit Glasfenster: Erdschichten und Würmer */
  (function(){const w=grp(-6.6,0,.8,g);w.rotation.y=Math.PI/2;[[-.95,-.45],[.95,-.45],[-.95,.45],[.95,.45]].forEach(p=>box(.12,.55,.12,HOLZD,p[0],.28,p[1],w));box(2.2,.12,1.2,HOLZ,0,.6,0,w);box(2.2,1,.12,HOLZ,0,1.1,-.55,w);[-1,1].forEach(s=>box(.12,1,1.2,HOLZ,s*1.05,1.1,0,w));
    box(2.0,.85,.9,0x3a2a1a,0,1.08,-.05,w);box(2.0,.16,.02,0x6a5238,0,.82,.41,w);box(2.0,.12,.02,0x8a6a48,0,1.15,.41,w);box(2.0,.1,.02,0x4a8a3a,0,1.46,.41,w);
    for(let i=0;i<5;i++){const c=cyl(.03,.3,0xd88a8a,-.75+i*.38,.95+(i%3)*.18,.43,w);c.rotation.z=1.2+i*.4}
    [-.35,.45].forEach((x,i)=>{const r=grp(x,1.0+i*.25,.44,w);for(let k=0;k<4;k++){const c=cyl(.035,.12,0xe08a8a,k*.1-.15,0,0,r);c.rotation.z=Math.PI/2}bewegt(r,t=>{r.rotation.z=Math.sin(t*2+i)*.35;r.position.x=x+Math.sin(t*.5+i)*.15})});
    glas(2.0,.9,.04,0,1.1,.47,w);box(2.2,.1,.1,HOLZD,0,1.62,.5,w);box(2.2,.1,.1,HOLZD,0,.62,.5,w);const d=box(2.3,.08,1.3,HOLZ,0,1.75,-.6,w);d.rotation.x=-1.0;
    R.kasten(-6.6,.8,1.4,2.4)})();
  /* zwei Kinder schauen die Würmer an, eins mit Lupe; Umweltpädagogin erklärt */
  (function(){const a=rfig(R,-5.0,2.8,-2.66,{j:0xe0605a,h:0x3a3a4a,hr:0x2a1d14,st:'zoepfe',haut:0x7a4a2a,s:1});a.ar.rotation.x=-1.0;const l=grp(0,-.8,.3,a.ar);const r=new THREE.Mesh(new THREE.TorusGeometry(.17,.03,5,12),mat(0x2a2a2e));l.add(r);cyl(.15,.02,0xcfeaf5,0,0,0,l).rotation.x=Math.PI/2;
    const b=rfig(R,-4.9,-1.2,-.52,{j:0x3b8fc4,h:0x3a3a4a,hr:0xe8c24a,st:'cap',s:1});krArm(b,'ar',1.2,.3,1.5,0);
    const c=rfig(R,-6.9,3.3,Math.PI-.3,{j:GRUEND,h:0x4a4a3a,hr:0x9a9a9a,lang:1,s:1.3,hut:'hut',hutf:0xc8a060});krArm(c,'ar',1.1,.3,1.2,.5)})();
  /* Sieb mit Erdhaufen, ein Mann schaufelt */
  (function(){const s=grp(5.6,0,.8,g);[-.8,.8].forEach(x=>{const b=box(.1,1.9,.1,HOLZD,x,.9,-.2,s);b.rotation.x=-.35});const f=grp(0,1,-.15,s);f.rotation.x=-.35;box(1.8,.1,.1,HOLZD,0,.9,0,f);box(1.8,.1,.1,HOLZD,0,-.9,0,f);
    for(let i=0;i<7;i++)box(.03,1.8,.03,0x5a5e64,-.75+i*.25,0,0,f);for(let i=0;i<7;i++)box(1.6,.03,.03,0x5a5e64,0,-.75+i*.25,0,f);
    sph(1.1,0x5a4228,0,0,-1.7,s,1.2,.6,.9);sph(.8,0x3a2a1a,0,0,1.0,s,1.1,.5,.8);R.kasten(5.6,-.1,2.6,3.2)})();
  (function(){const m=rfig(R,7.8,-.9,-1.9,{j:0x6a8a4a,h:0x3a3a4a,hr:0x6b4626,haut:0xd8a07a,s:1.35,bart:1,bartf:0x6b4626});krArm(m,'ar',.9,.5,2,0);krArm(m,'al',.9,.5,2,0);
    const sp=grp(0,-.85,.1,m.ar);const st=cyl(.04,1.4,0x8a5a32,0,.3,.3,sp);st.rotation.x=1.2;box(.3,.04,.35,METALL,0,0,.95,sp)})();
  /* Schubkarren: eine steht voll Erde, ein Kind schiebt die andere mit Laub */
  schubkarre(...R.P(3.2,2.6),R.ry+2.6,0x3a2a1a);
  (function(){const q=krGeher(R,.2,-1.4,2.4,.9,.42,0,{j:0xf59e3f,h:0x3a3a4a,hr:0xb5651d,st:'pferd',haut:0xf2cfae,s:1},1);q.m.al.rotation.x=-.5;q.m.ar.rotation.x=-.5;const k=krKarre(q.w,0xc89a40);k.position.set(0,0,1.1);k.rotation.y=-Math.PI/2})();
  /* Gemüsebeete am Eingang mit Kohl, Salat, Kürbis; Gärtnerin gießt */
  [[-6.2,6.2],[6.2,6.2]].forEach((b,i)=>{box(3.8,.35,2.2,HOLZ,b[0],.18,b[1],g,true);box(3.5,.1,1.9,0x4a3220,b[0],.36,b[1],g);R.kasten(b[0],b[1],3.9,2.3);
    for(let k=0;k<6;k++){const lx=b[0]-1.2+(k%3)*1.2,lz=b[1]-.45+(k>2?.9:0),p=R.P(lx,lz);if(i===0)kohl(p[0],p[1],.9);else if(k%3===1)kuerbis(p[0],p[1],.8);else R.i('sph',lx,.55,lz,.4,.25,.4,0x8ac860)}});
  (function(){const m=rfig(R,8.6,3.6,-2.2,{j:0xb06ae0,h:0x3a3a4a,hr:0xe8c24a,lang:1,haut:0xe8b98f,s:1.3});krArm(m,'ar',.9,.25,1.3,0);const k=grp(0,-.85,.25,m.ar);cyl(.22,.4,0x4caf6a,0,0,0,k);const r=cyl(.04,.5,0x4caf6a,0,.1,.4,k);r.rotation.x=1.1})();
  /* Laubhaufen mit Rechen, Sack Erde, Gießkanne */
  sph(1.0,0xc8843a,7.4,0,-3.4,g,1.2,.6,1);for(let i=0;i<8;i++)R.i('box',7.4+Math.cos(i*.8)*.9,.45+(i%2)*.12,-3.4+Math.sin(i*.8)*.7,.25,.04,.2,[0xd8a040,0xc86a2a,0xe8c050][i%3],i);
  {const r=grp(8.8,0,-2.6,g);r.rotation.z=-.25;cyl(.035,1.8,0x8a5a32,0,.9,0,r);box(.7,.06,.06,0x5a5e64,0,1.8,0,r);for(let i=0;i<6;i++)box(.03,.16,.03,0x5a5e64,-.3+i*.12,1.72,0,r)}R.k(7.4,-3.4,1.1);
  sack(...R.P(-3.6,4.2),0x6a5238,.8);kanne(...R.P(4.0,4.0));
  /* Igel im Laub, Amsel auf dem Kasten, Schmetterlinge */
  (function(){const t=grp(-1.8,0,-3.4,g);const i=igel(t);leben(i);R.k(-1.8,-3.4,.4)})();
  {const p=R.P(4.3,-7.8);sitz(p[0],1.45,p[1],R.ry,3,1.4)}
  {const p=R.P(-4,4.4),q=R.P(5,4.6);falter(p[0],p[1],2,1.6,0,0xf2c030);falter(q[0],q[1],1.6,1.4,2,0xffffff)}
  krRand(R,20,9.6,10.6,(x,z)=>z<-8||(Math.abs(x)>4&&z>4.6&&z<7.8));}

/* ---------- Biogasanlage mit Kuhstall ---------- */
function ortBiogas(){const R=rahmen('Biogasanlage mit Kuhstall'),g=R.g;
  R.sch(0,0,15.6,0xc8bea4,.1);R.sch(-6,-8.5,5.2,0xb8b4ac,.14);R.sch(4.4,-9,4.8,0xb8b4ac,.13);
  /* zwei Fermenter mit grüner Kuppel, die Kuppel atmet */
  [[-6,-8.5,4.2,0xd8d4cc,0],[4.4,-9,3.8,0xb8946a,1]].forEach(q=>{const x=q[0],z=q[1],r=q[2];cyl(r,3,q[3],x,1.5,z,g,true);cyl(r+.08,.3,q[4]?HOLZD:0x4caf6a,x,2.6,z,g);cyl(r+.12,.2,0x9a968e,x,3,z,g);
    if(q[4])for(let i=0;i<16;i++){const a=i/16*6.283;box(.06,2.9,.1,dk(q[3],.8),x+Math.cos(a)*(r+.03),1.5,z+Math.sin(a)*(r+.03),g).rotation.y=-a}
    const k=sph(r,0x5aa04a,x,3,z,g,1,.5,1);bewegt(k,t=>{k.scale.y=r*.5*(1+Math.sin(t*.55+q[4]*2)*.07)});cyl(.5,.3,0x4a8a3a,x,3+r*.5,z,g);box(.4,.3,.12,0x3a5a7a,x,1.6,z+r+.02,g);R.k(x,z,r+.2)});
  leiterB(...R.P(-6,-4.1),R.ry,3);
  /* Rohre zwischen den Fermentern und zum Kraftwerk; gelbe Gasleitung */
  {const c=cyl(.22,2.6,0x8a949e,-.6,1.3,-8.8,g);c.rotation.z=Math.PI/2;const y=cyl(.14,3,0xf2c030,10,3.2,-8.6,g);y.rotation.z=Math.PI/2;cyl(.14,2.9,0xf2c030,8.5,1.75,-8.6,g);cyl(.14,1.3,0xf2c030,11.4,2.6,-8.6,g);{const h=cyl(.14,1.8,0xf2c030,11.4,2.0,-7.75,g);h.rotation.x=Math.PI/2}R.linie(-2,-8.8,.8,-8.8,.3);R.k(8.5,-8.6,.25);R.k(11.4,-8.6,.25)}
  /* Einfüll-Trichter für Mais und Mist */
  box(2.6,1.6,1.8,GRUEN,-.8,.8,-3.8,g,true);box(2.4,.15,1.6,0xc8b448,-.8,1.6,-3.8,g);for(let i=0;i<6;i++)R.i('sph',-1.6+(i%3)*.8,1.7,-4.2+(i>>1)*.3,.35,.15,.3,0xc8b448);{const s=cyl(.2,2.6,METALL,-2.6,1.6,-4.6,g);s.rotation.z=1.1}R.kasten(-.8,-3.8,2.7,1.9);
  /* kleines Blockheizkraftwerk: Strom und Wärme aus Biogas; Dampf, Lüfter dreht */
  (function(){const h=grp(11,0,-5.6,g);box(3.8,2.6,2.6,WEISS,0,1.3,0,h,true);box(3.82,.35,2.62,GRUEN,0,.3,0,h);box(1,1.9,.06,0x8a949e,-1,.95,1.31,h);for(let i=0;i<5;i++)box(1.1,.08,.04,0x9aa4ae,.8,1.2+i*.22,1.32,h);
    box(1.6,.5,1.6,0x9aa4ae,.6,2.85,0,h);const f=grp(.6,3.12,0,h);for(let k=0;k<3;k++){const b=box(1.3,.04,.22,DUNKEL,0,0,0,f);b.rotation.y=k*1.047}bewegt(f,t=>{f.rotation.y=t*4});
    cyl(.15,2.4,0xd8dcdc,-1.2,3.8,-.6,h);rauch(h,-1.2,5,-.6);const l=new THREE.Mesh(gSph,new THREE.MeshBasicMaterial({color:0x40e070}));l.scale.setScalar(.12);l.position.set(-.3,2.1,1.33);h.add(l);l.userData.keep=1;bewegt(l,t=>{l.material.color.setHex(Math.sin(t*2.5)>0?0x40e070:0x1a6a3a)});
    for(let i=0;i<4;i++)box(.5,.06,.06,0x8a6a3a,1.8,2.6-i*.5,1.32,h);R.kasten(11,-5.6,3.9,2.7)})();
  (function(){const m=rfig(R,8.6,-3.2,-2.4,{j:WEISS,h:0x3a4a5a,hr:0x1b1410,haut:0x7a4a2a,st:'kurz',s:1.3,hut:'muetze',hutf:0x4caf6a});m.ar.rotation.x=-1;box(.45,.05,.32,0x2a2a2e,0,-.82,.12,m.ar);krArm(m,'al',.2,.15,1,0)})();
  /* offener Kuhstall mit Solardach, Fressgitter und Kühen */
  (function(){const s=grp(-9.6,0,3.4,g);box(7.4,.12,8,0xd8c070,0,.08,0,s);box(.25,2.6,8,0xb8946a,-3.6,1.3,0,s,true);box(7.4,1.4,.2,0xb8946a,0,.7,-4,s);
    [[-3.5,-3.9],[-3.5,3.9],[3.5,-3.9],[3.5,0],[3.5,3.9]].forEach(p=>cyl(.14,p[0]<0?4.4:1.6,HOLZD,p[0],p[0]<0?2.2:.8,p[1],s,true));
    const d=box(5.2,.2,8.8,0x8a5a3a,-1.4,3.95,0,s);d.rotation.z=-.17;pvTafel(s,-1.4,4.17,0,4.6,8,0,0).rotation.z=-.17;[-4,0,4].forEach(z=>cyl(.14,3.5,HOLZD,.9,1.75,z,s,true));
    for(let i=0;i<16;i++)box(.06,1.2,.06,0xf2c030,3.5,.8,-3.6+i*.48,s);box(.08,.08,8,0xf2c030,3.5,1.4,0,s);box(.08,.08,8,0xf2c030,3.5,.25,0,s);
    for(let i=0;i<7;i++)box(.08,.08,7,0xa8784a,0,.5+((i%2)*.6),3.95,s);
    box(1.2,.35,7.6,0xa8a49a,4.2,.18,0,s);for(let i=0;i<9;i++)R.i('sph',-9.6+4.2,.45,3.4-3.4+i*.85,.5,.18,.35,0xd8c070);
    [[1.1,-2.6],[.9,-.5],[1.2,1.5]].forEach((p,i)=>{const t=grp(p[0],0,p[1],s);const k=kuhM(t);k.scale.setScalar(1.05);leben(k)});{const t=grp(1.6,0,2.9,s);const k=kuhM(t);k.scale.setScalar(.6);leben(k)}
    R.kasten(-9.6,3.4,7.6,8.2)})();
  /* Bäuerin gibt Heu, Kind und Vater schauen den Kühen zu, Katze auf dem Heu */
  (function(){const m=rfig(R,-4,1.2,-1.6,{j:0x3b6fc4,h:0x2a3a5a,hr:0xb5651d,st:'zoepfe',haut:0xe8b98f,s:1.3,hut:'kopftuch',hutf:0xe0605a});krArm(m,'ar',.8,.45,1.8,0);krArm(m,'al',.8,.45,1.8,0);
    const f=grp(0,-.8,.1,m.ar);const st=cyl(.04,1.8,0x8a5a32,0,.2,.5,f);st.rotation.x=1.3;for(let i=0;i<3;i++)box(.03,.03,.4,METALL,-.1+i*.1,.0,1.35,f);sph(.3,0xd8c070,0,.05,1.4,f,1,.5,1)})();
  rfig(R,-9.2,8.9,Math.PI,{j:0xffd45e,h:0x3a3a4a,hr:0x2a1d14,st:'pferd',haut:0xa86a42,s:1});rfig(R,-7.8,9.1,Math.PI-.3,{j:0x2fb5a8,h:0x3a3a4a,hr:0x2a1d14,haut:0xa86a42,s:1.35,arme:.6});
  (function(){const t=grp(-3.4,0,7.6,g);box(1.7,1,1,0xe8c850,0,.5,0,t,true);const k=katzeM(t,0xe0a050);k.position.y=1;leben(k);R.kasten(-3.4,7.6,1.8,1.1);for(let i=0;i<3;i++)ballen(...R.P(-5.2+i*.2,10.6+i*1.6),R.ry);})();
  /* Fahrsilo mit Maishaufen, Folie und Reifen */
  (function(){[7.2,12.2].forEach(x=>box(.4,1.6,6.6,0xc8c4bc,x,.8,4.8,g,true));box(5.4,1.6,.4,0xc8c4bc,9.7,.8,1.5,g,true);sph(2.4,0xc8b840,9.7,0,4.9,g,1,.6,1.45);box(4.4,.9,.3,0xb8a838,9.7,.45,8.2,g);
    sph(2.42,0x2f4a2f,9.7,.02,3.8,g,.95,.58,.75);for(let i=0;i<8;i++)R.i('cyl',8.7+(i%4)*.7,1.3+(i%2)*.05,2.9+(i>>2)*1.1,.32,.12,.32,0x2a2a2a);
    for(let i=0;i<6;i++)R.i('sph',8.4+(i%3)*1.2,.2,8.7+(i>>1)*.2,.3,.15,.25,0xd8c048);R.kasten(9.7,3.3,5.4,3.4);R.kasten(9.7,6.6,5.4,3.4)})();
  /* Traktor mit Güllefass fährt Runden über den Hof */
  (function(){const t=krTraktor(scene);krRunde(R,t,2.0,3.4,3.4,2.3,.26,1)})();
  /* Vorgrube mit Deckel, Rührwerk dreht */
  (function(){cyl(1.2,.6,0xb8b4ac,-4.2,.3,-2.2,g,true);cyl(1.0,.08,0x6a7078,-4.2,.62,-2.2,g);const r=grp(-4.2,.66,-2.2,g);box(1.6,.1,.12,0x4caf6a,0,.15,0,r);cyl(.15,.4,0x4caf6a,0,.2,0,r);bewegt(r,t=>{r.rotation.y=t*.9});R.k(-4.2,-2.2,1.3)})();
  krRand(R,26,13.6,15.4,(x,z)=>z<-12||(x<-5&&z>-2&&z<9)||(x>6&&z>0&&z<9)||(x>8&&z<-3));solarlaterne(...R.P(-13.6,-5));solarlaterne(...R.P(14,1.2));}

/* ---------- Papier-Werkstatt ---------- */
function ortPapierWerkstatt(){const R=rahmen('Papier-Werkstatt'),g=R.g;
  R.sch(0,0,9.6,0xd8ccb0,.1);for(let i=0;i<26;i++){const a=i*2.4,q=2+((i*53)%70)/10;R.i('box',Math.cos(a)*q,.12,Math.sin(a)*q,.5,.04,.4,0xc8bca0,a)}
  solarHaus(g,0,-5.6,8,4.2,3.4,{wand:0xf4e6cc,dach:0x4a6a8a,pv:1,tuerX:2.4});R.kasten(0,-5.6,8.2,4.4);
  /* Schöpftisch mit Wanne voll Papierbrei; zwei Kinder schöpfen mit Sieben */
  tischL(g,-1.2,-1.4,3.8,1.4,0xc8a070);R.kasten(-1.2,-1.4,3.9,1.5);
  box(1.7,.45,1.05,0x3b8fc4,-1.9,1.25,-1.4,g);const br=box(1.5,.05,.85,0xb8d0dc,-1.9,1.45,-1.4,g);bewegt(br,t=>{br.position.y=1.44+Math.sin(t*2.2)*.015});for(let i=0;i<6;i++)R.i('sph',-2.5+(i%3)*.5,1.47,-1.6+(i>>1)*.3,.1,.02,.1,0xf4f4f0);
  for(let i=0;i<6;i++)box(.75,.03,.55,[0xf4f0e8,0xf2d8e0,0xd8e8f4,0xe8f2d8,0xf4e8c8,0xf4f0e8][i],.2,1.06+i*.035,-1.4,g);box(.9,.06,.7,0x8a8a92,.2,1.04,-1.4,g);
  [[-2.5,-2.75,0xe0605a,0x2a1d14,'zoepfe',0xa86a42,0],[-1.1,-2.8,0x4caf6a,0xe8c24a,'cap',0xe8b98f,1.6]].forEach(q=>{const m=rfig(R,q[0],q[1],0,{j:q[2],h:0x3a3a4a,hr:q[3],st:q[4],haut:q[5],s:1});
    krArm(m,'ar',1.1,.35,1.6,q[6]);krArm(m,'al',1.1,.35,1.6,q[6]);const s=grp(-.22,-.8,.2,m.ar);box(.75,.05,.55,0x9a6a3a,0,0,0,s);box(.6,.02,.42,0xe8eef2,0,.03,0,s)});
  (function(){const m=rfig(R,1.5,-.7,-2.2,{j:0x9b6fd0,h:0x3a3a4a,hr:0x9a9a9a,lang:1,haut:0xf2cfae,s:1.3,schuerze:1});krArm(m,'ar',.8,.3,1.1,0)})();
  /* Spindelpresse neben der Tür: ein Mann dreht am Rad */
  (function(){const p=grp(5.4,0,-2.2,g);[-.6,.6].forEach(x=>box(.2,2.2,.2,HOLZD,x,1.1,0,p));box(1.5,.25,.6,HOLZD,0,2.2,0,p);box(1.3,.5,.6,HOLZ,0,.25,0,p);box(1.0,.3,.5,0xf4f0e8,0,.65,0,p);
    const r=grp(0,2.6,0,p);cyl(.07,.8,METALL,0,-.25,0,r);for(let k=0;k<4;k++){const b=box(1.1,.06,.06,0x6a4220,0,.15,0,r);b.rotation.y=k*.785}box(.9,.12,.45,HOLZD,0,-.85,0,r);bewegt(r,t=>{r.rotation.y=t*.7;r.position.y=2.6+Math.sin(t*.35)*.08});R.kasten(5.4,-2.2,1.6,.8);
    const m=rfig(R,6.9,-1.2,-2.1,{j:0x2fb5a8,h:0x3a3a4a,hr:0x2a1d14,haut:0x7a4a2a,s:1.35,bart:1,bartf:0x2a1d14});krArm(m,'ar',1.6,.3,1.4,0)})();
  /* Trockenleinen: frische Blätter wehen im Wind; Frau hängt Blätter auf */
  [1.0,3.0].forEach((z,j)=>{[-8.2,-3.8].forEach(x=>{cyl(.07,2.3,HOLZD,x,1.15,z,g,true);R.k(x,z,.2)});const l=cyl(.02,4.4,0xe8e4d8,-6,2.15,z,g);l.rotation.z=Math.PI/2;R.linie(-8.2,z,-3.8,z,.25);
    [0,1].forEach(h=>{const s=grp(-6,2.13,z,g);for(let i=h;i<5;i+=2){box(.62,.55,.02,[0xf4f0e8,0xf2d8e0,0xd8e8f4,0xe8f2d8,0xf4e8c8][(i+j)%5],-1.6+i*.85,-.3,0,s);box(.05,.12,.05,0xe0605a,-1.6+i*.85,-.03,0,s)}bewegt(s,t=>{s.rotation.x=Math.sin(t*1.7+h*1.9+j)*.3})})});
  (function(){const m=rfig(R,-6,2.05,Math.PI*.95,{j:0xf59e3f,h:0x3a3a4a,hr:0xe8c24a,st:'pferd',lang:1,haut:0xe8b98f,s:1.25});krArm(m,'ar',2.5,.25,1.5,0);box(.55,.5,.02,0xd8e8f4,0,-.9,.05,m.ar)})();
  /* Stapel Altpapier, Kiste mit Schnipseln, Eimer mit Brei */
  for(let k=0;k<3;k++)for(let i=0;i<5+k;i++){box(1.0,.16,.75,i%2?0xe8e4dc:0xc8c4bc,5.4+k*.2,.09+i*.17,1.2+k*1.0,g)}R.kasten(5.5,2.2,1.3,3);
  for(let i=0;i<4;i++)R.i('box',5.4,.6+i*.34,.84+(i%2)*.75,1.0,.02,.03,0x8a6a4a);
  box(1.1,.6,.8,0xc8a070,7.2,.3,3.2,g,true);for(let i=0;i<10;i++)R.i('box',6.9+(i%5)*.15,.64,3.0+(i>>1)%3*.18,.18,.03,.12,[0xffffff,0xf2d8e0,0xd8e8f4,0xe8e4dc][i%4],i);R.kasten(7.2,3.2,1.2,.9);
  (function(){const p=R.P(-4.4,-.8);eimer(p[0],p[1],0x3b8fc4,0xe8eef2)})();
  /* Kind bringt Zeitungen; Lastenrad mit Altpapier */
  (function(){const q=krGeher(R,4.0,4.6,1.4,.8,.55,2,{j:0xb06ae0,h:0x3a3a4a,hr:0x6b4626,haut:0xd8a07a,s:1});q.m.al.rotation.x=-1.2;q.m.ar.rotation.x=-1.2;for(let i=0;i<4;i++)box(.7,.1,.5,i%2?0xe8e4dc:0xc8c4bc,0,1.2+i*.1,.65,q.m.g)})();
  (function(){const r=lastenrad(g,0x3b8fc4,'kisten',1.1);r.position.set(-6.6,0,5.6);r.rotation.y=.4;R.k(-6.6,5.6,1.2)})();
  /* Blumen und Büsche am Rand */
  krRand(R,18,8.4,9.6,(x,z)=>z<-7||(x<-3&&z>-1&&z<4.5));solarlaterne(...R.P(8.6,-1.4));}

/* ---------- Kleidertausch-Pavillon ---------- */
/* Kleiderständer mit bunten Kleidern; par = Gruppe, dy = Bodenhöhe */
function krStaender(R,par,dy,x0,z0,x1,z1){const L=Math.hypot(x1-x0,z1-z0),ux=(x1-x0)/L,uz=(z1-z0)/L,w=-Math.atan2(uz,ux);[[x0,z0],[x1,z1]].forEach(p=>{cyl(.05,1.9,METALL,p[0],.95,p[1],par);box(.08,.06,.7,METALL,p[0],.04,p[1],par).rotation.y=w});
  const s=cyl(.035,L,METALL,(x0+x1)/2,1.9,(z0+z1)/2,par);s.rotation.order='YZX';s.rotation.y=w;s.rotation.z=Math.PI/2;const n=Math.floor(L/.3);
  for(let i=1;i<n;i++){const x=x0+ux*i*.3,z=z0+uz*i*.3,c=[0xe0605a,0x3b8fc4,0xf2c030,0x4caf6a,0xb06ae0,0xf47ab0,0x2fb5a8,0xf4f2ec,0x2a3a5a][(i*5+Math.round(Math.abs(x0)*3))%9],lang=i%3===0;
    R.i('box',x,dy+(lang?1.32:1.45),z,.12,lang?1.0:.75,.6,c,w);R.i('box',x,dy+1.84,z,.03,.12,.03,0x4a4a50)}R.kasten((x0+x1)/2,(z0+z1)/2,Math.abs(x1-x0)+.7,Math.abs(z1-z0)+.7)}
function ortKleidertausch(){const R=rahmen('Kleidertausch-Pavillon'),g=R.g;
  R.sch(0,0,8.6,0xd8ccb0,.1);
  /* runder Holzpavillon: Holzboden, acht Pfosten, Achteck-Dach, Wimpel; vorn offen */
  const cz=-1.4;R.sch(0,cz,4.9,0xb8946a,.22);const gi=grp(0,.2,0,g);
  for(let k=0;k<8;k++){const a=Math.PI/2+Math.PI/8+k*Math.PI/4,x=Math.cos(a)*4.6,z=cz+Math.sin(a)*4.6;cyl(.16,3.55,HOLZD,x,1.78,z,g,true);R.k(x,z,.25);
    const a2=a+Math.PI/4,x2=Math.cos(a2)*4.6,z2=cz+Math.sin(a2)*4.6,w=-Math.atan2(z2-z,x2-x),b=box(3.6,.3,.2,HOLZ,(x+x2)/2,3.45,(z+z2)/2,g);b.rotation.y=w;
    for(let i=0;i<5;i++){const f=(i+.5)/5;R.i('box',x+(x2-x)*f,3.13-Math.sin(f*Math.PI)*.22,z+(z2-z)*f,.26,.3,.03,BLF[(i+k)%6],w)}}
  {const d=mesh(KR_G8,0xc8703a,0,4.45,cz,5.4,1.8,5.4,g,true);d.rotation.y=Math.PI/8;cyl(.4,.5,HOLZ,0,5.4,cz,g);mesh(KR_G8,0x4caf6a,0,5.95,cz,.6,.6,.6,g).rotation.y=Math.PI/8;
    [-1,1].forEach(sx=>{const px=sx*5.6,pz=6.6,ax=sx*1.76,az=2.85;cyl(.06,3.7,0xf4f2ec,px,1.85,pz,g,true);R.k(px,pz,.2);const L=Math.hypot(px-ax,pz-az),w=-Math.atan2(pz-az,px-ax),c=cyl(.015,L,0xf4f2ec,(px+ax)/2,3.55,(pz+az)/2,g);c.rotation.order='YZX';c.rotation.y=w;c.rotation.z=Math.PI/2;
      for(let i=0;i<7;i++){const f=(i+.5)/7;R.i('box',ax+(px-ax)*f,3.38-Math.sin(f*Math.PI)*.15,az+(pz-az)*f,.26,.3,.03,BLF[(i+(sx>0?2:0))%6],w)}})}
  /* Kleiderständer: zwei drinnen, einer draußen */
  krStaender(R,gi,.2,-3.0,-4.0,.4,-4.0);krStaender(R,gi,.2,-3.4,-2.4,-3.4,.4);krStaender(R,g,0,6.0,.0,6.0,2.8);
  /* Spiegel; ein Mann probiert eine Jacke an und dreht sich */
  (function(){const s=grp(3.2,0,-.5,gi);s.rotation.y=-Math.PI/2;box(1,2.1,.12,HOLZ,0,1.2,0,s);box(.8,1.85,.04,0xd8eef6,0,1.2,.07,s);[-.4,.4].forEach(x=>box(.08,.1,.6,HOLZD,x,.05,0,s));R.k(3.2,-.5,.6);
    const m=mfig(1.9,-.4,Math.PI/2,{j:0xd8302a,h:0x2a3a5a,hr:0x2a1d14,haut:0xa86a42,s:1.3,hut:'hut',hutf:0xf2c030},gi);R.k(1.9,-.4,.6);bewegt(m.g,t=>{m.g.rotation.y=Math.PI/2+Math.sin(t*.8)*.45});m.al.rotation.x=-.3;m.ar.rotation.x=-.3})();
  /* Tauschkiste mit gefalteten Sachen, ein Kind wühlt darin */
  (function(){box(1.4,.6,.9,HOLZ,-1.0,.3,.4,gi,true);for(let i=0;i<6;i++)box(.4,.1+(i%2)*.04,.35,[0xe0605a,0x3b8fc4,0xf2c030,0x4caf6a,0xb06ae0,0xf47ab0][i],-1.4+(i%3)*.4,.66+(i>2?.08:0),.2+(i>2?.4:0),gi);R.kasten(-1,.4,1.5,1);
    const m=mfig(-1.0,1.6,Math.PI,{j:0x2fb5a8,h:0x3a3a4a,hr:0xe8c24a,st:'zoepfe',haut:0xf2cfae,s:1},gi);R.k(-1,1.6,.5);krArm(m,'ar',1.3,.4,2,0);krArm(m,'al',1.1,.3,2,1)})();
  /* Nähtisch mit Nähmaschine, die Näherin flickt eine Hose */
  (function(){tischL(gi,1.6,-3.2,1.6,.8,0xc8a070);R.kasten(1.6,-3.2,1.7,.9);const n=grp(1.6,1.01,-3.2,gi);box(.7,.12,.35,WEISS,0,.06,0,n);box(.15,.4,.3,WEISS,-.25,.3,0,n);box(.6,.14,.3,WEISS,.05,.5,0,n);box(.2,.25,.25,WEISS,.3,.4,0,n);cyl(.12,.05,0x4caf6a,-.4,.4,0,n).rotation.x=Math.PI/2;
    const na=box(.03,.18,.03,METALL,.3,.22,0,n);bewegt(na,t=>{na.position.y=.22+Math.sin(t*18)*.04});box(.6,.02,.5,0x3b6fc4,.15,.13,.1,n);
    hocker(gi,1.6,-4.1,.6);const m=mfig(1.6,-4.1,0,{j:0xf47ab0,h:0x3a3a4a,hr:0x9a9a9a,lang:1,haut:0xd8a07a,s:1.3,sitzt:1},gi);R.k(1.6,-4.1,.6);krArm(m,'ar',1.25,.08,3,0);krArm(m,'al',1.2,.08,3,1.2)})();
  /* Umkleide mit Vorhang, der sich bewegt */
  (function(){const u=grp(-6.2,0,.6,g);[[-.7,-.7],[.7,-.7],[-.7,.7],[.7,.7]].forEach(p=>cyl(.05,2.3,HOLZD,p[0],1.15,p[1],u));box(1.5,.06,1.5,HOLZD,0,2.3,0,u);box(1.4,2.0,.04,0xf2c030,0,1.25,-.7,u);box(.04,2.0,1.4,0xf2c030,-.7,1.25,0,u);
    const v=grp(.7,2.25,0,u);box(.04,2.0,1.4,0xe0605a,0,-1.0,0,v);bewegt(v,t=>{v.rotation.z=Math.sin(t*1.1)*.12});R.kasten(-6.2,.6,1.6,1.6)})();
  /* Frau sucht am Ständer draußen; Mann bringt eine Tasche voller Kleider */
  (function(){const m=rfig(R,5.0,1.4,Math.PI/2,{j:0x4caf6a,h:0x3a3a4a,hr:0x1b1410,haut:0x7a4a2a,st:'pferd',lang:1,s:1.3});krArm(m,'ar',1.4,.25,1.2,0)})();
  (function(){const q=krGeher(R,-4.6,4.9,1.2,.7,.5,0,{j:0x3b8fc4,h:0x3a3a4a,hr:0xb5651d,haut:0xe8b98f,s:1.3});q.m.ar.rotation.x=-.2;sph(.4,0xf2d8a0,.55,.85,0,q.m.g,.9,1,.7)})();
  /* Tisch mit Mützen und Tüchern draußen, eine Frau sucht aus */
  (function(){tischL(g,5.4,-5.0,1.6,.8,0xf2eadc);R.kasten(5.4,-5,1.7,.9);for(let i=0;i<3;i++){cyl(.22,.18,[0xe0605a,0x3b8fc4,0xf2c030][i],4.9+i*.5,1.1,-5.15,g);sph(.08,0xffffff,4.9+i*.5,1.24,-5.15,g)}box(.9,.04,.3,0xb06ae0,5.2,1.03,-4.75,g);box(.8,.04,.3,0x2fb5a8,5.6,1.07,-4.7,g);
    const m=rfig(R,5.6,-6.1,-.3,{j:0xe0605a,h:0x3a3a4a,hr:0x9a9a9a,haut:0xf2cfae,lang:1,s:1.3});krArm(m,'al',.9,.25,1.4,0)})();
  /* Schuhregal mit getauschten Schuhen */
  (function(){const r=grp(-7.2,0,3.4,g);r.rotation.y=Math.PI/2;box(1.6,1.1,.5,HOLZ,0,.55,-.05,r);[.3,.75].forEach((y,j)=>{box(1.5,.05,.45,0xc8a070,0,y,0,r);for(let i=0;i<3;i++)schuhPaar(r,-.5+i*.5,y+.03,.0,[0xe0605a,0x3b8fc4,0x2a2a2a,0xf2c030,0x4caf6a,0xf4f2ec][i+j*3],Math.PI/2)});R.kasten(-7.2,3.4,.7,1.7)})();
  /* Rand: Büsche, Blumen, Bank */
  bankW(...R.P(-5.8,-4.8),R.ry+.7);krRand(R,18,7.6,8.6,(x,z)=>(x>4.6&&z>-1&&z<4)||(x<-4.8&&z>-1&&z<4.6)||(Math.abs(x)>4.4&&z>5)||(x>3.6&&z<-3.4));solarlaterne(...R.P(7.4,-3.6));}

function etappeKreislauf(){ortWertstoffhof();ortSortierhalle();ortKompostplatz();ortBiogas();ortPapierWerkstatt();ortKleidertausch()}
/* ---------- Teil 30-wasser.js ---------- */
/* ==================== Gebiet Wasser (Kürzel wa): Strom aus Wasser, sauberes Wasser, Natur am Fluss ==================== */
/* 7 Orte: Wasserkraftwerk mit Wehr, Fischtreppe, Kläranlage, Wasserwerk mit Wasserturm, Naturbach mit Biberdamm, Regenwasser-Garten mit Zisterne, Speicherbecken am Hang */
const WA_KEGEL=new THREE.ConeGeometry(1,1,24),WA_KUGEL=new THREE.SphereGeometry(1,20,12);
const WA_HAUT=[0xe8b98f,0xc68a5e,0x8d5a3b,0xf2cfae,0xa86f48],WA_BETON=0xd6d2c8,WA_STEIN=0x9a948a,WA_ZIEGEL=0xb5523a,WA_WASSER=0x3f93b8,WA_HELL=0x6ec0ea,WA_SCHAUM=0xf4fbff,WA_ROHR=0x3b6fa8,WA_ROT=0xd8302a;
/* Unterrahmen in einem Ort (eigene Lage und Drehung); P() rechnet in Ortskoordinaten, W() in Weltkoordinaten um */
function waRahmen(R,x,z,rot){rot=rot||0;const g=grp(x,0,z,R.g);g.rotation.y=rot;const c=Math.cos(rot),s=Math.sin(rot),P=(a,b)=>[x+a*c+b*s,z-a*s+b*c];
  return{g,P,k:(a,b,r)=>{const p=P(a,b);R.k(p[0],p[1],r)},kasten:(a,b,w,d,r2)=>{const p=P(a,b);R.kasten(p[0],p[1],w,d,(r2||0)+rot)},
    linie:(a,b,a2,b2,r)=>{const p=P(a,b),q=P(a2,b2);R.linie(p[0],p[1],q[0],q[1],r)},i:(k,a,y,b,sx,sy,sz,col,ry)=>{const p=P(a,b);R.i(k,p[0],y,p[1],sx,sy,sz,col,(ry||0)+rot)},
    W:(a,b)=>{const p=P(a,b);return R.P(p[0],p[1])}}}
/* Person in einem Rahmen S (R oder waRahmen); i wählt Jacke, Haar, Frisur, Hautton; mit Hindernis (außer o.frei) */
function waFig(S,x,z,rot,i,o){o=Object.assign({j:JKF[i%8],h:[0x3a3a4a,0x4a4a5a,0x2a3a5a][i%3],hr:HRF[(i*5)%6],st:STF[i%4],haut:WA_HAUT[i%5],s:1.3},o||{});const m=mfig(x,z,rot,o,S.g);if(!o.frei)S.k(x,z,.5*o.s);return m}
/* Rohr von Punkt a nach Punkt b */
function waRohr(par,x1,y1,z1,x2,y2,z2,r,col){const dx=x2-x1,dy=y2-y1,dz=z2-z1,L=Math.hypot(dx,dy,dz)||1,c=cyl(r,L,col,(x1+x2)/2,(y1+y2)/2,(z1+z2)/2,par,true);c.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),new THREE.Vector3(dx/L,dy/L,dz/L));return c}
/* Geländer: Pfosten und zwei Holme */
function waGel(par,x1,z1,x2,z2,y,h,col){col=col||0xe8eaec;const L=Math.hypot(x2-x1,z2-z1),n=Math.max(1,Math.round(L/1.3)),th=Math.atan2(-(z2-z1),x2-x1);for(let i=0;i<=n;i++){const t=i/n;cyl(.05,h,col,x1+(x2-x1)*t,y+h/2,z1+(z2-z1)*t,par)}[h,h*.5].forEach(hh=>{const b=box(L,.06,.06,col,(x1+x2)/2,y+hh,(z1+z2)/2,par);b.rotation.y=th})}
/* Bank (Sitzfläche schaut nach +z des Rahmens) */
function waBank(S,x,z,rot,col){const b=grp(x,0,z,S.g);b.rotation.y=rot||0;col=col||HOLZ;box(2.2,.14,.6,col,0,.55,0,b,true);box(2.2,.5,.08,col,0,.95,-.28,b);[-.95,.95].forEach(q=>{box(.12,.55,.5,HOLZD,q,.27,0,b);box(.12,.6,.08,HOLZD,q,.85,-.28,b)});S.k(x,z,1.1);return b}
/* Ring als Torus (z. B. Beckenrand, Rettungsring, Handrad) */
function waRing(par,r,t,col,x,y,z,flach){const m=new THREE.Mesh(new THREE.TorusGeometry(r,t,6,Math.max(12,Math.round(r*8))),mat(col));m.position.set(x,y,z);if(flach)m.rotation.x=Math.PI/2;par.add(m);return m}
/* fließender Schaum: weiße Streifen wandern in +z (Länge len, Breite w); neig kippt die Fläche (Wasser über das Wehr) */
function waStrom(par,x,y,z,w,len,n,v,neig,col){const g=grp(x,y,z,par);g.rotation.x=neig||0;const geo=gBox.clone();geo.boundingSphere=new THREE.Sphere(new THREE.Vector3(0,0,len/2),len/2+w/2+1);
  const im=new THREE.InstancedMesh(geo,new THREE.MeshBasicMaterial({color:col||WA_SCHAUM}),n);g.add(im);const M=new THREE.Matrix4(),P=new THREE.Vector3(),Q=new THREE.Quaternion(),S=new THREE.Vector3(),d=[];
  for(let i=0;i<n;i++)d.push([(nr()-.5)*w*.85,nr(),.4+nr()*.6]);
  const fn=t=>{for(let i=0;i<n;i++){const q=d[i],f=(q[1]+t*v/len)%1;P.set(q[0],.03,f*len);S.set(q[2]*w/n*3,.03,.18+.45*(1-f));M.compose(P,Q,S);im.setMatrixAt(i,M)}im.instanceMatrix.needsUpdate=true};fn(0);bewegt(im,fn);return g}
/* Bläschen oder Gischt: kleine Kugeln steigen an den Punkten P [x,y,z,Streuradius] auf */
function waSprudel(par,P,n,col,hoch,v,gr){let cx=0,cy=0,cz=0;P.forEach(p=>{cx+=p[0]/P.length;cy+=p[1]/P.length;cz+=p[2]/P.length});let rr=1;P.forEach(p=>{rr=Math.max(rr,Math.hypot(p[0]-cx,p[2]-cz)+p[3])});
  const geo=gSph.clone();geo.boundingSphere=new THREE.Sphere(new THREE.Vector3(cx,cy,cz),rr+hoch+1);const im=new THREE.InstancedMesh(geo,new THREE.MeshBasicMaterial({color:col||WA_SCHAUM}),P.length*n);par.add(im);
  const d=[];P.forEach(p=>{for(let i=0;i<n;i++){const a=nr()*6.283,q=Math.sqrt(nr())*p[3];d.push([p[0]+Math.cos(a)*q,p[1],p[2]+Math.sin(a)*q,nr()])}});const M=new THREE.Matrix4(),Q=new THREE.Quaternion(),V=new THREE.Vector3(),S=new THREE.Vector3();gr=gr||.1;
  const fn=t=>{d.forEach((q,i)=>{const f=(q[3]+t*v)%1,s=gr*(f<.75?1:(1-f)*4);V.set(q[0],q[1]+f*hoch,q[2]);S.set(s,s,s);M.compose(V,Q,S);im.setMatrixAt(i,M)});im.instanceMatrix.needsUpdate=true};fn(0);bewegt(im,fn);return im}
/* Wasserstrahl aus Tropfen von a nach b (Bogenhöhe hoch) */
function waStrahl(par,a,b,hoch,n,v,col,gr){const geo=gSph.clone();geo.boundingSphere=new THREE.Sphere(new THREE.Vector3((a[0]+b[0])/2,(a[1]+b[1])/2+hoch/2,(a[2]+b[2])/2),Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2])/2+hoch+1);
  const im=new THREE.InstancedMesh(geo,new THREE.MeshBasicMaterial({color:col||0xbfe6f8}),n);par.add(im);const M=new THREE.Matrix4(),Q=new THREE.Quaternion(),V=new THREE.Vector3(),S=new THREE.Vector3();gr=gr||.07;
  const fn=t=>{for(let i=0;i<n;i++){const u=(i/n+t*v)%1;V.set(a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u+Math.sin(u*Math.PI)*hoch,a[2]+(b[2]-a[2])*u);S.set(gr,gr*1.3,gr);M.compose(V,Q,S);im.setMatrixAt(i,M)}im.instanceMatrix.needsUpdate=true};fn(0);bewegt(im,fn);return im}
/* Dinge in der Hand oder am Kopf einer Figur */
function waLupe(m){m.ar.rotation.x=-1.1;const h=grp(0,-.82,.12,m.ar);waRing(h,.17,.035,0x2a2a2e,0,0,.05,false);const gl=new THREE.Mesh(gSph,new THREE.MeshBasicMaterial({color:0xcfeaf5}));gl.scale.set(.15,.15,.02);gl.position.z=.05;h.add(gl);cyl(.03,.3,0xa8743f,0,-.25,.05,h)}
function waKamera(m){box(.42,.28,.2,DUNKEL,0,-.02,.6,m.kopf);cyl(.09,.12,0x5a5e66,0,-.02,.74,m.kopf).rotation.x=Math.PI/2;m.al.rotation.x=-2.2;m.ar.rotation.x=-2.2;m.al.rotation.z=-.35;m.ar.rotation.z=.35}
function waBlatt(m,col){m.ar.rotation.x=-.9;box(.36,.46,.04,col||0xf2f0e6,0,-.82,.16,m.ar)}
function waFernglas(m){fernglasM(m);m.al.rotation.x=-2.3;m.ar.rotation.x=-2.3;m.al.rotation.z=-.3;m.ar.rotation.z=.3}
/* Schaf und Lamm (gleich wie in anderen Welten gebaut, eigener Name) */
function waSchaf0(par,lamm){const s=lamm?.55:1,h=.78*s+.22,bl=.78*s+.1,bh=.5*s+.1,bw=.46*s+.06;return vier(par,{f:0xf3ecdc,w:0xf3ecdc,d:0x2a2a2a,lf:0x2a2a2a,hf:0x2a2a2a,sc:0x3a3a3a,nf:0x2a2a2a,h:h,bl:bl,bh:bh,bw:bw,lr:.06,na:.5,nl:.36*s+.08,nr:.12,hr:.17*s+.03,hl:1.5,ht:.35,gr:.9,oh:1.4,ef:0x2a2a2a,tr:.1,tl:1.1,
  x:(g)=>{for(let i=0;i<6;i++)sph(.36*s+.06,0xf3ecdc,Math.cos(i*2.1)*bl*.55,h+Math.sin(i*1.3)*bh*.3,Math.sin(i*2.1)*bw*.6,g);sph(.26*s+.04,0xf3ecdc,bl*.55,h+bh*.55,0,g)}})}
const waSchaf=automerge(p=>waSchaf0(p,false)),waLamm=automerge(p=>waSchaf0(p,true));
/* Pflanzen streuen: n Stellen im Ring r0..r1 des Orts, nur auf freiem Land (kein Wasser, kein Weg, kein Hindernis, nicht im Eingang) */
function waStreu(R,n,r0,r1,fn,ab){ab=ab||1.2;let k=0,t=0;while(k<n&&t++<n*12){const a=nr()*6.283,q=r0+(r1-r0)*Math.sqrt(nr()),lx=Math.cos(a)*q,lz=Math.sin(a)*q;if(Math.abs(lx)<3&&lz>R.r*.3)continue;
  const p=R.P(lx,lz);if(imSee(p[0],p[1],1.4)||wegAbstand(p[0],p[1])<ab)continue;const h=hindernisse(p[0],p[1]);if(Math.hypot(h[0]-p[0],h[1]-p[1])>.01)continue;fn(p[0],p[1],k++)}}
function waGruen(R,nb,nf,r0,r1){waStreu(R,nb,r0,r1,(x,z,i)=>{busch(x,z,.75+nr()*.45,[0x3f8a3a,0x2f7a34,0x4a8a3a][i%3]);blumeI(x+.9,z+.3,i%6)});waStreu(R,nf,r0-1,r1,(x,z,i)=>{if(i%4)blumeI(x,z,(i>>2)%6);else gras(x,z,.6+nr()*.4)},.6)}

/* ---------- 1. Wasserkraftwerk mit Wehr ---------- */
function ortWasserkraftwerk(){const R=rahmen('Wasserkraftwerk mit Wehr'),g=R.g;
  /* Rahmen W am Fluss: x quer zum Fluss (+x = Ufer am Ort), z flussabwärts; Fluss liegt bei |x|<5.5 */
  const W=waRahmen(R,10.5,-4,-2.484),w=W.g;
  box(9.4,.1,23,0xd8ccb0,11.2,.05,-.5,w).receiveShadow=true;for(let i=0;i<30;i++)W.i('box',7+nr()*8.6,.11,-11.5+nr()*22,.5,.03,.4,0xc4b898,nr()*3);
  /* Stau oberhalb des Wehrs: höheres Wasser zwischen Ufermauern, Rampe zum Fluss */
  box(11.4,.12,7,WA_WASSER,0,.92,-4.3,w);box(7,.02,4.6,WA_HELL,-1.2,.99,-4.8,w);const ra=box(11.4,.12,4.1,WA_WASSER,0,.5,-9.8,w);ra.rotation.x=-.2;
  [-1,1].forEach(s=>box(.5,1.15,11.8,WA_STEIN,s*5.95,.57,-6,w,true));for(let i=0;i<12;i++)W.i('box',5.95,1.18,-11.5+i*1,.55,.08,.9,0xb8b2a8);
  /* Wehrkrone, Wasser fällt darüber, Schaum im Tosbecken */
  box(9.0,.95,1.4,WA_BETON,-1.7,.47,0,w,true);box(8.8,.04,1.4,WA_HELL,-1.7,.97,0,w);
  const ue=box(8.8,.08,1.9,WA_HELL,-1.7,.55,1.45,w);ue.rotation.x=.46;
  waStrom(w,-1.7,.97,.62,8.4,1.9,16,1.6,.46);box(8.6,.1,.7,WA_SCHAUM,-1.7,.13,2.5,w);waStrom(w,-1.7,.15,2.7,8.6,4.5,20,1.2,0);
  /* Pfeiler, Wehrtafeln (eine fährt langsam auf und ab), Wehrsteg mit Geländer */
  [-6.3,0].forEach(x=>box(.8,2.7,2.4,WA_BETON,x,1.35,0,w,true));
  box(5.4,.9,.18,WA_ROHR,-3.15,2.0,-.55,w);(function(){const t=grp(1.6,1.9,-.55,w);box(2.3,.9,.18,WA_ROHR,0,0,0,t);box(2.3,.12,.2,0xf2c030,0,.5,0,t);bewegt(t,tt=>{t.position.y=1.85+Math.sin(tt*.35)*.3})})();
  box(9.4,.16,1.3,0x8a9098,-1.9,2.78,0,w,true);[-.62,.62].forEach(z=>waGel(w,-6.6,z,2.8,z,2.86,.95,WEISS));
  /* Turbinenhaus aus Backstein mit großem Fenster: drinnen dreht der Generator */
  (function(){const h=grp(6.5,0,0,w);
    box(7.8,.9,6.8,WA_BETON,0,.45,0,h,true);box(6.9,.06,6,0xc8c4bc,0,.93,0,h);
    box(.35,3.6,6.4,WA_ZIEGEL,-3.53,2.7,0,h,true);[-1,1].forEach(s=>box(7.4,3.6,.35,WA_ZIEGEL,0,2.7,s*3.03,h,true));
    box(.35,.6,6.4,WA_ZIEGEL,3.53,1.2,0,h,true);box(.35,.9,6.4,WA_ZIEGEL,3.53,4.05,0,h);[-1,1].forEach(s=>box(.35,2.1,1.0,WA_ZIEGEL,3.53,2.55,s*2.7,h));
    glas(.05,2.1,4.4,3.56,2.55,0,h);box(.14,2.1,.12,WEISS,3.72,2.55,0,h);[1.5,3.6].forEach(y=>box(.16,.12,4.6,WEISS,3.74,y,0,h));
    /* Zierbänder und Fenster an den Seiten, Tür mit Stufen */
    [1.5,3.6].forEach(y=>[-1,1].forEach(s=>box(7.5,.1,.08,0xe8dcc8,0,y,s*3.23,h)));
    [-2.4,-.6].forEach(x=>[-1,1].forEach(s=>{box(.95,1.5,.06,FENSTER,x,2.6,s*3.22,h);box(1.05,.1,.12,WEISS,x,1.82,s*3.25,h)}));
    box(1.1,2.2,.08,GRUEND,2.4,2.0,-3.24,h);box(1.6,.3,.7,WA_BETON,2.4,.75,-3.6,h);box(1.6,.3,.5,WA_BETON,2.4,.45,-3.95,h);
    box(7.9,.3,6.9,WEISS,0,4.6,0,h);box(7.6,.12,6.6,0x5a5e66,0,4.8,0,h);pvTafel(h,0,5.15,0,6.2,5,.18,0);
    /* Rechen vor dem Einlauf (oben) und Auslauf mit Schaum (unten) */
    for(let i=0;i<6;i++)box(.06,1.4,.06,DUNKEL,-3.4+i*.46,1.55,-3.45,h);box(2.6,.08,.08,DUNKEL,-2.25,2.2,-3.45,h);
    box(2.2,.7,.1,0x1e2a34,-2.2,.5,3.42,h);
    /* drinnen: Spirale, Generator, drehender Läufer, Steuerpult, Technikerin */
    const ge=grp(.4,.96,0,h);cyl(1.45,.6,WA_ROHR,0,.3,0,ge);cyl(1.1,1.0,GRUEN,0,1.1,0,ge);cyl(1.15,.12,WEISS,0,1.62,0,ge);waRohr(h,-3.4,1.25,0,-.6,1.25,0,.5,WA_ROHR);
    const ro=grp(0,1.76,0,ge);cyl(.95,.16,0xf2c030,0,0,0,ro);for(let k=0;k<4;k++)box(1.8,.08,.16,DUNKEL,0,.1,0,ro).rotation.y=k*Math.PI/4;box(.3,.22,.3,WA_ROT,.72,.15,0,ro);bewegt(ro,t=>{ro.rotation.y=t*2.2});
    box(1.0,1.0,.6,0xe8eaec,2.4,1.45,2.2,h);const sc=birne(h,2.4,2.0,1.95);bewegt(sc,t=>{sc.material.color.setHex(Math.sin(t*2.4)>0?0x40e070:0x2a8a5a)});
    const l=new THREE.Mesh(gSph,new THREE.MeshBasicMaterial({color:0xfff2c0}));l.scale.set(.5,.12,.5);l.position.set(.4,4.35,0);h.add(l);
    const tm=mfig(2.2,-1.4,-Math.PI/2-.4,{j:0xf2c030,h:0x3a3a4a,hr:0x2a1d14,st:'pferd',haut:WA_HAUT[1],s:1.25,y:.96},h);waBlatt(tm,0x2a2e36);armSchwung(tm,'al',.4,.5,1.4,0);
    W.kasten(6.5,0,7.8,6.8)})();
  waStrom(w,4.3,.15,3.55,2.0,4.5,8,1.6,0);
  /* Aussichtsplattform am Ufer unterhalb des Wehrs, Führung mit Kindern */
  (function(){const p=grp(8.6,0,6.8,w);box(4.4,.14,5.4,HOLZ,0,.2,0,p,true);for(let i=0;i<7;i++)box(4.4,.02,.06,HOLZD,0,.28,-2.4+i*.8,p);
    waGel(p,-2.2,-2.7,-2.2,2.7,.27,1.0,HOLZD);waGel(p,-2.2,2.7,2.2,2.7,.27,1.0,HOLZD);W.linie(6.4,4.1,6.4,9.5,.12);W.linie(6.4,9.5,10.8,9.5,.12)})();
  const fu=waFig(W,10.2,6.0,-Math.PI/2-.3,1,{j:GRUEN,h:0x3a3a4a,hr:0x2a1d14,st:'pferd',lang:1,haut:WA_HAUT[2],y:.27});armSchwung(fu,'al',1.5,.25,1.1,0);
  [[7.3,5.0,0],[7.2,6.6,1],[7.4,8.1,2],[8.8,8.7,3]].forEach(q=>{const m=waFig(W,q[0],q[1],-Math.PI/2+(q[2]-1.5)*.15,q[2]+2,{s:1,ruck:q[2]%2?0x3b6fc4:0xe0a030,y:.27});if(q[2]===0)waFernglas(m);if(q[2]===2)armSchwung(m,'ar',2.6,.4,5,0)});
  /* vor dem großen Fenster: Vater mit zwei Kindern schaut auf den Generator */
  waFig(W,11.8,-1.0,-Math.PI/2,6,{lang:0});[[11.2,.6],[11.3,1.9]].forEach((q,i)=>{const m=waFig(W,q[0],q[1],-Math.PI/2,i+4,{s:1});m.al.rotation.x=m.ar.rotation.x=-1.4});
  /* Rettungsring, Steinkörbe am Ufer, Bänke, Trafostation mit Leitung zum Dach */
  (function(){const r=grp(6.8,0,-7.6,w);cyl(.07,1.7,WEISS,0,.85,0,r,true);box(.1,1,.7,WEISS,0,1.2,0,r);waRing(r,.36,.1,0xf26a2a,.12,1.25,0,false).rotation.y=Math.PI/2;W.k(6.8,-7.6,.3)})();
  for(let i=0;i<4;i++){const z=-11.4+i*1.15;box(1,.75,1.05,0x8a8a86,6.9,.38,z,w,true);for(let k=0;k<4;k++)W.i('sph',6.5+k*.26,.5+(k%2)*.2,z+(k%3-1)*.3,.18,.14,.16,0xb0aca4)}W.kasten(6.9,-9.7,1.1,4.6);
  waBank(W,13.2,-6.2,-Math.PI/2);waBank(W,13.4,3.2,-Math.PI/2);waFig(W,13.2,-6.4,-Math.PI/2,7,{hr:0x9a9a9a,sitzt:1,haut:WA_HAUT[3],y:.46,frei:1});
  (function(){const t=grp(-9.4,0,-1.2,g);box(2.4,2.3,1.7,0xd8dccf,0,1.15,0,t,true);box(2.7,.18,2,0x5a6a5a,0,2.38,0,t);[-.55,.55].forEach(x=>{box(.9,1.8,.06,0x9aa4a0,x,1.0,.88,t);box(.05,.4,.07,DUNKEL,x+.3,1.1,.9,t)});box(2.2,.3,.05,0x6a7a6a,0,2.0,.88,t);R.kasten(-9.4,-1.2,2.5,1.8);
    cyl(.12,6,0x8a6a4a,-1.6,3,0,t,true);box(1.6,.12,.12,0x8a6a4a,-1.6,5.7,0,t);[-.6,.6].forEach(q=>cyl(.08,.25,0xe8eaec,-1.6+q,5.88,0,t));R.k(-11,-1.2,.3)})();
  (function(){const a=R.P(-11,-1.2),hb=W.P(6.5,0);const p0=[-11-.6,5.95,-1.2],p1=[hb[0],4.9,hb[1]];waRohr(g,p0[0],p0[1],p0[2],(p0[0]+p1[0])/2,5.2,(p0[2]+p1[2])/2,.035,0x2a2a2a);waRohr(g,(p0[0]+p1[0])/2,5.2,(p0[2]+p1[2])/2,p1[0],p1[1],p1[2],.035,0x2a2a2a)})();
  /* Weiden, Büsche, Blumen am Rand */
  [[-11.6,-6.5],[-12.2,5.6],[-3.6,-12.6]].forEach(q=>{const p=R.P(q[0],q[1]);weide(p[0],p[1],.85);kreis(p[0],p[1],.6)});
  waGruen(R,8,40,10,14.5);
  [[0,-11],[-6.5,-9.5]].forEach((q,i)=>{const p=R.P(q[0],q[1]);sitz(p[0],0,p[1],i*2,i+1,1.3)});
}

/* ---------- 2. Fischtreppe ---------- */
function ortFischtreppe(){const R=rahmen('Fischtreppe'),g=R.g;
  R.sch(-6.2,2.6,5.2,0xd8ccb0,.1);
  /* Rahmen F: z flussabwärts, +x zum Fluss; Becken bei |x|<1.45, z -7.5..7.5 */
  const F=waRahmen(R,3.4,1.2,.571),f=F.g;
  const Y=i=>1.75-i*.27,ZB=i=>-6.25+i*2.5,SL=i=>i%2?.6:-.6,FP=[];
  for(let i=0;i<6;i++){const y=Y(i),z=ZB(i);
    [-1,1].forEach(s=>{box(.35,y+.35,2.5,WA_STEIN,s*1.45,(y+.35)/2,z,f,true);box(.42,.08,2.5,0xb4aea4,s*1.45,y+.39,z,f)});
    box(2.56,.1,2.5,WA_WASSER,0,y-.05,z,f);box(1.4,.02,1.4,WA_HELL,-SL(i)*.35,y+.01,z+.2,f);
    if(i<5){const zq=z+1.25,s=SL(i),hq=y+.2,yn=Y(i+1);
      box(s+1.0,hq,.3,WA_STEIN,(s-1.6)/2,hq/2,zq,f,true);box(1.0-s,hq,.3,WA_STEIN,(s+1.6)/2,hq/2,zq,f,true);
      box(.6,y-yn+.02,.1,WA_HELL,s,(y+yn)/2,zq+.2,f);FP.push([s,yn,zq+.55,.3])}}
  box(2.9,Y(0)+.45,.35,WA_STEIN,0,(Y(0)+.45)/2,-7.55,f,true);box(2.9,.55,.35,WA_STEIN,0,.27,7.55,f,true);
  box(.6,.5,.12,WA_HELL,1.4,1.4,-6.9,f).rotation.z=.4;FP.push([1.9,.1,6.8,.5],[1.9,.1,-6.4,.4]);
  waSprudel(f,FP,7,WA_SCHAUM,.28,.9,.13);F.kasten(0,0,3.3,15.6);
  /* springende Fische: von Becken zu Becken flussaufwärts */
  for(let k=0;k<4;k++){const i=1+k,h=grp(0,0,0,f),fi=grp(0,0,0,h);fischK(fi,[0x8aa0a8,0xc8a060,0x7a9a8a,0xe8862a][k]).scale.setScalar(.45);h.rotation.y=Math.PI/2;
    const s=SL(i-1),zq=ZB(i-1)+1.25,ya=Y(i),yb=Y(i-1);bewegt(h,t=>{const u=((t*.42+k*.27)%1)/.4;if(u<1){h.position.set(s,ya+(yb-ya)*u+Math.sin(u*Math.PI)*1.0,zq+.9-1.8*u);fi.rotation.z=(.5-u)*1.6}else{h.position.set(s,ya-.6,zq+.9);fi.rotation.z=0}})}
  /* Steinschwelle quer im Fluss neben der Treppe, Wasser schäumt darüber */
  for(let x=1.9;x<12.6;x+=.75)F.i('sph',x,.16,-6.9+Math.sin(x*3)*.25,.45,.32,.42,[0x8a8a8e,0x9a9a9c,0x7a7a7e][Math.floor(x*2)%3]);waStrom(f,7.2,.13,-6.5,10.4,2.6,16,1.1,0);
  /* Besuchersteg mit Geländer und Aussichtskanzel */
  box(1.9,.12,12.6,HOLZ,-2.6,.18,1.2,f,true);box(3.35,.12,2.6,HOLZ,-3.33,.18,-6.4,f,true);for(let i=0;i<18;i++)F.i('box',-2.6,.245,-4.9+i*.72,1.9,.02,.06,HOLZD);for(let i=0;i<4;i++)F.i('box',-3.33,.245,-7.5+i*.72,3.3,.02,.06,HOLZD);
  waGel(f,-3.55,-5.1,-3.55,2.2,.24,1.0,HOLZD);waGel(f,-3.55,5.2,-3.55,7.5,.24,1.0,HOLZD);waGel(f,-5,-7.7,-5,-5.1,.24,1.0,HOLZD);waGel(f,-5,-7.7,-1.65,-7.7,.24,1.0,HOLZD);waGel(f,-5,-5.1,-3.55,-5.1,.24,1.0,HOLZD);
  F.linie(-3.55,-5.1,-3.55,2.2);F.linie(-3.55,5.2,-3.55,7.5);F.linie(-5,-7.7,-5,-5.1);F.linie(-5,-7.7,-1.65,-7.7);F.linie(-5,-5.1,-3.55,-5.1);
  /* Kinder schauen, eine Biologin zählt Fische, Opa fotografiert */
  [[-2.3,-3.6,0],[-2.4,-.9,1],[-2.3,2.4,2]].forEach(q=>{const m=waFig(F,q[0],q[1],Math.PI/2,q[2]+1,{s:1,y:.24,ruck:q[2]===1?0x3b6fc4:null});if(q[2]===0)armSchwung(m,'ar',1.3,.2,1.6,0);if(q[2]===1)armSchwung(m,'al',2.5,.45,5,1);if(q[2]===2)waLupe(m)});
  (function(){const m=waFig(F,-3.4,-6.6,Math.PI/2-.3,5,{j:0x6a7a3a,h:0x4a4a3a,hr:0xb5651d,lang:1,haut:WA_HAUT[4],hut:'hut',hutf:0x8a7a4a,y:.24});waBlatt(m);armSchwung(m,'al',.5,.4,1.2,0)})();
  (function(){const m=waFig(F,-2.5,5.9,Math.PI/2+.3,6,{hr:0xd8d8d8,bart:1,bartf:0xd8d8d8,y:.24});waKamera(m)})();
  (function(){const p=F.W(4.6,-2.6);reiher(p[0],p[1],2.6)})();
  /* Plätzchen mit Bank, Findlinge, Weiden, Blumen */
  waBank(R,-8.4,-.6,Math.PI/2+.2);(function(){const p=R.P(-9,4.2);fels(p[0],p[1],1.1)})();
  [[-6.6,-7.4],[-9.8,-4.6]].forEach(q=>{const p=R.P(q[0],q[1]);weide(p[0],p[1],.8);kreis(p[0],p[1],.6)});
  waGruen(R,6,34,7,11);solarlaterne(...R.P(-4.2,7.8));
}

/* ---------- 3. Kläranlage ---------- */
function ortKlaeranlage(){const R=rahmen('Kläranlage'),g=R.g;
  R.sch(0,0,14.6,0xd2cec4,.1);for(let i=0;i<50;i++){const a=nr()*6.283,q=3+nr()*11;R.i('box',Math.cos(a)*q,.115,Math.sin(a)*q,.6,.03,.45,0xc2beb4,a)}
  /* Rechenhaus mit Solardach: der Rechen holt grobe Dinge aus dem Abwasser */
  solarHaus(g,-8.6,6.6,4.6,3.4,3,{wand:0xeef0ec,dach:0x3a6a8a,pv:1,tuerX:1.2});R.kasten(-8.6,6.6,4.8,3.6);
  waRohr(g,-13.6,.8,6.2,-10.9,.8,6.2,.45,0x8a8478);
  box(1.6,.5,6.4,WA_BETON,-8.6,.25,1.6,g,true);box(1.1,.04,6.2,0x6a7a5a,-8.6,.5,1.6,g);(function(){const q=grp(-8.6,.53,4.7,g);q.rotation.y=Math.PI;waStrom(q,0,0,0,.9,6.2,6,.5,0,0xb8c0a0)})();R.kasten(-8.6,1.6,1.6,6.4);
  (function(){const r=grp(-8.6,0,3.9,g);[-1,1].forEach(s=>box(.15,2.6,.15,METALL,s*.95,1.3,0,r,true));box(2.1,.15,.2,METALL,0,2.6,0,r);const k=grp(0,1.4,0,r);box(1.6,.12,.12,DUNKEL,0,0,0,k);for(let i=0;i<7;i++)box(.04,.4,.04,DUNKEL,-.7+i*.23,-.2,0,k);bewegt(k,t=>{k.position.y=1.0+Math.abs(Math.sin(t*.6))*1.2})})();
  (function(){const c=grp(-13.2,0,3.0,g);c.rotation.y=.2;box(1.9,1.1,2.8,GRUEN,0,.55,0,c,true);box(2,.08,2.9,GRUEND,0,1.12,0,c);for(let i=0;i<6;i++)sph(.25,[0x8a7a5a,0x6a6a5a,0xa89a7a][i%3],-.5+(i%3)*.5,1.15,-.7+(i>>1)*.5,c,1,.5,1);R.kasten(-13.2,3.0,2,2.9,.2)})();
  /* Belebungsbecken: Luft sprudelt, Bakterien reinigen das Wasser */
  (function(){const b=grp(-7.5,0,-6,g);box(7.8,.92,5.8,0x7a8a5a,0,.46,0,b);[-1,1].forEach(s=>{box(8.4,1.15,.3,WA_BETON,0,.57,s*3.05,b,true);box(.3,1.15,6.4,WA_BETON,s*4.05,.57,0,b,true)});
    waGel(b,-4.2,3.2,4.2,3.2,1.15,.95);waGel(b,-4.2,-3.2,4.2,-3.2,1.15,.95);waGel(b,-4.2,-3.2,-4.2,3.2,1.15,.95);waGel(b,4.2,-3.2,4.2,3.2,1.15,.95);
    const P=[];for(let i=0;i<4;i++)for(let j=0;j<3;j++)P.push([-2.9+i*1.95,.9,-1.9+j*1.9,.75]);waSprudel(b,P,7,0xf4f6ee,.32,1.3,.11);
    for(let i=0;i<4;i++)for(let j=0;j<3;j++)R.i('sph',-7.5-2.9+i*1.95,.93,-6-1.9+j*1.9,.75,.04,.75,0xa8b08a);R.kasten(-7.5,-6,8.5,6.5)})();
  (function(){const h=grp(-13.2,0,-2.6,g);box(2.2,1.9,2,0xeef0ec,0,.95,0,h,true);box(2.4,.15,2.2,0x3a6a8a,0,1.98,0,h);const f=grp(1.13,1.0,0,h);cyl(.55,.08,DUNKEL,0,0,0,f).rotation.z=Math.PI/2;const fl=grp(1.2,1.0,0,h);for(let k=0;k<4;k++)box(.04,.9,.14,0xd8dadc,0,0,0,fl).rotation.x=k*Math.PI/4;bewegt(fl,t=>{fl.rotation.x=t*7});
    waRohr(g,-12.05,.5,-2.6,-11.6,.5,-3.2,.15,METALL);R.kasten(-13.2,-2.6,2.3,2.1)})();
  /* Rohr zum runden Nachklärbecken */
  waRohr(g,-3.3,.85,-5.6,.4,.85,-5.4,.28,METALL);[-2.2,-.6].forEach(x=>box(.3,.7,.5,WA_BETON,x,.35,-5.5,g));R.linie(-3.3,-5.6,.4,-5.4,.35);
  /* Nachklärbecken mit drehender Räumerbrücke und Arbeiter */
  (function(){const cx=5.5,cz=-5;mesh(gDisc,WA_BETON,cx,.5,cz,5.2,1.0,5.2,g,true);mesh(gDisc,0x5aaed8,cx,1.03,cz,4.88,.06,4.88,g);mesh(gDisc,0x8ad0f0,cx-.6,1.07,cz+.4,3.2,.02,3.2,g);waRing(g,5.02,.2,0xe2ded6,cx,1.04,cz,true);cyl(.6,1.9,WA_BETON,cx,.95,cz,g);
    const rb=grp(cx,0,cz,g);box(5.3,.2,1.0,0xe8eaec,2.6,1.62,0,rb);[-.5,.5].forEach(z=>waGel(rb,.3,z,5.1,z,1.72,.9,0xf2c030));box(4.4,.5,.1,DUNKEL,2.6,1.0,.42,rb);box(.9,.95,1.2,GRUEN,5.1,2.1,0,rb);cyl(.3,.2,DUNKEL,5.1,1.3,0,rb).rotation.x=Math.PI/2;
    const ar=mfig(3.2,0,Math.PI/2,{j:0xf59e3f,h:0x2a3a5a,hr:0x6b4626,haut:WA_HAUT[2],s:1.25,y:1.72,hut:'muetze',hutf:0xf2c030},rb);ar.ar.rotation.x=-.5;
    bewegt(rb,t=>{rb.rotation.y=t*.12});R.k(cx,cz,5.3);
    const p=R.P(cx+5.0,cz-.6);sitz(p[0],1.22,p[1],1,1,1.3)})();
  /* sauberes Wasser fließt in einen Graben; Arbeiterin nimmt eine Probe */
  (function(){const a=[10.3,-3.4],b=[14.6,-1.0],dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz),th=Math.atan2(-dz,dx),gr=grp((a[0]+b[0])/2,0,(a[1]+b[1])/2,g);gr.rotation.y=th;
    box(L+.6,.12,2.0,0x8a8478,0,.07,0,gr);box(L+.6,.06,1.2,0x7cc8ea,0,.16,0,gr);[-1,1].forEach(s=>{box(L+.6,.3,.35,WA_STEIN,0,.15,s*.8,gr,true);for(let i=0;i<6;i++)sph(.22,0x9a9a9c,-L/2+i*L/5,.26,s*.85,gr,1.2,.6,1)});
    const sg=grp(-L/2-.3,.2,0,gr);sg.rotation.y=Math.PI/2;waStrom(sg,0,0,0,1.1,L+.4,8,1.2,0,0xe8f6ff);
    const q=R.P(b[0]+.4,b[1]+.2);froschAuf(q[0],.05,q[1],.8);R.linie(a[0],a[1],b[0],b[1],.95);
    const m=waFig(R,12.2,-.6,2.75,7,{j:0x3b8fc4,h:0x2a3a5a,hr:0xe8c24a,lang:1,haut:WA_HAUT[0],hut:'muetze',hutf:0xf2f2f0});cyl(.03,1.7,METALL,0,-.9,.4,m.ar).rotation.x=.7;cyl(.08,.2,0xeaf4f8,0,-.7,.08,m.al);armSchwung(m,'ar',.8,.3,1.1,0)})();
  /* Faulturm (aus Schlamm wird Biogas) und kleines Blockheizkraftwerk mit Dampf */
  (function(){const e=grp(10.8,0,3.5,g);cyl(1.7,.6,WA_BETON,0,.3,0,e,true);mesh(WA_KUGEL,0xc8ccd4,0,3.9,0,2.0,3.5,2.0,e);cyl(.7,.3,0x8a9098,0,7.45,0,e);waRing(e,.75,.05,0xe8eaec,0,8.1,0,true);for(let k=0;k<6;k++){const a=k*1.05;cyl(.04,.6,0xe8eaec,Math.cos(a)*.75,7.8,Math.sin(a)*.75,e)}
    for(let i=0;i<14;i++)box(.5,.05,.08,0x8a9098,-2.15,.7+i*.48,0,e);[-.25,.25].forEach(z=>box(.06,6.9,.06,0x8a9098,-2.15,3.9,z,e));R.k(10.8,3.5,2.2)})();
  (function(){const h=grp(7.6,0,10.2,g);h.rotation.y=-.4;box(2.6,1.9,1.9,0xe8e4d8,0,.95,0,h,true);box(2.8,.15,2.1,0x4a6a5a,0,1.98,0,h);box(.9,1.6,.06,0x6a7a6a,-.5,.8,.98,h);for(let i=0;i<5;i++)box(.06,.5,.04,DUNKEL,.3+i*.16,1.2,.97,h);cyl(.14,1.4,METALL,.8,2.6,-.3,h);rauch(h,.8,3.3,-.3);R.kasten(7.6,10.2,2.7,2,-.4)})();
  waRohr(g,9.4,.5,4.9,8.3,.5,9.3,.13,0xf2c030);R.linie(9.4,4.9,8.3,9.3,.25);
  /* Laborhäuschen: Laborantin prüft Wasserproben */
  solarHaus(g,-6.4,11.2,3.4,2.6,2.6,{rot:Math.PI/2,wand:WEISS,dach:0x3a6a8a,pv:1});R.kasten(-6.4,11.2,2.8,3.6);
  (function(){const t=grp(-3.9,0,8.9,g);box(1.6,.1,.8,WEISS,0,.95,0,t,true);[-.7,.7].forEach(x=>box(.08,.95,.7,METALL,x,.47,0,t));cyl(.12,.5,DUNKEL,-.4,1.25,0,t);box(.3,.08,.3,DUNKEL,-.4,1.05,.05,t);cyl(.05,.25,DUNKEL,-.4,1.55,.1,t).rotation.x=.5;
    for(let i=0;i<5;i++)cyl(.07,.3,[0xcfeaf5,0xd8e8b0,0xcfeaf5,0xe8d8a8,0xcfeaf5][i],.15+i*.13,1.15,-.1,t);R.kasten(-3.9,8.9,1.6,.8);
    const m=waFig(R,-3.9,10.0,Math.PI,3,{j:WEISS,h:0x3a3a4a,hr:0x1b1410,lang:1,haut:WA_HAUT[2]});armSchwung(m,'ar',.9,.3,1.6,0);armSchwung(m,'al',.7,.2,1.3,1)})();
  /* Lehrerin erklärt einer Schulklasse das Belebungsbecken */
  (function(){const m=waFig(R,-5.6,-1.6,Math.PI+.4,0,{j:0x9b6fd0,h:0x3a3a4a,hr:0xb5651d,lang:1,haut:WA_HAUT[3]});armSchwung(m,'al',1.6,.3,1.2,0);
    [[-8.6,-1.7],[-4.2,-2.0],[-7.2,-.6]].forEach((q,i)=>{const k=waFig(R,q[0],q[1],Math.PI+(i-1)*.3,i+3,{s:1,ruck:[0x3b6fc4,0xe0a030,0xb83a2e][i]});if(i===2)armSchwung(k,'ar',2.4,.4,4.5,0)})})();
  (function(){const m=waFig(R,-11.9,5.3,-1.9,5,{j:0xf59e3f,h:0x2a3a5a,hr:0x2a1d14,haut:WA_HAUT[1],hut:'muetze',hutf:0xf2c030});cyl(.04,1.8,HOLZ,0,-.85,.35,m.ar).rotation.x=.4;armSchwung(m,'ar',.6,.35,1.5,0)})();
  /* Hecken und Blumen am Rand, ein paar Birken */
  [[-12.6,-7.6],[12.8,-8.4],[-2.6,-13.2],[13.6,8.6]].forEach(q=>{const p=R.P(q[0],q[1]);baum(p[0],p[1],5,.9)});
  waGruen(R,8,30,12.6,15.2);solarlaterne(...R.P(-3.4,13.4));solarlaterne(...R.P(3.6,13.2));
}

/* ---------- 4. Wasserwerk mit Wasserturm ---------- */
function ortWasserwerk(){const R=rahmen('Wasserwerk mit Wasserturm'),g=R.g;
  R.sch(0,0,12.6,0xd8ccb0,.1);for(let i=0;i<40;i++){const a=nr()*6.283,q=2+nr()*10;R.i('box',Math.cos(a)*q,.115,Math.sin(a)*q,.55,.03,.42,0xc8bca0,a)}
  /* Wasserturm: Schaft, Pilzkopf mit Wasserbehälter, Umgang, Pegel zeigt, wie viel Wasser drin ist */
  (function(){const T=waRahmen(R,-1,-7,0),t=T.g;mesh(gDisc,WA_BETON,0,.5,0,2.4,1.0,2.4,t,true);mesh(gDisc,0xf4f2ec,0,6,0,1.5,11,1.5,t,true);[3.2,7.2].forEach(y=>mesh(gDisc,GRUEN,0,y,0,1.55,.25,1.55,t));
    box(1.1,2.1,.14,GRUEND,0,2.05,1.5,t);box(1.4,.15,.5,WA_BETON,0,1.05,1.75,t);[4.6,6.2,8.6].forEach(y=>{box(.5,.9,.12,FENSTER,0,y,1.48,t);box(.6,.08,.18,WEISS,0,y-.5,1.5,t)});
    const c=mesh(WA_KEGEL,0xeef2f4,0,10.8,0,3.9,2.4,3.9,t);c.rotation.x=Math.PI;mesh(gDisc,0xeef2f4,0,13.3,0,3.9,2.6,3.9,t);mesh(gDisc,GRUEN,0,12.25,0,3.95,.35,3.95,t);mesh(gDisc,0x8a9098,0,12.02,0,4.35,.14,4.35,t);waRing(t,4.3,.05,0xe8eaec,0,12.9,0,true);
    for(let k=0;k<20;k++){const a=k/20*6.283;T.i('cyl',Math.cos(a)*4.3,12.5,Math.sin(a)*4.3,.04,.9,.04,0xe8eaec)}for(let k=0;k<8;k++){const a=k/8*6.283+.2;const f=box(.7,.8,.08,FENSTER,Math.cos(a)*3.92,13.5,Math.sin(a)*3.92,t);f.rotation.y=-a+Math.PI/2}
    mesh(WA_KUGEL,0x4a9a6a,0,14.6,0,3.9,1.64,3.9,t);cyl(.5,.8,WEISS,0,16.6,0,t);sph(.35,GRUEN,0,17.2,0,t);
    box(.8,2.1,.1,WEISS,0,13.3,3.95,t);const lv=grp(0,12.35,4.02,t);box(.55,1,.06,0x2a8ad8,0,.5,0,lv);bewegt(lv,tt=>{lv.scale.y=1.25+Math.sin(tt*.3)*.6});
    cyl(.32,10.6,WA_ROHR,1.9,6.0,.8,t,true);[3,6,9].forEach(y=>box(.5,.15,.3,0x8a9098,1.55,y,.65,t));T.k(0,0,2.5)})();
  /* Pumpenhaus und zwei Pumpen mit Schwungrad im Freien */
  solarHaus(g,7,-3,6,4.4,3.4,{wand:0xf2ece0,dach:0x3a6a8a,pv:1,tuerX:-1.6});R.kasten(7,-3,6.2,4.6);
  box(4.4,.2,2.6,WA_BETON,6.6,.1,1.9,g);R.kasten(6.6,1.9,4.4,2.6);
  [5.4,7.8].forEach((x,i)=>{const p=grp(x,0,1.9,g);const mo=cyl(.42,1.1,GRUEN,0,.75,0,p,true);mo.rotation.z=Math.PI/2;for(let k=0;k<5;k++)cyl(.44,.05,GRUEND,-.4+k*.2,.75,0,p).rotation.z=Math.PI/2;cyl(.55,.55,WA_ROHR,.85,.75,0,p).rotation.z=Math.PI/2;box(1.8,.35,.7,0x5a5e66,.2,.38,0,p);
    const fw=grp(-.7,.75,0,p);cyl(.35,.06,0x2a2a2a,0,0,0,fw).rotation.z=Math.PI/2;for(let k=0;k<3;k++)box(.05,.62,.1,0xf2c030,-.03,0,0,fw).rotation.x=k*1.05;bewegt(fw,t=>{fw.rotation.x=t*(5+i)});
    waRohr(g,x+.85,1.0,1.9,x+.85,1.0,-.7,.22,WA_ROHR);const vh=grp(x+.85,1.25,.8,g);cyl(.04,.35,DUNKEL,0,.15,0,vh);waRing(vh,.28,.05,WA_ROT,0,.34,0,true);if(i)bewegt(vh,t=>{vh.rotation.y=Math.sin(t*.8)*1.4})});
  (function(){const m=waFig(R,8.65,3.75,Math.PI,2,{j:0xf59e3f,h:0x2a3a5a,hr:0x6b4626,haut:WA_HAUT[2],hut:'muetze',hutf:0xf2c030});armSchwung(m,'ar',1.1,.3,.8,0);armSchwung(m,'al',1.1,.3,.8,Math.PI)})();
  (function(){const m=waFig(R,3.4,1.3,Math.PI/2,7,{j:0x3b8fc4,h:0x3a3a4a,hr:0xe8c24a,lang:1,haut:WA_HAUT[3]});waBlatt(m,0x2a2e36);armSchwung(m,'al',.5,.5,1.3,0)})();
  waRohr(g,4,.7,-3.6,.9,.7,-6.2,.3,WA_ROHR);sph(.38,WA_ROHR,.9,.7,-6.2,g);R.linie(4,-3.6,.9,-6.2,.4);
  /* Brunnenhäuschen über dem Grundwasser, Rohr zum Turm */
  (function(){const b=grp(-8.6,0,1,g);cyl(1.4,2.2,0xe8dcc0,0,1.1,0,b,true);cyl(1.5,.2,WA_STEIN,0,.1,0,b);cone(1.95,1.6,0xb8442e,0,3.0,0,b,true);sph(.18,0xf2c230,0,3.85,0,b);box(.9,1.7,.12,0x8a5a32,0,.95,1.36,b);box(.5,.5,.1,FENSTER,1.0,1.4,.98,b).rotation.y=.8;R.k(-8.6,1,1.5)})();
  waRohr(g,-7.3,.45,.2,-2.9,.45,-5.2,.25,WA_ROHR);[[-6,-1.3],[-4.3,-3.3]].forEach(q=>box(.4,.35,.4,WA_BETON,q[0],.18,q[1],g));R.linie(-7.3,.2,-2.9,-5.2,.35);
  /* Trinkbrunnen: Kinder trinken; Wasserhahn mit Bechern */
  (function(){const b=grp(5.6,0,7.0,g);box(.8,1.0,.8,WA_STEIN,0,.5,0,b,true);cyl(.55,.15,0xe8e4dc,0,1.07,0,b);cyl(.42,.04,WA_HELL,0,1.13,0,b);cyl(.06,.4,METALL,0,1.3,-.1,b);
    waStrahl(b,[0,1.5,-.08],[0,1.14,.32],.25,10,1.2);R.k(5.6,7,.65);
    const k=mfig(5.6,7.85,Math.PI,{j:0xe0605a,h:0x3a3a4a,hr:0x2a1d14,st:'zoepfe',haut:WA_HAUT[2],s:1},g);k.g.rotation.x=-.32;k.al.rotation.x=k.ar.rotation.x=-.5;R.k(5.6,7.85,.5);
    waFig(R,6.9,8.7,Math.PI+.5,4,{s:1,ruck:0x3b6fc4});const w2=waFig(R,4.3,8.9,Math.PI-.5,5,{s:1});armSchwung(w2,'ar',2.5,.4,4,0);waFig(R,7.9,10.3,Math.PI+.7,6,{lang:1,korb:1})})();
  (function(){const t=grp(-4.8,0,6.2,g);box(.28,1.3,.28,WA_ROHR,0,.65,0,t,true);box(.12,.12,.45,METALL,0,1.18,.22,t);box(.2,.08,.08,WA_ROT,0,1.32,.15,t);box(.7,.08,.7,0x8a8478,0,.04,.45,t);
    waStrahl(t,[0,1.1,.42],[0,.95,.45],0,5,1.8,0xbfe6f8,.05);box(1.4,.08,.5,HOLZ,1.1,.95,0,t);[.6,1.6].forEach(x=>box(.08,.95,.4,HOLZD,x,.47,0,t));for(let i=0;i<5;i++)cyl(.09,.2,[WA_ROT,0x3b8fc4,0xf2c030,GRUEN,0xf47ab0][i],.6+i*.25,1.09,0,t);R.kasten(-4.3,6.2,1.9,.6);
    const m=waFig(R,-4.8,7.15,Math.PI,1,{s:1,haut:WA_HAUT[1]});m.ar.rotation.x=-1.1;cyl(.1,.2,0x3b8fc4,0,-.78,.12,m.ar)})();
  /* Wasser-Spieltisch: Kinder drehen eine Wasserschnecke und lassen Wasser durch Rinnen laufen */
  (function(){const S=waRahmen(R,-3.8,2.4,.3),t=S.g;box(3.6,.12,1.4,HOLZ,0,.8,0,t,true);[-1.6,1.6].forEach(x=>[-.55,.55].forEach(z=>box(.12,.8,.12,HOLZD,x,.4,z,t)));
    [-.3,.3].forEach(z=>box(3.4,.18,.08,HOLZD,0,.95,z,t));box(3.4,.04,.5,WA_HELL,0,.88,0,t);const q=grp(-1.7,.9,0,t);q.rotation.y=Math.PI/2;waStrom(q,0,0,0,.45,3.4,8,.9,0,0xeaf8ff);
    const sw=grp(1.75,.55,0,t);sw.rotation.z=.75;cyl(.28,1.6,0xcfeaf5,0,0,0,sw);const hx=grp(0,0,0,sw);for(let k=0;k<6;k++){const b=box(.6,.06,.12,0xf2c030,0,-.65+k*.26,0,hx);b.rotation.y=k*1.05}cyl(.04,.5,DUNKEL,0,.95,0,sw);bewegt(hx,tt=>{hx.rotation.y=tt*3});
    box(.9,.3,.9,WA_HELL,2.3,.15,0,t);S.kasten(.3,0,4.4,1.5);
    const a=waFig(S,2.5,.95,-Math.PI/2-.6,0,{s:1,st:'cap'});armSchwung(a,'ar',1.3,.5,3,0);const b2=waFig(S,-.8,1.15,Math.PI,2,{s:1});armSchwung(b2,'al',1.0,.3,2,0);
    waFig(S,-.4,-1.2,0,5,{s:1,ruck:0xe0a030}).ar.rotation.x=-1.0})();
  waBank(R,-9.4,6.6,Math.PI/2+.3);waFig(R,-9.5,6.6,Math.PI/2+.3,3,{sitzt:1,hr:0x9a9a9a,y:.46,frei:1});
  [[-11.2,-3],[10.4,-8.4],[11.6,5]].forEach(q=>{const p=R.P(q[0],q[1]);baum(p[0],p[1],0,.9)});
  waGruen(R,7,30,10.5,13.6);solarlaterne(...R.P(-3.6,11.4));solarlaterne(...R.P(3.6,11.6));
}

/* ---------- 5. Naturbach mit Biberdamm ---------- */
function ortBiberbach(){const R=rahmen('Naturbach mit Biberdamm'),g=R.g;
  /* Rahmen D am Damm: x quer zum Bach (+x = Ufer am Ort), z bachabwärts */
  const D=waRahmen(R,-2.3,-13.8,-1.711),d=D.g;
  /* Stau hinter dem Damm: breiter, ruhiger Teich */
  mesh(gDisc,0x7a6a48,0,.065,-3.2,4.8,.06,4.0,d);mesh(gDisc,WA_WASSER,0,.09,-3.2,4.2,.06,3.4,d);mesh(gDisc,WA_HELL,.6,.105,-3.0,2.2,.06,1.8,d);
  {let pa=null;for(let i=0;i<=40;i++){const a=i/40*6.283,x=Math.cos(a)*4.4,z=-3.2+Math.sin(a)*3.6,ok=Math.abs(x)>2.4&&!(x>0&&z>-2.9);if(pa&&ok)D.linie(pa[0],pa[1],x,z,.2);pa=ok?[x,z]:null}}
  /* Biberdamm aus Ästen und Schlamm */
  sph(1,0x5e4a34,-.4,.05,0,d,3.3,.75,.95);
  for(let i=0;i<48;i++){const x=-3.6+nr()*6.4,s=box(1.2+nr()*1.3,.13,.13,[0x6a4a30,0x7a5a3a,0x8a6a48,0x5a3e28][i%4],x,.25+nr()*.6,(nr()-.5)*1.3,d);s.rotation.y=(nr()-.5)*.9;s.rotation.z=(nr()-.5)*.4}
  for(let i=0;i<8;i++)sph(.32,[0x4f8a3a,0x5a9a44][i%2],-3+i*.8,.85,(nr()-.5)*.8,d,1,.6,1);
  const fa=box(5.8,.05,.7,WA_HELL,-.4,.45,.95,d);fa.rotation.x=.6;waStrom(d,-.4,.13,1.2,5.6,2.4,10,.8,0);
  /* Biberburg im Teich */
  sph(1.9,0x5e4a34,-2.5,0,-3.7,d,1,.62,1);for(let k=0;k<18;k++){const a=k/18*6.283,s=grp(-2.5+Math.cos(a)*1.25,.55,-3.7+Math.sin(a)*1.25,d);s.rotation.y=Math.atan2(Math.cos(a),Math.sin(a));box(.1,.1,1.9+(k%3)*.3,[0x6a4a30,0x7a5a3a,0x8a6a48][k%3],0,0,0,s).rotation.x=.62}D.k(-2.5,-3.7,1.9);
  /* Biber: einer schwimmt im Teich, einer den Bach entlang, einer nagt am Baum */
  (function(){const c=D.W(1.0,-3.4),b=grp(0,0,0,scene),bb=biber(b);bb.position.y=-.28;leben(bb);schwimm(b,c[0],c[1],1.4,1.2,.45,0,0)})();
  (function(){const s=BACHS[1].filter(q=>Math.abs(q[0]-R.x-10)<9&&Math.abs(q[1]-R.z)<20);if(s.length>3)streif(p=>{const w=grp(0,0,0,p);const b=biber(w);b.position.y=-.3;w.userData.anim=t=>{if(b.userData.anim)b.userData.anim(t)};return w},pendel(s,.5),.6,2,1)})();
  /* Beobachtungssteg am Ufer */
  (function(){const p=grp(4.4,0,-.8,d);box(3.2,.14,4.2,HOLZ,0,.22,0,p,true);for(let i=0;i<6;i++)box(3.2,.02,.06,HOLZD,0,.3,-1.8+i*.72,p);[[-1.5,-2],[-1.5,2],[1.5,-2],[1.5,2]].forEach(q=>cyl(.1,.5,HOLZD,q[0],.1,q[1],p));
    waGel(p,-1.6,-2.1,-1.6,2.1,.29,1.0,HOLZD);waGel(p,-1.6,-2.1,1.6,-2.1,.29,1.0,HOLZD);waGel(p,-1.6,2.1,1.6,2.1,.29,1.0,HOLZD);D.linie(2.8,-2.9,2.8,1.3,.12);D.linie(2.8,-2.9,6,-2.9,.12);D.linie(2.8,1.3,6,1.3,.12)})();
  (function(){const m=waFig(D,5.3,-1.9,-Math.PI/2,0,{j:0x6a7a3a,h:0x4a4a3a,hr:0x6b4626,lang:1,haut:WA_HAUT[1],hut:'hut',hutf:0x8a7a4a,y:.29});armSchwung(m,'al',1.6,.25,1.1,0)})();
  (function(){const m=waFig(D,3.6,-1.3,-Math.PI/2,2,{s:1,y:.29});waFernglas(m)})();
  (function(){const m=waFig(D,3.7,.3,-Math.PI/2-.2,5,{s:1,y:.29,ruck:0xe0a030});armSchwung(m,'ar',2.5,.4,4.5,0)})();
  /* angenagte Bäume, gefällter Stamm, Späne */
  const nage=(lx,lz,s,ganz)=>{const t=grp(lx,0,lz,g);cyl(.36*s,.8*s,0x6a5a42,0,.4*s,0,t,true);const c1=cone(.36*s,.4*s,0xe8c890,0,1.0*s,0,t);c1.rotation.x=Math.PI;if(ganz){cone(.36*s,.4*s,0xe8c890,0,1.2*s,0,t);cyl(.36*s,3.4*s,0x6a5a42,0,3.1*s,0,t,true);const p=R.P(lx,lz);inst('sphT',p[0],5.4*s,p[1],2.1*s,1.9*s,2.1*s,0x5a9a3e);inst('sph',p[0]+.8*s,4.8*s,p[1]+.4*s,1.3*s,1.1*s,1.3*s,0x4f8a3a)}
    for(let i=0;i<9;i++){const a=nr()*6.283,q=.5+nr()*1.1;R.i('box',lx+Math.cos(a)*q,.12,lz+Math.sin(a)*q,.2,.04,.12,0xe8d4a0,a)}R.k(lx,lz,.45*s)};
  nage(7.6,-2.6,1,true);nage(-7.2,-6.8,1.1,true);nage(5.2,-6.4,.9,false);nage(-9.6,-1.6,.8,false);
  (function(){const b=biber(g);b.position.set(6.55,0,-2.75);b.rotation.y=-.1;leben(b);R.k(6.5,-2.8,.7)})();
  (function(){const s=grp(-5,0,-3.6,g);s.rotation.y=.35;const c=cyl(.4,4.2,0x6a5a42,0,.4,0,s,true);c.rotation.z=Math.PI/2;cyl(.36,.02,0xe8c890,2.1,.4,0,s).rotation.z=Math.PI/2;cone(.4,.5,0xe8c890,-2.3,.4,0,s).rotation.z=Math.PI/2;
    const p1=R.P(-5-1.6*Math.cos(.35),-3.6+1.6*Math.sin(.35)),p2=R.P(-5+1.6*Math.cos(.35),-3.6-1.6*Math.sin(.35));kreis(p1[0],p1[1],.5);kreis(p2[0],p2[1],.5);R.k(-5,-3.6,.5);
    const m=mfig(-4.6,-2.75,Math.PI-.35,{j:0xffd45e,h:0x3a3a4a,hr:0xb5651d,st:'zoepfe',haut:WA_HAUT[0],s:1,sitzt:1,y:.43},g);waBlatt(m,0xf6f2e6);armSchwung(m,'al',.9,.15,3,0)})();
  (function(){const m=waFig(R,8.0,-3.7,Math.PI*.75,3,{s:1,sitzt:1,frei:1});waLupe(m);R.k(8.0,-3.7,.5)})();
  (function(){const m=waFig(R,2.6,-6.2,-2.56,6,{hr:0x2a1d14,haut:WA_HAUT[2]});waKamera(m)})();
  /* Rindenmulch-Pfad, Schilf am Ufer, Libellen, Frösche, Weiden */
  R.sch(1.2,-2.4,5.2,0x9a7a52,.1);for(let i=0;i<40;i++){const a=nr()*6.283,q=nr()*5;R.i('box',1.2+Math.cos(a)*q,.115,-2.4+Math.sin(a)*q,.3,.03,.15,0x7a5a3a,a)}
  const BL=[[18.1,-8],[14.3,-8.5],[10.6,-9.6],[6.9,-11],[3.2,-12.4],[-.5,-13.5],[-4.1,-14],[-7.9,-13.8],[-12,-12.7],[-16.4,-11.2]];
  for(let i=0;i<BL.length-1;i++)for(let k=0;k<6;k++){const u=k/6,x=BL[i][0]+(BL[i+1][0]-BL[i][0])*u,z=BL[i][1]+(BL[i+1][1]-BL[i][1])*u+3.1+nr()*.6;if(Math.hypot(x,z)>13.5||(x>-6&&x<3.5))continue;const h=1.3+nr();R.i('con',x,h/2,z,.07,h,.07,0x6a9a4a);if(k%2)R.i('cyl',x,h+.1,z,.07,.35,.07,0x7a5a3a)}
  {const c=D.W(1.4,-4.6);libelle(c[0],c[1],2.6,1.2,0,0x2a9ad8);const c2=R.P(9,-9.5);libelle(c2[0],c2[1],2.4,1.1,2,0xd8402a);const q=D.W(2.2,-5.2);froschAuf(q[0],.12,q[1],.8);const q2=R.P(-10.6,-9.6);froschAuf(q2[0],.05,q2[1],.8)}
  {const q=D.W(1.6,-2.2);seerose(q[0],q[1],.8,true);const q2=D.W(2.4,-4.4);seerose(q2[0],q2[1],.7,false)}
  [[-11.2,-4.6],[11.4,-4.2]].forEach(q=>{const p=R.P(q[0],q[1]);weide(p[0],p[1],.85);kreis(p[0],p[1],.6)});
  waGruen(R,6,34,8.5,12.5);
}

/* ---------- 6. Regenwasser-Garten mit Zisterne ---------- */
function ortRegengarten(){const R=rahmen('Regenwasser-Garten mit Zisterne'),g=R.g;
  zaunL(R.x,R.z,9.7,34,R.b.gap,3.6,0xc8a070);
  for(let i=0;i<12;i++)R.i('box',(i%2?.35:-.35)-.1*i,.11,9-i*1.05,.8,.06,.6,0xb8b2a8,i*.4);
  /* Gartenhaus mit Regenrinne und Fallrohren */
  solarHaus(g,0,-5.6,5,3.4,2.6,{wand:0xc8a070,dach:0x8a5a3a,tuerX:-1.2});R.kasten(0,-5.6,5.4,3.8);
  const RG=0xb0b8c0;cyl(.11,5.6,RG,0,2.42,-3.62,g).rotation.z=Math.PI/2;cyl(.08,1.25,RG,2.7,1.83,-3.62,g);cyl(.08,2.2,RG,-2.7,1.33,-3.62,g);box(.16,.16,.5,RG,-2.7,.25,-3.4,g);
  waRohr(g,-2.7,.15,-3.2,-4.8,.15,-2.1,.09,RG);
  regentonne(...R.P(2.9,-3.05));regentonne(...R.P(4.0,-3.05));box(.6,.12,.12,RG,3.45,.85,-3.05,g);box(.08,.08,.25,METALL,4.0,.35,-2.6,g);
  /* Zisterne unter der Erde (Deckel) und Schwengelpumpe: ein Kind pumpt */
  mesh(gDisc,WA_BETON,-5.6,.11,-1.6,1.1,.22,1.1,g);mesh(gDisc,0x5a5e66,-5.6,.24,-1.6,.55,.05,.55,g);
  (function(){const p=grp(-4.2,0,.6,g);box(.7,.4,.7,WA_STEIN,0,.2,0,p,true);cyl(.17,1.3,0x2f6a4a,0,1.05,0,p,true);sph(.2,0x2f6a4a,0,1.75,0,p);box(.12,.12,.55,0x2f6a4a,0,1.25,.3,p);
    const pv=grp(0,1.72,-.05,p);box(.08,.08,1.2,0x2f6a4a,0,0,-.6,pv);sph(.07,0x1a3a2a,0,0,-1.2,pv);bewegt(pv,t=>{pv.rotation.x=Math.sin(t*3)*.35});
    waStrahl(p,[0,1.2,.58],[0,.5,.7],0,7,1.6,0xbfe6f8,.06);R.k(-4.2,.6,.45);
    const m=mfig(-4.2,-.95,0,{j:0xe0605a,h:0x3a3a4a,hr:0xe8c24a,st:'zoepfe',haut:WA_HAUT[3],s:1},g);armSchwung(m,'ar',1.35,.35,3,0);armSchwung(m,'al',1.35,.35,3,0);R.k(-4.2,-.95,.5)})();
  eimer(...R.P(-4.2,1.3),0x3b8fc4);
  /* Mulde mit Steinen: überschüssiges Regenwasser versickert */
  mesh(gDisc,0x9a9488,5.6,.06,1.6,2.6,.1,1.5,g);mesh(gDisc,0x8a8478,5.6,.075,1.6,1.8,.1,1.0,g);
  for(let i=0;i<22;i++){const a=nr()*6.283,q=Math.sqrt(nr());R.i('sph',5.6+Math.cos(a)*q*2.1,.15,1.6+Math.sin(a)*q*1.1,.2+nr()*.18,.12,.18+nr()*.12,[0xb0aca4,0x8a8a8e,0xc8c4bc][i%3])}
  for(let i=0;i<6;i++)R.i('box',4.2+i*.2,.11,-2.4+i*.55,.5,.05,.4,0xb0aca4,.3);
  for(let i=0;i<10;i++){const a=i/10*6.283,x=5.6+Math.cos(a)*2.9,z=1.6+Math.sin(a)*1.8;R.i('con',x,.5,z,.1,1,.1,0x5a9a4a);R.i('blm',x,1.0,z,.14,.14,.14,[0xb06ae0,0x6a7ae0][i%2])}
  /* Beete: Tomaten, Blumen, Gemüse, Kräuter */
  const beet=(x,z,w,dd,rot,art)=>{const B=waRahmen(R,x,z,rot),b=B.g;[-1,1].forEach(s=>{box(w,.4,.12,HOLZ,0,.2,s*dd/2,b,true);box(.12,.4,dd,HOLZ,s*w/2,.2,0,b)});box(w-.1,.34,dd-.1,0x5a4030,0,.17,0,b);B.kasten(0,0,w,dd);
    for(let i=0;i<Math.round(w/.55);i++)for(let j=0;j<Math.round(dd/.55);j++){const px=-w/2+.3+i*.55,pz=-dd/2+.3+j*.55,q=B.P(px,pz),wp=R.P(q[0],q[1]);
      if(art==='tomate'){inst('cyl',wp[0],.85,wp[1],.03,1.1,.03,0xc8a070);inst('sph',wp[0],.8,wp[1],.25,.4,.25,0x4f8a3a);inst('sph',wp[0]+.1,.75,wp[1]+.1,.08,.08,.08,WA_ROT);inst('sph',wp[0]-.1,.95,wp[1],.07,.07,.07,0xe8502a)}
      else if(art==='blumen'){blumeI(wp[0],wp[1],(i+j)%6);if((i+j)%3===0)sonnenblume(wp[0]+.1,wp[1]+.1,1.6)}
      else if(art==='gemuese'){if((i+j)%2)kohl(wp[0],wp[1],.7);else{inst('sph',wp[0],.45,wp[1],.22,.12,.22,0x8ac860);inst('con',wp[0],.55,wp[1],.05,.3,.05,0x5aa04a)}}
      else{inst('sph',wp[0],.48,wp[1],.2,.16,.2,[0x6a9a5a,0x8ab86a,0x5a8a4a][(i+j)%3]);if((i+j)%2)inst('blm',wp[0],.62,wp[1],.08,.08,.08,0xb06ae0)}}};
  beet(-6.6,3.8,3.2,1.6,.35,'tomate');beet(-3.9,6.8,1.4,2.6,0,'blumen');beet(6.2,5.6,3.2,1.6,-.4,'gemuese');beet(-7.0,-4.4,1.6,3.0,0,'kraeuter');
  /* Gießende, Oma mit Korb, Vater füllt eine Kanne, Kind trägt eine Gießkanne */
  (function(){const m=waFig(R,4.6,7.3,2.4,6,{lang:1,haut:WA_HAUT[4]});m.ar.rotation.x=-.9;const k=grp(0,-.85,.25,m.ar);cyl(.22,.45,0x3a9a5a,0,0,0,k);const sp=cyl(.04,.6,0x3a9a5a,0,.1,.35,k);sp.rotation.x=1.1;
    waStrahl(g,[5.5,1.25,6.3],[5.95,.45,5.8],.12,9,1.3,0xbfe6f8,.05)})();
  (function(){const m=waFig(R,-6.0,5.6,Math.PI+.35,3,{hr:0xd8d8d8,lang:1,rock:0x6a4a8a,korb:1,haut:WA_HAUT[0]});armSchwung(m,'al',.9,.3,1.4,0)})();
  (function(){const m=waFig(R,4.9,-2.1,-2.3,1,{haut:WA_HAUT[2]});m.al.rotation.x=-.8;const k=grp(4.3,0,-2.5,g);cyl(.2,.4,0x3a9a5a,0,.2,0,k);cyl(.04,.5,0x3a9a5a,.25,.35,0,k).rotation.z=-1})();
  (function(){const B=pendel([R.P(3.5,-1.6),R.P(3.7,.6),R.P(4.0,2.8),R.P(4.1,4.2)],.35),w=wandelt(B,.9,0,{s:1,j:0x2fb5a8,hr:0xb5651d,st:'cap',haut:WA_HAUT[1]});const k=grp(.35,.75,.45,w);cyl(.18,.36,0x3b8fc4,0,0,0,k);cyl(.035,.45,0x3b8fc4,.22,.1,0,k).rotation.z=-1})();
  /* Bienen, Schmetterlinge, Vogelhäuschen, Blumen am Zaun */
  {const c=R.P(-5,5);biene(c[0],c[1],1.6,1.2,0,false);falter(c[0],c[1],2.2,1.4,1,0xf2c030);const c2=R.P(6,4.6);biene(c2[0],c2[1],1.4,1.1,2,true);falter(c2[0],c2[1],2.4,1.5,3,0xf47ab0)}
  nistkasten(...R.P(-8.2,-1.2),2.4,0);
  waStreu(R,40,7.6,9.2,(x,z,i)=>{if(i%5)blumeI(x,z,i%6);else gras(x,z,.7)},.6);
}

/* ---------- 7. Speicherbecken am Hang ---------- */
function ortSpeicherbecken(){const R=rahmen('Speicherbecken am Hang'),g=R.g;
  /* Hang hinter dem Becken mit Bäumen */
  sph(1,0x6ea84a,-2,-1.2,-25,g,14,5.6,6);R.kasten(-2,-25,26,10);
  for(let i=0;i<9;i++){const x=-12+i*2.8+nr(),z=-25+(nr()-.5)*4,y=5.6*Math.sqrt(Math.max(0,1-((x+2)/14)*((x+2)/14)-((z+25)/6)*((z+25)/6)))-1.4,s=.9+nr()*.4;R.i('cyl',x,y+1.2*s,z,.3*s,2.4*s,.3*s,0x6a4a30);R.i('sphT',x,y+3.6*s,z,1.9*s,1.7*s,1.9*s,[0x4f9a3e,0x3f8a3a,0x5aa04a][i%3])}
  /* Betonkante rund um das Becken */
  for(let i=0;i<64;i++){const a=(i+.5)/64*6.283,x=Math.cos(a)*(SEE.rx+1.0),z=Math.sin(a)*(SEE.rz+1.0);if(x>9&&Math.abs(z-3.4)<1.8)continue;R.i('box',x,.3,z,1.25,.45,.5,0xd8d4cc,Math.atan2(-Math.cos(a)*(SEE.rz+1.0),-Math.sin(a)*(SEE.rx+1.0)))}
  /* Einlaufbauwerk mit Gitter, davor strudelt Wasser */
  (function(){const e=grp(12.6,0,3.4,g);box(2.6,1.4,2.2,WA_BETON,0,.7,0,e,true);for(let i=0;i<9;i++)box(.06,1.0,.06,DUNKEL,-1.33,.75,-.9+i*.22,e);box(.08,.08,2.1,DUNKEL,-1.33,1.25,0,e);waGel(e,-1.3,-1.1,1.3,-1.1,1.4,.9);waGel(e,-1.3,1.1,1.3,1.1,1.4,.9);waGel(e,-1.3,-1.1,-1.3,1.1,1.4,.9);
    waSprudel(g,[[10.5,.18,3.4,.8]],12,WA_SCHAUM,.12,.7,.13);R.kasten(12.6,3.4,2.6,2.2)})();
  /* große Rohre zum Pumpspeicher-Häuschen und weiter hangabwärts in den Boden */
  [11.6,12.8].forEach(x=>{waRohr(g,x,.85,4.5,x,.85,8.4,.42,0x5a8aa8);[5.6,7.2].forEach(z=>box(.9,.5,.5,WA_BETON,x,.25,z,g));waRohr(g,x,.85,12.4,x+2.4,-.6,17.4,.42,0x5a8aa8);box(.9,.6,.5,WA_BETON,x+.9,.3,14.2,g)});R.kasten(12.2,6.4,2.4,3.8);R.linie(12.2,12.4,14,16,1.1);
  solarHaus(g,11,10.4,4,3.2,2.8,{rot:-Math.PI/2,wand:0xe8e4da,dach:0x4a6a5a,pv:1});R.kasten(11,10.4,4.1,3.3,-Math.PI/2);
  (function(){const f=grp(9.3,2.0,11.4,g);cyl(.45,.06,DUNKEL,0,0,0,f).rotation.z=Math.PI/2;const fl=grp(-.06,2.0,11.4,g);fl.position.x=9.3-.06;for(let k=0;k<3;k++)box(.04,.75,.14,0xe8eaec,0,0,0,fl).rotation.x=k*1.05;bewegt(fl,t=>{fl.rotation.x=t*5})})();
  (function(){const m=waFig(R,8.4,8.4,-Math.PI/2-.5,2,{j:0xf59e3f,h:0x2a3a5a,hr:0x2a1d14,haut:WA_HAUT[2],hut:'muetze',hutf:0xf2c030});waBlatt(m,0x2a2e36);armSchwung(m,'al',.5,.4,1.2,0)})();
  /* Pegel im Becken */
  (function(){const p=grp(-6,0,-5.6,g);cyl(.12,2.4,WEISS,0,1.2,0,p);for(let i=0;i<5;i++)box(.27,.08,.27,WA_ROT,0,.5+i*.4,0,p)})();
  /* Segelboot-Modell, Enten */
  (function(){const b=grp(0,0,0,scene);box(1.1,.25,.42,WEISS,0,.12,0,b);cone(.21,.3,WEISS,.66,.12,0,b).rotation.z=-Math.PI/2;cyl(.025,1.4,HOLZD,0,.9,0,b);const s=box(.7,1.1,.03,0xe0605a,-.2,.95,0,b);s.rotation.z=.1;schwimm(b,SEE.x,SEE.z,7.5,4.2,.25,0,.12)})();
  for(let i=0;i<3;i++){const d=ente(scene);d.scale.setScalar(1.1);leben(d);schwimm(d,SEE.x+(i-1)*2,SEE.z+(i-1)*.8,3.4+i*1.4,2+i*.8,.18+i*.05,i*2,.05)}
  /* Kind mit Fernsteuerung, Mutter; Spaziergänger am Nordufer; Bänke */
  (function(){const m=waFig(R,-5,9.9,Math.PI,4,{s:1,st:'cap'});m.al.rotation.x=m.ar.rotation.x=-1.1;box(.4,.12,.3,DUNKEL,0,-.82,.15,m.ar);cyl(.02,.5,0x2a2a2a,0,-.6,.3,m.ar)})();
  waFig(R,-6.6,10.6,Math.PI-.4,1,{lang:1,haut:WA_HAUT[2]});
  waBank(R,-4,-12.6,0);waBank(R,3,-12.6,0);waFig(R,-4.5,-12.55,0,5,{sitzt:1,hr:0x9a9a9a,y:.46,frei:1});waFig(R,-3.5,-12.55,0,6,{sitzt:1,lang:1,hr:0xd8d8d8,y:.46,frei:1});
  (function(){const P=[];for(let k=0;k<=14;k++){const a=Math.PI+.35+k/14*(Math.PI-.7);P.push([SEE.x+Math.cos(a)*(SEE.rx+2.4),SEE.z+Math.sin(a)*(SEE.rz+2.4)])}const B=pendel(P,.55);wandelt(B,1.2,0,{j:0x2fb5a8,hr:0x6b4626,haut:WA_HAUT[1]});wandelt(B,1.2,3,{j:0xe0605a,hr:0xe8c24a,lang:1,haut:WA_HAUT[3]});streif(hundM,B,1.2,B.L*.24,1)})();
  /* Wiese mit Schafen am Hang */
  [[-10,-12.4,0],[-12.4,-9.8,1],[9.2,-12.6,2],[11.6,-10.4,3],[7.2,-14.2,4]].forEach(q=>{const t=(q[2]===4?waLamm:waSchaf)(g);t.position.set(q[0],0,q[1]);t.rotation.y=q[2]*1.3;leben(t);R.k(q[0],q[1],q[2]===4?.5:.9)});
  waStreu(R,40,10.5,16.5,(x,z,i)=>{if(i%4)blumeI(x,z,(i>>2)%6);else gras(x,z,.7)},.6);waStreu(R,6,12,16,(x,z,i)=>busch(x,z,.8+nr()*.3));
  solarlaterne(...R.P(4,12.6));
}

function etappeWasser(){ortWasserkraftwerk();ortFischtreppe();ortKlaeranlage();ortWasserwerk();ortBiberbach();ortRegengarten();ortSpeicherbecken()}
/* ---------- Teil 40-wind.js ---------- */
/* ==================== Gebiet Wind und Sonne (Kürzel wi): Windpark, Windrad-Baustelle, Solarpark, Beerenfeld, Stromspeicher, Sonnen-Spielplatz, Windspiel-Garten ==================== */
const WI_HAUT=[0xe8b98f,0xc68a5e,0x8d5a3b,0xf2c9a5,0xa86f48,0xd8a07a];
const WI_WIESE=0x80b958,WI_KIES=0xd6cbb2,WI_BETON=0xc8c6be,WI_ORANGE=0xf28a1a;
const WI_UP=new THREE.Vector3(0,1,0),WI_V=new THREE.Vector3();
/* Halbkugel mit feiner Teilung für Hügel */
const WI_GKUPPE=new THREE.SphereGeometry(1,30,12,0,Math.PI*2,0,Math.PI/2);
/* Schaf (schaut nach +x): weiße Wolle, dunkler Kopf und dunkle Beine */
function wiSchafO(f){f=f||0xf2eee2;return {f:f,w:f,d:0x2a2420,hf:0x3a3430,nf:0x3a3430,lf:0x3a3430,ef:0x3a3430,sc:0x4a4440,h:.78,bl:.66,bh:.42,bw:.4,lr:.06,bauch:1,na:.5,nl:.22,nr:.14,hr:.17,hl:1.45,ht:.35,gr:.9,oh:.75,tr:.09,tl:1,tc:f,
  x:(g)=>{[[.3,.25,.2],[-.3,.3,-.2],[0,.36,0],[.4,.12,-.25],[-.45,.08,.25],[.1,.2,.3],[-.1,.18,-.32]].forEach(p=>sph(.3,f,p[0],.78+p[1],p[2],g))}}}
const wiSchaf=automerge(function(par,f){return vier(par,wiSchafO(f))});
/* unbewegtes Schaf: ganz verschmolzen (ein Zeichenaufruf) */
function wiSchafStill(par,f){const g=vier(par,wiSchafO(f));g.userData.anim=null;vmVerschm(g);return g}
/* Seil oder Schnur m (Zylinder der Höhe 1) zwischen Punkt a und b spannen */
function wiSpann(m,a,b){const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],L=Math.hypot(dx,dy,dz)||.001;m.position.set((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2);WI_V.set(dx/L,dy/L,dz/L);m.quaternion.setFromUnitVectors(WI_UP,WI_V);m.scale.y=L}
function wiSeil(par,col,r,a,b){const m=cyl(r||.03,1,col||0x3a3a3a,0,0,0,par);if(a&&b)wiSpann(m,a,b);return m}
/* Figur im Ort mit Hautton */
function wiF(R,lx,lz,rot,o,i){o.haut=o.haut||WI_HAUT[(i||0)%6];return rfig(R,lx,lz,rot,o)}
function wiFg(par,lx,lz,rot,o,i){o.haut=o.haut||WI_HAUT[(i||0)%6];return mfig(lx,lz,rot,o,par)}
/* Helm und Warnweste */
function wiHelm(m,f){sph(.56,f||0xf2c030,0,.2,0,m.kopf,1,.7,1);cyl(.64,.05,f||0xf2c030,0,.14,.05,m.kopf)}
function wiWeste(m,f){box(.8,.72,.28,f||WI_ORANGE,0,1.32,0,m.g);box(.82,.08,.3,0xeeeee6,0,1.15,0,m.g)}
/* Tier läuft auf einer Runde (Punkte lokal in par) */
function wiTierLauf(par,fn,P,v,ph,sk){const w=grp(0,0,0,par),a=fn(w);if(sk)a.scale.setScalar(sk);const B=bahn(P);
  bewegt(w,t=>{const p=B.at(t*v+(ph||0));w.position.x=p[0];w.position.z=p[1];w.rotation.y=Math.atan2(-p[3],p[2]);if(a.userData.anim)a.userData.anim(t+(ph||0))});return w}
/* Mensch geht eine Runde (Punkte lokal in par) */
function wiGeher(par,P,v,ph,o,i){o.haut=o.haut||WI_HAUT[(i||0)%6];const w=grp(0,0,0,par),m=mfig(0,0,0,Object.assign({s:1.3},o),w),B=bahn(P);
  bewegt(w,t=>{const p=B.at(t*v+ph);w.position.x=p[0];w.position.z=p[1];w.rotation.y=Math.atan2(p[2],p[3]);const q=Math.sin(t*5.5+ph)*.6;m.bl.rotation.x=q;m.br.rotation.x=-q;if(!o.haelt){m.al.rotation.x=-q*.5;m.ar.rotation.x=q*.5}});return m}
/* Ellipse als Punktliste */
function wiEll(cx,cz,rx,rz,n){const P=[];n=n||20;for(let i=0;i<n;i++){const a=i/n*6.283;P.push([cx+Math.cos(a)*rx,cz+Math.sin(a)*rz])}return P}
/* Blinklicht mit eigenem Material */
function wiLicht(par,x,y,z,an,aus,v,ph,r){const m=new THREE.Mesh(gSph,new THREE.MeshBasicMaterial({color:an}));m.position.set(x,y,z);m.scale.setScalar(r||.12);par.add(m);bewegt(m,t=>{m.material.color.setHex(Math.sin(t*(v||3)+(ph||0))>0?an:aus)});return m}
/* Gras, Blumen und Steine als Instanzen in einem Kreisring des Orts; frei(lx,lz) sagt, ob dort etwas wachsen darf */
function wiBewuchs(R,n,r0,r1,frei,yf){for(let i=0;i<n;i++){const a=i*2.39996,q=r0+(r1-r0)*(((i*61)%100)/100),lx=Math.cos(a)*q,lz=Math.sin(a)*q;if(frei&&!frei(lx,lz))continue;const y=yf?yf(lx,lz):0;
  if(i%5===0)R.i('blm',lx,y+.35,lz,.16,.12,.16,BLF[i%6]);else if(i%7===0)R.i('sph',lx,y+.12,lz,.3,.2,.26,0x9aa0a6,i);else R.i('con',lx,y+.3,lz,.09,.6+(i%3)*.15,.09,i%2?0x4aa040:0x5ab048)}}
/* Weidezaun-Stück aus Pfosten und zwei Latten (Instanzen), mit Hindernis */
function wiZaun(R,ax,az,bx,bz,col,h){h=h||1.1;const L=Math.hypot(bx-ax,bz-az),n=Math.max(1,Math.round(L/2.2)),ry=Math.atan2(-(bz-az),bx-ax);
  for(let i=0;i<=n;i++){const f=i/n;R.i('cyl',ax+(bx-ax)*f,h/2,az+(bz-az)*f,.08,h,.08,col||HOLZD)}
  [h*.45,h*.85].forEach(y=>R.i('box',(ax+bx)/2,y,(az+bz)/2,L,.08,.05,col||HOLZ,ry));R.linie(ax,az,bx,bz,.15)}

/* ---------- 1. Windpark auf dem Höhenzug ---------- */
function ortWindpark(){const R=rahmen('Windpark auf dem Höhenzug'),g=R.g;
  R.sch(0,0,21.6,WI_WIESE,.05);
  /* Hügel: Kugelabschnitt (Mitte cx,cz; Halbachsen rx, rz; Höhe h über dem Boden) */
  const H={cx:-4,cz:-8,rx:17,rz:12,h:7.5,t:4},sy=H.h+H.t,kk=Math.sqrt(1-Math.pow(H.t/sy,2));
  const hy=(lx,lz)=>{const u=1-Math.pow((lx-H.cx)/H.rx,2)-Math.pow((lz-H.cz)/H.rz,2);return u>0?Math.max(0,-H.t+sy*Math.sqrt(u)):0};
  const amH=(lx,lz,m)=>Math.pow((lx-H.cx)/(H.rx*kk),2)+Math.pow((lz-H.cz)/(H.rz*kk),2)<(m||1);
  {const k=mesh(WI_GKUPPE,0x6fae4a,H.cx,-H.t,H.cz,H.rx,sy,H.rz,g);k.receiveShadow=true;
    let pa=null;for(let i=0;i<=30;i++){const a=i/30*6.283,lx=H.cx+Math.cos(a)*H.rx*kk*.97,lz=H.cz+Math.sin(a)*H.rz*kk*.97;if(pa)R.linie(pa[0],pa[1],lx,lz,.3);pa=[lx,lz]}}
  /* Bewuchs auf dem Hügel und auf der Wiese */
  for(let i=0;i<340;i++){const a=i*2.39996,q=Math.sqrt(((i*37)%100)/100)*.93,lx=H.cx+Math.cos(a)*H.rx*kk*q,lz=H.cz+Math.sin(a)*H.rz*kk*q,y=hy(lx,lz);
    if(i%4===0)R.i('blm',lx,y+.3,lz,.2,.14,.2,BLF[i%6]);else if(i%13===0)R.i('sph',lx,y+.15,lz,.55,.34,.45,0x9aa0a6,i);else if(i%9===0)R.i('blm',lx,y+.12,lz,.7,.25,.6,0x5a9a3a,i);else R.i('con',lx,y+.28,lz,.1,.6,.1,i%2?0x4aa040:0x62b04c)}
  [[-12,-14,1.2],[3,-15,1],[-16,-4,1.1],[6,-3,.9],[-9,-1,.8],[-2,-2,.7],[-17,-11,.9],[-7,-17,1],[7,-11,.8],[-11,-6,.7]].forEach(p=>{const y=hy(p[0],p[1]);R.i('sph',p[0],y+.5*p[2],p[1],.9*p[2],.75*p[2],.9*p[2],0x3f8a3a);R.i('sph',p[0]+.5,y+.4*p[2],p[1]+.3,.6*p[2],.5*p[2],.6*p[2],0x56a04a)});
  wiBewuchs(R,260,4,21,(lx,lz)=>!amH(lx,lz,1.08)&&!(Math.abs(lx)<3&&lz>8)&&Math.hypot(lx-12,lz-4)>3.5);
  /* Schotterweg vom Stichweg zum vorderen Windrad, Platz um den Turm */
  box(3,.06,13,WI_KIES,0,.08,15.6,g).receiveShadow=true;{const b=box(2.6,.06,9.8,WI_KIES,5.8,.085,6.8,g);b.rotation.y=Math.atan2(8.5,-4.5)}
  R.sch(12,4,3.8,WI_KIES,.09);
  /* Windrad A oben auf dem Hügel, mit Wartungskorb am Turm */
  const hA=grp(-4,hy(-4,-8)-.25,-8,g),A=windrad(hA,0,0,34,0,.42,0);R.k(-4,-8,1.4);
  (function(){const s=34/40,top=34+1*s,K=grp(-2.1,8,0,hA);box(1.3,.12,1.2,0xd8dadc,0,0,0,K);[[-.6,0],[.6,0]].forEach(p=>box(.06,1.1,1.2,0xf2c030,p[0],.55,p[1],K));[-.6,.6].forEach(z=>box(1.3,.06,.06,0xf2c030,0,1.1,z,K));
    const m=wiFg(K,0,0,Math.PI/2,{j:0xe0605a,h:0x3a3a4a,hr:0x2a1d14,st:'pferd',s:1.2},1);wiHelm(m,0xf4f4f0);armSchwung(m,'ar',.4,.3,2,0);
    const sl=wiSeil(hA,0x3a3a3a,.03);const kr=box(.4,.4,.6,METALL,-1.7,top-.6,0,hA);
    bewegt(K,t=>{const y=6+(Math.sin(t*.12)*.5+.5)*14;K.position.y=y;wiSpann(sl,[-2.05,top-.8,0],[-2.05,y+1.15,0])})})();
  /* Windrad B auf der Schulter des Hügels */
  const hB=grp(-15,hy(-15,-11)-.45,-11,g);windrad(hB,0,0,30,0,.56,1.3);R.k(-15,-11,1.2);
  /* Windrad C vorn auf der Wiese: Tür offen, Leiter innen, Treppe, Technikerin oben auf der Gondel */
  const C=windrad(g,12,4,28,0,.7,2.2),s=28/40;R.k(12,4,1.5);
  (function(){const t=C.g,rr=1.4*s;box(1.0,2.1,.16,DUNKEL,0,1.6,rr-.02,t);[-.5,.5].forEach(x=>box(.08,2.2,.1,0xb8bcc0,x,1.6,rr+.12,t));box(1.08,.1,.1,0xb8bcc0,0,2.7,rr+.12,t);
    [-.26,.26].forEach(x=>box(.05,2.0,.05,0xc8ccd0,x,1.6,rr+.1,t));for(let i=0;i<5;i++)box(.5,.05,.05,0xe8ecf0,0,.8+i*.4,rr+.1,t);
    const d=box(.06,2.05,.95,WEISS,.55,1.6,rr+.5,t);d.rotation.y=-.15;sph(.05,0x8a8a8a,.6,1.6,rr+.9,t);
    box(1.8,.12,1.3,0x9aa0a6,0,.5,rr+.75,t);for(let i=0;i<3;i++)box(1.2,.1,.32,0x9aa0a6,0,.38-i*.13,rr+1.55+i*.3,t);R.kasten(12,4+rr+1.1,2,2.2);
    [-.85,.85].forEach(x=>{box(.05,.9,.05,0xd8dadc,x,.95,rr+1.35,t);box(.05,.05,1.3,0xd8dadc,x,1.38,rr+.75,t)});
    /* Verteilerkasten und Kabelgraben-Deckel */
    box(1.2,1.2,.6,GRUEND,2.4,.6,.6,t);box(1.3,.08,.7,0x3a5a3a,2.4,1.24,.6,t);R.k(14.4,4.6,.8);
    /* Technikerin auf der Gondel */
    const y0=28+1*s+1.1*s,G=grp(0,y0,-.42,t);[-1,1].forEach(q=>{box(.05,.05,3.4,0xf2c030,q*.72,.8,0,G);box(1.5,.05,.05,0xf2c030,0,.8,q*1.7,G)});[[-.72,-1.7],[.72,-1.7],[-.72,1.7],[.72,1.7]].forEach(p=>box(.05,.8,.05,0xf2c030,p[0],.4,p[1],G));
    const m=wiFg(G,0,-.6,0,{j:WI_ORANGE,h:0x2a3a5a,hr:0xe8c24a,st:'zoepfe',s:1.15},3);wiHelm(m,0xf4f4f0);armSchwung(m,'al',2.6,.35,3,0)})();
  /* Besuchergruppe mit Führerin am vorderen Windrad */
  (function(){const f=wiF(R,6.8,11.4,Math.atan2(5.2,-7.4),{j:GRUEN,h:0x3a3a4a,hr:0x6b4626,lang:1,s:1.35},0);armSchwung(f,'ar',2.4,.2,1.3,0);
    [[4.6,13.6,0],[6.2,14.8,1],[8.2,14.2,2],[4.2,16.2,3],[9.6,12.6,4]].forEach((p,i)=>{const k=wiF(R,p[0],p[1],Math.atan2(12-p[0],4-p[1]),{j:JKF[(i+2)%8],h:0x3a3a4a,hr:HRF[i%6],st:STF[i%4],ruck:i%2?0x3b6fc4:0xe0a030,s:i===4?1.3:1},i+1);if(i===1)armSchwung(k,'ar',2.5,.35,2.4,1);if(i===4)k.ar.rotation.x=-1.4})})();
  /* Wartungsfahrzeug */
  (function(){const a=auto(g,0xf4f2ec);a.position.set(16.8,0,10.8);a.rotation.y=.5;box(3.82,.16,1.72,GRUEN,0,.72,0,a);R.kasten(16.8,10.8,3.9,1.9,.5)})();
  /* Picknick der Familie auf der Wiese */
  (function(){const p=grp(-11,0,9,g);box(3.2,.04,2.6,0xe0605a,0,.07,0,p);for(let i=0;i<4;i++)for(let k=0;k<3;k++)if((i+k)%2===0)box(.8,.02,.86,0xf6f2ea,-1.2+i*.8,.1,-.86+k*.86,p);
    korb(.2,.2,0xd8302a,p);[[-.6,.5],[.9,-.4],[-.2,-.6]].forEach(q=>{cyl(.22,.03,WEISS,q[0],.11,q[1],p);sph(.1,0xf2c030,q[0],.17,q[1],p)});cyl(.1,.4,0x3b8fc4,1.1,.3,.5,p);
    wiFg(p,-1.5,-.4,Math.PI/2,{j:0x9b6fd0,h:0x3a3a4a,hr:0x2a1d14,lang:1,s:1.3,sitzt:1,y:.07},2);wiFg(p,1.6,.2,-Math.PI/2,{j:0x3b8fc4,h:0x4a4a5a,hr:0xb5651d,bart:1,bartf:0xb5651d,s:1.3,sitzt:1,y:.07},4);
    const k=wiFg(p,.2,1.4,Math.PI,{j:0xffd45e,h:0x3a3a4a,hr:0xe8c24a,st:'zoepfe',s:.95,sitzt:1,y:.07},0);armSchwung(k,'ar',1.2,.4,3,0);R.kasten(-11,9,3.4,2.8)})();
  /* Kind rennt mit Ball um die Decke, Hund springt mit */
  wiGeher(g,wiEll(-11,9,3.4,2.9,18),1.6,0,{j:0xe0605a,h:0x2a3a5a,hr:0x1b1410,st:'cap',s:1},5);
  wiTierLauf(g,hundM,wiEll(-11.4,9.2,4,3.6,18),1.8,1.2);
  /* Bank am Hügelfuß mit zwei Älteren */
  (function(){const b=grp(-6,0,6.6,g);b.rotation.y=.25;box(2.4,.15,.7,HOLZ,0,.6,0,b);box(2.4,.55,.1,HOLZ,0,1,-.32,b);[-1,1].forEach(q=>box(.14,.6,.6,HOLZD,q,.3,0,b));
    wiFg(b,-.55,0,0,{j:0x2fb5a8,h:0x4a4a5a,hr:0x9a9a9a,s:1.3,sitzt:1},1);wiFg(b,.55,0,0,{j:0xf59e3f,h:0x3a3a4a,hr:0xd8d8d8,lang:1,s:1.25,sitzt:1},3);R.kasten(-6,6.6,2.5,.9,.25)})();
  /* Weide mit Kühen und Schafen an der Nordseite (lx groß), Tränke */
  wiZaun(R,8,-2.6,17,-2.6);wiZaun(R,17,-2.6,19.2,-9);wiZaun(R,19.2,-9,15.4,-15.6);
  trog(...R.P(14.6,-4.2),R.ry+.3,0x4aa3d8);
  [[12.6,-9,1.2],[16.4,-9.6,2]].forEach(q=>{const t=kuhM(g);t.position.set(q[0],0,q[1]);t.rotation.y=q[2];leben(t);R.k(q[0],q[1],1.3)});
  wiTierLauf(g,kuhM,wiEll(14.2,-12.6,1.6,1,16),.3,0);
  [[-8,-16,.4],[-1,-17,2],[2,-12,-1],[-10,-3,1],[-13,-8,2.5],[4,-6,.2],[-6,-13,-2]].forEach((q,i)=>{const t=wiSchafStill(g);t.position.set(q[0],hy(q[0],q[1])-.1,q[1]);t.rotation.y=q[2]});
  [[15,-7.4,1,1.4,.9],[6,6.6,.6,2,1.2]].forEach((q,i)=>wiTierLauf(g,wiSchaf,wiEll(q[0],q[1],q[3],q[4],16),.4,i*3,q[2]));
  wiTierLauf(g,wiSchaf,wiEll(-14,4,3,1.6,18),.55,2);
  {const t=wiSchafStill(g);t.position.set(-17,0,2.4);t.rotation.y=2.2;R.k(-17,2.4,.8)}
  /* Schmetterlinge über der Wiese */
  falter(...R.P(-6,12),3,1.6,0,0xf6d030);falter(...R.P(8,-6),3,1.8,2,0xffffff);
  [[-19,6],[19,4],[-18,14],[14,16]].forEach(p=>{const q=R.P(p[0],p[1]);busch(q[0],q[1],1)});}

/* ---------- 2. Windrad-Baustelle mit Riesenkran ---------- */
function ortWindBaustelle(){const R=rahmen('Windrad-Baustelle mit Riesenkran'),g=R.g;
  R.sch(0,0,14.6,0xcfc2a2,.07);
  for(let i=0;i<26;i++){const a=i*2.4,q=3+((i*47)%100)/100*10;R.i('box',Math.cos(a)*q,.08,Math.sin(a)*q,1.4,.03,.35,0xb8a888,a)}
  /* Fundament und halb gebauter Turm aus Ringen */
  const TX=-3,TZ=-5;cyl(3.4,.6,0xb0aea6,TX,.3,TZ,g,true);cyl(3.5,.08,0x9a988e,TX,.62,TZ,g);
  [[2.2,0xe8e8e4],[2.05,0xf2f2ee],[1.9,0xe8e8e4]].forEach((q,i)=>{cyl(q[0],5,q[1],TX,.6+2.5+i*5,TZ,g,true);cyl(q[0]+.08,.18,0x8a8e94,TX,.6+5+i*5,TZ,g)});
  box(1,2,.2,DUNKEL,TX,1.7,TZ+2.12,g);R.k(TX,TZ,3.5);
  const TOP=15.6+.18;const ring=new THREE.Mesh(new THREE.TorusGeometry(1.85,.05,4,22),mat(0xf2c030));ring.rotation.x=Math.PI/2;ring.position.set(TX,TOP+1,TZ);g.add(ring);
  for(let i=0;i<8;i++){const a=i/8*6.283;cyl(.04,1,0xf2c030,TX+Math.cos(a)*1.85,TOP+.5,TZ+Math.sin(a)*1.85,g)}
  (function(){const m=wiFg(g,TX-.7,TZ+.5,.8,{j:0x3b6fc4,h:0x3a3a4a,hr:0x2a1d14,s:1.2,y:TOP},2);wiHelm(m);wiWeste(m);armSchwung(m,'ar',2.4,.5,2.2,0);
    const n=wiFg(g,TX+.8,TZ-.3,-1.2,{j:0x4caf6a,h:0x3a3a4a,hr:0xb5651d,st:'pferd',s:1.2,y:TOP},4);wiHelm(n,0xf4f4f0);wiWeste(n);armSchwung(n,'al',1,.3,1.5,1)})();
  /* Absperrung rund um den Turm, vorn offen */
  for(let i=0;i<12;i++){const a=i/12*6.283;if(Math.sin(a)>.8)continue;const x=TX+Math.cos(a)*5,z=TZ+Math.sin(a)*5,tx=-Math.sin(a),tz=Math.cos(a),ry=Math.atan2(-tz,tx);
    [-.8,.8].forEach(o=>R.i('box',x+tx*o,.45,z+tz*o,.08,.9,.08,0xe8e8e0,ry));R.i('box',x,.8,z,1.9,.2,.06,0xe0302a,ry);R.i('box',x,.5,z,1.9,.2,.06,0xf4f4f0,ry);R.linie(x-tx*.9,z-tz*.9,x+tx*.9,z+tz*.9,.12)}
  /* Gittermast-Kran mit drehendem Ausleger und hängendem Turmring */
  const KX=7,KZ=-7,KH=32,KW=1.8;box(4.6,1.2,4.6,WI_BETON,KX,.6,KZ,g,true);R.kasten(KX,KZ,4.6,4.6);
  [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>cyl(.1,KH-1.2,0xf2c030,KX+p[0]*KW/2,1.2+(KH-1.2)/2,KZ+p[1]*KW/2,g,true));
  for(let y=1.2;y<KH-1;y+=2.5){[-1,1].forEach(s2=>{R.i('box',KX,y,KZ+s2*KW/2,KW,.08,.08,0xf2c030);R.i('box',KX+s2*KW/2,y,KZ,.08,.08,KW,0xf2c030)});
    const L=Math.hypot(KW,2.5),a=Math.atan2(2.5,KW);[-1,1].forEach(s2=>{box(L,.07,.07,0xe8b020,KX,y+1.25,KZ+s2*KW/2,g).rotation.z=a*s2;const d=box(.07,.07,L,0xe8b020,KX+s2*KW/2,y+1.25,KZ,g);d.rotation.x=-a*s2})}
  /* Kabine */
  (function(){const c=grp(KX,KH-1.2,KZ+1.4,g);box(1.6,1.6,1.2,0xf2c030,0,0,0,c);glas(1.5,1,.05,0,.15,.62,c);wiFg(c,0,0,0,{j:0x3b6fc4,h:0x3a3a4a,hr:0x6b4626,s:.6,y:-.6},5)})();
  const top=grp(KX,KH,KZ,g),basis=Math.atan2(-(TZ-KZ),TX-KX),Ld=Math.hypot(TX-KX,TZ-KZ);
  box(26,.12,.12,0xf2c030,8,0,.6,top);box(26,.12,.12,0xf2c030,8,0,-.6,top);box(24,.12,.12,0xf2c030,8,1.3,0,top);
  for(let i=0;i<12;i++){const x=-4.5+i*2.1,b=box(1.6,.07,.07,0xe8b020,x,.65,0,top);b.rotation.z=i%2?.8:-.8}
  box(8,.14,1.4,0xf2c030,-4,0,0,top);[0,1,2].forEach(i=>box(1.2,1.6,1.4,WI_BETON,-6.8+i*1.25,-.8,0,top));cone(.6,3,0xf2c030,0,2.6,0,top);
  wiLicht(top,20.9,.2,0,0xff3020,0x5a1a10,2.5,0,.16);wiLicht(top,0,4.2,0,0xff3020,0x5a1a10,2.5,1.5,.16);
  const kat=box(1,.4,1.2,0x6a6e74,Ld,-.3,0,top);const hz=grp(Ld,-.5,0,top),sl=cyl(.04,1,0x2a2a2a,0,0,0,hz);
  const last=grp(0,-6.6,0,hz);box(.5,.4,.3,0xe0302a,0,1.7,0,last);[-1,1].forEach(q=>{const s2=cyl(.025,2.4,0x2a2a2a,q*.9,.6,0,last);s2.rotation.z=q*.6});cyl(1.75,4.6,0xf2f2ee,0,-2.3,0,last);cyl(1.83,.16,0x8a8e94,0,-4.6,0,last);
  bewegt(top,t=>{top.rotation.y=basis+Math.sin(t*.09)*.65;hz.rotation.z=Math.sin(t*.7)*.03;hz.rotation.x=Math.sin(t*.53)*.03;wiSpann(sl,[0,0,0],[0,-4.7,0])});
  /* Tieflader mit Rotorblatt */
  (function(){const l=grp(10,0,0,g);box(2.4,.5,12.6,0x3a4048,0,.9,-1.2,l,true);for(let i=0;i<4;i++)[-1,1].forEach(q=>{const w=cyl(.45,.35,0x2a2a2a,q*1.05,.45,-6.6+i*1.1,l);w.rotation.z=Math.PI/2});
    const k=grp(0,0,6.2,l);box(2.4,2.6,2.2,0xf4f2ec,0,1.85,0,k,true);box(2.42,.5,2.22,GRUEN,0,.85,0,k);box(2.3,1,.06,FENSTER,0,2.4,1.11,k);[-1,1].forEach(q=>{const w=cyl(.5,.35,0x2a2a2a,q*1.05,.5,.2,k);w.rotation.z=Math.PI/2});sph(.14,0xfff6c0,-.8,1.2,1.12,k);sph(.14,0xfff6c0,.8,1.2,1.12,k);wiLicht(k,0,3.25,0,WI_ORANGE,0x6a3a10,4,0,.18);
    const b=grp(0,1.6,-1,l);cyl(.75,1.6,0xf4f6f8,0,0,4.2,b).rotation.x=Math.PI/2;box(1.4,.42,6.6,0xf4f6f8,0,0,-.2,b);box(1,.32,3.4,0xf4f6f8,0,0,-5,b);box(.6,.26,1.4,0xe0443a,0,0,-7.3,b);
    [-3,1,4].forEach(z=>box(1.8,.6,.4,0xf2c030,0,-.25,z,b));R.kasten(10,0,2.8,15.6)})();
  /* zweites Rotorblatt auf gelben Gestellen */
  (function(){const b=grp(-10.4,0,1.4,g);[-3.6,0,3.8].forEach(z=>{box(1.8,.12,.5,0xf2c030,0,1.1,z,b);[-.8,.8].forEach(x=>box(.12,1.1,.12,0xf2c030,x,.55,z,b))});
    cyl(.7,1.4,0xf4f6f8,0,1.75,5.2,b).rotation.x=Math.PI/2;box(1.3,.4,5,0xf4f6f8,0,1.6,2.2,b);box(.9,.3,3.8,0xf4f6f8,0,1.55,-2.2,b);box(.5,.24,1.4,0xe0443a,0,1.5,-4.8,b);R.kasten(-10.4,1.4,2,11.6)})();
  /* Maschinenhaus (Gondel) und Nabe warten auf Holzbalken */
  (function(){const n=grp(1.2,0,-11.6,g);[-1.8,1.8].forEach(x=>box(.6,.5,3.2,0x9a6a3a,x,.25,0,n));box(6,2.6,2.8,0xeef0f2,0,1.8,0,n,true);box(6.02,.3,2.82,GRUEN,0,.65,0,n);sph(1.3,0xeef0f2,-3.6,1.9,0,n,1.2,1,1);
    [0,2.094,4.188].forEach(a=>{const s2=cyl(.5,1,0xeef0f2,-3.8,1.9+Math.cos(a)*1.4,Math.sin(a)*1.4,n);s2.rotation.x=a});R.kasten(1.2,-11.6,7.4,3)})();
  /* Container der Bauleitung, gestapelt, mit Treppe */
  (function(){const c=grp(-8.4,0,-10.4,g);c.rotation.y=.35;box(6,2.6,2.4,0xf4f2ec,0,1.3,0,c,true);box(6,2.6,2.4,0x3b8fc4,0,3.95,0,c,true);
    [-1.8,0,1.8].forEach(x=>{box(1,.8,.06,FENSTER,x,1.6,1.22,c);box(1,.8,.06,FENSTER,x,4.2,1.22,c)});box(.9,2,.06,0x7a8a9a,2.5,1.05,1.22,c);
    for(let i=0;i<7;i++)box(1,.08,.4,METALL,-3.6,.3+i*.4,.8-i*.32,c);box(1,.1,1.2,METALL,-3.6,2.68,-1.5,c);box(.05,1,3.2,METALL,-4.1,3.1,-.3,c);R.kasten(-8.4,-10.4,7.4,2.8,.35)})();
  (function(){const m=wiF(R,-9.6,-7.4,.3,{j:0xf4f2ec,h:0x2a3a5a,hr:0x9a9a9a,s:1.35},1);wiHelm(m,0xf4f4f0);m.ar.rotation.x=-1;box(.5,.04,.36,0xf6f2ea,0,-.82,.18,m.ar)})();
  /* Betonmischer: Trommel dreht sich */
  (function(){const t=grp(4.4,0,4.4,g);t.rotation.y=-.12;box(6,.4,2.2,0x3a4048,0,.85,0,t,true);const k=grp(2.4,0,0,t);box(1.6,2.4,2.2,0xf4f2ec,0,1.9,0,k);box(.06,1,2,FENSTER,.81,2.4,0,k);
    [[-2.2,1],[-.8,1],[2.4,1],[-2.2,-1],[-.8,-1],[2.4,-1]].forEach(p=>{const w=cyl(.48,.32,0x2a2a2a,p[0],.48,p[1],t);w.rotation.x=Math.PI/2});
    const tr=grp(-1,2.15,0,t);tr.rotation.z=.25;const tt=grp(0,0,0,tr);const d1=cyl(1,2.6,WI_ORANGE,0,0,0,tt);d1.rotation.z=Math.PI/2;const d2=cone(1,1.2,WI_ORANGE,-1.9,0,0,tt);d2.rotation.z=Math.PI/2;
    for(let i=0;i<4;i++){const s2=box(2.62,.12,.14,0xf4f2ec,0,Math.cos(i*1.57)*1.0,Math.sin(i*1.57)*1.0,tt)}bewegt(tt,t2=>{tt.rotation.x=t2*1.4});R.kasten(4.4,4.4,6.2,2.4,-.12)})();
  /* Bauleute: Einweiser mit Kelle-Arm, Mann trägt Brett, Frau an der Ladung */
  (function(){const m=wiF(R,-.6,-.2,-.6,{j:0x3a3a4a,h:0x2a3a5a,hr:0x2a1d14,s:1.35},2);wiHelm(m);wiWeste(m);armSchwung(m,'ar',2.2,.6,1.6,0);
    const f=wiF(R,8.2,-4,Math.PI/2,{j:0x9b6fd0,h:0x3a3a4a,hr:0xe8c24a,st:'pferd',s:1.3},3);wiHelm(f,0xf4f4f0);wiWeste(f);armSchwung(f,'ar',1.2,.4,2,0);
    const w=wiGeher(g,[[-3.6,5.4],[-.2,1.6],[3,-1.6],[-.6,1.2]],1.1,0,{j:0x2fb5a8,h:0x3a3a4a,hr:0x6b4626,s:1.3,haelt:1},4);wiHelm(w);wiWeste(w);w.al.rotation.x=-1.4;w.ar.rotation.x=-1.4;box(.3,.08,3,0xc8a070,0,1.55,.75,w.g)})();
  /* Besucherin mit Kind hinter dem Band */
  (function(){wiF(R,-6.8,8.6,Math.PI*.85,{j:0xe0605a,h:0x3a3a4a,hr:0x1b1410,lang:1,s:1.3},2);const k=wiF(R,-5.6,9.2,Math.PI*.9,{j:0xffd45e,h:0x3a3a4a,hr:0xb5651d,st:'cap',s:1},0);k.ar.rotation.x=-2.6})();
  /* Kabeltrommeln, Paletten mit Säcken, Werkzeugkiste */
  [[-13.2,-4.6],[-12.4,-7]].forEach(p=>{const t=grp(p[0],0,p[1],g);[-.45,.45].forEach(z=>{const c=cyl(.9,.1,0x9a6a3a,0,.9,z,t);c.rotation.x=Math.PI/2});const k=cyl(.6,.8,0x2a2a2a,0,.9,0,t);k.rotation.x=Math.PI/2;R.k(p[0],p[1],1)});
  [[3.6,-4.6],[5,10.6]].forEach((p,i)=>{box(1.2,.15,1,0xc8a070,p[0],.08,p[1],g);for(let k=0;k<4;k++)box(.5,.25,.42,0xe8e0cc,p[0]-.28+(k%2)*.56,.3+(k>>1)*.25,p[1],g);R.k(p[0],p[1],.8)});
  box(.8,.4,.45,0xd8302a,-1.6,.2,-8.8,g);box(.82,.06,.47,0x2a2a2a,-1.6,.42,-8.8,g);
  /* Bauzaun hinten und Kleinteile */
  [[-13,-4,-9,-11],[12,-9,13.8,-3]].forEach(q=>wiZaun(R,q[0],q[1],q[2],q[3],0xa8b0b8,2));
  [[-12.8,5.6],[12.2,6.4],[-4,-13.6],[13,-6]].forEach(p=>{R.i('cyl',p[0],.5,p[1],.5,1,.5,0x8a5a32);R.k(p[0],p[1],.6)});
  for(let i=0;i<5;i++)R.i('con',-12.6+i*.7,.4,8.4-i*.4,.25,.8,.25,i%2?WI_ORANGE:0xf4f4f0);
  [[-11.2,8.6],[11.4,8.8],[-13.6,1.2],[13.8,2]].forEach(p=>{const q=R.P(p[0],p[1]);busch(q[0],q[1],.95)});}

/* ---------- 3. Solarpark mit Schafen ---------- */
function ortSolarpark(){const R=rahmen('Solarpark mit Schafen'),g=R.g;
  R.sch(0,0,17.6,0x7cb656,.05);
  const REIHEN=[7,1,-5,-11],TI=.45,DT=3.0,yL=.95,yH=yL+DT*Math.tan(TI);
  /* Modulreihen nach Süden (lokal -z) geneigt, Mittelgang frei */
  REIHEN.forEach((rz,ri)=>{const W=Math.sqrt(17*17-rz*rz)-1.4;[-1,1].forEach(sd=>{const x0=2.3,x1=W,w=x1-x0,cx=sd*(x0+x1)/2;
    const p=grp(cx,(yL+yH)/2,rz,g);p.rotation.x=-TI;const L=DT/Math.cos(TI);box(w,.08,L,PV,0,0,0,p);
    const n=Math.max(1,Math.round(w/2.2));for(let i=1;i<n;i++)box(.05,.1,L,PVR,-w/2+i*w/n,0,0,p);box(w,.1,.05,PVR,0,0,0,p);[-1,1].forEach(q=>{box(w+.06,.11,.06,PVR,0,0,q*L/2,p);box(.06,.11,L,PVR,q*w/2,0,0,p)});
    for(let x=x0+.4;x<=x1;x+=2.6){const xx=sd*x;R.i('cyl',xx,yL/2,rz-1.35,.06,yL,.06,METALL);R.i('cyl',xx,yH/2,rz+1.35,.06,yH,.06,METALL);R.i('box',xx,(yL+yH)/2-.2,rz,.06,.06,.9,METALL)}
    R.linie(sd*x0,rz,sd*x1,rz,1.45)})});
  /* Zaun mit offenem Tor zum Eingang */
  (function(){let pa=null;const n=40;for(let i=0;i<=n;i++){const a=Math.PI/2+.17+i/n*(6.283-.34),x=Math.cos(a)*17.2,z=Math.sin(a)*17.2;if(pa)wiZaun(R,pa[0],pa[1],x,z,0x8a9098,1.6);pa=[x,z]}
    [-1,1].forEach(q=>{const t=grp(q*2.9,0,17,g);t.rotation.y=q*.9;box(2.4,1.4,.06,0x9aa4ae,q*1.2,.85,0,t);R.i('cyl',q*2.9,.9,17,.12,1.8,.12,0x6a7078)})})();
  /* Gras und Blumen zwischen den Reihen */
  wiBewuchs(R,420,1,16.8,(lx,lz)=>!(Math.abs(lx)<2.2&&lz>8));
  /* Schafe: einige laufen in den Gängen, andere grasen */
  [[4,.42,-1],[-2,.5,1],[-8,.46,-1],[-14,.4,1]].forEach((q,i)=>{const L=Math.sqrt(16*16-q[0]*q[0])-1.5,P=[];for(let k=0;k<16;k++){const a=k/16*6.283;P.push([Math.cos(a)*L*.5+q[2]*L*.45,q[0]+Math.sin(a)*.45])}wiTierLauf(g,wiSchaf,P,q[1],i*4)});
  [[6,4.2,.4],[-13,-2,2.6],[14,-8,-.3],[-9.2,9.8,3],[-12,12.6,1.2],[-6,-14,.2],[6,13.4,2.8]].forEach((q,i)=>{const t=wiSchafStill(g,i===3?0xe8e0cc:0xf2eee2);t.position.set(q[0],0,q[1]);t.rotation.y=q[2];R.k(q[0],q[1],.7)});
  {const t=wiSchafStill(g);t.scale.setScalar(.6);t.position.set(7.4,0,3.4);t.rotation.y=.8}
  /* Schäferin mit Stab, Hund läuft um die Herde */
  (function(){const m=wiF(R,-4,12.8,-.4,{j:0x8a6a4a,h:0x3a3a4a,hr:0xb5651d,lang:1,s:1.3,hut:'hut',hutf:0x6a4a2a},1);m.ar.rotation.x=-.4;cyl(.04,3,0x8a5a32,0,-.6,.1,m.ar);armSchwung(m,'al',.3,.2,1,0)})();
  wiTierLauf(g,hundM,wiEll(-1,10.8,4.5,1.2,20),2.2,0);
  /* Wechselrichter-Häuschen mit Lüftungsgittern und Kabelkanal */
  (function(){const h=grp(9.5,0,11.6,g);h.rotation.y=-.6;box(3.2,2.5,2.4,WEISS,0,1.25,0,h,true);box(3.5,.2,2.7,0x6a9a4a,0,2.6,0,h);box(.9,1.9,.06,GRUEND,-.6,.95,1.22,h);
    for(let i=0;i<4;i++)box(.9,.06,.06,0x8a9098,.9,1+i*.2,1.23,h);box(3.2,.3,.4,0x8a9098,0,.15,-1.4,h);wiLicht(h,1.2,2.1,1.22,0x40e070,0x1a6a3a,2,0,.08);R.kasten(9.5,11.6,3.4,2.6,-.6)})();
  /* Reinigungsfahrzeug mit drehender Bürste fährt im Gang hin und her */
  (function(){const v=grp(8,0,-8.2,g);box(2.2,1,1.3,0x4caf6a,0,.9,0,v);[[-1,-.55],[-1,.55],[0,-.55],[0,.55]].forEach(p=>box(.06,1,.06,0x3a3a3a,p[0],1.9,p[1],v));box(1.2,.08,1.3,WEISS,-.5,2.42,0,v);glas(.05,.9,1.1,0,1.9,0,v);[[-.7,.7],[.7,.7],[-.7,-.7],[.7,-.7]].forEach(p=>{const w=cyl(.38,.25,0x2a2a2a,p[0],.38,p[1],v);w.rotation.x=Math.PI/2});
    box(.12,.12,1.6,METALL,.6,1.4,1.2,v);const b=grp(.6,1.52,1.95,v);b.rotation.x=.45;const bb=grp(0,0,0,b);const c=cyl(.28,3.2,0xf2c030,0,0,0,bb);c.rotation.z=Math.PI/2;cyl(.12,3.3,0x4a4a4a,0,0,0,bb).rotation.z=Math.PI/2;
    wiFg(v,-.5,0,Math.PI/2,{j:0x3b8fc4,h:0x3a3a4a,hr:0x2a1d14,s:.75,y:1.1},2);
    bewegt(v,t=>{v.position.x=8+Math.sin(t*.16)*3.2;bb.rotation.x=t*6})})();
  /* Mann putzt Module mit langer Bürste */
  (function(){const m=wiF(R,-9,-2.6,0,{j:0xf2c030,h:0x2a3a5a,hr:0x6b4626,s:1.3,hut:'muetze',hutf:0x3b8fc4},3);armSchwung(m,'ar',1.6,.35,1.6,0);armSchwung(m,'al',1.6,.35,1.6,0);const s=grp(0,-.8,0,m.ar);cyl(.04,2.4,METALL,0,-.6,0,s).rotation.x=1.3;box(.8,.15,.2,0xf2c030,0,-.8,1.15,s)})();
  /* Technikerin prüft den Wechselrichter, Familie schaut den Schafen zu */
  (function(){const m=wiF(R,7.4,9.6,.9,{j:WI_ORANGE,h:0x2a3a5a,hr:0x1b1410,st:'pferd',s:1.3},4);wiHelm(m,0xf4f4f0);m.ar.rotation.x=-1.2;m.al.rotation.x=-1.1;const tb=grp(0,-.8,.12,m.ar);box(.5,.04,.36,0x2a2e36,0,0,0,tb);box(.44,.02,.3,0x5ad0ff,0,.03,0,tb);
    wiF(R,-9.4,13.2,Math.PI+.3,{j:0x3b8fc4,h:0x3a3a4a,hr:0x6b4626,s:1.35,bart:1,bartf:0x6b4626},5);const k=wiF(R,-8,13.8,Math.PI+.1,{j:0xf47ab0,h:0x3a3a4a,hr:0xe8c24a,st:'zoepfe',s:1},0);armSchwung(k,'ar',2.3,.4,2.5,0)})();
  /* Tränke und Heuraufe */
  trog(...R.P(-10.8,10.6),R.ry+.4,0x4aa3d8);
  (function(){const r=grp(-6.5,0,14.6,g);r.rotation.y=.2;box(2,.1,.9,HOLZ,0,1.6,0,r);for(let i=0;i<6;i++)box(.06,1,.06,HOLZD,-.9+i*.36,1.1,.3,r);box(2,.6,.8,0xe0c050,0,1.2,0,r);[-1,1].forEach(q=>box(.12,1.7,.12,HOLZD,q*.95,.85,0,r));R.kasten(-6.5,14.6,2.2,1.1,.2)})();
  falter(...R.P(-2,4),4,1.4,1,0xf6d030);}

/* ---------- 4. Beerenfeld unter Solardächern ---------- */
function ortBeerenfeld(){const R=rahmen('Beerenfeld unter Solardächern'),g=R.g;
  R.sch(0,0,13.6,0x86bb5a,.05);
  const ROWS=[[-10,-8,7,'him'],[-5,-11,8,'joh'],[5,-11,8,'joh'],[10,-8,7,'him']];
  /* Beerenreihen mit Mulchstreifen */
  ROWS.forEach((q,ri)=>{const lx=q[0];box(1.6,.06,q[2]-q[1]+1,0x7a5a3a,lx,.08,(q[1]+q[2])/2,g).receiveShadow=true;
    for(let z=q[1];z<=q[2];z+=1.05){const k=(z*7+ri*3)|0;if(q[3]==='joh'){R.i('sph',lx,.62,z,.72,.62,.7,k%2?0x3f8a3a:0x468f3e);for(let b=0;b<5;b++)R.i('sph',lx+Math.cos(b*1.3+z)*.62,.45+(b%3)*.18,z+Math.sin(b*1.3+z)*.4,.08,.11,.08,b%2?0xc81e2a:0xe03040)}
      else{R.i('cyl',lx,.75,z,.04,1.5,.04,0x6a5a3a);R.i('sph',lx,1.0,z,.55,.9,.55,k%2?0x4a9a44:0x3f8a3a);for(let b=0;b<6;b++)R.i('sph',lx+Math.cos(b*1.1+z)*.5,.55+(b%3)*.32,z+Math.sin(b*1.1+z)*.45,.09,.09,.09,b%2?0xd8305a:0xe8486a)}}
    R.linie(lx,q[1],lx,q[2],.8)});
  /* Hohe Gestelle: Stützen, Querträger, Module in Reihen (die mittlere Reihe folgt der Sonne) */
  const PH=4.4;
  [[-10,-6],[-10,0],[-10,6],[-5,-9],[-5,-3],[-5,3],[-5,8.5],[5,-9],[5,-3],[5,3],[5,8.5],[10,-6],[10,0],[10,6]].forEach(p=>{cyl(.13,PH,METALL,p[0],PH/2,p[1],g,true);R.k(p[0],p[1],.3)});
  [-9,-3,3,8.5].forEach(z=>box(z>8||z<-8?10.4:20.6,.18,.18,0x8a949e,0,PH-.05,z,g));
  [-10,-5,0,5,10].forEach((lx,i)=>{const z0=Math.abs(lx)>8?-7:-10,z1=Math.abs(lx)>8?7:9,L=z1-z0,p=grp(lx,PH+.35,(z0+z1)/2,g),t=grp(0,0,0,p);t.rotation.z=-.3;
    box(3.2,.08,L,PV,0,0,0,t);for(let k=1;k<Math.round(L/2);k++)box(3.22,.1,.05,PVR,0,0,-L/2+k*L/Math.round(L/2),t);box(.05,.1,L,PVR,0,0,0,t);[-1,1].forEach(q=>box(.06,.11,L,PVR,q*1.6,0,0,t));
    box(.12,.12,L,0x8a949e,0,-.2,0,p);if(i===2)bewegt(t,tt=>{t.rotation.z=-.3+Math.sin(tt*.12)*.35})});
  /* Gras in den Gängen */
  wiBewuchs(R,200,1,13.4,(lx,lz)=>!ROWS.some(q=>Math.abs(lx-q[0])<1.2)&&!(Math.abs(lx)<2.4&&lz>6));
  /* Vorn: Kisten mit Beeren, Waage auf dem Tisch, Bäuerin */
  (function(){[[-6,10.4],[-7.2,10.4],[-6.6,11.4]].forEach((p,i)=>kiste(p[0],p[1],i%2?0xd8305a:0xc81e2a,g));box(1.2,.4,.8,0xa8743f,-6.6,.6,10.9,g);for(let i=0;i<4;i++)sph(.2,0xc81e2a,-6.9+i*.2,.9,10.9,g);R.kasten(-6.6,10.9,2.4,1.8);
    const t=tischL(g,-4.4,12.4,2,1,0xf2eadc,.3);box(.5,.2,.4,METALL,-.3,1.1,0,t);box(.4,.05,.4,0xd8dadc,-.3,1.25,0,t);for(let i=0;i<3;i++){cyl(.2,.15,0x4caf6a,.3+i*.0,1.08+i*.15,0,t);for(let b=0;b<3;b++)sph(.07,0xd8305a,.25+b*.06,1.18+i*.15,0,t)}R.kasten(-4.4,12.4,2.1,1.1,.3);
    wiF(R,-4.6,11.2,.4,{j:0x4caf6a,h:0x3a3a4a,hr:0x9a9a9a,lang:1,s:1.3,schuerze:1},1)})();
  /* kleiner Traktor mit Anhänger voller Kisten */
  (function(){const t=grp(7.2,0,10,g);t.rotation.y=-Math.PI/2;box(2.2,.9,1.2,0xd8302a,.6,1,0,t);box(1.2,1.2,1.3,0xd8302a,-.6,1.2,0,t);[-1,1].forEach(q=>{const w=cyl(.75,.4,0x2a2a2a,-.6,.75,q*.85,t);w.rotation.x=Math.PI/2;cyl(.35,.42,0xf2c030,-.6,.75,q*.85,t).rotation.x=Math.PI/2;const v=cyl(.42,.3,0x2a2a2a,1.3,.42,q*.7,t);v.rotation.x=Math.PI/2});
    [[-1.15,-.6],[-1.15,.6],[-.05,-.6],[-.05,.6]].forEach(p=>box(.06,1.4,.06,0x2a2a2a,p[0],2.5,p[1],t));box(1.3,.08,1.4,0xd8302a,-.6,3.2,0,t);cyl(.06,.7,0x3a3a3a,1.4,1.7,.3,t);
    wiFg(t,-.6,0,Math.PI/2,{j:0x3b6fc4,h:0x3a3a4a,hr:0x1b1410,s:1,sitzt:1,y:1.8},2);
    const a=grp(-3,0,0,t);box(2.4,.1,1.5,HOLZ,0,.75,0,a);[-1,1].forEach(q=>{box(2.4,.4,.06,HOLZ,0,.95,q*.75,a);const w=cyl(.35,.2,0x2a2a2a,0,.35,q*.8,a);w.rotation.x=Math.PI/2});for(let i=0;i<4;i++){box(.7,.35,.5,0xa8743f,-.8+(i%2)*1.1,1,(i>>1)*.6-.3,a);for(let b=0;b<3;b++)sph(.1,0xc81e2a,-.95+(i%2)*1.1+b*.15,1.2,(i>>1)*.6-.3,a)}
    R.kasten(7.2,8.7,6,1.9,-Math.PI/2)})();
  /* Pflückerinnen und Pflücker in den Gängen, Kinder mit Schalen */
  (function(){const a=wiF(R,7.4,-1.6,-Math.PI/2,{j:0xe0605a,h:0x3a3a4a,hr:0x2a1d14,lang:1,s:1.3,hut:'hut',hutf:0xe8d08a},2);armSchwung(a,'al',1.1,.35,2.2,0);const k1=grp(0,-.85,.1,a.ar);cyl(.25,.2,0xf2f0e6,0,0,0,k1);a.ar.rotation.x=-.7;
    const b=wiF(R,-7.6,2.4,Math.PI/2,{j:0x2fb5a8,h:0x4a4a5a,hr:0xe8c24a,st:'pferd',s:1.3},3);armSchwung(b,'ar',1.2,.4,2.5,1);
    const c=wiF(R,3,-4.2,Math.PI/2,{j:0x9b6fd0,h:0x3a3a4a,hr:0x8a6a4a,s:1.3},4);armSchwung(c,'al',1,.3,2,2);
    const k=wiF(R,2.6,4.2,-2.2,{j:0xffd45e,h:0x3a3a4a,hr:0xb5651d,st:'zoepfe',s:1},0);k.ar.rotation.x=-1.2;const s=grp(0,-.82,.05,k.ar);cyl(.26,.14,0x3b8fc4,0,0,0,s);for(let i=0;i<4;i++)sph(.08,0xc81e2a,(i%2-.5)*.18,.1,((i>>1)-.5)*.18,s);
    const w=wiGeher(g,[[-2.8,8],[-3,-8],[-2.6,-8.6],[-2.4,8]],.9,0,{j:0xe0605a,h:0x3a3a4a,hr:0x1b1410,st:'cap',s:1,haelt:1},5);w.ar.rotation.x=-1.1;const s2=grp(0,-.82,.05,w.ar);cyl(.26,.14,0xf2c030,0,0,0,s2);sph(.18,0xd8305a,0,.08,0,s2,1,.4,1)})();
  falter(...R.P(-7.5,-4),3,1.8,0,0xf6d030);biene(...R.P(7.5,3),2.5,1.2,1,false);biene(...R.P(-7.5,-2),2,1.1,2,true);
  [[-12.4,-3],[12.6,-1.4],[-11.8,9.4]].forEach(p=>{const q=R.P(p[0],p[1]);busch(q[0],q[1],.9)});}

/* ---------- 5. Stromspeicher und Umspannwerk ---------- */
function ortStromspeicher(){const R=rahmen('Stromspeicher und Umspannwerk'),g=R.g;
  R.sch(0,0,11.6,0xd2cdbf,.06);box(21.4,.05,11.6,0xbcb8ae,0,.1,-4.4,g).receiveShadow=true;
  /* Zaun mit geschlossenem Tor; man kommt nur bis an den Zaun */
  const Z=[[-10.8,1.6],[-10.8,-4],[-6,-10],[6,-10],[10.8,-4],[10.8,1.6]];
  for(let i=0;i<Z.length-1;i++)wiZaun(R,Z[i][0],Z[i][1],Z[i+1][0],Z[i+1][1],0x9aa4ae,2.2);
  wiZaun(R,-10.8,1.6,-1.6,1.6,0x9aa4ae,2.2);wiZaun(R,1.6,1.6,10.8,1.6,0x9aa4ae,2.2);
  for(let x=-10.4;x<=10.4;x+=.5)if(Math.abs(x)>1.7)R.i('box',x,1.1,1.6,.02,2,.02,0xb8c0c8);
  [-1,1].forEach(q=>{const t=grp(q*.8,0,1.6,g);box(1.6,2,.06,0xa8b2bc,0,1.1,0,t);for(let i=0;i<6;i++)box(.04,1.9,.07,0x7a848e,-.7+i*.28,1.1,0,t);box(.1,2.3,.1,0x6a747e,q*.8,1.15,0,t)});R.linie(-1.7,1.6,1.7,1.6,.15);
  /* drei Batterie-Container mit Lüftern und Leuchten */
  [-6.2,0,6.2].forEach((cx,i)=>{const c=grp(cx,0,-1.8,g);box(5.6,2.6,2.4,WEISS,0,1.4,0,c,true);box(5.62,.35,2.42,GRUEN,0,.35,0,c);box(5.7,.12,2.5,0xd8dadc,0,2.76,0,c);
    [-1.6,1.6].forEach(x=>{if(i===1&&x>0)return;box(1.1,2,.06,0xe8eae8,x,1.25,1.22,c);box(.06,.3,.08,0x8a9098,x+.4,1.2,1.25,c)});
    box(.9,.5,.06,GRUEN,0,1.85,1.22,c);box(.2,.24,.06,GRUEN,.55,1.85,1.22,c);box(.3,.06,.07,WEISS,-.2,1.85,1.24,c);box(.06,.3,.07,WEISS,-.2,1.85,1.24,c);box(.3,.06,.07,WEISS,.2,1.85,1.24,c);
    [-1.4,1.4].forEach((x,k)=>{cyl(.55,.3,0x8a9098,x,2.95,0,c);const f=grp(x,3.12,0,c);for(let b=0;b<3;b++){const bl=box(.9,.03,.22,0x4a5058,0,0,0,f);bl.rotation.y=b*1.047}bewegt(f,t=>{f.rotation.y=t*(5+i+k)})});
    [-2.2,2.2].forEach((x,k)=>wiLicht(c,x,2.35,1.23,k%2?0x40e070:0x5ad0ff,0x1a3a2a,2+k*.7,i+k,.07));[-1,1].forEach(x=>sph(.06,0x2a8a4a,x,2.35,1.23,c));R.kasten(cx,-1.8,5.6,2.4)});
  /* offene Containertür: Regale mit Batterien */
  (function(){const c=grp(0,0,-1.8,g);const d=box(.06,2,1.1,0xe8eae8,2.15,1.25,1.8,c);box(1.1,2,.05,DUNKEL,1.6,1.25,1.235,c);for(let i=0;i<4;i++){box(.9,.32,.06,0x3a4048,1.6,.55+i*.45,1.27,c);sph(.04,0x40e070,1.95,.55+i*.45,1.31,c)}wiLicht(c,1.25,2.05,1.31,0x40e070,0x1a4a2a,1.5,0,.06);})();
  /* zwei Transformatoren mit Isolatoren und Kühlrippen */
  [-4,4].forEach(cx=>{const t=grp(cx,0,-7,g);box(2.6,2.2,1.8,0x8a949e,0,1.3,0,t,true);box(3,.2,2.2,0x6a747e,0,.1,0,t);for(let i=0;i<7;i++)box(.06,1.6,.5,0x7a848e,-1.2+i*.4,1.3,1.15,t);
    [-.8,0,.8].forEach(x=>{for(let k=0;k<5;k++)cyl(.2-(k%2)*.06,.16,0xb8683a,x,2.5+k*.16,0,t);cyl(.05,.5,0x9a9a9a,x,3.5,0,t)});cyl(.35,.9,0x8a949e,1.4,2.6,-.4,t).rotation.z=Math.PI/2;R.kasten(cx,-7,3,2.2)});
  /* Portal mit Leitungen nach hinten */
  (function(){[-3.5,3.5].forEach(x=>{cyl(.15,6.5,0x9aa4ae,x,3.25,-9.2,g,true);R.k(x,-9.2,.3)});box(7.4,.25,.25,0x9aa4ae,0,6.4,-9.2,g);[-2,0,2].forEach(x=>{for(let k=0;k<4;k++)cyl(.14,.12,0xb8683a,x,6.15-k*.14,-9.2,g);wiSeil(g,0x5a5a5a,.025,[x*.9,3.8,-7],[x,5.6,-9.2]);wiSeil(g,0x5a5a5a,.025,[x,5.6,-9.2],[x*1.75,9,-21])});const q=R.P(0,-21);strommast(q[0],q[1],11);R.k(0,-21,.6)})();
  /* Besucherplattform aus Holz mit Geländer */
  box(11,.14,4.4,0xb88a52,0,.1,5.4,g).receiveShadow=true;for(let i=0;i<10;i++)box(.04,.02,4.4,0x8a5a32,-4.95+i*1.1,.18,5.4,g);
  [-5.5,5.5].forEach(x=>{for(let k=0;k<3;k++)box(.1,1.1,.1,HOLZD,x,.7,3.4+k*1.8,g);box(.08,.08,4.4,HOLZ,x,1.2,5.4,g)});for(let k=0;k<7;k++)box(.1,1.1,.1,HOLZD,-5.5+k*1.83,.7,3.2,g);box(11,.1,.1,HOLZ,0,1.2,3.2,g);box(11,.08,.08,HOLZ,0,.75,3.2,g);
  R.linie(-5.5,3.2,5.5,3.2,.15);R.linie(-5.5,3.2,-5.5,6.8,.15);R.linie(5.5,3.2,5.5,6.8,.15);
  /* Bank auf der Plattform */
  mbank(...R.P(-3.6,6.4),Math.PI+R.ry,HOLZ);
  /* Lehrerin mit Kindern, Opa schaut */
  (function(){const L=wiF(R,1.2,5.8,Math.PI*.9,{j:0x3b6fc4,h:0x3a3a4a,hr:0x6b4626,lang:1,s:1.35},0);armSchwung(L,'ar',2,.3,1.2,0);
    [[-1.4,4.2],[0,4.1],[2.8,4.3],[3.8,5.4]].forEach((p,i)=>{const k=wiF(R,p[0],p[1],Math.PI+(i-1.5)*.15,{j:JKF[(i+4)%8],h:0x3a3a4a,hr:HRF[(i+1)%6],st:STF[(i+1)%4],ruck:i%2?0xe0a030:0x3b6fc4,s:1},i+2);if(i===2)armSchwung(k,'ar',2.4,.3,2,0)});
    wiFg(g,-3.6,6.4,Math.PI,{j:0x8a6a4a,h:0x3a3a4a,hr:0xd8d8d8,bart:1,s:1.3,sitzt:1,y:.17},4)})();
  /* Technikerin mit Tablet hinter dem Zaun, Techniker geht die Container ab */
  (function(){const m=wiF(R,1.2,.5,-.5,{j:WI_ORANGE,h:0x2a3a5a,hr:0x2a1d14,st:'pferd',s:1.3},2);wiHelm(m,0xf4f4f0);m.ar.rotation.x=-1.2;m.al.rotation.x=-1.1;const tb=grp(0,-.8,.12,m.ar);box(.5,.04,.36,0x2a2e36,0,0,0,tb);box(.44,.02,.3,0x5ad0ff,0,.03,0,tb);
    const w=wiGeher(g,[[-9.2,.5],[-3.4,.5]],.8,0,{j:0x4caf6a,h:0x2a3a5a,hr:0x9a9a9a,s:1.3},3);wiHelm(w,0xf4f4f0)})();
  solarlaterne(...R.P(-7.6,7.4));solarlaterne(...R.P(7.6,7.4));
  [[-11,4],[11,4],[-9,8.2],[9.2,8.2]].forEach(p=>{const q=R.P(p[0],p[1]);busch(q[0],q[1],.85)});wiBewuchs(R,90,8,11.6,(lx,lz)=>lz>2&&Math.abs(lx)>2.6);}

/* ---------- 6. Sonnen-Spielplatz ---------- */
function ortSpielplatz(){const R=rahmen('Sonnen-Spielplatz'),g=R.g;
  R.sch(0,0,9.6,0xe8d8a8,.07);R.sch(-5,-2.2,2.4,0xe07050,.09);R.sch(5.4,-2.6,2.2,0x5aa0d0,.09);
  /* Sonnenuhr am Boden: Ziffersteine im Halbkreis, Zeiger und Schattenstrich */
  (function(){const cx=0,cz=-5.2;R.sch(cx,cz,2.6,0xd8cbb0,.1);for(let i=0;i<9;i++){const a=Math.PI+i/8*Math.PI;R.i('box',cx+Math.cos(a)*2.2,.16,cz-Math.sin(a)*2.2*-1,.4,.14,.24,i%2?0xf2c030:0xe0605a,-a)}
    const z=cyl(.07,2.4,0x6a6e74,cx,1.15,cz+.4,g);z.rotation.x=-.6;box(.12,.02,2.3,0x5a5a5a,cx+.55,.13,cz-.7,g).rotation.y=.35;sph(.32,0xf2c030,cx,.4,cz-2.2,g,1,.3,1);R.k(cx,cz+.2,.4);
    const k=wiF(R,1.6,-4.4,-.7,{j:0x2fb5a8,h:0x3a3a4a,hr:0x1b1410,st:'kurz',s:1},1);k.ar.rotation.x=-1.4})();
  /* Karussell dreht sich, zwei Kinder fahren mit */
  (function(){const k=grp(-5,0,-2.2,g);cyl(.2,.4,0x6a6e74,0,.2,0,k);const d=grp(0,0,0,k);cyl(1.6,.18,0xe0605a,0,.4,0,d);cyl(1.62,.06,0xf2c030,0,.5,0,d);cyl(.08,1.2,METALL,0,1,0,d);
    for(let i=0;i<4;i++){const a=i*1.571;box(.06,.06,1.4,METALL,Math.cos(a)*.7,1.2,Math.sin(a)*.7,d).rotation.y=-a+Math.PI/2;cyl(.05,.75,METALL,Math.cos(a)*1.3,.85,Math.sin(a)*1.3,d)}
    wiFg(d,.9,.5,Math.PI/2,{j:0xffd45e,h:0x3a3a4a,hr:0xe8c24a,st:'zoepfe',s:.9,sitzt:1,y:.55},0);wiFg(d,-.9,-.4,-Math.PI/2,{j:0x3b8fc4,h:0x3a3a4a,hr:0x2a1d14,st:'cap',s:.9,sitzt:1,y:.55},2);
    bewegt(d,t=>{d.rotation.y=t*1.1});R.k(-5,-2.2,1.8);
    const s=wiF(R,-5,.4,Math.PI,{j:0xe0605a,h:0x3a3a4a,hr:0x6b4626,st:'pferd',s:1},3);armSchwung(s,'ar',1.4,.4,2.2,0)})();
  /* Wippe mit zwei Kindern */
  (function(){const w=grp(5.4,0,-2.6,g);w.rotation.y=.3;box(.4,.6,.4,0x6a6e74,0,.3,0,w);const b=grp(0,.65,0,w);box(4.4,.12,.3,0xf2c030,0,0,0,b);[-1.9,1.9].forEach(x=>{box(.06,.4,.06,METALL,x+(x<0?.3:-.3),.25,0,b);box(.3,.3,.06,METALL,x+(x<0?.3:-.3),.45,0,b)});
    wiFg(b,-1.95,0,Math.PI/2,{j:0x4caf6a,h:0x3a3a4a,hr:0xb5651d,s:.9,sitzt:1,y:.05},4);wiFg(b,1.95,0,-Math.PI/2,{j:0x9b6fd0,h:0x3a3a4a,hr:0x1b1410,st:'zoepfe',s:.9,sitzt:1,y:.05},5);
    bewegt(b,t=>{b.rotation.z=Math.sin(t*1.6)*.28});R.kasten(5.4,-2.6,4.6,.8,.3)})();
  /* Rutschturm mit Solardach; ein Kind klettert, rutscht und läuft zurück */
  (function(){const T=grp(-4.6,0,3.6,g),H=2;[[-.8,-.8],[.8,-.8],[-.8,.8],[.8,.8]].forEach(p=>cyl(.08,3.6,0x8a5a32,p[0],1.8,p[1],T));box(1.8,.14,1.8,HOLZ,0,H,0,T);
    [-.85,.85].forEach(z=>box(1.8,.08,.08,HOLZD,0,H+.8,z,T));box(.08,.08,1.8,HOLZD,-.85,H+.8,0,T);pvTafel(T,0,3.7,0,2.2,2.2,.3,Math.PI/2);
    [-.3,.3].forEach(z=>box(.07,2.4,.07,METALL,1.15,1.1,z,T).rotation.z=.25);for(let i=0;i<5;i++){const y=.3+i*.4;box(.07,.05,.6,METALL,1.15+(1.1-y)*.255,y,0,T)}
    const sl=box(3.6,.1,.9,0xe0605a,-2.4,1.05,0,T);sl.rotation.z=.5;[-.45,.45].forEach(z=>{const r=box(3.6,.25,.06,0xc04a40,-2.4,1.15,z,T);r.rotation.z=.5});
    R.kasten(-5.6,3.6,5.2,1.9);
    const kd=grp(0,0,0,T);const m=wiFg(kd,0,0,0,{j:0xf59e3f,h:0x3a3a4a,hr:0x2a1d14,st:'kurz',s:.9},2);
    bewegt(kd,t=>{const u=(t*.12)%1;let x,y,z=0,r=Math.PI/2,sitz=false;if(u<.3){const f=u/.3;x=-4.2+f*5.8;y=0;z=1.3*Math.min(1,Math.sin(f*Math.PI)*2.5);r=Math.PI/2}else if(u<.5){x=1.6;y=(u-.3)/.2*H;r=-Math.PI/2}else if(u<.6){x=1.6-(u-.5)/.1*1.9;y=H+.14;r=-Math.PI/2}else{const f=(u-.6)/.4;x=-.4-f*3.7;y=Math.min(H+.14,1.11+(x+2.4)*.546)-.55;sitz=true;r=-Math.PI/2}
      kd.position.set(x,y,z);kd.rotation.y=r;const q=sitz?-1.4:Math.sin(t*6)*.6;m.bl.rotation.x=sitz?-1.4:q;m.br.rotation.x=sitz?-1.4:-q})})();
  /* Wasserpumpe mit kleinem Solarmodul, Matschrinne mit fließendem Wasser */
  (function(){const p=grp(3.4,0,3.4,g);cyl(.18,1.4,0x3b8fc4,0,.7,0,p);box(.12,.12,.6,0x3b8fc4,0,1.25,.3,p);cyl(.05,2.2,METALL,-.4,1.1,-.3,p);pvTafel(p,-.4,2.3,-.3,.9,.7,.5,0);
    const st=cyl(.06,.5,0x6ec0ea,0,.98,.58,p);st.userData.keep=1;bewegt(st,t=>{st.scale.x=st.scale.z=.05+Math.sin(t*9)*.012});
    const r=grp(1.6,0,1,p);r.rotation.y=-.35;box(4,.1,.7,HOLZ,0,.6,0,r);[-1,1].forEach(z=>box(4,.3,.08,HOLZD,0,.72,z*.35,r));[-1.6,0,1.6].forEach(x=>box(.1,.6,.6,HOLZD,x,.3,0,r));box(3.9,.04,.5,0x4aa3d8,0,.68,0,r);
    const T=[0,1,2,3,4].map(i=>sph(.07,0x9ad8f6,0,.72,0,r));bewegt(r,t=>{T.forEach((q,i)=>{const f=((t*.4)+i/5)%1;q.position.x=-1.9+f*3.8;q.position.z=Math.sin(f*12+i)*.12})});
    R.k(3.4,3.4,.4);R.kasten(5.2,4.2,4.1,.9,-.35);
    const k=wiF(R,5.2,5.4,Math.PI,{j:0xe0605a,h:0x2a3a5a,hr:0xe8c24a,st:'zoepfe',s:.95},4);armSchwung(k,'ar',.9,.4,3,0);armSchwung(k,'al',.9,.4,3,1.5);
    const b=wiF(R,2.4,4.6,1.6,{j:0x4caf6a,h:0x3a3a4a,hr:0x6b4626,st:'cap',s:.95},5);b.ar.rotation.x=-.5;eimer(...R.P(2.9,5.4),0xf2c030)})();
  /* Bänke für Eltern, Kinderwagen */
  (function(){const b=grp(-6.4,0,7,g);b.rotation.y=2.6;box(2.4,.15,.7,HOLZ,0,.6,0,b);box(2.4,.55,.1,HOLZ,0,1,-.32,b);[-1,1].forEach(q=>box(.14,.6,.6,HOLZD,q,.3,0,b));
    wiFg(b,-.55,0,0,{j:0x9b6fd0,h:0x3a3a4a,hr:0x2a1d14,lang:1,s:1.3,sitzt:1},2);const v=wiFg(b,.55,0,0,{j:0x3b6fc4,h:0x4a4a5a,hr:0xb5651d,s:1.3,sitzt:1},0);armSchwung(v,'ar',.9,.5,1.3,0);R.kasten(-6.4,7,2.5,.9,2.6)})();
  (function(){const b=grp(6.8,0,6.6,g);b.rotation.y=-2.5;box(2.4,.15,.7,HOLZ,0,.6,0,b);box(2.4,.55,.1,HOLZ,0,1,-.32,b);[-1,1].forEach(q=>box(.14,.6,.6,HOLZD,q,.3,0,b));
    wiFg(b,-.5,0,0,{j:0xf2c030,h:0x3a3a4a,hr:0x9a9a9a,s:1.3,sitzt:1},1);const kw=grp(1.9,0,.9,b);box(1,.6,.6,0x2fb5a8,0,.75,0,kw);sph(.45,0x2fb5a8,.35,.95,0,kw,1,.8,1.2);[[-.4,.3],[-.4,-.3],[.4,.3],[.4,-.3]].forEach(p=>{const w=cyl(.16,.06,0x2a2a2a,p[0],.16,p[1],kw);w.rotation.x=Math.PI/2});R.kasten(6.8,6.6,3,1.6,-2.5)})();
  /* Hecke am Rand, Blumen, Solarleuchte */
  for(let i=0;i<18;i++){const a=-.9+i/17*(Math.PI*2-1.8)+Math.PI/2+.9;const x=Math.cos(a)*9.6,z=Math.sin(a)*9.6;if(z>3.5&&Math.abs(x)<4)continue;R.i('sph',x,.6,z,1,.75,.9,i%2?0x3f8a3a:0x4a9a44);R.k(x,z,.8)}
  wiBewuchs(R,60,8.2,9.2,(lx,lz)=>!(lz>3&&Math.abs(lx)<3.5));solarlaterne(...R.P(-2.6,8.6));solarlaterne(...R.P(2.8,-8.6));}

/* ---------- 7. Windspiel-Garten ---------- */
/* Papierwindrad auf einem Stab */
function wiPapierrad(par,x,z,h,c1,c2,v,ph){const g=grp(x,0,z,par);cyl(.04,h,0xa8743f,0,h/2,0,g);const r=grp(0,h,.08,g);sph(.07,0xf4f4f0,0,0,.02,r);
  for(let k=0;k<4;k++){const b=grp(0,0,0,r);b.rotation.z=k*1.5708;const f=box(.22,.42,.02,k%2?c1:c2,.1,.22,0,b);f.rotation.z=.4}bewegt(r,t=>{r.rotation.z=t*v+(ph||0)});return g}
function ortWindspielGarten(){const R=rahmen('Windspiel-Garten'),g=R.g;
  R.sch(0,0,9.7,0x8ac462,.05);
  /* Trittsteine im Ring und zum Eingang */
  for(let i=0;i<22;i++){const a=i/22*6.283,x=Math.cos(a)*5,z=Math.sin(a)*5;if(z>3.6&&Math.abs(x)<1.4)continue;R.i('cyl',x,.1,z,.45,.08,.38,0xd8d0c0,a)}for(let i=0;i<4;i++)R.i('cyl',(i%2-.5)*.4,.1,9-i*1.1,.45,.08,.38,0xd8d0c0);
  /* Blumenbeete am Rand */
  for(let i=0;i<220;i++){const a=i*2.39996,q=6.6+((i*53)%100)/100*2.8,x=Math.cos(a)*q,z=Math.sin(a)*q;if(z>4&&Math.abs(x)<3.2)continue;const h=.35+(i%4)*.12;R.i('cyl',x,h/2,z,.03,h,.03,0x3f9a46);R.i('blm',x,h+.05,z,.16,.12,.16,BLF[i%6])}
  for(let i=0;i<30;i++){const a=i*2.39996,q=1+((i*37)%100)/100*3,x=Math.cos(a)*q,z=Math.sin(a)*q;R.i('con',x,.25,z,.08,.5,.08,0x5ab048)}
  /* Papierwindräder in den Beeten, alle drehen verschieden schnell */
  const PF=[[0xe0605a,0xffd45e],[0x3b8fc4,0xf4f4f0],[0x4caf6a,0xf59e3f],[0xb06ae0,0xffd45e],[0xf47ab0,0x3b8fc4],[0xffd45e,0x4caf6a],[0xe0605a,0x3b8fc4],[0xf59e3f,0xb06ae0]];
  const OBJ=[[-6,-6],[-2.8,-7.2],[3,-6.8],[5.8,-3.4],[6.2,-6.4],[-8.4,3.2],[8.4,2.6],[-7.8,-1.8],[-3.6,-8.4],[0,-9],[3.6,-8.4],[7.6,-4.4],[0,-3.9],[0,-6.1]];
  for(let i=0,n=0;i<26;i++){const a=i/26*6.283,q=i%2?7.2:8.2,x=Math.cos(a)*q,z=Math.sin(a)*q;if(z>3.6&&Math.abs(x)<3.4)continue;if(OBJ.some(o=>Math.hypot(o[0]-x,o[1]-z)<1.4))continue;const c=PF[n%8];wiPapierrad(g,x,z,1.1+(n%3)*.3,c[0],c[1],2+(n%4)*.9,n);n++}
  /* große Blech-Windrose mit Fahne auf hohem Mast */
  (function(){const m=grp(-6,0,-6,g);cyl(.12,6,0x8a9098,0,3,0,m,true);const k=grp(0,6.1,0,m);bewegt(k,t=>{k.rotation.y=.6+Math.sin(t*.2)*.5});box(.3,.3,1.4,0x6a7078,0,0,-.2,k);box(.06,1,1.3,0xe0605a,0,.2,-1.4,k);
    const r=grp(0,0,.6,k);sph(.18,0x6a7078,0,0,0,r);for(let i=0;i<12;i++){const b=grp(0,0,0,r);b.rotation.z=i*.5236;const f=box(.28,.9,.03,i%2?0xf4f4f0:0xe0605a,0,.65,0,b);f.rotation.y=.4}bewegt(r,t=>{r.rotation.z=t*2.2});R.k(-6,-6,.4)})();
  /* drei Windsäcke wehen */
  [[6.2,-6.4,0],[-8.4,3.2,1],[8.4,2.6,2]].forEach(p=>{const m=grp(p[0],0,p[1],g);cyl(.06,4,0xd8dadc,0,2,0,m);const s=grp(0,3.9,0,m);bewegt(s,t=>{s.rotation.y=.8+Math.sin(t*.7+p[2])*.6;s.rotation.z=-.15+Math.sin(t*1.9+p[2])*.12});
    for(let k=0;k<5;k++){const c=cyl(.32-k*.04,.36,k%2?0xf4f4f0:WI_ORANGE,.25+k*.36,0,0,s);c.rotation.z=Math.PI/2}R.k(p[0],p[1],.3)});
  /* Wimpelkette zwischen drei Stangen */
  (function(){const S=[[-3.6,-8.4],[0,-9],[3.6,-8.4]];S.forEach(p=>{cyl(.06,3.4,0xa8743f,p[0],1.7,p[1],g);R.k(p[0],p[1],.25)});
    for(let s=0;s<2;s++){const a=S[s],b=S[s+1],k=grp(0,0,0,g);for(let i=1;i<8;i++){const f=i/8,x=a[0]+(b[0]-a[0])*f,z=a[1]+(b[1]-a[1])*f,y=3.3-Math.sin(f*Math.PI)*.6;const w=grp(x,y,z,k);const tri=cone(.2,.45,BLF[(i+s)%6],0,-.24,0,w);tri.rotation.z=Math.PI;tri.scale.z=.06;w.rotation.y=Math.atan2(-(b[1]-a[1]),b[0]-a[0])}const kk=k;bewegt(kk,t=>{kk.position.y=Math.sin(t*2.2+s)*.06});
      wiSeil(g,0xf4f4f0,.015,[a[0],3.3,a[1]],[(a[0]+b[0])/2,2.7,(a[1]+b[1])/2]);wiSeil(g,0xf4f4f0,.015,[(a[0]+b[0])/2,2.7,(a[1]+b[1])/2],[b[0],3.3,b[1]])}})();
  /* Windharfe: Holzrahmen mit schwingenden Saiten */
  (function(){const h=grp(5.8,0,-3.4,g);h.rotation.y=-1.1;[-.8,.8].forEach(x=>box(.14,2.6,.14,HOLZ,x,1.3,0,h,true));box(1.9,.18,.2,HOLZ,0,2.62,0,h);box(1.9,.18,.2,HOLZ,0,.5,0,h);box(1.6,.4,.3,0x8a5a32,0,2.9,0,h);
    const sa=grp(0,0,0,h);for(let i=0;i<7;i++)box(.02,2,.02,0xf2f0e6,-.6+i*.2,1.56,0,sa);bewegt(sa,t=>{sa.position.z=Math.sin(t*23)*.025;sa.scale.x=1+Math.sin(t*31)*.01});R.kasten(5.8,-3.4,2,.5,-1.1)})();
  /* Bogen mit Klangspiel */
  (function(){const b=grp(0,0,-5,g);b.rotation.y=Math.PI/2;[-1.1,1.1].forEach(x=>box(.14,2.8,.14,0x6a4a32,x,1.4,0,b,true));box(2.5,.16,.3,0x6a4a32,0,2.85,0,b);
    for(let i=0;i<14;i++)R.i('blm',(i%3-1)*.12,.5+(i>>1)*.33,-5+(i%2?-1.15:1.15),.22,.16,.2,i%3?0x4a9a44:BLF[i%6]);
    const k=grp(-.78,2.75,0,b);cyl(.3,.05,HOLZ,0,-.2,0,k);const ro=grp(0,0,0,k);for(let i=0;i<6;i++){const a=i/6*6.283;cyl(.035,.5+i*.08,0xc8d0d8,Math.cos(a)*.24,-.52-i*.04,Math.sin(a)*.24,ro)}cyl(.02,.6,0x8a8a8a,0,-.5,0,ro);bewegt(ro,tt=>{ro.rotation.z=Math.sin(tt*2.2)*.12;ro.rotation.x=Math.cos(tt*1.7)*.1})
    R.k(0,-3.9,.25);R.k(0,-6.1,.25)})();
  /* Wetterhahn auf einem Pfahl und kleines Windrad */
  (function(){const p=grp(-2.8,0,-7.2,g);cyl(.12,3,0x8a5a32,0,1.5,0,p,true);wetterhahn(p,0,3,0);R.k(-2.8,-7.2,.3)})();
  kleinwindrad(g,3,-6.8,4.2,1);R.k(3,-6.8,.25);
  /* Drachen in der Luft, Kinder halten die Schnur */
  const DR=[{k:[-2.4,2.2],c:[0xe0605a,0xffd45e],b:[-4,13,-7],ph:0},{k:[2.6,1.6],c:[0x3b8fc4,0x4caf6a],b:[4.5,11,-8.5],ph:2}];
  g.updateMatrixWorld(true);
  DR.forEach((d,i)=>{const m=wiF(R,d.k[0],d.k[1],Math.PI+(i?-.25:.25),{j:i?0xf59e3f:0x9b6fd0,h:0x3a3a4a,hr:i?0x1b1410:0xe8c24a,st:i?'cap':'zoepfe',s:1},i+1);m.ar.rotation.x=-2.3;m.al.rotation.x=-.6;
    const hand=grp(0,-.78,0,m.ar);g.updateMatrixWorld(true);const hw=new THREE.Vector3();hand.getWorldPosition(hw);g.worldToLocal(hw);const H=[hw.x,hw.y,hw.z];
    const D=grp(d.b[0],d.b[1],d.b[2],g);const K=grp(0,0,0,D);[[0,.55,d.c[0]],[0,-.75,d.c[1]]].forEach(q=>{const c=cone(.6,1,q[2],0,q[1]*.6,0,K);c.scale.set(.6,Math.abs(q[1])*1.1,.05);if(q[1]<0)c.rotation.z=Math.PI});
    box(.04,1.5,.04,0x6a4a32,0,-.1,.04,K);box(1.1,.04,.04,0x6a4a32,0,.25,.04,K);
    const sw=grp(0,-.95,0,K);for(let s=0;s<5;s++){box(.3,.12,.03,BLF[(s+i)%6],Math.sin(s)*.1,-.3-s*.4,0,sw)}cyl(.01,2,0xf4f4f0,0,-1,0,sw);
    const sn=wiSeil(g,0xf4f4f0,.012);
    bewegt(D,t=>{const x=d.b[0]+Math.sin(t*.5+d.ph)*2.2,y=d.b[1]+Math.sin(t*.9+d.ph)*1.1,z=d.b[2]+Math.cos(t*.4+d.ph)*1.2;D.position.set(x,y,z);K.rotation.z=Math.sin(t*.9+d.ph)*.35;K.rotation.y=Math.sin(t*.3)*.2;sw.rotation.z=Math.sin(t*2.6+d.ph)*.4;wiSpann(sn,H,[x,y-.1,z])})});
  /* Papa hilft, Gärtnerin gießt, Oma auf der Bank, Kind rennt mit Windrad */
  wiF(R,-3.4,1.2,Math.PI*.8,{j:0x2fb5a8,h:0x4a4a5a,hr:0x6b4626,s:1.3,bart:1,bartf:0x6b4626},3).ar.rotation.x=-1.6;
  (function(){const m=wiF(R,7.6,-4.4,-2.4,{j:0x4caf6a,h:0x3a3a4a,hr:0x9a6a3a,lang:1,s:1.3,hut:'hut',hutf:0xe8d08a},4);m.ar.rotation.x=-.8;const k=grp(0,-.85,.2,m.ar);cyl(.25,.4,0x3b8fc4,0,0,0,k);const t=cyl(.04,.5,0x3b8fc4,0,.1,.35,k);t.rotation.x=1;bewegt(m.ar,tt=>{m.ar.rotation.x=-.8+Math.sin(tt*.9)*.25})})();
  (function(){const b=grp(-7.8,0,-1.8,g);b.rotation.y=1.34;box(2.2,.15,.7,HOLZ,0,.6,0,b);box(2.2,.55,.1,HOLZ,0,1,-.32,b);[-.9,.9].forEach(q=>box(.14,.6,.6,HOLZD,q,.3,0,b));wiFg(b,0,0,0,{j:0xf47ab0,h:0x3a3a4a,hr:0xd8d8d8,lang:1,s:1.3,sitzt:1},5);R.kasten(-7.8,-1.8,2.3,.9,1.34)})();
  (function(){const m=wiGeher(g,wiEll(0,0,4.9,4.9,26),1.7,0,{j:0xe0605a,h:0x2a3a5a,hr:0xb5651d,st:'pferd',s:1,haelt:1},2);m.ar.rotation.x=-2;const r=grp(0,-.8,0,m.ar);const s=wiPapierrad(r,0,0,.01,0xffd45e,0x3b8fc4,8,0);s.rotation.x=Math.PI})();
  falter(...R.P(2,-2),2.5,1.6,0,0xf47ab0);falter(...R.P(-3,1),2.5,1.4,3,0xf6d030);biene(...R.P(0,-7.8),1.6,.9,0,true);
  [[-9.2,4.4],[9.3,4.2]].forEach(p=>{const q=R.P(p[0],p[1]);busch(q[0],q[1],.9)});}

/* ---------- Gebiet bauen ---------- */
function etappeWind(){ortWindpark();ortWindBaustelle();ortSolarpark();ortBeerenfeld();ortStromspeicher();ortSpielplatz();ortWindspielGarten()}
/* ---------- Teil 50-natur.js ---------- */
/* ==================== Gebiet Natur und Garten (Kürzel na): Schulgarten, Blühwiese, Streuobstwiese, Klimawald, Moor, Naturteich ==================== */
const NA_HAUT=[0xe8b98f,0xc68a5e,0x8a5a3a,0xf2d0b0,0xd8a07a];
const NA_HOSE=[0x3a3a4a,0x4a4a5a,0x2a3a5a,0x5a4a3a];
/* Richtung von (x,z) nach (tx,tz) als Drehung (Figuren schauen bei 0 nach +z) */
function naRot(x,z,tx,tz){return Math.atan2(tx-x,tz-z)}
/* Kind (i wählt Farben) und Erwachsene */
function naK(i,o){return Object.assign({j:JKF[i%8],h:NA_HOSE[i%4],hr:HRF[i%6],st:STF[i%4],haut:NA_HAUT[i%5],s:1,lang:i%3===1},o||{})}
function naE(i,o){return Object.assign({j:JKF[(i+3)%8],h:NA_HOSE[(i+1)%4],hr:HRF[(i+2)%6],st:i%2?'kurz':'pferd',haut:NA_HAUT[(i+2)%5],s:1.3,lang:i%2===0},o||{})}
/* Stelle (lokal) frei von Wegen und Wasser? */
function naFrei(R,lx,lz,rw){const p=R.P(lx,lz);return wegAbstand(p[0],p[1])>(rw||.9)&&!imSee(p[0],p[1],.8)}
/* Tier (schaut nach +x) in einem Ort, lebt (Kopf, Schwanz) */
function naTier(R,fn,lx,lz,rot,s,r){const t=fn(R.g);t.position.set(lx,0,lz);t.rotation.y=rot||0;t.scale.setScalar(s||1);leben(t);if(r)R.k(lx,lz,r);return t}
/* Arme bewegen; teil (Kind von m.g) folgt der rechten Hand bzw. beiden Händen; kipp: wie stark das Teil mit dem Arm kippt */
function naArme(m,a0,amp,v,ph,beide,teil,kipp,dreh){const A=m.ar,L=m.al;bewegt(A,t=>{const a=a0+Math.sin(t*v+(ph||0))*amp;A.rotation.x=-a;if(beide)L.rotation.x=-a;if(teil){teil.position.set(beide?0:.47,1.62-.76*Math.cos(a),.76*Math.sin(a));teil.rotation.x=(dreh||0)-(a-a0)*(kipp||0)}})}
/* Figur läuft auf einer Runde (lokale Punkte oder Bahn) im Ort */
function naGeher(R,B,v,ph,o,y){const w=grp(0,y||0,0,R.g),m=mfig(0,0,0,Object.assign({s:1.25},o),w);bewegt(w,t=>{const p=B.at(t*v+ph);w.position.x=p[0];w.position.z=p[1];w.rotation.y=Math.atan2(p[2],p[3]);const q=Math.sin(t*v*2.4+ph)*.6;m.bl.rotation.x=q;m.br.rotation.x=-q;m.al.rotation.x=-q*.5;m.ar.rotation.x=q*.5});return m}
/* Gießkanne (Tülle nach +z) */
function naKanne(par,x,y,z,col,ry){const g=grp(x,y,z,par);g.rotation.y=ry||0;cyl(.2,.34,col,0,.17,0,g,true);cyl(.21,.04,dk(col,.8),0,.35,0,g);const t=cyl(.035,.5,col,0,.3,.28,g);t.rotation.x=1.0;sph(.06,dk(col,.8),0,.45,.5,g,1,1,.6);box(.04,.2,.3,dk(col,.8),0,.42,-.05,g);return g}
/* Wassertropfen fallen von (x,y,z) nach unten (nur sichtbar, wenn an) */
function naTropfen(par,x,y,z,h,an){const g=grp(x,y,z,par),T=[0,1,2,3].map(i=>sph(.05,0x6ec0ea,0,0,0,g,1,1.6,1));bewegt(g,t=>{const ok=!an||an(t);T.forEach((d,i)=>{const f=(t*1.6+i*.25)%1;d.position.set((i%2-.5)*.08,-f*h,(i>1?.05:-.05));d.visible=ok})});return g}
/* Spaten */
function naSpaten(par){const g=grp(0,0,0,par);cyl(.035,1.25,0xa8743f,0,-.55,0,g);box(.32,.05,.05,0x6a4220,0,.08,0,g);box(.3,.38,.04,0x8a9098,0,-1.3,0,g);return g}

/* ---------- Schulgarten mit Hochbeeten ---------- */
function naHochbeet(R,lx,lz,w,d){const g=grp(lx,0,lz,R.g);box(w,.8,d,0xa8743f,0,.4,0,g,true);[.2,.47].forEach(y=>[-1,1].forEach(s=>box(w+.02,.04,.03,0x7a5230,0,y,s*(d/2+.005),g)));
  [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>box(.14,.92,.14,0x6a4220,p[0]*w/2,.46,p[1]*d/2,g));box(w-.12,.05,d-.12,0x4a3424,0,.81,0,g);R.kasten(lx,lz,w+.15,d+.15);return g}
function naBeet(R,lx,lz,w,d,art){const n=Math.floor(w/.55),y=.84;for(let i=0;i<n;i++)for(let j=0;j<2;j++){const x=lx-w/2+(i+.5)*w/n+(j?.12:-.12),z=lz+(j?.32:-.32)*d/1.4;
  if(art==='kohl'){R.i('sph',x,y+.2,z,.3,.24,.3,0x6a9a50);R.i('sph',x,y+.29,z,.19,.16,.19,0xa8d080)}
  else if(art==='salat'){R.i('blm',x,y+.12,z,.27,.16,.27,j?0x8ac85a:0xb04a5a);R.i('blm',x,y+.2,z,.16,.12,.16,j?0xb8e080:0xc8708a)}
  else if(art==='moehre'){[-.06,0,.06].forEach((q,k)=>R.i('con',x+q,y+.24,z+(k-1)*.04,.05,.44,.05,0x5aa83a));R.i('con',x,y+.03,z,.07,.1,.07,0xf2862a)}
  else if(art==='tomate'){if(i%2!==j)continue;R.i('cyl',x,y+.8,z,.025,1.6,.025,0xa8743f);R.i('sph',x,y+.55,z,.26,.5,.26,0x4a8a3a);R.i('blm',x,y+1.05,z,.22,.32,.22,0x5a9a44);for(let k=0;k<4;k++)R.i('sph',x+Math.cos(k*1.7)*.24,y+.35+k*.2,z+Math.sin(k*1.7)*.24,.09,.09,.09,k%3?0xd8302a:0xe8862a)}
  else if(art==='erdbeere'){R.i('blm',x,y+.1,z,.22,.1,.22,0x4a8a3a);R.i('sph',x+.1,y+.1,z+.08,.06,.07,.06,0xe0303a);R.i('sph',x-.08,y+.12,z-.06,.05,.06,.05,0xe0303a);R.i('blm',x,y+.18,z-.1,.05,.03,.05,0xffffff)}
  else{[-.07,0,.07].forEach(q=>R.i('con',x+q,y+.25,z,.04,.5,.04,0x6aa85a));R.i('sph',x,y+.04,z,.08,.06,.08,0xe8d8b0)}}}
function naSpirale(R,lx,lz){[[1.5,.25],[1.1,.5],[.7,.75],[.35,1.05]].forEach(q=>cyl(q[0],q[1],0x6a4a30,lx,q[1]/2,lz,R.g,true));
  for(let i=0;i<72;i++){const u=i/72,a=u*12.566,r=1.55-u*1.22,h=u*1.0;R.i('sph',lx+Math.cos(a)*r,.13+h,lz+Math.sin(a)*r,.2,.16,.18,[0x9a948a,0xaaa49a,0x8a847a][i%3],a)}
  for(let i=0;i<44;i++){const u=i/44,a=u*12.566+.5,r=1.3-u*1.1,h=u*1.0;R.i('blm',lx+Math.cos(a)*r*.82,.3+h,lz+Math.sin(a)*r*.82,.2,.2,.2,[0x5a9a4a,0x7aa860,0x4a8a5a,0x9a7ad0,0x8ab070][i%5])}R.k(lx,lz,1.6)}
function naScheuche(R,lx,lz,ry){const g=grp(lx,0,lz,R.g);g.rotation.y=ry||0;const o=grp(0,0,0,g);cyl(.07,2.3,0x7a5230,0,1.15,0,o,true);box(1.9,.1,.1,0x7a5230,0,1.75,0,o);
  box(.75,.9,.36,0x3b6fc4,0,1.5,0,o,true);box(.22,.2,.02,0xe0605a,.15,1.35,.19,o);[-1,1].forEach(s=>{box(.65,.26,.28,0x3b6fc4,s*.62,1.75,0,o);cone(.1,.32,0xe8c850,s*1.05,1.73,0,o).rotation.z=-s*Math.PI/2});
  box(.5,.14,.38,0x8a5a32,0,1.12,0,o);cone(.2,.4,0xe8c850,0,.88,0,o).rotation.x=Math.PI;sph(.34,0xe8d8a0,0,2.25,0,o);[-1,1].forEach(s=>sph(.05,0x2a2a2a,s*.12,2.32,.3,o));cone(.05,.3,0xf2862a,0,2.22,.42,o).rotation.x=Math.PI/2;box(.2,.03,.02,0x8a3a2a,0,2.1,.32,o);
  cyl(.55,.05,0x6a4a2a,0,2.5,0,o);cyl(.3,.38,0x6a4a2a,0,2.7,0,o);cyl(.31,.08,0xe0605a,0,2.56,0,o);
  bewegt(o,t=>{o.rotation.z=Math.sin(t*1.3)*.07;o.rotation.y=Math.sin(t*.7)*.15});R.k(lx,lz,.5);return g}
function ortSchulgarten(){const R=rahmen('Schulgarten mit Hochbeeten'),g=R.g;
  R.sch(0,0,11.6,0x82b257,.075);box(16.4,.02,13.6,0xb89a6a,0,.1,-1.6,g).receiveShadow=true;box(3.4,.02,6.2,0xb89a6a,0,.1,8.2,g).receiveShadow=true;
  /* Staketenzaun mit Tor zum Weg */
  zaunL(R.x,R.z,11.2,40,R.b.gap,4.2,0xe0d0a8);[-1,1].forEach(s=>{cyl(.12,1.7,0xc8a070,s*2.1,.85,11.2,g,true);sph(.14,0xe0605a,s*2.1,1.78,11.2,g)});
  /* Hochbeete mit Kohl, Salat, Möhren, Tomaten, Erdbeeren und Zwiebeln */
  [[-5.8,3.6,'kohl'],[5.8,3.6,'salat'],[-5.8,-1.2,'moehre'],[5.8,-1.2,'tomate'],[-5.2,-6,'erdbeere'],[1.2,-3.9,'zwiebel']].forEach((q,i)=>{const w=i>3?2.6:3.4;naHochbeet(R,q[0],q[1],w,1.5);naBeet(R,q[0],q[1],w,1.5,q[2])});
  naSpirale(R,0,-.2);
  /* Gartenhaus mit Gründach und Solarmodul, Regentonne mit Solarpumpe */
  solarHaus(g,4.8,-7.8,4.2,2.8,2.4,{wand:0x9a6a3a,dach:0x4a6a5a,gruen:1,pv:1,tuerX:-.9});R.kasten(4.8,-7.8,4.5,3.1);
  box(.5,.06,.4,0x6a4220,6.2,.08,-6.1,g);cyl(.05,2.2,0x5a6a5a,2.5,1.2,-6.4,g);
  regentonne(...R.P(1.9,-6.6));(function(){const p=grp(.6,0,-6.9,g);cyl(.05,1.6,METALL,0,.8,0,p,true);pvTafel(p,0,1.65,0,.9,.6,.5,0);box(.3,.25,.25,0x3a4a56,.6,1.15,.3,p);R.k(.6,-6.9,.25);
    for(let i=0;i<9;i++)R.i('cyl',-1+i*.32,.12,-5.6+i*.06,.04,.04,.34,0x3a8a4a,1.4)})();
  /* Komposter aus Latten neben dem Haus, Beerensträucher am Zaun */
  (function(){const k=grp(8.3,0,-4.4,g);for(let i=0;i<4;i++)[-1,1].forEach(s=>{box(1.4,.14,.05,0xa8743f,0,.2+i*.26,s*.7,k);box(.05,.14,1.4,0xa8743f,s*.7,.2+i*.26,0,k)});box(1.3,.5,1.3,0x5a3e2a,0,.4,0,k);for(let i=0;i<5;i++)sph(.14,[0xc8a040,0x6a9a40,0xd8602a][i%3],-.4+i*.2,.68,(i%2-.5)*.4,k,1,.5,1);R.kasten(8.3,-4.4,1.5,1.5)})();
  [[-9.3,-1.6],[-9.6,1.2],[9.4,1],[-8.6,-4.6],[-3.6,-9.4]].forEach((p,i)=>{const q=R.P(p[0],p[1]);inst('sph',q[0],.6,q[1],.75,.7,.75,0x3f8a3a);for(let k=0;k<7;k++)inst('sph',q[0]+Math.cos(k)*.62,.45+(k%3)*.2,q[1]+Math.sin(k)*.62,.08,.08,.08,i%2?0xd8202a:0x3a1a4a);kreis(q[0],q[1],.8)});
  /* Kürbisbeet und Vogelscheuche */
  R.sch(-1.4,-8.6,1.9,0x5a3e2a,.11);[[-2.2,-8.2,1],[-.6,-9.2,.8],[-1.6,-9.8,.7],[-.4,-7.9,.6]].forEach(q=>{const p=R.P(q[0],q[1]);kuerbis(p[0],p[1],q[2])});naScheuche(R,-3.4,-8.6,.3);R.k(-1.4,-8.6,1.6);
  /* Kinder gießen und ernten, Lehrer erklärt */
  (function(){const m=rfig(R,-5.4,5.5,Math.PI,naK(0,{st:'zoepfe'}));const k=naKanne(m.g,.47,.4,.55,0x4caf6a,0);naArme(m,.55,.06,1.6,0);bewegt(k,t=>{k.rotation.x=.45+Math.sin(t*1.6)*.12});
    const tp=R.P(-5.4,4.55);naTropfen(scene,tp[0],1.3,tp[1],.42)})();
  (function(){const m=rfig(R,-6.2,.6,Math.PI,naK(1,{st:'cap'}));const b=grp(0,0,0,m.g);[-.08,0,.08].forEach((q,i)=>{cone(.05,.32,0xf2862a,q,-.15,0,b).rotation.x=Math.PI;cone(.05,.3,0x5aa83a,q,.15,0,b)});naArme(m,1.0,.35,2,0,false,b)})();
  (function(){const m=rfig(R,6.4,.6,Math.PI,naK(2,{lang:1,st:'pferd'}));naArme(m,1.7,.3,2.2,1);const k=korb(-.7,.45,0xd8302a,m.g)})();
  (function(){const m=rfig(R,1.9,1.6,naRot(1.9,1.6,0,-.2),naK(3));m.al.rotation.x=-.9;m.ar.rotation.x=-.7})();
  (function(){const s=schubkarre(...R.P(-2.4,-3.6),R.ry+Math.PI/2,0xf2862a);const m=rfig(R,-2.4,-1.5,Math.PI,naK(4,{st:'kurz'}));m.al.rotation.x=-.5;m.ar.rotation.x=-.5})();
  (function(){const m=rfig(R,1.0,-5.6,naRot(1,-5.6,1.9,-6.6),naK(5,{st:'zoepfe'}));naKanne(m.g,.47,.3,.4,0xe0605a,0);m.ar.rotation.x=-.3})();
  (function(){const m=rfig(R,2.8,5.8,naRot(2.8,5.8,-3,3),naE(1,{j:0x2fb5a8,hr:0x2a1d14,st:'kurz',lang:0,bart:1,bartf:0x2a1d14,haut:0xc68a5e}));armSchwung(m,'ar',1.3,.25,1.4,0)})();
  /* Bohnen-Tipi, Sonnenblumen am Zaun, Insektenhotel, rundes Blumenbeet */
  (function(){const x=9.1,z=-1.4;for(let k=0;k<6;k++){const a=k/6*6.283,st=cyl(.03,2.4,0xa8743f,x+Math.cos(a)*.45,1.15,z+Math.sin(a)*.45,g);st.rotation.set(Math.sin(a)*.18,0,-Math.cos(a)*.18);for(let q=0;q<5;q++){R.i('blm',x+Math.cos(a)*(.62-q*.1),.4+q*.4,z+Math.sin(a)*(.62-q*.1),.2,.16,.2,0x4a9a3a);if(q%2)R.i('blm',x+Math.cos(a+.3)*(.6-q*.1),.5+q*.4,z+Math.sin(a+.3)*(.6-q*.1),.07,.07,.07,0xe0402a)}}R.k(x,z,.8)})();
  for(let i=0;i<9;i++){const a=3.55+i*.12,p=R.P(Math.cos(a)*10.2,Math.sin(a)*10.2);sonnenblume(p[0],p[1],2.2+(i%3)*.4)}
  insektenhotel(...R.P(-9.3,4.6),R.ry+naRot(-9.3,4.6,0,0));
  (function(){const x=8,z=7.2;cyl(1.2,.3,0x9a948a,x,.15,z,g,true);cyl(1.05,.05,0x5a3e2a,x,.31,z,g);for(let i=0;i<16;i++){const a=i*2.4,r=Math.sqrt(i/16)*.9;R.i('cyl',x+Math.cos(a)*r,.5,z+Math.sin(a)*r,.03,.4,.03,0x3f9a46);R.i('blm',x+Math.cos(a)*r,.72,z+Math.sin(a)*r,.16,.12,.16,BLF[i%6])}R.k(x,z,1.25)})();
  /* Bank aus Baumstämmen, Gießkannen, Werkzeug */
  (function(){const b=grp(-7.6,0,7.4,g);b.rotation.y=naRot(-7.6,7.4,0,0);[-.8,.8].forEach(x=>cyl(.28,.45,0x6a4a32,x,.22,0,b,true));const s=cyl(.3,2.4,0x8a5a32,0,.62,0,b,true);s.rotation.z=Math.PI/2;R.k(-7.6,7.4,1.1)})();
  naKanne(g,-3.2,0,4.6,0x3b8fc4,1);naKanne(g,8.4,0,5.8,0xf2c030,-.6);[[3.4,-1.1],[-8.4,4.4]].forEach(p=>R.i('box',p[0],.06,p[1],.9,.08,.2,0x8a9098,.4));
  /* Blumen am Zaun, Schmetterling und Biene */
  for(let i=0;i<44;i++){const a=i/44*6.283;if(Math.sin(a)>.82)continue;const r=10.2+(i%3)*.25,x=Math.cos(a)*r,z=Math.sin(a)*r;if(Math.hypot(x-4.8,z+7.8)<3)continue;R.i('cyl',x,.3,z,.03,.6,.03,0x3f9a46);R.i('blm',x,.62,z,.14,.11,.14,BLF[i%6])}
  const f=R.P(0,1);falter(f[0],f[1],5,1.6,0,0xf6d030);falter(f[0]+2,f[1]-2,4,1.9,2,0xf47ab0);const b=R.P(0,-.2);biene(b[0],b[1],1.4,1.6,1,false);biene(b[0],b[1],1.8,1.3,3,true)}

/* ---------- Blühwiese mit Bienenstöcken ---------- */
function naBeute(par,x,z,ry,c1,c2,offen){const g=grp(x,0,z,par);g.rotation.y=ry;[[-.35,-.25],[.35,-.25],[-.35,.25],[.35,.25]].forEach(p=>box(.08,.45,.08,HOLZD,p[0],.22,p[1],g));box(.9,.08,.72,HOLZ,0,.48,0,g);
  box(.78,.42,.62,c1,0,.73,0,g,true);box(.78,.42,.62,c2,0,1.16,0,g,true);box(.8,.02,.64,dk(c1,.75),0,.95,0,g);box(.36,.05,.03,0x2a2018,0,.58,.315,g);box(.6,.04,.24,HOLZ,0,.54,.42,g);
  if(!offen)box(.92,.1,.74,0xe8eae6,0,1.42,0,g,true);else for(let i=0;i<7;i++)box(.04,.06,.56,i%2?0xe8b030:0xc89a30,-.33+i*.11,1.39,0,g);return g}
function naNisthilfe(R,lx,lz,ry){const g=grp(lx,0,lz,R.g);g.rotation.y=ry;const c=Math.cos(ry),s=Math.sin(ry),L=(x,z)=>[lx+x*c+z*s,lz-x*s+z*c];
  [-1.45,1.45].forEach(x=>box(.16,2.9,.16,HOLZD,x,1.45,0,g,true));box(3,2.1,.6,0xb8884a,0,1.75,0,g,true);const d=box(3.5,.1,1.0,0x7a5230,0,2.9,-.05,g);d.rotation.x=.12;
  for(let i=0;i<4;i++)for(let j=0;j<3;j++){const x=-1.1+i*.73,y=1.05+j*.66,k=(i+j*2)%4,f=[0xd8b070,0xa8743f,0xc8a080,0x8a6a4a][k];box(.66,.6,.05,f,x,y,.3,g);
    for(let q=0;q<6;q++){const hx=x-.2+(q%3)*.2,hy=y-.13+Math.floor(q/3)*.26,p=L(hx,.335);R.i('blm',p[0],hy,p[1],k===1?.09:.05,k===1?.09:.05,.02,k===3?0x6a3a20:0x2a1a10,ry)}}
  R.kasten(lx,lz,3.1,.8,ry);for(let i=0;i<14;i++){const a=i/14*3.2,p=L(Math.cos(a)*1.8,.8+Math.sin(a)*.7);R.i('blm',p[0],.5+(i%3)*.12,p[1],.15,.12,.15,[0xf2c830,0xb06ae0,0x4a6ae0,0xffffff][i%4])}return g}
function ortBluehwiese(){const R=rahmen('Blühwiese mit Bienenstöcken'),g=R.g;
  R.sch(0,0,12.8,0x7aae4e,.075);R.sch(0,.4,4.3,0xa8c878,.1);box(3.2,.02,8.4,0xa8c878,0,.1,8.4,g).receiveShadow=true;
  /* bunte Bienenkästen im Bogen am Rand, einer offen */
  const BK=[[0x5a9ad8,0xf2c830],[0xe0605a,0xf4f2ec],[0x6ac06a,0xf59e3f],[0xf2c830,0xb08ad8],[0xb08ad8,0x5a9ad8],[0xf59e3f,0x6ac06a]],HP=[];
  BK.forEach((q,i)=>{const a=-2.75+i*.46,x=Math.cos(a)*9.6,z=Math.sin(a)*9.6;HP.push([x,z]);naBeute(g,x,z,naRot(x,z,0,0),q[0],q[1],i===2).scale.setScalar(1.35);R.kasten(x,z,1.3,1.1,naRot(x,z,0,0))});
  (function(){const p=HP[2],d=grp(p[0]+1.1,0,p[1]+.7,g);box(.92,.1,.74,0xe8eae6,0,.05,0,d);d.rotation.y=.5})();
  /* Imkerin in heller Schutzkleidung mit Schleierhut zeigt eine Wabe, Imker am offenen Kasten */
  const schleier=m=>{cyl(.66,.05,0xf4f2ec,0,.42,0,m.kopf);cyl(.36,.3,0xf4f2ec,0,.6,0,m.kopf);cyl(.58,.62,0x5a5e58,0,.1,0,m.kopf);[-1,1].forEach(s=>box(.18,.12,.3,0xf2c030,s*.5,-.7,0,m.g))};
  (function(){const m=rfig(R,-.6,-6.4,0,naE(0,{j:0xf4f2ec,h:0xf4f2ec,hr:0x6b4626}));schleier(m);const w=grp(0,0,0,m.g);box(.9,.62,.05,0xe8a820,0,.35,.05,w);box(.96,.06,.08,HOLZ,0,.68,.05,w);for(let i=0;i<14;i++)sph(.05,0xf2c040,-.33+(i%5)*.16,.15+Math.floor(i/5)*.17,.09,w,1,1,.3);naArme(m,1.25,.12,1.1,0,true,w,.6)})();
  (function(){const p=HP[2],q=[p[0]+1.2,p[1]+1.3],m=rfig(R,q[0],q[1],naRot(q[0],q[1],p[0],p[1]),naE(3,{j:0xf4f2ec,h:0xf4f2ec,hr:0x2a1d14,haut:0x8a5a3a,st:'kurz',lang:0}));schleier(m);const r=grp(0,0,0,m.g);box(.05,.5,.35,0xe8a820,0,-.1,0,r);naArme(m,.9,.2,1.5,1,false,r)})();
  /* Absperrung mit Seil, dahinter die Kinder mit Abstand, eine Lehrerin */
  for(let i=0;i<5;i++)cyl(.06,.95,0x8a5a32,-4.4+i*2.2,.48,-3.6,g,true);box(8.8,.05,.05,0xf2f0e6,0,.85,-3.6,g);R.linie(-4.5,-3.6,4.5,-3.6,.15);
  [[-2.6,-1.6],[-.8,-2.1],[1,-1.9],[2.7,-1.4]].forEach((p,i)=>{const m=rfig(R,p[0],p[1],naRot(p[0],p[1],-.6,-6.4),naK(i+2));if(i===1)armSchwung(m,'ar',2.4,.3,2,0);if(i===3)m.al.rotation.x=-.4});
  (function(){const m=rfig(R,4.2,.6,naRot(4.2,.6,0,-6),naE(2,{j:0x9b6fd0,hr:0xe8c24a}));m.al.rotation.x=-.6})();
  /* Schaukasten-Beute mit Glas: Kinder sehen den Bienen bei der Arbeit zu */
  (function(){const x=-8,z=1.8,ry=naRot(x,z,0,0),s=grp(x,0,z,g);s.rotation.y=ry;box(.12,1.2,.12,HOLZD,0,.6,0,s,true);box(1.5,1.1,.5,0xb8884a,0,1.7,0,s,true);box(1.2,.8,.06,0xe8a820,0,1.7,.08,s);for(let i=0;i<8;i++)sph(.07,0x3a2a10,-.45+(i%4)*.3,1.5+Math.floor(i/4)*.35,.13,s,1,1,.4);glas(1.3,.9,.04,0,1.7,.27,s);box(1.6,.1,.6,0x7a5230,0,2.3,0,s);R.k(x,z,.6);
    const m=rfig(R,-6.6,3,naRot(-6.6,3,x,z),naK(6,{st:'zoepfe'}));m.al.rotation.x=-.5;rfig(R,-6.2,1.3,naRot(-6.2,1.3,x,z),naK(7,{st:'cap'}))})();
  naNisthilfe(R,8.6,2.2,naRot(8.6,2.2,0,0));
  /* große Holzbiene auf einem Pfahl (schaukelt im Wind), Baumstumpf-Hocker im Halbkreis */
  (function(){const x=-4.4,z=5.4,p=grp(x,0,z,g);cyl(.1,2.4,0x7a5230,0,1.2,0,p,true);const b=grp(0,2.75,0,p);b.rotation.y=-.6;
    sph(.6,0xf2c030,0,0,0,b,1.5,1,1);[-.35,.25].forEach(q=>sph(1,0x2a2a2a,q,0,0,b,.12,.62,.62));sph(.42,0x2a2a2a,1,.12,0,b);[-1,1].forEach(s=>{sph(.12,0xffffff,1.28,.25,s*.2,b);sph(.06,0x111111,1.36,.26,s*.2,b);cyl(.03,.5,0x2a2a2a,1.15,.65,s*.18,b).rotation.x=s*.4;sph(.07,0x2a2a2a,1.2,.9,s*.28,b)});
    cone(.12,.35,0x2a2a2a,-.95,0,0,b).rotation.z=Math.PI/2;const fl=[-1,1].map(s=>{const w=grp(0,.45,s*.2,b);sph(.5,0xe4f4ff,0,.1,s*.4,w,1,.12,.8);return w});bewegt(b,t=>{b.rotation.z=Math.sin(t*.9)*.12;fl[0].rotation.x=-.3+Math.sin(t*6)*.25;fl[1].rotation.x=.3-Math.sin(t*6)*.25});R.k(x,z,.3)})();
  for(let i=0;i<6;i++){const a=.35+i*.5,x=Math.cos(a)*3.6,z=.4+Math.sin(a)*3.6;if(Math.abs(x)<1.8)continue;cyl(.32,.45,0x8a6a42,x,.22,z,g,true);cyl(.3,.03,0xcfa86a,x,.46,z,g);R.k(x,z,.35)}
  /* hohe bunte Wiese: Gräser und viele Blüten */
  const frei=(x,z)=>Math.hypot(x,z-.4)>4.6&&!(Math.abs(x)<2.1&&z>3.5)&&!HP.some(p=>Math.hypot(p[0]-x,p[1]-z)<1.3)&&!(z<-3&&z>-7.6&&Math.abs(x)<5)&&Math.hypot(x+8,z-1.8)>1.1&&Math.hypot(x-8.6,z-2.2)>2&&Math.hypot(x+6.4,z-2.1)>1.5&&Math.hypot(x+4.4,z-5.4)>.8&&naFrei(R,x,z,.6);
  const WF=[0xe03a2a,0x4a6ae0,0xffffff,0xf2c830,0xb06ae0,0xf47ab0,0xf59e3f,0xe03a2a,0xffffff];let n=0,t=0;
  while(n<420&&t++<3000){const a=nr()*6.283,q=Math.sqrt(nr())*12.4,x=Math.cos(a)*q,z=Math.sin(a)*q;if(!frei(x,z))continue;const h=.45+nr()*.23;
    if(n%3===0)R.i('con',x,h/2,z,.22,h,.22,[0x5a9a3a,0x6aa844,0x7ab04a][n%3]);else{R.i('cyl',x,h/2,z,.025,h,.025,0x4a9a40);R.i('blm',x,h,z,.15,.11,.15,WF[n%9]);if(n%4===1)R.i('blm',x+.05,h+.06,z,.06,.06,.06,0xf2c830)}n++}
  /* Königskerzen, Lupinen und Sonnenblumen */
  t=0;n=0;while(n<26&&t++<400){const a=nr()*6.283,q=6+nr()*6.2,x=Math.cos(a)*q,z=Math.sin(a)*q;if(!frei(x,z))continue;
    if(n%3===0){R.i('cyl',x,.8,z,.05,1.6,.05,0x6a9a50);for(let k=0;k<5;k++)R.i('blm',x,1.1+k*.18,z,.14,.12,.14,0xf2d030)}else if(n%3===1){R.i('cyl',x,.45,z,.05,.9,.05,0x4a8a3a);R.i('con',x,1.1,z,.16,.6,.16,n%2?0xb06ae0:0xf47ab0)}else{const p=R.P(x,z);sonnenblume(p[0],p[1],1.9+nr()*.5)}n++}
  /* Bienen: Schwarm an den Kästen, einzelne Bienen und Hummeln auf den Blüten, Schmetterlinge */
  const HW=HP.map(p=>R.P(p[0],p[1]));schwarm(gSphL,0x2a2010,36,(i,t)=>{const h=HW[i%6],a=t*(1.2+(i%5)*.2)+i*1.7,r=.5+(i%4)*.35;return[h[0]+Math.cos(a)*r,1.1+Math.sin(t*2.3+i)*.5+(i%3)*.25,h[1]+Math.sin(a*1.3)*r,.07,.06,.07]});
  schwarm(gSphL,0xf2c030,36,(i,t)=>{const h=HW[i%6],a=t*(1.2+(i%5)*.2)+i*1.7,r=.5+(i%4)*.35;return[h[0]+Math.cos(a)*r+.03,1.1+Math.sin(t*2.3+i)*.5+(i%3)*.25,h[1]+Math.sin(a*1.3)*r,.06,.07,.06]});
  [[6,-4],[-6,-2],[-5,7],[6,7]].forEach((p,i)=>{const q=R.P(p[0],p[1]);biene(q[0],q[1],2.2,1.2,i*1.3,i%2===1)});
  [[0,0,0xf6d030],[-4,6,0xffffff],[5,5,0xf08a2a],[-7,-5,0x4a8ae0]].forEach((p,i)=>{const q=R.P(p[0],p[1]);falter(q[0],q[1],3.5,1.6+(i%2)*.4,i*1.9,p[2])})}

/* ---------- Streuobstwiese mit Saftpresse ---------- */
const naSchaf=automerge(function(par){return vier(par,{f:0xf2efe4,w:0xf2efe4,d:0x2a2420,lf:0x3a3430,hf:0x3a3430,sc:0x4a4440,nf:0xe8e4d8,h:.92,bl:.78,bh:.5,bw:.44,lr:.06,bauch:1,na:.45,nl:.28,nr:.16,hr:.2,hl:1.45,ht:.3,gr:.9,oh:.9,ef:0x3a3430,tr:.1,tl:1,tw:5,
  x:g=>{for(let i=0;i<9;i++)sph(.27,0xf6f3ea,-.55+(i%3)*.52,1.0+((i*7)%3)*.1,-.24+Math.floor(i/3)*.24,g)}})});
function naBirnbaum(R,lx,lz,s){const p=R.P(lx,lz),x=p[0],z=p[1];inst('cyl',x,1.3*s,z,.36*s,2.6*s,.36*s,0x5a4a36);inst('cyl',x+.5*s,2.9*s,z+.2*s,.2*s,1.4*s,.2*s,0x5a4a36);inst('sphT',x,4.4*s,z,2.1*s,2.6*s,2.1*s,0x4a8e40);inst('blm',x+.8*s,5.3*s,z+.4*s,1.3*s,1.4*s,1.3*s,0x56a048);inst('blm',x-.9*s,3.8*s,z-.3*s,1.3*s,1.1*s,1.3*s,0x4a8a3a);
  for(let i=0;i<11;i++){const a=i*.62,y=3.2+((i*37)%10)/10*2;inst('blm',x+Math.cos(a)*1.95*s,y*s,z+Math.sin(a)*1.95*s,.17*s,.25*s,.17*s,0xc8c83a)}kreis(x,z,.55*s)}
function naLeiter(par,x,z,ry,h,k){const g=grp(x,0,z,par);g.rotation.y=ry;const t=grp(0,0,0,g);t.rotation.x=-(k||.25);[-.35,.35].forEach(s=>box(.08,h,.08,0xb8884a,s,h/2,0,t));for(let i=1;i<h/.42;i++)box(.7,.05,.06,0xa8743f,0,i*.42,0,t);return g}
function naSaftmobil(R,lx,lz){const g=grp(lx,0,lz,R.g),ST=0xc8ccd2;
  box(4.8,.2,2.1,0x5a5e66,0,.75,0,g,true);box(4.8,.06,2.1,0x8a8e96,0,.88,0,g);
  [-.5,.5].forEach(x=>[-1,1].forEach(s=>{const w=cyl(.38,.22,0x2a2a2a,x,.38,s*1.12,g,true);w.rotation.x=Math.PI/2;cyl(.18,.24,METALL,x,.38,s*1.12,g).rotation.x=Math.PI/2}));[-1,1].forEach(s=>box(1.6,.06,.3,0x4a4e56,0,.82,s*1.12,g));
  const d=box(1.5,.1,.1,0x4a4e56,3.05,.6,0,g);d.rotation.z=.2;cyl(.1,.4,METALL,3.7,.3,0,g);cyl(.13,.1,0x2a2a2a,3.7,.12,0,g).rotation.x=Math.PI/2;
  /* Dach mit Solarmodulen: Strom für Mühle und Presse */
  [[-2.3,-1],[2.3,-1],[-2.3,1],[2.3,1]].forEach(p=>cyl(.05,2.3,METALL,p[0],2.03,p[1],g));box(5,.1,2.4,WEISS,0,3.2,0,g,true);pvTafel(g,0,3.3,0,4.6,2.1,.06,0);
  /* Obstmühle mit Trichter voller Äpfel und Kurbelrad */
  box(.9,.8,.9,ST,-1.6,1.3,0,g,true);const tr=cone(.65,.6,ST,-1.6,1.98,0,g);tr.rotation.x=Math.PI;for(let i=0;i<8;i++)sph(.12,[0xd8302a,0x9ac83a,0xf2c830][i%3],-1.6+Math.cos(i*.8)*.3,2.12+(i%2)*.06,Math.sin(i*.8)*.3,g);
  const K=grp(-1.6,1.35,.5,g);const ring=new THREE.Mesh(new THREE.TorusGeometry(.42,.04,5,16),mat(0xd8302a));K.add(ring);for(let i=0;i<3;i++)box(.04,.82,.04,0xd8302a,0,0,0,K).rotation.z=i*1.047;sph(.07,0x6a6a70,0,0,.03,K);cyl(.04,.3,0x2a2a2a,.38,0,.15,K).rotation.x=Math.PI/2;
  bewegt(K,t=>{K.rotation.z=-t*2.2});
  /* Packpresse mit Spindel; die Pressplatte senkt sich */
  cyl(.55,1.0,ST,0,1.42,0,g,true);[1.12,1.72].forEach(y=>cyl(.57,.06,0x8a8e96,0,y,0,g));[-1,1].forEach(s=>box(.1,1.7,.1,0x6a6a70,s*.68,1.75,0,g));box(1.46,.14,.14,0x6a6a70,0,2.62,0,g);cyl(.05,1.0,0x6a6a70,0,2.4,0,g);
  const PP=grp(0,2.0,0,g);cyl(.5,.1,0xd8302a,0,0,0,PP);bewegt(PP,t=>{PP.position.y=2.02+Math.sin(t*.8)*.1});
  /* Schlauch zum Erhitzer, Zapfhahn, Saft läuft in eine Flasche */
  const sl=cyl(.05,1.0,0xe8e8e0,.8,1.15,0,g);sl.rotation.z=Math.PI/2;box(.9,1.1,.8,ST,1.6,1.45,0,g,true);cyl(.12,.04,0xf2f2f0,1.6,1.75,.41,g).rotation.x=Math.PI/2;box(.32,.14,.02,0x2a4a2a,1.6,1.45,.41,g);
  box(.08,.08,.25,METALL,1.6,1.55,.52,g);cyl(.03,.12,METALL,1.6,1.48,.62,g);cyl(.1,.38,0xd8962a,1.6,1.07,.62,g);cyl(.05,.08,0xd8962a,1.6,1.3,.62,g);const st=cyl(.018,.16,0xf2a830,1.6,1.36,.62,g);
  const tp=grp(1.6,1.42,.62,g),dr=sph(.035,0xf2a830,0,0,0,tp);bewegt(tp,t=>{dr.position.y=-((t*1.5)%1)*.12});
  /* Trester-Wanne unter der Presse, Kanister mit Saft */
  box(1.1,.35,.8,0xf4f2ec,-.2,.18,1.5,g,true);box(1.0,.05,.7,0x8a5a2a,-.2,.36,1.5,g);
  R.kasten(lx,lz,4.9,2.4);R.k(lx+3.6,lz,.35);R.k(lx-.2,lz+1.5,.6);return g}
function ortStreuobst(){const R=rahmen('Streuobstwiese mit Saftpresse'),g=R.g;
  R.sch(0,0,12.6,0x7cb252,.075);R.sch(1.4,1.6,4.6,0xc8b88a,.1);
  /* alte Apfel- und Birnbäume in lockeren Reihen */
  const BA=[[-8.6,-5,1.15,'a'],[-2.6,-8.8,1.05,'b'],[3.8,-7.2,1.05,'a'],[-10.2,2.4,.95,'b'],[-7,8.2,1.0,'a'],[8.4,7.4,1.0,'b'],[9.2,-1.4,1.0,'a'],[-4.6,-1.4,.85,'a']];
  BA.forEach((q,i)=>{if(q[3]==='a'){const p=R.P(q[0],q[1]);apfelbaum(p[0],p[1],q[2],i%3===2?0xf2c230:0xd8302a);for(let k=0;k<8;k++){const a=k*.8+i,r=.8+((k*37)%10)/10*1.6;R.i('sph',q[0]+Math.cos(a)*r,.12,q[1]+Math.sin(a)*r,.14,.13,.14,i%3===2?0xe8c040:0xd8302a)}}else naBirnbaum(R,q[0],q[1],q[2])});
  /* Leiter am Apfelbaum, oben pflückt jemand, unten hält eine Frau den Korb */
  (function(){const T=BA[0],bx=-7.2,bz=-3.7,ry=Math.atan2(-(T[0]-bx),-(T[1]-bz));naLeiter(g,bx,bz,ry,3.2,.3);R.k(bx,bz,.5);const dx=T[0]-bx,dz=T[1]-bz,l=Math.hypot(dx,dz),px=bx+dx/l*.55,pz=bz+dz/l*.55;
    const m=mfig(px,pz,naRot(px,pz,T[0],T[1]),naE(0,{j:0xe0605a,hr:0x6b4626,y:1.25}),g);armSchwung(m,'ar',2.4,.35,1.6,0);m.al.rotation.x=-1.6;korb(.5,-.1,0xd8302a,m.g).position.y=.4;
    const w=rfig(R,-6,-2.6,naRot(-6,-2.6,T[0],T[1]),naE(1,{j:0x4caf6a,hr:0xe8c24a,haut:0xf2d0b0}));const k=korb(0,0,0xd8302a,w.g);naArme(w,1.9,.08,1.2,0,true,k,1,0)})();
  /* Mann mit Obstpflücker-Stange, Kind sammelt Fallobst */
  (function(){const T=BA[2],m=rfig(R,2.4,-4.6,naRot(2.4,-4.6,T[0],T[1]),naE(4,{j:0x3b8fc4,hr:0x9a9a9a,st:'kurz',lang:0,hut:'hut',hutf:0x8a6a3a,haut:0xd8a07a}));
    const p=grp(0,0,0,m.g);cyl(.03,3.4,0xa8743f,0,.9,.4,p).rotation.x=.25;const kb=grp(0,2.6,.85,p);cyl(.2,.25,0x6a8a4a,0,0,0,kb);sph(.09,0xd8302a,0,.12,0,kb);naArme(m,1.4,.2,1.3,0,true,p,.8,0)})();
  (function(){const m=rfig(R,-3,-5.6,naRot(-3,-5.6,-2.6,-8.8),naK(0,{st:'zoepfe'}));const k=korb(.5,.35,0xd8302a,m.g);armSchwung(m,'al',.6,.5,2.4,0);for(let i=0;i<6;i++)R.i('sph',-2.2+Math.cos(i*1.1)*1.2,.12,-6.9+Math.sin(i*1.1)*.9,.14,.13,.14,0xc8c83a)})();
  /* mobile Saftpresse mit Solardach, Kisten voller Äpfel */
  naSaftmobil(R,1.6,.4);
  [[-2.6,-.4,0xd8302a],[-2.6,.7,0x9ac83a],[-3.9,-.4,0xd8302a],[-3.9,.7,0xf2c830],[-2.6,1.8,0xd8302a]].forEach(q=>kiste(q[0],q[1],q[2],g).rotation.y=Math.PI/2);R.kasten(-3.2,.7,2.2,3.2);
  (function(){const m=rfig(R,-1.4,2.3,naRot(-1.4,2.3,-.2,1.5),naE(5,{j:0x2fb5a8,hr:0x2a1d14,st:'kurz',lang:0,haut:0x8a5a3a}));naArme(m,1.3,.35,2.2,0)})();
  (function(){const m=rfig(R,3.2,2.6,Math.PI,naE(2,{j:0xf59e3f,hr:0xb5651d,schuerze:1}));naArme(m,1.0,.1,1.2,0,true)})();
  /* Probiertisch mit Saftflaschen, Kinder trinken */
  tischL(g,6.6,3.6,2.6,1.1,0xf2eadc);R.kasten(6.6,3.6,2.6,1.1);for(let i=0;i<10;i++){const x=5.6+(i%5)*.45,z=3.3+Math.floor(i/5)*.5;R.i('cyl',x,1.19,z,.08,.36,.08,0xd8962a);R.i('cyl',x,1.42,z,.05,.1,.05,0xd8962a);R.i('cyl',x,1.49,z,.055,.04,.055,0x3a8a4a)}
  [[5,1.6],[8.6,4.6]].forEach((p,i)=>{const m=rfig(R,p[0],p[1],naRot(p[0],p[1],6.6,3.6),naK(i+3));const b=grp(.47,1.9,.68,m.g);cyl(.1,.3,0xf2a830,0,0,0,b);bewegt(m.ar,t=>{const a=1.85+Math.sin(t*1.2+i*2)*.3;m.ar.rotation.x=-a;b.position.set(.47,1.62-.76*Math.cos(a),.76*Math.sin(a))})});
  [[8.2,1.6],[8.8,2.2]].forEach(p=>{box(.6,.6,.6,0xc8a070,p[0],.3,p[1],g,true);box(.12,.12,.12,0xd8302a,p[0],.45,p[1]+.3,g)});R.k(8.5,1.9,.8);
  /* Schafe und Hühner unter den Bäumen */
  [[-9.6,-1.4,.4],[-7.4,-.2,2.8],[-10.6,5,-.6],[-8.6,4.4,1.7]].forEach((p,i)=>naTier(R,naSchaf,p[0],p[1],p[2],i===3?.7:1,i===3?.6:.9));
  [[6.6,-2.6,0],[7.6,-3.6,2],[5.8,-4,4],[7,-1.8,1.5]].forEach((p,i)=>naTier(R,i===0?hahnM:henneM,p[0],p[1],p[2],1.1,.35));
  /* Wiese mit Klee und Löwenzahn, Bienenkasten des Imkers am Rand */
  let n=0,t=0;while(n<220&&t++<1600){const a=nr()*6.283,q=Math.sqrt(nr())*12.2,x=Math.cos(a)*q,z=Math.sin(a)*q;if(Math.hypot(x-1.4,z-1.6)<5||(Math.abs(x)<2&&z>6)||!naFrei(R,x,z,.6))continue;
    if(n%2)R.i('con',x,.25,z,.18,.5,.18,[0x5a9a3a,0x6aa844][n%4>1?1:0]);else R.i('blm',x,.22,z,.1,.08,.1,[0xf2d030,0xffffff,0xf2d030,0xe0a0c8][n%4]);n++}
  naBeute(g,-11,-3.6,naRot(-11,-3.6,0,0),0xf2c830,0x6ac06a);R.k(-11,-3.6,.6);
  const f=R.P(-4,4);falter(f[0],f[1],4,1.6,1,0xf6d030);const w=R.P(-8,-4);biene(w[0],w[1],2,2.2,2,false)}

/* ---------- Klimawald zum Bäumepflanzen ---------- */
function naSetzling(R,lx,lz,k){const c=k%4;R.i('box',lx+.14,.7,lz,.07,1.4,.07,0xa8743f);R.i('blm',lx,.09,lz,.32,.06,.32,0x6a4a2a);
  if(c===0){R.i('cyl',lx,.45,lz,.13,.9,.13,0xc8dca0);R.i('blm',lx,1.0,lz,.24,.22,.24,0x5aa844)}else if(c===1){R.i('con',lx,.55,lz,.42,1.0,.42,0x2f6b44);R.i('con',lx,.95,lz,.26,.6,.26,0x357a4e)}
  else if(c===2){R.i('cyl',lx,.45,lz,.13,.9,.13,0xe0d8b8);R.i('blm',lx,1.02,lz,.22,.2,.22,0x6ab04a)}else{R.i('cyl',lx,.5,lz,.03,1,.03,0x6a4a30);R.i('blm',lx,.95,lz,.36,.3,.36,0x7ab84a);R.i('blm',lx+.15,.7,lz,.22,.2,.22,0x6aa844)}}
function naTopf(par,x,y,z,k){const g=grp(x,y,z,par);cyl(.16,.24,0x8a4a2a,0,.12,0,g);if(k%2)cone(.2,.6,0x2f6b44,0,.52,0,g);else{cyl(.02,.4,0x6a4a30,0,.4,0,g);sph(.18,0x6ab04a,0,.62,0,g)}return g}
function ortKlimawald(){const R=rahmen('Klimawald zum Bäumepflanzen'),g=R.g;
  R.sch(0,0,15.6,0x7a9e4e,.075);
  /* Pflanzreihen: Setzlinge mit Pfahl und Schutzhülle, die vorderste Reihe wird gerade gepflanzt */
  const RZ=[3.2,.2,-2.8,-5.8,-8.8];let k=0;
  RZ.forEach((z,ri)=>{const xm=Math.min(10.6,Math.sqrt(14.2*14.2-z*z)-1);R.i('box',0,.085,z,2*xm+1,.04,1.0,0x6a5030);let x0=null,x1=null;
    for(let x=-xm;x<=xm+.01;x+=1.75){if(ri===0&&x>-1)continue;naSetzling(R,x,z,k++);if(x0===null)x0=x;x1=x}if(x0!==null)R.linie(x0-.3,z,x1+.3,z,.3)});
  /* Pflanzlöcher mit Erdhaufen */
  const loch=(x,z)=>{cyl(.45,.02,0x3a2a1a,x,.1,z,g);sph(.5,0x6a4a2a,x+.75,.05,z+.1,g,1,.5,.8)};loch(1.6,3.2);loch(6.6,3.2);
  /* Familie 1: Mutter gräbt, Kind hält den Setzling, Vater gießt */
  (function(){const m=rfig(R,1.6,4.4,Math.PI,naE(0,{j:0x9b6fd0,hr:0x2a1d14,haut:0xc68a5e}));const s=naSpaten(grp(0,0,0,m.g));naArme(m,.9,.25,2.5,0,true,s.parent,.6,0)})();
  (function(){const m=rfig(R,.2,4.3,naRot(.2,4.3,1.6,3.2),naK(0,{st:'zoepfe'}));const t=naTopf(m.g,0,0,0,1);t.scale.setScalar(1.2);naArme(m,1.0,.05,1,0,true,t,0,0)})();
  (function(){const m=rfig(R,3.1,4.6,naRot(3.1,4.6,1.6,3.2),naE(1,{j:0x3b8fc4,hr:0x6b4626,st:'kurz',lang:0,bart:1,bartf:0x6b4626}));const kn=naKanne(m.g,.47,.4,.55,0x4caf6a,0);naArme(m,.55,.06,1.4,0);bewegt(kn,t=>{kn.rotation.x=.5+Math.sin(t*1.4)*.12});
    const p=R.P(2.3,3.6);naTropfen(scene,p[0],1.35,p[1],.9)})();
  /* Familie 2: Opa gräbt, zwei Kinder mit Setzling und Gießkanne */
  (function(){const m=rfig(R,6.6,4.4,Math.PI,naE(2,{j:0x8a6a4a,hr:0xd8d8d8,st:'kurz',lang:0,hut:'muetze',hutf:0x4caf6a,haut:0xf2d0b0}));const s=naSpaten(grp(0,0,0,m.g));naArme(m,.9,.25,2.5,1.5,true,s.parent,.6,0)})();
  (function(){const m=rfig(R,5.2,4.2,naRot(5.2,4.2,6.6,3.2),naK(3,{st:'cap'}));const t=naTopf(m.g,0,0,0,0);t.scale.setScalar(1.2);naArme(m,1.0,.05,1,0,true,t,0,0)})();
  (function(){const m=rfig(R,8.2,4.6,naRot(8.2,4.6,6.6,3.2),naK(5,{lang:1,st:'pferd'}));naKanne(m.g,.47,.3,.4,0xf2c030,0);armSchwung(m,'al',.3,.25,1.8,0)})();
  /* Försterin am Kistenstapel mit Setzlingen, Bauwagen der Försterei */
  (function(){const k=grp(-3.8,0,6.2,g);box(1.6,.5,1.0,0xb8884a,0,.25,0,k,true);for(let i=0;i<6;i++)naTopf(k,-.5+(i%3)*.5,.38,-.22+Math.floor(i/3)*.44,i);R.kasten(-3.8,6.2,1.7,1.1);
    const k2=grp(-5.6,0,6.6,g);box(1.0,.4,.8,0xb8884a,0,.2,0,k2,true);for(let i=0;i<4;i++)naTopf(k2,-.25+(i%2)*.5,.3,-.18+Math.floor(i/2)*.36,i+1);R.kasten(-5.6,6.6,1.1,.9);
    const m=rfig(R,-4,4.6,naRot(-4,4.6,1,3.5),naE(3,{j:0x4a6a3a,h:0x5a4a3a,hr:0xb5651d,hut:'hut',hutf:0x3a5a2a}));const t=naTopf(m.g,0,0,0,1);naArme(m,1.2,.12,1.1,0,true,t,0,0)})();
  bauwagen(...R.P(-9.6,7.2),R.ry+naRot(-9.6,7.2,0,0),0x4a7a4a);(function(){const p=R.P(-9.6,7.2);pvTafel(scene,p[0],3.75,p[1],2.8,1.6,.3,R.ry+naRot(-9.6,7.2,0,0))})();
  naKanne(g,4.2,0,5.8,0x3b8fc4,.8);naKanne(g,-1.6,0,5.4,0x4caf6a,-.4);schubkarre(...R.P(9.8,6.4),R.ry+2.4,0x6a4a2a);
  /* ältere Bäume am Rand, Nistkästen mit Vögeln, Rehe, Eichhörnchen */
  [[-12.6,-4,0,1.1],[-11.8,-9.4,2,1.0],[-6.4,-12.8,1,1.05],[-.6,-13.6,0,1.15],[5.4,-12.8,3,1.0],[10.6,-9.2,2,1.1],[12.8,-3.2,1,1.0],[13.2,3,3,.95],[-13.4,2,2,.95],[11.6,9.6,0,.9]].forEach(q=>{const p=R.P(q[0],q[1]);if(wegAbstand(p[0],p[1])>3.5)baum(p[0],p[1],q[2],q[3])});
  [[-10.4,-6.4],[2.6,-12],[11.4,-6]].forEach((q,i)=>{const p=R.P(q[0],q[1]),r=R.ry+naRot(q[0],q[1],0,0);nistkasten(p[0],p[1],2.8,r);sitz(p[0],3.5,p[1],r,(i*2)%6,1.3)});
  naTier(R,p=>rehM(p,false),-6.4,-10.8,.6,1,.8);naTier(R,p=>rehM(p,true),-4.8,-11.2,.2,.7,.6);
  (function(){const p=R.P(8.8,-10.6);stumpf(p[0],p[1],1);const e=eichM(scene);e.position.set(p[0],.75,p[1]);e.scale.setScalar(2);e.rotation.y=R.ry;leben(e)})();
  for(let i=0;i<70;i++){const a=nr()*6.283,q=11+nr()*4,x=Math.cos(a)*q,z=Math.sin(a)*q;if(z>7.5&&Math.abs(x)<3.5)continue;if(!naFrei(R,x,z,1))continue;const p=R.P(x,z);if(i%3===0)farn(p[0],p[1],1);else if(i%3===1)gras(p[0],p[1],.7);else blumeI(p[0],p[1])}
  const v=R.P(0,-4);flieger(v[0],v[1],9,9,1,.4,SV[0][0],SV[0][1]);falter(v[0]+4,v[1],5,1.5,3,0xffffff)}

/* ---------- Moor mit Holzsteg ---------- */
function naKranich0(par){const g=grp(0,0,0,par);[-.12,.12].forEach(z=>cyl(.04,1.6,0x2a2a2a,0,.8,z,g));sph(.5,0x9aa0a8,0,1.85,0,g,1.4,.75,.7).castShadow=true;sph(.38,0x6a7078,-.62,1.78,0,g,1.1,.8,.85);
  const hl=grp(.55,2.0,0,g);cyl(.07,1.2,0x9aa0a8,0,.6,0,hl);const k=grp(0,1.25,0,hl);sph(.16,0x1a1a1e,0,0,0,k,1.2,1,1);sph(.07,0xd8302a,0,.13,0,k);box(.3,.08,.33,0xf2f2f0,-.05,-.08,0,k);cone(.04,.5,0x6a6a60,.32,-.02,0,k).rotation.z=-Math.PI/2;[-1,1].forEach(s=>sph(.03,0xd8a020,.08,.04,s*.13,k));
  g.userData.anim=t=>{const u=Math.max(0,Math.sin(t*.4));hl.rotation.z=-u*1.3;k.rotation.z=u*1.0};return g}
const naKranich=automerge(naKranich0);
function ortMoor(){const R=rahmen('Moor mit Holzsteg'),g=R.g,MX=0,MZ=-2.4,MR=9.2,W=2.2,Y=.27;
  R.sch(0,0,14.6,0x8aa45a,.07);R.sch(MX,MZ,MR+1,0x7a7a4a,.085);R.sch(MX,MZ,MR,0x5a5838,.1);
  /* nasse Flecken und kleine Wasserlöcher */
  const LO=[[4.2,-4.6,1.6],[-1.4,-3.4,1.1],[3,2.2,1.3],[-6.6,1.6,1.0],[2.2,-6.6,.9],[-6.8,-6,1.2],[6.4,0,.9]];
  LO.forEach(q=>{R.sch(q[0],q[1],q[2]+.5,0x3a4a30,.11);R.sch(q[0],q[1],q[2],0x2f5a66,.125);R.sch(q[0]-q[2]*.2,q[1]+q[2]*.15,q[2]*.5,0x4a7a88,.13)});
  /* Holzbohlensteg im Bogen: vom Stichweg durchs Moor bis zum Hauptweg */
  const S=spl([[0,8.6],[0,5.4],[-2,2.2],[-4.4,-1],[-4.6,-4.4],[-2.2,-7.4],[1.6,-8.8],[5.2,-9.8],[7.8,-12.4]],.6),N=[],C=[0];
  for(let i=0;i<S.length;i++){const a=S[Math.max(0,i-1)],b=S[Math.min(S.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;N.push([-(b[1]-a[1])/l,(b[0]-a[0])/l,(b[0]-a[0])/l,(b[1]-a[1])/l]);if(i)C.push(C[i-1]+Math.hypot(S[i][0]-S[i-1][0],S[i][1]-S[i-1][1]))}
  let iP=0;S.forEach((p,i)=>{if(Math.hypot(p[0]+4.6,p[1]+2.8)<Math.hypot(S[iP][0]+4.6,S[iP][1]+2.8))iP=i});
  const nP=N[iP],so=Math.hypot(S[iP][0]+nP[0]-MX,S[iP][1]+nP[1]-MZ)>Math.hypot(S[iP][0]-nP[0]-MX,S[iP][1]-nP[1]-MZ)?1:-1,imMoor=(x,z)=>Math.hypot(x-MX,z-MZ)<MR+.9;
  S.forEach((p,i)=>{const n=N[i],ry=Math.atan2(n[2],n[3]);R.i('box',p[0],Y,p[1],W,.1,.64,i%3?0x9a7a4a:0x8a6a42,ry);
    if(i%3===0){[-1,1].forEach(s=>{R.i('cyl',p[0]+n[0]*s*(W/2-.2),.12,p[1]+n[1]*s*(W/2-.2),.08,.26,.08,0x4a3220);const nah=s===so&&Math.abs(C[i]-C[iP])<1.9;if(!nah)R.i('box',p[0]+n[0]*s*(W/2+.02),Y+.5,p[1]+n[1]*s*(W/2+.02),.1,.95,.1,0x7a5230,ry)})}
    if(i<S.length-1){const q=S[i+1],L=Math.hypot(q[0]-p[0],q[1]-p[1]),r2=Math.atan2(q[0]-p[0],q[1]-p[1]),m=N[i+1];[-1,1].forEach(s=>{if(s===so&&Math.abs(C[i]-C[iP])<1.9)return;const ax=p[0]+n[0]*s*(W/2+.02),az=p[1]+n[1]*s*(W/2+.02),bx=q[0]+m[0]*s*(W/2+.02),bz=q[1]+m[1]*s*(W/2+.02);
      R.i('box',(ax+bx)/2,Y+.95,(az+bz)/2,.09,.08,L+.04,0x8a6a42,r2);R.i('box',(ax+bx)/2,Y+.6,(az+bz)/2,.06,.06,L+.04,0x8a6a42,r2);if(imMoor(ax,az)||imMoor(bx,bz))R.linie(ax,az,bx,bz,.12)})}});
  /* Aussichtsplattform am Steg mit Bank */
  const P0=S[iP],ryP=Math.atan2(nP[2],nP[3]),PG=grp(P0[0],0,P0[1],g);PG.rotation.y=ryP;const ox=-so*(W/2+1.3),cP=Math.cos(ryP),sP=Math.sin(ryP),T=(ax,az)=>[P0[0]+ax*cP+az*sP,P0[1]-ax*sP+az*cP];
  box(2.6,.1,3.6,0x9a7a4a,ox,Y,0,PG,true);[-1.2,0,1.2].forEach(z=>cyl(.08,.26,0x4a3220,ox-so*1.1,.12,z,PG));
  [-1.8,-.6,.6,1.8].forEach(z=>box(.1,.95,.1,0x7a5230,ox-so*1.28,Y+.5,z,PG));box(.09,.08,3.6,0x8a6a42,ox-so*1.28,Y+.95,0,PG);[-1,1].forEach(s=>{box(2.6,.08,.09,0x8a6a42,ox,Y+.95,s*1.78,PG);box(.1,.95,.1,0x7a5230,ox+so*1.2,Y+.5,s*1.78,PG)});
  (function(){const b=grp(ox-so*.85,Y,0,PG);b.rotation.y=so>0?-Math.PI/2:Math.PI/2;box(2,.1,.5,HOLZ,0,.5,0,b);[-.8,.8].forEach(x=>box(.1,.5,.4,HOLZD,x,.25,0,b))})();
  {const a=T(-so*(W/2),-1.8),b=T(-so*(W/2+2.6),-1.8),c=T(-so*(W/2+2.6),1.8),d=T(-so*(W/2),1.8);R.linie(a[0],a[1],b[0],b[1],.12);R.linie(b[0],b[1],c[0],c[1],.12);R.linie(c[0],c[1],d[0],d[1],.12)}
  /* Moorrand gesperrt, nur am Steg offen */
  for(let i=0;i<96;i++){const a0=i/96*6.283,a1=(i+1)/96*6.283,ax=MX+Math.cos(a0)*(MR+.2),az=MZ+Math.sin(a0)*(MR+.2),bx=MX+Math.cos(a1)*(MR+.2),bz=MZ+Math.sin(a1)*(MR+.2),mx=(ax+bx)/2,mz=(az+bz)/2;if(S.some(p=>Math.hypot(p[0]-mx,p[1]-mz)<W/2+.35))continue;R.linie(ax,az,bx,bz,.15)}
  /* Pflanzen: Wollgras, Torfmoos, Binsen, Sonnentau; Moorbirken und Kiefern */
  const weg=(x,z)=>S.some(p=>Math.hypot(p[0]-x,p[1]-z)<W/2+.4)||Math.hypot(x-(P0[0]+(nP[0]*so)*(W/2+1.3)),z-(P0[1]+(nP[1]*so)*(W/2+1.3)))<2.3||LO.some(q=>Math.hypot(q[0]-x,q[1]-z)<q[2]+.1);
  let n=0,t=0;while(n<330&&t++<3000){const a=nr()*6.283,q=Math.sqrt(nr())*(MR-.3),x=MX+Math.cos(a)*q,z=MZ+Math.sin(a)*q;if(weg(x,z))continue;const c=n%5;
    if(c===0||c===1){const h=.4+nr()*.3;R.i('cyl',x,h/2,z,.02,h,.02,0x7a8a4a);R.i('blm',x,h+.05,z,.1,.12,.1,0xfafaf4)}else if(c===2){R.i('blm',x,.12,z,.3+nr()*.15,.14,.26,[0xa85a3a,0x7a9a3a,0x9aa040,0x8a4a3a][n%4],nr()*3);R.i('blm',x+.2,.1,z+.15,.2,.12,.2,0x6a8a3a)}
    else if(c===3){const h=.7+nr()*.6;R.i('con',x,h/2,z,.06,h,.06,0x6a8a3a)}else{R.i('blm',x,.12,z,.28,.1,.28,0x7a9a3a);R.i('sph',x+.1,.18,z,.05,.05,.05,0xd8303a)}n++}
  LO.forEach((q,i)=>{for(let k=0;k<7;k++){const a=k/7*6.283+i,x=q[0]+Math.cos(a)*(q[2]+.25),z=q[1]+Math.sin(a)*(q[2]+.25);if(S.some(p=>Math.hypot(p[0]-x,p[1]-z)<W/2+.3))continue;const h=1+nr()*.6;R.i('cyl',x,h/2,z,.04,h,.04,0x7a9a4a);if(k%2)R.i('cyl',x,h+.12,z,.07,.3,.07,0x6a3a22)}});
  [[-7.6,-3.4,3,.55],[6.8,-6.4,3,.6],[-3,4.6,3,.5],[7.2,3.4,2,.5],[-8,-1,2,.45]].forEach(q=>{const p=R.P(q[0],q[1]);baum(p[0],p[1],q[2],q[3])});
  for(let i=0;i<56;i++){const a=nr()*6.283,q=MR+1.4+nr()*3.6,x=MX+Math.cos(a)*q,z=MZ+Math.sin(a)*q;if(Math.hypot(x,z)>14.2||(Math.abs(x)<2.6&&z>5)||!naFrei(R,x,z,1)||Math.hypot(x+7.8,z-7.6)<2.6)continue;if(S.some(p=>Math.hypot(p[0]-x,p[1]-z)<W/2+.6))continue;const p=R.P(x,z);heide(p[0],p[1],1+nr()*.4)}
  [[9.8,5.4,2,.8],[-11.6,0,3,.75],[11.4,-3.6,3,.8],[-10.4,-8.6,2,.75],[-4.6,11.4,3,.7]].forEach(q=>{const p=R.P(q[0],q[1]);if(wegAbstand(p[0],p[1])>3.2)baum(p[0],p[1],q[2],q[3])});
  /* kleiner Aussichtsturm am Rand, oben schaut jemand durchs Fernglas */
  (function(){const x=-7.8,z=7.6,T2=grp(x,0,z,g);T2.rotation.y=naRot(x,z,0,-2);[-1,1].forEach(sx=>[-1,1].forEach(sz=>cyl(.14,3.4,0x7a5230,sx*1.1,1.7,sz*1.1,T2,true)));box(2.8,.18,2.8,0x9a7a4a,0,3.0,0,T2,true);
    [-1,1].forEach(s=>{box(2.8,.08,.08,0x8a6a42,0,3.9,s*1.38,T2);box(.08,.08,2.8,0x8a6a42,s*1.38,3.9,0,T2);box(2.8,.5,.05,0x9a7a4a,0,3.4,s*1.38,T2)});[-1,1].forEach(sx=>[-1,1].forEach(sz=>cyl(.07,1.9,0x7a5230,sx*1.3,4.0,sz*1.3,T2)));
    const d=cone(2.3,1.2,0x5a6a4a,0,5.4,0,T2,true);d.rotation.y=Math.PI/4;for(let i=0;i<7;i++)box(1.0,.08,.5,0x9a7a4a,0,.3+i*.42,-3.6+i*.36,T2);
    const m=mfig(0,0,0,naE(4,{j:0x4caf6a,hr:0x6b4626,ruck:0xe0a030,y:3.09}),T2);m.g.position.set(0,3.09,.6);fernglasM(m);m.al.rotation.x=-2.2;m.ar.rotation.x=-2.2;bewegt(m.kopf,t=>{m.kopf.rotation.y=Math.sin(t*.4)*.5});
    const ry=naRot(x,z,0,-2),c=Math.cos(ry),s=Math.sin(ry);R.kasten(x,z,2.8,2.8,ry);R.kasten(x-2.5*s,z-2.5*c,1.2,2.4,ry)})();
  /* Gruppe mit Führerin auf der Plattform */
  (function(){const pos=[[-.2,-1],[.5,.2],[-.3,1.1],[.6,1.2]],cc=T(ox,0);pos.forEach((q,i)=>{const p=T(ox+so*q[0],q[1]*1.1),m=mfig(p[0],p[1],naRot(p[0],p[1],-8.6,-7.2),i%2?naK(i,{y:Y+.06}):naE(i+2,{y:Y+.06}),g);R.k(p[0],p[1],.45);if(i===2)m.al.rotation.x=-.8});
    const p=T(ox-so*.2,-1.4*-1),m=mfig(p[0],p[1],naRot(p[0],p[1],cc[0],cc[1]),naE(1,{j:0x4a6a3a,h:0x5a4a3a,hr:0xe8c24a,hut:'hut',hutf:0x6a5a3a,y:Y+.06}),g);R.k(p[0],p[1],.5);armSchwung(m,'ar',2.0,.3,1.2,0)})();
  /* Besucher läuft über den Steg */
  naGeher(R,pendel(S.slice(2,S.length-2),.45),1.1,0,naE(5,{j:0xe0605a,hr:0x2a1d14,ruck:0x3b6fc4}),Y+.05);
  /* Kranich und Graureiher im Moor, Frösche an den Wasserlöchern, Libellen */
  (function(){const k=naKranich(g);k.position.set(-7.4,0,-6.8);k.rotation.y=1.2;k.scale.setScalar(1.1);leben(k);const k2=naKranich(g);k2.position.set(-5.2,0,-8.4);k2.rotation.y=2.4;leben(k2)})();
  (function(){const p=R.P(5.8,-1.8);reiher(p[0],p[1],R.ry+2.2)})();
  [[4.2,-2.8],[3,3.7],[-5.4,1.2],[-1.6,-2.1]].forEach((q,i)=>{const p=R.P(q[0],q[1]);froschAuf(p[0],.12,p[1],.9)});
  [[2,-4,0x2a9ad8],[-4,-6,0xd8402a],[3,3,0x3ac0a0]].forEach((q,i)=>{const p=R.P(q[0],q[1]);libelle(p[0],p[1],2.4,1.1+i*.2,i*2,q[2])})}

/* ---------- Naturteich mit Fröschen ---------- */
function naMolch(par){const g=grp(0,0,0,par);sph(.18,0x5a4a3a,0,0,0,g,2.2,.55,.75);sph(.15,0xf08a2a,0,-.04,0,g,2,.35,.6);sph(.12,0x5a4a3a,.45,.02,0,g,1.3,.7,.9);const sw=cone(.09,.7,0x5a4a3a,-.7,0,0,g);sw.rotation.z=Math.PI/2;
  [-1,1].forEach(s=>{sph(.025,0x111111,.53,.07,s*.08,g);[.25,-.25].forEach(x=>cyl(.025,.2,0x5a4a3a,x,-.04,s*.14,g).rotation.x=s*1.2)});return g}
function ortNaturteich(){const R=rahmen('Naturteich mit Fröschen'),g=R.g,Y=.3;
  R.sch(0,0,9.9,0x7cae50,.07);
  /* Uferkante am Steg öffnen (die Teich-Sperre der Welt), Steg und Plattform am Wasser */
  for(let i=sperrLinien.length-1;i>=0;i--){const q=sperrLinien[i],ok=(x,z)=>Math.abs(x-R.x)<2.0&&z-R.z>4.5&&z-R.z<7;if(ok(q.x1,q.z1)&&ok(q.x2,q.z2))sperrLinien.splice(i,1)}
  for(let i=0;i<5;i++)box(2.0,.1,.4,i%2?0x9a7a4a:0x8a6a42,0,Y,7.2-i*.24,g,true);
  for(let i=0;i<8;i++)box(3.6,.1,.2,i%2?0x9a7a4a:0x8a6a42,0,Y,6.05-i*.2,g,true);[-1.6,0,1.6].forEach(x=>[4.6,5.8].forEach(z=>cyl(.08,.5,0x4a3220,x,.14,z,g)));
  [-1,1].forEach(s=>{[4.55,5.3,6.05].forEach(z=>box(.1,.9,.1,0x7a5230,s*1.75,Y+.45,z,g));box(.08,.08,1.6,0x8a6a42,s*1.75,Y+.88,5.3,g);box(.1,.9,.1,0x7a5230,s*1.3,Y+.45,4.55,g);box(.5,.08,.08,0x8a6a42,s*1.52,Y+.88,4.55,g)});
  [[-2.05,6.25,-1.8,6.1],[-1.8,6.1,-1.8,4.5],[-1.8,4.5,1.8,4.5],[1.8,4.5,1.8,6.1],[1.8,6.1,2.05,6.25]].forEach(q=>R.linie(q[0],q[1],q[2],q[3],.12));
  /* zwei Kinder sitzen vorn auf dem Steg und keschern */
  [-.75,.75].forEach((x,i)=>{const m=mfig(x,4.85,Math.PI+(i?-.25:.25),naK(i+1,{y:Y+.05,sitzt:1}),g);R.k(x,4.85,.42);const k=grp(0,0,0,m.g);cyl(.03,2.4,0xa8743f,0,-1.1,0,k);const ring=new THREE.Mesh(new THREE.TorusGeometry(.26,.025,4,12),mat(0x3a3a3a));ring.position.y=-2.3;ring.rotation.x=Math.PI/2;k.add(ring);cone(.24,.45,0xf2f0e6,0,-2.55,0,k).rotation.x=Math.PI;
    const A=i?m.al:m.ar;bewegt(A,t=>{const a=1.0+Math.sin(t*1.3+i*2)*.22;A.rotation.x=-a;(i?m.ar:m.al).rotation.x=-a+.15;k.position.set(i?-.47:.47,1.62-.76*Math.cos(a),.76*Math.sin(a));k.rotation.x=-a})});
  /* Forschertisch mit Becherlupen und Schalen, Lehrerin und Kind mit Becherlupe */
  (function(){tischL(g,5.4,6.8,2.4,1.0,0xf2eadc);R.kasten(5.4,6.8,2.4,1.0);for(let i=0;i<4;i++){cyl(.12,.2,0xcfeaf5,4.6+i*.35,1.11,6.6,g);cyl(.13,.04,0x3b8fc4,4.6+i*.35,1.22,6.6,g)}cyl(.36,.08,0xf6f6f2,5.9,1.06,7.0,g);cyl(.3,.02,0x6ec0ea,5.9,1.1,7.0,g);sph(.06,0x4aa84e,5.9,1.13,7.0,g);
    const m=rfig(R,4.6,8.1,Math.PI,naK(4,{st:'zoepfe'}));const b=grp(0,0,0,m.g);cyl(.12,.22,0xcfeaf5,0,0,.05,b);cyl(.13,.04,0x3b8fc4,0,.12,.05,b);naArme(m,1.7,.1,1,0,true,b,0,0);
    const l=rfig(R,7.2,5.8,naRot(7.2,5.8,4.6,8),naE(0,{j:0x2fb5a8,hr:0x2a1d14,haut:0x8a5a3a}));armSchwung(l,'ar',1.2,.3,1.3,0)})();
  /* Bank mit Kind, das zeichnet; Kind zeigt auf einen Frosch */
  (function(){const p=R.P(-5.8,7.4);bankW(p[0],p[1],R.ry+Math.PI);const m=mfig(-5.8,7.25,Math.PI,naK(6,{sitzt:1,y:.0}),g);m.g.position.y=.62-.73;m.al.rotation.x=-.7;m.ar.rotation.x=-.9;box(.5,.04,.4,0xf6f6f2,0,1.0,.55,m.g);const s=cyl(.02,.3,0xd8302a,.47,.95,.5,m.g);bewegt(m.ar,t=>{m.ar.rotation.x=-.9-Math.sin(t*4)*.08})})();
  (function(){const m=rfig(R,-3.2,7.6,naRot(-3.2,7.6,-3,4),naK(0,{st:'cap'}));armSchwung(m,'ar',1.6,.2,1.6,0)})();
  /* Seerosen mit Fröschen, Molch schwimmt, Libellen */
  const SR=[[-4.4,-2.6,1],[4.6,-2.8,1],[-5.6,1.2,.9],[5.8,.8,.9],[2.2,-4.4,.8],[-2,-4.6,.8]];SR.forEach((q,i)=>{const p=R.P(q[0],q[1]);if(imSee(p[0],p[1],-.6))seerose(p[0],p[1],q[2],i%2===0)});
  [0,1,3].forEach(i=>{const q=SR[i],p=R.P(q[0],q[1]);froschAuf(p[0],.24,p[1],.85)});
  (function(){const m=naMolch(scene);m.scale.setScalar(1.3);schwimm(m,R.x,R.z,2.2,1.4,.5,0,.16)})();
  [[0,0,0x2a9ad8],[-3,2,0xd8402a]].forEach((q,i)=>{const p=R.P(q[0],q[1]);libelle(p[0],p[1],3,1.0+i*.3,i*2.5,q[2])});
  /* Trauerweide, Totholzhaufen mit Pilzen, Steine, Sumpfblumen am Ufer */
  (function(){const p=R.P(-8,4.2);weide(p[0],p[1],.95)})();
  (function(){const T=grp(5.6,0,-7,g);T.rotation.y=.4;[[0,.3,0,2.6],[.2,.3,.6,2.2],[-.1,.75,.3,2.4],[.1,.3,-.6,2.0]].forEach((q,i)=>{const c=cyl(.28-i*.02,q[3],0x6a4a32,q[0],q[1],q[2],T,true);c.rotation.z=Math.PI/2;c.rotation.y=(i-1.5)*.12;const e=cyl(.25-i*.02,.04,0xcfa86a,q[0]+q[3]/2+.01,q[1],q[2],T);e.rotation.z=Math.PI/2});
    for(let i=0;i<6;i++){const c=cyl(.05,1.4,0x5a3a22,-.6+i*.25,1.05,-.3+(i%3)*.3,T);c.rotation.z=1.1-(i%2)*.4;c.rotation.y=i}R.k(5.6,-7,1.6);const p=R.P(5.6,-7);for(let i=0;i<4;i++)pilz(p[0]-1+i*.6,p[1]+1.1,1.1,i%3);moos(p[0]+.4,p[1]-1.2,1.2);const s=R.P(4.3,-7.6);const ig=igel(scene);ig.position.set(s[0],0,s[1]);ig.rotation.y=2.2;ig.scale.setScalar(1.1);leben(ig);kreis(s[0],s[1],.6)})();
  for(let i=0;i<96;i++){const a=i/96*6.283+.05,f=1.1+(i%4)*.06,x=Math.cos(a)*8*f,z=Math.sin(a)*6*f,p=R.P(x,z);if(Math.abs(x)<2.6&&z>3)continue;if(Math.hypot(x,z)>9.7||!naFrei(R,x,z,.6)||imSee(p[0],p[1],.3))continue;
    if(i%3===0)R.i('sph',x,.15,z,.42,.24,.36,0x9aa0a6,a);else if(i%3===1){R.i('blm',x,.25,z,.3,.2,.3,0x4a8a3a);R.i('blm',x,.42,z,.12,.1,.12,0xf2d030)}else{R.i('cyl',x,.5,z,.03,1,.03,0x5a9a40);R.i('con',x,1.05,z,.09,.3,.09,i%2?0x6a5ad8:0xf2d030)}}
  for(let i=0;i<60;i++){const a=nr()*6.283,q=8.6+nr()*1.2,x=Math.cos(a)*q,z=Math.sin(a)*q*.95;if(Math.abs(x)<3&&z>3)continue;if(!naFrei(R,x,z,.6)||Math.hypot(x-5.4,z-6.8)<1.8||Math.hypot(x+5.8,z-7.4)<1.8||Math.hypot(x-5.6,z+7)<2)continue;if(i%3)R.i('blm',x,.45,z,.14,.11,.14,BLF[i%6]),R.i('cyl',x,.22,z,.025,.44,.025,0x3f9a46);else R.i('con',x,.3,z,.18,.6,.18,0x5a9a3a)}
  const st=R.P(-6.4,-3.4);if(!imSee(st[0],st[1],0)){fels(st[0],st[1],.7);froschAuf(st[0],.75,st[1],.8)}
  const f=R.P(-2,8);falter(f[0],f[1],3,1.5,2,0xf6d030)}

/* ---------- Gebiet Natur und Garten bauen ---------- */
function etappeNatur(){ortSchulgarten();ortBluehwiese();ortStreuobst();ortKlimawald();ortMoor();ortNaturteich()}
/* ---------- Teil 60-zukunft.js ---------- */
/* ==================== Gebiet Zukunftsviertel (Kürzel zu) ==================== */
/* Sieben Orte: Siedlung mit Gründächern, Holzhaus-Baustelle, Umweltlabor, Heizwerk, Strom- und Wasserstoff-Tankstelle, Alte Zeche als Museum, Energiespar-Haus. */
const ZU_HAUT=[0xe8b98f,0xc98e62,0x8a5a3a,0xf2d0b0,0x6a4028],ZU_UP=new THREE.Vector3(0,1,0),ZU_BAUHOLZ=0xe2c48a,ZU_OSB=0xd6b46a,ZU_DAEMM=0xf2d040;
/* Punkt (a,b) eines gedrehten Teils (Mitte hx,hz, Drehung th) in Ort-Koordinaten */
function zuL(hx,hz,th,a,b){const c=Math.cos(th),s=Math.sin(th);return[hx+a*c+b*s,hz-a*s+b*c]}
/* Stab zwischen zwei Punkten (Zylinder oder eckig) */
function zuStab(par,a,b,r,col,eck){const d=new THREE.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]),L=d.length(),mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,mz=(a[2]+b[2])/2;
  const m=eck?box(r*2,L,r*2,col,mx,my,mz,par):cyl(r,L,col,mx,my,mz,par);m.quaternion.setFromUnitVectors(ZU_UP,d.normalize());return m}
/* Ding in der rechten Hand einer Figur */
function zuHand(m,art,col){const h=grp(0,-.8,.08,m.ar);
  if(art==='hammer'){box(.07,.07,.55,HOLZ,0,0,.2,h);box(.3,.12,.12,0x5a5e66,0,0,.45,h)}
  else if(art==='mappe'){box(.42,.04,.52,col||0x3b8fc4,0,.02,.22,h);box(.36,.05,.44,WEISS,0,.04,.22,h)}
  else if(art==='tablet'){box(.4,.04,.55,DUNKEL,0,.02,.22,h);box(.34,.05,.46,0x5ab0e0,0,.04,.22,h)}
  else if(art==='becher')cyl(.09,.2,col||WEISS,0,.05,.1,h);
  else if(art==='saege'){box(.04,.16,.95,METALL,0,-.05,.45,h);box(.1,.2,.2,0xd8302a,0,0,0,h)}
  else if(art==='kanne'){cyl(.17,.34,col||0x4caf6a,0,-.12,.12,h);const s=cyl(.03,.45,col||0x4caf6a,0,0,.42,h);s.rotation.x=1.1}
  else if(art==='eis'){cone(.08,.25,0xd8a860,0,0,.12,h).rotation.x=Math.PI;sph(.1,0xf2b0c8,0,.14,.12,h)}
  else if(art==='stecker'){box(.12,.12,.25,DUNKEL,0,0,.12,h)}
  return h}
/* leuchtendes Licht (an/aus über material.color) */
function zuLicht(par,x,y,z,r,col){const m=new THREE.Mesh(gSph,new THREE.MeshBasicMaterial({color:col||0x40e070}));m.position.set(x,y,z);m.scale.setScalar(r||.1);m.userData.keep=1;par.add(m);return m}
function zuBlink(l,an,aus,v,ph){bewegt(l,t=>{l.material.color.setHex(Math.sin(t*v+(ph||0))>0?an:aus)})}
/* Ladesäule (vorn +z) */
function zuLadesaeule(par,x,z,ry){const s=grp(x,0,z,par);s.rotation.y=ry||0;box(.5,1.6,.35,WEISS,0,.8,0,s,true);box(.52,.3,.37,GRUEN,0,1.55,0,s);box(.32,.26,.04,DUNKEL,0,1.15,.18,s);
  const l=zuLicht(s,0,1.38,.19,.06);zuBlink(l,0x40e070,0x1a6a3a,2.6,x+z);return s}
/* Elektroroller (fährt nach +x) */
function zuRoller(par,col){const w=grp(0,0,0,par);box(1,.07,.24,col||0x2fb5a8,0,.16,0,w);[-.42,.42].forEach(x=>{const c=cyl(.11,.08,0x2a2a2a,x,.11,0,w);c.rotation.x=Math.PI/2});
  cyl(.03,1.15,METALL,.45,.72,0,w);box(.06,.06,.6,0x2a2a2a,.45,1.3,0,w);return w}
/* Bewegung auf einer Ellipse; das Teil schaut nach +x und fährt vorwärts */
function zuEllipse(w,cx,cz,rx,rz,v,ph){bewegt(w,t=>{const a=t*v+(ph||0);w.position.set(cx+Math.cos(a)*rx,w.position.y,cz+Math.sin(a)*rz);w.rotation.y=Math.atan2(-Math.cos(a)*rz,-Math.sin(a)*rx)})}
/* Beine einer bewegten Figur gehen */
function zuGehen(m,v){bewegt(m.bl,t=>{const q=Math.sin(t*(v||6))*.6;m.bl.rotation.x=q;m.br.rotation.x=-q})}

/* Rasenstück mit Wildblumen und Grasbüscheln (lockert große Plätze auf) */
function zuRasen(R,lx,lz,r){R.sch(lx,lz,r,0x74ad50,.12);const n=Math.round(r*r*3);for(let i=0;i<n;i++){const a=i*2.39,q=Math.sqrt((i+.5)/n)*(r-.3),x=lx+Math.cos(a)*q,z=lz+Math.sin(a)*q;if(i%3)R.i('blm',x,.38+(i%4)*.05,z,.15,.12,.15,BLF[(i*7)%6]);else R.i('con',x,.38,z,.1,.6,.1,0x4aa040)}}
/* ---------- 1. Siedlung mit Gründächern ---------- */
function ortSiedlung(){const R=rahmen('Siedlung mit Gründächern'),g=R.g;
  R.sch(0,0,17.6,0xd9d0bc,.1);
  for(let i=0;i<90;i++){const a=i*2.39,q=1.5+((i*37)%150)/10;R.i('box',Math.cos(a)*q,.12,Math.sin(a)*q,.62,.04,.46,i%3?0xc6b99e:0xb8ad96,a)}
  /* Spielstraße: Hüpfkästchen mit Kreide */
  [[0,7.6],[0,6.8],[-.4,6],[.4,6],[0,5.2],[0,4.4]].forEach((p,i)=>box(.7,.02,.7,[0xf2f2f0,0xf2b0c8,0x8ad0f0,0xf2e070,0xb0e0a0,0xf2f2f0][i],p[0]+1,.15,p[1],g));
  /* fünf Häuser mit Gründach (einige mit Solarmodulen), Fassaden begrünt */
  const H=[[-12,-7.5,0xf2e6cc,1],[0,-13.2,0xc8a070,0],[12,-7.5,0xe6eef0,1],[-13.2,5.6,0xd8e8d0,0],[13.2,5.6,0xb98a5a,1]];
  H.forEach((q,i)=>{const th=Math.atan2(-q[0],-q[1]);solarHaus(g,q[0],q[1],6,5,3.8,{rot:th,wand:q[2],gruen:1,pv:q[3],tuerX:-1.5,tuer:[0x3b8fc4,0x4caf6a,0xe0605a,0xf2c030,0x2fb5a8][i]});R.kasten(q[0],q[1],6.3,5.3,th);
    const sd=i%2?1:-1;for(let k=0;k<24;k++){const b=-2+(k%6)*.8,y=.5+Math.floor(k/6)*.85+((k*7)%3)*.1,p=zuL(q[0],q[1],th,sd*3.12,b);R.i('sph',p[0],y,p[1],.42,.38,.42,k%4?0x3f8a3a:0x56a04a);if(k%5===0)R.i('blm',p[0],y+.3,p[1],.16,.14,.16,BLF[k%6])}
    for(let k=0;k<5;k++){const p=zuL(q[0],q[1],th,.2+k*.55,2.95);R.i('sph',p[0],.3,p[1],.3,.3,.3,0x4a9a3a);R.i('blm',p[0],.58,p[1],.15,.12,.15,BLF[(k+i)%6])}
    if(i%2===0){const p=zuL(q[0],q[1],th,-2.6,3.3),r=fahrrad(g,[0xe0605a,0x3b8fc4,0x4caf6a][i/2],1);r.position.set(p[0],0,p[1]);r.rotation.y=th}});
  /* Bäume und Büsche zwischen den Häusern */
  [[-7,-14.2,1.0],[7,-14.2,.9],[-16.6,-.8,.85],[16.6,-.8,.9]].forEach((p,i)=>{const w=R.P(p[0],p[1]);if(i%2)apfelbaum(w[0],w[1],p[2],0xd8302a);else baum(w[0],w[1],0,p[2])});
  [[-15.6,10.4],[15.4,10.8],[-4.6,-11.2],[4.6,-11.4]].forEach(p=>{const w=R.P(p[0],p[1]);busch(w[0],w[1],.85)});
  /* Gemeinschaftsgarten: zwei Hochbeete, Sonnenblumen, Gärtnerin gießt */
  [[-7.8,-.2],[-7.8,2.6]].forEach((p,i)=>{box(3.2,.7,1.1,HOLZ,p[0],.35,p[1],g,true);box(3,.08,.9,0x5a3a22,p[0],.71,p[1],g);
    for(let k=0;k<6;k++){const x=p[0]-1.25+k*.5;if(i)R.i('sph',x,.92,p[1],.26,.24,.26,k%2?0x6ab84a:0x4a9a3a);else{R.i('sph',x,.88,p[1],.22,.18,.22,0x3f8a3a);R.i('sph',x+.08,1.02,p[1]+.1,.09,.09,.09,0xd8302a)}}R.kasten(p[0],p[1],3.2,1.1)});
  [[-10.4,-1],[-10.6,.6],[-10.4,2.2]].forEach(p=>{const w=R.P(p[0],p[1]);sonnenblume(w[0],w[1],2.2)});
  (function(){const m=rfig(R,-5.5,1.3,-Math.PI/2,{j:0x4caf6a,h:0x3a4a5a,hr:0x9a9a9a,st:'pferd',s:1.3,haut:ZU_HAUT[3]});zuHand(m,'kanne',0x3b8fc4);armSchwung(m,'ar',.7,.2,1.4,0)})();
  {const w=R.P(-5.8,4.2);regentonne(w[0],w[1])}
  /* Nachbarn am langen Tisch */
  (function(){const t=grp(7.6,0,-2.4,g);t.rotation.y=-.35;tischL(t,0,0,3,1.1,0xf2eadc);[-1,1].forEach(s=>{box(3,.1,.42,HOLZ,0,.48,s*1.02,t);[-1.3,1.3].forEach(x=>box(.1,.43,.36,HOLZD,x,.22,s*1.02,t))});
    sph(.2,0xe0605a,-.3,1.15,0,t,1,.85,1);cyl(.06,.1,0xe0605a,-.1,1.15,0,t);[[-1,.2],[-.6,-.25],[.5,.25],[1.1,-.2]].forEach(c=>cyl(.07,.12,WEISS,c[0],1.07,c[1],t));cyl(.28,.1,0xc8a070,.5,1.06,-.1,t);for(let k=0;k<5;k++)sph(.08,[0xd8302a,0xf2c830,0x9ac83a][k%3],.4+(k%3)*.1,1.15,-.15+(k>>1)*.08,t);
    const P=[[-.7,-1.02,0,0xe0605a,0xe8c24a,0,1.3],[.7,-1.02,0,0x2fb5a8,0x2a1d14,2,1.3],[-.7,1.02,Math.PI,0xf59e3f,0x9a9a9a,1,1.3],[.7,1.02,Math.PI,0xffd45e,0x6b4626,4,1.0]];
    P.forEach((q,i)=>{const m=mfig(q[0],q[1],q[2],{j:q[3],h:0x3a3a4a,hr:q[4],haut:ZU_HAUT[q[5]],sitzt:1,s:q[6],lang:i===0,st:i===3?'zoepfe':'kurz',arme:.5},t);if(i===1){zuHand(m,'becher',0xf2c030);armSchwung(m,'ar',.9,.45,1.1,0)}if(i===2)armSchwung(m,'al',.6,.3,1.7,1)});
    R.kasten(7.6,-2.4,3.2,2.9,-.35)})();
  /* zwei Kinder spielen Ball, ein Kind fährt Roller um sie herum */
  (function(){const k1=rfig(R,-2,.4,Math.PI/2,{j:0xe0605a,h:0x2a3a5a,hr:0xe8c24a,st:'zoepfe',s:1}),k2=rfig(R,2,1.4,-Math.PI/2,{j:0x3b8fc4,h:0x3a3a4a,hr:0x2a1d14,st:'cap',s:1,haut:ZU_HAUT[2]});
    const ball=sph(.22,0xe0302a,0,.22,0,g);ball.userData.keep=1;bewegt(ball,t=>{const u=(Math.sin(t*1.3)+1)/2;ball.position.set(-1.5+3*u,.22+Math.sin(u*Math.PI)*1.5,.55+.75*u)});
    [k1,k2].forEach((k,i)=>{bewegt(k.br,t=>{k.br.rotation.x=-Math.max(0,Math.cos(t*1.3+i*Math.PI))*.7});armSchwung(k,'al',.3,.3,2.6,i)});
    const w=zuRoller(g,0x2fb5a8);const m=mfig(-.05,0,Math.PI/2,{j:0xf59e3f,h:0x3a3a4a,hr:0xb5651d,s:1,haut:ZU_HAUT[1]},w);m.g.position.y=.2;m.al.rotation.x=m.ar.rotation.x=-1.0;m.bl.rotation.x=.25;zuEllipse(w,0,1,4.4,3.4,.55,0)})();
  /* Carsharing-Auto lädt an der Säule */
  (function(){const a=auto(g,0x4caf6a);a.position.set(7.4,0,11.2);box(1.6,.14,1.74,WEISS,0,.82,0,a);R.kasten(7.4,11.2,3.9,1.8);zuLadesaeule(g,7.4,13.2,Math.PI);R.k(7.4,13.2,.4);
    zuStab(g,[7.4,1.0,13.0],[6.3,.85,12.1],.04,0x2a2a2a);const m=rfig(R,4.5,13.4,Math.PI/2+.5,{j:0x9b6fd0,h:0x3a3a4a,hr:0x8a6a4a,lang:1,s:1.3,haut:ZU_HAUT[4]});m.ar.rotation.x=-1.1;zuHand(m,'tablet')})();
  /* Wäscheleine im Wind */
  (function(){[[-10.4,11.6],[-5.6,11.6]].forEach(p=>{cyl(.06,2.3,METALL,p[0],1.15,p[1],g,true);R.k(p[0],p[1],.2)});const l=cyl(.015,4.8,0xf2f2f0,-8,2.25,11.6,g);l.rotation.z=Math.PI/2;
    for(let k=0;k<6;k++){const w=grp(-9.9+k*.78,2.25,11.6,g);box(.6,k%2?.8:.55,.04,[0xe0605a,WEISS,0x3b8fc4,0xf2c030,0x9b6fd0,0x4caf6a][k],0,-(k%2?.4:.28),0,w);bewegt(w,t=>{w.rotation.x=Math.sin(t*1.6+k*.7)*.28})}
    const m=rfig(R,-8.2,12.9,Math.PI,{j:0xb06ae0,h:0x3a3a4a,hr:0xb5651d,st:'pferd',s:1.3,haut:ZU_HAUT[2]});armSchwung(m,'ar',1.9,.25,1.2,0);m.al.rotation.x=-1.6;korb(-6.9,12.9,0xf2f2f0,g);R.k(-6.9,12.9,.4)})();
  /* Katze vor dem Haus, Bank am Platz */
  (function(){const k=katzeM(g,0xe8862a);k.position.set(-2.6,0,-9.6);k.rotation.y=.6;leben(k);R.k(-2.6,-9.6,.5)})();
  {const w=R.P(-4.8,-6.4);mbank(w[0],w[1],R.ry+Math.atan2(4.8,6.4),0x8a5a32)}
  [[-4.2,8.8],[4.2,8.4],[-11,-1.2]].forEach(p=>kuebel(...R.P(p[0],p[1])));
  (function(){[-4.4,-3.2].forEach(x=>{const b=box(.06,.8,.9,METALL,x,.4,15,g);const r=fahrrad(g,x<-4?0x3b8fc4:0xf2c030,1);r.position.set(x+.25,0,15);r.rotation.y=Math.PI/2});R.kasten(-3.8,15,2,1.4)})();
  solarlaterne(...R.P(-3.4,9.2));solarlaterne(...R.P(9.6,4.4));kleinwindrad(g,16.2,-4.6,4.6,1);R.k(16.2,-4.6,.3);
  for(let i=0;i<16;i++){const a=i*.4+3.3,q=15.8+(i%3)*.6,x=Math.cos(a)*q,z=Math.sin(a)*q;if(z>7&&Math.abs(x)<9)continue;R.i('blm',x,.4,z,.16,.13,.16,BLF[i%6]);R.i('con',x+.3,.35,z+.2,.1,.7,.1,0x4aa040)}}

/* ---------- 2. Holzhaus-Baustelle ---------- */
function ortHolzbau(){const R=rahmen('Holzhaus-Baustelle'),g=R.g;
  R.sch(0,0,12.8,0xcdbb92,.1);for(let i=0;i<60;i++){const a=i*2.39,q=1+((i*41)%115)/10;R.i('sph',Math.cos(a)*q,.1,Math.sin(a)*q,.16,.06,.14,i%2?0xa8a098:0x8a8478)}
  /* Rohbau: Bodenplatte, Holzrahmen, Wände halb verkleidet, Strohdämmung, Dachstuhl */
  (function(){const b=grp(0,0,-4.2,g),T=ZU_BAUHOLZ,ys=.4,H=2.9;box(9.4,.4,6.8,0xb8b8b0,0,.2,0,b,true);
    [-3.1,3.1].forEach(z=>{box(9,.16,.16,T,0,ys+.08,z,b);box(9,.16,.16,T,0,ys+H,z,b)});[-4.4,4.4].forEach(x=>{box(.16,.16,6.2,T,x,ys+.08,0,b);box(.16,.16,6.2,T,x,ys+H,0,b)});
    for(let x=-4.4;x<=4.41;x+=1.1)[-3.1,3.1].forEach(z=>{if(z>0&&Math.abs(x+1.1)<.2)return;box(.14,H,.14,T,x,ys+H/2,z,b)});
    for(let z=-2;z<=2.01;z+=1)[-4.4,4.4].forEach(x=>box(.14,H,.14,T,x,ys+H/2,z,b));
    box(.14,.14,1.2,T,-1.1,ys+2.2,3.1,b);
    box(3.4,H,.06,ZU_OSB,-2.6,ys+H/2,-3.2,b);box(3.4,H,.06,ZU_OSB,2.6,ys+H/2,-3.2,b);box(1.8,.9,.06,ZU_OSB,0,ys+.45,-3.2,b);box(1.8,.5,.06,ZU_OSB,0,ys+H-.25,-3.2,b);
    box(.06,H,6.2,ZU_OSB,-4.5,ys+H/2,0,b);box(.12,1.7,6,0xe8c850,4.4,ys+.85,0,b);box(.06,H,3,ZU_OSB,4.5,ys+H/2,-1.5,b);
    for(let x=-4.4;x<=4.41;x+=1.1){zuStab(b,[x,ys+H+.1,-3.3],[x,ys+H+2.4,0],.08,T,1);zuStab(b,[x,ys+H+.1,3.3],[x,ys+H+2.4,0],.08,T,1)}
    box(9.4,.2,.2,T,0,ys+H+2.45,0,b);for(let k=0;k<4;k++){const z=-3+k*.8,y=ys+H+.18+2.3*((3.3+z)/3.3);box(9.4,.06,.12,T,0,y+.1,z,b)}
    const d=box(4.6,.08,4.1,ZU_OSB,-2.3,ys+H+1.35,-1.62,b);d.rotation.x=-.608;
    R.kasten(0,-4.2,9.6,7)})();
  {const w=R.P(3.4,-.3);leiterB(w[0],w[1],R.ry,3.4)}
  /* kleiner Kran hebt ein Wandteil */
  (function(){const k=grp(6.8,0,-8.6,g),Y=0xf2c030,H=11;box(2,.6,2,0x9a9a92,0,.3,0,k,true);[[-.4,-.4],[.4,-.4],[-.4,.4],[.4,.4]].forEach(p=>box(.12,H,.12,Y,p[0],H/2+.6,p[1],k));
    for(let y=1.6;y<H;y+=1.4){box(.9,.08,.08,Y,0,y,-.4,k);box(.9,.08,.08,Y,0,y,.4,k);box(.08,.08,.9,Y,-.4,y,0,k);box(.08,.08,.9,Y,.4,y,0,k)}
    const d=grp(0,H+.6,0,k);box(.9,.9,.9,Y,0,.45,0,d);box(.9,.9,.9,WEISS,0,.45,.9,d);box(.92,.5,.6,FENSTER,0,.6,.95,d);box(11,.5,.5,Y,-5.2,1.2,0,d);box(3.4,.4,.5,Y,1.9,1.2,0,d);box(1,1,.8,0x9a9a92,3.2,.7,0,d);box(.2,2,.2,Y,0,2.1,0,d);
    zuStab(d,[0,3.1,0],[-9,1.45,0],.04,0x5a5e66);zuStab(d,[0,3.1,0],[3.4,1.4,0],.04,0x5a5e66);box(.5,.25,.6,DUNKEL,-8.2,.85,0,d);
    const seil=cyl(.03,1,0x2a2a2a,-8.2,0,0,d),w=grp(-8.2,0,0,d);box(3,2.4,.14,ZU_OSB,0,-1.2,0,w);[-1.45,-.5,.5,1.45].forEach(x=>box(.12,2.4,.18,ZU_BAUHOLZ,x,-1.2,0,w));box(3,.12,.18,ZU_BAUHOLZ,0,-.06,0,w);
    zuStab(w,[0,.4,0],[-1.2,0,0],.02,0x2a2a2a);zuStab(w,[0,.4,0],[1.2,0,0],.02,0x2a2a2a);
    bewegt(d,t=>{d.rotation.y=.594+Math.sin(t*.22)*.45;const top=-1.6+Math.sin(t*.37)*.9;w.position.y=top-.4;seil.position.y=(.85+top-.4)/2;seil.scale.y=.85-(top-.4)});R.k(6.8,-8.6,1.1)})();
  /* Bretter, Holzfaserplatten und Strohballen zum Dämmen */
  (function(){for(let i=0;i<7;i++){box(1.2,.12,3.6,i%2?0xe8cc94:ZU_BAUHOLZ,-7.6,.18+i*.14,1.2,g,i===0);if(i%2===0)[-1.2,0,1.2].forEach(z=>box(1.2,.06,.12,HOLZD,-7.6,.1+i*.14,1.2+z,g))}R.kasten(-7.6,1.2,1.4,3.8);
    box(2.8,.2,1.4,HOLZD,-7.4,.12,-4.4,g);for(let i=0;i<6;i++)box(2.6,.12,1.3,i%2?0xa8845a:0xb8946a,-7.4,.28+i*.13,-4.4,g);R.kasten(-7.4,-4.4,2.8,1.4);
    stroh(6,2.4,0,g,.5,1);stroh(7.8,2.4,0,g,.5,0);stroh(6.9,2.4,0,g,1.52,1);R.kasten(6.9,2.4,3.6,1.1)})();
  /* Sägebock, Zimmerin sägt */
  (function(){const s=grp(6.6,0,-1.6,g);[-.8,.8].forEach(x=>{const a=box(.1,1,.1,HOLZD,x,.48,-.2,s);a.rotation.x=.3;const b=box(.1,1,.1,HOLZD,x,.48,.2,s);b.rotation.x=-.3});box(2.4,.1,.35,ZU_BAUHOLZ,0,1.0,0,s);R.kasten(6.6,-1.6,2.2,.8);
    const m=rfig(R,6.4,-.4,Math.PI,{j:0x2a2a2a,h:0x2a2a2a,hr:0xb5651d,st:'pferd',s:1.3,hut:'hut',hutf:0x1b1b1b,haut:ZU_HAUT[0]});zuHand(m,'saege');armSchwung(m,'ar',.9,.35,5,0)})();
  /* Zimmerer hämmern im Rohbau */
  (function(){const m=rfig(R,-2.4,-6.4,Math.PI,{j:0x2a2a2a,h:0x2a2a2a,hr:0x2a1d14,s:1.3,y:.4,hut:'hut',hutf:0x1b1b1b,haut:ZU_HAUT[2]});zuHand(m,'hammer');armSchwung(m,'ar',1.3,.6,4.5,0);
    const n=rfig(R,3.4,-3.6,Math.PI/2,{j:0x2a2a2a,h:0x2a2a2a,hr:0xe8c24a,lang:1,s:1.3,y:.4,hut:'muetze',hutf:0xf2f2f0,haut:ZU_HAUT[3]});zuHand(n,'hammer');armSchwung(n,'ar',1.1,.55,4.2,1.5)})();
  /* Zimmerer trägt ein Brett hin und her */
  (function(){const w=grp(0,0,0,g);const m=mfig(0,0,Math.PI/2,{j:0x2a2a2a,h:0x2a2a2a,hr:0x6b4626,s:1.3,hut:'hut',hutf:0x1b1b1b,bart:1,bartf:0x6b4626,haut:ZU_HAUT[1]},w);box(3.2,.12,.3,ZU_BAUHOLZ,0,1.45,-.78,w);m.ar.rotation.x=-.25;zuGehen(m,5);
    bewegt(w,t=>{const u=Math.sin(t*.3),v=Math.cos(t*.3);w.position.set(-2.3+u*3.2,0,2.4-u*.6);w.rotation.y=v>=0?Math.atan2(.6,3.2):Math.atan2(-.6,-3.2)})})();
  /* Bauleiterin mit Plan, Bauwagen, Schubkarre, Werkzeugkiste */
  (function(){const m=rfig(R,-4.4,5.6,-2.6,{j:0xf59e3f,h:0x3a4a5a,hr:0x2a1d14,lang:1,s:1.3,hut:'muetze',hutf:WEISS,haut:ZU_HAUT[4]});zuHand(m,'mappe',0x3b8fc4);m.ar.rotation.x=-1.0;armSchwung(m,'al',.4,.5,1.3,0)})();
  {const w=R.P(-6.6,-9.4);bauwagen(w[0],w[1],R.ry,0x4caf6a);R.kasten(-6.6,-9.4,4.6,2.4)}
  {const w=R.P(-4.6,-.4);schubkarre(w[0],w[1],R.ry+.6,0xa8845a)}
  box(.9,.4,.45,0xd8302a,4.4,.2,4.4,g,true);box(.92,.06,.47,DUNKEL,4.4,.42,4.4,g);R.k(4.4,4.4,.5);
  /* Bauzaun am Rand, Gestell mit Dreifachfenstern, Rollen für das Gründach */
  for(let i=0;i<3;i++){const z=-7.4+i*3.45,f=grp(-11.4,0,z+1.7,g);box(.05,1.9,3.3,0xc8d0d8,0,1.05,0,f);box(.08,.08,3.4,0x8a9098,0,2,0,f);box(.08,.08,3.4,0x8a9098,0,.12,0,f);[-1.65,1.65].forEach(dz=>box(.4,.18,.25,0x9a9a92,0,.09,dz,f));R.linie(-11.4,z,-11.4,z+3.4,.2)}
  (function(){const r=grp(-9.8,0,-1.4,g);[-1,1].forEach(z=>{const a=box(.08,1.9,.08,HOLZD,0,.92,z*1.1,r);a.rotation.x=0;zuStab(r,[-.45,0,z*1.1],[0,1.9,z*1.1],.05,HOLZD,1);zuStab(r,[.45,0,z*1.1],[0,1.9,z*1.1],.05,HOLZD,1)});box(.1,.1,2.4,HOLZD,0,1.9,0,r);
    [-1,1].forEach(sd=>{const w=grp(sd*.32,.95,0,r);w.rotation.z=sd*.22;box(.1,1.5,2,WEISS,0,0,0,w);[-.03,0,.03].forEach(d=>glas(.02,1.3,1.8,sd*.06+d,0,0,w))});R.kasten(-9.8,-1.4,1.2,2.6)})();
  box(2,.15,1.4,HOLZD,9.2,.08,-3.6,g);for(let i=0;i<5;i++){const c=cyl(.32,1.3,i%2?0x6a9a4a:0x7aa85a,8.5+(i%3)*.65,.48+(i>2?.6:0),-3.6,g);c.rotation.x=Math.PI/2}R.kasten(9.2,-3.6,2.1,1.5);
  /* Familie schaut dem Kran zu */
  (function(){const v=rfig(R,-8.3,7.4,2.6,{j:0x3b8fc4,h:0x3a3a4a,hr:0x6b4626,s:1.35,haut:ZU_HAUT[1],ruck:0x4caf6a});armSchwung(v,'ar',2.2,.2,1,0);
    rfig(R,-7,7.9,2.8,{j:0xffd45e,h:0x2a3a5a,hr:0x2a1d14,st:'zoepfe',s:1,haut:ZU_HAUT[2]});rfig(R,-6,7,3,{j:0xe0605a,h:0x3a3a4a,hr:0xe8c24a,st:'cap',s:.95,haut:ZU_HAUT[3]})})();
  zuRasen(R,7,8.6,2.8);{const w=R.P(7.6,8.8);baum(w[0],w[1],0,.85)}
  [[-10.8,4.6],[10.6,-4.4],[-3.6,-11.4],[9.6,6.8]].forEach(p=>{const w=R.P(p[0],p[1]);busch(w[0],w[1],.9)});
  for(let i=0;i<12;i++){const a=i*.52+.3,x=Math.cos(a)*12.2,z=Math.sin(a)*12.2;if(z>5&&Math.abs(x)<4)continue;R.i('con',x,.4,z,.12,.8,.12,0x4aa040);R.i('blm',x+.3,.45,z,.15,.12,.15,BLF[i%6])}}

/* ---------- 3. Umweltlabor mit Messstation ---------- */
function ortLabor(){const R=rahmen('Umweltlabor mit Messstation'),g=R.g;
  R.sch(0,0,10.8,0xd6d2c6,.1);R.sch(5.6,1.2,2.4,0x6aa84a,.12);
  /* Laborgebäude mit großer Glasfront, Gründach und Solarmodulen */
  (function(){const b=grp(0,0,-5.6,g);box(8,.1,4.4,0xe6e2da,0,.15,0,b);box(8,3.2,.25,WEISS,0,1.6,-2.1,b,true);[-1,1].forEach(s=>box(.25,3.2,4.4,WEISS,s*3.9,1.6,0,b,true));
    box(8.6,.3,5,0xd8dcdc,0,3.35,0,b);box(8.4,.2,4.8,0x6a9a4a,0,3.6,0,b);pvTafel(b,0,4.15,-.6,6,2.6,.3,0);
    box(5.8,.7,.2,WEISS,-.9,.35,2.1,b);box(.6,.7,.2,WEISS,3.6,.35,2.1,b);glas(5.6,2.3,.05,-.9,1.85,2.12,b);glas(.5,2.3,.05,3.6,1.85,2.12,b);glas(1.1,2.6,.05,2.75,1.5,2.12,b);
    [-3.8,-2.4,-1,.4,1.8,2.2,3.3].forEach(x=>box(.1,2.9,.14,0x4a5a6a,x,1.6,2.12,b));box(8,.3,.2,0x4a5a6a,0,3.05,2.12,b);box(.08,.5,.06,METALL,3.15,1.3,2.2,b);
    box(7,.9,.8,WEISS,0,.65,-1.6,b);box(7.2,.06,.9,0x4a5a6a,0,1.12,-1.6,b);
    [-2.6,-.6].forEach(x=>{box(.35,.06,.3,WEISS,x,1.18,-1.6,b);box(.08,.5,.08,WEISS,x,1.45,-1.75,b);const r=cyl(.06,.42,DUNKEL,x,1.62,-1.62,b);r.rotation.x=.4;cyl(.12,.03,0x8a8a8a,x,1.3,-1.55,b)});
    for(let i=0;i<6;i++){cyl(.1,.26,[0x8ad8a0,0x8ac8f0,0xf2e070][i%3],1+i*.4,1.28,-1.5,b);cyl(.1,.05,WEISS,1+i*.4,1.43,-1.5,b)}
    box(6,.06,.35,WEISS,0,2.2,-1.85,b);for(let i=0;i<9;i++)cyl(.08,.3,[0x4caf6a,0x3b8fc4,0xf2c030,0xe0605a][i%4],-2.6+i*.6,2.38,-1.85,b);
    [-3.2,-2.8].forEach((x,i)=>{cyl(.18,.25,0xb8642e,x,1.25,-1.3,b);sph(.22,0x4a9a3a,x,1.48,-1.3,b)});
    const m=mfig(-2.6,-.8,Math.PI,{j:0xf4f4f0,h:0x3a3a4a,hr:0x6b4626,s:1.3,y:.2,haut:ZU_HAUT[1]},b);m.ar.rotation.x=m.al.rotation.x=-.9;
    for(let i=0;i<12;i++)R.i('sph',-3.6+(i%6)*1.45,3.75,-7.6+Math.floor(i/6)*.5,.2,.12,.2,BLF[i%6]);
    for(let i=0;i<10;i++){const x=-3.7+i*.65;if(x>2&&x<3.4)continue;R.i('sph',x,.3,-3.05,.32,.3,.32,0x4a9a3a);R.i('blm',x+.1,.6,-2.95,.15,.12,.15,BLF[i%6])}
    R.kasten(0,-5.6,8.3,4.7)})();
  /* Wetterstation im kleinen Zaun: Windmesser dreht, Windfahne, Thermometer-Hütte, Regenmesser */
  (function(){const cx=5.6,cz=1.2;for(let i=0;i<5;i++){const t=-1.6+i*.8;[[cx+t,cz-1.65],[cx+t,cz+1.65],[cx-1.65,cz+t],[cx+1.65,cz+t]].forEach(p=>R.i('box',p[0],.45,p[1],.08,.9,.08,WEISS))}
    [[0,-1.65,3.3,.1],[0,1.65,3.3,.1],[-1.65,0,.1,3.3],[1.65,0,.1,3.3]].forEach(q=>box(q[2],.08,q[3],WEISS,cx+q[0],.75,cz+q[1],g));R.kasten(cx,cz,3.5,3.5);
    const h=grp(6.4,0,.4,g);[[-.4,-.3],[.4,-.3],[-.4,.3],[.4,.3]].forEach(p=>box(.08,1.1,.08,WEISS,p[0],.55,p[1],h));box(1,.9,.8,WEISS,0,1.55,0,h);for(let k=0;k<4;k++)box(1.02,.05,.06,0xd0d0c8,0,1.25+k*.2,.41,h);box(1.2,.08,1,WEISS,0,2.05,0,h);
    const ms=grp(4.8,0,1.9,g);cyl(.06,6,METALL,0,3,0,ms);box(.35,.45,.2,WEISS,0,1.4,.12,ms);pvTafel(ms,.35,3.4,0,.6,.45,.5,0);
    const an=grp(0,6.1,0,ms);cyl(.05,.18,DUNKEL,0,0,0,an);for(let k=0;k<3;k++){const a=k*2.094,c=Math.cos(a),s=Math.sin(a);box(.62,.03,.03,DUNKEL,c*.31,0,-s*.31,an).rotation.y=a;const cu=cone(.11,.16,0xe0302a,c*.62,0,-s*.62,an);cu.rotation.z=Math.PI/2;cu.rotation.y=a}
    bewegt(an,t=>{an.rotation.y=t*4});
    const fa=grp(0,5.4,0,ms);box(.9,.05,.05,DUNKEL,0,0,0,fa);box(.04,.28,.32,DUNKEL,-.42,0,0,fa);const sp=cone(.07,.2,DUNKEL,.5,0,0,fa);sp.rotation.z=-Math.PI/2;bewegt(fa,t=>{fa.rotation.y=.8+Math.sin(t*.5)*.5+Math.sin(t*1.7)*.12});
    cyl(.04,.9,METALL,6.6,.45,2.2,g);cyl(.14,.4,0xd8d8d0,6.6,1.1,2.2,g);const tr=cone(.17,.16,0xd8d8d0,6.6,1.36,2.2,g);tr.rotation.x=Math.PI})();
  /* Luftmess-Säule mit blinkender Anzeige */
  (function(){const s=grp(-5.4,0,1.6,g);box(.9,2.4,.7,WEISS,0,1.2,0,s,true);box(.92,.25,.72,GRUEN,0,2.3,0,s);cyl(.08,.8,METALL,0,2.8,0,s);cone(.3,.2,METALL,0,3.3,0,s);box(.5,.3,.04,DUNKEL,0,1.7,.36,s);
    const l=zuLicht(s,.15,1.7,.39,.05);zuBlink(l,0x40e070,0x1a4a2a,3,0);const l2=zuLicht(s,-.1,1.7,.39,.05,0xf2c030);zuBlink(l2,0xf2c030,0x5a4a1a,1.7,2);pvTafel(s,0,2.55,-.5,.8,.5,.6,0);R.k(-5.4,1.6,.6)})();
  /* Satellitenschüssel dreht sich langsam */
  (function(){const s=grp(-6.6,0,-2.6,g);cyl(.12,1.4,METALL,0,.7,0,s,true);const d=grp(0,1.6,0,s);const sc=cone(.95,.32,WEISS,0,0,0,d);sc.rotation.x=-2.2;zuStab(d,[0,0,0],[0,.55,.75],.03,METALL);box(.14,.14,.2,DUNKEL,0,.58,.78,d);
    bewegt(d,t=>{d.rotation.y=Math.sin(t*.2)*.6});R.k(-6.6,-2.6,.6)})();
  /* Forscherin zeigt den Kindern den Windmesser */
  (function(){const f=rfig(R,3.1,3.8,Math.atan2(1.7,-1.9),{j:0xf4f4f0,h:0x2a3a5a,hr:0xb5651d,lang:1,s:1.3,haut:ZU_HAUT[3]});armSchwung(f,'ar',2.3,.25,1.2,0);
    [[2.9,5.9,0xe0605a,0xe8c24a,'zoepfe',0],[4.5,5.5,0x4caf6a,0x2a1d14,'cap',2],[6.1,4.8,0xffd45e,0x6b4626,'kurz',4]].forEach((q,i)=>{const k=rfig(R,q[0],q[1],Math.atan2(4.8-q[0],1.9-q[1]),{j:q[2],h:0x3a3a4a,hr:q[3],st:q[4],s:1,haut:ZU_HAUT[q[5]],ruck:[0x3b6fc4,0xe0a030,0xb83a2e][i]});zuHand(k,'mappe',[0xf2c030,0x3b8fc4,0x4caf6a][i]);k.ar.rotation.x=-.9;if(i===1)armSchwung(k,'al',.8,.2,3,0)});
    const n=rfig(R,-4.4,3.2,Math.atan2(-1,-1.6),{j:0x2fb5a8,h:0x3a3a4a,hr:0x9a9a9a,s:1.35,bart:1,bartf:0x9a9a9a,haut:ZU_HAUT[0]});zuHand(n,'tablet');n.ar.rotation.x=-1.1})();
  /* Forschertisch draußen: Bodenproben, Gläser, Lupe; zwei Kinder untersuchen */
  (function(){tischL(g,-3.6,5.7,2.2,1.1,WEISS);[[-4.3,5.5],[-3.9,5.9],[-3.5,5.5]].forEach((p,i)=>{cyl(.12,.24,[0xcfeaf5,0xd8f0d0,0xf2eac0][i],p[0],1.13,p[1],g);cyl(.1,.14,[0x8a5a32,0x6a9a4a,0x3b8fc4][i],p[0],1.08,p[1],g)});
    box(.6,.06,.4,0x8a5a32,-2.9,1.04,5.6,g);for(let k=0;k<4;k++)sph(.08,[0x6a4a2a,0x9a8a7a,0xc8a070][k%3],-3.1+k*.14,1.1,5.6,g);const lu=new THREE.Mesh(new THREE.TorusGeometry(.12,.025,5,12),mat(DUNKEL));lu.position.set(-2.6,1.05,5.9);lu.rotation.x=Math.PI/2;g.add(lu);R.kasten(-3.6,5.7,2.3,1.2);
    const a=rfig(R,-3.4,7,Math.PI,{j:0x9b6fd0,h:0x3a3a4a,hr:0xb5651d,st:'pferd',s:1,haut:ZU_HAUT[0]});armSchwung(a,'ar',1.1,.2,2.2,0);const b=rfig(R,-5.2,5.6,Math.PI/2,{j:0x2fb5a8,h:0x2a3a5a,hr:0x1b1410,s:1,haut:ZU_HAUT[4]});b.al.rotation.x=-1})();
  /* Messwagen mit Mast auf dem Dach */
  (function(){const a=auto(g,0xf4f4f0);a.position.set(7.6,0,-5.8);a.rotation.y=Math.PI/2;box(3.82,.3,1.72,GRUEN,0,.55,0,a);box(1.6,.12,1.2,METALL,-.4,1.75,0,a);cyl(.04,1.4,METALL,-.9,2.45,0,a);const r=grp(-.9,3.2,0,a);for(let k=0;k<3;k++){const b=box(.4,.03,.03,DUNKEL,0,0,0,grp(0,0,0,r));b.parent.rotation.y=k*2.094;b.position.x=.2}bewegt(r,t=>{r.rotation.y=t*5});R.kasten(7.6,-5.8,1.8,3.9)})();
  /* Messwiese mit Wildblumen und Insektenhotel */
  R.sch(-7.2,-6.8,2.6,0x6aa84a,.12);for(let i=0;i<30;i++){const a=i*2.39,q=.3+((i*37)%22)/10;if(i%3)R.i('blm',-7.2+Math.cos(a)*q,.45,-6.8+Math.sin(a)*q,.16,.13,.16,BLF[i%6]);else R.i('con',-7.2+Math.cos(a)*q,.35,-6.8+Math.sin(a)*q,.1,.7,.1,0x4aa040)}
  insektenhotel(...R.P(-8,-7.8),R.ry+.4);[0,1].forEach(i=>falter(...R.P(-7,-6.6),2,1.3,i*3,i?0xf6d030:0xffffff));
  zuRasen(R,-7.6,6.4,2.2);zuRasen(R,6.6,6.6,2.6);{const w=R.P(8,7.8);apfelbaum(w[0],w[1],.8,0xd8302a)}
  {const w=R.P(-1,-1.6);biene(w[0],w[1],1.2,1,3,false)}
  {const w=R.P(-7.6,3.6);mbank(w[0],w[1],R.ry+1.2,0x8a5a32)}
  [[-9,-4.4],[8.8,-4.6],[-9.4,1],[9.4,-1]].forEach((p,i)=>{const w=R.P(p[0],p[1]);busch(w[0],w[1],.85+(i%2)*.15)});
  for(let i=0;i<14;i++){const a=i*.45+3.4,x=Math.cos(a)*10.2,z=Math.sin(a)*10.2;if(z>4&&Math.abs(x)<3.5)continue;R.i('blm',x,.42,z,.15,.12,.15,BLF[i%6]);R.i('con',x-.3,.35,z,.1,.7,.1,0x4aa040)}}

/* ---------- 4. Heizwerk mit Holzschnitzeln ---------- */
function zuLader(par){const g=grp(0,0,0,par),Y=0x4caf6a;box(2.2,.9,1.5,Y,-.3,1.05,0,g,true);box(1.2,.12,1.4,WEISS,-.8,2.85,0,g);[[-.3,-.62],[-.3,.62],[-1.3,-.62],[-1.3,.62]].forEach(p=>box(.08,1.2,.08,DUNKEL,p[0],2.2,p[1],g));glas(1,1.1,1.3,-.8,2.2,0,g);
  [[-1,-.82],[-1,.82],[.6,-.82],[.6,.82]].forEach(p=>{const c=cyl(.55,.38,0x2a2a2a,p[0],.55,p[1],g);c.rotation.x=Math.PI/2;const h=cyl(.25,.4,0xf2c030,p[0],.55,p[1],g);h.rotation.x=Math.PI/2});
  const arm=grp(.6,1.3,0,g);[-1,1].forEach(s=>box(1.7,.18,.14,Y,.85,0,s*.6,arm));const bu=grp(1.75,0,0,arm);box(.12,.8,1.6,DUNKEL,.3,-.1,0,bu);box(.6,.1,1.6,DUNKEL,0,-.5,0,bu);sph(.5,0xa8804a,.1,-.3,0,bu,.7,.5,1.4);
  const m=mfig(-.8,0,Math.PI/2,{j:0xf59e3f,h:0x3a3a4a,hr:0x2a1d14,s:1.05,sitzt:1,y:1.55,haut:ZU_HAUT[2]},g);m.al.rotation.x=m.ar.rotation.x=-1;return{g,arm,bu}}
function ortHeizwerk(){const R=rahmen('Heizwerk mit Holzschnitzeln'),g=R.g;
  R.sch(0,0,12.8,0xc8c4ba,.1);for(let i=0;i<50;i++){const a=i*2.39,q=1+((i*29)%110)/10;R.i('box',Math.cos(a)*q,.12,Math.sin(a)*q,.14,.04,.1,i%2?0xa8804a:0xc8a060,a)}
  /* Holzhalle, vorn offen, mit großem Schnitzelhaufen */
  (function(){const h=grp(-4,0,-6,g),W=0xb8865a;box(9,5,.3,W,0,2.5,-3.4,h,true);[-1,1].forEach(s=>box(.3,5,6.8,W,s*4.4,2.5,0,h,true));box(9.8,.3,7.6,0x7a8a8a,0,5.15,0,h);box(9.4,.5,.3,W,0,4.75,3.3,h);pvTafel(h,0,5.5,0,8.6,6.6,.1,0);
    for(let i=0;i<9;i++)box(.06,4.6,.32,0x9a6a3a,-4+i,2.4,-3.38,h);
    cone(3.3,2.8,0xa8804a,-.4,1.4,-.6,h);cone(2.3,1.9,0xb8905a,2,.95,.6,h);
    for(let i=0;i<45;i++){const a=i*2.39,q=.4+((i*31)%28)/10,y=2.8*(1-q/3.3);R.i('box',-4.4+Math.cos(a)*q,y+.08,-6.6+Math.sin(a)*q,.2,.08,.14,[0xc8a060,0x9a7040,0xd8b070][i%3],a)}
    R.linie(-8.4,-9.4,.4,-9.4,.3);R.linie(-8.4,-9.4,-8.4,-2.7,.3);R.linie(.4,-9.4,.4,-2.7,.3);R.k(-4.4,-6.6,3.1);R.k(-2,-5.4,2)})();
  /* Radlader schaufelt Schnitzel */
  (function(){const L=zuLader(g);L.g.rotation.y=Math.PI/2;L.g.scale.setScalar(1.25);bewegt(L.g,t=>{const u=(Math.sin(t*.45)+1)/2;L.g.position.set(-4.2,0,.4-u*1.6);L.arm.rotation.z=-.3+(1-u)*.55;L.bu.rotation.z=-.2+(1-u)*.5})})();
  /* Kesselhaus mit Schornstein (nur heller Dampf), Silo mit Förderband */
  (function(){const k=grp(6.6,0,-5.6,g);box(5,5,4.4,0xece8e0,0,2.5,0,k,true);box(5.1,.8,4.5,0xb8865a,0,.4,0,k);box(5.2,.3,4.6,0x8a9098,0,5.15,0,k);pvTafel(k,0,5.5,0,4.4,3.6,.3,0);
    box(1.3,2.3,.06,0x5a6a7a,-1.2,1.15,2.21,k);[[.6,1.6],[1.8,1.6],[.6,3.6],[1.8,3.6],[-1.2,3.6]].forEach(p=>box(.9,1,.06,FENSTER,p[0],p[1],2.21,k));
    cyl(.5,13,0xd8d8d0,1.8,6.5,-1.6,k,true);[4,8,12].forEach(y=>cyl(.53,.3,0x4caf6a,1.8,y,-1.6,k));const r=rauch(k,1.8,13.1,-1.6);r.scale.setScalar(2.2);R.kasten(6.6,-5.6,5.2,4.6)})();
  (function(){const s=grp(10.2,0,-1.6,g);cyl(1.2,6,0xc8ccd0,0,3.4,0,s,true);cone(1.25,1,0xb8bcc0,0,6.9,0,s);[[-.9,-.9],[.9,-.9],[-.9,.9],[.9,.9]].forEach(p=>box(.15,.4,.15,DUNKEL,p[0],.2,p[1],s));for(let y=.6;y<6.2;y+=.4)box(.4,.04,.04,DUNKEL,0,y,1.24,s);
    zuStab(g,[9.6,6.4,-2.2],[8.9,4.4,-3.3],.25,METALL,1);R.k(10.2,-1.6,1.3)})();
  /* Fernwärme-Rohre laufen Richtung Siedlung und verschwinden im Schacht */
  (function(){const dx=-.62,dz=-.78,px=.78,pz=-.62;[[0,0xe0605a],[.9,0x3b8fc4]].forEach(q=>{const sx=5.2+px*q[0],sz=-7.9+pz*q[0],ex=sx+dx*5,ez=sz+dz*5;
      zuStab(g,[sx,1.1,sz],[ex,1.1,ez],.28,0xd0d4d8);[.3,.6].forEach(f=>zuStab(g,[sx+dx*5*f,1.1,sz+dz*5*f],[sx+dx*5*(f+.06),1.1,sz+dz*5*(f+.06)],.3,q[1]));cyl(.28,1.1,0xd0d4d8,ex,.55,ez,g);
      for(let f=.15;f<1;f+=.35)box(.14,.85,.14,DUNKEL,sx+dx*5*f,.42,sz+dz*5*f,g)});
    const sh=box(2.4,.5,1.6,0x9a9a92,2.6,.25,-12.1,g);sh.rotation.y=Math.atan2(-dz,dx);R.linie(5.5,-8.2,2.5,-12,.7)})();
  /* Lastwagen bringt Schnitzel, Kippmulde hebt sich */
  (function(){const t=grp(6.2,0,3.4,g);t.rotation.y=-Math.PI/2;box(5.4,.4,2,DUNKEL,0,.75,0,t);box(1.6,1.8,2.2,WEISS,1.9,1.75,0,t,true);box(.06,.8,1.9,FENSTER,2.71,2.1,0,t);box(1.2,.7,.06,FENSTER,1.9,2.1,1.11,t);box(1.2,.7,.06,FENSTER,1.9,2.1,-1.11,t);
    [[1.9,1.0],[-1,1.0],[-2,1.0]].forEach(p=>[-1,1].forEach(s=>{const c=cyl(.48,.32,0x2a2a2a,p[0],.48,s*p[1],t);c.rotation.x=Math.PI/2}));[-.6,.6].forEach(z=>sph(.12,0xfff6c0,2.72,1.1,z,t));
    const m=grp(-2.6,1.0,0,t);box(3.6,1.1,2.1,0x4caf6a,1.8,.55,0,m);box(3.4,.1,1.9,0xb8905a,1.8,1.05,0,m);sph(.9,0xa8804a,1.8,1.1,0,m,1.8,.45,1);bewegt(m,tt=>{m.rotation.z=Math.max(0,Math.sin(tt*.3))*.35});R.kasten(6.2,3.4,2.3,5.6);
    cone(1.1,.9,0xa8804a,6.2,.45,-.2,g);R.k(6.2,-.2,1)})();
  /* Fahrer am Lastwagen, Mitarbeiterin am Kesselhaus, Familie schaut zu */
  (function(){const f=rfig(R,4.3,3.4,Math.PI/2,{j:0x3b8fc4,h:0x3a3a4a,hr:0x6b4626,s:1.3,hut:'muetze',hutf:0xf2c030,haut:ZU_HAUT[0]});armSchwung(f,'ar',1.1,.3,.6,0);
    const w=rfig(R,5,-2.2,-.4,{j:0xf59e3f,h:0x3a3a4a,hr:0x1b1410,lang:1,s:1.3,hut:'muetze',hutf:WEISS,haut:ZU_HAUT[4]});zuHand(w,'mappe',0x4caf6a);w.ar.rotation.x=-1;
    const mu=rfig(R,-3.8,5.2,Math.PI*.9,{j:0x9b6fd0,h:0x3a3a4a,hr:0xe8c24a,lang:1,s:1.3,haut:ZU_HAUT[3]});armSchwung(mu,'ar',1.9,.3,1.1,0);
    rfig(R,-5.2,4.6,Math.PI*.95,{j:0xe0605a,h:0x2a3a5a,hr:0xe8c24a,st:'zoepfe',s:1,haut:ZU_HAUT[3]});rfig(R,-2.8,4,Math.PI*.85,{j:0x2fb5a8,h:0x3a3a4a,hr:0x2a1d14,st:'cap',s:1,haut:ZU_HAUT[1]})})();
  zuRasen(R,-7.6,7.8,2.4);zuRasen(R,4.8,9.6,1.8);
  {const w=R.P(9.4,7);holzstapel(w[0],w[1],R.ry+Math.PI/2,scene)}
  /* Häcksler macht aus Ästen Schnitzel, ein Arbeiter schiebt Äste hinein */
  (function(){const c=grp(-8.4,0,1.2,g);box(1.8,1.1,1.2,0xe07a2a,0,1.0,0,c,true);[-1,1].forEach(z=>{const r=cyl(.4,.25,0x2a2a2a,-.3,.4,z*.68,c);r.rotation.x=Math.PI/2});box(.9,.7,.9,0xe07a2a,1.2,1.1,0,c);box(.06,.6,.8,DUNKEL,1.66,1.15,0,c);
    zuStab(c,[-.5,1.5,0],[-.6,2.8,0],.16,0xe07a2a);zuStab(c,[-.6,2.8,0],[-1.4,2.9,0],.16,0xe07a2a);cone(1,.8,0xa8804a,-2.2,.4,0,c);
    const ch=[];for(let k=0;k<5;k++){const q=box(.12,.06,.1,0xc8a060,0,0,0,c);q.userData.keep=1;ch.push(q)}bewegt(c,t=>{ch.forEach((q,k)=>{const f=(t*.9+k*.2)%1;q.position.set(-1.5-f*.7,2.85-f*f*2,0);q.rotation.y=t*3+k})});
    for(let k=0;k<6;k++){const a=cyl(.07,2.4,0x7a5a3a,2.9+(k%2)*.3,.18+Math.floor(k/2)*.14,-.6+k*.24,c);a.rotation.z=Math.PI/2;R.i('sph',-8.4+3.05,.5+(k%3)*.15,1.2-.6+k*.24,.3,.22,.3,0x4a9a3a)}
    R.kasten(-8.4,1.2,3,1.4);R.kasten(-5.3,1.2,1.4,1.6);
    const m=rfig(R,-6.2,2.8,-2.2,{j:0xe07a2a,h:0x3a4a5a,hr:0x6b4626,s:1.3,hut:'muetze',hutf:0xf2c030,bart:1,bartf:0x6b4626,haut:ZU_HAUT[0]});const h=grp(0,-.8,.08,m.ar);cyl(.05,1.6,0x7a5a3a,0,0,.6,h).rotation.x=Math.PI/2;armSchwung(m,'ar',1.0,.35,1.6,0);m.al.rotation.x=-.9})();
  /* Big Bags mit Schnitzeln */
  [[-10.4,-1.8],[-10.6,-.4]].forEach(p=>{box(1.1,1.1,1.1,0xf2f0e6,p[0],.55,p[1],g,true);sph(.5,0xa8804a,p[0],1.1,p[1],g,1,.3,1);[-1,1].forEach(s=>box(.08,.4,.08,GRUEN,p[0]+s*.45,1.25,p[1]+s*.45,g))});R.kasten(-10.5,-1.1,1.2,2.6);
  [[-10.6,-.8],[10.6,4.6],[-8.6,7.2],[1.6,-11.6]].forEach((p,i)=>{const w=R.P(p[0],p[1]);if(i===3)baum(w[0],w[1],2,.9);else busch(w[0],w[1],.95)});solarlaterne(...R.P(-6.6,8.2));
  for(let i=0;i<10;i++){const a=i*.4+.4,x=Math.cos(a)*12,z=Math.sin(a)*12;if(z>5&&Math.abs(x)<4)continue;R.i('blm',x,.42,z,.15,.12,.15,BLF[i%6]);R.i('con',x+.3,.35,z,.1,.7,.1,0x4aa040)}}

/* ---------- 5. Strom- und Wasserstoff-Tankstelle ---------- */
function ortTankstelle(){const R=rahmen('Strom- und Wasserstoff-Tankstelle'),g=R.g;
  R.sch(0,0,10.8,0xbcbcb6,.1);box(14,.02,6.6,0x8a8c90,0,.12,-2.5,g);
  for(let i=0;i<6;i++)box(.15,.03,.9,WEISS,0,.14,2+i*1.4,g);
  /* Tankstellendach mit Solarmodulen auf vier Stützen */
  (function(){[-3,3].forEach(x=>{box(1.1,.2,5,0xd8d8d0,x,.2,-2.5,g,true);R.kasten(x,-2.5,1.1,5);[-.4,-4.6].forEach(z=>cyl(.18,4.3,WEISS,x,2.4,z,g,true))});
    box(13.4,.5,7,WEISS,0,4.6,-2.5,g);[-1,1].forEach(s=>box(13.6,.5,.1,GRUEN,0,4.6,-2.5+s*3.52,g));pvTafel(g,0,4.98,-2.5,12.6,6.4,.08,0);
    [-4.6,0,4.6].forEach(x=>box(.3,.04,5.4,0xfff6d0,x,4.33,-2.5,g))})();
  /* Ladesäulen, drei Autos (zwei laden Strom, eins tankt Wasserstoff) */
  zuLadesaeule(g,-3,-1.4,-Math.PI/2);zuLadesaeule(g,-3,-3.6,Math.PI/2);zuLadesaeule(g,3,-3.6,-Math.PI/2);
  [[-5.4,-2.5,0x3b8fc4],[0,-2.8,0xf2f2f0],[5.4,-2.5,0xe0605a]].forEach((q,i)=>{const a=auto(g,q[2]);a.position.set(q[0],0,q[1]);a.rotation.y=Math.PI/2;R.kasten(q[0],q[1],1.8,3.9)});
  zuStab(g,[-3.2,1.0,-1.4],[-4.6,.85,-2.0],.04,0x2a2a2a);zuStab(g,[-2.8,1.0,-3.6],[-.9,.85,-3.4],.04,0x2a2a2a);
  /* Wasserstoff-Zapfsäule blau-weiß mit H2-Zeichen aus Formen */
  (function(){const d=grp(3,0,-1.4,g);d.rotation.y=Math.PI/2;box(.9,2.1,.6,WEISS,0,1.35,0,d,true);box(.92,.45,.62,0x2a7ad8,0,2.2,0,d);box(.7,.7,.02,0x2a7ad8,0,1.5,.31,d);
    const B=(w,h,x,y)=>box(w,h,.02,WEISS,x,y,.33,d);B(.07,.4,-.24,1.52);B(.07,.4,-.06,1.52);B(.18,.06,-.15,1.52);
    B(.14,.04,.14,1.5);B(.04,.12,.2,1.44);B(.14,.04,.14,1.38);B(.04,.12,.08,1.32);B(.14,.04,.14,1.26);
    const l=zuLicht(d,.3,1.95,.32,.05,0x5ab0f0);zuBlink(l,0x5ab0f0,0x1a3a5a,2,0);box(.2,.3,.15,DUNKEL,-.38,1.2,.35,d);zuStab(g,[3.4,1.2,-1.6],[4.6,1.0,-.9],.05,DUNKEL)})();
  (function(){const m=rfig(R,4.3,.6,Math.PI*.85,{j:0x2a7ad8,h:0x3a3a4a,hr:0x9a9a9a,s:1.3,bart:1,bartf:0x9a9a9a,haut:ZU_HAUT[0]});m.ar.rotation.x=-.9;zuHand(m,'stecker');
    const n=rfig(R,-4.3,.7,Math.PI*1.15,{j:0xe0605a,h:0x3a3a4a,hr:0x2a1d14,lang:1,s:1.3,haut:ZU_HAUT[2]});zuHand(n,'tablet');armSchwung(n,'ar',1,.15,1,0)})();
  /* Elektrolyse-Container mit Lüftern, zwei Wasserstoff-Tanks */
  (function(){const c=grp(-8.4,0,-4.2,g);box(2.4,2.6,5.4,WEISS,0,1.4,0,c,true);box(2.42,.35,5.42,0x2a7ad8,0,2.3,0,c);box(2.5,.1,5.5,0xd8dadc,0,2.75,0,c);for(let i=0;i<8;i++)box(.05,2.1,.05,0xd8dadc,1.22,1.25,-2.4+i*.7,c);box(.06,1.9,.9,0x9aa4ae,1.23,1.0,1.6,c);
    [-1.3,1.3].forEach((z,i)=>{box(1,.2,1,0xd8dadc,0,2.9,z,c);const f=grp(0,3.02,z,c);box(.8,.03,.12,DUNKEL,0,0,0,f);box(.12,.03,.8,DUNKEL,0,0,0,f);bewegt(f,t=>{f.rotation.y=t*6+i})});R.kasten(-8.4,-4.2,2.5,5.5);
    [-8.2,-9.4].forEach(z=>{const t=cyl(.55,3.6,0xf2f2f0,-4,1.05,z,g,true);t.rotation.z=Math.PI/2;[-5.2,-2.8].forEach(x=>box(.3,.6,1,0x9aa4ae,x,.3,z,g));sph(.55,0xf2f2f0,-5.8,1.05,z,g,.4,1,1);sph(.55,0xf2f2f0,-2.2,1.05,z,g,.4,1,1);box(3.6,.12,.12,0x2a7ad8,-4,1.05,z+.56,g)});R.kasten(-4,-8.8,4.2,2.4);
    zuStab(g,[-7.15,.6,-6.6],[-5.8,.6,-8.2],.08,METALL)})();
  /* Café mit Bank, Gäste trinken Kaffee, Kind mit Eis */
  (function(){const k=grp(5.4,0,-7.8,g);box(3.6,2.6,2.4,0xc8a070,0,1.3,0,k,true);box(2.2,1,.06,DUNKEL,0,1.6,1.21,k);box(2.4,.12,.5,HOLZ,0,1.1,1.4,k);for(let i=0;i<6;i++){const m=box(.62,.05,1.4,i%2?WEISS:GRUEN,-1.55+i*.62,2.6,1.6,k);m.rotation.x=-.35}
    box(3.9,.2,2.7,0x6a9a4a,0,2.7,0,k);for(let i=0;i<10;i++)R.i('sph',5.4-1.6+(i%5)*.8,2.85,-7.8-.6+Math.floor(i/5)*1.2,.2,.12,.2,BLF[i%6]);box(.4,.5,.35,METALL,-.6,1.4,.9,k);const b=mfig(.4,.5,0,{j:0x4caf6a,h:0x3a3a4a,hr:0xb5651d,st:'pferd',schuerze:1,s:1.25,haut:ZU_HAUT[3]},k);armSchwung(b,'ar',.8,.3,1.5,0);R.kasten(5.4,-7.8,3.8,2.6);
    const t=grp(8.5,0,-4.4,g);cyl(.55,.07,WEISS,0,.95,0,t,true);cyl(.06,.95,METALL,0,.48,0,t);cyl(.07,.12,WEISS,.15,1.04,.1,t);cyl(.07,.12,WEISS,-.2,1.04,-.1,t);R.k(8.5,-4.4,.65);
    [-1,1].forEach(s=>{box(.5,.5,.5,HOLZ,8.5+s*1.05,.25,-4.4,g);const m=mfig(8.5+s*1.05,-4.4,s>0?-Math.PI/2:Math.PI/2,{j:s>0?0xf59e3f:0x2fb5a8,h:0x3a3a4a,hr:s>0?0x9a9a9a:0xe8c24a,lang:s<0,sitzt:1,s:1.3,arme:.5,haut:ZU_HAUT[s>0?1:3]},g);if(s>0){zuHand(m,'becher',0xe0605a);armSchwung(m,'ar',1,.5,1.2,0)}R.k(8.5+s*1.05,-4.4,.4)});
    const e=rfig(R,7.6,-1.4,-.8,{j:0xffd45e,h:0x3a3a4a,hr:0x2a1d14,st:'zoepfe',s:1,haut:ZU_HAUT[2]});zuHand(e,'eis');armSchwung(e,'ar',1.6,.2,1.8,0)})();
  /* E-Roller: drei an der Ladeleiste, einer fährt Runden */
  (function(){box(3,.2,.3,0x4a5a6a,-7.4,.1,3.6,g);for(let i=0;i<3;i++){const r=zuRoller(g,[0x2fb5a8,0x4caf6a,0x3b8fc4][i]);r.position.set(-8.6+i*1.2,0,3);r.rotation.y=Math.PI/2}R.kasten(-7.4,3.2,3.2,1.4);
    const w=zuRoller(g,0xf2c030);const m=mfig(-.05,0,Math.PI/2,{j:0x9b6fd0,h:0x3a3a4a,hr:0xe8c24a,lang:1,s:1.25,haut:ZU_HAUT[0]},w);m.g.position.y=.2;m.al.rotation.x=m.ar.rotation.x=-1.0;zuEllipse(w,0,5.8,4.2,1.5,.55,1)})();
  (function(){const a=auto(g,0x9b6fd0);a.position.set(6.8,0,6.6);a.rotation.y=Math.PI;R.kasten(6.8,6.6,3.9,1.8)})();
  [[-2.9,9.4],[2.9,9.4],[-9.6,-1.4]].forEach(p=>kuebel(...R.P(p[0],p[1])));
  {const w=R.P(-6.2,7.2);mbank(w[0],w[1],R.ry+.4,0x8a5a32)}
  [[-9.8,1.2],[9.8,1],[9.4,-8],[-2.2,-9.8]].forEach(p=>{const w=R.P(p[0],p[1]);busch(w[0],w[1],.85)});solarlaterne(...R.P(-4.2,8.6));solarlaterne(...R.P(4.6,8.4));
  for(let i=0;i<12;i++){const a=i*.5+.2,x=Math.cos(a)*10.4,z=Math.sin(a)*10.4;if(z>4&&Math.abs(x)<4)continue;R.i('blm',x,.42,z,.15,.12,.15,BLF[i%6]);R.i('con',x+.3,.35,z,.1,.7,.1,0x4aa040)}}

/* ---------- 6. Alte Zeche als Museum ---------- */
const ZU_RAD=new THREE.TorusGeometry(1.9,.13,6,28);
function ortZeche(){const R=rahmen('Alte Zeche als Museum'),g=R.g;
  R.sch(0,0,14.8,0xc4b8a4,.1);for(let i=0;i<110;i++){const a=i*2.39,q=1+((i*43)%135)/10;R.i('box',Math.cos(a)*q,.12,Math.sin(a)*q,.42,.05,.32,[0x9a8e7e,0xb0a490,0x8a7e70][i%3],a)}
  /* Maschinenhalle aus Backstein, Bogenfenster, Efeu und eine Birke auf dem Dach */
  (function(){const h=grp(-7.4,0,-6,g),Z=0xa8503a,ZH=0xc8705a;box(7.5,6,7,Z,0,3,0,h,true);box(7.7,.6,7.2,0x7a3a2a,0,.3,0,h);[2.2,4.2,6].forEach(y=>box(7.7,.22,7.2,ZH,0,y,0,h));giebel(h,7.5,7,6.1,0x5a5e66,Z,.5);
    const F=(x,y,z,ry,w,hh,col)=>{const f=grp(x,y,z,h);f.rotation.y=ry;box(w,hh,.06,col||0x3a4a5a,0,0,0,f);const a=cyl(w/2,.06,col||0x3a4a5a,0,hh/2,0,f);a.rotation.x=Math.PI/2;box(w+.2,.1,.12,ZH,0,-hh/2-.05,.02,f)};
    F(-2.4,3,3.52,0,1,2.2);F(2.4,3,3.52,0,1,2.2);F(0,1.4,3.52,0,1.8,2.8,0x2a2a2a);[-1.8,1.8].forEach(z=>F(3.77,3,z,Math.PI/2,1,2.2));
    const lp=zuLicht(h,0,3.4,3.7,.18,0xffd070);bewegt(lp,t=>{lp.material.color.setHex(Math.sin(t*7)+Math.sin(t*11.3)>-1.2?0xffd070:0xc89a40)});box(.06,.5,.06,DUNKEL,0,3.75,3.62,h);
    for(let i=0;i<40;i++){const fr=i<24,u=((i*37)%100)/100,y=.4+((i*53)%100)/100*(fr?4.6:5.2);if(fr){const x=-3.6+u*2.2+(i%2)*4.6;R.i('sph',-7.4+x,y,-6+3.58,.42,.4,.2,i%3?0x3f8a3a:0x56a04a)}else R.i('sph',-7.4+3.82,y,-6-3.4+u*3,.2,.42,.42,i%3?0x3f8a3a:0x4a9a3a)}
    R.i('cyl',-9.6,8.4,-6,.08,1.4,.08,0xf2f0e8);R.i('sph',-9.6,9.3,-6,.65,.8,.65,0x7ab850);R.i('sph',-5.4,7.4,-4.4,.45,.3,.45,0x6aa84a);
    R.kasten(-7.4,-6,7.7,7.2)})();
  /* Förderturm mit zwei großen Seilrädern, Seile laufen zur Halle */
  (function(){const t=grp(4.2,0,-6.6,g),C=0x9a4a3a,H=17;[[-1.3,-1.3],[1.3,-1.3],[-1.3,1.3],[1.3,1.3]].forEach(p=>box(.35,H,.35,C,p[0],H/2,p[1],t,true));
    for(let y=2.5;y<H;y+=2.5){box(2.6,.2,.2,C,0,y,-1.3,t);box(2.6,.2,.2,C,0,y,1.3,t);box(.2,.2,2.6,C,-1.3,y,0,t);box(.2,.2,2.6,C,1.3,y,0,t);zuStab(t,[-1.3,y-2.5,1.3],[1.3,y,1.3],.07,C,1);zuStab(t,[1.3,y-2.5,-1.3],[-1.3,y,-1.3],.07,C,1)}
    box(3.6,.3,3.6,C,0,H,0,t);[-1.8,1.8].forEach(x=>{box(.1,.9,3.6,C,x,H+.6,0,t)});[-.75,.75].forEach(z=>[-1,1].forEach(s=>box(.25,1.4,.2,C,s*.6,H+.7,z,t)));
    [-.75,.75].forEach((z,i)=>{const r=grp(0,H+1.5,z,t);const m=new THREE.Mesh(ZU_RAD,mat(0x5a5e66));r.add(m);for(let k=0;k<4;k++){const s=box(.08,3.8,.08,0x5a5e66,0,0,0,r);s.rotation.z=k*Math.PI/4}const hb=cyl(.2,.3,DUNKEL,0,0,0,r);hb.rotation.x=Math.PI/2;bewegt(r,tt=>{r.rotation.z=(i?-1:1)*tt*.5})});
    [[-1.3,-1.3],[-1.3,1.3]].forEach(p=>zuStab(t,[p[0],H-.6,p[1]],[-5.4,0,p[1]*1.2],.18,C,1));
    [-.75,.75].forEach(z=>{zuStab(t,[-1.9,H+1.5,z],[-7.8,5.2,z],.03,0x2a2a2a);zuStab(t,[0,H+1.5-1.9,z],[0,1.5,z],.03,0x2a2a2a)});
    box(1.4,.12,1.4,0x5a5e66,0,1.4,.2,t);[[-.65,-.45],[.65,-.45],[-.65,.85],[.65,.85]].forEach(p=>box(.08,2.4,.08,0x5a5e66,p[0],1.4+1.2,p[1],t));box(1.4,.12,1.4,0x5a5e66,0,3.8,.2,t);
    R.kasten(4.2,-6.6,3,3);R.k(-1.2,-8.2,.4);R.k(-1.2,-5,.4);
    for(let i=0;i<14;i++){const a=i*.45,q=1.9+(i%3)*.3;R.i('sph',4.2+Math.cos(a)*q,.3,-6.6+Math.sin(a)*q,.38,.32,.38,i%2?0x4a9a3a:0x5aa844);if(i%3===0)R.i('blm',4.2+Math.cos(a)*q,.6,-6.6+Math.sin(a)*q,.15,.12,.15,BLF[i%6])}})();
  /* Schienen mit Lore voll Kohle (fährt hin und her) und Lore voller Blumen */
  (function(){[-.45,.45].forEach(z=>box(19,.08,.08,0x6a6a70,-.5,.16,2.6+z,g));for(let x=-9.6;x<=8.8;x+=.8)R.i('box',x,.12,2.6,.3,.06,1.3,HOLZD);[-10,9].forEach(x=>{box(.3,.6,1.2,0xd8302a,x,.3,2.6,g);R.k(x,2.6,.5)});
    const Lore=(par,fuell)=>{const l=grp(0,0,0,par);box(1.6,.2,.9,DUNKEL,0,.42,0,l);box(1.7,.75,1.05,0x4a4e54,0,.9,0,l);box(1.8,.08,1.15,0x3a3e44,0,1.3,0,l);[-.55,.55].forEach(x=>[-.45,.45].forEach(z=>{const c=cyl(.22,.08,0x2a2a2a,x,.25,z,l);c.rotation.x=Math.PI/2}));
      if(fuell==='kohle'){sph(.6,0x1b1b1b,0,1.3,0,l,1.3,.45,.8);[[-.4,.1],[.3,-.2],[.1,.25]].forEach(p=>sph(.16,0x2a2a2a,p[0],1.55,p[1],l))}else{box(1.5,.1,.9,0x5a3a22,0,1.28,0,l);for(let k=0;k<7;k++){sph(.18,0x4a9a3a,-.6+k*.2,1.42,(k%2-.5)*.4,l);sph(.1,BLF[k%6],-.6+k*.2,1.6,(k%2-.5)*.4,l)}}return l};
    const lk=Lore(g,'kohle');lk.position.set(0,0,2.6);bewegt(lk,t=>{lk.position.x=Math.sin(t*.25)*6});const lb=Lore(g,'blumen');lb.position.set(-9,0,2.6);R.kasten(-9,2.6,1.8,1.2)})();
  /* große Grubenlampe auf einem Sockel */
  (function(){const s=grp(-2.4,0,-1.2,g);box(1,1,1,0x8a8a84,0,.5,0,s,true);cyl(.32,.5,0xc89a3a,0,1.25,0,s);const gl=new THREE.Mesh(gCyl,new THREE.MeshBasicMaterial({color:0xffe08a}));gl.scale.set(.25,.5,.25);gl.position.y=1.75;gl.userData.keep=1;s.add(gl);
    for(let k=0;k<4;k++){const a=k*Math.PI/2;box(.04,.52,.04,0xa87a2a,Math.cos(a)*.27,1.75,Math.sin(a)*.27,s)}cone(.32,.3,0xc89a3a,0,2.15,0,s);const ri=new THREE.Mesh(new THREE.TorusGeometry(.16,.03,5,12),mat(0xa87a2a));ri.position.y=2.42;s.add(ri);
    bewegt(gl,t=>{gl.material.color.setHex(Math.sin(t*5)+Math.sin(t*8.7)>-.9?0xffe08a:0xe8b860)});R.k(-2.4,-1.2,.75)})();
  /* Museumsführer zeigt der Gruppe die Seilräder */
  (function(){const f=rfig(R,6.6,-1.6,-.87,{j:0x3a4a5a,h:0x2a2a3a,hr:0x9a9a9a,s:1.35,bart:1,bartf:0x9a9a9a,hut:'muetze',hutf:WEISS,haut:ZU_HAUT[0]});armSchwung(f,'ar',2.4,.25,1,0);
    const G=[[3,.4,0xe0605a,0xe8c24a,'zoepfe',1,3],[4.4,.9,0x4caf6a,0x2a1d14,'kurz',1,2],[5.6,.4,0xffd45e,0xb5651d,'pferd',1,0],[2.2,-.9,0x9b6fd0,0x1b1410,'kurz',1.3,4],[6.4,.9,0x2fb5a8,0x6b4626,'kurz',1.3,1]];
    G.forEach((q,i)=>{const m=rfig(R,q[0],q[1],Math.atan2(4.2-q[0],-6.6-q[1]),{j:q[2],h:0x3a3a4a,hr:q[3],st:q[4],s:q[5],lang:i===3,hut:q[5]<1.2?'muetze':null,hutf:WEISS,haut:ZU_HAUT[q[6]],ruck:i<3?[0x3b6fc4,0xe0a030,0xb83a2e][i]:null});if(i===1){m.ar.rotation.x=-2.6}})})();
  /* Birken und Büsche: die Natur kehrt zurück */
  [[-12.4,3],[10.8,-8.8],[-1.6,-12.6],[11.6,4.6],[-12.2,-.6]].forEach((p,i)=>{const s=.8+(i%2)*.25;R.i('cyl',p[0],1.7*s,p[1],.13*s,3.4*s,.13*s,0xf2f0e8);for(let k=0;k<3;k++)R.i('box',p[0],(.8+k*.9)*s,p[1],.14*s,.08,.14*s,0x2a2a2a);R.i('sph',p[0],3.8*s,p[1],1.3*s,1.6*s,1.3*s,i%2?0x7ab850:0x8ac860);R.k(p[0],p[1],.3)});
  [[-4,8.2],[8.4,9],[-10.6,7.4],[12.6,-3]].forEach(p=>{const w=R.P(p[0],p[1]);busch(w[0],w[1],.9)});
  zuRasen(R,-9.2,8.6,3);zuRasen(R,6.6,10.4,2.6);{const w=R.P(-10,9.4);apfelbaum(w[0],w[1],.85,0xf2c230)}
  {const w=R.P(-6.4,6.4);mbank(w[0],w[1],R.ry+Math.PI*.85,0x6a4a30)}
  /* großes altes Zahnrad als Denkmal, Pflanzen wachsen hinein */
  (function(){const z=grp(8.8,0,5.6,g);z.rotation.y=-.5;box(1.6,.5,1,0x8a8a84,0,.25,0,z,true);const r=grp(0,2.2,0,z);const m=new THREE.Mesh(new THREE.TorusGeometry(1.5,.28,6,20),mat(0x7a5a4a));r.add(m);
    for(let k=0;k<12;k++){const a=k/12*6.283;const t=box(.4,.4,.5,0x7a5a4a,Math.cos(a)*1.85,Math.sin(a)*1.85,0,r);t.rotation.z=a}for(let k=0;k<3;k++){const s=box(.18,3,.18,0x7a5a4a,0,0,0,r);s.rotation.z=k*1.047}const hb=cyl(.35,.5,0x5a4a3a,0,0,0,r);hb.rotation.x=Math.PI/2;
    for(let k=0;k<10;k++){const a=k*.6+3.6,q=zuL(8.8,5.6,-.5,Math.cos(a)*1.7,0);R.i('sph',q[0],2.2+Math.sin(a)*1.7,q[1],.3,.3,.3,k%3?0x3f8a3a:0x56a04a)}R.kasten(8.8,5.6,3.6,1.2,-.5)})();
  /* Bergmann-Denkmal mit Lampe */
  (function(){box(1.2,1,1.2,0x8a8a84,-6.4,.5,4.2,g,true);const m=mfig(-6.4,4.2,.3,{j:0x8a6a3a,h:0x7a5a30,hr:0x8a6a3a,haut:0x9a7a4a,s:1.3,y:1,hut:'muetze',hutf:0x7a5a30},g);m.ar.rotation.x=-.7;zuHand(m,'becher',0xf2c030);R.k(-6.4,4.2,.85)})();
  /* Kohle zum Anschauen in einem Holzrahmen */
  (function(){[[0,-1,2.6,.2],[0,1,2.6,.2],[-1.2,0,.2,2],[1.2,0,.2,2]].forEach(q=>box(q[2],.35,q[3],HOLZD,10.4+q[0],.18,-1.4+q[1],g));cone(1.05,.8,0x1b1b1b,10.4,.4,-1.4,g);for(let k=0;k<6;k++)R.i('box',10.4-.8+k*.3,.12,-.2,.2,.14,.18,0x2a2a2a,k);R.kasten(10.4,-1.4,2.6,2.2)})();
  for(let i=0;i<30;i++){const u=((i*37)%100)/100,y=.4+((i*53)%100)/100*4.8;if(i%2)R.i('sph',-11.18,y,-9.2+u*6.4,.2,.42,.42,i%3?0x3f8a3a:0x4a9a3a);else R.i('sph',-10.8+u*6.4,y,-9.58,.42,.4,.2,i%3?0x3f8a3a:0x56a04a)}
  for(let i=0;i<24;i++){const x=-9.6+i*.8;if(Math.abs(x)<1.2)continue;R.i(i%3?'con':'blm',x,i%3?.3:.4,2.6+(i%2?1:-1)*1.05,i%3?.08:.15,i%3?.6:.12,i%3?.08:.15,i%3?0x4aa040:BLF[i%6])}}

/* ---------- 7. Energiespar-Haus zum Hineinschauen ---------- */
function ortSparhaus(){const R=rahmen('Energiespar-Haus zum Hineinschauen'),g=R.g;
  R.sch(0,0,10.8,0xd8ccb0,.1);
  const h=grp(0,0,-3.4,g),GE=ZU_DAEMM,IN=0xf6f2e8,AU=0xc8a070;
  /* Boden mit Dämmung, Wände in drei Schichten (innen, gelbe Dämmung, außen) */
  box(9.6,.14,7.2,GE,0,.07,-.15,h);box(8.4,.08,6.2,0xc89a6a,0,.18,.2,h);
  box(8.4,6,.14,IN,0,3.2,-2.97,h);box(8.9,6,.5,GE,0,3.2,-3.3,h);box(9.2,6,.12,AU,0,3.2,-3.62,h,true);
  [-1,1].forEach(s=>{box(.14,6,6.2,IN,s*4.2,3.2,.2,h);box(.5,6,6.85,GE,s*4.52,3.2,-.12,h);box(.12,6,7,AU,s*4.83,3.2,-.19,h,true);for(let i=0;i<14;i++)box(.04,6,.06,0xa8804a,s*4.9,3.2,-3.4+i*.5,h)});
  /* Decken, Treppe */
  box(5.8,.3,6.2,0xe8e4dc,-1.3,3.05,.2,h);box(5.8,.06,6.2,0xd8b080,-1.3,3.23,.2,h);box(2.6,.3,.9,0xe8e4dc,2.9,3.05,-2.45,h);box(8.4,.14,6.2,WEISS,0,6.25,.2,h);
  for(let i=0;i<8;i++){const y=.22+(i+1)*.3725;box(1.8,y,.6,0xb88a5a,2.9,y/2,2.5-i*.6,h)}
  /* Dach in Schichten mit Solarthermie auf der Sonnenseite */
  (function(){const a=.6,rise=4.83*Math.tan(a),L=4.83/Math.cos(a)+.3;[-1,1].forEach(s=>{const o=box(L,.22,7.4,0x5a5e66,s*2.42,6.2+rise/2,-.15,h);o.rotation.z=-s*a;const y=box(L-.3,.35,7,GE,s*(2.42-Math.sin(a)*.3),6.2+rise/2-Math.cos(a)*.3,-.15,h);y.rotation.z=-s*a});
    const sh=new THREE.Shape();sh.moveTo(-4.83,0);sh.lineTo(4.83,0);sh.lineTo(0,rise);sh.lineTo(-4.83,0);const ge=new THREE.ExtrudeGeometry(sh,{depth:.5,bevelEnabled:false});mesh(ge,GE,0,6.2,-3.55,1,1,1,h);mesh(ge,AU,0,6.2,-3.69,1,1,.25,h);mesh(ge,IN,0,6.2,-3.05,.92,.92,.2,h);
    const sg=grp(2.42+Math.sin(a)*.22,6.2+rise/2+Math.cos(a)*.22,-.15,h);sg.rotation.z=-a;[-1.7,1.7].forEach(z=>{box(2.6,.1,3,METALL,0,0,z,sg);box(2.4,.12,2.8,0x1a3050,0,.04,z,sg);for(let k=0;k<6;k++)box(2.3,.04,.05,0xc87a3a,0,.11,z-1.2+k*.48,sg);box(.08,.08,2.8,0xc87a3a,-1.15,.12,z,sg)});
    box(.6,1.4,.6,0x9a5a4a,-1.6,8.4,-1.6,h)})();
  /* Dreifachfenster an den Seiten (drei Glasscheiben im Rahmen) */
  [[4.92,1.6,-1.2],[4.92,4.6,-1.2],[-4.92,1.6,-1.2],[-4.92,4.6,.8]].forEach(p=>{const s=Math.sign(p[0]);box(.12,1.5,1.7,WEISS,p[0],p[1],p[2],h);[-.04,0,.04].forEach(d=>glas(.02,1.3,1.5,p[0]+s*(.07+d),p[1],p[2],h));box(.3,.08,1.8,WEISS,p[0]+s*.12,p[1]-.8,p[2],h);box(.04,1.3,1.5,0xcfeaf5,p[0]-s*.77,p[1],p[2],h)});
  /* unten: Küche und Esstisch mit Familie, LED-Lampe */
  box(3,.9,.6,WEISS,-2.4,.67,-2.55,h);box(3.1,.06,.66,0x4a5a6a,-2.4,1.15,-2.55,h);box(.9,2.2,.66,0xe8eaec,-.4,1.32,-2.55,h);box(.6,.5,.04,DUNKEL,-2.6,1.7,-2.88,h);
  tischL(h,-1.2,.8,1.8,1.1,0xd8b080);[[-1.2,-.15,0],[-1.2,1.75,Math.PI],[-2.35,.8,Math.PI/2]].forEach((q,i)=>{box(.5,.5,.5,0xb88a5a,q[0],.47,q[1],h);const m=mfig(q[0],q[1],q[2],{j:[0x4caf6a,0x9b6fd0,0xffd45e][i],h:0x3a3a4a,hr:[0x6b4626,0xe8c24a,0x2a1d14][i],st:i===2?'zoepfe':'kurz',lang:i===1,s:i===2?1:1.3,sitzt:1,y:.22,arme:.5,haut:ZU_HAUT[[1,3,1][i]]},h);if(i===0){zuHand(m,'becher',0xe0605a);armSchwung(m,'ar',.9,.45,1.1,0)}});
  cyl(.02,.3,DUNKEL,-1.2,2.75,.8,h);const lu=new THREE.Mesh(gCyl,new THREE.MeshBasicMaterial({color:0xfff6d0}));lu.scale.set(.4,.06,.4);lu.position.set(-1.2,2.58,.8);h.add(lu);
  /* oben: Kinderzimmer, Kind schaltet das Licht an und aus */
  box(2,.5,1.1,0x3b8fc4,-3.1,3.5,-2.2,h);box(.5,.3,1,WEISS,-3.85,3.85,-2.2,h);box(1.4,.08,.7,0xd8b080,0,4.0,-2.5,h);[[-.6,-2.8],[.6,-2.8],[-.6,-2.2],[.6,-2.2]].forEach(p=>box(.06,.78,.06,0x6a4220,p[0],3.6,p[1],h));
  box(.06,.2,.14,WEISS,-4.12,4.5,1.5,h);box(.35,1.6,1.2,0xd8b080,-3.95,4.05,-.6,h);for(let i=0;i<8;i++)box(.2,.32,.1,[0xd8302a,0x3b8fc4,0xf2c030,0x4caf6a][i%4],-3.85,3.6+Math.floor(i/4)*.55,-1+(i%4)*.25,h);
  box(1.6,.45,.7,0x3b8fc4,.9,.45,-2.5,h);box(1.6,.5,.2,0x3b8fc4,.9,.85,-2.8,h);cyl(.2,.4,0xb8642e,1.9,.42,-2.6,h);sph(.35,0x4a9a3a,1.9,.9,-2.6,h);
  const ku=mfig(-3.5,1.5,-Math.PI/2,{j:0xe0605a,h:0x2a3a5a,hr:0xb5651d,st:'pferd',s:1,y:3.25,haut:ZU_HAUT[2]},h);
  cyl(.02,.5,DUNKEL,-1.6,5.95,0,h);const lo=new THREE.Mesh(gCyl,new THREE.MeshBasicMaterial({color:0xfff6d0}));lo.scale.set(.4,.06,.4);lo.position.set(-1.6,5.68,0);lo.userData.keep=1;h.add(lo);
  bewegt(ku.ar,t=>{const ph=(t%4)/4,a=ph<.2?Math.sin(ph/.2*Math.PI):0;ku.ar.rotation.x=-(.2+a*2.1);lo.material.color.setHex(Math.floor((t-.4)/4)%2===0?0xfff6d0:0x6a6a5a)});
  /* Wärmepumpe draußen, Ventilator dreht; Rohre ins Haus */
  (function(){const w=grp(6.4,0,-2.6,g);box(1.3,1.1,.7,0xe8eaec,0,.7,0,w,true);box(1.4,.15,.8,0x9aa4ae,0,.08,0,w);const ri=new THREE.Mesh(new THREE.TorusGeometry(.38,.04,5,16),mat(DUNKEL));ri.position.set(-.1,.72,.36);w.add(ri);
    const f=grp(-.1,.72,.37,w);for(let k=0;k<3;k++){const b=box(.12,.36,.02,0x7a8a9a,0,.18,0,grp(0,0,0,f));b.parent.rotation.z=k*2.094}bewegt(f,t=>{f.rotation.z=t*7});box(.3,.5,.05,0x4a5a6a,.45,.75,.36,w);
    [.2,.45].forEach((y,i)=>zuStab(g,[5.75,y+.3,-2.6-i*.25],[4.9,y+.3,-2.6-i*.25],.06,i?0x3b8fc4:0xe0605a));R.kasten(6.4,-2.6,1.4,.8)})();
  /* Besucher schauen von außen hinein */
  (function(){const m=rfig(R,-6.2,2.2,Math.atan2(6.2,-5.6),{j:0x2fb5a8,h:0x3a3a4a,hr:0x8a6a4a,lang:1,s:1.3,haut:ZU_HAUT[4]});armSchwung(m,'ar',1.7,.2,1,0);
    rfig(R,-7.2,3.4,Math.atan2(7.2,-6.8),{j:0xf59e3f,h:0x3a3a4a,hr:0xe8c24a,st:'cap',s:1,haut:ZU_HAUT[3]});rfig(R,5.8,2.6,Math.atan2(-5.8,-6),{j:0x3b6fc4,h:0x4a4a5a,hr:0x9a9a9a,s:1.35,ruck:0xb83a2e,haut:ZU_HAUT[0]})})();
  /* Hindernisse: Wände und Möbel; vorn ist das Haus offen */
  R.linie(-4.95,-7.05,4.95,-7.05,.35);[-1,1].forEach(s=>R.linie(s*4.85,-7,s*4.85,-.1,.35));R.kasten(-2.4,-5.95,3,.7);R.kasten(-.4,-5.95,.9,.7);R.k(-1.2,-2.6,1.1);R.kasten(2.9,-3,1.8,4.8);
  {const w=R.P(5.6,-.6);regentonne(w[0],w[1]);cyl(.05,5.6,METALL,4.95,3,-.6,g)}
  /* Fahrradunterstand mit Gründach */
  (function(){const u=grp(-7.4,0,-2.6,g);[[-.9,-1.5],[.9,-1.5],[-.9,1.5],[.9,1.5]].forEach(p=>cyl(.07,2.2,HOLZD,p[0],1.1,p[1],u));box(2.2,.15,3.5,HOLZ,0,2.25,0,u);box(2.1,.15,3.4,0x6a9a4a,0,2.38,0,u);for(let i=0;i<8;i++)sph(.14,BLF[i%6],-.7+(i%2)*1.4,2.5,-1.3+Math.floor(i/2)*.85,u);
    [-.7,.7].forEach((z,i)=>{const r=fahrrad(u,i?0x4caf6a:0xe0605a,1);r.position.set(0,0,z);r.rotation.y=Math.PI/2*0});R.kasten(-7.4,-2.6,2.2,3.4)})();
  /* Hochbeet und Apfelbaum im Garten */
  box(2.4,.7,1,HOLZ,7.6,.35,2.6,g,true);for(let k=0;k<5;k++){R.i('sph',6.7+k*.45,.85,2.6,.22,.2,.22,k%2?0x4a9a3a:0x6ab84a);if(k%2)R.i('sph',6.7+k*.45,1.0,2.5,.08,.08,.08,0xd8302a)}R.kasten(7.6,2.6,2.4,1);
  zuRasen(R,-5.4,7.8,2.4);zuRasen(R,5.6,7.6,2.4);
  {const w=R.P(8.2,-6.4);apfelbaum(w[0],w[1],.8,0xd8302a)}
  [[-8.6,-5],[8.6,-5.6],[-9.4,2],[9.2,3.4]].forEach(p=>{const w=R.P(p[0],p[1]);busch(w[0],w[1],.85)});solarlaterne(...R.P(-7,4.6));
  for(let i=0;i<16;i++){const x=-4.6+i*.62;if(Math.abs(x)<1.6)continue;R.i('sph',x,.25,.5,.26,.24,.26,0x4a9a3a);if(i%2)R.i('blm',x,.48,.5,.15,.12,.15,BLF[i%6])}
  for(let i=0;i<12;i++){const a=i*.5+3.6,x=Math.cos(a)*10.2,z=Math.sin(a)*10.2;if(z>4&&Math.abs(x)<3.5)continue;R.i('blm',x,.42,z,.15,.12,.15,BLF[i%6]);R.i('con',x-.3,.35,z,.1,.7,.1,0x4aa040)}}

function etappeZukunft(){ortSiedlung();ortHolzbau();ortLabor();ortHeizwerk();ortTankstelle();ortZeche();ortSparhaus()}
/*@@TEILE-ENDE@@*/
/* ==================== Etappe 4: Landschaft je Gebiet, Kleinteile, Rand ==================== */
const SGX0=-190,SGZ0=-258,SGW=191,SGH=206,SG=new Uint8Array(SGW*SGH);
function sgMark(x,z,r){const i0=Math.max(0,Math.floor((x-r-SGX0)/2)),i1=Math.min(SGW-1,Math.ceil((x+r-SGX0)/2)),j0=Math.max(0,Math.floor((z-r-SGZ0)/2)),j1=Math.min(SGH-1,Math.ceil((z+r-SGZ0)/2));for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const cx=i*2+SGX0,cz=j*2+SGZ0;if((cx-x)*(cx-x)+(cz-z)*(cz-z)<=r*r)SG[j*SGW+i]=1}}
function sgFrei(x,z){const i=Math.round((x-SGX0)/2),j=Math.round((z-SGZ0)/2);return i>=0&&i<SGW&&j>=0&&j<SGH&&!SG[j*SGW+i]}
const TH={};function thFrei(x,z,d){const i=Math.floor(x/8),j=Math.floor(z/8);for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++){const l=TH[(i+a)+'|'+(j+c)];if(l)for(let k=0;k<l.length;k++){const q=l[k];if((q[0]-x)*(q[0]-x)+(q[1]-z)*(q[1]-z)<d*d)return false}}return true}
function thSet(x,z){const k=Math.floor(x/8)+'|'+Math.floor(z/8);(TH[k]=TH[k]||[]).push([x,z])}
function waldBaum(x,z,art,s,kreise){const alt=KREISE;KREISE=kreise!==false;baum(x,z,art,s);KREISE=alt;thSet(x,z)}
function sgFrei2(x,z){return EXTRAZONEN.every(e=>Math.hypot(x-e.x,z-e.z)>e.r+2)}
/* Bäume je Gebiet */
function gebBaum(x,z,geb,s){if(geb==='Natur'||geb==='Ankunft'){if(nr()<.35){apfelbaum(x,z,s*.9,nr()<.3?0xf2c230:0xd8302a);thSet(x,z)}else waldBaum(x,z,[0,0,5,1][Math.floor(nr()*4)],s)}
  else if(geb==='Wasser'){if(nr()<.45){weide(x,z,s);thSet(x,z)}else waldBaum(x,z,[3,3,1,0][Math.floor(nr()*4)],s)}
  else if(geb==='Zukunft')waldBaum(x,z,[2,2,0,1,5][Math.floor(nr()*5)],s);
  else waldBaum(x,z,[0,1,5,3][Math.floor(nr()*4)],s)}
/* Wohnhaus mit Solardach oder Gründach, Garten mit Hecke */
const HAUSF=[[0xb8442e,0xf4ead2],[0x5a5e66,0xf2e2c0],[0x3a6a8a,0xf6eee0],[0x8a5a3a,0xe8d8c0],[0x4a6a5a,0xf2f0e6]];
function landHaus(x,z,k){const r=zumWeg(x,z),C=HAUSF[k%5];solarHaus(scene,x,z,5.2,4.2,3.2,{rot:r,dach:C[0],wand:C[1],pv:k%3!==2,gruen:k%3===2,kamin:k%4===1});sperrKasten(x,z,5.6,4.6,r);
  const s=Math.sin(r),c=Math.cos(r);for(let i=0;i<6;i++)blumeI(x+s*2.9+c*(i-2.5)*.8,z+c*2.9-s*(i-2.5)*.8,(k+i)%6);
  if(k%2)kleinwindrad(scene,x-c*4.2+s*1,z+s*4.2+c*1,4.2,k);else{const t=grp(x-c*3.6,0,z+s*3.6);cyl(.45,1,0x3a6a4a,0,.5,0,t,true);kreis(x-c*3.6,z+s*3.6,.5)}}
function insektenhotel(x,z,rot){const g=grp(x,0,z);g.rotation.y=rot||0;[-.7,.7].forEach(s=>box(.12,1.8,.12,HOLZD,s,.9,0,g));box(1.6,1.3,.5,HOLZ,0,1.4,0,g,true);const d=box(1.9,.1,.8,0x7a5230,0,2.15,0,g);
  for(let i=0;i<3;i++)for(let j=0;j<3;j++)box(.42,.36,.04,[0xa8743f,0xd8c8a0,0x8a6a4a,0xc8a070][(i+j)%4],-.5+i*.5,1.0+j*.4,.26,g);kreis(x,z,.8)}
function regentonne(x,z){cyl(.5,1.1,0x3a6a4a,x,.55,z,scene,true);cyl(.52,.08,0x2a4a3a,x,1.1,z,scene);kreis(x,z,.55)}
const BACHTEICHE=[];
function fuellen(){
  let ns=10122026;const nr=()=>{ns=(ns*16807)%2147483647;return(ns-1)/2147483646};
  const belegt=[],zaehl={},ORTE2=EXTRAZONEN.concat([{x:0,z:132,r:24},{x:0,z:TORZ,r:12},{x:SEE.x,z:SEE.z,r:SEE.rx+2},{x:TEICH.x,z:TEICH.z,r:TEICH.rx+2}],BACHTEICHE);
  const platz=(x,z,r)=>z>TORZ+5+r*.5&&z<GRENZE.z1-3-r*.5&&x>GRENZE.x0+4+r&&x<GRENZE.x1-4-r&&wegAbstand(x,z)>r+.8&&!imSee(x,z,r+1.5)&&!ORTE2.some(e=>Math.hypot(e.x-x,e.z-z)<e.r+r*.8)&&!belegt.some(b=>Math.hypot(b[0]-x,b[1]-z)<b[2]+r*.9)&&
    !BACHS.some(s=>s.some(q=>Math.hypot(q[0]-x,q[1]-z)<r+2.4))&&!colliders.some(c=>Math.hypot(c.x-x,c.z-z)<c.r+r*.75)&&!sperrKaesten.some(k=>Math.hypot(k.x-x,k.z-z)<Math.hypot(k.hb,k.ht)+r*.8)&&!sperrLinien.some(q=>{const vx=q.x2-q.x1,vz=q.z2-q.z1,l=vx*vx+vz*vz||1;let t=((x-q.x1)*vx+(z-q.z1)*vz)/l;t=t<0?0:t>1?1:t;return Math.hypot(x-q.x1-vx*t,z-q.z1-vz*t)<r*.8});
  const streu=(x,z,r,n,fn)=>{for(let i=0;i<n;i++){const a=nr()*6.283,q=Math.sqrt(nr())*r;fn(x+Math.cos(a)*q,z+Math.sin(a)*q,i)}};
  const steh=(fn,x,z,rot,sk,r)=>{const t=fn(scene);t.position.set(x,0,z);t.rotation.y=rot;t.scale.setScalar(sk);lebendig.push({o:t,ph:nr()*6});kreis(x,z,r)};
  const ALLE='AKWSNZ';
  const T=[
   /* Name, Radius, Mindestabstand gleicher Art, Gebiete (A Ankunft, K Kreislauf, W Wasser, S Wind und Sonne, N Natur, Z Zukunft), Bauplan */
   ['teich',6.4,110,'NSZK',(x,z)=>{teichBau(x,z,3.9,WASSER);schilfAm(x,z,3.9,0,6.28,9);seerose(x+1,z-.6,1,true);seerose(x-1.4,z+.8,.8,false);for(let i=0;i<2;i++)streif(ente,pendel(spl([[x-1.5,z-1.1],[x+1.1,z-1.5],[x+1.5,z+.8],[x-.8,z+1.5]],1.2),.2),.7,i*5,1.2);froschAuf(x+3.6,.05,z+2,.8)}],
   ['haus',6.8,38,'AZK',(x,z,k)=>landHaus(x,z,k)],
   ['garten',5.2,40,'ANZ',(x,z,k)=>{const r=zumWeg(x,z),c=Math.cos(r),s=Math.sin(r),L=(a,b)=>[x+a*c+b*s,z-a*s+b*c];
     for(let i=0;i<=12;i++){[[-3.2+i*.53,-2.2],[-3.2+i*.53,2.2]].forEach(p=>{if(Math.abs(p[0])<.6&&p[1]>0)return;const q=L(p[0],p[1]);inst('box',q[0],.45,q[1],.1,.9,.1,0xc8a070,r)})}for(let i=0;i<=8;i++)[-3.2,3.2].forEach(a=>{const q=L(a,-2.2+i*.55);inst('box',q[0],.45,q[1],.1,.9,.1,0xc8a070,r)});
     for(let i=0;i<3;i++)for(let j=0;j<6;j++){const q=L(-2.5+j*1,-1.3+i*1.1);if(k%3===0)kohl(q[0],q[1],.8);else if(k%3===1){inst('sph',q[0],.25,q[1],.35,.3,.35,0x5aa04a);inst('blm',q[0],.45,q[1],.12,.12,.12,0xe0304a)}else sonnenblume(q[0],q[1],1.8+nr()*.8)}sperrKasten(x,z,6.6,4.6,r)}],
   ['apfel',3.4,20,'ANS',(x,z)=>{apfelbaum(x,z,.9+nr()*.3,nr()<.25?0xf2c230:0xd8302a);thSet(x,z);streu(x,z,3,5,(a,b)=>inst('sph',a,.12,b,.14,.14,.14,0xd8302a))}],
   ['hain',7.2,24,ALLE,(x,z)=>{const n=3+Math.floor(nr()*3),g=gebAn(x,z);for(let i=0;i<n;i++){const a=i*2.3+nr(),q=i?3.6+nr()*2:0;gebBaum(x+Math.cos(a)*q,z+Math.sin(a)*q,g,.8+nr()*.45)}streu(x,z,5.5,10,(a,b)=>{if(nr()<.5)busch(a,b,.7+nr()*.4);else blumeI(a,b)})}],
   ['feld',8.4,30,'SKW',(x,z,k)=>{const r=zumWeg(x,z),c=Math.cos(r),s=Math.sin(r),L=(a,b)=>[x+a*c+b*s,z-a*s+b*c],art=k%3;for(let i=0;i<6;i++){const q=L(0,-4+i*1.6);inst('box',q[0],.12,q[1],12,.24,1,0x8a6a3a,r);for(let j=0;j<11;j++){const p=L(-5.5+j*1.1,-4+i*1.6);if(art===0){inst('box',p[0],.55,p[1],1,.9,.6,0x8ab83a,r);inst('blm',p[0],1.05,p[1],.45,.18,.3,0xf2d830,r)}else if(art===1)inst('box',p[0],.6,p[1],1,1,.6,0xe8c850,r);else{inst('sph',p[0],.3,p[1],.4,.32,.4,0x5a9a3a);if(j%3===0)inst('blm',p[0],.55,p[1],.1,.1,.1,0xf2f0e6)}}}sperrKasten(x,z,12,9.6,r)}],
   ['bluehstreifen',6,26,ALLE,(x,z,k)=>{const r=nr()*3,c=Math.cos(r),s=Math.sin(r);for(let i=0;i<40;i++){const a=(nr()-.5)*11,b=(nr()-.5)*2.4;const px=x+a*c+b*s,pz=z-a*s+b*c;if(i%5)blumeI(px,pz,(k+i)%6);else gras(px,pz,.7)}}],
   ['hecke',5.4,30,'ASNZK',(x,z,k)=>{const r=nr()*3,c=Math.cos(r),s=Math.sin(r);for(let i=0;i<5;i++){const a=-4+i*2;inst('sph',x+a*c,.9,z-a*s,1.2,1.0,.9,[0x3f8a3a,0x2f7a34,0x4a8a3a][i%3]);if(i%2)inst('blm',x+a*c,1.75,z-a*s,.22,.2,.22,[0xffffff,0xf47ab0][k%2])}sperrLinie(x-4*c,z+4*s,x+4*c,z-4*s,.9)}],
   ['heu',3.6,60,'SK',(x,z)=>{const r=nr()*3;ballen(x,z,r);ballen(x+2.2*Math.cos(r+1.6),z-2.2*Math.sin(r+1.6),r)}],
   ['insekten',2.4,70,ALLE,(x,z)=>{insektenhotel(x,z,zumWeg(x,z));streu(x,z,2.2,10,(a,b,i)=>blumeI(a,b,i%6))}],
   ['kleinwind',2.4,90,'SZK',(x,z,k)=>{kleinwindrad(scene,x,z,4.5+nr()*1.5,k);kreis(x,z,.3);streu(x,z,2,6,(a,b)=>gras(a,b,.6))}],
   ['kuehe',6,110,'KS',(x,z)=>{gehegeL({x,z,gap:nr()*6},5.2,0x7fb860,3);for(let i=0;i<2;i++)steh(p=>kuhM(p),x+(i?1.8:-1.6),z+(i?-1:1),nr()*6,1,1.3)}],
   ['findling',3.6,60,'WN',(x,z)=>{fels(x,z,1.9+nr()*.8);fels(x+2.6,z+1.2,1.1);streu(x,z,3.6,6,(a,b)=>farn(a,b,1.1));streu(x,z,3,4,(a,b)=>moos(a,b,1))}],
   ['weiden',5,34,'W',(x,z)=>{weide(x,z,.9+nr()*.3);thSet(x,z);streu(x,z,4,8,(a,b)=>{inst('con',a,.7,b,.08,1.4,.08,0x6a9a4a);inst('cyl',a,1.45,b,.07,.3,.07,0x7a5a3a)})}],
   ['schilf',3,26,'W',(x,z)=>{streu(x,z,2.6,16,(a,b)=>{const h=1.4+nr()*1;inst('con',a,h/2,b,.07,h,.07,0x6a9a4a);if(nr()<.5)inst('cyl',a,h+.1,b,.07,.35,.07,0x7a5a3a)})}],
   ['rast',3.4,80,ALLE,(x,z)=>{tisch(x,z,0);bankW(x,z+1.7,Math.PI);bankW(x,z-1.7,0);solarlaterne(x+2.8,z)}],
   ['vogelhaus',2.2,75,ALLE,(x,z)=>{nistkasten(x,z,2.6,nr()*6);sitz(x+.25,3.05,z,1,Math.floor(nr()*6),1.2);streu(x,z,2,8,(a,b,i)=>blumeI(a,b,i%6))}],
   ['wiese',4,20,ALLE,(x,z,k)=>{const f=k%6;streu(x,z,4,30,(a,b,i)=>{if(i%4)blumeI(a,b,i%7?f:3);else gras(a,b,.6)})}],
   ['busch',2.4,13,ALLE,(x,z)=>{busch(x,z,.9+nr()*.5,[0x3f8a3a,0x2f7a34,0x4a8a3a][Math.floor(nr()*3)]);streu(x,z,2.2,6,(a,b)=>gras(a,b,.5+nr()*.5))}]];
  const KURZ={Ankunft:'A',Kreislauf:'K',Wasser:'W',Wind:'S',Natur:'N',Zukunft:'Z'};
  let k=0;
  for(const[name,r,ab,gb,fn] of T){zaehl[name]=[];const off=nr()*5;for(let z=TORZ+6+off;z<GRENZE.z1;z+=5)for(let x=GRENZE.x0+4+off;x<GRENZE.x1;x+=5){const xx=x+(nr()-.5)*3.6,zz=z+(nr()-.5)*3.6;if(gb.indexOf(KURZ[gebAn(xx,zz)])<0||zaehl[name].some(q=>Math.hypot(q[0]-xx,q[1]-zz)<ab)||!platz(xx,zz,r))continue;fn(xx,zz,k++);belegt.push([xx,zz,r]);zaehl[name].push([xx,zz]);sgMark(xx,zz,r)}}
  window.__fuellen=Object.fromEntries(Object.entries(zaehl).map(e=>[e[0],e[1].length]));
  /* Blumen und Gras an den Wegrändern */
  NETZ.forEach((q,w)=>{for(let i=3;i<q.s.length-3;i+=4){const a=q.s[i-1],b=q.s[i+1],p=q.s[i],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,sd=(i/4+w)%2?1:-1,x=p[0]-(b[1]-a[1])/l*sd*(q.w/2+1),z=p[1]+(b[0]-a[0])/l*sd*(q.w/2+1);
    if(z<TORZ+4||wegAbstand(x,z)<.4||imSee(x,z,1)||ORTE2.some(e=>Math.hypot(e.x-x,e.z-z)<e.r))continue;for(let j=0;j<3;j++){const a2=x+(nr()-.5)*1.3,b2=z+(nr()-.5)*1.3;if(j)blumeI(a2,b2,(w+Math.floor(i/24))%6);else gras(a2,b2,.5)}}});
}
/* Strommast (Kulisse, ohne Hindernis) */
function strommast(x,z,h){inst('box',x,h/2,z,.5,h,.5,0x8a9098);inst('box',x,h*.82,z,7,.3,.3,0x8a9098);inst('box',x,h*.62,z,5,.3,.3,0x8a9098);inst('con',x,h+1.4,z,.6,2.8,.6,0x8a9098)}
function etappe4(){
  /* ---- Sperr-Raster: Wege, Orte, Eingang, Festplatz, Wasser ---- */
  WEGE.forEach(s=>s.forEach(q=>sgMark(q[0],q[1],4.4)));EXTRAZONEN.forEach(e=>sgMark(e.x,e.z,e.r+3));sgMark(0,130,24);sgMark(0,144,18);sgMark(FEST.x,FEST.z,28);for(let z=TORZ-30;z<TORZ+12;z+=2)sgMark(0,z,6);
  WL.forEach((q,k)=>BACHS[k].forEach(p=>sgMark(p[0],p[1],q.w/2+3.2)));[SEE,TEICH].forEach(E=>{for(let a=0;a<6.283;a+=.1)for(let f=0;f<1;f+=.15)sgMark(E.x+Math.cos(a)*E.rx*f,E.z+Math.sin(a)*E.rz*f,E.rx*.25+3)});
  /* ---- Ufer: Steine, Farn, Blumen; Fische schwimmen ---- */
  BACHS.forEach((s,k)=>{const w=WL[k].w;s.forEach((q,i)=>{if(i%2||i<2)return;const a=s[Math.max(0,i-1)],c=s[Math.min(s.length-1,i+1)],tx=c[0]-a[0],tz=c[1]-a[1],l=Math.hypot(tx,tz)||1,nx=-tz/l,nz=tx/l;[-1,1].forEach(sg=>{const x=q[0]+nx*sg*(w/2+1.1),z=q[1]+nz*sg*(w/2+1.1);if(wegAbstand(x,z)<1.5||EXTRAZONEN.some(e=>Math.hypot(x-e.x,z-e.z)<e.r+1))return;if(nr()<.55)inst('sph',x,.18,z,.4+nr()*.3,.25,.35,0x9aa0a6);if(nr()<.35)farn(q[0]+nx*sg*(w/2+1.8),q[1]+nz*sg*(w/2+1.8),1.1);if(nr()<.3){const h=1.4+nr();inst('con',x,h/2,z,.07,h,.07,0x6a9a4a)}})});
    const B=pendel(s.filter(q=>Math.abs(q[0])<182&&q[1]<148),w>6?1.6:.5);for(let i=0;i<(w>6?7:4);i++){const f=fischK(scene,[0x8aa0a8,0x7a9a8a,0xe8862a][i%3]);f.scale.setScalar(w>6?.5:.36);fahren(f,B,.8+i*.1,i*B.L/7)}
    libelle(s[Math.floor(s.length/3)][0],s[Math.floor(s.length/3)][1],3,1.3,k+1,0x2a9ad8)});
  /* Enten auf dem Fluss und im Teich, Seerosen, Schilf */
  (function(){const s=BACHS[0].filter(q=>q[1]>-60&&q[1]<140);for(let i=0;i<4;i++)streif(ente,pendel(s,i%2?2:-2),.7,i*9,1.3)})();
  for(let i=0;i<2;i++)streif(ente,bahn(Array.from({length:24},(_,j)=>{const a=j/24*6.283;return[TEICH.x+Math.cos(a)*TEICH.rx*(.45+i*.2),TEICH.z+Math.sin(a)*TEICH.rz*(.45+i*.2)]})),.7,i*6,1.2);
  for(let i=0;i<8;i++){const a=nr()*6.283,q=.5+nr()*.35;seerose(TEICH.x+Math.cos(a)*TEICH.rx*q,TEICH.z+Math.sin(a)*TEICH.rz*q,.9,i%3===0)}
  for(let i=0;i<30;i++){const a=nr()*6.283,x=TEICH.x+Math.cos(a)*(TEICH.rx+2.2),z=TEICH.z+Math.sin(a)*(TEICH.rz+2.2);if(wegAbstand(x,z)<1.5)continue;const h=1.4+nr();inst('con',x,h/2,z,.07,h,.07,0x6a9a4a);if(nr()<.5)inst('cyl',x,h+.1,z,.07,.35,.07,0x7a5a3a)}
  /* ---- Kleinteile an Haupt- und Rundwegen: Bänke, Solarlaternen, Nistkästen, Kübel, Fahrradbügel ---- */
  (function(){const nahe=(x,z)=>EXTRAZONEN.some(e=>Math.hypot(x-e.x,z-e.z)<e.r+3)||Math.hypot(x,z-132)<24;let n=0;
    NETZ.slice(0,1+RINGE.length).forEach((q,w)=>{for(let i=8;i<q.s.length-8;i+=(w?17:12)){const a=q.s[i-2],b=q.s[i+2],p=q.s[i],tx=b[0]-a[0],tz=b[1]-a[1],l=Math.hypot(tx,tz)||1,sd=n%2?1:-1,x=p[0]-tz/l*sd*(q.w/2+1.6),z=p[1]+tx/l*sd*(q.w/2+1.6);n++;
      if(z<TORZ+5||nahe(x,z)||wegAbstand(x,z)<1||imSee(x,z,2)||!sgFrei2(x,z)||colliders.some(c=>Math.hypot(c.x-x,c.z-z)<c.r+1))continue;const rot=Math.atan2(-tz,tx),f=n%8;
      if(f===0||f===4)bankW(x,z,rot+(sd>0?Math.PI:0));else if(f===1||f===5)solarlaterne(x,z);else if(f===2)nistkasten(x,z,2.6,rot);else if(f===3)kuebel(x,z);else if(f===6)regentonne(x,z);else{busch(x,z,.9);blumeI(x+.9,z+.4,2)}}})})();
  /* ---- Gruppen zwischen den Orten ---- */
  fuellen();
  /* ---- einzelne Bäume in den Lücken, je Gebiet anders ---- */
  let n=0,t=0;while(n<160&&t++<16000){const x=GRENZE.x0+8+nr()*(GRENZE.x1-GRENZE.x0-16),z=TORZ+6+nr()*(GRENZE.z1-TORZ-18);if(!sgFrei(x,z)||wegAbstand(x,z)<3.5||imSee(x,z,4)||!thFrei(x,z,9))continue;gebBaum(x,z,gebAn(x,z),.85+nr()*.5);n++}
  /* ---- Außenrand: Bäume, dahinter Hügel mit Wald, große Windräder und Strommasten ---- */
  const ART=[0,0,1,2,2,5,3];
  for(let x=-186;x<=186;x+=7+nr()*5){waldBaum(x,GRENZE.z0+3+nr()*5,ART[Math.floor(nr()*7)],1.2+nr()*.4,false)}
  for(let z=-254;z<=146;z+=7+nr()*5){[-1,1].forEach(s=>{const x=s*(186-nr()*5);if(wegAbstand(x,z)>3&&!BACHS.some(b=>b.some(q=>Math.hypot(q[0]-x,q[1]-z)<9)))gebBaum(x,z,z>TORZ?gebAn(x,z):'Zukunft',1.1+nr()*.5)})}
  [[-242,-150,60,14,40],[-248,-40,50,18,46],[-236,70,56,12,40],[-80,214,58,12,30],[90,214,54,14,32],[242,80,58,16,44],[246,-40,52,22,42],[238,-160,60,18,40],[120,-290,70,16,30],[-120,-290,70,14,30],[0,-306,60,18,30]].forEach(h=>{inst('sphT',h[0],-2,h[1],h[2]*.6,h[3],h[4]*.6,0x5f9a46);for(let i=0;i<14;i++){const a=nr()*6.283,q=Math.sqrt(nr())*.8,x=h[0]+Math.cos(a)*q*h[2]*.55,z=h[1]+Math.sin(a)*q*h[4]*.55,y=h[3]*Math.sqrt(Math.max(0,1-q*q))-3,s=1.8+nr()*.8;if(nr()<.5){inst('cyl',x,y+1.2*s,z,.3*s,2.4*s,.3*s,0x5a3a26);inst('con',x,y+4*s,z,2.4*s,5*s,2.4*s,0x2a5e3a)}else{inst('cyl',x,y+1.5*s,z,.4*s,3*s,.4*s,0x6a4a30);inst('sph',x,y+5*s,z,2.8*s,2.2*s,2.8*s,0x3f8a3a)}}});
  /* große Windräder auf den Hügeln am Horizont (Blickfang) */
  [[232,-10,0],[250,-70,1],[236,-128,2],[262,40,3],[-250,-100,4],[-262,10,5],[-70,-300,6],[60,-310,7],[160,-260,8]].forEach(p=>windrad(scene,p[0],p[1],44,Math.atan2(-p[0],-p[1]),.45+p[2]%3*.06,p[2]));
  for(let i=0;i<7;i++)strommast(-300+i*40,250,22);
  /* Kulisse im Norden (hinter dem Tor) */
  t=0;n=0;while(n<60&&t++<6000){const x=GRENZE.x0+8+nr()*(GRENZE.x1-GRENZE.x0-16),z=GRENZE.z0+8+nr()*(TORZ-GRENZE.z0-12);if(!sgFrei(x,z)||!thFrei(x,z,7))continue;waldBaum(x,z,[1,3,0,5][Math.floor(nr()*4)],1,Math.abs(x)<70);n++}
  /* ferne Bäume hinter der Grenze (ohne Hindernis) */
  for(let i=0;i<50;i++){const a=nr()*6.283,rx=210+nr()*30,x=Math.cos(a)*rx,z=-50+Math.sin(a)*rx*1.15;if(Math.abs(x)<192&&z>-260&&z<168)continue;const s=1.6+nr()*.8;if(nr()<.6){inst('cyl',x,1.2*s,z,.3*s,2.4*s,.3*s,0x5a3a26);inst('con',x,4*s,z,2.4*s,5*s,2.4*s,0x2a5e3a)}else{inst('cyl',x,1.5*s,z,.4*s,3*s,.4*s,0x6a4a30);inst('sph',x,5*s,z,2.8*s,2.2*s,2.8*s,0x3f8a3a)}}
  /* ---- Unterwuchs (locker, nur abseits der Wege) ---- */
  const zuf=(fn,anz,geb)=>{let k=0,tt=0;while(k<anz&&tt++<anz*14){const x=GRENZE.x0+6+nr()*(GRENZE.x1-GRENZE.x0-12),z=TORZ+5+nr()*(GRENZE.z1-TORZ-12);if(!sgFrei(x,z)||wegAbstand(x,z)<1.5||imSee(x,z,1.5))continue;if(geb&&geb.indexOf(gebAn(x,z))<0)continue;fn(x,z);k++}};
  zuf((x,z)=>farn(x,z,1+nr()*.5),90,['Wasser','Natur']);zuf((x,z)=>gras(x,z,.6+nr()*.5),460);zuf((x,z)=>blumeI(x,z),380);zuf((x,z)=>busch(x,z,.7+nr()*.4),90)}
/* ==================== Etappe 5: Bewegung, Menschen, Tiere, Finale ==================== */
function wandelt(B,v,ph,o){const w=grp(0,0,0);const m=mfig(0,0,Math.PI/2,Object.assign({s:1.25},o),w);
  vmVerschm(m.bl);m.bl.userData.frei=1;vmVerschm(m.br);m.br.userData.frei=1;vmVerschm(m.g);
  w.userData.anim=t=>{const q=Math.sin(t*6+ph)*.7;m.bl.rotation.x=q;m.br.rotation.x=-q};fahren(w,B,v,ph*B.L/6.3);return w}
function faehrt(B,v,ph,lasten,col,o,inhalt){const w=grp(0,0,0);const r=lasten?lastenrad(w,col,inhalt||'kinder',1):fahrrad(w,col,1);radler(r,o,lasten);fahren(w,B,v,ph*B.L/6.3);return w}
function etappe5(){
  /* ---- Wolken ---- */
  for(let i=0;i<7;i++){const g=grp(0,48+nr()*10,0);for(let k=0;k<2;k++)sph(1,0xffffff,(k-.5)*4+nr()*2,nr()*1.5,(nr()-.5)*4,g,5+nr()*2,2+nr(),3+nr()*2);const x0=nr()*600,z=-240+nr()*400,v=1.2+nr()*1.4;bewegt(g,t=>{g.position.x=((x0+t*v)%600+600)%600-300;g.position.z=z})}
  /* ---- Vögel am Himmel ---- */
  [[-100,80,30,12,0,.3,0],[90,-60,34,13,2,.28,1],[-60,-120,28,11,4,.33,2],[110,60,26,14,1,.35,3],[0,0,40,15,3,.25,4],[-130,-20,24,10,5,.32,0]].forEach(f=>flieger(f[0],f[1],f[2],f[3],f[4],f[5],SV[f[6]][0],SV[f[6]][1]));
  /* ---- Wege für Figuren, Räder und Tiere ---- */
  const NS=NETZ.slice(0,1+RINGE.length).map(q=>q.s.filter(p=>p[1]>TORZ+4&&p[1]<GRENZE.z1-8));
  const hw=z0=>NS[0].filter(q=>q[1]<=z0[0]&&q[1]>=z0[1]),rg=(i,a,b)=>NS[i+1].slice(Math.floor(a*NS[i+1].length),Math.floor(b*NS[i+1].length));
  let k=0;NS.forEach((r,i)=>{if(r.length<8)return;const B=pendel(r,i?1.1:1.3);const anz=i===0?5:(r.length>110?2:1);for(let j=0;j<anz;j++){const o={j:JKF[(k*3+j)%8],h:[0x3a3a4a,0x4a4a5a,0x2a3a5a][k%3],hr:HRF[(k+j*2)%6],st:STF[(k+j)%4],ruck:[0xb83a2e,0x3b6fc4,null,0xe0a030][(k+j)%4],lang:(k+j)%3===0,s:(k+j)%4===1?1.0:1.3};wandelt(B,1.7+((k+j)%3)*.4,j*2.1+i,o);k++}});
  /* Radfahrende und Lastenräder auf den Rundwegen */
  NS.forEach((r,i)=>{if(r.length<30||i%2)return;const B=pendel(r,i?-1.2:-1.6);faehrt(B,4+(i%3),i*.9,i%6===0,[0x3b8fc4,0xe0605a,0x4caf6a,0xf2c030][i%4],{j:JKF[(i+2)%8],h:0x3a3a4a,hr:HRF[i%6],st:STF[i%4]},['kinder','pflanzen','kisten'][i%3])});
  /* Igel Ida läuft auf dem Hauptweg */
  (function(){const E=pendel(hw([130,40]),2.4);const w=grp(0,0,0),q=ida0(w);q.scale.setScalar(2.4);w.userData.anim=t=>{if(q.userData.anim)q.userData.anim(t)};fahren(w,E,1.6,E.L*.35)})();
  /* ---- Tiere streifen umher ---- */
  streif(hundM,pendel(rg(1,0,.6),.8),1.8,3,1);streif(hundM,pendel(rg(4,.2,.7),.8),1.8,9,1);streif(p=>katzeM(p,0xe8862a),pendel(rg(2,.1,.4),.6),1.4,0,1.3);
  streif(haseM,pendel(rg(9,.1,.6),.6),1.8,0,1.3);streif(haseM,pendel(rg(12,0,.6),.6),1.8,8,1.3);streif(igel,pendel(rg(3,0,1),.6),.5,0,1.8);streif(eichM,pendel(rg(6,0,1),1.6),2.2,0,2.2);
  streif(p=>rehM(p,false),pendel(rg(7,.3,.9),.9),1,0,1.05);streif(fuchsM,pendel(rg(17,0,1),.7),1.6,4,1.1);
  /* ---- Schmetterlinge und Bienen ---- */
  [[-60,90,0xf6d030],[50,90,0xf08a2a],[-100,40,0xffffff],[120,80,0xf6d030],[140,-20,0xf08a2a],[100,-120,0xffffff],[-80,-120,0xf6d030],[-130,-40,0xf08a2a],[-20,-60,0xffffff],[60,30,0xf6d030],[30,110,0xf47ab0],[-40,110,0xffffff]].forEach((f,i)=>{falter(f[0],f[1],5,1.5+(i%3)*.4,i*1.7,f[2]);if(i%3===0)falter(f[0]+3,f[1]-2,4,1.9,i+1,0xf47ab0)});
  [[-30,96],[30,96],[-40,120],[40,120],[60,-10],[50,-20]].forEach((p,i)=>biene(p[0],p[1],2.5,1.5,i,i%2===1));
  /* ---- Glühwürmchen am Abend (erscheinen beim Finale) ---- */
  (function(){const N=220,pos=new Float32Array(N*3),bas=[];for(let i=0;i<N;i++){const x=(nr()-.5)*120,z=-246+nr()*80,y=.6+nr()*6;bas.push([x,y,z,nr()*6,.3+nr()*.5]);pos.set([x,y,z],i*3)}
    const c=document.createElement('canvas');c.width=c.height=32;const cx=c.getContext('2d'),gr=cx.createRadialGradient(16,16,0,16,16,16);gr.addColorStop(0,'rgba(255,255,220,1)');gr.addColorStop(.4,'rgba(230,255,170,.7)');gr.addColorStop(1,'rgba(230,255,170,0)');cx.fillStyle=gr;cx.fillRect(0,0,32,32);
    const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));const pm=new THREE.PointsMaterial({color:0xf0ffd0,size:1.6,map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:0}),pt=new THREE.Points(geo,pm);pt.frustumCulled=false;pt.visible=false;scene.add(pt);
    lebendig.push({o:{userData:{anim:t=>{const a=(typeof abend==='number')?abend:0;pt.visible=a>.05;if(!pt.visible)return;pm.opacity=Math.min(1,a)*(.75+Math.sin(t*3)*.25);for(let i=0;i<N;i++){const b=bas[i];pos[i*3]=b[0]+Math.sin(t*b[4]+b[3])*2.5;pos[i*3+1]=b[1]+Math.sin(t*b[4]*1.7+b[3])*.8;pos[i*3+2]=b[2]+Math.cos(t*b[4]+b[3])*2.5}geo.attributes.position.needsUpdate=true}}},ph:0})})();
}
/* Parade beim Finale: Igel Ida, Menschen, Lastenräder, Tiere */
function paradeBauen(){const I=p=>{const g=ida0(p);g.scale.setScalar(2.6);return g},F=o=>p=>{const w=grp(0,0,0,p);mfig(0,0,Math.PI/2,o,w);return w},L=(c,inh)=>p=>{const w=grp(0,0,0,p);const r=lastenrad(w,c,inh,1);radler(r,{j:0x4caf6a,h:0x3a3a4a,hr:0x6b4626},true);return w};
  const liste=[[I,1],[L(0x3b8fc4,'kinder'),1],[F({j:0xe0605a,h:0x3a3a4a,hr:0xe8c24a,st:'zoepfe',s:1.05}),1],[F({j:0x4caf6a,h:0x3a3a4a,hr:0x2a1d14,s:1.3}),1],[hundM,1],[L(0xf2c030,'pflanzen'),1],
    [F({j:0x9b6fd0,h:0x3a3a4a,hr:0xb5651d,lang:1,s:1.3}),1],[p=>kuhM(p),.9],[F({j:0x2fb5a8,h:0x3a3a4a,hr:0x6b4626,st:'cap',s:1.0}),1],[L(0xe0605a,'kisten'),1],[igel,1.8]];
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
  S1=new THREE.SphereGeometry(1,5,4),S2=new THREE.SphereGeometry(1,7,5),C1=new THREE.CylinderGeometry(1,1,1,5),K1=new THREE.ConeGeometry(1,1,5);
  scene.traverse(o=>{if(!o.isMesh||o.isInstancedMesh)return;const g=o.geometry;if(g!==gSph&&g!==gCyl&&g!==gCone)return;o.getWorldScale(v);
    if(g===gSph){const m=Math.max(v.x,v.y,v.z);if(m<.16)o.geometry=S1;else if(m<.36)o.geometry=S2}
    else{const m=Math.max(v.x,v.z);if(m<.2)o.geometry=g===gCyl?C1:K1}});
  if(location.search.indexOf('pruefung')>=0){const T={},tr=g=>(g.index?g.index.count:g.attributes.position.count)/3;scene.traverse(o=>{if(!o.isMesh||o.isInstancedMesh)return;const g=o.geometry;let k=g===gSph?'sph':g===S1?'sph1':g===S2?'sph2':g===gCyl?'cyl':g===C1?'cyl1':g===gCone?'cone':g===K1?'cone1':g===gBox?'box':(g.type||'x');T[k]=T[k]||[0,0];T[k][0]++;T[k][1]+=tr(g)});let pn=0,pt=0,PT={};scene.traverse(o=>{if(o.userData&&o.userData.person){pn++;o.traverse(c=>{if(c.isMesh&&!c.isInstancedMesh){const g=c.geometry,k=g===gSph?'sph':g===S1?'sph1':g===S2?'sph2':g===gCyl?'cyl':g===C1?'cyl1':g===gCone?'cone':g===K1?'cone1':g===gBox?'box':(g.type||'x');PT[k]=PT[k]||[0,0];PT[k][0]++;PT[k][1]+=tr(g);pt+=tr(g)}})}});T.personen=[pn,pt];T.PT=PT;window.__geoStat=T}}
function weltBauen(){
{const H=NETZ[0].s;wegX=z=>{if(z>=H[0][1])return H[0][0];for(let i=1;i<H.length;i++){const a=H[i-1],b=H[i];if(z<=a[1]&&z>=b[1])return a[0]+(b[0]-a[0])*((a[1]-z)/((a[1]-b[1])||1))}return 0}}
/* Leistung: gröbere Grundformen (Kugel 9x6, Zylinder 8, Kegel 7) für alle Teile dieser Welt */
gSph.copy(new THREE.SphereGeometry(1,9,6));gCyl.copy(new THREE.CylinderGeometry(1,1,1,8));gCone.copy(new THREE.ConeGeometry(1,1,7));
FARBEN={boden:GRAS,pfad:0xd8c08a,platz:0xe2d2a6,gehege:0x7fb860};
etappe1();
/* Gebiete: ein Fehler in einem Gebiet hält die anderen nicht auf (Meldung in der Konsole) */
['etappeAnkunft','etappeKreislauf','etappeWasser','etappeWind','etappeNatur','etappeZukunft','etappe4','etappe5'].forEach(n=>{if(typeof window[n]==='function'){try{window[n]()}catch(e){console.error('Fehler in '+n+':',e)}}});
spotWasser();
instFlush();
kleinteileVereinfachen();
bewegteVerschmelzen();
personenZellen();
window.__weltTeile=new Set(scene.children);
}
