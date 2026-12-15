/* Welt: Savanne und Safari (Kennwort savanne). Fest, gehostet. Enthält nur Daten und Bauanleitungen; die Engine (engine.js) ruft weltBauen() auf. */
/* 26. Welt (begonnen 15.12.2026). Orteliste von der Lehrkraft freigegeben; Entwurf entwuerfe/savanne-karte.py, Daten mit entwuerfe/savanne-nach-js.py. Acht Gebiete: Ankunft, Am Wasserloch, Grasland, Felsen und Raubkatzen, Kleine Welt, Fluss und Sumpf, Dorf, Forschung und Schutz. Warmer Nachmittag in Ostafrika. Tiere friedlich (keine Jagd, kein Fressen anderer Tiere), keine Waffen, auch die Ranger nicht. */
/* Schilder: keine Hinweisschilder; keine runden orangen Zahlen (so sehen die Rätsel-Schilder aus). */
const SCHILDER=['Ausgang','Geschafft!'];
const WEGMAX=0;
const MASKOTTCHEN='Erdmännchen Emil';
const WELTORT='in der Savanne';
const START={x:0,z:172};
const VERTEXFARBEN=true,MERGEZELLE=75,FERNBESUCHER=60,FERNLEBEN=62;
const ZOOMMAX=45;
/* Sammelstücke: 25 mögliche Verstecke der 5 Edelsteine (mit werkzeuge/_verstecke.js gesucht und geprüft) */
const SAMMELPOOL=[
  {x:-147,z:176,ort:'Gazellen- und Antilopenwiese'},
  {x:182,z:-175,ort:'Maisfelder und Gemüsegärten'},
  {x:-185,z:-202,ort:'Forschungscamp mit Zelten'},
  {x:173,z:136,ort:'Webervogel-Baum'},
  {x:25,z:1,ort:'Vogelufer mit Flamingos und Marabus'},
  {x:19,z:-168,ort:'Tierärztin mit Station'},
  {x:14,z:187,ort:'Tor zum Nationalpark'},
  {x:-140,z:23,ort:'Furt der großen Tierwanderung'},
  {x:166,z:9,ort:'Flusspferd-Bucht'},
  {x:-85,z:-102,ort:'Löwenfelsen'},
  {x:80,z:-87,ort:'Kleiner Wasserfall'},
  {x:80,z:103,ort:'Chamäleon-Busch'},
  {x:-33,z:80,ort:'Schlammsuhle der Warzenschweine'},
  {x:-63,z:-220,ort:'Startplatz für Heißluftballons'},
  {x:-184,z:-51,ort:'Leopard im Wurstbaum'},
  {x:184,z:-73,ort:'Papyrus-Sumpf mit Schuhschnabel'},
  {x:86,z:-211,ort:'Kiosk mit Solarladestation'},
  {x:-191,z:82,ort:'Büffelherde'},
  {x:-189,z:-126,ort:'Geierfelsen'},
  {x:-52,z:141,ort:'Ranger-Station mit Funkmast'},
  {x:-131,z:92,ort:'Schutzgebiet der Nashörner'},
  {x:29,z:72,ort:'Beobachtungshütte am Wasserloch'},
  {x:108,z:-139,ort:'Brunnen mit Handpumpe'},
  {x:-84,z:-161,ort:'Höhle mit alten Felsbildern'},
  {x:-120,z:-217,ort:'Waisenhaus für Elefantenbabys'}
];
const BEREICHE={
  eingang:{name:'Tor zum Nationalpark',x:0,z:184,plaetze:[]}
};
/* 47 Orte in 8 Gebieten (t = Seite des Eingangs: S, N, O, W; geb = Gebiet) */
const EXTRAZONEN=[
  {name:'Ranger-Station mit Funkmast',x:-36,z:146,r:14,t:'S',geb:'AN'},{name:'Besucherzentrum mit Wand der Tierspuren',x:40,z:150,r:14,t:'W',geb:'AN'},{name:'Platz der Safari-Jeeps',x:-34,z:105,r:14,t:'S',geb:'AN'},{name:'Aussichtsturm aus Holz',x:36,z:108,r:12,t:'S',geb:'AN'},
  {name:'Elefantenfamilie beim Baden',x:-50,z:32,r:16,t:'S',geb:'WL'},{name:'Zebras und Gnus beim Trinken',x:70,z:34,r:15,t:'W',geb:'WL'},{name:'Vogelufer mit Flamingos und Marabus',x:12,z:4,r:13,t:'W',geb:'WL'},{name:'Beobachtungshütte am Wasserloch',x:42,z:74,r:12,t:'S',geb:'WL'},{name:'Schlammsuhle der Warzenschweine',x:-20,z:73,r:12,t:'W',geb:'WL'},
  {name:'Giraffenhain mit Schirmakazien',x:-88,z:150,r:16,t:'W',geb:'GL'},{name:'Gazellen- und Antilopenwiese',x:-140,z:166,r:15,t:'W',geb:'GL'},{name:'Straußenfamilie mit Nest',x:-186,z:130,r:13,t:'S',geb:'GL'},{name:'Büffelherde',x:-176,z:80,r:15,t:'S',geb:'GL'},{name:'Schutzgebiet der Nashörner',x:-118,z:100,r:15,t:'O',geb:'GL'},{name:'Furt der großen Tierwanderung',x:-150,z:34,r:16,t:'O',geb:'GL'},
  {name:'Löwenfelsen',x:-70,z:-100,r:16,t:'O',geb:'RF'},{name:'Geparden auf dem Termitenhügel',x:-124,z:-92,r:13,t:'S',geb:'RF'},{name:'Leopard im Wurstbaum',x:-178,z:-60,r:13,t:'S',geb:'RF'},{name:'Geierfelsen',x:-186,z:-118,r:13,t:'W',geb:'RF'},{name:'Erdmännchen-Kolonie',x:-128,z:-142,r:12,t:'S',geb:'RF'},{name:'Höhle mit alten Felsbildern',x:-74,z:-150,r:14,t:'S',geb:'RF'},
  {name:'Riesiger Termitenhügel zum Hineinschauen',x:92,z:150,r:15,t:'W',geb:'KW'},{name:'Mistkäfer-Pfad',x:142,z:166,r:12,t:'S',geb:'KW'},{name:'Webervogel-Baum',x:188,z:132,r:13,t:'S',geb:'KW'},{name:'Hohler Baobab',x:182,z:82,r:15,t:'W',geb:'KW'},{name:'Ameisen-Akazie',x:132,z:104,r:12,t:'W',geb:'KW'},{name:'Chamäleon-Busch',x:88,z:104,r:11,t:'O',geb:'KW'},
  {name:'Flusspferd-Bucht',x:170,z:22,r:16,t:'O',geb:'FL'},{name:'Krokodile am Ufer',x:118,z:2,r:14,t:'S',geb:'FL'},{name:'Hängebrücke',x:140,z:-74,r:14,t:'W',geb:'FL'},{name:'Papyrus-Sumpf mit Schuhschnabel',x:192,z:-80,r:14,t:'S',geb:'FL'},{name:'Kleiner Wasserfall',x:94,z:-86,r:13,t:'N',geb:'FL'},{name:'Fischerboote am Steg',x:64,z:-8,r:13,t:'W',geb:'FL'},
  {name:'Dorfschule mit Schulgarten',x:56,z:-126,r:15,t:'S',geb:'DF'},{name:'Brunnen mit Handpumpe',x:108,z:-128,r:11,t:'S',geb:'DF'},{name:'Markt mit Obst, Gemüse und Stoffen',x:160,z:-124,r:15,t:'W',geb:'DF'},{name:'Maisfelder und Gemüsegärten',x:190,z:-176,r:15,t:'S',geb:'DF'},{name:'Hirtinnen und Hirten mit Rindern und Ziegen',x:138,z:-180,r:15,t:'O',geb:'DF'},{name:'Werkstatt für Körbe und Perlenschmuck',x:84,z:-178,r:12,t:'S',geb:'DF'},{name:'Kiosk mit Solarladestation',x:96,z:-214,r:11,t:'S',geb:'DF'},
  {name:'Forschungscamp mit Zelten',x:-176,z:-188,r:15,t:'W',geb:'FO'},{name:'Waisenhaus für Elefantenbabys',x:-116,z:-200,r:16,t:'S',geb:'FO'},{name:'Startplatz für Heißluftballons',x:-52,z:-206,r:15,t:'O',geb:'FO'},{name:'Tierärztin mit Station',x:30,z:-176,r:13,t:'S',geb:'FO'},{name:'Aussicht auf den Schneeberg',x:-18,z:-150,r:12,t:'S',geb:'FO'},{name:'Sternenplatz mit Lagerfeuer',x:40,z:-222,r:12,t:'S',geb:'FO'}
];
/* Wegenetz: Hauptweg, Rundwege, Stichwege zu den Orten */
const HAUPTP=[[0,202],[0,184],[0,171.9],[-18,162],[-14.1,144.3],[-16.6,126.4],[-34.3,128.7],[-51.6,124.7],[-57.1,107.8],[-56.3,90.1],[-48.5,79.6],[-48.5,62.3],[-32.9,46.9],[-20.6,28.8],[-14.9,4],[-1,-17.2],[17.7,-17.9],[35,-25.1],[33.8,-66],[22.2,-75.4],[8.1,-80.1],[-7.5,-91.4],[-9.7,-110.1],[-18.3,-126.9],[-0.4,-135.2],[13.4,-149.3],[1.3,-164.4],[-4.7,-182.8],[8.9,-190.2],[19.1,-201.9],[0,-244]];
const RINGE=[[[0,171.9],[19.7,162.3],[22.3,146.5],[21.8,130.5],[43.5,133.1],[64.8,127.8],[87.6,130.6],[110,125.3],[123.7,137.1],[138.6,137.4],[152.8,132.5],[160.6,122],[164.3,109.5],[160.6,94.5],[152,81.7],[163.6,69.1],[170.1,53.2]],[[-18,162],[-35.5,169],[-50.3,162.2],[-61.8,150.6],[-62.9,136.7],[-82.2,131.9],[-100.2,123.3],[-99.4,107.6],[-93.1,93.1],[-104.7,75.5],[-101.6,54.8],[-90.5,49.3],[-82,40.2],[-63.2,48.3],[-48.5,62.3]],[[-16.6,126.4],[-6,118.1],[1,106.7],[10.8,86],[11.1,65.3],[29.9,54.4],[51.3,50.7],[64.1,58.1],[73.5,69.6],[93.4,78.8],[115.2,80.5],[133.7,77.8],[152,81.7]],[[-56.3,90.1],[-75,88.3],[-93.1,93.1]],[[-1,-17.2],[-16.8,-24.4],[-29,-36.7],[-61.9,-78.3]],[[35,-25.1],[43,-6.6],[44.1,13.6],[51,31.5],[51.3,50.7]],[[35,-25.1],[64.7,-28.5],[93.7,-21.4],[124.1,-18.1],[153.2,-8.9]],[[8.1,-80.1],[22.5,-94.8],[30.9,-113.7],[26.4,-127.9],[27.2,-142.8],[41,-153.5],[57.7,-158.6],[60.2,-176.6],[56.4,-194.4],[66,-204],[89.7,-200.6],[110.6,-189.1],[122.9,-204.3],[144.8,-204.2],[165.3,-196.5],[160.3,-177.1],[162.4,-157.3]],[[-7.5,-91.4],[-27.7,-91.8],[-46.8,-85.2],[-61.9,-78.3]],[[-18.3,-126.9],[-33,-129.2],[-46,-136.4],[-56.1,-126.3],[-78,-127.5],[-99,-121],[-125.4,-122.7],[-150.8,-115],[-161.4,-131.6],[-165.6,-150.8],[-184.8,-153.5],[-191,-165.1],[-200.8,-173.9],[-194.7,-192.8],[-195.6,-212.7],[-191.5,-230.3]],[[-4.7,-182.8],[-21.7,-186.1],[-35.2,-180.9],[-46,-171.3],[-62.9,-181.7],[-82.4,-185.6],[-91.6,-174.5],[-104.2,-167.3],[-123.9,-167.8],[-142.2,-175.2],[-151.7,-160.9],[-165.6,-150.8]],[[19.1,-201.9],[-4.9,-201.1],[-27.7,-208.8]],[[19.1,-201.9],[37.1,-194.8],[56.4,-194.4]],[[152.8,132.5],[165.7,149.9],[184.3,149.7],[201.8,156.1],[203.9,172.5],[200.2,188.7],[180.4,191.4],[160.8,187],[136.5,183.2],[112.4,188.2]],[[110.6,-189.1],[108.6,-174.7],[111.7,-160.5],[95.2,-156],[81.3,-145.9],[84.9,-129.7],[82.5,-113.2],[69.3,-100.6],[66.1,-87],[67.9,-73.1],[81.9,-59.8],[99.7,-52.3],[111.9,-60.4],[123.4,-80.3],[127.3,-103],[135.4,-124.1],[135.6,-146.7]],[[-101.6,54.8],[-113.9,45.9],[-128.5,41.9],[-128.8,28.8],[-133.7,16.7],[-126.7,5.9],[-116.3,-1.7],[-113.8,-14],[-157.8,-34.1],[-176.1,-41.7],[-195.8,-42.5],[-196.1,-65.3],[-191.8,-87.6],[-205.2,-105],[-205.8,-122],[-200.4,-138.2]],[[-21.7,-186.1],[-27.7,-208.8]],[[166.8,-69.9],[158.1,-58.4],[146,-50.6],[153.2,-8.9],[149.3,8.8],[139.4,24.1],[120.2,31.7],[122.1,56.5],[115.2,80.5],[108.6,102.4],[110,125.3]],[[139.4,24.1],[152.1,41.4],[170.1,53.2],[183.9,48.1],[198.6,48.2],[190.4,19.5],[192.7,-10.2],[198.2,-53.6],[181,-58.9],[166.8,-69.9],[164.1,-93.4],[179.7,-100.9],[191.6,-113.4],[196,-127.9],[189.7,-141.5]],[[123.7,137.1],[113.4,161.7],[112.4,188.2]],[[-191.5,-230.3],[-165.8,-217.1],[-146.3,-195.7]],[[-116.3,-1.7],[-100.4,13.2],[-80.2,21.6],[-65.8,10.3],[-56.3,-5.4],[-45.5,-23.5],[-29,-36.7]],[[82.5,-113.2],[104,-104],[127.3,-103]],[[-99,-121],[-95.6,-108.1],[-96.8,-94.9],[-105.6,-78.9],[-119.4,-67.1],[-133.9,-66.3],[-147.8,-70.6],[-156.1,-80.2],[-160.5,-92],[-176.5,-92.6],[-191.8,-87.6]],[[160.8,187],[159.9,168],[165.7,149.9]],[[189.7,-141.5],[177.4,-151.9],[162.4,-157.3],[149.9,-149.6],[135.6,-146.7]],[[-195.6,-212.7],[-170.1,-206.7],[-146.3,-195.7]],[[-61.8,150.6],[-74.6,169.4],[-93.2,182.5],[-107.7,178.6],[-108.8,156.7],[-117.4,136.6],[-134.7,115.4],[-147.4,91.1],[-155.1,76.6],[-157.3,60.2],[-170.1,51.9],[-185.1,48.5],[-195.4,28],[-197.9,5.2],[-168.1,-7.1],[-159.2,13.9]],[[73.5,69.6],[83.9,46.1],[98.7,25],[88.6,9.9],[88.3,-6.2],[93.7,-21.4]],[[-119.4,-67.1],[-94.2,-35.1],[-72.6,-23.7],[-56.3,-5.4]],[[-162.2,147],[-161.1,168.7],[-155.7,189.7]],[[-185.1,48.5],[-192,68.2],[-205.4,84.3],[-195.2,102.2],[-182.1,102.4],[-169.8,107.2],[-169.6,127.8],[-162.2,147],[-182,147.4],[-200.4,154.6],[-194.6,171.7],[-195.2,189.8],[-175.4,193.3],[-155.7,189.7]],[[-46,-171.3],[-49.1,-153.9],[-46,-136.4]],[[-184.8,-153.5],[-200.4,-138.2]],[[-133.7,16.7],[-146.2,13],[-159.2,13.9]],[[10.8,86],[36.4,87.9],[61.1,94.9],[60,111.7],[64.8,127.8],[69.9,152.9],[66,178.2],[56.6,187.6],[35.9,178.3],[19.7,162.3]],[[69.3,-100.6],[49.4,-105.2],[30.9,-113.7]],[[-56.1,-126.3],[-49.4,-106.2],[-46.8,-85.2]]];
const STICH=[[[-37.8,168.8],[-38.5,164],[-36,159.9],[-36,152.3]],[[22.3,150],[26.1,150],[33.7,150]],[[-34.3,128.7],[-32.4,123.9],[-34,118.9],[-34,111.3]],[[33.1,131.6],[36.6,126.4],[36,120.2],[36,113.4]],[[-55.8,54.6],[-51.7,52.2],[-50,47.6],[-50,39.2]],[[51.4,34.3],[55.2,34],[63.2,34]],[[-12.6,-1.2],[-7.7,3.5],[-1,4],[6.1,4]],[[42.2,88.9],[42,86.2],[42,79.4]],[[-48.4,75.1],[-40.7,71.1],[-32.2,73],[-25.4,73]],[[-110,152.3],[-103.6,150],[-95.2,150]],[[-161.3,167.1],[-154.8,166],[-146.8,166]],[[-184.9,148],[-186,143.1],[-186,135.8]],[[-177.2,103.1],[-176,94.8],[-176,86.8]],[[-97.5,103.5],[-103.2,100],[-111.2,100]],[[-129.1,34.8],[-134.4,34],[-142.8,34]],[[-48.5,-101.4],[-54.4,-100],[-62.8,-100]],[[-117.3,-68.2],[-118.7,-74.8],[-124,-79],[-124,-86.2]],[[-177.5,-41.9],[-178,-47],[-178,-54.1]],[[-206.3,-118.4],[-199.1,-118],[-191.8,-118]],[[-127.3,-122.4],[-128,-129.8],[-128,-136.6]],[[-74.8,-127.6],[-74,-136.1],[-74,-143.7]],[[69.8,151.1],[77.2,150],[85.2,150]],[[141.8,183.4],[142,178.2],[142,171.4]],[[187,150.2],[188,145.1],[188,137.8]],[[160.1,72.9],[165.3,76.2],[167.2,82],[175.2,82]],[[108.6,102.4],[114.5,101.2],[119.8,104],[126.6,104]],[[108.5,104.1],[103.9,105.7],[99.3,104],[93,104]],[[190.7,21.6],[185.6,22],[177.2,22]],[[123.1,29.1],[122.9,21.6],[118,15.9],[118,8.3]],[[121.5,-75.6],[126.1,-74],[133.7,-74]],[[192.3,-58.2],[192,-66.1],[192,-73.7]],[[97.1,-106.3],[94,-99],[94,-91.8]],[[43,-6.6],[51,-8],[58.1,-8]],[[53.9,-103.9],[56,-111.2],[56,-119.2]],[[105.7,-103.7],[104.5,-110.6],[108,-116.7],[108,-123]],[[135.7,-125.7],[140.8,-126.6],[145.2,-124],[153.2,-124]],[[180.4,-149.8],[187.3,-153.8],[190,-161.2],[190,-169.2]],[[160.5,-178.5],[152.8,-180],[144.8,-180]],[[90.5,-153.7],[85.1,-158.6],[84,-165.8],[84,-172.6]],[[92.9,-199.1],[96,-202.7],[96,-209.1]],[[-195.3,-190],[-190.8,-188],[-182.8,-188]],[[-118.2,-166.9],[-113.9,-175.3],[-116,-184.4],[-116,-192.8]],[[-27.7,-208.8],[-33,-209.1],[-37.2,-206],[-45.2,-206]],[[36.5,-151],[31.1,-155.8],[30,-162.9],[30,-170.2]],[[-15,-129.7],[-18,-137.8],[-18,-144.6]],[[37.1,-194.8],[35.8,-202.8],[40,-209.8],[40,-216.6]]];
/* Wasser: [Breite, Punkte]: 0 Fluss */
const BAECHE=[[10,[[330,-20],[270,-24],[214,-18],[190,-34],[160,-28],[132,-38],[104,-30],[80,-46],[56,-58],[30,-54],[4,-64],[-22,-58],[-50,-68],[-80,-60],[-104,-42],[-124,-20],[-146,-4],[-170,4],[-196,-6],[-214,-2],[-270,4],[-330,0]]]];
const NETZ=[{s:spl(HAUPTP,1.5),w:5}].concat(RINGE.map(r=>({s:spl(r,1.5),w:3.8})),STICH.map(r=>({s:spl(r,1.5),w:3})));
const RASTER=new Map();NETZ.forEach(q=>q.s.forEach(p=>{const k=Math.floor(p[0]/10)+'|'+Math.floor(p[1]/10);if(!RASTER.has(k))RASTER.set(k,[]);RASTER.get(k).push([p[0],p[1],q.w])}));
function wegAbstand(x,z){let m=20;const i=Math.floor(x/10),j=Math.floor(z/10);for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++){const l=RASTER.get((i+a)+'|'+(j+b));if(l)for(const p of l){const d=Math.hypot(p[0]-x,p[1]-z)-p[2]/2;if(d<m)m=d}}return m}
/* Stellen, an denen ein Weg die Linie b kreuzt: [x,z,Wegrichtung x,Wegrichtung z] */
function querungen(b){const r=[];NETZ.forEach(q=>{const tr=[];b.forEach((p,i)=>{let wi=0,bd=2.2;q.s.forEach((w,j)=>{const d=Math.hypot(w[0]-p[0],w[1]-p[1]);if(d<bd){bd=d;wi=j}});if(bd<2.2)tr.push([bd,i,wi])});tr.sort((u,v)=>u[0]-v[0]).forEach(T=>{const bi=T[1],wi=T[2];if(!r.some(o=>Math.hypot(o[0]-b[bi][0],o[1]-b[bi][1])<7)){const a=q.s[Math.max(0,wi-3)],c=q.s[Math.min(q.s.length-1,wi+3)];r.push([b[bi][0],b[bi][1],c[0]-a[0],c[1]-a[1]])}})});return r}
/* Wasser: SEEN = Ellipsen; MEER und LAND gibt es hier nicht */
const SEEN=[{x:8,z:40,rx:26,rz:16}],LAND=[];
const MEER=[];
const WL=BAECHE.map(b=>({w:b[0],s:spl(b[1],2)}));
const RASTW=new Map();WL.forEach(q=>q.s.forEach(p=>{const k=Math.floor(p[0]/10)+'|'+Math.floor(p[1]/10);if(!RASTW.has(k))RASTW.set(k,[]);RASTW.get(k).push([p[0],p[1],q.w/2])}));
/* Abstand zum Ufer des nächsten Wasserbands (negativ = im Wasser) */
function nassAbst(x,z){let m=30;const i=Math.floor(x/10),j=Math.floor(z/10);for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++){const l=RASTW.get((i+a)+'|'+(j+b));if(l)for(const p of l){const d=Math.hypot(p[0]-x,p[1]-z)-p[2];if(d<m)m=d}}return m}
function imEll(E,x,z,r){r=r||0;const a=(x-E.x)/(E.rx+r),b=(z-E.z)/(E.rz+r);return a*a+b*b<1}
const aufLand=(x,z,r)=>LAND.some(l=>Math.hypot(x-l[0],z-l[1])<l[2]-(r||0));
/* im Wasser (mit Rand rand): Seen, Meer oder eines der Bänder */
function imSee(x,z,rand){rand=rand||0;return nassAbst(x,z)<rand||(!aufLand(x,z,rand)&&(SEEN.some(E=>imEll(E,x,z,rand))||MEER.some(m=>x>m[0]-rand&&x<m[1]+rand&&z>m[2]-rand&&z<m[3]+rand)))}
/* Fluss für die kleine Karte */
const KARTENFLUSS={pts:spl(BAECHE[0][1],2.4),w:8,mehr:BAECHE.slice(1).map(b=>spl(b[1],2.4)),seen:SEEN};
const GRENZE={x0:-212,x1:212,z0:-306,z1:200};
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
  const g=grp(bx,0,bz);g.rotation.y=th;const L=w/sa+5.4;(window.__BR=window.__BR||[]).push({g,L,sa});box(4.6,.1,L,0x9a6a3a,0,.14,0,g,true);for(let i=0;i<9;i++)box(4.5,.05,.12,0x6a4220,0,.2,-L/2+.6+i*(L-1.2)/8,g);
  [-1,1].forEach(sg=>{box(.14,.14,L,0x6a4220,sg*2.2,1.05,0,g);box(.14,.14,L,0x6a4220,sg*2.2,.65,0,g);for(let i=0;i<5;i++)box(.18,1.0,.18,0x7a5230,sg*2.2,.5,-L/2+.3+i*(L-.6)/4,g)});
  [-1,1].forEach(sg=>box(4.6,.08,1.2,0x9a6a3a,0,.08,sg*(L/2+.5),g));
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
function emil0(par){const g=grp(0,0,0,par),F=0xc8a878,L=0xe0c8a0,D=0x5a4030,k=grp(0,0,0,g);
  sph(.5,F,0,.95,0,k,.85,1.55,.8).castShadow=true;sph(.34,L,.16,.9,0,k,.6,1.4,.7);[-1,1].forEach(z=>{sph(.22,F,-.02,.2,z*.24,k,1.4,.6,.9);sph(.12,D,.2,.05,z*.24,k,1.3,.4,1)});
  const sw=grp(-.35,.4,0,k);cyl(.08,1.0,F,-.3,-.15,0,sw).rotation.z=1.25;sph(.08,D,-.78,-.32,0,sw);
  const kh=grp(.05,1.9,0,k);sph(.3,F,0,0,0,kh,1.05,1,.95).castShadow=true;sph(.17,L,.27,-.09,0,kh,1.25,.8,.85);sph(.06,0x1a1410,.47,-.06,0,kh);[-1,1].forEach(z=>{sph(.1,D,.16,.07,z*.17,kh,1,1.25,.7);sph(.06,0xffffff,.22,.09,z*.2,kh);sph(.035,0x0a0808,.25,.09,z*.21,kh);sph(.07,D,-.05,.18,z*.28,kh,.7,1,.6)});
  const h=grp(0,.24,0,kh);cyl(.48,.05,0xd8c08a,0,0,0,h);sph(.27,0xd8c08a,0,.06,0,h,1,.62,1);cyl(.28,.08,0x6a4a2a,0,.04,0,h);
  const A=[-1,1].map(z=>{const a=grp(.12,1.42,z*.3,k);cyl(.08,.5,F,.1,-.2,0,a).rotation.z=.5;return a});const fg=grp(.38,1.2,0,k);[-1,1].forEach(z=>{const c=cyl(.09,.3,0x2a2a2e,0,0,z*.1,fg);c.rotation.z=Math.PI/2});box(.06,.04,.28,0x3a3a3e,0,0,0,fg);cyl(.015,.5,0x6a4a2a,-.2,.25,0,fg).rotation.z=.5;
  g.userData.anim=t=>{kh.rotation.y=Math.sin(t*.8)*.5;kh.rotation.z=Math.sin(t*1.3)*.06;const w=Math.max(0,Math.sin(t*.6));A[1].rotation.x=-w*1.8;fg.position.y=1.2+Math.sin(t*.8)*.02};return g}
const emilM=automerge(emil0);
/* ---------- Eingang (Süden): Tor zum Nationalpark aus Holz und Stein, Strohdächer, Dornenhecke, Ranger begrüßen, Erdmännchen Emil auf dem Felsen ---------- */
const BHF={x:0,z:184};
/* Pfeiler aus Feldsteinen (lokal), h hoch, b breit */
function svPfeiler(par,x,z,b,h,dach){const g=grp(x,0,z,par);box(b,h,b,0x9a8a74,0,h/2,0,g,true);for(let j=0;j<Math.round(h/.7);j++)for(let i=0;i<4;i++){const a=i*1.571+(j%2)*.785,w=b*.46;box(w,.58,.16,[0xb4a088,0xa8947c,0xc4b098,0x968470][(i+j)%4],Math.cos(a)*b*.5,.35+j*.7,Math.sin(a)*b*.5,g).rotation.y=-a+Math.PI/2}
  if(dach){cone(b*.95,b*.75,SVF.stroh,0,h+b*.37,0,g,true);cone(b*.98,.25,dk(SVF.stroh,.85),0,h+.12,0,g)}return g}
/* Dornenhecke aus trockenen Ästen (Boma), Hindernis */
function svHecke(x1,z1,x2,z2,h){h=h||1.6;const L=Math.hypot(x2-x1,z2-z1),n=Math.max(1,Math.round(L/1.3));for(let i=0;i<=n;i++){const t=i/n,x=x1+(x2-x1)*t,z=z1+(z2-z1)*t;inst('sph',x,h*.5,z,.95,h*.55,.95,[0x8a7a4a,0x7a6a3e,0x9a8a56][i%3]);if(i%2)inst('con',x+.3,h*.9,z,.5,h*.8,.5,0x6a5a3a)}sperrLinie(x1,z1,x2,z2,.6)}
function eingangBauen(){const X=BHF.x,Z=200;scheibe(X,181,13.5,FARBEN.platz,.07);
  for(let i=0;i<60;i++){const a=i*2.4,q=Math.sqrt(i/60)*12.4;inst('rund',X+Math.cos(a)*q,.09,181+Math.sin(a)*q,.5+(i%3)*.15,.04,.45,[0xc8b48a,0xd8c49a,0xb8a47a][i%3])}
  /* zwei Pfeiler mit Strohdach, dazwischen ein schwerer Balken mit dem Namensbrett */
  [-1,1].forEach(s=>{svPfeiler(scene,X+s*6.6,Z-1,3.4,7.2,true);sperrKasten(X+s*6.6,Z-1,3.5,3.5,0)});
  [8.3,9.4].forEach((y,i)=>{const c=cyl(.42-i*.06,16.4-i*1.2,SVF.holzD,X,y,Z-1,scene,true);c.rotation.z=Math.PI/2});[-1,1].forEach(s=>{const c=cyl(.2,2.2,SVF.holzD,X+s*4.2,7.4,Z-1,scene);c.rotation.z=s*.7});
  box(9.6,2,.4,SVF.holz,X,6.4,Z-1.8,scene,true);[[0,7.45,9.9,.18],[0,5.35,9.9,.18],[-4.85,6.4,.18,2.2],[4.85,6.4,.18,2.2]].forEach(q=>box(q[2],q[3],.5,SVF.holzD,X+q[0],q[1],Z-1.8,scene));
  const s=schildText(CONFIG.spielname,'#fbf0d4',8.8,1.5,CONFIG.spielname.length>14?44:56);s.position.set(X,6.4,Z-2.03);s.rotation.y=Math.PI;scene.add(s);
  /* geschlossene Torflügel aus Holzlatten */
  [-1,1].forEach(q=>{const g=grp(X+q*2.4,0,Z-.6);for(let i=0;i<6;i++)box(.6,4.4-(i%2)*.3,.18,i%2?SVF.holz:0xa8784a,-2+i*.8,2.3,0,g);[.9,3.6].forEach(y=>box(4.8,.24,.26,SVF.holzD,0,y,.05,g));const d=box(5.4,.22,.24,SVF.holzD,0,2.25,.12,g);d.rotation.z=q*.5});sperrKasten(X,Z-.6,9.6,1,0);
  /* Mauer aus Feldsteinen mit Holzzaun, dann Dornenhecke */
  [-1,1].forEach(sd=>{for(let i=0;i<3;i++){const x=X+sd*(11.6+i*5.6),z=Z+.2+i*i*.4,g=grp(x,0,z);box(5.4,1.8-i*.2,1.4,[0xa8947c,0xb4a088,0x9e8a72][i],0,(1.8-i*.2)/2,0,g,true);for(let j=0;j<5;j++)cyl(.13,2.6,SVF.holzD,-2.2+j*1.1,2.3,0,g);[2.2,3].forEach(y=>box(5.2,.14,.14,SVF.holz,0,y,0,g));sperrKasten(x,z,5.5,1.6,0)}
    svHecke(X+sd*28,Z+1.6,X+sd*40,Z+3)});
  /* Erdmännchen Emil auf dem Felsen, Kinder winken */
  {const x=X-7.6,z=180.4;svFels(x,z,1.5,false);kreis(x,z,1.6);const b=emilM(scene);b.position.set(x,1.55,z);b.rotation.y=-.6;b.scale.setScalar(1.05);leben(b);
    [[3,2.3,-2.3,4],[.4,3.4,-3.1,7],[-1.8,3,-3.6,2]].forEach((p,i)=>{const k=svMensch(x+p[0],z+p[1],p[2],p[3],{s:1,ruck:SVB[i*3%8]},scene);kreis(x+p[0],z+p[1],.5);if(i<2)armSchwung(k,i?'al':'ar',2.5,.4,4,i)})}
  /* Rangerin begrüßt eine Gruppe, Bank im Schatten, Wasserstelle */
  {const m=svMensch(X+6.4,178.4,-2.1,1,{ranger:1},scene);kreis(X+6.4,178.4,.6);bewegt(m.ar,t=>{m.ar.rotation.x=-2.3-Math.sin(t*2)*.3});[[8.4,177.2,-1.9,2],[9.6,178.8,-1.8,5],[8.8,180.6,-2.2,8]].forEach((p,i)=>{svMensch(X+p[0],p[1],p[2],p[3],{gast:1,s:i===1?1:1.3,ruck:SVB[(i*3+1)%8]},scene);kreis(X+p[0],p[1],.5)})}
  {const g=grp(X+10.6,0,184.6);g.rotation.y=-Math.PI/2-.3;box(3.4,.14,.8,SVF.holz,0,.6,0,g,true);[-1.3,1.3].forEach(q=>box(.3,.6,.7,SVF.holzD,q,.3,0,g));sperrKasten(X+10.6,184.6,1,3.6,-.3);svMensch(X+10.5,184.2,-Math.PI/2-.3,10,{gast:1,sitzt:1,y:.67},scene)}
  svAkazie(X-13.6,175,.8);svAkazie(X+14,174,.75);svEuphorbie(X-12.4,189.6,.7);svEuphorbie(X+12.6,189.8,.65);[[-4.9,190.2],[4.9,190.2],[-10.6,185.6],[11.8,177.6]].forEach(p=>{svGras(X+p[0],p[1],1.6);svGras(X+p[0]+.6,p[1]+.4,1.3)});
  [[-9.8,173.2],[9.8,173.2]].forEach(p=>svSolarLampe(X+p[0],p[1]))}
/* Solarlampe am Weg (Mast mit kleiner Platte und Leuchte) */
function svSolarLampe(x,z){const g=grp(x,0,z);cyl(.09,3.4,0x5a5a5e,0,1.7,0,g,true);const p=box(.8,.05,.6,0x1f3d78,0,3.5,0,g);p.rotation.x=.4;box(.3,.2,.3,0xe8e4dc,0,3.1,.3,g);sph(.12,0xfff0b8,0,2.96,.3,g);kreis(x,z,.25);return g}
/* ---------- Ausgang (Norden): zwei Holzpfosten mit Strohdach, Balken mit Schild, Torflügel aus Holz ---------- */
function torBauen(){const g=grp(0,0,TORZ);g.userData.keep=1;[-1,1].forEach(s=>{svPfeiler(g,s*5.9,0,2.3,6.2,true)});
  [6.9,7.7].forEach((y,i)=>{const c=cyl(.34-i*.05,13.6-i,SVF.holzD,0,y,0,g,true);c.rotation.z=Math.PI/2});box(6,1.2,.3,SVF.holz,0,6.1,.55,g);
  const sc=schildText('Ausgang','#fbf0d4',5.2,1.05);sc.position.set(0,6.1,.72);g.add(sc);
  const fl=[-1,1].map(s=>{const p=grp(s*4.7,0,0,g);for(let i=0;i<5;i++)box(.8,4.2-(i%2)*.3,.16,i%2?SVF.holz:0xa8784a,s*-(.45+i*.88),2.3,0,p,true);[.9,3.6].forEach(y=>box(4.5,.22,.24,SVF.holzD,s*-2.25,y,.06,p));const d=box(5,.2,.22,SVF.holzD,s*-2.25,2.25,.12,p);d.rotation.z=s*.5;return p});
  kreis(-5.9,TORZ,1.3);kreis(5.9,TORZ,1.3);return {g,fl,offen:0}}
/* ---------- Festwiese: Abendfest bei Sonnenuntergang: Bühne mit Strohdach (Geschafft!), Trommeln, Musik und Tanz, Tafeln, Lichterketten ---------- */
function festplatzBauen(){const z0=FEST.z;scheibe(FEST.x,z0,20,FARBEN.platz,.08);
  for(let i=0;i<24;i++){const a=i/24*6.283+.13;inst('box',Math.cos(a)*17.6,.1,z0+Math.sin(a)*17.6,1.5,.05,1.5,[0xb8a47a,0xd8c49a][i%2],-a)}
  const bue=grp(0,0,z0-13);box(16.4,1,6.4,SVF.holzD,0,.5,0,bue,true);box(16.6,.16,6.6,SVF.holz,0,1.02,0,bue);for(let i=0;i<9;i++)box(1.6,.14,6.3,i%2?0xa8784a:SVF.holz,-7.2+i*1.8,1.1,0,bue);
  [[-7.8,-2.6],[7.8,-2.6],[-7.8,2.8],[7.8,2.8]].forEach(p=>cyl(.25,6.6,SVF.holzD,p[0],4.3,p[1],bue,true));const d=cone(10.5,3.6,SVF.stroh,0,9.2,0,bue,true);d.scale.z=.48;cone(10.7,.4,dk(SVF.stroh,.85),0,7.55,0,bue).scale.z=.5;
  box(11.4,4,.2,0x7a3a22,0,3.9,-2.55,bue);for(let i=0;i<12;i++)box(.9,.9,.22,[0xd8402e,0xf0b82a,0x2f8fd0,0x3f9a4a][i%4],-5+i*.9,5.6,-2.5,bue).rotation.z=.785;const gs=schildText('Geschafft!','#fff0b0',9,2);gs.position.set(0,3.8,-2.4);bue.add(gs);sperrKasten(0,z0-13,17,6.8,0);
  /* Trommlerinnen und Trommler auf der Bühne */
  [[-5,1,0],[-2.4,1.6,1],[2.4,1.6,2],[5,1,3]].forEach((p,i)=>{const m=svMensch(p[0],p[1],0,i*2+1,{s:1.3},bue);m.g.position.y=1.17;const t=grp(p[0],1.17,p[1]+.9,bue);cyl(.42,1.3,[0x8a5a2a,0x6a4220][i%2],0,.65,0,t);cyl(.44,.06,0xf2e6c8,0,1.32,0,t);for(let j=0;j<6;j++){const a=j*1.047;const c=cyl(.02,1.2,0xd8c8a0,Math.cos(a)*.42,.65,Math.sin(a)*.42,t);c.rotation.z=.08}armSchwung(m,'ar',1.2,.35,7,i);armSchwung(m,'al',1.2,.35,7,i+1.6)});
  /* Lichterketten zwischen Akazien am Rand */
  [[-17,-6],[17,-6],[-15,9],[15,9]].forEach(p=>svAkazie(p[0],z0+p[1],.75));for(let s=-1;s<=1;s+=2)for(let i=0;i<14;i++){const t=i/13,x=s*17-s*t*32*0+s*0,z=z0-6+t*15;const xx=s*(17-Math.sin(t*Math.PI)*2),yy=5.2-Math.sin(t*Math.PI)*1.4;foLeucht(scene,gSph,[0xfff29a,0xffb0a0,0xa8e8ff,0xc8f0a0][i%4],xx,yy,z,.2)}
  /* Tafeln mit Obst, Fladenbrot, Säften */
  [[-11,8],[11,8],[-10,14],[10,14]].forEach((p,k)=>{const g=tischL(scene,p[0],z0+p[1],4.4,1.6,0x9a6a3a);[-1.4,0,1.4].forEach((q,j)=>{const a=(k*3+j)%4;if(a===0){const w=sph(.45,0x3a8a3a,q,1.4,0,g,1.2,.85,.9);sph(.4,0xe04a4a,q+.2,1.3,.3,g,.3,.7,.7)}else if(a===1)for(let i=0;i<4;i++){const b=cyl(.07,.55,0xf2d040,q-.3+i*.18,1.25,0,g);b.rotation.z=.6+i*.1}else if(a===2){cyl(.42,.08,0xe8d0a0,q,1.06,0,g);cyl(.36,.05,0xc89a5a,q,1.12,0,g)}else for(let i=0;i<3;i++)cyl(.12,.32,[0xf28a2a,0xf2c030,0xd8402e][i],q-.35+i*.35,1.17,0,g)});sperrKasten(p[0],z0+p[1],4.4,1.6,0)});
  /* Tanz im Kreis */
  (function(){const ring=grp(3.6,0,z0+9);ring.userData.keep=1;for(let i=0;i<8;i++){const a=i/8*6.283,m=svMensch(Math.cos(a)*3.4,Math.sin(a)*3.4,-a,i+2,{s:i%2?1:1.3},ring);m.al.rotation.x=-.5;m.ar.rotation.x=-.5}bewegt(ring,t=>{ring.rotation.y=-t*.35;ring.position.y=Math.abs(Math.sin(t*3))*.15});kreis(3.6,z0+9,1)})();
  /* kleines Lagerfeuer mit Steinkreis */
  {const x=-6,z=z0+6;for(let i=0;i<10;i++){const a=i/10*6.283;inst('sphT',x+Math.cos(a)*1.4,.2,z+Math.sin(a)*1.4,.4,.3,.35,0x8a8070)}feuer(x,z);kreis(x,z,1.6)}
  for(let i=0;i<36;i++){const a=i/36*6.283;if(Math.sin(a)>.85||Math.cos(a)<-.8&&Math.sin(a)>-.15&&Math.sin(a)<.35)continue;svBusch(Math.cos(a)*21.5,z0+Math.sin(a)*21.5,.9)}
  [[-3.2,-7.4,.3,0],[3.2,-7.4,-.3,1],[-5.4,-7,.6,2],[-11,6.4,Math.PI,3],[11,6.4,Math.PI,4],[-10,15.6,0,5],[10,15.6,0,6],[12.8,13.6,-1.6,7]].forEach((p,i)=>{const m=svMensch(p[0],z0+p[1],p[2],p[3],{gast:i%3===0,ranger:i===6},scene);kreis(p[0],z0+p[1],.5);armSchwung(m,i%2?'al':'ar',1.2+(i%3)*.5,.35,2+i%3,i)})}
/* ==================== Etappe 1: Boden, Wege, Wasser, Eingang, Ausgang ==================== */
function etappe1(){
const boden=new THREE.Mesh(new THREE.PlaneGeometry(1400,1400),mat(FARBEN.boden));boden.rotation.x=-Math.PI/2;boden.receiveShadow=true;scene.add(boden);
WASSER=0x5a8ec0;
NETZ.forEach(q=>weg(q.s.filter((p,i)=>i%2===0||i===q.s.length-1),q.w));
weg([[0,TORZ-.5],[0,TORZ-24]],5,FARBEN.platz,.012);
/* ---------- Wasser: Wasserloch mit schlammigem Ufer, Fluss (Brücken dort, wo Wege kreuzen) ---------- */
SEEN.forEach(E=>{mesh(gDisc,0x9a7a52,E.x,.045,E.z,E.rx+4.2,.08,E.rz+4.2,scene).receiveShadow=true;ellWasser(E,0x8a6a48,[])});
WL.forEach(q=>{const s=q.s.filter(p=>!SEEN.some(E=>imEll(E,p[0],p[1],-1.5))),br=querungen(s).map(c=>{const b=bruecke(c[0],c[1],s,q.w,c[2],c[3]);BRUECKEN.push([b[0],b[1],q.w]);return b});
  const T=[[]];s.forEach((p,i)=>{if(i&&Math.hypot(p[0]-s[i-1][0],p[1]-s[i-1][1])>6)T.push([]);T[T.length-1].push(p)});T.forEach(t=>{bachBauen(t,q.w,br)});BACHS.push(s)});
ausgang=torBauen();
/* Dornenhecke entlang der Tor-Wand */
[[-7.6,-60],[-60,-112],[-112,-164],[-164,-211],[7.6,58],[58,110],[110,162],[162,211]].forEach(p=>svHecke(p[0],TORZ,p[1],TORZ,1.7));
eingangBauen();
festplatzBauen();
}
/*@@TEILE-ANFANG@@*/
/* ---------- Teil an.js ---------- */
/* ==================== Gebiet Ankunft (4 Orte, Kürzel an) ==================== */
/* Lokale Koordinaten je Ort: +z zeigt zum Stichweg (Eingang). Der Streifen |x|<2.5 vom Eingang bis etwa zur Mitte bleibt frei. Fahrzeuge und Tiere schauen nach +x. */
/* Rand eines Orts: Dornbüsche, Gras und Steine im Kreis (lokal), Eingang bleibt frei */
function anRand(R,n,r0,r1){for(let i=0;i<n;i++){const a=i/n*6.283+i*.31,q=r0+(r1-r0)*((i*7)%10)/10,x=Math.cos(a)*q,z=Math.sin(a)*q;if(Math.abs(x)<3.4&&z>0)continue;const p=R.P(x,z);if(imSee(p[0],p[1],.6))continue;
  if(i%4===0){svBusch(p[0],p[1],.75+(i%3)*.15)}else if(i%4===1){svGras(p[0],p[1],1.4);svGras(p[0]+.7,p[1]+.3,1.1)}else if(i%4===2)R.i('sphT',x,.25,z,.55,.4,.48,[0xb4a088,0xa8947c][i%2],i);else svGras(p[0],p[1],1.7)}}
/* Gitter-Funkmast (lokal), h hoch, mit Antennen und blinkendem Licht */
function anFunkmast(R,x,z,h){const g=grp(x,0,z,R.g),b=1.4,C=0xb8bcc0;[[1,1],[-1,1],[1,-1],[-1,-1]].forEach(p=>deStab(g,[p[0]*b,0,p[1]*b],[p[0]*.25,h,p[1]*.25],.09,C).castShadow=true);
  for(let i=0;i<8;i++){const y=1+i*(h-2)/8,w=b-(b-.25)*y/h,y2=1+(i+1)*(h-2)/8,w2=b-(b-.25)*y2/h;[[1,1,1,-1],[1,-1,-1,-1],[-1,-1,-1,1],[-1,1,1,1]].forEach(q=>{deStab(g,[q[0]*w,y,q[1]*w],[q[2]*w2,y2,q[3]*w2],.04,C);deStab(g,[q[0]*w,y,q[1]*w],[q[2]*w,y,q[3]*w],.04,C)})}
  cyl(.06,2.4,C,0,h+1.2,0,g);[[.5,h-1.6,0,1],[-.5,h-3.4,0,-1]].forEach(p=>{const a=box(.16,1.6,.5,0xe8e8e4,p[0]+p[3]*.15,p[1],0,g);box(.3,.08,.08,C,p[0]*.6,p[1],0,g)});const s=grp(0,h-4.8,.5,g);const sc=sph(.7,0xf2f2ee,0,0,.2,s,1,1,.3);
  const l=new THREE.Mesh(gSph,new THREE.MeshBasicMaterial({color:0xff3a2a}));l.scale.setScalar(.22);l.position.y=h+2.5;g.add(l);bewegt(l,t=>{l.visible=Math.sin(t*2.6)>0});
  cyl(1.8,.3,0xa8a098,0,.15,0,g);R.k(x,z,1.9);return g}
/* Fernglas in der Hand (an einem Arm der Figur m) */
function anFernglas(m){const f=grp(0,-.7,.32,m.ar);[-.1,.1].forEach(q=>{const c=cyl(.08,.3,0x2a2a2e,q,0,0,f);c.rotation.x=Math.PI/2});m.ar.rotation.x=-2.4;m.al.rotation.x=-2.4;return f}
/* ---------- Ranger-Station mit Funkmast: Station mit Solar und Veranda, Funkmast, Kartentisch, Wassertank, Fahrzeug, Spürhund ---------- */
function ortRangerStation(){const R=rahmen('Ranger-Station mit Funkmast'),g=R.g;
  R.sch(0,0,13.4,0xd2b48a,.05);R.sch(0,-5.4,7.6,0xc8a878,.08);for(let i=0;i<36;i++){const a=i/36*6.283,x=Math.cos(a)*12.6,z=Math.sin(a)*12.6;if(Math.abs(x)<3.4&&z>0)continue;R.i('sphT',x,.18,z,.42,.24,.36,[0xb4a088,0xc4b098,0x9e8a72][i%3],a)}
  /* Station: Haus mit Wellblechdach, Solarplatten, Veranda, Funkraum mit Fenster */
  svHaus(g,1,-7.2,11,5.4,3.6,0xe6dcc0,0x8a9a9a,0,{solar:1,veranda:1,tuer:0x3f7a4a,tx:-1.6});R.kasten(1,-7.6,11.6,7.4,0);
  [[-3.4,-4.2],[3.6,-4.2]].forEach(p=>{const b=grp(p[0],0,p[1],g);box(2.6,.12,.6,SVF.holz,0,.6,0,b,true);[-1,1].forEach(q=>box(.2,.6,.5,SVF.holzD,q*1.1,.3,0,b))});
  {const m=svR(R,-1.6,-3.4,0,1,{ranger:1,funk:1});const n=svMensch(3.6,-4.2,.3,4,{ranger:1,sitzt:1,y:.67},g);armSchwung(n,'ar',1.5,.2,1.2,0);svMensch(-3.8,-4.2,-.2,7,{ranger:1,sitzt:1,y:.67,hut:0,s:1.3},g).ar.rotation.x=-1.2}
  /* Funkmast mit Solarkasten am Fuß */
  anFunkmast(R,-8.6,-5.8,15);{const q=grp(-8.6,0,-2.8,g);box(1.2,1.4,.8,0xd8d8d0,0,.7,0,q,true);const p=box(2,.06,1.2,0x1f3d78,0,1.9,0,q);p.rotation.x=.5;[-1,1].forEach(s=>cyl(.05,1.5,0x8a8a8a,s*.8,1.1,-.2,q));R.k(-8.6,-2.8,1.1)}
  /* Kartentisch unter einem Sonnendach: Karte des Parks, zwei Ranger planen den Tag */
  {const q=grp(6.4,0,1.2,g);[[-2.2,-1.6],[2.2,-1.6],[-2.2,1.6],[2.2,1.6]].forEach(p=>cyl(.1,3,SVF.holzD,p[0],1.5,p[1],q,true));box(5.2,.1,4,0x5a6a3a,0,3.05,0,q,true);box(3,.12,1.6,SVF.holz,0,1.1,0,q,true);[-1.2,1.2].forEach(x=>box(.15,1.05,1.3,SVF.holzD,x,.53,0,q));
    box(2.6,.02,1.3,0xe8dcb0,0,1.17,0,q);[[-.6,.2,.5,.6,0x5a90c0],[.3,-.2,.9,.4,0x8ab060],[.8,.3,.4,.3,0xc8a060],[-.2,-.35,.5,.2,0x8ab060]].forEach(p=>box(p[2],.02,p[3],p[4],p[0],1.19,p[1],q));[[-.4,-.1],[.5,.15],[.9,-.4]].forEach(p=>cyl(.05,.16,0xd8402e,p[0],1.27,p[1],q));
    const a=svMensch(-.4,-1.4,0,2,{ranger:1},q);a.ar.rotation.x=-1.2;const b=svMensch(1.6,1.4,Math.PI+.4,9,{ranger:1,hut:0},q);armSchwung(b,'al',1.4,.3,1.6,1);R.kasten(6.4,1.2,4.8,3.6,0)}
  /* Wassertank auf einem Gestell, Regenrinne vom Dach */
  {const q=grp(8.8,0,-8.4,g);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>cyl(.12,3,SVF.holzD,p[0],1.5,p[1],q,true));box(2.6,.2,2.6,SVF.holz,0,3.1,0,q);cyl(1.25,2.4,0x3a6a8a,0,4.4,0,q,true);for(let i=0;i<3;i++)cyl(1.27,.08,0x2a5a7a,0,3.6+i*.8,0,q);cyl(.08,2.6,0x8a8a8a,1.4,1.4,0,q);cyl(.12,.3,0x8a8a8a,1.4,.2,.25,q).rotation.x=Math.PI/2;R.k(8.8,-8.4,1.8)}
  /* Geländewagen der Ranger, Reifen und Wasserkanister */
  {const j=svJeep(g,{leute:-1,farbe:0x4e6a3e,dach:0x4e6a3e});j.position.set(-6.4,0,3.4);j.rotation.y=-.35;j.scale.setScalar(.78);R.kasten(-6.4,3.4,5.8,2.8,-.35);
    [[-10.4,-.2],[-10.6,1.2]].forEach((p,i)=>{const c=cyl(.55,.4,0x24242a,p[0],.2+i*0,p[1],g);for(let k=0;k<2;k++){const t=cyl(.55,.36,0x24242a,p[0],.2+k*.38,p[1],g)}});R.k(-10.5,.5,1.1);
    for(let i=0;i<5;i++)box(.5,.7,.32,[0xe8c030,0x3a7ac0][i%2],9.6+(i%3)*.55,.35+Math.floor(i/3)*.7,6.2,g,true);R.kasten(10.1,6.2,1.8,.6,0)}
  /* Spürhund liegt im Schatten, Napf */
  {const d=grp(4.4,0,-2.4,g);d.rotation.y=Math.PI*.8;const h=svVier(d,{f:0x8a5a32,b:0xc89a6a,h:.55,bl:.55,bh:.26,bw:.22,lr:.06,huf:0x3a2418,nl:.2,nr:.14,na:.4,hr:.2,hl:1.4,ht:.1,sc:0x3a2418,ohr:[.9,'haengt'],sl:.5,liegt:1});leben(h);R.k(4.4,-2.4,.7);cyl(.22,.12,0xd8402e,5.4,.06,-1.8,g)}
  /* Fahnenmast */
  {const q=grp(-3.6,0,6.6,g);cyl(.08,7,0xd8d8d0,0,3.5,0,q,true);const f=grp(0,6.2,0,q);box(1.8,1.1,.04,0x3f8a4a,.9,0,0,f);box(1.8,.24,.05,0xf0c030,.9,0,0,f);bewegt(f,t=>{f.rotation.y=Math.sin(t*1.3)*.25});R.k(-3.6,6.6,.3)}
  [[-11,-8],[11.4,-3],[-11.6,5.6],[10.8,9]].forEach((p,i)=>{const q=R.P(p[0],p[1]);if(i<2)svAkazie(q[0],q[1],.9+i*.1);else svEuphorbie(q[0],q[1],.75)});anRand(R,40,12.8,14.6)}
/* ---------- Besucherzentrum mit Wand der Tierspuren: Rundhaus, Spurenwand mit Abdrücken, Spurenpfad im Sand, Gipsabdrücke, Kinder und Führerin ---------- */
/* Spur zeichnen (lokal auf Fläche q, liegt in der Ebene x,y der Wand oder flach im Sand mit flach=true) */
function anSpur(q,art,x,y,z,s,flach,col){const g=grp(x,y,z,q);g.scale.setScalar(s);if(flach)g.rotation.x=-Math.PI/2;col=col||0x4a3424;const D=(r,px,py,sx,sy)=>{const m=cyl(r,.06,col,px,py,0,g);m.rotation.x=Math.PI/2;m.scale.x=r*(sx||1);m.scale.z=r*(sy||1);return m};
  if(art==='elefant'){D(.9,0,0,1,1.05);for(let i=0;i<4;i++)D(.17,-.5+i*.33,.82,1,1)}
  else if(art==='giraffe'){[-1,1].forEach(q2=>D(.3,q2*.2,0,.8,1.8))}
  else if(art==='zebra'){const m=new THREE.Mesh(bwGeo('anHuf',()=>new THREE.TorusGeometry(.42,.12,5,12,Math.PI*1.4)),mat(col));m.rotation.z=-.65*Math.PI/2*1.1;g.add(m)}
  else if(art==='loewe'){D(.45,0,-.15,1.1,.8);[[-.45,.35],[-.15,.55],[.15,.55],[.45,.35]].forEach(p=>D(.15,p[0],p[1],1,1.2))}
  else if(art==='vogel'){[[-.5,.6],[0,.75],[.5,.6]].forEach(p=>{const b=box(.12,.8,.06,col,p[0]*.5,p[1]*.5,0,g);b.rotation.z=-p[0]*.9});box(.12,.4,.06,col,0,-.2,0,g)}
  else if(art==='nashorn'){D(.62,0,0,1,1);[[-.5,.5],[0,.7],[.5,.5]].forEach(p=>D(.2,p[0],p[1],1,1))}
  else{D(.2,0,0,1,1.3);for(let i=0;i<4;i++)D(.06,-.15+i*.1,.28,1,1)}return g}
function ortBesucherzentrum(){const R=rahmen('Besucherzentrum mit Wand der Tierspuren'),g=R.g;
  R.sch(0,0,13.6,0xd2b48a,.05);R.sch(0,2.4,4.6,0xe0cc98,.08);
  /* großes Rundhaus aus Lehm mit Strohdach, Vordach aus Holz */
  {const h=svRundhaus(g,-6.4,-6.2,4.4,3.6,0xc89a6a,.5);R.k(-6.4,-6.2,4.7);const q=grp(-4.2,0,-2.6,g);q.rotation.y=.5;[[-1.6,0],[1.6,0]].forEach(p=>cyl(.12,3,SVF.holzD,p[0],1.5,p[1],q,true));const d=box(4,.12,2.2,SVF.stroh,0,3.1,-.7,q,true);d.rotation.x=.15;
    for(let i=0;i<5;i++)sph(.3,SVB[i],-1.6+i*.8,3.15-.12,.2,q,.7,.45,.7)}
  /* Wand der Tierspuren: lange, helle Lehmwand mit Abdrücken in Lebensgröße */
  {const q=grp(5.2,0,-6.6,g);q.rotation.y=-.35;box(10.4,3.6,.6,0xe8d8b4,0,1.8,0,q,true);box(10.8,.3,.8,0x9a6a3a,0,3.7,0,q);box(10.6,.4,.7,0xb89a72,0,.2,0,q);for(let i=0;i<6;i++)box(.2,3.6,.7,0xd0bc94,-5+i*2,1.8,0,q);
    const W=grp(0,0,.31,q);[['elefant',-4,2,.9],['giraffe',-2,2.4,1],['zebra',0,2.2,.8],['loewe',2,2.2,.9],['nashorn',4,2.1,.85],['vogel',-3.1,.9,.8],['erdmann',-1,1,1.6],['loewe',1,.9,.55],['vogel',3,1,.6]].forEach(p=>anSpur(W,p[0],p[1],p[2],0,p[3],false));
    [-4,-2,0,2,4].forEach((x,i)=>{const t=grp(x,0,.6,q);box(1.4,.12,.4,SVF.holz,0,.9,0,t);const c=sph(.22,[0xe8e2d4,0xc8a878][i%2],0,1.1,0,t,1,.6,1)});R.kasten(5.2,-6.6,10.8,1.4,-.35)}
  /* Spurenpfad im Sand quer über den Platz: Elefant, Zebra, Giraffe und Löwe sind hier gelaufen */
  {const S=grp(0,.1,0,g);for(let i=0;i<7;i++){anSpur(S,'elefant',-9+i*2.2,0,6.4-i*.5,.55,true,0x9a7a52);anSpur(S,'zebra',-8.6+i*1.6,0,9.4-i*.2,.4,true,0x9a7a52)}for(let i=0;i<6;i++)anSpur(S,'loewe',4+i*1.3,0,3.6+(i%2)*.6,.38,true,0x9a7a52)}
  /* Tisch mit Gipsabdrücken zum Anfassen */
  {const q=grp(7.4,0,2.8,g);q.rotation.y=-.6;box(3.6,.14,1.4,SVF.holz,0,1.05,0,q,true);[[-1.6,-.6],[1.6,-.6],[-1.6,.6],[1.6,.6]].forEach(p=>box(.12,1,.12,SVF.holzD,p[0],.5,p[1],q));
    ['elefant','zebra','loewe','vogel'].forEach((a,i)=>{const p=grp(-1.2+i*.8,1.14,0,q);cyl(.36,.08,0xf2eee4,0,0,0,p);anSpur(p,a,0,.05,0,.3,true,0x9a8a74)});R.kasten(7.4,2.8,3.8,1.6,-.6);
    const k=svMensch(6.4,4.4,Math.PI-.6,3,{s:1},g);k.ar.rotation.x=-1.3;R.k(6.4,4.4,.5);const l=svMensch(8.8,4,Math.PI-.9,6,{s:1},g);armSchwung(l,'al',1.2,.3,1.8,0);R.k(8.8,4,.5)}
  /* Führerin zeigt auf die Wand, Kinder schauen zu, eins tastet die Elefantenspur ab */
  {const f=svR(R,2.4,-3,-2.3,0,{ranger:1});armSchwung(f,'ar',2.2,.25,1.1,0);[[0,-1.2,Math.PI*.9,2],[1.6,-.4,Math.PI+.2,5],[3.6,-1.8,-2.7,8,1],[-.8,-4,Math.PI*.85,11,1]].forEach((p,i)=>{const m=svR(R,p[0],p[1],p[2],p[3],{s:1});if(p[4])m.ar.rotation.x=-2})}
  /* Bank im Schatten der Akazie, Eltern ruhen sich aus */
  {const p=R.P(-9.6,3.4);svAkazie(p[0],p[1],1.05);const q=grp(-7.6,0,4.2,g);q.rotation.y=.8;box(3,.12,.7,SVF.holz,0,.6,0,q,true);[-1.2,1.2].forEach(x=>box(.2,.6,.6,SVF.holzD,x,.3,0,q));R.kasten(-7.6,4.2,3.2,1,.8);svMensch(-8.1,3.7,.8,10,{gast:1,sitzt:1,y:.67},g);svMensch(-7.1,4.7,.8,13,{gast:1,sitzt:1,y:.67},g)}
  [[11,-4],[-11.4,-1]].forEach(p=>{const q=R.P(p[0],p[1]);svEuphorbie(q[0],q[1],.8)});anRand(R,44,12.6,14.6)}
/* ---------- Platz der Safari-Jeeps: Jeeps im Schatten eines Solardachs, Ladekabel, Gäste steigen ein, Gepäck, Fahrerin prüft die Reifen ---------- */
function ortJeeps(){const R=rahmen('Platz der Safari-Jeeps'),g=R.g;
  R.sch(0,0,13.4,0xc8aa7a,.05);for(let i=0;i<4;i++)box(.2,.04,7.2,0xf2eee4,-9+i*6,.1,-4.6,g);
  /* Solardach über den Stellplätzen */
  {const q=grp(-3,0,-4.6,g);[-9,-3,3,9].forEach(x=>[-3.2,3.2].forEach(z=>cyl(.15,4.8,0x8a8a8a,x*.95,2.4,z,q,true)));for(let i=0;i<6;i++){const p=box(3.1,.1,7.4,0x1f3d78,-7.6+i*3.04,5,0,q,true);p.rotation.z=.08;box(3.1,.02,.06,0xc8d4e8,-7.6+i*3.04,5.08,-1.2,q).rotation.z=.08;box(3.1,.02,.06,0xc8d4e8,-7.6+i*3.04,5.08,1.2,q).rotation.z=.08}box(19,.2,.2,0x8a8a8a,0,4.8,-3.2,q);box(19,.2,.2,0x8a8a8a,0,4.8,3.2,q);
    [-9,-3,3,9].forEach(x=>[-3.2,3.2].forEach(z=>R.k(-3+x*.95,-4.6+z,.3)))}
  /* drei Jeeps: einer lädt Strom, einer wird beladen, in einen steigen Gäste ein */
  const J=[[-9,-4.6,Math.PI/2,0x8a8a5a,0],[-3,-4.6,Math.PI/2,0x6a7a4a,2],[3,-4.6,Math.PI/2,0xc8b48a,3]];
  J.forEach((p,i)=>{const j=svJeep(g,{leute:p[4],i:i*5,farbe:p[3]});j.position.set(p[0],0,p[1]);j.rotation.y=p[2];j.scale.setScalar(.72);R.kasten(p[0],p[1],2.4,5.4,0)});
  {const q=grp(-9,0,-9.4,g);box(.8,1.6,.5,0xe8e8e4,0,.8,0,q,true);box(.5,.3,.05,0x4ac06a,0,1.2,.26,q);const P=[[0,.9,.3],[0,.3,.9],[0,.2,2.2],[.4,1.2,2.8]];for(let i=0;i<3;i++)deStab(q,P[i],P[i+1],.05,0x2a2a2e);R.k(-9,-9.4,.6)}
  /* Gepäck und Wasserkisten am Stellplatz 4 */
  {for(let i=0;i<4;i++)box(.9,.6,.5,[0x3a6a8a,0x8a4a3a,0x4a6a3a,0x6a5a8a][i],7.6+(i%2)*1.1,.3+Math.floor(i/2)*.6,-6.4,g,true);for(let i=0;i<3;i++){box(1,.5,.7,0x3a7ac0,9.6,.25+i*.5,-3.6,g,true);for(let k=0;k<6;k++)cyl(.1,.3,0xd8ecf8,9.3+(k%3)*.3,.6+i*.5,-3.8+Math.floor(k/3)*.4,g)}R.kasten(8.2,-6.4,2.4,.8,0);R.kasten(9.6,-3.6,1.2,.9,0);
    const a=svR(R,6.6,-4.4,Math.PI/2,4,{ranger:1});armSchwung(a,'ar',1.6,.5,2,0);const b=svR(R,8.4,-1.8,-2.4,9,{gast:1,ruck:SVB[2]});b.al.rotation.x=-.4}
  /* Gäste warten mit Rucksäcken und Kameras, Rangerin liest die Liste vor */
  {const r=svR(R,-4.4,3.4,Math.PI*.8,1,{ranger:1});const c=grp(0,-.8,.3,r.al);box(.5,.66,.04,0xf6f2e6,0,0,0,c);r.al.rotation.x=-1.2;
    [[-7,4.8,2.4,2],[-6.2,6.6,2.6,7,1],[-8.4,6.6,2.2,12],[-4.8,6.8,Math.PI*.9,5,1]].forEach((p,i)=>{const m=svR(R,p[0],p[1],p[2],p[3],{gast:1,s:p[4]?1:1.3,ruck:SVB[(i*3)%8],fernglas:i===2});if(i===0)armSchwung(m,'ar',2.4,.3,3,0)})}
  /* Fahrerin prüft den Reifen, Werkzeugkiste */
  {const m=svMensch(.6,-1.2,Math.PI*.6,6,{ranger:1,hut:0},g);m.g.position.y=-.4;m.ar.rotation.x=-1.2;m.al.rotation.x=-1;R.k(.6,-1.2,.5);box(.9,.4,.45,0xd8402e,1.8,.2,-.4,g,true);R.k(1.8,-.4,.6)}
  [[-12,2],[11.4,4.2],[11.8,-9.4],[-12.4,-10]].forEach((p,i)=>{const q=R.P(p[0],p[1]);if(i%2)svAkazie(q[0],q[1],.85);else svBusch(q[0],q[1],1)});anRand(R,40,12.6,14.6)}
/* ---------- Aussichtsturm aus Holz: hoher Turm mit Strohdach, Treppen, Menschen mit Ferngläsern oben, Fernrohr unten, Giraffe frisst an der Akazie daneben ---------- */
function ortAussichtsturm(){const R=rahmen('Aussichtsturm aus Holz'),g=R.g,H=9;
  R.sch(0,0,11.6,0xd2b48a,.05);
  {const q=grp(0,0,-3.6,g);[[-2.6,-2.6],[2.6,-2.6],[-2.6,2.6],[2.6,2.6]].forEach(p=>{cyl(.3,H+4.4,SVF.holzD,p[0],(H+4.4)/2,p[1],q,true);box(.9,.4,.9,0x9a8a74,p[0],.2,p[1],q)});
    for(let i=0;i<3;i++){const y=1.6+i*2.8;[[0,-2.6,5.2,.18],[0,2.6,5.2,.18]].forEach(b=>box(b[2],b[3],.18,SVF.holz,b[0],y,b[1],q));[[-2.6,0],[2.6,0]].forEach(b=>box(.18,.18,5.2,SVF.holz,b[0],y,b[1],q));const d1=box(.14,.14,7.2,SVF.holz,-2.6,y+1.4,0,q);d1.rotation.x=.75;const d2=box(.14,.14,7.2,SVF.holz,2.6,y+1.4,0,q);d2.rotation.x=-.75}
    box(6.6,.3,6.6,SVF.holz,0,H,0,q,true);for(let i=0;i<9;i++)box(6.6,.04,.12,SVF.holzD,0,H+.17,-3.1+i*.78,q);[[0,-3.2,6.6,.14],[0,3.2,6.6,.14]].forEach(b=>{box(b[2],.14,b[3],SVF.holzD,b[0],H+1.2,b[1],q);for(let i=0;i<9;i++)box(.1,1.2,.1,SVF.holz,-3.2+i*.8,H+.6,b[1],q)});[[-3.2,0],[3.2,0]].forEach(b=>{box(.14,.14,6.6,SVF.holzD,b[0],H+1.2,b[1],q);for(let i=0;i<9;i++)box(.1,1.2,.1,SVF.holz,b[0],H+.6,-3.2+i*.8,q)});
    const d=cone(5.4,3.2,SVF.stroh,0,H+4.4+1.6,0,q,true);d.rotation.y=.785;cone(5.5,.4,dk(SVF.stroh,.85),0,H+4.5,0,q).rotation.y=.785;
    /* Treppe im Zickzack an der Vorderseite */
    for(let f=0;f<3;f++){const s=f%2?-1:1,y0=f*3,z0=3.4;for(let i=0;i<10;i++)box(1.2,.12,.4,SVF.holz,s*(-2.2+i*.48),y0+.3+i*.3,z0,q,true);deStab(q,[s*-2.6,y0+1.3,z0+.6],[s*2.4,y0+4.3,z0+.6],.07,SVF.holzD);box(1.4,.14,1.2,SVF.holz,s*2.9,y0+3.2,z0,q)}
    [[-1.6,-1.2,0,3,1],[1.4,-1.6,.4,8,0],[0,1.2,-2.6,11,1],[-2,1.8,-.5,5,0]].forEach((p,i)=>{const m=svMensch(p[0],p[1],p[2]+Math.PI,p[3],{gast:1,s:p[4]?1:1.3,fernglas:i<2},q);m.g.position.y=H+.15;if(i===2)armSchwung(m,'ar',2.6,.3,2,0)});
    R.kasten(0,-3.6,6.2,6.2,0);R.kasten(0,-.2,6.2,1.4,0)}
  /* Fernrohr auf einem Ständer, Kind schaut hindurch */
  {const q=grp(5.6,0,3.4,g);q.rotation.y=-.5;cyl(.1,1.4,0x6a6a6e,0,.7,0,q,true);const r=cyl(.16,1.2,0x2a4a6a,.2,1.5,0,q);r.rotation.z=1.35;cyl(.2,.1,0x2a4a6a,.78,1.58,0,q).rotation.z=1.35;R.k(5.6,3.4,.5);const k=svMensch(4.4,3.8,1.2,4,{s:1},g);k.ar.rotation.x=-1.5;k.al.rotation.x=-1.5;R.k(4.4,3.8,.5)}
  /* Giraffe frisst an der Akazie neben dem Turm */
  {const p=R.P(-7.8,-7.4);svAkazie(p[0],p[1],1.2);const t=svGiraffe(g,{});t.position.set(-5.2,0,-8.6);t.rotation.y=2.6;leben(t);R.k(-5.2,-8.6,1.6)}
  /* Bank am Fuß des Turms */
  {const q=grp(-5.4,0,2.4,g);q.rotation.y=.4;box(3,.12,.7,SVF.holz,0,.6,0,q,true);[-1.2,1.2].forEach(x=>box(.2,.6,.6,SVF.holzD,x,.3,0,q));R.kasten(-5.4,2.4,3.2,1,.4);svMensch(-5.4,2.4,.4,12,{gast:1,sitzt:1,y:.67},g)}
  [[8.6,-6],[9.6,1.4]].forEach((p,i)=>{const q=R.P(p[0],p[1]);if(i)svEuphorbie(q[0],q[1],.8);else svAkazie(q[0],q[1],.95)});anRand(R,36,10.8,12.6)}
function etappeAN(){[ortRangerStation,ortBesucherzentrum,ortJeeps,ortAussichtsturm].forEach(f=>{try{f()}catch(e){console.error('Fehler in '+f.name+':',e)}})}
/* ---------- Teil df.js ---------- */
/* ==================== Gebiet Dorf (7 Orte, Kürzel df) ==================== */
/* Ein Dorf von heute: Schule mit Solarstrom, Brunnen, Markt, Felder, Hirtinnen und Hirten, Werkstatt, Kiosk mit Ladestation. Heutige Kleidung, Handys, Fahrräder, Wellblech und Ziegel neben Lehm; keine Trachten. */
/* Lokale Koordinaten je Ort: +z zeigt zum Eingang. Der Streifen |x|<2.5 vom Eingang bis etwa zur Mitte bleibt frei. Tiere schauen nach +x, Menschen mit rot 0 nach +z. */
const DFF={putz:0xece0c0,band:0x3f6fa8,erde:0xc89c6c,erdeD:0x8a5e3a,beet:0x7a4a2a,beton:0xb8b4ac,kanister:0xf0c020,uni:0x4a8ad0,uniD:0x24345a,plane:0x2f6fb0};
/* Wellblechdach (lokal in par), Platte w x d, Neigung nx (positiv: Vorderkante +z tiefer), mit Rippen */
function dfBlech(par,w,d,x,y,z,col,nx){const g=grp(x,y,z,par);g.rotation.x=nx||0;box(w,.08,d,col,0,0,0,g,true);const n=Math.round(w/.6);for(let i=0;i<n;i++)box(.08,.05,d+.02,dk(col,.84),-w/2+(i+.5)*w/n,.06,0,g);box(w+.04,.07,.1,dk(col,.7),0,-.02,d/2,g);return g}
/* Solarplatte mit Rahmen und Zellen-Linien (lokal) */
function dfSolar(par,x,y,z,w,d,nx){const g=grp(x,y,z,par);g.rotation.x=nx||0;box(w+.1,.05,d+.1,0xc8ccd0,0,0,0,g);box(w,.06,d,0x1f3d78,0,.02,0,g);const n=Math.max(2,Math.round(w/.55));for(let i=1;i<n;i++)box(.025,.065,d,0x8aa0c8,-w/2+i*w/n,.025,0,g);box(w,.065,.025,0x8aa0c8,0,.025,0,g);return g}
/* Wasserkanister (20 Liter, meist gelb) */
function dfKanister(par,x,y,z,col,ry){const g=grp(x,y,z,par);g.rotation.y=ry||0;col=col||DFF.kanister;box(.44,.6,.28,col,0,.3,0,g,true);box(.26,.1,.1,dk(col,.78),-.05,.65,0,g);cyl(.055,.1,0x2a5ab0,.14,.64,0,g);return g}
/* Handy in der Hand (Arm nach vorn), Bildschirm leuchtet */
function dfHandy(m,arm,a){const A=m[arm||'al'],h=grp(0,-.74,.14,A);box(.15,.26,.04,0x1a1a1e,0,0,0,h);box(.12,.2,.012,0x7ac0ea,0,0,.026,h);A.rotation.x=-(a||1.2);return h}
/* Stab in der Hand (Hirtenstab, Stock) */
function dfStab(m,arm,len){const h=grp(0,-.76,.06,m[arm||'al']);len=len||2.6;cyl(.045,len,0x7a5230,0,len*.18,0,h);return h}
/* Hacke in der Hand: Stiel verlängert den Arm, Blatt am Ende */
function dfHacke(m,arm){const h=grp(0,-.76,0,m[arm||'ar']);cyl(.06,1.7,0x8a6038,0,-.85,0,h);const b=box(.56,.4,.06,0x6a6a6e,0,-1.72,.16,h);b.rotation.x=-1.1;return h}
/* Hacken: beide Arme schwingen mit der Hacke auf und ab */
function dfHackt(m,ph){dfHacke(m,'ar');armSchwung(m,'ar',1.2,.32,2.2,ph||0);armSchwung(m,'al',1.15,.3,2.2,ph||0)}
/* Gießkanne in der Hand */
function dfKanne(m,arm,col){const h=grp(0,-.82,.1,m[arm||'ar']);col=col||0x3f9a4a;cyl(.2,.42,col,0,-.1,0,h);deStab(h,[0,-.25,.16],[0,-.5,.62],.04,col);cyl(.07,.06,col,0,-.52,.64,h);box(.04,.3,.04,col,0,.18,-.05,h);return h}
/* Wassertropfen, die von (x,y,z) in Richtung (dx,dz) zu Boden fallen */
function dfTropfen(par,x,y,z,dx,dz,n,col,v){const g=grp(x,0,z,par),P=[];for(let i=0;i<n;i++)P.push(sph(.06,col||0x9ad4f0,0,y,0,g,1,1.6,1));bewegt(g,t=>{P.forEach((p,i)=>{const f=(t*(v||1.3)+i/n)%1;p.position.set(dx*f+Math.sin(i*2.1)*.06,y*(1-f*f)+.05,dz*f+Math.cos(i*1.7)*.06)})});return g}
/* Huhn, pickt (lokal) */
function dfHuhn(par,x,z,ry,col,ph){const g=grp(x,0,z,par);g.rotation.y=ry||0;col=col||0xb8643a;ph=ph||0;[-1,1].forEach(q=>cyl(.025,.3,0xe8a030,0,.15,q*.08,g));const k=grp(0,.3,0,g);sph(.24,col,0,.1,0,k,1.3,1,.9);const s=cone(.15,.34,dk(col,.7),-.32,.24,0,k);s.rotation.z=.7;sph(.14,col,.28,.32,0,k);box(.05,.12,.03,0xd8302a,.29,.47,0,k);const b=cone(.04,.12,0xe8a030,.44,.3,0,k);b.rotation.z=-1.57;sph(.04,0xd8302a,.34,.2,0,k,1,1.4,.6);[-1,1].forEach(q=>sph(.03,0x1a1410,.36,.36,q*.09,k));
  bewegt(k,t=>{const u=Math.max(0,Math.sin(t*2.6+ph));k.rotation.z=-u*.7+Math.sin(t*.9+ph)*.05;k.position.y=.3-u*.06});return g}
/* Bank (lokal) mit Hindernis; Sitzhöhe .67 */
function dfBank(R,x,z,rot,len,col){len=len||2.8;const q=grp(x,0,z,R.g);q.rotation.y=rot||0;box(len,.12,.7,col||SVF.holz,0,.6,0,q,true);[-1,1].forEach(s=>box(.16,.6,.6,SVF.holzD,s*(len/2-.3),.3,0,q));R.kasten(x,z,len+.2,.9,rot||0);return q}
/* Hocker (lokal), Höhe h */
function dfHocker(par,x,z,h,col){const q=grp(x,0,z,par);cyl(.26,.08,col||SVF.holz,0,h-.04,0,q);[0,2.1,4.2].forEach(a=>{const b=cyl(.035,h,SVF.holzD,Math.cos(a)*.17,h/2,Math.sin(a)*.17,q)});return q}
/* Fahrrad (fährt nach +x), 1,45-fach (Räder etwa 0,7 m), Gepäckträger hinten; gibt Gruppe und Räder zurück */
let DF_REIF=null,DF_MREIF=null;
function dfRad(par,x,z,ry,col){DF_REIF=DF_REIF||new THREE.TorusGeometry(.42,.05,5,14);const g=grp(x,0,z,par);g.rotation.y=ry||0;const k=grp(0,0,0,g);k.scale.setScalar(1.45);col=col||0x2a4a8a;
  const W=[-.68,.68].map(s=>{const w=grp(s,.47,0,k);w.add(new THREE.Mesh(DF_REIF,mat(0x2a2a2e)));box(.8,.03,.03,0x9a9a9e,0,0,0,w);box(.03,.8,.03,0x9a9a9e,0,0,0,w);return w});
  [[[-.68,.47,0],[-.1,.5,0]],[[-.1,.5,0],[.5,1.05,0]],[[-.68,.47,0],[-.25,1.0,0]],[[-.25,1.0,0],[.5,1.05,0]],[[-.1,.5,0],[-.28,1.05,0]],[[.68,.47,0],[.5,1.2,0]]].forEach(p=>deStab(k,p[0],p[1],.035,col));
  box(.36,.07,.16,0x2a2a2e,-.3,1.1,0,k);box(.06,.06,.62,0x2a2a2e,.5,1.24,0,k);box(.5,.04,.3,0x5a5a5e,-.75,.95,0,k);sph(.06,0xfff4d0,.62,1.08,0,k);return {g,k,W}}
/* Motorrad (fährt nach +x) */
function dfMotorrad(par,x,z,ry,col){DF_MREIF=DF_MREIF||new THREE.TorusGeometry(.55,.15,6,16);const g=grp(x,0,z,par);g.rotation.y=ry||0;col=col||0xc83a2e;
  [-1.05,1.05].forEach(s=>{const w=new THREE.Mesh(DF_MREIF,mat(0x1e1e22));w.position.set(s,.7,0);g.add(w);const n=cyl(.18,.24,0xb8b8b0,s,.7,0,g);n.rotation.x=Math.PI/2;const f=box(.9,.08,.36,col,s,1.38,0,g);f.rotation.z=s>0?-.3:.3});
  deStab(g,[1.05,.7,0],[.75,1.85,0],.06,0x9a9a9e);box(1.1,.45,.4,0x5a5a5e,0,.95,0,g);cyl(.08,1.1,0xa8a8a8,-.5,.6,.32,g).rotation.z=1.4;sph(.45,col,.35,1.5,0,g,1.1,.55,.7);box(1.3,.16,.5,0x1e1e22,-.55,1.55,0,g);box(.5,.1,.46,0x5a5a5e,-1.3,1.45,0,g);
  box(.08,.08,1.2,0x2a2a2e,.72,1.95,0,g);sph(.16,0xfff4d0,.95,1.65,0,g,.7,1,1);[-1,1].forEach(q=>{deStab(g,[.72,1.95,q*.5],[.66,2.35,q*.62],.025,0x2a2a2e);sph(.08,0xc8d4dc,.66,2.38,q*.62,g,.4,1,1)});return g}
/* Rinder (Zebu mit Höcker, Wamme und großen geschwungenen Hörnern), Ziegen, Esel, Hund: Grundbau svVier */
function dfZebuO(o){o=o||{};const F=o.f||0xe8e2d6,D=dk(F,.86);return Object.assign({f:F,b:D,h:1.35,bl:1.25,bh:.6,bw:.48,lr:.13,huf:0x2a2420,nl:.45,nr:.3,na:.75,hr:.36,hl:1.65,ht:.55,sc:o.sc||0x4a4040,hf:o.kopf||F,ohr:[.9,'haengt'],sl:1.25,sq:0x2a2420,grasen:1.1,tempo:3,
  x:(g,k,kh,nk,tl)=>{sph(.5,o.hump||F,.72,2.2,0,k,.8,1,.7).castShadow=true;sph(.3,D,1.12,1.42,0,k,.95,1.35,.3);
    const H=o.horn||0xd8ccb0;[-1,1].forEach(z=>{const P=[[-.06,.26,z*.18],[-.12,.42,z*.44],[-.08,.7,z*.6],[.04,.95,z*.52]];for(let i=0;i<3;i++){deStab(kh,P[i],P[i+1],.075-i*.018,i<2?H:dk(H,.6));sph(.075-i*.018,i<2?H:dk(H,.6),P[i+1][0],P[i+1][1],P[i+1][2],kh)}});sph(.16,F,-.08,.26,0,kh,1,.6,1.6)}},o)}
const dfZebu=automerge(function(par,o){return svVier(par,dfZebuO(o))});
function dfZiegeO(o){o=o||{};const F=o.f||0xf2eee6;return Object.assign({f:F,b:o.b||F,h:.62,bl:.55,bh:.3,bw:.24,lr:.05,huf:0x2a2420,nl:.42,nr:.12,na:.45,hr:.2,hl:1.5,ht:.35,sc:o.sc||F,hf:o.kopf||F,ohr:[.9,'haengt'],sl:.22,grasen:.9,tempo:6,
  x:(g,k,kh,nk,tl)=>{[-1,1].forEach(z=>{const c=cone(.05,.4,0x8a7a62,-.1,.3,z*.08,kh);c.rotation.z=.9});sph(.06,dk(o.kopf||F,.6),.33,-.26,0,kh,.6,1.6,.6);tl.rotation.z=-2.4}},o)}
const dfZiege=automerge(function(par,o){return svVier(par,dfZiegeO(o))});
const dfEsel=automerge(function(par,o){o=o||{};return svVier(par,Object.assign({f:0x8e8a86,b:0xd8d4cc,h:1.15,bl:.85,bh:.42,bw:.34,lr:.08,huf:0x2a2420,nl:.6,nr:.2,na:.6,hr:.27,hl:1.7,ht:.3,sc:0xe8e4dc,ohr:[2.2,'spitz'],ef:0x6a6460,sl:.8,sq:0x3a3430,grasen:1.3,tempo:4,
  x:(g,k)=>{box(.9,.06,.9,0x8a3a2a,.05,1.82,0,k);box(.2,.08,.95,0x5a3a22,.05,1.86,0,k);[-1,1].forEach(z=>{box(.06,.5,.04,0x5a3a22,.05,1.6,z*.47,k);dfKanister(k,.05,1.05,z*.52,DFF.kanister,Math.PI/2)})}},o))});
function dfHundO(o){return Object.assign({f:0xb8844a,b:0xe0c090,h:.6,bl:.55,bh:.26,bw:.2,lr:.06,huf:0x3a2418,nl:.25,nr:.14,na:.5,hr:.2,hl:1.4,ht:.1,sc:0x3a2418,ohr:[.9,'spitz'],sl:.55,tempo:7},o||{})}
/* Tier geht im Ort eine feste Runde (lokale Punkte); mk(par) baut das Tier */
function dfTierRunde(R,pts,v,ph,mk){const B=bahn(pts),w=grp(0,0,0,R.g),a=mk(w);leben(a);bewegt(w,t=>{const p=B.at(t*v+ph);w.position.set(p[0],0,p[1]);w.rotation.y=Math.atan2(-p[3],p[2])});return a}
/* Trog aus Beton mit Wasser (lokal), Hindernis */
function dfTrog(R,x,z,ry,len){const q=grp(x,0,z,R.g);q.rotation.y=ry||0;len=len||2.6;box(len,.3,.9,DFF.beton,0,.15,0,q,true);[-1,1].forEach(s=>{box(len,.3,.12,DFF.beton,0,.45,s*.39,q);box(.12,.3,.9,DFF.beton,s*(len/2-.06),.45,0,q)});box(len-.24,.04,.66,0x6aa8c8,0,.5,0,q);R.kasten(x,z,len+.2,1.1,ry||0);return q}
/* Obst- oder Gemüsehaufen aus Kugeln (Instanzen, lokal): Lagen übereinander */
function dfHaufen(R,cx,cy,cz,col,s,lagen,f2){for(let L=0;L<lagen;L++){const m=Math.max(1,(lagen-L)*3-2),rr=(lagen-L-1)*s*.95;for(let i=0;i<m;i++){const a=i/m*6.283+L;R.i('sph',cx+Math.cos(a)*rr,cy+s*(.8+L*1.35),cz+Math.sin(a)*rr,s,s*.9,s,(f2&&i%3===1)?f2:col,a)}}}
/* Sack mit offenem Rand und Inhalt (lokal) */
function dfSack(par,x,z,inhalt,s){const q=grp(x,0,z,par);q.scale.setScalar(s||1);cyl(.42,.8,0xc8b080,0,.4,0,q,true);cyl(.5,.16,0xb8a070,0,.82,0,q);cyl(.4,.06,inhalt,0,.86,0,q);sph(.3,inhalt,0,.86,0,q,1,.35,1);return q}
/* Korb aus Sisal mit farbigen Streifen (lokal) */
function dfKorb(par,x,y,z,r,h,cols,ry){const q=grp(x,y,z,par);q.rotation.y=ry||0;cyl(r,h,0xd8c090,0,h/2,0,q,true);cols.forEach((c,i)=>cyl(r*1.02,h*.12,c,0,h*(.2+i*.24),0,q));cyl(r*.9,.02,0x8a6a40,0,h+.005,0,q);return q}
/* Rand eines Orts: Büsche, Gras, Steine, Euphorbien-Hecken; ohne(x,z) lässt Stellen frei */
function dfRand(R,n,r0,r1,ohne){for(let i=0;i<n;i++){const a=i/n*6.283+i*.29,q=r0+(r1-r0)*((i*7)%10)/10,x=Math.cos(a)*q,z=Math.sin(a)*q;if(Math.abs(x)<3.4&&z>0)continue;if(ohne&&ohne(x,z))continue;const p=R.P(x,z);if(imSee(p[0],p[1],.6))continue;
  if(i%5===0)svBusch(p[0],p[1],.7+(i%3)*.15);else if(i%5===1){svGras(p[0],p[1],1.3);svGras(p[0]+.6,p[1]+.3,1)}else if(i%5===2)R.i('sphT',x,.22,z,.5,.36,.44,[0xb4a088,0xa8947c][i%2],i);else if(i%5===3)svEuphorbie(p[0],p[1],.42+(i%3)*.06);else svGras(p[0],p[1],1.6)}}

/* ---------- Dorfschule mit Schulgarten: Schulhaus mit Wellblechdach, Solarplatten und Wassertank, offener Klassenraum mit Tafel, Bänken und Kindern in Schuluniform, Lehrerin, Schulgarten mit Beeten, Fußballplatz ---------- */
function ortDfSchule(){const R=rahmen('Dorfschule mit Schulgarten'),g=R.g;
  R.sch(0,0,14.4,0xcaa070,.04);
  /* weiß gekalkte Steine säumen den Weg zum Klassenraum; Hüpfekästchen mit Kreide, ein Mädchen hüpft */
  for(let i=0;i<13;i++){const z=6.2-i*.95;R.i('sphT',.3+(6.2-z)*.05,.14,z,.3,.2,.26,0xf2f0ea,i)}
  {const H=grp(-2.4,0,1.6,g),L=(w,d,x,z)=>box(w,.02,d,0xf6f4ee,x,.05,z,H);[[0,0],[0,1.1],[-.55,2.2],[.55,2.2],[0,3.3]].forEach(p=>{L(1.1,.06,p[0],p[1]-.55);L(1.1,.06,p[0],p[1]+.55);L(.06,1.1,p[0]-.55,p[1]);L(.06,1.1,p[0]+.55,p[1])});
    const m=svMensch(0,0,Math.PI,13,{s:1,j:0xf4f0e6,h:DFF.uniD,rock:DFF.uniD,st:'zoepfe'},H);bewegt(m.g,t=>{const u=(t*.5)%1;m.g.position.z=u*3.3;m.g.position.x=Math.sin(u*Math.PI*3)*.1;m.g.position.y=Math.abs(Math.sin(t*.5*Math.PI*3))*.45;m.bl.rotation.x=-.6});m.g.userData.fahrt=1}
  for(let i=0;i<10;i++){const a=i*2.2+.4,q=7+i%3*1.6,x=Math.cos(a)*q,z=Math.sin(a)*q;if(Math.abs(x)<3||x>3.4&&z>-4.8&&z<7.4||z<-5.6||x<-4&&z<5.4)continue;const p=R.P(x,z);svGras(p[0],p[1],.9)}
  const uni=(i,o)=>Object.assign({s:1,j:i%3===2?0xf4f0e6:DFF.uni,h:DFF.uniD,rock:i%2?DFF.uniD:undefined},o||{});
  /* Schulhaus: links Lehrerzimmer mit Tür und Gitterfenster, rechts offener Klassenraum (vorn halbhohe Mauer mit Pfeilern) */
  {const B=grp(0,0,-9.4,g),W=DFF.putz,Bd=DFF.band;
    box(16,4.2,.3,W,0,2.1,-2.85,B,true);box(16.04,1.2,.34,Bd,0,.6,-2.85,B);box(16,.4,.3,W,0,4.4,-2.85,B);
    [-7.85,7.85].forEach(x=>{box(.3,4.2,5.4,W,x,2.1,0,B,true);box(.34,1.2,5.44,Bd,x,.6,0,B)});box(.3,4.2,5.4,W,-2.5,2.1,0,B,true);
    box(5.35,4.2,.3,W,-5.175,2.1,2.85,B,true);box(5.39,1.2,.34,Bd,-5.175,.6,2.85,B);box(1.1,2.5,.1,0x2f6fb0,-6.5,1.25,3.04,B);box(1.3,.12,.14,0xe8e4dc,-6.5,2.56,3.04,B);sph(.06,0xd8c048,-6.1,1.25,3.1,B);
    box(1.6,1.2,.1,0x3a4a5a,-3.9,2.3,3.04,B);for(let i=0;i<5;i++)box(.05,1.2,.06,0x2a2a2e,-4.6+i*.35,2.3,3.1,B);box(1.8,.1,.16,0xe8e4dc,-3.9,1.65,3.06,B);
    /* halbhohe Mauer vorn mit Lücke als Eingang, Pfeiler, Balken */
    [[-.575,3.55],[6.25,2.9]].forEach(p=>{box(p[1],1.1,.3,Bd,p[0],.55,2.85,B,true);box(p[1]+.04,.1,.36,W,p[0],1.12,2.85,B)});[1.2,4.8].forEach(x=>box(.36,4.1,.36,W,x,2.05,2.85,B,true));box(10.4,.4,.34,W,2.7,3.95,2.85,B);
    /* Rückseite: gemalte Buchstaben und Zahlen, zwei Fenster */
    llWort(B,'ABC',-4.2,2.4,-3.04,.9,.05,[0xd8402e,0x2f8fd0,0x3f9a4a],Math.PI);llWort(B,'123',4.2,2.4,-3.04,.9,.05,[0xf0b82a,0x8a4ab0,0xe8822a],Math.PI);[0,7].forEach(x=>{box(1.4,1,.06,0x3a4a5a,x,2.6,-3.03,B);box(1.6,.1,.12,0xe8e4dc,x,2.05,-3.05,B)});
    [[-8.03,-1.2],[-8.03,1.2],[8.03,0]].forEach(p=>{box(.06,1.0,1.4,0x3a4a5a,p[0],2.5,p[1],B);for(let i=0;i<4;i++)box(.08,1.0,.05,0x2a2a2e,p[0],2.5,p[1]-.5+i*.33,B);box(.12,.1,1.6,0xe8e4dc,p[0],1.95,p[1],B)});
    /* Boden, Tafel mit Kreide-Rechnungen, Ablage */
    box(10,.1,5.4,0xb0a89c,2.7,.05,0,B);box(5.3,2.3,.08,SVF.holzD,2.7,2.55,-2.66,B);box(5,2,.1,0x2e4a3c,2.7,2.55,-2.63,B);box(5,.08,.16,SVF.holzD,2.7,1.5,-2.56,B);
    llWort(B,'3+4=7',1.9,2.85,-2.57,.55,.02,0xf2f2ea);llWort(B,'10-2=8',2.3,2.0,-2.57,.55,.02,0xf2f2ea);[[4.5,2.9],[4.9,2.6],[4.3,2.3]].forEach(p=>{const c=cyl(.16,.02,0xf2f2ea,p[0],p[1],-2.57,B);c.rotation.x=Math.PI/2});
    /* Pulte mit Bänken, Kinder in Schuluniform schauen zur Tafel */
    let ki=0;const pult=(x,z,n)=>{const q=grp(x,0,z,B);box(2.4,.08,.8,SVF.holz,0,1.0,0,q,true);[-1.1,1.1].forEach(s=>{box(.08,.96,.7,SVF.holzD,s,.5,0,q);box(.08,.56,.4,SVF.holzD,s,.28,.75,q)});box(2.4,.07,.42,SVF.holz,0,.6,.75,q);box(2.4,.3,.05,SVF.holzD,0,.85,-.38,q);
      for(let k=0;k<n;k++){const sx=n===1?0:(k?.55:-.55),m=svMensch(sx,.75,Math.PI,ki+2,uni(ki,{sitzt:1,y:.64}),q);m.al.rotation.x=-1.25;m.ar.rotation.x=-1.25;if(ki===1)armSchwung(m,'ar',2.9,.12,2.2,0);if(ki===4)bewegt(m.kopf,t=>{m.kopf.rotation.y=Math.sin(t*.7)*.35});box(.5,.03,.36,[0xf4f0e6,0x2f8fd0][k%2],sx,1.06,-.05,q);ki++}
      R.kasten(x,-9.4+z+.3,2.6,1.7)};
    pult(-.9,-.6,2);pult(2.7,-.6,1);pult(6.3,-.6,2);pult(-.9,1.3,1);pult(6.3,1.3,2);
    /* Lehrerin zeigt an die Tafel, Tisch mit Büchern und Glocke */
    {const m=svMensch(.9,-1.9,.25,1,{j:0xe8822a,rock:0x2a3a5a,st:'pferd'},B);m.ar.rotation.z=1.25;bewegt(m.ar,t=>{m.ar.rotation.x=-.4-Math.sin(t*1.1)*.15});R.k(.9,-11.3,.5);
      tischL(B,7.0,-2.0,1.2,.6,SVF.holz);box(.5,.12,.4,0xc8302a,6.8,1.07,-2.0,B);box(.48,.1,.38,0x2f6fb0,6.8,1.18,-2.0,B);cone(.12,.2,0xd8b040,7.3,1.11,-2.0,B);R.kasten(7.0,-11.4,1.3,.7)}
    /* Dach mit Solarplatten, Regenrinne zum Tank */
    const D=dfBlech(B,17,7.4,0,4.45,.2,SVF.blech,.08);dfSolar(D,-5.4,.12,-.6,1.8,1.3,0);dfSolar(D,-3.4,.12,-.6,1.8,1.3,0);dfSolar(D,3.2,.12,-1.6,1.8,1.3,0);dfSolar(D,5.2,.12,-1.6,1.8,1.3,0);
    box(17,.14,.16,0x8a8a8e,0,4.05,4.0,B);deStab(B,[8.4,4.05,4.0],[9.6,4.5,.4],.07,0x8a8a8e);deStab(B,[-2.6,4.3,1.0],[-2.6,3.0,2.95],.03,0x2a2a2e);
    R.kasten(-5.2,-9.4,5.7,6);R.kasten(2.7,-12.25,10.8,.4);R.kasten(7.85,-9.4,.4,6);R.kasten(-.575,-6.55,3.6,.4);R.kasten(6.25,-6.55,3,.4);R.k(1.2,-6.55,.3);R.k(4.8,-6.55,.3)}
  /* Wassertank auf Gestell, Hahn, Kind wäscht die Hände */
  {const T=grp(10.1,0,-9.2,g);[[-.9,-.9],[.9,-.9],[-.9,.9],[.9,.9]].forEach(p=>cyl(.1,2.3,SVF.holzD,p[0],1.15,p[1],T,true));box(2.2,.16,2.2,SVF.holz,0,2.36,0,T);cyl(1.05,2,0x2a2a2e,0,3.44,0,T,true);for(let i=0;i<4;i++)cyl(1.07,.06,0x3a3a3e,0,2.7+i*.45,0,T);cyl(.35,.12,0x2a2a2e,0,4.5,0,T);
    deStab(T,[.4,2.5,.8],[.4,1.2,1.3],.05,0x8a8a8e);box(.12,.08,.3,0x8a8a8e,.4,1.15,1.42,T);cyl(.3,.34,0x2f6fb0,.4,.17,1.5,T);const k=svMensch(.4,2.3,Math.PI,5,uni(2),T);armSchwung(k,'al',.9,.12,4,0);armSchwung(k,'ar',.9,.12,4,1.5);R.k(10.1,-9.2,1.5);R.k(10.5,-6.9,.5)}
  /* Fußballplatz mit Linien und zwei Toren */
  {box(9,.06,10,0xdcc090,8.3,.05,1,g);const L=(w,d,x,z)=>box(w,.03,d,0xf6f4ee,x,.095,z,g);L(.1,10,3.85,1);L(.1,10,12.75,1);L(9,.1,8.3,-3.95);L(9,.1,8.3,5.95);L(9,.1,8.3,1);for(let i=0;i<16;i++){const a=i/16*6.283;const b=L(.1,.6,8.3+Math.cos(a)*1.4,1+Math.sin(a)*1.4);b.rotation.y=-a}
    [[-3.95,1],[5.95,-1]].forEach(p=>{L(4,.1,8.3,p[0]+p[1]*1.6);L(.1,1.6,6.3,p[0]+p[1]*.8);L(.1,1.6,10.3,p[0]+p[1]*.8);const q=grp(8.3,0,p[0],g);q.rotation.y=p[1]>0?0:Math.PI;[-1.5,1.5].forEach(x=>{cyl(.08,2.2,0xf6f6f2,x,1.1,0,q,true);deStab(q,[x,2.2,0],[x*.9,.05,-1.1],.03,0xd8d8d4)});const c=cyl(.08,3.08,0xf6f6f2,0,2.2,0,q);c.rotation.z=Math.PI/2;
      for(let i=0;i<7;i++)deStab(q,[-1.5+i*.5,2.2,0],[(-1.5+i*.5)*.9,.05,-1.1],.012,0xe8e8e4);for(let j=0;j<4;j++)box(2.8,.02,.02,0xe8e8e4,0,.5+j*.5,-1.1+j*.5*.5,q);R.k(6.8,p[0],.25);R.k(9.8,p[0],.25)});
    /* zwei Kinder passen sich den Ball zu, zwei laufen, eins steht im Tor */
    const A=[6.6,-.2],Bp=[10,2.2],rA=Math.atan2(Bp[0]-A[0],Bp[1]-A[1]);const kA=svR(R,A[0],A[1],rA,3,{s:1,j:0xd8402e}),kB=svR(R,Bp[0],Bp[1],rA+Math.PI,6,{s:1,j:0xf0b82a,st:'zoepfe'});
    bewegt(kA.br,t=>{kA.br.rotation.x=-Math.pow(Math.max(0,Math.cos(t*1.3)),6)*1.1+Math.sin(t*.7)*.02});bewegt(kB.br,t=>{kB.br.rotation.x=-Math.pow(Math.max(0,-Math.cos(t*1.3)),6)*1.1+Math.sin(t*.7)*.02});
    const ball=grp(0,0,0,g);sph(.22,0xf6f6f2,0,0,0,ball);[[.2,0,0],[-.1,.17,.06],[0,-.1,-.19],[-.12,-.05,.17]].forEach(p=>sph(.07,0x1a1a1e,p[0],p[1],p[2],ball));
    bewegt(ball,t=>{const u=.5-.5*Math.cos(t*1.3);ball.position.set(7.05+2.5*u,.22+Math.sin(u*Math.PI)*.35,.12+1.76*u);ball.rotation.x=t*5;ball.rotation.z=-t*3});ball.userData.fahrt=1;
    const E=[];for(let i=0;i<12;i++){const a=i/12*6.283;E.push([8.3+Math.cos(a)*3.7,1+Math.sin(a)*3.1])}svLaeufer(R,E,2.2,0,4,{s:1,j:0x3f8a4a});svLaeufer(R,E,2.2,11,7,{s:1,j:0xe05a8a,st:'pferd'});
    {const m=svMensch(8.3,-3.3,0,8,{s:1,j:0x2a2a2e},g);m.al.rotation.z=-.6;m.ar.rotation.z=.6;bewegt(m.g,t=>{m.g.position.x=8.3+Math.sin(t*1.1)*.9})}
    {const m=svR(R,4.6,8.2,2.6,9,uni(1));armSchwung(m,'ar',2.6,.4,5,0);armSchwung(m,'al',2.6,.4,5,1)}}
  /* Schulgarten: drei Beete (Grünkohl, Tomaten an Stäben, Bohnen und frisch gehackte Erde), Zaun aus Stöcken */
  {const BE=[-11,-8.6,-6.2];BE.forEach((x,b)=>{R.i('box',x,.13,-.2,1.4,.18,7.2,DFF.beet);[-1,1].forEach(s=>R.i('box',x+s*.73,.14,-.2,.08,.22,7.3,SVF.holz));R.kasten(x,-.2,1.6,7.4);
      for(let j=0;j<7;j++){const z=-3.3+j*1.05;[-.35,.35].forEach((k,q)=>{if(b===0){R.i('sph',x+k,.42,z,.3,.24,.3,0x4a7a52,j);R.i('sph',x+k,.58,z,.16,.14,.16,0x5e9a5a,j)}
        else if(b===1){R.i('cyl',x+k,.85,z,.03,1.3,.03,SVF.holz);R.i('sph',x+k,.72,z,.22,.42,.22,0x3f7a3a,j);R.i('sph',x+k+.12,.82,z+.1,.07,.07,.07,0xd8302a);R.i('sph',x+k-.1,.6,z-.08,.07,.07,.07,(j+q)%2?0xd8302a:0x8ab040)}
        else if(j>2){R.i('sph',x+k,.36,z,.24,.16,.24,0x5a9a46,j);R.i('sph',x+k+.1,.48,z,.04,.04,.04,0xf4f0e6)}else R.i('box',x+k,.24,z,.5,.04,.3,0x6a4428,0)})}});
    for(let i=0;i<8;i++)cyl(.05,1.2,SVF.holzD,-12+i*.78,.6,4.8,g);[.5,.95].forEach(y=>box(5.6,.06,.06,SVF.holz,-9.3,y,4.8,g));for(let i=0;i<7;i++)cyl(.05,1.2,SVF.holzD,-3.8,.6,-4.2+i*.85,g);[.5,.95].forEach(y=>box(.06,.06,5.2,SVF.holz,-3.8,y,-1.65,g));R.linie(-12,4.8,-6.6,4.8,.15);R.linie(-3.8,-4.2,-3.8,1.0,.15);
    const w=svR(R,-7.4,2.0,Math.PI/2,10,uni(1));dfKanne(w,'ar');armSchwung(w,'ar',.95,.12,1.4,0);dfTropfen(g,-6.4,.95,2.0,.5,0,6);
    const p=svR(R,-9.8,-1.2,Math.PI/2,5,uni(2,{j:0xf4f0e6}));armSchwung(p,'al',.7,.25,1.8,0);armSchwung(p,'ar',.6,.2,1.8,1);
    const h=svR(R,-4.6,-2.4,-Math.PI/2,7,{j:0x3f8a4a,h:0x4a4a5a});dfHackt(h,.5)}
  /* Mangobaum mit Bank, zwei Kinder essen ihr Pausenbrot; Fahrrad der Lehrerin */
  {const p=R.P(-8.6,9.4);svAkazie(p[0],p[1],.9);const b=dfBank(R,-6.0,7.4,.5);svMensch(-6.5,7.15,.5,11,uni(1,{sitzt:1,y:.67}),g).ar.rotation.x=-1.6;const m2=svMensch(-5.4,7.7,.5,12,uni(2,{sitzt:1,y:.67}),g);armSchwung(m2,'al',1.6,.3,1.2,0);
    const r=dfRad(g,-10.4,-5.4,.15,0x2f8fd0);R.kasten(-10.4,-5.4,2.2,.8,.15);dfHuhn(g,-1.4,9.4,.6,0xb8643a,0);dfHuhn(g,-2.6,10.6,2.2,0xf2eee6,2)}
  [[11.6,-4.8],[-12.8,-2]].forEach((q,i)=>{const p=R.P(q[0],q[1]);if(i)svEuphorbie(p[0],p[1],.75);else svBusch(p[0],p[1],.9)});
  dfRand(R,48,13.3,14.8,(x,z)=>(z<-5.6&&Math.abs(x)<11.6)||(x>3.4&&z>-4.8&&z<7.4))}

/* ---------- Brunnen mit Handpumpe: Betonplatte, Handpumpe, die ein Mädchen pumpt, Wasser fließt in den Kanister, Kanister in Reihen, Menschen holen Wasser, Fahrrad mit Kanistern, Esel und Ziege am Trog ---------- */
function ortDfBrunnen(){const R=rahmen('Brunnen mit Handpumpe'),g=R.g;
  R.sch(0,0,10.6,DFF.erde,.04);R.sch(.6,-4.0,4.4,0xa88660,.08);
  /* Pfützen und Gras rund um die Platte */
  [[3.2,-1.6,.7],[-2.2,-1.0,.5],[2.8,-7.2,.6]].forEach(p=>R.sch(p[0],p[1],p[2],0x8ab4c8,.1));[[-6.2,-7],[7,-.6],[-8.6,4.8],[3.6,-8.4],[-1.4,-8.6]].forEach(q=>{const p=R.P(q[0],q[1]);svGras(p[0],p[1],1.1);svGras(p[0]+.5,p[1]+.4,.9)});
  /* Betonplatte mit Rand, Abflussrinne zum Trog */
  box(5.2,.14,5.2,DFF.beton,0,.07,-4.2,g,true);[[0,-1.65,5.2,.2],[0,-6.75,5.2,.2]].forEach(p=>box(p[2],.1,p[3],0xa8a49c,p[0],.19,p[1],g));[[-2.5,-4.2],[2.5,-4.2]].forEach(p=>box(.2,.1,5.2,0xa8a49c,p[0],.19,p[1],g));
  box(2.7,.14,.6,DFF.beton,3.95,.07,-4.6,g);box(2.7,.02,.3,0x7ab4d0,3.95,.15,-4.6,g);
  /* Handpumpe: Fuß, Rohr, Kopf, Auslauf, Schwengel bewegt sich */
  {const P=grp(0,0,-4.6,g);box(.9,.4,.9,0x8a8a88,0,.34,0,P,true);cyl(.17,1.8,0x5a7898,0,1.44,0,P,true);box(.42,.36,.42,0x5a7898,0,2.5,0,P);cyl(.25,.08,0x4a6888,0,2.72,0,P);const s=cyl(.07,.6,0x5a7898,0,1.62,.32,P);s.rotation.x=Math.PI/2;cyl(.07,.16,0x5a7898,0,1.56,.6,P);
    const L=grp(-.2,2.6,0,P);box(2.0,.1,.1,0x4a6888,-1.0,0,0,L);const gr=cyl(.06,.9,0x2a2a2e,-1.95,0,0,L);gr.rotation.x=Math.PI/2;box(.1,.5,.1,0x4a6888,.32,.22,0,P);
    const m=svR(R,-2.95,-4.6,Math.PI/2,1,{s:1.15,j:0xe05a8a,rock:0x2a3a5a,st:'zoepfe'});
    bewegt(L,t=>{const th=.275+Math.sin(t*2.2)*.225;L.rotation.z=th;const y=2.6-2*Math.sin(th),a=Math.acos(Math.max(-1,Math.min(1,(1.86-y)/.87)));m.al.rotation.x=-a;m.ar.rotation.x=-a});L.userData.fahrt=1;P.userData.fahrt=1;R.kasten(0,-4.6,1,1)}
  /* Wasserstrahl und Spritzer am Kanister */
  {dfKanister(g,0,.14,-4.0,DFF.kanister,Math.PI/2);const st=cyl(.05,.68,0x9ad4f0,0,1.18,-4.0,g);bewegt(st,t=>{const u=.35+Math.max(0,Math.sin(t*2.2-.6))*.65;st.scale.set(.05*u,.68,.05*u)});
    const sp=grp(0,.86,-4.0,g);for(let i=0;i<4;i++)sph(.05,0xbde4f6,Math.cos(i*1.6)*.2,0,Math.sin(i*1.6)*.2,sp);bewegt(sp,t=>{sp.position.y=.86+Math.abs(Math.sin(t*4.4))*.12;sp.rotation.y=t})}
  /* Kanister in Reihen (Warteschlange), ein Junge stellt seinen dazu */
  {const C=[DFF.kanister,DFF.kanister,0x2f6fb0,DFF.kanister,0xe8e8e0,DFF.kanister,0x3f8a4a,DFF.kanister,DFF.kanister];for(let i=0;i<9;i++){dfKanister(g,-4.4,0,-6.6+i*.55,C[i],Math.PI/2);if(i%2)dfKanister(g,-5.05,0,-6.3+i*.55,C[(i+4)%9],Math.PI/2)}R.kasten(-4.75,-4.4,1.4,5.2);
    const k=svR(R,-3.6,-1.0,-2.2,4,{s:1,j:0x2f8fd0});dfKanister(k.ar,0,-1.25,0,0x2f6fb0).scale.setScalar(.7);armSchwung(k,'al',.3,.2,2,0)}
  /* Frau wartet mit Kanister, Mann trägt zwei Kanister nach Hause (Runde) */
  {const w=svR(R,2.4,-.8,-2.55,3,{rock:0x8a4ab0,j:0xf0b82a,st:'pferd'});dfKanister(w.ar,0,-1.35,0).scale.setScalar(.8);dfHandy(w,'al',1.1);
    const E=[];for(let i=0;i<12;i++){const a=-i/12*6.283;E.push([.4+Math.cos(a)*2.4,2.5+Math.sin(a)*2.6])}const m=svLaeufer(R,E,1.1,0,6,{j:0x3f8a4a});[m.al,m.ar].forEach(a=>{dfKanister(a,0,-1.3,0,DFF.kanister).scale.setScalar(.8)})}
  /* Fahrrad mit vier Kanistern, ein Mann bindet sie fest */
  {const b=dfRad(g,5.2,.6,-.4,0x3a3a3e);const q=grp(-.75,.98,0,b.k);q.scale.setScalar(.69);dfKanister(q,0,0,-.18,DFF.kanister,Math.PI/2);dfKanister(q,0,0,.18,DFF.kanister,Math.PI/2);dfKanister(q,0,-.9,.5,0x2f6fb0,Math.PI/2);dfKanister(q,0,-.9,-.5,DFF.kanister,Math.PI/2);
    R.kasten(5.2,.6,2.4,1.2,-.4);const m=svR(R,5.9,2.0,-2.65,8,{j:0xd8402e,st:'cap'});armSchwung(m,'al',1.0,.15,2.6,0);armSchwung(m,'ar',1.1,.15,2.6,1)}
  /* Schubkarre mit Kanistern */
  {const q=grp(-3.8,0,4.6,g);q.rotation.y=.5;const t=box(1.6,.5,1.0,0x3a7a5a,0,.75,0,q,true);t.rotation.z=.05;const r=cyl(.3,.12,0x2a2a2e,1.05,.3,0,q);r.rotation.x=Math.PI/2;[-.35,.35].forEach(z=>{deStab(q,[1.05,.3,z*.6],[-1.6,.85,z],.04,0x6a6a6e);box(.06,.5,.06,0x6a6a6e,-.5,.25,z,q)});
    dfKanister(q,-.3,.6,0,DFF.kanister,0);dfKanister(q,.35,.6,0,0xe8e8e0,0);R.kasten(-3.8,4.6,2.4,1.2,.5)}
  /* Trog für die Tiere, Esel mit Kanistern trinkt, Ziege trinkt */
  {dfTrog(R,6.6,-4.9,0,2.8);const e=dfEsel(g,{});e.position.set(6.4,0,-7.0);e.rotation.y=-Math.PI/2;leben(e);R.k(6.4,-7.0,1.1);const z=dfZiege(g,{f:0x6a4a32,kopf:0xf2eee6});z.position.set(8.6,0,-3.6);z.rotation.y=Math.PI;leben(z);R.k(8.6,-3.6,.6)}
  /* Mangobaum, Bank mit zwei Frauen im Gespräch, Akazie, Hühner */
  {const p=R.P(-7.6,-1.4);svMango(p[0],p[1],.9);dfBank(R,-7.2,2.6,1.1);const a=svMensch(-7.45,2.1,1.1,7,{rock:true,sitzt:1,y:.67},g);armSchwung(a,'ar',1.0,.4,1.6,0);svMensch(-6.95,3.1,1.1,9,{rock:true,sitzt:1,y:.67,hut:'kopftuch',hutf:0xe8822a},g);
    const q=R.P(9.2,1.4);svEuphorbie(q[0],q[1],.7);dfHuhn(g,3.6,4.6,.4,0xb8643a,0);dfHuhn(g,4.6,5.2,2.6,0x2a2a2e,1.5);dfHuhn(g,-1.6,-8.4,1.4,0xf2eee6,3)}
  dfRand(R,40,9.6,11,(x,z)=>(x>5&&z<-2.8&&z>-8.4)||(x<-6&&z>0&&z<4.4))}

/* ---------- Markt mit Obst, Gemüse und Stoffen: Stände mit Dächern, Mangos, Avocados, Bananen, Tomaten, Zwiebeln, Säcke mit Mais und Bohnen, bunte Stoffe, Händlerinnen und Händler, Kundschaft mit Handys, Motorrad-Taxi ---------- */
/* Marktstand (lokal): vier Pfosten, Dach aus Plane oder Wellblech, Tisch mit Tuch vorn; P(u,v) rechnet Stand-Koordinaten in Ort-Koordinaten um */
function dfStand(R,x,z,ry,w,d,dach,o){o=o||{};const S=grp(x,0,z,R.g);S.rotation.y=ry||0;const c=Math.cos(ry||0),s=Math.sin(ry||0),P=(u,v)=>[x+u*c+v*s,z-u*s+v*c];
  [[-1,1],[1,1],[-1,-1],[1,-1]].forEach(q=>{const h=q[1]>0?3.7:3.95;cyl(.08,h,SVF.holzD,q[0]*(w/2-.1),h/2,q[1]*(d/2-.1),S,true)});
  if(o.blech)dfBlech(S,w+.6,d+.8,0,3.92,0,dach,.09);else{const p=box(w+.5,.05,d+.7,dach,0,3.9,0,S,true);p.rotation.x=.09;box(w+.5,.32,.04,dk(dach,.8),0,3.58,d/2+.36,S);for(let i=0;i<Math.round(w/.5);i++)sph(.07,dk(dach,.7),-w/2+.1+i*.5,3.42,d/2+.36,S)}
  if(o.tisch!==false){box(w-.3,.1,1.0,SVF.holz,0,1.05,d/2-.55,S,true);box(w-.3,.9,.05,o.tuch||SVB[2],0,.55,d/2-.04,S);box(w-.3,.12,.06,0xf4f0e6,0,.82,d/2-.02,S);[-1,1].forEach(q=>box(.08,1.0,.9,SVF.holzD,q*(w/2-.25),.5,d/2-.55,S))}
  for(let i=0;i<2;i++)box(.7,.45,.5,[0x9a6a3a,0x3a7ac0][i],-w/2+.7+i*.9,.23,-d/2+.45,S,true);
  R.kasten(x,z,w+.3,d+.3,ry||0);return {S,P,tz:d/2-.55}}
function ortDfMarkt(){const R=rahmen('Markt mit Obst, Gemüse und Stoffen'),g=R.g;
  R.sch(0,0,14.4,0xc8986a,.04);R.sch(0,-1.2,8.6,0xd4a878,.08);for(let i=0;i<26;i++){const a=i*2.4,q=2+Math.sqrt(i/26)*6;R.i('sph',Math.cos(a)*q,.09,-1.2+Math.sin(a)*q,.22,.05,.18,[0xb89870,0xa88a68][i%2],a)}
  /* A: Mangos und Avocados, Waage hängt am Dach, Kundin mit Korb */
  {const A=dfStand(R,-7,-9.4,0,4.6,2.8,DFF.plane,{tuch:0xe8822a});[[-1.5,0xf0a030,0x9ab040],[-.5,0xe8c040,0xf0a030]].forEach(p=>{const q=A.P(p[0],A.tz);dfHaufen(R,q[0],1.1,q[1],p[1],.15,3,p[2])});[.6,1.5].forEach(u=>{const q=A.P(u,A.tz);dfHaufen(R,q[0],1.1,q[1],0x3a5a2a,.15,3,0x4a6a32)});
    const W=grp(0,3.3,A.tz+.2,A.S);cyl(.01,.9,0x6a6a6e,0,-.45,0,W);cyl(.06,.2,0xc8c8c0,0,-.95,0,W);const sch=cyl(.3,.06,0xc8c8c0,0,-1.3,0,W);[0,2.1,4.2].forEach(a=>deStab(W,[0,-1.05,0],[Math.cos(a)*.28,-1.28,Math.sin(a)*.28],.01,0x6a6a6e));sph(.12,0xf0a030,0,-1.2,0,W);bewegt(W,t=>{W.rotation.z=Math.sin(t*1.4)*.08;W.rotation.x=Math.sin(t*1.1)*.05});
    svMensch(0,-.5,0,3,{rock:true,j:0xf4f0e6,hut:'kopftuch',hutf:0xd8402e},A.S);const k=svR(R,-7.6,-6.6,Math.PI,8,{rock:0x20a8a0,j:0xf0b82a,korb:1});armSchwung(k,'al',1.0,.3,1.4,0)}
  /* B: Bananen gelb auf dem Tisch, grüne Kochbananen hängen am Dach, Händler */
  {const B=dfStand(R,0,-10.4,0,4.4,2.8,SVF.blechR,{blech:1,tuch:0x3f8a4a});const bund=(par,x,y,z,col,ry)=>{const q=grp(x,y,z,par);q.rotation.y=ry||0;for(let i=0;i<6;i++){const f=sph(.09,col,(i-2.5)*.1,.08,0,q,1,1,4);f.rotation.x=.3;f.rotation.y=(i-2.5)*.12}box(.08,.12,.08,0x5a4a2a,0,.1,-.34,q);return q};
    for(let i=0;i<5;i++)bund(B.S,-1.6+i*.8,1.12,B.tz+(i%2)*.15,0xf2d040,i*.4);
    [-1,1].forEach(s=>{const q=grp(s*1.2,3.3,-.2,B.S);cyl(.03,.6,0x6a5a3a,0,-.3,0,q);for(let j=0;j<4;j++)for(let i=0;i<7;i++){const a=i/7*6.283,f=sph(.07,j%2?0x6a9a32:0x7aa83a,Math.cos(a)*.22,-.7-j*.24,Math.sin(a)*.22,q,1,3,1);f.rotation.z=Math.cos(a)*.5;f.rotation.x=-Math.sin(a)*.5}bewegt(q,t=>{q.rotation.z=Math.sin(t*.9+s)*.06})});
    svMensch(.6,-.6,0,6,{j:0x2f6fb0,st:'cap'},B.S).ar.rotation.x=-.9;for(let i=0;i<3;i++){const q=B.P(-2.6,1.4-i*.9);const b=bund(R.g,q[0],.05,q[1],0x6a9a32,i);b.scale.setScalar(1.4)}}
  /* C: Tomaten in Pyramiden, rote Zwiebeln, Kunde bezahlt mit dem Handy */
  {const C=dfStand(R,7,-9.4,0,4.6,2.8,0x3f8a4a,{tuch:0xd8402e});[-1.6,-.8,0].forEach(u=>{const q=C.P(u,C.tz);dfHaufen(R,q[0],1.1,q[1],0xd8302a,.11,3,0xe85a2a)});[.9,1.7].forEach(u=>{const q=C.P(u,C.tz);dfHaufen(R,q[0],1.1,q[1],0xa04a6a,.12,3,0x8a3a5a)});
    for(let i=0;i<3;i++){const q=C.P(-1.6+i*.8,C.tz+.42);R.i('cyl',q[0],1.16,q[1],.16,.1,.16,0xd84a2e)}
    const s=svMensch(-.6,-.5,0,1,{rock:true,j:0x8a4ab0,st:'pferd'},C.S);armSchwung(s,'ar',.9,.25,1.6,0);const k=svR(R,6.4,-6.6,Math.PI+.2,10,{j:0x2a3a5a,h:0x4a4a5a});dfHandy(k,'al',1.3);armSchwung(k,'ar',.4,.2,1.2,1)}
  /* D: Säcke mit Mais, Bohnen, Reis und Hirse, Messbecher, Händler sitzt */
  {const D=dfStand(R,-10.6,-1.4,Math.PI/2,4.6,2.8,0xe8822a,{tisch:false});const I=[0xf0c040,0x8a3a2a,0xf2eee0,0xd8b048,0xe8d8b8,0x6a2a2a];I.forEach((c,i)=>{const q=D.P(-1.5+(i%3)*1.4,.55+Math.floor(i/3)*.9);dfSack(g,q[0],q[1],c,.95)});
    {const q=D.P(-1.5,1.6);cyl(.12,.18,0xc8c8c0,q[0]+.2,.98,q[1],g)}dfHocker(D.S,0,-.8,.5);svMensch(0,-.8,0,4,{sitzt:1,y:.5,j:0xf4f0e6,st:'cap'},D.S).ar.rotation.x=-.6;
    const k=svR(R,-7.4,-.6,-Math.PI/2+.2,12,{rock:true,j:0x20a8a0,hut:'kopftuch',hutf:0xf0b82a});dfHandy(k,'al',1.1);dfHuhn(g,-8.0,1.6,2.4,0xb8643a,1)}
  /* E: Gemüse (Grünkohl in Bündeln, Kohlköpfe, Karotten, Paprika) */
  {const E=dfStand(R,-10.2,5.4,Math.PI/2+.35,4.2,2.6,0xd8402e,{tuch:0x2f8fd0});for(let i=0;i<4;i++){const q=E.P(-1.5+i*.5,E.tz);R.i('sph',q[0],1.25,q[1],.2,.18,.2,0x5a9a4a)}for(let i=0;i<3;i++){const q=E.P(.4+i*.5,E.tz);R.i('sph',q[0],1.3,q[1],.24,.22,.24,0x8ab860);R.i('sph',q[0],1.3,q[1]+.02,.18,.2,.18,0xa8cc78)}
    {const q=E.P(-1.5,E.tz+.3);for(let i=0;i<6;i++)R.i('con',q[0]+i*.12,1.18,q[1],.04,.3,.04,0xe8782a)}{const q=E.P(1.6,E.tz+.25);dfHaufen(R,q[0],1.1,q[1],0x3a9a3a,.09,2,0xd8302a)}
    svMensch(.4,-.4,0,7,{rock:true,j:0x3f8a4a,hut:'kopftuch',hutf:0x8a4ab0},E.S).al.rotation.x=-.8}
  /* F: Stoffe hängen an zwei Leinen und wehen, Händlerin, junger Mann schaut mit Handy */
  {[[10.4,-4.4],[10.4,4.0],[11.8,-3.6],[11.8,3.2]].forEach(p=>{cyl(.09,3.7,SVF.holzD,p[0],1.85,p[1],g,true);R.k(p[0],p[1],.2)});box(.04,.04,8.4,0xf4f0e6,10.4,3.5,-.2,g);box(.04,.04,6.8,0xf4f0e6,11.8,3.5,-.2,g);
    const M=[[0xd8402e,0xf0b82a],[0x2f8fd0,0xf4f0e6],[0x3f9a4a,0xf0b82a],[0x8a4ab0,0xe05a8a],[0xe8822a,0x2a3a5a],[0x20a8a0,0xd8402e],[0xf0b82a,0x3f9a4a]];
    M.forEach((m,i)=>{const x=i<4?10.4:11.8,z=i<4?-3.3+i*1.8:-2.4+(i-4)*1.8,q=grp(x,3.5,z,g);box(.03,2.2,1.4,m[0],0,-1.1,0,q);[-1,1].forEach(s=>{box(.04,2.2,.14,m[1],0,-1.1,s*.63,q);box(.04,.14,1.4,m[1],0,-1.1+s*1.03,0,q)});const c=sph(.32,m[1],0,-1.1,0,q,.15,1,1);bewegt(q,t=>{q.rotation.z=Math.sin(t*1.2+i*.9)*.1})});
    R.linie(10.4,-4.4,10.4,4.0,.25);R.linie(11.8,-3.6,11.8,3.2,.25);R.kasten(11.1,-.2,1.4,8);
    tischL(g,9.0,-6.6,1.6,.8,SVF.holz,.3);for(let i=0;i<4;i++)box(.7,.12,.5,SVB[(i*3)%8],9.0,1.07+i*.12,-6.6,g).rotation.y=.3;R.kasten(9.0,-6.6,1.8,1,.3);
    const h=svR(R,8.4,-5.0,2.2,5,{rock:0xf0b82a,j:0xd8402e,st:'pferd'});armSchwung(h,'ar',1.6,.3,1.3,0);const k=svR(R,8.8,1.2,Math.PI/2,14,{j:0x2a2a2e,h:0x3a4a6a,st:'kurz'});dfHandy(k,'al',1.6)}
  /* G: Sonnenschirm, Frau verkauft Erdnüsse und Orangen auf einer Matte, Kind kauft */
  {const q=grp(-5.2,0,4.8,g);cyl(.05,3.2,0xd8d8d0,0,1.6,0,q,true);const s=cone(1.9,.8,0x20a8a0,0,3.25,0,q,true);s.rotation.y=.4;cone(.12,.25,0xf4f0e6,0,3.75,0,q);for(let i=0;i<8;i++){const a=i/8*6.283+.4;box(.5,.12,.04,0xf4f0e6,Math.cos(a)*1.85,2.82,Math.sin(a)*1.85,q).rotation.y=-a+Math.PI/2}
    box(2.2,.03,1.4,0xd8402e,.2,.06,.8,q);for(let i=0;i<5;i++)box(2.2,.035,.1,0xf0b82a,.2,.065,.2+i*.3,q);[[-.5,.6],[.1,.9],[.7,.6]].forEach((p,i)=>{dfHaufen(R,-5.2+p[0],.05,4.8+p[1]+.4,[0xc8a070,0xe8822a,0xe8822a][i],.1,2)});
    dfHocker(q,-.6,-.4,.45);svMensch(-.6,-.4,.2,9,{sitzt:1,y:.45,rock:true,j:0xf0b82a,hut:'kopftuch',hutf:0x3f9a4a},q).ar.rotation.x=-1.0;R.kasten(-5.2,5.0,2.6,2.2);
    const k=svR(R,-3.4,6.6,-2.3,2,{s:1,j:0xe05a8a,st:'zoepfe'});k.al.rotation.x=-1.3}
  /* Motorrad-Taxi wartet, Fahrer sitzt quer auf dem Sattel und schaut aufs Handy; Helm am Spiegel */
  {const m=dfMotorrad(g,6.6,9.2,2.5,0xc83a2e);const f=svMensch(-.4,.0,-Math.PI/2,16,{sitzt:1,y:1.62,j:0xf0b82a,h:0x2a2a2e,st:'kurz'},m);f.g.position.z=.25;dfHandy(f,'al',1.4);sph(.3,0x2f6fb0,.7,2.5,-.62,m,1,.85,1);R.kasten(6.6,9.2,3,1,2.5)}
  /* Handkarren mit Wassermelonen und Ananas in der Platzmitte, Händler lehnt daran */
  {const q=grp(.4,0,-1.4,g);q.rotation.y=.3;box(3,.12,1.6,SVF.holz,0,1.0,0,q,true);[-1,1].forEach(s=>{box(3,.3,.08,SVF.holzD,0,1.2,s*.8,q);const r=cyl(.55,.12,0x3a3a3e,.5,.55,s*.88,q);r.rotation.x=Math.PI/2;cyl(.2,.14,0x8a8a8e,.5,.55,s*.88,q).rotation.x=Math.PI/2;deStab(q,[1.5,1.0,s*.6],[2.6,.85,s*.5],.05,SVF.holzD)});box(.12,.9,.12,SVF.holzD,-1.3,.5,0,q);
    for(let i=0;i<6;i++){const m=sph(.3,0x3a7a3a,-1.0+(i%3)*.6,1.32,-.35+Math.floor(i/3)*.7,q,1.3,1,1);for(let j=0;j<3;j++)box(.62,.02,.05,0x8ab860,-1.0+(i%3)*.6,1.36+(j-1)*.14,-.35+Math.floor(i/3)*.7+.28,q)}sph(.3,0x3a7a3a,-.7,1.78,0,q,1.3,1,1);
    for(let i=0;i<3;i++){sph(.18,0xd8a030,.9+i*.2,1.3,(i-1)*.4,q,1,1.4,1);cone(.12,.3,0x4a8a3a,.9+i*.2,1.65,(i-1)*.4,q)}const h=svMensch(2.6,.9,-2.2,15,{j:0x20a8a0,h:0x4a4a5a,st:'kurz'},q);h.ar.rotation.x=-.5;R.kasten(.4,-1.4,3.4,2.2,.3);R.k(.4+Math.cos(.3)*2.6+Math.sin(.3)*.9,-1.4-Math.sin(.3)*2.6+Math.cos(.3)*.9,.5)}
  /* Kundschaft geht über den Platz: Mutter mit Tasche und Kind */
  {const E=[];for(let i=0;i<14;i++){const a=i/14*6.283;E.push([.4+Math.cos(a)*5.2,-1.4+Math.sin(a)*4.6])}const a=svLaeufer(R,E,1.0,0,11,{rock:true,j:0x2f6fb0,korb:1});const b=svLaeufer(R,E,1.0,-1.3,4,{s:1,j:0xf0b82a})}
  [[-12.8,-6],[12.6,-7.4]].forEach((q,i)=>{const p=R.P(q[0],q[1]);svMango(p[0],p[1],.85)});
  dfRand(R,46,13.4,14.8,(x,z)=>(z<-7&&Math.abs(x)<10.4)||(x>9&&Math.abs(z)<6)||(x<-8&&z>-5&&z<8.4))}

/* ---------- Maisfelder und Gemüsegärten: Maisreihen mit Kolben und Rispen, Vogelscheuche, Beete mit Bohnen, Kohl, Tomaten und Zwiebeln, Wassertank mit Schlauch, Gießkanne, Bäuerin und Bauer hacken ---------- */
/* Maispflanze (Instanzen, lokal): Stängel, Blätter, Kolben, Rispe */
function dfMais(R,x,z,h,k){R.i('cyl',x,h/2,z,.06,h,.06,0x8aa046);for(let j=0;j<5;j++){const a=j*1.9+k,y=h*(.22+j*.14);R.i('sph',x+Math.cos(a)*.5,y-.08,z-Math.sin(a)*.5,.7,.06,.16,j%2?0x5e9234:0x78aa42,a)}R.i('sph',x+.12,h*.55,z,.1,.3,.1,0xc8c070);R.i('con',x,h+.25,z,.12,.5,.12,0xd8c070)}
/* Bananenstaude (Instanzen, lokal) */
function dfBanane(R,x,z,s){R.i('cyl',x,1.4*s,z,.22*s,2.8*s,.22*s,0x7a8a4a);for(let j=0;j<6;j++){const a=j*1.05+x;R.i('sph',x+Math.cos(a)*1.1*s,(2.9+(j%2)*.3)*s,z-Math.sin(a)*1.1*s,1.3*s,.08*s,.38*s,j%2?0x5a8a3a:0x6a9a42,a)}R.i('sph',x+.3*s,2.2*s,z,.18*s,.3*s,.18*s,0x8a3a5a);R.k(x,z,.4*s)}
function ortDfMais(){const R=rahmen('Maisfelder und Gemüsegärten'),g=R.g;
  R.sch(0,0,14.4,0xb8905e,.04);R.sch(-5,-6.5,6.8,DFF.erdeD,.08);
  /* Maisfeld: Reihen auf Dämmen, jede Reihe ein Hindernis; Vogelscheuche in der Mitte */
  {let k=0;for(let x=-11.2;x<=1.5;x+=1.4){let z0=99,z1=-99;for(let z=-12.8;z<=-.3;z+=1.0){if(Math.hypot(x+5,z+6.5)>6.3)continue;z0=Math.min(z0,z);z1=Math.max(z1,z);if(Math.hypot(x+4.9,z+6.4)<1.0)continue;dfMais(R,x+((k*7)%3-1)*.08,z,3.6+((k*5)%4)*.18,k);k++}
      if(z1>z0){R.i('box',x,.12,(z0+z1)/2,.5,.1,z1-z0+.8,0x7a5030);R.linie(x,z0-.3,x,z1+.3,.45)}}
    R.kasten(-5,-6.5,8.8,8.8);const V=grp(-4.9,0,-6.4,g);cyl(.07,4.4,SVF.holzD,0,2.2,0,V,true);box(2.4,.1,.1,SVF.holzD,0,3.6,0,V);box(.9,1.2,.36,0xb84a3a,0,3.2,0,V);box(2.2,.3,.3,0xb84a3a,0,3.6,0,V);box(.9,.5,.38,0x3a4a6a,0,2.4,0,V);sph(.32,0xc8b080,0,4.15,0,V);cyl(.6,.05,0xd8b860,0,4.42,0,V);cone(.32,.35,0xd8b860,0,4.6,0,V);[-1,1].forEach(q=>sph(.05,0x2a2a2e,q*.12,4.2,.3,V));
    [-1.05,-.6,.6,1.05].forEach((x,i)=>{const s=grp(x,3.45,0,V);box(.08,.8,.02,[0xf0b82a,0xd8402e,0xf4f0e6,0x2f8fd0][i],0,-.4,0,s);bewegt(s,t=>{s.rotation.x=Math.sin(t*2+i)*.35;s.rotation.z=Math.sin(t*1.3+i)*.1})});
    const D=grp(1.1,3.4,0,V);cyl(.01,.4,0x6a6a6e,0,-.2,0,D);cyl(.12,.16,0xc8c8c0,0,-.5,0,D);bewegt(D,t=>{D.rotation.x=Math.sin(t*2.6)*.4});
    for(let i=0;i<2;i++){const b=grp(0,0,0,g),w=svWeber(b,0,0,0,1.0,-Math.PI/2);bewegt(b,t=>{const a=t*.7+i*3.1;b.position.set(-5.6+Math.cos(a)*3.4,5.2+Math.sin(a*2)*.5,-7+Math.sin(a)*2.6);b.rotation.y=-a;w.rotation.z=Math.sin(t*12)*.2})}}
  /* Gemüsebeete: Bohnen an Stangen, Grünkohl und Kohlköpfe, Tomaten, Zwiebeln und Setzlinge */
  {const BE=[[4.4,-10.6],[6.6,-10.6],[8.8,-9.0],[11.0,-6.0]];BE.forEach((b,i)=>{const x=b[0],z0=b[1],z1=-1.4,L=z1-z0,zc=(z0+z1)/2;R.i('box',x,.14,zc,1.2,.2,L,DFF.beet);R.kasten(x,zc,1.4,L+.2);
      for(let z=z0+.5;z<z1-.2;z+=.9)[-.3,.3].forEach((k,q)=>{if(i===0){R.i('cyl',x+k,1.1,z,.03,2.1,.03,SVF.holz);for(let j=0;j<3;j++)R.i('sph',x+k,.6+j*.55,z,.2,.26,.2,0x4a8a3a,j);R.i('box',x+k*.2,2.0,z,.5,.03,.03,SVF.holz)}
        else if(i===1){R.i('sph',x+k,.48,z,.3,.26,.3,q?0x4a7a52:0x8ab860,z);R.i('sph',x+k,.62,z,.16,.14,.16,q?0x5e9a5a:0xa8cc78)}
        else if(i===2){R.i('cyl',x+k,.85,z,.03,1.3,.03,SVF.holz);R.i('sph',x+k,.72,z,.22,.42,.22,0x3f7a3a,z);R.i('sph',x+k+.13,.8,z+.08,.07,.07,.07,0xd8302a);R.i('sph',x+k-.1,.62,z,.07,.07,.07,0xe85a2a)}
        else{for(let j=0;j<3;j++)R.i('con',x+k+(j-1)*.1,.42,z,.03,.4,.03,0x6aa84a);R.i('sph',x+k,.27,z,.08,.06,.08,0xe8dcc8)}})});
    /* Wassertank aus Kunststoff, Schlauch, Bauer gießt mit dem Schlauch */
    {const T=grp(12.8,0,.2,g);box(2.2,.3,2.2,DFF.beton,0,.15,0,T,true);cyl(1.0,2.2,0x2f5f9a,0,1.4,0,T,true);for(let i=0;i<4;i++)cyl(1.02,.06,0x24507e,0,.7+i*.45,0,T);cyl(.3,.12,0x24507e,0,2.56,0,T);cyl(.06,.3,0x8a8a8e,-.95,.5,.3,T).rotation.z=Math.PI/2;R.k(12.8,.2,1.4);
      foRohr(g,[[11.8,.4,.5],[11.2,.08,.7],[9.6,.08,.9],[8.4,.08,.7],[7.9,.08,.3]],.05,0x3a8a4a);const m=svR(R,7.6,.2,Math.PI,6,{j:0xf4f0e6,h:0x3a4a6a,st:'cap'});m.al.rotation.x=-1.1;m.ar.rotation.x=-1.1;const n=grp(0,-.8,.1,m.al);cyl(.05,.4,0x3a8a4a,0,0,0,n);deStab(g,[7.9,.08,.3],[8.0,1.0,-.2],.05,0x3a8a4a);
      dfTropfen(g,8.1,1.4,-.9,0,-2.2,9,0x9ad4f0,1.1)}
    /* Bäuerin gießt mit der Gießkanne */
    {const w=svR(R,5.5,-5.0,Math.PI/2,3,{rock:0x3f8a4a,j:0xe8822a,hut:'kopftuch',hutf:0xf0b82a});dfKanne(w,'ar');armSchwung(w,'ar',.95,.12,1.4,0);dfTropfen(g,6.5,.95,-5.0,.4,0,6)}}
  /* frisch gehacktes Feld vorn links: Bäuerin und Bauer hacken */
  {R.sch(-7.2,3.8,3.4,0x7e5232,.11);for(let x=-9.8;x<=-4.6;x+=.8){const h=Math.sqrt(Math.max(0,3.1*3.1-(x+7.2)*(x+7.2)));if(h>.4)R.i('box',x,.16,3.8,.36,.1,h*2,0x6a4428)}
    const a=svR(R,-8.4,7.4,Math.PI,1,{rock:0x8a4ab0,j:0xf0b82a,hut:'kopftuch',hutf:0xd8402e});dfHackt(a,0);const b=svR(R,-5.6,7.2,Math.PI,8,{j:0x2f6fb0,h:0x4a4a5a,st:'kurz'});dfHackt(b,1.6)}
  /* Unterstand mit Saatsäcken, Hacken, Schubkarre; Junge trägt einen Eimer */
  {const q=grp(10.6,0,5.4,g);[[-1.5,-1.3],[1.5,-1.3],[-1.5,1.3],[1.5,1.3]].forEach(p=>cyl(.1,3.8,SVF.holzD,p[0],1.9,p[1],q,true));const d=box(3.8,.3,3.4,SVF.stroh,0,3.9,0,q,true);d.rotation.x=.08;box(3.9,.1,3.5,dk(SVF.stroh,.85),0,3.72,0,q);
    dfSack(q,-.9,-.6,0xf0c040,.8);dfSack(q,-.1,-.8,0x8a3a2a,.8);for(let i=0;i<3;i++){const h=cyl(.04,2.4,0x8a6038,.6+i*.3,1.2,-1.2,q);h.rotation.x=.25;box(.4,.3,.04,0x6a6a6e,.6+i*.3,.15,-.92,q)}dfKanister(q,1.1,0,.6,DFF.kanister,.3);R.kasten(10.6,5.4,3.4,3)}
  {const E=[[11.2,1.8],[5.2,1.6],[5.0,2.5],[11.0,2.7]];const m=svLaeufer(R,E,1.0,0,4,{s:1,j:0xd8402e});const e=grp(0,-.85,0,m.ar);cyl(.22,.4,0x3a7ac0,0,-.15,0,e);cyl(.2,.02,0x9ad4f0,0,.06,0,e)}
  dfHuhn(g,4.6,7.6,1,0xb8643a,0);dfHuhn(g,5.6,8.4,2.6,0xf2eee6,1.2);dfHuhn(g,3.6,8.8,4,0x2a2a2e,2.2);
  dfBanane(R,-12.2,-1.4,1);dfBanane(R,-11.4,3.4,.9);dfBanane(R,11.6,-8.2,.95);{const p=R.P(-2.6,-13.4);svMango(p[0],p[1],.8)}
  dfRand(R,46,13.3,14.8,(x,z)=>(x<1.8&&z<.6&&Math.hypot(x+5,z+6.5)<7.6)||(x>3.4&&z<-1)||(x>8.6&&z>-1.2&&z<7.4))}

/* ---------- Hirtinnen und Hirten mit Rindern und Ziegen: Gehege aus Dornen (Boma) mit offenem Tor, Zebu-Rinder mit Höcker, Kalb, Ziegen, Hirtin mit Stab und Handy, Hirte mit Herde und Hund, Tränke, Melken ---------- */
function ortDfHirten(){const R=rahmen('Hirtinnen und Hirten mit Rindern und Ziegen'),g=R.g,BX=0,BZ=-4.2,BR=7;
  R.sch(0,0,14.4,0xc8a46c,.04);R.sch(BX,BZ,6.6,0x9a7a52,.08);
  /* Boma: Dornenhecke im Kreis, Lücke zum Eingang, Pfosten und offenes Tor aus Stangen */
  {const n=30,gap=.4;for(let i=0;i<n;i++){const a0=i/n*6.283,a1=(i+1)/n*6.283,d=x=>Math.abs(Math.atan2(Math.sin(x-Math.PI/2),Math.cos(x-Math.PI/2)));if(d(a0)<gap||d(a1)<gap)continue;const p=R.P(BX+Math.cos(a0)*BR,BZ+Math.sin(a0)*BR),q=R.P(BX+Math.cos(a1)*BR,BZ+Math.sin(a1)*BR);svHecke(p[0],p[1],q[0],q[1],1.8)}
    const gx=Math.cos(Math.PI/2-gap)*BR,gz=BZ+Math.sin(Math.PI/2-gap)*BR;[-1,1].forEach(s=>{cyl(.14,2.6,SVF.holzD,s*gx,1.3,gz,g,true);R.k(s*gx,gz,.3)});
    const T=grp(gx,0,gz,g);T.rotation.y=-1.25;for(let i=0;i<3;i++)box(3.8,.1,.1,0x9a7a52,1.9,.5+i*.55,0,T);[.6,2,3.4].forEach(x=>box(.1,1.8,.1,0x8a6a42,x,.9,0,T));R.linie(gx,gz,gx+Math.cos(-1.25)*3.8,gz-Math.sin(-1.25)*3.8,.2);
    const H=R.P(-4.4,-8.4);for(let i=0;i<5;i++)R.i('sph',-4.4+Math.cos(i*1.3)*.5,.3+(i%2)*.2,-8.4+Math.sin(i*1.3)*.5,.8,.45,.7,[0xd8c070,0xc8ac58][i%2],i);R.k(-4.4,-8.4,1)}
  /* im Gehege: Kuh wird gemolken, Rinder stehen und liegen, Kalb bei der Mutter, Ziegen */
  {const z1=dfZebu(g,{f:0xf0ece2});z1.position.set(2.2,0,-7.0);z1.rotation.y=.15;leben(z1);R.kasten(2.2,-7.0,3.2,1.2,.15);
    const m=svR(R,2.0,-5.6,Math.PI,3,{sitzt:1,y:.4,rock:0x2f6fb0,j:0xf0b82a,st:'zoepfe'});dfHocker(g,2.0,-5.6,.4);armSchwung(m,'al',1.0,.15,5,0);armSchwung(m,'ar',1.0,.15,5,Math.PI);R.k(2.0,-5.6,.6);cyl(.24,.5,0xc8ccd0,2.1,.25,-6.4,g);cyl(.22,.02,0xf8f6f0,2.1,.5,-6.4,g);
    const z2=dfZebu(g,{f:0x8a4a2a,kopf:0xe8dcc8});z2.position.set(-3.2,0,-6.2);z2.rotation.y=-.5;leben(z2);R.kasten(-3.2,-6.2,3.2,1.2,-.5);
    const c=dfZebu(g,{f:0xa86a3a});c.scale.setScalar(.55);c.position.set(-2.4,0,-3.4);c.rotation.y=2.2;leben(c);R.k(-2.4,-3.4,.7);
    const z3=svVier(g,dfZebuO({f:0x3a3634,hump:0x4a4644,liegt:1}));z3.position.set(-2.6,0,-9.6);z3.rotation.y=.3;leben(z3);R.kasten(-2.6,-9.6,3,1.2,.3);
    [[3.8,-2.0,2.6,0xf2eee6,0x2a2a2e],[4.4,-4.4,3.6,0x6a4a32,0x6a4a32]].forEach(p=>{const z=dfZiege(g,{f:p[3],kopf:p[4]});z.position.set(p[0],0,p[1]);z.rotation.y=p[2];leben(z);R.k(p[0],p[1],.6)})}
  /* Tränke draußen mit Wasserfass, Zebu trinkt; Zebu grast; Ziege knabbert am Busch */
  {dfTrog(R,10.2,-3.2,Math.PI/2,2.8);cyl(.6,1.6,0x2f6fb0,10.4,.8,-5.6,g,true);cyl(.62,.08,0x24507e,10.4,1.2,-5.6,g);R.k(10.4,-5.6,.7);
    const z=dfZebu(g,{f:0xd8d0c0,hump:0xb8b0a0});z.position.set(12.2,0,-3.0);z.rotation.y=Math.PI;leben(z);R.kasten(12.2,-3.0,3,1.2,0);
    const y=dfZebu(g,{f:0x5a3a2a,kopf:0xf2eee6});y.position.set(9.0,0,3.8);y.rotation.y=2.4;leben(y);R.kasten(9.0,3.8,3,1.2,2.4);
    const p=R.P(6.0,10.6);svBusch(p[0],p[1],1);const q=dfZiege(g,{f:0x2a2624,kopf:0xf2eee6});q.position.set(6.6,0,8.0);q.rotation.y=-1.8;leben(q);R.k(6.6,8.0,.6)}
  /* Hirtin am Tor mit Stab und Handy */
  {const m=svR(R,4.2,5.4,Math.PI-.3,1,{rock:0x8a4ab0,j:0x20a8a0,st:'pferd'});dfStab(m,'al',2.6);dfHandy(m,'ar',1.5);bewegt(m.kopf,t=>{m.kopf.rotation.y=Math.sin(t*.6)*.4})}
  /* Hirte geht mit drei Ziegen und dem Hund eine Runde um das Gehege */
  {const E=[[-8.6,5.2],[-10.8,-.2],[-10.4,-5.8],[-9.4,-5.6],[-9.8,-.4],[-7.8,4.6]];const m=svLaeufer(R,E,.9,0,6,{j:0xd8402e,h:0x4a4a5a,st:'cap'});dfStab(m,'al',2.6);m.al.rotation.x=-.3;
    [-1.8,-3.0,-4.1].forEach((ph,i)=>dfTierRunde(R,E,.9,ph,p=>svVier(p,dfZiegeO({f:[0xf2eee6,0x8a5a32,0xd8c8a8][i],kopf:[0x8a5a32,0x8a5a32,0x2a2624][i],lauf:1,grasen:0}))));
    dfTierRunde(R,E,.9,1.6,p=>svVier(p,dfHundO({lauf:1})))}
  /* Kind mit Zicklein */
  {const k=svR(R,-4.6,8.4,-.6,5,{s:1,j:0xf0b82a,st:'zoepfe'});k.al.rotation.x=-.9;k.ar.rotation.x=-.9;const z=dfZiege(g,{f:0xf6f2ea,kopf:0xc8a878});z.scale.setScalar(.6);z.position.set(-4.0,0,9.4);z.rotation.y=2.6;leben(z);R.k(-4.0,9.4,.4)}
  [[-7.4,-11.6],[8.2,-10.8]].forEach(q=>{const p=R.P(q[0],q[1]);svAkazie(p[0],p[1],.9)});{const p=R.P(-11.6,7.4);svEuphorbie(p[0],p[1],.8)}
  dfRand(R,46,13.3,14.8,(x,z)=>x>9&&z<-1.6&&z>-7)}

/* ---------- Werkstatt für Körbe und Perlenschmuck: offenes Schattendach, Korbflechterinnen und -flechter, Perlen auffädeln, Nähmaschine, fertige Körbe und Ketten, Sisal trocknet, Färbetöpfe, Kinder schauen zu ---------- */
function ortDfWerkstatt(){const R=rahmen('Werkstatt für Körbe und Perlenschmuck'),g=R.g;
  R.sch(0,0,11.4,DFF.erde,.04);box(13,.1,8.4,0xb8a890,0,.05,-3.6,g);
  /* Schattendach: Pfosten, Balken und Latten mit Lücken (Licht und Schatten), vorn 4 hoch */
  {[[-6.1,.2,3.95],[6.1,.2,3.95],[-6.1,-7.4,4.4],[0,-7.4,4.4],[6.1,-7.4,4.4]].forEach(p=>{cyl(.14,p[2],SVF.holzD,p[0],p[2]/2,p[1],g,true);R.k(p[0],p[1],.3)});box(12.6,.25,.25,SVF.holzD,0,3.85,.2,g);box(12.6,.25,.25,SVF.holzD,0,4.3,-7.4,g);[-6.1,6.1].forEach(x=>{const b=box(.22,.22,7.8,SVF.holzD,x,4.1,-3.6,g);b.rotation.x=-.055});
    for(let i=0;i<13;i++){const z=-7.7+i*.68;box(13.4,.1,.38,i%3?0xc8a868:0xb89858,0,4.32-(z+3.6)*.055,z,g,true)}}
  /* Matte, zwei Menschen flechten Körbe aus Sisal */
  {box(3.2,.03,2.4,0xc8a050,-3.8,.115,-4.6,g);for(let i=0;i<5;i++)box(3.2,.035,.12,[0xd8402e,0x3f8a4a,0x2a3a5a][i%3],-3.8,.12,-5.5+i*.45,g);
    const a=svMensch(-4.8,-5.2,.45,3,{sitzt:1,y:.14,rock:0xe8822a,j:0x2f6fb0,hut:'kopftuch',hutf:0x3f9a4a},g);armSchwung(a,'al',.95,.25,3,0);armSchwung(a,'ar',.95,.25,3,1.6);R.k(-4.8,-5.2,.6);
    dfKorb(g,-4.2,.13,-4.1,.45,.35,[0xd8402e,0x2f6fb0]);for(let i=0;i<5;i++){const s=cyl(.012,.5,0xe8d8a8,-4.2+Math.cos(i*1.3)*.4,.6,-4.1+Math.sin(i*1.3)*.4,g);s.rotation.z=Math.cos(i*1.3)*.4}
    dfHocker(g,-2.4,-5.4,.45);const b=svMensch(-2.4,-5.4,-.35,6,{sitzt:1,y:.45,j:0xf4f0e6,h:0x4a4a5a,st:'kurz'},g);armSchwung(b,'al',1.1,.2,2.6,.5);armSchwung(b,'ar',1.1,.2,2.6,2.1);R.k(-2.4,-5.4,.6);
    const k2=grp(-2.7,.95,-4.4,g);k2.rotation.x=.3;dfKorb(k2,0,0,0,.34,.3,[0xf0b82a,0x8a4ab0]);
    [[-5.8,-3.4,0xd8402e],[-5.4,-3.0,0x2f6fb0],[-5.9,-2.6,0x3f9a4a],[-5.2,-2.4,0xf0b82a],[-5.6,-6.4,0xe8d8a8]].forEach((p,i)=>{const s=cyl(.12,1.2,p[2],p[0],.24,p[1],g);s.rotation.z=Math.PI/2;s.rotation.y=i*.6})}
  /* Tisch mit Perlen in Schalen, zwei Menschen fädeln Ketten auf */
  {tischL(g,2.6,-5.0,2.2,1.0,SVF.holz);R.kasten(2.6,-5.0,2.4,1.2);const C=[0xd8402e,0x2f8fd0,0xf0b82a,0xf4f0e6,0x3f9a4a,0x1a1a1e];for(let i=0;i<5;i++){const x=1.8+i*.42;cyl(.17,.1,0xe8e4dc,x,1.08,-4.8,g);for(let j=0;j<5;j++)R.i('sph',x+Math.cos(j*1.3)*.08,1.15,-4.8+Math.sin(j*1.3)*.08,.04,.03,.04,C[i])}
    for(let i=0;i<3;i++){const r=new THREE.Mesh(bwGeo('dfKette',()=>new THREE.TorusGeometry(.2,.022,4,16)),mat(C[(i*2)%6]));r.rotation.x=Math.PI/2;r.position.set(1.9+i*.6,1.03,-5.25);g.add(r)}
    [[2.0,-6.0],[3.3,-6.0]].forEach((p,i)=>{dfHocker(g,p[0],p[1],.55);const m=svMensch(p[0],p[1],0,i?8:1,i?{sitzt:1,y:.55,j:0xd8402e,h:0x2a3a5a}:{sitzt:1,y:.55,rock:0x20a8a0,j:0xf0b82a,st:'pferd'},g);armSchwung(m,'al',1.25,.12,2+i,0);armSchwung(m,'ar',1.2,.15,2+i,1);R.k(p[0],p[1],.6)})}
  /* Nähmaschine mit Fußantrieb: Rad dreht sich, Nadel hüpft; Schneiderin näht, Kind schaut zu */
  {const N=grp(3.6,0,-1.8,g);[-1,1].forEach(s=>{box(.08,.9,.5,0x2a2a2e,s*.45,.45,0,N);box(.08,.08,.6,0x2a2a2e,s*.45,.05,0,N)});box(1.2,.06,.6,SVF.holz,0,.95,0,N,true);box(.7,.12,.26,0x1e1e22,0,1.04,0,N);box(.14,.42,.2,0x1e1e22,.28,1.28,0,N);box(.62,.14,.18,0x1e1e22,.02,1.48,0,N);box(.14,.28,.18,0x1e1e22,-.26,1.36,0,N);
    box(.9,.02,.5,0xe05a8a,-.1,.99,.05,N);for(let i=0;i<3;i++)box(.9,.021,.05,0xf0b82a,-.1,.99,-.12+i*.15,N);const nd=cyl(.012,.24,0xc8c8c0,-.26,1.12,0,N);bewegt(nd,t=>{nd.position.y=1.12+Math.sin(t*14)*.05});
    const W=grp(.38,1.36,0,N);const w=cyl(.16,.05,0x3a3a3e,0,0,0,W);w.rotation.z=Math.PI/2;box(.05,.3,.04,0xc8c8c0,.03,0,0,W);bewegt(W,t=>{W.rotation.x=t*5});const F=grp(.45,.45,0,N);const f=cyl(.28,.04,0x2a2a2e,0,0,0,F);f.rotation.z=Math.PI/2;box(.05,.5,.04,0x5a5a5e,.03,0,0,F);bewegt(F,t=>{F.rotation.x=t*3});deStab(N,[.42,1.36,0],[.47,.45,0],.012,0x6a4a2a);
    const P=grp(0,.12,-.1,N);box(.6,.04,.36,0x2a2a2e,0,0,0,P);bewegt(P,t=>{P.rotation.x=Math.sin(t*3)*.15});R.kasten(3.6,-1.8,1.3,.8);
    dfHocker(g,3.6,-2.7,.55);const m=svMensch(3.6,-2.7,0,5,{sitzt:1,y:.55,rock:0x3f8a4a,j:0xe05a8a,st:'pferd'},g);armSchwung(m,'al',1.3,.06,3,0);armSchwung(m,'ar',1.3,.06,3,1);R.k(3.6,-2.7,.6);
    const k=svR(R,3.8,-.2,Math.PI,4,{s:1,j:0x2f8fd0});k.al.rotation.x=-.3}
  /* Tisch mit fertigen Körben vorn links, Gäste schauen und kaufen */
  {tischL(g,-4.0,-.5,2.6,1.0,SVF.holz);R.kasten(-4.0,-.5,2.8,1.2);[[-4.9,.36,.4,[0xd8402e,0x3f8a4a,0xf0b82a]],[-4.0,.3,.3,[0x2f6fb0,0xf4f0e6]],[-3.1,.4,.5,[0x8a4ab0,0xf0b82a,0x20a8a0]]].forEach(p=>dfKorb(g,p[0],1.01,-.5,p[1],p[2],p[3]));
    for(let i=0;i<3;i++)dfKorb(g,-6.0,.1+i*.26,-1.4,.5-i*.08,.26,[[0xd8402e],[0xf0b82a],[0x2f6fb0]][i]);R.k(-6.0,-1.4,.6);
    const a=svR(R,-4.6,1.6,Math.PI,2,{gast:1,ruck:SVB[2]});a.al.rotation.x=-.9;const b=svR(R,-3.2,1.8,Math.PI+.3,7,{gast:1});dfKorb(b.ar,0,-.95,.15,.28,.28,[0xd8402e,0xf0b82a])}
  /* Tafel mit Perlenketten und Armbändern hinten */
  {const q=grp(-1.6,0,-7.1,g);[-1.3,1.3].forEach(x=>cyl(.07,2.6,SVF.holzD,x,1.3,0,q,true));box(2.6,1.6,.06,0xf0e8d8,0,1.7,0,q);box(2.7,1.7,.04,SVF.holz,0,1.7,-.05,q);box(2.7,.1,.1,SVF.holzD,0,2.55,0,q);
    for(let i=0;i<10;i++){const r=new THREE.Mesh(bwGeo('dfKette2',()=>new THREE.TorusGeometry(.22,.03,4,16)),mat([0xd8402e,0x2f8fd0,0xf0b82a,0x3f9a4a,0x8a4ab0,0xf4f0e6,0xe8822a,0x20a8a0,0xe05a8a,0x1a1a1e][i]));r.scale.y=1.4;r.position.set(-1.0+(i%5)*.5,i<5?2.1:1.35,.06);q.add(r)}R.kasten(-1.6,-7.1,2.8,.4)}
  /* Sisal trocknet an der Leine, Färbetöpfe mit Dampf */
  {[[-4.6,-9.4],[4.6,-9.4]].forEach(p=>{cyl(.08,3,SVF.holzD,p[0],1.5,p[1],g,true);R.k(p[0],p[1],.2)});box(9.2,.03,.03,0xf4f0e6,0,2.85,-9.4,g);
    for(let i=0;i<9;i++){const q=grp(-3.8+i*.95,2.85,-9.4,g);const fc=[0xd8402e,0xf0b82a,0x2f6fb0,0x3f9a4a,0x8a4ab0,0xe8d8a8,0xe05a8a,0x20a8a0,0xe8822a][i];box(.12,.12,.12,dk(fc,.8),0,-.04,0,q);for(let j=0;j<5;j++){const st=cyl(.025,1.3,fc,(j-2)*.035,-.7,(j%2)*.04-.02,q);st.rotation.z=(j-2)*.05}bewegt(q,t=>{q.rotation.x=Math.sin(t*1.4+i*.7)*.12})}
    [[-7.6,-5.4,0x8a2a6a],[-7.9,-4.2,0xd8402e],[-7.2,-3.4,0x3f8a4a]].forEach((p,i)=>{cyl(.36,.4,0x3a3a3e,p[0],.2,p[1],g,true);cyl(.3,.02,p[2],p[0],.41,p[1],g);R.k(p[0],p[1],.45)});cyl(.4,.3,0x2a2a2e,-7.6,.15,-5.4,g);cyl(.36,.5,0x3a3a3e,-7.6,.55,-5.4,g);cyl(.3,.02,0x8a2a6a,-7.6,.81,-5.4,g);foDampf(g,-7.6,.9,-5.4,.6,.35)}
  /* geflochtene Matten trocknen vorn in der Sonne, Korbstapel */
  [[-5.2,4.2,.3,[0xd8402e,0xf0b82a,0x2a3a5a]],[4.8,3.4,-.4,[0x3f8a4a,0xe8d8a8,0x8a4ab0]],[-3.8,7.4,.9,[0x2f6fb0,0xf4f0e6,0xe8822a]]].forEach(p=>{const q=grp(p[0],0,p[1],g);q.rotation.y=p[2];box(2.6,.03,1.6,0xd8c090,0,.06,0,q);for(let i=0;i<6;i++)box(2.6,.035,.12,p[3][i%3],0,.065,-.65+i*.26,q);[-1,1].forEach(s=>box(.08,.04,1.6,0xb89858,s*1.3,.06,0,q))});
  for(let i=0;i<4;i++)dfKorb(g,6.4+(i%2)*.9,0,.8+Math.floor(i/2)*.9,.36,.4,[[0xd8402e,0xf0b82a],[0x2f6fb0],[0x3f8a4a,0xe8822a],[0x8a4ab0]][i]);R.kasten(6.85,1.25,2,2);
  /* Lagerhütte rechts, Mangobaum vorn rechts, Hühner */
  {svHaus(g,8.6,-3.8,3.4,3,2.8,0xd8a868,SVF.blechR,-Math.PI/2,{tuer:0x8a4a2a});R.kasten(8.6,-3.8,3.2,3.6);const p=R.P(8.4,5.8);svAkazie(p[0],p[1],.85);dfHuhn(g,5.4,2.4,.6,0xb8643a,0);dfHuhn(g,-6.8,2.6,2.6,0xf2eee6,1.4)}
  dfRand(R,40,10.6,12,(x,z)=>(z<-8&&Math.abs(x)<5.6)||(x<-6.6&&z<-2.4&&z>-6.2))}

/* ---------- Kiosk mit Solarladestation: bunter kleiner Laden mit Solarplatten, Handys laden an einer Leiste, Radio spielt, Brot und Getränkekisten, Leute warten auf der Bank, Fahrräder, Radfahrer bringt Brot, Frau röstet Maiskolben ---------- */
function ortDfKiosk(){const R=rahmen('Kiosk mit Solarladestation'),g=R.g;
  R.sch(0,0,10.6,DFF.erde,.04);box(6.6,.1,1.8,DFF.beton,0,.05,-2.75,g);
  {const K=grp(0,0,-5.4,g),W=0x2aa8a8,Y=0xf0c030;
    box(5.6,3.2,.2,W,0,1.6,-1.7,K,true);[-1,1].forEach(s=>box(.2,3.2,3.6,W,s*2.7,1.6,0,K,true));box(5.6,1.05,.2,W,0,.525,1.7,K,true);box(5.6,.7,.2,W,0,2.85,1.7,K,true);[-1,1].forEach(s=>box(.65,1.45,.2,W,s*2.47,1.775,1.7,K,true));
    box(5.64,.9,3.64,Y,0,.45,0,K);box(5.64,.12,3.64,0xd8402e,0,.96,0,K);
    /* Klappe oben aufgestützt, Theke außen */
    const kl=box(4.3,.06,1.2,dk(W,.8),0,2.72,2.3,K);kl.rotation.x=-.45;[-1.9,1.9].forEach(x=>deStab(K,[x,2.5,1.8],[x,2.47,2.82],.03,0x6a6a6e));box(4.4,.08,.7,SVF.holz,0,1.1,2.05,K,true);[-1.8,1.8].forEach(x=>{const b=box(.06,.4,.5,SVF.holzD,x,.86,1.98,K);b.rotation.x=.4});
    /* Regale innen mit Brot, Flaschen, Seife und Päckchen */
    [1.0,1.6,2.2].forEach(y=>box(5.0,.06,.5,SVF.holz,0,y,-1.35,K));for(let i=0;i<9;i++){R.i('sph',-2.2+i*.55,1.12,-6.75,.22,.12,.12,0xc8884a,0);R.i('cyl',-2.3+i*.55,1.82,-6.75,.08,.38,.08,[0xd8402e,0x3f9a4a,0xf0b82a,0x2f6fb0][i%4]);R.i('box',-2.2+i*.55,2.36,-6.75,.36,.26,.2,[0xf4f0e6,0xe8822a,0x8a4ab0,0x20a8a0][i%4])}
    const v=svMensch(.8,-.4,0,9,{j:0xd8402e,h:0x2a3a5a,st:'kurz'},K);armSchwung(v,'ar',1.5,.25,1.2,0);
    /* gemalte Bilder an der Seitenwand: Handy, Brot, Flasche */
    const S=grp(-2.81,0,0,K);S.rotation.y=-Math.PI/2;box(.8,1.3,.03,0x1a1a1e,-.9,2.0,0,S);box(.62,1.0,.04,0x7ac0ea,-.9,2.05,0,S);sph(.42,0xc8884a,.5,2.0,0,S,1.3,.6,.1);box(1.0,.05,.05,0x8a5a2a,.5,2.0,.03,S);cyl(.16,.8,0x3f9a4a,1.4,2.0,0,S).scale.z=.1;
    /* Batterie und Wechselrichter an der Wand, Kabel vom Dach */
    const bat=grp(-2.95,0,-.8,K);box(.3,.6,.8,0xe8e8e4,0,1.6,0,bat);const led=new THREE.Mesh(gSph,new THREE.MeshBasicMaterial({color:0x3aff6a}));led.scale.setScalar(.05);led.position.set(-.16,1.75,.25);bat.add(led);bewegt(led,t=>{led.visible=Math.sin(t*3)>-.3});deStab(K,[-2.95,1.9,-.8],[-2.95,3.25,-.2],.03,0x2a2a2e);
    /* Tür rechts */
    box(.08,2.4,1.1,0x8a3a2a,2.82,1.2,-.4,K);sph(.06,0xd8c048,2.88,1.2,-.05,K);
    /* Dach mit zwei Solarplatten */
    const D=dfBlech(K,6.4,4.8,0,3.4,.1,SVF.blechR,-.06);dfSolar(D,-1.4,.12,-.2,2.0,1.4,0);dfSolar(D,1.0,.12,-.2,2.0,1.4,0);
    /* Ladeleiste mit sechs Handys, Lämpchen blinken */
    box(1.6,.08,.22,0xf4f0e6,-1.0,1.18,1.95,K);for(let i=0;i<6;i++){const x=-1.8+i*.34;box(.18,.03,.3,[0x1a1a1e,0x2f6fb0,0xf4f0e6,0x1a1a1e,0xd8402e,0x3a3a3e][i],x,1.16,2.25,K);box(.02,.02,.2,0x2a2a2e,x,1.15,2.03,K);
      const l=new THREE.Mesh(gSph,new THREE.MeshBasicMaterial({color:i%3?0x3aff6a:0xff4a3a}));l.scale.setScalar(.035);l.position.set(x+.06,1.19,2.35);K.add(l);bewegt(l,t=>{l.visible=Math.sin(t*2+i*1.3)>0})}
    /* Radio auf der Theke, Lautsprecher bebt */
    {const r=grp(1.5,1.14,2.05,K);box(.7,.4,.26,0x3a3a3e,0,.2,0,r);box(.2,.08,.04,0xd8c048,.2,.32,.14,r);sph(.03,0xc8c8c0,.2,.12,.14,r);deStab(r,[-.3,.4,0],[-.1,1.1,-.1],.012,0xc8c8c0);const lsp=cyl(.13,.04,0x1a1a1e,-.15,.18,.14,r);lsp.rotation.x=Math.PI/2;bewegt(lsp,t=>{const u=1+Math.abs(Math.sin(t*9))*.18*Math.abs(Math.sin(t*1.7));lsp.scale.set(.13*u,.04,.13*u)})}
    R.kasten(0,-5.4,5.8,3.8);R.kasten(0,-3.35,4.6,.4)}
  /* Getränkekisten mit Flaschen */
  {for(let i=0;i<6;i++){const x=3.8+(i%2)*.75,y=.2+Math.floor(i/2)*.42,c=i%3?0xd8402e:0x3f8a4a;box(.7,.4,.5,c,x,y,-7.0,g,true);for(let j=0;j<6;j++)cyl(.06,.12,0x3a2a1a,x-.24+(j%3)*.24,y+.24,-7.12+Math.floor(j/3)*.24,g)}R.kasten(4.2,-7.0,1.6,.8);
    for(let i=0;i<2;i++)box(.7,.4,.5,0x2f6fb0,3.8,.2+i*.42,-3.4,g,true);R.kasten(3.8,-3.4,.9,.7)}
  /* Bank: Frau schaut aufs Handy, älterer Mann wartet; Kunde an der Theke mit Kind */
  {dfBank(R,-3.6,-1.6,.35);const a=svMensch(-4.1,-1.8,.35,3,{rock:0xe8822a,j:0x2f6fb0,st:'pferd',sitzt:1,y:.67},g);dfHandy(a,'al',1.2);const b=svMensch(-3.0,-1.4,.35,10,{j:0xf4f0e6,h:0x4a4a5a,hr:0xc8c8c0,st:'kurz',sitzt:1,y:.67},g);b.ar.rotation.x=-.6;
    const k=svR(R,.9,-2.3,Math.PI,6,{j:0x3f8a4a,h:0x2a3a5a});armSchwung(k,'al',1.4,.2,1.2,1);const c=svR(R,-.4,-2.2,Math.PI-.3,4,{s:1,j:0xf0b82a,st:'zoepfe'});c.ar.rotation.x=-.5}
  /* geparkte Fahrräder */
  {[[4.8,-1.2,Math.PI/2+.2,0x3a3a3e],[5.8,-.8,Math.PI/2+.3,0xd8402e]].forEach(p=>{dfRad(g,p[0],p[1],p[2],p[3]);R.kasten(p[0],p[1],.7,2.2,p[2]-Math.PI/2)})}
  /* Radfahrer bringt Brot (Kiste auf dem Gepäckträger), Räder drehen sich */
  {const E=[];for(let i=0;i<16;i++){const a=i/16*6.283;E.push([Math.cos(a)*4.2,3.2+Math.sin(a)*2.4])}const B=bahn(E),w=grp(0,0,0,g),b=dfRad(w,0,0,0,0x2f8fd0);box(.5,.3,.36,0xc8884a,-.75,1.15,0,b.k);
    const m=svMensch(-.5,0,Math.PI/2,7,{j:0xf0b82a,h:0x2a3a5a,st:'cap',sitzt:1,y:1.62},w);m.al.rotation.x=-1.2;m.ar.rotation.x=-1.2;
    bewegt(w,t=>{const p=B.at(t*1.6);w.position.set(p[0],0,p[1]);w.rotation.y=Math.atan2(-p[3],p[2]);b.W.forEach(r=>{r.rotation.z=-t*4});m.bl.rotation.x=-.9+Math.sin(t*4)*.45;m.br.rotation.x=-.9-Math.sin(t*4)*.45});w.userData.fahrt=1}
  /* Frau röstet Maiskolben auf dem Kohlenofen, Rauch steigt auf, Korb mit frischen Kolben */
  {const q=grp(-6.6,0,2.6,g);cyl(.4,.55,0x3a3a3e,0,.28,0,q,true);cyl(.42,.04,0x6a6a6e,0,.57,0,q);for(let i=0;i<5;i++){const c=sph(.1,0xe8602a,(i-2)*.14,.58,0,q,1,.5,1)}for(let i=0;i<4;i++){const c=cyl(.1,.55,i%2?0xd8a030:0xc88a28,(i-1.5)*.2,.68,0,q);c.rotation.x=Math.PI/2;sph(.04,0x5a3a1a,(i-1.5)*.2,.78,.1,q)}
    foDampf(q,0,.8,0,.6,.3);R.k(-6.6,2.6,.6);dfHocker(g,-7.5,3.4,.45);const m=svMensch(-7.5,3.4,2.3,1,{sitzt:1,y:.45,rock:0x8a4ab0,j:0xf0b82a,hut:'kopftuch',hutf:0x20a8a0},g);armSchwung(m,'ar',1.1,.25,1.5,0);R.k(-7.5,3.4,.6);
    dfKorb(g,-7.6,0,1.6,.45,.45,[0x6a8a3a]);for(let i=0;i<4;i++){const c=cyl(.09,.5,0x8ab048,-7.6+(i-1.5)*.14,.55,1.6,g);c.rotation.z=1.2+i*.2}R.k(-7.6,1.6,.5)}
  /* zwei Männer spielen ein Brettspiel mit Mulden und Samen, ein Mädchen schaut zu */
  {const q=grp(6.2,0,4.6,g);q.rotation.y=-.5;tischL(q,0,0,1.6,.8,SVF.holz);box(1.3,.12,.5,0x8a5a2a,0,1.07,0,q);for(let i=0;i<16;i++){const x=-.52+(i%8)*.15,z=i<8?-.12:.12;cyl(.055,.02,0x5a3a1a,x,1.13,z,q);}
    for(let i=0;i<10;i++)sph(.03,[0x8a6a4a,0xe8d8b8][i%2],-.5+i*.11,1.15,(i%2)*.24-.12,q);[[-1,0,Math.PI/2,6],[1,0,-Math.PI/2,12]].forEach((p,i)=>{dfHocker(q,p[0],p[1],.5);const m=svMensch(p[0],p[1],p[2],p[3],{sitzt:1,y:.5,j:i?0x2f6fb0:0xf4f0e6,h:0x4a4a5a,st:'kurz'},q);armSchwung(m,i?'al':'ar',1.2,.3,1.2,i*2)});
    const k=svMensch(0,-1.1,0,13,{s:1,j:0xe05a8a,st:'zoepfe'},q);R.kasten(6.2,4.6,3.4,1.4,-.5);R.k(6.2+Math.sin(-.5)*-1.1,4.6+Math.cos(-.5)*-1.1,.5)}
  {const p=R.P(-7.8,-6.6);svMango(p[0],p[1],.9);const q=R.P(6.6,-6.8);svAkazie(q[0],q[1],.8);dfHuhn(g,2.6,1.4,1,0xb8643a,0);dfHuhn(g,-2.2,6.6,3,0xf2eee6,2)}
  dfRand(R,40,9.6,11,(x,z)=>(x>3&&z<-5.8&&z>-8.2))}

function etappeDF(){[ortDfSchule,ortDfBrunnen,ortDfMarkt,ortDfMais,ortDfHirten,ortDfWerkstatt,ortDfKiosk].forEach(f=>{try{f()}catch(e){console.error('Fehler in '+f.name+':',e)}})}
/* ---------- Teil fl.js ---------- */
/* ==================== Gebiet Fluss und Sumpf (6 Orte, Kürzel fl) ==================== */
/* Lokale Koordinaten je Ort: +z zeigt zum Stichweg (Eingang). Jeder Ort baut sein eigenes Wasser in der Farbe WASSER (sperrt die Spielfigur); über Wasser führen nur Stege und Brücken. Tiere schauen nach +x. */
/* Höhen der Bodenscheiben: Grund .04, Sand und Flecken .08, Uferrand .12, Wasser .19, hellere Wassermitte .215 */
/* flache Ellipse (lokal) */
function flE(g,col,lx,y,lz,rx,h,rz,rot){const m=mesh(gDisc,col,lx,y,lz,rx,h,rz,g);m.rotation.y=rot||0;m.receiveShadow=true;return m}
/* Wasser aus Ellipsen W=[[lx,lz,rx,rz,rot],…]: Uferrand, Wasser in WASSER, hellere Mitte (anderes Blau, sperrt nicht) */
function flWasser(R,W,rand,rb){rb=rb||1.2;W.forEach(e=>flE(R.g,rand||0x7a6448,e[0],.06,e[1],e[2]+rb,.12,e[3]+rb,e[4]));W.forEach(e=>flE(R.g,WASSER,e[0],.1,e[1],e[2],.18,e[3],e[4]));W.forEach(e=>flE(R.g,0x6a9cd0,e[0],.125,e[1],e[2]*.55,.18,e[3]*.55,e[4]))}
/* liegt (lx,lz) in einer der Ellipsen (m = zusätzlicher Rand)? */
function flIn(W,lx,lz,m){return W.some(e=>{const c=Math.cos(e[4]||0),s=Math.sin(e[4]||0),dx=lx-e[0],dz=lz-e[1],u=dx*c-dz*s,v=dx*s+dz*c,a=u/(e[2]+m),b=v/(e[3]+m);return a*a+b*b<1})}
/* Punkt auf dem Rand der Ellipse e beim Winkel a, Abstand d nach außen */
function flRandP(e,a,d){const u=Math.cos(a)*(e[2]+d),v=Math.sin(a)*(e[3]+d),c=Math.cos(e[4]||0),s=Math.sin(e[4]||0);return[e[0]+u*c+v*s,e[1]-u*s+v*c]}
/* Ufer schmücken: Schilf und Steine rund um die Ellipsen; frei(x,z) false = auslassen (Steg, Zugang) */
function flUfer(R,W,n,frei,papyrus){W.forEach((e,j)=>{for(let i=0;i<n;i++){const a=i/n*6.283+j*.7,d=.2+((i*7)%5)*.18,p=flRandP(e,a,d);if(flIn(W,p[0],p[1],-.1)&&!flIn([e],p[0],p[1],-.1))continue;if(W.some((f,k)=>k!==j&&flIn([f],p[0],p[1],-.3)))continue;if(frei&&!frei(p[0],p[1]))continue;
  if(i%3===0)R.i('sphT',p[0],.14,p[1],.42+(i%4)*.1,.24,.36,[0x8e8678,0x9a8e7c,0x7e7668][i%3],a);
  else{const h=1.6+((i*5)%7)*.22;for(let k=0;k<3;k++){const x=p[0]+Math.cos(a+k*2.1)*.22,z=p[1]+Math.sin(a+k*2.1)*.22;R.i('cyl',x,h/2,z,.045,h,.045,k%2?0x7a8a40:0x8a9a4a);if(papyrus&&k===0){flPapGeo();R.i('flPap',x,h-.05,z,.9,.8,.9,0x8ab848,a)}else if(k===1)R.i('con',x,h,z,.09,.42,.09,0x6a4a2a);else R.i('con',x,h*.85,z,.05,h*.5,.05,0x7aa84a)}}}})}
/* Rand eines Orts wie anRand, aber nur, wo frei(x,z) gilt */
function flRand(R,n,r0,r1,frei){for(let i=0;i<n;i++){const a=i/n*6.283+i*.31,q=r0+(r1-r0)*((i*7)%10)/10,x=Math.cos(a)*q,z=Math.sin(a)*q;if(Math.abs(x)<3.4&&z>0)continue;if(frei&&!frei(x,z))continue;const p=R.P(x,z);
  if(i%4===0)svBusch(p[0],p[1],.75+(i%3)*.15);else if(i%4===1){svGras(p[0],p[1],1.4);svGras(p[0]+.7,p[1]+.3,1.1)}else if(i%4===2)R.i('sphT',x,.25,z,.55,.4,.48,[0xb4a088,0xa8947c][i%2],i);else svGras(p[0],p[1],1.7)}}
/* Hindernis für ein Tier (schaut nach +x, Drehung rot), Länge len, Breite wid, Mitte um off nach vorn verschoben */
function flTierK(R,lx,lz,rot,len,wid,off){R.kasten(lx+off*Math.cos(rot),lz-off*Math.sin(rot),len,wid,rot)}
/* Tier in den Ort setzen */
function flTier(g,t,lx,y,lz,rot,s){t.position.set(lx,y||0,lz);t.rotation.y=rot||0;if(s)t.scale.setScalar(s);leben(t);return t}
/* Wellenring auf dem Wasser (lokal), wächst und vergeht */
function flWelle(par,x,z,r,ph){const m=new THREE.Mesh(bwGeo('flRing',()=>new THREE.TorusGeometry(1,.035,4,28)),mat(0x9cc4e8));m.rotation.x=Math.PI/2;m.position.set(x,.23,z);par.add(m);bewegt(m,t=>{const f=(t*.3+ph)%1,s=.25+f*r;m.scale.set(s,s,1-f*.9)});return m}
/* Kamera und Handy in den Händen */
function flKamera(m){const f=grp(0,-.72,.28,m.ar);box(.42,.28,.2,0x2a2a2e,-.2,0,0,f);const o=cyl(.1,.22,0x1a1a1e,-.2,0,.16,f);o.rotation.x=Math.PI/2;m.ar.rotation.x=-1.5;m.al.rotation.x=-1.5;return f}
function flHandy(m){const f=grp(0,-.76,.12,m.al);box(.1,.24,.04,0x1a1a1e,0,0,0,f);box(.08,.18,.01,0x5a9ad8,0,0,.025,f);m.al.rotation.x=-1.9;return f}
/* ---------- kleine Tiere des Gebiets ---------- */
/* Kuhreiher: weiß, gelber Schnabel, etwa 0,9 hoch */
function flKuhreiher(par,x,y,z,ry,s){const g=grp(x,y,z,par);g.rotation.y=ry||0;g.scale.setScalar(s||1);sph(.2,0xf6f4ee,0,.52,0,g,1.4,.9,.85).castShadow=true;sph(.11,0xf6f4ee,.22,.72,0,g,1,1.3,1);const k=grp(.3,.88,0,g);sph(.1,0xf6f4ee,0,0,0,k);sph(.07,0xe8c890,-.03,.06,0,k,1,.6,1);
  cone(.03,.22,0xf2c030,.17,-.01,0,k).rotation.z=-Math.PI/2;[-1,1].forEach(q=>{sph(.018,0x1a1410,.06,.02,q*.075,k);cyl(.016,.42,0xb8a038,-.02,.21,q*.06,g)});cone(.08,.3,0xeeeae2,-.38,.54,0,g).rotation.z=1.3;
  bewegt(k,t=>{k.rotation.z=Math.sin(t*1.3+x)*.25;k.rotation.y=Math.sin(t*.7+z)*.35});return g}
/* Rotschnabel-Madenhacker: braun, roter Schnabel, gelber Augenring */
function flMadenhacker(par,x,y,z,ry){const g=grp(x,y,z,par);g.rotation.y=ry||0;sph(.13,0x7a6248,0,.13,0,g,1.4,.8,.8);sph(.08,0xd8c8a8,.03,.09,0,g,1.1,.6,.7);const k=grp(.17,.21,0,g);sph(.08,0x7a6248,0,0,0,k);cone(.028,.1,0xd8302a,.1,-.01,0,k).rotation.z=-Math.PI/2;
  [-1,1].forEach(q=>{sph(.022,0xf2c030,.045,.02,q*.055,k);sph(.012,0x1a1410,.05,.02,q*.065,k)});cone(.045,.18,0x6a5240,-.22,.13,0,g).rotation.z=1.4;bewegt(k,t=>{k.rotation.z=-.3+Math.sin(t*3+x*2)*.4});return g}
/* Schreiseeadler: weißer Kopf, weiße Brust, kastanienbrauner Bauch, dunkle Flügel, gelbes Gesicht */
function flSeeadler(par,x,y,z,ry){const g=grp(x,y,z,par);g.rotation.y=ry||0;sph(.34,0x6a3a22,0,.55,0,g,.9,1.3,.8).castShadow=true;[-1,1].forEach(q=>sph(.3,0x2a2020,-.08,.62,q*.24,g,1.15,1.25,.35));sph(.28,0xf6f4ee,.08,.98,0,g,.85,.75,.85);
  const w=cone(.18,.6,0xf6f4ee,-.32,.24,0,g);w.rotation.z=2.7;[-1,1].forEach(q=>cyl(.045,.22,0xf0c030,.04,.1,q*.12,g));
  const k=grp(.1,1.24,0,g);sph(.2,0xf6f4ee,0,0,0,k);sph(.09,0xf0c030,.17,-.03,0,k,1.3,.8,.9);cone(.05,.14,0x2a2420,.29,-.07,0,k).rotation.z=-2.3;[-1,1].forEach(q=>sph(.03,0x2a1a10,.12,.05,q*.13,k));
  bewegt(k,t=>{k.rotation.y=Math.sin(t*.5+x)*.8});return g}
/* Nilgans: hellbraun, kastanienbrauner Augenfleck, rosa Schnabel und Beine */
function flNilgans(par,x,z,ry,ph){const g=grp(x,0,z,par);g.rotation.y=ry||0;sph(.36,0xc8b090,0,.72,0,g,1.35,.78,.82).castShadow=true;[-1,1].forEach(q=>{sph(.3,0x8a6a4a,-.12,.78,q*.2,g,1.2,.65,.3);sph(.12,0xf4f0e6,.08,.76,q*.3,g,1,.6,.25);cyl(.03,.45,0xe8a0a0,0,.22,q*.12,g);box(.16,.02,.12,0xe8a0a0,.05,.01,q*.12,g)});
  sph(.08,0x6a4a32,.12,.62,0,g,1.2,.8,1.6);cone(.12,.4,0x4a3a2a,-.5,.78,0,g).rotation.z=1.4;const n=grp(.38,.88,0,g);cyl(.07,.5,0xd8c8a8,0,.22,0,n);const k=grp(0,.5,0,n);sph(.13,0xe8dcc8,0,0,0,k);[-1,1].forEach(q=>{sph(.06,0x8a4a2a,.04,.02,q*.1,k,1,1,.5);sph(.02,0x1a1410,.05,.03,q*.12,k)});cone(.05,.16,0xe8a0a0,.16,-.03,0,k).rotation.z=-Math.PI/2;
  bewegt(n,t=>{const u=Math.max(0,Math.sin(t*.7+(ph||0))*1.4-.4);n.rotation.z=-u*1.2});return g}
/* Spornkiebitz: schwarze Kappe und Brust, weiße Wangen, braungrauer Rücken; pickt im Sand */
function flKiebitz(par,x,z,ry,ph){const g=grp(x,0,z,par);g.rotation.y=ry||0;sph(.17,0xa89a80,0,.4,0,g,1.4,.8,.85);sph(.14,0x1a1a1e,.06,.35,0,g,1.1,.8,.9);sph(.11,0xf4f2ee,-.04,.3,0,g,1.2,.5,.8);[-1,1].forEach(q=>cyl(.013,.32,0x2a2a2a,0,.16,q*.05,g));cone(.06,.22,0x1a1a1e,-.28,.42,0,g).rotation.z=1.4;
  const k=grp(.19,.5,0,g);sph(.085,0xf4f2ee,0,0,0,k);sph(.08,0x1a1a1e,0,.045,0,k,1,.7,1);cone(.018,.1,0x1a1a1e,.1,-.01,0,k).rotation.z=-Math.PI/2;[-1,1].forEach(q=>sph(.014,0xc82a2a,.05,.012,q*.065,k));
  bewegt(k,t=>{const u=Math.max(0,Math.sin(t*2.2+(ph||0)));k.position.set(.19+u*.08,.5-u*.3,0);k.rotation.z=-u*1.1});return g}
/* Blaustirn-Blatthühnchen: kastanienbraun, weißer Hals, blaues Stirnschild, sehr lange Zehen (läuft über Seerosenblätter) */
function flBlatthuhn(par){const g=grp(0,0,0,par);sph(.2,0x8a3a1e,0,.44,0,g,1.4,.8,.85);sph(.12,0xf4f2ea,.2,.54,0,g,.8,1.1,.9);const k=grp(.3,.7,0,g);sph(.09,0xf4f2ea,0,0,0,k);sph(.085,0x1a1a1e,-.03,.04,0,k,1,.7,1);cone(.025,.14,0x9ac0e8,.12,0,0,k).rotation.z=-Math.PI/2;box(.06,.08,.07,0x5a90e0,.07,.07,0,k);
  [-1,1].forEach(z=>{cyl(.015,.42,0x6a7a8a,0,.21,z*.06,g);[0,1,2].forEach(i=>{const b=box(.34,.012,.016,0x6a7a8a,.04,.008,z*.06,g);b.rotation.y=(i-1)*.55})});cone(.05,.2,0x1a1a1e,-.3,.46,0,g).rotation.z=1.5;return{g,k}}
/* Libelle (Welt-Koordinaten): fliegt Schleifen über dem Wasser, vier Flügel schwirren */
function flLibelle(cx,cz,r,y,ph,col){const g=grp(cx,y,cz),b=cyl(.035,.62,col,-.1,0,0,g);b.rotation.z=Math.PI/2;sph(.07,col,.24,0,0,g);[-1,1].forEach(z=>sph(.035,0x2a2a2e,.28,.03,z*.05,g));const W=[];[-1,1].forEach(s=>[.1,-.04].forEach(x=>W.push(box(.1,.01,.46,0xe4f0f8,x,.03,s*.25,g))));g.scale.setScalar(1.4);
  bewegt(g,t=>{const a=t*.6+ph;g.position.set(cx+Math.cos(a)*r+Math.sin(t*2.3+ph)*.5,y+Math.sin(t*1.7+ph)*.35,cz+Math.sin(a*1.4)*r*.7);g.rotation.y=Math.atan2(-Math.cos(a*1.4)*1.4*r*.7,-Math.sin(a)*r);W.forEach((w,i)=>{w.rotation.x=Math.sin(t*30+i)*.45*(i%2?1:-1)})});return g}
/* Graufischer (Welt-Koordinaten): schwarz-weißer Eisvogel, rüttelt in der Luft über dem Wasser */
function flGraufischer(cx,cz,y,ph){const g=grp(cx,y,cz);sph(.16,0xf4f2ee,0,0,0,g,1.5,.8,.8);sph(.13,0x1a1a1e,-.02,.06,0,g,1.4,.6,.9);const k=grp(.24,.08,0,g);sph(.1,0x1a1a1e,0,0,0,k);[-1,1].forEach(q=>sph(.06,0xf4f2ee,.05,-.04,q*.06,k));cone(.025,.22,0x1a1a1e,.16,-.02,0,k).rotation.z=-Math.PI/2;cone(.06,.3,0x1a1a1e,-.3,0,0,g).rotation.z=Math.PI/2;
  const W=[-1,1].map(s=>box(.32,.02,.52,0x2a2a2e,0,.05,s*.3,g));g.scale.setScalar(1.7);
  bewegt(g,t=>{g.position.set(cx+Math.sin(t*.25+ph)*1.4,y+Math.sin(t*1.1+ph)*.3,cz+Math.cos(t*.2+ph)*.6);g.rotation.set(0,Math.sin(t*.25+ph)*.5,.4);W.forEach((w,i)=>{w.rotation.x=(i?1:-1)*Math.sin(t*28)*.7})});return g}
/* Grüne Meerkatze: graugrün, schwarzes Gesicht mit weißem Stirnband, langer Schwanz; sitzt, schaut nach +x */
const flAffe=automerge(function(par,o){o=o||{};const g=grp(0,0,0,par),F=0x8c8e72,B=0xe6e2d2,k=grp(0,0,0,g);
  sph(.28,F,-.02,.52,0,k,.95,1.25,.82).castShadow=true;sph(.18,B,.12,.48,0,k,.6,1.1,.8);
  [-1,1].forEach(z=>{sph(.16,F,.12,.2,z*.17,k,1.4,.7,.8);sph(.07,0x2a2a2a,.3,.06,z*.18,k,1.5,.5,.8);const a=grp(.1,.78,z*.24,k);cyl(.045,.5,F,.08,-.22,0,a).rotation.z=.35;sph(.05,0x2a2a2a,.16,-.46,0,a)});
  const kh=grp(.06,.98,0,k);sph(.18,F,0,0,0,kh);sph(.12,0x1c1c1e,.11,-.03,0,kh,.9,1,1.05);box(.05,.05,.3,0xf4f2ea,.12,.1,0,kh);[-1,1].forEach(z=>{sph(.025,0xc89a40,.21,.01,z*.05,kh);sph(.05,0x2a2a2a,-.02,.04,z*.17,kh,.5,1,.8);sph(.07,B,.05,-.06,z*.13,kh,.6,.9,.5)});
  const s=grp(-.26,.3,0,k),S=[];let p=s;for(let i=0;i<7;i++){const q=grp(i?-.18:0,0,0,p);const c=cyl(.042-i*.004,.2,i>5?0x2a2a2a:F,-.09,0,0,q);c.rotation.z=Math.PI/2;S.push(q);p=q}
  const ph=rnd()*6,hg=o.haengt?-.42:-.22;g.userData.anim=t=>{kh.rotation.y=Math.sin(t*.8+ph)*.6;S.forEach((q,i)=>{q.rotation.z=hg+Math.sin(t*1.2+ph-i*.4)*.12})};return g});
/* Anubispavian: olivbraun, lange Hundeschnauze, Schwanz geknickt; o.maenn mit Mähne, o.baby trägt ein schwarzes Junges auf dem Rücken */
const flPavian=automerge(function(par,o){o=o||{};const g=grp(0,0,0,par),F=o.maenn?0x7a6e4a:0x8a7c56,D=0x4a4236,k=grp(0,0,0,g);
  sph(.42,F,-.05,.66,0,k,1,1.1,.85).castShadow=true;sph(.3,dk(F,1.12),.2,.58,0,k,.6,1,.8);
  [-1,1].forEach(z=>{sph(.24,F,.16,.24,z*.26,k,1.5,.65,.75);sph(.1,D,.44,.06,z*.28,k,1.4,.5,.8)});
  const A=[-1,1].map(z=>{const a=grp(.14,.98,z*.34,k);cyl(.08,.64,F,.08,-.3,0,a).rotation.z=.25;sph(.08,D,.17,-.62,0,a,1.2,.6,1);return a});
  if(o.maenn)sph(.42,dk(F,1.1),.02,1.06,0,k,.9,.78,1.08);
  const kh=grp(.2,1.26,0,k);sph(.24,F,0,0,0,kh,1,1,.95);const sn=grp(.18,-.07,0,kh);sph(.16,0x3a3430,.15,0,0,sn,1.7,.75,.75);sph(.05,0x1a1614,.42,.02,0,sn,.6,1,1.6);box(.1,.05,.27,dk(F,.8),.17,.14,0,kh);
  [-1,1].forEach(z=>{sph(.04,0x3a2a1a,.17,.08,z*.1,kh);sph(.06,F,-.05,.12,z*.21,kh,.6,1,.6)});
  const s=grp(-.44,.44,0,k);const s1=cyl(.065,.5,F,-.1,.22,0,s);s1.rotation.z=.5;const s2=grp(-.22,.44,0,s);cyl(.055,.95,F,-.12,-.44,0,s2).rotation.z=-.25;
  if(o.baby){const b=grp(-.12,1.12,0,k);sph(.18,0x2a2420,0,.12,0,b,1.2,.8,.9);sph(.11,0x2a2420,.18,.28,0,b);sph(.06,0xd8a0a0,.27,.27,0,b,.8,1,1.1);[-1,1].forEach(z=>sph(.05,0x2a2420,.1,.02,z*.16,b,1.3,.6,.7))}
  const ph=rnd()*6;g.userData.anim=t=>{kh.rotation.y=Math.sin(t*.6+ph)*.5;kh.rotation.z=Math.sin(t*.9+ph)*.08;s2.rotation.z=Math.sin(t*1.1+ph)*.15;if(o.laust)A[0].rotation.z=.9+Math.sin(t*2.6+ph)*.35};return g});
/* Klippschliefer: rundlich, graubraun, kleine runde Ohren, kein Schwanz; sonnt sich */
const flSchliefer=automerge(function(par){const g=grp(0,0,0,par),F=0x8a7058,k=grp(0,0,0,g);sph(.42,F,0,.3,0,k,1.25,.75,.85).castShadow=true;sph(.3,0xb89a78,.08,.2,0,k,1,.6,.8);const kh=grp(.48,.42,0,k);sph(.22,F,0,0,0,kh,1.1,.95,.95);sph(.07,0x2a2420,.24,-.03,0,kh);
  [-1,1].forEach(z=>{sph(.035,0x1a1410,.16,.07,z*.12,kh);sph(.06,dk(F,.8),-.05,.17,z*.15,kh,.5,.9,.7)});[[.3,1],[.3,-1],[-.3,1],[-.3,-1]].forEach(p=>sph(.08,0x4a3a2a,p[0],.06,p[1]*.22,k,1.3,.6,1));
  const ph=rnd()*6;g.userData.anim=t=>{kh.rotation.y=Math.sin(t*.5+ph)*.4;kh.rotation.z=Math.sin(t*.8+ph)*.1};return g});
/* Holzboot aus Planken (Länge etwa 7,6), schaut nach +x; a Rumpffarbe, b Streifen */
function flBoot(par,a,b,leer){const g=grp(0,0,0,par),H=0x8a6a42;box(5.6,.14,1.3,dk(a,.7),0,.22,0,g);box(5.4,.04,1.28,0x6a4a2a,0,.32,0,g);
  [-1,1].forEach(s=>{const p=box(5.6,.62,.1,a,0,.55,s*.78,g,true);p.rotation.x=s*.18;box(5.6,.1,.14,b,0,.86,s*.84,g);
    [-1,1].forEach(e=>{const r=Math.atan2(s*.78,e*1.1),q=box(1.36,.62,.1,a,e*3.35,.58,s*.39,g,true);q.rotation.y=r;const w=box(1.36,.1,.14,b,e*3.35,.88,s*.42,g);w.rotation.y=r})});
  [-1,1].forEach(e=>{const d=box(.95,.14,.95,dk(a,.7),e*3.15,.24,0,g);d.rotation.y=.785;cyl(.07,.95,H,e*3.95,.62,0,g)});
  [-1.6,.4,2.1].forEach(x=>box(.3,.08,1.5,H,x,.62,0,g));if(!leer){const p=box(2.2,.04,.12,H,-.6,.36,.3,g);p.rotation.y=.15;box(.5,.05,.28,H,.5,.36,.32,g)}return g}
/* Steg aus Brettern entlang lokaler Punkte P (Breite w, Oberkante y), Pfosten im Wasser */
function flSteg(R,P,w,y){const g=R.g;for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz),th=Math.atan2(-dz,dx),q=grp((a[0]+b[0])/2,0,(a[1]+b[1])/2,g);q.rotation.y=th;
  box(L+.5,.1,w,0x6a4a2a,0,y-.08,0,q,true);const n=Math.max(2,Math.round(L/.5));for(let k=0;k<n;k++)box(.44,.05,w+.1,k%3?SVF.holz:0x8a5e34,-L/2+(k+.5)*L/n,y-.02,0,q);
  [-1,1].forEach(s=>{box(L+.3,.12,.14,0x5a3e22,0,y-.1,s*(w/2+.02),q);for(let k=0;k<=Math.round(L/2);k++)cyl(.1,y+.5,0x5a3e22,-L/2+k*L/Math.max(1,Math.round(L/2)),(y+.5)/2-.12,s*(w/2+.06),q)})}}
/* ==================== Flusspferd-Bucht ==================== */
function ortFlFlusspferde(){const R=rahmen('Flusspferd-Bucht'),g=R.g;
  R.sch(0,0,16,0xc4ae78,.04);
  const W=[[0,-3,10,6.4,0],[-5,-7.6,5.6,4,.4],[5.6,-8.2,5,3.8,-.3]];flWasser(R,W,0x6e5a40,1.3);
  /* Schlammbank rechts mit Trittspuren, Flusspferdpfad ins Gras (nachts gehen sie zum Grasen an Land) */
  R.sch(11.2,-.4,3.4,0x7a6048,.08);for(let i=0;i<12;i++){const a=i*1.9,q=1+(i%4)*.6;R.i('cyl',11.2+Math.cos(a)*q,.1,-.4+Math.sin(a)*q,.26,.04,.24,0x5a4634,a)}
  for(let i=0;i<5;i++){const x=12.4+i*.12,z=-4.2-i*.9;R.i('sph',x,.05,z,.75,.04,.55,0x9a8460,i*.3)}
  /* Mutter mit Jungem auf der Schlammbank, Madenhacker auf dem Rücken */
  {const m=flTier(g,svFlusspferd(g,{}),11.4,0,-1.2,Math.PI);flMadenhacker(m,.4,2.36,.25,0);flMadenhacker(m,-.9,2.3,-.2,Math.PI);flTierK(R,11.4,-1.2,Math.PI,6,2.4,.4);
    flTier(g,svFlusspferd(g,{}),12.3,0,2.3,Math.PI-.5,.45);R.k(12.3,2.3,1.2)}
  /* Flusspferde im Wasser: nur Rücken, Augen, Ohren und Nase schauen heraus; Kuhreiher auf den Rücken */
  [[-6.2,-2.2,.4,1],[6.6,-3.4,2.6,1],[-6,-8.2,-.8,0],[-3.8,-9.3,-.5,0,.5]].forEach((p,i)=>{const h=flTier(g,svFlusspferd(g,{schwimmt:1}),p[0],-.3,p[1],p[2],p[4]);if(p[3])flKuhreiher(h,.2,1.2,0,.2*i);R.k(p[0],p[1],p[4]?1.2:2.2);if(i<3)flWelle(g,p[0]+Math.cos(p[2])*2.6,p[1]-Math.sin(p[2])*2.6,2.6,i*.33)});
  /* ein Flusspferd gähnt mit riesigem Maul: zeigt seine langen Eckzähne */
  {const h=flTier(g,svFlusspferd(g,{gaehnt:1}),4.6,-.38,-8.6,-Math.PI/2+.35);R.k(4.6,-8.6,2.2);flWelle(g,4.4,-6.4,2.2,.6)}
  /* ein Flusspferd treibt langsam durch die Bucht */
  {const w=grp(0,-.3,0,g),h=svFlusspferd(w,{schwimmt:1});leben(h);bewegt(w,t=>{const a=t*.07,x=1+Math.cos(a)*2.6,z=-1.2+Math.sin(a)*1.6;w.position.set(x,-.3,z);w.rotation.y=Math.atan2(-Math.cos(a)*1.6,-Math.sin(a)*2.6)})}
  /* toter Baum mit Schreiseeadler, Nilgänse am Ufer */
  {const q=grp(-12.6,0,-3.6,g);cyl(.38,6.4,0x8a7e70,0,3.2,0,q,true);cyl(.5,.5,0x7a6e60,0,.25,0,q);deStab(q,[0,3.6,0],[1.6,5.4,.4],.16,0x8a7e70);deStab(q,[0,4.6,0],[-1.2,6.2,-.3],.14,0x8a7e70);deStab(q,[0,6.2,0],[.8,7.2,.2],.11,0x8a7e70);deStab(q,[1.6,5.4,.4],[2.4,5.6,.6],.08,0x8a7e70);
    flSeeadler(q,1.5,5.38,.38,0);R.k(-12.6,-3.6,.6)}
  flNilgans(g,-10.4,1.8,.5,0);flNilgans(g,-9.2,2.9,-.3,2);flNilgans(g,8.8,4.6,2.8,1);
  /* Gäste schauen vom Ufer: Seilgeländer, Rangerin erklärt, Kind zeigt */
  {for(let i=0;i<6;i++){const x=-9.4+i*1.25,z=4.8+Math.abs(x+6)*.12;cyl(.09,1.2,SVF.holzD,x,.6,z,g,true);if(i){const xa=-9.4+(i-1)*1.25,za=4.8+Math.abs(xa+6)*.12;deStab(g,[xa,1.05,za],[x,1.05,z],.035,0xd8c8a0);R.linie(xa,za,x,z,.12)}}
    svR(R,-5.2,6.4,Math.PI,2,{gast:1,fernglas:1});const k=svR(R,-6.8,7,Math.PI+.25,5,{gast:1,s:1});armSchwung(k,'ar',2.4,.25,1.6,0);const r=svR(R,-3.8,8.6,Math.PI-.5,1,{ranger:1});armSchwung(r,'ar',1.9,.3,1.2,1);
    const f=svR(R,-8.6,6.6,Math.PI-.2,8,{gast:1,ruck:SVB[3]});flKamera(f)}
  /* Bank am Ufer, ein Paar ruht sich aus; Fotograf mit Stativ */
  {const q=grp(5.6,0,7.8,g);q.rotation.y=Math.PI+.15;box(3,.12,.7,SVF.holz,0,.6,0,q,true);box(3,.5,.1,SVF.holz,0,1,-.36,q);[-1.2,1.2].forEach(x=>box(.2,.6,.6,SVF.holzD,x,.3,0,q));R.kasten(5.6,7.8,3.2,1,Math.PI+.15);
    svMensch(-.6,0,0,12,{gast:1,sitzt:1,y:.67},q);const b=svMensch(.6,0,0,7,{gast:1,sitzt:1,y:.67},q);b.ar.rotation.x=-1.4;
    const s=grp(8.4,0,5.4,g);[0,2.1,4.2].forEach(a=>deStab(s,[Math.cos(a)*.5,0,Math.sin(a)*.5],[0,1.7,0],.04,0x2a2a2e));box(.5,.34,.3,0x2a2a2e,0,1.9,0,s);const o=cyl(.13,.6,0x1a1a1e,0,1.92,-.4,s);o.rotation.x=Math.PI/2;s.rotation.y=Math.PI+.4;R.k(8.4,5.4,.6);
    const m=svR(R,9.4,6.4,Math.PI+.6,10,{gast:1,hut:0});m.ar.rotation.x=-1.6}
  /* Unterstand mit Strohdach über der Bank */
  {const q=grp(5.6,0,7.8,g);q.rotation.y=.15;const c=Math.cos(.15),s=Math.sin(.15);[[-2,-1.1],[2,-1.1],[-2,1.3],[2,1.3]].forEach(p=>{cyl(.12,3.5,SVF.holzD,p[0],1.75,p[1],q,true);R.k(5.6+p[0]*c+p[1]*s,7.8-p[0]*s+p[1]*c,.25)});const d=box(4.9,.36,3.3,SVF.stroh,0,3.6,.1,q,true);d.rotation.x=-.12;box(5,.1,3.4,dk(SVF.stroh,.8),0,3.38,.1,q).rotation.x=-.12;[-1.1,1.3].forEach(z=>box(4.4,.14,.14,SVF.holzD,0,3.4,z,q))}
  /* Baumstamm als Sitz: zwei Kinder malen die Flusspferde ab */
  {const q=grp(-9.8,0,10.6,g);q.rotation.y=.5;const l=cyl(.42,3.4,0x7a6048,0,.42,0,q,true);l.rotation.z=Math.PI/2;cyl(.36,.04,0xc8a878,1.71,.42,0,q).rotation.z=Math.PI/2;R.kasten(-9.8,10.6,3.5,1,.5);
    [-.7,.8].forEach((x,i)=>{const m=svMensch(x,.1,Math.PI,3+i*5,{s:1,sitzt:1,y:.92},q);const h=grp(0,-.7,.2,m.al);box(.5,.04,.36,0xf4f0e2,0,0,0,h);m.al.rotation.x=-1.1;armSchwung(m,'ar',1.1,.15,3,i)})}
  {const t=R.P(-12.6,7.6);svTermiten(t[0],t[1],.9);[[-7.4,13.2,0],[9.8,12.2,0],[-12.8,-9,1],[3.6,12.8,1],[-4,13.8,1]].forEach(p=>{const q=R.P(p[0],p[1]);if(p[2])svGras(q[0],q[1],1.6);else svBusch(q[0],q[1],.9)});
    for(let i=0;i<5;i++)R.i('cyl',12.8-i*.7,.07,4.6+i*1.4,.26,.04,.24,0x8a7050,i)}
  /* Kuhreiher fliegen über die Bucht */
  {const c=R.P(0,-4);flieger(c[0],c[1],7,6.5,0,.3,0xf6f4ee,0xf2c030);flieger(c[0],c[1],5,7.5,2.5,.36,0xf6f4ee,0xf2c030)}
  /* Ufer, Bäume und Rand */
  flUfer(R,W,26,(x,z)=>!(x>7.5&&z>-4&&z<3)&&!(z>3.4&&x>-10&&x<-2.5),true);
  [[12.8,7.2,0],[-13.2,3.6,1],[13.6,-7,2],[-9.4,-12,0]].forEach((p,i)=>{const q=R.P(p[0],p[1]);if(p[2]===0)svPalme(q[0],q[1],.95+i*.05);else if(p[2]===1)svAkazie(q[0],q[1],1);else svEuphorbie(q[0],q[1],.8)});
  flRand(R,44,14.6,16.2,(x,z)=>!flIn(W,x,z,1.6))}
/* ==================== Krokodile am Ufer ==================== */
function ortFlKrokodile(){const R=rahmen('Krokodile am Ufer'),g=R.g;
  R.sch(0,0,14,0xc8b07a,.04);flE(g,0xe6d2a0,0,.04,-2.4,11.6,.08,5.6,0);
  const W=[[0,-7.8,10,3.6,0],[-3,-9.8,4.4,2.2,.1],[4,-9.6,3.8,2,-.15]];flWasser(R,W,0x9a8458,.9);
  /* Sandbank mit Krokodilen in der Sonne: zwei halten das Maul offen, damit sie nicht zu warm werden */
  const K=[[-8.2,-1.2,-Math.PI/2-.3,1],[-1.6,-2.6,.12,0],[4.6,-.6,Math.PI-.25,1],[8.2,-3.6,2.4,0]];
  K.forEach((p,i)=>{flTier(g,svKrokodil(g,{offen:!!p[3]}),p[0],i===3?-.12:0,p[1],p[2]);flTierK(R,p[0],p[1],p[2],8,1.7,-.75)});
  /* ein Krokodil schwimmt: nur Augen, Nasenlöcher und Rückenschuppen schauen heraus */
  {const w=grp(0,0,0,g),c=svKrokodil(w,{});c.position.y=-.3;c.scale.setScalar(.85);leben(c);bewegt(w,t=>{const a=t*.09,x=-1.5+Math.cos(a)*5,z=-8.4+Math.sin(a)*1.6;w.position.set(x,0,z);w.rotation.y=Math.atan2(-Math.cos(a)*1.6,-Math.sin(a)*5)})}
  [[-3,-7.4],[3.8,-8.8]].forEach((p,i)=>flWelle(g,p[0],p[1],2.2,i*.5));
  /* Nest im Sand: Hügel mit Grube, darin Eier; die Mutter liegt daneben und bewacht es */
  {const q=grp(-10.4,0,1.8,g);sph(1.5,0xd8c08a,0,0,0,q,1,.42,1).castShadow=true;sph(.7,0xb89a68,.5,.42,.3,q,1,.25,.9);[[.4,.5,.1],[.7,.5,.4],[.3,.48,.6],[.8,.46,.05],[.55,.56,.35]].forEach(p=>sph(.16,0xf4f0e2,p[0],p[1],p[2],q,1,1.3,1));
    for(let i=0;i<8;i++){const a=i*.8;R.i('cyl',-10.4+Math.cos(a)*2.1,.1,1.8+Math.sin(a)*2.1,.12,.04,.2,0xb89a68,a)}R.k(-10.4,1.8,1.6)}
  /* Kiebitze picken im Sand, ein Graureiher am hinteren Ufer */
  [[.6,.8,2,0],[-5.2,.6,.8,1.5],[6.6,1.8,-2,3],[2.6,-.6,2.6,4.4]].forEach(p=>flKiebitz(g,p[0],p[1],p[2],p[3]).scale.setScalar(1.3));{const p=R.P(-10.2,-5.2);reiher(p[0],p[1],R.ry-.4)}
  /* Spuren der Krokodile im Sand: Schleifspur des Schwanzes, Fußabdrücke */
  for(let i=0;i<9;i++){R.i('box',-4.4+i*.18,.085,1.6-i*.4,.1,.01,.44,0xbaa272,.4);if(i%2){R.i('cyl',-5+i*.18,.088,1.9-i*.4,.09,.01,.12,0xb09870);R.i('cyl',-3.8+i*.18,.088,1.7-i*.4,.09,.01,.12,0xb09870)}}
  /* Abstand-Zaun für die Gäste, mit Pfosten und zwei Latten */
  {const FP=[[-9.8,-6.6],[-11.4,-4.6],[-12.3,-2],[-12.5,1.2],[-12.2,4.6]];for(let i=0;i<=14;i++){const x=-11.2+i*1.6;FP.push([x,4.4+x*x*.02])}[[12.2,4.6],[12.5,1.2],[12.3,-2],[11.4,-4.6],[9.8,-6.6]].forEach(p=>FP.push(p));
    FP.forEach((p,i)=>{cyl(.1,1.5,SVF.holzD,p[0],.75,p[1],g,true);if(i){const a=FP[i-1],L=Math.hypot(p[0]-a[0],p[1]-a[1]),th=Math.atan2(-(p[1]-a[1]),p[0]-a[0]);[.6,1.25].forEach(y=>{const b=box(L+.1,.12,.08,SVF.holz,(p[0]+a[0])/2,y,(p[1]+a[1])/2,g);b.rotation.y=th});R.linie(a[0],a[1],p[0],p[1],.14)}})}
  /* Gäste hinter dem Zaun, Rangerin erklärt, Kind zeigt auf das offene Maul */
  {svR(R,-5.4,6.4,Math.PI,3,{gast:1,fernglas:1});const k=svR(R,-7.2,7.4,Math.PI-.3,6,{gast:1,s:1});k.ar.rotation.x=-2.3;const r=svR(R,4,6.6,Math.PI+.4,0,{ranger:1,funk:1});armSchwung(r,'al',1.8,.3,1.3,0);
    const f=svR(R,5.2,6.1,Math.PI+.2,9,{gast:1,ruck:SVB[1]});flKamera(f);const k2=svR(R,3.6,8.6,Math.PI+.1,4,{gast:1,s:1});armSchwung(k2,'ar',2.6,.4,4,0)}
  /* Safari-Jeep mit Gästen hält am Zaun */
  {const j=svJeep(g,{leute:3,i:4,farbe:0x7a7a4e});j.position.set(7.9,0,8.7);j.rotation.y=-.9;j.scale.setScalar(.65);R.kasten(7.9,8.7,4.8,2.2,-.9)}
  /* Schattenbaum mit Bank, Termitenhügel */
  {const p=R.P(-11.8,8.0);svAkazie(p[0],p[1],1.05);const q=grp(-8.6,0,9.8,g);q.rotation.y=Math.PI-.3;box(3,.12,.7,SVF.holz,0,.6,0,q,true);box(3,.5,.1,SVF.holz,0,1,-.36,q);[-1.2,1.2].forEach(x=>box(.2,.6,.6,SVF.holzD,x,.3,0,q));R.kasten(-8.6,9.8,3.2,1,Math.PI-.3);svMensch(-.5,0,0,14,{gast:1,sitzt:1,y:.67,hut:0},q);const r=svMensch(.7,0,0,2,{gast:1,sitzt:1,y:.67},q);flHandy(r);const t=R.P(-4.6,11.6);svTermiten(t[0],t[1],.8)}
  /* Stativ mit Fernrohr am Zaun */
  {const s=grp(-9,0,6.2,g);[0,2.1,4.2].forEach(a=>deStab(s,[Math.cos(a)*.45,0,Math.sin(a)*.45],[0,1.6,0],.04,0x6a6a6e));const o=cyl(.14,1,0x2a4a6a,0,1.75,-.3,s);o.rotation.x=1.35;s.rotation.y=.2;R.k(-9,6.2,.6)}
  /* hinteres Ufer: Papyrus, Palmen, Akazie */
  flUfer(R,W,24,(x,z)=>z<-7.5||Math.abs(x)>9,true);
  [[-7.6,-11.4,0],[8.6,-10.4,0],[11.6,4.2,1],[-12.4,4.6,2]].forEach(p=>{const q=R.P(p[0],p[1]);if(p[2]===0)svPalme(q[0],q[1],.9);else if(p[2]===1)svAkazie(q[0],q[1],.95);else svBusch(q[0],q[1],1.1)});
  flRand(R,40,12.6,14.4,(x,z)=>!flIn(W,x,z,1.4)&&z>-3)}
/* ==================== Hängebrücke ==================== */
function ortFlBruecke(){const R=rahmen('Hängebrücke'),g=R.g;
  R.sch(0,0,14,0xc4ae78,.04);
  /* Bach quer durch den Ort, Ufer aus Felsen wie eine kleine Schlucht */
  const BL=spl([[-12.6,.4],[-9,-1.4],[-4.4,-.6],[0,-1],[4.4,-1.8],[9,-.8],[12.4,-2]],1),BW=BL.map(p=>R.P(p[0],p[1]));
  wegBand(BW,7.6,0x8a7a5e,.08);wegBand(BW,5.4,WASSER,.19);wegBand(BW,2,0x6a9cd0,.215);
  const zB=x=>{let b=BL[0];BL.forEach(p=>{if(Math.abs(p[0]-x)<Math.abs(b[0]-x))b=p});return b[1]};
  /* Felswände: hinten höher, vorn niedriger; an der Brücke eine Lücke */
  for(let i=0;i<BL.length;i+=2){const p=BL[i],a=BL[Math.max(0,i-1)],b=BL[Math.min(BL.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/l,nz=(b[0]-a[0])/l;if(Math.abs(p[0])<2.3)continue;
    [-1,1].forEach(s=>{const d=3.5+((i*3)%4)*.12,x=p[0]+nx*d*s,z=p[1]+nz*d*s,hi=s<0?1.7+((i*5)%4)*.3:.8+((i*7)%3)*.25;if(x*x+z*z>13.2*13.2)return;R.i('sphT',x,hi*.3,z,1.6,hi*.85,1.35,[0xa89880,0x9a8a74,0xb4a48c,0x8e806c][(i+s+4)%4],i);R.i('sphT',x+nx*s*1.1+(i%2-.5),hi*.2,z+nz*s*1.1,1.2,hi*.6,1.1,0x9a8c78,i+1);if(i%3===0)R.i('sphT',x-nx*s*.5,.1,z-nz*s*.5,.6,.3,.5,0x8e8678,i+2)})}
  {const L=(s,x0,x1)=>{let pa=null;for(let x=x0;x<=x1+.01;x+=1){const p=[x,zB(x)+s*3.5];if(pa)R.linie(pa[0],pa[1],p[0],p[1],.85);pa=p}};L(-1,-12.6,-2.4);L(-1,2.4,12.4);L(1,-12.8,-2.4);L(1,2.4,12.6)}
  /* Wasser fließt: helle Streifen ziehen bachab */
  {const F=grp(0,0,0,g),S=[];for(let i=0;i<14;i++)S.push(box(.5+(i%3)*.2,.02,.14,0xa8cceb,0,.235,0,F));bewegt(F,t=>{S.forEach((s,i)=>{const u=((t*2.4+i*BL.length/14)%(BL.length-2)),k=Math.floor(u),f=u-k,a=BL[k],b=BL[k+1],o=((i*7)%5-2)*.6;s.position.set(a[0]+(b[0]-a[0])*f,.235,a[1]+(b[1]-a[1])*f+o);s.rotation.y=Math.atan2(-(b[1]-a[1]),b[0]-a[0])})})}
  /* Hängebrücke: zwei Pfosten je Seite, Tragseile, Hängeseile, Bretter; sie schwingt sanft */
  const zA=3.8,zE=-5.8,zc=(zA+zE)/2,HL=(zA-zE)/2,f=z=>.5-.22*(1-Math.pow((z-zc)/HL,2)),fy=z=>z>zA?Math.max(0,.5*(1-(z-zA)/1.3)):z<zE?Math.max(0,.5*(1-(zE-z)/1.3)):f(z),cab=z=>3.9-(3.9-1.55)*(1-Math.pow((z-zc)/HL,2));
  const D=grp(0,0,0,g);
  {const n=Math.round((zA-zE)/.45);for(let i=0;i<n;i++){const z0=zE+i*(zA-zE)/n,z1=z0+(zA-zE)/n,y0=f(z0),y1=f(z1),a=-Math.atan2(y1-y0,z1-z0);const p=box(2.8,.08,.4,i%3?SVF.holz:0x8a5e34,0,(y0+y1)/2,(z0+z1)/2,D,true);p.rotation.x=a;const u=box(2.5,.06,(z1-z0)+.12,0x5a3e22,0,(y0+y1)/2-.08,(z0+z1)/2,D);u.rotation.x=a}
    [-1,1].forEach(s=>{const x=s*1.45;for(let z=zE;z<zA-.01;z+=.8){const z1=Math.min(zA,z+.8);deStab(D,[x,cab(z),z],[x,cab(z1),z1],.05,0x9a8a64);deStab(D,[x,f(z)+.62,z],[x,f(z1)+.62,z1],.03,0x9a8a64);deStab(D,[x,f(z)+.02,z],[x,f(z1)+.02,z1],.06,0x6a4a2a);deStab(D,[x,cab(z1),z1],[x,f(z1),z1],.022,0xb8a880);deStab(D,[x,f(z)+.62,z],[x,f(z1),z1],.015,0xb8a880)}})}
  vmVerschm(D);bewegt(D,t=>{D.rotation.z=Math.sin(t*.9)*.02;D.position.y=Math.sin(t*1.3)*.015});
  /* Rampen und Pfosten */
  [[zA,1],[zE,-1]].forEach(q=>{const z0=q[0],s=q[1],r=box(2.8,.1,1.42,SVF.holz,0,.25,z0+s*.65,g,true);r.rotation.x=s*Math.atan2(.5,1.3);box(3.2,.3,.3,0x5a3e22,0,.15,z0+s*1.3,g);
    [-1,1].forEach(k=>{const x=k*1.55;cyl(.2,4.3,SVF.holzD,x,2.15,z0,g,true);cyl(.24,.3,0x9a8a74,x,.15,z0,g);sph(.22,SVF.holzD,x,4.32,z0,g,1,.5,1);deStab(g,[x,3.9,z0],[k*3,0,z0+s*3],.05,0x9a8a64);const pf=cyl(.14,1,SVF.holzD,k*3,.35,z0+s*3,g,true);pf.rotation.x=-s*.35;R.i('sphT',k*3,.25,z0+s*3.3,.5,.35,.45,0x9a8c78);R.k(x,z0,.32);R.k(k*3,z0+s*3,.4);
      deStab(g,[x,3.2,z0],[0,4.05,z0],.07,SVF.holzD)});box(3.5,.26,.3,SVF.holzD,0,4.1,z0,g,true)});
  [-1,1].forEach(k=>R.linie(k*1.45,zA,k*1.45,zE,.12));
  /* Gäste gehen hinüber (hin und zurück), die Brücke trägt sie */
  [[.45,0,1,{gast:1,ruck:SVB[2]},.06],[-.45,1.1,4,{gast:1,s:1},.06],[.4,2.3,11,{gast:1,fernglas:0,ruck:SVB[6]},.05]].forEach(p=>{const w=grp(0,0,0,g),m=svMensch(0,0,0,p[2],p[3],w);const z0=7,z1=-9.2;bewegt(w,t=>{const u=(t*p[4]+p[1]*.31)%2,q=u<1?u:2-u,z=z0+(z1-z0)*q;w.position.set(u<1?p[0]:-p[0],fy(z),z);w.rotation.y=u<1?Math.PI:0;const sw=Math.sin(t*7+p[1])*.5;m.bl.rotation.x=sw;m.br.rotation.x=-sw;m.al.rotation.x=-sw*.5;m.ar.rotation.x=sw*.5})});
  /* Meerkatzen am Seil, auf dem Querbalken und am Feigenbaum */
  {const a=flAffe(D,{haengt:1});a.position.set(1.45,cab(1.2)-.18,1.2);a.rotation.y=Math.PI/2;leben(a);
    const w=grp(0,0,0,D),b=flAffe(w,{haengt:1});leben(b);bewegt(w,t=>{const z=-1.5+Math.sin(t*.25)*2.6;w.position.set(-1.45,cab(z)-.18,z);w.rotation.y=Math.cos(t*.25)>0?-Math.PI/2:Math.PI/2});
    const c=flAffe(g,{haengt:1});c.position.set(.8,4.23,zA);c.rotation.y=Math.PI/2+.4;leben(c)}
  /* jenseits: Sykomoren-Feige mit Meerkatzen, Bank, Ranger mit Funkgerät */
  {const q=grp(-6.8,0,-9.4,g);cyl(.75,4.2,0x8a8070,0,2.1,0,q,true);cyl(1.1,.6,0x7a7060,0,.3,0,q);[[2.4,4.6,.6],[-2,4.8,-.4],[.3,5,-2],[.2,5.4,1.8]].forEach(p=>deStab(q,[0,3.6,0],p,.3,0x8a8070));[[0,6.6,0,2.7],[2.3,6,.6,1.9],[-2.1,6.1,-.4,2],[.4,6.3,-1.9,1.8],[0,6.4,1.9,1.7]].forEach((p,i)=>{const c=sph(p[3],[0x3f6a2e,0x4a7a34,0x557f38][i%3],p[0],p[1],p[2],q,1,.62,1);c.castShadow=true});
    R.k(-6.8,-9.4,1.2);const m=flAffe(q,{});m.position.set(2.1,4.42,.5);m.rotation.y=.3;leben(m);const n=flAffe(g,{});n.position.set(-4.6,0,-7.8);n.rotation.y=-.8;leben(n);R.k(-4.6,-7.8,.5);
    const j=flAffe(g,{});j.position.set(-5,0,-6.8);j.rotation.y=2.2;j.scale.setScalar(.6);leben(j)}
  {const q=grp(5.6,0,-9.4,g);q.rotation.y=-.3;box(3,.12,.7,SVF.holz,0,.6,0,q,true);box(3,.5,.1,SVF.holz,0,1,-.36,q);[-1.2,1.2].forEach(x=>box(.2,.6,.6,SVF.holzD,x,.3,0,q));R.kasten(5.6,-9.4,3.2,1,-.3);svMensch(-.6,0,-.3+.3,13,{gast:1,sitzt:1,y:.67},q);const r=svMensch(.7,0,0,3,{gast:1,sitzt:1,y:.67,fernglas:1},q);
    const rr=svR(R,2.6,-8.4,-.4,6,{ranger:1,funk:1});rr.al.rotation.x=-2.2}
  /* diesseits: Führerin erklärt, Kind wartet */
  {const f=svR(R,-3.8,6.2,Math.PI-.6,0,{ranger:1});armSchwung(f,'ar',2.2,.3,1.1,0);const k=svR(R,3.8,7.4,Math.PI+.4,7,{gast:1,s:1});k.ar.rotation.x=-2.4;svR(R,4.8,8.6,Math.PI+.5,10,{gast:1})}
  [[-11.2,6,1],[10.6,7,0],[11,-8.6,2],[-11.6,-6.4,0]].forEach(p=>{const q=R.P(p[0],p[1]);if(p[2]===1)svAkazie(q[0],q[1],1);else if(p[2]===2)svEuphorbie(q[0],q[1],.8);else svBusch(q[0],q[1],1.1)});
  flRand(R,40,12.4,14.2,(x,z)=>Math.abs(z-zB(x))>4.6)}
/* ==================== Papyrus-Sumpf mit Schuhschnabel ==================== */
/* Schopf des Papyrus als eigene Instanz-Form: viele dünne Strahlen von der Halmspitze schräg nach oben und außen */
function flPapGeo(){if(SV_GEO.flPap)return;const C=new THREE.ConeGeometry(1,1,4),T=[];for(let i=0;i<20;i++){const az=i*2.39996,tl=.3+(i%5)*.2,rx=Math.sin(az)*tl,rz=Math.cos(az)*tl,d=new THREE.Vector3(0,1,0).applyEuler(new THREE.Euler(rx,0,rz)),L=.75+(i%3)*.15;T.push([C,svMat(d.x*L/2,d.y*L/2,d.z*L/2,rx,rz,.05,L,.05)])}SV_GEO.flPap=svGeoAus(T)}
/* Papyrusstaude (lokal): viele hohe Halme mit Schopf oben */
function flPapyrus(R,lx,lz,n,h,k){flPapGeo();for(let i=0;i<n;i++){const a=i*2.4+lx,q=(i%4)*.3,x=lx+Math.cos(a)*q,z=lz+Math.sin(a)*q,hh=h*(.75+((i*7)%5)*.07);R.i('cyl',x,hh/2,z,.055,hh,.055,i%2?0x6a9a3a:0x5a8a32);R.i('flPap',x,hh-.05,z,1.25,1.1,1.25,[0x8ab848,0x7aa83e,0x9ac452][i%3],a)}if(k)R.k(lx,lz,k)}
function ortFlSumpf(){const R=rahmen('Papyrus-Sumpf mit Schuhschnabel'),g=R.g;
  R.sch(0,0,14,0x9a9a5a,.04);
  const W=[[-3.5,-4,7.5,5.5,.2],[5.5,-6,5.5,4.5,-.3],[-8.5,2,3.6,3,0],[7,1.6,2.8,2.2,.4]];flWasser(R,W,0x5e5a3a,1.2);
  /* Steg aus Brettern bis zur Aussichtsplattform mitten im Sumpf */
  const SP=[[0,6.6],[0,2.4],[1.4,-1.6],[-.4,-5.6]];flSteg(R,SP,2.2,.32);
  {const q=grp(-.6,0,-7.6,g);box(4.6,.1,3.6,0x6a4a2a,0,.24,0,q,true);for(let i=0;i<10;i++)box(.42,.05,3.7,i%3?SVF.holz:0x8a5e34,-2.1+i*.46,.3,0,q);[[-2.2,-1.7],[2.2,-1.7],[-2.2,1.7],[2.2,1.7],[0,-1.7]].forEach(p=>cyl(.1,1.5,0x5a3e22,p[0],.6,p[1],q));
    [[0,-1.75,4.5,0],[-2.25,0,3.5,1],[2.25,-.6,2.3,1]].forEach(p=>{const b=p[3]?box(.1,.1,p[2],SVF.holzD,p[0],1.25,p[1],q):box(p[2],.1,.1,SVF.holzD,p[0],1.25,p[1],q)});
    const b=grp(1.2,0,-1.1,q);box(1.8,.1,.5,SVF.holz,0,.86,0,b);[-.7,.7].forEach(x=>box(.14,.56,.4,SVF.holzD,x,.58,0,b));
    const gp=R.P(-.6,-7.6);R.linie(-2.8,-9.35,1.6,-9.35,.1);R.linie(-2.85,-9.3,-2.85,-5.9,.1);R.linie(1.65,-9.3,1.65,-7.5,.1);R.kasten(.6,-8.7,1.9,.6,0);
    const m=svMensch(-2.1,-8.4,-1.35,2,{gast:1,fernglas:1,y:.32},g);R.k(-2.1,-8.4,.4);const n=svMensch(-2.15,-7,-1.2,5,{gast:1,s:1,y:.32},g);n.ar.rotation.x=-2.3;R.k(-2.15,-7,.35);
    const o=svMensch(.6,-8.7,0,9,{gast:1,sitzt:1,y:.98},g);const r=svMensch(1.1,-6.5,-1.9,1,{ranger:1,y:.32},g);armSchwung(r,'ar',1.6,.3,1.1,0);R.k(1.1,-6.5,.4)}
  /* Schuhschnabel steht still auf einem Teppich aus Schwimmpflanzen und lauert auf Fische */
  {const p=[-7,-6.6];flE(g,0x6a7a3a,p[0],.2,p[1],1.8,.06,1.3,.3);for(let i=0;i<7;i++){const a=i*.9;R.i('sph',p[0]+Math.cos(a)*1.1,.24,p[1]+Math.sin(a)*.8,.4,.06,.3,0x7a8a44,a)}const s=flTier(g,svSchuhschnabel(g,{}),p[0],.23,p[1],.22);s.userData.fahrt=1;R.k(p[0],p[1],1.4);flWelle(g,-5.2,-7.2,1.8,.2)}
  /* Papyrus in großen Stauden, im Wasser und am Ufer */
  [[-10.4,-5.2,11,7,1.3],[-9.6,-1.4,8,6.4,1.2],[-6,-10,10,7.4,1.3],[3.4,-11,9,6.8,1.2],[10,-8,10,7,1.3],[10.6,-3.4,8,6.2,1.2],[4.2,-2,7,6.6,1],[-4.2,1.6,7,5.8,1],[-11.2,5.6,8,6,1.2],[10.6,4.8,8,6.2,1.2],[-5.4,6.6,6,5.2,1],[5.2,6.6,6,5.4,1],[-1.6,-11.2,7,7,1]].forEach(p=>flPapyrus(R,p[0],p[1],p[2],p[3],p[4]));
  /* einzelne Papyrushalme am Steg wiegen sich im Wind */
  [[1.9,4.2],[-1.8,3.6],[2.6,.2],[-1.2,-2.4],[2.2,-3.6],[-2.4,1.2]].forEach((p,i)=>{const q=grp(p[0],0,p[1],g);R.k(p[0],p[1],.25);const h=5.4+i*.3;cyl(.06,h,0x6a9a3a,0,h/2,0,q);flPapGeo();mesh(SV_GEO.flPap,0x8ab848,0,h-.05,0,1.25,1.1,1.25,q);bewegt(q,t=>{q.rotation.z=Math.sin(t*.8+i)*.05;q.rotation.x=Math.sin(t*.6+i*2)*.04})});
  /* Seerosen mit Blüten (Blätter liegen flach auf dem Wasser) */
  {const nahSteg=(x,z)=>Math.abs(x-.5)<2.4&&z>-6.5&&z<3||Math.hypot(x+.6,z+7.6)<3.6;let n=0;for(let i=0;i<120&&n<46;i++){const x=-11+((i*37)%220)/10,z=-10.5+((i*53)%140)/10;if(!flIn(W,x,z,-.8)||nahSteg(x,z)||Math.hypot(x+7,z+6.6)<2.2)continue;n++;R.i('sph',x,.2,z,.55+(i%3)*.12,.012,.55+(i%3)*.12,[0x3f8a3e,0x4a9a44,0x357a36][i%3],i);if(i%3===0)R.i('blm',x+.15,.26,z,.2,.1,.2,[0x8aa8e8,0xf4f2ee,0xe8a0c0][i%3?1:(i%2)*2],i)}}
  /* Blatthühnchen läuft über die Seerosenblätter */
  {const b=flBlatthuhn(g);b.g.scale.setScalar(1.3);bewegt(b.g,t=>{const a=t*.12,x=6+Math.cos(a)*2.4,z=-6.4+Math.sin(a)*1.8;b.g.position.set(x,.2,z);b.g.rotation.y=Math.atan2(-Math.cos(a)*1.8,-Math.sin(a)*2.4);b.k.rotation.z=Math.sin(t*4)*.25})}
  /* Frösche auf Blättern und am Ufer, Libellen über dem Wasser */
  [[-4.6,-1.4,.21],[3.6,-6.6,.21],[-7.4,4.8,.04],[6,3.6,.04]].forEach(p=>{const q=R.P(p[0],p[1]);froschAuf(q[0],p[2],q[1],.45)});
  [[-3,-3,3.4,2.2,0,0xd83a2a],[5,-6,3,2.6,2,0x3a6ad8],[-7.6,1.6,2,1.8,4,0x4aa84a]].forEach(p=>{const q=R.P(p[0],p[1]);flLibelle(q[0],q[1],p[2],p[3],p[4],p[5])});
  /* Kinder am Ufer mit Lupe und Heft */
  {const k=svR(R,-4.2,9.4,Math.PI-.6,4,{gast:1,s:1});k.ar.rotation.x=-1.3;const l=grp(0,-.78,.12,k.ar);cyl(.18,.04,0x2a2a2e,0,0,0,l).rotation.x=Math.PI/2;cyl(.04,.3,0x8a5a32,0,-.2,0,l);
    const h=svR(R,4.4,9,Math.PI+.7,11,{gast:1,s:1,ruck:SVB[4]});flHandy(h)}
  flUfer(R,W,22,(x,z)=>!(Math.abs(x-.5)<2.6&&z>-6.5&&z<7));
  flRand(R,40,12.6,14.4,(x,z)=>!flIn(W,x,z,1.4))}
/* ==================== Kleiner Wasserfall ==================== */
function ortFlWasserfall(){const R=rahmen('Kleiner Wasserfall'),g=R.g;
  R.sch(0,0,13,0xb8a870,.04);
  const W=[[0,-3.4,5.6,3.4,0]];flWasser(R,W,0x7a6a54,1.2);
  /* Abfluss: Bach nach rechts hinaus */
  {const BL=spl([[4.6,-2.4],[7.6,-1.4],[10.2,-1.8],[12.4,-2.6]],1),BW=BL.map(p=>R.P(p[0],p[1]));wegBand(BW,3.6,0x7a6a54,.08);wegBand(BW,2.4,WASSER,.19);wegBand(BW,.9,0x6a9cd0,.215);
    for(let i=2;i<BL.length;i+=2){const p=BL[i];[-1,1].forEach(s=>{R.i('sphT',p[0],.16,p[1]+s*1.75,.42,.26,.36,0x8e8678,i);if(i%4===0)R.i('cyl',p[0]+.3,1,p[1]+s*1.9,.045,2,.045,0x7a8a40)})}
    let pa=null;BL.forEach((p,i)=>{if(i%3&&i<BL.length-1)return;if(pa)[-1,1].forEach(s=>R.linie(pa[0],pa[1]+s*1.6,p[0],p[1]+s*1.6,.3));pa=p})}
  /* Felsstufe: große Felsen, oben eine Felsplatte, über die das Wasser fällt */
  const F=[[0,3.1,-9.8,4.8,4.4,2.4,0xa89a86],[-3.4,2.2,-7.8,2.3,3.1,2,0x9a8c78],[3.4,2,-7.6,2.4,2.9,2.1,0xa49480],[-6.2,1.4,-6.4,2,2.4,1.8,0x9e9080],[6.4,1.2,-5.8,2.1,2.1,1.7,0xa89a86],[-8.8,.6,-4.2,1.8,1.4,1.6,0x968a76],[-1.6,5.2,-10.6,2.4,2.4,1.8,0x9a8c78],[2.2,5,-10.4,2.4,2.2,1.8,0xa49480],[-5.2,3.4,-9.4,2.2,2.6,1.8,0xa89a86],[5.6,3,-8.8,2,2.6,1.8,0x9e9080],[-8.4,1.6,-8,1.8,2.2,1.6,0x9a8c78],[8.6,1.2,-7.4,1.7,1.9,1.5,0xa49480]];
  F.forEach(p=>{const s=sph(1,p[6],p[0],p[1],p[2],g,p[3],p[4],p[5]);s.castShadow=true;s.rotation.y=p[0]*.3});
  [[-3.4,-7.8,2],[3.4,-7.6,2.1],[-6.2,-6.4,1.9],[6.4,-5.8,1.9],[-8.8,-4.2,1.7],[-5.2,-9.4,2],[5.6,-8.8,1.9]].forEach(p=>R.k(p[0],p[1],p[2]));R.kasten(0,-10,8,3.2,0);R.k(-8.4,-8,1.7);R.k(8.6,-7.4,1.6);
  {box(3.2,.5,2.6,0x968470,0,6.95,-8,g,true);sph(1,0x9a8c78,0,7.4,-9.3,g,2.2,1.1,1.1).castShadow=true;box(2.4,.06,2.7,WASSER,0,7.23,-8.05,g);box(1,.04,2.6,0x8ab8e0,0,7.27,-8.05,g);[-1.4,1.4].forEach(x=>sph(.6,0x9a8c78,x,7.4,-7.2,g,1,.6,1))}
  /* fallendes Wasser: Vorhang, helle Streifen ziehen nach unten, Gischt sprüht */
  {box(2.4,7,.14,0xa8d0ec,0,3.7,-6.62,g);box(.5,7,.16,0xd8ecf8,-.6,3.7,-6.6,g);box(.4,7,.16,0xd8ecf8,.55,3.7,-6.6,g);
    const S=[],Q=grp(0,0,0,g);for(let i=0;i<12;i++)S.push(box(.14,1,.06,0xf4faff,-1+((i*7)%12)/12*2,3,-6.5,Q));bewegt(Q,t=>{S.forEach((s,i)=>{const u=(t*.9+i/12)%1;s.position.y=6.8-u*6.4;s.scale.y=.6+u*.8})});Q.userData.fahrt=1;
    const G=grp(0,0,-6.1,g),P=[];for(let i=0;i<9;i++)P.push(sph(.36,i%2?0xf2f8fc:0xe0eef8,-1.8+i*.45,.4,(i%3-1)*.3,G));bewegt(G,t=>{P.forEach((p,i)=>{const k=.7+Math.sin(t*3+i*1.7)*.25;p.scale.set(k,k*.8,k);p.position.y=.35+Math.abs(Math.sin(t*2.2+i))*.35})});G.userData.fahrt=1;
    for(let i=0;i<5;i++)flWelle(g,-1.8+i*.9,-5.4+(i%2)*.5,2.2,i*.2)}
  /* Regenbogen in der Gischt */
  {const B=grp(0,1.45,-5,g),M=[];[0xe84a3a,0xf08a2a,0xf2d23a,0x5ab84a,0x3a7ad8,0x7a4ac8].forEach((c,i)=>{const m=new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:.42,depthWrite:false}),t=new THREE.Mesh(bwGeo('flBogen'+i,()=>new THREE.TorusGeometry(3.95-i*.16,.085,5,36,Math.PI)),m);B.add(t);M.push(m)});bewegt(B,t=>{const o=.3+Math.sin(t*.4)*.14;M.forEach(m=>{m.opacity=o})})}
  /* Pavianfamilie auf den Felsen: Männchen mit Mähne, Mutter mit Jungem auf dem Rücken, ein Junges laust die Mutter */
  {const P=[[-6.2,3.78,-6.4,.6,{maenn:1}],[-8.8,1.98,-4.2,.4,{baby:1}],[6.4,3.28,-5.8,2.6,{laust:1}],[8.2,0,-4.4,2.2,{}]];P.forEach((p,i)=>{const t=flTier(g,flPavian(g,p[4]),p[0],p[1],p[2],p[3],i===3?.6:(p[4].maenn?1.15:1))});R.k(8.2,-4.4,.6)}
  /* Klippschliefer sonnen sich oben auf den Felsen */
  [[-3.4,5.28,-7.8,.4],[-2.6,4.92,-7.2,1.2],[3.4,4.88,-7.6,2.5],[4,4.66,-7,2],[2.8,4.66,-8.2,3.4],[-5.2,5.98,-9.4,.8]].forEach(p=>flTier(g,flSchliefer(g),p[0],p[1],p[2],p[3]));
  /* Farne und Moos am feuchten Becken, Bäume oben und daneben */
  for(let i=0;i<18;i++){const a=Math.PI+i/17*Math.PI,p=flRandP(W[0],a,1.4+(i%3)*.5);if(p[1]>-.5)continue;const q=R.P(p[0],p[1]);farn(q[0],q[1],1+(i%3)*.25)}
  [[-7.6,-1.6],[7.2,-3.6],[-4.2,-6.4],[4.6,-6.2],[-9.6,-2],[9.4,-4.2]].forEach((p,i)=>{const q=R.P(p[0],p[1]);farn(q[0],q[1],1.3);moos(q[0]+.6,q[1]+.4,1.2)});
  [[-8.6,-9.2,0],[8.6,-8.8,1],[-11.4,1.4,2],[11,3.4,2],[-10.4,-6,3]].forEach(p=>{const q=R.P(p[0],p[1]);if(p[2]===0)svAkazie(q[0],q[1],.9);else if(p[2]===1)svPalme(q[0],q[1],1);else if(p[2]===2)svBusch(q[0],q[1],1.1);else svEuphorbie(q[0],q[1],.75)});
  /* Kinder zeigen auf den Regenbogen, Lehrerin erklärt, Gast fotografiert, Kind sitzt auf einem Stein */
  {const a=svR(R,-3.6,2.6,Math.PI-.3,3,{s:1});a.ar.rotation.x=-2.7;const b=svR(R,3.2,2.2,Math.PI+.35,8,{s:1});armSchwung(b,'al',2.6,.35,3.5,0);const l=svR(R,-6,4.2,Math.PI-.7,5,{rock:true});armSchwung(l,'ar',1.9,.3,1.2,1);
    const f=svR(R,5.4,4,Math.PI+.4,12,{gast:1});flKamera(f);R.i('sphT',-7.4,.3,-.4,.8,.55,.7,0x9a8c78);svMensch(-7.4,-.4,Math.PI-.9,6,{s:1,sitzt:1,y:.72},g);R.k(-7.4,-.4,.9)}
  /* Familie macht Picknick auf einer Decke, Büsche und Steine am Rand */
  {const q=grp(6.8,0,7.4,g);q.rotation.y=-.4;box(3,.04,2.2,0xd8402e,0,.06,0,q);for(let i=0;i<4;i++)box(3,.045,.22,0xf4f0e6,0,.065,-.8+i*.55,q);cyl(.3,.4,0xc8a060,.9,.28,-.3,q,true);sph(.16,0xf2b830,.9,.52,-.3,q);sph(.12,0xd8402e,1.1,.12,.4,q);sph(.12,0x6ab04a,.7,.12,.6,q);
    const a=svMensch(-.6,.3,Math.PI,4,{sitzt:1,y:.2},q);a.bl.rotation.x=-1.4;a.br.rotation.x=-1.4;const b=svMensch(.5,-.6,Math.PI-.6,9,{sitzt:1,y:.2,s:1},q);armSchwung(b,'ar',1.4,.3,2,0);R.kasten(6.8,7.4,3,2.2,-.4)}
  [[-8.4,6.6,0],[-10.4,3.6,1],[-6.2,9.4,1],[9.6,3.4,0],[10.6,-.4,1],[-11.2,-1.4,0]].forEach(p=>{const q=R.P(p[0],p[1]);if(p[1]%2===0||p[2])svBusch(q[0],q[1],.9+p[2]*.2);else svFels(q[0],q[1],1.1)});
  for(let i=0;i<10;i++){const a=i*.63+.2,x=Math.cos(a)*(8+(i%3)),z=4+Math.sin(a)*3;if(Math.abs(x)<3.4)continue;R.i('blm',x,.3,z,.18,.12,.18,[0xf2c030,0xe8603a,0xf4f0e6][i%3]);R.i('cyl',x,.15,z,.02,.3,.02,0x4a8a3a)}
  flUfer(R,W,20,(x,z)=>z>-5&&!(z>.5&&Math.abs(x)<3));
  flRand(R,38,11.4,13,(x,z)=>z>-6&&!(x>4&&z<0&&z>-4.4))}
/* ==================== Fischerboote am Steg ==================== */
function ortFlFischer(){const R=rahmen('Fischerboote am Steg'),g=R.g;
  R.sch(0,0,13,0xc8b488,.04);flE(g,0xe2d0a0,-6,.04,3.2,5.4,.08,2.6,.2);flE(g,0xe2d0a0,7,.04,3.6,4.8,.08,2.6,-.2);
  const W=[[0,-4.4,10.4,6.4,0]];flWasser(R,W,0x8a7a58,1.2);
  /* Holzsteg mit Querstück am Ende */
  flSteg(R,[[0,4],[0,-6.2]],2.4,.34);{const q=grp(0,0,-7,g);box(6.4,.1,1.8,0x6a4a2a,0,.26,0,q,true);for(let i=0;i<14;i++)box(.42,.05,1.9,i%3?SVF.holz:0x8a5e34,-3+i*.46,.32,0,q);[-3,-1,1,3].forEach(x=>[-.9,.9].forEach(z=>cyl(.1,.8,0x5a3e22,x,.28,z,q)));[[-2.6,.5],[2.6,-.5]].forEach(p=>{cyl(.12,.5,0x5a3e22,p[0],.55,p[1],q);deStab(q,[p[0],.7,p[1]],[p[0]*.9-(p[0]>0?.5:-.5),.3,p[1]+(p[1]>0?1.6:-1.4)],.025,0xd8c8a0)})}
  /* festgemachte bunte Boote, Fischkörbe auf dem Steg */
  [[-2.3,-2,0x2f7ab8,0xf0c030],[-4.5,-2.6,0xd8402e,0xf4f0e6],[2.3,-2.8,0x3f8a4a,0xf0c030]].forEach((p,i)=>{const b=flBoot(g,p[2],p[3]);b.position.set(p[0],0,p[1]);b.rotation.y=Math.PI/2+(i-1)*.06;R.kasten(p[0],p[1],1.7,7.8,(i-1)*.06);bewegt(b,t=>{b.position.y=Math.sin(t*1.2+i)*.04;b.rotation.z=Math.sin(t*.9+i)*.02})});
  {[[2.4,3.4,0],[-1.6,-7.5,.34],[3.4,5,0]].forEach((p,i)=>{const q=grp(p[0],p[2],p[1],g);R.k(p[0],p[1],.4);cyl(.36,.5,0xc8a060,0,.25,0,q,true);cyl(.38,.06,0xa8804a,0,.5,0,q);for(let k=0;k<4;k++){const f=sph(.3,0xb8c4c8,(k%2-.5)*.24,.52,(k>>1)*.2-.1,q,1,.3,.35);f.rotation.y=k*.7}});}
  /* Kinder winken vom Steg aus dem Boot zu, das gerade hinausfährt */
  {const a=svMensch(-2.2,-7.1,Math.PI/2+.8,4,{s:1,y:.34},g);armSchwung(a,'ar',2.8,.45,5,0);R.k(-2.2,-7.1,.4);const b=svMensch(2.4,-6.9,Math.PI/2+.4,7,{s:1,y:.34},g);armSchwung(b,'al',2.7,.4,4.4,1);armSchwung(b,'ar',2.7,.4,4.4,2);R.k(2.4,-6.9,.4)}
  /* ein Boot fährt: Fischer paddelt, Fischerin hält das Netz bereit */
  {const M=grp(0,0,0,g),b=flBoot(M,0xe8822a,0x2f6fb0,1);b.scale.setScalar(.7);const p=svMensch(-.9,0,Math.PI/2,1,{sitzt:1,y:.44,s:1.2},M);const pd=grp(0,-.8,.1,p.ar);cyl(.04,2.4,0x8a5a32,0,-.4,0,pd);box(.36,.6,.05,0x8a5a32,0,-1.55,0,pd);armSchwung(p,'ar',.9,.7,1.8,0);p.al.rotation.x=-1;
    const n=svMensch(1.1,0,-Math.PI/2,6,{sitzt:1,y:.44,s:1.2},M);const nz=grp(0,-.8,.2,n.ar);sph(.5,0x3a6a5a,0,0,.1,nz,1,.5,.8);[0,1,2].forEach(i=>sph(.08,0xe8822a,-.3+i*.3,.18,.1,nz));n.ar.rotation.x=-1.2;n.al.rotation.x=-1.1;
    bewegt(M,t=>{const a=t*.09,x=6.6+Math.cos(a)*1.6,z=-4.6+Math.sin(a)*2.2;M.position.set(x,Math.sin(t*1.4)*.04,z);M.rotation.y=Math.atan2(-Math.cos(a)*2.2,-Math.sin(a)*1.6)})}
  flWelle(g,6.6,-1.6,2.6,0);flWelle(g,6.6,-7.6,2.6,.5);flWelle(g,-5,-6.4,2,.3);
  /* Netze trocknen am Gestell, zwei flicken das Netz */
  {const q=grp(-8,0,5.4,g);q.rotation.y=-.2;[-2.3,0,2.3].forEach(x=>cyl(.1,2.8,SVF.holzD,x,1.4,0,q,true));box(4.9,.12,.12,SVF.holzD,0,2.7,0,q);R.kasten(-8,5.4,5,.5,-.2);
    const N=(lx,ly)=>{const c=Math.cos(-.2),s=Math.sin(-.2);return[-8+lx*c,5.4-lx*s]};for(let i=0;i<16;i++){const p=N(-2.25+i*.3);R.i('box',p[0],1.6,p[1],.025,2.1,.025,0x2f5a4a,-.2)}for(let k=0;k<7;k++){const p=N(0);R.i('box',p[0],.6+k*.33,p[1],4.5,.025,.025,0x2f5a4a,-.2)}for(let i=0;i<8;i++){const p=N(-2.1+i*.6);R.i('sph',p[0],2.6,p[1],.1,.1,.1,0xe8822a)}
    const a=svR(R,-9.4,7.2,Math.PI-.2,2,{});armSchwung(a,'ar',1.5,.25,2.2,0);a.al.rotation.x=-1.3;const b=svR(R,-6.6,7,Math.PI-.3,9,{rock:true});armSchwung(b,'al',1.4,.3,2.6,1);b.ar.rotation.x=-1.4}
  /* Netzhaufen mit Schwimmern, Fischer sitzt auf einem umgedrehten Kanu und knüpft */
  {sph(1,0x3a6a5a,-10.2,.25,1.4,g,1.1,.4,.9);for(let i=0;i<6;i++)R.i('sph',-10.2+Math.cos(i)*.8,.5,1.4+Math.sin(i)*.6,.12,.12,.12,0xe8822a);R.k(-10.2,1.4,1.1);
    const b=flBoot(g,0x8a6a42,0x6a4a2a,1);b.position.set(8.2,0,2.8);b.rotation.y=-.3;R.kasten(8.2,2.8,7.8,1.9,-.3);const m=svMensch(8.9,4.2,Math.PI+.2,11,{sitzt:1,y:.62},g);armSchwung(m,'ar',1.3,.3,2,0);R.k(8.9,4.2,.6)}
  /* Waschplatz: flache Steine am Wasser, Wannen, eine Frau wäscht, Wäsche trocknet an der Leine */
  {[[-4.4,2],[-5.6,1.6],[-3.4,1.4]].forEach((p,i)=>R.i('sphT',p[0],.1,p[1],.9,.16,.7,0xa89c8c,i));[[-6.6,2.6,0x3a7ac0],[-3,2.8,0xe05a8a]].forEach(p=>{cyl(.55,.4,p[2],p[0],.2,p[1],g,true);cyl(.5,.02,0xd8ecf8,p[0],.38,p[1],g);R.k(p[0],p[1],.6)});
    const w=svMensch(-4.6,3.2,Math.PI-.1,5,{rock:true,s:1.3},g);w.g.position.y=-.5;w.bl.rotation.x=-1.4;w.br.rotation.x=-1.4;armSchwung(w,'ar',1.1,.4,2.6,0);armSchwung(w,'al',1.1,.4,2.6,2);R.k(-4.6,3.2,.6);
    const L=grp(-9.4,0,9,g);L.rotation.y=-.5;[-2.2,2.2].forEach(x=>cyl(.08,2.6,SVF.holzD,x,1.3,0,L,true));deStab(L,[-2.2,2.5,0],[2.2,2.5,0],.02,0xe8e4d8);const K=grp(0,2.5,0,L);for(let i=0;i<5;i++){const c=box(.7,.9+(i%2)*.3,.03,SVB[(i*3)%8],-1.6+i*.8,-.5-(i%2)*.15,0,K)}bewegt(K,t=>{K.rotation.x=Math.sin(t*1.1)*.12});[-2.2,2.2].forEach(x=>{const c=Math.cos(-.5),s=Math.sin(-.5);R.k(-9.4+x*c,9-x*s,.2)})}
  /* Fischstand unter einem Blechdach: Händlerin, Kundin mit Handy, Waage, Kühlbox; ein Marabu hofft auf Reste */
  {const q=grp(8.2,0,7.4,g);[[-1.6,-1.2],[1.6,-1.2],[-1.6,1.2],[1.6,1.2]].forEach(p=>cyl(.1,3.1,SVF.holzD,p[0],1.55,p[1],q,true));const d=box(4,.08,3.2,SVF.blech,0,3.15,0,q,true);d.rotation.x=.08;for(let i=0;i<7;i++)box(.06,.1,3.2,0x8a9294,-1.8+i*.6,3.2,0,q).rotation.x=.08;
    box(1.2,.1,2.6,SVF.holz,-.5,1.05,0,q,true);[[-1,-1.1],[0,-1.1],[-1,1.1],[0,1.1]].forEach(p=>box(.1,1,.1,SVF.holzD,p[0],.5,p[1],q));for(let i=0;i<9;i++){const f=sph(.32,[0xb8c4c8,0xa8b4b8,0xc4ccc8][i%3],-.8+(i%3)*.3,1.16,-1+Math.floor(i/3)*.8,q,1,.25,.38);f.rotation.y=.4*(i%2)}
    box(.8,.6,.6,0x3a7ac0,1.1,.3,-.8,q,true);box(.84,.12,.64,0xf4f0e6,1.1,.66,-.8,q);cyl(.02,.8,0x8a8a8a,-.5,2.6,.9,q);cyl(.25,.05,0xd8d8d0,-.5,2.15,.9,q);R.kasten(8.2,7.4,3.4,2.8,0);
    const h=svMensch(.6,.4,-Math.PI/2,10,{rock:true},q);armSchwung(h,'ar',1.3,.25,1.6,0);const k=svR(R,6,7.8,Math.PI/2,13,{rock:true});flHandy(k);
    const m=flTier(g,svMarabu(g,{}),10.6,0,3.6,2.4);R.k(10.6,3.6,.6)}
  /* Graufischer rüttelt über dem Wasser, Nilgänse am Ufer */
  {const p=R.P(-4.6,-8.4);flGraufischer(p[0],p[1],4.4,0)}flNilgans(g,-9.6,-.6,.6,1);flNilgans(g,10.4,-.8,2.6,3);
  flUfer(R,W,26,(x,z)=>!(Math.abs(x)<1.8&&z>-1)&&!(x<-2.4&&x>-7.5&&z>-1)&&!(x>5&&x<11&&z>0));
  [[-11.4,-4.2,0],[11.6,-3.6,0],[-12,3.6,1],[10.6,-8,2],[-9.6,-9.6,1]].forEach(p=>{const q=R.P(p[0],p[1]);if(p[2]===0)svPalme(q[0],q[1],1);else if(p[2]===1)svMango(q[0],q[1],.8);else svEuphorbie(q[0],q[1],.75)});
  flRand(R,38,11.8,13.4,(x,z)=>!flIn(W,x,z,1.4))}
function etappeFL(){[ortFlFlusspferde,ortFlKrokodile,ortFlBruecke,ortFlSumpf,ortFlWasserfall,ortFlFischer].forEach(f=>{try{f()}catch(e){console.error('Fehler in '+f.name+':',e)}})}
/* ---------- Teil fo.js ---------- */
/* ==================== Gebiet Forschung und Schutz (6 Orte, Kürzel fs) ==================== */
/* Lokale Koordinaten je Ort: +z zeigt zum Stichweg (Eingang). Der Streifen |x|<2.5 vom Eingang bis etwa zur Mitte bleibt frei. Tiere schauen nach +x. */
/* Punkt (a,b) im Rahmen eines Teils bei (tx,tz) mit Drehung th in lokale Ortskoordinaten */
function fsLok(tx,tz,th,a,b){return[tx+a*Math.cos(th)+b*Math.sin(th),tz-a*Math.sin(th)+b*Math.cos(th)]}
/* Kopf-Gruppe eines Tiers aus svVier (nach dem Verschmelzen): erste bewegte Gruppe, deren Eltern auch bewegt sind */
function fsKopf(t){let r=null;t.traverse(o=>{if(!r&&o!==t&&o.isGroup&&o.userData.frei&&o.parent&&o.parent.userData.frei)r=o});return r}
/* Kamera in der Hand (an der Gruppe des Arms), beide Arme nach vorn oben */
function fsKamera(m,col){const k=grp(0,-.8,0,m.ar);box(.42,.3,.3,col||0x2a2a2e,0,0,0,k);cyl(.12,.3,0x1a1a1e,0,-.22,0,k);sph(.05,0xe8e8e8,.14,.12,.12,k);m.ar.rotation.x=-2.0;m.al.rotation.x=-1.9;return k}
/* Rand eines Orts (wie anRand, eigener Name) */
function fsRand(R,n,r0,r1,ohne){for(let i=0;i<n;i++){const a=i/n*6.283+i*.29,q=r0+(r1-r0)*((i*7)%10)/10,x=Math.cos(a)*q,z=Math.sin(a)*q;if(Math.abs(x)<3.6&&z>0)continue;if(ohne&&ohne(x,z))continue;const p=R.P(x,z);if(imSee(p[0],p[1],.6))continue;
  if(i%5===0)svBusch(p[0],p[1],.7+(i%3)*.15);else if(i%5===1){svGras(p[0],p[1],1.5);svGras(p[0]+.6,p[1]-.3,1.1)}else if(i%5===2)R.i('sphT',x,.22,z,.5,.36,.44,[0xb4a088,0xa8947c,0xbca890][i%3],i);else if(i%5===3){svGras(p[0],p[1],1.8);svGras(p[0]-.5,p[1]+.4,1.3)}else{blumeI(p[0],p[1],[1,2,3][i%3]);svGras(p[0]+.5,p[1],1.2)}}}

/* ---------- Forschungscamp mit Zelten: Safarizelte mit Moskitonetz, Labortisch mit Mikroskop, Laptop am Solarpanel, Antenne mit Wetterstation, Pflanzen bestimmen, Kamerafallen, Karte mit Bewegungslinien ---------- */
/* Safarizelt (lokal) mit Holzboden, Moskitonetz in Tür und Fenstern, Vordach, Spannseilen; Tür zeigt nach +z der Gruppe */
function fsZelt(R,lx,lz,rot,col){const q=grp(lx,0,lz,R.g),W=3.6,D=4.4,H=1.9,N=0xd4d8cc;q.rotation.y=rot;
  box(W+.6,.16,D+.6,SVF.holz,0,.08,.1,q,true);for(let i=0;i<6;i++)box(.04,.02,D+.6,SVF.holzD,-W/2+i*W/5,.17,.1,q);
  box(W,H,D,col,0,.16+H/2,0,q,true);box(W+.04,.12,D+.04,dk(col,.8),0,.24,0,q);
  const s=grp(0,0,0,q);s.rotation.y=Math.PI/2;deDach(s,0,.16+H,0,D,W+.1,1.3,dk(col,.82),col);
  /* Tür mit Moskitonetz, aufgerollte Klappe */
  box(1.5,1.7,.04,0x2e3028,0,1.05,D/2+.02,q);[-.45,0,.45].forEach(x=>box(.03,1.7,.03,N,x,1.05,D/2+.05,q));[.45,.85,1.25,1.65].forEach(y=>box(1.5,.03,.03,N,0,y,D/2+.05,q));const rl=cyl(.13,1.7,dk(col,.9),0,2,D/2+.12,q);rl.rotation.z=Math.PI/2;
  /* Fenster mit Netz an beiden Seiten */
  [-1,1].forEach(sd=>{box(.04,.7,1.5,0x2e3028,sd*(W/2+.02),1.35,-.3,q);box(.05,.03,1.5,N,sd*(W/2+.04),1.35,-.3,q);box(.05,.7,.03,N,sd*(W/2+.04),1.35,-.3,q);const f=cyl(.1,1.5,dk(col,.9),sd*(W/2+.08),1.78,-.3,q);f.rotation.x=Math.PI/2});
  box(1.2,.6,.04,0x2e3028,0,1.5,-D/2-.02,q);box(1.2,.03,.05,N,0,1.5,-D/2-.04,q);box(.03,.6,.05,N,0,1.5,-D/2-.04,q);
  /* Vordach mit zwei Stangen */
  const v=box(W+.5,.06,1.8,dk(col,.82),0,2.2,D/2+.85,q,true);v.rotation.x=.12;[-1,1].forEach(sd=>cyl(.05,2.05,SVF.holzD,sd*(W/2+.1),1.03,D/2+1.65,q));
  /* Spannseile mit Heringen */
  [-1,1].forEach(sd=>[-1.3,1.3].forEach(z=>{deStab(q,[sd*W/2,.16+H,z],[sd*(W/2+1.1),.05,z],.02,0xe8e0c8);box(.08,.14,.08,0x6a6a6e,sd*(W/2+1.1),.07,z,q)}));
  const p=fsLok(lx,lz,rot,0,.55);R.kasten(p[0],p[1],W+2.4,D+2.3,rot);return q}
/* Kamerafalle (Kasten mit Linse, Blitz und Gurt) an Gruppe par; schaut nach +z */
function fsKamerafalle(par,x,y,z,rot){const k=grp(x,y,z,par);k.rotation.y=rot||0;box(.36,.52,.24,0x5a5e3a,0,0,0,k);box(.24,.12,.04,0x1a1a1e,0,.13,.13,k);const l=cyl(.07,.06,0x101014,0,-.06,.13,k);l.rotation.x=Math.PI/2;box(.06,.06,.04,0xd84030,.12,-.18,.13,k);box(.4,.06,.3,0x3a3a2a,0,0,0,k);return k}
function ortFsCamp(){const R=rahmen('Forschungscamp mit Zelten'),g=R.g;
  R.sch(0,0,14.6,0xcdb084,.04);R.sch(0,-1.5,8.4,0xc2a072,.08);for(let i=0;i<40;i++){const a=i*2.4,q=2+(i*37%60)/10;const x=Math.cos(a)*q,z=-1.5+Math.sin(a)*q;if(Math.abs(x)<2.6&&z>2)continue;R.i('sphT',x,.08,z,.16,.05,.13,[0xa8947c,0x9e8a72,0xb4a088][i%3],a)}
  /* drei Safarizelte, Türen zum Platz */
  [[-10,-4.5,0x8a8a62],[0,-11,0x9a9468],[9,-6.5,0x7e845a]].forEach(t=>fsZelt(R,t[0],t[1],Math.atan2(-t[0],-t[1]),t[2]));
  /* Stiefel und Klappstuhl vor dem linken Zelt */
  {const p=fsLok(-10,-4.5,Math.atan2(10,4.5),-1.3,3.3),q=grp(p[0],0,p[1],g);q.rotation.y=Math.atan2(10,4.5);[-.15,.15].forEach(x=>{box(.18,.4,.22,0x4a3a2a,x,.2,0,q);box(.18,.1,.4,0x4a3a2a,x,.05,.1,q)});const c=grp(1.3,0,.2,q);box(.7,.06,.6,0x3a5a3a,0,.55,0,c);box(.7,.6,.06,0x3a5a3a,0,.9,-.3,c);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(s=>deStab(c,[s[0]*.32,0,s[1]*.28],[-s[0]*.32,.55,s[1]*.28],.025,0x8a8a8a));R.k(p[0],p[1],.9)}
  /* Labortisch unter einem offenen Sonnendach: Mikroskop, Proben, Röhrchen, Petrischalen */
  {const th=.25,q=grp(-8,0,2.3,g);q.rotation.y=th;[[-2.2,-1.5],[2.2,-1.5],[-2.2,1.5],[2.2,1.5]].forEach(p=>{cyl(.07,3.4,SVF.holzD,p[0],1.7,p[1],q,true);const w=fsLok(-8,2.3,th,p[0],p[1]);R.k(w[0],w[1],.2)});
    box(4.8,.06,3.4,0x6a7a4a,0,3.45,0,q,true);[-1,1].forEach(s=>{box(4.8,.3,.04,0x5a6a3e,0,3.3,s*1.7,q);for(let i=0;i<8;i++)box(.3,.14,.04,0x5a6a3e,-2.1+i*.6,3.08,s*1.7,q)});
    const t=tischL(q,0,-.3,3.2,1.2,0xe8e8e0,0);box(3.1,.02,1.1,0xd8dcd4,0,1.02,-.3,q);
    /* Mikroskop */
    {const m=grp(-.6,1.03,-.35,q);box(.5,.08,.42,0xf2f2ee,0,.04,0,m);box(.12,.62,.14,0xf2f2ee,0,.38,-.15,m).rotation.x=.15;box(.34,.04,.3,0x2a2a2e,0,.34,.02,m);const tb=cyl(.07,.5,0x2a2a2e,0,.66,.02,m);tb.rotation.x=-.35;cyl(.05,.18,0x1a1a1e,0,.95,-.1,m).rotation.x=-.35;cyl(.08,.08,0xc8c8c8,.12,.3,-.15,m).rotation.z=Math.PI/2}
    /* Ständer mit Probenröhrchen (bräunliche Proben, verschlossen), Petrischalen, Lupe, Bestimmungsbuch, zwei Kamerafallen zum Auslesen */
    {const s=grp(.5,1.03,-.45,q);box(.8,.08,.26,0x3a6a9a,0,.2,0,s);for(let i=0;i<7;i++){cyl(.035,.34,0xe8eef0,-.33+i*.11,.17,0,s);cyl(.04,.05,[0xd8402e,0xf0b82a,0x2f8fd0][i%3],-.33+i*.11,.36,0,s);cyl(.03,.1,[0x8a6a48,0x6a8a4a,0x9a7a5a][i%3],-.33+i*.11,.06,0,s)}}
    [[1.2,-.1],[1.5,-.45],[1.25,-.75]].forEach((p,i)=>{cyl(.17,.03,0xdfe8ea,p[0],1.045,p[1],q);sph(.06,[0x6a8a4a,0x8a6a48,0x7a9a52][i],p[0],1.07,p[1],q,1,.3,1)});
    box(.5,.04,.36,0x2f6f4a,-1.3,1.05,-.1,q);box(.48,.01,.34,0xf4f0e6,-1.3,1.075,-.1,q);
    fsKamerafalle(q,-1.25,1.27,-.6,.4).rotation.x=-Math.PI/2+.2;fsKamerafalle(q,.0,1.27,.05,-.3).rotation.x=-Math.PI/2;
    hocker(q,-.6,.85,.67);const m=svMensch(-.6,.85,Math.PI,1,{s:1.3,j:0xf4f0e6,h:0x2a3a5a},q);m.g.position.y=.67-.73*1.3;m.bl.rotation.x=-1.5;m.br.rotation.x=-1.5;m.ar.rotation.x=-1.25;m.al.rotation.x=-1.15;m.kopf.rotation.x=.35;armSchwung(m,'ar',1.25,.06,2.2,0);
    const p=fsLok(-8,2.3,th,0,-.3);R.kasten(p[0],p[1],3.4,1.4,th);const ph=fsLok(-8,2.3,th,-.6,.85);R.k(ph[0],ph[1],.5)}
  /* Laptop am Solarpanel unter einem Sonnenschirm */
  {const th=-.25,q=grp(8,0,2.6,g);q.rotation.y=th;tischL(q,0,0,2.4,1.1,SVF.holz,0);
    const l=grp(-.3,1.02,-.1,q);box(.72,.04,.5,0x3a3a40,0,.02,0,l);const sc=grp(0,.04,-.25,l);sc.rotation.x=-.25;box(.72,.5,.03,0x3a3a40,0,.25,0,sc);foLeucht(sc,gBox,0x7ab0e0,0,.25,.02,.64,.42,.01);
    box(.3,.2,.22,0x2a2a2e,.6,1.12,-.25,q);sph(.03,0x40d060,.75,1.2,-.14,q);cyl(.18,.02,0xe8e0c8,.65,1.03,.25,q);
    /* Sonnenschirm */
    cyl(.05,3.2,0xd8d8d0,1.05,1.6,.35,q);const sm=cone(2.3,.8,0xe8dcb8,1.05,3.3,.35,q,true);for(let i=0;i<8;i++){const a=i/8*6.283;box(.06,.04,2.25,0xc8bc98,1.05+Math.sin(a)*1.1,3.05,.35+Math.cos(a)*1.1,q).rotation.y=a}
    /* Solarpanel auf einem Gestell, Kabel zur Batterie unter dem Tisch */
    const pz=grp(2.2,0,-1.1,q);const pa=box(1.6,.06,1.1,0x1f3d78,0,1.15,0,pz,true);pa.rotation.x=-.55;for(let i=0;i<3;i++)box(1.6,.07,.02,0xc8d4e8,0,1.15+(i-1)*.15,(i-1)*.27,pz).rotation.x=-.55;[-.7,.7].forEach(x=>{deStab(pz,[x,0,-.5],[x,1.4,-.35],.04,0x8a8a8a);deStab(pz,[x,0,.5],[x,.9,.35],.04,0x8a8a8a)});
    box(.6,.4,.36,0x2a5a2a,.6,.2,-.2,q);sph(.04,0x40d060,.6,.42,-.02,q);foRohr(q,[[2.2,.85,-1.1],[1.7,.06,-.8],[.9,.06,-.2],[.62,.3,-.2]],.025,0x1a1a1e);
    const m=svMensch(-.3,1.05,Math.PI,6,{s:1.3,j:0x2f6fb0},q);m.g.position.y=.67-.73*1.3;m.bl.rotation.x=-1.5;m.br.rotation.x=-1.5;armSchwung(m,'ar',1.35,.08,7,0);armSchwung(m,'al',1.35,.08,7,1.6);hocker(q,-.3,1.05,.67);
    const p=fsLok(8,2.6,th,.3,0);R.kasten(p[0],p[1],2.6,1.3,th);const ph=fsLok(8,2.6,th,-.3,1.05);R.k(ph[0],ph[1],.55);const pp=fsLok(8,2.6,th,2.2,-1.1);R.k(pp[0],pp[1],.8)}
  /* Antennenmast mit Wetterstation: Windmesser dreht sich, Windfahne */
  {const x=12,z=-.5,q=grp(x,0,z,g),H=9;cyl(.09,H,0xb8bcc0,0,H/2,0,q,true);cyl(.4,.2,0x8a8a88,0,.1,0,q);[0,2.1,4.2].forEach(a=>{deStab(q,[0,H-1.5,0],[Math.cos(a)*2,.05,Math.sin(a)*2],.015,0xd8d8d8);box(.2,.2,.2,0x6a6a6e,Math.cos(a)*2,.1,Math.sin(a)*2,q)});
    const d=sph(.42,0xf2f2ee,.22,H-1.2,0,q,.3,1,1);d.rotation.z=.4;cyl(.03,2,0x2a2a2e,0,H+1,0,q);box(.8,.08,.08,0x8a8a8a,0,H-2.6,0,q);for(let i=0;i<4;i++)box(.04,.04,.5-i*.08,0xb8b8b8,.0,H-2.6,0,q).position.x=-.35+i*.2;
    box(2.4,.08,.08,0x8a8a8a,0,6.5,0,q);const an=grp(1.1,6.9,0,q);cyl(.03,.5,0x5a5a5a,0,-.2,0,an);[0,2.094,4.189].forEach(a=>{const r=grp(0,0,0,an);r.rotation.y=a;box(.5,.03,.03,0x5a5a5a,.25,0,0,r);sph(.11,0xf2f2ee,.5,0,0,r,.8,.8,1)});bewegt(an,t=>{an.rotation.y=t*5+Math.sin(t*.7)*.5});
    const wf=grp(-1.1,6.6,0,q);cyl(.03,.6,0x5a5a5a,0,0,0,wf);const fa=grp(0,.3,0,wf);box(.8,.03,.03,0x5a5a5a,0,0,0,fa);box(.25,.25,.03,0xd8402e,-.4,0,0,fa);cone(.06,.15,0x5a5a5a,.45,0,0,fa).rotation.z=-Math.PI/2;bewegt(fa,t=>{fa.rotation.y=Math.sin(t*.6)*.6+Math.sin(t*1.7)*.15});
    const sk=grp(0,2.2,.25,q);box(.7,.8,.4,0xe8e8e4,0,0,0,sk);box(.9,.05,.7,0x1f3d78,0,.7,.1,sk).rotation.x=.5;R.k(x,z,2.2)}
  /* Karte mit Bewegungslinien auf einer Stellwand: Fluss, Wasserloch, Wald, Linien und Nadeln der Tiere mit Halsband-Sender */
  {const th=.3,q=grp(-4.6,0,-5.6,g);q.rotation.y=th;[-1.75,1.75].forEach(x=>{cyl(.08,3.4,SVF.holzD,x,1.7,0,q,true);box(.3,.08,.9,SVF.holzD,x,.04,0,q)});box(3.4,2.2,.1,0x8a6a42,0,2.1,0,q,true);box(3.2,2,.04,0xe8dcae,0,2.1,.07,q);[-1,1].forEach(d=>{const x=box(.1,2.4,.06,SVF.holzD,0,2.1,-.08,q);x.rotation.z=d*.85});box(3.3,.1,.06,SVF.holzD,0,2.1,-.08,q);
    [[-1.5,1.4,-.4,1.8],[-.4,1.8,.6,2.2],[.6,2.2,1.5,2.6]].forEach(s=>deStab(q,[s[0],s[1],.1],[s[2],s[3],.1],.05,0x4a8ac8));sph(.32,0x4a8ac8,.3,2.75,.09,q,1,.6,.08);[[-1.1,2.6,.5,.4],[1,1.5,.6,.35],[-.9,1.5,.35,.25]].forEach(p=>sph(1,0x7a9a52,p[0],p[1],.09,q,p[2],p[3],.06));
    const L=[[0xd8402e,[[-1.3,2.9],[-.7,2.5],[-.2,2.7],[.3,2.4],[.9,2.7]]],[0x8a4ab0,[[1.3,1.3],[.8,1.7],[.4,1.4],[-.2,1.6],[-.6,1.25]]],[0xe8822a,[[-1.4,1.2],[-1.1,1.7],[-.8,2.0],[-.3,2.1]]]];
    L.forEach(l=>{for(let i=0;i<l[1].length-1;i++)deStab(q,[l[1][i][0],l[1][i][1],.11],[l[1][i+1][0],l[1][i+1][1],.11],.025,l[0]);l[1].forEach(p=>sph(.05,l[0],p[0],p[1],.12,q))});
    for(let i=0;i<3;i++){box(.42,.32,.02,0xf4f0e6,-1.2+i*.5,3.42,.07,q);box(.32,.2,.02,[0x5a6a3a,0x6a5a3a,0x4a5a4a][i],-1.2+i*.5,3.44,.085,q)}
    const p=fsLok(-4.6,-5.6,th,0,0);R.kasten(p[0],p[1],3.8,.8,th);
    const a=svR(R,-3,-4.3,th+Math.PI-.5,9,{s:1.3,j:0x3f8a4a,h:0x6a5a48,hut:'hut',hutf:0xd8c89a});armSchwung(a,'al',2.1,.18,1.1,0);
    const b=svR(R,-5.6,-3.2,th+Math.PI+.4,3,{s:1,ruck:SVB[2]});b.ar.rotation.x=-.5}
  /* Pflanzen bestimmen: Tisch mit Pflanzenpresse, Zweigen, Lupe, Notizheft */
  {const th=-.2,q=grp(3.6,0,-5.2,g);q.rotation.y=th;tischL(q,0,0,2.4,1.1,SVF.holz,0);
    const pr=grp(-.6,1.01,0,q);box(.8,.04,.6,0x8a6a42,0,0,0,pr);box(.8,.16,.6,0xe8dcb8,0,.1,0,pr);box(.8,.04,.6,0x8a6a42,0,.2,0,pr);[-.25,.25].forEach(x=>box(.06,.26,.64,0x2a2a2e,x,.1,0,pr));
    [[.2,.1,0],[.5,-.2,1],[.8,.15,2]].forEach(p=>{const z=grp(p[0],1.03,p[1],q);z.rotation.y=p[2];box(.5,.015,.03,0x5a6a3a,0,0,0,z);for(let i=0;i<4;i++)sph(.07,[0x6f8f3a,0x8aa24a,0x5a7a2e][i%3],-.2+i*.13,.01,(i%2-.5)*.1,z,1,.3,.6)});
    box(.5,.03,.36,0xf4f0e6,.5,1.02,.35,q);for(let i=0;i<4;i++)box(.36,.005,.02,0x5a6a7a,.5,1.04,.25+i*.06,q);
    const a=svR(R,3.1,-4.0,th+Math.PI+.1,4,{s:1.3,j:0xe8822a,h:0x3a3a44});a.ar.rotation.x=-1.3;const lu=grp(0,-.8,0,a.ar);const lr=new THREE.Mesh(bwGeo('fsLupe',()=>new THREE.TorusGeometry(.14,.025,6,14)),mat(0x2a2a2e));lu.add(lr);a.kopf.rotation.x=.3;
    const b=svR(R,4.9,-4.3,th+Math.PI-.4,7,{s:1.3,j:0x8a4ab0,rock:true});b.al.rotation.x=-1.1;const hf=grp(0,-.8,.1,b.al);box(.34,.46,.04,0x2f6fb0,0,0,0,hf);armSchwung(b,'ar',1.15,.1,3,0);
    const p=fsLok(3.6,-5.2,th,0,0);R.kasten(p[0],p[1],2.6,1.3,th)}
  /* Kamerafallen an Pfählen am Rand, zur Savanne gerichtet */
  [[-12,6,-2.1],[11.3,7.4,2.0],[-6.5,-12.2,-2.8]].forEach(c=>{const q=grp(c[0],0,c[1],g);q.rotation.y=c[2];cyl(.12,1.6,SVF.holzD,0,.8,0,q,true);fsKamerafalle(q,0,1.1,.2,0);R.k(c[0],c[1],.35)});
  /* Kisten und Wasserkanister, Fahrrad der Forschenden */
  {for(let i=0;i<3;i++)box(1,.6,.7,[0x3a5a3a,0x5a5a4a,0x3a5a3a][i],6.4+(i%2)*.2,.3+i*.6,-1.4,g,true);for(let i=0;i<4;i++)box(.4,.6,.26,[0xe8c030,0x3a7ac0][i%2],5.2,.3,-2.6+i*.32,g,true);R.kasten(6,-1.8,2.2,1.6,0)}
  /* Rangerin bringt eine Kamerafalle (geht eine Runde über den Platz) */
  {const P=[];for(let i=0;i<24;i++){const a=i/24*6.283;P.push([Math.cos(a)*4.2,-.6+Math.sin(a)*2.5])}const m=svLaeufer(R,P,1.2,0,2,{ranger:1});const k=fsKamerafalle(m.ar,0,-.8,.15,0);m.ar.rotation.x=-.9}
  /* Wäscheleine mit Feldkleidung (weht im Wind), Wasserfass mit Hahn, Waschschüssel */
  {const A=[-10.6,6.2],B=[-5.4,9.6];[A,B].forEach(p=>{cyl(.08,2.6,SVF.holzD,p[0],1.3,p[1],g,true);R.k(p[0],p[1],.3)});deStab(g,[A[0],2.4,A[1]],[B[0],2.4,B[1]],.02,0xe8e0c8);const th=Math.atan2(-(B[1]-A[1]),B[0]-A[0]);
    for(let i=0;i<5;i++){const f=(i+.7)/5.6,q=grp(A[0]+(B[0]-A[0])*f,2.38,A[1]+(B[1]-A[1])*f,g);q.rotation.y=th;const c=[0xb4a474,0x5e6e36,0xf4f0e6,0x2f6fb0,0xb4a474][i];if(i%2)box(.6,.9,.04,c,0,-.45,0,q);else{box(.7,.5,.04,c,0,-.25,0,q);box(.22,.55,.04,c,-.24,-.75,0,q);box(.22,.55,.04,c,.24,-.75,0,q)}bewegt(q,t=>{q.rotation.x=Math.sin(t*1.6+i)*.18})}
    const w=grp(-11.2,0,2.8,g);[[-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5]].forEach(p=>box(.1,1,.1,SVF.holzD,p[0],.5,p[1],w));box(1.2,.1,1.2,SVF.holz,0,1.05,0,w);cyl(.55,1.2,0x2f6fb0,0,1.7,0,w,true);cyl(.57,.06,0x1f4f90,0,2.0,0,w);box(.1,.1,.3,0x8a8a8a,.4,1.3,.5,w);cyl(.5,.2,0xc8ccd0,1.1,.95,.4,w);cyl(.06,.9,0x8a8a8a,1.1,.45,.4,w);R.kasten(-11.0,2.9,2.2,1.5,0)}
  /* Geländewagen der Forschenden, Kisten mit Kamerafallen, Trockengitter mit gepressten Pflanzen */
  {const j=svJeep(g,{leute:-1,farbe:0x6a7a4a,dach:0xd8ccaa});j.position.set(7.8,0,8.2);j.rotation.y=-.8;j.scale.setScalar(.7);R.kasten(7.8,8.2,5.2,2.5,-.8);box(1.2,.6,.8,0x3a5a3a,4.6,.3,10.6,g,true);box(1.2,.5,.8,0x5a5a4a,4.7,.85,10.5,g,true);for(let i=0;i<3;i++)fsKamerafalle(g,4.3+i*.35,1.32,10.5,0).rotation.x=-Math.PI/2;R.kasten(4.65,10.55,1.5,1.1,0);
    const r=grp(-6.8,0,10.6,g);r.rotation.y=.5;[-1,1].forEach(s=>box(.1,1.5,.1,SVF.holzD,s*.9,.75,0,r));for(let i=0;i<4;i++){box(1.9,.04,.7,0xc8bca0,0,.4+i*.3,0,r);for(let k=0;k<3;k++)sph(.12,[0x6f8f3a,0x8aa24a,0x5a7a2e][k],-.5+k*.5,.43+i*.3,(k%2-.5)*.2,r,1.4,.25,.8)}R.kasten(-6.8,10.6,2.1,.9,.5)}
  {const p=R.P(0,-6);falter(p[0],p[1],4,1.6,1,0xf6d030)}
  [[-10.5,-9.5,'a',1],[13.2,3.4,'b',.9],[-12.6,1.2,'e',.75]].forEach(t=>{const p=R.P(t[0],t[1]);if(t[2]==='a')svAkazie(p[0],p[1],t[3]);else if(t[2]==='b')svBusch(p[0],p[1],t[3]);else svEuphorbie(p[0],p[1],t[3])});
  fsRand(R,46,13.4,14.8)}

/* ---------- Waisenhaus für Elefantenbabys: Gehege mit Babys in Decken, Pflegerinnen und Pfleger mit riesigen Milchflaschen, Schlammbad, Gäste hinter dem Seil, Schlafstall ---------- */
/* Decke über dem Rücken eines Elefanten (unskaliert, wie svElefant); liegt: Rumpf tiefer */
function fsDecke(par,liegt,col,col2){const cy=3.325-(liegt?2.25:0);sph(1,col,.05,cy+.13,0,par,1.4,1.5,1.32);sph(1,col2,.05,cy+.14,0,par,.22,1.51,1.335);sph(1,col2,.75,cy+.12,0,par,.1,1.43,1.27)}
/* riesige Milchflasche in der Hand (an m.ar) */
function fsFlasche(m){const f=grp(0,-.78,.05,m.ar);cyl(.2,1.0,0xf6f4ee,0,-.42,0,f);cyl(.205,.25,0xe8e4d8,0,-.2,0,f);cyl(.12,.12,0x3a7ac0,0,-.97,0,f);const s=cone(.08,.3,0xc89a6a,0,-1.16,0,f);s.rotation.x=Math.PI;m.ar.rotation.x=-1.4;m.al.rotation.x=-1.25;return f}
function fsElefant(par,x,z,rot,o,col,col2){const q=grp(x,0,z,par);q.rotation.y=rot;q.scale.setScalar(o.sk||.55);const e=svElefant(q,{kalb:true,trinkt:o.trinkt,liegt:o.liegt,lauf:o.lauf});fsDecke(q,o.liegt,col,col2);leben(e);return q}
function ortFsWaisenhaus(){const R=rahmen('Waisenhaus für Elefantenbabys'),g=R.g,PF={j:0x3d6b3a,h:0x3a3a32};
  R.sch(0,0,15.6,0xc9ad80,.04);R.sch(0,8.4,6.6,0xd4bc92,.08);
  /* Schlammbad */
  R.sch(0,-4.5,4.2,0x8a6440,.08);R.sch(0,-4.5,3.5,0x5e4028,.12);R.sch(-.8,-4.1,1.7,0x7a6650,.15);for(let i=0;i<14;i++){const a=i/14*6.283;R.i('sphT',Math.cos(a)*3.9,.1,-4.5+Math.sin(a)*3.9,.35,.14,.3,[0x6a4a30,0x7a5a3a][i%2],a)}
  /* Seil vor dem Gehege: Pfosten mit durchhängendem Seil, Gäste stehen davor */
  {const L=[[-13.1,-1.5],[-11.5,1.6],[-8.5,3.6],[-4.5,4.6],[0,5],[4.5,4.6],[8.5,3.6],[11.5,1.6],[13.1,-1.5]];L.forEach((p,i)=>{cyl(.1,1.2,SVF.holzD,p[0],.6,p[1],g,true);sph(.13,SVF.holz,p[0],1.22,p[1],g);if(i){const a=L[i-1],m=[(a[0]+p[0])/2,.85,(a[1]+p[1])/2];deStab(g,[a[0],1.1,a[1]],m,.04,0xc8a878);deStab(g,m,[p[0],1.1,p[1]],.04,0xc8a878);R.linie(a[0],a[1],p[0],p[1],.15)}})}
  /* Holzzaun hinten um das Gehege bis zum Stall */
  [-1,1].forEach(sd=>{const P=[];for(let i=0;i<=7;i++){const a=-.114-(.97-.114)*i/7;P.push([sd*Math.cos(a)*13.2,Math.sin(a)*13.2])}P.forEach((p,i)=>{R.i('cyl',p[0],.8,p[1],.12,1.6,.12,SVF.holzD,0);if(i){const a=P[i-1];[.6,1.25].forEach(y=>deStab(g,[a[0],y,a[1]],[p[0],y,p[1]],.06,SVF.holz));R.linie(a[0],a[1],p[0],p[1],.15)}})});
  /* Schlafstall mit Wellblechdach, Boxen mit halben Türen, Decken hängen über den Türen */
  {const q=grp(0,0,-12,g);box(14,3,3,0xd8c8a8,0,1.5,0,q,true);box(14.1,.3,3.1,0xb8a888,0,.15,0,q);deDach(q,0,3,0,14,3,1,SVF.blech,0xd8c8a8);
    [-5.1,-1.7,1.7,5.1].forEach((x,i)=>{box(2.3,2.7,.06,0x3a2e24,x,1.35,1.52,q);box(2.3,1.2,.14,SVF.holz,x,.6,1.56,q);for(let k=0;k<3;k++)box(.06,1.2,.16,SVF.holzD,x-.75+k*.75,.6,1.58,q);box(.2,2.8,.2,SVF.holzD,x+1.25,1.4,1.55,q);
      if(i%2===0){box(1.7,.75,.12,SVB[i*2+1],x+.1,1.05,1.68,q);box(1.7,.14,.13,SVB[(i*2+4)%8],x+.1,.9,1.69,q)}else{for(let k=0;k<5;k++)R.i('box',x-.8+k*.4,1.32+(k%2)*.08,-12+1.5,.36,.3,.3,SVF.stroh,k)}});
    [-6.4,-3,0,3,6.4].forEach(x=>box(.8,.6,.06,0x3a4a5a,x,2.2,-1.52,q));box(14.1,.12,.1,SVF.holz,0,1,-1.53,q);R.kasten(0,-12,14.3,3.3,0)}
  /* Wassertank, Tränke, Heu, Reifen und Ball zum Spielen, Schubkarre mit Flaschen */
  {const q=grp(-10.6,0,-6.4,g);[[-.6,-.6],[.6,-.6],[-.6,.6],[.6,.6]].forEach(p=>cyl(.08,2.2,SVF.holzD,p[0],1.1,p[1],q));box(1.6,.12,1.6,SVF.holz,0,2.25,0,q);cyl(.75,1.6,0x2a5a8a,0,3.1,0,q,true);cyl(.77,.06,0x1a4a7a,0,3.4,0,q);R.k(-10.6,-6.4,1.1)}
  {box(2.4,.6,.9,0x8a8a86,9.8,.3,-4,g,true);box(2.1,.06,.6,0x6aa8c8,9.8,.58,-4,g);R.kasten(9.8,-4,2.5,1,0);for(let i=0;i<7;i++)R.i('sphT',10.6+(i%3)*.5-.5,.4+(i>3?.5:0),-7.6+(i%4)*.35,.8,.55,.6,[SVF.stroh,0xc8a850][i%2],i);R.k(10.6,-7.4,1.3)}
  {const r=new THREE.Mesh(bwGeo('fsReifen',()=>new THREE.TorusGeometry(.6,.25,6,14)),mat(0x24242a));r.rotation.x=Math.PI/2;r.position.set(-9.4,.25,-2.2);g.add(r);R.k(-9.4,-2.2,.8)}
  {const b=sph(.55,0xd8402e,3.6,.55,-7.2,g),bb=sph(.555,0xf0b82a,3.6,.55,-7.2,g,.2,1,1);bewegt(b,t=>{const x=3.6+Math.sin(t*.8)*.7;b.position.x=x;bb.position.x=x;b.rotation.z=-Math.sin(t*.8)*1.3;bb.rotation.z=b.rotation.z})}
  {const q=grp(4.4,0,1.4,g);q.rotation.y=-.6;box(1.3,.45,.9,0x3a7a4a,0,.75,0,q,true);const w=cyl(.3,.12,0x24242a,.8,.3,0,q);w.rotation.x=Math.PI/2;[-1,1].forEach(s=>{box(.08,.55,.08,SVF.holzD,-.3,.3,s*.35,q);const h=box(1.4,.07,.07,SVF.holzD,-.9,.85,s*.35,q);h.rotation.z=.2});for(let i=0;i<4;i++){const f=cyl(.12,.6,0xf6f4ee,-.35+i*.24,1.2,(i%2-.5)*.3,q);f.rotation.z=.3}R.k(4.4,1.4,.9)}
  /* Elefantenbabys mit Decken: zwei trinken aus der Flasche, eins liegt im Schlamm, eins spielt mit dem Ball, eins geht mit dem Pfleger eine Runde */
  fsElefant(g,-7,-.6,0,{trinkt:1},0xd8402e,0x2f6fb0);R.k(-6.6,-.6,1.6);
  fsElefant(g,6.8,-1.2,Math.PI,{trinkt:1},0x3f8a4a,0xf0b82a);R.k(6.4,-1.2,1.6);
  fsElefant(g,.2,-4.8,.4,{liegt:1},0x2f8fd0,0xe05a8a);R.k(.2,-4.8,1.5);
  fsElefant(g,6.9,-6.8,Math.PI+.25,{},0x8a4ab0,0xf0b82a);R.k(6.6,-6.7,1.6);
  {const P=[];for(let i=0;i<20;i++){const a=i/20*6.283;P.push([-6.3+Math.cos(a)*2.7,-7.8+Math.sin(a)*1.25])}const B=bahn(P),w=grp(0,0,0,g);const e=grp(0,0,0,w);e.scale.setScalar(.5);const el=svElefant(e,{kalb:true,lauf:1,tempo:2.2});fsDecke(e,false,0xe8822a,0x20a8a0);leben(el);
    bewegt(w,t=>{const p=B.at(t*.8);w.position.set(p[0],0,p[1]);w.rotation.y=Math.atan2(-p[3],p[2])});const k=svLaeufer(R,P,.8,3.3,5,Object.assign({s:1.3},PF));k.al.rotation.x=-.5;R.k(-6.3,-7.8,1)}
  /* Pflegerinnen und Pfleger in grünen Kitteln */
  {const a=svR(R,-2.9,-.5,-Math.PI/2,0,Object.assign({s:1.3},PF));fsFlasche(a);armSchwung(a,'ar',1.4,.06,1.4,0);
    const b=svR(R,2.6,-1.2,Math.PI/2,7,Object.assign({s:1.3},PF));fsFlasche(b);armSchwung(b,'ar',1.4,.06,1.2,1);
    const c=svR(R,2.8,-2.8,-1.9,4,Object.assign({s:1.3,hut:'muetze',hutf:0xe8e4d8},PF));c.ar.rotation.x=-1;const ei=grp(0,-.85,.1,c.ar);cyl(.25,.4,0xd8d8d0,0,-.2,0,ei);armSchwung(c,'ar',1.1,.35,1.6,0)}
  /* Gäste hinter dem Seil */
  [[-10.3,4.2,Math.PI-.55,2,0],[-7.9,5.9,Math.PI-.25,5,1],[-4.8,6.7,Math.PI-.05,8,2],[4.8,6.6,Math.PI+.1,11,1],[7.3,6.0,Math.PI+.2,13,0],[10,4.5,Math.PI+.5,3,3]].forEach((p,i)=>{const m=svR(R,p[0],p[1],p[2],p[3],{gast:1,s:p[4]===1?1:1.3,ruck:i%2?SVB[(i*3)%8]:null,fernglas:p[4]===3});if(p[4]===2){fsKamera(m);armSchwung(m,'al',1.9,.12,2.5,0)}if(i===0)armSchwung(m,'ar',2.4,.3,2.2,0)});
  /* Milchküche vor dem Seil: Pflegerin rührt Milch an, Milchpulver, Wasserkanister, volle Flaschen */
  {const th=.5,q=grp(-9.2,0,9,g);q.rotation.y=th;tischL(q,0,0,2.6,1.1,SVF.holz,0);for(let i=0;i<5;i++){cyl(.13,.62,0xf6f4ee,-1+i*.28,1.32,-.25,q);cyl(.07,.12,0x3a7ac0,-1+i*.28,1.69,-.25,q)}cyl(.3,.5,0xc8ccd0,.5,1.26,.1,q);cyl(.02,.7,0x8a8a8a,.55,1.5,.1,q).rotation.z=.3;box(.4,.5,.3,0xe8dcb8,.95,1.26,-.2,q);box(.42,.08,.32,0x2f6fb0,.95,1.5,-.2,q);
    for(let i=0;i<3;i++)box(.45,.65,.3,0x3a7ac0,-.8+i*.5,.33,-.95,q,true);sph(.35,0xe8e0c8,1.6,.32,-.6,q,1,1.15,.85);sph(.13,0xe8e0c8,1.6,.72,-.6,q);const p=fsLok(-9.2,9,th,0,-.2);R.kasten(p[0],p[1],3.6,2.2,th);
    const m=svR(R,...fsLok(-9.2,9,th,.4,1.05),th+Math.PI,9,Object.assign({s:1.3},PF));m.ar.rotation.x=-1.2;armSchwung(m,'ar',1.2,.12,3,0);m.al.rotation.x=-1}
  /* Bänke für Gäste, Familie ruht sich aus */
  {const q=grp(8.6,0,10,g);q.rotation.y=-.5;box(3,.12,.7,SVF.holz,0,.6,0,q,true);[-1.2,1.2].forEach(x=>box(.2,.6,.6,SVF.holzD,x,.3,0,q));R.kasten(8.6,10,3.2,1,-.5);
    svMensch(...fsLok(8.6,10,-.5,-.6,0),Math.PI-.5,6,{gast:1,sitzt:1,y:.67,s:1.3},g);const k=svMensch(...fsLok(8.6,10,-.5,.6,0),Math.PI-.5,1,{gast:1,sitzt:1,y:.67,s:1},g);armSchwung(k,'ar',1.6,.3,1.5,0)}
  {const p=R.P(11.6,7.6);svAkazie(p[0],p[1],.9);const q=R.P(-12.8,7.4);svBusch(q[0],q[1],1)}
  [[-12.4,-8.6,1.05],[12.6,-8.4,.95]].forEach(t=>{const p=R.P(t[0],t[1]);svAkazie(p[0],p[1],t[2])});
  {const p=R.P(-13.6,4.4);svEuphorbie(p[0],p[1],.7)}
  fsRand(R,48,14,15.6)}

/* ---------- Startplatz für Heißluftballons: ein Ballon wird mit dem Gebläse gefüllt (liegt), einer steht bereit (Brenner faucht), einer steigt auf und kommt wieder, Körbe, Pilotin, Gäste, Teetisch, Windsack ---------- */
/* Heißluftballon (lokal, Gruppe par): Korb mit Brennergestell, Hülle mit Streifen, offene Öffnung über dem Brenner, Flamme faucht in Stößen; leute Gäste, pilot: Pilotin am Brenner */
function fsBallon(par,a,b,leute,ph){const g=grp(0,0,0,par),H=11.6;box(2,1.4,2,0x9a6a3a,0,.7,0,g,true);for(let i=0;i<4;i++)box(2.03,.05,2.03,0x7a4a2a,0,.25+i*.32,0,g);box(2.12,.12,2.12,0x5a3a1a,0,1.42,0,g);
  [-1,1].forEach(s=>[-1,1].forEach(q=>{deStab(g,[s*.9,1.4,q*.9],[s*.55,3.2,q*.55],.04,0x4a4a4e);deStab(g,[s*.55,3.25,q*.55],[s*1.0,4.6,q*1.0],.02,0x3a3a3e)}));box(1.2,.08,1.2,0x4a4a4e,0,3.2,0,g);[-.25,.25].forEach(x=>cyl(.17,.4,0x7a7a7e,x,3.38,0,g));
  sph(5.2,a,0,H,0,g,1,1.12,1);for(let i=0;i<4;i++){const q=sph(5.23,b,0,H,0,g,.2,1.122,1.004);q.rotation.y=i*.785}
  mesh(bwGeo('fsBSchurz',()=>new THREE.CylinderGeometry(3.4,1.45,2.6,16)),a,0,5.9,0,1,1,1,g);cyl(1.43,.04,0x2a2018,0,4.62,0,g);const ri=new THREE.Mesh(bwGeo('fsBRing',()=>new THREE.TorusGeometry(1.45,.07,5,18)),mat(0x6a5a4a));ri.rotation.x=Math.PI/2;ri.position.y=4.6;g.add(ri);
  for(let i=0;i<(leute||0);i++){const m=svMensch(-.5+i*.5,(i%2-.5)*.6,0,i+3,{gast:1,s:1,y:.4},g);if(i===1)m.ar.rotation.x=-2.4}
  const pi=svMensch(.55,.45,-.6,1,{s:1.1,j:0xf4f0e6,h:0x2a3a5a,y:.4},g);armSchwung(pi,'ar',2.8,.12,1.3,ph||0);
  const fl=new THREE.Mesh(gCone,new THREE.MeshBasicMaterial({color:0xffd060})),fk=new THREE.Mesh(gCone,new THREE.MeshBasicMaterial({color:0xff7a20}));g.add(fl);g.add(fk);
  bewegt(fl,t=>{const s=Math.max(0,Math.sin(t*1.3+(ph||0)))+.12;fl.scale.set(.18+s*.1,.25+s*.95,.18+s*.1);fl.position.y=3.6+fl.scale.y/2;fk.scale.set(.26+s*.14,.2+s*.7,.26+s*.14);fk.position.y=3.58+fk.scale.y/2});vmVerschm(g);return g}
function ortFsBallon(){const R=rahmen('Startplatz für Heißluftballons'),g=R.g;
  R.sch(0,0,14.6,0xbcae6a,.04);R.sch(8.5,-2,6,0xc8ba7a,.08);R.sch(-8,5,5.4,0xc8ba7a,.08);for(let i=0;i<30;i++){const a=i*2.4,q=3+(i*31%100)/10;const x=Math.cos(a)*q,z=Math.sin(a)*q;if(Math.abs(x)<2.8&&z>3)continue;R.i('con',x,.3,z,.1,.6,.1,[0x9aa64e,0xb8a050][i%2],a)}
  /* liegender Ballon: Hülle mit Streifen, Gebläse bläst kalte Luft hinein, sie atmet und wird praller */
  {const e=grp(-5,3.2,-8,g);e.rotation.z=Math.PI/2;const s=grp(0,0,0,e);sph(1,0xf0b82a,0,0,0,s,3.8,6.2,3.8);for(let i=0;i<4;i++){const r=grp(0,0,0,s);r.rotation.y=i*.785;sph(1,0xd8402e,0,0,0,r,.75,6.22,3.83)}
    const sk=new THREE.Mesh(bwGeo('fsSchurz',()=>new THREE.CylinderGeometry(1.75,2.1,2.2,16)),mat(0xd8402e));sk.position.y=-6.6;s.add(sk);cyl(2.05,.06,0x2a2018,0,-7.72,0,s);const t=new THREE.Mesh(bwGeo('fsRing',()=>new THREE.TorusGeometry(2.08,.08,6,20)),mat(0x6a5a4a));t.rotation.x=Math.PI/2;t.position.y=-7.7;s.add(t);
    bewegt(s,t2=>{const k=.9+Math.sin(t2*.45)*.06;s.scale.set(k,1,k)});s.userData.fahrt=1;e.userData.fahrt=1;R.kasten(-8.2,-8,6.6,7.4,0);R.kasten(-2,-8,5.4,5.6,0)}
  /* Korb liegt auf der Seite neben der Öffnung, Brenner im Gestell */
  {const q=grp(2.6,0,-11.4,g);q.rotation.y=.2;box(2,1.4,2,0x9a6a3a,0,1,0,q,true);for(let i=0;i<5;i++)box(2.02,.06,2.02,0x7a4a2a,0,.4+i*.3,0,q);box(.06,1.4,1.6,0x3a2a1a,1.02,1,0,q);[-1,1].forEach(s=>[-1,1].forEach(z=>deStab(q,[1,1.7+s*.7,z*.7],[2.3,1.6+s*.6,z*.6],.04,0x6a5a4a)));cyl(.35,.5,0x3a3a3e,2.5,1.6,0,q).rotation.z=Math.PI/2;R.kasten(3,-11.2,3.6,2.4,.2)}
  /* Gebläse (großer Ventilator mit Motor): Flügel drehen sich */
  {const q=grp(4,0,-8,g);q.rotation.y=Math.PI;const ring=new THREE.Mesh(bwGeo('fsLRing',()=>new THREE.TorusGeometry(1.15,.12,6,18)),mat(0x3a3a3e));ring.rotation.y=Math.PI/2;ring.position.y=1.45;q.add(ring);for(let i=0;i<6;i++){const a=i/6*6.283;deStab(q,[0,1.45+Math.cos(a)*1.15,Math.sin(a)*1.15],[-.4,1.45,0],.02,0x5a5a5e)}
    const f=grp(0,1.45,0,q);box(.3,.3,.3,0x2a2a2e,-.25,0,0,f);const bl=grp(0,0,0,f);for(let i=0;i<4;i++){const b=grp(0,0,0,bl);b.rotation.x=i*Math.PI/2;box(.04,1,.3,0xc8c8c0,0,.55,0,b).rotation.y=.4}bewegt(bl,t=>{bl.rotation.x=t*14+Math.sin(t)*.3});
    box(.9,.6,.7,0xd8402e,-.8,.65,0,q,true);cyl(.08,.3,0x2a2a2e,-.6,1.05,.2,q);deStab(q,[-.4,.1,-.5],[.2,1.2,-.5],.05,0x3a3a3e);deStab(q,[-.4,.1,.5],[.2,1.2,.5],.05,0x3a3a3e);[-.45,.45].forEach(z=>{const w=cyl(.22,.1,0x24242a,-1,.22,z*1.3,q);w.rotation.x=Math.PI/2});box(1.6,.1,1.2,0x3a3a3e,-.6,.3,0,q);R.kasten(4.6,-8,2,2.4,0)}
  /* Mannschaft hält die Öffnung auf, eine zieht die Hülle oben an der Leine */
  {[[2.6,-4.6,Math.PI*1.25,3],[2.4,-10.6,-Math.PI*.25,8]].forEach((p,i)=>{const m=svR(R,p[0],p[1],p[2],p[3],{s:1.3,j:[0x2f6fb0,0xe8822a][i]});m.ar.rotation.x=-2.6;m.al.rotation.x=-2.5;armSchwung(m,'al',2.5,.1,1.2,i)});
    const c=svR(R,-12.6,-3.4,-1.3,10,{s:1.3,j:0x3f8a4a});c.ar.rotation.x=-1.4;c.al.rotation.x=-1.3;deStab(g,[-11.2,3.2,-8],[-12.3,1.9,-3.9],.03,0xe8e0c8)}
  /* Pilotin funkt, Gäste sehen zu */
  {const p=svR(R,-1.2,-3,-2.6,6,{s:1.3,j:0xf4f0e6,h:0x2a3a5a,funk:1});armSchwung(p,'ar',1.4,.4,1.5,0)}
  /* Ballon steht bereit: Brenner faucht, Pilotin im Korb, Leine zum Pflock, zwei halten den Korb */
  {const b=fsBallon(g,0x2f8fd0,0xf0b82a,2,0);b.position.set(8.5,0,-2);b.rotation.y=.6;
    deStab(g,[7.5,.6,-1],[4.6,.3,1.8],.04,0xe8e0c8);box(.2,.6,.2,0x6a4a2a,4.6,.3,1.8,g);R.k(4.6,1.8,.3);R.kasten(8.5,-2,2.6,2.6,.6);
    [[6.6,-.4,1.2,11],[10.4,-.4,-1.6,2]].forEach((p,i)=>{const m=svR(R,p[0],p[1],p[2],p[3],{s:1.3,j:[0xe05a8a,0x20a8a0][i]});m.ar.rotation.x=-1.2;m.al.rotation.x=-1.1})}
  /* Ballon steigt langsam auf und kommt wieder herunter */
  {const b=fsBallon(g,0xe8822a,0x8a4ab0,3,2);b.userData.fahrt=1;bewegt(b,t=>{const u=(1-Math.cos(t*.12))/2;b.position.set(-8+Math.sin(t*.12)*1.5*u,u*u*30,5+Math.sin(t*.05)*.6*u);b.rotation.y=Math.sin(t*.1)*.4})}
  /* Anhänger mit Ersatzkorb, Gasflaschen */
  {const q=grp(8.4,0,-9.4,g);q.rotation.y=-2.33;box(3.4,.2,2.2,0x5a5a5e,0,.75,0,q,true);[-1,1].forEach(s=>{const w=cyl(.45,.3,0x24242a,0,.45,s*1.2,q);w.rotation.x=Math.PI/2});deStab(q,[1.7,.75,0],[3,.5,0],.06,0x3a3a3e);box(1.8,1.3,1.8,0x9a6a3a,-.6,1.5,0,q,true);for(let i=0;i<4;i++)box(1.82,.05,1.82,0x7a4a2a,-.6,1.05+i*.3,0,q);
    for(let i=0;i<3;i++)cyl(.2,1,0xc8ccd0,1,1.35,-.6+i*.5,q);R.kasten(8.4,-9.4,3.6,2.6,-2.33)}
  /* Teetisch mit Tischtuch, Kanne, Tassen und Keksen; Gäste trinken, Helferin schenkt ein */
  {const q=grp(7,0,8.2,g);q.rotation.y=-.3;tischL(q,0,0,2.4,1.2,SVF.holz,0);box(2.5,.04,1.3,0xf4f0e6,0,1.03,0,q);box(2.52,.3,.02,0xf4f0e6,0,.88,.66,q);
    cyl(.2,.36,0x3a7ac0,-.7,1.23,0,q);cyl(.1,.2,0x3a7ac0,-.48,1.25,0,q).rotation.z=-1;cyl(.14,.5,0xc8ccd0,-.2,1.3,-.3,q);for(let i=0;i<6;i++)cyl(.08,.14,[0xf4f0e6,0xd8402e,0xf0b82a][i%3],.2+(i%3)*.28,1.12,-.25+Math.floor(i/3)*.35,q);cyl(.28,.03,0xf4f0e6,.6,1.07,.32,q);for(let i=0;i<5;i++)cyl(.07,.04,0xc8904a,.5+(i%3)*.1,1.1,.26+Math.floor(i/3)*.1,q);
    const h=svR(R,7.1,6.8,Math.PI-.3,4,{s:1.3,j:0xf0b82a,rock:true});h.ar.rotation.x=-1.2;const k=grp(0,-.8,.1,h.ar);cyl(.18,.3,0x3a7ac0,0,0,0,k);armSchwung(h,'ar',1.2,.25,1.5,0);
    [[5.2,9.2,2.0,2],[8.9,9.6,-2.2,9],[6.6,10.1,Math.PI*.95,12]].forEach((p,i)=>{const m=svR(R,p[0],p[1],p[2],p[3],{gast:1,s:i===2?1:1.3});m.ar.rotation.x=-1.6;const c=grp(0,-.8,0,m.ar);cyl(.1,.16,0xf4f0e6,0,0,0,c);if(i===1)armSchwung(m,'al',.4,.3,1.2,0)});
    R.kasten(7,8.2,2.6,1.4,-.3)}
  /* Begleitfahrzeug, das dem Ballon nachfährt */
  {const j=svJeep(g,{leute:-1,farbe:0x2f6fb0,dach:0xe8dcb8});j.position.set(-8.5,0,10.8);j.rotation.y=-.6;j.scale.setScalar(.7);R.kasten(-8.5,10.8,5.2,2.5,-.6)}
  /* Windsack an einem Mast: zeigt die Windrichtung */
  {const q=grp(12.4,0,4.2,g);cyl(.08,6,0xd8d8d0,0,3,0,q,true);const w=grp(0,5.8,0,q);const s=grp(0,0,0,w);for(let i=0;i<5;i++){const c=cyl(.42-i*.05,.5,i%2?0xf4f0e6:0xe8822a,-.3-i*.5,0,0,s);c.rotation.z=Math.PI/2}const ri=new THREE.Mesh(bwGeo('fsWRing',()=>new THREE.TorusGeometry(.43,.04,5,12)),mat(0x5a5a5e));ri.rotation.y=Math.PI/2;s.add(ri);
    bewegt(w,t=>{w.rotation.y=-.6+Math.sin(t*.5)*.35;s.rotation.z=-.12+Math.sin(t*1.7)*.08});R.k(12.4,4.2,.3)}
  {const p=R.P(-2,9);falter(p[0],p[1],3,1.5,2,0xf08a2a)}
  [[-13.4,-6,'a',.85],[13.2,-3.4,'b',.95],[-13.2,2.6,'b',.8]].forEach(t=>{const p=R.P(t[0],t[1]);if(t[2]==='a')svAkazie(p[0],p[1],t[3]);else svBusch(p[0],p[1],t[3])});
  fsRand(R,46,13.4,14.8)}

/* ---------- Tierärztin mit Station: Behandlungsplatz unter einem Sonnensegel, schlafendes Zebra mit Augenbinde, Instrumente, Kühlbox, Geländewagen mit grünem Kreuz, Giraffe mit Verband im Gehege ---------- */
function ortFsTierarzt(){const R=rahmen('Tierärztin mit Station'),g=R.g;
  R.sch(0,0,12.6,0xcdb084,.04);R.sch(-3.5,-3,4.6,0xc0a276,.08);
  /* Sonnensegel auf vier Pfosten, flattert leicht */
  {[[-7.6,-6.6],[.6,-6.6],[-7.6,.6],[.6,.6]].forEach(p=>{cyl(.1,4.4,0x8a8a8a,p[0],2.2,p[1],g,true);R.k(p[0],p[1],.25);deStab(g,[p[0],4.3,p[1]],[p[0]+(p[0]<-3?-.9:.9),.05,p[1]+(p[1]<-3?-.9:.9)],.02,0xe8e0c8)});
    const s=grp(-3.5,4.35,-3,g);box(8.4,.05,7.4,0xe8dcb8,0,0,0,s,true);for(let i=0;i<4;i++)box(8.4,.06,.08,0xd8c8a0,0,.02,-2.8+i*1.86,s);bewegt(s,t=>{s.rotation.x=Math.sin(t*.9)*.025;s.rotation.z=Math.sin(t*1.3+1)*.02;s.position.y=4.35+Math.sin(t*1.1)*.05})}
  /* Plane, schlafendes Zebra mit Augenbinde (atmet ruhig) */
  {box(4.6,.03,3.2,0x3a6aa8,-3.5,.095,-3,g);const w=grp(-3.6,0,-3.1,g);const z=svZebra(w,{liegt:1,grasen:0,na:1.6,ht:.25});const kh=fsKopf(z);if(kh){box(.46,.22,.64,0x3a3a5a,.26,.1,0,kh);sph(.09,0x3a3a5a,-.05,.12,.33,kh)}
    bewegt(w,t=>{w.scale.y=1+Math.sin(t*1.1)*.025;w.scale.z=1+Math.sin(t*1.1)*.03});R.k(-3.6,-3.1,1.4);R.k(-2,-3.1,.7)}
  /* Tierärztin kniet am Zebra und hört mit dem Stethoskop ab */
  {const m=svMensch(-3.4,-2.1,Math.PI,0,{s:1.3,j:0x2f8f8a,h:0x2a3a5a},g);m.bl.rotation.x=1.45;m.br.rotation.x=1.45;m.g.position.y=-.82;m.ar.rotation.x=-1.1;m.al.rotation.x=-.7;m.kopf.rotation.x=.3;const st=grp(0,-.8,0,m.ar);sph(.1,0xc8c8c8,0,0,0,st,1,.4,1);deStab(m.g,[.1,1.75,.32],[.45,1.0,.5],.025,0x2a2a2e);armSchwung(m,'al',.7,.12,.9,0);R.k(-3.4,-1.9,.6)}
  /* Helfer kühlt das Zebra mit Wasser aus der Kanne */
  {const m=svR(R,-4.4,-4.9,.11,9,{s:1.3,j:0x3f8a4a,hut:'hut',hutf:0x8a7a50});m.ar.rotation.x=-.95;const k=grp(0,-.85,.1,m.ar);box(.34,.5,.24,0x3a7ac0,0,0,0,k);cyl(.04,.4,0x3a7ac0,0,-.35,.08,k);armSchwung(m,'ar',.95,.12,1.4,0);
    const wa=new THREE.Mesh(gCyl,new THREE.MeshBasicMaterial({color:0xbfe0f2,transparent:true,opacity:.7}));wa.position.set(-3.75,1.08,-3.62);wa.scale.set(.04,.7,.04);g.add(wa);bewegt(wa,t=>{wa.scale.x=wa.scale.z=.03+Math.max(0,Math.sin(t*1.4))*.03})}
  /* Helferin hält den Kopf, Helfer schreibt Atmung und Puls auf */
  {const m=svMensch(-1.1,-3.6,-1.7,4,{s:1.3,j:0xe8822a,h:0x3a3a44},g);m.bl.rotation.x=1.45;m.br.rotation.x=1.45;m.g.position.y=-.82;m.ar.rotation.x=-.9;m.al.rotation.x=-.8;m.kopf.rotation.x=.25;R.k(-1.2,-3.6,.6);armSchwung(m,'al',.8,.1,.7,0)}
  {const m=svR(R,-5.6,-.2,2.6,7,{s:1.3,j:0xf4f0e6,h:0x2a3a5a});m.al.rotation.x=-1.1;const c=grp(0,-.8,.1,m.al);box(.4,.55,.04,0x8a6a42,0,0,0,c);box(.34,.44,.02,0xf4f0e6,0,0,.03,c);armSchwung(m,'ar',1.15,.1,3.2,0)}
  /* Klapptisch mit Instrumenten: Schale, Fläschchen, Binden, Messgerät; Kühlbox, Tasche */
  {const q=grp(-2.2,0,-6,g);tischL(q,0,0,2.2,.9,0xc8ccd0,0);box(.8,.04,.5,0xd8dce0,-.5,1.03,0,q);[[-.75,.1],[-.6,-.1],[-.4,.12]].forEach((p,i)=>cyl(.06,.22,[0x8a5a2a,0xf4f0e6,0x3a7ac0][i],p[0],1.16,p[1],q));for(let i=0;i<3;i++)cyl(.1,.16,0xf4f0e6,.2+i*.22,1.09,-.2,q).rotation.z=Math.PI/2;box(.36,.24,.2,0x2a2a2e,.6,1.13,.15,q);foLeucht(q,gBox,0x40d080,.6,1.15,.26,.26,.14,.01);
    R.kasten(-2.2,-6,2.4,1.1,0);const k=grp(-5.3,0,-6.1,g);box(1.2,.75,.75,0xf4f0e6,0,.38,0,k,true);box(1.24,.16,.79,0x2f6fb0,0,.78,0,k);box(.6,.08,.1,0x2a2a2e,0,.9,0,k);R.k(-5.3,-6.1,.75);box(.8,.5,.45,0xd8402e,-4.1,.25,-6.7,g,true);R.k(-4.1,-6.7,.5)}
  /* Geländewagen der Tierärztin mit grünem Kreuz, Kisten auf dem Dach */
  {const j=svJeep(g,{leute:-1,farbe:0xeceae4,dach:0xeceae4});j.position.set(8.2,0,1.2);j.rotation.y=-Math.PI/2;j.scale.setScalar(.78);[-1,1].forEach(s=>{box(1.2,.3,.04,0x2f9a4a,-1.2,1.65,s*1.63,j);box(.3,1.2,.04,0x2f9a4a,-1.2,1.65,s*1.63,j)});box(.9,.04,.26,0x2f9a4a,2.6,2.75,0,j);box(.26,.04,.9,0x2f9a4a,2.6,2.755,0,j);box(1.6,.5,1.2,0x5a6a3a,-1.6,4.55,0,j);R.kasten(8.2,1.2,2.6,5.8,0);
    const r=svR(R,5.6,3.2,-2.3,10,{ranger:1,funk:1})}
  /* Boma mit der Giraffe: Verband am Vorderbein, frisst aus dem hoch hängenden Futterkorb */
  {const cx=5.2,cz=-7.2,rr=3.4;for(let i=0;i<22;i++){const a=i/22*6.283;R.i('cyl',cx+Math.cos(a)*rr,1.5,cz+Math.sin(a)*rr,.13,3,.13,SVF.holzD,0)}for(let i=0;i<22;i++){const a=(i+.5)/22*6.283,c=Math.cos(a)*rr,s=Math.sin(a)*rr;[.9,2.1].forEach(y=>R.i('box',cx+c,y,cz+s,.1,.12,rr*6.283/22+.1,SVF.holz,-a))}R.k(cx,cz,rr+.2);
    const t=svGiraffe(g,{});t.position.set(cx+.3,0,cz);t.rotation.y=Math.PI;leben(t);[[.75,.95,-.31],[.75,.6,-.31]].forEach(p=>cyl(.2,.42,0xf4f4f0,p[0],p[1],p[2],t));cyl(.21,.06,0xe8e0d0,.75,1.15,-.31,t);
    const f=grp(cx-2.7,0,cz,g);cyl(.12,8.2,SVF.holzD,0,4.1,0,f,true);box(.9,.1,.1,SVF.holzD,.35,7.9,0,f);const k=grp(.6,7.5,0,f);cyl(.45,.8,0x6a5a4a,0,0,0,k);for(let i=0;i<6;i++)sph(.2,[0x7d9a42,0x6f8f3a][i%2],Math.cos(i)*.3,.45,Math.sin(i)*.3,k);bewegt(k,t2=>{k.rotation.z=Math.sin(t2*.8)*.05})}
  /* Stationshaus mit Medikamentenraum, Solarplatten, Wassertank */
  {svHaus(g,-8.4,5,5,3.6,3.2,0xe8e4d8,SVF.blech,.9,{solar:1,tuer:0x2f9a4a,tx:-1});R.kasten(-8.4,5,5.4,4,.9);const f=grp(-8.4,0,5,g);f.rotation.y=.9;box(.9,.3,.06,0x2f9a4a,1.2,2.6,1.83,f);box(.3,.9,.06,0x2f9a4a,1.2,2.6,1.83,f);box(5.02,.8,.06,0x2f9a4a,0,.4,-1.83,f);[-1.2,1.2].forEach(x=>box(.9,.8,.06,0x3a4a5a,x,1.9,-1.83,f));
    const w=grp(-10.4,0,1.2,g);[[-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5]].forEach(p=>cyl(.07,2,SVF.holzD,p[0],1,p[1],w));box(1.3,.1,1.3,SVF.holz,0,2.05,0,w);cyl(.6,1.3,0x2a2a2e,0,2.75,0,w,true);R.k(-10.4,1.2,.9)}
  /* kleines Gehege: ein junges Impala wird gesund gepflegt (Verband am Hinterbein), Wassernapf, Heu */
  {const cx=7.2,cz=7.4,P=[[-1.6,-1.6],[1.6,-1.6],[1.6,1.6],[-1.6,1.6]];P.forEach((p,i)=>{R.i('cyl',cx+p[0],.6,cz+p[1],.08,1.2,.08,SVF.holzD,0);const n=P[(i+1)%4];[.45,1.0].forEach(y=>deStab(g,[cx+p[0],y,cz+p[1]],[cx+n[0],y,cz+n[1]],.04,SVF.holz));R.linie(cx+p[0],cz+p[1],cx+n[0],cz+n[1],.15)});
    const a=grp(cx,0,cz-.2,g);a.rotation.y=2.6;a.scale.setScalar(.65);const t=svAntilope(a,{art:'impala',bock:false});leben(t);cyl(.09,.3,0xf4f4f0,-.53,.36,.17,a);cyl(.4,.12,0x3a7ac0,cx+.9,.06,cz+.9,g);cyl(.3,.05,0x8ac0e0,cx+.9,.12,cz+.9,g);for(let i=0;i<4;i++)R.i('sphT',cx-1+i*.25,.2,cz+.9,.3,.2,.25,SVF.stroh,i)}
  {const p=R.P(-10,-6.5);svAkazie(p[0],p[1],1.05);const q=R.P(-11.6,-1.6);svEuphorbie(q[0],q[1],.7);const b=R.P(10.8,5.4);svBusch(b[0],b[1],.9)}
  fsRand(R,40,11.6,12.8)}

/* ---------- Aussicht auf den Schneeberg: Holzplattform mit Geländer, Fernrohre nach Norden, Panoramatafel, Bank, Steinmännchen, Gäste fotografieren, Emil zeigt mit der Pfote ---------- */
function ortFsAussicht(){const R=rahmen('Aussicht auf den Schneeberg'),g=R.g,Y=.13;
  R.sch(0,0,11.6,0xc8b080,.04);
  /* Plattform: Bohlen, Randbalken, Stufe vorn */
  {box(14,.1,8,SVF.holz,0,.08,-5,g,true);for(let i=0;i<13;i++)R.i('box',0,Y+.005,-8.7+i*.62,14,.01,.04,SVF.holzD,0);[-9.05,-.95].forEach(z=>box(14.2,.26,.2,SVF.holzD,0,.13,z,g));[-7.05,7.05].forEach(x=>box(.2,.26,8.2,SVF.holzD,x,.13,-5,g));
    /* Geländer an drei Seiten */
    const pf=[];for(let i=0;i<=10;i++)pf.push([-6.9+i*1.38,-8.9]);for(let i=1;i<=5;i++){pf.push([-6.9,-8.9+i*1.5]);pf.push([6.9,-8.9+i*1.5])}pf.forEach(p=>R.i('box',p[0],.75,p[1],.16,1.3,.16,SVF.holzD,0));
    box(14,.12,.18,SVF.holz,0,1.42,-8.9,g);box(14,.08,.08,SVF.holz,0,.85,-8.9,g);[-6.9,6.9].forEach(x=>{box(.18,.12,7.5,SVF.holz,x,1.42,-5.15,g);box(.08,.08,7.5,SVF.holz,x,.85,-5.15,g)});R.linie(-6.9,-8.9,6.9,-8.9,.2);R.linie(-6.9,-8.9,-6.9,-1.4,.2);R.linie(6.9,-8.9,6.9,-1.4,.2)}
  /* drei Fernrohre nach Norden, drehen sich langsam */
  [[-4,-8.1,0],[0,-8.1,1],[4,-8.1,2]].forEach(p=>{const q=grp(p[0],Y,p[1],g);cyl(.14,1.5,0x5a6a7a,0,.75,0,q,true);cyl(.35,.12,0x4a5a6a,0,.06,0,q);const h=grp(0,1.6,0,q);box(.36,.36,.5,0x3a6a8a,0,0,0,h);const r=cyl(.16,1,0x3a6a8a,0,.1,-.5,h);r.rotation.x=Math.PI/2-.2;cyl(.2,.12,0x2a2a2e,0,.2,-1,h).rotation.x=Math.PI/2-.2;cyl(.1,.2,0x2a2a2e,0,0,.35,h).rotation.x=Math.PI/2;
    bewegt(h,t=>{h.rotation.y=Math.sin(t*.25+p[2]*2)*.35;h.rotation.x=.08+Math.sin(t*.4+p[2])*.04});R.k(p[0],p[1],.4)});
  /* Kind auf einer Stufe schaut durch das mittlere Fernrohr, Gast durch das linke */
  {box(.9,.3,.6,SVF.holzD,0,Y+.15,-6.9,g);const k=svMensch(0,-6.9,Math.PI,5,{s:1},g);k.g.position.y=Y+.3;k.ar.rotation.x=-1.6;k.al.rotation.x=-1.6;R.k(0,-6.9,.5);
    const a=svMensch(-4,-7.1,Math.PI,12,{gast:1,s:1.3},g);a.g.position.y=Y-.2;a.ar.rotation.x=-1.4;a.al.rotation.x=-1.4;a.kopf.rotation.x=.2;R.k(-4,-7.1,.6)}
  /* Panoramatafel: Umriss des Schneebergs als Relief (ohne Schrift) */
  {const q=grp(-1.9,Y,-5.4,g);q.rotation.y=.15;cyl(.1,1.1,0x5a5a5e,0,.55,0,q);const t=grp(0,1.2,0,q);t.rotation.x=-.6;box(1.8,.08,1,0x6a6a6e,0,0,0,t);box(1.7,.04,.9,0xc8d0d8,0,.05,0,t);const s=grp(0,.08,0,t);s.rotation.x=Math.PI/2;
    [[0,.05,.55,.42],[-.55,-.08,.35,.22],[.55,-.1,.3,.18]].forEach(m=>{const c=cone(m[2],m[3],0x7a7268,m[0],m[1]+m[3]/2-.2,0,s);c.scale.z=.05});const c=cone(.22,.17,0xf4f6f8,0,.105+.42/2-.2+.125,0,s);c.scale.z=.06;R.k(-1.9,-5.4,.4)}
  /* Rangerin erklärt und zeigt nach Norden, Gäste fotografieren */
  {const r=svMensch(2.4,-5.6,Math.PI-.4,1,{ranger:1},g);r.g.position.y=Y;armSchwung(r,'ar',2.6,.12,.9,0);R.k(2.4,-5.6,.6);
    const a=svMensch(4.8,-6.6,Math.PI+.15,8,{gast:1,s:1.3,ruck:SVB[4]},g);a.g.position.y=Y;fsKamera(a);armSchwung(a,'al',1.9,.1,3,0);R.k(4.8,-6.6,.6);
    const b=svMensch(-5.6,-6.4,Math.PI-.2,13,{gast:1,s:1.3},g);b.g.position.y=Y;fsKamera(b,0xd8402e);R.k(-5.6,-6.4,.6);
    const c=svMensch(-3.4,-3.2,Math.PI+.4,2,{gast:1,s:1},g);c.g.position.y=Y;armSchwung(c,'al',2.5,.2,1.6,0);R.k(-3.4,-3.2,.5)}
  /* Bank auf der Plattform mit Blick nach Norden */
  {const q=grp(4.6,Y,-2.6,g);q.rotation.y=Math.PI;box(3,.12,.7,SVF.holz,0,.6,0,q,true);box(3,.5,.08,SVF.holz,0,1.05,-.34,q);[-1.2,1.2].forEach(x=>box(.2,.6,.6,SVF.holzD,x,.3,0,q));R.kasten(4.6,-2.6,3.2,1,0);
    const m=svMensch(4,-2.6,Math.PI,6,{gast:1,sitzt:1,y:.67+Y,s:1.3},g);const n=svMensch(5.2,-2.6,Math.PI,9,{gast:1,sitzt:1,y:.67+Y,s:1.3,fernglas:1},g)}
  /* Emil auf einem Felsen am Geländer: zeigt mit der Pfote zum Berg */
  {const p=R.P(8.6,-6.2);svFels(p[0],p[1],1.1);const e=emilM(g);e.position.set(8.6,1.25,-6.2);e.rotation.y=Math.PI/2;leben(e);e.userData.fahrt=1}
  /* Steinmännchen neben der Plattform, Aloe und Gras */
  [[-8.8,-3.4,1],[-9.4,-5.8,.8],[8.9,-2.4,.9]].forEach(s=>{const p=R.P(s[0],s[1]);steinmann(p[0],p[1],s[2])});
  {for(let i=0;i<4;i++){const p=R.P(-8.6+i*.4,-1.2+(i%2)*.6);svEuphorbie(p[0],p[1],.35,false)}R.k(-8,-1,.9)}
  /* Glanzstar auf dem Geländer pickt */
  {const v=grp(-2.6,1.5,-8.9,g);sph(.18,0x2a6ab8,0,.12,0,v,1.4,1,1);sph(.13,0xd86a2a,.05,.02,0,v,1,.8,.9);const h=grp(.22,.25,0,v);sph(.12,0x1f4a98,0,0,0,h);cone(.04,.14,0x1a1a1e,.14,0,0,h).rotation.z=-Math.PI/2;sph(.03,0xf0d040,.07,.04,.08,h);box(.24,.03,.08,0x1f4a98,-.26,.14,0,v);bewegt(h,t=>{h.rotation.z=-Math.max(0,Math.sin(t*2.2))*.7})}
  {const p=R.P(-3,1.6);falter(p[0],p[1],2.6,1.4,3,0xffffff)}
  /* Kiesweg zur Plattform */
  box(3.6,.04,6.8,0xd8c49a,0,.06,2.4,g);for(let i=0;i<10;i++)R.i('sphT',(i%2?1:-1)*(2+(i*.37)%.5),.08,-.4+i*.62,.22,.1,.18,0xa8a296,i);
  /* Reliefmodell des Schneebergs auf einem Steinsockel: Kinder ertasten Gipfel und Gletscher */
  {const q=grp(6.4,0,3.6,g);q.rotation.y=-.4;box(2.8,.9,2.8,0xa89c8c,0,.45,0,q,true);box(3,.12,3,0x968a7a,0,.95,0,q);const m=grp(0,1.01,0,q);cone(1.25,1.2,0x7a6a5a,0,.6,0,m);cone(.55,.4,0xf4f6f8,0,1.0,0,m);cone(.75,.12,0xdde4ea,0,.78,0,m);[[-.7,.4,.5,.6],[.6,-.5,.45,.5],[.5,.6,.35,.4]].forEach(p=>cone(p[2],p[3],0x6a7a4a,p[0],p[3]/2,p[1],m));for(let i=0;i<6;i++){const a=i*1.05;sph(.12,[0x6f8f3a,0x5a7a2e][i%2],Math.cos(a)*1.15,.08,Math.sin(a)*1.15,m)}
    R.kasten(6.4,3.6,3,3,-.4);const k=svR(R,5.6,5.9,Math.PI-.4,4,{s:1});k.ar.rotation.x=-1.3;armSchwung(k,'al',1.2,.25,1.3,0);const l=svR(R,8.6,4.6,-2,10,{s:1,ruck:SVB[1]});l.al.rotation.x=-1.1}
  /* Picknicktisch mit Bänken, Familie macht Rast */
  {const th=.35,q=grp(-6.6,0,3.6,g);q.rotation.y=th;tischL(q,0,0,2.6,1.1,SVF.holz,0);[-1,1].forEach(s=>{box(2.6,.1,.4,SVF.holz,0,.6,s*.95,q,true);[-1.1,1.1].forEach(x=>box(.12,.6,.3,SVF.holzD,x,.3,s*.95,q))});cyl(.18,.3,0xd8402e,-.6,1.16,0,q);cyl(.28,.03,0xf4f0e6,.3,1.03,.1,q);for(let i=0;i<3;i++)sph(.1,[0xf0b82a,0xe8822a,0x8ab040][i],.2+i*.12,1.1,.08,q);cyl(.07,.24,0x2f8fd0,.8,1.13,-.2,q);
    R.kasten(-6.6,3.6,2.8,2.6,th);svMensch(...fsLok(-6.6,3.6,th,-.5,-1),th,6,{gast:1,sitzt:1,y:.67,s:1.3},g);const b=svMensch(...fsLok(-6.6,3.6,th,.6,1),th+Math.PI,7,{gast:1,sitzt:1,y:.67,s:1},g);armSchwung(b,'ar',1.3,.3,1.8,0)}
  [[-10.2,1.8,'b',.9],[10.1,1.6,'b',.8]].forEach(t=>{const p=R.P(t[0],t[1]);svBusch(p[0],p[1],t[3])});
  fsRand(R,36,10.6,11.8,(x,z)=>z<-.5&&z>-10&&Math.abs(x)<8.2)}

/* ---------- Sternenplatz mit Lagerfeuer: Feuerstelle mit Steinkreis, Baumstämme als Bänke, Teleskop, Sternkarte am Boden, Rangerin erzählt, Kinder in Decken, Laternen ---------- */
function fsLaterne(par,x,y,z){const q=grp(x,y,z,par);cyl(.2,.08,0x3a3a3e,0,.04,0,q);foLeucht(q,gCyl,0xffd890,0,.3,0,.15,.42,.15);[0,2.1,4.2].forEach(a=>box(.03,.45,.03,0x3a3a3e,Math.cos(a)*.17,.3,Math.sin(a)*.17,q));cone(.22,.18,0x3a3a3e,0,.62,0,q);const h=new THREE.Mesh(bwGeo('fsHenkel',()=>new THREE.TorusGeometry(.14,.02,4,10,Math.PI)),mat(0x3a3a3e));h.position.y=.72;q.add(h);return q}
function ortFsSterne(){const R=rahmen('Sternenplatz mit Lagerfeuer'),g=R.g,FX=0,FZ=-2.6;
  R.sch(0,0,11.6,0xc4a678,.04);R.sch(FX,FZ,5.6,0xb8946a,.08);
  /* Feuerstelle mit Steinkreis (Flammen und Rauch), Teekessel auf einem Stein */
  {const p=R.P(FX,FZ);feuer(p[0],p[1],1);sph(.42,0x8a8f96,1.7,.25,FZ-.4,g,1.2,.7,1);const k=grp(1.7,.5,FZ-.4,g);cyl(.3,.4,0x2a2a2e,0,.2,0,k);cyl(.06,.3,0x2a2a2e,.35,.3,0,k).rotation.z=-1;const hd=new THREE.Mesh(bwGeo('fsKHenkel',()=>new THREE.TorusGeometry(.22,.025,4,10,Math.PI)),mat(0x3a3a3e));hd.position.y=.42;k.add(hd)}
  /* Baumstämme als Bänke im Kreis um das Feuer */
  const LOG=[];[-140,-40,175,5,135].forEach(d=>{const a=d*Math.PI/180,x=FX+Math.cos(a)*4.3,z=FZ+Math.sin(a)*4.3,th=Math.atan2(-Math.cos(a),-Math.sin(a)),q=grp(x,0,z,g);q.rotation.y=th;const s=cyl(.4,2.8,0x7a5636,0,.4,0,q,true);s.rotation.z=Math.PI/2;[-1,1].forEach(e=>{const c=cyl(.36,.02,0xd8b47a,e*1.405,.4,0,q);c.rotation.z=Math.PI/2});for(let i=0;i<3;i++)box(.6,.04,.06,0x5a3e26,-.8+i*.8,.79,(i%2-.5)*.2,q);R.kasten(x,z,2.8,.8,th);LOG.push([x,z,th,a])});
  /* Kinder in bunten Decken sitzen auf den Stämmen und schauen ins Feuer */
  {let n=0;LOG.forEach((L,li)=>{const sp=li<2?[-.7,.7]:[0];sp.forEach((o,k)=>{const p=fsLok(L[0],L[1],L[2],o,0),rot=Math.atan2(FX-p[0],FZ-p[1]);const ad=li===3;const m=svMensch(p[0],p[1],rot,n*3+1,ad?{gast:1,sitzt:1,y:.78,s:1.3}:{sitzt:1,y:.78,s:1},g);
      if(!ad){const c=SVB[(n*3)%8];sph(.64,c,0,1.28,-.02,m.g,1.05,.74,.62);sph(.645,SVB[(n*3+5)%8],0,1.05,-.02,m.g,1.05,.12,.62);if(n%3===1)armSchwung(m,'ar',.3,.25,1.3,n)}else{m.ar.rotation.x=-1.2;const b=grp(0,-.8,0,m.ar);cyl(.1,.16,0xd8402e,0,0,0,b)}n++})})}
  /* Rangerin steht am Feuer und erzählt */
  {const m=svR(R,FX+.4,FZ-3.3,0,3,{ranger:1});armSchwung(m,'ar',1.3,.45,1.1,0);armSchwung(m,'al',1.0,.35,.9,1.5)}
  /* Teleskop auf einem Dreibein, Kind schaut hindurch; dreht sich langsam */
  {const q=grp(6.4,0,-6.4,g);[0,2.094,4.189].forEach(a=>deStab(q,[Math.cos(a)*.9,0,Math.sin(a)*.9],[0,2.1,0],.05,0x4a4a4e));cyl(.15,.3,0x3a3a3e,0,2.15,0,q);const h=grp(0,2.35,0,q);const t=grp(0,0,0,h);t.rotation.x=-.85;cyl(.32,2.6,0xf4f4f0,0,.5,0,t,true);cyl(.34,.2,0x2a2a2e,0,1.8,0,t);cyl(.08,.3,0x2a2a2e,0,-.9,0,t);cyl(.06,.5,0xf4f4f0,.38,.9,0,t);
    bewegt(h,t2=>{h.rotation.y=Math.sin(t2*.2)*.15});R.k(6.4,-6.4,1);const k=svR(R,6.4,-4.9,Math.PI,8,{s:1});k.ar.rotation.x=-1.9;k.al.rotation.x=-1.7;k.kopf.rotation.x=.15}
  /* Sternkarte am Boden: dunkle Scheibe, Kreise, Kreuz des Südens und Orion */
  {const cx=-6.2,cz=-6.4;R.sch(cx,cz,2.7,0x1e2a4a,.11);[1.1,1.9,2.5].forEach((r,i)=>{const t=new THREE.Mesh(bwGeo('fsSK'+i,()=>new THREE.TorusGeometry(r,.025,4,40)),mat(0x8aa0c8));t.rotation.x=Math.PI/2;t.position.set(cx,.125,cz);g.add(t)});
    const S=[[[0,-.9],[0,-.3],[-.3,-.6],[.32,-.62],[.18,-.45]],[[.9,.6],[1.6,.5],[1.05,1.0],[1.15,1.05],[1.25,1.1],[.85,1.55],[1.65,1.5]]];S.forEach(st=>st.forEach((p,i)=>R.i('sph',cx+p[0],.13,cz+p[1],.09,.03,.09,i<2?0xfff4c0:0xf0e8a0,0)));
    [[[0,-.9],[0,-.3]],[[-.3,-.6],[.32,-.62]],[[.9,.6],[1.6,.5]],[[1.05,1.0],[1.25,1.1]],[[.9,.6],[1.05,1.0]],[[1.6,.5],[1.25,1.1]],[[1.05,1.0],[.85,1.55]],[[1.25,1.1],[1.65,1.5]]].forEach(l=>deStab(g,[cx+l[0][0],.13,cz+l[0][1]],[cx+l[1][0],.13,cz+l[1][1]],.015,0xc8d4f0));
    for(let i=0;i<14;i++){const a=i*2.4,r=.4+(i*37%20)/10;R.i('sph',cx+Math.cos(a)*r,.125,cz+Math.sin(a)*r,.05,.02,.05,0xe8ecf8,0)}
    const k=svMensch(cx+1,cz+2.4,-2.75,11,{s:1},g);k.bl.rotation.x=1.45;k.br.rotation.x=1.45;k.g.position.y=-.6;armSchwung(k,'ar',.9,.2,1.4,0);R.k(cx+1,cz+2.4,.5)}
  /* Laternen am Boden und auf Pfählen, Korb mit Feuerholz, Stapel Decken */
  {[[-3.2,-6.9],[3.3,-7.1],[-5.6,.4],[5.4,-.2]].forEach(p=>fsLaterne(g,p[0],0,p[1]));[[-8.6,-1.8],[8.6,-3]].forEach(p=>{const q=grp(p[0],0,p[1],g);cyl(.08,2.6,SVF.holzD,0,1.3,0,q,true);box(.7,.06,.06,SVF.holzD,.3,2.5,0,q);fsLaterne(q,.6,1.7,0);R.k(p[0],p[1],.3)});
    const w=grp(3.8,0,-8.6,g);cyl(.6,.6,0xc9a46a,0,.3,0,w,true);for(let i=0;i<5;i++){const c=cyl(.1,1.2,0x6a4a2a,(i%3-1)*.22,.75,(i>2?.12:-.1),w);c.rotation.z=Math.PI/2+.2*(i%2)}R.k(3.8,-8.6,.7);
    for(let i=0;i<4;i++)box(1.2,.18,.8,SVB[(i*3+2)%8],-3.8,.09+i*.18,-8.6,g,true);R.k(-3.8,-8.6,.8)}
  /* kleine Kuppelzelte für die Nacht unter den Sternen */
  [[-7.6,4.2,.7,0x3f8a4a],[-4.6,7.4,.35,0xe8822a]].forEach(t=>{const q=grp(t[0],0,t[1],g);q.rotation.y=t[2];sph(1.5,t[3],0,0,0,q,1,.85,1.1).castShadow=true;box(.9,1.0,.05,0x2a2a24,0,.5,1.56,q);sph(.62,dk(t[3],.8),0,.05,1.25,q,1,1.2,.5);[-.6,.6].forEach(x=>{const a=new THREE.Mesh(bwGeo('fsBogen',()=>new THREE.TorusGeometry(1.5,.03,4,16,Math.PI)),mat(0x3a3a3e));a.position.x=x;a.rotation.y=Math.PI/2;a.scale.y=.85;a.scale.x=1.1;q.add(a)});
    [[-1.7,0],[1.7,0],[0,-1.9]].forEach(p=>deStab(q,[p[0]*.6,1.0,p[1]*.6],[p[0],.04,p[1]],.015,0xe8e0c8));R.k(t[0],t[1],1.7)});
  /* zwei Kinder liegen auf Matten und zeigen in den Himmel */
  [[6.4,5.6,-.5,2],[8.6,3.6,-.8,9]].forEach((p,i)=>{const q=grp(p[0],0,p[1],g);q.rotation.y=p[2];box(1.3,.06,3,[0x2f6fb0,0xe05a8a][i],0,.12,0,q);sph(.3,0xf4f0e6,0,.25,-1.2,q,1.2,.5,.8);const w=grp(0,.55,1.2,q);w.rotation.x=-Math.PI/2;const m=svMensch(0,0,0,p[3],{s:1},w);armSchwung(m,'ar',1.6,.25,1.1,i*2);m.al.rotation.x=-.2;R.kasten(p[0],p[1],1.4,3.1,p[2])});
  /* Solarlämpchen am Weg */
  [[-2.9,6],[2.9,6],[-2.9,9],[2.9,9]].forEach(p=>{const q=grp(p[0],0,p[1],g);cyl(.05,.6,0x3a3a3e,0,.3,0,q);foLeucht(q,gSph,0xfff0b8,0,.68,0,.1);box(.22,.03,.22,0x1f3d78,0,.8,0,q);R.k(p[0],p[1],.25)});
  {const p=R.P(-9.2,-5.2);svAkazie(p[0],p[1],1);const q=R.P(9.6,-6.4);svAkazie(q[0],q[1],.9);const s=R.P(-9.8,2.6);svEuphorbie(s[0],s[1],.6)}
  {const p=R.P(0,-8);falter(p[0],p[1],3.4,2.2,4,0xf6d030)}
  fsRand(R,38,10.6,11.8,(x,z)=>Math.hypot(x+6.2,z+6.4)<3.4)}
function etappeFO(){[ortFsCamp,ortFsWaisenhaus,ortFsBallon,ortFsTierarzt,ortFsAussicht,ortFsSterne].forEach(f=>{try{f()}catch(e){console.error('Fehler in '+f.name+':',e)}})}
/* ---------- Teil gl.js ---------- */
/* ==================== Gebiet Grasland (6 Orte, Kürzel gl) ==================== */
/* Lokale Koordinaten je Ort: +z zeigt zum Stichweg (Eingang). Der Streifen |x|<2.5 vom Eingang bis etwa zur Mitte bleibt frei. Tiere schauen nach +x, Menschen nach +z. */
/* Drehung, damit ein Tier (schaut nach +x) von a nach b schaut; Drehung, damit ein Mensch (schaut nach +z) von a nach b schaut */
function glZu(ax,az,bx,bz){return Math.atan2(-(bz-az),bx-ax)}
function glBlick(ax,az,bx,bz){return Math.atan2(bx-ax,bz-az)}
/* stehendes Tier im Ort (lokal), lebendig, mit Hindernis kr */
function glTier(R,fn,o,lx,lz,rot,kr,s){const t=fn(R.g,o||{});t.position.set(lx,0,lz);t.rotation.y=rot||0;if(s)t.scale.setScalar(s);leben(t);const f=s||1;
  if(Array.isArray(kr))R.kasten(lx+Math.cos(rot)*kr[2]*f,lz-Math.sin(rot)*kr[2]*f,kr[0]*f,kr[1]*f,rot);else if(kr)R.k(lx,lz,kr*f);return t}
/* Tier läuft eine feste Runde (lokale Punkte); tief(x,z) gibt die Höhe (zum Waten im Wasser) */
function glZug(R,fn,o,pts,v,ph,s,tief){const B=bahn(pts),w=grp(0,0,0,R.g),t=fn(w,Object.assign({lauf:1},o||{}));if(s)t.scale.setScalar(s);leben(t);
  bewegt(w,tt=>{const p=B.at(tt*v+ph);w.position.set(p[0],tief?tief(p[0],p[1]):0,p[1]);w.rotation.y=Math.atan2(-p[3],p[2])});return{w,t}}
/* Ellipse als Punktliste (lokal) */
function glOval(cx,cz,rx,rz,n,a0){const P=[];for(let i=0;i<n;i++){const a=(a0||0)+i/n*6.283;P.push([cx+Math.cos(a)*rx,cz+Math.sin(a)*rz])}return P}
/* Rand eines Orts (wie anRand), frei(x,z) kann Stellen ausnehmen */
function glRand(R,n,r0,r1,frei){for(let i=0;i<n;i++){const a=i/n*6.283+i*.31,q=r0+(r1-r0)*((i*7)%10)/10,x=Math.cos(a)*q,z=Math.sin(a)*q;if(Math.abs(x)<3.4&&z>0)continue;if(frei&&!frei(x,z))continue;const p=R.P(x,z);
  if(i%4===0)svBusch(p[0],p[1],.75+(i%3)*.15);else if(i%4===1){svGras(p[0],p[1],1.4);svGras(p[0]+.7,p[1]+.3,1.1)}else if(i%4===2)R.i('sphT',x,.25,z,.55,.4,.48,[0xb4a088,0xa8947c][i%2],i);else svGras(p[0],p[1],1.7)}}
/* Grasbüschel verstreut in einem Kreisring (lokal), nicht im Eingangsstreifen */
function glGras(R,n,r0,r1,seed,frei){for(let i=0;i<n;i++){const a=i*2.39996+seed,q=r0+(r1-r0)*Math.sqrt(((i*.618+seed)%1)),x=Math.cos(a)*q,z=Math.sin(a)*q;if(Math.abs(x)<3&&z>R.r*.4)continue;if(frei&&!frei(x,z))continue;const p=R.P(x,z);svGras(p[0],p[1],.8+(i%4)*.25)}}
/* Staubwolke (durchscheinend, wogt) */
const GL_STAUB=new THREE.MeshLambertMaterial({color:0xd8c4a0,transparent:true,opacity:.38,depthWrite:false});
function glStaub(R,lx,lz,n,r,ph){const g=grp(lx,0,lz,R.g);for(let i=0;i<n;i++){const a=i*2.4+ph,q=(i%3)*r*.32,m=new THREE.Mesh(gSph,GL_STAUB);m.position.set(Math.cos(a)*q,.7+(i%3)*.45,Math.sin(a)*q);m.scale.set(r*.55,r*.32,r*.55);g.add(m)}
  bewegt(g,t=>{const s=1+Math.sin(t*.8+ph)*.16;g.scale.set(s,1+Math.sin(t*.6+ph)*.22,s);g.rotation.y=Math.sin(t*.15+ph)*1.2});return g}
/* Kuhreiher: kleiner weißer Reiher mit gelbem Schnabel; pick: pickt mit dem Kopf */
function glReiher(par,x,y,z,ry,s,pick){const g=grp(x,y,z,par);g.rotation.y=ry||0;g.scale.setScalar(s||1);sph(.2,0xf6f4ee,0,.62,0,g,1.4,.9,.9);sph(.12,0xf0e0b0,-.05,.74,0,g,1,.6,.8);box(.24,.04,.14,0xf2f0ea,-.3,.62,0,g);
  [-1,1].forEach(q=>{cyl(.018,.46,0x6a5a2a,0,.25,q*.07,g);box(.12,.02,.06,0x6a5a2a,.04,.02,q*.07,g)});const k=grp(.22,.72,0,g);cyl(.05,.24,0xf6f4ee,0,.1,0,k);const h=grp(0,.24,0,k);sph(.08,0xf6f4ee,0,0,0,h);sph(.07,0xf0d8a0,-.02,.03,0,h,1,.7,1);const sn=cone(.025,.16,0xf0c030,.12,-.01,0,h);sn.rotation.z=-Math.PI/2;[-1,1].forEach(q=>sph(.018,0x1a1410,.04,.03,q*.06,h));
  if(pick){const ph=x*1.3+z;bewegt(k,t=>{k.rotation.z=-Math.max(0,Math.sin(t*2.2+ph))*1.1})}return g}
/* kleine Vögel kreisen (eine Gruppe, die sich dreht) */
function glVoegel(R,lx,lz,r,y,n,col,v){const g=grp(lx,y,lz,R.g);for(let i=0;i<n;i++){const a=i/n*6.283,b=grp(Math.cos(a)*r*(1+(i%2)*.25),(i%3)*.5,Math.sin(a)*r,g);b.rotation.y=-a;sph(.12,col,0,0,0,b,1.3,.7,.8);[-1,1].forEach(q=>{const f=box(.18,.03,.42,dk(col,.8),0,.03,q*.24,b);f.rotation.x=q*.3})}
  bewegt(g,t=>{g.rotation.y=t*v;g.position.y=y+Math.sin(t*.7)*.4});return g}
/* abgebrochener Ast am Boden (lokal) */
function glAst(R,lx,lz,l,ry){const g=grp(lx,0,lz,R.g);g.rotation.y=ry;deStab(g,[-l/2,.12,0],[l/2,.18,0],.09,0x7a6248);deStab(g,[0,.15,0],[l*.35,.2,l*.3],.05,0x7a6248);deStab(g,[-l*.2,.13,0],[-l*.45,.18,-l*.25],.04,0x7a6248);return g}
/* Grundfarben der Giraffe (für die trinkende Giraffe nachgebaut) */
const GL_GIR={f:0xe8c07a,b:0xf2dcae,h:3.4,bl:1.25,bh:.78,bw:.56,lr:.15,huf:0x2a2018,bf:0xeed4a0,nl:3.6,nr:.34,hr:.42,hl:1.75,sc:0xd8a870,ohr:[.9,'spitz'],sl:1.6,sq:0x2a1a10,tempo:3};
/* Giraffe trinkt: Vorderbeine weit gespreizt, Körper vorn tiefer, Hals bis zum Wasser */
const glGiraffeTrinkt=automerge(function(par){const S=0x8a5228,L=3.4+.78*.35;return svVier(par,Object.assign({},GL_GIR,{na:2.22,ht:.95,grasen:0,
  x:(g,k,kh,nk,tl)=>{svFlecken(k,1.25,.78,.56,0,3.4+.78*.55,S,26,.24,.3);for(let i=0;i<16;i++){const y=.3+i*.21,a=i*2.4;sph(.13,S,Math.cos(a)*.33,y,Math.sin(a)*.33,nk,.5,1.1,.5)}for(let i=0;i<12;i++)box(.1,.24,.08,0x7a4a22,-.32,.3+i*.28,0,nk);
    [-1,1].forEach(z=>{cyl(.05,.36,0x8a5a2a,-.06,.5,z*.13,kh);sph(.08,0x2a1a10,-.06,.7,z*.13,kh)});
    k.children.forEach(c=>{if(c.isGroup&&c.position.x>.5&&Math.abs(c.position.y-L)<.01)c.rotation.x=(c.position.z>0?1:-1)*.46});k.rotation.z=-.24;k.position.set(.02,-.19,0)}}))});
/* Nashorn mit Hautfalten und zwei Hörnern; band: Halsband mit Sender */
function glNashornX(band){return(g,k,kh,nk,tl)=>{const D=0x7a7672;[-1.2,1.1].forEach(x=>{const c=cyl(.92,.06,D,x,1.2+.55,0,k);c.rotation.x=Math.PI/2;c.scale.z=1.05});const a=cone(.24,1.1,0x5a5048,1.15,.35,0,kh);a.rotation.z=-.42;const b=cone(.15,.5,0x5a5048,.55,.62,0,kh);b.rotation.z=-.2;
  if(band){const t=new THREE.Mesh(bwGeo('glBand',()=>new THREE.TorusGeometry(.7,.1,6,18)),mat(0x3a3a3e));t.rotation.x=Math.PI/2;t.position.y=.02;nk.add(t);box(.26,.34,.36,0x2a2a2e,.74,-.02,0,nk);cyl(.025,.5,0x2a2a2e,.8,.3,.1,nk)}}}
/* Straußenei */
function glEi(par,x,z,ry,s){const e=sph(.2*(s||1),0xf4eedc,x,.17*(s||1),z,par,1.25,.95,.95);e.rotation.y=ry;return e}
/* Feder am Boden */
function glFeder(par,x,z,ry,col){const f=grp(x,.1,z,par);f.rotation.y=ry;sph(.32,col,0,0,0,f,1,.08,.38);box(.62,.02,.03,0xe8e0d0,0,.03,0,f);return f}

/* ---------- Giraffenhain mit Schirmakazien: hohe Akazien, Giraffen fressen oben, Mutter mit Kalb, eine trinkt mit gespreizten Beinen, eine läuft, Rangerin mit Kindern ---------- */
function ortGiraffenhain(){const R=rahmen('Giraffenhain mit Schirmakazien'),g=R.g;
  R.sch(0,0,15.6,0xc9b262,.04);R.sch(-4,-5,10,0xbfa95a,.08);R.sch(9.4,4.4,3.6,0x9a7a52,.12);
  /* Schirmakazien; Schatten der Kronen */
  const A=[[-11,-6,.97],[10.5,-8,1.0],[12.6,-.6,.95],[-12,5,1.3],[-3.2,-14.6,1.4],[13,7,.55]];A.forEach(a=>{const p=R.P(a[0],a[1]);svAkazie(p[0],p[1],a[2]);R.i('rund',a[0]+1,.1,a[1]+1,a[2]*3.6,.04,a[2]*3.2,0xb09a52)});
  /* Giraffe frisst oben in der linken Akazie, Madenhacker auf dem Rücken */
  {const t=glTier(R,svGiraffe,{},-4.2,-6,Math.PI,1.7);[[-4.4,-5.85],[-3.7,-6.1]].forEach((p,i)=>{const b=grp(p[0],4.55,p[1],g);b.rotation.y=Math.PI*.2*i;sph(.13,0x7a5a3a,0,0,0,b,1.4,.8,.8);sph(.08,0x7a5a3a,.16,.06,0,b);sph(.03,0xd8302a,.25,.05,0,b,1.5,.6,.6)})}
  /* Mutter mit Kalb an der rechten Akazie; das Kalb trinkt bei der Mutter */
  {glTier(R,svGiraffe,{},3.6,-7.8,0,1.7);glTier(R,svGiraffe,{grasen:0},2.5,-5.6,-.25,1.6,.55)}
  /* Giraffe trinkt an der Pfütze: Vorderbeine gespreizt */
  {const w=mesh(gDisc,WASSER,9.6,.1,4.4,2.3,.18,1.8,g);w.receiveShadow=true;mesh(gDisc,0x6a9ad0,9.3,.12,4.6,1.4,.18,1,g);
    for(let i=0;i<14;i++){const a=i/14*6.283;if(Math.abs(Math.atan2(Math.sin(a-Math.PI),Math.cos(a-Math.PI)))<.5)continue;R.i('sphT',9.6+Math.cos(a)*2.6,.14,4.4+Math.sin(a)*2.1,.3+(i%3)*.08,.16,.26,[0x8a6a48,0x7a5c3e][i%2],a)}
    const t=glGiraffeTrinkt(g);t.position.set(6.4,0,4.4);leben(t);R.k(6.1,4.4,1.7);R.k(9.6,4.4,1.6);
    for(let i=0;i<5;i++)anSpur(g,'giraffe',7.6+i*.5,.13,6.4-(i%2)*.6,.45,true,0x6a5038)}
  /* Zebras grasen gern bei den Giraffen (die Giraffen sehen Gefahren früh) */
  glTier(R,svZebra,{},8.4,-2.2,2.6,1.4);glTier(R,svZebra,{},-8.6,1.6,.5,1.4);
  /* eine Giraffe läuft langsam hinten durch den Hain */
  {const P=glOval(-1,-11.6,6.4,1.25,12,0);glZug(R,svGiraffe,{tempo:2.4},P,.75,0)}
  /* Rangerin erzählt, Kinder zeigen nach oben, ein Gast fotografiert */
  {const f=svR(R,-6.6,7.2,glBlick(-6.6,7.2,-4.2,-6),0,{ranger:1});armSchwung(f,'ar',2.5,.2,1.2,0);
    const k1=svR(R,-4.9,8.7,glBlick(-4.9,8.7,-6,-6)-.2,5,{s:1,ruck:SVB[1]});k1.ar.rotation.x=-2.8;const k2=svR(R,-8.3,8.4,glBlick(-8.3,8.4,-4,-6),8,{s:1,ruck:SVB[3]});armSchwung(k2,'al',2.7,.35,3,1);
    const c=svR(R,-9.6,5.6,glBlick(-9.6,5.6,-5,-5),12,{gast:1});const ka=grp(0,-.72,.3,c.ar);box(.4,.28,.22,0x2a2a2e,0,0,0,ka);cyl(.1,.2,0x3a3a3e,0,0,.18,ka).rotation.x=Math.PI/2;c.ar.rotation.x=-2.1;c.al.rotation.x=-1.9;
    const k3=svR(R,-7.6,9.8,glBlick(-7.6,9.8,3.6,-7.8),2,{s:1});k3.al.rotation.x=-1.4}
  /* Kleinteile: abgebrochene Äste, Schoten, Steine, Termitenhügel, Grasbüschel */
  [[-8,-1.5,2.6,.4],[5.2,-2.6,2.2,-.7],[-1.5,-9,1.8,1.2],[12,-5,2,2]].forEach(a=>glAst(R,a[0],a[1],a[2],a[3]));
  for(let i=0;i<22;i++){const a=i*2.4,q=2+(i%5)*.9,c=i<11?[-11,-6]:[10.5,-8];const x=c[0]+Math.cos(a)*q,z=c[1]+Math.sin(a)*q;if(x*x+z*z>14.5*14.5)continue;R.i('box',x,.1,z,.38,.05,.1,[0x8a6a3a,0x9a7a4a][i%2],a)}
  {const p=R.P(-12.8,-1.6);svTermiten(p[0],p[1],.75)}svFels(R.P(13.2,4.6)[0],R.P(13.2,4.6)[1],1.1);
  glVoegel(R,10.5,-8,2.2,8.6,3,0x3a3a40,.9);glVoegel(R,-11,-6,1.8,7.8,2,0x8a6a3a,-1.1);
  glGras(R,40,3,14.4,.3,(x,z)=>Math.hypot(x-9.6,z-4.4)>3.2&&Math.hypot(x-6.4,z-4.4)>2.2&&Math.hypot(x+4.2,z+6)>2.4&&Math.hypot(x-3.6,z+7.8)>2.4&&!(z<-9.6&&z>-13.6&&Math.abs(x+1)<8));
  glRand(R,42,14.2,15.6)}

/* ---------- Gazellen- und Antilopenwiese: Thomson-Gazellen und Impalas, Prellsprünge, Jungtiere, Impala-Bock, eine Gruppe rennt, Forscherin zählt ---------- */
function ortGazellenwiese(){const R=rahmen('Gazellen- und Antilopenwiese'),g=R.g;
  R.sch(0,0,14.6,0xc4b864,.04);R.sch(-3,-3,9.2,0xb2b05a,.08);R.sch(6,-4,6.4,0xbcb462,.12);
  /* kurzes, frisch gewachsenes Gras (Gazellen mögen es kurz) */
  for(let i=0;i<70;i++){const a=i*2.39996,q=1.5+12.5*Math.sqrt(((i*.618)%1)),x=Math.cos(a)*q,z=Math.sin(a)*q;if(Math.abs(x)<3&&z>5)continue;R.i('con',x,.32,z,.16,.5,.16,[0xa8b058,0x9aa64e,0xb8b862][i%3],a)}
  /* Impalas (Weibchen ohne Hörner) grasen, ein Jungtier, der Bock mit leierförmigen Hörnern schaut */
  [[-9,-2,.3],[-7,-6.2,-.5],[-11,-7.6,.9],[-6.4,1.2,2.8],[-10.6,2.6,-.4]].forEach((p,i)=>glTier(R,svAntilope,{art:'impala',bock:false},p[0],p[1],p[2],.9));
  glTier(R,svAntilope,{art:'impala',bock:false},-8.2,-.2,.1,.9,.6);
  glTier(R,svAntilope,{art:'impala',grasen:0},-3.8,-4.2,-.2,1);
  /* Thomson-Gazellen: schwarzer Seitenstreifen; drei machen Prellsprünge (steife Beine, alle vier zugleich) */
  [[10.4,-4.6,2.6],[3.8,-1.2,-2.4],[11.2,-8.4,1.2],[7.6,2.6,3.3]].forEach(p=>glTier(R,svAntilope,{art:'gazelle'},p[0],p[1],p[2],.7));
  glTier(R,svAntilope,{art:'gazelle',bock:false},9.2,.8,2.4,.7,.6);glTier(R,svAntilope,{art:'gazelle',bock:false},2.6,-2.6,-.8,.7,.6);
  [[5,-4.4,0],[8.2,-1.2,2.1],[6.4,-7.4,4.2]].forEach((p,i)=>{const w=grp(p[0],0,p[1],g),t=svAntilope(w,{art:'gazelle',grasen:0});t.rotation.y=.4+i*1.9;leben(t);w.userData.fahrt=1;R.k(p[0],p[1],.7);
    bewegt(w,tt=>{const s=Math.sin(tt*2.7+p[2]);w.position.y=Math.max(0,s)*1.5;w.rotation.z=s*.08})});
  /* drei Impalas rennen hinten im Kreis */
  {const P=glOval(0,-11.2,7.4,1.6,14,0);for(let i=0;i<3;i++)glZug(R,svAntilope,{art:'impala',bock:i===0?true:false,tempo:11},P,2.6,i*3.1)}
  /* Strauchwerk und Dornbüsche, ein Termitenhügel, Gabelracke auf dem Busch */
  [[-12,4,1.1],[12.2,1.6,1],[-12.8,-3.6,.9],[11,-1.8,.7],[-2.6,5.8,.8],[4.6,6.6,.7]].forEach(b=>{const p=R.P(b[0],b[1]);svBusch(p[0],p[1],b[2]);for(let i=0;i<3;i++)R.i('sph',b[0]+Math.cos(i*2)*1.2*b[2],.35,b[1]+Math.sin(i*2)*1.1*b[2],.55,.4,.5,[0x7a8a4a,0x8a9a52][i%2],i)});
  {const p=R.P(1.6,-7.4);svTermiten(p[0],p[1],.8)}
  {const b=grp(-12,1.55,4,g);sph(.16,0x5a8ad0,0,0,0,b,1.3,1,.9);sph(.1,0xc8a0c8,.12,-.02,0,b,1,1.2,1);sph(.08,0x5aa0a0,.22,.1,0,b);box(.4,.03,.1,0x2a4a8a,-.28,-.04,0,b)}
  /* Forscherin zählt die Tiere: Hocker, Klemmbrett, Fernrohr auf dem Dreibein */
  {const q=grp(8.6,0,8.4,g);q.rotation.y=-2.7;cyl(.32,.06,0x3a5a7a,0,.66,0,q);[[-.2,-.2],[.2,-.2],[0,.2]].forEach(p=>deStab(q,[p[0],0,p[1]],[0,.65,0],.03,0x4a4a4e));
    const m=svMensch(0,0,0,9,{sitzt:1,y:.67,weste:0x3f8a4a},q);m.al.rotation.x=-1.2;const k=grp(0,-.75,.25,m.al);box(.5,.62,.04,0xf6f2e6,0,0,.1,k);armSchwung(m,'ar',1.2,.25,2.2,0);
    const f=grp(0,0,1.4,q);[[-.25,-.2],[.25,-.2],[0,.25]].forEach(p=>deStab(f,[p[0],0,p[1]],[0,1.5,0],.03,0x3a3a3e));const r=cyl(.12,.9,0x2a4a3a,0,1.65,0,f);r.rotation.x=1.3;bewegt(f,t=>{f.rotation.y=Math.sin(t*.4)*.5});R.k(8.6,8.4,.7);R.k(8.6+Math.sin(-2.7)*1.4,8.4+Math.cos(-2.7)*1.4,.4)}
  glVoegel(R,-4,-8,3,6.5,4,0x2a2a30,.7);
  glGras(R,24,6,13.6,.7,(x,z)=>!(z<-9&&z>-13.4&&Math.abs(x)<8.4));
  glRand(R,40,13.2,14.6)}

/* ---------- Straußenfamilie mit Nest: Bodennest mit großen Eiern, Henne brütet, Hahn wacht, zweite Henne führt die Küken, Federn, Gäste schauen zu ---------- */
function ortStraussennest(){const R=rahmen('Straußenfamilie mit Nest'),g=R.g;
  R.sch(0,0,12.6,0xd2bc78,.04);R.sch(-1,-4,3.4,0xc8a870,.08);R.sch(-1,-4,2.3,0xb89462,.12);
  /* Nestmulde mit Sandwall, Eier in der Mulde und am Rand */
  for(let i=0;i<16;i++){const a=i/16*6.283;R.i('sphT',-1+Math.cos(a)*2.5,.12,-4+Math.sin(a)*2.5,.75,.3,.55,[0xd2bc80,0xc8ae7a][i%2],a+1.57)}
  [[.4,-3.1],[-2.2,-3.2],[-.2,-5.6],[-2.4,-5],[1,-4.6],[-1.8,-2.6],[.6,-2.4],[-1.2,-6]].forEach((p,i)=>glEi(g,p[0],p[1],i*.8,1));
  {const h=svStrauss(g,{henne:1});h.position.set(-1,-1.42,-4.1);h.rotation.y=-.5;leben(h);R.k(-1,-4,2.7)}
  /* Hahn (schwarz-weiß) wacht neben dem Nest */
  glTier(R,svStrauss,{},3.4,-6.6,2.4,1.1);
  /* zweite Henne führt fünf Küken im Kreis, die Küken laufen hinterher */
  {const P=glOval(-6.4,1.6,3.1,2.1,14,0);glZug(R,svStrauss,{henne:1},P,.75,0);for(let i=0;i<5;i++)glZug(R,svStrauss,{henne:1},P,.75,-1.9-i*.95,.27)}
  /* Federn liegen herum */
  [[2,-2,.4,0xf2efe6],[-3.6,-1.6,1.2,0x1e1e22],[1.6,-7.4,2.6,0xf2efe6],[-4.2,-6,.9,0xa89886],[4.6,-4,1.9,0x1e1e22],[-2.6,.4,2.2,0xf2efe6],[5.2,-8.4,.2,0x1e1e22]].forEach(f=>glFeder(g,f[0],f[1],f[2],f[3]));
  /* Akazie spendet dem Hahn Schatten, Dornbüsche, Spuren mit zwei Zehen (der Strauß hat nur zwei) */
  {const p=R.P(7.4,-6.4);svAkazie(p[0],p[1],.95);R.i('rund',7.4,.1,-5.6,3.2,.04,2.8,0xbca060)}
  [[-8.4,-6.4,.9],[9.4,1.2,.8],[-4.6,-9.6,.75]].forEach(b=>{const p=R.P(b[0],b[1]);svBusch(p[0],p[1],b[2])});
  {for(let i=0;i<6;i++){const q=grp(4.4+i*.75,.05,-1.2+(i%2)*.5,g);q.rotation.y=.1;box(.5,.02,.13,0x9a7a52,0,0,0,q);const k=box(.28,.02,.1,0x9a7a52,-.05,0,.14,q);k.rotation.y=-.35}}
  /* Rangerin und zwei Gäste schauen mit Ferngläsern zum Nest, ein Kind flüstert */
  {const a=svR(R,5.8,3.4,glBlick(5.8,3.4,-1,-4),4,{ranger:1,funk:1});const b=svR(R,7.4,4.8,glBlick(7.4,4.8,-1,-4),6,{gast:1,fernglas:1});const c=svR(R,4.4,5.2,glBlick(4.4,5.2,3.4,-6.6),11,{gast:1,s:1,ruck:SVB[5]});armSchwung(c,'ar',2.4,.3,2.6,0);
    const d=svR(R,8.8,2.6,glBlick(8.8,2.6,-1,-4),10,{gast:1,fernglas:1})}
  /* Leopardschildkröte kriecht langsam vorbei */
  {const B=bahn(glOval(3.6,.6,1.6,.9,10,0)),w=grp(0,0,0,g);sph(.45,0xc8a868,0,.3,0,w,1.2,.75,1);for(let i=0;i<7;i++){const a=i*.9;sph(.12,0x3a2a1a,Math.cos(a)*.3,.55,Math.sin(a)*.28,w,1,.4,1)}sph(.15,0xb89a68,.6,.22,0,w);[[.3,.3],[.3,-.3],[-.3,.3],[-.3,-.3]].forEach(p=>cyl(.08,.2,0xb89a68,p[0],.1,p[1],w));
    bewegt(w,t=>{const p=B.at(t*.12);w.position.set(p[0],0,p[1]);w.rotation.y=Math.atan2(-p[3],p[2])})}
  glGras(R,26,4,12.2,.2,(x,z)=>Math.hypot(x+1,z+4)>3.2&&Math.hypot(x+6.4,z-1.6)>4.2&&Math.hypot(x-6.4,z-4)>2.8&&Math.hypot(x-3.6,z-.6)>2.2);
  glRand(R,36,11.4,12.8)}

/* ---------- Büffelherde: große Herde Kaffernbüffel, Bulle mit Hornschild, Kälber, Kuhreiher, Schlammsuhle, Staub ---------- */
function ortBueffelherde(){const R=rahmen('Büffelherde'),g=R.g;
  R.sch(0,0,14.6,0xc2ae62,.04);R.sch(0,-4,9.8,0xb09c58,.08);
  /* Schlammsuhle mit liegendem Büffel, Hufspuren */
  R.sch(-8.6,3.6,3.2,0x6a5038,.12);R.sch(-8.8,3.4,2.1,0x5a4230,.16);
  {const t=glTier(R,svBueffel,{liegt:1},-8.8,3.4,.4,1.8);[[-9.4,2.8],[-8.2,4.2],[-10,3.8]].forEach(p=>sph(.35,0x6a5038,p[0],1.1,p[1],g,1.3,.4,1));
    const S=grp(0,.17,0,g);for(let i=0;i<8;i++){const a=i*.8;anSpur(S,'nashorn',-8.6+Math.cos(a)*2.6,0,3.6+Math.sin(a)*2.4,.42,true,0x4a3424)}}
  /* der Bulle mit dem schweren Hornschild steht vorn */
  glTier(R,svBueffel,{grasen:0},3.8,-1.2,-.15,[4.4,1.6,.4],1.12);
  /* Kühe der Herde grasen, Kälber dicht bei den Müttern */
  [[-4.6,-3,.3],[-10.4,-3.4,-.4],[6.6,-5,2.9],[10.4,-.4,3.4],[-4.2,-8.2,.1],[4.8,-8.4,-.3],[-9.4,-7.8,.9],[10.6,-7.2,2.5]].forEach(p=>glTier(R,svBueffel,{},p[0],p[1],p[2],[4.4,1.6,.4]));
  [[-5.8,-.6,.6],[8.2,-2.8,2.8],[9.8,-4.4,2.7]].forEach(p=>glTier(R,svBueffel,{},p[0],p[1],p[2],[4.4,1.6,.4],.52));
  /* vorn ruhen zwei Büffel und kauen wieder (Wiederkäuer) */
  glTier(R,svBueffel,{liegt:1},6.8,4.6,2.6,[4.2,1.8,.3]);glTier(R,svBueffel,{liegt:1},-3.4,4.8,.5,[4.2,1.8,.3],.8);glReiher(g,5.6,0,6.6,2,1,true);glReiher(g,-1.8,0,6.4,-.5,1,true);
  /* hinten ziehen zwei Büffel und ein Kalb weiter, es staubt */
  {const P=glOval(0,-11.8,7.4,1.3,14,Math.PI);[0,1,2].forEach(i=>glZug(R,svBueffel,{tempo:3},P,.8,i*5.2,i===2?.52:1));glStaub(R,-4,-13,6,3.2,0);glStaub(R,4.6,-12.6,5,2.8,2)}
  /* Kuhreiher: auf den Rücken und zwischen den Beinen (sie fangen aufgescheuchte Insekten) */
  [[-4.6,-3,2.5],[6.6,-5,2.5],[-4.2,-8.2,2.5]].forEach((p,i)=>glReiher(g,p[0]-.3,p[2],p[1]+.1,i,1,false));
  [[-3,-1.6,1],[-.8,-3.4,2],[5,-3.6,.5],[8.6,-.4,2.6],[-8,-6.4,1.4],[1.6,-9.4,.3],[-11,-6.6,.8]].forEach((p,i)=>glReiher(g,p[0],0,p[1],p[2],1,i%2===0));
  /* Madenhacker auf dem Bullen, Dornbüsche und Akazien am Rand, Grasbüschel */
  {const b=grp(3.5,2.98,-1.2,g);sph(.13,0x7a5a3a,0,0,0,b,1.4,.8,.8);sph(.03,0xd8302a,.24,.04,0,b,1.5,.6,.6)}
  [[-12.4,-6,1],[12.4,-4,.9],[11.6,4.4,1.15]].forEach((a,i)=>{const p=R.P(a[0],a[1]);if(i<2)svAkazie(p[0],p[1],a[2]);else svBaobab(p[0],p[1],.55)});
  [[-3,7.6,.8],[6.4,6.2,.9],[-6,9.4,.7]].forEach(b=>{const p=R.P(b[0],b[1]);svBusch(p[0],p[1],b[2])});
  glVoegel(R,0,-4,4,7,5,0xf4f2ec,.5);
  glGras(R,30,9.4,13.8,.4,(x,z)=>Math.hypot(x+8.6,z-3.6)>3.6&&!(z<-9.8&&Math.abs(x)<8.4));
  glRand(R,40,13.2,14.6)}

/* ---------- Schutzgebiet der Nashörner: Breitmaulnashörner (Mutter mit Kalb), Nashorn mit Sender-Halsband am Futterplatz, Wasserstelle, Kamerafalle, Rangerin und Ranger zu Fuß ---------- */
function ortNashornSchutz(){const R=rahmen('Schutzgebiet der Nashörner'),g=R.g;
  R.sch(0,0,14.6,0xc4b066,.04);R.sch(-8,-1,4.2,0x8a6a48,.08);
  /* Wasserstelle mit Schlammrand */
  {const w=mesh(gDisc,WASSER,-8,.1,-1,2.8,.18,2.4,g);w.receiveShadow=true;mesh(gDisc,0x6a9ad0,-8.3,.12,-.8,1.6,.18,1.3,g);for(let i=0;i<18;i++){const a=i/18*6.283;R.i('sphT',-8+Math.cos(a)*3.3,.12,-1+Math.sin(a)*2.9,.34+(i%3)*.1,.16,.3,[0x7a5c3e,0x8a6a48,0x9a8a74][i%3],a)}R.k(-8,-1,2.9);
    for(let i=0;i<3;i++)anSpur(g,'nashorn',-4.8+i*.5,.1,-2.6-i*1.5,.42,true,0x9a7a52)}
  /* Mutter mit Kalb grasen hinten; das Kalb bleibt dicht bei der Mutter */
  {glTier(R,svNashorn,{x:glNashornX(false)},-2.6,-7.6,Math.PI+.15,2.1);glTier(R,svNashorn,{x:glNashornX(false),grasen:.2},-5.4,-9.4,Math.PI-.2,1.9,.52);
    [[-3.2,-7.4],[-1.8,-7.9]].forEach(p=>{const b=grp(p[0],2.42,p[1],g);sph(.12,0x7a5a3a,0,0,0,b,1.4,.8,.8);sph(.03,0xd8302a,.22,.04,0,b,1.5,.6,.6)})}
  /* Nashorn mit Sender-Halsband frisst am Futterplatz (Heuraufe mit Luzerne) */
  {glTier(R,svNashorn,{x:glNashornX(true),grasen:.9},4,-4.6,.08,2.1);
    const q=grp(8.4,0,-5,g);q.rotation.y=Math.PI/2;[[-1.6,-.5],[1.6,-.5],[-1.6,.5],[1.6,.5]].forEach(p=>cyl(.1,2,SVF.holzD,p[0],1,p[1],q,true));box(3.4,.12,1.2,SVF.holz,0,1.9,0,q);for(let i=0;i<9;i++){const s=box(.07,1.2,.07,SVF.holz,-1.5+i*.375,1.3,-.45,q);s.rotation.x=.35}box(3.2,.9,.9,0xa8a050,0,1.35,-.05,q);box(3.3,.1,.2,SVF.holzD,0,.7,-.5,q);
    sph(.9,0x9a9a4a,-.4,.15,-.95,q,1.4,.3,.9);for(let i=0;i<3;i++)box(1.2,.7,.8,0xc8b860,2.6,.35+i*.7*(i<2?1:0),-1.2+(i===2?1:0),q,true);R.kasten(8.4,-5,1.6,3.8,0);R.kasten(7.7,-7.6,2.4,1.1,0)}
  /* Akazie mit Kamerafalle am Stamm (schaut zur Wasserstelle und zum Futterplatz), zweite Kamerafalle an einem Pfahl */
  {const p=R.P(10.6,1.2);svAkazie(p[0],p[1],1);const c=grp(10.17,1.15,.94,g);c.rotation.y=glZu(10.6,1.2,2,-4);box(.34,.5,.3,0x4e5a36,0,0,0,c);cyl(.08,.06,0x1a1a1e,.18,.06,0,c).rotation.z=Math.PI/2;box(.06,.08,.12,0xd03028,.18,-.15,.08,c);box(.04,.12,.72,0x2a2a2e,-.02,0,0,c);
    const s=grp(-11.2,0,-5.6,g);cyl(.1,1.6,SVF.holzD,0,.8,0,s,true);const k=grp(.14,1.3,0,s);k.rotation.y=glZu(-11.2,-5.6,-8,-1)+0;box(.3,.46,.28,0x4e5a36,.06,0,0,k);cyl(.07,.06,0x1a1a1e,.22,.05,0,k).rotation.z=Math.PI/2;R.k(-11.2,-5.6,.3)}
  /* Schutzzaun hinten (Pfosten und Drähte) */
  {let pa=null;for(let i=0;i<=12;i++){const a=Math.PI*1.12+i/12*Math.PI*.76,x=Math.cos(a)*14,z=Math.sin(a)*14;cyl(.1,2.2,SVF.holzD,x,1.1,z,g,true);if(pa){[.6,1.2,1.8].forEach(y=>deStab(g,[pa[0],y,pa[1]],[x,y,z],.02,0x8a8a8a));R.linie(pa[0],pa[1],x,z,.2)}pa=[x,z]}}
  /* Rangerin funkt, Ranger beobachtet mit dem Fernglas, ein Ranger geht Streife */
  {const a=svR(R,-4.4,5,glBlick(-4.4,5,-2.6,-7.6),1,{ranger:1,funk:1});const b=svR(R,-6.6,6.6,glBlick(-6.6,6.6,4,-4.6),3,{ranger:1,fernglas:1,hut:0});
    svLaeufer(R,[[6.4,9.4],[11.6,4.6]],.9,0,6,{ranger:1});const n=svR(R,-9.4,8,glBlick(-9.4,8,-8,-1),9,{ranger:1,weste:0xe8822a});n.ar.rotation.x=-1.2;const nb=grp(0,-.78,.28,n.ar);box(.36,.48,.04,0x2a2a2e,0,0,0,nb)}
  /* Kleinteile: Futterschubkarre, Wasserkanister, Steine, Büsche */
  {const q=grp(11.4,0,-1.6,g);q.rotation.y=.5;box(1.3,.5,.9,0x3a7a4a,0,.7,0,q,true);cyl(.25,.12,0x24242a,.8,.25,0,q).rotation.x=Math.PI/2;[-1,1].forEach(z=>{deStab(q,[-.6,.5,z*.35],[-1.4,.75,z*.45],.04,0x8a8a8a);cyl(.04,.4,0x8a8a8a,-.4,.2,z*.35,q)});sph(.5,0xa8a050,0,1.05,0,q,1.2,.4,.8);R.k(11.4,-1.6,.9)}
  [[-12,2.6,.9],[-11.4,-8.4,1],[12.6,-6,.8],[3.8,-11.6,.8]].forEach(b=>{const p=R.P(b[0],b[1]);svBusch(p[0],p[1],b[2])});{const p=R.P(-12.4,6);svEuphorbie(p[0],p[1],.75)}
  glVoegel(R,-8,-1,2.4,5.5,3,0x3a3a40,-.8);
  glGras(R,30,4,13.2,.9,(x,z)=>Math.hypot(x+8,z+1)>4&&Math.hypot(x-8.4,z+5)>2.6&&Math.hypot(x-4,z+4.6)>2.6&&Math.hypot(x+2.6,z+7.6)>2.6&&Math.hypot(x+5.4,z+9.4)>1.8&&!(x>5.8&&z>3.8));
  glRand(R,40,13.6,14.6)}

/* ---------- Furt der großen Tierwanderung: eigener breiter Bach, Furt aus Steinen, Gnus und Zebras ziehen in einer langen Kette hindurch, Spritzer, Staub, Krokodil ruht am anderen Ufer, Jeep mit Gästen ---------- */
/* Mittellinie und halbe Breite des Bachs (lokal); Ende links bei x = -10.5, rechts bei x = 13.4 */
function glBachZ(x){return -2+.8*Math.sin(x*.25)}
function glBachW(x){const f=Math.min(1,(x+10.5)/2.6,(13.4-x)/2.4);return f<=0?0:3*Math.sqrt(f)}
function glBachForm(plus){const s=new THREE.Shape(),L=[],Rr=[];for(let x=-10.5-plus;x<=13.4+plus+.01;x+=.5){const xx=Math.min(13.4,Math.max(-10.5,x)),w=glBachW(xx)+plus;L.push([x,glBachZ(xx)-w]);Rr.push([x,glBachZ(xx)+w])}
  const P=L.concat(Rr.reverse());P.forEach((p,i)=>{if(i)s.lineTo(p[0],-p[1]);else s.moveTo(p[0],-p[1])});const G=new THREE.ShapeGeometry(s);G.rotateX(-Math.PI/2);return G}
function ortTierwanderung(){const R=rahmen('Furt der großen Tierwanderung'),g=R.g;
  R.sch(0,0,15.6,0xc4ae66,.04);
  /* Bach: Schlammufer, Wasser, hellere Strömung in der Mitte */
  mesh(glBachForm(1.3),0x7a6044,0,.08,0,1,1,1,g).receiveShadow=true;mesh(glBachForm(0),WASSER,0,.19,0,1,1,1,g).receiveShadow=true;
  {const s=new THREE.Shape();for(let i=0;i<=40;i++){const x=-8+i*.5,w=glBachW(x)*.35;if(i)s.lineTo(x,-(glBachZ(x)-w));else s.moveTo(x,-(glBachZ(x)-w))}for(let i=40;i>=0;i--){const x=-8+i*.5,w=glBachW(x)*.35;s.lineTo(x,-(glBachZ(x)+w))}const G=new THREE.ShapeGeometry(s);G.rotateX(-Math.PI/2);mesh(G,0x6a9ad0,0,.21,0,1,1,1,g)}
  /* Wellen ziehen mit der Strömung (nach Westen) */
  for(let i=0;i<6;i++){const w=grp(0,.23,0,g),x0=-7+i*3.4;box(.9,.02,.12,0xa8c8f0,0,0,0,w);box(.6,.02,.1,0xa8c8f0,.3,0,.5,w);bewegt(w,t=>{const u=t*.8+x0+20,x=12-(u-Math.floor(u/22)*22);w.position.set(x,.23,glBachZ(x)+(i%3-1)*.9)})}
  /* Furt aus flachen Steinen: die Spielfigur geht trocken hinüber */
  for(let i=0;i<10;i++){const z=2.4-i*.92,x=4+(i%2?.3:-.25)+Math.sin(i*1.7)*.15;R.i('rund',x,.17,z,1.22,.34,1.08,[0x9e9482,0xb0a690,0x8e8474][i%3],i)}
  [[2.4,-1],[5.8,-3.4],[2.6,-4.4],[5.6,.4]].forEach(p=>R.i('sphT',p[0],.25,p[1],.45,.3,.4,0x8e8474,p[0]));
  /* Ufer: Steine, Schilf an beiden Enden, wo der Bach im Ried verschwindet */
  for(let i=0;i<30;i++){const x=-9+i*.75,side=i%2?1:-1,w=glBachW(x);if(w<.5||Math.abs(x-4)<2.2||Math.abs(x+5)<2.6)continue;R.i('sphT',x,.16,glBachZ(x)+side*(w+.9),.32+(i%3)*.12,.2,.28,[0x9e9482,0x8a7a62][i%2],i)}
  [[-10.8,-2],[13.6,-2.4]].forEach((c,j)=>{for(let i=0;i<14;i++){const a=i*2.4,q=.4+(i%4)*.5;R.i('con',c[0]+Math.cos(a)*q*(j?1:1.2),1.1,c[1]+Math.sin(a)*q*1.7,.14,2.2+(i%3)*.5,.14,[0x8a9a4a,0x9aa654,0x7a8a3e][i%3],a)}R.k(c[0],c[1],1.6)});
  /* Wie tief ein Tier im Wasser steht */
  const tief=(x,z)=>{const w=glBachW(x);if(w<=0)return 0;const d=Math.abs(z-glBachZ(x))/w;return d<1?-.75*(1-d*d):0};
  /* lange Kette aus Gnus und Zebras: am Südufer warten, durch das Wasser nach Norden, am Westende zurück */
  {const P=[[-5,4.4],[-5,1.5],[-5.1,-2],[-5,-5.5],[-5.6,-8.6],[-7.4,-10.2],[-10.4,-9.6],[-13,-6.6],[-13.8,-3],[-13.4,.6],[-11.8,3.4],[-9,4.8],[-6.6,4.9]];
    const T=[svGnu,svGnu,svZebra,svGnu,svGnu,svZebra,svGnu,svZebra,svGnu];T.forEach((fn,i)=>{const z=glZug(R,fn,{tempo:4.6},P,1.15,i*4.4,1,tief);
      const sp=grp(.6,0,0,z.w);for(let k=0;k<10;k++){const a=k*1.3;sph(.2+(k%3)*.08,0xd8ecfa,Math.cos(a)*1.6,.5+(k%4)*.25,Math.sin(a)*1.05,sp,1,1.3,1)}bewegt(sp,t=>{const d=Math.max(.001,Math.min(1,-z.w.position.y*2.4));sp.scale.set(d,d*(.7+Math.abs(Math.sin(t*4.6+i))*1.1),d)})})}
  /* Staub am Ufer, wo die Herde aus dem Wasser steigt und wo sie wartet */
  glStaub(R,-6.4,-8.6,7,3.4,0);glStaub(R,-11.6,1.8,5,3,1.5);glStaub(R,-4.6,6.6,5,2.6,3);
  /* wartende Gnus am Südufer, ein Zebra-Fohlen bei der Mutter */
  {[[-8.6,8.6,.2],[-11,7,-.6],[-6.2,9.8,.5]].forEach(p=>glTier(R,svGnu,{},p[0],p[1],p[2],1.4));glTier(R,svZebra,{},-9.4,10.8,.1,1.3);glTier(R,svZebra,{grasen:0},-8.4,11.2,.1,1.1,.55)}
  /* Krokodil ruht am anderen Ufer, weit weg von der Herde */
  {glTier(R,svKrokodil,{},10.8,-9.4,glZu(10.8,-9.4,12.6,-7),1.6);R.k(9.2,-11.4,1);R.k(12.2,-7.6,.9)}
  /* Jeep mit Gästen beobachtet mit Abstand */
  {const j=svJeep(g,{leute:4,i:3,farbe:0x7a7a4e});j.position.set(10.2,0,6);j.rotation.y=Math.PI+.25;j.scale.setScalar(.78);R.kasten(10.2,6,5.8,2.8,Math.PI+.25)}
  /* Marabu und Geier warten am Nordufer, Akazien und Felsen */
  {glTier(R,svMarabu,{},1.6,-9.6,-1.2,.7);glTier(R,svMarabu,{},-1,-11.4,-.8,.7)}
  [[6.6,-12.6,1.05],[-1.4,-14,.8]].forEach(a=>{const p=R.P(a[0],a[1]);svAkazie(p[0],p[1],a[2])});[[12.8,2.4,1.2],[-4.6,10.8,.9]].forEach(f=>{const p=R.P(f[0],f[1]);svFels(p[0],p[1],f[2])});
  glVoegel(R,0,-3,6,9,4,0x4a3a2a,.35);
  const frei=(x,z)=>{const w=glBachW(x);if(Math.abs(z-glBachZ(x))<w+2)return false;if(z<-8&&z>-11.6&&x<-4)return false;if(x<-3.6&&z>-12&&z<6&&x>-15)return false;return true};
  glGras(R,34,4,14.6,.5,(x,z)=>frei(x,z)&&!(x>6.6&&x<13.8&&z>3.6&&z<8.4)&&Math.hypot(x-10.8,z+9.4)>3&&!(x>2.8&&x<5.2));
  glRand(R,44,14.4,15.6,(x,z)=>frei(x,z)&&!(x>12&&Math.abs(z+2.2)<4.6))}

function etappeGL(){[ortGiraffenhain,ortGazellenwiese,ortStraussennest,ortBueffelherde,ortNashornSchutz,ortTierwanderung].forEach(f=>{try{f()}catch(e){console.error('Fehler in '+f.name+':',e)}})}
/* ---------- Teil kw.js ---------- */
/* ==================== Gebiet Kleine Welt (6 Orte, Kürzel kw) ==================== */
/* Lokale Koordinaten je Ort: +z zeigt zum Stichweg (Eingang). Der Streifen |x|<2.5 vom Eingang bis etwa zur Mitte bleibt frei. Tiere schauen nach +x. */
/* Material beidseitig (für aufgeschnittene Körper); solche Teile werden nicht verschmolzen (keep) */
const KW_MAT={};
function kwMatD(c){return KW_MAT[c]||(KW_MAT[c]=new THREE.MeshLambertMaterial({color:c,side:THREE.DoubleSide}))}
function kwMeshD(par,geo,c,x,y,z,schatten){const m=new THREE.Mesh(geo,kwMatD(c));m.position.set(x,y,z);m.userData.keep=1;m.userData.kwFern=1;m.receiveShadow=true;if(schatten)m.castShadow=true;par.add(m);return m}
/* Große beidseitige Teile direkt in die Szene hängen: sie bleiben auch von weitem sichtbar (sonst blendet die Welt die Ortsgruppe aus und nur die verschmolzenen Teile blieben stehen) */
function kwLoesen(g){const L=[];g.traverse(o=>{if(o.userData.kwFern)L.push(o)});L.forEach(o=>{scene.attach(o);o.userData.fernR=1})}
/* Drehkörper aus einem Profil [[r,y],...], nur der Winkelbereich p0 bis p0+pl */
function kwDreh(par,P,c,x,y,z,seg,p0,pl,schatten){const m=kwMeshD(par,new THREE.LatheGeometry(P.map(p=>new THREE.Vector2(p[0],p[1])),seg,p0,pl),c,x,y,z,schatten);if(schatten)m.receiveShadow=false;return m}
/* Halbmesser eines Profils in der Höhe y */
function kwR(P,y){for(let i=1;i<P.length;i++)if(P[i][1]>=y){const a=P[i-1],b=P[i],f=(y-a[1])/((b[1]-a[1])||1);return a[0]+(b[0]-a[0])*f}return 0}
/* Lupe: Ring, Glas, Griff (Glas liegt in der Ebene x,y) */
function kwLupe(par,x,y,z,s){const g=grp(x,y,z,par);g.scale.setScalar(s||1);mesh(bwGeo('kwRing',()=>new THREE.TorusGeometry(1,.12,6,18)),0x2a2a2e,0,0,0,.3,.3,.3,g);const c=cyl(.28,.02,0xcfe6ee,0,0,0,g);c.rotation.x=Math.PI/2;cyl(.045,.5,0x8a4a2a,0,-.58,0,g);return g}
/* Termite als Schaumodell: Arbeiterin (hell) oder Soldat ('s', großer Kopf mit Zangen); schaut nach +x */
function kwTermite(par,x,y,z,s,ry,art){const g=grp(x,y,z,par);g.rotation.y=ry||0;g.scale.setScalar(s||1);const so=art==='s';
  sph(.3,so?0xe6d4ac:0xf0e2c4,-.34,.22,0,g,1.3,.72,.8);for(let i=0;i<3;i++){const r=cyl(.215-i*.03,.03,0xd8c49a,-.5+i*.2,.22,0,g);r.rotation.z=Math.PI/2}sph(.15,0xe6d0a4,.04,.22,0,g,1.1,.8,.9);
  sph(so?.23:.16,so?0xc0702e:0xb07a44,.32,.25,0,g,1.25,1,1);if(so)[-1,1].forEach(q=>{const m=cone(.05,.34,0x4a2a14,.62,.22,q*.07,g);m.rotation.z=-Math.PI/2;m.rotation.y=q*.35});
  [-1,1].forEach(q=>{const a=cyl(.015,.3,0x8a5a2a,.42,.42,q*.08,g);a.rotation.x=-q*.6;a.rotation.z=-.5;for(let i=0;i<3;i++){const l=cyl(.022,.32,0xc8a878,-.08+i*.12,.1,q*.15,g);l.rotation.x=-q*.9}});return g}
/* Termite läuft auf einer Bahn in der Ebene x,y (Schnittfläche), Punkte [[x,y],...] */
function kwTermGeher(par,pts,v,ph,s,last){const B=bahn(pts),T=grp(0,0,0,par);kwTermite(T,0,0,0,s,0,'a');if(last){const q=sph(.14,last,.34*s,.52*s,0,T,1.2,.8,1)}
  bewegt(T,t=>{const p=B.at(t*v+ph),l=p[2]<0;T.position.set(p[0],p[1]-.1,.26);T.rotation.set(0,l?Math.PI:0,Math.atan2(p[3],l?-p[2]:p[2])+Math.sin(t*9+ph)*.04)});return T}
/* Schautafel ohne Schrift auf zwei Pfosten; liefert die Bildfläche (Gruppe, schaut nach +z) */
function kwTafel(R,lx,lz,rot,w,h){const q=grp(lx,0,lz,R.g);q.rotation.y=rot;[-1,1].forEach(s=>{cyl(.12,h+1.4,SVF.holzD,s*(w/2+.1),(h+1.4)/2,0,q,true)});box(w+.3,h+.3,.12,SVF.holz,0,1.2+h/2,0,q,true);box(w,h,.04,0xf2ead2,0,1.2+h/2,.07,q);
  for(let i=0;i<4;i++)box(w+.2,.05,.06,SVF.holzD,0,1.25+i*h/3,-.08,q);const d=box(w+.8,.1,.6,SVF.holzD,0,1.45+h,.05,q);d.rotation.x=.25;R.kasten(lx,lz,w+.6,.6,rot);return grp(0,1.2+h/2,.1,q)}
/* Pfeil in einer Ebene (Gruppe par), von (x,y) in Richtung a (Bogenmaß, 0 = nach +x) */
function kwPfeil(par,x,y,a,l,col){const g=grp(x,y,0,par);g.rotation.z=a;box(l,.1,.03,col,l/2,0,0,g);const k=cone(.16,.3,col,l+.1,0,0,g);k.rotation.z=-Math.PI/2;return g}

/* ---------- Riesiger Termitenhügel zum Hineinschauen: aufgeschnittener Bau wie ein Schaumodell, Kamine, Gänge, Pilzgärten, Königinkammer, Kinder am Geländer ---------- */
function ortKwTermiten(){const R=rahmen('Riesiger Termitenhügel zum Hineinschauen'),g=R.g,Z=-5.4;
  R.sch(0,0,14.6,0xd2b080,.04);R.sch(0,-6.2,7.4,0xc08a58,.08);R.sch(0,1,3.4,0xdcc496,.08);
  /* Hügel: hintere Hälfte als Drehkörper, vorne die Schnittfläche */
  const P=[[5.6,0],[5.6,.8],[5.2,1.9],[4.8,2.7],[4.5,3.3],[3.7,4.6],[3.5,5.3],[2.8,6.3],[2.5,7.0],[1.9,7.9],[1.5,8.7],[1.1,9.4],[.6,10.1],[.3,10.6],[0,10.75]],H=grp(0,0,Z,g),HF=0xb87444;
  kwDreh(H,P,HF,0,0,0,26,Math.PI/2,Math.PI,true);
  kwMeshD(H,bwGeo('kwHuegelF',()=>{const s=new THREE.Shape();s.moveTo(-P[0][0],0);for(let i=1;i<P.length;i++)s.lineTo(-P[i][0],P[i][1]);for(let i=P.length-2;i>=0;i--)s.lineTo(P[i][0],P[i][1]);return new THREE.ShapeGeometry(s)}),0xdcac7c,0,0,0).material=new THREE.MeshLambertMaterial({color:0xe6b888,emissive:0x5a3a22,side:THREE.DoubleSide});
  /* Wülste und Nebenkamine auf der Rückseite */
  for(let i=0;i<30;i++){const ph=Math.PI*.53+((i*7)%30)/30*Math.PI*.94,y=.5+((i*5)%9)*.95,r=kwR(P,y)-.3;if(r<.6)continue;R.i('sphT',Math.sin(ph)*r,y,Z+Math.cos(ph)*r,.75-y*.04,.95,.7-y*.04,[0xb07040,0xc07c4a,0xa86a3c][i%3],ph)}
  [[.75,6.2,4,.75],[1.3,4.6,3.4,.68],[.95,3.2,2.6,.6]].forEach(q=>{const ph=Math.PI*q[0],r=kwR(P,q[1])-.6,x=Math.sin(ph)*r,z=Math.cos(ph)*r;cone(q[3],q[2],HF,x,q[1]+q[2]/2-.3,z,H,true);cyl(.16,.1,0x3a2014,x,q[1]+q[2]-.25,z,H)});
  cyl(.2,.1,0x3a2014,0,10.72,-.08,H);[[.58,3.6,2.6,.55],[1.42,5.2,2.4,.5],[.6,6.6,1.8,.42]].forEach(q=>{const ph=Math.PI*q[0],r=kwR(P,q[1])-.45;cone(q[3],q[2],HF,Math.sin(ph)*r,q[1]+q[2]/2-.2,Math.cos(ph)*r,H,true)});
  for(let i=0;i<46;i++){const y=.3+((i*37)%97)/97*8.2,w=kwR(P,y)-.35,x=-w+((i*53)%89)/89*2*w;R.i('sph',x,y,Z+.02,.05+(i%3)*.02,.05+(i%2)*.02,.03,[0x9a6a40,0xc8946a,0x8a5a38][i%3],0)}
  /* Kammern und Gänge auf der Schnittfläche */
  const L=(x,y,rx,ry,c)=>{const m=cyl(1,.04,c||0x4a2818,x,y,.03,H);m.rotation.x=Math.PI/2;m.scale.set(rx,.04,ry);return m},
    G=(x1,y1,x2,y2,w,c)=>{const l=Math.hypot(x2-x1,y2-y1),b=box(l+w*.6,w,.06,c||0x5c3420,(x1+x2)/2,(y1+y2)/2,.04,H);b.rotation.z=Math.atan2(y2-y1,x2-x1);return b};
  const K=[[0,1.3,2.05,.88],[3.3,1.0,.9,.5],[-3.4,.9,.85,.46],[-2.6,3.0,1.05,.66],[2.4,3.3,.98,.62],[-1.0,5.0,.86,.56],[1.2,6.1,.66,.46]];K.forEach(k=>L(k[0],k[1],k[2],k[3]));
  [[0,2.2,0,10.4,.46,0x3e2214],[-3.9,1.3,-1.5,8.0,.3,0x3e2214],[3.9,1.4,1.6,8.2,.3,0x3e2214],[2.0,1.4,2.6,1.1,.24],[-2.0,1.3,-2.7,1.0,.24],[-1.4,1.9,-2.2,2.6,.24],[1.2,2.0,2.0,2.8,.24],[-2.0,3.5,-1.3,4.6,.24],[2.1,3.8,1.4,5.8,.24],[-.5,5.2,0,5.6,.24],[-3.4,3.0,-3.8,2.0,.2],[2.9,3.5,3.4,2.3,.2]].forEach(q=>G(q[0],q[1],q[2],q[3],q[4],q[5]));
  /* Pilzgärten: schwammige Waben mit weißen Pilzknöpfchen */
  K.slice(3).forEach((k,j)=>{const m=sph(1,0xd8c6a2,k[0],k[1]-.05,.18,H,k[2]*.75,k[3]*.75,.32);for(let i=0;i<9;i++){const a=i*.7+j,u=Math.cos(a)*k[2]*.55,v=Math.sin(a*1.3)*k[3]*.45;R.i('sphT',k[0]+u,k[1]+v,Z+.38,.17,.13,.12,i%2?0xe6d8b6:0xc8b088,a)}for(let i=0;i<5;i++)R.i('sph',k[0]-k[2]*.45+i*k[2]*.22,k[1]+k[3]*.35-(i%2)*.18,Z+.44,.07,.07,.07,0xfafaf4)});
  /* Königinkammer: riesige Königin (Hinterleib pumpt), König, Arbeiterinnen, Eier und Larven in den Brutkammern */
  {const Q=grp(-.15,1.18,.32,H),AB=grp(0,0,0,Q);sph(1,0xf4ead0,-.15,0,0,AB,1.3,.42,.42).castShadow=true;for(let i=0;i<6;i++){const x=-1.15+i*.4,r=.42*Math.sqrt(Math.max(.05,1-Math.pow((x+.15)/1.3,2)));const c=cyl(r+.01,.035,0xd8c090,x,0,0,AB);c.rotation.z=Math.PI/2}
    sph(.2,0xb07a44,1.28,.03,0,Q,1.1,.9,1);sph(.17,0xa06a36,1.58,.06,0,Q);[-1,1].forEach(q=>{for(let i=0;i<3;i++){const l=cyl(.025,.28,0xb08a5a,1.15+i*.12,-.12,q*.16,Q);l.rotation.x=-q*.9}const a=cyl(.015,.3,0x8a5a2a,1.72,.22,q*.07,Q);a.rotation.z=-.6});
    bewegt(AB,t=>{const s=1+Math.sin(t*1.5)*.06;AB.scale.set(1,s,s)});
    kwTermite(H,-1.9,.62,.3,.95,0,'a');kwTermite(H,-.6,1.72,.3,.6,Math.PI,'a');kwTermite(H,.8,1.7,.3,.6,0,'a');kwTermite(H,1.75,.58,.3,.6,Math.PI,'a');kwTermite(H,2.05,1.45,.3,.7,Math.PI,'s');
    for(let i=0;i<14;i++)R.i('sph',3.0+(i%5)*.16,.78+Math.floor(i/5)*.13,Z+.32,.08,.06,.06,0xfaf6ea);kwTermite(H,3.5,.6,.3,.5,Math.PI,'a');
    for(let i=0;i<5;i++)R.i('sph',-3.8+i*.2,.8+(i%2)*.1,Z+.3,.13,.08,.08,0xf6efe0,.4);kwTermite(H,-3.2,.55,.3,.5,0,'a')}
  /* Arbeiterinnen laufen durch die Gänge, eine trägt ein Stück Pilz, eine ein Stück Gras */
  kwTermGeher(H,[[-1.4,1.9],[-2.2,2.6]],.25,0,.55,0xe8dcc0);kwTermGeher(H,[[1.2,2.0],[2.0,2.8]],.3,1,.55,null);kwTermGeher(H,[[2.1,3.8],[1.4,5.8]],.3,2,.5,0xc8b060);kwTermGeher(H,[[-2.0,3.5],[-1.3,4.6]],.28,.5,.5,null);
  /* Geländer vor der Schnittfläche, Tritt für kleine Kinder */
  {const q=grp(0,0,-2.7,g);for(let i=0;i<9;i++)cyl(.08,1,SVF.holzD,-5.6+i*1.4,.5,0,q,true);box(11.4,.12,.14,SVF.holz,0,.98,0,q,true);box(11.4,.08,.1,SVF.holz,0,.5,0,q);
    [-1,1].forEach(s=>{const b=grp(s*5.65,0,0,q);b.rotation.y=s*.06;for(let i=0;i<2;i++)cyl(.08,1,SVF.holzD,0,.5,-1.2-i*1.2,b);box(.14,.12,2.6,SVF.holz,0,.98,-1.2,b)});
    R.linie(-5.7,-2.7,5.7,-2.7,.2);R.linie(-5.7,-2.7,-5.85,-5.2,.2);R.linie(5.7,-2.7,5.85,-5.2,.2);
    box(1.4,.36,.8,SVF.holz,-4.3,.18,-2,g,true);box(1.44,.04,.84,SVF.holzD,-4.3,.37,-2,g);R.kasten(-4.3,-2,1.4,.8,0)}
  R.kasten(0,-8.2,11.6,5.8,0);
  /* Kinder schauen hinein, Forscherin erklärt, Lehrer und Gast */
  {const f=svR(R,6.2,-1.0,-2.1,0,{weste:0x6a7a4a,s:1.3});armSchwung(f,'ar',2.1,.25,1.2,0);
    const a=svR(R,-2.8,-1.9,Math.PI+.2,1,{s:1});a.ar.rotation.x=-1.55;kwLupe(grp(0,-.82,0,a.ar),0,0,0,.9).rotation.x=Math.PI/2;
    const b=svR(R,2.6,-1.9,Math.PI-.3,5,{s:1});armSchwung(b,'ar',2.0,.3,2.2,1);
    const c=svMensch(-4.3,-1.95,Math.PI+.25,9,{s:1,y:.38},g);c.al.rotation.x=-1.1;c.ar.rotation.x=-1.1;
    const d=svR(R,4.2,-1.7,Math.PI-.35,13,{s:1});d.al.rotation.x=-1.0;d.ar.rotation.x=-1.0;
    const e=svR(R,-6.4,-.1,-2.4,6,{s:1.3});const k=grp(0,-.8,.25,e.al);box(.5,.66,.04,0xf6f2e6,0,0,0,k);e.al.rotation.x=-1.2;armSchwung(e,'ar',1.1,.15,2.6,0);
    const h=svR(R,7.2,1.8,-2.0,2,{gast:1,s:1.3});const cam=grp(0,-.8,.2,h.ar);box(.4,.28,.22,0x2a2a2e,0,0,.05,cam);h.ar.rotation.x=-1.5;h.al.rotation.x=-1.4}
  /* Schautafel: Querschnitt mit Luftstrom (kühle Luft unten hinein, warme Luft oben durch den Kamin hinaus) */
  {const T=kwTafel(R,8.8,-3.6,-.75,3.4,2.4);mesh(bwGeo('kwHuegelF'),0xc8905a,0,-1.1,.02,.2,.2,1,T);mesh(bwGeo('kwHuegelF'),0xe8c49a,0,-1.05,.03,.15,.15,1,T);
    cyl(.07,.02,0x4a2818,0,-.85,.05,T).rotation.x=Math.PI/2;box(.07,1.6,.02,0x4a2818,0,-.1,.05,T);kwPfeil(T,0,-.6,Math.PI/2,1.25,0xd8402e);[-1,1].forEach(s=>kwPfeil(T,s*1.55,-1.0,s>0?Math.PI:0,.7,0x2f6fb0));
    const so=cyl(.26,.03,0xf0c030,1.15,.72,.05,T);so.rotation.x=Math.PI/2;for(let i=0;i<8;i++){const r=box(.16,.04,.03,0xf0c030,1.15+Math.cos(i*.785)*.38,.72+Math.sin(i*.785)*.38,.05,T);r.rotation.z=i*.785}kwTermite(T,-1.15,.5,.05,.7,0,'a')}
  /* vorn: großes Modell eines Soldaten und einer Arbeiterin auf flachen Steinen; ein echter Hügel mit dem Loch, das ein Erdferkel nachts gegraben hat */
  {const q=grp(-7.0,0,6.2,g);cyl(2.0,.35,0xa89c8c,0,.17,0,q,true);cyl(2.08,.08,0x8a7e70,0,.04,0,q);kwTermite(q,-.3,.35,0,4.2,.9,'s');R.k(-7.0,6.2,2.1);
    const r=grp(-6.4,0,1.8,g);cyl(1.4,.3,0xa89c8c,0,.15,0,r,true);kwTermite(r,-.2,.3,0,3.0,-.6,'a');R.k(-6.4,1.8,1.5)}
  {const p=R.P(7.4,6.8);svTermiten(p[0],p[1],1.4);const h=sph(.55,0x2a1a10,6.6,.45,8.0,g,1,.8,.4);h.rotation.y=-.5;R.i('sphT',6.4,.15,8.6,.9,.25,.7,0xb87444,0);
    for(let i=0;i<10;i++){const a=i*.62,q=R.P(4.8+Math.cos(a)*(3+(i%3)),9.6+Math.sin(a)*1.6);svGras(q[0],q[1],1+(i%3)*.25)}
    for(let i=0;i<8;i++){const a=i*.8,q=R.P(-9.6+Math.cos(a)*1.6,2+Math.sin(a)*3.2);svGras(q[0],q[1],1.1+(i%2)*.3)}}
  /* Bank, kleine echte Termitenhügel, Akazie, Rand */
  {const q=grp(-8.4,0,4.6,g);q.rotation.y=-2.2;box(3,.12,.7,SVF.holz,0,.6,0,q,true);[-1.2,1.2].forEach(x=>box(.2,.6,.6,SVF.holzD,x,.3,0,q));R.kasten(-8.4,4.6,3.2,1,-2.2);svMensch(-8.4,4.6,-2.2,10,{gast:1,sitzt:1,y:.67},g)}
  [[-9.6,-6.4,.8],[10.6,4.8,.6],[-11,-1,.55]].forEach(p=>{const q=R.P(p[0],p[1]);svTermiten(q[0],q[1],p[2])});{const q=R.P(9.4,-9.2);svAkazie(q[0],q[1],1.0)}{const q=R.P(-9.6,8.2);svEuphorbie(q[0],q[1],.75)}
  anRand(R,46,13.4,14.8);kwLoesen(g)}

/* ---------- Mistkäfer-Pfad: Sandpfad mit Riesen-Modellen (Kugel rollen, auf der Kugel umschauen), Dunghaufen mit echten Käfern, Lupenstation, Schaukasten mit Brutkugel ---------- */
/* Mistkäfer ohne Kugel (für den Käfer oben auf der Kugel) */
function kwKaeferOhneKugel(par,x,z,s,ry){const m=svMistkaefer(par,x,z,s,ry,false);m.children.filter(c=>c.isMesh).forEach(c=>m.remove(c));return m}
/* rollender Mistkäfer richtig herum: Kopf unten, Hinterteil oben, die Hinterbeine schieben die Kugel */
function kwRoller(par,x,z,s,ry){const m=svMistkaefer(par,x,z,s,ry,true),k=m.children[0];k.rotation.z=-.8;k.position.set(0,.22,0);return m}
function ortKwMistkaefer(){const R=rahmen('Mistkäfer-Pfad'),g=R.g;
  R.sch(0,0,11.6,0xd8bf88,.04);
  /* geschwungener Sandpfad mit Randsteinen */
  const PF=[[0,6.2],[-1.4,4.4],[-3.2,2.6],[-4.0,.4],[-3.0,-1.6],[-.6,-3.0],[2.2,-3.6],[4.4,-5.2],[5.0,-7.6]];
  for(let i=0;i<PF.length-1;i++)for(let k=0;k<3;k++){const a=PF[i],b=PF[i+1],f=k/3,x=a[0]+(b[0]-a[0])*f,z=a[1]+(b[1]-a[1])*f;R.sch(x,z,1.35,0xead8aa,.08);
    if(k!==1)continue;const l=Math.hypot(b[0]-a[0],b[1]-a[1]),nx=-(b[1]-a[1])/l,nz=(b[0]-a[0])/l;[-1,1].forEach(s=>R.i('sphT',x+nx*s*1.7,.12,z+nz*s*1.7,.32,.18,.26,[0xb4a088,0xa8947c][(i+s+2)%2],i))}
  /* Modell 1: großer Käfer rollt seine Kugel auf der Stelle (Sockel) */
  {const q=grp(-7.2,0,4.4,g);cyl(3.3,.4,0xc8b48e,0,.2,0,q,true);cyl(3.4,.1,0xa8947c,0,.05,0,q);const m=kwRoller(q,1.1*Math.cos(.5),-1.1*Math.sin(.5),4.2,.5);m.position.y=.4;R.k(-7.2,4.4,3.4)}
  /* Modell 2: Käfer rollt die Kugel rückwärts auf einer Runde (Kugel voran, Kopf unten, Hinterbeine schieben) */
  {const C=[6.8,2.4],P=[];for(let i=0;i<20;i++){const a=i/20*6.283;P.push([C[0]+Math.cos(a)*2.6,C[1]+Math.sin(a)*1.7]);R.i('cyl',P[i][0],.1,P[i][1],.55,.04,.55,0xcab27c)}
    const B=bahn(P),w=grp(0,0,0,g);kwRoller(w,0,0,3.4,0);w.userData.fahrt=1;bewegt(w,t=>{const p=B.at(-t*.55);w.position.set(p[0],0,p[1]);w.rotation.y=Math.atan2(-p[3],p[2])})}
  /* Modell 3: Käfer steht oben auf seiner Kugel und dreht sich (er sucht die Richtung nach der Sonne) */
  {const x=-7.4,z=-4.2;sph(1.55,0x7a5a3a,x,1.55,z,g).castShadow=true;for(let i=0;i<10;i++){const a=i*.63;R.i('box',x+Math.cos(a)*1.3,1.55+Math.sin(a*1.7)*.8,z+Math.sin(a)*1.3,.5,.05,.06,0x9a8458,a)}
    const w=grp(x,3.05,z,g),m=kwKaeferOhneKugel(w,0,0,3.2,0);m.position.y=-.35;bewegt(w,t=>{w.rotation.y=Math.sin(t*.45)*1.3+Math.sin(t*1.3)*.2});R.k(x,z,1.7)}
  /* Dunghaufen eines Elefanten (dezent), echte kleine Mistkäfer rollen Kugeln davon weg */
  {const x=-1.4,z=-7.4;R.i('sph',x,.12,z,1.7,.5,1.4,0x6e5838);[[0,0,.6],[.7,.4,.5],[-.6,.5,.55],[.3,-.6,.5],[-.5,-.5,.45]].forEach((p,i)=>R.i('sphT',x+p[0],.42+p[2]*.4,z+p[1],p[2],p[2]*.8,p[2]*.9,[0x86704a,0x7a6444][i%2],i));for(let i=0;i<12;i++){const a=i*.9;R.i('box',x+Math.cos(a)*1.1,.5+(i%3)*.12,z+Math.sin(a)*.9,.4,.04,.05,0xa89060,a)}R.k(x,z,1.7);
    [[0,0,1.2,0],[1,1.6,.9,2],[2,2.2,.8,4]].forEach(q=>{const w=grp(0,0,0,g),r=1.9+q[0]*.35;kwRoller(w,0,0,.42,0);bewegt(w,t=>{const dr=q[0]%2?1:-1,a=t*.25*dr+q[3],tx=-Math.sin(a)*dr,tz=Math.cos(a)*.8*dr;w.position.set(x+Math.cos(a)*r,0,z+Math.sin(a)*r*.8);w.rotation.y=Math.atan2(tz,-tx)})});
    [[.4,-.3,.5],[-.6,.2,2.4],[.9,.5,4]].forEach(p=>svMistkaefer(g,x+p[0],z+p[1],.36,p[2],false).position.y=.62);
    /* Lupe auf einem Ständer über dem Rand des Haufens, ein Kind kniet und schaut */
    const s=grp(1.4,0,-6.0,g);cyl(.06,1.9,0x6a6a6e,0,.95,0,s,true);box(.9,.05,.05,0x6a6a6e,-.45,1.88,0,s);kwLupe(s,-1.0,1.6,0,2.2).rotation.x=-Math.PI/2;cyl(.35,.06,0x6a6a6e,0,.03,0,s);R.k(1.4,-6,.4);
    const k=svMensch(1.7,-4.6,-2.4,1,{s:1},g);k.g.position.y=-.3;k.al.rotation.x=-1;k.ar.rotation.x=-.9;R.k(1.7,-4.6,.5)}
  /* Lupenstation: Tisch mit Becken voller Sand und Käfern, Lupen, Kinder */
  {const q=grp(7.2,0,-5.8,g);q.rotation.y=-.45;box(3.4,.12,1.3,SVF.holz,0,1.0,0,q,true);[[-1.5,-.5],[1.5,-.5],[-1.5,.5],[1.5,.5]].forEach(p=>box(.12,1,.12,SVF.holzD,p[0],.5,p[1],q));box(3.2,.06,1.1,SVF.holzD,0,.3,0,q);
    box(1.4,.08,.8,0x6a8aa0,-.5,1.1,0,q);box(1.3,.25,.7,0xe0c898,-.5,1.22,0,q);const gl=new THREE.Mesh(gBox,new THREE.MeshLambertMaterial({color:0xcfe8f2,transparent:true,opacity:.3}));gl.scale.set(1.42,.7,.82);gl.position.set(-.5,1.45,0);q.add(gl);
    [[-.8,.1,0],[-.2,-.15,2]].forEach(p=>svMistkaefer(q,p[0]-.5+.5,p[1],.3,p[2],false).position.y=1.35);[0,1,2].forEach(i=>{const l=kwLupe(q,.7+i*.38,1.09,-.2+(i%2)*.3,.7);l.rotation.x=-Math.PI/2});
    box(.6,.4,.5,0x3a7ac0,1.3,1.26,.3,q);R.kasten(7.2,-5.8,3.6,1.5,-.45);
    const a=svR(R,6.0,-4.2,Math.PI*.85,5,{s:1});a.ar.rotation.x=-1.3;kwLupe(grp(0,-.8,0,a.ar),0,0,0,.8);armSchwung(a,'al',.8,.2,2,0);
    const b=svR(R,8.9,-4.6,-2.4,13,{s:1});b.al.rotation.x=-1.4;b.ar.rotation.x=-1.0}
  /* Schaukasten: Querschnitt durch den Boden, unten liegt die Brutkugel mit der Larve, ein Gang führt hinauf */
  {const q=grp(2.4,0,-9.7,g);q.rotation.y=-.2;[-1.3,1.3].forEach(x=>box(.14,1.0,.14,SVF.holzD,x,.5,0,q,true));box(2.9,2.2,.12,SVF.holzD,0,2.1,-.32,q,true);box(2.9,.14,.7,SVF.holz,0,3.24,0,q);box(2.9,.14,.7,SVF.holz,0,1.0,0,q);[-1,1].forEach(s=>box(.12,2.3,.7,SVF.holz,s*1.4,2.1,0,q));
    [[1.07,.7,0x9a7448],[1.77,.8,0xb08a5a],[2.57,.4,0xc8a878]].forEach(l=>box(2.66,l[1],.5,l[2],0,l[0]+l[1]/2,-.02,q));const tg=box(.22,1.5,.48,0x4a3020,-.4,2.25,0,q);tg.rotation.z=-.62;const ch=sph(.5,0x3a2818,.1,1.55,.0,q,1.2,.9,.5);sph(.36,0x7a5a3a,.1,1.55,.12,q,1,1,.4);
    const lv=mesh(bwGeo('kwLarve',()=>new THREE.TorusGeometry(.16,.07,6,12,Math.PI*1.4)),0xf6f0e0,.1,1.55,.27,1,1,1,q);lv.rotation.z=.6;
    svMistkaefer(q,-.85,.1,.3,0,false).position.y=2.97;const gl=new THREE.Mesh(gBox,new THREE.MeshLambertMaterial({color:0xcfe8f2,transparent:true,opacity:.22}));gl.scale.set(2.7,2.1,.04);gl.position.set(0,2.12,.3);q.add(gl);R.kasten(2.4,-9.7,3.0,.9,-.2)}
  /* Rangerin erklärt, Kind zeigt, Gast fotografiert */
  {const r=svR(R,-1.0,.6,1.2,0,{ranger:1});armSchwung(r,'ar',1.6,.3,1.4,0);const k=svR(R,-4.2,7.0,-2.6,9,{s:1});armSchwung(k,'ar',2.2,.25,2.4,1);
    const h=svR(R,4.4,6.8,2.9,6,{gast:1,s:1.3});const c=grp(0,-.8,.2,h.ar);box(.4,.28,.22,0x2a2a2e,0,0,.05,c);h.ar.rotation.x=-1.5;h.al.rotation.x=-1.4}
  [[-9.6,-1],[9.8,-1.4],[-4.6,-10]].forEach((p,i)=>{const q=R.P(p[0],p[1]);if(i===0)svAkazie(q[0],q[1],.9);else svBusch(q[0],q[1],.85)});
  for(let i=0;i<14;i++){const a=i*.45+.2,q=R.P(Math.cos(a)*(6+(i%3)),Math.sin(a)*(6+(i%3))-1);if(Math.hypot(Math.cos(a)*(6+(i%3))-6.8,Math.sin(a)*(6+(i%3))-1-2.4)<4.4)continue;svGras(q[0],q[1],1.1+(i%3)*.2)}
  anRand(R,40,10.6,11.8)}

/* ---------- Webervogel-Baum: Akazie mit vielen hängenden Kugelnestern, gelbe Männchen bauen, fliegen mit Halmen, hängen balzend unter dem Nest ---------- */
/* Webervogel-Weibchen: olivbraun, gestreift */
function kwWeberin(par,x,y,z,s,ry){const g=grp(x,y,z,par);g.rotation.y=ry||0;g.scale.setScalar(s||1);sph(.16,0xb8a468,0,0,0,g,1.3,1,1);sph(.1,0xc8b478,.17,.08,0,g);box(.2,.02,.2,0x7a6a3a,-.02,.1,0,g);const b=cone(.035,.1,0xb8a080,.3,.06,0,g);b.rotation.z=-Math.PI/2;sph(.025,0x1a1410,.24,.1,.06,g);sph(.025,0x1a1410,.24,.1,-.06,g);box(.16,.03,.12,0x7a6a3a,-.2,0,0,g);return g}
/* Flügel an einen Vogel hängen, schlagen schnell */
function kwFluegel(g,f,schnell){const W=[-1,1].map(q=>{const w=grp(0,.06,q*.1,g);box(.22,.02,.3,f,0,0,q*.15,w);return w});bewegt(W[0],t=>{const a=Math.sin(t*(schnell||22))*.8;W[0].rotation.x=-a;W[1].rotation.x=a});bewegt(W[1],t=>{W[1].rotation.x=Math.sin(t*(schnell||22))*.8});return W}
function ortKwWeber(){const R=rahmen('Webervogel-Baum'),g=R.g,TX=0,TZ=-3.4,S=1.45,HK=9.0;
  R.sch(0,0,12.6,0xd4bc80,.04);R.sch(TX,TZ,6.6,0xc4aa70,.08);
  {const p=R.P(TX,TZ);svAkazie(p[0],p[1],S)}
  /* viele Nester hängen unter der Krone: frische grün, alte strohgelb; Eingang als Röhre unten */
  for(let i=0;i<44;i++){const a=i*2.4,q=1.4+((i*7)%11)/11*4.2,x=TX+Math.cos(a)*q,z=TZ+Math.sin(a)*q*.85,L=.3+(i%5)*.32,y=HK-L-.36,c=[0x8aa040,0x9aac52,0xc8b468,0xb8a456,0x7a9638][i%5];
    R.i('cyl',x,HK-L/2,z,.025,L,.025,0x8a7a3a);R.i('sphT',x,y,z,.32,.4,.34,c,a);R.i('cyl',x+.12,y-.42,z,.11,.36,.11,dk(c,.9),a);R.i('box',x-.15,y+.12,z+.06,.38,.03,.03,dk(c,.8),a);R.i('box',x+.1,y-.05,z-.2,.03,.3,.03,dk(c,.85),a)}
  /* Männchen balzen: hängen kopfüber am Nest und schlagen mit den Flügeln, das Nest schaukelt */
  [[2.6,-1.2,.9],[-2.8,-2.0,1.2],[1.4,-6.4,.6],[-1.2,1.0,1.0]].forEach((n,i)=>{const P=grp(n[0],HK,n[1],g),y=-n[2]-.38;cyl(.025,n[2],0x8a7a3a,0,-n[2]/2,0,P);sph(.34,0x8aa040,0,y,0,P,.95,1.2,1);cyl(.11,.36,0x7a9036,.12,y-.44,0,P);
    const v=svWeber(P,.05,y-.5,.32,1.1,0);v.rotation.z=Math.PI*.6;kwFluegel(v,0xe8b818,18+i*2);bewegt(P,t=>{P.rotation.z=Math.sin(t*1.1+i)*.08;P.rotation.x=Math.sin(t*.8+i*2)*.06})});
  /* ein Männchen beginnt ein neues Nest: zuerst flicht es einen Ring aus Halmen */
  {const P=grp(-.6,HK,-6.2,g);cyl(.03,.5,0x6a8a30,0,-.25,0,P);const r=mesh(bwGeo('kwHalmRing',()=>new THREE.TorusGeometry(.34,.06,6,16)),0x7aa03a,0,-.84,0,1,1,1,P);const v=svWeber(P,-.02,-1.12,0,1.1,0);bewegt(v,t=>{v.rotation.z=Math.sin(t*3)*.25});bewegt(P,t=>{P.rotation.x=Math.sin(t*.9)*.07})}
  /* Weibchen schauen sich die Nester an, Männchen sitzen oben */
  [[3.8,-3.4,.7],[-3.6,-4.6,.2],[.4,-.6,1.4]].forEach((p,i)=>{kwWeberin(g,p[0],HK-1.6-i*.3,p[1],1.15,p[2])});
  [[1.2,-2.0],[-1.6,-5.0],[3.2,-5.2],[-3.4,-1.0],[.2,-8.0]].forEach((p,i)=>svWeber(g,p[0],HK-.12,p[1],1.15,i*1.3));
  /* Männchen fliegen mit Halmen im Schnabel zwischen dem Grasfleck und den Nestern hin und her */
  [[[-7.4,1.8],[-.6,-6.2],7.8],[[7.6,-.6],[2.6,-1.2],7.6],[[-7.0,-.2],[-2.8,-2.0],7.4]].forEach((f,i)=>{const w=grp(0,0,0,g),v=svWeber(w,0,0,0,1.3,0);box(.5,.03,.03,0x9ab040,.5,.0,0,v);kwFluegel(v,0xe8b818,24);if(i<2)w.userData.fahrt=1;
    bewegt(w,t=>{const u=(1-Math.cos(t*.55+i*2))/2,d=Math.sin(t*.55+i*2);w.position.set(f[0][0]+(f[1][0]-f[0][0])*u,.5+(f[2]-.5)*u+Math.sin(u*Math.PI)*2.2,f[0][1]+(f[1][1]-f[0][1])*u);w.rotation.y=Math.atan2(-(f[1][1]-f[0][1])*d,(f[1][0]-f[0][0])*d)})});
  /* Grasflecken, wo die Vögel Halme zupfen; Vögel am Boden; heruntergerissene Nester (das Weibchen wollte sie nicht) */
  [[-7.4,1.8],[7.6,-.6],[-7,-.4]].forEach((c,j)=>{for(let i=0;i<7;i++){const a=i*.9+j,q=R.P(c[0]+Math.cos(a)*1.2,c[1]+Math.sin(a)*1.0);svGras(q[0],q[1],.9+(i%3)*.3,3)}});
  [[-6.6,2.6,.4],[8.2,.2,2.6]].forEach((p,i)=>{const v=svWeber(g,p[0],.18,p[1],1.2,p[2]);box(.45,.03,.03,0x9ab040,.5,.0,0,v);bewegt(v,t=>{v.rotation.z=-Math.max(0,Math.sin(t*2.2+i))*.5})});
  [[1.8,-.4],[-2.6,-6.6],[3.8,-6.0],[-4.6,-2.6]].forEach((p,i)=>{R.i('sphT',p[0],.32,p[1],.48,.34,.42,[0xc8b468,0xb8a456][i%2],i);for(let k=0;k<4;k++)R.i('box',p[0]+Math.cos(k*1.6)*.8,.1,p[1]+Math.sin(k*1.6)*.6,.6,.03,.04,0xc8b468,k)});
  for(let i=0;i<24;i++){const a=i*.83,q=2+(i*3)%5;R.i('box',TX+Math.cos(a)*q,.1,TZ+Math.sin(a)*q,.5,.025,.035,[0x9ab040,0xc8b468][i%2],a*2)}
  /* Vogelkundlerin am Spektiv, Kind zeichnet, Gast fotografiert, Kind mit Fernglas, Ranger zeigt */
  {const r=-2.39,m=svR(R,6.4,3.4,r,2,{weste:0x4a6a5a,s:1.3});m.ar.rotation.x=-1.4;m.al.rotation.x=-1.4;const s=grp(6.4+Math.sin(r)*1.0,0,3.4+Math.cos(r)*1.0,g);s.rotation.y=r;[0,2.1,4.2].forEach(a=>{const b=cyl(.04,2.6,0x3a3a3e,Math.sin(a)*.3,1.22,Math.cos(a)*.3,s);b.rotation.set(Math.cos(a)*.2,0,-Math.sin(a)*.2)});const t=cyl(.16,1.1,0x4a5a4a,0,2.6,.1,s);t.rotation.x=1.3;R.k(6.4+Math.sin(r)*1.0,3.4+Math.cos(r)*1.0,.5)}
  {const q=grp(-5.6,0,-.6,g);q.rotation.y=1.1;const l=cyl(.36,3,SVF.holz,0,.36,0,q,true);l.rotation.z=Math.PI/2;R.kasten(-5.6,-.6,3,.8,1.1);const k=svMensch(-5.6,-.6,1.1,1,{s:1,sitzt:1,y:.7},g);const b=grp(0,-.7,.25,k.al);box(.6,.45,.03,0xf6f2e6,0,0,0,b);box(.4,.2,.032,0x9ab040,0,.05,.001,b);k.al.rotation.x=-1.0;armSchwung(k,'ar',.9,.12,3,0)}
  {const h=svR(R,-4.8,3.6,-2.6,6,{gast:1,s:1.3});const c=grp(0,-.8,.2,h.ar);box(.4,.28,.22,0x2a2a2e,0,0,.05,c);cyl(.1,.2,0x1a1a1e,0,-.05,.2,c).rotation.x=Math.PI/2;h.ar.rotation.x=-2.3;h.al.rotation.x=-2.2}
  svR(R,3.0,2.2,Math.PI+.3,5,{s:1,fernglas:1});{const r=svR(R,-2.8,.8,2.5,0,{ranger:1});armSchwung(r,'ar',2.5,.2,1.2,0)}
  {const q=grp(4.6,0,6.4,g);q.rotation.y=-.5;box(3,.12,.7,SVF.holz,0,.6,0,q,true);[-1.2,1.2].forEach(x=>box(.2,.6,.6,SVF.holzD,x,.3,0,q));R.kasten(4.6,6.4,3.2,1,-.5);svMensch(5.1,6.65,-.5,12,{gast:1,sitzt:1,y:.67},g)}
  /* junge Akazie vorn links mit drei Nestern; Vogeltränke vorn rechts (flache Steinschale), zwei Vögel trinken */
  {const p=R.P(-6.6,6.4);svAkazie(p[0],p[1],.55);for(let i=0;i<3;i++){const x=-6.6+Math.cos(i*2.1)*1.4,z=6.4+Math.sin(i*2.1)*1.2;R.i('cyl',x,3.4,z,.025,.5,.025,0x8a7a3a);R.i('sphT',x,2.8,z,.32,.4,.34,[0x8aa040,0xc8b468,0x9aac52][i],i);R.i('cyl',x+.12,2.38,z,.11,.36,.11,0x7a9036)}svWeber(g,-6.6+1.4,3.98,6.4,1.1,2)}
  {const x=8.4,z=3.4;cyl(1.1,.5,0xa89c8c,x,.25,z,g,true);cyl(.9,.06,0x6aa0d0,x,.5,z,g);for(let i=0;i<6;i++)R.i('sphT',x+Math.cos(i*1.05)*1.35,.2,z+Math.sin(i*1.05)*1.35,.35,.22,.3,[0xb4a088,0xa8947c][i%2],i);R.k(x,z,1.5);
    [[.6,0,2.8],[-.5,.4,.3]].forEach((p,i)=>{const v=svWeber(g,x+p[0],.56,z+p[1],1.1,p[2]);bewegt(v,t=>{v.rotation.z=-Math.max(0,Math.sin(t*1.8+i*2))*.6})})}
  [[-9.6,1],[10.2,-5.6],[-9.8,-6.8],[9.8,1.4]].forEach((p,i)=>{const q=R.P(p[0],p[1]);if(i===1)svAkazie(q[0],q[1],.8);else svBusch(q[0],q[1],.9)});
  anRand(R,44,11.6,12.8)}

/* ---------- Hohler Baobab: riesiger Flaschenbaum mit Höhlung zum Hineingehen, Flughunde innen, Früchte, Kinder messen den Umfang mit einem Seil ---------- */
/* Flughund hängt kopfüber (Füße oben), Flügel eingewickelt */
function kwFlughund(par,x,y,z,ry){const g=grp(x,y,z,par);g.rotation.y=ry||0;g.scale.setScalar(1.35);cyl(.03,.14,0x2a2018,-.06,-.06,0,g);cyl(.03,.14,0x2a2018,.06,-.06,0,g);sph(.22,0x7a5a40,0,-.5,0,g,1,1.7,.9);sph(.2,0x4a3a2e,0,-.48,0,g,1.25,1.6,1.1);
  const k=grp(0,-.92,0,g);sph(.14,0xb07a42,0,0,0,k,1,1.1,1);const s=cone(.08,.16,0x7a4a2a,0,-.14,.08,k);s.rotation.x=Math.PI*.8;[-1,1].forEach(q=>{cone(.05,.12,0x3a2a20,q*.08,.1,0,k).rotation.z=Math.PI+q*.3;sph(.025,0x0a0808,q*.06,-.02,.12,k)});
  bewegt(k,t=>{k.rotation.y=Math.sin(t*.7+x)*.4});return g}
/* fliegender Flughund kreist (Mitte cx,cz lokal in par) */
function kwFlughundFlug(par,cx,cz,r,y,ph,v){const g=grp(0,y,0,par);sph(.2,0x4a3a2e,0,0,0,g,1.6,.7,.8);sph(.13,0x8a5a32,.36,.04,0,g);const W=[-1,1].map(q=>{const w=grp(0,0,q*.1,g);box(.5,.02,.75,0x2e241e,0,0,q*.38,w);box(.08,.03,.75,0x4a3a2e,.24,.01,q*.38,w);return w});
  bewegt(g,t=>{const a=t*v+ph;g.position.set(cx+Math.cos(a)*r,y+Math.sin(t*1.3+ph)*.5,cz+Math.sin(a)*r);g.rotation.y=-a-Math.sign(v)*Math.PI/2;const f=Math.sin(t*9+ph)*.7;W[0].rotation.x=-f;W[1].rotation.x=f});return g}
/* Höhe der Innendecke (Profil P) im Abstand r von der Mitte */
function kwYdecke(P,r){for(let k=1;k<P.length;k++)if(P[k][0]<=r){const a=P[k-1],b=P[k];return a[1]+(b[1]-a[1])*(a[0]-r)/((a[0]-b[0])||1)}return P[P.length-1][1]}
function ortKwBaobab(){const R=rahmen('Hohler Baobab'),g=R.g,CZ=-3.6,GA=1.0;
  R.sch(0,0,14.6,0xd0b282,.04);R.sch(0,CZ,4.95,0xb0946a,.08);
  /* Stamm: außen hell, innen dunkler; die Öffnung (vorn, zum Weg) ist 4,3 hoch und etwa 5 breit */
  const PO=[[5.7,0],[5.9,1.2],[5.85,3],[5.5,5.2],[5.0,7.4],[4.3,9.4],[3.6,11],[3.1,12.2],[2.8,13],[1.4,13.35],[0,13.45]],PI=[[5.05,0],[5.25,1.2],[5.2,3],[4.85,5.2],[4.3,7.2],[3.3,8.6],[1.8,9.4],[0,9.6]],YT=4.3,B=grp(0,0,CZ,g),FA=SVF.baobab,FI=0x5e4c3e;
  const MA=new THREE.MeshLambertMaterial({color:FA,emissive:0x30281f,side:THREE.DoubleSide});kwDreh(B,PO,FA,0,0,0,30,GA/2,Math.PI*2-GA,true).material=MA;kwDreh(B,PI,FI,0,0,0,30,GA/2,Math.PI*2-GA);
  kwDreh(B,[[kwR(PO,YT),YT]].concat(PO.filter(p=>p[1]>YT)),FA,0,0,0,6,-GA/2,GA,true).material=MA;kwDreh(B,[[kwR(PI,YT),YT]].concat(PI.filter(p=>p[1]>YT)),FI,0,0,0,6,-GA/2,GA);
  {const r=kwMeshD(B,new THREE.RingGeometry(kwR(PI,YT),kwR(PO,YT),8,1,Math.PI/2-GA/2,GA),0x7a6656,0,YT,0);r.rotation.x=Math.PI/2}
  [-1,1].forEach(s=>{const a=s*GA/2,ri=(kwR(PI,1)+kwR(PO,1))/2,b=box(kwR(PO,1)-kwR(PI,1)+.1,YT,.06,0x7a6656,Math.sin(a)*ri,YT/2,Math.cos(a)*ri,B);b.rotation.y=a-Math.PI/2});
  /* Rinde: senkrechte Wülste, die dem Stamm folgen */
  for(let i=0;i<20;i++){const a=GA/2+.12+i/20*(Math.PI*2-GA-.24);let pa=null;[.1,2.4,5.4,8.4,10.8].forEach(y=>{const r=kwR(PO,y)+.02,p=[Math.sin(a)*r,y,Math.cos(a)*r];if(pa)deStab(B,pa,p,.14,i%2?0x8a7868:0xa89888);pa=p})}
  /* knorrige Äste oben, spärliches Laub, hängende Früchte und große weiße Blüten */
  const E=[];for(let i=0;i<6;i++){const a=i*1.047+.3,e=[Math.cos(a)*3.8,15.6+(i%2)*.8,Math.sin(a)*3.8];deStab(B,[Math.cos(a)*1.2,12.6,Math.sin(a)*1.2],e,.62,FA);sph(.62,FA,e[0],e[1],e[2],B);
    [-1,1].forEach(q=>{const b=a+q*.42,f=[Math.cos(b)*6.4,e[1]+1.2+(q>0?.4:0),Math.sin(b)*6.4];deStab(B,e,f,.28,FA);E.push(f);R.i('sph',f[0],f[1]+.5,CZ+f[2],1.3,.55,1.2,[0x6f8f3a,0x7d9a42][(i+q+2)%2],b)})}
  E.forEach((f,i)=>{for(let k=0;k<2;k++){const L=1.4+((i+k)%3)*.5,x=f[0]+(k?.5:-.4),z=f[2]+(k?-.3:.4);R.i('cyl',x,f[1]-L/2,CZ+z,.03,L,.03,0x6a5a3a);R.i('sphT',x,f[1]-L-.45,CZ+z,.32,.55,.32,[0x8a8a62,0x9a946a][k],i)}
    if(i%4===1){R.i('sph',f[0],f[1]-1.0,CZ+f[2],.36,.3,.36,0xf6f2e6);R.i('cyl',f[0],f[1]-1.25,CZ+f[2],.08,.4,.08,0xe8d8a0)}});
  [[0,2],[4,3],[9,1]].forEach((p,i)=>{const f=E[p[0]],P=grp(f[0]+.1,f[1],f[2],B);cyl(.03,p[1]*.6+1,0x6a5a3a,0,-(p[1]*.6+1)/2,0,P);sph(.34,0x8e8a62,0,-(p[1]*.6+1)-.45,0,P,1,1.6,1);bewegt(P,t=>{P.rotation.x=Math.sin(t*1.2+i)*.12;P.rotation.z=Math.sin(t*.9+i*2)*.1})});
  /* innen: Flughunde hängen unter der Decke, zwei fliegen eine Runde; Kind mit Taschenlampe, Rangerin */
  [[1.2,-.4],[-1.0,.8],[.2,1.6],[-1.6,-1.2],[2.2,.9],[.5,-1.9]].forEach((p,i)=>{const r=Math.hypot(p[0],p[1]);let y=9.55;for(let k=1;k<PI.length;k++)if(PI[k][0]<=r){const a=PI[k-1],b=PI[k];y=a[1]+(b[1]-a[1])*(a[0]-r)/((a[0]-b[0])||1);break}kwFlughund(B,p[0],y-.05,p[1],i)});
  kwFlughundFlug(B,0,0,2.4,6.4,0,.7);kwFlughundFlug(B,0,0,1.8,5.4,3,-.85);
  {const k=svR(R,1.6,CZ-1.4,-2.6,1,{s:1});armSchwung(k,'ar',2.6,.25,.8,0);const l=grp(0,-.8,0,k.ar);cyl(.07,.4,0x2a2a2e,0,0,0,l);const c=new THREE.Mesh(gCone,new THREE.MeshBasicMaterial({color:0xfff2b0,transparent:true,opacity:.3,depthWrite:false,blending:THREE.AdditiveBlending}));c.scale.set(.55,2.4,.55);c.position.y=-1.4;l.add(c);
    const r=svR(R,-1.8,CZ+.2,-.9+Math.PI,0,{ranger:1,hut:0});armSchwung(r,'ar',2.7,.2,1,1)}
  /* innen an der Wand: Holzbank, Solarlaterne auf dem Boden, weitere Flughunde an der schrägen Decke */
  {const q=grp(0,0,CZ-3.7,g);box(3.2,.12,.7,SVF.holz,0,.6,0,q,true);[-1.3,1.3].forEach(x=>box(.2,.6,.6,SVF.holzD,x,.3,0,q));R.kasten(0,CZ-3.7,3.4,.9,0);
    const l=grp(-2.6,0,CZ-2.4,g);box(.4,.5,.4,0x3a3a3e,0,.25,0,l,true);const lb=new THREE.Mesh(gSph,new THREE.MeshBasicMaterial({color:0xfff0b0}));lb.scale.set(.16,.2,.16);lb.position.y=.62;l.add(lb);box(.5,.04,.5,0x1f3d78,0,.86,0,l);R.k(-2.6,CZ-2.4,.4);
    [[2.9,1.6],[-2.8,1.8],[3.2,-1.2],[-3.0,-1.6],[.6,-3.2]].forEach((p,i)=>{const r=Math.hypot(p[0],p[1]);kwFlughund(B,p[0],kwYdecke(PI,r)-.05,p[1],i*1.3)})}
  for(let i=0;i<8;i++){const a=i*.8,q=1.2+(i%3)*1.0;R.i('sphT',Math.cos(a)*q,.14,CZ+Math.sin(a)*q,.25,.12,.18,[0x8a7a52,0x6a5a3a][i%2],a)}
  /* Ring aus Hindernissen um den Stamm, die Öffnung bleibt frei */
  {const n=26,A0=GA/2+.06,A1=Math.PI*2-GA/2-.06;for(let i=0;i<n;i++){const a=A0+(A1-A0)*i/n,b=A0+(A1-A0)*(i+1)/n,r=5.4;R.linie(Math.sin(a)*r,CZ+Math.cos(a)*r,Math.sin(b)*r,CZ+Math.cos(b)*r,.45)}}
  /* Kinder halten ein Seil um den Stamm und messen den Umfang, Lehrerin schreibt auf */
  {const RK=6.75,Y=1.5;const sg=grp(0,Y,CZ,g);sg.rotation.y=-Math.PI*.86;const s=mesh(bwGeo('kwSeil',()=>new THREE.TorusGeometry(6.02,.05,5,60,Math.PI*1.32)),0xd8c8a0,0,0,0,1,1,1,sg);s.rotation.x=Math.PI/2;
    for(let i=0;i<7;i++){const th=Math.PI*.88+i*Math.PI*1.28/6,x=Math.cos(th)*RK,z=CZ+Math.sin(th)*RK,m=svR(R,x,z,Math.atan2(-Math.cos(th),-Math.sin(th)),i*3+1,{s:1});m.ar.rotation.x=-1.45;m.al.rotation.x=-1.45;if(i===3)bewegt(m.kopf,t=>{m.kopf.rotation.y=Math.sin(t*.8)*.4})}
    const t=svR(R,-7.6,CZ+3.6,2.2,4,{s:1.3});const b=grp(0,-.8,.25,t.al);box(.5,.66,.04,0xf6f2e6,0,0,0,b);t.al.rotation.x=-1.2;armSchwung(t,'ar',1.1,.15,2.8,0)}
  /* Tisch mit Baobab-Früchten: aufgebrochen, innen weißes, trockenes Fruchtfleisch; Frau erklärt, Kind probiert */
  {const q=grp(7.8,0,4.4,g);q.rotation.y=-.6;box(3.2,.12,1.3,SVF.holz,0,.95,0,q,true);[[-1.4,-.5],[1.4,-.5],[-1.4,.5],[1.4,.5]].forEach(p=>box(.12,.95,.12,SVF.holzD,p[0],.47,p[1],q));
    for(let i=0;i<4;i++)sph(.3,0x8e8a62,-1.1+i*.35,1.22,-.25,q,1,1.6,1).rotation.z=Math.PI/2;[[.2,.2],[.8,.25]].forEach(p=>{const h=sph(.32,0x7a7452,p[0],1.12,p[1],q,1.5,.5,1);sph(.27,0xf4f0e4,p[0],1.18,p[1],q,1.45,.3,.9)});
    cyl(.35,.18,0xc8402e,1.3,1.1,-.2,q);for(let i=0;i<6;i++)sph(.08,0xf8f4ea,1.2+(i%3)*.1,1.22,-.25+Math.floor(i/3)*.1,q,1,.8,1);R.kasten(7.8,4.4,3.4,1.5,-.6);
    const f=svR(R,8.9,2.6,-.6+Math.PI,7,{s:1.3,rock:true});armSchwung(f,'ar',1.4,.3,1.6,0);const k=svR(R,6.4,5.8,-.6+Math.PI*.95,5,{s:1});k.ar.rotation.x=-2.4}
  /* Früchte im Sand, junger Baobab, Bank, Rand */
  for(let i=0;i<7;i++){const a=i*.9+2.2,q=7.4+(i%2);R.i('sphT',Math.cos(a)*q,.3,CZ+Math.sin(a)*q,.3,.28,.5,0x8e8a62,a)}
  {const q=R.P(-9.4,6.6);svBaobab(q[0],q[1],.22);}{const q=grp(-9.8,0,1.4,g);q.rotation.y=1.3;box(3,.12,.7,SVF.holz,0,.6,0,q,true);[-1.2,1.2].forEach(x=>box(.2,.6,.6,SVF.holzD,x,.3,0,q));R.kasten(-9.8,1.4,3.2,1,1.3);svMensch(-9.8,1.4,1.3,10,{gast:1,sitzt:1,y:.67},g)}
  [[10.6,-6],[-10.4,-8.6],[11.4,-1]].forEach((p,i)=>{const q=R.P(p[0],p[1]);if(i===2)svEuphorbie(q[0],q[1],.8);else svBusch(q[0],q[1],1)});
  anRand(R,48,13.4,14.8);kwLoesen(g)}

/* ---------- Ameisen-Akazie: Flötenakazie mit hohlen Dornenkugeln, Ameisen auf den Zweigen, Giraffe zieht den Kopf zurück, der Wind pfeift ---------- */
/* Dornenkugel mit zwei langen weißen Dornen und einem Loch (lokal in par, Zweigrichtung d) */
function kwGalle(par,x,y,z,s,c,a){const g=grp(x,y,z,par);g.rotation.y=a;g.scale.setScalar(s);sph(.24,c,0,0,0,g,1,.95,1.1);[-1,1].forEach(q=>{const d=cone(.035,.9,0xf4f0e2,0,0,q*.62,g);d.rotation.x=q*Math.PI/2});sph(.05,0x1a1210,.2,.08,.08,g);return g}
/* Flötenakazie (lokal in par): Stamm, Äste, Zweige mit Dornenkugeln, die im Wind schwingen; ameisen = Anzahl laufender Ameisen */
function kwFloete(par,s,schwingt,ameisen){const g=grp(0,0,0,par),C=[0x3a2828,0x5a3a30,0x4a3030,0x7a6a3a],RI=0x5a4a3a;g.scale.setScalar(s);deStab(g,[0,0,0],[.15,2.2,0],.22,RI).castShadow=true;let n=0;const Z=[];
  const zweig=(a0,b,len,steig,j)=>{const z=grp(a0[0],a0[1],a0[2],g),d=[Math.cos(b)*len,steig,Math.sin(b)*len];deStab(z,[0,0,0],d,.06,RI);
    [.3,.62,.92].forEach((f,k)=>kwGalle(z,d[0]*f,d[1]*f+.05,d[2]*f,.8+((j+k)%3)*.15,C[(j+k)%4],-b));
    [.45,.8,1].forEach((f,k)=>sph(.42,[0x7a9a4a,0x8aa452][k%2],d[0]*f,d[1]*f+.25,d[2]*f,z,1.1,.3,.8));Z.push({z,d});
    if(schwingt)bewegt(z,t=>{z.rotation.z=Math.sin(t*1.6+j)*.05+Math.sin(t*3.7+j*2)*.015;z.rotation.x=Math.sin(t*1.3+j*1.7)*.04});return z};
  for(let i=0;i<5;i++){const a=i*1.256+.3,e=[Math.cos(a)*2.0,3.6+(i%2)*.8,Math.sin(a)*2.0];deStab(g,[.15,2.2,0],e,.13,RI);[-1,1].forEach(q=>zweig(e,a+q*.5,1.8,.9+(q>0?.4:0),i*2+(q>0?1:0)))}
  [[1.4,1.1],[3.9,1.5]].forEach((p,i)=>zweig([.1,p[1],0],p[0],1.7,.5,11+i));
  /* Ameisen laufen auf einigen Zweigen hin und her */
  for(let i=0;i<Math.min(ameisen||0,Z.length);i++){const q=Z[(i*3)%Z.length],A=grp(0,0,0,q.z);[0,.12,.22].forEach((x,k)=>sph(.05-k*.008,0x1a1210,x,.05,0,A));bewegt(A,t=>{const u=(1-Math.cos(t*.5+i))/2,d=Math.sin(t*.5+i);A.position.set(q.d[0]*u,q.d[1]*u+.04,q.d[2]*u);A.rotation.y=Math.atan2(-q.d[2]*d,q.d[0]*d)})}
  return g}
function ortKwAmeisen(){const R=rahmen('Ameisen-Akazie'),g=R.g,TX=1,TZ=-3.4;
  R.sch(0,0,11.6,0xd0a87a,.04);R.sch(TX,TZ,4.6,0xb8865a,.08);
  {const t=grp(TX,0,TZ,g);kwFloete(t,1.15,true,7);R.k(TX,TZ,.5);for(let i=0;i<16;i++){const a=i*.7,q=1+(i%4)*.7;R.i('box',TX+Math.cos(a)*q,.1,TZ+Math.sin(a)*q,.6,.03,.04,0xf2eee0,a)}}
  /* der Wind pfeift über die Löcher der Kugeln: Schallbögen an einer tiefen Kugel */
  {const w=grp(TX+1.0,2.05,TZ+.9,g);w.rotation.y=-.8;for(let i=0;i<3;i++){const m=new THREE.Mesh(bwGeo('kwSchall',()=>new THREE.TorusGeometry(.5,.03,4,12,Math.PI*.7)),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.7,depthWrite:false}));m.rotation.z=-Math.PI*.35;w.add(m);bewegt(m,t=>{const u=(t*.6+i/3)%1;m.scale.setScalar(.3+u*1.6);m.position.x=u*1.2;m.material.opacity=.75*(1-u)})}}
  /* Giraffe will fressen, die Ameisen beißen, sie zieht den Kopf zurück */
  {const W=grp(-7.2,0,-3.0,g),t=svGiraffe(W,{na:.85});leben(t);bewegt(W,t2=>{const u=Math.max(0,Math.sin(t2*.45));W.position.x=-7.2-u*1.1+Math.sin(t2*.2)*.05});R.k(-7.6,-3.0,1.7);R.k(-6.0,-3.0,1.2)}
  /* Junge Flötenakazie daneben */
  {const t=grp(-4.6,0,-8.2,g);kwFloete(t,.55,false,0);R.k(-4.6,-8.2,.6)}
  /* Modell einer aufgeschnittenen Dornenkugel: innen wohnen Ameisen mit Larven */
  {const q=grp(6.4,0,2.0,g);q.rotation.y=-.9;cyl(.12,1.3,SVF.holzD,0,.65,0,q,true);box(.8,.08,.8,SVF.holz,0,1.3,0,q);const k=grp(0,2.3,0,q);sph(1,0x4a3030,0,0,-.1,k,1,1,.5);const f=cyl(.92,.06,0xc89a6a,0,0,.32,k);f.rotation.x=Math.PI/2;const h=cyl(.68,.06,0x3a2418,0,0,.36,k);h.rotation.x=Math.PI/2;
    [-1,1].forEach(s=>{const d=cone(.14,2.6,0xf4f0e2,s*2.1,0,0,k);d.rotation.z=-s*Math.PI/2});for(let i=0;i<5;i++){const a=i*1.25,A=grp(Math.cos(a)*.4,Math.sin(a)*.4,.42,k);A.rotation.z=a+1.6;[0,.1,.18].forEach((x,j)=>sph(.05-j*.008,0x1a1210,x,0,0,A))}for(let i=0;i<4;i++)sph(.07,0xf6f0e0,-.15+i*.1,-.15+(i%2)*.1,.42,k,1.4,1,1);sph(.06,0x1a1210,.7,.6,.36,k);R.k(6.4,2.0,.6)}
  /* Forscherin hält die Lupe an eine Kugel, Kind mit Lupe, Kind zeigt auf die Giraffe, Gast fotografiert */
  {const f=svR(R,3.2,-.8,-2.4,2,{weste:0x6a7a4a,s:1.3});f.ar.rotation.x=-2.3;kwLupe(grp(0,-.82,0,f.ar),0,0,0,1).rotation.x=Math.PI/2;const nb=grp(0,-.8,.25,f.al);box(.45,.6,.04,0xf6f2e6,0,0,0,nb);armSchwung(f,'al',1.1,.1,1.8,0);
    const k=svR(R,-.6,-1.2,Math.PI*.95,1,{s:1});armSchwung(k,'ar',1.9,.15,1.4,0);kwLupe(grp(0,-.82,0,k.ar),0,0,0,.9).rotation.x=Math.PI/2;
    const z=svR(R,-4.0,1.8,-2.2,9,{s:1});armSchwung(z,'ar',2.2,.2,2.4,0);const h=svR(R,-6.0,3.4,-2.6,6,{gast:1,s:1.3});const c=grp(0,-.8,.2,h.ar);box(.4,.28,.22,0x2a2a2e,0,0,.05,c);h.ar.rotation.x=-1.6;h.al.rotation.x=-1.5;
    const m=svR(R,6.0,4.0,Math.PI-.9+.6,13,{s:1});m.ar.rotation.x=-1.1}
  [[-9.4,4.8],[9.6,-4.6],[8.2,-8]].forEach((p,i)=>{const q=R.P(p[0],p[1]);if(i===1)svAkazie(q[0],q[1],.85);else svBusch(q[0],q[1],.8)});[[-2.6,-9.2],[9.6,2.2]].forEach(p=>{const q=R.P(p[0],p[1]);svTermiten(q[0],q[1],.5)});
  anRand(R,40,10.4,11.8)}

/* ---------- Chamäleon-Busch: dichter Busch mit Chamäleons (Farbe wechselt, Augen drehen sich einzeln), eins fängt eine Fliege mit der langen Zunge, Kinder suchen ---------- */
/* Zunge und Fliege an einem Chamäleon (Gruppe c, Maul vorn bei x .62): schnellt heraus, holt die Fliege, dann kommt eine neue Fliege */
function kwZunge(c,L){const z=grp(.6,.36,0,c),Zs=grp(0,0,0,z),zu=cyl(.035,1,0xe07a8a,0,.5,0,Zs);zu.rotation.z=0;Zs.rotation.z=-Math.PI/2;const tip=sph(.07,0xd85a70,0,0,0,z);
  const F=grp(0,0,0,c);sph(.06,0x1a1a1e,0,0,0,F,1.4,1,1);sph(.04,0x8a1a1a,.07,.01,0,F);const fl=[-1,1].map(q=>{const w=box(.12,.01,.08,0xdfeef6,-.02,.04,q*.06,F);return w});
  bewegt(F,t=>{const u=(t*.2)%1;let l=0,fx=.6+L,fy=.36+.05,fz=0,sicht=true;
    if(u<.2){const f=u/.2;fx=.6+L+(1-f)*2.5;fy=.4+(1-f)*1.4;fz=Math.sin(f*7)*.4*(1-f)}else if(u<.58){fx=.6+L+Math.cos(t*5)*.08;fy=.42+Math.sin(t*7)*.06;fz=Math.sin(t*4)*.1}
    else if(u<.64)l=L*(u-.58)/.06;else if(u<.76){l=L*(1-(u-.64)/.12);fx=.6+l;fy=.36;fz=0}else{sicht=false}
    Zs.scale.set(1,Math.max(.001,l),1);Zs.visible=l>.02;tip.position.x=l;tip.visible=l>.02;F.position.set(fx,fy,fz);F.visible=sicht;fl[0].rotation.x=Math.sin(t*50)*.6;fl[1].rotation.x=-Math.sin(t*50)*.6});return z}
function ortKwChamaeleon(){const R=rahmen('Chamäleon-Busch'),g=R.g,BX=0,BZ=-3.4;
  R.sch(0,0,10.6,0xcfb27e,.04);R.sch(BX,BZ,4.4,0xa89060,.08);
  /* dichter Busch aus vielen Laubballen */
  for(let i=0;i<16;i++){const a=i*1.9,q=i<4?.3:.9+(i%3)*.4,h=1.0+((i*5)%7)*.42;R.i('sphT',BX+Math.cos(a)*q,h,BZ+Math.sin(a)*q*.9,1.2+(i%3)*.15,1.0+(i%2)*.3,1.15+(i%3)*.15,[0x4e7a34,0x5a8a3a,0x46702e,0x648f40][i%4],a)}
  for(let i=0;i<72;i++){const a=i*.61,h=.5+((i*7)%13)*.27,q=3.0*Math.sqrt(Math.max(.04,1-Math.pow((h-1.8)/2.7,2)));R.i('sph',BX+Math.cos(a)*q,h,BZ+Math.sin(a)*q*.92,.4,.26,.4,[0x6a9a44,0x5a8a3a,0x7aaa4c][i%3],a)}
  for(let i=0;i<16;i++){const a=i*1.37+.4,h=1+((i*5)%9)*.3,q=3.1*Math.sqrt(Math.max(.04,1-Math.pow((h-1.8)/2.7,2)));R.i('sph',BX+Math.cos(a)*q,h,BZ+Math.sin(a)*q*.92,.1,.1,.1,[0xf6f2e6,0xf2e8a0][i%2])}R.k(BX,BZ,3.2);
  /* Zweige ragen heraus, darauf sitzen die Chamäleons */
  const Z=[[[.8,1.6,.4],[4.1,2.2,2.1]],[[-.8,2.0,.3],[-4.1,2.6,1.8]],[[0,3.4,-.4],[.5,5.0,1.2]],[[1.0,1.3,-.8],[4.2,1.7,-2.3]],[[-1.0,1.3,-.9],[-4.0,1.8,-2.5]]];
  Z.forEach(z=>{deStab(g,[BX+z[0][0],z[0][1],BZ+z[0][2]],[BX+z[1][0],z[1][1],BZ+z[1][2]],.08,0x6a4a2a).castShadow=true;
    for(let k=0;k<3;k++){const f=.25+k*.17;R.i('sph',BX+z[0][0]+(z[1][0]-z[0][0])*f,z[0][1]+(z[1][1]-z[0][1])*f+.22,BZ+z[0][2]+(z[1][2]-z[0][2])*f,.35,.18,.3,0x6a9a44,k)}});
  const auf=(i,f,s,hoerner)=>{const z=Z[i],a=z[0],b=z[1],x=BX+a[0]+(b[0]-a[0])*f,y=a[1]+(b[1]-a[1])*f+.06,zz=BZ+a[2]+(b[2]-a[2])*f,dx=b[0]-a[0],dz=b[2]-a[2];const c=svChamaeleon(g,x,y,zz,s,Math.atan2(-dz,dx));c.rotation.z=Math.atan2(b[1]-a[1],Math.hypot(dx,dz));
    {const mm=c.children[0].material,F=[0x5aa040,0x8ab83a,0xc8b040,0x4a9a7a,0x3a8a3a,0xb88a3a],cc=new THREE.Color();bewegt(c.children[0],t=>{const f=(t*.06+i*1.37)%F.length,k=Math.floor(f);mm.color.set(F[k]).lerp(cc.set(F[(k+1)%F.length]),f-k)})}
    if(hoerner)[[.66,.52,0,.18],[.6,.66,.1,.12],[.6,.66,-.1,.12]].forEach(h=>{const k=cone(.035,h[3]*2,0x8aa86a,h[0],h[1],h[2],c);k.rotation.z=-Math.PI/2+.3});return c};
  /* 1: fängt eine Fliege mit der langen Zunge; 2: Dreihornchamäleon; 3: oben auf dem Busch; 4: schaukelt beim Gehen wie ein Blatt im Wind; 5: ein Junges */
  {const c=auf(0,.86,1.5,false);kwZunge(c,1.3)}
  auf(1,.84,1.5,true);auf(2,.86,1.3,false);
  {const c=auf(3,.8,1.45,false),x0=c.position.x,z0=c.position.z,dx=Z[3][1][0]-Z[3][0][0],dz=Z[3][1][2]-Z[3][0][2],l=Math.hypot(dx,dz),y0=c.position.y,dy=(Z[3][1][1]-Z[3][0][1])/l;bewegt(c,t=>{const u=Math.sin(t*.25)*.35;c.position.set(x0+dx/l*u,y0+dy*u,z0+dz/l*u);c.rotation.x=Math.sin(t*2.2)*.12})}
  auf(4,.86,.8,false);
  /* Kinder suchen: eins kniet und zeigt, eins mit Fernglas, eins zeigt nach oben; Rangerin mit Bildkarte; Vater */
  {const a=svMensch(-3.4,.9,Math.PI*.85,1,{s:1},g);a.g.position.y=-.3;armSchwung(a,'ar',1.7,.15,2,0);R.k(-3.4,.9,.5);
    svR(R,3.4,1.0,Math.PI-.5,5,{s:1,fernglas:1});const c=svR(R,-4.5,-.3,-2.2,9,{s:1});armSchwung(c,'ar',2.5,.2,2.6,1);
    const r=svR(R,5.4,-1.4,-2.0,2,{ranger:1});const k=grp(0,-.8,.25,r.al);box(.6,.45,.03,0xf6f2e6,0,0,0,k);const bc=box(.4,.22,.035,0x5aa040,0,0,.01,k);r.al.rotation.x=-1.3;armSchwung(r,'ar',2.0,.25,1.3,0);
    const v=svR(R,-5.6,3.0,-2.5,6,{s:1.3,gast:1});v.ar.rotation.x=-.5}
  /* Wandelröschen-Busch mit Blüten, Schmetterlinge, Fliegen; Steine, Baumstamm zum Sitzen */
  {const x=6.6,z=-6.0;R.i('sphT',x,1.0,z,1.5,1.0,1.3,0x5a8a3a);for(let i=0;i<16;i++){const a=i*.8,q=1.1+(i%3)*.15;R.i('sph',x+Math.cos(a)*q,.9+(i%4)*.28,z+Math.sin(a)*q*.85,.17,.12,.17,[0xf08a2a,0xe85a8a,0xf2c230][i%3],a)}R.k(x,z,1.5);
    [[0,.7,0xf0a020],[2,.9,0x3a7ad8],[4,.6,0xf2f0e6]].forEach((p,i)=>{const q=R.P(x+(i-1)*.6,z);falter(q[0],q[1],1.4+i*.4,1.8+i*.3,p[0],p[2])})}
  {const q=R.P(BX,BZ);biene(q[0],q[1],3.8,2.6,0,false);biene(q[0],q[1],3.2,3.2,2,false)}
  {const q=grp(-6.4,0,-1.6,g);q.rotation.y=1.2;const l=cyl(.38,3.2,SVF.holz,0,.38,0,q,true);l.rotation.z=Math.PI/2;R.kasten(-6.4,-1.6,3.2,.8,1.2);svMensch(-6.4,-1.6,1.2+Math.PI,13,{gast:1,sitzt:1,y:.72},g)}
  [[-7.4,-6],[7.6,2.4],[3.8,-8.6]].forEach((p,i)=>{const q=R.P(p[0],p[1]);if(i===0)svAkazie(q[0],q[1],.85);else svFels(q[0],q[1],.8)});
  anRand(R,36,9.6,10.8)}

function etappeKW(){[ortKwTermiten,ortKwMistkaefer,ortKwWeber,ortKwBaobab,ortKwAmeisen,ortKwChamaeleon].forEach(f=>{try{f()}catch(e){console.error('Fehler in '+f.name+':',e)}})}
/* ---------- Teil rf.js ---------- */
/* ==================== Gebiet Felsen und Raubkatzen (6 Orte, Kürzel rf) ==================== */
/* Lokale Koordinaten je Ort: +z zeigt zum Stichweg (Eingang). Der Streifen |x|<2.5 vom Eingang bis etwa zur Mitte bleibt frei. Tiere schauen nach +x. */
/* Raubkatzen ruhen, spielen, putzen sich, schauen, gähnen und klettern; keine Jagd, keine Beute, keine Knochen. */
const RF_G=[0xb0a090,0xa29282,0xbcae9c,0x948676,0xa89884];
/* Hindernis für eine ovale Grundfläche (lokal): Kreise entlang der langen Achse */
function rfOval(R,x,z,a,c){const l=Math.max(a,c),k=Math.min(a,c),n=Math.max(1,Math.ceil((l-k)/(k*.7)));for(let i=0;i<=n;i++){const o=-(l-k)+2*(l-k)*i/n;if(a>=c)R.k(x+o,z,k*.95);else R.k(x,z+o,k*.95);if(l-k<.01)break}}
/* Granitblöcke (Ellipsoide ohne Drehung, lokal): L=[[x,y,z,a,h,c,farbe]]; Blöcke am Boden bekommen ein Hindernis; liefert die Höhe der Felsoberfläche H(x,z) */
function rfFelsen(R,L){L.forEach((q,i)=>{const m=sph(1,q[6]||RF_G[i%5],q[0],q[1],q[2],R.g,q[3],q[4],q[5]);m.castShadow=true;m.receiveShadow=true;
    if(q[1]-q[4]>.2)return;const f=q[1]>0?Math.sqrt(Math.max(0,1-(q[1]/q[4])*(q[1]/q[4]))):1;rfOval(R,q[0],q[2],q[3]*f,q[5]*f)});
  return(x,z)=>{let m=0;L.forEach(q=>{const u=(x-q[0])/q[3],v=(z-q[2])/q[5],d=1-u*u-v*v;if(d>0)m=Math.max(m,q[1]+q[4]*Math.sqrt(d))});return m}}
/* Vorderseite (+z) eines Blocks q an der Stelle x, y */
function rfVorn(q,x,y){const u=(x-q[0])/q[3],v=(y-q[1])/q[4];return q[2]+q[5]*Math.sqrt(Math.max(0,1-u*u-v*v))}
/* Blickrichtung einer Figur (schaut bei 0 nach +z) und eines Tiers (schaut bei 0 nach +x) von (x,z) nach (tx,tz) */
const rfBlick=(x,z,tx,tz)=>Math.atan2(tx-x,tz-z),rfTierBlick=(x,z,tx,tz)=>Math.atan2(-(tz-z),tx-x);
/* Gras (lokal, Liste) und Steinchen im Kreis */
function rfGras(R,L,h){L.forEach((p,i)=>{const q=R.P(p[0],p[1]);svGras(q[0],q[1],h||1.2+(i%3)*.3)})}
function rfSteine(R,n,cx,cz,r0,r1,s){for(let i=0;i<n;i++){const a=i*2.39+s,q=r0+(r1-r0)*((i*.618+s)%1),x=cx+Math.cos(a)*q,z=cz+Math.sin(a)*q;if(Math.abs(x)<3&&z>R.r*.4)continue;R.i('sphT',x,.1,z,.26+(i%3)*.1,.16+(i%2)*.08,.24+(i%4)*.05,RF_G[i%5],a)}}
/* Flecken gleichmäßig über beide Rumpfseiten und den Rücken verteilt (R2-Folge) */
function rfFlecken(k,bl,bh,bw,cx,cy,col,n,gr,seed){for(let i=0;i<n;i++){const u=-.88+((i*.7548777+seed)%1)*1.76,v=-.8+((i*.5698403+seed*.7)%1)*1.6,q=1-u*u-v*v;if(q<.06)continue;const zz=bw*Math.sqrt(q)+.005;[-1,1].forEach(z=>sph(gr,col,cx+u*bl,cy+v*bh,z*zz,k,1,.85,.22))}
  for(let i=0;i<Math.round(n/3);i++){const u=-.8+((i*.7548777+seed+.3)%1)*1.6,w=-.6+((i*.5698403+seed)%1)*1.2,q=1-u*u-w*w;if(q<.1)continue;const s=sph(gr,col,cx+u*bl,cy+bh*Math.sqrt(q)+.005,w*bw,k,1,.22,.85)}}
/* Tier in den Ort setzen (lebendig), wahlweise mit Hindernis */
function rfTier(R,t,x,y,z,ry,kr,s){t.position.set(x,y,z);t.rotation.y=ry||0;if(s)t.scale.setScalar(s);leben(t);if(kr)R.k(x,z,kr);return t}
/* Löwe (o.maenn, o.liegt, o.jung, o.gaehnt, o.schau, o.leckt) auf Grundlage von svLoewe */
function rfLoewe(par,o){o=o||{};let J=null,KH=null;
  return svLoewe(par,Object.assign({},o,{x:(g,k,kh,nk,tl)=>{KH=kh;sph(.08,0x3a2a24,.62,-.12,0,kh);
      if(o.maenn){sph(.62,0x7a4a22,-.05,-.05,0,kh,.9,1.15,1.15);sph(.5,0x8a5a2a,-.2,-.35,0,nk,1.1,1.4,1.1);sph(.48,0x6a3a1a,-.1,-.55,0,kh,1,1,1.1)}
      if(o.jung)rfFlecken(k,1.2,.5,.4,0,1.0+.5*.55,0xbe8e4c,16,.1,.3);
      tl.rotation.z=-.7;
      if(o.gaehnt){J=grp(.26,-.2,0,kh);sph(.2,0xe0c494,.26,-.03,0,J,1.35,.38,.8);sph(.16,0xb84a4a,.26,.05,0,J,1.2,.16,.62);[-1,1].forEach(z=>{cone(.035,.14,0xf4eee0,.5,.1,z*.09,J);const c=cone(.035,.14,0xf4eee0,.56,-.2,z*.1,kh);c.rotation.z=Math.PI})}},
    an:(t,ph)=>{if(J){const w=Math.max(0,Math.sin(t*.45+ph)*1.5-.5);J.rotation.z=-.04-Math.sin(t*1.3)*.03-w*.75;KH.rotation.z+=w*.3}if(o.schau)KH.rotation.y=Math.sin(t*.35+ph)*.55;if(o.leckt)KH.rotation.z-=.2+Math.sin(t*2.2+ph)*.18}}))}
/* Gepard (o.jung mit grauem Rückenmantel, o.halsband mit Sender, o.schau, o.lauf) auf Grundlage von svGepard */
function rfGepard(par,o){o=o||{};let KH=null;
  return svGepard(par,Object.assign({},o,{x:(g,k,kh,nk,tl)=>{KH=kh;rfFlecken(k,1.0,.36,.28,0,1.05+.36*.55,0x1a1410,44,.06,.1);[.15,.3,-.1].forEach((y,i)=>[-1,1].forEach(z=>sph(.025,0x1a1410,.05+i*.08,y*.4,z*.2,kh)));[-1,1].forEach(z=>box(.03,.22,.02,0x1a1410,.4,-.12,z*.13,kh));for(let i=0;i<4;i++)cyl(.04,.06,0x1a1410,0,-1.0+i*.12,0,tl);
      if(o.jung){sph(1,0xd2cec4,.1,1.05+.36*.95,0,k,.85,.13,.2);sph(.2,0xd2cec4,-.05,.12,0,nk,1,1.5,1)}
      if(o.halsband){cyl(.2,.1,0x2a2a2a,0,.25,0,nk);box(.14,.14,.12,0x3a3a3e,.17,.22,0,nk)}},
    an:(t,ph)=>{if(o.schau)KH.rotation.y=Math.sin(t*.3+ph)*.7}}))}
/* Leopard (o.liegt, o.haengt: Schwanz hängt seitlich vom Ast, o.schau) auf Grundlage von svLeopard */
function rfLeopard(par,o){o=o||{};let KH=null;
  return svLeopard(par,Object.assign({},o,{x:(g,k,kh,nk,tl)=>{KH=kh;
      for(let i=0;i<30;i++){const u=-.85+((i*.7548777+.2)%1)*1.7,v=-.75+((i*.5698403+.1)%1)*1.4,q=1-u*u-v*v;if(q<.1)continue;const zz=.34*Math.sqrt(q)+.01;[-1,1].forEach(z=>{for(let j=0;j<4;j++){const a=j*1.57;sph(.035,0x2a1a10,u*1.05+Math.cos(a)*.065,.85+.42*.55+v*.42+Math.sin(a)*.065,z*zz,k,1,1,.3)}})}
      for(let i=0;i<10;i++){const u=-.75+((i*.7548777+.5)%1)*1.5,w=-.5+((i*.5698403+.3)%1)*1.0,q=1-u*u-w*w;if(q<.1)continue;for(let j=0;j<4;j++){const a=j*1.57;sph(.035,0x2a1a10,u*1.05+Math.cos(a)*.065,.85+.42*.55+.42*Math.sqrt(q)+.01,w*.34+Math.sin(a)*.065,k,1,.3,1)}}
      [[.2,.22,1],[.3,.12,-1],[.05,.28,-1],[.35,.2,1]].forEach(p=>sph(.03,0x2a1a10,p[0],p[1],p[2]*.22,kh));for(let i=0;i<4;i++)cyl(.045,.08,0x2a1a10,0,-.9+i*.15,0,tl);
      if(o.haengt){tl.rotation.y=Math.PI/2;tl.rotation.z=.9}},
    an:(t,ph)=>{if(o.schau)KH.rotation.y=Math.sin(t*.3+ph)*.6}}))}
/* Geier: art 'weiss' (Weißrückengeier), 'sperber' (Sperbergeier), 'ohren' (Ohrengeier mit nacktem rotem Kopf und Hautlappen); o.spreizt breitet die Flügel aus (Sonnenbad), o.flatter schneller */
const rfGeier=automerge(function(par,o){o=o||{};const g=grp(0,0,0,par),A=o.art||'weiss',
    F=A==='ohren'?0x3e2e24:(A==='sperber'?0x6a5440:0x5e4634),FL=A==='sperber'?0x7e6648:0x4a3626,KO=A==='ohren'?0xd86a62:(A==='sperber'?0xc8c0b4:0x4a4644),KR=A==='ohren'?0x5a4a3c:0xeee6d6,SN=A==='ohren'?0xd8ccb0:(A==='sperber'?0xe8d488:0x2a2420);
  sph(.6,F,0,1.0,0,g,1.1,.9,.85).castShadow=true;sph(.36,KR,.42,1.32,0,g,.7,.55,.85);sph(.3,dk(F,1.1),.35,.95,0,g,.9,.9,.8);
  if(A==='ohren')[-1,1].forEach(z=>sph(.2,0xf0ece2,.12,.62,z*.32,g,1,.9,.7));
  if(A==='sperber')for(let i=0;i<12;i++)[-1,1].forEach(z=>sph(.07,0xe0d2b8,-.45+(i%4)*.24,.85+Math.floor(i/4)*.17,z*(.47-Math.abs((i%4)-1.5)*.04),g,1.4,.6,.4));
  let W=null;
  if(o.spreizt){W=[-1,1].map(z=>{const w=grp(-.05,1.25,z*.38,g);box(.95,.06,1.3,FL,0,0,z*.65,w);box(.72,.05,1.1,FL,-.1,0,z*1.8,w);for(let i=0;i<5;i++){const f=box(.6,.04,.11,0x2a1a10,.12-i*.16,0,z*2.5,w);f.rotation.y=z*(-.25+i*.12)}box(.3,.055,2.2,0x2a1a10,-.42,0,z*1.25,w);if(A==='weiss')box(.4,.07,1.0,0xe8e0d0,.2,.01,z*.6,w);return w})}
  else[-1,1].forEach(z=>{sph(.55,FL,-.2,1.05,z*.42,g,1.2,.8,.25);box(.5,.05,.16,0x2a1a10,-.8,.9,z*.38,g)});
  if(A==='weiss')sph(.3,0xece4d4,-.5,1.32,0,g,.8,.25,.5);
  box(.5,.1,.5,0x3a2818,-.75,.75,0,g);[-1,1].forEach(z=>{box(.28,.05,.2,0x6a6058,.05,.03,z*.2,g);cyl(.05,.4,0x6a6058,0,.25,z*.2,g)});
  const nk=grp(.55,1.4,0,g);cyl(.07,.4,KO,0,.18,0,nk);const kh=grp(0,.4,0,nk);sph(.14,KO,0,0,0,kh,1.2,1,1);const s=cone(.06,.22,SN,.2,-.02,0,kh);s.rotation.z=-1.9;sph(.05,SN,.12,.01,0,kh,1.4,1,1);[-1,1].forEach(z=>sph(.03,0x1a1414,.06,.05,z*.11,kh));
  if(A==='ohren')[-1,1].forEach(z=>sph(.06,0xc85a54,-.02,-.14,z*.1,kh,.6,1.5,.4));
  const ph=rnd()*6,v=o.flatter?3.2:1.1;g.userData.anim=t=>{nk.rotation.z=Math.sin(t*.5+ph)*.3-.2+(o.trinkt?-.9-Math.max(0,Math.sin(t*.6+ph))*.4:0);nk.rotation.y=Math.sin(t*.3+ph)*.5;kh.rotation.z=Math.sin(t*1.3)*.1;
    if(W)W.forEach((w,i)=>{w.rotation.x=(i?-1:1)*((o.flatter?-.02:.18)+Math.sin(t*v+ph)*(o.flatter?.22:.08))})};return g});
/* Klippschliefer (lebt auf Felsen), Siedleragame (blau mit orangem Kopf, macht Liegestütze) */
function rfSchliefer(par,x,y,z,ry){const g=grp(x,y,z,par);g.rotation.y=ry||0;const F=0x7a6a58;sph(.32,F,0,.26,0,g,1.35,.8,1).castShadow=true;sph(.22,0x9a8a74,.05,.18,0,g,1.1,.6,.9);const k=grp(.38,.34,0,g);sph(.16,F,0,0,0,k,1.15,1,.95);sph(.05,0x2a2420,.18,-.02,0,k);
  [-1,1].forEach(s=>{sph(.03,0x111111,.1,.06,s*.1,k);sph(.05,0x5a4a3a,-.06,.12,s*.1,k,.6,1,.5)});[[.22,1],[.22,-1],[-.22,1],[-.22,-1]].forEach(p=>sph(.07,0x5a4a3a,p[0],.05,p[1]*.16,g,1.2,.7,1));
  bewegt(k,t=>{k.rotation.y=Math.sin(t*.7+x)*.4;k.rotation.z=Math.sin(t*.5+z)*.1});return g}
function rfAgame(par,x,y,z,ry){const g=grp(x,y,z,par);g.rotation.y=ry||0;const k=grp(0,0,0,g);sph(.13,0x2a4ab8,0,.1,0,k,1.7,.55,.75);sph(.09,0xe8702a,.24,.13,0,k,1.3,.8,.85);[-1,1].forEach(s=>sph(.02,0x111111,.29,.16,s*.06,k));
  for(let i=0;i<4;i++)sph(.05-i*.01,i<2?0x2a4ab8:0xe8902a,-.24-i*.13,.08,0,k,1.6,.8,.8);[[.12,1],[.12,-1],[-.12,1],[-.12,-1]].forEach(p=>{const c=cyl(.02,.16,0x2a3a8a,p[0],.05,p[1]*.1,k);c.rotation.x=p[1]*1.1});
  bewegt(k,t=>{const s=Math.max(0,Math.sin(t*3.2+x));k.position.y=s*.05;k.rotation.z=s*.12;k.rotation.y=Math.sin(t*.7+z)*.15});return g}
/* Taschenlampe in der Hand (Arm arm der Figur m) mit hellem Lichtkegel der Länge L */
function rfLampe(m,arm,L,r){const q=grp(0,-.82,.1,m[arm]);cyl(.07,.36,0x2a3a5a,0,0,0,q);const gl=new THREE.Mesh(gSph,new THREE.MeshBasicMaterial({color:0xfff4c0}));gl.scale.setScalar(.08);gl.position.y=-.19;q.add(gl);
  const b=new THREE.Mesh(gCone,new THREE.MeshBasicMaterial({color:0xfff2b8,transparent:true,opacity:.16,depthWrite:false}));b.scale.set(r,L,r);b.position.y=-.19-L/2;q.add(b);return q}
/* Stativ mit Kamera oder Spektiv (lokal in par, schaut nach +z) */
function rfStativ(par,x,z,ry,h,lang,farbe){const g=grp(x,0,z,par);g.rotation.y=ry||0;[0,2.1,4.2].forEach(a=>deStab(g,[Math.sin(a)*.45,0,Math.cos(a)*.45],[0,h,0],.03,0x2a2a2e));box(.2,.12,.2,0x2a2a2e,0,h+.06,0,g);
  const k=grp(0,h+.25,0,g);box(.34,.28,.3,farbe||0x2a2a2e,0,0,-.05,k);const r=cyl(.11,lang,farbe||0x2a2a2e,0,.02,.1+lang/2,k);r.rotation.x=Math.PI/2;cyl(.13,.06,0x8aa8c0,0,.02,.1+lang,k).rotation.x=Math.PI/2;k.rotation.x=-.12;return g}

/* ---------- Löwenfelsen: Granit-Kopje, Löwe mit Mähne gähnt oben, Löwinnen ruhen auf den Felsen und im Schatten, eine putzt ein Junges, Junge balgen sich, Klippschliefer, Agame ---------- */
function ortRfLoewenfelsen(){const R=rahmen('Löwenfelsen'),g=R.g;
  R.sch(0,0,15.4,0xd6b884,.04);R.sch(-.6,-6.6,10.2,0xc4ac88,.08);R.sch(8.4,-3.4,4.6,0xb89c70,.12);
  const L=[[-1.5,0,-8,6.2,4.6,5,0xb0a090],[4.4,0,-9.6,3.6,3.4,3.4,0xa29282],[-6.6,0,-5.6,3.0,2.4,2.8,0xbcae9c],[-3.2,4.3,-9.6,2.0,1.6,1.8,0x948676],[3.2,0,-4.4,3.0,1.5,2.4,0xbcae9c],[-6.0,0,-10.6,2.6,3.0,2.4,0xa89884],[1.4,3.2,-11.2,2.6,1.6,2.0,0xa29282],[-8.6,0,-2.2,1.3,.9,1.2,0x9a8c7c],[-9.4,0,-7.8,1.9,1.6,1.7,0xb0a090],[7.0,0,-7.4,1.6,1.4,1.5,0xa89884],[.6,4.0,-9.2,1.2,.8,1.0,0xbcae9c],[-4.4,1.6,-4.2,1.3,.9,1.1,0xa29282]];
  const H=rfFelsen(R,L);
  /* Risse und Flechten auf dem Granit */
  [[-1.5,-4.2],[0,-5.6],[-3.6,-6],[4.2,-7.4],[-5.6,-4.6],[2.6,-3.2],[-1,-9.6],[4.6,-10.6],[-6.4,-8.8]].forEach((p,i)=>{const y=H(p[0],p[1]);const m=sph(.22+(i%3)*.06,[0xc4a060,0x9a9c70,0xc8b080][i%3],p[0],y-.02,p[1],g,1,.08,.8);m.rotation.y=i});
  [[0,-2.6,2.2,.9],[0,.4,1.6,1.1],[0,-4.4,1.2,.7],[1,4.8,1.6,.8],[2,-7.2,1.2,.6]].forEach(p=>{const q=L[p[0]];const c=sph(1,0x7a6e62,p[1],p[2],rfVorn(q,p[1],p[2])+.01,g,.03,p[3],.03);c.rotation.z=(p[1]%2)*.2});
  /* Felsenfeige wächst aus der Spalte zwischen den Blöcken */
  {const y0=H(2.4,-11.4)-.3,q=grp(0,0,0,g);deStab(q,[2.4,y0,-11.4],[3.0,y0+3.6,-11.8],.26,0xb8b0a0);deStab(q,[3.0,y0+3.6,-11.8],[4.4,y0+5,-11.2],.16,0xb8b0a0);deStab(q,[3.0,y0+3.6,-11.8],[1.6,y0+5.2,-12.4],.15,0xb8b0a0);deStab(q,[2.4,y0+.4,-11.4],[1.2,y0+.2,-10.6],.12,0xa8a090);
    [[3,6,-11.8,2.4],[4.6,5.6,-11,1.6],[1.4,5.8,-12.4,1.7],[2.8,7,-12.2,1.5]].forEach((p,i)=>R.i('sphT',p[0],y0+p[1],p[2],p[3],p[3]*.7,p[3]*.9,[0x4e7a34,0x5a8a3a,0x46702e][i%3],i))}
  /* Schattenbaum (Schirmakazie) rechts vor dem Felsen */
  {const p=R.P(10,-6);svAkazie(p[0],p[1],1.05)}
  /* der Löwe mit Mähne liegt oben auf dem Felsen und gähnt */
  {const x=-1.4,z=-7.4,t=rfTier(R,rfLoewe(g,{maenn:1,liegt:1,gaehnt:1}),x,H(x,z)-.02,z,-1.15);t.rotation.z=-.12;t.userData.fahrt=1}
  /* Löwin auf dem Block rechts schaut sich um, Löwin auf der flachen Platte schläft */
  rfTier(R,rfLoewe(g,{liegt:1,schau:1}),4.5,H(4.5,-9.2)-.02,-9.2,-.9).rotation.z=-.15;
  rfTier(R,rfLoewe(g,{liegt:1,na:1.35,ht:.9}),3.3,H(3.3,-4.0)-.02,-4.0,-.25).rotation.z=-.16;
  /* im Schatten der Akazie putzt eine Löwin ihr Junges */
  rfTier(R,rfLoewe(g,{liegt:1,leckt:1,na:1.2}),7.0,0,-2.8,0,1.3);rfTier(R,rfLoewe(g,{liegt:1,jung:1}),8.9,0,-2.6,Math.PI+.25,.6,.45);
  /* stehende Löwin wacht über die spielenden Jungen */
  rfTier(R,rfLoewe(g,{schau:1}),-6.6,0,1.0,-.15,1.3);
  /* zwei Junge balgen sich: eins steht auf den Hinterbeinen, eins rollt auf dem Rücken */
  {const w=grp(-3.3,0,1.5,g);const t=rfLoewe(w,{jung:1});t.scale.setScalar(.45);t.position.x=.33;leben(t);bewegt(w,tt=>{w.rotation.z=.55+Math.sin(tt*3.1)*.22;w.rotation.y=Math.sin(tt*1.3)*.3});R.k(-3,1.5,.6)}
  {const w=grp(-1.6,.26,1.6,g);w.rotation.y=Math.PI;const t=rfLoewe(w,{jung:1,lauf:1,tempo:3});t.scale.setScalar(.45);t.position.y=-.57;leben(t);bewegt(w,tt=>{w.rotation.x=2.7+Math.sin(tt*2.4)*.35});R.k(-1.6,1.6,.6)}
  /* ein Junges spielt mit dem Schwanz der stehenden Löwin */
  {const w=grp(-8.8,0,1.9,g);w.rotation.y=-.6;const t=rfLoewe(w,{jung:1});t.scale.setScalar(.42);leben(t);bewegt(w,tt=>{const s=Math.sin(tt*2.6);w.position.y=Math.max(0,s)*.35;w.rotation.z=.15+s*.12});R.k(-8.8,1.9,.6)}
  /* Klippschliefer sonnen sich auf den Felsen, Agame auf der Platte */
  [[-6.6,-5.4,.6],[-6,-10.2,2.2],[-8.6,-2.2,-.5]].forEach(p=>rfSchliefer(g,p[0],H(p[0],p[1])-.04,p[1],p[2]));rfAgame(g,1.0,H(1.0,-3.4)-.02,-3.4,.8);
  /* Jeep mit Gästen beobachtet die Löwen mit Abstand */
  {const j=svJeep(g,{leute:3,i:4,farbe:0x7a7a4a});j.position.set(10.6,0,5.2);j.rotation.y=2.38;j.scale.setScalar(.72);R.kasten(10.6,5.2,5.4,2.6,2.38)}
  /* Spuren im Sand: Löwenpfoten vom Felsen in den Schatten, umgestürzter Stamm, Steingruppen */
  {const S=grp(0,.14,0,g);for(let i=0;i<7;i++)anSpur(S,'loewe',1.2+i*.95,0,-.6-(i%2)*.5+i*.05,.24,true,0xb08e60);for(let i=0;i<5;i++)anSpur(S,'loewe',-4.6-i*.8,0,3.2+i*.5+(i%2)*.4,.22,true,0xb08e60)}
  {const q=grp(-10.6,0,5.4,g);q.rotation.y=.5;const c=cyl(.4,5.2,0x8a7a62,0,.4,0,q,true);c.rotation.z=Math.PI/2;deStab(q,[1.2,.5,0],[2.2,1.4,.5],.12,0x8a7a62);deStab(q,[-1.6,.5,0],[-2.4,1.2,-.4],.1,0x8a7a62);R.kasten(-10.6,5.4,5.4,1,.5)}
  [[-5.2,9.6,1.1],[6.4,10.6,.8],[-12.2,-1.4,1.0]].forEach(p=>{const q=R.P(p[0],p[1]);svFels(q[0],q[1],p[2])});
  rfGras(R,[[-10,3],[-4.6,5.6],[5.6,7.4],[-7.4,8.6],[-12.6,3.2],[12.8,1.6],[2.8,-1.2],[-3.6,7.6],[4.2,11.2],[-8.4,11],[8.6,9.6],[13.4,-3.4]],1.3);
  /* Gras, Steine, Rand */
  rfGras(R,[[-9.6,-6],[-10,-.6],[-5,4.2],[-8,5.4],[6,1.6],[4.4,3.6],[10.6,-1.2],[12,-7],[-3,-13.4],[8.6,-11],[-11.6,-8.6],[6.6,-13]],1.5);
  rfSteine(R,26,-.5,-6,7.5,9.5,.4);anRand(R,46,14.2,15.8)}

/* ---------- Geparden auf dem Termitenhügel: hoher Hügel mit Kaminen, Gepardin mit Sender-Halsband schaut von oben, Junge mit grauem Rückenmantel spielen davor, ein Gepard läuft eine schnelle Runde ---------- */
function ortRfGeparden(){const R=rahmen('Geparden auf dem Termitenhügel'),g=R.g;
  R.sch(0,0,12.6,0xd8bc86,.04);R.sch(0,-3,5.6,0xc8a070,.08);
  /* Laufbahn des Gepards: Oval um den Hügel */
  {const B=[];for(let i=0;i<40;i++){const a=i/40*6.283;B.push([Math.sin(a)*8.5,-2.5+Math.cos(a)*7])}
    /* der Termitenhügel: breiter Sockel, flache Kuppe, Kamine, Luftlöcher */
    const KG=new THREE.CylinderGeometry(.55,1,1,12);mesh(KG,0xb06a3c,0,1.3,-3.5,3.2,2.6,3.0,g,true);sph(1,0xb87444,0,2.6,-3.5,g,1.75,.25,1.6).castShadow=true;
    [[-1.2,-5.0,.7,4.6],[1.4,-5.3,.5,3.2],[-2.5,-3.4,.42,2.2],[2.3,-2.4,.36,1.6],[.3,-6.2,.45,2.6]].forEach((p,i)=>{cone(p[2],p[3],[0xb87444,0xa86a3e,0xc07c48][i%3],p[0],p[3]/2+(i<2?2.2:.9),p[1],g,true);sph(p[2]*.9,0xb06a3c,p[0],(i<2?2.2:.9)+.1,p[1],g,1,.6,1)});
    [[-2.7,1.2,-2.2],[2.6,.9,-1.6],[1.2,1.8,-1.2],[-1.4,2.0,-1.4],[3.1,1.1,-3.8],[-3.1,1.0,-4.4]].forEach(p=>sph(.17,0x3a2418,p[0],p[1],p[2],g,1,1,.5));
    for(let i=0;i<14;i++){const a=i*.45+.2,x=Math.cos(a)*3.3,z=-3.5+Math.sin(a)*3.1;R.i('sph',x,.25,z,.55,.35,.5,[0xb06a3c,0xa86036,0xc07a48][i%3],a)}R.k(0,-3.5,3.3);
    /* die Gepardin steht oben und schaut über die Savanne (Tränenstreifen, Sender-Halsband der Forschung) */
    {const t=rfTier(R,rfGepard(g,{halsband:1,schau:1}),0,2.82,-3.3,-1.0);t.userData.fahrt=1}
    /* Junge mit grauem Rückenmantel: eins rollt auf dem Rücken, eins springt, eins liegt und schaut */
    {const w=grp(-2.2,.24,.9,g);const t=rfGepard(w,{jung:1,lauf:1,tempo:2.5});t.scale.setScalar(.5);t.position.y=-.55;leben(t);bewegt(w,tt=>{w.rotation.x=2.75+Math.sin(tt*2)*.35});R.k(-2.2,.9,.6)}
    {const w=grp(-.4,0,1.6,g);w.rotation.y=Math.PI*.9;const t=rfGepard(w,{jung:1});t.scale.setScalar(.5);t.position.x=.3;leben(t);bewegt(w,tt=>{const s=Math.sin(tt*2.8);w.rotation.z=.25+s*.25;w.position.y=Math.max(0,s)*.25});R.k(-.4,1.6,.6)}
    rfTier(R,rfGepard(g,{jung:1,liegt:1,schau:1}),2.2,0,.6,-2.2,.6,.5);
    /* der Läufer: schnelle Runde um den Hügel, Staub hinter ihm */
    {const w=grp(0,0,0,g),t=rfGepard(w,{lauf:1,tempo:15,na:.35});leben(t);const BA=bahn(B),SM=new THREE.MeshLambertMaterial({color:0xe0d0aa,transparent:true,opacity:.45,depthWrite:false});
      const st=[0,1,2].map(i=>{const m=new THREE.Mesh(gSph,SM);w.add(m);return m});
      bewegt(w,tt=>{const p=BA.at(tt*9);w.position.set(p[0],0,p[1]);w.rotation.y=Math.atan2(-p[3],p[2]);st.forEach((s,i)=>{const f=(tt*2.2+i/3)%1;s.position.set(-1.6-f*1.8,.2+f*.5,(i-1)*.3);s.scale.setScalar(.2+f*.5)})});w.userData.fahrt=1;t.userData.fahrt=1}}
  /* toter Baum mit Gabelracke, Schirmakazie, kleiner zweiter Termitenhügel */
  {const q=grp(-10.4,0,-5.4,g);deStab(q,[0,0,0],[.3,4.2,0],.22,0x9a9088);deStab(q,[.25,3,0],[1.6,4.4,.4],.1,0x9a9088);deStab(q,[.3,4.2,0],[-.6,5.4,-.3],.09,0x9a9088);deStab(q,[.15,2,0],[-1,2.8,.2],.08,0x9a9088);R.k(-10.4,-5.4,.4);
    const v=grp(1.25,4.12,.3,q);v.rotation.y=-.5;sph(.18,0xb47ac4,0,.06,0,v,1.2,1.1,.9);sph(.15,0x6ac0d8,-.05,-.12,0,v,1.1,.8,.8);sph(.16,0x9a7a5a,-.08,.16,0,v,1.3,.7,.9);[-1,1].forEach(s=>sph(.12,0x2a70b8,-.12,.1,s*.14,v,1.5,.7,.4));
    const k=grp(.18,.26,0,v);sph(.12,0x8ab88a,0,0,0,k);cone(.04,.14,0x1a1a1a,.14,-.01,0,k).rotation.z=-1.57;[-1,1].forEach(s=>sph(.025,0x111111,.07,.03,s*.09,k));
    const sw=box(.4,.04,.1,0x2a70b8,-.38,0,0,v);[-1,1].forEach(s=>box(.32,.02,.03,0x1a4a8a,-.72,-.02,s*.04,v));bewegt(k,t=>{k.rotation.y=Math.sin(t*.8)*.7});bewegt(sw,t=>{sw.rotation.z=Math.sin(t*1.7)*.15})}
  {const p=R.P(-6.6,-10.6);svAkazie(p[0],p[1],1.0)}{const p=R.P(6.8,-10.2);svTermiten(p[0],p[1],.9)}
  /* Rangerin fährt den Jeep, Gäste schauen; Forscherin peilt mit der Antenne das Halsband an */
  {const j=svJeep(g,{leute:3,i:1,farbe:0x8a8a5a});j.position.set(10.3,0,1.2);j.rotation.y=Math.PI/2;j.scale.setScalar(.72);R.kasten(10.3,1.2,2.6,5.4,0);
    const m=svR(R,8.4,6.0,rfBlick(8.4,6,0,-3.3),6,{weste:0x3f7a4a,hut:0});const a=grp(0,-.82,.12,m.ar);cyl(.03,1.1,0x8a8a8a,0,-.3,0,a);[-.5,-.2,.1].forEach(y=>{const c=cyl(.02,.6,0xc8c8c8,0,y,0,a);c.rotation.x=Math.PI/2});box(.3,.2,.12,0x2a2a2e,0,.2,0,a);armSchwung(m,'ar',1.9,.18,.9,0)}
  rfGras(R,[[-10.4,-1],[-9.6,2.6],[-6.6,6.6],[-4.6,8.6],[5,8.4],[6.8,7.4],[11,-4.4],[10.2,-7],[-2,-11.6],[2.6,-11.4],[-4.6,-3.2],[4.6,-4.6]],1.6);
  rfSteine(R,16,0,-1,9.8,11.4,.7);anRand(R,40,11.4,12.6)}

/* ---------- Leopard im Wurstbaum: Leberwurstbaum mit langen hängenden Früchten, Leopard liegt auf dem Ast (Schwanz hängt und schwingt), zweiter Leopard klettert, Tokos, Perlhühner, Fotografin ---------- */
function ortRfLeopard(){const R=rahmen('Leopard im Wurstbaum'),g=R.g,TX=-1,TZ=-4.5;
  R.sch(0,0,12.6,0xc8b07a,.04);R.sch(-.6,-4.4,7.4,0xb49c6c,.08);
  /* Stamm mit Wurzeln und Kratzspuren, kräftige Äste */
  {const q=grp(0,0,0,g),C=0x7a6a58;cyl(.75,4.4,C,TX,2.2,TZ,q,true);sph(1.15,C,TX,.25,TZ,q,1,.5,1);for(let i=0;i<6;i++){const a=i*1.05+.3;deStab(q,[TX+Math.cos(a)*.6,.25,TZ+Math.sin(a)*.6],[TX+Math.cos(a)*2,.05,TZ+Math.sin(a)*2],.2,C)}
    for(let i=0;i<4;i++){const b=box(.05,.6,.04,0xd8c8a8,TX-.35+i*.12,1.6+i*.05,TZ+.73,q);b.rotation.z=.1}
    deStab(q,[TX,3.8,TZ],[5.0,4.6,-4.0],.32,C);deStab(q,[TX,3.6,TZ],[-5.2,6.4,-5.0],.28,C);deStab(q,[TX,3.9,TZ],[-.5,7.2,-8.2],.28,C);deStab(q,[TX,4.0,TZ],[1.5,6.8,-2.6],.24,C);deStab(q,[TX,4.1,TZ],[-1.5,7.6,-4.2],.3,C);deStab(q,[5.0,4.6,-4.0],[6.2,6.2,-4.6],.16,C);deStab(q,[-5.2,6.4,-5],[-6.4,7.6,-6],.14,C);R.k(TX,TZ,1.1)}
  /* dichte, breite Krone (oben und hinten, damit der Leopard auf dem Ast zu sehen bleibt) */
  [[0,7.9,-5,3.2],[-3.6,7.7,-5.4,2.6],[3.4,7.4,-5.2,2.6],[-1.6,8.4,-8,2.6],[2.2,8.2,-7.6,2.4],[-5.6,7.6,-7.4,2.2],[5.6,7.2,-6.8,2.0],[-.8,8.8,-5.6,2.2],[1.4,7.6,-3.0,1.8],[-3.2,7.5,-3.0,1.8],[6.4,6.8,-4.4,1.5],[-6.6,7.8,-5.2,1.6]].forEach((p,i)=>R.i('sphT',p[0],p[1],p[2],p[3],p[3]*.42,p[3]*.9,[0x3e6a2e,0x4a7a34,0x456f30][i%3],i));
  /* lange Stiele mit wurstförmigen Früchten und dunkelroten Blüten, sie pendeln leicht */
  for(let i=0;i<18;i++){const a=i*2.4,q=1.6+(i%5)*1.1,x=TX+Math.cos(a)*q,z=TZ-1+Math.sin(a)*q*.9,y0=7.4-(i%3)*.2,Ls=2.0+(i%4)*.45;if(z>-5.2&&x>.9&&x<5.4)continue;if(x<-1.6&&x>-3.6&&z>-5.4&&z<-3.6)continue;
    const f=grp(x,y0,z,g);cyl(.025,Ls,0x5a4a32,0,-Ls/2,0,f);if(i%5===4){for(let k=0;k<3;k++)sph(.12,0x7a1a28,(k-1)*.12,-Ls-.1,0,f,1,1.4,1)}else sph(.22,[0x8a7a5a,0x7e7050,0x948464][i%3],0,-Ls-.55,0,f,1,2.5,1).castShadow=true;
    bewegt(f,t=>{f.rotation.z=Math.sin(t*.8+i)*.07;f.rotation.x=Math.cos(t*.6+i*1.3)*.05})}
  /* Früchte und Blüten am Boden */
  [[1.6,-1.4,.4],[-3,-1.8,1.2],[2.8,-6.6,2],[-4.2,-6.8,.6],[.2,-8.4,2.6],[4.4,-2.2,1.6]].forEach(p=>{const m=sph(.22,0x7e7050,p[0],.22,p[1],g,1,2.5,1);m.rotation.set(Math.PI/2,p[2],0)});[[0,-2.2],[-2,-2.6],[2.2,-3.2],[-1.4,-7]].forEach(p=>sph(.12,0x7a1a28,p[0],.08,p[1],g,1,.5,1));
  /* der Leopard liegt auf dem langen Ast, der Schwanz hängt seitlich herab und schwingt */
  {const t=rfLeopard(g,{liegt:1,haengt:1,schau:1});t.position.set(2.9,4.72,-4.18);t.rotation.set(0,-.083,.13);leben(t);t.userData.fahrt=1}
  /* der zweite Leopard klettert am Stamm hinauf */
  {const w=grp(-1.72,1.5,TZ,g),t=rfLeopard(w,{lauf:1,tempo:2.2});t.rotation.z=1.25;leben(t);bewegt(w,tt=>{w.position.y=1.5+Math.sin(tt*1.1)*.12});R.k(-2.7,TZ,.6)}
  /* zwei Gelbschnabeltokos auf dem linken Ast */
  [[-3.3,-4.78,5.42,.4],[-4.3,-4.89,6.06,-.3]].forEach((p,i)=>{const v=grp(p[0],p[2],p[1],g);v.rotation.y=p[3]+Math.PI/2;sph(.22,0x2a2622,0,.3,0,v,1.3,1,.9);sph(.18,0xf2f0ea,.12,.2,0,v,1,1,.85);[-1,1].forEach(s=>{sph(.2,0x2a2622,-.08,.32,s*.15,v,1.3,.8,.35);for(let k=0;k<3;k++)sph(.03,0xf2f0ea,-.1+k*.1,.38,s*.2,v)});box(.5,.06,.14,0x2a2622,-.42,.2,0,v).rotation.z=.6;[-1,1].forEach(s=>cyl(.025,.2,0x3a3a3a,0,.1,s*.06,v));
    const k=grp(.22,.5,0,v);sph(.13,0xe8e4dc,0,0,0,k);sph(.09,0x3a3632,-.02,.08,0,k,1.2,.6,1);const s=cone(.06,.34,0xf0c030,.24,-.04,0,k);s.rotation.z=-1.85;[-1,1].forEach(q=>sph(.025,0x111111,.06,.03,q*.1,k));bewegt(k,t=>{k.rotation.z=Math.sin(t*1.4+i)*.25;k.rotation.y=Math.sin(t*.7+i)*.4})});
  /* Perlhühner picken unter dem Baum */
  [[3.2,-.6,.3],[4.4,.2,2.4],[-4.6,-1.2,1.2],[-3.6,-.2,-.6],[5.6,-1.4,3.4]].forEach((p,i)=>{const v=grp(p[0],0,p[1],g);v.rotation.y=p[2];sph(.32,0x3a3c44,0,.5,0,v,1.2,.85,.9);for(let k=0;k<12;k++)sph(.028,0xf2f2f2,-.25+(k%4)*.15,.4+Math.floor(k/4)*.12,(k%2?1:-1)*(.24-Math.abs(Math.floor(k/4)-1)*.04),v);[-1,1].forEach(s=>cyl(.025,.3,0x5a5a5a,0,.15,s*.1,v));
    const k=grp(.3,.62,0,v);sph(.09,0x4a8ac8,0,.06,0,k);cone(.04,.1,0xc84a3a,-.02,.18,0,k);sph(.04,0xd84a3a,.05,-.04,0,k);cone(.03,.08,0xd8c8a8,.12,.04,0,k).rotation.z=-1.6;bewegt(k,t=>{k.rotation.z=-.3-Math.sin(t*2.6+i)*.5});R.k(p[0],p[1],.4)});
  /* Fotografin mit Teleobjektiv, Rangerin und Kind mit Fernglas, Gast zeigt auf den Ast */
  {const r=rfBlick(5.4,5.4,2.9,-4.2),m=svR(R,5.4,5.4,r,3,{gast:1});m.ar.rotation.x=-1.4;m.al.rotation.x=-1.3;rfStativ(g,5.4+Math.sin(r)*.9,5.4+Math.cos(r)*.9,r,2.4,.9,0x2a2a2e);R.k(5.4+Math.sin(r)*.9,5.4+Math.cos(r)*.9,.5)}
  svR(R,-4.6,5.8,rfBlick(-4.6,5.8,2.9,-4.2),2,{ranger:1,fernglas:1});svR(R,-6.2,4.6,rfBlick(-6.2,4.6,2.9,-4.2),5,{s:1,fernglas:1,ruck:SVB[1]});
  {const m=svR(R,7.2,2.4,rfBlick(7.2,2.4,2.9,-4.2),8,{gast:1,ruck:SVB[5]});armSchwung(m,'ar',2.5,.25,1.4,0)}
  /* Rand: Büsche, Gras, kleiner Termitenhügel */
  {const p=R.P(8.6,-7.4);svTermiten(p[0],p[1],.8)}[[-8.8,-6.6],[9.6,-2.6]].forEach(p=>{const q=R.P(p[0],p[1]);svBusch(q[0],q[1],1.1)});
  rfGras(R,[[-8.6,1.6],[-9.6,-2.6],[-6,-9.4],[6.2,-9.6],[9.8,1.6],[-3.6,7.8],[4,8.2],[-7.6,-4]],1.4);
  rfSteine(R,14,0,-1,9.6,11.2,1.3);anRand(R,40,11.4,12.6)}

/* ---------- Geierfelsen: Felsturm mit Absätzen, Sperbergeier brüten an der Wand (weiße Kotflecken), Ohrengeier oben, Weißrückengeier sonnen sich und brüten im Baum, Geier kreisen, Forscher zählen ---------- */
function ortRfGeierfelsen(){const R=rahmen('Geierfelsen'),g=R.g;
  R.sch(0,0,12.6,0xcdb88e,.04);R.sch(0,-5.4,8.2,0xbca684,.08);
  const L=[[0,0,-6.5,6.0,2.6,4.6,0xa29282],[-.6,2.4,-7.0,4.6,2.0,3.6,0xb0a090],[.3,4.2,-7.4,3.6,1.8,2.8,0xbcae9c],[-.4,5.8,-7.7,2.6,1.7,2.2,0x948676],[.2,7.2,-7.9,1.6,1.5,1.4,0xa29282],[4.8,0,-5.6,2.8,3.8,2.6,0xb0a090],[-5.4,0,-7.6,2.6,3.2,2.8,0xbcae9c],[5.0,3.2,-7.4,2.0,1.6,1.8,0x948676],[-3.6,2.6,-9.0,2.2,2.6,2.0,0xa29282],[3.4,0,-.6,1.6,1.3,1.4,0xbcae9c],[-6.4,0,-2.6,1.4,1.0,1.2,0xa89884]];
  const H=rfFelsen(R,L),WS=0xf2eee4;
  /* weiße Kotflecken: Streifen an den Wänden unter den Sitzplätzen, Flecken auf den Absätzen */
  [[1,-2.6,3.4,1.2],[1,1.8,3.3,1],[2,1.2,5.2,.9],[2,-1.2,5.0,.8],[3,-.6,6.4,.8],[0,2.6,1.4,1.1],[0,-2.8,1.2,1.2],[5,4.4,2.2,.9],[6,-5.0,2.0,.8]].forEach(p=>{const q=L[p[0]],z=rfVorn(q,p[1],p[2]);sph(1,0xe8e4da,p[1],p[2],z+.02,g,.16,p[3]*.8,.06);sph(1,0xdedad0,p[1]+.25,p[2]+.2,rfVorn(q,p[1]+.25,p[2]+.2)+.02,g,.14,p[3]*.6,.05)});
  [[-2.4,-5.6],[1.6,-6.1],[-1.0,-6.7],[2.6,-4.8],[4.8,-5.6],[.2,-7.9]].forEach((p,i)=>{const m=sph(.5+(i%2)*.2,WS,p[0],H(p[0],p[1])-.03,p[1],g,1,.1,.8);m.rotation.y=i});
  /* Nester der Sperbergeier auf zwei Absätzen, je ein flaumiges Junges */
  [[-2.4,-5.6],[1.6,-6.1]].forEach((p,i)=>{const y=H(p[0],p[1]),q=grp(p[0],y-.05,p[1],g);cyl(.85,.3,0x6a5038,0,.15,0,q);for(let k=0;k<10;k++){const a=k*.63,c=cyl(.04,1.1,0x7a6040,Math.cos(a)*.7,.28,Math.sin(a)*.7,q);c.rotation.set(Math.PI/2,0,a)}cyl(.55,.06,0x9a8a6a,0,.32,0,q);
    const j=grp(-.1,.32,0,q);sph(.3,0xf0ece4,0,.22,0,j,1,.9,.9);const k=grp(.2,.42,0,j);sph(.13,0xe8e2d8,0,0,0,k);cone(.04,.12,0x3a3a3a,.12,0,0,k).rotation.z=-1.7;bewegt(k,t=>{k.rotation.z=Math.sin(t*2+i)*.35;k.rotation.y=Math.sin(t*.9+i)*.4});
    const e=rfGeier(q,{art:'sperber'});e.scale.setScalar(.82);e.position.set(-.5,.3,.35);e.rotation.y=i?2.6:.4;leben(e)});
  /* Sitzplätze: Sperbergeier am Absatz, Ohrengeier ganz oben, Weißrückengeier auf den Schultern des Felsens */
  [[-1.0,-6.7,1.2,'sperber',.82],[.2,-7.9,-1.4,'ohren',1],[4.8,-5.6,-1.8,'weiss',.8],[5.0,-7.4,-.9,'weiss',.8],[-5.4,-7.6,-.6,'weiss',.8],[-3.6,-9.0,.4,'sperber',.82],[2.6,-4.8,-1.2,'weiss',.8]].forEach((p,i)=>{const e=rfGeier(g,{art:p[3]});rfTier(R,e,p[0],H(p[0],p[1])-.08,p[1],p[2],0,p[4]);if(i===1)e.userData.fahrt=1});
  /* Weißrückengeier sonnt sich mit ausgebreiteten Flügeln auf dem Block vorn */
  rfTier(R,rfGeier(g,{art:'weiss',spreizt:1}),3.4,H(3.4,-.6)-.05,-.6,-1.3,0,.8);
  /* Regenpfütze: ein Geier badet und schlägt mit den Flügeln, einer trinkt */
  {R.sch(-3.4,2.0,1.9,0x9a8462,.12);R.sch(-3.4,2.0,1.5,0x7aa4bc,.16);for(let i=0;i<9;i++){const a=i*.7;R.i('sphT',-3.4+Math.cos(a)*1.85,.12,2.0+Math.sin(a)*1.8,.3,.18,.26,RF_G[i%5],a)}
    rfTier(R,rfGeier(g,{art:'weiss',spreizt:1,flatter:1}),-3.6,.02,2.2,.6,1.6,.8);rfTier(R,rfGeier(g,{art:'sperber',trinkt:1}),-1.4,0,1.7,2.9,.6,.82)}
  /* Akazie neben dem Felsen mit dem Nest eines Weißrückengeiers oben in der Krone */
  {const p=R.P(8.6,-7.2);svAkazie(p[0],p[1],1.0);const q=grp(8.6,7.05,-7.2,g);cyl(.9,.35,0x6a5038,0,.17,0,q);for(let k=0;k<8;k++){const c=cyl(.04,1.2,0x7a6040,Math.cos(k*.8)*.75,.3,Math.sin(k*.8)*.75,q);c.rotation.set(Math.PI/2,0,k*.8)}const e=rfGeier(q,{art:'weiss'});e.scale.setScalar(.8);e.position.y=.3;e.rotation.y=-1.6;leben(e)}
  /* Geier kreisen in der warmen Luft über dem Felsen */
  {const c=R.P(0,-6);[[9,17,0,.25],[12,21,2,.2],[7,25,4,-.22],[14,19,1,.18]].forEach(p=>svGeierFlug(c[0],c[1],p[0],p[1],p[2],p[3]))}
  /* Rangerin am Spektiv, Forscher schreibt die Zahl der Geier auf, Kind mit Fernglas */
  {const r=rfBlick(-6.8,4.2,0,-6),m=svR(R,-6.8,4.2,r,1,{ranger:1});m.ar.rotation.x=-1.3;m.al.rotation.x=-1.2;rfStativ(g,-6.8+Math.sin(r)*.85,4.2+Math.cos(r)*.85,r,2.5,.8,0x4a5a4a);R.k(-6.8+Math.sin(r)*.85,4.2+Math.cos(r)*.85,.5);
    const f=svR(R,-4.8,5.8,rfBlick(-4.8,5.8,0,-6),7,{weste:0x2f6fb0,hut:0});const b=grp(0,-.8,.25,f.al);box(.5,.66,.04,0xf6f2e6,0,0,0,b);f.al.rotation.x=-1.2;armSchwung(f,'ar',1.25,.12,3,0);
    svR(R,6.0,5.2,rfBlick(6,5.2,0,-6),9,{s:1,fernglas:1,ruck:SVB[4]})}
  /* Klippschliefer auf den unteren Felsen */
  [[-6.4,-2.6,.4],[-5.6,-6.4,1.2],[6.2,-4.6,-2]].forEach(p=>rfSchliefer(g,p[0],H(p[0],p[1])-.04,p[1],p[2]));
  rfGras(R,[[-9.4,-3.6],[-9,1.2],[8,1],[9.8,-2.6],[-8.6,-8],[3.6,-11.4],[-3,-11.6],[7.4,4.6]],1.4);
  rfSteine(R,22,0,-2,9.4,10.8,2.1);anRand(R,40,11.4,12.6)}

/* ---------- Erdmännchen-Kolonie: Sandfläche mit vielen Bauöffnungen, Wachen stehen aufrecht und drehen die Köpfe, andere buddeln oder sonnen sich, Junge spielen; Forscherin wiegt ein Erdmännchen; Emil ist zu Besuch ---------- */
function ortRfErdmaennchen(){const R=rahmen('Erdmännchen-Kolonie'),g=R.g;
  R.sch(0,0,11.6,0xdcc494,.04);R.sch(0,-2.6,7.6,0xe8d4a4,.08);
  /* Baueingänge: Sandhügel mit dunklem Loch, davor ausgescharrter Sand */
  const B=[[-3,-1.2],[-1.2,-3.8],[1.6,-2.2],[3.6,-4.8],[-4.6,-4.4],[.2,-6.6],[-2.6,-7.4],[3,-7.8],[5.6,-1.8],[-6,-1],[1.2,.4],[-.8,-1.2],[5.8,-6.2],[-5.6,-6.8]];
  B.forEach((p,i)=>{R.i('sphT',p[0],0,p[1],1.0,.32,.9,[0xd2b47e,0xc8aa72][i%2],i);R.i('sphT',p[0],.12,p[1],.36,.215,.3,0x2a1e14,i);R.i('sphT',p[0]+.8,0,p[1]+.45,.6,.16,.42,0xdcc28a,i+1)});
  /* Wachen: auf einem Stein, auf einem trockenen Stamm und auf einem Hügel */
  {sph(1,0xa89884,-4.8,0,-6.6,g,1.2,.9,1.0).castShadow=true;R.k(-4.8,-6.6,1.1);rfTier(R,svErdmann(g,{wache:1}),-4.8,.86,-6.6,-1.2)}
  {const q=grp(4.6,0,-5.4,g);cyl(.22,1.5,0x8a7a68,0,.75,0,q,true);deStab(q,[0,1.1,0],[.9,1.9,.2],.08,0x8a7a68);deStab(q,[0,.7,0],[-.7,1.2,-.2],.07,0x8a7a68);R.k(4.6,-5.4,.4);const t=rfTier(R,svErdmann(g,{wache:1}),4.6,1.5,-5.4,-1.8);t.userData.fahrt=1}
  rfTier(R,svErdmann(g,{wache:1}),1.6,.28,-2.2,-1.4);
  /* drei sonnen sich aufrecht vor ihrem Bau, Bauch zur Sonne */
  [[-3.8,-.1],[-3.1,.2],[-2.4,0]].forEach((p,i)=>rfTier(R,svErdmann(g,{wache:1}),p[0],0,p[1],-1.57+(i-1)*.25,0,i===1?.8:1));R.k(-3.1,0,1.1);
  /* vier buddeln, der Sand fliegt nach hinten */
  [[.6,-4.6,.4],[-1.8,-5.4,2.2],[2.6,-6.2,-.6],[-5.6,-2.8,1.4]].forEach((p,i)=>{const t=rfTier(R,svErdmann(g,{}),p[0],0,p[1],p[2],.3);const s=grp(p[0],0,p[1],g);s.rotation.y=p[2];const K=[0,1,2,3].map(k=>sph(.05,0xd8bc88,0,0,0,s));bewegt(s,tt=>{K.forEach((k,j)=>{const f=(tt*1.6+j/4+i*.3)%1;k.position.set(-.35-f*.6,.1+Math.sin(f*Math.PI)*.35,(j-1.5)*.06)})})});
  /* Junge balgen sich, eins schaut aus dem Bau */
  {const w=grp(1.0,0,1.3,g);const a=svErdmann(w,{});a.scale.setScalar(.6);a.position.x=-.2;leben(a);const b=svErdmann(w,{});b.scale.setScalar(.6);b.position.x=.25;b.rotation.y=Math.PI;leben(b);bewegt(w,t=>{w.rotation.y=Math.sin(t*1.8)*.6;w.position.y=Math.max(0,Math.sin(t*3.4))*.06;a.rotation.z=Math.sin(t*3.4)*.25});R.k(1,1.3,.4)}
  {const t=svErdmann(g,{wache:1});rfTier(R,t,-.8,-.3,-1.2,-1.3,0,.6)}
  /* Forscherin kniet und wiegt ein Erdmännchen auf der Waage (so wird in der Forschung gemessen, ob es gesund wächst) */
  {const m=svR(R,7.4,-2.4,-Math.PI/2,1,{weste:0x2a7a6a,hut:0});m.g.position.y=-.45;const b=grp(0,-.8,.25,m.al);box(.42,.56,.04,0xf6f2e6,0,0,0,b);m.al.rotation.x=-1.0;armSchwung(m,'ar',1.1,.15,2.4,0);
    box(.7,.12,.5,0x3a3a3e,6.1,.06,-2.4,g,true);box(.2,.04,.12,0x6ad08a,6.1,.13,-2.1,g);rfTier(R,svErdmann(g,{wache:1}),6.1,.12,-2.5,-Math.PI/2,.6);box(.6,.4,.4,0x2f6fb0,7.6,.2,-3.6,g,true);R.k(7.6,-3.6,.4)}
  /* Emil, das Erdmännchen mit dem Safarihut, besucht die Kolonie */
  {const e=emilM(g);rfTier(R,e,3.6,0,2.0,2.3,.6);e.userData.fahrt=1}
  /* Zuschauer hinter dem Seil: Bank mit zwei Kindern, Kind mit Fernglas, Lehrerin */
  {[[-9,4.4],[-7.2,4.6],[-5.4,4.8],[-3.6,4.9],[3.6,4.9],[5.4,4.8],[7.2,4.6],[9,4.4]].forEach(p=>cyl(.07,1.0,SVF.holzD,p[0],.5,p[1],g,true));[[-9,4.4,-3.6,4.9],[3.6,4.9,9,4.4]].forEach(p=>{deStab(g,[p[0],.85,p[1]],[p[2],.85,p[3]],.03,0xd8c8a0);R.linie(p[0],p[1],p[2],p[3],.15)});
    const q=grp(-6.4,0,6.8,g);q.rotation.y=Math.PI;box(3,.12,.7,SVF.holz,0,.6,0,q,true);[-1.2,1.2].forEach(x=>box(.2,.6,.6,SVF.holzD,x,.3,0,q));R.kasten(-6.4,6.8,3.2,1,0);
    svMensch(-7.0,6.8,Math.PI,2,{s:1,sitzt:1,y:.67},g);const k=svMensch(-5.8,6.8,Math.PI,7,{s:1,sitzt:1,y:.67},g);armSchwung(k,'ar',2.6,.4,4,0);
    svR(R,-3.8,6.2,Math.PI+.2,4,{s:1,fernglas:1,ruck:SVB[6]});const l=svR(R,5.4,6.6,Math.PI-.4,9,{rock:true});armSchwung(l,'al',2.2,.25,1.2,1)}
  /* Kameldorn-Akazie, Gras, Steine */
  {const p=R.P(-8.2,-6.2);svAkazie(p[0],p[1],.85)}
  rfGras(R,[[-9.6,-2],[9.8,-1.6],[8.8,-6.6],[-7,-9],[2.4,-10.6],[-2.6,-10.8],[9.6,2.4],[-10.2,1.6]],1.2);
  rfSteine(R,16,0,-1,9,10.4,.9);anRand(R,36,10.6,11.8)}

/* ---------- Höhle mit alten Felsbildern: begehbarer Felsüberhang, Felsbilder in Rot und Weiß (Giraffen, Elefant, Antilope, Menschen, Hände), Holzzaun davor, Archäologin und Kinder mit Lampen, kleine Grabung ---------- */
/* ein Felsbild (lokal in der Wandgruppe W, x nach rechts, y nach oben): art giraffe, elefant, antilope, mensch, hand, punkte */
function rfBild(W,art,x,y,s,col,flip){const q=grp(x,y,0,W);q.scale.set(flip?-s:s,s,1);
  const B=(w,h,px,py,rz)=>{const b=box(w,h,.03,col,px,py,0,q);b.rotation.z=rz||0;return b},E=(rx,ry,px,py,rz)=>{const e=sph(1,col,px,py,0,q,rx,ry,.02);e.rotation.z=rz||0;return e};
  if(art==='giraffe'){E(.5,.24,0,0,.2);B(.13,1.35,.62,.75,-.39);E(.2,.1,.98,1.4,-.5);B(.03,.14,.92,1.52);B(.03,.14,.99,1.53);[-.35,-.22,.24,.36].forEach((px,i)=>B(.07,.85,px,-.6,(i%2?.08:-.08)));B(.04,.5,-.52,-.15,-.4)}
  else if(art==='elefant'){E(.75,.5,0,0);E(.32,.32,.72,.15);E(.26,.34,.52,.2);B(.13,.7,.98,-.25,.25);B(.1,.26,1.06,-.62,-.6);[-.5,-.25,.25,.5].forEach(px=>B(.2,.7,px,-.66));B(.04,.35,-.78,-.05,.4)}
  else if(art==='antilope'){E(.5,.24,0,0);E(.18,.12,.3,.2);B(.12,.42,.48,.22,-.6);E(.16,.09,.68,.38,-.3);B(.03,.3,.64,.56,.3);B(.03,.3,.69,.55,.15);[-.32,-.2,.22,.34].forEach(px=>B(.06,.58,px,-.5));B(.04,.3,-.5,-.05,-.5)}
  else if(art==='mensch'){E(.1,.1,0,.64);B(.1,.56,0,.26);B(.07,.56,-.1,-.27,-.2);B(.07,.56,.1,-.27,.2);B(.06,.46,-.2,.6,.8);B(.06,.46,.2,.6,-.8)}
  else if(art==='hand'){E(.17,.2,0,0);[-.13,-.045,.045,.13].forEach((px,i)=>B(.065,.26-(i===0||i===3?.04:0),px,.3,-px*.6));B(.065,.22,.21,.02,-1.0)}
  else for(let i=0;i<9;i++)E(.06,.06,i*.22,Math.sin(i*.9)*.12);return q}
function ortRfFelsbilder(){const R=rahmen('Höhle mit alten Felsbildern'),g=R.g,G=[0xb0a090,0xa29282,0xbcae9c,0x948676,0xa89884];
  R.sch(0,0,13.6,0xd2ba8a,.04);R.sch(0,-4.2,6.6,0xb49c78,.08);
  /* Rückwand (glatte Felsfläche für die Bilder), Felspfeiler links und rechts, schweres Felsdach */
  box(13,6,2.4,0xa89884,0,3,-8.2,g,true);sph(1,G[1],0,2,-10.2,g,8.6,5.6,2.8).castShadow=true;R.kasten(0,-8.6,13,2.6,0);rfOval(R,0,-10.2,8.0,2.6);[-1,1].forEach(s=>sph(1,G[4],s*7.4,6.0,-8.0,g,2.0,1.9,1.8).castShadow=true);
  [-1,1].forEach(s=>{sph(1,G[0],s*7.6,0,-5.5,g,2.8,5.7,4.0).castShadow=true;sph(1,G[3],s*8.8,0,-1.8,g,1.6,2.0,1.6).castShadow=true;sph(1,G[2],s*8.2,6.2,-5.0,g,1.9,1.7,4.2);rfOval(R,s*7.6,-5.5,2.8,4.0);R.k(s*8.8,-1.8,1.5)});
  box(17,1.6,7.0,G[2],0,6.2,-5.0,g,true);box(16.2,.04,6.4,0x6e6052,0,5.36,-5.0,g);sph(1,G[2],0,6.2,-1.6,g,8.6,.95,.9).castShadow=true;
  [[0,7.6,-6.0,8.4,2.0,4.0,G[0]],[-3.6,8.8,-7.2,3.0,1.6,2.4,G[3]],[4.2,8.5,-6.6,2.6,1.5,2.2,G[1]],[6.4,7.4,-3.6,2.0,1.1,1.8,G[4]]].forEach(p=>sph(1,p[6],p[0],p[1],p[2],g,p[3],p[4],p[5]).castShadow=true);
  /* Gras und Euphorbie auf dem Felsdach, Klippschliefer sonnt sich oben */
  [[-5,8.2,-5.6],[2,9.3,-5.2],[-1.6,9.4,-6.8],[5.6,8.4,-4.6]].forEach((p,i)=>{for(let k=0;k<3;k++)R.i('con',p[0]+k*.2,p[1]+.4,p[2]+(k%2)*.2,.1,1.0-k*.12,.1,[0xc8ac58,0xb8a450][k%2])});
  {const q=grp(-3.6,10.2,-7.4,g);cyl(.15,1,0x5a7a3a,0,.5,0,q);[0,1,2,3].forEach(i=>{const a=i*1.57;deStab(q,[0,.7,0],[Math.cos(a)*.6,1.1,Math.sin(a)*.6],.1,0x5a7a3a);cyl(.1,.8,0x5a7a3a,Math.cos(a)*.6,1.5,Math.sin(a)*.6,q)})}
  rfSchliefer(g,3.2,9.6,-6.2,.8);rfSchliefer(g,6.4,8.42,-3.4,-.4);
  /* Felsbilder: rote Erdfarbe (Ocker) und Weiß, verblasst; Giraffen, Elefant, Antilope, Menschen, Hände, Punktreihe */
  {const W=grp(0,0,-6.975,g),O=0xa4462c,D=0x8a3a24,Wt=0xe4dccb,O2=0xb8603e;
    rfBild(W,'giraffe',-3.9,2.6,.95,O);rfBild(W,'giraffe',-2.4,2.9,.75,O2);rfBild(W,'elefant',.6,3.4,1.0,D);rfBild(W,'antilope',3.4,3.8,.9,O,true);rfBild(W,'antilope',-.8,4.6,.6,Wt);
    [-1.6,-1.0,-.4,.2,.8].forEach((x,i)=>rfBild(W,'mensch',x,1.5+(i%2)*.1,.75,i%2?Wt:O));
    [[2.6,1.4,Wt],[3.2,1.9,O],[3.9,1.5,Wt],[4.3,2.4,O]].forEach(p=>rfBild(W,'hand',p[0],p[1],.9,p[2]));rfBild(W,'punkte',-4.6,1.1,1,Wt);rfBild(W,'punkte',2.0,4.9,.8,O2);
    [[-5.4,5.2,.9,.45,0xb4a490],[5.3,4.9,.8,.5,0x9a8a76],[-5.3,.5,.9,.3,0x9a8a76],[4.9,.45,1.0,.25,0xb4a490]].forEach(p=>sph(1,p[4],p[0],p[1],0,W,p[2],p[3],.015))}
  /* Schutzzaun aus Holz vor den Bildern */
  {for(let i=0;i<9;i++)cyl(.08,1.15,SVF.holzD,-4.6+i*1.15,.58,-5.6,g,true);[.55,1.0].forEach(y=>box(9.4,.1,.1,SVF.holz,0,y,-5.6,g));R.linie(-5,-5.6,5,-5.6,.15)}
  /* Archäologin mit Stirnlampe schreibt auf, Kinder leuchten mit Taschenlampen auf die Bilder */
  {const m=svR(R,-2.7,-4.6,Math.PI+.1,3,{weste:0xe8822a,hut:0});const s=grp(0,.2,.46,m.kopf);cyl(.1,.08,0x2a2a2e,0,0,0,s).rotation.x=Math.PI/2;const gl=new THREE.Mesh(gSph,new THREE.MeshBasicMaterial({color:0xfff4c0}));gl.scale.setScalar(.07);gl.position.z=.05;s.add(gl);
    const b=grp(0,-.8,.25,m.al);box(.5,.66,.04,0xf6f2e6,0,0,0,b);box(.3,.2,.05,0xa4462c,0,.1,0,b);m.al.rotation.x=-1.1;armSchwung(m,'ar',1.15,.1,3.2,0)}
  [[2.4,-4.5,Math.PI-.15,2,1.75,.22],[3.9,-3.3,Math.PI+.45,6,1.65,.2],[-4.0,-2.6,Math.PI-.5,11,1.8,.25]].forEach((p,i)=>{const m=svR(R,p[0],p[1],p[2],p[3],{s:1,ruck:SVB[(i*3+2)%8]});rfLampe(m,'ar',3.2,.5);armSchwung(m,'ar',p[4],p[5],.9+i*.2,i)});
  {const m=svR(R,4.0,-2.0,Math.PI-.6,8,{});armSchwung(m,'al',2.0,.2,1.1,0)}
  /* Lampe auf einem Stativ vor dem Zaun */
  {const q=grp(-4.4,0,-5.0,g);[0,2.1,4.2].forEach(a=>deStab(q,[Math.sin(a)*.4,0,Math.cos(a)*.4],[0,1.8,0],.03,0x3a3a3e));box(.5,.4,.2,0x2a2a2e,0,2.0,0,q);const l=new THREE.Mesh(gBox,new THREE.MeshBasicMaterial({color:0xfff2c8}));l.scale.set(.4,.3,.02);l.position.set(0,2.0,-.11);q.add(l);R.k(-4.4,-5.0,.5)}
  /* Felsenschwalben fliegen unter dem Überhang ein und aus, ihre Lehmnester kleben unter dem Dach */
  [[-2.6,-2.2],[-1.8,-2.3],[2.2,-2.1],[3.0,-2.3]].forEach(p=>sph(.26,0x9a7a5a,p[0],5.32,p[1],g,1,.75,1));
  [0,1,2].forEach(i=>{const v=grp(0,0,0,g),k=grp(0,0,0,v);sph(.12,0x6a5a4a,0,0,0,k,1.6,.7,.8);const F=[-1,1].map(s=>{const w=grp(0,0,s*.06,k);box(.18,.02,.42,0x5a4a3a,0,0,s*.21,w);return w});box(.2,.02,.12,0x5a4a3a,-.24,0,0,k);
    bewegt(v,t=>{const a=t*(.9+i*.15)+i*2.1;v.position.set(Math.cos(a)*3.4,4.2+Math.sin(t*1.3+i)*.5,-2.6+Math.sin(a)*1.6);v.rotation.y=-a-Math.PI/2;F.forEach((w,j)=>{w.rotation.x=(j?-1:1)*Math.sin(t*14+i)*.5})})});
  /* kleine Grabung vor der Höhle: Quadrat mit Schnüren, Sieb, Eimer, Fundschale, Archäologe mit Kelle */
  {const q=grp(6.4,0,2.4,g);q.rotation.y=-.3;box(2.6,.06,2.6,0x8a6a48,0,.07,0,q);[[-1.3,-1.3],[1.3,-1.3],[-1.3,1.3],[1.3,1.3],[0,-1.3],[0,1.3],[-1.3,0],[1.3,0]].forEach(p=>cyl(.04,.5,0xd8c8a8,p[0],.25,p[1],q));
    [[0,.4,-1.3,2.6,.02],[0,.4,1.3,2.6,.02],[0,.4,0,2.6,.02]].forEach(p=>box(p[3],p[4],p[4],0xf2f0e6,p[0],p[1],p[2],q));[[-1.3,.4,0],[1.3,.4,0],[0,.4,0]].forEach(p=>box(.02,.02,2.6,0xf2f0e6,p[0],p[1],p[2],q));
    const m=svMensch(.6,.5,Math.PI+.3,5,{weste:0x3f8a4a,hut:0},q);m.g.position.y=-.45;armSchwung(m,'ar',1.1,.25,2.2,0);m.al.rotation.x=-.8;
    const s=grp(-2.2,0,.6,q);[-1,1].forEach(z=>deStab(s,[-.5,0,z*.45],[-.3,.9,z*.45],.04,SVF.holzD));deStab(s,[.5,0,0],[.3,.9,0],.04,SVF.holzD);const si=box(1.1,.12,1,SVF.holz,-.05,.95,0,s);si.rotation.z=.15;box(.95,.04,.85,0xc8a878,-.05,1.02,0,s).rotation.z=.15;bewegt(si,t=>{si.position.x=-.05+Math.sin(t*5)*.03});
    cyl(.3,.45,0xd8402e,-1.6,.22,-1.7,q,true);cyl(.3,.45,0x2f6fb0,-.9,.22,-1.9,q,true);box(.8,.08,.5,0xd8c8a8,1.6,.04,-1.9,q);[[1.4,-1.9],[1.7,-1.8],[1.9,-2]].forEach(p=>box(.18,.04,.12,0x9a5a3a,p[0],.1,p[1],q));
    R.kasten(6.4,2.4,3.0,3.0,-.3);R.k(4.1,2.3,.8);R.k(5.4,.3,.6)}
  /* Rand: Akazie, Euphorbien, Gras, Steine */
  {const p=R.P(-9.6,3.2);svAkazie(p[0],p[1],.95)}[[11.2,-2.4],[-11.4,-3.4]].forEach(p=>{const q=R.P(p[0],p[1]);svEuphorbie(q[0],q[1],.8)});
  rfGras(R,[[-6.4,1.6],[-8,5.6],[9.4,1.6],[8.8,6.4],[-11,-.6],[11.6,-5.6],[-5.6,6.8],[5.4,7.4]],1.4);
  rfSteine(R,18,0,-1,10.6,12.6,1.7);anRand(R,40,12.4,13.6)}
function etappeRF(){[ortRfLoewenfelsen,ortRfGeparden,ortRfLeopard,ortRfGeierfelsen,ortRfErdmaennchen,ortRfFelsbilder].forEach(f=>{try{f()}catch(e){console.error('Fehler in '+f.name+':',e)}})}
/* ---------- Teil wl.js ---------- */
/* ==================== Gebiet Am Wasserloch (5 Orte, Kürzel wl) ==================== */
/* Lokale Koordinaten je Ort: +z zeigt zum Stichweg (Eingang). Der Streifen |x|<2.5 vom Eingang bis etwa zur Mitte bleibt frei. Tiere schauen nach +x. */
/* ---------- Hilfen des Gebiets ---------- */
/* Teich (Ellipse, lokal): Schlammrand, nasser Rand, Wasser (sperrt über die Engine), heller Fleck */
function wlTeich(R,x,z,rx,rz,rand,cr,cn){const g=R.g,M=(c,h,a,b,dx,dz)=>{const m=mesh(gDisc,c,x+(dx||0),h/2,z+(dz||0),a,h,b,g);m.receiveShadow=true;return m};
  M(cr||0x8a6a48,.08,rx+rand,rz+rand);M(cn||0x6a4e34,.12,rx+.8,rz+.8);M(WASSER,.19,rx,rz);M(0x5a90e4,.21,rx*.55,rz*.5,-rx*.12,rz*.08)}
/* Ellipse aus Boden (lokal) mit Höhe h */
function wlFleck(R,c,h,x,z,a,b,ry){const m=mesh(gDisc,c,x,h/2,z,a,h,b,R.g);m.receiveShadow=true;if(ry)m.rotation.y=ry;return m}
/* Rand eines Orts wie anRand; in Richtung ao (Winkel, lokal) offen: dort nur niedriges Gras */
function wlRand(R,n,r0,r1,ao,bw){for(let i=0;i<n;i++){const a=i/n*6.283+i*.31,q=r0+(r1-r0)*((i*7)%10)/10,x=Math.cos(a)*q,z=Math.sin(a)*q;if(Math.abs(x)<3.4&&z>0)continue;const p=R.P(x,z);if(imSee(p[0],p[1],.6))continue;
  let d=((a-(ao||0))%6.283+6.283)%6.283;if(d>3.1416)d=6.283-d;if(ao!=null&&d<(bw||.8)){svGras(p[0],p[1],.8+(i%3)*.15);continue}
  if(i%4===0)svBusch(p[0],p[1],.75+(i%3)*.15);else if(i%4===1){svGras(p[0],p[1],1.4);svGras(p[0]+.7,p[1]+.3,1.1)}else if(i%4===2)R.i('sphT',x,.25,z,.55,.4,.48,[0xb4a088,0xa8947c][i%2],i);else svGras(p[0],p[1],1.7)}}
/* Gras an lokalen Stellen */
function wlGras(R,L,h){L.forEach((q,i)=>{const p=R.P(q[0],q[1]);svGras(p[0],p[1],(h||1.2)+(i%3)*.2)})}
/* Tier im Ort (lebendig) mit Hindernis-Kasten w × d um den Rumpf */
function wlTier(R,fn,o,lx,lz,rot,sk,w,d){const t=fn(R.g,o||{});t.position.set(lx,0,lz);t.rotation.y=rot;if(sk)t.scale.setScalar(sk);leben(t);if(w)R.kasten(lx,lz,w*(sk||1),d*(sk||1),rot);return t}
/* Tier, das im Ort eine feste Runde geht (lokale Punkte); Rückgabe: [Hülle, Tier] */
function wlZieht(R,fn,o,pts,v,ph,sk,y){const B=bahn(pts),w=grp(0,y||0,0,R.g),t=fn(w,o||{});if(sk)t.scale.setScalar(sk);leben(t);bewegt(w,tt=>{const p=B.at(tt*v+ph);w.position.set(p[0],y||0,p[1]);w.rotation.y=Math.atan2(-p[3],p[2])});return [w,t]}
/* Ellipsen-Runde (lokal) gegen den Uhrzeigersinn von oben */
function wlOval(cx,cz,rx,rz,n){const P=[];for(let i=0;i<n;i++){const a=-i/n*6.283;P.push([cx+Math.cos(a)*rx,cz+Math.sin(a)*rz])}return P}
/* Wasserbogen aus Tropfen von a nach b (lokal in par), Scheitel h über der Linie */
function wlBogen(par,a,b,h,n,v,col,br){const g=grp(0,0,0,par),D=[];for(let i=0;i<n;i++)D.push(sph(1,col||0xd4ecfa,0,0,0,g));
  bewegt(g,t=>{D.forEach((d,i)=>{const s=(t*v+i/n)%1,q=((i*7)%5-2)*(br||0)*s;d.position.set(a[0]+(b[0]-a[0])*s,a[1]+(b[1]-a[1])*s+4*h*s*(1-s),a[2]+(b[2]-a[2])*s+q);d.scale.setScalar(.09+.08*Math.sin(s*3.14))})});return g}
/* Wellenring auf dem Wasser, wird größer und beginnt neu */
function wlWelle(par,x,y,z,r,v,ph){const m=new THREE.Mesh(bwGeo('wlRing',()=>new THREE.TorusGeometry(1,.05,4,24)),mat(0xd6ecf6));m.rotation.x=Math.PI/2;m.position.set(x,y,z);par.add(m);bewegt(m,t=>{const f=(t*v+(ph||0))%1;m.scale.set(r*(.25+f),r*(.25+f),.6)});return m}
/* Staubwolke: Ballen steigen auf und vergehen */
const WL_STAUB=new THREE.MeshLambertMaterial({color:0xd8c4a0,transparent:true,opacity:.35,depthWrite:false});
function wlStaub(par,x,z,n,r,h){const g=grp(x,0,z,par),S=[];for(let i=0;i<n;i++){const m=new THREE.Mesh(gSph,WL_STAUB);g.add(m);S.push(m)}
  bewegt(g,t=>{S.forEach((s,i)=>{const f=(t*.3+i/n)%1,a=i*2.4;s.position.set(Math.cos(a)*r*(.4+f*.8),.2+f*h,Math.sin(a)*r*(.4+f*.8)*.7);s.scale.set(.15+f*(1-f)*1.6,.1+f*(1-f)*1.1,.15+f*(1-f)*1.6)})});return g}
/* Abgebrochener Ast mit Laub (lokal) */
function wlAst(R,lx,lz,rot,L,laub){const q=grp(lx,0,lz,R.g),C=0x7a6248;q.rotation.y=rot;deStab(q,[-L/2,.12,0],[L/2,.2,.1],.1,C);deStab(q,[-L*.1,.15,0],[L*.15,.3,.7],.05,C);deStab(q,[L*.2,.17,.05],[L*.45,.34,-.6],.05,C);deStab(q,[-L*.35,.13,0],[-L*.5,.24,-.5],.04,C);
  if(laub)[[L*.15,.35,.75],[L*.45,.38,-.65],[L*.5,.26,.2],[-L*.5,.26,-.5]].forEach((p,i)=>sph(.38,[0x7d9a42,0x6f8f3a,0x8a9a52,0x9a8a4a][i],p[0],p[1],p[2],q,1.2,.55,1));return q}
/* Abdruck flach im Boden (lokal in par): 'elefant' runde Sohle mit Zehennägeln, sonst Paarhufer (zwei Hälften) */
function wlAbdruck(par,art,x,y,z,s,ry,col){const q=grp(x,y,z,par);q.rotation.y=ry||0;q.scale.setScalar(s);const D=(r,px,pz,sx,sz)=>{const m=cyl(r,.03,col,px,0,pz,q);m.scale.x*=sx||1;m.scale.z*=sz||1;return m};
  if(art==='elefant'){D(.9,0,0,1,1.1);for(let i=0;i<4;i++)D(.13,.86,-.45+i*.3)}else[-1,1].forEach(k=>D(.12,0,k*.085,1.5,.7));return q}
/* ---------- Vögel des Gebiets ---------- */
/* Kuhreiher: weiß, gelber Schnabel, Kopf mit hellem Ocker; o.l Beinlänge (klein = sitzt) */
const wlReiher=automerge(function(par,o){o=o||{};const g=grp(0,0,0,par),W=0xf6f4ee,L=o.l==null?.5:o.l;
  sph(.18,W,0,L+.16,0,g,1.4,.75,.7).castShadow=true;sph(.1,W,-.28,L+.18,0,g,1.3,.4,.6);[-1,1].forEach(z=>sph(.14,0xeeece4,-.05,L+.2,z*.1,g,1.35,.55,.3));
  if(L>.2)[-1,1].forEach(z=>{cyl(.02,L,0x7a6a3a,0,L/2,z*.06,g);box(.14,.02,.07,0x7a6a3a,.04,.01,z*.06,g)});
  const nk=grp(.2,L+.24,0,g);cyl(.035,.3,W,0,.14,0,nk);const kh=grp(0,.3,0,nk);sph(.075,0xf2e0b8,0,0,0,kh,1.25,1,.85);const b=cone(.025,.2,0xe8b030,.15,-.02,0,kh);b.rotation.z=-Math.PI/2;[-1,1].forEach(z=>sph(.02,0x1a1414,.04,.025,z*.055,kh));
  const ph=rnd()*6;g.userData.anim=t=>{const u=Math.max(0,Math.sin(t*1.1+ph)*1.5-.5);nk.rotation.z=-.25-u*1.3;kh.rotation.z=u*.8+Math.sin(t*3+ph)*.1};return g});
/* Rotschnabel-Madenhacker: klein, braun, roter Schnabel, gelber Augenring; hüpft */
function wlMadenhacker(par,x,y,z,ry){const g=grp(x,y,z,par),k=grp(0,0,0,g);g.rotation.y=ry||0;sph(.09,0x7a5a3a,0,.08,0,k,1.4,.9,.9);sph(.06,0x8a6a48,.11,.14,0,k);const b=cone(.025,.08,0xd83020,.19,.13,0,k);b.rotation.z=-Math.PI/2;[-1,1].forEach(q=>{sph(.022,0xf0d030,.14,.16,q*.045,k);sph(.012,0x111111,.15,.16,q*.055,k)});box(.13,.02,.06,0x5a4028,-.15,.1,0,k);
  const ph=x*7+z*3;bewegt(k,t=>{k.position.y=Math.max(0,Math.sin(t*2.2+ph))*.08;k.rotation.z=Math.sin(t*1.7+ph)*.25});return g}
/* Rosapelikan: weiß-rosa, schwarze Schwingen, gelber Schnabel mit Kehlsack; o.steht auf Beinen, sonst schwimmt er */
const wlPelikan=automerge(function(par,o){o=o||{};const g=grp(0,0,0,par),W=0xf8eee8,k=grp(0,o.steht?.6:0,0,g);
  sph(.6,W,0,.3,0,k,1.5,.8,.85).castShadow=true;sph(.3,W,-.85,.42,0,k,.8,.5,.7);[-1,1].forEach(z=>{sph(.5,0xf0e2dc,-.15,.48,z*.4,k,1.4,.45,.35);box(.7,.08,.14,0x2a2a2e,-.75,.5,z*.46,k)});
  if(o.steht)[-1,1].forEach(z=>{cyl(.06,.6,0xe8a040,.05,-.3,z*.22,k);box(.3,.04,.2,0xe8a040,.12,-.6,z*.22,k)});
  const nk=grp(.72,.6,0,k);cyl(.12,.85,W,0,.4,0,nk);sph(.13,0xf2e6c8,-.02,.55,0,nk,1,1.4,1);const kh=grp(0,.86,0,nk);sph(.2,W,0,0,0,kh,1.2,1,.9);
  box(1.0,.07,.15,0xf0b830,.6,-.03,0,kh);sph(.3,0xf2c050,.55,-.16,0,kh,1.7,.5,.5);sph(.05,0xe07a30,1.1,-.05,0,kh);[-1,1].forEach(z=>{sph(.08,0xf4b8a0,.1,.03,z*.14,kh);sph(.03,0x1a1414,.12,.04,z*.17,kh)});
  const ph=rnd()*6;g.userData.anim=t=>{nk.rotation.z=.15+Math.sin(t*.6+ph)*.1;kh.rotation.z=-.1+Math.sin(t*.9+ph)*.12;k.rotation.z=Math.sin(t*1.3+ph)*.03};return g});
/* Nimmersatt (Gelbschnabelstorch): weiß, schwarze Schwingen und Schwanz, rotes Gesicht, gelber, leicht gebogener Schnabel, rötliche Beine */
const wlNimmersatt=automerge(function(par,o){const g=grp(0,0,0,par),W=0xf6f2ee,S=0x1a1a1e;
  sph(.42,W,0,1.65,0,g,1.3,.75,.75).castShadow=true;sph(.3,S,-.5,1.6,0,g,1.1,.45,.7);[-1,1].forEach(z=>{sph(.36,0xf0ece6,-.05,1.72,z*.24,g,1.2,.6,.3);sph(.26,S,-.42,1.66,z*.28,g,1,.5,.25);cyl(.035,1.3,0xd87a74,0,.65,z*.12,g,true);box(.22,.03,.12,0xd87a74,.05,.015,z*.12,g)});
  const nk=grp(.46,1.86,0,g);cyl(.06,.5,W,0,.22,0,nk);const kh=grp(0,.5,0,nk);sph(.12,0xd83a3a,0,0,0,kh,1.2,1,.9);const b=cone(.055,.62,0xf0d040,.38,-.06,0,kh);b.rotation.z=-Math.PI/2-.15;[-1,1].forEach(z=>sph(.025,0xf0f0e0,.06,.04,z*.1,kh));
  const ph=rnd()*6;g.userData.anim=t=>{const u=Math.max(0,Math.sin(t*.5+ph)*1.6-.6);nk.rotation.z=-u*1.7+Math.sin(t*.8+ph)*.05;kh.rotation.z=u*.9};return g});
/* Helmperlhuhn: dunkel mit weißen Tupfen, blauer Kopf, roter Kehllappen, Horn */
const wlPerlhuhn=automerge(function(par){const g=grp(0,0,0,par),F=0x3a4048;sph(.32,F,0,.52,0,g,1.25,.95,.9).castShadow=true;
  for(let i=0;i<12;i++){const a=i*2.4,v=-.4+(i%4)*.28;sph(.035,0xf2f2f2,-.05+Math.cos(a)*.3,.55+v*.3,Math.sin(a)*.27,g)}[-1,1].forEach(z=>{cyl(.025,.32,0x4a4a4e,0,.16,z*.1,g);box(.12,.02,.06,0x4a4a4e,.03,.01,z*.1,g)});
  const nk=grp(.3,.72,0,g);cyl(.045,.2,0x2a6ab0,0,.08,0,nk);const kh=grp(0,.2,0,nk);sph(.08,0x5a8ad0,0,0,0,kh,1.2,1,.9);cone(.035,.12,0xc8a060,-.02,.1,0,kh);sph(.03,0xd83020,.05,-.07,0,kh,1,1.4,1);const b=cone(.025,.07,0xd8c8a0,.1,-.01,0,kh);b.rotation.z=-Math.PI/2;
  const ph=rnd()*6;g.userData.anim=t=>{const u=Math.max(0,Math.sin(t*1.6+ph)*1.4-.4);nk.rotation.z=-u*1.6;kh.rotation.z=u*.6};return g});
/* Graufischer (Eisvogel, schwarz-weiß) auf einem Stock im Wasser */
function wlFischer(par,x,z,h){const g=grp(x,0,z,par);cyl(.05,h,0x6a5a48,0,h/2,0,g);const b=grp(0,h+.08,0,g);sph(.12,0xf2f2f2,0,0,0,b,1.4,1,.9);sph(.11,0x1a1a1e,-.03,.06,0,b,1.3,.7,.95);box(.22,.04,.1,0x1a1a1e,-.24,-.02,0,b);
  const kh=grp(.14,.12,0,b);sph(.08,0x1a1a1e,0,0,0,kh);sph(.045,0xf2f2f2,.02,-.03,.05,kh);sph(.045,0xf2f2f2,.02,-.03,-.05,kh);const s=cone(.025,.16,0x1a1a1e,.12,0,0,kh);s.rotation.z=-Math.PI/2;bewegt(b,t=>{b.rotation.y=Math.sin(t*.7+x)*.9;kh.rotation.z=Math.sin(t*2.3)*.2});return g}
/* fliegender Flamingo: Hals nach vorn, Beine nach hinten, rosa Flügel mit schwarzen Spitzen; kreist (lokal) */
function wlFlamFlug(R,cx,cz,rx,rz,y,ph,v){const g=grp(cx,y,cz,R.g),P=0xf2a0b8,D=0xe0607e;sph(.42,P,0,0,0,g,1.3,.6,.65);const h=cyl(.05,1.5,P,1.25,.05,0,g);h.rotation.z=Math.PI/2;sph(.12,P,2.05,.05,0,g);const s=box(.24,.08,.08,0xf6e6e0,2.25,.0,0,g);s.rotation.z=-.5;box(.1,.08,.08,0x1a1414,2.33,-.08,0,g);
  const l=cyl(.03,1.7,D,-1.35,-.05,0,g);l.rotation.z=Math.PI/2;const W=[-1,1].map(z=>{const w=grp(0,.05,z*.2,g);box(.7,.04,1.6,P,0,0,z*.8,w);box(.55,.045,.6,D,.05,0,z*.35,w);box(.45,.04,.55,0x1a1414,-.08,0,z*1.8,w);return w});g.userData.fahrt=1;
  bewegt(g,t=>{const a=t*v+ph;g.position.set(cx+Math.cos(a)*rx,y+Math.sin(t*.4+ph)*1.2,cz+Math.sin(a)*rz);g.rotation.y=Math.atan2(-Math.cos(a)*rz,-Math.sin(a)*rx);W.forEach((w,i)=>{w.rotation.x=(i?1:-1)*Math.sin(t*6+ph)*.55})});return g}
/* Schwalbe kreist (lokal) */
function wlSchwalbe(R,cx,cz,r,y,ph,v){const g=grp(cx,y,cz,R.g);sph(.12,0x2a3a6a,0,0,0,g,1.6,.7,.8);sph(.07,0xf2e8d8,0,-.04,0,g,1.4,.5,.7);sph(.06,0xb84a2a,.17,.02,0,g);box(.3,.02,.06,0x2a3a6a,-.28,0,.05,g).rotation.y=.3;box(.3,.02,.06,0x2a3a6a,-.28,0,-.05,g).rotation.y=-.3;
  const W=[-1,1].map(z=>{const w=grp(0,0,z*.08,g);box(.14,.02,.5,0x2a3a6a,0,0,z*.25,w);return w});
  bewegt(g,t=>{const a=t*v+ph;g.position.set(cx+Math.cos(a)*r,y+Math.sin(t*1.1+ph)*.8,cz+Math.sin(a)*r*.8);g.rotation.y=Math.atan2(-Math.cos(a)*.8,-Math.sin(a));W.forEach((w,i)=>{w.rotation.x=(i?1:-1)*Math.sin(t*12+ph)*.5})});return g}
/* Bestimmungstafel mit Tierbild (ohne Schrift), Vorderseite +z */
function wlTafel(par,x,y,z,ry,art){const q=grp(x,y,z,par);q.rotation.y=ry;box(1.5,1.1,.06,0x6a4626,0,0,0,q);box(1.36,.96,.04,0xf2e8cc,0,0,.03,q);const p=grp(0,-.05,.065,q),C=0x4a3a2a;
  const E=(r,x2,y2,sx,sy,c)=>sph(r,c||C,x2,y2,0,p,sx,sy,.12),B=(w,h,x2,y2,c,rz)=>{const b=box(w,h,.02,c||C,x2,y2,0,p);if(rz)b.rotation.z=rz;return b};
  if(art==='elefant'){E(.3,-.05,.02,1.3,.85,0x7a7470);E(.17,.36,.12,1,1,0x7a7470);E(.15,.24,.12,.55,1.1,0x9a908a);B(.08,.36,.5,-.06,0x7a7470,.15);[-.32,-.14,.08,.24].forEach(x2=>B(.09,.26,x2,-.3,0x7a7470));B(.04,.12,.46,.04,0xf4ecd8,.8)}
  else if(art==='giraffe'){const c=0xd8a050;E(.18,-.18,-.04,1.3,.7,c);B(.08,.55,.1,.28,c,-.45);E(.08,.26,.5,1.4,.8,c);[-.36,-.26,-.06,.02].forEach(x2=>B(.05,.32,x2,-.32,c));[[-.25,0],[-.1,-.05],[-.18,.07],[.08,.22],[.15,.36]].forEach(s=>E(.035,s[0],s[1],1,1,0x7a4a22))}
  else if(art==='zebra'){E(.22,-.05,0,1.3,.7,0xf6f6f2);[-.25,-.15,-.05,.05,.15].forEach(x2=>B(.04,.28,x2,0,0x1a1a1e));B(.07,.3,.25,.18,0xf6f6f2,-.6);E(.07,.38,.3,1.5,.9,0x1a1a1e);[-.3,-.2,.05,.15].forEach(x2=>B(.05,.28,x2,-.3,0x2a2a2e))}
  else if(art==='loewe'){const c=0xd0a05a;E(.22,-.1,-.02,1.4,.65,c);E(.18,.3,.12,1,1.1,0x7a4a22);E(.1,.36,.1,1,1,c);[-.38,-.26,.06,.16].forEach(x2=>B(.06,.28,x2,-.3,c));B(.03,.3,-.45,.0,c,-.9)}
  else if(art==='flamingo'){const c=0xf2a0b8;E(.14,-.05,.05,1.4,.8,c);B(.04,.42,.15,.3,c,-.2);E(.06,.23,.5,1.2,1,c);B(.08,.03,.3,.47,0x1a1414,-.6);B(.03,.45,-.05,-.25,0xe0607e);B(.03,.25,.02,-.15,0xe0607e,1.2)}
  else{const c=0x8c8884;E(.26,-.05,0,1.4,.75,c);E(.14,.36,-.02,1.2,.9,c);B(.05,.2,.5,.1,0x5a5048,-.4);B(.04,.12,.38,.12,0x5a5048,-.2);[-.32,-.14,.08,.2].forEach(x2=>B(.1,.22,x2,-.28,c))}return q}
/* Erdbau im Termitenhügel (lokal), Öffnung zeigt nach +x der Gruppe */
function wlBau(R,lx,lz,s,ry){const q=grp(lx,0,lz,R.g),C=0xb87444,D=0xa86a3e;q.rotation.y=ry;sph(1.9*s,SVF.erdeR,0,.2*s,0,q,1,.55,1).castShadow=true;cone(1.1*s,4.4*s,C,-.2*s,2.4*s,-.1*s,q,true);cone(.55*s,2.6*s,D,-.6*s,1.7*s,.8*s,q,true);cone(.4*s,1.8*s,C,.2*s,1.3*s,-1*s,q);
  for(let i=0;i<8;i++){const a=i*.8+.4;sph(.5*s,i%2?C:D,Math.cos(a)*1.2*s,.7*s+(i%3)*.4*s,Math.sin(a)*1.1*s,q,1,.8,1)}
  sph(.62*s,0x2a1a10,1.62*s,.42*s,0,q,.3,.85,1.1);sph(.75*s,SVF.erde,2.4*s,.04,0,q,1.5,.3,1.3);R.k(lx,lz,1.95*s);return q}
/* Drinkhaltung: Hals tief, Kopf gesenkt, ohne Grasen */
const wlTrinktZ={nl:1.5,na:2.3,ht:1.3,grasen:0},wlTrinktG={nl:1.25,na:2.3,ht:1.3,grasen:0};

/* ---------- Elefantenfamilie beim Baden: flache Badestelle mit Schlammufer, Leitkuh, Kühe, Kälber; eine spritzt sich Wasser auf den Rücken, eine wälzt sich, eine trinkt; Kuhreiher; abgebrochene Äste ---------- */
function ortWlElefanten(){const R=rahmen('Elefantenfamilie beim Baden'),g=R.g;
  R.sch(0,0,15.4,0xc8aa72,.04);
  /* Badestelle (zum großen Wasserloch im Osten hin offen) und Schlammsuhle */
  wlTeich(R,3,-5,9,5.6,2.4,0x8a6a48,0x6a4e34);wlFleck(R,0x7a5a3a,.08,-9,6.2,3.9,3.3);wlFleck(R,0x5e4230,.12,-9.2,6.3,3.1,2.5);
  /* Kuh im Wasser spritzt sich mit dem Rüssel Wasser auf den Rücken */
  {const e=wlTier(R,svElefant,{},-1,-5,.25,1);e.position.y=-.35;const a=wlBogen(e,[3.6,.95,0],[-1.2,4.75,0],2.4,26,.5,0xa8d8f4,.1);a.userData.fahrt=1;wlBogen(e,[3.5,.95,.2],[-.6,4.85,.15],2.1,18,.5,0xc4e2f6,.08);
    wlBogen(e,[-1.2,4.6,.4],[-1.6,.3,1.7],.15,6,.8);wlBogen(e,[-1.1,4.6,-.4],[-1.3,.3,-1.8],.15,6,.8);wlWelle(g,-1,.22,-5,3,.22,0);wlWelle(g,-1,.22,-5,3,.22,.5);R.kasten(-1,-5,6.4,3,.25)}
  /* zweite Kuh im Wasser mit Kuhreiher auf dem Rücken */
  {const e=wlTier(R,svElefant,{},8.5,-8,3.6,1);e.position.y=-.2;const r=wlReiher(e,{l:.12});r.position.set(-.6,4.74,.2);leben(r);R.kasten(8.5,-8,6.4,3,3.6)}
  /* Kalb spielt im Wasser (läuft eine kleine Runde, Wellen) */
  {const w=wlZieht(R,svElefant,{kalb:1,lauf:1,tempo:3.2},wlOval(5.6,-2.1,1.9,.85,24),.45,0,.5,-.1);wlWelle(w[0],0,.32,0,2,.4,0);wlWelle(w[0],0,.32,0,2,.4,.5)}
  /* Leitkuh am Ufer frisst an der Akazie, Kuhreiher auf dem Rücken */
  {const p=R.P(-10.5,-11.6);svAkazie(p[0],p[1],1.15);const e=wlTier(R,svElefant,{},-5.4,-11,Math.PI,1.06);const r=wlReiher(e,{l:.12});r.position.set(.4,4.76,-.15);r.rotation.y=2.6;leben(r);R.kasten(-5.4,-11,6.8,3.2,Math.PI)}
  /* Kuh trinkt am Westufer, Kalb trinkt daneben */
  {wlTier(R,svElefant,{trinkt:1},-8,-2,0,1);R.kasten(-7.6,-2,6.4,3,0);wlTier(R,svElefant,{kalb:1,trinkt:1},-7.9,-4.7,.1,.5);R.kasten(-7.6,-4.7,3.2,1.5,.1)}
  /* junger Elefant wälzt sich in der Schlammsuhle, Schlammspritzer */
  {const q=grp(-9,0,6.3,g);q.rotation.y=.2;const e=svElefant(q,{liegt:1});e.scale.setScalar(.82);leben(e);[[0,2.45,.4,1],[-1,2.25,-.5,.8],[1.1,2.2,.6,.7],[-.4,1.6,1.1,.9]].forEach(m=>sph(.7*m[3],0x5e4230,m[0],m[1],m[2],e,1.4,.4,1));
    bewegt(q,t=>{q.rotation.x=.5+Math.sin(t*.9)*.16});wlBogen(g,[-8,.2,6.2],[-5.6,.2,4.6],1.4,5,.7,0x5e4230,.1);wlBogen(g,[-10,.2,6.4],[-12,.2,8.2],1.1,5,.6,0x5e4230,.1);R.kasten(-9,6.3,5,3.2,.2)}
  /* Kuhreiher am Ufer suchen Insekten */
  [[-5.6,1.4,.4],[4,2.6,2.2],[6.8,2.2,-1],[10.2,.2,2.8],[-11.4,-3.6,.8]].forEach(p=>{const r=wlReiher(g,{});r.position.set(p[0],0,p[1]);r.rotation.y=p[2];leben(r)});
  /* abgebrochene Äste, Spuren im Schlamm */
  wlAst(R,-9.6,-8.4,.4,3,true);wlAst(R,-2.6,-12.9,-.3,2.6,false);wlAst(R,12.2,-.8,1.2,2.4,true);wlAst(R,-12.6,1.2,2,2.2,true);R.kasten(-9.6,-8.4,3,.8,.4);R.kasten(-2.6,-12.9,2.6,.6,-.3);R.kasten(12.2,-.8,2.4,.8,1.2);R.kasten(-12.6,1.2,2.2,.8,2);
  [[-5,2.6],[-3.4,1.9],[-1.8,2.6],[-.2,1.8],[5.2,1.4],[7.4,.6],[9,-.6]].forEach((p,i)=>wlAbdruck(g,'elefant',p[0],.1,p[1],.55,i*.4,0x6e5034))
  /* Rangerin und Kind schauen vom Baumstamm aus zu */
  {const th=-2.69,q=grp(9.5,0,8.5,g);q.rotation.y=th;const l=cyl(.38,4.2,SVF.holzD,0,.38,0,q,true);l.rotation.z=Math.PI/2;[-2.1,2.1].forEach(x=>{const c=cyl(.33,.04,0xc8a878,x,.38,0,q);c.rotation.z=Math.PI/2});R.kasten(9.5,8.5,4.4,1,th);
    svMensch(-.8,0,0,4,{s:1,sitzt:1,y:.67,fernglas:1},q);const n=svMensch(.6,0,0,10,{sitzt:1,y:.67,gast:1},q);n.ar.rotation.x=-1.1;
    const m=svMensch(2.9,.3,0,9,{ranger:1},q);armSchwung(m,'ar',1.9,.2,1.2,0);const p=[9.5+2.9*Math.cos(th)+.3*Math.sin(th),8.5-2.9*Math.sin(th)+.3*Math.cos(th)];R.k(p[0],p[1],.6)}
  /* Bäume und Gras, zum Wasserloch hin niedrig */
  {const p=R.P(1.6,-14.4);svAkazie(p[0],p[1],.95);const q=R.P(-14,-3);svEuphorbie(q[0],q[1],.8);const b=R.P(-12.6,-7.4);svBusch(b[0],b[1],1.1)}
  wlGras(R,[[-13,4],[-12.4,10],[-6.6,11.2],[-4.4,8.6],[5.2,10.6],[12.6,4.2],[13.4,-6],[-13.6,-9],[-4.6,13.6],[4.6,13.4],[-2.6,4.6],[3.2,4.4]],1.2);
  wlRand(R,48,14.2,15.4,0,.9)}

/* ---------- Zebras und Gnus beim Trinken: Tränke am Ufer, Reihen mit gesenkten Köpfen, Wartende, Fohlen bei der Mutter, Staubwolke, Hufspuren, Madenhacker ---------- */
function ortWlZebras(){const R=rahmen('Zebras und Gnus beim Trinken'),g=R.g;
  R.sch(0,0,14.4,0xc8b078,.04);
  wlTeich(R,0,-4.5,8.5,3.4,2.2,0x8a6a48,0x6a4e34);
  const ufer=(x,s)=>-4.5+s*3.4*Math.sqrt(Math.max(0,1-(x/8.5)*(x/8.5)));
  /* vordere Reihe trinkt (Köpfe gesenkt, schauen zum Wasser); Lücke in der Mitte zum Herantreten */
  const V=[];[[-8,0],[-5.6,1],[-3,0],[3,1],[5.5,0],[7.9,1]].forEach((p,i)=>{const z0=ufer(p[0],1)+2.3;V.push(wlTier(R,p[1]?svGnu:svZebra,p[1]?wlTrinktG:wlTrinktZ,p[0],z0,Math.PI/2+(i%2?.06:-.05),1,2.9,1.1))});
  /* hintere Reihe trinkt mit Blick zum Eingang */
  const H=[];[[-4.2,0],[-1.6,1],[1.1,0],[3.8,1]].forEach((p,i)=>{const z0=ufer(p[0],-1)-2.3;H.push(wlTier(R,p[1]?svGnu:svZebra,p[1]?wlTrinktG:wlTrinktZ,p[0],z0,-Math.PI/2+(i%2?.05:-.06),1,2.9,1.1))});
  /* Madenhacker auf Rücken und Hals */
  [[V[0],-.3,2.38,.1],[V[1],.5,2.62,0],[V[1],-.6,2.36,.12],[V[4],.2,2.4,-.1],[H[1],.4,2.62,0],[H[2],-.5,2.36,.05]].forEach(m=>wlMadenhacker(m[0],m[1],m[2],m[3],m[3]*5));
  /* Fohlen bei der Mutter (trinkende Stute bei x -3) */
  wlTier(R,svZebra,{na:.45},-4.3,3.5,Math.PI/2-.2,.6,2.9,1.1);
  /* Wartende: Köpfe hoch, schauen sich um */
  wlTier(R,svZebra,{na:.35,grasen:0},-9.8,4.2,2.1,1,2.9,1.1);wlTier(R,svZebra,{},-6.6,6.6,1.5,1,2.9,1.1);wlTier(R,svGnu,{na:.4,grasen:0},-12.4,-3.4,.2,1,2.9,1.2);wlTier(R,svGnu,{},5.8,7.2,2.4,1,2.9,1.2);
  /* zwei Gnus kommen im Trab an, Staub steigt auf */
  wlFleck(R,0xdcc89a,.08,10.2,4.6,2.6,4.3);
  {const P=wlOval(10.2,4.6,1.5,3.2,28);for(let i=0;i<2;i++){const w=wlZieht(R,svGnu,{lauf:1,tempo:6},P,1.1,i*5.4,1);if(i===0){w[0].userData.fahrt=1;w[1].userData.fahrt=1}wlStaub(w[0],-1,0,6,.9,2.2)}wlStaub(g,10.2,4.6,7,2.4,2.4)}
  /* Hufspuren im Schlamm */
  {const S=grp(0,.13,0,g);[[-1.2,.6,.2],[-.2,1.4,-.1],[.8,.4,.3],[1.4,1.6,0],[-1.6,2,.4],[.2,2.6,-.2],[-6.6,1.2,0],[6.4,.6,.2],[-4.4,-9.2,0],[2.4,-9.6,.3],[-9.2,-3,.5],[9,-5.6,-.3]].forEach(p=>anSpur(S,'zebra',p[0],0,p[1],.4,true,0x4a3424))}
  /* liegender toter Stamm, Steine, Perlhühner vorn */
  {const q=grp(6.6,0,11,g);q.rotation.y=.35;const l=cyl(.42,4.6,0x8a7a68,0,.42,0,q,true);l.rotation.z=Math.PI/2;deStab(q,[1.2,.6,0],[2,1.6,.5],.12,0x8a7a68);deStab(q,[-.8,.6,0],[-1.6,1.3,-.6],.1,0x8a7a68);R.kasten(6.6,11,4.8,1,.35)}
  [[-7.6,10.6,.7],[-9.2,9.2,.5],[10,10.4,.6]].forEach((p,i)=>{R.i('sphT',p[0],p[2]*.5,p[1],p[2]*1.2,p[2],p[2],[0xb4a088,0xa8947c,0x9e8a72][i],i);R.k(p[0],p[1],p[2]*1.1)});
  [[-5,10.6,.4],[-6.2,11.8,2],[-3.8,12.2,-1]].forEach(p=>{const h=wlPerlhuhn(g);h.position.set(p[0],0,p[1]);h.rotation.y=p[2];leben(h)});
  /* Bäume und Ränder */
  {const a=R.P(-9.4,-11);svAkazie(a[0],a[1],1);const b=R.P(9,-11.2);svAkazie(b[0],b[1],.9);const c=R.P(12.4,-5);svEuphorbie(c[0],c[1],.8);const d=R.P(-12.4,-6.4);svBusch(d[0],d[1],1.1);const e=R.P(-12,7.2);svTermiten(e[0],e[1],.8)}
  wlGras(R,[[-12.6,3],[-8.6,9.6],[-4.4,11.6],[4.4,11.4],[8.4,10.6],[13,1],[13.2,-8.6],[-13,-2],[-3.6,7],[3.4,8.6],[-6.6,-12.2],[6,-12.6]],1.2);
  wlRand(R,44,13.2,14.4,Math.PI/2,.9)}

/* ---------- Vogelufer mit Flamingos und Marabus: seichtes Wasser, viele Flamingos (auf einem Bein, einige fliegen auf), Marabus am Ufer, Pelikane, Nimmersatt, Schilf, Sandbank, Nester ---------- */
function ortWlVogelufer(){const R=rahmen('Vogelufer mit Flamingos und Marabus'),g=R.g;
  R.sch(0,0,12.4,0xd0b880,.04);
  wlTeich(R,1,-3,7.5,5.6,1.8,0x9a7a56,0x7a5c40);wlFleck(R,0xe6d2a0,.24,3.6,-4.6,2.2,1.1,.15);wlFleck(R,0xd8c290,.26,3.8,-4.7,1.5,.7,.15);
  /* Flamingos im seichten Wasser: viele auf einem Bein, Köpfe tauchen zum Fressen */
  [[4.5,-.8,.3],[6,-1.6,2.2],[5.2,.6,-.6],[7.2,-3.4,3],[6.8,-6.2,1.8],[4.6,-7.2,-2.6],[3,-7.6,.9],[-1.6,-7.6,2.5],[-4.6,-.6,-.4],[-3,.6,1.2],[-.4,1.2,-2.2],[1.8,-.4,2.8],[3.2,1.4,-1.4],[-1.8,-.8,.2]].forEach((p,i)=>{const f=svFlamingo(g,{zweiBeine:i%3===1});f.position.set(p[0],0,p[1]);f.rotation.y=p[2];leben(f);R.k(p[0],p[1],.5)});
  /* zwei Flamingos fliegen gerade auf (Flügel schlagen), drei kreisen über dem Ufer */
  [[7.6,-1,2.6],[-2.6,-8.4,-.6]].forEach((p,i)=>{const f=svFlamingo(g,{zweiBeine:1});f.position.set(p[0],.15,p[1]);f.rotation.y=p[2];leben(f);[-1,1].forEach(z=>{const w=grp(-.05,2.08,z*.3,f);box(.7,.04,1.5,0xf2a0b8,0,0,z*.75,w);box(.55,.045,.5,0xe0607e,.05,0,z*.3,w);box(.45,.04,.5,0x1a1414,-.08,0,z*1.65,w);bewegt(w,t=>{w.rotation.x=z*(-.1+Math.sin(t*6+i*2)*.35)})});R.k(p[0],p[1],.6)});
  for(let i=0;i<3;i++)wlFlamFlug(R,1,-3,6.4+i*.6,4.4,6.5+i*1.3,i*2.1,.32+i*.05);
  /* Nester aus Schlamm am Ufer, eins mit Ei, auf einem brütet ein Flamingo */
  [[-5.4,-7.6],[-6.8,-5.6],[-3.8,-9.2]].forEach((p,i)=>{const n=mesh(bwGeo('wlNest',()=>new THREE.CylinderGeometry(.32,.75,.55,12)),0x7a5a3c,p[0],.36,p[1],1,1,1,g,true);sph(.26,0x5e4230,p[0],.62,p[1],g,1,.2,1);if(i===1)sph(.12,0xf6f2ea,p[0],.66,p[1],g,1,.8,1.3);R.k(p[0],p[1],.8)});
  {const f=svFlamingo(g,{});f.position.set(-5.4,-1.25,-7.6);f.rotation.y=.8;leben(f)}
  /* Marabus am Ufer und auf der Sandbank */
  [[-7.6,.8,-.5],[9.4,-5.8,2.6],[2.6,-4.4,-.3]].forEach((p,i)=>{const m=svMarabu(g,{});m.position.set(p[0],i===2?.26:0,p[1]);m.rotation.y=p[2];leben(m);R.k(p[0],p[1],.7)});
  /* Pelikane: drei schwimmen in einer Runde, einer steht auf der Sandbank */
  {const P=wlOval(-1.8,-4.4,2.4,1.4,30);for(let i=0;i<3;i++){const w=wlZieht(R,wlPelikan,{},P,.35,i*3.2,1);wlWelle(w[0],-.2,.22,0,1.4,.3,i*.3)}const p=wlPelikan(g,{steht:1});p.position.set(4.6,.26,-4.9);p.rotation.y=2.8;leben(p)}
  /* Nimmersatt waten und suchen Futter */
  [[-5.8,-2.2,.6],[.8,-8.1,-.4]].forEach(p=>{const n=wlNimmersatt(g);n.position.set(p[0],0,p[1]);n.rotation.y=p[2];leben(n);R.k(p[0],p[1],.5)});
  /* Schilf am hinteren und linken Ufer */
  for(let i=0;i<18;i++){const a=1.6+i*.19,x=1+Math.cos(a)*8.6,z=-3+Math.sin(a)*6.6;if(Math.hypot(x,z)>11.8||Math.hypot(x+5.4,z+7.6)<1.2||Math.hypot(x+6.8,z+5.6)<1.2||Math.hypot(x+3.8,z+9.2)<1.2||Math.hypot(x+7.6,z-.8)<1.2)continue;for(let k=0;k<3;k++){const h=2.2+((i+k)%4)*.45,dx=(k-1)*.28,dz=((k*5+i)%3-1)*.22;R.i('con',x+dx,h/2,z+dz,.07,h,.07,[0x7a9a4a,0x6a8a3e,0x8aa858][k]);R.i('sph',x+dx,h+.1,z+dz,.12,.32,.12,0x8a6a3a)}R.k(x,z,.5)}
  /* Forscherin zählt die Vögel am Fernrohr, Kind mit Fernglas */
  {const q=grp(6.4,0,5.4,g);q.rotation.y=Math.PI-.3;[0,2.1,4.2].forEach(a=>deStab(q,[Math.cos(a)*.5,0,Math.sin(a)*.5],[0,1.9,0],.04,0x3a3a3e));const r=cyl(.14,1.1,0x3a5a3a,0,2.05,.2,q);r.rotation.x=Math.PI/2+.15;cyl(.18,.12,0x2a2a2e,0,2.1,.75,q).rotation.x=Math.PI/2+.15;R.k(6.4,5.4,.7);
    const f=svR(R,7.6,6.4,Math.PI-.6,2,{karte:1});armSchwung(f,'ar',.6,.15,1.4,0);const k=svR(R,8.8,4.6,Math.PI-.9,5,{s:1,fernglas:1})}
  /* Bäume, Gras, zum Wasserloch (Süden) hin offen */
  {const a=R.P(-8.5,-8.4);svAkazie(a[0],a[1],1);const b=R.P(-10,3.4);svEuphorbie(b[0],b[1],.8);const c=R.P(-4.6,-11.2);svBusch(c[0],c[1],.9)}
  wlGras(R,[[-10.6,-2],[-9.4,6.6],[-5,9.4],[4.6,9.6],[9.8,3],[10.8,-2.6],[-2.6,-11.4],[3.4,-11.4],[-4,6]],1.1);
  wlRand(R,40,11.4,12.4,0,1.1)}

/* ---------- Beobachtungshütte am Wasserloch: Holzhütte mit Schlitzfenster zum Wasser, hinten offen zum Hineingehen, Bänke, Gäste mit Ferngläsern und Kamera, Bestimmungstafeln, Rangerin flüstert ---------- */
function ortWlHuette(){const R=rahmen('Beobachtungshütte am Wasserloch'),g=R.g,H=4.4,W=9.4,Z0=-6.2,Z1=-1.8,HO=0x8a6440,HD=0x5e4028,ZM=(Z0+Z1)/2;
  R.sch(0,0,11.6,0xc8ae7a,.04);
  /* kleiner Arm des Wasserlochs vor dem Schlitz */
  wlTeich(R,0,-9,6,1.6,.9,0x8a6a48,0x6a4e34);
  /* Boden aus Brettern, Steg zum Eingang */
  box(W-.2,.06,Z1-Z0,0xa07a4e,0,.07,ZM,g);for(let i=0;i<15;i++)R.i('box',-4.2+i*.6,.105,ZM,.04,.01,Z1-Z0-.1,HD);
  for(let i=0;i<14;i++)box(2.2,.06,.44,i%2?0xa07a4e:0x96704a,0,.07,-1.2+i*.52,g);
  /* Vorderwand mit Schlitz (1,8 bis 2,4 hoch), Pfosten, Brüstung innen */
  box(W,1.8,.24,HO,0,.9,Z0,g,true);box(W,2,.24,HO,0,3.4,Z0,g,true);[-3.6,-1.2,1.2,3.6].forEach(x=>box(.22,.6,.24,HD,x,2.1,Z0,g));box(W,.08,.5,HD,0,1.84,Z0+.12,g);
  for(let i=0;i<16;i++){const x=-4.5+i*.6;[-1,1].forEach(s=>{R.i('box',x,.9,Z0+s*.13,.05,1.8,.02,HD);R.i('box',x,3.4,Z0+s*.13,.05,2,.02,HD)})}
  /* Seitenwände, Eckpfosten, Balken hinten (offen, Durchgang 9 breit, 4,3 hoch) */
  [-1,1].forEach(s=>{box(.24,H,Z1-Z0+.24,HO,s*4.7,H/2,ZM,g,true);for(let i=0;i<7;i++)[-1,1].forEach(q=>R.i('box',s*4.7+q*.13,H/2,Z0+.3+i*.65,.02,H,.05,HD));box(.32,H+.3,.32,HD,s*4.7,(H+.3)/2,Z1,g,true);box(.32,H+.3,.32,HD,s*4.7,(H+.3)/2,Z0,g,true);R.kasten(s*4.7,ZM,.5,Z1-Z0+.4,0)});
  box(W+.3,.26,.28,HD,0,H+.13,Z1,g);R.kasten(0,Z0,W+.4,.5,0);
  /* Grasdach, vorn höher, mit Fransen und Grasbüscheln zur Tarnung */
  {const rf=grp(0,H+.58,ZM-.3,g);rf.rotation.x=.1;box(W+1,.32,5.8,SVF.stroh,0,0,0,rf,true);box(W+.6,.2,5.2,dk(SVF.stroh,.88),0,.24,-.1,rf);[-1,1].forEach(s=>box(W+1.1,.24,.5,dk(SVF.stroh,.8),0,-.12,s*2.9,rf));[-1,1].forEach(s=>box(.5,.24,5.8,dk(SVF.stroh,.8),s*(W+1)/2,-.12,0,rf));
    for(let i=0;i<14;i++){const x=-4.6+(i%7)*1.5+(i%2)*.3,z=-2.2+Math.floor(i/7)*2.8;cone(.3,.55,[0x9aa64e,0xb8a050,0x8a9a46][i%3],x,.4,z,rf);cone(.2,.45,[0xb8a050,0x8a9a46][i%2],x+.35,.36,z+.3,rf)}}
  /* Bänke und Hocker vor dem Schlitz, Gäste schauen hinaus */
  [-2.3,2.3].forEach(x=>{const b=grp(x,0,-4.75,g);b.rotation.y=Math.PI;box(3.2,.12,.6,SVF.holz,0,.6,0,b,true);[-1.3,1.3].forEach(q=>box(.16,.6,.5,SVF.holzD,q,.3,0,b));R.kasten(x,-4.75,3.4,.8,0)});
  cyl(.3,.6,SVF.holzD,0,.3,-4.8,g,true);R.k(0,-4.8,.5);
  svMensch(-3.1,-4.75,Math.PI,3,{gast:1,sitzt:1,y:.67,fernglas:1},g);svMensch(-1.5,-4.75,Math.PI,5,{s:1,sitzt:1,y:.67,fernglas:1},g);svMensch(1.6,-4.75,Math.PI,8,{gast:1,sitzt:1,y:.67,fernglas:1},g);
  {const m=svMensch(3.1,-4.75,Math.PI,11,{gast:1,sitzt:1,y:.67},g);armSchwung(m,'ar',2.2,.25,.9,1)}
  {const m=svMensch(0,-4.8,Math.PI,13,{gast:1,sitzt:1,y:.62},g);const c=grp(0,-.75,.12,m.ar);box(.38,.26,.24,0x2a2a2e,0,0,0,c);cyl(.11,.5,0x3a3a3e,0,-.32,0,c);cyl(.13,.06,0x1a1a1e,0,-.58,0,c);m.ar.rotation.x=-2.2;m.al.rotation.x=-2.1;bewegt(c,t=>{c.rotation.z=Math.sin(t*.5)*.12})}
  /* Rangerin flüstert (Hand am Mund) und zeigt zum Schlitz */
  {const m=svR(R,-1.4,-3.0,Math.PI-.5,0,{ranger:1});m.al.rotation.x=-2.1;m.al.rotation.z=-.5;armSchwung(m,'ar',2.1,.15,.8,0)}
  /* Bestimmungstafeln mit Tierbildern, ohne Schrift */
  wlTafel(g,-4.55,2.7,-3.1,Math.PI/2,'elefant');wlTafel(g,-4.55,2.7,-4.9,Math.PI/2,'giraffe');wlTafel(g,4.55,2.7,-3.1,-Math.PI/2,'zebra');wlTafel(g,4.55,2.7,-4.9,-Math.PI/2,'loewe');wlTafel(g,-2.2,3.45,Z0+.15,0,'flamingo');wlTafel(g,2.2,3.45,Z0+.15,0,'nashorn');
  /* Tarnung außen: angelehnte Äste mit Laub, Grasbündel */
  [-1,1].forEach(s=>{for(let i=0;i<4;i++){const z=Z0+.4+i*1.2;deStab(g,[s*5.6,0,z],[s*4.9,3.2,z+.3],.07,0x7a6248);sph(.5,[0x7d9a42,0x6f8f3a][i%2],s*5.05,2.5,z+.25,g,.45,1.5,1.1);sph(.4,[0x8a9a52,0x6f8f3a][i%2],s*5.3,1.5,z+.1,g,.45,1.2,.9);sph(.3,0x7d9a42,s*5.0,3.2,z+.4,g,.5,1,.8)}for(let i=0;i<6;i++){R.i('con',s*5.05,.6,Z0+.2+i*.8,.22,1.2,.22,0xb8a050)}});
  for(let i=0;i<10;i++)R.i('con',-4.4+i*.98,.6,Z0-.3,.22,1.2,.22,[0xb8a050,0xa89a48][i%2]);
  /* Tiere am Wasser vor der Hütte: Impalas trinken, Kuhreiher watet, Graufischer auf einem Stock */
  {const o={nl:1,na:2.3,ht:1.2,grasen:0};wlTier(R,svAntilope,Object.assign({art:'impala'},o),-7.2,-8.6,0,1,2,.8);wlTier(R,svAntilope,Object.assign({art:'impala',bock:false},o),7.2,-8.4,Math.PI,1,2,.8);wlTier(R,svAntilope,{art:'impala',bock:false},8.4,-5.8,2.4,.65,2,.8)}
  {const r=wlReiher(g,{});r.position.set(1.8,0,-9.2);r.rotation.y=2.8;leben(r);wlFischer(g,-2.6,-9.4,1.6)}
  wlSchwalbe(R,0,-4,7,5.6,0,.9);wlSchwalbe(R,0,-4,6,6.2,3,-.8);{const p=R.P(-6.6,-1.6);falter(p[0],p[1],1.4,1.6,0,0xf6d030)}
  /* draußen: Solarlampe, Regentonne, Bank */
  {const p=R.P(3.8,4.8);svSolarLampe(p[0],p[1]);cyl(.55,1.3,0x3a6a8a,-6,.65,-1.2,g,true);cyl(.57,.08,0x2a5a7a,-6,1.2,-1.2,g);R.k(-6,-1.2,.7);const b=grp(6.6,0,.8,g);b.rotation.y=-.5;box(3,.12,.7,SVF.holz,0,.6,0,b,true);[-1.2,1.2].forEach(x=>box(.2,.6,.6,SVF.holzD,x,.3,0,b));R.kasten(6.6,.8,3.2,1,-.5);svMensch(6.6,.8,-.5,6,{gast:1,sitzt:1,y:.67,ruck:SVB[3]},g)}
  {const a=R.P(-9.4,6.2);svAkazie(a[0],a[1],.95);const b=R.P(8.8,-3.2);svAkazie(b[0],b[1],.85);const c=R.P(-9.8,-3.6);svEuphorbie(c[0],c[1],.7)}
  wlGras(R,[[-6.6,5.4],[-3.6,7.6],[3.8,7.8],[8.4,4.6],[9.4,-.8],[-10.4,.8],[-5.6,2.6],[4.2,2.6]],1.1);
  wlRand(R,40,10.6,11.6,-1.9,1.1)}

/* ---------- Schlammsuhle der Warzenschweine: Schlammmulde mit Pfützen, Familie mit Frischlingen, eins kniet beim Grasen, Erdbau im Termitenhügel, Madenhacker ---------- */
function ortWlSuhle(){const R=rahmen('Schlammsuhle der Warzenschweine'),g=R.g;
  R.sch(0,0,11.6,0xc4a874,.04);
  /* Schlammmulde mit Pfützen */
  wlFleck(R,0x7a5a3a,.08,-1,-3,5.2,3.6,.2);wlFleck(R,0x5e4230,.12,-1.3,-3.2,3.8,2.5,.2);wlFleck(R,0x6e6a5a,.15,-2.4,-3.6,1.6,1,.4);wlFleck(R,0x6e6a5a,.15,.8,-2.3,.9,.7);
  [[5,-5.6,.8,.6],[-5.6,-.4,.7,.5],[6.4,1.6,.6,.45]].forEach(p=>{wlFleck(R,0x7a5a3a,.08,p[0],p[1],p[2]+.4,p[3]+.4);wlFleck(R,0x7a7a6a,.12,p[0],p[1],p[2],p[3])});
  /* Erdbau im alten Termitenhügel, ein Frischling schaut heraus */
  {const q=wlBau(R,-6.6,-6.6,1.1,-.57);const w=grp(1.3,0,0,q);const f=svWarzenschwein(w,{});f.scale.setScalar(.48);leben(f);bewegt(w,t=>{w.position.x=1.25+Math.max(0,Math.sin(t*.6))*.35})}
  /* Warzenschwein wälzt sich im Schlamm */
  {const q=grp(-1.5,0,-3.4,g);q.rotation.y=.4;const e=svWarzenschwein(q,{liegt:1});leben(e);[[0,.95,.2],[-.3,.85,-.2],[.4,.8,.25]].forEach(m=>sph(.28,0x5e4230,m[0],m[1],m[2],e,1.3,.4,1));bewegt(q,t=>{q.rotation.x=.18+Math.sin(t*1.1)*.16});wlBogen(g,[-1,.2,-3],[.6,.2,-1.6],.7,4,.8,0x5e4230,.1);R.kasten(-1.5,-3.4,1.8,1,.4)}
  /* Keiler am Rand mit Madenhacker, Bache kniet beim Grasen auf den Vorderbeinen */
  {const k=wlTier(R,svWarzenschwein,{},3.2,-1.4,Math.PI+.4,1.2,1.8,.8);wlMadenhacker(k,-.2,1.17,.05,.4);wlMadenhacker(k,.3,1.2,-.02,-.3)}
  {const q=grp(3.8,0,3.6,g);q.rotation.y=.7;const s=svWarzenschwein(q,{grasen:1.2,na:.9});s.rotation.z=-.3;s.position.y=-.12;leben(s);R.kasten(3.8,3.6,1.6,.7,.7)}
  /* Frischling steht im Schlamm */
  wlTier(R,svWarzenschwein,{},.6,-2.3,2.2,.5,1.8,.8);
  /* Bache mit drei Frischlingen läuft eine Runde, Schwänze hoch */
  {const P=wlOval(-2.6,3.1,3.6,1.6,30);const w=wlZieht(R,svWarzenschwein,{lauf:1},P,.8,0,1);w[0].userData.fahrt=1;w[1].userData.fahrt=1;wlMadenhacker(w[1],-.3,1.0,0,0);for(let i=1;i<4;i++){const f=wlZieht(R,svWarzenschwein,{lauf:1,tempo:9},P,.8,-i*1.3,.5);if(i===1)f[0].userData.fahrt=1}}
  /* alter Baumstumpf zum Scheuern, unten mit Schlamm */
  {cyl(.45,2.3,0x8a7a68,6.2,1.15,-3,g,true);cyl(.5,.9,0x6a4a30,6.2,.45,-3,g);cyl(.3,.6,0x7a6a58,6.1,2.5,-2.9,g).rotation.z=.4;R.k(6.2,-3,.6)}
  /* Perlhühner picken */
  [[-4.6,6.6,.4],[-6,5.2,2.2],[-3.2,8.4,-1],[5.6,6.6,3]].forEach(p=>{const h=wlPerlhuhn(g);h.position.set(p[0],0,p[1]);h.rotation.y=p[2];leben(h)});
  /* Spuren im Schlamm */
  [[-4.6,-1.6],[-4,-1.2],[-3.4,-.8],[1.6,-5],[2.2,-4.7],[2.8,-4.4],[-4,-5],[-4.5,-5.4],[1.8,-1.2],[2.4,-.8]].forEach((p,i)=>wlAbdruck(g,'x',p[0],.13,p[1],1,i*.5,0x3e2a1c))
  /* Rangerin mit zwei Kindern auf der Bank */
  {const th=-2.36,q=grp(6.6,0,6.8,g);q.rotation.y=th;box(3,.12,.7,SVF.holz,0,.6,0,q,true);[-1.2,1.2].forEach(x=>box(.2,.6,.6,SVF.holzD,x,.3,0,q));R.kasten(6.6,6.8,3.2,1,th);
    svMensch(-.7,0,0,2,{s:1,sitzt:1,y:.67,fernglas:1},q);const k=svMensch(.7,0,0,7,{s:1,sitzt:1,y:.67},q);k.al.rotation.x=-1.6;const m=svMensch(2.3,.3,-.3,4,{ranger:1,rock:true},q);armSchwung(m,'ar',1.8,.25,1.1,0);
    R.k(6.6+2.3*Math.cos(th)+.3*Math.sin(th),6.8-2.3*Math.sin(th)+.3*Math.cos(th),.6)}
  /* Schattenbaum, Büsche, Gras */
  {const a=R.P(7.6,-8);svAkazie(a[0],a[1],1);const b=R.P(-9.8,2.6);svBusch(b[0],b[1],1);const c=R.P(2,-9.6);svEuphorbie(c[0],c[1],.7)}
  wlGras(R,[[-8.8,5.6],[-6.6,8.4],[-2,10],[3.6,9.4],[9.4,2.6],[10,-3.6],[-9.6,-2.4],[-2.6,-9.6],[4.4,-8],[1.8,6.4],[-4.2,7.6]],1.1);
  wlRand(R,40,10.6,11.6,-2.4,.9)}
function etappeWL(){[ortWlElefanten,ortWlZebras,ortWlVogelufer,ortWlHuette,ortWlSuhle].forEach(f=>{try{f()}catch(e){console.error('Fehler in '+f.name+':',e)}})}
/*@@TEILE-ENDE@@*/
/* ==================== Etappe 4: Landschaft je Gebiet, Kleinteile, Rand ==================== */
const SGX0=-212,SGZ0=-306,SGW=213,SGH=254,SG=new Uint8Array(SGW*SGH);
function sgMark(x,z,r){const i0=Math.max(0,Math.floor((x-r-SGX0)/2)),i1=Math.min(SGW-1,Math.ceil((x+r-SGX0)/2)),j0=Math.max(0,Math.floor((z-r-SGZ0)/2)),j1=Math.min(SGH-1,Math.ceil((z+r-SGZ0)/2));for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const cx=i*2+SGX0,cz=j*2+SGZ0;if((cx-x)*(cx-x)+(cz-z)*(cz-z)<=r*r)SG[j*SGW+i]=1}}
function sgFrei(x,z){const i=Math.round((x-SGX0)/2),j=Math.round((z-SGZ0)/2);return i>=0&&i<SGW&&j>=0&&j<SGH&&!SG[j*SGW+i]}
const TH={};function thFrei(x,z,d){const i=Math.floor(x/8),j=Math.floor(z/8);for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++){const l=TH[(i+a)+'|'+(j+c)];if(l)for(let k=0;k<l.length;k++){const q=l[k];if((q[0]-x)*(q[0]-x)+(q[1]-z)*(q[1]-z)<d*d)return false}}return true}
function thSet(x,z){const k=Math.floor(x/8)+'|'+Math.floor(z/8);(TH[k]=TH[k]||[]).push([x,z])}
/* Blick auf einen Ort frei halten: Stelle liegt vor dem Eingang (bis 24 vor dem Rand, nach vorn breiter) */
function vorOrt(x,z,rand){return Math.abs(x)<17&&z>146||EXTRAZONEN.some(e=>{const d={S:[0,1],N:[0,-1],O:[1,0],W:[-1,0]}[e.t],dx=x-e.x,dz=z-e.z,v=dx*d[0]+dz*d[1],q=Math.abs(dx*d[1]-dz*d[0]);return v>e.r*.5&&v<e.r+24&&q<e.r*.8+(rand||0)})}
function sgFrei2(x,z){return EXTRAZONEN.every(e=>Math.hypot(x-e.x,z-e.z)>e.r+2)}
/* Baum je Gebiet: Schirmakazien überall, am Fluss Fieberakazien (gelbgrün), im Dorf Mangobäume, im Felsland Euphorbien, selten ein Baobab */
function gebBaum(x,z,geb,s,r){if(vorOrt(x,z,1))return;r=r==null?rnd():r;s=s||1;
  if(geb==='FL'){if(r<.55)svAkazie(x,z,s*1.05,true,0x9ab84a);else if(r<.75)svPalme(x,z,s);else baum(x,z,0,s*1.1)}
  else if(geb==='DF'){if(r<.45)svMango(x,z,s);else svAkazie(x,z,s)}
  else if(geb==='RF'){if(r<.3)svEuphorbie(x,z,s*1.1);else if(r<.38)svBaobab(x,z,s*.7);else svAkazie(x,z,s*.9)}
  else if(geb==='KW'&&r<.12)svBaobab(x,z,s*.7);
  else svAkazie(x,z,s*(.85+((x*13+z*7)%10+10)%10*.03));thSet(x,z)}
/* Fächerpalme (Dumpalme) am Fluss; Mangobaum (rund, dunkelgrün) im Dorf */
function svPalme(x,z,s){s=s||1;const h=7*s;inst('cyl',x,h/2,z,.22*s,h,.22*s,0x8a7a62);for(let i=0;i<9;i++){const a=i*.7+x;inst('sph',x+Math.cos(a)*1.4*s,h+.2*s,z+Math.sin(a)*1.4*s,1.6*s,.35*s,.9*s,[0x6a8a3a,0x5a7a32][i%2],-a)}inst('sph',x,h+.3*s,z,.6*s,.6*s,.6*s,0x6a5a3a);kreis(x,z,.35*s)}
function svMango(x,z,s){s=s||1;inst('cyl',x,1.6*s,z,.32*s,3.2*s,.32*s,0x5a4632);inst('sphT',x,4.6*s,z,3.2*s,2.6*s,3.2*s,0x3e6e32);inst('sph',x+1.2*s,5.4*s,z-.6*s,1.8*s,1.5*s,1.8*s,0x4a7a38);kreis(x,z,.45*s)}
const BACHTEICHE=[];
function fuellen(){
  let ns=26152026;const nr=()=>{ns=(ns*16807)%2147483647;return(ns-1)/2147483646};
  const belegt=[],zaehl={},ORTE2=EXTRAZONEN.concat([{x:BHF.x,z:184,r:18},{x:0,z:TORZ,r:12}],BACHTEICHE);
  const platz=(x,z,r)=>z>TORZ+5+r*.5&&z<GRENZE.z1-8-r*.5&&x>GRENZE.x0+4+r&&x<GRENZE.x1-4-r&&wegAbstand(x,z)>r+.8&&!imSee(x,z,r+1.5)&&!ORTE2.some(e=>Math.hypot(e.x-x,e.z-z)<e.r+r*.8)&&!belegt.some(b=>Math.hypot(b[0]-x,b[1]-z)<b[2]+r*.9)&&
    !BACHS.some(s=>s.some(q=>Math.hypot(q[0]-x,q[1]-z)<r+2.4))&&!colliders.some(c=>Math.hypot(c.x-x,c.z-z)<c.r+r*.75)&&!sperrKaesten.some(k=>Math.hypot(k.x-x,k.z-z)<Math.hypot(k.hb,k.ht)+r*.8)&&!sperrLinien.some(q=>{const vx=q.x2-q.x1,vz=q.z2-q.z1,l=vx*vx+vz*vz||1;let t=((x-q.x1)*vx+(z-q.z1)*vz)/l;t=t<0?0:t>1?1:t;return Math.hypot(x-q.x1-vx*t,z-q.z1-vz*t)<r*.8});
  const streu=(x,z,r,n,fn)=>{for(let i=0;i<n;i++){const a=nr()*6.283,q=Math.sqrt(nr())*r;fn(x+Math.cos(a)*q,z+Math.sin(a)*q,i)}};
  const ring=(x,z,r0,r1,n)=>{for(let i=0;i<n;i++){const a=nr()*6.283,q=r0+nr()*(r1-r0);svGras(x+Math.cos(a)*q,z+Math.sin(a)*q,1+nr()*.8)}};
  const steh=(fn,x,z,rot,sk,r)=>{const t=fn(scene);t.position.set(x,0,z);t.rotation.y=rot;t.scale.setScalar(sk);t.userData.fernTier=1;lebendig.push({o:t,ph:nr()*6});if(r)kreis(x,z,r);return t};
  const lok=(x,z)=>{const r=zumWeg(x,z),c=Math.cos(r),s=Math.sin(r);return{r,P:(a,b)=>[x+a*c+b*s,z-a*s+b*c]}};
  const ALLE='AWGRKFDO';
  const T=[
   /* Name, Radius, Mindestabstand gleicher Art, Gebiete (A Ankunft, W Wasserloch, G Grasland, R Felsen, K Kleine Welt, F Fluss, D Dorf, O Forschung), Bauplan */
   ['zebras',8,72,'AWGKO',(x,z,k)=>{for(let i=0;i<4;i++){const a=i*1.6+nr(),q=i?3+nr()*2.4:0;steh(p=>svZebra(p,{}),x+Math.cos(a)*q,z+Math.sin(a)*q,nr()*6,i===3?.65:1,1.3)}ring(x,z,5,7.6,12)}],
   ['gnus',8,84,'WGRO',(x,z,k)=>{for(let i=0;i<5;i++){const a=i*1.3+nr(),q=i?2.6+nr()*3:0;steh(p=>svGnu(p,{}),x+Math.cos(a)*q,z+Math.sin(a)*q,nr()*.8+k,1,1.4)}ring(x,z,5,7.6,10)}],
   ['gazellen',6.6,72,'AGKWO',(x,z,k)=>{for(let i=0;i<6;i++){const a=i*1.1+nr(),q=i?1.8+nr()*2.6:0;steh(p=>svAntilope(p,{art:k%3?'gazelle':'impala',bock:i%3===0}),x+Math.cos(a)*q,z+Math.sin(a)*q,nr()*6,1,.6)}ring(x,z,4,6,10)}],
   ['giraffen',8,92,'GKAO',(x,z,k)=>{svAkazie(x,z,1.05);thSet(x,z);for(let i=0;i<2;i++){const a=i*3+nr(),q=3.6+nr()*1.2;const g=steh(p=>svGiraffe(p,{}),x+Math.cos(a)*q,z+Math.sin(a)*q,Math.atan2(-(z-(z+Math.sin(a)*q)),x-(x+Math.cos(a)*q)),i?.8:1,1.6)}ring(x,z,4.6,7.4,12)}],
   ['warzen',5,76,'WGKFD',(x,z,k)=>{for(let i=0;i<3;i++){const a=i*2.1+nr();steh(p=>svWarzenschwein(p,{}),x+Math.cos(a)*1.8*(i?1:0),z+Math.sin(a)*1.8*(i?1:0),nr()*6,i?.6:1,.7)}svTermiten(x+2.6,z-1.4,.7);ring(x,z,3,5,8)}],
   ['strausse',6,96,'GKAO',(x,z,k)=>{for(let i=0;i<3;i++){const a=i*2.1+nr();steh(p=>svStrauss(p,{henne:i>0}),x+Math.cos(a)*2.4*(i?1:0),z+Math.sin(a)*2.4*(i?1:0),nr()*6,i===2?.7:1,.9)}ring(x,z,3.6,5.6,10)}],
   ['akazienhain',8,26,ALLE,(x,z)=>{const n=2+Math.floor(nr()*3),g=gebAn(x,z);for(let i=0;i<n;i++){const a=i*2.3+nr(),q=i?4.6+nr()*2:0;gebBaum(x+Math.cos(a)*q,z+Math.sin(a)*q,g,.8+nr()*.4,nr())}streu(x,z,6.4,9,(a,b)=>{if(nr()<.4)svBusch(a,b,.7+nr()*.4);else svGras(a,b,1.2+nr()*.7)})}],
   ['kopje',6.4,58,'RGOKA',(x,z,k)=>{svFels(x,z,2.6+nr()*.8);svFels(x+3.4,z+1.6,1.4);svFels(x-2.6,z+2.4,1.1);svEuphorbie(x+1.4,z-2.6,.7);if(k%2){const t=steh(p=>svErdmann(p,{wache:1}),x+.6,z+.4,nr()*6,1.5,0);t.position.y=2.9}else{const t=steh(p=>svGeier(p,{}),x+.2,z,nr()*6,1,0);t.position.y=3.1}streu(x,z,5.6,8,(a,b)=>svGras(a,b,1.1))}],
   ['termitenfeld',5,34,'KGRA',(x,z,k)=>{svTermiten(x,z,1.2+nr()*.5);svTermiten(x+3,z+1.4,.7);svTermiten(x-2.4,z+2,.6);streu(x,z,4.6,8,(a,b)=>svGras(a,b,1.2))}],
   ['rastplatz',5,60,'AWGKFDO',(x,z,k)=>{const L=lok(x,z),g=grp(x,0,z);g.rotation.y=L.r;[[-1.6,-1.2],[1.6,-1.2],[-1.6,1.2],[1.6,1.2]].forEach(p=>cyl(.1,2.8,SVF.holzD,p[0],1.4,p[1],g,true));const d=cone(2.9,1.3,SVF.stroh,0,3.4,0,g,true);d.scale.z=.8;box(3,.12,.7,SVF.holz,0,.6,-.6,g,true);box(3,.12,.7,SVF.holz,0,.6,.8,g,true);sperrKasten(x,z,3.4,2.8,L.r);
     svMensch(x,z,L.r,k+3,{gast:k%2===0,sitzt:1,y:.67},g).g.position.set(-.6,.06,.8);const w=svMensch(1,-.6,L.r+Math.PI,k+6,{sitzt:1,y:.67,s:1},g);w.g.position.set(.8,.06,-.6);w.g.rotation.y=Math.PI;ring(x,z,3.6,5,8)}],
   ['wasserstelle',4.6,70,'GKRO',(x,z,k)=>{teichBau(x,z,2.6,WASSER);for(let i=0;i<8;i++){const a=i/8*6.283;inst('sph',x+Math.cos(a)*3,.15,z+Math.sin(a)*2.9,.5,.25,.4,0x8a6a48)}const a=nr()*6;steh(p=>svAntilope(p,{art:'impala'}),x+Math.cos(a)*3.6,z+Math.sin(a)*3.6,a+Math.PI,1,.6);if(k%2)steh(p=>svWarzenschwein(p,{}),x-3.4,z+1,.4,1,.7)}],
   ['buschgruppe',3.4,11,ALLE,(x,z)=>{svBusch(x,z,1+nr()*.5);streu(x,z,3,5,(a,b)=>svGras(a,b,1+nr()*.6))}],
   ['grasinsel',3.4,8,ALLE,(x,z)=>{streu(x,z,3.6,12,(a,b)=>svGras(a,b,1.1+nr()*.9));if(nr()<.25)inst('sphT',x,.3,z,.7,.5,.6,0xa8947c)}]];
  const HOCH=['akazienhain','giraffen'];
  const KURZ={AN:'A',WL:'W',GL:'G',RF:'R',KW:'K',FL:'F',DF:'D',FO:'O'};
  let k=0;
  for(const[name,r,ab,gb,fn] of T){zaehl[name]=[];const off=nr()*5;for(let z=TORZ+6+off;z<GRENZE.z1;z+=5)for(let x=GRENZE.x0+4+off;x<GRENZE.x1;x+=5){const xx=x+(nr()-.5)*3.6,zz=z+(nr()-.5)*3.6;if(gb.indexOf(KURZ[gebAn(xx,zz)])<0||zaehl[name].some(q=>Math.hypot(q[0]-xx,q[1]-zz)<ab)||!platz(xx,zz,r)||HOCH.indexOf(name)>=0&&vorOrt(xx,zz,r*.6))continue;fn(xx,zz,k++);belegt.push([xx,zz,r]);zaehl[name].push([xx,zz]);sgMark(xx,zz,r)}}
  window.__fuellen=Object.fromEntries(Object.entries(zaehl).map(e=>[e[0],e[1].length]));
  /* Gras an den Wegrändern */
  NETZ.forEach((q,w)=>{for(let i=3;i<q.s.length-3;i+=3){const a=q.s[i-1],b=q.s[i+1],p=q.s[i],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,sd=(i/3+w)%2?1:-1,x=p[0]-(b[1]-a[1])/l*sd*(q.w/2+1),z=p[1]+(b[0]-a[0])/l*sd*(q.w/2+1);
    if(z<TORZ+4||wegAbstand(x,z)<.4||imSee(x,z,1)||ORTE2.some(e=>Math.hypot(e.x-x,e.z-z)<e.r))continue;for(let j=0;j<2;j++)svGras(x+(nr()-.5)*1.3,z+(nr()-.5)*1.3,.8+nr()*.6)}});
}
function etappe4(){
  /* ---- Sperr-Raster: Wege, Orte, Eingang, Festplatz, Wasser ---- */
  WEGE.forEach(s=>s.forEach(q=>sgMark(q[0],q[1],4.4)));EXTRAZONEN.forEach(e=>sgMark(e.x,e.z,e.r+3));sgMark(BHF.x,186,18);sgMark(FEST.x,FEST.z,28);for(let z=TORZ-30;z<TORZ+12;z+=2)sgMark(0,z,6);
  WL.forEach((q,k)=>BACHS[k].forEach(p=>sgMark(p[0],p[1],q.w/2+3.2)));for(let x=GRENZE.x0;x<=GRENZE.x1;x+=2)for(let z=GRENZE.z0;z<=GRENZE.z1;z+=2)if(imSee(x,z,5))sgMark(x,z,1);
  /* ---- Boden: dunklere und grünere Flecken, damit die Ebene nicht eintönig ist ---- */
  for(let i=0;i<260;i++){const x=GRENZE.x0+nr()*(GRENZE.x1-GRENZE.x0),z=TORZ+nr()*(GRENZE.z1-TORZ);if(wegAbstand(x,z)<3||imSee(x,z,2))continue;const r=4+nr()*8;inst('rund',x,.02+(i%3)*.004,z,r,.03,r*(.6+nr()*.5),[0xb8a85a,0xc8b468,0xa8a456,0xc0a058][i%4],nr()*6)}
  /* ---- Ufer: Schilf, Steine, Papyrus; Fische; Flusspferd-Köpfe und Krokodile treiben ---- */
  BACHS.forEach((s,k)=>{const w=WL[k].w;s.forEach((q,i)=>{if(i%2||i<2||Math.abs(q[0])>214)return;const a=s[Math.max(0,i-1)],c=s[Math.min(s.length-1,i+1)],tx=c[0]-a[0],tz=c[1]-a[1],l=Math.hypot(tx,tz)||1,nx=-tz/l,nz=tx/l;[-1,1].forEach(sg=>{const x=q[0]+nx*sg*(w/2+1.1),z=q[1]+nz*sg*(w/2+1.1);if(imSee(x,z,.5)||wegAbstand(x,z)<1.5||EXTRAZONEN.some(e=>Math.hypot(x-e.x,z-e.z)<e.r+1))return;if(nr()<.5)inst('sph',x,.18,z,.4+nr()*.3,.25,.35,0x9a8a74);if(nr()<.5){const h=1.6+nr()*1.2;inst('con',x,h/2,z,.08,h,.08,0x7a9a4a);inst('sph',x,h,z,.35,.2,.35,0x8aa850)}if(nr()<.2)svGras(q[0]+nx*sg*(w/2+2.4),q[1]+nz*sg*(w/2+2.4),1.6)})});
    const T=[[]];s.forEach((p,i)=>{if(i&&Math.hypot(p[0]-s[i-1][0],p[1]-s[i-1][1])>6)T.push([]);T[T.length-1].push(p)});T.forEach(t=>{const fs=t.filter(q=>Math.abs(q[0])<205&&q[1]<196&&q[1]>-200);if(fs.length>6){const B=pendel(fs,1.8),n=fs.length>60?4:2;for(let i=0;i<n;i++){const f=fischK(scene,[0x8a9a8a,0x7a8a7a,0xa89a70][i%3]);f.scale.setScalar(.5);fahren(f,B,.8+i*.1,i*B.L/n)}}})});
  /* ---- Wasserloch: Ufersteine, Schilf, badende Vögel, Enten ---- */
  SEEN.forEach(E=>{for(let i=0;i<60;i++){const a=nr()*6.283,x=E.x+Math.cos(a)*(E.rx+3.2),z=E.z+Math.sin(a)*(E.rz+3.2);if(wegAbstand(x,z)<1.5||EXTRAZONEN.some(e=>Math.hypot(x-e.x,z-e.z)<e.r))continue;if(i%3)inst('sph',x,.15,z,.5+nr()*.4,.22,.45,[0x8a7a62,0x7a6a52,0x9a8a70][i%3]);else{const h=1.6+nr();inst('con',x,h/2,z,.08,h,.08,0x7a9a4a)}}
    for(let i=0;i<4;i++)streif(ente,bahn(Array.from({length:30},(_,j)=>{const a=-j/30*6.283;return[E.x+Math.cos(a)*E.rx*.62,E.z+Math.sin(a)*E.rz*.6]})),.5,i*4,1.2)});
  /* ---- Kleinteile an Haupt- und Rundwegen: Holzbänke, Solarlampen, Steinmännchen, Dornbüsche, Termitenhügel ---- */
  (function(){const nahe=(x,z)=>EXTRAZONEN.some(e=>Math.hypot(x-e.x,z-e.z)<e.r+3)||Math.hypot(x-BHF.x,z-184)<20;let n=0;
    NETZ.slice(0,1+RINGE.length).forEach((q,w)=>{for(let i=8;i<q.s.length-8;i+=(w?17:12)){const a=q.s[i-2],b=q.s[i+2],p=q.s[i],tx=b[0]-a[0],tz=b[1]-a[1],l=Math.hypot(tx,tz)||1,sd=n%2?1:-1,x=p[0]-tz/l*sd*(q.w/2+1.6),z=p[1]+tx/l*sd*(q.w/2+1.6);n++;
      if(z<TORZ+5||nahe(x,z)||wegAbstand(x,z)<1||imSee(x,z,2)||!sgFrei2(x,z)||colliders.some(c=>Math.hypot(c.x-x,c.z-z)<c.r+1))continue;const rot=Math.atan2(-tz,tx),f=n%6;
      if(f===0){const r=rot+(sd>0?Math.PI:0),g=grp(x,0,z);g.rotation.y=r;box(3,.14,.7,SVF.holz,0,.6,0,g,true);[-1.1,1.1].forEach(q2=>box(.26,.6,.6,SVF.holzD,q2,.3,0,g));sperrKasten(x,z,3.1,.8,r)}else if(f===1)svSolarLampe(x,z);else if(f===2){for(let j=0;j<4;j++)inst('sphT',x,.25+j*.42,z,.5-j*.08,.24,.42-j*.06,[0xa8947c,0xb4a088][j%2],j);kreis(x,z,.5)}else if(f===3)svTermiten(x,z,.6);else{svBusch(x,z,.8);svGras(x+.9,z+.4,1.3)}}})})();
  /* ---- Gruppen zwischen den Orten ---- */
  fuellen();
  /* ---- einzelne Bäume in den Lücken ---- */
  let n=0,t=0;while(n<260&&t++<20000){const x=GRENZE.x0+8+nr()*(GRENZE.x1-GRENZE.x0-16),z=TORZ+6+nr()*(GRENZE.z1-TORZ-16);if(!sgFrei(x,z)||wegAbstand(x,z)<3.5||imSee(x,z,4)||!thFrei(x,z,9))continue;gebBaum(x,z,gebAn(x,z),.85+nr()*.4);n++}
  /* ---- Außenrand: Akazien und Büsche, dahinter flache Hügel mit Akazien ---- */
  for(let x=-206;x<=206;x+=7+nr()*5)svAkazie(x,GRENZE.z0+3+nr()*5,1.1+nr()*.3,false);
  for(let z=-300;z<=194;z+=6+nr()*4)[-1,1].forEach(s=>{const x=s*(208-nr()*5);if(imSee(x,z,3)||!sgFrei2(x,z)||wegAbstand(x,z)<=3)return;if(nr()<.25)svBusch(x,z,1.3);else gebBaum(x,z,gebAn(x,z),1.1+nr()*.4)});
  for(let x=-206;x<=206;x+=6+nr()*4){if(Math.abs(x-BHF.x)<32||imSee(x,197,3)||wegAbstand(x,197)<4)continue;svAkazie(x,196+nr()*3,1+nr()*.3,false)}
  const huegelS=h=>{inst('sphT',h[0],-2,h[1],h[2]*.6,h[3],h[4]*.6,[0xb8a45a,0xa89a52,0xc0aa60][Math.abs(Math.round(h[0]))%3]);for(let i=0;i<12;i++){const a=nr()*6.283,q=Math.sqrt(nr())*.8,x=h[0]+Math.cos(a)*q*h[2]*.55,z=h[1]+Math.sin(a)*q*h[4]*.55,y=h[3]*Math.sqrt(Math.max(0,1-q*q))-3;svAkazie(x,z,1.4+nr()*.5,false);IR.akz[IR.akz.length-1][1]=y;for(let j=1;j<=4;j++)IR.sph[IR.sph.length-j][1]+=y}};
  const HG=[[-262,168,62,15,52],[-266,104,52,18,46],[-266,52,46,12,36],[-268,-34,56,19,50],[-262,-104,50,14,44],[-266,-172,58,17,50],[-262,-240,50,13,44],[262,170,60,15,52],[266,104,50,18,46],[264,4,46,13,40],[268,-50,56,19,50],[262,-112,50,14,44],[266,-176,58,17,50],[262,-242,50,13,44],[-60,250,66,13,36],[20,256,70,16,38],[96,250,62,12,36],[-134,252,64,15,38],[166,252,64,15,38]];HG.forEach(h=>huegelS(h));
  /* Tafelberge im Osten und Westen, Schneeberg im Norden (Kulisse) */
  [[-300,-60,40,22],[-310,90,36,18],[300,-120,44,24],[306,60,34,18]].forEach(m=>{const g=grp(m[0],0,m[1]);cyl(m[2],m[3],0xb08a64,0,m[3]/2,0,g);cyl(m[2]*1.25,m[3]*.4,0xa88460,0,m[3]*.2,0,g);cyl(m[2]*.98,.6,0x9a8a52,0,m[3]+.3,0,g);g.traverse(o=>{o.castShadow=false})});
  {const g=grp(0,0,-490);cone(130,95,0x8a7a6a,0,47,0,g);cone(70,34,0xf4f6f8,0,78.2,0,g);cone(74,6,0xdde4ea,0,62.5,0,g);[[-140,30,90,52],[150,20,96,58],[-70,60,70,48],[90,40,66,44]].forEach(q=>{cone(q[2],q[3],0x7a7268,q[0],q[3]/2,q[1],g);cone(q[2]*.3,q[3]*.22,0xeef2f4,q[0],q[3]*.89,q[1],g)});for(let i=0;i<5;i++){const c=sph(1,0xffffff,-60+i*30,70+(i%2)*8,40,g,22,5,10)}g.traverse(o=>{o.castShadow=false})}
  /* Kulisse im Norden (hinter dem Tor) */
  t=0;n=0;while(n<70&&t++<6000){const x=-190+nr()*380,z=GRENZE.z0+8+nr()*(TORZ-GRENZE.z0-12);if(!sgFrei(x,z)||imSee(x,z,4)||!thFrei(x,z,8)||Math.abs(x)<24&&Math.abs(z-FEST.z)<26)continue;svAkazie(x,z,.9+nr()*.4,Math.abs(x)<70);thSet(x,z);n++}
  /* ---- Unterwuchs (locker, nur abseits der Wege) ---- */
  const zuf=(fn,anz)=>{let k=0,tt=0;while(k<anz&&tt++<anz*14){const x=GRENZE.x0+6+nr()*(GRENZE.x1-GRENZE.x0-12),z=TORZ+5+nr()*(GRENZE.z1-TORZ-14);if(!sgFrei(x,z)||wegAbstand(x,z)<1.5||imSee(x,z,1.5))continue;fn(x,z);k++}};
  zuf((x,z)=>svGras(x,z,1+nr()*1),1400);zuf((x,z)=>blumeI(x,z,[1,2,3][Math.floor(nr()*3)]),260);zuf((x,z)=>svBusch(x,z,.7+nr()*.4),150);zuf((x,z)=>{inst('sphT',x,.2,z,.6+nr()*.5,.4,.5,0xa8947c)},90)}
/* ==================== Etappe 5: Bewegung, Menschen, Tiere, Finale ==================== */
function wandelt(B,v,ph,i,o){const w=grp(0,0,0);const m=svMensch(0,0,Math.PI/2,i,Object.assign({},o),w);
  vmVerschm(m.bl);m.bl.userData.frei=1;vmVerschm(m.br);m.br.userData.frei=1;vmVerschm(m.g);
  w.userData.anim=t=>{const q=Math.sin(t*6+ph)*.7;m.bl.rotation.x=q;m.br.rotation.x=-q};fahren(w,B,v,ph*B.L/6.3);return w}
/* Tier zieht auf einer Runde B (Tier schaut nach +x, Beine laufen) */
let svEk=0;
function zieht(fn,B,v,ph,sk){return streif(fn,B,v,ph,sk)}
function etappe5(){
  /* ---- Wolken ---- */
  for(let i=0;i<9;i++){const g=grp(0,50+nr()*10,0);for(let k=0;k<2;k++)sph(1,0xffffff,(k-.5)*4+nr()*2,nr()*1.5,(nr()-.5)*4,g,5+nr()*2,2+nr(),3+nr()*2);const x0=nr()*640,z=-260+nr()*440,v=1.2+nr()*1.4;bewegt(g,t=>{g.position.x=((x0+t*v)%640+640)%640-320;g.position.z=z})}
  /* ---- Vögel am Himmel, kreisende Geier ---- */
  [[-100,80,30,12,0,.3,0],[90,-60,34,13,2,.28,1],[-60,-120,28,11,4,.33,2],[110,60,26,14,1,.35,3],[0,0,40,15,3,.25,4],[150,-120,30,16,2,.3,2]].forEach(f=>flieger(f[0],f[1],f[2],f[3],f[4],f[5],SV[f[6]][0],SV[f[6]][1]));
  [[-150,-120,16,24,0,.12],[-140,-100,20,28,2,-.1],[60,-40,22,30,1,.09],[-60,90,18,26,3,-.11]].forEach(f=>svGeierFlug(f[0],f[1],f[2],f[3],f[4],f[5]));
  /* ---- Menschen auf den Wegen: Gäste, Rangerinnen und Ranger, Leute aus dem Dorf ---- */
  const NS=NETZ.slice(0,1+RINGE.length).map(q=>q.s.filter(p=>p[1]>TORZ+4&&p[1]<GRENZE.z1-8));
  const hw=z0=>NS[0].filter(q=>q[1]<=z0[0]&&q[1]>=z0[1]);
  let k=0;NS.forEach((r,i)=>{if(r.length<8)return;const B=pendel(r,i?1.1:1.3);const anz=i===0?8:(r.length>70?3:2);for(let j=0;j<anz;j++){const q=k*3+j,geb=gebAn(r[0][0],r[0][1]);wandelt(B,1.5+((k+j)%3)*.35,j*6.283/anz+i*.7,q,geb==='DF'?{rock:q%2?true:undefined,s:(k+j)%3?1:1.3}:{gast:q%3!==1,ranger:q%5===0,s:(k+j)%3?1:1.3,ruck:(k+j)%3?SVB[q%8]:null});k++}});
  /* Erdmännchen Emil hüpft auf dem Hauptweg nahe dem Eingang */
  (function(){const E=pendel(hw([160,104]),2.2),w=grp(0,0,0),q=emilM(w);q.scale.setScalar(.95);w.userData.anim=t=>{if(q.userData.anim)q.userData.anim(t);q.position.y=Math.abs(Math.sin(t*4.2))*.3};fahren(w,E,1.4,E.L*.35)})();
  /* Safari-Jeeps fahren langsam auf dem Hauptweg */
  [[0,.1],[0,.6]].forEach((q,i)=>{const r=NS[q[0]];if(!r||r.length<30)return;const B=pendel(r,.4),g=svJeep(scene,{leute:3,i:i*4,farbe:[0x8a8a5a,0x6a7a4a][i]});g.scale.setScalar(.7);g.userData.faehrt=1;fahren(g,B,2.4,B.L*q[1])});
  /* ---- Herden ziehen über offenes Land (eigene Runden abseits der Wege) ---- */
  const runde=(cx,cz,rx,rz)=>{const P=Array.from({length:28},(_,j)=>{const a=j/28*6.283;return[cx+Math.cos(a)*rx,cz+Math.sin(a)*rz]});return P.every(p=>wegAbstand(p[0],p[1])>2.5&&!imSee(p[0],p[1],3)&&p[1]>TORZ+8&&EXTRAZONEN.every(e=>Math.hypot(p[0]-e.x,p[1]-e.z)>e.r+3)&&!colliders.some(c=>Math.hypot(c.x-p[0],c.z-p[1])<c.r+1.5))?bahn(P):null};
  const ARTEN=[[p=>svZebra(p,{lauf:1}),3,1,1.6],[p=>svGnu(p,{lauf:1}),4,1,1.5],[p=>svAntilope(p,{art:'impala',lauf:1}),5,1,1.9],[p=>svAntilope(p,{art:'gazelle',lauf:1}),5,1,2],[p=>svGiraffe(p,{lauf:1}),2,.9,1.1],[p=>svStrauss(p,{lauf:1,henne:true}),3,1,1.8],[p=>svWarzenschwein(p,{lauf:1}),3,1,1.6],[p=>svBueffel(p,{lauf:1}),3,1,1.1],[p=>svElefant(p,{lauf:1,kalb:(svEk++%3)===2}),3,1,.8]];
  let h=0,tt=0;while(h<26&&tt++<4000){const cx=GRENZE.x0+20+nr()*(GRENZE.x1-GRENZE.x0-40),cz=TORZ+20+nr()*(GRENZE.z1-TORZ-50),rx=5+nr()*4,rz=4+nr()*3,B=runde(cx,cz,rx,rz);if(!B)continue;const A=ARTEN[h%ARTEN.length];for(let j=0;j<A[1];j++)zieht(A[0],B,A[3]*(j%2?1:.95),j*B.L/A[1]/2.6,A[2]*(j===A[1]-1&&A[1]>2?.7:1));for(let a=0;a<28;a+=4){const p=B.at(a/28*B.L);sgMark(p[0],p[1],2)}h++}
  window.__herden=h;
  /* ---- Heißluftballons ---- */
  [[-120,60,40,34,0,0],[110,30,50,38,2,1],[20,-120,60,36,4,2],[-40,140,40,40,1,3]].forEach(b=>{const g=svBallon(scene,SVB[b[5]*2],SVB[b[5]*2+1],2);vmVerschm(g);bewegt(g,t=>{g.position.set(b[0]+Math.cos(t*.03+b[4])*b[2],b[3]+Math.sin(t*.4+b[4]),b[1]+Math.sin(t*.03+b[4])*b[2]);g.rotation.y=t*.05})});
  /* ---- Schmetterlinge, Bienen ---- */
  [[-16,126,0xf6d030],[18,128,0xf08a2a],[-120,10,0xffffff],[120,80,0xf6d030],[140,-40,0xf08a2a],[84,-150,0xffffff],[-80,-70,0xf6d030],[-140,-104,0xf08a2a],[-20,-90,0xffffff],[44,8,0xf6d030],[170,140,0xf47ab0],[-156,112,0xffffff]].forEach((f,i)=>falter(f[0],f[1],5,1.5+(i%3)*.4,i*1.7,f[2]));
  [[-20,166],[20,132],[-50,-40],[40,-70],[100,40],[-60,-130]].forEach((p,i)=>biene(p[0],p[1],2.5,3.1,i,i%2===1));
  /* ---- Glühwürmchen am Abend (erscheinen beim Finale) ---- */
  (function(){const N=220,pos=new Float32Array(N*3),bas=[];for(let i=0;i<N;i++){const x=(nr()-.5)*120,z=FEST.z-28+nr()*80,y=.6+nr()*6;bas.push([x,y,z,nr()*6,.3+nr()*.5]);pos.set([x,y,z],i*3)}
    const c=document.createElement('canvas');c.width=c.height=32;const cx=c.getContext('2d'),gr=cx.createRadialGradient(16,16,0,16,16,16);gr.addColorStop(0,'rgba(255,255,220,1)');gr.addColorStop(.4,'rgba(255,230,170,.7)');gr.addColorStop(1,'rgba(255,230,170,0)');cx.fillStyle=gr;cx.fillRect(0,0,32,32);
    const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));const pm=new THREE.PointsMaterial({color:0xfff0c0,size:1.6,map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:0}),pt=new THREE.Points(geo,pm);pt.frustumCulled=false;pt.visible=false;scene.add(pt);
    lebendig.push({o:{userData:{anim:t=>{const a=(typeof abend==='number')?abend:0;pt.visible=a>.05;if(!pt.visible)return;pm.opacity=Math.min(1,a)*(.75+Math.sin(t*3)*.25);for(let i=0;i<N;i++){const b=bas[i];pos[i*3]=b[0]+Math.sin(t*b[4]+b[3])*2.5;pos[i*3+1]=b[1]+Math.sin(t*b[4]*1.7+b[3])*.8;pos[i*3+2]=b[2]+Math.cos(t*b[4]+b[3])*2.5}geo.attributes.position.needsUpdate=true}}},ph:0})})();
}
/* Parade beim Finale: Emil, die Tiere der Savanne und Kinder mit Trommeln und Fahnen */
function paradeBauen(){const E=p=>{const g=emilM(p);g.scale.setScalar(1.4);return g},T=(fn,o)=>p=>fn(p,Object.assign({lauf:1},o)),K=(i,n)=>p=>{const w=grp(0,0,0,p),m=svMensch(0,0,Math.PI/2,i,{s:i%3?1.3:1},w);if(n%2){const t=grp(0,-.7,.4,m.al);cyl(.3,.6,0x8a5a2a,0,0,0,t);cyl(.31,.05,0xf2e6c8,0,.3,0,t);m.al.rotation.x=-1.2}else{const f=grp(0,-.85,.1,m.ar);cyl(.04,2.2,0xe8d8b0,0,.9,0,f);box(.04,.7,1,SVB[i%8],0,1.7,.5,f);m.ar.rotation.x=-.9;f.rotation.x=.9}return w};
  const liste=[[E,1],[K(1,0),1],[T(svElefant,{kalb:true}),.6],[K(2,1),1],[T(svZebra),1],[T(svGiraffe),.5],[K(3,0),1],[T(svGnu),1],[T(svStrauss),1],[K(4,1),1],[T(svAntilope,{art:'impala'}),1.2],[T(svNashorn),.6],[K(5,0),1],[T(svWarzenschwein),1.2],[T(svLoewe,{maenn:true}),.8],[K(6,1),1]];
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
FARBEN={boden:0xc4b25e,pfad:0xc89a64,platz:0xd2b48a,gehege:0xb8a85a};
if(scene.fog){scene.fog.near=70;scene.fog.far=235}
etappe1();
/* Gebiete: ein Fehler in einem Gebiet hält die anderen nicht auf (Meldung in der Konsole) */
['etappeAN','etappeWL','etappeGL','etappeRF','etappeKW','etappeFL','etappeDF','etappeFO','etappe4','etappe5'].forEach(n=>{if(typeof window[n]==='function'){try{window[n]()}catch(e){console.error('Fehler in '+n+':',e)}}});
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

