/* Welt: Hafen und Seefahrt (Kennwort hafen). Fest, gehostet. Enthält nur Daten und Bauanleitungen; die Engine (engine.js) ruft weltBauen() auf. */
/* 27. Welt (begonnen 16.12.2026). Orteliste und Karte von der Lehrkraft freigegeben; Entwurf entwuerfe/hafen-karte.py, Daten mit entwuerfe/hafen-nach-js.py. Acht Gebiete: Landungsbrücken, Speicherstadt, Containerterminal, Werft, Fischereihafen, Sicherheit auf dem Wasser, Schleuse und Binnenhafen, Geschichte der Seefahrt. Grundgerüst aus der Savanne übernommen (Bausteine sv… bleiben für Menschen). */
/* Schilder: keine Hinweisschilder; keine runden orangen Zahlen (so sehen die Rätsel-Schilder aus). */
const SCHILDER=['Ausgang','Geschafft!'];
const WEGMAX=0;
const MASKOTTCHEN='Schiffskatze Hanne';
const WELTORT='im Hafen';
const START={x:0,z:172};
const VERTEXFARBEN=true,MERGEZELLE=75,FERNBESUCHER=60,FERNLEBEN=62;
const ZOOMMAX=45;
/* Sammelstücke: 25 mögliche Verstecke der 5 Edelsteine (mit werkzeuge/_verstecke.js gesucht und geprüft) */
/* 25 Verstecke für die Edelsteine (gesucht und geprüft mit werkzeuge/_verstecke.js) */
const SAMMELPOOL=[{x:-8,z:195,ort:'Hafentor'},{x:179,z:-235,ort:'Leuchtfeuer auf der Mole'},{x:-104,z:-101,ort:'Getreidesilo mit Schiff'},{x:164,z:7,ort:'Containerschiff am Kai'},{x:-183,z:140,ort:'Kühlhaus mit Bananen'},{x:166,z:169,ort:'Landungsbrücken mit Hafenfähren'},{x:13,z:36,ort:'Schatzkarten-Spielplatz'},{x:23,z:-181,ort:'Segelmacherei'},{x:-110,z:23,ort:'Hafenmuseum'},{x:95,z:-92,ort:'Fischauktionshalle'},{x:-76,z:-203,ort:'Tonnenhof'},{x:-89,z:114,ort:'Kontorhaus der Reederei'},{x:122,z:85,ort:'Kreuzfahrtterminal'},{x:172,z:-125,ort:'Trockendock mit Schiff'},{x:57,z:150,ort:'Hafencafé'},{x:34,z:-53,ort:'Hubbrücke'},{x:-41,z:-68,ort:'Schleuse'},{x:99,z:-18,ort:'Lkw-Abfertigung'},{x:-176,z:30,ort:'Auswandererhaus'},{x:-128,z:-45,ort:'Museumsschiff'},{x:-119,z:164,ort:'Tee- und Gewürzspeicher'},{x:-41,z:22,ort:'Navigationsgarten'},{x:30,z:-127,ort:'Versuchsbecken'},{x:169,z:112,ort:'Barkassen-Rundfahrt'},{x:129,z:-158,ort:'Helling mit Neubau'}];
const BEREICHE={
  eingang:{name:'Hafentor',x:0,z:184,plaetze:[]}
};
/* 48 Orte in 8 Gebieten (t = Seite des Eingangs: S, N, O, W; geb = Gebiet; u = am Ufer: Kai, Anleger, Schiff am Kai) */
const EXTRAZONEN=[
  {name:'Landungsbrücken mit Hafenfähren',x:175,z:159,r:16,t:'W',geb:'LB',u:1},{name:'Barkassen-Rundfahrt',x:172,z:121,r:13,t:'W',geb:'LB',u:1},{name:'Aussichtsplattform mit Fernrohren',x:100,z:170,r:12,t:'O',geb:'LB'},{name:'Schiffsbegrüßung',x:112,z:128,r:12,t:'S',geb:'LB'},{name:'Hafencafé',x:58,z:160,r:12,t:'O',geb:'LB'},
  {name:'Kaffeespeicher mit Rösterei',x:-50,z:152,r:15,t:'S',geb:'SP'},{name:'Tee- und Gewürzspeicher',x:-110,z:160,r:14,t:'S',geb:'SP'},{name:'Kühlhaus mit Bananen',x:-168,z:140,r:14,t:'S',geb:'SP'},{name:'Kontorhaus der Reederei',x:-96,z:118,r:13,t:'S',geb:'SP'},{name:'Fleet mit Klappbrücke',x:-36,z:89,r:13,t:'S',geb:'SP',u:1},{name:'Zollamt',x:-159,z:105,r:12,t:'S',geb:'SP'},
  {name:'Containerbrücken',x:156,z:48,r:16,t:'W',geb:'CT',u:1},{name:'Containerschiff am Kai',x:168,z:-2,r:16,t:'W',geb:'CT',u:1},{name:'Containerlager mit Portalhubwagen',x:104,z:18,r:15,t:'S',geb:'CT'},{name:'Hafenbahn mit Güterzug',x:60,z:11,r:15,t:'S',geb:'CT'},{name:'Lkw-Abfertigung',x:87,z:-20,r:12,t:'S',geb:'CT'},{name:'Leitstand',x:60,z:46,r:11,t:'N',geb:'CT'},
  {name:'Trockendock mit Schiff',x:171,z:-107,r:17,t:'W',geb:'WE',u:1},{name:'Helling mit Neubau',x:114,z:-161,r:15,t:'S',geb:'WE'},{name:'Schiffsschrauben- und Ankerlager',x:72,z:-150,r:12,t:'S',geb:'WE'},{name:'Versuchsbecken „Schwimmen und Sinken“',x:36,z:-128,r:13,t:'S',geb:'WE'},{name:'Segelmacherei',x:30,z:-170,r:11,t:'S',geb:'WE'},{name:'Taucherstation',x:170,z:-75,r:11,t:'N',geb:'WE',u:1},
  {name:'Fischauktionshalle',x:98,z:-97,r:14,t:'W',geb:'FI'},{name:'Fischtrawler am Kai',x:129,z:-79,r:13,t:'N',geb:'FI',u:1},{name:'Netzmacherei',x:65,z:-102,r:11,t:'O',geb:'FI'},{name:'Eisfabrik',x:97,z:-131,r:11,t:'S',geb:'FI'},{name:'Möwenmole',x:170,z:-46,r:11,t:'W',geb:'FI',u:1},
  {name:'Lotsenstation mit Lotsenboot',x:173,z:-141,r:13,t:'W',geb:'SI',u:1},{name:'Seenotkreuzer',x:175,z:-171,r:13,t:'W',geb:'SI',u:1},{name:'Feuerlöschboot',x:101,z:-50,r:12,t:'S',geb:'SI',u:1},{name:'Revierzentrale mit Radar',x:60,z:-210,r:13,t:'W',geb:'SI'},{name:'Wetterwarte mit Sturmflut-Pegel',x:-30,z:-206,r:13,t:'S',geb:'SI'},{name:'Tonnenhof',x:-70,z:-206,r:14,t:'S',geb:'SI'},{name:'Leuchtfeuer auf der Mole',x:179,z:-226,r:10,t:'W',geb:'SI',u:1},
  {name:'Schleuse',x:-26,z:-67,r:14,t:'N',geb:'SB',u:1},{name:'Hubbrücke',x:23,z:-50,r:11,t:'S',geb:'SB',u:1},{name:'Getreidesilo mit Schiff',x:-114,z:-96,r:16,t:'W',geb:'SB',u:1},{name:'Windkraft-Hafen',x:140,z:-49,r:13,t:'S',geb:'SB',u:1},{name:'Kreuzfahrtterminal',x:139,z:81,r:15,t:'S',geb:'SB',u:1},
  {name:'Museumsschiff',x:-119,z:-49,r:16,t:'S',geb:'GS',u:1},{name:'Hanse-Kogge am Anleger',x:-84,z:-51,r:13,t:'S',geb:'GS',u:1},{name:'Hafenmuseum',x:-120,z:20,r:15,t:'S',geb:'GS'},{name:'Navigationsgarten',x:-50,z:30,r:14,t:'W',geb:'GS'},{name:'Auswandererhaus',x:-176,z:40,r:13,t:'O',geb:'GS'},{name:'Elbstrand zum Schiffegucken',x:177,z:-200,r:12,t:'W',geb:'GS',u:1},{name:'Schatzkarten-Spielplatz',x:0,z:30,r:13,t:'W',geb:'GS'}
];
/* Wegenetz: Hauptweg, Rundwege, Stichwege zu den Orten */
const HAUPTP=[[0,202],[0,184],[-14.1,153.6],[-26.4,134.1],[-44.7,120.1],[-59.6,116.8],[-65.8,102.4],[-76.7,91.2],[-54.5,62.2],[-39.1,61.4],[-25,55.2],[-12.7,62.7],[13,48.7],[32.1,26.6],[43.4,2],[49.6,-24.4],[32.2,-29.2],[14.3,-27.6],[3.4,-37.2],[-3.5,-50],[3,-72.1],[-6.3,-82.2],[-11.5,-95],[-8.7,-112.5],[0.1,-127.9],[21.7,-118.2],[41.1,-104.5],[56.1,-113],[67.1,-126.2],[54.7,-136.7],[46.7,-151],[24.8,-151.8],[3.9,-144.8],[4.1,-164.7],[-2.8,-183.4],[-3.1,-198.6],[-8.7,-212.7],[0,-244]];
const RINGE=[[[-14.1,153.6],[-30.2,173.2],[-52,185.9],[-66.6,180.2],[-82.2,179.9],[-100.7,187.2],[-120.5,187.7],[-137.9,178.5],[-143.1,161.9],[-168,157.2],[-193.4,157.5],[-201.5,170.4],[-196.5,186.3]],[[-14.1,153.6],[-4.5,166.4],[-0,181.7],[19.5,174.7],[40.3,174.9],[43.9,190.9],[61,194],[78.1,191],[74.7,164.1],[80.9,137.7],[89.6,113.3],[106.3,93.5],[125.3,100.3],[140.7,113.2],[144.8,128],[143.6,143.3],[149.7,165.7],[163.2,184.6]],[[-44.7,120.1],[-23.4,109.6],[-7.2,92.3],[-2.4,68.4],[-12.7,62.7]],[[-59.6,116.8],[-67.8,133.5],[-81.3,146.2],[-84.8,163],[-82.2,179.9]],[[-76.7,91.2],[-107.5,78.3],[-121.3,83.1],[-142.9,75.3],[-165.5,72]],[[-25,55.2],[-21.6,28.5],[-27.6,2.3],[-40.1,4.3],[-52.4,1.8],[-60.9,15.9],[-73.7,26.1],[-94.7,24.6],[-100.9,36.6],[-110.9,45.7],[-131.6,40],[-148.9,27.4],[-155.8,14.9],[-175.9,9.5],[-196.6,11.5],[-194.7,-9.7],[-200.3,-30.3]],[[32.1,26.6],[9.1,16.4],[-11.5,1.9],[-27.6,2.3]],[[32.1,26.6],[55.8,31.9],[79.8,28.5],[92.8,37],[102.1,49.6],[119.7,49.4],[127,32.4],[139.7,19],[142.6,-4.4],[153.5,-25.4]],[[32.1,26.6],[45.8,84.3]],[[49.6,-24.4],[69.2,-13.1],[83.6,4.3],[94.4,-3],[107,-6.1],[108.9,-19.4],[115.3,-31.1],[133.9,-24.9],[153.5,-25.4]],[[-3.5,-50],[-18.6,-48.4],[-32.2,-41.7],[-43.6,-49.8],[-57.1,-53.4],[-60.8,-82.4],[-73.8,-97.2],[-91.2,-106.6]],[[3,-72.1],[25,-76.7],[47.3,-73.4],[60,-47.9],[86.8,-36.8],[115.3,-31.1]],[[-11.5,-95],[-28.4,-95.3],[-44.3,-89.6],[-56.9,-107.3],[-74,-103.9],[-91.2,-106.6]],[[0.1,-127.9],[-27.4,-128.9],[-52.7,-139.5],[-68.2,-141],[-82.2,-147.8],[-88,-166.1],[-99.8,-181.3],[-118.8,-193.8],[-140.9,-198.8],[-152.9,-187.8],[-168,-181.7],[-183.9,-181.2],[-198.6,-175.2]],[[0.1,-127.9],[3.9,-144.8]],[[-2.8,-183.4],[-24.2,-187.5],[-45.7,-183.9],[-73,-187.5],[-99.8,-181.3],[-117.7,-168.8],[-130.1,-150.9],[-144.1,-156.5],[-159.2,-156.8],[-161.4,-170],[-168,-181.7]],[[-8.7,-212.7],[13.3,-209.7],[32.8,-199.2],[44.5,-186.5],[59.9,-178.8],[73.4,-185.5],[88.4,-187],[116.8,-179.5],[146.1,-182.3],[146.2,-199.2],[152.2,-215],[122,-215.2],[93.8,-225.9],[94.6,-205.9],[88.4,-187]],[[-8.7,-212.7],[13.6,-209],[35.8,-213.2]],[[-82.2,-147.8],[-93.5,-134.4],[-99.3,-117.8],[-120.9,-121.5],[-132.9,-111.9],[-140.8,-98.8],[-154,-86.5],[-170.6,-79.6],[-169.9,-62.8],[-175.2,-46.9],[-190.9,-42.6],[-200.3,-30.3]],[[-81.3,146.2],[-105.1,133.6],[-131.8,130.1],[-159.5,120.2],[-188.6,116],[-196.9,130.9],[-192.7,143.9],[-193.4,157.5]],[[33,148.4],[34.3,162.3],[40.3,174.9]],[[-173.9,-129.1],[-193.8,-118.2],[-194.3,-100.5],[-184.4,-87.9],[-170.6,-79.6]],[[-196.5,186.3],[-167.6,178.9],[-143.1,161.9]],[[60,-47.9],[76.5,-72.7],[76.4,-93.8],[83.6,-113.6],[109.4,-113.2],[133.7,-121.9],[143,-138.8],[145.8,-157.9],[143.7,-170.1],[146.1,-182.3]],[[133.7,-121.9],[111,-133.7],[93.7,-152.7],[88,-169.3],[88.4,-187]],[[45.8,84.3],[-2.4,68.4]],[[-198.6,-175.2],[-190.4,-150],[-173.9,-129.1],[-160.1,-111],[-140.8,-98.8],[-147.7,-87.9],[-150.4,-75.2],[-147.2,-56.9],[-150.6,-38.5],[-128.2,-25.4],[-102.7,-20.8],[-80.4,-24.1],[-66.1,-36.7],[-57.1,-53.4]],[[143.6,143.3],[122.8,153.8],[100.4,149.5],[80.9,137.7],[67.3,114.9],[46.6,98.4],[29.1,108.2],[16,123.4],[15.3,138.3],[33,148.4],[56,138.8],[80.9,137.7]],[[-148.9,27.4],[-153.2,51.2],[-165.5,72]],[[-155.8,14.9],[-133.2,1.4],[-108.4,-7.3],[-102.7,-20.8]],[[-188.6,116],[-188.2,78.5],[-198.2,61.3],[-201.6,41.7],[-201.9,26.1],[-196.6,11.5]],[[-131.8,130.1],[-121.3,83.1]],[[35.8,-213.2],[32.8,-199.2]],[[139.7,19],[125.6,3.5],[107,-6.1]],[[122.8,153.8],[121.7,172.1],[114.3,189]],[[163.2,184.6],[139.2,191.2],[114.3,189]]];
const STICH=[[[148.4,162.6],[154.5,162.8],[159.4,159],[167.8,159]],[[144.2,122.6],[151.3,119.1],[158.9,121],[166.2,121]],[[121.7,172.1],[116.6,172.8],[112.2,170],[105.4,170]],[[108.3,152.2],[108,145.5],[112,140.2],[112,133.4]],[[75.1,160.3],[70.2,160],[63.4,160]],[[-41.2,181.1],[-48.2,175.5],[-50,166.8],[-50,158.8]],[[-109.2,188.4],[-107,181],[-110,173.9],[-110,166.3]],[[-168,157.2],[-168,153.9],[-168,146.3]],[[-99.4,135.9],[-96,131.1],[-96,123.8]],[[-29.7,113.4],[-34.9,108.9],[-36,102],[-36,94.8]],[[-159.5,120.2],[-159,117.2],[-159,110.4]],[[123.3,43.1],[132.7,42.5],[140.4,48],[148.8,48]],[[143.2,-6],[147.1,-2.3],[152.4,-2],[160.8,-2]],[[94.3,38.7],[98.1,34],[104,32.8],[104,24.8]],[[61.1,31.5],[60,25.8],[60,17.8]],[[92.8,-2],[87,-7.8],[87,-14.6]],[[59.3,31.8],[60,34.6],[60,41]],[[135.9,-123.9],[147.9,-118.4],[154.6,-107],[163.3,-107]],[[106.7,-137.3],[108.8,-143.1],[114,-146.2],[114,-154.2]],[[65.1,-129.3],[70.1,-132.3],[72,-137.8],[72,-144.6]],[[31.8,-110.2],[36,-115],[36,-122.2]],[[29.7,-152.4],[30,-158.7],[30,-165.1]],[[134.8,-122.8],[149.5,-101.8],[170,-86.3],[170,-80]],[[77.1,-98.5],[84.1,-97],[91.7,-97]],[[120.7,-115.9],[128.6,-105.3],[129,-92],[129,-84.8]],[[77.7,-101.8],[76.3,-102],[70,-102]],[[95.4,-114.1],[97,-119.7],[97,-126]],[[153.5,-25.4],[152.4,-36.6],[158.7,-46],[165.1,-46]],[[144.4,-144.3],[152.8,-145.4],[159.9,-141],[167.2,-141]],[[144.5,-176],[152.4,-170.4],[161.9,-171],[169.2,-171]],[[100.4,-33.7],[101,-37.8],[101,-44.6]],[[35.7,-212.6],[41.8,-213.3],[47,-210],[54.1,-210]],[[-28.7,-187.1],[-30,-192.9],[-30,-200.2]],[[-71.1,-187.5],[-70,-192.1],[-70,-199.7]],[[152.9,-214.4],[162.8,-217.4],[168.5,-226],[174.5,-226]],[[-33.1,-93.4],[-27.3,-88.4],[-26,-80.9],[-26,-73.3]],[[25.6,-28.6],[26.1,-34.1],[23,-38.6],[23,-45]],[[-138.8,-101.6],[-135.2,-97.1],[-129.6,-96],[-121.2,-96]],[[140,-24.6],[142,-30.3],[140,-36],[140,-43.1]],[[131.5,104.4],[133.7,98.7],[139,95.8],[139,87.8]],[[-121,-23.2],[-121.9,-28.7],[-119,-33.4],[-119,-41.8]],[[-75.6,-26.9],[-77.8,-33.9],[-84,-38],[-84,-45.1]],[[-122.4,43.7],[-122.8,38.8],[-120,34.8],[-120,26.8]],[[-68.3,23.5],[-63.9,30],[-56.3,30]],[[-150.9,41.9],[-157.3,43.1],[-162.9,40],[-170.2,40]],[[151.1,-208.1],[159.4,-206.5],[164.8,-200],[171.6,-200]],[[-21.6,30.5],[-13,30],[-5.9,30]]];
/* Wasser: [Breite, Punkte]: 0 Strom, 1 südliches Hafenbecken, 2 nördliches Hafenbecken, 3 Fleet der Speicherstadt, 4 Kanal zur Schleuse */
const BAECHE=[[64,[[214,330],[212,200],[206,120],[202,40],[204,-60],[208,-160],[214,-250],[222,-400]]],[26,[[190,66],[150,64],[112,70],[84,66]]],[24,[[190,-64],[150,-62],[118,-66],[92,-62]]],[8,[[84,66],[60,76],[36,72],[10,82],[-20,76],[-52,88],[-84,80],[-118,94],[-150,86],[-214,92]]],[10,[[92,-62],[70,-58],[44,-62],[20,-56],[-4,-62],[-30,-60],[-60,-66]]]];
/* Fußgängertunnel unter dem südlichen Hafenbecken: Röhre von Ufer zu Ufer (statt einer Brücke) */
const TUNNEL=[[106.3,93.5],[102.1,49.6]];
const NETZ=[{s:spl(HAUPTP,1.5),w:5}].concat(RINGE.map(r=>({s:spl(r,1.5),w:3.8})),STICH.map(r=>({s:spl(r,1.5),w:3})));
const RASTER=new Map();NETZ.forEach(q=>q.s.forEach(p=>{const k=Math.floor(p[0]/10)+'|'+Math.floor(p[1]/10);if(!RASTER.has(k))RASTER.set(k,[]);RASTER.get(k).push([p[0],p[1],q.w])}));
function wegAbstand(x,z){let m=20;const i=Math.floor(x/10),j=Math.floor(z/10);for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++){const l=RASTER.get((i+a)+'|'+(j+b));if(l)for(const p of l){const d=Math.hypot(p[0]-x,p[1]-z)-p[2]/2;if(d<m)m=d}}return m}
/* Stellen, an denen ein Weg die Linie b kreuzt: [x,z,Wegrichtung x,Wegrichtung z] */
function querungen(b){const r=[];NETZ.forEach(q=>{const tr=[];b.forEach((p,i)=>{let wi=0,bd=2.2;q.s.forEach((w,j)=>{const d=Math.hypot(w[0]-p[0],w[1]-p[1]);if(d<bd){bd=d;wi=j}});if(bd<2.2)tr.push([bd,i,wi])});tr.sort((u,v)=>u[0]-v[0]).forEach(T=>{const bi=T[1],wi=T[2];if(!r.some(o=>Math.hypot(o[0]-b[bi][0],o[1]-b[bi][1])<7)){const a=q.s[Math.max(0,wi-3)],c=q.s[Math.min(q.s.length-1,wi+3)];r.push([b[bi][0],b[bi][1],c[0]-a[0],c[1]-a[1]])}})});return r}
/* Wasser: SEEN = Ellipsen; MEER und LAND gibt es hier nicht */
const SEEN=[{x:-104,z:-72,rx:40,rz:22}],LAND=[];
const MEER=[];
const WL=BAECHE.map(b=>({w:b[0],s:spl(b[1],2)}));
const RASTW=new Map();WL.forEach(q=>q.s.forEach(p=>{const k=Math.floor(p[0]/10)+'|'+Math.floor(p[1]/10);if(!RASTW.has(k))RASTW.set(k,[]);RASTW.get(k).push([p[0],p[1],q.w/2])}));
/* Abstand zum Ufer des nächsten Wasserbands (negativ = im Wasser); Suche 4 Zellen weit, weil der Strom 64 breit ist */
function nassAbst(x,z){let m=30;const i=Math.floor(x/10),j=Math.floor(z/10);for(let a=-4;a<=4;a++)for(let b=-4;b<=4;b++){const l=RASTW.get((i+a)+'|'+(j+b));if(l)for(const p of l){const d=Math.hypot(p[0]-x,p[1]-z)-p[2];if(d<m)m=d}}return m}
function imEll(E,x,z,r){r=r||0;const a=(x-E.x)/(E.rx+r),b=(z-E.z)/(E.rz+r);return a*a+b*b<1}
const aufLand=(x,z,r)=>LAND.some(l=>Math.hypot(x-l[0],z-l[1])<l[2]-(r||0));
/* im Wasser (mit Rand rand): Seen, Meer oder eines der Bänder */
function imSee(x,z,rand){rand=rand||0;return nassAbst(x,z)<rand||(!aufLand(x,z,rand)&&(SEEN.some(E=>imEll(E,x,z,rand))||MEER.some(m=>x>m[0]-rand&&x<m[1]+rand&&z>m[2]-rand&&z<m[3]+rand)))}
/* Fluss für die kleine Karte */
const KARTENFLUSS={pts:spl(BAECHE[0][1],2.4),w:8,mehr:BAECHE.slice(1).map(b=>spl(b[1],2.4)),seen:SEEN};
const GRENZE={x0:-212,x1:236,z0:-306,z1:200};
const TORZ=-244, FEST={x:0,z:-268};const WEGBOGEN=0;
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
function instFlush(){const G=Object.assign({sph:gSphL,sphT:gSphT,blm:gSphXL,con:gConL,cyl:gCylL,box:gBoxI},SV_GEO),M=new THREE.Matrix4(),Q=new THREE.Quaternion(),P=new THREE.Vector3(),S=new THREE.Vector3(),E=new THREE.Euler(),C=new THREE.Color(),CH=50,gr={},bl=[];
  /* je Größe eigene Blöcke: kleine Pflanzen werden nur in der Nähe gezeichnet (01.12.2026) */
  for(const k in IR)IR[k].forEach(a=>{const m=Math.max(a[3],a[4],a[5]),c=m<.7?0:(m<1.15?1:2),key=k+'|'+c+'|'+Math.floor((a[0]+260)/CH)+'|'+Math.floor((a[2]+350)/CH);(gr[key]=gr[key]||{k,c,l:[]}).l.push(a)});
  for(const key in gr){const q=gr[key],l=q.l;let x0=1e9,x1=-1e9,y1=0,z0=1e9,z1=-1e9,ms=0;l.forEach(a=>{x0=Math.min(x0,a[0]);x1=Math.max(x1,a[0]);z0=Math.min(z0,a[2]);z1=Math.max(z1,a[2]);y1=Math.max(y1,a[1]+a[4]);ms=Math.max(ms,a[3],a[4],a[5])});
    const geo=G[q.k].clone(),im=new THREE.InstancedMesh(geo,new THREE.MeshLambertMaterial({color:0xffffff}),l.length);geo.boundingSphere=new THREE.Sphere(new THREE.Vector3((x0+x1)/2,y1/2,(z0+z1)/2),Math.hypot(x1-x0,z1-z0,y1)/2+ms*1.6+2);
    bl.push({im,x:geo.boundingSphere.center.x,z:geo.boundingSphere.center.z,r:geo.boundingSphere.radius,weit:[52,85,165][q.c]});im.frustumCulled=true;if(q.k==='sphT')im.castShadow=true;
    l.forEach((a,i)=>{P.set(a[0],a[1],a[2]);S.set(a[3],a[4],a[5]);Q.setFromEuler(E.set(0,a[7],0));M.compose(P,Q,S);im.setMatrixAt(i,M);im.setColorAt(i,C.set(a[6]))});im.instanceMatrix.needsUpdate=true;im.instanceColor.needsUpdate=true;scene.add(im)}
  lebendig.push({o:{userData:{anim:t=>{const cx=camera.position.x,cz=camera.position.z;bl.forEach(c=>{const v=Math.hypot(c.x-cx,c.z-cz)-c.r<c.weit;if(c.im.visible!==v)c.im.visible=v})}}},ph:0})}
const VMAT2=new THREE.MeshLambertMaterial({vertexColors:true});
let GLAS;
function glas(w,h,d,x,y,z,par){GLAS=GLAS||new THREE.MeshLambertMaterial({color:0xcfeaf5,transparent:true,opacity:.28,depthWrite:false});const m=new THREE.Mesh(gBox,GLAS);m.position.set(x,y,z);m.scale.set(w,h,d);(par||scene).add(m);return m}
/* Giebel als geschlossenes Dreieck (Breite 1, Höhe 1, Tiefe 1), First entlang x */
let GIEBELGEO;
function giebelGeo(){if(!GIEBELGEO){const s=new THREE.Shape();s.moveTo(-.5,0);s.lineTo(.5,0);s.lineTo(0,1);GIEBELGEO=new THREE.ExtrudeGeometry(s,{depth:1,bevelEnabled:false});GIEBELGEO.translate(0,0,-.5);GIEBELGEO.rotateY(Math.PI/2)}return GIEBELGEO}
function giebel(g,w,d,y0,dachf,wandf,a){a=a||.62;const h=d/2*Math.tan(a),l=d/2/Math.cos(a)+.35;[-1,1].forEach(s=>{const r=box(w+.7,.22,l,dachf,0,y0+h/2,s*d/4,g,true);r.rotation.x=s*a});mesh(giebelGeo(),wandf,0,y0-.03,0,w-.04,h,d-.02,g);box(w+.7,.2,.45,dachf,0,y0+h+.02,0,g)}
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
  const g=grp(bx,0,bz);g.rotation.y=th;const L=w/sa+5.4;(window.__BR=window.__BR||[]).push({g,L,sa});box(4.6,.1,L,0x8a7a66,0,.14,0,g,true);for(let i=0;i<9;i++)box(4.5,.05,.12,0x6a6258,0,.2,-L/2+.6+i*(L-1.2)/8,g);
  [-1,1].forEach(sg=>{box(.14,.14,L,0x3e6658,sg*2.2,1.05,0,g);box(.14,.14,L,0x3e6658,sg*2.2,.65,0,g);for(let i=0;i<5;i++)box(.18,1.0,.18,0x2f5246,sg*2.2,.5,-L/2+.3+i*(L-.6)/4,g)});
  [-1,1].forEach(sg=>box(4.6,.08,1.2,0x8a7a66,0,.08,sg*(L/2+.5),g));
  const cs=Math.cos(th),sn=Math.sin(th),W=(lx,lz)=>[bx+lx*cs+lz*sn,bz-lx*sn+lz*cs];[-1,1].forEach(sg=>{const p=W(sg*2.2,-L/2),q=W(sg*2.2,L/2);sperrLinie(p[0],p[1],q[0],q[1],.1)});return[bx,bz]}
/* Bach: Spline s, Breite w; Hindernis entlang beider Ufer, außer an den Brücken (Brückenmitten br) */
function bachBauen(s,w,br){wegBand(s,w+1.4,0xb9a577,.056);wegBand(s,w,WASSER,.082);wegBand(s.filter(p=>!BACHS.some(b=>b.some(q=>Math.hypot(q[0]-p[0],q[1]-p[1])<13))),w*.5,0x5a90e4,.088);const r=w/2+.15;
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
function gebAn(x,z){let m=1e9,g='AN';EXTRAZONEN.forEach(e=>{const d=Math.hypot(e.x-x,e.z-z)-e.r;if(d<m){m=d;g=e.geb}});return g}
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
  else if(o.hut==='muetze'){sph(.62,hf||0xf2f0e6,0,.32,0,m.kopf,1,.7,1)}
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
function teichBau(cx,cz,r,farbe,ga,gw){wasserRund(cx,cz,r,farbe||WASSER);wasserRund(cx-r*.1,cz+r*.08,r*.62,0x5a90e4,.02);wRing(cx,cz,r+.5,ga,gw);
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
  if(KREISE)kreis(x,z,(art===2?1.15:.7)*s)}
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
  const kopf=grp(.28,.5,0,g);sph(.15,f,0,0,0,kopf);sph(.045,0x111111,.1,.04,.1,kopf);sph(.045,0x111111,.1,.04,-.1,kopf);sph(.03,0x111111,.16,-.02,0,kopf);[-1,1].forEach(s=>{cone(.04,.12,f,-.03,.17,s*.07,kopf);sph(.02,0x2a1a10,-.03,.235,s*.07,kopf)});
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
/* Farbe dunkler (f < 1) oder heller (f > 1, begrenzt) */
const dk=(c,f)=>{const q=new THREE.Color(c).multiplyScalar(f);q.r=Math.min(1,q.r);q.g=Math.min(1,q.g);q.b=Math.min(1,q.b);return q.getHex()};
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
/* ==================== Etappe 1: Boden, Wasser, Eingang, Tor, Festwiese ==================== */
const BRUECKEN=[];
/* Wasserfläche als Ellipse mit Ufer; rand = Farbe des Ufers; luecke: [x,z,r] dort keine Sperre (Steg) */
function ellWasser(E,rand,luecke){mesh(gDisc,rand,E.x,.055,E.z,E.rx+1.6,.1,E.rz+1.6,scene).receiveShadow=true;mesh(gDisc,WASSER,E.x,.1,E.z,E.rx,.18,E.rz,scene).receiveShadow=true;mesh(gDisc,0x5a90e4,E.x-E.rx*.15,.12,E.z+E.rz*.1,E.rx*.6,.18,E.rz*.55,scene);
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
/* ==================== Bausteine des Zahlen- und Buchstabenlands (Kürzel ll) ==================== */
/* ---------- Buchstaben und Ziffern als Körper: Strichzüge in einem Feld von Höhe 1 (y nach oben), daraus ein Band mit Tiefe 1 ---------- */
const LL_B=(cx,cy,rx,ry,a0,a1)=>{const n=Math.max(3,Math.ceil(Math.abs(a1-a0)/30)),r=[];for(let i=0;i<=n;i++){const a=(a0+(a1-a0)*i/n)*Math.PI/180;r.push([cx+Math.cos(a)*rx,cy+Math.sin(a)*ry])}return r};
const LL_PUNKT=(x,y)=>[[x,y-.07],[x,y+.07]];
const LL_Z=(function(){const B=LL_B,P=LL_PUNKT,Z={
A:[.72,[[.08,.08],[.36,.92],[.64,.08]],[[.2,.36],[.52,.36]]],
B:[.7,[[.1,.08],[.1,.92],[.34,.92]].concat(B(.34,.72,.2,.2,90,-90),[[.12,.52]]),[[.12,.52],[.38,.52]].concat(B(.38,.3,.23,.22,90,-90),[[.1,.08]])],
C:[.74,B(.41,.5,.33,.42,48,312)],
D:[.74,[[.1,.08],[.1,.92],[.3,.92]].concat(B(.3,.5,.35,.42,90,-90),[[.1,.08]])],
E:[.62,[[.56,.92],[.1,.92],[.1,.08],[.56,.08]],[[.1,.52],[.48,.52]]],
F:[.6,[[.56,.92],[.1,.92],[.1,.06]],[[.1,.5],[.46,.5]]],
G:[.78,B(.41,.5,.33,.42,48,340).concat([[.72,.46],[.46,.46]])],
H:[.72,[[.1,.06],[.1,.94]],[[.62,.06],[.62,.94]],[[.1,.5],[.62,.5]]],
I:[.24,[[.12,.06],[.12,.94]]],
J:[.5,[[.4,.94],[.4,.3]].concat(B(.23,.28,.17,.2,0,-160))],
K:[.7,[[.1,.06],[.1,.94]],[[.6,.94],[.14,.45],[.62,.06]]],
L:[.56,[[.1,.94],[.1,.08],[.52,.08]]],
M:[.86,[[.1,.06],[.1,.9],[.43,.36],[.76,.9],[.76,.06]]],
N:[.74,[[.1,.06],[.1,.9],[.64,.1],[.64,.94]]],
O:[.82,B(.41,.5,.33,.42,0,360)],
P:[.66,[[.1,.06],[.1,.92],[.34,.92]].concat(B(.34,.68,.23,.24,90,-90),[[.12,.44]])],
Q:[.82,B(.41,.5,.33,.42,0,360),[[.46,.28],[.72,.02]]],
R:[.7,[[.1,.06],[.1,.92],[.34,.92]].concat(B(.34,.7,.22,.22,90,-90),[[.12,.48]]),[[.3,.46],[.6,.06]]],
S:[.66,B(.33,.71,.23,.21,35,270).concat(B(.33,.29,.24,.21,90,-145))],
T:[.68,[[.06,.92],[.62,.92]],[[.34,.9],[.34,.06]]],
U:[.72,[[.1,.94],[.1,.34]].concat(B(.36,.34,.26,.26,180,360),[[.62,.94]])],
V:[.72,[[.07,.94],[.36,.08],[.65,.94]]],
W:[1,[[.07,.94],[.28,.08],[.5,.72],[.72,.08],[.93,.94]]],
X:[.7,[[.08,.06],[.62,.94]],[[.08,.94],[.62,.06]]],
Y:[.7,[[.07,.94],[.35,.48],[.63,.94]],[[.35,.48],[.35,.06]]],
Z:[.66,[[.08,.92],[.58,.92],[.08,.08],[.6,.08]]],
a:[.56,B(.27,.28,.19,.2,0,360),[[.47,.52],[.47,.06]]],
b:[.56,[[.1,.94],[.1,.06]],B(.29,.28,.19,.2,0,360)],
c:[.52,B(.29,.28,.2,.2,50,310)],
d:[.56,B(.27,.28,.19,.2,0,360),[[.47,.94],[.47,.06]]],
e:[.56,[[.1,.29],[.47,.29]].concat(B(.28,.28,.19,.2,10,310))],
f:[.44,[[.2,.06],[.2,.74]].concat(B(.33,.74,.13,.16,180,70)),[[.06,.5],[.38,.5]]],
g:[.56,B(.27,.28,.19,.2,0,360),[[.47,.52],[.47,-.04]].concat(B(.28,-.04,.19,.16,0,-150))],
h:[.54,[[.1,.94],[.1,.06]],[[.1,.3]].concat(B(.27,.3,.17,.18,180,0),[[.44,.06]])],
i:[.22,[[.11,.06],[.11,.52]],P(.11,.76)],
j:[.28,[[.18,.52],[.18,-.04]].concat(B(.06,-.04,.12,.14,0,-110)),P(.18,.76)],
k:[.52,[[.1,.94],[.1,.06]],[[.44,.5],[.14,.26],[.46,.06]]],
l:[.22,[[.11,.94],[.11,.06]]],
m:[.82,[[.1,.52],[.1,.06]],[[.1,.32]].concat(B(.25,.32,.15,.16,180,0),[[.4,.06]]),[[.4,.32]].concat(B(.55,.32,.15,.16,180,0),[[.7,.06]])],
n:[.54,[[.1,.52],[.1,.06]],[[.1,.3]].concat(B(.27,.3,.17,.18,180,0),[[.44,.06]])],
o:[.56,B(.28,.28,.19,.2,0,360)],
p:[.56,[[.1,.52],[.1,-.2]],B(.29,.28,.19,.2,0,360)],
q:[.56,B(.27,.28,.19,.2,0,360),[[.47,.52],[.47,-.2]]],
r:[.4,[[.1,.52],[.1,.06]],[[.1,.3]].concat(B(.26,.32,.16,.16,180,70))],
s:[.48,B(.24,.39,.15,.11,35,270).concat(B(.24,.17,.16,.11,90,-145))],
t:[.4,[[.18,.78],[.18,.06]],[[.05,.5],[.35,.5]]],
u:[.54,[[.1,.52],[.1,.26]].concat(B(.27,.26,.17,.18,180,360),[[.44,.52]]),[[.44,.5],[.44,.06]]],
v:[.5,[[.06,.52],[.25,.08],[.44,.52]]],
w:[.74,[[.06,.52],[.21,.08],[.37,.44],[.53,.08],[.68,.52]]],
x:[.5,[[.07,.06],[.43,.52]],[[.07,.52],[.43,.06]]],
y:[.5,[[.06,.52],[.25,.1]],[[.44,.52],[.16,-.16]]],
z:[.5,[[.07,.5],[.42,.5],[.07,.08],[.44,.08]]],
0:[.66,B(.33,.5,.25,.42,0,360)],
1:[.46,[[.06,.68],[.32,.92],[.32,.06]]],
2:[.66,B(.32,.69,.23,.23,165,-35).concat([[.08,.08],[.6,.08]])],
3:[.64,B(.3,.71,.2,.21,150,-90).concat(B(.3,.29,.25,.21,90,-150))],
4:[.7,[[.44,.06],[.44,.92],[.07,.3],[.64,.3]]],
5:[.64,[[.54,.92],[.16,.92],[.12,.54]].concat(B(.31,.32,.25,.25,110,-150))],
6:[.66,[[.5,.92]].concat(B(.42,.38,.32,.42,125,180),B(.33,.3,.23,.22,180,540))],
7:[.62,[[.07,.92],[.56,.92],[.24,.06]],[[.2,.48],[.52,.48]]],
8:[.64,B(.32,.71,.19,.2,0,360),B(.32,.29,.23,.22,0,360)],
9:[.66,B(.33,.69,.23,.23,0,360),[[.56,.69],[.52,.36],[.36,.07]]],
'+':[.6,[[.06,.45],[.54,.45]],[[.3,.21],[.3,.69]]],'-':[.6,[[.06,.45],[.54,.45]]],'=':[.6,[[.06,.58],[.54,.58]],[[.06,.32],[.54,.32]]],
'?':[.58,B(.28,.7,.21,.21,170,-60).concat([[.28,.42],[.28,.28]]),P(.28,.1)],'!':[.24,[[.12,.94],[.12,.3]],P(.12,.1)],'.':[.24,P(.12,.1)],',':[.24,[[.15,.16],[.07,-.06]]]};
  Z['Ä']=[.72].concat(Z.A.slice(1),[P(.14,1.04),P(.58,1.04)]);Z['Ö']=[.82].concat(Z.O.slice(1),[P(.24,1.1),P(.58,1.1)]);Z['Ü']=[.72].concat(Z.U.slice(1),[P(.22,1.1),P(.5,1.1)]);
  Z['ä']=[.56].concat(Z.a.slice(1),[P(.16,.72),P(.4,.72)]);Z['ö']=[.56].concat(Z.o.slice(1),[P(.16,.72),P(.4,.72)]);Z['ü']=[.54].concat(Z.u.slice(1),[P(.15,.72),P(.39,.72)]);
  Z['ß']=[.56,[[.1,.06],[.1,.72]].concat(B(.26,.74,.16,.18,180,-70),[[.3,.54]],B(.28,.3,.2,.22,80,-110))];return Z})();
const LL_GEO={};
/* Geometrie eines Zeichens: Breite mittig um x = 0, unten y = 0, Höhe 1, Tiefe 1 (Vorderseite +z); b = halbe Strichbreite */
function llGeo(ch,b){b=b||.085;const key=ch+'|'+b;if(LL_GEO[key])return LL_GEO[key];const D=LL_Z[ch]||LL_Z['?'],mx=D[0]/2,P=[],N=[];
  const quad=(a,c,d,e,n)=>{const ux=c[0]-a[0],uy=c[1]-a[1],uz=c[2]-a[2],vx=d[0]-a[0],vy=d[1]-a[1],vz=d[2]-a[2],k=(uy*vz-uz*vy)*n[0]+(uz*vx-ux*vz)*n[1]+(ux*vy-uy*vx)*n[2];(k>0?[a,c,d,a,d,e]:[a,d,c,a,e,d]).forEach(q=>{P.push(q[0],q[1],q[2]);N.push(n[0],n[1],n[2])})};
  D.slice(1).forEach((L,li)=>{const n=L.length,zu=n>3&&Math.hypot(L[0][0]-L[n-1][0],L[0][1]-L[n-1][1])<.001,q=[];
    const ri=(a,c)=>{const l=Math.hypot(c[0]-a[0],c[1]-a[1])||1;return[(c[0]-a[0])/l,(c[1]-a[1])/l]};const M=[];L.forEach(p=>{if(!M.length||Math.hypot(p[0]-M[M.length-1][0],p[1]-M[M.length-1][1])>.004)M.push(p)});const m=M.length;
    for(let i=0;i<m;i++){const d0=i?ri(M[i-1],M[i]):zu?ri(M[m-2],M[m-1]):ri(M[0],M[1]),d1=i<m-1?ri(M[i],M[i+1]):zu?ri(M[0],M[1]):d0;let nx=-(d0[1]+d1[1]),ny=d0[0]+d1[0];const l=Math.hypot(nx,ny)||1;nx/=l;ny/=l;const c=Math.max(.45,nx*-d1[1]+ny*d1[0]),f=b/c;q.push([M[i][0]-mx+nx*f,M[i][1]+ny*f,M[i][0]-mx-nx*f,M[i][1]-ny*f])}
    const t=.5-li*.012;
    for(let i=0;i<m-1;i++){const a=q[i],c=q[i+1],d=ri(M[i],M[i+1]),no=[-d[1],d[0],0];
      quad([a[2],a[3],t],[c[2],c[3],t],[c[0],c[1],t],[a[0],a[1],t],[0,0,1]);quad([a[2],a[3],-t],[c[2],c[3],-t],[c[0],c[1],-t],[a[0],a[1],-t],[0,0,-1]);
      quad([a[0],a[1],t],[c[0],c[1],t],[c[0],c[1],-t],[a[0],a[1],-t],no);quad([a[2],a[3],t],[c[2],c[3],t],[c[2],c[3],-t],[a[2],a[3],-t],[-no[0],-no[1],0])}
    if(!zu)[[q[0],ri(M[1],M[0])],[q[m-1],ri(M[m-2],M[m-1])]].forEach(e=>{const a=e[0];quad([a[0],a[1],t],[a[2],a[3],t],[a[2],a[3],-t],[a[0],a[1],-t],[e[1][0],e[1][1],0])})});
  const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(new Float32Array(P),3));G.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(N),3));G.computeBoundingSphere();G.userData.zeichen=1;return LL_GEO[key]=G}
/* Breite eines Zeichens bei Höhe 1 */
const llBreite=ch=>(LL_Z[ch]||LL_Z['?'])[0];
/* Zeichen als Körper: steht mit der Unterkante auf y, Höhe h, Tiefe t, schaut nach +z (rot dreht um die Hochachse) */
function llZeichen(par,ch,x,y,z,h,t,col,rot,b){const m=new THREE.Mesh(llGeo(ch,b),mat(col));m.position.set(x,y,z);m.scale.set(h,h,t);m.rotation.y=rot||0;m.castShadow=h>1.2;(par||scene).add(m);return m}
/* Zeichen flach auf dem Boden (Kreide, Beet, Einlegearbeit); Oberkante zeigt nach -z */
function llFlach(par,ch,x,y,z,h,col,rot,b){const g=grp(x,y,z,par);g.rotation.y=rot||0;const m=new THREE.Mesh(llGeo(ch,b),mat(col));m.scale.set(h,h,.04);m.rotation.x=-Math.PI/2;m.position.z=h/2;m.receiveShadow=true;g.add(m);return g}
/* Wort oder Zahl als Reihe von Zeichen, mittig um x; nur vor eine Wand oder Tafel setzen (von hinten spiegelverkehrt); col: Farbe oder Liste je Zeichen */
function llWort(par,wort,x,y,z,h,t,col,rot,b){const g=grp(x,y,z,par);g.rotation.y=rot||0;const Z=wort.split(''),w=Z.map(c=>c===' '?.4:llBreite(c)+.02),ges=w.reduce((p,q)=>p+q,0);let u=-ges/2;Z.forEach((c,i)=>{if(c!==' ')llZeichen(g,c,(u+w[i]/2)*h,0,0,h,t,Array.isArray(col)?col[i%col.length]:col,0,b).castShadow=false;u+=w[i]});return g}
/* Zeichenkarte: Tafel mit dem Zeichen auf beiden Seiten richtig herum; für alles, was man auch von hinten sieht */
function llKarte(par,ch,x,y,z,h,col,rot,hell){const g=grp(x,y,z,par);g.rotation.y=rot||0;const w=h*.86;box(w,h,h*.1,col,0,h/2,0,g,true);box(w*.88,h*.9,h*.12,hell||0xfdf8e8,0,h/2,0,g);[0,Math.PI].forEach(a=>{const q=grp(0,0,0,g);q.rotation.y=a;llZeichen(q,ch,0,h*.14,h*.075,h*.72,h*.05,col,0).castShadow=false});return g}
/* Buchstaben, die von vorn und hinten gleich aussehen: nur diese stehen frei in der Landschaft */
const LL_SPIEGEL='AHIMOTUVWXY';
const LLF=[0xe0453a,0xf2902a,0xf7cc2e,0x3fae55,0x2f8fd8,0x7a55c8,0xec6aa8,0x20a8a0];
const LL_ABC='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
/* Dreiecke als Papier (beidseitig sichtbar): Liste von Dreiecken aus je drei Punkten */
function llPapier(par,key,tri,col){let G=LL_GEO['p'+key];if(!G){const P=[],N=[];tri.forEach(t=>{const a=t[0],b=t[1],c=t[2],u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[c[0]-a[0],c[1]-a[1],c[2]-a[2]];let n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const l=Math.hypot(n[0],n[1],n[2])||1;n=n.map(q=>q/l);[a,b,c].forEach(p=>{P.push(p[0],p[1],p[2]);N.push(n[0],n[1],n[2])});[a,c,b].forEach(p=>{P.push(p[0],p[1],p[2]);N.push(-n[0],-n[1],-n[2])})});
    G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(new Float32Array(P),3));G.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(N),3));LL_GEO['p'+key]=G}const m=new THREE.Mesh(G,mat(col));(par||scene).add(m);return m}
/* gefaltetes Papierschiff (Bug bei +x), etwa 4 lang */
function llPapierschiff(par,s,col){const g=grp(0,0,0,par);g.scale.setScalar(s||1);const A=[-2.2,1.3,0],B=[2.2,1.3,0],U=[-1.1,0,0],V=[1.1,0,0],L=[0,.75,.85],R=[0,.75,-.85];
  llPapier(g,'schiff',[[A,U,L],[U,V,L],[V,B,L],[A,R,U],[U,R,V],[V,R,B]],col||0xfafaf4);llPapier(g,'segel',[[[-1,.6,0],[1,.6,0],[0,2.5,.02]]],dk(col||0xf4f4ee,.94));box(.02,.02,.02,0xffffff,0,.5,0,g);return g}
/* Papierflieger (Spitze bei +x) */
function llFlieger(par,s,col){const g=grp(0,0,0,par);g.scale.setScalar(s||1);const S=[1.4,0,0],H=[-1,0,0];llPapier(g,'flieger',[[S,H,[-1,.16,.9]],[S,H,[-1,.16,-.9]],[S,H,[-.9,-.45,0]]],col||0xfafaf4);return g}
/* Papierflieger kreist über (cx,cz) */
function llFliegt(cx,cz,r,y,ph,v,s,col){const g=llFlieger(scene,s,col);bewegt(g,t=>{const a=t*v+ph;g.position.set(cx+Math.cos(a)*r,y+Math.sin(a*2.3)*1.1,cz+Math.sin(a)*r*.8);g.rotation.set(0,-a-Math.PI/2,Math.cos(a*2.3)*.18)});return g}
let LL_SECHS=null;const llSechs=()=>LL_SECHS||(LL_SECHS=new THREE.CylinderGeometry(1,1,1,6));
/* Riesen-Buntstift, steht mit der Spitze nach oben; h Gesamthöhe, r Dicke; o.liegt: liegt am Boden (Spitze nach +x), o.kopf: Radiergummi am Ende */
function llStift(par,x,z,h,r,col,o){o=o||{};const g=grp(x,o.y||0,z,par),k=grp(0,0,0,g),sp=r*2.6,hs=h-sp;const s=new THREE.Mesh(llSechs(),mat(col));s.position.y=hs/2;s.scale.set(r,hs,r);s.castShadow=true;k.add(s);
  const st=new THREE.Mesh(llSechs(),mat(dk(col,.86)));st.position.y=hs*.5;st.scale.set(r*1.012,hs*.99,r*.62);k.add(st);cone(r*.97,sp*.98,0xe8c48e,0,hs+sp*.49,0,k,true);cone(r*.42,sp*.42,col,0,h-sp*.2,0,k);
  if(o.kopf){cyl(r*1.04,r*.8,0xc4c8cc,0,r*1.1,0,k);cyl(r*1,r*.8,0xf08a98,0,r*.4,0,k)}else cyl(r*1.03,.2,dk(col,.7),0,.1,0,k);
  if(o.liegt){k.rotation.z=-Math.PI/2;k.position.y=r*.9;k.position.x=-h/2}if(o.rot)g.rotation.y=o.rot;if(o.neig)k.rotation.z=o.neig;return g}
/* Buntstift mit Hindernis (Welt) */
function llStiftW(x,z,h,r,col,o){const g=llStift(scene,x,z,h,r,col,o);kreis(x,z,r+.15);return g}
/* liegendes geschlossenes Buch: w breit (x), d tief (z, Rücken bei -z), h dick */
function llBuch(par,x,y,z,w,d,h,col,rot){const g=grp(x,y,z,par);g.rotation.y=rot||0;const e=Math.min(.14,h*.16);box(w,e,d,col,0,e/2,0,g,true);box(w,e,d,col,0,h-e/2,0,g,true);box(w-.24,h-e*2,d-.2,0xfaf6e8,0,h/2,0,g);box(w,h,e*1.3,dk(col,.85),0,h/2,-d/2+e*.6,g,true);
  for(let i=1;i<4;i++)box(w-.22,.02,d-.18,0xd8d0b8,0,e+(h-e*2)*i/4,0,g);box(w*.5,e*.5,d*.4,dk(col,1.25),0,h-.02,0,g);return g}
/* Bücherstapel, gibt die Höhe zurück */
function llStapel(par,x,z,n,s,k){let y=0;k=k||0;for(let i=0;i<n;i++){const h=(.5+((i*7+k)%3)*.14)*s;llBuch(par,x+((i*5+k)%3-1)*.08*s,y,z+((i*3+k)%3-1)*.08*s,(2.6-i*.14)*s,(1.9-i*.08)*s,h,LLF[(i*3+k)%8],((i*11+k)%7-3)*.09);y+=h}return y}
/* stehendes Buch (Rücken zeigt nach +z, wie im Regal) */
function llRuecken(par,x,z,w,h,d,col,k){const g=grp(x,0,z,par);box(w,h,d,col,0,h/2,0,g,true);box(w-.14,.2,d-.3,0xfaf6e8,0,h+.02,-.05,g);const c=[0xf2c230,0xfaf6e8,dk(col,.7)][(k||0)%3];[.14,.2,.82,.88].forEach(f=>box(w+.04,h*.025,d+.04,c,0,h*f,0,g));return g}
/* Spielwürfel mit Augen; oben/vorn/rechts */
const LL_AUGEN={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]};
function llWuerfel(par,x,y,z,s,oben,col,rot,augf){const g=grp(x,y,z,par);g.rotation.y=rot||0;box(s,s,s,col||0xfaf8f0,0,s/2,0,g,true);const o=oben||6,v=o===6||o===1?3:o===3||o===4?1:6,r=o===2||o===5?1:o===6||o===1?2:5,q=s*.26,d=s*.09,c=augf||0x2a2a2e,fl=(n,f)=>LL_AUGEN[n].forEach(a=>f(a[0]*q,a[1]*q));
  fl(o,(a,b)=>cyl(d,.05,c,a,s+.01,b,g));fl(v,(a,b)=>{cyl(d,.05,c,a,s/2+b,s/2+.01,g).rotation.x=Math.PI/2});fl(7-v,(a,b)=>{cyl(d,.05,c,a,s/2+b,-s/2-.01,g).rotation.x=Math.PI/2});fl(r,(a,b)=>{cyl(d,.05,c,s/2+.01,s/2+b,a,g).rotation.z=Math.PI/2});fl(7-r,(a,b)=>{cyl(d,.05,c,-s/2-.01,s/2+b,a,g).rotation.z=Math.PI/2});return g}
/* Holzklotz mit Zeichen auf vier Seiten und oben */
function llKlotz(par,x,y,z,s,ch,col,rot,hell){const g=grp(x,y,z,par);g.rotation.y=rot||0;box(s,s,s,hell||0xf2dcae,0,s/2,0,g,true);const r=s*.5,q=s*.06;[[0,r],[Math.PI/2,r],[Math.PI,r],[-Math.PI/2,r]].forEach(a=>{const w=grp(0,0,0,g);w.rotation.y=a[0];[[0,s-q/2,s,q],[0,q/2,s,q],[-s/2+q/2,s/2,q,s],[s/2-q/2,s/2,q,s]].forEach(b=>box(b[2],b[3],.05,col,b[0],b[1],r+.01,w));const m=llZeichen(w,ch,0,s*.2,r+.02,s*.6,.08,col,0);m.castShadow=false});return g}
/* Riesen-Radiergummi (blau-rosa), Riesen-Anspitzer, Spitzerlocke */
function llGummi(par,x,z,s,rot,y){const g=grp(x,y||0,z,par);g.rotation.y=rot||0;box(1.5*s,.7*s,1.1*s,0xf08a98,-.8*s,.35*s,0,g,true);box(1.3*s,.72*s,1.12*s,0x3a78c8,.55*s,.36*s,0,g,true);box(.12*s,.74*s,1.14*s,0xfaf8f0,-.06*s,.36*s,0,g);return g}
function llLocke(par,x,z,s,col,rot){const g=grp(x,.05,z,par);g.rotation.y=rot||0;for(let i=0;i<7;i++){const a=i*.62,b=box(.5*s,.05,.62*s,i%2?0xe8c48e:0xdcb47a,Math.cos(a)*.6*s,.12+i*.05*s,Math.sin(a)*.6*s,g);b.rotation.set(0,-a,.5);box(.1*s,.06,.62*s,col,Math.cos(a)*.86*s,.02+i*.05*s,Math.sin(a)*.86*s,g).rotation.set(0,-a,.5)}return g}
/* Lineal als Bank: gelbes Riesen-Lineal mit Strichen auf zwei Radiergummis; Sitzhöhe .67 */
function llLinealbank(par,x,z,rot,len){len=len||4.4;const g=grp(x,0,z,par);g.rotation.y=rot||0;box(len,.14,.8,0xf7cc2e,0,.6,0,g,true);for(let i=0;i<=len*5-2;i++)box(.04,.02,i%5?.18:.36,0x3a3a40,-len/2+.2+i*.2,.68,.4-(i%5?.1:.19),g);[-1,1].forEach(s=>llGummi(g,s*len*.32,0,.62,Math.PI/2,0));return g}
/* Wimpelstange mit buntem Dreieckswimpel (Weltkoordinaten) */
function llWimpel(x,z,col,h,par){h=h||4;const g=grp(x,0,z,par);llStift(g,0,0,h,.13,col);const w=grp(0,h-.9,0,g);llPapier(w,'wimpel',[[[0,.45,0],[0,-.45,0],[1.5,0,0]]],col);bewegt(w,t=>{w.rotation.y=Math.sin(t*1.8+x*.3)*.5});if(!par)kreis(x,z,.3);return g}
/* Laterne aus Buntstift mit heller Kugel */
function llLaterne(x,z,col){const g=grp(x,0,z);llStift(g,0,0,3.4,.16,col);box(1,.08,.08,0x3a3a40,.4,2.6,0,g);const l=new THREE.Mesh(gSph,new THREE.MeshBasicMaterial({color:0xfff0b8}));l.position.set(.85,2.3,0);l.scale.setScalar(.28);g.add(l);kreis(x,z,.35)}
/* Windrädchen aus Papier, dreht sich */
function llWindrad(par,x,z,h,k){const g=grp(x,0,z,par);cyl(.06,h,0xe8d8b0,0,h/2,0,g);const r=grp(0,h,.14,g);for(let i=0;i<4;i++){const f=grp(0,0,0,r);f.rotation.z=i*Math.PI/2;llPapier(f,'windrad',[[[0,0,0],[.95,.1,0],[.5,.7,.2]]],LLF[(k+i*2)%8])}sph(.1,0xfaf8f0,0,0,.1,r);bewegt(r,t=>{r.rotation.z=-t*(1.2+k%3*.5)});return g}
/* Baum in geometrischer Form (Zahlenseite): 0 Kugel, 1 Würfel, 2 Kegel, 3 drei Kugeln */
function llFormbaum(x,z,art,s){s=s||1;const c=[0x3f9a4a,0x2f8a4a,0x56a846,0x3a8a5a][Math.floor(nr()*4)];inst('cyl',x,1.2*s,z,.22*s,2.4*s,.22*s,0x7a5230);if(art===0)inst('sphT',x,3.9*s,z,1.9*s,1.9*s,1.9*s,c);else if(art===1)inst('box',x,3.7*s,z,2.9*s,2.9*s,2.9*s,c,nr()*1.5);else if(art===2)inst('con',x,4.2*s,z,1.9*s,5.2*s,1.9*s,c);else{inst('sphT',x,3*s,z,1.6*s,1.4*s,1.6*s,c);inst('sphT',x,4.9*s,z,1.15*s,1*s,1.15*s,c);inst('sph',x,6.2*s,z,.7*s,.65*s,.7*s,c)}if(KREISE)kreis(x,z,.5*s)}
/* Blumenbeet in Form eines Zeichens (instanziert), Oberkante nach -z vor der Drehung rot; h Höhe des Zeichens */
function llBeet(x,z,ch,h,rot,k,erde){const D=LL_Z[ch],c=Math.cos(rot||0),s=Math.sin(rot||0),P=(a,b)=>[x+a*c+b*s,z-a*s+b*c];if(erde!==false){const e=llFlach(scene,ch,x,.05,z,h,0x8a5f3c,rot,.15);}
  D.slice(1).forEach(L=>{const q=spl(L.map(p=>[(p[0]-D[0]/2)*h,(.5-p[1])*h]),.62);q.forEach((p,i)=>{[-1,1].forEach(v=>{const w=P(p[0]+v*.22,p[1]+(i%2?.2:-.2));inst('cyl',w[0],.2,w[1],.03,.4,.03,0x3f9a46);inst('blm',w[0],.44,w[1],.2,.15,.2,LLF[(k+(i%5===0?2:0))%8])})})})}
/* ---------- Helfer aus der Deutschland-Welt ---------- */
const BW_GEO={};
function bwGeo(k,fn){return BW_GEO[k]||(BW_GEO[k]=fn())}
function bwRund(par,r,h,col,x,y,z,cast,rz){const g=bwGeo('rund',()=>new THREE.CylinderGeometry(1,1,1,22));return mesh(g,col,x,y,z,r,h,rz||r,par,cast)}
function deRand(R,n,r0,r1,ohne){for(let i=0;i<n;i++){const a=i/n*6.283+i*.37,q=r0+(r1-r0)*((i*7)%10)/10,x=Math.cos(a)*q,z=Math.sin(a)*q;if(ohne&&ohne(x,z))continue;if(Math.abs(x)<3&&z>0)continue;const p=R.P(x,z);if(imSee(p[0],p[1],.6))continue;
  if(i%3===0){R.i('blm',x,.38,z,.13,.1,.13,BLF[i%6]);R.i('cyl',x,.19,z,.03,.38,.03,0x3f9a46)}else if(i%3===1)R.i('con',x,.3,z,.09,.6,.09,0x4aa040);else R.i('sph',x,.14,z,.28,.18,.24,0x9aa0a6,i)}}
function dePflaster(R,cx,cz,w,d,col,st){box(w,.06,d,col||0xa8a098,cx,.04,cz,R.g);for(let i=0;i<Math.floor(w/1.2);i++)for(let j=0;j<Math.floor(d/1.6);j++)if((i+j)%3===0)R.i('box',cx-w/2+.6+i*1.2,.075,cz-d/2+.8+j*1.6,.9,.03,.6,st||0x8a8478)}
function deStuhl(par,x,z,rot,col){const g=grp(x,0,z,par);g.rotation.y=rot||0;box(.72,.08,.7,col,0,.63,0,g);box(.72,.7,.07,col,0,1.05,-.36,g);[[-.3,-.3],[.3,-.3],[-.3,.3],[.3,.3]].forEach(p=>box(.07,.6,.07,col,p[0],.3,p[1],g));return g}
function deStab(par,a,b,r,col){const v=new THREE.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]),L=v.length(),c=cyl(r,L,col,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,par);c.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),v.normalize());return c}
function deDach(par,x,y0,z,w,d,h,col,wand){const g=grp(x,y0,z,par),a=Math.atan2(h,d/2),l=Math.hypot(h,d/2)+.35;[-1,1].forEach(s=>{const r=box(w+.6,.22,l,col,0,h/2-.05,s*d/4,g,true);r.rotation.x=s*a});mesh(bwGeo('deGiebel',()=>{const s=new THREE.Shape();s.moveTo(-.5,0);s.lineTo(.5,0);s.lineTo(0,1);const e=new THREE.ExtrudeGeometry(s,{depth:1,bevelEnabled:false});e.translate(0,0,-.5);e.rotateY(Math.PI/2);return e}),wand,0,-.03,0,w-.06,h,d-.02,g);box(w+.65,.2,.4,col,0,h+.02,0,g);return g}
function deHinten(par,x,z){const q=grp(x,0,z,par);q.rotation.y=Math.PI;return q}
function deFenster(par,x,y,z,w,h,rahmenF,glasF){box(w+.22,h+.2,.1,rahmenF||0xf6f2ea,x,y,z,par);box(w,h,.14,glasF||0x4a6478,x,y,z+.02,par);const c=cyl(w/2,.14,glasF||0x4a6478,x,y+h/2,z+.02,par);c.rotation.x=Math.PI/2}
/* ==================== Bausteine der Forscher- und Technikwelt (Kürzel fo) ==================== */
const FOF={messing:0xd8a83a,kupfer:0xc8713a,stahl:0x9aa8b4,dunkel:0x4a5664,hell:0xe8eef2,blau:0x2f7fc8,rot:0xd8402f,gelb:0xf7c52e,gruen:0x3fae6a,lila:0x7a5ac8,orange:0xf28a2a,tuerkis:0x1fa8a0,holz:0xb8824a,beton:0xc8ccd0,glasblau:0xa8dcf0};
const FOB=[0xd8402f,0xf28a2a,0xf7c52e,0x3fae6a,0x2f7fc8,0x7a5ac8,0x1fa8a0,0xec6aa8];
/* leuchtende Farbe (immer gleich hell); je Farbe ein gemeinsames Material */
const FO_LICHT={};function foLicht(col){return FO_LICHT[col]||(FO_LICHT[col]=new THREE.MeshBasicMaterial({color:col}))}
function foLeucht(par,geo,col,x,y,z,sx,sy,sz){const m=new THREE.Mesh(geo,foLicht(col));m.position.set(x,y,z);m.scale.set(sx,sy==null?sx:sy,sz==null?sx:sz);(par||scene).add(m);return m}
/* durchsichtiges Glas in beliebiger Form (jedes Teil kostet einen Zeichenaufruf: sparsam) */
function foGlas(par,geo,x,y,z,sx,sy,sz){glas(.01,.01,.01,0,-5,0,new THREE.Group());const m=new THREE.Mesh(geo,GLAS);m.position.set(x,y,z);m.scale.set(sx,sy,sz);(par||scene).add(m);return m}
/* Stange oder Seil zwischen zwei Punkten; Rohr durch mehrere Punkte mit runden Ecken */
function foRohr(par,pts,r,col){for(let i=0;i<pts.length-1;i++)deStab(par,pts[i],pts[i+1],r,col).castShadow=r>.14;for(let i=1;i<pts.length-1;i++)sph(r*1.12,col,pts[i][0],pts[i][1],pts[i][2],par)}
/* Zahnrad: Teilkreis-Radius 1, n Zähne, Tiefe 1, Achse z; ein Zahn zeigt bei Drehung 0 nach +x */
const FO_GEO={};
function foRadGeo(n){if(FO_GEO['r'+n])return FO_GEO['r'+n];const s=new THREE.Shape(),m=2/n,a=1+m*.85,f=1-m*1.05,T=6.28318/n;for(let i=0;i<n;i++)[[-.34,f],[-.17,a],[.17,a],[.34,f]].forEach((p,j)=>{const w=(i+p[0])*T,x=Math.cos(w)*p[1],y=Math.sin(w)*p[1];if(i||j)s.lineTo(x,y);else s.moveTo(x,y)});
  if(n>=12)for(let k=0;k<5;k++){const w=k*1.2566+.4,h=new THREE.Path();for(let j=0;j<6;j++){const b=-j*1.0472;h[j?'lineTo':'moveTo'](Math.cos(w)*.56+Math.cos(b)*.2,Math.sin(w)*.56+Math.sin(b)*.2)}s.holes.push(h)}
  const g=new THREE.ExtrudeGeometry(s,{depth:1,bevelEnabled:false});g.translate(0,0,-.5);return FO_GEO['r'+n]=g}
/* Zahnrad an Stelle x,y,z (Mitte), Radius r, n Zähne, Dicke d; steht aufrecht (Achse z); o.flach: liegt (Achse y). Gibt die Dreh-Gruppe zurück (rotation.z drehen) */
function foRad(par,x,y,z,r,n,d,col,o){o=o||{};const g=grp(x,y,z,par);if(o.flach)g.rotation.x=-Math.PI/2;if(o.rot)g.rotation.y=o.rot;const k=grp(0,0,0,g);const m=new THREE.Mesh(foRadGeo(n),mat(col));m.scale.set(r,r,d);m.castShadow=true;k.add(m);const c=cyl(r*.26,d*1.5,o.nabe||FOF.dunkel,0,0,0,k);c.rotation.x=Math.PI/2;const c2=cyl(r*.12,d*1.7,FOF.gelb,0,0,0,k);c2.rotation.x=Math.PI/2;k.userData.traeger=g;return k}
/* Getriebe: Liste [x,y,r,n,Farbe,Vorgänger]; alle Räder greifen richtig ineinander und drehen sich passend (Vorgänger = Nummer des Rads, das antreibt; beim ersten -1).
   Wichtig: Abstand der Mitten = r1+r2 und gleiche Zahngröße, also r/n bei allen Rädern gleich. tempo = Drehung des ersten Rads; wie() liefert wahlweise den Winkel des ersten Rads */
function foGetriebe(par,L,d,tempo,o){o=o||{};const W=[],F=[],K=L.map((q,i)=>{const k=foRad(par,q[0],q[1],0,q[2],q[3],d,q[4],o);if(q[5]<0){W[i]=0;F[i]=1}else{const v=L[q[5]],th=Math.atan2(q[1]-v[1],q[0]-v[0]);W[i]=th+Math.PI-Math.PI/q[3]+(th-W[q[5]])*v[3]/q[3];F[i]=-F[q[5]]*v[3]/q[3]}k.rotation.z=W[i];return k});
  if(tempo||o.wie)K.forEach((k,i)=>bewegt(k,t=>{k.rotation.z=W[i]+F[i]*(o.wie?o.wie(t):t*tempo)}));return K}
/* Glühbirne: Fassung unten auf y, Größe s (Höhe etwa 3 s); an = leuchtet */
function foBirne(par,x,y,z,s,an){const g=grp(x,y,z,par);g.scale.setScalar(s);cyl(.42,.18,FOF.dunkel,0,.09,0,g);for(let i=0;i<3;i++)cyl(.52,.17,i%2?0xb8c0c8:0xd8dee4,0,.28+i*.2,0,g,true);cyl(.6,.5,an?0xf7d84a:0xd8ecf4,0,1.05,0,g);if(an){foLeucht(g,gSph,0xfff0a0,0,1.95,0,1.02);}else{sph(1.02,0xd8ecf4,0,1.95,0,g).castShadow=true;box(.06,.8,.06,0x8a8a90,-.2,1.5,0,g)}return g}
/* Laborgefäße (undurchsichtig, billig): art 0 Erlenmeyerkolben, 1 Reagenzglas, 2 Rundkolben, 3 Becherglas; unten auf y */
function foKolben(par,x,y,z,s,art,col){const g=grp(x,y,z,par),G=0xdcf0f6;g.scale.setScalar(s);if(art===1){cyl(.34,1.9,G,0,1.35,0,g,true);sph(.36,col,0,.42,0,g);cyl(.36,1,col,0,.85,0,g);cyl(.42,.1,0xffffff,0,2.3,0,g)}else if(art===2){sph(.95,col,0,.95,0,g).castShadow=true;sph(.9,G,0,1.12,0,g);cyl(.3,1.1,G,0,2.1,0,g);cyl(.38,.12,0xffffff,0,2.65,0,g)}else if(art===3){cyl(.8,1.1,col,0,.55,0,g,true);cyl(.82,.5,G,0,1.3,0,g);cyl(.88,.08,0xffffff,0,1.56,0,g)}else{mesh(bwGeo('foKegel',()=>new THREE.CylinderGeometry(.58,1,1,12)),col,0,.5,0,1.05,1,1.05,g,true);mesh(bwGeo('foKegel2',()=>new THREE.CylinderGeometry(.42,1,1,12)),G,0,1.32,0,.62,.66,.62,g);cyl(.27,.7,G,0,1.9,0,g);cyl(.36,.12,0xffffff,0,2.28,0,g)}return g}
/* Hufeisenmagnet: rot (Nordpol) und grün (Südpol), Öffnung nach unten, Höhe etwa 3,4 s; y = Unterkante */
function foMagnet(par,x,y,z,s,rot){const g=grp(x,y,z,par);g.rotation.y=rot||0;g.scale.setScalar(s);[-1,1].forEach(q=>{const c=q<0?FOF.rot:0x2f9a4a;box(.62,1.5,.62,c,q*.95,1.15,0,g,true);box(.64,.45,.64,0xd8dee4,q*.95,.22,0,g);const b=new THREE.Mesh(bwGeo('foBogen',()=>new THREE.TorusGeometry(.95,.31,6,8,Math.PI/2)),mat(c));b.position.set(0,1.9,0);if(q<0)b.rotation.y=Math.PI;b.castShadow=true;g.add(b)});return g}
/* Spiralfeder (Achse y), Höhe 1 bei Maßstab 1; scale.y macht sie länger oder kürzer */
function foFeder(par,x,y,z,r,h,col,n){n=n||5;const G=bwGeo('foFeder'+n,()=>{const P=[];for(let i=0;i<=n*10;i++){const a=i/10*6.283;P.push(new THREE.Vector3(Math.cos(a),i/(n*10),Math.sin(a)))}return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P),n*10,.11,4)});const m=new THREE.Mesh(G,mat(col||FOF.stahl));m.position.set(x,y,z);m.scale.set(r,h,r);m.castShadow=true;(par||scene).add(m);return m}
/* Riesenschraube (steht auf dem Kopf der Sechskant) und Mutter */
function foSchraube(par,x,y,z,s,col,o){o=o||{};const g=grp(x,y,z,par);g.scale.setScalar(s);const k=grp(0,0,0,g);const h=new THREE.Mesh(llSechs(),mat(col||FOF.stahl));h.position.y=.35;h.scale.set(1,.7,1);h.castShadow=true;k.add(h);cyl(.5,2.8,dk(col||FOF.stahl,1.12),0,2.1,0,k,true);for(let i=0;i<8;i++){const r=cyl(.6,.12,dk(col||FOF.stahl,.82),0,1.1+i*.3,0,k);r.rotation.z=.1}if(o.liegt){k.rotation.z=-Math.PI/2;k.position.y=.9;k.position.x=-1.7}if(o.rot)g.rotation.y=o.rot;return g}
function foMutter(par,x,y,z,s,col,o){o=o||{};const G=bwGeo('foMutter',()=>{const q=new THREE.Shape();for(let i=0;i<6;i++){const a=i*1.0472;q[i?'lineTo':'moveTo'](Math.cos(a),Math.sin(a))}const h=new THREE.Path();for(let i=0;i<10;i++){const a=-i*.6283;h[i?'lineTo':'moveTo'](Math.cos(a)*.52,Math.sin(a)*.52)}q.holes.push(h);const e=new THREE.ExtrudeGeometry(q,{depth:.7,bevelEnabled:false});e.translate(0,0,-.35);return e});const m=new THREE.Mesh(G,mat(col||FOF.messing));m.position.set(x,y,z);m.scale.setScalar(s);if(o.flach)m.rotation.x=Math.PI/2;else m.rotation.y=o.rot||0;m.castShadow=true;(par||scene).add(m);return m}
/* Molekül aus Kugeln und Stäben: K=[[x,y,z,r,Farbe]], S=[[i,j]] */
function foMolekuel(par,x,y,z,s,K,S){const g=grp(x,y,z,par);g.scale.setScalar(s);K.forEach(k=>{sph(k[3],k[4],k[0],k[1],k[2],g).castShadow=true});S.forEach(q=>deStab(g,K[q[0]],K[q[1]],.11,0xd8dee4));return g}
const FO_MOL=[[[[0,1.2,0,.62,0xd8402f],[-.95,.45,0,.4,0xfafafa],[.95,.45,0,.4,0xfafafa]],[[0,1],[0,2]]],[[[0,1.5,0,.58,0x3a3f48],[0,2.55,0,.34,0xfafafa],[-.95,1.1,.35,.34,0xfafafa],[.85,1.1,.55,.34,0xfafafa],[.1,1.1,-1,.34,0xfafafa]],[[0,1],[0,2],[0,3],[0,4]]],[[[0,.9,0,.56,0x3a3f48],[-1.25,.9,0,.5,0xd8402f],[1.25,.9,0,.5,0xd8402f]],[[0,1],[0,2]]]];
/* kleiner Roboter: Kastenkopf mit Augen, Antenne, Rollen; schaut nach +x; bewegte Arme */
function foRoboter(par,x,y,z,s,col,o){o=o||{};const g=grp(x,y,z,par),w=grp(0,0,0,g);g.scale.setScalar(s||1);col=col||FOF.tuerkis;box(.9,1,1.1,col,0,1.05,0,w,true);box(.06,.5,.7,0xf4f8fa,.46,1.1,0,w);[[.16,-.2,FOF.rot],[.16,0,FOF.gelb],[.16,.2,FOF.gruen]].forEach(p=>sph(.07,p[2],.5,1.05+p[0],p[1],w));foRadGeo(10);const zr=new THREE.Mesh(foRadGeo(10),mat(FOF.messing));zr.scale.set(.17,.17,.06);zr.position.set(.5,.95,0);zr.rotation.y=Math.PI/2;w.add(zr);
  const k=grp(0,1.95,0,w);box(.8,.66,.94,dk(col,1.18),0,0,0,k,true);box(.05,.44,.74,0x22303c,.4,.02,0,k);[-.18,.18].forEach(q=>foLeucht(k,gSph,0x9af4ff,.43,.06,q,.04,.11,.1));box(.03,.05,.3,0x9af4ff,.43,-.13,0,k);cyl(.03,.4,FOF.dunkel,0,.5,0,k);sph(.1,FOF.rot,0,.74,0,k);[-1,1].forEach(q=>{const c=cyl(.12,.1,FOF.dunkel,0,0,q*.5,k);c.rotation.x=Math.PI/2});cyl(.16,.2,FOF.dunkel,0,1.6,0,w);
  [-1,1].forEach(q=>{const r=cyl(.36,.24,0x2e3640,0,.36,q*.5,w,true);r.rotation.x=Math.PI/2;const r2=cyl(.16,.26,FOF.gelb,0,.36,q*.5,w);r2.rotation.x=Math.PI/2});box(.7,.3,.8,FOF.dunkel,0,.46,0,w);
  const A=[-1,1].map(q=>{const a=grp(0,1.4,q*.66,w);sph(.15,FOF.dunkel,0,0,0,a);box(.14,.6,.14,FOF.stahl,0,-.3,0,a);box(.2,.14,.06,FOF.orange,.06,-.64,-.07,a);box(.2,.14,.06,FOF.orange,.06,-.64,.07,a);a.rotation.z=.5;return a});if(!o.still){bewegt(A[0],t=>{A[0].rotation.z=.6+Math.sin(t*2.2)*.5});bewegt(A[1],t=>{A[1].rotation.z=.6+Math.sin(t*2.2+2)*.5});bewegt(k,t=>{k.rotation.y=Math.sin(t*.9)*.45})}g.userData.kopf=k;g.userData.arme=A;return g}
/* Menschen im Forscherpark: i wählt Kleidung, Haar, Hautton; o wie bei heuteO, dazu kittel:1, brille:1 (Schutzbrille), helm:Farbe, klemm:1 (Klemmbrett), guertel:1 (Werkzeuggürtel) */
function foMensch(x,z,rot,i,o,par){o=o||{};const oo=heuteO(i,o);if(o.kittel)oo.j=0xf8fafa;if(o.helm&&['dutt','locken','cap','muetze'].includes(oo.st))oo.st='kurz';const m=euFig(x,z,rot,oo,par);
  if(o.kittel){const c=cone(.6,1.5,0xf4f7f8,0,.82,0,m.g);c.scale.z=.48;box(.04,.8,.03,0xb8c4cc,0,1.2,.13,m.g);box(.16,.14,.03,0x2f7fc8,.17,1.45,.125,m.g)}
  if(o.brille){[-1,1].forEach(q=>{const r=new THREE.Mesh(bwGeo('foBrille',()=>new THREE.TorusGeometry(.16,.04,5,10)),mat(0x2a3a48));r.position.set(q*.19,.07,.5);m.kopf.add(r)});box(1.02,.07,.06,0xf28a2a,0,.09,.4,m.kopf);[-1,1].forEach(q=>box(.05,.07,.5,0xf28a2a,q*.5,.09,.16,m.kopf))}
  if(o.helm){sph(.65,o.helm,0,.2,.01,m.kopf,1,.78,1);cyl(.76,.06,o.helm,0,.24,.07,m.kopf)}
  if(o.klemm){const k=grp(0,-.72,.3,m.al);box(.5,.62,.04,0x8a5a32,0,.1,0,k);box(.42,.5,.05,0xfdfdf8,0,.08,.01,k);m.al.rotation.x=-1.15}
  if(o.guertel){box(.86,.12,.4,0x6a4220,0,.98,0,m.g);box(.2,.24,.12,0x7a5230,.34,.86,.16,m.g);box(.05,.3,.05,FOF.rot,-.3,.95,.2,m.g)}
  return m}
/* dasselbe im Ort mit Hindernis (lokale Koordinaten) */
function foR(R,lx,lz,rot,i,o){o=o||{};const m=foMensch(lx,lz,rot,i,o,R.g);if(!o.y&&!o.sitzt)R.k(lx,lz,.5*(o.s||heuteO(i,o).s));return m}
/* Bank aus einem Stahlträger auf zwei Zahnrädern; Sitzhöhe .67 */
function foBank(par,x,z,rot,len,k){len=len||3.2;k=k||0;const g=grp(x,0,z,par);g.rotation.y=rot||0;box(len,.12,.85,0xc89860,0,.61,0,g,true);for(let i=-1;i<2;i++)box(len*.98,.03,.05,0x9a6a3a,0,.67,i*.28,g);[-1,1].forEach(s=>{const r=foRad(g,s*len*.33,.3,0,.27,10,.5,FOB[(k*3+1)%8]);r.rotation.z=.31;box(.3,.1,.7,FOF.dunkel,s*len*.33,.05,0,g)});return g}
/* Laterne: gebogenes Kupferrohr mit Glühbirne (Welt) */
function foLaterne(x,z,k){const g=grp(x,0,z);g.rotation.y=k||0;cyl(.3,.24,FOF.dunkel,0,.12,0,g);foRohr(g,[[0,.1,0],[0,3.3,0],[.35,3.7,0],[.9,3.6,0]],.08,FOF.kupfer);const b=grp(.9,3.6,0,g);b.rotation.x=Math.PI;cyl(.13,.24,FOF.stahl,0,.1,0,b);foLeucht(b,gSph,0xfff0a8,0,.42,0,.27);foRad(g,0,1.5,0,.26,10,.12,FOF.messing);kreis(x,z,.35)}
/* Propeller auf Mast, dreht sich (Welt, mit Hindernis) */
function foPropeller(x,z,h,k,rot){const g=grp(x,0,z);g.rotation.y=rot||0;cyl(.12,h,FOF.hell,0,h/2,0,g,true);const r=grp(0,h,.3,g);for(let i=0;i<3;i++){const b=grp(0,0,0,r);b.rotation.z=i*2.094;const q=box(.34,1.5,.06,FOB[(k+i*2)%8],0,.85,0,b);q.rotation.y=.35}sph(.2,FOF.messing,0,0,.05,r);box(.3,.3,.6,FOF.dunkel,0,h,0,g);bewegt(r,t=>{r.rotation.z=-t*(1.5+k%3*.6)});kreis(x,z,.3);return g}
/* Blumenbeet in Form eines Zahnrads (instanziert, Welt) */
function foBeet(x,z,r,n,k){inst('cyl',x,.06,z,r*.86,.1,r*.86,0x8a5f3c);for(let i=0;i<n;i++){const a=i/n*6.283;inst('box',x+Math.cos(a)*r*.93,.06,z+Math.sin(a)*r*.93,r*.3,.1,r*.26,0x8a5f3c,-a)}
  for(let ring=0;ring<4;ring++){const q=r*[.96,.74,.5,.24][ring],m=[n,Math.round(n*2),Math.round(n*1.4),Math.round(n*.7)][ring];for(let i=0;i<m;i++){const a=i/m*6.283,h=.34+ring*.06;inst('cyl',x+Math.cos(a)*q,h/2,z+Math.sin(a)*q,.03,h,.03,0x3f9a46);inst('blm',x+Math.cos(a)*q,h+.04,z+Math.sin(a)*q,.2,.14,.2,FOB[(k+ring*2)%8])}}}
/* Dampfwölkchen steigt in Stößen auf */
function foDampf(par,x,y,z,s,tempo){const g=grp(x,y,z,par);g.scale.setScalar(s||1);const P=[0,1,2].map(i=>sph(.4,0xf8fafc,0,0,0,g));bewegt(g,t=>{P.forEach((p,i)=>{const f=(t*(tempo||.5)+i/3)%1;p.position.set(f*f*.7,f*2.2,0);p.scale.setScalar(f<.85?.12+f*.42:(1-f)*3)})});return g}
/* Anzeige mit Zeiger (schaut nach +z) */
function foUhr(par,x,y,z,r,k){const g=grp(x,y,z,par);const c=cyl(r,.14,FOF.messing,0,0,0,g);c.rotation.x=Math.PI/2;const d=cyl(r*.84,.16,0xfdfdf8,0,0,.01,g);d.rotation.x=Math.PI/2;for(let i=0;i<7;i++){const a=-.6+i*.724,b=box(r*.05,r*.2,.02,i>4?FOF.rot:0x2a3a48,Math.cos(a)*r*.66,Math.sin(a)*r*.66,.1,g);b.rotation.z=a-Math.PI/2}const n=grp(0,0,.12,g);box(r*.08,r*.7,.03,FOF.rot,0,r*.24,0,n);sph(r*.1,0x2a3a48,0,0,0,n);bewegt(n,t=>{n.rotation.z=Math.sin(t*1.3+(k||0))*.9+Math.sin(t*5+(k||0))*.08});return g}
/* ---------- Rabe Rudi (Maskottchen): Schutzbrille auf der Stirn, Werkzeuggürtel; schaut nach +x, etwa 2,3 hoch ---------- */
function rudi0(par){const g=grp(0,0,0,par),S=0x2c3550,H=0x3f4c70,B=0xf2a52a;[-1,1].forEach(q=>{cyl(.06,.5,B,0,.3,q*.22,g);[-.4,0,.4].forEach(a=>{const z=box(.34,.06,.08,B,.14,.04,q*.22+a*.2,g);z.rotation.y=-a});box(.18,.06,.07,B,-.12,.04,q*.22,g)});
  const k0=grp(0,1.05,0,g);sph(.62,S,0,0,0,k0,1.08,1.02,.92).castShadow=true;sph(.48,H,.2,.02,0,k0,.95,1.05,.86);const sw=box(.75,.1,.5,S,-.82,-.18,0,k0,true);sw.rotation.z=.45;const sw2=box(.6,.08,.3,H,-.92,-.16,0,k0);sw2.rotation.z=.45;
  cyl(.64,.16,0x8a5a2a,0,-.2,0,k0);box(.1,.2,.22,FOF.messing,.64,-.2,0,k0);[-1,1].forEach(q=>{box(.26,.3,.14,0xa8743a,.18,-.36,q*.6,k0);const w=box(.06,.42,.06,q>0?FOF.rot:FOF.stahl,.2,-.12,q*.63,k0);w.rotation.z=.12;if(q<0)box(.2,.09,.07,FOF.stahl,.22,.1,q*.63,k0)});
  const K=grp(.2,1.95,0,g);sph(.5,S,0,0,0,K).castShadow=true;const s1=cone(.2,.62,B,.66,-.06,0,K,true);s1.rotation.z=-Math.PI/2;s1.scale.z*=.8;const s2=cone(.14,.4,dk(B,.82),.56,-.18,0,K);s2.rotation.z=-Math.PI/2-.12;
  [-1,1].forEach(q=>{sph(.16,0xffffff,.33,.1,q*.26,K,.7,1.1,.9);sph(.085,0x14141c,.44,.1,q*.28,K);sph(.028,0xffffff,.5,.15,q*.26,K);const r=new THREE.Mesh(bwGeo('foBrille2',()=>new THREE.TorusGeometry(.17,.045,5,12)),mat(FOF.messing));r.position.set(.27,.42,q*.2);r.rotation.y=Math.PI/2;r.rotation.x=0;K.add(r);const gl=cyl(.15,.04,0xa8e4f4,.27,.42,q*.2,K);gl.rotation.z=Math.PI/2});
  const bd=cyl(.5,.1,0x6a4220,-.02,.3,0,K);bd.rotation.z=.2;[-.2,0,.2].forEach((a,i)=>{const f=cone(.06,.34,S,-.2-i*.02,.6-Math.abs(a)*.3,a*.5,K);f.rotation.z=.5});
  const F=[-1,1].map(q=>{const f=grp(.02,1.35,q*.5,g);sph(.5,S,-.12,-.34,q*.06,f,.72,1.05,.22).castShadow=true;[0,1,2].forEach(i=>box(.12,.4,.06,H,-.28+i*.12,-.7+i*.05,q*.1,f));return f});
  g.userData.anim=t=>{K.rotation.y=Math.sin(t*1.3)*.4;K.rotation.z=Math.sin(t*2.1)*.07;const w=Math.max(0,Math.sin(t*1.1));F.forEach((f,i)=>{f.rotation.x=(i?-1:1)*(.12+w*(.55+Math.sin(t*9)*.35))})};return g}
const rudiM=automerge(rudi0);
/* ---------- Eingang (Süden): Zahnrad-Tor mit laufendem Getriebe, Maschinenmauer mit Rohren, Rabe Rudi auf der Werkzeugkiste ---------- */
/* ==================== Bausteine der Savanne (Kürzel sv) ==================== */
/* Maßstab: Erwachsene sind etwa 3,3 hoch (1 Einheit etwa 0,53 m). Tiere haben ihre echte Größe dazu (Elefant etwa 6 hoch, Giraffe etwa 9,5). Alle Tiere schauen nach +x. */
const SVF={gras:0xd2bc66,grasD:0xb8a050,grasG:0x9aa64e,erde:0xc08a52,erdeR:0xb06a3c,sand:0xe0cc98,fels:0xb4a088,felsD:0x968470,holz:0x9a6a3a,holzD:0x6a4626,stroh:0xd2b25a,lehm:0xc48c5c,blech:0xa4acb0,blechR:0xa85a3a,khaki:0xb4a474,oliv:0x5e6e36,blatt:0x6f8f3a,blattD:0x55722e,akazie:0x7d9a42,rinde:0x6e5844,baobab:0x9a8878,stein:0xa89c8c,weiss:0xf4f0e6,rot:0xc8402e,gelb:0xf0c030,blau:0x2f6fb0,gruen:0x3f8a4a,orange:0xe8822a,tuerkis:0x2aa0a0};
const SVB=[0xd8402e,0xf0b82a,0x2f8fd0,0x3f9a4a,0x8a4ab0,0xe8822a,0x20a8a0,0xe05a8a];
/* Hauttöne und Kleidung der Menschen; svO(i,o) liefert Optionen für mfig/euFig (o: ranger, kind, hut, s, …) */
const SV_HAUT=[0x6a4430,0x7c4e34,0x553624,0x8c5c3e,0x4a3022,0x9a6a48];
const SV_STOFF=[0xd8402e,0x2f6fb0,0xf0b82a,0x3f8a4a,0x8a4ab0,0xe8822a,0x20a8a0,0xf4f0e6,0xe05a8a,0x2a3a5a];
function svO(i,o){o=o||{};const r=Object.assign({j:SV_STOFF[i%10],h:[0x2a3a5a,0x4a4a5a,0x6a5a48,0x3a3a44][i%4],hr:0x1a1410,st:['kurz','zoepfe','kurz','pferd','cap'][i%5],haut:SV_HAUT[(i*3)%6],lang:false,s:i%4===1?1:1.3},o);
  if(o.ranger){r.j=0xa89a6a;r.h=0x6a6a48;r.hut=o.hut===0?null:'hut';r.hutf=0x8a7a50;if(r.st==='cap')r.st='kurz'}
  if(o.gast){r.haut=SZ_HAUT[(i*2)%5];r.hr=HRF[(i*5)%6];r.lang=i%3===2;r.hut=i%3===0?'hut':null;r.hutf=0xe8dcb8}
  if(o.rock===true)r.rock=SV_STOFF[(i+4)%10];return r}
/* Mensch (Welt oder Gruppe par) und Mensch im Ort mit Hindernis */
function svMensch(x,z,rot,i,o,par){const oo=svO(i,o),m=euFig(x,z,rot,oo,par);if(o&&o.fernglas){const f=grp(0,-.7,.32,m.ar);[-.1,.1].forEach(q=>{const c=cyl(.08,.3,0x2a2a2e,q,0,0,f);c.rotation.x=Math.PI/2});m.ar.rotation.x=-2.4;m.al.rotation.x=-2.4}
  if(o&&o.funk){const f=grp(0,-.72,.18,m.al);box(.14,.34,.08,0x2a2a2e,0,0,0,f);cyl(.02,.3,0x2a2a2e,.04,.3,0,f);m.al.rotation.x=-2.2}
  if(o&&o.weste)box(.8,.8,.42,o.weste,0,1.32,0,m.g);return m}
function svR(R,lx,lz,rot,i,o){o=o||{};const m=svMensch(lx,lz,rot,i,o,R.g);if(!o.y&&!o.sitzt)R.k(lx,lz,.5*(svO(i,o).s));return m}
/* Mensch geht im Ort eine feste Runde (lokale Punkte) */
function svLaeufer(R,pts,v,ph,i,o){const B=bahn(pts),w=grp(0,0,0,R.g),m=svMensch(0,0,Math.PI/2,i,o,w);bewegt(w,t=>{const p=B.at(t*v+ph);w.position.set(p[0],0,p[1]);w.rotation.y=Math.atan2(-p[3],p[2]);const q=Math.sin(t*v*3.2+ph)*.55;m.bl.rotation.x=q;m.br.rotation.x=-q});return m}

/* ---------- Vierbeiner (Grundbau): Rumpf, vier Beine mit Knie und Huf, Hals, Kopf, Ohren, Schwanz ----------
   o: f Fell, b Bauch, h Beinlänge, bl/bh/bw Rumpf (halbe Länge, Höhe, Breite), lr Beindicke, huf, bf Beinfarbe, schulter (Buckel), nl/nr Hals, na Neigung des Halses nach vorn,
   hr Kopfgröße, hl Kopfstreckung, ht Kopf nach unten, sc Schnauzenfarbe, ohr [Größe, Form 'spitz'|'rund'|'gross'|'haengt'], sl Schwanzlänge, sq Quaste (Farbe), grasen (wie tief der Kopf zum Fressen geht),
   lauf (Beine bewegen sich, für wandernde Tiere), tempo, liegt (liegt am Boden), x(g,k,kh,nk,tl) für Besonderes */
function svVier(par,o){const g=grp(0,0,0,par),k=grp(0,0,0,g),f=o.f,H=o.h,bl=o.bl,bh=o.bh,bw=o.bw,lr=o.lr,huf=o.huf||0x2a2420,bf=o.bf||f,L=H+bh*.35;
  if(o.liegt)k.position.y=-H*.9;
  sph(1,f,0,H+bh*.55,0,k,bl,bh,bw).castShadow=true;if(o.b)sph(1,o.b,bl*.08,H+bh*.3,0,k,bl*.78,bh*.62,bw*.9);
  if(o.schulter)sph(1,o.schulterF||f,bl*.5,H+bh*.75,0,k,bl*.5,bh*o.schulter,bw*.96);
  if(o.hinten)sph(1,o.hinten,-bl*.8,H+bh*.6,0,k,bl*.26,bh*.7,bw*.9);
  const B=[[.6,1,0],[.6,-1,Math.PI],[-.62,1,Math.PI],[-.62,-1,0]].map((p,i)=>{const q=grp(bl*p[0],L,bw*.56*p[1],k),ob=grp(0,0,0,q);cyl(lr*1.3,L*.56,bf,0,-L*.27,0,ob,true);
    const un=grp(0,-L*.52,0,ob);sph(lr*1.12,bf,0,0,0,un);cyl(lr,L*.47,o.socke||bf,0,-L*.24,0,un,true);cyl(lr*1.12,L*.06,huf,lr*.1,-L*.46,0,un);
    if(o.liegt){ob.rotation.z=p[0]>0?1.45:1.25;un.rotation.z=p[0]>0?.1:-2.5}return{ob,un,ph:p[2]}});
  const nk=grp(bl*.82,H+bh*.85,0,k),kh=grp(0,o.nl,0,nk);if(o.nl>.05)cyl(o.nr,o.nl+o.nr*.6,o.nf||f,0,o.nl/2,0,nk,true);
  const hr=o.hr;sph(hr,o.hf||f,hr*.3,0,0,kh,o.hl||1.4,1,.82).castShadow=true;sph(hr*.62,o.sc||f,hr*(o.hl||1.4)*.95,-hr*.3,0,kh,1.15,.78,.78);
  [-1,1].forEach(z=>{sph(hr*.06,0x1a1410,hr*(o.hl||1.4)*1.28,-hr*.22,z*hr*.18,kh);sph(hr*.16,0x18120e,hr*.72,hr*.3,z*hr*.66,kh);sph(hr*.06,0xffffff,hr*.8,hr*.36,z*hr*.72,kh)});
  const oh=o.ohr||[1,'spitz'],OH=[-1,1].map(z=>{const e=grp(-hr*.15,hr*.72,z*hr*.5,kh),s=oh[0]*hr,ef=o.ef||f;
    if(oh[1]==='rund')sph(s*.42,ef,0,s*.3,0,e,.5,1,1);else if(oh[1]==='haengt'){const c=sph(s*.4,ef,0,-s*.1,z*s*.3,e,.4,.9,1.2);c.rotation.x=z*.8}else{const c=cone(s*.28,s*.95,ef,0,s*.42,0,e);c.rotation.x=z*.45;c.scale.x=.5}
    if(o.ohrInnen&&oh[1]!=='haengt')sph(s*.2,o.ohrInnen,s*.06,s*.36,z*s*.1,e,.3,1,.8);return e});
  const tl=grp(-bl*.96,H+bh*.85,0,k),sl=o.sl||bh;if(sl>.05){cyl(Math.max(.03,lr*.35),sl,o.sf||f,0,-sl/2,0,tl);if(o.sq)sph(lr*.7,o.sq,0,-sl,0,tl,.8,1.6,.8)}tl.rotation.z=-.25;
  if(o.x)o.x(g,k,kh,nk,tl);
  const ph=rnd()*6,w=o.tempo||5,na=o.na||0,gr=o.grasen||0;
  g.userData.anim=t=>{if(o.lauf){B.forEach(b=>{const s=Math.sin(t*w+b.ph);b.ob.rotation.z=s*.42;b.un.rotation.z=-Math.max(0,Math.cos(t*w+b.ph))*.7});k.position.y=Math.abs(Math.sin(t*w))*bh*.06}
    const u=o.lauf||!gr?0:Math.max(0,Math.sin(t*.28+ph)*1.7-.7),a=na+u*gr+Math.sin(t*.7+ph)*.04;nk.rotation.z=-a;kh.rotation.z=a-(o.ht||0)-u*.3+Math.sin(t*1.1+ph)*.05;
    tl.rotation.x=Math.sin(t*2.4+ph)*.45;OH.forEach((e,i)=>{e.rotation.x=(i?1:-1)*Math.max(0,Math.sin(t*1.7+ph*2))*.25});if(o.an)o.an(t,ph)};return g}
/* Streifen, Flecken: dünne Scheiben auf dem Rumpf (lokal in k) */
function svStreifen(k,bl,bh,bw,cx,cy,col,n,breite){for(let i=-n;i<=n;i++){const x=i/n*bl*.86,q=Math.sqrt(Math.max(0,1-(x/bl)*(x/bl)));if(q<.25)continue;const s=sph(1,col,cx+x,cy,0,k,breite,bh*q+.012,bw*q+.012);s.rotation.z=i*.04}}
function svFlecken(k,bl,bh,bw,cx,cy,col,n,gr,seed){for(let i=0;i<n;i++){const u=-.85+((i*.618+(seed||0))%1)*1.7,v=-.75+((i*.7549+(seed||0)*.7)%1)*1.35,q=1-u*u-v*v*.9;if(q<.08)continue;const zz=bw*Math.sqrt(q);[-1,1].forEach(z=>sph(gr,col,cx+u*bl,cy+v*bh,z*zz,k,1,.85,.22))}}
/* Zebra */
const svZebra=automerge(function(par,o){o=o||{};const W=0xf4f2ec,S=0x1c1c1e;return svVier(par,Object.assign({f:W,h:1.45,bl:1.15,bh:.58,bw:.44,lr:.1,huf:0x2a2420,nl:.95,nr:.24,na:.55,hr:.34,hl:1.55,ht:.35,sc:S,ohr:[1.05,'spitz'],ohrInnen:S,sl:.95,sq:S,grasen:1.3,
  x:(g,k,kh,nk,tl)=>{svStreifen(k,1.15,.58,.44,0,1.45+.58*.55,S,7,.05);for(let i=0;i<5;i++){const c=cyl(.255,.07,S,0,.12+i*.2,0,nk);c.rotation.z=.15}box(.07,.95,.12,S,-.1,.6,0,nk);for(let i=0;i<8;i++)box(.12,.06,.14,i%2?S:W,-.17,.18+i*.11,0,nk);
    [0,.18,.36].forEach(x=>sph(1,S,x,0,0,kh,.025,.33,.28))}},o))});
/* Gnu (Streifengnu): dunkelgrau, Buckel, Bart, gebogene Hörner */
const svGnu=automerge(function(par,o){o=o||{};const F=0x5a5654,D=0x2a2624;return svVier(par,Object.assign({f:F,b:0x6a6460,h:1.35,bl:1.2,bh:.64,bw:.5,lr:.1,bf:0x4a4644,huf:0x1a1816,schulter:.9,schulterF:0x524e4c,hinten:0x5e5a58,nl:.7,nr:.3,na:.9,hr:.38,hl:1.7,ht:.6,sc:D,hf:0x3e3a38,ohr:[.8,'spitz'],sl:.9,sq:D,grasen:1,
  x:(g,k,kh,nk,tl)=>{svStreifen(k,1.0,.5,.5,.3,1.35+.64*.6,0x4a4644,5,.04);sph(.22,D,.1,-.15,0,nk,.8,1.6,.7);box(.1,.7,.14,D,-.2,.45,0,nk);[-1,1].forEach(z=>{const h=grp(-.05,.32,z*.2,kh);const a=cyl(.06,.34,0x3a3632,0,.1,z*.12,h);a.rotation.x=z*1.2;const b=cone(.05,.3,0x3a3632,.04,.24,z*.32,h);b.rotation.x=-z*.3})}},o))});
/* Thomson-Gazelle (art 'gazelle') oder Impala (art 'impala') */
const svAntilope=automerge(function(par,o){o=o||{};const imp=o.art==='impala',F=imp?0xb87a44:0xc8864a;return svVier(par,Object.assign({f:F,b:0xf6f0e4,h:imp?1.15:.82,bl:imp?.85:.6,bh:imp?.36:.28,bw:imp?.3:.22,lr:imp?.06:.045,huf:0x2a2420,bf:F,socke:imp?F:0xd8b080,nl:imp?.7:.55,nr:imp?.13:.1,na:.45,hr:imp?.22:.17,hl:1.6,ht:.3,sc:0xe8dcc8,ohr:[imp?1.4:1.2,'spitz'],ohrInnen:0xf2e8dc,sl:imp?.35:.22,sq:0x1a1410,grasen:1.4,tempo:7,
  x:(g,k,kh,nk,tl)=>{const bl=imp?.85:.6,bh=imp?.36:.28,bw=imp?.3:.22,H=imp?1.15:.82;if(!imp)[-1,1].forEach(z=>{const s=sph(1,0x2a2018,0,H+bh*.35,z*bw*.86,k,bl*.75,bh*.14,.03)});sph(1,0xf6f0e4,-bl*.92,H+bh*.6,0,k,.12,bh*.6,bw*.7);
    if(imp)[-1,1].forEach(z=>box(.04,bh*.9,.02,0x1a1410,-bl*.88,H+bh*.5,z*bw*.5,k));
    if(o.bock!==false)[-1,1].forEach(z=>{const h=grp(-.02,(imp?.22:.17)*.8,z*.06,kh);for(let i=0;i<4;i++){const c=cyl(.025-i*.004,.14,0x3a3028,-i*.03*(imp?1:.5),.07+i*.13,z*i*(imp?.035:.012),h);c.rotation.z=.25-i*(imp?.05:.12);c.rotation.x=z*(imp?.25:.05)}});
    sph(.05,0xf6f0e4,.2,(imp?.22:.17)*.3,0,kh,1,.5,1.8)}},o))});
/* Kaffernbüffel: schwarz, schwere Hörner mit Schild auf der Stirn, Ohren hängen unter den Hörnern */
const svBueffel=automerge(function(par,o){o=o||{};const F=0x2c2826;return svVier(par,Object.assign({f:F,b:0x343030,h:1.25,bl:1.55,bh:.82,bw:.72,lr:.16,huf:0x141210,schulter:.8,nl:.35,nr:.48,na:1.1,hr:.52,hl:1.5,ht:.75,sc:0x403a38,ohr:[1.2,'haengt'],sl:1.1,sq:0x1a1816,grasen:.7,tempo:4,
  x:(g,k,kh,nk,tl)=>{const h=grp(-.08,.38,0,kh);sph(.3,0x4a4440,0,.06,0,h,1,.5,1.5);[-1,1].forEach(z=>{const a=grp(0,.06,z*.38,h);const p=[[0,0],[.0,.25],[-.12,.5],[-.05,.72],[.15,.82]];for(let i=0;i<4;i++){const c=cyl(.13-i*.025,.32,0x4a4440,0,0,0,a);c.position.set(0,-i*.06,z*(.1+i*.22));c.rotation.x=z*(1.35-i*.35);c.rotation.z=-i*.25}})}},o))});
/* Giraffe: lange Beine und Hals, Fleckenmuster, Hörnchen (Ossikone) */
const svGiraffe=automerge(function(par,o){o=o||{};const F=0xe8c07a,S=0x8a5228;return svVier(par,Object.assign({f:F,b:0xf2dcae,h:3.4,bl:1.25,bh:.78,bw:.56,lr:.15,huf:0x2a2018,bf:0xeed4a0,nl:3.6,nr:.34,na:.42,hr:.42,hl:1.75,ht:.35,sc:0xd8a870,ohr:[.9,'spitz'],sl:1.6,sq:0x2a1a10,grasen:.25,tempo:3,
  x:(g,k,kh,nk,tl)=>{svFlecken(k,1.25,.78,.56,0,3.4+.78*.55,S,26,.24,.3);for(let i=0;i<16;i++){const y=.3+i*.21,a=i*2.4;sph(.13,S,Math.cos(a)*.33,y,Math.sin(a)*.33,nk,.5,1.1,.5)}for(let i=0;i<12;i++)box(.1,.24,.08,0x7a4a22,-.32,.3+i*.28,0,nk);
    [-1,1].forEach(z=>{cyl(.05,.36,0x8a5a2a,-.06,.5,z*.13,kh);sph(.08,0x2a1a10,-.06,.7,z*.13,kh)});
    }},o))});
/* Afrikanischer Elefant: riesige Ohren, Rüssel aus Gliedern, Stoßzähne; o.kalb für ein Junges (dann ohne Stoßzähne) */
const svElefant=automerge(function(par,o){o=o||{};const F=0x8a8480,D=0x7a7470;let OH=[],R=[];return svVier(par,Object.assign({f:F,b:D,h:2.5,bl:2.3,bh:1.5,bw:1.25,lr:.48,huf:0xcfc8bc,nl:.2,nr:.9,na:.1,hr:1.05,hl:1.15,ht:-.05,sc:F,ohr:[.01,'rund'],sl:1.4,sq:0x2a2624,tempo:2.6,
  x:(g,k,kh,nk,tl)=>{for(let i=0;i<5;i++){const c=cyl(1.27-Math.abs(i-2)*.12,.05,D,-1.6+i*.85,2.5+1.5*.55,0,k);c.rotation.x=Math.PI/2;c.scale.z=1.1}
    OH=[-1,1].map(z=>{const e=grp(-.2,.2,z*.85,kh);const m=sph(1,0x9a908a,-.35,-.2,z*.12,e,.75,1.2,.09);sph(1,0xa8968e,-.3,-.2,z*.18,e,.55,.95,.05);return e});
    let p=grp(1.25,-.25,0,kh);R.push(p);for(let i=0;i<6;i++){const r=.34-i*.035;cyl(r,.52,F,0,-.24,0,p);for(let j=0;j<2;j++)cyl(r+.015,.03,D,0,-.12-j*.2,0,p);const n=grp(0,-.48,0,p);R.push(n);p=n}sph(.2,0x6a625e,0,-.05,0,p,1,.6,1);
    if(!o.kalb)[-1,1].forEach(z=>{const t=grp(.95,-.55,z*.42,kh);for(let i=0;i<3;i++){const c=cyl(.12-i*.03,.5,0xf4ecd8,i*.15,-.2-i*.36,0,t);c.rotation.z=.25+i*.35}});
    },an:(t,ph)=>{OH.forEach((e,i)=>{e.rotation.y=(i?-1:1)*(.15+Math.sin(t*1.4+ph)*.22)});R.forEach((r,i)=>{if(i)r.rotation.z=.12+Math.sin(t*.9+ph-i*.5)*.16*(o.trinkt&&i>2?2:1)})}},o))});
/* Spitzmaulnashorn/Breitmaulnashorn: zwei Hörner, Hautfalten */
const svNashorn=automerge(function(par,o){o=o||{};const F=0x8c8884,D=0x7a7672;return svVier(par,Object.assign({f:F,b:D,h:1.2,bl:1.85,bh:1.0,bw:.85,lr:.34,huf:0x4a4644,schulter:.6,nl:.25,nr:.62,na:1.0,hr:.7,hl:1.75,ht:.55,sc:0x9a9692,ohr:[.9,'spitz'],ohrInnen:0x6a6460,sl:.7,sq:0x3a3634,grasen:.5,tempo:3,
  x:(g,k,kh,nk,tl)=>{[-1.2,1.1].forEach(x=>{const c=cyl(.92,.06,D,x,1.2+.55,0,k);c.rotation.x=Math.PI/2;c.scale.z=1.05});const a=cone(.24,1.1,0x5a5048,1.15,.35,0,kh);a.rotation.z=-.42;const b=cone(.15,.5,0x5a5048,.55,.62,0,kh);b.rotation.z=-.2}},o))});
/* Flusspferd: wuchtig, kurze Beine, breites Maul; o.schwimmt: tiefer gesetzt (nur Rücken, Augen, Ohren schauen heraus); o.gaehnt: Maul geht auf */
const svFlusspferd=automerge(function(par,o){o=o||{};const F=0x7a6a72,P=0xc89a98;return svVier(par,Object.assign({f:F,b:P,h:.75,bl:2.0,bh:1.05,bw:.95,lr:.32,huf:0x4a4048,nl:.15,nr:.7,na:.15,hr:.78,hl:1.5,ht:.05,sc:0x8a7a82,ohr:[.4,'rund'],sl:.45,tempo:3,
  x:(g,k,kh,nk,tl)=>{sph(.55,0x8a7a82,1.25,-.25,0,kh,1,.7,1.45);[-1,1].forEach(z=>{sph(.16,0x8a7a82,.3,.58,z*.38,kh);sph(.06,0x2a2024,1.6,.12,z*.24,kh)});
    if(o.gaehnt){const j=grp(.3,-.45,0,kh);sph(.5,F,.85,-.1,0,j,1.2,.35,1.3);sph(.42,0xd88a90,.85,.08,0,j,1.1,.12,1.1);[-1,1].forEach(z=>{cone(.08,.4,0xf2ead8,1.45,.2,z*.38,j)});bewegt(j,t=>{j.rotation.z=-Math.max(0,Math.sin(t*.45))*.9})}
    if(o.schwimmt)k.position.y=-1.15}},o))});
/* Löwe/Löwin: o.maenn für Mähne, o.liegt zum Liegen */
const svLoewe=automerge(function(par,o){o=o||{};const F=0xd0a05a;return svVier(par,Object.assign({f:F,b:0xe8cc98,h:1.0,bl:1.2,bh:.5,bw:.4,lr:.13,huf:0xc89a5a,nl:.45,nr:.28,na:.7,hr:.4,hl:1.25,ht:.45,sc:0xe8d0a8,ohr:[.7,'rund'],sl:1.3,sq:0x3a2414,tempo:4,
  x:(g,k,kh,nk,tl)=>{sph(.08,0x3a2a24,.62,-.12,0,kh);if(o.maenn){sph(.62,0x7a4a22,-.05,-.05,0,kh,.9,1.15,1.15);sph(.5,0x8a5a2a,-.2,-.35,0,nk,1.1,1.4,1.1);sph(.48,0x6a3a1a,-.1,-.55,0,kh,1,1,1.1)}tl.rotation.z=-.7}},o))});
/* Gepard: schlank, schwarze Tupfen, Tränenstreifen im Gesicht */
const svGepard=automerge(function(par,o){o=o||{};const F=0xe2b868;return svVier(par,Object.assign({f:F,b:0xf2e2c0,h:1.05,bl:1.0,bh:.36,bw:.28,lr:.075,huf:0xd8b070,nl:.45,nr:.18,na:.55,hr:.27,hl:1.2,ht:.35,sc:0xf2e2c0,ohr:[.6,'rund'],sl:1.3,sq:0xf6f2e6,tempo:6,
  x:(g,k,kh,nk,tl)=>{svFlecken(k,1.0,.36,.28,0,1.05+.36*.55,0x1a1410,40,.07,.1);[-1,1].forEach(z=>box(.03,.22,.02,0x1a1410,.4,-.12,z*.13,kh));for(let i=0;i<4;i++)cyl(.04,.06,0x1a1410,0,-1.0+i*.12,0,tl)}},o))});
/* Leopard: kräftiger, Rosetten */
const svLeopard=automerge(function(par,o){o=o||{};const F=0xd8a85a;return svVier(par,Object.assign({f:F,b:0xf2e0bc,h:.85,bl:1.05,bh:.42,bw:.34,lr:.11,huf:0xc89a5a,nl:.4,nr:.24,na:.6,hr:.34,hl:1.2,ht:.35,sc:0xf2e0bc,ohr:[.6,'rund'],sl:1.4,sq:F,tempo:4,
  x:(g,k,kh,nk,tl)=>{for(let i=0;i<26;i++){const u=-.8+((i*.618)%1)*1.6,v=-.6+((i*.7549)%1)*1.1,q=1-u*u-v*v;if(q<.1)continue;const zz=.34*Math.sqrt(q);[-1,1].forEach(z=>{for(let j=0;j<4;j++){const a=j*1.57;sph(.04,0x2a1a10,u*1.05+Math.cos(a)*.08,.85+.42*.55+v*.42+Math.sin(a)*.08,z*zz,k,1,1,.3)}})}}},o))});
/* Warzenschwein: grau, Stoßzähne nach oben, Mähne, Schwanz senkrecht beim Laufen */
const svWarzenschwein=automerge(function(par,o){o=o||{};const F=0x6a605a;return svVier(par,Object.assign({f:F,h:.6,bl:.75,bh:.38,bw:.32,lr:.07,huf:0x2a2420,nl:.15,nr:.24,na:1.0,hr:.34,hl:1.6,ht:.8,sc:0x7a706a,ohr:[.6,'spitz'],sl:.5,sq:0x2a2420,grasen:.6,tempo:7,
  x:(g,k,kh,nk,tl)=>{for(let i=0;i<7;i++)box(.06,.18,.08,0x3a302a,.6-i*.2,.6+.38*1.4,0,k);[-1,1].forEach(z=>{sph(.07,0x7a706a,.4,.1,z*.3,kh);const t=cone(.05,.3,0xf0e6d2,.7,.0,z*.2,kh);t.rotation.z=.6;t.rotation.x=-z*.4});if(o.lauf)tl.rotation.z=-2.8}},o))});
/* ---------- Vögel ---------- */
/* Strauß: o.henne für die braune Henne; Beine laufen bei o.lauf */
const svStrauss=automerge(function(par,o){o=o||{};const g=grp(0,0,0,par),B=o.henne?0x8a7a68:0x1e1e22,W=o.henne?0xa89886:0xf2efe6,P=0xe0a890,k=grp(0,0,0,g);
  sph(.9,B,0,2.3,0,k,1.2,.82,.85).castShadow=true;sph(.55,W,-.95,2.4,0,k,.8,.8,.9);[-1,1].forEach(z=>sph(.6,W,-.2,2.35,z*.72,k,1,.6,.2));
  const Bn=[-1,1].map(z=>{const o2=grp(0,1.9,z*.32,k);cyl(.18,.8,P,0,-.35,0,o2,true);const u=grp(0,-.75,0,o2);cyl(.08,1.1,P,0,-.55,0,u,true);box(.42,.08,.2,P,.18,-1.1,0,u);return{o2,u,ph:z>0?0:Math.PI}});
  const nk=grp(.75,2.75,0,k);cyl(.1,1.9,P,0,.95,0,nk);const kh=grp(0,1.95,0,nk);sph(.2,P,.05,0,0,kh,1.3,.9,.9);box(.28,.06,.18,0xe8c8a8,.3,-.04,0,kh);[-1,1].forEach(z=>{sph(.08,0xffffff,.08,.08,z*.14,kh);sph(.04,0x111111,.12,.08,z*.16,kh)});
  const ph=rnd()*6;g.userData.anim=t=>{if(o.lauf){Bn.forEach(b=>{const s=Math.sin(t*6+b.ph);b.o2.rotation.z=s*.5;b.u.rotation.z=-Math.max(0,Math.cos(t*6+b.ph))*.8});k.position.y=Math.abs(Math.sin(t*6))*.1}else{Bn[0].o2.rotation.z=Math.sin(t*.4)*.02}
    const u=o.lauf?0:Math.max(0,Math.sin(t*.35+ph)*1.6-.6);nk.rotation.z=-.15-u*1.6+Math.sin(t*.9+ph)*.05;kh.rotation.z=.15+u*1.2+Math.sin(t*1.7)*.15};return g});
/* Flamingo (rosa, steht oft auf einem Bein) */
const svFlamingo=automerge(function(par,o){o=o||{};const g=grp(0,0,0,par),P=0xf2a0b8,D=0xe0607e;sph(.42,P,0,2.0,0,g,1.25,.72,.75).castShadow=true;sph(.28,D,-.35,2.06,0,g,1.1,.4,.85);sph(.18,0x2a2024,-.6,2.0,0,g,1,.4,.8);
  cyl(.035,1.85,D,0,.93,.1,g);const l2=grp(0,1.4,-.1,g);cyl(.035,.7,D,0,-.3,0,l2);l2.rotation.z=o.zweiBeine?0:1.6;if(o.zweiBeine)cyl(.035,1.4,D,0,-.7,0,l2);box(.24,.03,.14,D,.06,.02,.1,g);
  const nk=grp(.45,2.15,0,g);const a=cyl(.06,.75,P,.08,.35,0,nk);a.rotation.z=-.3;const b=cyl(.055,.6,P,.15,.95,0,nk);b.rotation.z=.4;const kh=grp(.05,1.25,0,nk);sph(.13,P,0,0,0,kh);const s=grp(.1,-.02,0,kh);box(.26,.08,.08,0xf6e6e0,.12,0,0,s);const s2=box(.16,.08,.08,0x1a1414,.3,-.06,0,s);s2.rotation.z=-.7;[-1,1].forEach(z=>sph(.03,0xf0d030,.02,.05,z*.1,kh));
  const ph=rnd()*6;g.userData.anim=t=>{const u=Math.max(0,Math.sin(t*.3+ph)*1.6-.6);nk.rotation.z=-u*2.3+Math.sin(t*.8+ph)*.06;kh.rotation.z=u*1.5+Math.sin(t*2.2)*.2};return g});
/* Marabu: grauer Rücken, weißer Bauch, kahler rosa Kopf, Kehlsack, riesiger Schnabel */
const svMarabu=automerge(function(par,o){o=o||{};const g=grp(0,0,0,par);sph(.6,0xf2f0ea,0,2.0,0,g,1,1.05,.85).castShadow=true;sph(.62,0x4a4e54,-.12,2.2,0,g,1.15,.9,.9);[-1,1].forEach(z=>{cyl(.06,1.55,0xe8e4dc,0,.75,z*.2,g,true);box(.3,.04,.16,0xe8e4dc,.06,.02,z*.2,g)});
  const nk=grp(.4,2.6,0,g);cyl(.13,.4,0xe0a8a0,0,.18,0,nk);sph(.2,0xe89a9a,.15,-.15,0,nk,1,1.5,1);const kh=grp(.05,.5,0,nk);sph(.2,0xd8a0a0,0,0,0,kh);const s=cone(.13,.9,0xc8bca8,.55,-.08,0,kh);s.rotation.z=-1.7;[-1,1].forEach(z=>sph(.035,0x1a1414,.08,.06,z*.17,kh));
  const ph=rnd()*6;g.userData.anim=t=>{nk.rotation.z=Math.sin(t*.6+ph)*.15;kh.rotation.z=-.15+Math.sin(t*1.1+ph)*.1};return g});
/* Geier: braun, kahler heller Hals, sitzt geduckt; svGeierFlug für kreisende Geier */
const svGeier=automerge(function(par,o){o=o||{};const g=grp(0,0,0,par),F=0x6a4a32;sph(.6,F,0,1.0,0,g,1.1,.9,.85).castShadow=true;sph(.45,0xb89a7a,.45,1.25,0,g,.6,.6,.8);[-1,1].forEach(z=>{sph(.55,0x5a3a24,-.2,1.05,z*.42,g,1.2,.8,.25);box(.28,.05,.2,0x6a6058,.05,.03,z*.2,g);cyl(.05,.4,0x6a6058,0,.25,z*.2,g)});box(.5,.1,.5,0x4a3020,-.75,.75,0,g);
  const nk=grp(.55,1.4,0,g);cyl(.07,.4,0xd8c0b0,0,.18,0,nk);const kh=grp(0,.4,0,nk);sph(.14,0xd8b8a8,0,0,0,kh,1.2,1,1);const s=cone(.06,.2,0x2a2420,.2,-.02,0,kh);s.rotation.z=-1.9;[-1,1].forEach(z=>sph(.03,0x1a1414,.06,.05,z*.11,kh));
  const ph=rnd()*6;g.userData.anim=t=>{nk.rotation.z=Math.sin(t*.5+ph)*.3-.2;nk.rotation.y=Math.sin(t*.3+ph)*.5;kh.rotation.z=Math.sin(t*1.3)*.1};return g});
function svGeierFlug(cx,cz,r,y,ph,v){const g=grp(0,y,0),F=0x5a3a24;sph(.5,F,0,0,0,g,1.4,.5,.6);sph(.16,0xd8b8a8,.75,.05,0,g);[-1,1].forEach(z=>{const w=grp(0,0,z*.25,g);box(.9,.05,2.6,F,0,0,z*1.3,w);for(let i=0;i<4;i++)box(.5,.04,.18,0x2a1a10,-.2,0,z*(2.55+i*.0)+(i-1.5)*.2*z*0,w)});box(.6,.05,.7,F,-.85,0,0,g);
  bewegt(g,t=>{const a=t*v+ph;g.position.set(cx+Math.cos(a)*r,y+Math.sin(t*.5+ph)*1.5,cz+Math.sin(a)*r);g.rotation.set(Math.sign(v)*.25,-a-Math.sign(v)*Math.PI/2,0)});g.scale.setScalar(1.3);return g}
/* Schuhschnabel: blaugrau, riesiger Schnabel, steht still */
const svSchuhschnabel=automerge(function(par,o){const g=grp(0,0,0,par),F=0x7a8a96;sph(.55,F,0,2.0,0,g,.9,1.15,.8).castShadow=true;[-1,1].forEach(z=>{sph(.5,0x6a7884,-.1,2.05,z*.35,g,1,1,.3);cyl(.06,1.5,0x3a3a3e,0,.75,z*.2,g,true);box(.5,.04,.3,0x3a3a3e,.1,.02,z*.2,g)});
  const nk=grp(.25,2.8,0,g);cyl(.18,.5,F,0,.2,0,nk);const kh=grp(.05,.55,0,nk);sph(.3,F,0,0,0,kh,1,1,.9);sph(.06,0xf2f0d0,.18,.1,.25,kh);sph(.06,0xf2f0d0,.18,.1,-.25,kh);sph(.03,0x1a1414,.22,.1,.28,kh);sph(.03,0x1a1414,.22,.1,-.28,kh);const s=sph(.3,0xc8b48a,.45,-.12,0,kh,1.3,.65,.6);box(.12,.08,.1,0x8a7a5a,.85,-.22,0,kh);
  const ph=rnd()*6;g.userData.anim=t=>{nk.rotation.z=Math.sin(t*.25+ph)*.08;kh.rotation.y=Math.sin(t*.4+ph)*.15};return g});
/* Webervogel: klein, gelb mit schwarzem Gesicht */
function svWeber(par,x,y,z,s,ry){const g=grp(x,y,z,par);g.rotation.y=ry||0;g.scale.setScalar(s||1);sph(.16,0xf2c81e,0,0,0,g,1.3,1,1);sph(.1,0xf2c81e,.17,.08,0,g);sph(.07,0x1a1410,.22,.07,0,g,.9,1,1.3);const b=cone(.035,.1,0x2a2420,.3,.06,0,g);b.rotation.z=-Math.PI/2;box(.16,.03,.12,0x8a7a2a,-.2,0,0,g);return g}
/* ---------- Kleine Tiere ---------- */
/* Erdmännchen: o.wache steht aufrecht und schaut sich um, sonst auf allen vieren */
const svErdmann=automerge(function(par,o){o=o||{};const g=grp(0,0,0,par),F=0xc8a878,D=0x6a5038;
  if(o.wache){const k=grp(0,0,0,g);sph(.2,F,0,.42,0,k,.9,1.7,.85).castShadow=true;sph(.14,0xe0c8a0,.08,.4,0,k,.6,1.4,.7);[-1,1].forEach(z=>{cyl(.04,.2,F,.06,.68-.08,z*.1,k).rotation.z=.4;sph(.08,F,0,.08,z*.1,k,1.4,.7,.8)});const t=grp(-.12,.18,0,k);cyl(.035,.45,F,-.12,-.1,0,t).rotation.z=1.2;sph(.035,D,-.32,-.18,0,t);
    const kh=grp(.02,.82,0,k);sph(.11,F,0,0,0,kh,1.1,1,.95);sph(.06,0xe0c8a0,.11,-.03,0,kh,1.2,.8,.9);sph(.025,0x1a1410,.17,-.02,0,kh);[-1,1].forEach(z=>{sph(.04,D,.06,.03,z*.07,kh,1,1.2,.6);sph(.018,0x0a0808,.08,.03,z*.075,kh);sph(.03,D,-.03,.06,z*.1,kh)});
    const ph=rnd()*6;g.userData.anim=t=>{kh.rotation.y=Math.sin(t*.9+ph)*.9;k.rotation.z=Math.sin(t*.5+ph)*.05};return g}
  const k=grp(0,0,0,g);sph(.18,F,0,.2,0,k,1.5,.75,.8).castShadow=true;[[.15,1],[.15,-1],[-.15,1],[-.15,-1]].forEach(p=>cyl(.03,.14,F,p[0],.07,p[1]*.08,k));const kh=grp(.28,.28,0,k);sph(.1,F,0,0,0,kh,1.2,.9,.9);sph(.025,0x1a1410,.13,-.02,0,kh);[-1,1].forEach(z=>sph(.035,D,.05,.03,z*.06,kh));const t=grp(-.26,.24,0,k);cyl(.03,.4,F,-.15,0,0,t).rotation.z=1.4;
  const ph=rnd()*6;g.userData.anim=t2=>{kh.rotation.z=-Math.max(0,Math.sin(t2*2+ph))*.5;t.rotation.z=Math.sin(t2*1.4+ph)*.2};return g});
/* Mistkäfer mit Kugel; s Größe (1 = echte Größe etwa 0,1; im Pfad gern groß als Modell) */
function svMistkaefer(par,x,z,s,ry,rollt){const g=grp(x,0,z,par);g.rotation.y=ry||0;g.scale.setScalar(s||1);const k=grp(0,0,0,g);sph(.25,0x2a2a2e,0,.18,0,k,1.3,.6,1).castShadow=true;box(.02,.1,.4,0x3a3a44,-.02,.26,0,k);sph(.12,0x24242a,.3,.15,0,k,1,.7,1.1);for(let i=0;i<3;i++)cone(.03,.08,0x2a2a2e,.42,.18,(i-1)*.06,k).rotation.z=-1.2;
  const B=[];for(let i=0;i<3;i++)[-1,1].forEach(q=>{const b=grp(.2-i*.2,.15,q*.18,k);const c=cyl(.02,.28,0x1a1a1e,0,-.06,q*.12,b);c.rotation.x=q*1.1;B.push(b)});
  const kg=sph(.36,0x7a5a3a,-.58,.36,0,g);kg.castShadow=true;if(rollt){k.rotation.z=-1.0;k.position.set(.15,.1,0);bewegt(kg,t=>{kg.rotation.z=t*.8});B.forEach((b,i)=>bewegt(b,t=>{b.rotation.x=Math.sin(t*6+i)*.3}))}return g}
/* Chamäleon auf einem Ast: Farbe wechselt langsam, Augen drehen sich, Schwanz eingerollt */
function svChamaeleon(par,x,y,z,s,ry){const g=grp(x,y,z,par);g.rotation.y=ry||0;g.scale.setScalar(s||1);const m=new THREE.MeshLambertMaterial({color:0x5aa040});const S=(r,px,py,pz,sx,sy,sz)=>{const q=new THREE.Mesh(gSph,m);q.position.set(px,py,pz);q.scale.set(r*(sx||1),r*(sy||1),r*(sz||1));g.add(q);return q};
  S(.3,0,.3,0,1.4,.9,.6);S(.2,.42,.38,0,1,1,.8);const k=cone(.18,.3,0x5aa040,.45,.62,0,g);k.material=m;k.rotation.z=.5;for(let i=0;i<8;i++)S(.1-i*.008,-.38-Math.cos(i*.7)*.08*i*.3,.2-i*.05+Math.sin(i*.9)*.12,0,1,1,1);
  [-1,1].forEach(q=>{const a=grp(.55,.42,q*.14,g);sph(.08,0x6ab050,0,0,0,a);sph(.035,0x1a1410,.05,0,q*.04,a);bewegt(a,t=>{a.rotation.y=Math.sin(t*1.3+q*2)*.8;a.rotation.z=Math.sin(t*.9+q)*.5})});
  [[.2,1],[.2,-1],[-.2,1],[-.2,-1]].forEach(p=>{const c=cyl(.03,.28,0x4a8a34,p[0],.12,p[1]*.12,g);c.rotation.x=p[1]*.4});
  const C=[0x5aa040,0x8ab83a,0xc8b040,0x4a9a7a,0x3a8a3a];bewegt(g,t=>{const f=(t*.05)%C.length,a=Math.floor(f),b=(a+1)%C.length;m.color.set(C[a]).lerp(new THREE.Color(C[b]),f-a)});return g}
/* Krokodil (Nilkrokodil): Schuppenreihen, lange Schnauze; o.offen: Maul offen in der Sonne */
const svKrokodil=automerge(function(par,o){o=o||{};const g=grp(0,0,0,par),F=0x5a6a3a,D=0x3e4a28,Y=0xb8b070,k=grp(0,0,0,g);
  sph(1,F,0,.42,0,k,1.6,.36,.7).castShadow=true;sph(1,Y,0,.3,0,k,1.5,.18,.62);for(let i=0;i<9;i++)[-1,1,0].forEach(z=>box(.16,.12,.14,D,-1.3+i*.32,.74,z*.28,k));
  const S=grp(-1.5,.38,0,k);for(let i=0;i<6;i++){const r=.34-i*.05;sph(1,F,-.35-i*.5,0,0,S,.4,r,r*1.3);box(.12,.18-i*.02,.06,D,-.35-i*.5,r+.02,0,S)}
  [[.9,1],[.9,-1],[-.8,1],[-.8,-1]].forEach(p=>{const b=grp(p[0],.3,p[1]*.6,k);const c=cyl(.11,.5,F,0,-.08,p[1]*.2,b);c.rotation.x=p[1]*1.2;box(.26,.06,.2,F,.06,-.26,p[1]*.4,b)});
  const kh=grp(1.55,.42,0,k);sph(.4,F,0,0,0,kh,.9,.6,1);box(1.5,.22,.46,F,.9,-.02,0,kh);box(1.4,.04,.4,0xf2ead2,.9,-.12,0,kh);[-1,1].forEach(z=>{sph(.1,0xd8c040,.05,.22,z*.2,kh);sph(.05,0x1a1414,.1,.25,z*.22,kh);sph(.04,0x2a2a1e,1.55,.12,z*.1,kh);for(let i=0;i<6;i++)cone(.025,.08,0xf6f2e6,.4+i*.2,-.18,z*.21,kh).rotation.x=Math.PI});
  const j=grp(.2,-.14,0,kh);box(1.4,.14,.42,D,.75,-.06,0,j);if(o.offen){j.rotation.z=-.45;box(1.2,.02,.36,0xe0b8a0,.7,.02,0,j)}
  const ph=rnd()*6;g.userData.anim=t=>{S.rotation.y=Math.sin(t*.4+ph)*.15;kh.rotation.y=Math.sin(t*.2+ph)*.05};return g});
/* ---------- Pflanzen (instanziert) ---------- */
/* eigene Formen für inst(): 'akz' Akazienstamm mit drei Ästen (Höhe 1), 'bao' Baobab-Stamm mit Stummelästen (Höhe 1), 'eup' Kandelaber-Euphorbie */
const SV_GEO={};
function svGeoAus(teile){const P=[],N=[];teile.forEach(q=>{const g=q[0].clone().toNonIndexed();g.applyMatrix4(q[1]);const p=g.attributes.position.array,n=g.attributes.normal.array;for(let i=0;i<p.length;i++){P.push(p[i]);N.push(n[i])}});const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(P,3));G.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));G.computeBoundingSphere();return G}
function svMat(px,py,pz,rx,rz,sx,sy,sz){return new THREE.Matrix4().compose(new THREE.Vector3(px,py,pz),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx||0,0,rz||0)),new THREE.Vector3(sx,sy,sz))}
function svGeosBauen(){const C=new THREE.CylinderGeometry(1,1,1,7),K=new THREE.CylinderGeometry(.7,1,1,8);
  /* Akazie: Stamm bis .45, drei schräge Äste bis 1 */
  SV_GEO.rund=new THREE.CylinderGeometry(1,1,1,18);
  SV_GEO.akz=svGeoAus([[C,svMat(0,.24,0,0,0,.055,.5,.055)],[C,svMat(.09,.62,.02,0,-.55,.035,.46,.035)],[C,svMat(-.1,.64,.05,.35,.6,.032,.44,.032)],[C,svMat(-.02,.66,-.11,-.62,0,.03,.44,.03)]]);
  /* Baobab: dicker Flaschenstamm, oben kurze, knorrige Äste */
  SV_GEO.bao=svGeoAus([[K,svMat(0,.32,0,0,0,.34,.64,.34)],[C,svMat(0,.7,0,0,0,.2,.16,.2)],[C,svMat(.16,.82,0,0,-.9,.06,.32,.06)],[C,svMat(-.16,.84,.05,.3,.9,.055,.32,.055)],[C,svMat(.02,.86,.17,.95,0,.05,.3,.05)],[C,svMat(-.03,.86,-.17,-.95,0,.05,.3,.05)],[C,svMat(.05,.9,0,0,-.2,.045,.3,.045)]]);
  /* Euphorbie: kurzer Stamm, nach oben gebogene Arme */
  SV_GEO.eup=svGeoAus([[C,svMat(0,.2,0,0,0,.05,.4,.05)],[C,svMat(0,.62,0,0,0,.06,.5,.06)]].concat([0,1,2,3,4,5].map(i=>{const a=i*1.047;return[C,svMat(Math.cos(a)*.17,.62,Math.sin(a)*.17,Math.sin(a)*-.5,Math.cos(a)*.5,.045,.42,.045)]}),[0,1,2,3,4,5].map(i=>{const a=i*1.047;return[C,svMat(Math.cos(a)*.29,.88,Math.sin(a)*.29,0,0,.045,.3,.045)]})))}
/* Schirmakazie: flache, breite Krone in Schichten; s Größe (1 = etwa 7 hoch) */
function svAkazie(x,z,s,kreise,farbe){s=s||1;const h=7*s,ry=(x*7.3+z*3.1)%6.28;inst('akz',x,0,z,h*.9,h,h*.9,SVF.rinde,ry);const c=farbe||[0x7d9a42,0x6f8f3a,0x8aa24a][Math.abs(Math.round(x+z))%3];
  [[0,0,0,1],[.2,.05,.12,.62],[-.22,.06,-.1,.6],[.04,.1,-.18,.48],[-.06,.12,.16,.42]].forEach((q,i)=>inst('sphT',x+q[0]*h,h*.96+q[1]*h,z+q[2]*h,h*.6*q[3],h*.07,h*.54*q[3],i%2?dk(c,.86):c,ry+i));if(kreise!==false)kreis(x,z,.35*s)}
/* Baobab: s Größe (1 = etwa 10 hoch, Stamm etwa 6 dick); spärliche Krone */
function svBaobab(x,z,s,kreise){s=s||1;const h=10*s,ry=(x*3.7+z*5.3)%6.28;inst('bao',x,0,z,h,h,h,SVF.baobab,ry);for(let i=0;i<6;i++){const a=ry+i*1.05;inst('sph',x+Math.cos(a)*h*.25,h*.98,z+Math.sin(a)*h*.25,h*.13,h*.07,h*.12,[0x6f8f3a,0x7d9a42][i%2],a)}if(kreise!==false)kreis(x,z,3.4*s)}
function svEuphorbie(x,z,s,kreise){s=s||1;const h=5*s;inst('eup',x,0,z,h,h,h,0x5a7a3a,(x+z)%6.28);if(kreise!==false)kreis(x,z,.4*s)}
/* hohes, goldenes Savannengras (Büschel), Dornbusch, kleiner Termitenhügel, Granitfelsen */
function svGras(x,z,h,k){h=h||1.4;const c=[0xd8c070,0xc8ac58,0xb8a450,0xa8a850][k==null?Math.abs(Math.round(x*3+z*7))%4:k];for(let i=0;i<3;i++){const a=i*2.1+x;inst('con',x+Math.cos(a)*.18,h*.5,z+Math.sin(a)*.18,.11,h*(1-i*.12),.11,i?dk(c,.92):c)}}
function svBusch(x,z,s,k){s=s||1;const c=[0x7a8a4a,0x6a7a3e,0x8a9a52][k==null?Math.abs(Math.round(x+z))%3:k];inst('sph',x,.6*s,z,1.2*s,.75*s,1.1*s,c);inst('sph',x+.6*s,.45*s,z+.3*s,.7*s,.5*s,.7*s,dk(c,.9));kreis(x,z,.9*s)}
function svTermiten(x,z,s){s=s||1;inst('sph',x,.3*s,z,1*s,.6*s,1*s,SVF.erdeR);inst('con',x,1.4*s,z,.6*s,2.6*s,.6*s,0xb87444);inst('con',x+.4*s,.9*s,z+.2*s,.3*s,1.4*s,.3*s,0xa86a3e);kreis(x,z,.8*s)}
function svFels(x,z,r,kreise){[[0,0,1,.8],[r*.7,-r*.2,.6,.55],[-r*.6,r*.3,.55,.5],[r*.2,r*.6,.45,.4]].forEach((q,i)=>inst('sphT',x+q[0],r*q[3]*.6,z+q[1],r*q[2],r*q[3],r*q[2]*.9,[0xb4a088,0xa8947c,0xbca890,0x9e8a72][i],x+i));if(kreise!==false)kreis(x,z,r*1.05)}
/* ---------- Bauten ---------- */
/* Haus mit Wellblechdach (Pultdach), Tür, Fenstern, Vordach; schaut nach +z; wand, dach Farben */
function svHaus(par,x,z,w,d,h,wand,dach,ry,o){o=o||{};const g=grp(x,0,z,par);g.rotation.y=ry||0;box(w,h,d,wand,0,h/2,0,g,true);box(w+.1,.35,d+.1,dk(wand,.8),0,.17,0,g);
  const r=box(w+1,.12,d+1.4,dach||SVF.blech,0,h+.35,.2,g,true);r.rotation.x=.12;for(let i=0;i<Math.round(w/.5);i++)box(.06,.08,d+1.4,dk(dach||SVF.blech,.85),-w/2-.4+i*.5,h+.43,.2,g).rotation.x=.12;box(w,.7,.1,wand,0,h+.1,-d/2+.05,g);
  box(1.1,2.3,.08,o.tuer||SVF.blau,o.tx||0,1.15,d/2+.03,g);[-1,1].forEach(q=>{if(Math.abs((o.tx||0)-q*w*.32)<1.1)return;box(1,.9,.08,0x3a4a5a,q*w*.32,1.75,d/2+.03,g);box(1.1,.08,.12,0xf4f0e6,q*w*.32,1.26,d/2+.05,g)});
  if(o.solar)for(let i=0;i<2;i++){const p=box(1.2,.05,.8,0x1f3d78,-w*.2+i*1.3,h+.6,-.2,g);p.rotation.x=.12}
  if(o.veranda){[-1,1].forEach(q=>cyl(.08,2.6,SVF.holz,q*(w/2-.2),1.3,d/2+1.4,g,true));box(w,.1,1.6,dach||SVF.blech,0,2.65,d/2+.8,g).rotation.x=-.08}
  if(!par||par===scene)sperrKasten(x,z,w,d,ry||0);return g}
/* Rundhaus mit Lehmwand und Strohdach (wie es heute noch auf dem Land gebaut wird) */
function svRundhaus(par,x,z,r,h,wand,ry){const g=grp(x,0,z,par);g.rotation.y=ry||0;cyl(r,h,wand||SVF.lehm,0,h/2,0,g,true);cyl(r+.05,.3,dk(wand||SVF.lehm,.8),0,.15,0,g);cone(r*1.35,h*.9,SVF.stroh,0,h+h*.42,0,g,true);cone(r*.3,.4,dk(SVF.stroh,.8),0,h+h*.9,0,g);box(1,2.2,.2,SVF.holzD,0,1.1,r-.02,g);[1,-1].forEach(q=>box(.6,.6,.1,0x3a2a1a,q*r*.7,1.6,r*.7,g).rotation.y=q*.8);return g}
/* ---------- Fahrzeuge ---------- */
/* Safari-Jeep (Geländewagen mit offenem Dach und Sonnendach), fährt nach +x; o.leute: Anzahl Gäste, o.farbe */
function svJeep(par,o){o=o||{};const g=grp(0,0,0,par),F=o.farbe||0x8a8a5a,D=dk(F,.75),k=grp(0,0,0,g);
  box(7.2,1.3,3.2,F,0,1.55,0,k,true);box(2.2,.9,3.1,F,2.6,2.6,0,k).scale.y=.3;box(1.8,.06,3,0x2a2a2e,2.95,1.92,0,k);const sc=box(.08,1.1,2.9,0x9ac8dc,1.9,2.75,0,k);sc.rotation.z=-.3;box(.1,1.2,.1,D,1.95,2.7,1.45,k);box(.1,1.2,.1,D,1.95,2.7,-1.45,k);
  box(.2,.5,3.1,0x2a2a2e,3.65,1.3,0,k);[-1,1].forEach(q=>{sph(.2,0xfff4d0,3.62,1.75,q*1.15,k,.4,1,1);box(7,.12,.12,D,0,2.2,q*1.6,k)});box(.12,1.3,3.2,0x2a2a2e,-3.65,1.55,0,k);
  const rad=new THREE.CylinderGeometry(.75,.75,.5,14),RD=[];[[2.4,1],[2.4,-1],[-2.3,1],[-2.3,-1]].forEach(p=>{const w=new THREE.Mesh(rad,mat(0x24242a));w.rotation.x=Math.PI/2;w.position.set(p[0],.75,p[1]*1.55);k.add(w);const n=cyl(.32,.52,0xb8b8b0,p[0],.75,p[1]*1.55,k);n.rotation.x=Math.PI/2;RD.push(w)});
  const er=cyl(.7,.4,0x24242a,-3.95,1.75,0,k);er.rotation.z=Math.PI/2;
  [[2,1.6],[2,-1.6],[-3.4,1.6],[-3.4,-1.6],[-.6,1.6],[-.6,-1.6]].forEach(p=>box(.12,2.2,.12,D,p[0],3.1,p[1],k));box(6.4,.1,3.6,o.dach||0xe8dcb8,-.7,4.25,0,k,true);
  [[1,0],[-1,0],[-2.6,0]].forEach((p,i)=>box(.7,.7,2.9,0x5a4a3a,p[0]-.2,2.45,0,k));
  const n=o.leute==null?3:o.leute;const P=[[1.0,.7,0],[1.0,-.7,1],[-1.2,.8,2],[-1.2,-.8,3],[-2.8,.8,4],[-2.8,-.8,5]];for(let i=0;i<Math.min(6,n+1);i++){const p=P[i],m=svMensch(p[0],p[2],Math.PI/2,(o.i||0)+i,i===0?{ranger:1,sitzt:1,y:2.8}:{gast:1,sitzt:1,y:2.8,fernglas:i===2},k);if(i>0&&i%2)m.ar.rotation.x=-2.5}
  g.userData.raeder=RD;bewegt(g,t=>{if(g.userData.faehrt)RD.forEach(w=>{w.rotation.y=t*3})});return g}
/* Heißluftballon mit Korb und Brenner; farben [a,b] */
function svBallon(par,a,b,leute){const g=grp(0,0,0,par);sph(5.2,a,0,9.6,0,g,1,1.15,1);for(let i=0;i<4;i++){const q=sph(5.26,b,0,9.6,0,g,.2,1.16,1.006);q.rotation.y=i*.785}const u=cone(3.9,4.6,a,0,5.2,0,g);u.rotation.x=Math.PI;cyl(.5,.4,0x3a3a3e,0,3.0,0,g);
  [-1,1].forEach(s=>[-1,1].forEach(q=>box(.05,2.4,.05,0x6a5a4a,s*.9,1.9,q*.9,g)));box(2,1.4,2,0x9a6a3a,0,.7,0,g,true);for(let i=0;i<Math.min(3,leute==null?2:leute);i++)svMensch(-.5+i*.5,(i%2-.5)*.6,0,i+3,{gast:1,s:1,y:.4},g);
  const fl=new THREE.Mesh(gCone,new THREE.MeshBasicMaterial({color:0xffb040}));fl.scale.set(.25,.9,.25);fl.position.y=3.5;g.add(fl);bewegt(fl,t=>{fl.scale.y=.5+Math.max(0,Math.sin(t*2))*.7});return g}
/* ---------- Maskottchen: Erdmännchen Emil mit Safarihut und Fernglas (etwa 2,2 hoch), schaut nach +x ---------- */
/* ==================== Bausteine des Hafens (Kürzel hf) ==================== */
const HFF={ziegel:0xa4472f,ziegelD:0x7e3626,ziegelH:0xb85a3e,kupfer:0x5f9e86,kupferD:0x4a8270,kai:0x8e8a84,kaiD:0x6c6964,kaiH:0xa8a49c,pflaster:0xb4aea4,stahl:0x6a7a84,stahlD:0x4a565e,gruen:0x3e6658,gruenD:0x2f5246,rost:0x9a4a2a,weiss:0xf2f0ea,marine:0x1f3a68,rot:0xc8342a,gelb:0xf2c02a,orange:0xf07a1e,holz:0x8a5a32,holzD:0x5e3c22,teer:0x2e2a28,gras:0x7fa856,sand:0xe6d6a8,glas:0x5a7a90};
/* Farben für Container, Boote, Fahnen */
const HFB=[0xc8342a,0x1f5aa8,0x2f8a4a,0xf2a02a,0x6a6a72,0x1a8a9a,0x8a3a8a,0xe0c02a];
/* Mensch am Hafen: wie svMensch, dazu o.helm (Schutzhelm, Farbe), o.muetze (Schirmmütze, Farbe), o.matrose (weiße Mütze mit blauem Band), o.weste (Warnweste, Farbe) */
function hfMensch(x,z,rot,i,o,par){o=o||{};const m=svMensch(x,z,rot,i,Object.assign({},o,{weste:null}),par),k=m.kopf;
  if(o.weste){const w=cyl(.39,.62,o.weste,0,1.42,0,m.g);w.scale.z=.33;box(.8,.06,.3,0xe8e8e0,0,1.3,.02,m.g);box(.8,.06,.3,0xe8e8e0,0,1.56,.02,m.g)}
  if(o.helm){sph(.56,o.helm,0,.12,0,k,1,.72,1);cyl(.62,.05,o.helm,0,.14,.04,k)}
  else if(o.muetze){cyl(.5,.22,o.muetze,0,.38,0,k);cyl(.52,.05,0x1a1a1e,0,.3,0,k);box(.5,.05,.34,0x1a1a1e,0,.3,.52,k)}
  else if(o.matrose){cyl(.48,.14,0xf6f6f2,0,.42,0,k);cyl(.5,.08,0x1f3a68,0,.34,0,k)}
  return m}
/* Mensch im Ort (lokale Koordinaten) mit Hindernis */
function hfR(R,lx,lz,rot,i,o){o=o||{};const m=hfMensch(lx,lz,rot,i,o,R.g);if(!o.y&&!o.sitzt)R.k(lx,lz,.5*(svO(i,o).s));return m}
/* Mensch geht im Ort eine feste Runde (lokale Punkte) */
function hfLaeufer(R,pts,v,ph,i,o){const B=bahn(pts),w=grp(0,0,0,R.g),m=hfMensch(0,0,Math.PI/2,i,o,w);bewegt(w,t=>{const p=B.at(t*v+ph);w.position.set(p[0],0,p[1]);w.rotation.y=Math.atan2(-p[3],p[2]);const q=Math.sin(t*v*3.2+ph)*.55;m.bl.rotation.x=q;m.br.rotation.x=-q});return m}
/* Poller (Kai), Welt oder Gruppe; mit Hindernis nur in der Welt */
function hfPoller(x,z,par,ohneKreis){const g=grp(x,0,z,par||scene);cyl(.32,.7,HFF.teer,0,.35,0,g,true);sph(.38,HFF.teer,0,.74,0,g,1,.45,1);if(!par&&!ohneKreis)kreis(x,z,.4);return g}
/* Rumpf eines Schiffs (zeigt nach +x, Bug vorn): Länge L, Breite B, Höhe H über dem Wasser; Farbe oben f, unten u (Wasserlinie rot) */
function hfRumpf(par,L,B,H,f,u){const g=grp(0,0,0,par),k=L*.22;box(L-k,H,B,f,-k/2,H/2,0,g,true);
  const bug=new THREE.Shape();bug.moveTo(0,-B/2);bug.lineTo(k,0);bug.lineTo(0,B/2);const geo=new THREE.ExtrudeGeometry(bug,{depth:H,bevelEnabled:false});geo.rotateX(-Math.PI/2);mesh(geo,f,L/2-k,0,0,1,1,1,g,true);
  box(L-k+.02,.35,B+.04,u||HFF.rot,-k/2,.17,0,g);box(L-k+.02,.12,B+.04,HFF.weiss,-k/2,H-.06,0,g);box(L-k,.08,B-.3,0x9a8a74,-k/2,H+.02,0,g);return g}
/* Barkasse (kleines Hafenboot mit Sonnendach), zeigt nach +x; leute = Zahl der Fahrgäste */
function hfBarkasse(par,f,leute){const g=grp(0,0,0,par),r=hfRumpf(g,9,2.8,.9,f||HFF.marine,HFF.rot);box(2,1.5,2.2,HFF.weiss,2.2,1.65,0,g,true);box(1.6,.7,2.24,HFF.glas,2.4,1.9,0,g);
  [[-3.2,1.2],[-3.2,-1.2],[.9,1.2],[.9,-1.2]].forEach(p=>cyl(.06,1.6,0xd8d8d0,p[0],1.7,p[1],g));box(4.6,.1,2.7,HFF.weiss,-1.2,2.5,0,g);for(let i=0;i<5;i++)box(.9,.1,2.72,i%2?HFF.rot:HFF.weiss,-3.1+i*.95,2.56,0,g);
  for(let i=0;i<(leute||0);i++){const m=hfMensch(-2.8+(i%4)*1.1,(i<4?-.6:.6),i<4?0:Math.PI,i+3,{s:i%3?1.3:1,gast:1,sitzt:1,y:.6},g);m.g.position.y=.55}
  return g}
/* Schlepper (rot-schwarz, hohes Steuerhaus, dicke Fender), zeigt nach +x */
function hfSchlepper(par){const g=grp(0,0,0,par);hfRumpf(g,11,4,1.5,0x2a2a2e,HFF.rot);box(3,2.2,3,HFF.rot,.6,2.6,0,g,true);box(2.4,.8,3.02,HFF.glas,.8,3.3,0,g);box(3.4,.16,3.4,HFF.weiss,.6,3.8,0,g);
  cyl(.4,1.8,HFF.gelb,-1.6,2.8,0,g);cyl(.42,.3,0x1a1a1e,-1.6,3.8,0,g);for(let i=0;i<7;i++){const c=cyl(.28,.5,0x1a1a1e,-4.2+i*1.3,1,2.02,g);c.rotation.x=Math.PI/2;const d=cyl(.28,.5,0x1a1a1e,-4.2+i*1.3,1,-2.02,g);d.rotation.x=Math.PI/2}
  const bf=new THREE.Mesh(new THREE.TorusGeometry(1.2,.35,6,10,Math.PI),mat(0x1a1a1e));bf.position.set(5.6,1,0);bf.rotation.y=Math.PI/2;bf.rotation.x=0;g.add(bf);return g}
/* Container (6 lang, 2,6 hoch, 2,5 breit) mit Rippen; zeigt nach +x */
function hfContainer(par,x,y,z,f,ry,lang){const L=lang?12:6,g=grp(x,y,z,par);g.rotation.y=ry||0;box(L,2.6,2.5,f,0,1.3,0,g,true);for(let i=0;i<Math.round(L/1.2);i++)box(.12,2.3,2.56,dk(f,.82),-L/2+.6+i*1.2,1.3,0,g);box(.06,2.4,2.3,dk(f,.7),L/2+.02,1.3,0,g);return g}
/* Backsteinhaus (lokal in par, Vorderseite +z): Fenster mit hellen Rahmen, Tür, Giebeldach oder flach; o: {stock, dach, tuer, giebel(true), farbe} */
function hfHaus(par,x,z,w,d,o){o=o||{};const st=o.stock||3,h=st*3.2,g=grp(x,0,z,par);g.rotation.y=o.rot||0;const f=o.farbe||HFF.ziegel;box(w,h,d,f,0,h/2,0,g,true);box(w+.1,.5,d+.1,HFF.kaiD,0,.25,0,g);
  for(let s=0;s<st;s++)for(let i=0;i<Math.max(1,Math.floor(w/2.6));i++){const fx=-w/2+1.3+i*((w-2.6)/Math.max(1,Math.floor(w/2.6)-1)||0);if(s===0&&Math.abs(fx)<1.2&&o.tuer!==false)continue;[1,-1].forEach(sd=>{box(1.1,1.6,.1,0xeae2d0,fx,1.9+s*3.2,sd*(d/2+.02),g);box(.86,1.36,.12,HFF.glas,fx,1.9+s*3.2,sd*(d/2+.03),g)})}
  if(o.tuer!==false){box(1.5,2.6,.14,HFF.gruenD,0,1.3,d/2+.04,g);box(1.9,.3,.2,HFF.ziegelD,0,2.75,d/2+.06,g)}
  for(let s=1;s<st;s++)box(w+.08,.18,d+.08,HFF.ziegelD,0,s*3.2,0,g);
  if(o.giebel!==false)deDach(g,0,h,0,w,d,d*.5,o.dach||HFF.kupfer,f);else box(w+.3,.3,d+.3,HFF.kaiD,0,h+.15,0,g);return g}
/* Laterne am Kai (schwarzer Mast, zwei Arme) */
function hfLaterne(x,z,par){const g=grp(x,0,z,par||scene);cyl(.12,4.4,0x22262a,0,2.2,0,g,true);box(1.4,.08,.08,0x22262a,0,4.3,0,g);[-.7,.7].forEach(q=>{box(.36,.46,.36,0x22262a,q,4.0,0,g);foLeucht(g,gBox,0xfff2c0,q,3.98,0,.28,.34,.28)});if(!par)kreis(x,z,.3);return g}
/* Bank aus Holzlatten mit Eisenfüßen (Welt) */
function hfBank(x,z,rot){const g=grp(x,0,z);g.rotation.y=rot||0;for(let i=0;i<4;i++)box(2.6,.08,.16,HFF.holz,0,.62,-.25+i*.17,g,i===0);for(let i=0;i<3;i++)box(2.6,.16,.07,HFF.holz,0,.85+i*.2,-.34,g);[-1.1,1.1].forEach(q=>box(.1,.62,.62,0x22262a,q,.31,0,g));sperrKasten(x,z,2.7,.8,rot||0);return g}
/* Möwe (fliegt eine Runde): Rumpf weiß, Flügel grau mit schwarzen Spitzen, gelber Schnabel */
function hfMoewe(cx,cz,r,y,ph,v){const g=grp(0,y,0);g.userData.keep=1;sph(.3,0xf6f6f2,0,0,0,g,1.6,.7,.7);sph(.17,0xf6f6f2,.42,.1,0,g);cone(.05,.22,0xf2c02a,.62,.08,0,g).rotation.z=-1.57;
  const fl=[-1,1].map(s=>{const f=grp(0,.05,s*.12,g);box(.5,.04,1.1,0xb8bcc0,0,0,s*.55,f);box(.3,.05,.3,0x1a1a1e,-.08,0,s*1.05,f);return f});g.scale.setScalar(1.5);
  bewegt(g,t=>{const a=t*v+ph;g.position.set(cx+Math.cos(a)*r,y+Math.sin(t*.7+ph)*1.5,cz+Math.sin(a)*r);g.rotation.y=-a-(v>0?0:Math.PI);fl.forEach((f,i)=>{f.rotation.x=(i?1:-1)*Math.sin(t*5+ph)*.5})});return g}
/* Möwe sitzt (auf Poller, Dach, Geländer); y = Höhe */
function hfMoeweSitzt(par,x,y,z,ry){const g=grp(x,y,z,par);g.rotation.y=ry||0;sph(.28,0xf6f6f2,0,.32,0,g,1.3,.85,.8);sph(.18,0xf6f6f2,.3,.55,0,g);cone(.045,.2,0xf2c02a,.5,.52,0,g).rotation.z=-1.57;[-1,1].forEach(s=>box(.5,.06,.06,0xb8bcc0,-.05,.4,s*.22,g));[-.08,.08].forEach(q=>cyl(.025,.3,0xe8a040,0,.12,q,g));sph(.03,0x1a1a1e,.38,.6,.1,g);sph(.03,0x1a1a1e,.38,.6,-.1,g);return g}
/* Schiffskatze Hanne (Maskottchen): rot getigert, weiße Matrosenmütze mit blauem Band, blaues Halstuch; schaut nach +x */
function hanne0(par){const g=vier(par,{f:0xe0904a,w:0xf6efe2,d:0x3a2a1e,sc:0xf6efe2,h:.42,bl:.42,bh:.2,bw:.17,lr:.04,bauch:1,na:.9,nl:.15,nr:.1,hr:.17,hl:1.15,ht:.9,gr:0,oh:.9,tr:.06,tl:5,tw:1.4,
  x:(g,kh,tl)=>{cyl(.17,.07,0xf6f6f2,.05,.2,0,kh);cyl(.18,.03,0x1f3a68,.05,.17,0,kh);sph(.05,0x1f3a68,.05,.25,0,kh);const h=cone(.16,.12,0x2f6fd0,.38,-.07,0,g.children[0]?g:g);h.position.set(.36,.56,0);h.rotation.z=Math.PI;
    for(let i=0;i<4;i++)box(.42,.03,.05,0xb86a2a,-.1+i*.12,.6,0,g).rotation.y=1.57}});return g}
const hanneM=automerge(hanne0);
/* ---------- Eingang (Süden): Hafentor aus Backstein mit zwei Türmen (grüne Kupferhauben), Bogen mit dem Spielnamen, Anker, Poller, Hanne auf einem Poller ---------- */
const BHF={x:0,z:184};
function eingangBauen(){const X=BHF.x,Z=200;scheibe(X,181,13.5,FARBEN.platz,.07);
  for(let i=0;i<70;i++){const a=i*2.4,q=Math.sqrt(i/70)*12.4;inst('box',X+Math.cos(a)*q,.09,181+Math.sin(a)*q,.9,.04,.9,[0xa8a298,0xbcb6ac,0x9a948a][i%3],a)}
  /* zwei Türme */
  [-1,1].forEach(s=>{const g=grp(X+s*7.4,0,Z-1);box(4,9,4,HFF.ziegel,0,4.5,0,g,true);box(4.2,.4,4.2,HFF.ziegelD,0,9.1,0,g);for(let j=0;j<3;j++)box(4.3,.22,4.3,HFF.ziegelD,0,2.2+j*2.4,0,g);
    [1,-1].forEach(sd=>{box(1,1.8,.12,0xeae2d0,0,6.8,sd*2.04,g);box(.76,1.56,.14,HFF.glas,0,6.8,sd*2.05,g)});const d=cone(3.1,4.2,HFF.kupfer,0,11.4,0,g,true);d.rotation.y=Math.PI/4;cyl(.06,1.4,0x22262a,0,13.9,0,g);sph(.22,HFF.gelb,0,14.6,0,g);sperrKasten(X+s*7.4,Z-1,4.2,4.2,0)});
  /* Bogen über dem Weg mit Namensbrett */
  box(10.8,1.8,2,HFF.ziegel,X,8.3,Z-1,scene,true);box(11,.3,2.2,HFF.ziegelD,X,9.3,Z-1,scene);for(let i=0;i<7;i++){const a=Math.PI*(i+.5)/7;box(.9,.5,2.04,i%2?HFF.ziegelH:HFF.ziegel,X+Math.cos(a)*-4.6,7.2+Math.sin(a)*.6,Z-1,scene).rotation.z=a-Math.PI/2}
  box(9.2,1.7,.2,HFF.marine,X,8.3,Z-2.1,scene);const s=schildText(CONFIG.spielname,'#f6f0dc',8.8,1.5,CONFIG.spielname.length>14?44:56);s.position.set(X,8.3,Z-2.22);s.rotation.y=Math.PI;scene.add(s);
  /* Anker über dem Bogen (Vorderseite), Rettungsringe an den Türmen */
  {const g=grp(X,10.6,Z-2.1);cyl(.14,2.2,0x2a2e32,0,0,0,g);const r=new THREE.Mesh(new THREE.TorusGeometry(.32,.07,6,12),mat(0x2a2e32));r.position.y=1.2;g.add(r);const b=new THREE.Mesh(new THREE.TorusGeometry(1,.13,6,14,Math.PI),mat(0x2a2e32));b.rotation.z=Math.PI;b.position.y=-.4;g.add(b);[-1,1].forEach(q=>cone(.2,.4,0x2a2e32,q*1,-.2,0,g).rotation.z=q*-.6);box(1.2,.12,.12,0x2a2e32,0,.75,0,g)}
  [-1,1].forEach(sd=>{const r=new THREE.Mesh(new THREE.TorusGeometry(.75,.22,6,14),mat(0xf26a2a));r.position.set(X+sd*7.4,3.6,Z-3.05);scene.add(r);for(let i=0;i<4;i++)box(.22,.46,.48,0xf6f6f2,X+sd*7.4+Math.cos(i*1.571)*.75,3.6+Math.sin(i*1.571)*.75,Z-3.05,scene).rotation.z=i*1.571});
  /* niedrige Kaimauer mit Eisengeländer zu beiden Seiten */
  [-1,1].forEach(sd=>{for(let i=0;i<4;i++){const x=X+sd*(12+i*5.6),z=Z+.2+i*i*.3,g=grp(x,0,z);box(5.6,1.1,1,HFF.ziegel,0,.55,0,g,true);box(5.7,.14,1.1,HFF.kaiH,0,1.15,0,g);for(let j=0;j<6;j++)cyl(.05,1.1,0x22262a,-2.5+j*1,1.75,0,g);box(5.6,.08,.08,0x22262a,0,2.3,0,g);sperrKasten(x,z,5.7,1.2,0)}});
  /* Hanne auf einem Poller, Kinder winken; Hafenlotsin begrüßt Gäste */
  {const x=X-7.6,z=180.4;hfPoller(x,z,null,true);kreis(x,z,.6);const b=hanneM(scene);b.position.set(x,.95,z);b.rotation.y=-.6;b.scale.setScalar(2.4);leben(b);
    [[3.9,3.2,-2.3,4],[.7,4.8,-3.1,7],[-2.7,4.3,-3.6,2]].forEach((p,i)=>{const k=hfMensch(x+p[0],z+p[1],p[2],p[3],{s:1,ruck:SVB[i*3%8]},scene);kreis(x+p[0],z+p[1],.5);if(i<2)armSchwung(k,i?'al':'ar',2.5,.4,4,i)})}
  {const m=hfMensch(X+6.4,178.4,-2.1,1,{muetze:HFF.marine,j:HFF.marine,h:0x1a2238},scene);kreis(X+6.4,178.4,.6);bewegt(m.ar,t=>{m.ar.rotation.x=-2.3-Math.sin(t*2)*.3});[[8.4,177.2,-1.9,2],[9.6,178.8,-1.8,5],[8.8,180.6,-2.2,8]].forEach((p,i)=>{hfMensch(X+p[0],p[1],p[2],p[3],{gast:1,s:i===1?1:1.3,ruck:SVB[(i*3+1)%8]},scene);kreis(X+p[0],p[1],.5)})}
  hfBank(X+10.6,184.6,-Math.PI/2-.3);hfMensch(X+10.5,184.2,-Math.PI/2-.3,10,{gast:1,sitzt:1,y:.67},scene);
  [[-13.6,175],[14,174]].forEach(p=>baum(X+p[0],p[1],0,.9));[[-4.9,190.2],[4.9,190.2],[-10.6,185.6],[11.8,177.6]].forEach(p=>inst('sphT',X+p[0],.5,p[1],1,.7,1,0x4f8a3e));
  [[-9.8,173.2],[9.8,173.2]].forEach(p=>hfLaterne(X+p[0],p[1]))}
/* Pfosten mit Licht am Weg (für die Kleinteile an den Wegen) */
function svSolarLampe(x,z){return hfLaterne(x,z)}
/* ---------- Ausgang (Norden): zwei Backsteinpfeiler mit Laternen, Eisentor mit Anker ---------- */
function torBauen(){const g=grp(0,0,TORZ);g.userData.keep=1;[-1,1].forEach(s=>{box(2.4,6.2,2.4,HFF.ziegel,s*5.9,3.1,0,g,true);box(2.7,.4,2.7,HFF.kaiH,s*5.9,6.4,0,g);box(.8,1,.8,0x22262a,s*5.9,7.1,0,g);foLeucht(g,gBox,0xfff2c0,s*5.9,7.1,0,.6,.7,.6);cone(.6,.5,0x22262a,s*5.9,7.85,0,g)});
  box(9.4,1.2,.4,HFF.marine,0,6.6,.2,g,true);const sc=schildText('Ausgang','#f6f0dc',5.2,1.05);sc.position.set(0,6.6,.42);g.add(sc);
  const fl=[-1,1].map(s=>{const p=grp(s*4.7,0,0,g);for(let i=0;i<9;i++)cyl(.06,4.2,0x22262a,s*-(.25+i*.5),2.3,0,p);[.5,2.3,4.3].forEach(y=>box(4.6,.14,.14,0x22262a,s*-2.3,y,0,p));const r=new THREE.Mesh(new THREE.TorusGeometry(.7,.08,6,14),mat(HFF.gelb));r.position.set(s*-2.3,2.3,.1);p.add(r);box(.12,1.2,.12,HFF.gelb,s*-2.3,2.3,.1,p);return p});
  kreis(-5.9,TORZ,1.6);kreis(5.9,TORZ,1.6);return {g,fl,offen:0}}
/* ---------- Hafenfest am Abend: Bühne mit Segeldach (Geschafft!), Wimpelketten, Stände, Musik und Tanz ---------- */
function festplatzBauen(){const z0=FEST.z;scheibe(FEST.x,z0,20,FARBEN.platz,.08);
  for(let i=0;i<24;i++){const a=i/24*6.283+.13;inst('box',Math.cos(a)*17.6,.1,z0+Math.sin(a)*17.6,1.5,.05,1.5,[0xa8a298,0xc8c0b4][i%2],-a)}
  const bue=grp(0,0,z0-13);box(16.4,1,6.4,HFF.holzD,0,.5,0,bue,true);box(16.6,.16,6.6,HFF.holz,0,1.02,0,bue);for(let i=0;i<9;i++)box(1.6,.14,6.3,i%2?0xa8784a:HFF.holz,-7.2+i*1.8,1.1,0,bue);
  [[-7.8,-2.6],[7.8,-2.6],[-7.8,2.8],[7.8,2.8]].forEach(p=>cyl(.22,7,0xd8d8d0,p[0],4.5,p[1],bue,true));
  /* Segeldach aus zwei Dreiecken (weiß und blau) */
  [[-1,0xf6f6f2],[1,0x2f6fd0]].forEach(q=>{const s=new THREE.Shape();s.moveTo(0,0);s.lineTo(q[0]*8.2,0);s.lineTo(0,3.4);const m=new THREE.Mesh(new THREE.ShapeGeometry(s),new THREE.MeshLambertMaterial({color:q[1],side:THREE.DoubleSide}));m.position.set(0,8,2.8);m.rotation.x=-1.2;bue.add(m)});cyl(.18,10.4,0xd8d8d0,0,5.2,-2.85,bue);deStab(bue,[0,10.3,-2.85],[0,9.2,-.4],.04,0xd8d8d0);
  box(11.4,4,.2,HFF.marine,0,3.9,-2.55,bue);for(let i=0;i<12;i++)box(.9,.9,.22,[0xd8402e,0xf0b82a,0x2f8fd0,0xf6f6f2][i%4],-5+i*.9,5.6,-2.5,bue).rotation.z=.785;const gs=schildText('Geschafft!','#fff0b0',9,2);gs.position.set(0,3.8,-2.4);bue.add(gs);sperrKasten(0,z0-13,17,6.8,0);
  /* Shanty-Chor und Musik auf der Bühne */
  [[-7,1,0],[-5.4,1.8,1],[5.4,1.8,2],[7,1,3]].forEach((p,i)=>{const m=hfMensch(p[0],p[1],0,i*2+1,{s:1.3,matrose:1,j:[0x1f3a68,0xf6f6f2][i%2]},bue);m.g.position.y=1.17;armSchwung(m,'ar',1.2,.35,3+i*.4,i);armSchwung(m,'al',.6,.25,2.6,i+1)});
  /* Masten mit Lichterketten und Wimpeln */
  [[-17,-6],[17,-6],[-15,9],[15,9]].forEach(p=>{cyl(.14,7,0xd8d8d0,p[0],3.5,z0+p[1],scene,true);kreis(p[0],z0+p[1],.3)});
  for(let s=-1;s<=1;s+=2)for(let i=0;i<14;i++){const t=i/13,z=z0-6+t*15,xx=s*(17-Math.sin(t*Math.PI)*2),yy=6.6-Math.sin(t*Math.PI)*1.4;foLeucht(scene,gSph,[0xfff29a,0xffb0a0,0xa8e8ff,0xc8f0a0][i%4],xx,yy,z,.2);const w=cone(.3,.6,HFB[i%8],xx,yy-.5,z,scene);w.rotation.x=Math.PI}
  /* Stände mit gestreiften Markisen: Fischbrötchen, Eis, Zuckerwatte, Limonade */
  [[-11,8],[11,8],[-10,14],[10,14]].forEach((p,k)=>{const g=grp(p[0],0,z0+p[1]);g.rotation.y=p[0]<0?.4:-.4;box(4,1,1.6,HFF.weiss,0,.5,0,g,true);box(4.1,.1,1.7,HFF.holz,0,1.02,0,g);[-1.9,1.9].forEach(q=>cyl(.06,2.6,0xd8d8d0,q,2.3,.7,g));for(let i=0;i<6;i++){const m=box(.72,.08,2,i%2?HFF.weiss:HFB[k],-1.8+i*.72,3.4,.3,g);m.rotation.x=.25}
    [-1.2,0,1.2].forEach((q,j)=>sph(.28,[0xf2c02a,0xf27ab0,0xf6f6f2,0x8ad0f0][(k+j)%4],q,1.3,0,g));kreis(p[0],z0+p[1],2);hfMensch(0,-1.4,0,k+5,{s:1.3},g)});
  /* Tische und Bänke mit Gästen, Lichterkette darüber */
  [[-12.5,-1],[12.5,-1],[-13,3.5],[13,3.5]].forEach((p,i)=>{const x=p[0],z=z0+p[1];tischL(scene,x,z,3.2,1.2,0x9a6a3a,0);[-1,1].forEach(s=>{const b=grp(x,0,z+s*1.25);box(3.2,.1,.5,HFF.holz,0,.5,0,b);[-1.3,1.3].forEach(q=>box(.1,.5,.4,HFF.holzD,q,.25,0,b));const m=hfMensch(x+(s>0?-.7:.8),z+s*1.25,s>0?Math.PI:0,i*2+(s>0?1:2),{sitzt:1,y:.55,gast:1,s:(i+s)%2?1:1.3},scene);armSchwung(m,'ar',1.2,.25,2+i*.3,i)});sperrKasten(x,z,3.4,3.2,0);[0,1,2].forEach(j=>sph(.18,[0xf2c02a,0xf27ab0,0x8ad0f0][(i+j)%3],x-1+j,1.15,z,scene))});
  for(let i=0;i<12;i++){const t=i/11,x=-14+t*28,y=5.2-Math.sin(t*Math.PI)*.9;foLeucht(scene,gSph,[0xfff29a,0xffb0a0,0xa8e8ff,0xc8f0a0][i%4],x,y,z0+1.2,.18)}
  /* Tanz im Kreis */
  (function(){const ring=grp(3.6,0,z0+9);ring.userData.keep=1;for(let i=0;i<8;i++){const a=i/8*6.283,m=hfMensch(Math.cos(a)*3.4,Math.sin(a)*3.4,-a,i+2,{s:i%2?1:1.3},ring);m.al.rotation.x=-.5;m.ar.rotation.x=-.5}bewegt(ring,t=>{ring.rotation.y=-t*.35;ring.position.y=Math.abs(Math.sin(t*3))*.15});kreis(3.6,z0+9,1)})();
  /* Anker als Denkmal und Rettungsboot auf dem Platz */
  {const x=-6,z=z0+6,g=grp(x,0,z);box(2,.5,2,HFF.kaiH,0,.25,0,g,true);cyl(.16,3,0x2a2e32,0,1.9,0,g);const b=new THREE.Mesh(new THREE.TorusGeometry(1.1,.15,6,14,Math.PI),mat(0x2a2e32));b.rotation.z=Math.PI;b.position.y=1.2;g.add(b);box(1.4,.14,.14,0x2a2e32,0,3,0,g);kreis(x,z,1.3)}
  for(let i=0;i<36;i++){const a=i/36*6.283;if(Math.sin(a)>.85||Math.cos(a)<-.8&&Math.sin(a)>-.15&&Math.sin(a)<.35)continue;inst('sphT',Math.cos(a)*21.5,.6,z0+Math.sin(a)*21.5,1.1,.9,1.1,0x4f8a3e)}
  [[-7.2,-7.4,.3,0],[7.2,-7.4,-.3,1],[-9.4,-7,.6,2],[-11,6.4,Math.PI,3],[11,6.4,Math.PI,4],[-10,15.6,0,5],[10,15.6,0,6],[12.8,13.6,-1.6,7]].forEach((p,i)=>{const m=hfMensch(p[0],z0+p[1],p[2],p[3],{gast:i%3===0,matrose:i===6},scene);kreis(p[0],z0+p[1],.5);armSchwung(m,i%2?'al':'ar',1.2+(i%3)*.5,.35,2+i%3,i)})}
/* ---------- Fußgängertunnel: Röhre mit Glasdach über dem Becken (man sieht hinein), Kacheln, Lampen; an beiden Ufern ein runder Eingangsbau mit Kupferkuppel ---------- */
function hfTunnel(){if(!TUNNEL.length)return;const a=TUNNEL[0],b=TUNNEL[1],dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz),th=Math.atan2(dx,dz),cx=(a[0]+b[0])/2,cz=(a[1]+b[1])/2,g=grp(cx,0,cz);g.rotation.y=th;
  const W=4.8,iL=L-12;box(W+1.2,.3,iL,0xd8d2c4,0,.12,0,g,true);for(let i=0;i<Math.floor(iL/1.2);i++)box(W,.04,.5,i%2?0xc8c0b0:0xe8e2d4,0,.29,-iL/2+.6+i*1.2,g);
  [-1,1].forEach(s=>box(.4,1.2,iL,0xe8e2d4,s*(W/2+.4),.7,0,g,true));for(let i=0;i<Math.floor(iL/3);i++){const z=-iL/2+1.5+i*3;const r=new THREE.Mesh(new THREE.TorusGeometry(W/2+.5,.1,5,12,Math.PI),mat(HFF.stahlD));r.position.set(0,1.2,z);g.add(r);if(i%2===0)foLeucht(g,gBox,0xfff2c0,-W/2+.3,1.6,z,.2,.3,.2)}
  const gl=new THREE.Mesh(new THREE.CylinderGeometry(W/2+.5,W/2+.5,iL,14,1,true,-Math.PI/2,Math.PI),GLAS=GLAS||new THREE.MeshLambertMaterial({color:0xcfeaf5,transparent:true,opacity:.28,depthWrite:false}));gl.rotation.set(-Math.PI/2,0,0);gl.position.set(0,1.2,0);g.add(gl);
  [a,b].forEach((p,k)=>{const e=grp(0,0,(k?1:-1)*(L/2-3.6),g);for(let i=0;i<10;i++){const an=i/10*6.283;if(Math.abs(Math.sin(an))>.82)continue;box(1.6,4.2,.6,HFF.ziegel,Math.cos(an)*3.2,2.1,Math.sin(an)*3.2,e,true).rotation.y=-an+Math.PI/2}
    cyl(3.6,.4,HFF.ziegelD,0,4.4,0,e);const d=sph(3.5,HFF.kupfer,0,4.5,0,e,1,.75,1);d.castShadow=true;sph(.4,HFF.gelb,0,7.3,0,e)});
  const cs=Math.cos(th),sn=Math.sin(th),P=(lx,lz)=>[cx+lx*cs+lz*sn,cz-lx*sn+lz*cs];[-1,1].forEach(s=>{const p=P(s*(W/2+.4),-iL/2-1),q=P(s*(W/2+.4),iL/2+1);sperrLinie(p[0],p[1],q[0],q[1],.3)});
  [a,b].forEach((p,k)=>{const zc=(k?1:-1)*(L/2-3.6);for(let i=0;i<10;i++){const an=i/10*6.283;if(Math.abs(Math.sin(an))>.82)continue;const q=P(Math.cos(an)*3.2,zc+Math.sin(an)*3.2);kreis(q[0],q[1],.9)}});
  BRUECKEN.push([cx,cz,L])}
/* Bewegliche Brücken: sperrt beide Enden, solange die Brücke offen ist. enden: [[x1,z1,x2,z2],..] in Weltkoordinaten. Rückgabe: Funktion(offen), jedes Bild aufrufen.
   Erst ab Spielstart, weil beim Bauen alle Bewegungen probeweise laufen und die Sperrlinien dabei umgebaut werden */
function hfBrueckenSperre(enden){const L=enden.map(e=>({x1:e[0],z1:e[1],x2:e[2],z2:e[3],r:.2}));let zu=false;
  return offen=>{let an=false;try{an=!!gestartet}catch(e){}const soll=an&&!!offen;if(soll===zu)return;zu=soll;L.forEach(l=>{const i=sperrLinien.indexOf(l);if(soll&&i<0)sperrLinien.push(l);if(!soll&&i>=0)sperrLinien.splice(i,1)})}}
/* Steht gerade jemand (Besucherin oder Besucher) im Umkreis r? */
function hfBesuchDa(x,z,r){try{return besucher.some(f=>Math.hypot(f.g.position.x-x,f.g.position.z-z)<r)}catch(e){return false}}
/* Stellen, an denen ein Weg das Wasser im Gebiet eines Orts mit eigener Brücke kreuzt (Hubbrücke, Schleuse, Klappbrücke): [x,z,Wegrichtung x,z,Breite,Ortsname] */
const HF_QUER=[];const HF_EIGEN=['Hubbrücke','Schleuse','Fleet mit Klappbrücke'];
/* Kaimauer entlang eines Wasserbands s (Breite w): Steinkante, dunkle Mauer zum Wasser, Hindernis an beiden Ufern außer an Brücken */
function hfKai(s,w,br,farbe,breit){wegBand(s,w+(breit||3),farbe,.056);wegBand(s,w+.5,HFF.kaiD,.07);wegBand(s,w,WASSER,.082);wegBand(s.filter(p=>!BACHS.some(b=>b.some(q=>Math.hypot(q[0]-p[0],q[1]-p[1])<13))),w*.5,0x3e6e9a,.088);const r=w/2+.15;
  for(let i=0;i<s.length-1;i++){const gap=Math.max(3.9,w/2+3.2);if(br.some(q=>Math.hypot(s[i][0]-q[0],s[i][1]-q[1])<gap||Math.hypot(s[i+1][0]-q[0],s[i+1][1]-q[1])<gap)){if(br.some(q=>Math.hypot(s[i][0]-q[0],s[i][1]-q[1])<2.7||Math.hypot(s[i+1][0]-q[0],s[i+1][1]-q[1])<2.7))continue;const dx=s[i+1][0]-s[i][0],dz=s[i+1][1]-s[i][1],L=Math.hypot(dx,dz)||1,nx=-dz/L*(w/2+.1),nz=dx/L*(w/2+.1);[-1,1].forEach(k=>sperrLinie(s[i][0]+k*nx,s[i][1]+k*nz,s[i+1][0]+k*nx,s[i+1][1]+k*nz,.2));continue}sperrLinie(s[i][0],s[i][1],s[i+1][0],s[i+1][1],r)}}
/* Anleger an breitem Wasser (Strom, Becken, Binnenhafen): Ein Ort meldet mit hfGang(x,z,h) die Stelle der Gangway am Kai (Welt, h = halbe Lückenbreite). Nach allen Gebieten ersetzt hfUferFrei() die dicken Sperr-Kapseln dieser Gewässer in der Nähe einer Gangway durch dünne Linien an beiden Kaikanten mit Lücken; das Wasser selbst sperrt dann die Wasser-Sperre der Engine, Pontons über y = .2 bleiben begehbar. */
const HF_GANG=[];function hfGang(x,z,h){HF_GANG.push({x:x,z:z,h:h||1.8})}
function hfUferFrei(){if(!HF_GANG.length)return;const neu=[],ab=(l,x,z)=>{const dx=l.x2-l.x1,dz=l.z2-l.z1,L2=dx*dx+dz*dz||1,t=Math.max(0,Math.min(1,((x-l.x1)*dx+(z-l.z1)*dz)/L2));return Math.hypot(l.x1+dx*t-x,l.z1+dz*t-z)};
  sperrLinien.forEach(l=>{if(!(l.r>8&&HF_GANG.some(g=>ab(l,g.x,g.z)<l.r+4))){neu.push(l);return}const dx=l.x2-l.x1,dz=l.z2-l.z1,L=Math.hypot(dx,dz)||1,n=Math.max(1,Math.ceil(L/.4)),o=l.r-.15;
    [-1,1].forEach(sg=>{const nx=-dz/L*sg,nz=dx/L*sg,ax=l.x1+nx*o,az=l.z1+nz*o,bx=l.x2+nx*o,bz=l.z2+nz*o;let a=null;
      for(let i=0;i<=n;i++){const u0=i/n,um=(i+.5)/n,px=ax+(bx-ax)*um,pz=az+(bz-az)*um,frei=i<n&&!HF_GANG.some(g=>Math.hypot(px-g.x,pz-g.z)<g.h);
        if(frei&&a===null)a=u0;if((!frei||i===n)&&a!==null){if(u0>a)neu.push({x1:ax+(bx-ax)*a,z1:az+(bz-az)*a,x2:ax+(bx-ax)*u0,z2:az+(bz-az)*u0,r:.15});a=null}}})});
  sperrLinien.length=0;neu.forEach(l=>sperrLinien.push(l));window.__uferFrei=HF_GANG.length}
/* ==================== Etappe 1: Boden, Wege, Wasser, Eingang, Ausgang ==================== */
function etappe1(){
const boden=new THREE.Mesh(new THREE.PlaneGeometry(1400,1400),mat(FARBEN.boden));boden.rotation.x=-Math.PI/2;boden.receiveShadow=true;scene.add(boden);
WASSER=0x3f6f9e;
NETZ.forEach(q=>weg(q.s.filter((p,i)=>i%2===0||i===q.s.length-1),q.w));
weg([[0,TORZ-.5],[0,TORZ-24]],5,FARBEN.platz,.012);
/* ---------- Wasser: Binnenhafen, Strom, Hafenbecken, Fleet, Kanal (Brücken dort, wo Wege kreuzen; Tunnel; eigene Brücken der Orte) ---------- */
SEEN.forEach(E=>{mesh(gDisc,HFF.kai,E.x,.045,E.z,E.rx+3.2,.08,E.rz+3.2,scene).receiveShadow=true;ellWasser(E,HFF.kaiD,[])});
const imTunnel=(x,z)=>TUNNEL.length&&(function(){const a=TUNNEL[0],b=TUNNEL[1],vx=b[0]-a[0],vz=b[1]-a[1],l=vx*vx+vz*vz;let t=((x-a[0])*vx+(z-a[1])*vz)/l;t=t<0?0:t>1?1:t;return Math.hypot(x-a[0]-vx*t,z-a[1]-vz*t)<4})();
WL.forEach((q,k)=>{const s=q.s.filter(p=>!SEEN.some(E=>imEll(E,p[0],p[1],-1.5))&&!WL.some((o,j)=>j!==k&&o.w>q.w&&o.s.some(p2=>Math.hypot(p2[0]-p[0],p2[1]-p[1])<o.w/2-1.5))),br=querungen(s).map(c=>{if(imTunnel(c[0],c[1]))return[c[0],c[1]];const e=EXTRAZONEN.find(o=>HF_EIGEN.indexOf(o.name)>=0&&Math.hypot(o.x-c[0],o.z-c[1])<o.r+4);if(e){HF_QUER.push([c[0],c[1],c[2],c[3],q.w,e.name]);BRUECKEN.push([c[0],c[1],q.w]);return[c[0],c[1]]}const b=bruecke(c[0],c[1],s,q.w,c[2],c[3]);BRUECKEN.push([b[0],b[1],q.w]);return b});
  const T=[[]];s.forEach((p,i)=>{if(i&&Math.hypot(p[0]-s[i-1][0],p[1]-s[i-1][1])>6)T.push([]);T[T.length-1].push(p)});T.forEach(t=>{hfKai(t,q.w,br,q.w>=20?HFF.kai:HFF.ziegelH,q.w>=20?3.4:1.8)});BACHS.push(s)});
hfTunnel();
ausgang=torBauen();
/* Backsteinmauer mit Eisengeländer entlang der Tor-Wand */
[[-7.6,-60],[-60,-112],[-112,-164],[-164,-211],[7.6,58],[58,110],[110,162],[162,184]].forEach(p=>{const L=Math.abs(p[1]-p[0]),m=(p[0]+p[1])/2,g=grp(m,0,TORZ);box(L,1.2,.8,HFF.ziegel,0,.6,0,g,true);box(L+.1,.14,.9,HFF.kaiH,0,1.25,0,g);for(let i=0;i<Math.floor(L/1.4);i++)cyl(.04,1,0x22262a,-L/2+.7+i*1.4,1.8,0,g);box(L,.07,.07,0x22262a,0,2.3,0,g);sperrLinie(p[0],TORZ,p[1],TORZ,.5)});
eingangBauen();
festplatzBauen();
}
/*@@TEILE-ANFANG@@*/
/* ---------- Teil ct.js ---------- */
/* ==================== Gebiet Containerterminal (6 Orte, Kürzel ct) ==================== */
/* Lokale Koordinaten je Ort: +z zeigt zum Stichweg (Eingang). Schiffe, Züge und Fahrzeuge zeigen in ihrer Gruppe nach +x (Bug, Führerhaus vorn). */
/* sanfter Übergang 0..1 */
function ctE(f){f=f<0?0:f>1?1:f;return f*f*(3-2*f)}
/* Taktplan: Liste [Dauer, von, bis] -> Funktion der Zeit (Periode = Summe der Dauern) */
function ctTakt(L){let T=0;L.forEach(q=>{T+=q[0]});return t=>{let s=((t%T)+T)%T;for(let i=0;i<L.length;i++){const q=L[i];if(s<=q[0])return q[1]+(q[2]-q[1])*ctE(s/q[0]);s-=q[0]}return L[L.length-1][2]}}
/* Fläche als Vieleck (lokal im Ort, Punkte [lx,lz]) auf Höhe y, nur an Land */
function ctFlaeche(R,pts,col,y){const s=new THREE.Shape();pts.forEach((p,i)=>{if(i)s.lineTo(p[0],-p[1]);else s.moveTo(p[0],-p[1])});const m=new THREE.Mesh(new THREE.ShapeGeometry(s),mat(col));m.rotation.x=-Math.PI/2;m.position.y=y||.09;m.receiveShadow=true;R.g.add(m);return m}
/* Container aus Instanzen (fest): I = R.i (Ort) oder inst (Welt); Mitte (x,z), Boden y, Längsachse um a gedreht; 12 lang (lang) oder 6 lang, 2,6 hoch, 2,5 breit, mit Rippen, Türende mit Verschlussstangen und Rahmen oben */
function ctCont(I,x,y,z,a,f,lang){const L=lang?12:6,c=Math.cos(a),s=Math.sin(a),Q=(u,v)=>[x+u*c+v*s,z-u*s+v*c],d=dk(f,.8),n=Math.round(L/1.2);
  I('box',x,y+1.3,z,L,2.6,2.5,f,a);for(let i=0;i<n;i++){const p=Q(-L/2+.6+i*1.2,0);I('box',p[0],y+1.3,p[1],.12,2.3,2.56,d,a)}
  const e=Q(L/2+.03,0);I('box',e[0],y+1.3,e[1],.08,2.4,2.3,dk(f,.68),a);[-.85,-.3,.3,.85].forEach(v=>{const p=Q(L/2+.09,v);I('box',p[0],y+1.3,p[1],.05,2.2,.06,0xb8bcc0,a)});
  const t=Q(0,0);I('box',t[0],y+2.58,t[1],L+.04,.16,2.54,d,a)}
const CT_F=[0xc8342a,0x1f5aa8,0x2f8a4a,0xf2a02a,0x6a6a72,0x1a8a9a,0x8a3a8a,0xe0c02a,0xe8e8e2,0x8a5a3a,0x2a4a7a,0xb84a2a];
/* Flutlichtmast (Welt oder Gruppe): schlanker Mast mit Lampenbrücke, Lampen zeigen nach +z */
function ctMast(x,z,h,par,ry){const g=grp(x,0,z,par||scene);g.rotation.y=ry||0;h=h||16;cyl(.5,.5,0x8a8e92,0,.25,0,g);cyl(.22,h,0xb8bcc0,0,h/2,0,g,true);box(2.8,.15,1.2,0x6a6e72,0,h+.2,0,g);
  [-1,0,1].forEach(q=>{box(.7,.45,.34,0x4a4e52,q,h+.52,.4,g);foLeucht(g,gBox,0xfff6d0,q,h+.5,.58,.56,.32,.04)});box(.06,h-1,.06,0x6a6e72,.3,h/2,-.24,g);if(!par)kreis(x,z,.6);return g}
/* Sattelzugmaschine (zeigt nach +x), Fahrerhaus mit offenem Seitenfenster links (-z); f Farbe; mi = Index der Fahrerin oder des Fahrers (oder null) */
function ctZug(par,f,mi){const g=grp(0,0,0,par),D=0x2a2a2e;box(5.2,.4,1.1,D,-.4,.95,0,g,true);
  [1.7,-1.3,-2.4].forEach(x=>[-1,1].forEach(s=>{const w=cyl(.5,.42,0x1a1a1e,x,.5,s,g);w.rotation.x=1.5708;const n=cyl(.22,.44,0xb8bcc0,x,.5,s,g);n.rotation.x=1.5708}));
  [-1,1].forEach(s=>{box(1.2,.08,.55,D,1.7,1.08,s,g);box(2.2,.08,.55,D,-1.85,1.08,s,g)});
  box(2,1.25,2.4,f,1.2,1.78,0,g,true);box(.12,.95,2.4,f,.26,2.88,0,g);box(2,.95,.1,f,1.2,2.88,1.15,g);box(.12,.95,.1,f,2.14,2.88,-1.15,g);box(.06,.85,2.2,HFF.glas,2.2,2.88,0,g);
  box(2.1,.25,2.5,f,1.2,3.47,0,g);box(1.2,.5,2.2,dk(f,.85),.85,3.85,0,g);box(.06,.7,1.5,0x3a3e44,2.22,1.8,0,g);box(.2,.3,2.4,0x3a3e44,2.3,1.0,0,g);
  [-1,1].forEach(s=>{foLeucht(g,gBox,0xfff6d0,2.31,1.35,s*.9,.06,.18,.35);box(.08,.5,.1,D,2.1,2.9,s*1.4,g);box(.4,.08,.3,D,.9,.85,s*1.3,g)});
  const tk=cyl(.3,1,0xb8bcc0,.2,.7,-1,g);tk.rotation.z=1.5708;cyl(.08,1.6,0xb8bcc0,.1,3.2,1.12,g);cyl(.55,.12,0x3a3e44,-1.6,1.2,0,g);
  if(mi!=null){const m=hfMensch(1.0,-.45,1.5708,mi,{sitzt:1,y:1.75,s:.95},g);m.ar.rotation.x=-1.1;m.al.rotation.x=-1.1;g.userData.fahrer=m}return g}
/* Containerchassis (Auflieger): Königszapfen bei x 0, Ladefläche auf Höhe 1,45 nach hinten (-x); lang = 40 Fuß, sonst 20 Fuß; Container wahlweise (Farbe c) */
function ctChassis(par,lang,c){const g=grp(0,0,0,par),Lc=lang?12.6:6.8,D=0x3a3e44,x0=.6-Lc/2;[-1,1].forEach(s=>box(Lc,.3,.24,D,x0,1.3,s*.5,g,true));for(let i=0;i<5;i++)box(.2,.2,2.4,D,.4-i*(Lc-.8)/4,1.35,0,g);
  [.6-Lc+1.2,.6-Lc+2.3].forEach(x=>[-1,1].forEach(s=>{const w=cyl(.5,.42,0x1a1a1e,x,.5,s,g);w.rotation.x=1.5708;const n=cyl(.22,.44,0xb8bcc0,x,.5,s,g);n.rotation.x=1.5708}));
  [-1,1].forEach(s=>{box(.12,1.0,.12,D,-.9,.6,s*.9,g);foLeucht(g,gBox,0xff2a2a,.6-Lc-.04,1.0,s*.95,.04,.14,.3);[.4,.6-Lc+.2].forEach(x=>box(.3,.1,.3,HFF.gelb,x,1.5,s*1.1,g))});box(.25,.25,2.4,D,.6-Lc+.1,.85,0,g);
  if(c!=null)hfContainer(g,x0,1.47,0,c,0,lang);return g}
/* Signallampe (Gruppe, wird zum Ein- und Ausschalten skaliert) vor einer dunklen Linse */
function ctLampe(par,x,y,z,col,r){cyl(r*1.05,.06,0x1a1a1e,x,y,z,par).rotation.x=1.5708;const q=grp(x,y,z+.05,par);foLeucht(q,gSph,col,0,0,0,r,r,r*.4);q.userData.keep=1;return q}
/* Rand eines Orts begrünen: Büsche und Gras auf dem Kreis rr, nur wo ok(lx,lz) und nicht im Zugang oder im Wasser */
function ctRand(R,rr,n,ok){for(let i=0;i<n;i++){const a=i/n*6.283,x=Math.cos(a)*rr,z=Math.sin(a)*rr;if(z>R.r*.35&&Math.abs(x)<3.6)continue;if(ok&&!ok(x,z))continue;const q=R.P(x,z);if(imSee(q[0],q[1],1.2))continue;if(i%3===0)hfBusch(q[0],q[1],.8);else hfGras(q[0],q[1],.7+(i%4)*.15)}}

/* Containerbrücke (Portalkran) im Ort bei (lx,lz): Wasserseite +x, Schienen entlang z, Landbein bei x -11; Laufkatze mit Kranführerhaus, Spreader mit Container.
   o: F Farbe, ph Phase, xS/yS Katze und Container-Oberkante über dem Schiff, xL/yL an Land, cf Containerfarbe, lang (40 Fuß), ki Figur */
function ctBruecke(R,lx,lz,o){const g=grp(lx,0,lz,R.g),F=o.F,XL=-11,W=HFF.weiss,D=0x3a3e44,YB=19.2;
  [0,XL].forEach(x=>{[-1,1].forEach(s=>{box(1.1,.8,2,D,x,.5,s*2.6,g,true);[-.6,.6].forEach(q=>{const w=cyl(.34,.3,0x22262a,x,.36,s*2.6+q,g);w.rotation.z=1.5708});box(.9,12.6,.9,F,x,7.2,s*2.6,g,true);deStab(g,[x,10.6,s*2.6],[x+(x?2.2:-2.2),13.1,s*2.6],.16,F)});
    box(.7,.6,4.4,F,x,1.4,0,g);box(.9,1.1,6.1,F,x,13.6,0,g,true);[-1,1].forEach(s=>box(.6,4.5,.6,F,x,16.4,s*1.6,g))});
  [-1,1].forEach(s=>{box(11.9,1.1,.9,F,XL/2,13.6,s*2.6,g,true);box(39.5,1.2,.5,F,-.25,YB,s*1.6,g,true);box(39.5,.08,.08,0xe8e8e0,-.25,20.3,s*1.95,g);
    deStab(g,[0,19.8,s*1.6],[-4,29.4,s*1.3],.3,F);deStab(g,[XL,19.8,s*1.6],[-4,29.4,s*1.3],.3,F);[10,18.6,-19.4].forEach(x=>deStab(g,[-4,29.2,s*1.3],[x,19.9,s*1.6],.1,0x2a2e32))});
  for(let x=-18;x<=18;x+=4)[-1,1].forEach(s=>box(.06,.5,.06,0xe8e8e0,x,20.05,s*1.95,g));
  box(.6,1.2,3.7,F,19.2,YB,0,g);box(.6,1.2,3.7,F,-19.7,YB,0,g);box(.8,.8,3.4,F,-4,29.5,0,g);foLeucht(g,gSph,0xff3a2a,-4,30.1,0,.22);foLeucht(g,gSph,0xfff2c0,19.2,18.4,0,.2);
  box(6,.3,4.2,F,-16.6,19.95,0,g);box(5.4,2.8,4,W,-16.6,21.5,0,g,true);box(5.44,.5,4.04,HFF.glas,-16.6,22.2,0,g);box(5.8,.25,4.4,F,-16.6,23,0,g);
  /* Leiter am Landbein */
  R.i('box',lx+XL-.52,7,lz-2.9,.06,11.8,.06,D);R.i('box',lx+XL-.52,7,lz-2.3,.06,11.8,.06,D);for(let y=1.3;y<12.9;y+=.55)R.i('box',lx+XL-.52,y,lz-2.6,.05,.05,.6,D);
  /* Laufkatze mit Kranführerhaus (Glas an drei Seiten), Kranführerin sitzt am Pult */
  const T=grp(o.xS,0,0,g);box(3.4,1,4.1,W,0,20.35,0,T,true);box(3.5,.25,4.15,D,0,19.95,0,T);foLeucht(T,gSph,0xffb020,1.2,21,1.4,.16);box(.3,2.3,.3,D,-2.6,18.9,0,T);
  const cb=grp(-2.6,15.4,0,T);box(2.3,.15,2.3,D,0,.07,0,cb);box(2.5,.22,2.5,W,0,2.5,0,cb);box(.12,2.4,2.3,W,-1.12,1.25,0,cb);[-1,1].forEach(s=>{box(2.3,.9,.1,W,0,.55,s*1.12,cb);box(.1,1.4,.1,W,1.12,1.7,s*1.12,cb);box(.1,1.4,.1,W,-1.1,1.7,s*1.12,cb)});box(.1,.9,2.3,W,1.12,.55,0,cb);
  glas(.05,1.35,2.2,1.12,1.68,0,cb);[-1,1].forEach(s=>glas(2.1,1.35,.05,0,1.68,s*1.12,cb));box(.6,.5,.6,D,-.35,.4,0,cb);box(.5,.5,1.4,0x4a4e52,.75,.55,0,cb);
  const kf=hfMensch(-.05,0,1.5708,o.ki,{sitzt:1,y:.65,s:1.1,weste:HFF.orange},cb);kf.ar.rotation.x=-.9;kf.al.rotation.x=-.9;
  /* Spreader mit Container, Seile */
  const H=grp(o.xS,o.yS-2.6,0,g);H.userData.keep=1;hfContainer(H,0,0,0,o.cf,1.5708,o.lang);const SL=o.lang?12.2:6.2;box(2.4,.3,SL,HFF.gelb,0,2.76,0,H);box(1.4,.5,1.4,D,0,3.15,0,H);[-1,1].forEach(s=>[-1,1].forEach(q=>box(.2,.5,.2,HFF.gelb,s*1.2,2.5,q*SL/2,H)));
  const C=grp(o.xS,19.8,0,g);C.userData.keep=1;[-1,1].forEach(s=>[-1,1].forEach(q=>box(.06,1,.06,0x22262a,s*.5,-.5,q*.5,C)));
  const yT=15,X=ctTakt([[4,o.xS,o.xS],[7,o.xS,o.xL],[4,o.xL,o.xL],[4,o.xL,o.xL],[4,o.xL,o.xL],[7,o.xL,o.xS],[4,o.xS,o.xS],[6,o.xS,o.xS]]),
    Y=ctTakt([[4,o.yS,yT],[7,yT,yT],[4,yT,o.yL],[4,o.yL,o.yL],[4,o.yL,yT],[7,yT,yT],[4,yT,o.yS],[6,o.yS,o.yS]]);
  bewegt(T,t=>{const u=t+o.ph,x=X(u),y=Y(u);T.position.x=x;H.position.set(x,y-2.6,0);H.rotation.x=Math.sin(t*.8+o.ph)*.012;C.position.x=x;C.scale.y=Math.max(.3,19.8-y-.8)});
  T.userData.fahrt=1;H.userData.fahrt=1;
  /* Hindernisse: Fahrwerke und Beine beider Seiten */
  R.kasten(lx,lz,1.3,7.4,0);R.kasten(lx+XL,lz,1.3,7.4,0);return g}

/* ---------- Containerbrücken: zwei blaue Portalkräne am Becken, Laufkatze fährt, Container am Spreader hebt sich; Feederschiff im Becken, Terminal-Lkw, Lascher, Vorarbeiterin ---------- */
function ortContainerbruecken(){const R=rahmen('Containerbrücken'),g=R.g;
  /* Kaifläche aus Beton mit Fugen, gelbe Fahrspur, Kranschienen */
  const lb=z=>z<-9?-8-(z+12.8)/3.8*3.5:z<-4?-11.5-(z+9)/5*2.1:z<3?-13.6:z<9?-13.6+(z-3)/6*2.1:z<12.5?-11.5+(z-9)/3.5*3.5:-8+(z-12.5)/2.1*5;
  ctFlaeche(R,[[2,-12.8],[2,14.6],[-3,14.6],[-8,12.5],[-11.5,9],[-13.6,3],[-13.6,-4],[-11.5,-9],[-8,-12.8]],0xa29e96,.09);
  for(let z=-11.5;z<=14;z+=2.5){const a=lb(z)+.3,b=1.8;R.i('box',(a+b)/2,.1,z,b-a,.012,.06,0x8a867e)}
  [-2.4,-5.6].forEach(x=>R.i('box',x,.1,4.4,.14,.012,19,HFF.gelb));[[-4,-9.7,3.2,.12],[-4,-3.1,3.2,.12],[-5.6,-6.4,.12,6.6],[-2.4,-6.4,.12,6.6]].forEach(q=>R.i('box',q[0],.1,q[1],q[2],.012,q[3],HFF.gelb));
  [[2,-12.6,14.4],[-9,-12,12]].forEach(r=>{const m=(r[1]+r[2])/2,L=r[2]-r[1];R.i('box',r[0],.1,m,.8,.02,L,0x6a6660);R.i('box',r[0],.15,m,.18,.1,L,0x8a8e92)});
  /* Feederschiff im Becken (Bug zum Strom), schaukelt sanft: Ladeluken, Container, Deckshaus mit Brücke und Positionslichtern, Schornstein, Rettungsboot */
  {const h=grp(8.5,0,-4.6,g);bewegt(h,t=>{h.position.y=Math.sin(t*1.1)*.05;h.rotation.x=Math.sin(t*.8)*.012;h.rotation.z=Math.sin(t*.6+1)*.01});const s=grp(0,0,0,h);s.rotation.y=1.5708;const W=HFF.weiss;
    hfRumpf(s,36,6.6,2.4,0x2a5e48,HFF.rot);[[-7.6,12.2],[4.9,12.2]].forEach(q=>box(q[1],.3,6,0x5a6068,q[0],2.55,0,s));
    [[-7.6,-1.35,3,1,0],[-7.6,1.35,2,1,3],[1.8,-1.35,2,0,6],[1.8,1.35,2,0,1],[8,-1.35,3,0,4],[8,1.35,1,0,7]].forEach(q=>{for(let j=0;j<q[2];j++)hfContainer(s,q[0],2.7+j*2.62,q[1],CT_F[(q[4]+j*5)%12],0,q[3])});
    box(3.5,7.2,6,W,-15.75,6,0,s,true);for(let i=0;i<3;i++)box(3.54,.45,6.04,0x30404e,-15.75,3.6+i*2.2,0,s);box(2.6,2,6,W,-15.2,10.6,0,s,true);[-1,1].forEach(z=>box(2.6,.15,1.2,W,-15.2,9.7,z*3.6,s));box(.06,.8,5.8,HFF.glas,-13.88,10.9,0,s);box(2.8,.2,8.6,W,-15.2,11.7,0,s);
    foLeucht(s,gBox,0xff2a2a,-14.2,11,-4.25,.25,.2,.12);foLeucht(s,gBox,0x2ad84a,-14.2,11,4.25,.25,.2,.12);cyl(.1,2.6,0x3a3e44,-15.6,13,0,s);foLeucht(s,gSph,0xfffff0,-15.6,14.4,0,.14);
    const rd=grp(-15.6,13.7,0,s);box(1.8,.12,.25,0x2a2e32,0,0,0,rd);bewegt(rd,t=>{rd.rotation.y=t*1.4});
    box(1.4,2.6,2,HFF.rot,-16.8,10.9,0,s,true);box(1.44,.4,2.04,0x1a1a1e,-16.8,12.2,0,s);rauch(s,-16.8,12.5,0);
    {const lb2=grp(-15.6,6.6,3.8,s);sph(1,0xf07a1e,0,0,0,lb2,1.6,.5,.55);sph(.9,0xf07a1e,0,.3,0,lb2,1.3,.35,.45);[-1,1].forEach(q=>deStab(s,[-15.6+q*1.2,6.6,3],[-15.6+q*1.2,7.6,3.8],.08,0x8a8e92))}
    cyl(.1,3,0xe8e8e0,13.2,3.9,0,s);foLeucht(s,gSph,0xfffff0,13.2,5.5,0,.14);
    const m=hfMensch(11.6,0,Math.PI,9,{matrose:1,j:0x1f3a68,s:1.3},s);m.g.position.y=2.4;armSchwung(m,'ar',2.6,.4,3.8,0);
    for(let x=-13;x<=10;x+=2.3)[-1,1].forEach(q=>box(.06,.8,.06,0xe8e8e0,x,2.8,q*3.2,s));[-1,1].forEach(q=>box(23,.06,.06,0xe8e8e0,-1.5,3.2,q*3.2,s))}
  /* zwei Containerbrücken; links (Strom) mit 20-Fuß-Container, rechts mit 40-Fuß-Container auf den Terminal-Lkw */
  ctBruecke(R,2,-6.4,{F:0x2a64b0,ph:0,xS:7.85,yS:10.56,xL:-6,yL:2.75,cf:CT_F[3],lang:false,ki:2});
  ctBruecke(R,2,3,{F:0x2a64b0,ph:17,xS:7.85,yS:10.56,xL:-6,yL:4.05,cf:CT_F[1],lang:true,ki:5});
  /* Terminal-Lkw wartet unter der rechten Brücke (leeres Chassis), Fahrer im Führerhaus */
  {const q=grp(-4,0,10.3,g);q.rotation.y=-1.5708;ctZug(q,0xf2c02a,7);const c=grp(-1.6,0,0,q);ctChassis(c,true);R.kasten(-4,4.4,2.8,16.4,0)}
  R.kasten(-4,-6.4,3,6.6,0);
  /* Poller an der Beckenkante mit Festmacherleinen zum Schiff, Möwe */
  [-11.6,-1.5,5.2].forEach((z,i)=>{hfPoller(2.8,z,g);R.k(2.8,z,.45);deStab(g,[2.8,.75,z],[5.2,2.3,z+(i===1?2.6:i?-2.8:3)],.05,0xe6d6a6);if(i===1)hfMoeweSitzt(g,2.8,.86,z,2.2)});
  /* Lascher mit Laschstange, Vorarbeiterin mit Funkgerät, Tallymann mit Tablet */
  {const m=hfR(R,-1.6,.9,-1.5708,3,{helm:HFF.gelb,weste:HFF.orange,s:1.3});const st=grp(0,-.9,.2,m.ar);cyl(.04,2.6,0x8a8e92,0,.7,0,st);armSchwung(m,'ar',.7,.35,1.6,0)}
  {const m=hfR(R,-7.4,-1.2,1.3,12,{helm:0xf6f6f2,weste:HFF.gelb,funk:1,s:1.3});bewegt(m.kopf,t=>{m.kopf.rotation.x=-.3+Math.sin(t*.5)*.15})}
  hfR(R,-11.2,-4.6,1.1,8,{helm:HFF.orange,weste:HFF.orange,karte:1,s:1.3});
  /* Gitterbox mit Twistlocks, Flutlichtmast */
  {const q=grp(-11.2,0,6.4,g);q.rotation.y=.3;box(1.6,.9,1.2,0x3a5a8a,0,.55,0,q,true);for(let i=0;i<4;i++)box(.04,.9,1.22,0x2a3a5a,-.6+i*.4,.55,0,q);for(let i=0;i<9;i++)R.i('box',-11.2-.5+(i%3)*.5,1.08,6.4-.3+Math.floor(i/3)*.3,.22,.14,.18,0x8a8e92,i);R.kasten(-11.2,6.4,1.8,1.4,.3)}
  ctMast(-12.4,.4,17,g,1.5708);R.k(-12.4,.4,.6);
  {const c=R.P(10,-4);hfMoewe(c[0],c[1],7,14,0,.3);hfMoewe(c[0]-3,c[1]+5,5,11,2,-.36)}
  ctRand(R,15,40,(x,z)=>x<lb(z)-.4)}

/* ---------- Containerschiff am Kai: großes Containerschiff am Strom (Containerstapel, Brücke hinten, Schornstein, Rettungsboote, Tiefgangsmarken am Bug), Festmacher an den Pollern mit Leinen, Gangway, Proviant ---------- */
function ortContainerschiff(){const R=rahmen('Containerschiff am Kai'),g=R.g,W=HFF.weiss,D=0x3a3e44,HU=0x24425e;
  ctFlaeche(R,[[-15.5,-2.2],[15.5,-2.2],[15.5,1],[13,8],[9,12.4],[3,15.4],[-3,15.4],[-9,12.4],[-13,8],[-15.5,1]],0xa8a49c,.09);
  R.i('box',0,.1,-1.4,30.4,.012,.16,HFF.gelb);[2.4,6.4,10.4].forEach(z=>{const w=z<8?28:20;R.i('box',0,.1,z,w,.012,.06,0x8e8a84)});for(let x=-12;x<=12;x+=4)R.i('box',x,.1,4.6,.06,.012,10,0x8e8a84);
  /* Schiff (46 lang, Bug nach +x), schaukelt sanft */
  const h=grp(0,0,-8.75,g);bewegt(h,t=>{h.position.y=Math.sin(t*.9)*.05;h.rotation.x=Math.sin(t*.7)*.008;h.rotation.z=Math.sin(t*.5+1)*.006});const s=grp(0,0,0,h);
  hfRumpf(s,46,9.6,3.8,HU,HFF.rot);[-6.6,5.8].forEach(x=>box(12.3,.36,8.8,0x5a6470,x,3.99,0,s));
  /* Containerstapel (Längsachse entlang des Schiffs), in drei Reihen */
  {let k=0;[[-6.6,[3,3,2]],[5.8,[4,3,3]]].forEach((b,bi)=>[-2.6,0,2.6].forEach((z,ri)=>{for(let j=0;j<b[1][ri];j++){const c=CT_F[(k*7+3)%12];k++;if(bi===1&&ri===2&&j===0){hfContainer(s,b[0]-3.05,4.17,z,c,0,false);hfContainer(s,b[0]+3.05,4.17,z,CT_F[(k*5)%12],0,false)}else hfContainer(s,b[0],4.17+j*2.62,z,c,0,true)}}))}
  /* Laschbrücke zwischen den Buchten */
  [-4.2,0,4.2].forEach(z=>box(.3,5.4,.3,0x8a8e92,-.4,6.9,z,s));[6.8,9.4].forEach(y=>box(.9,.1,9,0x8a8e92,-.4,y,0,s));
  /* Reling */
  for(let x=-22;x<=12;x+=2.2)[-1,1].forEach(q=>box(.06,.9,.06,0xe8e8e0,x,4.3,q*4.72,s));[-1,1].forEach(q=>box(35,.06,.06,0xe8e8e0,-5.2,4.75,q*4.72,s));
  /* Back mit Mast, Ankerwinden und Anker */
  box(6,1.2,4,HU,15.5,4.4,0,s,true);box(6.02,.06,4.02,0x9a8a74,15.5,5.03,0,s);cyl(.14,6,0xe8e8e0,17.5,8,0,s);foLeucht(s,gSph,0xfffff0,17.5,11.1,0,.16);[-1,1].forEach(q=>{const w=cyl(.45,1,0x3a5a3a,14,5.5,q*1.1,s);w.rotation.x=1.5708});
  {const a=grp(12.2,2.3,4.83,s);const r=new THREE.Mesh(new THREE.TorusGeometry(.35,.08,6,12),mat(0x22262a));r.position.y=.9;a.add(r);box(.22,1.2,.1,0x22262a,0,.2,0,a);box(1,.28,.1,0x22262a,0,-.35,0,a)}
  /* Tiefgangsmarken am Bug und am Heck (Steuerbord): Zahlen in Metern, Striche alle 20 Zentimeter */
  [[10.6,'12','13','14'],[-21.6,'12','13','14']].forEach(q=>{[1,2,3].forEach(i=>llWort(s,q[i],q[0],.4+(i-1),4.82,.48,.04,0xf6f6f2,0));for(let y=.4;y<3.6;y+=.2)box(.28,.06,.02,0xf6f6f2,q[0]+.55,y+.03,4.83,s)});
  /* Freibordmarke mittschiffs: Ring mit Strich (so tief darf das Schiff höchstens beladen werden) */
  {const r=new THREE.Mesh(new THREE.TorusGeometry(.42,.06,6,16),mat(0xf6f6f2));r.position.set(-3,2.2,4.83);s.add(r);box(1.3,.1,.03,0xf6f6f2,-3,2.2,4.84,s);box(1.6,.08,.03,0xf6f6f2,-3,3.3,4.84,s)}
  /* Deckshaus hinten mit Fensterreihen, Brücke mit offenen Nocken, Positionslichter (Backbord rot links, Steuerbord grün rechts), Radar */
  box(4.5,8.8,8.6,W,-15.75,8.2,0,s,true);for(let i=0;i<4;i++)box(4.54,.5,8.64,0x30404e,-15.75,5.2+i*2.2,0,s);
  box(3.2,2.2,9,W,-14.9,13.7,0,s,true);box(.06,.9,8.8,HFF.glas,-13.28,13.9,0,s);[-1,1].forEach(q=>{box(3.2,.2,1.7,W,-14.9,12.7,q*5.35,s);box(3.2,.06,.06,0xe8e8e0,-14.9,13.75,q*6.15,s);box(.06,1,.06,0xe8e8e0,-13.35,13.2,q*6.15,s);box(.06,1,.06,0xe8e8e0,-16.45,13.2,q*6.15,s)});
  foLeucht(s,gBox,0xff2a2a,-13.5,13.5,-4.55,.3,.25,.1);foLeucht(s,gBox,0x2ad84a,-13.5,13.5,4.55,.3,.25,.1);box(3.5,.2,9.4,W,-14.9,14.9,0,s);
  cyl(.12,3.2,W,-15.4,16.6,0,s);box(.1,.1,2.2,W,-15.4,17.4,0,s);foLeucht(s,gSph,0xfffff0,-15.4,18.3,0,.16);{const rd=grp(-14.6,15.4,0,s);cyl(.2,.4,0x3a3e44,0,0,0,rd);const b=box(2.6,.16,.35,0x2a2e32,0,.3,0,rd);bewegt(rd,t=>{rd.rotation.y=t*1.2})}
  /* Schornstein mit Rauch, Rettungsboote an Davits */
  box(3.2,6,6,W,-20.6,6.8,0,s,true);box(2.6,5,3.2,HFF.rot,-20.6,12.3,0,s,true);box(2.64,.4,3.24,W,-20.6,13.4,0,s);box(2.64,.6,3.24,0x1a1a1e,-20.6,15.1,0,s);rauch(s,-20.6,15.5,0);
  [-1,1].forEach(q=>{const lb=grp(-16.4,7.4,q*5.3,s);sph(1,0xf07a1e,0,0,0,lb,2.2,.7,.75);sph(.9,0xf07a1e,0,.45,0,lb,1.8,.45,.6);box(1.6,.2,.04,0x30404e,0,.45,q*.5,lb);[-1.4,1.4].forEach(x=>{deStab(s,[-16.4+x,6,q*4.3],[-16.4+x,8.6,q*5.3],.1,0x8a8e92);deStab(s,[-16.4+x,8.6,q*5.3],[-16.4+x,7.7,q*5.3],.03,0x22262a)})});
  /* Gangway an Steuerbord bis auf den Kai */
  {const gw=box(6.21,.1,1,0x8a8e92,-11.8,2.15,5.3,s);gw.rotation.z=.58;for(let i=0;i<9;i++)box(.08,.06,.95,0x6a6e72,-9.6-i*.55,3.6-i*.36,5.3,s);[-1,1].forEach(q=>{deStab(s,[-9.2,4.85,5.3+q*.48],[-14.4,1.45,5.3+q*.48],.04,0xe8e8e0);deStab(s,[-9.4,3.85,5.3+q*.48],[-9.4,4.85,5.3+q*.48],.04,0xe8e8e0);deStab(s,[-14.2,.55,5.3+q*.48],[-14.2,1.55,5.3+q*.48],.04,0xe8e8e0)});box(1.4,.12,1.6,0x8a8e92,-14.9,.32,6,s)}
  /* Besatzung: Kapitänin auf der Brückennock mit Fernglas, Wache an der Gangway winkt */
  {const k=hfMensch(-14.6,5.4,1.5708,4,{muetze:0x1f3a68,j:0x1f3a68,h:0x1a2238,fernglas:1,s:1.3},s);k.g.position.y=12.8;bewegt(k.g,t=>{k.g.rotation.y=1.5708+Math.sin(t*.4)*.5})}
  {const m=hfMensch(-8.4,4,1.5708*0,6,{matrose:1,j:0xf6f6f2,h:0x1f3a68,s:1.3},s);m.g.position.y=3.86;armSchwung(m,'ar',2.7,.45,4.2,0)}
  /* Poller mit Festmacherleinen (Vorleine, Springs, Achterleine) */
  [[15,[18.2,5,-6.75]],[10.5,[4,3.9,-3.95]],[5.5,null],[-6,[0,3.9,-3.95]],[-11.5,[-22.6,4.3,-4.55]]].forEach((p,i)=>{hfPoller(p[0],-2,g);R.k(p[0],-2,.45);if(p[1])deStab(g,[p[0],.75,-2],p[1],.05,0xe6d6a6);if(i===2)hfMoeweSitzt(g,p[0],.86,-2,1.2)});
  /* Festmacher: einer holt die Leine ein, einer gibt per Funk Bescheid */
  {const m=hfR(R,11.6,-.6,Math.PI,2,{helm:0xf6f6f2,weste:HFF.orange,s:1.3});armSchwung(m,'ar',1.2,.45,2.2,0);armSchwung(m,'al',1.2,.45,2.2,1.2)}
  {const m=hfR(R,-7.2,-.5,Math.PI+.4,11,{helm:HFF.gelb,weste:HFF.orange,funk:1,s:1.3});bewegt(m.kopf,t=>{m.kopf.rotation.y=Math.sin(t*.6)*.5})}
  /* Proviant: Lieferwagen mit offener Hecktür, Kisten; ein Koch trägt eine Kiste zur Gangway */
  {const q=grp(-6.4,0,4.8,g);box(5,2.2,2.2,0xf6f6f2,0,1.55,0,q,true);box(1.6,1.5,2.2,0xf6f6f2,2.9,1.2,0,q,true);box(.06,.7,2,HFF.glas,3.72,1.6,0,q);box(.2,.3,2.2,0x3a3e44,3.8,.6,0,q);[[1.9,1],[-1.6,1],[1.9,-1],[-1.6,-1]].forEach(p=>{const w=cyl(.42,.3,0x1a1a1e,p[0],.42,p[1],q);w.rotation.x=1.5708});
    box(5,.3,2.24,0x2f6aa8,0,1.1,0,q);[-1,1].forEach(z=>{const d=grp(-2.5,0,z*1.1,q);d.rotation.y=-z*1.3;box(.06,2,1.1,0xf6f6f2,0,1.55,-z*.55,d)});for(let i=0;i<4;i++)box(.6,.4,.5,0xa8743f,-1.4+i*.65,.85,0,q);R.kasten(-6,4.8,6.8,2.4,0)}
  {for(let i=0;i<5;i++)R.i('box',-10.2+(i%2)*.7,.3+Math.floor(i/2)*.42,3.2+(i%3)*.15,.6,.4,.5,0xa8743f,i*.2);R.kasten(-9.9,3.3,1.6,1.2,0)}
  {const m=hfLaeufer(R,[[-10.4,4.4],[-13.6,-.9],[-12.8,-1.3],[-9.6,3.6]],.9,0,13,{matrose:1,j:0xf6f6f2,h:0x2a2a2e,s:1.3});m.ar.rotation.x=-1.2;m.al.rotation.x=-1.2;box(.7,.45,.55,0xa8743f,0,1.95,.75,m.g)}
  /* Schulklasse schaut zu: Lehrerin zeigt auf die Tiefgangsmarken, Kinder staunen */
  {const l=hfR(R,6.6,4.6,Math.PI+.3,16,{gast:1,rock:true,s:1.3});armSchwung(l,'ar',2.2,.2,1.4,0);const k1=hfR(R,4.3,3.4,Math.PI-.2,1,{s:1,ruck:HFB[3]});armSchwung(k1,'al',2.5,.35,3.6,1);const k2=hfR(R,5.4,2.6,Math.PI+.1,5,{s:1,ruck:HFB[6]});bewegt(k2.kopf,t=>{k2.kopf.rotation.x=-.35+Math.sin(t*.7)*.1})}
  /* Laschstangen im Gestell, Gitterbox mit Twistlocks, Flutlichtmast */
  {const q=grp(12.4,0,2.8,g);q.rotation.y=-.5;box(2.6,.2,.8,0x3a3e44,0,.1,0,q,true);[-1.2,1.2].forEach(x=>box(.12,2.6,.12,0x3a3e44,x,1.3,-.3,q));box(2.6,.12,.12,0x3a3e44,0,2.5,-.3,q);for(let i=0;i<9;i++){const r=cyl(.035,2.7,0x8a8e92,-1+i*.25,1.35,-.15,q);r.rotation.x=.12}R.kasten(12.4,2.8,2.8,1,-.5)}
  {const q=grp(9.6,0,1.6,g);box(1.4,.8,1.1,0x3a5a8a,0,.5,0,q,true);for(let i=0;i<6;i++)box(.22,.14,.18,0x8a8e92,-.4+(i%3)*.4,.97,-.2+Math.floor(i/3)*.4,q);R.k(9.6,1.6,.9)}
  ctMast(12.8,8,17,g,Math.PI);R.k(12.8,8,.6);
  {const c=R.P(0,-9);hfMoewe(c[0],c[1],9,15,1,.28);hfMoewe(c[0]+4,c[1]-4,6,12,3,-.34)}
  [[-12.8,9.4],[11.2,11.4]].forEach(p=>{const q=R.P(p[0],p[1]);hfPappel(q[0],q[1],.9)});
  ctRand(R,14.8,36,(x,z)=>z>8.5)}

/* Portalhubwagen im Ort: zwei Seitenrahmen auf Rädern, oben Querträger, Kabine und Motorhaus; Spreader mit Container zwischen den Rahmen.
   o: h Höhe des Oberrahmens, lang (40 Fuß), cf Farbe, X/Y Taktpläne für Fahrt (lx) und Containeroberkante, ph Phase, mi Fahrerin */
function ctHubwagen(R,lz,o){const g=grp(0,0,lz,R.g),F=0xd8d4c8,Y=HFF.gelb,D=0x2a2e32,h=o.h;
  [-1,1].forEach(s=>{const z=s*2.05;box(8.6,.55,.6,F,0,.95,z,g,true);[-3.6,-1.2,1.2,3.6].forEach(x=>{const w=cyl(.5,.42,0x1a1a1e,x,.5,z,g);w.rotation.x=1.5708;const n=cyl(.24,.44,0x8a8e92,x,.5,z,g);n.rotation.x=1.5708});
    [-3.9,3.9].forEach(x=>box(.6,h-1.2,.6,F,x,(h+1.2)/2,z,g,true));box(8.4,.7,.6,F,0,h,z,g,true);deStab(g,[-3.6,1.6,z],[3.6,h-.6,z],.12,F);box(8.6,.25,.62,Y,0,1.3,z,g)});
  [-3.9,3.9].forEach(x=>box(.6,.7,4.7,F,x,h,0,g));
  /* Kabine vorn oben (offene Fenster, Fahrerin sichtbar), Motorhaus, Rundumleuchte */
  {const c=grp(3.2,h+.35,1.3,g);box(1.7,.8,1.7,Y,0,.4,0,c);box(1.9,.15,1.9,Y,0,1.95,0,c);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>box(.1,1.1,.1,Y,p[0]*.8,1.35,p[1]*.8,c));const m=hfMensch(0,0,1.5708,o.mi,{sitzt:1,y:.8,s:.95,weste:HFF.orange},c);m.ar.rotation.x=-1;m.al.rotation.x=-1}
  box(3.2,1.4,2.4,Y,-1.8,h+1.05,0,g,true);for(let i=0;i<5;i++)box(.1,.9,2.42,0x8a7a2a,-3+i*.6,h+1.05,0,g);
  {const b=grp(-1.8,h+1.85,0,g);box(.3,.25,.3,0xff8a1a,0,0,0,b);foLeucht(b,gBox,0xffb040,.16,0,0,.04,.2,.24);bewegt(b,t=>{b.rotation.y=t*4})}
  /* Spreader und Container, Seile */
  const SL=o.lang?12.2:6.2,H=grp(0,0,0,g);H.userData.keep=1;hfContainer(H,0,0,0,o.cf,0,o.lang);box(SL,.3,2.4,Y,0,2.76,0,H);box(1.4,.5,1.4,D,0,3.15,0,H);
  const C=grp(0,h-.35,0,g);C.userData.keep=1;[-1,1].forEach(s=>[-1,1].forEach(q=>box(.06,1,.06,0x22262a,s*.5,-.5,q*.5,C)));
  bewegt(g,t=>{const u=t+o.ph,x=o.X(u),y=o.Y(u);g.position.x=x;H.position.y=y-2.6;C.scale.y=Math.max(.3,h-.35-y-.8)});g.userData.fahrt=1;return g}

/* ---------- Containerlager mit Portalhubwagen: Stapelreihen, zwei Portalhubwagen fahren hin und her und heben Container, Kühlcontainer am Strom, Bürocontainer, Zaun zum Zuschauen ---------- */
function ortContainerlager(){const R=rahmen('Containerlager mit Portalhubwagen'),g=R.g;
  R.sch(0,0,14.6,0x9e9a92,.04);ctFlaeche(R,[[-14.6,2.4],[14.6,2.4],[13,7],[9,11.4],[3,14.4],[-3,14.4],[-9,11.4],[-13,7]],0xb4aea4,.09);
  /* Markierungen der Fahrspuren und Stellplätze */
  [[0,-1.6,20,.12],[0,-4.1,22,.12],[0,.9,22,.12],[0,-10.3,16,.12],[0,-4.6,16,.12]].forEach(q=>R.i('box',q[0],.06,q[1],q[2],.012,q[3],HFF.gelb));[-7,7].forEach(x=>{R.i('box',x,.06,-.1,.12,.012,3.2,0xf6f6f2);R.i('box',x-6.1,.06,-1.6,.12,.012,3,0xf6f6f2);R.i('box',x+6.1,.06,-1.6,.12,.012,3,0xf6f6f2)});
  /* Stapelreihe (20 Fuß), über die der zweite Portalhubwagen fährt; Kühlcontainer dahinter */
  [[-9.1,2],[-3.1,1],[3.1,2],[9.1,2]].forEach((b,i)=>{for(let j=0;j<b[1];j++)ctCont(R.i,b[0],j*2.62,-7.2,0,CT_F[(i*3+j*5+1)%12],false);R.kasten(b[0],-7.2,6,2.6,0)});
  [-3.2,3.2].forEach((x,i)=>{ctCont(R.i,x,0,-11.7,0,0xeaeae6,false);R.i('box',x+(i?3.06:-3.06),1.3,-11.7,.08,2.3,2.3,0x8a8e92);R.i('cyl',x+(i?3.12:-3.12),1.5,-11.7,.5,.06,.5,0x5a5e62);R.kasten(x,-11.7,6.2,2.6,0)});
  {const q=grp(7.4,0,-12,g);box(.5,1.5,.5,0x3a5a8a,0,.75,0,q,true);foLeucht(q,gBox,0x6ae06a,.26,1.2,0,.02,.12,.12);R.k(7.4,-12,.5);deStab(g,[7.2,1,-12],[6.3,1.2,-12.3],.04,0x1a1a1e);deStab(g,[7.3,.8,-12.2],[7.3,.15,-11.6],.04,0x1a1a1e)}
  {const m=hfR(R,8.3,-10.7,Math.PI*.8,6,{helm:0xf6f6f2,weste:HFF.orange,s:1.3});armSchwung(m,'ar',1.2,.3,1.8,0)}
  /* Portalhubwagen: einer setzt einen 40-Fuß-Container auf der Fahrspur ab, einer fährt über die Stapelreihe */
  ctHubwagen(R,-1.6,{h:9.4,lang:true,cf:CT_F[0],mi:3,ph:0,X:ctTakt([[2,-7,-7],[1.5,-7,-7],[1.5,-7,-7],[6,-7,7],[2,7,7],[1.5,7,7],[1.5,7,7],[6,7,-7]]),Y:ctTakt([[2,4.4,2.75],[1.5,2.75,2.75],[1.5,2.75,4.4],[6,4.4,4.4],[2,4.4,2.75],[1.5,2.75,2.75],[1.5,2.75,4.4],[6,4.4,4.4]])});
  ctHubwagen(R,-7.2,{h:10.8,lang:false,cf:CT_F[5],mi:10,ph:5,X:ctTakt([[2.5,-3.1,-3.1],[2,-3.1,-3.1],[2.5,-3.1,-3.1],[5,-3.1,3.1],[2.5,3.1,3.1],[2,3.1,3.1],[2.5,3.1,3.1],[5,3.1,-3.1]]),Y:ctTakt([[2.5,8.6,5.22],[2,5.22,5.22],[2.5,5.22,8.6],[5,8.6,8.6],[2.5,8.6,7.84],[2,7.84,7.84],[2.5,7.84,8.6],[5,8.6,8.6]])});
  R.kasten(-8,-1.6,8.4,4.8,0);R.kasten(0,-1.6,8.4,4.8,0);R.kasten(8,-1.6,8.4,4.8,0);[-8,0,8].forEach(x=>{R.kasten(x,-9.4,8,.9,0);R.kasten(x,-5,8,.9,0)});
  /* Zaun zum Betriebsbereich: gerade Seite zum Zuschauerplatz, Bogen außen herum */
  {const zs=[];for(let x=-14.5;x<=14.6;x+=1.6){R.i('cyl',x,.65,2,.06,1.3,.06,0x3a3e44);zs.push(x)}box(29.2,.08,.08,HFF.gelb,0,1.25,2,g);box(29.2,.08,.08,0x1a1a1e,0,.75,2,g);R.linie(-14.86,2,14.86,2,.15);
    const a0=Math.PI-.1355,a1=2*Math.PI+.1355,n=24;for(let i=0;i<n;i++){const a=a0+(a1-a0)*i/n,b=a0+(a1-a0)*(i+1)/n,p=[Math.cos(a)*14.8,Math.sin(a)*14.8],q=[Math.cos(b)*14.8,Math.sin(b)*14.8];R.linie(p[0],p[1],q[0],q[1],.15);const L=Math.hypot(q[0]-p[0],q[1]-p[1]),f=box(L,1.5,.05,0x5a7a6a,(p[0]+q[0])/2,1,(p[1]+q[1])/2,g);f.rotation.y=-Math.atan2(q[1]-p[1],q[0]-p[0]);R.i('cyl',p[0],.9,p[1],.07,1.8,.07,0x3a3e44)}}
  /* Bürocontainer (zwei übereinander) mit Außentreppe, Mitarbeiterin auf dem Absatz */
  {const q=grp(-9.4,0,6.6,g);[0,2.62].forEach((y,i)=>{box(6,2.6,2.5,i?0x2f6aa8:0xe8e8e2,0,y+1.3,0,q,true);[-1.8,0,1.8].forEach(x=>{box(1.1,.9,.06,0xeae2d0,x,y+1.6,1.27,q);box(.9,.7,.08,HFF.glas,x,y+1.6,1.28,q)});box(.9,2,.06,0x4a4e52,2.4,y+1.05,1.27,q)});
    const tr=grp(0,0,1.9,q);for(let i=0;i<8;i++)box(.42,.1,1.1,0x6a6e72,-2.6+i*.42,.32+i*.32,0,tr);deStab(tr,[-2.8,1.3,.55],[.6,3.9,.55],.04,HFF.gelb);box(1.6,.12,1.2,0x6a6e72,1.6,2.62,0,tr);box(.06,1,1.2,HFF.gelb,2.4,3.1,0,tr);
    const m=hfMensch(1.4,1.9,1.5708,14,{weste:HFF.gelb,s:1.3},q);m.g.position.y=2.68;bewegt(m.kopf,t=>{m.kopf.rotation.y=Math.sin(t*.5)*.6});R.kasten(-9.4,7.2,6.4,3.8,0)}
  /* Zuschauer am Zaun: Vater mit Kind, Vorarbeiterin mit Funkgerät */
  {hfR(R,5.4,3.4,Math.PI-.2,2,{gast:1,s:1.3});const k=hfR(R,6.6,3.1,Math.PI+.15,1,{s:1,ruck:HFB[1]});armSchwung(k,'ar',2.5,.4,3.6,0)}
  {const m=hfR(R,-3.8,3.3,Math.PI,9,{helm:0xf6f6f2,weste:HFF.gelb,funk:1,s:1.3});bewegt(m.kopf,t=>{m.kopf.rotation.y=Math.sin(t*.45)*.7})}
  ctMast(11.4,6.4,16,g,-2.6);R.k(11.4,6.4,.6);
  {euFahrrad(4.6,8.6,.4,HFB[2],g);R.k(4.6,8.6,.8)}
  /* Bänke zum Zuschauen, Blumenkübel */
  [[-5.6,7.6],[6,6.4]].forEach(p=>{const q=R.P(p[0],p[1]);hfBank(q[0],q[1],Math.PI+R.ry)});hfMensch(-5.3,7.6,Math.PI,19,{sitzt:1,y:.67,s:1.3,j:0x8a5a3a},g);
  [[-8.4,10],[8.6,9.6],[-3.8,10.6]].forEach(p=>{const q=R.P(p[0],p[1]);kuebel(q[0],q[1])})
  {const c=R.P(0,-6);hfMoewe(c[0],c[1],8,14,2,.32)}
  ctRand(R,14.2,34,(x,z)=>z>6)}

/* Diesellok zum Rangieren (zeigt nach +x): Vorbau, Führerstand mit offenen Fenstern, Puffer, Warnstreifen, drei weiße Spitzenlichter */
function ctLok(par,mi){const g=grp(0,0,0,par),Y=0xf2b42a,D=0x2a2a2e;box(6.6,.5,2.6,D,0,1.25,0,g,true);box(6.62,.18,2.62,HFF.rot,0,1.4,0,g);
  [-2.2,-1.2,1.2,2.2].forEach(x=>[-1,1].forEach(s=>{const w=cyl(.42,.12,0x1a1a1e,x,.83,s*.72,g);w.rotation.x=1.5708}));[-1.7,1.7].forEach(x=>[-1,1].forEach(s=>box(2,.4,.1,D,x,.85,s*1.02,g)));
  box(4,1.9,2,Y,-1.2,2.45,0,g,true);box(4.02,.2,2.02,HFF.rot,-1.2,1.7,0,g);[-2.4,-1.2,0].forEach(x=>[-1,1].forEach(s=>box(.7,.9,.04,0x8a6a1a,x,2.6,s*1.01,g)));cyl(.12,.5,D,-2.2,3.6,0,g);[-1,1].forEach(s=>box(4,.05,.05,0xf2f0ea,-1.2,2.4,s*1.15,g));
  box(2.1,1.5,2.6,Y,2.05,2.25,0,g,true);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>box(.14,1.3,.14,Y,2.05+p[0]*.98,3.65,p[1]*1.24,g));box(2.4,.25,2.8,Y,2.05,4.42,0,g);
  [[3.32,1.95,.8],[3.32,1.95,-.8],[3.32,4.05,0],[-3.32,1.9,.8],[-3.32,1.9,-.8],[-3.22,3.1,0]].forEach(p=>foLeucht(g,gSph,0xfffff0,p[0],p[1],p[2],.13,.13,.06));
  [-1,1].forEach(e=>{[-1,1].forEach(s=>{const b=cyl(.18,.5,0x8a8e92,e*3.5,1.25,s*.85,g);b.rotation.z=1.5708;const p=cyl(.3,.06,0x5a5e62,e*3.76,1.25,s*.85,g);p.rotation.z=1.5708});for(let i=0;i<4;i++)box(.04,.4,.6,i%2?0x1a1a1e:Y,e*3.31,1.25,-.95+i*.63,g)});
  const m=hfMensch(2.1,.4,1.5708,mi,{sitzt:1,y:3.02,s:1,j:0x2f6aa8},g);m.ar.rotation.x=-1;return g}
/* Containertragwagen (7 lang) mit einem 20-Fuß-Container */
function ctWagen(par,col){const g=grp(0,0,0,par),D=0x4a4e52;box(7,.36,2.5,D,0,1.3,0,g,true);box(7.02,.1,2.52,0x6a3a2a,0,1.15,0,g);
  [-2.4,2.4].forEach(x=>{[-1,1].forEach(s=>{const w=cyl(.42,.12,0x1a1a1e,x,.83,s*.72,g);w.rotation.x=1.5708;box(1.4,.36,.1,D,x,.85,s*1.02,g)})});
  [-1,1].forEach(e=>[-1,1].forEach(s=>{const b=cyl(.16,.45,0x8a8e92,e*3.7,1.25,s*.85,g);b.rotation.z=1.5708}));if(col!=null)hfContainer(g,0,1.48,0,col,0,false);return g}
/* Prellbock (rot-weiß) am Gleisende, zeigt nach +x */
function ctPrellbock(R,lx,lz,ry){const q=grp(lx,0,lz,R.g);q.rotation.y=ry||0;box(.8,1.2,2.6,HFF.rot,0,.85,0,q,true);for(let i=0;i<3;i++)box(.82,.18,2.62,0xf6f6f2,0,.6+i*.35,0,q);[-1,1].forEach(s=>{const b=cyl(.2,.5,0x8a8e92,.6,1.25,s*.85,q);b.rotation.z=1.5708});return q}
/* Gleis entlang lx (lokal): Schotterbett, Schwellen, zwei Schienen (Spurweite 1,435) */
function ctGleis(R,lz,x0,x1){const m=(x0+x1)/2,L=x1-x0;R.i('box',m,.12,lz,L,.24,3.4,0x8a8478);R.i('box',m,.05,lz,L+.4,.1,4,0x9a9488);for(let x=x0+.35;x<x1;x+=.7)R.i('box',x,.29,lz,.26,.1,2.5,0x6a5a4a);[-1,1].forEach(s=>R.i('box',m,.38,lz+s*.72,L,.16,.1,0x8a8e92))}

/* ---------- Hafenbahn mit Güterzug: Gleise mit Schotter, Rangierlok mit Containertragwagen fährt langsam hin und her, Signal, Rangiererin auf dem Tritt, Wagenmeisterin, Zuschauer am Zaun ---------- */
function ortHafenbahn(){const R=rahmen('Hafenbahn mit Güterzug'),g=R.g;
  R.sch(0,0,14.6,0x96a070,.04);ctFlaeche(R,[[-14.6,-.4],[14.6,-.4],[13,6],[9,11.4],[3,14.4],[-3,14.4],[-9,11.4],[-13,6]],0xb4aea4,.09);
  ctGleis(R,-4,-12.6,21.6);ctGleis(R,-9.5,-11,15.6);R.i('box',4.5,.03,-6.75,30,.04,2,0x8a8478);
  ctPrellbock(R,-13,-4,0);ctPrellbock(R,22,-4,Math.PI);ctPrellbock(R,-11.4,-9.5,0);ctPrellbock(R,16,-9.5,Math.PI);
  /* Güterzug: Lok und zwei Containertragwagen, fährt langsam hin und her; Rangiererin fährt auf dem Tritt mit */
  {const z=grp(8.6,0,-4,g);ctLok(z,7);const w1=grp(-7.75,0,0,z);ctWagen(w1,CT_F[1]);const w2=grp(-15.65,0,0,z);ctWagen(w2,CT_F[3]);
    box(.6,.06,.5,0x3a3e44,-19.3,.75,1.15,z);box(.06,1.6,.06,0xf2f0ea,-19.5,1.9,1.3,z);const r=hfMensch(-19.1,1.3,-1.5708,4,{helm:0xf6f6f2,weste:HFF.orange,s:1.3},z);r.g.position.y=.78;r.al.rotation.x=-2.6;armSchwung(r,'ar',2,.6,2.6,0);
    const X=ctTakt([[9,8.6,16],[6,16,16],[9,16,8.6],[6,8.6,8.6]]);bewegt(z,t=>{z.position.x=X(t);z.position.y=Math.abs(Math.sin(t*3))*.008});z.userData.fahrt=1;
    /* Signal zwischen den Gleisen: grün, solange der Zug fährt, sonst rot */
    const sg=grp(-10.4,0,-6.7,g);cyl(.1,4.6,0x3a3e44,0,2.3,0,sg,true);box(.7,1.5,.3,0x1a1a1e,0,4.6,0,sg);box(.9,.1,.5,0x1a1a1e,0,5.4,.1,sg);const sw=grp(0,0,0,sg);sw.rotation.y=1.5708;const lr=ctLampe(sw,0,5,.17,0xff2a2a,.2),lg=ctLampe(sw,0,4.3,.17,0x2ae04a,.2);box(.8,.08,.06,0xf6f6f2,0,3.6,0,sg);R.k(-10.4,-6.7,.4);
    bewegt(sw,t=>{const T=((t%30)+30)%30,f=T<9||(T>15&&T<24);lg.scale.setScalar(f?1:.001);lr.scale.setScalar(f?.001:1)})}
  /* Abgestellter Zug auf dem zweiten Gleis, Wagenmeisterin prüft die Räder mit dem Hammer, Rangierer mit Funkgerät */
  {const z=grp(5,0,-9.5,g);const w1=grp(0,0,0,z);ctWagen(w1,CT_F[7]);const w2=grp(-7.9,0,0,z);ctWagen(w2,CT_F[8]);const w3=grp(7.9,0,0,z);ctWagen(w3,CT_F[2])}
  {const m=hfR(R,2.6,-7.4,Math.PI,8,{helm:HFF.gelb,weste:HFF.orange,s:1.3});const hm=grp(0,-.9,.25,m.ar);cyl(.04,.7,0x6a4a2a,0,.3,0,hm);box(.3,.14,.14,0x3a3e44,0,.62,0,hm);armSchwung(m,'ar',1.2,.5,4,0)}
  {const m=hfR(R,-4,-6.9,1.4,11,{helm:0xf6f6f2,weste:HFF.orange,funk:1,s:1.3});bewegt(m.kopf,t=>{m.kopf.rotation.y=Math.sin(t*.4)*.6})}
  /* Gleisbereich gesperrt (Zaun), in kleinen Stücken */
  R.kasten(4.75,-6.3,35.5,10,0);{for(let x=-12.6;x<=21.6;x+=1.7)R.i('cyl',x,.55,-1,.06,1.1,.06,0x3a3e44);box(34.2,.08,.08,HFF.gelb,4.5,1.05,-1,g);box(34.2,.06,.06,0x1a1a1e,4.5,.65,-1,g)}
  /* Rangierbüro (kleines Backsteinhaus), Bank, Zuschauer am Zaun (Opa mit zwei Kindern) */
  {const q=grp(9.6,0,5.6,g);q.rotation.y=-.3;box(3.6,2.8,3,HFF.ziegel,0,1.4,0,q,true);box(3.7,.3,3.1,HFF.ziegelD,0,2.9,0,q);deDach(q,0,3,0,3.6,3,1.1,0x4a4a52,HFF.ziegel);box(1,2.1,.1,HFF.gruenD,-.9,1.05,1.52,q);deFenster(q,.8,1.6,1.52,.9,.8,0xeae2d0,HFF.glas);R.kasten(9.6,5.6,3.8,3.2,-.3)}
  {const q=R.P(-8.4,4.6);hfBank(q[0],q[1],Math.PI+R.ry);hfMensch(-8.1,4.6,Math.PI,10,{sitzt:1,y:.67,s:1.3,hr:0xd8d8d0,j:0x6a5a48},g)}
  {const a=hfR(R,-3.6,.4,Math.PI-.1,3,{s:1,ruck:HFB[0]});armSchwung(a,'ar',2.4,.3,3,0);const b=hfR(R,-2.4,.6,Math.PI+.2,5,{s:1});armSchwung(b,'al',2.7,.4,4.2,1);hfR(R,-5.2,1,Math.PI,14,{gast:1,hr:0xd8d8d0,s:1.3})}
  [[-12,2.8],[12.6,1.2]].forEach(p=>{const q=R.P(p[0],p[1]);hfLaterne(q[0],q[1])});
  {const c=R.P(4,-5);hfMoewe(c[0],c[1],9,12,4,.3)}
  /* Lager für Gleisbau: Schwellenstapel, Schienenstücke, Kabeltrommel */
  {for(let j=0;j<3;j++)for(let i=0;i<5;i++)R.i('box',5.6+(j%2?.1:0),.18+j*.27,6.2+i*.34-.68,2.6,.24,.28,0x6a5a4a,0);[0,1,2].forEach(i=>R.i('box',5.6,.9,6.2-.4+i*.4,4.4,.14,.1,0x8a8e92,0));R.kasten(5.6,6.2,4.6,2,0);
   const t=grp(-6.4,0,7.2,g);[-1,1].forEach(q=>{const sc=cyl(.75,.08,0x8a6a3a,0,.75,q*.45,t);sc.rotation.x=1.5708});const kt=cyl(.45,.82,0x1a1a1e,0,.75,0,t);kt.rotation.x=1.5708;R.k(-6.4,7.2,.9)}
  ctRand(R,14.2,34,(x,z)=>z>2)}

/* ---------- Lkw-Abfertigung: Ringstraße mit Einfahrt und Ausfahrt, Häuschen mit Fenster auf der Insel, Schranken gehen auf und zu, Ampel, Kameratorbogen, Waage; ein Lkw fährt vor, einer wartet ---------- */
function ortLkw(){const R=rahmen('Lkw-Abfertigung'),g=R.g,A=0x4a4c50;
  R.sch(0,0,11.8,0x8eb066,.04);ctFlaeche(R,[[-11.4,.2],[11.4,.2],[10.4,5],[7,9],[2.8,11.6],[-2.8,11.6],[-7,9],[-10.4,5]],0xb4aea4,.09);
  /* Fahrbahn: Einfahrt (Süd), Wendebögen, Ausfahrt (Nord); Insel mit Rasen; Markierungen */
  [-2.2,-8.2].forEach(z=>{R.i('box',0,.07,z,22,.06,3.2,A);for(let x=-10;x<=10;x+=2.5)R.i('box',x,.105,z+(z>-5?1.45:-1.45),1.4,.012,.1,0xf6f6f2)});
  [-1,1].forEach(e=>{for(let i=0;i<12;i++){const a=(i+.5)/12*Math.PI,x=e*(11+Math.sin(a)*3),z=-5.2+Math.cos(a)*3;R.i('box',x,.07,z,1.9,.06,3.3,A,e>0?-a+1.5708:a+1.5708)}});
  R.i('box',0,.11,-5.2,17,.22,2.2,0xa8a49c);R.i('box',0,.23,-5.2,16.6,.04,1.9,0x7aa456);R.i('box',-5.5,.11,-2.2,5,.03,2.9,0x6a6e72);for(let i=0;i<5;i++)R.i('box',-7.6+i,.13,-2.2,.06,.012,2.8,0x8a8e92);
  /* Parkbucht für den wartenden Lkw */
  R.i('box',-6,.1,3,12,.03,3.2,A);
  /* Häuschen auf der Insel: Fenster zur Einfahrt (offen), Kontrolleurin reicht die Papiere */
  {const q=grp(.6,.24,-5.2,g);box(2.6,1.2,2,0xf2f0ea,0,.6,0,q,true);box(2.6,.95,.1,0xf2f0ea,0,2.15,-.95,q);[-1,1].forEach(s=>box(.12,2.5,2,0xf2f0ea,s*1.24,1.25,0,q,true));box(2.8,.08,.3,0xb8bcc0,0,1.22,1.1,q);box(3.2,.25,2.6,0x1f3a68,0,2.75,0,q);box(1.8,.9,.06,HFF.glas,0,2.0,-1.02,q);box(.06,1.8,.8,0x4a4e52,-1.3,.9,-.4,q);
    const m=hfMensch(0,.1,0,12,{s:1.3,j:0x1f3a68,muetze:0x1f3a68},q);armSchwung(m,'ar',1.3,.25,1.5,0);R.kasten(.6,-5.2,2.8,2.1,0)}
  /* Vordach über beiden Spuren */
  {[[-3,-.3],[4.2,-.3],[-3,-4.2],[4.2,-4.2],[-3,-6.2],[4.2,-6.2],[-3,-10.1],[4.2,-10.1]].forEach(p=>{cyl(.18,5.6,0xb8bcc0,p[0],2.8,p[1],g,true);R.k(p[0],p[1],.3)});box(8.2,.4,10.8,0xf2f0ea,.6,5.8,-5.2,g,true);box(8.24,.3,10.84,0x2f6aa8,.6,5.5,-5.2,g);for(let i=0;i<4;i++)foLeucht(g,gBox,0xfff6d0,-1.6+i*1.5,5.32,-2.2,.8,.06,.4)}
  /* Kameratorbogen über der Einfahrt (liest die Containernummern) */
  {[-.4,-4].forEach(z=>{box(.3,5,.3,0x8a8e92,-6.6,2.5,z,g,true);R.k(-6.6,z,.3)});box(.4,.4,4,0x8a8e92,-6.6,5,-2.2,g);[-3.2,-2.2,-1.2].forEach(z=>{box(.4,.3,.3,0xd8d8d0,-6.4,4.6,z,g);foLeucht(g,gSph,0x2a2a3a,-6.2,4.6,z,.08)})}
  /* Schranken: Einfahrt nach dem Häuschen, Ausfahrt; Ampel an der Einfahrt */
  const sch=(x,z,s)=>{box(.4,1.1,.4,0xf2f0ea,x,.55,z,g,true);box(.42,.2,.42,HFF.rot,x,.9,z,g);R.k(x,z,.35);const a=grp(x,1,z,g);a.userData.keep=1;for(let i=0;i<6;i++)box(.1,.12,.56,i%2?0xf6f6f2:HFF.rot,0,0,-s*(.3+i*.56),a);cyl(.06,.12,0x3a3e44,0,0,0,a).rotation.z=1.5708;return a};
  const s1=sch(2.6,-.45,1),s2=sch(-4.2,-9.95,-1);
  const amp=grp(3.4,0,-.35,g);cyl(.08,3,0x3a3e44,0,1.5,0,amp,true);box(.5,1.4,.45,0x1a1a1e,0,3.4,0,amp);const aw=grp(0,0,0,amp);aw.rotation.y=-1.5708;const ar2=ctLampe(aw,0,3.85,.24,0xff2a2a,.16),ay=ctLampe(aw,0,3.4,.24,0xffb020,.16),ag=ctLampe(aw,0,2.95,.24,0x2ae04a,.16);R.k(3.4,-.35,.3);
  /* Ringstraße für den vorfahrenden Lkw: hält am Häuschen, Schranke öffnet, fährt durch, wendet, fährt über die Ausfahrt */
  {const P=[];for(let x=-11;x<11;x+=1)P.push([x,-2.2]);for(let i=0;i<12;i++){const a=i/12*Math.PI;P.push([11+Math.sin(a)*3,-5.2+Math.cos(a)*3])}for(let x=11;x>-11;x-=1)P.push([x,-8.2]);for(let i=0;i<12;i++){const a=i/12*Math.PI;P.push([-11-Math.sin(a)*3,-5.2-Math.cos(a)*3])}
    const B=bahn(P),v=2.4,D=7,Ld=11,T=B.L/v+D,tA=Ld/v,uo=22+3*Math.PI+15.2,tz=grp(0,0,0,g),tr=grp(0,0,0,g);const zm=ctZug(tz,0xc8342a,9),fa=zm.userData.fahrer;ctChassis(tr,false,CT_F[2]);tz.userData.fahrt=1;tr.userData.fahrt=1;tr.userData.keep=1;fa.ar.userData.keep=1;
    const U=s=>{let u=s<tA?s*v:(s<tA+D?Ld:(s-D)*v);const e=u-Ld,E=6,a=Math.abs(e);if(a<E)u=Ld+Math.sign(e)*(2*a*a/E-a*a*a/(E*E));return u};
    bewegt(tz,t=>{const s=((t%T)+T)%T,u=U(s),p=B.at(u),l=Math.hypot(p[2],p[3])||1,dx=p[2]/l,dz=p[3]/l,kx=p[0]-dx*1.6,kz=p[1]-dz*1.6,q=B.at(u-4.8);
      tz.position.set(p[0],0,p[1]);tz.rotation.y=Math.atan2(-dz,dx);tr.position.set(kx,0,kz);tr.rotation.y=Math.atan2(-(kz-q[1]),kx-q[0]);
      const f1=s<tA+D-2.6?(s<tA?0:0):(s<tA+D?ctE((s-(tA+D-2.6))/1.6):ctE((Ld+12.2-u)/1.6)),f2=ctE(Math.min(u-(uo-6),uo+10-u)/1.6);
      s1.rotation.x=f1*1.45;s2.rotation.x=-f2*1.45;const rt=f1<.05,gr=f1>.95;ar2.scale.setScalar(rt?1:.001);ag.scale.setScalar(gr?1:.001);ay.scale.setScalar(!rt&&!gr?1:.001);
      fa.ar.rotation.x=(s>tA&&s<tA+D)?-1.9+Math.sin(t*2)*.1:-1.1})}
  /* Ringstraße gesperrt: Zaun an der Einfahrt, Linien um die Wendebögen und an der Nordseite */
  {for(let x=-11;x<=11;x+=1.6)if(Math.abs(x-3)>.8)R.i('cyl',x,.55,-.15,.05,1.1,.05,0x3a3e44);box(22,.07,.07,HFF.gelb,0,1.05,-.15,g);R.linie(-11,-.15,11,-.15,.15);R.linie(-11,-10.25,11,-10.25,.15);
    [-1,1].forEach(e=>{for(let i=0;i<10;i++){const a=i/10*Math.PI,b=(i+1)/10*Math.PI;R.linie(e*(11+Math.sin(a)*5.05),-5.2+Math.cos(a)*5.05,e*(11+Math.sin(b)*5.05),-5.2+Math.cos(b)*5.05,.15)}});
    for(let i=0;i<18;i++){const a=i/18*Math.PI,e=i%2?1:-1;const q=R.P(e*(11+Math.sin(a)*5.6),-5.2+Math.cos(a)*5.6);if(!imSee(q[0],q[1],1))hfBusch(q[0],q[1],.7)}for(let x=-9;x<=9;x+=3){const q=R.P(x,-10.9);hfBusch(q[0],q[1],.75)}}
  /* Wartender Lkw in der Parkbucht, Fahrerin mit Frachtpapieren, Kollegin mit Weste */
  {const q=grp(-2.8,0,3,g);ctZug(q,0x2f6aa8,null);const c=grp(-4.4,0,3,g);ctChassis(c,false,CT_F[6]);R.kasten(-5.6,3,11.4,2.6,0)}
  {const f=hfR(R,-3,4.6,-2.4,15,{karte:1,s:1.3,j:0x8a3a8a});armSchwung(f,'ar',.4,.2,1.2,0)}
  {const m=hfR(R,3.6,6.2,Math.PI+.9,17,{helm:0xf6f6f2,weste:HFF.gelb,s:1.3});armSchwung(m,'al',1.6,.3,1.8,1)}
  /* Mutter und Kind schauen zu */
  {hfR(R,6.4,1.4,Math.PI-.3,16,{gast:1,s:1.3,rock:true});const k=hfR(R,7.6,1.2,Math.PI+.2,4,{s:1,ruck:HFB[7]});armSchwung(k,'ar',2.6,.35,4,0)}
  [[-10.2,2.4],[9.6,3]].forEach(p=>{const q=R.P(p[0],p[1]);hfLaterne(q[0],q[1])});
  ctRand(R,11.6,30,(x,z)=>z>.6)}

/* ---------- Leitstand: verglaste Leitwarte auf Stützen mit Pulten, Bildschirmen und Bildwand, Leute an den Pulten, Antennen und Radarschüssel auf dem Dach, Funkmast, Windsack ---------- */
function ortLeitstand(){const R=rahmen('Leitstand'),g=R.g,W=0xf2f0ea,Y0=5.4;
  R.sch(0,0,10.8,0x8eb066,.04);ctFlaeche(R,[[-10.4,-6],[-6,-9.2],[6,-9.2],[10.4,-6],[10.6,2],[8,7],[3,10.2],[-3,10.2],[-8,7],[-10.6,2]],0xb4aea4,.09);
  for(let i=0;i<40;i++){const a=i*2.39996,q=2+Math.sqrt(i/40)*6.4,x=Math.cos(a)*q,z=Math.sin(a)*q+1;if(z<-.6||Math.abs(x)<3&&z>4)continue;R.i('box',x,.1,z,.9,.03,.9,[0xa8a298,0xbcb6ac,0xc4beb2][i%3],a)}
  /* Erdgeschoss hinten (Eingang), Stützen vorn, Deckenplatte */
  {box(12.2,5,3.2,0xb8b4ac,0,2.5,-6.2,g,true);box(1.4,2.8,.1,0x4a4e52,-2,1.4,-4.55,g);[-4.6,2,4.4].forEach(x=>deFenster(g,x,2.4,-4.56,1.2,1.2,0xeae2d0,HFF.glas));R.kasten(0,-6.2,12.4,3.4,0);
    [-5.6,0,5.6].forEach(x=>{cyl(.35,5,0xb8b4ac,x,2.5,-1.5,g,true);R.k(x,-1.5,.45)});box(12.6,.4,7,0xd8d4cc,0,5.2,-4.6,g,true)}
  /* Leitwarte: Rückwand mit Bildwand, Seitenwände, schräge Glasfront mit Brüstung */
  {box(12.4,3.8,.2,W,0,Y0+1.9,-7.9,g,true);[-1,1].forEach(s=>box(.2,3.8,6.6,W,s*6.1,Y0+1.9,-4.6,g,true));box(12.4,.9,.2,W,0,Y0+.45,-1.3,g);
    const gl=glas(12,3,.06,0,Y0+2.4,-1.15,g);gl.rotation.x=-.18;for(let i=0;i<6;i++){const m=box(.1,3.1,.12,0x3a3e44,-6+i*2.4,Y0+2.4,-1.12,g);m.rotation.x=-.18}box(12.6,.4,7.6,W,0,Y0+4,-4.6,g,true);box(12.64,.3,7.64,HFF.marine,0,Y0+3.75,-4.6,g)}
  /* Bildwand mit Lageplan des Terminals: Wasser, Kai, Schiffe, Containerreihen */
  {const q=grp(0,Y0+2.2,-7.78,g);box(9,2.4,.08,0x1a2230,0,0,0,q);foLeucht(q,gBox,0x2a5a9a,0,.75,.05,8.6,.7,.02);foLeucht(q,gBox,0x9aa4ac,0,.3,.05,8.6,.18,.02);[[-2.5,.85,2.6],[2.2,.85,3.2]].forEach(p=>foLeucht(q,gBox,0xf6f6f2,p[0],p[1],.07,p[2],.25,.02));
    for(let i=0;i<14;i++)foLeucht(q,gBox,[0xe8605a,0xf2c02a,0x6ae06a,0x5ab0e8][i%4],-3.9+(i%7)*1.3,-.2-Math.floor(i/7)*.5,.07,.9,.3,.02)}
  /* Pulte mit Bildschirmen, drei Leute sitzen und schauen hinaus, eine Disponentin zeigt auf die Bildwand */
  {box(10,.9,1,0xd8d8d0,0,Y0+.45,-2.6,g);for(let i=0;i<6;i++){const x=-4.2+i*1.7;box(1.3,.85,.08,0x1a1e24,x,Y0+1.4,-2.25,g);foLeucht(g,gBox,[0x5ab0e8,0x6ae06a,0x5ab0e8][i%3],x,Y0+1.4,-2.3,1.16,.7,.02)}
    [[-3.4,2],[0,7],[3.4,13]].forEach((p,i)=>{box(.6,.1,.6,0x3a3e44,p[0],Y0+.62,-3.6,g);const m=hfMensch(p[0],-3.55,0,p[1],{sitzt:1,y:Y0+.67,s:1.15,j:[0x2f6aa8,0xf2f0ea,0x6a6a72][i]},g);m.ar.rotation.x=-1.2;m.al.rotation.x=-1.1;if(i===1)armSchwung(m,'al',1.2,.15,2.2,0)});
    const d=hfMensch(2.2,-6.6,Math.PI,9,{s:1.3,j:0xc8342a,funk:1},g);d.g.position.y=Y0;armSchwung(d,'ar',2.3,.15,1.2,0)}
  /* Dach: Antennen, Radarschüssel dreht sich, Warnlicht blinkt */
  {[-4.6,-3.8].forEach(x=>cyl(.05,3,0x3a3e44,x,Y0+5.7,-6.8,g));const sb=grp(4.4,Y0+4.4,-6.6,g);cyl(.12,1,0x8a8e92,0,.5,0,sb);const sc=sph(.8,0xf2f0ea,0,1.2,.2,sb,1,1,.35);sc.rotation.x=-.5;
    const rm=grp(0,Y0+4.2,-4.4,g);cyl(.3,2.2,0x8a8e92,0,1.1,0,rm,true);const rd=grp(0,2.35,0,rm);box(3.2,.3,.4,0x2a2e32,0,.2,0,rd);box(.5,.5,.5,0x6a6e72,0,-.1,0,rd);bewegt(rd,t=>{rd.rotation.y=t*1.3});
    const wl=grp(-4.2,Y0+7.3,-6.8,g);foLeucht(wl,gSph,0xff2a2a,0,0,0,.16);wl.userData.keep=1;bewegt(wl,t=>{wl.scale.setScalar(Math.sin(t*3)>0?1:.4)})}
  /* Außentreppe zur Leitwarte (Ostseite), Mitarbeiter steigt hinauf */
  {const q=grp(7.4,0,-.8,g);for(let i=0;i<15;i++)box(1.6,.12,.42,0x8a8e92,0,.35+i*.34,3.1-i*.4,q);[-1,1].forEach(s=>{deStab(q,[s*.85,.2,3.3],[s*.85,5.2,-2.8],.08,0x6a6e72);deStab(q,[s*.85,1.2,3.3],[s*.85,6.2,-2.8],.04,HFF.gelb)});box(1.6,.2,1.6,0x8a8e92,0,5.2,-3.6,q);R.kasten(7.4,-2.2,2,8.4,0);
    const m=hfMensch(0,1.2,Math.PI,16,{helm:0xf6f6f2,weste:HFF.orange,s:1.3},q);m.g.position.y=2.02}
  /* Funkmast (Gittermast) mit Warnlicht */
  {const q=grp(-8.4,0,-6.4,g);const H=16;[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>deStab(q,[p[0]*.9,0,p[1]*.9],[p[0]*.25,H,p[1]*.25],.08,0xd8d8d0));for(let i=1;i<7;i++){const y=i*H/7,w=.9-.65*y/H;[[-1,-1,1,-1],[1,-1,1,1],[1,1,-1,1],[-1,1,-1,-1]].forEach(p=>deStab(q,[p[0]*w,y,p[1]*w],[p[2]*w,y,p[3]*w],.04,HFF.rot))}
    [[.6,11],[-.6,13]].forEach(p=>{const d=cyl(.6,.2,0xf2f0ea,p[0],p[1],0,q);d.rotation.z=1.5708});const wl=grp(0,H+.3,0,q);foLeucht(wl,gSph,0xff2a2a,0,0,0,.2);wl.userData.keep=1;bewegt(wl,t=>{wl.scale.setScalar(Math.sin(t*2.2+1)>0?1:.4)});R.kasten(-8.4,-6.4,2.2,2.2,0)}
  /* Windsack am Mast */
  {const q=grp(-5.2,0,6.8,g);cyl(.08,6,0xd8d8d0,0,3,0,q,true);const w=grp(0,5.8,0,q);for(let i=0;i<4;i++){const c=cyl(.38-i*.07,.6,i%2?0xf6f6f2:HFF.orange,.35+i*.6,0,0,w);c.rotation.z=1.5708}bewegt(w,t=>{w.rotation.y=Math.sin(t*.4)*.8;w.rotation.z=-.15-Math.sin(t*1.7)*.08});R.k(-5.2,6.8,.3)}
  /* Servicewagen mit Rundumleuchte, Fahrräder, Bank mit Pause */
  {const q=grp(-7.6,0,2.2,g);q.rotation.y=1.5708;box(4,1,1.9,HFF.gelb,0,.9,0,q,true);box(2,1,1.8,HFF.gelb,.6,1.9,0,q);box(.06,.8,1.6,HFF.glas,1.62,1.9,0,q);[[1.3,.95],[-1.3,.95],[1.3,-.95],[-1.3,-.95]].forEach(p=>{const w=cyl(.38,.28,0x1a1a1e,p[0],.38,p[1],q);w.rotation.x=1.5708});
    const b=grp(.6,2.55,0,q);box(.6,.2,.3,0xff8a1a,0,0,0,b);foLeucht(b,gBox,0xffb040,.31,0,0,.02,.16,.2);bewegt(b,t=>{b.rotation.y=t*3.6});R.kasten(-7.6,2.2,2.1,4.2,0)}
  {const q=grp(4.2,0,-.2,g);[0,.8].forEach((z,i)=>euFahrrad(0,z,0,HFB[i*3],q));R.kasten(4.2,.2,2.2,1.6,0)}
  {const q=R.P(-3.4,2.4);hfBank(q[0],q[1],R.ry);const m=hfMensch(-3.4,2.4,0,4,{sitzt:1,y:.67,s:1.3,weste:HFF.orange},g);const tb=grp(0,-.85,.25,m.ar);cyl(.1,.25,0xf6f6f2,0,0,0,tb);armSchwung(m,'ar',1.3,.4,1.1,0)}
  hfLaeufer(R,[[2.8,8.2],[6.4,4],[7,4.4],[3.4,8.6]],.8,0,18,{helm:HFF.gelb,weste:HFF.orange,s:1.3});
  [[8.6,3.2],[-9.6,-1]].forEach(p=>{const q=R.P(p[0],p[1]);hfLaterne(q[0],q[1])});
  ctRand(R,10.4,28,(x,z)=>z>1||Math.abs(x)>9.6)}

/* ---------- Zwischen den Orten des Terminals: Containerblöcke, Flutlichtmasten, Chassis-Parkplatz, Pausenplätze, Pappelreihen, Zugmaschinen (gegen kahle Flächen) ---------- */
/* Abstand zum Wasser aller Bäche und Ströme (Uferlinie), zusätzlich zu imSee */
function ctUfer(x,z){let m=99;WL.forEach(q=>{const P=q.s;for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i],vx=b[0]-a[0],vz=b[1]-a[1],l=vx*vx+vz*vz||1;let t=((x-a[0])*vx+(z-a[1])*vz)/l;t=t<0?0:t>1?1:t;const d=Math.hypot(x-a[0]-vx*t,z-a[1]-vz*t)-q.w/2;if(d<m)m=d}});return m}
function ctZwischen(){let ns=16122027;const nr=()=>{ns=(ns*16807)%2147483647;return(ns-1)/2147483646};const L=[];
  const linieAb=(x,z)=>{let m=99;sperrLinien.forEach(q=>{if(q.r>3)return;const vx=q.x2-q.x1,vz=q.z2-q.z1,l=vx*vx+vz*vz||1;let t=((x-q.x1)*vx+(z-q.z1)*vz)/l;t=t<0?0:t>1?1:t;const d=Math.hypot(x-q.x1-vx*t,z-q.z1-vz*t);if(d<m)m=d});return m};
  const frei=(x,z,r)=>gebAn(x,z)==='CT'&&wegAbstand(x,z)>r+1.4&&!imSee(x,z,r+3)&&ctUfer(x,z)>r+3&&EXTRAZONEN.every(e=>Math.hypot(e.x-x,e.z-z)>e.r+r+2)&&!vorOrt(x,z,1)&&L.every(p=>Math.hypot(p[0]-x,p[1]-z)>p[2]+r+3)&&!colliders.some(c=>Math.hypot(c.x-x,c.z-z)<c.r+r)&&!sperrKaesten.some(k=>Math.hypot(k.x-x,k.z-z)<Math.hypot(k.hb,k.ht)+r)&&linieAb(x,z)>r+.5;
  const setze=(r,n,fn)=>{let k=0,t=0;while(k<n&&t++<1600){const x=40+nr()*136,z=-38+nr()*104;if(!frei(x,z,r))continue;L.push([x,z,r]);fn(x,z,zumWeg(x,z),k);k++}};
  const ring=(x,z,r0,r1,n)=>{for(let i=0;i<n;i++){const a=nr()*6.283,q=r0+nr()*(r1-r0);if(wegAbstand(x+Math.cos(a)*q,z+Math.sin(a)*q)>1)hfGras(x+Math.cos(a)*q,z+Math.sin(a)*q,.6+nr()*.5)}};
  /* Containerblöcke: drei Reihen 40-Fuß-Container, verschieden hoch gestapelt */
  setze(7.6,7,(x,z,ry,k)=>{const a=ry+Math.PI/2,c=Math.cos(a),s=Math.sin(a);[-2.6,0,2.6].forEach((v,i)=>{const n=1+Math.floor(nr()*4);for(let j=0;j<n;j++)ctCont(inst,x+v*s,j*2.62,z+v*c,a,CT_F[Math.floor(nr()*12)],true)});sperrKasten(x,z,12.4,8,a);ring(x,z,7,8.6,10)});
  /* Flutlichtmasten */
  setze(1.6,7,(x,z,ry)=>{ctMast(x,z,17,null,ry);ring(x,z,.8,2,5)});
  /* Kühlcontainer-Block (weiß) mit Stromsäule */
  setze(5.4,2,(x,z,ry)=>{const a=ry+Math.PI/2,c=Math.cos(a),s=Math.sin(a);[-1.3,1.3].forEach(v=>{for(let j=0;j<2;j++)ctCont(inst,x+v*s,j*2.62,z+v*c,a,0xeaeae6,false)});const g=grp(x,0,z);g.rotation.y=a;box(.5,1.6,.5,0x3a5a8a,4.4,.8,0,g,true);foLeucht(g,gBox,0x6ae06a,4.4,1.3,.26,.12,.12,.02);sperrKasten(x,z,9.6,5.4,a);ring(x,z,5,6.4,6)});
  /* Chassis-Parkplatz: leere Auflieger nebeneinander */
  setze(6.2,2,(x,z,ry,k)=>{const g=grp(x,0,z);g.rotation.y=ry;box(9,.04,8.4,0x6a6c70,0,.08,0,g);for(let i=0;i<3;i++){const c=grp(-2.8+i*2.8,0,3.2,g);c.rotation.y=-1.5708;ctChassis(c,i===1,i===2?CT_F[(k+4)%12]:null)}sperrKasten(x,z,9,8.6,ry);ring(x,z,6,7.4,6)});
  /* Pausenplatz: Tisch mit Bänken, zwei Leute mit Weste, Helme auf dem Tisch */
  setze(3.4,3,(x,z,ry,k)=>{const g=grp(x,0,z);g.rotation.y=ry;box(2.4,.1,1,HFF.holz,0,.95,0,g,true);[-1,1].forEach(s=>{box(2.4,.08,.4,HFF.holz,0,.6,s*.9,g);[-.9,.9].forEach(q=>box(.08,.6,.08,HFF.holzD,q,.3,s*.9,g))});[-.9,.9].forEach(q=>box(.1,.95,.1,HFF.holzD,q,.47,0,g));sph(.3,HFF.gelb,-.6,1.08,.1,g,1,.6,1);sph(.3,0xf6f6f2,.5,1.08,-.1,g,1,.6,1);
    const m1=hfMensch(-.5,.9,Math.PI,20+k,{sitzt:1,y:.67,weste:HFF.orange,s:1.3},g);const m2=hfMensch(.6,-.9,0,23+k,{sitzt:1,y:.67,weste:HFF.gelb,s:1.3},g);const tb=grp(0,-.85,.25,m2.ar);cyl(.1,.25,0xf6f6f2,0,0,0,tb);armSchwung(m2,'ar',1.4,.35,1.2,k);armSchwung(m1,'al',.9,.2,1.6,k+1);sperrKasten(x,z,2.8,2.6,ry);ring(x,z,2.6,3.6,6)});
  /* Pappelreihe als Windschutz */
  setze(6,5,(x,z,ry)=>{const c=Math.cos(ry),s=Math.sin(ry);for(let i=0;i<4;i++){const u=-4.5+i*3;hfPappel(x+u*c,z-u*s,.8+nr()*.25)}for(let i=0;i<6;i++){const u=-5+i*2;hfBusch(x+u*c+1.6*s,z-u*s+1.6*c,.7)}ring(x,z,2,5,8)});
  /* abgestellte Zugmaschine mit Fahrer */
  setze(4.2,2,(x,z,ry,k)=>{const g=grp(x,0,z);g.rotation.y=ry+.4;ctZug(g,[0xf2c02a,0x2f8a4a][k],null);const m=hfMensch(1.2,2,Math.PI,26+k,{helm:0xf6f6f2,weste:HFF.orange,s:1.3},g);armSchwung(m,'ar',1.5,.3,1.4,k);sperrKasten(x,z,5.6,3.4,ry+.4);kreis(x+Math.cos(ry+.4)*1.2+Math.sin(ry+.4)*2,z-Math.sin(ry+.4)*1.2+Math.cos(ry+.4)*2,.6);ring(x,z,3.6,4.8,6)});
  /* Möwen über dem Terminal */
  [[120,30,14,16],[80,-10,12,13],[140,10,10,18]].forEach((p,i)=>hfMoewe(p[0],p[1],p[2],p[3],i*2,i%2?-.3:.28));
  window.__ctZw=L.length}

function etappeCT(){[ortContainerbruecken,ortContainerschiff,ortContainerlager,ortHafenbahn,ortLkw,ortLeitstand].forEach(f=>{try{f()}catch(e){console.error('Fehler in '+f.name+':',e)}});try{ctZwischen()}catch(e){console.error('Fehler in ctZwischen:',e)}}
/* ---------- Teil fi.js ---------- */
/* ==================== Gebiet Fischereihafen (5 Orte, Kürzel fh) ==================== */
/* Lokale Koordinaten je Ort: +z zeigt zum Stichweg (Eingang). Schiffe zeigen nach +x (Bug vorn); Backbord (links, -z) rot, Steuerbord (rechts, +z) grün. */
const FH_RING=new THREE.TorusGeometry(.55,.16,6,14);
const FH_HALB=new THREE.CircleGeometry(1,20,0,Math.PI);
const FH_GLAS=new THREE.MeshLambertMaterial({color:0xa8d0e0,transparent:true,opacity:.42,side:THREE.DoubleSide,depthWrite:false});
const FH_EIS=new THREE.MeshLambertMaterial({color:0xcfe8f4,transparent:true,opacity:.78});
const FH_DUNST=new THREE.MeshLambertMaterial({color:0xf2f8fc,transparent:true,opacity:.38,depthWrite:false});
const FH_RAUCH=new THREE.MeshLambertMaterial({color:0xb8b8b4,transparent:true,opacity:.5,depthWrite:false});
/* Fischarten: Farbe, Halbachsen x, y, z, Zahl je Kiste (0 Hering, 1 Kabeljau, 2 Scholle, 3 Rotbarsch, 4 Makrele, 5 Seelachs) */
const FH_ART=[[0x9fb4c4,.3,.08,.1,4],[0x8a8a5e,.44,.13,.15,2],[0x8a6a44,.3,.045,.22,3],[0xd0503a,.36,.12,.13,3],[0x3a7a8a,.36,.09,.1,3],[0x4e5e6a,.42,.11,.13,3]];

/* Kai-Rahmen: Ufer bei v = 0 (v < 0 Wasser), u läuft am Ufer entlang; th = Drehung gegen den Ort, v0 = Lage des Ufers bei lx = 0 */
function fhKai(R,th,v0){const g=grp(0,0,v0,R.g);g.rotation.y=th;const c=Math.cos(th),s=Math.sin(th),Q=(u,v)=>[u*c+v*s,-u*s+v*c+v0];
  return {g,Q,th,
    k:(u,v,r)=>{const q=Q(u,v);R.k(q[0],q[1],r)},
    kasten:(u,v,w,d,rot)=>{const q=Q(u,v);R.kasten(q[0],q[1],w,d,(rot||0)+th)},
    i:(k,u,y,v,sx,sy,sz,col,ry)=>{const q=Q(u,v);R.i(k,q[0],y,q[1],sx,sy,sz,col,(ry||0)+th)},
    W:(u,v)=>{const q=Q(u,v);return R.P(q[0],q[1])}}}
/* Rettungsring (orange-weiß), stehend in der Ebene x-y */
function fhRing(par,x,y,z,ry,s){const g=grp(x,y,z,par);g.rotation.y=ry||0;s=s||1;const r=new THREE.Mesh(FH_RING,mat(0xf26a2a));r.scale.setScalar(s);g.add(r);for(let i=0;i<4;i++){const b=box(.2*s,.36*s,.4*s,0xf6f6f2,Math.cos(i*1.571+.785)*.55*s,Math.sin(i*1.571+.785)*.55*s,0,g);b.rotation.z=i*1.571+.785}return g}
/* Fischkiste auf Eis, instanziert (lokal im Ort): Kiste, Scherbeneis, Fische einer Art; Länge der Kiste entlang x (gedreht um ry) */
function fhKisteI(R,lx,y,lz,ry,kc,art){const c=Math.cos(ry),s=Math.sin(ry),P=(a,b)=>[lx+a*c+b*s,lz-a*s+b*c],f=FH_ART[art%6],n=f[4];
  R.i('box',lx,y+.19,lz,1,.38,.66,kc,ry);R.i('box',lx,y+.37,lz,.9,.04,.56,0xe8f4f8,ry);
  for(let i=0;i<n;i++){const b=n>1?-.2+i*.4/(n-1):0,d=i%2?1:-1,a=d*.04,p=P(a,b),q=P(a-d*(f[1]+.06),b);R.i('sph',p[0],y+.4+f[2]*.55,p[1],f[1],f[2],f[3],f[0],ry);R.i('box',q[0],y+.4+f[2]*.5,q[1],.1,.05,f[3]*1.3,dk(f[0],.8),ry);
    if(art%6===2)for(let k=0;k<3;k++){const o=P(a+(k-1)*.12,b+(k%2?.06:-.05));R.i('sph',o[0],y+.4+f[2]*1.05,o[1],.035,.02,.035,0xe87a2a)}
    if(art%6===4){const o=P(a,b);R.i('box',o[0],y+.4+f[2]*1.1,o[1],f[1]*1.3,.02,.05,0x1a3a44,ry)}}}
/* Fisch als Bauteil (zeigt nach +x) */
function fhFisch(par,x,y,z,ry,art){const f=FH_ART[art%6],g=grp(x,y,z,par);g.rotation.y=ry||0;sph(1,f[0],0,0,0,g,f[1],f[2],f[3]);const t=box(.12,f[2]*1.6,.04,dk(f[0],.8),-f[1]-.04,0,0,g);t.rotation.z=.3;sph(.03,0x111111,f[1]*.7,f[2]*.3,f[3]*.6,g);return g}
/* Fischkiste als Bauteil (für bewegte Lasten), Länge entlang x */
function fhKiste(par,x,y,z,kc,art){const g=grp(x,y,z,par),f=FH_ART[art%6];box(1,.38,.66,kc,0,.19,0,g);box(.9,.04,.56,0xe8f4f8,0,.37,0,g);sph(1,f[0],-.03,.42,-.13,g,f[1],f[2],f[3]);sph(1,f[0],.03,.42,.13,g,f[1],f[2],f[3]);return g}
/* Gabelstapler (zeigt nach +x): Fahrerin, Schutzdach, Hubmast; gab = Gabelträger (hebt sich) */
function fhStapler(par,col,i){const g=grp(0,0,0,par);box(1.9,.7,1.2,col,-.15,.65,0,g,true);box(.55,.95,1.22,0x3a3e44,-1.05,.72,0,g);box(.5,.1,.55,0x22262a,-.45,1.06,0,g);box(.1,.5,.5,0x22262a,-.7,1.3,0,g);
  [[-.95,-.55],[-.95,.55],[.45,-.55],[.45,.55]].forEach(p=>cyl(.04,1.3,0x22262a,p[0],1.65,p[1],g));box(1.5,.07,1.2,0x22262a,-.25,2.32,0,g);
  [-.35,.35].forEach(z=>box(.1,2.5,.1,0x3a3e44,.9,1.3,z,g));box(.1,.1,.8,0x3a3e44,.9,2.5,0,g);const w=cyl(.17,.04,0x22262a,.25,1.42,0,g);w.rotation.z=1.1;
  [[.55,.32],[-.85,.27]].forEach(q=>[-1,1].forEach(s=>{const r=cyl(q[1],.24,0x1a1a1e,q[0],q[1],s*.62,g);r.rotation.x=1.57}));
  const gab=grp(1.02,.25,0,g);box(.08,.6,.9,0x3a3e44,0,.3,0,gab);[-.28,.28].forEach(z=>box(1.1,.06,.12,0x3a3e44,.55,0,z,gab));
  const m=hfMensch(-.45,0,Math.PI/2,i,{sitzt:1,y:1.1,s:1.3,j:0xf07a1e,helm:0xf6f6f2},g);m.ar.rotation.x=-1.1;m.al.rotation.x=-1.1;return {g,gab}}
/* Möwe, die immer wieder auffliegt und landet (Flügel angelegt, im Flug schlagend) */
function fhMoeweAuf(par,x,y,z,ry,ph){const g=grp(x,y,z,par);g.rotation.y=ry||0;const k=grp(0,0,0,g);sph(.28,0xf6f6f2,0,.32,0,k,1.3,.85,.8);sph(.18,0xf6f6f2,.3,.55,0,k);cone(.045,.2,0xf2c02a,.5,.52,0,k).rotation.z=-1.57;sph(.03,0x1a1a1e,.38,.6,.1,k);sph(.03,0x1a1a1e,.38,.6,-.1,k);[-.08,.08].forEach(q=>cyl(.025,.3,0xe8a040,0,.12,q,k));
  const fl=[-1,1].map(s=>{const f=grp(-.02,.44,s*.17,k);box(.45,.04,.7,0xb8bcc0,0,0,s*.35,f);box(.2,.05,.2,0x1a1a1e,-.1,0,s*.64,f);return f});
  bewegt(k,t=>{const T=8,u=((t+ph)%T+T)%T,on=u>5.4?Math.min(1,(u-5.4)/.25,(T-u)/.25):0,h=u>5.4?Math.sin((u-5.4)/(T-5.4)*Math.PI):0;k.position.y=h*1.9+Math.sin(t*2.1+ph)*.01;k.rotation.z=Math.sin(t*1.7+ph)*.05*(1-on);
    fl.forEach((w,i)=>{const s=i?1:-1;w.rotation.y=-s*1.45*(1-on);w.rotation.x=s*on*(.25+Math.sin(t*13+ph)*.75)})});return g}
/* Möwe schwimmt auf dem Wasser und schaukelt */
function fhMoeweSchwimmt(x,z,ph){const g=grp(x,.06,z);sph(.3,0xf6f6f2,0,.12,0,g,1.4,.6,.85);sph(.18,0xf6f6f2,.34,.36,0,g);cone(.045,.2,0xf2c02a,.54,.34,0,g).rotation.z=-1.57;[-1,1].forEach(s=>box(.55,.07,.08,0xb8bcc0,-.06,.24,s*.2,g));box(.2,.06,.22,0x1a1a1e,-.42,.24,0,g);
  bewegt(g,t=>{g.position.y=.06+Math.sin(t*1.3+ph)*.04;g.rotation.y=ph+Math.sin(t*.15+ph)*.8;g.rotation.z=Math.sin(t*1.1+ph)*.06});return g}
/* Mensch geht eine feste Runde (lokal), Höhe nach yf(x,z) */
function fhLaeufer(R,pts,v,ph,i,o,yf){const B=bahn(pts),w=grp(0,0,0,R.g),m=hfMensch(0,0,Math.PI/2,i,o,w);bewegt(w,t=>{const p=B.at(t*v+ph);w.position.set(p[0],yf?yf(p[0],p[1]):0,p[1]);w.rotation.y=Math.atan2(-p[3],p[2]);const q=Math.sin(t*v*3.2+ph)*.55;m.bl.rotation.x=q;m.br.rotation.x=-q});return m}
/* Rand eines Orts: Gras, Büsche, Blumen auf einem Ring; nicht im Eingang, nicht am Weg, nicht im Wasser; frei(lx,lz) = zusätzliche Bedingung */
function fhRand(R,rr,n,frei){for(let i=0;i<n;i++){const a=i/n*6.283+.13,x=Math.cos(a)*rr,z=Math.sin(a)*rr;if(z>2&&Math.abs(x)<3.6)continue;if(frei&&!frei(x,z))continue;const q=R.P(x,z);if(imSee(q[0],q[1],1.2)||wegAbstand(q[0],q[1])<1.6)continue;
  if(i%4===0)hfBusch(q[0],q[1],.75+(i%3)*.1);else if(i%4===2){R.i('sphT',x,.22,z,.42,.24,.42,0x4a9a44,i);const c=[0xe8605a,0xf2c02a,0xf6f6f2,0xb06ae0,0xf47ab0][i%5];for(let k=0;k<3;k++){const b=k*2.1+i;R.i('sph',x+Math.cos(b)*.22,.46,z+Math.sin(b)*.22,.12,.1,.12,c)}}else hfGras(q[0],q[1],.7+(i%4)*.15)}}

/* ---------- Fischauktionshalle: große offene Halle mit Eisenbögen und Glasdach, Fischkisten auf Eis nach Arten sortiert, Auktionator mit Glocke, Händlerinnen bieten, Gabelstapler, Bodenreinigung ---------- */
function fhBogen(r,h){const P=[];for(let i=0;i<=16;i++){const a=i/16*Math.PI;P.push(new THREE.Vector3(Math.cos(a)*r,Math.sin(a)*h,0))}return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P),24,.15,5,false)}
function ortFischauktion(){const R=rahmen('Fischauktionshalle'),g=R.g,HZ=-2.4,HT=13.4,SW=8.6,ST=3.9,SH=4.3;
  R.sch(0,0,14,0xa8a49c,.04);
  /* Vorplatz aus Kopfsteinpflaster, Hallenboden aus hellem Beton mit Fugen und Rinne */
  R.sch(0,8.8,5.2,0xb4aea4,.09);for(let ri=1;ri<=4;ri++){const rr=ri*1.15,n=Math.round(rr*6.283/1.05);for(let j=0;j<n;j++){const a=j/n*6.283+ri*.3,x=Math.cos(a)*rr,z=8.8+Math.sin(a)*rr;if(z<4.9)continue;R.i('box',x,.1,z,.78,.04,.5,[0xa8a298,0xbcb6ac,0x9a948a,0xc4bcae][(j+ri)%4],-a)}}
  box(18.4,.06,13.8,0xc8ccca,0,.11,HZ,g);for(let i=-4;i<=4;i++)if(i)R.i('box',i*2.05,.145,HZ,.04,.02,13.6,0xaab0b2);for(let i=0;i<7;i++)R.i('box',0,.145,-8.9+i*2.05,18.2,.02,.04,0xaab0b2);R.i('box',0,.15,HZ,.36,.02,13.6,0x6a7076);
  /* Gusseiserne Säulen, Bögen aus zwei Gurten mit Streben, Zugstangen */
  const BZ=[-8.8,-5.6,-2.4,.8,4],GA=fhBogen(SW,SH),GI=fhBogen(SW-.7,SH-.7);
  BZ.forEach(z=>{[-1,1].forEach(s=>{const x=s*SW;box(.6,.5,.6,HFF.kaiD,x,.39,z,g);cyl(.17,ST-.64,HFF.gruenD,x,.64+(ST-.64)/2,z,g,true);box(.46,.22,.46,HFF.gruenD,x,ST-.08,z,g);deStab(g,[x,ST-.7,z],[s*(SW-.7),ST,z],.06,HFF.gruenD);R.k(x,z,.42)});
    mesh(GA,HFF.gruenD,0,ST,z,1,1,1,g,true);mesh(GI,HFF.gruenD,0,ST,z,1,1,1,g);for(let i=1;i<8;i++){const a=i/8*Math.PI;deStab(g,[Math.cos(a)*SW,ST+Math.sin(a)*SH,z],[Math.cos(a+(i%2?.1:-.1))*(SW-.7),ST+Math.sin(a+(i%2?.1:-.1))*(SH-.7),z],.05,HFF.gruenD)}
    deStab(g,[-SW,ST,z],[SW,ST,z],.04,0x22262a)});
  /* Glasdach in acht Bahnen mit Sprossen, Dachreiter mit Kupferhaube */
  {const N=8,EP=a=>[Math.cos(a)*SW,ST+Math.sin(a)*SH];for(let i=0;i<N;i++){const p=EP(i/N*Math.PI),q=EP((i+1)/N*Math.PI),L=Math.hypot(q[0]-p[0],q[1]-p[1]),gl=glas(L,.05,HT,(p[0]+q[0])/2,(p[1]+q[1])/2+.14,HZ,g);gl.rotation.z=Math.atan2(q[1]-p[1],q[0]-p[0])}
    for(let i=0;i<=N;i++){const p=EP(i/N*Math.PI);box(.14,.14,HT,HFF.gruenD,p[0],p[1]+.14,HZ,g)}
    const d=grp(0,ST+SH+.12,HZ,g);d.rotation.y=Math.PI/2;box(10,.12,1.8,HFF.gruenD,0,0,0,d);glas(10,.8,1.6,0,.5,0,d);[-1,1].forEach(s=>box(10,.08,.08,HFF.gruenD,0,.92,s*.8,d));for(let i=0;i<6;i++)box(.08,.8,1.66,HFF.gruenD,-5+i*2,.5,0,d);deDach(d,0,.96,0,10.2,1.9,.6,HFF.kupfer,HFF.gruenD);
    const mw=hfMoeweSitzt(d,2.2,1.6,0,1.57);bewegt(mw,t=>{mw.rotation.y=1.57+Math.sin(t*.9)*.6})}
  /* Lünetten aus Glas mit Speichen an beiden Giebeln, Traufbalken */
  [-8.84,4.04].forEach(z=>{const m=new THREE.Mesh(FH_HALB,FH_GLAS);m.position.set(0,ST,z);m.scale.set(SW-.05,SH-.05,1);g.add(m);for(let i=1;i<6;i++){const a=i/6*Math.PI;deStab(g,[0,ST,z],[Math.cos(a)*SW,ST+Math.sin(a)*SH,z],.05,HFF.gruenD)}box(2*SW+.4,.3,.3,HFF.gruenD,0,ST+.05,z,g);const k=cyl(1,.06,HFF.gruenD,0,ST,z,g);k.rotation.x=1.57;k.scale.set(.3,1,.3)});
  /* Rückwand aus Backstein mit Rundbogenfenstern (innen und außen), Kreidetafel mit gemalten Fischen */
  {const w=grp(0,0,-9.25,g);box(18.2,ST,.4,HFF.ziegel,0,ST/2,0,w,true);box(18.3,.3,.5,HFF.kaiD,0,.15,0,w);box(18.3,.22,.48,HFF.ziegelD,0,ST-.3,0,w);
    [-6.6,-2.6,2.6,6.6].forEach(x=>[1,-1].forEach(sd=>{const f=grp(x,0,sd*.21,w);if(sd<0)f.rotation.y=Math.PI;deFenster(f,0,1.9,0,1.3,1.8,0xeae2d0,HFF.glas)}));[-8.6,-4.6,4.6,8.6].forEach(x=>box(.5,ST,.52,HFF.ziegelH,x,ST/2,0,w));
    const t=grp(0,2.55,.24,w);box(2.6,1.3,.06,0x2a3a32,0,0,0,t);box(2.76,1.46,.04,HFF.holz,0,0,-.02,t);[[-.7,.3,.5],[.4,.32,.36],[-.2,-.25,.6],[.8,-.3,.3]].forEach(p=>{box(p[2],.12,.02,0xf2f2ea,p[0],p[1],.04,t);const s=box(.14,.14,.02,0xf2f2ea,p[0]-p[2]/2-.06,p[1],.04,t);s.rotation.z=.785});box(2.2,.03,.02,0xf2f2ea,0,.02,.04,t)}
  R.kasten(0,-9.25,18.6,.6,0);
  /* Podest des Auktionators mit Pult und Schiffsglocke; der Auktionator läutet die Handglocke */
  {const q=grp(0,0,-7.75,g);box(3,.5,1.5,HFF.holz,0,.39,0,q,true);box(3.04,.06,1.54,HFF.holzD,0,.66,0,q);box(1,.25,.4,HFF.holzD,0,.27,.95,q);const p=box(1,.95,.5,HFF.holzD,0,1.12,.48,q,true);const pt=box(1.1,.06,.62,HFF.holz,0,1.64,.5,q);pt.rotation.x=.22;box(.4,.02,.3,0xf6f2e6,.15,1.69,.5,q);
    cyl(.06,2.2,0x22262a,1.25,1.74,-.4,q);box(.5,.06,.06,0x22262a,1.25,2.8,-.4,q);const gl=grp(1.45,2.78,-.4,q);cyl(.02,.2,0x22262a,0,-.08,0,gl);cone(.22,.36,0xc8a040,0,-.36,0,gl);bewegt(gl,t=>{gl.rotation.z=Math.sin(t*1.3)*.12});
    const m=hfMensch(0,-.25,0,3,{s:1.3,j:0xf6f6f2,h:0x2a3a5a,muetze:0x1f3a68},q);m.g.position.y=.64;armSchwung(m,'ar',2.35,.45,6,0);const hb=grp(0,-.82,.14,m.ar);cyl(.03,.22,HFF.holzD,0,.14,0,hb);cone(.15,.24,0xd8b040,0,-.08,0,hb);m.al.rotation.x=-1.25;bewegt(m.kopf,t=>{m.kopf.rotation.y=Math.sin(t*.7)*.4})}
  R.kasten(0,-7.6,3.2,1.9,0);
  /* Reihen mit Fischkisten auf Eis: jede Gruppe eine Fischart */
  [-5,-2.6,-.2].forEach((z,ri)=>[-1,1].forEach((s,si)=>{const art=(ri*2+si)%6;[2.75,3.85,4.95,6.05].forEach((x,j)=>fhKisteI(R,s*x,.14,z,0,ri===2?0xd04a2a:0x2a6ab0,art));R.kasten(s*4.4,z,4.6,.85,0)}));
  /* Händlerin bietet (Hand hoch), Händler prüft die Ware, Händlerin schreibt mit */
  {const a=hfR(R,-4.4,-3.8,Math.PI,5,{s:1.3,j:0x2a8a7a,rock:true});armSchwung(a,'ar',2.9,.22,1.3,1);
    const b=hfR(R,4.6,-1.4,Math.PI,8,{s:1.3,j:0x6a5a48,hr:0xd8d8d0});b.ar.rotation.x=-.75;bewegt(b.kopf,t=>{b.kopf.rotation.x=.25+Math.sin(t*1.1)*.12});
    const c=hfR(R,5.6,1.4,Math.PI+.5,11,{s:1.3,j:0x8a3a6a,rock:true});c.al.rotation.x=-1.2;const kb=grp(0,-.78,.26,c.al);box(.42,.04,.56,HFF.holz,0,0,0,kb);box(.36,.045,.46,0xf6f2e6,0,.01,0,kb);armSchwung(c,'ar',1.1,.12,4,0)}
  /* Reinigung: Arbeiterin spritzt den Boden ab (Wassertropfen fliegen im Bogen), Schlauch zum Hahn an der Säule, Pfütze */
  {const m=hfR(R,-5.4,3.2,-Math.PI/2,14,{s:1.3,j:HFF.gelb,h:0x2a3a5a});m.ar.rotation.x=-1.1;m.al.rotation.x=-.9;
    [[-5.2,3.5],[-6.6,3.9],[-7.8,3.6],[-8.45,4.1]].reduce((a,b)=>{deStab(g,[a[0],.18,a[1]],[b[0],.18,b[1]],.05,0x2f8a4a);return b});cyl(.06,.5,0x8a8e92,-8.45,.4,4.25,g);
    R.i('cyl',-7.4,.15,3.3,1,.01,.7,0x9ec8dc);const dr=[];for(let i=0;i<8;i++)dr.push(box(.09,.09,.09,0xbfe2f2,0,0,0,g));
    bewegt(dr[0],t=>{dr.forEach((d,i)=>{const u=(t*1.1+i/8)%1;d.position.set(-5.95-u*1.9,1.25-u*1.1+Math.sin(u*Math.PI)*.45,3.25+Math.sin(i*2.3)*.12)})})}
  /* Gabelstapler bringt Paletten mit Kisten vom Leergut-Stapel (fährt vor und zurück, Gabel hebt) */
  {const st=fhStapler(g,HFF.gelb,13);st.g.rotation.y=Math.PI/2;const pa=grp(.55,0,0,st.gab);box(1.1,.14,1,HFF.holz,0,.1,0,pa);[[-.27,-.25],[-.27,.25],[.27,-.25],[.27,.25]].forEach(p=>{box(.5,.36,.46,0x2a6ab0,p[0],.36,p[1],pa);box(.44,.04,.4,0xe8f4f8,p[0],.55,p[1],pa)});
    bewegt(st.g,t=>{const a=t*.3,s=.5-.5*Math.cos(a);st.g.position.set(10.8,0,2.3-s*7.4);st.gab.position.y=.22+.5*(.5+.5*Math.sin(a*2+.6))})}
  [[10.8,-8,0],[-10.8,-5.4,1],[-10.8,-2.6,2],[-10.6,.4,3]].forEach(p=>{const h=p[2]===1?6:4;R.i('box',p[0],.1,p[1],1.2,.12,1,HFF.holz);for(let k=0;k<h;k++)[-.27,.27].forEach((dx,j)=>R.i('box',p[0]+dx,.35+k*.38,p[1],.5,.36,.95,[0x2a6ab0,0xd04a2a,0x2a6ab0,0xe8e2d0][(k+j+p[2])%4]));R.kasten(p[0],p[1],1.3,1.1,0)});
  /* Fischer trägt eine Kiste zum Podest und zurück; Kind schaut zu und zeigt */
  {const m=fhLaeufer(R,[[1,12.2],[1,-5.9],[-1,-5.9],[-1,12.2]],1,0,16,{s:1.3,j:0xf07a1e,muetze:HFF.gelb});m.ar.rotation.x=-1.25;m.al.rotation.x=-1.25;fhKiste(m.g,0,1.05,.5,0x2a6ab0,1)}
  {const k=hfR(R,-4.8,7.6,Math.PI-.25,1,{s:1,ruck:HFB[2]});armSchwung(k,'ar',2.4,.25,2.6,0)}
  /* Eiskiste (Scherbeneis mit Schaufel), Laternen, Fahrräder */
  {const q=grp(6.4,0,7.4,g);q.rotation.y=-.3;box(1.8,.9,1.2,0xf2f0ea,0,.45,0,q,true);box(1.7,.06,1.1,0xe8f4f8,0,.92,0,q);for(let i=0;i<6;i++)sph(.22,0xeef8fc,-.6+i*.24,.95,(i%2-.5)*.3,q,1,.4,1);const sc=grp(.5,1.1,.1,q);sc.rotation.z=.9;box(.06,1.2,.06,HFF.holz,0,0,0,sc);box(.3,.04,.26,0x8a8e92,0,-.62,0,sc);R.kasten(6.4,7.4,2,1.4,-.3)}
  [[-6.8,11],[6.6,11.2]].forEach(p=>{const q=R.P(p[0],p[1]);hfLaterne(q[0],q[1])});
  {const q=grp(-8.4,0,8.2,g);q.rotation.y=.9;euFahrrad(0,0,0,HFB[1],q);euFahrrad(0,.8,0,HFB[5],q);R.kasten(-8.4,8.2,2.2,1.8,.9)}
  /* Möwen: kreisen über dem Glasdach, sitzt auf dem Traufbalken, eine fliegt auf dem Vorplatz immer wieder auf */
  {const c=R.P(0,-2.4);hfMoewe(c[0],c[1],9,13,0,.3);hfMoewe(c[0]+2,c[1]-3,6,15,2.5,-.38);hfMoeweSitzt(g,3.4,ST+.2,4.04,.4);fhMoeweAuf(g,4.4,0,10.2,2.4,1)}
  /* Rand: Linden, Büsche, Gräser */
  [[-11.6,6.6],[11.8,6.4]].forEach((p,i)=>{const q=R.P(p[0],p[1]);baum(q[0],q[1],i,.9)});
  fhRand(R,13.2,40,(x,z)=>!(z<5&&Math.abs(x)<9.8)&&!(x>9&&z<4.5))}

/* ---------- Fischtrawler am Kai: Kutter mit Ruderhaus, Netztrommel, Heckgalgen mit Scherbrettern; Ladekran schwenkt Kisten aus der Fischluke an Land; Möwen folgen ---------- */
function ortFischtrawler(){const R=rahmen('Fischtrawler am Kai'),g=R.g,K=fhKai(R,-.13,-2),kg=K.g,H=1.7,B=5,VS=-3.6;
  /* Boden an Land: Pflaster am Kai mit Fugen, hinten Platz */
  R.sch(0,7.4,5.4,0xb4aea4,.04);box(24,.06,3.4,0xa8a49c,0,.07,2.6,kg);for(let u=-11.5;u<=11.5;u+=1.15)K.i('box',u,.11,2.6,.04,.02,3.3,0x8e8a84);K.i('box',0,.11,1.05,23,.02,.12,HFF.gelb);
  /* Poller mit Festmacherleinen, Möwe auf dem Poller */
  [-8.6,-1.4,8.6].forEach((u,i)=>{hfPoller(u,1.1,kg).position.y=.08;K.k(u,1.1,.45);if(i===0)hfMoeweSitzt(kg,u,.92,1.1,2)});
  [[8.6,8.4],[-8.6,-8.6],[-1.4,-3.2]].forEach(p=>deStab(kg,[p[0],.82,1.1],[p[1],H+.3,VS+B/2-.1],.045,0xd8c898));
  /* Schiff: Rumpf, Schanzkleid, Ruderhaus vorn, Netztrommel, Heckgalgen, Fischluke, Ladekran; schaukelt sanft */
  const sg=grp(0,0,VS,kg),sh=grp(0,0,0,sg);bewegt(sh,t=>{sh.position.y=Math.sin(t*1.1)*.05;sh.rotation.x=Math.sin(t*.8)*.02;sh.rotation.z=Math.sin(t*.6)*.012});
  hfRumpf(sh,20,B,H,0x1f4a6a,HFF.rot);const C=0x1f4a6a;[-1,1].forEach(s=>{box(15.6,1,.12,C,-2.2,H+.5,s*(B/2-.06),sh);box(15.6,.08,.2,HFF.weiss,-2.2,H+1.02,s*(B/2-.06),sh)});box(.12,1,B,C,-9.96,H+.5,0,sh);box(.2,.08,B,HFF.weiss,-9.96,H+1.02,0,sh);
  for(let i=0;i<4;i++)box(.3,.05,.03,0xf6f6f2,7.2,.5+i*.3,B/2+.03,sh);
  /* Ruderhaus mit Fenstern, Türen, Positionslichtern (Backbord rot, Steuerbord grün), Radar dreht sich, Mast mit Topplicht */
  {const r=grp(5,H,0,sh);box(2.8,3.3,3.4,HFF.weiss,0,1.65,0,r,true);box(.12,.85,3,HFF.glas,1.42,2.45,0,r);[-1,1].forEach(s=>{box(2,.8,.12,HFF.glas,.2,2.45,s*1.71,r);box(.8,2.75,.1,0xd8d8d0,-.85,1.4,s*1.72,r);box(.12,.12,.12,0x8a8e92,-.55,1.4,s*1.78,r)});box(3.2,.14,3.7,0xd8d8d0,0,3.37,0,r);box(3.25,.12,3.45,0x1f4a6a,0,1.05,0,r);
    foLeucht(r,gBox,0xff2a2a,1.1,2.95,-1.78,.3,.24,.1);foLeucht(r,gBox,0x2ad84a,1.1,2.95,1.78,.3,.24,.1);cyl(.07,3,0xd8d8d0,-.6,4.9,0,r);box(1.2,.06,.06,0xd8d8d0,-.6,5.6,0,r);foLeucht(r,gSph,0xfffff0,-.6,6.45,0,.14);
    const rd=grp(.6,3.6,0,r);cyl(.1,.3,0x3a3e44,0,0,0,rd);const bar=box(1.4,.1,.16,0x22262a,0,.2,0,rd);bewegt(bar,t=>{bar.rotation.y=t*1.6});
    const ri=cyl(.32,.9,HFF.weiss,-.8,3.65,-1.1,r);ri.rotation.z=1.57;fhRing(r,.4,2,1.82,0,.6);hfMoeweSitzt(r,-.8,3.44,.8,.5)}
  /* Ankerwinde am Bug, Anker an der Bordwand */
  {cyl(.3,.9,0x3a3e44,8.2,H+.3,0,sh).rotation.x=1.57;box(.6,.4,1.2,0x22262a,8.2,H+.2,0,sh);const a=grp(8.6,H-.9,B/2+.08,sh);box(.12,.7,.06,0x22262a,0,0,0,a);box(.5,.1,.06,0x22262a,0,-.35,0,a)}
  /* Fischluke (offen, Kisten im Laderaum) */
  {box(1.8,.32,1.8,0x3a3e44,0,H+.16,-.4,sh);box(1.5,.02,1.5,0x101214,0,H+.33,-.4,sh);[[-.35,-.7],[.4,-.1]].forEach(p=>{box(.6,.06,.45,0x2a6ab0,p[0],H+.35,p[1],sh)})}
  /* Netztrommel mit grünem Netz und Schwimmern (dreht sich langsam), Netz läuft über die Heckrolle zum Galgen */
  {const st=grp(-3,H,0,sh);[-1,1].forEach(s=>box(.3,1.3,.2,0x3a3e44,0,.65,s*1.4,st));const dr=grp(0,1.2,0,st);const c=cyl(.75,2.3,0x2f7a4a,0,0,0,dr);c.rotation.x=1.57;[-1.2,1.2].forEach(z=>{const f=cyl(1.05,.1,0x3a3e44,0,0,z,dr);f.rotation.x=1.57});for(let i=0;i<8;i++){const a=i/8*6.283;sph(.12,HFF.orange,Math.cos(a)*.8,Math.sin(a)*.8,(i%3-1)*.6,dr)}
    bewegt(dr,t=>{dr.rotation.z=Math.sin(t*.25)*.8});cyl(.25,4.4,0x8a8e92,-6.7,H+.65,0,sh).rotation.x=1.57;[-.6,0,.6].forEach(z=>deStab(sh,[-3,H+1.95,z],[-6.7,H+.9,z*.8],.05,0x2f7a4a))}
  /* Heckgalgen mit Scherbrettern an Ketten */
  {const G=HFF.orange;[-1,1].forEach(s=>{deStab(sh,[-9.3,H,s*2.2],[-9.9,H+4.2,s*1.7],.14,G);const sb=grp(-10.3,H+1.9,s*2.15,sh);box(1.6,1,.14,0x7a3a22,0,0,0,sb);box(1.4,.08,.16,0x3a3e44,0,.3,0,sb);deStab(sh,[-9.9,H+4.1,s*1.8],[-10.3,H+2.4,s*2.15],.03,0x3a3e44)});box(.3,.3,3.8,G,-9.9,H+4.2,0,sh);hfMoeweSitzt(sh,-9.9,H+4.36,.7,-1.4)}
  /* Fender an der Kaiseite */
  [-6,-1,4].forEach(x=>{const f=cyl(.3,.9,0x1a1a1e,x,H*.55,B/2+.2,sh);f.rotation.z=1.57});
  /* Ladekran: dreht von der Luke zum Kai, die Last hebt sich beim Schwenken und senkt sich an den Enden */
  {cyl(.22,1.5,HFF.gelb,2.6,H+.75,1.5,sh,true);const kr=grp(2.6,H+1.5,1.5,sh);box(.7,.5,.7,HFF.gelb,0,.25,0,kr);deStab(kr,[0,.4,0],[3.3,1.5,0],.09,HFF.gelb);deStab(kr,[-.2,.6,0],[3.3,1.5,0],.03,0x3a3e44);sph(.12,0x3a3e44,3.3,1.5,0,kr);
    const rp=grp(3.3,1.5,0,kr),seil=cyl(.025,1,0x22262a,0,-.5,0,rp),last=grp(0,-1,0,rp);box(.9,.06,.06,0x3a3e44,0,-.12,0,last);deStab(last,[0,0,0],[-.4,-.15,0],.015,0x3a3e44);deStab(last,[0,0,0],[.4,-.15,0],.015,0x3a3e44);
    for(let i=0;i<3;i++)fhKiste(last,0,-.55-i*.38,0,i===1?0xd04a2a:0x2a6ab0,i+1);
    kr.userData.fahrt=1;bewegt(kr,t=>{const a=t*.3,s=Math.sin(a);kr.rotation.y=3.61+1.1*s;const L=1+(s>0?2.2:.86)*Math.pow(Math.abs(s),4);seil.scale.y=L;seil.position.y=-L/2;last.position.y=-L-.2})}
  /* Fischer an der Luke und am Kranhebel, Kapitänin an der Ruderhaustür */
  {const f=hfMensch(-.2,-1.75,0,6,{s:1.3,j:HFF.orange,h:HFF.orange,muetze:HFF.gelb},sh);f.g.position.y=H;armSchwung(f,'ar',1.2,.4,2.2,0);armSchwung(f,'al',1.1,.4,2.2,1.6);
    const k=hfMensch(1.9,.5,.9,9,{s:1.3,j:HFF.orange,h:0x2a3a5a,muetze:0x1f3a68},sh);k.g.position.y=H;box(.08,.6,.08,0x22262a,2.3,H+.3,1,sh);armSchwung(k,'ar',1.3,.15,1.2,0);
    const c=hfMensch(3.1,2.05,.3,12,{s:1.3,j:0x1f3a68,muetze:0xf6f6f2,rock:true},sh);c.g.position.y=H;c.al.rotation.x=-.5;bewegt(c.kopf,t=>{c.kopf.rotation.y=Math.sin(t*.5)*.5})}
  /* Am Kai: Arbeiter nimmt die Last an, Kistenstapel auf Paletten, Netzhaufen, Eiskiste, Kühlcontainer mit Lüfter */
  {const m=hfMensch(4.1,2,-2.03,4,{s:1.3,helm:HFF.gelb,weste:HFF.orange},kg);armSchwung(m,'ar',2.3,.3,1.8,0);armSchwung(m,'al',2.3,.3,1.8,.4);K.k(4.1,2,.65)}
  [[.4,3],[-.9,3.1],[-4.5,3.3]].forEach((p,i)=>{K.i('box',p[0],.16,p[1],1.2,.14,1,HFF.holz);const h=i===2?2:3+i;for(let k=0;k<h;k++)[-.27,.27].forEach((d,j)=>{K.i('box',p[0]+d,.42+k*.38,p[1],.5,.36,.95,(k+j+i)%3?0x2a6ab0:0xd04a2a);if(k===h-1)K.i('box',p[0]+d,.62+k*.38,p[1],.44,.04,.85,0xe8f4f8)});K.kasten(p[0],p[1],1.3,1.1,0)});
  {const m=hfMensch(-2.2,3,1.35,7,{s:1.3,j:0x3a6a9a,helm:0xf6f6f2,weste:HFF.gelb},kg);m.ar.rotation.x=-1.2;m.al.rotation.x=-1.2;fhKiste(m.g,0,1.05,.5,0x2a6ab0,0);bewegt(m.g,t=>{m.g.rotation.y=1.35+Math.sin(t*.6)*.35});K.k(-2.2,3,.65)}
  {const q=grp(-7.2,0,3.6,g);for(let i=0;i<7;i++){const a=i*.9;sph(.9-i*.07,0x2f7a4a,Math.cos(a)*.6,.3+i*.06,Math.sin(a)*.5,q,1.2,.45,1)}for(let i=0;i<9;i++){const a=i*.7;sph(.13,i%3?HFF.orange:0xf6f6f2,Math.cos(a)*1.1,.5+(i%3)*.15,Math.sin(a)*.9,q)}R.k(-7.2,3.6,1.5);fhMoeweAuf(g,-5.6,0,4.8,-.6,2)}
  {const q=grp(-3.6,0,6,g);q.rotation.y=.2;box(2,1,1.3,0xf2f0ea,0,.5,0,q,true);box(1.9,.06,1.2,0xe8f4f8,0,1.02,0,q);for(let i=0;i<5;i++)sph(.24,0xeef8fc,-.7+i*.35,1.05,(i%2-.5)*.3,q,1,.4,1);const d=box(2,.08,1.3,0x2a6ab0,0,1.5,-.7,q);d.rotation.x=1.1;R.kasten(-3.6,6,2.2,1.5,.2)}
  {const c=hfContainer(g,8.2,.08,5,0xeef0f2,Math.PI/2,false);const a=grp(3.04,1.3,0,c);a.rotation.y=Math.PI/2;box(2.2,2.2,.12,0x8a8e92,0,0,0,a);for(let i=0;i<6;i++)box(2,.04,.14,0x5a5e62,0,-.9+i*.18,.02,a);const fan=grp(0,.5,.12,a);const ri=new THREE.Mesh(FH_RING,mat(0x3a3e44));ri.scale.set(.85,.85,.4);fan.add(ri);const bl=grp(0,0,.02,fan);for(let i=0;i<3;i++){const b=box(.9,.16,.02,0x22262a,0,0,0,bl);b.rotation.z=i*2.094}bewegt(bl,t=>{bl.rotation.z=t*6});R.kasten(8.2,5,6.2,2.7,Math.PI/2)}
  /* Großvater und Kind schauen zu (Kind zeigt auf die Möwen) */
  {const o=hfR(R,-5.2,8.4,Math.PI+.25,10,{s:1.3,hr:0xd8d8d0,j:0x6a5a48,fernglas:1});const k=hfR(R,-4,8.2,Math.PI-.15,2,{s:1});armSchwung(k,'ar',2.7,.3,3.4,0)}
  {const q=R.P(4.6,10.4);hfLaterne(q[0],q[1])}
  /* Möwen folgen dem Kutter: kreisen hinter dem Heck */
  {const c=K.W(-12,-4);hfMoewe(c[0],c[1],4,7,0,.45);hfMoewe(c[0],c[1],5.5,9,2,-.38);const d=K.W(-4,-6);hfMoewe(d[0],d[1],3.5,8,4,.5)}
  /* Rand: Bäume, Büsche, Gräser (nur an Land) */
  [[-10,7.4],[4.8,11.4]].forEach((p,i)=>{const q=R.P(p[0],p[1]);baum(q[0],q[1],i,.9)});
  fhRand(R,12,34,(x,z)=>z>4.6&&!(x>6.6&&z<8.4))
  R.k(7,.25,1.3); /* Lücke zwischen Kistenstapeln schließen */
}

/* ---------- Netzmacherei: Netzschuppen zum Hineingehen, Netze hängen an Gestellen zum Trocknen, Netzmacherinnen flicken, Schwimmer, Bojen und Korkkugeln ---------- */
/* Netz als Gitter (instanziert) in einer senkrechten Ebene: von (a) nach (b) entlang lx, oben y0, unten y1 mit Durchhang */
function fhNetzI(R,ax,az,bx,bz,y0,y1,col,m){const L=Math.hypot(bx-ax,bz-az),ry=-Math.atan2(bz-az,bx-ax),n=Math.max(2,Math.round(L/m));for(let i=0;i<=n;i++){const t=i/n,x=ax+(bx-ax)*t,z=az+(bz-az)*t,yu=y1-Math.sin(t*Math.PI)*.35,h=y0-yu;R.i('box',x,yu+h/2,z,.03,h,.03,col,ry)}
  const k=Math.round((y0-y1)/m);for(let j=0;j<=k;j++){const y=y0-j*m;R.i('box',(ax+bx)/2,y,(az+bz)/2,L,.03,.03,col,ry)}}
function ortNetzmacherei(){const R=rahmen('Netzmacherei'),g=R.g;
  R.sch(0,0,11,0xb8ae90,.04);for(let i=0;i<60;i++){const a=i*2.39996,q=2+Math.sqrt(i/60)*8.4,x=Math.cos(a)*q,z=Math.sin(a)*q;if(Math.abs(x)<2.6&&z>3)continue;R.i('sphT',x,.06,z,.22,.05,.18,[0xa89c80,0x9a8e74,0xc8bca0][i%3],a)}
  /* Netzschuppen (schwedenrot, offen nach vorn): Regal mit Garnrollen, Netzbündel an Haken, Werkbank, alter Netzmacher flickt auf der Bank */
  {const q=grp(-1,0,-7,g),W=8.4,D=4.4,HH=3.9,F=0x8a2a22;box(W,.08,D,0x9a7a52,0,.12,0,q);for(let i=0;i<10;i++)box(.04,.02,D-.1,0x7a5a3a,-W/2+.8+i*.8,.17,0,q);
    box(W,HH,.2,F,0,HH/2,-D/2+.1,q,true);[-1,1].forEach(s=>box(.2,HH,D,F,s*(W/2-.1),HH/2,0,q,true));for(let i=0;i<14;i++)R.i('box',-1-W/2+.3+i*.6,HH/2,-9.21-.04,.06,HH,.04,0x6a1a14);
    [-W/2+.1,W/2-.1].forEach(x=>{box(.22,HH,.22,0x5e3c22,x,HH/2,D/2-.1,q,true)});box(W,.3,.24,0x5e3c22,0,HH-.15,D/2-.1,q);deDach(q,0,HH,0,W,D,1.6,0x3a3a3e,F);
    for(let k=0;k<3;k++){box(3.4,.06,.5,HFF.holz,-1.6,1+k*.8,-D/2+.45,q);for(let i=0;i<6;i++)cyl(.14,.34,[0x2f7a4a,0x2a5a9a,0xd8702a,0xf2f0ea,0xc8342a,0x8a8e92][(i+k)%6],-3.1+i*.6,1.2+k*.8,-D/2+.42,q)}
    [[1.4,0x2f7a4a],[2.4,0x2a5a9a],[3.3,0xd8702a]].forEach(p=>{cyl(.04,.3,0x22262a,p[0],3.1,-D/2+.32,q);sph(.5,p[1],p[0],2.3,-D/2+.45,q,.8,1.5,.5)});
    tischL(q,-3.2,.4,1,2.4,HFF.holz,0);box(.5,.08,.12,0x8a8e92,-3.2,1.04,.2,q);cyl(.15,.3,0x2f7a4a,-3.1,1.16,-.4,q);
    {const b=grp(1.6,0,.6,q);for(let i=0;i<3;i++)box(2,.07,.15,HFF.holz,0,.6,-.17+i*.17,b);[-.8,.8].forEach(x=>box(.08,.6,.45,0x22262a,x,.3,0,b));const m=hfMensch(-.3,0,0,8,{sitzt:1,y:.67,s:1.3,hr:0xd8d8d0,j:0x2a3a5a},b);armSchwung(m,'ar',1.3,.3,3,0);armSchwung(m,'al',1.2,.3,3,1.7);const nz=grp(-.3,.95,.45,b);for(let i=0;i<5;i++)box(1.2,.03,.03,0x2f7a4a,0,0,-.1+i*.1,nz);for(let i=0;i<7;i++)box(.03,.03,.5,0x2f7a4a,-.55+i*.18,0,.1,nz);sph(.5,0x2f7a4a,.9,-.4,.4,b,.9,.5,.7)}
    const r=grp(0,0,-D/2-.1,q);r.rotation.y=Math.PI;box(1,.8,.1,0xeae2d0,1.8,2.2,.02,r);box(.8,.6,.12,HFF.glas,1.8,2.2,.03,r);fhRing(r,-1.6,2,.2,0,.7);[-.4,.2].forEach((x,i)=>sph(.3,i?0xf2f0ea:HFF.orange,x,1.4,.3,r));hfMoeweSitzt(q,.6,HH+1.62,0,0)}
  R.linie(-5.2,-9.1,3.2,-9.1,.2);R.linie(-5.1,-9.2,-5.1,-4.9,.2);R.linie(3.1,-9.2,3.1,-4.9,.2);R.kasten(-4.2,-6.6,1.1,2.5,0);R.kasten(.6,-6.4,2.1,.7,0);
  /* Trockengestell A (links): Pfähle, Querstange, drei Netze in Grün, Blau und Orange; oben Schwimmer an der Kopfleine */
  {const Z=[-3.2,-1,1.2,3.4];Z.forEach(z=>{R.i('cyl',-7.4,2.1,z,.12,4.2,.12,0x6a5034);R.k(-7.4,z,.3)});R.i('box',-7.4,4.05,.1,.1,.1,6.8,0x5e3c22,0);
    [0x2f7a4a,0x2a5a9a,0xd8702a].forEach((c,i)=>{fhNetzI(R,-7.4,Z[i]+.1,-7.4,Z[i+1]-.1,3.95,.8,c,.3);for(let k=0;k<5;k++)R.i('sph',-7.4,3.85,Z[i]+.35+k*.38,.1,.1,.1,k%2?0xf6f6f2:HFF.orange)});R.linie(-7.4,-3.2,-7.4,3.4,.25)}
  /* Trockengestell B (rechts): zwei Felder, ein Netz weht im Wind; Korkkugeln an einer durchhängenden Leine */
  {[3.8,6,8.2].forEach(x=>{R.i('cyl',x,2.1,-2.6,.12,4.2,.12,0x6a5034);R.k(x,-2.6,.3)});R.i('box',6,4.05,-2.6,4.6,.1,.1,0x5e3c22);fhNetzI(R,3.9,-2.6,5.9,-2.6,3.95,.8,0x2f7a4a,.3);
    const nw=grp(6.1,3.95,-2.6,g);for(let i=0;i<=7;i++)box(.03,3.1,.03,0x2a5a9a,i*.28,-1.55,0,nw);for(let j=0;j<=11;j++)box(2,.03,.03,0x2a5a9a,1,-j*.28,0,nw);bewegt(nw,t=>{nw.rotation.x=Math.sin(t*1.2)*.12+Math.sin(t*2.7)*.03});
    for(let i=0;i<=20;i++){const t=i/20,x=3.8+t*4.4,y=3.2-Math.sin(t*Math.PI)*.6;R.i('sph',x,y,-2.45,.11,.11,.11,0x9a6a3a)}R.i('box',6,2.95,-2.45,4.4,.02,.02,0xd8c898);R.linie(3.8,-2.6,8.2,-2.6,.25)}
  /* Netz am Boden: Netzmacherin flickt sitzend, Netznadel in der Hand; Eimer mit Schwimmern */
  {for(let i=0;i<=12;i++)R.i('box',3.8+i*.3,.11,2.2,.03,.02,2.8,0x2f7a4a);for(let j=0;j<=9;j++)R.i('box',5.6,.11,.8+j*.31,3.6,.02,.03,0x2f7a4a);for(let k=0;k<6;k++)R.i('sph',3.9+k*.7,.16,.75,.1,.08,.1,HFF.orange);
    hocker(g,5.6,4.3,.45);const m=hfMensch(5.6,4.3,Math.PI,5,{sitzt:1,y:.5,s:1.3,j:0x2a8a7a,rock:true},g);armSchwung(m,'ar',1.4,.35,3.2,0);armSchwung(m,'al',1.2,.3,3.2,1.4);box(.04,.04,.3,0xd8c898,0,-.85,.25,m.ar);R.k(5.6,4.3,.6);
    const e=grp(4.4,0,4.6,g);cyl(.32,.5,0x2a5a9a,0,.25,0,e,true);for(let i=0;i<4;i++)sph(.13,i%2?HFF.orange:0xf6f6f2,(i%2-.5)*.24,.52,(i>1?.1:-.1),e);R.k(4.4,4.6,.4)}
  /* Netzmacherin am Gestell flickt im Stehen (Arme hoch) */
  {const m=hfR(R,-6.2,.1,-Math.PI/2,15,{s:1.3,j:0x8a3a6a,rock:true});armSchwung(m,'ar',2.3,.3,2.6,0);armSchwung(m,'al',2.1,.3,2.6,1.6)}
  /* Haspel: Arbeiter kurbelt ein Tau auf (Rad dreht sich) */
  {const q=grp(-4.2,0,-2.4,g);[-1,1].forEach(s=>box(.12,1.4,.6,HFF.holzD,s*.75,.7,0,q,true));const rd=grp(0,1.2,0,q);const ax=cyl(.08,1.7,0x3a3e44,0,0,0,rd);ax.rotation.z=1.57;const w=cyl(.45,1.2,0xd8c898,0,0,0,rd);w.rotation.z=1.57;[-.62,.62].forEach(x=>{for(let i=0;i<4;i++){const b=box(.06,1.3,.06,HFF.holz,x,0,0,rd);b.rotation.x=i*.785}});box(.06,.5,.06,0x3a3e44,.9,-.25,0,rd);
    bewegt(rd,t=>{rd.rotation.x=t*1.4});deStab(g,[-4.2,1.2,-1.95],[-3.4,.1,.2],.04,0xd8c898);for(let i=0;i<3;i++){const t=new THREE.Mesh(FH_RING,mat(0xd8c898));t.rotation.x=1.57;t.scale.set(1.2-i*.2,1.2-i*.2,.6);t.position.set(-3.2,.12+i*.1,.7);g.add(t)}
    R.kasten(-4.2,-2.4,1.8,.8,0);const m=hfR(R,-3,-2.4,-Math.PI/2,7,{s:1.3,j:0x3f8a4a});armSchwung(m,'ar',1.3,.5,1.4,0)}
  /* Schwimmerhaufen und Korkkugeln in einer Kiste, Kind sortiert Schwimmer in einen Korb */
  {for(let i=0;i<22;i++){const a=i*2.39996,q=Math.sqrt(i/22)*1.1;R.i('sph',-5.6+Math.cos(a)*q,.2+(1-q)*.45,5.2+Math.sin(a)*q,.2,.2,.2,[HFF.orange,0xf6f6f2,HFF.gelb,0xc8342a][i%4])}R.k(-5.6,5.2,1.3);
    R.i('box',-3.8,.3,6.8,1.2,.5,.8,HFF.holz,.3);for(let i=0;i<10;i++)R.i('sph',-4.2+(i%5)*.2,.6,6.6+Math.floor(i/5)*.3,.12,.12,.12,0x9a6a3a);R.kasten(-3.8,6.8,1.3,.9,.3);
    const k=hfR(R,-4.4,4.4,-2.4,1,{s:1,ruck:HFB[5]});armSchwung(k,'ar',1.2,.5,2.2,0);sph(.16,HFF.orange,0,-.85,.2,k.ar);korbS(g,-3.6,0,3.6,HFF.orange,1);R.k(-3.6,3.6,.45)}
  /* Markierungsbojen der Fischer mit Stange und Fähnchen (wehen) */
  [[6.4,6.2,HFF.orange,0],[7.4,5,0xc8342a,1],[5.4,7.2,HFF.gelb,2]].forEach(p=>{const q=grp(p[0],0,p[1],g);q.rotation.z=.25;q.rotation.y=p[3];sph(.6,p[2],0,.6,0,q,1,.9,1);cyl(.05,3,0x22262a,0,2,0,q);const f=grp(0,3.2,0,q);box(.6,.4,.03,p[3]===1?0x1a1a1e:0xc8342a,.3,0,0,f);bewegt(f,t=>{f.rotation.y=Math.sin(t*2.4+p[3])*.4});R.k(p[0],p[1],.7)});
  /* Fischer bringt ein Netzbündel auf der Schulter zum Schuppen */
  {const m=fhLaeufer(R,[[1.2,10.4],[1,-3.6],[-1.4,-3.8],[-1,10.4]],.9,0,16,{s:1.3,j:0x2a5a9a,muetze:0x1f3a68});m.al.rotation.x=-2.7;sph(.45,0x2f7a4a,-.5,2.5,0,m.g,.55,.45,1.25);sph(.12,HFF.orange,-.6,2.7,.4,m.g)}
  /* Rand und Möwen */
  [[-8.4,-6.6],[7.6,-7.2]].forEach((p,i)=>{const q=R.P(p[0],p[1]);baum(q[0],q[1],i,.85)});
  fhRand(R,10.4,30,(x,z)=>!(z<-4&&Math.abs(x+1)<5.6));
  {const c=R.P(0,-1);hfMoewe(c[0],c[1],7,11,1,.32);fhMoeweAuf(g,8.2,0,1.6,2.6,3)}}

/* ---------- Eisfabrik: Gebäude mit Luke und Rutsche, aus der Scherbeneis in Kisten fällt; Kühlaggregate mit Lüftern, Stangeneis, Kältedampf, Arbeiter in warmen Jacken ---------- */
function ortEisfabrik(){const R=rahmen('Eisfabrik'),g=R.g,CX=-2.7,CZ=-5.2,W=8.2,D=6,HH=6.6;
  R.sch(0,0,11,0xb4aea4,.04);R.sch(-2.4,1.6,4.2,0xc4c8ca,.09);
  /* Gebäude: Backsteinsockel, helle Wände, Gesims, Flachdach mit Brüstung; Tür, Rolltor (halb offen), Luke für die Rutsche, Fenster rundum */
  {const q=grp(CX,0,CZ,g);box(W,HH,D,0xdfe8ee,0,HH/2,0,q,true);box(W+.1,1.2,D+.1,HFF.ziegel,0,.6,0,q);box(W+.2,.25,D+.2,HFF.ziegelD,0,1.25,0,q);box(W+.2,.3,D+.2,0xb8c4cc,0,HH-.15,0,q);
    [-1,1].forEach(s=>box(W+.2,.6,.15,0xb8c4cc,0,HH+.3,s*(D/2+.03),q));[-1,1].forEach(s=>box(.15,.6,D,0xb8c4cc,s*(W/2+.03),HH+.3,0,q));
    const vo=grp(0,0,D/2,q);box(1.2,2.7,.1,0x2f5a7a,-2.7,1.35,.03,vo);box(.1,.1,.2,0xd8d8d0,-2.3,1.3,.1,vo);box(2.8,3.2,.08,0x1a2a34,2.4,1.6,.03,vo);for(let i=0;i<6;i++)box(2.8,.12,.1,0x9aa4ac,2.4,2.4+i*.16,.06,vo);box(3.1,.2,.14,0x6a7a84,2.4,3.3,.05,vo);
    box(1.4,1.1,.1,0x1a2a34,-.3,4.5,.03,vo);box(1.6,.14,.16,0x6a7a84,-.3,5.12,.06,vo);[2.4].forEach(x=>{box(1.2,1,.1,0xeae2d0,x,4.6,.03,vo);box(1,.8,.12,HFF.glas,x,4.6,.04,vo)});
    box(W+.22,.45,.06,0x2a6ad8,0,HH-.75,.05,vo);const kr=grp(-2.8,4.6,.1,vo);for(let i=0;i<3;i++){const a=box(1.5,.12,.04,0xf6f6f2,0,0,0,kr);a.rotation.z=i*1.047;[-1,1].forEach(s=>{const b=box(.34,.08,.05,0xf6f6f2,s*.5,0,0,kr);b.rotation.z=i*1.047;b.position.set(Math.cos(i*1.047)*s*.5,Math.sin(i*1.047)*s*.5,.01);const c=box(.08,.3,.05,0xf6f6f2,b.position.x,b.position.y,.01,kr);c.rotation.z=i*1.047})}
    const th=grp(1,2.5,.08,vo);box(.32,1.7,.06,0xf6f6f2,0,0,0,th);box(.07,1.3,.07,0xe0e4e8,0,.05,.02,th);box(.07,.35,.08,0x2a6ad8,0,-.43,.03,th);sph(.1,0x2a6ad8,0,-.68,.05,th);for(let i=0;i<7;i++)box(.1,.02,.08,0x22262a,.1,-.55+i*.2,.03,th);
    [[-1,W/2],[1,W/2]].forEach(p=>{const s=grp(p[0]*p[1],0,0,q);s.rotation.y=p[0]*1.5708;[-1.4,1.4].forEach(x=>{deFenster(s,x,2.6,.02,1,1.3,0xeae2d0,HFF.glas);deFenster(s,x,4.6,.02,1,1.1,0xeae2d0,HFF.glas)})});
    const hi=grp(0,0,-D/2,q);hi.rotation.y=Math.PI;[-2.6,0,2.6].forEach(x=>{deFenster(hi,x,2.6,.02,1,1.3,0xeae2d0,HFF.glas);deFenster(hi,x,4.6,.02,1,1.1,0xeae2d0,HFF.glas)});[-3.6,3.6].forEach(x=>cyl(.14,HH,0x8a8e92,x,HH/2,.2,hi));
    const le=grp(W/2-.4,0,-1.2,q);le.rotation.y=Math.PI/2;for(let i=0;i<10;i++)box(.5,.05,.05,0x3a3e44,0,.6+i*.65,.15,le);[-.25,.25].forEach(x=>box(.06,6.4,.06,0x3a3e44,x,3.5,.15,le));
    /* Kühlaggregate auf dem Dach: Lüfter drehen sich */
    [-2.2,1.6].forEach((x,i)=>{box(2.2,.9,1.8,0xb8bcc0,x,HH+.45,-.6,q);const f=grp(x,HH+.92,-.6,q);const ri=new THREE.Mesh(FH_RING,mat(0x3a3e44));ri.rotation.x=1.57;ri.scale.set(1.25,1.25,.5);f.add(ri);const bl=grp(0,.02,0,f);for(let k=0;k<4;k++){const b=box(1.2,.03,.18,0x22262a,0,0,0,bl);b.rotation.y=k*.785}bewegt(bl,t=>{bl.rotation.y=t*(5+i)})})}
  R.kasten(CX,CZ,W+.3,D+.3,0);
  /* Rutsche aus Stahl von der Luke zur Kiste, Stützen; Eiswürfel rutschen hinunter und fallen in die Kiste */
  {const A=[-3,4.15,-2.1],Bp=[-3,1.3,1.3],dy=Bp[1]-A[1],dz=Bp[2]-A[2],L=Math.hypot(dy,dz);const ru=grp(A[0],A[1],A[2],g);ru.rotation.x=Math.atan2(-dy,dz);box(.9,.06,L,0x9aa4ac,0,0,L/2,ru);[-1,1].forEach(s=>box(.06,.32,L,0x8a949c,s*.45,.14,L/2,ru));
    deStab(g,[-3.4,.1,.5],[-3.4,1.6,.5],.06,0x6a7a84);deStab(g,[-2.6,.1,.5],[-2.6,1.6,.5],.06,0x6a7a84);deStab(g,[-3.4,.1,-.9],[-3.4,2.85,-.9],.06,0x6a7a84);deStab(g,[-2.6,.1,-.9],[-2.6,2.85,-.9],.06,0x6a7a84);
    const ice=[];for(let i=0;i<9;i++)ice.push(box(.16,.13,.16,0xdff2fa,0,0,0,g));const ux=A[0],uy=A[1]+.12,uz=A[2];
    bewegt(ice[0],t=>{ice.forEach((c,i)=>{const s=((t*.32+i/9)%1)*1.2;if(s<1){c.position.set(ux+Math.sin(i*1.7)*.22,uy+dy*s,uz+dz*s)}else{const f=(s-1)/.2;c.position.set(ux+Math.sin(i*1.7)*.22,Bp[1]+.1-f*.5-f*f*.2,Bp[2]+f*.3)}c.rotation.x=t*3+i;c.rotation.z=t*2+i})});
    const k=grp(-3,.09,1.75,g);box(1.2,.12,1,HFF.holz,0,.06,0,k);box(1,.38,.66,0x2a6ab0,0,.31,0,k);for(let i=0;i<4;i++)sph(.2,0xeef8fc,-.3+i*.2,.5,(i%2-.5)*.2,k,1,.45,1);R.kasten(-3,1.75,1.3,1.1,0);R.kasten(-3,-.2,1.2,2.4,0)}
  /* Arbeiterin hält die Kiste unter der Rutsche, warme Jacke und Mütze */
  {const m=hfR(R,-1.7,1.75,-Math.PI/2,6,{s:1.3,j:0x1f3a68,h:0x2a3a5a,muetze:0x3a6a9a});armSchwung(m,'ar',1,.12,1.6,0);armSchwung(m,'al',1,.12,1.6,1)}
  /* Stangeneis: große Eisblöcke gestapelt, Arbeiter mit Eiszange, Kind fasst das kalte Eis an */
  {for(let i=0;i<3;i++)for(let j=0;j<(i===2?1:2);j++){const m=new THREE.Mesh(gBox,FH_EIS);m.scale.set(.55,.5,1.5);m.position.set(-6.4+j*.6,.35+i*.5,.6);g.add(m)}R.i('box',-6.1,.06,.6,1.4,.06,1.7,HFF.holz);R.kasten(-6.1,.6,1.5,1.8,0);
    const m=hfR(R,-5.8,2.6,Math.PI,9,{s:1.3,j:0x3a4a5a,muetze:0x2a2a2e});m.ar.rotation.x=-.7;m.al.rotation.x=-.7;const z=grp(0,.95,.5,m.g);[-1,1].forEach(s=>{const b=box(.04,.5,.04,0x3a3e44,s*.18,-.2,0,z);b.rotation.z=s*.3});const eb=new THREE.Mesh(gBox,FH_EIS);eb.scale.set(.5,.45,1.2);eb.position.set(0,-.55,.1);eb.rotation.y=1.57;z.add(eb);bewegt(z,t=>{z.rotation.z=Math.sin(t*1.3)*.05});
    const k=hfR(R,-4.3,1.9,-2.3,2,{s:1,ruck:HFB[3]});armSchwung(k,'al',1.5,.25,2,0)}
  /* Kältedampf quillt aus dem Rolltor */
  {const p=[];for(let i=0;i<5;i++){const m=new THREE.Mesh(gSph,FH_DUNST);g.add(m);p.push(m)}bewegt(p[0],t=>{p.forEach((m,i)=>{const u=(t*.25+i/5)%1;m.position.set(-.3+Math.sin(i*2.1)*.6,.4+u*.6,-2+u*2.2);m.scale.setScalar(.35+u*.9)})})}
  /* Kühlaggregat am Boden mit zwei Lüftern, Rohre zum Gebäude */
  {const q=grp(4.4,0,-1.4,g);box(2.6,1.6,1.4,0xc8ccd0,0,.8,0,q,true);box(2.7,.1,1.5,0x8a8e92,0,1.62,0,q);[-.62,.62].forEach((x,i)=>{const f=grp(x,.85,.71,q);const ri=new THREE.Mesh(FH_RING,mat(0x3a3e44));ri.scale.set(.9,.9,.4);f.add(ri);const bl=grp(0,0,.03,f);for(let k=0;k<3;k++){const b=box(.85,.16,.02,0x22262a,0,0,0,bl);b.rotation.z=k*2.094}bewegt(bl,t=>{bl.rotation.z=t*(7-i)})});
    deStab(g,[3.1,1.2,-1.6],[1.5,1.2,-2.4],.12,0x8a949c);deStab(g,[3.1,.6,-1.6],[1.5,.6,-2.4],.12,0x2a6ad8);R.kasten(4.4,-1.4,2.8,1.6,0)}
  /* Fischer holt eine Kiste Eis mit der Sackkarre ab */
  {const m=fhLaeufer(R,[[-1.2,3.4],[3.8,3.2],[4.4,4.6],[-1,4.8]],.8,0,11,{s:1.3,j:HFF.orange,muetze:HFF.gelb});m.ar.rotation.x=-.9;m.al.rotation.x=-.9;const s=grp(0,0,.95,m.g);[-1,1].forEach(q=>{const r=cyl(.2,.08,0x1a1a1e,q*.32,.2,.25,s);r.rotation.z=1.57;deStab(s,[q*.25,.2,.25],[q*.22,1.25,-.3],.03,0x3a3e44)});box(.7,.06,.4,0x3a3e44,0,.12,.4,s);box(.66,.38,.6,0x2a6ab0,0,.36,.18,s);for(let i=0;i<3;i++)sph(.16,0xeef8fc,-.2+i*.2,.56,.18,s,1,.45,1)}
  /* Rand: Leerkisten, Paletten, Laterne, Bäume, Büsche (frei vom Weg) */
  [[2.6,-1,0],[6.6,1.4,1]].forEach(p=>{R.i('box',p[0],.08,p[1],1.2,.12,1,HFF.holz);for(let k=0;k<3+p[2];k++)R.i('box',p[0],.32+k*.38,p[1],1,.36,.66,k%2?0xd04a2a:0x2a6ab0);R.kasten(p[0],p[1],1.3,1.1,0)});
  {const q=R.P(3.4,6.6);hfLaterne(q[0],q[1])}
  [[-8.4,-.6],[6.6,5.8]].forEach((p,i)=>{const q=R.P(p[0],p[1]);if(wegAbstand(q[0],q[1])>3)baum(q[0],q[1],i,.85)});
  fhRand(R,10.2,30,(x,z)=>!(z<-1.6&&x<1.8&&x>-7.2));
  {const c=R.P(-2,-4);hfMoewe(c[0],c[1],6,12,2,.34);hfMoeweSitzt(g,-.5,HH+.62,-2.13,.3)}}

/* ---------- Möwenmole: Steinmole in den Strom mit Wellenbrechersteinen, rot-weißes Molenfeuer am Kopf, viele Möwen (sitzen, fliegen auf, kreisen, schwimmen), Angler, Rettungsringe ---------- */
function ortMoewenmole(){const R=rahmen('Möwenmole'),g=R.g,MX=1.4,MB=4.4,MY=.26,HZ=-8,HR=2.8,RL=2.65,PH=Math.acos(2/RL);
  /* Land: kleiner Platz mit Pflaster, Strandhafer, Findlinge */
  R.sch(3.2,4.6,5.6,0xb8b0a0,.04);R.sch(3.4,4.2,3.6,0xc4beb2,.09);
  /* Mole: Steinkörper, Granitplatten, Kopf rund; Wellenmauer auf der Nordseite, Pfosten mit Kette auf der Südseite */
  box(MB,.9,8.2,HFF.kaiH,MX,MY-.45,-3.9,g,true);cyl(HR,.9,HFF.kaiH,MX,MY-.45,HZ,g,true);
  for(let z=.05;z>-7.4;z-=.62)for(let j=0;j<4;j++)R.i('box',MX-1.65+j*1.1,MY+.012,z-.3,.94,.03,.56,[0xa8a49c,0xb8b4ac,0x9a968e][(j+Math.round(z*3))%3]);
  for(let i=0;i<16;i++){const a=i/16*6.283;R.i('box',MX+Math.cos(a)*1.9,MY+.012,HZ+Math.sin(a)*1.9,.8,.03,.55,i%2?0xa8a49c:0xb8b4ac,-a+1.57)}
  box(.42,.75,6.6,HFF.kaiD,-.58,MY+.37,-3,g,true);box(.5,.08,6.6,HFF.kaiH,-.58,MY+.78,-3,g);
  for(let z=0;z>=-6.3;z-=1.24){R.i('cyl',3.35,MY+.5,z,.09,1,.09,0x22262a);R.i('sph',3.35,MY+1.02,z,.12,.12,.12,0x22262a);if(z-1.24>=-6.3)R.i('box',3.35,MY+.78,z-.62,.04,.04,1.18,0x4a4e52)}
  for(let i=0;i<12;i++){const z=-1.8-i*.55,c=[0x8a8680,0x9a968e,0x7a766e][i%3];R.i('sph',-1.4,.05,z,.62,.45,.55,c,i);R.i('sph',4.2,.05,z-.2,.6,.42,.52,c,i+1)}
  for(let i=0;i<10;i++){const a=-.2-i/9*2.75;R.i('sph',MX+Math.cos(a)*(HR+.45),.05,HZ+Math.sin(a)*(HR+.45),.7,.5,.6,[0x8a8680,0x9a968e][i%2],i)}
  /* abgeschlossene Ecken am Molenrand (Steinschüttung, Möwen im Wasser) sperren, damit dort nichts landet */
  R.linie(-1.6,-2.3,-1.6,-10.8,.45);R.linie(4.6,-2.3,4.6,-6.2,.45);R.linie(5,-8.2,5.2,-10.2,.5);R.k(5.9,-8.5,.6);R.k(-3,-8,.6);
  {const w=R.P(MX,-1.55);hfGang(w[0],w[1],2.25);[-5,HZ].forEach(z=>{const v=R.P(MX,z);hfGang(v[0],v[1],.1)})}
  /* (zusätzliche Meldungen auf der Mole ohne Lücke: die dicken Sperr-Kapseln des Stroms werden bis zum Molenkopf ersetzt, das Wasser sperrt die Engine) */
  R.linie(-.6,.4,-.6,HZ+RL*Math.sin(PH),.28);R.linie(3.4,.4,3.4,HZ+RL*Math.sin(PH),.15);{let p=[MX+Math.cos(PH)*RL,HZ+Math.sin(PH)*RL];for(let i=1;i<=16;i++){const a=PH-i/16*(Math.PI+2*PH),q=[MX+Math.cos(a)*RL,HZ+Math.sin(a)*RL];R.linie(p[0],p[1],q[0],q[1],.15);p=q}}
  /* Molenfeuer: rot mit weißen Bändern, Galerie mit Geländer, Laterne mit rotem Licht (blinkt) */
  {const t=grp(MX,MY,HZ-1,g);cyl(.8,.3,HFF.kaiD,0,.15,0,t,true);cyl(.5,2.7,HFF.rot,0,1.65,0,t,true);[1.2,2.2].forEach(y=>cyl(.51,.35,0xf6f6f2,0,y,0,t));box(.36,.8,.06,0x2a2e32,0,.75,.5,t);
    cyl(.78,.08,0x2a2e32,0,3.04,0,t);for(let i=0;i<10;i++){const a=i/10*6.283;cyl(.025,.45,0x2a2e32,Math.cos(a)*.74,3.28,Math.sin(a)*.74,t)}const ri=new THREE.Mesh(new THREE.TorusGeometry(.74,.025,4,16),mat(0x2a2e32));ri.rotation.x=1.57;ri.position.y=3.5;t.add(ri);
    cyl(.4,.75,0xd8eef4,0,3.45,0,t);const l=foLeucht(t,gSph,0xff3a2a,0,3.45,0,.24);bewegt(l,tt=>{const u=(tt*.7)%2.5;l.scale.setScalar((u<.5?.32:.12)+Math.sin(tt*3)*.01)});cone(.48,.5,HFF.rot,0,4.07,0,t);cyl(.03,.4,0x2a2e32,0,4.5,0,t);
    hfMoeweSitzt(t,.55,3.08,.3,.8);R.k(MX,HZ-1,.85)}
  fhRing(g,-.34,MY+.45,-2.2,Math.PI/2,.8);
  /* Wellen schlagen an den Molenkopf (Schaum) */
  {const s=[];for(let i=0;i<6;i++){const a=-.2-i*.5;s.push(sph(.4,0xf6fafc,MX+Math.cos(a)*(HR+.7),.1,HZ+Math.sin(a)*(HR+.7),g,1.2,.3,1))}bewegt(s[0],t=>{s.forEach((m,i)=>{const u=.5+.5*Math.sin(t*1.6+i*1.1);m.scale.set(.25+u*.35,.06+u*.12,.25+u*.3)})})}
  /* Angler auf dem Klapphocker (Rute, Schnur, Pose wippt), Kind angelt im Stehen, Eimer und Angelkasten */
  {hocker(g,2.6,-3.8,MY+.42);const m=hfMensch(2.6,-3.8,Math.PI/2,10,{sitzt:1,y:MY+.47,s:1.3,j:0x3f6a4a,hut:'hut',hr:0xd8d8d0},g);m.ar.rotation.x=-1.15;m.al.rotation.x=-1.05;bewegt(m.kopf,t=>{m.kopf.rotation.y=Math.sin(t*.4)*.3});
    deStab(g,[3.2,1.55,-3.65],[7.3,3.6,-4.1],.03,0x2a2e32);deStab(g,[7.3,3.6,-4.1],[7.6,.12,-4.1],.008,0xd8d8d0);const po=grp(7.6,.1,-4.1,g);sph(.08,0xf6f6f2,0,.04,0,po);cone(.06,.16,0xc8342a,0,.18,0,po);bewegt(po,t=>{po.position.y=.08+Math.sin(t*2.2)*.04+Math.max(0,Math.sin(t*.37))*.0});
    const e=grp(3,MY,-2.5,g);cyl(.25,.4,0x2a5a9a,0,.2,0,e);box(.6,.3,.35,0x3f8a4a,.1,.15,.5,e);R.k(2.6,-3.8,.6);R.k(3.05,-2.3,.4);
    const k=hfMensch(2.9,-5.9,Math.PI/2,5,{s:1,ruck:HFB[0]},g);k.g.position.y=MY;armSchwung(k,'ar',1.3,.2,3,0);deStab(g,[3.35,1.3,-5.8],[6.2,2.6,-6.3],.025,0x2f5a9a);deStab(g,[6.2,2.6,-6.3],[6.5,.12,-6.3],.008,0xd8d8d0);R.k(2.9,-5.9,.5)}
  /* Spaziergänger gehen auf die Mole bis zum Kopf und zurück (auf der Mole etwas höher) */
  {const yf=(x,z)=>z<.4?MY*Math.min(1,(.4-z)/.5):0;const W=[[6.2,8.4],[.8,1.2],[.7,-6.4],[1.3,-7.3],[1.6,-6.3],[1.3,1],[6.8,8.8]];fhLaeufer(R,W,.9,0,17,{gast:1,s:1.3},yf);fhLaeufer(R,W,.9,1.3,18,{gast:1,s:1.3,rock:true},yf)}
  /* Möwen: viele sitzen auf der Wellenmauer und den Pfosten, zwei fliegen immer wieder auf, drei kreisen, zwei schwimmen */
  [-.9,-2.9,-4.1,-5.1,-6.1].forEach((z,i)=>{const m=hfMoeweSitzt(g,-.58,MY+.82,z,i%2?1.57:-1.57+.4);if(i%2)bewegt(m,t=>{m.rotation.y=1.57+Math.sin(t*.8+i)*.5})});
  [[3.35,-1.24],[3.35,-4.96]].forEach(p=>hfMoeweSitzt(g,p[0],MY+1.08,p[1],2.2));fhMoeweAuf(g,-.58,MY+.82,-3.5,-1.2,0);fhMoeweAuf(g,4.6,0,1.4,2.2,3.5);
  {const c=R.P(MX,-6);hfMoewe(c[0],c[1],6,8,0,.4);hfMoewe(c[0],c[1],8.5,10,2,-.32);hfMoewe(c[0]+3,c[1]+2,4.5,7,4,.48);[[-3.2,-8.2,0],[5.6,-8.6,2]].forEach(p=>{const q=R.P(p[0],p[1]);fhMoeweSchwimmt(q[0],q[1],p[2])})}
  /* Dalben (Pfahlbündel aus Holz) im Wasser neben der Mole, Möwen sitzen obenauf */
  [[-2.8,-3.4,0],[6,-5.6,1]].forEach(p=>{const q=grp(p[0],0,p[1],g);for(let i=0;i<7;i++){const a=i/6*6.283,r=i?.42:0,h=2.6+(i%3)*.25;cyl(.2,h,0x6a5034,Math.cos(a)*r,h/2-.3,Math.sin(a)*r,q,true)}const t=new THREE.Mesh(FH_RING,mat(0x2a2e32));t.rotation.x=1.57;t.scale.set(1.15,1.15,.5);t.position.y=1.8;q.add(t);hfMoeweSitzt(q,0,2.3,0,p[2]*2);if(p[2])fhMoeweAuf(q,.4,2.55,.3,1,5)})
  /* Land: Bank mit Blick auf den Strom (Großmutter und Enkel), Vogelbeobachterin mit Fernglas, Rettungsring am Pfosten, Laterne, Findlinge, Strandhafer */
  {const q=R.P(5.6,3.4);hfBank(q[0],q[1],Math.PI+R.ry);hfMensch(5.6-.5,3.4,Math.PI,19,{sitzt:1,y:.67,s:1.3,hr:0xd8d8d0,j:0x8a3a6a,rock:true},g);const k=hfMensch(5.6+.6,3.4,Math.PI,4,{sitzt:1,y:.67,s:1},g);armSchwung(k,'ar',2.4,.3,3.2,0)}
  {const m=hfR(R,7.6,1,Math.PI+.3,20,{s:1.3,j:0x3f8a4a,fernglas:1,ruck:HFB[1]});bewegt(m.g,t=>{m.g.rotation.y=Math.PI+.3+Math.sin(t*.3)*.25})}
  {const q=grp(4.6,0,-.3,g);cyl(.08,1.9,0xf2f0ea,0,.95,0,q,true);box(1.4,1.4,.12,0xc8342a,0,1.25,0,q);fhRing(q,0,1.25,.1,0,.8);R.k(4.6,-.3,.45)}
  {const q=R.P(-2.2,1.6);hfLaterne(q[0],q[1])}
  [[8.6,4.6,.8],[1.2,7.6,.6],[-2.8,4.2,.7]].forEach((p,i)=>{R.i('sphT',p[0],.2,p[1],p[2],p[2]*.7,p[2]*.85,[0x9a968e,0x8a8680,0xa8a49c][i],i);R.k(p[0],p[1],p[2])});
  [[-3.2,7.4]].forEach(p=>{const q=R.P(p[0],p[1]);baum(q[0],q[1],3,.85)});
  for(let i=0;i<26;i++){const a=i/26*6.283,x=3.2+Math.cos(a)*6.2,z=4.6+Math.sin(a)*6.2;if(Math.hypot(x,z)>10.6||(Math.abs(x)<3&&z>3)||(Math.abs(x-MX)<3.2&&z<1.6))continue;const q=R.P(x,z);if(imSee(q[0],q[1],1)||wegAbstand(q[0],q[1])<1.6)continue;if(i%3)hfGras(q[0],q[1],.8+(i%3)*.2);else hfBusch(q[0],q[1],.7)}}

/* ---------- Zwischen den Orten des Fischereihafens: Räucherei mit Rauch (Blickfang), aufgebockte Fischerboote, Reusen- und Bojenlager, Baumgruppen, Sitzecken, Kistenstapel mit Möwen ---------- */
function fhRaeucherei(x,z,ry){const g=grp(x,0,z);g.rotation.y=ry;const T=0x2a2624;box(4.4,2.6,3.4,T,0,1.3,0,g,true);for(let i=0;i<10;i++)box(.04,2.6,.04,0x3a3430,-2.0+i*.44,1.3,1.72,g);deDach(g,0,2.6,0,4.4,3.4,1.4,0x6a3a2a,T);
  box(1.3,2.3,.1,0x1a1412,-.6,1.15,1.71,g);for(let r=0;r<3;r++)for(let i=0;i<4;i++){fhFisch(g,-.95+i*.24,1.75-r*.4,1.62,0,r%2?3:0).rotation.z=1.57}box(1.2,.04,.04,0x6a4a30,-.6,1.95,1.62,g);
  const d=grp(.7,0,1.85,g);d.rotation.y=-1.2;box(1.3,2.3,.08,0x3a3430,.65,1.15,0,d);
  box(.9,4.6,.9,HFF.ziegel,1.4,2.3,-.8,g,true);box(1.1,.2,1.1,HFF.ziegelD,1.4,4.6,-.8,g);
  const p=[];for(let i=0;i<5;i++){const m=new THREE.Mesh(gSph,FH_RAUCH);g.add(m);p.push(m)}bewegt(p[0],t=>{p.forEach((m,i)=>{const u=(t*.18+i/5)%1;m.position.set(1.4+u*1.6,4.9+u*3.6,-.8+Math.sin(t*.4+i)*.4);m.scale.setScalar(.35+u*1.1)})});
  for(let i=0;i<3;i++)for(let k=0;k<4-i;k++){const c=cyl(.16,1.6,[0x8a6a44,0x9a7a52][k%2],-2.9,.18+i*.3,-1+k*.34+i*.17,g);c.rotation.z=1.57}
  const b=grp(-.2,0,2.9,g);for(let i=0;i<3;i++)box(2,.07,.15,HFF.holz,0,.6,-.17+i*.17,b);[-.8,.8].forEach(q=>box(.08,.6,.45,0x22262a,q,.3,0,b));
  const m=hfMensch(1.6,2.6,-.6,21,{s:1.3,j:0xf2f0ea,h:0x2a3a5a},g);armSchwung(m,'ar',1.4,.35,1.5,0);fhFisch(m.ar,0,-.85,.2,0,3).rotation.z=1.57;
  hfMensch(-.5,2.9,0,22,{sitzt:1,y:.67,gast:1,s:1.3},g);const k=hfMensch(.3,2.9,0,23,{sitzt:1,y:.67,gast:1,s:1},g);armSchwung(k,'ar',1.7,.3,2.4,1);
  sperrKasten(x,z,4.8,3.8,ry);const P=(a,c)=>[x+a*Math.cos(ry)+c*Math.sin(ry),z-a*Math.sin(ry)+c*Math.cos(ry)];[[1.6,2.6,.55],[-.2,2.9,.9],[-2.9,-.6,.9]].forEach(q=>{const w=P(q[0],q[1]);kreis(w[0],w[1],q[2])});hfMoeweSitzt(g,-1,4.05,0,0);return g}
function fhBootBock(x,z,ry,k){const g=grp(x,0,z);g.rotation.y=ry;[-1.6,1.6].forEach(q=>{box(.14,1,1.6,HFF.holzD,q,.5,0,g);box(.5,.1,1.8,HFF.holz,q,1.02,0,g)});const b=grp(0,1.95,0,g);b.rotation.z=Math.PI;hfRumpf(b,5.4,1.9,.85,[0x2f6a8a,0xc8342a,0x3f8a4a][k%3],0xf6f6f2);
  const e=grp(1.4,0,1.5,g);cyl(.18,.3,0xf6f6f2,0,.15,0,e);const m=hfMensch(.3,1.45,Math.PI,24+k,{s:1.3,j:[0x2a5a9a,0xe8e2d0,0x8a3a6a][k%3],h:0x6a6a72},g);armSchwung(m,'ar',2,.45,2.6,k);box(.06,.3,.18,0x8a5a32,0,-.85,.2,m.ar);
  sperrKasten(x,z,5.8,2.2,ry);const w=[x+.3*Math.cos(ry)+1.45*Math.sin(ry),z-.3*Math.sin(ry)+1.45*Math.cos(ry)];kreis(w[0],w[1],.55);return g}
/* Rahmen für Bauteile in der Welt (wie R.i): Drehung ry um (x,z) */
function fhW(x,z,ry){const c=Math.cos(ry),s=Math.sin(ry);return {i:(k,a,y,b,sx,sy,sz,col,r2)=>inst(k,x+a*c+b*s,y,z-a*s+b*c,sx,sy,sz,col,(r2||0)+ry)}}
function fhZwischen(){let ns=18122026;const nr=()=>{ns=(ns*16807)%2147483647;return(ns-1)/2147483646};const L=[];
  const frei=(x,z,r,nied)=>gebAn(x,z)==='FI'&&z>TORZ+6&&wegAbstand(x,z)>r+(r<3?.8:1.4)&&!imSee(x,z,r+3)&&EXTRAZONEN.every(e=>Math.hypot(e.x-x,e.z-z)>e.r+r+2)&&(nied||!vorOrt(x,z,1))&&L.every(p=>Math.hypot(p[0]-x,p[1]-z)>p[2]+r+3)&&!colliders.some(c=>Math.hypot(c.x-x,c.z-z)<c.r+r)&&!sperrKaesten.some(k=>Math.hypot(k.x-x,k.z-z)<Math.hypot(k.hb,k.ht)+r)&&!sperrLinien.some(q=>{const vx=q.x2-q.x1,vz=q.z2-q.z1,l=vx*vx+vz*vz||1;let t=((x-q.x1)*vx+(z-q.z1)*vz)/l;t=t<0?0:t>1?1:t;return Math.hypot(x-q.x1-vx*t,z-q.z1-vz*t)<r+q.r});
  const setze=(r,n,fn,nied)=>{let k=0,t=0;while(k<n&&t++<1500){const x=38+nr()*124,z=-156+nr()*100;if(!frei(x,z,r,nied))continue;L.push([x,z,r]);fn(x,z,zumWeg(x,z),k);k++}};
  /* Räucherei mit rauchendem Schornstein (Blickfang) */
  setze(5.5,1,(x,z,ry)=>{fhRaeucherei(x,z,ry);for(let i=0;i<10;i++){const a=i/10*6.283;hfGras(x+Math.cos(a)*4.6,z+Math.sin(a)*4.6,.9)}});
  /* aufgebockte Fischerboote, die gestrichen werden */
  setze(4.2,2,(x,z,ry,k)=>{fhBootBock(x,z,ry+.3,k);for(let i=0;i<6;i++){const a=i*1.05+k;hfGras(x+Math.cos(a)*3.6,z+Math.sin(a)*3.6,.8)}});
  /* Reusen- und Bojenlager: Reusen (Netzkörbe mit Ringen), Bojen, Kistenstapel */
  setze(3.4,3,(x,z,ry,k)=>{const g=grp(x,0,z);g.rotation.y=ry;for(let i=0;i<3;i++){const r=grp(-1.2+i*.9,.5,-.6,g);r.rotation.z=1.57;cyl(.45,1.6,0x2f6a4a,0,0,0,r);for(let j=0;j<4;j++){const t=new THREE.Mesh(FH_RING,mat(0x3a3e44));t.rotation.x=1.57;t.scale.set(.85,.85,.3);t.position.y=-.7+j*.46;r.add(t)}}
    for(let i=0;i<3;i++){const b=grp(-1.2+i*1.1,0,1,g);sph(.5,[HFF.orange,0xc8342a,HFF.gelb][(i+k)%3],0,.5,0,b,1,1.1,1);cyl(.04,1.4,0x22262a,0,1.4,0,b)}
    for(let j=0;j<3+k%2;j++)box(1,.36,.66,j%2?0xd04a2a:0x2a6ab0,1.6,.18+j*.38,-.2,g);hfMoeweSitzt(g,1.6,.36*(3+k%2)+.02,-.2,k);sperrKasten(x,z,4.4,2.8,ry);for(let i=0;i<5;i++){const a=i*1.26+k;hfGras(x+Math.cos(a)*3.2,z+Math.sin(a)*3.2,.8)}});
  /* Baumgruppen mit Büschen und Blumen (Erlen, Linden, Birken am Hafen) */
  setze(3.6,14,(x,z,ry,k)=>{for(let i=0;i<3;i++){const a=i*2.1+k,q=1.6+(i%2)*.7;baum(x+Math.cos(a)*q,z+Math.sin(a)*q,[0,1,3][(i+k)%3],.85+((i+k)%3)*.12)}for(let i=0;i<4;i++){const a=i*1.57+.8+k;hfBusch(x+Math.cos(a)*3.2,z+Math.sin(a)*3.2,.7)}for(let i=0;i<6;i++){const a=i*1.05+k*.3;blumeI(x+Math.cos(a)*.9,z+Math.sin(a)*.9,i)}});
  /* Sitzecken: Bänke, Laterne mit Möwe, Fischer machen Pause, Blumenkübel */
  setze(4,3,(x,z,ry,k)=>{const c=Math.cos(ry),s=Math.sin(ry),P=(a,b)=>[x+a*c+b*s,z-a*s+b*c];scheibe(x,z,3.4,0xc4beb2,.09);[[-1.6,0,ry+1.57],[1.6,0,ry-1.57]].forEach((p,i)=>{const q=P(p[0],p[1]);hfBank(q[0],q[1],p[2]);const m=hfMensch(q[0],q[1],p[2],30+k*2+i,{sitzt:1,y:.67,s:i?1.3:1,j:i?HFF.orange:null,muetze:i?HFF.gelb:null},scene);if(i)armSchwung(m,'ar',1.6,.3,1.5,k)});
    const l=P(0,-2.4);hfLaterne(l[0],l[1]);hfMoeweSitzt(scene,l[0]-.7,4.25,l[1],ry);const kb=P(0,2.6);kuebel(kb[0],kb[1])});
  /* Kistenstapel mit Möwen, eine fliegt auf */
  setze(2.6,3,(x,z,ry,k)=>{const g=grp(x,0,z);g.rotation.y=ry;box(1.2,.14,1,HFF.holz,0,.07,0,g);for(let j=0;j<4;j++)[-.27,.27].forEach((d,i)=>box(.5,.36,.95,(j+i+k)%3?0x2a6ab0:0xd04a2a,d,.32+j*.38,0,g));hfMoeweSitzt(g,0,1.66,0,k);fhMoeweAuf(g,1.4,0,.8,ry+k,k*2);kreis(x,z,.9);for(let i=0;i<4;i++){const a=i*1.57+k;hfGras(x+Math.cos(a)*2.2,z+Math.sin(a)*2.2,.7)}});
  /* einzelne Bäume mit Büschen und Gräsern auf schmalen Wiesen */
  setze(2.4,16,(x,z,ry,k)=>{baum(x,z,[0,1,3,0][k%4],.75+(k%3)*.1);for(let i=0;i<3;i++){const a=i*2.1+k;if(i===1)hfBusch(x+Math.cos(a)*1.8,z+Math.sin(a)*1.8,.65);else hfGras(x+Math.cos(a)*1.6,z+Math.sin(a)*1.6,.9)}blumeI(x+.9,z-.5,k%6);blumeI(x-.7,z+.8,(k+2)%6)});
  /* Möwen auf der Wiese: sitzen, eine fliegt auf; Blumen */
  setze(1.8,8,(x,z,ry,k)=>{for(let i=0;i<3;i++){const a=i*2.1+k;hfMoeweSitzt(scene,x+Math.cos(a)*.9,0,z+Math.sin(a)*.9,a+k)}fhMoeweAuf(scene,x,0,z,ry+k,k*1.7);for(let i=0;i<5;i++){const a=i*1.26+k*.5;blumeI(x+Math.cos(a)*1.5,z+Math.sin(a)*1.5,(i+k)%6)}},1);
  /* Blumeninseln mit Strandhafer und einem Findling */
  setze(1.6,14,(x,z,ry,k)=>{for(let i=0;i<9;i++){const a=i*.7+k,q=.4+(i%3)*.45;if(i%3===2)hfGras(x+Math.cos(a)*q,z+Math.sin(a)*q,.8+(i%2)*.3);else blumeI(x+Math.cos(a)*q,z+Math.sin(a)*q,(i+k)%6)}if(k%3===0){inst('sphT',x+.9,.25,z-.6,.6,.45,.5,0x9a968e,k);kreis(x+.9,z-.6,.55)}},1);
  /* kleine Netztrocknerei: zwei Pfähle, Netz, Schwimmer an der Kopfleine, Möwe */
  setze(2.4,4,(x,z,ry,k)=>{const W=fhW(x,z,ry);[-1.6,1.6].forEach(q=>{W.i('cyl',q,1.8,0,.1,3.6,.1,0x6a5034)});W.i('box',0,3.45,0,3.4,.08,.08,0x5e3c22);fhNetzI(W,-1.5,0,1.5,0,3.35,.7,[0x2f7a4a,0x2a5a9a,0xd8702a][k%3],.3);for(let i=0;i<6;i++)W.i('sph',-1.3+i*.52,3.27,0,.09,.09,.09,i%2?0xf6f6f2:HFF.orange);
    const c=Math.cos(ry),s=Math.sin(ry);sperrLinie(x-1.6*c,z+1.6*s,x+1.6*c,z-1.6*s,.25);hfMoeweSitzt(scene,x+1.6*c,3.62,z-1.6*s,ry);for(let i=0;i<5;i++){const a=i*1.26+k;hfGras(x+Math.cos(a)*2.6,z+Math.sin(a)*2.6,.8)}});
  /* Picknick auf der Wiese: Decke, Korb, Familie schaut den Schiffen nach */
  setze(2.4,3,(x,z,ry,k)=>{const g=grp(x,0,z);g.rotation.y=ry+.4;box(3,.04,2.2,[0xe8605a,0x4a90c8,0x3f9a4a][k%3],0,.1,0,g);for(let i=0;i<4;i++)box(.18,.045,2.2,0xf6f6f2,-1.2+i*.8,.11,0,g);korbS(g,.8,.1,-.5,0xe8605a,1);[[-.8,.3,0,46+k,{sitzt:1,y:.2,gast:1}],[.2,.6,Math.PI*.8,47+k,{sitzt:1,y:.2,s:1}]].forEach((p,i)=>{const m=hfMensch(p[0],p[1],p[2],p[3],p[4],g);if(i)armSchwung(m,'ar',1.8,.4,2.8,k)});kreis(x,z,1.8)},1);
  window.__fhZw=L.map(p=>p.map(v=>Math.round(v)).join('/')).join(' ')}

function etappeFI(){[ortFischauktion,ortFischtrawler,ortNetzmacherei,ortEisfabrik,ortMoewenmole].forEach(f=>{try{f()}catch(e){console.error('Fehler in '+f.name+':',e)}});try{fhZwischen()}catch(e){console.error('Fehler in fhZwischen:',e)}}
/* ---------- Teil gs.js ---------- */
/* ==================== Gebiet Geschichte der Seefahrt (7 Orte, Kürzel gs) ==================== */
/* Lokale Koordinaten je Ort: +z zeigt zum Stichweg (Eingang). Schiffe zeigen nach +x (Bug vorn). */
const GS_RING=new THREE.TorusGeometry(.55,.16,6,14);
const GS_PYR=new THREE.ConeGeometry(1,1,4);
/* Material, das von beiden Seiten sichtbar ist (Segel) */
/* beidseitig sichtbarer Stoff; Phong statt Lambert, damit das Verschmelzen (vmVerschm) das Material behält und die Rückseite nicht verschwindet */
const GS_DS={};function gsDS(c){return GS_DS[c]||(GS_DS[c]=new THREE.MeshPhongMaterial({color:c,side:THREE.DoubleSide,specular:0x000000,shininess:0}))}
/* Kai-Rahmen: Ufer bei v = 0 (v < 0 Wasser), u läuft am Ufer entlang; th = Drehung gegen den Ort, v0 = Lage des Ufers bei lx = 0; U() rechnet Welt in Kai-Koordinaten um */
function gsKai(R,th,v0){const g=grp(0,0,v0,R.g);g.rotation.y=th;const c=Math.cos(th),s=Math.sin(th),Q=(u,v)=>[u*c+v*s,-u*s+v*c+v0],rc=Math.cos(R.ry),rs=Math.sin(R.ry);
  return {g,Q,th,
    k:(u,v,r)=>{const q=Q(u,v);R.k(q[0],q[1],r)},
    kasten:(u,v,w,d,rot)=>{const q=Q(u,v);R.kasten(q[0],q[1],w,d,(rot||0)+th)},
    linie:(a,b,c2,d,r)=>{const p=Q(a,b),q=Q(c2,d);R.linie(p[0],p[1],q[0],q[1],r)},
    i:(k,u,y,v,sx,sy,sz,col,ry)=>{const q=Q(u,v);R.i(k,q[0],y,q[1],sx,sy,sz,col,(ry||0)+th)},
    W:(u,v)=>{const q=Q(u,v);return R.P(q[0],q[1])},
    U:(wx,wz)=>{const dx=wx-R.x,dz=wz-R.z,lx=dx*rc-dz*rs,lz=dx*rs+dz*rc-v0;return[lx*c-lz*s,lx*s+lz*c]}}}
/* Lücke in der dünnen Uferlinie des Binnenhafens (Ellipse) für einen Steg: Linien in der Nähe werden in kurze Stücke geteilt, Stücke im Bereich u0..u1, va..vb fallen weg */
function gsUferLuecke(K,u0,u1,va,vb){const m=K.W((u0+u1)/2,(va+vb)/2),neu=[];sperrLinien.forEach(l=>{const mx=(l.x1+l.x2)/2,mz=(l.z1+l.z2)/2;if(!(l.r>.2&&l.r<.3&&Math.hypot(mx-m[0],mz-m[1])<(u1-u0)/2+8)){neu.push(l);return}
  const L=Math.hypot(l.x2-l.x1,l.z2-l.z1),n=Math.max(1,Math.ceil(L/.3));for(let i=0;i<n;i++){const a=i/n,b=(i+1)/n,px=l.x1+(l.x2-l.x1)*(a+b)/2,pz=l.z1+(l.z2-l.z1)*(a+b)/2,q=K.U(px,pz);if(q[0]>u0&&q[0]<u1&&q[1]>va&&q[1]<vb)continue;neu.push({x1:l.x1+(l.x2-l.x1)*a,z1:l.z1+(l.z2-l.z1)*a,x2:l.x1+(l.x2-l.x1)*b,z2:l.z1+(l.z2-l.z1)*b,r:l.r})}});
  sperrLinien.length=0;neu.forEach(l=>sperrLinien.push(l))}
/* sanftes Schaukeln eines Schiffs am Liegeplatz (Rollen um x, Stampfen um z, y hebt sich um .05) */
function gsSchaukel(g,ph,a){a=a||.018;g.rotation.order='YXZ';const y0=g.position.y;g.userData.keep=1;bewegt(g,t=>{g.position.y=y0+Math.sin(t*1.1+ph)*.05;g.rotation.x=Math.sin(t*.8+ph)*a;g.rotation.z=Math.sin(t*.63+ph)*a*.6})}
/* Rettungsring (orange-weiß), stehend in der Ebene x-y */
function gsRing(par,x,y,z,ry,s){const g=grp(x,y,z,par);g.rotation.y=ry||0;s=s||1;const r=new THREE.Mesh(GS_RING,mat(0xf26a2a));r.scale.setScalar(s);g.add(r);for(let i=0;i<4;i++){const b=box(.2*s,.36*s,.4*s,0xf6f6f2,Math.cos(i*1.571+.785)*.55*s,Math.sin(i*1.571+.785)*.55*s,0,g);b.rotation.z=i*1.571+.785}return g}
/* langer Wimpel am Masttopp, weht nach -x und flattert */
function gsWimpel(par,x,y,z,col,l){const g=grp(x,y,z,par);const c=cone(.2,l||2.2,col,-(l||2.2)/2,0,0,g);c.rotation.z=Math.PI/2;c.scale.z=.12;bewegt(g,t=>{g.rotation.y=Math.sin(t*2.3+x)*.35;g.rotation.x=Math.sin(t*3.1+x)*.2});return g}
/* kleiner Blumentuff (lokal im Ort) */
function gsBlume(R,x,z,k){R.i('sphT',x,.22,z,.42,.24,.42,0x4a9a44,k);const c=[0xe8605a,0xf2c02a,0xf6f6f2,0xb06ae0,0xf47ab0][k%5];for(let i=0;i<3;i++){const a=i*2.1+k;R.i('sph',x+Math.cos(a)*.22,.46,z+Math.sin(a)*.22,.12,.1,.12,c)}}
/* Rand eines Orts: Büsche, Gräser, Blumen (nicht vor dem Eingang, nicht am Wasser) */
function gsRand(R,r,n,ohne){for(let i=0;i<n;i++){const a=i/n*6.283,x=Math.cos(a)*r,z=Math.sin(a)*r;if(z>2&&Math.abs(x)<3.6)continue;if(ohne&&ohne(x,z))continue;const q=R.P(x,z);if(imSee(q[0],q[1],1.4))continue;if(i%3===0)hfBusch(q[0],q[1],.8);else if(i%3===1)hfGras(q[0],q[1],.9);else gsBlume(R,x,z,i)}}
/* Pflaster in Ringen (Instanzen), nur an Land */
function gsPflaster(R,cx,cz,rmax,cols,st,ohne){for(let ri=1;ri*st<=rmax;ri++){const rr=ri*st,n=Math.round(rr*6.283/(st*.95));for(let j=0;j<n;j++){const a=j/n*6.283+ri*.3,x=cx+Math.cos(a)*rr,z=cz+Math.sin(a)*rr;if(ohne&&ohne(x,z))continue;const q=R.P(x,z);if(imSee(q[0],q[1],.7))continue;R.i('box',x,.1,z,st*.72,.04,st*.46,cols[(j+ri)%cols.length],-a)}}}
/* Mensch geht eine feste Runde (lokale Punkte) auf Höhe y (z. B. auf dem Steg) */
function gsLaeufer(par,pts,v,ph,i,o,y){const B=bahn(pts),w=grp(0,y||0,0,par),m=hfMensch(0,0,Math.PI/2,i,o,w);bewegt(w,t=>{const p=B.at(t*v+ph);w.position.set(p[0],y||0,p[1]);w.rotation.y=Math.atan2(-p[3],p[2]);const q=Math.sin(t*v*3.2+ph)*.55;m.bl.rotation.x=q;m.br.rotation.x=-q});return {m,w}}
/* Holzfass mit zwei dunklen Reifen (stehend) */
function gsFass(par,x,y,z,s,f){s=s||1;const g=grp(x,y,z,par);cyl(.36*s,.86*s,f||0x9a6a3a,0,.43*s,0,g,true);cyl(.39*s,.08*s,0x3a2a1e,0,.2*s,0,g);cyl(.39*s,.08*s,0x3a2a1e,0,.66*s,0,g);cyl(.3*s,.02,0x6a4a2a,0,.87*s,0,g);return g}
/* Anker (Admiralitätsanker mit Holzstock), steht in der Ebene x-y; h = Höhe */
function gsAnker(par,x,y,z,ry,h,f){const g=grp(x,y,z,par);g.rotation.y=ry||0;const s=h/3;f=f||0x2a2e32;cyl(.13*s,2.6*s,f,0,1.5*s,0,g);const r=new THREE.Mesh(new THREE.TorusGeometry(.3*s,.07*s,6,12),mat(f));r.position.y=3*s;g.add(r);
  box(.2*s,.2*s,1.8*s,0x8a5a32,0,2.5*s,0,g);const b=new THREE.Mesh(new THREE.TorusGeometry(.95*s,.13*s,6,14,Math.PI),mat(f));b.rotation.z=Math.PI;b.position.y=1.15*s;g.add(b);[-1,1].forEach(q=>cone(.2*s,.42*s,f,q*.95*s,1.05*s,0,g).rotation.z=-q*.7);return g}
/* Fahrt auf einer Runde (Welt), Schiff schaut nach +x, schaukelt sanft */
function gsFahrt(g,pts,v,ph){const B=bahn(pts);g.userData.keep=1;g.userData.fahrt=1;g.rotation.order='YXZ';bewegt(g,t=>{const u=t*v+ph,p=B.at(u),q=B.at(u+3);g.position.set(p[0],Math.sin(t*1.1+ph)*.05,p[1]);g.rotation.y=Math.atan2(-(q[1]-p[1]),q[0]-p[0]);g.rotation.x=Math.sin(t*.7+ph)*.012;g.rotation.z=Math.sin(t*.5+ph)*.01});return g}

/* ---------- Viermastbark (Museumsschiff), zeigt nach +x ---------- */
/* Schwarzer Rumpf mit weißem Band und roter Wasserlinie; Back und Poop; vier Masten: Fock-, Groß- und Mittelmast mit je sechs Rahen und aufgegeiten (an die Rahen gebundenen) Segeln,
   der hintere Besanmast mit Gaffel und Baum (Schratsegel); Klüverbaum, Wanten mit Webeleinen, Stagen; Deckshaus, Luken, Steuerrad, Schiffsglocke, zwei Rettungsboote */
function gsBark(par){const g=grp(0,0,0,par),L=24,B=4.8,H=2.2,S=0x2a2420,W=HFF.weiss,MF=0xd8c8a0,k=L*.22;
  hfRumpf(g,L,B,H,0x1e2226,HFF.rot);box(L-k+.03,.34,B+.05,W,-k/2,H-.55,0,g);
  /* Schanzkleid (Bordwand über Deck) mit Pforte für die Gangway auf der Kaiseite (+z) */
  box(L-k,.8,.12,0x1e2226,-k/2,H+.4,-(B/2-.06),g);box(7.1,.8,.12,0x1e2226,-8.45,H+.4,B/2-.06,g);box(L/2-k+3.1,.8,.12,0x1e2226,(L/2-k-3.1)/2,H+.4,B/2-.06,g);
  [-1,1].forEach(s=>{const b=box(Math.hypot(k,B/2),.8,.12,0x1e2226,L/2-k/2,H+.4,s*B/4,g);b.rotation.y=s*Math.atan2(B/2,k)});box(.12,.8,B,0x1e2226,-L/2+.06,H+.4,0,g);
  box(L-k+.02,.08,B+.12,W,-k/2,H+.82,0,g);
  /* Back (vorn) und Poop (hinten) erhöht; Geländer an der Poop */
  box(1.6,.7,B-.3,0x9a8a74,L/2-k-.8,H+.35,0,g,true);box(4.6,.8,B-.3,0x9a8a74,-L/2+2.4,H+.4,0,g,true);box(.12,.8,B-.3,W,-L/2+4.66,H+.4,0,g);
  [-1,1].forEach(s=>{for(let i=0;i<6;i++)box(.06,.7,.06,W,-L/2+.4+i*.84,H+1.15,s*(B/2-.25),g);box(4.4,.06,.06,W,-L/2+2.5,H+1.5,s*(B/2-.25),g)});
  /* Deckshaus mit Fenstern, Luken */
  box(3,1.5,2.4,W,0,H+.77,0,g,true);box(3.2,.12,2.6,0x8a6a44,0,H+1.56,0,g);[-1,1].forEach(s=>{for(let i=0;i<3;i++)box(.5,.45,.04,HFF.glas,-.9+i*.9,H+1,s*1.21,g)});
  [[-4.6,1.4]].forEach(p=>{box(1.8,.4,p[1]*1.3,0x8a6a44,p[0],H+.2,0,g);box(1.9,.06,p[1]*1.3+.1,0x5e4a32,p[0],H+.42,0,g)});
  /* Masten mit Marsen, Salingen, Rahen und aufgegeiten Segeln */
  const MX=[7.4,2.6,-2.2,-7.0],hw=x=>x>L/2-k?(B/2)*(L/2-x)/k:B/2;
  MX.forEach((x,i)=>{const be=i===3,l1=be?7.6:8.4,l2=be?5:5.4,l3=be?0:3.8;cyl(.24,l1,MF,x,H+l1/2,0,g);box(1.8,.12,2,S,x,H+l1,0,g);cyl(.16,l2,MF,x,H+l1+l2/2,0,g);box(1,.1,1.3,S,x,H+l1+l2,0,g);
    if(l3)cyl(.1,l3,MF,x,H+l1+l2+l3/2,0,g);sph(.13,W,x,H+l1+l2+l3+.1,0,g);
    /* Wanten (je Seite drei) mit Webeleinen, Stengewanten */
    [-1,1].forEach(s=>{const zb=Math.min(hw(x-.9),hw(x+.3))-.05;for(let j=0;j<3;j++)deStab(g,[x-.9+j*.6,H+.82,s*zb],[x,H+l1-.1,s*.26],.03,S);for(let j=1;j<6;j++){const f=j/6;box(1.2*(1-f)+.08,.03,.03,S,x-.3*(1-f),H+.82+(l1-.92)*f,s*(zb-(zb-.26)*f),g)}
      deStab(g,[x,H+l1+.05,s*.95],[x,H+l1+l2-.1,s*.18],.025,S)});
    if(!be){[[6.4,8.4],[8.8,8],[10.6,7.2],[12.6,6],[14.4,4.9],[16.2,3.9]].forEach(r=>{box(.16,.16,r[1],S,x+.2,H+r[0],0,g);const c=cyl(.17,r[1]*.86,W,x+.36,H+r[0]+.1,0,g);c.rotation.x=Math.PI/2})}
    else{deStab(g,[x-.2,H+9.6,0],[x-4.6,H+11.2,0],.1,S);deStab(g,[x-.2,H+2.7,0],[x-5.2,H+2.95,0],.12,S);deStab(g,[x-.5,H+3.12,0],[x-5,H+3.3,0],.2,W);deStab(g,[x-.6,H+9.4,0],[x-1,H+3.3,0],.12,W)}
    if(i)deStab(g,[x,H+(i===3?12.4:l1+l2+l3-.3),0],[MX[i-1],H+l1+.1,0],.03,S)});
  /* Klüverbaum mit festgemachten Vorsegeln, Vorstagen, Stampfstock */
  deStab(g,[L/2-1.4,H+.9,0],[L/2+4.2,H+2.7,0],.16,MF);deStab(g,[L/2+.2,H+1.45,0],[L/2+3.6,H+2.55,0],.15,W);
  [[L/2+4.1,H+2.66,H+17.1],[L/2+2.6,H+2.2,H+13.6],[L/2+1,H+1.7,H+8.5]].forEach(p=>deStab(g,[p[0],p[1],0],[7.4,p[2],0],.03,S));deStab(g,[L/2+4.1,H+2.6,0],[L/2+.2,.9,0],.03,S);
  /* Steuerrad auf der Poop (dreht sich), Kompasshaus */
  const rg=grp(-L/2+1.4,H+1.85,0,g);rg.rotation.y=Math.PI/2;box(.3,1,.3,0x8a5a32,0,-.55,0,rg);const rad=grp(0,0,.2,rg);const rr=new THREE.Mesh(new THREE.TorusGeometry(.62,.05,5,16),mat(0x8a5a32));rad.add(rr);for(let i=0;i<4;i++){const b=box(1.6,.06,.06,0x8a5a32,0,0,0,rad);b.rotation.z=i*.785}sph(.1,0xc8a040,0,0,.05,rad);
  bewegt(rad,t=>{rad.rotation.z=Math.sin(t*.5)*1.2});box(.5,.7,.5,0xc8a040,-L/2+3.2,H+1.15,0,g);sph(.25,0xc8a040,-L/2+3.2,H+1.55,0,g);
  /* Schiffsglocke auf der Back, schwingt */
  {const q=grp(L/2-k-.6,H+.7,0,g);[-1,1].forEach(s=>box(.1,1.4,.1,0x8a5a32,0,.7,s*.4,q));box(.12,.12,.95,0x8a5a32,0,1.4,0,q);const gl=grp(0,1.34,0,q);const c=cone(.24,.4,0xd8a83a,0,-.25,0,gl);sph(.06,0x8a6a2a,0,-.47,0,gl);bewegt(gl,t=>{gl.rotation.z=Math.sin(t*1.6)*.28})}
  /* Rettungsboote in Davits an der Poop */
  [-1,1].forEach(s=>{const q=grp(-L/2+2.6,H+1.55,s*(B/2+.35),g);box(3,.55,1,W,0,0,0,q);cone(.5,.8,W,1.85,0,0,q).rotation.z=-Math.PI/2;box(3,.1,1.04,HFF.orange,0,.24,0,q);[-1.1,1.1].forEach(x=>deStab(g,[-L/2+2.6+x,H+.8,s*(B/2-.1)],[-L/2+2.6+x,H+2.3,s*(B/2+.35)],.05,W))});
  /* Anker am Bug */
  [-1,1].forEach(s=>{const a=grp(L/2-k-.4,H-.9,s*(B/2+.04),g);box(.12,1.1,.08,S,0,0,0,a);box(.8,.12,.08,S,0,-.5,0,a);[-1,1].forEach(q=>box(.12,.3,.08,S,q*.4,-.38,0,a))});
  /* Tiefgangsmarken am Bug (Ziffern gehören zur Sache: Tiefgang in Dezimetern) */
  [-1,1].forEach(s=>{for(let j=0;j<3;j++)box(.3,.06,.04,W,L/2-k-1.2,.5+j*.45,s*(B/2+.03),g)});
  gsWimpel(g,2.6,H+17.8,0,HFF.rot,2.6);return g}

/* ---------- Museumsschiff: Viermastbark am Kai im Binnenhafen, Gangway mit Gästen, Führung an Deck, Schiffsglocke ---------- */
function ortMuseumsschiff(){const R=rahmen('Museumsschiff'),g=R.g,K=gsKai(R,-.2,-2.5),kg=K.g,H=2.2;
  /* Kaiplatz aus Klinker (nur an Land), heller Streifen an der Kaikante */
  R.sch(0,7.6,9.2,0xc8c2b6,.04);box(27,.06,2.6,0xbcb6ac,0,.06,1.7,kg);
  gsPflaster(R,0,7,13,[0xa8a298,0xbcb6ac,0x9a948a,0xc4bcae],1.05,(x,z)=>x*x+z*z>15.2*15.2);
  for(let u=-14;u<=14;u+=.9){const w=K.W(u,1.1);if(imSee(w[0],w[1],.4)||Math.hypot(K.Q(u,1.1)[0],K.Q(u,1.1)[1])>15.4)continue;K.i('box',u,.11,1.1,.78,.05,.4,0xd8d2c4)}
  /* das Schiff liegt im Wasser, längs zum Kai, schaukelt sanft */
  const sg=grp(0,0,-5,kg),sh=gsBark(sg);sh.userData.fahrt=1;
  /* Führung an Deck: Führerin mit Kapitänsmütze erklärt, Gäste hören zu; Kind am Steuerrad; Bootsmann läutet die Glocke */
  {const y=H+.08;const f=hfMensch(4.4,1.2,-1.9,9,{s:1.3,muetze:HFF.marine,j:HFF.marine,rock:true,y},sh);armSchwung(f,'ar',2.2,.4,2,0);
    hfMensch(3.3,-.6,1.2,2,{gast:1,y},sh);const k=hfMensch(3.1,.9,1.6,5,{s:1,y},sh);armSchwung(k,'al',2.7,.3,3,1);hfMensch(4.7,-1.2,2.4,13,{gast:1,fernglas:1,y},sh);
    const s=hfMensch(-11.2,0,Math.PI/2,1,{s:1,y:H+.8},sh);s.ar.rotation.x=-1.4;s.al.rotation.x=-1.4;
    const b=hfMensch(5.5,.9,Math.PI,20,{s:1.3,matrose:1,j:0x1f3a68,y:H+.7},sh);armSchwung(b,'ar',2.1,.35,1.6,0)}
  hfMoeweSitzt(sh,2.8,H+8.4,.6,1.2);vmVerschm(sh);gsSchaukel(sg,0,.012);
  /* Gangway vom Kai zur Pforte: Gäste gehen hinauf */
  {const a=grp(-4,1.21,-.15,kg);a.rotation.x=.467;box(1.6,.12,4.85,0x6a6e72,0,0,0,a,true);for(let i=0;i<9;i++)box(1.5,.04,.1,0x8a8e92,0,.08,-2.1+i*.52,a);
    [-1,1].forEach(s=>{for(let i=0;i<5;i++)box(.06,1,.06,HFF.weiss,s*.78,.55,-2.2+i*1.1,a);box(.07,.07,4.85,HFF.weiss,s*.78,1.05,0,a)});
    const gy=v=>v>2?0:.12+(2-v)/4.3*2.18;[[1.1,0,14],[-1,.2,6]].forEach(p=>hfMensch(-4+p[1],p[0],Math.PI,p[2],{gast:1,y:gy(p[0])},kg));
    const w=grp(-4,0,3,kg),m=hfMensch(0,0,0,22,{gast:1,ruck:HFB[5]},w);bewegt(w,t=>{const T=18,s=((t%T)+T)%T,f=s<8?s/8:s<9?1:s<17?1-(s-9)/8:0,v=3.6-f*5.6;w.position.set(-4,gy(v),v);w.rotation.y=s<8.5||s>17.5?Math.PI:0;const q=(s<8||(s>9&&s<17))?Math.sin(t*4)*.5:0;m.bl.rotation.x=q;m.br.rotation.x=-q});
    K.kasten(-4,2.3,2.2,1.3)}
  /* Festmacherleinen von den Pollern zum Schiff */
  [[-11.4,-10.4,1],[9.6,8.6,0]].forEach((p,i)=>{const q=K.Q(p[0],1.2);hfPoller(p[0],1.2,kg);R.k(q[0],q[1],.45);deStab(kg,[p[0],.75,1.2],[p[1],H+.5,-2.5],.04,0xd8c898);if(i)hfMoeweSitzt(kg,p[0],.86,1.2,2)});
  /* Kasse in einem kleinen Backsteinhaus mit Kupferdach, Kassiererin */
  {const q=grp(10,0,5.4,g);q.rotation.y=-1.3;box(3,1,2.4,HFF.ziegel,0,.5,0,q,true);box(3,1.8,.12,HFF.ziegel,0,1.9,-1.14,q,true);[-1,1].forEach(s=>box(.12,1.8,2.4,HFF.ziegel,s*1.44,1.9,0,q,true));box(3,.5,.12,HFF.ziegel,0,2.55,1.14,q);box(3.1,.08,2.5,0xd8d2c4,0,1.04,0,q);
    deDach(q,0,2.8,0,3,2.4,1.2,HFF.kupfer,HFF.ziegel);box(2.6,.1,.4,HFF.holz,0,1.08,1.35,q);const v=hfMensch(0,-.2,0,18,{s:1.3,j:HFF.marine},q);v.ar.rotation.x=-1.1;
    const hz=grp(0,0,-1.2,q);hz.rotation.y=Math.PI;deFenster(hz,0,1.9,.02,.9,.9,0xeae2d0,HFF.glas);R.kasten(10,5.4,3.2,2.6,-1.3)}
  /* Gäste stehen an der Kasse an */
  {const a=hfR(R,8.2,7.6,1.8,7,{gast:1,koffer:2});hfR(R,7.6,9,1.6,12,{gast:1,s:1});armSchwung(a,'al',1.2,.2,1.5,0)}
  /* Kinder an der Kaikante zeigen zu den Masten hinauf, Vater mit Fernglas */
  {const q1=K.Q(1.2,2.4),q2=K.Q(2.6,2.2),q3=K.Q(-.6,2.9);const k1=hfR(R,q1[0],q1[1],Math.PI+.2,4,{s:1,ruck:HFB[0]});armSchwung(k1,'ar',2.8,.25,2.4,0);const k2=hfR(R,q2[0],q2[1],Math.PI-.3,10,{s:1});armSchwung(k2,'al',2.6,.35,3.6,1);hfR(R,q3[0],q3[1],Math.PI,3,{gast:1,fernglas:1})}
  /* Alter Anker auf Granitsockel, Infotafel ohne Schrift mit gemalter Bark */
  {const q=grp(-11.6,0,2.4,g);q.rotation.y=.5;box(2,.5,1.3,HFF.kaiH,0,.25,0,q,true);gsAnker(q,0,.5,0,0,3.4);R.k(-11.6,2.4,1.2)}
  {const q=grp(-7.6,0,6.2,g);q.rotation.y=.25;box(3.2,2,.12,0x2a3a4a,0,1.7,0,q,true);box(2.9,1.7,.14,0xe8f0f2,0,1.7,0,q);box(2.9,.5,.15,0x4a8ac8,0,1.1,0,q);box(1.8,.3,.16,0x1e2226,0,1.42,0,q);for(let i=0;i<4;i++){box(.05,1,.16,0x8a7a6a,-.6+i*.4,1.95,0,q);box(.5,.05,.16,0xf6f6f2,-.6+i*.4,1.9,0,q)}
    [-1.4,1.4].forEach(x=>cyl(.06,.7,0x22262a,x,.35,0,q));R.kasten(-7.6,6.2,3.4,.4,.25)}
  /* Bänke mit Blick auf das Schiff, Laternen, Rettungsring am Gestell, Blumenkübel */
  [[-5.4,10.2,.15],[5.6,10.4,-.15]].forEach((p,i)=>{const q=R.P(p[0],p[1]);hfBank(q[0],q[1],Math.PI+p[2]+R.ry);const m=hfMensch(p[0]+.5,p[1],Math.PI+p[2],15+i,{sitzt:1,y:.67,gast:1,s:1.3,hr:i?0xd8d8d0:0x3a2a1a},g);if(!i){const k=hfMensch(p[0]-.6,p[1],Math.PI+p[2],17,{sitzt:1,y:.67,s:1},g);armSchwung(k,'ar',2.3,.3,3,0)}else m.ar.rotation.x=-1.2});
  [[-3.6,5.2],[12.4,1.6],[-13.2,6.8]].forEach(p=>{const q=R.P(p[0],p[1]);hfLaterne(q[0],q[1])});
  {const q=grp(4.8,0,5.6,g);[-1,1].forEach(s=>cyl(.08,2,0xf2f0ea,s*.8,1,0,q,true));box(1.8,.1,.1,0xf2f0ea,0,1.95,0,q);gsRing(q,0,1.3,0,0,.8);R.kasten(4.8,5.6,2,.4,0)}
  [[-3.6,12.6],[3.8,12.4]].forEach(p=>{const q=R.P(p[0],p[1]);kuebel(q[0],q[1])});
  /* Möwen kreisen um die Masten */
  {const c=K.W(0,-5);hfMoewe(c[0],c[1],9,15,0,.3);hfMoewe(c[0]+4,c[1]+2,6,11,2.2,-.38)}
  /* Rand: Linden, Büsche, Gras, Blumen */
  [[12.2,9.2],[-12,9.6]].forEach((p,i)=>{const q=R.P(p[0],p[1]);baum(q[0],q[1],i,.95)});
  gsRand(R,15.2,36)}

/* ---------- Hanse-Kogge, zeigt nach +x ---------- */
/* Klinkerplanken (überlappend), gerader Vor- und Achtersteven, hohe Bordwand, Heckkastell mit Zinnen, ein Mast mit Mastkorb, eine Rah mit Rahsegel (bläht sich), Heckruder mit Pinne, Fässer und Säcke an Deck */
function gsKogge(par){const g=grp(0,0,0,par),L=12,B=4.2,H=1.8,F=0x8a5a32,D=0x5e3c22,T=0x2e2a28,k=2.4,a=Math.atan2(B/2,k),fl=Math.hypot(k,B/2);
  box(L-2*k,H,B,F,0,H/2,0,g,true);const sp=new THREE.Shape();sp.moveTo(0,-B/2);sp.lineTo(k,0);sp.lineTo(0,B/2);const ge=new THREE.ExtrudeGeometry(sp,{depth:H,bevelEnabled:false});ge.rotateX(-Math.PI/2);
  mesh(ge,F,L/2-k,0,0,1,1,1,g,true);const hm=mesh(ge,F,-L/2+k,0,0,1,1,1,g,true);hm.rotation.y=Math.PI;
  /* Plankenkanten (Klinker) und geteerter Unterwasserteil, auch an den Enden */
  const kante=(y,h,c)=>{box(L-2*k+.02,h,B+.04,c,0,y,0,g);[-1,1].forEach(s=>{const b=box(fl,h,.05,c,L/2-k/2,y,s*(B/4+.02),g);b.rotation.y=s*a;const e=box(fl,h,.05,c,-L/2+k/2,y,s*(B/4+.02),g);e.rotation.y=-s*a})};
  kante(.2,.42,T);for(let j=1;j<5;j++)kante(.42+j*.3,.05,D);
  box(L-2*k,.06,B-.24,0x9a7a54,0,H+.03,0,g);
  /* hohe Bordwand über Deck */
  [-1,1].forEach(s=>{box(L-2*k,.7,.12,F,0,H+.35,s*(B/2-.06),g);[1,-1].forEach(e=>{const b=box(fl,.7,.12,F,e*(L/2-k/2),H+.35,s*(B/4-.03),g);b.rotation.y=e*s*a})});box(L-2*k+.1,.06,B+.06,D,0,H+.72,0,g);
  /* Steven vorn und hinten ragen etwas hoch */
  [1,-1].forEach(e=>{const b=box(.2,H+1.4,.2,D,e*(L/2-.05),(H+1.4)/2,0,g);b.rotation.z=-e*.18});
  /* Heckkastell: Stützen, Plattform mit Zinnen, Wand mit Tür, Leiter */
  {const x0=-L/2+.9,x1=-1.9,cx=(x0+x1)/2,w=x1-x0,y=H+1.9;box(w,.16,B+.3,F,cx,y,0,g,true);box(.14,1.9,B,F,x1,H+.95,0,g);box(.15,1.3,.8,0x3a2418,x1+.02,H+.65,.6,g);[-1,1].forEach(s=>box(w,1.9,.12,F,cx,H+.95,s*(B/2+.1),g));
    [-1,1].forEach(s=>{box(w,.55,.1,F,cx,y+.36,s*(B/2+.12),g);for(let i=0;i<5;i++)box(.4,.3,.12,F,x0+.3+i*(w-.6)/4,y+.78,s*(B/2+.12),g)});box(.1,.55,B+.3,F,x0,y+.36,0,g);
    for(let i=0;i<4;i++)box(.5,.06,.3,D,x1+.4,H+.35+i*.45,-1.2,g);[-1.45,-.95].forEach(z=>deStab(g,[x1+.6,H+.1,z],[x1+.1,y,z],.04,D))}
  /* Mast mit Mastkorb, Rah und Rahsegel (gebogen, bläht sich im Wind) */
  const MX=.6;cyl(.2,11,D,MX,H+5.5,0,g);cyl(.6,.7,F,MX,H+9.6,0,g);cyl(.64,.08,D,MX,H+9.95,0,g);box(.2,.2,7.2,D,MX+.25,H+8.9,0,g);
  {const sg=grp(MX+.4,H+6.1,0,g),R0=7,ar=.94;const s1=new THREE.Mesh(new THREE.CylinderGeometry(R0,R0,5.6,10,1,true,Math.PI/2-ar/2,ar),gsDS(0xeee0c0));s1.position.x=-R0*Math.cos(ar/2);sg.add(s1);
    [-.2,.2].forEach(o=>{const s2=new THREE.Mesh(new THREE.CylinderGeometry(R0+.03,R0+.03,5.6,3,1,true,Math.PI/2+o-.06,.12),gsDS(0xb83a2a));s2.position.x=-R0*Math.cos(ar/2);sg.add(s2)});
    bewegt(sg,t=>{sg.scale.x=.75+Math.sin(t*.9)*.2;sg.rotation.y=Math.sin(t*.5)*.04})}
  /* Wanten, Vorstag, Bugspriet, Heckruder mit Pinne */
  [-1,1].forEach(s=>{for(let j=0;j<3;j++)deStab(g,[MX-1+j*.7,H+.75,s*(B/2-.05)],[MX,H+8.6,s*.2],.03,0x3a2a1e)});deStab(g,[MX,H+10.6,0],[L/2+.2,H+1.3,0],.03,0x3a2a1e);deStab(g,[L/2-.4,H+.9,0],[L/2+1.8,H+1.6,0],.1,D);
  box(.8,2.2,.12,D,-L/2-.3,1,0,g);deStab(g,[-L/2-.2,H+.85,0],[-L/2+1.9,H+1.1,0],.06,D);
  /* Fässer, Säcke und eine Kiste an Deck */
  [[2.4,-.9],[3.2,-.9],[2.8,-.2],[3.6,.6]].forEach(p=>gsFass(g,p[0],H+.06,p[1],.9));sph(.4,0xe8e2d4,-.6,H+.4,1.1,g,1,.8,.85);sph(.4,0xe8e2d4,-1.3,H+.4,1.2,g,1,.8,.85);box(.9,.6,.7,0xa8743f,-1,H+.36,-1.1,g);
  /* Anker am Bug */
  {const a=grp(L/2-1.2,H-.6,B/2+.05,g);box(.12,1.1,.08,0x2a2e32,0,0,0,a);box(.8,.12,.08,0x2a2e32,0,-.5,0,a);box(.7,.12,.08,0x8a5a32,0,.45,0,a)}
  gsWimpel(g,MX,H+11.1,0,0xc8342a,2.8);return g}

/* ---------- Hanse-Kogge am Anleger: Holzsteg (begehbar), Kogge mit Rahsegel, Holzkran mit Tretrad, Händlerin mit Salz, Tuch und Fisch ---------- */
function ortKogge(){const R=rahmen('Hanse-Kogge am Anleger'),g=R.g,K=gsKai(R,.3,-1.9),kg=K.g;
  /* Platz: Kopfsteinpflaster an Land */
  gsPflaster(R,0,4,12.4,[0x9a948a,0xa8a298,0x8a847a,0xb4aea4],.95,(x,z)=>x*x+z*z>12.6*12.6);
  /* Steg aus Holz (Oberfläche .3 über dem Wasserspiegel, begehbar), Pfähle, Seilgeländer */
  box(14.2,.26,4,0x7a5a3a,0,.17,-1.4,kg,true);for(let i=0;i<24;i++)K.i('box',-6.9+i*.6,.31,-1.4,.05,.02,3.9,0x5e4228);
  for(let u=-7;u<=7.01;u+=1.75){K.i('cyl',u,.55,-3.48,.17,1.5,.17,0x4a3a2a);K.i('sph',u,1.3,-3.48,.18,.08,.18,0x3a2a1e)}[-7.05,7.05].forEach(u=>{for(let v=-1.75;v<=.1;v+=1.75)K.i('cyl',u,.55,v,.15,1.5,.15,0x4a3a2a)});
  box(14,.06,.06,0xc8b080,0,.98,-3.48,kg);[-7.05,7.05].forEach(u=>box(.06,.06,3.5,0xc8b080,u,.98,-1.75,kg));
  K.linie(-7.1,-3.5,7.1,-3.5,.15);K.linie(-7.1,.7,-7.1,-3.5,.15);K.linie(7.1,.7,7.1,-3.5,.15);gsUferLuecke(K,-6.9,6.9,-1,1.8);
  /* Kogge längs am Steg, schaukelt */
  const sg=grp(0,0,-6,kg);sg.rotation.y=Math.PI;const ko=gsKogge(sg);
  {const s=hfMensch(-4,.2,Math.PI/2,20,{s:1.3,j:0x6a3a2a,h:0x3a3a2a,hut:'hut',hutf:0x3a2a1e,y:1.8+1.98},ko);s.ar.rotation.x=-.6;armSchwung(s,'al',1.6,.4,1.4,0);
    const k=hfMensch(.95,.2,-Math.PI/2,4,{s:1,y:1.8+9.25},ko);armSchwung(k,'ar',2.9,.4,4,0);
    const m=hfMensch(1.6,.6,Math.PI,6,{s:1.3,j:0x7a6a4a,y:1.86},ko);m.ar.rotation.x=-1;m.al.rotation.x=-1}
  vmVerschm(ko);gsSchaukel(sg,1,.02);
  /* Laufplanke vom Steg zur Bordwand */
  {const a=grp(1.2,1.41,-2.4,kg);a.rotation.x=.56;box(.9,.1,4.2,0x8a6a44,0,0,0,a,true);for(let i=0;i<7;i++)box(.85,.06,.08,0x5e4228,0,.07,-1.8+i*.6,a);K.kasten(1.2,-2.1,1.1,3)}
  /* Arbeiter rollt ein Fass über den Steg */
  {const pts=[[-6.2,-1],[-.8,-1],[-.8,-2.4],[-6.2,-2.4]].map(p=>K.Q(p[0],p[1]));const L0=gsLaeufer(g,pts,.7,0,24,{s:1.3,j:0x8a6a3a,h:0x3a3a4a},.3);L0.m.ar.rotation.x=-.9;L0.m.al.rotation.x=-.9;
    const f=grp(0,.4,.95,L0.w),fs=cyl(.34,.8,0x9a6a3a,0,0,0,f);fs.rotation.z=Math.PI/2;[-.25,.25].forEach(x=>{const r=cyl(.37,.07,0x3a2a1e,x,0,0,f);r.rotation.z=Math.PI/2});bewegt(f,t=>{f.rotation.x=t*2.1})}
  /* Holzkran mit Tretrad: Kranarm schwenkt zwischen Steg und Warenstapel, die Last hebt und senkt sich, im Tretrad läuft eine Frau */
  {const c=K.Q(-9.2,2.6),q=grp(c[0],0,c[1],g);box(3,.4,.5,0x5e4228,0,.2,0,q,true);box(.5,.4,3,0x5e4228,0,.2,0,q,true);cyl(.32,6.6,0x7a5a3a,0,3.5,0,q,true);
    const d=grp(0,6.4,0,q);box(.9,.6,.9,0x6a4a2a,0,0,0,d);box(6.4,.3,.3,0x7a5a3a,2.8,.4,0,d);deStab(d,[0,-.3,0],[3.2,.3,0],.1,0x6a4a2a);deStab(d,[-.2,.5,0],[5.9,.6,0],.025,0xc8b080);
    const h=grp(5.9,0,0,d);const sl=box(.03,2,.03,0xc8b080,0,-1,0,h);const last=grp(0,-2.2,0,h);gsFass(last,0,-.86,0,1);box(.8,.04,.8,0xc8b080,0,-.86,0,last);
    bewegt(d,t=>{const s=Math.sin(t*.25);d.rotation.y=1+s*.7;const l=1.6+Math.cos(t*.5)*1.1;sl.scale.y=l/2;sl.position.y=-l/2;last.position.y=-l-.2});
    const tr=grp(-2.3,1.9,0,q);tr.rotation.y=Math.PI/2;const rad=grp(0,0,0,tr);[-.55,.55].forEach(z=>{const r=new THREE.Mesh(new THREE.TorusGeometry(1.7,.09,5,18),mat(0x8a5a32));r.position.z=z;rad.add(r)});for(let i=0;i<8;i++){const b=box(.08,.08,1.2,0x6a4a2a,Math.cos(i*.785)*1.7,Math.sin(i*.785)*1.7,0,rad)}for(let i=0;i<4;i++){const b=box(3.3,.07,.07,0x6a4a2a,0,0,.5,rad);b.rotation.z=i*.785}
    bewegt(rad,t=>{rad.rotation.z=t*.5});[-1,1].forEach(s=>box(.2,1.9,.2,0x5e4228,0,-.95,s*.8,tr));cyl(.08,1.7,0x5e4228,0,0,0,tr).rotation.x=Math.PI/2;const w=hfMensch(0,0,0,8,{s:1.3,j:0x6a7a3a,rock:true,y:.25},tr);w.g.position.z=0;bewegt(w.g,t=>{const p=Math.sin(t*3)*.5;w.bl.rotation.x=p;w.br.rotation.x=-p});w.al.rotation.x=-.4;w.ar.rotation.x=-.4;
    R.k(c[0],c[1],1.7);R.k(c[0]-2.3,c[1],1.4)}
  /* Warenstapel am Kran: Fässer, Salzsäcke, Bollerwagen */
  {const c=K.Q(-11.2,4.6);[[0,0],[.8,.2],[.4,.8]].forEach(p=>gsFass(g,c[0]+p[0],0,c[1]+p[1],1));sack(c[0]-1,c[1]+.6,0xe8e2d4,.9,g);R.k(c[0]+.3,c[1]+.4,1.4)}
  /* Marktstand der Händlerin: Salz, Tuchballen, Stockfisch und Heringsfässer, rot-weißes Dach */
  {const q=grp(6.6,0,4.6,g);q.rotation.y=-.35;box(3.8,.9,1.3,0x8a6a44,0,.45,0,q,true);box(3.9,.08,1.4,0x6a4a2a,0,.92,0,q);[[-1.85,-.6],[1.85,-.6],[-1.85,.6],[1.85,.6]].forEach(p=>cyl(.07,2.6,0x5e4228,p[0],1.3,p[1],q));
    for(let i=0;i<8;i++){const m=box(.5,.08,1.8,i%2?0xf6f2ea:0xc8342a,-1.75+i*.5,2.65,.1,q);m.rotation.x=-.18}
    /* Salz: offene Säcke mit weißen Häufchen */
    [-1.4,-.8].forEach(x=>{cyl(.28,.4,0xc8b080,x,1.15,.25,q);sph(.26,0xf6f6f2,x,1.36,.25,q,1,.5,1)});
    /* Tuchballen in Farben */
    [0x2a4a8a,0xc8342a,0x3a7a3a,0xd8b040].forEach((c,i)=>{const b=cyl(.17,.9,c,.1+(i%2)*.1,1.12+Math.floor(i/2)*.32,-.3+(i%2)*.36,q);b.rotation.z=Math.PI/2});
    /* Stockfisch hängt an der Stange, Heringsfass */
    box(1.6,.06,.06,0x5e4228,1.1,2.25,-.55,q);for(let i=0;i<5;i++){const f=box(.16,.7,.05,0xb8b0a0,.5+i*.3,1.85,-.55,q);f.rotation.z=(i%2-.5)*.15}
    gsFass(q,1.4,.92,.35,.6);for(let i=0;i<4;i++)sph(.1,0xc8d0d8,1.3+(i%2)*.18,1.46,.28+Math.floor(i/2)*.14,q,1.8,.5,.6);
    const h=hfMensch(0,-1.1,0,11,{s:1.3,j:0x8a3a4a,rock:true,hut:'kopftuch',hutf:0xf2ead8},q);armSchwung(h,'ar',1.3,.35,1.4,0);R.kasten(6.6,4.6,4,1.6,-.35)}
  {const k=hfR(R,5.6,6.6,Math.PI-.3,5,{s:1});armSchwung(k,'ar',1.8,.3,2,1);hfR(R,6.8,7.4,Math.PI-.4,16,{gast:1})}
  /* Laterne, Bank, Poller mit Möwe */
  {const q=R.P(-4.4,8.4);hfLaterne(q[0],q[1])}{const q=R.P(-7.4,7.2);hfBank(q[0],q[1],-1.2+R.ry);hfMensch(-7.4,7.2,-1.2,19,{sitzt:1,y:.67,gast:1,s:1.3,hr:0xd8d8d0},g)}
  [[8.6,1.1],[-8.4,1.3]].forEach((p,i)=>{const q=K.Q(p[0],p[1]);hfPoller(q[0],q[1],g);R.k(q[0],q[1],.45);if(i)hfMoeweSitzt(g,q[0],.86,q[1],1)});
  {const c=K.W(0,-6);hfMoewe(c[0],c[1],7,13,1,.34)}
  [[10.4,7.2],[-3.8,11.4]].forEach((p,i)=>{const q=R.P(p[0],p[1]);if(!imSee(q[0],q[1],2))baum(q[0],q[1],i?5:0,.9,0x5aa04a)});
  gsRand(R,12.4,30)}

/* Keil (Bug eines Boots): x 0..1, y 0..1, z -.5...5; mit mesh(GS_KEIL,farbe,x,y,z,Länge,Höhe,Breite,par) */
const GS_KEIL=(function(){const s=new THREE.Shape();s.moveTo(0,-.5);s.lineTo(1,0);s.lineTo(0,.5);const e=new THREE.ExtrudeGeometry(s,{depth:1,bevelEnabled:false});e.rotateX(-Math.PI/2);return e})();
/* kleines Boot (Ruderboot, Rettungsboot), zeigt nach +x; L Länge */
function gsBoot(par,x,y,z,L,f,band){const g=grp(x,y,z,par),B=L*.32,H=L*.14;box(L*.72,H,B,f,-L*.14,H/2,0,g,true);mesh(GS_KEIL,f,L*.22,0,0,L*.28,H,B,g);box(L*.72+.02,H*.22,B+.04,band||HFF.orange,-L*.14,H*.85,0,g);box(L*.66,.04,B-.12,0x8a6a44,-L*.14,H*.6,0,g);for(let i=0;i<2;i++)box(.18,.06,B-.1,0x8a6a44,-L*.4+i*L*.3,H*.7,0,g);return g}
/* Uhr (Zifferblatt mit Strichen, Zeiger drehen sich langsam), Ebene x-y, zeigt nach +z */
function gsUhr(par,x,y,z,r){const g=grp(x,y,z,par);const d=cyl(r,.1,0xf6f2e2,0,0,0,g);d.rotation.x=1.57;const k=new THREE.Mesh(new THREE.TorusGeometry(r,.07,5,18),mat(0x22262a));g.add(k);
  for(let i=0;i<12;i++){const a=i/12*6.283,b=box(i%3?.05:.1,i%3?.13:.22,.04,0x22262a,Math.sin(a)*r*.8,Math.cos(a)*r*.8,.07,g);b.rotation.z=-a}
  const h=grp(0,0,.09,g),m=grp(0,0,.12,g);box(.09,r*.5,.03,0x22262a,0,r*.25,0,h);box(.06,r*.78,.03,0x22262a,0,r*.39,0,m);h.rotation.z=-2.1;bewegt(m,t=>{m.rotation.z=-t*.06});bewegt(h,t=>{h.rotation.z=-2.1-t*.005});return g}
/* Hängelampe unter der Decke (Ebene der Gruppe par, y0 = Deckenhöhe) */
function gsLampe(par,x,y0,z,l){cyl(.03,l,0x22262a,x,y0-l/2,z,par);cone(.5,.4,0x2f5246,x,y0-l-.1,z,par);foLeucht(par,gSph,0xfff2c0,x,y0-l-.3,z,.18)}
/* Schiffsmodell: Vollschiff mit drei Masten und gesetzten Segeln, zeigt nach +x, Länge etwa 3,6 (mal s) */
function gsModell(par,x,y,z,s,f){const g=grp(x,y,z,par);g.scale.setScalar(s||1);f=f||0x2a2e32;box(2.7,.42,.72,f,-.35,.21,0,g);mesh(GS_KEIL,f,1,0,0,.8,.42,.72,g);box(2.72,.07,.74,0xf2f0ea,-.35,.3,0,g);box(2.6,.03,.6,0xb89a6a,-.35,.43,0,g);
  [.7,-.1,-.9].forEach((mx,i)=>{const h=i===1?2.5:2.2;cyl(.035,h,0x8a6a44,mx,.42+h/2,0,g);[[.65,.95,.5],[1.25,.8,.42],[1.75,.62,.34]].forEach(r=>{box(.03,.03,r[1]+.08,0x3a2a1e,mx+.03,.42+r[0]+r[2]/2,0,g);box(.02,r[2],r[1],0xf6f0e0,mx+.05,.42+r[0],0,g)})});
  deStab(g,[1.6,.42,0],[2.4,.75,0],.03,0x8a6a44);deStab(g,[2.35,.72,0],[.7,2.5,0],.012,0x3a2a1e);return g}

/* ---------- Hafenmuseum: Backsteinhalle mit Stufengiebel und Glasdach, offen zum Hineinsehen: Schiffsmodell auf Drehteller, freundliche Galionsfigur, Anker, Taucherhelm mit Luftpumpe, Dampfmaschine, Steuerrad, Seekarte ---------- */
function ortHafenmuseum(){const R=rahmen('Hafenmuseum'),g=R.g,Z=HFF.ziegel,ZD=HFF.ziegelD;
  R.sch(0,3,11.6,0xbcb4a6,.04);gsPflaster(R,0,7,8.6,[0xa8a298,0xbcb6ac,0x9a948a],1,(x,z)=>z<.6);
  /* Halle (Mitte bei z -5): Rück- und Seitenwände mit Lisenen und Rundbogenfenstern */
  const h=grp(0,0,-5,g);box(20,7,.5,Z,0,3.5,-4.75,h,true);[-1,1].forEach(s=>box(.5,7,10,Z,s*9.75,3.5,0,h,true));box(20.4,.6,.7,HFF.kaiD,0,.3,-4.75,h);[-1,1].forEach(s=>box(.7,.6,10.4,HFF.kaiD,s*9.75,.3,-.2,h));box(20.5,.35,10.5,ZD,0,7.1,-.25,h);
  box(19.4,.1,9.2,0x9a7a56,0,.09,0,h);for(let i=0;i<12;i++)R.i('box',-9+i*1.65,.15,-5,.05,.02,9,0x7a5a3a);
  [-8,-4,0,4,8].forEach(x=>box(.5,7,.16,ZD,x,3.5,-5.05,h));const hz=grp(0,0,-5.02,h);hz.rotation.y=Math.PI;[-6,-2,2,6].forEach(x=>{deFenster(hz,x,3.7,0,1.1,2.2,0xeae2d0,HFF.glas)});
  [-1,1].forEach(s=>{const sd=grp(s*10.02,0,0,h);sd.rotation.y=s*Math.PI/2;[-2.6,2.6].forEach(x=>deFenster(sd,x,3.7,0,1.1,2.2,0xeae2d0,HFF.glas));box(.16,7,.16,ZD,0,3.5,0,sd)});
  /* Vorderseite offen: Pfeiler, Sturz und Stufengiebel mit Rundfenster */
  [[-9.6,1],[-3.3,.9],[3.3,.9],[9.6,1]].forEach(p=>{box(p[1],5.9,.7,Z,p[0],2.95,4.7,h,true);box(p[1]+.1,.2,.75,HFF.kaiH,p[0],2.6,4.7,h);box(p[1]+.12,.6,.78,HFF.kaiD,p[0],.3,4.7,h)});
  box(20,1.1,.7,Z,0,6.45,4.7,h);[[14,7.6],[9,8.8],[4.4,10]].forEach(p=>{box(p[0],1.2,.6,Z,0,p[1],4.7,h);box(p[0]+.2,.16,.7,HFF.kaiH,0,p[1]+.62,4.7,h)});
  {const r=new THREE.Mesh(new THREE.TorusGeometry(.75,.12,6,16),mat(0xeae2d0));r.position.set(0,8.8,5.02);h.add(r);const c=cyl(.72,.06,HFF.glas,0,8.8,5,h);c.rotation.x=Math.PI/2;box(1.4,.06,.04,0xeae2d0,0,8.8,5.06,h);box(.06,1.4,.04,0xeae2d0,0,8.8,5.06,h)}
  /* Glasdach auf eisernen Bindern, zwei Hängelampen */
  for(let i=0;i<7;i++)box(.16,.3,10,0x2f5246,-7.5+i*2.5,7.4,0,h);[-4.6,4.6].forEach(z=>box(19.6,.3,.16,0x2f5246,0,7.4,z,h));glas(19.4,.06,9.6,0,7.6,0,h);[-5,5].forEach(x=>gsLampe(h,x,7.25,1,1.6));
  R.kasten(0,-9.75,20.4,.6,0);[-1,1].forEach(s=>R.kasten(s*9.8,-5,.7,10.4,0));[[-9.6,1.1],[-3.3,1],[3.3,1],[9.6,1.1]].forEach(p=>R.kasten(p[0],-.3,p[1]+.1,.8,0));
  /* Schiffsmodell auf Drehteller hinter einer Kordel */
  {const q=grp(0,.14,-1.6,h);cyl(1.3,.7,0x5e3c22,0,.35,0,q,true);cyl(1.34,.06,0xc8a040,0,.72,0,q);const t=grp(0,.75,0,q);cyl(1.18,.05,0x1f3a68,0,0,0,t);gsModell(t,0,.03,0,.9);bewegt(t,tt=>{t.rotation.y=tt*.22});
    const P=[[-1.6,1.6],[1.6,1.6],[1.6,-1.6],[-1.6,-1.6]];P.forEach(p=>{cyl(.05,.9,0xc8a040,p[0],.45,p[1],q);sph(.08,0xc8a040,p[0],.92,p[1],q)});for(let i=0;i<4;i++){const a=P[i],b=P[(i+1)%4];deStab(q,[a[0],.75,a[1]],[b[0],.75,b[1]],.025,0xb8242a)}R.k(0,-6.6,2.3)}
  /* Galionsfigur (freundliche Frau mit blauem Kleid und goldenen Bändern) auf einem Stück Vordersteven */
  {const q=grp(7.4,.14,-1.6,h);q.rotation.y=-2.3;box(1.6,.5,1.6,HFF.kaiH,0,.25,0,q,true);deStab(q,[0,.5,0],[.8,3,0],.28,0x5e3c22);for(let i=0;i<3;i++){const t=new THREE.Mesh(new THREE.TorusGeometry(.22,.06,5,10),mat(0xd8b040));t.position.set(.25+i*.22,1.2+i*.6,0);t.rotation.y=Math.PI/2;q.add(t)}
    const f=grp(.75,2.2,0,q);f.rotation.z=-.5;cone(.5,1.7,0x2a5aa8,.05,.6,0,f);cyl(.3,.12,0xd8b040,.05,1.2,0,f);sph(.3,0x2a5aa8,.05,1.45,0,f,1,.9,1.1);sph(.25,0xe8b98f,.08,1.98,0,f);sph(.27,0x6a3a1e,-.04,2.04,0,f,1,1,1.05);sph(.15,0x6a3a1e,-.2,1.7,0,f,1,1.6,1);
    [-.09,.09].forEach(z=>sph(.035,0x2a1d14,.31,2.02,z,f));box(.03,.03,.12,0xc84a4a,.31,1.9,0,f);sph(.05,0xf2a0a0,.3,1.95,.14,f);sph(.05,0xf2a0a0,.3,1.95,-.14,f);box(.2,.14,.62,0xe8b98f,.3,1.4,0,f);
    const kr=new THREE.Mesh(new THREE.TorusGeometry(.2,.04,5,12),mat(0xd8b040));kr.position.set(.1,1.66,0);kr.rotation.x=Math.PI/2;f.add(kr);sph(.12,0xe8605a,.32,1.42,0,f);R.k(7.4,-6.6,1.2)}
  /* großer Anker auf Sockel */
  {const q=grp(-7.4,.14,-2.2,h);q.rotation.y=.4;box(2.2,.4,1.2,HFF.kaiH,0,.2,0,q,true);gsAnker(q,0,.4,0,0,3.6);R.k(-7.4,-7.2,1.4)}
  /* Taucherhelm aus Messing auf einer Säule, daneben die Handpumpe (Räder drehen sich), Luftschlauch */
  {const q=grp(-4,.14,2.3,h);cyl(.32,1.1,0xe8e2d4,0,.55,0,q,true);const k=grp(0,1.6,0,q);sph(.42,0xc8913a,0,.1,0,k);cyl(.6,.28,0xc8913a,0,-.38,0,k);for(let i=0;i<8;i++){const a=i/8*6.283;sph(.05,0x8a6a2a,Math.cos(a)*.56,-.24,Math.sin(a)*.56,k)}
    [[0,.42,0],[.42,0,1.57],[-.42,0,-1.57]].forEach(p=>{const w=grp(p[0],.12,p[1],k);w.rotation.y=p[2];const c=cyl(.15,.06,0x2a3a4a,0,0,0,w);c.rotation.x=1.57;const r=new THREE.Mesh(new THREE.TorusGeometry(.16,.04,5,10),mat(0xd8a83a));w.add(r)});cyl(.06,.2,0xd8a83a,0,.56,-.1,k);
    const p=grp(1.8,0,.6,q);box(1,.8,.6,0x2a5a3a,0,.4,0,p,true);[-1,1].forEach(s=>{const w=grp(0,.62,s*.36,p),ra=new THREE.Mesh(new THREE.TorusGeometry(.42,.05,5,14),mat(0x2a2e32));w.add(ra);for(let i=0;i<3;i++){const b=box(.82,.05,.05,0x2a2e32,0,0,0,w);b.rotation.z=i*1.05}const gr=box(.06,.06,.3,0xc8a040,.42,0,s*.12,w);bewegt(w,t=>{w.rotation.z=t*1.2})});
    deStab(q,[1.4,.3,.6],[.3,.2,.2],.05,0x2a2a2e);deStab(q,[.3,.2,.2],[0,1.4,.35],.05,0x2a2a2e);R.k(-4,-2.7,.6);R.k(-2.2,-2.1,.8)}
  /* Dampfmaschine (Modell): Schwungrad dreht sich, Kolbenstange hebt und senkt sich */
  {const q=grp(4,.14,2.6,h);box(2.2,.5,1.1,0x3a3e44,0,.25,0,q,true);box(.55,1.2,.55,0x2a5a3a,-.5,1.1,0,q);cyl(.32,.1,0xc8a040,-.5,1.75,0,q);[-.3,.3].forEach(z=>box(.1,1.2,.1,0x3a3e44,.6,1.1,z,q));
    const st=box(.08,.8,.08,0xd8d8d0,-.5,1.95,0,q);const w=grp(.6,1.45,0,q),ra=new THREE.Mesh(new THREE.TorusGeometry(.62,.08,6,16),mat(0x8a2a22));ra.rotation.y=0;w.add(ra);for(let i=0;i<3;i++){const b=box(1.2,.07,.07,0x8a2a22,0,0,0,w);b.rotation.z=i*1.05}cyl(.08,.5,0xc8a040,0,0,0,w).rotation.x=1.57;
    bewegt(w,t=>{w.rotation.z=-t*1.6;st.position.y=1.95+Math.sin(t*1.6)*.18});R.kasten(4,-2.4,2.6,1.5,0)}
  /* an der Rückwand: Steuerrad, Seekarte im Rahmen, Rettungsring, Bullauge */
  {const w=grp(-4.6,3.3,-4.42,h),ra=new THREE.Mesh(new THREE.TorusGeometry(1,.08,6,18),mat(0x8a5a32));w.add(ra);for(let i=0;i<4;i++){const b=box(2.6,.08,.08,0x8a5a32,0,0,0,w);b.rotation.z=i*.785}cyl(.18,.12,0xc8a040,0,0,.05,w).rotation.x=1.57;
    const s=grp(4.4,3.4,-4.45,h);box(3.3,2.3,.08,0x5e3c22,0,0,0,s);box(3,2,.1,0xe8dcb8,0,0,0,s);box(3,1.1,.11,0x8ab8d8,0,-.45,0,s);box(1.2,.6,.12,0xd8c890,-.8,.15,0,s);box(.6,.4,.12,0x8ab06a,1,-.2,0,s);for(let i=0;i<5;i++)box(.3,.03,.13,0xc8342a,-1.2+i*.55,-.5+i*.12,0,s);sph(.16,0xc8a040,1.15,.6,.03,s,1,1,.2);
    gsRing(h,0,4.6,-4.4,0,.85);const b=new THREE.Mesh(new THREE.TorusGeometry(.4,.1,6,14),mat(0xc8a040));b.position.set(0,2.4,-4.42);h.add(b);cyl(.38,.04,0x5a7a90,0,2.4,-4.45,h).rotation.x=1.57}
  /* Vitrine an der linken Wand mit drei kleinen Modellen (Kogge, Dampfer, Fischkutter) */
  {const q=grp(-8.7,.14,0,h);box(1.2,.9,3.6,0x5e3c22,0,.45,0,q,true);box(1.26,.06,3.66,0xc8a040,0,.92,0,q);glas(1.1,.62,3.5,0,1.27,0,q);
    const k=grp(0,.95,-1.1,q);k.rotation.y=Math.PI/2;box(.8,.25,.3,0x8a5a32,0,.13,0,k);cyl(.02,.8,0x5e3c22,0,.55,0,k);box(.02,.35,.5,0xeee0c0,.04,.6,0,k);
    const d=grp(0,.95,0,q);d.rotation.y=Math.PI/2;box(.9,.18,.22,0x1e2226,0,.09,0,d);box(.4,.14,.18,0xf2f0ea,0,.25,0,d);cyl(.05,.22,HFF.rot,-.1,.42,0,d);
    const f=grp(0,.95,1.1,q);f.rotation.y=Math.PI/2;box(.7,.2,.26,0x2a5a8a,0,.1,0,f);box(.2,.18,.18,0xf2f0ea,-.15,.28,0,f);cyl(.015,.5,0xd8d8d0,.15,.45,0,f);R.kasten(-8.7,-5,1.4,3.8,0)}
  /* Ruderboot hängt unter dem Dach */
  {const b=gsBoot(h,0,4.9,1.4,3.6,0xf2f0ea,0x2a5a8a);b.rotation.y=.3;[-1.1,1.1].forEach(x=>{const c=Math.cos(.3),s=Math.sin(.3);deStab(h,[x*c,5.3,1.4-x*s],[x*c,7.25,1.4-x*s],.025,0x3a3a3a)})}
  /* Führerin erklärt die Galionsfigur, Kinder schauen; Familie am Modell, Kind am Taucherhelm, Aufsicht auf dem Stuhl */
  {const f=hfR(R,5.4,-4.4,2.5,9,{s:1.3,j:0x2a5a8a,rock:true,y:.14});R.k(5.4,-4.4,.6);armSchwung(f,'ar',2.4,.3,1.4,0);
    [[6.2,-3.4,2.8,1,{s:1}],[7.6,-3.9,3.05,4,{s:1,ruck:HFB[2]}],[4.6,-3.2,2.6,7,{s:1}]].forEach((p,i)=>{const o=Object.assign({y:.14},p[4]);const k=hfMensch(p[0],p[1],p[2],p[3],o,g);R.k(p[0],p[1],.5);if(i===1)bewegt(k.g,t=>{k.g.position.y=.14+Math.abs(Math.sin(t*2.6))*.12});if(i===2)armSchwung(k,'al',2.5,.3,3,1)});
    const e=hfMensch(.7,-3.7,Math.PI,12,{gast:1,y:.14},g);R.k(.7,-3.7,.6);const k2=hfMensch(-.6,-3.5,Math.PI+.2,5,{s:1,y:.14},g);R.k(-.6,-3.5,.5);armSchwung(k2,'ar',2.2,.3,2.6,0);
    const kt=hfMensch(-4,-1.6,Math.PI,10,{s:1,y:.14},g);R.k(-4,-1.6,.5);kt.ar.rotation.x=-1.3;
    const st=grp(8.4,.14,-1.4,g);st.rotation.y=-2.2;box(.7,.08,.7,0x5e3c22,0,.6,0,st);box(.7,.7,.08,0x5e3c22,0,.95,-.31,st);[[-.3,-.3],[.3,-.3],[-.3,.3],[.3,.3]].forEach(p=>box(.06,.6,.06,0x3a2a1e,p[0],.3,p[1],st));const a=hfMensch(0,0,0,18,{sitzt:1,y:.62,s:1.3,j:0x1f3a68,hr:0xd8d8d0},st);a.ar.rotation.x=-1;a.al.rotation.x=-1;box(.4,.3,.05,0xf2ead2,0,1.2,.6,st);R.k(8.4,-1.4,.6)}
  /* draußen: altes Rettungsboot auf Böcken, Leuchtturm-Linse (dreht sich), Fahnenmast, Bank, Fahrräder, Laternen */
  {const q=grp(-8.4,0,5.4,g);q.rotation.y=.25;[-1.2,1.2].forEach(x=>{box(.2,.8,1.6,0x5e3c22,x,.4,0,q,true);box(.24,.12,1.7,0x5e3c22,x,.82,0,q)});const b=gsBoot(q,0,.88,0,4.6,0xf2f0ea);hfMoeweSitzt(q,-1.2,1.55,0,.5);R.kasten(-8.4,5.4,4.8,1.9,.25)}
  {const q=grp(8.4,0,5,g);cyl(1.1,1.2,0xb8342a,0,.6,0,q,true);cyl(1.2,.12,0x2a2e32,0,1.26,0,q);for(let i=0;i<8;i++){const a=i/8*6.283;cyl(.04,1.5,0x2a2e32,Math.cos(a)*.95,2.05,Math.sin(a)*.95,q)}glas(1.6,1.5,1.6,0,2.05,0,q);
    const l=grp(0,2.05,0,q);[0,.3,-.3,.55,-.55].forEach((y,i)=>cyl(.55-Math.abs(y)*.5,.2,i?0xbfe0ea:0xd8ecf0,0,y,0,l));[0,Math.PI].forEach(a=>{const s=foLeucht(l,gBox,0xfff6c8,Math.cos(a)*.55,0,Math.sin(a)*.55,.12,.5,.5);s.rotation.y=-a});bewegt(l,t=>{l.rotation.y=t*.8});
    cone(1.15,.9,0xb8342a,0,3.25,0,q);sph(.14,0x2a2e32,0,3.8,0,q);R.k(8.4,5,1.3)}
  {cyl(.08,7,0xf2f0ea,11.2,3.5,1.2,g,true);sph(.14,HFF.gelb,11.2,7.1,1.2,g);const f=grp(11.2,6.5,1.2,g);box(1.4,.8,.03,0x1f3a68,-.7,0,0,f);box(1.4,.2,.04,0xf6f6f2,-.7,0,0,f);bewegt(f,t=>{f.rotation.y=Math.sin(t*1.9)*.3});R.k(11.2,1.2,.3)}
  {const q=R.P(-5.6,9.6);hfBank(q[0],q[1],Math.PI+R.ry);hfMensch(-5.3,9.6,Math.PI,19,{sitzt:1,y:.67,gast:1,s:1.3,hr:0xd8d8d0},g);const k=hfMensch(-6.2,9.6,Math.PI,23,{sitzt:1,y:.67,s:1},g);armSchwung(k,'ar',2,.4,3,0)}
  {const q=grp(6.2,0,9.8,g);q.rotation.y=-.3;euFahrrad(0,0,0,HFB[1],q);euFahrrad(0,.8,0,HFB[3],q);R.kasten(6.2,9.8,2.2,1.6,-.3)}
  [[-3.8,5.4],[3.9,5.6]].forEach(p=>{const q=R.P(p[0],p[1]);hfLaterne(q[0],q[1])});
  {const c=R.P(0,-4);hfMoewe(c[0],c[1],8,11,1,.32)}
  [[-12.4,4.4],[12.2,6.4]].forEach((p,i)=>{const q=R.P(p[0],p[1]);baum(q[0],q[1],i?1:0,.95)});
  gsRand(R,14.2,36,(x,z)=>z<1&&Math.abs(x)<10.8)}

/* Buchstabe aus Balken auf dem Boden, lesbar für jemanden, der nach Norden (lokal -x) schaut; Striche [a1,b1,a2,b2] (a nach rechts, b nach oben) */
function gsZeichen(g,cx,cz,striche,col,y){striche.forEach(s=>{const p=[cx-s[1],cz-s[0]],q=[cx-s[3],cz-s[2]],L=Math.hypot(q[0]-p[0],q[1]-p[1]);const b=box(L+.22,.04,.22,col,(p[0]+q[0])/2,y,(p[1]+q[1])/2,g);b.rotation.y=Math.atan2(-(q[1]-p[1]),q[0]-p[0])})}
/* Sternbild-Stele: dunkelblaue Tafel auf zwei Pfosten, leuchtende Sterne mit Linien; st = [[x,y,Größe]], li = [[i,j]] */
function gsStele(par,x,z,ry,st,li){const g=grp(x,0,z,par);g.rotation.y=ry;[-.8,.8].forEach(px=>box(.16,3.1,.16,0x4a4e52,px,1.55,-.1,g,true));box(1.7,2.3,.12,0x1a2a4a,0,1.9,0,g,true);box(1.82,.12,.18,0xc8a040,0,3.1,0,g);
  st.forEach(s=>foLeucht(g,gSph,s[2]>1?0xfff6b0:0xf2f2ff,s[0]*1.3,1.9+s[1]*1.9,.08,.05*s[2]+.03));li.forEach(l=>{const a=st[l[0]],b=st[l[1]],ax=a[0]*1.3,ay=1.9+a[1]*1.9,bx=b[0]*1.3,by=1.9+b[1]*1.9,L=Math.hypot(bx-ax,by-ay);const m=box(L,.025,.02,0x8aa8d8,(ax+bx)/2,(ay+by)/2,.07,g);m.rotation.z=Math.atan2(by-ay,bx-ax)});box(1.4,.5,.6,HFF.kaiH,0,.25,0,g);return g}

/* ---------- Navigationsgarten: Kompassrose als Bodenmosaik (N zeigt wirklich nach Norden), Sextant, Sonnenuhr mit Polstab, Sternbilder an Stelen, Seekarte zum Laufen, Kompasshaus, Windsack ---------- */
function ortNavigationsgarten(){const R=rahmen('Navigationsgarten'),g=R.g,C=[0,-1.5];
  /* Norden liegt hier bei lokal -x, Osten bei -z, Süden bei +x, Westen bei +z (Eingang) */
  R.sch(0,0,13.2,0x86b85c,.04);R.sch(C[0],C[1],7.6,0xd8d0bc,.08);box(3.6,.05,7.4,0xd8d0bc,0,.065,9.7,g);R.sch(C[0],C[1],6.4,0x1f3a68,.11);R.sch(C[0],C[1],6,0xece6d8,.14);
  for(let i=0;i<64;i++){const a=i/64*6.283,l=i%4?.22:.42;R.i('box',C[0]+Math.cos(a)*6.2,.12,C[1]+Math.sin(a)*6.2,l,.02,.05,0xf2f0ea,-a)}
  /* 16 Strahlen: Haupt-, Neben- und Zwischenrichtungen; Nordstrahl rot */
  for(let k=0;k<16;k++){const b=k*Math.PI/8,d=[-Math.cos(b),-Math.sin(b)],L=k%4===0?5.7:k%2===0?4.1:2.9,w=k%4===0?1.15:k%2===0?.8:.55,col=k===0?0xc8342a:k%4===0?0x1f3a68:k%2===0?0xc8a040:0x6a9ac8;
    const pg=grp(C[0],k%4===0?.165:k%2===0?.16:.155,C[1],g);pg.rotation.y=Math.atan2(-d[1],d[0]);const sg=grp(L/2,0,0,pg);sg.scale.set(L/1.414,1,w/1.414);const b2=box(1,.03,1,col,0,0,0,sg);b2.rotation.y=Math.PI/4}
  R.sch(C[0],C[1],.75,0xc8a040,.19);R.sch(C[0],C[1],.35,0x8a6a2a,.2);
  /* Buchstaben N, O, S, W auf Steinplatten */
  [[-7.2,0,[[-.5,-.7,-.5,.7],[.5,-.7,.5,.7],[-.5,.7,.5,-.7]]],[0,-7.2,null],[7.2,0,[[.5,.7,-.5,.7],[-.5,.7,-.5,0],[-.5,0,.5,0],[.5,0,.5,-.7],[.5,-.7,-.5,-.7]]],[0,7.2,[[-.6,.7,-.3,-.7],[-.3,-.7,0,.3],[0,.3,.3,-.7],[.3,-.7,.6,.7]]]].forEach((p,i)=>{const x=C[0]+p[0],z=C[1]+p[1];box(1.9,.06,1.9,0x5a5e66,x,.11,z,g);
    if(p[2])gsZeichen(g,x,z,p[2],i?0xf2f0ea:0xe8483a,.15);else{const o=new THREE.Mesh(new THREE.TorusGeometry(.55,.11,5,16),mat(0xf2f0ea));o.rotation.x=Math.PI/2;o.scale.set(.8,1,1);o.position.set(x,.15,z);g.add(o)}});
  /* Sternbild-Stelen: Großer Wagen mit Zeigerlinie zum Polarstern, Kleiner Wagen, Kassiopeia, Orion */
  {const SB=[[[[.32,.1,2],[.36,-.2,2],[.06,-.28,1.6],[.02,0,1.4],[-.2,.06,2],[-.38,.14,2],[-.55,.02,2],[.24,.88,2.6]],[[0,1],[1,2],[2,3],[3,0],[3,4],[4,5],[5,6]]],
      [[[.3,.85,2.6],[.12,.55,1.4],[.0,.32,1.4],[-.1,.1,1.4],[-.35,.05,1.6],[-.4,-.2,1.6],[-.12,-.18,1.4]],[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,3]]],
      [[[-.55,.1,1.8],[-.28,-.15,1.8],[0,.06,2],[.26,-.2,1.8],[.55,.14,1.8]],[[0,1],[1,2],[2,3],[3,4]]],
      [[[-.3,.6,2.4],[.3,.55,1.8],[-.12,0,1.6],[0,.05,1.6],[.12,.1,1.6],[-.3,-.6,1.8],[.35,-.55,2.4]],[[0,2],[1,4],[2,3],[3,4],[2,5],[4,6],[0,1]]]];
    [[-6.2,-10.2],[-2.1,-11.6],[2.1,-11.6],[6.2,-10.2]].forEach((p,i)=>{const s=gsStele(g,p[0],p[1],Math.atan2(C[0]-p[0],C[1]-p[1]),SB[i][0],SB[i][1]);if(i===0){for(let j=1;j<4;j++){const f=j/4;foLeucht(s,gBox,0x8aa8d8,(.32+(.24-.32)*f)*1.3,1.9+(.1+(.88-.1)*f)*1.9,.07,.04,.08,.02)}}R.kasten(p[0],p[1],2,.6,Math.atan2(C[0]-p[0],C[1]-p[1]))})}
  /* Sextant (großes Modell): Rahmen mit Gradbogen, Fernrohr, Spiegel; der Zeigerarm schwenkt über den Bogen */
  {const q=grp(-8.4,0,6,g);q.rotation.y=.9;box(1.3,.9,1.3,0x8a8e92,0,.45,0,q,true);const s=grp(0,3.6,0,q),M=0xc8a040;deStab(s,[0,0,0],[-1.25,-2.16,0],.07,M);deStab(s,[0,0,0],[1.25,-2.16,0],.07,M);
    const bo=new THREE.Mesh(new THREE.TorusGeometry(2.5,.09,5,16,Math.PI/3),mat(M));bo.rotation.z=-2.094;s.add(bo);for(let i=0;i<9;i++){const a=-2.094+i*Math.PI/24;const t=box(.04,.18,.06,0x2a2a2e,Math.cos(a)*2.42,Math.sin(a)*2.42,.06,s);t.rotation.z=a+Math.PI/2}
    const ro=cyl(.12,1.2,0x2a2a2e,.75,-1,.15,s);ro.rotation.z=.52;box(.3,.4,.05,0xbfe0ea,-.85,-1.25,.08,s);box(.25,.6,.22,0x5e3c22,0,-1.2,-.25,s);
    const arm=grp(0,0,.1,s);box(.1,2.55,.06,0x2a2a2e,0,-1.27,0,arm);box(.36,.5,.06,0xbfe0ea,0,.05,.04,arm);box(.3,.12,.08,M,0,-2.5,0,arm);bewegt(arm,t=>{arm.rotation.z=Math.sin(t*.4)*.45});cyl(.18,.9,0x8a8e92,0,1.2,0,q);R.k(-8.4,6,1)}
  /* Sonnenuhr: Zifferblatt mit Stundenlinien, Polstab zeigt nach Norden, so steil wie die geografische Breite (etwa 53 Grad); der Schatten wandert langsam */
  {const q=grp(7.6,0,6.2,g);cyl(.45,1,0xc8c0b0,0,.5,0,q,true);cyl(1.4,.14,0xece6d8,0,1.07,0,q);const sp=Math.sin(53.5*Math.PI/180);
    for(let hh=-6;hh<=6;hh++){const a=Math.atan(sp*Math.tan(hh*Math.PI/12*.999));const an=Math.abs(hh)===6?Math.sign(hh)*Math.PI/2:a;const dx=-Math.cos(an),dz=-Math.sin(an);const b=box(hh%3?.5:.75,.02,hh%3?.04:.07,0x2a2a2e,dx*(1.35-(hh%3?.25:.37)),1.15,dz*(1.35-(hh%3?.25:.37)),q);b.rotation.y=Math.atan2(-dz,dx)}
    deStab(q,[.15,1.15,0],[-1.1,1.15+1.25*Math.tan(53.5*Math.PI/180),0],.05,0xc8a040);deStab(q,[-1.1,1.15,0],[-1.1,1.15+1.25*Math.tan(53.5*Math.PI/180),0],.04,0xc8a040);
    const sh=grp(.15,1.17,0,q);box(1.3,.015,.12,0x5a5a60,-.65,0,0,sh);bewegt(sh,t=>{sh.rotation.y=Math.sin(t*.06)*1.2});R.k(7.6,6.2,1.5)}
  /* Seekarte zum Laufen: Meer (helles Blau), Küste, Insel, Tiefenlinien, Tonnen, Kurslinie, kleiner Leuchtturm */
  {const q=grp(10.1,0,-2.2,g);box(4.4,.06,7,0x9cc8e0,0,.07,0,q);box(1.3,.065,7,0xe0d0a0,1.6,.075,0,q);box(.6,.07,7,0x8ab06a,2,.08,0,q);sph(.9,0xe0d0a0,-.6,.08,-1.6,q,1,.05,1.4);sph(.5,0x8ab06a,-.6,.09,-1.6,q,1,.05,1.3);
    for(let i=0;i<9;i++)box(.04,.01,.7,0xf6f6f2,-1.4+(i%3)*.5,.105,-3+i*.75,q).rotation.y=(i%2-.5)*.6;for(let i=0;i<8;i++)box(.1,.01,.4,0xc8342a,-1.2+i*.12,.105,3-i*.8,q).rotation.y=-.15;
    [[-1.6,1.8,1],[-.2,1.4,0],[-1.6,-.2,1],[.1,-.4,0]].forEach(p=>{if(p[2])cyl(.09,.3,0xc8342a,p[0],.25,p[1],q);else cone(.1,.34,0x2f8a4a,p[0],.27,p[1],q)});cyl(.12,.6,0xf2f0ea,1.2,.4,-2.6,q);cyl(.125,.18,0xc8342a,1.2,.45,-2.6,q);cyl(.14,.06,0x2a2e32,1.2,.72,-2.6,q);
    const k=grp(-1.4,.1,-3,q);for(let j=0;j<4;j++){const b=box(.7,.01,.12,j?0x2a4a7a:0xc8342a,.3*Math.cos(j*1.57),.005,.3*Math.sin(j*1.57),k);b.rotation.y=-j*1.57}
    [[0,1.3],[2.6,0]].forEach((p,i)=>{const L0=gsLaeufer(g,[[8.6,-5],[11,-4.6],[11.4,.6],[9,.8]].map(a=>[a[0]+(i?.3:0),a[1]+(i?.2:0)]),.6,p[0],i?3:7,{s:1},.1)})}
  /* Kompasshaus mit Kompensationskugeln (rot und grün), die Rose schwingt leicht */
  {const q=grp(-8.6,0,-5.4,g);cyl(.42,1.1,0x8a5a32,0,.55,0,q,true);cyl(.5,.12,0xc8a040,0,1.16,0,q);const r=grp(0,1.24,0,q);cyl(.42,.03,0xf6f6f2,0,0,0,r);box(.7,.04,.07,0xc8342a,-.18,.02,0,r);box(.36,.04,.07,0x2a2a2e,.18,.02,0,r);bewegt(r,t=>{r.rotation.y=Math.sin(t*.9)*.12});
    sph(.24,0xc8342a,-.75,1.1,0,q);sph(.24,0x2f8a4a,.75,1.1,0,q);box(1.7,.08,.12,0xc8a040,0,1.1,0,q);R.k(-8.6,-5.4,1)}
  /* Windsack am Mast zeigt, woher der Wind kommt */
  {cyl(.08,5.2,0xd8d8d0,-10.6,2.6,2.2,g,true);R.k(-10.6,2.2,.3);const w=grp(-10.6,5,2.2,g);for(let i=0;i<4;i++){const c=new THREE.Mesh(new THREE.CylinderGeometry(.34-i*.05,.29-i*.05,.42,8,1,true),gsDS(i%2?0xf6f6f2:0xf07a1e));c.rotation.z=Math.PI/2;c.position.x=.25+i*.42;w.add(c)}
    bewegt(w,t=>{w.rotation.y=.6+Math.sin(t*.3)*.5;w.rotation.z=-.15-Math.sin(t*.7)*.1})}
  /* Lehrerin erklärt, Kind in der Mitte zeigt nach Norden, Kind mit Handkompass, Kind am Sextant, Eltern und Kind an der Sonnenuhr, Kind am Kompasshaus */
  {const l=hfR(R,2.9,1.4,-2.37,9,{s:1.3,j:0x6a3a8a,rock:true});armSchwung(l,'al',1.6,.35,1.6,0);
    const k=hfR(R,C[0],C[1],-Math.PI/2,1,{s:1,ruck:HFB[3]});armSchwung(k,'ar',1.6,.06,1.2,0);
    const h=hfR(R,2.6,-4.6,-2.6,4,{s:1});h.ar.rotation.x=-.9;h.al.rotation.x=-.9;const hk=grp(0,-.86,.28,h.ar);cyl(.16,.05,0xc8a040,0,0,0,hk);const nd=box(.24,.03,.04,0xc8342a,0,.03,0,hk);bewegt(nd,t=>{nd.rotation.y=Math.sin(t*1.3)*.4});
    const s=hfR(R,-7.3,7.2,2.6,10,{s:1});s.ar.rotation.x=-2;s.al.rotation.x=-1.6;
    const e=hfR(R,6.2,7.8,2.2,12,{gast:1});armSchwung(e,'ar',1.2,.3,1.4,0);const k2=hfR(R,8.8,7.8,-2.6,5,{s:1});k2.ar.rotation.x=-1.4;
    const b=hfR(R,-7.7,-4.4,-2.3,6,{s:1});bewegt(b.kopf,t=>{b.kopf.rotation.x=.3+Math.sin(t*.8)*.1})}
  /* Bänke, Hecke als Rand, Bäume hinten */
  [[6.2,10.4,-.5],[-6.2,10.4,.5]].forEach((p,i)=>{const q=R.P(p[0],p[1]);hfBank(q[0],q[1],Math.PI+p[2]+R.ry);if(!i){hfMensch(p[0],p[1],Math.PI+p[2],19,{sitzt:1,y:.67,gast:1,s:1.3,hr:0xd8d8d0},g)}});
  [[10.8,-8.4],[-10.4,-8.8]].forEach((p,i)=>{const q=R.P(p[0],p[1]);baum(q[0],q[1],i?3:0,.95)});
  for(let i=0;i<34;i++){const a=i/34*6.283,x=Math.cos(a)*13.4,z=Math.sin(a)*13.4;if(z>3&&Math.abs(x)<4)continue;const q=R.P(x,z);if(i%2)hfBusch(q[0],q[1],.85);else gsBlume(R,x*.97,z*.97,i)}
  {const c=R.P(0,-2);hfMoewe(c[0],c[1],9,12,2,.3)}}

/* Überseekoffer (Truhe mit Beschlägen und Riemen), lokal in par */
function gsTruhe(par,x,y,z,ry,f,s){s=s||1;const g=grp(x,y,z,par);g.rotation.y=ry||0;box(1*s,.55*s,.6*s,f||0x6a4a2a,0,.28*s,0,g,true);box(1.04*s,.12*s,.64*s,0x3a2a1e,0,.5*s,0,g);[-.32,.32].forEach(q=>box(.08*s,.57*s,.62*s,0xc8a040,q*s,.28*s,0,g));return g}
/* Bank im Gebäude (lokal in par), Sitzfläche bei .62, Rückenlehne hinten (-z) */
function gsBankI(par,x,z,ry,l){const g=grp(x,0,z,par);g.rotation.y=ry||0;box(l,.08,.6,0x8a5a32,0,.62,0,g,true);box(l,.55,.07,0x8a5a32,0,.95,-.3,g);[-l/2+.2,l/2-.2].forEach(q=>box(.08,.62,.55,0x3a2a1e,q,.31,0,g));return g}

/* ---------- Auswandererhaus: Backsteingebäude mit drei Rundbogenöffnungen und Uhrtürmchen, Wartesaal zum Hineinsehen: Familien mit Koffern und Truhen auf Bänken, Fahrkartenschalter, Bild eines Dampfers; draußen Gepäckwagen, Abschied am Fenster ---------- */
function ortAuswandererhaus(){const R=rahmen('Auswandererhaus'),g=R.g,Z=HFF.ziegel,ZD=HFF.ziegelD;
  R.sch(0,1,12,0xbcb4a6,.04);gsPflaster(R,0,4,10.6,[0xa8a298,0xbcb6ac,0x9a948a],1,(x,z)=>z<-.8);
  const h=grp(0,0,-5.4,g);
  /* Wände, Sockel, Gesims, Lisenen und Fenster an der Rückseite und den Seiten */
  box(16,6.4,.5,Z,0,3.2,-3.75,h,true);[-1,1].forEach(s=>box(.5,6.4,8,Z,s*7.75,3.2,0,h,true));box(16.3,.6,.7,HFF.kaiD,0,.3,-3.75,h);[-1,1].forEach(s=>box(.7,.6,8.3,HFF.kaiD,s*7.75,.3,-.1,h));box(16.4,.3,8.4,ZD,0,6.3,-.1,h);
  const hz=grp(0,0,-4.02,h);hz.rotation.y=Math.PI;[-5.5,-2,2,5.5].forEach(x=>deFenster(hz,x,3.6,0,1.1,2,0xeae2d0,HFF.glas));[-7.4,-3.7,0,3.7,7.4].forEach(x=>box(.4,6.2,.14,ZD,x,3.1,-4.06,h));
  {const sd=grp(-8.02,0,0,h);sd.rotation.y=-Math.PI/2;[-2,2].forEach(x=>deFenster(sd,x,3.6,0,1.1,2,0xeae2d0,HFF.glas))}
  {const sd=grp(8.02,0,0,h);sd.rotation.y=Math.PI/2;deFenster(sd,1.5,2.6,0,2.2,2.4,0xeae2d0,HFF.glas);deFenster(sd,-2.4,3.6,0,1.1,2,0xeae2d0,HFF.glas);box(2.6,.14,.4,HFF.kaiH,1.5,1.3,.15,sd)}
  /* Vorderseite: Pfeiler, drei Öffnungen mit halbrunden Oberlichtern und Bogen */
  [[-7.5,1],[-2.5,1],[2.5,1],[7.5,1]].forEach(p=>{box(p[1],6.4,.6,Z,p[0],3.2,3.75,h,true);box(p[1]+.1,.3,.7,HFF.kaiH,p[0],.75,3.75,h)});
  [-5,0,5].forEach(x=>{box(4,2.5,.5,Z,x,5.15,3.75,h);box(4.2,.2,.62,HFF.kaiH,x,3.9,3.75,h);const o=new THREE.Mesh(new THREE.CylinderGeometry(1.7,1.7,.06,14,1,false,Math.PI/2,Math.PI),mat(HFF.glas));o.rotation.x=Math.PI/2;o.position.set(x,4,4.02);h.add(o);
    for(let i=0;i<3;i++){const b=box(.06,1.7,.05,0xeae2d0,x+Math.cos(.785+i*.785)*.85,4+Math.sin(.785+i*.785)*.85,4.06,h);b.rotation.z=-1.571+.785+i*.785}const a=new THREE.Mesh(new THREE.TorusGeometry(1.85,.2,5,14,Math.PI),mat(HFF.ziegelH));a.position.set(x,4,4.05);h.add(a)});
  /* Dach mit Uhrtürmchen */
  deDach(h,0,6.4,-.1,16.2,8.4,3.1,0x8a3a2a,Z);{const t=grp(0,8.6,.6,h);box(1.8,2.2,1.8,0xeae2d0,0,1.1,0,t,true);gsUhr(t,0,1.3,.93,.62);const hk=grp(0,0,-.93,t);hk.rotation.y=Math.PI;gsUhr(hk,0,1.3,0,.62);const p=mesh(GS_PYR,HFF.kupfer,0,3.1,0,1.5,1.8,1.5,t,true);p.rotation.y=.785;cyl(.04,1,0x22262a,0,4.3,0,t);sph(.14,HFF.gelb,0,4.85,0,t)}
  R.kasten(0,-9.15,16.3,.6,0);[-1,1].forEach(s=>R.kasten(s*7.8,-5.4,.7,8.3,0));[-7.5,-2.5,2.5,7.5].forEach(x=>R.kasten(x,-1.65,1.1,.7,0));
  /* Wartesaal: Fliesenboden, Bänke mit Familien, Truhen, Bündel, Lampen */
  box(15.4,.1,7.4,0xd8c8a8,0,.09,0,h);for(let i=0;i<8;i++)for(let j=0;j<4;j++)if((i+j)%2)R.i('box',-6.6+i*1.9,.15,-5.4-3+j*1.9,1.85,.02,1.85,0x9a7a5a);
  [-4,4].forEach(x=>gsLampe(h,x,6.4,0,1.6));
  gsBankI(h,1.8,-2.2,0,4.6);gsBankI(h,1.8,.6,0,4.6);R.kasten(1.8,-7.6,4.8,.9,0);R.kasten(1.8,-4.8,4.8,.9,0);
  [[0,-2.1,0,14,{gast:1,rock:true,hut:'kopftuch',hutf:0x8a3a4a}],[1.1,-2.1,0,5,{s:1}],[2.3,-2.1,0,10,{s:1.3,gast:1,hr:0xd8d8d0,hut:'kopftuch',hutf:0x4a4a6a,rock:true}],[3.6,-2.1,0,3,{gast:1,hut:'hut',hutf:0x3a3a3a}],[.2,.7,0,16,{gast:1}],[1.3,.7,0,1,{s:1}],[3.3,.7,0,22,{s:1.3,gast:1}]].forEach((p,i)=>{const m=hfMensch(p[0],p[1],p[2],p[3],Object.assign({sitzt:1,y:.67},p[4]),h);
    if(i===1){const t=grp(0,-.85,.25,m.al);sph(.16,0x8a5a32,0,0,0,t);sph(.09,0x8a5a32,0,.2,0,t);m.al.rotation.x=-1}if(i===5)armSchwung(m,'ar',1.4,.5,3,0);if(i===2)bewegt(m.kopf,t=>{m.kopf.rotation.y=Math.sin(t*.5)*.4});if(i===3)m.ar.rotation.x=-1.3});
  gsTruhe(h,4.9,.14,-2.1,.1,0x6a4a2a);gsTruhe(h,4.7,.14,.8,-.2,0x2a4a6a);gsTruhe(h,-.9,.14,-1.4,1.6,0x7a3a2a,.8);sph(.4,0xc8b080,5,.39,-1.2,h,1,.7,.8);R.k(4.9,-5.4-2.1,.6);R.k(4.7,-5.4+.8,.6);R.k(-.9,-5.4-1.4,.5);
  /* Fahrkartenschalter mit Gitter, Schalterbeamtin; Vater kauft die Fahrkarten */
  {const q=grp(-6.2,.14,-.8,h);box(1,1.1,3.4,0x6a4a2a,0,.55,0,q,true);box(1.1,.08,3.5,0x4a3220,0,1.12,0,q);for(let i=0;i<9;i++)cyl(.02,1.2,0xc8a040,.35,1.75,-1.6+i*.4,q);box(.06,.08,3.4,0xc8a040,.35,2.35,0,q);box(.06,1.4,3.4,0x6a4a2a,.35,3.05,0,q);
    const b=hfMensch(-.9,0,Math.PI/2,18,{s:1.3,j:0x2a3a5a,muetze:0x2a3a5a,y:0},q);armSchwung(b,'ar',1.3,.3,1.6,0);const v=hfMensch(1.2,-.3,-Math.PI/2,13,{gast:1,koffer:3,y:0},q);v.al.rotation.x=-1.2;R.kasten(-6.2,-6.2,1.4,3.6,0);R.k(-5,-6.5,.6)}
  /* an der Rückwand innen: Bild eines Dampfers, Wanduhr, Landkarte ohne Schrift */
  {const s=grp(-2.4,3.6,-3.47,h);box(3.4,2,.06,0x5e3c22,0,0,0,s);box(3.1,1.7,.08,0xbfe0ea,0,0,0,s);box(3.1,.6,.09,0x3a6a9a,0,-.55,0,s);box(2,.35,.1,0x1e2226,0,-.2,0,s);box(1.2,.3,.1,0xf2f0ea,0,.1,0,s);[-.25,.25].forEach(x=>{box(.18,.5,.1,0xc8342a,x,.4,0,s);box(.19,.12,.11,0x1e2226,x,.6,0,s)});
    gsUhr(h,2.2,4.3,-3.46,.55);const k=grp(5.2,3.3,-3.47,h);box(2.6,1.7,.06,0x5e3c22,0,0,0,k);box(2.4,1.5,.08,0x9cc8e0,0,0,0,k);[[-.7,.2,.6,.6],[.1,-.2,.5,.8],[.8,.3,.4,.5]].forEach(p=>box(p[2],p[3],.09,0xd8c890,p[0],p[1],0,k))}
  /* Abschied am Fenster: Mädchen winkt von innen, Großeltern winken von draußen */
  {const m=hfMensch(7,-1.5,Math.PI/2,7,{s:1,y:.14},h);armSchwung(m,'ar',2.8,.4,3.4,0);[[9.6,-1,-Math.PI/2,15,{gast:1,hr:0xd8d8d0,rock:true,hut:'kopftuch',hutf:0x6a8a4a}],[9.8,-2.4,-Math.PI/2,19,{gast:1,hr:0xd8d8d0,hut:'hut'}]].forEach((p,i)=>{const o=hfMensch(p[0],p[1],p[2],p[3],p[4],h);R.k(p[0],p[1]-5.4,.6);armSchwung(o,i?'al':'ar',2.7,.35,2.6+i*.7,i)})}
  /* draußen: Familie wartet mit Koffern vor der Tür, Gepäckträger schiebt den Gepäckwagen, Bank, Laternen, Kistenstapel */
  [[-5,.6,Math.PI,2,{gast:1,koffer:1}],[-6.2,1.2,Math.PI-.3,11,{s:1,ruck:HFB[4]}],[-4,1.4,Math.PI+.3,21,{gast:1,koffer:5,rock:true}]].forEach((p,i)=>{const m=hfR(R,p[0],p[1],p[2],p[3],p[4]);if(i===1)armSchwung(m,'al',2.4,.3,2.6,0)});
  {const L0=gsLaeufer(g,[[-7,4.4],[6,4.4],[6.4,5.6],[-7.4,5.6]],.8,0,20,{s:1.3,muetze:HFF.marine,j:0x2a3a5a},0);L0.m.ar.rotation.x=-1.2;L0.m.al.rotation.x=-1.2;
    const c=grp(1.5,0,0,L0.w);box(1.5,.12,1,0x6a4a2a,0,.55,0,c);[-1,1].forEach(s=>{const r=new THREE.Mesh(new THREE.TorusGeometry(.4,.06,5,12),mat(0x2a2a2e));r.position.set(.2,.42,s*.55);c.add(r)});deStab(c,[-.75,.6,0],[-1.15,1.05,0],.04,0x2a2a2e);gsTruhe(c,0,.62,0,0,0x7a3a2a,.8);gsTruhe(c,0,1.06,0,.2,0x3a5a3a,.6);box(.4,.5,.3,EU_KOFFER[2],.5,.86,.25,c)}
  {const q=R.P(6.4,2);hfBank(q[0],q[1],R.ry);hfMensch(6,2,0,23,{sitzt:1,y:.67,gast:1,s:1.3,hr:0xd8d8d0},g);hfMensch(6.9,2,0,17,{sitzt:1,y:.67,gast:1,s:1.3,rock:true},g)}
  {[[9.4,1.8,0],[9.9,2.9,.4]].forEach(p=>gsTruhe(g,p[0],0,p[1],p[2],0x5e3c22));sack(10.8,2,0xc8b080,.8,g);R.k(9.7,2.3,1.1)}
  [[-3.8,7.2],[3.8,7.2]].forEach(p=>{const q=R.P(p[0],p[1]);hfLaterne(q[0],q[1])});
  [[-10.4,3.6],[10.6,5.6]].forEach((p,i)=>{const q=R.P(p[0],p[1]);baum(q[0],q[1],i,.9)});
  {const c=R.P(0,-4);hfMoewe(c[0],c[1],7,12,3,.35)}
  gsRand(R,12.4,32,(x,z)=>z<-.6&&Math.abs(x)<9)}

/* Strandkorb (Weidengeflecht, gestreifte Haube), Sitz zeigt nach +z, Sitzhöhe .55 */
function gsStrandkorb(par,x,z,ry,col){const g=grp(x,0,z,par);g.rotation.y=ry||0;const W=0xd8c090;box(1.4,.5,.9,W,0,.25,0,g,true);box(1.4,1.5,.16,W,0,1.25,-.38,g,true);[-1,1].forEach(s=>{box(.14,1.1,.9,W,s*.63,1.05,0,g);box(.16,.08,.7,dk(W,.8),s*.63,.9,.1,g)});box(1.2,.1,.8,col,0,.52,.03,g);for(let i=0;i<6;i++){box(1.42,.04,.18,dk(W,.72),0,.55+i*.25,-.38,g);[-1,1].forEach(s=>box(.16,.04,.92,dk(W,.72),s*.63,.62+i*.17,0,g))}for(let i=0;i<5;i++)box(.04,.48,.92,dk(W,.75),-.56+i*.28,.25,.0,g).position.z=.02;
  const h=new THREE.Mesh(new THREE.CylinderGeometry(.7,.7,1.4,10,1,true,0,Math.PI),gsDS(W));h.rotation.z=Math.PI/2;h.position.set(0,1.95,-.3);g.add(h);for(let i=0;i<4;i++)box(1.36,1.3,.03,i%2?0xf6f6f2:col,0,1.25,-.29+.001*i,g).scale.x=1-i*.22;
  box(1.44,.06,.06,dk(W,.7),0,2.62,-.3,g);return g}
/* Containerschiff (Frachter), zeigt nach +x: Rumpf, gestapelte Container, Brückenhaus achtern mit Lichtern (Backbord rot -z, Steuerbord grün +z), Schornstein, Masten */
function gsFrachter(par){const g=grp(0,0,0,par),L=36,B=6,H=2.6;hfRumpf(g,L,B,H,0x2a4a6a,HFF.rot);box(L*.78+.02,.3,B+.04,0xf6f6f2,-L*.11,H-.2,0,g);
  const F=[HFF.rot,0x2a7ab8,0xe8a02a,0x3a8a4a,0xc8342a,0xf2f0ea,0x8a4a8a,0x2a4a6a];let k=0;for(let i=0;i<3;i++)for(let r=0;r<2;r++)for(let st=0;st<(i===2&&r?2:3);st++){hfContainer(g,-8+i*6.2,H+st*2.6,(r-.5)*2.55,F[(k++*5+i)%8],0,false)}
  const b=grp(-13.6,H,0,g);box(4,6.4,5.4,HFF.weiss,0,3.2,0,b,true);for(let j=0;j<4;j++)box(4.04,.5,5.44,HFF.glas,0,1.4+j*1.5,0,b);box(2.4,1.2,7.6,HFF.weiss,.6,6.9,0,b);box(.1,.7,7.4,HFF.glas,1.82,7,0,b);box(2.8,.14,7.8,0xd8d8d0,.6,7.56,0,b);
  foLeucht(b,gBox,0xff2a2a,.6,7.1,-3.85,.4,.35,.1);foLeucht(b,gBox,0x2ad84a,.6,7.1,3.85,.4,.35,.1);cyl(.07,2.6,0xd8d8d0,.2,8.9,0,b);foLeucht(b,gSph,0xfffff0,.2,10.25,0,.16);
  box(1.6,2.4,1.8,0x2a2e32,-2,7.6,0,b);box(1.62,.6,1.82,HFF.rot,-2,8.2,0,b);cyl(.06,4,0xd8d8d0,L/2-L*.22+1.2,H+2,0,g);foLeucht(g,gSph,0xfffff0,L/2-L*.22+1.2,H+4.1,0,.15);
  box(L*.6,.12,.12,HFF.weiss,-2,H+.5,B/2-.05,g);box(L*.6,.12,.12,HFF.weiss,-2,H+.5,-B/2+.05,g);for(let i=0;i<5;i++)box(.18,.5,.18,0x2a2e32,-14.6+i*.1,H+.25,0,g);
  for(let j=0;j<6;j++)[-1,1].forEach(s=>box(.06,.32,.05,HFF.weiss,L/2-L*.22-1.4,.4+j*.36,s*(B/2+.02),g));return g}

/* ---------- Elbstrand zum Schiffegucken: Sandstrand am Strom, Strandkörbe, Sandburg, Treibholz mit Möwe, kleines Leuchtfeuer, Familie mit Fernglas winkt den Schiffen, Ball, Drachen; ein Containerschiff fährt vorbei ---------- */
function ortElbstrand(){const R=rahmen('Elbstrand zum Schiffegucken'),g=R.g;
  /* Sand: Streifen vom Ufer bis an den Rand, am Wasser dunkler nasser Sand; nichts über das Wasser */
  const UF={};for(let lx=-12;lx<=12;lx++){let s0=null;for(let lz=-4;lz<=5;lz+=.25){const q=R.P(lx,lz);if(!imSee(q[0],q[1],.35)){s0=lz;break}}if(s0===null)continue;UF[lx]=s0;const e=Math.min(9.6,Math.sqrt(Math.max(0,150-lx*lx))-.6);if(e<=s0+.4)continue;
    R.i('box',lx,.06,(s0+e)/2,1.04,.05,e-s0,0xe8d6a0);R.i('box',lx,.075,s0+.45,1.04,.04,.9,0xc8b080);if(lx%3===0)R.i('sphT',lx+.3,.08,s0+2.2+(lx%2),.5,.05,.25,0xd8c690,lx)}
  const uf=lx=>{const a=Math.round(lx);return UF[a]==null?0:UF[a]};
  /* Holzsteg über den Sand vom Weg her */
  box(2.2,.1,7.4,0xa8885a,0,.14,8.4,g);for(let i=0;i<10;i++)R.i('box',0,.2,5+i*.74,2.2,.02,.05,0x7a5a3a);
  /* Strandkörbe mit Leuten, zum Wasser gedreht */
  [[-10,5.4,0xc8342a,1],[-6.8,7,0x2a6ab8,0],[9.2,6.6,0x2f8a4a,1]].forEach((p,i)=>{gsStrandkorb(g,p[0],p[1],Math.PI+(p[0]<0?.25:-.25),p[2]);R.k(p[0],p[1],1);if(p[3]){const m=hfMensch(0,.15,0,[19,14][i?1:0],{sitzt:1,y:.55,gast:1,s:1.3,hr:0xd8d8d0},grp(p[0],0,p[1],g));m.g.parent.rotation.y=Math.PI+(p[0]<0?.25:-.25);if(i===0)armSchwung(m,'ar',1.4,.3,1.3,0)}});
  /* Sandburg mit Türmen, Graben und Fähnchen; zwei Kinder bauen, Eimer und Schaufel */
  {const c=[-3.2,uf(-3)+2.4],q=grp(c[0],.08,c[1],g);cyl(1.3,.5,0xd8c080,0,.25,0,q);cyl(.95,.5,0xd8c080,0,.75,0,q);[[-1,0],[1,0],[0,-1],[0,1]].forEach(p=>{cyl(.3,1,0xd8c080,p[0]*1,.5,p[1]*1,q);cone(.32,.4,0xd8c080,p[0],1.2,p[1],q)});cyl(.4,.9,0xd8c080,0,1.4,0,q);cone(.45,.5,0xd8c080,0,2.1,0,q);
    const r=new THREE.Mesh(new THREE.TorusGeometry(1.8,.18,4,18),mat(0x7aa8c8));r.rotation.x=Math.PI/2;r.position.y=.02;r.scale.z=.3;q.add(r);gsWimpel(q,0,2.6,0,HFF.rot,.7);cyl(.02,.8,0x3a2a1e,0,2.6,0,q);
    const a=hfMensch(c[0]-2.2,c[1]+.6,1.9,2,{s:1},g);const b=hfMensch(c[0]+1.6,c[1]+1.7,-2.6,8,{s:1,ruck:0},g);[a,b].forEach((m,i)=>{armSchwung(m,'ar',1.1,.5,3.2,i*1.4);armSchwung(m,'al',.8,.3,2.6,i)});R.k(c[0],c[1],2);R.k(c[0]-2.2,c[1]+.6,.5);R.k(c[0]+1.6,c[1]+1.7,.5);
    const e=grp(c[0]+2.6,0,c[1]-.4,g);cyl(.24,.42,HFF.gelb,0,.3,0,e);cyl(.2,.03,0xf2d84a,0,.5,0,e);const sc=grp(c[0]-2.4,.12,c[1]-.8,g);sc.rotation.y=.6;box(.06,.04,.7,HFF.rot,0,0,0,sc);box(.3,.04,.3,HFF.rot,0,0,.45,sc)}
  /* Treibholz am Spülsaum mit Möwe */
  {const q=grp(4,.12,uf(4)+.9,g);q.rotation.y=.35;const s=cyl(.24,3.2,0xb8a88a,0,.15,0,q);s.rotation.z=Math.PI/2;cyl(.12,1,0xb8a88a,.8,.4,.35,q).rotation.x=.9;hfMoeweSitzt(q,-.6,.32,0,.6);R.kasten(4,uf(4)+.9,3.2,.6,.35)}
  /* kleines Leuchtfeuer (rot-weiß) am Strand, das Licht dreht sich */
  {const c=[10.4,uf(10)+1.6],q=grp(c[0],0,c[1],g);cyl(.9,.5,0x8a8e92,0,.25,0,q,true);for(let i=0;i<5;i++)cyl(.62-i*.04,1,i%2?0xf6f6f2:0xc8342a,0,1+i,0,q,true);cyl(.66,.12,0x2a2e32,0,5.55,0,q);glas(.9,.9,.9,0,6.05,0,q);
    const l=grp(0,6.05,0,q);sph(.26,0xfff2b0,0,0,0,l);[0,Math.PI].forEach(a=>{const s=foLeucht(l,gBox,0xfff6c8,Math.cos(a)*.36,0,Math.sin(a)*.36,.1,.32,.32);s.rotation.y=-a});bewegt(l,t=>{l.rotation.y=t*.9});cone(.62,.6,0xc8342a,0,6.8,0,q);sph(.1,0x2a2e32,0,7.15,0,q);R.k(c[0],c[1],1)}
  /* Familie schaut den Schiffen nach: Vater mit Fernglas, Kind winkt, Mutter zeigt */
  {const v=hfR(R,1.6,uf(2)+1.6,Math.PI,13,{gast:1,fernglas:1});const k=hfR(R,3,uf(3)+1.3,Math.PI+.2,5,{s:1});armSchwung(k,'ar',2.8,.4,3.6,0);const mu=hfR(R,-.4,uf(0)+2,Math.PI-.3,16,{gast:1,rock:true});armSchwung(mu,'al',2,.2,1.2,1)}
  /* zwei Kinder werfen sich einen Wasserball zu */
  {const A=[-9.6,uf(-10)+2.4],Bp=[-6.2,uf(-6)+1.4];const a=hfR(R,A[0],A[1],Math.atan2(Bp[0]-A[0],Bp[1]-A[1]),4,{s:1}),b=hfR(R,Bp[0],Bp[1],Math.atan2(A[0]-Bp[0],A[1]-Bp[1]),10,{s:1});
    [a,b].forEach(m=>{m.ar.rotation.x=-2.4;m.al.rotation.x=-2.4});const ball=grp(0,0,0,g);sph(.32,0xf6f6f2,0,0,0,ball);[HFF.rot,0x2a6ab8,HFF.gelb].forEach((c,i)=>{const s=sph(.325,c,0,0,0,ball,.35,1,1);s.rotation.y=i*1.05});ball.userData.fahrt=1;
    bewegt(ball,t=>{const f=(Math.sin(t*1.1)+1)/2;ball.position.set(A[0]+(Bp[0]-A[0])*f,1.6+Math.sin(f*Math.PI)*2.4,A[1]+(Bp[1]-A[1])*f);ball.rotation.x=t*3})}
  /* Kind lässt einen Drachen steigen (über dem Wasser) */
  {const k=hfR(R,6.4,uf(6)+3,Math.PI-.3,7,{s:1});k.ar.rotation.x=-2;const pv=grp(6.4,1.4,uf(6)+3,g),dz=-13,dy=9.5,L=Math.hypot(dz,dy);pv.rotation.y=-.3;const ln=box(.02,.02,L,0xf6f6f2,0,dy/2,dz/2,pv);ln.rotation.x=Math.atan2(-dy,dz);
    const d=grp(0,dy,dz,pv);const dr=box(1.3,1.7,.04,0xe8483a,0,0,0,d);dr.rotation.z=.785;dr.scale.set(.75,.75,1);box(.04,1.7,.06,0x3a2a1e,0,0,.03,d);box(1.1,.04,.06,0x3a2a1e,0,.2,.03,d);for(let i=0;i<4;i++)box(.18,.1,.04,[HFF.gelb,0x2a6ab8][i%2],Math.sin(i)*.1,-.9-i*.35,0,d);
    d.userData.fahrt=1;bewegt(pv,t=>{pv.rotation.y=-.3+Math.sin(t*.4)*.18;pv.rotation.x=Math.sin(t*.6)*.05;d.rotation.z=Math.sin(t*1.7)*.25})}
  /* Windschutz mit Picknickdecke, Liegestuhl, Strandhafer an den Dünen */
  {const q=grp(4.6,0,7.2,g);for(let i=0;i<4;i++)cyl(.04,1.3,0x8a6a44,-1.8+i*1.2,.65,0,q);for(let i=0;i<3;i++)box(1.2,1.1,.03,i%2?0xf6f6f2:0x2a6ab8,-1.2+i*1.2,.7,0,q);box(2.4,.03,1.6,0xe8605a,0,.1,1.1,q);korb(-.6,1.1,0xe8605a,q);R.kasten(4.6,7.2,3.8,.3,0)}
  {const q=grp(7.4,0,3.4,g);q.rotation.y=Math.PI-.2;deStab(q,[-.4,0,-.5],[-.4,1.1,.3],.04,0x8a6a44);deStab(q,[.4,0,-.5],[.4,1.1,.3],.04,0x8a6a44);deStab(q,[-.4,0,.6],[-.4,.5,.1],.04,0x8a6a44);deStab(q,[.4,0,.6],[.4,.5,.1],.04,0x8a6a44);const st=box(.76,1.4,.03,0x2f8a4a,0,.62,-.05,q);st.rotation.x=-.85;
    const m=hfMensch(0,0,0,22,{sitzt:1,y:.42,gast:1},q);m.g.rotation.x=-.25;R.k(7.4,3.4,.8)}
  for(let i=0;i<26;i++){const a=Math.PI*.08+i/26*Math.PI*.84,rr=10.6+(i%3)*.5,x=Math.cos(a)*rr*(i%2?1:-1),z=Math.sin(a)*rr;if(Math.abs(x)<2)continue;for(let j=0;j<3;j++)hfGras(R.P(x+j*.3,z+j*.2)[0],R.P(x+j*.3,z+j*.2)[1],.7+j*.15)}
  [[-11.4,2.8],[11.6,3.4]].forEach(p=>{if(p[1]>uf(p[0])+1){const q=R.P(p[0],p[1]);hfBusch(q[0],q[1],.7)}});
  {const c=R.P(0,-6);hfMoewe(c[0],c[1],10,9,4,.34);hfMoewe(c[0]+6,c[1]-4,7,11,1,.3)}
  /* Containerschiff fährt den Strom auf und ab (Rechtsfahrgebot), wendet weit oben im Wendebecken */
  {const M=BAECHE[0][1],cx=z=>{for(let i=0;i<M.length-1;i++){const a=M[i],b=M[i+1];if(z<=a[1]&&z>=b[1]){const f=(z-a[1])/(b[1]-a[1]);return a[0]+(b[0]-a[0])*f}}return M[M.length-1][0]};
    const Z0=-292,Z1=-118,W=10,pts=[];for(let z=Z0;z>=Z1;z-=6)pts.push([cx(z)+W,z]);for(let i=1;i<12;i++){const a=Math.PI*i/12;pts.push([cx(Z1)+W*Math.cos(a),Z1-W*Math.sin(a)])}for(let z=Z1;z<=Z0;z+=6)pts.push([cx(z)-W,z]);for(let i=1;i<12;i++){const a=Math.PI*i/12;pts.push([cx(Z0)-W*Math.cos(a),Z0+W*Math.sin(a)])}
    /* Das Containerschiff fährt seit dem Zusammenbau auf der gemeinsamen Strom-Runde der Welt (hfStromRunde), damit sich die Schiffe nicht treffen */
    if(0){const f=gsFrachter(scene);vmVerschm(f);gsFahrt(f,pts,1.9,170);const p0=pts[0];f.position.set(p0[0],0,p0[1])}}}

/* ---------- Schatzkarten-Spielplatz: Piratenspiel ohne Waffen: Spielschiff mit Ausguck, Steuerrad, Rutsche und Kletternetz, Sandkasten mit offener Schatzkiste, Schatzkarte, Fernrohr, Papagei, Schaukel ---------- */
function ortSchatzkarten(){const R=rahmen('Schatzkarten-Spielplatz'),g=R.g;
  R.sch(0,0,13,0xb8865a,.04);for(let i=0;i<70;i++){const a=i*2.4,r=1.5+(i*37%110)/10;R.i('box',Math.cos(a)*r,.07,Math.sin(a)*r,.3,.02,.12,0x8a5a32,a)}box(3.6,.05,6,0xc8c0b0,0,.07,9.8,g);
  /* Zaun mit Lücke am Eingang */
  {const n=52,P=[];for(let i=0;i<=n;i++){const a=i/n*6.283;P.push([Math.cos(a)*12.6,Math.sin(a)*12.6])}for(let i=0;i<n;i++){const a=P[i],b=P[i+1],mx=(a[0]+b[0])/2,mz=(a[1]+b[1])/2;if(mz>8&&Math.abs(mx)<3.4)continue;const L=Math.hypot(b[0]-a[0],b[1]-a[1]),ry=Math.atan2(-(b[1]-a[1]),b[0]-a[0]);
    R.i('cyl',a[0],.5,a[1],.07,1,.07,0x8a5a32);R.i('box',mx,.75,mz,L,.08,.06,0xc8342a,ry);R.i('box',mx,.4,mz,L,.08,.06,0xf6f6f2,ry);R.linie(a[0],a[1],b[0],b[1])}}
  /* Spielschiff (zeigt nach +x), Deck auf 1,4 */
  {const q=grp(-.8,0,-4.5,g),H=1.4,Hf=0x9a5a32;box(8,H,3.6,Hf,-1.5,H/2,0,q,true);mesh(GS_KEIL,Hf,2.5,0,0,2.2,H,3.6,q);box(8.04,.28,3.64,HFF.rot,-1.5,H-.5,0,q);mesh(GS_KEIL,HFF.rot,2.5,H-.64,0,2.22,.28,3.64,q);box(9.6,.08,3.4,0xc8a070,-.7,H+.04,0,q);
    [-1,1].forEach(s=>{for(let i=0;i<9;i++)box(.08,.6,.08,0xf6f6f2,-5.3+i*.95,H+.3,s*1.72,q);box(8.4,.08,.1,0xf6f6f2,-1.3,H+.6,s*1.72,q)});box(1.6,.8,3.6,Hf,-4.7,H+.4,0,q,true);box(1.7,.06,3.7,0xc8a070,-4.7,H+.82,0,q);
    for(let i=0;i<3;i++){const b=new THREE.Mesh(new THREE.TorusGeometry(.28,.07,5,12),mat(0x2a2e32));b.position.set(-3+i*1.8,H*.45,1.82);q.add(b);cyl(.24,.04,0x8ab8d8,-3+i*1.8,H*.45,1.82,q).rotation.x=1.57}
    cyl(.14,7.4,0x8a6a44,-.6,H+3.7,0,q,true);const kn=grp(-.6,H+5.6,0,q);cyl(.8,.5,0x8a5a32,0,0,0,kn);cyl(.82,.05,HFF.rot,0,.25,0,kn);box(.1,.1,3.2,0x5e3c22,-.5,H+5.05,0,q);
    const se=grp(-.5,H+3.6,0,q);const sb=box(.04,2.8,3,0xf6f0e0,.06,0,0,se);box(.05,.5,3,0xc8342a,.07,.6,0,se);bewegt(se,t=>{se.scale.x=1+Math.sin(t*1.3)*.6;sb.position.x=.06+Math.sin(t*1.3)*.08});
    const a=hfMensch(0,-.35,1.57,3,{s:1},kn);a.ar.rotation.x=-1.6;const fr=cyl(.06,.7,0xc8a040,.2,1.05,.32,a.g);fr.rotation.z=1.4;bewegt(kn,t=>{kn.rotation.y=Math.sin(t*.35)*.9});
    const sr=grp(-4.2,H+.8,0,q);cyl(.06,.9,0x5e3c22,0,.45,0,sr);const w=grp(0,1,0,sr);w.rotation.y=Math.PI/2;const wr=new THREE.Mesh(new THREE.TorusGeometry(.42,.05,5,12),mat(0x8a5a32));w.add(wr);for(let i=0;i<4;i++){const b=box(1.1,.05,.05,0x8a5a32,0,0,0,w);b.rotation.z=i*.785}bewegt(w,t=>{w.rotation.z=Math.sin(t*.7)*1.6});
    const k=hfMensch(-5,0,1.57,11,{s:1,y:H+.82},q);k.ar.rotation.x=-1.2;k.al.rotation.x=-1.2;
    /* Rutsche nach -z, Kind rutscht immer wieder */
    const ru=grp(0,0,-1.8,q);const bh=box(1,.08,3.6,0xf2c02a,0,.75,-1.6,ru);bh.rotation.x=-.36;[-1,1].forEach(s=>{const r=box(.08,.3,3.6,0xe8a020,s*.5,.9,-1.6,ru);r.rotation.x=-.36});
    const rk=grp(0,0,0,ru);hfMensch(0,0,Math.PI,6,{sitzt:1,y:0,s:1},rk);rk.userData.fahrt=1;bewegt(rk,t=>{const f=(t*.35)%1,u=f<.7?f/.7:1;rk.position.set(0,1.55-u*1.35,-.1-u*3.3-(f<.7?0:(f-.7)*2))});
    /* Kletternetz an der +z-Seite */
    for(let i=0;i<7;i++){const x=-4+i*.8;deStab(q,[x,H,1.8],[x,0,3.2],.03,0xd8c8a0)}for(let j=1;j<4;j++){const f=j/4;box(4.9,.05,.05,0xd8c8a0,-1.6,H*(1-f),1.8+1.4*f,q)}
    R.kasten(-2.3,-4.5,11.2,3.8,0);R.kasten(-.8,-8.4,1.2,4,0);R.kasten(-2.4,-1.8,5,1.4,0)}
  /* Sandkasten mit offener Schatzkiste (Goldmünzen, bunte Steine), zwei Kinder graben */
  {const c=[6.2,-3.6];R.sch(c[0],c[1],3,0xe8d6a0,.08);for(let i=0;i<16;i++){const a=i/16*6.283;R.i('box',c[0]+Math.cos(a)*3.05,.2,c[1]+Math.sin(a)*3.05,1.2,.3,.28,0x8a5a32,-a+Math.PI/2)}
    const q=grp(c[0]+.4,.08,c[1]-.6,g);q.rotation.y=-.5;box(1.4,.7,.9,0x7a4a2a,0,.35,0,q,true);[-.5,.5].forEach(x=>box(.1,.72,.94,0xc8a040,x,.36,0,q));const d=grp(0,.7,-.45,q);d.rotation.x=-1.9;box(1.42,.1,.92,0x7a4a2a,0,0,.46,d);
    for(let i=0;i<14;i++)sph(.12,i%5?0xf2c02a:[0xe8304a,0x2a8ae8,0x2fb85a][i%3],-.5+(i%5)*.25,.72+(i%3)*.06,-.25+Math.floor(i/5)*.22,q,1,.4,1);for(let i=0;i<5;i++)cyl(.1,.03,0xf2c02a,.9+i*.12,.02,.3-i*.15,q);R.k(c[0]+.4,c[1]-.6,1)
    const a=hfMensch(c[0]-1.4,c[1]+.6,1.9,1,{s:1,y:.08},g),b=hfMensch(c[0]+1.6,c[1]+1.2,-2.4,9,{s:1,y:.08},g);armSchwung(a,'ar',1,.6,3.4,0);b.ar.rotation.x=-2.6;const mz=sph(.13,0xf2c02a,0,-.86,.1,b.ar,1,.4,1);armSchwung(b,'al',2.2,.4,2,1);R.k(c[0]-1.4,c[1]+.6,.5);R.k(c[0]+1.6,c[1]+1.2,.5)}
  /* Schatzkarte auf einer Tafel (Insel, Weg aus roten Punkten, Kreuz beim Schatz) */
  {const q=grp(-9.4,0,-2.6,g);q.rotation.y=1.3;[-.9,.9].forEach(x=>cyl(.08,2.2,0x5e3c22,x,1.1,0,q));box(2.2,1.6,.08,0x5e3c22,0,1.7,0,q);box(2,1.4,.1,0xe8d8a8,0,1.7,0,q);sph(.5,0x8ab06a,0,1.7,.06,q,1.4,1,.05);sph(.38,0x5a9a4a,-.3,1.8,.07,q,1,1,.05);
    for(let i=0;i<7;i++)box(.07,.07,.06,0xc8342a,-.75+i*.18,1.15+Math.sin(i*.9)*.15,.08,q);[.785,-.785].forEach(a=>{const b=box(.34,.06,.06,0xc8342a,.55,1.95,.08,q);b.rotation.z=a});const k=grp(.75,1.15,.08,q);for(let j=0;j<4;j++){const b=box(.36,.03,.02,j?0x3a2a1e:0xc8342a,0,0,0,k);b.position.set(Math.cos(j*1.57)*.12,Math.sin(j*1.57)*.12,0);b.rotation.z=j*1.57}R.kasten(-9.4,-2.6,2.2,.4,1.3)}
  /* Fernrohr auf einem Pfosten, dreht sich langsam */
  {const q=grp(-8.6,0,3.2,g);cyl(.12,1.2,0x5e3c22,0,.6,0,q,true);const f=grp(0,1.3,0,q);const t1=cyl(.12,1,0xc8a040,0,0,0,f);t1.rotation.z=1.4;cyl(.16,.3,0x2a2e32,.48,.06,0,f).rotation.z=1.4;bewegt(f,t=>{f.rotation.y=Math.sin(t*.25)*1.1});R.k(-8.6,3.2,.4)}
  /* großer bunter Papagei auf dem Pfahl, nickt und schaut sich um */
  {const q=grp(8.8,0,4,g);cyl(.16,2.2,0x8a6a44,0,1.1,0,q,true);box(.9,.1,.16,0x8a6a44,0,2.2,0,q);const p=grp(0,2.25,0,q);sph(.38,0x2fb85a,0,.5,0,p,1,1.3,.9);sph(.28,0xe8304a,0,1.05,.05,p);cone(.1,.24,0xf2c02a,0,1.0,.32,p).rotation.x=1.9;[-.12,.12].forEach(x=>{sph(.07,0xf6f6f2,x,1.12,.2,p);sph(.035,0x1a1a1e,x,1.12,.26,p)});
    [-1,1].forEach(s=>{const w=sph(.24,0x2a6ab8,s*.32,.5,-.05,p,.4,1.1,.8);w.rotation.z=s*.2});const sw=grp(0,.2,-.3,p);[0xe8304a,0xf2c02a,0x2a6ab8].forEach((c,i)=>{const b=box(.1,.8,.06,c,(i-1)*.1,-.3,0,sw);b.rotation.x=.3});
    bewegt(p,t=>{p.rotation.y=Math.sin(t*.5)*.8;p.position.y=2.25+Math.abs(Math.sin(t*1.8))*.08;p.rotation.x=Math.max(0,Math.sin(t*1.8))*.2});R.k(8.8,4,.5)}
  /* Schaukel: Kind schwingt */
  {const q=grp(6.6,0,8.4,g);q.rotation.y=.3;[-1.4,1.4].forEach(x=>{deStab(q,[x,0,-.9],[x,2.8,0],.08,0x2a6ab8);deStab(q,[x,0,.9],[x,2.8,0],.08,0x2a6ab8)});cyl(.07,3,0x2a6ab8,0,2.8,0,q).rotation.z=1.57;
    const s=grp(0,2.8,0,q);[-.3,.3].forEach(x=>box(.03,2.2,.03,0x5a5e66,x,-1.1,0,s));box(.8,.06,.35,0x2a2e32,0,-2.2,0,s);const k=hfMensch(0,-2.55,0,12,{sitzt:1,y:0,s:1},s);k.ar.rotation.x=-2.9;k.al.rotation.x=-2.9;s.userData.fahrt=1;bewegt(s,t=>{s.rotation.x=Math.sin(t*1.7)*.55});R.kasten(6.6,8.4,3.4,2.6,.3)}
  /* Bank mit Eltern, Laterne, Bäume, Büsche außen */
  {const ry=1.3,q=R.P(-9.2,7.2);hfBank(q[0],q[1],ry+R.ry);const c=Math.cos(ry)*.45,sn=Math.sin(ry)*.45;const a=hfMensch(-9.2+c,7.2-sn,ry,17,{sitzt:1,y:.67,gast:1},g);armSchwung(a,'ar',1.8,.35,2.2,0);hfMensch(-9.2-c,7.2+sn,ry,21,{sitzt:1,y:.67,gast:1,rock:true},g)}
  {const q=R.P(-4.2,10.4);hfLaterne(q[0],q[1])}
  [[10.6,-7.6],[-10.4,-8.2],[11.4,1.2]].forEach((p,i)=>{const q=R.P(p[0],p[1]);baum(q[0],q[1],i%2,.9)});
  gsRand(R,14.2,32);{const c=R.P(0,-2);hfMoewe(c[0],c[1],8,13,5,.3)}}

/* ---------- Zwischen den Orten im Gebiet: Lindengruppen, Sitzecken, alter Anker, Blumenboote, ein Fischkutter an Land ---------- */
function gsZwischen(){let ns=20261216;const nr=()=>{ns=(ns*16807)%2147483647;return(ns-1)/2147483646};const L=[];
  const frei=(x,z,r)=>gebAn(x,z)==='GS'&&z<GRENZE.z1-7&&z>GRENZE.z0+7&&x>GRENZE.x0+6&&x<GRENZE.x1-6&&wegAbstand(x,z)>r+1.4&&!imSee(x,z,r+3)&&EXTRAZONEN.every(e=>Math.hypot(e.x-x,e.z-z)>e.r+r+2)&&!vorOrt(x,z,1)&&L.every(p=>Math.hypot(p[0]-x,p[1]-z)>p[2]+r+3)&&!colliders.some(c=>Math.hypot(c.x-x,c.z-z)<c.r+r)&&!sperrKaesten.some(k=>Math.hypot(k.x-x,k.z-z)<Math.hypot(k.hb,k.ht)+r);
  const setze=(r,n,fn)=>{let k=0,t=0;while(k<n&&t++<3000){const x=GRENZE.x0+nr()*(GRENZE.x1-GRENZE.x0),z=GRENZE.z0+nr()*(GRENZE.z1-GRENZE.z0);if(!frei(x,z,r))continue;L.push([x,z,r]);fn(x,z,zumWeg(x,z),k);k++}};
  /* alter Fischkutter an Land auf Pallhölzern (Blickfang) */
  setze(6,1,(x,z,ry)=>{const g=grp(x,0,z);g.rotation.y=ry+Math.PI/2;[-2.4,0,2.4].forEach(p=>box(.5,.9,2.4,0x5e3c22,p,.45,0,g,true));const b=grp(0,.9,0,g);hfRumpf(b,8,2.8,1.4,0x2a6a8a,0xb8342a);box(2,1.6,2,HFF.weiss,-1.6,2.2,0,b);box(2.04,.5,2.04,HFF.glas,-1.6,2.5,0,b);box(2.3,.12,2.3,0x2a6a8a,-1.6,3.06,0,b);
    cyl(.08,4.5,0xd8d8d0,.8,3.6,0,b);deStab(b,[.8,5.4,0],[3.4,1.5,0],.03,0x3a3a3a);deStab(b,[.8,5,0],[-3.6,1.5,0],.03,0x3a3a3a);const ri=new THREE.Mesh(new THREE.TorusGeometry(.5,.12,5,12),mat(0xf26a2a));ri.position.set(-1.6,2.2,1.04);b.add(ri);hfMoeweSitzt(b,-1.6,3.12,0,.4);vmVerschm(g);sperrKasten(x,z,8.4,3,ry+Math.PI/2);for(let i=0;i<8;i++){const a=i/8*6.283;hfGras(x+Math.cos(a)*5.4,z+Math.sin(a)*3.4,.9)}});
  /* Lindengruppen mit Büschen und Blumen */
  setze(5,9,(x,z,ry,k)=>{for(let i=0;i<3;i++){const a=i*2.1+k,q=2.4+(i%2)*.8;baum(x+Math.cos(a)*q,z+Math.sin(a)*q,(i+k)%3===2?1:0,.85+((i+k)%3)*.12)}for(let i=0;i<4;i++){const a=i*1.57+.8+k;hfBusch(x+Math.cos(a)*4.2,z+Math.sin(a)*4.2,.75)}for(let i=0;i<6;i++){const a=i*1.05+k*.3;blumeI(x+Math.cos(a)*1.2,z+Math.sin(a)*1.2,i)}});
  /* Blumenboote: altes Ruderboot voller Blumen */
  setze(3.2,4,(x,z,ry,k)=>{const b=gsBoot(scene,x,0,z,4.2,[0xf2f0ea,0x2a6a8a,0xc8342a,0x3a8a4a][k%4],HFF.gelb);b.rotation.y=ry+.6;const f=[0xe8605a,0xf2c02a,0xf6f6f2,0xb06ae0,0xf47ab0];for(let i=0;i<14;i++){const px=-2.3+(i%7)*.4,pz=(Math.floor(i/7)-.5)*.5;sph(.3,0x3f8a3a,px,.8,pz,b);sph(.22,f[(i+k)%5],px+.05,1.08,pz,b);if(i%2)cyl(.03,.5,0x3f8a3a,px,1.2,pz*.6,b),sph(.17,f[(i+k+2)%5],px,1.5,pz*.6,b)}sperrKasten(x,z,4.4,1.5,ry+.6)});
  /* Sitzecken: zwei Bänke, Laterne mit Möwe, Leute, Blumenkübel */
  setze(4,4,(x,z,ry,k)=>{const c=Math.cos(ry),s=Math.sin(ry),P=(a,b)=>[x+a*c+b*s,z-a*s+b*c];scheibe(x,z,3.4,0xc4beb2,.09);[[-1.6,0,ry+1.57],[1.6,0,ry-1.57]].forEach((p,i)=>{const q=P(p[0],p[1]);hfBank(q[0],q[1],p[2]);const m=hfMensch(q[0],q[1],p[2],50+k*2+i,{sitzt:1,y:.67,gast:1,s:i?1.3:1},scene);if(i)armSchwung(m,'ar',1.6,.3,1.5,k)});
    const l=P(0,-2.4);hfLaterne(l[0],l[1]);hfMoeweSitzt(scene,l[0]-.7,4.25,l[1],ry);const kb=P(0,2.6);kuebel(kb[0],kb[1])});
  /* alter Anker mit Kette auf Steinsockel */
  setze(3,3,(x,z,ry,k)=>{const g=grp(x,0,z);g.rotation.y=ry;box(2.2,.5,1.4,HFF.kaiH,0,.25,0,g,true);gsAnker(g,0,.5,0,0,3.2);for(let i=0;i<9;i++){const r=new THREE.Mesh(new THREE.TorusGeometry(.14,.05,4,8),mat(0x2a2e32));r.position.set(1.3+i*.24,.08,.4+Math.sin(i)*.2);r.rotation.x=i%2?1.57:0;r.rotation.y=i%2?0:1.57;g.add(r)}kreis(x,z,1.4)});
  window.__gsZw=L.length}

function etappeGS(){[ortMuseumsschiff,ortKogge,ortHafenmuseum,ortNavigationsgarten,ortAuswandererhaus,ortElbstrand,ortSchatzkarten].forEach(f=>{try{f()}catch(e){console.error('Fehler in '+f.name+':',e)}});try{gsZwischen()}catch(e){console.error('Fehler in gsZwischen:',e)}}
/* ---------- Teil lb.js ---------- */
/* ==================== Gebiet Landungsbrücken (5 Orte, Kürzel lb) ==================== */
/* Lokale Koordinaten je Ort: +z zeigt zum Stichweg (Eingang). Schiffe zeigen nach +x (Bug vorn). */
/* Vierseitige Pyramide für Kupferhauben */
const LB_PYR=new THREE.ConeGeometry(1,1,4);
/* Gangways am Strom (Welt): {x,z,h}; an diesen Stellen bekommt die Kaikante eine Lücke */
const LB_GANG=[];
/* Kai-Rahmen am Strom: Ufer liegt bei v = 0 (v < 0 Wasser), u läuft am Ufer entlang; th = Drehung gegen den Ort, v0 = Lage des Ufers bei lx = 0 */
function lbKai(R,th,v0){const g=grp(0,0,v0,R.g);g.rotation.y=th;const c=Math.cos(th),s=Math.sin(th),Q=(u,v)=>[u*c+v*s,-u*s+v*c+v0];
  return {g,Q,th,
    k:(u,v,r)=>{const q=Q(u,v);R.k(q[0],q[1],r)},
    kasten:(u,v,w,d,rot)=>{const q=Q(u,v);R.kasten(q[0],q[1],w,d,(rot||0)+th)},
    linie:(a,b,c2,d,r)=>{const p=Q(a,b),q=Q(c2,d);R.linie(p[0],p[1],q[0],q[1],r)},
    i:(k,u,y,v,sx,sy,sz,col,ry)=>{const q=Q(u,v);R.i(k,q[0],y,q[1],sx,sy,sz,col,(ry||0)+th)},
    W:(u,v)=>{const q=Q(u,v);return R.P(q[0],q[1])}}}
/* Die Hindernislinien des Stroms liegen in der Strommitte (Halbmesser 32) und reichen bis an die Kaikante. Für Pontons werden sie am Ort ersetzt:
   schmale Linie in der Strommitte (17) und eine dünne Kaikante (32) mit Lücken an den Gangways. Das offene Wasser dazwischen sperrt die Engine (Farbe WASSER). */
function lbStromFrei(){const Z0=88,Z1=192,neu=[];sperrLinien.forEach(l=>{const mx=(l.x1+l.x2)/2,mz=(l.z1+l.z2)/2;if(!(l.r>30&&mx>150&&mz>Z0&&mz<Z1)){neu.push(l);return}
  neu.push({x1:l.x1,z1:l.z1,x2:l.x2,z2:l.z2,r:17});const dx=l.x2-l.x1,dz=l.z2-l.z1,L=Math.hypot(dx,dz)||1;let nx=-dz/L,nz=dx/L;if(nx>0){nx=-nx;nz=-nz}const o=l.r-.15,ax=l.x1+nx*o,az=l.z1+nz*o,bx=l.x2+nx*o,bz=l.z2+nz*o,n=Math.max(1,Math.ceil(L/.4));let a=null;
  for(let i=0;i<=n;i++){const u0=i/n,um=(i+.5)/n,px=ax+(bx-ax)*um,pz=az+(bz-az)*um,frei=i<n&&!LB_GANG.some(g=>Math.hypot(px-g.x,pz-g.z)<g.h);
    if(frei&&a===null)a=u0;if((!frei||i===n)&&a!==null){if(u0>a)neu.push({x1:ax+(bx-ax)*a,z1:az+(bz-az)*a,x2:ax+(bx-ax)*u0,z2:az+(bz-az)*u0,r:.15});a=null}}});
  sperrLinien.length=0;neu.forEach(l=>sperrLinien.push(l))}
/* Schiff g fährt auf der Runde pts (Welt) und hält am Punkt di für D Sekunden; schaukelt dabei sanft */
function lbFahrt(g,pts,v,di,D,ph){const B=bahn(pts);let Ld=0;for(let i=0;i<di;i++)Ld+=Math.hypot(pts[i+1][0]-pts[i][0],pts[i+1][1]-pts[i][1]);const T=B.L/v+D,tA=Ld/v;g.userData.keep=1;g.userData.fahrt=1;g.rotation.order='YXZ';
  ph=ph-tA+1;bewegt(g,t=>{const s=((t+ph)%T+T)%T;let u=s<tA?s*v:(s<tA+D?Ld:(s-D)*v);const e=u-Ld,E=8,a=Math.abs(e);if(a<E)u=Ld+Math.sign(e)*(2*a*a/E-a*a*a/(E*E));const p=B.at(u),q=B.at(u+1.5);
    g.position.set(p[0],Math.sin(t*1.3+ph)*.05,p[1]);g.rotation.y=Math.atan2(-(q[1]-p[1]),q[0]-p[0]);g.rotation.x=Math.sin(t*.9+ph)*.025;g.rotation.z=Math.sin(t*.7+ph)*.018});return g}
/* Rettungsring (orange-weiß), stehend in der Ebene x-y */
function lbRing(par,x,y,z,ry,s){const g=grp(x,y,z,par);g.rotation.y=ry||0;s=s||1;const r=new THREE.Mesh(LB_RING,mat(0xf26a2a));r.scale.setScalar(s);g.add(r);for(let i=0;i<4;i++){const b=box(.2*s,.36*s,.4*s,0xf6f6f2,Math.cos(i*1.571+.785)*.55*s,Math.sin(i*1.571+.785)*.55*s,0,g);b.rotation.z=i*1.571+.785}return g}
const LB_RING=new THREE.TorusGeometry(.55,.16,6,14);
/* Hafenfähre (grün-weiß), zeigt nach +x: Fahrgastraum mit Fensterband, Oberdeck mit Reling, Steuerhaus mit Positionslichtern (Backbord rot links, Steuerbord grün rechts), Topplicht, Schornstein */
function lbFaehre(par){const g=grp(0,0,0,par),L=14,B=4.2,H=1.15,G=0x2f7a4a;hfRumpf(g,L,B,H,G,HFF.rot);box(L*.78,.26,B+.16,0x1a1a1e,-L*.11,.85,0,g);
  box(8.2,1.9,B-.4,HFF.weiss,-1.6,H+.95,0,g,true);box(8,.72,B-.36,HFF.glas,-1.6,H+1.2,0,g);for(let i=0;i<5;i++)box(.12,.74,B-.34,HFF.weiss,-5.2+i*1.8,H+1.2,0,g);
  box(8.6,.12,B-.2,0xd8d8d0,-1.6,H+1.96,0,g);[-1,1].forEach(s=>{box(8.4,.07,.07,HFF.weiss,-1.6,H+2.95,s*(B/2-.2),g);for(let i=0;i<6;i++)box(.06,.95,.06,HFF.weiss,-5.6+i*1.6,H+2.45,s*(B/2-.2),g)});box(.07,.07,B-.4,HFF.weiss,-5.8,H+2.95,0,g);
  const sh=grp(2.3,H+2.02,0,g);box(2.2,1.5,2.8,HFF.weiss,0,.75,0,sh,true);box(2.24,.62,2.84,HFF.glas,0,.98,0,sh);box(2.7,.12,3.3,G,0,1.56,0,sh);
  foLeucht(sh,gBox,0xff2a2a,.4,1.25,-1.47,.3,.26,.1);foLeucht(sh,gBox,0x2ad84a,.4,1.25,1.47,.3,.26,.1);cyl(.05,1.9,0xd8d8d0,-.2,2.55,0,sh);foLeucht(sh,gSph,0xfffff0,-.2,3.55,0,.13);
  cyl(.34,1.4,HFF.weiss,-4.9,H+2.6,0,g);cyl(.36,.32,G,-4.9,H+3.25,0,g);[-1,1].forEach(s=>{lbRing(g,-3.4,H+1.3,s*(B/2-.12),0,.55);lbRing(g,.8,H+1.3,s*(B/2-.12),0,.55)});
  /* Fahrgäste: oben an der Reling, eine Matrosin am Bug mit Leine */
  const leute=[];[[-5,-1.2,0,2,{gast:1}],[-3.6,1.1,0,5,{gast:1,s:1}],[-1.8,-1.1,Math.PI,8,{gast:1}],[-.2,1.2,0,3,{gast:1,ruck:HFB[1]}]].forEach(p=>{const o=Object.assign({y:H+2.02},p[4]);leute.push(hfMensch(p[0],p[1],p[2],p[3],o,g))});
  armSchwung(leute[1],'ar',2.6,.45,5,0);armSchwung(leute[3],'al',2.5,.4,4.4,1);
  const m=hfMensch(4.6,.6,Math.PI/2,6,{y:H,matrose:1,j:0x1f3a68},g);m.ar.rotation.x=-.9;m.al.rotation.x=-.7;{const t=new THREE.Mesh(new THREE.TorusGeometry(.3,.07,5,10),mat(0xd8c898));t.rotation.x=1.57;t.position.set(4.6,H+.1,-.9);g.add(t)}
  return g}
/* Uhr am Turm (Zifferblatt mit Strichen, Zeiger drehen langsam); Ebene x-y, zeigt nach +z */
function lbUhr(par,x,y,z,r){const g=grp(x,y,z,par);const d=cyl(r,.12,0xf6f2e2,0,0,0,g);d.rotation.x=1.57;const k=new THREE.Mesh(new THREE.TorusGeometry(r,.09,5,18),mat(0x22262a));g.add(k);
  for(let i=0;i<12;i++){const a=i/12*6.283,b=box(i%3?.06:.12,i%3?.16:.26,.04,0x22262a,Math.sin(a)*r*.82,Math.cos(a)*r*.82,.08,g);b.rotation.z=-a}
  const h=grp(0,0,.1,g),m=grp(0,0,.13,g);box(.1,r*.5,.03,0x22262a,0,r*.25,0,h);box(.07,r*.78,.03,0x22262a,0,r*.39,0,m);sph(.08,0x22262a,0,0,.16,g);h.rotation.z=-2.1;
  bewegt(m,t=>{m.rotation.z=-t*.05});bewegt(h,t=>{h.rotation.z=-2.1-t*.05/12+Math.sin(t*.01)*.001});return g}
/* Backsteinturm mit Uhr an allen vier Seiten und grüner Kupferhaube */
function lbTurm(par,x,z,ry){const g=grp(x,0,z,par);g.rotation.y=ry||0;const W=4.4,Hh=12.4;box(W+.5,1,W+.5,HFF.kaiH,0,.5,0,g,true);box(W,Hh,W,HFF.ziegel,0,Hh/2,0,g,true);[4.2,8.2].forEach(y=>box(W+.16,.24,W+.16,HFF.ziegelD,0,y,0,g));box(W+.5,.4,W+.5,HFF.ziegelD,0,Hh+.2,0,g);
  [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>box(.5,Hh,.5,HFF.ziegelH,p[0]*(W/2-.1),Hh/2,p[1]*(W/2-.1),g));
  for(let k=0;k<4;k++){const s=grp(0,0,0,g);s.rotation.y=k*1.5708;deFenster(s,0,6.1,W/2+.02,.9,1.7,0xeae2d0,HFF.glas);if(k===0){box(1.7,2.9,.16,HFF.gruenD,0,1.45,W/2+.04,s);const b=cyl(.85,.16,HFF.gruenD,0,2.9,W/2+.04,s);b.rotation.x=1.57;box(2.3,.3,.3,HFF.kaiH,0,3.55,W/2+.1,s)}else deFenster(s,0,2.6,W/2+.02,.8,1.4,0xeae2d0,HFF.glas);
    box(2.6,2.6,.12,HFF.ziegelD,0,10.3,W/2+.03,s);lbUhr(s,0,10.3,W/2+.12,1.05)}
  const hb=grp(0,Hh+.4,0,g),d=mesh(LB_PYR,HFF.kupfer,0,2.4,0,3.5,4.8,3.5,hb,true);d.rotation.y=.785;box(1.2,.8,1.2,HFF.kupferD,0,4.6,0,hb);cyl(.5,1.3,HFF.kupfer,0,5.5,0,hb);const sp=cone(.55,1.4,HFF.kupferD,0,6.8,0,hb);cyl(.04,1.2,0x22262a,0,7.9,0,hb);sph(.2,HFF.gelb,0,8.6,0,hb);
  for(let k=0;k<4;k++){const s=grp(0,0,0,hb);s.rotation.y=k*1.5708;const ga=grp(0,1.2,1.8,s);box(.9,.9,.5,HFF.kupfer,0,0,0,ga);box(.6,.6,.04,HFF.glas,0,0,.26,ga)}
  return g}

/* ---------- Landungsbrücken mit Hafenfähren: Kai mit Backsteinturm (Uhr, Kupferhaube), Fahrkartenhäuschen, Gangway zum Ponton mit Wartehäuschen, Hafenfähre legt an und ab ---------- */
function ortLandungsbruecken(){const R=rahmen('Landungsbrücken mit Hafenfähren'),g=R.g,K=lbKai(R,.09,-2.2),kg=K.g;
  /* Platz aus Kopfsteinpflaster, nur an Land */
  R.sch(0,7.4,8.4,0xb4aea4,.09);R.sch(-10.4,4.6,4.4,0xa8a298,.14);for(let ri=1;ri<=7;ri++){const rr=ri*1.08,n=Math.round(rr*6.283/1.05);for(let j=0;j<n;j++){const a=j/n*6.283+ri*.3,x=Math.cos(a)*rr,z=7.4+Math.sin(a)*rr;if(z<-.6)continue;R.i('box',x,.1,z,.78,.04,.5,[0xa8a298,0xbcb6ac,0x9a948a,0xc4bcae][(j+ri)%4],-a)}}
  for(let u=-15;u<=13;u+=.9){if(Math.abs(u-.4)<2.2)continue;K.i('box',u,.1,2.3,.75,.05,.35,0xd8d2c4)}
  /* Kaikante: Poller, Kettenpfosten mit Ketten (Lücke an der Gangway) */
  [-13.6,-7.6,6.8,12.4].forEach((u,i)=>{const q=K.Q(u,.6);hfPoller(q[0],q[1],g);R.k(q[0],q[1],.45);if(i!==2)hfMoeweSitzt(g,q[0],.86,q[1],1.2+i)});
  for(let u=-14.6;u<=12.6;u+=1.5){if(Math.abs(u-.4)<2.4)continue;K.i('cyl',u,.55,1.55,.08,1.1,.08,0x22262a);K.i('sph',u,1.12,1.55,.11,.11,.11,0x22262a);if(u+1.5<=12.6&&Math.abs(u+1.5-.4)>=2.4)K.i('box',u+.75,.86,1.55,1.45,.04,.04,0x4a4e52)}
  /* Backsteinturm mit Uhr und grüner Haube */
  lbTurm(g,-10.4,4.6,.15);R.kasten(-10.4,4.6,5,5,.15);
  [[-6.6,3.6],[-7.2,8.2]].forEach(p=>{const q=R.P(p[0],p[1]);kuebel(q[0],q[1])});
  /* Fahrkartenhäuschen: Backsteinsockel, grüne Holzwand, Schalterfenster, Kupferdach; Verkäuferin drinnen */
  {const q=grp(10.2,0,5.2,g);q.rotation.y=-1.5708-.15;box(3.6,1,2.8,HFF.ziegel,0,.5,0,q,true);box(3.6,1.9,.12,0x2f6a4a,0,1.95,-1.34,q,true);[-1,1].forEach(s=>{box(.12,1.9,2.8,0x2f6a4a,s*1.74,1.95,0,q,true);box(.6,1.9,.12,0x2f6a4a,s*1.5,1.95,1.34,q)});box(3.6,.5,.12,0x2f6a4a,0,2.65,1.34,q);box(3.4,.06,2.6,0xd8d2c4,0,1.02,0,q);box(2.6,.12,.5,HFF.holz,0,1.08,1.6,q);box(3.8,.14,3,0xeae2d0,0,2.96,0,q);
    deDach(q,0,3.02,0,3.6,2.8,1.3,HFF.kupfer,0x2f6a4a);[-1,1].forEach(s=>box(.9,.9,.1,HFF.glas,s*1.1,2,-1.42,q));box(.5,.7,.1,0xf2ead2,-1.5,2,1.43,q);box(.4,.3,.3,0x8a8e92,.6,1.2,.9,q);[-1,1].forEach(s=>{box(.1,.8,1.2,HFF.glas,s*1.8,2.1,-.2,q);box(.12,.1,1.3,0xeae2d0,s*1.8,2.55,-.2,q)});
    const v=hfMensch(0,.2,0,9,{s:1.3,j:0x2f6a4a},q);v.ar.rotation.x=-1.1;R.kasten(10.2,5.2,3.8,3,-1.5708-.15)}
  /* Gäste stehen am Schalter an (mit Koffern) */
  {const a=hfR(R,7.4,5.6,1.45,2,{gast:1,koffer:1});const b=hfR(R,6.2,7.2,1.2,7,{gast:1,koffer:3});hfR(R,6.6,8.6,1.1,13,{gast:1,s:1,ruck:HFB[3]});armSchwung(a,'al',1.4,.2,1.6,0)}
  /* Bank am Kai mit Großvater und Enkelin, Laternen */
  {const q=R.P(-4.6,2.6);hfBank(q[0],q[1],Math.PI+R.ry+.1);hfMensch(-4.6+.5,2.6,Math.PI+.1,10,{sitzt:1,y:.67,s:1.3,hr:0xd8d8d0,j:0x6a5a48},g);const k=hfMensch(-4.6-.6,2.6,Math.PI+.1,5,{sitzt:1,y:.67,s:1},g);armSchwung(k,'ar',2.2,.3,3,0)}
  [[-3.8,10.4],[4.4,.9],[-12.6,.2]].forEach(p=>{const q=R.P(p[0],p[1]);hfLaterne(q[0],q[1])});
  /* Kinder an der Kaikante zeigen auf die Fähre, Vater mit Kinderwagen */
  {const k1=hfR(R,4.2,2.4,Math.PI+.25,1,{s:1,ruck:HFB[0]});armSchwung(k1,'ar',2.35,.18,2.4,0);const k2=hfR(R,5.6,2.9,Math.PI-.2,4,{s:1});armSchwung(k2,'al',2.6,.35,4,1);const v=hfR(R,6.4,1.6,Math.PI-.4,3,{gast:1,fernglas:1})}
  /* Gangway (grün, mit Bögen) vom Kai zum Ponton */
  {const a=grp(.4,.31,-.55,kg);a.rotation.x=.098;box(3.5,.14,4.7,0x6a6e72,0,0,0,a,true);for(let i=0;i<8;i++)box(3.3,.03,.12,0x8a8e92,0,.08,-2.1+i*.6,a);
    [-1,1].forEach(s=>{for(let i=0;i<5;i++)box(.07,1.05,.07,HFF.gruenD,s*1.7,.55,-2.2+i*1.1,a);box(.09,.09,4.7,HFF.gruenD,s*1.7,1.08,0,a);box(.05,.05,4.7,HFF.gruenD,s*1.7,.6,0,a)});
    [-1.5,1.5].forEach(z=>{const b=new THREE.Mesh(new THREE.TorusGeometry(1.75,.1,5,12,Math.PI),mat(HFF.gruen));b.position.set(0,1.6,z);a.add(b)})}
  K.linie(-1.35,1.6,-1.35,-2.75,.15);K.linie(2.15,1.6,2.15,-2.75,.15);{const w=K.W(.4,0);LB_GANG.push({x:w[0],z:w[1],h:1.75})}
  /* Ponton: Schwimmkörper, Holzdeck, Reling, Fender, Poller; Wartehäuschen mit Bank */
  {box(22,.5,5.8,0x3a3e44,0,.27,-5.5,kg,true);box(22.04,.12,5.84,0xf2f0ea,0,.46,-5.5,kg);box(21.8,.06,5.6,0xb8a888,0,.55,-5.5,kg);for(let i=0;i<22;i++)box(.06,.02,5.5,0x9a8a6a,-10.5+i,.585,-5.5,kg);
    for(let u=-10.8;u<=10.81;u+=1.2){K.i('cyl',u,1.07,-8.22,.05,1,.05,0xf2f0ea);K.i('cyl',u,.32,-8.48,.3,.34,.3,0x1a1a1e)}box(21.7,.07,.07,0xf2f0ea,0,1.6,-8.22,kg);box(21.7,.05,.05,0xf2f0ea,0,1.1,-8.22,kg);
    [-1,1].forEach(s=>{for(let v=-2.9;v>=-8.2;v-=1.05)K.i('cyl',s*10.85,1.07,v,.05,1,.05,0xf2f0ea);box(.07,.07,5.4,0xf2f0ea,s*10.85,1.6,-5.55,kg)});
    [[-10.8,-1.35],[2.15,10.8]].forEach(p=>{const m=(p[0]+p[1])/2,w=p[1]-p[0];box(w,.07,.07,0xf2f0ea,m,1.6,-2.78,kg);for(let u=p[0]+.4;u<p[1];u+=1.3)K.i('cyl',u,1.07,-2.78,.05,1,.05,0xf2f0ea)});
    K.linie(-11,-8.25,11,-8.25,.15);K.linie(-10.85,-2.75,-10.85,-8.25,.15);K.linie(10.85,-2.75,10.85,-8.25,.15);K.linie(-10.85,-2.78,-1.35,-2.78,.15);K.linie(2.15,-2.78,10.85,-2.78,.15);
    [-6,3.6,8.6].forEach((u,i)=>{hfPoller(u,-7.6,kg).position.y=.58;K.k(u,-7.6,.4);if(i===1)hfMoeweSitzt(kg,u,1.44,-7.6,2.6)});
    /* Wartehäuschen: Stahlstützen, Glasrückwand zur Kaiseite, gewölbtes grünes Dach, Bank */
    const w=grp(-5.4,.58,-3.9,kg);[[-2.6,-.7],[2.6,-.7],[-2.6,.9],[2.6,.9]].forEach(p=>cyl(.08,2.8,HFF.gruenD,p[0],1.4,p[1],w,true));glas(5.2,2.2,.06,0,1.5,-.8,w);box(5.3,.1,.1,HFF.gruenD,0,.4,-.8,w);box(5.3,.1,.1,HFF.gruenD,0,2.62,-.8,w);
    for(let i=0;i<5;i++){const r=box(1.2,.1,2.3,i%2?HFF.kupfer:HFF.kupferD,-2.4+i*1.2,2.92+Math.sin(i/4*Math.PI)*.18,.1,w,true)}box(5.8,.12,.14,HFF.gruenD,0,2.86,1.24,w);
    box(4.4,.08,.5,HFF.holz,0,.62,-.4,w);box(4.4,.4,.06,HFF.holz,0,.92,-.66,w);[-1.8,0,1.8].forEach(x=>box(.08,.6,.4,0x22262a,x,.3,-.4,w));box(1.1,1.4,.08,0x1f3a68,2.2,1.6,-.74,w);for(let i=0;i<5;i++)box(.8,.06,.02,0xf2f0ea,2.2,1.2+i*.2,-.69,w);
    K.kasten(-5.4,-3.6,5.4,.9,0);K.k(-8,-4.8,.2);K.k(-2.8,-4.8,.2);
    const s1=hfMensch(-1.2,-.35,Math.PI,11,{sitzt:1,y:.67,gast:1,koffer:2},w);const s2=hfMensch(0,-.35,Math.PI,6,{sitzt:1,y:.67,s:1},w);
    armSchwung(s2,'al',.8,.5,2.5,0);
    /* Bank mit Blick aufs Wasser, Gepäckkarre */
    {const b=grp(7.4,.58,-3.5,kg);b.rotation.y=Math.PI;for(let i=0;i<3;i++)box(2.4,.07,.15,HFF.holz,0,.62,-.2+i*.17,b);for(let i=0;i<2;i++)box(2.4,.14,.06,HFF.holz,0,.85+i*.2,-.3,b);[-1,1].forEach(x=>box(.08,.6,.5,0x22262a,x,.3,0,b));K.kasten(7.4,-3.5,2.5,.8,0);
      const m=hfMensch(-.5,0,0,16,{sitzt:1,y:.67,gast:1},b);hfMensch(.6,0,0,17,{sitzt:1,y:.67,gast:1,s:1.3,rock:true},b);armSchwung(m,'ar',1.6,.25,1.8,0);
      const c=grp(9.6,.58,-4.4,kg);c.rotation.y=.4;box(1.3,.1,.9,0x6a7a84,0,.4,0,c);[-1,1].forEach(s=>{const r=cyl(.22,.08,0x1a1a1e,s*.45,.22,.5,c);r.rotation.x=1.57});box(.08,1.1,.9,0x6a7a84,-.65,.9,0,c);box(.8,.5,.6,EU_KOFFER[1],.1,.7,0,c);box(.6,.4,.5,EU_KOFFER[4],.1,1.15,0,c);K.k(9.6,-4.4,.8)}
    /* Rettungsringe an der Reling, Lampe am Ponton */
    [-9.6,6].forEach(u=>lbRing(kg,u,1.25,-8.1,0,.85));hfLaterne(9.8,-3.4,kg).position.y=.58;K.k(9.8,-3.4,.3);
    /* Festmacherin (Weste, Helm) wartet am Poller, Familie mit Koffern wartet auf die Fähre */
    const f=hfMensch(4.6,-6.9,Math.PI,12,{helm:0xf6f6f2,weste:HFF.orange,s:1.3},kg);f.g.position.y=.58;armSchwung(f,'ar',1.3,.5,1.8,0);K.k(4.6,-6.9,.6);
    [[6.4,-4.4,Math.PI-.3,14,{gast:1,koffer:4}],[7.4,-5.2,Math.PI+.2,1,{gast:1,s:1,ruck:HFB[6]}],[1.4,-6,Math.PI,9,{gast:1,koffer:6}]].forEach((p,i)=>{const m=hfMensch(p[0],p[1],p[2],p[3],p[4],kg);m.g.position.y=.58;K.k(p[0],p[1],.55);if(i===1)armSchwung(m,'ar',2.5,.4,4.2,2)})}
  /* Reisender mit Koffer geht vom Platz zur Gangway und zurück */
  hfLaeufer(R,[[1.4,9],[1.2,2.2],[2.2,1.8],[2.6,8.6]],1.1,0,15,{gast:1,koffer:5});
  /* Fähre legt an und ab: an der Ponton-Seite entlang nach Süden, kleine Wende, außen zurück (weg von der Fahrrinne) */
  {const pts=[];for(let u=-22;u<=12;u+=2)pts.push(K.W(u,-10.7));const e=K.W(12,-10.7);for(let z=e[1]+3;z<=184;z+=3)pts.push([e[0]-.4,z]);for(let i=1;i<8;i++){const a=Math.PI*i/8;pts.push([191-Math.cos(a)*2.6,186+Math.sin(a)*2.6])}
    for(let z=184;z>=141;z-=3)pts.push([193.6,z]);const s=K.W(-22,-10.7);for(let i=1;i<8;i++){const a=Math.PI*i/8,cx=(193.6+s[0])/2,r=(193.6-s[0])/2;pts.push([cx+Math.cos(a)*r,139-Math.sin(a)*2.8])}
    const f=lbFaehre(scene);f.children[0].userData.fahrt=1;lbFahrt(f,pts,2.1,11,16,0);const p0=pts[11];f.position.set(p0[0],0,p0[1])}
  /* Alter Anker auf einem Granitsockel */
  {const q=grp(-6.2,0,11.2,g);q.rotation.y=.6;box(1.8,.5,1.2,HFF.kaiH,0,.25,0,q,true);const a=grp(0,.5,0,q);cyl(.13,2.6,0x2a2e32,0,1.5,0,a);const r=new THREE.Mesh(new THREE.TorusGeometry(.3,.07,6,12),mat(0x2a2e32));r.position.y=3;a.add(r);box(1.4,.14,.14,0x2a2e32,0,2.5,0,a);const b=new THREE.Mesh(new THREE.TorusGeometry(.95,.13,6,14,Math.PI),mat(0x2a2e32));b.rotation.z=Math.PI;b.position.y=1.15;a.add(b);[-1,1].forEach(s=>cone(.2,.42,0x2a2e32,s*.95,1.05,0,a).rotation.z=-s*.7);R.k(-6.2,11.2,1.1)}
  /* Möwen kreisen über dem Ponton */
  {const c=R.P(0,-8);hfMoewe(c[0],c[1],7,9,0,.35);hfMoewe(c[0]+3,c[1]-4,5,11.5,2,-.42)}
  /* Rand an Land: Hecke, Gräser, Linde und Ahorn */
  [[13.2,8.2],[-13.4,8.6]].forEach((p,i)=>{const q=R.P(p[0],p[1]);baum(q[0],q[1],i,.95)});
  for(let i=0;i<30;i++){const a=i/30*6.283,x=Math.cos(a)*14.6,z=Math.sin(a)*14.6;if(z<3||Math.abs(x)<3.4)continue;const q=R.P(x,z);if(i%3===0)hfBusch(q[0],q[1],.8);else hfGras(q[0],q[1],.7+(i%4)*.15)}}

/* Kleine Fahne (Wimpel) am Heck, flattert */
function lbWimpel(par,x,y,z,col,h){const g=grp(x,y,z,par);cyl(.04,h||1.6,0xd8d8d0,0,(h||1.6)/2,0,g);const f=grp(0,(h||1.6)-.3,0,g);const c=cone(.26,1.05,col,-.52,0,0,f);c.rotation.z=Math.PI/2;c.scale.z=.12;bewegt(f,t=>{f.rotation.y=Math.sin(t*2.4+x)*.35});return g}
/* ---------- Barkassen-Rundfahrt: eigener Anleger mit Ponton, zwei Barkassen liegen fest, eine fährt eine Runde nahe am Ufer; Schifferin ruft, Gäste stehen an, Kasse mit Markise ---------- */
function ortBarkassen(){const R=rahmen('Barkassen-Rundfahrt'),g=R.g,K=lbKai(R,.07,-2.05),kg=K.g;
  /* Boden an Land: Klinker in Reihen, Kaistreifen */
  R.sch(0,6.6,6.6,0xb4a89a,.09);for(let ri=1;ri<=5;ri++){const rr=ri*1.1,n=Math.round(rr*6.283/1);for(let j=0;j<n;j++){const a=j/n*6.283,x=Math.cos(a)*rr,z=6.6+Math.sin(a)*rr;if(z<-.4)continue;R.i('box',x,.1,z,.7,.04,.42,[0xa4472f,0xb85a3e,0x9a4a32][(j+ri)%3],-a)}}
  for(let u=-12;u<=11;u+=1.5){if(Math.abs(u+5)<2.4)continue;K.i('cyl',u,.55,1.5,.08,1.1,.08,0x22262a);K.i('sph',u,1.12,1.5,.11,.11,.11,0x22262a);if(u+1.5<=11&&Math.abs(u+1.5+5)>=2.4)K.i('box',u+.75,.86,1.5,1.45,.04,.04,0x4a4e52)}
  [-10.4,-1.4,6.2].forEach((u,i)=>{const q=K.Q(u,.6);hfPoller(q[0],q[1],g);R.k(q[0],q[1],.45);if(i!==1)hfMoeweSitzt(g,q[0],.86,q[1],2+i)});
  /* Kasse mit rot-weißer Markise und Tafel mit gemalter Barkasse; Kassiererin */
  {const q=grp(7.4,0,4.2,g);q.rotation.y=-1.5708-.1;box(3.2,1.1,2.2,0x1f3a68,0,.55,0,q,true);box(3.2,.1,2.3,0xeae2d0,0,1.12,0,q);box(3.2,2.4,.1,0x1f3a68,0,2.3,-1.05,q,true);[-1,1].forEach(s=>box(.1,2.4,2.2,0x1f3a68,s*1.55,2.3,0,q,true));box(3.2,.5,.1,0x1f3a68,0,3.25,1.05,q);
    for(let i=0;i<7;i++){const m=box(.48,.08,1.6,i%2?HFF.weiss:HFF.rot,-1.44+i*.48,3.35,1.55,q);m.rotation.x=.32}box(3.4,.16,2.5,0xeae2d0,0,3.58,0,q);
    const t=grp(0,2.2,-1.12,q);t.rotation.y=Math.PI;box(1.8,1.1,.06,0xf2ead2,0,0,0,t);box(1.2,.2,.07,0x1f3a68,0,-.15,0,t);box(.5,.24,.07,0xf6f6f2,.2,.06,0,t);box(.9,.06,.07,HFF.rot,0,-.28,0,t);box(1.4,.12,.07,0x4a90c8,0,-.38,0,t);
    const k=hfMensch(0,-.2,0,18,{s:1.3,matrose:1,j:0x2a5a9a},q);k.ar.rotation.x=-1;armSchwung(k,'al',1,.25,1.4,0);R.kasten(7.4,4.2,3.4,2.4,-1.5708-.1)}
  /* Gestell mit Rettungsringen, aufgeschossenes Tau, Laterne, Blumenkübel, Bank */
  {const q=grp(-8.2,0,4.6,g);q.rotation.y=.4;[-1,1].forEach(s=>cyl(.08,2.2,0xf2f0ea,s*1.1,1.1,0,q,true));box(2.4,.1,.1,0xf2f0ea,0,2.15,0,q);lbRing(q,-.55,1.4,0,0,.8);lbRing(q,.55,1.4,0,0,.8);R.kasten(-8.2,4.6,2.6,.5,.4)}
  {const q=grp(-5.4,0,1.2,g);for(let i=0;i<4;i++){const t=new THREE.Mesh(new THREE.TorusGeometry(.55-i*.1,.08,5,12),mat(0xd8c898));t.rotation.x=1.57;t.position.y=.08+i*.12;q.add(t)}R.k(-5.4,1.2,.65)}
  [[-3.6,8.8],[3.8,10.2]].forEach(p=>{const q=R.P(p[0],p[1]);kuebel(q[0],q[1])});{const q=R.P(4.2,.9);hfLaterne(q[0],q[1])}
  {const q=R.P(-7.6,8.4);hfBank(q[0],q[1],Math.PI*.8+R.ry);const m=hfMensch(-7.6,8.4,Math.PI*.8,19,{sitzt:1,y:.67,gast:1,s:1.3,hr:0xd8d8d0},g);m.ar.rotation.x=-1.3}
  /* Gangway mit Geländer zum Anleger */
  {const a=grp(-5,.31,-.55,kg);a.rotation.x=.098;box(3.3,.14,4.7,0x6a6e72,0,0,0,a,true);for(let i=0;i<8;i++)box(3.1,.03,.12,0x8a8e92,0,.08,-2.1+i*.6,a);
    [-1,1].forEach(s=>{for(let i=0;i<5;i++)box(.07,1.05,.07,0xf2f0ea,s*1.6,.55,-2.2+i*1.1,a);box(.09,.09,4.7,0xf2f0ea,s*1.6,1.08,0,a)})}
  K.linie(-6.65,1.5,-6.65,-2.75,.15);K.linie(-3.35,1.5,-3.35,-2.75,.15);{const w=K.W(-5,0);LB_GANG.push({x:w[0],z:w[1],h:1.65})}
  /* Anleger: Ponton mit Holzdeck, weiße Reling, Fender, Poller; Schifferin ruft, Gäste stehen an */
  {box(14,.5,4,0x2e3a4a,-2,.27,-4.6,kg,true);box(14.04,.12,4.04,0xf2f0ea,-2,.46,-4.6,kg);box(13.8,.06,3.8,0xc4b490,-2,.55,-4.6,kg);for(let i=0;i<14;i++)box(.06,.02,3.7,0xa08a64,-8.5+i,.585,-4.6,kg);
    for(let u=-8.8;u<=4.81;u+=1.15){K.i('cyl',u,1.07,-6.42,.05,1,.05,0xf2f0ea);K.i('cyl',u,.32,-6.66,.28,.32,.28,0x1a1a1e)}box(13.6,.07,.07,0xf2f0ea,-2,1.6,-6.42,kg);box(13.6,.05,.05,0xf2f0ea,-2,1.1,-6.42,kg);
    [-8.85,4.85].forEach(u=>{for(let v=-2.9;v>=-6.4;v-=.9)K.i('cyl',u,1.07,v,.05,1,.05,0xf2f0ea);box(.07,.07,3.6,0xf2f0ea,u,1.6,-4.65,kg)});
    [[-8.85,-6.65],[-3.35,4.85]].forEach(p=>{const m=(p[0]+p[1])/2,w=p[1]-p[0];box(w,.07,.07,0xf2f0ea,m,1.6,-2.78,kg);for(let u=p[0]+.4;u<p[1];u+=1.2)K.i('cyl',u,1.07,-2.78,.05,1,.05,0xf2f0ea)});
    K.linie(-9,-6.45,5,-6.45,.15);K.linie(-8.85,-2.75,-8.85,-6.45,.15);K.linie(4.85,-2.75,4.85,-6.45,.15);K.linie(-8.85,-2.78,-6.65,-2.78,.15);K.linie(-3.35,-2.78,4.85,-2.78,.15);
    [-7.4,0,3.8].forEach((u,i)=>{hfPoller(u,-6.05,kg).position.y=.58;K.k(u,-6.05,.4)});
    [-1.8,2.6].forEach(u=>lbRing(kg,u,1.25,-6.3,0,.8));
    /* Pforte in der Reling (geschlossen, Kette), dahinter die Barkasse */
    box(1.6,.05,.05,0xc8342a,-3.6,1.3,-6.5,kg);
    const sch=hfMensch(-4.3,-5.75,Math.PI/2+.3,20,{s:1.3,muetze:0x1f3a68,j:0x1f3a68,h:0x1a2238,rock:true},kg);sch.g.position.y=.58;sch.ar.rotation.x=-2.6;const tr=grp(0,-.62,.2,sch.ar);cone(.14,.4,0xf2c02a,0,0,0,tr);bewegt(sch.ar,t=>{sch.ar.rotation.x=-2.5-Math.sin(t*3)*.15});armSchwung(sch,'al',1.2,.6,3,1);K.k(-4.3,-5.75,.55);
    [[-1.6,-3.3,-1.3,21,{gast:1}],[-.3,-3.25,-1.5,22,{gast:1,s:1}],[1,-3.3,-1.6,23,{gast:1,ruck:HFB[2]}],[2.4,-3.25,-1.7,24,{gast:1,s:1.3,fernglas:1}]].forEach((p,i)=>{const m=hfMensch(p[0],p[1],p[2],p[3],p[4],kg);m.g.position.y=.58;K.k(p[0],p[1],.55);if(i===1)armSchwung(m,'ar',2.6,.3,3.6,0)})}
  /* Zwei Barkassen liegen am Anleger (Gäste an Bord), schaukeln sanft */
  [[-4.6,-8.05,HFF.marine,6],[4.4,-8.05,0x7a2a2a,3]].forEach((b,i)=>{const h=grp(b[0],0,b[1],kg),q=hfBarkasse(h,b[2],b[3]);q.rotation.y=Math.PI;lbWimpel(q,-4.1,.9,0,HFB[i*3+1],1.8);bewegt(h,t=>{h.position.y=Math.sin(t*1.2+i*2)*.05;h.rotation.x=Math.sin(t*.9+i)*.025;h.rotation.z=Math.sin(t*.7+i)*.015});
    if(i===0){const m=hfMensch(2.6,0,Math.PI,25,{s:1.3,matrose:1,j:0xf6f6f2},q);m.g.position.y=.9;armSchwung(m,'ar',2.7,.4,4.5,0)}});
  /* Familie geht vom Platz zum Anleger, Möwe trippelt über den Platz */
  hfLaeufer(R,[[1.6,10],[-1.4,1.6],[-3.2,.9],[-.4,9.6]],1,0,27,{gast:1});hfLaeufer(R,[[2.4,10.4],[-.8,1.9],[-2.4,1.4],[.4,10]],1,1.2,28,{gast:1,s:1});
  {const m=hfMoeweSitzt(g,3,.09,7,0);bewegt(m,t=>{const a=t*.3;m.position.set(2.6+Math.cos(a)*1.6,.09,7.2+Math.sin(a)*1.2);m.rotation.y=-a-1.57;m.children[1].position.y=.55+Math.abs(Math.sin(t*5))*.05})}
  /* Barkasse auf Rundfahrt (nördliche Wende bei z 119, damit sie der Fähre nicht begegnet): im Süden nach Süden, außen zurück nach Norden (Welt, x 186 bis 192) */
  {const pts=[];for(let z=101;z<=119;z+=3)pts.push([186.5,z]);for(let i=1;i<8;i++){const a=Math.PI*i/8;pts.push([189.25-Math.cos(a)*2.75,119+Math.sin(a)*2.75])}for(let z=119;z>=101;z-=3)pts.push([192,z]);for(let i=1;i<8;i++){const a=Math.PI*i/8;pts.push([189.25+Math.cos(a)*2.75,101-Math.sin(a)*2.75])}
    const b=hfBarkasse(scene,0x2f6a8a,7);lbWimpel(b,-4.1,.9,0,HFB[3],1.8);const s=hfMensch(2.2,.4,Math.PI/2,26,{s:1.3,muetze:0x1f3a68,j:0x1f3a68},b);s.g.position.y=.9;b.children[0].userData.fahrt=1;lbFahrt(b,pts,2.6,0,0,3)}
  /* Rand: Gräser, Büsche, eine Linde */
  {const q=R.P(10.6,7.4);baum(q[0],q[1],0,.9)}
  for(let i=0;i<26;i++){const a=i/26*6.283,x=Math.cos(a)*11.8,z=Math.sin(a)*11.8;if(z<2.5||Math.abs(x)<3.4)continue;const q=R.P(x,z);if(i%3===0)hfBusch(q[0],q[1],.75);else hfGras(q[0],q[1],.7+(i%4)*.15)}}

/* Münzfernrohr (ohne Schrift): Säule, Kopf mit Rohr und Okularen, dreht sich langsam hin und her; schaut nach +z */
function lbFernrohr(par,x,z,ry,h,ph){const g=grp(x,0,z,par);g.rotation.y=ry||0;h=h||1.3;cyl(.09,h,0x2a5a4a,0,h/2,0,g,true);cyl(.3,.12,0x2a5a4a,0,.06,0,g);const k=grp(0,h,0,g);box(.5,.36,.42,0x3a7a5a,0,.2,0,k);const r=cyl(.13,.9,0x3a7a5a,0,.28,.35,k);r.rotation.x=1.57;cyl(.17,.12,0x22262a,0,.28,.82,k).rotation.x=1.57;
  [-.1,.1].forEach(q=>{const o=cyl(.05,.16,0x22262a,q,.28,-.27,k);o.rotation.x=1.57});box(.56,.06,.48,0x2a5a4a,0,.41,0,k);bewegt(k,t=>{k.rotation.y=Math.sin(t*.35+(ph||0))*.6;k.rotation.x=Math.sin(t*.23+(ph||0))*.08});return g}
/* Wimpelkette von a nach b ([x,y,z] in par), hängt durch, flattert */
function lbWimpelkette(par,a,b,n,dur){const g=grp(0,0,0,par);const P=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t-Math.sin(t*Math.PI)*dur,a[2]+(b[2]-a[2])*t];
  for(let i=0;i<n;i++){const p=P(i/n),q=P((i+1)/n);deStab(g,p,q,.025,0xf2f0ea)}const fl=[];for(let i=1;i<n;i++){const p=P(i/n),w=grp(p[0],p[1],p[2],g);w.rotation.y=Math.atan2(b[0]-a[0],b[2]-a[2])+1.57;const c=cone(.22,.5,HFB[i%8],0,-.26,0,w);c.rotation.x=Math.PI;c.scale.z=.12;fl.push(w)}
  bewegt(g,t=>{fl.forEach((w,i)=>{w.rotation.x=Math.sin(t*3+i*.7)*.35})});return g}
const LB_OKT=new THREE.ConeGeometry(1,1,8);
/* kleiner Blumentuff (lokal im Ort): Blätter und drei Blüten */
function lbBlume(R,x,z,k){R.i('sphT',x,.22,z,.42,.24,.42,0x4a9a44,k);const c=[0xe8605a,0xf2c02a,0xf6f6f2,0xb06ae0,0xf47ab0][k%5];for(let i=0;i<3;i++){const a=i*2.1+k;R.i('sph',x+Math.cos(a)*.22,.46,z+Math.sin(a)*.22,.12,.1,.12,c)}}
/* ---------- Aussichtsplattform mit Fernrohren: Holzplattform auf Stützen mit breiter Treppe, Geländer, Münzfernrohre, Gäste und Kinder schauen zum Strom, Bank, Wimpelkette ---------- */
function ortAussicht(){const R=rahmen('Aussichtsplattform mit Fernrohren'),g=R.g,HO=4.2;
  R.sch(0,0,11.6,0xcfc2a2,.09);for(let i=0;i<70;i++){const a=i*2.39996,q=3+Math.sqrt(i/70)*8.2,x=Math.cos(a)*q,z=Math.sin(a)*q;if(Math.abs(x)<3&&z>2)continue;R.i('sphT',x,.1,z,.22,.06,.18,[0xb8ac90,0xa89c84,0xd8ccb0][i%3],a)}
  /* Plattform: Holzdeck auf sechs Stützen, Querbalken, Streben; Geländer an allen Seiten außer an der Treppe */
  const pg=grp(0,HO,-6,g);box(9,.26,6,HFF.holz,0,0,0,pg,true);for(let i=0;i<9;i++)box(.94,.04,5.9,i%2?0xa0703e:0x96683a,-4+i,.15,0,pg);[-2.8,0,2.8].forEach(z=>box(9.2,.3,.25,HFF.holzD,0,-.28,z,pg));
  [[-4.2,-2.7],[0,-2.7],[4.2,-2.7],[-4.2,2.7],[0,2.7],[4.2,2.7]].forEach(p=>{cyl(.18,HO,HFF.holzD,p[0],-HO/2,p[1],pg,true);R.k(p[0],-6+p[1],.3)});
  [-1,1].forEach(s=>{deStab(pg,[s*4.2,-2.6,-2.7],[s*1.6,-.3,-2.7],.07,HFF.holzD);deStab(pg,[s*4.2,-2.6,2.7],[s*1.6,-.3,2.7],.07,HFF.holzD)});
  const gel=(x1,z1,x2,z2)=>{const L=Math.hypot(x2-x1,z2-z1),n=Math.max(1,Math.round(L/.9));for(let i=0;i<=n;i++)box(.1,1.1,.1,HFF.holzD,x1+(x2-x1)*i/n,.68,z1+(z2-z1)*i/n,pg);const r=box(L,.12,.14,HFF.holz,(x1+x2)/2,1.24,(z1+z2)/2,pg);r.rotation.y=-Math.atan2(z2-z1,x2-x1);const m=box(L,.06,.06,HFF.holz,(x1+x2)/2,.7,(z1+z2)/2,pg);m.rotation.y=r.rotation.y};
  gel(-4.4,2.9,4.4,2.9);gel(4.4,-2.9,4.4,2.9);gel(-4.4,-2.9,4.4,-2.9);gel(-4.4,-2.9,-4.4,.6);
  /* breite Treppe (3,8) an der Nordseite mit Wangen und Handlauf, Absatz oben */
  {const t=grp(-6.4,0,0,g);for(let i=0;i<12;i++){box(3.8,.12,.56,HFF.holz,0,(i+1)*.35,1.75-i*.5,t,true);box(3.8,.35,.08,HFF.holzD,0,(i+1)*.35-.17,2.02-i*.5,t)}box(3.8,.26,2.6,HFF.holz,0,HO,-4.4,t,true);
    [-1,1].forEach(s=>{deStab(t,[s*1.95,.2,2.3],[s*1.95,HO,-3.4],.1,HFF.holzD);for(let i=0;i<5;i++){const z=2-i*1.35,y=.35+(2-z)*.7;box(.08,1.1,.08,HFF.holzD,s*1.95,y+.55,z,t)}deStab(t,[s*1.95,1.4,2.3],[s*1.95,HO+1.2,-3.1],.06,HFF.holz)});
    box(.1,1.1,2.6,HFF.holzD,-1.95,HO+.68,-4.4,t);box(.12,.12,2.6,HFF.holz,-1.95,HO+1.24,-4.4,t);box(3.8,.12,.12,HFF.holz,0,HO+1.24,-5.7,t);[[-1.8,-5.6],[1.8,-5.6]].forEach(p=>cyl(.18,HO,HFF.holzD,p[0],HO/2,p[1],t,true));R.kasten(-6.4,-1.4,4.2,7.6,0)}
  /* Münzfernrohre oben (schauen zum Strom nach Osten = +z), Gäste und Kinder */
  [[-2.6,2.1,0,0],[0,2.1,.15,1.4],[2.6,2.1,-.15,2.8]].forEach(p=>lbFernrohr(pg,p[0],p[1],p[2],1.3,p[3]));
  {const k=hfMensch(-2.6,1.2,0,1,{s:1,y:.13,ruck:HFB[3]},pg);k.ar.rotation.x=-1.5;k.al.rotation.x=-1.5;bewegt(k.g,t=>{k.g.position.y=.13+Math.abs(Math.sin(t*2.2))*.08});
    const v=hfMensch(-1.4,.5,.3,2,{y:.13,gast:1},pg);armSchwung(v,'ar',2.3,.25,1.6,0);const m=hfMensch(2.6,1.1,-.1,3,{y:.13,gast:1,fernglas:1},pg);
    const o=hfMensch(1.2,-.6,.2,4,{y:.13,gast:1,hr:0xd8d8d0,j:0x6a5a8a},pg);const k2=hfMensch(.2,1.3,0,5,{s:1,y:.13},pg);armSchwung(k2,'al',2.6,.4,4.4,1);hfMoeweSitzt(pg,4.4,1.31,-1.6,2)}
  /* Flaggenmast an der Plattform und Wimpelkette hinunter zum Mast am Eingang */
  {cyl(.08,6.4,0xd8d8d0,4.6,HO+3.2,-9.1,g);sph(.16,HFF.gelb,4.6,HO+6.5,-9.1,g);cyl(.1,6.6,0xd8d8d0,7.6,3.3,4.6,g,true);sph(.16,HFF.gelb,7.6,6.7,4.6,g);R.k(7.6,4.6,.3);
    lbWimpelkette(g,[4.6,HO+6,-9.1],[7.6,6.3,4.6],14,1.2);lbWimpelkette(g,[4.6,HO+6,-9.1],[-4.6,HO+4.2,-9.1],9,.6)}
  /* unten: Bank mit Blick nach Osten, Fahrradständer, Fernrohr für Kinder und Rollstuhl (niedrig) */
  {const q=R.P(-7.6,4.4);hfBank(q[0],q[1],R.ry-.4);hfMensch(-7.9,4.5,-.4,6,{sitzt:1,y:.67,gast:1,s:1.3,rock:true},g);const k=hfMensch(-7.1,4.2,-.4,7,{sitzt:1,y:.67,s:1},g);armSchwung(k,'ar',1.5,.3,2,0)}
  lbFernrohr(g,5.2,1.2,.2,.9,2);{const k=hfR(R,5.2,.2,.2,8,{s:1});k.ar.rotation.x=-1.4;k.al.rotation.x=-1.4}
  {const q=grp(-9.2,0,-2.4,g);q.rotation.y=1.57;for(let i=0;i<4;i++){const h=new THREE.Mesh(new THREE.TorusGeometry(.4,.04,4,10,Math.PI),mat(0x8a8e92));h.position.set(-1.5+i,0,0);q.add(h)}euFahrrad(-1,0,.1,HFB[1],q);euFahrrad(.95,0,.1,HFB[0],q);R.kasten(-9.2,-2.4,1.2,3.6,0)}
  /* unter der Plattform: Schatten, Infotafel ohne Schrift mit Strom-Bild, Rettungsring an der Stütze */
  {const q=grp(0,0,-8.6,g);box(3.4,2,.12,0x2a5a7a,0,1.6,0,q,true);box(3,1.6,.14,0xe8f0f2,0,1.6,0,q);box(3,.4,.15,0x4a8ac8,0,1.2,0,q);box(.8,.3,.16,0xf2f0ea,-.6,1.5,0,q);box(.5,.5,.16,HFF.ziegel,.9,1.8,0,q);[-1.5,1.5].forEach(x=>cyl(.06,.7,0x22262a,x,.35,0,q));R.kasten(0,-8.6,3.6,.4,0);lbRing(g,4.2,2.2,-3.1,0,.8)}
  /* Wagen mit Buddelschiffen und Postkarten, Verkäufer; Mutter mit Kinderwagen geht über den Platz */
  {const q=grp(6.6,0,6.2,g);q.rotation.y=-.5;box(2.2,.9,1.1,0x2f6aa8,0,.75,0,q,true);box(2.3,.08,1.2,HFF.holz,0,1.22,0,q);[-.8,.8].forEach(x=>{const r=cyl(.3,.1,0x22262a,x,.3,.6,q);r.rotation.x=1.57;const r2=cyl(.3,.1,0x22262a,x,.3,-.6,q);r2.rotation.x=1.57});
    for(let i=0;i<4;i++){const f=grp(-.8+i*.55,1.26,.1,q);const b=cyl(.13,.42,0xcfeaf5,0,0,0,f);b.rotation.z=1.57;cyl(.05,.12,HFF.holz,-.27,0,0,f).rotation.z=1.57;box(.18,.06,.05,HFF.rot,0,-.02,0,f);box(.02,.14,.02,0xf6f6f2,0,.06,0,f)}for(let i=0;i<5;i++)box(.3,.4,.02,[0x4a90c8,0xf2c02a,0x2f8a4a,0xe8605a,0xf6f6f2][i],-.9+i*.45,1.55,-.45,q);box(2.2,.5,.04,HFF.holzD,0,1.55,-.48,q);
    [-1,1].forEach(x=>cyl(.04,1.7,0xd8d8d0,x*1.05,2.1,0,q));const d=box(2.5,.1,1.5,0xf6f6f2,0,2.95,0,q);for(let i=0;i<5;i++)box(.5,.11,1.52,HFF.rot,-1+i*.5,2.96,0,q).visible=i%2===0;const v=hfMensch(0,-1.1,0,18,{s:1.3,gast:1},q);v.ar.rotation.x=-1.2;R.kasten(6.6,6.2,2.6,2.6,-.5)}
  {const m=hfLaeufer(R,[[3.2,9.6],[3.4,3.8],[-2.6,1.2],[-3.4,7.8]],.8,0,19,{gast:1,rock:true});m.ar.rotation.x=-1.1;m.al.rotation.x=-1.1;const k=grp(0,0,1.15,m.g);box(.6,.5,.9,0x2a4a6a,0,.75,0,k);const v=sph(.42,0x2a4a6a,0,.9,-.3,k,.7,.8,.6);[-.3,.3].forEach(x=>[-.35,.35].forEach(z=>{const r=cyl(.15,.06,0x22262a,x,.17,z,k);r.rotation.z=1.57}));deStab(k,[0,.95,.45],[0,1.25,-.75],.03,0x22262a)}
  /* Rand: Hecke, Linden, Blumen */
  [[-8.4,-8.4],[8.6,-7.2]].forEach((p,i)=>{const q=R.P(p[0],p[1]);baum(q[0],q[1],i,.95)});
  for(let i=0;i<30;i++){const a=i/30*6.283,x=Math.cos(a)*11.2,z=Math.sin(a)*11.2;if(z>2&&Math.abs(x)<3.6)continue;const q=R.P(x,z);if(i%3===0)hfBusch(q[0],q[1],.85);else if(i%3===1)hfGras(q[0],q[1],.9);else lbBlume(R,x,z,i)}
  {const c=R.P(0,-6);hfMoewe(c[0],c[1],8,13,1,.3)}}
/* Signalflagge (0,4 x 0,55), Muster m: 0 Q gelb, 1 D gelb-blau-gelb, 2 P blau mit weißem Feld, 3 V weiß mit rotem Schrägkreuz, 4 G gelb-blau gestreift, 5 U rot-weiß geviertelt */
function lbSignal(par,x,y,z,m){const g=grp(x,y,z,par),W=.6,H=.42,b=(w,h,c,px,py)=>box(w,h,.03,c,px,py,0,g);
  if(m===0)b(W,H,HFF.gelb,0,0);else if(m===1){b(W,H*.25,HFF.gelb,0,H*.375);b(W,H*.5,0x1f5aa8,0,0);b(W,H*.25,HFF.gelb,0,-H*.375)}
  else if(m===2){b(W,H,0x1f5aa8,0,0);b(W*.4,H*.4,0xf6f6f2,0,0).position.z=.01}else if(m===3){b(W,H,0xf6f6f2,0,0);[.6,-.6].forEach(a=>{const t=b(W*1.1,.08,HFF.rot,0,0);t.rotation.z=a;t.position.z=.01})}
  else if(m===4){for(let i=0;i<5;i++)b(W/5,H,i%2?0x1f5aa8:HFF.gelb,-W/2+W/10+i*W/5,0)}else{[[-1,1],[1,-1]].forEach(p=>b(W/2,H/2,HFF.rot,p[0]*W/4,p[1]*H/4));[[1,1],[-1,-1]].forEach(p=>b(W/2,H/2,0xf6f6f2,p[0]*W/4,p[1]*H/4))}return g}
/* ---------- Schiffsbegrüßung: Flaggenmast mit Signalflaggen und Lautsprechern, Pavillon mit Pult und Mikrofon, eine Frau dippt die Flagge, Gäste winken zum Wasser, Bänke ---------- */
function ortBegruessung(){const R=rahmen('Schiffsbegrüßung'),g=R.g;
  R.sch(0,0,11.4,0xc8c0b0,.09);box(8.6,.06,8.8,0x8a6a44,4.4,.12,-1.6,g);for(let i=0;i<10;i++)box(.82,.04,8.6,i%2?0xa8885e:0xb89870,.35+i*.86,.17,-1.6,g);
  for(let i=0;i<40;i++){const a=i/40*6.283;R.i('box',Math.cos(a)*10.8,.11,Math.sin(a)*10.8,.9,.05,.5,[0xa8a298,0xbcb6ac][i%2],-a)}
  /* großer Signalmast mit Rah: Flaggenleinen zu beiden Seiten, Lautsprecher, Topplicht */
  {const q=grp(-1.2,0,-6.2,g);box(1.6,.6,1.6,HFF.kaiH,0,.3,0,q,true);cyl(.16,13,0xf2f0ea,0,6.8,0,q,true);sph(.24,HFF.gelb,0,13.4,0,q);box(5.6,.14,.14,0xf2f0ea,0,10.4,0,q);deStab(q,[0,11.6,0],[2.7,10.45,0],.03,0x22262a);deStab(q,[0,11.6,0],[-2.7,10.45,0],.03,0x22262a);
    [-1,1].forEach(s=>{const a=[s*2.7,10.3,0],b=[s*6.6,.6,2.2];deStab(q,a,b,.025,0x22262a);const n=9;for(let i=0;i<n;i++){const t=(i+.6)/n,f=lbSignal(q,a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t-.3,a[2]+(b[2]-a[2])*t,(i+(s>0?3:0))%6);f.rotation.y=Math.atan2(b[2]-a[2],b[0]-a[0])*-1;f.rotation.z=s*-.3;bewegt(f,tt=>{f.rotation.x=Math.sin(tt*3+i*.8+s)*.3})}cyl(.12,.8,0x22262a,b[0],.4,b[2],q);R.k(-1.2+b[0],-6.2+b[2],.3)});
    [[.3,1.57],[-.3,-1.57],[0,0]].forEach(p=>{const l=grp(p[0],8.2,0,q);l.rotation.y=p[1];const c=cone(.34,.7,0xe8e8e0,0,0,.45,l);c.rotation.x=-1.57;box(.3,.3,.3,0x4a4e52,0,0,0,l)});R.k(-1.2,-6.2,1.1)}
  /* Pavillon (achteckig, grünes Kupferdach) mit Pult und Mikrofon, Sprecherin begrüßt die Schiffe, Schiffsglocke */
  {const q=grp(-6.2,0,-1.2,g);cyl(2.6,.12,0xd8d2c4,0,.06,0,q);for(let i=0;i<8;i++){const a=i/8*6.283+.39;cyl(.1,3.4,0xf2f0ea,Math.cos(a)*2.3,1.76,Math.sin(a)*2.3,q,true);if(i>1&&i<7)box(1.7,.9,.08,0xf2f0ea,Math.cos(a+.39)*2.15,.55,Math.sin(a+.39)*2.15,q).rotation.y=-a-.39+1.57}
    cyl(2.7,.24,0xf2f0ea,0,3.5,0,q);const d=mesh(LB_OKT,HFF.kupfer,0,4.45,0,3,1.7,3,q,true);d.rotation.y=.39;cyl(.08,.9,0x22262a,0,5.6,0,q);sph(.16,HFF.gelb,0,6.1,0,q);
    const p=grp(1,0,0,q);p.rotation.y=1.57;box(.8,1.1,.5,HFF.holz,0,.66,0,p,true);const tp=box(.9,.08,.6,HFF.holzD,0,1.24,.05,p);tp.rotation.x=-.25;cyl(.015,.5,0x22262a,.2,1.5,.15,p);sph(.07,0x22262a,.2,1.76,.18,p);
    const sp=hfMensch(-.1,0,1.57,9,{s:1.3,muetze:0xf6f6f2,j:0x1f3a68,rock:true},q);armSchwung(sp,'ar',1.7,.35,2.2,0);bewegt(sp.kopf,t=>{sp.kopf.rotation.y=Math.sin(t*.6)*.3});
    const gl=grp(-1.6,3.1,1.2,q);cyl(.03,.5,0x22262a,0,0,0,gl);const b=cone(.3,.45,0xc8a040,0,-.4,0,gl);bewegt(b,t=>{b.rotation.z=Math.sin(t*1.4)*.15});R.k(-6.2,-1.2,2.75)}
  /* Flaggenmast am Wasser: die Hafenflagge senkt sich zum Gruß und steigt wieder; eine Frau holt die Leine */
  {const q=grp(6.2,0,-5.2,g);box(1.2,.5,1.2,HFF.kaiH,0,.25,0,q,true);cyl(.1,9.6,0xf2f0ea,0,5,0,q,true);sph(.18,HFF.gelb,0,9.9,0,q);cyl(.03,9,0x8a8e92,.16,4.8,0,q);const f=grp(0,8.8,0,q);box(1.9,1.2,.04,0x1f3a68,1,0,0,f);box(1.9,.18,.05,0xf6f6f2,1,-.1,0,f);box(1.9,.1,.05,0xf6f6f2,1,.16,0,f);const so=cyl(.2,.05,HFF.gelb,1.4,.34,.03,f);so.rotation.x=1.57;
    bewegt(f,t=>{const d=Math.max(0,Math.sin(t*.32));f.position.y=8.8-d*d*6.2;f.rotation.y=Math.sin(t*2.1)*.12});
    const w=hfMensch(.9,.6,-1.2,10,{s:1.3,j:0xc8342a,h:0x2a2a3a,muetze:0x1f3a68},q);w.ar.rotation.x=-2.5;w.al.rotation.x=-2.2;bewegt(w.ar,t=>{const d=Math.max(0,Math.sin(t*.32));w.ar.rotation.x=-2.6+d*.9+Math.sin(t*2)*.05;w.al.rotation.x=-2.3+d*.7});R.k(6.2,-5.2,.9);R.k(7.1,-4.6,.5)}
  /* Gäste winken den Schiffen zu (nach Osten), Bänke mit Blick zum Wasser */
  [[3.6,-2.6,1.3,11,{gast:1}],[4.8,-.8,1.5,12,{gast:1,s:1}],[5.4,1.2,1.6,13,{gast:1,ruck:HFB[5]}],[3.4,.4,1.4,14,{s:1}],[7.6,-1.6,1.57,15,{gast:1,fernglas:1}]].forEach((p,i)=>{const m=hfR(R,p[0],p[1],p[2],p[3],p[4]);if(i<4)armSchwung(m,i%2?'al':'ar',2.8,.45,4+i*.4,i)});
  [[7.6,3.6],[3.2,5.4]].forEach((p,i)=>{const q=R.P(p[0],p[1]);hfBank(q[0],q[1],1.57+R.ry);if(!i){hfMensch(p[0],p[1]-.5,1.57,16,{sitzt:1,y:.67,gast:1,hr:0xd8d8d0},g);const m=hfMensch(p[0],p[1]+.6,1.57,17,{sitzt:1,y:.67,gast:1},g);armSchwung(m,'ar',2.4,.4,3.6,0)}});
  /* Rand: Blumenbeete, Büsche, Linden, Laternen */
  [[-9,-6],[9.4,-6.4]].forEach((p,i)=>{const q=R.P(p[0],p[1]);baum(q[0],q[1],i,.9)});[[-3.4,7.6],[8.6,6.6]].forEach(p=>{const q=R.P(p[0],p[1]);hfLaterne(q[0],q[1])});
  for(let i=0;i<32;i++){const a=i/32*6.283,x=Math.cos(a)*10.2,z=Math.sin(a)*10.2;if(z>2&&Math.abs(x)<3.6)continue;const q=R.P(x,z);if(i%4===0)hfBusch(q[0],q[1],.8);else lbBlume(R,x,z,i)}
  {const c=R.P(2,-3);hfMoewe(c[0],c[1],6,12,3,-.34)}}
/* Eis in der Hand (Arm a der Figur m) oder Fischbrötchen */
function lbEssen(m,arm,art){const h=grp(0,-.8,.22,m[arm]);if(art){sph(.15,0xd8a860,0,0,0,h,1.6,.55,.8);box(.36,.05,.14,0xe8b0a0,0,.06,0,h);box(.3,.03,.16,0x6aa84a,0,.1,0,h)}else{const c=cone(.09,.3,0xd8a860,0,0,0,h);c.rotation.x=Math.PI;sph(.12,[0xf2a0c0,0xf6f0d8,0x8a5a3a][m.g.id%3],0,.18,0,h)}return h}
/* ---------- Hafencafé: Backsteinhaus mit großen Fenstern und Markise, Terrasse mit Tischen und Sonnenschirmen, Gäste mit Eis und Fischbrötchen, Kellnerin mit Tablett, Möwe wartet auf Krümel, Blumenkästen ---------- */
function ortHafencafe(){const R=rahmen('Hafencafé'),g=R.g;
  R.sch(0,0,11.6,0xbcb4a6,.09);{const t=grp(0,0,-1.6,g);box(12.4,.1,8.4,0xa87a4a,0,.14,0,t);for(let i=0;i<14;i++)box(.04,.02,8.3,0x8a6038,-6+i*.92,.2,0,t)}
  /* Backsteinhaus, zwei Geschosse, Kupferdach; unten große Fenster mit weißen Rahmen, grüne Tür, Markise; oben Fenster mit Blumenkästen */
  {const q=grp(0,0,-9,g),W=12.4,D=5,H=6.6;box(W,H,D,HFF.ziegel,0,H/2,0,q,true);box(W+.1,.5,D+.1,HFF.kaiD,0,.25,0,q);box(W+.1,.2,D+.1,HFF.ziegelD,0,3.3,0,q);deDach(q,0,H,0,W,D,2.4,HFF.kupfer,HFF.ziegel);
    [-4.4,-2,2,4.4].forEach(x=>{box(2.1,2.3,.1,0xf6f2ea,x,1.75,D/2+.02,q);box(1.86,2.06,.12,0x6a8aa0,x,1.75,D/2+.03,q);box(.06,2.06,.14,0xf6f2ea,x,1.75,D/2+.04,q)});box(1.5,2.7,.14,HFF.gruenD,0,1.35,D/2+.04,q);box(1.9,.3,.2,HFF.ziegelD,0,2.85,D/2+.06,q);
    for(let i=0;i<10;i++){const m=box(1.24,.08,1.9,i%2?HFF.weiss:0x2f6aa8,-5.6+i*1.24,3.05,D/2+.85,q);m.rotation.x=.38}box(12.4,.24,.1,0x2f6aa8,0,2.7,D/2+1.72,q);
    [-4.6,-1.6,1.6,4.6].forEach(x=>{box(1.1,1.5,.1,0xeae2d0,x,4.9,D/2+.02,q);box(.86,1.26,.12,HFF.glas,x,4.9,D/2+.03,q);box(1.2,.3,.36,0x8a5a32,x,4,D/2+.2,q);for(let k=0;k<4;k++)sph(.15,[0xe8605a,0xf2c02a,0xf6f6f2,0xd84a8a][(k+Math.round(x))&3],x-.42+k*.28,4.25,D/2+.22,q)});
    [-1,1].forEach(s=>{const sd=grp(s*W/2,0,0,q);sd.rotation.y=s*1.57;deFenster(sd,0,1.9,.02,1,1.6,0xeae2d0,HFF.glas);deFenster(sd,0,4.9,.02,1,1.4,0xeae2d0,HFF.glas)});
    const hz=grp(0,0,-D/2,q);hz.rotation.y=Math.PI;[-3,0,3].forEach(x=>{deFenster(hz,x,1.9,.02,1,1.6,0xeae2d0,HFF.glas);deFenster(hz,x,4.9,.02,1,1.4,0xeae2d0,HFF.glas)});
    cyl(.07,2.2,0xd8d8d0,4.6,H+2.1,-.2,q);const f=grp(4.6,H+2.9,-.2,q);box(1.2,.7,.03,0x2f6aa8,.6,0,0,f);box(1.2,.14,.04,0xf6f6f2,.6,0,0,f);bewegt(f,t=>{f.rotation.y=Math.sin(t*1.8)*.3});
    R.kasten(0,-9,12.6,5.2,0)}
  /* Kellnerin drinnen sichtbar hinter dem Fenster am Tresen */
  /* Tische mit Sonnenschirmen, Stühle, Gäste */
  const TI=[[-4.4,-2.6],[0,-2.8],[4.4,-2.6],[-4.4,1.2],[4.4,1.3]];
  TI.forEach((p,k)=>{const q=grp(p[0],.19,p[1],g);cyl(.65,.06,0xf6f6f2,0,.95,0,q,true);cyl(.06,.95,0x4a4e52,0,.47,0,q);cyl(.3,.05,0x4a4e52,0,.03,0,q);cyl(.04,2.6,0xd8d8d0,0,1.3,0,q);
    const sc=grp(0,2.6,0,q);cone(1.7,.7,[0x2f6aa8,0xc8342a,0x2f8a4a][k%3],0,.05,0,sc,true);cone(1.72,.25,0xf6f6f2,0,-.3,0,sc);bewegt(sc,t=>{sc.rotation.z=Math.sin(t*.8+k)*.025});
    [[-1,0],[1,0],[0,1]].forEach(c=>{const s=grp(c[0]*1.05,0,c[1]*1.05,q);s.rotation.y=Math.atan2(-c[0],-c[1]);box(.5,.06,.5,0xf6f6f2,0,.6,0,s);box(.5,.5,.05,0xf6f6f2,0,.85,-.24,s);[[-.2,-.2],[.2,-.2],[-.2,.2],[.2,.2]].forEach(l=>box(.04,.6,.04,0x8a8e92,l[0],.3,l[1],s))});
    box(.22,.02,.22,0xf6f6f2,.2,1,-.1,q);cyl(.06,.14,0xf6f6f2,-.2,1.05,.1,q);R.k(p[0],p[1],1.2)});
  [[0,0,1.57,20,{gast:1,sitzt:1,y:.73}],[0,1,-1.57,21,{gast:1,sitzt:1,y:.73,s:1}],[1,0,1.57,22,{sitzt:1,y:.73,gast:1}],[1,1,-1.57,23,{sitzt:1,y:.73,hr:0xd8d8d0,gast:1}],[2,2,Math.PI,24,{sitzt:1,y:.73,s:1}],[3,0,1.57,25,{sitzt:1,y:.73,gast:1}],[3,1,-1.57,26,{sitzt:1,y:.73,gast:1,s:1}],[4,2,Math.PI,27,{sitzt:1,y:.73,gast:1}]].forEach((p,i)=>{const t=TI[p[0]],off=[[-1.05,0],[1.05,0],[0,1.05]][p[1]],m=hfMensch(t[0]+off[0],t[1]+off[1],p[2]+(p[1]===2?0:0),p[3],p[4],g);m.g.position.y+=.19;
    lbEssen(m,'ar',i%2);if(i%3===0)armSchwung(m,'ar',1.9,.35,1.4,i);else m.ar.rotation.x=-1.2;if(i===4)bewegt(m.kopf,t=>{m.kopf.rotation.y=Math.sin(t*.9)*.5})});
  /* Kellnerin mit Tablett geht zwischen den Tischen hin und her */
  {const m=hfLaeufer(R,[[-2.2,-5.2],[2.2,-5.2],[2.2,-.4],[0,1.8],[-2.2,-.4]],.9,0,28,{s:1.3,j:0x22262a,rock:true});const tb=grp(0,-.85,.35,m.ar);cyl(.42,.04,0xc8ccd0,0,0,0,tb);cyl(.07,.2,0xf6f6f2,.15,.1,0,tb);cyl(.06,.16,0x8a5a3a,-.15,.08,.1,tb);m.ar.rotation.x=-1.45;box(.7,.8,.04,0xf6f6f2,0,1.25,.24,m.g)}
  /* Möwe wartet auf dem Pfosten am Tisch auf Krümel, Krümel am Boden */
  {const q=grp(6.4,0,-1.2,g);cyl(.12,1.1,HFF.holzD,0,.55,0,q,true);const m=hfMoeweSitzt(q,0,1.1,0,-1.9);bewegt(m,t=>{m.rotation.y=-1.9+Math.sin(t*1.1)*.5});R.k(6.4,-1.2,.3);for(let i=0;i<6;i++)R.i('box',4.8+i*.2,.21,-.6+(i%3)*.2,.06,.03,.06,0xd8a860,i)}
  /* Eiswagen mit Schirm, Eisverkäufer, Kind leckt Eis */
  {const q=grp(-8,0,3.6,g);q.rotation.y=.7;box(2,1,1.1,0xf6f6f2,0,.75,0,q,true);box(2.04,.3,1.14,0xf2a0c0,0,.7,0,q);[-.7,.7].forEach(x=>{const r=cyl(.25,.12,0x22262a,x,.25,.58,q);r.rotation.x=1.57;const r2=cyl(.25,.12,0x22262a,x,.25,-.58,q);r2.rotation.x=1.57});for(let i=0;i<4;i++)cyl(.14,.1,[0xf2a0c0,0xf6f0d8,0x8a5a3a,0xf2c02a][i],-.6+i*.4,1.3,0,q);
    cyl(.04,2.4,0xd8d8d0,.8,1.6,0,q);cone(1.1,.5,0xf2c02a,.8,2.8,0,q);const v=hfMensch(0,-1,0,29,{s:1.3,j:0xf6f6f2,matrose:1},q);v.ar.rotation.x=-1.3;R.kasten(-8,3.6,2.4,2.6,.7)}
  /* Fischbrötchen-Bude mit Klappe, Verkäuferin, Fisch-Modell auf dem Dach, Gast wartet */
  {const q=grp(7.4,0,6,g);q.rotation.y=-1.9;box(2.6,1.1,2,0xf6f6f2,0,.55,0,q,true);box(2.6,.12,2.1,0x2f6aa8,0,1.12,0,q);box(2.6,2.4,.1,0xf6f6f2,0,2.3,-.95,q,true);[-1,1].forEach(x=>box(.1,2.4,2,0xf6f6f2,x*1.25,2.3,0,q,true));box(2.6,.5,.1,0xf6f6f2,0,3.25,.95,q);box(2.8,.12,2.3,0x2f6aa8,0,3.55,0,q);const k=box(2.7,.06,1,0x2f6aa8,0,3.3,1.45,q);k.rotation.x=-.35;
    const f=grp(0,4.05,0,q);sph(.5,0x8aa0b0,0,0,0,f,1.8,.7,.45);cone(.4,.6,0x8aa0b0,-1.1,0,0,f).rotation.z=1.57;sph(.09,0x1a1a1e,.65,.1,.18,f);sph(.09,0x1a1a1e,.65,.1,-.18,f);for(let i=0;i<4;i++)box(.18,.3,.3,0x5a90c8,-.6+i*.35,1.6,-.85,q);const v=hfMensch(0,-.3,0,31,{s:1.3,j:0xf6f6f2,muetze:0x2f6aa8},q);v.ar.rotation.x=-1.2;R.kasten(7.4,6,2.9,2.4,-1.9)}
  {const m=hfR(R,5.2,6.8,1.3,32,{gast:1,s:1.3});lbEssen(m,'ar',1);armSchwung(m,'ar',1.9,.3,1.3,0)}
  {const d=grp(-1.6,.19,-.6,g);d.rotation.y=.4;R.k(-1.6,-.6,.6);const h=svVier(d,{f:0x8a5a32,b:0xc89a6a,h:.55,bl:.55,bh:.26,bw:.22,lr:.06,huf:0x3a2418,nl:.2,nr:.14,na:.4,hr:.2,hl:1.4,ht:.1,sc:0x3a2418,ohr:[.9,'haengt'],sl:.5,liegt:1});leben(h);cyl(.22,.1,0x2f6aa8,-1.2,.24,.2,g)}
  {const k=hfR(R,-6,5.8,2.6,30,{s:1});lbEssen(k,'ar',0);armSchwung(k,'ar',2.2,.25,2.6,0)}
  /* Blumenkästen am Rand der Terrasse */
  [[-6.3,-4.2,1.57],[-6.3,-.6,1.57],[6.3,-4.4,1.57],[-4.8,2.9,0],[4.8,2.9,0]].forEach((p,i)=>{const q=grp(p[0],0,p[1],g);q.rotation.y=p[2];box(2.6,.55,.6,0x8a5a32,0,.4,0,q,true);for(let k=0;k<6;k++){sph(.2,0x4a9a44,-1+k*.4,.78,0,q,1,.8,1);sph(.13,[0xe8605a,0xf2c02a,0xf6f6f2,0xd84a8a][(k+i)%4],-1+k*.4,.95,0,q)}R.kasten(p[0],p[1],2.7,.7,p[2])});
  /* Rand: Bäume, Büsche, Fahrräder, Laterne */
  [[-9.6,-6.6],[9.4,-5.4]].forEach((p,i)=>{const q=R.P(p[0],p[1]);baum(q[0],q[1],i,.9)});{const q=R.P(7.6,4.8);hfLaterne(q[0],q[1])}
  {const q=grp(8.6,0,1.8,g);q.rotation.y=1.3;euFahrrad(0,0,0,HFB[2],q);euFahrrad(0,.8,0,HFB[7],q);R.kasten(8.6,1.8,2.2,1.8,1.3)}
  for(let i=0;i<30;i++){const a=i/30*6.283,x=Math.cos(a)*11.1,z=Math.sin(a)*11.1;if(z>2&&Math.abs(x)<3.6)continue;const q=R.P(x,z);if(i%3===0)hfBusch(q[0],q[1],.8);else if(i%3===1)hfGras(q[0],q[1],.9);else lbBlume(R,x,z,i)}
  {const c=R.P(0,-2);hfMoewe(c[0],c[1],7,10,4,.36)}}

/* ---------- Zwischen den Orten der Landungsbrücken: alter Hafenkran als Denkmal, Lindengruppen, Sitzecken mit Laterne, Ankerplatz, Picknick (gegen kahle Wiesen) ---------- */
function lbKran(x,z,ry){const g=grp(x,0,z);g.rotation.y=ry;box(5.2,.8,5.2,HFF.ziegel,0,.4,0,g,true);box(5.4,.14,5.4,HFF.kaiH,0,.85,0,g);const C=0x8a2a22,D=0x3a3e44;
  [[-1.6,-1.6],[1.6,-1.6],[-1.6,1.6],[1.6,1.6]].forEach(p=>deStab(g,[p[0],.9,p[1]],[p[0]*.55,4.6,p[1]*.55],.16,C));[-1,1].forEach(s=>{deStab(g,[s*1.6,.9,-1.6],[s*1.6,.9,1.6],.1,C);deStab(g,[-1.6,.9,s*1.6],[1.6,.9,s*1.6],.1,C);deStab(g,[s*1.6,.9,-1.6],[s*.88,3,.88],.06,C)});
  const t=grp(0,4.6,0,g);cyl(1.2,.3,D,0,0,0,t);box(2.6,2.2,2.2,C,-.3,1.3,0,t,true);box(2.64,.7,2.24,HFF.glas,.1,1.6,0,t);deDach(t,-.3,2.4,0,2.8,2.4,.6,D,C);box(1.4,1.4,1.8,D,-2.1,.9,0,t);
  const a=[[.8,.6,.5],[.8,.6,-.5],[.8,1.4,0]],b=[[10,7.6,.15],[10,7.6,-.15],[10,7.9,0]];a.forEach((p,i)=>deStab(t,p,b[i],.08,C));for(let i=1;i<8;i++){const f=i/8,q=a.map((p,k)=>[p[0]+(b[k][0]-p[0])*f,p[1]+(b[k][1]-p[1])*f,p[2]+(b[k][2]-p[2])*f]);deStab(t,q[0],q[1],.04,C);deStab(t,q[0],q[2],.04,C);deStab(t,q[1],q[2],.04,C)}
  deStab(t,[10,7.6,0],[10,3,0],.03,0x22262a);const h=grp(10,3,0,t);box(.5,.4,.3,HFF.gelb,0,-.2,0,h);const hk=new THREE.Mesh(new THREE.TorusGeometry(.2,.06,5,8,Math.PI*1.4),mat(0x22262a));hk.position.y=-.6;h.add(hk);
  hfMoeweSitzt(t,9.8,7.95,0,0);sperrKasten(x,z,5.4,5.4,ry);return g}
function lbZwischen(){let ns=16122026;const nr=()=>{ns=(ns*16807)%2147483647;return(ns-1)/2147483646};const L=[];
  const frei=(x,z,r)=>gebAn(x,z)==='LB'&&z<GRENZE.z1-7&&x<GRENZE.x1-6&&wegAbstand(x,z)>r+1.4&&!imSee(x,z,r+3)&&EXTRAZONEN.every(e=>Math.hypot(e.x-x,e.z-z)>e.r+r+2)&&!vorOrt(x,z,1)&&L.every(p=>Math.hypot(p[0]-x,p[1]-z)>p[2]+r+3)&&!colliders.some(c=>Math.hypot(c.x-x,c.z-z)<c.r+r)&&!sperrKaesten.some(k=>Math.hypot(k.x-x,k.z-z)<Math.hypot(k.hb,k.ht)+r);
  const setze=(r,n,fn)=>{let k=0,t=0;while(k<n&&t++<900){const x=50+nr()*128,z=104+nr()*90;if(!frei(x,z,r))continue;L.push([x,z,r]);fn(x,z,zumWeg(x,z),k);k++}};
  /* alter Hafenkran als Denkmal (Blickfang) */
  setze(6,1,(x,z,ry)=>{lbKran(x,z,ry+Math.PI*.75);for(let i=0;i<10;i++){const a=i/10*6.283;hfGras(x+Math.cos(a)*3.6,z+Math.sin(a)*3.6,.9)}});
  /* Lindengruppen mit Büschen und Blumen */
  setze(5,11,(x,z,ry,k)=>{for(let i=0;i<3;i++){const a=i*2.1+k,q=2.4+(i%2)*.8;baum(x+Math.cos(a)*q,z+Math.sin(a)*q,(i+k)%3===2?1:0,.85+((i+k)%3)*.12)}for(let i=0;i<4;i++){const a=i*1.57+.8+k;hfBusch(x+Math.cos(a)*4.2,z+Math.sin(a)*4.2,.75)}for(let i=0;i<6;i++){const a=i*1.05+k*.3;blumeI(x+Math.cos(a)*1.2,z+Math.sin(a)*1.2,i)}});
  /* Sitzecken: zwei Bänke, Laterne mit Möwe, Leute, Blumenkübel */
  setze(4,4,(x,z,ry,k)=>{const c=Math.cos(ry),s=Math.sin(ry),P=(a,b)=>[x+a*c+b*s,z-a*s+b*c];scheibe(x,z,3.4,0xc4beb2,.09);[[-1.6,0,ry+1.57],[1.6,0,ry-1.57]].forEach((p,i)=>{const q=P(p[0],p[1]);hfBank(q[0],q[1],p[2]);const m=hfMensch(q[0],q[1],p[2],40+k*2+i,{sitzt:1,y:.67,gast:1,s:i?1.3:1},scene);if(i)armSchwung(m,'ar',1.6,.3,1.5,k)});
    const l=P(0,-2.4);hfLaterne(l[0],l[1]);hfMoeweSitzt(scene,l[0]-.7,4.25,l[1],ry);const kb=P(0,2.6);kuebel(kb[0],kb[1])});
  /* Ankerplatz: alter Anker, Poller mit Kette, Kinder klettern */
  setze(3.5,2,(x,z,ry,k)=>{const g=grp(x,0,z);g.rotation.y=ry;box(2.2,.5,1.4,HFF.kaiH,0,.25,0,g,true);const a=grp(0,.5,0,g);cyl(.15,3,0x2a2e32,0,1.7,0,a);const r=new THREE.Mesh(new THREE.TorusGeometry(.34,.08,6,12),mat(0x2a2e32));r.position.y=3.4;a.add(r);box(1.6,.16,.16,0x2a2e32,0,2.8,0,a);const b=new THREE.Mesh(new THREE.TorusGeometry(1.1,.15,6,14,Math.PI),mat(0x2a2e32));b.rotation.z=Math.PI;b.position.y=1.3;a.add(b);[-1,1].forEach(q=>cone(.22,.46,0x2a2e32,q*1.1,1.18,0,a).rotation.z=-q*.7);kreis(x,z,1.3);
    [[-2.4,1.6],[2.4,1.6],[0,2.8]].forEach(p=>{const q=[x+p[0]*Math.cos(ry)+p[1]*Math.sin(ry),z-p[0]*Math.sin(ry)+p[1]*Math.cos(ry)];hfPoller(q[0],q[1])});const m=hfMensch(1.2,1.4,-.6,44+k,{s:1},g);kreis(x+1.2*Math.cos(ry)+1.4*Math.sin(ry),z-1.2*Math.sin(ry)+1.4*Math.cos(ry),.5);armSchwung(m,'al',2.4,.4,3.4,k)});
  /* Picknickdecke mit Familie, Korb */
  setze(3.5,2,(x,z,ry,k)=>{const g=grp(x,0,z);g.rotation.y=ry+.4;box(3,.04,2.2,[0xe8605a,0x4a90c8][k],0,.1,0,g);for(let i=0;i<4;i++)box(.18,.045,2.2,0xf6f6f2,-1.2+i*.8,.11,0,g);korb(.8,-.5,0xe8605a,g);[[-.8,.3,0,46+k,{sitzt:1,y:.2,gast:1}],[.2,.6,Math.PI*.8,47+k,{sitzt:1,y:.2,s:1}]].forEach((p,i)=>{const m=hfMensch(p[0],p[1],p[2],p[3],p[4],g);if(i)armSchwung(m,'ar',1.8,.4,2.8,k)});kreis(x,z,1.8)});
  window.__lbZw=L.length}

function etappeLB(){[ortLandungsbruecken,ortBarkassen,ortAussicht,ortBegruessung,ortHafencafe].forEach(f=>{try{f()}catch(e){console.error('Fehler in '+f.name+':',e)}});LB_GANG.forEach(q=>hfGang(q.x,q.z,q.h));try{lbZwischen()}catch(e){console.error('Fehler in lbZwischen:',e)}}
/* ---------- Teil sb.js ---------- */
/* ==================== Gebiet Schleuse und Binnenhafen (5 Orte, Kürzel sb) ==================== */
/* Lokale Koordinaten je Ort: +z zeigt zum Stichweg (Eingang). Schiffe zeigen nach +x (Bug vorn). */
/* Gedrehter Rahmen im Ort: Gruppe g liegt bei (x0,z0) im Ort und ist um th gedreht; Q(u,v) rechnet in Ortskoordinaten um, W(u,v) in Weltkoordinaten */
function sbKai(R,th,x0,z0){const g=grp(x0,0,z0,R.g);g.rotation.y=th;const c=Math.cos(th),s=Math.sin(th),Q=(u,v)=>[x0+u*c+v*s,z0-u*s+v*c];
  return {g,Q,th,
    k:(u,v,r)=>{const q=Q(u,v);R.k(q[0],q[1],r)},
    kasten:(u,v,w,d,rot)=>{const q=Q(u,v);R.kasten(q[0],q[1],w,d,(rot||0)+th)},
    linie:(a,b,c2,d,r)=>{const p=Q(a,b),q=Q(c2,d);R.linie(p[0],p[1],q[0],q[1],r)},
    i:(k,u,y,v,sx,sy,sz,col,ry)=>{const q=Q(u,v);R.i(k,q[0],y,q[1],sx,sy,sz,col,(ry||0)+th)},
    W:(u,v)=>{const q=Q(u,v);return R.P(q[0],q[1])}}}
/* Kanal: Die Welt sperrt ihn mit einer dicken Kapsel auf der Mittellinie (Halbmesser etwa 5,15). An einer eigenen Brücke wird die Kapsel in der Nähe durch zwei dünne Uferlinien
   mit einer Lücke für die Brücke ersetzt. (cx,cz) Brückenmitte, (ax,az) Wegrichtung, hb halbe freie Breite (alles Welt). Das offene Wasser daneben sperrt die Engine (Farbe WASSER). */
function sbLuecke(cx,cz,ax,az,hb){const al=Math.hypot(ax,az)||1,ux=ax/al,uz=az/al,qd=(x,z)=>Math.abs((x-cx)*uz-(z-cz)*ux),neu=[];let n0=0;
  sperrLinien.forEach(l=>{const mx=(l.x1+l.x2)/2,mz=(l.z1+l.z2)/2;if(!(l.r>4.4&&l.r<6.5)||Math.hypot(mx-cx,mz-cz)>10){neu.push(l);return}n0++;
    const dx=l.x2-l.x1,dz=l.z2-l.z1,L=Math.hypot(dx,dz)||1,n=Math.max(1,Math.ceil(L/.3)),o=l.r-.15;
    [-1,1].forEach(sg=>{const nx=-dz/L*sg*o,nz=dx/L*sg*o,ax2=l.x1+nx,az2=l.z1+nz,bx=l.x2+nx,bz=l.z2+nz;let a=null;
      for(let i=0;i<=n;i++){const u0=i/n,um=(i+.5)/n,px=ax2+(bx-ax2)*um,pz=az2+(bz-az2)*um,frei=i<n&&qd(px,pz)>hb;
        if(frei&&a===null)a=u0;if((!frei||i===n)&&a!==null){if(u0>a)neu.push({x1:ax2+(bx-ax2)*a,z1:az2+(bz-az2)*a,x2:ax2+(bx-ax2)*u0,z2:az2+(bz-az2)*u0,r:.15});a=null}}})});
  sperrLinien.length=0;neu.forEach(l=>sperrLinien.push(l));BRUECKEN.push([cx,cz,10]);return n0}
/* kurzer Fußweg (Welt); er zählt danach auch für wegAbstand(), damit Landschaft und Zwischenflächen ihn frei lassen */
function sbWeg(pts,w){weg(pts,w);spl(pts,1.5).forEach(p=>{const k=Math.floor(p[0]/10)+'|'+Math.floor(p[1]/10);if(!RASTER.has(k))RASTER.set(k,[]);RASTER.get(k).push([p[0],p[1],w])})}
/* Stelle in der Nähe eines Hindernisses (Linie)? */
function sbAnLinie(x,z,r){return sperrLinien.some(q=>{const vx=q.x2-q.x1,vz=q.z2-q.z1,l=vx*vx+vz*vz||1;let t=((x-q.x1)*vx+(z-q.z1)*vz)/l;t=t<0?0:t>1?1:t;return Math.hypot(q.x1+vx*t-x,q.z1+vz*t-z)<q.r+r})}
/* sanftes Schaukeln eines Schiffs auf dem Wasser */
function sbSchaukel(g,ph,a){g.userData.keep=1;a=a||1;const y0=g.position.y;g.rotation.order='YXZ';bewegt(g,t=>{g.position.y=y0+Math.sin(t*1.1+ph)*.05*a;g.rotation.x=Math.sin(t*.8+ph)*.02*a;g.rotation.z=Math.sin(t*.65+ph)*.014*a})}
/* Fahne am Heck, flattert */
function sbWimpel(par,x,y,z,col,h){const g=grp(x,y,z,par);h=h||1.6;cyl(.04,h,0xd8d8d0,0,h/2,0,g);const f=grp(0,h-.3,0,g);const c=cone(.26,1.05,col,-.52,0,0,f);c.rotation.z=Math.PI/2;c.scale.z=.12;bewegt(f,t=>{f.rotation.y=Math.sin(t*2.4+x)*.35});return g}
/* Rettungsring (orange-weiß), Ebene x-y */
const SB_RING=new THREE.TorusGeometry(.55,.16,6,14);
function sbRing(par,x,y,z,ry,s){const g=grp(x,y,z,par);g.rotation.y=ry||0;s=s||1;const r=new THREE.Mesh(SB_RING,mat(0xf26a2a));r.scale.setScalar(s);g.add(r);for(let i=0;i<4;i++){const b=box(.2*s,.36*s,.4*s,0xf6f6f2,Math.cos(i*1.571+.785)*.55*s,Math.sin(i*1.571+.785)*.55*s,0,g);b.rotation.z=i*1.571+.785}return g}
/* Seil zwischen zwei Punkten, die sich bewegen (Gruppe par); setz(a,b) mit [x,y,z] */
function sbSeil(par,r,col){const c=cyl(r,1,col,0,0,0,par),UP=new THREE.Vector3(0,1,0),d=new THREE.Vector3();c.userData.keep=1;
  return {c,setz:(a,b)=>{d.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]);const L=d.length()||.01;c.position.set((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2);c.scale.y=L;c.quaternion.setFromUnitVectors(UP,d.normalize())}}}
/* Binnenschiff (Motorgüterschiff), zeigt nach +x: Rumpf mit roter Wasserlinie, Laderaum mit Süll (offen mit Ladung l, sonst mit Lukendeckeln), Steuerhaus hinten mit Fensterband,
   Positionslichter (Backbord rot links, Steuerbord grün rechts), Topplicht, Anker am Bug */
function sbFrachter(par,L,B,f,l){const g=grp(0,0,0,par),H=1.25;hfRumpf(g,L,B,H,f,HFF.rot);
  const hs=-L/2+(L>14?3.8:3),he=L/2-L*.22-.2,hl=he-hs,hx=(hs+he)/2;
  [-1,1].forEach(s=>box(hl,.45,.16,0x3a3e44,hx,H+.22,s*(B/2-.35),g));[-1,1].forEach(s=>box(.16,.45,B-.7,0x3a3e44,hx+s*hl/2,H+.22,0,g));
  if(l!=null){box(hl-.2,.3,B-.9,l,hx,H+.2,0,g);for(let i=0;i<5;i++)sph(.9,l,hx-hl/2+1.1+i*(hl-2.2)/4,H+.32,0,g,1.5,.42,1.1);for(let i=0;i<3;i++)box(1.3,.14,B-.6,0x2f6a4a,hs+.75,H+.52+i*.16,0,g)}
  else for(let i=0;i<4;i++)box(hl/4-.08,.32,B-.6,0x2f6a4a,hs+hl/8+i*hl/4,H+.5,0,g);
  const st=grp(-L/2+1.6,H,0,g),w=B-1.1;box(2.4,1,B-.5,0xf2f0ea,0,.5,0,st,true);box(1.7,1.3,w,0xf2f0ea,.2,1.65,0,st,true);box(1.74,.5,w+.04,HFF.glas,.2,1.85,0,st);box(2.1,.12,w+.3,0x22262a,.2,2.36,0,st);
  foLeucht(st,gBox,0xff2a2a,.6,1.9,-w/2-.06,.24,.2,.08);foLeucht(st,gBox,0x2ad84a,.6,1.9,w/2+.06,.24,.2,.08);cyl(.04,1.2,0xd8d8d0,-.2,3,0,st);foLeucht(st,gSph,0xfffff0,-.2,3.65,0,.1);
  [-1,1].forEach(s=>{const k=box(.5,.6,.08,0x22262a,L/2-L*.22+.4,H*.6,s*(B/2-L*.04),g);k.rotation.y=-s*.35});
  [-.6,.6].forEach(z=>{const p=hfPoller(hs-.5,z*(B/2-.4),g);p.position.y=H;p.scale.setScalar(.55)});return {g,st,H,hs,he}}

/* ---------- Schleuse: Kammer im Kanal mit zwei Stemmtor-Paaren (Untertor und Obertor), ein Binnenschiff wird langsam gehoben und gesenkt (Wasserstand in der Kammer ändert sich),
   Oberwasser mit Wehr, Steuerhaus mit Schleusenwärterin und Treppe, Signale rot/grün, Poller, Steg neben dem Untertor (begehbar) ---------- */
const SB_KW=0x4f86b8;
function ortSchleuse(){const R=rahmen('Schleuse'),g=R.g,A=-6.8,LO=.22,HI=1.42,X0=-6.2,X1=12.6,BE=0x9a968e,BH=0xc4c0b6;
  const nass=(lx,lz,r)=>{const q=R.P(lx,lz);return imSee(q[0],q[1],r||0)};
  /* Boden: Pflaster am Nordufer und vor dem Steuerhaus, Kaistreifen am Ufer */
  R.sch(0,6.4,7.2,0xb4aea4,.09);for(let ri=1;ri<=6;ri++){const rr=ri*1.1,n=Math.round(rr*6.283/1.05);for(let j=0;j<n;j++){const a=j/n*6.283+ri*.4;R.i('box',Math.cos(a)*rr,.1,6.4+Math.sin(a)*rr,.78,.04,.48,[0xa8a298,0xbcb6ac,0x9a948a,0xc4bcae][(j+ri)%4],-a)}}
  for(let x=-13;x<=13;x+=.9){if(x*x+1>196||Math.abs(x+10)<3.4||nass(x,-.9,.45))continue;R.i('box',x,.1,-.9,.8,.05,.9,[0xb4aea4,0xa8a298][Math.round(x*1.2)&1])}
  /* Kammer: Wände aus Beton mit Abdeckstein und gelber Kante, Steigleitern, Poller oben */
  const WL=X1-X0,WX=(X0+X1)/2;
  [-1,1].forEach(s=>{const zc=A+s*4.4;box(WL,1.7,.8,BE,WX,.85,zc,g,true);box(WL+.1,.12,.96,BH,WX,1.76,zc,g);box(WL,.05,.07,HFF.gelb,WX,1.84,zc-s*.44,g);
    for(let x=-4.5;x<=4.6;x+=3){for(let k=0;k<5;k++)R.i('box',x,.3+k*.32,zc-s*.42,.5,.05,.06,0x3a3e44);[-.25,.25].forEach(q=>R.i('box',x+q,.95,zc-s*.42,.05,1.5,.06,0x3a3e44))}
    [-3,0,3,9].forEach(x=>{const p=hfPoller(x,zc,g);p.position.y=1.82;p.scale.setScalar(.7)});
    /* Torhäuschen (Antrieb der Tore) an beiden Häuptern */
    [-6,6].forEach(x=>{box(1.3,.9,1,0xd8d2c4,x,2.27,zc,g);box(1.5,.12,1.2,HFF.kupferD,x,2.78,zc,g);box(.5,.5,.06,HFF.glas,x,2.3,zc-s*.52,g)})});
  /* Pegellatte an der Kammerwand (Striche rot-weiß) */
  box(.34,1.6,.04,0xf6f6f2,1.5,.95,A+3.97,g);for(let k=0;k<8;k++)R.i('box',1.5,.25+k*.2,A+3.94,.3,.08,.02,k%2?0xc8342a:0x22262a);
  /* Wasser in der Kammer (bewegt) und Oberwasser zwischen Obertor und Wehr */
  const kw=box(12,1,7.96,SB_KW,0,.5,A,g),ow=box(4.4,HI,7.96,SB_KW,8.4,HI/2,A,g);[kw,ow].forEach(o=>o.userData.keep=1);bewegt(ow,t=>{ow.position.y=HI/2+Math.sin(t*1.7)*.008});
  /* Wehr: schräge Betonrampe, Wasser läuft mit Schaum hinunter */
  {const wg=grp(11.6,.76,A,g);wg.rotation.z=-.583;box(2.4,.3,7.96,BH,0,0,0,wg);box(2.4,.05,7.5,0x8ec0e0,0,.18,0,wg);const fs=[];for(let i=0;i<10;i++)fs.push(sph(.22,0xf6fbff,0,.24,-3+(i%5)*1.5,wg,1.4,.3,1));
    fs.forEach(f=>f.userData.keep=1);bewegt(wg,t=>{fs.forEach((f,i)=>{f.position.x=-1.1+(((t*.8+i*.37)%1)+1)%1*2.3})});
    const ug=grp(12.9,.12,A,g);for(let i=0;i<6;i++)sph(.35,0xf6fbff,0,0,-3+i*1.2,ug,1.2,.35,1);bewegt(ug,t=>{ug.scale.y=1+Math.sin(t*3)*.3})}
  /* Stemmtore: je Haupt zwei Flügel, geschlossen bilden sie ein V gegen das Oberwasser; offen liegen sie an der Kammerwand */
  const tor=(hx,s)=>{const t=grp(hx,0,A+s*3.8,g);t.userData.keep=1;box(4.05,1.95,.32,0x5a4632,2.02,1.03,0,t,true);[.12,1.98].forEach(y=>box(4.05,.14,.36,0x3a3e44,2.02,y,0,t));[.6,2.02,3.4].forEach(x=>box(.1,1.9,.36,0x3a3e44,x,1.03,0,t));
    box(4.05,.06,.56,HFF.holz,2.02,2.09,0,t);for(let i=0;i<4;i++)box(.05,.9,.05,0xf6f6f2,.3+i*1.2,2.55,.24,t);box(4,.05,.05,0xf6f6f2,2.02,3,.24,t);box(1,.14,.14,0x3a3e44,.7,2.3,s*.5,t);return t};
  const TL=[tor(-6,1),tor(-6,-1)],TU=[tor(6,1),tor(6,-1)];
  /* Signale: rot = warten, grün = einfahren (am Untertor nach Osten, am Obertor nach Westen) */
  const sig=(x,zc,ry)=>{const q=grp(x,1.82,zc,g);q.rotation.y=ry;cyl(.07,1.6,0x22262a,0,.8,0,q);box(.42,.95,.3,0x22262a,0,1.75,0,q);const r=foLeucht(q,gSph,0xff3a2a,0,2,.16,.13),gr=foLeucht(q,gSph,0x3ae04a,0,1.52,.16,.13);r.userData.keep=1;gr.userData.keep=1;return [r,gr]};
  const S1=sig(-5,A+4.4,-Math.PI/2),S2=sig(7.2,A-4.4,Math.PI/2);
  /* Binnenschiff in der Kammer: Schiffsführer am Steuerhaus, Matrosin hält die Leine zum Poller auf der Kammerwand */
  const sh=grp(.6,0,A,g),F=sbFrachter(sh,9.4,3.8,0x2a4a7a,null);sh.userData.keep=1;sh.userData.fahrt=1;sbWimpel(sh,-4.6,1.25,0,HFB[1],1.6);
  {const m=hfMensch(.2,.9,Math.PI/2,3,{s:1.3,muetze:0x1f3a68,j:0x1f3a68,y:F.H+.66},sh);armSchwung(m,'ar',.6,.25,1.2,0);const n=hfMensch(2.6,1.05,0,6,{s:1.3,weste:HFF.orange,j:0x2a5a9a,rock:true,y:F.H},sh);n.ar.rotation.x=-1.1;n.al.rotation.x=-.9}
  const seil=sbSeil(g,.04,0xd8c898);
  /* Ablauf (48 s): Untertor offen, schließen, Kammer füllt sich, Obertor offen, schließen, Kammer leert sich */
  const sm=x=>x<=0?0:x>=1?1:x*x*(3-2*x),T=48;
  bewegt(kw,t=>{const u=((t%T)+T)%T,lev=(u<10?LO:u<22?LO+(HI-LO)*sm((u-10)/12):u<36?HI:LO+(HI-LO)*(1-sm((u-36)/12)))+Math.sin(t*1.3)*.012;
    const ou=u<2.5?sm(u/2.5):u<5.5?1:1-sm((u-5.5)/2.5),oo=sm((u-22.5)/2.5)*(1-sm((u-32.5)/2.5));
    kw.scale.y=lev;kw.position.y=lev/2;sh.position.y=lev-.24+Math.sin(t*1.1)*.03;sh.rotation.z=Math.sin(t*.7)*.01;
    TL[0].rotation.y=1.217*(1-ou);TL[1].rotation.y=-1.217*(1-ou);TU[0].rotation.y=1.217*(1-oo);TU[1].rotation.y=-1.217*(1-oo);
    S1[0].scale.setScalar(ou>.5?.001:.13);S1[1].scale.setScalar(ou>.5?.13:.001);S2[0].scale.setScalar(oo>.5?.001:.13);S2[1].scale.setScalar(oo>.5?.13:.001);
    seil.setz([sh.position.x+2.9,sh.position.y+1.62,A+1.5],[3,2.06,A+4.2])});
  /* Steg neben dem Untertor über den Kanal (begehbar, Geländer) */
  const S=sbKai(R,.151,-10,-6),sgr=S.g,SL=14.6;
  {box(5.2,.22,SL,0x6a7a84,0,.24,0,sgr,true);for(let i=0;i<14;i++)box(4.9,.02,.12,0x8a9aa4,0,.36,-SL/2+.6+i*(SL-1.2)/13,sgr);
    [-1,1].forEach(s=>{box(.3,.55,SL,0x2f6a8a,s*2.6,.28,0,sgr,true);for(let i=0;i<13;i++)S.i('cyl',s*2.5,.98,-SL/2+.3+i*(SL-.6)/12,.05,1.1,.05,0x2f6a8a);box(.09,.09,SL,0x2f6a8a,s*2.5,1.55,0,sgr);box(.05,.05,SL,0x2f6a8a,s*2.5,1.02,0,sgr)});
    hfLaterne(-2.6,4.6,sgr).position.y=.55;sbRing(sgr,2.5,1.25,-3.2,1.57,.8);
    S.linie(-2.5,-SL/2-.1,-2.5,SL/2+.1,.15);S.linie(2.5,-SL/2-.1,2.5,SL/2+.1,.15);
    const c=S.W(0,0),a=S.W(0,1);sbLuecke(c[0],c[1],a[0]-c[0],a[1]-c[1],2.8);
    /* Weg vom Südende des Stegs zum Rundweg */
    const e=S.W(0,-SL/2+.3),wp=wegPunkt(e[0],e[1]-5);if(wp)sbWeg([[e[0],e[1]],[(e[0]+wp[0])/2,(e[1]+wp[1])/2],[wp[0],wp[1]]],2.6)}
  /* Steuerhaus: unten Backstein, oben Leitstand mit Glasfront zur Kammer, Wärterin am Pult; Treppe außen */
  {const q=grp(8.6,0,3.6,g);box(4.4,2.6,3.6,HFF.ziegel,0,1.3,0,q,true);box(4.5,.2,3.7,HFF.ziegelD,0,2.6,0,q);[-1.2,1.2].forEach(x=>{box(1,1.1,.1,0xeae2d0,x,1.4,1.82,q);box(.8,.9,.12,HFF.glas,x,1.4,1.83,q)});box(.12,2.2,1,HFF.gruenD,2.22,1.1,0,q);
    box(5.2,.2,4.4,0xd8d2c4,0,2.8,0,q,true);box(4.4,3.6,.16,0xf2f0ea,0,4.7,1.72,q,true);[-1,1].forEach(s=>{box(.16,3.6,3.5,0xf2f0ea,s*2.12,4.7,0,q,true);box(.18,1.3,1.6,HFF.glas,s*2.12,5,-.2,q)});
    box(4.4,1,.16,0xf2f0ea,0,3.4,-1.72,q);glas(4.1,2.4,.06,0,5.1,-1.72,q);[-2.1,-.7,.7,2.1].forEach(x=>box(.12,2.6,.14,0xf2f0ea,x,5.1,-1.74,q));box(5.4,.26,4.6,HFF.kupferD,0,6.63,0,q);box(5.5,.12,4.7,0xf2f0ea,0,6.45,0,q);
    cyl(.04,2,0xd8d8d0,1.6,7.7,1,q);box(.8,.06,.06,0xd8d8d0,1.6,8.4,1,q);box(2.2,.9,.6,0x4a5a6a,0,3.35,-1.1,q);[-.6,.6].forEach(x=>{const b=box(.6,.4,.05,0x6ac0f0,x,4.05,-1.25,q);b.rotation.x=-.4});
    const w=hfMensch(0,-.2,Math.PI,9,{s:1.3,j:0x1f3a68,h:0x2a2a3a,y:2.9},q);armSchwung(w,'ar',1.2,.25,1.1,0);bewegt(w.kopf,t=>{w.kopf.rotation.y=Math.sin(t*.4)*.4});
    for(let i=0;i<8;i++)box(1.2,.12,.46,0x6a6e72,-3.1,(i+1)*.35,3.4-i*.44,q,true);[-1,1].forEach(s=>{deStab(q,[-3.1+s*.62,.1,3.7],[-3.1+s*.62,2.9,.1],.06,0x3a3e44);deStab(q,[-3.1+s*.62,1.1,3.7],[-3.1+s*.62,3.9,.1],.04,0xf2c02a)});box(1.3,.2,1.4,0xd8d2c4,-3.1,2.8,-.4,q);
    R.kasten(8.6,3.6,4.6,3.8);R.kasten(5.5,5.4,1.4,4.2)}
  /* Geländer am Nordufer vor der Kammer, Zuschauer: Großvater mit zwei Kindern, ein Kind winkt dem Schiff */
  {for(let x=-5.6;x<=5.4;x+=1.1)R.i('cyl',x,.55,-.95,.05,1.1,.05,0x22262a);box(11,.07,.07,0x22262a,-.1,1.08,-.95,g);box(11,.05,.05,0x22262a,-.1,.6,-.95,g);R.linie(-5.7,-.95,5.5,-.95,.15);sbRing(g,-4.4,.8,-.88,0,.7);
    hfR(R,-2.4,-.1,Math.PI+.1,10,{s:1.3,hr:0xd8d8d0,j:0x6a5a48});const k1=hfR(R,-1.2,-.15,Math.PI,4,{s:1,ruck:HFB[2]});armSchwung(k1,'ar',2.7,.4,4,0);const k2=hfR(R,.3,-.15,Math.PI-.2,7,{s:1,fernglas:1})}
  /* Poller am Ufer, Bank mit Blick zur Schleuse, Laternen, Fahrradständer, Kübel */
  [[-12.4,-.8],[7.2,-.5]].forEach(p=>{const q=R.P(p[0],p[1]);hfPoller(q[0],q[1])});
  {const q=R.P(-9.2,7.2);hfBank(q[0],q[1],Math.PI+R.ry);hfMensch(-9.7,7.2,Math.PI,11,{sitzt:1,y:.67,s:1.3,rock:true},g);const m=hfMensch(-8.6,7.2,Math.PI,12,{sitzt:1,y:.67,s:1.3,gast:1},g);armSchwung(m,'ar',1.6,.3,1.4,1)}
  [[-4.2,11.2],[4.2,9.8]].forEach(p=>{const q=R.P(p[0],p[1]);hfLaterne(q[0],q[1])});
  {const q=grp(3.8,0,7.4,g);q.rotation.y=-.3;for(let i=0;i<3;i++){const h=new THREE.Mesh(new THREE.TorusGeometry(.4,.04,4,10,Math.PI),mat(0x8a8e92));h.position.set(-1+i,0,0);q.add(h)}euFahrrad(-.8,0,.1,HFB[0],q);euFahrrad(.7,0,.1,HFB[5],q);R.kasten(3.8,7.4,3,1.4,-.3)}
  [[-3.4,6],[3.6,12]].forEach(p=>{const q=R.P(p[0],p[1]);kuebel(q[0],q[1])});
  /* Spaziergängerin geht über den Steg zum Südufer und zurück */
  {const P=(u,v)=>S.Q(u,v);hfLaeufer(R,[[-2.4,10.4],[-6.8,4.4],P(-.6,6.6),P(-.6,-7.2),P(-.6,-9.6),P(.6,-9.6),P(.6,-7.2),P(.6,6.6),[-6.2,4.8],[-1.8,10.6]],1,0,13,{gast:1,ruck:HFB[6]})}
  /* Möwen */
  {const c=R.P(2,-7);hfMoewe(c[0],c[1],6,10,1,.33);hfMoeweSitzt(g,9,2.3,A+4.4,2)}
  /* Rand: Büsche, Gräser, Blumen an Land */
  for(let i=0;i<34;i++){const a=i/34*6.283,x=Math.cos(a)*13.2,z=Math.sin(a)*13.2;if(z>2&&Math.abs(x)<3.6||nass(x,z,1.2)||Math.abs(x+10)<4&&z<3||x>4.5&&x<11.5&&z>0&&z<8.5)continue;const q=R.P(x,z);if(i%3===0)hfBusch(q[0],q[1],.8);else if(i%3===1)hfGras(q[0],q[1],.9);else blumeI(q[0],q[1],i%6)}
  {const q=R.P(-13.4,-12.6);hfBusch(q[0],q[1],.8)}}

/* ---------- Hubbrücke: zwei Stahltürme mit Seilscheiben und Gegengewichten, die Fahrbahn hebt sich ab und zu kurz (nur wenn niemand auf ihr ist und keine Spielfigur in der Nähe),
   dann schließen Schranken und ein Sportboot fährt darunter durch; Brückenwärterin im Häuschen ---------- */
function sbSportboot(par,f){const g=grp(0,0,0,par);hfRumpf(g,4.6,1.8,.7,0xf6f6f2,f);box(.7,.5,1.5,HFF.glas,.5,.95,0,g);box(1.4,.08,1.5,0xf6f6f2,-.4,1.25,0,g);[-.55,.55].forEach(z=>cyl(.03,.55,0xd8d8d0,-.9,.97,z,g));
  foLeucht(g,gSph,0xff2a2a,1.1,.85,-.82,.07);foLeucht(g,gSph,0x2ad84a,1.1,.85,.82,.07);return g}
function ortHubbruecke(){const R=rahmen('Hubbrücke'),g=R.g,B=sbKai(R,.141,0,-6.2),bg=B.g,ST=0x2f6a8a,STD=0x22465c;
  const nass=(lx,lz,r)=>{const q=R.P(lx,lz);return imSee(q[0],q[1],r||0)};
  /* Boden: Pflaster auf dem Platz vor der Brücke, Kaistreifen */
  R.sch(0,5.4,5.4,0xb4aea4,.09);for(let ri=1;ri<=4;ri++){const rr=ri*1.1,n=Math.round(rr*6.283/1.05);for(let j=0;j<n;j++){const a=j/n*6.283+ri*.3;R.i('box',Math.cos(a)*rr,.1,5.4+Math.sin(a)*rr,.78,.04,.48,[0xa8a298,0xbcb6ac,0x9a948a][(j+ri)%3],-a)}}
  for(let x=-10.4;x<=10.4;x+=.9){if(Math.abs(x-.6)<3.6||nass(x,-.5,.45))continue;R.i('box',x,.1,-.5,.8,.05,.9,[0xb4aea4,0xa8a298][Math.round(x*1.2)&1])}
  /* Fahrbahn mit seitlichen Fachwerkträgern (bewegt sich beim Heben) */
  const dk=grp(0,0,0,bg);dk.userData.keep=1;box(5.4,.24,15.2,0x5a6670,0,.22,0,dk,true);for(let i=0;i<14;i++)box(5.1,.02,.1,0x7a8690,0,.35,-6.9+i*1.06,dk);
  [-1,1].forEach(s=>{const x=s*2.78;box(.24,.26,15.2,ST,x,.45,0,dk,true);box(.22,.22,15.2,ST,x,1.72,0,dk);for(let i=0;i<=8;i++){const z=-7.4+i*1.85;box(.14,1.3,.14,ST,x,1.08,z,dk);if(i<8)deStab(dk,[x,.55,z],[x,1.65,z+1.85],.05,ST)}box(.2,.06,15,0xf6f6f2,x-s*.12,1.15,0,dk)});
  [-1,1].forEach(e=>box(5.6,.1,1.2,0x9a968e,0,.05,e*6.6,bg));
  /* Türme: je zwei Fachwerkstützen, Portalträger, Maschinenhaus, Seilscheiben, Gegengewichte */
  const TR=[],SE=[];
  [-1,1].forEach(e=>{const v=e*6.1,t=grp(0,0,v,bg);
    [-1,1].forEach(s=>{const x=s*3.35;box(1.3,.3,1.3,0x9a968e,x,.15,0,t);[[-.35,-.35],[.35,-.35],[-.35,.35],[.35,.35]].forEach(p=>cyl(.08,12.2,ST,x+p[0],6.3,p[1],t,true));
      [-.35,.35].forEach(xf=>{for(let k=0;k<6;k++)deStab(t,[x+xf,.6+k*1.95,k%2?.35:-.35],[x+xf,.6+(k+1)*1.95,k%2?-.35:.35],.04,STD)});[-.35,.35].forEach(zf=>{for(let k=0;k<3;k++)deStab(t,[x-.35,1.2+k*3.9,zf],[x+.35,3.2+k*3.9,zf],.04,STD)});B.k(x,v,.62)});
    box(7.6,1.1,1.3,ST,0,12.6,0,t,true);box(3.2,1.6,1.6,0xd8d2c4,0,13.95,0,t);box(3.4,.14,1.8,0x5a6670,0,14.82,0,t);box(.6,.5,.06,HFF.glas,0,14,e*-.82,t);foLeucht(t,gSph,0xff3a2a,0,15.1,0,.14);
    [-1,1].forEach(s=>{const sc=grp(s*3.6,13.9,0,t);sc.userData.keep=1;const d=cyl(.8,1.8,0x3a3e44,0,0,0,sc);d.rotation.x=1.5708;[0,1.05,2.1].forEach(a=>{const b=box(1.5,.12,1.84,0xc8ccd0,0,0,0,sc);b.rotation.z=a});SE.push(sc);
      const cw=box(1,2.4,1.8,0x8a8a84,s*4.4,9.2,v,bg);cw.userData.keep=1;const sd=[-.75,.75].map(z=>{const c=cyl(.045,1,0x2a2a2e,s*2.8,0,v+z,bg);c.userData.keep=1;return c}),sg=[-.75,.75].map(z=>{const c=cyl(.045,1,0x2a2a2e,s*4.4,0,v+z,bg);c.userData.keep=1;return c});TR.push({s,cw,sd,sg})})});
  /* Schranken an beiden Enden (schließen, wenn die Brücke hebt), Warnlicht blinkt */
  const SCH=[];[[1,1],[-1,-1]].forEach(p=>{const e=p[0],s=p[1],v=e*8.1,pf=grp(s*3.1,0,v,bg);box(.3,1.1,.3,0xf6f6f2,0,.55,0,pf,true);box(.34,.14,.34,HFF.rot,0,.9,0,pf);const lam=foLeucht(pf,gSph,0xff3a2a,0,1.25,0,.13);lam.userData.keep=1;
    const a=grp(0,.95,0,pf);a.userData.keep=1;for(let i=0;i<6;i++)box(.95,.13,.13,i%2?HFF.rot:0xf6f6f2,-s*(.6+i*.95),0,0,a);a.rotation.z=-s*1.45;SCH.push({a,lam,s});B.k(s*3.1,v,.35)});
  /* Geländer der Fahrbahn als Hindernis, Kanal-Lücke */
  B.linie(-2.78,-7.7,-2.78,7.7,.15);B.linie(2.78,-7.7,2.78,7.7,.15);
  {const c=B.W(0,0),a=B.W(0,1);sbLuecke(c[0],c[1],a[0]-c[0],a[1]-c[1],3);
    /* Weg vom Nordende zum Rundweg */ const n0=B.W(0,-8.2),n1=B.W(0,-11.6),wp=wegPunkt(n1[0],n1[1]-8);if(wp)sbWeg([[n0[0],n0[1]],[n1[0],n1[1]],[wp[0],wp[1]]],2.6)}
  /* Brückenwärterin im Häuschen am Südufer (Glasfront zur Brücke) */
  {const q=grp(5.8,0,3.6,g);q.rotation.y=-Math.PI/2;box(3.2,3.8,.2,HFF.ziegel,0,1.9,-1.3,q,true);[-1,1].forEach(s=>{box(.2,3.8,2.8,HFF.ziegel,s*1.5,1.9,0,q,true);box(.22,1,1,HFF.glas,s*1.5,2.4,0,q)});box(3.2,1.1,.2,HFF.ziegel,0,.55,1.3,q);glas(2.8,2.4,.06,0,2.35,1.3,q);[-1.45,0,1.45].forEach(x=>box(.12,2.6,.14,0xf2f0ea,x,2.4,1.32,q));
    box(3.7,.26,3.3,HFF.kupferD,0,3.93,0,q);box(3.8,.12,3.4,0xf2f0ea,0,3.78,0,q);box(2.2,.9,.6,0x4a5a6a,0,.45,.8,q);box(.6,.4,.05,0x6ac0f0,-.5,1.1,.7,q);box(.12,.12,.12,HFF.rot,.5,.95,.9,q);
    const w=hfMensch(0,-.1,0,14,{s:1.3,j:0x2f6a4a,h:0x2a2a3a,rock:true},q);armSchwung(w,'ar',1.2,.2,1.3,0);R.kasten(5.8,3.6,3.3,3.2,-Math.PI/2)}
  /* Geländer am Ufer links und rechts der Brücke, Mutter mit Kind schaut aufs Wasser, Bank mit zwei Leuten */
  [[-10,-3.8,-.7],[4.4,9.6,-1.1]].forEach(p=>{const L=p[1]-p[0];for(let x=p[0];x<=p[1]+.01;x+=1.1)R.i('cyl',x,.55,p[2],.05,1.1,.05,0x22262a);box(L,.07,.07,0x22262a,(p[0]+p[1])/2,1.08,p[2],g);box(L,.05,.05,0x22262a,(p[0]+p[1])/2,.6,p[2],g);R.linie(p[0],p[2],p[1],p[2],.15)});
  {hfR(R,-5.2,.2,Math.PI,15,{s:1.3,rock:true,j:0xc8342a});const k=hfR(R,-4,.2,Math.PI+.3,16,{s:1});armSchwung(k,'al',2.7,.4,4.2,0)}
  {const q=R.P(-6.6,4.2);hfBank(q[0],q[1],Math.PI+R.ry);hfMensch(-7.1,4.2,Math.PI,17,{sitzt:1,y:.67,s:1.3,hr:0xd8d8d0,gast:1},g);const m=hfMensch(-6,4.2,Math.PI,18,{sitzt:1,y:.67,s:1.3},g);armSchwung(m,'ar',1.5,.3,1.6,2)}
  [[-3.8,8.8],[3.6,9.2]].forEach(p=>{const q=R.P(p[0],p[1]);hfLaterne(q[0],q[1])});{const q=R.P(-8.2,6.8);kuebel(q[0],q[1])}
  /* Sportboot im Kanal (wartet östlich oder westlich der Brücke) */
  const BP=[[-8.6,-6.78],[-6.67,-6.34],[-4.84,-6.09],[-3,-6.0],[-1.16,-6.1],[.67,-6.36],[2.5,-6.77],[4.3,-7.29],[6.1,-7.89],[8.2,-8.62]],BC=[0];for(let i=1;i<BP.length;i++)BC.push(BC[i-1]+Math.hypot(BP[i][0]-BP[i-1][0],BP[i][1]-BP[i-1][1]));const BL=BC[BC.length-1];
  const bpos=s=>{s=Math.max(0,Math.min(BL,s));let i=1;while(i<BP.length-1&&BC[i]<s)i++;const f=(s-BC[i-1])/(BC[i]-BC[i-1]||1);return [BP[i-1][0]+(BP[i][0]-BP[i-1][0])*f,BP[i-1][1]+(BP[i][1]-BP[i-1][1])*f]};
  const bo=grp(0,0,0,g),bt=sbSportboot(bo,0x2f6aa8);bo.userData.keep=1;bo.userData.fahrt=1;[[-.9,-.4,1],[.2,.4,1.3]].forEach((p,i)=>{const m=hfMensch(p[0],p[1],Math.PI/2,19+i,{s:p[2],gast:1,sitzt:1,y:.75},bt);if(i)armSchwung(m,'ar',2.6,.4,4,0)});
  /* Spaziergänger: geht über die Brücke und zurück; wartet an der Schranke, wenn die Brücke gehoben wird */
  const WP=[[-1.2,9.6],[-.6,4.2],B.Q(-.8,8.6),B.Q(-.8,-8.6),B.Q(-.8,-11.2),B.Q(.8,-11.2),B.Q(.8,-8.6),B.Q(.8,8.6),[.8,4.4],[.6,9.8]],WB=bahn(WP),c0=Math.cos(.141),s0=Math.sin(.141);
  const aufDeck=p=>{const x=p[0],z=p[1]+6.2,u=x*c0-z*s0,v=x*s0+z*c0;return Math.abs(v)<8.6&&Math.abs(u)<3};
  const wg=grp(0,0,0,g),wm=hfMensch(0,0,Math.PI/2,21,{gast:1,s:1.3,hr:0x8a6a3a},wg);wg.userData.keep=1;
  /* Ablauf: alle 50 s hebt sich die Brücke, wenn niemand darauf ist; das Boot fährt durch, dann senkt sie sich */
  const MW=R.P(0,-6.2),sperre=hfBrueckenSperre([-7.5,7.5].map(v=>{const a=B.W(-2.78,v),b=B.W(2.78,v);return[a[0],a[1],b[0],b[1]]}));let hc=0,st=0,tl=null,zyk=-1,bs=0,bz=BL,bh=0,ws=0,sa=0;
  bewegt(dk,t=>{const dt=tl===null?0:Math.min(.1,Math.max(0,t-tl));tl=t;const u=((t%50)+50)%50,cy=Math.floor(t/50);
    const nah=typeof spieler!=='undefined'&&spieler&&Math.hypot(spieler.position.x-MW[0],spieler.position.z-MW[1])<12,wAuf=aufDeck(WB.at(ws));
    const bp=bpos(bs),bMitte=Math.abs(bp[0]-.6)<5.2;
    if(st===0&&u>=30&&u<34&&zyk!==cy&&!nah&&!wAuf&&!hfBesuchDa(MW[0],MW[1],9)&&hc<.01){st=1;zyk=cy}
    if(st===1&&nah&&!bMitte)st=2;
    if(st===1&&hc>5.6){const d=Math.sign(bz-bs);bs+=d*2.2*dt;if((bz-bs)*d<=0){bs=bz;bz=bz>0?0:BL;st=2}}
    if(st===2&&hc<=.001)st=0;
    const ziel=st===1?6:0;hc+=Math.max(-1.4*dt,Math.min(1.2*dt,ziel-hc));if(typeof window.__sbHubH==='number')hc=window.__sbHubH;sperre(hc>.05);
    dk.position.y=hc+Math.sin(t*.6)*.004;SE.forEach((sc,i)=>{sc.rotation.z=(i%2?1:-1)*hc/.8});
    TR.forEach(o=>{const cwY=9.2-hc;o.cw.position.y=cwY;o.sd.forEach(c=>{const y0=hc+1.85,L=13.9-y0;c.scale.y=L;c.position.y=y0+L/2});o.sg.forEach(c=>{const y0=cwY+1.2,L=13.9-y0;c.scale.y=L;c.position.y=y0+L/2})});
    const zu=st!==0||hc>.02;sa+=((zu?0:1)-sa)*Math.min(1,dt*1.5);SCH.forEach(o=>{o.a.rotation.z=-o.s*1.45*sa;o.lam.scale.setScalar(zu&&Math.sin(t*7)>0?.13:.001)});
    /* Boot: fährt nur unter der gehobenen Brücke, dreht beim Warten um */
    const q=bpos(bs),q2=bpos(bs+(bz>bs?1:-1)*.8),want=Math.atan2(-(q2[1]-q[1]),q2[0]-q[0]);let dh=want-bh;while(dh>Math.PI)dh-=6.283;while(dh<-Math.PI)dh+=6.283;bh+=Math.max(-.5*dt,Math.min(.5*dt,dh));
    bo.position.set(q[0],Math.sin(t*1.3)*.05,q[1]);bo.rotation.y=bh;bt.rotation.z=Math.sin(t*.9)*.02;
    /* Spaziergänger */
    const nxt=WB.at(ws+.7),warte=zu&&!aufDeck(WB.at(ws))&&aufDeck(nxt);if(!warte)ws+=.95*dt;const p=WB.at(ws);wg.position.set(p[0],0,p[1]);wg.rotation.y=Math.atan2(-p[3],p[2]);const sw=warte?0:Math.sin(ws*3.4)*.55;wm.bl.rotation.x=sw;wm.br.rotation.x=-sw});
  bs=0;bz=BL;bh=0;
  /* Möwen, Rand */
  {const c=R.P(0,-6);hfMoewe(c[0],c[1],7,14,2,-.3);hfMoeweSitzt(bg,0,14.9,6.1,1)}
  for(let i=0;i<30;i++){const a=i/30*6.283,x=Math.cos(a)*10.2,z=Math.sin(a)*10.2;if(z>2&&Math.abs(x)<3.4||nass(x,z,1.2)||z<1.2||x>3.8&&x<8&&z<6)continue;const q=R.P(x,z);if(i%3===0)hfBusch(q[0],q[1],.75);else if(i%3===1)hfGras(q[0],q[1],.8);else blumeI(q[0],q[1],i%6)}
  [[-9.4,7.2,1],[9.2,6.6,3]].forEach(p=>{const q=R.P(p[0],p[1]);baum(q[0],q[1],p[2],.9)})}

/* ---------- Getreidesilo mit Schiff: hohe Silotürme mit Silohaus, Elevatorturm, Saugheber auf dem Kai mit Ausleger über einem Binnenschiff (Rohr im Laderaum),
   Förderband zum Turm (Körner laufen mit), Körner rieseln aus dem Fallrohr in einen Lastwagen ---------- */
function ortGetreidesilo(){const R=rahmen('Getreidesilo mit Schiff'),g=R.g,KO=0xd8b048,SI=0xdcd6c8;
  const nass=(lx,lz,r)=>{const q=R.P(lx,lz);return imSee(q[0],q[1],r||0)};
  /* Boden: Betonplatte des Hafens mit Fugen */
  R.sch(-8.2,1,7.2,0xb8b2a6,.09);for(let i=0;i<9;i++)R.i('box',-8.2,.1,-5.4+i*1.6,13,.02,.06,0x9a948a);
  for(let z=-14;z<=12;z+=1.2){if(nass(.4,z,.6)||z*z+1>225)continue;R.i('box',.4,.1,z,1.6,.05,1.1,[0xb4aea4,0xa8a298][Math.round(z)&1])}
  /* Silotürme (2 Reihen zu je 3) mit Ringen, Silohaus oben mit Fensterband */
  [-11.2,-7].forEach(x=>[-5.8,-1.6,2.6].forEach(z=>{cyl(2.1,17,SI,x,8.5,z,g,true);for(let k=1;k<6;k++)cyl(2.14,.22,0xc4bcae,x,k*3,z,g);cyl(1.2,.1,0x8a8a84,x,.05,z,g)}));
  box(8.8,3.2,13.2,0xc8c2b4,-9.1,18.6,-1.6,g,true);box(8.84,.6,13.24,0x4a5a6a,-9.1,19,-1.6,g);box(9,.2,13.4,0x8a8a84,-9.1,20.3,-1.6,g);
  /* Elevatorturm mit Fenstern und Dach; Fallrohr zum Lastwagen */
  box(4.4,24,3.2,0xd2ccbe,-9.1,12,6.9,g,true);for(let k=0;k<7;k++){R.i('box',-6.86,3+k*3,6.9,.06,1.2,.9,0x4a5a6a);R.i('box',-9.1,3+k*3,8.52,1,1.2,.06,0x4a5a6a)}deDach(g,-9.1,24,6.9,4.4,3.2,1.4,0x6a6e72,0xd2ccbe);box(.9,.6,.9,0xd2ccbe,-9.9,25.6,6.9,g);
  R.kasten(-9.1,-1.6,8.8,13.4);R.kasten(-9.1,6.9,4.6,3.4);
  deStab(g,[-6.9,6.8,8],[-4.8,4,10.2],.22,0x8a8e92);box(.6,.5,.6,0x8a8e92,-4.8,3.95,10.2,g);
  /* Lastwagen mit Kippmulde (wird beladen) */
  {const q=grp(-4.8,0,11.6,g);box(2.2,.4,5.4,0x2a2a2e,0,.75,0,q);box(2.3,2,1.5,0x2f6aa8,0,1.95,2,q,true);box(2.32,.8,.06,HFF.glas,0,2.4,2.76,q);[-1,1].forEach(s=>box(.06,.6,.9,HFF.glas,s*1.16,2.4,2.1,q));
    box(2.4,.12,3.6,0x8a2a22,0,1.02,-.8,q,true);[-1,1].forEach(s=>box(.1,1.1,3.6,0x8a2a22,s*1.15,1.6,-.8,q));[-1,1].forEach(s=>box(2.4,1.1,.1,0x8a2a22,0,1.6,-.8+s*1.75,q));sph(1,KO,0,1.6,-.6,q,1,.5,1.5);
    [[2,-1],[2,1],[-1,-1],[-1,1],[-2.1,-1],[-2.1,1]].forEach(p=>{const r=cyl(.45,.3,0x1a1a1e,p[1]*1.05,.45,p[0],q);r.rotation.z=1.5708});foLeucht(q,gBox,0xfff2c0,.7,1.2,2.76,.3,.2,.05);foLeucht(q,gBox,0xfff2c0,-.7,1.2,2.76,.3,.2,.05);R.kasten(-4.8,11.6,2.6,5.6)}
  /* Körner rieseln aus dem Fallrohr in die Mulde */
  {const kp=grp(0,0,0,g);kp.userData.keep=1;kp.userData.fahrt=1;const K=[];for(let i=0;i<14;i++)K.push(sph(.08,i%3?KO:0xe8c868,0,0,0,kp));
    bewegt(kp,t=>{K.forEach((k,i)=>{const f=(((t*1.3+i/14)%1)+1)%1;k.position.set(-4.8+Math.sin(i*2.3)*.14,3.7-1.4*f*f,10.2+Math.cos(i*1.7)*.14)})})}
  /* Saugheber auf dem Kai: Stützen, Bühne, Maschinenhaus, Kanzel zum Wasser, Ausleger mit Saugrohr in den Laderaum */
  {const X=.4,Z=-6.6;[[-.5,-7.5],[1.3,-7.5],[-.5,-5.7],[1.3,-5.7]].forEach(p=>{cyl(.18,10,0x2f6a4a,p[0],5,p[1],g,true);R.k(p[0],p[1],.3)});[[-.5,1.3],[1.3,-.5]].forEach(p=>{deStab(g,[p[0],.5,-7.5],[p[1],9.5,-7.5],.07,0x2f6a4a);deStab(g,[p[0],.5,-5.7],[p[1],9.5,-5.7],.07,0x2f6a4a)});
    box(3.4,.3,3.4,0x3a3e44,X,10.1,Z,g);box(3,2.6,3,0x2f6a4a,X-.4,11.55,Z,g,true);box(3.1,.12,3.1,0x22262a,X-.4,12.9,Z,g);box(2.2,3.6,2.2,0xf2f0ea,X+2,12.05,Z,g);glas(.06,2,1.9,X+3.1,12.4,Z,g);box(.12,1.2,2.1,0xf2f0ea,X+3.08,10.9,Z,g);
    const kf=hfMensch(X+2.2,Z,Math.PI/2,22,{s:1.3,sitzt:1,y:10.95,helm:0xf6f6f2,j:0x2f6a4a},g);armSchwung(kf,'ar',1.3,.15,.9,0);
    const bm=grp(X,13.6,Z,g);bm.userData.keep=1;box(1.6,.8,1.6,0x2f6a4a,0,0,0,bm);[-1,1].forEach(s=>{box(7.4,.16,.16,0x2f6a4a,3.9,.4,s*.45,bm);box(7.4,.16,.16,0x2f6a4a,3.9,-.4,s*.45,bm);for(let i=0;i<6;i++)deStab(bm,[1+i*1.2,-.4,s*.45],[1.6+i*1.2,.4,s*.45],.05,0x2f6a4a)});
    const pg=grp(7.2,-.4,0,bm);pg.userData.keep=1;cyl(.32,11,0x9a9ea2,0,-5.5,0,pg);for(let k=0;k<4;k++)cyl(.36,.2,0x6a6e72,0,-1-k*2.6,0,pg);cyl(.5,.6,0x6a6e72,0,-10.8,0,pg);
    const du=[];for(let i=0;i<7;i++){const d=sph(.14,0xe8d8a0,0,-11,0,pg);d.userData.keep=1;du.push(d)}
    bewegt(bm,t=>{bm.rotation.y=Math.sin(t*.11)*.1;pg.rotation.z=Math.sin(t*.5)*.03;pg.rotation.x=Math.sin(t*.37)*.025;du.forEach((d,i)=>{const a=t*1.8+i*.9,f=((t*.6+i/7)%1+1)%1;d.position.set(Math.cos(a)*(.5+f*.4),-11+f*1.3,Math.sin(a)*(.5+f*.4))})});
    /* Fallschacht vom Maschinenhaus hinunter zum Förderband */
    deStab(g,[X-.6,10,Z+1],[-2.8,4.3,-4.8],.2,0x8a8e92)}
  /* Förderband (erhöht, man geht darunter durch) zum Elevatorturm; Körner laufen auf dem Band */
  {const BP=[[-2.8,-5],[-2.8,6.6],[-6.9,6.6]],Y=3.6;[[0,1],[1,2]].forEach(p=>{const a=BP[p[0]],b=BP[p[1]],L=Math.hypot(b[0]-a[0],b[1]-a[1]),q=grp((a[0]+b[0])/2,Y,(a[1]+b[1])/2,g);q.rotation.y=Math.atan2(b[0]-a[0],b[1]-a[1]);
      box(1,.25,L,0x6a6e72,0,0,0,q);box(.8,.05,L,0x2a2a2e,0,.15,0,q);[-1,1].forEach(s=>box(.06,.3,L,0x2f6a4a,s*.5,.3,0,q));for(let z=-L/2+1;z<L/2;z+=1.4)box(.9,.12,.12,0x8a8e92,0,-.16,z,q)});
    [[-2.8,-3.2],[-2.8,.2],[-2.8,3.6],[-4.6,6.6]].forEach(p=>{cyl(.12,3.5,0x2f6a4a,p[0],1.75,p[1],g,true);R.k(p[0],p[1],.3)});
    const bl=grp(0,0,0,g);bl.userData.keep=1;const BB=bahn(BP.concat([[-6.9,6.6]])),BL2=11.6+4.1,kl=[];for(let i=0;i<12;i++)kl.push(sph(.22,KO,0,0,0,bl,1.2,.5,1));
    bewegt(bl,t=>{kl.forEach((k,i)=>{const s=(((t*1.1+i*BL2/12)%BL2)+BL2)%BL2,p=BB.at(s);k.position.set(p[0],Y+.25,p[1])})})}
  /* Binnenschiff am Kai (Bug nach Osten), Laderaum offen mit Getreide; Schiffsführerin, Matrose, Bordhund */
  {const q=grp(7.6,0,-4,g);q.rotation.y=Math.PI/2;const F=sbFrachter(q,18,4.6,0x2a2a2e,KO);sbSchaukel(q,.5,.6);sbWimpel(q,-8.6,1.25,0,HFB[0],1.8);
    hfMensch(-5.7,1.2,Math.PI/2,23,{s:1.3,j:0xc8342a,h:0x2a2a3a,rock:true,y:F.H},q);const m=hfMensch(-5.7,-.9,1,24,{s:1.3,matrose:1,j:0x1f3a68,y:F.H},q);armSchwung(m,'ar',2.5,.4,3,0);
    const d=grp(-7.4,F.H,1.2,q);svVier(d,{f:0xf2f0ea,b:0x3a2a1e,h:.5,bl:.5,bh:.24,bw:.2,lr:.05,huf:0x3a2418,nl:.2,nr:.13,na:.4,hr:.19,hl:1.4,ht:.1,sc:0x3a2418,ohr:[.9,'haengt'],sl:.45});hfMoeweSitzt(q,6.2,1.25,0,0)}
  /* Festmacherleinen und Poller am Kai */
  [[.9,-12.6,5.4,-12.4],[.9,3.8,5.4,4.4]].forEach(p=>{const a=R.P(p[0],p[1]);hfPoller(a[0],a[1]);deStab(g,[p[0],.8,p[1]],[p[2],1.7,p[3]],.04,0xd8c898)});
  /* Leute an Land: Arbeiterin am Band, Prüferin mit Probenstecher am Lastwagen, Fahrer, Vater mit Kind am Kai */
  {const a=hfR(R,-1.4,-2.4,1.2,25,{s:1.3,helm:HFF.gelb,weste:HFF.orange});a.ar.rotation.x=-2.3;const p=hfR(R,-7.6,10.4,1.57,26,{s:1.3,j:0xf6f6f2,h:0x3a3a44,rock:true});const st=grp(0,-.9,.2,p.ar);cyl(.04,1.4,0xc8ccd0,0,-.4,0,st);armSchwung(p,'ar',1,.35,1.4,0);
    const f=hfR(R,-7.2,13.4,1.2,27,{s:1.3,j:0x4a6a3a});armSchwung(f,'al',.4,.2,1.1,1);hfR(R,-.2,3.4,1.57,28,{s:1.3,gast:1});const k=hfR(R,.3,2.2,1.4,29,{s:1,ruck:HFB[3]});armSchwung(k,'ar',2.4,.3,3.2,0)}
  /* Palette mit Säcken, Laterne, Rettungsring, Rand */
  {const q=grp(-3.4,0,-11.6,g);box(1.6,.2,1.2,HFF.holz,0,.1,0,q);for(let i=0;i<5;i++)sph(.36,0xd8c090,-.45+(i%3)*.45,.42+Math.floor(i/3)*.4,(i%2-.5)*.4,q,1.2,.7,.9);R.kasten(-3.4,-11.6,1.8,1.4)}
  [[-1.2,-10.2],[-1.6,8.4]].forEach(p=>{if(Math.abs(p[0])<2.6&&p[1]>7)return;const q=R.P(p[0],p[1]);hfLaterne(q[0],q[1])});{const q=R.P(-3.2,7.8);hfLaterne(q[0],q[1])}
  {const q=grp(-1.2,0,-12.8,g);cyl(.06,1.6,0xf2f0ea,0,.8,0,q,true);sbRing(q,0,1.2,.12,0,.8);R.k(-1.2,-12.8,.3)}
  {const c=R.P(7,-4);hfMoewe(c[0],c[1],8,15,0,.3)}
  for(let i=0;i<34;i++){const a=i/34*6.283,x=Math.cos(a)*15,z=Math.sin(a)*15;if(x>-1.2||Math.abs(x)<3&&z>7||x<-3&&x>-14&&z>-9&&z<9.5)continue;const q=R.P(x,z);if(i%3===0)hfBusch(q[0],q[1],.85);else if(i%3===1)hfGras(q[0],q[1],.9);else blumeI(q[0],q[1],i%6)}}

/* ---------- Windkraft-Hafen: riesige Rotorblätter und Turmteile auf Gestellen am Kai, Errichterschiff (auf Hubbeinen aus dem Wasser gehoben) mit Kran, der ein Blatt hebt, Arbeiterinnen ---------- */
/* Rotorblatt (weiß), liegt längs +x ab der Wurzel: Flansch mit Bolzenkranz, runde Wurzel, flaches Profil, das schmaler wird, rote Spitze */
function sbBlatt(par,L){const g=grp(0,0,0,par),c=0xf2f2ee;const f=cyl(1.12,.25,0x9a9ea2,.1,0,0,g);f.rotation.z=1.5708;for(let i=0;i<10;i++){const a=i/10*6.283;box(.08,.16,.16,0x5a5e62,-.06,Math.cos(a)*.95,Math.sin(a)*.95,g)}
  const w=cyl(1.05,1.8,c,1.1,0,0,g);w.rotation.z=1.5708;const e=L*.72,h1=(e-1.4)/2;sph(.5,c,1.4+h1,0,0,g,h1*2,.8,2.5);const h2=(L-.2-L*.45)/2,tp=sph(.5,c,L*.45+h2,0,.05,g,h2*2,.3,1);tp.rotation.x=.18
  box(.8,.12,.45,HFF.rot,L-.5,0,0,g);return g}
function ortWindkraft(){const R=rahmen('Windkraft-Hafen'),g=R.g,K=sbKai(R,-.134,0,-2),kg=K.g,GE=HFF.gelb;
  /* Boden: Schwerlastfläche aus Betonplatten mit Fugen */
  R.sch(0,6,7.6,0xb8b2a6,.09);for(let u=-12;u<=12;u+=1.6)K.i('box',u,.1,1.3,.05,.02,2.2,0x9a948a);for(let u=-12.4;u<=12.4;u+=.9)K.i('box',u,.1,1.3,.8,.05,1.8,[0xb4aea4,0xa8a298][Math.round(u*1.2)&1]);
  /* Zwei Rotorblätter auf gelben Gestellen */
  const gestell=(u,v)=>{const q=grp(u,0,v,kg);[-1,1].forEach(s=>{box(.24,1.7,.24,GE,0,.85,s*1.35,q,true)});box(.4,.24,3,GE,0,.12,0,q);box(.34,.3,2.4,GE,0,1.2,0,q);box(.3,.5,.3,0x2a2a2e,0,1.5,0,q)};
  [[-12.8,1],[12.8,-1]].forEach(p=>{const b=grp(p[0],1.9,3.6,kg);b.rotation.y=p[1]>0?0:Math.PI;sbBlatt(b,9.6);gestell(p[0]+p[1]*.9,3.6);gestell(p[0]+p[1]*6.4,3.6);K.kasten(p[0]+p[1]*4.8,3.6,10,2.8)});
  /* Zwei Turmteile liegend auf Sätteln (offene Röhren mit Flanschen) */
  [[-8,7.8,1.6,5.6],[6.8,7.8,1.5,5.2]].forEach(p=>{const q=grp(p[0],p[2]+.3,p[1],kg);q.rotation.y=1.5708;const c=cyl(p[2],p[3],0xf2f2ee,0,0,0,q,true);c.rotation.x=1.5708;[-1,1].forEach(s=>{const f=cyl(p[2]+.12,.16,0x9a9ea2,0,0,s*p[3]/2,q);f.rotation.x=1.5708;const d=cyl(p[2]-.12,.04,0x3a3e44,0,0,s*(p[3]/2+.06),q);d.rotation.x=1.5708;box(p[2]*1.6,.5,.5,GE,0,-p[2]+.05,s*(p[3]/2-.8),q)});K.kasten(p[0],p[1],p[3]+.2,p[2]*2+.3)});
  /* Kai: Poller, Windsack am Mast */
  [-11.6,-4,3,9.4].forEach(u=>{const q=K.Q(u,.5);hfPoller(q[0],q[1],g);R.k(q[0],q[1],.45)});
  {const q=grp(11.4,0,10.4,kg);cyl(.08,6,0xd8d8d0,0,3,0,q,true);const w=grp(0,5.8,0,q);w.userData.keep=1;for(let i=0;i<5;i++){const c=cyl(.32-i*.04,.5,i%2?0xf6f6f2:0xf07a1e,-.3-i*.48,0,0,w);c.rotation.z=1.5708}bewegt(w,t=>{w.rotation.y=.6+Math.sin(t*.4)*.5;w.rotation.z=-.15+Math.sin(t*2.6)*.06});K.k(11.4,10.4,.3)}
  /* Errichterschiff: Rumpf auf vier Hubbeinen über dem Wasser, Unterkunft mit Brücke und Hubschrauberdeck am Bug, Fracht an Deck, Kran am Hubbein */
  const sg=grp(0,0,-9.4,kg),HY=2.2,DY=4.6;
  {const hu=grp(0,HY,0,sg);hfRumpf(hu,24,8.6,2.4,0xe8e4d8,0x8a2a22);
    [[-9.6,-3.4],[-9.6,3.4],[7.6,-3.4],[7.6,3.4]].forEach(p=>{cyl(.75,20.5,GE,p[0],9.75,p[1],sg,true);box(.2,19,.2,0x6a6e72,p[0]+.76,10,p[1],sg);box(2.4,2,2.4,0xd8d4c8,p[0],DY+1,p[1],sg);foLeucht(sg,gSph,0xff3a2a,p[0],20.1,p[1],.16)});
    const ac=grp(9.4,DY,0,sg);box(3.4,4.2,4.6,0xf2f2ee,0,2.1,0,ac,true);for(let k=0;k<3;k++)box(3.44,.45,4.64,0x2a3a4a,0,.9+k*1.2,0,ac);box(3.8,1.3,6.8,0xf2f2ee,.1,4.85,0,ac);box(.1,.6,6.6,HFF.glas,2,4.95,0,ac);
    foLeucht(ac,gBox,0xff2a2a,.6,5,-3.42,.3,.22,.08);foLeucht(ac,gBox,0x2ad84a,.6,5,3.42,.3,.22,.08);cyl(3.2,.2,0x3a5a3a,1.2,5.65,0,ac);const hr=new THREE.Mesh(new THREE.TorusGeometry(2.6,.07,4,24),mat(HFF.gelb));hr.rotation.x=1.5708;hr.position.set(1.2,5.78,0);ac.add(hr);
    box(.25,.04,1.6,0xf6f6f2,1.2+.55,5.77,0,ac);box(.25,.04,1.6,0xf6f6f2,1.2-.55,5.77,0,ac);box(1.1,.04,.25,0xf6f6f2,1.2,5.77,0,ac);
    const ms=grp(-1,5.5,1.4,ac);cyl(.05,2.4,0xd8d8d0,0,1.2,0,ms);foLeucht(ms,gSph,0xfffff0,0,2.5,0,.1);const an=grp(0,2.2,0,ms);an.userData.keep=1;[0,2.1,4.2].forEach(a=>{box(.4,.03,.03,0x3a3e44,Math.cos(a)*.2,0,Math.sin(a)*.2,an).rotation.y=-a;sph(.08,0x3a3e44,Math.cos(a)*.4,0,Math.sin(a)*.4,an)});bewegt(an,t=>{an.rotation.y=t*4});
    /* Fracht: zwei Blätter im Gestell, zwei stehende Turmteile, Maschinenhaus (Gondel) mit Nabe */
    [[-1.6,DY+1.3],[-.4,DY+2.6]].forEach((p,i)=>{const b=grp(-7.4,p[1],p[0],sg);sbBlatt(b,13);box(.5,p[1]-DY,3,GE,-6.6,(DY+p[1])/2-.4,p[0],sg);box(.5,p[1]-DY,3,GE,1,(DY+p[1])/2-.4,p[0],sg)});
    [-4.6,-1.2].forEach(u=>{cyl(1.4,7,0xf2f2ee,u,DY+3.5,2.4,sg,true);cyl(1.52,.18,0x9a9ea2,u,DY+7,2.4,sg)});
    {const n=grp(2.8,DY,2.2,sg);box(3.6,2.4,2.2,0xf2f2ee,0,1.4,0,n,true);const s2=sph(1.2,0xf2f2ee,2.2,1.4,0,n,1,1,1);cyl(1,.5,0x9a9ea2,1.9,1.4,0,n).rotation.z=1.5708}
    /* Leute an Deck (Helm, Weste) */
    const a=hfMensch(4,-3.3,-1.2,30,{s:1.3,helm:0xf6f6f2,weste:HFF.orange,y:DY},sg);armSchwung(a,'ar',2.6,.3,1.4,0);const b=hfMensch(-5.2,-3.4,.4,31,{s:1.3,helm:HFF.gelb,weste:HFF.gelb,rock:true,y:DY},sg);b.ar.rotation.x=-1.8;b.al.rotation.x=-1.4}
  /* Kran am hinteren Hubbein (zum Kai): Drehkranz, Kanzel, Fachwerkausleger, Haken mit Traverse und hängendem Rotorblatt; dreht langsam und hebt das Blatt */
  {const cr=grp(-9.6,DY,3.4,sg);cr.userData.keep=1;cr.userData.fahrt=1;cyl(1.7,.6,0x3a3e44,0,.3,0,cr);box(3.4,2.4,3,GE,-1.2,1.8,0,cr,true);box(1.4,1.6,1.4,0xf2f2ee,1.2,1.7,-1.5,cr);box(.06,1,1.2,HFF.glas,1.92,1.9,-1.5,cr);
    const kf=hfMensch(1,-1.5,Math.PI/2,32,{s:1.3,sitzt:1,y:1,j:0xf07a1e},cr);kf.ar.rotation.x=-1.3;
    box(.8,5,.8,GE,-2.4,4.6,0,cr);const bo=grp(.9,1.4,0,cr);bo.rotation.z=.72;[-1,1].forEach(s=>{box(16,.2,.2,GE,8,.45,s*.6,bo);box(16,.2,.2,GE,8,-.45,s*.6,bo);for(let i=0;i<8;i++)deStab(bo,[1+i*1.9,-.45,s*.6],[2+i*1.9,.45,s*.6],.06,GE)});for(let i=0;i<8;i++)box(.1,.9,1.2,GE,1.4+i*1.9,0,0,bo);
    deStab(cr,[-2.4,7.1,0],[.9+16*Math.cos(.72),1.4+16*Math.sin(.72),0],.05,0x2a2a2e);
    const TX=.9+16*Math.cos(.72),TY=1.4+16*Math.sin(.72),hk=grp(TX,TY-6,0,cr);hk.userData.keep=1;hk.userData.fahrt=1;box(.7,.8,.5,HFF.rot,0,0,0,hk);box(3.4,.4,.6,GE,0,-1.6,0,hk);[-1.2,1.2].forEach(x=>deStab(hk,[0,-.4,0],[x,-1.4,0],.04,0x2a2a2e));
    const bl=grp(-1.6,-2.7,0,hk);bl.rotation.y=Math.PI/2;const bb=grp(-6.8,0,0,bl);sbBlatt(bb,13.6);[-1.3,1.3].forEach(x=>{box(.3,.9,2.4,GE,0,-2.1,x,hk)});
    const rp=sbSeil(cr,.05,0x2a2a2e);
    bewegt(cr,t=>{cr.rotation.y=-.42-.42*Math.sin(t*.09);const hy=TY-6.2+2.2*Math.sin(t*.09+1.5);hk.position.y=hy;hk.rotation.y=Math.sin(t*.3)*.05;rp.setz([TX,TY,0],[TX,hy+.4,0])})}
  /* Leute an Land: Arbeiterin mit Tablet an der Blattwurzel, Arbeiter prüft den Flansch, Vater und Kind staunen über die Größe, Arbeiterin geht am Kai entlang */
  {const q=K.Q(-4.4,6.2);const a=hfR(R,q[0],q[1],K.th+Math.PI,33,{s:1.3,helm:0xf6f6f2,weste:HFF.orange,rock:true});a.ar.rotation.x=-1.2;box(.5,.36,.04,0x22262a,0,-.85,.25,a.ar);
    const q2=K.Q(3.6,10.4);const b=hfR(R,q2[0],q2[1],K.th+Math.PI,34,{s:1.3,helm:HFF.gelb,weste:HFF.gelb});armSchwung(b,'ar',1.9,.25,1.6,0);
    const q3=K.Q(4.2,5.6);hfR(R,q3[0],q3[1],K.th+Math.PI+.8,35,{s:1.3,gast:1});const q4=K.Q(5.4,5.4);const k=hfR(R,q4[0],q4[1],K.th+Math.PI+.6,36,{s:1,ruck:HFB[1]});armSchwung(k,'ar',2.8,.3,3,0);
    hfLaeufer(R,[K.Q(-8,1.5),K.Q(8,1.5),K.Q(8,1.9),K.Q(-8,1.9)],1,0,37,{s:1.3,helm:0xf6f6f2,weste:HFF.orange})}
  /* Laternen, Möwen, Rand */
  [[-12.4,2.6],[10.6,2.8]].forEach(p=>{const q=K.Q(p[0],p[1]);if(Math.hypot(q[0],q[1])<12.6){const w=R.P(q[0],q[1]);hfLaterne(w[0],w[1])}});
  {const c=R.P(0,-10);hfMoewe(c[0],c[1],9,17,3,-.28)}
  for(let i=0;i<30;i++){const a=i/30*6.283,x=Math.cos(a)*12.2,z=Math.sin(a)*12.2;if(z<9&&Math.abs(x)<12||Math.abs(x)<3.4)continue;const q=R.P(x,z);if(i%3===0)hfBusch(q[0],q[1],.8);else hfGras(q[0],q[1],.85)}}

/* ---------- Kreuzfahrtterminal: Terminalgebäude aus Glas mit Wellendach, großes Kreuzfahrtschiff (weiß, viele Fensterreihen, Rettungsboote, Pool an Deck, Schornstein) am Kai,
   überdachte Gangway, Bus mit offener Gepäckklappe, Gäste mit Koffern ---------- */
function ortKreuzfahrt(){const R=rahmen('Kreuzfahrtterminal'),g=R.g,K=sbKai(R,.16,0,-2.6),kg=K.g,WE=0xf6f6f2;
  /* Boden: Platz und Kaistreifen */
  R.sch(0,7,7.4,0xc4beb2,.09);for(let ri=1;ri<=6;ri++){const rr=ri*1.1,n=Math.round(rr*6.283/1.1);for(let j=0;j<n;j++){const a=j/n*6.283+ri*.2;R.i('box',Math.cos(a)*rr,.1,7+Math.sin(a)*rr,.8,.04,.5,[0xb4aea4,0xc8c2b6,0xa8a298][(j+ri)%3],-a)}}
  for(let u=-14;u<=14;u+=.9){const q=K.Q(u,1.3);if(Math.hypot(q[0],q[1])>14.6)continue;K.i('box',u,.1,1.3,.8,.05,2,[0xb4aea4,0xa8a298][Math.round(u*1.2)&1])}
  /* Terminal: Glaswände mit Pfosten, Galerie oben zur Gangway, Wellendach; drinnen Schalter und Gepäckband */
  {const tg=grp(-9,0,6,kg);box(9.4,.2,6.4,0xd8d2c4,0,.1,0,tg);[[-4.6,-3.1],[4.6,-3.1],[-4.6,3.1],[4.6,3.1],[0,-3.1],[0,3.1]].forEach(p=>cyl(.16,5.2,WE,p[0],2.7,p[1],tg,true));
    glas(9.1,4.6,.06,0,2.6,-3.1,tg);glas(6.4,4.6,.06,-1.35,2.6,3.1,tg);glas(1.4,4.6,.06,3.85,2.6,3.1,tg);glas(.06,4.6,6.1,-4.6,2.6,0,tg);glas(.06,4.6,3.4,4.6,2.6,-1.35,tg);glas(.06,1.6,2.6,4.6,4.1,1.8,tg);
    for(let i=0;i<7;i++){const x=-4.5+i*1.5;K.i('box',-9+x,2.6,6-3.12,.1,4.6,.1,WE);if(x<1.9||x>3.3)K.i('box',-9+x,2.6,6+3.12,.1,4.6,.1,WE)}for(let i=0;i<5;i++){const z=-3+i*1.5;K.i('box',-9-4.62,2.6,6+z,.1,4.6,.1,WE);if(z<.6)K.i('box',-9+4.62,2.6,6+z,.1,4.6,.1,WE)}
    box(.2,.2,2.6,WE,4.62,3.3,1.8,tg);box(9,.22,2.6,0xd8d2c4,0,3.4,-1.8,tg);box(9,.6,.06,WE,0,3.9,-.5,tg);
    for(let i=0;i<10;i++){const x=-4.5+i,y=5.4+.5*Math.sin(i*.9),r=box(1.05,.2,6.9,0xe8ecef,x+.5,y+.22*Math.cos(i*.9+.45),0,tg,true);r.rotation.z=Math.atan(.45*Math.cos(i*.9+.45))}
    box(9.3,.3,6.5,0xc8ccd0,0,5.05,0,tg);[[-2.6,1.6],[-.4,1.6]].forEach(p=>{box(1.8,1.1,.7,0x2f6aa8,p[0],.75,p[1],tg);box(.5,.4,.05,0x6ac0f0,p[0],1.5,p[1]+.2,tg)});
    hfMensch(-2.6,2.3,Math.PI,38,{s:1.3,j:0x2f6aa8,rock:true},tg);
    const gb=grp(1.6,.5,0,tg);box(2.6,.4,1.4,0x6a6e72,0,0,0,gb);const ko=[];for(let i=0;i<5;i++){const k=box(.5,.36,.3,EU_KOFFER[i%6],0,.38,0,gb);k.userData.keep=1;ko.push(k)}gb.userData.keep=1;
    bewegt(gb,t=>{ko.forEach((k,i)=>{const a=t*.5+i*1.257;k.position.x=Math.cos(a)*1;k.position.z=Math.sin(a)*.4;k.rotation.y=-a})});
    K.kasten(-9,6,9.6,6.6)}
  /* Schiff am Kai (Bug nach Osten): Rumpf mit Bullaugen, Decks mit Fensterreihen, Rettungsboote, Brücke mit Positionslichtern, Schornstein, Pool, Radar */
  const sg=grp(0,0,-9.7,kg);sg.scale.setScalar(1.3);
  {hfRumpf(sg,30,7,3.4,HFF.weiss,HFF.marine);box(23.44,.7,7.06,0x1f3a68,-3.3,.7,0,sg);for(let i=0;i<14;i++)[-1,1].forEach(s=>box(.32,.32,.06,0x2a3a4a,-14+i*1.6,2.2,s*3.52,sg));
    box(.14,1.6,1.4,0x3a3e44,-7.4,2.5,3.52,sg);
    const D=[[21,-3.2,5.6],[20,-3.4,5.6],[18.4,-3.9,6.6],[16,-4.6,6.2]];D.forEach((d,k)=>{const y=3.4+k*1.3;box(d[0],1.3,d[2],WE,d[1],y+.65,0,sg,true);box(d[0]+.02,.5,d[2]+.04,0x2a3a4a,d[1],y+.75,0,sg)});
    [-12,-8.6,-5.2,-1.8,1.6].forEach(x=>[-1,1].forEach(s=>{box(2.6,.7,.95,HFF.orange,x,4.35,s*3.15,sg);sph(.5,WE,x,4.75,s*3.15,sg,2.4,.5,.85);box(.12,1.2,.12,0x6a6e72,x-1,4.6,s*3,sg);box(.12,1.2,.12,0x6a6e72,x+1,4.6,s*3,sg)}));
    const TD=3.4+4*1.3;box(16.2,.1,6.4,0xb8a080,-4.6,TD+.05,0,sg);[-1,1].forEach(s=>box(16,.6,.06,0xcfeaf5,-4.6,TD+.4,s*3.1,sg));
    box(4.2,.42,3,0xf2f0ea,-1,TD+.21,0,sg);box(3.8,.06,2.6,0x5ad0f0,-1,TD+.4,0,sg);for(let i=0;i<5;i++)[-1,1].forEach(s=>{const b=box(.6,.12,1.4,WE,-4.2+i*1.1,TD+.3,s*2.3,sg);b.rotation.x=s*-.15});
    const rs=new THREE.Mesh(new THREE.TorusGeometry(1.1,.22,6,14,Math.PI*1.5),mat(HFF.gelb));rs.position.set(-7.4,TD+1.4,1.5);rs.rotation.x=1.2;sg.add(rs);
    const fn=grp(-10,TD,0,sg);const f1=cyl(1,3.2,HFF.marine,0,1.6,0,fn);f1.scale.z=.62;const f2=cyl(1.02,.45,WE,0,2.3,0,fn);f2.scale.z=.63;const f3=cyl(1.04,.3,0x1a1a1e,0,3.2,0,fn);f3.scale.z=.64;
    const br=grp(2.2,TD,0,sg);box(3,1.5,6.2,WE,0,.75,0,br,true);box(.12,.6,6,HFF.glas,1.52,.95,0,br);box(1.8,1.2,7.6,WE,.6,.75,0,br);box(.1,.5,7.6,HFF.glas,1.52,.95,0,br);
    foLeucht(br,gBox,0xff2a2a,.8,1.1,-3.84,.3,.24,.08);foLeucht(br,gBox,0x2ad84a,.8,1.1,3.84,.3,.24,.08);cyl(.08,2.6,0xd8d8d0,0,2.8,0,br);foLeucht(br,gSph,0xfffff0,0,4.15,0,.14);
    const ra=grp(0,3.4,0,br);ra.userData.keep=1;box(.2,.12,2.2,0x3a3e44,0,0,0,ra);bewegt(ra,t=>{ra.rotation.y=t*1.3});
    [-1,1].forEach(s=>{const a=box(.5,.6,.1,0x22262a,13.2,2,s*1.9,sg);a.rotation.y=-s*.3});sbWimpel(sg,-15.2,3.4,0,HFB[1],2);
    [[-2.6,2.2,0,39,{gast:1,s:1}],[1.2,2.3,.3,40,{gast:1,s:.8}],[-6.6,-2.4,Math.PI,41,{gast:1,s:1,rock:true}]].forEach((p,i)=>{const m=hfMensch(p[0],p[1],p[2],p[3],Object.assign({y:TD+.1},p[4]),sg);if(i<2)armSchwung(m,'ar',2.7,.45,3.6+i,i)});
    sbSchaukel(sg,1.2,.35);sg.userData.fahrt=1}
  /* Gangway: überdachter Gang von der Galerie zur Tür im Rumpf, Stütze auf dem Kai */
  {const gw=grp(-7.4,3.3,-1,kg);box(1.8,.2,8.4,0x8a8e92,0,0,0,gw);[-1,1].forEach(s=>{box(.12,2.2,8.4,0xd8d8d0,s*.9,1.1,0,gw);box(.14,.6,8,HFF.glas,s*.9,1.5,0,gw)});box(2.1,.16,8.5,0xd8d8d0,0,2.25,0,gw);
    cyl(.28,3,0xd8d8d0,-7.4,1.5,1.2,kg,true);box(1.4,.5,.9,0x3a3e44,-7.4,.35,1.2,kg);K.k(-7.4,1.2,.7)}
  /* Festmacherleinen an Pollern */
  [[-13.4,.6,-16.6,-5.6],[12.6,.6,15.6,-5.8]].forEach(p=>{const q=K.Q(p[0],p[1]);hfPoller(q[0],q[1],g);R.k(q[0],q[1],.45);deStab(kg,[p[0],.8,p[1]],[p[2],4.3,p[3]],.05,0xd8c898)});
  /* Bus mit offener Gepäckklappe, Fahrerin reicht einen Koffer */
  {const bs=grp(8.4,0,6.4,kg);box(9.4,2.8,2.5,WE,0,1.8,0,bs,true);box(9.42,.4,2.52,0x2f6aa8,0,1.3,0,bs);box(8.2,.9,2.54,0x2a3a4a,-.3,2.55,0,bs);box(.06,1.4,2.2,0x2a3a4a,4.71,2.35,0,bs);box(9.3,.12,2.4,0xd8d8d0,0,3.26,0,bs);
    [[3.2],[-2.4],[-3.6]].forEach(p=>[-1,1].forEach(s=>{const r=cyl(.48,.3,0x1a1a1e,p[0],.48,s*1.2,bs);r.rotation.x=1.5708}));foLeucht(bs,gBox,0xfff2c0,4.72,.9,-.9,.05,.25,.4);foLeucht(bs,gBox,0xfff2c0,4.72,.9,.9,.05,.25,.4);
    const kl=grp(-.6,1.3,1.26,bs);kl.rotation.x=-1.1;box(2.6,.9,.06,WE,0,.45,0,kl);for(let i=0;i<3;i++)box(.6,.5,.7,EU_KOFFER[(i+2)%6],-1.4+i*.8,.65,.7,bs);
    K.kasten(8.4,6.4,9.6,2.7);const f=K.Q(6.6,8.3);const m=hfR(R,f[0],f[1],K.th+.3,42,{s:1.3,j:0x2f6aa8,h:0x22262a,koffer:2});armSchwung(m,'ar',.9,.3,1.4,0)}
  /* Gäste mit Koffern: warten vor der Tür, eine Reisende geht vom Bus zur Tür und zurück; Gepäckträger mit Wagen; Matrosin an der Gangway */
  {const a=K.Q(-3,7.4),b=K.Q(-2.1,8);hfR(R,a[0],a[1],K.th-1.57,43,{gast:1,koffer:1,s:1.3});const c=hfR(R,b[0],b[1],K.th-1.4,44,{gast:1,s:1,ruck:HFB[5]});armSchwung(c,'al',2.6,.35,3,0);
    hfLaeufer(R,[K.Q(4.4,7.6),K.Q(-.6,7.4),K.Q(-.6,8.6),K.Q(4.4,8.8)],.9,0,45,{gast:1,koffer:4,s:1.3});
    const p=K.Q(-2.6,3.4);const t=hfR(R,p[0],p[1],K.th+1.57,46,{s:1.3,muetze:0x1f3a68,j:0x8a2a22});t.ar.rotation.x=-.9;t.al.rotation.x=-.9;
    const w=grp(-1.4,0,3.4,kg);box(1.6,.12,1,0x6a6e72,0,.5,0,w);[-1,1].forEach(s=>[-1,1].forEach(z=>{const r=cyl(.18,.1,0x1a1a1e,s*.6,.18,z*.5,w);r.rotation.x=1.5708}));box(.08,1,1,0x6a6e72,-.8,1,0,w);for(let i=0;i<3;i++)box(.5,.6,.8,EU_KOFFER[i],-.3+i*.45,.9+(i%2)*.1,0,w);K.kasten(-1.4,3.4,1.8,1.2);
    const q=K.Q(-5.6,1.9);const mt=hfR(R,q[0],q[1],K.th+Math.PI,47,{s:1.3,matrose:1,weste:HFF.orange,j:0xf6f6f2,rock:true});armSchwung(mt,'ar',2.3,.35,2.2,0)}
  /* Laternen, Blumenkübel, Bänke, Möwen, Rand */
  [[10.6,2.4],[-12.2,2.4]].forEach(p=>{const q=K.Q(p[0],p[1]);const w=R.P(q[0],q[1]);hfLaterne(w[0],w[1])});[[-4.2,12.4],[4.2,12.6]].forEach(p=>{const q=R.P(p[0],p[1]);kuebel(q[0],q[1])});
  {const q=R.P(6,11.2);hfBank(q[0],q[1],R.ry+Math.PI*.9);hfMensch(6,11.2,Math.PI*.9,48,{sitzt:1,y:.67,s:1.3,gast:1,hr:0xd8d8d0},g)}
  {const c=R.P(0,-9);hfMoewe(c[0],c[1],10,18,1,.26);hfMoeweSitzt(g,K.Q(12.6,.6)[0],.86,K.Q(12.6,.6)[1],1)}
  for(let i=0;i<30;i++){const a=i/30*6.283,x=Math.cos(a)*14,z=Math.sin(a)*14;if(z<9.2||Math.abs(x)<3.4)continue;const q=R.P(x,z);if(i%3===0)hfBusch(q[0],q[1],.8);else if(i%3===1)hfGras(q[0],q[1],.9);else blumeI(q[0],q[1],i%6)}}

/* ---------- Zwischen den Orten von Schleuse und Binnenhafen: altes Schleusentor als Denkmal, Weiden und Linden, Sitzecken, Kinder lassen Drachen steigen, Picknick, Paletten mit Säcken, Boot auf dem Anhänger ---------- */
function sbZwischen(){let ns=17122026;const nr=()=>{ns=(ns*16807)%2147483647;return(ns-1)/2147483646};const L=[];
  const frei=(x,z,r)=>gebAn(x,z)==='SB'&&z>TORZ+8&&z<GRENZE.z1-7&&x<GRENZE.x1-6&&x>GRENZE.x0+6&&wegAbstand(x,z)>r+1.4&&!imSee(x,z,r+3)&&EXTRAZONEN.every(e=>Math.hypot(e.x-x,e.z-z)>e.r+r+2)&&!vorOrt(x,z,1)&&L.every(p=>Math.hypot(p[0]-x,p[1]-z)>p[2]+r+3)&&!colliders.some(c=>Math.hypot(c.x-x,c.z-z)<c.r+r)&&!sperrKaesten.some(k=>Math.hypot(k.x-x,k.z-z)<Math.hypot(k.hb,k.ht)+r)&&!sbAnLinie(x,z,r+1);
  const setze=(r,n,fn)=>{let k=0,t=0;while(k<n&&t++<1500){const x=-140+nr()*300,z=-120+nr()*220;if(!frei(x,z,r))continue;L.push([x,z,r]);fn(x,z,zumWeg(x,z),k);k++}};
  const P=(x,z,ry,a,b)=>[x+a*Math.cos(ry)+b*Math.sin(ry),z-a*Math.sin(ry)+b*Math.cos(ry)];
  /* altes hölzernes Schleusentor als Denkmal auf einem Steinsockel (Blickfang) */
  setze(5,1,(x,z,ry)=>{const g=grp(x,0,z);g.rotation.y=ry;box(6,.5,2,HFF.kaiH,0,.25,0,g,true);[-1,1].forEach(s=>{const t=grp(s*.1,.5,0,g);t.rotation.y=s*.25;box(2.8,3,.4,0x6a5038,s*1.5,1.5,0,t,true);[.3,1.5,2.7].forEach(y=>box(2.8,.14,.44,0x3a3e44,s*1.5,y,0,t));box(.14,3,.44,0x3a3e44,s*.1,1.5,0,t)});
    sperrKasten(x,z,6.2,2.2,ry);for(let i=0;i<12;i++){const a=i/12*6.283;hfGras(x+Math.cos(a)*4,z+Math.sin(a)*4,.9)}const b=P(x,z,ry,0,3.4);hfBank(b[0],b[1],ry+Math.PI);hfMensch(b[0],b[1],ry+Math.PI,60,{sitzt:1,y:.67,s:1.3,hr:0xd8d8d0},scene)});
  /* Weiden und Linden mit Büschen und Blumen */
  setze(5,12,(x,z,ry,k)=>{for(let i=0;i<3;i++){const a=i*2.1+k,q=2.4+(i%2)*.8;if(k%2)baum(x+Math.cos(a)*q,z+Math.sin(a)*q,5,.85+(i%3)*.12,0x5aa04a);else baum(x+Math.cos(a)*q,z+Math.sin(a)*q,i===2?3:0,.85+(i%3)*.12)}
    for(let i=0;i<4;i++){const a=i*1.57+.8+k;hfBusch(x+Math.cos(a)*4.2,z+Math.sin(a)*4.2,.75)}for(let i=0;i<6;i++){const a=i*1.05+k*.3;blumeI(x+Math.cos(a)*1.2,z+Math.sin(a)*1.2,i)}});
  /* Sitzecken: zwei Bänke, Laterne mit Möwe, Leute, Kübel */
  setze(4,4,(x,z,ry,k)=>{scheibe(x,z,3.4,0xc4beb2,.09);[[-1.6,0,ry+1.57],[1.6,0,ry-1.57]].forEach((p,i)=>{const q=P(x,z,ry,p[0],p[1]);hfBank(q[0],q[1],p[2]);const m=hfMensch(q[0],q[1],p[2],61+k*2+i,{sitzt:1,y:.67,gast:1,s:i?1.3:1},scene);if(i)armSchwung(m,'ar',1.6,.3,1.5,k)});
    const l=P(x,z,ry,0,-2.4);hfLaterne(l[0],l[1]);hfMoeweSitzt(scene,l[0]-.7,4.25,l[1],ry);const kb=P(x,z,ry,0,2.6);kuebel(kb[0],kb[1])});
  /* Kinder lassen Drachen steigen (Drachen schwebt und schaukelt, Schnur folgt) */
  setze(3,2,(x,z,ry,k)=>{const m=hfMensch(x,z,ry,70+k,{s:1,ruck:HFB[k*3]},scene);kreis(x,z,.5);m.ar.rotation.x=-2.2;const v=hfMensch(x+1.2,z+.6,ry,72+k,{s:1.3,gast:1},scene);kreis(x+1.2,z+.6,.55);armSchwung(v,'al',2.4,.3,2,k);
    const dr=grp(0,0,0);dr.userData.keep=1;const d=grp(0,0,0,dr);[[0,.7],[0,-.7]].forEach((p,i)=>{const c=cone(.7,1.4,i?HFB[k*2+1]:HFB[k*2],0,p[0]+(i?-.35:.35),0,d);c.rotation.z=i?Math.PI:0;c.scale.z=.08});for(let i=0;i<5;i++)box(.18,.18,.03,HFB[(i+k)%8],0,-1.4-i*.5,0,d);
    const se=sbSeil(scene,.015,0xf6f6f2),hx=x+Math.sin(ry)*.4,hz=z+Math.cos(ry)*.4;
    bewegt(dr,t=>{const a=ry+Math.sin(t*.25+k)*.35,px=x+Math.sin(a)*9,pz=z+Math.cos(a)*9,py=11+Math.sin(t*.6+k)*1.2;dr.position.set(px,py,pz);dr.rotation.y=a;d.rotation.z=Math.sin(t*1.3+k)*.25;se.setz([hx,2.5,hz],[px,py-.6,pz])})});
  /* Picknickdecke mit Familie und Korb */
  setze(3.5,2,(x,z,ry,k)=>{const g=grp(x,0,z);g.rotation.y=ry+.4;box(3,.04,2.2,[0x4a90c8,0xe8605a][k],0,.1,0,g);for(let i=0;i<4;i++)box(.18,.045,2.2,0xf6f6f2,-1.2+i*.8,.11,0,g);korb(.8,-.5,0xe8605a,g);
    [[-.8,.3,0,74+k,{sitzt:1,y:.2,gast:1}],[.2,.6,Math.PI*.8,76+k,{sitzt:1,y:.2,s:1}]].forEach((p,i)=>{const m=hfMensch(p[0],p[1],p[2],p[3],p[4],g);if(i)armSchwung(m,'ar',1.8,.4,2.8,k)});kreis(x,z,1.8)});
  /* Paletten mit Getreidesäcken und Hubwagen */
  setze(3,2,(x,z,ry,k)=>{const g=grp(x,0,z);g.rotation.y=ry;[-1,1].forEach(s=>{box(1.6,.2,1.2,HFF.holz,s*1,.1,0,g);for(let i=0;i<5;i++)sph(.36,[0xd8c090,0xc8b080][i%2],s*1-.45+(i%3)*.45,.42+Math.floor(i/3)*.4,(i%2-.5)*.4,g,1.2,.7,.9)});box(.8,.1,1.4,HFF.rot,0,.12,1.4,g);deStab(g,[0,.2,2],[0,1.2,2.5],.05,0x22262a);sperrKasten(x,z,3.6,1.6,ry)});
  /* Sportboot auf dem Anhänger, ein Mann putzt es */
  setze(3.4,2,(x,z,ry,k)=>{const g=grp(x,0,z);g.rotation.y=ry+1.57;box(4.4,.14,.2,0x6a6e72,0,.45,-.6,g);box(4.4,.14,.2,0x6a6e72,0,.45,.6,g);[-1,1].forEach(s=>{const r=cyl(.3,.2,0x1a1a1e,0,.3,s*.85,g);r.rotation.x=1.5708});const b=grp(0,.55,0,g);sbSportboot(b,HFB[(k*4+1)%8]);
    const m=hfMensch(0,1.8,Math.PI,78+k,{s:1.3,j:0x6a8aa0},g);armSchwung(m,'ar',1.5,.5,2.6,k);sperrKasten(x,z,5,2.2,ry+1.57);kreis(P(x,z,ry+1.57,0,1.8)[0],P(x,z,ry+1.57,0,1.8)[1],.55)});
  window.__sbZw=L.length}

function etappeSB(){[ortSchleuse,ortHubbruecke,ortGetreidesilo,ortWindkraft,ortKreuzfahrt].forEach(f=>{try{f()}catch(e){console.error('Fehler in '+f.name+':',e)}});try{sbZwischen()}catch(e){console.error('Fehler in sbZwischen:',e)}}
/* ---------- Teil si.js ---------- */
/* ==================== Gebiet Sicherheit auf dem Wasser (7 Orte, Kürzel sw) ==================== */
/* Lokale Koordinaten je Ort: +z zeigt zum Stichweg (Eingang). Schiffe zeigen nach +x (Bug vorn): Backbord (links) ist -z mit rotem Licht, Steuerbord (rechts) +z mit grünem Licht. */
/* Gangway und Molen-Zugang am Strom (Welt): {x,z,h}; werden am Ende mit hfGang gemeldet, dort bekommt die Kaikante eine Lücke */
const SW_GANG=[];
const SW_RING=new THREE.TorusGeometry(.55,.16,6,14);
const SW_SCHLAUCH=new THREE.TorusGeometry(1.3,.24,6,16);
const SW_KUPPEL=new THREE.SphereGeometry(1.3,12,6,0,Math.PI*1.5,0,Math.PI/2);
/* Kai-Rahmen: Ufer liegt bei v = 0 (v < 0 Wasser), u läuft am Ufer entlang; th = Drehung gegen den Ort, v0 = Lage des Ufers bei lx = 0 */
function swKai(R,th,v0){const g=grp(0,0,v0,R.g);g.rotation.y=th;const c=Math.cos(th),s=Math.sin(th),Q=(u,v)=>[u*c+v*s,-u*s+v*c+v0];
  return {g,Q,th,
    k:(u,v,r)=>{const q=Q(u,v);R.k(q[0],q[1],r)},
    kasten:(u,v,w,d,rot)=>{const q=Q(u,v);R.kasten(q[0],q[1],w,d,(rot||0)+th)},
    linie:(a,b,c2,d,r)=>{const p=Q(a,b),q=Q(c2,d);R.linie(p[0],p[1],q[0],q[1],r)},
    i:(k,u,y,v,sx,sy,sz,col,ry)=>{const q=Q(u,v);R.i(k,q[0],y,q[1],sx,sy,sz,col,(ry||0)+th)},
    W:(u,v)=>{const q=Q(u,v);return R.P(q[0],q[1])}}}
/* Rettungsring (orange-weiß), stehend in der Ebene x-y */
function swRing(par,x,y,z,ry,s){const g=grp(x,y,z,par);g.rotation.y=ry||0;s=s||1;const r=new THREE.Mesh(SW_RING,mat(0xf26a2a));r.scale.setScalar(s);g.add(r);for(let i=0;i<4;i++){const b=box(.2*s,.36*s,.4*s,0xf6f6f2,Math.cos(i*1.571+.785)*.55*s,Math.sin(i*1.571+.785)*.55*s,0,g);b.rotation.z=i*1.571+.785}return g}
/* sanftes Schaukeln eines Schiffs (innere Gruppe ohne eigene Drehung um y) */
function swSchaukel(h,ph,a){a=a||1;const y0=h.position.y;bewegt(h,t=>{h.position.y=y0+Math.sin(t*1.2+ph)*.05*a;h.rotation.x=Math.sin(t*.9+ph)*.025*a;h.rotation.z=Math.sin(t*.7+ph)*.018*a})}
/* Positionslichter: Backbord rot (-z), Steuerbord grün (+z) */
function swLichter(par,x,y,b){foLeucht(par,gBox,0xff2a2a,x,y,-b,.32,.26,.1);foLeucht(par,gBox,0x2ad84a,x,y,b,.32,.26,.1)}
/* Wimpel an einem Stock, flattert */
function swWimpel(par,x,y,z,col,h){const g=grp(x,y,z,par);cyl(.04,h,0xd8d8d0,0,h/2,0,g);const f=grp(0,h-.3,0,g);const c=cone(.26,1.05,col,-.52,0,0,f);c.rotation.z=Math.PI/2;c.scale.z=.12;bewegt(f,t=>{f.rotation.y=Math.sin(t*2.4+x)*.35});return g}
/* Ziffern auf einer Fläche (nur Sachangaben: Pegel, Tonnennummern, Jahre der Sturmfluten); Ebene x-y, zeigt nach +z */
function swZahl(par,t,x,y,z,w,h,fg,bg){const c=document.createElement('canvas');c.width=128;c.height=Math.max(32,Math.round(128*h/w));const q=c.getContext('2d');if(bg){q.fillStyle=bg;q.fillRect(0,0,c.width,c.height)}q.fillStyle=fg;q.font='bold '+Math.round(c.height*.78)+'px Arial, Helvetica, sans-serif';q.textAlign='center';q.textBaseline='middle';q.fillText(t,c.width/2,c.height*.54);
  const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:!bg,depthWrite:!!bg}));m.position.set(x,y,z);par.add(m);return m}
/* Wasserbogen aus Tropfen: von a=[x,y,z] in Richtung (dx,dz), Weite d, Scheitel hh über der Geraden; ruhender Strahl, fliegende Tropfen, Gischt beim Aufprall (Wasser bei y = .12) */
function swBogen(par,a,dx,dz,d,hh,ph,n){ph=ph||0;const L=Math.hypot(dx,dz)||1;dx/=L;dz/=L;const P=f=>[a[0]+dx*d*f,a[1]+(.12-a[1])*f+4*hh*f*(1-f),a[2]+dz*d*f];
  const st=grp(0,0,0,par);n=Math.round((n||15)*1.6);for(let i=1;i<=n;i++){const f=i/(n+1),p=P(f);sph(.12+f*.16,0xe2f2fb,p[0],p[1],p[2],st)}bewegt(st,t=>{st.position.y=Math.sin(t*9+ph)*.04;st.rotation.y=Math.sin(t*5+ph)*.006});
  for(let i=0;i<5;i++){const q=sph(.15,0xffffff,a[0],a[1],a[2],par);bewegt(q,t=>{const f=((t*.55+i/5+ph)%1+1)%1,p=P(f);q.position.set(p[0],p[1],p[2])})}
  const e=P(1),gi=grp(e[0],e[1],e[2],par);for(let i=0;i<4;i++)sph(.32,0xf6fbff,Math.cos(i*1.57)*.4,.08,Math.sin(i*1.57)*.4,gi,1,.7,1);bewegt(gi,t=>{const s=.8+Math.sin(t*7+ph)*.25;gi.scale.set(s,s*1.3,s)});return P}
/* Ring um eine Stelle aus Büschen, Gras und Blumen (nur an Land und nicht im Zugang); B = Rechtecke [lx,lz,w,d], die frei bleiben */
function swRand(R,r,zmin,B,k0){for(let i=0;i<34;i++){const a=i/34*6.283,x=Math.cos(a)*r,z=Math.sin(a)*r;if(z<zmin||(z>2&&Math.abs(x)<3.6))continue;if((B||[]).some(b=>Math.abs(x-b[0])<b[2]/2+1.3&&Math.abs(z-b[1])<b[3]/2+1.3))continue;const q=R.P(x,z),k=i+(k0||0);
  if(k%3===0)hfBusch(q[0],q[1],.8);else if(k%3===1)hfGras(q[0],q[1],.8+(k%4)*.12);else{R.i('sphT',x,.22,z,.42,.24,.42,0x4a9a44,k);const c=[0xe8605a,0xf2c02a,0xf6f6f2,0xb06ae0,0x4a90d8][k%5];for(let j=0;j<3;j++){const b=j*2.1+k;R.i('sph',x+Math.cos(b)*.22,.46,z+Math.sin(b)*.22,.12,.1,.12,c)}}}}

/* ---------- Lotsenstation mit Lotsenboot: Backsteinturm mit gläsernem Ausguck, Gangway zum Ponton, schwarz-weißes Lotsenboot (Flagge H: Lotse an Bord), Frachter auf dem Strom, Lotsin steigt die Lotsenleiter hinauf ---------- */
function swLotsenturm(par,x,z){const g=grp(x,0,z,par),W=3.8,Hh=8.4,A=W+1.2;box(W+.3,.5,W+.3,HFF.kaiH,0,.25,0,g,true);box(W,Hh,W,HFF.ziegel,0,Hh/2,0,g,true);[4.2,7.4].forEach(y=>box(W+.14,.22,W+.14,HFF.ziegelD,0,y,0,g));
  [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>box(.4,Hh,.4,HFF.ziegelH,p[0]*(W/2-.1),Hh/2,p[1]*(W/2-.1),g));
  box(1.5,2.8,.14,HFF.gruenD,0,1.9,W/2+.06,g);box(1.9,.3,.2,HFF.ziegelD,0,3.45,W/2+.08,g);box(2,.25,.7,HFF.kaiH,0,.12,W/2+.5,g);
  for(let k=0;k<4;k++){const s=grp(0,0,0,g);s.rotation.y=k*1.5708;deFenster(s,0,5.6,W/2+.02,.8,1.3,0xeae2d0,HFF.glas)}
  /* Ausguck: auskragende Plattform, ringsum Glas, Dach, Umgang mit Geländer */
  const a=grp(0,Hh,0,g);box(A+1.2,.3,A+1.2,HFF.weiss,0,.15,0,a,true);
  [-1,1].forEach(s=>{box(A,.55,.12,HFF.weiss,0,.58,s*A/2,a);box(.12,.55,A,HFF.weiss,s*A/2,.58,0,a);glas(A,2.7,.06,0,2.2,s*A/2,a);glas(.06,2.7,A,s*A/2,2.2,0,a);
    box(A+1.2,.07,.07,HFF.weiss,0,1.3,s*3.05,a);box(.07,.07,A+1.2,HFF.weiss,s*3.05,1.3,0,a)});
  [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>box(.16,3.4,.16,HFF.weiss,p[0]*A/2,2,p[1]*A/2,a));
  for(let i=0;i<5;i++){const q=-3.05+i*1.525;[[q,-3.05],[q,3.05],[-3.05,q],[3.05,q]].forEach(p=>box(.06,1,.06,HFF.weiss,p[0],.8,p[1],a))}
  box(A+.6,.22,A+.6,HFF.marine,0,3.78,0,a,true);
  /* drinnen: Pult mit Bildschirm, Lotse mit Fernglas schaut auf den Strom (-z) */
  box(1.8,.9,.6,0xd8d8d0,-1.2,.75,-1.9,a);box(.8,.5,.06,0x1a2230,-1.2,1.45,-2.1,a);foLeucht(a,gBox,0x2a6a5a,-1.2,1.45,-2.06,.7,.4,.02);
  const m=hfMensch(.6,-1.4,Math.PI,6,{s:1.3,fernglas:1,j:0x1f3a68,h:0x1a2238,y:.3},a);bewegt(m.kopf,t=>{m.kopf.rotation.y=Math.sin(t*.4)*.35});
  /* auf dem Dach: Radar dreht sich, Topplicht, Antennen, Wimpel */
  cyl(.08,1.4,0xd8d8d0,0,4.6,0,a);const rd=grp(0,5.3,0,a);box(2.2,.14,.3,0x2a2a2e,0,0,0,rd);cyl(.18,.24,0x8a8e92,0,-.14,0,rd);bewegt(rd,t=>{rd.rotation.y=t*1.4});foLeucht(a,gSph,0xfffff0,0,5.5,0,.12);
  [[-1.8,-1.6],[-1.4,-2]].forEach(p=>cyl(.03,1.8,0xf2f0ea,p[0],4.8,p[1],a));swWimpel(a,2,3.9,2,HFB[1],2.2);
  return g}
function swLotsenboot(par){const L=11,B=3.2,H=1.2;hfRumpf(par,L,B,H,0x1a1a1e,HFF.rot);box(L*.78,.2,B+.3,0x111114,-L*.11,.95,0,par);
  const sh=grp(.8,H,0,par);box(3.4,1.6,2.6,HFF.weiss,0,.8,0,sh,true);box(3.44,.55,2.64,HFF.glas,0,1.15,0,sh);box(.1,.55,2.66,HFF.weiss,.4,1.15,0,sh);box(3.8,.14,3,HFF.weiss,0,1.67,0,sh);swLichter(sh,1.1,1.52,1.36);
  /* Mast mit Radar, Topplicht und Signalflagge H (weiß am Mast, rot außen: Lotse an Bord) */
  cyl(.06,2.4,0xd8d8d0,-.8,2.85,0,sh);const rd=grp(-.8,2.2,0,sh);box(1.5,.1,.22,0x2a2a2e,0,0,0,rd);bewegt(rd,t=>{rd.rotation.y=t*2.4});foLeucht(sh,gSph,0xfffff0,-.8,4.1,0,.12);
  const f=grp(-.8,3.5,0,sh);box(.36,.5,.03,0xf6f6f2,-.2,0,0,f);box(.36,.5,.03,HFF.rot,-.56,0,0,f);bewegt(f,t=>{f.rotation.y=Math.sin(t*2.6)*.3});
  swRing(sh,-1.75,.9,0,Math.PI/2,.6);
  /* Bugreling, Poller an Deck */
  [-1,1].forEach(s=>{box(2.6,.06,.06,HFF.weiss,3.4,H+.85,s*1.2,par);for(let i=0;i<3;i++)box(.05,.85,.05,HFF.weiss,2.3+i*1.1,H+.42,s*1.2,par)});[[-4.4,1],[3.6,1]].forEach(p=>cyl(.15,.35,0x2a2a2e,p[0],H+.17,p[1],par));
  const b=hfMensch(-3.4,.6,0,12,{y:H,s:1.3,j:0x1a1a1e,h:0x2a2a3a,muetze:0x1a1a1e},par);armSchwung(b,'ar',1,.3,1.6,0);return par}
function swFrachter(par){const L=22,B=5.6,H=3.2;hfRumpf(par,L,B,H,0x2a4a6a,HFF.rot);
  /* Aufbau mit Brücke hinten, Brückennocken mit Positionslichtern, Schornstein, Radar */
  const a=grp(-7.6,H,0,par);box(3.6,4,4.8,HFF.weiss,0,2,0,a,true);box(3.64,.7,4.84,HFF.glas,0,3.4,0,a);box(1.8,.2,6.8,HFF.weiss,.6,3.1,0,a);box(4,.18,5.2,HFF.weiss,0,4.09,0,a);for(let i=0;i<3;i++)box(3,.4,4.84,HFF.glas,0,.9+i*.9,0,a);
  swLichter(a,.6,3.4,3.45);cyl(.65,2.2,0xc8342a,-1,5.2,0,a);cyl(.68,.4,0x1a1a1e,-1,6.4,0,a);
  cyl(.06,2.4,0xd8d8d0,.6,5.3,0,a);foLeucht(a,gSph,0xfffff0,.6,6.55,0,.14);const rd=grp(.6,4.6,0,a);box(2,.12,.26,0x2a2a2e,0,0,0,rd);bewegt(rd,t=>{rd.rotation.y=-t*1.6});
  /* Container an Deck (feste Größen, Rippen) und Lukendeckel */
  [[-2.6,-1.3,0,HFB[1]],[-2.6,-1.3,1,HFB[5]],[3.5,-1.3,0,HFB[2]],[3.5,-1.3,1,HFB[3]],[3.5,1.3,0,HFB[0]]].forEach(c=>hfContainer(par,c[0],H+.06+c[2]*2.62,c[1],c[3],0,false));box(3.8,.3,2,0x2f5a4a,-3.7,H+.2,1.1,par);for(let i=0;i<4;i++)box(.06,.04,2,0x24483a,-5.3+i*1.1,H+.37,1.1,par);
  /* Vormast mit Licht, Ankerklüsen am Bug, Reling */
  cyl(.08,4,0xd8d8d0,8.4,H+2,0,par);foLeucht(par,gSph,0xfffff0,8.4,H+4.1,0,.14);[-1,1].forEach(s=>{const k=cyl(.14,.7,0x2a2a2e,8,H-.9,s*1.75,par);k.rotation.x=s*.5});
  [-1,1].forEach(s=>{box(15,.06,.06,HFF.weiss,-2.4,H+1,s*(B/2-.1),par);for(let i=0;i<9;i++){const x=-9.6+i*1.85;if(s>0&&Math.abs(x+1.5)<.5)continue;box(.06,1,.06,HFF.weiss,x,H+.5,s*(B/2-.1),par)}});
  /* Lotsenleiter an Steuerbord (Strickleiter mit Holzsprossen) */
  const lz=B/2+.03;[-.3,.3].forEach(q=>cyl(.025,2.6,0xe8dcc0,-1.5+q,1.9,lz,par));for(let i=0;i<7;i++)box(.7,.06,.12,0x8a5a32,-1.5,.75+i*.38,lz+.04,par);
  /* Matrose oben an der Reling hilft */
  const m=hfMensch(-1.2,1.9,0,14,{y:H,s:1.3,matrose:1,j:0xf6f6f2,h:0x1f3a68},par);armSchwung(m,'ar',1.3,.3,1.2,0);
  /* Lotsin (Rettungsweste, Helm) klettert langsam hinauf und wieder hinunter */
  const p=hfMensch(-1.5,lz+.36,Math.PI,8,{s:1.3,j:0x1f3a68,h:0x1a2238,weste:0xf2c02a,helm:0xf6f6f2},par);
  bewegt(p.g,t=>{const k=(1-Math.cos(t*.35))/2,q=Math.sin(t*3.2)*.4;p.g.position.y=1.15+k*1.85;p.ar.rotation.x=-2.7+q;p.al.rotation.x=-2.7-q;p.bl.rotation.x=-.5+q;p.br.rotation.x=-.5-q});
  p.g.userData.fahrt=1;return par}
function ortLotsenstation(){const R=rahmen('Lotsenstation mit Lotsenboot'),g=R.g,K=swKai(R,-.046,-2.1),kg=K.g;
  /* Boden an Land: Pflaster mit Ringen, heller Kaistreifen */
  R.sch(0,6.4,6.6,0xb4aea4,.04);for(let ri=1;ri<=5;ri++){const rr=ri*1.15,n=Math.round(rr*6.283/1.1);for(let j=0;j<n;j++){const a=j/n*6.283+ri*.4;R.i('box',Math.cos(a)*rr,.06,6.4+Math.sin(a)*rr,.8,.04,.5,[0xa8a298,0xbcb6ac,0x9a948a][(j+ri)%3],-a)}}
  for(let u=-11;u<=11;u+=.9){if(Math.abs(u-4)<2.2)continue;K.i('box',u,.08,.9,.8,.04,.4,0xd8d2c4)}
  /* Kaikante: Poller mit Möwen, Kettenpfosten (Lücke an der Gangway) */
  [-10,-4.6,9.6].forEach((u,i)=>{const q=K.Q(u,.6);hfPoller(q[0],q[1],g);R.k(q[0],q[1],.45);if(i!==1)hfMoeweSitzt(g,q[0],.86,q[1],1+i)});
  for(let u=-10.8;u<=10.8;u+=1.5){if(Math.abs(u-4)<2.4)continue;K.i('cyl',u,.55,1.6,.08,1.1,.08,0x22262a);K.i('sph',u,1.12,1.6,.11,.11,.11,0x22262a);if(u+1.5<=10.8&&Math.abs(u+1.5-4)>=2.4)K.i('box',u+.75,.86,1.6,1.45,.04,.04,0x4a4e52)}
  /* Lotsenturm und Lotsenhaus */
  swLotsenturm(g,-7.6,4.6);R.kasten(-7.6,4.6,4.2,4.2,0);
  hfHaus(g,7.4,5.2,5.6,4,{stock:1,dach:HFF.kupfer});R.kasten(7.4,5.2,5.8,4.2,0);swRing(g,7.4,1.9,3.15,0,.7);
  /* Bank mit Großvater, Kind zeigt auf das Lotsenboot */
  {const q=R.P(-3.6,1.6);hfBank(q[0],q[1],Math.PI+R.ry);hfMensch(-3.2,1.6,Math.PI,10,{sitzt:1,y:.67,s:1.3,hr:0xd8d8d0,j:0x5a6a48},g);const k=hfR(R,-1.4,.9,Math.PI+.35,4,{s:1,ruck:HFB[0]});armSchwung(k,'ar',2.4,.15,2,0)}
  /* Lotse mit Tasche geht vom Haus zur Gangway und zurück */
  hfLaeufer(R,[[4.2,8.8],[3.7,2.8],[2.7,3],[3.2,9]],.8,0,15,{s:1.3,j:0x1f3a68,h:0x1a2238,koffer:2});
  /* Gangway vom Kai zum Ponton */
  {const a=grp(4,.26,-.75,kg);a.rotation.x=.062;box(3.5,.12,4.6,0x6a6e72,0,0,0,a,true);for(let i=0;i<8;i++)box(3.3,.03,.12,0x8a8e92,0,.07,-2.05+i*.58,a);
    [-1,1].forEach(s=>{for(let i=0;i<5;i++)box(.07,1.05,.07,HFF.weiss,s*1.7,.55,-2.1+i*1.05,a);box(.09,.09,4.6,HFF.weiss,s*1.7,1.08,0,a);box(.05,.05,4.6,HFF.weiss,s*1.7,.6,0,a)})}
  K.linie(2.25,1.6,2.25,-2.9,.15);K.linie(5.75,1.6,5.75,-2.9,.15);{const w=K.W(4,0);SW_GANG.push({x:w[0],z:w[1],h:1.75})}
  /* Ponton: Schwimmkörper, Holzdeck, Reling, Fender, Poller mit Leinen zum Lotsenboot */
  box(14,.42,3.6,0x2e3a4a,4,.21,-4.6,kg,true);box(14.06,.09,3.66,0xf2f0ea,4,.355,-4.6,kg);box(13.8,.05,3.4,0xb8a888,4,.445,-4.6,kg);for(let i=0;i<14;i++)K.i('box',-2.5+i,.48,-4.6,.05,.02,3.3,0x9a8a6a);
  for(let u=-2.8;u<=10.81;u+=1.2){K.i('cyl',u,.97,-6.3,.05,1,.05,0xf2f0ea);K.i('cyl',u+.6,.25,-6.55,.26,.34,.26,0x1a1a1e)}box(13.8,.07,.07,0xf2f0ea,4,1.47,-6.3,kg);box(13.8,.05,.05,0xf2f0ea,4,1,-6.3,kg);
  [-2.9,10.9].forEach(u=>{for(let v=-3;v>=-6.2;v-=1.05)K.i('cyl',u,.97,v,.05,1,.05,0xf2f0ea);box(.07,.07,3.4,0xf2f0ea,u,1.47,-4.6,kg)});
  [[-2.9,2.25],[5.75,10.9]].forEach(p=>{box(p[1]-p[0],.07,.07,0xf2f0ea,(p[0]+p[1])/2,1.47,-2.9,kg);for(let u=p[0]+.4;u<p[1];u+=1.2)K.i('cyl',u,.97,-2.9,.05,1,.05,0xf2f0ea)});
  K.linie(-2.9,-6.35,10.9,-6.35,.15);K.linie(-2.9,-2.9,-2.9,-6.35,.15);K.linie(10.9,-2.9,10.9,-6.35,.15);K.linie(-2.9,-2.9,2.25,-2.9,.15);K.linie(5.75,-2.9,10.9,-2.9,.15);
  [0,8.6].forEach(u=>{hfPoller(u,-5.9,kg).position.y=.47;K.k(u,-5.9,.4);deStab(kg,[u,1.05,-5.9],[u<4?.6:7.6,1.5,-7.6],.03,0xd8c898)});
  swRing(kg,2.6,1.15,-6.22,0,.8);swRing(kg,-2.82,1.15,-4.6,Math.PI/2,.8);
  /* Lotse wartet mit Tasche, Festmacherin an der Leine */
  {const m=hfMensch(9.9,-3.6,Math.PI+.4,16,{y:.47,s:1.3,j:0x2a3a5a,h:0x1a2238,koffer:4},kg);K.k(9.9,-3.6,.55);bewegt(m.kopf,t=>{m.kopf.rotation.y=Math.sin(t*.5)*.4})}
  {const f=hfMensch(1.3,-5.4,Math.PI,9,{y:.47,s:1.3,helm:HFF.orange,weste:HFF.orange,j:0x1f3a68},kg);K.k(1.3,-5.4,.55);armSchwung(f,'ar',1.2,.45,1.8,0);armSchwung(f,'al',1,.4,1.8,1)}
  /* Lotsenboot am Ponton, Frachter auf dem Strom mit Lotsenleiter */
  {const h=grp(4,0,-8.35,kg),s=grp(0,0,0,h);swLotsenboot(s);swSchaukel(s,0,1);K.kasten(4,-8.35,11,3.4,0)}
  {const h=grp(3,0,-13.4,kg),s=grp(0,0,0,h);swFrachter(s);swSchaukel(s,2,.45);K.kasten(3,-13.4,22,5.8,0)}
  {const c=R.P(2,-9);hfMoewe(c[0],c[1],7,10,0,.33)}
  /* Rand an Land */
  {const q=R.P(11.6,.8);baum(q[0],q[1],2,.8)}swRand(R,12.2,1.2,[[-7.6,4.6,4.4,4.4],[7.4,5.2,5.8,4.2]],0)}

/* ---------- Seenotkreuzer: rot-weißer Rettungskreuzer am Kai mit Tochterboot in der Heckwanne, Mannschaft übt mit Wurfleine und Rettungsinsel, Station mit rotem Dach ---------- */
function swKreuzer(par){const L=20,B=5.2,H=2.1,R0=0xd8402a;hfRumpf(par,L,B,H,R0,0x2a2a2e);box(L*.78,.3,B+.08,HFF.weiss,-L*.11,1.45,0,par);
  /* Deckshaus, Brücke mit Fensterband, Positionslichter, Gittermast mit Radar, Suchscheinwerfer */
  box(7.4,2,4.2,HFF.weiss,.9,H+1,0,par,true);for(let i=0;i<4;i++)[-1,1].forEach(s=>box(.9,.6,.05,HFF.glas,-2+i*1.6,H+1.2,s*2.11,par));
  box(4.6,1.7,4.4,HFF.weiss,1.6,H+2.85,0,par,true);box(4.64,.7,4.44,HFF.glas,1.6,H+3.05,0,par);box(5.2,.14,4.9,R0,1.6,H+3.77,0,par);swLichter(par,2.6,H+3.55,2.26);
  [-1,1].forEach(s=>deStab(par,[1,H+3.84,s*.6],[1,H+7.2,0],.07,R0));for(let i=0;i<3;i++)box(.06,.06,1.1-i*.3,R0,1,H+4.6+i*.9,0,par);
  const rd=grp(1,H+5.3,0,par);box(2.4,.14,.3,0x2a2a2e,0,0,0,rd);cyl(.15,.2,0x8a8e92,0,-.12,0,rd);bewegt(rd,t=>{rd.rotation.y=t*1.8});foLeucht(par,gSph,0xfffff0,1,H+7.3,0,.14);
  {const s=cyl(.24,.4,0x2a2a2e,3.7,H+4.05,0,par);s.rotation.z=Math.PI/2;foLeucht(par,gCyl,0xfff6d0,3.92,H+4.05,0,.2,.04,.2).rotation.z=Math.PI/2}
  /* Rettungsinseln in weißen Behältern auf dem Deckshaus */
  [-1,1].forEach(s=>{const c=cyl(.38,1.2,0xf2f0ea,-1.9,H+2.38,s*1.1,par);c.rotation.z=Math.PI/2;box(.1,.5,.9,0x8a8e92,-1.9,H+2.15,s*1.1,par)});
  /* Heckwanne mit Tochterboot (liegt schräg in der Wanne, Heck ragt über das Spiegelheck) */
  [-1,1].forEach(s=>box(4.6,.7,.3,HFF.weiss,-7.7,H+.35,s*1.45,par));box(4.6,.06,2.6,0x3a3e44,-7.7,H+.09,0,par);
  const tb=grp(-7.6,H+.14,0,par);tb.rotation.z=.05;hfRumpf(tb,5.4,2.2,.8,R0,0x2a2a2e);box(1.6,1,1.5,HFF.weiss,.4,1.3,0,tb);box(1.64,.4,1.54,HFF.glas,.4,1.5,0,tb);box(1.8,.1,1.7,R0,.4,1.85,0,tb);cyl(.04,.9,0xd8d8d0,0,2.3,0,tb);
  const tm=hfMensch(-1.5,.2,Math.PI/2,21,{y:.8,s:1.3,j:0xe8582a,h:0x2a2a3a,helm:0xf6f6f2},tb);armSchwung(tm,'ar',2.7,.35,3.2,0);
  /* Reling, Fender zur Kaiseite (-z), Anker am Bug, Poller an Deck */
  [-1,1].forEach(s=>{box(15.2,.06,.06,HFF.weiss,-2.2,H+.95,s*(B/2-.12),par);for(let i=0;i<8;i++)box(.06,.95,.06,HFF.weiss,-9.6+i*2.1,H+.47,s*(B/2-.12),par)});
  [-6.5,-1.5,3.5].forEach(x=>cyl(.26,.9,0x1a1a1e,x,1.3,-(B/2+.24),par));{const k=cyl(.14,.7,0x2a2a2e,7.4,H-.8,1.6,par);k.rotation.x=.5}[[8.4,0],[-9.4,1.6],[-9.4,-1.6]].forEach(p=>cyl(.16,.35,0x2a2a2e,p[0],H+.17,p[1],par));
  return par}
function swInsel(par,x,z,ry){const g=grp(x,0,z,par);g.rotation.y=ry||0;[.3,.74].forEach(y=>{const t=new THREE.Mesh(SW_SCHLAUCH,mat(0xf26a2a));t.rotation.x=Math.PI/2;t.position.y=y;g.add(t)});cyl(1.3,.1,0x2a2a2e,0,.1,0,g);
  const d=mesh(SW_KUPPEL,0xf26a2a,0,.9,0,1,.85,1,g);d.rotation.y=Math.PI*.75;const b=new THREE.Mesh(new THREE.TorusGeometry(1.2,.12,5,12,Math.PI),mat(0xe8582a));b.position.y=.9;b.rotation.y=Math.PI/2;g.add(b);foLeucht(g,gSph,0xfff6c0,0,2.05,0,.1);
  for(let i=0;i<8;i++){const a=i/8*6.283;sph(.05,0xf6f6f2,Math.cos(a)*1.56,.55,Math.sin(a)*1.56,g)}return g}
function ortSeenotkreuzer(){const R=rahmen('Seenotkreuzer'),g=R.g,K=swKai(R,-.058,-1.65),kg=K.g;
  /* Boden: Kai aus großen Platten, Platz vor der Station */
  R.sch(0,6.6,6.4,0xbcb6aa,.04);for(let i=0;i<7;i++)for(let j=0;j<6;j++){const x=-5.1+i*1.7,z=1.9+j*1.7;if(Math.hypot(x,z-6.6)>6.1)continue;R.i('box',x,.06,z,1.6,.04,1.6,[0xb0aaa0,0xc4beb2,0xa8a298][(i+j)%3])}
  for(let u=-11;u<=11.2;u+=.9)K.i('box',u,.08,.9,.8,.04,.4,0xd8d2c4);
  /* Rettungskreuzer am Kai (Bug nach Norden zur See), schaukelt */
  const h=grp(.5,0,-4.7,kg);h.rotation.y=Math.PI;const s=grp(0,0,0,h);swKreuzer(s);swSchaukel(s,1,.8);K.kasten(.5,-4.7,20,5.4,0);
  /* Mannschaft an Bord: Vormann am Bug gibt Zeichen, Retter wirft die Wurfleine zum Kai */
  {const v=hfMensch(6.3,.5,Math.PI/2,23,{y:2.1,s:1.3,j:0xe8582a,h:0x2a2a3a,helm:0xf6f6f2,funk:1},s);armSchwung(v,'ar',1.6,.6,1.4,0)}
  const w=hfMensch(-4,-1.6,Math.PI,25,{y:2.1,s:1.3,j:0xe8582a,h:0x2a2a3a,helm:0xf6f6f2},s);bewegt(w.ar,t=>{const k=((t*.18)%1+1)%1;w.ar.rotation.x=k<.12?-2.9+k*8:-1.9+Math.sin(t*.9)*.2});w.al.rotation.x=-.9;
  /* Wurfleine: Wurfknoten fliegt im Bogen zum Kai, die Leine folgt (in Kai-Koordinaten) */
  {const A=[4.5,4.6,-3],Bp=[6.6,3.4,2.3],P=f=>[A[0]+(Bp[0]-A[0])*f,A[1]+(Bp[1]-A[1])*f+4*2*f*(1-f),A[2]+(Bp[2]-A[2])*f];const kn=sph(.16,0xe8d8a0,A[0],A[1],A[2],kg),pk=[];for(let i=1;i<=10;i++)pk.push(sph(.05,0xf2c02a,A[0],A[1],A[2],kg));
    bewegt(kn,t=>{const k=((t*.18)%1+1)%1,f=Math.min(1,Math.max(0,(k-.1)*2.2)),p=P(f);kn.position.set(p[0],p[1],p[2]);pk.forEach((q,i)=>{const r=P(Math.min(f,(i+1)/11));q.position.set(r[0],r[1],r[2])})})}
  {const c=hfMensch(6.6,2.3,Math.PI,27,{s:1.3,j:0xe8582a,h:0x2a2a3a,helm:0xf6f6f2},kg);K.k(6.6,2.3,.6);c.ar.rotation.x=-2.6;c.al.rotation.x=-2.4;bewegt(c.al,t=>{c.al.rotation.x=-2.4+Math.sin(t*1.1)*.2})}
  /* Festmacherleinen zu den Pollern, Poller */
  [[-9.4,.7,-8,-3.1],[11,.7,9.9,-3.2]].forEach(p=>{hfPoller(p[0],p[1],kg);K.k(p[0],p[1],.45);deStab(kg,[p[0],.9,p[1]],[p[2],2.3,p[3]],.035,0xd8c898)});hfMoeweSitzt(kg,-9.4,.86,.7,1);
  /* Rettungsinsel auf dem Kai: zwei Retter üben das Einsteigen */
  swInsel(g,-6.4,3.8,0);R.k(-6.4,3.8,1.7);
  {const a=hfMensch(-6.2,4.2,0,29,{sitzt:1,y:.35,s:1.3,j:0xe8582a,h:0x2a2a3a,helm:0xf6f6f2},g);armSchwung(a,'ar',1.6,.4,2,0);const b=hfR(R,-4,4.6,-1.4,30,{s:1.3,j:0xe8582a,h:0x2a2a3a,helm:0xf6f6f2,funk:1});armSchwung(b,'ar',1.9,.5,2.2,1)}
  /* Gestell mit Rettungsringen, Kiste mit Leinen */
  {const q=grp(-10.2,0,1.8,g);q.rotation.y=.3;[-1,1].forEach(x=>cyl(.08,2.2,0xf2f0ea,x*1.1,1.1,0,q,true));box(2.4,.1,.1,0xf2f0ea,0,2.15,0,q);swRing(q,-.55,1.4,0,0,.8);swRing(q,.55,1.4,0,0,.8);R.kasten(-10.2,1.8,2.6,.5,.3)}
  {const q=grp(-2.6,0,2.2,g);box(1.4,.7,.9,0x2f5a8a,0,.35,0,q,true);for(let i=0;i<3;i++){const t=new THREE.Mesh(new THREE.TorusGeometry(.3-i*.06,.05,4,10),mat(0xf2c02a));t.rotation.x=Math.PI/2;t.position.set(0,.75+i*.07,0);q.add(t)}R.kasten(-2.6,2.2,1.5,1,0)}
  /* Station: Backsteinhaus mit rotem Dach, Bootshalle mit Tor */
  hfHaus(g,7.2,6.2,5.6,4,{stock:1,dach:HFF.rot});R.kasten(7.2,6.2,5.8,4.2,0);swWimpel(g,9.6,0,3.8,HFB[0],5.4);R.k(9.6,3.8,.2);
  /* Gäste schauen hinter einer Absperrung zu, Kind winkt */
  {for(let i=0;i<4;i++){const x=.6+i*1.4;cyl(.06,1,0xc8342a,x,.5,2.6,g);sph(.08,0xf6f6f2,x,1.02,2.6,g);if(i<3){box(1.4,.08,.03,0xc8342a,x+.7,.85,2.6,g);box(.7,.08,.035,0xf6f6f2,x+.35,.85,2.6,g)}}R.linie(.6,2.6,4.8,2.6,.15);
    const k=hfR(R,2,3.4,Math.PI,31,{s:1,ruck:HFB[2]});armSchwung(k,'ar',2.8,.45,4,0);hfR(R,3.2,3.6,Math.PI+.2,32,{s:1.3,gast:1})}
  {const c=R.P(0,-8);hfMoewe(c[0],c[1],8,11,1,-.3)}
  {const q=R.P(-11.2,5.4);baum(q[0],q[1],2,.85)}swRand(R,12.2,1.2,[[7.2,6.2,5.8,4.2],[-6.4,3.8,3.4,3.4]],1)}

/* ---------- Feuerlöschboot: rotes Löschboot mit drei Wasserwerfern (Wasserbögen aus Tropfen), Feuerwehrleute an Deck und am Kai, Schläuche, Hydrant, Gerätehaus, Löschfahrzeug ---------- */
function swMonitor(par,x,y,z,dx,dy,dz){const g=grp(x,y,z,par);cyl(.22,.35,0x8a8e92,0,.17,0,g);const L=Math.hypot(dx,dy,dz),e=[dx/L*1.1,.35+dy/L*1.1,dz/L*1.1];deStab(g,[0,.3,0],e,.09,0xb8bcc0);cyl(.13,.12,0x6a6e72,e[0],e[1],e[2],g);return [x+e[0],y+e[1],z+e[2]]}
function swLoeschboot(par){const L=16,B=4.8,H=1.6,G=HFF.rot;hfRumpf(par,L,B,H,G,0x2a2a2e);box(L*.78,.26,B+.08,HFF.weiss,-L*.11,1.1,0,par);
  box(6,2,3.6,HFF.weiss,-.4,H+1,0,par,true);for(let i=0;i<3;i++)[-1,1].forEach(s=>box(.8,.6,.05,HFF.glas,-2.6+i*1.4,H+1.2,s*1.81,par));
  box(3.6,1.5,3.6,HFF.weiss,.8,H+2.75,0,par,true);box(3.64,.6,3.64,HFF.glas,.8,H+2.9,0,par);box(4,.14,4,G,.8,H+3.57,0,par);swLichter(par,1.8,H+3.35,1.86);
  cyl(.06,1.8,0xd8d8d0,-.6,H+4.5,0,par);foLeucht(par,gSph,0xfffff0,-.6,H+5.45,0,.13);const rd=grp(-.6,H+4.2,0,par);box(1.6,.12,.24,0x2a2a2e,0,0,0,rd);bewegt(rd,t=>{rd.rotation.y=t*1.6});[-1,1].forEach(s=>sph(.13,0x2a4ad8,-.2,H+3.72,s*1.4,par));
  /* Wasserwerferturm hinten mit Plattform und Geländer */
  box(.9,4,.9,G,-5.5,H+2,0,par,true);box(1.9,.12,1.9,0xd8d8d0,-5.5,H+4.06,0,par);[-1,1].forEach(s=>{box(1.9,.06,.06,0xd8d8d0,-5.5,H+4.9,s*.92,par);box(.06,.06,1.9,0xd8d8d0,-5.5+s*.92,H+4.9,0,par)});[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>box(.06,.8,.06,0xd8d8d0,-5.5+p[0]*.92,H+4.5,p[1]*.92,par));
  for(let i=0;i<5;i++)box(.5,.05,.05,0xd8d8d0,-5.5,H+.4+i*.8,.48,par);
  /* Schlauchrollen und Poller an Deck, Bugreling */
  [[-3.8,-1.4],[-4.4,1.5]].forEach(p=>{const c=cyl(.4,.18,0xe8e0d0,p[0],H+.1,p[1],par);cyl(.12,.2,0x8a8e92,p[0],H+.11,p[1],par)});[[6.4,0],[-7.4,1.6],[-7.4,-1.6]].forEach(p=>cyl(.16,.35,0x2a2a2e,p[0],H+.17,p[1],par));
  [-1,1].forEach(s=>{box(4,.06,.06,HFF.weiss,4.4,H+.9,s*(B/2-.15),par);for(let i=0;i<4;i++)box(.05,.9,.05,HFF.weiss,2.9+i*1.1,H+.45,s*(B/2-.15),par)});
  /* drei Wasserwerfer schießen Wasserbögen ins Hafenbecken (Backbord, -z) */
  const a=swMonitor(par,-5.5,H+4.12,0,.1,.75,-1),b=swMonitor(par,.8,H+3.64,0,.35,.8,-1),c=swMonitor(par,5.6,H,0,.5,.6,-1);
  swBogen(par,a,.12,-1,9.5,2.6,0);swBogen(par,b,.35,-1,8,2.2,.4);swBogen(par,c,.5,-1,5.5,1.6,.7,10);
  /* Feuerwehrleute an Bord */
  const f1=hfMensch(-5.5,.5,Math.PI,33,{y:H+4.12,s:1.3,j:0x1f2a48,h:0x1f2a48,helm:0xe8e4d4},par);f1.ar.rotation.x=-1.4;f1.al.rotation.x=-1.4;bewegt(f1.g,t=>{f1.g.rotation.y=Math.PI+Math.sin(t*.5)*.15});
  const f2=hfMensch(5.2,.9,Math.PI,34,{y:H,s:1.3,j:0x1f2a48,h:0x1f2a48,helm:0xe8e4d4},par);f2.ar.rotation.x=-1.2;armSchwung(f2,'al',1.2,.2,1.5,0);
  const f3=hfMensch(-4.2,.3,-Math.PI/2,35,{y:H,s:1.3,j:0x1f2a48,h:0x1f2a48,helm:0xe8e4d4,funk:1},par);return par}
function swFeuerwehrauto(par,x,z,ry){const g=grp(x,0,z,par);g.rotation.y=ry||0;const F=HFF.rot;box(6.4,.4,2.3,0x2a2a2e,0,.75,0,g);
  box(1.8,1.9,2.3,F,2.3,1.9,0,g,true);box(.06,.8,1.9,HFF.glas,3.22,2.3,0,g);[-1,1].forEach(s=>box(1,.7,.06,HFF.glas,2.4,2.3,s*1.16,g));
  box(4.4,2.4,2.36,F,-.8,2.15,0,g,true);for(let i=0;i<3;i++)[-1,1].forEach(s=>{box(1.3,1.9,.04,0xe8e4dc,-2.3+i*1.5,2.1,s*1.2,g);for(let j=0;j<6;j++)box(1.3,.03,.05,0xb8b4ac,-2.3+i*1.5,1.3+j*.3,s*1.21,g)});
  box(6.4,.14,.04,0xf6f6f2,0,1.05,1.17,g);box(6.4,.14,.04,0xf6f6f2,0,1.05,-1.17,g);
  [-1,1].forEach(s=>{box(4.2,.08,.08,0xb8bcc0,-.8,3.55,s*.5,g);for(let i=0;i<8;i++)box(.06,.06,1,0xb8bcc0,-2.8+i*.55,3.55,0,g)});[-1,1].forEach(s=>sph(.13,0x2a4ad8,2.7,2.95,s*.8,g));
  [[2.2,1],[2.2,-1],[-2.2,1],[-2.2,-1]].forEach(p=>{const r=cyl(.48,.36,0x1a1a1e,p[0],.48,p[1]*1.08,g);r.rotation.x=Math.PI/2});return g}
function ortFeuerloeschboot(){const R=rahmen('Feuerlöschboot'),g=R.g,K=swKai(R,.19,-1.6),kg=K.g;
  /* Boden: Kaiplatten, rote Aufstellfläche vor dem Gerätehaus */
  R.sch(0,6.2,6.2,0xbcb6aa,.04);for(let i=0;i<8;i++)for(let j=0;j<7;j++){const x=-6+i*1.7,z=.8+j*1.7;if(Math.hypot(x,z-6.2)>5.9)continue;R.i('box',x,.06,z,1.6,.04,1.6,[0xb0aaa0,0xc4beb2,0xa8a298][(i+j)%3])}
  box(4.2,.05,3,0xa84a3e,-6.4,.09,8.9,g);for(let i=0;i<4;i++)box(.2,.02,2.8,0xf6f6f2,-7.8+i*.95,.125,8.9,g);
  for(let u=-10;u<=11;u+=.9)K.i('box',u,.08,.9,.8,.04,.4,0xd8d2c4);
  [-8.6,9.6].forEach((u,i)=>{const q=K.Q(u,.6);hfPoller(q[0],q[1],g);R.k(q[0],q[1],.45);if(i)hfMoeweSitzt(g,q[0],.86,q[1],2)});
  /* Löschboot im Hafenbecken, Bug nach Osten */
  {const h=grp(2,0,-5.1,kg),s=grp(0,0,0,h);swLoeschboot(s);swSchaukel(s,.5,.9);deStab(kg,[-8.6,.9,.6],[-4.6,1.8,-3.2],.035,0xd8c898);deStab(kg,[9.6,.9,.6],[8.4,1.8,-3],.035,0xd8c898)}
  /* Übungsziel auf einem Floß (Zielscheibe, kein Feuer) */
  {const f=grp(1.5,0,-15.5,kg);box(2.4,.35,2.4,0xf2c02a,0,.2,0,f);box(.12,2,1.8,0xf6f6f2,0,1.3,0,f);[.7,.45,.2].forEach((r,i)=>{const c=cyl(r,.14,i%2?0xf6f6f2:HFF.rot,.08,1.4,0,f);c.rotation.z=Math.PI/2});bewegt(f,t=>{f.position.y=Math.sin(t*1.1)*.06;f.rotation.z=Math.sin(t*.8)*.04})}
  /* Gerätehaus mit Rolltor */
  {const q=grp(-6.4,0,5.4,g);box(4.6,3.6,3.6,HFF.ziegel,0,1.8,0,q,true);box(4.8,.3,3.8,HFF.kaiD,0,3.75,0,q);box(3.2,2.9,.1,HFF.rot,0,1.45,1.82,q);for(let i=0;i<9;i++)box(3.2,.03,.12,0xa82a22,0,.2+i*.32,1.84,q);box(3.5,.18,.16,HFF.kaiH,0,3.0,1.86,q);
    [-1,1].forEach(s=>{const sd=grp(s*2.3,0,0,q);sd.rotation.y=s*1.57;deFenster(sd,0,1.9,.02,1,1.4,0xeae2d0,HFF.glas)});const hz=grp(0,0,-1.8,q);hz.rotation.y=Math.PI;deFenster(hz,-1,1.9,.02,1,1.4,0xeae2d0,HFF.glas);deFenster(hz,1,1.9,.02,1,1.4,0xeae2d0,HFF.glas);
    foLeucht(q,gSph,0x3a5ae8,1.9,3.2,1.9,.12);R.kasten(-6.4,5.4,4.8,3.8,0)}
  swFeuerwehrauto(g,6.4,6,-.3);R.kasten(6.4,6,6.6,2.6,-.3);
  /* Hydrant, Schlauchleitung zum Strahlrohr am Kai; Feuerwehrfrau spritzt mit dem Strahlrohr ins Becken */
  {const q=grp(-2.4,0,3.4,g);cyl(.18,.9,HFF.rot,0,.45,0,q,true);sph(.2,HFF.rot,0,.92,0,q);[-1,1].forEach(s=>{const c=cyl(.08,.2,0xb8bcc0,s*.22,.6,0,q);c.rotation.z=Math.PI/2});R.k(-2.4,3.4,.3)}
  {const P=[[-2.15,3.4],[-2.8,2.7],[-3.8,2.3],[-4.6,1.7],[-5.3,1.2],[-5.9,.9]];for(let i=0;i<P.length-1;i++)deStab(g,[P[i][0],.12,P[i][1]],[P[i+1][0],.12,P[i+1][1]],.07,0xe8e0d0)}
  {const m=hfMensch(-6.1,.8,Math.PI+.35,36,{s:1.3,j:0x1f2a48,h:0x1f2a48,helm:0xe8e4d4},g);R.k(-6.1,.8,.6);m.ar.rotation.x=-1.25;m.al.rotation.x=-1.1;const r=grp(0,-.85,.3,m.ar);cyl(.08,.6,0xb8bcc0,0,-.1,.1,r).rotation.x=1.2;
    swBogen(g,[-6.6,2.1,-.2],-.45,-1,5.2,1.3,.3,10)}
  {const a=hfR(R,-4.4,1.9,Math.PI+.5,37,{s:1.3,j:0x1f2a48,h:0x1f2a48,helm:0xe8e4d4});a.ar.rotation.x=-.9;a.al.rotation.x=-.9;const b=hfR(R,-1.2,1.6,Math.PI-.3,38,{s:1.3,j:0x1f2a48,h:0x1f2a48,helm:0xf6f6f2,funk:1});armSchwung(b,'ar',1.5,.4,1.3,0)}
  /* Schlauchrollen am Kai */
  [[-3.6,4.4],[-3,5],[-4.2,5.1]].forEach(p=>{R.i('cyl',p[0],.13,p[1],.38,.18,.38,0xe8e0d0);R.i('cyl',p[0],.14,p[1],.12,.2,.12,0x8a8e92)});R.k(-3.6,4.8,.9);
  /* Zuschauer hinter dem Absperrband */
  {for(let i=0;i<3;i++){const x=1.6+i*1.6;cyl(.06,1,0xc8342a,x,.5,2.4,g);if(i<2){box(1.6,.06,.03,0xc8342a,x+.8,.85,2.4,g);box(.8,.06,.035,0xf6f6f2,x+.4,.85,2.4,g)}}R.linie(1.6,2.4,4.8,2.4,.15);
    const k=hfR(R,2.6,3.3,Math.PI-.1,39,{s:1,ruck:HFB[4]});armSchwung(k,'ar',2.6,.4,3.6,0);hfR(R,3.8,3.5,Math.PI,40,{s:1.3,gast:1,rock:true})}
  {const c=R.P(2,-8);hfMoewe(c[0],c[1],7,10,2,.36)}
  {const q=R.P(10.4,1.4);baum(q[0],q[1],0,.85)}swRand(R,11.2,2,[[-6.4,5.4,4.8,3.8],[6.4,6,6.6,3]],2)}

/* ---------- Revierzentrale mit Radar: Gebäude mit großer Glasfront (drinnen Pulte mit Bildschirmen, Funkerin, Lagebild an der Wand), Kanzel mit Radarantenne, Antennenmast, Modell des Fahrwassers ---------- */
function ortRevierzentrale(){const R=rahmen('Revierzentrale mit Radar'),g=R.g;g.userData.fahrt=1;
  R.sch(0,0,13,0x86ae5a,.04);R.sch(0,-.6,10,0xc8c4ba,.08);for(let x=-8.8;x<=8.8;x+=1.6)for(let z=-9.8;z<=8.6;z+=1.6){if(Math.hypot(x,z+.6)>9.4)continue;R.i('box',x,.1,z,1.5,.03,1.5,[0xc0bcb2,0xd0ccc2,0xb8b4aa][Math.abs(Math.round(x*3+z))%3])}
  /* Gebäude: Backstein, Glasfront zum Platz, flaches Dach */
  const b=grp(0,0,-6,g),W=13,D=6.4,H=4.2;box(W,H,.4,HFF.ziegel,0,H/2,-D/2+.2,b,true);[-1,1].forEach(s=>box(.4,H,D,HFF.ziegel,s*(W/2-.2),H/2,0,b,true));
  box(W,.7,.4,HFF.ziegel,0,.35,D/2-.2,b,true);box(W+.4,.35,D+.4,0xe8e4dc,0,H+.17,0,b,true);box(W,.4,.36,0xe8e4dc,0,H-.2,D/2-.2,b);glas(W-.4,H-1.1,.06,0,.7+(H-1.1)/2,D/2-.2,b);
  for(let i=0;i<=6;i++)box(.12,H-1.1,.14,0x4a565e,-W/2+.4+i*(W-.8)/6,.7+(H-1.1)/2,D/2-.15,b);box(W-.8,.06,D-.8,0x5a6a78,0,.1,0,b);
  [-1,1].forEach(s=>{const sd=grp(s*W/2,0,0,b);sd.rotation.y=s*1.57;[-1.4,1.4].forEach(z=>deFenster(sd,z,2.2,.02,1,1.6,0xeae2d0,HFF.glas))});{const hz=grp(0,0,-D/2,b);hz.rotation.y=Math.PI;[-4,0,4].forEach(x=>deFenster(hz,x,2.2,.02,1,1.6,0xeae2d0,HFF.glas))}
  /* Lagebild an der Rückwand: Fluss mit Schiffen, ein Schiff fährt */
  box(6.4,2.2,.08,0x14202e,0,2.4,-2.74,b);box(6,.55,.02,0x2a5a8a,0,2.3,-2.68,b);box(6,.5,.02,0x3a6a4a,0,2.85,-2.68,b);box(6,.5,.02,0x3a6a4a,0,1.75,-2.68,b);
  [[-2.4,2.2,0x7aff7a],[-.8,2.4,0xffe25a],[1.6,2.2,0x7aff7a],[2.6,2.4,0xff8a5a]].forEach(p=>foLeucht(b,gBox,p[2],p[0],p[1],-2.65,.22,.1,.02));
  {const m=foLeucht(b,gBox,0x7ae8ff,0,2.3,-2.64,.26,.12,.02);bewegt(m,t=>{m.position.x=-2.8+((t*.08)%1)*5.6})}
  /* drei Pulte mit je zwei Bildschirmen, Stühle */
  [-3.8,0,3.8].forEach((x,k)=>{box(2.6,.08,.9,0xd8d8d0,x,1,-.6,b);[-1,1].forEach(s=>box(.08,.95,.8,0x8a8e92,x+s*1.2,.52,-.6,b));
    [-.6,.6].forEach((q,j)=>{const sc=box(.9,.55,.06,0x1a2230,x+q,1.4,-.9,b);sc.rotation.x=-.15;const f=foLeucht(b,gBox,[0x1f5a3a,0x22486a,0x2a3a6a][(k+j)%3],x+q,1.4,-.86,.8,.45,.02);f.rotation.x=-.15});
    const c=grp(x,0,.3,b);box(.55,.08,.55,0x2a2a2e,0,.62,0,c);box(.55,.6,.08,0x2a2a2e,0,.95,.26,c);cyl(.05,.55,0x2a2a2e,0,.32,0,c)});
  const fk=hfMensch(0,.3,Math.PI,41,{sitzt:1,y:.67,s:1.3,j:0x2f6aa8,h:0x2a2a3a,rock:true},b);box(1.08,.08,.12,0x1a1a1e,0,.5,0,fk.kopf);[-1,1].forEach(s=>sph(.14,0x1a1a1e,s*.52,0,0,fk.kopf));box(.04,.04,.4,0x1a1a1e,.42,-.2,.25,fk.kopf);armSchwung(fk,'ar',1.5,.25,2.2,0);fk.al.rotation.x=-1.3;
  const o2=hfMensch(-3.8,.3,Math.PI,42,{sitzt:1,y:.67,s:1.3,j:0xf6f6f2,h:0x2a2a3a},b);armSchwung(o2,'al',1.4,.2,1.6,1);o2.ar.rotation.x=-1.3;
  const na=hfMensch(2.6,-1.8,Math.PI,43,{s:1.3,j:0x1f3a68,h:0x1a2238,muetze:0x1f3a68},b);armSchwung(na,'ar',2.4,.25,.9,0);
  R.kasten(0,-6,W+.4,D+.4,0);
  /* Kanzel auf dem Dach: ringsum Glas, Lotse mit Fernglas; darüber die große Radarantenne */
  const k=grp(-3.2,H+.35,-.6,b);box(5.6,.2,5,0x4a565e,0,.1,0,k);[-1,1].forEach(s=>{glas(5,2,.06,0,1.3,s*2.2,k);glas(.06,2,4.4,s*2.5,1.3,0,k);box(5,.5,.1,HFF.weiss,0,.45,s*2.2,k);box(.1,.5,4.4,HFF.weiss,s*2.5,.45,0,k)});
  [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>box(.16,2.4,.16,HFF.weiss,p[0]*2.5,1.3,p[1]*2.2,k));box(6,.3,5.4,0x2a3a4a,0,2.5,0,k);
  {const l=hfMensch(.8,-1,Math.PI,44,{y:.2,s:1.3,fernglas:1,j:0x1f3a68,h:0x1a2238},k);bewegt(l.g,t=>{l.g.rotation.y=Math.PI+Math.sin(t*.3)*.5})}
  cyl(.2,2.2,0xd8d8d0,0,3.7,0,k);const rg=grp(0,4.9,0,k);box(5.2,.32,.42,0xf2f0ea,0,.28,0,rg);box(5.2,.06,.5,0x8a8e92,0,.08,0,rg);box(.9,.45,.9,0x8a8e92,0,-.1,0,rg);bewegt(rg,t=>{rg.rotation.y=t*1.1});rg.userData.fahrt=1;
  /* Antennenmast (Gitter) mit Funkantennen und kleinem Radar */
  {const q=grp(8.8,0,-6.6,g),Hm=11;[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>deStab(q,[p[0]*.8,0,p[1]*.8],[p[0]*.18,Hm,p[1]*.18],.07,0xd8d8d0));for(let i=1;i<6;i++){const y=i*1.8,e=.8-(.62*y/Hm);[-1,1].forEach(s=>{box(e*2,.05,.05,0xd8d8d0,0,y,s*e,q);box(.05,.05,e*2,0xd8d8d0,s*e,y,0,q)})}
    [[0,Hm+1,0],[.2,Hm+.6,.2]].forEach(p=>cyl(.03,2,0xf2f0ea,p[0],p[1],p[2],q));const r2=grp(0,9.6,0,q);box(2,.14,.24,0x2a2a2e,0,0,0,r2);bewegt(r2,t=>{r2.rotation.y=-t*.9});foLeucht(q,gSph,0xff3a3a,0,Hm+2.05,0,.12);R.kasten(8.8,-6.6,1.9,1.9,0)}
  /* Modell des Fahrwassers auf einem Tisch, ein Modellschiff fährt; Kinder und Lehrer schauen */
  {const q=grp(-5.8,0,3.4,g);box(3.4,.8,2.2,0x6a5a48,0,.4,0,q,true);box(3.3,.06,2.1,0x6a9a4a,0,.83,0,q);box(3.3,.06,.7,0x2f6aa8,0,.845,0,q);cone(.12,.5,0xf6f6f2,1.3,1.1,.6,q);box(.06,.2,.06,HFF.rot,1.3,1.1,.6,q);
    [[-1.2,-.5,0x2f8a4a],[.6,-.5,0x2f8a4a]].forEach(p=>cone(.08,.22,p[2],p[0],.98,p[1]+.1,q));[[-.4,.5],[1,.5]].forEach(p=>cyl(.07,.18,HFF.rot,p[0],.96,p[1]-.1,q));
    const ms=grp(0,.9,0,q);box(.5,.12,.16,0x2a4a6a,0,0,0,ms);box(.14,.14,.14,HFF.weiss,-.15,.12,0,ms);bewegt(ms,t=>{ms.position.x=Math.sin(t*.3)*1.3;ms.rotation.y=Math.cos(t*.3)>0?0:Math.PI});R.kasten(-5.8,3.4,3.5,2.3,0)}
  {const a=hfR(R,-6.2,5.3,Math.PI,45,{s:1,ruck:HFB[1]});armSchwung(a,'ar',1.9,.3,2.4,0);const c=hfR(R,-4.6,5.1,Math.PI+.3,46,{s:1});const l=hfR(R,-8.2,4.4,Math.PI+.9,47,{s:1.3,gast:1});armSchwung(l,'al',1.7,.3,1.2,1)}
  /* Bank, Fahrradständer */
  {const q=R.P(5.6,3.2);hfBank(q[0],q[1],Math.PI+R.ry);hfMensch(5.2,3.2,Math.PI,48,{sitzt:1,y:.67,s:1.3,gast:1,hr:0xd8d8d0},g)}
  {const q=grp(7.2,0,6.2,g);q.rotation.y=-.6;euFahrrad(0,0,0,HFB[2],q);euFahrrad(0,.8,0,HFB[6],q);R.kasten(7.2,6.2,2.2,1.8,-.6)}
  {const q=R.P(-10.4,-6.4);baum(q[0],q[1],2,.9)}{const q=R.P(10.8,3.4);baum(q[0],q[1],0,.85)}swRand(R,12.3,-13,[[0,-6,13.4,6.8],[8.8,-6.6,2,2],[7.2,6.2,2.4,2.4]],3)}

/* ---------- Wetterwarte mit Sturmflut-Pegel: Wetterturm mit Pegellatte und Sturmflut-Marken, Windmesser (Schalenkreuz), Wetterfahne, Wetterhütte, Regenmesser, Sonnenscheinschreiber, Windsack, Wettertafel mit Barometer, Wetterballon ---------- */
function ortWetterwarte(){const R=rahmen('Wetterwarte mit Sturmflut-Pegel'),g=R.g;
  R.sch(0,0,13,0x8cb462,.04);R.sch(0,1.4,4,0xd8ccae,.08);for(let i=0;i<40;i++){const a=i*2.39996,q=Math.sqrt(i/40)*3.7;R.i('sph',Math.cos(a)*q,.09,1.4+Math.sin(a)*q,.14,.04,.12,[0xc8bc9c,0xb8ac8c,0xe0d4b8][i%3])}
  [[[0,1.4],[5.2,-3.4]],[[0,1.4],[-6.6,-1.4]],[[0,1.4],[-1.6,-5.4]]].forEach(w=>{const a=w[0],e=w[1],L=Math.hypot(e[0]-a[0],e[1]-a[1]),n=Math.ceil(L/.8);for(let i=0;i<=n;i++){const f=i/n;R.i('box',a[0]+(e[0]-a[0])*f,.06,a[1]+(e[1]-a[1])*f,1.4,.04,.85,0xd0c4a4,Math.atan2(e[0]-a[0],e[1]-a[1]))}});
  /* Wetterturm (weiß, Backsteinsockel): Tür, Pegellatte mit Metern, Marken der Sturmfluten 1962 und 1976, auf dem Dach Windmesser und Wetterfahne */
  {const q=grp(5.2,0,-5.6,g),Ht=8.6;box(3.4,.4,3.4,HFF.kaiH,0,.2,0,q,true);box(3,Ht,3,0xeae6dc,0,.4+Ht/2,0,q,true);box(3.06,1.6,3.06,HFF.ziegel,0,1.2,0,q);box(3.3,.3,3.3,HFF.kupfer,0,Ht+.55,0,q);
    box(1.2,2.7,.12,HFF.gruenD,.3,1.75,1.52,q);box(1.5,.24,.16,HFF.ziegelD,.3,3.2,1.54,q);[-1,1].forEach(s=>{const sd=grp(s*1.5,0,0,q);sd.rotation.y=s*1.57;deFenster(sd,0,5.2,.02,.7,1.2,0xeae2d0,HFF.glas)});const hz=grp(0,0,-1.5,q);hz.rotation.y=Math.PI;deFenster(hz,0,5.2,.02,.7,1.2,0xeae2d0,HFF.glas);
    /* Pegellatte: Nullpunkt am Sockel, rote Dezimeter-Felder, Zahlen je Meter */
    box(.46,7.5,.04,0xf6f6f2,-1.02,.4+3.75,1.53,q);for(let d=0;d<75;d+=2)R.i('box',5.2-1.13,.4+d*.1+.05,-5.6+1.565,.2,.1,.02,HFF.rot);for(let m=0;m<=7;m++)R.i('box',5.2-1.02,.4+m,-5.6+1.59,.46,.035,.02,0x22262a);
    for(let m=1;m<=7;m++)swZahl(q,String(m),-.55,.4+m,1.55,.32,.32,'#22262a');
    /* Sturmflut-Marken mit Jahreszahl, Linie des mittleren Hochwassers */
    [[5.7,'1962'],[6.45,'1976']].forEach(p=>{box(3.06,.08,.04,0x1f3a68,0,.4+p[0],1.585,q);swZahl(q,p[1],.75,.4+p[0]+.2,1.56,.9,.3,'#1f3a68')});box(.9,.06,.04,0x4a90d8,-1.05,.4+2.1,1.59,q);
    /* Dach: Geländer, Windmesser mit drei Schalen (dreht), Wetterfahne mit Richtungskreuz */
    [-1,1].forEach(s=>{box(3.2,.06,.06,0x8a8e92,0,Ht+1.5,s*1.55,q);box(.06,.06,3.2,0x8a8e92,s*1.55,Ht+1.5,0,q)});[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>box(.06,.8,.06,0x8a8e92,p[0]*1.55,Ht+1.1,p[1]*1.55,q));
    cyl(.07,3.2,0x8a8e92,.6,Ht+2.3,.6,q);const sk=grp(.6,Ht+3.95,.6,q);for(let i=0;i<3;i++){const a=i*2.094,ar=grp(0,0,0,sk);ar.rotation.y=a;box(.7,.04,.04,0xd8d8d0,.35,0,0,ar);sph(.17,0xe8e8e0,.72,0,.0,ar,1,1,.55)}cyl(.08,.2,0x8a8e92,0,0,0,sk);bewegt(sk,t=>{sk.rotation.y=t*4.2});
    cyl(.05,2.4,0x2a2a2e,-.8,Ht+1.9,-.8,q);const kr=grp(-.8,Ht+2.4,-.8,q);box(1.1,.04,.04,0x2a2a2e,0,0,0,kr);box(.04,.04,1.1,0x2a2a2e,0,0,0,kr);[[.55,0],[-.55,0],[0,.55],[0,-.55]].forEach(p=>sph(.06,0x2a2a2e,p[0],0,p[1],kr));
    const wf=grp(-.8,Ht+3,-.8,q);box(1.4,.05,.05,0x2a2a2e,0,0,0,wf);const sp=cone(.1,.3,0x2a2a2e,.8,0,0,wf);sp.rotation.z=-Math.PI/2;box(.04,.42,.5,0x2a2a2e,-.65,.05,0,wf);bewegt(wf,t=>{wf.rotation.y=1.2+Math.sin(t*.35)*.7+Math.sin(t*2.1)*.06});
    R.kasten(5.2,-5.6,3.5,3.5,0)}
  /* Wetterhaus (Backstein, Kupferdach) */
  hfHaus(g,-3.6,-8.6,5.6,3.6,{stock:1,dach:HFF.kupfer});R.kasten(-3.6,-8.6,5.8,3.8,0);
  /* Wettertafel zum Ablesen: Barometer (Zeiger bewegt sich), Thermometer, Feuchtemesser */
  {const q=grp(-1.6,0,-4.2,g);[-1,1].forEach(s=>cyl(.07,2.1,HFF.holzD,s*1.25,1.05,0,q,true));box(2.8,1.3,.14,HFF.holz,0,1.75,0,q,true);box(3,.12,.4,HFF.holzD,0,2.48,0,q);
    [-.85,.85].forEach((x,i)=>{const d=cyl(.42,.06,0xf6f6f2,x,1.75,.09,q);d.rotation.x=Math.PI/2;const r=new THREE.Mesh(new THREE.TorusGeometry(.42,.05,4,16),mat(0xc8a040));r.position.set(x,1.75,.1);q.add(r);for(let j=0;j<9;j++){const a=-2.2+j*.55;box(.025,.08,.02,0x22262a,x+Math.sin(a)*.34,1.75+Math.cos(a)*.34,.13,q).rotation.z=-a}
      const z=grp(x,1.75,.14,q);box(.035,.34,.02,i?0x22262a:HFF.rot,0,.15,0,z);bewegt(z,t=>{z.rotation.z=(i?.4:-.3)+Math.sin(t*(i?.2:.13))*.25})});
    box(.16,1.1,.04,0xf6f6f2,0,1.75,.09,q);cyl(.035,.8,HFF.rot,0,1.7,.12,q);sph(.07,HFF.rot,0,1.3,.12,q);R.kasten(-1.6,-4.2,2.8,.5,0)}
  /* Wetterhütte: weiß, Lamellen, Tür nach Norden offen, Thermometer etwa 2 m über dem Boden; Meteorologin liest ab */
  {const q=grp(-7.4,0,-2.4,g);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>box(.1,1.3,.1,0xf6f6f2,p[0]*.55,.65,p[1]*.4,q,true));box(1.3,1.1,1,0xe2e2dc,0,1.85,0,q,true);for(let i=0;i<5;i++){box(1.32,.05,.03,0xfafaf6,0,1.42+i*.2,.51,q);[-1,1].forEach(s=>box(.03,.05,1.02,0xfafaf6,s*.66,1.42+i*.2,0,q))}
    const d=box(1.5,.08,1.2,0xf6f6f2,0,2.5,0,q);d.rotation.x=.12;const tu=grp(-.6,1.85,-.52,q);tu.rotation.y=-1.2;box(1.15,1,.05,0xf6f6f2,.58,0,0,tu);box(1.12,.95,.04,0x3a3a40,0,1.85,-.53,q);[-.2,.2].forEach(x=>{cyl(.025,.7,0xf6f6f2,x,1.85,-.59,q);cyl(.012,.4,HFF.rot,x,1.78,-.62,q)});R.k(-7.4,-2.4,.95)}
  {const m=hfMensch(-7.2,-4.4,0,49,{s:1.3,j:0x2f6a4a,h:0x2a2a3a,rock:true},g);R.k(-7.2,-4.4,.6);const n=grp(0,-.8,.3,m.al);box(.4,.5,.04,0xf2ead2,0,.1,.1,n);m.al.rotation.x=-1.2;armSchwung(m,'ar',1.3,.25,1.5,0);bewegt(m.kopf,t=>{m.kopf.rotation.x=-.15+Math.sin(t*.7)*.12})}
  /* Regenmesser (Auffangfläche 1 m über dem Boden), Sonnenscheinschreiber (Glaskugel) */
  {const q=grp(-9.4,0,1.4,g);cyl(.06,1,0x8a8e92,0,.5,0,q,true);cyl(.22,.45,0xd8d8d0,0,1.22,0,q);cyl(.18,.04,0x4a4e52,0,1.46,0,q);R.k(-9.4,1.4,.3)}
  {const q=grp(-8.6,0,4.8,g);cyl(.25,1.1,0xeae6dc,0,.55,0,q,true);box(.7,.08,.5,0x8a8e92,0,1.14,0,q);const c=new THREE.Mesh(new THREE.TorusGeometry(.36,.04,4,12,Math.PI),mat(0x3a3a40));c.position.set(0,1.45,0);c.rotation.y=Math.PI/2;q.add(c);foGlas(q,gSph,0,1.45,0,.3,.3,.3);R.k(-8.6,4.8,.4)}
  /* Windsack (rot-weiß) am Mast */
  {const q=grp(9.4,0,1.6,g);cyl(.08,5,0xd8d8d0,0,2.5,0,q,true);const ws=grp(0,4.7,0,q);cyl(.06,.4,0x8a8e92,0,0,0,ws).rotation.z=Math.PI/2;for(let i=0;i<5;i++){const c=cyl(.32-i*.04,.46,i%2?0xf6f6f2:0xf04a1e,.42+i*.46,0,0,ws);c.rotation.z=Math.PI/2}
    bewegt(ws,t=>{ws.rotation.y=2.2+Math.sin(t*.35)*.5;ws.rotation.z=-.12+Math.sin(t*2.6)*.05});R.k(9.4,1.6,.3)}
  /* Wetterballon mit Radiosonde: der Meteorologe hält ihn, dann steigt er auf (misst Temperatur, Feuchte und Luftdruck in der Höhe) */
  {const m=hfR(R,1.6,-8.4,.3,50,{s:1.3,j:0xf6f6f2,h:0x2a2a3a});m.ar.rotation.x=-2.8;const bl=grp(1.9,0,-8.1,g);sph(.85,0xf6f6f2,0,1.9,0,bl,1,1.15,1);cyl(.015,1.5,0xd8d8d0,0,.5,0,bl);box(.22,.3,.16,HFF.orange,0,-.3,0,bl);
    bewegt(bl,t=>{const p=((t/36)%1+1)%1;if(p<.35){bl.position.set(1.9,3+Math.sin(t*1.3)*.08,-8.1)}else{const k=(p-.35)/.65;bl.position.set(1.9+k*14,3+k*k*60,-8.1-k*6)}})}
  /* Kinder lesen am Pegel ab, Lehrerin; Kind an der Wettertafel */
  {const a=hfR(R,4.2,-2.4,Math.PI-.1,51,{s:1,ruck:HFB[3]});armSchwung(a,'ar',2.95,.12,1.4,0);const b=hfR(R,5.6,-2.1,Math.PI+.15,52,{s:1});bewegt(b.kopf,t=>{b.kopf.rotation.x=-.35+Math.sin(t*.8)*.1});const l=hfR(R,7.2,-1.5,Math.PI+.5,53,{s:1.3,gast:1});armSchwung(l,'ar',2.3,.3,1.2,1)}
  {const c=hfR(R,-1.4,-2.6,Math.PI,54,{s:1,ruck:HFB[5]});armSchwung(c,'al',1.9,.2,1.8,0)}
  {const q=R.P(-11,-5.6);baum(q[0],q[1],2,.9)}{const q=R.P(10.6,-6.2);baum(q[0],q[1],0,.85)}swRand(R,12.2,-13,[[5.2,-5.6,3.6,3.6],[-3.6,-8.6,6,4],[9.4,1.6,1.4,1.4],[-8.6,4.8,1.2,1.2]],4)}

/* ---------- Tonnenhof: Lager mit großen Seezeichen (grüne spitze Steuerbordtonnen mit ungeraden, rote stumpfe Backbordtonnen mit geraden Nummern, gelbe Sondertonnen, eine Nord-Kardinaltonne), Portalkran hebt eine Tonne, offene Halle: Arbeiter streichen eine Tonne ---------- */
/* Tonne: art 'g' grün spitz, 'r' rot stumpf, 'y' gelb (Sondertonne), 'n' Nord-Kardinal (schwarz über gelb); oben Laterne und Toppzeichen; ohneMast für Tonnen in der Werkstatt; nr = Nummer (Ziffern) */
function swTonne(par,x,z,art,s,ry,nr,ohneMast,ohneFuss){const g=grp(x,0,z,par);g.rotation.y=ry||0;s=s||1;const F={g:0x2f8a4a,r:0xc8342a,y:0xf2c02a,n:0x1a1a1e}[art];
  if(!ohneFuss){box(2.4*s,.22*s,.4*s,HFF.holz,0,.11*s,-.6*s,g);box(2.4*s,.22*s,.4*s,HFF.holz,0,.11*s,.6*s,g)}
  cyl(.42*s,1*s,0x2a2a2e,0,.72*s,0,g);const u=cone(1.1*s,.8*s,0x3a3a40,0,1.62*s,0,g);u.rotation.x=Math.PI;
  let top;if(art==='g'){cyl(1.1*s,1.2*s,F,0,2.6*s,0,g,true);cone(1.1*s,2*s,F,0,4.2*s,0,g,true);top=4.6*s}
  else if(art==='r'){cyl(1.1*s,2.4*s,F,0,3.2*s,0,g,true);cyl(1.13*s,.12*s,0xa82a22,0,4.42*s,0,g);top=4.48*s}
  else if(art==='y'){cyl(1*s,1.8*s,F,0,2.9*s,0,g,true);sph(1*s,F,0,3.8*s,0,g,1,.45,1);top=4.2*s}
  else{cyl(1.1*s,1.2*s,0xf2c02a,0,2.6*s,0,g,true);cyl(1.1*s,1.2*s,F,0,3.8*s,0,g,true);top=4.4*s}
  if(nr){[-1,1].forEach(sd=>{const m=swZahl(g,nr,0,(art==='g'?2.75:3.1)*s,sd*1.12*s,.8*s,.9*s,'#f6f6f2');if(sd<0)m.rotation.y=Math.PI})}
  if(ohneMast)return g;
  /* Gerüst, Laterne in Tonnenfarbe (gelb bei der Kardinaltonne weiß), Toppzeichen */
  [0,2.094,4.189].forEach(a=>deStab(g,[Math.cos(a)*.5*s,top-.2*s,Math.sin(a)*.5*s],[0,top+1.3*s,0],.05*s,dk(F===0x1a1a1e?0x3a3a40:F,.85)));
  const lc=art==='g'?0x4ae86a:art==='r'?0xff4a3a:art==='y'?0xffe24a:0xfff6e0;cyl(.18*s,.35*s,0x2a2a2e,0,top+1.45*s,0,g);foLeucht(g,gCyl,lc,0,top+1.78*s,0,.16*s,.3*s,.16*s);cyl(.2*s,.06*s,0x2a2a2e,0,top+1.96*s,0,g);cyl(.03*s,.5*s,0x2a2a2e,0,top+2.2*s,0,g);
  const ty=top+2.45*s;if(art==='g')cone(.32*s,.55*s,F,0,ty+.27*s,0,g);else if(art==='r')cyl(.26*s,.5*s,F,0,ty+.25*s,0,g);else if(art==='y'){[.785,-.785].forEach(a=>{const b=box(.12*s,.7*s,.1*s,F,0,ty+.3*s,0,g);b.rotation.z=a})}
  else{cone(.28*s,.45*s,F,0,ty+.22*s,0,g);cone(.28*s,.45*s,F,0,ty+.78*s,0,g)}
  return g}
function ortTonnenhof(){const R=rahmen('Tonnenhof'),g=R.g;
  /* Boden: Betonplatten mit Fugen */
  R.sch(0,0,14,0xb4b0a6,.04);for(let x=-12.5;x<=12.6;x+=2.5){const L=2*Math.sqrt(13.6*13.6-x*x);R.i('box',x,.055,0,.05,.03,L,0x8a8680);R.i('box',0,.057,x,L,.03,.05,0x8a8680)}
  /* Tonnenlager: grüne Spitztonnen (Steuerbord, ungerade), rote Stumpftonnen (Backbord, gerade), gelbe Sondertonnen, Nord-Kardinaltonne */
  [[-11,.4,'g',.85,'3'],[-8.4,3.6,'g',.75,'5'],[-11.2,-3,'g',.75,'7'],[10.8,.6,'r',.85,'4'],[8.2,3.8,'r',.75,'6'],[11.2,-2.8,'r',.75,'8'],[4.6,-1.6,'y',.75,null],[6.4,6.8,'y',.65,null],[-5.6,.6,'n',.8,null]].forEach((p,i)=>{swTonne(g,p[0],p[1],p[2],p[3],(i*.7)%1.2-.6+(p[0]<0?.4:-.4),p[4]);R.kasten(p[0],p[1],2.4*p[3],2.4*p[3],0)});
  /* offene Halle zum Hineingehen: zwei Arbeiter streichen eine grüne Tonne */
  {const q=grp(-5.5,0,-6.8,g);box(8,5.4,.3,HFF.ziegel,0,2.7,-2.55,q,true);[-1,1].forEach(s=>box(.3,5.4,5.4,HFF.ziegel,s*3.85,2.7,0,q,true));box(8.2,.4,.4,HFF.ziegelD,0,5.2,2.55,q);[-1,1].forEach(s=>box(.5,5.4,.5,HFF.ziegelH,s*3.85,2.7,2.55,q,true));
    deDach(q,0,5.4,0,8,5.6,1.6,0x6a7078,HFF.ziegel);box(7.4,.05,5,0x9a9690,0,.085,0,q);for(let i=0;i<3;i++)foLeucht(q,gBox,0xfff2c0,-2.5+i*2.5,5.2,0,.8,.1,.3);
    swTonne(q,0,-.5,'g',.8,.3,null,true);box(1.2,.6,1,HFF.holz,1.8,.3,-.5,q,true);
    const m1=hfMensch(1.8,-.5,-Math.PI/2,55,{y:.6,s:1.3,j:0xf6f6f2,h:0xf6f6f2,muetze:0xf6f6f2},q);const r1=grp(0,-.85,.25,m1.ar);cyl(.03,.5,0x8a8e92,0,.2,0,r1);const w1=cyl(.1,.4,0x2f8a4a,0,.48,0,r1);w1.rotation.z=Math.PI/2;armSchwung(m1,'ar',1.9,.55,1.6,0);m1.al.rotation.x=-.6;
    const m2=hfMensch(-1.5,.7,2.2,56,{s:1.3,j:0x2f6aa8,h:0x2a3a5a,helm:HFF.gelb},q);const r2=grp(0,-.85,.25,m2.ar);cyl(.03,.5,0x8a8e92,0,.2,0,r2);const w2=cyl(.1,.4,0x2f8a4a,0,.48,0,r2);w2.rotation.z=Math.PI/2;armSchwung(m2,'ar',1.2,.5,1.9,1);
    [[-2.8,-1.6,0x2f8a4a],[-2.2,-1.9,HFF.rot],[2.8,-1.8,0xf6f6f2]].forEach(p=>{cyl(.25,.4,p[2],p[0],.2,p[1],q,true);cyl(.22,.02,dk(p[2],.7),p[0],.41,p[1],q)});
    R.linie(-9.5,-9.35,-1.5,-9.35,.2);R.linie(-9.35,-9.4,-9.35,-4.1,.2);R.linie(-1.65,-9.4,-1.65,-4.1,.2);R.k(-5.5,-7.3,1);R.kasten(-3.7,-7.3,1.2,1,0);R.k(-7,-6.1,.55);R.k(-8.3,-8.4,.4);R.k(-2.7,-8.6,.35)}
  /* Portalkran: Katze fährt, eine rote Tonne wird gehoben und gesenkt */
  {const q=grp(5.8,0,-7,g),C=HFF.gelb;[-1,1].forEach(sx=>{[-1,1].forEach(sz=>deStab(q,[sx*4,0,sz*1.2],[sx*4,7,0],.18,C));box(.5,.5,2.8,0x3a3e44,sx*4,.25,0,q);deStab(q,[sx*4,2.4,-.8],[sx*4,2.4,.8],.1,C)});box(9,.6,.6,C,0,7.2,0,q,true);box(9,.08,.08,0x3a3e44,0,6.88,.25,q);box(9,.08,.08,0x3a3e44,0,6.88,-.25,q);
    const hs=grp(-4,5.8,.4,q);box(1.2,1.2,1,C,0,0,0,hs);box(1.24,.5,1.04,HFF.glas,0,.15,0,hs);
    const kz=grp(0,6.7,0,q);box(1.2,.4,.9,0x3a3e44,0,0,0,kz);const sl=cyl(.04,1,0x22262a,0,-.5,0,kz),hk=grp(0,-3,0,kz);box(.5,.3,.3,HFF.gelb,0,.15,0,hk);const tn=swTonne(hk,0,0,'r',.68,.4,'2',true,true);tn.position.y=-3.1;
    bewegt(kz,t=>{const y0=1.1+Math.sin(t*.3)*.75,L=6.7-y0-3.6;kz.position.x=Math.sin(t*.13)*1.6;hk.position.y=-L;sl.scale.y=L;sl.position.y=-L/2;hk.rotation.z=Math.sin(t*.9)*.03});kz.userData.fahrt=1;
    for(let i=0;i<6;i++){const x=1.4+i*1.76;R.i('cyl',x,.5,-4.4,.06,1,.06,0xc8342a);R.i('sph',x,1.02,-4.4,.08,.08,.08,0xf6f6f2);if(i<5)R.i('box',x+.88,.8,-4.4,1.7,.05,.05,0xf2c02a)}
    R.kasten(5.8,-7,8.6,3.4,0);R.linie(1.4,-4.4,10.2,-4.4,.15)}
  {const k=hfR(R,.9,-3.4,Math.PI-.3,57,{s:1.3,j:0x2a3a5a,h:0x2a3a5a,helm:HFF.gelb,weste:HFF.orange});const p=grp(0,-.8,.3,k.ar);box(.2,.35,.12,HFF.gelb,0,0,0,p);k.ar.rotation.x=-1.2;bewegt(k.kopf,t=>{k.kopf.rotation.x=-.25+Math.sin(t*.3)*.1})}
  /* Prüftisch: eine Tonnenlaterne blinkt (Kennung), Arbeiterin prüft */
  {const q=grp(-1.6,0,-2.4,g);box(1.8,.9,.8,0x5a6a78,0,.45,0,q,true);cyl(.18,.35,0x2a2a2e,-.3,1.07,0,q);const l=foLeucht(q,gCyl,0x4ae86a,-.3,1.4,0,.16,.3,.16);bewegt(l,t=>{const k=((t*.5)%1+1)%1;l.scale.set(.16,k<.25?.3:.02,.16)});box(.4,.25,.3,0x2a2a2e,.5,1.02,0,q);R.kasten(-1.6,-2.4,1.9,.9,0);
    const a=hfR(R,-1.6,-3.5,0,58,{s:1.3,j:0x1f3a68,h:0x2a2a3a,weste:HFF.gelb});a.ar.rotation.x=-1.1;armSchwung(a,'al',1.1,.2,1.3,0)}
  /* Kinder vergleichen spitz und stumpf, Lehrer */
  {const a=hfR(R,-3.2,2.8,Math.PI/2+.6,59,{s:1,ruck:HFB[1]});armSchwung(a,'ar',2.3,.2,1.8,0);const b=hfR(R,2.6,3,-Math.PI/2-.5,60,{s:1,ruck:HFB[7]});armSchwung(b,'al',2.4,.25,2,1);hfR(R,-.4,1.6,Math.PI,61,{s:1.3,gast:1})}
  /* Ankersteine aus Beton mit Eisenbügel, Haufen Tonnenketten, Farbeimer */
  {[[-7,8.4],[-5.6,8.8],[-6.3,9.9]].forEach((p,i)=>{box(1.2,.8,1.2,0x9a9890,p[0],.4+(i===2?0:0),p[1],g,true);const r=new THREE.Mesh(new THREE.TorusGeometry(.25,.06,4,10,Math.PI),mat(0x4a3a30));r.position.set(p[0],.8,p[1]);g.add(r)});R.kasten(-6.3,9,2.6,2.4,0)}
  {for(let i=0;i<18;i++){const a=i*2.4,q=Math.sqrt(i/18)*1.1;R.i('cyl',5.6+Math.cos(a)*q,.08+(18-i)*.012,8.4+Math.sin(a)*q,.22,.08,.12,0x5a4a3e,a)}R.k(5.6,8.4,1.3)}
  {[[-1,-4.8],[-.5,-5.1]].forEach((p,i)=>{const q=R.P(p[0],p[1]);eimer(q[0],q[1],[0x2f8a4a,HFF.rot][i],null)})}
  {const q=R.P(-12.2,4.6);baum(q[0],q[1],2,.85)}{const c=R.P(0,-4);hfMoewe(c[0],c[1],8,13,3,.3)}swRand(R,13.3,-14,[[-5.5,-6.8,8.6,6],[5.8,-7,9.6,3.6],[-6.3,9.1,3,3],[5.6,8.4,2.6,2.6]],5)}

/* ---------- Leuchtfeuer auf der Mole: begehbare Steinmole mit rot-weißem Leuchtturm am Ende, Licht dreht sich, Rettungsringe, Wellen schlagen an ---------- */
function ortLeuchtfeuer(){const R=rahmen('Leuchtfeuer auf der Mole'),g=R.g,K=swKai(R,-.065,-1.45),kg=K.g;g.userData.fahrt=1;
  /* Platz an Land */
  R.sch(0,5.2,5.4,0xb4aea4,.04);for(let ri=1;ri<=4;ri++){const rr=ri*1.2,n=Math.round(rr*6.283/1.1);for(let j=0;j<n;j++){const a=j/n*6.283+ri*.3;R.i('box',Math.cos(a)*rr,.06,5.2+Math.sin(a)*rr,.8,.04,.5,[0xa8a298,0xbcb6ac,0x9a948a][(j+ri)%3],-a)}}
  for(let u=-9;u<=9.5;u+=.9){if(Math.abs(u-1.5)<2.6)continue;K.i('box',u,.08,.9,.8,.04,.4,0xd8d2c4)}
  /* Mole: Steinkörper, Pflaster oben (Oberfläche über dem Wasser), Wasserbausteine an den Seiten; Rundung am Ende */
  const MU=1.5,MC=-12.4;box(4.6,.66,10.6,0x8a8680,MU,.02,-4.1,kg,true);box(4.6,.06,10.6,0xa8a49c,MU,.38,-4.1,kg);const pc=cyl(4.6,.66,0x8a8680,MU,.02,MC,kg,true);cyl(4.5,.06,0xa8a49c,MU,.38,MC,kg);
  for(let v=.6;v>-9;v-=.75)K.i('box',MU,.42,v,4.4,.02,.06,0x8a8680);for(let i=0;i<10;i++){const a=i/10*6.283;K.i('box',MU+Math.cos(a)*1.9,.42,MC+Math.sin(a)*1.9,.9,.02,.06,0x8a8680,-a);K.i('box',MU+Math.cos(a+.3)*3.2,.42,MC+Math.sin(a+.3)*3.2,1.4,.02,.06,0x8a8680,-a-.3)}
  let sk=0;for(let v=-.4;v>-9.2;v-=.9)[-1,1].forEach(s=>{sk++;K.i('sphT',MU+s*(2.55+(sk%3)*.15),.12,v+(sk%2)*.3,.6+(sk%3)*.12,.38,.5,[0x6a6660,0x7a766e,0x5a5650][sk%3],sk)});
  for(let i=0;i<26;i++){const a=i/26*6.283;if(Math.sin(a)>.75)continue;sk++;K.i('sphT',MU+Math.cos(a)*4.85,.12,MC+Math.sin(a)*4.85,.62+(sk%3)*.1,.4,.52,[0x6a6660,0x7a766e,0x5a5650][sk%3],a)}
  /* Pfosten mit Kette an den Molenrändern; Hindernisse an den Seiten und rund um das Ende */
  for(let v=.4;v>-8.8;v-=1.3)[-1,1].forEach(s=>{K.i('cyl',MU+s*2.15,.7,v,.07,.62,.07,0x22262a);K.i('sph',MU+s*2.15,1.03,v,.1,.1,.1,0x22262a);if(v-1.3>-8.8)K.i('box',MU+s*2.15,.86,v-.65,.04,.04,1.25,0x4a4e52)});
  for(let i=0;i<18;i++){const a=i/18*6.283;if(Math.sin(a)>.8)continue;K.i('cyl',MU+Math.cos(a)*4.25,.7,MC+Math.sin(a)*4.25,.07,.62,.07,0x22262a);K.i('sph',MU+Math.cos(a)*4.25,1.03,MC+Math.sin(a)*4.25,.1,.1,.1,0x22262a)}
  K.linie(MU-2.3,1.2,MU-2.3,-8.85,.15);K.linie(MU+2.3,1.2,MU+2.3,-8.85,.15);{const n=30,o=[];for(let i=0;i<=n;i++){const a=Math.PI/2+.572+i/n*(2*Math.PI-1.144);o.push([MU+Math.cos(a)*4.25,MC+Math.sin(a)*4.25])}for(let i=0;i<n;i++)K.linie(o[i][0],o[i][1],o[i+1][0],o[i+1][1],.15)}
  {const w=K.W(MU,0);SW_GANG.push({x:w[0],z:w[1],h:2.3})}
  /* Leuchtturm: rot-weiße Ringe, Tür zur Mole, Fenster, Umgang, Laterne mit drehendem Licht, rote Haube */
  {const t=grp(MU,.41,MC,kg);for(let i=0;i<6;i++){const r=1.3-i*.05;cyl(r,1.4,i%2?0xf6f6f2:0xc8342a,0,.7+i*1.4,0,t,true)}
    box(.9,2.2,.1,0x2a3a4a,0,1.1,1.28,t);box(1.1,.16,.2,0xd8d8d0,0,2.25,1.3,t);[[2.9,.3],[4.6,-.5],[6.2,.6]].forEach(p=>{const s=grp(0,p[0],0,t);s.rotation.y=p[1];box(.36,.6,.1,0x2a3a4a,0,0,1.24-p[0]*.025,s)});
    cyl(1.75,.2,0x2a2a2e,0,8.5,0,t,true);for(let i=0;i<12;i++){const a=i/12*6.283;cyl(.04,.8,0x2a2a2e,Math.cos(a)*1.68,8.95,Math.sin(a)*1.68,t)}{const r=new THREE.Mesh(new THREE.TorusGeometry(1.68,.04,4,24),mat(0x2a2a2e));r.rotation.x=Math.PI/2;r.position.y=9.35;t.add(r)}
    cyl(.95,.5,0xc8342a,0,8.85,0,t);foGlas(t,gCyl,0,9.75,0,.85,1.3,.85);for(let i=0;i<6;i++){const a=i/6*6.283;cyl(.035,1.3,0x2a2a2e,Math.cos(a)*.86,9.75,Math.sin(a)*.86,t)}
    cone(1.15,1,0xc8342a,0,10.9,0,t,true);sph(.18,0x2a2a2e,0,11.5,0,t);cyl(.03,.7,0x2a2a2e,0,11.9,0,t);
    const li=grp(0,9.75,0,t);foLeucht(li,gSph,0xfff2b0,0,0,0,.4);[1,-1].forEach(s=>{const b=new THREE.Mesh(new THREE.ConeGeometry(.6,5,10,1,true),new THREE.MeshBasicMaterial({color:0xfff4c8,transparent:true,opacity:.32,depthWrite:false,side:THREE.DoubleSide}));b.rotation.z=s*Math.PI/2;b.position.x=s*2.8;li.add(b)});
    bewegt(li,t2=>{li.rotation.y=t2*.9});li.userData.fahrt=1;K.k(MU,MC,1.45);
    /* Leuchtturmwärterin auf dem Umgang mit Fernglas */
    const wa=hfMensch(-1.2,-.8,-2.2,62,{y:8.6,s:1.3,j:0x1f3a68,h:0x1a2238,fernglas:1},t);bewegt(wa.g,t2=>{wa.g.rotation.y=-2.2+Math.sin(t2*.25)*.5})}
  /* Rettungsringe an Pfosten */
  [[MU-1.9,-2.6,Math.PI/2],[MU+1.9,-7.4,-Math.PI/2],[MU+3.6,MC-1.6,-.9]].forEach(p=>{const q=grp(p[0],.41,p[1],kg);q.rotation.y=p[2];cyl(.06,1.6,0xf2f0ea,0,.8,0,q);swRing(q,0,1.25,.12,0,.75);K.k(p[0],p[1],.3)});
  /* Wellen schlagen an: Gischt an den Seiten und am Ende */
  [[MU-2.9,-3.2],[MU+2.9,-5.8],[MU+5.1,MC+.4],[MU,MC-5.1],[MU-5,MC-.8],[MU-2.9,-7.6],[MU+2.9,-1.6]].forEach((p,i)=>{const q=grp(p[0],.1,p[1],kg);for(let j=0;j<4;j++)sph(.28,0xf6fbff,Math.cos(j*1.57+i)*.35,.15,Math.sin(j*1.57+i)*.35,q,1,.8,1);sph(.18,0xffffff,0,.45,0,q);bewegt(q,t=>{const k=Math.max(0,Math.sin(t*1.3+i*1.7));q.scale.set(.6+k*.7,.3+k*k*1.6,.6+k*.7)})});
  /* Spaziergängerin geht auf der Mole hin und zurück; Großvater und Kind schauen am Ende den Schiffen nach */
  {const P=[[MU-.5,.9],[MU-.5,-7.4],[MU+.6,-7.8],[MU+.6,.7]].map(p=>K.Q(p[0],p[1]));const m=hfLaeufer(R,P,.7,0,63,{gast:1,s:1.3,rock:true});m.g.position.y=.41}
  {const o=hfMensch(MU-1.5,MC-2.9,Math.PI+.4,64,{y:.41,s:1.3,hr:0xd8d8d0,j:0x5a4a3a},kg);K.k(MU-1.5,MC-2.9,.55);const k=hfMensch(MU-.3,MC-3.3,Math.PI+.1,65,{y:.41,s:1,ruck:HFB[0]},kg);K.k(MU-.3,MC-3.3,.45);armSchwung(k,'ar',2.4,.2,2.2,0)}
  {const f=hfMensch(MU+1.75,-4.6,-Math.PI/2-.6,66,{y:.41,s:1.3,gast:1},kg);K.k(MU+1.75,-4.6,.55);const c=grp(0,-.8,.32,f.ar);box(.3,.22,.18,0x2a2a2e,0,.1,0,c);f.ar.rotation.x=-1.9;f.al.rotation.x=-1.9}
  /* Bank an Land mit Blick zur Mole, Laterne, Poller mit Möwe */
  {const q=R.P(-5.4,2.6);hfBank(q[0],q[1],Math.PI+R.ry+.3);hfMensch(-5.8,2.75,Math.PI+.3,67,{sitzt:1,y:.67,s:1.3,gast:1,rock:true},g);const m=hfMensch(-4.8,2.45,Math.PI+.3,68,{sitzt:1,y:.67,s:1.3,gast:1},g);armSchwung(m,'ar',2.2,.25,1.5,0)}
  {const q=R.P(5.6,2.8);hfLaterne(q[0],q[1])}{const q=K.Q(-5.4,.6);hfPoller(q[0],q[1],g);R.k(q[0],q[1],.45);hfMoeweSitzt(g,q[0],.86,q[1],2)}{const q=K.Q(7.8,.6);hfPoller(q[0],q[1],g);R.k(q[0],q[1],.45)}
  {const c=R.P(-2,-12);hfMoewe(c[0],c[1],6,12,1,.35)}
  {const q=R.P(-7.6,6.2);baum(q[0],q[1],2,.8)}swRand(R,9.4,1.4,[[-5.4,2.6,3,1.4]],6)}

/* ---------- Zwischen den Orten der Sicherheit: altes Ruderrettungsboot als Denkmal, Kiefern- und Lindenhaine, Sitzecken, Beete mit alten Tonnen, Picknick (gegen kahle Wiesen) ---------- */
function swZwischen(){let ns=27122026;const nr=()=>{ns=(ns*16807)%2147483647;return(ns-1)/2147483646};const L=[];
  const frei=(x,z,r)=>gebAn(x,z)==='SI'&&z>TORZ+9&&x<GRENZE.x1-6&&x>GRENZE.x0+6&&wegAbstand(x,z)>r+1.4&&!imSee(x,z,r+3)&&EXTRAZONEN.every(e=>Math.hypot(e.x-x,e.z-z)>e.r+r+2)&&!vorOrt(x,z,1)&&L.every(p=>Math.hypot(p[0]-x,p[1]-z)>p[2]+r+3)&&!colliders.some(c=>Math.hypot(c.x-x,c.z-z)<c.r+r)&&!sperrKaesten.some(k=>Math.hypot(k.x-x,k.z-z)<Math.hypot(k.hb,k.ht)+r);
  const setze=(r,n,fn)=>{let k=0,t=0;while(k<n&&t++<1500){const x=-110+nr()*305,z=-238+nr()*200;if(!frei(x,z,r))continue;L.push([x,z,r]);fn(x,z,zumWeg(x,z),k);k++}};
  const P=(x,z,ry,a,b)=>[x+a*Math.cos(ry)+b*Math.sin(ry),z-a*Math.sin(ry)+b*Math.cos(ry)];
  /* altes Ruderrettungsboot auf einem Gestell (Denkmal, Blickfang) */
  setze(5,1,(x,z,ry)=>{const g=grp(x,0,z);g.rotation.y=ry+1.57;box(6.4,.6,2.4,HFF.ziegel,0,.3,0,g,true);box(6.6,.12,2.6,HFF.kaiH,0,.66,0,g);[-2,0,2].forEach(q=>box(.4,.5,2.2,HFF.holzD,q,.97,0,g));const b=grp(0,1.2,0,g);hfRumpf(b,8,2.4,1,0xf2f0ea,0x8a5a32);box(6,.2,2.46,HFF.rot,-.9,.7,0,b);
    for(let i=0;i<4;i++)box(.2,.08,2.2,HFF.holz,-2.6+i*1.4,.85,0,b);[-1,1].forEach(s=>{const r=deStab(b,[-1+s*.2,.95,s*.6],[-1.6,.95,s*2.6],.05,HFF.holz);box(.5,.04,.2,HFF.holz,-1.65,.95,s*2.65,b)});swRing(b,1.2,1,1.25,0,.6);
    sperrKasten(x,z,2.8,8.6,ry+1.57);for(let i=0;i<10;i++){const a=i/10*6.283;hfGras(x+Math.cos(a)*5,z+Math.sin(a)*5,.9)}
    const k=hfMensch(...P(x,z,ry,-2.2,2.6),ry+Math.PI,70,{s:1,ruck:HFB[2]},scene);const q=P(x,z,ry,-2.2,2.6);kreis(q[0],q[1],.5);armSchwung(k,'ar',2.4,.3,2.6,0);const o=P(x,z,ry,-1,3);hfMensch(o[0],o[1],ry+Math.PI,71,{s:1.3,gast:1},scene);kreis(o[0],o[1],.55)});
  /* Haine aus Kiefern (Tanne) und Linden mit Büschen und Blumen */
  setze(5,12,(x,z,ry,k)=>{for(let i=0;i<3;i++){const a=i*2.1+k,q=2.4+(i%2)*.8;baum(x+Math.cos(a)*q,z+Math.sin(a)*q,(i+k)%3===0?2:0,.85+((i+k)%3)*.1)}for(let i=0;i<4;i++){const a=i*1.57+.8+k;hfBusch(x+Math.cos(a)*4.2,z+Math.sin(a)*4.2,.75)}for(let i=0;i<6;i++){const a=i*1.05+k*.3;blumeI(x+Math.cos(a)*1.1,z+Math.sin(a)*1.1,i)}});
  /* Sitzecken: zwei Bänke, Laterne mit Möwe, Rettungsring am Pfosten, Leute */
  setze(4,3,(x,z,ry,k)=>{scheibe(x,z,3.4,0xc4beb2,.04);[[-1.6,0,ry+1.57],[1.6,0,ry-1.57]].forEach((p,i)=>{const q=P(x,z,ry,p[0],p[1]);hfBank(q[0],q[1],p[2]);const m=hfMensch(q[0],q[1],p[2],72+k*2+i,{sitzt:1,y:.67,gast:1,s:i?1.3:1},scene);if(i)armSchwung(m,'ar',1.6,.3,1.5,k)});
    const l=P(x,z,ry,0,-2.4);hfLaterne(l[0],l[1]);hfMoeweSitzt(scene,l[0]-.7,4.25,l[1],ry);const r=P(x,z,ry,2.2,-2.2);const rg=grp(r[0],0,r[1]);rg.rotation.y=ry;cyl(.06,1.6,0xf2f0ea,0,.8,0,rg);swRing(rg,0,1.25,.12,0,.7);kreis(r[0],r[1],.3)});
  /* Beete mit alten Tonnen (grün spitz und rot stumpf) */
  setze(3.5,3,(x,z,ry,k)=>{scheibe(x,z,3,0x6a5038,.04);swTonne(null,...P(x,z,ry,-1,0),'g',.42,ry,null,false,true);swTonne(null,...P(x,z,ry,1.1,.3),'r',.42,ry+.5,null,false,true);kreis(x,z,1.8);for(let i=0;i<9;i++){const a=i/9*6.283;blumeI(x+Math.cos(a)*2.4,z+Math.sin(a)*2.4,(i+k)%6)}});
  /* Picknickdecke mit Familie */
  setze(3.5,2,(x,z,ry,k)=>{const g=grp(x,0,z);g.rotation.y=ry+.4;box(3,.04,2.2,[0x4a90c8,0xe8605a][k],0,.1,0,g);for(let i=0;i<4;i++)box(.18,.045,2.2,0xf6f6f2,-1.2+i*.8,.11,0,g);korb(.8,-.5,0xe8605a,g);[[-.8,.3,0,76+k,{sitzt:1,y:.2,gast:1}],[.2,.6,Math.PI*.8,78+k,{sitzt:1,y:.2,s:1}]].forEach((p,i)=>{const m=hfMensch(p[0],p[1],p[2],p[3],p[4],g);if(i)armSchwung(m,'ar',1.8,.4,2.8,k)});kreis(x,z,1.8)});
  window.__swZw=L.length}

/* Strom im Gebiet: Die dicke Sperr-Kapsel reicht bis über Ponton und Mole. Wie lbStromFrei: schmaler Kern in der Strommitte (r 8, bleibt unter der Grenze von hfUferFrei) und eine dünne Linie an der Kaikante mit Lücken an den Gangways; das Wasser selbst sperrt das Wasser-Raster, Schiffe haben eigene Kästen */
function swStromFrei(){const neu=[];sperrLinien.forEach(l=>{const mx=(l.x1+l.x2)/2,mz=(l.z1+l.z2)/2;if(!(l.r>30&&mx>150&&mz>-262&&mz<-106)){neu.push(l);return}
  neu.push({x1:l.x1,z1:l.z1,x2:l.x2,z2:l.z2,r:8});const dx=l.x2-l.x1,dz=l.z2-l.z1,L=Math.hypot(dx,dz)||1;let nx=-dz/L,nz=dx/L;if(nx>0){nx=-nx;nz=-nz}const o=l.r-.15,ax=l.x1+nx*o,az=l.z1+nz*o,bx=l.x2+nx*o,bz=l.z2+nz*o,n=Math.max(1,Math.ceil(L/.4));let a=null;
  for(let i=0;i<=n;i++){const u0=i/n,um=(i+.5)/n,px=ax+(bx-ax)*um,pz=az+(bz-az)*um,frei=i<n&&!SW_GANG.some(g=>Math.hypot(px-g.x,pz-g.z)<g.h);
    if(frei&&a===null)a=u0;if((!frei||i===n)&&a!==null){if(u0>a)neu.push({x1:ax+(bx-ax)*a,z1:az+(bz-az)*a,x2:ax+(bx-ax)*u0,z2:az+(bz-az)*u0,r:.15});a=null}}});
  sperrLinien.length=0;neu.forEach(l=>sperrLinien.push(l))}
function etappeSI(){[ortLotsenstation,ortSeenotkreuzer,ortFeuerloeschboot,ortRevierzentrale,ortWetterwarte,ortTonnenhof,ortLeuchtfeuer].forEach(f=>{try{f()}catch(e){console.error('Fehler in '+f.name+':',e)}});try{swStromFrei()}catch(e){console.error('Fehler in swStromFrei:',e)}SW_GANG.forEach(q=>hfGang(q.x,q.z,q.h));try{swZwischen()}catch(e){console.error('Fehler in swZwischen:',e)}}
/* ---------- Teil sp.js ---------- */
/* ==================== Gebiet Speicherstadt (6 Orte, Kürzel sk) ==================== */
/* Lokale Koordinaten je Ort: +z zeigt zum Stichweg (Eingang). Alle sechs Orte haben den Eingang im Süden (Drehung 0). Schiffe zeigen nach +x (Bug vorn). */
const SK_PYR=new THREE.ConeGeometry(1,1,4);
const SK_RING=new THREE.TorusGeometry(.55,.16,6,14);
const SK_HAKEN=new THREE.TorusGeometry(.14,.04,5,8,Math.PI*1.4);
let SK_DUFTM=null;
/* Farben: Jute, Rohkaffee grün, Röstkaffee braun, Zollgrün, Kühlhaus weiß und blau */
const SKF={jute:0xb89a6a,juteD:0x9a7e52,kaffeeG:0x7a9a5a,kaffeeB:0x4a2e1a,zoll:0x2f5a3a,kuehl:0xeef0f0,blau:0x2a6ab0,granit:0x8e8a84,klinker:0x8a3a2a};
/* offene Linie (nicht geschlossen): Länge und Punkt bei u */
function skPoly(P){const C=[0];for(let i=1;i<P.length;i++)C.push(C[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));const L=C[C.length-1];
  return{L,at:u=>{u=Math.max(0,Math.min(L,u));let i=1;while(i<P.length-1&&C[i]<u)i++;const a=P[i-1],b=P[i],f=(u-C[i-1])/((C[i]-C[i-1])||1);return[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,b[0]-a[0],b[1]-a[1]]}}}
/* liegt (x,z) in einem der Rechtecke [x0,z0,x1,z1] (mit Rand m)? */
function skIn(L,x,z,m){m=m||0;return L.some(q=>x>q[0]-m&&x<q[2]+m&&z>q[1]-m&&z<q[3]+m)}
/* Fenster als Instanzen (lokal im Ort): Rahmen, Glas, Sturz; q = 0 Wand zeigt nach z, 1 nach x */
function skFen(R,x,y,z,w,h,q){R.i('box',x,y,z,q?.14:w+.24,h+.24,q?w+.24:.14,0xe6dcc6);R.i('box',x,y,z,q?.18:w,h,q?w:.18,HFF.glas);R.i('box',x,y+h/2+.22,z,q?.22:w+.44,.22,q?w+.44:.22,HFF.ziegelD)}
/* kleiner Blumentuff (lokal) */
function skBlume(R,x,z,k){R.i('sphT',x,.22,z,.42,.24,.42,0x4a9a44,k);const c=[0xe8605a,0xf2c02a,0xf6f6f2,0xb06ae0,0xf47ab0][k%5];for(let i=0;i<3;i++){const a=i*2.1+k;R.i('sph',x+Math.cos(a)*.22,.46,z+Math.sin(a)*.22,.12,.1,.12,c)}}
/* Rand eines Orts: Büsche, Gräser, Blumen auf einem Kreis; frei(x,z) entscheidet, ob dort etwas wachsen darf */
function skRand(R,r,n,frei,k0){for(let i=0;i<n;i++){const a=i/n*6.283+(k0||0)*.1,x=Math.cos(a)*r,z=Math.sin(a)*r;if(z>r*.25&&Math.abs(x)<3.6||frei&&!frei(x,z))continue;const q=R.P(x,z);if(imSee(q[0],q[1],1.2))continue;const m=(i+(k0||0))%4;if(m===0)hfBusch(q[0],q[1],.8);else if(m===2)skBlume(R,x,z,i);else hfGras(q[0],q[1],.7+(i%4)*.15)}}
/* Jutesack liegend (Instanz) */
function skSack(R,x,y,z,ry,c){R.i('sph',x,y+.22,z,.62,.24,.4,c||SKF.jute,ry)}
/* Palette mit Jutesäcken über Kreuz gestapelt (lokal, mit Hindernis) */
function skStapel(R,x,z,ry,lagen,mark){const c=Math.cos(ry),s=Math.sin(ry),P=(a,b)=>[x+a*c+b*s,z-a*s+b*c];R.i('box',x,.2,z,1.5,.08,1.2,0xb89466,ry);[-.5,0,.5].forEach(b=>{const q=P(0,b);R.i('box',q[0],.08,q[1],1.5,.16,.16,0x8a6a44,ry)});
  for(let L=0;L<lagen;L++)for(let k=0;k<2;k++){const q=L%2?P((k-.5)*.72,0):P(0,(k-.5)*.56);R.i('sph',q[0],.42+L*.36,q[1],L%2?.36:.66,.2,L%2?.58:.32,(L+k)%3===1?SKF.juteD:SKF.jute,ry);
    if(mark&&L===lagen-1)R.i('box',q[0],.6+L*.36,q[1],.24,.04,.2,mark,ry)}R.kasten(x,z,1.6,1.3,ry)}
/* Teekiste aus Holz mit Blechband (Instanz) */
function skKiste(R,x,y,z,ry,s){s=s||.62;R.i('box',x,y+s/2,z,s,s,s,0xc49a64,ry);R.i('box',x,y+s/2,z,s+.03,.07,s+.03,0x8a8e92,ry);R.i('box',x,y+s*.72,z,s+.02,s*.22,s*.46,0x7a5a3a,ry)}
/* offener Gewürzsack mit Häufchen (Instanzen); y = Standhöhe */
function skGewuerz(R,x,y,z,col){R.i('cyl',x,y+.36,z,.4,.72,.4,SKF.jute);R.i('cyl',x,y+.74,z,.47,.12,.47,SKF.juteD);R.i('sph',x,y+.78,z,.37,.22,.37,col)}
/* Duftwolke: kleine helle Wolken steigen auf und vergehen */
function skDuft(par,x,y,z,n,hoch,ph){SK_DUFTM=SK_DUFTM||new THREE.MeshLambertMaterial({color:0xf4eee4,transparent:true,opacity:.5,depthWrite:false});const g=grp(x,y,z,par),P=[];for(let i=0;i<n;i++){const m=new THREE.Mesh(gSph,SK_DUFTM);g.add(m);P.push(m)}
  bewegt(g,t=>{P.forEach((m,i)=>{const u=((t*.22+i/n+ph)%1+1)%1;m.position.set(Math.sin(u*6+i)*.35*u,u*hoch,Math.cos(u*5+i*2)*.35*u);m.scale.setScalar(.12+Math.sin(u*Math.PI)*.55)})});return g}
/* Seilwinde: Seil vom Balken (Punkt x,y0,z in par) bis zur Last; die Last hebt sich von y1 bis y2, bleibt kurz oben, dann sinkt der leere Haken; bau(l) baut die Last */
function skWinde(par,x,y0,z,y1,y2,T,ph,bau){const s=grp(x,y0,z,par),seil=grp(0,0,0,s),h=grp(0,0,0,s);cyl(.035,1,0x4a3e2a,0,-.5,0,seil);
  const r=cyl(.2,.12,0x2a2a2e,0,.12,0,s);r.rotation.z=1.5708;const hk=new THREE.Mesh(SK_HAKEN,mat(0x2a2a2e));hk.position.y=-.12;h.add(hk);box(.22,.16,.12,0x2a2a2e,0,.06,0,h);const l=grp(0,-.25,0,h);bau(l);
  bewegt(s,t=>{const u=(((t+ph)%T)+T)%T/T,sm=q=>q*q*(3-2*q);let y,voll=1;
    if(u<.12)y=y1;else if(u<.55)y=y1+(y2-y1)*sm((u-.12)/.43);else if(u<.7)y=y2;else{voll=0;y=y2+(y1-y2)*sm((u-.7)/.3)}
    h.position.y=y-y0;seil.scale.y=Math.max(.05,y0-y);l.scale.setScalar(voll?1:.001);s.rotation.z=Math.sin(t*1.1+ph)*.012;s.rotation.x=Math.sin(t*.8+ph)*.01});return s}
/* Speicher der Speicherstadt (lokal im Ort, Vorderseite +z): Granitsockel, Backstein mit Lisenen und Gesimsen, kleine Fenster in Achsen, Ladeluken mit grünen Flügeln in der Mittelachse,
   Giebel mit Kupferdach nach vorn (o.treppe: Treppengiebel), Windenerker mit Balken; o.offen: Erdgeschoss als offene Halle (o.eg Höhe). Gibt Maße für Winde und Luken zurück. */
function skSpeicher(R,x,z,w,d,st,o){o=o||{};const g=grp(x,0,z,R.g),F=3.1,E=o.eg||4.1,H=E+(st-1)*F,f=o.farbe||HFF.ziegel,hd=o.giebel||w*.42,dz=d/2,D=o.dach||HFF.kupfer;
  let n=Math.floor(w/2.3);if(n%2===0)n--;const ax=[];for(let i=0;i<n;i++)ax.push(-w/2+(i+.5)*w/n);const mi=(n-1)/2;
  if(o.offen){box(w,H-E,d,f,0,E+(H-E)/2,0,g,true);box(w,E,.4,f,0,E/2,-dz+.2,g,true);[-1,1].forEach(s=>box(.4,E,d,f,s*(w/2-.2),E/2,0,g,true));box(w+.06,.5,.44,HFF.ziegelD,0,E-.2,dz-.2,g);
    box(w-.8,.1,d-.4,0x8a7a66,0,.1,0,g);[-1,1].forEach(s=>{box(.44,E-.45,.44,HFF.ziegelH,s*w/4,(E-.45)/2,dz-.24,g,true);R.k(x+s*w/4,z+dz-.24,.35)})}
  else{box(w,H-.9,d,f,0,.9+(H-.9)/2,0,g,true);box(w+.16,.9,d+.16,SKF.granit,0,.45,0,g,true)}
  box(w+.3,.36,d+.3,HFF.ziegelD,0,H-.18,0,g);
  for(let s=1;s<st;s++)R.i('box',x,E+(s-1)*F,z,w+.12,.16,d+.12,HFF.ziegelD);
  for(let i=0;i<=n;i++){const xi=x-w/2+i*w/n,y0=o.offen?E:.9;R.i('box',xi,(H+y0)/2,z+dz,.34,H-y0,.14,HFF.ziegelH);R.i('box',xi,(H+.9)/2,z-dz,.34,H-.9,.14,HFF.ziegelH)}
  for(let s=0;s<st;s++){const y=s?E+(s-1)*F+1.55:2.45;
    ax.forEach((ex,i)=>{if(i===mi&&s>0){const y0=E+(s-1)*F;R.i('box',x,y0+1.25,z+dz,1.3,2.1,.16,0x2a2018);[-1,1].forEach(q=>R.i('box',x+q*.72,y0+1.25,z+dz+.36,.07,2.1,.68,HFF.gruenD));R.i('box',x,y0+.15,z+dz+.22,1.6,.12,.5,SKF.granit);return}
      if(i===mi&&!o.offen){R.i('box',x,1.45,z+dz+.02,1.9,2.9,.2,HFF.gruenD);R.i('box',x,1.45,z+dz+.03,.05,2.8,.21,0x1e3a30);R.i('box',x,3.05,z+dz,2.3,.32,.26,HFF.ziegelD);R.i('box',x,.08,z+dz+.5,2.4,.16,.7,0x9a968e);return}
      if(!(s===0&&o.offen))skFen(R,x+ex,y,z+dz,.85,1.25,0);skFen(R,x+ex,y,z-dz,.85,1.25,0)});
    [-1,1].forEach(k=>[-1,1].forEach(q=>skFen(R,x+q*w/2,y,z+k*d/4,.8,1.2,1)))}
  /* Giebel nach vorn */
  if(o.treppe){const hs=hd/5;for(let k=0;k<5;k++){const wk=w*(1-k/5);box(wk,hs,.5,f,0,H+k*hs+hs/2,dz-.25,g);[-1,1].forEach(q=>R.i('box',x+q*(wk/2-.3),H+(k+1)*hs+.06,z+dz-.25,.7,.12,.62,HFF.kupfer))}
    cone(.2,1.1,HFF.kupfer,0,H+hd+.55,dz-.25,g);const gg=grp(0,H,-.25,g);gg.rotation.y=Math.PI/2;deDach(gg,0,0,0,d-.5,w-.2,hd-.2,D,f)}
  else{const gg=grp(0,H,0,g);gg.rotation.y=Math.PI/2;deDach(gg,0,0,0,d,w,hd,D,f);[-1,1].forEach(q=>{cyl(.26,1.8,f,q*(w/2-.25),H+.9,dz-.25,g);cone(.34,1.1,HFF.kupfer,q*(w/2-.25),H+2.35,dz-.25,g)});cone(.2,1,HFF.kupfer,0,H+hd+.5,dz-.1,g)}
  {const yy=H+hd*(o.treppe?.62:.4);const c=cyl(.62,.1,0xe6dcc6,0,yy,dz-.01,g);c.rotation.x=1.5708;const c2=cyl(.5,.14,HFF.glas,0,yy,dz+.02,g);c2.rotation.x=1.5708}
  /* Windenerker mit Balken und Rolle */
  const ew=grp(0,H+.25,dz+.55,g);box(1.7,1.9,1.1,HFF.kupferD,0,.95,0,ew,true);box(.6,.5,.06,HFF.glas,0,1.2,.56,ew);{const p=grp(0,2.05,0,ew);p.scale.set(1.25,.9,.85);const m=mesh(SK_PYR,HFF.kupfer,0,.5,0,1,1,1,p);m.rotation.y=.785}
  box(.24,.24,1.4,HFF.holzD,0,.15,.5,ew);
  return{g,H,E,hd,F,yH:H+.32,zH:z+dz+1.5,front:z+dz}}
/* Sackkarre (Gruppe, schaut nach +z), optional mit Last */
function skKarre(par,x,z,ry,last){const g=grp(x,0,z,par);g.rotation.y=ry||0;[-.3,.3].forEach(q=>{const r=cyl(.22,.08,0x1a1a1e,q,.22,-.1,g);r.rotation.z=1.5708;deStab(g,[q,.25,-.15],[q*.8,1.4,.15],.04,0x2a5a8a)});box(.7,.05,.35,0x4a4e52,0,.08,.05,g);box(.6,.05,.05,0x2a5a8a,0,1.1,.08,g);
  if(last===1)sph(.45,SKF.jute,0,.55,.2,g,.75,1.2,.6);else if(last===2){box(.58,.58,.58,0xc49a64,0,.4,.25,g);box(.5,.5,.5,0xb88a54,0,.95,.25,g)}return g}
/* Uhr (Ebene x-y, zeigt nach +z), Zeiger drehen langsam */
function skUhr(par,x,y,z,r){const g=grp(x,y,z,par);const d=cyl(r,.1,0xf6f2e2,0,0,0,g);d.rotation.x=1.5708;const k=new THREE.Mesh(new THREE.TorusGeometry(r,.07,5,16),mat(0x22262a));g.add(k);
  for(let i=0;i<12;i++){const a=i/12*6.283,b=box(i%3?.05:.1,i%3?.12:.22,.04,0x22262a,Math.sin(a)*r*.8,Math.cos(a)*r*.8,.07,g);b.rotation.z=-a}
  const h=grp(0,0,.08,g),m=grp(0,0,.11,g);box(.08,r*.5,.03,0x22262a,0,r*.25,0,h);box(.06,r*.78,.03,0x22262a,0,r*.39,0,m);h.rotation.z=-1.2;
  bewegt(m,t=>{m.rotation.z=-t*.05});bewegt(h,t=>{h.rotation.z=-1.2-t*.05/12+Math.sin(t*.01)*.001});return g}
/* Kaffeestrauch im Kübel: dunkelgrüne Blätter, rote Kaffeekirschen (Instanzen, lokal) */
function skStrauch(R,x,z,k){R.i('cyl',x,.4,z,.7,.8,.7,0x9a5a30);R.i('cyl',x,.82,z,.6,.06,.6,0x4a3220);R.i('cyl',x,1.2,z,.06,.8,.06,0x6a4a2a);
  for(let i=0;i<7;i++){const a=i*.9+k,q=i?.5:0;R.i('sphT',x+Math.cos(a)*q,1.5+(i%3)*.35,z+Math.sin(a)*q,.55,.42,.55,i%2?0x2f6a2a:0x3a7a32,a)}for(let i=0;i<12;i++){const a=i*1.7+k;R.i('sph',x+Math.cos(a)*.62,1.3+(i%4)*.3,z+Math.sin(a)*.62,.08,.08,.08,i%3?0xc8241a:0x8a1a12)}R.k(x,z,.75)}
/* Kühllastwagen (zeigt nach +x): blaues Fahrerhaus, weißer Kühlkoffer mit Kühlgerät, Räder */
function skLkw(par){const g=grp(0,0,0,par);box(5.2,2.7,2.4,SKF.kuehl,-1,2.05,0,g,true);box(5.24,.3,2.44,SKF.blau,-1,2.9,0,g);box(.5,.9,1.6,0x8a8e92,1.75,3.0,0,g);box(1.9,2.2,2.3,SKF.blau,2.6,1.8,0,g,true);box(.06,1,2.1,HFF.glas,3.56,2.3,0,g);[-1,1].forEach(s=>box(1.2,.8,.06,HFF.glas,2.7,2.3,s*1.16,g));
  box(6.8,.3,2.1,0x2a2a2e,-.6,.65,0,g);[[2.7,1],[2.7,-1],[-.4,1],[-.4,-1],[-2.4,1],[-2.4,-1]].forEach(p=>{const r=cyl(.5,.36,0x1a1a1e,p[0],.5,p[1]*1.05,g);r.rotation.x=1.5708});foLeucht(g,gBox,0xfff6d0,3.58,1.1,.85,.05,.2,.3);foLeucht(g,gBox,0xfff6d0,3.58,1.1,-.85,.05,.2,.3);return g}
/* Zählt die Teile eines Orts (nur zum Prüfen) */
function skZaehl(R,n){let k=0;R.g.traverse(o=>{if(o.isMesh)k++});(window.__skTeile=window.__skTeile||{})[n]=k}

/* ---------- Kaffeespeicher mit Rösterei: hoher Speicher mit Giebel und Seilwinde (ein Sack wird hochgezogen), offene Rösterei mit drehender Rösttrommel, Kühlsieb und Duft, Kaffeesäcke, Röster mit Schaufel, Gäste probieren ---------- */
function ortKaffeespeicher(){const R=rahmen('Kaffeespeicher mit Rösterei'),g=R.g;
  /* Boden: helle Platte, Kopfsteinpflaster in Reihen */
  R.sch(0,0,14.6,0xb8b0a2,.04);
  for(let z=-6;z<=13.8;z+=.66){const o=Math.round(z/.66)%2?.55:0;for(let x=-13.8;x<=13.8;x+=1.1){const xx=x+o;if(xx*xx+z*z>13.9*13.9||xx>3.2&&xx<11.2&&z<-.8)continue;R.i('box',xx,.065,z,1,.05,.56,[0xa8a298,0xbcb6ac,0x9a948a,0xc4bcae][Math.abs(Math.round(xx*3+z*7))%4])}}
  /* Speicher: vier Geschosse, Giebel mit Ecktürmchen, Ladeluken; Seilwinde zieht einen Kaffeesack hoch */
  const S=skSpeicher(R,-3,-9.25,11,5.5,4,{});R.kasten(-3,-9.25,11.3,5.8,0);
  skWinde(g,-3,S.yH,S.zH,1.4,S.E+2*S.F+1.75,22,0,l=>{sph(.45,SKF.jute,0,-.5,0,l,1,1.25,.8);sph(.16,SKF.juteD,0,.08,0,l);box(.5,.05,.3,0x2a6a3a,0,-.35,.36,l)});
  {const m=hfMensch(-3.4,S.front+.14,0,1,{y:S.E+2*S.F+.2,s:1.3,j:0x6a5a48,st:'cap'},g);armSchwung(m,'ar',1.3,.35,1.4,0);m.al.rotation.x=-.8}
  {const m=hfR(R,-1.5,-4.5,-1.5708,2,{s:1.3,j:0x3a5a7a,helm:0xf2f0ea});armSchwung(m,'al',2.3,.25,1.6,0);m.ar.rotation.x=-1.6}
  skSack(R,-4.1,.02,-4.2,.4);skSack(R,-4.3,.02,-5.3,-.3);hfMoeweSitzt(g,1.6,S.H,-6.45,.6);
  /* Rösterei: offene Backsteinhalle mit Oberlicht */
  const rg=grp(7.2,0,-5,g);box(7.6,.1,8,0x8a7a6a,0,.1,0,rg);
  box(7.6,4.8,.4,HFF.ziegel,0,2.4,-3.8,rg,true);[-1,1].forEach(s=>box(.4,4.8,8,HFF.ziegel,s*3.6,2.4,0,rg,true));box(7.7,.6,.44,HFF.ziegelD,0,4.5,3.8,rg);
  box(8.4,.3,8.6,HFF.kupferD,0,4.95,0,rg,true);box(3.2,.8,2.4,HFF.glas,0,5.5,-.5,rg);box(3.6,.14,2.8,HFF.kupfer,0,5.97,-.5,rg);
  [-1,1].forEach(s=>R.i('box',7.2+s*3.82,4.2,-5,.12,.2,8.1,HFF.ziegelD));skFen(R,11.02,2.6,-7,.9,1.4,1);skFen(R,11.02,2.6,-3,.9,1.4,1);skFen(R,7.2,2.6,-9.02,.9,1.4,0);skFen(R,3.38,2.6,-3,.9,1.4,1);
  R.kasten(7.2,-8.8,7.8,.5,0);R.kasten(3.6,-5,.5,8,0);R.kasten(10.8,-5,.5,8,0);
  /* Regal mit Kaffeedosen und Tüten an der Rückwand */
  box(5,.08,.4,HFF.holz,-.4,2.2,-3.4,rg);box(5,.08,.4,HFF.holz,-.4,2.9,-3.4,rg);for(let i=0;i<14;i++){const x=7.2-2.7+i*.38;R.i('cyl',x,i%2?2.42:3.12,-8.4,.13,.36,.13,[0xc8342a,0xe8c050,0x2f6a4a,0x8a5a32][i%4])}
  /* Röstmaschine: roter Sockel, schwarze Trommel dreht sich, Messingfront, Trichter mit Rohkaffee, Abluftrohr durchs Dach */
  {box(1.5,1.1,1.3,0x8a2a22,1.6,.7,-2.2,rg,true);box(1.56,.1,1.36,0xc8a040,1.6,1.28,-2.2,rg);const dr=grp(1.6,1.95,-2.2,rg);const c=cyl(.62,1.2,0x2e2e32,0,0,0,dr);c.rotation.x=1.5708;
    for(let i=0;i<6;i++){const a=i/6*6.283;box(.1,.1,1.22,0x6a6a6e,Math.cos(a)*.6,Math.sin(a)*.6,0,dr)}bewegt(dr,t=>{dr.rotation.z=t*1.4});
    const f=cyl(.66,.1,0xc8a040,1.6,1.95,-1.55,rg);f.rotation.x=1.5708;const sg=cyl(.2,.12,0xf2b050,1.75,2.05,-1.5,rg);sg.rotation.x=1.5708;
    const tr=cone(.5,.7,0xb8bcc0,1.6,3.0,-2.3,rg);tr.rotation.x=Math.PI;sph(.42,SKF.kaffeeG,1.6,3.32,-2.3,rg,1,.18,1);
    box(.9,.3,.3,0x3a3a3e,2.2,2.2,-2.95,rg);cyl(.2,5.4,0x3a3a3e,2.65,4.85,-2.95,rg);cone(.34,.4,0x3a3a3e,2.65,7.7,-2.95,rg);skDuft(rg,2.65,7.9,-2.95,4,3,0);
    const ru=box(.36,.06,.8,0xb8bcc0,1.5,1.55,-1.15,rg);ru.rotation.x=.45;R.kasten(8.8,-7.2,1.7,1.6,0)}
  /* Kühlsieb: Rührarme drehen sich im frisch gerösteten Kaffee, Duft steigt auf */
  {cyl(1.1,.4,0x3a3a3e,1.4,.95,.3,rg,true);[0,2.1,4.2].forEach(a=>cyl(.06,.8,0x3a3a3e,1.4+Math.cos(a)*.8,.4,.3+Math.sin(a)*.8,rg));cyl(1.0,.06,SKF.kaffeeB,1.4,1.16,.3,rg);
    const sg=grp(1.4,1.24,.3,rg);box(1.9,.1,.1,0x8a8e92,0,0,0,sg);box(.1,.1,1.9,0x8a8e92,0,0,0,sg);cyl(.1,.25,0x8a8e92,0,.05,0,sg);bewegt(sg,t=>{sg.rotation.y=t*.9});skDuft(rg,1.4,1.3,.3,4,2.2,.5);R.k(8.6,-4.7,1.25)}
  /* Röster mit Schaufel, Schürze */
  {const m=hfMensch(-.7,-1.1,1.9,3,{s:1.3,j:0xf2ece0,h:0x3a3a44,schuerze:1,st:'cap'},rg);const sc=grp(0,-.85,.3,m.ar);box(.05,.05,.9,HFF.holz,0,0,.25,sc);box(.32,.06,.32,0xb8bcc0,0,-.02,.75,sc);armSchwung(m,'ar',1.0,.4,1.6,0);R.k(6.5,-6.1,.6)}
  /* Säcke mit Rohkaffee, offener Sack mit grünen Bohnen, Fässer mit gerösteten Bohnen; Lampen */
  skStapel(R,4.7,-7.7,0,3,0x2a6a3a);R.i('cyl',4.6,.5,-5.5,.36,.7,.36,SKF.jute);R.i('cyl',4.6,.88,-5.5,.42,.1,.42,SKF.juteD);R.i('sph',4.6,.9,-5.5,.33,.16,.33,SKF.kaffeeG);R.k(4.6,-5.5,.45);
  [[4.5,-3.6],[4.5,-2.5]].forEach(p=>{R.i('cyl',p[0],.45,p[1],.38,.8,.38,0x6a4a2a);R.i('sph',p[0],.86,p[1],.32,.12,.32,SKF.kaffeeB);R.k(p[0],p[1],.42)});
  [-1.4,1.6].forEach(x=>{cyl(.02,.9,0x22262a,x,4.3,0,rg);cone(.42,.35,HFF.gruenD,x,3.75,0,rg);foLeucht(rg,gSph,0xfff2c0,x,3.58,0,.14)});
  /* Probierstand vor der Rösterei: Tassen, Kanne, grüne und braune Bohnen zum Vergleich; Gäste trinken, ein Kind riecht */
  {tischL(g,8,2.6,2.6,1.1,0x9a6a3a,0);for(let i=0;i<5;i++){R.i('cyl',7.4+i*.32,1.05,2.85,.16,.02,.16,0xf6f6f2);R.i('cyl',7.4+i*.32,1.12,2.85,.09,.13,.09,0xf6f6f2)}
    R.i('cyl',7.0,1.06,2.45,.3,.1,.3,0xe8e0d0);R.i('sph',7.0,1.1,2.45,.25,.06,.25,SKF.kaffeeG);R.i('cyl',9.0,1.06,2.45,.3,.1,.3,0xe8e0d0);R.i('sph',9.0,1.1,2.45,.25,.06,.25,SKF.kaffeeB);
    cyl(.15,.42,0xb8bcc0,8.4,1.22,2.4,g);cone(.12,.16,0xb8bcc0,8.4,1.5,2.4,g);R.kasten(8,2.6,2.7,1.2,0);
    const b=hfR(R,8,1.4,0,4,{s:1.3,j:0x5a3a22,schuerze:1,rock:true});const k=grp(0,-.85,.3,b.ar);cyl(.12,.36,0xb8bcc0,0,0,0,k);armSchwung(b,'ar',1.3,.2,1.2,0);
    const g1=hfR(R,7.0,3.85,Math.PI,5,{gast:1});const t1=grp(0,-.85,.22,g1.ar);cyl(.09,.13,0xf6f6f2,0,0,0,t1);armSchwung(g1,'ar',2.2,.35,1.1,0);
    const g2=hfR(R,9.4,3.95,Math.PI+.25,6,{gast:1,rock:true});const t2=grp(0,-.85,.22,g2.al);cyl(.09,.13,0xf6f6f2,0,0,0,t2);g2.al.rotation.x=-1.2;
    const kd=hfR(R,6.1,3.2,2.2,7,{s:1,ruck:HFB[3]});bewegt(kd.kopf,t=>{kd.kopf.rotation.x=.25+Math.sin(t*2.2)*.15})}
  /* Lager links: Säcke auf Paletten, Sackkarre; ein Arbeiter trägt Säcke zur Winde */
  skStapel(R,-10.6,-3.4,.15,3,0x2a6a3a);skStapel(R,-11.6,.4,-.2,2,HFF.rot);skStapel(R,-9.6,-5.9,.1,4,0x2a4a8a);skKarre(g,-12.4,-1.8,.6,1);R.k(-12.4,-1.8,.6);
  {const m=hfLaeufer(R,[[-9.2,-1.6],[-4.8,-3.2],[-5.2,-2],[-9.4,-.4]],.8,0,8,{s:1.3,j:0x6a5a48,h:0x3a3a44,st:'cap'});sph(.5,SKF.jute,-.3,2.15,0,m.g,1.1,.5,.7);m.al.rotation.x=-2.9}
  /* Dezimalwaage: ein Kaffeesack wird gewogen, das Laufgewicht wandert auf dem Balken; Kaffeesträucher mit roten Kirschen */
  {const q=grp(-6.4,0,3,g);q.rotation.y=.3;box(1.1,.18,.9,0x3a4a52,0,.09,0,q,true);cyl(.07,1.5,0x3a4a52,-.5,.9,-.4,q);box(1,.08,.08,0x3a4a52,-.05,1.62,-.4,q);const lg=grp(0,1.62,-.4,q);box(.12,.2,.14,0xc8a040,0,0,0,lg);bewegt(lg,t=>{lg.position.x=-.3+(Math.sin(t*.4)+1)*.3});
    sph(.45,SKF.jute,0,.5,0,q,1.25,.55,.8);const m=hfMensch(-1,-.9,.8,10,{s:1.3,j:0x6a5a48,st:'cap'},q);m.ar.rotation.x=-1.4;armSchwung(m,'al',1.2,.15,.8,0);R.kasten(-6.4,3,1.4,1.2,.3);R.k(-7.4,2.4,.6)}
  skStrauch(R,5.8,7.4,0);skStrauch(R,9.2,6.8,2);
  /* Bank mit älterem Herrn, Laternen, Kübel, Bäume, Möwe */
  {const q=R.P(-8.6,6.4);hfBank(q[0],q[1],Math.PI);const m=hfMensch(-8.1,6.4,Math.PI,9,{sitzt:1,y:.67,s:1.3,hr:0xd8d8d0,j:0x6a5a48},g);armSchwung(m,'ar',1.5,.25,1.3,0)}
  [[-4.4,8.6],[4.6,8.8],[12.2,-3.4]].forEach(p=>{const q=R.P(p[0],p[1]);hfLaterne(q[0],q[1])});[[-3.6,5.6]].forEach(p=>{const q=R.P(p[0],p[1]);kuebel(q[0],q[1])});
  [[-12.6,-7.4,0],[12.6,5.6,1]].forEach(p=>{const q=R.P(p[0],p[1]);baum(q[0],q[1],p[2],.9)});
  {const c=R.P(0,-4);hfMoewe(c[0],c[1],8,17,0,.3)}
  skRand(R,14.2,36,(x,z)=>!skIn([[-9,-13,3,-6],[3,-9.6,11.6,-.6],[-13,-7,-8.6,1.4],[5.6,1.8,10.6,4.6],[4.8,5.8,10.4,8.6]],x,z,.8),0);skZaehl(R,'Kaffee')}

/* ---------- Tee- und Gewürzspeicher: Speicher mit Treppengiebel und offenem Lagerboden (Teekisten, Teeprüferin), Winde hebt ein Netz mit Teekisten, Gewürzsäcke in Farben, Balkenwaage, Kinder riechen ---------- */
function ortTeeGewuerz(){const R=rahmen('Tee- und Gewürzspeicher'),g=R.g;
  /* Boden: Klinker im Fischgrät-Muster */
  R.sch(0,0,13.6,0xbca89a,.04);
  for(let z=-4.8;z<=13;z+=.46){const o=Math.round(z/.46)%2?.45:0;for(let x=-13;x<=13;x+=.9){const xx=x+o;if(xx*xx+z*z>13.1*13.1)continue;R.i('box',xx,.065,z,.84,.05,.4,[0xa4523a,0xb0604a,0x9a5040,0xa85a44][Math.abs(Math.round(xx*5+z*3))%4])}}
  const S=skSpeicher(R,0,-8.2,12,6,3,{offen:1,eg:4.6,treppe:1,farbe:HFF.ziegelH,giebel:5});
  R.kasten(0,-11,12.2,.5,0);[-1,1].forEach(s=>R.kasten(s*5.8,-8.2,.5,6.2,0));
  /* Lagerboden: Teekisten in langen Reihen, Gewürzsäcke, Lampen */
  for(let r=0;r<2;r++)for(let i=0;i<15;i++){const x=-4.9+i*.7,h=2+((i*7+r*3)%3);for(let k=0;k<h;k++)skKiste(R,x,.15+k*.64,-10.4+r*.68,0)}R.kasten(0,-10.1,10.6,1.5,0);
  for(let i=0;i<6;i++){const x=3.4+(i%3)*.8,z=-7.6+Math.floor(i/3)*.8;R.i('cyl',x,.5,z,.36,.8,.36,i%2?SKF.jute:SKF.juteD);R.i('sph',x,.92,z,.26,.12,.26,SKF.juteD)}R.kasten(4.2,-7.2,2.6,1.8,0);
  [-2.4,2.4].forEach(x=>{cyl(.02,.8,0x22262a,x,4.2,-7.6,g);cone(.4,.32,0x2f6a4a,x,3.65,-7.6,g);foLeucht(g,gSph,0xfff2c0,x,3.5,-7.6,.13)});
  /* Teeverkostung: weißer Tisch, Schalen mit Teeblättern, Tassen, Kessel; Teeprüferin schlürft */
  {tischL(g,-3.2,-7.4,2.8,.9,0xeae4d4,0);for(let i=0;i<6;i++){const x=-4.4+i*.48;R.i('cyl',x,1.06,-7.2,.15,.1,.15,0xf6f6f2);R.i('cyl',x,1.06,-7.65,.13,.06,.13,0xf6f6f2);R.i('sph',x,1.1,-7.65,.11,.04,.11,[0x3a4a2a,0x5a3a22,0x6a7a3a][i%3])}
    cyl(.22,.3,0xc87a3a,-1.9,1.17,-7.5,g);sph(.2,0xc87a3a,-1.9,1.36,-7.5,g,1,.5,1);R.kasten(-3.2,-7.4,2.9,1,0);
    const m=hfR(R,-3.3,-8.5,0,11,{s:1.3,j:0xf2f0ea,h:0x3a3a52,rock:true});const t=grp(0,-.85,.22,m.ar);cyl(.12,.1,0xf6f6f2,0,0,0,t);armSchwung(m,'ar',2.2,.3,1.3,0)}
  /* Winde: Netz mit vier Teekisten wird zur Luke gehoben; Arbeiterin oben nimmt es an, Arbeiter unten führt */
  skWinde(g,0,S.yH,S.zH,1.65,S.E+S.F+1.85,24,3,l=>{[[-.3,-.3],[.3,-.3],[-.3,.3],[.3,.3]].forEach(p=>{box(.55,.55,.55,0xc49a64,p[0],-1.05,p[1],l);box(.58,.06,.58,0x8a8e92,p[0],-1.05,p[1],l)});
    [[-.62,-.62],[.62,-.62],[-.62,.62],[.62,.62]].forEach(p=>deStab(l,[0,0,0],[p[0],-1.4,p[1]],.02,0x6a5a3a));box(1.3,.03,1.3,0x6a5a3a,0,-1.38,0,l)});
  {const m=hfMensch(.4,S.front+.14,0,12,{y:S.E+S.F+.2,s:1.3,j:0x2a5a8a,rock:true},g);armSchwung(m,'al',1.4,.3,1.2,1);m.ar.rotation.x=-1}
  {const m=hfR(R,1.4,-3.1,-1.5708,13,{s:1.3,j:0x8a5a2a,helm:0xf2c02a});armSchwung(m,'al',2.4,.3,1.3,0)}
  /* Gewürzmarkt: Holzpodest mit offenen Säcken (Paprika rot, Kurkuma gelb, Pfeffer schwarz, Zimt braun, Kardamom grün, Curry orange, Chili dunkelrot, Sternanis) */
  {box(6.4,.3,2.6,HFF.holz,-6,.15,.5,g,true);for(let i=0;i<8;i++)R.i('box',-9+i*.86,.31,.5,.04,.02,2.5,HFF.holzD);
    const C=[0xc8342a,0xe8b020,0x2a2420,0x9a5a2a,0x8aa04a,0xd8902a,0x9a1a12,0x5a3020];C.forEach((c,i)=>{const x=-8.4+(i%4)*1.4,z=-.15+Math.floor(i/4)*1.25;skGewuerz(R,x,.3,z,c)});
    for(let i=0;i<5;i++)R.i('cyl',-4.2+(i-2)*.08,1.22,1.1,.04,.5,.04,0x8a4a22);deStab(g,[-8.4,1.1,-.15],[-8.1,1.7,.1],.03,HFF.holz);box(.24,.08,.3,0xb8bcc0,-8.45,1.12,-.2,g);
    R.kasten(-6,.5,6.5,2.7,0);
    const h=hfR(R,-6,-1.7,0,14,{s:1.3,j:0x2f6a4a,schuerze:1});const sc=grp(0,-.85,.3,h.ar);box(.24,.08,.3,0xb8bcc0,0,0,.18,sc);armSchwung(h,'ar',1.5,.3,1.5,0);
    const k1=hfR(R,-7.7,2.6,Math.PI,15,{s:1});k1.al.rotation.x=-2.5;bewegt(k1.kopf,t=>{k1.kopf.rotation.x=.3+Math.sin(t*2.6)*.18});
    const k2=hfR(R,-5,2.7,Math.PI+.2,16,{s:1,ruck:HFB[5]});bewegt(k2.kopf,t=>{k2.kopf.rotation.x=.25+Math.sin(t*2.1+1)*.2});
    const e=hfR(R,-3.6,3.9,Math.PI+.5,17,{gast:1});armSchwung(e,'ar',1.3,.2,1,0)}
  /* Balkenwaage auf dem Tisch: Balken neigt sich, Schalen bleiben waagrecht (Gewichte und Tüte mit Paprika) */
  {tischL(g,5.4,-1.2,2.2,1,0x9a6a3a,0);cyl(.3,.06,0xc8a040,5.4,1.04,-1.2,g);cyl(.05,1.1,0xc8a040,5.4,1.56,-1.2,g);const bm=grp(5.4,2.12,-1.2,g);box(1.6,.07,.07,0xc8a040,0,0,0,bm);cone(.08,.16,0xc8a040,0,.1,0,bm);
    const P=[-1,1].map(s=>{const p=grp(s*.78,0,0,bm);cyl(.012,.5,0x8a8e92,0,-.25,0,p);cyl(.3,.04,0xc8a040,0,-.52,0,p);if(s<0){cyl(.08,.14,0x8a6a2a,-.08,-.43,0,p);cyl(.06,.1,0x8a6a2a,.1,-.45,0,p)}else{box(.24,.2,.18,0xe8dcc0,0,-.4,0,p);sph(.1,0xc8342a,0,-.28,0,p,1,.5,1)}return p});
    bewegt(bm,t=>{const a=Math.sin(t*.6)*.12;bm.rotation.z=a;P.forEach(p=>{p.rotation.z=-a})});R.kasten(5.4,-1.2,2.3,1.1,0);
    const w=hfR(R,5.4,-2.4,0,18,{s:1.3,j:0x6a4a8a,schuerze:1});armSchwung(w,'al',1.3,.15,1.1,0);
    const kd=hfR(R,6.9,.5,-2.45,19,{gast:1,rock:true});kd.ar.rotation.x=-.6}
  /* Arbeiter schiebt eine Sackkarre mit Teekisten in den Lagerboden */
  {const m=hfLaeufer(R,[[10.6,2.8],[9,-4],[4.4,-4.4],[8.2,-3.3],[9.8,2.6]],.7,0,20,{s:1.3,j:0x6a5a48,st:'cap'});const k=skKarre(m.g,0,.95,Math.PI,2);k.scale.setScalar(1/1.3);m.ar.rotation.x=-.9;m.al.rotation.x=-.9}
  /* Bank mit Familie (Tee aus der Thermoskanne), Teekisten mit Sackkarre */
  {const q=R.P(-7.6,7);hfBank(q[0],q[1],Math.PI-.3);const a=hfMensch(-8.1,7.15,Math.PI-.3,27,{sitzt:1,y:.67,s:1.3,gast:1},g);const t=grp(0,-.85,.22,a.ar);cyl(.09,.13,0xf6f6f2,0,0,0,t);armSchwung(a,'ar',2.1,.3,1,0);hfMensch(-7.1,6.85,Math.PI-.3,28,{sitzt:1,y:.67,s:1},g)}
  {for(let i=0;i<5;i++)skKiste(R,6.4+(i%3)*.66,i<3?0:.62,7,0);skKiste(R,7.1,1.24,7,.3);skKarre(g,8.8,7.4,-.6,2);R.kasten(7.1,7,2.2,.8,0);R.k(8.8,7.4,.6)}
  /* Rand: Bäume, Laternen, Gewürzkisten, Blumen; Möwen */
  [[-11.2,-6.4,1],[11.4,-6,0]].forEach(p=>{const q=R.P(p[0],p[1]);baum(q[0],q[1],p[2],.9)});[[-3.8,7.4],[4,7.6]].forEach(p=>{const q=R.P(p[0],p[1]);hfLaterne(q[0],q[1])});
  [[-11,1.4],[-10.4,3.2]].forEach((p,i)=>{skKiste(R,p[0],0,p[1],i*.4);skKiste(R,p[0],.62,p[1],i*.4+.3);R.k(p[0],p[1],.55)});
  hfMoeweSitzt(g,-5.6,S.H+.3,-5.45,.4);{const c=R.P(-2,-3);hfMoewe(c[0],c[1],7,14,2,-.33)}
  skRand(R,13.3,34,(x,z)=>!skIn([[-6.4,-11.6,6.4,-5],[-9.4,-1,-2.6,2],[-11.8,.6,-9.6,4],[-9.4,6,-5.8,8.2],[5.6,6.2,9.6,8.4]],x,z,.8),1);skZaehl(R,'Tee')}

/* Bananenstaude liegend (entlang x), grün oder gelb */
function skStaude(par,gelb){const g=grp(0,0,0,par),c=gelb?0xf2d02a:0x5f9a3a,c2=gelb?0xe8c020:0x6aaa44;const s=cyl(.06,1.5,0x7a6a3a,0,0,0,g);s.rotation.z=1.5708;for(let k=0;k<4;k++)sph(.34-k*.03,k%2?c2:c,-.5+k*.33,0,0,g,.75,1,1);return g}
/* Gabelstapler (schaut nach +x): Gabel mit Palette Bananenkisten hebt und senkt sich; Fahrerin mit Mütze */
function skStapler(par,i){const g=grp(0,0,0,par);box(1.7,.7,1.15,HFF.gelb,-.1,.6,0,g,true);box(.5,.75,1.12,0x3a3a3e,-.85,.75,0,g);
  [[.5,.56,.32],[.5,-.56,.32],[-.6,.5,.26],[-.6,-.5,.26]].forEach(p=>{const r=cyl(p[2],.24,0x1a1a1e,p[0],p[2],p[1],g);r.rotation.x=1.5708});
  [[-.65,.5],[-.65,-.5],[.35,.5],[.35,-.5]].forEach(p=>box(.07,1.55,.07,0x2a2a2e,p[0],1.72,p[1],g));box(1.15,.08,1.15,0x2a2a2e,-.15,2.5,0,g);box(.5,.4,.5,0x2a2a2e,-.35,1.1,0,g);
  foLeucht(g,gBox,0xff9a2a,-.2,2.6,0,.14,.12,.14);[-.35,.35].forEach(z=>box(.1,2.4,.1,0x4a4e52,.92,1.3,z,g));const st=new THREE.Mesh(new THREE.TorusGeometry(.18,.03,4,10),mat(0x1a1a1e));st.position.set(.25,1.45,0);st.rotation.y=1.5708;st.rotation.x=.5;g.add(st);
  const f=grp(1.0,.2,0,g);box(.08,.7,.9,0x4a4e52,0,.35,0,f);[-.25,.25].forEach(z=>box(1.0,.05,.12,0x3a3a3e,.5,0,z,f));box(1.0,.12,1.0,0xb89466,.55,.1,0,f);
  for(let a=0;a<2;a++)for(let b=0;b<2;b++)for(let c=0;c<2;c++){box(.46,.3,.46,0xd8c8a0,.32+a*.48,.33+c*.32,-.24+b*.48,f);sph(.17,0xf2d02a,.32+a*.48,.49+c*.32,-.24+b*.48,f,1.1,.25,1.1)}
  bewegt(f,t=>{f.position.y=.2+(Math.sin(t*.6)+1)*.35});
  const m=hfMensch(-.35,0,Math.PI/2,i,{sitzt:1,y:1.32,s:1.3,j:0x2a4a7a,hut:'muetze',hutf:0xc8342a},g);m.ar.rotation.x=-1.1;m.al.rotation.x=-1.1;return g}
/* ---------- Kühlhaus mit Bananen: weiß-blaues Kühlhaus mit Kühlaggregaten (Lüfter drehen sich), Kühlcontainer, Förderband mit grünen Stauden, Reiferaum mit gelben Bananen, Gabelstapler, Arbeiterinnen in warmen Jacken ---------- */
function ortKuehlhaus(){const R=rahmen('Kühlhaus mit Bananen'),g=R.g,W=SKF.kuehl,B=SKF.blau;
  /* Boden: Betonplatten mit Fugen */
  R.sch(0,0,13.6,0xc8c4bc,.04);for(let x=-12;x<=12;x+=2)for(let z=-5;z<=12;z+=2){if(x*x+z*z>12.8*12.8)continue;R.i('box',x,.065,z,1.92,.05,1.92,[0xc4c0b8,0xb8b4ac,0xccc8c0][Math.abs(x+z*3)%3])}
  /* Kühlhaus: links geschlossen mit Ladetor und Streifenvorhang, rechts der offene Reiferaum */
  const kh=grp(0,0,-8.6,g);box(7.8,7.2,5.6,W,-2.6,3.6,0,kh,true);box(5.2,3,5.6,W,3.9,5.7,0,kh,true);box(5.2,4.2,.3,W,3.9,2.1,-2.65,kh,true);box(.3,4.2,5.6,W,6.35,2.1,0,kh,true);
  box(13.1,.5,5.7,B,0,6.4,0,kh);box(7.9,.8,5.7,0x8a9aa8,-2.6,.4,0,kh);box(.4,.8,5.7,0x8a9aa8,6.35,.4,0,kh);box(13.2,.2,5.8,0xc8ccd0,0,7.3,0,kh);
  for(let x=-6;x<=6;x+=1.3){const r=x>1.3;R.i('box',x,r?5.7:3.6,-5.79,.05,r?3:7,.06,0xc8ccd0);R.i('box',x,3.6,-11.41,.05,7,.06,0xc8ccd0)}
  [-1,1].forEach(s=>{for(let z=-10.6;z<=-6.4;z+=1.4)R.i('box',s*6.51,3.6,z,.06,7,.05,0xc8ccd0)});
  R.i('box',-2.6,1.8,-5.77,2.6,3.1,.1,0x1e2a36);R.i('box',-2.6,1.75,-5.71,2.5,2.95,.03,0x9ab8c8);for(let i=0;i<9;i++)R.i('box',-3.7+i*.275,1.75,-5.68,.24,2.9,.04,i%2?0xd8e8f0:0xc0d6e2);[-1,1].forEach(s=>{for(let k=0;k<6;k++)R.i('box',-2.6+s*1.45,.25+k*.5,-5.72,.22,.25,.12,k%2?0x1a1a1e:HFF.gelb)});
  box(5,.3,.4,0x8a9aa8,3.9,4.05,-5.95,g);const rt=cyl(.3,4.8,0xc8ccd0,3.9,3.95,-6.2,g);rt.rotation.z=1.5708;
  R.kasten(-2.6,-8.6,7.9,5.8,0);R.kasten(3.9,-11.3,5.4,.5,0);R.kasten(6.4,-8.6,.5,5.8,0);
  /* Kühlaggregate auf dem Dach: Lüfter drehen sich */
  [-4.4,-1.2].forEach((x,i)=>{box(2.4,1,1.8,0xc8ccd0,x,7.9,-1,kh,true);const r=cyl(.78,.08,0x3a3e44,x,8.42,-1,kh);const f=grp(x,8.5,-1,kh);for(let k=0;k<3;k++){const b=box(1.3,.04,.28,0x2a2e32,0,0,0,f);b.rotation.y=k*2.094;b.rotation.x=.2}cyl(.12,.1,0x8a8e92,0,0,0,f);bewegt(f,t=>{f.rotation.y=t*(7+i)})});
  /* Kühlaggregat am Boden mit großem Lüfter vorn, Leitungen zur Wand */
  {box(2.6,2.2,1.4,0xd8dce0,9.2,1.1,-6.4,g,true);for(let i=0;i<5;i++)R.i('box',9.2,.3+i*.4,-7.12,2.4,.06,.04,0x8a8e92);const ring=new THREE.Mesh(new THREE.TorusGeometry(.82,.06,5,18),mat(0x3a3e44));ring.position.set(9.2,1.15,-5.68);g.add(ring);
    const c=cyl(.8,.04,0x2a2e32,9.2,1.15,-5.7,g);c.rotation.x=1.5708;const f=grp(9.2,1.15,-5.62,g);for(let k=0;k<3;k++){const b=box(1.5,.26,.04,0x8a9aa8,0,0,0,f);b.rotation.z=k*1.047}cyl(.14,.1,0x3a3e44,0,0,0,f).rotation.x=1.5708;bewegt(f,t=>{f.rotation.z=t*6});
    deStab(g,[8.2,2.0,-6.6],[6.5,4.4,-6.8],.07,0xc87a3a);deStab(g,[8.4,1.8,-6.9],[6.5,4.0,-7.2],.07,0xc87a3a);R.kasten(9.2,-6.4,2.8,1.6,0)}
  /* Kühlcontainer (Bananen kommen vom Schiff): Tür offen, Kühlteil am Ende */
  {hfContainer(g,-9.8,0,-1.6,W,0,false);box(.36,2.5,2.4,0x8a8e92,-12.98,1.3,-1.6,g);for(let i=0;i<5;i++)R.i('box',-13.17,.4+i*.45,-1.6,.04,.2,2,0x3a3e44);box(.05,2.3,2.3,0x1a1e24,-6.76,1.3,-1.6,g);
    [-1,1].forEach(s=>box(1.2,2.4,.06,0xdcdcdc,-6.2,1.3,-1.6+s*1.27,g));R.kasten(-9.9,-1.6,6.4,2.6,0)}
  /* Förderband: vom Container zum Ladetor, grüne Stauden fahren darauf */
  {box(4.6,.18,1,0x5a5e62,-4.6,.85,-1.6,g);box(4.6,.04,.9,0x2a2a2e,-4.6,.96,-1.6,g);box(1,.18,4.6,0x5a5e62,-2.6,.85,-3.65,g);box(.9,.04,4.6,0x2a2a2e,-2.6,.96,-3.65,g);
    for(let x=-6.6;x<=-2.4;x+=.7)[-.48,.48].forEach(q=>{R.i('box',x,.38,-1.6+q,.08,.76,.08,0x4a4e52);R.i('box',x,1.08,-1.6+q,.7,.12,.06,HFF.gelb)});for(let z=-1.6;z>=-5.6;z-=.7)[-.48,.48].forEach(q=>{R.i('box',-2.6+q,.38,z,.08,.76,.08,0x4a4e52);R.i('box',-2.6+q,1.08,z,.06,.12,.7,HFF.gelb)});
    R.kasten(-4.6,-1.6,4.6,1.1,0);R.kasten(-2.6,-3.65,1.1,4.6,0);
    const bg=grp(0,0,0,g),P=skPoly([[-7.4,-1.6],[-2.6,-1.6],[-2.6,-6.4]]),N=6,ST=[];for(let i=0;i<N;i++)ST.push(skStaude(bg,false));
    bewegt(bg,t=>{ST.forEach((s,i)=>{const p=P.at(((t*.5+i*P.L/N)%P.L+P.L)%P.L);s.position.set(p[0],1.32,p[1]);s.rotation.y=Math.atan2(-p[3],p[2])})})}
  /* Arbeiterinnen und Arbeiter in warmen Jacken mit Wollmütze */
  {const a=hfR(R,-5.8,-.3,Math.PI,21,{s:1.3,j:0x2a4a7a,h:0x2a2a3a,hut:'muetze',hutf:0xc8342a,rock:true});armSchwung(a,'ar',1.3,.3,1.4,0);armSchwung(a,'al',1.3,.3,1.4,0);
    const b=hfR(R,-1.3,-3.4,-1.5708,22,{s:1.3,j:0x3a6a4a,h:0x2a2a3a,hut:'muetze',hutf:B});armSchwung(b,'al',1.1,.25,1.1,1)}
  /* Reiferaum: Paletten mit gelben Bananen, hängende Stauden, Farbtafel der Reifegrade (grün bis gelb), Thermometer, Reifemeisterin prüft */
  {box(4.8,.08,5.2,0xa8acb0,3.8,.12,-8.6,g);[[2.6,-10.3],[5.0,-10.3]].forEach(p=>{R.i('box',p[0],.08,p[1],1.3,.16,1.1,0xb89466);for(let a=0;a<2;a++)for(let b=0;b<2;b++)for(let c=0;c<4;c++){R.i('box',p[0]-.32+a*.64,.36+c*.4,p[1]-.27+b*.54,.6,.36,.5,0xd8c8a0);if(c===3)R.i('sph',p[0]-.32+a*.64,.56+c*.4,p[1]-.27+b*.54,.24,.07,.2,0xf2d02a)}R.kasten(p[0],p[1],1.4,1.2,0)});
    box(.08,.08,3,0x8a8e92,5.75,3.5,-7.8,g);for(let i=0;i<4;i++){const z=-9+i*.8;R.i('cyl',5.75,3.25,z,.03,.5,.03,0x8a8e92);R.i('sph',5.75,2.6,z,.34,.72,.34,i%2?0xf2d02a:0xe8c838);R.i('sph',5.75,2.1,z,.24,.3,.24,0xf2d02a)}R.kasten(5.75,-7.8,.8,3.2,0);
    const tz=-11.08;for(let i=0;i<7;i++)R.i('box',2.2+i*.42,2.6,tz,.36,.36,.04,[0x3f7a2a,0x5f9a3a,0x8ab040,0xc8c838,0xe8d030,0xf2d02a,0xd8b028][i]);R.i('box',3.46,2.6,tz+.01,3.1,.5,.02,0xf6f6f2);
    R.i('box',1.9,1.8,tz,.22,1.1,.04,0xf6f6f2);R.i('box',1.9,1.6,tz,.06,.6,.05,HFF.rot);foLeucht(g,gBox,0xfff2d0,3.9,4.05,-8.6,2.2,.08,.6);
    const m=hfR(R,3.4,-8.6,.3,23,{s:1.3,j:0xf2f0ea,h:0x2a2a3a,hut:'muetze',hutf:0x2a6ab0});const b=grp(0,-.85,.3,m.ar);sph(.12,0xf2d02a,0,0,0,b,1,2.4,1).rotation.z=.4;m.ar.rotation.x=-1.4;const kb=grp(0,-.8,.25,m.al);box(.4,.5,.03,0xf6f6f2,0,0,.1,kb);m.al.rotation.x=-1;bewegt(m.kopf,t=>{m.kopf.rotation.y=Math.sin(t*.7)*.35})}
  /* Gabelstapler fährt eine Runde vor dem Reiferaum */
  {const pts=[];for(let i=0;i<24;i++){const a=-i/24*6.283;pts.push(R.P(6+Math.cos(a)*3,-1.6+Math.sin(a)*1.6))}const s=skStapler(scene,24);s.userData.fahrt=1;fahren(s,bahn(pts),1.1,0);s.position.set(pts[0][0],0,pts[0][1])}
  /* Kühllastwagen wartet auf Bananen, Fahrer mit Lieferschein */
  {const q=R.P(-8.4,6.4),l=skLkw(scene);l.position.set(q[0],0,q[1]);R.kasten(-8.4,6.4,7.2,2.6,0);const m=hfR(R,-4.6,4.4,-2.2,29,{s:1.3,j:0x3a3a44,muetze:SKF.blau});const kb=grp(0,-.8,.25,m.al);box(.4,.5,.03,0xf6f6f2,0,0,.1,kb);m.al.rotation.x=-1.2;bewegt(m.kopf,t=>{m.kopf.rotation.x=.2+Math.sin(t*.8)*.1})}
  /* Kind mit Mutter schauen zu, Bananenkisten am Container, Laternen, Bäume, Möwe */
  {const k=hfR(R,7,4.6,Math.PI-.3,25,{s:1,ruck:HFB[2]});armSchwung(k,'ar',2.4,.2,2.2,0);const e=hfR(R,8.4,4,Math.PI-.45,26,{gast:1,rock:true});e.al.rotation.x=-.4}
  {R.i('box',-10.6,.08,2.4,1.3,.16,1.1,0xb89466);for(let a=0;a<2;a++)for(let c=0;c<3;c++)R.i('box',-10.9+a*.62,.33+c*.38,2.4,.58,.36,1,0xd8c8a0);R.kasten(-10.6,2.4,1.4,1.2,0)}
  [[-3.6,9.4],[4.4,8.4]].forEach(p=>{const q=R.P(p[0],p[1]);hfLaterne(q[0],q[1])});[[-12.4,-6.6,0],[12,4.8,1]].forEach(p=>{const q=R.P(p[0],p[1]);baum(q[0],q[1],p[2],.88)});
  hfMoeweSitzt(g,-6,7.4,-5.9,.8);{const c=R.P(-2,-3);hfMoewe(c[0],c[1],7,13,4,.35)}
  skRand(R,13.3,34,(x,z)=>!skIn([[-6.8,-11.6,6.8,-5.6],[-13.4,-3,-6,-.2],[7.6,-7.4,10.8,-5.4],[-12.6,4.6,-4.4,8.2]],x,z,.8),2);skZaehl(R,'Kuehl')}

/* ---------- Kontorhaus der Reederei: Klinker-Bürohaus mit Erker und Kupferdach, unten offen: Schreibtisch, Seekarten, Globus (dreht sich, Erdachse geneigt), Schiffsmodell in der Vitrine, Kapitänin bespricht eine Route ---------- */
function ortKontorhaus(){const R=rahmen('Kontorhaus der Reederei'),g=R.g,K=SKF.klinker,E=4.4,H=10.8,w=12,d=5.8,bz=-7.4,fz=-4.5;
  R.sch(0,0,12.6,0xc0b8aa,.04);for(let z=-4.2;z<=12.4;z+=.5)for(let x=-12.2;x<=12.2;x+=1){const xx=x+(Math.round(z/.5)%2?.5:0);if(xx*xx+z*z>12.3*12.3)continue;R.i('box',xx,.065,z,.92,.05,.42,[0x9a948a,0xaaa49a,0x8e8880][Math.abs(Math.round(xx*2+z*5))%3])}
  R.i('box',0,.08,-4,w-.4,.08,.8,0x9a968e);
  /* Baukörper: oben geschlossen, unten offene Halle mit Granitpfeilern; senkrechte Pfeiler, hohe Fenster, Kupferdach mit Gauben */
  box(w,H-E,d,K,0,E+(H-E)/2,bz,g,true);box(w,E,.4,K,0,E/2,bz-d/2+.2,g,true);[-1,1].forEach(s=>box(.4,E,d,K,s*(w/2-.2),E/2,bz,g,true));
  [-1,1].forEach(s=>{box(.6,E,.6,0x9a968e,s*3.2,E/2,-4.8,g,true);R.k(s*3.2,-4.8,.45)});box(w+.1,.5,.5,0x9a968e,0,E,-4.75,g);box(w+.4,.4,d+.4,0x6a2a1e,0,H,bz,g);
  deDach(g,0,H+.2,bz,w,d,3,HFF.kupfer,K);[-3.6,3.6].forEach(x=>{box(1.2,1.1,1,HFF.kupferD,x,H+1.1,bz+1.9,g);box(.8,.6,.06,HFF.glas,x,H+1.15,bz+2.41,g);box(1.4,.12,1.2,HFF.kupfer,x,H+1.7,bz+1.9,g)});
  for(let i=0;i<=8;i++){const x=-6+i*1.5;if(Math.abs(x)<2)continue;R.i('box',x,(E+H)/2,fz,.4,H-E,.3,0x7a3024)}
  for(let s=0;s<2;s++){const y=E+1.9+s*3.2;for(let i=0;i<8;i++){const x=-5.25+i*1.5;if(Math.abs(x)<2)continue;skFen(R,x,y,fz,.95,1.8,0)}for(let i=0;i<6;i++)skFen(R,-5+i*2,y,bz-d/2,.95,1.8,0);[-1,1].forEach(q=>[-1.3,1.3].forEach(zz=>skFen(R,q*w/2,y,bz+zz,.9,1.7,1)))}
  [-1,1].forEach(q=>skFen(R,q*w/2,2.4,bz,.9,1.7,1));
  /* Erker über dem Eingang mit Fensterband auf drei Seiten und Kupferhaube */
  {const eg=grp(0,E+.25,fz,g);box(3.6,5.8,1.3,K,0,2.9,.65,eg,true);box(3.9,.35,1.5,0x9a968e,0,-.05,.65,eg);
    [1.5,4.6].forEach(y=>{box(3.1,1.8,.08,0xe6dcc6,0,y,1.31,eg);box(2.8,1.6,.1,HFF.glas,0,y,1.32,eg);box(.08,1.6,.12,0xe6dcc6,0,y,1.33,eg);[-1,1].forEach(s=>{box(.08,1.6,.8,HFF.glas,s*1.81,y,.65,eg)})});
    box(3.9,.25,1.6,HFF.kupferD,0,5.9,.65,eg);const p=grp(0,6.0,.65,eg);p.scale.set(2.6,1.2,1.1);const m=mesh(SK_PYR,HFF.kupfer,0,.5,0,1,1,1,p);m.rotation.y=.785;
    [-1.3,1.3].forEach(x=>R.i('box',x,E-.1,fz+.6,.3,.5,1.1,0x9a968e));hfMoeweSitzt(eg,.4,6.95,.65,1.2)}
  /* Wetterfahne mit Schiff auf dem First: dreht sich im Wind */
  {const wf=grp(0,H+3.3,bz,g);cyl(.04,1.6,0x22262a,0,.8,0,wf);sph(.12,0xc8a040,0,1.62,0,wf);const vg=grp(0,1.35,0,wf);box(.9,.16,.04,0xc8a040,.35,0,0,vg);cyl(.015,.5,0xc8a040,.35,.3,0,vg);const se=cone(.2,.45,0xc8a040,.35,.33,0,vg);se.scale.z=.12;box(.5,.04,.03,0xc8a040,-.4,0,0,vg);cone(.1,.2,0xc8a040,-.7,0,0,vg).rotation.z=1.5708;
    bewegt(vg,t=>{vg.rotation.y=Math.sin(t*.15)*1.2+Math.sin(t*.7)*.1})}
  /* Halle: Parkett, Teppich, Lampen */
  box(w-.8,.1,d-.5,0x6a4a32,0,.1,bz,g);box(3.6,.04,2.4,0x8a2a2a,.8,.17,-7.2,g);[-1.6,2.6].forEach(x=>{cyl(.02,.9,0x22262a,x,E-.5,-7,g);cone(.36,.3,0xd8c8a0,x,E-1,-7,g);foLeucht(g,gSph,0xfff2c0,x,E-1.14,-7,.12)});
  /* Seekarten an der Rückwand: Meer blau, Küste grün, Route rot gepunktet; Wanduhr */
  [-3.9,1.4,4.2].forEach((x,k)=>{const y=2.6,z=bz-d/2+.42;R.i('box',x,y,z,2.2,1.6,.06,0x5a3a22);R.i('box',x,y,z+.01,2,1.4,.07,0xeae2c8);R.i('box',x+.25,y,z+.02,1.3,1.0,.07,0x8ec0d8);R.i('box',x-.62,y+.05,z+.03,.6,1.15,.07,0xb8c890);R.i('box',x+.45,y+.25,z+.03,.3,.22,.07,0xb8c890);
    for(let i=0;i<5;i++)R.i('box',x-.3+i*.18,y-.3+i*.12+(k%2)*.05,z+.04,.07,.07,.07,HFF.rot)});skUhr(g,-1.25,3.1,bz-d/2+.48,.45);
  /* Schreibtisch mit grüner Lampe, Papieren, Telefon; Sekretär schreibt */
  {tischL(g,-3.6,-8.3,2.2,1,0x5a3220,0);R.i('box',-3.9,1.03,-8.2,.6,.02,.45,0xf6f6f2);R.i('box',-3.2,1.03,-8.1,.5,.02,.4,0xf2ead2);cyl(.03,.4,0xc8a040,-2.8,1.2,-8.5,g);cone(.22,.18,0x2f7a4a,-2.8,1.42,-8.5,g);box(.3,.12,.22,0x1a1a1e,-4.4,1.07,-8.5,g);
    box(.55,.06,.55,0x4a2a1a,-3.6,.62,-9.2,g);box(.55,.7,.06,0x4a2a1a,-3.6,1,-9.45,g);const m=hfMensch(-3.6,-9.15,0,31,{sitzt:1,y:.67,s:1.3,j:0x2a2a3a,hr:0x5a3a22},g);armSchwung(m,'ar',1.1,.12,4,0);m.al.rotation.x=-1.1;R.kasten(-3.6,-8.7,2.3,1.9,0)}
  /* Globus: Erdachse um 23,4 Grad geneigt, dreht sich */
  {const x=-4.3,z=-6.1;cyl(.42,.1,0x4a2a1a,x,.2,z,g);cyl(.06,.9,0x4a2a1a,x,.7,z,g);const gl=grp(x,1.85,z,g);gl.rotation.z=.41;const rg=new THREE.Mesh(new THREE.TorusGeometry(.84,.035,5,24),mat(0xc8a040));gl.add(rg);cyl(.025,1.9,0xc8a040,0,0,0,gl);
    const sp=grp(0,0,0,gl);sph(.76,0x3a7ac0,0,0,0,sp);[[.5,.3,.4],[.2,.55,-.4],[-.55,.1,.4],[-.3,-.4,-.5],[.6,-.3,-.2],[0,-.7,.2],[-.2,.35,.65]].forEach((p,i)=>{const l=Math.hypot(p[0],p[1],p[2]);sph(.3,i%3?0x7aa85a:0xc8b070,p[0]/l*.6,p[1]/l*.6,p[2]/l*.6,sp)});
    bewegt(sp,t=>{sp.rotation.y=t*.35});R.k(x,z,.9)}
  /* Kartentisch mit Seekarte und Route; Kapitänin zeigt, Reeder hört zu */
  {tischL(g,1.2,-7.4,2.6,1.4,0x6a4a32,0);R.i('box',1.2,1.03,-7.4,2.2,.02,1.2,0xeae2c8);R.i('box',1.5,1.04,-7.4,1.4,.02,.95,0x8ec0d8);R.i('box',.4,1.05,-7.4,.5,.02,1.1,0xb8c890);R.i('box',1.5,1.06,-7.4,1.5,.02,.05,HFF.rot,.45);
    deStab(g,[1.9,1.05,-7.0],[2.2,1.3,-7.1],.015,0x8a8e92);deStab(g,[1.9,1.05,-7.0],[2.3,1.05,-6.8],.015,0x8a8e92);R.kasten(1.2,-7.4,2.7,1.5,0);
    const k=hfR(R,-.85,-7.1,1.5708,32,{s:1.3,j:0x1f3a68,h:0x1f3a68,muetze:0xf6f6f2,rock:true});armSchwung(k,'ar',1.5,.25,.9,0);
    const r=hfR(R,3.1,-8,-1.5708-.3,33,{s:1.3,j:0x4a4a52,h:0x3a3a44,hr:0xd8d8d0});r.al.rotation.x=-.9;r.ar.rotation.x=-.9;bewegt(r.kopf,t=>{r.kopf.rotation.x=.08+Math.max(0,Math.sin(t*1.3))*.12})}
  /* Vitrine mit Schiffsmodell (Frachter mit Brücke, Schornstein, Masten) */
  {const x=4.5,z=-5.9;box(1.6,.9,.9,0x4a2a1a,x,.45,z,g,true);glas(1.5,1.1,.8,x,1.47,z,g);box(1.64,.08,.94,0x4a2a1a,x,2.06,z,g);[-.7,.7].forEach(q=>box(.06,1.1,.06,0x4a2a1a,x+q,1.47,z+.4,g));
    const sm=grp(x,1.08,z,g);[-.35,.35].forEach(q=>box(.06,.1,.06,0xc8a040,q,0,0,sm));const s=grp(0,.06,0,sm);hfRumpf(s,1.3,.26,.18,0x22262a,HFF.rot);box(.25,.16,.22,HFF.weiss,-.4,.27,0,s);cyl(.05,.18,HFF.gelb,-.48,.42,0,s);[-.05,.3].forEach(q=>cyl(.012,.35,0xd8d8d0,q,.35,0,s));[.0,.18,.36].forEach(q=>box(.12,.04,.18,0x2a5a8a,q-.12,.2,0,s));R.kasten(x,z,1.7,1,0)}
  /* Aktenregal mit Ordnern */
  {box(.5,2.6,3.6,0x5a3a22,5.4,1.3,-8.2,g,true);for(let r=0;r<4;r++)for(let i=0;i<9;i++)R.i('box',5.1,.45+r*.62,-9.7+i*.35,.08,.5,.28,[0x2a4a8a,0x8a2a2a,0x2a6a3a,0xc8a040][(i+r)%4]);R.kasten(5.4,-8.2,.6,3.7,0)}
  /* Bote mit Aktentasche kommt und geht */
  {const m=hfLaeufer(R,[[3.2,9.6],[3,-3.4],[1,-4],[1.2,9.2]],.9,0,34,{s:1.3,j:0x3a3a44,h:0x2a2a32});const b=grp(0,-.95,0,m.ar);box(.14,.4,.55,0x5a3a22,0,-.15,0,b)}
  /* Bank mit Zeitungsleserin, Fahrradständer, Laternen, Kübel, Bäume, Möwe */
  {const q=R.P(-8.2,.6);hfBank(q[0],q[1],1.5708);const m=hfMensch(-8.2,.85,1.5708,35,{sitzt:1,y:.67,gast:1,s:1.3,rock:true},g);m.ar.rotation.x=-1.25;m.al.rotation.x=-1.25;const z=grp(0,1.75,.55,m.g);box(.8,.6,.02,0xfaf8f0,0,0,0,z);box(.02,.6,.03,0xc8c4b8,0,0,0,z);bewegt(z,t=>{z.rotation.y=Math.sin(t*.5)*.08})}
  {const q=grp(8.4,0,-1.6,g);q.rotation.y=.3;box(2.4,.08,.08,0x22262a,0,.7,0,q);[-1.2,1.2].forEach(x=>cyl(.04,.7,0x22262a,x,.35,0,q));euFahrrad(-.6,.5,Math.PI/2,HFB[1],q);euFahrrad(.6,.5,Math.PI/2,HFB[0],q);R.kasten(8.4,-1.6,2.6,1.6,.3)}
  /* Litfaßsäule mit bunten Plakaten ohne Schrift; Matrose und Maklerin unterhalten sich */
  {const x=-6,z=6;cyl(.75,3,0x6a7a6a,x,1.5,z,g,true);for(let i=0;i<6;i++){const a=i/6*6.283;const b=box(.7,1.1,.06,[0xe8605a,0xf2c02a,0x4a90c8,0x2f8a4a,0xf6f2ea,0xb06ae0][i],x+Math.cos(a)*.77,1.7,z+Math.sin(a)*.77,g);b.rotation.y=-a+1.5708}
    cyl(.85,.2,0x4a5a4a,x,3.1,z,g);cone(.7,.5,0x4a5a4a,x,3.45,z,g);sph(.12,0xc8a040,x,3.8,z,g);R.k(x,z,.85)}
  {const a=hfR(R,6.2,5.6,-2.4,36,{s:1.3,matrose:1,j:0x1f3a68});armSchwung(a,'ar',1.3,.4,1.6,0);const b=hfR(R,5.2,4.6,.75,37,{s:1.3,j:0x6a3a5a,rock:true});const m=grp(0,-.95,0,b.al);box(.1,.35,.45,0x2a2a2e,0,-.1,0,m);bewegt(b.kopf,t=>{b.kopf.rotation.y=Math.sin(t*.9)*.25})}
  [[-4.6,1],[4.6,1]].forEach(p=>{const q=R.P(p[0],p[1]);hfLaterne(q[0],q[1])});[[-4,4],[5,4.2]].forEach(p=>{const q=R.P(p[0],p[1]);kuebel(q[0],q[1])});[[-10.4,-5.6,1],[10.2,-6.2,0]].forEach(p=>{const q=R.P(p[0],p[1]);baum(q[0],q[1],p[2],.85)});
  {const c=R.P(0,-6);hfMoewe(c[0],c[1],7,15,5,-.3)}
  skRand(R,12.2,32,(x,z)=>!skIn([[-6.4,-10.6,6.4,-4.2],[-9.6,-.2,-6.8,1.4],[7,-2.6,9.8,-.6],[-7,5,-5,7]],x,z,.8),3);skZaehl(R,'Kontor')}

/* Schute mit eigenem Antrieb (zeigt nach +x): Säcke unter Persenning und lose, offener Steuerstand mit Rad, Positionslichter (Backbord rot links, Steuerbord grün rechts), Topplicht; Schiffer und Matrosin mit Bootshaken */
function skSchute(par){const g=grp(0,0,0,par),H=.8;hfRumpf(g,7,2.3,H,0x2e3e36,HFF.rot);box(3.2,.3,1.9,0x5a4a32,.6,H+.15,0,g);
  for(let i=0;i<10;i++){const x=-.6+(i%4)*.75,z=(Math.floor(i/4)-1)*.62;sph(.42,i%3?SKF.jute:SKF.juteD,x,H+.5+(i>7?.3:0),z,g,1.2,.55,.7)}box(1.6,.06,1.9,0x3a5a4a,1.6,H+.42,0,g);
  [[-1.85,.7],[-1.85,-.7],[-3.0,.7],[-3.0,-.7]].forEach(p=>cyl(.05,1.6,0xf2f0ea,p[0],H+.8,p[1],g));box(1.5,.1,1.7,0x2f6a4a,-2.4,H+1.65,0,g);box(.06,.7,1.5,HFF.glas,-1.85,H+1.05,0,g);
  const rad=new THREE.Mesh(new THREE.TorusGeometry(.25,.03,4,10),mat(HFF.holzD));rad.position.set(-2.1,H+1,0);rad.rotation.y=1.5708;g.add(rad);
  foLeucht(g,gBox,0xff2a2a,-1.85,H+1.55,-.82,.12,.16,.12);foLeucht(g,gBox,0x2ad84a,-1.85,H+1.55,.82,.12,.16,.12);cyl(.04,1.1,0xd8d8d0,-2.4,H+2.25,0,g);foLeucht(g,gSph,0xfffff0,-2.4,H+2.85,0,.1);
  for(let i=0;i<5;i++)[-1,1].forEach(s=>{const c=cyl(.16,.3,0x1a1a1e,-2.6+i*1.3,H*.6,s*1.2,g);c.rotation.x=1.5708});
  const m=hfMensch(-2.5,0,Math.PI/2,41,{y:H+.06,s:1.3,muetze:0x1f3a68,j:0x1f3a68},g);m.ar.rotation.x=-1.1;m.al.rotation.x=-1.1;
  const b=hfMensch(2.3,.5,Math.PI/2,42,{y:H+.06,s:1.3,j:HFF.orange,h:0x2a2a3a,rock:true},g);const hk=grp(0,-.85,.25,b.ar);const st=cyl(.03,2.6,HFF.holz,0,.4,.5,hk);st.rotation.x=1.1;b.ar.rotation.x=-.9;
  return g}
/* Fleet frei machen an der eigenen Brücke: die dicke Fleet-Kapsel nahe der Brücke wird durch dünne Linien an beiden Kaikanten ersetzt (mit Lücke für die Brücke); das Wasser sperrt dann die Engine */
function skFleetFrei(C,ax,az,w){const neu=[],O=w/2+.1;sperrLinien.forEach(l=>{const mx=(l.x1+l.x2)/2,mz=(l.z1+l.z2)/2;if(!(l.r>w/2-.3&&l.r<w/2+.5&&Math.hypot(mx-C[0],mz-C[1])<10.5)){neu.push(l);return}
  const dx=l.x2-l.x1,dz=l.z2-l.z1,L=Math.hypot(dx,dz)||1,n=Math.max(1,Math.ceil(L/.3));[-1,1].forEach(sg=>{const nx=-dz/L*sg*O,nz=dx/L*sg*O;let a=null;
    for(let i=0;i<=n;i++){const u0=i/n,um=(i+.5)/n,px=l.x1+nx+dx*um,pz=l.z1+nz+dz*um,frei=i<n&&Math.abs((px-C[0])*az-(pz-C[1])*ax)>2.75;
      if(frei&&a===null)a=u0;if((!frei||i===n)&&a!==null){if(u0>a)neu.push({x1:l.x1+nx+dx*a,z1:l.z1+nz+dz*a,x2:l.x1+nx+dx*u0,z2:l.z1+nz+dz*u0,r:.2});a=null}}})});
  sperrLinien.length=0;neu.forEach(l=>sperrLinien.push(l));window.__skFleet=neu.length}
/* ---------- Fleet mit Klappbrücke: stählerne Klappbrücke über das Fleet (begehbar, meist unten); kommt die Schute mit Säcken, senken sich die Schranken, die zwei Klappen öffnen sich langsam und schließen wieder.
   Dazu Brückenwärterhaus, Laternen, Treppe zum Wasser mit Jolle, Fleetgeländer, Leute warten und schauen ---------- */
function ortFleet(){const R=rahmen('Fleet mit Klappbrücke'),g=R.g,FL=WL[3],F=FL.s,HW=FL.w/2;
  /* Brückenmitte = Fleetpunkt nahe der Ortsmitte; Brücke quer zum Fleet (lokal +z = Südufer) */
  let bi=1,bd=1e9;F.forEach((p,i)=>{const d=Math.hypot(p[0]-R.x,p[1]-R.z);if(d<bd&&i>0&&i<F.length-1){bd=d;bi=i}});
  const nrm=i=>{const a=F[Math.max(0,i-1)],c=F[Math.min(F.length-1,i+1)],l=Math.hypot(c[0]-a[0],c[1]-a[1])||1;let tx=(c[0]-a[0])/l,tz=(c[1]-a[1])/l,nx=-tz,nz=tx;if(nz<0){nx=-nx;nz=-nz}return[tx,tz,nx,nz]};
  const C=F[bi],N0=nrm(bi),nx=N0[2],nz=N0[3],th=Math.atan2(nx,nz),cl=[C[0]-R.x,C[1]-R.z],cs=Math.cos(th),sn=Math.sin(th);
  const BP=(bx,bz)=>[cl[0]+bx*cs+bz*sn,cl[1]-bx*sn+bz*cs];
  /* Boden am Südufer: Platte und Kopfsteinpflaster, nur an Land */
  R.sch(2.6,7.2,5.6,0xb8b0a2,.04);
  for(let z=-12;z<=12.6;z+=.6)for(let x=-12.6;x<=12.6;x+=1){const xx=x+(Math.round(z/.6)%2?.5:0);if(xx*xx+z*z>12.4*12.4)continue;const q=R.P(xx,z);if(imSee(q[0],q[1],.9))continue;R.i('box',xx,.065,z,.92,.05,.5,[0xa8a298,0xbcb6ac,0x9a948a,0xc4bcae][Math.abs(Math.round(xx*3+z*7))%4])}
  /* Klappbrücke */
  const bg=grp(cl[0],0,cl[1],g);bg.rotation.y=th;const DK=0x56606a,GR=HFF.gruenD,PIV=HW+.05;
  [-1,1].forEach(s=>{box(5.6,.3,1.5,SKF.granit,0,.2,s*(PIV+.75),bg,true);for(let i=0;i<4;i++)box(5.5,.02,.1,0x6c6964,0,.36,s*(PIV+.2+i*.36),bg);const r=box(5.6,.3,.9,SKF.granit,0,.12,s*(PIV+1.85),bg);r.rotation.x=s*.38;
    [-1,1].forEach(q=>{box(.9,1.2,.9,HFF.ziegel,q*3.1,.6,s*(PIV+.45),bg,true);box(1.05,.16,1.05,SKF.granit,q*3.1,1.28,s*(PIV+.45),bg);cyl(.07,2.2,0x22262a,q*3.1,2.45,s*(PIV+.45),bg);box(.34,.44,.34,0x22262a,q*3.1,3.75,s*(PIV+.45),bg);foLeucht(bg,gBox,0xfff2c0,q*3.1,3.73,s*(PIV+.45),.26,.32,.26);cone(.3,.3,0x22262a,q*3.1,4.1,s*(PIV+.45),bg);
      const p=R.P(...BP(q*3.1,s*(PIV+.45)));kreis(p[0],p[1],.62)});
    for(let i=0;i<2;i++)[-1,1].forEach(q=>box(.07,1,.07,GR,q*2.6,.85,s*(PIV+.4+i*.9),bg));[-1,1].forEach(q=>{box(.08,.08,1.5,GR,q*2.6,1.35,s*(PIV+.75),bg);box(.05,.05,1.5,GR,q*2.6,.9,s*(PIV+.75),bg)})});
  /* zwei Klappen aus Stahl mit Fachwerk-Geländer und Zahnbogen am Drehpunkt; rot-weiße Kante an der Spitze */
  const KL=[-1,1].map(s=>{const f=grp(0,.2,s*PIV,bg);f.userData.keep=1;const L=PIV;box(5.4,.25,L,DK,0,.025,-s*L/2,f,true);for(let i=0;i<4;i++)box(5.3,.03,.08,0x3e464e,0,.16,-s*(.5+i*.9),f);
    for(let i=0;i<5;i++)box(.5,.04,.12,i%2?HFF.weiss:HFF.rot,-2.2+i*1.1,.17,-s*(L-.08),f);
    [-1,1].forEach(q=>{const x=q*2.6;for(let i=0;i<4;i++)box(.07,1,.07,GR,x,.65,-s*(.15+i*(L-.3)/3),f);box(.09,.09,L,GR,x,1.15,-s*L/2,f);box(.05,.05,L,GR,x,.6,-s*L/2,f);
      for(let i=0;i<3;i++){const z0=-s*(.15+i*(L-.3)/3),z1=-s*(.15+(i+1)*(L-.3)/3);deStab(f,[x,.6,z0],[x,1.15,z1],.03,GR)}
      const zb=new THREE.Mesh(new THREE.TorusGeometry(.9,.1,4,10,Math.PI/2),mat(0x3e464e));zb.rotation.y=1.5708;zb.rotation.x=s>0?0:Math.PI/2;zb.position.set(q*2.95,0,0);f.add(zb)});
    return f});
  /* Schranken an beiden Enden (senken sich, bevor die Klappen aufgehen) */
  const SR=[-1,1].map(s=>{const x=s*2.95,z=s*(PIV+1.25);cyl(.1,1.1,0xf2f0ea,x,.55,z,bg);box(.3,.3,.3,HFF.rot,x,1.15,z,bg);const a=grp(x,1.15,z,bg);a.userData.keep=1;for(let i=0;i<6;i++)box(.86,.1,.1,i%2?HFF.weiss:HFF.rot,-s*(.5+i*.86),0,0,a);a.rotation.z=s*1.5708;return{a,s}});
  /* Geländer und Kaikanten als Hindernis; Fleet-Kapsel an der Brücke ersetzen */
  [-1,1].forEach(q=>{const a=BP(q*2.6,-(PIV+2.2)),b=BP(q*2.6,PIV+2.2);R.linie(a[0],a[1],b[0],b[1],.15)});skFleetFrei(C,nx,nz,FL.w);BRUECKEN.push([C[0],C[1],9]);
  /* Brückenwärterhaus: Backsteinsockel, Glasaufbau, Pult; Wärterin steuert */
  {const h=grp(8.8,0,-3.2,g);h.rotation.y=-.5;box(2.6,1.1,2.6,HFF.ziegel,0,.55,0,h,true);[[-1.22,-1.22],[1.22,-1.22],[-1.22,1.22],[1.22,1.22]].forEach(p=>box(.16,1.8,.16,GR,p[0],2,p[1],h));glas(2.4,1.6,2.4,0,1.95,0,h);
    box(2.7,.12,2.7,GR,0,1.16,0,h);box(2.8,.14,2.8,GR,0,2.9,0,h);{const p=mesh(SK_PYR,HFF.kupfer,0,3.55,0,2.1,1.1,2.1,h);p.rotation.y=.785}box(.9,1.7,.08,GR,.4,1.95,1.27,h);
    box(1.4,.3,.5,0x3a3e44,0,1.32,-.85,h);foLeucht(h,gBox,0xff3a3a,-.4,1.5,-.85,.1,.06,.1);foLeucht(h,gBox,0x3ad84a,-.1,1.5,-.85,.1,.06,.1);
    const m=hfMensch(0,-.1,Math.PI,43,{y:.2,s:1.3,j:HFF.marine,muetze:HFF.marine,rock:true},h);armSchwung(m,'ar',1.2,.2,1.1,0);m.al.rotation.x=-.9;R.kasten(8.8,-3.2,2.8,2.8,-.5)}
  /* Treppe zum Wasser: Kaimauer mit Öffnung, Stufen hinunter, Handlauf; Jolle liegt daneben */
  {const ti=bi+4,tN=nrm(ti),tp=F[ti],ex=tp[0]+tN[2]*HW-R.x,ez=tp[1]+tN[3]*HW-R.z,tt=Math.atan2(tN[2],tN[3]),q=grp(ex,0,ez,g);q.rotation.y=tt;
    [-1,1].forEach(s=>{box(1.5,.6,.5,SKF.granit,s*2.05,.3,.25,q,true);box(.3,.6,1.9,SKF.granit,s*1.35,.3,-.95,q,true)});for(let k=0;k<5;k++){const ht=.52-.09*k;box(2.4,ht,.38,0x9a968e,0,ht/2,-.19-.38*k,q,true)}
    for(let i=0;i<4;i++)cyl(.04,1,0x22262a,1.35,.9-i*.1,-.1-i*.5,q);deStab(q,[1.35,1.4,0],[1.35,.9,-1.7],.04,0x22262a);
    const jg=grp(2.9,0,-1.05,q);const jo=grp(0,0,0,jg);hfRumpf(jo,3,1.1,.42,0xf2f0ea,HFF.marine);box(.3,.06,1,HFF.holz,-.2,.36,0,jo);box(.3,.06,1,HFF.holz,.6,.36,0,jo);[-1,1].forEach(s=>{const r=cyl(.03,1.6,HFF.holz,-.2,.45,s*.4,jo);r.rotation.z=1.4});
    bewegt(jg,t=>{jg.position.y=Math.sin(t*1.2)*.04;jg.rotation.z=Math.sin(t*.9)*.03;jg.rotation.x=Math.sin(t*.7)*.025});deStab(q,[2,.6,.2],[1.6,.4,-.6],.02,0xd8c898);
    const kq=[ex+Math.sin(tt)*-.7,ez+Math.cos(tt)*-.7];R.kasten(kq[0],kq[1],5.4,2.8,tt)}
  /* Fleetgeländer an beiden Ufern im Ort (Lücke an Brücke und Treppe) */
  {const tpk=bi+4;for(let i=2;i<F.length-2;i++){const p=F[i];if(Math.hypot(p[0]-R.x,p[1]-R.z)>14.5)continue;const N=nrm(i);[-1,1].forEach(sd=>{const x=p[0]+N[2]*sd*(HW+.35)-R.x,z=p[1]+N[3]*sd*(HW+.35)-R.z;if(x*x+z*z>12.4*12.4)return;
      if(Math.abs((p[0]-C[0])*nz-(p[1]-C[1])*nx)<3.6)return;if(sd>0&&Math.abs(i-tpk)<2)return;R.i('cyl',x,.55,z,.05,1.1,.05,0x22262a);if(i%2===0)R.i('sph',x,1.12,z,.08,.08,.08,0x22262a);R.i('box',x,1.02,z,2.0,.06,.06,0x22262a,Math.atan2(-N[1],N[0]));R.i('box',x,.6,z,2.0,.04,.04,0x22262a,Math.atan2(-N[1],N[0]))})}}
  /* Schute fährt im Fleet hin und her, dreht an den Enden; die Brücke öffnet sich nur, wenn niemand in der Nähe ist */
  {const P=F.filter(p=>p[0]<-21.5&&p[0]>-56.5).slice().sort((a,b)=>b[0]-a[0]),Y=skPoly(P);let sB=0,b2=1e9;for(let u=0;u<=Y.L;u+=.25){const p=Y.at(u),d=Math.hypot(p[0]-C[0],p[1]-C[1]);if(d<b2){b2=d;sB=u}}
    const sperre=hfBrueckenSperre([-1,1].map(s=>{const a=R.P(...BP(-2.6,s*(PIV+1.25))),b=R.P(...BP(2.6,s*(PIV+1.25)));return[a[0],a[1],b[0],b[1]]}));
    const boot=skSchute(scene);boot.userData.fahrt=1;boot.rotation.order='YXZ';const st={s:0,dir:1,mo:0,w:16,wt:0,a:0,b:0,lt:null};
    const winkel=(u,dir)=>{const p=Y.at(u);return Math.atan2(-p[3],p[2])+(dir<0?Math.PI:0)};
    const zeig=t=>{const p=Y.at(st.s);let ry=winkel(st.s,st.dir);if(st.mo===2){const f=Math.min(1,st.wt/7);ry+=Math.PI*f*f*(3-2*f)}boot.position.set(p[0],Math.sin(t*1.3)*.05,p[1]);boot.rotation.y=ry;boot.rotation.x=Math.sin(t*.9)*.02;boot.rotation.z=Math.sin(t*.7)*.015;
      KL.forEach((f,i)=>{f.rotation.x=(i?1:-1)*st.a*1.2+Math.sin(t*.7)*.002});SR.forEach(r=>{r.a.rotation.z=r.s*1.5708*(1-st.b)+Math.sin(t*.5)*.002})};
    const fn=t=>{if(st.lt===null)st.lt=t;const dt=Math.max(0,Math.min(.1,t-st.lt));st.lt=t;
      const d=(sB-st.s)*st.dir,nah=st.mo===1&&d>-7&&d<13.5,sp=typeof spieler==='object'&&spieler&&Math.hypot(spieler.position.x-C[0],spieler.position.z-C[1])<7,wunsch=nah&&(st.a>.02||!sp&&!hfBesuchDa(C[0],C[1],7));
      st.b=Math.max(0,Math.min(1,st.b+(wunsch||st.a>.001?1:-1)*dt*.6));st.a=Math.max(0,Math.min(1,st.a+(wunsch&&st.b>.98?1:-1)*dt*.17));
      if(st.mo===0){st.w-=dt;if(st.w<=0)st.mo=1}else if(st.mo===1){if(!(d>6.8&&d<13&&st.a<.97)){st.s+=st.dir*1.25*dt;if(st.s>=Y.L||st.s<=0){st.s=Math.max(0,Math.min(Y.L,st.s));st.mo=2;st.wt=0}}}
      else{st.wt+=dt;if(st.wt>=7){st.dir=-st.dir;st.mo=0;st.w=16}}sperre(st.a>.02);zeig(t)};bewegt(boot,fn);zeig(0);window.__skBruecke={st,fn,C,sB,L:Y.L}}
  /* Leute: Opa auf der Bank, Kind winkt der Schute, Fotografin, zwei warten an der Brücke; Säcke für die Schute, Sackkarre */
  {const q=R.P(-8.4,6.2),r=Math.atan2(-nx,-nz);hfBank(q[0],q[1],r);const m=hfMensch(-8.4,6.2,r,44,{sitzt:1,y:.67,s:1.3,hr:0xd8d8d0,j:0x5a6a7a},g);armSchwung(m,'al',1.4,.2,1,0)}
  {const k=hfR(R,-5.8,.6,Math.atan2(-nx,-nz),45,{s:1,ruck:HFB[0]});armSchwung(k,'ar',2.8,.45,4.2,0);
    const f=hfR(R,8.4,1.9,-2.3,46,{gast:1,rock:true});const c=grp(0,1.95,.5,f.g);box(.36,.24,.2,0x22262a,0,0,0,c);cyl(.08,.14,0x22262a,0,0,.14,c).rotation.x=1.5708;f.ar.rotation.x=-1.5;f.al.rotation.x=-1.5;
    const w1=hfR(R,5.5,.9,-2.5,47,{gast:1,ruck:HFB[1]});bewegt(w1.kopf,t=>{w1.kopf.rotation.y=Math.sin(t*.6)*.4});const w2=hfR(R,-3.6,3.6,-2.7,48,{s:1.3,gast:1});armSchwung(w2,'ar',1.4,.2,1,1)}
  skStapel(R,-5.6,6.6,.3,3,0x2a6a3a);skStapel(R,-4.2,8.4,-.2,2,0);skKarre(g,-6.8,8.6,.9,1);R.k(-6.8,8.6,.6);
  [[-11.4,3.8],[-4.6,3.4],[7,.2]].forEach(p=>{const q=R.P(p[0],p[1]);hfLaterne(q[0],q[1])});hfMoeweSitzt(g,-4.6+.7,4.25,3.4,1);
  {const q=R.P(11.2,3.2);baum(q[0],q[1],0,.85)}{const c=R.P(-2,-8);hfMoewe(c[0],c[1],8,11,1,.38)}
  skRand(R,12.3,30,(x,z)=>!skIn([[6.8,-5,10.8,-1.4],[-8,5.4,-3,9.6]],x,z,.8),0);skZaehl(R,'Fleet')}

/* ---------- Zollamt: kleines Backsteinhaus mit Uhrtürmchen, offene Schalterhalle (Zöllner stempelt), Zöllnerin prüft eine Kiste mit der Lupe, Spürhund schnüffelt, Kofferband mit Koffern, Paletten ---------- */
function ortZollamt(){const R=rahmen('Zollamt'),g=R.g,Z=SKF.zoll,w=9.6,d=5,bx=-.4,bz=-6.8,E=4,H=7;
  R.sch(0,0,11.6,0xbcb4a6,.04);for(let z=-4;z<=11.4;z+=.6)for(let x=-11.4;x<=11.4;x+=.6){if(x*x+z*z>11.3*11.3)continue;R.i('box',x,.065,z,.56,.05,.56,[0xa8a298,0xbcb6ac,0x9a948a][Math.abs(Math.round(x/.6)+Math.round(z/.6))%3])}
  /* Haus: oben geschlossen, unten offene Schalterhalle; Giebeldach aus Kupfer */
  box(w,H-E,d,HFF.ziegel,bx,E+(H-E)/2,bz,g,true);box(w,E,.4,HFF.ziegel,bx,E/2,bz-d/2+.2,g,true);[-1,1].forEach(s=>box(.4,E,d,HFF.ziegel,bx+s*(w/2-.2),E/2,bz,g,true));box(w+.1,.45,.46,HFF.ziegelD,bx,E-.15,bz+d/2-.2,g);
  box(w+.2,.2,d+.2,HFF.ziegelD,bx,H,bz,g);deDach(g,bx,H+.1,bz,w,d,2.4,HFF.kupfer,HFF.ziegel);box(w-.8,.1,d-.4,0x8a7a66,bx,.1,bz,g);
  for(let i=0;i<4;i++){skFen(R,bx-3.3+i*2.2,E+1.5,bz+d/2,.9,1.4,0);skFen(R,bx-3.3+i*2.2,E+1.5,bz-d/2,.9,1.4,0)}[-1,1].forEach(s=>{skFen(R,bx+s*w/2,E+1.5,bz,.9,1.4,1);skFen(R,bx+s*w/2,2.2,bz+1.2,.9,1.4,1)});
  R.kasten(bx,bz-d/2+.2,w,.5,0);[-1,1].forEach(s=>R.kasten(bx+s*(w/2-.2),bz,.5,d,0));
  /* Türmchen mit Uhr und spitzem Kupferhelm */
  {const x=-5.4,z=-4.6;box(1.9,10.4,1.9,HFF.ziegelH,x,5.2,z,g,true);box(2.1,.9,2.1,SKF.granit,x,.45,z,g);[4,7.2,9.9].forEach(y=>box(2.02,.18,2.02,HFF.ziegelD,x,y,z,g));skFen(R,x,5.6,z+.95,.6,1.1,0);skFen(R,x-.95,5.6,z,.6,1.1,1);skFen(R,x-.95,2.4,z,.6,1.1,1);
    skUhr(g,x,8.55,z+1.0,.6);{const p=mesh(SK_PYR,HFF.kupfer,x,12.1,z,1.55,3.4,1.55,g);p.rotation.y=.785}cyl(.04,.9,0x22262a,x,14.1,z,g);sph(.14,HFF.gelb,x,14.6,z,g);R.kasten(x,z,2.1,2.1,0)}
  /* Schalter: Tresen mit Glaswand; Zöllner stempelt, Reisender reicht den Pass; Akten im Regal */
  {box(6.4,1.1,.7,0x6a4a32,.4,.55,-6.6,g,true);box(6.5,.08,.8,0x4a2a1a,.4,1.14,-6.6,g);for(let i=0;i<5;i++)box(.08,1.5,.08,0x4a2a1a,-2.8+i*1.6,1.9,-6.6,g);box(6.5,.1,.1,0x4a2a1a,.4,2.65,-6.6,g);glas(6.4,1.4,.04,.4,1.9,-6.6,g);
    for(let r=0;r<3;r++)for(let i=0;i<12;i++)R.i('box',-2.6+i*.4,.8+r*.8,-8.88,.3,.5,.24,[0x2a4a8a,0x8a2a2a,0xc8a040,0x2a6a3a][(i+r)%4]);box(5,.06,.3,HFF.holz,0,1.1,-8.88,g);box(5,.06,.3,HFF.holz,0,1.9,-8.88,g);box(5,.06,.3,HFF.holz,0,2.7,-8.88,g);
    const z=hfMensch(.6,-7.5,0,51,{s:1.3,j:Z,h:0x2a2a32,muetze:Z},g);const sp=grp(0,-.85,.25,z.ar);cyl(.08,.18,0x4a2a1a,0,0,0,sp);bewegt(z.ar,t=>{z.ar.rotation.x=-1.1-Math.max(0,Math.sin(t*2.2))*.55});
    const r=hfR(R,.8,-5.5,Math.PI,52,{gast:1,koffer:2});r.al.rotation.x=-1.3;const pa=grp(0,-.85,.25,r.al);box(.25,.04,.35,0x8a2a2a,0,0,0,pa);R.kasten(.4,-6.6,6.5,.8,0);
    {const q=grp(-3.6,0,-8.3,g);box(2.2,.08,.5,HFF.holz,0,.62,0,q);[-.9,.9].forEach(x=>box(.08,.62,.45,0x22262a,x,.31,0,q));const m=hfMensch(-.4,0,0,53,{sitzt:1,y:.67,gast:1,s:1.3,rock:true},q);armSchwung(m,'ar',1.2,.15,1,0);R.kasten(-3.6,-8.3,2.3,.7,0)}}
  /* Prüftisch: offene Kiste, Zöllnerin mit Lupe */
  {tischL(g,-6.2,-1.4,2.4,1.2,0x8a8e92,0);box(1,.5,.7,0xc49a64,-6.4,1.26,-1.4,g);box(1.02,.08,.72,0x8a8e92,-6.4,1.26,-1.4,g);for(let i=0;i<6;i++)sph(.14,[0xe8a030,0xf2f0ea,0x2a6a3a][i%3],-6.75+(i%3)*.32,1.5,-1.6+Math.floor(i/3)*.36,g);const dl=box(1,.06,.7,0xb88a54,-5.3,1.32,-1.4,g);dl.rotation.z=.9;
    const m=hfR(R,-6.2,-2.6,0,54,{s:1.3,j:Z,h:0x2a2a32,muetze:Z,rock:true});const lg=grp(0,-.85,.35,m.al);cyl(.03,.3,0x22262a,0,-.1,0,lg);const lr=new THREE.Mesh(new THREE.TorusGeometry(.16,.03,5,12),mat(0x22262a));lr.position.y=.15;lr.rotation.x=1.5708;lg.add(lr);cyl(.15,.02,0xcfeaf5,0,.15,0,lg);
    armSchwung(m,'al',1.3,.2,.9,0);bewegt(m.kopf,t=>{m.kopf.rotation.x=.3+Math.sin(t*.9)*.08});R.kasten(-6.2,-1.4,2.5,1.3,0);R.i('box',-7.4,.3,-3.1,1,.6,.7,0xc49a64);R.k(-7.4,-3.1,.6)}
  /* Spürhund schnüffelt am Koffer, Hundeführer mit Leine */
  {const d0=grp(-3.6,0,1,g);const h=svVier(d0,{f:0x6a4a2a,b:0xc8a070,h:.55,bl:.6,bh:.28,bw:.22,lr:.06,huf:0x2a1a10,nl:.22,nr:.14,na:.5,hr:.21,hl:1.5,ht:.15,sc:0x2a1a10,ohr:[1,'spitz'],sl:.5,grasen:1.4});leben(h);R.k(-3.5,1,.6);
    box(.8,.3,.55,EU_KOFFER[0],-2.5,.15,1.1,g);box(.3,.05,.06,0x2a2a2e,-2.5,.32,1.1,g);R.k(-2.5,1.1,.5);
    const m=hfR(R,-4.8,2.4,.9,55,{s:1.3,j:Z,h:0x2a2a32,muetze:Z});m.al.rotation.x=-.7;deStab(g,[-4.5,1.6,2.3],[-3.1,.75,1.05],.02,0x8a2a2a)}
  /* Kofferband: Koffer fahren im Kreis, Reisende warten */
  {const cx=5.2,cz=1;const a=cyl(1,.6,0x6a6e72,cx,.3,cz,g,true);a.scale.set(2.9,.6,1.5);const b=cyl(1,.5,0xa8acb0,cx,.62,cz,g);b.scale.set(1.8,.12,.5);
    for(let i=0;i<30;i++){const t=i/30*6.283,x=cx+Math.cos(t)*2.35,z=cz+Math.sin(t)*.98;R.i('box',x,.62,z,.55,.06,.62,i%2?0x2a2e32:0x3a3e44,Math.atan2(-Math.cos(t)*.98,-Math.sin(t)*2.35))}
    const kg=grp(0,0,0,g),KO=[];for(let i=0;i<6;i++){const k=grp(0,0,0,kg);box(.75,.3,.5,EU_KOFFER[i],0,.15,0,k);box(.3,.05,.06,0x2a2a2e,0,.32,0,k);KO.push(k)}
    bewegt(kg,t=>{KO.forEach((k,i)=>{const u=t*.35+i*1.047;k.position.set(cx+Math.cos(u)*2.35,.66,cz+Math.sin(u)*.98);k.rotation.y=-u})});R.kasten(cx,cz,5.8,2.9,0);
    const r1=hfR(R,8.6,2.9,-2.3,56,{gast:1,ruck:HFB[4]});armSchwung(r1,'ar',1.2,.3,1.4,0);const r2=hfR(R,4.4,3.1,Math.PI,57,{gast:1,s:1});bewegt(r2.kopf,t=>{r2.kopf.rotation.y=Math.sin(t*.8)*.5})}
  /* Wartebank draußen mit Reisenden und Gepäck */
  {const q=R.P(-6.6,5.6);hfBank(q[0],q[1],Math.PI*.85);const a=hfMensch(-7.1,5.75,Math.PI*.85,58,{sitzt:1,y:.67,gast:1,s:1.3,hr:0xd8d8d0},g);armSchwung(a,'al',1.2,.2,.9,0);hfMensch(-6.1,5.35,Math.PI*.85,59,{sitzt:1,y:.67,gast:1,s:1,ruck:HFB[6]},g);
    R.i('box',-5,.3,6.3,.3,.6,.45,EU_KOFFER[3]);R.i('box',-4.7,.25,6.9,.5,.5,.32,EU_KOFFER[1],.4);R.k(-4.9,6.6,.6)}
  /* Paletten mit Kisten und Kartons */
  [[-8.4,-3.6,0],[-9,-1.2,.3]].forEach((p,j)=>{R.i('box',p[0],.08,p[1],1.3,.16,1.1,0xb89466,p[2]);for(let i=0;i<6;i++)R.i('box',p[0]-.3+(i%2)*.6,.42+Math.floor(i/2)*.5,p[1],.56,.48,1,j?0xd8c8a0:0xc49a64,p[2]);R.kasten(p[0],p[1],1.4,1.2,p[2])});
  [[-3.4,5.6],[3.6,6.2]].forEach(p=>{const q=R.P(p[0],p[1]);hfLaterne(q[0],q[1])});[[-9.6,-6.4,0],[9.4,-5.6,1]].forEach(p=>{const q=R.P(p[0],p[1]);baum(q[0],q[1],p[2],.85)});
  hfMoeweSitzt(g,-5.4,10.5,-3.6,1.4);{const c=R.P(0,-3);hfMoewe(c[0],c[1],6,13,2,.32)}
  skRand(R,11.3,30,(x,z)=>!skIn([[-6.4,-9.4,4.4,-4.2],[2.2,-.6,8.2,2.6],[-9.8,-4.4,-7.6,-.4],[-8.4,4.6,-4.2,7.4]],x,z,.8),1);skZaehl(R,'Zoll')}

/* ---------- Zwischen den Orten der Speicherstadt: Lindengruppen, Sitzecken, Kaffeesack-Lager, Gewürzkarren, Blumenrondelle, alter Drehkran (gegen kahle Wiesen) ---------- */
function skZwischen(){let ns=16122027;const nr=()=>{ns=(ns*16807)%2147483647;return(ns-1)/2147483646};const L=[];
  const lin=(x,z,r)=>sperrLinien.some(q=>{const vx=q.x2-q.x1,vz=q.z2-q.z1,l=vx*vx+vz*vz||1;let t=((x-q.x1)*vx+(z-q.z1)*vz)/l;t=t<0?0:t>1?1:t;return Math.hypot(x-q.x1-vx*t,z-q.z1-vz*t)<r+q.r});
  const frei=(x,z,r)=>gebAn(x,z)==='SP'&&z<GRENZE.z1-7&&x>GRENZE.x0+6&&wegAbstand(x,z)>r+1.4&&!imSee(x,z,r+3)&&EXTRAZONEN.every(e=>Math.hypot(e.x-x,e.z-z)>e.r+r+2)&&!vorOrt(x,z,1)&&L.every(p=>Math.hypot(p[0]-x,p[1]-z)>p[2]+r+3)&&!colliders.some(c=>Math.hypot(c.x-x,c.z-z)<c.r+r)&&!sperrKaesten.some(k=>Math.hypot(k.x-x,k.z-z)<Math.hypot(k.hb,k.ht)+r)&&!lin(x,z,r);
  const setze=(r,n,fn)=>{let k=0,t=0;while(k<n&&t++<1500){const x=-206+nr()*188,z=72+nr()*124;if(!frei(x,z,r))continue;L.push([x,z,r]);fn(x,z,zumWeg(x,z),k);k++}};
  const PP=(x,z,ry)=>{const c=Math.cos(ry),s=Math.sin(ry);return(a,b)=>[x+a*c+b*s,z-a*s+b*c]};
  /* alter Drehkran aus Stahl auf Backsteinsockel, Ausleger schwenkt langsam */
  setze(5,1,(x,z,ry)=>{const g=grp(x,0,z);g.rotation.y=ry;box(3,.9,3,HFF.ziegel,0,.45,0,g,true);box(3.2,.14,3.2,SKF.granit,0,.97,0,g);cyl(.3,5,0x3a4a52,0,3.5,0,g,true);const k=grp(0,6,0,g);box(1.6,1.4,1.4,0x3a4a52,-.4,.5,0,k);deDach(k,-.4,1.2,0,1.6,1.4,.5,0x2a3238,0x3a4a52);
    deStab(k,[.4,.3,0],[5,2.6,0],.12,0x3a4a52);deStab(k,[.4,1.2,0],[5,2.6,0],.06,0x3a4a52);deStab(k,[5,2.6,0],[5,.2,0],.02,0x22262a);box(.4,.3,.3,HFF.gelb,5,.1,0,k);hfMoeweSitzt(k,4.6,2.7,0,0);bewegt(k,t=>{k.rotation.y=Math.sin(t*.12)*.5});kreis(x,z,1.9);
    for(let i=0;i<10;i++){const a=i/10*6.283;hfGras(x+Math.cos(a)*2.6,z+Math.sin(a)*2.6,.9)}});
  /* Lindengruppen mit Büschen und Blumen */
  setze(5,10,(x,z,ry,k)=>{for(let i=0;i<3;i++){const a=i*2.1+k,q=2.4+(i%2)*.8;baum(x+Math.cos(a)*q,z+Math.sin(a)*q,(i+k)%3===2?1:0,.82+((i+k)%3)*.12)}for(let i=0;i<4;i++){const a=i*1.57+.8+k;hfBusch(x+Math.cos(a)*4.2,z+Math.sin(a)*4.2,.75)}for(let i=0;i<6;i++){const a=i*1.05+k*.3;blumeI(x+Math.cos(a)*1.2,z+Math.sin(a)*1.2,i)}});
  /* Sitzecken: zwei Bänke über Eck, Laterne mit Möwe, Leute, Kübel */
  setze(4,4,(x,z,ry,k)=>{const P=PP(x,z,ry);scheibe(x,z,3.4,0xc4beb2,.09);[[-1.5,.4,ry+1.2],[1.2,-1.2,ry-.3]].forEach((p,i)=>{const q=P(p[0],p[1]);hfBank(q[0],q[1],p[2]);const m=hfMensch(q[0],q[1],p[2],60+k*2+i,{sitzt:1,y:.67,gast:1,s:i?1.3:1},scene);if(i)armSchwung(m,'ar',1.6,.3,1.5,k)});
    const l=P(1.8,1.8);hfLaterne(l[0],l[1]);hfMoeweSitzt(scene,l[0]-.7,4.25,l[1],ry);const kb=P(-2,-2);kuebel(kb[0],kb[1])});
  /* Kaffeesack-Lager im Freien: Paletten, Sackkarre, Arbeiterin macht Pause auf einem Sack */
  setze(3.6,3,(x,z,ry,k)=>{const P=PP(x,z,ry),g=grp(x,0,z);g.rotation.y=ry;[[-1,-.6],[.9,-.8]].forEach((p,i)=>{const q=P(p[0],p[1]);skPalWelt(q[0],q[1],ry+i*.3,3-i)});const c=P(1,1.2);skKarre(scene,c[0],c[1],ry+.5,1);kreis(c[0],c[1],.6);
    sph(.45,SKF.jute,-1.4,.3,1.4,g,1.3,.6,.8);const m=hfMensch(-1.4,1.4,Math.PI*.2,66+k,{sitzt:1,y:.55,s:1.3,j:0x6a5a48,st:'cap'},g);armSchwung(m,'ar',2.1,.2,1.2,k);kreis(x-0,z,1.2)});
  /* Gewürzkarren mit Sonnenschirm, Händler */
  setze(3.4,2,(x,z,ry,k)=>{const g=grp(x,0,z);g.rotation.y=ry;box(2.2,.12,1.2,HFF.holz,0,.9,0,g,true);[-1,1].forEach(s=>{const r=cyl(.45,.08,HFF.holzD,s*.4,.45,.65,g);r.rotation.x=1.5708;const r2=cyl(.45,.08,HFF.holzD,s*.4,.45,-.65,g);r2.rotation.x=1.5708});
    [0xc8342a,0xe8b020,0x2a2420,0x9a5a2a,0x8aa04a,0xd8902a].forEach((c,i)=>{const px=-.7+(i%3)*.7,pz=-.3+Math.floor(i/3)*.6;cyl(.26,.3,SKF.jute,px,1.11,pz,g);sph(.24,c,px,1.27,pz,g,1,.45,1)});
    cyl(.04,2.4,0xd8d8d0,.9,1.9,.4,g);const sc=grp(.9,3.1,.4,g);cone(1.4,.6,[0xc8342a,0x2f8a4a][k%2],0,0,0,sc);cone(1.42,.2,0xf6f6f2,0,-.3,0,sc);bewegt(sc,t=>{sc.rotation.z=Math.sin(t*.8+k)*.03});
    const m=hfMensch(0,-1.2,0,70+k,{s:1.3,j:0x6a3a7a,schuerze:1},g);armSchwung(m,'ar',1.4,.3,1.3,k);sperrKasten(x,z,2.4,1.6,ry);const q=PP(x,z,ry)(0,-1.2);kreis(q[0],q[1],.6)});
  /* Blumenrondelle mit Kübel und Büschen */
  setze(3.2,5,(x,z,ry,k)=>{scheibe(x,z,2.6,0x7a5a3a,.1);for(let i=0;i<14;i++){const a=i/14*6.283;blumeI(x+Math.cos(a)*2,z+Math.sin(a)*2,(i+k)%6)}for(let i=0;i<6;i++){const a=i/6*6.283+k;blumeI(x+Math.cos(a)*1.1,z+Math.sin(a)*1.1,(i+k+2)%6)}hfBusch(x,z,.9);for(let i=0;i<8;i++){const a=i/8*6.283+.3;hfGras(x+Math.cos(a)*3,z+Math.sin(a)*3,.8)}});
  /* Möwen kreisen über der Speicherstadt */
  hfMoewe(-130,140,14,19,0,.22);hfMoewe(-80,170,12,17,2,-.25);
  window.__skZw=L.length}
/* Hilfsobjekt für Zwischenflächen: Palette mit Säcken in Weltkoordinaten (wie skStapel, ohne Ort) */
function skPalWelt(x,z,ry,lagen){const c=Math.cos(ry),s=Math.sin(ry),P=(a,b)=>[x+a*c+b*s,z-a*s+b*c];inst('box',x,.2,z,1.5,.08,1.2,0xb89466,ry);[-.5,0,.5].forEach(b=>{const q=P(0,b);inst('box',q[0],.08,q[1],1.5,.16,.16,0x8a6a44,ry)});
  for(let L=0;L<lagen;L++)for(let k=0;k<2;k++){const q=L%2?P((k-.5)*.72,0):P(0,(k-.5)*.56);inst('sph',q[0],.42+L*.36,q[1],L%2?.36:.66,.2,L%2?.58:.32,(L+k)%3===1?SKF.juteD:SKF.jute,ry)}sperrKasten(x,z,1.6,1.3,ry)}

/* Weg vom Nordende der Klappbrücke zum Querweg bei z 61 (beim Zusammenbau ergänzt, damit die Brücke nicht ins Leere führt) */
function skNordWeg(){const b=BRUECKEN.find(q=>Math.hypot(q[0]+39.46,q[1]-83.95)<2);if(!b)return;const pts=[[b[0],b[1]-5.2],[b[0]-.3,b[1]-12],[-40.2,61.8]];weg(pts,3);spl(pts,1.5).forEach(p=>{const k=Math.floor(p[0]/10)+'|'+Math.floor(p[1]/10);if(!RASTER.has(k))RASTER.set(k,[]);RASTER.get(k).push([p[0],p[1],3])})}
function etappeSP(){[ortKaffeespeicher,ortTeeGewuerz,ortKuehlhaus,ortKontorhaus,ortFleet,ortZollamt].forEach(f=>{try{f()}catch(e){console.error('Fehler in '+f.name+':',e)}});try{skNordWeg()}catch(e){console.error('Fehler in skNordWeg:',e)}try{skZwischen()}catch(e){console.error('Fehler in skZwischen:',e)}}
/* ---------- Teil we.js ---------- */
/* ==================== Gebiet Werft (6 Orte, Kürzel wf) ==================== */
/* Lokale Koordinaten je Ort: +z zeigt zum Stichweg (Eingang). Schiffe zeigen nach +x (Bug vorn; Backbord links = -z, Steuerbord rechts = +z). */
/* Gangways am Becken (Welt): {x,z,h}; an diesen Stellen bekommt die Kaikante eine Lücke */
const WF_GANG=[];
const WF_RING=new THREE.TorusGeometry(.55,.16,6,14),WF_TAU=new THREE.TorusGeometry(.5,.09,5,12);
/* Helling: Keil (unten 0,25, oben 1,4 hoch, 24 lang, 6 breit) */
const WF_HELL=(function(){const s=new THREE.Shape();s.moveTo(-12,0);s.lineTo(12,0);s.lineTo(12,1.4);s.lineTo(-12,.25);const e=new THREE.ExtrudeGeometry(s,{depth:6,bevelEnabled:false});e.translate(0,0,-3);return e})();
const WF_K=1.15/24;
let WF_BRZ=null,WF_KN=0;
/* Bronze mit Glanzlicht (Schiffsschrauben, Taucherhelm) */
function wfBronze(){return WF_BRZ||(WF_BRZ=new THREE.MeshPhongMaterial({color:0xc8963e,specular:0xffeab0,shininess:60}))}
function wfBM(geo,x,y,z,sx,sy,sz,par){const m=new THREE.Mesh(geo,wfBronze());m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.castShadow=true;par.add(m);return m}
/* Kai-Rahmen: Ufer bei v = 0 (v < 0 Wasser), u läuft am Ufer entlang; th = Drehung gegen den Ort, v0 = Lage des Ufers bei lx = 0 */
function wfKai(R,th,v0){const g=grp(0,0,v0,R.g);g.rotation.y=th;const c=Math.cos(th),s=Math.sin(th),Q=(u,v)=>[u*c+v*s,-u*s+v*c+v0];
  return {g,Q,th,
    k:(u,v,r)=>{const q=Q(u,v);R.k(q[0],q[1],r)},
    kasten:(u,v,w,d,rot)=>{const q=Q(u,v);R.kasten(q[0],q[1],w,d,(rot||0)+th)},
    linie:(a,b,c2,d,r)=>{const p=Q(a,b),q=Q(c2,d);R.linie(p[0],p[1],q[0],q[1],r)},
    i:(k,u,y,v,sx,sy,sz,col,ry)=>{const q=Q(u,v);R.i(k,q[0],y,q[1],sx,sy,sz,col,(ry||0)+th)},
    W:(u,v)=>{const q=Q(u,v);return R.P(q[0],q[1])}}}
/* Abstand eines Punkts zu einer Sperrlinie */
function wfAbL(l,x,z){const dx=l.x2-l.x1,dz=l.z2-l.z1,L2=dx*dx+dz*dz||1,t=Math.max(0,Math.min(1,((x-l.x1)*dx+(z-l.z1)*dz)/L2));return Math.hypot(l.x1+dx*t-x,l.z1+dz*t-z)}
/* kleiner Blumentuff (lokal im Ort) */
function wfBlume(R,x,z,k){R.i('sphT',x,.22,z,.42,.24,.42,0x4a9a44,k);const c=[0xe8605a,0xf2c02a,0xf6f6f2,0xb06ae0,0xf47ab0][k%5];for(let i=0;i<3;i++){const a=i*2.1+k;R.i('sph',x+Math.cos(a)*.22,.46,z+Math.sin(a)*.22,.12,.1,.12,c)}}
/* Rand eines Orts: Büsche, Gräser, Blumen im Kreis (nicht am Eingang, nicht auf Wasser oder Wegen; skip(x,z) lässt weitere Stellen frei) */
function wfRand(R,rad,n,skip){for(let i=0;i<n;i++){const a=i/n*6.283,x=Math.cos(a)*rad,z=Math.sin(a)*rad;if(z>2&&Math.abs(x)<3.6)continue;if(skip&&skip(x,z))continue;const q=R.P(x,z);if(imSee(q[0],q[1],1.4)||wegAbstand(q[0],q[1])<1.3)continue;if(i%3===0)hfBusch(q[0],q[1],.8);else if(i%3===1)hfGras(q[0],q[1],.9);else wfBlume(R,x,z,i)}}
/* Baum im Ort (lokal), nur an Land und nicht auf dem Weg */
function wfBaum(R,x,z,art,s){const q=R.P(x,z);if(imSee(q[0],q[1],2.2)||wegAbstand(q[0],q[1])<2.4)return;baum(q[0],q[1],art,s)}
/* Rettungsring (orange-weiß), stehend in der Ebene x-y */
function wfRing(par,x,y,z,ry,s){const g=grp(x,y,z,par);g.rotation.y=ry||0;s=s||1;const r=new THREE.Mesh(WF_RING,mat(0xf26a2a));r.scale.setScalar(s);g.add(r);for(let i=0;i<4;i++){const b=box(.2*s,.36*s,.4*s,0xf6f6f2,Math.cos(i*1.571+.785)*.55*s,Math.sin(i*1.571+.785)*.55*s,0,g);b.rotation.z=i*1.571+.785}return g}
/* aufgeschossenes Tau (liegt flach) */
function wfTau(par,x,y,z,s,col){const g=grp(x,y,z,par);for(let i=0;i<3;i++){const t=new THREE.Mesh(WF_TAU,mat(col||0xd8c898));t.rotation.x=1.57;t.scale.setScalar((s||1)*(1-i*.18));t.position.y=.08+i*.1;g.add(t)}return g}
/* Schweißfunken: bunte Funken springen von der Brennerspitze und blinken (sicher, nur Licht) */
function wfFunken(par,x,y,z,ph){const g=grp(x,y,z,par);g.userData.keep=1;const C=[0xfff6a0,0xffb040,0xff7a2a,0xffffff,0x8ad8ff,0xffe060,0xff9a50],F=C.map(c=>foLeucht(g,gBox,c,0,0,0,.07));
  const k1=foLeucht(g,gSph,0xcfeaff,0,0,0,.14),k2=foLeucht(g,gSph,0xffd060,0,0,0,.1);
  bewegt(g,t=>{F.forEach((f,i)=>{const a=i*.9+ph,u=((t*1.7+i/7+ph)%1+1)%1;f.position.set(Math.cos(a)*u*.9,.25*u-1.1*u*u,Math.sin(a)*u*.9);f.scale.setScalar(.09*(1-u)+.015)});const b=Math.sin(t*23+ph);k1.scale.setScalar(b>0?.16:.06);k2.scale.setScalar(b>0?.06:.14)});return g}
/* Schweißerin oder Schweißer: dunkles Schutzschild vor dem Gesicht, Brenner in der Hand (Arm bewegt sich leicht) */
function wfSchweisser(par,x,z,ry,i,ph,o){const m=hfMensch(x,z,ry,i,Object.assign({s:1.3,j:0x3a4a5a,h:0x2a3440},o||{}),par);box(.72,.62,.12,0x22262a,0,.05,.5,m.kopf);box(.42,.14,.04,0x3a6a8a,0,.12,.57,m.kopf);
  const b=grp(0,-.85,.12,m.ar);const r=cyl(.05,.5,0x4a4e52,0,0,.22,b);r.rotation.x=1.57;bewegt(m.ar,t=>{m.ar.rotation.x=-1.3+Math.sin(t*.8+ph)*.12});return m}
/* Malerin oder Maler (weißer Anzug) mit Farbrolle an der Stange; die Rolle fährt auf und ab */
function wfMaler(par,x,z,ry,i,col,ph,o,L){const m=hfMensch(x,z,ry,i,Object.assign({s:1.3,j:0xeeeeea,h:0xe2e2dc,muetze:0xeeeeea},o||{}),par);L=L||1.2;
  const r=grp(0,-.85,.1,m.ar);const st=cyl(.035,L,0x8a8e92,0,0,L/2,r);st.rotation.x=1.57;const w=cyl(.13,.55,col,0,0,L+.05,r);w.rotation.z=1.57;
  armSchwung(m,'ar',1.5,.42,1.6,ph);armSchwung(m,'al',1.35,.42,1.6,ph);return m}
/* Werftkran (Wippkran) auf einem Portal mit vier Beinen: drehbares Maschinenhaus, Führerhaus aus Glas mit Kranführerin, Fachwerk-Ausleger, Seil und Haken; Ausleger zeigt nach +x */
function wfKran(par,x,z,ry,f,i){const g=grp(x,0,z,par);g.rotation.y=ry||0;const H=5,F=f||0x2f6aa8;
  [[-2,-1.6],[2,-1.6],[-2,1.6],[2,1.6]].forEach(p=>{box(.36,H,.36,F,p[0],H/2+.3,p[1],g,true);box(.6,.3,.8,0x22262a,p[0],.15,p[1],g)});
  [-1.6,1.6].forEach(q=>box(4.4,.45,.4,F,0,H+.3,q,g));[-2,2].forEach(q=>box(.4,.45,3.6,F,q,H+.3,0,g));[-1,1].forEach(s=>{deStab(g,[-2,.5,s*1.6],[0,H,s*1.6],.07,F);deStab(g,[2,.5,s*1.6],[0,H,s*1.6],.07,F)});box(4,.16,3.2,0x4a4e52,0,H+.6,0,g);
  const d=grp(0,H+.68,0,g);cyl(1.1,.3,0x22262a,0,.15,0,d);box(2.4,1.9,2.2,HFF.gelb,-.7,1.25,0,d,true);box(1.4,.8,2.3,0x4a4e52,-2.3,.75,0,d);box(2.5,.14,2.3,0xd8d8d0,-.7,2.27,0,d);
  const c=grp(1.15,.3,.6,d);box(1.3,.1,1.2,HFF.gelb,0,0,0,c);box(1.4,.12,1.3,HFF.gelb,0,1.75,0,c);box(.1,1.7,1.2,HFF.gelb,-.6,.85,0,c);glas(.06,1.5,1.1,.62,.9,0,c);glas(1.1,1.5,.06,0,.9,.58,c);glas(1.1,1.5,.06,0,.9,-.58,c);
  box(.5,.4,.5,0x22262a,-.15,.2,0,c);hfMensch(-.1,0,Math.PI/2,i||7,{sitzt:1,y:.4,s:.72,helm:0xf6f6f2,j:0x2a5a8a},c);
  const A=[[.9,1.4,.5],[.9,1.4,-.5],[.9,2.3,0]],B=[[9.2,6.2,.12],[9.2,6.2,-.12],[9.2,6.5,0]];A.forEach((p,k)=>deStab(d,p,B[k],.08,HFF.gelb));
  for(let k=1;k<7;k++){const t=k/7,q=A.map((p,j)=>[p[0]+(B[j][0]-p[0])*t,p[1]+(B[j][1]-p[1])*t,p[2]+(B[j][2]-p[2])*t]);deStab(d,q[0],q[1],.035,HFF.gelb);deStab(d,q[0],q[2],.035,HFF.gelb);deStab(d,q[1],q[2],.035,HFF.gelb)}
  deStab(d,[-.7,3.4,0],[9.2,6.5,0],.03,0x22262a);cyl(.08,1.2,HFF.gelb,-.7,2.9,0,d);
  const hk=grp(9.2,6.2,0,d),seil=cyl(.03,1,0x22262a,0,-.5,0,hk),blk=grp(0,-3,0,hk);box(.5,.5,.32,HFF.gelb,0,0,0,blk);const ha=new THREE.Mesh(new THREE.TorusGeometry(.2,.06,5,8,Math.PI*1.4),mat(0x22262a));ha.position.y=-.45;blk.add(ha);
  return {g,d,seil,blk}}
/* Kran dreht sich langsam hin und her, Haken hebt und senkt sich */
function wfKranBewegen(K,ry0,amp,v,L0,LA,ph){K.d.userData.fahrt=1;bewegt(K.d,t=>{K.d.rotation.y=ry0+Math.sin(t*v+ph)*amp});bewegt(K.blk,t=>{const L=L0+Math.sin(t*v*1.7+ph)*LA;K.blk.position.y=-L;K.seil.scale.y=L;K.seil.position.y=-L/2})}
/* Rumpfscheibe (zeigt nach +x, Bug als Keil): Länge L, Breite B, Höhe H, unten bei y0 */
function wfRumpf(par,L,B,H,f,y0){const g=grp(0,y0||0,0,par),k=L*.22;box(L-k,H,B,f,-k/2,H/2,0,g,true);const s=new THREE.Shape();s.moveTo(0,-B/2);s.lineTo(k,0);s.lineTo(0,B/2);const geo=new THREE.ExtrudeGeometry(s,{depth:H,bevelEnabled:false});geo.rotateX(-Math.PI/2);mesh(geo,f,L/2-k,0,0,1,1,1,g,true);return g}
/* Schiffsschraube aus Bronze: Nabe und n verdrehte Flügel, Achse entlang z (Flügel in der Ebene x-y); r = Halbmesser */
function wfSchraube(par,x,y,z,r,n){const g=grp(x,y,z,par);wfBM(gCyl,0,0,0,r*.2,r*.32,r*.2,g).rotation.x=1.57;wfBM(gSph,0,0,r*.17,r*.18,r*.18,r*.2,g);
  for(let i=0;i<n;i++){const p=grp(0,0,0,g);p.rotation.z=i/n*6.283;const b=wfBM(gSph,0,r*.56,0,r*.3,r*.46,r*.045,p);b.rotation.y=.55;b.rotation.z=.18}return g}
/* Patentanker (ohne Stock): Schaft, Kreuz mit zwei Flunken, Schäkel oben; steht in der Ebene x-y, Flunken zeigen nach oben; Höhe etwa 4 mal s */
function wfAnker(par,x,y,z,s,col){const g=grp(x,y,z,par);g.scale.setScalar(s);const C=col||0x2a2e32;box(.34,3,.3,C,0,2,0,g,true);box(1.7,.5,.62,C,0,.45,0,g,true);
  [-1,1].forEach(k=>{const f=grp(k*.7,.55,0,g);f.rotation.z=-k*.42;box(.5,1.5,.56,C,0,.75,0,f,true);const sp=cone(.3,.5,C,0,1.75,0,f);sp.scale.z=.9});
  const r=new THREE.Mesh(new THREE.TorusGeometry(.34,.09,6,12),mat(C));r.position.y=3.85;g.add(r);box(.62,.16,.4,C,0,3.5,0,g);return g}
/* Ankerkette am Boden entlang der Punkte pts (lokal im Ort): Glieder abwechselnd liegend und stehend (Instanzen) */
function wfKette(R,pts,y,col){let rest=0;for(let i=0;i<pts.length-1;i++){const a=pts[i],b=pts[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),ry=Math.atan2(-(b[1]-a[1]),b[0]-a[0]);let s=rest;while(s<L){const t=s/L,k=(WF_KN++)%2;R.i(k?'wfGlS':'wfGlF',a[0]+(b[0]-a[0])*t,y+(k?.32:.07),a[1]+(b[1]-a[1])*t,1,1,1,col||0x3a3e42,ry);s+=.62}rest=s-L}}
/* Zollstock (aufgeklappt, gelb mit Strichen) entlang -y der Gruppe par (für die Hand) */
function wfZollstock(par,x,y,z,n){const g=grp(x,y,z,par);for(let i=0;i<n;i++){box(.08,.29,.03,i%2?0xf2d02a:0xf6dc40,0,-.15-i*.3,0,g);box(.085,.02,.035,0x22262a,0,-.08-i*.3,0,g);box(.085,.02,.035,0x22262a,0,-.22-i*.3,0,g)}return g}
/* Luftblasen steigen an einer Stelle aus dem Wasser (Taucher darunter) */
function wfBlasen(par,x,z,ph){const g=grp(x,.06,z,par);g.userData.keep=1;const B=[];for(let i=0;i<6;i++)B.push(sph(1,0xe8f4f8,0,0,0,g));const r=cyl(.55,.02,0xd8eef4,0,.06,0,g);
  bewegt(g,t=>{B.forEach((b,i)=>{const f=((t*.8+i/6+ph)%1+1)%1,a=i*2.1+ph;b.position.set(Math.cos(a)*.3*f,.02+f*.14,Math.sin(a)*.3*f);b.scale.setScalar(.05+f*.13)});r.scale.set(1+Math.sin(t*2+ph)*.15,1,1+Math.sin(t*2+ph)*.15)});return g}

/* Schiff im Trockendock (zeigt nach +x): ganzer Rumpf sichtbar mit rotem Unterwasseranstrich, schwarzem Wasserpass, Bugwulst, Schraube und Ruder, Tiefgangsmarken, Brücke mit Positionslichtern, Schornstein */
function wfDockSchiff(par){const g=grp(0,0,0,par),L=9,B=3.2,k=L*.22,RT=0xa8342a,BL=0x1f3a68;
  wfRumpf(g,L,B,1.4,RT,0);wfRumpf(g,L,B,.3,0x1a1a1e,1.4);wfRumpf(g,L,B,1.2,BL,1.7);
  box(L-k+.02,.12,B+.04,HFF.weiss,-k/2,2.84,0,g);box(L-k,.08,B-.3,0x8a7a64,-k/2,2.94,0,g);
  /* noch nicht gestrichen: Rostflecken vorn; Tiefgangsmarken (Striche) an Bug und Heck, beide Seiten */
  [[.4,.5,.7],[1.4,.35,.9],[2,.75,.4],[-.4,.8,.5]].forEach(p=>[-1,1].forEach(s=>box(p[2],p[1]*.6,.03,HFF.rost,p[0],2.2+p[1]*.4,s*(B/2+.01),g)));
  [2.2,-4.2].forEach(x=>[-1,1].forEach(s=>{for(let i=0;i<6;i++)box(i%2?.18:.32,.05,.02,HFF.weiss,x,.25+i*.25,s*(B/2+.012),g)}));
  /* Bugwulst, Anker in der Klüse, Schraube und Ruder */
  sph(.4,RT,4.45,.45,0,g,1.3,.8,.8);[-1,1].forEach(s=>{box(.5,.6,.04,0x2a2e32,2.6,2.5,s*(B/2+.02),g);box(.3,.24,.05,0x1a1a1e,2.6,2.75,s*(B/2+.03),g)});
  {const c=cyl(.08,.3,0x6a6e72,-4.6,.7,0,g);c.rotation.z=1.57;const s=grp(-4.75,.7,0,g);wfBM(gCyl,0,0,0,.14,.32,.14,s).rotation.z=1.57;for(let i=0;i<4;i++){const p=grp(0,0,0,s);p.rotation.x=i*1.571+.4;const b=wfBM(gSph,0,.36,0,.17,.34,.05,p);b.rotation.y=.5}
    box(.5,1.3,.1,RT,-5.15,.95,0,g);box(.14,.6,.14,RT,-5.15,1.85,0,g);box(.66,.14,.14,RT,-4.82,2.1,0,g)}
  /* Lukendeckel, Reling */
  [-.5,1.4].forEach(x=>box(1.6,.36,B-.8,0x3e6658,x,3.16,0,g));[-1,1].forEach(s=>{box(L-k-1,.06,.06,HFF.weiss,-k/2-.4,3.5,s*(B/2-.08),g);for(let i=0;i<5;i++)box(.05,.52,.05,HFF.weiss,-2.2+i*1.1,3.24,s*(B/2-.08),g)});
  /* Aufbau mit Brücke: Fensterband, Brückennocken mit Positionslichtern (Backbord rot links, Steuerbord grün rechts), Rettungsboot */
  box(2.2,2.2,B-.4,HFF.weiss,-3.4,4.08,0,g,true);box(.06,.5,B-.6,HFF.glas,-2.28,4.7,0,g);[-1,1].forEach(s=>{for(let i=0;i<3;i++)box(.4,.4,.04,HFF.glas,-4.2+i*.6,3.6,s*(B/2-.18),g)});
  box(.8,.12,B+.8,HFF.weiss,-2.7,5.12,0,g);box(2.4,.12,B-.2,0xd8d8d0,-3.4,5.24,0,g);foLeucht(g,gBox,0xff2a2a,-2.7,5.32,-(B/2+.3),.22,.22,.22);foLeucht(g,gBox,0x2ad84a,-2.7,5.32,B/2+.3,.22,.22,.22);
  cyl(.42,1.4,0x22262a,-3.9,5.95,0,g);cyl(.44,.34,HFF.gelb,-3.9,6.1,0,g);cyl(.05,1.6,0xd8d8d0,-3,6.05,0,g);foLeucht(g,gSph,0xfffff0,-3,6.9,0,.1);
  sph(.4,HFF.orange,-3.6,4.3,-(B/2+.5),g,2.1,.75,1);[-4.3,-2.9].forEach(x=>box(.08,.7,.6,0xd8d8d0,x,4.55,-(B/2+.2),g));
  cyl(.06,2.2,0xd8d8d0,3,4,0,g);foLeucht(g,gSph,0xfffff0,3,5.15,0,.1);return g}

/* ---------- Trockendock mit Schiff: Becken aus Beton mit Stufen (kein Wasser), Schiff auf Pallen, Gerüst mit Malern, Hubbühne, Docktor zum Strom, Werftkran am Rand, Pumpenhaus ---------- */
function ortTrockendock(){const R=rahmen('Trockendock mit Schiff'),g=R.g,K=wfKai(R,-.05,-2.6),kg=K.g,HD=1.3,BE=0x9a968e,BH=0xb0aca4,BD=0x8a867e;
  /* Werftboden an Land: Betonfläche, darauf große Platten (nicht auf dem Weg) */
  R.sch(3.5,6.8,9,0xa8a296,.04);
  for(let u=-1.4;u<=14;u+=1.9)for(let v=1;v<=15.5;v+=1.9){const q=K.Q(u,v);if(Math.hypot(q[0]-3.5,q[1]-6.8)>8.2)continue;const w=K.W(u,v);if(wegAbstand(w[0],w[1])<1.4)continue;K.i('box',u,.09,v,1.82,.02,1.82,[0xb8b2a6,0xaca698,0xc0baae][(Math.round(u*3+v*7)%3+3)%3])}
  /* Dock: Wände aus Beton, innen drei Stufen (Altäre), Boden mit Rinnen, Docktor zum Strom */
  const Uc=-7.7,Vc=6.4,d=grp(Uc,0,Vc,kg);
  [-1,1].forEach(s=>{box(.7,HD,12.4,BE,s*4.95,HD/2,0,d,true);box(.74,.08,12.44,BH,s*4.95,HD+.04,0,d);
    [.95,.62,.3].forEach((h,k)=>{const b1=-5.2,b2=5.5-.45*k;box(.45,h,b2-b1,[BH,BE,BD][k],s*(4.6-.45*k-.225),h/2,(b1+b2)/2,d,true)})});
  box(9.2,HD,.7,BE,0,HD/2,5.85,d,true);box(9.2,.08,.74,BH,0,HD+.04,5.85,d);
  [.95,.62,.3].forEach((h,k)=>{const w=2*(4.6-.45*(k+1));box(w,h,.45,[BH,BE,BD][k],0,h/2,5.5-.45*k-.225,d,true)});
  box(6.5,.1,9.35,0x7e7a72,0,.05,-.525,d);[-1,1].forEach(s=>box(.22,.02,9.3,0x4a4e52,s*2.9,.11,-.525,d));for(let i=0;i<6;i++)box(6.4,.012,.06,0x6e6a62,0,.106,-4.6+i*1.6,d);
  /* Docktor (Stahl, mit Laufsteg, gelb-schwarzer Rand) */
  box(9.2,HD+.2,1,0x4a565e,0,(HD+.2)/2,-5.7,d,true);box(9.3,.08,1.1,0x6a7078,0,HD+.24,-5.7,d);for(let i=0;i<10;i++)box(.92,.12,.04,i%2?0x22262a:HFF.gelb,-4.14+i*.92,HD+.08,-5.18,d);for(let i=0;i<4;i++)box(.1,.9,.04,0x3a464e,-3.3+i*2.2,.6,-5.18,d);
  /* Geländer auf den Wänden und dem Tor */
  [-1,1].forEach(s=>{for(let b=-6;b<=6.05;b+=1.2)K.i('cyl',Uc+s*5.2,HD+.55,Vc+b,.05,1,.05,0xf2f0ea);box(.06,.06,12.3,0xf2f0ea,s*5.2,HD+1.05,0,d);box(.05,.05,12.3,0xf2f0ea,s*5.2,HD+.6,0,d)});
  for(let a=-4.8;a<=4.85;a+=1.2)K.i('cyl',Uc+a,HD+.55,Vc+6.1,.05,1,.05,0xf2f0ea);box(10.4,.06,.06,0xf2f0ea,0,HD+1.05,6.1,d);box(10.4,.05,.05,0xf2f0ea,0,HD+.6,6.1,d);
  [-6.15,-5.25].forEach(b=>{for(let a=-4.4;a<=4.45;a+=1.1)K.i('cyl',Uc+a,HD+.75,Vc+b,.04,.9,.04,HFF.gelb);box(9.2,.05,.05,HFF.gelb,0,HD+1.2,b,d)});
  hfMoeweSitzt(d,1.8,HD+1.23,-6.15,.4);
  /* Pallen (Holzblöcke) unter dem Kiel und an der Kimm */
  for(let b=-3.9;b<=4;b+=1.1){K.i('box',Uc,.45,Vc+b,.9,.7,.6,0x7a5a3a);K.i('box',Uc,.84,Vc+b,1,.08,.7,0x5e3c22);if(Math.abs(b-.3)<3)[-1,1].forEach(s=>K.i('box',Uc+s*1.1,.47,Vc+b,.5,.74,.5,0x7a5a3a))}
  {const s=grp(0,.88,.35,d);s.rotation.y=-Math.PI/2;wfDockSchiff(s)}
  /* Gerüst an der Schiffsseite mit zwei Böden, zwei Maler streichen den Rumpf blau */
  for(let b=-3;b<=3.05;b+=1.5)[-2.65,-1.85].forEach(a=>K.i('cyl',Uc+a,1.8,Vc+b,.06,3.4,.06,0x8a8e92));
  [1.3,2.5].forEach(y=>{box(.85,.06,6.2,HFF.holz,-2.25,y,0,d);box(.05,.05,6.2,0xd8d8d0,-2.68,y+.6,0,d);box(.05,.05,6.2,0xd8d8d0,-2.68,y+1.05,0,d)});deStab(d,[-2.68,.1,-3],[-2.68,2.5,0],.04,0x8a8e92);deStab(d,[-2.68,.1,3],[-2.68,2.5,0],.04,0x8a8e92);
  for(let i=0;i<7;i++)box(.5,.04,.04,0x8a8e92,-2.3,.4+i*.35,3.2,d);
  wfMaler(d,-2.25,-1.6,Math.PI/2,1,wfBlau(),0,{y:1.33});wfMaler(d,-2.25,1.4,Math.PI/2,6,wfBlau(),1.7,{y:2.53,j:0xf2f0ea,muetze:HFF.gelb});
  /* Malerin am Boden mit langer Stange streicht den roten Unterwasseranstrich */
  wfMaler(d,2.5,2.6,-Math.PI/2,9,0xa8342a,.8,{rock:true},1.5);
  /* Hubbühne auf der anderen Seite: Plattform fährt auf und ab, Maler darauf */
  {box(1.2,.4,1.6,HFF.orange,2.5,.35,-1.6,d,true);[-.5,.5].forEach(q=>[-.6,.6].forEach(w=>{const r=cyl(.16,.12,0x22262a,2.5+w*.8,.16,-1.6+q*1.2,d);r.rotation.z=1.57}));const m1=box(.36,1,.36,0x8a8e92,2.8,1,-1.6,d);
    const pl=grp(2.55,1,-1.6,d);pl.userData.fahrt=1;box(1,.1,1.3,0x4a4e52,0,0,0,pl);[-1,1].forEach(s=>box(.05,.05,1.3,HFF.gelb,.48,.9,0,pl).position.x=s*.48);box(1,.05,.05,HFF.gelb,0,.9,.63,pl);box(1,.05,.05,HFF.gelb,0,.9,-.63,pl);
    wfMaler(pl,0,0,-Math.PI/2,12,wfBlau(),2.4,{y:.05,j:0xf2f0ea});bewegt(pl,t=>{const y=1.35+(Math.sin(t*.18)*.5+.5)*1.1;pl.position.y=y;m1.scale.y=y-.4;m1.position.y=.55+(y-.4)/2})}
  /* Dockmeisterin auf dem Dockboden mit Tafel */
  {const m=hfMensch(2.5,-4.4,-.6,14,{s:1.3,helm:0xf6f6f2,weste:HFF.orange,j:0x1f3a68,rock:true},d);const t=grp(0,-.75,.3,m.al);box(.5,.36,.03,0xf2ead2,0,0,0,t);m.al.rotation.x=-1.2;bewegt(m.kopf,t2=>{m.kopf.rotation.y=Math.sin(t2*.5)*.5})}
  /* Hindernis: Dock in vier Kästen geteilt */
  [-1,1].forEach(a=>[-1,1].forEach(b=>K.kasten(Uc+a*2.65,Vc+b*3.1,5.4,6.3,0)));
  /* Werftkran auf Schienen am Dockrand, Ausleger über dem Schiff, am Haken eine Palette mit Farbeimern */
  [-1.2,2.8].forEach(u=>K.i('box',u,.13,5,.24,.08,9,0x4a4e52));
  {const KR=wfKran(kg,.8,4.5,0,0x2f6aa8,15);const p=grp(0,-.9,0,KR.blk);box(.9,.1,.7,HFF.holz,0,0,0,p);[-.25,.25].forEach(x=>[-.2,.2].forEach(z=>cyl(.15,.32,[0xa8342a,0x1f3a68][(x>0)+0],x,.21,z,p)));deStab(p,[0,.05,0],[0,.45,0],.02,0x22262a);
    wfKranBewegen(KR,Math.PI,.42,.13,2.6,.9,0);[[-1.2,2.9],[2.8,2.9],[-1.2,6.1],[2.8,6.1]].forEach(q=>K.k(q[0],q[1],.45))}
  /* Pumpenhaus aus Backstein (lenzt das Dock), Rohr zum Strom mit Wasserstrahl */
  {const h=hfHaus(kg,9.4,4.2,4,3.2,{stock:1,dach:HFF.kupfer});h.rotation.y=0;box(.8,4.6,.8,HFF.ziegel,10.6,2.3,3,kg,true);box(1,.3,1,HFF.ziegelD,10.6,4.65,3,kg);K.kasten(9.4,4.2,4.2,3.4,0);
    const r=cyl(.28,2.2,0x4a565e,8,.4,1.4,kg);r.rotation.x=1.57;const r2=cyl(.36,.14,0x3a464e,8,.4,.36,kg);r2.rotation.x=1.57;K.k(8,1.4,.5);K.k(8,.6,.4);
    const ws=grp(8,.38,.2,kg);ws.userData.keep=1;const D=[0,1,2,3,4].map(i=>sph(.12,0xcfeaf5,0,0,0,ws));bewegt(ws,t=>{D.forEach((q,i)=>{const f=((t*1.3+i/5)%1+1)%1;q.position.set(0,-f*f*.3,-f*.7);q.scale.setScalar(.1+f*.05)})})}
  /* Farblager: Palette mit Eimern, Rolle Abdeckfolie */
  {[[5,8.2],[6.4,8.2]].forEach((p,j)=>{K.i('box',p[0],.12,p[1],1.2,.14,1,HFF.holz);for(let i=0;i<4;i++)K.i('cyl',p[0]-.3+(i%2)*.6,.42,p[1]-.25+Math.floor(i/2)*.5,.2,.45,.2,[0xa8342a,0x1f3a68,0x22262a,0xf2f0ea][(i+j)%4])});K.kasten(5.7,8.2,2.8,1.2,0)}
  /* Besucher am Dockkopf schauen hinunter, ein Kind winkt */
  [[-9.6,13.4,Math.PI,2,{s:1,ruck:HFB[1]}],[-7.8,13.5,Math.PI+.1,3,{gast:1}],[-5.8,13.3,Math.PI-.15,4,{s:1}]].forEach((p,i)=>{const m=hfMensch(p[0],p[1],p[2],p[3],p[4],kg);K.k(p[0],p[1],.55);if(i!==1)armSchwung(m,i?'al':'ar',2.6,.4,4,i)});
  /* Bank mit altem Werftarbeiter, Laternen, Poller am Kai */
  {const q=R.P(7.4,11.6);hfBank(q[0],q[1],R.ry+Math.PI+.35);const m=hfMensch(7.4,11.6,Math.PI+.35,16,{sitzt:1,y:.67,s:1.3,hr:0xd8d8d0,j:0x3a4a5a},g);m.ar.rotation.x=-1.2}
  [[3.6,.2],[11.6,.6]].forEach(p=>{const q=R.P(p[0],p[1]);hfLaterne(q[0],q[1])});[2,6.4].forEach(u=>{const q=K.Q(u,.55);hfPoller(q[0],q[1],g);R.k(q[0],q[1],.45)});
  {const c=R.P(-7.6,5);hfMoewe(c[0],c[1],6,12,0,.3)}
  /* Rand: Bäume und Bewuchs */
  wfBaum(R,12.4,9.2,1,.9);wfBaum(R,-5.4,15,0,.9);wfBaum(R,6.6,15,3,.85);
  wfRand(R,15.8,44,(x,z)=>z<1||(x<-1.5&&z<12))}
/* Farbe für frisch gestrichenen Rumpf */
function wfBlau(){return 0x1f3a68}

/* ---------- Helling mit Neubau: schräge Helling, halb fertiges Schiff (hinten beplankt, vorn nur Spanten), Gerüst, Schweißfunken, Bockkran fährt mit einer Sektion am Haken ---------- */
function ortHelling(){const R=rahmen('Helling mit Neubau'),g=R.g,hh=x=>.25+(x+13)*WF_K;
  R.sch(0,0,14.7,0xaca69a,.04);for(let i=0;i<60;i++){const a=i*2.39996,q=2+Math.sqrt(i/60)*11.8,x=Math.cos(a)*q,z=Math.sin(a)*q;if(Math.abs(x)<3&&z>5||(z<0&&z>-8&&x>-13.5&&x<11.5))continue;R.i('box',x,.09,z,1.3,.02,.9,[0xb8b2a6,0x9e988c,0xc4beb2][i%3],a)}
  /* Helling: Betonkeil mit Gleitbahnen und Pallen */
  mesh(WF_HELL,0x9a968e,-1,0,-4,1,1,1,g,true);[-1,1].forEach(s=>{const b=box(24,.08,.5,HFF.holz,-1,hh(-1)+.04,-4+s*1.3,g);b.rotation.z=Math.atan(WF_K)});
  for(let x=-10;x<=8.1;x+=1.5){R.i('box',x,hh(x)+.35,-4,.8,.7,.7,0x7a5a3a);if(x<-1.5)[-1,1].forEach(s=>R.i('box',x,hh(x)+.35,-4+s*1.5,.6,.7,.6,0x7a5a3a))}
  [-9,-1,7].forEach(x=>R.kasten(x,-4,8,6.2,0));
  /* Neubau: hinten fertige Sektionen in roter Grundierung, vorn die Spanten (Rippen) mit Kiel, Stringern und Vorsteven */
  const sg=grp(-1,hh(-1)+.7,-4,g);sg.rotation.z=Math.atan(WF_K);const PR=0x9a4a3a,SP=0x9a5240;
  box(18,.3,.5,0x7a4a3a,0,.15,0,sg);
  {const sh=new THREE.Shape();[[-1.3,0],[1.3,0],[2,.5],[2.3,1.3],[2.3,3.4],[-2.3,3.4],[-2.3,1.3],[-2,.5]].forEach((p,i)=>i?sh.lineTo(p[0],p[1]):sh.moveTo(p[0],p[1]));const hg=new THREE.ExtrudeGeometry(sh,{depth:9,bevelEnabled:false});hg.rotateY(Math.PI/2);hg.translate(-9,0,0);mesh(hg,PR,0,0,0,1,1,1,sg,true)}
  {const st=cyl(2.3,2.1,PR,-9,2.35,0,sg,true);st.scale.x=.55;const s2=cyl(1.6,.9,PR,-9,.85,0,sg);s2.scale.x=.5;box(1.6,.1,4.5,0x8a8e92,-9.1,3.42,0,sg)}
  box(9,.1,4.4,0x7a7e82,-4.5,3.45,0,sg);box(9.05,.55,4.64,0x8a8e92,-4.5,3.1,0,sg);box(.08,3.3,4.5,0x8a5040,.04,1.7,0,sg);
  box(.3,1.2,.12,0x6a3a2e,-10.4,.75,0,sg);box(.9,.12,.12,0x6a3a2e,-10,.15,0,sg);{const pr=grp(-9.75,.75,0,sg);pr.rotation.y=Math.PI/2;wfSchraube(pr,0,0,0,.6,4)}
  [-1,1].forEach(s=>{for(let i=0;i<5;i++)box(.04,2.1,.02,0x6a3a2e,-8.2+i*1.8,2.35,s*2.31,sg);box(9,.04,.02,0x6a3a2e,-4.5,1.6,s*2.31,sg);box(9,.04,.02,0x6a3a2e,-4.5,2.4,s*2.31,sg);box(2.4,.7,.02,0x8a8e92,-6.4,2,s*2.31,sg);
    box(9.6,.05,.05,0xd8d8d0,-4.8,4.3,s*2.2,sg);for(let i=0;i<7;i++)box(.05,.8,.05,0xd8d8d0,-9.2+i*1.5,3.9,s*2.2,sg)});
  box(2.6,2,3.6,0x8a8e92,-6.8,4.5,0,sg,true);[-1,1].forEach(s=>{for(let i=0;i<3;i++)box(.5,.6,.03,0x22262a,-7.7+i*.9,4.9,s*1.81,sg)});box(.03,.6,2.4,0x22262a,-5.49,4.9,0,sg);
  const w=x=>2.3*(1-.8*Math.pow(x/9,2)),yb=x=>.3+Math.pow(x/9,3)*1.2;
  for(let x=.9;x<=8.2;x+=.9){const hw=w(x),b=yb(x);[-1,1].forEach(s=>box(.14,3.4-b,.16,SP,x,(3.4+b)/2,s*hw,sg));box(.14,.16,2*hw,SP,x,b,0,sg);if(Math.round(x/.9)%2===0)box(.14,.14,2*hw,SP,x,3.33,0,sg)}
  [1.2,2.4].forEach(y=>[-1,1].forEach(s=>deStab(sg,[0,y,s*2.3],[8.1,y+.1,s*w(8.1)],.06,SP)));deStab(sg,[9,.3,0],[9.8,3.6,0],.12,SP);deStab(sg,[8.1,yb(8.1),0],[9,.3,0],.1,SP);
  [-1,1].forEach(s=>{const p=box(3.6,1,.06,PR,1.8,.95,s*2.24,sg);p.rotation.y=s*.06});box(4,.12,4,PR,2,.42,0,sg);
  /* Gerüst an der Besucherseite, zwei Böden, Leiter */
  for(let x=-8;x<=7.05;x+=2.5)[-.85,-.15].forEach(z=>R.i('cyl',x,2.4,z,.06,4.8,.06,0x8a8e92));[1.9,3.6].forEach(y=>{R.i('box',-.5,y,-.5,15.2,.06,.8,HFF.holz);R.i('box',-.5,y+1,-.12,15.2,.05,.05,0xd8d8d0)});
  [[-8,-3],[-3,2],[2,7]].forEach(p=>deStab(g,[p[0],.1,-.12],[p[1],3.6,-.12],.04,0x8a8e92));for(let i=0;i<10;i++)R.i('box',-6.75,.35+i*.36,-.08,.5,.04,.04,0x8a8e92);
  R.kasten(-4.25,-.5,7.6,1,0);R.kasten(3.35,-.5,7.6,1,0);
  /* Schweißer auf dem Gerüst an den Spanten und auf dem Deck an der Sektionsnaht, mit bunten Funken */
  wfSchweisser(g,3,-.55,Math.PI,2,0,{y:1.93});wfFunken(g,3,3.4,-1.95,0);
  wfSchweisser(sg,-1.3,1,Math.PI/2,5,1.3,{y:3.5,helm:null});wfFunken(sg,-.12,4.1,1,2.1);
  /* Schweißgerät mit Kabel zum Gerüst */
  {const q=grp(4.6,0,.7,g);box(1,.8,.6,0x2f6aa8,0,.6,0,q,true);[-.35,.35].forEach(x=>{const r=cyl(.18,.1,0x22262a,x,.18,.32,q);r.rotation.x=1.57});box(.5,.3,.04,0x22262a,0,.75,.31,q);foLeucht(q,gBox,0x6ad84a,.2,.9,.32,.08,.08,.02);deStab(g,[4.4,.95,.7],[3.6,1.95,-.3],.03,0x22262a);R.kasten(4.6,.7,1.2,.8,0)}
  /* Bockkran über der Helling: fährt langsam auf Schienen, Laufkatze und Haken mit einer Sektion */
  [-9,1.6].forEach(z=>R.i('box',-.5,.08,z,22,.12,.3,0x4a4e52));
  {const bk=grp(0,0,0,g);bk.userData.fahrt=1;const RO=0xc8342a;
    [-9,1.6].forEach(z=>{[-1,1].forEach(s=>{deStab(bk,[s*1.8,.4,z],[s*.6,11,z],.24,RO);box(.9,.4,.7,0x22262a,s*1.8,.2,z,bk)});box(4.4,.4,.5,RO,0,.6,z,bk);deStab(bk,[-1.2,6,z],[1.2,6,z],.12,RO)});
    box(1.6,1.4,12.2,RO,0,11.7,-3.7,bk,true);box(1.7,.1,12.3,0xd8d8d0,0,12.45,-3.7,bk);
    const kb=grp(1.25,9.4,1,bk);box(1.2,.1,1.2,RO,0,0,0,kb);box(1.3,.12,1.3,RO,0,1.65,0,kb);glas(.06,1.5,1.1,.6,.85,0,kb);glas(1.1,1.5,.06,0,.85,.58,kb);glas(1.1,1.5,.06,0,.85,-.58,kb);box(.1,1.6,1.2,RO,-.6,.8,0,kb);hfMensch(0,0,-Math.PI/2,17,{sitzt:1,y:.55,s:1,helm:HFF.gelb},kb);
    const tr=grp(0,12.85,-4,bk);box(2,.8,1.8,HFF.gelb,0,0,0,tr);[-1,1].forEach(s=>{const r=cyl(.2,.2,0x22262a,s*.6,-.4,.9,tr);r.rotation.x=1.57});
    const s1=cyl(.03,1,0x22262a,-.3,-.9,0,tr),s2=cyl(.03,1,0x22262a,.3,-.9,0,tr),bl=grp(0,-4,0,tr);box(1,.5,.4,HFF.gelb,0,0,0,bl);
    const se=grp(0,-1.6,0,bl);box(2.6,1.3,2.2,0x8a8e92,0,0,0,se);box(2.62,.1,2.22,0x6a6e72,0,.65,0,se);for(let i=0;i<3;i++)box(.08,1.2,2.24,0x6a6e72,-.9+i*.9,0,0,se);[-1,1].forEach(s=>deStab(bl,[0,0,0],[s*1.2,-.95,0],.03,0x22262a));
    bewegt(bk,t=>{bk.position.x=1.2+Math.sin(t*.06)*4.2;tr.position.z=-4+Math.sin(t*.11)*1.5;const L=3+Math.sin(t*.17)*.9;bl.position.y=-.9-L;[s1,s2].forEach(s=>{s.scale.y=L+.5;s.position.y=-.65-L/2})})}
  /* Einweiserin mit Funkgerät schaut zum Kran und gibt Zeichen */
  {const m=hfR(R,-3.6,2.8,Math.PI,8,{helm:HFF.gelb,weste:HFF.orange,funk:1,rock:true});m.kopf.rotation.x=-.45;bewegt(m.ar,t=>{m.ar.rotation.x=-2.6-Math.sin(t*1.3)*.4})}
  /* Ingenieurin und Ingenieur am Tisch mit Bauplan */
  {tischL(g,7.2,6.4,2.4,1.3,0x9a6a3a,0);box(2.2,.02,1.1,0xe8eef4,7.2,1.03,6.4,g);for(let i=0;i<4;i++)box(1.6,.01,.03,0x2a5aa8,7.2,1.045,6+i*.25,g);box(.03,.01,.8,0x2a5aa8,6.6,1.045,6.4,g);R.kasten(7.2,6.4,2.5,1.4,0);
    const a=hfR(R,6.4,7.6,Math.PI,10,{helm:0xf6f6f2,j:0x2a4a6a,rock:true});armSchwung(a,'ar',1.3,.3,1.6,0);const b=hfR(R,8.2,7.5,Math.PI+.3,11,{helm:0xf6f6f2,j:0x5a5a62});b.al.rotation.x=-1}
  /* Besucher hinter dem Absperrgitter */
  {for(let x=-9.4;x<=-3.5;x+=1)R.i('cyl',x,.5,5,.06,1,.06,x%2?HFF.gelb:0x22262a);box(6,.08,.08,HFF.gelb,-6.45,1,5,g);R.linie(-9.5,5,-3.4,5,.2);
    const m=hfR(R,-7,6.1,Math.PI,12,{gast:1,fernglas:1});const k=hfR(R,-5.4,6,Math.PI-.2,13,{s:1,ruck:HFB[2]});armSchwung(k,'ar',2.5,.35,3.5,1)}
  /* Lager: Stahlplatten, Profile (Doppel-T), Gasflaschen (blau Sauerstoff, braun Acetylen) */
  for(let i=0;i<7;i++)R.i('box',-10.6,.2+i*.14,2.6,3,.12,1.8,i%2?0x7a7e82:0x8a8e92);[-11.6,-9.6].forEach(x=>R.i('box',x,.08,2.6,.2,.14,1.9,HFF.holz));R.kasten(-10.6,2.6,3.2,2,0);
  for(let i=0;i<5;i++){const z=7.6+i*.5;R.i('box',-9.4,.35,z,4,.06,.36,0x6a6e72);R.i('box',-9.4,.55,z,4,.38,.05,0x6a6e72);R.i('box',-9.4,.75,z,4,.06,.36,0x6a6e72)}R.kasten(-9.4,8.6,4.2,2.6,0);
  {for(let i=0;i<6;i++){R.i('cyl',10.4+(i%3)*.5,.75,.6+Math.floor(i/3)*.5,.2,1.5,.2,i<3?0x2a5ab8:0x7a3a2a);R.i('sph',10.4+(i%3)*.5,1.52,.6+Math.floor(i/3)*.5,.18,.15,.18,i<3?0x2a5ab8:0x7a3a2a)}R.i('box',10.9,.6,.4,1.6,.08,.08,0x4a4e52);R.i('box',10.9,1.2,.4,1.6,.08,.08,0x4a4e52);R.kasten(10.9,.85,1.8,1.3,0)}
  /* fertige Sektion auf Blöcken wartet hinter der Helling */
  {const q=grp(7.6,0,-11,g);box(2.6,1.4,2,PR,0,1.2,0,q,true);for(let i=0;i<3;i++)box(.1,1.4,2.04,0x6a3a2e,-.9+i*.9,1.2,0,q);[-1,1].forEach(s=>box(.5,.5,1.6,HFF.holz,s*.9,.25,0,q));R.kasten(7.6,-11,2.7,2.1,0)}
  {const c=R.P(-2,-4);hfMoewe(c[0],c[1],9,14,1,.28)}
  /* Rand: Bäume und Bewuchs */
  wfBaum(R,-12.6,6.4,3,.9);wfBaum(R,12.4,6.6,1,.9);wfBaum(R,-11,-10.2,3,.85);
  wfRand(R,14.2,44,(x,z)=>z<-8&&Math.abs(x)<12||Math.abs(z-1.6)<1&&Math.abs(x)<11.5||Math.abs(z+9)<1&&Math.abs(x)<11.5)}

/* ---------- Schiffsschrauben- und Ankerlager: große Bronzeschraube auf dem Wuchtstand (dreht sich langsam), liegende Schraube mit Kindern und Zollstock, Anker, Ankerkette, offene Halle mit Kettenzug ---------- */
function ortSchrauben(){const R=rahmen('Schiffsschrauben- und Ankerlager'),g=R.g;
  R.sch(0,0,11.6,0x9c9890,.04);for(let i=0;i<48;i++){const a=i*2.39996,q=2+Math.sqrt(i/48)*9.2,x=Math.cos(a)*q,z=Math.sin(a)*q;if(Math.abs(x)<3&&z>4||z<-6)continue;R.i('box',x,.09,z,1.1,.02,.8,[0xaaa69c,0x8e8a82,0xb6b2a8][i%3],a)}
  /* offene Halle hinten: Wellblechwände, Pultdach, Laufschiene mit Kettenzug */
  {const h=grp(0,0,-8.2,g),WB=0x7a8a94;box(12,4.3,.25,WB,0,2.15,-1.7,h,true);for(let i=0;i<24;i++)box(.06,4.3,.3,0x6a7a84,-5.75+i*.5,2.15,-1.7,h);[-1,1].forEach(s=>box(.25,4.3,3.2,WB,s*6,2.15,-.2,h,true));
    [-6,-2,2,6].forEach(x=>cyl(.14,4.3,0x4a565e,x,2.15,1.55,h,true));box(12.8,.16,4.4,0x5a6a74,0,4.38,-.1,h,true);box(12.9,.3,.12,0x4a565e,0,4.3,2.12,h);
    box(10.6,.24,.14,0x3a464e,0,3.75,0,h);[-5,5].forEach(x=>box(.14,.4,.14,0x3a464e,x,3.95,0,h));
    /* Regal an der Rückwand mit kleinen Bootsschrauben und Kettenkästen */
    [1,2].forEach(k=>box(4.8,.08,.8,HFF.holz,-2.8,k*1.2,-1.2,h));[-5.1,-.5].forEach(x=>box(.08,2.6,.8,0x4a565e,x,1.3,-1.2,h));
    [[-4.3,1.2],[-2.7,1.2],[-1.2,1.2],[-4,2.4],[-2.2,2.4]].forEach((p,i)=>{const s=wfSchraube(h,p[0],p[1]+.45,-1.2,.42,i%2?4:3);s.rotation.y=.3});
    [1.4,3.2].forEach((x,i)=>{box(1.4,.8,1,0x4a565e,x,.4,-1,h,true);for(let k=0;k<5;k++)sph(.14,0x3a3e42,x-.5+k*.25,.86,-1+(k%2)*.2,h,1.3,.6,.8)});
    /* Kettenzug: Laufkatze mit Kette, ein kleiner Anker hebt und senkt sich */
    const kz=grp(-.5,3.6,0,h);box(.5,.3,.4,HFF.gelb,0,0,0,kz);const ke=cyl(.04,1,0x3a3e42,0,-.5,0,kz);const an=grp(0,-2,0,kz);wfAnker(an,0,-1.45,0,.38,0x9a4a2a);an.userData.fahrt=1;
    bewegt(an,t=>{const L=1.5+Math.sin(t*.25)*.45;an.position.y=-L;ke.scale.y=L;ke.position.y=-L/2});
    const m=hfMensch(-2,.4,Math.PI/2,3,{s:1.3,helm:HFF.gelb,weste:HFF.orange},h);const st=grp(0,-.8,.25,m.al);box(.16,.3,.1,HFF.gelb,0,0,0,st);m.al.rotation.x=-1;deStab(h,[-1.6,2.1,.6],[-.5,3.45,0],.015,0x22262a);
    R.kasten(0,-9.9,12.2,.4,0);R.kasten(-6,-8.4,.4,3.4,0);R.kasten(6,-8.4,.4,3.4,0);R.kasten(-2.8,-9.4,4.9,.9,0);R.kasten(2.3,-9.2,3.2,1.2,0);[-6,-2,2,6].forEach(x=>R.k(x,-6.65,.3));R.k(-2,-7.8,.55);
    for(let i=0;i<4;i++)R.i('box',4.6,.3+i*.32,-7.4+(i%2)*.1,1.2,.3,.9,0xa8743f);R.kasten(4.6,-7.35,1.3,1.1,0)}
  /* Wuchtstand mit großer Bronzeschraube (4 Flügel), dreht sich langsam; Prüferin mit Tablet */
  {const z0=-2.6;box(3.6,.4,2.8,0x8a8e92,0,.2,z0,g,true);[-1.3,1.3].forEach(dz=>{[-1,1].forEach(s=>deStab(g,[s*1.2,.4,z0+dz],[0,3.6,z0+dz],.14,0x2f6aa8));box(.6,.5,.5,0x2f6aa8,0,3.6,z0+dz,g)});const sw=cyl(.16,3.2,0x8a8e92,0,3.6,z0,g);sw.rotation.x=1.57;
    const p=wfSchraube(g,0,3.6,z0,3,4);p.userData.fahrt=1;bewegt(p,t=>{p.rotation.z=t*.22+Math.sin(t*.1)*.05});
    box(.7,1.2,.5,0xd8d8d0,2.4,.6,z0-1.3,g,true);foLeucht(g,gBox,0x8ad8ff,2.4,1.05,z0-1.04,.5,.36,.02);R.kasten(0,z0,3.8,3.2,0);R.k(2.4,z0-1.3,.45);
    const m=hfR(R,3.8,-1,-1.85,18,{s:1.3,helm:0xf6f6f2,j:0x2a5a8a,rock:true});const tb=grp(0,-.75,.3,m.al);box(.46,.34,.03,0x22262a,0,0,0,tb);foLeucht(tb,gBox,0x8ad8ff,0,0,.02,.4,.28,.01);m.al.rotation.x=-1.25;bewegt(m.kopf,t=>{m.kopf.rotation.y=Math.sin(t*.4)*.35})}
  /* liegende Schraube (5 Flügel) auf einer Palette; Kinder messen mit dem Zollstock, Lehrerin schaut zu */
  {box(3.2,.3,3.2,HFF.holz,-6.4,.15,1.2,g,true);for(let i=0;i<4;i++)box(.12,.02,3.2,0x6a4220,-7.6+i*.8,.31,1.2,g);const p=wfSchraube(g,-6.4,.78,1.2,2.2,5);p.rotation.x=-1.5708;R.k(-6.4,1.2,2.35);
    const a=hfR(R,-3.9,2.6,-2.03,20,{s:1,ruck:HFB[3]});wfZollstock(a.ar,0,-.85,.12,10);armSchwung(a,'ar',1.45,.06,1.2,0);a.al.rotation.x=-.6;
    const b=hfR(R,-4.2,-.6,-1.1,21,{s:1});armSchwung(b,'al',2.2,.3,2.4,1);
    const l=hfR(R,-3.4,4.4,-2.5,22,{s:1.3,rock:true});l.ar.rotation.x=-.5}
  /* kleinere Schraube (3 Flügel) auf einem Ständer, ein Arbeiter poliert sie (Messingglanz) */
  {const q=grp(6.6,0,5,g);box(1.4,.3,1,0x4a565e,0,.15,0,q,true);box(.3,1.6,.3,0x4a565e,0,1.1,-.25,q);wfSchraube(q,0,2,0,1.6,3);R.kasten(6.6,5,1.6,1.2,0);
    const m=hfR(R,6,6.3,Math.PI,23,{s:1.3,helm:0x2f6aa8,j:0x3a4a5a});const pm=grp(0,-.85,.2,m.ar);cyl(.22,.1,0x6a6e72,0,0,.18,pm).rotation.x=1.57;cyl(.24,.04,0xe8e0c8,0,0,.25,pm).rotation.x=1.57;bewegt(m.ar,t=>{m.ar.rotation.x=-1.6+Math.sin(t*3)*.18;m.ar.rotation.z=Math.sin(t*1.5)*.15});m.al.rotation.x=-1.3}
  /* Anker: einer steht auf einem Sockel, einer liegt auf Balken; Kette vom liegenden Anker zum Kettenhaufen */
  {box(1.8,.4,1,0x8a8e92,8.4,.2,-1.4,g,true);const a=wfAnker(g,8.4,.4,-1.4,.95,0x2a2e32);a.rotation.y=-.5;R.k(8.4,-1.4,1.1);
    [3.8,6.2,8].forEach(x=>R.i('box',x,.15,-5.2,.4,.3,1.6,HFF.holz));const l=grp(6,.58,-5.2,g);l.rotation.y=1.5708;const l2=grp(0,0,0,l);l2.rotation.x=-1.5708;wfAnker(l2,0,-1.7,0,.85,0x9a4a2a);R.kasten(6,-5.2,4.6,1.8,0);
    wfKette(R,[[4.3,-4.5],[4.6,-3.6],[5.8,-2.6],[6.6,-.4],[6.1,1.6],[5,2.6]],0,0x3a3e42);
    for(let i=0;i<16;i++){const a2=i*.9,q=.3+i*.05;R.i(i%2?'wfGlS':'wfGlF',4.4+Math.cos(a2)*q,.07+Math.floor(i/6)*.16+(i%2?.25:0),2.9+Math.sin(a2)*q,1,1,1,0x3a3e42,-a2+1.57)}R.k(4.4,2.9,1.1)}
  /* Gabelstapler steht vor der Halle mit einer Kiste */
  {const q=grp(-8.7,0,-5.2,g);q.rotation.y=.25;box(1.4,.8,2,HFF.gelb,0,.7,0,q,true);box(1.3,.08,1.2,0x22262a,0,2.1,.2,q);[[-.6,.2],[.6,.2],[-.6,-.8],[.6,-.8]].forEach(p=>cyl(.05,1.4,0x22262a,p[0],1.45,p[1]+.4,q));
    [[-.65,.6],[.65,.6],[-.65,-.6],[.65,-.6]].forEach(p=>{const r=cyl(.3,.24,0x22262a,p[0],.3,p[1],q);r.rotation.z=1.57});[-.3,.3].forEach(x=>{box(.1,2.4,.1,0x3a3e42,x,1.3,1.05,q);box(.12,.06,1,0x3a3e42,x,.15,1.55,q)});box(1,.6,.9,0xa8743f,0,.5,1.55,q);
    const m=hfMensch(0,-.1,0,24,{sitzt:1,y:1.1,s:1.3,helm:HFF.gelb,weste:HFF.orange},q);m.ar.rotation.x=-1;m.al.rotation.x=-1;R.kasten(-8.55,-4.8,1.8,3,.25)}
  {const c=R.P(0,-2);hfMoewe(c[0],c[1],7,10,2,-.33)}
  wfBaum(R,-10.6,-3.6,0,.85);wfBaum(R,10.8,3.4,3,.8);
  wfRand(R,11.2,36,(x,z)=>z<-5.5)}

/* Modell im Becken: schwimmt und schaukelt (Teile im Modell lokal, Wasser bei y = 0) */
function wfModell(par,x,z,ph,art){const m=grp(x,.74,z,par);
  if(art===0){box(1.4,.22,.4,0xc8342a,0,-.02,0,m);box(1.4,.12,.42,0x1f3a68,0,.15,0,m);box(.2,.36,.32,HFF.weiss,-.5,.38,0,m);[0,.3].forEach(q=>box(.26,.16,.3,HFB[q?3:1],q,.29,0,m))}
  else if(art===1){for(let i=0;i<5;i++){const c=cyl(.07,.9,0xb88a58,-.28+i*.14,.02,0,m);c.rotation.x=1.57}[-.3,.3].forEach(q=>box(.8,.05,.08,0x8a5a32,0,.1,q,m));cyl(.02,.5,0x8a5a32,0,.35,0,m);box(.02,.3,.25,0xf6f6f2,0,.4,.13,m)}
  else if(art===2){sph(.32,0xb8c0c8,0,.06,0,m,1,.42,1);cyl(.33,.03,0x8a9098,0,.18,0,m)}
  else{[-1,1].forEach(s=>box(1.1,.16,.16,HFF.gelb,0,0,s*.25,m));box(.7,.05,.66,0xf6f6f2,0,.1,0,m);cyl(.02,.6,0x8a5a32,0,.4,0,m)}
  bewegt(m,t=>{m.position.y=.74+Math.sin(t*1.4+ph)*.025;m.rotation.z=Math.sin(t*1.1+ph)*.06;m.rotation.x=Math.sin(t*.9+ph)*.05});return m}
/* ---------- Versuchsbecken (Schwimmen und Sinken): langes Becken mit eigenem, hellem Wasser, Modelle schwimmen, eins liegt gesunken am Grund, Schleppwagen fährt mit Modell, Wellenklappe, Forscherinnen und Kinder ---------- */
function ortVersuchsbecken(){const R=rahmen(EXTRAZONEN.find(e=>e.name.indexOf('Versuchsbecken')===0).name),g=R.g;
  R.sch(0,0,12.6,0xb8b4aa,.04);for(let x=-11;x<=11.1;x+=1.6)for(let z=-11;z<=11.1;z+=1.6){if(Math.hypot(x,z)>11.6||(z<-.4&&z>-6.8)||(Math.abs(x)<2.6&&z>5.2))continue;R.i('box',x,.09,z,1.52,.02,1.52,[0xc8c4ba,0xbcb8ae,0xd2cec4][(Math.round(x+z*3)%3+3)%3])}
  /* Becken: weiße Wände mit Schienen, Fliesenboden, durchsichtiges hellblaues Wasser (nicht die Farbe WASSER) */
  const tb=grp(0,0,-3.6,g),BW=0xe8e4dc;
  [-1,1].forEach(s=>{box(22,.95,.35,BW,0,.475,s*2.425,tb,true);box(22,.1,.14,0x6a7078,0,1,s*2.425,tb)});[-1,1].forEach(s=>box(.35,.95,4.5,BW,s*10.825,.475,0,tb,true));
  box(21.3,.06,4.5,0xd4eaf2,0,.07,0,tb);for(let i=0;i<14;i++)box(.04,.012,4.5,0xa8c8d4,-9.75+i*1.5,.106,0,tb);for(let i=0;i<5;i++)box(21.3,.012,.04,0xa8c8d4,0,.106,-1.8+i*.9,tb);
  {const wm=new THREE.Mesh(gBox,new THREE.MeshLambertMaterial({color:0x5cc4e6,transparent:true,opacity:.5,depthWrite:false}));wm.position.set(0,.74,0);wm.scale.set(21.3,.04,4.5);tb.add(wm)}
  [-7.33,0,7.33].forEach(x=>R.kasten(x,-3.6,7.4,5.3,0));
  /* Messmarken an der Wand (Striche, ohne Zahlen) */
  for(let i=0;i<11;i++)box(.05,i%5?.25:.45,.02,0x2a5aa8,-10+i*2,.7,2.23,tb);
  /* schwimmende Modelle: Frachter, Floß, Metallschüssel, Katamaran (hinten); gesunkenes Modell liegt vorn auf dem Grund */
  [[-7.2,0],[-3.2,1],[1.4,2],[5.6,3]].forEach((p,i)=>wfModell(tb,p[0],-1.5,i*1.7,p[1]));
  {const s=grp(3.6,.27,1.4,tb);s.rotation.x=1.25;s.rotation.y=.4;box(1.3,.24,.4,0xc8342a,0,0,0,s);box(1.3,.14,.42,0x2f8a4a,0,.17,0,s);box(.2,.3,.3,HFF.weiss,-.45,.36,0,s);sph(.16,0x8a8e92,-1.4,.12,.9,tb,1.3,.8,1.1)}
  /* Wellenklappe am Ende: klappt hin und her */
  {const wk=grp(-10.35,.12,0,tb);box(.12,1.1,4.3,0xd8d8d0,0,.55,0,wk);bewegt(wk,t=>{wk.rotation.z=Math.sin(t*.9)*.18});box(.6,.5,4.6,0x8a8e92,-.7,1.2,0,tb)}
  /* Schleppwagen: Brücke auf Schienen über dem Becken, Forscherin am Messpult, Modell an der Messstange (wird bei der Rückfahrt angehoben) */
  {const cw=grp(0,0,0,tb);cw.userData.fahrt=1;const BL=0x2f6aa8;
    [-1,1].forEach(s=>{box(1.4,.4,.5,BL,0,1.25,s*2.425,cw);[-.45,.45].forEach(q=>{const r=cyl(.16,.12,0x22262a,q,1.12,s*2.705,cw);r.rotation.x=1.57})});
    [[-.6,-2.4],[.6,-2.4],[-.6,2.4],[.6,2.4]].forEach(p=>box(.14,1.1,.14,BL,p[0],1.9,p[1],cw));box(1.8,.2,5.4,BL,0,2.5,0,cw);box(1.7,.06,5.2,0x8a8e92,0,2.63,0,cw);
    [-1,1].forEach(s=>{box(.05,.05,5.2,HFF.gelb,s*.85,3.6,0,cw);for(let i=0;i<4;i++)box(.04,.95,.04,HFF.gelb,s*.85,3.12,-2.4+i*1.6,cw)});
    box(.7,.9,.6,0xd8d8d0,.3,3.1,-1.4,cw);box(.5,.03,.36,0x22262a,.3,3.57,-1.4,cw);foLeucht(cw,gBox,0x8ad8ff,.3,3.75,-1.58,.44,.3,.02);hocker(cw,-.45,-1.4,.6).position.y=2.66;
    const f=hfMensch(-.45,-1.4,Math.PI/2,1,{sitzt:1,y:3.28,s:1.3,j:0xf6f6f2,rock:true},cw);armSchwung(f,'ar',1.2,.15,2.4,0);f.al.rotation.x=-1.1;
    const st=grp(0,0,0,cw);cyl(.04,1.7,0x8a8e92,0,1.65,0,st);box(.3,.2,.3,0x4a4e52,0,2.45,0,st);const mo=grp(0,.74,0,st);box(1.3,.2,.36,0xf6f6f2,0,0,0,mo);sph(.18,0xf6f6f2,.65,0,0,mo,1.2,.55,1);box(1.3,.04,.38,0xc8342a,0,-.08,0,mo);
    const wl=grp(-.2,.03,0,mo);[-1,1].forEach(s=>{const b=box(1.4,.02,.1,0xf6fbfd,-.6,0,s*.32,wl);b.rotation.y=-s*.28});
    bewegt(cw,t=>{const a=t*.12,v=Math.cos(a);cw.position.x=Math.sin(a)*7.6;const h=Math.max(0,Math.min(1,-v*3));st.position.y=h*.75;wl.scale.set(Math.max(.001,v),1,Math.max(.001,v))})}
  /* Steuerpult der Wellenmaschine mit Forscher */
  {const q=grp(-9,0,1.4,g);box(1.8,1,.8,0xd8d8d0,0,.5,0,q,true);const b=box(1.8,.06,.6,0x4a4e52,0,1.05,.05,q);b.rotation.x=-.3;[-.5,.5].forEach(x=>foLeucht(q,gBox,0x7ad8f8,x,1.5,-.3,.7,.45,.03));box(1.8,.6,.06,0x22262a,0,1.5,-.34,q);R.kasten(-9,1.4,2,1,0);
    const m=hfR(R,-9,2.6,Math.PI,2,{s:1.3,j:0xf6f6f2,hr:0x6a6a6a});armSchwung(m,'ar',1.2,.2,1.8,0)}
  /* Forscherin mit Klemmbrett am Becken, ein Kind schaut ins Wasser */
  {const m=hfR(R,-3.2,-.2,Math.PI+.2,3,{s:1.3,j:0xf6f6f2,rock:true});const kb=grp(0,-.78,.3,m.al);box(.42,.55,.03,0x8a5a32,0,0,0,kb);box(.36,.45,.035,0xf6f6f2,0,0,0,kb);m.al.rotation.x=-1.2;bewegt(m.ar,t=>{m.ar.rotation.x=-1.1+Math.sin(t*4)*.08});
    const k=hfR(R,-1.6,-.2,Math.PI,4,{s:1,ruck:HFB[5]});armSchwung(k,'ar',2.4,.3,3,1)}
  /* Experimentiertisch für Kinder: kleines Becken, Knetkugel sinkt, Knetboot schwimmt, Kork und Stein */
  {tischL(g,6.6,2.6,2.6,1.3,0x9a6a3a,0);const t=grp(6.6,1.01,2.6,g);glas(1.8,.42,.9,0,.21,0,t);const w=new THREE.Mesh(gBox,new THREE.MeshLambertMaterial({color:0x7ad0ea,transparent:true,opacity:.55,depthWrite:false}));w.position.set(0,.18,0);w.scale.set(1.76,.32,.86);t.add(w);
    sph(.12,0xe8605a,-.4,.12,.1,t);const kb=grp(.3,.33,-.1,t);sph(.16,0xe8605a,0,0,0,kb,1.6,.4,.9);bewegt(kb,tt=>{kb.position.y=.33+Math.sin(tt*1.6)*.015;kb.rotation.z=Math.sin(tt*1.2)*.08});cyl(.06,.1,0xc89a5a,.6,.34,.25,t);sph(.09,0x8a8e92,-.1,.1,-.25,t);
    box(.5,.04,.4,0xf6f6f2,-1.05,.02,0,t);R.kasten(6.6,2.6,2.7,1.4,0);
    const a=hfR(R,5.8,3.8,Math.PI,5,{s:1});armSchwung(a,'ar',1.5,.3,2,0);const b=hfR(R,7.5,3.8,Math.PI+.2,6,{s:1,ruck:HFB[0]});armSchwung(b,'al',2.4,.35,3.2,1)}
  /* Regal mit Modellrümpfen in verschiedenen Formen, Bank mit Vater */
  {const q=grp(9.4,0,1.4,g);q.rotation.y=-1.2;box(2.2,2,.06,0x8a5a32,0,1,-.22,q,true);[-1.07,1.07].forEach(x=>box(.06,2,.5,0x8a5a32,x,1,0,q));box(2.2,.06,.5,0x8a5a32,0,2,0,q);[.06,.6,1.2].forEach(y=>box(2.1,.05,.5,0xa8743f,0,y,.02,q));[[-.6,.7,0xc8342a],[.4,.7,0xf2c02a],[-.4,1.3,0x2f8a4a],[.5,1.3,0xf6f6f2]].forEach(p=>{box(.7,.16,.22,p[2],p[0],p[1],.05,q);sph(.11,p[2],p[0]+.35,p[1],.05,q,1.2,.7,1)});sph(.25,0xb8c0c8,0,1.95,.05,q,1,.4,1);R.kasten(9.4,1.4,2.4,.8,-1.2)}
  {const q=R.P(-6.2,5);hfBank(q[0],q[1],R.ry+Math.PI+.3);const m=hfMensch(-6.2,5,Math.PI+.3,7,{sitzt:1,y:.67,s:1.3,gast:1},g);m.ar.rotation.x=-.9}
  {const c=R.P(0,-3);hfMoewe(c[0],c[1],8,11,3,.31)}
  wfBaum(R,-11,4.8,0,.85);wfBaum(R,10.4,6.6,1,.85);wfBaum(R,-10.6,-8.6,3,.8);
  wfRand(R,12.2,40,(x,z)=>z<0&&z>-7.5)}

/* Segel flach am Boden (Punkte in x und -z), Farbe col; Nähte quer, Ösen an den Ecken */
function wfSegelFlach(par,x,z,pts,col,naht){const s=new THREE.Shape();s.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)s.lineTo(pts[i][0],pts[i][1]);const m=new THREE.Mesh(new THREE.ShapeGeometry(s),new THREE.MeshLambertMaterial({color:col,side:THREE.DoubleSide}));m.rotation.x=-1.5708;m.position.set(x,.13,z);m.receiveShadow=true;par.add(m);
  if(naht)naht.forEach(n=>box(n[1],.006,.04,dk(col,.82),x+n[0],.135,z-n[2],par));pts.forEach(p=>{const r=new THREE.Mesh(new THREE.TorusGeometry(.1,.03,4,8),mat(0xd8b040));r.rotation.x=1.57;r.position.set(x+p[0]*.94+(pts[0][0]+pts[1][0]+pts[2][0])/3*.06,.14,z-(p[1]*.94+(pts[0][1]+pts[1][1]+pts[2][1])/3*.06));par.add(r)});return m}
/* ---------- Segelmacherei: offene Halle mit Glasdach vorn, große Segel liegen ausgebreitet, zwei Segelmacher nähen, Nähmaschine, Tuchrollen, Taue, ein Segel hängt zum Trocknen; draußen Probemast mit Segel, Jolle auf dem Anhänger ---------- */
function ortSegelmacherei(){const R=rahmen('Segelmacherei'),g=R.g;
  R.sch(0,0,10.7,0xbcb4a2,.04);for(let i=0;i<40;i++){const a=i*2.39996,q=1.5+Math.sqrt(i/40)*8.6,x=Math.cos(a)*q,z=Math.sin(a)*q;if(z<-.8||(Math.abs(x)<3&&z>4))continue;R.i('box',x,.09,z,1,.02,.6,[0xa4472f,0xb85a3e,0x9a4a32][i%3],a)}
  const hg=grp(0,0,-4.7,g);
  /* Holzboden der Halle, Rückwand aus Backstein mit Fenstern (innen und außen), halbe Seitenwände, Pfosten, Dach mit Glas nach vorn */
  box(13.8,.06,6.6,0xd8bc8c,0,.07,0,hg);for(let i=0;i<17;i++)box(.03,.012,6.6,0xc0a070,-6.4+i*.8,.106,0,hg);
  box(14.4,4,.3,HFF.ziegel,0,2,-3.35,hg,true);[-1,1].forEach(sd=>{const w=grp(0,0,-3.35+sd*.16,hg);w.rotation.y=sd>0?0:Math.PI;[-4.8,-1.6,1.6,4.8].forEach(x=>deFenster(w,x,2.3,0,1.1,1.4,0xeae2d0,HFF.glas))});
  [-1,1].forEach(s=>{box(.3,4,3.5,HFF.ziegel,s*7.05,2,-1.6,hg,true);const w=grp(s*7.21,0,-1.6,hg);w.rotation.y=s*1.5708;deFenster(w,0,2.3,0,1,1.3,0xeae2d0,HFF.glas)});
  [-7,-2.3,2.3,7].forEach(x=>cyl(.15,4,HFF.holzD,x,2,3.25,hg,true));box(14.4,.3,.3,HFF.holzD,0,4.05,3.25,hg);box(14,.2,.2,HFF.holzD,0,3.9,-1.5,hg);
  {const dg=deDach(hg,0,4.1,-.05,14.4,6.9,1.8,0x5a5e66,HFF.ziegel);const gb=dg.children[2];dg.remove(gb);[-1,1].forEach(s=>mesh(gb.geometry,HFF.ziegel,s*7.05,-.03,0,.25,1.8,6.88,dg));const v=dg.children[1];v.material=new THREE.MeshLambertMaterial({color:0xcfeaf5,transparent:true,opacity:.32,depthWrite:false});v.castShadow=false;
    for(let i=0;i<6;i++){const r=box(.1,.1,Math.hypot(1.8,3.45)+.35,0x4a4e52,-6+i*2.4,v.position.y+.12,v.position.z,dg);r.rotation.x=v.rotation.x}}
  /* großes weißes Vorsegel am Boden mit Nähten, rotbraunes Gaffelsegel daneben */
  {const P=[[0,0],[5.4,0],[1.2,4.1]],N=[];for(let h=.6;h<4;h+=.6){const xl=1.2*h/4.1,xr=5.4-4.2*h/4.1;N.push([(xl+xr)/2,xr-xl-.1,h])}wfSegelFlach(hg,-5.4,2.2,P,0xf4f0e4,N);for(let i=0;i<3;i++){const p=P[i];const b=box(.6,.008,.6,0xe2dccc,-5.4+p[0]*.92+.2,.134,2.2-p[1]*.92-.1,hg);b.rotation.y=.785}}
  {const P=[[0,0],[4.4,0],[4,3.2],[.5,3.5]],N=[];for(let h=.7;h<3.3;h+=.7)N.push([2.2,4.1-h*.05,h]);wfSegelFlach(hg,1.3,2.2,P,0xa8503a,N)}
  /* Segelmacher auf niedrigen Bänken nähen am Segelrand (Segelhandschuh, Nadel) */
  [[-3.1,2.9,4],[3.4,2.9,9]].forEach((p,i)=>{box(1.2,.45,.5,HFF.holz,p[0],.33,p[1],hg,true);const m=hfMensch(p[0],p[1],Math.PI,p[2],{sitzt:1,y:.56,s:1.3,j:[0x2f6aa8,0x6a8a4a][i],h:0x3a3a44},hg);
    box(.22,.12,.3,0xc8a070,0,-.85,.05,m.ar);armSchwung(m,'ar',.9,.35,3.2+i*.4,i);m.al.rotation.x=-.8;R.kasten(p[0],-4.7+p[1],1.3,.6,0)});
  /* Nähmaschine auf dem Tisch, Segeltuch läuft durch, Handrad dreht sich */
  {const q=grp(4.6,0,-2.4,hg);box(2.6,.08,1.1,0x9a6a3a,0,.86,0,q,true);[[-1.2,-.45],[1.2,-.45],[-1.2,.45],[1.2,.45]].forEach(p=>box(.08,.82,.08,0x4a4e52,p[0],.43,p[1],q));
    box(.7,.25,.3,0x2a3a4a,.2,1.03,0,q);box(.16,.5,.26,0x2a3a4a,.48,1.3,0,q);box(.66,.18,.26,0x2a3a4a,.2,1.62,0,q);box(.08,.3,.08,0xc8ccd0,-.08,1.4,0,q);const hr=grp(.62,1.55,0,q);cyl(.18,.06,0xc8ccd0,0,0,0,hr).rotation.z=1.57;bewegt(hr,t=>{hr.rotation.x=t*2.5});
    box(2.4,.02,.9,0xf4f0e4,-.3,.91,.1,q);hocker(q,0,.95,.6);const m=hfMensch(0,.95,Math.PI,11,{sitzt:1,y:.66,s:1.3,j:0x8a3a5a,rock:true},q);armSchwung(m,'ar',1.2,.12,2.2,0);armSchwung(m,'al',1.25,.12,2.2,1);R.kasten(4.6,-7.1,2.7,1.2,0);R.k(4.6,-6.15,.5)}
  /* Regal mit Tuchrollen, Taue, Segel hängt zum Trocknen */
  {const q=grp(-6.3,0,-1.4,hg);[-.4,.4].forEach(z=>box(.9,2.2,.08,0x4a4e52,0,1.1,z*1.6,q));[.6,1.5].forEach((y,k)=>[-.22,.22].forEach((x,j)=>{const c=cyl(.28,1.5,[0xf4f0e4,0xe8dcb8,0xa8503a,0x2f6aa8][k*2+j],x,y,0,q);c.rotation.x=1.57}));R.kasten(-6.3,-6.1,1,1.6,0)}
  wfTau(hg,6.1,.1,1.9,1,0xd8c898);wfTau(hg,6.3,.1,.5,.8,0xf2f0ea);R.k(6.1,-2.8,.6);R.k(6.3,-4.2,.5);
  {const hs=grp(-2.6,3.8,-1.5,hg);const s=new THREE.Shape();s.moveTo(-1.5,0);s.lineTo(1.5,0);s.lineTo(-.2,-2);const m=new THREE.Mesh(new THREE.ShapeGeometry(s),new THREE.MeshLambertMaterial({color:0xf2ecdc,side:THREE.DoubleSide}));hs.add(m);[-1.2,0,1.2].forEach(x=>cyl(.02,.2,0x8a8e92,x,0,.0,hs));bewegt(hs,t=>{hs.rotation.x=Math.sin(t*.7)*.12})}
  /* Segelmacher trägt eine Tuchrolle auf der Schulter (Runde vor der Halle) */
  {const m=hfLaeufer(R,[[-5.4,.4],[-1.2,.9],[1.8,2.8],[-3.4,2.8]],.75,0,12,{s:1.3,j:0x3a4a5a});const r=cyl(.22,1.8,0xe8dcb8,.35,2.6,0,m.g);r.rotation.z=1.4;m.ar.rotation.x=-2.8}
  /* Probemast draußen: das Segel wird gesetzt und wieder geborgen; Seglerin zieht am Fall */
  {const q=grp(7.4,0,2.2,g);box(1,.3,1,0x8a8e92,0,.15,0,q,true);cyl(.09,6.6,0xd8d8d0,0,3.6,0,q,true);sph(.14,HFF.gelb,0,6.95,0,q);const bo=cyl(.06,2.8,0xd8d8d0,-1.4,1.7,0,q);bo.rotation.z=1.5708;
    const sl=grp(0,1.75,0,q);const s=new THREE.Shape();s.moveTo(0,0);s.lineTo(-2.7,0);s.lineTo(0,4.6);const m=new THREE.Mesh(new THREE.ShapeGeometry(s),new THREE.MeshLambertMaterial({color:0xf6f2e6,side:THREE.DoubleSide}));sl.add(m);
    bewegt(sl,t=>{sl.scale.y=.3+(Math.sin(t*.22)*.5+.5)*.7;sl.rotation.y=Math.sin(t*.9)*.06});deStab(q,[.1,6.4,0],[.7,1.4,.5],.015,0x22262a);
    const w=hfR(R,8.4,3,-1.9,13,{s:1.3,j:0x1f3a68,muetze:0xf6f6f2});bewegt(w.ar,t=>{w.ar.rotation.x=-2.3+Math.sin(t*1.6)*.5});w.al.rotation.x=-1.6;R.k(7.4,2.2,.5);R.linie(7.4,2.2,4.7,2.2,.2)}
  /* Jolle auf dem Anhänger wartet auf ihr neues Segel, ein Kind schaut */
  {const q=grp(-7.4,0,2.6,g);q.rotation.y=.3;box(3.2,.1,.2,0x4a4e52,0,.5,-.5,q);box(3.2,.1,.2,0x4a4e52,0,.5,.5,q);box(1.6,.1,.1,0x4a4e52,2.2,.45,0,q);[-1,1].forEach(s=>{const r=cyl(.3,.2,0x22262a,-.3,.3,s*.75,q);r.rotation.x=1.57});
    const j=grp(0,.62,0,q);hfRumpf(j,3.4,1.3,.6,HFF.weiss,0x2f6aa8);cyl(.04,3,0xd8d8d0,-.2,.75,0,j).rotation.z=1.5708;R.kasten(-7.4,2.6,3.6,1.6,.3);
    const k=hfR(R,-5.4,4,-1.2,14,{s:1,ruck:HFB[6]});armSchwung(k,'ar',2.2,.3,2.6,0)}
  {const c=R.P(0,-4);hfMoewe(c[0],c[1],6,10,4,.35)}
  R.kasten(-3.6,-8.05,7.2,.4,0);R.kasten(3.6,-8.05,7.2,.4,0);[-1,1].forEach(s=>R.kasten(s*7.05,-6.3,.4,3.6,0));[-7,-2.3,2.3,7].forEach(x=>R.k(x,-1.45,.3));
  wfBaum(R,-9.4,-2.4,1,.8);wfBaum(R,9.6,-1.6,0,.8);
  wfRand(R,10.4,36,(x,z)=>z<-1)}

/* Alter Taucherhelm aus Messing: Kugel mit drei Fenstern (vorn mit Gitter), Schulterstück mit Schrauben, Luftventil */
function wfHelm(par,x,y,z,s){const g=grp(x,y,z,par);g.scale.setScalar(s||1);wfBM(gCyl,0,.12,0,.66,.24,.6,g);wfBM(gSph,0,.6,0,.5,.52,.5,g);for(let i=0;i<8;i++){const a=i/8*6.283;sph(.05,0x8a6a2a,Math.cos(a)*.6,.24,Math.sin(a)*.55,g)}
  [[0,.5,0],[1.5708,.5,1],[-1.5708,.5,1]].forEach(p=>{const w=grp(0,p[1]+.1,0,g);w.rotation.y=p[0];const f=cyl(.17,.06,0x2a3a4a,0,0,.47,w);f.rotation.x=1.57;const r=new THREE.Mesh(new THREE.TorusGeometry(.18,.04,5,10),wfBronze());r.position.z=.5;w.add(r);if(!p[2])[-.08,0,.08].forEach(q=>box(.025,.32,.02,0x8a6a2a,q,0,.53,w))});
  wfBM(gCyl,0,.6,-.48,.07,.18,.07,g).rotation.x=1.57;wfBM(gCyl,0,1.1,0,.06,.16,.06,g);return g}
/* ---------- Taucherstation: Kai mit altem Taucherhelm und Anzug von früher, Anzug von heute, Handluftpumpe; Ponton mit Taucherhütte, Kompressor, Taucherflagge, Leiter; Taucherin kommt hoch, Luftblasen steigen ---------- */
function ortTaucherstation(){const R=rahmen('Taucherstation'),g=R.g,K=wfKai(R,.055,-.45),kg=K.g;
  /* Kai an Land: Klinker */
  R.sch(4.6,4.8,4.4,0xb4ac9e,.04);for(let ri=1;ri<=4;ri++){const rr=ri*1.05,n=Math.round(rr*6.283/1);for(let j=0;j<n;j++){const a=j/n*6.283+ri*.4,x=4.6+Math.cos(a)*rr,z=4.8+Math.sin(a)*rr;R.i('box',x,.09,z,.7,.02,.42,[0xa4472f,0xb85a3e,0x9a4a32][(j+ri)%3],-a)}}
  for(let u=-1.5;u<=10;u+=1.5){if(u>2.4&&u<5.8)continue;K.i('cyl',u,.55,.5,.07,1.1,.07,0x22262a);K.i('sph',u,1.12,.5,.1,.1,.1,0x22262a);if(u+1.5<=10&&!(u+1.5>2.4&&u+1.5<5.8))K.i('box',u+.75,.86,.5,1.45,.04,.04,0x4a4e52)}
  /* Damals und heute: Messinghelm auf dem Sockel, Taucheranzug von früher (Segeltuch, Helm, Bleigewichte), Anzug von heute (Neopren, Flasche, Flossen) */
  {box(1,1.1,1,0x8a8e92,3.8,.55,7.6,g,true);box(1.1,.08,1.1,0xa8a49c,3.8,1.14,7.6,g);wfHelm(g,3.8,1.18,7.6,1).rotation.y=Math.PI;R.k(3.8,7.6,.75)}
  {const m=hfMensch(6,8.2,Math.PI-.3,0,{s:1.3,j:0xc8b88e,h:0xc8b88e},g);const kp=m.kopf.position;m.kopf.scale.setScalar(.6);wfHelm(m.kopf.parent,kp.x,kp.y-.45,kp.z,.82);box(.8,.4,.5,0x3a3e42,0,1.45,.12,m.g);[-.2,.2].forEach(x=>box(.32,.3,.5,0x3a3e42,x,.15,.08,m.g));cyl(.05,2,0x4a4e52,0,1,-.4,g).position.set(6.1,1,8.6);R.k(6,8.2,.6)}
  {const q=grp(7.8,0,6.2,g);q.rotation.y=Math.PI-.8;cyl(.05,2.4,0x8a8e92,0,1.2,0,q);box(1,.06,.06,0x8a8e92,0,2.3,0,q);box(.72,1.05,.3,0x1a1a1e,0,1.65,.08,q);box(.76,.1,.32,0x2a6ab8,0,1.85,.08,q);[-1,1].forEach(s=>{box(.2,.95,.22,0x1a1a1e,s*.48,1.6,.08,q);box(.26,1,.26,0x1a1a1e,s*.18,.62,.08,q)});
    sph(.24,HFF.gelb,0,2.4,.12,q,1,1.1,.9);box(.3,.16,.05,0x2a3a4a,0,2.42,.33,q);cyl(.18,.8,HFF.gelb,.62,.42,-.3,q);sph(.18,HFF.gelb,.62,.82,-.3,q);[-.25,.25].forEach(x=>box(.3,.04,.7,0x1a1a1e,x-.6,.03,.4,q));R.k(7.8,6.2,.75)}
  /* Kinder schauen den Helm an, ein alter Helmtaucher erzählt */
  {const a=hfR(R,3.2,5.5,.2,2,{s:1,ruck:HFB[1]});armSchwung(a,'ar',2.3,.25,2.6,0);hfR(R,4.6,5.6,-.2,5,{s:1});const o=hfR(R,6.4,5.6,-1.9,10,{s:1.3,hr:0xd8d8d0,j:0x1f3a68,muetze:0x1f3a68});armSchwung(o,'al',1.3,.35,1.8,1)}
  /* alte Handluftpumpe mit zwei Schwungrädern (so bekamen Helmtaucher Luft); ein Kind dreht die Kurbel */
  {const q=grp(7.8,0,2.2,g);box(1.3,.9,.8,0x8a5a32,0,.55,0,q,true);box(1.4,.06,.9,0x6a4220,0,1.02,0,q);const mm=cyl(.15,.05,0xf6f6f2,0,1.12,0,q);foLeucht(q,gBox,0x22262a,.02,1.15,0,.02,.02,.1);
    const wr=grp(0,.75,0,q);[-.75,.75].forEach(x=>{const r=new THREE.Mesh(new THREE.TorusGeometry(.5,.05,5,14),mat(0x2a2e32));r.rotation.y=1.5708;r.position.x=x;wr.add(r);[0,1.05,2.1].forEach(a=>{const sp=box(.04,.96,.04,0x2a2e32,x,0,0,wr);sp.rotation.x=a});box(.3,.05,.05,0x8a5a32,x+(x>0?.18:-.18),.45,0,wr)});bewegt(wr,t=>{wr.rotation.x=t*1.4});
    deStab(g,[7.8,1.06,2.2],[6.9,.1,.7],.05,0xb89a5a);R.kasten(7.8,2.2,1.9,1.2,0);const k=hfR(R,7.8,3.5,Math.PI,3,{s:1});armSchwung(k,'ar',1.2,.5,1.4,0);armSchwung(k,'al',1.2,.5,1.4,Math.PI)}
  /* Gangway vom Kai zum Ponton */
  {const a=grp(4.1,.32,-.75,kg);a.rotation.x=.16;box(3,.14,3.5,0x6a6e72,0,0,0,a,true);for(let i=0;i<6;i++)box(2.8,.03,.12,0x8a8e92,0,.08,-1.5+i*.6,a);
    [-1,1].forEach(s=>{for(let i=0;i<4;i++)box(.07,1.05,.07,HFF.gelb,s*1.45,.55,-1.5+i*1,a);box(.09,.09,3.5,HFF.gelb,s*1.45,1.08,0,a)})}
  K.linie(2.6,1.1,2.6,-2.45,.15);K.linie(5.6,1.1,5.6,-2.45,.15);{const w=K.W(4.1,0);WF_GANG.push({x:w[0],z:w[1],h:1.5})}
  /* Ponton: Schwimmkörper, Holzdeck, Reling, Fender */
  {const U0=.5,U1=8.1,V0=-2.4,V1=-6.4,UM=(U0+U1)/2,VM=(V0+V1)/2,LU=U1-U0,LV=V0-V1;box(LU,.5,LV,0x3a3e44,UM,.27,VM,kg,true);box(LU+.04,.12,LV+.04,0xf2f0ea,UM,.46,VM,kg);box(LU-.2,.06,LV-.2,0xb8a888,UM,.55,VM,kg);for(let i=0;i<8;i++)box(.06,.02,LV-.3,0x9a8a6a,U0+.6+i*.95,.585,VM,kg);
    for(let u=U0+.1;u<=U1-.05;u+=1.15){if(Math.abs(u-4.6)>.6)K.i('cyl',u,1.07,V1+.05,.05,1,.05,0xf2f0ea);K.i('cyl',u,.32,V1-.2,.28,.32,.28,0x1a1a1e)}[[U0,4],[5.2,U1]].forEach(p=>box(p[1]-p[0],.07,.07,0xf2f0ea,(p[0]+p[1])/2,1.6,V1+.05,kg));box(1.2,.05,.05,0xc8342a,4.6,1.3,V1+.05,kg);
    [U0+.05,U1-.05].forEach(u=>{for(let v=V0-.4;v>=V1;v-=1)K.i('cyl',u,1.07,v,.05,1,.05,0xf2f0ea);box(.07,.07,LV,0xf2f0ea,u,1.6,VM,kg)});
    [[U0+.05,2.6],[5.6,U1-.05]].forEach(p=>{box(p[1]-p[0],.07,.07,0xf2f0ea,(p[0]+p[1])/2,1.6,V0-.03,kg);for(let u=p[0]+.4;u<p[1];u+=1.1)K.i('cyl',u,1.07,V0-.03,.05,1,.05,0xf2f0ea)});
    K.linie(U0,V1+.05,U1,V1+.05,.15);K.linie(U0+.05,V0,U0+.05,V1,.15);K.linie(U1-.05,V0,U1-.05,V1,.15);K.linie(U0+.05,V0-.03,2.6,V0-.03,.15);K.linie(5.6,V0-.03,U1-.05,V0-.03,.15);
    wfRing(kg,1.6,1.25,V1+.1,0,.8);
    /* Leiter ins Wasser */
    [-.35,.35].forEach(q=>box(.06,2.4,.06,0xc8ccd0,4.6+q,-.4,V1-.3,kg));for(let i=0;i<6;i++)box(.7,.05,.05,0xc8ccd0,4.6,-1.4+i*.4,V1-.3,kg);
    /* Taucherhütte (Container) mit Tür und Fenster, Flaschen davor */
    const h=grp(7.05,.58,-3.55,kg);box(1.9,2.4,1.9,0xc8342a,0,1.2,0,h,true);for(let i=0;i<6;i++)box(.06,2.2,1.94,0xa82a22,-.8+i*.32,1.2,0,h);box(2,.12,2,0xd8d8d0,0,2.46,0,h);box(.9,1.9,.05,0x8a2a22,-.3,.95,.96,h);box(.6,.5,.05,HFF.glas,.5,1.6,.97,h);box(.05,.6,.8,HFF.glas,-.97,1.5,0,h);K.kasten(7.05,-3.55,2,2,0);
    for(let i=0;i<3;i++)K.i('cyl',5.9,1.05,-4.3+i*.45,.16,.95,.16,HFF.gelb);K.k(5.9,-3.85,.7);
    /* Kompressor mit Schlauchtrommel, Taucherhelfer mit Funkgerät */
    {const c=grp(6.9,.58,-5.5,kg);box(1.1,.8,.7,HFF.gelb,0,.4,0,c,true);box(1.12,.1,.72,0x22262a,0,.62,0,c);for(let i=0;i<4;i++)box(.04,.4,.72,0x4a4e52,-.3+i*.2,.35,0,c);K.k(6.9,-5.5,.7);wfTau(kg,1.4,.58,-3.3,.9,HFF.gelb);K.k(1.4,-3.3,.6)}
    const hm=hfMensch(5.4,-5,Math.PI*.85,8,{s:1.3,j:0xc8342a,h:0x22262a,funk:1,y:.58},kg);K.k(5.4,-5,.55);armSchwung(hm,'ar',.6,.3,1.5,0);
    /* Signalfrau hält den Luftschlauch, der ins Wasser führt */
    const sf=hfMensch(3.4,-5.7,Math.PI+.2,9,{s:1.3,j:0xf2c02a,h:0x22262a,rock:true,y:.58},kg);K.k(3.4,-5.7,.55);sf.ar.rotation.x=-.9;sf.al.rotation.x=-.9;bewegt(sf.ar,t=>{sf.ar.rotation.x=-.9-Math.sin(t*.9)*.15});
    deStab(kg,[3.3,1.9,-6.15],[3.8,.12,-7.6],.06,HFF.gelb);deStab(kg,[3.8,.12,-7.6],[4.3,.12,-7.35],.06,HFF.gelb);deStab(kg,[3.6,1.6,-6.15],[5.6,.12,-8.1],.05,0x2a6ab8);
    /* Taucherflagge A (weiß-blau mit Schwalbenschwanz): Taucher im Wasser, Abstand halten */
    {cyl(.05,3,0xd8d8d0,7.75,2.08,-6.05,kg);const f=grp(7.75,3.3,-6.05,kg);box(.42,.6,.03,0xf6f6f2,.22,0,0,f);const s=new THREE.Shape();s.moveTo(0,-.3);s.lineTo(.5,-.3);s.lineTo(.28,0);s.lineTo(.5,.3);s.lineTo(0,.3);const m=new THREE.Mesh(new THREE.ShapeGeometry(s),new THREE.MeshLambertMaterial({color:0x1f4aa8,side:THREE.DoubleSide}));m.position.x=.43;f.add(m);bewegt(f,t=>{f.rotation.y=Math.sin(t*2.2)*.3});K.k(7.75,-6.05,.3)}}
  /* Taucherin kommt an der Leiter hoch (Vollmaske gelb, Flasche auf dem Rücken) */
  {const dg=grp(4.6,-2.8,-6.95,kg);dg.userData.fahrt=1;const m=hfMensch(0,0,0,11,{s:1.3,j:0x1a1a1e,h:0x1a1a1e},dg);sph(.52,HFF.gelb,0,.05,.05,m.kopf,1,1.05,1);box(.5,.36,.1,0x2a3a4a,0,.05,.48,m.kopf);cyl(.2,1.1,HFF.gelb,0,1.65,-.38,m.g);m.ar.rotation.x=-2.7;m.al.rotation.x=-2.5;
    bewegt(dg,t=>{const f=Math.sin(t*.3)*.5+.5;dg.position.y=-3.1+f*1.9;m.ar.rotation.x=-2.7+Math.sin(t*1.2)*.15})}
  /* Luftblasen an der Leiter und über dem zweiten Taucher */
  wfBlasen(kg,4.3,-7.6,0);wfBlasen(kg,5.6,-8.2,.5);K.kasten(2.6,-7.6,4.4,1.8,0);K.kasten(5.4,-8.3,1.8,1.6,0);
  /* kleines Tauchboot (Schlauchboot) liegt längsseits, schaukelt */
  {const b=grp(2.2,0,-7.4,kg);[-1,1].forEach(s=>{const t=cyl(.3,2.4,HFF.orange,0,.3,s*.55,b);t.rotation.z=1.5708;sph(.3,HFF.orange,1.2,.3,s*.55,b)});sph(.4,HFF.orange,1.35,.32,0,b,1,.75,1.4);box(2.4,.08,1,0x3a3e44,0,.12,0,b);box(.4,.6,.4,0x3a3e44,.1,.42,0,b);box(.4,.6,.2,0x22262a,-1.4,.5,0,b);cyl(.05,.5,0x22262a,-1.45,.2,0,b);
    [0,1].forEach(i=>K.i('cyl',1.4+i*1.6,.25,-6.62,.18,.3,.18,0x1a1a1e));bewegt(b,t=>{b.position.y=Math.sin(t*1.2)*.05;b.rotation.x=Math.sin(t*.9)*.03;b.rotation.z=Math.sin(t*.7+1)*.02})}
  /* Laterne, Poller, Möwen */
  {const q=R.P(-1.2,1.6);hfLaterne(q[0],q[1])}[-1,8.6].forEach(u=>{const q=K.Q(u,.9);hfPoller(q[0],q[1],g);R.k(q[0],q[1],.45);hfMoeweSitzt(g,q[0],.86,q[1],u)});
  {const c=K.W(4,-6);hfMoewe(c[0],c[1],6,9,5,.38)}
    wfRand(R,10.4,30,(x,z)=>z<1.2||x<-1.6)}

/* ---------- Zwischen den Orten der Werft: alte Schiffsschraube als Denkmal, Stahllager, Baumgruppen, Pausenecken der Werftleute, Boote auf Anhängern, Werkstattcontainer (gegen kahle Wiesen) ---------- */
function wfZwischen(){let ns=16122027;const nr=()=>{ns=(ns*16807)%2147483647;return(ns-1)/2147483646};const L=[];
  const frei=(x,z,r)=>gebAn(x,z)==='WE'&&z>TORZ+8&&z<GRENZE.z1-7&&x<GRENZE.x1-6&&x>GRENZE.x0+6&&wegAbstand(x,z)>r+1.4&&!imSee(x,z,r+3)&&EXTRAZONEN.every(e=>Math.hypot(e.x-x,e.z-z)>e.r+r+2)&&!vorOrt(x,z,1)&&L.every(p=>Math.hypot(p[0]-x,p[1]-z)>p[2]+r+3)&&!colliders.some(c=>Math.hypot(c.x-x,c.z-z)<c.r+r)&&!sperrKaesten.some(k=>Math.hypot(k.x-x,k.z-z)<Math.hypot(k.hb,k.ht)+r)&&!sperrLinien.some(l=>l.r<3&&wfAbL(l,x,z)<l.r+r);
  const setze=(r,n,fn)=>{let k=0,t=0;while(k<n&&t++<1400){const x=10+nr()*178,z=-192+nr()*134;if(!frei(x,z,r))continue;L.push([x,z,r]);fn(x,z,zumWeg(x,z),k);k++}};
  const PP=(x,z,ry)=>(a,b)=>[x+a*Math.cos(ry)+b*Math.sin(ry),z-a*Math.sin(ry)+b*Math.cos(ry)];
  /* alte Schiffsschraube als Denkmal auf einem Backsteinsockel (Blickfang) */
  setze(5,1,(x,z,ry)=>{const g=grp(x,0,z);g.rotation.y=ry;box(3.2,1.4,1.8,HFF.ziegel,0,.7,0,g,true);box(3.4,.16,2,HFF.kaiH,0,1.48,0,g);wfSchraube(g,0,4.2,0,2.6,4);box(.6,1.4,.6,HFF.kaiD,0,2.2,0,g);sperrKasten(x,z,3.4,2,ry);for(let i=0;i<12;i++){const a=i/12*6.283;if(i%3)hfGras(x+Math.cos(a)*3.4,z+Math.sin(a)*3.4,.9);else hfBusch(x+Math.cos(a)*3.8,z+Math.sin(a)*3.8,.7)}});
  /* Stahllager: Plattenstapel, Doppel-T-Träger, Rohre; eine Arbeiterin prüft */
  setze(4,3,(x,z,ry,k)=>{const P=PP(x,z,ry);for(let i=0;i<6;i++){const q=P(-1.2,0);inst('box',q[0],.2+i*.14,q[1],3,.12,1.8,i%2?0x7a7e82:0x8a8e92,ry)}{const q=P(-1.2,0);sperrKasten(q[0],q[1],3.2,2,ry)}
    for(let i=0;i<4;i++){const q=P(2.2,-1+i*.55);inst('box',q[0],.35,q[1],.36,.06,3.6,0x6a6e72,ry);inst('box',q[0],.55,q[1],.05,.38,3.6,0x6a6e72,ry);inst('box',q[0],.75,q[1],.36,.06,3.6,0x6a6e72,ry)}{const q=P(2.2,-.2);sperrKasten(q[0],q[1],2.4,3.8,ry)}
    const m=P(-1.2,1.9);const f=hfMensch(m[0],m[1],ry+Math.PI,30+k,{s:1.3,helm:[HFF.gelb,0xf6f6f2,HFF.orange][k%3],weste:HFF.orange},scene);kreis(m[0],m[1],.55);armSchwung(f,'ar',1.1,.25,1.3,k)});
  /* Baumgruppen mit Büschen und Blumen (Birken, Linden, Ahorn, Pappeln) */
  setze(5,13,(x,z,ry,k)=>{for(let i=0;i<3;i++){const a=i*2.1+k,q=2.4+(i%2)*.8,xx=x+Math.cos(a)*q,zz=z+Math.sin(a)*q;if(k%4===3&&i===0)hfPappel(xx,zz,.9);else baum(xx,zz,[3,0,1][(i+k)%3],.82+((i+k)%3)*.1)}for(let i=0;i<4;i++){const a=i*1.57+.8+k;hfBusch(x+Math.cos(a)*4.2,z+Math.sin(a)*4.2,.75)}for(let i=0;i<6;i++){const a=i*1.05+k*.3;blumeI(x+Math.cos(a)*1.2,z+Math.sin(a)*1.2,i)}});
  /* Pausenecke: Tisch, zwei Bänke, Werftleute mit Helm und Thermoskanne */
  setze(4,3,(x,z,ry,k)=>{const P=PP(x,z,ry);scheibe(x,z,3.3,0xc4beb2,.09);const t=tischL(scene,x,z,2.2,1,0x9a6a3a,ry);cyl(.1,.36,0xc8342a,.4,1.19,0,t);cyl(.06,.12,0xf6f6f2,-.3,1.07,.2,t);sperrKasten(x,z,2.3,1.1,ry);
    [[0,-1.3,ry],[0,1.3,ry+Math.PI]].forEach((p,i)=>{const q=P(p[0],p[1]);hfBank(q[0],q[1],p[2]);const m=hfMensch(q[0],q[1],p[2],34+k*2+i,{sitzt:1,y:.67,s:1.3,helm:i?HFF.gelb:0xf6f6f2,weste:HFF.orange},scene);if(i)armSchwung(m,'ar',1.5,.3,1.6,k);else m.ar.rotation.x=-1.3});
    const l=P(2.4,0);hfLaterne(l[0],l[1]);hfMoeweSitzt(scene,l[0]-.7,4.25,l[1],ry)});
  /* Boote auf Anhängern (Jolle, kleines Motorboot) */
  setze(3.2,3,(x,z,ry,k)=>{const g=grp(x,0,z);g.rotation.y=ry+1.2;[-.5,.5].forEach(q=>box(3.4,.1,.16,0x4a4e52,0,.5,q,g));box(1.4,.1,.1,0x4a4e52,2.3,.45,0,g);[-1,1].forEach(s=>{const r=cyl(.3,.2,0x22262a,-.3,.3,s*.75,g);r.rotation.x=1.57});
    const b=grp(0,.62,0,g);hfRumpf(b,3.6,1.4,.7,[HFF.weiss,0x2f6aa8,0xc8342a][k%3],HFF.rot);if(k%2)box(.9,.6,1,HFF.weiss,.3,1,0,b);else cyl(.04,3,0xd8d8d0,-.2,.85,0,b).rotation.z=1.5708;sperrKasten(x,z,3.8,1.8,ry+1.2)});
  /* Werkstattcontainer mit Werkbank davor, Schlosser feilt */
  setze(4.5,2,(x,z,ry,k)=>{const P=PP(x,z,ry);const g=grp(x,0,z);g.rotation.y=ry;hfContainer(g,0,0,-1,HFB[(k*3+1)%8],0,false);box(1.6,2.2,.06,0x22262a,1.6,1.15,.27,g);sperrKasten(...P(0,-1),6.2,2.7,ry);
    const t=tischL(g,-1,1.2,2,.8,0x6a6e72,0);box(.3,.2,.2,0x2a5aa8,-.6,1.08,0,t);sperrKasten(...P(-1,1.2),2.1,.9,ry);const m=hfMensch(-1,2.1,Math.PI,38+k,{s:1.3,j:0x2a4a6a,helm:HFF.gelb},g);const q=P(-1,2.1);kreis(q[0],q[1],.55);armSchwung(m,'ar',1.2,.3,4,k);armSchwung(m,'al',1.2,.3,4,k+3)});
  /* kleine Füllstücke: Kistenstapel mit Fässern, Tauhaufen mit Poller, Bank mit Laterne, Werkbank-Rest (lockerer verteilt) */
  {const F=frei;let k=0,t=0;while(k<16&&t++<1400){const x=10+nr()*178,z=-192+nr()*134,r=1.6;if(gebAn(x,z)!=='WE'||z<=TORZ+8||z>=GRENZE.z1-7||x>=GRENZE.x1-6||x<=GRENZE.x0+6||wegAbstand(x,z)<r+1.2||imSee(x,z,r+2)||!EXTRAZONEN.every(e=>Math.hypot(e.x-x,e.z-z)>e.r+r+1)||vorOrt(x,z,1)||!L.every(p=>Math.hypot(p[0]-x,p[1]-z)>p[2]+r+1.5)||colliders.some(c=>Math.hypot(c.x-x,c.z-z)<c.r+r)||sperrKaesten.some(q=>Math.hypot(q.x-x,q.z-z)<Math.hypot(q.hb,q.ht)+r))continue;
    L.push([x,z,r]);const ry=zumWeg(x,z),g=grp(x,0,z);g.rotation.y=ry;const art=k%4;
    if(art===0){box(1,1,1,0xa8743f,-.4,.5,0,g,true);box(.9,.9,.9,0x8a5a32,.6,.45,.2,g,true);box(.8,.8,.8,0xb8844a,-.3,1.4,0,g);[[.5,-.7],[1,-.4]].forEach(p=>cyl(.32,.9,[0x2a6ab8,0xc8342a][k%2],p[0],.45,p[1],g,true));sperrKasten(x,z,2.4,2,ry)}
    else if(art===1){wfTau(g,-.3,0,0,1.2,0xd8c898);wfTau(g,.9,0,.5,.9,0x2a6ab8);hfPoller(-1.2,-.6,g);hfMoeweSitzt(g,-1.2,.9,-.6,1);colliders.push({x:x,z:z,r:1.3})}
    else if(art===2){hfBank(x,z,ry+Math.PI);const q=PP(x,z,ry)(1.8,-.4);hfLaterne(q[0],q[1]);hfGras(PP(x,z,ry)(-1.8,-.3)[0],PP(x,z,ry)(-1.8,-.3)[1],.9)}
    else{box(2,.9,.9,0x6a6e72,0,.45,0,g,true);box(2.1,.08,1,0x9a6a3a,0,.94,0,g);box(.3,.3,.3,0xc8342a,-.6,1.13,0,g);cyl(.12,.5,0x2a6ab8,.5,1.23,0,g);box(.6,.12,.15,0x8a8e92,.1,1.04,.2,g);sperrKasten(x,z,2.2,1.1,ry)}
    k++}window.__wfZk=k}
  window.__wfZw=L.length}

function etappeWE(){if(!SV_GEO.wfGlF){const a=new THREE.TorusGeometry(.25,.07,4,8);a.scale(1.5,1,1);const b=a.clone();a.rotateX(1.5708);SV_GEO.wfGlF=a;SV_GEO.wfGlS=b}
  [ortTrockendock,ortHelling,ortSchrauben,ortVersuchsbecken,ortSegelmacherei,ortTaucherstation].forEach(f=>{try{f()}catch(e){console.error('Fehler in '+f.name+':',e)}});WF_GANG.forEach(q=>hfGang(q.x,q.z,q.h));try{wfZwischen()}catch(e){console.error('Fehler in wfZwischen:',e)}}
/*@@TEILE-ENDE@@*/
/* ==================== Etappe 4: Landschaft je Gebiet, Kleinteile, Rand ==================== */
const SGX0=-212,SGZ0=-306,SGW=226,SGH=254,SG=new Uint8Array(SGW*SGH);
function sgMark(x,z,r){const i0=Math.max(0,Math.floor((x-r-SGX0)/2)),i1=Math.min(SGW-1,Math.ceil((x+r-SGX0)/2)),j0=Math.max(0,Math.floor((z-r-SGZ0)/2)),j1=Math.min(SGH-1,Math.ceil((z+r-SGZ0)/2));for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const cx=i*2+SGX0,cz=j*2+SGZ0;if((cx-x)*(cx-x)+(cz-z)*(cz-z)<=r*r)SG[j*SGW+i]=1}}
function sgFrei(x,z){const i=Math.round((x-SGX0)/2),j=Math.round((z-SGZ0)/2);return i>=0&&i<SGW&&j>=0&&j<SGH&&!SG[j*SGW+i]}
const TH={};function thFrei(x,z,d){const i=Math.floor(x/8),j=Math.floor(z/8);for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++){const l=TH[(i+a)+'|'+(j+c)];if(l)for(let k=0;k<l.length;k++){const q=l[k];if((q[0]-x)*(q[0]-x)+(q[1]-z)*(q[1]-z)<d*d)return false}}return true}
function thSet(x,z){const k=Math.floor(x/8)+'|'+Math.floor(z/8);(TH[k]=TH[k]||[]).push([x,z])}
/* Blick auf einen Ort frei halten: Stelle liegt vor dem Eingang (bis 24 vor dem Rand, nach vorn breiter) */
function vorOrt(x,z,rand){return Math.abs(x)<17&&z>146||EXTRAZONEN.some(e=>{const d={S:[0,1],N:[0,-1],O:[1,0],W:[-1,0]}[e.t],dx=x-e.x,dz=z-e.z,v=dx*d[0]+dz*d[1],q=Math.abs(dx*d[1]-dz*d[0]);return v>e.r*.5&&v<e.r+24&&q<e.r*.8+(rand||0)})}
function sgFrei2(x,z){return EXTRAZONEN.every(e=>Math.hypot(x-e.x,z-e.z)>e.r+2)}
/* Bäume je Gebiet: Linden und Ahorn (rund), an den Becken Pappeln, in der Speicherstadt wenige, am Binnenhafen Weiden; grün, Sommer */
function gebBaum(x,z,geb,s,r){if(vorOrt(x,z,1))return;r=r==null?rnd():r;s=s||1;
  if(geb==='SB'||geb==='GS'){if(r<.35)baum(x,z,5,s,0x5aa04a);else if(r<.55)baum(x,z,3,s);else baum(x,z,0,s)}
  else if(geb==='CT'||geb==='WE'||geb==='FI'){if(r<.5)hfPappel(x,z,s);else baum(x,z,1,s)}
  else if(geb==='SI'){if(r<.3)baum(x,z,2,s*.9);else baum(x,z,0,s)}
  else{if(r<.6)baum(x,z,0,s);else baum(x,z,1,s)}thSet(x,z)}
/* Pyramidenpappel (schmal und hoch); Busch und Gras (grün) */
function hfPappel(x,z,s){s=s||1;inst('cyl',x,2*s,z,.28*s,4*s,.28*s,0x6a5a44);inst('sph',x,6.4*s,z,1.5*s,4.6*s,1.5*s,0x3f8a3a);inst('blm',x+.4*s,8.6*s,z,1*s,2.2*s,1*s,0x4a9a44);if(KREISE)kreis(x,z,.45*s)}
function hfBusch(x,z,s,k){s=s||1;const c=[0x3f8a3a,0x4a9a44,0x357a34][k==null?Math.abs(Math.round(x+z))%3:k];inst('sphT',x,.6*s,z,1.1*s,.85*s,1.1*s,c,x);inst('blm',x+.5*s,.8*s,z+.2*s,.7*s,.6*s,.7*s,dk(c,1.15))}
function hfGras(x,z,h){h=h||.8;inst('con',x,h/2,z,.12,h,.12,[0x5a9a3a,0x6aaa44,0x4f8f34][Math.abs(Math.round(x*3+z*7))%3])}
const BACHTEICHE=[];
function fuellen(){
  let ns=27162026;const nr=()=>{ns=(ns*16807)%2147483647;return(ns-1)/2147483646};
  const belegt=[],zaehl={},ORTE2=EXTRAZONEN.concat([{x:BHF.x,z:184,r:18},{x:0,z:TORZ,r:12}],BACHTEICHE);
  const platz=(x,z,r)=>z>TORZ+5+r*.5&&z<GRENZE.z1-8-r*.5&&x>GRENZE.x0+4+r&&x<GRENZE.x1-4-r&&wegAbstand(x,z)>r+.8&&!imSee(x,z,r+2.5)&&!ORTE2.some(e=>Math.hypot(e.x-x,e.z-z)<e.r+r*.8)&&!belegt.some(b=>Math.hypot(b[0]-x,b[1]-z)<b[2]+r*.9)&&
    !BACHS.some(s=>s.some(q=>Math.hypot(q[0]-x,q[1]-z)<r+2.4))&&!colliders.some(c=>Math.hypot(c.x-x,c.z-z)<c.r+r*.75)&&!sperrKaesten.some(k=>Math.hypot(k.x-x,k.z-z)<Math.hypot(k.hb,k.ht)+r*.8)&&!sperrLinien.some(q=>{const vx=q.x2-q.x1,vz=q.z2-q.z1,l=vx*vx+vz*vz||1;let t=((x-q.x1)*vx+(z-q.z1)*vz)/l;t=t<0?0:t>1?1:t;return Math.hypot(x-q.x1-vx*t,z-q.z1-vz*t)<r*.8});
  const streu=(x,z,r,n,fn)=>{for(let i=0;i<n;i++){const a=nr()*6.283,q=Math.sqrt(nr())*r;fn(x+Math.cos(a)*q,z+Math.sin(a)*q,i)}};
  const ring=(x,z,r0,r1,n)=>{for(let i=0;i<n;i++){const a=nr()*6.283,q=r0+nr()*(r1-r0);hfGras(x+Math.cos(a)*q,z+Math.sin(a)*q,.6+nr()*.5)}};
  const lok=(x,z)=>{const r=zumWeg(x,z),c=Math.cos(r),s=Math.sin(r);return{r,P:(a,b)=>[x+a*c+b*s,z-a*s+b*c]}};
  const ALLE='LSCWFIBG';
  const T=[
   /* Name, Radius, Mindestabstand gleicher Art, Gebiete (L Landungsbrücken, S Speicherstadt, C Container, W Werft, F Fischerei, I Sicherheit, B Binnenhafen, G Geschichte), Bauplan */
   ['haeuser',9,30,'LSGBIF',(x,z,k)=>{const L=lok(x,z),g=grp(x,0,z);g.rotation.y=L.r;const n=2+(k%2);for(let i=0;i<n;i++){const w=5+nr()*2.4,st=2+(nr()<.3?1:0);hfHaus(g,-(n-1)*3.2+i*6.4,-1.6,w,5.2,{stock:st,farbe:[HFF.ziegel,HFF.ziegelH,0xb8a088,0x9a3a2a][(k+i)%4],dach:[HFF.kupfer,0x6a3a2a,0x4a4a52][(k+i)%3],giebel:(k+i)%3!==2})}
     sperrKasten(x+Math.sin(L.r)*-1.6,z+Math.cos(L.r)*-1.6,n*6.4,5.6,L.r);for(let i=0;i<n;i++){const p=L.P(-(n-1)*3.2+i*6.4+2,2.2);inst('sphT',p[0],.5,p[1],.9,.6,.7,0x4f8a3e)}ring(x,z,6,9,8)}],
   ['lager',6,30,'CWFSB',(x,z,k)=>{const L=lok(x,z),g=grp(x,0,z);g.rotation.y=L.r+(k%3)*.3;for(let i=0;i<5;i++)for(let j=0;j<(i%2?2:3);j++)box(1.2,1,1.2,[0xa8743f,0x8a6030,0xb88850][(i+j)%3],-2.4+i*1.2,.5+j*1,-.8+(j%2)*.2,g,true);for(let i=0;i<4;i++){cyl(.5,1.2,[HFF.rot,HFF.marine,0x2f8a4a,HFF.gelb][(i+k)%4],-1.8+i*1.2,.6,1.4,g,true)}
     const p=grp(2.8,0,1.6,g);box(1.4,1,2,HFF.gelb,0,.9,0,p);box(1.2,1,.1,HFF.glas,0,1.9,.2,p);[-.7,.7].forEach(q=>{const c=cyl(.36,.3,0x1a1a1e,q,.36,.85,p);c.rotation.x=Math.PI/2;const d=cyl(.36,.3,0x1a1a1e,q,.36,-.85,p);d.rotation.x=Math.PI/2});[-.3,.3].forEach(q=>box(.08,2.6,.08,0x2a2a2e,q,1.4,-1.05,p));box(.9,.06,1,0x2a2a2e,0,.2,-1.5,p);
     sperrKasten(x,z,7,4.4,L.r+(k%3)*.3);ring(x,z,4,6,6)}],
   ['containerstapel',8,40,'CWB',(x,z,k)=>{const L=lok(x,z),g=grp(x,0,z);g.rotation.y=L.r+Math.PI/2;for(let i=0;i<3;i++)for(let j=0;j<1+((i+k)%3);j++)hfContainer(g,0,j*2.62,-2.7+i*2.7,HFB[(i*3+j+k)%8],0,true);sperrKasten(x,z,12.4,8.4,L.r+Math.PI/2)}],
   ['bootslager',6,60,'WFIGSB',(x,z,k)=>{const L=lok(x,z),g=grp(x,0,z);g.rotation.y=L.r;for(let i=0;i<2;i++){const b=grp(-2.2+i*4.4,1,0,g);b.rotation.y=Math.PI/2;hfRumpf(b,5,1.8,.8,HFB[(k+i*3)%8],0xf6f6f2);[-1.4,1.4].forEach(q=>{box(.2,1,1.8,HFF.holzD,-2.2+i*4.4,.5,q,g)})}sperrKasten(x,z,9,6,L.r);ring(x,z,4,6,6)}],
   ['bojen',4.6,70,'IFW',(x,z,k)=>{for(let i=0;i<4;i++){const a=i*1.57+nr(),q=i?2.4:0,g=grp(x+Math.cos(a)*q,0,z+Math.sin(a)*q),f=i%2?HFF.rot:0x2f8a4a;cyl(.9,1.2,f,0,.6,0,g,true);cone(.9,1.6,f,0,2,0,g);box(.3,.6,.3,0x2a2a2e,0,3.1,0,g);kreis(g.position.x,g.position.z,1)}ring(x,z,3.6,5,6)}],
   ['baumgruppe',7,22,ALLE,(x,z)=>{const n=2+Math.floor(nr()*3),g=gebAn(x,z);for(let i=0;i<n;i++){const a=i*2.3+nr(),q=i?4.2+nr()*2:0;gebBaum(x+Math.cos(a)*q,z+Math.sin(a)*q,g,.8+nr()*.35,nr())}streu(x,z,6,8,(a,b)=>{if(nr()<.4)hfBusch(a,b,.7+nr()*.4);else hfGras(a,b,.7+nr()*.5)})}],
   ['picknick',4.6,60,'LSGB',(x,z,k)=>{const L=lok(x,z);tisch(x,z,L.r);hfBank(L.P(0,1.6)[0],L.P(0,1.6)[1],L.r+Math.PI);const m=hfMensch(L.P(.4,1.6)[0],L.P(.4,1.6)[1],L.r+Math.PI,k+2,{sitzt:1,y:.67,s:k%2?1:1.3},scene);ring(x,z,2.6,4.4,8)}],
   ['blumenwiese',4.4,26,ALLE,(x,z)=>{streu(x,z,4,14,(a,b,i)=>{if(i%3)blumeI(a,b);else hfGras(a,b,.6+nr()*.4)});hfBusch(x,z,.8)}],
   ['buschgruppe',3.4,11,ALLE,(x,z)=>{hfBusch(x,z,1+nr()*.5);streu(x,z,3,5,(a,b)=>hfGras(a,b,.6+nr()*.5))}],
   ['grasinsel',3.4,8,ALLE,(x,z)=>{streu(x,z,3.6,12,(a,b)=>hfGras(a,b,.5+nr()*.6));if(nr()<.25)inst('sphT',x,.3,z,.7,.5,.6,0x9a948a)}]];
  const HOCH=['baumgruppe','haeuser','containerstapel'];
  const KURZ={LB:'L',SP:'S',CT:'C',WE:'W',FI:'F',SI:'I',SB:'B',GS:'G'};
  let k=0;
  for(const[name,r,ab,gb,fn] of T){zaehl[name]=[];const off=nr()*5;for(let z=TORZ+6+off;z<GRENZE.z1;z+=5)for(let x=GRENZE.x0+4+off;x<GRENZE.x1;x+=5){const xx=x+(nr()-.5)*3.6,zz=z+(nr()-.5)*3.6;if(gb.indexOf(KURZ[gebAn(xx,zz)])<0||zaehl[name].some(q=>Math.hypot(q[0]-xx,q[1]-zz)<ab)||!platz(xx,zz,r)||HOCH.indexOf(name)>=0&&vorOrt(xx,zz,r*.6)||(name==='haeuser'||name==='containerstapel')&&Math.hypot(xx,zz-TORZ)<40)continue;fn(xx,zz,k++);belegt.push([xx,zz,r]);zaehl[name].push([xx,zz])}}
  window.__fuellen=Object.fromEntries(Object.entries(zaehl).map(e=>[e[0],e[1].length]));
  /* Gras an den Wegrändern */
  NETZ.forEach((q,w)=>{for(let i=3;i<q.s.length-3;i+=3){const a=q.s[i-1],b=q.s[i+1],p=q.s[i],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,sd=(i/3+w)%2?1:-1,x=p[0]-(b[1]-a[1])/l*sd*(q.w/2+1),z=p[1]+(b[0]-a[0])/l*sd*(q.w/2+1);
    if(z<TORZ+4||wegAbstand(x,z)<.4||imSee(x,z,1.5)||ORTE2.some(e=>Math.hypot(e.x-x,e.z-z)<e.r))continue;for(let j=0;j<2;j++)hfGras(x+(nr()-.5)*1.3,z+(nr()-.5)*1.3,.5+nr()*.4)}});
}
function etappe4(){try{hfUferFrei()}catch(e){console.error('Fehler in hfUferFrei:',e)}
  let ns=99172026;const nr=()=>{ns=(ns*16807)%2147483647;return(ns-1)/2147483646};
  /* ---- Sperr-Raster: Wege, Orte, Eingang, Festplatz, Wasser ---- */
  WEGE.forEach(s=>s.forEach(q=>sgMark(q[0],q[1],4.4)));EXTRAZONEN.forEach(e=>sgMark(e.x,e.z,e.r+3));sgMark(BHF.x,186,18);sgMark(FEST.x,FEST.z,28);for(let z=TORZ-30;z<TORZ+12;z+=2)sgMark(0,z,6);
  WL.forEach((q,k)=>BACHS[k].forEach(p=>sgMark(p[0],p[1],q.w/2+3.2)));for(let x=GRENZE.x0;x<=GRENZE.x1;x+=2)for(let z=GRENZE.z0;z<=GRENZE.z1;z+=2)if(imSee(x,z,5))sgMark(x,z,1);
  /* ---- Boden: hellere und dunklere Rasenflecken, gepflasterte Flächen am Wasser ---- */
  for(let i=0;i<260;i++){const x=GRENZE.x0+nr()*(GRENZE.x1-GRENZE.x0),z=TORZ+nr()*(GRENZE.z1-TORZ);const r=4+nr()*8;if(wegAbstand(x,z)<3||imSee(x,z,2)||EXTRAZONEN.some(e=>Math.hypot(x-e.x,z-e.z)<e.r+r))continue;inst('rund',x,.02+(i%3)*.004,z,r,.03,r*(.6+nr()*.5),[0x86b05c,0x78a450,0x8eb866,0x72a04c][i%4],nr()*6)}
  /* ---- Kai: Poller, Leitern, Laternen und Rettungsringe an Strom und Becken; Fleet und Kanal mit Laternen; Fische im Wasser ---- */
  BACHS.forEach((s,k)=>{const w=WL[k].w,breit=w>=20;let n=0;s.forEach((q,i)=>{if(i%(breit?3:5)||i<2||q[0]>232||q[1]<TORZ+4)return;const a=s[Math.max(0,i-1)],c=s[Math.min(s.length-1,i+1)],tx=c[0]-a[0],tz=c[1]-a[1],l=Math.hypot(tx,tz)||1,nx=-tz/l,nz=tx/l;
      [-1,1].forEach(sg=>{const x=q[0]+nx*sg*(w/2+1.2),z=q[1]+nz*sg*(w/2+1.2);if(x>GRENZE.x1-4||imSee(x,z,.3)||wegAbstand(x,z)<2.2||BRUECKEN.some(b=>Math.hypot(x-b[0],z-b[1])<Math.abs(b[2])/2+4)||EXTRAZONEN.some(e=>Math.hypot(x-e.x,z-e.z)<e.r+1.5))return;n++;
        if(breit){if(n%3===0)hfPoller(x,z);else if(n%7===1)hfLaterne(x,z);else if(n%11===5){const r=new THREE.Mesh(new THREE.TorusGeometry(.5,.14,6,12),mat(0xf26a2a));r.position.set(x,.9,z);r.rotation.y=Math.atan2(nx*sg,nz*sg);scene.add(r);cyl(.06,1.6,0x22262a,x,.8,z,scene,true);kreis(x,z,.3)}}
        else if(n%4===0)hfLaterne(x,z);else if(n%4===2)inst('sphT',x,.5,z,.8,.6,.8,0x4f8a3e)})});
    const T=[[]],sperr=p=>EXTRAZONEN.some(e=>HF_EIGEN.indexOf(e.name)>=0&&Math.hypot(p[0]-e.x,p[1]-e.z)<e.r+4);s.forEach((p,i)=>{if(sperr(p)){T.push([]);return}if(i&&Math.hypot(p[0]-s[i-1][0],p[1]-s[i-1][1])>6)T.push([]);T[T.length-1].push(p)});T.forEach(t=>{const fs=t.filter(q=>q[0]<GRENZE.x1-8&&q[1]<196&&q[1]>TORZ);if(fs.length>6&&w<20){const B=pendel(fs,w*.2),n2=fs.length>60?3:2;for(let i=0;i<n2;i++){const f=fischK(scene,[0x8a9a8a,0x7a8a7a,0xa89a70][i%3]);f.scale.setScalar(.5);fahren(f,B,.8+i*.1,i*B.L/n2)}}})});
  /* ---- Binnenhafen: Poller ringsum, Enten ---- */
  SEEN.forEach(E=>{for(let i=0;i<48;i++){const a=i/48*6.283,x=E.x+Math.cos(a)*(E.rx+2.2),z=E.z+Math.sin(a)*(E.rz+2.2);if(wegAbstand(x,z)<2||EXTRAZONEN.some(e=>Math.hypot(x-e.x,z-e.z)<e.r+1))continue;if(i%3===0)hfPoller(x,z)}
    for(let i=0;i<4;i++)streif(ente,bahn(Array.from({length:30},(_,j)=>{const a=-j/30*6.283;return[E.x+Math.cos(a)*E.rx*.55,E.z+Math.sin(a)*E.rz*.5]})),.5,i*4,1.2)});
  /* ---- Kleinteile an Haupt- und Rundwegen: Bänke, Laternen, Blumenkübel, Fahrradständer, Poller, Büsche ---- */
  (function(){const nahe=(x,z)=>EXTRAZONEN.some(e=>Math.hypot(x-e.x,z-e.z)<e.r+3)||Math.hypot(x-BHF.x,z-184)<20;let n=0;
    NETZ.slice(0,1+RINGE.length).forEach((q,w)=>{for(let i=8;i<q.s.length-8;i+=(w?17:12)){const a=q.s[i-2],b=q.s[i+2],p=q.s[i],tx=b[0]-a[0],tz=b[1]-a[1],l=Math.hypot(tx,tz)||1,sd=n%2?1:-1,x=p[0]-tz/l*sd*(q.w/2+1.6),z=p[1]+tx/l*sd*(q.w/2+1.6);n++;
      if(z<TORZ+5||nahe(x,z)||wegAbstand(x,z)<1||imSee(x,z,2)||!sgFrei2(x,z)||colliders.some(c=>Math.hypot(c.x-x,c.z-z)<c.r+1))continue;const rot=Math.atan2(-tz,tx),f=n%6;
      if(f===0)hfBank(x,z,rot+(sd>0?Math.PI:0));else if(f===1)hfLaterne(x,z);else if(f===2)kuebel(x,z);else if(f===3){const g=grp(x,0,z);g.rotation.y=rot;box(2.4,.08,.08,0x22262a,0,.7,0,g);[-1.2,1.2].forEach(q2=>cyl(.04,.7,0x22262a,q2,.35,0,g));[-.8,.8].forEach((q2,j)=>euFahrrad(q2,.5,Math.PI/2,HFB[(n+j)%8],g));sperrKasten(x,z,2.6,1.4,rot)}else if(f===4)hfBusch(x,z,.9);else hfPoller(x,z)}})})();
  /* ---- Gruppen zwischen den Orten ---- */
  fuellen();
  /* ---- kahle Wiesen: Bäume, Büsche, Blumen und eine Picknickecke ---- */
  [[30,-226],[-126,-205],[-172,-30]].forEach((p,k)=>{for(let i=0;i<22;i++){const a=i*2.4+k,q=1.5+Math.sqrt(i/22)*10,x=p[0]+Math.cos(a)*q,z=p[1]+Math.sin(a)*q;if(z<TORZ+5||wegAbstand(x,z)<2.5||imSee(x,z,3)||colliders.some(c=>Math.hypot(c.x-x,c.z-z)<c.r+1.5)||sperrKaesten.some(c=>Math.hypot(c.x-x,c.z-z)<Math.hypot(c.hb,c.ht)+1))continue;if(i%5===0)gebBaum(x,z,gebAn(x,z),.95);else if(i%5===1)hfBusch(x,z,.9);else{blumeI(x,z);hfGras(x+.6,z+.3,.7)}}
    const x=p[0]+3,z=p[1]+2;if(wegAbstand(x,z)>4&&!imSee(x,z,4)){tisch(x,z,0);hfBank(x,z+1.6,Math.PI);hfMensch(x+.4,z+1.6,Math.PI,k+11,{sitzt:1,y:.67,gast:1},scene);hfMensch(x-1.6,z-1.4,.4,k+14,{gast:1,s:1.3},scene);kreis(x-1.6,z-1.4,.5)}});
  /* ---- einzelne Bäume in den Lücken ---- */
  let n=0,t=0;while(n<240&&t++<20000){const x=GRENZE.x0+8+nr()*(GRENZE.x1-GRENZE.x0-16),z=TORZ+6+nr()*(GRENZE.z1-TORZ-16);if(!sgFrei(x,z)||wegAbstand(x,z)<3.5||imSee(x,z,5)||!thFrei(x,z,9))continue;gebBaum(x,z,gebAn(x,z),.85+nr()*.4);n++}
  /* ---- Rand im Westen und Süden: Baumreihe, dahinter eine Häuserzeile aus Backstein ---- */
  for(let z=-300;z<=194;z+=6+nr()*4){const x=GRENZE.x0+3+nr()*3;if(imSee(x,z,3)||!sgFrei2(x,z)||wegAbstand(x,z)<=3)continue;gebBaum(x,z,gebAn(x,z),1+nr()*.3)}
  for(let x=-206;x<=180;x+=7+nr()*4){if(Math.abs(x-BHF.x)<32||imSee(x,197,4)||wegAbstand(x,197)<4)continue;baum(x,196+nr()*3,nr()<.5?0:1,1+nr()*.3)}
  for(let z=-290;z<=200;z+=9){const g=grp(GRENZE.x0-14,0,z);hfHaus(g,0,0,8,8,{stock:3+Math.floor(nr()*3),rot:Math.PI/2,farbe:[HFF.ziegel,HFF.ziegelH,0x9a3a2a][Math.abs(Math.round(z))%3],giebel:nr()<.6,tuer:false})}
  for(let x=-206;x<=190;x+=9){if(Math.abs(x)<26)continue;const g=grp(x,0,GRENZE.z1+14);hfHaus(g,0,0,8,8,{stock:3+Math.floor(nr()*2),farbe:[HFF.ziegel,HFF.ziegelH,0xb8a088][Math.abs(Math.round(x))%3],giebel:nr()<.6,tuer:false})}
  /* ---- Gegenüber am anderen Ufer des Stroms: Kaimauer, Lagerhallen, Containerkräne, Windräder, Deich ---- */
  {const X=244;box(10,1.6,560,HFF.kai,X+2,.8,-40,scene);for(let z=-280;z<=200;z+=28){const g=grp(X+16,0,z+nr()*8);g.rotation.y=-Math.PI/2;const w=14+nr()*8;box(w,7,10,[0xb8bcc0,0x8a9aa8,HFF.ziegel][Math.abs(Math.round(z/28))%3],0,3.5,0,g);deDach(g,0,7,0,w,10,2.4,[0x6a7078,HFF.kupfer][Math.abs(Math.round(z/28))%2],0x8a9aa8)}
    [-150,-90,-30,40,110].forEach((z,i)=>{const g=grp(X+9,0,z);g.rotation.y=-Math.PI/2;[-4,4].forEach(q=>{box(1,20,1,[HFF.rot,0x2f6fd0][i%2],q,10,-3,g);box(1,20,1,[HFF.rot,0x2f6fd0][i%2],q,10,3,g)});box(10,1.4,30,[HFF.rot,0x2f6fd0][i%2],0,20.4,-6,g);box(4,3,4,0xf2f0ea,0,18,0,g)});
    for(let i=0;i<6;i++){const g=grp(X+60+(i%2)*20,0,-250+i*90);cyl(.8,34,0xf2f2ee,0,17,0,g);box(2,2,3,0xf2f2ee,0,34.5,0,g);const r=grp(0,34.5,1.6,g);[0,2.09,4.19].forEach(a=>{const b=box(.8,15,.3,0xf2f2ee,0,7.5,0,grp(0,0,0,r));b.parent.rotation.z=a});bewegt(r,tt=>{r.rotation.z=tt*.5+i})}
    mesh(gDisc,0x6a9a4a,X+40,.04,-40,30,.06,300,scene)}
  /* ---- Kulisse im Norden (hinter dem Tor): Deich mit Schafen, Bäume, Leuchtturm in der Ferne ---- */
  for(let x=-206;x<=180;x+=8){if(Math.abs(x)<30)continue;inst('sphT',x,-2,GRENZE.z0-8,7,6,6,0x6a9a4a)}
  t=0;n=0;while(n<60&&t++<6000){const x=-190+nr()*360,z=GRENZE.z0+8+nr()*(TORZ-GRENZE.z0-12);if(!sgFrei(x,z)||imSee(x,z,4)||!thFrei(x,z,8)||Math.abs(x)<24&&Math.abs(z-FEST.z)<26)continue;baum(x,z,nr()<.5?0:1,.9+nr()*.4);thSet(x,z);n++}
  {const g=grp(150,0,-330);cyl(3,26,0xf2f0ea,0,13,0,g);for(let i=0;i<3;i++)cyl(3.05,3,HFF.rot,0,5+i*7,0,g);cyl(3.4,.6,0x22262a,0,26.3,0,g);cyl(2,3,0xfff2c0,0,28,0,g);cone(2.6,2.4,HFF.rot,0,30.6,0,g)}
  /* ---- Unterwuchs (locker, nur abseits der Wege) ---- */
  const zuf=(fn,anz)=>{let k=0,tt=0;while(k<anz&&tt++<anz*14){const x=GRENZE.x0+6+nr()*(GRENZE.x1-GRENZE.x0-12),z=TORZ+5+nr()*(GRENZE.z1-TORZ-14);if(!sgFrei(x,z)||wegAbstand(x,z)<1.5||imSee(x,z,2))continue;fn(x,z);k++}};
  zuf((x,z)=>hfGras(x,z,.5+nr()*.6),1400);zuf((x,z)=>blumeI(x,z,Math.floor(nr()*6)),320);zuf((x,z)=>hfBusch(x,z,.7+nr()*.4),160);zuf((x,z)=>{inst('sphT',x,.2,z,.6+nr()*.5,.4,.5,0x9a948a)},60)}
/* ==================== Etappe 5: Bewegung, Menschen, Schiffe, Finale ==================== */
function wandelt(B,v,ph,i,o){const w=grp(0,0,0);const m=hfMensch(0,0,Math.PI/2,i,Object.assign({},o),w);
  vmVerschm(m.bl);m.bl.userData.frei=1;vmVerschm(m.br);m.br.userData.frei=1;vmVerschm(m.g);
  w.userData.anim=t=>{const q=Math.sin(t*6+ph)*.7;m.bl.rotation.x=q;m.br.rotation.x=-q};fahren(w,B,v,ph*B.L/6.3);return w}
/* Schiff fährt auf dem Strom eine lange Runde (hin auf der einen Seite, zurück auf der anderen) */
function hfStromfahrt(g,x0,x1,z0,z1,v,ph){const P=[];for(let i=0;i<=20;i++)P.push([x0,z0+(z1-z0)*i/20]);for(let i=20;i>=0;i--)P.push([x1,z0+(z1-z0)*i/20]);const B=bahn(P);g.userData.faehrt=1;g.userData.fahrt=1;fahren(g,B,v,B.L*ph);return g}
/* Gemeinsame Runde auf dem Strom: Mitte cx(z) aus dem Stromverlauf, Spur stromab cx-3, stromauf cx+12, Wende mit Halbkreisen */
function hfStromRunde(L,v){const M=BAECHE[0][1],cx=z=>{for(let i=0;i<M.length-1;i++){const a=M[i],b=M[i+1];if(z<=a[1]&&z>=b[1]){const f=(z-a[1])/(b[1]-a[1]);return a[0]+(b[0]-a[0])*f}}return M[M.length-1][0]};
  const Z0=185,Z1=-240,wA=-3,wB=12,rm=(wB-wA)/2,P=[];for(let z=Z0;z>=Z1;z-=5)P.push([cx(z)+wA,z]);for(let i=1;i<12;i++){const a=Math.PI*i/12,m=cx(Z1)+(wA+wB)/2;P.push([m-Math.cos(a)*rm,Z1-Math.sin(a)*rm])}for(let z=Z1;z<=Z0;z+=5)P.push([cx(z)+wB,z]);for(let i=1;i<=12;i++){const a=Math.PI*i/12,m=cx(Z0)+(wA+wB)/2;P.push([m+Math.cos(a)*rm,Z0+Math.sin(a)*rm])}
  const B=bahn(P);L.forEach((g,k)=>{g.userData.faehrt=1;g.userData.fahrt=1;fahren(g,B,v,B.L*k/L.length)});window.__stromRunde=Math.round(B.L)}
function etappe5(){
  let ns=55172026;const nr=()=>{ns=(ns*16807)%2147483647;return(ns-1)/2147483646};
  /* ---- Wolken ---- */
  for(let i=0;i<9;i++){const g=grp(0,50+nr()*10,0);for(let k=0;k<2;k++)sph(1,0xffffff,(k-.5)*4+nr()*2,nr()*1.5,(nr()-.5)*4,g,5+nr()*2,2+nr(),3+nr()*2);const x0=nr()*640,z=-260+nr()*440,v=1.2+nr()*1.4;bewegt(g,t=>{g.position.x=((x0+t*v)%640+640)%640-320;g.position.z=z})}
  /* ---- Möwen kreisen über Wasser und Kai ---- */
  [[150,150,16,14,0,.3],[160,40,20,16,2,-.26],[120,-70,14,13,4,.33],[60,70,12,12,1,.35],[-104,-72,16,15,3,-.25],[150,-150,18,17,2,.3],[20,-60,12,13,1,-.3],[180,-220,22,18,5,.28],[-40,95,12,12,2,.32],[100,120,14,15,4,-.3]].forEach(f=>hfMoewe(f[0],f[1],f[2],f[3],f[4],f[5]));
  /* ---- Menschen auf den Wegen: Gäste, Hafenleute ---- */
  const NS=NETZ.slice(0,1+RINGE.length).map(q=>q.s.filter(p=>p[1]>TORZ+4&&p[1]<GRENZE.z1-8));
  const hw=z0=>NS[0].filter(q=>q[1]<=z0[0]&&q[1]>=z0[1]);
  let k=0;NS.forEach((r,i)=>{if(r.length<8)return;const B=pendel(r,i?1.1:1.3);const anz=i===0?8:(r.length>70?3:2);for(let j=0;j<anz;j++){const q=k*3+j,geb=gebAn(r[0][0],r[0][1]),arb=(geb==='CT'||geb==='WE'||geb==='FI')&&q%3===0;wandelt(B,1.5+((k+j)%3)*.35,j*6.283/anz+i*.7,q,arb?{helm:[HFF.gelb,0xf6f6f2,HFF.orange][q%3],weste:HFF.orange,s:1.3}:{gast:q%3!==1,matrose:q%7===0,s:(k+j)%3?1:1.3,ruck:(k+j)%3?SVB[q%8]:null});k++}});
  /* Schiffskatze Hanne läuft auf dem Hauptweg nahe dem Eingang */
  (function(){const E=pendel(hw([160,104]),2.2),w=grp(0,0,0),q=hanneM(w);q.scale.setScalar(2.2);w.userData.anim=t=>{if(q.userData.anim)q.userData.anim(t);q.position.y=Math.abs(Math.sin(t*4.2))*.12};fahren(w,E,1.2,E.L*.35)})();
  /* ---- Schiffe auf dem Strom (Fahrrinne in der Mitte, weit weg vom Kai) ---- */
  const SF=[];SF.push(hfBarkasse(scene,HFF.marine,6));
  SF.push(hfBarkasse(scene,0x2f6a3a,5));
  SF.push(hfSchlepper(scene));
  SF.push(hfSchlepper(scene));
  {const g=grp(0,0,0);hfRumpf(g,40,9,4,0x2a3a4a,HFF.rot);for(let i=0;i<6;i++)for(let j=0;j<3;j++)hfContainer(g,-14+i*4.8,4+j*2.62,0,HFB[(i+j*2)%8],Math.PI/2,false);box(5,9,8,HFF.weiss,-17,8.5,0,g,true);box(5.2,1.2,8.2,HFF.glas,-17,12,0,g);cyl(.8,4,HFF.rot,-17,14.5,0,g);SF.splice(2,0,g)}
  [[.1,0xf6f6f2],[.6,0xf2c02a]].forEach((q,i)=>{const g=grp(0,0,0);hfRumpf(g,7,2.2,.8,0xf6f6f2,0x1f3a68);cyl(.1,8,0xd8d8d0,.4,4.8,0,g);const s=new THREE.Shape();s.moveTo(0,0);s.lineTo(-3.2,0);s.lineTo(0,6.6);const m=new THREE.Mesh(new THREE.ShapeGeometry(s),new THREE.MeshLambertMaterial({color:q[1],side:THREE.DoubleSide}));m.position.set(.3,1.4,0);g.add(m);bewegt(m,t=>{m.rotation.y=Math.sin(t*.6+i)*.25});SF.splice(i*4,0,g)});
  /* Alle Schiffe der Welt fahren auf EINER Runde hintereinander (gleiches Tempo, gleiche Abstände): stromab westlich, stromauf östlich der Strommitte; so fahren sie nie ineinander */
  hfStromRunde(SF,1.9);
  /* ---- Schmetterlinge, Bienen in den Grünflächen ---- */
  [[-16,126,0xf6d030],[18,128,0xf08a2a],[-120,10,0xffffff],[-80,-150,0xf6d030],[-140,-140,0xf08a2a],[-20,-120,0xffffff],[-60,40,0xf6d030],[-170,60,0xf47ab0]].forEach((f,i)=>falter(f[0],f[1],5,1.5+(i%3)*.4,i*1.7,f[2]));
  [[-20,166],[20,132],[-50,-40],[-150,-20],[-100,140],[-60,-180]].forEach((p,i)=>biene(p[0],p[1],2.5,3.1,i,i%2===1));
  /* ---- Glühwürmchen am Abend (erscheinen beim Finale) ---- */
  (function(){const N=220,pos=new Float32Array(N*3),bas=[];for(let i=0;i<N;i++){const x=(nr()-.5)*120,z=FEST.z-28+nr()*80,y=.6+nr()*6;bas.push([x,y,z,nr()*6,.3+nr()*.5]);pos.set([x,y,z],i*3)}
    const c=document.createElement('canvas');c.width=c.height=32;const cx=c.getContext('2d'),gr=cx.createRadialGradient(16,16,0,16,16,16);gr.addColorStop(0,'rgba(255,255,220,1)');gr.addColorStop(.4,'rgba(255,230,170,.7)');gr.addColorStop(1,'rgba(255,230,170,0)');cx.fillStyle=gr;cx.fillRect(0,0,32,32);
    const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));const pm=new THREE.PointsMaterial({color:0xfff0c0,size:1.6,map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:0}),pt=new THREE.Points(geo,pm);pt.frustumCulled=false;pt.visible=false;scene.add(pt);
    lebendig.push({o:{userData:{anim:t=>{const a=(typeof abend==='number')?abend:0;pt.visible=a>.05;if(!pt.visible)return;pm.opacity=Math.min(1,a)*(.75+Math.sin(t*3)*.25);for(let i=0;i<N;i++){const b=bas[i];pos[i*3]=b[0]+Math.sin(t*b[4]+b[3])*2.5;pos[i*3+1]=b[1]+Math.sin(t*b[4]*1.7+b[3])*.8;pos[i*3+2]=b[2]+Math.cos(t*b[4]+b[3])*2.5}geo.attributes.position.needsUpdate=true}}},ph:0})})();
}
/* Parade beim Finale: Hanne, Matrosinnen und Matrosen, Kinder mit Fahnen und Trommeln, Hafenleute */
function paradeBauen(){const E=p=>{const g=hanneM(p);g.scale.setScalar(3);return g},K=(i,n,o)=>p=>{const w=grp(0,0,0,p),m=hfMensch(0,0,Math.PI/2,i,Object.assign({s:i%3?1.3:1},o||{}),w);if(n%2){const t=grp(0,-.7,.4,m.al);cyl(.3,.6,0x8a5a2a,0,0,0,t);cyl(.31,.05,0xf2e6c8,0,.3,0,t);m.al.rotation.x=-1.2}else{const f=grp(0,-.85,.1,m.ar);cyl(.04,2.2,0xe8d8b0,0,.9,0,f);box(.04,.7,1,HFB[i%8],0,1.7,.5,f);m.ar.rotation.x=-.9;f.rotation.x=.9}
    w.userData.anim=t=>{const q=Math.sin(t*6)*.6;m.bl.rotation.x=q;m.br.rotation.x=-q};return w};
  const liste=[[E,1],[K(1,0,{matrose:1,j:0x1f3a68}),1],[K(2,1),1],[K(3,0,{helm:HFF.gelb,weste:HFF.orange}),1],[K(4,1,{matrose:1,j:0xf6f6f2}),1],[K(5,0),1],[K(6,1,{muetze:HFF.marine,j:HFF.marine}),1],[K(7,0),1],[K(8,1,{matrose:1,j:0x1f3a68}),1],[K(9,0),1],[K(10,1,{helm:0xf6f6f2,weste:HFF.gelb}),1],[K(11,0),1]];
  liste.forEach((f,i)=>{const o=f[0](scene);o.position.set(-20-i*3.8,0,FEST.z+2);o.scale.multiplyScalar(f[1]);parade.push({o,i})})}
function bewegteVerschmelzen(){if(typeof ausgang==='object'&&ausgang.fl)ausgang.fl.forEach(f=>{f.userData.frei=1});const snap=()=>{const M=new Map();scene.traverse(o=>{const m=o.material,e=m&&!Array.isArray(m)?m:null;M.set(o,[o.position.x,o.position.y,o.position.z,o.rotation.x,o.rotation.y,o.rotation.z,o.scale.x,o.scale.y,o.scale.z,o.visible?1:0,e&&e.color?e.color.getHex():0,e?e.opacity:1,e&&e.emissive?e.emissive.getHex():0].join(','))});return M};
  const A=snap();[.31,1.73,3.9,6.27,11.3,17.9].forEach(t=>lebendig.forEach(l=>{try{if(l.o.userData.anim)l.o.userData.anim(t+l.ph)}catch(e){}}));
  const B=snap();let n=0;B.forEach((v,o)=>{if(A.has(o)&&A.get(o)!==v&&!o.userData.keep&&!o.userData.anim){o.userData.frei=1;n++}});
  const L=[];scene.traverse(o=>{if(o!==scene&&!o.isMesh&&o.userData&&(o.userData.keep||o.userData.anim||o.userData.frei)){let d=0;for(let a=o;a;a=a.parent)d++;L.push([d,o])}});
  L.sort((a,b)=>b[0]-a[0]).forEach(q=>vmVerschm(q[1]));
  /* kleine bewegte Teile weit weg von der Spielfigur nicht zeichnen (wie FERNLEBEN der Engine) */
  scene.updateMatrixWorld(true);const schon=new Set();lebendig.forEach(l=>{if(l.o&&l.o.isObject3D)schon.add(l.o)});const R=[],bx=new THREE.Box3(),sp=new THREE.Sphere();
  L.forEach(q=>{const o=q[1];for(let a=o.parent;a&&a!==scene;a=a.parent)if(a.userData&&(a.userData.keep||a.userData.anim||a.userData.frei)||schon.has(a))return;if(schon.has(o))return;bx.setFromObject(o);if(bx.isEmpty())return;bx.getBoundingSphere(sp);if(sp.radius>2.5&&!o.userData.fahrt)return;o.userData.fernR=1;/* je kleiner ein Teil, desto früher aus; Hauptsachen (fahrt) bleiben bis 150 */const f={o,x:sp.center.x,z:sp.center.z,k:o.userData.fahrt?2.4:sp.radius<.35?.62:sp.radius<.8?.78:1,fern:true};let ext=o.visible;Object.defineProperty(o,'visible',{configurable:true,get(){return ext&&f.fern},set(v){ext=v}});R.push(f)});
  let ti=0;lebendig.push({o:{userData:{anim:()=>{if(++ti%6)return;const px=spieler.position.x,pz=spieler.position.z,w=(dist>35?52:58);R.forEach(r=>{r.fern=Math.hypot(r.x-px,r.z-pz)<w*r.k})}}},ph:0});return [n,R.length]}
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
  let ti=0;lebendig.push({o:{userData:{anim:()=>{if(++ti%5)return;const px=spieler.position.x,pz=spieler.position.z,w=(dist>35?78:88);B.forEach(r=>{const v=Math.hypot(r.x-px,r.z-pz)<(r.kl?Math.min(w,r.r+22):w);if(r.o.visible!==v)r.o.visible=v})}}},ph:0});
  window.__personenZellen=[B.length,alt.length];
  /* nach dem Aufbau (erstes Bild): weit ausgedehnte flache Teile (Wegstreifen, Ränder) gleicher Farbe zu je einem Teil verschmelzen */
  let fertig=0;lebendig.push({o:{userData:{anim:()=>{if(fertig++!==2)return;breiteZusammen();fernAusblenden();nebelAusblenden();ruhigeGrenze();if(window.__statisch&&window.__personenStatisch)window.__personenStatisch.forEach(q=>window.__statisch.push(q))}}},ph:0})}
function breiteZusammen(){const tr=g=>(g.index?g.index.count:g.attributes.position.count)/3,gr={};
  scene.children.slice().forEach(o=>{if(!o.isMesh||o.isInstancedMesh||!o.visible||o.userData.keep||o.userData.anim||o.userData.frei||o.children.length)return;const g=o.geometry,m=o.material;if(Array.isArray(m)||!g.attributes.normal||g.attributes.color||tr(g)>3000)return;
    if(!g.boundingSphere)g.computeBoundingSphere();if(g.boundingSphere.radius<40)return;const k=m.uuid+'|'+(o.castShadow?1:0)+(o.receiveShadow?1:0)+'|'+(g.attributes.color?1:0)+'|'+(g.attributes.uv?1:0)+'|'+o.renderOrder;(gr[k]=gr[k]||[]).push(o)});
  let n=0;for(const k in gr){const L=gr[k];if(L.length<2)continue;const geos=L.map(o=>{o.updateMatrixWorld(true);const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();g.applyMatrix4(o.matrixWorld);return g});
    const names=['position','normal'].concat(geos[0].attributes.color?['color']:[]).concat(geos[0].attributes.uv?['uv']:[]);if(!geos.every(g=>names.every(a=>g.attributes[a])))continue;
    const G=new THREE.BufferGeometry();names.forEach(a=>{const it=geos[0].attributes[a].itemSize;let len=0;geos.forEach(g=>len+=g.attributes[a].array.length);const A=new Float32Array(len);let off=0;geos.forEach(g=>{A.set(g.attributes[a].array,off);off+=g.attributes[a].array.length});G.setAttribute(a,new THREE.BufferAttribute(A,it))});
    G.computeBoundingSphere();const o0=L[0],mm=new THREE.Mesh(G,o0.material);mm.castShadow=o0.castShadow;mm.receiveShadow=o0.receiveShadow;mm.renderOrder=o0.renderOrder;scene.add(mm);L.forEach(o=>{scene.remove(o);});geos.forEach(g=>g.dispose());n+=L.length-1}
  window.__breit=n}
/* Umherziehende Dinge (Drachen, Falter, Boote) an der Sichtgrenze: erst 5 weiter draußen wieder ausblenden, sonst flackern sie */
function ruhigeGrenze(){const W=new THREE.Vector3(),A=new THREE.Vector3();let n=0;lebendig.forEach(l=>{const g=l.o;if(!g.isObject3D||g.parent!==scene||!g.userData.anim)return;A.copy(g.position);let zieht=false;[3,11,23].forEach(t=>{g.userData.anim(t);if(g.position.distanceTo(A)>.5)zieht=true});if(!zieht)return;n++;
  l.o={userData:{anim:t=>{g.getWorldPosition(W);const v=Math.hypot(W.x-spieler.position.x,W.z-spieler.position.z)<(dist>35?60:72)+(g.visible?5:0);if(g.visible!==v)g.visible=v;if(v)g.userData.anim(t)}}}});window.__ruhig=n}
/* Dunst: ab 235 ist alles in Dunstfarbe; feste Blöcke dahinter nicht zeichnen (zusätzlich aus, wie fernAusblenden) */
function nebelAusblenden(){const F=[];scene.children.forEach(o=>{if(!o.isMesh||o.isInstancedMesh||o.userData.keep||o.userData.anim||!o.frustumCulled)return;const g=o.geometry;if(!g.boundingSphere)g.computeBoundingSphere();const c=g.boundingSphere.clone().applyMatrix4(o.matrixWorld);if(c.radius>95)return;const f={x:c.center.x,z:c.center.z,r:c.radius,nah:true};let ext=o.visible;Object.defineProperty(o,'visible',{configurable:true,get(){return ext&&f.nah},set(v){ext=v}});F.push(f)});
  let ti=0;lebendig.push({o:{userData:{anim:()=>{if(++ti%5)return;const px=camera.position.x,pz=camera.position.z;F.forEach(f=>{f.nah=Math.hypot(f.x-px,f.z-pz)-f.r<236})}}},ph:0});window.__nebel=F.length}
/* kleine bewegte Dinge (Karren, Boote, Arme, Werkzeuge) weit weg von der Spielfigur nicht zeichnen; sichtbar nur, wenn auch alle anderen Regeln sichtbar sagen (sonst Flackern auf dem iPad, 06.12.) */
/* Tiere zwischen den Orten (fuellen) weit weg von der Kamera nicht zeichnen; einzige Regel für ihre Sichtbarkeit */
function svTiereFern(){const F=[];scene.children.forEach(o=>{if(!o.userData.fernTier)return;const f={o,nah:true};let ext=o.visible;Object.defineProperty(o,'visible',{configurable:true,get(){return ext&&f.nah},set(v){ext=v}});F.push(f)});
  let ti=0;lebendig.push({o:{userData:{anim:()=>{if(++ti%6)return;const px=camera.position.x,pz=camera.position.z;F.forEach(f=>{f.nah=Math.hypot(f.o.position.x-px,f.o.position.z-pz)<(f.o.scale.x>1.2?150:115)})}}},ph:0});window.__tiereFern=F.length}
function fernAusblenden(){const W=window.__weltTeile||new Set(),leb=new Set(),bx=new THREE.Box3(),sp=new THREE.Sphere(),F=[];lebendig.forEach(l=>{if(l.o&&l.o.isObject3D)leb.add(l.o)});
  scene.updateMatrixWorld(true);scene.children.forEach(o=>{if(!W.has(o)||leb.has(o)||o.isInstancedMesh||o.userData.fernR||(typeof besucher!=='undefined'&&besucher.some(b=>b.g===o))||o.userData.person||(typeof ausgang==='object'&&ausgang.g===o)||!o.visible)return;bx.setFromObject(o);if(bx.isEmpty())return;bx.getBoundingSphere(sp);if(sp.radius>30||sp.center.y>18)return;const f={o,dx:sp.center.x-o.position.x,dz:sp.center.z-o.position.z,r:sp.radius,weit:o.userData.fahrt?2.4:1,fern:true};let ext=o.visible;Object.defineProperty(o,'visible',{configurable:true,get(){return ext&&f.fern},set(v){ext=v}});F.push(f)});
  let ti=0;lebendig.push({o:{userData:{anim:()=>{if(++ti%6)return;const px=spieler.position.x,pz=spieler.position.z,w=(dist>35?48:58);F.forEach(f=>{f.fern=Math.hypot(f.o.position.x+f.dx-px,f.o.position.z+f.dz-pz)-f.r<w*f.weit})}}},ph:0});window.__fern=F.length}
/* Leistung: kleine feste Dinge (Geschirr, Knäufe, Blüten, Obst) je Zelle zu einem Block ohne Schatten verschmelzen; nur in der Nähe zeichnen */
/* mittel=1: zweite Stufe für mittelgroße Teile (Fenster, Türen, Balken, Stufen), mit Schatten, bis 115 Abstand zur Kamera */
function kleinZellen(mittel){scene.updateMatrixWorld(true);const Z=mittel?55:45,gr={},alt=[],v=new THREE.Vector3(),sc=new THREE.Vector3(),PS=window.__personenStatisch||[],PR=/pruefung/.test(location.search),frei=o=>o.userData&&(o.userData.keep||o.userData.anim||o.userData.frei||o.userData.person||o.userData.fernR);
  scene.traverse(m=>{if(!m.isMesh||m.isInstancedMesh||m.children.length||!m.visible)return;const mt=m.material;if(Array.isArray(mt)||!mt.isMeshLambertMaterial||mt.transparent||mt.map||mt.vertexColors||!mt.color||(mt.emissive&&mt.emissive.getHex()))return;for(let a=m;a&&a!==scene;a=a.parent)if(frei(a)||!a.visible)return;
    const g0=m.geometry;if(!g0.attributes.normal)return;if(!g0.boundingSphere)g0.computeBoundingSphere();m.getWorldScale(sc);/* Buchstaben, Ziffern und Rechenzeichen: eigener Block je Zelle, der nie nach Entfernung verschwindet (sonst fehlen von weitem einzelne Zeichen und Wörter oder Rechnungen werden falsch) */
    const zei=g0.userData.zeichen||m.userData.zeichen;if(zei&&!mittel)return;if(!zei&&g0.boundingSphere.radius*Math.max(sc.x,sc.y,sc.z)>(mittel?1.7:g0===gBox?.75:.5))return;m.getWorldPosition(v);if(!mittel&&v.y>7||v.z<TORZ)return;
    const g=g0.clone();g.applyMatrix4(m.matrixWorld);if(PR&&/^(Box|Cylinder)(Buffer)?Geometry$/.test(g0.type)){g0.computeBoundingBox();const bb=g0.boundingBox,ww=bb.clone().applyMatrix4(m.matrixWorld);if(!(ww.max.y<.23||ww.min.y>1.2))PS.push({w:ww,bb:bb.clone(),inv:new THREE.Matrix4().copy(m.matrixWorld).invert(),farbe:mt.color.getHexString()})}
    const k=Math.floor(v.x/Z)+'|'+Math.floor(v.z/Z)+(zei?'|t':mittel&&m.castShadow?'|s':'');(gr[k]=gr[k]||[]).push([g,mt.color]);alt.push(m)});
  const B=[];for(const k in gr){const L=gr[k];let nv=0,ni=0;L.forEach(q=>{const c=q[0].attributes.position.count;nv+=c;ni+=q[0].index?q[0].index.count:c});const P=new Float32Array(nv*3),N=new Float32Array(nv*3),C=new Float32Array(nv*3),I=new Uint32Array(ni);let vo=0,io=0;
    L.forEach(q=>{const g=q[0],c=g.attributes.position.count;P.set(g.attributes.position.array,vo*3);N.set(g.attributes.normal.array,vo*3);for(let i=0;i<c;i++){C[(vo+i)*3]=q[1].r;C[(vo+i)*3+1]=q[1].g;C[(vo+i)*3+2]=q[1].b}if(g.index){const ix=g.index.array;for(let j=0;j<ix.length;j++)I[io+j]=ix[j]+vo;io+=ix.length}else{for(let j=0;j<c;j++)I[io+j]=vo+j;io+=c}vo+=c;g.dispose()});
    const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(P,3));G.setAttribute('normal',new THREE.BufferAttribute(N,3));G.setAttribute('color',new THREE.BufferAttribute(C,3));G.setIndex(new THREE.BufferAttribute(I,1));G.computeBoundingSphere();
    const mm=new THREE.Mesh(G,window.__VMAT=window.__VMAT||new THREE.MeshLambertMaterial({vertexColors:true}));if(k.slice(-2)==='|s')mm.castShadow=true;mm.userData.keep=1;scene.add(mm);if(k.slice(-2)==='|t')continue;mm.userData.fernR=1;const b=G.boundingSphere;B.push({o:mm,x:b.center.x,z:b.center.z,r:b.radius})}
  alt.forEach(m=>{if(m.parent)m.parent.remove(m)});
  let ti=0;lebendig.push({o:{userData:{anim:()=>{if(++ti%5)return;const o=mittel?camera:spieler,px=o.position.x,pz=o.position.z;B.forEach(q=>{const n=Math.hypot(q.x-px,q.z-pz)-q.r<(mittel?115:dist>35?30:45);if(q.o.visible!==n)q.o.visible=n})}}},ph:0});window.__kleinZellen=[B.length,alt.length]}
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
gSph.copy(new THREE.SphereGeometry(1,9,6));svGeosBauen();gCyl.copy(new THREE.CylinderGeometry(1,1,1,8));gCone.copy(new THREE.ConeGeometry(1,1,7));
FARBEN={boden:0x7fa856,pfad:0xb4aea4,platz:0xc4beb2,gehege:0x8eb866};
if(scene.fog){scene.fog.near=70;scene.fog.far=235}
etappe1();
/* Gebiete: ein Fehler in einem Gebiet hält die anderen nicht auf (Meldung in der Konsole) */
['etappeLB','etappeSP','etappeCT','etappeWE','etappeFI','etappeSI','etappeSB','etappeGS','etappe4','etappe5'].forEach(n=>{if(typeof window[n]==='function'){try{window[n]()}catch(e){console.error('Fehler in '+n+':',e)}}});
spotWasser();
instFlush();
kleinteileVereinfachen();
bewegteVerschmelzen();
personenZellen();
kleinZellen();
kleinZellen(1);
svTiereFern();
window.__weltTeile=new Set(scene.children);
}

