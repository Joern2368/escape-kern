/* Welt: Märchenwelt (Kennwort maerchen). Fest, gehostet. Enthält nur Daten und Bauanleitungen; die Engine (engine.js) ruft weltBauen() auf. */
/* 15. Welt (begonnen 06.12.2026). Orteliste und Karte von der Lehrkraft freigegeben; Entwurf entwuerfe/maerchen-karte.py. 40 Orte aus 31 Märchen, alles freundlich und kindgerecht. */
/* Schilder: keine Hinweisschilder. Nur Ausgang, Geschafft!, Spielname und Zahlen-Schilder der Rätsel. Orte erkennt man an ihrem Aussehen. */
const SCHILDER=['Ausgang','Geschafft!'];
const WEGMAX=0;
const MASKOTTCHEN='Prinz Quak';
const START={x:0,z:140};
const VERTEXFARBEN=true,MERGEZELLE=75,FERNBESUCHER=65,FERNLEBEN=70;
const ZOOMMAX=45;
/* Sammelstücke: 25 mögliche Verstecke der 5 Edelsteine (mit werkzeuge/_verstecke.js gefunden, 06.12.2026) */
const SAMMELPOOL=[
  {x:12,z:125,ort:'Märchentor'},
  {x:-148,z:-176,ort:'Pavillon der Prinzessin auf der Erbse'},
  {x:136,z:-161,ort:'Drachenberg'},
  {x:-163,z:40,ort:'Lebkuchenhaus'},
  {x:144,z:27,ort:'Schlaraffenland'},
  {x:-26,z:-33,ort:'Seerosenteich von Däumelinchen'},
  {x:19,z:-165,ort:'Kutschenhaus mit Kürbiskutsche'},
  {x:-167,z:-74,ort:'Zwergenmine'},
  {x:90,z:-81,ort:'Riesenbohne'},
  {x:-101,z:102,ort:'Haus der sieben Geißlein'},
  {x:123,z:106,ort:'Rübenacker von Hase und Igel'},
  {x:-36,z:57,ort:'Gänsewiese der Gänsemagd'},
  {x:-37,z:-111,ort:'Haselbaum von Aschenputtel'},
  {x:72,z:15,ort:'Wassermühle mit dem gestiefelten Kater'},
  {x:155,z:-99,ort:'Haus des freundlichen Riesen'},
  {x:-118,z:-35,ort:'Haus der sieben Zwerge'},
  {x:-46,z:-170,ort:'Spiegel-Pavillon von Schneewittchen'},
  {x:31,z:-76,ort:'Schwanensee'},
  {x:-106,z:26,ort:'Rotkäppchens Blumenwiese'},
  {x:21,z:64,ort:'Weg von Hans im Glück'},
  {x:-70,z:-67,ort:'Quelle von Brüderchen und Schwesterchen'},
  {x:85,z:-152,ort:'Heckenlabyrinth'},
  {x:-119,z:-90,ort:'Haus der drei Bären'},
  {x:-103,z:-157,ort:'Dornröschens Rosenhecke'},
  {x:-35,z:118,ort:'Dorfplatz mit dem süßen Brei'}
];
const BEREICHE={
  eingang:{name:'Märchentor',x:0,z:136,plaetze:[]}
};
/* 40 Orte in 6 Gebieten (t = Seite des Eingangs: S, N, O, W; geb = Gebiet) */
const EXTRAZONEN=[
  {name:'Dorfplatz mit dem süßen Brei',x:-30,z:104,r:13,t:'N',geb:'Dorf'},{name:'Schusterwerkstatt der Wichtelmänner',x:-64,z:122,r:12,t:'S',geb:'Dorf'},{name:'Werkstatt des tapferen Schneiderleins',x:31,z:118,r:12,t:'O',geb:'Dorf'},{name:'Haus der Bremer Stadtmusikanten',x:72,z:100,r:13,t:'S',geb:'Dorf'},{name:'Weg von Hans im Glück',x:30,z:72,r:15,t:'S',geb:'Dorf'},{name:'Gänsewiese der Gänsemagd',x:-46,z:71,r:15,t:'S',geb:'Dorf'},{name:'Haus der sieben Geißlein',x:-96,z:106,r:12,t:'S',geb:'Dorf'},
  {name:'Kieselsteinpfad von Hänsel und Gretel',x:-126,z:72,r:14,t:'O',geb:'Wald'},{name:'Lebkuchenhaus',x:-152,z:40,r:13,t:'N',geb:'Wald'},{name:'Rotkäppchens Blumenwiese',x:-115,z:21,r:16,t:'N',geb:'Wald'},{name:'Haus der Großmutter',x:-154,z:-6,r:12,t:'S',geb:'Wald'},{name:'Haus der sieben Zwerge',x:-118,z:-40,r:14,t:'O',geb:'Wald'},{name:'Zwergenmine',x:-161,z:-66,r:15,t:'W',geb:'Wald'},{name:'Lichtung von Rumpelstilzchen',x:-72,z:-4,r:13,t:'N',geb:'Wald'},{name:'Sterntaler-Lichtung',x:-78,z:42,r:13,t:'W',geb:'Wald'},{name:'Haus der drei Bären',x:-126,z:-88,r:13,t:'N',geb:'Wald'},{name:'Quelle von Brüderchen und Schwesterchen',x:-70,z:-62,r:12,t:'W',geb:'Wald'},
  {name:'Brunnen des Froschkönigs',x:-26,z:32,r:11,t:'W',geb:'Wasser'},{name:'Fischerhütte am See',x:80,z:-38,r:13,t:'S',geb:'Wasser'},{name:'Schwanensee',x:34,z:-74,r:15,t:'N',geb:'Wasser'},{name:'Seerosenteich von Däumelinchen',x:-34,z:-34,r:13,t:'N',geb:'Wasser'},{name:'Wassermühle mit dem gestiefelten Kater',x:72,z:8,r:14,t:'N',geb:'Wasser'},
  {name:'Rübenacker von Hase und Igel',x:134,z:104,r:18,t:'S',geb:'Feld'},{name:'Drei kleine Schweinchen',x:152,z:58,r:15,t:'O',geb:'Feld'},{name:'Tischlerei Tischlein deck dich',x:115,z:49,r:12,t:'O',geb:'Feld'},{name:'Schlaraffenland',x:150,z:14,r:15,t:'O',geb:'Feld'},{name:'Windmühle',x:112,z:22,r:12,t:'O',geb:'Feld'},
  {name:'Wolkenland von Frau Holle',x:146,z:-44,r:18,t:'S',geb:'Riesen'},{name:'Riesenbohne',x:100,z:-82,r:13,t:'S',geb:'Riesen'},{name:'Haus des freundlichen Riesen',x:150,z:-100,r:17,t:'S',geb:'Riesen'},{name:'Glasberg',x:66,z:-118,r:16,t:'S',geb:'Riesen'},{name:'Drachenberg',x:140,z:-154,r:18,t:'W',geb:'Riesen'},
  {name:'Rapunzelturm',x:-150,z:-132,r:12,t:'S',geb:'Schloss'},{name:'Dornröschens Rosenhecke',x:-94,z:-150,r:16,t:'N',geb:'Schloss'},{name:'Haselbaum von Aschenputtel',x:-42,z:-112,r:12,t:'S',geb:'Schloss'},{name:'Kutschenhaus mit Kürbiskutsche',x:22,z:-152,r:13,t:'S',geb:'Schloss'},{name:'Pavillon der Prinzessin auf der Erbse',x:-151,z:-171,r:11,t:'W',geb:'Schloss'},{name:'Heckenlabyrinth',x:78,z:-168,r:17,t:'N',geb:'Schloss'},{name:'Spiegel-Pavillon von Schneewittchen',x:-40,z:-170,r:11,t:'N',geb:'Schloss'}
];
const HAUPTP=[[0,152],[0,136],[-6,120],[8,102],[-4,84],[-14,66],[-2,48],[10,30],[-4,12],[-20,-4],[-12,-24],[0,-42],[8,-62],[-6,-82],[4,-100],[-8,-120],[2,-140],[-6,-160],[0,-180],[0,-198]];
const RINGE=[[[-6,120],[-30,128],[-58,138],[-90,130],[-114,114],[-104,92],[-80,88],[-56,96],[-32,84],[-14,66]],[[-114,114],[-142,98],[-168,74],[-176,44],[-170,16],[-180,-14],[-172,-44],[-182,-84],[-164,-106],[-134,-112]],[[-104,92],[-98,64],[-108,44],[-94,26],[-104,4],[-92,-16],[-100,-36],[-86,-50],[-96,-70],[-106,-90],[-134,-112]],[[-170,16],[-146,22],[-126,6],[-104,4]],[[-80,88],[-62,66],[-52,40],[-56,18],[-46,0],[-20,-4]],[[-92,-16],[-70,-24],[-50,-48],[-30,-60],[-6,-82]],[[-134,-112],[-116,-124],[-90,-120],[-66,-104],[-44,-92],[-28,-98],[-8,-120]],[[-164,-106],[-176,-132],[-172,-160],[-150,-188],[-118,-180],[-94,-188],[-64,-178],[-34,-188],[0,-180]],[[-116,-124],[-122,-148],[-104,-170],[-82,-174],[-64,-178]],[[-66,-104],[-70,-130],[-58,-150],[-40,-142],[-22,-154],[-6,-160]],[[8,102],[30,96],[54,124],[84,130],[112,124],[142,132],[170,120],[180,92],[172,64]],[[-2,48],[22,50],[46,46],[64,54],[84,74],[98,86],[116,80]],[[172,64],[182,36],[170,8],[176,-14],[160,-20],[130,-12],[112,0],[96,-4],[72,-8],[48,-4],[28,10],[10,30]],[[130,-12],[126,10],[132,34],[128,52],[116,80],[112,100],[84,130]],[[-12,-24],[10,-20],[30,-26],[58,-30],[80,-24],[104,-30],[124,-28],[160,-20]],[[176,-14],[184,-46],[176,-76],[184,-108],[174,-132],[180,-160],[164,-184],[136,-188],[108,-180],[80,-190],[50,-184],[24,-190],[0,-180]],[[4,-100],[26,-98],[46,-92],[72,-94],[92,-62],[114,-66],[124,-74],[150,-72],[184,-46]],[[72,-94],[88,-112],[104,-128],[116,-142],[106,-164],[80,-190]],[[46,-92],[44,-118],[36,-138],[16,-130],[-8,-120]]];
const STICH=[[[-33.5,85.1],[-30,91],[-30,98.2]],[[-64.7,137.6],[-64,134.2],[-64,127.4]],[[46.6,116.6],[43.6,117.9],[36.8,117.9]],[[68.8,129.1],[73.3,121.7],[72,113],[72,105.8]],[[28.3,95.4],[30,86.8],[30,78.8]],[[-43.6,91.6],[-46.5,85.7],[-46.5,77.7]],[[-100.6,125.1],[-96,118.2],[-96,111.4]],[[-99.2,74.6],[-106.1,75.6],[-112.1,72],[-119.7,72]],[[-151.3,22.1],[-152,27],[-152,34.1]],[[-115.6,4.1],[-115.3,5.4],[-115.3,13.8]],[[-159.2,20],[-159.1,12.2],[-154,6.2],[-154,-0.6]],[[-99.6,-37.2],[-104.1,-40],[-111.7,-40]],[[-177.6,-64.5],[-176,-66.2],[-168,-66.2]],[[-75,-21.1],[-72,-17],[-72,-9.9]],[[-99.6,33.9],[-93.9,36.4],[-91,42],[-83.8,42]],[[-123,-104],[-126,-101],[-126,-93.8]],[[-88.6,-58.2],[-82.2,-62],[-75.4,-62]],[[-52.2,34.9],[-44.2,36.1],[-37.4,32],[-30.9,32]],[[80,-24],[79.6,-24.8],[79.6,-32]],[[35.8,-94.8],[34,-88.8],[34,-80.8]],[[-37.4,-55.5],[-34.2,-51.9],[-34,-47],[-34,-39.9]],[[72,-8],[72,-5.9],[72,1.7]],[[131.4,130],[133.8,121.7],[133.8,112.5]],[[173.1,61.5],[166.8,58],[158.8,58]],[[128.6,50.4],[127.1,49.1],[120.3,49.1]],[[171,11.7],[164.8,14],[156.8,14]],[[128.4,20.5],[124.2,22],[117.4,22]],[[146.3,-23.2],[146,-26.7],[146,-35.9]],[[101.9,-61],[100,-69],[100,-76.2]],[[145.7,-73.6],[149.6,-77.8],[150,-83.5],[150,-92.3]],[[66.7,-95.7],[66,-102.4],[66,-110.8]],[[114.1,-150.7],[119,-150.8],[122.7,-154],[131.9,-154]],[[-147.9,-110.4],[-150.6,-114.7],[-150,-119.8],[-150,-126.6]],[[-94.6,-173],[-94,-165.6],[-94,-157.2]],[[-42.7,-91.8],[-42,-99.8],[-42,-106.6]],[[23.9,-134.2],[22,-138.9],[22,-146.2]],[[-164.4,-173.9],[-162.4,-171.3],[-156,-171.3]],[[81.1,-188.9],[77.7,-184.2],[77.7,-175.4]],[[-42.9,-185.9],[-40,-181.3],[-40,-174.9]]];
const BAECHE=[[[-196,-24],[-176,-30],[-156,-22],[-136,-28],[-112,-18],[-94,-24],[-80,-34],[-60,-26],[-40,-14],[-16,-20],[6,-30],[26,-40],[40,-46]],[[80,-44],[90,-30],[84,-14],[80,4],[90,22],[88,40],[100,54],[122,80],[150,86],[176,92],[196,96]]];
/* Wegenetz: Hauptweg, Rundwege, Stichwege zu den Orten */
const NETZ=[{s:spl(HAUPTP,1.5),w:5}].concat(RINGE.map(r=>({s:spl(r,1.5),w:3.8})),STICH.map(r=>({s:spl(r,1.5),w:3})));
const RASTER=new Map();NETZ.forEach(q=>q.s.forEach(p=>{const k=Math.floor(p[0]/10)+'|'+Math.floor(p[1]/10);if(!RASTER.has(k))RASTER.set(k,[]);RASTER.get(k).push([p[0],p[1],q.w])}));
function wegAbstand(x,z){let m=20;const i=Math.floor(x/10),j=Math.floor(z/10);for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++){const l=RASTER.get((i+a)+'|'+(j+b));if(l)for(const p of l){const d=Math.hypot(p[0]-x,p[1]-z)-p[2]/2;if(d<m)m=d}}return m}
/* Stellen, an denen ein Weg die Linie b kreuzt: [x,z,Wegrichtung x,Wegrichtung z] */
function querungen(b){const r=[];NETZ.forEach(q=>{let bi=-1,wi=0,bd=2.2;b.forEach((p,i)=>{q.s.forEach((w,j)=>{const d=Math.hypot(w[0]-p[0],w[1]-p[1]);if(d<bd){bd=d;bi=i;wi=j}})});if(bi>=0&&!r.some(o=>Math.hypot(o[0]-b[bi][0],o[1]-b[bi][1])<7)){const a=q.s[Math.max(0,wi-3)],c=q.s[Math.min(q.s.length-1,wi+3)];r.push([b[bi][0],b[bi][1],c[0]-a[0],c[1]-a[1]])}});return r}
/* See in der Mitte (Ellipse) und Fluss für die kleine Karte (Zauberbach, See, Mühlbach) */
const SEE={x:60,z:-52,rx:22,rz:15};
const KARTENFLUSS={pts:spl(BAECHE[0],2.4).concat([[SEE.x,SEE.z]],spl(BAECHE[1],2.4)),w:3.4};
const GRENZE={x0:-190,x1:190,z0:-258,z1:152};
const TORZ=-198, FEST={x:0,z:-220};const WEGBOGEN=0;
let FARBEN,WASSER,ausgang;
const BACHS=[];
function imSee(x,z,rand){rand=rand||0;const a=(x-SEE.x)/(SEE.rx+rand),b=(z-SEE.z)/(SEE.rz+rand);return a*a+b*b<1}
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
function gebAn(x,z){let m=1e9,g='Dorf';EXTRAZONEN.forEach(e=>{const d=Math.hypot(e.x-x,e.z-z)-e.r;if(d<m){m=d;g=e.geb}});return g}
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
/* ==================== Etappe 1: Boden, Wege, Wasser, Märchentor, Schlosstor, Festplatz ==================== */
function seeBauen(){mesh(gDisc,0xb9a577,SEE.x,.055,SEE.z,SEE.rx+1.6,.1,SEE.rz+1.6,scene).receiveShadow=true;mesh(gDisc,WASSER,SEE.x,.1,SEE.z,SEE.rx,.18,SEE.rz,scene).receiveShadow=true;mesh(gDisc,0x6ec0ea,SEE.x-2,.12,SEE.z+1,SEE.rx*.6,.18,SEE.rz*.55,scene);
  let pa=null;for(let i=0;i<=72;i++){const a=i/72*6.283,x=SEE.x+Math.cos(a)*(SEE.rx+.4),z=SEE.z+Math.sin(a)*(SEE.rz+.4);if(pa&&!(typeof STEG==='object'&&Math.hypot(x-STEG.x,z-STEG.z)<STEG.r))sperrLinie(pa[0],pa[1],x,z,.25);pa=[x,z];if(i%2)inst('sph',SEE.x+Math.cos(a)*(SEE.rx+1.2),.18,SEE.z+Math.sin(a)*(SEE.rz+1.2),.45+nr()*.3,.26,.4,0x8e949a)}}
function maerchentor(){const ez=147;
  [-1,1].forEach(s=>{const x=s*7.6;cyl(1.4,7,0xe6dcc8,x,3.5,ez,scene,true);cyl(1.6,.45,0xc8b898,x,7.2,ez,scene);for(let i=0;i<8;i++){const a=i/8*6.283;box(.45,.55,.45,0xe6dcc8,x+Math.cos(a)*1.45,7.65,ez+Math.sin(a)*1.45,scene)}cone(1.75,3.6,0xc8443a,x,9.7,ez,scene,true);sph(.3,0xf2c230,x,11.7,ez,scene);
    box(.55,.95,.1,0x3a3a4a,x,4.6,ez+1.42,scene);box(.4,.6,.1,0x3a3a4a,x,2.2,ez+1.42,scene);kreis(x,ez,1.6);
    const fw=box(1.1,.6,.04,s<0?0x3b6fc4:0xe0304a,x+.55,12.7,ez,scene);cyl(.04,1.6,0x6a6a6a,x,12.2,ez,scene);fw.userData.keep=1;bewegt(fw,t=>{fw.rotation.y=Math.sin(t*2+s)*.3})});
  box(14,1.1,1,0x8a5a32,0,7.2,ez,scene,true);box(14.4,.3,1.3,0xc8443a,0,7.85,ez,scene);
  const s=schildText(CONFIG.spielname,'#fff8e6',8,1.6,CONFIG.spielname.length>12?44:60);s.position.set(0,7.2,ez+.56);scene.add(s);
  buch(scene,0,8,ez,2.2,0);
  /* Märchenbuch-Denkmal und Prinz Quak auf dem Sockel */
  buch(scene,-13,0,128,3.4,.5,true);kreis(-13,128,3.2);
  (function(){const g=grp(13,0,128);cyl(1.4,1.4,0x9a948a,0,.7,0,g,true);cyl(1.6,.2,0x8a8478,0,1.45,0,g);const q=quakM(g);q.position.y=1.55;q.scale.setScalar(4);q.rotation.y=Math.PI/2;leben(q);kreis(13,128,1.6);for(let i=0;i<14;i++){const a=i/14*6.283;blumeI(13+Math.cos(a)*2.2,128+Math.sin(a)*2.2,i%6)}})();
  /* Brunnen, Bänke, Laternen, Blumen am Eingangsplatz */
  brunnenM(scene,-9,116,1,0x3b6fc4);kreis(-9,116,1.5);mbank(-14,121,Math.PI/2);mbank(14,121,-Math.PI/2);
  [[-5.6,137],[5.6,137],[-11,133],[11,133],[-6,118],[6,118]].forEach(p=>mlaterne(p[0],p[1]));
  [[-4.6,143],[4.6,143]].forEach(p=>{const g=grp(p[0],0,p[1]);cyl(.7,.8,0x9a5a30,0,.4,0,g,true);for(let i=0;i<7;i++)sph(.22,BLF[i%6],Math.cos(i)*.4,.95+(i%2)*.15,Math.sin(i)*.4,g);kreis(p[0],p[1],.75)});
  for(let i=0;i<30;i++){const a=nr()*6.28,rr=2+nr()*2.5;blumeI(-16+Math.cos(a)*rr,138+Math.sin(a)*rr*.6,i%6);blumeI(17+Math.cos(a)*rr,138+Math.sin(a)*rr*.6,(i+3)%6)}
  rosenbusch(-20,132,1.2);rosenbusch(20,132,1.2);rosenbusch(-21,140,1);rosenbusch(21,140,1)}
/* Märchenschloss hinter dem Festplatz (Kulisse) */
function schlossBauen(x,z){const S=grp(x,0,z),W=0xf2eadc,D=0x4a6ac8,P=0xd86a9a;
  box(40,13,9,W,0,6.5,0,S,true);giebel(S,40.6,9.6,13,D,W,.62);
  for(let i=0;i<9;i++){const fx=-16+i*4;if(Math.abs(fx)<3)continue;[4.2,8.6].forEach(fy=>{box(1.4,2.2,.2,0x7ab0d8,fx,fy,4.55,S);sph(.7,0x7ab0d8,fx,fy+1.1,4.55,S,1,1,.15);box(1.7,.15,.4,0xd8ccb8,fx,fy-1.15,4.65,S)})}
  box(5,7.4,.3,0x8a5a2e,0,3.7,4.6,S);sph(2.5,0x8a5a2e,0,7.4,4.6,S,1,.7,.12);[-1,1].forEach(s=>box(.12,7,.36,0xd8a830,s*1.2,3.6,4.7,S));sph(.2,0xf2c230,.5,3.4,4.85,S);
  const TU=[[-22,0,4.2,22,D],[22,0,4.2,22,D],[-11,4.4,2.6,18,P],[11,4.4,2.6,18,P],[0,-2,3.6,27,D],[-16,-4,2.2,20,P],[16,-4,2.2,20,P]];
  TU.forEach(t=>{cyl(t[2],t[3],W,t[0],t[3]/2,t[1],S,true);cyl(t[2]+.25,.5,0xd8ccb8,t[0],t[3]-.2,t[1],S);cone(t[2]+.5,t[2]*2.2,t[4],t[0],t[3]+t[2]*1.1,t[1],S,true);sph(.3,0xf2c230,t[0],t[3]+t[2]*2.2+.2,t[1],S);
    for(let k=0;k<3;k++){const fy=t[3]*.35+k*t[3]*.2;box(.8,1.4,.15,0x7ab0d8,t[0],fy,t[1]+t[2]+.02,S);sph(.4,0x7ab0d8,t[0],fy+.7,t[1]+t[2]+.02,S,1,1,.2)}
    const fz=grp(t[0],t[3]+t[2]*2.2+.4,t[1],S);cyl(.05,2,0x6a6a6a,0,1,0,fz);const fa=box(1.6,.9,.05,[0xe0304a,0xf2c230,0x3b8fc4][TU.indexOf(t)%3],.8,1.6,0,fz);fz.userData.keep=1;bewegt(fz,tt=>{fa.rotation.y=Math.sin(tt*2.2+t[0])*.35})});
  sperrKasten(x,z,46,10,0);[[-22,0,4.2],[22,0,4.2],[-11,4.4,2.6],[11,4.4,2.6]].forEach(t=>kreis(x+t[0],z+t[1],t[2]+.2));return S}
function etappe1(){
const boden=new THREE.Mesh(new THREE.PlaneGeometry(1200,1200),mat(FARBEN.boden));boden.rotation.x=-Math.PI/2;boden.receiveShadow=true;scene.add(boden);
WASSER=0x3f93b8;
NETZ.forEach(q=>weg(q.s.filter((p,i)=>i%2===0||i===q.s.length-1),q.w));
weg([[0,TORZ+2],[0,TORZ-24]],5,FARBEN.platz);scheibe(FEST.x,FEST.z,19,FARBEN.platz,.08);scheibe(0,130,15,FARBEN.platz,.07);
/* ---------- Wasser: See, Zauberbach, Mühlbach (Brücken dort, wo Wege kreuzen) ---------- */
seeBauen();
BAECHE.forEach(P=>{const s=spl(P,2.2).filter(q=>!imSee(q[0],q[1],-1.5)),br=querungen(s).map(c=>bruecke(c[0],c[1],s,3.2));bachBauen(s,3.2,br);BACHS.push(s)});
/* ---------- Ausgang: Schlosstor mit zwei Türmen ---------- */
ausgang=(function(){const g=grp(0,0,TORZ);g.userData.keep=1;
  [-1,1].forEach(s=>{const x=s*5.6;cyl(1.5,8,0xe6dcc8,x,4,0,g,true);cyl(1.75,.5,0xc8b898,x,8.1,0,g);for(let i=0;i<8;i++){const a=i/8*6.283;box(.5,.6,.5,0xe6dcc8,x+Math.cos(a)*1.6,8.6,Math.sin(a)*1.6,g)}cone(1.9,3.4,0x4a6ac8,x,10.6,0,g,true);sph(.3,0xf2c230,x,12.5,0,g);box(.5,.8,.08,0x3a3a4a,x,2.2,1.5,g);box(.5,.8,.08,0x3a3a4a,x,5.4,1.5,g)});
  box(9.6,1.2,1.2,0xe6dcc8,0,7.4,0,g,true);for(let i=0;i<6;i++)box(.7,.7,1.2,0xe6dcc8,-4+i*1.6,8.35,0,g);
  const s=schildText('Ausgang','#fff4d8',5.2,1.2);s.position.set(0,7.4,.65);g.add(s);
  const fl=[-1,1].map(s=>{const p=grp(s*4.1,0,0,g);box(4,5.6,.25,0x8a5a2e,s*-2,2.8,0,p,true);for(let i=0;i<4;i++)box(.12,5.4,.32,0xd8a830,s*-2+(i-1.5)*.9,2.8,0,p);[1.2,4.4].forEach(y=>box(4,.16,.34,0xd8a830,s*-2,y,0,p));sph(.25,0xf2c230,s*-3.6,2.8,.25,p);return p});
  kreis(-5.6,TORZ,1.7);kreis(5.6,TORZ,1.7);return {g,fl,offen:0}})();
/* Rosenhecke entlang der Tor-Wand */
[-1,1].forEach(s=>{for(let x=7.4;x<196;x+=3){const xx=s*(x+1.5);inst('box',xx,1.2,TORZ,3.1,2.4,1.6,x%6<3?0x2f6a34:0x2a6230);for(let k=0;k<3;k++){inst('blm',xx-1+k,1.5+((k*7+x)%3)*.3,TORZ+.85,.24,.22,.14,[0xe0304a,0xf27aa0,0xffffff][k]);inst('blm',xx-1+k,1.6+((k*5+x)%3)*.3,TORZ-.85,.24,.22,.14,[0xf27aa0,0xe0304a,0xffffff][k])}}sperrLinie(s*7,TORZ,s*197,TORZ,.9)});
maerchentor();
/* ---------- Festplatz: Schlossfest vor dem Märchenschloss ---------- */
(function(){const z0=FEST.z;schlossBauen(0,z0-27);
  const bue=grp(0,0,z0-12);box(16,1,6,0xd8c8a8,0,.5,0,bue,true);box(16.4,.3,6.4,0xc8443a,0,1.05,0,bue);[-1,1].forEach(s=>{cyl(.4,7,0xf2eadc,s*8,3.5,-2.6,bue,true);cone(.6,1.2,0x4a6ac8,s*8,7.6,-2.6,bue)});box(16.6,1.2,.5,0xf2eadc,0,7,-2.6,bue);
  const gs=schildText('Geschafft!','#fff0b0',9,2);gs.position.set(0,9.2,-2.4);bue.add(gs);kreis(0,z0-12,9);
  const kr=new THREE.Mesh(new THREE.TorusGeometry(2.2,.4,8,24),mat(0x3f8a3a));kr.position.set(0,5,-2.2);bue.add(kr);const kf=[0xe0304a,0xf27aa0,0xffffff,0xf2c230,0xe0304a,0xf27aa0,0xffffff,0xf2c230];for(let i=0;i<8;i++){const a=i/8*6.283;sph(.35,kf[i],Math.cos(a)*2.2,5+Math.sin(a)*2.2,-2.0,bue)}box(11,5.6,.2,0x8a3a5a,0,3.8,-2.55,bue);
  const farben=[0xe0605a,0xffd45e,0x4caf6a,0x3b8fc4,0xf47ab0];for(let i=0;i<24;i++){const t=i/23,x=-14+t*28,y=6.4-Math.sin(t*Math.PI)*2.2;const l=new THREE.Mesh(gSph,new THREE.MeshBasicMaterial({color:farben[i%5]}));l.position.set(x,y,z0-8);l.scale.set(.4,.5,.4);scene.add(l)}
  [-14,14].forEach(x=>{cyl(.15,7,0x6a4220,x,3.5,z0-8,scene,true);kreis(x,z0-8,.3)});
  /* Festtafeln mit Torten, Lampions, Blumen */
  [[-12,4],[12,4],[-11,14],[11,14]].forEach(p=>{const g=tischL(scene,p[0],z0+p[1],4.4,1.6,0xf2eadc);box(4.5,.05,1.7,0xffffff,0,1.03,0,g);cyl(.45,.5,0xf6d8e0,0,1.3,0,g);cyl(.3,.3,0xf6d8e0,0,1.7,0,g);sph(.1,0xe0304a,0,1.9,0,g);[-1.4,1.4].forEach(q=>{cyl(.3,.05,0xffffff,q,1.08,0,g);sph(.15,0xf2c230,q,1.2,0,g)});sperrKasten(p[0],z0+p[1],4.4,1.6,0)});
  [[-9,-2],[9,-2],[-16,9],[16,9],[-7,18],[7,18],[-17,-3],[17,-3]].forEach(p=>mlaterne(p[0],z0+p[1]));
  for(let i=0;i<40;i++){const a=i/40*6.283;if(Math.sin(a)>.9)continue;rosenbusch(Math.cos(a)*20.5,z0+Math.sin(a)*20.5,.8)}
})();
}
/* ==================== Etappe 2: Märchendorf (7 Orte) ==================== */
/* Lokale Koordinaten je Ort: +z zeigt zum Stichweg (Eingang). Der Streifen |x|<2.5 vom Eingang bis etwa zur Mitte bleibt frei. */
/* ---------- Dorfplatz mit dem süßen Brei ---------- */
function ortDorfplatz(){const R=rahmen('Dorfplatz mit dem süßen Brei'),g=R.g,B=0xf2e2b0;
  R.sch(0,0,11.5,0xcfc2a8,.1);for(let i=0;i<46;i++){const a=i*2.4,q=2.2+((i*53)%90)/10;R.i('box',Math.cos(a)*q,.12,Math.sin(a)*q,.55,.04,.42,0xb8ac94,a)}
  fachwerk(g,-5.4,-8.6,6,4.6,4.4,{dach:0xb8442e});R.kasten(-5.4,-8.6,6.4,5);
  fachwerk(g,5.6,-9,5.4,4.4,4,{dach:0x8a5a3a,wand:0xf2e2c0,tuerX:-1});R.kasten(5.6,-9,5.8,4.8);
  breitopf(g,-1,-2.6);R.k(-1,-2.6,1.9);
  /* der Brei quillt über und fließt über den Platz bis in die Gasse */
  [[-1,-2.6,3.2],[1.6,-1.2,2.2],[3.8,.4,1.8],[5.8,2.2,1.5],[7.4,4,1.2],[8.6,5.8,1],[-4.2,-1,1.8],[-6.2,.8,1.3],[-7.6,2.4,1],[2.4,2,1.3],[-2.6,1.4,1.1]].forEach(p=>sph(p[2],B,p[0],.04,p[1],g,1,.13,1));
  /* Kinder mit Schüsseln und Löffeln, die Mutter mit Schürze, das Mädchen */
  const sch=(m)=>{const k=grp(0,-.8,.15,m.al);cyl(.24,.16,0xe8e0d0,0,0,0,k);sph(.18,B,0,.06,0,k,1,.4,1)};
  [[-4.4,-4.6,.9,0xe0605a,0xe8c24a,'zoepfe'],[3.2,-4.4,-.9,0x4caf6a,0x6b4626,'kurz'],[-5.6,2.6,2.4,0xffd45e,0x2a1d14,'pferd'],[4.6,3.4,-2.3,0x3b8fc4,0xb5651d,'cap']].forEach((q,i)=>{const m=rfig(R,q[0],q[1],q[2],{j:q[3],hr:q[4],st:q[5],s:1,rock:i%2?null:0x7a5ab8,arme:.6});sch(m)});
  rfig(R,1.8,-5.6,Math.PI*.9,{j:0x9a6ab0,hr:0x8a5a32,st:'zoepfe',rock:0x6a3a7a,schuerze:1,hut:'kopftuch',s:1.35});
  rfig(R,-2.4,-6,Math.PI*1.1,{j:0xe0605a,hr:0xe8c24a,st:'zoepfe',rock:0xc8442e,s:1.05,arme:.9});
  /* Linde mit Bank, Marktstand mit Brot */
  {const p=R.P(8.6,-3);baum(p[0],p[1],0,1.35);const q=R.P(8.4,-.4);mbank(q[0],q[1],R.ry+Math.PI)}
  (function(){const m=grp(-8.6,0,-3,g);m.rotation.y=Math.PI/2;box(3.6,.12,1.4,0x9a6a3a,0,1,0,m,true);[-1.6,1.6].forEach(x=>[-.6,.6].forEach(z=>cyl(.08,2.6,0x6a4220,x,1.3,z,m)));for(let i=0;i<6;i++)box(.6,.3,1.6,i%2?0xe0304a:0xfff8e6,-1.6+i*.64,2.7,0,m).rotation.x=.25;
    for(let i=0;i<5;i++){sph(.26,0xc8863a,-1.3+i*.65,1.2,-.2,m,1.6,.7,1);sph(.18,0xd89a4a,-1.1+i*.6,1.15,.35,m,1,.8,1)}R.kasten(-8.6,-3,1.6,3.8)})();
  mlaterne(...R.P(-9.4,4.5));mlaterne(...R.P(9.4,4.5));
  [[-10,-6],[10,-7],[-3,-11.2],[2.5,-11.4]].forEach(p=>{const q=R.P(p[0],p[1]);rosenbusch(q[0],q[1],.9)})}
/* ---------- Schusterwerkstatt der Wichtelmänner ---------- */
function ortSchuster(){const R=rahmen('Schusterwerkstatt der Wichtelmänner'),g=R.g;
  R.sch(0,1,9.5,0xd8c8a0,.08);
  fachwerk(g,0,-6,7.4,5,4.4,{dach:0x6a4a3a,wand:0xf0e0c4,tuerX:2.4});R.kasten(0,-6,7.8,5.4);
  /* Vordach mit Werkbank vor dem Haus */
  [-3.3,3.3].forEach(x=>cyl(.1,2.7,0x6a4220,x,1.35,-1.4,g,true));{const v=box(7.4,.12,2.4,0x9a5a30,0,2.85,-2.4,g);v.rotation.x=-.22}
  box(4.8,.14,1.2,0x9a6a3a,-.6,1,-2,g,true);[-2.8,1.6].forEach(x=>box(.15,1,1,0x6a4220,x,.5,-2,g));R.kasten(-.6,-2,5,1.4);
  [[-2.2,0x8a3a2a],[-1.2,0xd8302a],[.9,0x2a2a2a]].forEach(q=>schuhPaar(g,q[0],1.07,-1.9,q[1],.3));
  /* Leisten, Hammer, Lederrollen */
  box(.5,.06,.08,0x6a6a6a,1.6,1.1,-1.8,g);box(.1,.1,.3,0x6a4220,1.6,1.1,-1.6,g);
  [[-3.6,-.8,0xa8743f],[-3.6,.2,0x6a3a2a]].forEach(q=>{const c=cyl(.32,1.3,q[2],q[0],.32,q[1],g);c.rotation.z=Math.PI/2});R.k(-3.6,-.3,.8);
  /* Regal mit Schuhen */
  (function(){const r=grp(4.4,0,-2.4,g);r.rotation.y=-.5;[-.8,.8].forEach(x=>box(.1,2.2,.5,0x6a4220,x,1.1,0,r));[.4,1.1,1.8].forEach((y,i)=>{box(1.8,.08,.5,0x9a6a3a,0,y,0,r);schuhPaar(r,-.4,y+.04,0,[0xd8302a,0x3b6fc4,0xf2c230][i],0);schuhPaar(r,.4,y+.04,0,[0x2a2a2a,0x8a3a2a,0x4caf6a][i],0)});R.k(4.4,-2.4,.9)})();
  /* zwei Wichtel mit roten Zipfelmützen stehen auf der Werkbank und hämmern */
  [[-1.8,0x4a8a3a,0],[.4,0x3b6fc4,1.6]].forEach(q=>{const m=mfig(q[0],-2.1,0,{j:q[1],h:0x6a4a2a,hr:0xd8d8d8,s:.55,hut:'zipfel',bart:1,y:1.07},g);armSchwung(m,'ar',1,.6,7,q[2])});
  /* Kerze auf der Bank */
  cyl(.08,.4,0xfff8e6,-2.9,1.27,-2.2,g);(function(){const f=new THREE.Mesh(gCone,new THREE.MeshBasicMaterial({color:0xffc040}));f.scale.set(.07,.18,.07);f.position.set(-2.9,1.56,-2.2);g.add(f)})();
  /* der Schuster und seine Frau staunen */
  rfig(R,-4.8,2.4,.6,{j:0x6a5a4a,h:0x4a4a3a,hr:0x9a9a9a,schuerze:1,s:1.35,arme:.4});rfig(R,-6.2,1.4,.9,{j:0x9a5a6a,hr:0x9a9a9a,st:'zoepfe',rock:0x5a4a6a,hut:'kopftuch',s:1.3});
  [[6.5,2],[-7,-3.6],[7.4,-6]].forEach(p=>{const q=R.P(p[0],p[1]);rosenbusch(q[0],q[1],.9)});
  {const q=R.P(6.2,5.5);inst('sph',q[0],.5,q[1],.9,.6,.9,0x3f8a3a)}}
/* ---------- Werkstatt des tapferen Schneiderleins ---------- */
function ortSchneider(){const R=rahmen('Werkstatt des tapferen Schneiderleins'),g=R.g;
  R.sch(0,1,9.5,0xd8c8a0,.08);
  fachwerk(g,0,-6,6.6,4.8,4.2,{dach:0x3a6a8a,wand:0xf6eee0,tuerX:-1.6});R.kasten(0,-6,7,5.2);
  /* Tisch mit Musbrot und sieben Fliegen */
  tischL(g,2.8,-1.4,2.2,1.3,0x9a6a3a,.2);R.kasten(2.8,-1.4,2.3,1.4,.2);
  cyl(.42,.05,0xf6f2e8,2.8,1.04,-1.4,g);box(.62,.12,.42,0xd8a860,2.8,1.12,-1.4,g);box(.56,.04,.36,0xc0303a,2.8,1.2,-1.4,g);
  (function(){const f=grp(2.8,1.5,-1.4,g),F=[];for(let i=0;i<7;i++){const q=grp(0,0,0,f);sph(.05,0x1a1a1a,0,0,0,q,1.4,1,1);[-1,1].forEach(s=>sph(.05,0xd8e8f0,0,.03,s*.05,q,1,.2,1.6));F.push(q)}
    bewegt(f,t=>{F.forEach((q,i)=>{const a=t*(2+i*.3)+i*.9;q.position.set(Math.cos(a)*(.3+i*.06),.1+Math.sin(t*3+i)*.15,Math.sin(a*1.3)*(.3+i*.05))})})})();
  /* das Schneiderlein sitzt auf dem Hocker und näht */
  hocker(g,1.2,-1,.6);{const m=mfig(1.2,-1,Math.PI/2,{j:0x4caf6a,h:0x8a6a3a,hr:0xb5651d,s:1.2,hut:'hut',hutf:0x3a6a8a,sitzt:1,y:.65},g);armSchwung(m,'ar',.9,.25,3,0)}R.k(1.2,-1,.6);
  /* Schneiderpuppe, Stoffballen, Garnrolle */
  (function(){const p=grp(-3.4,0,-1.8,g);cyl(.05,1.2,0x4a3a2a,0,.6,0,p);sph(.5,0xc8443a,0,1.5,0,p,1,1.2,.8);cone(.6,.9,0xc8443a,0,.85,0,p);sph(.12,0x8a6a4a,0,2.15,0,p);R.k(-3.4,-1.8,.6)})();
  box(2.4,.6,.9,0x9a6a3a,-4.2,.3,1.4,g,true);[0xe0304a,0x3b8fc4,0xf2c230,0x7a5ab8].forEach((c,i)=>{const s=cyl(.24,1.6,c,-4.2,.82+(i>1?.42:0),1.15+(i%2)*.5-(i>1?.25:0),g);s.rotation.z=Math.PI/2});R.kasten(-4.2,1.4,2.4,1);
  (function(){const s=grp(4.6,0,2.4,g);cyl(.55,.18,0xa8743f,0,.09,0,s,true);cyl(.42,1.2,0x3b8fc4,0,.78,0,s);cyl(.55,.18,0xa8743f,0,1.47,0,s);R.k(4.6,2.4,.7)})();
  [[-5.6,-4.8],[6,-4.4],[-6.4,4.6]].forEach(p=>{const q=R.P(p[0],p[1]);rosenbusch(q[0],q[1],.95)})}
/* ---------- Haus der Bremer Stadtmusikanten ---------- */
function ortBremer(){const R=rahmen('Haus der Bremer Stadtmusikanten'),g=R.g;
  R.sch(0,0,10.5,0x9aa86a,.07);
  blockhaus(g,-1.5,-5,7,5.2,3.6,{dach:0x3a4a3a,licht:1,tuerX:-1});R.kasten(-1.5,-5,7.8,6);
  /* Fenster an der rechten Seite leuchtet; davor stehen die Tiere aufeinander */
  box(.1,1,1.2,0xffe08a,2.12,2.6,-4.4,g);box(.12,1.2,.12,0x5a3a20,2.14,2.6,-4.4,g);
  (function(){const t=grp(3.9,0,-4.4,g);t.rotation.y=Math.PI;const e=eselM(t);e.scale.setScalar(1.15);leben(e);const h=hundM(t);h.position.set(.05,1.72,0);h.scale.setScalar(.95);const k=katzeM(t,0x6a6a72);k.position.set(.1,2.62,0);k.scale.setScalar(1.25);const hh=hahnM(t);hh.position.set(.12,3.38,0);hh.scale.setScalar(1.05);leben(hh);R.k(3.9,-4.4,1.2)})();
  /* Musik: Trommel, Laute, Noten schweben aus dem Fenster */
  (function(){const d=grp(-5.8,0,.6,g);cyl(.6,.8,0xc8443a,0,.4,0,d,true);cyl(.62,.06,0xf6f0e0,0,.82,0,d);for(let i=0;i<6;i++){const a=i/6*6.283;box(.04,.8,.04,0xf2c230,Math.cos(a)*.6,.4,Math.sin(a)*.6,d)}R.k(-5.8,.6,.7)})();
  (function(){const l=grp(-4.4,0,2,g);box(1.6,.5,.5,0x9a6a3a,0,.25,0,l,true);const k=grp(0,.6,0,l);k.rotation.z=.3;sph(.4,0xb8793c,0,0,0,k,1.2,.4,1);cyl(.07,1.1,0x6a4220,.9,.05,0,k).rotation.z=Math.PI/2;R.k(-4.4,2,.9)})();
  (function(){const n=grp(3.6,4.6,-4.4,g),N=[];for(let i=0;i<4;i++){const q=grp(0,0,0,n);sph(.16,0x1a1a2a,0,0,0,q,1.3,1,.6);box(.04,.55,.04,0x1a1a2a,.16,.27,0,q);if(i%2)box(.25,.06,.04,0x1a1a2a,.28,.52,0,q).rotation.z=-.4;N.push(q)}
    bewegt(n,t=>{N.forEach((q,i)=>{const f=(t*.25+i*.25)%1;q.position.set(Math.sin(f*6+i)*.6,f*3.2,f*1.4);q.scale.setScalar(.6+Math.sin(f*Math.PI)*.6)})})})();
  /* Wald ums Haus */
  [[-8,-6,2],[7.8,-7.4,0],[-8.6,-1,1],[8.4,1,5]].forEach(p=>{const q=R.P(p[0],p[1]);baum(q[0],q[1],p[2],1.1)});
  [[-7.6,4.4],[7.4,4.8]].forEach(p=>{const q=R.P(p[0],p[1]);for(let i=0;i<5;i++)farn(q[0]+(nr()-.5)*2,q[1]+(nr()-.5)*2,1.1)})}
/* ---------- Weg von Hans im Glück ---------- */
function ortHans(){const R=rahmen('Weg von Hans im Glück'),g=R.g;
  R.sch(0,0,13.4,0x86bc62,.06);
  /* Trittsteinweg in einer Schlaufe */
  spl([[0,10],[-3,6],[-7,2],[-8,-3],[-5,-8],[0,-10],[5,-8],[8,-3],[7,2],[4,6],[2,9]],1.3).forEach((p,i)=>{if(i%2)return;R.i('box',p[0],.1,p[1],.9,.08,.7,0xc8bea8,i*.7)});
  /* Goldklumpen */
  (function(){const o=grp(-9.6,0,3.4,g);const k=new THREE.Mesh(new THREE.DodecahedronGeometry(1),mat(0xf2c230));k.scale.set(1.1,.8,1);k.position.y=.75;o.add(k);for(let i=0;i<4;i++)sph(.15,0xfff2a0,Math.cos(i*1.6)*.9,.9+(i%2)*.4,Math.sin(i*1.6)*.7,o);R.k(-9.6,3.4,1.2)})();
  /* Pferd, Kuh, Schwein, Gans */
  [[pferdM,-10.4,-3.8,.6,1,0x8a5a32],[kuhM,-6.6,-9.2,.2,1],[schweinM,.4,-11,0,1.1],[gansM,6.4,-9,-.6,1.6]].forEach(q=>{const t=grp(q[1],0,q[2],g);t.rotation.y=q[3];const a=q[0](t,q[5]);a.scale.setScalar(q[4]);leben(a);R.k(q[1],q[2],q[0]===gansM?.6:1.3)});
  /* Schleifstein mit Kurbel */
  (function(){const s=grp(10.4,0,-2.2,g);s.rotation.y=-.4;[-1,1].forEach(z=>box(.2,1.4,.2,0x6a4220,0,.7,z*.5,s));const st=grp(0,1.2,0,s);const r=cyl(.8,.32,0x9a948a,0,0,0,st);r.rotation.x=Math.PI/2;box(.1,.1,1.4,0x4a4a4a,0,0,0,st);box(.08,.5,.08,0x4a4a4a,0,-.25,.72,st);bewegt(st,t=>{st.rotation.z=t*1.5});R.k(10.4,-2.2,1)})();
  /* Brunnen am Ende und Hans mit seinem Bündel */
  brunnenM(g,8,5.6,1,0x8a5a3a);R.k(8,5.6,1.5);
  {const m=rfig(R,4.8,7.4,-.9,{j:0xf2c230,h:0x6a4a2a,hr:0xd8a040,s:1.3,hut:'hut',hutf:0x6a4a2a});const b=grp(0,-.6,.25,m.ar);cyl(.04,1.3,0x6a4220,0,.4,0,b);sph(.3,0xe0605a,0,1.05,0,b)}
  [[-12,8],[11.6,9],[-3,-3],[3,-3]].forEach(p=>{const q=R.P(p[0],p[1]);for(let i=0;i<8;i++)blumeI(q[0]+(nr()-.5)*2.4,q[1]+(nr()-.5)*2.4,i%6)})}
/* ---------- Gänsewiese der Gänsemagd ---------- */
function ortGaense(){const R=rahmen('Gänsewiese der Gänsemagd'),g=R.g;
  R.sch(0,0,13.4,0x9ad070,.06);zaunL(R.x,R.z,13,46,R.b.gap,3.8,0xf2f0e6);
  /* Gänseschar läuft auf der Wiese umher */
  (function(){const H=grp(0,0,0,g),G=[];for(let i=0;i<9;i++){const q=grp(0,0,0,H),a=gansM(q);a.scale.setScalar(1.35);leben(a);G.push(q)}
    bewegt(H,t=>{G.forEach((q,i)=>{const c=i%3,r=3+c*1.6,v=.16+c*.03,a=t*v+i*.75+c,x=1.5+Math.cos(a)*r,z=-.5+Math.sin(a)*r*.75;q.position.set(x,0,z);q.rotation.y=Math.atan2(-Math.cos(a)*r*.75,-Math.sin(a)*r)})})})();
  /* die Gänsemagd mit langen goldenen Haaren sitzt auf einem Stein und kämmt sich */
  felsen(-1,-7.6,1.1,g);R.k(-1,-7.6,1.2);{const m=mfig(-1,-7.4,0,{j:0xf2ead8,hr:0xf2c84a,st:'kurz',lang:1,rock:0x8ab0d8,s:1.3,hut:'krone',sitzt:1,y:1.05},g);armSchwung(m,'ar',2.3,.3,2.2,0)}
  /* Kürdchen jagt seinem Hut hinterher */
  {const m=rfig(R,-6,-2,1.2,{j:0x8a6a4a,h:0x4a4a3a,hr:0xb5651d,s:1.05,arme:2.4});const h=grp(-6,0,-2,g);const hu=grp(0,0,0,h);cyl(.5,.05,0x6a4a2a,0,0,0,hu);cyl(.3,.35,0x6a4a2a,0,.18,0,hu);bewegt(h,t=>{const a=t*.9;hu.position.set(Math.cos(a)*2.4,3.4+Math.sin(t*1.7)*.7,Math.sin(a)*1.6);hu.rotation.set(Math.sin(t*2)*.5,t*2,0)})}
  /* Stall, Trog, Heu */
  stall(...R.P(5.4,-8.4),4.8,3.4,2.6,0xd8c8a8,0xb8442e,R.ry);trog(...R.P(2.2,-6),R.ry);
  (function(){const p=R.P(8.2,-3.4);inst('con',p[0],1,p[1],1.5,2,1.5,0xe8c850);kreis(p[0],p[1],1.4)})();
  [[-9,4],[8,5],[-4,7.4],[9.6,-1]].forEach((p,i)=>{const q=R.P(p[0],p[1]);for(let k=0;k<10;k++)blumeI(q[0]+(nr()-.5)*2.6,q[1]+(nr()-.5)*2.6,(i+k)%6)})}
/* ---------- Haus der sieben Geißlein ---------- */
function ortGeiss(){const R=rahmen('Haus der sieben Geißlein'),g=R.g;
  R.sch(0,0,10.4,0x92c46a,.06);
  fachwerk(g,-.6,-5.4,6.2,4.6,3.8,{dach:0xc8a050,wand:0xf6ecd6,tuerX:-1.2,neig:.8});R.kasten(-.6,-5.4,6.6,5);
  /* große Standuhr neben der Tür (Pendel schwingt) */
  (function(){const u=grp(3.6,0,-2.6,g);box(1.1,3.4,.7,0x8a5a2e,0,1.7,0,u,true);sph(.6,0x8a5a2e,0,3.5,0,u,1,.6,.55);cyl(.38,.05,0xfff8e6,0,2.8,.37,u).rotation.x=Math.PI/2;box(.04,.3,.02,0x1a1a1a,0,2.9,.41,u);box(.22,.04,.02,0x1a1a1a,.08,2.8,.41,u);box(.75,1.5,.04,0xcfe6f0,0,1.3,.37,u);
    const p=grp(0,2.2,.4,u);box(.03,1,.02,0xd8a830,0,-.5,0,p);cyl(.16,.04,0xd8a830,0,-1,0,p).rotation.x=Math.PI/2;bewegt(p,t=>{p.rotation.z=Math.sin(t*2.6)*.35});R.k(3.6,-2.6,.8)})();
  /* Mutter Geiß und ihre sieben Geißlein (sie hüpfen) */
  {const t=grp(-3.4,0,-1,g);t.rotation.y=-.4;const z=ziegeM(t);z.scale.setScalar(1.3);leben(z);R.k(-3.4,-1,1)}
  (function(){const H=grp(0,0,0,g),K=[];for(let i=0;i<7;i++){const a=i/7*6.283,q=grp(.8+Math.cos(a)*2.6,0,1.8+Math.sin(a)*1.7,H);q.rotation.y=-a;const z=ziegeM(q,[0xf2eee4,0xe8dcc8,0xf6f2ea,0xd8c8b0][i%4]);z.scale.setScalar(.62);leben(z);K.push(q)}
    bewegt(H,t=>{K.forEach((q,i)=>{q.position.y=Math.max(0,Math.sin(t*3+i*1.3))*.5})})})();
  /* kleiner Garten mit Kohl */
  (function(){for(let i=0;i<3;i++)for(let k=0;k<4;k++){const q=R.P(-7.6+k*1,-2+i*1.1);kohl(q[0],q[1],.9)}const a=R.P(-7.2,-.4);sperrKasten(a[0],a[1],4.6,4,R.ry)})();
  trog(...R.P(5.8,1.6),R.ry+Math.PI/2);
  [[6.4,-6],[-6.8,-6.4],[-6.4,5],[6.6,5.4]].forEach(p=>{const q=R.P(p[0],p[1]);rosenbusch(q[0],q[1],.9)})}
function etappe2(){ortDorfplatz();ortSchuster();ortSchneider();ortBremer();ortHans();ortGaense();ortGeiss()}
/* ==================== Etappe 4: Landschaft je Gebiet, Kleinteile, Rand ==================== */
const SGX0=-190,SGZ0=-258,SGW=191,SGH=206,SG=new Uint8Array(SGW*SGH);
function sgMark(x,z,r){const i0=Math.max(0,Math.floor((x-r-SGX0)/2)),i1=Math.min(SGW-1,Math.ceil((x+r-SGX0)/2)),j0=Math.max(0,Math.floor((z-r-SGZ0)/2)),j1=Math.min(SGH-1,Math.ceil((z+r-SGZ0)/2));for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const cx=i*2+SGX0,cz=j*2+SGZ0;if((cx-x)*(cx-x)+(cz-z)*(cz-z)<=r*r)SG[j*SGW+i]=1}}
function sgFrei(x,z){const i=Math.round((x-SGX0)/2),j=Math.round((z-SGZ0)/2);return i>=0&&i<SGW&&j>=0&&j<SGH&&!SG[j*SGW+i]}
const TH={};function thFrei(x,z,d){const i=Math.floor(x/8),j=Math.floor(z/8);for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++){const l=TH[(i+a)+'|'+(j+c)];if(l)for(let k=0;k<l.length;k++){const q=l[k];if((q[0]-x)*(q[0]-x)+(q[1]-z)*(q[1]-z)<d*d)return false}}return true}
function thSet(x,z){const k=Math.floor(x/8)+'|'+Math.floor(z/8);(TH[k]=TH[k]||[]).push([x,z])}
function waldBaum(x,z,art,s,kreise){const alt=KREISE;KREISE=kreise!==false;baum(x,z,art,s);KREISE=alt;thSet(x,z)}
function sgFrei2(x,z){return EXTRAZONEN.every(e=>Math.hypot(x-e.x,z-e.z)>e.r+2)}
/* Bäume je Gebiet */
function gebBaum(x,z,geb,s){if(geb==='Wald'){if(nr()<.55){zauberbaum(x,z,s*.85,Math.floor(nr()*4));thSet(x,z)}else waldBaum(x,z,[2,2,0,1][Math.floor(nr()*4)],s)}
  else if(geb==='Dorf'||geb==='Feld'){if(nr()<.4){apfelbaum(x,z,s*.9,nr()<.3?0xf2c230:0xd8302a);thSet(x,z)}else waldBaum(x,z,[0,0,5,1][Math.floor(nr()*4)],s)}
  else if(geb==='Wasser'){if(nr()<.45){weide(x,z,s);thSet(x,z)}else waldBaum(x,z,[3,3,1,0][Math.floor(nr()*4)],s)}
  else if(geb==='Riesen')waldBaum(x,z,[4,2,2,0,1][Math.floor(nr()*5)],s*1.15);
  else waldBaum(x,z,[1,3,0,5][Math.floor(nr()*4)],s)}
/* Trauerweide: Krone mit hängenden Zweigen */
function weide(x,z,s){s=s||1;inst('cyl',x,1.6*s,z,.4*s,3.2*s,.4*s,0x6a5a40);inst('sphT',x,4.4*s,z,2.8*s,1.7*s,2.8*s,0x8ab850);for(let i=0;i<12;i++){const a=i/12*6.283;inst('cyl',x+Math.cos(a)*2.3*s,3*s,z+Math.sin(a)*2.3*s,.18*s,3*s,.18*s,0x9ac85a)}kreis(x,z,.6*s)}
const BACHTEICHE=[];
function fuellen(){
  let ns=6122026;const nr=()=>{ns=(ns*16807)%2147483647;return(ns-1)/2147483646};
  const belegt=[],zaehl={},ORTE2=EXTRAZONEN.concat([{x:0,z:132,r:22},{x:0,z:TORZ,r:12},{x:SEE.x,z:SEE.z,r:SEE.rx+2}],BACHTEICHE);
  const platz=(x,z,r)=>z>TORZ+5+r*.5&&z<GRENZE.z1-3-r*.5&&x>GRENZE.x0+4+r&&x<GRENZE.x1-4-r&&wegAbstand(x,z)>r+.8&&!imSee(x,z,r+1.5)&&!ORTE2.some(e=>Math.hypot(e.x-x,e.z-z)<e.r+r*.8)&&!belegt.some(b=>Math.hypot(b[0]-x,b[1]-z)<b[2]+r*.9)&&
    !BACHS.some(s=>s.some(q=>Math.hypot(q[0]-x,q[1]-z)<r+2.4))&&!colliders.some(c=>Math.hypot(c.x-x,c.z-z)<c.r+r*.75)&&!sperrKaesten.some(k=>Math.hypot(k.x-x,k.z-z)<Math.hypot(k.hb,k.ht)+r*.8)&&!sperrLinien.some(q=>{const vx=q.x2-q.x1,vz=q.z2-q.z1,l=vx*vx+vz*vz||1;let t=((x-q.x1)*vx+(z-q.z1)*vz)/l;t=t<0?0:t>1?1:t;return Math.hypot(x-q.x1-vx*t,z-q.z1-vz*t)<r*.8});
  const streu=(x,z,r,n,fn)=>{for(let i=0;i<n;i++){const a=nr()*6.283,q=Math.sqrt(nr())*r;fn(x+Math.cos(a)*q,z+Math.sin(a)*q,i)}};
  const steh=(fn,x,z,rot,sk,r)=>{const t=fn(scene);t.position.set(x,0,z);t.rotation.y=rot;t.scale.setScalar(sk);lebendig.push({o:t,ph:nr()*6});kreis(x,z,r)};
  const ALLE='DWAFRS';
  const T=[
   /* Name, Radius, Mindestabstand gleicher Art, Gebiete (D Dorf, W Zauberwald, A am Wasser, F Felder, R Riesen, S Schlossgarten), Bauplan */
   ['teich',6.4,120,'DWFR',(x,z)=>{teichBau(x,z,3.9,WASSER);schilfAm(x,z,3.9,0,6.28,9);seerose(x+1,z-.6,1,true);seerose(x-1.4,z+.8,.8,false);for(let i=0;i<2;i++)streif(ente,pendel(spl([[x-1.5,z-1.1],[x+1.1,z-1.5],[x+1.5,z+.8],[x-.8,z+1.5]],1.2),.2),.7,i*5,1.2);froschAuf(x+3.6,.05,z+2,.8)}],
   ['haeuschen',6.6,42,'D',(x,z,k)=>{const r=zumWeg(x,z),C=[[0xb8442e,0xf4ead2],[0x8a5a3a,0xf2e2c0],[0x3a6a8a,0xf6eee0],[0xc8a050,0xf6ecd6]][k%4];fachwerk(scene,x,z,4.8,3.8,3.4,{rot:r,dach:C[0],wand:C[1],kamin:k%2===0});sperrKasten(x,z,5.2,4.2,r);
     const s=Math.sin(r),c=Math.cos(r);for(let i=0;i<6;i++)blumeI(x+s*2.8+c*(i-2.5)*.8,z+c*2.8-s*(i-2.5)*.8,(k+i)%6);apfelbaum(x-c*4.6-s*1,z+s*4.6-c*1,.8)}],
   ['garten',5.2,40,'DF',(x,z,k)=>{const r=zumWeg(x,z),c=Math.cos(r),s=Math.sin(r),L=(a,b)=>[x+a*c+b*s,z-a*s+b*c];
     for(let i=0;i<=12;i++){[[-3.2+i*.53,-2.2],[-3.2+i*.53,2.2]].forEach(p=>{if(Math.abs(p[0])<.6&&p[1]>0)return;const q=L(p[0],p[1]);inst('box',q[0],.45,q[1],.1,.9,.1,0xf2f0e6,r)})}for(let i=0;i<=8;i++)[-3.2,3.2].forEach(a=>{const q=L(a,-2.2+i*.55);inst('box',q[0],.45,q[1],.1,.9,.1,0xf2f0e6,r)});
     for(let i=0;i<3;i++)for(let j=0;j<6;j++){const q=L(-2.5+j*1,-1.3+i*1.1);if(k%3===0)kohl(q[0],q[1],.8);else if(k%3===1){inst('sph',q[0],.25,q[1],.35,.3,.35,0x5aa04a);inst('blm',q[0],.45,q[1],.12,.12,.12,0xe0304a)}else sonnenblume(q[0],q[1],1.8+nr()*.8)}sperrKasten(x,z,6.6,4.6,r)}],
   ['apfel',3.4,20,'DF',(x,z)=>{apfelbaum(x,z,.9+nr()*.3,nr()<.25?0xf2c230:0xd8302a);thSet(x,z);streu(x,z,3,5,(a,b)=>inst('sph',a,.12,b,.14,.14,.14,0xd8302a))}],
   ['waesche',3.4,95,'D',(x,z)=>{const r=nr()*3,c=Math.cos(r),s=Math.sin(r);[-1,1].forEach(q=>{cyl(.07,2.2,0x6a4220,x+c*q*2.4,1.1,z-s*q*2.4,scene,true);kreis(x+c*q*2.4,z-s*q*2.4,.2)});const L=box(4.8,.02,.02,0xf2f0e6,x,2.05,z,scene);L.rotation.y=r;[0xe0605a,0xffffff,0x3b8fc4,0xffd45e,0x4caf6a].forEach((f,i)=>{const b=box(.6,.7,.04,f,x+c*(-1.6+i*.8),1.65,z-s*(-1.6+i*.8),scene);b.rotation.y=r})}],
   ['huehner',3.6,80,'DF',(x,z,k)=>{const r=nr()*6;stall(x,z,2.4,1.8,1.6,0xc8a070,0xb8442e,r);for(let i=0;i<4;i++){const a=r+1+i*.8;steh(i?henneM:hahnM,x+Math.sin(a)*2.6,z+Math.cos(a)*2.6,nr()*6,1,.3)}}],
   ['heu',3.6,55,'DF',(x,z)=>{inst('con',x,1.1,z,1.6,2.2,1.6,0xe8c850);inst('con',x+2.2,.8,z+.8,1.1,1.6,1.1,0xd8b440);kreis(x,z,1.5);kreis(x+2.2,z+.8,1)}],
   ['zauberhain',7.2,22,'W',(x,z)=>{const n=3+Math.floor(nr()*3);for(let i=0;i<n;i++){const a=i*2.3+nr(),q=i?3.8+nr()*2:0;zauberbaum(x+Math.cos(a)*q,z+Math.sin(a)*q,.75+nr()*.4,Math.floor(nr()*4));thSet(x+Math.cos(a)*q,z+Math.sin(a)*q)}streu(x,z,5.5,8,(a,b)=>farn(a,b,1+nr()*.4));streu(x,z,5,6,(a,b)=>pilz(a,b,.9+nr()*.5,0))}],
   ['pilze',3.8,32,'WR',(x,z)=>{for(let i=0;i<4;i++){const a=i*1.6+nr();pilzGross(x+Math.cos(a)*(i?2:0),z+Math.sin(a)*(i?2:0),.9+nr()*.6,i%4)}streu(x,z,3.4,8,(a,b)=>pilz(a,b,.8+nr()*.4))}],
   ['feenring',3.4,100,'WS',(x,z)=>{for(let i=0;i<14;i++){const a=i/14*6.283;pilz(x+Math.cos(a)*2.6,z+Math.sin(a)*2.6,1.1+nr()*.4,0)}const g=grp(x,0,z),L=[];for(let i=0;i<7;i++){const m=new THREE.Mesh(gSph,new THREE.MeshBasicMaterial({color:[0xfff6a0,0xa8f0ff,0xf8b0f0][i%3]}));m.scale.setScalar(.12);g.add(m);L.push(m)}bewegt(g,t=>{L.forEach((m,i)=>{const a=t*.6+i*.9;m.position.set(Math.cos(a)*1.6,.8+Math.sin(t*1.3+i)*.5,Math.sin(a)*1.6)})})}],
   ['tannen',6,40,'WR',(x,z)=>{const n=3+Math.floor(nr()*3);for(let i=0;i<n;i++){const a=i*2.1+nr(),q=i?3+nr()*1.6:0;waldBaum(x+Math.cos(a)*q,z+Math.sin(a)*q,2,.8+nr()*.45)}streu(x,z,5,6,(a,b)=>moos(a,b,1))}],
   ['totholz',4.2,60,'W',(x,z)=>{const r=nr()*6;stamm(x,z,4+nr()*2,r,.5);for(let i=0;i<6;i++)pilz(x+(nr()-.5)*3,z+(nr()-.5)*3,.8+nr()*.5);streu(x,z,4,6,(a,b)=>moos(a,b,1.2));streu(x,z,4,4,(a,b)=>farn(a,b,1))}],
   ['findling',3.6,60,'WR',(x,z)=>{fels(x,z,1.9+nr()*.8);fels(x+2.6,z+1.2,1.1);streu(x,z,3.6,6,(a,b)=>farn(a,b,1.1));streu(x,z,3,4,(a,b)=>moos(a,b,1))}],
   ['farn',4.4,18,'W',(x,z)=>{streu(x,z,4.4,13,(a,b)=>farn(a,b,1+nr()*.6))}],
   ['weiden',5,34,'A',(x,z)=>{weide(x,z,.9+nr()*.3);thSet(x,z);streu(x,z,4,8,(a,b)=>{inst('con',a,.7,b,.08,1.4,.08,0x6a9a4a);inst('cyl',a,1.45,b,.07,.3,.07,0x7a5a3a)})}],
   ['schilf',3,26,'A',(x,z)=>{streu(x,z,2.6,16,(a,b)=>{const h=1.4+nr()*1;inst('con',a,h/2,b,.07,h,.07,0x6a9a4a);if(nr()<.5)inst('cyl',a,h+.1,b,.07,.35,.07,0x7a5a3a)})}],
   ['feld',8.4,30,'F',(x,z,k)=>{const r=zumWeg(x,z),c=Math.cos(r),s=Math.sin(r),L=(a,b)=>[x+a*c+b*s,z-a*s+b*c],art=k%3;for(let i=0;i<6;i++){const q=L(0,-4+i*1.6);inst('box',q[0],.12,q[1],12,.24,1,0x8a6a3a,r);for(let j=0;j<11;j++){const p=L(-5.5+j*1.1,-4+i*1.6);if(art===0)inst('box',p[0],.6,p[1],1,1,.6,0xe8c850,r);else if(art===1)kohl(p[0],p[1],.75);else{inst('sph',p[0],.3,p[1],.4,.32,.4,0x5a9a3a);if(j%3===0)inst('blm',p[0],.55,p[1],.1,.1,.1,0xf2f0e6)}}}sperrKasten(x,z,12,9.6,r)}],
   ['vogelscheuche',3,90,'F',(x,z)=>{const g=grp(x,0,z);g.rotation.y=nr()*6;cyl(.07,2.6,0x6a4220,0,1.3,0,g,true);box(2,.1,.1,0x6a4220,0,2,0,g);box(.9,1,.4,0x8a6a9a,0,1.7,0,g);[-1,1].forEach(s=>box(.5,.3,.3,0x8a6a9a,s*.7,1.95,0,g));sph(.35,0xe8d8a0,0,2.6,0,g);cyl(.6,.06,0xd8b440,0,2.85,0,g);cyl(.3,.4,0xd8b440,0,3.05,0,g);kreis(x,z,.4);const v=sitz(x+.9,2.15,z,1,2,1.1)}],
   ['kuerbisse',4,60,'FR',(x,z)=>{streu(x,z,3.6,9,(a,b)=>kuerbis(a,b,.8+nr()*.7));kreis(x,z,1.4)}],
   ['sonnenblumen',3.6,55,'F',(x,z)=>{streu(x,z,3.4,14,(a,b)=>sonnenblume(a,b,2+nr()*1))}],
   ['riesenblume',4.2,30,'R',(x,z)=>{for(let i=0;i<3;i++){const a=i*2.1+nr(),q=i?2.4:0,bx=x+Math.cos(a)*q,bz=z+Math.sin(a)*q,h=4+nr()*3,f=[0xe0304a,0xf2c230,0xb06ae0,0xf27aa0,0x3b8fc4][Math.floor(nr()*5)];inst('cyl',bx,h/2,bz,.16,h,.16,0x4a8a3a);for(let j=0;j<7;j++){const b=j/7*6.283;inst('sph',bx+Math.cos(b)*.9,h,bz+Math.sin(b)*.9,.7,.18,.7,f)}inst('sph',bx,h+.05,bz,.55,.3,.55,0xf2c230);inst('sph',bx+.6,h*.4,bz,.9,.08,.5,0x4a9a44);kreis(bx,bz,.3)}}],
   ['riesenpilz',4.6,50,'R',(x,z)=>{pilzGross(x,z,2.2+nr()*.8,Math.floor(nr()*4));streu(x,z,4,6,(a,b)=>pilz(a,b,1+nr()*.6))}],
   ['huegel',8,46,'RF',(x,z)=>{const rx=5+nr()*2.4,h=2.2+nr()*1.6;inst('sphT',x,-.4,z,rx,h,rx*.8,0x7ab858);kreis(x,z,rx*.85);streu(x,z,rx*.7,10,(a,b)=>{const d=Math.hypot((a-x)/rx,(b-z)/(rx*.8));if(d<1)blumeI(a,b)})}],
   ['formhecke',4,22,'S',(x,z,k)=>{const r=zumWeg(x,z),c=Math.cos(r),s=Math.sin(r);[-2,2].forEach(q=>{const a=x+c*q,b=z-s*q;cyl(.55,.6,0xc8b8a0,a,.3,b,scene,true);kreis(a,b,.6);if(k%3===0){inst('con',a,1.9,b,.8,2.4,.8,0x2f6a34)}else if(k%3===1){inst('sph',a,1.3,b,.75,.75,.75,0x2f6a34);inst('sph',a,2.3,b,.5,.5,.5,0x2f6a34);inst('sph',a,3,b,.32,.32,.32,0x2f6a34)}else{inst('sph',a,1.4,b,.85,.85,.85,0x2f6a34)}})}],
   ['rosen',3.6,18,'SD',(x,z)=>{streu(x,z,3,5,(a,b)=>rosenbusch(a,b,.9+nr()*.4))}],
   ['springbrunnen',5,80,'S',(x,z)=>{cyl(3,.6,0xd8d0c0,x,.3,z,scene,true);cyl(2.7,.1,WASSER,x,.62,z,scene);cyl(.4,2,0xd8d0c0,x,1.3,z,scene);cyl(1.1,.25,0xd8d0c0,x,2.2,z,scene);const g=grp(x,0,z),W=[];for(let i=0;i<8;i++){const m=sph(.12,0x9ad8f0,0,0,0,g);W.push(m)}bewegt(g,t=>{W.forEach((m,i)=>{const f=(t*.8+i/8)%1,a=i/8*6.283;m.position.set(Math.cos(a)*f*1.6,2.4+f*1.2-f*f*2.4,Math.sin(a)*f*1.6)})});kreis(x,z,3.2)}],
   ['laube',3.4,80,'SD',(x,z)=>{const r=zumWeg(x,z),g=grp(x,0,z);g.rotation.y=r+Math.PI/2;[-1,1].forEach(s=>{box(.15,2.4,.15,0xf2f0e6,s*1.3,1.2,0,g);kreis(x+Math.cos(r)*s*1.3,z-Math.sin(r)*s*1.3,.2)});const b=new THREE.Mesh(new THREE.TorusGeometry(1.3,.09,6,16,Math.PI),mat(0xf2f0e6));b.position.y=2.4;g.add(b);for(let i=0;i<12;i++){const a=i/11*Math.PI;sph(.22,[0xe0304a,0xf27aa0,0x2f6a34][i%3],Math.cos(a)*1.3,2.4+Math.sin(a)*1.3,0,g)}}],
   ['beet',4,34,'SDA',(x,z,k)=>{for(let i=0;i<14;i++){const a=i/14*6.283;inst('sph',x+Math.cos(a)*3,.15,z+Math.sin(a)*3,.4,.25,.35,0xa8a49a)}streu(x,z,2.6,30,(a,b,i)=>blumeI(a,b,(k+(i%3))%6));kreis(x,z,2.4)}],
   ['rast',3.4,90,ALLE,(x,z)=>{tisch(x,z,0);bankW(x,z+1.7,Math.PI);bankW(x,z-1.7,0);mlaterne(x+2.8,z)}],
   ['vogelhaus',2.2,75,'DWAF',(x,z)=>{nistkasten(x,z,2.6,nr()*6);sitz(x+.25,3.05,z,1,Math.floor(nr()*6),1.2);streu(x,z,2,8,(a,b,i)=>blumeI(a,b,i%6))}],
   ['wiese',4,20,ALLE,(x,z,k)=>{const f=k%6;streu(x,z,4,30,(a,b,i)=>{if(i%4)blumeI(a,b,i%7?f:3);else gras(a,b,.6)})}],
   ['busch',2.4,13,ALLE,(x,z)=>{const g=gebAn(x,z);if(g==='S'||g==='Schloss'||nr()<.25)rosenbusch(x,z,1+nr()*.3);else busch(x,z,.9+nr()*.5,[0x3f8a3a,0x2f7a34,0x4a8a3a][Math.floor(nr()*3)]);streu(x,z,2.2,6,(a,b)=>gras(a,b,.5+nr()*.5))}]];
  const KURZ={Dorf:'D',Wald:'W',Wasser:'A',Feld:'F',Riesen:'R',Schloss:'S'};
  let k=0;
  for(const[name,r,ab,gb,fn] of T){zaehl[name]=[];const off=nr()*5;for(let z=TORZ+6+off;z<GRENZE.z1;z+=5)for(let x=GRENZE.x0+4+off;x<GRENZE.x1;x+=5){const xx=x+(nr()-.5)*3.6,zz=z+(nr()-.5)*3.6;if(gb.indexOf(KURZ[gebAn(xx,zz)])<0||zaehl[name].some(q=>Math.hypot(q[0]-xx,q[1]-zz)<ab)||!platz(xx,zz,r))continue;fn(xx,zz,k++);belegt.push([xx,zz,r]);zaehl[name].push([xx,zz]);sgMark(xx,zz,r)}}
  window.__fuellen=Object.fromEntries(Object.entries(zaehl).map(e=>[e[0],e[1].length]));
  /* Blumen und Gras an den Wegrändern */
  NETZ.forEach((q,w)=>{for(let i=3;i<q.s.length-3;i+=4){const a=q.s[i-1],b=q.s[i+1],p=q.s[i],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,sd=(i/4+w)%2?1:-1,x=p[0]-(b[1]-a[1])/l*sd*(q.w/2+1),z=p[1]+(b[0]-a[0])/l*sd*(q.w/2+1);
    if(z<TORZ+4||wegAbstand(x,z)<.4||imSee(x,z,1)||ORTE2.some(e=>Math.hypot(e.x-x,e.z-z)<e.r))continue;for(let j=0;j<3;j++){const a2=x+(nr()-.5)*1.3,b2=z+(nr()-.5)*1.3;if(j)blumeI(a2,b2,(w+Math.floor(i/24))%6);else gras(a2,b2,.5)}}});
}
/* ferne Burg auf einem Hügel (Kulisse hinter dem Rand, ohne Hindernis) */
function burgFern(x,z,s,rot){const g=grp(x,0,z);g.rotation.y=rot||0;inst('sphT',x,-6*s,z,26*s,14*s,20*s,0x6aa850);const y0=7*s;box(10*s,5*s,6*s,0xd8d0c0,0,y0+2.5*s,0,g);[[-5,-3],[5,-3],[-5,3],[5,3]].forEach(p=>{cyl(1.3*s,9*s,0xd8d0c0,p[0]*s,y0+4.5*s,p[1]*s,g);cone(1.7*s,3.4*s,[0x4a6ac8,0xc8443a][(p[0]+p[1]+10)%2?1:0],p[0]*s,y0+10.7*s,p[1]*s,g)});cyl(1.8*s,12*s,0xe6dcc8,0,y0+6*s,0,g);cone(2.3*s,4.4*s,0xd86a9a,0,y0+14.2*s,0,g);return g}
function etappe4(){
  /* ---- Sperr-Raster: Wege, Orte, Eingang, Festplatz, Wasser ---- */
  WEGE.forEach(s=>s.forEach(q=>sgMark(q[0],q[1],4.4)));EXTRAZONEN.forEach(e=>sgMark(e.x,e.z,e.r+3));sgMark(0,130,22);sgMark(0,142,16);sgMark(FEST.x,FEST.z,28);sgMark(0,FEST.z-27,30);for(let z=TORZ-30;z<TORZ+12;z+=2)sgMark(0,z,6);
  BACHS.forEach(s=>s.forEach(q=>sgMark(q[0],q[1],5.2)));for(let a=0;a<6.283;a+=.1)for(let q=0;q<1;q+=.15)sgMark(SEE.x+Math.cos(a)*SEE.rx*q,SEE.z+Math.sin(a)*SEE.rz*q,SEE.rx*.25+3);
  /* ---- Ufer der Bäche: Steine, Farn, Blumen; Fische schwimmen ---- */
  BACHS.forEach((s,k)=>{s.forEach((q,i)=>{if(i%2||i<2)return;const a=s[Math.max(0,i-1)],c=s[Math.min(s.length-1,i+1)],tx=c[0]-a[0],tz=c[1]-a[1],l=Math.hypot(tx,tz)||1,nx=-tz/l,nz=tx/l;[-1,1].forEach(sg=>{const x=q[0]+nx*sg*2.6,z=q[1]+nz*sg*2.6;if(wegAbstand(x,z)<1.5)return;if(nr()<.55)inst('sph',x,.18,z,.4+nr()*.3,.25,.35,0x9aa0a6);if(nr()<.4)farn(q[0]+nx*sg*3.3,q[1]+nz*sg*3.3,1.1);if(nr()<.3){inst('cyl',x-nx*sg*.2,.4,z-nz*sg*.2,.03,.8,.03,0x3f9a46);inst('blm',x-nx*sg*.2,.85,z-nz*sg*.2,.12,.1,.12,0xf2c830)}})});
    const B=pendel(s.filter(q=>Math.abs(q[0])<182),.5);for(let i=0;i<4;i++){const f=fischK(scene,[0x8aa0a8,0x7a9a8a,0xe8862a][i%3]);f.scale.setScalar(.36);fahren(f,B,.8+i*.1,i*B.L/4)}
    libelle(s[Math.floor(s.length/3)][0],s[Math.floor(s.length/3)][1],3,1.3,k+1,0x2a9ad8)});
  /* ---- Leben im See: Enten, Fische, Seerosen, Schilf am Ufer ---- */
  for(let i=0;i<3;i++)streif(ente,bahn(Array.from({length:30},(_,j)=>{const a=j/30*6.283;return[SEE.x+Math.cos(a)*SEE.rx*(.45+i*.12),SEE.z+Math.sin(a)*SEE.rz*(.45+i*.12)]})),.8,i*6,1.3);
  for(let i=0;i<14;i++){const a=nr()*6.283,q=.55+nr()*.35;seerose(SEE.x+Math.cos(a)*SEE.rx*q,SEE.z+Math.sin(a)*SEE.rz*q,1,i%3===0)}
  for(let i=0;i<46;i++){const a=nr()*6.283,x=SEE.x+Math.cos(a)*(SEE.rx+2.2),z=SEE.z+Math.sin(a)*(SEE.rz+2.2);if(wegAbstand(x,z)<1.5)continue;const h=1.4+nr();inst('con',x,h/2,z,.07,h,.07,0x6a9a4a);if(nr()<.5)inst('cyl',x,h+.1,z,.07,.35,.07,0x7a5a3a)}
  libelle(SEE.x-8,SEE.z+4,4,1.4,0,0xd8302a);libelle(SEE.x+9,SEE.z-3,3,1.5,2,0x2a9ad8);
  /* ---- Kleinteile an Haupt- und Rundwegen: Bänke, Laternen, Vogelhäuschen, Kübel ---- */
  (function(){const nahe=(x,z)=>EXTRAZONEN.some(e=>Math.hypot(x-e.x,z-e.z)<e.r+3)||Math.hypot(x,z-130)<22;let n=0;
    NETZ.slice(0,1+RINGE.length).forEach((q,w)=>{for(let i=8;i<q.s.length-8;i+=(w?17:12)){const a=q.s[i-2],b=q.s[i+2],p=q.s[i],tx=b[0]-a[0],tz=b[1]-a[1],l=Math.hypot(tx,tz)||1,sd=n%2?1:-1,x=p[0]-tz/l*sd*(q.w/2+1.6),z=p[1]+tx/l*sd*(q.w/2+1.6);n++;
      if(z<TORZ+5||nahe(x,z)||wegAbstand(x,z)<1||imSee(x,z,2)||!sgFrei2(x,z)||colliders.some(c=>Math.hypot(c.x-x,c.z-z)<c.r+1))continue;const rot=Math.atan2(-tz,tx),f=n%8;
      if(f===0||f===4)bankW(x,z,rot+(sd>0?Math.PI:0));else if(f===1||f===5)mlaterne(x,z);else if(f===2)nistkasten(x,z,2.6,rot);else if(f===3)kuebel(x,z);else if(f===6)rosenbusch(x,z,1);else{stumpf(x,z,1);pilz(x+.9,z+.4,1,0)}}})})();
  /* ---- Gruppen zwischen den Orten ---- */
  fuellen();
  /* ---- einzelne Bäume in den Lücken, je Gebiet anders ---- */
  let n=0,t=0;while(n<150&&t++<16000){const x=GRENZE.x0+8+nr()*(GRENZE.x1-GRENZE.x0-16),z=TORZ+6+nr()*(GRENZE.z1-TORZ-18);if(!sgFrei(x,z)||wegAbstand(x,z)<3.5||imSee(x,z,4)||!thFrei(x,z,9))continue;gebBaum(x,z,gebAn(x,z),.85+nr()*.5);n++}
  /* ---- Außenrand: Bäume, dahinter Hügel mit Wald und fernen Burgen ---- */
  const ART=[0,0,1,2,2,5,3];
  for(let x=-186;x<=186;x+=7+nr()*5){const z1=GRENZE.z1-2-nr()*6;if(Math.abs(x)>13&&wegAbstand(x,z1)>3)waldBaum(x,z1,ART[Math.floor(nr()*7)],1.1+nr()*.5);waldBaum(x,GRENZE.z0+3+nr()*5,ART[Math.floor(nr()*7)],1.2+nr()*.4,false)}
  for(let z=-254;z<=148;z+=7+nr()*5){[-1,1].forEach(s=>{const x=s*(186-nr()*5);if(wegAbstand(x,z)>3&&!BACHS.some(b=>b.some(q=>Math.hypot(q[0]-x,q[1]-z)<4)))gebBaum(x,z,z>TORZ?gebAn(x,z):'Schloss',1.1+nr()*.5)})}
  [[-242,-150,60,14,40],[-248,-40,50,18,46],[-236,70,56,12,40],[-210,180,46,10,40],[-80,200,58,12,30],[60,204,54,14,32],[200,180,48,11,40],[242,80,58,16,44],[246,-40,52,13,42],[238,-160,60,15,40],[120,-290,70,16,30],[-120,-290,70,14,30],[0,-306,60,18,30]].forEach(h=>{inst('sphT',h[0],-2,h[1],h[2]*.6,h[3],h[4]*.6,0x5f9a46);for(let i=0;i<14;i++){const a=nr()*6.283,q=Math.sqrt(nr())*.8,x=h[0]+Math.cos(a)*q*h[2]*.55,z=h[1]+Math.sin(a)*q*h[4]*.55,y=h[3]*Math.sqrt(Math.max(0,1-q*q))-3,s=1.8+nr()*.8;if(nr()<.5){inst('cyl',x,y+1.2*s,z,.3*s,2.4*s,.3*s,0x5a3a26);inst('con',x,y+4*s,z,2.4*s,5*s,2.4*s,0x2a5e3a)}else{inst('cyl',x,y+1.5*s,z,.4*s,3*s,.4*s,0x6a4a30);inst('sph',x,y+5*s,z,2.8*s,2.2*s,2.8*s,0x3f8a3a)}}});
  burgFern(-262,-110,1.3,.6);burgFern(268,30,1.1,-.8);burgFern(-150,240,1,.2);burgFern(150,-320,1.2,0);
  /* Kulisse im Norden (Schlosspark): Bäume nur abseits der Bühne */
  t=0;n=0;while(n<70&&t++<6000){const x=GRENZE.x0+8+nr()*(GRENZE.x1-GRENZE.x0-16),z=GRENZE.z0+8+nr()*(TORZ-GRENZE.z0-12);if(!sgFrei(x,z)||!thFrei(x,z,7))continue;if(nr()<.5){inst('con',x,2.2,z,1,4.4,1,0x2f6a34);inst('cyl',x,.3,z,.6,.6,.6,0xc8b8a0);kreis(x,z,.8)}else waldBaum(x,z,[1,3,0][Math.floor(nr()*3)],1,Math.abs(x)<70);n++}
  /* ferne Bäume hinter der Grenze (ohne Hindernis) */
  for(let i=0;i<50;i++){const a=nr()*6.283,rx=210+nr()*30,x=Math.cos(a)*rx,z=-50+Math.sin(a)*rx*1.15;if(Math.abs(x)<192&&z>-260&&z<154)continue;const s=1.6+nr()*.8;if(nr()<.6){inst('cyl',x,1.2*s,z,.3*s,2.4*s,.3*s,0x5a3a26);inst('con',x,4*s,z,2.4*s,5*s,2.4*s,0x2a5e3a)}else{inst('cyl',x,1.5*s,z,.4*s,3*s,.4*s,0x6a4a30);inst('sph',x,5*s,z,2.8*s,2.2*s,2.8*s,0x3f8a3a)}}
  /* ---- Unterwuchs (locker, nur abseits der Wege) ---- */
  const zuf=(fn,anz,geb)=>{let k=0,tt=0;while(k<anz&&tt++<anz*14){const x=GRENZE.x0+6+nr()*(GRENZE.x1-GRENZE.x0-12),z=TORZ+5+nr()*(GRENZE.z1-TORZ-12);if(!sgFrei(x,z)||wegAbstand(x,z)<1.5||imSee(x,z,1.5))continue;if(geb&&geb.indexOf(gebAn(x,z))<0)continue;fn(x,z);k++}};
  zuf((x,z)=>farn(x,z,1+nr()*.5),140,['Wald','Riesen']);zuf((x,z)=>moos(x,z,1+nr()),120,['Wald']);zuf((x,z)=>pilz(x,z,.8+nr()*.6,Math.floor(nr()*3)),140,['Wald','Riesen']);zuf((x,z)=>gras(x,z,.6+nr()*.5),420);zuf((x,z)=>blumeI(x,z),320);zuf((x,z)=>rosenbusch(x,z,.8),60,['Schloss','Dorf']);
  zuf((x,z)=>{if(thFrei(x,z,3)){stumpf(x,z,.8+nr()*.5);thSet(x,z)}},18,['Wald'])}
/* ==================== Etappe 5: Bewegung, Märchenfiguren auf den Wegen, Finale ==================== */
/* Märchenfigur geht auf Bahn B; o wie bei mfig */
function wandelt(B,v,ph,o){const w=grp(0,0,0);const m=mfig(0,0,Math.PI/2,Object.assign({s:1.25},o),w);
  vmVerschm(m.bl);m.bl.userData.frei=1;vmVerschm(m.br);m.br.userData.frei=1;vmVerschm(m.g);
  w.userData.anim=t=>{const q=Math.sin(t*6+ph)*.7;m.bl.rotation.x=q;m.br.rotation.x=-q};fahren(w,B,v,ph*B.L/6.3);return w}
function etappe5(){
  /* ---- Wolken ---- */
  for(let i=0;i<6;i++){const g=grp(0,48+nr()*10,0);for(let k=0;k<2;k++)sph(1,0xffffff,(k-.5)*4+nr()*2,nr()*1.5,(nr()-.5)*4,g,5+nr()*2,2+nr(),3+nr()*2);const x0=nr()*600,z=-240+nr()*400,v=1.2+nr()*1.4;bewegt(g,t=>{g.position.x=((x0+t*v)%600+600)%600-300;g.position.z=z})}
  /* ---- Vögel am Himmel ---- */
  [[-100,80,30,12,0,.3,0],[90,-60,34,13,2,.28,1],[-60,-120,28,11,4,.33,2],[110,60,26,14,1,.35,3],[0,0,40,15,3,.25,4],[-130,-20,24,10,5,.32,0]].forEach(f=>flieger(f[0],f[1],f[2],f[3],f[4],f[5],SV[f[6]][0],SV[f[6]][1]));
  /* ---- Wege für Figuren und Tiere ---- */
  const NS=NETZ.slice(0,1+RINGE.length).map(q=>q.s.filter(p=>p[1]>TORZ+4&&p[1]<GRENZE.z1-8));
  const hw=z0=>NS[0].filter(q=>q[1]<=z0[0]&&q[1]>=z0[1]),rg=(i,a,b)=>NS[i+1].slice(Math.floor(a*NS[i+1].length),Math.floor(b*NS[i+1].length));
  /* ---- Märchenfiguren und Besucherkinder auf den Wegen ---- */
  const FIG=[
    {j:0xd02a2a,hr:0xe8c24a,st:'zoepfe',rock:0xd02a2a,hut:'kapuze',korb:1,s:1.05},
    {j:0xf2c230,h:0x6a4a2a,hr:0xd8a040,hut:'hut',hutf:0x6a4a2a},
    {j:0x3b6fc4,hr:0x1a1414,st:'kurz',lang:1,rock:0xf2c230,s:1.25},
    {j:0xf27aa0,hr:0xe8c24a,lang:1,rock:0xf27aa0,hut:'krone',s:1.25},
    {j:0x3b6fc4,h:0xf2f0e6,hr:0x6b4626,hut:'krone',s:1.35},
    {j:0x4a8a3a,h:0x6a4a2a,hr:0xd8d8d8,hut:'zipfel',bart:1,s:.7},
    {j:0xc8443a,h:0x6a4a2a,hr:0xd8d8d8,hut:'zipfel',hutf:0x3b6fc4,bart:1,s:.7},
    {j:0x6a8a4a,h:0x4a4a3a,hr:0x6b4626,s:1.05},
    {j:0xe0605a,hr:0xe8c24a,st:'zoepfe',rock:0x7a5ab8,s:1.0},
    {j:0xf2ead8,h:0x8a7a6a,hr:0x9a9a9a,hut:'muetze',schuerze:1,s:1.35},
    {j:0x7a5ab8,hr:0xb5651d,st:'pferd',rock:0x3b8fc4,s:1.3},
    {j:0x4caf6a,h:0x8a6a3a,hr:0xb5651d,hut:'hut',hutf:0x3a6a8a,s:1.2}];
  const JK=[0xe0605a,0x4caf6a,0xb06ae0,0xf59e3f,0x2fb5a8,0xffd45e,0x3b8fc4,0x9b6fd0],HR=[0x6b4626,0xe8c24a,0x2a1d14,0xb5651d,0x1b1410,0x8a6a4a],ST=['kurz','zoepfe','cap','pferd'],RU=[0xb83a2e,0x3b6fc4,0x4a6a3a,null,0xe0a030,null];
  let k=0;NS.forEach((r,i)=>{if(r.length<8)return;const B=pendel(r,i?1.1:1.3);const anz=i===0?5:(r.length>110?2:1);for(let j=0;j<anz;j++){const o=(k+j)%2===0?FIG[(k*5+j)%FIG.length]:{j:JK[(k*3+j)%8],hr:HR[(k+j*2)%6],st:ST[(k+j)%4],ruck:RU[(k+j)%6],s:1.05};wandelt(B,1.9+((k+j)%3)*.4,j*2.1+i,o);k++}});
  /* Hänsel und Gretel gehen zusammen; Prinz Quak hüpft auf dem Hauptweg */
  (function(){const B=pendel(rg(1,.1,.7),1.2);wandelt(B,1.7,0,{j:0x6a8a4a,h:0x4a4a3a,hr:0xe8c24a,s:1.05});wandelt(B,1.7,.5,{j:0xe0605a,hr:0xe8c24a,st:'zoepfe',rock:0x3b6fc4,s:1.0});
    const E=pendel(hw([130,40]),2.4);const w=grp(0,0,0),q=quakM(w);q.scale.setScalar(2.6);w.userData.anim=t=>{if(q.userData.anim)q.userData.anim(t)};fahren(w,E,2.4,E.L*.35)})();
  /* ---- Tiere streifen umher ---- */
  for(let i=0;i<5;i++)streif(gansM,pendel(rg(0,.1,.5),.8),1.1,i*1.3,1.3);
  streif(p=>katzeM(p,0xe8862a),pendel(rg(10,.1,.4),.6),1.4,0,1.3);streif(hundM,pendel(rg(11,0,.6),.8),1.8,3,1);streif(hundM,pendel(rg(2,.2,.7),.8),1.8,9,1);
  streif(p=>rehM(p,false),pendel(rg(1,.4,.9),.9),1,0,1.05);streif(p=>rehM(p,true),pendel(rg(1,.4,.9),1.5),1,5,.6);streif(fuchsM,pendel(rg(5,0,1),.7),1.6,4,1.1);
  streif(haseM,pendel(rg(12,.1,.6),.6),1.8,0,1.3);streif(haseM,pendel(rg(13,0,.6),.6),1.8,8,1.3);streif(igel,pendel(rg(3,0,1),.6),.5,0,1.8);streif(igel,pendel(rg(16,0,1),.6),.5,6,1.8);
  streif(eichM,pendel(rg(6,0,1),1.6),2.2,0,2.2);streif(p=>schweinM(p),pendel(rg(13,.4,1),.9),.9,2,1);streif(p=>ziegeM(p),pendel(rg(10,.4,.9),.9),1,4,1.1);
  /* ---- Schmetterlinge und Bienen ---- */
  [[-60,90,0xf6d030],[50,90,0xf08a2a],[-100,40,0xffffff],[120,80,0xf6d030],[140,-20,0xf08a2a],[100,-120,0xffffff],[-80,-120,0xf6d030],[-130,-40,0xf08a2a],[-20,-60,0xffffff],[60,30,0xf6d030]].forEach((f,i)=>{falter(f[0],f[1],5,1.5+(i%3)*.4,i*1.7,f[2]);if(i%3===0)falter(f[0]+3,f[1]-2,4,1.9,i+1,0xf47ab0)});
  [[-30,96],[30,96],[-40,120],[40,120],[130,90]].forEach((p,i)=>biene(p[0],p[1],2.5,1.5,i,i%2===1));
  /* ---- Glühwürmchen und Feen-Lichter am Abend (erscheinen beim Finale) ---- */
  (function(){const N=260,pos=new Float32Array(N*3),bas=[];for(let i=0;i<N;i++){const x=(nr()-.5)*120,z=-246+nr()*80,y=.6+nr()*6;bas.push([x,y,z,nr()*6,.3+nr()*.5]);pos.set([x,y,z],i*3)}
    const c=document.createElement('canvas');c.width=c.height=32;const cx=c.getContext('2d'),gr=cx.createRadialGradient(16,16,0,16,16,16);gr.addColorStop(0,'rgba(255,255,220,1)');gr.addColorStop(.4,'rgba(255,214,250,.7)');gr.addColorStop(1,'rgba(255,214,250,0)');cx.fillStyle=gr;cx.fillRect(0,0,32,32);
    const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));const pm=new THREE.PointsMaterial({color:0xfff0ff,size:1.6,map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:0}),pt=new THREE.Points(geo,pm);pt.frustumCulled=false;pt.visible=false;scene.add(pt);
    lebendig.push({o:{userData:{anim:t=>{const a=(typeof abend==='number')?abend:0;pt.visible=a>.05;if(!pt.visible)return;pm.opacity=Math.min(1,a)*(.75+Math.sin(t*3)*.25);for(let i=0;i<N;i++){const b=bas[i];pos[i*3]=b[0]+Math.sin(t*b[4]+b[3])*2.5;pos[i*3+1]=b[1]+Math.sin(t*b[4]*1.7+b[3])*.8;pos[i*3+2]=b[2]+Math.cos(t*b[4]+b[3])*2.5}geo.attributes.position.needsUpdate=true}}},ph:0})})();
}
/* Parade beim Finale: Prinz Quak, Märchenfiguren und Tiere */
function paradeBauen(){const Q=p=>{const g=quakM(p);g.scale.setScalar(2.6);return g},F=o=>p=>{const w=grp(0,0,0,p);mfig(0,0,Math.PI/2,o,w);return w};
  const liste=[[Q,1],[F({j:0xf27aa0,hr:0xe8c24a,lang:1,rock:0xf27aa0,hut:'krone',s:1.25}),1],[F({j:0x3b6fc4,h:0xf2f0e6,hr:0x6b4626,hut:'krone',s:1.35}),1],[F({j:0xd02a2a,hr:0xe8c24a,st:'zoepfe',rock:0xd02a2a,hut:'kapuze',korb:1,s:1.05}),1],
    [p=>eselM(p),1.1],[hundM,1],[p=>katzeM(p),1.3],[p=>hahnM(p),1.2],[F({j:0x4a8a3a,h:0x6a4a2a,hr:0xd8d8d8,hut:'zipfel',bart:1,s:.7}),1],[gansM,1.4],[p=>ziegeM(p),1],[p=>schweinM(p),1],[F({j:0x3b6fc4,hr:0x1a1414,lang:1,rock:0xf2c230,s:1.25}),1]];
  liste.forEach((f,i)=>{const o=f[0](scene);o.position.set(-20-i*3.8,0,FEST.z+2);o.scale.multiplyScalar(f[1]);parade.push({o,i})})}
/* ==================== Etappe 3: Zauberwald, Teil 1 (5 Orte) ==================== */
/* Lokale Koordinaten je Ort: +z zeigt zum Stichweg (Eingang). Der Streifen |x|<2.5 vom Eingang bis etwa zur Mitte bleibt frei. */
/* Hilfen (Präfix wa1) */
/* Bäume und Waldboden rund um einen Ort (lokale Punkte, a = Art: 0..3 Zauberbaum, 4 Laubbaum, 5 Tanne) */
function wa1Wald(R,L,s){L.forEach((p,i)=>{const q=R.P(p[0],p[1]),a=p[2]==null?i%6:p[2];if(a<4)zauberbaum(q[0],q[1],(s||.75)*(.9+(i%3)*.08),a);else baum(q[0],q[1],a===4?0:2,(s||1)*(1+(i%2)*.15))})}
function wa1Boden(R,L,n){L.forEach((p,i)=>{const q=R.P(p[0],p[1]);for(let k=0;k<(n||4);k++){const x=q[0]+(nr()-.5)*2.4,z=q[1]+(nr()-.5)*2.4;if(k%3===0)pilz(x,z,.8+nr()*.4,(i+k)%3);else if(k%3===1)farn(x,z,1+nr()*.4);else moos(x,z,.9+nr()*.5)}})}
/* Vogel, der pickt (lokal in par) */
function wa1Picker(par,x,z,rot,k,s,ph){const w=grp(x,0,z,par);w.rotation.y=rot;const p=grp(0,0,0,w);vogelM(p,SV[k][0],SV[k][1],s||1.6);bewegt(p,t=>{const u=Math.pow(Math.max(0,Math.sin(t*3.2+ph)),3);p.rotation.z=-u*.75;p.position.x=u*.05});return w}
/* Holzbündel aus Reisig mit zwei Schnüren */
function wa1Buendel(par,x,y,z,rot){const g=grp(x,y,z,par);g.rotation.y=rot||0;[[0,.12,0],[0,.12,.2],[0,.12,-.2],[0,.3,.1],[0,.3,-.1]].forEach((p,i)=>{const c=cyl(.07,1.7-i*.08,i%2?0x7a5a3a:0x8a6a42,p[0],p[1],p[2],g);c.rotation.z=Math.PI/2});[-.5,.5].forEach(q=>{const b=cyl(.33,.08,0xc8b070,q,.2,0,g);b.rotation.z=Math.PI/2});return g}
/* Herz aus Lebkuchen (zeigt nach +z) */
function wa1Herz(par,x,y,z,s,col,rot){const g=grp(x,y,z,par);g.rotation.y=rot||0;[-1,1].forEach(q=>sph(.3*s,col,q*.2*s,.1*s,0,g,1,1,.3));const b=box(.43*s,.43*s,.18*s,col,0,-.13*s,0,g);b.rotation.z=Math.PI/4;sph(.08*s,0xfdf8f0,0,.05*s,.1*s,g,1,1,.4);return g}
/* kleines Haus (Wand, Giebeldach, Tür, zwei Fenster mit Läden und Blumenkasten, Kamin) */
function wa1Haeuschen(par,x,z,w,d,hh,o){o=o||{};const g=grp(x,0,z,par),wa=o.wand||0xf6ecd6,la=o.laden||0x3a7a4a;
  box(w+.3,.35,d+.3,0x8a8278,0,.17,0,g,true);box(w,hh,d,wa,0,.35+hh/2,0,g,true);giebel(g,w,d,hh+.35,o.dach||0x9a4a32,wa,o.neig||.72);
  box(1.05,1.85,.12,o.tuer||0x7a4a2a,0,1.27,d/2+.06,g);box(1.25,.14,.16,0x5a3a22,0,2.25,d/2+.08,g);sph(.06,0xe8c050,.32,1.25,d/2+.14,g);box(1.4,.18,.7,0x9a948a,0,.09,d/2+.35,g);
  [-1,1].forEach(s=>{const fx=s*w*.3;box(.85,.8,.08,0xcfe6f0,fx,1.9,d/2+.04,g);box(.95,.08,.1,0xf6f0e0,fx,1.9,d/2+.06,g);[-1,1].forEach(q=>box(.4,.85,.06,la,fx+q*.66,1.9,d/2+.05,g));box(.95,.2,.28,0x9a5a30,fx,1.4,d/2+.16,g);[-.28,0,.28].forEach((q,j)=>sph(.12,BLF[(j+(s>0?2:0))%6],fx+q,1.56,d/2+.18,g))});
  if(o.kamin!==false){box(.55,1.6,.55,0x9a5a4a,w*.26,hh+1.4,-d*.15,g,true)}return g}

/* ---------- Kieselsteinpfad von Hänsel und Gretel ---------- */
function ortKieselpfad(){const R=rahmen('Kieselsteinpfad von Hänsel und Gretel'),g=R.g;
  R.sch(0,0,12.6,0x5f8a40,.05);
  /* Waldpfad schlängelt sich vom Eingang nach hinten, links und rechts weiße Kiesel */
  const W=spl([[0,13],[-.8,8.5],[1.2,4],[-.6,0],[-2.6,-4.4],[-1.2,-8.2],[1.8,-10.4]],1);
  W.forEach((p,i)=>R.i('cyl',p[0],.07,p[1],1.2,.04,1.2,0x9a8058));
  W.forEach((p,i)=>{if(i%2)return;const a=W[Math.max(0,i-1)],b=W[Math.min(W.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/l,nz=(b[0]-a[0])/l;[-1,1].forEach(s=>{const o=.95+((i*7)%3)*.12;R.i('sph',p[0]+nx*o*s,.08,p[1]+nz*o*s,.17,.1,.13,0xf6f6f0,i)})});
  /* einige Kiesel leuchten im Licht (hell, ohne Schatten) */
  (function(){const M=new THREE.MeshBasicMaterial({color:0xffffff}),G=grp(0,0,0,g);[[.9,9],[-1.7,7],[2.1,4.6],[.4,2.2],[-1.4,.2],[.3,-1.8],[-3.4,-3.6],[-1.6,-5.4],[-.3,-8],[-2.1,-8.9]].forEach(p=>{const m=new THREE.Mesh(gSph,M);m.scale.set(.15,.09,.12);m.position.set(p[0],.1,p[1]);G.add(m)})})();
  /* Brotkrumen auf dem Pfad, drei Vögel picken */
  for(let i=0;i<16;i++){const a=i*2.3,q=.3+(i%4)*.35;R.i('sph',-.8+Math.cos(a)*q,.05,-1.4+Math.sin(a)*q,.07,.05,.06,i%3?0xd8a860:0xc08a48,a)}
  wa1Picker(g,-1.5,-1.2,.3,2,1.7,0);wa1Picker(g,.1,-1.9,2.6,0,1.6,1.7);wa1Picker(g,-.6,-.4,-1.4,1,1.5,3.1);
  /* ein Vogel fliegt Kreise über dem Pfad */
  (function(){const f=grp(0,0,0,g),v=grp(0,0,0,f);vogelM(v,SV[4][0],SV[4][1],1.8);bewegt(f,t=>{const a=t*.7;f.position.set(Math.cos(a)*4,4.2+Math.sin(t*1.3)*.5,-2+Math.sin(a)*3);f.rotation.y=Math.atan2(-Math.cos(a)*3,-Math.sin(a)*4);v.rotation.x=Math.sin(t*9)*.15})})();
  /* Hänsel legt Kiesel, Gretel trägt den Korb mit Brot */
  {const m=rfig(R,-3.4,-6.6,.5,{j:0x4a7a3a,h:0x6a4a2a,hr:0xe8c24a,s:1.15,hut:'hut',hutf:0x5a6a3a});armSchwung(m,'ar',.5,.55,2.4,0);sph(.22,0xc8b48a,.35,1.05,.15,m.g,1,1.2,.8);
    const k=grp(0,-.82,.1,m.ar);sph(.09,0xffffff,0,0,0,k,1,.7,1)}
  {const m=rfig(R,-.6,-9.4,.3,{j:0xf2ead8,rock:0xc8443a,hr:0xd8a040,st:'zoepfe',schuerze:1,korb:1,s:1.1,hut:'kopftuch',hutf:0x3b6fc4});const b=grp(0,-.78,.15,m.al);sph(.16,0xc8863a,0,0,0,b,1.6,.8,1)}
  /* Holzbündel, Baumstumpf mit Eichhörnchen, Hase */
  wa1Buendel(g,4.6,0,-6.4,.6);wa1Buendel(g,5.2,0,-5.2,-.3);wa1Buendel(g,4.9,.42,-5.8,.2);R.k(4.9,-5.8,1.1);
  (function(){const q=R.P(-5.4,1.4);stumpf(q[0],q[1],1.1);const e=grp(q[0],.79,q[1]);e.rotation.y=R.ry+.8;const a=eichM(e);a.scale.setScalar(1.6);leben(a)})();
  (function(){const t=grp(5.4,0,1.6,g);t.rotation.y=2.4;const h=haseM(t);h.scale.setScalar(1.05);leben(h);R.k(5.4,1.6,.5)})();
  /* moosige Felsen, umgestürzter Stamm */
  felsen(...R.P(-7.4,-1.8),1.1);felsen(...R.P(6.4,-1.6),.8);R.k(6.4,-1.6,.8);{const q=R.P(6.8,-9.4);stamm(q[0],q[1],4.2,R.ry+.5,.45);for(let i=0;i<4;i++)pilz(q[0]+(nr()-.5)*2.2,q[1]+(nr()-.5)*1.4,.9,i%3)}
  /* dichter Wald ringsherum */
  wa1Wald(R,[[-7,9.6,4],[-10.6,5],[-12.4,-.4,0],[-11.4,-6,5],[-8.2,-10.4,1],[-3.6,-12.4,4],[5.2,-12,2],[9.4,-8.4,5],[12,-3.4,4],[12.2,2.4,3],[10.2,7.2,5],[6.6,10.2,4],[-6.4,4.6,5],[6.2,5.6,1]],.72);
  wa1Boden(R,[[-4.4,9],[4.6,9.6],[-8.6,2],[8.8,-1],[-7.4,-7.4],[7.4,-5],[-2.4,-11.6],[2.6,-12],[-4.6,-3],[3.6,-2.4]],4)}

/* ---------- Lebkuchenhaus ---------- */
function ortLebkuchen(){const R=rahmen('Lebkuchenhaus'),g=R.g,LB=0xb8763a,ZG=0xfdf8f0,SO=0x5a2a12,HZ=-5.6,w=6.4,d=5,hh=3.4,a=.75;
  R.sch(0,-1,11.6,0x7cb85a,.05);
  /* Haus aus Lebkuchen auf einem Sockel aus Schokolade, Dach aus Schokolade mit Zuckerguss */
  const h=grp(0,0,HZ,g);box(w+.3,.3,d+.3,SO,0,.15,0,h,true);box(w,hh,d,LB,0,.3+hh/2,0,h,true);giebel(h,w,d,hh+.3,0x6a3a1e,LB,a);R.kasten(0,HZ,w+.6,d+.6);
  const y0=hh+.3,rh=d/2*Math.tan(a),l=d/2/Math.cos(a)+.35;
  [-1,1].forEach(s=>{const ez=HZ+s*(d/4+Math.cos(a)*l/2),ey=y0+rh/2-Math.sin(a)*l/2;box(w+.8,.24,.32,ZG,0,ey,ez-HZ,h);
    for(let i=0;i<17;i++){const x=-w/2-.2+i*(w+.4)/16;R.i('sph',x,ey-.17-(i%2)*.06,ez,.1,.16+(i%3)*.04,.1,ZG)}
    for(let i=0;i<16;i++){const u=-l*.32+((i*5)%4)*l*.2,x=-w/2+.2+((i*7)%16)*(w-.4)/15,th=s*a;R.i('sph',x,y0+rh/2-u*Math.sin(th)+.13*Math.cos(th),HZ+s*d/4+u*Math.cos(th)+.13*Math.sin(th),.17,.12,.17,[0xe0304a,0x3b8fc4,0xf2c230,0x4caf6a,0xf47ab0,0xffffff][i%6],i)}});
  box(w+.8,.26,.5,ZG,0,y0+rh+.12,0,h);for(let i=0;i<9;i++)R.i('sph',-w/2+i*w/8,y0+rh+.34,HZ,.16,.16,.16,i%2?0xe0304a:0xffffff);
  /* Zuckerguss an den Ecken und als Wellenband */
  [[-1,1],[1,1],[-1,-1],[1,-1]].forEach(p=>box(.22,hh,.22,ZG,p[0]*w/2,.3+hh/2,p[1]*d/2,h));box(w+.1,.16,.06,ZG,0,hh+.05,d/2+.02,h);[-1,1].forEach(s=>box(.06,.16,d,ZG,s*(w/2+.02),hh+.05,0,h));
  /* Tür aus Schokolade mit Bonbon-Knauf, Keks über der Tür */
  box(1.2,2,.12,SO,0,1.3,d/2+.06,h);box(1.4,.14,.16,ZG,0,2.36,d/2+.08,h);[-1,1].forEach(s=>box(.12,2,.16,ZG,s*.66,1.3,d/2+.08,h));sph(.11,0xe0304a,.36,1.3,d/2+.16,h);
  {const k=cyl(.48,.12,0xd8a050,0,2.95,d/2+.08,h);k.rotation.x=Math.PI/2}for(let i=0;i<5;i++)R.i('sph',Math.cos(i*1.26)*.3,2.95+Math.sin(i*1.26)*.3,HZ+d/2+.15,.07,.07,.05,[0xe0304a,0xffffff,0x3b8fc4,0xf2c230,0x4caf6a][i]);
  /* Fenster aus Zuckerglas mit Zuckerguss-Rahmen */
  [-1,1].forEach(s=>{const fx=s*1.95;box(1.15,1.15,.06,ZG,fx,2.05,d/2+.03,h);box(.9,.9,.08,0xffe28a,fx,2.05,d/2+.05,h);R.i('box',fx,2.05,HZ+d/2+.1,.07,.9,.04,ZG);R.i('box',fx,2.05,HZ+d/2+.1,.9,.07,.04,ZG);
    box(.08,.9,.9,0xffe28a,s*(w/2+.02),2.05,-.6,h)});
  /* Lebkuchenherzen an den Wänden */
  wa1Herz(h,-1.95,1,d/2+.08,1.1,0xd8302a);wa1Herz(h,1.95,1,d/2+.08,1.1,0xc8863a);wa1Herz(h,-w/2-.06,1.6,1,1.3,0xc8863a,-Math.PI/2);wa1Herz(h,w/2+.06,1.6,1.2,1.3,0xd8302a,Math.PI/2);
  /* bunte Schokolinsen auf den Wänden */
  for(let i=0;i<22;i++){const f=i<12,x=f?-w/2+.35+(i%6)*(w-.7)/5:(i%2?-1:1)*(w/2+.03),y=f?(i<6?.65:3.2):.7+((i*3)%5)*.55,z=f?d/2+.04:-d/2+.5+((i*7)%9)*(d-1)/8;if(f&&Math.abs(x)<.9)continue;R.i('sph',x,y,HZ+z,.12,.12,.12,BLF[i%6])}
  /* Schornstein aus Schokoriegeln */
  box(.75,1.7,.75,SO,1.8,y0+rh*.6+.6,-1,h,true);box(.9,.22,.9,ZG,1.8,y0+rh*.6+1.5,-1,h);
  /* Zaun aus Zuckerstangen mit rosa Zuckerguss-Latte, Lücke am Eingang */
  [[[-3,3],[-8,1],[-8.4,-9.6]],[[3,3],[8,1],[8.4,-9.6]]].forEach(Z=>{for(let k=0;k<Z.length-1;k++){const A=Z[k],B=Z[k+1],L=Math.hypot(B[0]-A[0],B[1]-A[1]),n=Math.round(L/.75),ry=Math.atan2(-(B[1]-A[1]),B[0]-A[0]);
    for(let i=0;i<=n;i++){if(k&&!i)continue;const x=A[0]+(B[0]-A[0])*i/n,z=A[1]+(B[1]-A[1])*i/n,ux=(B[0]-A[0])/L*.17,uz=(B[1]-A[1])/L*.17;R.i('cyl',x,.62,z,.08,1.24,.08,0xfdfdfd);[.25,.6,.95].forEach(y=>R.i('cyl',x,y,z,.09,.13,.09,0xe0303a));R.i('sph',x+ux*.5,1.26,z+uz*.5,.13,.1,.13,0xe0303a);R.i('cyl',x+ux,1.1,z+uz,.07,.32,.07,0xfdfdfd)}
    R.i('box',(A[0]+B[0])/2,.78,(A[1]+B[1])/2,L,.1,.07,0xf47ab0,ry);R.linie(A[0],A[1],B[0],B[1],.2)}});
  /* Weg aus Keksen bis zur Tür */
  for(let i=0;i<9;i++){const z=11-i*1.6,x=Math.sin(i*.9)*.4;R.i('cyl',x,.07,z,.5,.06,.5,0xd8a050,0);R.i('sph',x,.11,z,.06,.03,.06,i%2?0xffffff:0xe0304a)}
  /* große Lollis und bunte Gummidrops im Garten */
  [[-5.6,-.8,0xe0304a,0xffffff],[5.8,-1.2,0x3b8fc4,0xf2c230],[-6.4,-7.6,0x9a5ad8,0xf47ab0],[6.6,-7.4,0x4caf6a,0xffffff]].forEach((p,i)=>{const o=grp(p[0],0,p[1],g);o.rotation.y=(i%2?-1:1)*.4;cyl(.07,2.3,0xfdfdfd,0,1.15,0,o);[[.75,p[2],0],[.5,p[3],.03],[.26,p[2],.06]].forEach(q=>{const c=cyl(q[0],.1,q[1],0,2.65,q[2],o);c.rotation.x=Math.PI/2});R.k(p[0],p[1],.4)});
  [[-4.2,1.4],[4.4,1.6],[-6.8,-3.6],[6.8,-4],[-4.6,-9.4],[4.2,-9.6]].forEach((p,i)=>{for(let k=0;k<6;k++){const a=k*1.05+i,q=k?.42:0;R.i('sph',p[0]+Math.cos(a)*q,.16,p[1]+Math.sin(a)*q,.3,.32,.3,BLF[(i+k)%6])}});
  /* Lebkuchenmann auf einem Keks */
  (function(){const m=grp(3.9,0,-1.6,g);m.rotation.y=-.4;cyl(.6,.16,0xd8a050,0,.08,0,m,true);const C=0xb8763a;box(.75,.95,.18,C,0,.78,0,m);const k=cyl(.36,.18,C,0,1.55,0,m);k.rotation.x=Math.PI/2;[-1,1].forEach(s=>{const ar=box(.55,.24,.18,C,s*.55,1.05,0,m);ar.rotation.z=s*.5;box(.26,.5,.18,C,s*.22,.3,0,m);sph(.05,0x2a1a10,s*.12,1.6,.1,m)});
    [.62,.82,1.02].forEach((y,i)=>sph(.07,[0xe0304a,0x4caf6a,0x3b8fc4][i],0,y,.1,m));box(.22,.04,.04,ZG,0,1.45,.1,m);R.k(3.9,-1.6,.6)})();
  /* Hänsel und Gretel naschen am Haus */
  {const m=rfig(R,-2.7,-1.7,Math.PI*.9,{j:0x4a7a3a,h:0x6a4a2a,hr:0xe8c24a,s:1.1,hut:'hut',hutf:0x5a6a3a});armSchwung(m,'ar',1.7,.35,2.2,0);const k=grp(0,-.82,.1,m.ar);box(.3,.2,.06,LB,0,0,0,k)}
  {const m=rfig(R,2.4,-1.4,Math.PI*1.15,{j:0xf2ead8,rock:0xc8443a,hr:0xd8a040,st:'zoepfe',schuerze:1,s:1.05,hut:'kopftuch',hutf:0x3b6fc4});armSchwung(m,'al',2.1,.45,1.8,1);const k=grp(0,-.82,.12,m.al);wa1Herz(k,0,0,0,.4,0xd8302a)}
  /* der weiße Vogel singt auf dem Dachfirst */
  (function(){const v=grp(-1.2,y0+rh+.4,HZ,g),p=grp(0,0,0,v);v.rotation.y=-1.3;vogelM(p,0xfdfdfd,0xf2f2f2,2.2);bewegt(p,t=>{const u=Math.max(0,Math.sin(t*2.4));p.position.y=u*.25;p.rotation.z=Math.sin(t*6)*.12})})();
  /* Zauberwald hinter dem Haus */
  wa1Wald(R,[[-10.4,-3.4,0],[-10.2,3.2,4],[10.4,-4,1],[10.2,3,5],[-6,-10.4,3],[0,-11.4,4],[6,-10.4,2],[-9.4,-7.6,5],[9.4,-8,0]],.72);
  wa1Boden(R,[[-9.2,6.4],[9.2,6.6],[-7.6,-9.6],[7.6,-9.6],[-2.8,-10],[3,-10]],4)}

/* ---------- Rotkäppchens Blumenwiese ---------- */
function ortRotkaeppchen(){const R=rahmen('Rotkäppchens Blumenwiese'),g=R.g;
  /* frei bleiben: Weg links vorne (x<-7, z>2) und vorne (z>11) */
  R.sch(1.4,-1.6,12.6,0x8cc860,.05);
  /* bunte Blumenwiese */
  for(let i=0;i<170;i++){const a=i*2.399,q=Math.sqrt((i+.5)/170)*12.2,x=1.4+Math.cos(a)*q,z=-1.6+Math.sin(a)*q;if(x<-6.4&&z>1.4)continue;const p=R.P(x,z);blumeI(p[0],p[1],i%6)}
  /* große Margeriten, Mohn und Kornblumen */
  for(let i=0;i<36;i++){const a=i*2.1+.4,q=3+((i*37)%90)/10,x=1.4+Math.cos(a)*q,z=-1.6+Math.sin(a)*q;if((x<-6.4&&z>1.4)||Math.abs(x)<2.6&&z>0)continue;const k=i%3,c=[0xffffff,0xe0302a,0x4a6ae0][k],hb=.75+(i%4)*.12;
    R.i('cyl',x,hb/2,z,.035,hb,.035,0x3f9a46);R.i('blm',x,hb+.03,z,.24,.06,.24,c);R.i('sph',x,hb+.07,z,.08,.05,.08,k===1?0x1a1a1a:0xf2c230)}
  /* Rotkäppchen mit Korb pflückt Blumen und bückt sich */
  {const m=rfig(R,4.6,-1.6,-.7,{j:0xf2ead8,rock:0xd02a2a,hr:0xd8a040,st:'zoepfe',hut:'kapuze',hutf:0xd02a2a,korb:1,schuerze:1,s:1.15});m.g.rotation.order='YXZ';armSchwung(m,'al',.6,.45,1.6,0);bewegt(m.g,t=>{m.g.rotation.x=.12+Math.sin(t*1.6)*.12});
    const s=grp(0,-.8,.12,m.al);[[0,0xffffff],[.08,0x4a6ae0],[-.08,0xf2c230]].forEach(q=>{cyl(.02,.45,0x3f9a46,q[0],.2,0,s);sph(.08,q[1],q[0],.44,0,s)})}
  /* Picknicktuch mit Kuchen, Saftflasche, Bechern und Korb */
  (function(){const P=grp(-4.2,0,-5.2,g);P.rotation.y=.3;const cp=Math.cos(.3),sp=Math.sin(.3);for(let i=0;i<4;i++)for(let k=0;k<4;k++){const tx=-.82+i*.55,tz=-.82+k*.55;R.i('box',-4.2+tx*cp+tz*sp,.07,-5.2-tx*sp+tz*cp,.55,.03,.55,(i+k)%2?0xd8302a:0xfdfaf0,.3)}
    cyl(.42,.3,0xc8863a,-.3,.24,-.3,P,true);cyl(.44,.07,0xfdf8f0,-.3,.42,-.3,P);[0,2.1,4.2].forEach(a=>sph(.07,0xd8302a,-.3+Math.cos(a)*.25,.5,-.3+Math.sin(a)*.25,P));
    cyl(.13,.5,0xe88a2a,.5,.33,-.45,P);cyl(.06,.2,0xe88a2a,.5,.68,-.45,P);cyl(.065,.05,0xd8302a,.5,.8,-.45,P);box(.2,.16,.02,0xfdfaf0,.5,.35,-.32,P);
    [[.55,.35,0x3b8fc4],[.2,.55,0xf2c230]].forEach(q=>cyl(.09,.18,q[2],q[0],.17,q[1],P));cyl(.28,.03,0xffffff,-.4,.1,.45,P);[0,1,2].forEach(i=>cyl(.08,.03,0xd8a050,-.5+i*.1,.13,.42+(i%2)*.08,P));
    const k=grp(.9,0,.6,P);cyl(.32,.34,0xc9a46a,0,.2,0,k);sph(.26,0xfdfaf0,0,.36,0,k,1,.35,1);const h=new THREE.Mesh(new THREE.TorusGeometry(.3,.03,4,12,Math.PI),mat(0x9a7a4a));h.position.y=.38;k.add(h);R.kasten(-4.2,-5.2,2.4,2.4,.3)})();
  /* Bienenkorb, Bienen fliegen um ihn */
  (function(){const b=grp(8.2,0,-6.2,g);box(1.2,.7,1.2,0x8a5a32,0,.35,0,b,true);for(let i=0;i<4;i++)cyl(.55-i*.1,.24,i%2?0xd8b060:0xc8a050,0,.82+i*.22,0,b);sph(.2,0xc8a050,0,1.65,0,b,1,.6,1);box(.22,.12,.05,0x3a2a1a,0,.78,.55,b);
    const S=grp(0,1.2,0,b),Q=[0,1,2,3].map(i=>{const q=grp(0,0,0,S);sph(.08,0xf2c230,0,0,0,q,1.4,1,1);sph(.05,0xe8f4ff,0,.06,0,q,1,.3,1.6);return q});bewegt(S,t=>{Q.forEach((q,i)=>{const a=t*(1.4+i*.2)+i*1.6;q.position.set(Math.cos(a)*(1+i*.2),Math.sin(t*2+i)*.4,Math.sin(a)*(1+i*.15));q.rotation.y=-a})});R.k(8.2,-6.2,.9)})();
  /* Schmetterlinge */
  [[3,-4,0xf6d030],[-2,-8,0xf47ab0],[7,1,0x6ab0f0],[-4,-1,0xf08a2a],[1,-9,0xffffff]].forEach((f,i)=>{const p=R.P(f[0],f[1]);falter(p[0],p[1],2.2+i*.4,1.2+(i%3)*.3,i*1.3,f[2])});
  /* Reh mit Kitz und zwei Hasen am Waldrand */
  [[rehM,6.2,-9.4,2.4,1,false],[rehM,7.6,-8.4,2.6,.6,true],[haseM,-6.2,-8.8,.6,1.1],[haseM,-7.6,-7.2,-.8,1]].forEach(q=>{const t=grp(q[1],0,q[2],g);t.rotation.y=q[3];const a=q[0](t,q[5]);a.scale.setScalar(q[4]);leben(a);R.k(q[1],q[2],q[0]===haseM?.5:1.1*q[4])});
  /* Haselbusch mit Nüssen, Baumstumpf, Felsen, Vogelhaus */
  (function(){const q=R.P(-9.4,-2.4);inst('sph',q[0],.8,q[1],1.3,1,1.3,0x4a8a3a);inst('sph',q[0]+.8,.7,q[1]+.5,.9,.8,.9,0x56a04a);for(let i=0;i<8;i++)inst('sph',q[0]+Math.cos(i*.8)*1.1,.8+Math.sin(i*1.7)*.4,q[1]+Math.sin(i*.8)*1.1,.09,.09,.09,0x9a6a3a);kreis(q[0],q[1],1.3)})();
  {const q=R.P(10.6,-1.4);stumpf(q[0],q[1],1)}felsen(...R.P(-1.8,-11.6),1);nistkasten(...R.P(9.6,2.4),2.6,R.ry+.4);sitz(...(function(){const q=R.P(9.6,2.62);return[q[0],3.06,q[1]]})(),R.ry,0,1.2);
  /* Waldrand hinten und an den Seiten */
  wa1Wald(R,[[-11.4,-6.6,4],[-8,-10.8,0],[-3.6,-13,5],[2,-13.2,1],[7.4,-11.8,4],[11.6,-7.4,2],[12.6,-.2,5],[11,5.4,3],[-12.4,-1.6,5]],.75);
  wa1Boden(R,[[-9.6,-9.6],[-1,-12.4],[5,-12.4],[10.6,-9.8],[12.2,3.2]],4)}

/* ---------- Haus der Großmutter ---------- */
function ortGrossmutter(){const R=rahmen('Haus der Großmutter'),g=R.g;
  R.sch(0,-.5,10.6,0x86bc62,.05);
  /* kleines Haus unter drei großen Eichen */
  wa1Haeuschen(g,0,-5.6,5.6,4,2.8,{dach:0x9a4a32,wand:0xf6ecd6,laden:0x3a7a4a,tuer:0x7a4a2a});R.kasten(0,-5.6,6,4.4);
  /* Rauch steigt aus dem Kamin */
  (function(){const S=grp(5.6*.26,2.8+.35+1.4+.9,-5.6-.6,g),Q=[0,1,2,3].map(i=>sph(.3,0xe8e8ec,0,0,0,S));bewegt(S,t=>{Q.forEach((q,i)=>{const f=(t*.25+i*.25)%1;q.position.set(f*.8,f*3,Math.sin(f*5+i)*.3);q.scale.setScalar(.6+f*1.2)})})})();
  [[-6.6,-7.4,1.6],[6.8,-7.8,1.55],[2.2,-10,1.45]].forEach(p=>{const q=R.P(p[0],p[1]);baum(q[0],q[1],0,p[2]);inst('sph',q[0]+.9,.3,q[1]+.5,.5,.3,.4,0x5a4030);for(let i=0;i<6;i++)inst('sph',q[0]+Math.cos(i)*2.2,.06,q[1]+Math.sin(i)*2.2,.08,.08,.08,0x9a6a3a)});
  /* Nusshecke links und rechts mit braunen Nüssen */
  [-1,1].forEach(s=>{for(let i=0;i<7;i++){const z=-3.4+i*1.25,x=s*(9.4-Math.abs(i-3)*.1);R.i('sph',x,.8,z,.9,.85,.8,i%2?0x4a8a3a:0x3f7f36);for(let k=0;k<3;k++)R.i('sph',x+s*-.6+(k-1)*.2,.6+k*.3,z+(k-1)*.3,.09,.09,.09,0x9a6a3a)}R.linie(s*9.4,-3.6,s*9.1,4.4,.8)});
  /* Großmutter im Schaukelstuhl (schaukelt) mit Strickzeug */
  (function(){const c=grp(-3.4,0,-1.4,g);c.rotation.y=.4;const S=grp(0,0,0,c);S.rotation.order='YXZ';
    [-1,1].forEach(q=>{box(.08,.08,1.3,0x6a4220,q*.36,.06,0,S);box(.06,.5,.06,0x6a4220,q*.36,.32,.3,S);box(.06,1.3,.06,0x6a4220,q*.36,.72,-.3,S);box(.08,.06,.6,0x8a5a30,q*.4,.8,.05,S)});
    box(.8,.08,.7,0x9a6a3a,0,.55,0,S,true);const r=box(.8,.9,.08,0x9a6a3a,0,1.1,-.34,S);r.rotation.x=-.15;box(.7,.1,.6,0xd8302a,0,.62,0,S);
    const m=mfig(0,.05,0,{j:0x7a5a8a,hr:0xdcdcdc,rock:0x5a4a6a,hut:'kopftuch',hutf:0xfdfaf0,schuerze:1,sitzt:1,y:.62,s:1.05,arme:.9},S);
    [-1,1].forEach(q=>{const b=new THREE.Mesh(new THREE.TorusGeometry(.12,.025,4,10),mat(0x3a3a3a));b.position.set(q*.17,.05,.48);m.kopf.add(b)});
    const k=grp(0,.98,.62,S);box(.4,.25,.05,0xd8302a,0,0,0,k);[-1,1].forEach(q=>{const n=cyl(.015,.5,0xc8c8c8,q*.1,.15,0,k);n.rotation.z=q*.5});
    sph(.16,0xd8302a,.6,.16,.5,c);bewegt(S,t=>{S.rotation.x=Math.sin(t*1.4)*.12});R.k(-3.4,-1.4,.9)})();
  /* der Jäger als freundlicher Förster winkt, sein Hund daneben */
  {const m=rfig(R,4.2,.6,-.5,{j:0x3a6a3a,h:0x5a4a32,hr:0x7a4a2a,hut:'hut',hutf:0x2f5a2f,bart:1,bartf:0x7a4a2a,s:1.35});armSchwung(m,'ar',2.5,.35,4,0);cone(.06,.3,0xd8302a,.25,.75,.1,m.kopf)}
  {const t=grp(5.6,0,1.8,g);t.rotation.y=2.2;const h=hundM(t);h.scale.setScalar(1.1);leben(h);R.k(5.6,1.8,.7)}
  /* Tischchen mit Kuchen, Saft und Rotkäppchens Korb */
  (function(){tischL(g,-6,1.4,1.6,1,0x9a6a3a,.3);R.kasten(-6,1.4,1.7,1.1,.3);cyl(.32,.22,0xc8863a,-6.3,1.12,1.3,g);cyl(.33,.05,0xfdf8f0,-6.3,1.25,1.3,g);cyl(.1,.4,0xe88a2a,-5.8,1.21,1.1,g);cyl(.05,.15,0xe88a2a,-5.8,1.48,1.1,g);
    const k=grp(-5.6,1.01,1.7,g);cyl(.25,.26,0xc9a46a,0,.13,0,k);sph(.2,0xfdfaf0,0,.27,0,k,1,.35,1);const h=new THREE.Mesh(new THREE.TorusGeometry(.24,.025,4,12,Math.PI),mat(0x9a7a4a));h.position.y=.27;k.add(h)})();
  /* Gartenbank, Holzstapel, Katze auf der Stufe, Vogelhaus */
  {const q=R.P(6.6,-3);mbank(q[0],q[1],R.ry-.5)}holzstapel(...R.P(-7,-3.2),R.ry+.2);
  {const t=grp(-.35,.18,-3.25,g);t.rotation.y=-1.2;const k=katzeM(t,0xe8a050);k.scale.setScalar(1.2);leben(k)}
  nistkasten(...R.P(-7.6,4.6),2.4,R.ry+.5);
  /* niedriger Gartenzaun vorne, Lücke am Eingang; Blumenbeete und Trittsteine */
  [-1,1].forEach(s=>{for(let i=0;i<9;i++){const x=s*(3+i*.72);R.i('box',x,.45,5.2,.14,.9,.06,0xfdfaf0)}R.i('box',s*5.9,.6,5.2,5.9,.08,.05,0xfdfaf0);R.linie(s*3,5.2,s*8.8,5.2,.15)});
  for(let i=0;i<6;i++)R.i('box',(i%2?.25:-.25),.07,10-i*1.9,.8,.06,.6,0xc8bea8,i*.4);
  [[-2.4,-3],[2.4,-3]].forEach(p=>{const q=R.P(p[0],p[1]);rosenbusch(q[0],q[1],.7)});[[-6.6,3.6],[6.2,3.8],[-2.6,3.4],[2.6,3.2]].forEach(p=>{const q=R.P(p[0],p[1]);for(let k=0;k<6;k++)blumeI(q[0]+(nr()-.5)*1.6,q[1]+(nr()-.5)*1.4,k)});
  wa1Boden(R,[[-8.4,-7],[8.4,-5.6],[-2.6,-9.6],[5.4,-9.6]],3)}

/* ---------- Haus der sieben Zwerge ---------- */
function ortZwerge(){const R=rahmen('Haus der sieben Zwerge'),g=R.g,HZ=-7.4,w=9,d=5,hh=3;
  R.sch(0,-1,12.4,0x8cbc5e,.05);
  /* Haus mit sieben kleinen Fenstern und einer kleinen Tür */
  (function(){const h=grp(0,0,HZ,g);box(w+.3,.4,d+.3,0x8a8278,0,.2,0,h,true);box(w,hh,d,0x9a6a3a,0,.4+hh/2,0,h,true);giebel(h,w,d,hh+.4,0x5a7a3a,0x9a6a3a,.8);
    [.9,1.8,2.7].forEach(y=>box(w+.04,.1,.04,0x6a4220,0,y,d/2+.02,h));[-1,1].forEach(s=>box(.25,hh,.25,0x5a3a20,s*w/2,.4+hh/2,d/2,h));
    box(1,1.5,.1,0x5a3a20,0,1.15,d/2+.05,h);const t=cyl(.5,.1,0x5a3a20,0,1.9,d/2+.05,h);t.rotation.x=Math.PI/2;sph(.06,0xe8c050,.28,1.1,d/2+.12,h);box(1.4,.16,.7,0x9a948a,0,.08,d/2+.35,h)})();
  [-3.6,-2.5,-1.4,1.4,2.5,3.6].forEach((x,i)=>{const z=HZ+d/2+.05,F=[0xd8302a,0x3b8fc4,0xf2c230,0x4caf6a,0x9a5ad8,0xf08a2a][i];R.i('box',x,1.95,z,.62,.62,.06,0xffe9a0);R.i('box',x,1.95,z+.02,.72,.07,.04,0xf6f0e0);R.i('box',x,1.95,z+.02,.07,.72,.04,0xf6f0e0);R.i('box',x,2.32,z+.02,.8,.1,.06,F);R.i('box',x,1.58,z+.06,.8,.08,.18,F);R.i('sph',x,1.7,z+.1,.12,.1,.1,BLF[i])});
  {const z=HZ+d/2+.05;R.i('box',0,2.92,z,.6,.6,.06,0xf6f0e0);R.i('box',0,2.92,z+.02,.46,.46,.06,0xffe9a0);R.i('box',0,2.92,z+.05,.05,.46,.04,0xf6f0e0);R.i('box',0,2.92,z+.05,.46,.05,.04,0xf6f0e0)}
  R.kasten(0,HZ,w+.6,d+.6);
  /* langer Tisch mit sieben Tellern, Bechern und Stühlchen */
  (function(){const T=grp(0,0,-1.8,g);box(7,.1,1.1,0x9a6a3a,0,.72,0,T,true);[[-3.3,-.4],[3.3,-.4],[-3.3,.4],[3.3,.4],[0,-.4],[0,.4]].forEach(p=>R.i('cyl',p[0],.36,-1.8+p[1],.06,.72,.06,0x6a4220));
    const C=[[-3,-1],[-1,-1],[1,-1],[3,-1],[-2,1],[0,1],[2,1]],B=[0xd8302a,0x3b8fc4,0xf2c230,0x4caf6a,0x9a5ad8,0xf08a2a,0xf47ab0];
    C.forEach((c,i)=>{const x=c[0],zt=-1.8+c[1]*.3,zs=-1.8+c[1]*.95;R.i('cyl',x,.79,zt,.2,.02,.2,0xfdfdfd);R.i('cyl',x+.3,.86,zt,.07,.16,.07,B[i]);R.i('box',x-.27,.78,zt,.04,.01,.22,0xb8b8b8);
      R.i('box',x,.44,zs,.48,.06,.42,0x8a5a30);R.i('box',x,.78,zs+c[1]*.21,.48,.62,.05,B[i]);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(q=>R.i('cyl',x+q[0]*.19,.22,zs+q[1]*.17,.03,.44,.03,0x6a4220))});
    sph(.3,0xc8863a,-.5,.9,-1.8,g,1.5,.6,1);cyl(.25,.18,0xfdfaf0,1.6,.86,-1.8,g);sph(.22,0xe0302a,1.6,.96,-1.8,g,1,.5,1);cyl(.06,.3,0xfff8e6,-2,.92,-1.8,g);R.kasten(0,-1.8,7.4,3)})();
  /* Zwerge mit Zipfelmützen sitzen am Tisch und essen */
  [[-3,-2.75,0,0x4a8a3a,0xd8302a,0],[1,-2.75,0,0x3b6fc4,0xf2c230,1.4],[2,-.85,Math.PI,0xc8863a,0x3a6aa8,2.6]].forEach(q=>{const m=mfig(q[0],q[1],q[2],{j:q[3],h:0x6a4a2a,hr:0xdcdcdc,s:.7,hut:'zipfel',hutf:q[4],bart:1,sitzt:1,y:.47},g);armSchwung(m,'ar',1.25,.35,3,q[5])});
  /* Schneewittchen bringt eine Schüssel */
  {const m=rfig(R,4.5,-1.8,-Math.PI/2,{j:0x2a4aa8,rock:0xf2d040,hr:0x1a1414,st:'kurz',lang:1,haut:0xf6dccc,s:1.2,arme:.9});sph(.12,0xd8302a,0,.52,.05,m.kopf,1.6,.7,.8);armSchwung(m,'al',.9,.15,1.5,0);const k=grp(0,-.82,.12,m.ar);cyl(.22,.14,0xfdfaf0,0,0,0,k);sph(.18,0xf2c230,0,.06,0,k,1,.4,1)}
  /* Wäscheleine mit sieben Hemdchen, die im Wind wehen; ein Zwerg hängt Wäsche auf */
  (function(){[-4.6,3.6].forEach(z=>cyl(.08,2.3,0x6a4220,-9.4,1.15,z,g,true));const l=cyl(.02,8.2,0xfdfaf0,-9.4,2.15,-.5,g);l.rotation.x=Math.PI/2;
    const H=[0xd8302a,0x3b8fc4,0xf2c230,0x4caf6a,0x9a5ad8,0xf08a2a,0xf47ab0].map((c,i)=>{const p=grp(-9.4,2.15,-3.8+i*1.05,g);p.rotation.y=Math.PI/2;box(.5,.55,.04,c,0,-.32,0,p);box(.82,.17,.04,c,0,-.12,0,p);R.i('box',-9.4,2.17,-3.8+i*1.05,.05,.12,.08,0xc8a050);return p});
    bewegt(H[0],t=>{H.forEach((p,i)=>{p.rotation.x=Math.sin(t*1.8+i*.7)*.25})});R.linie(-9.4,-4.6,-9.4,3.6,.25);
    const k=grp(-7.8,0,3.2,g);cyl(.42,.36,0xc9a46a,0,.18,0,k);sph(.36,0xfdfaf0,0,.36,0,k,1,.35,1);R.k(-7.8,3.2,.5)})();
  {const m=rfig(R,-8.2,1.4,-Math.PI/2,{j:0x9a5ad8,h:0x5a4a32,hr:0xdcdcdc,s:.7,hut:'zipfel',hutf:0x4caf6a,bart:1,arme:2.5});armSchwung(m,'ar',2.5,.25,2.2,0)}
  /* Schubkarre mit Edelsteinen, Schaufel, Laterne an der Tür */
  (function(){const s=grp(6.4,0,-4.2,g);s.rotation.y=-.5;box(1.2,.45,.8,0x8a5a32,0,.6,0,s,true);const r=cyl(.28,.12,0x5a3a20,.75,.28,0,s);r.rotation.x=Math.PI/2;[-1,1].forEach(q=>{box(1.3,.08,.08,0x6a4220,-.6,.48,q*.36,s);box(.08,.4,.08,0x6a4220,-.3,.2,q*.3,s)});
    [0xe0304a,0x3b8fc4,0x4caf6a,0xf2c230,0x9a5ad8].forEach((c,i)=>{const e=new THREE.Mesh(new THREE.OctahedronGeometry(.16),mat(c));e.position.set(-.35+i*.18,.9,(i%2-.5)*.25);s.add(e)});R.k(6.4,-4.2,.9)})();
  (function(){const s=grp(-5.4,0,HZ+d/2+.25,g);s.rotation.z=.25;cyl(.04,1.5,0x8a5a32,0,.85,0,s);box(.32,.42,.04,0x8a8a92,0,.12,0,s)})();
  mlaterne(...R.P(1.4,HZ+d/2+.9));
  /* Tiere sind Schneewittchens Freunde */
  (function(){const t=grp(5.6,0,.2,g);t.rotation.y=2.8;const h=haseM(t);leben(h);R.k(5.6,.2,.5)})();sitz(...(function(){const q=R.P(-3.3,-1.4);return[q[0],.77,q[1]]})(),R.ry+.6,1,1.4);
  /* Blumen am Haus, Waldrand */
  [[-6.4,-4.2],[6.4,-7.6],[-6.6,3.6]].forEach(p=>{const q=R.P(p[0],p[1]);rosenbusch(q[0],q[1],.8)});[[3.8,2.6],[-4,2.4],[7.8,3.4]].forEach(p=>{const q=R.P(p[0],p[1]);for(let k=0;k<7;k++)blumeI(q[0]+(nr()-.5)*1.8,q[1]+(nr()-.5)*1.6,k%6)});
  wa1Wald(R,[[-7.6,-10,4],[-2.4,-12.2,1],[3.6,-12,5],[8.6,-9.6,0],[11.6,-4,4],[11.4,3.6,2],[8,9.6,5],[-6.6,9.8,4],[-11.4,-6.2,5]],.75);
  wa1Boden(R,[[-11,6],[10.6,-7],[-4.6,-11.4],[6,-11.6],[11.6,.6]],3)}

function etappe3Wald1(){ortKieselpfad();ortLebkuchen();ortRotkaeppchen();ortGrossmutter();ortZwerge()}
/* ==================== Etappe 3: Gebiet Feld (5 Orte) ==================== */
/* Lokale Koordinaten je Ort: +z zeigt zum Stichweg (Eingang). Der Streifen |x|<2.5 vom Eingang bis etwa zur Mitte bleibt frei. */
/* Holzzaun zwischen zwei lokalen Punkten: Pfosten instanziert, zwei Latten, Hindernislinie */
function feZaun(R,ax,az,bx,bz,col){col=col||0x8a6a42;const dx=bx-ax,dz=bz-az,L=Math.hypot(dx,dz),th=Math.atan2(-dz,dx),n=Math.max(1,Math.round(L/1.6));
  for(let i=0;i<=n;i++){const f=i/n;R.i('box',ax+dx*f,.6,az+dz*f,.16,1.2,.16,col)}
  [.45,.95].forEach(y=>{const b=box(L,.09,.06,col,(ax+bx)/2,y,(az+bz)/2,R.g);b.rotation.y=th});R.linie(ax,az,bx,bz,.15)}
/* Heuhaufen (instanziert, mit Hindernis) */
function feHeu(R,lx,lz,s){s=s||1;R.i('con',lx,1.1*s,lz,1.6*s,2.2*s,1.6*s,0xe8c850);R.i('sph',lx,.25,lz,1.55*s,.35,1.55*s,0xd8b440);R.i('con',lx+.3*s,2.25*s,lz,.35*s,.5*s,.35*s,0xd8b440);R.k(lx,lz,1.5*s)}
/* Goldesel: wie der Esel, aber ganz aus Gold */
const feGoldeselM=automerge(function(par){return vier(par,{f:0xe8b830,w:0xf6d870,d:0x7a5a18,sc:0xf6e6a0,h:1.15,bl:.85,bh:.42,bw:.36,lr:.09,bauch:1,na:.6,nl:.6,nr:.2,hr:.26,hl:1.7,ht:.3,gr:.6,oh:2.4,ef:0xc89a28,tr:.1,tl:2.2,
  x:(g,kh,tl,nk)=>{box(.08,.5,.12,0xa87818,-.05,.3,0,nk);sph(.12,0xa87818,-.4,-.05,0,tl,1,.8,.8)}})});
/* Schwein in einer Hülle (lokal), schaut nach +x der Hülle */
function feSchwein(R,lx,lz,rot,f,kr){const w=grp(lx,0,lz,R.g);w.rotation.y=rot;const s=schweinM(w,f);s.scale.setScalar(1.4);leben(s);R.k(lx,lz,kr||1);return w}
/* schwebende Musiknoten */
function feNoten(par,x,y,z){const n=grp(x,y,z,par),N=[];for(let i=0;i<3;i++){const q=grp(0,0,0,n);sph(.13,0x1a1a2a,0,0,0,q,1.3,1,.6);box(.035,.45,.035,0x1a1a2a,.13,.22,0,q);N.push(q)}
  bewegt(n,t=>{N.forEach((q,i)=>{const f=(t*.3+i*.33)%1;q.position.set(f*.8,f*2.2,Math.sin(f*6+i)*.4);q.scale.setScalar(.5+Math.sin(f*Math.PI)*.6)})});return n}
/* liegende Figur (faul im Schlaraffenland): Bauch hebt und senkt sich, ein Arm winkt */
function feFaul(R,lx,lz,rot,o,ph){const m=mfig(lx,lz,0,o,R.g),s=o.s||1.2;m.g.rotation.order='YXZ';m.g.rotation.y=rot;m.g.rotation.x=-Math.PI/2;m.g.position.y=.5*s;
  bewegt(m.g,t=>{m.g.scale.z=s*(1+Math.sin(t*1.4+ph)*.12)});armSchwung(m,'ar',2.6,.5,2.4,ph);
  const d=box(1.6*s,.04,3*s,o.decke||0xd8504a,0,.04,0,R.g);d.position.set(lx-Math.sin(rot)*1.2*s,.04,lz-Math.cos(rot)*1.2*s);d.rotation.y=rot;R.k(lx-Math.sin(rot)*1.1*s,lz-Math.cos(rot)*1.1*s,1.3*s);return m}

/* ---------- Rübenacker von Hase und Igel ---------- */
function ortRuebenacker(){const R=rahmen('Rübenacker von Hase und Igel'),g=R.g;
  R.sch(0,0,16.8,0x8cc062,.06);
  /* Acker mit sieben Dämmen voller Rüben; in der Furche zwischen Damm 4 und 5 läuft der Hase */
  box(23,.1,10.2,0x6a4a2a,0,.1,-6.7,g).receiveShadow=true;
  for(let i=0;i<7;i++){const z=-10.8+i*1.4;R.i('box',0,.2,z,22.4,.26,.78,0x7a5634);
    for(let j=0;j<19;j++){const x=-10.2+j*1.13+(i%2)*.4;if(x>10.6)continue;R.i('sph',x,.38,z,.2,.17,.2,(i+j)%3?0xf2eef0:0xd88aa8);R.i('con',x-.08,.72,z,.12,.5,.12,0x4f9a3e);R.i('con',x+.1,.66,z+.05,.1,.4,.1,0x5aa848)}}
  /* der Hase rennt die Furche hinauf und hinunter */
  {const hq=grp(0,0,-5.9,g),ha=haseM(hq);ha.scale.setScalar(1.3);leben(ha);
    const st=grp(0,0,0,hq),S=[0,1,2].map(i=>sph(.18,0x9a7a52,0,0,0,st));
    bewegt(hq,t=>{const u=t*.42,v=Math.cos(u);hq.position.x=Math.sin(u)*8.4;hq.rotation.y=v>=0?0:Math.PI;S.forEach((p,i)=>{const f=(t*2+i/3)%1;p.position.set(-.7-f*1.2,.1+f*.3,(i-1)*.15);p.scale.setScalar((1-f)*Math.min(1,Math.abs(v)*3))})})}
  /* der Igel am einen Ende, seine Frau (mit Haube) am anderen, dazu zwei Igelkinder */
  {const t=grp(-10.3,0,-5.9,g),e=igel(t);e.scale.setScalar(1.1);leben(e)}
  {const t=grp(10.3,0,-5.9,g);t.rotation.y=Math.PI;const e=igel(t);e.scale.setScalar(1.05);leben(e);sph(.26,0xf6f2ea,.62,.64,0,t,1,.5,1.05);sph(.08,0xe0605a,.5,.66,.26,t);sph(.08,0xe0605a,.5,.66,-.26,t)}
  [[10.9,-8.2,2.6],[10.6,-3.4,3.6]].forEach(q=>{const t=grp(q[0],0,q[1],g);t.rotation.y=q[2];const e=igel(t);e.scale.setScalar(.55);leben(e)});
  /* Zielfahne (schwarz-weiß kariert, ohne Text) und Startpfosten mit Wimpel */
  cyl(.06,2.8,0xf2f0e6,11.2,1.4,-5.2,g,true);
  (function(){const f=grp(11.2,2.55,-5.2,g);for(let a=0;a<3;a++)for(let b=0;b<2;b++)box(.04,.3,.3,(a+b)%2?0x1a1a1a:0xf6f6f6,0,-b*.3,-.15-a*.3,f);bewegt(f,t=>{f.rotation.y=Math.sin(t*3)*.3})})();
  cyl(.06,2.4,0xf2f0e6,-11.2,1.2,-6.6,g,true);(function(){const f=grp(-11.2,2.2,-6.6,g);const w=cone(.18,.8,0xd8302a,0,0,-.4,f);w.rotation.x=Math.PI/2;bewegt(f,t=>{f.rotation.y=Math.sin(t*2.6+1)*.35})})();
  /* Zaun um den Acker */
  feZaun(R,-11.7,-1.7,11.7,-1.7);feZaun(R,11.7,-1.7,11.7,-11.7);feZaun(R,11.7,-11.7,-11.7,-11.7);feZaun(R,-11.7,-11.7,-11.7,-1.7);
  /* Vogelscheuche mitten im Acker, ein Vogel sitzt auf dem Arm */
  (function(){const v=grp(-4.2,0,-9.4,g);v.rotation.y=.3;cyl(.07,2.6,0x6a4220,0,1.3,0,v,true);box(2,.1,.1,0x6a4220,0,2,0,v);box(.9,1,.4,0x8a6a9a,0,1.7,0,v);box(.3,.3,.05,0xe0b040,.2,1.5,.22,v);[-1,1].forEach(s=>box(.5,.3,.3,0x8a6a9a,s*.7,1.95,0,v));sph(.35,0xe8d8a0,0,2.6,0,v);cyl(.6,.06,0xd8b440,0,2.85,0,v);cyl(.3,.4,0xd8b440,0,3.05,0,v);
    const p=R.P(-3.3,-9.1);sitz(p[0],2.15,p[1],R.ry,2,1.1)})();
  {const p=R.P(6.4,-1.7);sitz(p[0],1.25,p[1],R.ry+Math.PI/2,3,1.1)}
  /* Heuhaufen am Rand */
  feHeu(R,-14,-3.6,1);feHeu(R,14.1,-3.4,.9);feHeu(R,-13.4,.6,.65);
  /* vorne: Kürbisse, Sonnenblumen, Apfelbäume, Bank, Korb, Schubkarre */
  for(let i=0;i<8;i++){const q=R.P(-10.6+(i%4)*1.5+(i>3?.6:0),8.6+Math.floor(i/4)*1.6);kuerbis(q[0],q[1],.75+(i%3)*.12)}R.kasten(-8.2,9.4,6.2,3.2);
  [[6,9.8],[7.3,10.6],[8.6,9.6],[9.9,10.8],[11.2,9.4],[6.6,11.8],[9.2,12]].forEach((p,i)=>{const q=R.P(p[0],p[1]);sonnenblume(q[0],q[1],2.1+(i%3)*.35)});
  {const p=R.P(-12.4,4.6);apfelbaum(p[0],p[1],.95)}{const p=R.P(12.6,4.4);apfelbaum(p[0],p[1],.9,0xf2c230)}
  {const p=R.P(-7.4,2);mbank(p[0],p[1],R.ry+Math.PI)}
  (function(){const k=korb(-4.6,3.4,0xd88aa8,g);[0,1,2].forEach(i=>cone(.06,.4,0x4f9a3e,-4.6+(i-1)*.12,.75,3.4,g));R.k(-4.6,3.4,.45)})();
  {const p=R.P(5.2,3.2);schubkarre(p[0],p[1],R.ry+.5,0xf2eef0)}{const p=R.P(7.2,5.4);kanne(p[0],p[1])}
  /* ein Kind feuert das Rennen an */
  {const m=rfig(R,3.6,-.2,Math.PI,{j:0xf2c230,h:0x3b6fc4,hr:0x2a1d14,st:'zoepfe',s:1});armSchwung(m,'ar',2.6,.4,5,0);armSchwung(m,'al',2.6,.4,5,1.5)}
  [[-4,6],[4.2,7.4],[-13.6,-8.4],[13.8,-8]].forEach((p,i)=>{const q=R.P(p[0],p[1]);for(let k=0;k<6;k++)blumeI(q[0]+(nr()-.5)*2,q[1]+(nr()-.5)*2,(i+k)%6)})}

/* ---------- Drei kleine Schweinchen ---------- */
function ortSchweinchen(){const R=rahmen('Drei kleine Schweinchen'),g=R.g,Z=-6.8;
  R.sch(0,0,14,0x92c46a,.06);
  /* Weg aus Trittsteinen zu den drei Häusern */
  [[0,2],[0,.6],[-1.4,-1],[-4,-2.4],[-6.4,-3.8],[1.4,-1],[4,-2.4],[6.4,-3.8]].forEach((p,i)=>R.i('box',p[0],.1,p[1],.9,.08,.7,0xc8bea8,i*.6));
  /* Haus aus Stroh: rund, Strohdach mit Büschel */
  (function(){const h=grp(-8.2,0,Z,g);cyl(2,2.4,0xe2c050,0,1.2,0,h,true);[.5,1.2,1.9].forEach(y=>cyl(2.04,.1,0xc8a038,0,y,0,h));cone(2.7,2.4,0xe8c850,0,3.6,0,h,true);cone(.5,.7,0xd8b440,0,4.95,0,h);
    box(1,1.7,.14,0x9a7a40,0,.85,1.96,h);const f=cyl(.32,.1,0xcfe6f0,1.15,1.6,1.62,h);f.rotation.x=Math.PI/2;f.rotation.z=-.6;
    for(let i=0;i<16;i++){const a=i/16*6.283;R.i('box',-8.2+Math.cos(a)*2.6,2.25,Z+Math.sin(a)*2.6,.12,.45,.12,0xd8b440,-a)}R.k(-8.2,Z,2.4)})();
  /* Haus aus Holz: Bretterwand, Fensterläden */
  (function(){const h=grp(0,0,Z,g);box(4,2.6,3.4,0xa8743f,0,1.3,0,h,true);for(let i=0;i<9;i++)R.i('box',-1.8+i*.45,1.3,Z+1.72,.06,2.6,.04,0x7a5030);giebel(h,4,3.4,2.6,0x7a4a2a,0xa8743f,.62);
    box(1,1.8,.1,0x6a4020,-.8,.9,1.76,h);box(.9,.8,.1,0xcfe6f0,.9,1.6,1.76,h);[-1,1].forEach(s=>box(.3,.8,.08,0x4a8a3a,.9+s*.62,1.6,1.78,h));R.kasten(0,Z,4.6,4)})();
  /* Haus aus Stein: Ziegelmauer, Kamin mit Rauch, Blumenkasten */
  (function(){const h=grp(8.2,0,Z,g);box(4.2,2.8,3.6,0xd8cfc0,0,1.4,0,h,true);
    for(let r=0;r<6;r++){const y=.25+r*.45;for(let x=-1.8+(r%2)*.31;x<1.85;x+=.62){if((x>-1.45&&x<-.25&&y<2.05)||(x>.35&&x<1.55&&y>1.05&&y<2.15))continue;R.i('box',8.2+x,y,Z+1.82,.56,.38,.06,0xb8543a)}
      for(let z=-1.5+(r%2)*.31;z<1.55;z+=.62)[-1,1].forEach(s=>R.i('box',8.2+s*2.12,y,Z+z,.06,.38,.56,0xb04a34))}
    giebel(h,4.2,3.6,2.8,0xa83a2a,0xd8cfc0,.65);box(.6,1.6,.6,0xb8543a,1.2,3.9,-.6,h,true);rauch(h,1.2,4.9,-.6);
    box(1,1.9,.1,0x3b7a4a,-.85,.95,1.86,h);box(1,.9,.1,0xcfe6f0,.95,1.6,1.86,h);box(1.1,.2,.3,0x8a5a30,.95,1.05,1.98,h);[-.3,0,.3].forEach((q,i)=>sph(.13,BLF[i+1],.95+q,1.22,1.98,h));R.kasten(8.2,Z,4.8,4.2)})();
  /* Schweinchen 1 mit Strohhut spielt Flöte */
  {const w=feSchwein(R,-7.6,-2.4,-1.2,0xf2a8a8);cyl(.44,.04,0xe8c850,.98,1.84,0,w);cyl(.24,.24,0xe8c850,.98,1.98,0,w);cyl(.25,.06,0xd8302a,.98,1.9,0,w);const f=box(.07,.75,.07,0xc89a5a,1.95,1.05,0,w);f.rotation.z=.55;feNoten(w,1.6,1.9,0)}
  /* Schweinchen 2 mit blauer Mütze tanzt */
  {const w=feSchwein(R,.6,-2.6,-Math.PI/2,0xf6b8b8,1.8),r0=w.rotation.y;sph(.3,0x3b6fc4,.98,1.8,0,w,1,.5,1);sph(.08,0xf2f0e6,.98,1.96,0,w);sph(.2,0xf2c230,.82,1.14,0,w,.6,.6,1.4);
    bewegt(w,t=>{w.rotation.y=r0+Math.sin(t*3)*.9;w.position.y=Math.abs(Math.sin(t*6))*.25})}
  /* Schweinchen 3 mit rotem Halstuch mauert eine kleine Gartenmauer */
  {const w=feSchwein(R,6.2,-3,0,0xeaa0a0);sph(.26,0xd8302a,.84,1.12,0,w,.6,.6,1.3);const tr=grp(1.85,1.15,0,w);box(.3,.02,.22,0xb8b8c0,.18,0,0,tr);box(.2,.05,.05,0x8a5a32,-.06,.05,0,tr);bewegt(tr,t=>{tr.rotation.z=Math.sin(t*4)*.35;tr.position.y=1.15+Math.max(0,Math.sin(t*4))*.12})}
  for(let r=0;r<3;r++)for(let c=0;c<(r<2?4:2);c++)R.i('box',8.5+c*.62+(r%2)*.31,.16+r*.32,-3,.58,.28,.36,0xb8543a);R.i('box',9.6,.03,-3,2.8,.06,.5,0xd8cfc0);R.kasten(9.6,-3,3,.7);
  {const p=R.P(7.5,-1.2);eimer(p[0],p[1],0x8a8a90,0xd8d0c0)}
  /* Ziegelstapel auf einer Palette */
  box(2.1,.16,1,0x9a6a3a,12,.08,-1,g);for(let l=0;l<4;l++)for(let a=0;a<3;a++)for(let b=0;b<2;b++)R.i('box',11.38+a*.62,.3+l*.29,-1.2+b*.38,.58,.27,.34,l%2?0xc05a40:0xb04a34);R.kasten(12,-1,2.2,1.1);
  /* Strohbündel und Bretterstapel */
  stroh(-11.6,-3,.3,g);stroh(-11.4,-1.3,-.2,g);stroh(-11.5,-2.2,0,g,1.5,true);R.kasten(-11.5,-2.2,2,2.8);
  for(let i=0;i<5;i++)for(let k=0;k<2;k++)R.i('box',-3.8+(i%2)*.1,.08+i*.11,-3.4+k*.38,2.6,.1,.34,(i+k)%2?0xc89a5a:0xb8874a);box(.5,.3,.3,0x6a6a70,-2.8,.71,-3.2,g);R.kasten(-3.8,-3.2,2.8,1);
  {const p=R.P(4.6,1.8);schubkarre(p[0],p[1],R.ry+.6,0xb04a34)}
  /* Garten: Sonnenblumen, Kürbisse, Apfelbäume, Blumen vor den Häusern */
  [[-5.8,8],[-7,9.4],[-8.3,7.6],[-9.5,9],[-10.4,6.6],[-6.6,6.4]].forEach((p,i)=>{const q=R.P(p[0],p[1]);sonnenblume(q[0],q[1],2.1+(i%3)*.3)});
  [[6,7],[7.4,8.2],[8.6,6.6],[9.8,8],[7.2,5.8]].forEach((p,i)=>{const q=R.P(p[0],p[1]);kuerbis(q[0],q[1],.8+(i%2)*.2)});R.kasten(7.9,7,5,3.4);
  {const p=R.P(-11.4,3.4);apfelbaum(p[0],p[1],.85)}{const p=R.P(11.6,3.2);apfelbaum(p[0],p[1],.85)}
  [-8.2,0,8.2].forEach((x,i)=>{for(let k=0;k<5;k++){const q=R.P(x-2+k*.5+(k>2?2:0),Z+2.4);blumeI(q[0],q[1],(i+k)%6)}})}

/* ---------- Tischlerei Tischlein deck dich ---------- */
function ortTischlerei(){const R=rahmen('Tischlerei Tischlein deck dich'),g=R.g;
  R.sch(0,0,11.2,0xd8c8a0,.08);
  /* offene Werkstatt: Pfosten, Rückwand mit Werkzeug, Seitenwand, Dach */
  box(8.2,3.2,.2,0x9a6a3a,0,1.6,-8.6,g,true);box(.2,3.2,4.2,0x9a6a3a,-4,1.6,-6.5,g,true);[[-4,-4.4],[4,-4.4],[4,-8.6]].forEach(p=>{cyl(.14,3.3,0x6a4220,p[0],1.65,p[1],g,true);R.k(p[0],p[1],.25)});
  {const d=box(9,.2,5.4,0x8a4a2e,0,3.45,-6.5,g,true);d.rotation.x=.12}
  for(let i=0;i<7;i++)R.i('box',-3.5+i*1.15,1.6,-8.48,.05,3.2,.04,0x7a5030);
  [[-2.8,2.2],[-1.6,2.3],[1.2,2.1],[2.6,2.4]].forEach((p,i)=>{if(i===0){box(.08,.5,.05,0x6a4220,p[0],p[1]-.2,-8.44,g);box(.3,.12,.06,0x6a6a72,p[0],p[1]+.08,-8.44,g)}else if(i===1){box(.08,.7,.05,0xb8b8c0,p[0],p[1],-8.44,g);box(.45,.08,.05,0xb8b8c0,p[0]+.2,p[1]-.31,-8.44,g)}else if(i===2){box(.9,.32,.04,0xc4cad0,p[0],p[1],-8.44,g);box(.22,.32,.06,0x8a5a32,p[0]-.52,p[1],-8.44,g)}else{const k=box(.6,.08,.05,0x3b6fc4,p[0],p[1],-8.44,g);k.rotation.z=.4}});
  R.kasten(0,-8.6,8.4,.5);R.kasten(-4,-6.5,.5,4.4);
  /* Hobelbank mit Schraubstock, Hobel und Spänen; der Schreiner hobelt */
  (function(){const b=grp(-1,0,-6.8,g);box(3.2,.2,1,0xc89a5a,0,1,0,b,true);[[-1.4,-.38],[1.4,-.38],[-1.4,.38],[1.4,.38]].forEach(p=>box(.14,1,.14,0x7a5030,p[0],.5,p[1],b));box(3,.1,.1,0x7a5030,0,.3,0,b);box(.3,.35,.25,0x7a5030,-1.75,.95,.3,b);box(1.4,.16,.3,0xe8c88a,.3,1.18,0,b);
    const h=grp(-.2,1.32,0,b);box(.6,.14,.2,0x9a6a3a,0,0,0,h);sph(.08,0x6a4220,-.2,.12,0,h);bewegt(h,t=>{h.position.x=-.2+Math.sin(t*3)*.45});R.kasten(-1,-6.8,3.4,1.1)})();
  for(let i=0;i<18;i++){const a=i*2.4,q=.4+(i%5)*.35;R.i('sph',-1+Math.cos(a)*q*2.2,.06,-5.6+Math.sin(a)*q*.8,.16,.07,.12,i%2?0xf2dca8:0xe8cc90,a)}
  {const m=rfig(R,-1,-5.5,Math.PI,{j:0x6a5a4a,h:0x4a4a3a,hr:0x9a9a9a,bart:1,bartf:0xd8d8d8,schuerze:1,hut:'muetze',hutf:0x8a6a4a,s:1.35,arme:.9});armSchwung(m,'ar',.9,.3,3,0);armSchwung(m,'al',.9,.3,3,0)}
  /* Bretterstapel in der Werkstatt */
  for(let i=0;i<6;i++)R.i('box',2.4,.1+i*.12,-7.2+(i%2)*.06,1.2,.1,2.6,i%2?0xd8a868:0xc89a5a);R.kasten(2.4,-7.2,1.4,2.8);
  /* das Tischlein deck dich: weißes Tuch, Braten, Obst, Kuchen, Krug, Teller; Glitzer schwebt darüber */
  (function(){const t=tischL(g,4.4,-1.2,2.6,1.5,0x9a6a3a,0);box(2.7,.03,1.6,0xfdfaf0,0,1.03,0,t);[-1,1].forEach(s=>box(2.7,.35,.02,0xfdfaf0,0,.87,s*.8,t));
    cyl(.42,.04,0xf2f0ea,-.75,1.06,0,t);sph(.32,0x9a5a2a,-.75,1.22,0,t,1.3,.6,.9);sph(.07,0x4a9a44,-.6,1.4,.1,t);
    cyl(.32,.14,0xf2f0ea,.1,1.1,-.3,t);[[0,0,0xd8302a],[.12,.08,0xf2c230],[-.1,.1,0x4caf6a],[.05,-.12,0xf27a2a],[-.08,-.06,0x8a4ab0]].forEach(p=>sph(.1,p[2],.1+p[0],1.24,-.3+p[1],t));
    cyl(.34,.18,0x6a3a22,.85,1.13,.15,t);cyl(.34,.1,0xf6e6f0,.85,1.27,.15,t);for(let i=0;i<5;i++){const a=i*1.256;sph(.05,0xd8302a,.85+Math.cos(a)*.24,1.35,.15+Math.sin(a)*.24,t)}
    cyl(.12,.32,0x3b8fc4,.3,1.21,.45,t);[-.3,.6].forEach(x=>cyl(.22,.03,0xf2f0ea,x,1.06,.5,t));
    const gl=grp(0,1.6,0,t),G=[0,1,2,3,4].map(i=>{const m=new THREE.Mesh(gSph,new THREE.MeshBasicMaterial({color:i%2?0xfff6a0:0xffffff}));m.scale.setScalar(.06);gl.add(m);return m});
    bewegt(gl,tt=>{G.forEach((m,i)=>{const a=tt*.8+i*1.256;m.position.set(Math.cos(a)*1.1,Math.sin(tt*1.7+i)*.25,Math.sin(a)*.6)})});R.kasten(4.4,-1.2,2.8,1.7)})();
  hocker(g,4.4,.2,.6);hocker(g,2.8,-1.2,.6);R.k(4.4,.2,.4);R.k(2.8,-1.2,.4);
  /* der Goldesel mit rotem Tuch, darunter glänzende Goldtaler */
  (function(){const w=grp(-5.6,0,1.6,g);w.rotation.y=-.9;const e=feGoldeselM(w);e.scale.setScalar(1.2);leben(e);box(.9,.06,1,0xd8302a,0,1.85,0,w);box(.92,.08,.06,0xf2c230,0,1.7,.5,w);box(.92,.08,.06,0xf2c230,0,1.7,-.5,w);R.k(-5.6,1.6,1.3)})();
  (function(){for(let i=0;i<14;i++){const a=i*2.1,q=.3+(i%4)*.25;R.i('cyl',-4.2+Math.cos(a)*q,.05+(i%3)*.04,2.8+Math.sin(a)*q,.16,.04,.16,0xf2c230)}
    const k=grp(-4.2,.4,2.8,g),T=[0,1,2].map(i=>{const c=cyl(.15,.04,0xf6d040,0,0,0,k);c.rotation.x=Math.PI/2;return c});bewegt(k,t=>{T.forEach((c,i)=>{const f=(t*.6+i/3)%1;c.position.set((i-1)*.3,f*.9,0);c.rotation.y=t*4+i})})})();
  /* Sack, aus dem nur ein Holzstock schaut */
  (function(){const p=R.P(5.8,4.4);sack(p[0],p[1],0xb89a6a,1);const s=cyl(.07,1.3,0x8a5a32,5.95,1.4,4.4,g);s.rotation.z=-.25;cyl(.1,.06,0x6a4220,5.8,.98,4.4,g)})();
  /* die drei Söhne und ein Mädchen, das am Tisch staunt */
  rfig(R,2.2,-3,.9,{j:0x3b6fc4,h:0x4a4a5a,hr:0x6b4626,s:1.25,arme:.7});
  {const m=rfig(R,-3.2,4.4,-2.2,{j:0x4caf6a,h:0x6a4a2a,hr:0xb5651d,s:1.2});armSchwung(m,'al',.8,.35,2.2,0)}
  rfig(R,4.4,5.8,-2.6,{j:0xc8443a,h:0x3a3a44,hr:0x2a1d14,st:'cap',s:1.15,arme:.4});
  rfig(R,6.5,-.2,-1.2,{j:0xf27aa0,hr:0xe8c24a,st:'zoepfe',rock:0x7a5ab8,s:1.05,arme:1.2});
  /* Sägebock mit Brett, Holzstapel, Apfelbaum, Blumen */
  (function(){const s=grp(-6.8,0,-2.4,g);s.rotation.y=.5;[-1,1].forEach(q=>[-1,1].forEach(r=>{const b=box(.1,1,.1,0x7a5030,q*.6,.45,r*.18,s);b.rotation.x=r*.25}));box(1.4,.12,.12,0x7a5030,0,.9,0,s);box(2.2,.08,.4,0xd8a868,.2,1,0,s);R.k(-6.8,-2.4,1.1)})();
  {const p=R.P(-8,4.4);holzstapel(p[0],p[1],R.ry+.3)}{const p=R.P(7,6.4);apfelbaum(p[0],p[1],.85)}
  [[-2.6,9],[3.2,9.4],[-8.6,-5],[7.6,-4.4]].forEach((p,i)=>{const q=R.P(p[0],p[1]);for(let k=0;k<5;k++)blumeI(q[0]+(nr()-.5)*1.8,q[1]+(nr()-.5)*1.8,(i+k)%6)})}

/* ---------- Schlaraffenland ---------- */
function ortSchlaraffen(){const R=rahmen('Schlaraffenland'),g=R.g,RZ=13,GA=Math.PI/2,GD=Math.asin(3.4/RZ),GW=Math.PI*2-2*GD;
  R.sch(0,0,14,0x9ad070,.06);
  /* Zaun aus Würstchen: stehende Würstchen als Pfosten, Würstchenketten als Latten */
  (function(){let pa=null;const n=30;for(let i=0;i<=n;i++){const a=GA+GD+GW*i/n,x=Math.cos(a)*RZ,z=Math.sin(a)*RZ;R.i('cyl',x,.65,z,.15,1.1,.15,0xb8603a);R.i('sph',x,1.22,z,.15,.12,.15,0xb8603a);[.5,1].forEach(y=>R.i('sph',x,y,z,.17,.13,.17,0x9a4a2a));if(pa)R.linie(pa[0],pa[1],x,z,.15);pa=[x,z]}
    [1,.5].forEach(h=>{const t=new THREE.Mesh(new THREE.TorusGeometry(RZ,.1,5,40,GW),mat(0xc8703e));t.rotation.z=GA+GD;t.rotation.x=Math.PI/2;t.position.y=h;g.add(t)})})();
  /* Lebkuchenherzen am Zaun */
  for(let i=0;i<10;i++){const a=GA+GD+GW*(i+.5)/10,x=Math.cos(a)*(RZ-.15),z=Math.sin(a)*(RZ-.15),r=-a+Math.PI/2;R.i('sph',x,.78,z,.28,.26,.06,0x9a5a2a,r);R.i('sph',x,.78,z,.2,.18,.07,0xf6f0e6,r)}
  /* Berg aus süßem Brei mit Löffel */
  (function(){const b=grp(-6.4,0,-6.6,g);sph(3.2,0xf2e2b0,0,0,0,b,1,.75,1).castShadow=true;sph(1.6,0xa8682a,0,1.95,0,b,1,.35,1);sph(.8,0xf6d870,.3,2.3,.4,b,1,.3,1);const l=grp(1.4,2.4,1,b);l.rotation.z=-.6;box(.12,1.8,.06,0xc4cad0,0,.6,0,l);sph(.3,0xc4cad0,0,-.4,0,l,1,1.4,.4);R.k(-6.4,-6.6,3)})();
  /* rosa Pudding mit Sahne und Kirsche */
  (function(){const b=grp(-10,0,-1.6,g);sph(1.3,0xf2a0b8,0,.9,0,b,1,.85,1).castShadow=true;cyl(1.32,.3,0xe890a8,0,.15,0,b);sph(.7,0xfdfaf0,0,1.9,0,b,1,.5,1);sph(.22,0xd8202a,0,2.25,0,b);R.k(-10,-1.6,1.4)})();
  /* Riesentorte mit drei Stockwerken, Sahnetupfen und Kirschen */
  (function(){const b=grp(1,0,-8.6,g);cyl(2.4,1.2,0x6a3a22,0,.6,0,b,true);cyl(2.45,.15,0xfdfaf0,0,1.2,0,b);cyl(1.8,1,0xf2a8c0,0,1.75,0,b,true);cyl(1.85,.12,0xfdfaf0,0,2.25,0,b);cyl(1.2,.9,0xfdfaf0,0,2.75,0,b,true);sph(.45,0xd8202a,0,3.4,0,b,1,1.1,1);cone(.25,.25,0x4caf6a,0,3.85,0,b);
    for(let i=0;i<14;i++){const a=i/14*6.283;R.i('sph',1+Math.cos(a)*2.25,1.3,-8.6+Math.sin(a)*2.25,.2,.17,.2,0xfdfaf0)}
    for(let i=0;i<10;i++){const a=i/10*6.283;R.i('sph',1+Math.cos(a)*1.65,2.35,-8.6+Math.sin(a)*1.65,.16,.14,.16,0xfdfaf0);R.i('sph',1+Math.cos(a+.3)*1.05,3.25,-8.6+Math.sin(a+.3)*1.05,.13,.13,.13,0xd8202a)}R.k(1,-8.6,2.6)})();
  /* Teich und Bach aus Milch, Ufer aus Keksen, kleine Brücke aus Lebkuchen */
  (function(){const m=mesh(gDisc,0xfbfaf4,7.6,.1,-3.6,2.6,.12,2.6,g);m.receiveShadow=true;for(let i=0;i<18;i++){const a=i/18*6.283;R.i('cyl',7.6+Math.cos(a)*2.8,.12,-3.6+Math.sin(a)*2.8,.38,.16,.38,i%2?0xd8a060:0xc8904a)}R.k(7.6,-3.6,2.9);
    [[9.2,-1,1],[9.6,.6,.9],[10,2.2,.85],[10.2,3.8,.8]].forEach(p=>R.i('cyl',p[0],.09,p[1],p[2],.06,p[2],0xfbfaf4));R.kasten(9.8,1.4,2.4,6.4);
    const br=grp(9.6,0,.8,g);br.rotation.y=-1.3;box(1.2,.16,2.6,0xb8783a,0,.45,0,br,true);[-1,1].forEach(s=>box(.1,.5,2.6,0x9a5a2a,s*.6,.75,0,br));for(let i=0;i<5;i++)box(1.1,.04,.12,0xf6f0e6,0,.55,-1+i*.5,br)})();
  /* Häuschen aus Lebkuchen mit Pfannkuchen-Dach, Zuckerguss-Tupfen */
  (function(){const h=grp(6.2,0,-9.2,g);h.rotation.y=-.4;box(2.6,2,2.2,0xb8783a,0,1,0,h,true);box(.8,1.3,.08,0x7a4a22,0,.65,1.12,h);[-1,1].forEach(s=>{box(.5,.5,.08,0xf6e6a0,s*.85,1.3,1.12,h);box(.6,.08,.1,0xfdfaf0,s*.85,1.6,1.14,h)});
    for(let i=0;i<5;i++){cyl(1.9-i*.12,.2,i%2?0xe8b860:0xd8a850,0,2.1+i*.2,0,h,i===0)}cyl(1.2,.06,0x8a4a1a,0,3.06,0,h);box(.5,.3,.4,0xfff2a0,0,3.25,0,h);
    for(let i=0;i<8;i++)sph(.07,[0xfdfaf0,0xe0304a,0x4caf6a,0xf2c230][i%4],-1.1+i*.31,.25+(i%2)*.3,1.12,h);R.k(6.2,-9.2,1.9)})();
  /* Pavillon aus Zuckerstangen mit Pfannkuchen-Dach */
  (function(){const p=grp(-9.2,0,3.8,g);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(q=>{cyl(.12,2.4,0xf6f0f0,q[0]*1.1,1.2,q[1]*1.1,p);for(let k=0;k<4;k++)cyl(.13,.14,0xe0304a,q[0]*1.1,.4+k*.55,q[1]*1.1,p);R.k(-9.2+q[0]*1.1,3.8+q[1]*1.1,.2)});
    for(let i=0;i<4;i++)cyl(2.1-i*.25,.18,i%2?0xe8b860:0xd8a850,0,2.5+i*.18,0,p,i===0);sph(.5,0xfdfaf0,0,3.2,0,p,1,.5,1);sph(.15,0xd8202a,0,3.45,0,p)})();
  /* Bäume, an denen Kuchenstücke und Brezeln wachsen */
  [[-7.2,9.6],[10.4,6.4],[-3.6,-11.4],[-11,-4.4]].forEach((p,i)=>{const q=R.P(p[0],p[1]);inst('cyl',q[0],1.2,q[1],.3,2.4,.3,0x6a4a30);inst('sphT',q[0],3.5,q[1],2,1.6,2,0x4f9a3e);
    for(let k=0;k<6;k++){const a=k*1.05+i,x=p[0]+Math.cos(a)*1.8,z=p[1]+Math.sin(a)*1.8;R.i(k%2?'cyl':'box',x,3+(k%3)*.35,z,k%2?.25:.36,k%2?.2:.22,k%2?.25:.3,[0x6a3a22,0xf2a8c0,0xf6e6a0][k%3],a)}
    for(let k=0;k<2;k++){const a=k*3.1+i*.7,b=new THREE.Mesh(new THREE.TorusGeometry(.26,.08,5,10),mat(0xb8702a));b.position.set(p[0]+Math.cos(a)*1.9,2.8,p[1]+Math.sin(a)*1.9);b.rotation.y=-a;g.add(b)}R.k(p[0],p[1],.5)});
  /* faule Leute liegen auf der Wiese: der Bauch hebt sich, ein Arm winkt */
  feFaul(R,-6.4,1.4,.4,{j:0x3b6fc4,h:0x6a4a2a,hr:0x6b4626,hut:'hut',hutf:0x6a4a2a,s:1.25,decke:0xd8504a},0);
  feFaul(R,5.4,3.4,-.5,{j:0xe0605a,hr:0xe8c24a,st:'zoepfe',rock:0x4caf6a,hut:'kopftuch',hutf:0xf2c230,s:1.2,decke:0x3b8fc4},2);
  feFaul(R,-4.6,7.8,.9,{j:0xf2c230,h:0x3a3a44,hr:0x2a1d14,st:'cap',s:.95,decke:0x7a5ab8},4);
  /* Teller mit Pfannkuchen und Würstchen neben den Faulen */
  [[-4.6,2.6],[4,4.6]].forEach(p=>{R.i('cyl',p[0],.05,p[1],.4,.04,.4,0xf2f0ea);for(let k=0;k<3;k++)R.i('cyl',p[0],.1+k*.05,p[1],.3,.05,.3,0xe8b860);R.i('box',p[0]+.5,.1,p[1]+.3,.5,.12,.12,0xb8603a,.4)});
  [[-2.8,10.2],[3.2,10.4],[-8.8,-9],[11,-4]].forEach((p,i)=>{const q=R.P(p[0],p[1]);for(let k=0;k<6;k++)blumeI(q[0]+(nr()-.5)*1.8,q[1]+(nr()-.5)*1.8,(i+k)%6)})}

/* ---------- Windmühle ---------- */
function ortWindmuehle(){const R=rahmen('Windmühle'),g=R.g,MX=-.6,MZ=-6.6;
  R.sch(0,0,11.2,0xc9d88a,.06);
  /* Mühle: Steinsockel, sich verjüngender Turm, Galerie, rote Haube, Tür und Fenster */
  (function(){const m=grp(MX,0,MZ,g);cyl(3,1,0x9a948a,0,.5,0,m,true);const t=new THREE.Mesh(new THREE.CylinderGeometry(1.9,2.6,5.6,12),mat(0xf4ead2));t.position.y=3.8;t.castShadow=true;m.add(t);
    const ga=new THREE.Mesh(new THREE.TorusGeometry(2.45,.08,5,24),mat(0x6a4220));ga.rotation.x=Math.PI/2;ga.position.y=4.2;m.add(ga);cyl(2.5,.1,0x8a5a32,0,3.75,0,m);
    cone(2.4,2.6,0xb94a3a,0,7.9,0,m,true);cyl(2.05,.25,0x8a3a2a,0,6.6,0,m);
    box(1.1,1.9,.2,0x6a4220,0,1.95,2.45,m);box(1.3,.12,.24,0x4a3220,0,2.95,2.42,m);[[-1.1,4.6],[1.1,4.6],[0,5.6]].forEach(p=>{box(.5,.6,.12,0x4a6a98,p[0],p[1],Math.sqrt(4.6-p[0]*p[0]*.8),m);box(.62,.08,.14,0xf6f0e0,p[0],p[1]-.34,Math.sqrt(4.6-p[0]*p[0]*.8)+.02,m)});
    const sa=grp(0,6.9,2.35,m);cyl(.3,.6,0x7a5230,0,0,0,sa).rotation.x=Math.PI/2;sph(.38,0x7a5230,0,0,.3,sa);const fl=grp(0,0,.45,sa);
    for(let i=0;i<4;i++){const a=grp(0,0,0,fl);a.rotation.z=i*Math.PI/2;box(.2,4.6,.14,0x8a5a32,0,2.4,0,a);box(1.3,3.6,.04,0xf6f2e6,.75,2.9,0,a);for(let k=0;k<4;k++)box(1.3,.05,.06,0x8a5a32,.75,1.4+k*1,.02,a)}
    bewegt(fl,t=>{fl.rotation.z=t*.5});R.k(MX,MZ,3.1);R.kasten(MX,MZ+3.3,3,1.4)})();
  /* Mühlstein lehnt am Sockel, Mehlsäcke vor der Tür */
  (function(){const s=cyl(1,.3,0xa8a29a,MX+3.2,1,MZ-1.6,g,true);s.rotation.x=Math.PI/2;cyl(.18,.32,0x6a6a6a,MX+3.2,1,MZ-1.6,g).rotation.x=Math.PI/2;R.k(MX+3.2,MZ-1.6,.9)})();
  [[3.3,-5.4,1],[4.2,-4.6,.9],[4,-6.4,1],[3.6,-5.5,.8,1]].forEach(q=>{if(q[3]){sph(.4,0xf2eee4,q[0],1.25,q[1],g,1,1.15,.85);return}const p=R.P(q[0],q[1]);sack(p[0],p[1],0xf2eee4,q[2])});
  /* der Müller (ganz weiß vom Mehl) winkt, die Müllerin füttert die Hühner */
  {const m=rfig(R,3,-2.8,.4,{j:0xf6f4ee,h:0xe8e4da,hr:0x9a9a9a,hut:'muetze',schuerze:1,s:1.35});armSchwung(m,'ar',2.4,.5,3,0)}
  {const m=rfig(R,-4.4,3.4,-.6,{j:0x9a6ab0,hr:0x8a5a32,st:'zoepfe',rock:0x6a8a4a,schuerze:1,hut:'kopftuch',s:1.3});armSchwung(m,'al',1,.5,2,0);for(let i=0;i<10;i++)R.i('sph',-5.6+(i%5)*.35,.06,4.6+Math.floor(i/5)*.4+(i%2)*.1,.05,.04,.05,0xe8c850)}
  [[henneM,-6.2,4.4,.4],[henneM,-5,5.6,2],[henneM,-3.4,5.4,-2.4],[hahnM,-7.6,3.6,1],[henneM,-6.8,6.2,3.4]].forEach(q=>{const t=grp(q[1],0,q[2],g);t.rotation.y=q[3];const h=q[0](t);h.scale.setScalar(1.1);leben(h);R.k(q[1],q[2],.4)});
  /* Esel trägt zwei Mehlsäcke */
  (function(){const w=grp(6.4,0,-1.4,g);w.rotation.y=2.6;const e=eselM(w);e.scale.setScalar(1.2);leben(e);[-1,1].forEach(s=>sph(.36,0xf2eee4,.05,1.35,s*.58,w,1,1.25,.75));box(.2,.06,1.1,0x8a5a32,.05,1.82,0,w);R.k(6.4,-1.4,1.3)})();
  /* Karren mit Säcken */
  (function(){const k=grp(6,0,4,g);k.rotation.y=.4;box(2.4,.18,1.4,0x9a6a3a,0,.9,0,k,true);[-1,1].forEach(s=>{box(2.4,.4,.08,0x8a5a32,0,1.15,s*.7,k);const r=cyl(.55,.12,0x6a4220,0,.55,s*.8,k);r.rotation.x=Math.PI/2;cyl(.12,.16,0x3a2a1a,0,.55,s*.86,k).rotation.x=Math.PI/2});[-1,1].forEach(s=>box(1.8,.08,.08,0x6a4220,-2,.85,s*.4,k));
    [[-.6,0],[.1,.2],[.7,-.2],[.2,-.3,1]].forEach(p=>sph(.38,0xf2eee4,p[0],1.35+(p[2]?.5:0),p[1],k,1,.85,1.1));R.kasten(5.4,3.8,4.4,1.8,.4)})();
  /* Getreidefeld mit Ähren, am Rand Sonnenblumen */
  (function(){const kp=[];for(let i=0;i<9;i++)for(let j=0;j<13;j++){const x=-9.8+i*.62+(j%2)*.3,z=-7.6+j*.68;if(Math.hypot(x,z)>10.4||x>-4.6)continue;R.i('cyl',x,.7,z,.04,1.4,.04,0xd9b84a);R.i('cyl',x,1.55,z,.12,.5,.12,(i+j)%3?0xe6c65a:0xd8b040)}
    R.kasten(-7.2,-3.4,5.2,8.6);[[-9.6,1.5],[-8.4,1.6],[-7.2,1.5],[-6,1.6]].forEach(p=>{const q=R.P(p[0],p[1]);sonnenblume(q[0],q[1],2.3)})})();
  /* Apfelbaum, Kürbisse, Milchkanne, Blumen */
  {const p=R.P(7.6,-5.8);apfelbaum(p[0],p[1],.8)}
  [[7.6,7.2],[8.6,6],[6.6,8.2]].forEach((p,i)=>{const q=R.P(p[0],p[1]);kuerbis(q[0],q[1],.8+i*.1)});R.k(7.6,7.1,1.4);
  {const p=R.P(4.4,-3.6);kanne(p[0],p[1])}
  {const p=R.P(MX,MZ);sitz(p[0],9.4,p[1],R.ry,1,1.2)}
  [[-3.6,8.6],[3.6,9],[9.4,1.6],[-9.6,5.6]].forEach((p,i)=>{const q=R.P(p[0],p[1]);for(let k=0;k<5;k++)blumeI(q[0]+(nr()-.5)*1.8,q[1]+(nr()-.5)*1.8,(i+k)%6)})}

function etappe3Feld(){ortRuebenacker();ortSchweinchen();ortTischlerei();ortSchlaraffen();ortWindmuehle()}
/* ==================== Etappe 3: Wald, Teil 2 (5 Orte) ==================== */
/* Lokale Koordinaten je Ort: +z zeigt zum Stichweg (Eingang). Der Streifen |x|<2.5 vom Eingang bis etwa zur Mitte bleibt frei. */
const wa2Okt=new THREE.OctahedronGeometry(1,0),wa2Dod=new THREE.DodecahedronGeometry(1,0),wa2Licht=new THREE.MeshBasicMaterial({color:0xffe08a});
const wa2EDEL=[0xe0304a,0x3a7ae0,0x3ac87a,0xb06ae0,0x40d0e0];
/* dünner Stab von Punkt a nach Punkt b (lokal in par) */
function wa2Stab(par,a,b,r,col){const v=new THREE.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]),L=v.length(),m=cyl(r,L,col,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,par);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),v.normalize());return m}
/* Grubengleis entlang lokaler Punkte: zwei Schienen, Schwellen instanziert */
function wa2Gleis(R,P){for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz),th=Math.atan2(dx,dz),q=grp((a[0]+b[0])/2,0,(a[1]+b[1])/2,R.g);q.rotation.y=th;
  [-.45,.45].forEach(o=>box(.1,.12,L+.08,0x7a7a84,o,.17,0,q));const n=Math.max(1,Math.round(L/.75));for(let k=0;k<n;k++){const f=(k+.5)/n;R.i('box',a[0]+dx*f,.07,a[1]+dz*f,1.35,.1,.28,0x6a4a2a,th)}}}
/* Kristallgruppe (bunte Spitzen, instanziert) */
function wa2Kristalle(R,lx,lz,y,n,s,k){k=k||0;for(let i=0;i<n;i++){const a=i*2.3,q=(i%3)*.22*s,h=(.5+((i*7)%5)*.18)*s;R.i('con',lx+Math.cos(a)*q,y+h/2,lz+Math.sin(a)*q,.13*s,h,.13*s,wa2EDEL[(i+k)%5],a)}}
/* Zwerg mit Zipfelmütze und Bart */
function wa2Zwerg(par,x,z,rot,i,o){o=o||{};const F=[[0xd8302a,0x3b6fc4],[0x3b6fc4,0x8a3a2a],[0x4caf6a,0xa8743f],[0xf2c230,0x3a6a4a],[0xe8862a,0x6a4a8a]][i%5];
  return mfig(x,z,rot,{j:F[1],h:0x5a4a3a,hr:[0xd8d8d8,0x8a5a32,0xb0b0b0,0xc8a060,0x6a4a2a][i%5],bart:1,bartf:[0xf2f2f2,0x9a6a3a,0xd8d8d8,0xe8c070,0x8a6a4a][i%5],hut:'zipfel',hutf:F[0],s:o.s||.72,y:o.y,sitzt:o.sitzt,arme:o.arme},par)}
/* Spitzhacke in der rechten Hand */
function wa2Pickel(m){const p=grp(0,-.76,0,m.ar);cyl(.04,1.1,0x8a5a32,0,0,.45,p).rotation.x=Math.PI/2;box(.08,.75,.1,0x6a6a72,0,0,.95,p);return p}
/* Handlaterne (bleibt beim Schwingen senkrecht) */
function wa2Handlaterne(arm){const l=grp(0,-.82,0,arm);box(.04,.2,.04,0x2a2a2e,0,-.1,0,l);box(.3,.36,.3,0x2a2a2e,0,-.38,0,l);const s=new THREE.Mesh(gBox,wa2Licht);s.scale.set(.24,.3,.32);s.position.y=-.38;l.add(s);cone(.22,.16,0x2a2a2e,0,-.12,0,l);return l}
/* Spinnrad (Rad dreht sich, Goldfaden zur Spule) */
function wa2Spinnrad(par,x,z,rot){const s=grp(x,0,z,par),H=0x9a6a3a,D=0x6a4220;s.rotation.y=rot||0;
  box(1.7,.14,.45,H,0,.78,0,s,true).rotation.z=.12;[[-.68,-.16],[-.68,.16],[.62,0]].forEach(p=>cyl(.05,.82,D,p[0],.4,p[1],s));
  [-1,1].forEach(q=>box(.07,.95,.07,D,-.35,1.25,q*.13,s));
  const rad=grp(-.35,1.62,0,s);rad.add(new THREE.Mesh(new THREE.TorusGeometry(.55,.045,6,22),mat(H)));for(let i=0;i<4;i++)box(.04,1.08,.03,D,0,0,0,rad).rotation.z=i*Math.PI/4;cyl(.08,.3,D,0,0,0,rad).rotation.x=Math.PI/2;
  bewegt(rad,t=>{rad.rotation.z=-t*2.4});
  box(.06,.55,.06,D,.6,1.1,0,s);cyl(.1,.32,0xf2c230,.6,1.4,0,s).rotation.z=Math.PI/2;
  wa2Stab(s,[-.35,2.17,0],[.55,1.48,0],.014,0xf6d040);wa2Stab(s,[-.35,1.07,0],[.55,1.32,0],.014,0xf6d040);
  cyl(.03,1.3,D,.15,1.5,-.14,s);cone(.2,.6,0xe8c850,.15,2.1,-.14,s);return s}
/* Bett mit Kopfteil, Kissen und Decke (Kopf nach -z) */
function wa2Bett(par,x,z,L,W,col){const b=grp(x,0,z,par),H=0x9a6a3a;box(W,.3,L,H,0,.3,0,b,true);box(W-.08,.22,L-.1,0xf6f2e6,0,.56,0,b);box(W+.04,.14,L*.58,col,0,.68,L*.2,b);sph(.24*W,0xffffff,0,.72,-L*.34,b,1.4,.45,.8);
  box(W+.1,.6+L*.25,.12,H,0,.55+L*.12,-L/2,b,true);box(W+.1,.5,.12,H,0,.45,L/2,b);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>box(.12,.16,.12,0x6a4220,p[0]*(W/2-.08),.08,p[1]*(L/2-.08),b));return b}
/* Stuhl in Größe s */
function wa2Stuhl(par,x,z,s){const c=grp(x,0,z,par);box(.62*s,.08,.62*s,0x9a6a3a,0,.62*s,0,c,true);box(.62*s,.75*s,.08,0x9a6a3a,0,1.02*s,-.28*s,c);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>box(.07,.62*s,.07,0x6a4220,p[0]*.25*s,.31*s,p[1]*.25*s,c));return c}
/* Stern-Form (für Girlanden) */
let wa2SG=null;function wa2Stern(){if(!wa2SG){const s=new THREE.Shape();for(let k=0;k<10;k++){const r=k%2?.17:.42,a=k*Math.PI/5+Math.PI/2;if(k)s.lineTo(Math.cos(a)*r,Math.sin(a)*r);else s.moveTo(Math.cos(a)*r,Math.sin(a)*r)}s.closePath();wa2SG=new THREE.ExtrudeGeometry(s,{depth:.08,bevelEnabled:false});wa2SG.translate(0,0,-.04)}return wa2SG}
/* Reh (Brüderchen) mit goldenem Halsband */
const wa2RehM=automerge(function(par){return vier(par,{f:0xb5793e,w:0xf0e6d0,d:0x4a3220,lf:0xa06a36,sc:0xe6d8bc,h:1.2,bl:.85,bh:.42,bw:.34,lr:.06,bauch:1,na:.55,nl:.85,nr:.12,hr:.2,hl:1.6,ht:.3,gr:1,oh:1.7,tr:.12,tl:1,
  x:(g,kh,tl,nk)=>{sph(.3,0xf6eedc,-.8,1.2,0,g,.5,1,.9);const t=new THREE.Mesh(new THREE.TorusGeometry(.15,.045,6,14),mat(0xf2c230));t.position.y=.62;t.rotation.x=Math.PI/2;nk.add(t);sph(.06,0xf2c230,.17,.56,0,nk,.6,1,1)}})});

/* ---------- Zwergenmine ---------- */
function ortZwergenmine(){const R=rahmen('Zwergenmine'),g=R.g,ST=0x8a8680,BA=0x6a4424;
  R.sch(0,0,14.2,0x98a07a,.06);
  for(let i=0;i<44;i++){const a=i*2.4,q=2.5+((i*37)%105)/10;R.i('sph',Math.cos(a)*q,.07,Math.sin(a)*q-1,.28,.12,.22,[0x8a8478,0xa8a296,0x6e6a62][i%3],a)}
  /* Felshügel mit Moos, Höhe der Oberfläche für Kristalle */
  const hy=(x,z)=>{const a=x/10.45,b=(z+10.6)/4.675,q=1-a*a-b*b;return q>0?6.325*Math.sqrt(q):0};
  sph(5.5,ST,0,0,-10.6,g,1.9,1.15,.85).castShadow=true;sph(3.6,0x7e7a74,-6.6,0,-8.4,g,1.2,1.05,1).castShadow=true;sph(3.2,0x96928a,6.8,0,-8.8,g,1.1,1.2,1).castShadow=true;sph(2.6,0x8a8680,2.6,4.6,-11.2,g,1.4,1,1);
  [[0,6.2,-10.8,3.2],[-6.8,3.5,-8.6,2],[6.9,3.7,-9,1.7],[3,7,-11.4,1.8]].forEach(p=>sph(p[3],0x5f9a3a,p[0],p[1],p[2],g,1.2,.3,1));
  R.k(0,-10.4,4.6);R.k(-4.5,-10.4,3.8);R.k(4.5,-10.4,3.8);R.k(-6.6,-8.4,3.9);R.k(6.8,-8.8,3.4);R.k(-8.4,-10.2,2);R.k(8.4,-10.2,2);
  /* Stolleneingang mit Holzbalken und Grubenlampe */
  box(2.2,2.7,1.4,0x1a1410,0,1.35,-6.2,g);[-1.3,1.3].forEach(x=>cyl(.19,3.1,BA,x,1.55,-5.4,g,true));box(3.5,.42,.5,BA,0,3.2,-5.4,g,true);box(2.4,.3,.36,BA,0,2.85,-5.75,g);
  [-1,1].forEach(s=>{box(.16,1.1,.16,BA,s*.95,2.55,-5.3,g).rotation.z=s*.7});
  (function(){const l=grp(.9,2.95,-5.05,g);box(.04,.3,.04,0x2a2a2e,0,-.1,0,l);box(.3,.36,.3,0x2a2a2e,0,-.42,0,l);const s=new THREE.Mesh(gBox,wa2Licht);s.scale.set(.24,.28,.34);s.position.y=-.42;l.add(s);bewegt(l,t=>{l.rotation.z=Math.sin(t*1.3)*.12})})();
  /* Kristalle wachsen aus dem Fels */
  wa2Kristalle(R,-5.2,-5.3,.1,7,1.1,0);wa2Kristalle(R,5.5,-5.9,.1,6,1,2);wa2Kristalle(R,-2.6,-6.3,.6,5,.9,1);wa2Kristalle(R,3.2,-7.6,hy(3.2,-7.6)-.2,6,1.2,3);wa2Kristalle(R,-3.4,-9.4,hy(-3.4,-9.4)-.2,5,1.3,4);wa2Kristalle(R,1,-12,hy(1,-12)-.2,4,1.4,2);
  [[-5.3,.6,-5.2,0],[-4.6,.4,-5,3],[5.3,.5,-5.8,1],[6,.7,-5.8,4]].forEach((p,i)=>{mesh(wa2Okt,wa2EDEL[p[3]],p[0],p[1],p[2],.25,.6,.25,g).rotation.set(.3*(i%2?1:-1),i,.4*(i%2?-1:1))});
  /* Gleis aus dem Stollen, Prellbock, Lore voller Kristalle und Goldklumpen rollt hin und her */
  wa2Gleis(R,[[0,-6.6],[0,-3.8],[.32,-2.7],[1.1,-1.92],[2.2,-1.6],[9.4,-1.6]]);box(.5,.8,1.4,BA,9.75,.4,-1.6,g,true);R.k(9.75,-1.6,.8);
  (function(){const lg=grp(5.6,0,-1.6,g),lo=grp(0,0,0,lg);box(1.7,.75,1.15,0x5a5048,0,.85,0,lo,true);box(1.8,.1,1.25,0x3a3a40,0,1.24,0,lo);[-.5,.5].forEach(x=>box(.08,.78,1.2,0x3a3a40,x,.85,0,lo));
    [[-.55,-1],[-.55,1],[.55,-1],[.55,1]].forEach(p=>cyl(.22,.1,0x2a2a2e,p[0],.45,p[1]*.5,lo).rotation.x=Math.PI/2);sph(.62,0x6e6a64,0,1.25,0,lo,1.2,.45,.8);
    [[-.4,1.45,.2,0],[.1,1.55,-.15,1],[.45,1.4,.25,2],[-.1,1.5,.3,3],[.5,1.45,-.25,4]].forEach((p,i)=>{mesh(wa2Okt,wa2EDEL[p[3]],p[0],p[1],p[2],.13,.32,.13,lo).rotation.set(i*.4-.6,0,i*.5-.8)});
    [[-.5,1.42,-.2],[.2,1.5,.15],[0,1.38,-.35]].forEach(p=>mesh(wa2Dod,0xf2c230,p[0],p[1],p[2],.17,.14,.17,lo));
    bewegt(lo,t=>{lo.position.x=Math.sin(t*.45)*2.6})})();
  /* zwei Zwerge hacken Kristalle, einer leuchtet mit der Laterne */
  [[-5,-4.2,0],[5.6,-4.7,1]].forEach(q=>{const m=wa2Zwerg(g,q[0],q[1],Math.PI,q[2]);wa2Pickel(m);armSchwung(m,'ar',1.3,.75,3.2,q[2]*1.7);R.k(q[0],q[1],.55)});
  {const m=wa2Zwerg(g,-2.1,-4.3,.4,2,{arme:.3}),A=m.al,l=wa2Handlaterne(A);bewegt(A,t=>{const w=1.5+Math.sin(t*1.4)*.15;A.rotation.x=-w;l.rotation.x=w});R.k(-2.1,-4.3,.55)}
  /* Zwerg sitzt auf einem Stein und sortiert Kristalle in Kisten */
  felsen(-7.4,1.8,.8,g);R.k(-7.4,1.8,.9);{const m=wa2Zwerg(g,-7.4,1.8,Math.PI/2,3,{sitzt:1,y:1,arme:.8});armSchwung(m,'ar',.8,.2,2.2)}
  [[-5.8,1.6,0],[-5.8,2.8,2]].forEach(p=>{box(1.2,.5,.9,0xa8743f,p[0],.25,p[1],g,true);box(1.24,.08,.94,0x6a4220,p[0],.5,p[1],g);wa2Kristalle(R,p[0],p[1],.4,6,.6,p[2])});
  box(1.2,.5,.9,0xa8743f,-5.8,.25,4,g,true);for(let i=0;i<7;i++)R.i('sph',-6.1+(i%3)*.3,.55+(i>4?.1:0),3.8+(i%2)*.35,.2,.15,.18,0xf2c230,i);R.kasten(-5.8,2.8,1.4,3.6);
  /* Zwerg schiebt eine Schubkarre voller Gold */
  {const p=R.P(7.2,4.6);schubkarre(p[0],p[1],R.ry,0xf2c230);wa2Zwerg(g,5.3,4.6,Math.PI/2,4,{arme:.6});R.k(5.3,4.6,.55)}
  /* Goldhaufen vor dem Stollen */
  for(let i=0;i<12;i++){const a=i*2.1,q=(i%4)*.25;R.i('sph',2.8+Math.cos(a)*q,.15+(i<4?.2:0),-4.6+Math.sin(a)*q,.22,.16,.2,0xf2c230,a)}mesh(wa2Dod,0xf6d040,2.8,.45,-4.6,.38,.3,.36,g);R.k(2.8,-4.6,.8);
  /* Werkzeugständer, Grubenholz, Laterne */
  (function(){const w=grp(-9.4,0,-4.2,g);w.rotation.y=.5;[-.9,.9].forEach(x=>box(.12,1.6,.12,BA,x,.8,0,w));box(2,.12,.12,BA,0,1.55,0,w);[-.55,0,.55].forEach((x,i)=>{cyl(.04,1.4,0x8a5a32,x,.85,.08,w);if(i===1)box(.3,.4,.04,0x7a7a82,x,.25,.08,w);else box(.6,.08,.08,0x7a7a82,x,1.5,.1,w)});R.k(-9.4,-4.2,1.1)})();
  holzstapel(...R.P(-10.6,.8),R.ry+.3);holzlaterne(...R.P(-3.4,-5));
  /* Tannen, Farne, Pilze */
  [[-12.6,-3,2],[12.6,-4,2],[-11,6.5,2],[11.6,3.4,0],[12.4,-7.4,2],[-6.5,10.8,4]].forEach(p=>{const q=R.P(p[0],p[1]);baum(q[0],q[1],p[2],1.05)});
  [[-9,5],[9,1.8],[-12,1],[4,9],[-4,8.4]].forEach((p,i)=>{const q=R.P(p[0],p[1]);farn(q[0],q[1],1.1);pilz(q[0]+.8,q[1]+.5,1,i%3);pilz(q[0]-.6,q[1]+.7,.8,(i+1)%3)})}

/* ---------- Lichtung von Rumpelstilzchen ---------- */
function ortRumpelstilzchen(){const R=rahmen('Lichtung von Rumpelstilzchen'),g=R.g,S=grp(0,0,0,g);
  R.sch(0,0,12.4,0x86b85a,.06);
  /* Häuschen im Hintergrund mit Rauch */
  blockhaus(g,-4,-7.6,5,3.8,2.8,{dach:0x7a5a3a,licht:1,tuerX:.8});R.kasten(-4,-7.6,5.8,4.6);rauch(g,-2.5,4.9,-8.2);
  holzstapel(...R.P(.9,-8.4),R.ry+Math.PI/2);
  /* kleines Lagerfeuer im Steinkreis, Dreibein mit Kessel */
  {const p=R.P(4,-3);feuer(p[0],p[1],.45)}
  (function(){const t=grp(4,0,-3,g);[0,2.09,4.19].forEach(a=>wa2Stab(t,[Math.cos(a)*.9,0,Math.sin(a)*.9],[0,2.1,0],.04,0x5a3a20));box(.02,.5,.02,0x3a3a3a,0,1.85,0,t);sph(.32,0x2e2e34,0,1.45,0,t,1,.8,1);cyl(.3,.04,0x3a3a40,0,1.68,0,t)})();
  /* Rumpelstilzchen hüpft und dreht sich ums Feuer */
  (function(){const d=grp(4,0,-3,g),dr=grp(0,0,0,d),m=mfig(2,0,0,{j:0xb8442e,h:0x4a6a2a,hr:0x8a5a32,s:.85,hut:'zipfel',hutf:0x6a3a7a,bart:1,bartf:0x9a6a3a},dr);
    bewegt(dr,t=>{const w=Math.sin(t*8);dr.rotation.y=t*.7;m.g.position.y=Math.abs(Math.sin(t*4))*.55;m.g.rotation.y=t*2.6;m.al.rotation.x=-(2.4+w*.5);m.ar.rotation.x=-(2.4-w*.5);m.bl.rotation.x=w*.6;m.br.rotation.x=-w*.6})})();
  R.k(4,-3,2.4);
  /* Spinnrad mit Goldfaden, leerer Hocker, Strohballen und Stroh am Boden */
  wa2Spinnrad(g,-4.3,-2.4,.35);R.k(-4.3,-2.4,1);hocker(g,-4.4,-1.2,.6);R.k(-4.4,-1.2,.4);
  [[-9.2,-3.4,0],[-7.4,-3.4,0],[-8.3,-3.4,1]].forEach(p=>stroh(p[0],p[1],0,g,p[2]?1.5:.5,p[2]));stroh(-9.6,-1.8,.4,g,.5,1);R.kasten(-8.3,-3.4,3.8,1.4);R.k(-9.6,-1.8,1);
  for(let i=0;i<26;i++){const a=i*2.4,q=.6+((i*29)%30)/10;R.i('box',-6.4+Math.cos(a)*q,.07,-1.6+Math.sin(a)*q*.7,.6,.03,.05,i%3?0xe8c850:0xd8b440,a)}
  /* Tisch mit Goldspulen, Korb mit Goldgarn */
  tischL(S,-7.4,1.4,1.8,1.1,0x9a6a3a,0);R.kasten(-7.4,1.4,2,1.3);
  [-8,-7.6,-7.2,-6.8].forEach((x,i)=>{R.i('cyl',x,1.17,1.3+(i%2)*.2,.12,.3,.12,0xf2c230);R.i('cyl',x,1.03,1.3+(i%2)*.2,.17,.04,.17,0x8a5a32);R.i('cyl',x,1.32,1.3+(i%2)*.2,.17,.04,.17,0x8a5a32)});
  sph(.3,0xf6d040,-7.2,1.08,1.75,S,1.3,.35,1);korb(-9.3,1.6,0xf2c230,S);R.k(-9.3,1.6,.45);
  /* die Müllerstochter (jetzt Königin) mit einer Goldspule */
  {const m=rfig(R,-6.6,3.6,2.13,{j:0x9a6ab0,hr:0xb5651d,lang:1,rock:0x7a5ab8,hut:'krone',s:1.3,arme:.7});const sp=grp(0,-.8,.1,m.ar);cyl(.12,.3,0xf2c230,0,0,0,sp).rotation.z=Math.PI/2}
  /* der Bote lauscht hinter einem Busch */
  rfig(R,9.4,2.2,-2.3,{j:0x4a7a3a,h:0x5a4a3a,hr:0x6b4626,hut:'hut',hutf:0x3a5a2a,s:1.25,arme:.25});busch(...R.P(8.3,1.1),1.1);
  /* Baumstümpfe, Eichhörnchen, Bäume, Pilze, Blumen */
  stumpf(...R.P(7.4,-.4));stumpf(...R.P(1.2,-6.6),.9);{const q=grp(7.4,.72,-.4,g);q.rotation.y=2;const e=eichM(q);e.scale.setScalar(1.3);leben(e)}
  [[-11,4.5,2],[10.8,-5,0],[6.5,-9.8,2],[-.8,-11.6,1],[11,4.6,0],[-9.5,8,4],[-10.2,-6.4,2]].forEach(p=>{const q=R.P(p[0],p[1]);baum(q[0],q[1],p[2],1.05)});
  for(let i=0;i<9;i++){const a=i*.7,q=R.P(4+Math.cos(a)*3.4,-3+Math.sin(a)*3.4);if(i%3!==1)pilz(q[0],q[1],.9,i%3)}
  [[-7,8.4],[6.8,7.6],[9.4,-1.8]].forEach((p,i)=>{const q=R.P(p[0],p[1]);for(let k=0;k<8;k++)blumeI(q[0]+(nr()-.5)*2.4,q[1]+(nr()-.5)*2.4,(i*2+k)%6)});
  [[-11.4,-1],[3.6,-10.6],[8.6,-7.2]].forEach(p=>{const q=R.P(p[0],p[1]);farn(q[0],q[1],1.1);farn(q[0]+.9,q[1]+.6,.9)});
  vmVerschm(S)}

/* ---------- Sterntaler-Lichtung ---------- */
function ortSterntaler(){const R=rahmen('Sterntaler-Lichtung'),g=R.g,GO=0xf6c830;
  R.sch(0,0,12.4,0x74b052,.06);
  for(let i=0;i<30;i++){const a=i*2.4,q=3+((i*41)%85)/10;R.i('box',Math.cos(a)*q,.07,Math.sin(a)*q,.9+(i%3)*.3,.08,.7+(i%2)*.4,[0x5f9a3a,0x6aa844,0x4f8a34][i%3],a)}
  /* das Mädchen im Hemdchen hält es auf und schaut nach oben */
  {const m=rfig(R,0,-3.4,0,{j:0xf6f2e6,h:0xf0e6d6,hr:0xf2c84a,lang:1,rock:0xf6f2e6,s:1.15,arme:.9});m.kopf.rotation.x=-.35;sph(.42,0xf6f2e6,0,1.12,.55,m.g,1.3,.5,.75);for(let i=0;i<5;i++)cyl(.11,.03,GO,-.24+i*.12,1.34,.5+(i%2)*.08,m.g).rotation.x=.3}
  /* Sterntaler fallen langsam vom Himmel (Endlosschleife), großer Stern oben dreht sich */
  (function(){const T=grp(0,0,-3.4,g),C=[];for(let i=0;i<14;i++)C.push(cyl(.2,.04,GO,0,0,0,T));
    bewegt(T,t=>{C.forEach((c,i)=>{const f=(t*.08+i/14)%1,a=i*2.4+f*1.2,r=.7+((i*7)%5)*.45;c.position.set(Math.cos(a)*r,9.5-f*8.9,.5+Math.sin(a)*r*.8);c.rotation.set(t*1.7+i,0,t*1.1+i*2)})});
    const st=mesh(wa2Stern(),0xffe680,0,10.6,0,2.2,2.2,2.2,T);bewegt(st,t=>{st.rotation.y=t*.5})})();
  for(let i=0;i<18;i++){const a=i*2.7,q=.9+((i*13)%25)/10;R.i('cyl',Math.cos(a)*q,.04,-3.4+Math.sin(a)*q,.2,.04,.2,0xf2c230,a)}
  /* Bäume mit Sternen-Girlanden */
  const BT=[[-10.4,1],[-8.6,-6.8],[0,-10.6],[8.6,-6.8],[10.4,1]];BT.forEach(p=>{const q=R.P(p[0],p[1]);baum(q[0],q[1],4,1.05)});
  (function(){const gl=grp(0,0,0,g);for(let i=0;i<BT.length-1;i++){const a=BT[i],b=BT[i+1],P=[],ry=Math.atan2(b[0]-a[0],b[1]-a[1])+Math.PI/2;for(let k=0;k<=8;k++){const f=k/8;P.push([a[0]+(b[0]-a[0])*f,4.4-Math.sin(f*Math.PI)*1.2,a[1]+(b[1]-a[1])*f])}
    for(let k=0;k<8;k++)wa2Stab(gl,P[k],P[k+1],.025,0xf6e6b0);for(let k=1;k<8;k++){const p=P[k];mesh(wa2Stern(),k%2?0xf6c830:0xfff2a0,p[0],p[1]-.45,p[2],.7,.7,.7,gl).rotation.y=ry;wa2Stab(gl,p,[p[0],p[1]-.2,p[2]],.012,0xf6e6b0)}}
    vmVerschm(gl)})();
  [[-5,-11.4,0],[5,-11.4,2],[-11.6,-4.4,2],[11.6,-4.4,0],[-8,8.6,0],[8.4,8.2,2]].forEach(p=>{const q=R.P(p[0],p[1]);baum(q[0],q[1],p[2],1)});
  /* der alte Mann auf dem Baumstumpf mit ihrem Brot */
  {const q=R.P(-6.2,-1.6);stumpf(q[0],q[1]);const m=mfig(-6.2,-1.6,1.85,{j:0x8a7a6a,h:0x5a5048,hr:0xd8d8d8,bart:1,hut:'hut',hutf:0x5a4a3a,sitzt:1,y:.72,s:1.25,arme:.7},g);const b=grp(0,-.8,.12,m.ar);sph(.22,0xc8863a,0,0,0,b,1.4,.8,1);R.k(-6.2,-1.6,.8)}
  /* das Kind mit ihrem roten Mützchen winkt */
  {const m=rfig(R,5.6,-1.2,-1.4,{j:0x5a8ac8,h:0x4a4a5a,hr:0x6b4626,st:'zoepfe',s:.95,hut:'muetze',hutf:0xd8302a});armSchwung(m,'ar',2.4,.45,3)}
  /* Reh mit Kitz-Flecken und Hase schauen zu */
  {const t=grp(-7.8,0,4.2,g);t.rotation.y=.77;const r=rehM(t,true);leben(r);R.k(-7.8,4.2,1)}
  {const t=grp(6.8,0,4.6,g);t.rotation.y=2.4;const h=haseM(t);h.scale.setScalar(1.2);leben(h)}
  /* Moos, Pilze, Farne, Sternblumen, bemooste Steine */
  [[-9,-3],[9,-2.6],[-3.6,-8.4],[3.6,-8.4],[-10,5],[10,5]].forEach((p,i)=>{const q=R.P(p[0],p[1]);moos(q[0],q[1],1.4);pilz(q[0]+.5,q[1]+.4,1,i%3);pilz(q[0]-.6,q[1]-.3,.8,(i+2)%3);farn(q[0]+1.1,q[1]-.8,1)});
  [[-5,5.6],[5,6.2],[-3,-6.6],[3.4,-6]].forEach((p,i)=>{const q=R.P(p[0],p[1]);for(let k=0;k<7;k++)blumeI(q[0]+(nr()-.5)*2.2,q[1]+(nr()-.5)*2.2,k%2?3:1)});
  fels(...R.P(-4.4,-9.2),.9);fels(...R.P(9.6,-.6),.8)}

/* ---------- Haus der drei Bären ---------- */
function ortBaeren(){const R=rahmen('Haus der drei Bären'),g=R.g,S=grp(0,0,0,g);
  R.sch(0,0,12.4,0x8cc062,.06);
  blockhaus(g,0,-7.6,6.4,4.4,3,{dach:0x5a4a32,tuerX:0});R.kasten(0,-7.6,7.2,5.2);holzstapel(...R.P(4.8,-8.6),R.ry);
  /* Tisch mit drei Schüsseln (die kleine ist leer), Löffel, Honigtopf */
  tischL(S,-4.4,-2.4,2.8,1.4,0x9a6a3a,0);
  [[-5.4,.3,1],[-4.4,.24,1],[-3.4,.18,0]].forEach(q=>{cyl(q[1],.14,0xf6f2e8,q[0],1.09,-2.1,S);if(q[2])cyl(q[1]*.85,.02,0xf2e2b0,q[0],1.16,-2.1,S);box(.05,.02,q[1]*1.4,0xb0b0b8,q[0]+q[1]+.08,1.03,-2.1,S)});
  cyl(.18,.32,0xc8863a,-4.4,1.17,-2.8,S);cyl(.2,.05,0xa86a2a,-4.4,1.35,-2.8,S);sph(.07,0xf2a020,-4.25,1.2,-2.65,S,1,1.6,.7);
  /* drei Stühle: groß, mittel, der kleine ist kaputt */
  wa2Stuhl(S,-5.4,-3.65,1.35);wa2Stuhl(S,-4.3,-3.65,1.1);
  {const s=box(.5,.08,.5,0x9a6a3a,-3.1,.05,-3.9,S);s.rotation.y=.4;const b=box(.5,.6,.08,0x9a6a3a,-3.3,.05,-4.4,S);b.rotation.set(Math.PI/2,.8,0);[[-2.7,-3.4,.3],[-3.5,-3.3,1.4],[-2.9,-4.5,2.2]].forEach(p=>{box(.07,.06,.5,0x6a4220,p[0],.04,p[1],S).rotation.y=p[2]})}
  R.kasten(-4.4,-2.4,3,1.6);R.kasten(-4.9,-3.65,2.4,1);
  /* drei Bären in drei Größen */
  [[-8.2,-2.4,0,1.45,0x6a3e22,1.3],[-4.4,.5,Math.PI/2,1.2,0x9a6a3a,1.1],[-1.8,-3.9,Math.PI,.75,0xb07a48,.7]].forEach(q=>{const t=grp(q[0],0,q[1],g);t.rotation.y=q[2];const b=baerM(t,q[4]);b.scale.setScalar(q[3]);leben(b);R.k(q[0],q[1],q[5])});
  /* drei Betten auf der Wiese, Goldlöckchen wacht im kleinen Bett auf */
  wa2Bett(S,4.2,-2.6,2.5,1.5,0x3b6fc4);wa2Bett(S,6.1,-2.5,2,1.15,0xd8302a);wa2Bett(S,7.75,-2.4,1.5,.9,0xf2c230);R.kasten(5.85,-2.5,5.2,2.7);
  {const m=mfig(7.75,-2.68,0,{j:0xf27aa0,h:0xf8a8c8,hr:0xf2c84a,lang:1,s:.9,sitzt:1,y:.67},g);armSchwung(m,'al',2.7,.25,1.8);armSchwung(m,'ar',2.7,.25,1.8,.5)}
  schuhPaar(S,7.75,0,-1.1,0xd8302a,Math.PI/2);
  /* Bienenkorb mit Honig und Bienen */
  (function(){const b=grp(7.6,0,-7.4,g);cyl(.12,1,0x6a4220,0,.5,0,b,true);box(1.2,.1,1.2,0x9a6a3a,0,1.05,0,b);for(let i=0;i<5;i++)cyl(.55-i*.09,.24,i%2?0xc89a48:0xd8b058,0,1.22+i*.22,0,b,true);sph(.18,0xd8b058,0,2.3,0,b);box(.2,.14,.06,0x2a1a10,0,1.25,.53,b);sph(.12,0xf2a020,.25,1.2,.45,b,1,1.5,.7);
    R.k(7.6,-7.4,.8);const p=R.P(7.6,-7.4);biene(p[0],p[1],1.3,1.8,0);biene(p[0],p[1],1.8,2.2,2.1);biene(p[0],p[1],1,1.5,4)})();
  (function(){const h=grp(-9.4,0,-.4,g);cyl(.22,.42,0xc8863a,0,.21,0,h,true);cyl(.24,.05,0xa86a2a,0,.44,0,h);sph(.2,0xf2a020,.3,.03,.1,h,1.2,.15,1);R.k(-9.4,-.4,.35)})();
  /* Bäume, Blumenwiese, Pilze */
  [[-10.6,-5.4,0],[10.8,-2,2],[9.6,4.8,0],[-7.6,-9.6,2],[3,-11.6,1],[-11.4,3,4],[6.6,-10.2,0]].forEach(p=>{const q=R.P(p[0],p[1]);baum(q[0],q[1],p[2],1.05)});
  [[5.2,4.6],[8.4,1.2],[2.8,1.8],[-2.8,4.6],[-7.6,3.4]].forEach((p,i)=>{const q=R.P(p[0],p[1]);for(let k=0;k<8;k++)blumeI(q[0]+(nr()-.5)*2.4,q[1]+(nr()-.5)*2.4,(i+k)%6)});
  [[-9.4,-7.4],[9,-6.2],[-2,-10.6]].forEach((p,i)=>{const q=R.P(p[0],p[1]);pilz(q[0],q[1],1,i%3);pilz(q[0]+.6,q[1]+.4,.8,(i+1)%3);farn(q[0]-.8,q[1]+.3,1)});
  vmVerschm(S)}

/* ---------- Quelle von Brüderchen und Schwesterchen ---------- */
function ortQuelle(){const R=rahmen('Quelle von Brüderchen und Schwesterchen'),g=R.g,ST=0x8f8a82,WA=0x3f93b8,bx=-.4,bz=-3.9;
  R.sch(0,0,11.4,0x6aa64c,.06);
  /* Felsen, aus denen die Quelle sprudelt */
  sph(2.6,ST,-.6,0,-8.4,g,1.5,1.15,.9).castShadow=true;sph(1.8,0x9a958c,2.9,0,-7.8,g,1.2,1,1).castShadow=true;sph(1.7,0x857f78,-4.2,0,-7.4,g,1.1,1.05,1).castShadow=true;sph(1.2,0x9a958c,-2.2,2.4,-8.8,g,1.2,.9,1);
  [[-.6,2.85,-8.6,1.8],[2.9,1.7,-7.8,1.1],[-4.2,1.65,-7.4,1]].forEach(p=>sph(p[3],0x5f9a3a,p[0],p[1],p[2],g,1.3,.32,1));
  R.k(-.6,-8.4,3.3);R.k(2.9,-7.8,2);R.k(-4.2,-7.4,1.9);
  box(.45,.14,.9,0x7a746c,-.5,1.35,-6.1,g);box(.26,1.15,.07,0x8fd0f0,-.5,.75,-5.66,g);
  /* Becken mit Steinrand, Seerosen, Wellenringe und Tropfen */
  mesh(gDisc,WA,bx,.1,bz,2.05,.12,2.05,g);mesh(gDisc,0x6ec0ea,bx-.2,.13,bz+.2,1.3,.1,1.3,g);
  for(let i=0;i<18;i++){const a=i/18*6.283;if(Math.abs(a-2.62)<.3)continue;R.i('sph',bx+Math.cos(a)*2.2,.18,bz+Math.sin(a)*2.2,.42,.26,.34,[0x9a958c,0x8a857c,0xa8a296][i%3],a)}R.k(bx,bz,2.5);
  (function(){const w=grp(-.5,0,-5.5,g),W=[0,1,2].map(()=>{const r=new THREE.Mesh(new THREE.TorusGeometry(.5,.03,4,18),mat(0xd8f0fa));r.rotation.x=Math.PI/2;r.position.y=.2;w.add(r);return r}),T=[0,1,2].map(()=>sph(.06,0xbfe6f6,0,0,-.12,w));
    bewegt(w,t=>{W.forEach((r,i)=>{const f=(t*.5+i/3)%1;r.scale.setScalar(.2+f*1.6);r.visible=f<.92});T.forEach((d,i)=>{const f=(t*1.4+i/3)%1;d.position.y=1.25-f*1.05})})})();
  [[.5,.6,.6,1],[-1,.2,.5,0],[.2,1.2,.5,1]].forEach(p=>{const q=R.P(bx+p[0],bz+p[1]);seerose(q[0],q[1],p[2],p[3])});
  froschAuf(...(function(){const q=R.P(bx+1.6,bz+1.4);return[q[0],.4,q[1]]})(),.8);
  {const q=R.P(bx,bz);schilfAm(q[0],q[1],2.3,-2.6-R.ry,-1.9-R.ry,8);schilfAm(q[0],q[1],2.3,-1.2-R.ry,-.5-R.ry,8)}
  /* Rinnsal fließt zum Waldrand, Glitzer zieht mit */
  (function(){const P=[[-2.5,-3.1],[-4.4,-2.2],[-6.4,-2.8],[-8.4,-1.8],[-10.4,-2.4]],C=[0];for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz),q=grp((a[0]+b[0])/2,0,(a[1]+b[1])/2,g);q.rotation.y=Math.atan2(dx,dz);
      box(.75,.04,L+.3,WA,0,.075,0,q);box(.3,.04,L+.2,0x6ec0ea,0,.095,0,q);C.push(C[i]+L);R.linie(a[0],a[1],b[0],b[1],.45);for(let k=0;k<4;k++){const f=(k+.5)/4;[-1,1].forEach(s=>R.i('sph',a[0]+dx*f+s*dz/L*.55,.08,a[1]+dz*f-s*dx/L*.55,.2,.12,.16,0x9a958c,k+s))}}
    const G=grp(0,0,0,g),K=[0,1,2,3,4].map(()=>box(.18,.03,.06,0xeaf8ff,0,.12,0,G));
    bewegt(G,t=>{K.forEach((k,i)=>{const u=((t*.18+i/5)%1)*C[C.length-1];let j=0;while(j<C.length-2&&C[j+1]<u)j++;const a=P[j],b=P[j+1],f=(u-C[j])/(C[j+1]-C[j]);k.position.x=a[0]+(b[0]-a[0])*f+((i%3)-1)*.08;k.position.z=a[1]+(b[1]-a[1])*f;k.rotation.y=Math.atan2(b[0]-a[0],b[1]-a[1])})})})();
  /* Brüderchen als Reh mit goldenem Halsband trinkt, Schwesterchen streichelt es */
  {const t=grp(3.3,0,-2.6,g);t.rotation.y=2.79;const r=wa2RehM(t);leben(r);R.k(3.3,-2.6,1)}
  {const m=rfig(R,3.7,-4.5,-.2,{j:0x4caf6a,h:0x4a4a5a,hr:0x8a5a32,lang:1,st:'zoepfe',rock:0xd86a8a,s:1.15,arme:.9});armSchwung(m,'ar',1.1,.25,1.6)}
  /* Häuschen im Wald mit Moosdach, Moosbett für das Reh, Eimer */
  blockhaus(g,6.2,-6,3.6,3,2.5,{dach:0x4f7a3a,rot:-.8,licht:1});R.kasten(6.2,-6,4.4,3.8,-.8);
  sph(.9,0x5f9a3a,8.8,.12,-1.6,g,1.4,.25,1);for(let i=0;i<10;i++){const a=i*1.9,q=.4+(i%3)*.3;R.i('sph',8.8+Math.cos(a)*q*1.2,.3,-1.6+Math.sin(a)*q,.16,.03,.12,[0xd8862a,0xc8442e,0xe8c050][i%3],a)}R.k(8.8,-1.6,1.1);
  eimer(...R.P(-3.4,-.4),0x9a6a3a,0x8fd0f0);
  /* Bäume, Farne, Moos, Pilze, Blumen, Libelle */
  [[-9,-6.5,0],[-1.5,-11.4,2],[9.6,3,0],[-8.6,5.2,1],[5.6,9.4,4],[-4,10.6,2],[10.4,-3.2,2]].forEach(p=>{const q=R.P(p[0],p[1]);baum(q[0],q[1],p[2],1)});
  [[-6.4,-5.6],[-2.6,-6.8],[4.8,-8.6],[-7.6,-.4],[-5.6,-4],[8.4,1.8]].forEach((p,i)=>{const q=R.P(p[0],p[1]);farn(q[0],q[1],1.1);moos(q[0]+.7,q[1]+.5,1.1);if(i%2)pilz(q[0]-.6,q[1]+.6,.9,i%3)});
  [[-6,4.4],[6.4,5],[-9.4,-2.6]].forEach((p,i)=>{const q=R.P(p[0],p[1]);for(let k=0;k<7;k++)blumeI(q[0]+(nr()-.5)*2.2,q[1]+(nr()-.5)*2.2,[4,3,5][i])});
  {const q=R.P(bx,bz);libelle(q[0],q[1],1.6,1.2,1,0x2a8ac8)}}

function etappe3Wald2(){ortZwergenmine();ortRumpelstilzchen();ortSterntaler();ortBaeren();ortQuelle()}
/* ==================== Gebiet Riesen: Berge und Wolken (5 Orte) ==================== */
/* Lokale Koordinaten je Ort: +z zeigt zum Stichweg (Eingang). Der Streifen |x|<2.5 vom Eingang bis etwa zur Mitte bleibt frei. */
/* ---------- Hilfen (Präfix ri) ---------- */
let riGM=null;
/* gläsernes Material für den Glasberg (wenige Teile, durchsichtig) */
function riGlasMat(){return riGM||(riGM=new THREE.MeshStandardMaterial({color:0xbfe6ff,transparent:true,opacity:.55,roughness:.08,metalness:.25,emissive:0x16384a}))}
/* gewundenes Rohr entlang von Punkten (Bohnenranke) */
function riRohr(par,pts,r,col,seg){const c=new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(p[0],p[1],p[2])));const m=new THREE.Mesh(new THREE.TubeGeometry(c,seg||60,r,6,false),mat(col));m.castShadow=true;par.add(m);return m}
/* Wolke aus weißen Kugeln (instanziert, lokale Lage im Ort) */
function riWolke(R,lx,y,lz,s){[[0,0,0,1.6,.8,1.3],[1.4,-.1,.3,1.1,.6,1],[-1.3,-.1,-.2,1.2,.65,1],[.4,.45,-.3,1,.7,.9],[-.5,-.15,.9,.9,.5,.8]].forEach((q,i)=>R.i('sph',lx+q[0]*s,y+q[1]*s,lz+q[2]*s,q[3]*s,q[4]*s,q[5]*s,i%2?0xf6f8ff:0xffffff))}
/* Tanne (Welt-Baum Art 2, mit Hindernis) */
function riTanne(R,lx,lz,s){const p=R.P(lx,lz);baum(p[0],p[1],2,s||1)}
/* Findling mit Moos */
function riFels(R,lx,lz,s){s=s||1;const p=R.P(lx,lz);inst('sph',p[0],.45*s,p[1],1.15*s,.8*s,1*s,0x8f949a,nr()*6);inst('sph',p[0]+.8*s,.28*s,p[1]+.5*s,.6*s,.45*s,.55*s,0x9ea3a8,nr()*6);inst('sph',p[0]-.2*s,.95*s,p[1]-.1*s,.6*s,.25*s,.5*s,0x5f9a3a);if(s>.6)kreis(p[0],p[1],1.05*s)}
/* Bergblumen: Margeriten, Glockenblumen, Heide, blauer Enzian */
function riBlumen(R,lx,lz,n,rr){for(let i=0;i<n;i++){const a=nr()*6.283,q=Math.sqrt(nr())*rr,p=R.P(lx+Math.cos(a)*q,lz+Math.sin(a)*q);if(i%4===3){inst('cyl',p[0],.18,p[1],.03,.36,.03,0x3f9a46);inst('blm',p[0],.4,p[1],.12,.14,.12,0x3b5fd8)}else if(i%4===2)heide(p[0],p[1],.7);else blumeI(p[0],p[1],[3,4,1,0][i%4])}}
/* Funkeln: kleine leuchtende Sterne blinken */
function riFunkeln(par,pts,col,v){const g=grp(0,0,0,par),geo=new THREE.OctahedronGeometry(1,0),M=new THREE.MeshBasicMaterial({color:col||0xfff6b0}),L=pts.map(p=>{const m=new THREE.Mesh(geo,M);m.position.set(p[0],p[1],p[2]);g.add(m);return m});
  bewegt(g,t=>{L.forEach((m,i)=>{const k=Math.max(0,Math.sin(t*(v||3)+i*1.7));m.scale.setScalar(.03+k*.2);m.rotation.y=t*2+i})});return g}
/* Krone (instanziert) */
function riKrone(R,lx,y,lz,s,GO){R.i('cyl',lx,y+.15*s,lz,.32*s,.3*s,.32*s,GO);for(let i=0;i<5;i++){const a=i/5*6.283;R.i('con',lx+Math.cos(a)*.27*s,y+.4*s,lz+Math.sin(a)*.27*s,.07*s,.2*s,.07*s,GO)}R.i('blm',lx,y+.17*s,lz+.32*s,.07*s,.07*s,.04*s,0xe0304a)}
/* Musiknoten steigen auf */
function riNoten(par,x,y,z){const n=grp(x,y,z,par),N=[];for(let i=0;i<3;i++){const q=grp(0,0,0,n);sph(.13,0x1a1a2a,0,0,0,q,1.3,1,.6);box(.035,.45,.035,0x1a1a2a,.13,.22,0,q);N.push(q)}
  bewegt(n,t=>{N.forEach((q,i)=>{const f=(t*.3+i/3)%1;q.position.set(Math.sin(f*6+i)*.5,f*2.6,f*.8);q.scale.setScalar(.5+Math.sin(f*Math.PI)*.6)})});return n}

/* ---------- Wolkenland von Frau Holle ---------- */
function ortFrauHolle(){const R=rahmen('Wolkenland von Frau Holle'),g=R.g,GO=0xf2c230;
  R.sch(0,0,17,0xa8d890,.07);
  /* grüner Hügel hinten, Wolkenbänke rund um die Wiese (Lücke am Eingang) */
  sph(1,0x9ccf7c,6,0,-13,g,7,3.6,3.8).castShadow=true;[[1.5,-13,3],[6,-13,3],[10,-11.5,2.6]].forEach(p=>R.k(p[0],p[1],p[2]));
  for(let i=0;i<18;i++){const a=i/18*6.283,x=Math.cos(a)*15.2,z=Math.sin(a)*15.2;if(z>9&&Math.abs(x)<7)continue;if(z<-8&&x>-1&&x<13)continue;
    R.i('sph',x,.55,z,2.3,1.1,1.9,0xffffff,a);R.i('sph',x+Math.cos(a+1.6)*1.1,1.2,z+Math.sin(a+1.6)*1.1,1.3,.9,1.2,0xf2f6ff,a);R.k(x,z,1.8)}
  /* Frau Holles Haus; oben ist ein Fenster offen */
  fachwerk(g,-5,-9.5,7,5,4.4,{dach:0xd8442e,wand:0xfff4e0,tuerX:1.6,blumen:false});R.kasten(-5,-9.5,7.4,5.4);
  const fx=-5.875;box(.92,.86,.06,0x4a3424,fx,3.37,-6.86,g);[-1,1].forEach(s=>{const l=box(.45,.86,.06,0x4a8a5a,fx+s*.6,3.37,-6.79,g);l.rotation.y=-s*.9});
  /* Frau Holle lehnt sich hinaus und schüttelt das Federbett */
  {const m=mfig(fx,-7.28,0,{j:0xc84a5a,hr:0xeeeeee,hut:'kopftuch',hutf:0xffffff,s:1,y:1.62,arme:1.25},g);m.bl.visible=false;m.br.visible=false;armSchwung(m,'al',1.25,.22,5,0);armSchwung(m,'ar',1.25,.22,5,0)}
  (function(){const fb=grp(fx,2.95,-6.75,g);box(1.7,.28,.9,0xf6f8ff,0,0,.3,fb);box(1.7,1.1,.28,0xf6f8ff,0,-.55,.72,fb);[-.55,0,.55].forEach(x=>box(.14,1.12,.3,0x7aa8e0,x,-.55,.72,fb));
    bewegt(fb,t=>{fb.rotation.x=Math.sin(t*5)*.14;fb.position.y=2.95+Math.sin(t*5+1)*.04})})();
  /* aus dem Federbett fallen Federn wie Schneeflocken */
  (function(){const f=grp(fx,0,-5.8,g),L=[];for(let i=0;i<11;i++)L.push(sph(.1,0xffffff,0,0,0,f));
    bewegt(f,t=>{L.forEach((q,i)=>{const u=(t*.22+i/11)%1;q.position.set(((i*7)%9/9-.5)*(1+u*3.2)+Math.sin(t*1.3+i)*.25,3-u*2.95,.2+u*2.4*((i*5)%7/7))})})})();
  R.sch(fx,-4.2,1.7,0xffffff,.1);R.sch(fx+1.5,-3.2,.9,0xffffff,.1);
  /* freundlicher Brotofen mit frischen Broten */
  (function(){const o=grp(6.4,0,-5.2,g);o.rotation.y=-.45;box(3,1.1,2.4,0xb8664a,0,.55,0,o,true);for(let i=0;i<3;i++)box(3.02,.04,2.42,0x9a5038,0,.3+i*.28,0,o);
    sph(1.35,0xd88a5a,0,1.1,-.1,o,1.05,.95,.9).castShadow=true;sph(.62,0x3a2418,0,1.4,.95,o,1,.85,.4);
    box(1.2,.06,1,0x8a5a32,0,1.18,1.45,o);[-.35,0,.35].forEach((x,i)=>sph(.24,[0xc8863a,0xb8762a,0xd89a4a][i],x,1.33,1.45,o,1.35,.7,.95));
    cyl(.24,1.3,0x9a5a4a,.7,2.5,-.5,o,true);cyl(.3,.12,0x6a3a2a,.7,3.2,-.5,o);
    const s=cyl(.05,2.4,0x8a5a32,-1.8,1.15,1,o);s.rotation.z=.3;box(.6,.04,.5,0x9a6a3a,-1.45,.06,1,o);R.k(6.4,-5.2,1.9)})();
  korb(9,-2.6,0xc8863a,g);
  /* Apfelbaum voller reifer Äpfel, Leiter, Korb */
  {const p=R.P(10.8,1.8);apfelbaum(p[0],p[1],1.25)}
  [[9.2,3.4],[11.6,3.6],[12.4,.6],[9.4,.2],[10.8,4.4],[12.6,2.6]].forEach(q=>R.i('sph',q[0],.13,q[1],.15,.15,.15,0xd8302a));korb(8.6,4,0xd8302a,g);
  (function(){const l=grp(9.6,0,.6,g);l.rotation.set(0,-.5,-.28);[-.3,.3].forEach(x=>cyl(.05,3.4,0x9a6a3a,x,1.65,0,l));for(let i=0;i<6;i++)box(.62,.05,.06,0x8a5a32,0,.4+i*.5,0,l);R.k(9.4,.6,.4)})();
  /* Wäscheleine mit Kissen und Decken */
  [3.2,7.4].forEach(x=>{cyl(.07,2.4,0x8a5a32,x,1.2,-.8,g,true);R.k(x,-.8,.2)});box(4.2,.02,.02,0xf2f0e6,5.3,2.3,-.8,g);
  [[4,0xf6f8ff],[5,0xf2c8d8],[6,0xf6f8ff],[6.9,0xcfe0f6]].forEach((q,i)=>box(.8,i%2?.7:1,.12,q[1],q[0],2.3-(i%2?.35:.5),-.8,g));
  /* das Goldtor: Goldtaler regnen auf die Goldmarie */
  (function(){const t=grp(-9,0,3,g);t.rotation.y=.35;[-1,1].forEach(s=>{box(.7,4.4,.7,GO,s*1.9,2.2,0,t,true);sph(.4,0xfff2a0,s*1.9,4.6,0,t)});
    const b=new THREE.Mesh(new THREE.TorusGeometry(1.9,.28,6,16,Math.PI),mat(GO));b.position.y=4.4;t.add(b);sph(.35,0xfff2a0,0,6.6,0,t);
    for(let i=0;i<18;i++){const a=i*2.4,q=.4+(i%5)*.3;cyl(.17,.04,GO,Math.cos(a)*q*1.3,.03+(i%3)*.04,Math.sin(a)*q*.6,t)}
    const f=grp(0,0,0,t),L=[];for(let i=0;i<10;i++)L.push(cyl(.17,.04,GO,0,0,0,f));
    bewegt(f,u=>{L.forEach((c,i)=>{const k=(u*.3+i/10)%1;c.position.set(((i*7)%10/10-.5)*2.6,5.6-k*5.5,((i*3)%5/5-.5)*.9);c.rotation.set(u*3+i,0,u*2+i)})});
    R.k(-9+1.785,3-.65,.55);R.k(-9-1.785,3+.65,.55)})();
  {const m=mfig(-9,3,.35,{j:GO,rock:0xf2c230,hr:0xf2d070,st:'zoepfe',lang:1,s:1.25,arme:2.3},g);armSchwung(m,'al',2.3,.25,2,0);R.k(-9,3,.6)}
  riFunkeln(g,[[-9.8,1.2,3.4],[-8.2,1.8,3.5],[-9.5,2.6,2.6],[-8.4,.8,2.4],[-9.1,3.4,3.6],[-8.7,2.2,3.9]],0xfff6b0);
  /* Brunnen mit Spindel, auf dem Rand der Hahn */
  brunnenM(g,-12,-3.5,.8,false);R.k(-12,-3.5,1.15);
  (function(){const sp=grp(-11.2,.95,-3,g);sp.rotation.z=Math.PI/2;cyl(.035,.7,0x9a6a3a,0,0,0,sp);sph(.12,0xf2ead8,0,0,0,sp,1,1.6,1);const hp=grp(-12.9,.92,-3.9,g);hp.rotation.y=.8;leben(hahnM(hp))})();
  /* Wolken über dem Wolkenland, Tannen, Findlinge, Bergblumen */
  riWolke(R,-11,8.5,-11,1.3);riWolke(R,11,9.5,-9,1.5);riWolke(R,0,11,-14,1.4);riWolke(R,13,7.5,6,1);riWolke(R,-13,7,7,1.1);
  riTanne(R,-14.5,-6.5,1.1);riTanne(R,-12.5,-11,.95);riTanne(R,14.5,-4,1);
  riFels(R,-13.5,1,1);riFels(R,12.5,-6.5,.9);riFels(R,5.5,11,.7);
  riBlumen(R,-5,8,12,3.2);riBlumen(R,6,7.5,12,3);riBlumen(R,0,-4,6,1.8);riBlumen(R,-12,10,6,2)}

/* ---------- Riesenbohne ---------- */
function ortRiesenbohne(){const R=rahmen('Riesenbohne'),g=R.g,SX=-1.5,SZ=-5;
  R.sch(0,0,12.6,0x92c46a,.07);
  /* Erdhügel und zwei umeinander gewundene Ranken bis in die Wolken */
  sph(2,0x6a4a30,SX,0,SZ,g,1,.3,1);
  [0,1].forEach(k=>{const P=[];for(let i=0;i<=26;i++){const y=i*.72,a=i*.6+k*Math.PI,r=.5+Math.sin(i*.4)*.12;P.push([SX+Math.cos(a)*r,y,SZ+Math.sin(a)*r])}riRohr(g,P,k?.28:.36,k?0x4aa844:0x3a8a36,110)});
  for(let i=0;i<22;i++){const y=1.2+i*.8,a=i*1.9,q=1.1+.25*(i%2);R.i('blm',SX+Math.cos(a)*q,y,SZ+Math.sin(a)*q,1.1,.1,.55,i%3?0x4caa44:0x5cba50,-a)}
  for(let i=0;i<9;i++){const a=i*2.3+.5;R.i('sph',SX+Math.cos(a)*.95,1.8+i*1.8,SZ+Math.sin(a)*.95,.14,.5,.14,0x7ac85a)}
  R.k(SX,SZ,1.3);
  /* große Wolke oben, darauf das kleine Wolkenschloss */
  riWolke(R,SX,19,SZ,2.4);riWolke(R,SX+4,18,SZ-2,1.3);
  (function(){const c=grp(SX,20.3,SZ-.8,g);box(2,1.3,1.4,0xe8e0f0,0,.65,0,c);[-1,1].forEach(s=>{cyl(.35,2,0xe8e0f0,s*1.1,1,0,c);cone(.45,.9,0x6a8ad8,s*1.1,2.45,0,c)});box(.45,.7,.05,0x8a5a3a,0,.35,.72,c)})();
  /* Hans klettert die Ranke hinauf und wieder herunter */
  (function(){const H=grp(SX,0,SZ,g),m=mfig(0,0,0,{j:0x3b6fc4,h:0x8a6a3a,hr:0xd8a040,s:1,arme:2.7},H);vm(m.g,m.al,m.ar,m.bl,m.br);
    bewegt(H,t=>{const u=(1-Math.cos(t*.22))/2,y=.6+u*10,a=y/.72*.6;m.g.position.set(Math.cos(a)*1.02,y,Math.sin(a)*1.02);m.g.rotation.y=Math.atan2(-Math.cos(a),-Math.sin(a));
      const w=Math.sin(t*3);m.bl.rotation.x=w*.6;m.br.rotation.x=-w*.6;m.al.rotation.x=-(2.8+w*.25);m.ar.rotation.x=-(2.8-w*.25)})})();
  /* Säckchen mit Zauberbohnen, ein paar bunte Bohnen sind herausgefallen */
  (function(){const b=grp(1.6,0,-2.6,g);sph(.32,0x8a5ab0,0,.3,0,b,1,1.1,.9);sph(.13,0x8a5ab0,0,.68,0,b);cyl(.14,.05,0xf2c230,0,.6,0,b)})();
  [[1.1,-2.3],[.7,-2.8],[.3,-3.2],[1.9,-2],[2.3,-2.8],[0,-3.7]].forEach((p,i)=>R.i('sph',p[0],.08,p[1],.09,.07,.13,[0xd84a8a,0x8a5ab0,0x4aa8d8,0xf2c230,0x4caf6a,0xf27a3a][i],i));
  /* kleine Hütte, die Mutter ruft und winkt */
  blockhaus(g,6.2,-5.6,4.6,3.6,2.7,{dach:0x8a6a3a,tuerX:-.9,rot:-.35});R.kasten(6.2,-5.6,5.4,4.4,-.35);
  {const m=rfig(R,4.4,-2.9,-1.9,{j:0x8a5a7a,rock:0x6a4a6a,hr:0x8a7a6a,st:'zoepfe',hut:'kopftuch',hutf:0xe8d8b8,schuerze:1,s:1.3});armSchwung(m,'ar',2.4,.45,3,0)}
  /* die Kuh, Melkeimer und Schemel; der alte Händler mit dem Bohnensäckchen */
  (function(){const t=grp(-7,0,1.2,g);t.rotation.y=.5;const k=kuhM(t);k.scale.setScalar(1.05);leben(k);R.k(-7,1.2,1.4)})();
  cyl(.3,.45,0xb8b8c0,-5.2,.22,-.6,g);sph(.27,0xffffff,-5.2,.42,-.6,g,1,.2,1);hocker(g,-5.9,-1.4,.45);R.k(-5.5,-1,.6);
  {const m=rfig(R,-5.6,4.4,-2.73,{j:0x7a5ab8,h:0x4a3a5a,hr:0xb8b8b8,hut:'hut',hutf:0x5a3a6a,bart:1,bartf:0xd8d8d8,s:1.3,arme:.7});const b=grp(0,-.82,.15,m.ar);sph(.18,0x8a5ab0,0,0,0,b);cyl(.08,.05,0xf2c230,0,.17,0,b)}
  /* Bohnenstangen im Gärtchen */
  for(let i=0;i<4;i++)for(let j=0;j<2;j++){const x=-9.5+i*1.1,z=-6+j*1.4;cyl(.05,2.6,0x9a7a52,x,1.3,z,g);for(let k=0;k<4;k++)R.i('blm',x+Math.cos(k*1.6)*.18,.5+k*.55,z+Math.sin(k*1.6)*.18,.3,.08,.18,0x4caa44,k)}
  R.kasten(-7.85,-5.3,4.4,2.4);
  /* Tannen, Findlinge, Bergblumen, Wolken */
  riTanne(R,-10.4,3.6,.9);riTanne(R,-7.6,-9.4,1);riTanne(R,10,3.4,.9);
  riFels(R,9.6,-1,.8);riFels(R,-10.6,-1.6,.7);
  riBlumen(R,-5,8,10,2.6);riBlumen(R,5.6,7.2,10,2.6);riBlumen(R,1.5,-8.5,6,2);
  riWolke(R,8,8.5,-8,1.1);riWolke(R,-9,10,-2,1)}

/* ---------- Haus des freundlichen Riesen ---------- */
function ortRiesenhaus(){const R=rahmen('Haus des freundlichen Riesen'),g=R.g,GO=0xf2c230;
  R.sch(0,0,16.5,0x8cc46a,.07);
  /* sehr großes Haus: alles dreimal so groß (Tür fast 6 hoch) */
  {const h=fachwerk(g,0,-10.5,4.6,3,3.4,{dach:0x5a6a8a,wand:0xf0e4c8,tuerX:0});h.scale.setScalar(3)}R.kasten(0,-10.5,14.4,10);
  for(let i=0;i<7;i++)R.i('box',(i%2-.5)*.6,.1,-4.2+i*2.2,2.2,.08,1.4,0xc8c0b0,i*.2);
  /* riesiger Stuhl, darauf der freundliche Riese mit Bart; er winkt */
  const RW=grp(-8,0,-2.6,g);RW.scale.setScalar(1.4);(function(){const c=grp(0,0,0,RW);box(3.4,.35,2.8,0x9a6a3a,0,2.55,0,c,true);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>box(.35,2.45,.35,0x6a4220,p[0]*1.45,1.22,p[1]*1.2,c,true));box(3.4,4.2,.35,0x9a6a3a,0,4.8,-1.25,c,true);sph(.3,GO,-1.5,7,-1.25,c);sph(.3,GO,1.5,7,-1.25,c)})();
  {const m=mfig(0,-.1,0,{j:0x5a8a4a,h:0x5a4a3a,hr:0x8a5a32,bart:1,bartf:0x9a6a3a,hut:'hut',hutf:0x6a4a2a,s:3,sitzt:1,y:2.72},RW);armSchwung(m,'ar',2.5,.45,2.2,0)}R.k(-8,-2.4,3.4);
  /* ein Kind sitzt auf seinem Knie und winkt mit */
  {const k=mfig(.6,1.3,0,{j:0xe0605a,hr:0xe8c24a,st:'zoepfe',s:.9,sitzt:1,y:3.5},RW);armSchwung(k,'al',2.4,.4,3,1)}
  /* Kind spielt mit einem großen Ball */
  rfig(R,-4.4,3.4,Math.PI*.85,{j:0x4caf6a,hr:0x6b4626,st:'cap',s:1,arme:2.2});
  (function(){const bl=grp(-5.6,0,1.2,g);sph(.45,0xe0304a,0,.45,0,bl);sph(.46,0xffffff,0,.45,0,bl,1,.22,1);bewegt(bl,t=>{bl.position.y=Math.abs(Math.sin(t*2.2))*2.4})})();
  /* großer Tisch mit Becher, Löffel, Brot und der goldenen Harfe */
  (function(){const t=tischL(g,7.6,-2,2.2,1.4,0x9a6a3a);t.scale.setScalar(2.6);
    cyl(.22,.42,0xd8c8a8,-.6,1.22,.2,t);const hk=new THREE.Mesh(new THREE.TorusGeometry(.12,.03,5,10),mat(0xd8c8a8));hk.position.set(-.85,1.24,.2);t.add(hk);
    box(.06,.02,.55,0xc0c0c8,.25,1.025,.35,t);sph(.09,0xc0c0c8,.25,1.03,.05,t,1,.3,1.4);
    cyl(.34,.03,0xf6f2e8,.55,1.025,-.15,t);sph(.2,0xc8863a,.55,1.13,-.15,t,1.5,.7,1);sph(.1,0xd8302a,.2,1.1,-.35,t);box(.2,.12,.2,0xf2d050,-.25,1.07,-.4,t);
    const hp=grp(-.15,1.01,-.3,t);box(.42,.06,.16,GO,0,.03,0,hp);cyl(.025,.85,GO,-.18,.46,0,hp);box(.4,.06,.06,GO,.01,.88,0,hp);const sb=box(.07,.85,.1,GO,.04,.455,0,hp);sb.rotation.z=-.385;
    for(let i=0;i<5;i++){const x=-.12+i*.06,ys=.06+(x+.12)/.32*.79;box(.008,.85-ys,.008,0xfff6d0,x,(ys+.85)/2,0,hp)}
    R.kasten(7.6,-2,6,3.8)})();
  riNoten(g,7.2,3.6,-2.8);
  {const h=hocker(g,7.6,1.8,.6);h.scale.setScalar(3);R.k(7.6,1.8,1)}
  /* die Henne mit dem goldenen Ei im Nest */
  (function(){const n=grp(11.6,0,3,g);const r=new THREE.Mesh(new THREE.TorusGeometry(.55,.2,5,12),mat(0xd8b860));r.rotation.x=Math.PI/2;r.position.y=.2;n.add(r);sph(.5,0xc8a850,0,.15,0,n,1,.35,1);
    const h=grp(0,.2,0,n);leben(henneM(h));sph(.17,GO,.75,.18,.35,n,1,1.3,1);sph(.15,GO,.9,.16,-.15,n,1,1.3,1);R.k(11.6,3,.8)})();
  riFunkeln(g,[[12.4,.6,3.4],[12.6,.9,2.8],[12.2,1.1,3.1],[12.8,.5,3.2]],0xfff6b0);
  /* Kinder spielen Ringelreihen */
  (function(){const K=grp(5.8,0,7,g),F=[];[[0xe0605a,0xe8c24a,'zoepfe',0x7a5ab8],[0x3b8fc4,0x2a1d14,'kurz',null],[0xffd45e,0xb5651d,'pferd',0x4caf6a],[0x9a6ab0,0x6b4626,'cap',null]].forEach((q,i)=>{const a=i/4*6.283,m=mfig(Math.cos(a)*1.5,Math.sin(a)*1.5,Math.atan2(-Math.cos(a),-Math.sin(a)),{j:q[0],hr:q[1],st:q[2],rock:q[3],s:.95},K);m.al.rotation.z=-1.2;m.ar.rotation.z=1.2;vm(m.g);F.push(m.g)});
    bewegt(K,t=>{K.rotation.y=t*.5;F.forEach((q,i)=>{q.position.y=Math.abs(Math.sin(t*3+i))*.18})});R.k(5.8,7,1.2)})();
  /* Riesenstiefel, Riesenkübel, Riesenkohl */
  (function(){const b=grp(-4.3,0,-4.6,g);b.scale.setScalar(3.2);b.rotation.y=.3;schuhPaar(b,0,0,0,0x6a4a2a,0);R.k(-4.3,-4.6,1)})();
  cyl(.9,1.3,0x8a5a32,-11.5,.65,-6.5,g,true);[.3,1].forEach(y=>cyl(.93,.08,0x5a5a60,-11.5,y,-6.5,g));cyl(.84,.05,0x4aa3d8,-11.5,1.27,-6.5,g);R.k(-11.5,-6.5,1);
  [[12.4,-7],[13.6,-4.8],[10.8,-7.6]].forEach(p=>{const q=R.P(p[0],p[1]);kohl(q[0],q[1],2.2);R.k(p[0],p[1],.9)});
  /* Tannen, Findlinge, Bergblumen, Wolken um das hohe Dach */
  riTanne(R,-12.5,-9.5,1.2);riTanne(R,12,-10.5,1.1);riTanne(R,-14,4,1);riTanne(R,13.5,8,1);
  riFels(R,-12,9,1);riFels(R,11,11,.8);riFels(R,-14,-2,.8);
  riBlumen(R,-6,9,12,3);riBlumen(R,8,11.5,10,2.5);riBlumen(R,11,-1.5,6,1.6);
  riWolke(R,-8,13,-13,1.6);riWolke(R,9,14.5,-12,1.8);riWolke(R,0,17,-14,1.2)}

/* ---------- Glasberg ---------- */
function ortGlasberg(){const R=rahmen('Glasberg'),g=R.g,GM=riGlasMat(),MZ=-7,H=13,GO=0xf2c230;
  R.sch(0,0,15.5,0x9cc8a0,.07);
  /* heller Kern und gläserne Hülle, zwei kleine Glasspitzen daneben */
  {const k=new THREE.Mesh(new THREE.CylinderGeometry(1.3,6.4,H-.4,7),mat(0xa8daf4));k.position.set(0,(H-.4)/2,MZ);k.castShadow=true;g.add(k);
   const h=new THREE.Mesh(new THREE.CylinderGeometry(1.8,7.2,H,7),GM);h.position.set(0,H/2,MZ);g.add(h)}
  [[-6.4,-9,3.4,7.5],[6.2,-9.6,3.2,6.5]].forEach(q=>{const i=new THREE.Mesh(new THREE.CylinderGeometry(.15,q[2]*.8,q[3]*.9,6),mat(0xb8e2f6));i.position.set(q[0],q[3]*.45,q[1]);g.add(i);
    const k=new THREE.Mesh(new THREE.CylinderGeometry(.25,q[2],q[3],6),GM);k.position.set(q[0],q[3]/2,q[1]);g.add(k);R.k(q[0],q[1],q[2]*.95)});
  R.k(0,MZ,7.2);
  /* Pfad aus Glasstufen windet sich bis zum Schloss */
  for(let i=0;i<32;i++){const t=i/31,y=.12+t*(H-.3),rr=7.2-5.4*(y/H)+.55,a=Math.PI/2-t*Math.PI*2.5;R.i('box',Math.cos(a)*rr,y,MZ+Math.sin(a)*rr,1.1,.18,.75,0xe2f6ff,-a)}
  /* Tor unten im Berg mit goldenem Rahmen */
  box(1.5,2.3,.3,0x3a6a9a,0,1.15,-.05,g);[-1,1].forEach(s=>box(.15,2.4,.35,GO,s*.8,1.2,-.05,g));box(1.75,.15,.35,GO,0,2.4,-.05,g);sph(.07,GO,.45,1.15,.12,g);
  /* das kleine Schloss oben, Raben auf der Mauer */
  (function(){const c=grp(0,H,MZ,g),W=0xf6f2fa;box(2,1.3,2,W,0,.65,0,c,true);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>{cyl(.32,1.9,W,p[0],.95,p[1],c);cone(.42,.9,0x6a8ad8,p[0],2.35,p[1],c)});
    cyl(.55,2.6,W,0,1.3,0,c);cone(.7,1.3,0xd86a9a,0,3.25,0,c);box(.5,.8,.06,0x8a5a3a,0,.4,1.02,c);[-.6,.6].forEach(x=>box(.3,.35,.05,0x8ab0e0,x,.95,1.02,c));cyl(.03,.9,0x6a6a70,0,4.3,0,c);box(.5,.3,.03,0xe0304a,.25,4.6,0,c);
    [[.6,1.3,.6],[-.6,1.3,-.6]].forEach(p=>{const v=grp(p[0],p[1],p[2],c);v.rotation.y=p[0]>0?.8:2.4;vogelM(v,0x1a1a24,0x2a2a34,2)})})();
  /* Raben fliegen um den Berg; zwei sitzen auf Findlingen */
  {const p=R.P(0,MZ);[[0,9,15,.35],[2.1,7.5,12,.3],[4.2,10.5,17,.28]].forEach(q=>flieger(p[0],p[1],q[1],q[2],q[0],q[3],0x1a1a24,0x2a2a2e))}
  riFels(R,-10,-1,1);riFels(R,10,1.5,1);[[-10,-1,1.2],[10,1.5,-.6]].forEach(q=>{const v=grp(q[0],1.15,q[1],g);v.rotation.y=q[2];vogelM(v,0x1a1a24,0x2a2a34,2.4)});
  /* Funkeln auf dem Glas */
  {const P=[];for(let i=0;i<10;i++){const y=1+i*1.2,rr=7.2-5.4*y/H+.1,a=i*2.3+.4;P.push([Math.cos(a)*rr,y,MZ+Math.sin(a)*rr])}riFunkeln(g,P,0xffffff,2.5)}
  /* Glassplitter und Kristalle am Fuß des Bergs */
  for(let i=0;i<16;i++){const a=i/16*6.283+.2,q=8.4+(i%3)*.6,x=Math.cos(a)*q,z=MZ+Math.sin(a)*q;if(z>-1&&Math.abs(x)<3.2)continue;for(let k=0;k<3;k++)R.i('con',x+(k-1)*.35,.4+k*.12,z+(k%2)*.3,.22,.8+k*.25,.22,[0xbfe8ff,0xd8f2ff,0xa8d8f4][(i+k)%3],k)}
  /* das Mädchen schaut zum Schloss hinauf; ein Zwerg winkt am Tor */
  {const m=rfig(R,-3.8,4.2,Math.atan2(3.8,-11.2),{j:0xe0605a,rock:0x8a5ab8,hr:0x6b4626,st:'zoepfe',s:1.25});m.kopf.rotation.x=-.5;m.ar.rotation.x=-2.4}
  sph(.35,0xd8c090,-4.9,.3,4.7,g,1,.8,1);cyl(.03,1.4,0x8a5a32,-4.6,.7,5.1,g);
  {const z=rfig(R,2.7,1.5,-.3,{j:0x4a8a3a,h:0x6a4a2a,hr:0xd8d8d8,hut:'zipfel',bart:1,s:.7});armSchwung(z,'al',2.3,.4,3,0)}
  /* Ring auf einem kleinen Stein */
  felsen(-6.2,3,.45,g);{const r=new THREE.Mesh(new THREE.TorusGeometry(.12,.035,5,12),mat(GO));r.position.set(-6.2,.5,3);r.rotation.x=1.2;g.add(r)}R.k(-6.2,3,.5);
  /* Wolken umhüllen den Berg; Tannen, Bergblumen */
  riWolke(R,-5.2,9,-6,1.1);riWolke(R,5,10.5,-8.5,1.2);riWolke(R,0,7.5,-13.5,1.3);
  riTanne(R,-12,-7,1.1);riTanne(R,11.5,-6.5,1);riTanne(R,-12.5,4.5,.9);riTanne(R,12.5,6,.95);
  riBlumen(R,-6,9,10,2.6);riBlumen(R,6,8.5,10,2.6);riBlumen(R,-9,-12,6,2);riBlumen(R,9,-12.5,6,2)}

/* ---------- Drachenberg ---------- */
function ortDrachenberg(){const R=rahmen('Drachenberg'),g=R.g,GO=0xf2c230,DG=new THREE.DodecahedronGeometry(1,0);
  R.sch(0,0,17.5,0x96bc6a,.07);
  /* felsiger Berg mit Moos, davor die Höhle */
  [[0,-11.5,6.5,8,5,0x8a8680],[-6.5,-10,5,5.5,4.5,0x9a958c],[7,-10.5,5.5,6.5,4.6,0x8f8a82],[-2.5,-13,5,10,3.5,0x7f7a74],[3.5,-13.5,4.5,8.5,3.5,0x86817a]].forEach((q,i)=>{const m=mesh(DG,q[5],q[0],q[3]*.55,q[1],q[2],q[3],q[4],g,true);m.rotation.y=i*.7;R.k(q[0],q[1],Math.min(q[2],q[4])*.95)});
  [[-6.5,5.8,-10,2.2],[7,7.2,-10.5,2.4],[-2.5,14,-13,1.6]].forEach(q=>sph(q[3],0x6a9a4a,q[0],q[1],q[2],g,1,.35,1));
  sph(1,0x2a221e,1.2,0,-7.2,g,2.4,2.8,1.2);for(let i=0;i<5;i++){const a=i/4*Math.PI;sph(.55,0x7a756e,1.2+Math.cos(a)*2.55,Math.sin(a)*2.9,-6.3,g,1,.8,.7)}
  /* Schatz: Goldberg, Münzen, Kronen, Truhe, Pokal, Edelsteine */
  sph(1.3,GO,1.2,0,-4.6,g,1.3,.45,1);R.k(1.2,-4.6,1.5);
  for(let i=0;i<28;i++){const a=i*2.39,q=1.6+(i%7)*.32;R.i('cyl',1.2+Math.cos(a)*q*1.2,.05,-4.4+Math.sin(a)*q*.7,.18,.04,.18,GO)}
  riKrone(R,.6,.45,-4.2,1.2,GO);riKrone(R,2.2,.3,-3.6,.9,GO);riKrone(R,-1.2,0,-3.4,1,GO);
  (function(){const ch=grp(4.6,0,-4.4,g);ch.rotation.y=-.4;box(1.6,.9,1,0x8a5a32,0,.45,0,ch,true);[-.6,.6].forEach(x=>box(.1,.92,1.02,GO,x,.45,0,ch));sph(.7,GO,0,.88,0,ch,1,.25,.6);
    const l=grp(0,.9,-.5,ch);l.rotation.x=-1.2;box(1.6,.12,1,0x9a6a3a,0,0,.5,l);box(.1,.13,1.02,GO,0,0,.5,l);R.k(4.6,-4.4,1)})();
  (function(){const p=grp(-.9,0,-4.8,g);cyl(.2,.05,GO,0,.03,0,p);cyl(.05,.4,GO,0,.25,0,p);cyl(.25,.35,GO,0,.6,0,p);sph(.06,0x3b8fc4,0,.6,.25,p)})();
  [[3,-5.6,0xe0304a],[3.4,-3.4,0x3b8fc4],[-.4,-3.9,0x4caf6a],[2.6,-2.9,0xb06ae0],[.2,-5.4,0xe0304a]].forEach(q=>R.i('blm',q[0],.12,q[1],.14,.12,.14,q[2]));
  /* der freundliche, bunte Drache: lächelt, winkt mit den Flügeln und pustet Rauchwölkchen */
  (function(){const d=grp(-6.5,0,-1.8,g),GR=0x5ab85a,DK=0x4aa84a;d.rotation.y=1.0;d.scale.setScalar(1.1);
    sph(2,GR,0,1.9,0,d,1.05,.9,1.35).castShadow=true;sph(1.6,0xf2d870,0,1.55,.95,d,.9,.85,.85);
    [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>{cyl(.45,1,DK,p[0]*1.25,.5,p[1]*1.3,d);sph(.52,DK,p[0]*1.25,.2,p[1]*1.3+.3,d,1,.45,1.3);[-.2,0,.2].forEach(o=>sph(.1,0xfff6e0,p[0]*1.25+o,.18,p[1]*1.3+.9,d))});
    sph(.95,GR,0,3.2,2.2,d,1,1.25,1);
    for(let i=0;i<6;i++){const z=1.6-i*.8,y=1.9+1.8*Math.sqrt(Math.max(0,1-(z/2.7)*(z/2.7)));cone(.3,.65,[0xb06ae0,0xf27aa0][i%2],0,y+.15,z,d)}
    const hk=grp(0,4.4,2.8,d);sph(1.15,GR,0,0,0,hk,1.05,.92,1);sph(.78,0x7ac86a,0,-.28,.95,hk,1.1,.75,1);
    [-1,1].forEach(s=>{sph(.09,0x2a4a2a,s*.28,-.05,1.68,hk);sph(.34,0xffffff,s*.48,.38,.72,hk);sph(.18,0x1a1a1a,s*.5,.4,.98,hk);sph(.06,0xffffff,s*.44,.48,1.13,hk);sph(.18,0xf29ab0,s*.78,-.22,1,hk,1,.7,.5);cone(.16,.5,0xfff0c0,s*.45,1,-.15,hk)});
    const sm=new THREE.Mesh(new THREE.TorusGeometry(.3,.06,5,12,Math.PI),mat(0x2a5a2a));sm.position.set(0,-.3,1.66);sm.rotation.z=Math.PI;hk.add(sm);
    rauch(hk,0,.1,1.8);
    const tl=grp(0,1.3,-2.5,d);[[-.3,0,-.5,.7],[-.9,-.3,-1.3,.58],[-1.7,-.5,-1.8,.48],[-2.6,-.55,-1.8,.4],[-3.3,-.55,-1.2,.33]].forEach(q=>sph(q[3],GR,q[0],q[1],q[2],tl));sph(.35,0xf27aa0,-3.75,-.55,-.7,tl,1,.5,1.3);
    const W=[-1,1].map(s=>{const w=grp(s*1.4,3.3,-.3,d);sph(1,0xf29a3a,s*1.5,.3,0,w,1.6,.1,1.1);sph(1,0xf6c050,s*1.3,.32,.2,w,1.1,.08,.7);const k=cyl(.08,2.8,0xd87a2a,s*1.4,.36,-.6,w);k.rotation.z=Math.PI/2;return w});
    W.forEach((w,i)=>bewegt(w,t=>{w.rotation.z=(i?1:-1)*(.35+Math.sin(t*2.2)*.45)}));
    bewegt(hk,t=>{hk.rotation.x=Math.sin(t*.9)*.08;hk.rotation.z=Math.sin(t*.6)*.12});bewegt(tl,t=>{tl.rotation.y=Math.sin(t*1.4)*.3});
    vmVerschm(hk);vmVerschm(tl);W.forEach(w=>vmVerschm(w));vmVerschm(d);
    R.k(-6.5,-1.8,3);R.k(-11.5,-2.2,1.2)})();
  /* ein Kind reicht dem Drachen einen Apfel */
  {const m=rfig(R,-3,2.6,Math.atan2(-.9,-2.7),{j:0xf27a3a,hr:0x2a1d14,st:'kurz',s:1,arme:1.6});const a=grp(0,-.85,.12,m.ar);sph(.16,0xd8302a,0,0,0,a)}
  /* Picknick: Decke, Torte, Teller, Tassen, Kanne, Korb; Prinz und Kinder sitzen dabei */
  box(4.2,.03,3.2,0xf6f2ea,5.6,.09,3,g);[-1.5,-.5,.5,1.5].forEach(x=>box(.45,.04,3.2,0xe0404a,5.6+x,.095,3,g));
  cyl(.5,.3,0xf6e0c8,5.6,.27,3,g);cyl(.52,.08,0xf6a0c0,5.6,.45,3,g);sph(.1,0xd8302a,5.6,.55,3,g);
  [[4.6,2.2],[6.6,2.2],[4.6,3.9],[6.8,3.8]].forEach(p=>{cyl(.25,.03,0xffffff,p[0],.13,p[1],g);cyl(.09,.16,0x8ab0e0,p[0]+.35,.2,p[1]+.2,g)});
  sph(.28,0xf2f0e6,7.2,.36,2.9,g,1,.9,1);{const s=cone(.07,.3,0xf2f0e6,7.5,.42,2.9,g);s.rotation.z=-1}sph(.07,0xf2f0e6,7.2,.62,2.9,g);
  korb(7.3,4.2,0xd8302a,g);[[4.2,2.6],[6.2,4.3]].forEach(p=>sph(.12,0xd8302a,p[0],.2,p[1],g));
  {const m=mfig(4.1,3.4,-1.97,{j:0x3b6fc4,h:0xf2f0e6,hr:0xd8a040,hut:'krone',s:1.15,sitzt:1,y:.12},g);box(.8,1.1,.05,0xb8302a,0,1.2,-.2,m.g);R.k(4.1,3.4,.6)}
  {const m=mfig(6.6,4.4,-1.97,{j:0xf27ab0,h:0xf27ab0,hr:0x2a1d14,st:'zoepfe',s:1.05,sitzt:1,y:.12},g);armSchwung(m,'ar',2.3,.4,3,0);R.k(6.6,4.4,.55)}
  {const m=mfig(6.4,1.8,-1.6,{j:0x4caf6a,hr:0xb5651d,st:'cap',s:1,sitzt:1,y:.12,arme:.9},g);R.k(6.4,1.8,.55)}
  /* Tannen, Findlinge, Bergblumen, Wolken um die Gipfel */
  riTanne(R,-11.5,-6,1.1);riTanne(R,11.8,-4.5,1.1);riTanne(R,-13.5,2,1);riTanne(R,13,3.5,1);riTanne(R,9.5,-13,1.2);
  riFels(R,-9.5,6,1);riFels(R,11,8,1.1);riFels(R,-13.5,-5.5,.8);riFels(R,9,-6.5,.8);
  riBlumen(R,-6,9,12,3);riBlumen(R,6.5,9.5,12,3);riBlumen(R,-11,1,6,1.8);riBlumen(R,11,0,6,1.8);
  riWolke(R,-4,11.5,-11,1.4);riWolke(R,6,10,-12,1.6);riWolke(R,-10,8,-8,1.1)}

function etappe3Riesen(){ortFrauHolle();ortRiesenbohne();ortRiesenhaus();ortGlasberg();ortDrachenberg()}
/* ==================== Etappe 3: Schlossgarten (7 Orte) ==================== */
/* Lokale Koordinaten je Ort: +z zeigt zum Stichweg (Eingang). Der Streifen |x|<2.5 vom Eingang bis etwa zur Mitte bleibt frei. */
/* ---------- Hilfen nur für den Schlossgarten (Präfix sl) ---------- */
const SLHECKE=[0x2f6e34,0x2a6630,0x367a3a];
let SLGLAS=null;
/* gerades Heckenstück von a nach b (instanziert) mit Hindernis */
function slSeg(R,ax,az,bx,bz,h,th,col){const dx=bx-ax,dz=bz-az,L=Math.hypot(dx,dz);R.i('box',(ax+bx)/2,h/2,(az+bz)/2,L+.14,h,th,col,Math.atan2(-dz,dx));R.linie(ax,az,bx,bz,th/2+.12)}
/* Heckenbogen um (cx,cz) mit Radius r von Winkel a0 bis a1 (Grad; x=cos, z=sin) */
function slBogen(R,cx,cz,r,a0,a1,h,th){const u0=a0*Math.PI/180,u1=a1*Math.PI/180,n=Math.max(1,Math.ceil(Math.abs(u1-u0)*r/1.4));for(let i=0;i<n;i++){const u=u0+(u1-u0)*i/n,v=u0+(u1-u0)*(i+1)/n;slSeg(R,cx+Math.cos(u)*r,cz+Math.sin(u)*r,cx+Math.cos(v)*r,cz+Math.sin(v)*r,h,th,SLHECKE[i%3])}}
/* Heckenwand quer im Gang (Grad) von Radius r0 bis r1 */
function slQuer(R,cx,cz,a,r0,r1,h,th){const u=a*Math.PI/180;slSeg(R,cx+Math.cos(u)*r0,cz+Math.sin(u)*r0,cx+Math.cos(u)*r1,cz+Math.sin(u)*r1,h,th,SLHECKE[1])}
/* Kutschenrad: Reifen, drei Speichen, Nabe (Radebene x-y) */
function slRad(par,x,y,z,r,col){const w=grp(x,y,z,par);const t=new THREE.Mesh(new THREE.TorusGeometry(r,.08,5,16),mat(col));w.add(t);[0,1.05,2.1].forEach(a=>{const s=box(r*2,.06,.06,col,0,0,0,w);s.rotation.z=a});const n=cyl(.15,.22,col,0,0,0,w);n.rotation.x=Math.PI/2;return w}
/* kleine Maus (schaut nach +x) */
function slMaus(par,f){const m=grp(0,0,0,par);f=f||0x9a9aa2;sph(.26,f,0,.2,0,m,1.4,.8,.9);sph(.15,f,.32,.26,0,m,1.2,1,1);[-1,1].forEach(s=>{sph(.09,0xf2b0b8,.28,.42,s*.11,m,.4,1,1);sph(.025,0x111111,.44,.3,s*.07,m)});sph(.03,0xe07a8a,.5,.25,0,m);const t=cyl(.02,.6,0xd8a0a8,-.6,.15,0,m);t.rotation.z=1.3;return m}
/* gläserner Schuh */
function slSchuh(par,x,y,z,ry){const s=grp(x,y,z,par);s.rotation.y=ry||0;SLGLAS=SLGLAS||new THREE.MeshLambertMaterial({color:0xd8f0ff,emissive:0x203040,transparent:true,opacity:.75});
  [[.5,.06,.2,0,.03,0],[.16,.2,.18,-.18,.14,0],[.06,.22,.06,-.2,.11,0]].forEach(q=>{const m=new THREE.Mesh(gBox,SLGLAS);m.scale.set(q[0],q[1],q[2]);m.position.set(q[3],q[4],q[5]);s.add(m)});
  const t=new THREE.Mesh(gSph,SLGLAS);t.scale.set(.17,.09,.1);t.position.set(.16,.08,0);s.add(t);return s}
/* Umhang für Prinz und Königin (an die Figur gehängt) */
function slUmhang(m,col){box(.95,1.5,.08,col,0,1.2,-.3,m.g);sph(.14,0xf2c230,0,1.85,.12,m.g)}

/* ---------- Rapunzelturm ---------- */
function ortRapunzel(){const R=rahmen('Rapunzelturm'),g=R.g,ST=0xc8bca8,HE=0xa89c88,GO=0xf2c84a;
  R.sch(0,0,11.2,0x8cc46a,.06);
  for(let i=0;i<6;i++)R.i('box',i%2?.5:-.5,.1,9.6-i*1.7,.9,.08,.7,0xc8bea8,i*.5);
  /* hoher, runder Turm ohne Tür: Sockel, Steinbänder, Zinnen, spitzes Dach mit Fahne */
  const T=grp(0,0,-5,g);cyl(3,.6,0x9a948a,0,.3,0,T,true);cyl(2.4,16,ST,0,8,0,T,true);
  [3,6.5,10,15.6].forEach(y=>cyl(2.52,.35,HE,0,y,0,T));cyl(2.8,.6,HE,0,16.3,0,T);
  for(let i=0;i<10;i++){const a=i/10*6.283;box(.6,.6,.5,HE,Math.cos(a)*2.55,16.9,Math.sin(a)*2.55,T).rotation.y=-a}
  cone(3.1,5,0xc84a6a,0,19.6,0,T,true);sph(.35,0xf2c230,0,22.2,0,T);
  {const F=grp(0,22.4,0,T);cyl(.05,1.8,0x6a6a6a,0,.9,0,F);const fa=box(1.2,.7,.04,0xf2c230,.6,1.4,0,F);bewegt(F,t=>{fa.rotation.y=Math.sin(t*2)*.4})}
  for(let i=0;i<36;i++){const a=i*2.39,y=1+(i*37%140)/10;if(y>11&&Math.sin(a)>.7)continue;R.i('box',Math.cos(a)*2.42,y,-5+Math.sin(a)*2.42,.9,.45,.12,0xb0a490,Math.PI/2-a)}
  /* das eine Fenster oben mit Sims und Brüstung */
  box(1.5,2.2,.24,0x3a3050,0,13.7,-2.5,g);sph(.75,0x3a3050,0,14.8,-2.5,g,1,.9,.16);[-1,1].forEach(s=>box(.2,2.6,.34,HE,s*.86,13.8,-2.45,g));
  box(2.4,.3,1.2,HE,0,12.45,-2.0,g);box(2.4,.7,.16,HE,0,12.95,-1.48,g);[-.8,.8].forEach(x=>cone(.25,.6,HE,x,12,-1.7,g).rotation.x=Math.PI);
  box(.8,.25,.25,0x9a5a30,-.75,13.42,-1.42,g);[-1,-.75,-.5].forEach((x,i)=>sph(.13,[0xe0304a,0xffd45e,0xf27aa0][i],x,13.62,-1.42,g));
  /* Rapunzel im Fenster winkt */
  {const m=mfig(.35,-2.15,0,{j:0xb06ae0,rock:0x9a5ad0,hr:0xf2c84a,lang:1,s:.95,y:12.6},g);armSchwung(m,'al',2.4,.4,2.2,0)}
  /* langer goldener Zopf hängt bis zum Boden und schwingt leicht */
  {const B=grp(-.3,13.3,-1.3,g);cyl(.14,12.9,GO,0,-6.45,0,B);for(let i=0;i<12;i++)sph(.24,0xe8b838,i%2?.05:-.05,-.5-i*1.05,0,B,1,.75,1);sph(.2,0xe0507a,0,-12.3,0,B,1.6,.6,.8);cone(.22,.5,GO,0,-12.75,0,B);vmVerschm(B);
    bewegt(B,t=>{B.rotation.z=Math.sin(t*.7)*.025;B.rotation.x=-.03+Math.sin(t*.5+1)*.02})}
  {const k=new THREE.Mesh(new THREE.TorusGeometry(.45,.14,6,14),mat(GO));k.rotation.x=Math.PI/2;k.position.set(-.3,.14,-.5);g.add(k)}
  /* Kletterrosen am Turm, Rosenbüsche am Fuß */
  for(let i=0;i<40;i++){const a=i*1.7+.3,y=.7+(i*29%55)/10;R.i('sph',Math.cos(a)*2.5,y,-5+Math.sin(a)*2.5,.35,.3,.35,0x3f7a3a);if(i%2)R.i('blm',Math.cos(a)*2.68,y+.2,-5+Math.sin(a)*2.68,.16,.14,.16,i%4===1?0xe0304a:0xf27aa0)}
  [[-3.4,-2.6],[3.4,-2.8],[-2.8,-8.4],[3,-8.4]].forEach(p=>{const q=R.P(p[0],p[1]);rosenbusch(q[0],q[1],.9)});R.k(0,-5,3.1);
  /* der Prinz mit Krone und Umhang winkt hinauf, sein weißes Pferd wartet */
  {const m=rfig(R,-3.2,.2,2.59,{j:0x3b6fc4,h:0xf2f0e6,hr:0x6b4626,hut:'krone',s:1.3});slUmhang(m,0xc8302a);armSchwung(m,'ar',2.2,.35,2.4,1)}
  {const t=grp(6,0,1.2,g);t.rotation.y=2.4;const p=pferdM(t,0xf4f2ee);leben(p);box(.8,.12,1,0xc8302a,0,2.47,0,t);R.k(6,1.2,1.5)}
  /* Rapunzel-Beet mit Feldsalat, Gießkanne, Korb */
  box(3.6,.35,2.2,0x6a4a30,-6.5,.17,2.5,g);[-1,1].forEach(s=>{box(3.8,.45,.15,0x9a6a3a,-6.5,.22,2.5+s*1.1,g);box(.15,.45,2.2,0x9a6a3a,-6.5+s*1.9,.22,2.5,g)});
  for(let i=0;i<4;i++)for(let k=0;k<7;k++){R.i('sph',-8+k*.5,.42,1.8+i*.47,.2,.1,.2,0x5aa040);if((i+k)%2)R.i('blm',-8+k*.5,.47,1.8+i*.47,.1,.06,.1,0x8ac860)}R.kasten(-6.5,2.5,3.9,2.4);
  {const k=grp(-4.3,0,4,g);k.rotation.y=.6;cyl(.25,.5,0x6aa0c8,0,.25,0,k);const s=cyl(.04,.6,0x6aa0c8,.38,.45,0,k);s.rotation.z=-.9;const h=new THREE.Mesh(new THREE.TorusGeometry(.2,.03,4,10,Math.PI),mat(0x5a8ab0));h.position.y=.5;k.add(h)}
  korb(-4.8,1.3,0x6ab048,g);
  {const q=R.P(7.2,-4.6);mbank(q[0],q[1],R.ry-1.64)}
  {const p=R.P(0,-5);flieger(p[0],p[1],4.6,17,0,.5,0xfafafa,0xf0e8d8);flieger(p[0],p[1],5.4,14.5,3,.42,0xfafafa,0xf0e8d8)}
  [[-8.4,-5],[8.2,-7.6],[-9,6.4],[8.8,6.8],[-2.6,8.2]].forEach((p,i)=>{const q=R.P(p[0],p[1]);for(let k=0;k<7;k++)blumeI(q[0]+(nr()-.5)*2.2,q[1]+(nr()-.5)*2.2,(i+k)%6)})}

/* ---------- Dornröschens Rosenhecke ---------- */
function ortDornroeschen(){const R=rahmen('Dornröschens Rosenhecke'),g=R.g,HC=-2,HR=10,GA=.336,RF=[0xe0304a,0xf27aa0,0xffffff,0xd8203a];
  R.sch(0,HC,9.2,0xd8ccb4,.07);
  /* dichte, hohe Rosenhecke rings um den Schlosshof; vorne die Lücke für das Tor */
  {const N=46,A=2*Math.PI-2*GA;let pa=null;for(let i=0;i<=N;i++){const a=Math.PI/2+GA+A*i/N,c=Math.cos(a),s=Math.sin(a),x=c*HR,z=HC+s*HR;
    if(pa)R.linie(pa[0],pa[1],x,z,i===1||i===N?.8:1.1);pa=[x,z];
    R.i('sphT',x,1.8,z,1.35,2.1,1.35,[0x2f6a34,0x2a6230,0x357a3a][i%3]);
    if(i<N){const b=a+A/N/2;R.i('sph',Math.cos(b)*HR,3.1+(i%3)*.3,HC+Math.sin(b)*HR,1.1,1.1,1.1,0x2f7036)}
    for(let k=0;k<5;k++){const o=k<3?1.25:-1.2,y=.7+((i*7+k*5)%13)/13*3,w=a+(k-2)*.035;R.i('blm',Math.cos(w)*(HR+o),y,HC+Math.sin(w)*(HR+o),.24,.2,.24,RF[(i+k)%4])}}}
  /* Tor mit Steinpfosten und kleinem Dach; drei Tauben schlafen darauf und nicken */
  [-1,1].forEach(s=>{cyl(.6,4.4,0xb8ae9e,s*3.3,2.2,7.4,g,true);box(1.4,.3,1.4,0xa89c88,s*3.3,4.5,7.4,g);R.k(s*3.3,7.4,.7);for(let k=0;k<6;k++)R.i('blm',s*(3.3+.64*Math.cos(k*1.1)),.6+k*.6,7.4+.64*Math.sin(k*1.1+1),.2,.18,.2,RF[k%4])});
  box(7.8,.5,1.2,0xb8ae9e,0,4.85,7.4,g);[-1,1].forEach(s=>{const r=box(8.4,.16,1.1,0xb8442e,0,5.35,7.4+s*.38,g);r.rotation.x=s*.8});box(8.5,.2,.25,0x9a3a26,0,5.72,7.4,g);
  {const D=grp(0,0,0,g),T=[];[-2,0,2].forEach((x,i)=>{const h=grp(x,5.8,7.4,D);h.rotation.y=-Math.PI/2+(i-1)*.4;vogelM(h,0xfafaf6,0xeeeeea,1.7);vmVerschm(h);T.push(h)});
    bewegt(D,t=>{T.forEach((h,i)=>{h.rotation.z=-Math.max(0,Math.sin(t*.8+i*2))*.45})})}
  /* Rosen an der Hecke blühen auf */
  {const RB=grp(0,0,0,g),BL=[];for(let i=0;i<10;i++){const a=Math.PI/2+(i%2?1:-1)*(.36+Math.floor(i/2)*.14),b=grp(Math.cos(a)*(HR+1.3),1.1+(i*7%5)*.5,HC+Math.sin(a)*(HR+1.3),RB);sph(.32,RF[i%4],0,0,0,b,1,.8,1);sph(.2,dk(RF[i%4],.8),0,.13,0,b,1,.6,1);vmVerschm(b);BL.push(b)}
    bewegt(RB,t=>{BL.forEach((b,i)=>{b.scale.setScalar(.7+.4*Math.max(0,Math.sin(t*.6+i*.9)))})})}
  /* Himmelbett mit der schlafenden Dornröschen */
  {const B=grp(0,0,-6.5,g);box(2.6,.5,3.8,0xf2ead8,0,.45,0,B,true);box(2.4,.3,3.6,0xfff8f0,0,.85,0,B);box(1.6,.3,.7,0xffffff,0,1.1,-1.4,B);box(2.5,.5,2.6,0xe87aa0,0,1.2,.5,B);box(2.6,1.6,.15,0xf2c230,0,1.1,-1.92,B);
    [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>{cyl(.08,3.2,0xf2c230,p[0]*1.22,1.6,p[1]*1.82,B);box(.06,2.2,.8,0xf8c8d8,p[0]*1.25,2.1,p[1]*1.45,B)});box(2.7,.15,3.9,0xf27aa0,0,3.25,0,B,true);
    const m=mfig(0,0,0,{j:0xf8c8d8,hr:0xf2c84a,lang:1,hut:'krone',s:1.1},B);m.g.rotation.set(-Math.PI/2,0,0);m.g.position.set(0,1.25,.85);
    const ZZ=grp(0,1.6,-1.1,B),ZB=[0,1,2].map(()=>sph(.14,0xcfe6f6,0,0,0,ZZ));bewegt(ZZ,t=>{ZB.forEach((b,i)=>{const f=(t*.3+i/3)%1;b.position.set(Math.sin(f*6)*.3,f*2.2,f*.6);b.scale.setScalar(.5+f*1.4)})});R.kasten(0,-6.5,2.9,4.1)}
  /* Spinnrad */
  (function(){const S=grp(-4.6,0,-4.2,g);S.rotation.y=.7;box(1.6,.16,.5,0x8a5a32,0,.7,0,S,true);[[-.6,.18],[-.6,-.18],[.6,0]].forEach(p=>cyl(.05,.75,0x6a4220,p[0],.35,p[1],S));
    const w=new THREE.Mesh(new THREE.TorusGeometry(.6,.05,5,18),mat(0x9a6a3a));w.position.set(.3,1.45,0);S.add(w);[0,1.05,2.1].forEach(a=>{box(1.2,.04,.04,0x8a5a32,.3,1.45,0,S).rotation.z=a});cyl(.06,.9,0x6a4220,.3,1.05,.2,S);
    cyl(.03,.7,0xd8c8a0,-.6,1.05,0,S).rotation.z=Math.PI/2;cyl(.05,1,0x6a4220,-.6,1.2,0,S);sph(.22,0xf6f0e0,-.6,1.8,0,S,1,1.4,1);R.k(-4.6,-4.2,.9)})();
  /* der Koch schläft auf dem Hocker am Küchentisch, der Küchenjunge am Korb, der Hund vor dem Tor */
  tischL(g,6,-5.4,1.8,1.1,0x9a6a3a,.6);R.kasten(6,-5.4,1.9,1.2,.6);cyl(.35,.4,0x6a6a70,6,1.21,-5.4,g);sph(.3,0x7a7a80,6,1.42,-5.4,g,1,.3,1);sph(.2,0xc8863a,6.5,1.1,-5.1,g,1.5,.7,1);cyl(.3,.05,0xf6f2e8,5.5,1.04,-5.8,g);
  hocker(g,4.6,-3.4,.6);{const m=mfig(4.6,-3.4,2.2,{j:0xf6f4ee,h:0x4a4a5a,hr:0x6b4626,hut:'muetze',schuerze:1,sitzt:1,y:.65,s:1.25,bart:1,bartf:0x6b4626},g);m.kopf.rotation.x=.5;const l=grp(0,-.75,.1,m.ar);cyl(.03,.7,0x9a6a3a,0,.2,0,l);sph(.08,0x9a6a3a,0,.55,0,l,1,.5,1)}R.k(4.6,-3.4,.7);
  {const m=rfig(R,4.2,1.6,-2.2,{j:0x8a6a4a,h:0x4a4a5a,hr:0xb5651d,s:1,sitzt:1,hut:'muetze'});m.kopf.rotation.z=.45}korb(5.2,1,0xc8a060,g);
  {const d=grp(-3.8,0,1.2,g);d.rotation.y=.4;d.scale.set(1.2,.6,1.2);hundM(d);R.k(-3.8,1.2,.7)}
  for(let i=0;i<30;i++){const a=i*2.4,q=1.5+(i*37%60)/10;R.i('sph',Math.cos(a)*q,.09,HC+Math.sin(a)*q*.9,.12,.02,.09,i%3?0xf27aa0:0xe0304a,a)}
  /* der Prinz kommt mit seinem Pferd */
  {const m=rfig(R,3.8,11,Math.PI,{j:0x3b6fc4,h:0xf2f0e6,hr:0x6b4626,hut:'krone',s:1.3});slUmhang(m,0x7a3a9a);armSchwung(m,'ar',1.3,.25,1.5,0)}
  {const t=grp(8,0,11.4,g);t.rotation.y=Math.PI/2;const p=pferdM(t,0xf4f2ee);leben(p);box(.8,.12,1,0xc8302a,0,2.47,0,t);R.k(8,10.6,1);R.k(8,12.2,1)}
  mlaterne(...R.P(-5,12.6));mlaterne(...R.P(5.4,13.6));
  [[-12,6],[12,6],[-12,-8.4],[12.2,-8.4]].forEach(p=>{const q=R.P(p[0],p[1]);rosenbusch(q[0],q[1],1.1)})}

/* ---------- Haselbaum von Aschenputtel ---------- */
function ortAschenputtel(){const R=rahmen('Haselbaum von Aschenputtel'),g=R.g,TX=0,TZ=-5.5,W=0xfafaf6;
  R.sch(0,0,11.2,0x92c46a,.06);
  /* Haselbaum: viele Stämme, dichte Krone, Haselnüsse und Kätzchen */
  {const T=grp(TX,0,TZ,g);for(let k=0;k<5;k++){const a=k*1.26,s=cyl(.2,5.6,0x7a6048,Math.cos(a)*.45,2.6,Math.sin(a)*.45,T,true);s.rotation.set(Math.sin(a)*.18,0,-Math.cos(a)*.18)}}
  for(let k=0;k<7;k++){const a=k*.9,r=k?2:0;R.i('sphT',TX+Math.cos(a)*r,5.8+(k%3)*.5,TZ+Math.sin(a)*r,2.2,1.7,2.2,[0x4f8f3a,0x5a9a40,0x47843a][k%3])}
  for(let i=0;i<16;i++){const a=i*.8,y=4.6+(i*3%7)*.4,x=TX+Math.cos(a)*3,z=TZ+Math.sin(a)*3;R.i('blm',x,y,z,.16,.14,.16,0xa8743f);R.i('blm',x+.15,y+.05,z,.14,.12,.14,0xb8844a)}
  for(let i=0;i<10;i++){const a=i*1.3+.4;R.i('cyl',TX+Math.cos(a)*2.7,4.3+(i%3)*.4,TZ+Math.sin(a)*2.7,.05,.38,.05,0xd8d070)}R.k(TX,TZ,1.3);
  /* am Ast hängt das schöne Kleid und schwingt */
  cyl(.1,2.6,0x7a6048,1.4,4.3,TZ+.4,g).rotation.z=Math.PI/2;
  {const D=grp(2.3,4.25,TZ+.4,g);cyl(.015,.4,0xd8d8d8,0,-.2,0,D);box(.8,.05,.05,0x9a6a3a,0,-.4,0,D);box(.55,.7,.3,0xe8eef8,0,-.8,0,D);[-1,1].forEach(s=>sph(.16,0xe8eef8,s*.34,-.55,0,D));cone(.85,1.7,0xf2d880,0,-2,0,D);
    for(let i=0;i<6;i++){const a=i*1.05;sph(.05,0xffffff,Math.cos(a)*(.3+i%3*.15),-1.5-(i%3)*.4,Math.sin(a)*(.3+i%3*.15)+.15,D)}vmVerschm(D);bewegt(D,t=>{D.rotation.z=Math.sin(t*.9)*.07;D.rotation.y=Math.sin(t*.5)*.3});R.k(2.3,TZ+.4,.9)}
  /* weiße Tauben fliegen vom Baum herab zur Schüssel und wieder hinauf */
  {const FL=grp(0,0,0,g),FD=[];for(let i=0;i<4;i++){const h=grp(0,0,0,FL);vogelM(h,W,0xeeeeea,1.8);vmVerschm(h);FD.push(h)}
    bewegt(FL,t=>{FD.forEach((h,i)=>{const f=(t*.12+i*.25)%1,u=.5-.5*Math.cos(f*6.283),ax=TX-1+i*.6,az=TZ+.8,bx=-2.6+(i%2)*.7,bz=-2.2+(i>>1)*.5,dx=(bx-ax)*(f<.5?1:-1),dz=(bz-az)*(f<.5?1:-1);
      h.position.set(ax+(bx-ax)*u,5.6*(1-u)+.12*u+Math.sin(u*Math.PI)*1.2,az+(bz-az)*u);h.rotation.y=Math.atan2(-dz,dx)})})}
  [[1.4,4.42,TZ+.4,0],[-1.2,4.9,TZ+1.6,1.2]].forEach(q=>{const h=grp(q[0],q[1],q[2],g);h.rotation.y=q[3];vogelM(h,W,0xeeeeea,1.6)});
  {const PK=grp(0,0,0,g),P2=[[-1.5,-2.6,.4],[-3.1,-2.8,2.6]].map(q=>{const h=grp(q[0],0,q[1],PK);h.rotation.y=q[2];vogelM(h,W,0xeeeeea,1.7);vmVerschm(h);return h});bewegt(PK,t=>{P2.forEach((h,i)=>{h.rotation.z=-Math.pow(Math.max(0,Math.sin(t*2.2+i*1.7)),3)*.7})})}
  /* Aschenputtel liest Linsen: Schüssel, Töpfchen, verstreute Linsen */
  {const m=rfig(R,-3.4,-.6,2.3,{j:0x8a7a6a,rock:0x7a6a5a,hr:0xe8c24a,lang:1,hut:'kopftuch',hutf:0x9a8a7a,schuerze:1,sitzt:1,s:1.2,arme:.9});const b=grp(0,-.8,.2,m.ar);cyl(.26,.14,0x9a6a3a,0,0,0,b);sph(.22,0x8a5a2a,0,.07,0,b,1,.3,1)}
  cyl(.55,.28,0x9a6a3a,-2.4,.14,-1.6,g);sph(.48,0x8a5a2a,-2.4,.28,-1.6,g,1,.25,1);cyl(.32,.5,0xb86a3a,-2.6,.25,-3.2,g);sph(.27,0x8a5a2a,-2.6,.5,-3.2,g,1,.2,1);cyl(.3,.12,0xe8e0d0,-4,.06,-2.4,g);
  for(let i=0;i<36;i++){const a=i*2.4;R.i('sph',-2.6+Math.cos(a)*(.7+i%5*.25),.03,-1.8+Math.sin(a)*(.6+i%4*.25),.07,.035,.07,0x8a5a2a)}
  /* Herdstelle mit Asche, Bank, Ascheeimer, Besen */
  box(1.8,1.1,1.2,0x9a948a,4.6,.55,-2.6,g,true);box(1.4,.08,.9,0x8a8a8a,4.6,1.14,-2.6,g);sph(.4,0x9a9a9a,4.3,1.18,-2.6,g,1,.35,1);box(.8,.5,.06,0x2a2626,4.6,.45,-1.98,g);
  sph(.28,0x3a3a40,5,1.42,-2.7,g);cyl(.04,.3,0x3a3a40,5.3,1.5,-2.7,g).rotation.z=-.9;R.kasten(4.6,-2.6,2,1.4);
  box(2,.15,.6,0x9a6a3a,4.4,.6,-.7,g,true);[-.8,.8].forEach(x=>box(.14,.6,.5,0x6a4220,4.4+x,.3,-.7,g));R.kasten(4.4,-.7,2.1,.7);
  eimer(...R.P(6.3,-1.4),0x7a7a80,0x9a9a9a);
  {const b=grp(6.5,0,-3.5,g);b.rotation.z=.2;cyl(.04,1.8,0x9a6a3a,0,1.2,0,b);cone(.28,.6,0xc8a050,0,.3,0,b);R.k(6.5,-3.5,.4)}
  /* Taubenhaus auf einer Stange, Vogeltränke, Nusskorb */
  {const H=grp(-5.6,0,-4.8,g);cyl(.12,3.2,0xf2f0e6,0,1.6,0,H,true);box(1.4,1,1,0xf2f0e6,0,3.7,0,H);[-1,1].forEach(s=>box(1.7,.1,.8,0xb8442e,0,4.4,s*.3,H).rotation.x=s*.7);[-.4,0,.4].forEach(x=>sph(.15,0x2a2a2a,x,3.8,.5,H,1,1,.2));box(1.3,.06,.3,0x9a6a3a,0,3.3,.6,H);
    const h=grp(.3,3.35,.6,H);h.rotation.y=-Math.PI/2;vogelM(h,W,0xeeeeea,1.4);R.k(-5.6,-4.8,.4)}
  {const V=grp(5.4,0,3.4,g);cyl(.15,1,0xb8ae9e,0,.5,0,V,true);cyl(.7,.2,0xb8ae9e,0,1.05,0,V);cyl(.6,.05,0x6ec0ea,0,1.16,0,V);const h=grp(.55,1.15,0,V);vogelM(h,W,0xeeeeea,1.3);R.k(5.4,3.4,.8)}
  korb(-4.8,1.6,0xa8743f,g);
  [[-7,-7.2],[7,-7]].forEach(p=>{const q=R.P(p[0],p[1]);rosenbusch(q[0],q[1],1)});
  [[-8.4,.6],[8.2,-.6]].forEach(p=>{R.i('sph',p[0],.7,p[1],1.2,.9,1.2,0x4f8f3a);R.i('sph',p[0]+.7,.6,p[1]+.4,.8,.6,.8,0x5a9a40);R.k(p[0],p[1],1)});
  [[-7,6],[7,6.4],[-3,8.4],[3.4,8.6]].forEach((p,i)=>{const q=R.P(p[0],p[1]);for(let k=0;k<7;k++)blumeI(q[0]+(nr()-.5)*2,q[1]+(nr()-.5)*2,(i+k)%6)});
  {const p=R.P(-1,3);falter(p[0],p[1],2.4,1.6,1,0xf2f0a0)}}

/* ---------- Kutschenhaus mit Kürbiskutsche ---------- */
function ortKutsche(){const R=rahmen('Kutschenhaus mit Kürbiskutsche'),g=R.g,GO=0xf2c230,WA=0xf2e6cc;
  R.sch(0,0,12.3,0xd8ccb0,.07);
  /* Kutschenhaus mit offenem Tor und Uhrtürmchen */
  {const H=grp(0,0,-8.4,g);box(10,4.2,.3,WA,0,2.1,-2.15,H,true);[-1,1].forEach(s=>{box(.3,4.2,4.6,WA,s*4.85,2.1,0,H,true);box(1.5,4.2,.3,WA,s*4.25,2.1,2.15,H,true)});box(7,1.1,.3,WA,0,3.65,2.15,H);
    box(9.4,.05,4,0x8a7458,0,.03,0,H);box(9.4,3.6,.05,0x6a5440,0,1.8,-1.95,H);giebel(H,10,4.6,4.2,0x4a6ac8,WA,.6);
    box(7.1,.2,.36,GO,0,3.1,2.2,H);[-1,1].forEach(s=>box(.2,3.1,.36,GO,s*3.45,1.55,2.2,H));
    [-1,1].forEach(s=>{const d=grp(s*3.45,0,2.35,H);d.rotation.y=-s*.35;box(3.3,3,.12,0x8a4a2a,s*1.65,1.55,0,d,true);box(3.6,.14,.14,0x5a2a1a,s*1.65,1.55,.08,d).rotation.z=s*.75;box(3.3,.14,.14,0x5a2a1a,s*1.65,2.9,.08,d);box(3.3,.14,.14,0x5a2a1a,s*1.65,.2,.08,d);
      R.linie(s*3.45,-6.05,s*6.55,-4.93,.2)});
    box(1.5,1.6,1.5,WA,0,6.4,0,H,true);cone(1.2,1.2,0x4a6ac8,0,7.8,0,H);sph(.18,GO,0,8.45,0,H);
    cyl(.6,.08,0xfff8e6,0,6.45,.78,H).rotation.x=Math.PI/2;{const r=new THREE.Mesh(new THREE.TorusGeometry(.6,.06,5,18),mat(GO));r.position.set(0,6.45,.8);H.add(r)}
    [0,1,2,3].forEach(i=>{const a=i*Math.PI/2;box(.06,.06,.03,0x1a1a1a,Math.cos(a)*.48,6.45+Math.sin(a)*.48,.83,H)});
    const U=grp(0,6.45,.86,H),M=grp(0,0,0,U),S=grp(0,0,.01,U);box(.05,.5,.03,0x1a1a1a,0,.25,0,M);box(.08,.34,.03,0x1a1a1a,0,.17,0,S);sph(.06,GO,0,0,.03,U);bewegt(U,t=>{M.rotation.z=-t*.6;S.rotation.z=-t*.05});
    box(1.6,.8,1,0xe8c850,3,.4,-1,H);box(.9,.06,.9,0x8a4a2a,-3.4,1.6,-1.85,H)}
  R.kasten(0,-8.4,10.4,5);
  [[-3,-9.4,1],[-1.8,-9.8,.8],[1.6,-9.6,.9]].forEach(p=>{const q=R.P(p[0],p[1]);kuerbis(q[0],q[1],p[2])});
  /* goldene Kürbiskutsche mit Rädern, Kutscher und zwei weißen Pferden */
  {const CK=grp(-1.6,0,-2.4,g);sph(1.5,0xe88a1a,0,2.5,0,CK,1.08,.95,1).castShadow=true;for(let k=0;k<6;k++)sph(1.52,0xf2a020,0,2.5,0,CK,.42,.96,1.02).rotation.y=k*Math.PI/6;
    {const r=new THREE.Mesh(new THREE.TorusGeometry(1.62,.06,5,24),mat(GO));r.rotation.x=Math.PI/2;r.position.y=2.5;CK.add(r)}
    [-1,1].forEach(s=>{sph(.6,0x2a4a8a,0,2.7,s*1.48,CK,1,1.1,.18);const f=new THREE.Mesh(new THREE.TorusGeometry(.62,.06,5,16),mat(GO));f.position.set(0,2.7,s*1.52);f.scale.set(1,1.1,1);CK.add(f)});
    cyl(.12,.6,0x4a8a3a,0,4.1,0,CK);{const c=new THREE.Mesh(new THREE.TorusGeometry(.22,.05,4,10),mat(0x4a8a3a));c.position.set(.3,4.3,0);CK.add(c)}sph(.35,0x5a9a40,-.3,4.1,0,CK,1,.25,.7);
    box(3.4,.18,1.2,GO,0,1.05,0,CK);[-.8,.8].forEach(x=>cyl(.08,.6,GO,x,1.35,0,CK));
    [[-1.1,.95],[1.25,.7]].forEach(w=>[-1,1].forEach(s=>slRad(CK,w[0],w[1],s*1.2,w[1],GO)));
    box(.5,1.2,.9,GO,2,1.65,0,CK);box(.8,.18,1.1,0x9a2a4a,2,2.3,0,CK);box(.5,.08,1.1,GO,2.45,1.8,0,CK);cyl(.04,.5,0x2a2a2e,2.3,2.75,.6,CK);sph(.13,0xfff0b8,2.3,3.05,.6,CK);
    mfig(2,0,Math.PI/2,{j:0x2a5a3a,h:0xf2f0e6,hr:0x9a9a9a,hut:'hut',hutf:0x1a1a1a,sitzt:1,y:2.4,s:1,arme:.7},CK);
    [-1,1].forEach(s=>box(3,.1,.1,0x8a5a2a,3.8,1.3,s*.55,CK));
    [-.75,.75].forEach(z=>{const t=grp(4.6,0,z,CK);const p=pferdM(t,0xf4f2ee);leben(p);box(.6,.12,.98,0xd8302a,0,2.48,0,t)})}
  R.k(-1.6,-2.4,2.1);R.k(2.4,-2.4,1.3);R.k(4,-2.4,1.3);R.k(5.2,-2.4,.9);
  /* Mäuse flitzen im Kreis, eine sitzt auf dem Kürbis */
  {const ML=grp(-6.4,0,3.8,g),MS=[0,1,2].map(i=>{const h=grp(0,0,0,ML);slMaus(h,[0x9a9aa2,0xb8b8c0,0x8a8a92][i]);h.scale.setScalar(1.3);vmVerschm(h);return h});
    bewegt(ML,t=>{MS.forEach((h,i)=>{const a=t*.9+i*2.1;h.position.set(Math.cos(a)*1.1,Math.abs(Math.sin(t*6+i))*.06,Math.sin(a)*1.1);h.rotation.y=Math.atan2(-Math.cos(a),-Math.sin(a))})})}
  {const q=R.P(-7.2,-1.6);kuerbis(q[0],q[1],1.2);const h=grp(-7.2,.95,-1.6,g);h.rotation.y=-.6;slMaus(h);R.k(-7.2,-1.6,.8)}
  [[-6.6,-4],[-8.2,-.2],[7.4,-3.2],[8.4,-1.4],[6.8,-5]].forEach((p,i)=>{const q=R.P(p[0],p[1]);kuerbis(q[0],q[1],.7+(i%3)*.2)});
  /* die gute Fee mit dem Zauberstab, Funken drehen sich */
  {const m=rfig(R,-4.4,1,2.39,{j:0x9ac8f0,rock:0x6aa0e0,hr:0xf2f2f2,lang:1,s:1.25,hut:'kapuze',hutf:0x6aa0e0});const w=grp(0,-.78,.05,m.ar);cyl(.025,.8,0xf6f0e0,0,-.35,0,w);sph(.12,GO,0,-.8,0,w);
    const F=grp(0,-.8,0,w),FS=[0,1,2,3].map(()=>sph(.05,0xffffff,0,0,0,F));bewegt(F,t=>{FS.forEach((s,i)=>{const a=t*3+i*1.57;s.position.set(Math.cos(a)*.3,Math.sin(t*2+i)*.15,Math.sin(a)*.3)})});armSchwung(m,'ar',1.5,.35,2.2,0)}
  /* Schlosstreppe mit dem gläsernen Schuh */
  [0,1,2].forEach(i=>box(3,.2*(i+1),.7,0xe8e0d0,6.6,.1*(i+1),3.6-i*.7,g,true));box(3,.6,1.4,0xe8e0d0,6.6,.3,1.2,g,true);
  [-1,1].forEach(s=>{cyl(.25,.5,GO,6.6+s*1.25,.85,1,g);sph(.28,0xf27aa0,6.6+s*1.25,1.2,1,g)});
  slSchuh(g,6.3,.42,2.9,.5);
  {const K=grp(6.3,.85,2.9,g),k1=box(.3,.04,.04,0xffffff,0,0,0,K),k2=box(.04,.3,.04,0xffffff,0,0,0,K);bewegt(K,t=>{K.rotation.y=t*1.5;K.scale.setScalar(.6+.5*Math.abs(Math.sin(t*2)))});k1.rotation.z=.2;k2.rotation.z=.2}
  R.kasten(6.6,2.4,3.2,3.4);
  mlaterne(...R.P(-3.4,6.4));mlaterne(...R.P(3.6,6.8));
  [[-9.6,5],[9.8,6]].forEach(p=>{const q=R.P(p[0],p[1]);rosenbusch(q[0],q[1],1)})}

/* ---------- Pavillon der Prinzessin auf der Erbse ---------- */
function ortErbse(){const R=rahmen('Pavillon der Prinzessin auf der Erbse'),g=R.g,CZ=-4,GO=0xf2c230,MF=[0xe0605a,0xffd45e,0x7ab0e8,0x8ad08a,0xf27aa0,0xb08ae0,0xf59e3f];
  R.sch(0,0,10.6,0x9ad070,.05);
  /* runder, offener Pavillon: Boden, sechs Säulen, Kuppeldach */
  cyl(4.8,.15,0xd8d0c0,0,.075,CZ,g);cyl(4.4,.35,0xf2ece0,0,.17,CZ,g,true);
  for(let k=0;k<6;k++){const a=k*Math.PI/3,x=Math.cos(a)*3.9,z=CZ+Math.sin(a)*3.9;cyl(.25,6.5,0xfaf6ee,x,3.6,z,g,true);box(.7,.3,.7,GO,x,6.8,z,g);cyl(.35,.25,0xe8e0d0,x,.47,z,g);R.k(x,z,.4)}
  cyl(4.4,.4,GO,0,7.05,CZ,g);sph(4.3,0xf2a0c0,0,7.2,CZ,g,1,.55,1).castShadow=true;cone(.5,1.2,GO,0,10.2,CZ,g);sph(.25,GO,0,10.9,CZ,g);
  for(let k=0;k<12;k++){const a=k*Math.PI/6;sph(.35,0xffffff,Math.cos(a)*4.4,6.75,CZ+Math.sin(a)*4.4,g,1,.6,1)}
  /* Bett mit zwanzig bunten Matratzen; ganz unten die grüne Erbse */
  box(2.4,.5,3.2,0xc89a4a,0,.6,CZ-.6,g,true);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>cyl(.08,1,GO,p[0]*1.15,.85,CZ-.6+p[1]*1.55,g));box(2.4,1.4,.15,GO,0,1.4,CZ-2.2,g);
  sph(.2,0x5ac83a,.3,1.05,CZ+.9,g);
  for(let i=0;i<20;i++)box(2.2-(i%3)*.05,.22,3-(i%2)*.06,MF[i%7],((i*37)%7-3)*.03,1.28+i*.235,CZ-.6+((i*53)%5-2)*.02,g,i===0);
  box(1.2,.25,.6,0xffffff,0,6.0,CZ-1.75,g);
  /* die Prinzessin oben wälzt sich hin und her */
  {const P=grp(0,6.05,CZ-.6,g);const m=mfig(0,0,0,{j:0xf8c8d8,hr:0xb5651d,lang:1,hut:'krone',s:1},P);m.g.rotation.x=-Math.PI/2;m.g.position.set(0,.1,.95);box(1.8,.3,1.6,0x9ac8f0,0,.15,.4,P);vmVerschm(P);bewegt(P,t=>{P.rotation.z=Math.sin(t*1.3)*.22})}
  /* Leiter am Bett */
  {const L=grp(2.6,.35,CZ-.6,g);L.rotation.z=.25;[-.35,.35].forEach(z=>cyl(.05,6,0x9a6a3a,0,3,z,L));for(let i=0;i<9;i++)box(.06,.06,.7,0x8a5a2a,0,.5+i*.62,0,L)}
  R.kasten(0,CZ-.6,2.9,3.6);
  /* Teppich, Kissen, Erbsenschale */
  box(3.2,.04,1.8,GO,0,.37,CZ+2,g);box(3,.05,1.6,0xc8302a,0,.38,CZ+2,g);
  [[-1.8,CZ+1.4,.4,0xf27aa0],[-2.2,CZ+.2,1.1,0x7ab0e8],[1.9,CZ+1.3,-.5,0xffd45e]].forEach(q=>box(.8,.25,.6,q[3],q[0],.47,q[1],g).rotation.y=q[2]);
  {const T=grp(-2.4,.35,CZ-2.2,g);cyl(.45,.08,0x9a6a3a,0,.8,0,T);cyl(.07,.8,0x6a4220,0,.4,0,T);cyl(.28,.12,0xffffff,0,.9,0,T);for(let i=0;i<5;i++)sph(.07,0x5ac83a,Math.cos(i*1.3)*.13,.98,Math.sin(i*1.3)*.13,T);R.k(-2.4,CZ-2.2,.5)}
  /* Vorhänge an den hinteren Säulen wehen */
  {const V=grp(0,0,0,g),VH=[];[0,3,4,5].forEach(k=>{const a=k*Math.PI/3+.3,h=grp(Math.cos(a)*3.95,6.6,CZ+Math.sin(a)*3.95,V);h.rotation.y=Math.PI/2-a;box(1,5.2,.06,0xf8d8e8,0,-2.6,0,h);VH.push(h)});
    bewegt(V,t=>{VH.forEach((h,i)=>{h.rotation.x=Math.sin(t*1.1+i*1.4)*.12})})}
  /* Königin und Prinz staunen */
  {const m=rfig(R,-4.8,1,2.38,{j:0x7a3a9a,rock:0x6a2a8a,hr:0xd8d8d8,hut:'krone',s:1.35,arme:1.3});slUmhang(m,0xc8302a)}
  {const m=rfig(R,4.6,1.2,-2.44,{j:0x3b6fc4,h:0xf2f0e6,hr:0x2a1d14,hut:'krone',s:1.35});slUmhang(m,0x2a4a8a);armSchwung(m,'al',1.4,.3,1.8,0)}
  kuebel(...R.P(-3.4,6.4));kuebel(...R.P(3.4,6.6));
  [[-7,-6],[7,-6.2],[-6,-9],[6.2,-9]].forEach(p=>{const q=R.P(p[0],p[1]);rosenbusch(q[0],q[1],1)});
  [[-8,3],[8,3.4]].forEach((p,i)=>{const q=R.P(p[0],p[1]);for(let k=0;k<7;k++)blumeI(q[0]+(nr()-.5)*2,q[1]+(nr()-.5)*2,(i+k)%6)})}

/* ---------- Heckenlabyrinth ---------- */
function ortLabyrinth(){const R=rahmen('Heckenlabyrinth'),g=R.g,CZ=-4,H=2.5,TH=.7,R1=4.4,R2=7.8,R3=11.2;
  R.sch(0,CZ,11.6,0xe0d2b0,.06);R.sch(0,10,6.4,0xe6d8b8,.05);
  /* drei Heckenringe mit Durchgängen (Gänge 2,7 breit), Querhecken als Sackgassen mit Rückweg */
  slBogen(R,0,CZ,R3,105.5,434.5,H,TH);
  slBogen(R,0,CZ,R2,113,189,H,TH);slBogen(R,0,CZ,R2,211,319,H,TH);slBogen(R,0,CZ,R2,341,427,H,TH);
  slBogen(R,0,CZ,R1,289,611,H,TH);
  slQuer(R,0,CZ,135,R1+.35,R2-.35,H,TH);slQuer(R,0,CZ,300,R1+.35,R2-.35,H,TH);slQuer(R,0,CZ,45,R2+.35,R3-.35,H,TH);slQuer(R,0,CZ,160,R2+.35,R3-.35,H,TH);
  /* Formschnitt-Kugeln auf den Heckenenden am Eingang */
  [74.5,105.5].forEach(d=>{const a=d*Math.PI/180;R.i('sph',Math.cos(a)*R3,H+.45,CZ+Math.sin(a)*R3,.6,.6,.6,0x3a7a3a)});
  [67,113].forEach(d=>{const a=d*Math.PI/180;R.i('sph',Math.cos(a)*R2,H+.4,CZ+Math.sin(a)*R2,.5,.5,.5,0x3a7a3a)});
  /* Mitte: Brunnen mit goldener Kugel, Wasser sprudelt */
  {const B=grp(0,0,CZ,g);cyl(1.4,.6,0xb8ae9e,0,.3,0,B,true);cyl(1.2,.06,0x6ec0ea,0,.6,0,B);cyl(.2,1.4,0xb8ae9e,0,1.1,0,B);cyl(.55,.15,0xb8ae9e,0,1.8,0,B);sph(.32,0xf2c230,0,2.15,0,B);
    const WS=grp(0,1.9,0,B),WT=[0,1,2,3,4,5].map(()=>sph(.08,0xbfe4f6,0,0,0,WS));bewegt(WS,t=>{WT.forEach((s,i)=>{const f=(t*.8+i/6)%1,a=i*1.05;s.position.set(Math.cos(a)*f*.9,Math.sin(f*Math.PI)*.5-f*1.2,Math.sin(a)*f*.9)})});R.k(0,CZ,1.5)}
  /* Kinder spielen Verstecken: eins zählt am Bäumchen, zwei verstecken sich, eins rennt */
  {const m=rfig(R,6,9.8,0,{j:0xe0605a,hr:0xe8c24a,st:'zoepfe',rock:0x7a5ab8,s:1.05,arme:2.6});m.kopf.rotation.x=.25}
  R.i('cyl',6,.4,11.6,.5,.8,.5,0x9a5a30);R.i('cyl',6,1.4,11.6,.1,1.4,.1,0x6a4a30);R.i('sph',6,2.6,11.6,1,1,1,0x3a7a3a);R.k(6,11.6,.6);
  {const a=154*Math.PI/180;rfig(R,Math.cos(a)*9.5,CZ+Math.sin(a)*9.5,-.4,{j:0x4caf6a,hr:0x6b4626,st:'cap',s:.95})}
  {const a=306*Math.PI/180;rfig(R,Math.cos(a)*6.1,CZ+Math.sin(a)*6.1,2.2,{j:0xffd45e,hr:0x2a1d14,st:'pferd',rock:0xe0605a,s:.95})}
  {const L=grp(0,0,0,g),m=mfig(0,0,0,{j:0x3b8fc4,hr:0xb5651d,st:'kurz',s:1},L);vm(m.g,m.bl,m.br,m.al,m.ar);
    bewegt(L,t=>{const w=t*.35,a=(100+40*Math.sin(w))*Math.PI/180,dir=Math.cos(w)>=0?1:-1,vx=-Math.sin(a)*dir,vz=Math.cos(a)*dir;m.g.position.set(Math.cos(a)*9.5,0,CZ+Math.sin(a)*9.5);m.g.rotation.y=Math.atan2(vx,vz);
      const s=Math.sin(t*8)*.6;m.bl.rotation.x=s;m.br.rotation.x=-s;m.al.rotation.x=-s;m.ar.rotation.x=s})}
  /* vorne: Formschnitt in Kübeln, Kegel, Bänke, Laternen, Blumen */
  [[-3.6,9.4],[3.6,9.4],[-8.6,9.4],[9.4,6.8]].forEach(p=>{R.i('cyl',p[0],.35,p[1],.55,.7,.55,0xc8a06a);R.i('cyl',p[0],1.1,p[1],.08,.9,.08,0x6a4a30);R.i('sph',p[0],1.9,p[1],.75,.75,.75,0x3a7a3a);R.k(p[0],p[1],.6)});
  [[-6.6,8.2],[6.8,8.4],[-11.4,3],[11.6,3.4]].forEach(p=>{R.i('con',p[0],1.4,p[1],.9,2.8,.9,0x2f6a34);R.i('con',p[0],2.4,p[1],.6,1.4,.6,0x367a3a);R.k(p[0],p[1],.8)});
  {const q=R.P(-7.6,12.2);mbank(q[0],q[1],R.ry+Math.PI*.9)}{const q=R.P(10.6,9.4);mbank(q[0],q[1],R.ry-2.4)}
  mlaterne(...R.P(-3.6,13.4));mlaterne(...R.P(3.8,13.6));
  for(let i=0;i<28;i++){const a=(110+i*5.2)*Math.PI/180,b=(70-i*5.2)*Math.PI/180;[a,b].forEach((u,k)=>{if((i+k)%3===0)return;const x=Math.cos(u)*(R3+.9),z=CZ+Math.sin(u)*(R3+.9);if(Math.hypot(x,z)>15.8)return;const p=R.P(x,z);blumeI(p[0],p[1],(i+k)%6)})}
  {const p=R.P(0,CZ);falter(p[0],p[1],3,2.2,0,0xf27aa0)}}

/* ---------- Spiegel-Pavillon von Schneewittchen ---------- */
function ortSpiegel(){const R=rahmen('Spiegel-Pavillon von Schneewittchen'),g=R.g,CZ=-4.2,GO=0xf2c230;
  R.sch(0,0,10.6,0x9ad070,.05);
  /* quadratischer Pavillon: Boden, vier Säulen, grünes Zeltdach mit Apfel oben */
  box(6.6,.3,6.6,0xece4f2,0,.15,CZ,g,true);box(7,.12,7,0xc8c0d0,0,.06,CZ,g);
  [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>{const x=p[0]*2.8,z=CZ+p[1]*2.8;cyl(.28,4.6,0xfaf6ee,x,2.6,z,g,true);[1,4.3].forEach(y=>cyl(.34,.18,GO,x,y,z,g));R.k(x,z,.45)});
  box(6.8,.3,6.8,0x2f7a4a,0,4.95,CZ,g);{const d=mesh(new THREE.ConeGeometry(1,1,4),0x3a9a5a,0,6.3,CZ,4.8,2.4,4.8,g,true);d.rotation.y=Math.PI/4}
  sph(.4,0xd8302a,0,7.75,CZ,g);cyl(.04,.3,0x5a3a20,0,8.2,CZ,g);sph(.15,0x4a9a44,.15,8.2,CZ,g,1.4,.4,.8);
  for(let k=0;k<4;k++){const a=k*Math.PI/2;[-1.6,0,1.6].forEach(o=>sph(.22,0xf2f0e6,Math.cos(a)*3.45+Math.sin(a)*o,4.72,CZ+Math.sin(a)*3.45-Math.cos(a)*o,g,1,.6,1))}
  /* der Zauberspiegel: ovaler Goldrahmen, hellblaue Fläche schimmert */
  {const S=grp(0,0,CZ-2,g);box(1.8,.4,.9,GO,0,.5,0,S,true);box(.3,1,.3,GO,0,1.1,-.1,S);
    const r=new THREE.Mesh(new THREE.TorusGeometry(1,.13,8,28),mat(GO));r.scale.set(1.05,1.4,1);r.position.set(0,3,0);S.add(r);
    box(2.2,3,.12,0xc8a040,0,3,-.16,S);sph(.22,GO,0,4.55,0,S);sph(.08,0xe0304a,0,4.55,.2,S);
    const MM=new THREE.MeshLambertMaterial({color:0xbfe4f6,emissive:0x203848}),f=new THREE.Mesh(gDisc,MM);f.rotation.x=Math.PI/2;f.scale.set(1,.06,1.3);
    const SP=grp(0,3,.04,S);SP.add(f);const ST=[0,1,2].map(()=>sph(.07,0xffffff,0,0,.06,SP));
    bewegt(SP,t=>{const k=.5+.5*Math.sin(t*1.6);MM.emissive.setRGB(.1+k*.18,.18+k*.2,.25+k*.22);ST.forEach((s,i)=>{const u=((t*.25+i/3)%1)*2-1;s.position.set(u*.7,u*1.1*(i%2?-1:1),.06);s.scale.setScalar(1-Math.abs(u)*.7)})});R.kasten(0,CZ-2,2.2,1.2)}
  /* Schneewittchen vor dem Spiegel, ein Zwerg bringt Blumen */
  {const m=mfig(-1.6,CZ-.8,.5,{j:0x2a5ac8,rock:0xf2d030,hr:0x1a1414,s:1.25,y:.3},g);R.k(-1.6,CZ-.8,.65);sph(.14,0xd8302a,0,.48,0,m.kopf,1.6,.7,.7);const ap=grp(0,-.82,.12,m.ar);sph(.15,0xd8302a,0,0,0,ap);armSchwung(m,'al',1.6,.35,2,0)}
  {const m=mfig(.8,CZ+.6,-2.4,{j:0xd8302a,h:0x6a4a2a,hr:0xd8d8d8,s:.62,hut:'zipfel',hutf:0x3b8fc4,bart:1,y:.3},g);R.k(.8,CZ+.6,.35);const b=grp(0,-.8,.15,m.ar);[0xffd45e,0xf27aa0,0xffffff].forEach((c,i)=>sph(.12,c,(i-1)*.12,.15,0,b));m.ar.rotation.x=-1.1}
  /* Zwerge zu Besuch: kleiner Tisch mit Kuchen und Tassen */
  {const T=grp(6.2,0,-3,g);cyl(1.1,.1,0xf2f0e6,0,.72,0,T,true);cyl(.15,.7,0x9a6a3a,0,.35,0,T);cyl(.45,.3,0xf6e0c0,0,.92,0,T);cyl(.46,.08,0xf27aa0,0,1.1,0,T);for(let i=0;i<5;i++)sph(.07,0xd8302a,Math.cos(i*1.26)*.3,1.17,Math.sin(i*1.26)*.3,T);
    for(let i=0;i<4;i++){const a=i*1.57+.4;cyl(.09,.14,0xffffff,Math.cos(a)*.75,.84,Math.sin(a)*.75,T)}R.k(6.2,-3,1.2)}
  [[4.6,-3.4,0xe0605a,0x4caf6a,1.4],[7.8,-2.6,0x3b8fc4,0xf2c230,-1.6],[6.6,-1.4,0xf2c230,0x7a5ab8,3.1],[5.6,-4.6,0x4caf6a,0xd8302a,.2]].forEach((q,i)=>{const m=rfig(R,q[0],q[1],q[4],{j:q[2],h:0x6a4a2a,hr:0xd8d8d8,s:.62,hut:'zipfel',hutf:q[3],bart:1});if(i===1)armSchwung(m,'ar',2.3,.5,3,0)});
  /* Apfelbaum mit roten Äpfeln, Apfelkorb, Reh und Hase */
  {const q=R.P(-6.6,-3.4);apfelbaum(q[0],q[1],1.15)}korb(-5,-.6,0xd8302a,g);
  {const t=grp(-6.6,0,1.8,g);t.rotation.y=-.6;const r=rehM(t);leben(r);R.k(-6.6,1.8,1)}
  {const t=grp(-4,0,2.6,g);t.rotation.y=-2.2;const h=haseM(t);leben(h)}
  kuebel(...R.P(-3.6,.8));kuebel(...R.P(3.6,.8));kuebel(...R.P(-3.6,-8.2));kuebel(...R.P(3.6,-8.2));
  [[-7.6,-7],[7.4,-7.4]].forEach(p=>{const q=R.P(p[0],p[1]);rosenbusch(q[0],q[1],1)});
  {const q=R.P(4.2,7.4);sitz(q[0],.1,q[1],R.ry+2,0,1.6)}
  [[-7.8,5],[7.6,5.4],[-3.4,8.4],[3.6,8.6]].forEach((p,i)=>{const q=R.P(p[0],p[1]);for(let k=0;k<7;k++)blumeI(q[0]+(nr()-.5)*2,q[1]+(nr()-.5)*2,(i+k)%6)})}

function etappe3Schloss(){ortRapunzel();ortDornroeschen();ortAschenputtel();ortKutsche();ortErbse();ortLabyrinth();ortSpiegel()}
/* Leistung: Bewegungen einmal ausprobieren; was sich dabei wirklich bewegt, bleibt frei; alle übrigen Teile in bewegten Gruppen werden verschmolzen */
function bewegteVerschmelzen(){if(typeof ausgang==='object'&&ausgang.fl)ausgang.fl.forEach(f=>{f.userData.frei=1});const snap=()=>{const M=new Map();scene.traverse(o=>{const m=o.material,e=m&&!Array.isArray(m)?m:null;M.set(o,[o.position.x,o.position.y,o.position.z,o.rotation.x,o.rotation.y,o.rotation.z,o.scale.x,o.scale.y,o.scale.z,o.visible?1:0,e&&e.color?e.color.getHex():0,e?e.opacity:1,e&&e.emissive?e.emissive.getHex():0].join(','))});return M};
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
const STEG={x:74.4,z:-40.2,r:2.4};
/* ---------- Helfer (Präfix was) ---------- */
/* Schwan (schaut nach +x), zu einem Teil verschmolzen */
function wasSchwan(par){const g=grp(0,0,0,par),W=0xf8f8f4;sph(.5,W,0,.3,0,g,1.4,.62,.85).castShadow=true;sph(.32,W,-.62,.45,0,g,.9,.7,.6);[-1,1].forEach(s=>sph(.4,0xeeeee6,-.12,.48,s*.3,g,1.3,.5,.45));
  cyl(.08,.75,W,.56,.78,0,g).rotation.z=-.15;sph(.15,W,.64,1.16,0,g,1.3,.9,.9);cone(.06,.26,0xf08a2a,.86,1.12,0,g).rotation.z=-Math.PI/2;sph(.05,0x1a1a1a,.74,1.15,0,g);[-1,1].forEach(s=>sph(.03,0x111111,.7,1.22,s*.11,g));return vm(g)}
/* Hase (schaut nach +x) */
function wasHase(par,f){const g=grp(0,0,0,par);sph(.32,f,0,.32,0,g,1.25,.95,.9).castShadow=true;sph(.12,0xffffff,-.4,.4,0,g);sph(.19,f,.36,.55,0,g,1.15,1,.95);
  [-1,1].forEach(s=>{sph(.07,f,.3,.88,s*.08,g,1,4,1.6).rotation.x=s*.2;sph(.035,0x111111,.47,.62,s*.15,g);sph(.1,f,.15,.06,s*.18,g,1.8,.5,.8)});sph(.035,0xf2a0a8,.58,.53,0,g);return vm(g)}
/* Kröte (schaut nach +x) */
function wasKroete(par){const g=grp(0,0,0,par),K=0x7a6a3a;sph(.5,K,0,.35,0,g,1.2,.75,1).castShadow=true;sph(.4,0xc8b888,.1,.25,0,g,1.1,.5,.9);for(let i=0;i<7;i++)sph(.07,0x5a4a2a,-.3+((i*37)%7)*.08,.66,-.3+((i*53)%7)*.1,g);
  [-1,1].forEach(s=>{sph(.12,0xd8a830,.38,.62,s*.2,g);sph(.06,0x111111,.46,.64,s*.22,g,.6,1,1);sph(.18,K,-.2,.15,s*.42,g,1.6,.6,.8);sph(.1,K,.35,.08,s*.3,g,1.3,.6,.9)});box(.04,.03,.5,0x4a3a1a,.62,.3,0,g);return vm(g)}
/* Maikäfer (schaut nach +x) */
function wasKaefer(par){const g=grp(0,0,0,par),D=0x2a1a14;[-1,1].forEach(s=>sph(.3,0x9a5a2a,-.15,.35,s*.15,g,1.6,.7,.55));sph(.2,D,.38,.38,0,g,.8,.75,1.1);sph(.13,D,.58,.33,0,g);
  [-1,1].forEach(s=>{for(let i=0;i<4;i++)box(.1,.08,.04,0xf6f2ea,-.55+i*.2,.27,s*.31,g);[-.3,0,.3].forEach(x=>cyl(.025,.42,D,x,.12,s*.32,g).rotation.x=s*.9);cyl(.015,.28,D,.72,.45,s*.06,g).rotation.z=-.7;sph(.06,0x5a3a1a,.82,.55,s*.08,g,1,1,.4)});return vm(g)}
/* Schwalbe, kreist in Weltkoordinaten */
function wasSchwalbe(cx,cz,r,y,ph){const g=grp(cx,y,cz),B=0x1a2a5a;sph(.16,B,0,0,0,g,1.7,.8,.8);sph(.12,0xf6f2ea,.04,-.06,0,g,1.4,.6,.7);sph(.1,B,.28,.04,0,g);sph(.06,0xc8302a,.33,-.03,0,g);cone(.03,.08,0x2a2a2a,.4,.04,0,g).rotation.z=-Math.PI/2;
  [-1,1].forEach(s=>{box(.4,.02,.04,B,-.42,0,s*.07,g).rotation.y=s*.3;sph(.02,0x111111,.34,.08,s*.07,g)});
  const fl=[-1,1].map(s=>{const p=grp(0,.03,s*.08,g);box(.22,.02,.6,B,-.04,0,s*.3,p).rotation.y=-s*.35;return p});g.scale.setScalar(1.8);
  g.userData.anim=t=>{const a=t*.7+ph,vx=-Math.sin(a),vz=Math.cos(a);g.position.set(cx+Math.cos(a)*r,y+Math.sin(t*1.1+ph)*.8,cz+Math.sin(a)*r);g.rotation.y=Math.atan2(-vz,vx);fl[0].rotation.x=Math.sin(t*12)*.6;fl[1].rotation.x=-Math.sin(t*12)*.6};leben(g,ph);return vm(g,fl[0],fl[1])}
/* Kübel mit Seerosen (lokal im Ort) */
function wasKuebel(R,lx,lz){const k=grp(lx,0,lz,R.g);cyl(.95,.85,0x9a6a3a,0,.42,0,k,true);[.2,.65].forEach(y=>cyl(.98,.08,0x4a3a2a,0,y,0,k));cyl(.85,.06,0x3f93b8,0,.84,0,k);
  [[.3,.2,.35],[-.35,-.1,.3],[.05,-.45,.25]].forEach(p=>sph(p[2],0x3f9a46,p[0],.88,p[1],k,1,.12,1));sph(.14,0xf8a8c8,.3,.95,.2,k,1,.7,1);sph(.07,0xf2d040,.3,1.02,.2,k);R.k(lx,lz,1)}
/* Weiße Schlossbank mit Gold */
function wasSchlossbank(R,lx,lz,rot){const b=grp(lx,0,lz,R.g);b.rotation.y=rot;box(2.4,.14,.7,0xf6f2ea,0,.6,0,b,true);box(2.4,.7,.1,0xf6f2ea,0,1.05,-.3,b);sph(.35,0xf6f2ea,0,1.45,-.3,b,1.6,.5,.25);
  [-1,1].forEach(s=>{box(.12,.6,.6,0xd8a830,s*1.1,.3,0,b);sph(.12,0xd8a830,s*1.2,.9,.15,b);box(.1,.3,.6,0xf6f2ea,s*1.18,.75,0,b)});box(2.2,.06,.55,0xc8443a,0,.7,0,b);R.kasten(lx,lz,2.5,.9,rot);return b}
/* einfache Holzbank */
function wasHolzbank(R,lx,lz,rot){const b=grp(lx,0,lz,R.g);b.rotation.y=rot;box(2.4,.14,.7,0x9a6a3a,0,.6,0,b,true);box(2.4,.5,.08,0x9a6a3a,0,1,-.3,b);[-1,1].forEach(s=>box(.14,.6,.6,0x6a4220,s,.3,0,b));R.kasten(lx,lz,2.5,.9,rot);return b}
/* Riesenblume (Tulpe oder Margerite), instanziert */
function wasBlume(R,lx,lz,h,tulpe,col){R.i('cyl',lx,h/2,lz,.09,h,.09,0x4a8a3a);[-1,1].forEach(s=>R.i('sph',lx+s*.45,h*.3,lz,.6,.08,.22,0x4a9a44,s*.5));
  if(tulpe){R.i('sph',lx,h+.35,lz,.55,.75,.55,col);[0,2.1,4.2].forEach(a=>R.i('con',lx+Math.cos(a)*.3,h+.95,lz+Math.sin(a)*.3,.2,.4,.2,col))}
  else{R.i('cyl',lx,h,lz,.95,.06,.95,0xffffff);R.i('sph',lx,h+.06,lz,.36,.16,.36,0xf2c230)}R.k(lx,lz,.35)}
/* Gestiefelter Kater: aufrecht, Stiefel, Federhut, Umhang, Sack; rechter Arm winkt */
function wasKater(par){const g=grp(0,0,0,par),F=0xe8963a,H=0xf6ead8,S=0x3a2a1e;
  [-1,1].forEach(s=>{cyl(.15,.62,S,s*.2,.31,0,g,true);cyl(.2,.14,0x5a3a22,s*.2,.62,0,g);box(.26,.12,.42,S,s*.2,.06,.1,g)});
  sph(.42,F,0,1.1,0,g,1,1.25,.85).castShadow=true;sph(.3,H,0,1.08,.2,g,.9,1.2,.5);cyl(.43,.1,0x6a3a1e,0,.78,0,g);box(.16,.14,.06,0xf2c230,0,.78,.38,g);box(.85,1.05,.06,0xc8302a,0,1.2,-.37,g);
  const sw=cyl(.07,1,F,0,.55,-.55,g);sw.rotation.x=-.7;sph(.1,F,0,.95,-.9,g);
  const k=grp(0,1.95,0,g);sph(.36,F,0,0,0,k).castShadow=true;sph(.16,H,0,-.1,.28,k,1.3,.8,.7);sph(.05,0xf27a8a,0,-.02,.37,k);
  [-1,1].forEach(s=>{sph(.08,0x7ac83a,s*.13,.08,.3,k);sph(.04,0x111111,s*.13,.08,.37,k,.6,1.2,.5);cone(.12,.28,F,s*.22,.32,0,k);cone(.07,.18,0xf2a8a8,s*.22,.31,.04,k);[-.1,.1].forEach(q=>box(.4,.015,.015,0xffffff,s*.28,-.08+q*.3,.3,k).rotation.z=s*q*2)});
  const h=grp(0,.3,0,k);h.rotation.z=.25;cyl(.52,.05,0x3a2a5a,0,0,0,h);cyl(.3,.32,0x3a2a5a,0,.16,0,h);cyl(.31,.07,0xf2c230,0,.06,0,h);sph(.12,0xf6f2ea,-.25,.35,-.1,h,.6,3,.6).rotation.z=.6;sph(.09,0xd8302a,-.18,.3,-.16,h,.6,2.4,.6).rotation.z=.4;
  const al=grp(-.45,1.45,0,g),ar=grp(.45,1.45,0,g);[al,ar].forEach(a=>{cyl(.1,.6,F,0,-.3,0,a);sph(.11,H,0,-.62,0,a)});
  const sk=grp(0,-.7,.05,al);sph(.3,0xc8a870,0,-.25,0,sk,1,1.2,.9);cyl(.05,.12,0x8a6a3a,0,.08,0,sk);al.rotation.z=-.25;
  vm(g,ar);bewegt(ar,t=>{ar.rotation.z=2.3+Math.sin(t*4)*.35});return g}
/* Hütte des Fischers: einfache Holzhütte mit Strohdach, Tür, Fenster, Kamin mit Rauch */
function wasHuette(R,lx,lz,rot){const h=grp(lx,0,lz,R.g);h.rotation.y=rot;const W=0x9a7a5a;
  box(4.2,2.4,3.4,W,0,1.2,0,h,true);for(let i=0;i<4;i++)box(4.24,.06,.06,0x6a4a32,0,.5+i*.5,1.71,h);[-1,1].forEach(s=>box(.14,2.4,.14,0x6a4a32,s*2.08,1.2,1.68,h));
  giebel(h,4.2,3.4,2.4,0xc8a860,W,.72);
  box(1,1.8,.1,0x5a3a20,-.9,.9,1.73,h);sph(.06,0xd8a830,-.55,.9,1.8,h);
  box(.8,.7,.1,0xcfe6f0,1.1,1.5,1.73,h);box(.9,.08,.12,0x5a3a20,1.1,1.5,1.75,h);box(.08,.8,.12,0x5a3a20,1.1,1.5,1.75,h);box(1,.2,.3,0x9a5a30,1.1,1.05,1.85,h);[-.3,0,.3].forEach((q,j)=>sph(.12,BLF[j],1.1+q,1.2,1.88,h));
  box(.7,1.4,.7,0x8a8278,1.2,3.4,-.6,h,true);rauch(h,1.2,4.2,-.6);
  /* Netz an der Seitenwand mit Korken */
  box(.04,1.2,1.8,0x5a6a7a,2.12,1.4,0,h);vm(h);R.kasten(lx,lz,4.5,3.7,rot);return h}
/* Fischreuse (liegend) */
function wasReuse(R,lx,lz,rot){const r=grp(lx,0,lz,R.g);r.rotation.y=rot;const c=cone(.45,1.4,0xb8935a,0,.46,0,r);c.rotation.z=Math.PI/2;[-.45,0,.45].forEach(x=>{const q=cyl(.08,.05,0x6a4a2a,x,.46,0,r);q.scale.set(.48-x*.25,.05,.48-x*.25);q.rotation.z=Math.PI/2});R.k(lx,lz,.7)}
/* Fass */
function wasFass(R,lx,lz,liegt){const f=grp(lx,0,lz,R.g);const b=grp(0,liegt?.45:0,0,f);if(liegt)b.rotation.z=Math.PI/2;cyl(.45,1,0x8a5a32,0,liegt?0:.5,0,b,true);[.15,.85].forEach(y=>cyl(.47,.07,0x3a3a3a,0,liegt?y-.5:y,0,b));R.k(lx,lz,liegt?.7:.5)}
/* Kutsche des Königs mit zwei Pferden (Vorderseite +z) */
function wasKutsche(R,lx,lz){const K=grp(lx,0,lz,R.g),GO=0xf2c230;
  box(1.8,1.5,2.6,0xf6f0e0,0,1.65,0,K,true);box(1.9,.12,2.7,GO,0,.95,0,K);box(1.9,.12,2.7,GO,0,2.4,0,K);sph(1.15,GO,0,2.5,0,K,1,.35,1.4);
  cyl(.3,.2,GO,0,2.95,0,K);for(let i=0;i<5;i++){const a=i/5*6.283;cone(.07,.22,GO,Math.cos(a)*.24,3.15,Math.sin(a)*.24,K)}
  [-1,1].forEach(s=>{box(.06,.7,.9,0xcfe6f0,s*.92,1.85,0,K);box(.07,.08,1.05,GO,s*.93,2.24,0,K);[-1,1].forEach(q=>{const w=cyl(.65,.12,GO,s*1,.65,q*.95,K);w.rotation.z=Math.PI/2;cyl(.15,.2,0x8a6a2a,s*1.06,.65,q*.95,K).rotation.z=Math.PI/2})});
  box(1.4,.12,.7,0x8a5a32,0,1.8,1.6,K);box(1.4,.6,.1,0x8a5a32,0,2.1,1.25,K);box(.1,.1,2.6,0x6a4220,0,.9,2.6,K);
  /* der König schaut aus dem Fenster */
  sph(.3,0xe8b98f,1.02,1.95,.05,K);sph(.22,0xf2f2f2,1.1,1.75,.05,K,1,1.2,.8);cyl(.2,.16,GO,1.02,2.28,.05,K);[-1,1].forEach(q=>sph(.04,0x1b1b1b,1.3,2.0,.05+q*.1,K));
  [[-.7,0xf4f2ee],[.7,0x8a5a32]].forEach(p=>{const t=grp(p[0],0,4.2,K);t.rotation.y=-Math.PI/2;const a=pferdM(t,p[1],p[1]===0xf4f2ee?0xe8dcc0:0x3a2a1e);leben(a);box(.8,.08,1,0xc8302a,0,2.47,0,t)});
  vm(K);R.kasten(lx,lz,2.4,3.4);R.kasten(lx,lz+4.2,3,3.4)}

/* ---------- 1. Brunnen des Froschkönigs ---------- */
function ortFroschkoenig(){const R=rahmen('Brunnen des Froschkönigs'),g=R.g,GO=0xf2c230,bz=-3.6;
  R.sch(0,0,10,0xd8ccb0,.08);for(let i=0;i<40;i++){const a=i*2.4,q=3.4+((i*53)%60)/10,x=Math.cos(a)*q,z=Math.sin(a)*q-1,w=R.P(x,z);if(wegAbstand(w[0],w[1])<.6)continue;R.i('box',x,.1,z,.6,.04,.45,0xc0b498,a)}
  /* großer runder Brunnen: Becken, Wasser, Säulen, Dach als Krone */
  const B=grp(0,0,bz,g);cyl(2.7,1,0xd8d0c4,0,.5,0,B,true);cyl(2.85,.2,0xc4b8a4,0,1,0,B);cyl(2.45,.1,0x3f93b8,0,1.12,0,B);cyl(1.6,.1,0x6ec0ea,.3,1.14,.2,B);
  for(let i=0;i<12;i++){const a=i/12*6.283;if(i===2)continue;R.i('sph',Math.cos(a)*2.78,1.14,bz+Math.sin(a)*2.78,.16,.12,.16,GO)}
  [.785,2.356,3.927,5.498].forEach(a=>{cyl(.16,3.3,0xf6f2ea,Math.cos(a)*2.4,2.75,Math.sin(a)*2.4,B,true);R.i('cyl',Math.cos(a)*2.4,4.4,bz+Math.sin(a)*2.4,.26,.16,.26,GO);R.i('cyl',Math.cos(a)*2.4,1.15,bz+Math.sin(a)*2.4,.24,.12,.24,GO)});
  cyl(2.95,.45,GO,0,4.7,0,B,true);sph(2.6,0x4a6ac8,0,4.85,0,B,1,.55,1);sph(.4,GO,0,6.4,0,B);
  for(let i=0;i<8;i++){const a=i/8*6.283;R.i('con',Math.cos(a)*2.75,5.4,bz+Math.sin(a)*2.75,.3,1,.3,GO,a);R.i('sph',Math.cos(a)*2.75,6.02,bz+Math.sin(a)*2.75,.14,.14,.14,[0xe0304a,0x3b8fc4,0x4caf6a][i%3])}
  /* Wasserspiel in der Mitte */
  cyl(.25,1.2,0xd8d0c4,0,1.7,0,B);sph(.7,0xd8d0c4,0,2.35,0,B,1,.35,1);cyl(.55,.05,0x6ec0ea,0,2.56,0,B);
  {const J=grp(0,2.55,0,B);cone(.12,1,0xbfe6f6,0,.5,0,J);bewegt(J,t=>{J.scale.set(1,.7+Math.sin(t*5)*.3,1)})}
  vm(B);R.k(0,bz,2.95);
  /* Froschkönig mit Krone auf dem Brunnenrand: hüpft und quakt (Schallblase) */
  {const w=grp(1.2,1.1,2.45,B);w.rotation.y=-Math.PI/2+.4;w.scale.setScalar(2.4);const q=quakM(w);leben(q);const sb=sph(.1,0xf2eebc,.24,.1,0,q);bewegt(sb,t=>{sb.scale.setScalar(.04+Math.max(0,Math.sin(t*3))*.09)})}
  /* Königstochter mit der goldenen Kugel, die hüpft */
  {const m=rfig(R,3.6,.4,-2.41,{j:0xf6a8c8,rock:0xf27ab0,hr:0xf2c84a,lang:1,hut:'krone',s:1.3,arme:1.4});armSchwung(m,'al',1.5,.35,1.8,0);armSchwung(m,'ar',1.5,.35,1.8,.4)}
  {const K=grp(2.3,0,-1,g);sph(.3,GO,0,0,0,K).castShadow=true;sph(.1,0xfff6c0,.15,.15,.18,K);bewegt(K,t=>{const u=Math.abs(Math.sin(t*1.8));K.position.y=1+u*2.6;K.rotation.x=t*3})}
  /* der König mit Bart, Krone und rotem Umhang */
  {const m=rfig(R,-3.8,.2,2.36,{j:0x7a2a4a,h:0x3a2a4a,hr:0xc8c8c8,bart:1,hut:'krone',s:1.45,arme:.3});box(.95,1.4,.06,0xc8302a,0,1.25,-.25,m.g);box(1,.15,.5,0xf6f2ea,0,1.78,-.05,m.g)}
  /* Linde, Seerosen-Kübel, Schlossbank, Laternen, Rosen, Blumen */
  {const p=R.P(-6.6,-7.2);baum(p[0],p[1],0,1.2)}
  wasKuebel(R,6.8,-5.6);wasKuebel(R,-6.4,4.6);wasSchlossbank(R,-7.6,-2,Math.PI/2);
  mlaterne(...R.P(-3.8,8.6));mlaterne(...R.P(3.8,8.6));
  [[8.8,-1.5],[-3.5,-9.4],[3.8,-9.2],[8.2,4]].forEach(p=>{const q=R.P(p[0],p[1]);rosenbusch(q[0],q[1],.9,[0xe0304a,0xf27aa0][(p[0]>0)?0:1])});
  [[-.4,-9.2],[6.6,-8.2],[-8.8,-5.6],[6.2,7.2],[-6.4,7.2]].forEach((p,i)=>{const q=R.P(p[0],p[1]);for(let k=0;k<9;k++)blumeI(q[0]+(nr()-.5)*2.2,q[1]+(nr()-.5)*2.2,(i+k)%6)});
  {const p=R.P(5,-4);falter(p[0],p[1],2.5,2.2,1.3,0xf2c230)}}

/* ---------- 2. Fischerhütte am See (vom Fischer und seiner Frau) ---------- */
function ortFischer(){const R=rahmen('Fischerhütte am See'),g=R.g;
  R.sch(-4,4,6.8,0xd8c8a0,.07);
  wasHuette(R,-8,4.2,Math.PI/2);
  /* Netz zum Trocknen hinter der Hütte, Reusen, Fässer, Kiste und Eimer mit Fischen */
  [2.4,6].forEach(z=>cyl(.1,2.4,0x6a4220,-11.2,1.2,z,g,true));box(.08,.08,3.8,0x6a4220,-11.2,2.35,4.2,g);box(.04,1.4,3.5,0x5a6a7a,-11.2,1.5,4.2,g);
  for(let i=0;i<5;i++)R.i('sph',-11.15,2.2,2.7+i*.75,.1,.1,.1,0xf29a2a);R.linie(-11.2,2.4,-11.2,6,.2);
  wasReuse(R,-5.4,8.2,.4);wasReuse(R,-6.9,7.4,-.3);wasFass(R,-4.2,8.8);wasFass(R,-3.3,9.8);wasFass(R,-5.4,10,1);
  {const k=grp(-3.5,0,2.9,g);k.rotation.y=.3;box(1.2,.5,.8,0xa8743f,0,.25,0,k,true);for(let i=0;i<4;i++){const f=fischK(k,[0x8aa0a8,0xb8c0c4,0x9aa8b0,0x8aa0a8][i]);f.position.set(-.35+i*.24,.55,(i%2-.5)*.25);f.rotation.y=Math.PI/2;f.scale.setScalar(.45)}R.k(-3.5,2.9,.75)}
  {const e=grp(-5.1,0,3.2,g);cyl(.34,.5,0x7a8a96,0,.25,0,e,true);cyl(.3,.04,0x3f93b8,0,.48,0,e);const t=new THREE.Mesh(new THREE.TorusGeometry(.3,.025,5,10,Math.PI),mat(0x6a6a70));t.position.y=.5;e.add(t);R.k(-5.1,3.2,.45)}
  /* Gestell mit trocknenden Fischen */
  [[3.4,5],[4,8.2]].forEach(p=>cyl(.08,2.2,0x6a4220,p[0],1.1,p[1],g,true));{const s=box(.08,.08,3.3,0x6a4220,3.7,2.15,6.6,g);s.rotation.y=.185}
  for(let i=0;i<4;i++){const z=5.6+i*.7,f=fischK(g,[0x8aa0a8,0xa89a7a][i%2]);f.position.set(3.4+(z-5)*.19,1.6,z);f.rotation.set(0,Math.PI/2,Math.PI/2);f.scale.setScalar(.55)}R.linie(3.4,5,4,8.2,.25);
  /* die Frau des Fischers wünscht sich etwas (Arme hoch) */
  {const m=rfig(R,-4.6,5.8,-2.86,{j:0x9a5a6a,hr:0x8a5a32,st:'zoepfe',rock:0x5a4a7a,hut:'kopftuch',schuerze:1,s:1.3,arme:2.2});armSchwung(m,'al',2.2,.3,1.6,0);armSchwung(m,'ar',2.2,.3,1.6,1)}
  /* Steg in den großen See (Weltkoordinaten), Pfähle, Boot, Fischer mit Angel */
  const D=[-.5,-.866],Pp=[.866,-.5],S0=[STEG.x+.5*2.4,STEG.z+.866*2.4],S1=[STEG.x-.5*8,STEG.z-.866*8];steg(S0[0],S0[1],S1[0],S1[1],2.2);
  [5.5,8].forEach(d=>[-1,1].forEach(s=>cyl(.13,1.1,0x5a3a20,STEG.x+D[0]*d+Pp[0]*s*1.1,.35,STEG.z+D[1]*d+Pp[1]*s*1.1,scene)));
  wasStegNaht();
  const E=[S1[0]-R.x,S1[1]-R.z];
  {const F=[E[0]-D[0]*1.3+Pp[0]*.6,E[1]-D[1]*1.3+Pp[1]*.6],m=mfig(F[0],F[1],-2.618,{j:0x3b5a7a,h:0x4a4a3a,hr:0x9a9a9a,bart:1,hut:'hut',hutf:0x5a4a2a,s:1.3,y:.28,arme:.9},g);R.k(F[0],F[1],.4);
    cyl(.03,3.4,0x6a4a2a,.35,1.6,1.4,m.g).rotation.x=1;cyl(.012,2.6,0xf2f2f2,.35,1.22,2.83,m.g);const bo=grp(.35,-.02,2.83,m.g);sph(.09,0xe0302a,0,0,0,bo);bewegt(bo,t=>{bo.position.y=-.02+Math.sin(t*3)*.05})}
  {const b=grp(E[0]+Pp[0]*2-D[0]*1,0,E[1]+Pp[1]*2-D[1]*1,g);b.rotation.y=2.094;const h=grp(0,0,0,b);box(2.6,.12,1,0x8a5a32,0,.12,0,h);[-1,1].forEach(s=>{box(2.8,.45,.1,0x9a6a3a,0,.35,s*.5,h);box(2.82,.08,.11,0xc8302a,0,.52,s*.5,h)});[-1,1].forEach(s=>box(.1,.45,1,0x9a6a3a,s*1.35,.35,0,h));
    sph(.5,0x9a6a3a,1.45,.35,0,h,.6,.45,1);box(.3,.06,.95,0xb8834a,0,.5,0,h);[-1,1].forEach(s=>{const r=cyl(.04,2.4,0xc8a060,.2,.55,s*.55,h);r.rotation.x=Math.PI/2;r.rotation.z=.25});vm(h);
    bewegt(h,t=>{h.position.y=Math.sin(t*1.3)*.05;h.rotation.x=Math.sin(t*1.1)*.04})}
  /* der Butt mit kleiner Krone springt aus dem Wasser (mit Spritzern) */
  {const B0=grp(E[0]+D[0]*3.6,0,E[1]+D[1]*3.6,g);B0.rotation.y=.5236;const fb=grp(0,0,0,B0),k=grp(0,0,0,fb);sph(.9,0xb08a5a,0,0,0,k,1.3,.85,.22);sph(.95,0xd8c098,0,0,0,k,1.35,.95,.12);
    const sw=cone(.5,.7,0xb08a5a,-1.45,0,0,k);sw.rotation.z=-Math.PI/2;sw.scale.z=.08;for(let i=0;i<5;i++)sph(.12,0xd8602a,-.6+i*.3,(i%2-.5)*.6,.17,k,1,1,.4);
    [[.8,.35],[.95,.12]].forEach(p=>{sph(.1,0xf2f2e6,p[0],p[1],.16,k);sph(.05,0x111111,p[0]+.02,p[1],.22,k)});cyl(.18,.14,0xf2c230,.7,.78,0,k);for(let i=0;i<4;i++){const a=i/4*6.283;cone(.04,.12,0xf2c230,.7+Math.cos(a)*.14,.9,Math.sin(a)*.14,k)}vm(k);
    const sp=[-1.5,1.5].map(x=>{const s=cyl(.7,.05,0xeaf6fb,x,.22,0,B0);s.visible=false;return s});
    bewegt(B0,t=>{const f=(t*.3)%1;if(f<.35){const u=f/.35;fb.visible=true;fb.position.set((u-.5)*3,Math.sin(u*Math.PI)*2.4-.3,0);fb.rotation.z=(.5-u)*1.6}else fb.visible=false;
      sp[0].visible=f<.12;sp[0].scale.set(.3+f*6,.05,.3+f*6);sp[1].visible=f>.33&&f<.47;sp[1].scale.set(.3+(f-.33)*5,.05,.3+(f-.33)*5)})}
  /* Möwen, Schilf am Ufer, Weide und Baum am anderen Bachufer */
  flieger(70,-47,6,6,0,.5,0xf6f6f2,0xf2a030);flieger(76,-46,4.5,7.5,2,.6,0xf6f6f2,0xf2a030);
  for(let i=0;i<26;i++){const a=i<13?.55+i*.017:1.0+(i-13)*.02,q=21.2-(i%3)*.5,x=SEE.x+Math.cos(a)*q,z=SEE.z+Math.sin(a)*q*15/22,h=1.4+(i%4)*.3;inst('cyl',x,h/2,z,.04,h,.04,0x8a9a4a);if(i%2)inst('con',x,h,z,.09,.38,.09,0x6a3a22);else inst('con',x,h*.9,z,.05,h*.55,.05,0x7aa84a)}
  {const p=R.P(10.5,-2.5);weide(p[0],p[1],.75);const q=R.P(8.4,-8);baum(q[0],q[1],3,.9)}
  [[-9.6,8.6],[5.2,10.2],[-1.6,-3.8]].forEach((p,i)=>{const q=R.P(p[0],p[1]);for(let k=0;k<6;k++)blumeI(q[0]+(nr()-.5)*2,q[1]+(nr()-.5)*2,(i*2+k)%6)})}
/* Seegrenze rechts und links vom Steg dicht machen (zwischen Geländer und der Lücke von seeBauen) */
function wasStegNaht(){const P=a=>[SEE.x+Math.cos(a)*(SEE.rx+.4),SEE.z+Math.sin(a)*(SEE.rz+.4)];for(let i=0;i<360;i++){const p=P(i/360*6.283),q=P((i+1)/360*6.283),d0=Math.hypot(p[0]-STEG.x,p[1]-STEG.z),d1=Math.hypot(q[0]-STEG.x,q[1]-STEG.z);if(Math.min(d0,d1)>1.35&&Math.max(d0,d1)<3.6)sperrLinie(p[0],p[1],q[0],q[1],.25)}}

/* ---------- 3. Schwanensee ---------- */
function ortSchwanensee(){const R=rahmen('Schwanensee'),g=R.g,cz=-6.5,r=6.2,M=R.P(0,cz);
  R.sch(0,cz,r+1.5,0xb9a577,.08);mesh(gDisc,WASSER,0,.1,cz,r,.18,r,g).receiveShadow=true;mesh(gDisc,0x6ec0ea,-.8,.12,cz+.6,r*.6,.18,r*.6,g);wRing(M[0],M[1],r+.4);
  for(let i=0;i<26;i++){const a=i/26*6.283;R.i('sph',Math.cos(a)*(r+.95),.16,cz+Math.sin(a)*(r+.95),.42+(i%3)*.1,.24,.36,0x8e949a,a)}
  /* Insel mit Trauerweide */
  mesh(gDisc,0x7aa84a,0,.2,cz,1.9,.3,1.9,g);for(let i=0;i<9;i++){const a=i/9*6.283;R.i('sph',Math.cos(a)*1.9,.25,cz+Math.sin(a)*1.9,.3,.2,.26,0x9a9488,a)}weide(M[0],M[1],.55);
  /* sieben weiße Schwäne kreisen langsam um die Insel */
  {const H=grp(0,0,0,g),S=[];for(let i=0;i<7;i++){const q=grp(0,.1,0,H);wasSchwan(q);S.push(q)}
    bewegt(H,t=>{S.forEach((q,i)=>{const rr=3.7+(i%2)*.7,a=t*.09+i*6.283/7;q.position.set(Math.cos(a)*rr,.08+Math.sin(t*1.3+i)*.03,cz+Math.sin(a)*rr*.95);q.rotation.y=Math.atan2(-Math.cos(a),-Math.sin(a))})})}
  for(let i=0;i<6;i++){const a=i/6*6.283+.3,p=R.P(Math.cos(a)*5.5,cz+Math.sin(a)*5.5);seerose(p[0],p[1],.9,i%2===0)}
  for(let i=0;i<4;i++)R.i('sph',-2+i*1.3,.21,cz+2.6-(i%2)*5.6,.12,.03,.05,0xffffff,i);
  schilfAm(M[0],M[1],r+.3,.4,2.7,30);schilfAm(M[0],M[1],r+.3,-.9,-.3,8);
  /* die Schwester sitzt auf der Bank und strickt Hemden aus Sternblumen; fertige Hemden liegen neben ihr */
  {const rot=-2.52,b=wasHolzbank(R,5.8,1.6,rot);for(let i=0;i<3;i++){box(.55,.06,.45,0xf6f2ea,.85,.71+i*.07,0,b);[-1,1].forEach(s=>box(.22,.05,.14,0xf6f2ea,.85+s*.36,.71+i*.07,-.1,b))}
    const m=mfig(5.8,1.6,rot,{j:0x7aa0d8,rock:0x5a7ab8,hr:0x6b4626,lang:1,s:1.25,sitzt:1,y:.65,arme:1.1},g);
    box(.6,.05,.5,0xf6f2ea,0,1.02,.5,m.g);box(.25,.04,.14,0xf6f2ea,.4,1.02,.4,m.g);[-1,1].forEach(s=>cyl(.02,.6,0xd8a830,s*.12,1.2,.7,m.g).rotation.x=1);
    armSchwung(m,'al',1.1,.15,6,0);armSchwung(m,'ar',1.1,.15,6,1.6)}
  {const k=grp(4,0,-.4,g);cyl(.42,.45,0xc9a46a,0,.22,0,k,true);const t=new THREE.Mesh(new THREE.TorusGeometry(.38,.035,5,10,Math.PI),mat(0xa8743f));t.position.y=.45;k.add(t);
    for(let i=0;i<6;i++){const a=i*1.05;R.i('blm',4+Math.cos(a)*.22,.5,-.4+Math.sin(a)*.22,.14,.05,.14,0xf6f6ff);R.i('sph',4+Math.cos(a)*.22,.53,-.4+Math.sin(a)*.22,.05,.03,.05,0xf2c230)}R.k(4,-.4,.5)}
  /* Wiese mit Sternblumen */
  for(let i=0;i<44;i++){const a=i*2.4,q=1+((i*37)%30)/10,x=8.4+Math.cos(a)*q*.8,z=-1+Math.sin(a)*q*1.3;R.i('cyl',x,.22,z,.025,.44,.025,0x3f9a46);R.i('blm',x,.46,z,.16,.05,.16,0xf6f6ff);R.i('sph',x,.49,z,.05,.03,.05,0xf2c230)}
  for(let i=0;i<16;i++){const a=i*2.4,q=1+((i*53)%20)/10,x=-8+Math.cos(a)*q,z=2.5+Math.sin(a)*q;R.i('blm',x,.3,z,.15,.05,.15,0xf6f6ff);R.i('sph',x,.33,z,.05,.03,.05,0xf2c230)}
  /* Bäume und Steine am Rand */
  {const p=R.P(-10.5,1);weide(p[0],p[1],.85);const q=R.P(9.5,-9.5);weide(q[0],q[1],.8);const s=R.P(-11,-6);baum(s[0],s[1],3,1)}
  [[-6,8.5],[6.4,9]].forEach(p=>{for(let i=0;i<3;i++)R.i('sph',p[0]+i*.6-.6,.25,p[1]+(i%2)*.4,.5-i*.08,.35,.45,0x9aa0a6,i)});
  {const p=R.P(-4,-1);falter(p[0],p[1],2.4,1.8,.4,0xffffff)}}

/* ---------- 4. Seerosenteich von Däumelinchen ---------- */
function ortDaeumelinchen(){const R=rahmen('Seerosenteich von Däumelinchen'),g=R.g,cz=-5.6,r=5.6,M=R.P(0,cz);
  R.sch(0,cz,r+1.4,0xb9a577,.08);mesh(gDisc,WASSER,0,.1,cz,r,.18,r,g).receiveShadow=true;mesh(gDisc,0x6ec0ea,.6,.12,cz-.5,r*.55,.18,r*.55,g);wRing(M[0],M[1],r+.4);
  for(let i=0;i<24;i++){const a=i/24*6.283;R.i('sph',Math.cos(a)*(r+.9),.16,cz+Math.sin(a)*(r+.9),.4+(i%3)*.1,.24,.34,0x8e949a,a)}
  /* große Seerosenblätter mit Blüten */
  [[-2.6,-6.8,1.2],[2.8,-7.5,1],[-1.2,-2.6,.9],[3.2,-3.6,.8],[-3.4,-4,.8],[.4,-9.3,.9],[-1,-8.6,.7]].forEach((p,i)=>{R.i('sph',p[0],.21,p[1],p[2],.03,p[2],i%2?0x3f9a46:0x4aa84e,i);if(i%3===1){R.i('sph',p[0]+.2,.3,p[1],.2,.13,.2,[0xf8a8c8,0xffffff][i%2]);R.i('sph',p[0]+.2,.38,p[1],.07,.05,.07,0xf2d040)}});
  /* Däumelinchen steht auf einer großen Seerosenblüte, die sich langsam dreht */
  {const BL=grp(1.2,.2,-5.2,g);sph(1.1,0x3f9a46,0,0,0,BL,1,.03,1);for(let i=0;i<8;i++){const a=i/8*6.283;sph(.42,0xf8b8d0,Math.cos(a)*.42,.18,Math.sin(a)*.42,BL,1.2,.35,.6).rotation.y=-a}
    for(let i=0;i<5;i++){const a=i/5*6.283+.3;sph(.28,0xfcd8e4,Math.cos(a)*.22,.28,Math.sin(a)*.22,BL,1,.5,.6).rotation.y=-a}sph(.16,0xf2d040,0,.33,0,BL,1,.5,1);
    const m=mfig(0,0,.6,{j:0xf8c8d8,rock:0xf27ab0,hr:0xf2c84a,lang:1,s:.36,y:.36},BL);armSchwung(m,'ar',2.4,.4,3,0);vm(BL);
    bewegt(BL,t=>{BL.rotation.y=Math.sin(t*.35)*.5;BL.position.y=.2+Math.sin(t*1.4)*.03})}
  /* Kröte und ihr Sohn auf Blättern (hüpfen), Fische schwimmen im Teich */
  [[-2.6,-6.8,1.3,.6],[2.8,-7.5,.8,2.4]].forEach((p,i)=>{const w=grp(p[0],.24,p[1],g);w.rotation.y=p[3];w.scale.setScalar(p[2]);wasKroete(w);bewegt(w,t=>{w.position.y=.24+Math.max(0,Math.sin(t*1.6+i*2))*.15})});
  [[0xf2a03a,4.6,.35,0],[0xf2c840,3.4,.45,3]].forEach(p=>{const f=fischK(scene,p[0]);f.scale.setScalar(.7);schwimm(f,M[0],M[1],p[1],p[1]*.92,p[2],p[3],.15)});
  /* Maikäfer am Ufer, Schwalbe kreist über dem Teich, Schmetterling */
  {const w=grp(-6,0,1,g);w.rotation.y=-.8;w.scale.setScalar(1.8);wasKaefer(w);R.k(-6,1,.8)}
  wasSchwalbe(M[0],M[1],6.5,5,0);{const p=R.P(-6,-6);falter(p[0],p[1],3,2.6,2,0xf2c230)}
  /* riesige Blüten am Ufer */
  [[-7.5,-3,3.4,1,0xe0304a],[-6.8,-8.5,4,0],[7.4,-4.2,3.8,1,0xf2c230],[6.6,-9,3.2,0],[-3,-12,4.4,1,0xb06ae0],[3.5,-12,3.6,0]].forEach(p=>wasBlume(R,p[0],p[1],p[2],p[3],p[4]));
  /* Bett aus einer Walnussschale mit Rosenblatt-Decke und Veilchenblatt-Kissen */
  {const w=grp(5.4,0,1.4,g);w.rotation.y=.5;sph(.75,0x8a5a32,0,.18,0,w,1.3,.45,.9).castShadow=true;sph(.62,0xf27aa0,.1,.42,0,w,1.2,.18,.8);sph(.22,0x8a5ac8,-.62,.44,0,w,.8,.35,1.2);R.k(5.4,1.4,1)}
  schilfAm(M[0],M[1],r+.3,.5,2.6,22);
  [[-8.6,3],[8.4,2.6],[0,-12.2]].forEach((p,i)=>{const q=R.P(p[0],p[1]);for(let k=0;k<7;k++)blumeI(q[0]+(nr()-.5)*2,q[1]+(nr()-.5)*2,(i+k)%6)})}

/* ---------- 5. Wassermühle mit dem gestiefelten Kater ---------- */
/* Der Mühlbach (BAECHE[1]) fließt am linken Rand durch den Ort (lokal etwa x=-8 bis -13). Haus und Rad stehen am rechten Ufer, das Rad hängt ins Wasser. n = Richtung vom Bach weg, Drehung .57 */
function ortWassermuehle(){const R=rahmen('Wassermühle mit dem gestiefelten Kater'),g=R.g,RO=.57;
  R.sch(2.5,1,9,0xd8c8a0,.07);
  vm(fachwerk(g,-6.06,-4.13,6,5,4.2,{rot:RO,dach:0x7a4a2e,wand:0xf2e8d0,kamin:false}));R.kasten(-6.06,-4.13,6.4,5.4,RO);
  /* Wasserrad (dreht sich), Achse, Schaum */
  {const W=grp(-9.5,1.75,-1.91,g);W.rotation.y=RO;const Wr=grp(0,0,0,W);
    [-1,1].forEach(s=>{const t=new THREE.Mesh(new THREE.TorusGeometry(2.2,.09,5,20),mat(0x6a4220));t.position.x=s*.35;t.rotation.y=Math.PI/2;Wr.add(t);for(let k=0;k<3;k++)box(.08,4.3,.14,0x7a5230,s*.35,0,0,Wr).rotation.x=k*1.047});
    for(let k=0;k<12;k++){const a=k/12*6.283;box(.9,.55,.1,0x8a5a32,0,Math.cos(a)*2.2,Math.sin(a)*2.2,Wr).rotation.x=a}cyl(.35,.9,0x5a3a22,0,0,0,Wr).rotation.z=Math.PI/2;vm(Wr);bewegt(Wr,t=>{Wr.rotation.x=-t*.7});
    cyl(.12,1.5,0x4a4a4a,.75,0,0,W).rotation.z=Math.PI/2;
    const Fo=grp(0,-1.56,0,W);[-1.5,1.5].forEach(z=>sph(.5,0xeaf6fb,0,0,z,Fo,1.2,.2,.8));bewegt(Fo,t=>{Fo.scale.set(1,1,1+Math.sin(t*6)*.12)});
    /* Rinne auf Pfählen bringt das Wasser von oben aufs Rad */
    box(.7,.08,5.3,0x8a5a32,0,2.5,2.95,W);[-1,1].forEach(s=>box(.07,.3,5.3,0x7a4a2a,s*.35,2.62,2.95,W));box(.56,.05,5.3,0x6ec0ea,0,2.6,2.95,W);box(.5,.6,.06,0x9ad8f0,0,2.25,.3,W);box(.9,.9,.1,0x6a4220,0,2.6,5.6,W);
    [2.2,4,5.5].forEach(z=>[-1,1].forEach(s=>cyl(.08,4.21,0x6a4220,s*.3,.355,z,W)));R.k(-6.53,2.71,.45)}
  /* Mühlstein, Mehlsäcke an der Tür, Esel mit Säcken */
  {const ms=grp(-1.8,0,-8.6,g);ms.rotation.y=.6;const st=cyl(1,.35,0x9a948a,0,1,0,ms,true);st.rotation.x=Math.PI/2;const lo=cyl(.18,.37,0x4a4a4a,0,1,0,ms);lo.rotation.x=Math.PI/2;R.k(-1.8,-8.6,1)}
  [[-3,-2.3,.45,0],[-2.6,-1.5,.45,.6],[-3.5,-1.5,.45,1.2],[-2.9,-1.85,1.2,.3]].forEach(p=>{R.i('sph',p[0],p[2],p[1],.42,.5,.36,0xf2ecd8,p[3]);R.i('sph',p[0],p[2]+.5,p[1],.14,.1,.14,0xd8c8a8)});R.k(-3,-1.9,1.1);
  {const t=grp(-4.4,0,3.6,g);t.rotation.y=-Math.PI/2;const e=eselM(t);leben(e);[-1,1].forEach(s=>sph(.34,0xf2ecd8,-.1,1.15,s*.5,t,1,1.1,.7));box(.9,.08,1.1,0xc8302a,-.1,1.58,0,t);R.k(-4.4,3,.7);R.k(-4.4,4.2,.7)}
  /* der gestiefelte Kater winkt, der Müllerssohn staunt */
  {const t=grp(3.4,0,3.2,g);t.rotation.y=-.3;wasKater(t);R.k(3.4,3.2,.55)}
  rfig(R,5.2,1,-.69,{j:0xf2ece0,h:0x6a5a4a,hr:0xb5651d,hut:'muetze',s:1.3,arme:.3});
  /* offener Sack mit Salat, drei Hasen hüpfen davor */
  {const k=grp(6.8,0,4.6,g);sph(.45,0xc8a870,0,.42,0,k,1,.95,1);sph(.32,0x7ac050,0,.82,0,k,1,.5,1);sph(.2,0x9ad870,.12,.92,.08,k);R.k(6.8,4.6,.5)}
  [[7.9,3.9,0xb89a7a],[6,5.6,0xd8d0c0],[7.6,5.7,0x9a7a5a]].forEach((p,i)=>{const q=grp(p[0],0,p[1],g),w=grp(0,0,0,q);q.rotation.y=Math.atan2(-(4.6-p[1]),6.8-p[0]);wasHase(w,p[2]);bewegt(w,t=>{w.position.y=Math.max(0,Math.sin(t*3+i*2))*.35});R.k(p[0],p[1],.35)});
  /* Kutsche des Königs mit Pferden */
  wasKutsche(R,8.6,-7.6);
  /* Bäume, Blumen, Garben */
  {const p=R.P(11.6,2.2);baum(p[0],p[1],0,.95);const q=R.P(2.4,-11.4);baum(q[0],q[1],5,1)}
  [[4.6,-9.6],[5.6,-10.3],[3.6,-10.6]].forEach(p=>R.i('con',p[0],.8,p[1],.55,1.6,.55,0xe8c850));
  [[-7.6,7.8],[9.2,7.6],[1,-7]].forEach((p,i)=>{const q=R.P(p[0],p[1]);for(let k=0;k<7;k++)blumeI(q[0]+(nr()-.5)*2,q[1]+(nr()-.5)*2,(i*3+k)%6)})}

function etappe3Wasser(){ortFroschkoenig();ortFischer();ortSchwanensee();ortDaeumelinchen();ortWassermuehle()}
/* Zwei Wiesen nach der Prüfung verdichtet (06.12.): südlich des Sees und am Ostrand zwischen Frau Holle und Schlaraffenland */
function lueckenFuellen(){const frei=(x,z,r)=>{if(wegAbstand(x,z)<r+1.6||imSee(x,z,r+2.5)||x<GRENZE.x0+4||x>GRENZE.x1-4)return false;for(const e of EXTRAZONEN)if(Math.hypot(e.x-x,e.z-z)<e.r+r+1.5)return false;for(const b of BACHS)for(const q of b)if(Math.hypot(q[0]-x,q[1]-z)<r+3.5)return false;const h=hindernisse(x,z);return Math.hypot(h[0]-x,h[1]-z)<.02&&colliders.every(c=>Math.hypot(c.x-x,c.z-z)>(c.r||0)+r)};
  [[0,60,-22,10,1],[148,186,-34,4,2]].forEach(f=>{let n=0;for(let i=0;i<260&&n<26;i++){const x=f[0]+nr()*(f[1]-f[0]),z=f[2]+nr()*(f[3]-f[2]),w=n%9;
      if(w===0||w===4){if(!frei(x,z,2.4))continue;f[4]===1?weide(x,z,.8+nr()*.3):apfelbaum(x,z,1+nr()*.3)}
      else if(w===1||w===6){if(!frei(x,z,2))continue;baum(x,z,0,1+nr()*.3)}
      else if(w===2){if(!frei(x,z,1.6))continue;for(let k=0;k<9;k++){const a=k/9*6.283;pilz(x+Math.cos(a)*1.5,z+Math.sin(a)*1.5,.9,k%3)}blumeI(x,z,1)}
      else if(w===3||w===7){if(!frei(x,z,1.2))continue;rosenbusch(x,z,1+nr()*.3)}
      else if(w===5){if(!frei(x,z,1.4))continue;busch(x,z,1.1);busch(x+1.6,z+.8,.8,0x4a9a3a)}
      else{if(!frei(x,z,1.5))continue;mbank(x,z,nr()*6.28);kreis(x,z,1)}
      for(let k=0;k<10;k++){const a=nr()*6.28,q=2+nr()*3;blumeI(x+Math.cos(a)*q,z+Math.sin(a)*q,(k+n)%6)}n++}})}
/*@@F@@*/
function weltBauen(){
{const H=NETZ[0].s;wegX=z=>{if(z>=H[0][1])return H[0][0];for(let i=1;i<H.length;i++){const a=H[i-1],b=H[i];if(z<=a[1]&&z>=b[1])return a[0]+(b[0]-a[0])*((a[1]-z)/((a[1]-b[1])||1))}return 0}}
/* Leistung: gröbere Grundformen (Kugel 9x6, Zylinder 8, Kegel 7) für alle Teile dieser Welt */
gSph.copy(new THREE.SphereGeometry(1,9,6));gCyl.copy(new THREE.CylinderGeometry(1,1,1,8));gCone.copy(new THREE.ConeGeometry(1,1,7));
FARBEN={boden:0x74ad50,pfad:0xd8c08a,platz:0xe6d4a0,gehege:0x7fb860};
etappe1();
etappe2();
etappe3Wald1();
etappe3Feld();
etappe3Wald2();
etappe3Riesen();
etappe3Schloss();
etappe3Wasser();
etappe4();
lueckenFuellen();
etappe5();
/*@@ENDE@@*/
instFlush();
bewegteVerschmelzen();
}
