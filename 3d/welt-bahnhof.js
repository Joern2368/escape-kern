document.body.insertAdjacentHTML('beforeend',"<svg width=\"0\" height=\"0\" style=\"position:absolute\" aria-hidden=\"true\">\n<defs>\n<symbol id=\"sym-fahrkarte\" viewBox=\"-20 -20 40 40\"><path fill-rule=\"evenodd\" d=\"M-17 -10H17V-4Q13 0 17 4V10H-17V4Q-13 0 -17 -4ZM-10 -4H4V-1H-10ZM-10 2H0V5H-10Z\" fill=\"currentColor\"/><path d=\"M9 -8V8\" stroke=\"currentColor\" stroke-width=\"2\" stroke-dasharray=\"3 3\" fill=\"none\"/></symbol>\n<symbol id=\"sym-uhr\" viewBox=\"-20 -20 40 40\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"0\" cy=\"0\" r=\"16\"/><path d=\"M0 -10V0L8 5\"/><path d=\"M0 -16V-13M16 0H13M0 16V13M-16 0H-13\"/></g></symbol>\n<symbol id=\"sym-zug\" viewBox=\"-20 -20 40 40\"><path d=\"M-12 -16H12Q16 -16 16 -12V8Q16 12 12 12H-12Q-16 12 -16 8V-12Q-16 -16 -12 -16Z M-11 -10H11V0H-11Z\" fill=\"currentColor\" fill-rule=\"evenodd\"/><circle cx=\"-8\" cy=\"5\" r=\"2.4\" fill=\"currentColor\"/><circle cx=\"8\" cy=\"5\" r=\"2.4\" fill=\"currentColor\"/><path d=\"M-12 16L-8 12M12 16L8 12M-16 18H16\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" fill=\"none\"/></symbol>\n<symbol id=\"sym-signal\" viewBox=\"-20 -20 40 40\"><path d=\"M-9 -19H9V3H-9Z\" fill=\"currentColor\"/><path d=\"M0 3V19M-8 19H8\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\" fill=\"none\"/><circle cx=\"0\" cy=\"-12\" r=\"3.4\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"0\" cy=\"-3\" r=\"3.4\" fill=\"#fff\" opacity=\".55\"/></symbol>\n<symbol id=\"sym-koffer\" viewBox=\"-20 -20 40 40\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M-16 -8H16V14H-16Z\"/><path d=\"M-7 -8V-14H7V-8\"/><path d=\"M-6 -8V14M6 -8V14\"/></g></symbol>\n</defs>\n</svg>");
const SZENARIEN={};
(function(){
const st=(s,k)=>s?` stroke="${s}" stroke-width="${k}"`:'';
const R=(x,y,w,h,f,s,k)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"${st(s,k)}/>`;
const C=(x,y,r,f,s,k)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"${st(s,k)}/>`;
const E=(x,y,a,b,f,s,k)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}"${st(s,k)}/>`;
const P=(d,f,s,k)=>`<path d="${d}" fill="${f}"${st(s,k)}/>`;
const L=(d,s,k)=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${k}" stroke-linecap="round"/>`;
const U=(id,x,y,w,c)=>`<use href="#sym-${id}" x="${x}" y="${y}" width="${w}" height="${w}" color="${c}"/>`;
const sch=rx=>E(0,4,rx,8,'rgba(0,0,0,.3)');
const zf=(r,c)=>[0,1,2,3,4,5,6,7,8,9,10,11].map(k=>{const a=k*Math.PI/6,s=Math.sin(a),o=-Math.cos(a);return L(`M${(s*r*.85).toFixed(1)} ${(o*r*.85).toFixed(1)}L${(s*r).toFixed(1)} ${(o*r).toFixed(1)}`,c,k%3?2:4);}).join('');
const hd=(a,l,w,c)=>L(`M0 0L${(Math.sin(a)*l).toFixed(1)} ${(-Math.cos(a)*l).toFixed(1)}`,c,w);
const defs=(b1,b2,l)=>`<defs>
 <linearGradient id="boden" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${b1}"/><stop offset="1" stop-color="${b2}"/></linearGradient>
 <radialGradient id="licht"><stop offset="0" stop-color="${l}" stop-opacity=".5"/><stop offset="1" stop-color="${l}" stop-opacity="0"/></radialGradient>
 <radialGradient id="vig" cx=".5" cy=".45" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".6"/></radialGradient>
 <linearGradient id="himmel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7ab8ec"/><stop offset="1" stop-color="#fbeed0"/></linearGradient>
</defs>`;
function boden(m){let d='';const g='<polygon points="0,470 1600,470 1600,780 0,780" fill="url(#boden)"/>';
if(m==1){for(const y of[490,515,545,580,620,665,715,770])d+=`M0 ${y}H1600`;for(let x=0;x<1600;x+=160)d+=`M${x} 470V780`;return g+L(d,'rgba(0,0,0,.25)',3);}
if(m==2){for(const y of[510,560,620,690,770])d+=`M0 ${y}H1600`;return g+R(0,478,1600,10,'#f2c14e')+L(d,'rgba(0,0,0,.14)',3);}
for(let x=-1600;x<=3200;x+=140)d+=`M${800+(x-800)*.35} 470L${x} 780`;for(const y of[490,520,560,610,670,740])d+=`M0 ${y}H1600`;return g+L(d,'rgba(0,0,0,.2)',2);}
const uhrG=()=>`${R(-4,-230,8,170,'#555')}${C(0,0,64,'#fff','#2a2a30',8)}${zf(54,'#222')}${hd(5.3,32,5,'#222')}${hd(.84,46,3,'#222')}${C(0,0,4,'#c0392b')}`;
const automat=()=>`${sch(46)}${R(-40,-150,80,150,'#2e6cb0','#173a66',4)}${R(-30,-136,60,40,'#bfe8f0','#173a66',3)}${R(-22,-128,44,6,'#2e6cb0')}${R(-22,-116,30,5,'#2e6cb0')}${[0,1,2].map(i=>[0,1].map(j=>R(-28+i*20,-84+j*16,14,10,'#e8e8ee','#173a66',1.5)).join('')).join('')}${R(-26,-28,52,18,'#173a66')}${R(-12,-26,24,10,'#f6e8c0')}`;
const koffer=()=>`${sch(80)}${R(-70,-60,90,60,'#8a5a30','#4a2a10',3)}${R(-52,-60,6,60,'#4a2a10')}${R(-4,-60,6,60,'#4a2a10')}${R(-30,-68,36,8,'#555')}${R(-60,-116,70,56,'#c0392b','#6a1a10',3)}${R(-16,-124,26,8,'#555')}${R(30,-84,44,84,'#2f7a8a','#17434c',3)}${R(40,-96,24,12,'#555')}${C(52,-40,5,'#f2c14e')}`;
const kiosk=()=>`${sch(80)}${R(-72,-130,144,130,'#c8a060','#6a4a20',4)}${R(-62,-80,124,80,'#8a6a3a')}${[-62,-36,-10,16,42].map((x,k)=>R(x,-122,26,34,['#fff','#f4b8b8','#bfe0f0','#fff','#f2e08a'][k],'#666',1.5)).join('')}${P('M-84 -130L-72 -168H72L84 -130Z','#fff','#6a4a20',3)}${[-72,-16,40].map(x=>P(`M${x} -168h28l4 38h-32Z`,'#c0392b')).join('')}${R(-62,-88,124,8,'#6a4a20')}${R(-16,-56,32,6,'#d8b070')}`;
const gleisplan=()=>`${sch(60)}${L('M-40 0L-30 -110M40 0L30 -110','#6a4a2a',6)}${R(-66,-150,132,92,'#fff','#2a3a5a',4)}${L('M-56 -90H56M-56 -125H20Q40 -125 56 -105','#2a3a5a',3)}${L('M-56 -74H56','#c0392b',3)}${[-30,0,30].map(x=>R(x-6,-104,12,20,'#2e6cb0')).join('')}`;
const fahrplan=()=>`${L('M-90 -60V-250M90 -60V-250','#555',4)}${R(-100,-60,200,120,'#1c2a3a','#555',4)}${R(-92,-52,184,16,'#f2c14e')}${[0,1,2,3].map(k=>R(-88,-26+k*20,36,8,'#fff')+R(-40,-26+k*20,70,8,'#9ec8f0')+R(46,-26+k*20,40,8,k%2?'#8fe08f':'#f2c14e')).join('')}`;
const wartebank=()=>`${sch(66)}${R(-62,-96,124,28,'#a0703e','#5a3a1c',3)}${R(-62,-56,124,8,'#a0703e','#5a3a1c',2)}${R(-62,-44,124,8,'#a0703e','#5a3a1c',2)}${R(-56,-36,8,36,'#555')}${R(48,-36,8,36,'#555')}${L('M-56 -68V-48M56 -68V-48','#555',5)}${P('M-30 -56L-20 -80L-4 -56Z','#e67e22')}`;
const saeule=()=>`${sch(30)}${R(-20,-180,40,180,'#d8dce4','#6a7280',3)}${C(0,-140,22,'#2e6cb0','#fff',3)}${R(-3,-152,6,6,'#fff')}${R(-3,-142,6,16,'#fff')}${R(-14,-100,28,40,'#fff','#6a7280',2)}${L('M-8 -90H8M-8 -80H8M-8 -70H4','#999',2)}`;
const uhrB=()=>`${R(-4,-240,8,190,'#555')}${R(-34,-58,68,8,'#555')}${C(0,0,50,'#fffdf2','#2a5a3a',9)}${zf(42,'#2a2a30')}${hd(4.45,26,5,'#222')}${hd(3.14,38,3,'#222')}${C(0,0,4,'#222')}`;
const lichtsig=()=>`${sch(30)}${R(-6,-180,12,180,'#444')}${R(-24,-190,48,70,'#222','#000',2)}${P('M-28 -190H28L22 -200H-22Z','#555')}${C(0,-170,12,'#e74c3c')}${C(0,-146,12,'#555')}${R(-16,-100,32,20,'#f2f2f2','#c0392b',2)}`;
const weiche=()=>`${sch(60)}${R(-60,-6,120,6,'#8a8f98')}${R(-26,-30,52,26,'#3a5a8a','#1a2a4a',3)}${L('M0 -30L-20 -98','#c0392b',9)}${C(-22,-104,10,'#c0392b','#6a1a10',2)}${R(-8,-24,16,8,'#f2c14e')}${L('M-60 -14H-30','#8a8f98',4)}`;
const wagenstand=()=>`${sch(20)}${R(-5,-160,10,160,'#555')}${R(-80,-170,160,64,'#2e6cb0','#173a66',4)}${[0,1,2,3].map(k=>R(-72+k*36,-160,32,30,'#fff')+R(-66+k*36,-152,20,10,k%2?'#c0392b':'#2e6cb0')).join('')}${P('M-60 -118H60L72 -126V-110L60 -118','#fff')}`;
const radstaender=()=>`${sch(76)}${R(-70,-4,140,6,'#555')}${[-56,-20,16,52].map(x=>L(`M${x} 0V-34Q${x} -48 ${x+12} -34V0`,'#666',5)).join('')}${C(-34,-30,22,'none','#222',4)}${C(34,-30,22,'none','#222',4)}${L('M-34 -30L-8 -30L-20 -60H-38M-8 -30L18 -60H32M18 -60L34 -30','#e67e22',4)}${R(-46,-66,20,6,'#222')}`;
const streckenkarte=()=>`${R(-76,40,12,180,'#555')}${R(64,40,12,180,'#555')}${R(-90,-60,180,120,'#f6f0dc','#555',4)}${L('M-80 -30Q-40 -10 -20 -40T40 -20T80 -40','#5dade2',6)}${L('M-70 30Q-30 -30 0 10T70 -30','#c0392b',4)}${[[-70,30],[0,10],[70,-30]].map(([x,y])=>C(x,y,8,'#fff','#2a3a5a',3)).join('')}`;
const laterne=()=>`${sch(24)}${R(-4,-190,8,190,'#2a3a2a')}${P('M-16 -190H16L10 -164H-10Z','#2a3a2a')}${R(-12,-226,24,36,'#fff6c8','#2a3a2a',3)}${P('M-20 -226L0 -246L20 -226Z','#2a3a2a')}${C(0,-208,40,'url(#licht)')}`;
const plakat=()=>`${sch(70)}${L('M-60 0V-70M60 0V-70','#555',8)}${R(-76,-170,152,100,'#fff','#555',5)}${R(-68,-162,136,84,'#bfe4f8')}${P('M-68 -78L-30 -130L0 -100L30 -140L68 -78Z','#6a8a6a')}${C(40,-140,12,'#f2c14e')}${P('M-68 -78L68 -78L68 -86H-68Z','#4a7a4a')}`;
const speisekarte=()=>`${R(-60,-80,120,160,'#5a3410','#a07a40',5)}${R(-50,-70,100,140,'#f6e8c0')}${R(-40,-62,80,10,'#c0392b')}${[0,1,2,3,4].map(k=>L(`M-38 ${-36+k*20}H${k%2?10:30}`,'#6a4a2a',3)+C(38,-36+k*20,3,'#6a4a2a')).join('')}`;
const kaffee=()=>`${sch(70)}${R(-70,-60,140,60,'#6a4a2a','#3a2410',3)}${R(-30,-130,60,70,'#c8ccd4','#555',3)}${R(-8,-72,16,10,'#555')}${R(-12,-58,24,16,'#fff','#888',2)}${C(18,-110,5,'#e74c3c')}${R(-22,-122,30,14,'#333')}${L('M-4 -56Q-12 -70 -2 -78','rgba(255,255,255,.8)',3)}`;
const tablett=()=>`${sch(56)}${R(-5,-60,10,60,'#555')}${E(0,0,30,6,'#555')}${E(0,-62,56,10,'#8a5a30','#4a2a10',3)}${E(0,-70,46,7,'#c8ccd4','#6a7078',2)}${R(-28,-90,22,20,'#fff','#888',2)}${P('M8 -74Q20 -96 36 -76Z','#e8b050','#a07020',2)}${E(-17,-90,11,3,'#6a3a1a')}`;
const obstkorb=()=>`${sch(52)}${P('M-50 -50Q-44 0 0 0Q44 0 50 -50Z','#c8903a','#7a5420',3)}${L('M-44 -36H44M-38 -20H38','#7a5420',2)}${[[-26,-58,'#e74c3c'],[0,-64,'#f2c14e'],[26,-58,'#e74c3c'],[-12,-80,'#8cc040'],[14,-80,'#e67e22']].map(([x,y,c])=>C(x,y,15,c,'rgba(0,0,0,.25)',1.5)).join('')}`;
const tischlampe=()=>`${sch(56)}${R(-5,-70,10,70,'#555')}${E(0,0,28,6,'#555')}${E(0,-72,60,10,'#8a5a30','#4a2a10',3)}${L('M0 -80V-120','#c8a040',5)}${P('M-24 -112L-14 -146H14L24 -112Z','#e74c3c','#8a2a1a',2)}${C(0,-104,48,'url(#licht)')}`;
const getraenke=()=>`${sch(64)}${R(-56,-90,112,70,'#c8ccd4','#6a7078',3)}${R(-56,-52,112,5,'#6a7078')}${[[-40,'#2e86c1'],[-20,'#e67e22'],[0,'#2ecc71'],[20,'#e74c3c']].map(([x,c])=>R(x-6,-118,12,28,c,'#333',1.5)+R(x-3,-126,6,8,'#555')).join('')}${L('M56 -90L72 -120','#555',5)}${C(-38,-12,12,'#222')}${C(38,-12,12,'#222')}${R(30,-84,18,22,'#fff','#888',1.5)}`;
const rezepttafel=()=>`${R(-70,-70,140,140,'#2a4a3a','#8a6238',6)}${C(-30,-30,20,'#fff')}${P('M-50 -30H-10L-16 0H-44Z','#fff')}${L('M10 -44H56M10 -28H48M10 -12H56M-52 20H52M-52 40H30','#fff',3)}${C(-30,-48,3,'#fff')}`;
const zeitung=()=>`${sch(52)}${R(-46,-40,92,6,'#8a5a30','#4a2a10',2)}${R(-40,-34,6,34,'#555')}${R(34,-34,6,34,'#555')}${P('M-52 -42L-40 -90H40L52 -42Z','#f0eee4','#888',2)}${R(-34,-82,68,12,'#222')}${R(-34,-64,30,22,'#9ab0c0')}${L('M0 -62H32M0 -54H32M-34 -46H32','#888',2)}${R(30,-76,16,10,'#fff','#888',1.5)}`;
const paketregal=()=>`${L('M-70 80L-70 20M70 80L70 20','#6a4a2a',6)}${R(-84,-100,168,8,'#8a6238','#3a2410',2)}${R(-84,-30,168,8,'#8a6238','#3a2410',2)}${R(-84,40,168,8,'#8a6238','#3a2410',2)}${[[-70,-100,'#c8a060',50,40],[-14,-100,'#b08040',46,30],[40,-100,'#d8b878',36,46]].map(([x,y,c,w,h])=>R(x,y-h+8,w,h-8,c,'#6a4a22',2)+R(x+w/2-3,y-h+8,6,h-8,'#a0703e')).join('')}${[[-74,-30,'#b08040',44,34],[-22,-30,'#c8a060',56,26],[44,-30,'#d8b878',32,40]].map(([x,y,c,w,h])=>R(x,y-h+8,w,h-8,c,'#6a4a22',2)+L(`M${x} ${y-h+8}L${x+w} ${y}`,'#6a4a22',2)).join('')}`;
const waage=()=>`${sch(52)}${R(-50,-16,100,16,'#555','#222',2)}${R(-8,-100,16,84,'#8a8f98','#4a5058',2)}${C(0,-116,30,'#fff','#222',4)}${zf(24,'#222')}${hd(1.2,20,3,'#c0392b')}${R(-44,-30,88,14,'#c8ccd4','#6a7078',2)}${R(-18,-42,36,12,'#c8a060','#6a4a22',2)}`;
const postsack=()=>`${sch(52)}${P('M-44 0Q-56 -50 -22 -86L-14 -96Q0 -88 14 -96L22 -86Q56 -50 44 0Z','#c8b078','#7a6030',3)}${L('M-16 -92Q0 -84 16 -92','#6a4a22',5)}${C(0,-50,18,'#f2c14e','#7a6030',2)}${L('M-6 -56V-44M6 -56V-44M-6 -50H6','#7a6030',3)}${L('M-26 -20Q-20 -30 -26 -40','#a89050',2)}`;
const fahrrad=()=>`${sch(72)}${C(-44,-36,34,'none','#222',5)}${C(44,-36,34,'none','#222',5)}${L('M-44 -36L-8 -36L-24 -84H-40M-8 -36L28 -84M28 -84L44 -36M-24 -84H28','#2e86c1',6)}${R(-50,-92,28,8,'#222')}${L('M28 -84L36 -96H52','#222',5)}${R(-10,-78,16,10,'#f2c14e','#6a5a10',1.5)}`;
const holzkiste=()=>`${sch(56)}${R(-50,-100,100,100,'#b88a50','#5a3a1c',4)}${L('M-50 -66H50M-50 -34H50','#8a5a2a',3)}${L('M-48 -98L48 -2M48 -98L-48 -2','#8a5a2a',5)}${R(-24,-88,48,26,'#f6e8c0','#6a4a22',2)}${L('M-16 -80H16M-16 -70H8','#c0392b',3)}`;
const ladeplan=()=>`${R(-80,-60,160,120,'#e8dcb8','#6a4a22',5)}${[0,1,2,3].map(i=>[0,1,2].map(j=>R(-72+i*37,-52+j*36,32,30,['#e74c3c','#2e86c1','#f2c14e','#2ecc71','#c8a060','#9b59b6'][(i+j*2)%6],'#6a4a22',1.5)).join('')).join('')}${L('M-80 -60L-86 -70M80 -60L86 -70','#6a4a22',3)}`;
const frachtbrief=()=>`${sch(50)}${R(-40,-70,80,70,'#8a6a3a','#4a3018',3)}${R(-34,-70,6,70,'#6a4a22')}${P('M-36 -70L36 -70L28 -98L-28 -98Z','#fff','#888',2)}${L('M-20 -90H20M-22 -82H22M-24 -74H12','#6a6a7a',2)}${R(-10,-106,20,10,'#8a8f98')}${C(24,-84,5,'#c0392b')}`;
const karren=()=>`${sch(50)}${L('M-24 -130L-4 -12H40','#2e6cb0',8)}${L('M-30 -90L-14 -90','#2e6cb0',6)}${R(-24,-84,50,14,'#8a8f98','#555',2)}${R(-10,-130,40,40,'#c8a060','#6a4a22',3)}${C(20,-14,16,'#222','#555',3)}${C(20,-14,5,'#8a8f98')}`;
const tacho=()=>`${R(-80,-80,160,160,'#3a4a5a','#1a222c',5)}${C(0,0,62,'#1a2430','#8a8f98',7)}${L('M-44 24A50 50 0 0 1 -30 -36','#2ecc71',6)}${L('M-14 -48A50 50 0 0 1 40 -22','#f2c14e',6)}${L('M40 -22A50 50 0 0 1 48 16','#e74c3c',6)}${zf(54,'#fff')}${hd(2.2,44,5,'#e74c3c')}${C(0,0,6,'#ddd')}${R(-24,34,48,12,'#0a0f14','#6a7280',1.5)}`;
const schreiber=()=>`${sch(56)}${R(-50,-90,100,90,'#6a7480','#2a3440',4)}${R(-34,-76,68,52,'#fff','#2a3440',2)}${L('M-30 -40L-20 -60L-10 -34L2 -64L14 -36L26 -58L30 -50','#2e86c1',3)}${C(-34,-12,6,'#f2c14e')}${C(-12,-12,6,'#e74c3c')}${C(10,-12,6,'#2ecc71')}${R(26,-16,16,8,'#222')}`;
const funk=()=>`${sch(50)}${R(-34,-30,68,30,'#3a4a5a','#1a222c',3)}${R(-40,-70,80,40,'#566678','#1a222c',3)}${R(-32,-62,36,16,'#9ae0a0','#1a222c',2)}${C(22,-54,8,'#222')}${C(22,-54,3,'#e74c3c')}${L('M30 -70L44 -120','#555',4)}${R(-30,-40,16,8,'#c0392b')}${L('M-34 -22Q-60 -20 -52 -4','#222',3)}${R(-62,-8,16,10,'#222')}`;
const hebel=()=>`${sch(60)}${R(-56,-40,112,40,'#555','#222',3)}${[[-34,'#c0392b',-100],[0,'#f2c14e',-110],[34,'#2e7d32',-96]].map(([x,c,y])=>L(`M${x} -40L${x+(x<0?-6:6)} ${y}`,'#8a8f98',7)+C(x+(x<0?-6:6),y,10,c,'#222',2)).join('')}${R(-44,-30,88,8,'#f2f2f2')}`;
const pult=()=>`${sch(56)}${R(-40,-70,10,70,'#555')}${R(30,-70,10,70,'#555')}${P('M-56 -88L56 -88L48 -66H-48Z','#8a6a3a','#4a3018',3)}${P('M-44 -90L44 -90L38 -108H-38Z','#fff','#888',2)}${L('M-26 -100H26M-28 -95H24','#6a6a7a',2)}${R(-10,-66,20,24,'#6a4a22')}`;
const wetterkarte=()=>`${R(-76,-75,152,150,'#bfe0f0','#5a6a7a',5)}${P('M-70 -10Q-30 -40 0 -10T70 -20V70H-70Z','#8cc06a')}${C(-36,-44,16,'#f2c14e')}${E(20,-46,30,13,'#fff')}${E(40,-54,20,10,'#fff')}${E(-10,24,28,11,'#9aa8b4')}${L('M-26 40V54M-14 40V54M-2 40V54','#2e86c1',3)}${R(46,10,10,44,'#e74c3c')}`;
const taschenuhr=()=>`${sch(44)}${E(0,-6,40,10,'#8a2a3a','#4a1020',3)}${C(0,-50,38,'#f2d37a','#8a6a1a',5)}${C(0,-50,30,'#fffdf2')}${R(-6,-96,12,10,'#f2d37a','#8a6a1a',2)}${L('M0 -96Q-24 -112 -14 -90','#c8a040',3)}<g transform="translate(0 -50)">${zf(26,'#222')}${hd(1.8,16,4,'#222')}${hd(3.6,24,3,'#222')}</g>`;
const pfeife=()=>`${sch(36)}${R(-8,-70,16,70,'#c8a040','#7a5a10',2)}${R(-22,-100,44,34,'#d8b050','#7a5a10',3)}${R(-26,-110,52,10,'#c8a040','#7a5a10',2)}${R(-18,-170,36,60,'#d8b050','#7a5a10',3)}${R(-22,-178,44,10,'#c8a040','#7a5a10',2)}${[[-10,-196,12],[10,-208,15],[-4,-228,11]].map(([x,y,r])=>C(x,y,r,'rgba(255,255,255,.85)')).join('')}`;
const sPl=(n,y)=>{let d='';const x0=500-(n-1)*11;for(let k=0;k<n;k++)d+=`<circle cx="${x0+k*22}" cy="${y}" r="8" fill="#2a1a08" stroke="#f2c14e" stroke-width="2"/>`;return`<rect x="${500-n*11-12}" y="${y-18}" width="${n*22+24}" height="36" rx="6" fill="#2a1a08" stroke="#f2c14e" stroke-width="2"/>${d}`;};
const TSTIL=`<style>.tuer .tb{transition:transform 1.8s ease-in-out,opacity 1.8s ease-in-out}.tuer.offen #sb{transform:rotate(-78deg)}.tuer.offen .pl{opacity:0}.tuer.offen #zl{transform:scaleX(.14)}.tuer.offen #zr{transform:scaleX(.14)}.tuer #ts{transform:scaleY(.05)}.tuer.offen #ts{transform:none}.tuer.offen #bs{transform:translateX(-180px)}.tuer.offen #rt{transform:translateX(190px)}.tuer.offen #rd{opacity:0}.tuer #gn{opacity:0}.tuer.offen #gn{opacity:1}.tuer.offen #sr{transform:rotate(-78deg)}</style>`;
function tuerSchranke(n){
let s='';for(let k=0;k<5;k++)s+=R(412+k*40,320,40,20,k%2?'#fff':'#e74c3c','#8a2a1a',2);
return`${R(410,190,180,280,'#cfeaff')}${C(540,250,90,'url(#licht)')}${C(540,250,22,'#fff6c8')}${R(410,300,180,70,'#2e6cb0','#173a66',3)}${[0,1,2,3].map(k=>R(424+k*42,312,30,26,'#bfe8f0')).join('')}${P('M410 380H590V470H410Z','#d8d0bc')}${R(410,376,180,8,'#f2c14e')}${P('M430 470L470 400H530L570 470Z','#c8bea4')}${R(604,310,22,160,'#58606e','#2a3440',3)}${R(490,430,20,40,'#6b4a24','#3a2410',3)}${R(420,372,160,56,'#2a5a8a','#173a66',4)}${sPl(n,400)}
   <g id="sb" class="tb" style="transform-origin:412px 330px">${s}</g>
   ${R(380,290,50,180,'#58606e','#2a3440',4)}${C(405,310,10,'#e74c3c','#2a3440',2)}${R(398,350,14,40,'#2a3440')}`;
}
function tuerZug(n){
const fl=(x,id,o,hx)=>`<g id="${id}" class="tb" style="transform-origin:${o}px 330px">${R(x,190,90,280,'#dfe3ea','#6a7280',4)}${R(x+14,214,62,90,'#9ad0f0','#6a7280',3)}${R(hx,390,8,36,'#555')}${R(x,430,90,40,'#c0392b')}</g>`;
return`${R(360,150,280,320,'#dfe3ea','#6a7280',5)}${R(360,430,280,40,'#c0392b')}${R(360,160,280,14,'#6a7280')}${R(410,190,180,280,'#ffe9b8')}${R(424,300,44,70,'#2e6cb0','#173a66',2)}${R(532,300,44,70,'#2e6cb0','#173a66',2)}${R(476,344,48,8,'#8a5a30')}${C(500,260,70,'url(#licht)')}${R(410,190,180,10,'#fff6c8')}
   ${fl(410,'zl',410,486)}${fl(500,'zr',590,506)}
   <g id="ts" class="tb" style="transform-origin:500px 470px">${R(420,462,160,14,'#8a8f98','#4a5058',3)}${R(430,456,140,8,'#6a7280')}</g>
   <g class="tb pl">${sPl(n,330)}</g>`;
}
function tuerBalg(n){
let b='';for(let k=0;k<6;k++){const d=k*13;b+=R(410+d,190+d*.9,180-2*d,280-d*.9,'none',k%2?'#2a2a32':'#6a6a78',5);}
return`<defs><clipPath id="bclip"><rect x="300" y="170" width="290" height="300"/></clipPath></defs>${R(300,150,330,320,'#c9885a','#5a3410',5)}${R(410,190,180,280,'#3a3a44')}${R(466,240,68,230,'#fff4cc')}${b}${C(500,330,120,'url(#licht)')}
   <g clip-path="url(#bclip)"><g id="bs" class="tb">${R(410,190,180,280,'#9aa4b0','#4a5058',4)}${R(430,214,140,110,'#9ad0f0','#4a5058',4)}${L('M470 214V324','#fff',3)}${R(410,430,180,40,'#7a8490')}${R(420,340,10,50,'#555')}</g></g>
   ${R(300,170,110,300,'#c9885a','#5a3410',4)}${L('M322 190V460M352 190V460M382 190V460','#a8683a',3)}${R(590,170,40,300,'#c9885a','#5a3410',4)}${R(300,160,330,16,'#8a5a30','#5a3410',3)}
   <g class="tb pl">${sPl(n,330)}</g>`;
}
function tuerRoll(n){
let p='';for(let x=430;x<590;x+=24)p+=`M${x} 190V470`;
return`<defs><clipPath id="rclip"><rect x="380" y="170" width="270" height="300"/></clipPath></defs>${P('M376 470V170H650V470Z','#6a4a2a','#2a1a10',5)}${R(410,190,180,280,'#141c28')}${R(430,214,140,70,'url(#himmel)','#555',4)}${[[438,'#e74c3c'],[470,'#f2c14e'],[502,'#2ecc71'],[534,'#3498db'],[566,'#e67e22']].map(([x,c],k)=>C(x,330,8,c)+C(x,360+k%2*12,6,c)).join('')}${C(500,330,130,'url(#licht)')}${R(410,440,180,30,'#2a3440')}
   <g clip-path="url(#rclip)"><g id="rt" class="tb">${R(410,190,180,280,'#8a5a30','#3a2410',4)}${L(p,'#6a4220',3)}${L('M410 190L590 470M410 470L590 190','#6a4220',8)}${sPl(n,330)}</g></g>
   ${R(590,170,60,300,'#6a4a2a','#2a1a10',4)}${R(376,170,274,14,'#555566','#2a2a32',2)}${C(440,188,7,'#333')}${C(560,188,7,'#333')}`;
}
function tuerSignal(n){
let t='';for(let k=0;k<5;k++)t+=`M${474-k*8} ${470-k*26}H${526+k*8}`;
return`<defs><clipPath id="gclip"><rect x="410" y="190" width="180" height="280"/></clipPath></defs>${R(374,170,252,300,'#3a4a5c','#1a222c',5)}
   <g clip-path="url(#gclip)">${R(410,190,180,280,'#4a5a9a')}${R(410,250,180,60,'#e8a070')}${P('M410 330Q470 290 520 320T590 310V470H410Z','#2a4a3a')}${P('M410 470L486 330H514L590 470Z','#5a5a64')}${L('M470 470L490 330M530 470L510 330','#c8ccd4',3)}${L(t,'#3a3a44',4)}${C(500,300,120,'url(#licht)')}${R(494,296,12,174,'#8a8f98','#3a3a44',2)}${R(470,196,60,100,'#222','#000',3)}${C(500,246,24,'#333')}
   <g id="gn" class="tb">${C(500,246,46,'rgba(80,255,120,.35)')}${C(500,246,24,'#2ecc71')}</g>
   <g id="rd" class="tb">${C(500,246,46,'rgba(255,60,40,.35)')}${C(500,246,24,'#e74c3c')}</g></g>
   <g class="tb pl">${R(416,356,168,64,'#f2f2f2','#c0392b',4)}${sPl(n,388)}</g>
   ${R(396,426,28,44,'#6a7280','#2a3440',3)}
   <g id="sr" class="tb" style="transform-origin:412px 438px">${[0,1,2,3,4].map(k=>R(412+k*35,432,35,12,k%2?'#fff':'#e74c3c','#8a2a1a',2)).join('')}</g>`;
}
function tuer(n,bereit,def){
const dx=((def&&def.tuerX)||500)-500,art=(def&&def.tuerArt)||'schranke';
const arten={schranke:[tuerSchranke,'Bahnsteigschranke mit Zahlenschloss'],zugtuer:[tuerZug,'Falttür am Zug mit Zahlenschloss'],balg:[tuerBalg,'Schiebetür am Wagenübergang mit Zahlenschloss'],rolltuer:[tuerRoll,'Rolltür mit Zahlenschloss'],signal:[tuerSignal,'Signal mit Zahlenschloss']};
const a=arten[art]||arten.schranke;
return`${TSTIL}<g transform="translate(${dx} 0)"><g class="tuer${bereit?' bereit':''}" role="button" tabindex="0" aria-label="${a[1]}">${a[0](n)}</g></g>`;
}
SZENARIEN.bahnhof={
name:"Der Bahnhof",
symbole:["fahrkarte","uhr","zug","signal","koffer"],
symbolNamen:["Fahrkarte","Uhr","Zug","Signal","Koffer"],
emblem:`<svg viewBox="0 0 120 90" width="120" height="90" aria-hidden="true"><circle cx="60" cy="45" r="40" fill="#bfe4f8" stroke="#2a4a7a" stroke-width="3"/><use href="#sym-zug" x="30" y="14" width="46" height="46" color="#c0392b"/><use href="#sym-uhr" x="68" y="40" width="30" height="30" color="#2a4a7a"/><use href="#sym-fahrkarte" x="22" y="48" width="28" height="28" color="#e67e22"/></svg>`,
texte:{
einleitung:"Ihr wartet am Bahnhof auf den Zug in den Ferienort. Kurz vor der Abfahrt sind alle Durchgänge verriegelt! Die Zugführerin hat ein Rätselspiel für euch versteckt: Jeder Durchgang hat ein Zahlenschloss. Untersucht die Gegenstände am Bahnhof und im Zug. Hinter jeder gelösten Aufgabe verbirgt sich eine Ziffer. Wenn ihr den Lokführerstand erreicht und das Signal auf Grün stellt, fährt der Zug los. Schafft ihr es?",
startKnopf:"Zum Bahnhof gehen",
hinweisGeber:"Die Zugbegleiterin flüstert:",
richtig:"Richtig gelöst!",
falsch:["Das stimmt leider noch nicht. Versucht es noch einmal!","Die Zugbegleiterin schüttelt den Kopf … Prüft eure Antwort!","Fast! Lest die Aufgabe noch einmal ganz genau."],
schlossTitel:"Das Zahlenschloss am Durchgang",
schlossSymbol:"Über jedem Rad ist ein Zeichen aufgedruckt. Stellt unter jedem Zeichen die Ziffer ein, die ihr dafür gefunden habt.",
schlossStelle:"Stellt jede gefundene Ziffer an der richtigen Stelle ein.",
schlossFalsch:"Das Schloss klickt – aber der Durchgang bleibt zu. Überprüft eure Ziffern!",
zeitUmTitel:"Der Zug fährt ab!",
zeitUm:"Eure Zeit ist abgelaufen. Aber gebt nicht auf – ihr dürft weiterspielen und den Lokführerstand trotzdem noch erreichen!",
geschafft:"Ihr habt es geschafft!",
abschluss:"Geschafft! Ihr habt alle Rätsel zum Thema <b>{titel}</b> gelöst und den Zug in den Ferienort gestartet. Die Zugführerin ist stolz auf euch!"
},
texteDu:{
einleitung:"Du wartest am Bahnhof auf den Zug in den Ferienort. Kurz vor der Abfahrt sind alle Durchgänge verriegelt! Die Zugführerin hat ein Rätselspiel für dich versteckt: Jeder Durchgang hat ein Zahlenschloss. Untersuche die Gegenstände am Bahnhof und im Zug. Hinter jeder gelösten Aufgabe verbirgt sich eine Ziffer. Wenn du den Lokführerstand erreichst und das Signal auf Grün stellst, fährt der Zug los. Schaffst du es?",
falsch:["Das stimmt leider noch nicht. Versuche es noch einmal!","Die Zugbegleiterin schüttelt den Kopf … Prüfe deine Antwort!","Fast! Lies die Aufgabe noch einmal ganz genau."],
schlossSymbol:"Über jedem Rad ist ein Zeichen aufgedruckt. Stelle unter jedem Zeichen die Ziffer ein, die du dafür gefunden hast.",
schlossStelle:"Stelle jede gefundene Ziffer an der richtigen Stelle ein.",
schlossFalsch:"Das Schloss klickt – aber der Durchgang bleibt zu. Überprüfe deine Ziffern!",
zeitUm:"Deine Zeit ist abgelaufen. Aber gib nicht auf – du darfst weiterspielen und den Lokführerstand trotzdem noch erreichen!",
geschafft:"Du hast es geschafft!",
abschluss:"Geschafft! Du hast alle Rätsel zum Thema <b>{titel}</b> gelöst und den Zug in den Ferienort gestartet. Die Zugführerin ist stolz auf dich!"
},
einfach:{
name:"Der Bahnhof",
symbolNamen:["Fahrkarte","Uhr","Zug","Signal","Koffer"],
texte:{
einleitung:"Ihr wartet am Bahnhof auf den Zug. Er fährt in den Ferienort. Aber alle Durchgänge sind zu! Die Zugführerin hat ein Rätsel-Spiel versteckt. An jedem Durchgang hängt ein Zahlenschloss. Löst die Aufgaben. Für jede richtige Aufgabe bekommt ihr eine Zahl. Geht bis zum Lokführerstand. Stellt das Signal auf Grün. Dann fährt der Zug los!",
falsch:["Das stimmt noch nicht. Versucht es noch einmal!","Leider falsch. Schaut noch einmal genau hin!","Fast! Lest die Aufgabe noch einmal."],
schlossTitel:"Das Zahlenschloss am Durchgang",
schlossSymbol:"Über jedem Rad ist ein Zeichen. Stellt unter jedem Zeichen die passende Zahl ein.",
schlossStelle:"Stellt jede Zahl an die richtige Stelle.",
schlossFalsch:"Der Durchgang bleibt zu. Prüft eure Zahlen noch einmal!",
zeitUmTitel:"Der Zug fährt ab!",
zeitUm:"Die Zeit ist vorbei. Aber ihr dürft weiterspielen!",
abschluss:"Super! Ihr habt alle Aufgaben zum Thema <b>{titel}</b> gelöst. Der Zug fährt in den Ferienort!"
},
texteDu:{
einleitung:"Du wartest am Bahnhof auf den Zug. Er fährt in den Ferienort. Aber alle Durchgänge sind zu! Die Zugführerin hat ein Rätsel-Spiel versteckt. An jedem Durchgang hängt ein Zahlenschloss. Löse die Aufgaben. Für jede richtige Aufgabe bekommst du eine Zahl. Geh bis zum Lokführerstand. Stelle das Signal auf Grün. Dann fährt der Zug los!",
falsch:["Das stimmt noch nicht. Versuche es noch einmal!","Leider falsch. Schau noch einmal genau hin!","Fast! Lies die Aufgabe noch einmal."],
schlossSymbol:"Über jedem Rad ist ein Zeichen. Stelle unter jedem Zeichen die passende Zahl ein.",
schlossStelle:"Stelle jede Zahl an die richtige Stelle.",
schlossFalsch:"Der Durchgang bleibt zu. Prüfe deine Zahlen noch einmal!",
zeitUm:"Die Zeit ist vorbei. Aber du darfst weiterspielen!",
geschafft:"Du hast es geschafft!",
abschluss:"Super! Du hast alle Aufgaben zum Thema <b>{titel}</b> gelöst. Der Zug fährt in den Ferienort!"
},
raeume:[
{titel:"Die Bahnhofshalle",intro:"Die Halle ist groß und hell. Der Zug wartet schon. Aber die Schranke ist zu. Findet die Zahlen für das Schloss!",introDu:"Die Halle ist groß und hell. Der Zug wartet schon. Aber die Schranke ist zu. Finde die Zahlen für das Schloss!",
objekte:[{name:"Große Uhr",fund:"An der Uhr klebt:"},{name:"Automat für Fahrkarten",fund:"Im Automaten liegt:"},{name:"Koffer",fund:"Im Koffer liegt:"},{name:"Kiosk mit Zeitungen",fund:"Im Kiosk liegt:"},{name:"Plan der Gleise",fund:"Am Plan klebt:"}],
infoObjekte:[{name:"Tafel mit Zügen",fund:"Hinter der Tafel klebt:"},{name:"Bank zum Warten",fund:"Auf der Bank liegt:"},{name:"Säule mit Auskunft",fund:"An der Säule klebt:"}]},
{titel:"Das Gleis",intro:"Die Morgensonne scheint. Der lange Zug steht bereit. Die Tür am Wagen ist noch zu.",
objekte:[{name:"Uhr am Gleis",fund:"An der Uhr klebt:"},{name:"Licht-Signal",fund:"Am Signal klebt:"},{name:"Hebel für die Weiche",fund:"Am Hebel klebt:"},{name:"Tafel mit Wagen",fund:"An der Tafel klebt:"},{name:"Ständer für Räder",fund:"Am Fahrrad klebt:"}],
infoObjekte:[{name:"Karte der Strecke",fund:"Hinter der Karte steckt:"},{name:"Lampe am Gleis",fund:"An der Lampe klebt:"},{name:"Wand mit Plakat",fund:"Hinter dem Plakat klebt:"}]},
{titel:"Der Speisewagen",intro:"Hier riecht es nach Kaffee. Das Licht ist warm. Die Tür zum nächsten Wagen ist zu. Findet die Zahlen dafür!",introDu:"Hier riecht es nach Kaffee. Das Licht ist warm. Die Tür zum nächsten Wagen ist zu. Finde die Zahlen dafür!",
objekte:[{name:"Karte mit Essen",fund:"Hinter der Karte klebt:"},{name:"Kaffee-Automat",fund:"Am Automaten klebt:"},{name:"Tablett mit Tasse",fund:"Auf dem Tablett liegt:"},{name:"Korb mit Obst",fund:"Zwischen dem Obst liegt:"},{name:"Lampe am Tisch",fund:"An der Lampe klebt:"}],
infoObjekte:[{name:"Tafel mit Rezept",fund:"An der Tafel klebt:"},{name:"Wagen mit Getränken",fund:"Im Wagen liegt:"},{name:"Zeitung von heute",fund:"In der Zeitung steckt:"}]},
{titel:"Der Gepäckwagen",intro:"Hier stehen Kisten, Säcke und Pakete. Das Licht ist schwach. Die große Tür ist zu. Löst die Aufgaben!",introDu:"Hier stehen Kisten, Säcke und Pakete. Das Licht ist schwach. Die große Tür ist zu. Löse die Aufgaben!",
objekte:[{name:"Regal mit Paketen",fund:"Zwischen den Paketen steckt:"},{name:"Waage für Gepäck",fund:"An der Waage klebt:"},{name:"Sack mit Post",fund:"Im Sack steckt:"},{name:"Rad im Wagen",fund:"Am Rad klebt:"},{name:"Kiste aus Holz",fund:"In der Kiste liegt:"}],
infoObjekte:[{name:"Plan für die Ladung",fund:"Am Plan klebt:"},{name:"Zettel für die Fracht",fund:"Auf dem Pult liegt:"},{name:"Karre zum Schieben",fund:"Auf der Karre liegt:"}]},
{titel:"Der Lokführerstand",intro:"Viele kleine Lichter blinken. Ihr seht die Gleise. Das Signal ist noch rot. Hier ist das letzte Schloss. Öffnet es!",introDu:"Viele kleine Lichter blinken. Du siehst die Gleise. Das Signal ist noch rot. Hier ist das letzte Schloss. Öffne es!",
objekte:[{name:"Anzeige für das Tempo",fund:"An der Anzeige klebt:"},{name:"Schreiber für die Fahrt",fund:"Am Schreiber klebt:"},{name:"Funk",fund:"Am Funk klebt:"},{name:"Hebel fürs Signal",fund:"Am Hebel klebt:"},{name:"Pult mit Plan",fund:"Auf dem Pult liegt:"}],
infoObjekte:[{name:"Karte vom Wetter",fund:"An der Karte klebt:"},{name:"Uhr in der Tasche",fund:"An der Uhr klebt:"},{name:"Pfeife vom Zug",fund:"An der Pfeife klebt:"}]}
]
},
welt:{w:1600,h:780},
raeume:[
{titel:"Die Bahnhofshalle",
intro:"In der hohen Bahnhofshalle ist es hell und still. Die große Uhr tickt, und der Zug wartet schon am Bahnsteig. Aber die Schranke ist verriegelt! Findet die Ziffern für das Zahlenschloss!",
introDu:"In der hohen Bahnhofshalle ist es hell und still. Die große Uhr tickt, und der Zug wartet schon am Bahnsteig. Aber die Schranke ist verriegelt! Finde die Ziffern für das Zahlenschloss!",
tuerX:1300,tuerArt:"schranke",
hintergrund:()=>`${defs('#b8aa90','#6a5e48','#fff2c0')}${R(0,0,1600,470,'#e9e1cf')}${R(0,0,1600,66,'#58606e')}${[0,1,2,3,4,5,6,7].map(k=>L(`M${k*230} 66Q${k*230+115} 0 ${k*230+230} 66`,'#3a424e',6)).join('')}${[100,420,740,1060,1380].map(x=>R(x,76,130,150,'#d8f0ff','#58606e',8)+L(`M${x+65} 76V226M${x} 151H${x+130}`,'#58606e',5)).join('')}${[100,740,1380].map(x=>P(`M${x+20} 226L${x+130} 226L${x+330} 470L${x+120} 470Z`,'rgba(255,248,200,.22)')).join('')}${R(0,380,1600,90,'#c8b894')}${L('M0 380H1600','#8a7a58',4)}${C(800,520,420,'url(#licht)')}${boden(0)}`,
objekte:[
{name:"Bahnhofsuhr",x:800,y:230,wand:true,by:-90,zeichne:uhrG,fund:"An der Bahnhofsuhr klebt:"},
{name:"Fahrkartenautomat",x:650,boden:590,fuss:4,by:-172,zeichne:automat,fund:"Im Fahrkartenautomaten liegt:"},
{name:"Koffer",x:1000,boden:700,fuss:4,by:-146,zeichne:koffer,fund:"Im Koffer liegt:"},
{name:"Zeitungskiosk",x:200,boden:600,fuss:4,by:-190,zeichne:kiosk,fund:"Im Zeitungskiosk liegt:"},
{name:"Gleisplan",x:1480,boden:740,fuss:4,by:-172,zeichne:gleisplan,fund:"Am Gleisplan klebt:"}
],
infoObjekte:[{name:"Fahrplantafel",x:450,y:250,wand:true,by:-80,zeichne:fahrplan,fund:"Hinter der Fahrplantafel klebt:"},{name:"Wartebank",x:330,boden:730,fuss:4,by:-118,zeichne:wartebank,fund:"Auf der Wartebank liegt:"},{name:"Infosäule",x:880,boden:650,fuss:4,by:-202,zeichne:saeule,fund:"An der Infosäule klebt:"}]},
{titel:"Das Gleis",
intro:"Auf dem Gleis scheint die Morgensonne unter das Bahnsteigdach. Der lange Zug steht bereit, aber die Wagentür ist noch zu. Irgendwo hier sind die Ziffern für das Schloss versteckt …",
tuerX:500,tuerArt:"zugtuer",
hintergrund:()=>`${defs('#a8a498','#5a5850','#fff0c0')}${R(0,0,1600,470,'url(#himmel)')}${C(1350,300,220,'url(#licht)')}${C(1350,300,46,'#fff6c8')}${P('M0 330Q300 250 600 320T1200 300T1600 320V470H0Z','#7aa08a')}${P('M0 380Q400 330 900 370T1600 350V470H0Z','#5a8a6a')}${[200,330,1100,1250].map((x,k)=>R(x,350-k%2*10,50,40,'#e8d8c0','#8a7a60',2)+P(`M${x-6} 350L${x+25} 326L${x+56} 350Z`,'#b0502a')).join('')}${R(0,420,1600,50,'#6a6458')}${L('M0 436H1600M0 456H1600','#c8ccd4',4)}${[...Array(40)].map((_,k)=>R(k*40,430,14,36,'rgba(60,40,20,.5)')).join('')}${R(0,0,1600,56,'#6a7a8a')}${P('M0 56H1600V80Q800 66 0 80Z','#4a5868')}${[160,690,1000,1500].map(x=>R(x,80,20,390,'#8a96a4','#4a5868',3)).join('')}${boden(2)}`,
objekte:[
{name:"Bahnsteig-Uhr",x:800,y:240,wand:true,by:-80,zeichne:uhrB,fund:"An der Bahnsteig-Uhr klebt:"},
{name:"Lichtsignal",x:1050,boden:600,fuss:4,by:-215,zeichne:lichtsig,fund:"Am Lichtsignal klebt:"},
{name:"Weichenschalter",x:1400,boden:700,fuss:4,by:-125,zeichne:weiche,fund:"Am Weichenschalter klebt:"},
{name:"Wagenstandsanzeiger",x:750,boden:590,fuss:4,by:-190,zeichne:wagenstand,fund:"Am Wagenstandsanzeiger klebt:"},
{name:"Fahrradständer",x:200,boden:720,fuss:4,by:-95,zeichne:radstaender,fund:"Am Fahrrad klebt:"}
],
infoObjekte:[{name:"Streckenkarte",x:1250,y:250,wand:true,by:-85,zeichne:streckenkarte,fund:"Hinter der Streckenkarte steckt:"},{name:"Bahnsteig-Laterne",x:900,boden:730,fuss:4,by:-268,zeichne:laterne,fund:"An der Laterne klebt:"},{name:"Plakatwand",x:1500,boden:590,fuss:4,by:-192,zeichne:plakat,fund:"Hinter dem Plakat klebt:"}]},
{titel:"Der Speisewagen",
intro:"Im Speisewagen duftet es nach Kaffee und Kuchen. Warmes Licht fällt auf die Tische. Die Tür zum nächsten Wagen ist verriegelt. Findet die Ziffern dafür!",
introDu:"Im Speisewagen duftet es nach Kaffee und Kuchen. Warmes Licht fällt auf die Tische. Die Tür zum nächsten Wagen ist verriegelt. Finde die Ziffern dafür!",
tuerX:1200,tuerArt:"balg",
hintergrund:()=>`${defs('#7a2a2a','#3a1414','#ffd890')}${R(0,0,1600,470,'#d6a874')}${R(0,0,1600,40,'#8a5a30')}${[0,1,2,3,4,5].map(k=>R(40+k*260,50,200,110,'#9ad0f0','#5a3410',8)+P(`M${48+k*260} 160Q${100+k*260} 110 ${150+k*260} 140T${240+k*260} 120V152H${48+k*260}Z`,'#6aa06a')+L(`M${140+k*260} 50V160`,'#5a3410',5)).join('')}${R(0,330,1600,140,'#8a5a30')}${L('M0 330H1600M0 360H1600','#5a3410',4)}${[200,560,900].map(x=>R(x,396,90,10,'#6a3a1c')+R(x+40,406,10,64,'#6a3a1c')+C(x+45,380,26,'url(#licht)')).join('')}${C(700,300,420,'url(#licht)')}${boden(0)}`,
objekte:[
{name:"Speisekarte",x:300,y:240,wand:true,by:-105,zeichne:speisekarte,fund:"Hinter der Speisekarte klebt:"},
{name:"Kaffeemaschine",x:700,boden:590,fuss:4,by:-152,zeichne:kaffee,fund:"An der Kaffeemaschine klebt:"},
{name:"Tablett",x:420,boden:700,fuss:4,by:-112,zeichne:tablett,fund:"Auf dem Tablett liegt:"},
{name:"Obstkorb",x:1020,boden:610,fuss:4,by:-112,zeichne:obstkorb,fund:"Zwischen dem Obst liegt:"},
{name:"Tischlampe",x:1460,boden:680,fuss:4,by:-160,zeichne:tischlampe,fund:"An der Tischlampe klebt:"}
],
infoObjekte:[{name:"Rezepttafel",x:700,y:250,wand:true,by:-95,zeichne:rezepttafel,fund:"An der Rezepttafel klebt:"},{name:"Getränkewagen",x:920,boden:740,fuss:4,by:-132,zeichne:getraenke,fund:"Im Getränkewagen liegt:"},{name:"Tageszeitung",x:200,boden:600,fuss:4,by:-112,zeichne:zeitung,fund:"In der Zeitung steckt:"}]},
{titel:"Der Gepäckwagen",
intro:"Im Gepäckwagen stehen Kisten, Säcke und Pakete. Das Licht ist gedämpft, und es riecht nach Holz. Die große Schiebetür ist abgeschlossen. Löst die Aufgaben, um sie zu öffnen!",
introDu:"Im Gepäckwagen stehen Kisten, Säcke und Pakete. Das Licht ist gedämpft, und es riecht nach Holz. Die große Schiebetür ist abgeschlossen. Löse die Aufgaben, um sie zu öffnen!",
tuerX:700,tuerArt:"rolltuer",
hintergrund:()=>`${defs('#8a6a3a','#3a2a14','#ffc870')}${[...Array(10)].map((_,k)=>R(0,k*47,1600,47,k%2?'#8a6a42':'#7a5c38','#4a3018',3)).join('')}${R(0,0,1600,30,'#4a3018')}${[60,860,1540].map(x=>R(x,30,24,440,'#5a3c1c','#3a2410',3)).join('')}${R(1340,300,220,170,'#a07a44','#4a3018',3)}${R(1380,230,150,70,'#b88a50','#4a3018',3)}${L('M800 30V110','#333',3)}${R(784,110,32,26,'#ffd890','#333',3)}${C(800,124,60,'url(#licht)')}${C(400,50,300,'url(#licht)')}${boden(1)}`,
objekte:[
{name:"Paketregal",x:300,y:250,wand:true,by:-125,zeichne:paketregal,fund:"Zwischen den Paketen steckt:"},
{name:"Gepäckwaage",x:1000,boden:620,fuss:4,by:-160,zeichne:waage,fund:"An der Gepäckwaage klebt:"},
{name:"Postsack",x:1420,boden:700,fuss:4,by:-122,zeichne:postsack,fund:"Im Postsack steckt:"},
{name:"Fahrrad",x:450,boden:700,fuss:4,by:-95,zeichne:fahrrad,fund:"Am Fahrrad klebt:"},
{name:"Holzkiste",x:1220,boden:600,fuss:4,by:-122,zeichne:holzkiste,fund:"In der Holzkiste liegt:"}
],
infoObjekte:[{name:"Ladeplan",x:1100,y:230,wand:true,by:-85,zeichne:ladeplan,fund:"Am Ladeplan klebt:"},{name:"Frachtbrief",x:120,boden:620,fuss:4,by:-112,zeichne:frachtbrief,fund:"Auf dem Frachtbrief liegt:"},{name:"Laufkarren",x:880,boden:740,fuss:4,by:-150,zeichne:karren,fund:"Auf dem Laufkarren liegt:"}]},
{titel:"Der Lokführerstand",
intro:"Im Lokführerstand blinken viele kleine Lämpchen im Dämmerlicht. Durch die Frontscheibe seht ihr die Gleise. Das Signal steht noch auf Rot. Hier ist das letzte Schloss – öffnet es!",
introDu:"Im Lokführerstand blinken viele kleine Lämpchen im Dämmerlicht. Durch die Frontscheibe siehst du die Gleise. Das Signal steht noch auf Rot. Hier ist das letzte Schloss – öffne es!",
tuerX:1000,tuerArt:"signal",
hintergrund:()=>`${defs('#3a4658','#1a222c','#7ab0e0')}<defs><linearGradient id="dawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a6ac0"/><stop offset="1" stop-color="#f4a878"/></linearGradient></defs>${R(0,0,1600,470,'#2c3a4a')}${R(100,30,1400,150,'url(#dawn)','#1a222c',10)}${P('M100 150Q300 110 500 140T900 120T1300 140T1500 130V180H100Z','#3a5a4a')}${P('M720 180L790 128H810L880 180Z','#5a5a64')}${L('M776 180L796 128M824 180L804 128','#c8ccd4',3)}${R(420,30,16,150,'#1a222c')}${R(1160,30,16,150,'#1a222c')}${C(1300,120,26,'#ffe8b0')}${R(0,186,1600,284,'#33445a')}${L('M0 186H1600M0 220H1600','#1a222c',4)}${[...Array(26)].map((_,k)=>C(30+k*62,204,5,['#e74c3c','#f2c14e','#2ecc71','#3498db'][k%4])).join('')}${C(1000,330,300,'url(#licht)')}${boden(1)}`,
objekte:[
{name:"Geschwindigkeitsanzeige",x:400,y:250,wand:true,by:-105,zeichne:tacho,fund:"An der Geschwindigkeitsanzeige klebt:"},
{name:"Fahrtenschreiber",x:580,boden:620,fuss:4,by:-112,zeichne:schreiber,fund:"Am Fahrtenschreiber klebt:"},
{name:"Funkgerät",x:260,boden:690,fuss:4,by:-132,zeichne:funk,fund:"Am Funkgerät klebt:"},
{name:"Signalhebel",x:1400,boden:620,fuss:4,by:-132,zeichne:hebel,fund:"Am Signalhebel klebt:"},
{name:"Fahrplan-Pult",x:800,boden:720,fuss:4,by:-132,zeichne:pult,fund:"Auf dem Pult liegt:"}
],
infoObjekte:[{name:"Wetterkarte",x:700,y:250,wand:true,by:-100,zeichne:wetterkarte,fund:"An der Wetterkarte klebt:"},{name:"Taschenuhr",x:1230,boden:730,fuss:4,by:-112,zeichne:taschenuhr,fund:"An der Taschenuhr klebt:"},{name:"Zugpfeife",x:100,boden:740,fuss:4,by:-250,zeichne:pfeife,fund:"An der Zugpfeife klebt:"}]}
],
tuer,
vignette:`<rect width="1000" height="600" fill="url(#vig)" pointer-events="none"/>`,
ausgang:()=>`<defs><linearGradient id="himmelA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a8ad0"/><stop offset=".55" stop-color="#f4a070"/><stop offset="1" stop-color="#ffe0a0"/></linearGradient></defs>
   <rect width="1000" height="600" fill="url(#himmelA)"/><circle cx="640" cy="330" r="90" fill="#fff6c8" opacity=".4"/><circle cx="640" cy="330" r="42" fill="#fff0b0"/>
   <path d="M0 360Q160 300 330 350T700 340T1000 330V600H0Z" fill="#6a8a6a"/><path d="M0 420Q250 380 520 420T1000 400V600H0Z" fill="#4a7a4a"/>
   <rect x="0" y="440" width="1000" height="80" fill="#4a9ad0"/><path d="M0 470q40-8 80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0" fill="none" stroke="rgba(255,255,255,.45)" stroke-width="3"/>
   <path d="M200 424Q280 470 360 424M360 424Q440 470 520 424M520 424Q600 470 680 424" fill="none" stroke="#7a7a84" stroke-width="8"/>${[200,360,520,680].map(x=>R(x-8,424,16,60,'#7a7a84')).join('')}${R(150,410,580,14,'#8a8a94','#4a4a54',2)}
   <g transform="translate(0 410)">${[0,1,2].map(k=>R(180+k*96,-40,90,34,'#e8e4da','#8a8a94',2)+R(180+k*96,-16,90,8,'#c0392b')+[0,1,2].map(j=>R(190+k*96+j*28,-34,20,14,'#9ad0f0')).join('')).join('')}${R(480,-44,100,38,'#c0392b','#6a1a10',2)}${R(480,-62,38,20,'#a0301f')}${R(552,-58,12,16,'#444')}${P('M580 -6V-44L606 -6Z','#a0301f')}${R(488,-34,20,12,'#9ad0f0')}${[196,276,370,452,520,572].map(x=>C(x,-4,6,'#333')).join('')}</g>
   <path d="M120 470H470L530 520H120Z" fill="#cfc8b4"/><rect x="120" y="470" width="350" height="6" fill="#f2c14e"/>${[[180,'#e74c3c'],[250,'#2e86c1'],[320,'#2ecc71'],[390,'#f2c14e']].map(([x,c],k)=>`<g transform="translate(${x} 516)">${R(-9,-40,18,40,c)}${C(0,-50,10,'#f0c8a0')}${P('M-10 -54Q0 -68 10 -54Z',k%2?'#4a2a10':'#2a2a2a')}${L(k%2?'M-9 -34L-20 -60M9 -34L20 -56':'M-9 -34L-18 -52M9 -34L22 -62','#f0c8a0',4)}</g>`).join('')}
   <path d="M0 0H1000V600H0Z M120 130H880V520H120Z" fill="#2a3440" fill-rule="evenodd"/><path d="M120 520V130H880V520" stroke="#1a222c" stroke-width="14" fill="none"/><path d="M500 130V80" stroke="#1a222c" stroke-width="10"/>${U('zug',470,40,60,'#f2c14e')}`
};
})();
;
/* Bausteine zum Zeichnen in 3D: von der Raumansicht und von den Raum-Dateien benutzt (global) */
const V = (x,y,z) => new THREE.Vector3(x,y,z);
/* ---------- Bausteine ---------- */
const MAT = {};
const mat = (c,opt) => { const k=c+JSON.stringify(opt||''); return MAT[k] || (MAT[k]=new THREE.MeshLambertMaterial(Object.assign({color:c},opt||{}))); };
const basis = (c,opt) => new THREE.MeshBasicMaterial(Object.assign({color:c},opt||{}));
const GEO = { box:new THREE.BoxGeometry(1,1,1), sph:new THREE.SphereGeometry(1,16,12), cyl:new THREE.CylinderGeometry(1,1,1,18), cone:new THREE.ConeGeometry(1,1,16) };
function teil(par,geo,m,x,y,z,sx,sy,sz){ const t=new THREE.Mesh(geo,typeof m==='number'?mat(m):m); t.position.set(x,y,z); t.scale.set(sx,sy,sz); t.castShadow=true; t.receiveShadow=true; par.add(t); return t; }
const box = (p,w,h,d,c,x,y,z) => teil(p,GEO.box,c,x,y,z,w,h,d);
const ball = (p,r,c,x,y,z,sx,sy,sz) => teil(p,GEO.sph,c,x,y,z,r*(sx||1),r*(sy||1),r*(sz||1));
const walze = (p,r,h,c,x,y,z) => teil(p,GEO.cyl,c,x,y,z,r,h,r);
const kegel = (p,r,h,c,x,y,z) => teil(p,GEO.cone,c,x,y,z,r,h,r);
function rohr(p,r1,r2,h,c,x,y,z,seg,offen){ const t=new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,h,seg||18,1,!!offen),typeof c==='number'?mat(c,offen?{side:THREE.DoubleSide}:null):c); t.position.set(x,y,z); t.castShadow=true; t.receiveShadow=true; p.add(t); return t; }
function ring(p,r,d,c,x,y,z,bogen){ const t=new THREE.Mesh(new THREE.TorusGeometry(r,d,8,28,bogen||Math.PI*2),typeof c==='number'?mat(c):c); t.position.set(x,y,z); t.castShadow=true; p.add(t); return t; }
function strich(p,a,b,r,c){ const A=V(a[0],a[1],a[2]), B=V(b[0],b[1],b[2]), d=B.clone().sub(A), l=d.length(); const t=walze(p,r,l,c,0,0,0); t.position.copy(A).addScaledVector(d,.5); t.quaternion.setFromUnitVectors(V(0,1,0),d.normalize()); return t; }
const gruppe = (p,x,y,z) => { const g=new THREE.Group(); g.position.set(x,y,z); p.add(g); return g; };
/* Feste Teile einer Gruppe je Farbe zu einem Körper zusammenfassen (weniger Zeichenaufrufe) */
function verschmelze(g){
  g.updateMatrixWorld(true);
  const inv=new THREE.Matrix4().copy(g.matrixWorld).invert(), toepfe=new Map(), weg=[];
  g.traverse(m=>{ if(!m.isMesh || m.isInstancedMesh || !m.material.visible || m.material.transparent || m.material.map) return;
    for(let p=m; p && p!==g; p=p.parent) if(p.userData && p.userData.lebendig) return; /* bewegte Tiere bleiben einzeln */
    if(!toepfe.has(m.material)) toepfe.set(m.material,[]); toepfe.get(m.material).push(m); weg.push(m); });
  toepfe.forEach((liste,material)=>{
    const P=[], N=[]; let schatten=false;
    liste.forEach(m=>{ const q=m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone(); q.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv,m.matrixWorld));
      const p=q.attributes.position.array, n=q.attributes.normal.array; for(let i=0;i<p.length;i++){ P.push(p[i]); N.push(n[i]); }
      q.computeBoundingSphere(); if(m.castShadow && q.boundingSphere.radius>.25) schatten=true; q.dispose(); });
    const geo=new THREE.BufferGeometry(); geo.setAttribute('position',new THREE.Float32BufferAttribute(P,3)); geo.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));
    const neu=new THREE.Mesh(geo,material); neu.castShadow=schatten; neu.receiveShadow=true; g.add(neu);
  });
  weg.forEach(m=>m.parent.remove(m));
}
let saat=7; const zufall = () => { saat=(saat*16807)%2147483647; return (saat-1)/2147483646; };
function bild(w,h,mal){ const c=document.createElement('canvas'); c.width=w; c.height=h; mal(c.getContext('2d'),w,h); const t=new THREE.CanvasTexture(c); t.anisotropy=4; return t; }
function leuchtBild(innen){ return bild(128,128,(g)=>{ const v=g.createRadialGradient(64,64,0,64,64,64); v.addColorStop(0,innen); v.addColorStop(1,'rgba(0,0,0,0)'); g.fillStyle=v; g.fillRect(0,0,128,128); }); }
function schein(p,farbe,x,y,z,gr){ const s=new THREE.Sprite(new THREE.SpriteMaterial({map:leuchtBild(farbe),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending})); s.position.set(x,y,z); s.scale.set(gr,gr,1); p.add(s); return s; }

/* ---------- Schilder, Sterne und Ziffern über Gegenständen ---------- */
function textSprite(text){
  const c=document.createElement('canvas'), g=c.getContext('2d'); g.font='700 40px Andika, Arial, sans-serif';
  c.width=Math.ceil(g.measureText(text).width)+48; c.height=68;
  g.font='700 40px Andika, Arial, sans-serif'; g.fillStyle='rgba(245,230,190,.96)'; g.strokeStyle='#8a6420'; g.lineWidth=5;
  g.beginPath(); const r=16, w=c.width-6, h=c.height-6; g.moveTo(3+r,3); g.arcTo(3+w,3,3+w,3+h,r); g.arcTo(3+w,3+h,3,3+h,r); g.arcTo(3,3+h,3,3,r); g.arcTo(3,3,3+w,3,r); g.fill(); g.stroke();
  g.fillStyle='#2a1a08'; g.textAlign='center'; g.textBaseline='middle'; g.fillText(text,c.width/2,c.height/2+1);
  const t=new THREE.CanvasTexture(c); t.minFilter=THREE.LinearFilter;
  const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,depthTest:false,transparent:true})); s.scale.set(c.width/c.height*.5,.5,1); s.renderOrder=20; return s;
}

/* Schlussbilder: je Szenario eine Funktion (k, kamera, figur) -> Bildschleife (t, dt) */
const FINALE3D = {};

/* Räume: je Szenario trägt sich jede Raum-Datei in RAEUME3D.<kennwort>[n] ein */
const RAEUME3D = {};

/* ---------- bewegte Tiere (nicht fest, man kann sie nicht anfassen) ---------- */
function laeufer(k,o,punkte,tempo,start,huepf){
  const P=punkte.map(p=>V(p[0],0,p[1])), L=P.map((p,i)=>p.distanceTo(P[(i+1)%P.length])), ges=L.reduce((a,b)=>a+b,0);
  k.anim.push(t=>{ let s=(t*tempo+start)%ges, i=0; while(s>L[i]){ s-=L[i]; i++; } const a=P[i], b=P[(i+1)%P.length];
    o.position.lerpVectors(a,b,s/L[i]); o.position.y=Math.abs(Math.sin(t*huepf+start))*.03; o.rotation.y=Math.atan2(-(b.z-a.z),b.x-a.x); });
}
function katze(k,weg,tempo){
  const g=gruppe(k.scene,0,0,0), F=0xe08a30, D=0xa85a18, rumpf=gruppe(g,0,0,0);
  ball(rumpf,.36,F,0,.55,0,1.5,.9,.85); [-.28,0,.28].forEach(x=>ball(rumpf,.3,D,x-.05,.62,0,.16,.96,.96)); ball(rumpf,.2,0xf6ead8,.32,.46,0,1,1,1.1);
  ball(rumpf,.27,F,.62,.86,0); ball(rumpf,.13,0xf6ead8,.84,.8,0,.8,.7,1.2); ball(rumpf,.035,0xe0707a,.93,.85,0);
  [-1,1].forEach(s=>{ kegel(rumpf,.1,.2,F,.6,1.13,s*.15); ball(rumpf,.05,0x6fe05a,.85,.94,s*.11,.6,1.1,.8); ball(rumpf,.022,0x101008,.89,.94,s*.11,.5,1.3,.5);
    [-.04,.03].forEach(h=>strich(rumpf,[.9,.8,s*.07],[.92,.8+h,s*.38],.006,0xffffff)); });
  const schwanz=gruppe(rumpf,-.5,.62,0); strich(schwanz,[0,0,0],[-.32,.22,0],.08,F); strich(schwanz,[-.32,.22,0],[-.36,.6,0],.07,F); ball(schwanz,.09,D,-.36,.62,0);
  const beine=[[.32,.17],[.32,-.17],[-.3,.17],[-.3,-.17]].map(p=>{ const b=gruppe(g,p[0],.45,p[1]); walze(b,.075,.42,F,0,-.21,0); ball(b,.09,0xf6ead8,.03,-.41,0,1.2,.6,1); return b; });
  verschmelze(rumpf);
  k.anim.push(t=>{ beine.forEach((b,i)=>b.rotation.z=Math.sin(t*6+(i%3?3.14:0))*.45); });
  laeufer(k,g,weg,tempo||1.6,0,6);
}
function maeuschen(k,punkte,tempo,start){
  const m=gruppe(k.scene,0,0,0); ball(m,.17,0x9a928c,0,.14,0,1.5,.9,.95); ball(m,.11,0xa8a09a,.27,.18,0); [-1,1].forEach(s=>{ ball(m,.065,0xe8a8a8,.27,.31,s*.08,.5,1,1); ball(m,.022,0x14100e,.36,.2,s*.055); }); ball(m,.025,0xe8808a,.39,.16,0); strich(m,[-.22,.12,0],[-.55,.05,.12],.018,0xd89a9a);
  verschmelze(m); laeufer(k,m,punkte,tempo,start,14);
}
/* flackerndes Punktlicht (höchstens 6 je Raum, wegen der Bildrate) */
function flacker(k,x,y,z,farbe,staerke,weit){ const l=new THREE.PointLight(farbe,staerke,weit,1.5); l.position.set(x,y,z); k.scene.add(l); k.anim.push(t=>{ l.intensity=staerke*(1+Math.sin(t*11+x)*.08+Math.sin(t*6.1+z)*.06); }); }
/* Ausgang des Raums. opt: steh [x,z] (Platz davor), durch [x,z] (wohin die Figur beim Öffnen läuft), tief (true: Figur steigt nach unten), hoch (Zahl: Figur steigt bis zu dieser Höhe nach oben),
   rutsch [[x,y,z],...] (Figur rutscht ab durch sitzend an diesen Punkten entlang, y darf unter 0 gehen), rutschDauer (Sekunden, Standard 1.5),
   losNach (Sekunden, bis die Figur nach dem Öffnen losläuft, Standard 1.1; z. B. bis eine Brücke gebaut ist), warte (zusätzliche Sekunden vor dem Abblenden, Standard 0),
   blick {pitch,zoom,hoehe} (Kamera beim offenen Ausgang; hoehe: Blickpunkt steigt mit der Figur),
   treffer {x,y,z,b,h,t} (Tippfläche), name (Schild), schildOben [x,y,z], glanz [x,y,z], bewege(auf) (auf läuft von 0 bis 1) */
function ausgang(k,opt){
  const sc=k.scene, a=opt.treffer;
  const treffer=new THREE.Mesh(GEO.box,basis(0,{visible:false})); treffer.scale.set(a.b,a.h,a.t); treffer.position.set(a.x,a.y,a.z); sc.add(treffer);
  /* Bis Klasse 6 (einfache Sprache) darf der Ausgang einen leichteren Namen haben */
  const leicht=typeof CONFIG!=='undefined' && (typeof CONFIG.einfacheSprache==='boolean' ? CONFIG.einfacheSprache : parseInt(CONFIG.klasse,10)<=6);
  const schild=textSprite(leicht && opt.einfach ? opt.einfach : opt.name); schild.position.set(opt.schildOben[0],opt.schildOben[1],opt.schildOben[2]); schild.visible=false; sc.add(schild);
  const tuer={ steh:opt.steh, durch:opt.durch, tief:!!opt.tief, hoch:opt.hoch||0, rutsch:opt.rutsch||null, rutschDauer:opt.rutschDauer||1.5, losNach:opt.losNach||1.1, warte:opt.warte||0, blick:opt.blick||null, treffer, schild, bereit:false, offen:false };
  const g=schein(sc,'rgba(255,225,120,.9)',opt.glanz[0],opt.glanz[1],opt.glanz[2],2.2); g.visible=false;
  let auf=0;
  k.anim.push((t,dt)=>{ g.visible=tuer.bereit; if(tuer.bereit){ const s=1.8+Math.sin(t*5)*.5; g.scale.set(s,s,1); } auf+=((tuer.offen?1:0)-auf)*Math.min(1,dt*2.5); opt.bewege(auf,t); });
  return tuer;
}

/* ===================================================================
   BAHNHOF in 3D: gemeinsame Bausteine für alle fünf Räume und das Schlussbild.
   Je Raum eine Datei bahnhof-raum<n>.js, die sich in RAEUME3D.bahnhof[n-1] einträgt.
   Global aus helfer3d.js: box, ball, walze, kegel, rohr, ring, strich, gruppe, teil, verschmelze, bild, schein, leuchtBild, mat, basis, GEO, V,
   zufall, textSprite, laeufer, katze, maeuschen, flacker, ausgang.
   =================================================================== */
RAEUME3D.bahnhof = [];
(function(){
/* Zwei neue Gegenstände je Raum (Nummer 9 und 10), damit bis zu 5 Rätsel mit je einer Wissenskarte gehen.
   [Name, Fundtext, leichter Name, leichter Fundtext] */
const NEU=[
  [['Gepäckschließfächer', 'In einem Schließfach liegt:', 'Fächer für Gepäck', 'In einem Fach liegt:'], ['Blumenstand', 'Zwischen den Blumen steckt:', 'Blumen-Stand', 'Bei den Blumen liegt:']],
  [['Trinkbrunnen', 'Am Trinkbrunnen klebt:', 'Brunnen zum Trinken', 'Am Brunnen klebt:'], ['Taubenfamilie', 'Bei den Tauben liegt:', 'Tauben', 'Bei den Tauben liegt:']],
  [['Kuchenvitrine', 'In der Vitrine liegt:', 'Kuchen-Schrank', 'Beim Kuchen liegt:'], ['Spülbecken', 'Am Spülbecken klebt:', 'Becken zum Spülen', 'Am Becken klebt:']],
  [['Hundebox', 'Bei der Hundebox liegt:', 'Kiste mit Hund', 'Bei der Kiste liegt:'], ['Hutschachteln', 'In einer Hutschachtel liegt:', 'Schachteln für Hüte', 'In einer Schachtel liegt:']],
  [['Lokführersitz', 'Auf dem Sitz liegt:', 'Sitz', 'Auf dem Sitz liegt:'], ['Thermoskanne', 'An der Thermoskanne klebt:', 'Kanne mit Tee', 'An der Kanne klebt:']]
];
const SZB=SZENARIEN.bahnhof;
NEU.forEach((paar,r)=>paar.forEach(n=>{ SZB.raeume[r].infoObjekte.push({ name:n[0], fund:n[1] }); if(SZB.einfach) SZB.einfach.raeume[r].infoObjekte.push({ name:n[2], fund:n[3] }); }));
})();

const BF = (function(){
const ROT=0xc8362a, ROT2=0x922018, WEISS=0xfaf6ee, CREME=0xf4ead0, GELB=0xffd23a, ORANGE=0xee7c22, BLAU=0x3a74c0, GRUEN=0x3a9448,
  SCHWARZ=0x1a1410, GUMMI=0x2a2a2e, METALL=0xaab2ba, METALL2=0x626a74, EISEN=0x34363a, GOLD=0xe8b830, HOLZ=0xa8743e, HOLZ2=0x74502a, HOLZ3=0x4a3018, HELLHOLZ=0xd0a468,
  ERDE=0x8a5c38, ERDE2=0x64401f, STROH=0xe6c050, STROH2=0xc89c34, STEIN=0xa8a296, STEIN2=0x7e786c, LAUB=0x4f9038, LAUB2=0x6cae42, LAUB3=0x367030, RINDE=0x6e4a2a, GLAS=0xbfe6f4,
  HAUT=[0xf0c8a0,0xa8704a,0xe8b890,0x7a4a30];
/* ---------- Bilder (kachelbar) ---------- */
/* Dielenboden. grund = [r,g,b] */
function dielenBild(grund,fuge){
  const G=grund||[158,112,68];
  return bild(512,512,(g)=>{ g.fillStyle=fuge||'#3a2210'; g.fillRect(0,0,512,512);
    for(let r=0;r<8;r++){ let x=-((r*97)%256); while(x<512){ const w=256, v=Math.floor(zufall()*26)-13;
      const mal=xx=>{ g.fillStyle='rgb('+(G[0]+v)+','+(G[1]+v)+','+(G[2]+v)+')'; g.fillRect(xx+1,r*64+1,w-3,62);
        g.fillStyle='rgba(50,25,8,.16)'; for(let k=0;k<5;k++) g.fillRect(xx+6+((k*53)%90),r*64+10+k*11,110+((k*31)%90),2); };
      mal(x); if(x<0) mal(x+512); x+=w; } } });
}
/* senkrechte Bretterwand. grund = [r,g,b] */
function bretterBild(grund,fuge){
  const G=grund||[166,118,72];
  return bild(512,512,(g)=>{ g.fillStyle=fuge||'#3e2814'; g.fillRect(0,0,512,512);
    for(let i=0;i<10;i++){ const x=i*51.2, v=Math.floor(zufall()*22)-11; g.fillStyle='rgb('+(G[0]+v)+','+(G[1]+v)+','+(G[2]+v)+')'; g.fillRect(x+2,0,48,512);
      g.fillStyle='rgba(60,34,12,.2)'; for(let j=0;j<7;j++) g.fillRect(x+8+zufall()*32,zufall()*420,2,50+zufall()*90);
      g.fillStyle='rgba(60,34,12,.35)'; g.beginPath(); g.ellipse(x+14+zufall()*24,40+zufall()*430,4,9,0,0,7); g.fill(); } });
}
/* Pflaster aus Steinen (Stallgasse). grund = [r,g,b] */
function pflasterBild(grund,fuge){
  const G=grund||[162,142,122];
  return bild(512,512,(g)=>{ g.fillStyle=fuge||'#5a4a3a'; g.fillRect(0,0,512,512);
    for(let r=0;r<8;r++){ for(let s=-1;s<8;s++){ const x=s*73.14+(r%2)*36, v=Math.floor(zufall()*24)-12;
      const mal=xx=>{ g.fillStyle='rgb('+(G[0]+v)+','+(G[1]+v)+','+(G[2]+v)+')'; g.fillRect(xx+3,r*64+3,67,58); g.fillStyle='rgba(255,245,225,.12)'; g.fillRect(xx+5,r*64+5,63,6); };
      mal(x); if(x<0) mal(x+512); if(x+73>512) mal(x-512); } }
    for(let i=0;i<120;i++){ g.fillStyle='rgba(60,50,40,.25)'; g.fillRect(zufall()*500,zufall()*500,2+zufall()*10,2); } });
}
/* Körniger Boden: Sand, Erde, Wiese. grund = CSS-Farbe, punkte = Liste von CSS-Farben, halme = true malt Grashalme */
function kornBild(grund,punkte,halme){
  const P=punkte||['rgba(255,240,200,.35)','rgba(120,80,30,.25)'];
  return bild(512,512,(g)=>{ g.fillStyle=grund||'#d8b878'; g.fillRect(0,0,512,512);
    for(let i=0;i<1400;i++){ g.fillStyle=P[i%P.length]; const x=zufall()*505, y=zufall()*495; if(halme) g.fillRect(x,y,2,5+zufall()*10); else g.fillRect(x,y,2+zufall()*4,2+zufall()*3); } });
}
/* flache Bildtafel (z. B. Plan, Poster), Blick nach +z */
function tafel(par,tex,w,h,x,y,z){ const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshLambertMaterial({map:tex})); m.position.set(x,y,z); m.receiveShadow=true; par.add(m); return m; }
function mauer(par,tex,w,h,d,x,y,z){
  const t=tex.clone(); t.needsUpdate=true; t.wrapS=t.wrapT=THREE.RepeatWrapping;
  const quer=Math.max(w,d); t.repeat.set(quer/6,h/6); t.offset.set(((w>d?x-w/2:z-d/2)/6)%1,((y-h/2)/6)%1);
  const m=new THREE.Mesh(GEO.box,new THREE.MeshLambertMaterial({map:t})); m.scale.set(w,h,d); m.position.set(x,y,z); m.receiveShadow=true; par.add(m); return m;
}
/* ---------- Innenraum: Licht, Boden, Wände (hinten, links, rechts, in den Wandgruppen, blenden beim Drehen aus), Holzsockel, Balken oben ----------
   opt: B,T,H, himmelLicht, grund, staerke, sonne, sonneStaerke, wandBild, bodenBild, bodenWdh [x,z], leiste (Farbe),
        sockel (Höhe der Holzvertäfelung, 0 = keine; Standard 1.3), sockelFarbe, oeffnung {x,b,h} (Loch in der Rückwand für den Ausgang) */
function huelle(k,opt){
  const sc=k.scene, B=opt.B||36, T=opt.T||27, H=opt.H||6.4;
  sc.background=new THREE.Color(opt.dunkel||0x14161c);
  sc.add(new THREE.HemisphereLight(opt.himmelLicht||0xfff0d6,opt.grund||0x585660,opt.staerke||.76));
  const sonne=new THREE.DirectionalLight(opt.sonne||0xffe8c0,opt.sonneStaerke||.42); sonne.position.set(-8,26,11); sonne.castShadow=true; sonne.shadow.mapSize.set(2048,2048);
  const c=sonne.shadow.camera; c.left=-23; c.right=23; c.top=20; c.bottom=-20; c.near=1; c.far=60; sonne.shadow.bias=-.001; sc.add(sonne);
  const platten=opt.bodenBild||dielenBild(); platten.wrapS=platten.wrapT=THREE.RepeatWrapping; const w=opt.bodenWdh||[B/8,T/8];
  const bodenM=new THREE.MeshLambertMaterial({map:platten});
  const flaeche=(x1,x2,z1,z2)=>{ const geo=new THREE.PlaneGeometry(x2-x1,z2-z1,Math.max(1,Math.round((x2-x1)/.5)),Math.max(1,Math.round((z2-z1)/.5))), uv=geo.attributes.uv;
    for(let i=0;i<uv.count;i++) uv.setXY(i,((x1+B/2)+uv.getX(i)*(x2-x1))/B*w[0],((T/2-z2)+uv.getY(i)*(z2-z1))/T*w[1]);
    const m=new THREE.Mesh(geo,bodenM); m.rotation.x=-Math.PI/2; m.position.set((x1+x2)/2,0,(z1+z2)/2); m.receiveShadow=true; sc.add(m); };
  flaeche(-B/2,B/2,-T/2,T/2);
  flaeche(-B/2-18,B/2+18,T/2,T/2+26); /* Boden läuft vorn weit weiter, damit beim Drehen keine dunkle Fläche entsteht */
  flaeche(-B/2-18,-B/2,-T/2,T/2); flaeche(B/2,B/2+18,-T/2,T/2);
  const aussen=new THREE.Mesh(new THREE.PlaneGeometry(160,160),basis(opt.dunkel||0x22242a)); aussen.rotation.x=-Math.PI/2; aussen.position.y=-.06; sc.add(aussen);
  const tex=opt.wandBild||bretterBild(), hinten=k.wand('hinten'), links=k.wand('links'), rechts=k.wand('rechts'), o=opt.oeffnung;
  if(o){ const l=o.x-o.b/2+B/2+.5, r=B/2+.5-o.x-o.b/2;
    mauer(hinten,tex,l,H,.5,-B/2-.5+l/2,H/2,-T/2-.25); mauer(hinten,tex,r,H,.5,B/2+.5-r/2,H/2,-T/2-.25); if(H-o.h>.05) mauer(hinten,tex,o.b,H-o.h,.5,o.x,o.h+(H-o.h)/2,-T/2-.25); }
  else mauer(hinten,tex,B+1,H,.5,0,H/2,-T/2-.25);
  mauer(links,tex,.5,H,T,-B/2-.25,H/2,0); mauer(rechts,tex,.5,H,T,B/2+.25,H/2,0);
  const f=opt.leiste||HOLZ2, sh=opt.sockel===undefined?1.3:opt.sockel, sf=opt.sockelFarbe||HOLZ, s=[gruppe(hinten,0,0,0),gruppe(links,0,0,0),gruppe(rechts,0,0,0)];
  box(s[0],B+1,.3,.72,f,0,H+.13,-T/2-.25);
  [-1,1].forEach((v,i)=>box(s[i+1],.72,.3,T+1,f,v*(B/2+.25),H+.13,0));
  if(sh>0){
    const stueck=(x1,x2)=>{ const br=x2-x1; if(br<.1) return; box(s[0],br,sh,.08,sf,(x1+x2)/2,sh/2,-T/2+.02); box(s[0],br,.14,.16,f,(x1+x2)/2,sh+.05,-T/2+.05);
      const n=Math.max(1,Math.round(br/2)); for(let i=0;i<n;i++) box(s[0],br/n-.4,sh-.45,.05,f,x1+(i+.5)*br/n,sh/2,-T/2+.07); };
    if(o){ stueck(-B/2,o.x-o.b/2); stueck(o.x+o.b/2,B/2); } else stueck(-B/2,B/2);
    [-1,1].forEach((v,i)=>{ box(s[i+1],.08,sh,T,sf,v*(B/2-.02),sh/2,0); box(s[i+1],.16,.14,T,f,v*(B/2-.05),sh+.05,0); const n=Math.round(T/2); for(let j=0;j<n;j++) box(s[i+1],.05,sh-.45,T/n-.4,f,v*(B/2-.07),sh/2,-T/2+(j+.5)*T/n); });
  }
  s.forEach(verschmelze);
  return { sc, B, T, H, hinten, links, rechts };
}
/* Zahlenschloss (golden, drei Felder), Blick nach +z */
function zahlenschloss(par,x,y,z){
  const g=gruppe(par,x,y,z); box(g,.9,.66,.22,GOLD,0,0,0); ring(g,.27,.075,0x9aa3ad,0,.33,0,Math.PI); [-.25,0,.25].forEach(v=>{ box(g,.2,.3,.04,0xfff3cf,v,-.02,.12); box(g,.045,.16,.02,0x2a1a08,v,-.02,.15); });
  return g;
}
/* Viele Halme, Steine, Blumen als eine Instanz-Gruppe. liste: [[x,y,z,sx,sy,sz,farbe,drehY,drehX,drehZ]], geo: GEO.sph / GEO.cone / GEO.box / GEO.cyl */
let KUGEL_KLEIN=null;
function viele(par,geo,liste){
  if(geo===GEO.sph){ const g8=KUGEL_KLEIN||(KUGEL_KLEIN=new THREE.SphereGeometry(1,8,6)); geo=g8; } /* viele Kugeln: wenige Dreiecke */
  const im=new THREE.InstancedMesh(geo,new THREE.MeshLambertMaterial({color:0xffffff}),liste.length), o=new THREE.Object3D(), C=new THREE.Color();
  liste.forEach((e,i)=>{ o.position.set(e[0],e[1],e[2]); o.scale.set(e[3],e[4],e[5]); o.rotation.set(e[8]||0,e[7]||0,e[9]||0); o.updateMatrix(); im.setMatrixAt(i,o.matrix); im.setColorAt(i,C.set(e[6])); });
  im.receiveShadow=true; im.frustumCulled=false; par.add(im); return im;
}
let KUGEL_MITTEL=null;
/* Deko-Kugeln mit weniger Dreiecken, dann verschmelzen */
function sparsam(g){ const k=KUGEL_MITTEL||(KUGEL_MITTEL=new THREE.SphereGeometry(1,10,7)); g.traverse(m=>{ if(m.isMesh && m.geometry===GEO.sph) m.geometry=k; }); verschmelze(g); return g; }
/* Laubbaum, Fuß bei y=0, Höhe etwa h */
function laubbaum(par,x,z,h,farbe){
  const g=gruppe(par,x,0,z), c=farbe||LAUB; rohr(g,h*.055,h*.085,h*.58,RINDE,0,h*.29,0,10);
  [-1,1].forEach(s=>strich(g,[0,h*.42,0],[s*h*.2,h*.62,s*h*.05],h*.03,RINDE));
  [[0,.8,0,.25,0],[-.2,.68,.04,.18,1],[.21,.69,-.03,.19,2],[.04,.66,.18,.17,1],[-.05,.9,-.05,.15,2]].forEach(e=>ball(g,h*e[3],[c,LAUB2,LAUB3][e[4]],h*e[0],h*e[1],h*e[2],1,.88,1));
  return sparsam(g);
}
function busch(par,x,z,r,farbe){
  const g=gruppe(par,x,0,z), c=farbe||LAUB;
  ball(g,r,c,0,r*.6,0,1.1,.8,1); ball(g,r*.7,LAUB2,-r*.75,r*.42,r*.2,1,.8,1); ball(g,r*.65,LAUB3,r*.78,r*.4,-r*.1,1,.8,1);
  return sparsam(g);
}
/* viele Grashalme und Blümchen im Rechteck, frei(x,z) darf Stellen ausschließen */
function wiesenschmuck(par,x1,x2,z1,z2,nGras,nBlumen,frei){
  const G=[], B=[];
  for(let i=0;i<nGras;i++){ const x=x1+zufall()*(x2-x1), z=z1+zufall()*(z2-z1); if(frei&&!frei(x,z)) continue; G.push([x,.09,z,.04,.18+zufall()*.1,.04,[LAUB,LAUB2,LAUB3,0x8cba48][i%4],0,(zufall()-.5)*.5,(zufall()-.5)*.5]); }
  for(let i=0;i<(nBlumen||0);i++){ const x=x1+zufall()*(x2-x1), z=z1+zufall()*(z2-z1); if(frei&&!frei(x,z)) continue; B.push([x,.15,z,.065,.045,.065,[WEISS,GELB,0xf07a9a,0xb08ae0][i%4]]); G.push([x,.07,z,.015,.14,.015,LAUB3]); }
  if(G.length) viele(par,GEO.cone,G); if(B.length) viele(par,GEO.sph,B);
}
/* kleiner Singvogel, Füße bei y. Rückgabe { g, fluegel } */
function vogel(par,x,y,z,dreh,farbe,bauch){
  const g=gruppe(par,x,y,z), c=farbe||0x4a78b8; g.rotation.y=dreh||0; g.userData.lebendig=true;
  ball(g,.14,c,0,.17,0,1.2,1,.95); ball(g,.1,bauch||0xf4b860,.06,.13,0,1.1,.9,1); ball(g,.1,c,.13,.3,0); kegel(g,.035,.11,ORANGE,.26,.29,0).rotation.z=-Math.PI/2;
  [-1,1].forEach(v=>{ ball(g,.022,SCHWARZ,.19,.33,v*.065); strich(g,[0,.07,v*.05],[.01,0,v*.05],.012,SCHWARZ); });
  const sw=box(g,.2,.03,.09,c,-.22,.2,0); sw.rotation.z=-.35;
  const fluegel=[-1,1].map(v=>{ const f=gruppe(g,-.01,.21,v*.12); ball(f,.095,c,-.04,0,v*.02,1.3,.65,.28); return f; });
  return { g, fluegel };
}
/* Außenraum (Garten, Hof): Licht, Himmel-Boden (Raster 280), Rückgabe der Szene. opt: bodenFarbe, punkte, himmelLicht, grund, staerke, sonne, sonneStaerke */
function freiluft(k,opt){
  opt=opt||{}; const sc=k.scene;
  sc.add(new THREE.HemisphereLight(opt.himmelLicht||0xeaf6ff,opt.grund||0x5a6a40,opt.staerke||.76));
  const sonne=new THREE.DirectionalLight(opt.sonne||0xfff0cc,opt.sonneStaerke===undefined?.5:opt.sonneStaerke); sonne.position.set(-8,26,11); sonne.castShadow=true; sonne.shadow.mapSize.set(2048,2048);
  const c=sonne.shadow.camera; c.left=-23; c.right=23; c.top=20; c.bottom=-20; c.near=1; c.far=60; sonne.shadow.bias=-.001; sc.add(sonne);
  if(opt.boden!==false){ const t=kornBild(opt.bodenFarbe||'#6c9c42',opt.punkte||['rgba(176,214,96,.5)','rgba(50,90,28,.42)','rgba(130,90,50,.28)'],true); t.wrapS=t.wrapT=THREE.RepeatWrapping; t.repeat.set(280/9,280/9);
    const m=new THREE.Mesh(new THREE.PlaneGeometry(280,280),new THREE.MeshLambertMaterial({map:t})); m.rotation.x=-Math.PI/2; m.position.y=-.012; m.receiveShadow=true; sc.add(m); }
  return sc;
}

/* Ziegelwand. grund = [r,g,b] */
function ziegelBild(grund,fuge){
  const G=grund||[178,84,60];
  return bild(512,512,(g)=>{ g.fillStyle=fuge||'#d8ccb8'; g.fillRect(0,0,512,512);
    for(let r=0;r<16;r++){ for(let s=-1;s<8;s++){ const x=s*73.14+(r%2)*36.5, v=Math.floor(zufall()*30)-15, f='rgb('+(G[0]+v)+','+(G[1]+v)+','+(G[2]+v)+')';
      const mal=xx=>{ g.fillStyle=f; g.fillRect(xx+2,r*32+2,69,28); };
      mal(x); if(x<0) mal(x+512); if(x+73>512) mal(x-512); } } });
}
/* Fliesen im Schachbrett. a, b = CSS-Farben */
function fliesenBild(a,b,fuge){
  return bild(512,512,(g)=>{ g.fillStyle=fuge||'#6a665e'; g.fillRect(0,0,512,512);
    for(let r=0;r<8;r++) for(let s=0;s<8;s++){ g.fillStyle=(r+s)%2?(a||'#c8c0b0'):(b||'#b4ac9c'); g.fillRect(s*64+1,r*64+1,62,62); g.fillStyle='rgba(255,255,255,.1)'; g.fillRect(s*64+3,r*64+3,58,5); } });
}
/* glatter Putz / Beton mit leichten Flecken. grund = CSS-Farbe */
function putzBild(grund){
  return bild(512,512,(g)=>{ g.fillStyle=grund||'#e8dcc4'; g.fillRect(0,0,512,512);
    for(let i=0;i<900;i++){ g.fillStyle=i%2?'rgba(255,255,255,.14)':'rgba(90,70,40,.1)'; g.fillRect(zufall()*505,zufall()*505,2+zufall()*6,2+zufall()*5); } });
}
/* ---------- Leute ---------- */
/* Mensch (Reisende, Zugpersonal, Kind), steht bei y=0, Blick nach +z. o: { haut (0-3), hemd, hose, hut (Sonnenhut, Standard false), muetze (Farbe einer Dienstmütze), haar, gr (1.15; Kind .85), phase, winkt (true) }.
   Rückgabe { g, armL, armR, kopf }. userData.lebendig gesetzt, nicht fest. */
function mensch(k,par,x,z,dreh,o){
  o=o||{}; const g=gruppe(par,x,0,z); g.rotation.y=dreh||0; g.scale.setScalar(o.gr||1.15); g.userData.lebendig=true;
  const H=HAUT[(o.haut||0)%4], HE=o.hemd===undefined?ROT:o.hemd, HO=o.hose===undefined?BLAU:o.hose, haar=o.haar===undefined?[0x7a4a1e,0x1c120c,0xd89a3a,0xa8401a][(o.haut||0)%4]:o.haar, r=gruppe(g,0,0,0);
  [-1,1].forEach(v=>{ walze(r,.11,.6,HO,v*.14,.36,0); ball(r,.13,HOLZ3,v*.14,.08,.06,1,.65,1.5); });
  rohr(r,.23,.3,.66,HE,0,.97,0,14); [.82,.98,1.14].forEach((h,i)=>ball(r,.032,GOLD,0,h,.285-i*.018)); walze(r,.3,.08,SCHWARZ,0,.68,0);
  const kopf=gruppe(g,0,1.62,0), k2=gruppe(kopf,0,0,0); ball(k2,.28,H,0,0,0); [-.1,.1].forEach(v=>ball(k2,.036,0x20140e,v,.02,.265));
  const mund=ring(k2,.08,.015,0x8a3a30,0,-.08,.26,Math.PI); mund.rotation.z=Math.PI; ball(k2,.285,haar,0,.08,-.07,1,.92,.95);
  if(o.muetze!==undefined){ walze(k2,.27,.16,o.muetze,0,.29,0); walze(k2,.275,.05,GOLD,0,.23,0); box(k2,.34,.04,.2,SCHWARZ,0,.2,.28); }
  else if(o.hut===true){ walze(k2,.46,.04,STROH,0,.2,0); rohr(k2,.2,.26,.2,STROH,0,.31,0,16); walze(k2,.265,.06,ROT2,0,.25,0); }
  verschmelze(k2);
  const arm=v=>{ const a=gruppe(g,v*.33,1.24,0); walze(a,.085,.52,HE,0,-.25,0); ball(a,.09,H,0,-.56,0); a.rotation.z=v*.18; verschmelze(a); return a; };
  const armL=arm(-1), armR=arm(1); verschmelze(r);
  if(k&&k.anim){ const p=o.phase||0; k.anim.push(t=>{ kopf.rotation.y=Math.sin(t*.7+p)*.3; if(o.winkt!==false) armR.rotation.z=2.4+Math.sin(t*5+p)*.35; }); }
  return { g, armL, armR, kopf };
}
/* ---------- Dinge von der Bahn ---------- */
const SCHIENE=0x8a929c, SCHWELLE=0x6a4a30, SCHOTTER=0x9a948a;
/* Gleis entlang x von x1 bis x2, Mitte bei z, Schienenoberkante etwa y+.26. Schienenabstand 1.7 */
function gleis(par,x1,x2,z,y){
  const g=gruppe(par,0,y||0,0), l=x2-x1, m=(x1+x2)/2;
  box(g,l,.06,2.9,SCHOTTER,m,.03,z).castShadow=false;
  const sch=[], st=[]; for(let x=x1+.3;x<x2;x+=.75) sch.push([x,.09,z,.3,.08,2.4,SCHWELLE]);
  for(let i=0;i<l*5;i++) st.push([x1+zufall()*l,.07,z+(zufall()-.5)*2.9,.07,.05,.07,i%2?0xb4aea2:0x7e786e,zufall()*3]);
  viele(g,GEO.box,sch); viele(g,GEO.box,st);
  [-.85,.85].forEach(v=>{ box(g,l,.1,.12,SCHIENE,m,.18,z+v).castShadow=false; box(g,l,.04,.18,0xc4ccd4,m,.25,z+v).castShadow=false; });
  verschmelze(g); return g;
}
/* Räder eines Wagens: Gruppen, die man mit rad.rotation.z drehen kann */
function radsatz(g,xs,r,seite){
  return xs.reduce((l,x)=>l.concat([-1,1].map(v=>{ const w=gruppe(g,x,r,v*seite), s=gruppe(w,0,0,0);
    walze(s,r,.2,EISEN,0,0,0).rotation.x=Math.PI/2; walze(s,r*.55,.24,METALL2,0,0,0).rotation.x=Math.PI/2; walze(s,r*.18,.3,GOLD,0,0,0).rotation.x=Math.PI/2;
    [0,1,2].forEach(i=>{ const sp=box(s,r*1.05,r*.12,.25,EISEN,0,0,0); sp.rotation.z=i*Math.PI/3; }); verschmelze(s); return w; })),[]);
}
/* Reisezugwagen, Mitte unten bei (x,y,z), längs x, Länge l (Standard 8), 2.4 breit, etwa 3.3 hoch.
   o: { farbe, streifen, ohneRaeder }. Rückgabe { g, raeder }. Hindernis setzt der Aufrufer. */
function wagen(par,x,y,z,o){
  o=o||{}; const l=o.laenge||8, C=o.farbe===undefined?ROT:o.farbe, g=gruppe(par,x,y,z); g.userData.lebendig=true; const r=gruppe(g,0,0,0);
  box(r,l-.2,.22,2.1,EISEN,0,.72,0); box(r,l,2.1,2.4,C,0,1.88,0); box(r,l+.04,.24,2.44,o.streifen===undefined?CREME:o.streifen,0,1.35,0);
  const d=walze(r,1,l,0x707884,0,2.9,0); d.rotation.z=Math.PI/2; d.scale.set(.42,l,1.18);
  const n=Math.max(2,Math.floor((l-2.2)/1.4)), br=(l-2.2)/n;
  [-1,1].forEach(v=>{ for(let i=0;i<n;i++){ const wx=-l/2+1.1+(i+.5)*br; box(r,br-.2,.8,.06,METALL,wx,2.15,v*1.2); box(r,br-.32,.68,.08,GLAS,wx,2.15,v*1.2); }
    [-l/2+.55,l/2-.55].forEach(tx=>{ box(r,.8,1.75,.07,METALL2,tx,1.72,v*1.2); box(r,.56,.6,.09,GLAS,tx,2.15,v*1.2); ball(r,.05,GOLD,tx+.25,1.55,v*1.27); box(r,.8,.08,.3,EISEN,tx,.62,v*1.25); }); });
  [-1,1].forEach(v=>box(r,.3,.2,.7,EISEN,v*(l/2+.1),.72,0));
  verschmelze(r);
  const raeder=o.ohneRaeder?[]:radsatz(g,[-l/2+.9,-l/2+2,l/2-2,l/2-.9],.42,.88);
  return { g, raeder };
}
/* rote Lokomotive, Front (Führerstand) zeigt nach +x, etwa 6.4 lang, 2.4 breit, 3.5 hoch. Rückgabe { g, raeder, sitz } */
function lok(par,x,y,z,o){
  o=o||{}; const C=o.farbe===undefined?ROT:o.farbe, g=gruppe(par,x,y,z); g.userData.lebendig=true; const r=gruppe(g,0,0,0);
  box(r,6.2,.26,2.2,EISEN,0,.74,0); box(r,4.0,2.0,2.4,C,-.9,1.87,0); box(r,4.04,.24,2.44,CREME,-.9,1.35,0);
  box(r,1.5,1.0,2.4,C,1.75,1.37,0); const schr=box(r,.12,1.35,2.2,C,1.95,2.45,0); schr.rotation.z=.5; box(r,.14,.95,1.85,GLAS,2.03,2.5,0).rotation.z=.5;
  box(r,1.0,.18,2.4,C,1.35,3.0,0); box(r,5.3,.2,2.1,0x707884,-.6,2.97,0); box(r,2.2,.22,1.4,METALL2,-1.2,3.17,0);
  [-1,1].forEach(v=>{ box(r,.85,.75,.06,GLAS,1.15,2.35,v*1.21); [-2.3,-1.35,-.4].forEach(wx=>{ box(r,.7,.6,.06,GLAS,wx,2.25,v*1.21); });
    box(r,.6,1.75,.07,METALL2,.35,1.72,v*1.2); box(r,.4,.5,.09,GLAS,.35,2.2,v*1.2); box(r,.12,.35,1.0,EISEN,2.55,1.0,0);
    ball(r,.15,basis(0xfff6b0),2.52,1.55,v*.75,.5,1,1); const p=walze(r,.16,.18,METALL,3.2,.75,v*.7); p.rotation.z=Math.PI/2; strich(r,[2.5,.75,v*.7],[3.15,.75,v*.7],.08,EISEN); });
  ball(r,.12,basis(0xfff6b0),2.5,2.1,0,.5,1,1);
  verschmelze(r);
  const raeder=radsatz(g,[-2.4,-1.35,1.0,2.05],.46,.9);
  return { g, raeder, sitz:V(1.2,1.6,0) };
}
/* Taube, Füße bei y, Blick nach +x. Rückgabe { g, kopf, fluegel }. Zum Herumlaufen: laeufer(k,t.g,punkte,tempo,start,9) */
function taube(k,par,x,y,z,dreh,o){
  o=o||{}; const F=o.farbe===undefined?0x8c96aa:o.farbe, g=gruppe(par,x,y,z); g.rotation.y=dreh||0; g.scale.setScalar(o.gr||1); g.userData.lebendig=true; const r=gruppe(g,0,0,0);
  ball(r,.22,F,0,.32,0,1.35,.95,.95); ball(r,.13,0xc4ccd8,.14,.28,0,1,1,1.1);
  const s=ball(r,.14,0x5a6478,-.34,.33,0,1.7,.32,.9); s.rotation.z=-.25;
  [-1,1].forEach(v=>{ strich(r,[.02,.16,v*.08],[.02,.02,v*.08],.018,0xe0606a); [-.05,.05].forEach(q=>strich(r,[.02,.02,v*.08],[.12,.012,v*.08+q],.012,0xe0606a)); });
  verschmelze(r);
  const fluegel=[-1,1].map(v=>{ const f=gruppe(g,-.02,.36,v*.2); ball(f,.15,0x6e7890,-.05,0,0,1.4,.7,.3); ball(f,.07,0x3a4256,-.17,-.015,v*.015,1.5,.35,.55); return f; });
  const kopf=gruppe(g,.2,.45,0), k2=gruppe(kopf,0,0,0); strich(k2,[0,-.05,0],[.07,.13,0],.075,0x4a8a78); ball(k2,.1,F,.09,.16,0); kegel(k2,.028,.09,0xf0b050,.21,.15,0).rotation.z=-Math.PI/2; ball(k2,.025,WEISS,.17,.19,0,1,1,1.2); [-1,1].forEach(v=>ball(k2,.018,SCHWARZ,.14,.19,v*.085)); verschmelze(k2);
  if(k&&k.anim&&o.pickt!==false){ const p=o.phase||0; k.anim.push(t=>{ kopf.position.x=.2+Math.sin(t*5+p)*.04; kopf.rotation.z=-Math.max(0,Math.sin(t*1.3+p))*.9; }); }
  return { g, kopf, fluegel };
}
/* Reisekoffer, Unterkante bei y */
function gepaeck(par,x,y,z,dreh,farbe,gr){
  const g=gruppe(par,x,y,z), s=gr||1; g.rotation.y=dreh||0; g.scale.setScalar(s);
  box(g,.9,.62,.34,farbe||0x9a5a2a,0,.31,0); [-.28,.28].forEach(v=>box(g,.09,.65,.37,HOLZ3,v,.31,0)); ring(g,.14,.03,EISEN,0,.63,0,Math.PI);
  return g;
}
/* Landschaft, die am Wagenfenster vorbeizieht (kachelbar). o.abend = true: Abendrot */
function fahrtBild(o){
  o=o||{}; return bild(1024,256,g=>{ const v=g.createLinearGradient(0,0,0,170); v.addColorStop(0,o.abend?'#6a6ab0':'#8ccaf4'); v.addColorStop(1,o.abend?'#ffc488':'#e4f6ff'); g.fillStyle=v; g.fillRect(0,0,1024,256);
    const mal=(dx)=>{ g.fillStyle='rgba(255,255,255,.85)'; [[140,50,50],[180,44,34],[560,70,44],[860,36,38]].forEach(([x,y,r])=>{ g.beginPath(); g.ellipse(x+dx,y,r,r*.42,0,0,7); g.fill(); }); };
    mal(0); mal(-1024);
    const huegel=(farbe,y,hub,n)=>{ g.fillStyle=farbe; g.beginPath(); g.moveTo(0,256); for(let x=0;x<=1024;x+=8) g.lineTo(x,y+Math.sin(x/1024*Math.PI*2*n)*hub); g.lineTo(1024,256); g.fill(); };
    huegel(o.abend?'#6a8a6a':'#8cc468',150,18,3); huegel(o.abend?'#4c7a48':'#64a844',188,12,2);
    for(let i=0;i<16;i++){ const x=30+i*63, y=178+((i*37)%30); if(i%5===3){ g.fillStyle='#f4e4c8'; g.fillRect(x-18,y-8,36,28); g.fillStyle='#b8402c'; g.beginPath(); g.moveTo(x-23,y-8); g.lineTo(x,y-28); g.lineTo(x+23,y-8); g.fill(); g.fillStyle='#4a7ab0'; g.fillRect(x-10,y,8,9); g.fillRect(x+4,y,8,9); }
      else { g.fillStyle='#6a4a28'; g.fillRect(x-3,y,6,22); g.fillStyle=i%2?'#2f6e30':'#468a38'; g.beginPath(); g.arc(x,y-4,15+(i%3)*4,0,7); g.fill(); } }
    g.fillStyle='#8a7a62'; g.fillRect(0,232,1024,24); g.fillStyle='#6a4a30'; for(let x=0;x<1024;x+=32){ g.fillRect(x,218,6,24); } g.fillRect(0,222,1024,5); });
}
/* Wagenfenster mit vorbeiziehender Landschaft, Mitte bei (x,y,z), Blick nach +z (dreh für Seitenwände). o: { w (3), h (1.7), tempo (.06; 0 = steht), rahmen, abend, versatz } */
function zugfenster(k,par,x,y,z,dreh,o){
  o=o||{}; const w=o.w||3, h=o.h||1.7, F=o.rahmen===undefined?METALL:o.rahmen, f=gruppe(par,x,y,z); f.rotation.y=dreh||0;
  const t=fahrtBild(o); t.wrapS=THREE.RepeatWrapping; t.repeat.set(w/h/4,1); t.offset.x=o.versatz||0;
  const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),basis(0xffffff,{map:t})); m.position.z=.05; f.add(m);
  [-1,1].forEach(s=>{ box(f,.16,h+.3,.18,F,s*(w/2+.07),0,.09); box(f,w+.3,.16,.18,F,0,s*(h/2+.07),.09); }); box(f,.07,h,.09,F,0,0,.09);
  verschmelze(f);
  const tempo=o.tempo===undefined?.06:o.tempo; if(k&&k.anim&&tempo) k.anim.push((zeit)=>{ t.offset.x=((o.versatz||0)+zeit*tempo)%1; });
  return f;
}
return { ROT, ROT2, WEISS, CREME, GELB, ORANGE, BLAU, GRUEN, SCHWARZ, GUMMI, METALL, METALL2, EISEN, GOLD, HOLZ, HOLZ2, HOLZ3, HELLHOLZ, ERDE, ERDE2, STROH, STROH2, STEIN, STEIN2, LAUB, LAUB2, LAUB3, RINDE, GLAS, HAUT,
  dielenBild, bretterBild, pflasterBild, kornBild, ziegelBild, fliesenBild, putzBild, tafel, mauer, huelle, zahlenschloss, viele, sparsam, laubbaum, busch, wiesenschmuck, vogel, freiluft, mensch, gleis, radsatz, wagen, lok, taube, gepaeck, fahrtBild, zugfenster };
})();

/* Raum 1: Die Bahnhofshalle. Hohe, helle Halle mit Sandsteinwänden, grünen Eisenbogen und großen Fenstern,
   durch die man den wartenden Zug am Bahnsteig sieht. Fliesenboden mit rundem Bodenbild in der Mitte.
   Gegenstände 1 bis 8 wie im 2D-Szenario, 9 und 10 sind neu.
   Ausgang: die Bahnsteigschranke rechts hinten; die Schlagbäume heben sich, dahinter Bahnsteig und Zugtür. */
RAEUME3D.bahnhof[0] = (function(){
const { ROT, ROT2, WEISS, CREME, GELB, ORANGE, BLAU, GRUEN, SCHWARZ, METALL, METALL2, EISEN, GOLD, HOLZ, HOLZ2, HOLZ3, HELLHOLZ, LAUB, LAUB2, LAUB3, GLAS } = BF;
const B=36, T=27, H=6.4, HINTEN=-13.5;
const AX=10;                     /* Mitte der Bahnsteigschranke */
const IRON=0x2f6a60, IRON2=0x1f4a44, SAND=0xe6d4ae, SAND2=0xc8ae82, NACHTBLAU=0x1e3560, HELLBLAU=0x9ad4f0, MESSING=0xd8a830;
/* Fenster der Rückwand: [x links, x rechts] */
const FENSTER=[[-15.8,-10.1],[-3.5,1.5],[13.4,16.9]];

const hell=m=>{ m.castShadow=false; return m; };
const vorn=m=>{ m.rotation.x=Math.PI/2; return m; };    /* Walze nach vorn legen */
const quer=m=>{ m.rotation.z=Math.PI/2; return m; };    /* Walze entlang x */
const flachRing=m=>{ m.rotation.x=Math.PI/2; return m; };
const ohneSchatten=g=>g.traverse(m=>{ if(m.isMesh) m.castShadow=false; });
const gedreht=(par,x,y,z,dreh)=>{ const g=gruppe(par,x,y,z); g.rotation.y=dreh||0; return g; };
const lampeAn=(g,r,c,x,y,z)=>{ const m=ball(g,r,basis(c),x,y,z); m.userData.lebendig=true; return m; };

/* ---------- Bilder ---------- */
function kreisF(g,x,y,r,f){ g.fillStyle=f; g.beginPath(); g.arc(x,y,r,0,7); g.fill(); }
function eck(g,x,y,w,h,f){ g.fillStyle=f; g.fillRect(x,y,w,h); }
/* kleines Zugzeichen auf einem Canvas */
function zugZeichen(g,x,y,s,f,loch){
  eck(g,x-s*.6,y-s*.75,s*1.2,s*1.2,f); kreisF(g,x-s*.35,y-s*.75,s*.25,f); kreisF(g,x+s*.35,y-s*.75,s*.25,f); eck(g,x-s*.35,y-s,s*.7,s*.4,f);
  eck(g,x-s*.4,y-s*.55,s*.8,s*.5,loch); kreisF(g,x-s*.3,y+s*.2,s*.12,loch); kreisF(g,x+s*.3,y+s*.2,s*.12,loch);
  g.strokeStyle=f; g.lineWidth=s*.14; g.beginPath(); g.moveTo(x-s*.35,y+s*.45); g.lineTo(x-s*.65,y+s*.85); g.moveTo(x+s*.35,y+s*.45); g.lineTo(x+s*.65,y+s*.85); g.stroke();
}
/* Aussicht hinter dem Bahnsteig: Morgenhimmel, Hügel, Häuser, Bäume */
function stadtBild(){
  return bild(2048,384,(g)=>{ const v=g.createLinearGradient(0,0,0,260); v.addColorStop(0,'#86c0f2'); v.addColorStop(1,'#fdeccc'); g.fillStyle=v; g.fillRect(0,0,2048,384);
    kreisF(g,1500,100,46,'#fff4b0');
    [[220,80],[620,50],[1080,96],[1800,60]].forEach(([x,y])=>{ [[0,0,40],[42,-12,34],[82,4,30],[-40,8,26]].forEach(([a,b,r])=>kreisF(g,x+a,y+b,r,'rgba(255,255,255,.9)')); });
    g.fillStyle='#9cc888'; g.beginPath(); g.moveTo(0,384); for(let x=0;x<=2048;x+=16) g.lineTo(x,220+Math.sin(x/190)*34+Math.sin(x/71)*10); g.lineTo(2048,384); g.fill();
    const F=['#f2d8b0','#e8a890','#f6ecd8','#c8d8e8','#f0c870'];
    for(let i=0;i<24;i++){ const x=20+i*86+(i%3)*9, w=54+(i%4)*8, h=56+((i*37)%52), y=330-h;
      eck(g,x,y,w,h,F[i%5]); g.fillStyle=i%2?'#a8483a':'#6a6e82'; g.beginPath(); g.moveTo(x-8,y); g.lineTo(x+w/2,y-30); g.lineTo(x+w+8,y); g.fill();
      for(let a=x+9;a<x+w-14;a+=20) for(let b=y+10;b<y+h-16;b+=24) eck(g,a,b,10,13,'#4a7ab0'); }
    for(let i=0;i<40;i++){ const x=i*53+(i%5)*7; kreisF(g,x,338+(i%3)*6,18+(i%4)*5,i%2?'#4c8a3c':'#66a448'); }
    eck(g,0,348,2048,36,'#6a9a48'); });
}
/* weicher Lichtfleck vor einem Fenster */
function strahlBild(){
  return bild(64,256,(g)=>{ const v=g.createLinearGradient(0,0,0,256); v.addColorStop(0,'rgba(255,244,190,.34)'); v.addColorStop(1,'rgba(255,244,190,0)'); g.fillStyle=v; g.fillRect(8,0,48,256); g.fillStyle='rgba(255,244,190,.08)'; g.fillRect(2,0,60,170); });
}
/* rundes Bodenbild: Windrose aus Fliesen */
function roseBild(){
  return bild(512,512,(g)=>{ kreisF(g,256,256,254,'#2f6a60'); kreisF(g,256,256,234,'#f2e2c0'); kreisF(g,256,256,214,'#c8704a'); kreisF(g,256,256,196,'#f4e8cc');
    const zacke=(a,l,br,f1,f2)=>{ const P=(w,r)=>[256+Math.cos(w)*r,256+Math.sin(w)*r];
      [[-1,f1],[1,f2]].forEach(([s,f])=>{ g.fillStyle=f; g.beginPath(); g.moveTo(256,256); g.lineTo(...P(a+s*br,l*.34)); g.lineTo(...P(a,l)); g.closePath(); g.fill(); }); };
    for(let i=0;i<4;i++) zacke(i*Math.PI/2+Math.PI/4,150,.55,'#d8a840','#e8c470');
    for(let i=0;i<4;i++) zacke(i*Math.PI/2,194,.42,'#2f6a60','#4a9080');
    kreisF(g,256,256,34,'#c8704a'); kreisF(g,256,256,18,'#f2e2c0');
    for(let i=0;i<32;i++){ const a=i*Math.PI/16; kreisF(g,256+Math.cos(a)*224,256+Math.sin(a)*224,5,'#2f6a60'); } });
}
function fahrplanBild(){
  return bild(768,432,(g)=>{ eck(g,0,0,768,432,'#14243c'); eck(g,0,0,768,78,'#f2c14e');
    zugZeichen(g,80,42,28,'#14243c','#f2c14e'); [250,470,660].forEach((x,i)=>{ if(i===0){ kreisF(g,x,39,26,'#14243c'); g.strokeStyle='#f2c14e'; g.lineWidth=5; g.beginPath(); g.moveTo(x,22); g.lineTo(x,39); g.lineTo(x+13,46); g.stroke(); } else if(i===1){ eck(g,x-40,32,64,14,'#14243c'); g.beginPath(); g.fillStyle='#14243c'; g.moveTo(x+18,18); g.lineTo(x+46,39); g.lineTo(x+18,60); g.fill(); } else { eck(g,x-34,18,68,42,'#14243c'); eck(g,x-6,26,12,26,'#f2c14e'); } });
    const zeit=['08:05','08:20','08:42','09:10','09:35','10:00'];
    zeit.forEach((z,k)=>{ const y=96+k*55; eck(g,14,y,740,44,k%2?'#1c3050':'#223a60');
      g.fillStyle='#ffffff'; g.font='700 34px Andika, Arial, sans-serif'; g.textBaseline='middle'; g.fillText(z,32,y+23);
      eck(g,190,y+14,170+(k*53)%150,16,'#9ec8f0'); eck(g,540,y+14,50,16,['#e86a50','#8fe08f','#f2c14e'][k%3]);
      g.fillStyle='#f2c14e'; g.fillText(String(1+(k*3)%5),655,y+23); zugZeichen(g,720,y+22,15,'#ffffff','#14243c'); }); });
}
function gleisBild(){
  return bild(768,480,(g)=>{ eck(g,0,0,768,480,'#fbf6e6'); eck(g,0,0,768,64,'#2e6cb0'); zugZeichen(g,60,34,24,'#ffffff','#2e6cb0'); eck(g,120,26,230,12,'#ffffff');
    const Y=[130,220,310,400];
    Y.forEach((y,i)=>{ eck(g,90,y-52,570,22,'#c8c0a8'); kreisF(g,46,y-12,27,'#2e6cb0'); g.fillStyle='#ffffff'; g.font='700 34px Andika, Arial, sans-serif'; g.textAlign='center'; g.textBaseline='middle'; g.fillText(String(i+1),46,y-11);
      g.strokeStyle='#2a2a34'; g.lineWidth=5; g.beginPath(); g.moveTo(90,y-12); g.lineTo(740,y-12); g.moveTo(90,y+8); g.lineTo(740,y+8); g.stroke();
      g.lineWidth=3; g.beginPath(); for(let x=96;x<740;x+=22){ g.moveTo(x,y-17); g.lineTo(x,y+13); } g.stroke(); });
    g.strokeStyle='#2a2a34'; g.lineWidth=7; g.beginPath(); g.moveTo(250,128); g.bezierCurveTo(330,128,310,218,400,218); g.moveTo(480,308); g.bezierCurveTo(560,308,540,398,630,398); g.stroke();
    [[160,120,'#c8362a'],[500,210,'#3a9448'],[220,300,'#ee7c22']].forEach(([x,y,f])=>{ eck(g,x,y-18,110,30,f); [12,44,76].forEach(a=>eck(g,x+a,y-12,20,12,'#e8f6ff')); }); });
}
function automatBild(){
  return bild(384,288,(g)=>{ eck(g,0,0,384,288,'#d4f2fa'); eck(g,0,0,384,58,'#1e5a90'); zugZeichen(g,44,30,22,'#ffffff','#1e5a90'); eck(g,92,22,190,14,'#ffffff');
    [['#e8584a',16,74],['#3aa858',140,74],['#f2b830',264,74],['#8a6ad0',16,176],['#ee7c22',140,176],['#2e86c1',264,176]].forEach(([f,x,y],i)=>{ eck(g,x,y,104,88,f);
      eck(g,x+16,y+22,72,40,'#ffffff'); kreisF(g,x+16,y+42,8,f); kreisF(g,x+88,y+42,8,f); g.fillStyle=f; g.font='700 30px Andika, Arial, sans-serif'; g.textAlign='center'; g.textBaseline='middle'; g.fillText(String(i+1),x+52,y+43); }); });
}
function zeitungsBild(n){
  return bild(192,240,(g)=>{ eck(g,0,0,192,240,'#f8f6ec'); eck(g,12,10,168,34,['#22262e','#a8281c','#1e4a80'][n%3]);
    eck(g,12,54,168,92,['#8cc4e8','#f2c878','#a8d890'][n%3]);
    if(n%3===0){ kreisF(g,56,86,16,'#fff2a0'); g.fillStyle='#5a8a5a'; g.beginPath(); g.moveTo(12,146); g.lineTo(80,90); g.lineTo(130,128); g.lineTo(180,100); g.lineTo(180,146); g.fill(); }
    else if(n%3===1) zugZeichen(g,96,102,34,'#a8402c','#f2c878');
    else { kreisF(g,96,100,28,'#c86a3a'); kreisF(g,76,76,12,'#c86a3a'); kreisF(g,116,76,12,'#c86a3a'); kreisF(g,86,96,4,'#201008'); kreisF(g,106,96,4,'#201008'); }
    for(let y=160;y<228;y+=14){ eck(g,12,y,76,5,'#7a7a82'); eck(g,104,y,60+(y%28),5,'#7a7a82'); } });
}
/* gerahmte Reisebilder an den Seitenwänden */
function reiseBild(art){
  return bild(384,288,(g)=>{ const v=g.createLinearGradient(0,0,0,200); v.addColorStop(0,'#78c0f0'); v.addColorStop(1,'#e8f8ff'); g.fillStyle=v; g.fillRect(0,0,384,288); kreisF(g,312,64,32,'#ffe060');
    if(art===0){ eck(g,0,170,384,70,'#2a8ac0'); eck(g,0,232,384,56,'#f0d898'); for(let x=20;x<380;x+=60) eck(g,x,190+(x%3)*7,30,4,'#bfe8f8');
      g.fillStyle='#ffffff'; g.beginPath(); g.moveTo(150,170); g.lineTo(150,76); g.lineTo(214,166); g.fill(); eck(g,112,170,130,18,'#c8362a'); }
    else if(art===1){ const berg=(x,w,h)=>{ g.fillStyle='#7a8aa8'; g.beginPath(); g.moveTo(x-w,230); g.lineTo(x,230-h); g.lineTo(x+w,230); g.fill(); g.fillStyle='#ffffff'; g.beginPath(); g.moveTo(x-w*.3,230-h*.7); g.lineTo(x,230-h); g.lineTo(x+w*.3,230-h*.7); g.fill(); };
      berg(100,130,160); berg(262,140,190); eck(g,0,220,384,68,'#58a048'); [40,90,300,344].forEach(x=>{ kreisF(g,x,226,22,'#2f6e30'); }); }
    else { eck(g,0,200,384,88,'#2a8ac0'); eck(g,60,190,180,40,'#8a7a62'); g.fillStyle='#ffffff'; g.beginPath(); g.moveTo(120,196); g.lineTo(134,60); g.lineTo(170,60); g.lineTo(184,196); g.fill();
      [90,140].forEach((y,i)=>eck(g,128-i*5,y,48+i*10,24,'#c8362a')); eck(g,132,38,40,24,'#ffe060'); g.fillStyle='#8a2018'; g.beginPath(); g.moveTo(124,40); g.lineTo(152,16); g.lineTo(180,40); g.fill(); } });
}

/* ---------- Rückwand mit Fenstern ---------- */
/* flache Zwickel über einem Rechteck-Loch, damit oben ein Bogen entsteht (Loch von x1 bis x2, Bogen von y0 bis y1) */
function zwickel(par,x1,x2,y0,y1){
  const cx=(x1+x2)/2, a=(x2-x1)/2, b=y1-y0;
  [-1,1].forEach(v=>{ const s=new THREE.Shape(); s.moveTo(cx+v*a,y0); s.lineTo(cx+v*a,y1+.02); s.lineTo(cx,y1+.02);
    for(let i=1;i<=12;i++){ const w=Math.PI/2*(1-i/12); s.lineTo(cx+v*a*Math.cos(w),y0+b*Math.sin(w)); }
    const q=new THREE.Mesh(new THREE.ShapeGeometry(s),mat(SAND,{side:THREE.DoubleSide})); q.position.set(0,0,HINTEN-.02); q.receiveShadow=true; par.add(q); });
  /* Eisenbogen */
  let alt=null;
  for(let i=0;i<=16;i++){ const w=Math.PI*i/16, p=[cx-a*Math.cos(w),y0+b*Math.sin(w),HINTEN+.06]; if(alt) strich(par,alt,p,.11,IRON); alt=p; }
  ball(par,.2,MESSING,cx,y1+.02,HINTEN+.12);
}
function rueckwand(k,hinten){
  const tex=BF.ziegelBild([232,212,176],'#c4aa80'), w=gruppe(hinten,0,0,0);
  const loecher=[FENSTER[0],FENSTER[1],[AX-2.4,AX+2.4],FENSTER[2]];
  let links=-18.5;
  loecher.forEach(([x1,x2])=>{ BF.mauer(w,tex,x1-links,H,.5,(links+x1)/2,H/2,HINTEN-.25); links=x2; });
  BF.mauer(w,tex,18.5-links,H,.5,(links+18.5)/2,H/2,HINTEN-.25);
  const fest=gruppe(w,0,0,0);
  loecher.forEach(([x1,x2],i)=>{ const br=x2-x1, cx=(x1+x2)/2, tuer=i===2;
    BF.mauer(w,tex,br,H-5.4,.5,cx,5.4+(H-5.4)/2,HINTEN-.25);
    zwickel(fest,x1,x2,tuer?4.3:3.9,5.4);
    [x1,x2].forEach(x=>{ box(fest,.2,tuer?4.4:3.1,.22,IRON,x,tuer?2.2:2.45,HINTEN+.04); });
    if(!tuer){ /* Brüstung mit Fensterbank und feinen Sprossen */
      box(fest,br,.9,.5,IRON,cx,.45,HINTEN-.25); box(fest,br+.3,.16,.75,SAND2,cx,.96,HINTEN-.12);
      const n=Math.round(br/1.7); for(let j=1;j<n;j++) box(fest,.07,3.0,.08,IRON,x1+j*br/n,2.5,HINTEN-.1);
      for(let j=0;j<n;j++) box(fest,br/n-.35,.5,.05,IRON2,x1+(j+.5)*br/n,.45,HINTEN+.02);
      box(fest,br,.09,.09,IRON,cx,3.9,HINTEN-.1);
      for(let j=1;j<n;j++) strich(fest,[x1+j*br/n,3.9,HINTEN-.1],[cx+(x1+j*br/n-cx)*.8,3.9+1.5*Math.sqrt(Math.max(0,1-Math.pow((x1+j*br/n-cx)*.8/(br/2),2))),HINTEN-.1],.035,IRON);
    } });
  box(fest,B+1,.2,.2,IRON,0,5.85,HINTEN+.08);
  for(let x=-17.4;x<18;x+=1.45) ball(fest,.09,MESSING,x,5.85,HINTEN+.2);
  verschmelze(fest); ohneSchatten(w);
}

/* ---------- Draußen: Bahnsteig, Gleis und der wartende Zug ---------- */
function draussen(k,hinten){
  const g=gruppe(hinten,0,0,0);
  /* Bahnsteig */
  hell(box(g,56,.04,4.35,0xcfc6b2,0,-.025,HINTEN-2.15));
  hell(box(g,56,.03,.22,GELB,0,.005,HINTEN-3.55)); hell(box(g,56,.05,.18,WEISS,0,.01,HINTEN-3.98));
  for(let x=-26;x<=26;x+=2.2) hell(box(g,.05,.02,3.3,0xb0a690,x,.0,HINTEN-1.9));
  /* Wiese hinter dem Gleis */
  hell(box(g,60,.03,4.6,0x78a850,0,-.03,-22.6));
  /* Laternen auf dem Bahnsteig */
  [-17,-6.8,6.6,13.8].forEach(x=>{ walze(g,.08,3.4,IRON2,x,1.7,-16.6); box(g,.42,.5,.42,basis(0xfff2b8),x,3.55,-16.6); kegel(g,.42,.28,IRON2,x,3.95,-16.6); });
  verschmelze(g);
  BF.gleis(hinten,-28,28,-19.2,0);
  /* wartender Zug: Lok links (Front nach links), drei Wagen; eine Wagentür liegt genau hinter der Schranke */
  const zug=gruppe(hinten,0,0,0);
  const teile=[BF.lok(zug,-11.6,0,-19.2,{ farbe:ROT }),
    BF.wagen(zug,-3.8,0,-19.2,{ farbe:0x2f7a6a, laenge:8 }), BF.wagen(zug,4.7,0,-19.2,{ farbe:ROT, laenge:8 }), BF.wagen(zug,13.45,0,-19.2,{ farbe:0x2f7a6a, laenge:8.4 }), BF.wagen(zug,22.4,0,-19.2,{ farbe:ROT, laenge:8.4 })];
  teile[0].g.rotation.y=Math.PI;
  /* der Zug steht: alles zu wenigen Körpern zusammenfassen */
  teile.forEach(t=>{ t.g.userData.lebendig=false; t.raeder.forEach(r=>{ r.userData.lebendig=false; }); });
  verschmelze(zug); ohneSchatten(zug);
  /* Aussicht */
  const himmel=new THREE.Mesh(new THREE.PlaneGeometry(76,12),basis(0xffffff,{map:stadtBild()})); himmel.position.set(0,5.4,-25); hinten.add(himmel);
  /* Zugführerin mit Mütze winkt am Bahnsteig */
  BF.mensch(k,hinten,12.35,-16.5,-.25,{ haut:2, hemd:NACHTBLAU, hose:0x16223c, muetze:ROT, phase:1.2 });
  /* Taube und fliegende Vögel */
  const t=BF.taube(k,hinten,-1.4,0,-15.4,.4,{ phase:2 });
  laeufer(k,t.g,[[-3,-15.2],[.4,-15.8],[1,-14.9],[-1.8,-14.7]],.5,1,9);
  [0,1].forEach(i=>{ const v=BF.vogel(hinten,0,4,-22.5,0,i?0xf4f4f0:0x4a78b8,i?0xffffff:0xf4b860); v.g.scale.setScalar(1.5);
    k.anim.push(z=>{ const u=((z*(1.6+i*.5)+i*19)%48)-24; v.g.position.set(u,3.6+i*.7+Math.sin(z*2+i*3)*.3,-22.5); v.fluegel.forEach((f,j)=>f.rotation.x=(j?-1:1)*Math.sin(z*11+i)*.9); }); });
}

/* ---------- Ausgang: Bahnsteigschranke ---------- */
function baueSchranke(k,sc,hinten){
  const z=HINTEN+.28;
  /* Pfosten links mit Zahlenschloss, Auflage rechts */
  const fest=gruppe(hinten,0,0,0);
  box(fest,1.45,2.9,.6,IRON,7.35,1.45,z); box(fest,1.65,.22,.75,MESSING,7.35,2.99,z); box(fest,1.65,.24,.75,IRON2,7.35,.12,z);
  box(fest,1.2,1.3,.06,NACHTBLAU,7.35,1.95,z+.31); ring(fest,.2,.05,EISEN,7.35,3.45,z); walze(fest,.07,.35,EISEN,7.35,3.22,z);
  box(fest,.5,2.0,.5,IRON,12.55,1.0,z); box(fest,.65,.2,.65,MESSING,12.55,2.05,z);
  [.68,1.4].forEach(y=>box(fest,.4,.12,.55,EISEN,12.2,y-.24,z+.18));
  /* Schild über der Schranke: Zug und Pfeil */
  const tafel=bild(512,160,(g)=>{ eck(g,0,0,512,160,'#1e5a90'); g.strokeStyle='#ffffff'; g.lineWidth=10; g.strokeRect(8,8,496,144); zugZeichen(g,150,82,52,'#ffffff','#1e5a90'); eck(g,330,68,46,60,'#ffffff'); g.fillStyle='#ffffff'; g.beginPath(); g.moveTo(296,76); g.lineTo(353,22); g.lineTo(410,76); g.fill(); });
  const s=new THREE.Mesh(new THREE.PlaneGeometry(3.0,.94),basis(0xffffff,{map:tafel})); s.position.set(AX,4.55,HINTEN+.2); fest.add(s);
  [-1.1,1.1].forEach(a=>strich(fest,[AX+a,5.0,HINTEN+.17],[AX+a,5.4,HINTEN+.1],.035,EISEN));
  /* Zahlenschloss groß am Pfosten */
  const schloss=BF.zahlenschloss(fest,7.35,1.82,z+.45); schloss.scale.setScalar(1.25);
  verschmelze(fest);
  /* zwei rot-weiße Schlagbäume, drehen sich um den Pfosten nach oben */
  const arme=[[8.2,1.4,9,z+.38],[8.72,.68,8,z+.3]].map(([ax,y,n,az])=>{ const a=gruppe(hinten,ax,y,az); a.userData.lebendig=true;
    for(let i=0;i<n;i++) box(a,.47,.28,.17,i%2?WEISS:ROT,.235+i*.47,0,0);
    ball(a,.17,ROT2,n*.47+.06,0,0); vorn(walze(a,.24,.3,MESSING,0,0,0)); verschmelze(a); return a; });
  const rot=lampeAn(hinten,.19,0xff3a2a,7.35,3.6,z+.1), gruen=lampeAn(hinten,.19,0x3aff6a,7.35,3.6,z+.1);
  gruen.visible=false;
  const glanz=schein(hinten,'rgba(255,225,110,.35)',7.35,1.9,z+.75,1.5);
  k.kasten(AX,-13.15,4.9,.8); /* geschlossene Schranke: beim Öffnen läuft die Figur ohne Wegsuche hindurch */
  k.kasten(7.35,-13.15,1.6,.8); k.kasten(12.55,-13.15,.7,.8);
  return ausgang(k,{ name:'Bahnsteigschranke', einfach:'Schranke', steh:[AX,-11.2], durch:[AX,-16.1],
    treffer:{x:AX-.4,y:1.9,z:-12.95,b:5.8,h:3.6,t:.9}, schildOben:[AX,4.0,-12.0], glanz:[8.2,1.4,-12.4], losNach:1.6, blick:{pitch:.52,zoom:1.05},
    bewege:(auf)=>{ const a=Math.max(0,Math.min(1,(auf-.05)/.88)), w=1.5*a*a*(3-2*a); arme.forEach(q=>q.rotation.z=w); rot.visible=auf<.5; gruen.visible=auf>=.5; glanz.visible=auf<.05; } });
}

/* ---------- Wandschmuck ---------- */
function wandlampe(par,x,y,z,dreh){
  const g=gedreht(par,x,y,z,dreh);
  box(g,.3,.5,.08,MESSING,0,0,.05); strich(g,[0,0,.08],[0,.2,.45],.045,IRON2); kegel(g,.22,.16,IRON2,0,.58,.45);
  ball(g,.25,basis(0xfff0b8),0,.3,.45); ball(g,.07,MESSING,0,.02,.45);
  schein(g,'rgba(255,220,140,.45)',0,.3,.6,1.5); verschmelze(g);
}
function hochfenster(par,x,y,z,dreh){
  const g=gedreht(par,x,y,z,dreh);
  const t=bild(128,192,(c)=>{ const v=c.createLinearGradient(0,0,0,192); v.addColorStop(0,'#8cc8f4'); v.addColorStop(1,'#fff2d0'); c.fillStyle=v; c.fillRect(0,0,128,192); [[40,60,22],[66,52,18],[90,64,16]].forEach(([a,b,r])=>kreisF(c,a,b,r,'rgba(255,255,255,.9)')); });
  const m=new THREE.Mesh(new THREE.PlaneGeometry(2.1,2.5),basis(0xffffff,{map:t})); m.position.z=.06; g.add(m);
  [-1.1,0,1.1].forEach(a=>box(g,a?.18:.08,2.5,.12,IRON,a,0,.08)); [-1.3,.35].forEach((b,i)=>box(g,2.38,i?.08:.18,.14,IRON,0,b,.1));
  ring(g,1.1,.1,IRON,0,1.25,.1,Math.PI).scale.y=.6; const bg=new THREE.Mesh(new THREE.CircleGeometry(1.08,20,0,Math.PI),basis(0xa8d4f4)); bg.position.set(0,1.25,.06); bg.scale.y=.6; g.add(bg);
  strich(g,[0,1.25,.1],[0,1.9,.1],.04,IRON);
  verschmelze(g);
}
function reiseRahmen(par,x,y,z,dreh,art){
  const g=gedreht(par,x,y,z,dreh);
  box(g,2.9,2.25,.1,MESSING,0,0,.06); BF.tafel(g,reiseBild(art),2.6,1.95,0,0,.13);
  verschmelze(g);
}

/* ---------- Deko am Boden (nichts davon ist ein Gegenstand) ---------- */
function palme(par,x,z,s){
  const g=gruppe(par,x,0,z); g.scale.setScalar(s||1);
  rohr(g,.6,.44,.75,0xc0643a,0,.38,0,16); flachRing(ring(g,.6,.08,MESSING,0,.76,0)); walze(g,.55,.05,0x5a3a20,0,.74,0);
  strich(g,[0,.7,0],[.08,2.1,0],.11,0x8a6a3a); [1.0,1.3,1.6,1.9].forEach(y=>flachRing(ring(g,.12,.035,HOLZ3,(y-.7)*.055,y,0)));
  for(let i=0;i<8;i++){ const a=i*Math.PI/4, bl=gruppe(g,.08,2.15,0); bl.rotation.y=a;
    const m1=ball(bl,.34,i%2?LAUB:LAUB2,.36,.14,0,1.4,.18,.65); m1.rotation.z=.4; const m2=ball(bl,.28,i%2?LAUB2:LAUB3,.95,.1,0,1.4,.15,.55); m2.rotation.z=-.4; }
  ball(g,.24,LAUB3,.08,2.2,0);
  BF.sparsam(g);
}
function heckenkasten(par,x,z,laenge,dreh){
  const g=gedreht(par,x,0,z,dreh);
  box(g,laenge,.55,.8,IRON,0,.28,0); box(g,laenge+.15,.12,.95,MESSING,0,.58,0);
  const n=Math.round(laenge/.55); for(let i=0;i<n;i++){ const a=-laenge/2+(i+.5)*laenge/n; ball(g,.36,[LAUB,LAUB2,LAUB3][i%3],a,.82+(i%2)*.08,0,1,.95,1); }
  BF.sparsam(g);
}
function eimer(par,x,z,farbe){
  const g=gruppe(par,x,0,z);
  rohr(g,.42,.36,.95,farbe,0,.5,0,14); walze(g,.46,.14,METALL2,0,1.02,0); walze(g,.27,.03,SCHWARZ,0,1.1,0); [.28,.72].forEach(y=>flachRing(ring(g,.41,.03,METALL,0,y,0)));
  verschmelze(g);
}
function saeuleEisen(k,x,z){
  const g=gruppe(k.scene,x,0,z);
  rohr(g,.4,.5,.5,IRON2,0,.25,0,14); rohr(g,.2,.27,5.4,IRON,0,3.2,0,14); [.6,1.5,5.2].forEach(y=>flachRing(ring(g,.28,.07,MESSING,0,y,0)));
  rohr(g,.5,.22,.45,IRON2,0,6.1,0,14);
  [0,1,2,3].forEach(i=>{ const a=i*Math.PI/2+.785; strich(g,[0,5.2,0],[Math.cos(a)*.9,6.25,Math.sin(a)*.9],.07,IRON); });
  verschmelze(g); k.kreis(x,z,.45); k.verdecker(g,x,z,.45);
}
function absperrung(k,par,x,z1,z2){
  const g=gruppe(par,x,0,0);
  [z1,z2].forEach(z=>{ walze(g,.28,.09,IRON2,0,.05,z); walze(g,.07,1.05,MESSING,0,.56,z); ball(g,.13,MESSING,0,1.14,z); });
  const m=(z1+z2)/2; strich(g,[0,1.02,z1],[0,.82,m],.055,ROT2); strich(g,[0,.82,m],[0,1.02,z2],.055,ROT2);
  verschmelze(g); k.kasten(x,m,.5,Math.abs(z2-z1)+.4);
}
function klavier(par,x,z,dreh){
  const g=gedreht(par,x,0,z,dreh), F=0x6a2c18;
  box(g,2.6,1.75,.7,F,0,.96,-.15); box(g,2.75,.12,.82,HOLZ3,0,1.89,-.15); box(g,2.6,.16,.55,F,0,.9,.42); box(g,2.35,.06,.36,WEISS,0,1.01,.46);
  for(let i=0;i<16;i++) if(i%7!==2 && i%7!==6) box(g,.07,.05,.22,SCHWARZ,-1.08+i*.147,1.06,.38);
  [-1.2,1.2].forEach(a=>{ box(g,.18,.85,.18,F,a,.43,.56); }); box(g,.9,.55,.04,CREME,0,1.43,.22); [0,1,2].forEach(i=>box(g,.7,.03,.02,SCHWARZ,0,1.3+i*.13,.25));
  box(g,1.1,.14,.55,ROT2,0,.62,1.15); [-.45,.45].forEach(a=>[-.18,.18].forEach(c=>box(g,.1,.55,.1,HOLZ3,a,.28,1.15+c)));
}
function globus(par,x,z){
  const g=gruppe(par,x,0,z);
  rohr(g,.35,.6,.25,HOLZ3,0,.13,0,16); walze(g,.12,.7,HOLZ,0,.55,0); ball(g,.72,0x3a8ad0,0,1.6,0);
  [[.3,.35,.55,.3],[-.5,.1,.42,.26],[.1,-.35,.6,.2],[.55,-.05,-.35,.3],[-.2,.5,-.4,.24],[.62,.2,.15,.22]].forEach(([a,b,c,r])=>{ const l=Math.hypot(a,b,c); ball(g,r,0x5aa844,a/l*.6,1.6+b/l*.6,c/l*.6); });
  const q=ring(g,.82,.045,MESSING,0,1.6,0); q.rotation.z=.4;
  BF.sparsam(g);
}
/* Menschen, die ihre Runden gehen (Blick des Menschen ist +z, laeufer dreht nach +x) */
function geher(k,weg,tempo,start,o){
  const a=gruppe(k.scene,weg[0][0],0,weg[0][1]); a.userData.lebendig=true;
  const m=BF.mensch(k,a,0,0,Math.PI/2,Object.assign({ winkt:false },o));
  if(o.rucksack!==undefined){ ball(m.g,.24,o.rucksack,0,1.02,-.34,1.05,1.3,.75).userData.lebendig=true; }
  laeufer(k,a,weg,tempo,start,7); return a;
}

/* ---------- Raum ---------- */
function baue(k){
  const sc=k.scene;
  /* Seitenwände, Licht und Boden aus der Hülle; die Rückwand mit Fenstern entsteht selbst */
  const stumm=new THREE.Group();
  const h=BF.huelle(Object.assign({},k,{ wand:s=>s==='hinten'?stumm:k.wand(s) }),{ B,T,H, dunkel:0x3a3428, himmelLicht:0xfff6e4, grund:0x8a7a62, staerke:.8, sonne:0xffeac0, sonneStaerke:.4,
    wandBild:BF.ziegelBild([232,212,176],'#c4aa80'), bodenBild:BF.fliesenBild('#ead8b6','#d6b88e','#a89070'), bodenWdh:[B/10,T/10], leiste:IRON2, sockel:1.3, sockelFarbe:IRON });
  const hinten=k.wand('hinten'), links=h.links, rechts=h.rechts;
  rueckwand(k,hinten);
  draussen(k,hinten);
  const tuer=baueSchranke(k,sc,hinten);

  /* ---------- Rückwand innen ---------- */
  const dh=gruppe(hinten,0,0,0);
  [-17.0,2.1,6.2].forEach(x=>wandlampe(dh,x,3.7,HINTEN,0));
  const strahl=strahlBild();
  FENSTER.forEach(([x1,x2])=>{ const m=new THREE.Mesh(new THREE.PlaneGeometry((x2-x1)*1.05,6.5),new THREE.MeshBasicMaterial({map:strahl,transparent:true,depthWrite:false}));
    m.rotation.x=-Math.PI/2; m.position.set((x1+x2)/2+.4,.016,HINTEN+3.4); sc.add(m); });

  /* ---------- Seitenwände ---------- */
  [[links,-1],[rechts,1]].forEach(([wand,v])=>{ const g=gruppe(wand,0,0,0), X=v*B/2, D=-v*Math.PI/2;
    [-9.2,-1.4,6.6].forEach(z=>hochfenster(g,X,3.35,z,D));
    reiseRahmen(g,X,3.4,-5.3,D,v<0?0:1); reiseRahmen(g,X,3.4,2.6,D,v<0?2:0); reiseRahmen(g,X,3.4,10.6,D,v<0?1:2);
    [-12.4,12.8].forEach(z=>wandlampe(g,X,3.6,z,D));
    const p=gruppe(g,0,0,0); [-7.2,.6,8.6].forEach(z=>{ box(p,.22,H,.5,IRON,X-v*.1,H/2,z); box(p,.34,.25,.7,MESSING,X-v*.14,5.3,z); }); box(p,.2,.2,T,IRON,X-v*.1,5.85,0); verschmelze(p);
    ohneSchatten(g); });
  ohneSchatten(dh);

  /* ---------- Boden: rundes Bodenbild, Streifen und Pfeile zur Schranke ---------- */
  const rose=new THREE.Mesh(new THREE.CircleGeometry(3.9,48),new THREE.MeshLambertMaterial({map:roseBild()})); rose.rotation.x=-Math.PI/2; rose.position.set(.2,.014,.6); rose.receiveShadow=true; sc.add(rose);
  const bd=gruppe(sc,0,0,0);
  [-10.2,10.6].forEach(z=>{ hell(box(bd,33,.012,.28,IRON,0,.008,z)); hell(box(bd,33,.012,.1,0xc8704a,0,.008,z+(z<0?.34:-.34))); });
  [-16.5,16.5].forEach(x=>hell(box(bd,.28,.012,20.8,IRON,x,.009,.2)));
  [-8.0,-6.6,-5.2].forEach(z=>[-1,1].forEach(v=>{ const p=hell(box(bd,.85,.014,.22,GELB,AX+v*.3,.018,z)); p.rotation.y=-v*.7; }));
  for(let x=-14.8;x<=15;x+=3.7) [-10.2,10.6].forEach(z=>{ const q=hell(box(bd,.42,.016,.42,MESSING,x,.012,z)); q.rotation.y=Math.PI/4; });
  verschmelze(bd);

  /* ---------- Deko am Boden ---------- */
  const v=gruppe(sc,0,0,0);
  palme(v,-17.0,-12.4,1.1); k.kreis(-17.0,-12.4,.75);
  heckenkasten(v,-12.9,-12.85,4.2,0); k.kasten(-12.9,-12.85,4.4,1.0);
  heckenkasten(v,-1.0,-12.85,3.4,0); k.kasten(-1.0,-12.85,3.6,1.0);
  heckenkasten(v,15.2,-12.85,2.6,0); k.kasten(15.2,-12.85,2.8,1.0);
  palme(v,17.1,-10.4,1); k.kreis(17.1,-10.4,.7);
  eimer(v,1.4,-12.8,0x3a74c0); k.kreis(1.4,-12.8,.45);
  absperrung(k,sc,6.2,-12.0,-10.6); absperrung(k,sc,13.35,-12.0,-10.6);
  /* links */
  palme(v,-17.0,-2.6,1.15); k.kreis(-17.0,-2.6,.75);
  eimer(v,-17.2,-8.4,GRUEN); eimer(v,-17.2,-7.3,GELB); k.kasten(-17.2,-7.85,1.0,2.1);
  globus(v,-16.6,8.2); k.kreis(-16.6,8.2,.85);
  heckenkasten(v,-17.25,11.2,3.0,Math.PI/2); k.kasten(-17.25,11.2,1.0,3.2);
  /* rechts */
  palme(v,17.0,-1.6,1.1); k.kreis(17.0,-1.6,.75);
  klavier(v,16.75,8.4,-Math.PI/2); k.kasten(16.35,8.4,2.4,2.9);
  palme(v,17.1,12.3,.9); k.kreis(17.1,12.3,.65);
  /* vorn und Mitte (niedrig) */
  heckenkasten(v,-11.5,12.5,3.6,0); k.kasten(-11.5,12.5,3.8,1.0);
  heckenkasten(v,-2.4,12.5,3.6,0); k.kasten(-2.4,12.5,3.8,1.0);
  heckenkasten(v,6.6,12.5,3.6,0); k.kasten(6.6,12.5,3.8,1.0);
  heckenkasten(v,13.2,12.5,3.0,0); k.kasten(13.2,12.5,3.2,1.0);
  palme(v,-10.6,8.8,.95); k.kreis(-10.6,8.8,.7);
  palme(v,10.9,9.0,.95); k.kreis(10.9,9.0,.7);
  eimer(v,-16.5,4.4,ROT); k.kreis(-16.5,4.4,.5);
  verschmelze(v);
  saeuleEisen(k,-9.2,1.4); saeuleEisen(k,15.6,-8.0);

  /* ---------- Licht ---------- */
  flacker(k,-12.8,4.2,-10.4,0xffe0a0,.22,13); flacker(k,-1,4.2,-10.4,0xffe0a0,.22,13);
  flacker(k,-14,3.8,4.0,0xffd890,.18,12); flacker(k,14,3.8,2.0,0xffd890,.18,12);

  /* ---------- Reisende und Tauben (nicht fest) ---------- */
  geher(k,[[-1.6,-8.9],[6.0,-8.7],[5.4,-7.2],[-1.2,-7.4]],1.1,0,{ haut:0, hemd:0x8a5ac0, hose:0x2a3a5a, hut:true, rucksack:ORANGE });
  geher(k,[[10.4,.6],[11.8,1.8],[11.6,6.6],[9.8,6.4],[10.0,2.0]],.9,4,{ haut:1, hemd:0x2f8a6a, hose:0x4a3a2a, rucksack:ROT2 });
  const kind=geher(k,[[-2.6,5.4],[3.0,6.2],[2.6,9.2],[-2.4,8.6]],.8,7,{ haut:3, hemd:GELB, hose:BLAU, gr:.85 });
  const ballon=gruppe(kind,0,0,.35); ballon.userData.lebendig=true; strich(ballon,[0,1.0,0],[-.2,2.5,0],.012,SCHWARZ); ball(ballon,.34,ROT,-.22,2.85,0,1,1.2,1); kegel(ballon,.08,.12,ROT2,-.2,2.44,0);
  k.anim.push(t=>{ ballon.rotation.z=Math.sin(t*1.7)*.08; });
  [ [[[-3.2,.4],[-1.0,2.4],[-3.6,3.0]],.55,0,0x8c96aa], [[[3.2,-1.8],[5.4,-.4],[3.6,.4]],.45,3,0xb0a498] ].forEach(([weg,tempo,start,f],i)=>{ const t=BF.taube(k,sc,weg[0][0],0,weg[0][1],0,{ farbe:f, phase:i*2.2, gr:.95 }); laeufer(k,t.g,weg,tempo,start,9); });

  return { tuer, start:[3.4,1.5] };
}

/* Verstecke für die Edelsteine */
const verstecke=[[-15.4,-10.8],[-8.4,-9.0],[-3.0,-9.8],[1.2,-10.2],[14.2,-9.4],[-15.2,-4.0],[-7.2,-6.8],[-1.4,-2.8],[6.2,-4.4],[15.6,-3.2],
  [-10.8,-3.0],[-15.4,6.0],[-7.4,1.2],[-3.4,2.2],[4.4,.4],[12.8,.4],[-13.6,10.2],[-6.4,10.4],[4.6,10.2],[13.6,6.2]];

/* Gegenstände: Reihenfolge = ort 1 bis 10. steh = Platz der Figur davor, treffer = Tippfläche [Breite, Höhe, Tiefe] */
const gegenstaende=[
  { x:4.25, z:HINTEN, wand:'hinten', steh:[4.2,-11.2], treffer:[3.2,3.1,.9], trefferY:1.6, baue(g,k){ /* 1 Bahnhofsuhr */
      const Y=3.35;
      vorn(walze(g,1.5,.26,IRON2,0,Y,.16)); ring(g,1.5,.14,MESSING,0,Y,.3); vorn(walze(g,1.34,.06,basis(0xfffdf2),0,Y,.3));
      for(let i=0;i<60;i++){ const a=i*Math.PI/30, gross=i%5===0, r=gross?1.11:1.2; const s=box(g,gross?.085:.028,gross?.28:.1,.02,SCHWARZ,Math.sin(a)*r,Y+Math.cos(a)*r,.35); s.rotation.z=-a; }
      /* Krone und Halterung */
      ball(g,.2,MESSING,0,Y+1.75,.2); box(g,.5,.18,.3,MESSING,0,Y+1.57,.2); [-1,1].forEach(v=>{ ring(g,.34,.06,MESSING,v*.55,Y+1.5,.14); });
      box(g,.9,.2,.3,MESSING,0,Y-1.62,.2); ball(g,.16,MESSING,0,Y-1.85,.2);
      const zeiger=(l,b,f,z,hinten)=>{ const q=gruppe(g,0,Y,z); q.userData.lebendig=true; box(q,b,l+hinten,.03,f,0,(l-hinten)/2,0); return q; };
      const std=zeiger(.7,.13,SCHWARZ,.38,.15), min=zeiger(1.06,.085,SCHWARZ,.41,.2), sek=zeiger(1.14,.035,ROT,.44,.3);
      ball(sek,.1,ROT,0,.85,0,1,1,.2); vorn(walze(g,.11,.1,MESSING,0,Y,.47));
      k.anim.push(t=>{ std.rotation.z=1.05-t*.006; min.rotation.z=-1.05-t*.07; sek.rotation.z=-t*.63; }); } },
  { x:-12.0, z:-6.4, steh:[-11.8,-4.3], kasten:[2.6,1.5], treffer:[2.5,3.7,1.5], baue(g,k){ /* 2 Fahrkartenautomat */
      box(g,2.4,.25,1.35,EISEN,0,.13,0); box(g,2.25,3.1,1.2,0x2468b8,0,1.8,0); box(g,2.4,.55,1.35,GELB,0,3.55,0);
      /* Fahrkarte als Zeichen oben */
      box(g,1.0,.38,.06,WEISS,0,3.56,.7); [-1,1].forEach(v=>vorn(walze(g,.09,.07,GELB,v*.5,3.56,.71))); [-.15,.0,.15].forEach(a=>box(g,.08,.22,.03,0x2468b8,a,3.56,.74));
      box(g,1.9,1.42,.08,0x12345a,0,2.48,.62); const sch1=new THREE.Mesh(new THREE.PlaneGeometry(1.7,1.24),basis(0xffffff,{map:automatBild()})); sch1.position.set(0,2.48,.67); g.add(sch1);
      /* Tasten, Münzschlitz, Kartenschacht */
      box(g,.95,.78,.1,METALL,-.45,1.28,.63); for(let r=0;r<3;r++) for(let s=0;s<3;s++) box(g,.2,.16,.08,r===2&&s===2?GRUEN:WEISS,-.72+s*.27,1.52-r*.23,.7);
      box(g,.62,.3,.1,METALL2,.52,1.52,.63); box(g,.36,.05,.05,SCHWARZ,.52,1.52,.7); box(g,.62,.34,.1,METALL,.52,1.1,.63); box(g,.4,.07,.05,SCHWARZ,.52,1.1,.7); vorn(walze(g,.14,.06,GOLD,.95,1.52,.64));
      box(g,1.4,.34,.22,EISEN,0,.58,.64); box(g,1.1,.08,.05,SCHWARZ,0,.62,.76);
      const karte=gruppe(g,0,.52,.82); karte.userData.lebendig=true; box(karte,.62,.05,.42,0xfff0c0,0,0,0); box(karte,.46,.02,.08,ROT,0,.035,.05); box(karte,.3,.02,.05,NACHTBLAU,-.06,.035,-.08);
      const l=lampeAn(g,.09,0x4aff6a,.92,3.2,.64);
      k.anim.push(t=>{ karte.position.z=.76+Math.max(0,Math.sin(t*1.4))*.18; l.visible=Math.sin(t*4)>-.3; }); } },
  { x:6.4, z:3.3, steh:[5.9,5.4], kasten:[3.6,2.0], treffer:[3.5,2.9,2.0], baue(g,k){ /* 3 Koffer */
      const k1=BF.gepaeck(g,-.55,0,0,.06,0xc8362a,2.3), k2=BF.gepaeck(g,1.15,0,.1,-.3,0x2f8a9a,1.65);
      const k3=BF.gepaeck(g,-.7,1.45,0,-.1,0xd89a30,1.55);
      /* Aufkleber */
      [[k1,-.24,.4,GELB],[k1,.14,.2,WEISS],[k1,.02,.46,BLAU],[k2,.02,.34,ORANGE],[k2,-.16,.14,WEISS],[k3,.12,.35,GRUEN],[k3,-.15,.2,WEISS]].forEach(([q,x,y,f])=>{ box(q,.18,.13,.02,f,x,y,.185).rotation.z=x; box(q,.11,.025,.025,ROT2,x,y,.19).rotation.z=x; });
      [k1,k2,k3].forEach(q=>[-.41,.41].forEach(x=>[.04,.58].forEach(y=>box(q,.1,.1,.38,MESSING,x,y,0))));
      /* Sonnenhut obendrauf und Namensanhänger */
      walze(g,.55,.05,0xe6c050,-.7,2.6,0); rohr(g,.25,.32,.26,0xe6c050,-.7,2.75,0,16); walze(g,.33,.08,ROT2,-.7,2.67,0);
      strich(g,[1.15,1.15,.4],[1.45,.8,.55],.015,SCHWARZ); const a=box(g,.3,.42,.04,CREME,1.48,.65,.58); a.rotation.z=.3;
      BF.gepaeck(g,.45,0,.75,.35,0x7a4ab0,.8); } },
  { x:-13.0, z:1.8, steh:[-12.4,4.5], kasten:[4.8,3.0], treffer:[4.7,4.7,2.9], baue(g,k){ /* 4 Zeitungskiosk */
      const W=0xb87838, W2=0x8a5424;
      box(g,4.2,3.45,.15,W2,0,1.72,-1.1); [-2.05,2.05].forEach(x=>{ box(g,.16,3.45,2.1,W,x,1.72,-.1); });
      /* Theke */
      box(g,4.2,1.2,.2,W,0,.6,.85); box(g,4.5,.16,.65,HELLHOLZ,0,1.27,.95); [-1.4,0,1.4].forEach(a=>box(g,1.1,.8,.05,W2,a,.6,.97));
      box(g,4.6,.2,2.6,W2,0,3.55,-.1);
      /* Markise rot-weiß */
      for(let i=0;i<10;i++){ const x=-2.07+i*.46, m=box(g,.46,.09,1.1,i%2?WEISS:ROT,x,3.42,1.45); m.rotation.x=.38; vorn(walze(g,.23,.07,i%2?WEISS:ROT,x,3.17,1.96)); }
      /* Dachschild: große Zeitung */
      box(g,1.6,1.05,.1,W2,0,4.17,.3); BF.tafel(g,zeitungsBild(0),1.35,.9,0,4.17,.37);
      /* Zeitungen hinten im Regal und vorn an der Theke */
      const Z=[zeitungsBild(0),zeitungsBild(1),zeitungsBild(2)];
      [-1.6,-1.0,1.0,1.6].forEach((x,i)=>{ BF.tafel(g,Z[i%3],.5,.64,x,2.35,-1.0); BF.tafel(g,Z[(i+1)%3],.5,.64,x,1.62,-1.0); });
      [-1.5,-.5,.5,1.5].forEach((x,i)=>{ const q=BF.tafel(g,Z[(i+2)%3],.72,.88,x,.68,1.16); q.rotation.x=-.2; box(g,.82,.09,.2,EISEN,x,.2,1.26); });
      [-1.45,1.35].forEach((x,i)=>{ for(let j=0;j<4;j++){ const s=box(g,.75,.07,.5,j%2?0xf8f6ec:0xdcd8cc,x+(j%2)*.04,1.39+j*.075,.95); s.rotation.y=(j%2-.5)*.14; } box(g,.55,.02,.1,i?ROT2:NACHTBLAU,x+.04,1.67,.83); });
      /* Verkäufer */
      const m=BF.mensch(k,g,0,-.25,0,{ haut:0, hemd:0x3a8a5a, hose:EISEN, haar:0xb8b0a4, winkt:false, gr:1.2 }); m.g.position.y=.15; } },
  { x:13.1, z:-5.6, steh:[12.8,-3.5], kasten:[4.2,1.1], treffer:[4.1,3.6,1.1], baue(g,k){ /* 5 Gleisplan */
      [-1.6,1.6].forEach(x=>{ walze(g,.1,1.6,IRON2,x,.8,-.1); box(g,.55,.14,.9,IRON2,x,.07,0); });
      const t=gruppe(g,0,2.3,0); t.rotation.x=-.16;
      box(t,3.9,2.55,.16,HOLZ3,0,0,0); BF.tafel(t,gleisBild(),3.65,2.3,0,0,.1);
      [-1.9,1.9].forEach(x=>[-1.22,1.22].forEach(y=>ball(t,.12,MESSING,x,y,.08)));
      /* blinkender Standort-Punkt */
      const p=lampeAn(t,.11,0xff2a1a,.85,-.62,.14); const r=hell(ring(t,.18,.035,basis(0xff2a1a),.85,-.62,.14)); r.userData.lebendig=true;
      k.anim.push(z=>{ const s=1+Math.sin(z*4)*.25; r.scale.set(s,s,1); p.scale.setScalar(.11*(1+Math.sin(z*4)*.1)); }); } },
  { x:-6.8, z:HINTEN, wand:'hinten', steh:[-6.8,-11.2], kasten:[5.2,.8], treffer:[5.2,3.4,.9], trefferY:1.35, baue(g,k){ /* 6 Fahrplantafel */
      const Y=2.95;
      box(g,5.1,3.05,.22,IRON2,0,Y,.13); BF.tafel(g,fahrplanBild(),4.7,2.65,0,Y,.26);
      [-2.5,2.5].forEach(x=>{ box(g,.22,3.2,.3,MESSING,x,Y,.17); ball(g,.17,MESSING,x,Y+1.72,.17); });
      [-1.6,1.6].forEach(x=>box(g,.18,.3,.3,MESSING,x,Y-1.66,.17)); box(g,5.2,.2,.3,MESSING,0,Y-1.56,.17); box(g,5.2,.2,.3,MESSING,0,Y+1.56,.17);
      const l=[-.35,.35].map((a,i)=>lampeAn(g,.13,0xffd23a,a,Y+1.84,.2));
      k.anim.push(t=>{ const an=Math.sin(t*3.5)>0; l[0].visible=an; l[1].visible=!an; }); } },
  { x:-4.6, z:-4.4, steh:[-4.4,-2.4], kasten:[4.2,1.4], treffer:[4.1,2.2,1.4], baue(g,k){ /* 7 Wartebank */
      const F=0xc0803c, F2=0xa86a2c;
      [0,1,2].forEach(i=>box(g,3.9,.13,.28,i%2?F2:F,0,.8,-.2+i*.32));
      [0,1,2].forEach(i=>{ const l=box(g,3.9,.27,.11,i%2?F2:F,0,1.17+i*.34,-.45-i*.07); l.rotation.x=-.2; });
      [-1.82,0,1.82].forEach(x=>{ strich(g,[x,.05,.45],[x,.76,.36],.09,IRON); strich(g,[x,.05,-.55],[x,.76,-.3],.09,IRON); strich(g,[x,.7,-.35],[x,1.95,-.68],.08,IRON); box(g,.18,.1,1.0,IRON,x,.7,.02); });
      [-1.95,1.95].forEach(x=>{ strich(g,[x,.76,.48],[x,1.2,.48],.07,IRON); strich(g,[x,1.2,.52],[x,1.24,-.4],.08,IRON); ring(g,.15,.06,IRON,x,1.08,.55).rotation.y=Math.PI/2; ball(g,.1,MESSING,x,1.98,-.69); });
      /* rotes Sitzkissen und Brotdose */
      box(g,.95,.14,.75,ROT,-1.0,.94,.1); box(g,.5,.28,.34,0x3aa0c8,1.1,1.02,.15); box(g,.52,.07,.36,WEISS,1.1,1.19,.15); } },
  { x:.3, z:-5.3, steh:[.3,-3.4], r:.95, treffer:[1.9,4.4,1.9], baue(g,k){ /* 8 Infosäule */
      walze(g,.85,.24,EISEN,0,.12,0); walze(g,.62,2.85,0x2e74c8,0,1.66,0); [.45,2.95].forEach(y=>flachRing(ring(g,.64,.08,MESSING,0,y,0)));
      /* Tafel mit Bildern vorn */
      box(g,.82,1.2,.12,WEISS,0,1.55,.6); box(g,.66,.4,.03,HELLBLAU,0,1.88,.67); ball(g,.09,GELB,.17,1.96,.69,1,1,.2); box(g,.66,.12,.04,LAUB2,0,1.73,.68);
      [1.45,1.27,1.09].forEach((y,i)=>{ vorn(walze(g,.06,.04,[ROT,GRUEN,ORANGE][i],-.24,y,.67)); box(g,.4,.06,.03,METALL2,.08,y,.67); });
      walze(g,.85,.2,MESSING,0,3.18,0);
      /* drehende runde Tafel mit dem i */
      const kopf=gruppe(g,0,3.9,0); kopf.userData.lebendig=true;
      vorn(walze(kopf,.66,.2,0x1c5aa8,0,0,0)); ring(kopf,.66,.08,WEISS,0,0,0);
      [-1,1].forEach(v=>{ ball(kopf,.11,WEISS,0,.31,v*.12,1,1,.35); box(kopf,.18,.5,.05,WEISS,0,-.14,v*.12); box(kopf,.34,.09,.05,WEISS,0,-.38,v*.12); box(kopf,.28,.09,.05,WEISS,-.04,.08,v*.12); });
      verschmelze(kopf); const l=lampeAn(g,.14,0xffe060,0,4.66,0);
      k.anim.push(t=>{ kopf.rotation.y=Math.sin(t*.8)*.5; l.visible=Math.sin(t*3)>-.5; }); } },
  { x:14.9, z:3.5, steh:[14.4,5.7], kasten:[4.4,2.0], treffer:[4.3,3.3,1.4], baue(g,k){ /* 9 Gepäckschließfächer */
      box(g,4.2,.25,1.2,EISEN,0,.13,0); box(g,4.2,2.75,1.1,0x3a4a68,0,1.62,-.03); box(g,4.4,.18,1.3,METALL,0,3.08,0);
      for(let s=0;s<4;s++) for(let r=0;r<3;r++){ const x=-1.53+s*1.02, y=.72+r*.86;
        if(s===2&&r===1){ /* offenes Fach mit Paket */
          box(g,.9,.76,.05,SCHWARZ,x,y,.54); box(g,.56,.4,.3,0xc8a060,x,y-.17,.62); box(g,.1,.42,.32,ROT,x,y-.17,.62);
          const d=gruppe(g,x+.47,y,.58); d.rotation.y=1.45; box(d,.92,.76,.07,ORANGE,-.46,0,0); vorn(walze(d,.07,.06,METALL,-.75,0,.06));
        } else { box(g,.92,.76,.09,(s+r)%2?GELB:ORANGE,x,y,.56); [.2,.28].forEach(a=>box(g,.5,.035,.03,HOLZ2,x,y+a,.62)); vorn(walze(g,.09,.07,METALL,x+.27,y-.1,.63)); box(g,.03,.09,.03,SCHWARZ,x+.27,y-.1,.68); } }
      const nr=bild(512,384,(c)=>{ c.fillStyle='#1c2a48'; c.font='700 62px Andika, Arial, sans-serif'; c.textAlign='center'; c.textBaseline='middle';
        for(let s=0;s<4;s++) for(let r=0;r<3;r++) if(!(s===2&&r===1)) c.fillText(String((2-r)*4+s+1),(-1.53+s*1.02-.18+2.1)/4.2*512,(1-(.72+r*.86-.08-.25)/2.75)*384+2); });
      const m=new THREE.Mesh(new THREE.PlaneGeometry(4.2,2.75),new THREE.MeshBasicMaterial({map:nr,transparent:true,depthWrite:false})); m.position.set(0,1.625,.66); g.add(m);
      /* Schlüsselzeichen oben */
      box(g,1.1,.6,.12,0x1c5aa8,0,3.48,.1); ring(g,.15,.055,GOLD,-.25,3.48,.2); box(g,.5,.09,.06,GOLD,.14,3.48,.2); [.24,.37].forEach(a=>box(g,.07,.16,.06,GOLD,a,3.38,.2));
      /* baumelnder Schlüssel mit rotem Anhänger */
      ball(g,.06,METALL,.1,1.96,.64);
      const sl=gruppe(g,.1,1.96,.72); sl.userData.lebendig=true; strich(sl,[0,0,0],[0,-.22,0],.012,SCHWARZ); ring(sl,.07,.025,GOLD,0,-.28,0); box(sl,.17,.26,.05,ROT,.1,-.42,0);
      k.anim.push(t=>{ sl.rotation.z=Math.sin(t*2.4)*.3; }); } },
  { x:-5.9, z:5.3, steh:[-5.5,7.7], kasten:[4.0,2.4], treffer:[3.9,3.7,2.3], baue(g,k){ /* 10 Blumenstand */
      const W=0x4a9070, W2=0x2f6a50;
      /* Karren mit zwei Rädern */
      box(g,3.4,.55,1.5,W,0,.78,-.1); box(g,3.55,.12,1.65,W2,0,1.1,-.1); [-1.2,0,1.2].forEach(a=>box(g,.9,.32,.05,CREME,a,.78,.67));
      [-1.35,1.35].forEach(x=>{ const r=gruppe(g,x,.55,.8); ring(r,.48,.08,HOLZ3,0,0,0); [0,1,2,3].forEach(i=>{ const s=box(r,.92,.06,.06,HELLHOLZ,0,0,0); s.rotation.z=i*Math.PI/4; }); vorn(walze(r,.11,.14,MESSING,0,0,0)); });
      [-1.35,1.35].forEach(x=>box(g,.16,.55,.16,HOLZ3,x,.28,-.75));
      /* Eimer mit Blumen: oben auf dem Karren und davor */
      const eimerchen=(x,y,z,f,art,s)=>{ const q=gruppe(g,x,y,z); q.scale.setScalar(s||1); rohr(q,.34,.24,.55,METALL,0,.28,0,12); flachRing(ring(q,.34,.04,METALL2,0,.56,0));
        [[0,1.05,0],[-.24,.88,.08],[.23,.9,-.06],[.05,.86,.25],[-.1,.94,-.2],[.2,.78,.2],[-.22,.76,.22]].forEach(([a,b,c],i)=>{ strich(q,[a*.3,.45,c*.3],[a,b,c],.022,LAUB3);
          if(art===1){ ball(q,.12,f,a,b+.06,c,.85,1.15,.85); } else { for(let j=0;j<5;j++) ball(q,.075,f,a+Math.cos(j*1.257)*.09,b+.02,c+Math.sin(j*1.257)*.09,1,.6,1); ball(q,.06,art===2?0x6a3a14:GELB,a,b+.07,c); } });
        [-.22,.2].forEach(a=>ball(q,.18,LAUB,a,.66,0,1,.5,1)); };
      eimerchen(-1.15,1.15,-.35,ROT,1); eimerchen(0,1.15,-.45,GELB,2,1.1); eimerchen(1.15,1.15,-.35,0xf07aa8,0);
      eimerchen(-.6,1.15,.25,0x8a6ae0,0,.8); eimerchen(.62,1.15,.25,ORANGE,1,.8);
      eimerchen(-.75,0,1.02,WEISS,0,.78); eimerchen(.05,0,1.05,0xf05a40,2,.78); eimerchen(.82,0,1.02,0x5a9af0,0,.78);
      /* grün-weißes Dach */
      [-1.7,1.7].forEach(x=>walze(g,.065,2.3,HOLZ3,x,2.25,-.78));
      for(let i=0;i<9;i++){ const x=-1.76+i*.44, m=box(g,.44,.08,1.3,i%2?WEISS:0x3aa858,x,3.38,-.4); m.rotation.x=.3; vorn(walze(g,.22,.06,i%2?WEISS:0x3aa858,x,3.14,.22)); }
      /* Schmetterling */
      const s=gruppe(g,0,2.3,.3); s.userData.lebendig=true; ball(s,.05,SCHWARZ,0,0,0,.7,.7,2.2);
      const fl=[-1,1].map(v=>{ const f=gruppe(s,0,0,0); ball(f,.17,ORANGE,v*.17,0,-.05,1,.12,.85); ball(f,.11,GELB,v*.13,0,.13,1,.12,.9); return f; });
      k.anim.push(t=>{ s.position.set(Math.sin(t*.8)*1.1,2.25+Math.sin(t*1.9)*.25,.35+Math.cos(t*1.3)*.4); s.rotation.y=Math.cos(t*.8)*1.2; fl.forEach((f,i)=>f.rotation.z=(i?-1:1)*(.3+Math.sin(t*13)*.7)); }); } }
];

return { titel:'Die Bahnhofshalle', breite:36, tiefe:27, oben:['58,52,40','150,128,96','226,208,170'], baue, gegenstaende, verstecke };
})();

/* Raum 2: Das Gleis. Bahnsteig in der Morgensonne mit Bahnsteigdach, hinten das Gleis mit dem langen Zug.
   Gegenstände 1 bis 8 wie im 2D-Szenario, 9 und 10 sind neu.
   Ausgang: die Falttür am Wagen mit Zahlenschloss, links hinten. Sie faltet sich auf, drinnen ist der warm beleuchtete Speisewagen. */
RAEUME3D.bahnhof[1] = (function(){
const B=36, T=27;
const EX=-6;                 /* Mitte der Wagentür */
const GZ=-12.3;              /* Mitte des Gleises */
const VZ=GZ+1.2;             /* Vorderseite des Zuges */
const HIMMEL=0xcfe6f8;
const DACH=0x2f6a5a, DACH2=0x1f4a40, PFOSTEN=0x3f7a68;
const ohneSchatten=g=>g.traverse(m=>{ m.castShadow=false; });
/* alles, was seit der Marke zur Szene kam, wirft keinen Schatten (spart Zeichenaufrufe) */
const schattenlos=(sc,marke)=>sc.children.slice(marke).forEach(ohneSchatten);
/* Gruppen mit vielen Kugeln: sparsamere Form */
function leicht(g){ const k=new THREE.SphereGeometry(1,10,7); g.traverse(m=>{ if(m.isMesh && m.geometry===GEO.sph) m.geometry=k; }); }
const kreis2=(c,x,y,r,f)=>{ c.fillStyle=f; c.beginPath(); c.arc(x,y,r,0,6.283); c.fill(); };
const oval2=(c,x,y,a,b,f,d)=>{ c.fillStyle=f; c.beginPath(); c.ellipse(x,y,a,b,d||0,0,6.283); c.fill(); };
const vieleck=(c,P,f)=>{ c.fillStyle=f; c.beginPath(); P.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])); c.closePath(); c.fill(); };

/* ---------- Licht, Wiese und Bahnsteig-Boden ---------- */
function grund(k){
  const sc=BF.freiluft(k,{ himmelLicht:0xe8f2ff, grund:0x75684c, staerke:.74, sonne:0xffdca0, sonneStaerke:.58, bodenFarbe:'#79a848' });
  const X1=-18.4, X2=18.4, Z1=-10.6, Z2=15;
  const t=bild(1024,712,g=>{
    const X=x=>(x-X1)/(X2-X1)*1024, Z=z=>(z-Z1)/(Z2-Z1)*712, E=1024/(X2-X1);
    g.fillStyle='#8c8274'; g.fillRect(0,0,1024,712);
    for(let r=0;r<18;r++) for(let s=-1;s<26;s++){ const x=s*44+(r%2)*22, v=Math.floor(zufall()*18)-9; g.fillStyle='rgb('+(198+v)+','+(184+v)+','+(162+v)+')'; g.fillRect(x+1,r*40+1,42,38); }
    /* Läufer aus rotbraunen Steinen quer über den Bahnsteig */
    [-5.6,7.9].forEach(z=>{ for(let i=0;i<64;i++){ g.fillStyle=i%2?'#b0705034':'#a85c40'; g.fillStyle=i%2?'#b87458':'#a45e44'; g.fillRect(i*16+1,Z(z),14,E*.55); } });
    /* großes Sonnenmosaik in der Mitte */
    const mx=X(0), mz=Z(1.4);
    kreis2(g,mx,mz,E*4.6,'#a45e44'); kreis2(g,mx,mz,E*4.2,'#e8dcc0');
    for(let i=0;i<16;i++){ const a=i*.3927; vieleck(g,[[mx+Math.cos(a-.16)*E*1.5,mz+Math.sin(a-.16)*E*1.5],[mx+Math.cos(a)*E*(i%2?3.2:4),mz+Math.sin(a)*E*(i%2?3.2:4)],[mx+Math.cos(a+.16)*E*1.5,mz+Math.sin(a+.16)*E*1.5]],i%2?'#d89a50':'#5a8a8a'); }
    kreis2(g,mx,mz,E*1.7,'#a45e44'); kreis2(g,mx,mz,E*1.4,'#e8b050'); kreis2(g,mx,mz,E*.7,'#f2cc70');
    /* Bahnsteigkante: weißer Rand und gelber Streifen */
    g.fillStyle='#f4f0e4'; g.fillRect(0,0,1024,E*.34); g.fillStyle='#56504a'; g.fillRect(0,E*.34,1024,3);
    g.fillStyle='#f0c030'; g.fillRect(0,Z(-9.95),1024,E*.28); g.fillStyle='#c89818'; for(let x=4;x<1024;x+=14) g.fillRect(x,Z(-9.95)+2,6,E*.28-4);
    /* Abflussgitter */
    [[-12,2.6],[9.6,-1.2],[-4,11],[13,11.4]].forEach(([x,z])=>{ g.fillStyle='#4a4640'; g.fillRect(X(x),Z(z),E*1.1,E*.6); g.fillStyle='#8a857c'; for(let i=0;i<5;i++) g.fillRect(X(x)+3+i*E*.21,Z(z)+3,3,E*.6-6); });
    /* schräge Streifen Morgensonne */
    [-16,-8.5,0,8,15].forEach(x=>vieleck(g,[[X(x),Z(-10.2)],[X(x+2.2),Z(-10.2)],[X(x+8),Z(5)],[X(x+4.6),Z(5)]],'rgba(255,226,140,.2)'));
    for(let i=0;i<260;i++){ g.fillStyle=i%2?'rgba(90,70,50,.2)':'rgba(255,250,230,.25)'; g.fillRect(zufall()*1020,zufall()*708,2+i%4,2+i%2); }
  });
  const m=new THREE.Mesh(new THREE.PlaneGeometry(X2-X1,Z2-Z1),new THREE.MeshLambertMaterial({map:t})); m.rotation.x=-Math.PI/2; m.position.set(0,.004,(Z1+Z2)/2); m.receiveShadow=true; sc.add(m);
}

/* ---------- Gleis und Zug ---------- */
/* festes Rad (wird mit dem Zug verschmolzen) */
function rad(g,x,z){
  walze(g,.42,.2,BF.EISEN,x,.68,z).rotation.x=Math.PI/2; walze(g,.24,.23,BF.METALL2,x,.68,z).rotation.x=Math.PI/2; walze(g,.08,.3,BF.GOLD,x,.68,z).rotation.x=Math.PI/2;
}
function fensterZug(g,x,y,w,gast){
  box(g,w+.16,1,.07,BF.METALL,x,y,VZ+.01); box(g,w,.86,.07,BF.GLAS,x,y,VZ+.03);
  box(g,w,.06,.03,0xe8f8ff,x,y+.22,VZ+.07);
  if(gast!==undefined){ ball(g,.22,BF.HAUT[gast%4],x,y-.03,VZ+.06,1,1,.2); ball(g,.23,[0x5a3414,0x1c120c,0xd89a3a,0x8a3a1a][(gast+1)%4],x,y+.12,VZ+.065,1,.6,.2); ball(g,.3,[0x3a74c0,0x3a9448,0xee7c22][gast%3],x,y-.35,VZ+.06,1,.55,.18);
    [-.07,.07].forEach(v=>ball(g,.025,BF.SCHWARZ,x+v,y-.01,VZ+.11)); }
}
function drehgestell(g,x1,x2){
  [x1+.9,x1+2,x2-2,x2-.9].forEach(x=>[-.88,.88].forEach(v=>rad(g,x,GZ+v)));
  [x1+1.45,x2-1.45].forEach(x=>box(g,1.9,.18,1.7,BF.SCHWARZ,x,.68,GZ));
}
function wagenDach(g,x1,x2){
  const d=walze(g,1,x2-x1,0x707884,(x1+x2)/2,3.25,GZ); d.rotation.z=Math.PI/2; d.scale.set(.42,x2-x1,1.2);
}
/* geschlossener Wagen von x1 bis x2 */
function wagenZu(g,x1,x2,n){
  const l=x2-x1, m=(x1+x2)/2;
  box(g,l-.2,.22,2.1,BF.EISEN,m,.8,GZ); box(g,l,2.4,2.4,BF.ROT,m,2.05,GZ); box(g,l+.04,.26,2.44,BF.CREME,m,1.3,GZ); box(g,l+.04,.1,2.44,BF.CREME,m,3.1,GZ);
  const k=Math.floor((l-.8)/1.5), w=(l-.8)/k;
  for(let i=0;i<k;i++) fensterZug(g,x1+.4+(i+.5)*w,2.2,w-.4,(i+n)%3===0?i+n:undefined);
  wagenDach(g,x1,x2); drehgestell(g,x1,x2);
  box(g,.6,1.9,1.5,BF.GUMMI,x2+.3,1.95,GZ);
}
/* Wagen mit der Tür (Loch in der Vorderwand), dahinter der Speisewagen */
function tuerWagen(g){
  const x1=-10.2, x2=-1.8, L=EX-1.15, R=EX+1.15;
  [[x1,L],[R,x2]].forEach(([a,b])=>{ const l=b-a, m=(a+b)/2;
    box(g,l,2.5,.16,BF.ROT,m,2,VZ-.08); box(g,l,.26,.04,BF.CREME,m,1.3,VZ+.015); box(g,l,.1,.04,BF.CREME,m,3.1,VZ+.015); box(g,l-.1,.22,2.1,BF.EISEN,m,.74,GZ); });
  box(g,2.3,.2,.16,BF.ROT,EX,3.15,VZ-.08);
  box(g,x2-x1,3,.16,BF.ROT,(x1+x2)/2,1.75,GZ-1.2);
  [x1+.08,x2-.08].forEach(x=>box(g,.16,2.5,2.3,BF.ROT,x,2,GZ));
  box(g,x2-x1,.1,2.4,0x707884,(x1+x2)/2,3.28,GZ);
  wagenDach(g,x1,x2); drehgestell(g,x1-.5,x2+.5); /* Räder weiter außen, damit sie nicht in den Innenraum ragen */
  [-9.35,-8.15,-2.65].forEach((x,i)=>fensterZug(g,x,2.2,.8,i===1?2:undefined));
  box(g,.6,1.9,1.5,BF.GUMMI,x2+.3,1.95,GZ);
  /* Inneres: Holzboden, helle Wand mit Fenster und Vorhängen, gedeckter Tisch mit Lampe, Sitzbank */
  box(g,4,.3,2.25,0x8a4a24,EX,.15,GZ+.02);
  box(g,3.9,2.85,.08,0xffe2a8,EX,1.72,GZ-1.08);
  [-1.9,1.9].forEach(v=>box(g,.08,2.85,2.1,0xf0c880,EX+v,1.72,GZ));
  box(g,3.9,.55,.06,0xb06a34,EX,.55,GZ-1.02);
  box(g,1.7,.95,.05,BF.HOLZ2,EX,2.15,GZ-1.02); box(g,1.52,.8,.05,0x9ad4f8,EX,2.15,GZ-.99); box(g,1.52,.28,.02,0x74b850,EX,1.89,GZ-.955); box(g,.07,.8,.04,BF.HOLZ2,EX,2.15,GZ-.94);
  [-1,1].forEach(s=>{ box(g,.28,1.05,.1,0xb02a3a,EX+s*.98,2.14,GZ-.94); ball(g,.1,BF.GOLD,EX+s*.98,1.9,GZ-.87); });
  walze(g,.07,.7,BF.GOLD,EX+.62,.65,GZ-.45); walze(g,.52,.08,BF.WEISS,EX+.62,1.03,GZ-.45); rohr(g,.5,.56,.2,BF.WEISS,EX+.62,.93,GZ-.45,16);
  walze(g,.04,.38,BF.GOLD,EX+.7,1.26,GZ-.6); rohr(g,.13,.26,.26,basis(0xffb84a),EX+.7,1.52,GZ-.6,14);
  walze(g,.1,.16,BF.BLAU,EX+.4,1.15,GZ-.3); ring(g,.06,.02,BF.BLAU,EX+.5,1.15,GZ-.3);
  ball(g,.14,0xe8a848,EX+.82,1.13,GZ-.25,1.2,.6,1);
  box(g,.62,.2,.8,0x2a6a8a,EX-1.35,.72,GZ-.55); box(g,.2,.95,.8,0x2a6a8a,EX-1.65,1.2,GZ-.55);
  /* gelber Türrahmen und Trittstufe */
  [-1,1].forEach(s=>box(g,.18,2.95,.22,BF.GELB,EX+s*1.2,1.7,VZ+.04)); box(g,2.58,.18,.22,BF.GELB,EX,3.14,VZ+.04);
  box(g,2.5,.12,.5,BF.METALL2,EX,.22,VZ+.2); box(g,2.5,.05,.1,BF.GELB,EX,.29,VZ+.42); box(g,2.3,.08,.45,BF.EISEN,EX,.06,VZ+.4);
  [-1,1].forEach(s=>{ walze(g,.045,1.4,BF.GOLD,EX+s*1.38,1.5,VZ+.2); [.82,2.18].forEach(y=>ball(g,.07,BF.GOLD,EX+s*1.38,y,VZ+.14)); });
}
function zug(k){
  const sc=k.scene, marke=sc.children.length;
  BF.gleis(sc,-62,62,GZ,0);
  const g=gruppe(sc,0,0,0);
  wagenZu(g,-37.2,-29,1); wagenZu(g,-28.4,-19.8,2); wagenZu(g,-19.2,-10.8,0);
  tuerWagen(g);
  wagenZu(g,-1.2,6.6,1); wagenZu(g,7.2,14.8,2);
  leicht(g); verschmelze(g);
  BF.lok(sc,18.6,0,GZ);
  schattenlos(sc,marke);
  k.kasten(0,GZ-.05,50,3.2);
  const l=new THREE.PointLight(0xffb860,.9,5.5,1.5); l.position.set(EX+.2,2.4,GZ-.1); sc.add(l);
}

/* ---------- Ausgang: Falttür mit Zahlenschloss ---------- */
function wagentuer(k){
  const sc=k.scene;
  const fluegel=[-1,1].map(s=>{
    const a=gruppe(sc,EX+s*1.1,.3,VZ+.06), b=gruppe(a,-s*.55,0,0);
    [a,b].forEach((p,i)=>{ const f=gruppe(p,0,0,0), x=-s*.275;
      box(f,.53,2.74,.09,0xcfd8e4,x,1.37,0); box(f,.38,1.1,.1,0x5a6a7e,x,1.85,0); box(f,.3,1,.12,BF.GLAS,x,1.85,0); box(f,.45,.5,.11,BF.BLAU,x,.55,0);
      if(i===1) box(f,.08,.5,.08,BF.GELB,-s*.46,1.15,.08);
      f.userData.lebendig=true; verschmelze(f); ohneSchatten(f); });
    return { a,b,s };
  });
  /* Lampe über der Tür: rot, solange zu; grün, wenn offen */
  const rot=ball(sc,.16,basis(0xff4a30),EX,3.47,VZ+.12,1.4,1,.7), gruen=ball(sc,.16,basis(0x40f070),EX,3.47,VZ+.12,1.4,1,.7); gruen.visible=false;
  const s=gruppe(sc,EX+2.15,1.95,VZ+.1); box(s,1.2,1.3,.08,BF.EISEN,.02,.12,-.04); const schloss=BF.zahlenschloss(s,.02,0,.1); schloss.scale.setScalar(1.18); verschmelze(s);
  return ausgang(k,{ steh:[EX-.9,-9.4], durch:[EX,-12], treffer:{x:EX+.45,y:1.75,z:VZ+.35,b:4.3,h:3.4,t:.8}, name:'Wagentür', einfach:'Tür am Zug', schildOben:[EX,4.35,VZ+.5], glanz:[EX+2.17,1.95,VZ+.55],
    blick:{ pitch:.42, zoom:.85 }, hoch:.3, losNach:1.4, warte:.4,
    bewege:auf=>{ fluegel.forEach(f=>{ f.a.rotation.y=f.s*auf*1.47; f.b.rotation.y=-f.s*auf*2.9; }); rot.visible=auf<.5; gruen.visible=auf>=.5; } });
}

/* ---------- Bahnsteigdach ---------- */
const PX=[-16.7,-10.4,-2.5,4.6,11.4,16.8], PZ=-9.45;
function dach(k){
  const sc=k.scene, g=gruppe(sc,0,0,0);
  /* Träger, Rinne und runde Zierleiste */
  [-10.5,-8.5].forEach(z=>box(g,36,.2,.2,DACH2,0,5.15,z));
  for(let x=-18;x<=18.01;x+=1.5){ box(g,.1,.12,2.5,DACH,x,5.3,-9.5); }
  box(g,36.2,.24,.12,DACH,0,5.1,-8.34);
  for(let x=-17.8;x<18;x+=.5){ ball(g,.25,Math.round((x+18)*2)%2?BF.CREME:0xf8ecd0,x,4.96,-8.3,1,.9,.18); }
  verschmelze(g);
  const glas=new THREE.MeshLambertMaterial({color:0xbfe8e0,transparent:true,opacity:.24,side:THREE.DoubleSide,depthWrite:false});
  const m=new THREE.Mesh(new THREE.PlaneGeometry(36,2.3),glas); m.rotation.x=-Math.PI/2+.08; m.position.set(0,5.38,-9.45); sc.add(m);
  PX.forEach((x,i)=>{
    const p=gruppe(sc,x,0,PZ);
    box(p,.44,.35,.44,DACH2,0,.17,0); walze(p,.13,4.9,PFOSTEN,0,2.6,0); walze(p,.19,.14,BF.CREME,0,1.1,0); walze(p,.19,.14,BF.CREME,0,4.55,0);
    [-1,1].forEach(s=>{ strich(p,[0,4.2,0],[s*.75,5.08,0],.07,PFOSTEN); ring(p,.22,.045,PFOSTEN,s*.32,4.85,0); strich(p,[0,4.35,0],[0,5.2,s*.95],.06,PFOSTEN); });
    verschmelze(p); k.verdecker(p,x,PZ,.3); k.kreis(x,PZ,.3);
    /* Blumenampel an jedem zweiten Pfosten */
    if(i%2){ const h=gruppe(sc,x+.65,0,PZ+.1); walze(h,.012,.7,BF.EISEN,0,4.65,0); ball(h,.26,0x8a5a2a,0,4.2,0,1,.7,1); for(let j=0;j<9;j++){ const a=j*.7; ball(h,.12,j%3?BF.LAUB2:[0xf06a9a,BF.ROT,BF.GELB][j/3%3|0],Math.cos(a)*.22,4.36+(j%2)*.07,Math.sin(a)*.22); } leicht(h); ohneSchatten(h); verschmelze(h); }
  });
}

/* ---------- Ausstattung auf dem Bahnsteig ---------- */
function kuebel(g,k,x,z,art){
  rohr(g,.62,.46,.72,art%2?0xb0603c:0x5a7a8a,x,.36,z,14); ring(g,.62,.07,art%2?0x8a4428:0x3a5866,x,.72,z).rotation.x=Math.PI/2; walze(g,.55,.05,BF.ERDE2,x,.72,z);
  if(art<2){ walze(g,.08,1,BF.RINDE,x,1.15,z); [[0,1.95,0,.55],[-.28,1.75,.1,.36],[.3,1.72,-.08,.34],[.05,2.35,0,.34]].forEach(([a,b,c,r],i)=>ball(g,r,[BF.LAUB,BF.LAUB2,BF.LAUB3,BF.LAUB2][i],x+a,b,z+c)); }
  else { ball(g,.5,BF.LAUB,x,.85,z,1,.6,1); }
  for(let i=0;i<11;i++){ const a=i*.571; ball(g,.1,[0xf06a9a,BF.GELB,BF.ROT,0xb08ae0,BF.WEISS][(i+art)%5],x+Math.cos(a)*.43,.88+(i%3)*.07,z+Math.sin(a)*.43); }
  k.kreis(x,z,.66);
}
/* Doppelbank, Rücken an Rücken, längs x */
function doppelbank(g,k,x,z){
  [-1.35,0,1.35].forEach(v=>{ box(g,.1,1.25,.14,BF.EISEN,x+v,.65,z); box(g,.1,.1,1.4,BF.EISEN,x+v,.5,z); [-.58,.58].forEach(w=>box(g,.1,.5,.1,BF.EISEN,x+v,.25,z+w)); });
  [-1,1].forEach(s=>{ [.2,.42,.64].forEach(w=>box(g,3,.08,.18,BF.HELLHOLZ,x,.6,z+s*w)); [.9,1.15].forEach(y=>box(g,3,.18,.07,BF.HOLZ,x,y,z+s*.1)); });
  k.kasten(x,z,3.1,1.45);
}
function karren(g,k,x,z,dreh){
  const c=gruppe(g,x,0,z); c.rotation.y=dreh;
  box(c,2.6,.14,1.3,0x2f74a8,0,.55,0); [-1,1].forEach(s=>[-.9,.9].forEach(a=>{ walze(c,.27,.14,BF.GUMMI,a,.27,s*.6).rotation.x=Math.PI/2; walze(c,.1,.17,BF.METALL,a,.27,s*.6).rotation.x=Math.PI/2; }));
  [-.55,.55].forEach(v=>strich(c,[-1.28,.55,v],[-1.4,1.55,v],.05,BF.EISEN)); strich(c,[-1.4,1.55,-.55],[-1.4,1.55,.55],.06,BF.EISEN);
  BF.gepaeck(c,-.55,.62,-.15,.08,0x9a5a2a,1.15); BF.gepaeck(c,.65,.62,.1,-.12,0x2f7a8a,1); BF.gepaeck(c,-.45,1.34,-.1,-.2,0xc0392b,.8); BF.gepaeck(c,.6,1.25,.05,.25,0xe0a830,.65);
  k.kasten(x,z,Math.abs(Math.cos(dreh))*2.9+Math.abs(Math.sin(dreh))*1.4,Math.abs(Math.sin(dreh))*2.9+Math.abs(Math.cos(dreh))*1.4);
}
function ausstattung(k){
  const sc=k.scene, g=gruppe(sc,0,0,0);
  doppelbank(g,k,-.8,-4.4);
  doppelbank(g,k,8.2,9.6);
  doppelbank(g,k,-10.6,10.2);
  kuebel(g,k,-16.4,-4.4,0); kuebel(g,k,2.8,-4.4,1); kuebel(g,k,5.2,.9,2); kuebel(g,k,-6.2,3.6,3); kuebel(g,k,-15.6,-1.8,1); kuebel(g,k,12.6,9.8,0); kuebel(g,k,-6.6,10.4,2); kuebel(g,k,1.4,11.6,3); kuebel(g,k,15.9,-9,2); kuebel(g,k,-15.8,12,0);
  karren(g,k,-9.4,-4.2,.12);
  karren(g,k,12.8,11.7,.1);
  /* Postpakete links hinten */
  { const x=-15.8, z=-7.6; [[0,.45,0,1.2,.9,1.1,0xc8a060,.1],[1,.32,.4,.8,.64,.8,0xb08040,-.3],[.1,1.22,0,.85,.64,.8,0xd8b878,.45],[-.1,.28,1.15,.9,.56,.7,0xd0a868,-.15]].forEach(([a,y,b,w,h,d,c,r])=>{ const q=gruppe(g,x+a,y,z+b); q.rotation.y=r; box(q,w,h,d,c,0,0,0); box(q,.14,h+.02,d+.02,0x8a5a2a,0,0,0); });
    k.kasten(x+.4,z+.4,2.5,2.2); }
  /* Wartehäuschen rechts: Rückwand aus Glas, Dach, Bank */
  { const x=16.2, z=6; [-2,0,2].forEach(v=>box(g,.14,2.9,.14,DACH2,x+.75,1.45,z+v)); [-2,2].forEach(v=>box(g,.14,2.9,.14,DACH2,x-.75,1.45,z+v));
    box(g,2.1,.16,4.6,DACH,x,2.98,z); box(g,2.2,.07,4.7,BF.CREME,x,3.09,z); box(g,.08,.9,4,DACH,x+.75,.55,z);
    box(g,.65,.1,3.4,BF.HELLHOLZ,x+.35,.65,z); [-1.4,1.4].forEach(v=>box(g,.5,.62,.1,BF.EISEN,x+.4,.31,z+v)); BF.gepaeck(g,x-.1,0,z+1.2,1.4,0x3a8a4a,.9);
    k.kasten(x,z,1.8,4.3); }
  /* Abfalleimer in drei Farben */
  [[15.6,-3,BF.BLAU],[15.6,-2,BF.GELB],[15.6,-1,BF.GRUEN]].forEach(([x,z,c])=>{ rohr(g,.36,.3,.95,c,x,.5,z,12); walze(g,.4,.1,BF.EISEN,x,1.02,z); walze(g,.18,.03,BF.SCHWARZ,x,1.08,z); k.kreis(x,z,.45); });
  /* Fässer und Kisten vorn */
  [[-16.4,4.4],[-16.5,5.5],[16.2,12]].forEach(([x,z])=>{ walze(g,.5,1.05,BF.HOLZ,x,.52,z); [.18,.52,.88].forEach(y=>ring(g,.51,.035,BF.EISEN,x,y,z).rotation.x=Math.PI/2); k.kreis(x,z,.56); });
  /* weißer Lattenzaun an den Seiten und vorn */
  [-17.8,17.8].forEach(x=>{ for(let z=-9.9;z<=13.35;z+=.6){ box(g,.1,.95,.2,BF.WEISS,x,.48,z); ball(g,.11,BF.WEISS,x,.97,z,.5,.8,1); } [.3,.72].forEach(y=>box(g,.07,.1,23.3,0xd8d0bc,x,y,1.7)); k.kasten(x,1.7,.4,23.6); });
  for(let x=-17.2;x<=17.3;x+=.6){ box(g,.2,.7,.1,BF.WEISS,x,.36,13.4); ball(g,.11,BF.WEISS,x,.72,13.4,1,.8,.5); } [.22,.52].forEach(y=>box(g,35.6,.09,.07,0xd8d0bc,0,y,13.38)); k.kasten(0,13.4,36,.35);
  leicht(g); verschmelze(g);
}

/* ---------- Leute ---------- */
function leute(k){
  const sc=k.scene;
  const marke=sc.children.length;
  /* Zugführerin neben der Tür */
  BF.mensch(k,sc,-.9,-8.6,-.25,{ haut:2, hemd:0x24407a, hose:0x1c2c52, muetze:0xc8362a, gr:1.15, phase:1 });
  k.kreis(-.9,-8.6,.42);
  /* Reisende laufen hin und her */
  [[[[-14.8,1],[-8.2,1.2],[-8.1,6.9],[-14.6,7.2]],1.15,0,{ haut:1, hemd:0xee7c22, hose:0x3a5a3a, hut:true, winkt:false }],
   [[[4.2,-6.4],[11.4,-6.2],[11,-2.9],[4,-3.4]],1.3,7,{ haut:0, hemd:0x8a4ab0, hose:0x3a3a4a, winkt:false, phase:2 }],
   [[[-1.6,8.4],[5.6,8.8],[5.2,10.3],[-4.8,10.5],[-5,8.8]],.95,3,{ haut:3, hemd:0x3a9448, hose:BF.BLAU, gr:.85, winkt:false, phase:4 }]].forEach(([weg,tempo,start,o],i)=>{
    const a=gruppe(sc,weg[0][0],0,weg[0][1]); a.userData.lebendig=true; const m=BF.mensch(k,a,0,0,Math.PI/2,o);
    if(i<2){ BF.gepaeck(m.g,.62,.04,0,Math.PI/2,i?0xe0a830:0x2f7a8a,.62); }
    laeufer(k,a,weg,tempo,start,7);
  });
  schattenlos(sc,marke);
}

/* ---------- Landschaft ringsum ---------- */
function haus(g,x,z,w,h,d,wand,dachF){
  const q=gruppe(g,x,0,z); box(q,w,h,d,wand,0,h/2,0);
  const hd=h*.55, l=Math.hypot(d/2+.3,hd), a=Math.atan2(hd,d/2+.3);
  [-1,1].forEach(s=>{ const p=box(q,w+.4,.16,l,dachF,0,h+hd/2,s*(d/2+.3)/2); p.rotation.x=s*a; });
  [-1,1].forEach(s=>{ for(let i=0;i<4;i++) box(q,.12,hd/4,d*(1-(i+.5)/4),wand,s*(w/2-.07),h+(i+.5)*hd/4,0); });
  for(let i=-1;i<=1;i++){ box(q,w*.16,h*.3,.06,BF.WEISS,i*w*.3,h*.62,d/2+.02); box(q,w*.12,h*.24,.08,0x7ac0ea,i*w*.3,h*.62,d/2+.03); }
  box(q,w*.16,h*.4,.08,BF.HOLZ2,w*.15,h*.2,d/2+.03);
}
function landschaft(k){
  const sc=k.scene, marke=sc.children.length, g=gruppe(sc,0,0,0);
  [[-21,-20,4,1.8,3,0xf0dcb0,0xb8442c],[-13,-24,3.4,1.9,3,0xd8785a,0x7a2c20],[-4,-21,3.6,1.7,2.8,0xf8f0e0,0x3a6a9a],[3,-26,4.4,2,3,0xe8c070,0xa83a28],[19.5,-22,4,1.8,3,0xf4e4d0,0xb8442c],[-31,-27,4,2,3,0xf0c8a0,0x5a4a6a]].forEach(a=>haus(g,...a));
  haus(g,-28,-3,5,3,7,0xc8684a,0x5a3a34); haus(g,-27,9,3.4,2,3,0xf0e0b8,0x3a7a5a);
  /* Felder */
  const halme=[];
  [[-20,-34,18,9,0xd8b84a,0xf0d060],[5,-37,20,10,0x8a5a34,0x6aa838],[28,-30,14,9,0xd8c030,0xf8e038],[35.5,2,12,16,0xc89c34,0xe6c050],[-27,22,14,10,0x8a5a34,0x6aa838]].forEach(([x,z,w,t,boden,pf],n)=>{
    box(g,w,.03,t,boden,x,.006+n*.001,z);
    for(let r=-t/2+.5;r<t/2;r+=1.1) for(let s=-w/2+.4;s<w/2;s+=.85) halme.push([x+s+(zufall()-.5)*.25,.25,z+r,.17,.4+zufall()*.25,.17,pf,zufall()*6]);
  });
  /* Straße rechts */
  box(g,3,.02,35,0x8a857c,25.5,.004,8.5); for(let z=-7.6;z<25;z+=2.4) box(g,.14,.01,1,BF.WEISS,25.5,.022,z);
  leicht(g); verschmelze(g);
  BF.viele(sc,new THREE.ConeGeometry(1,1,5),halme);
  const stamm=[], krone=[];
  const baum=(x,z,h,i)=>{ const c=[BF.LAUB,BF.LAUB2,BF.LAUB3,0x8ab848][i%4]; stamm.push([x,h*.25,z,h*.06,h*.5,h*.06,BF.RINDE]); krone.push([x,h*.68,z,h*.3,h*.28,h*.3,c],[x-h*.17,h*.55,z+.1,h*.2,h*.18,h*.2,c],[x+h*.18,h*.57,z,h*.21,h*.19,h*.2,c]); };
  for(let i=0;i<34;i++) baum(-62+i*3.8+zufall()*2,-44-zufall()*8,3+zufall()*3,i);
  [[-26,-17,3.6],[-17,-17.5,3],[-9,-17,3.4],[-7,-28,3.8],[.4,-18,2.8],[7.4,-19.5,3.6],[9.6,-27,3],[18,-17,3.4],[27,-18,4],[-37,-18,4],[34,-20,3.6],[19.8,-8,3],[20,3,2.6],[19.8,11,3.2]].forEach(([x,z,h],i)=>baum(x,z,h,i));
  for(let i=0;i<30;i++){ const s=i%2?1:-1, z=-14+(i>>1)*3; baum(s*(25.5+zufall()*2)+(s>0?4:-9),z,2.6+zufall()*1.6,i); baum(s*(40+zufall()*14),z-4+zufall()*5,3+zufall()*3,i+2); }
  BF.viele(sc,new THREE.CylinderGeometry(1,1.2,1,7),stamm); BF.viele(sc,GEO.sph,krone);
  const busch=[];
  for(let i=0;i<150;i++){ let x,z; if(i%3===0){ x=-36+zufall()*72; z=-14.7-zufall()*1.4; } else if(i%3===1){ x=(i%2?1:-1)*(18.9+zufall()*1.4); z=-10+zufall()*24; } else { x=-20+zufall()*40; z=14.8+zufall()*5; }
    const r=.28+zufall()*.3; busch.push([x,r*.45,z,r,r*.72,r,[0x4a8a34,0x5e9e3a,0x3c742c,0x80b248][i%4]]); if(i%3===0) busch.push([x,r*1.1,z+r*.4,.1,.08,.1,[BF.WEISS,BF.GELB,0xf07a9a][i%3]]); }
  BF.viele(sc,GEO.sph,busch);
  BF.wiesenschmuck(sc,-34,34,15.2,30,520,160);
  BF.wiesenschmuck(sc,-24,-18.7,-10,14,200,60); BF.wiesenschmuck(sc,18.7,20.8,-10,14,100,30);
  BF.wiesenschmuck(sc,-30,30,-18,-14.4,220,80);
  /* Hügel */
  const berge=gruppe(sc,0,0,0);
  [[-55,-66,28,7,0x8cbc70],[-14,-74,32,8,0xa4cc90],[30,-70,30,6,0x96c480],[66,-46,24,7,0x8cbc70],[-70,-20,22,6,0x96c480],[70,10,20,5,0xa4cc90],[-70,24,20,5,0x8cbc70]].forEach(([x,z,r,h,c])=>ball(berge,1,c,x,-.5,z,r,h,r*.5));
  /* Morgensonne tief am Himmel */
  ball(berge,3,basis(0xfff0a8),30,9,-70); ohneSchatten(berge); verschmelze(berge); schein(sc,'rgba(255,220,140,.9)',30,9,-66,18);
  /* Windrad dreht sich */
  { const w=gruppe(sc,11.5,0,-21), f=gruppe(w,0,0,0); rohr(f,.35,.8,2.8,0xf4ead8,0,1.4,0,10); ball(f,.45,0xb8442c,0,2.85,0,1,.8,1); box(f,.5,.8,.08,BF.HOLZ2,0,.4,.76); verschmelze(f);
    const r=gruppe(w,0,2.8,.75); r.userData.lebendig=true; for(let i=0;i<4;i++){ const a=gruppe(r,0,0,0); a.rotation.z=i*Math.PI/2; box(a,.09,1.9,.06,BF.HOLZ2,0,.95,0); box(a,.42,1.4,.04,BF.WEISS,.22,1.15,0); } ball(r,.18,BF.ROT,0,0,.06);
    k.anim.push(t=>{ r.rotation.z=t*.7; }); }
  /* Autos auf der Straße */
  [[BF.GELB,0,1],[BF.BLAU,.5,-1]].forEach(([c,v,s])=>{ const a=gruppe(sc,25.5+s*.7,0,0); a.userData.lebendig=true; const r=gruppe(a,0,0,0); box(r,1.1,.5,2.2,c,0,.5,0); box(r,1,.45,1.15,c,0,.95,-.1*s); box(r,1.04,.3,.95,BF.GLAS,0,.98,-.1*s); [-.55,.55].forEach(x=>[-.7,.7].forEach(z=>{ walze(r,.25,.16,BF.GUMMI,x,.27,z).rotation.z=Math.PI/2; })); verschmelze(r);
    k.anim.push(t=>{ a.position.z=s*(((t*.09+v)%1)*30-15)+9; }); });
  /* Wolken */
  [[-22,6,-34,1],[-3,7.4,-40,1.3],[15,6.4,-34,.9],[32,8,-44,1.2]].forEach(([x,y,z,s],i)=>{
    const w=gruppe(sc,x,y,z), m=basis(0xfff6ea); [[0,0,0,1.1],[-1.1,-.2,.1,.75],[1.15,-.18,0,.8],[.35,.4,-.2,.7]].forEach(([a,b,c,r])=>ball(w,r*s,m,a*s,b*s,c,1.3,.6,.8)); ohneSchatten(w); leicht(w); verschmelze(w);
    k.anim.push(t=>{ w.position.x=x+Math.sin(t*.05+i*1.7)*6; }); });
  /* Schwalben fliegen hinter dem Zug */
  for(let i=0;i<3;i++){ const v=gruppe(sc,0,3.6,-18), m=basis(0x28344e); v.userData.lebendig=true; ball(v,.12,m,0,0,0,2,.7,.7).castShadow=false; ball(v,.08,m,.22,.05,0).castShadow=false;
    const fl=[-1,1].map(s=>{ const f=gruppe(v,0,0,0); box(f,.16,.025,.48,m,-.04,0,s*.28).castShadow=false; return f; });
    k.anim.push(t=>{ const w=t*.35+i*2.1, r=7+i*3; v.position.set(Math.cos(w)*r*1.4-2,3.3+i*.35+Math.sin(t*1.4+i)*.2,-18+Math.sin(w)*r*.22); v.rotation.y=Math.atan2(-Math.cos(w)*r*.22,-Math.sin(w)*r*1.4); const a=Math.sin(t*9+i)*.6; fl[0].rotation.x=a; fl[1].rotation.x=-a; }); }
  schattenlos(sc,marke);
}

/* ---------- Gegenstände ---------- */
/* Tafel auf zwei Pfosten (für Karte, Wagenplan, Plakat) */
function pfostenTafel(g,w,h,y,rahmen,pfosten){
  [-1,1].forEach(s=>{ walze(g,.1,y+h/2,pfosten,s*(w/2+.18),(y+h/2)/2,-.02); ball(g,.15,BF.GOLD,s*(w/2+.18),y+h/2+.08,-.02); box(g,.4,.16,.55,BF.EISEN,s*(w/2+.18),.08,0); });
  box(g,w+.26,h+.26,.16,rahmen,0,y,0);
}
/* 1 Bahnsteig-Uhr: große runde Uhr auf grünem Pfosten */
function uhr(g,k){
  box(g,.7,.3,.7,DACH2,0,.15,0); walze(g,.12,2.4,BF.EISEN,0,1.4,0); walze(g,.2,.12,BF.GOLD,0,.45,0); walze(g,.2,.12,BF.GOLD,0,2.2,0);
  [-1,1].forEach(s=>{ ring(g,.24,.045,BF.EISEN,s*.28,2.28,0); });
  const Y=3.45;
  walze(g,1.14,.34,0x1f5a3a,0,Y,0).rotation.x=Math.PI/2; ring(g,1.12,.1,BF.GOLD,0,Y,.17); ball(g,.16,BF.GOLD,0,Y+1.26,0); walze(g,.06,.2,BF.GOLD,0,Y+1.14,0);
  const t=bild(256,256,c=>{ c.fillStyle='#fffdf2'; c.fillRect(0,0,256,256); c.fillStyle='#1a1a22'; c.textAlign='center'; c.textBaseline='middle'; c.font='700 28px Andika, Arial, sans-serif';
    for(let i=1;i<=12;i++){ const a=i*Math.PI/6; c.fillText(String(i),128+Math.sin(a)*98,128-Math.cos(a)*98); }
    c.strokeStyle='#1a1a22'; for(let i=0;i<60;i++){ const a=i*Math.PI/30; c.lineWidth=i%5?2:5; c.beginPath(); c.moveTo(128+Math.sin(a)*(i%5?118:114),128-Math.cos(a)*(i%5?118:114)); c.lineTo(128+Math.sin(a)*124,128-Math.cos(a)*124); c.stroke(); } });
  const z=new THREE.Mesh(new THREE.CircleGeometry(1.03,40),basis(0xffffff,{map:t})); z.position.set(0,Y,.185); g.add(z);
  const zeiger=(l,b,c,z0)=>{ const a=gruppe(g,0,Y,z0); a.userData.lebendig=true; box(a,b,l,.025,c,0,l*.4,0); return a; };
  const std=zeiger(.58,.11,BF.SCHWARZ,.21), min=zeiger(.88,.07,BF.SCHWARZ,.235), sek=zeiger(.9,.03,BF.ROT,.26);
  walze(g,.08,.06,BF.GOLD,0,Y,.28).rotation.x=Math.PI/2;
  std.rotation.z=-4.19;
  k.anim.push(tt=>{ sek.rotation.z=-Math.floor(tt)*Math.PI/30; min.rotation.z=-1.05-tt*.0105; });
  verschmelze(g); k.verdecker(g,1.6,-7.8,.5);
}
/* 2 Lichtsignal: hoher Mast mit schwarzem Kasten, oben leuchtet Rot */
function signal(g,k){
  box(g,.9,.3,.8,BF.STEIN,0,.15,0);
  for(let i=0;i<7;i++) walze(g,.12,.34,i%2?BF.WEISS:BF.ROT,0,.47+i*.34,0);
  box(g,1.15,2.15,.5,BF.SCHWARZ,0,3.75,0); walze(g,.575,.5,BF.SCHWARZ,0,4.82,0).rotation.x=Math.PI/2; box(g,1.25,.1,.58,0x30343a,0,2.66,0);
  [[4.6,0x6a1c14],[3.8,0x5a4a10],[3,0x10401c]].forEach(([y,c])=>{ ring(g,.34,.06,BF.METALL,0,y,.27); walze(g,.31,.05,c,0,y,.27).rotation.x=Math.PI/2; const d=ring(g,.38,.07,0x30343a,0,y+.03,.38,Math.PI); d.scale.z=2; });
  const l=gruppe(g,0,4.6,.31); l.userData.lebendig=true; ball(l,.3,basis(0xff3820),0,0,0,1,1,.3); ball(l,.08,basis(0xffc0b0),-.1,.1,.09,1,1,.3);
  const s=schein(g,'rgba(255,80,40,.75)',0,4.6,.55,1.5);
  k.anim.push(t=>{ const p=1+Math.sin(t*3)*.15; s.scale.set(1.5*p,1.5*p,1); });
  /* Leiter und Schild */
  [-.25,.25].forEach(v=>strich(g,[v,.3,-.38],[v,2.7,-.38],.03,BF.METALL)); for(let y=.55;y<2.6;y+=.3) strich(g,[-.25,y,-.38],[.25,y,-.38],.025,BF.METALL);
  box(g,.75,.5,.08,BF.WEISS,0,1.85,.17); box(g,.62,.37,.09,BF.ROT,0,1.85,.18); box(g,.4,.14,.1,BF.WEISS,0,1.85,.19);
  verschmelze(g); k.verdecker(g,8.4,-7.5,.55);
}
/* 3 Weichenschalter: Stellhebel mit Gewicht, davor ein kleines Stück Weiche */
function weiche(g){
  box(g,3,.08,2.2,0x9a948a,0,.04,0);
  for(let x=-1.3;x<=1.35;x+=.45) box(g,.2,.07,1.5,BF.HOLZ2,x,.11,.35);
  [[[-1.45,.9],[1.45,.9]],[[-1.45,.25],[1.45,.25]],[[-1.45,.9],[-.2,.72],[1.45,.02]],[[-1.45,.25],[-.5,.1],[.4,-.35]]].forEach(P=>{ for(let i=1;i<P.length;i++) strich(g,[P[i-1][0],.19,P[i-1][1]],[P[i][0],.19,P[i][1]],.05,0xc4ccd4); });
  box(g,1.5,.75,.75,0x2f5a9a,0,.45,-.65); box(g,1.62,.12,.86,0x1c3a6a,0,.86,-.65); [-.55,.55].forEach(x=>ball(g,.06,BF.GOLD,x,.62,-.26));
  strich(g,[0,.55,-.2],[.15,.22,.45],.05,BF.EISEN);
  /* großer roter Hebel mit Kugelgriff */
  strich(g,[0,.9,-.65],[-.95,2.55,-.65],.12,BF.ROT); ball(g,.3,BF.ROT,-1.03,2.69,-.65); strich(g,[-.5,1.75,-.52],[-.82,2.3,-.52],.05,BF.METALL);
  ring(g,.75,.06,BF.EISEN,0,.9,-.65,Math.PI);
  /* rundes Gewicht, halb gelb, halb schwarz */
  strich(g,[0,.9,-.65],[.8,1.4,-.5],.09,BF.EISEN);
  walze(g,.5,.3,BF.SCHWARZ,.9,1.48,-.45).rotation.x=Math.PI/2;
  const h=new THREE.Mesh(new THREE.CircleGeometry(.46,24,0,Math.PI),mat(BF.GELB)); h.position.set(.9,1.48,-.29); h.rotation.z=.4; g.add(h);
  ball(g,.09,BF.METALL,.9,1.48,-.27,1,1,.5);
}
/* 4 Wagenstandsanzeiger: Tafel mit dem Zug aus Lok und Wagen */
function wagenstand(g,k){
  pfostenTafel(g,4,1.9,2.25,0x2f6cb0,0x1c4472);
  const t=bild(1024,488,c=>{
    c.fillStyle='#fdfaf0'; c.fillRect(0,0,1024,488);
    ['#e8604a','#f2c030','#4aa860','#4a90d8'].forEach((f,i)=>{ c.fillStyle=f; c.fillRect(24+i*248,28,230,76); kreis2(c,139+i*248,66,30,'#fff'); for(let j=0;j<=i;j++) kreis2(c,139+i*248+(j-i/2)*13,66,5,'#1a2a4a'); });
    [0,1,2].forEach(i=>{ const x=30+i*236; c.fillStyle=['#c8362a','#2f6cb0','#c8362a'][i]; c.fillRect(x,176,218,128); c.fillStyle='#bfe6f4'; [0,1,2].forEach(j=>c.fillRect(x+14+j*68,192,52,40));
      kreis2(c,x+109,268,30,'#fff'); c.fillStyle='#1a1410'; c.font='700 46px Andika, Arial, sans-serif'; c.textAlign='center'; c.textBaseline='middle'; c.fillText(String(i+1),x+109,271); });
    vieleck(c,[[742,176],[900,176],[990,250],[996,304],[742,304]],'#c8362a'); vieleck(c,[[872,194],[906,194],[952,238],[872,238]],'#bfe6f4'); c.fillStyle='#fff'; c.fillRect(760,262,200,12);
    [60,190,300,430,540,660,780,940].forEach(x=>kreis2(c,x,320,25,'#2a2a30'));
    c.fillStyle='#6a6a72'; c.fillRect(20,346,984,10);
    c.fillStyle='#1a2a4a'; c.fillRect(300,408,380,22); vieleck(c,[[670,382],[750,419],[670,456]],'#1a2a4a');
    /* Standpunkt */
    kreis2(c,150,396,24,'#e8402c'); vieleck(c,[[130,410],[170,410],[150,456]],'#e8402c'); kreis2(c,150,396,9,'#fff');
  });
  BF.tafel(g,t,4,1.9,0,2.25,.09);
  box(g,4.5,.16,.55,0x1c4472,0,3.47,.06);
}
/* 5 Fahrradständer mit zwei bunten Fahrrädern */
function rad3(g,x,z,farbe){
  const f=gruppe(g,x,0,z);
  [-.7,.7].forEach(v=>{ ring(f,.52,.07,BF.GUMMI,v,.59,0); ring(f,.43,.025,BF.METALL,v,.59,0); for(let i=0;i<6;i++){ const a=i*Math.PI/6; strich(f,[v-Math.cos(a)*.43,.59-Math.sin(a)*.43,0],[v+Math.cos(a)*.43,.59+Math.sin(a)*.43,0],.012,BF.METALL); } ball(f,.08,BF.EISEN,v,.59,0); });
  [[[-.7,.59],[-.08,.54]],[[-.7,.59],[-.34,1.14]],[[-.08,.54],[-.4,1.26]],[[-.34,1.12],[.5,1.16]],[[-.08,.54],[.5,1.14]],[[.7,.59],[.45,1.42]]].forEach(([a,b])=>strich(f,[a[0],a[1],0],[b[0],b[1],0],.055,farbe));
  box(f,.42,.1,.2,BF.SCHWARZ,-.44,1.31,0); strich(f,[.45,1.42,0],[.35,1.52,0],.04,BF.EISEN); strich(f,[.35,1.52,-.28],[.35,1.52,.28],.04,BF.EISEN); [-.3,.3].forEach(v=>ball(f,.065,BF.SCHWARZ,.35,1.52,v));
  walze(f,.16,.05,BF.EISEN,-.08,.54,.05).rotation.x=Math.PI/2; strich(f,[-.08,.54,.1],[.1,.33,.12],.025,BF.EISEN); box(f,.2,.06,.14,BF.SCHWARZ,.12,.31,.14);
  return f;
}
function fahrradstaender(g){
  box(g,5,.08,1.9,BF.STEIN2,0,.04,0);
  [-2.35,-1.2,0,1.2,2.35].forEach(x=>{ ring(g,.45,.055,BF.METALL2,x,.75,-.45,Math.PI); [-.45,.45].forEach(v=>strich(g,[x+v,0,-.45],[x+v,.76,-.45],.055,BF.METALL2)); });
  strich(g,[-2.5,.35,-.55],[2.5,.35,-.55],.055,BF.METALL2);
  rad3(g,-1.2,.05,0xee7c22); const b=rad3(g,1.25,.35,0x2f8ad8);
  /* Korb am blauen Rad */
  box(b,.45,.32,.36,0xc8923a,.82,1.38,0); box(b,.5,.07,.41,0x8a5a22,.82,1.55,0);
}
/* 6 Streckenkarte: Landkarte mit Bahnlinie und Haltestellen */
function streckenkarte(g,k){
  pfostenTafel(g,3.5,2.15,2.1,BF.HOLZ,BF.HOLZ2);
  const t=bild(768,472,c=>{
    c.fillStyle='#d4e8a8'; c.fillRect(0,0,768,472);
    oval2(c,640,400,190,110,'#8ccaf0'); oval2(c,130,90,120,60,'#a8d080'); oval2(c,560,80,150,55,'#a8d080');
    c.strokeStyle='#5aaae0'; c.lineWidth=18; c.lineCap='round'; c.beginPath(); c.moveTo(200,0); c.bezierCurveTo(300,140,160,260,330,340); c.bezierCurveTo(430,390,480,350,560,390); c.stroke();
    [[70,120],[105,100],[140,128],[520,60],[560,92],[600,66],[420,440],[455,425]].forEach(([x,y])=>{ c.fillStyle='#6a4a28'; c.fillRect(x-3,y,6,16); vieleck(c,[[x-17,y+4],[x,y-28],[x+17,y+4]],'#2f7a34'); });
    vieleck(c,[[600,200],[660,110],[720,200]],'#a89880'); vieleck(c,[[644,134],[660,110],[676,134]],'#fff'); vieleck(c,[[650,205],[705,140],[760,205]],'#8a7c68');
    const P=[[70,390],[190,270],[330,220],[470,270],[600,260],[690,330]];
    const linie=(b,f,d)=>{ c.strokeStyle=f; c.lineWidth=b; c.setLineDash(d); c.beginPath(); P.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])); c.stroke(); c.setLineDash([]); };
    c.lineJoin='round'; linie(22,'#c8362a',[]); linie(8,'#fff',[16,18]);
    P.forEach(([x,y],i)=>{ kreis2(c,x,y,22,'#1a2a4a'); kreis2(c,x,y,15,i===0?'#f2c030':'#fff'); c.fillStyle='#f4e4c8'; c.fillRect(x-18,y-62,36,28); vieleck(c,[[x-24,y-62],[x,y-84],[x+24,y-62]],['#b8402c','#2f6cb0','#3a8a4a'][i%3]); c.fillStyle='#4a7ab0'; c.fillRect(x-6,y-54,12,20); });
  });
  BF.tafel(g,t,3.5,2.15,0,2.1,.09);
  const d=box(g,4.2,.14,.75,0xb0402c,0,3.42,.08); d.rotation.x=.25;
}
/* 7 Bahnsteig-Laterne: hohe alte Lampe aus Eisen */
function laterne(g,k){
  const F=0x23402f;
  rohr(g,.28,.46,.5,F,0,.25,0,12); rohr(g,.18,.26,.45,F,0,.7,0,12); walze(g,.1,2.7,F,0,2.25,0); [.98,1.7,3.5].forEach(y=>ring(g,.15,.06,BF.GOLD,0,y,0).rotation.x=Math.PI/2);
  [-1,1].forEach(s=>{ strich(g,[0,3.15,0],[s*.65,3.15,0],.05,F); ball(g,.09,BF.GOLD,s*.68,3.15,0); ring(g,.2,.035,F,s*.3,2.93,0); });
  rohr(g,.28,.14,.2,F,0,3.62,0,8);
  const glas=new THREE.Mesh(new THREE.CylinderGeometry(.46,.3,.8,6,1),basis(0xffeaa0)); glas.position.set(0,4.1,0); g.add(glas);
  for(let i=0;i<6;i++){ const a=i*1.047; strich(g,[Math.sin(a)*.31,3.7,Math.cos(a)*.31],[Math.sin(a)*.47,4.5,Math.cos(a)*.47],.035,F); }
  ring(g,.47,.045,F,0,4.5,0).rotation.x=Math.PI/2; kegel(g,.65,.42,F,0,4.73,0); ball(g,.12,BF.GOLD,0,5.0,0);
  const s=schein(g,'rgba(255,220,120,.6)',0,4.12,.15,2);
  k.anim.push(t=>{ const p=1+Math.sin(t*4.3)*.05+Math.sin(t*11)*.03; s.scale.set(2*p,2*p,1); });
  verschmelze(g); k.verdecker(g,-8.4,-.8,.4);
}
/* 8 Plakatwand mit großem Ferienbild */
function plakatwand(g){
  [-1.6,1.6].forEach(x=>{ box(g,.24,1.4,.24,BF.HOLZ2,x,.7,-.12); box(g,.5,.14,.9,BF.HOLZ3,x,.07,-.05); strich(g,[x,1.2,-.15],[x,.12,-.7],.07,BF.HOLZ3); });
  box(g,4.3,2.7,.18,BF.HOLZ,0,2.4,-.05);
  const t=bild(768,456,c=>{
    const v=c.createLinearGradient(0,0,0,300); v.addColorStop(0,'#4aa8ee'); v.addColorStop(1,'#d8f2ff'); c.fillStyle=v; c.fillRect(0,0,768,456);
    kreis2(c,630,95,58,'#ffd220'); c.strokeStyle='#ffd220'; c.lineWidth=10; c.lineCap='round'; for(let i=0;i<10;i++){ const a=i*.628; c.beginPath(); c.moveTo(630+Math.cos(a)*74,95+Math.sin(a)*74); c.lineTo(630+Math.cos(a)*90,95+Math.sin(a)*90); c.stroke(); }
    vieleck(c,[[0,300],[150,90],[300,300]],'#6a7ab0'); vieleck(c,[[103,156],[150,90],[197,156],[170,145],[150,165],[128,145]],'#fff'); vieleck(c,[[170,300],[330,140],[490,300]],'#8090c0');
    c.fillStyle='#1c8ac0'; c.fillRect(0,290,768,170); c.strokeStyle='#bfe8f8'; c.lineWidth=6; for(let i=0;i<16;i++){ const x=(i*149)%720, y=315+(i*37)%120; c.beginPath(); c.arc(x+20,y,18,.3,2.8); c.stroke(); }
    vieleck(c,[[380,372],[540,372],[510,408],[408,408]],'#a8442a'); c.fillStyle='#4a2a10'; c.fillRect(456,250,8,124); vieleck(c,[[464,252],[464,362],[550,362]],'#fff'); vieleck(c,[[455,270],[455,362],[392,362]],'#ff7a40');
    vieleck(c,[[560,456],[620,350],[768,330],[768,456]],'#f2d890');
    c.strokeStyle='#7a4a20'; c.lineWidth=16; c.beginPath(); c.moveTo(690,420); c.quadraticCurveTo(718,340,696,280); c.stroke(); [[-1,.5],[-.7,-.3],[0,-.7],[.7,-.3],[1,.5]].forEach(([a,b])=>oval2(c,696+a*38,280+b*32,48,14,'#2f9a40',Math.atan2(b,a)));
    c.strokeStyle='#fff'; c.lineWidth=18; c.strokeRect(0,0,768,456);
  });
  BF.tafel(g,t,3.9,2.32,0,2.4,.07);
  const d=box(g,4.7,.14,.8,0x2f6a5a,0,3.87,0); d.rotation.x=.25;
  [-1.2,1.2].forEach(x=>{ strich(g,[x,3.85,.15],[x,3.95,.55],.035,BF.EISEN); ball(g,.12,BF.GELB,x,3.9,.62,1.4,.7,1); });
}
/* 9 Trinkbrunnen aus blaugrünem Eisen mit Wasserstrahl */
function trinkbrunnen(g,k){
  const F=0x1f8a8a, F2=0x14605f;
  walze(g,.95,.16,BF.STEIN,0,.08,0); walze(g,.55,.12,0x6a6458,0,.19,0);
  rohr(g,.26,.42,1.05,F,0,.72,0,14); ring(g,.3,.07,BF.GOLD,0,1.1,0).rotation.x=Math.PI/2;
  /* weite Schale mit Wasser */
  rohr(g,.9,.3,.38,F,0,1.38,0,20); ring(g,.9,.08,BF.GOLD,0,1.57,0).rotation.x=Math.PI/2; walze(g,.83,.04,0x5ac0f4,0,1.58,0);
  walze(g,.17,1.1,F2,0,2.05,-.55); ball(g,.27,F,0,2.68,-.55); ball(g,.12,BF.GOLD,0,2.98,-.55);
  strich(g,[0,2.4,-.5],[0,2.42,-.08],.08,BF.GOLD); ball(g,.12,BF.GOLD,0,2.42,-.05);
  walze(g,.13,.08,BF.ROT,.27,2.1,-.55).rotation.z=Math.PI/2;
  const w=new THREE.MeshLambertMaterial({color:0x7ad4ff,transparent:true,opacity:.75,depthWrite:false});
  for(let i=0;i<9;i++){ const q=gruppe(g,0,2.4,0); q.userData.lebendig=true; ball(q,.085,w,0,0,0,.8,1.3,.8);
    k.anim.push(t=>{ const u=(t*1.2+i/9)%1; q.position.set(0,2.4+u*.12-u*u*.9,-.04+u*.45); }); }
  const wellen=gruppe(g,0,1.62,.4); wellen.userData.lebendig=true; ring(wellen,.2,.025,0xc8f0ff,0,0,0).rotation.x=Math.PI/2;
  k.anim.push(t=>{ const u=(t*1.3)%1; wellen.scale.set(.4+u,1,.4+u); });
  /* kleiner Napf unten und Pfützen */
  walze(g,.28,.12,F2,.62,.22,.45); walze(g,.23,.02,0x5ac0f4,.62,.29,.45);
}
/* 10 Taubenfamilie: zwei große und drei kleine Tauben picken Krümel */
function taubenfamilie(g,k){
  const kr=[]; for(let i=0;i<38;i++){ const a=zufall()*6.283, r=Math.sqrt(zufall())*1.2; kr.push([Math.cos(a)*r,.025,Math.sin(a)*r*.75,.035,.025,.035,i%2?0xe8b860:0xfae4b0]); }
  BF.viele(g,GEO.sph,kr);
  ball(g,.26,0xc8883c,.05,.13,.12,1.3,.65,1); ball(g,.2,0xf6dca4,.17,.16,.14,.8,.55,.85);
  BF.taube(k,g,-.95,0,-.15,-.25,{ gr:1.4, phase:0 });
  BF.taube(k,g,1.0,0,-.2,3.5,{ gr:1.3, farbe:0xe8e4dc, phase:2.2 });
  const kleine=[[-.45,.65,.8,0xa8b0c0,1.1],[.35,.72,2,0xb89a80,3.4],[.8,.55,2.7,0xd4d8e0,4.8]].map(([x,z,d,f,p])=>{ const t=BF.taube(k,g,x,0,z,d,{ gr:.95, farbe:f, phase:p }); return { t,p }; });
  g.children.forEach(c=>{ if(c.userData.lebendig) ohneSchatten(c); });
  k.anim.push(tt=>{ kleine.forEach(({t,p})=>{ t.g.position.y=Math.max(0,Math.sin(tt*2.2+p)-.8)*.6; const f=t.g.position.y>.005?Math.sin(tt*22)*.7:0; t.fluegel[0].rotation.x=-f; t.fluegel[1].rotation.x=f; }); });
}

const verstecke=[[-14.4,-9.2],[-11.4,-8],[-7.8,-7.2],[.2,-9.4],[6.2,-8.2],[12.6,-9],[13.4,-3.4],[2.2,-6.4],[-3.6,-1.8],[-12.6,-1.6],[-15,2.6],[-13.8,9],[-8.6,5.6],[-.8,5],[6.8,5.4],[13.6,.2],[14,7.6],[5.4,12.2],[-2.2,12.4],[-8,12.2]];
const gegenstaende=[
  { x:1.6, z:-7.8, steh:[1.4,-6.1], r:.5, treffer:[2.5,4.8,.9], baue:uhr },
  { x:8.4, z:-7.5, steh:[8.2,-5.8], kasten:[1.2,1], treffer:[1.6,5.2,.9], baue:signal },
  { x:13.9, z:-6.9, steh:[13,-4.9], kasten:[3,2.2], treffer:[3,3,2], baue:weiche },
  { x:-12.8, z:-6.2, steh:[-12.6,-4.2], kasten:[4.7,.7], treffer:[4.6,3.6,.8], baue:wagenstand },
  { x:-11.4, z:4.2, steh:[-11.2,6.1], kasten:[5,1.9], treffer:[5,1.9,1.7], baue:fahrradstaender },
  { x:4.2, z:-1.6, steh:[4.0,.35], kasten:[4.2,.7], treffer:[4.1,3.6,.8], baue:streckenkarte },
  { x:-8.4, z:-.8, steh:[-8.2,1], r:.55, treffer:[1.6,5.1,1.2], baue:laterne },
  { x:12.8, z:2, steh:[12,3.9], dreh:-.22, kasten:[4.5,1.6], treffer:[4.4,4,.9], baue:plakatwand },
  { x:2.6, z:4.4, steh:[2.4,6.5], r:1, treffer:[2,3.1,1.7], baue:trinkbrunnen },
  { x:-4.4, z:4.9, steh:[-4.4,6.9], r:1.35, treffer:[3,1.4,2], baue:taubenfamilie }
];

function baue(k){
  grund(k);
  zug(k);
  const tuer=wagentuer(k);
  dach(k);
  ausstattung(k);
  leute(k);
  landschaft(k);
  return { tuer, start:[-2.4,1.6] };
}
return { titel:'Das Gleis', himmel:HIMMEL, breite:B, tiefe:T, baue, gegenstaende, verstecke };
})();

/* Raum 3: Der Speisewagen. Sehr breiter, gemütlicher Wagen mit Mahagoniholz, gewölbter cremefarbener Deckenkante,
   vielen Fenstern mit vorbeiziehender Landschaft, Sitznischen, runden Tischen, Theke und roten Läufern.
   Gegenstände 1 bis 8 wie im 2D-Szenario, 9 und 10 sind neu.
   Ausgang: Schiebetür am Wagenübergang (Faltenbalg) rechts hinten, dahinter sieht man in den nächsten Wagen. */
RAEUME3D.bahnhof[2] = (function(){
const { ROT, ROT2, WEISS, CREME, GELB, ORANGE, BLAU, GRUEN, SCHWARZ, METALL, METALL2, EISEN, GOLD, HOLZ, HOLZ2, HOLZ3, HELLHOLZ, LAUB, LAUB2, LAUB3 } = BF;
const B=36, T=27, H=6.4, HINTEN=-13.5;
const AX=9;                      /* Mitte der Übergangstür */
const MAHA=0x7a3a20, MAHA2=0x582614, MESSING=0xd0a038, SAMTROT=0x9a2632, SAMTGRUEN=0x2a6a50, DECKE=0xf2e0b8, TUCH=0xf8f2e4, MARMOR=0xe8e0d4, KAFFEE=0x4a2410, GEBAECK=0xd89840, SILBER=0xc8d0d8;

const hell=m=>{ m.castShadow=false; return m; };
const flach=m=>{ m.rotation.x=Math.PI/2; return m; };   /* Walze/Ring nach vorn bzw. flach legen */
const quer=m=>{ m.rotation.z=Math.PI/2; return m; };    /* Walze entlang x */
const ohneSchatten=g=>g.traverse(m=>{ if(m.isMesh) m.castShadow=false; });
const gedreht=(par,x,y,z,dreh)=>{ const g=gruppe(par,x,y,z); g.rotation.y=dreh||0; return g; };
const durch=(f,o)=>mat(f,{ transparent:true, opacity:o, depthWrite:false });

/* ---------- Bilder (ohne Wörter) ---------- */
function laeuferBild(){
  return bild(512,128,(g)=>{ g.fillStyle='#8e2230'; g.fillRect(0,0,512,128);
    g.fillStyle='#e0b048'; g.fillRect(0,8,512,7); g.fillRect(0,113,512,7); g.fillStyle='#1e4a44'; g.fillRect(0,20,512,9); g.fillRect(0,99,512,9);
    for(let i=0;i<8;i++){ const x=32+i*64; g.fillStyle='#c0603c'; g.beginPath(); g.moveTo(x,36); g.lineTo(x+27,64); g.lineTo(x,92); g.lineTo(x-27,64); g.fill();
      g.fillStyle='#e8c060'; g.beginPath(); g.moveTo(x,50); g.lineTo(x+13,64); g.lineTo(x,78); g.lineTo(x-13,64); g.fill(); g.beginPath(); g.arc(x+32,64,6,0,7); g.fill(); } });
}
/* Speisekarte: Bilder von Tasse, Kuchen, Apfel, Brezel mit Linien und Punkten */
function karteBild(){
  return bild(384,480,(g)=>{ g.fillStyle='#fbf0d0'; g.fillRect(0,0,384,480); g.strokeStyle='#a87830'; g.lineWidth=8; g.strokeRect(14,14,356,452);
    g.fillStyle='#b0302a'; g.fillRect(36,34,312,62); g.fillStyle='#fbe0a0'; [-1,0,1].forEach(i=>{ g.beginPath(); g.arc(192+i*70,65,i?11:19,0,7); g.fill(); });
    const kreis=(x,y,r,f)=>{ g.fillStyle=f; g.beginPath(); g.arc(x,y,r,0,7); g.fill(); };
    [140,224,308,392].forEach((y,i)=>{
      if(i===0){ g.fillStyle='#3a74c0'; g.beginPath(); g.moveTo(52,y-18); g.lineTo(104,y-18); g.lineTo(96,y+26); g.lineTo(60,y+26); g.fill(); g.strokeStyle='#3a74c0'; g.lineWidth=7; g.beginPath(); g.arc(104,y,13,-1.4,1.4); g.stroke(); g.strokeStyle='#8a6a50'; g.lineWidth=4; [66,84].forEach(x=>{ g.beginPath(); g.moveTo(x,y-24); g.quadraticCurveTo(x+9,y-32,x,y-42); g.stroke(); }); }
      else if(i===1){ g.fillStyle='#d89840'; g.fillRect(50,y-6,64,34); g.fillStyle='#f6a8b8'; g.fillRect(50,y-16,64,12); g.fillStyle='#fff0e0'; g.fillRect(50,y+6,64,7); kreis(82,y-25,10,'#d0202c'); }
      else if(i===2){ kreis(70,y+4,22,'#d02c28'); kreis(94,y+4,22,'#d8382c'); g.fillStyle='#6a4020'; g.fillRect(80,y-34,5,18); g.fillStyle='#4a9a3a'; g.beginPath(); g.ellipse(97,y-24,13,7,-.4,0,7); g.fill(); }
      else { g.strokeStyle='#b87020'; g.lineWidth=10; g.beginPath(); g.arc(66,y,19,0,7); g.stroke(); g.beginPath(); g.arc(100,y,19,0,7); g.stroke(); g.beginPath(); g.moveTo(66,y+19); g.lineTo(100,y+19); g.stroke(); }
      g.fillStyle='#5a3a1c'; g.fillRect(138,y-10,i%2?120:146,9); g.fillStyle='#9a7a54'; g.fillRect(138,y+12,i%2?96:70,6);
      for(let j=0;j<=i%3;j++) kreis(336-j*17,y,6,'#b0302a'); });
    g.fillStyle='#a87830'; g.fillRect(80,440,224,6); });
}
/* Rezepttafel: Kreidebilder Schüssel, Eier, Mehltüte, Schneebesen, Ofen, Ziffern */
function rezeptBild(){
  return bild(512,384,(g)=>{ g.fillStyle='#24463a'; g.fillRect(0,0,512,384);
    for(let i=0;i<90;i++){ g.fillStyle='rgba(255,255,255,.035)'; g.fillRect(zufall()*480,zufall()*370,10+zufall()*40,3+zufall()*9); }
    const W='#f6f8f0'; g.strokeStyle=W; g.fillStyle=W; g.lineWidth=6; g.lineCap='round'; g.lineJoin='round';
    const linie=p=>{ g.beginPath(); p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])); g.stroke(); };
    g.font='700 52px Andika, Arial, sans-serif'; g.textBaseline='middle';
    /* Mehltüte, Ei, Milchflasche mit Mengen */
    linie([[56,50],[116,50],[124,126],[48,126],[56,50]]); linie([[56,50],[66,32],[80,50],[94,32],[116,50]]); g.fillStyle='#f4d060'; g.beginPath(); g.arc(86,92,14,0,7); g.fill();
    g.beginPath(); g.ellipse(226,86,28,40,0,0,7); g.stroke();
    linie([[346,126],[346,68],[358,52],[358,30],[388,30],[388,52],[400,68],[400,126],[346,126]]); g.fillStyle='#9ad0f8'; g.fillRect(352,88,42,32);
    g.fillStyle=W; g.fillText('2',60,164); g.fillText('3',212,164); g.fillText('1',360,164);
    linie([[150,86],[170,86]]); linie([[160,76],[160,96]]); linie([[288,86],[308,86]]); linie([[298,76],[298,96]]);
    /* Schüssel mit Schneebesen, Pfeil, Kuchen */
    g.beginPath(); g.arc(108,252,66,0,Math.PI); g.closePath(); g.stroke(); linie([[116,262],[160,200]]); g.beginPath(); g.ellipse(106,276,14,26,.62,0,7); g.stroke();
    g.strokeStyle='#f4d060'; linie([[206,270],[276,270]]); linie([[256,252],[278,270],[256,288]]); g.strokeStyle=W;
    linie([[320,316],[320,256],[450,256],[450,316],[320,316]]); g.strokeStyle='#f6a0b0'; linie([[322,280],[344,294],[366,278],[388,294],[410,278],[432,294],[448,282]]); g.fillStyle='#f05a60'; [352,386,420].forEach(x=>{ g.beginPath(); g.arc(x,238,11,0,7); g.fill(); });
    g.strokeStyle='rgba(255,255,255,.7)'; linie([[40,348],[200,348]]); linie([[240,348],[470,348]]); });
}
/* Zeitung: Balken statt Schrift, zwei Bilder */
function zeitungBild(){
  return bild(512,384,(g)=>{ g.fillStyle='#f6f2e6'; g.fillRect(0,0,512,384);
    g.fillStyle='#1c1c22'; g.fillRect(20,16,472,38); g.fillStyle='#f6f2e6'; for(let i=0;i<9;i++) g.fillRect(70+i*43,26,24,18);
    g.fillStyle='#1c1c22'; g.fillRect(20,62,472,4); g.fillRect(20,76,222,20); g.fillRect(272,76,190,20);
    /* Bild mit Lok */
    g.fillStyle='#9ac8ec'; g.fillRect(20,108,222,128); g.fillStyle='#6aa850'; g.fillRect(20,200,222,36); g.fillStyle='#c0342c'; g.fillRect(60,150,110,50); g.fillRect(60,130,54,24); g.fillStyle='#fff'; g.fillRect(70,138,32,16); g.fillStyle='#26262c'; g.fillRect(144,126,18,26); [78,112,150].forEach(x=>{ g.beginPath(); g.arc(x,204,15,0,7); g.fill(); });
    /* Bild mit Sonne und Bergen */
    g.fillStyle='#f4cc60'; g.fillRect(272,220,220,140); g.fillStyle='#e87830'; g.beginPath(); g.arc(430,258,26,0,7); g.fill(); g.fillStyle='#5a7a9a'; g.beginPath(); g.moveTo(272,360); g.lineTo(340,260); g.lineTo(390,330); g.lineTo(430,296); g.lineTo(492,360); g.fill();
    g.fillStyle='#6a6a74'; for(let y=252;y<364;y+=14){ g.fillRect(20,y,104,6); g.fillRect(138,y,104-(y%3)*12,6); } for(let y=108;y<208;y+=14){ g.fillRect(272,y,104,6); g.fillRect(388,y,104-(y%4)*9,6); }
    g.fillStyle='rgba(60,50,40,.28)'; g.fillRect(254,70,4,300); });
}

/* ---------- Ausgang: Schiebetür am Wagenübergang ---------- */
function baueUebergang(k,sc,hinten){
  /* nächster Wagen dahinter */
  const n=gruppe(hinten,0,0,0);
  hell(box(n,12,.06,7.6,0x9a7248,AX,-.04,HINTEN-4.2));
  for(let i=0;i<12;i++) hell(box(n,.05,.02,7.4,0x6a4828,AX-5.5+i,.0,HINTEN-4.3));
  hell(box(n,2.0,.025,7.4,0x2a5a6a,AX,.012,HINTEN-4.3)); [-1.05,1.05].forEach(a=>hell(box(n,.12,.03,7.4,MESSING,AX+a,.018,HINTEN-4.3)));
  box(n,12,5.4,.2,0xc89860,AX,2.7,HINTEN-8.1); box(n,12,1.5,.1,0x8a5a30,AX,.75,HINTEN-7.95); box(n,12,.14,.16,MAHA2,AX,1.55,HINTEN-7.95);
  [-1,1].forEach(v=>{ box(n,.2,5.4,7.2,0xb88450,AX+v*5.9,2.7,HINTEN-4.4); box(n,.1,1.5,7.2,0x8a5a30,AX+v*5.75,.75,HINTEN-4.4); });
  /* Pakete im Gepäckwagen */
  [[-3.7,0,-6.8,1.5,1.1],[-3.6,1.1,-6.9,1.0,.8],[3.8,0,-6.9,1.4,.9],[-4.8,0,-4.9,1.0,1.3],[4.6,0,-4.6,1.2,.8],[4.6,.8,-4.7,.8,.6]].forEach(([a,y,c,w,h],i)=>{ box(n,w,h,1.0,[0xc8a060,0xb08040,0xd8b878][i%3],AX+a,y+h/2,HINTEN+c); box(n,.14,h+.02,1.02,0x8a5a30,AX+a,y+h/2,HINTEN+c); });
  verschmelze(n); ohneSchatten(n);
  BF.zugfenster(k,hinten,AX,3.0,HINTEN-7.9,0,{ w:4.2, h:1.7, rahmen:MESSING, versatz:.3 });
  schein(hinten,'rgba(255,215,140,.4)',AX,2.6,HINTEN-4.6,5.0);
  /* Faltenbalg hinter der Wand */
  const bg=gruppe(hinten,AX,0,HINTEN);
  for(let i=0;i<6;i++){ const z=-.62-i*.24, a=i%2?1.95:1.75, f=i%2?0x34363c:0x55585e; [-1,1].forEach(v=>box(bg,.22,4.35,.22,f,v*a,2.17,z)); box(bg,a*2+.22,.22,.22,f,0,4.4+(i%2)*.14,z); }
  /* Übergangsblech mit Rillen */
  hell(box(bg,3.2,.05,2.0,METALL2,0,.025,-.9)); for(let i=0;i<7;i++) hell(box(bg,2.9,.03,.09,SILBER,0,.06,-.1-i*.27));
  /* Wulst und Rahmen zum Raum hin */
  [0,1,2].forEach(i=>{ const a=1.74+i*.2, z=.3-i*.11, f=i%2?0x60646c:0x2e3036; [-1,1].forEach(v=>box(bg,.2,4.25+i*.18,.14,f,v*a,(4.25+i*.18)/2,z)); box(bg,a*2+.2,.2,.14,f,0,4.3+i*.18,z); });
  [-1,1].forEach(v=>{ box(bg,.14,4.2,.12,MESSING,v*1.62,2.1,.4); [.5,3.7].forEach(y=>ball(bg,.1,GOLD,v*1.62,y,.48)); });
  box(bg,3.38,.16,.12,MESSING,0,4.22,.4);
  box(bg,1.1,.5,.2,EISEN,0,5.0,.28);
  /* Pfeil auf dem Schild über der Tür */
  box(bg,.42,.1,.04,GELB,-.09,5.0,.4); const sp=kegel(bg,.17,.26,GELB,.25,5.0,.4); sp.rotation.z=-Math.PI/2; sp.scale.z=.04;
  verschmelze(bg); ohneSchatten(bg);
  /* Signallampen: rot geschlossen, grün offen */
  const rot=[-1,1].map(v=>hell(ball(hinten,.15,basis(0xff4030),AX+v*.86,5.0,HINTEN+.32))), gruen=[-1,1].map(v=>{ const m=hell(ball(hinten,.15,basis(0x40f060),AX+v*.86,5.0,HINTEN+.32)); m.visible=false; return m; });
  /* zwei Türflügel, sie fahren in die Wand */
  let schloss=null;
  const fluegel=[-1,1].map(v=>{ const f=gruppe(hinten,AX+v*.8,0,HINTEN-.2); f.userData.lebendig=true;
    box(f,1.6,4.14,.12,0x3a6a8a,0,2.1,0);
    box(f,1.08,1.42,.05,MESSING,0,3.1,.07); box(f,.92,1.26,.07,BF.GLAS,0,3.1,.08); box(f,.06,1.0,.02,WEISS,-.22,3.15,.13).rotation.z=-.6;
    box(f,1.2,1.15,.05,0x2c5470,0,.95,.07); box(f,1.6,.16,.07,MESSING,0,.22,.08);
    box(f,.07,4.14,.14,0x1c2c3a,-v*.77,2.1,.02);
    strich(f,[v*.38,1.75,.1],[v*.38,2.65,.1],.045,GOLD);
    if(v<0){ schloss=BF.zahlenschloss(f,.8,2.0,.42); schloss.scale.setScalar(1.35); schloss.userData.lebendig=true; verschmelze(schloss); }
    verschmelze(f); return f; });
  const glanz=schein(hinten,'rgba(255,225,110,.4)',AX,2.0,HINTEN+.85,1.2);
  k.kasten(AX,-13.15,4.4,.8);
  return ausgang(k,{ name:'Tür zum nächsten Wagen', einfach:'Nächste Tür', steh:[AX,-11.2], durch:[AX,-16.4],
    treffer:{x:AX,y:2.2,z:-12.95,b:3.8,h:4.4,t:.9}, schildOben:[AX,5.1,-12.1], glanz:[AX,2.0,-12.6], losNach:1.5,
    bewege:(auf)=>{ const a=Math.max(0,Math.min(1,(auf-.04)/.88)), w=a*a*(3-2*a);
      fluegel.forEach((f,i)=>f.position.x=AX+(i?1:-1)*(.8+w*1.58)); schloss.visible=a<.3; glanz.visible=auf<.05;
      rot.forEach(m=>m.visible=a<.5); gruen.forEach(m=>m.visible=a>=.5); } });
}

/* ---------- Deckenkante und Wandschmuck ---------- */
/* gewölbte Deckenkante: seite 0 = Rückwand (entlang x), -1 links, 1 rechts */
function gewoelbe(par,seite){
  const g=gruppe(par,0,0,0), R=1.35, Y=5.25, N=7, st=R*Math.PI/2/N;
  for(let i=0;i<N;i++){ const a=(i+.5)*Math.PI/2/N, ein=R-R*Math.cos(a), y=Y+R*Math.sin(a), f=i===0?MESSING:(i%2?DECKE:0xead4a4);
    if(!seite){ box(g,B,st+.03,.08,f,0,y,HINTEN+ein).rotation.x=a; [-17.6,-11,-5.2,.0,6.2,11.45,15.15].forEach(x=>box(g,.18,st+.03,.14,MAHA,x,y,HINTEN+ein+.03).rotation.x=a); }
    else { const x=seite*(B/2-ein); box(g,.08,st+.03,T,f,x,y,0).rotation.z=seite*a; [-12.2,-7,-1.7,3.8,8.8,13.2].forEach(z=>box(g,.14,st+.03,.18,MAHA,x-seite*.03,y,z).rotation.z=seite*a); } }
  if(!seite) box(g,B,.14,.2,MAHA2,0,Y-.04,HINTEN+.08); else box(g,.2,.14,T,MAHA2,seite*(B/2-.08),Y-.04,0);
  verschmelze(g); ohneSchatten(g);
}
/* Vorhänge links und rechts eines Fensters (lokal: Blick nach +z) */
function vorhang(par,x,y,z,dreh,w,farbe){
  const g=gedreht(par,x,y,z,dreh);
  strich(g,[-w/2-.4,1.08,.3],[w/2+.4,1.08,.3],.045,MESSING); [-1,1].forEach(v=>ball(g,.09,GOLD,v*(w/2+.42),1.08,.3));
  [-1,1].forEach(v=>{ [0,1,2].forEach(i=>{ const a=v*(w/2+.18-i*.17); box(g,.2,1.05,.12,i%2?farbe:ROT2,a,.52,.26+(i%2)*.05); });
    box(g,.3,.9,.12,farbe,v*(w/2+.2),-.52,.28); box(g,.42,.13,.18,GOLD,v*(w/2+.17),-.06,.3); });
  box(g,w+.3,.12,.34,MAHA2,0,-.98,.17);
  verschmelze(g); ohneSchatten(g);
}
function wandlampe(par,x,y,z,dreh){
  const g=gedreht(par,x,y,z,dreh);
  box(g,.22,.42,.08,MESSING,0,-.18,.05); strich(g,[0,-.2,.06],[0,-.05,.36],.035,MESSING);
  rohr(g,.3,.12,.34,basis(0xffd890),0,.14,.36,12); flach(ring(g,.3,.025,MESSING,0,.31,.36));
  schein(g,'rgba(255,200,110,.5)',0,.3,.5,1.5);
  verschmelze(g);
}
function wanduhr(k,par,x,y,z){
  const g=gruppe(par,x,y,z);
  flach(walze(g,.55,.12,0xfff6e0,0,0,.08)); ring(g,.57,.08,MESSING,0,0,.15);
  for(let i=0;i<12;i++){ const a=i*Math.PI/6; box(g,.035,i%3?.07:.13,.02,SCHWARZ,Math.sin(a)*.43,Math.cos(a)*.43,.15).rotation.z=-a; }
  verschmelze(g); ohneSchatten(g);
  const zeiger=(l,br,f,zz)=>{ const q=gruppe(g,0,0,zz); q.userData.lebendig=true; box(q,br,l,.025,f,0,l/2-.05,0); return q; };
  const std=zeiger(.3,.07,SCHWARZ,.17), min=zeiger(.43,.045,SCHWARZ,.19), sek=zeiger(.45,.018,ROT,.21); ball(g,.05,GOLD,0,0,.23);
  k.anim.push(t=>{ std.rotation.z=-2.1-t*.008; min.rotation.z=-t*.1; sek.rotation.z=-Math.floor(t)*Math.PI/30; });
}

/* ---------- Deko am Boden (keine Tabletts, Körbe, Lampen, Zeitungen) ---------- */
/* Sitznische an einer Seitenwand: v = -1 links, 1 rechts */
function nische(par,v,z,samt){
  const g=gruppe(par,0,0,z), X=v*16.45;
  [-1,1].forEach(s=>{ box(g,2.8,.62,.8,MAHA2,X,.31,s*1.45); box(g,2.8,.24,.84,samt,X,.73,s*1.43);
    box(g,2.8,1.6,.24,MAHA,X,1.35,s*1.92); box(g,2.5,1.15,.1,samt,X,1.45,s*1.77); quer(walze(g,.15,2.82,samt,X,2.17,s*1.88));
    for(let i=0;i<4;i++) ball(g,.055,GOLD,X-.9+i*.6,1.55,s*1.71);
    box(g,.16,1.0,.9,MAHA,X-v*1.45,.55,s*1.45); ball(g,.13,MESSING,X-v*1.45,2.28,s*1.9); box(g,.16,2.2,.3,MAHA,X-v*1.45,1.1,s*1.9); });
  walze(g,.12,1.1,MESSING,X-v*.2,.55,0); walze(g,.45,.08,MAHA2,X-v*.2,.05,0);
  box(g,2.7,.12,1.3,MAHA,X,1.13,0); box(g,2.3,.04,1.34,TUCH,X,1.21,0); [-1,1].forEach(s=>box(g,2.3,.25,.03,TUCH,X,1.07,s*.68));
  /* Gedeck: zwei Teller mit Serviette, kleine Vase */
  [-1,1].forEach(s=>{ walze(g,.3,.03,SILBER,X-v*.45,1.25,s*.3); walze(g,.22,.035,WEISS,X-v*.45,1.26,s*.3); kegel(g,.13,.24,samt,X-v*.45,1.39,s*.3); });
  rohr(g,.07,.12,.34,BLAU,X+v*.65,1.4,0,10); strich(g,[X+v*.65,1.5,0],[X+v*.65,1.86,0],.018,LAUB3);
  for(let i=0;i<5;i++) ball(g,.08,v>0?GELB:0xf07a9a,X+v*.65+Math.cos(i*1.257)*.1,1.88,Math.sin(i*1.257)*.1); ball(g,.06,ORANGE,X+v*.65,1.93,0);
}
function stuhl(par,x,z,v,samt){
  const g=gruppe(par,x,0,z);
  [-.32,.32].forEach(a=>[-.32,.32].forEach(c=>walze(g,.055,.66,MAHA2,a,.33,c)));
  box(g,.82,.12,.82,MAHA,0,.68,0); box(g,.7,.12,.7,samt,0,.78,0);
  [-.32,.32].forEach(c=>strich(g,[v*.36,.7,c],[v*.46,1.75,c],.06,MAHA));
  box(g,.12,.5,.82,samt,v*.44,1.5,0); flach(walze(g,.08,.84,MAHA,v*.46,1.79,0));
}
/* runder Tisch mit zwei Stühlen (entlang x) */
function esstisch(k,par,x,z,tuch,samt){
  walze(par,.45,.08,MAHA2,x,.05,z); walze(par,.11,1.05,MAHA2,x,.55,z); walze(par,.92,.1,MAHA,x,1.1,z);
  walze(par,.86,.03,TUCH,x,1.165,z); rohr(par,.9,1.0,.34,tuch,x,.98,z,20,true); flach(ring(par,.89,.03,tuch,x,1.15,z));
  [-1,1].forEach(s=>{ walze(par,.27,.03,SILBER,x+s*.47,1.19,z+.08); walze(par,.2,.035,WEISS,x+s*.47,1.2,z+.08); box(par,.07,.025,.4,SILBER,x+s*.47,1.2,z-.38); });
  rohr(par,.08,.14,.38,0x58a0b8,x,1.37,z-.15,10);
  [[-.13,1.82,GELB],[.12,1.9,ROT],[0,2.0,WEISS]].forEach(([a,y,f])=>{ strich(par,[x,1.5,z-.15],[x+a,y,z-.15],.018,LAUB3); ball(par,.1,f,x+a,y,z-.15,1,.7,1); ball(par,.045,ORANGE,x+a,y+.07,z-.15); });
  stuhl(par,x-1.35,z,-1,samt); stuhl(par,x+1.35,z,1,samt);
  k.kasten(x,z,3.6,1.8);
}
function palme(k,par,x,z){
  const g=gruppe(par,x,0,z);
  rohr(g,.46,.32,.7,MESSING,0,.35,0,14); flach(ring(g,.46,.05,GOLD,0,.7,0)); walze(g,.42,.03,0x4a2a14,0,.69,0);
  strich(g,[0,.68,0],[0,1.7,0],.08,0x7a5428);
  for(let i=0;i<9;i++){ const a=i*Math.PI*2/9, hoch=i%2?2.35:1.95, m=[Math.cos(a)*.35,hoch,Math.sin(a)*.35], e=[Math.cos(a)*.68,hoch-.35,Math.sin(a)*.68];
    strich(g,[0,1.65,0],m,.035,LAUB3); ball(g,.22,i%2?LAUB:LAUB2,m[0],m[1],m[2],1.2,.35,1.2); strich(g,m,e,.025,LAUB3); ball(g,.16,i%3?LAUB2:LAUB,e[0],e[1],e[2],1.1,.35,1.1); }
  k.kreis(x,z,.55);
}
/* Theke links hinten mit Barhockern und Tassenbord */
function theke(k,par){
  const g=gruppe(par,-14.4,0,-12.65);
  box(g,6.4,1.4,1.2,MAHA,0,.7,0); box(g,6.6,.16,1.42,MARMOR,0,1.48,.03); box(g,6.44,.16,1.24,MAHA2,0,.08,0);
  for(let i=0;i<5;i++){ box(g,.98,.9,.06,MAHA2,-2.5+i*1.25,.75,.62); box(g,.76,.68,.07,0xa85a30,-2.5+i*1.25,.75,.64); }
  quer(walze(g,.05,6.4,MESSING,0,.32,.78));
  /* Tassenstapel, Gläser mit Keksen, Tellerstapel, Obstfreies Gebäckglas */
  [-2.7,-2.25].forEach(a=>{ for(let i=0;i<3;i++){ rohr(g,.17,.12,.22,i%2?WEISS:0x4a88b8,a,1.68+i*.22,-.1,10); } });
  [-.7,-.05].forEach((a,j)=>{ rohr(g,.26,.26,.5,j?0xe0b060:0xc87830,a,1.81,-.1,12); walze(g,.28,.08,MESSING,a,2.1,-.1); ball(g,.08,GOLD,a,2.18,-.1); for(let i=0;i<6;i++) ball(g,.07,0x8a4a1c,a+Math.cos(i)*.24,1.68+i*.07,-.1+Math.abs(Math.sin(i))*.2); });
  for(let i=0;i<6;i++) walze(g,.38-(i%2)*.02,.05,i%2?SILBER:WEISS,1.5,1.6+i*.055,0);
  rohr(g,.16,.24,.55,SILBER,2.6,1.84,-.1,12); ball(g,.17,SILBER,2.6,2.12,-.1,1,.6,1); ball(g,.06,SCHWARZ,2.6,2.25,-.1); strich(g,[2.75,1.75,-.1],[3.05,2.1,-.1],.045,SILBER); ring(g,.18,.035,SCHWARZ,2.37,1.88,-.1);
  k.kasten(-14.4,-12.7,6.6,1.6);
  [-16.5,-14.4,-12.3].forEach(x=>{ walze(par,.34,.06,MESSING,x,.04,-11.15); walze(par,.07,.85,MESSING,x,.45,-11.15); walze(par,.36,.18,SAMTROT,x,.95,-11.15); flach(ring(par,.23,.025,MESSING,x,.36,-11.15)); k.kreis(x,-11.15,.36); });
}
/* Geschirrschrank an der linken Wand */
function schrank(k,par,x,z){
  const g=gedreht(par,x,0,z,Math.PI/2);
  box(g,2.4,1.25,1.0,MAHA,0,.625,0); box(g,2.54,.12,1.14,MARMOR,0,1.3,0); [-.58,.58].forEach(a=>{ box(g,1.0,.9,.05,0xa85a30,a,.63,.52); ball(g,.07,GOLD,a-Math.sign(a)*.32,.7,.58); });
  [-1.1,1.1].forEach(a=>box(g,.12,.75,.4,MAHA,a,1.7,-.28)); box(g,2.3,.08,.44,MAHA,0,1.96,-.26);
  for(let i=0;i<4;i++){ if(i%2) flach(walze(g,.23,.05,i>1?0x4a88b8:WEISS,-.78+i*.52,2.23,-.36)); else rohr(g,.13,.09,.2,i?WEISS:ROT,-.78+i*.52,2.1,-.22,10); }
  rohr(g,.3,.24,.42,0xb86a38,-.55,1.58,0,14); ball(g,.12,SCHWARZ,-.55,1.82,0,1,.5,1); rohr(g,.2,.26,.34,SILBER,.45,1.54,.05,14); ring(g,.16,.03,SCHWARZ,.45,1.76,.05,Math.PI);
  k.kasten(x,z,1.2,2.6);
}
function garderobe(k,par,x,z){
  const g=gruppe(par,x,0,z);
  walze(g,.45,.1,MAHA2,0,.05,0); walze(g,.08,2.6,MAHA,0,1.35,0); ball(g,.14,MESSING,0,2.72,0);
  [0,1,2,3].forEach(i=>{ const a=i*Math.PI/2+.5, e=[Math.cos(a)*.42,2.42,Math.sin(a)*.42]; strich(g,[0,2.25,0],e,.035,MESSING); ball(g,.07,GOLD,e[0],e[1],e[2]); });
  walze(g,.36,.04,0x2a4a7a,-.45,2.43,-.25); ball(g,.22,0x2a4a7a,-.45,2.5,-.25,1,.75,1); box(g,.34,.9,.14,0x3a7a52,.37,1.8,.24); box(g,.12,1.0,.16,GELB,-.28,1.8,.3);
  k.kreis(x,z,.55);
}
function kofferstapel(k,par,x,z,dreh){
  const g=gedreht(par,x,0,z,dreh);
  BF.gepaeck(g,-.45,0,0,.05,0x8a4a24,1.35); BF.gepaeck(g,.75,0,.08,-.15,0x2a6a6a,1.1); BF.gepaeck(g,-.4,.84,0,-.1,0xc07a30,1.0);
  k.kasten(x,z,2.7,1.2);
}
/* niedriges Samtsofa vorn */
function sofa(k,par,x,z,samt){
  const g=gruppe(par,x,0,z);
  box(g,3.4,.4,1.1,MAHA2,0,.28,0); [-1.5,1.5].forEach(a=>[-.4,.4].forEach(c=>ball(g,.12,MESSING,a,.1,c)));
  [-.82,.82].forEach(a=>box(g,1.58,.28,.9,samt,a,.62,-.08)); box(g,3.4,.7,.28,samt,0,.82,.45); quer(walze(g,.15,3.42,samt,0,1.18,.45));
  [-1,1].forEach(v=>{ box(g,.28,.55,1.1,MAHA,v*1.76,.55,0); flach(walze(g,.18,1.12,samt,v*1.76,.86,0)); });
  ball(g,.32,GELB,-1.15,.92,.15,1,.9,.45); ball(g,.32,0x3a8ab0,1.15,.92,.15,1,.9,.45);
  k.kasten(x,z,3.9,1.4);
}

/* ---------- Raum ---------- */
function baue(k){
  const sc=k.scene;
  const h=BF.huelle(k,{ B,T,H, dunkel:0x22120c, himmelLicht:0xffe6c4, grund:0x6a4430, staerke:.74, sonne:0xffd8a0, sonneStaerke:.38,
    wandBild:BF.bretterBild([158,88,50],'#3a1a0c'), bodenBild:BF.dielenBild([176,120,70]), bodenWdh:[B/8,T/8], leiste:MAHA2, sockel:1.7, sockelFarbe:0x8a4426, oeffnung:{x:AX,b:3.3,h:4.2} });
  const hinten=h.hinten, links=h.links, rechts=h.rechts;
  const tuer=baueUebergang(k,sc,hinten);

  /* ---------- Rückwand ---------- */
  const dh=gruppe(hinten,0,0,0);
  [[-13.8,4.0,0],[-8.4,3.6,.27],[3.3,3.6,.55],[16.45,1.7,.8]].forEach(([x,w,v],i)=>{ ohneSchatten(BF.zugfenster(k,hinten,x,3.6,HINTEN,0,{ w, h:1.65, rahmen:MESSING, versatz:v }));
    if(i<3) vorhang(dh,x,3.6,HINTEN,0,w,SAMTROT); });
  gewoelbe(hinten,0);
  wanduhr(k,hinten,-5.15,4.15,HINTEN);
  [-.0,6.25,-11.0].forEach(x=>wandlampe(dh,x,3.3,HINTEN,0));
  verschmelze(dh); ohneSchatten(dh);
  /* ---------- Seitenwände ---------- */
  const seite=(wand,v,fz,lz)=>{ const X=v*B/2, D=-v*Math.PI/2, d=gruppe(wand,0,0,0);
    fz.forEach((z,i)=>{ ohneSchatten(BF.zugfenster(k,wand,X,3.6,z,D,{ w:3.2, h:1.65, rahmen:MESSING, versatz:(i*.23+(v>0?.1:.4))%1 })); vorhang(d,X,3.6,z,D,3.2,v<0?SAMTGRUEN:SAMTROT); });
    lz.forEach(z=>wandlampe(d,X,3.3,z,D));
    verschmelze(d); ohneSchatten(d);
    gewoelbe(wand,v); };
  seite(links,-1,[-9.7,-4.7,.8,6.4,11.2],[-2.0,3.6,8.8]);
  seite(rechts,1,[-8.4,-2.8,2.8,8.4],[-12.1,-5.6,0,5.6,11.8]);

  /* ---------- Möbel und Deko am Boden ---------- */
  const v=gruppe(sc,0,0,0);
  theke(k,v);
  schrank(k,v,-17.35,-9.4);
  [[-8.4,SAMTGRUEN],[-2.8,SAMTROT],[2.8,SAMTGRUEN],[8.4,SAMTROT]].forEach(([z,s])=>{ nische(v,1,z,s); k.kasten(16.4,z,3.2,4.2); });
  [[.8,SAMTROT],[6.4,SAMTGRUEN],[11.2,SAMTROT]].forEach(([z,s])=>{ nische(v,-1,z,s); k.kasten(-16.4,z,3.2,4.2); });
  esstisch(k,v,-1.3,-5.7,0xc84a3a,SAMTGRUEN);
  esstisch(k,v,12.7,.9,0x3a7a9a,SAMTROT);
  esstisch(k,v,-3.6,7.6,0xd8a030,SAMTROT);
  esstisch(k,v,4.4,8.4,0x4a8a58,SAMTGRUEN);
  palme(k,v,-5.5,-12.7); palme(k,v,6.25,-12.7); palme(k,v,11.4,-12.75); palme(k,v,17.0,-12.4);
  palme(k,v,-13.3,9.6); palme(k,v,.4,12.4);
  garderobe(k,v,17.0,12.2);
  sofa(k,v,-9.2,12.25,SAMTGRUEN); sofa(k,v,10.6,12.25,SAMTROT);
  kofferstapel(k,v,-4.4,12.35,0); kofferstapel(k,v,5.0,12.35,.0);
  kofferstapel(k,v,12.9,6.6,.12);
  verschmelze(v);

  /* rote Läufer: quer durch den Wagen und zum Ausgang (flach, nicht fest) */
  const lt=laeuferBild(); lt.wrapS=THREE.RepeatWrapping;
  const bahn=(l,br,x,z,y,dreh)=>{ const t=lt.clone(); t.needsUpdate=true; t.wrapS=THREE.RepeatWrapping; t.repeat.set(l/(br*4),1);
    const m=new THREE.Mesh(new THREE.PlaneGeometry(l,br),new THREE.MeshLambertMaterial({map:t})); m.rotation.x=-Math.PI/2; m.rotation.z=dreh||0; m.position.set(x,y,z); m.receiveShadow=true; sc.add(m); };
  bahn(27.4,2.8,-.4,1.0,.014,0); bahn(12.6,2.4,AX-.0,-6.6,.018,Math.PI/2); bahn(7.6,2.0,-8.4,-8.0,.016,Math.PI/2);
  /* Messingnägel als Bodenmuster entlang der Läufer */
  const naegel=[];
  for(let x=-13.6;x<13;x+=1.1){ [-.75,2.75].forEach(z=>naegel.push([x,.02,z,.09,.015,.09,MESSING])); }
  for(let z=-11.8;z<-1;z+=1.1){ [-1.5,1.5].forEach(a=>naegel.push([AX+a,.02,z,.09,.015,.09,MESSING])); }
  BF.viele(sc,GEO.cyl,naegel);

  /* ---------- Licht ---------- */
  flacker(k,-8.6,4.2,-10.2,0xffc878,.3,13); flacker(k,2.4,4.4,-9.6,0xffd090,.24,13); flacker(k,AX,4.8,-11.2,0xffe0b0,.2,9);
  flacker(k,-13.8,4.0,4.0,0xffb060,.3,14); flacker(k,13.8,4.0,3.0,0xffb060,.3,14);

  /* ---------- Leute ---------- */
  const sitzt=(x,z,dreh,o)=>{ const m=BF.mensch(k,sc,x,z,dreh,Object.assign({ gr:1.02, winkt:false },o)); m.g.position.y=.14; ohneSchatten(m.g); return m; };
  sitzt(-16.0,6.4-1.38,0,{ haut:2, hemd:0x7a4a9a, hose:0x3a3a4a, phase:1.1 });
  sitzt(15.7,-2.8+1.25,Math.PI,{ haut:1, hemd:0x2a8a7a, hose:0x4a3a2a, phase:3.4 });
  sitzt(15.8,8.4-1.38,0,{ haut:0, hemd:ORANGE, hose:BLAU, phase:5.0, gr:.9 });
  /* Kellner mit Tuch über dem Arm läuft durch den Wagen */
  const kellner=gruppe(sc,-6.0,0,-8.4), km=BF.mensch(k,kellner,0,0,Math.PI/2,{ haut:3, hemd:0xf4f0e8, hose:SCHWARZ, muetze:ROT2, winkt:false });
  box(km.armL,.24,.34,.26,BLAU,0,-.34,0); box(km.g,.18,.1,.06,ROT,0,1.26,.25);
  laeufer(k,kellner,[[-5.8,-8.6],[2.2,-8.6],[6.2,-7.2],[6.4,-.2],[-5.4,-1.0],[-5.6,-3.4]],1.15,0,9);
  const kind=gruppe(sc,-1,0,4.2); BF.mensch(k,kind,0,0,Math.PI/2,{ gr:.8, haut:2, hemd:GELB, hose:ROT2, phase:2 });
  laeufer(k,kind,[[-6.8,3.6],[-1.0,4.8],[5.2,4.4],[3.4,5.8],[-5.6,5.6]],1.0,4,8);

  return { tuer, start:[2.2,1.4] };
}

/* Verstecke für die Edelsteine */
const verstecke=[[-13.2,-9.2],[-11.6,-4.6],[-5.4,-9.6],[.6,-9.6],[5.8,-10.0],[13.6,-9.4],[-13.4,-2.0],[-5.2,-4.4],[1.6,-3.0],[8.6,-8.8],
  [-13.4,3.4],[-5.8,1.6],[2.4,3.0],[7.2,.0],[13.2,4.0],[-7.0,8.8],[.4,6.6],[7.8,7.4],[-11.6,10.2],[13.6,10.2]];

/* Gegenstände: Reihenfolge = ort 1 bis 10. steh = Platz der Figur davor, treffer = Tippfläche [Breite, Höhe, Tiefe] */
const gegenstaende=[
  { x:-2.65, z:HINTEN, wand:'hinten', steh:[-2.65,-11.3], kasten:[2.8,.8], treffer:[2.8,3.4,.8], trefferY:1.35, baue(g,k){ /* 1 Speisekarte */
      box(g,2.56,3.12,.1,MAHA2,0,3.05,.1); BF.tafel(g,karteBild(),2.24,2.8,0,3.05,.17);
      [-1,1].forEach(s=>box(g,.16,3.12,.16,GOLD,s*1.2,3.05,.18)); [1.57,4.53].forEach(y=>box(g,2.56,.16,.16,GOLD,0,y,.18));
      [-1.2,1.2].forEach(x=>[1.57,4.53].forEach(y=>ball(g,.14,ROT,x,y,.27)));
      /* Kochmütze als Schmuck oben */
      walze(g,.2,.2,WEISS,0,4.73,.24); [-.17,0,.17].forEach((a,i)=>ball(g,.17,WEISS,a,4.9+(i===1?.07:0),.24,1,1,.6)); } },
  { x:-8.4, z:-12.15, steh:[-8.4,-10.1], kasten:[3.8,1.8], treffer:[3.7,3.0,1.8], baue(g,k){ /* 2 Kaffeemaschine */
      box(g,3.4,1.2,1.4,0x1e5a58,0,.6,0); box(g,3.62,.14,1.6,MARMOR,0,1.27,0); [-.85,.85].forEach(a=>{ box(g,1.35,.8,.05,0x2e7a74,a,.62,.72); ball(g,.08,GOLD,a,.82,.78); });
      /* große Maschine */
      box(g,2.3,.16,1.15,EISEN,0,1.42,0); box(g,2.3,1.15,.55,ROT,0,2.05,-.3); box(g,2.45,.34,1.15,SILBER,0,2.5,-.02); box(g,2.3,.1,1.05,ROT2,0,2.72,-.02);
      [-1.15,1.15].forEach(a=>{ box(g,.18,1.15,1.1,SILBER,a,2.05,-.03); ball(g,.11,GOLD,a,2.8,.4); });
      [-.55,.55].forEach(a=>{ walze(g,.24,.2,METALL2,a,2.24,.2); walze(g,.17,.12,SILBER,a,2.1,.2); strich(g,[a,2.14,.3],[a,2.06,.85],.065,SCHWARZ); [-.08,.08].forEach(b=>walze(g,.03,.14,SILBER,a+b,1.99,.2));
        walze(g,.31,.03,WEISS,a,1.52,.24); rohr(g,.22,.15,.28,WEISS,a,1.68,.24,14); walze(g,.19,.02,KAFFEE,a,1.82,.24); ring(g,.09,.025,WEISS,a+.23,1.69,.24); });
      flach(walze(g,.2,.08,WEISS,0,2.1,.01)); ring(g,.21,.03,GOLD,0,2.1,.06); box(g,.03,.17,.02,ROT,.04,2.14,.08).rotation.z=-.5;
      [-.8,-.55,.55,.8].forEach((a,i)=>ball(g,.065,[0x40e060,GELB,GELB,0x40e060][i],a,2.5,.58));
      [-.75,-.3,.15].forEach((a,i)=>{ rohr(g,.19,.13,.24,i%2?0x4a88b8:WEISS,a,2.9,-.1,12); });
      /* Bohnenbehälter */
      rohr(g,.34,.2,.46,KAFFEE,.72,3.0,-.1,12); walze(g,.37,.08,SCHWARZ,.72,3.27,-.1); ball(g,.08,GOLD,.72,3.35,-.1);
      const dampf=[]; for(let i=0;i<8;i++){ const m=basis(0xffffff,{transparent:true,opacity:.4,depthWrite:false}); dampf.push(hell(ball(g,.12,m,0,2,.2))); }
      k.anim.push(t=>{ dampf.forEach((d,i)=>{ const u=(t*.45+i/8)%1, a=i%2?.55:-.55; d.position.set(a+Math.sin(u*7+i)*.09+(a*.55*u),1.9+u*1.5,.55+Math.sin(u*3)*.12); d.scale.setScalar(.035+u*.085); d.material.opacity=.55*(1-u)*Math.min(1,u*5); }); }); } },
  { x:-8.4, z:-3.2, steh:[-8.0,-1.15], r:1.35, treffer:[2.9,2.3,2.3], baue(g,k){ /* 3 Tablett mit Tasse */
      /* Klappgestell */
      [-.75,.75].forEach(c=>{ strich(g,[-.85,.04,c],[.75,1.2,c],.075,MAHA2); strich(g,[.85,.04,c],[-.75,1.2,c],.075,MAHA2); ball(g,.09,MESSING,0,.62,c*1.05); });
      [-.75,.75].forEach(a=>flach(walze(g,.06,1.6,MAHA,a,1.2,0)));
      const t=gruppe(g,0,1.34,0); t.rotation.x=.16;
      walze(t,1,.1,0xc8843c,0,0,0).scale.set(1.45,.1,1.0); walze(t,1,.04,0xe8b870,0,.07,0).scale.set(1.28,.04,.84);
      const rand=flach(ring(t,1,.075,MAHA,0,.12,0)); rand.scale.set(1.4,.95,1.4);
      [-1,1].forEach(s=>{ const gr=flach(ring(t,.26,.065,GOLD,s*1.48,.14,0)); gr.scale.set(.8,1.2,1); });
      /* große Tasse mit Untertasse */
      walze(t,.46,.05,WEISS,-.45,.13,.15); flach(ring(t,.45,.03,BLAU,-.45,.16,.15)); rohr(t,.32,.23,.42,WEISS,-.45,.36,.15,18); flach(ring(t,.3,.035,BLAU,-.45,.57,.15)); walze(t,.28,.02,KAFFEE,-.45,.565,.15); ring(t,.14,.045,WEISS,-.79,.37,.15);
      /* Kännchen */
      ball(t,.33,0x4a88b8,.58,.4,-.25,1,.95,1); walze(t,.2,.07,0x2a5a88,.58,.7,-.25); ball(t,.08,GOLD,.58,.78,-.25); strich(t,[.32,.38,-.25],[.06,.68,-.25],.06,0x4a88b8); ring(t,.17,.045,0x2a5a88,.92,.43,-.25);
      /* Hörnchen und Löffel */
      [[-.22,.06,.11],[0,0,.16],[.22,.06,.11]].forEach(([a,c,r])=>ball(t,r,GEBAECK,.55+a,.22,.38+c,1.25,.85,1)); [-.4,.4].forEach(a=>ball(t,.07,0xb87028,.55+a,.18,.52));
      strich(t,[-.1,.13,.55],[.18,.13,.66],.025,SILBER); ball(t,.08,SILBER,-.12,.14,.54,1.3,.35,1);
      const dampf=[0,1,2].map(i=>hell(ball(t,.09,durch(0xffffff,.5).clone(),-.45,.7,.15)));
      k.anim.push(z=>{ dampf.forEach((d,i)=>{ const u=(z*.4+i/3)%1; d.position.set(-.45+Math.sin(u*8+i)*.1,.65+u*.85,.15); d.scale.setScalar(.05+u*.12); d.material.opacity=.55*(1-u); }); }); } },
  { x:4.3, z:-3.9, steh:[4.0,-1.85], r:1.35, treffer:[2.6,2.9,2.4], baue(g,k){ /* 4 Obstkorb */
      walze(g,.55,.1,MAHA2,0,.05,0); walze(g,.18,.8,MAHA,0,.48,0); walze(g,1.15,.12,MAHA,0,.92,0); flach(ring(g,1.15,.05,MESSING,0,.92,0));
      const W1=0xc88c3c, W2=0x8a5a20;
      rohr(g,1.08,.72,.58,W2,0,1.27,0,24,true); walze(g,.72,.06,W2,0,1.02,0);
      [0,1,2,3].forEach(i=>flach(ring(g,.76+i*.1,.07,i%2?W1:0xdca854,0,1.07+i*.16,0)));
      for(let i=0;i<16;i++){ const a=i*Math.PI/8; strich(g,[Math.cos(a)*.76,1.0,Math.sin(a)*.76],[Math.cos(a)*1.14,1.56,Math.sin(a)*1.14],.035,W1); }
      flach(ring(g,1.12,.1,W1,0,1.56,0));
      const henkel=ring(g,1.12,.075,W2,0,1.56,-.25,Math.PI); henkel.scale.y=1.15;
      walze(g,.95,.1,W2,0,1.42,0);
      /* Äpfel, Orangen, Birne */
      [[-.65,1.62,.3,ROT],[-.2,1.68,.55,0x8ac83a],[.65,1.62,.28,ORANGE],[.3,1.65,.55,ROT],[-.5,1.68,-.35,ORANGE],[.5,1.7,-.35,ROT],[0,1.94,.05,ROT]].forEach(([a,y,c,f])=>{ ball(g,.28,f,a,y,c,1,.95,1); strich(g,[a,y+.24,c],[a+.05,y+.37,c],.022,HOLZ3); ball(g,.07,LAUB2,a+.13,y+.31,c,1.6,.4,1); });
      ball(g,.25,0xe8d040,-.5,1.92,.08); ball(g,.15,0xe8d040,-.5,2.16,.08); strich(g,[-.5,2.28,.08],[-.46,2.42,.08],.022,HOLZ3);
      /* Bananen */
      [0,1,2].forEach(i=>{ const b=ring(g,.52,.095,i===1?0xf6c820:GELB,.28+i*.04,2.36-i*.07,.05+i*.17,Math.PI*.75); b.rotation.z=Math.PI*1.12+i*.08; });
      ball(g,.1,HOLZ3,.77,2.2,.14);
      /* Trauben am Rand */
      [[0,0,0],[-.18,0,0],[.18,0,0],[-.09,-.17,.08],[.09,-.17,.08],[0,-.33,.12],[0,-.1,.1]].forEach(([a,y,c])=>ball(g,.13,0x7a3a9a,.05+a,1.65+y,1.02+c)); ball(g,.16,LAUB,.22,1.8,1.02,1.4,.3,1); } },
  { x:9.8, z:4.1, steh:[9.4,6.0], r:1.15, treffer:[2.4,3.4,2.2], baue(g,k){ /* 5 Tischlampe */
      walze(g,.6,.1,MAHA2,0,.05,0); walze(g,.14,1.0,MAHA,0,.55,0); ball(g,.22,MAHA2,0,.55,0,1,.7,1); walze(g,1.0,.12,MAHA,0,1.1,0); flach(ring(g,1.0,.06,MESSING,0,1.1,0));
      walze(g,.78,.03,0x2a6a50,0,1.18,0);
      walze(g,.48,.12,MESSING,0,1.24,0); ball(g,.34,MESSING,0,1.5,0,1,.85,1); walze(g,.09,.9,GOLD,0,2.0,0); ball(g,.17,GOLD,0,1.9,0,1,.7,1);
      /* Schirm */
      rohr(g,.5,1.02,.88,mat(0xe04a30,{side:THREE.DoubleSide,emissive:0x6a1a08}),0,2.7,0,24,true);
      flach(ring(g,1.02,.055,GOLD,0,2.27,0)); flach(ring(g,.5,.045,GOLD,0,3.14,0)); walze(g,.5,.04,0xb03020,0,3.13,0); ball(g,.12,GOLD,0,3.24,0);
      for(let i=0;i<20;i++){ const a=i*Math.PI/10; strich(g,[Math.cos(a)*1.02,2.25,Math.sin(a)*1.02],[Math.cos(a)*1.03,2.07,Math.sin(a)*1.03],.025,GELB); }
      ball(g,.24,basis(0xfff4c0),0,2.4,0);
      const licht=schein(g,'rgba(255,210,120,.55)',0,2.25,.2,3.0);
      /* Zugschnur */
      const schnur=gruppe(g,.45,2.5,.55); schnur.userData.lebendig=true; strich(schnur,[0,0,0],[0,-.85,0],.018,GOLD); ball(schnur,.09,GOLD,0,-.9,0);
      k.anim.push(t=>{ schnur.rotation.z=Math.sin(t*2.2)*.13; const s=2.9+Math.sin(t*3.1)*.18; licht.scale.set(s,s,1); }); } },
  { x:13.45, z:HINTEN, wand:'hinten', steh:[13.4,-11.3], kasten:[3.2,.8], treffer:[3.2,3.0,.8], trefferY:1.45, baue(g,k){ /* 6 Rezepttafel */
      box(g,2.96,2.42,.1,HOLZ3,0,3.05,.1); BF.tafel(g,rezeptBild(),2.7,2.02,0,3.07,.17);
      [-1,1].forEach(s=>box(g,.18,2.42,.18,HELLHOLZ,s*1.43,3.05,.18)); [1.9,4.2].forEach(y=>box(g,3.04,.18,.18,HELLHOLZ,0,y,.18));
      box(g,2.9,.1,.42,HOLZ,0,1.77,.3); [[-.9,WEISS],[-.55,GELB],[-.2,0xf8a0b8]].forEach(([a,f])=>quer(walze(g,.05,.28,f,a,1.87,.36))); box(g,.5,.16,.24,BLAU,.85,1.9,.34);
      /* Kochlöffel und Schneebesen oben gekreuzt */
      strich(g,[-.5,4.35,.22],[.4,4.75,.22],.045,HELLHOLZ); ball(g,.16,HELLHOLZ,.48,4.79,.22,1.3,.85,.4); strich(g,[.5,4.35,.25],[-.2,4.66,.25],.04,SILBER); [.0,.7,-.7].forEach(a=>{ const r=ring(g,.18,.018,SILBER,-.38,4.74,.25); r.scale.x=.55+Math.abs(a)*.2; r.rotation.z=1.15+a*.3; }); } },
  { x:11.8, z:-5.3, steh:[11.3,-3.25], kasten:[3.4,1.8], treffer:[3.4,2.8,1.8], baue(g,k){ /* 7 Getränkewagen */
      [-1.35,1.35].forEach(a=>[-.6,.6].forEach(c=>{ walze(g,.05,1.9,MESSING,a,1.22,c); flach(walze(g,.27,.14,SCHWARZ,a,.27,c)); flach(walze(g,.12,.17,SILBER,a,.27,c)); }));
      [.65,1.55].forEach(y=>{ box(g,2.9,.1,1.35,0xc0382c,0,y,0); [-.66,.66].forEach(c=>quer(walze(g,.04,2.8,MESSING,0,y+.22,c))); });
      [-1.35,1.35].forEach(a=>ball(g,.09,GOLD,a,2.2,.6));
      [-.6,.6].forEach(c=>strich(g,[1.35,2.0,c],[1.75,2.2,c],.05,MESSING)); flach(walze(g,.09,1.3,SCHWARZ,1.75,2.2,0));
      /* Saftflaschen oben */
      [[-1.0,-.25,ORANGE],[-.55,-.3,0x58b83a],[-.1,-.25,ROT],[-.78,.25,0x8a3ac0],[-.32,.28,GELB]].forEach(([a,c,f])=>{ walze(g,.17,.55,f,a,1.9,c); ball(g,.17,f,a,2.17,c,1,.55,1); walze(g,.065,.24,f,a,2.35,c); walze(g,.08,.08,WEISS,a,2.5,c); walze(g,.175,.2,CREME,a,1.88,c); ball(g,.06,f,a,1.88,c+.16,1,1,.3); });
      /* Krug mit Zitronenlimonade und Gläser */
      hell(walze(g,.3,.6,mat(0xf8e048,{transparent:true,opacity:.85}),.55,1.92,-.05)); flach(ring(g,.31,.035,SILBER,.55,2.25,-.05)); ring(g,.2,.045,SILBER,.88,1.97,-.05); flach(walze(g,.15,.05,GELB,.55,2.05,.27));
      [[1.08,.3],[.8,.4],[.18,.4]].forEach(([a,c])=>{ hell(rohr(g,.13,.1,.35,durch(0xd8f4ff,.55),a,1.78,c,10)); flach(ring(g,.13,.018,WEISS,a,1.96,c)); });
      /* Kisten und Dosen unten */
      [[-.9,BLAU],[0,GRUEN],[.9,ORANGE]].forEach(([a,f])=>{ box(g,.75,.3,.9,f,a,.85,0); [-.18,.18].forEach(b=>[-.22,.22].forEach(c=>{ walze(g,.12,.32,SILBER,a+b,1.12,c); walze(g,.07,.04,f,a+b,1.3,c); })); });
      const blasen=[0,1,2,3].map(i=>hell(ball(g,.04,durch(0xffffff,.85),.55,1.7,.27)));
      k.anim.push(t=>{ blasen.forEach((b,i)=>{ const u=(t*.5+i/4)%1; b.position.set(.55+Math.sin(i*2.3)*.14,1.66+u*.52,.27); }); }); } },
  { x:-10.4, z:4.3, steh:[-9.9,6.3], r:1.3, treffer:[3.0,2.6,2.0], baue(g,k){ /* 8 Tageszeitung */
      /* Lesepult mit schräger Platte */
      box(g,1.5,.12,1.1,MAHA2,0,.06,0); [-.55,.55].forEach(a=>{ strich(g,[a,.1,0],[a,1.25,-.15],.09,MAHA); ball(g,.12,MESSING,a,.14,.45); });
      quer(walze(g,.06,1.1,MESSING,0,.65,-.07));
      const p=gruppe(g,0,1.62,0); p.rotation.x=-.82;
      box(p,2.9,2.1,.12,MAHA,0,0,-.08); box(p,2.96,.14,.26,MAHA2,0,-1.05,.04);
      BF.tafel(p,zeitungBild(),2.6,1.92,0,.02,.03);
      box(p,.03,1.92,.02,0xc8c0ac,0,.02,.045);
      [-1.0,1.0].forEach(a=>ball(p,.09,GOLD,a,-1.02,.18));
      /* eingerollte Zeitung an der Seite */
      const r=gruppe(g,1.1,.75,.15); r.rotation.z=-.3; walze(r,.14,1.0,0xf2eee0,0,0,0); [-.2,0,.2].forEach(y=>walze(r,.145,.05,0x4a4a54,0,y,0)); walze(r,.16,.12,ROT,0,-.35,0); strich(g,[.55,.6,-.05],[1.05,.45,.15],.05,MESSING);
      const funkel=schein(g,'rgba(255,250,220,.35)',0,1.75,.3,1.6); k.anim.push(t=>{ const s=1.5+Math.sin(t*1.8)*.15; funkel.scale.set(s,s,1); }); } },
  { x:3.2, z:-12.2, steh:[3.0,-10.15], kasten:[3.6,1.8], treffer:[3.5,2.8,1.7], baue(g,k){ /* 9 Kuchenvitrine */
      box(g,3.3,.95,1.35,0xa8602c,0,.5,0); box(g,3.4,.14,1.45,MAHA2,0,.07,0); box(g,3.42,.12,1.46,MESSING,0,1.02,0);
      [-1.05,0,1.05].forEach(a=>{ box(g,.85,.6,.05,0xc87c40,a,.52,.69); ball(g,.09,GOLD,a,.52,.73,1,1,.5); });
      box(g,3.2,1.5,.08,0xfff0d0,0,1.83,-.62);
      [-1.62,1.62].forEach(a=>[-.64,.64].forEach(c=>walze(g,.055,1.55,MESSING,a,1.83,c)));
      box(g,3.4,.12,1.46,MESSING,0,2.62,0); box(g,3.1,.16,1.2,MAHA,0,2.76,0); [-1.5,0,1.5].forEach(a=>ball(g,.11,GOLD,a,2.9,.5));
      box(g,3.15,.05,1.05,SILBER,0,1.75,-.03);
      /* Torten unten */
      [[-1.05,0xf6a0b8,ROT],[0,0x7a4220,WEISS],[1.05,0xfff2d8,0x8a2a8a]].forEach(([a,f,d])=>{ walze(g,.46,.04,WEISS,a,1.1,.05); walze(g,.4,.16,GEBAECK,a,1.2,.05); walze(g,.41,.06,WEISS,a,1.31,.05); walze(g,.4,.16,f,a,1.42,.05);
        for(let i=0;i<7;i++){ const w=i*.9; ball(g,.07,d,a+Math.cos(w)*.27,1.54,.05+Math.sin(w)*.27); } });
      /* oben: Törtchen und Kuchenstücke */
      [-1.2,-.7,-.2].forEach((a,i)=>{ rohr(g,.18,.13,.2,[ROT,BLAU,GRUEN][i],a,1.88,.05,10); ball(g,.19,[0xfff2d8,0xf6a0b8,0x8a5030][i],a,2.02,.05,1,.75,1); ball(g,.065,ROT,a,2.2,.05); });
      [.45,1.15].forEach((a,i)=>{ const s=gruppe(g,a,1.93,0); s.rotation.y=.35; const form=(f,y,h)=>{ const m=new THREE.Mesh(new THREE.CylinderGeometry(.38,.38,h,3),mat(f)); m.position.set(0,y,0); s.add(m); }; form(GEBAECK,-.08,.14); form(i?ROT:WEISS,.02,.07); form(GEBAECK,.11,.12); form(i?0xfff2d8:0xf6a0b8,.2,.07); ball(s,.08,i?ROT:0x4a2a9a,0,.3,.05); });
      hell(box(g,3.2,1.46,.04,durch(0xcfefff,.2),0,1.82,.66)); [-1.62,1.62].forEach(a=>hell(box(g,.04,1.46,1.24,durch(0xcfefff,.2),a,1.82,0)));
      [-.9,.2].forEach(a=>{ const s=hell(box(g,.09,1.25,.02,durch(0xffffff,.28),a,1.84,.69)); s.rotation.z=-.5; });
      hell(box(g,3.0,.05,.1,basis(0xfff4c8),0,2.54,.5));
      const licht=schein(g,'rgba(255,235,170,.35)',0,2.1,.75,2.4); k.anim.push(t=>{ const s=2.3+Math.sin(t*2)*.15; licht.scale.set(s,s*.7,1); }); } },
  { x:-17.0, z:-4.6, dreh:Math.PI/2, steh:[-14.95,-4.6], kasten:[1.9,3.7], treffer:[3.5,2.8,1.8], baue(g,k){ /* 10 Spülbecken */
      /* Fliesenspiegel */
      box(g,3.4,1.15,.08,WEISS,0,1.98,-.8);
      for(let i=0;i<10;i++) for(let j=0;j<3;j++) if((i+j)%2) box(g,.32,.34,.03,0x68b0d8,-1.53+i*.34,1.6+j*.37,-.75);
      box(g,3.4,1.25,1.35,0xe8dcc0,0,.625,-.05); box(g,3.42,.14,1.37,MAHA2,0,.07,-.05); [-1.1,0,1.1].forEach(a=>{ box(g,.9,.82,.05,0x68b0d8,a,.68,.65); quer(walze(g,.035,.34,SILBER,a,.95,.71)); });
      box(g,3.55,.14,1.52,SILBER,0,1.32,-.02);
      /* Becken mit Wasser und Schaum */
      box(g,1.7,.06,.98,METALL2,-.55,1.4,.1); hell(box(g,1.52,.04,.8,0x58b8ee,-.55,1.44,.1));
      [-1,1].forEach(s=>{ box(g,1.84,.22,.1,METALL,-.55,1.48,.1+s*.52); box(g,.1,.22,1.14,METALL,-.55+s*.87,1.48,.1); });
      [[-1.18,.3,.17],[-.95,.42,.13],[-1.15,.02,.12],[-.82,.28,.1],[.05,-.18,.14],[.1,.08,.09],[-.12,-.22,.1]].forEach(([a,c,r])=>ball(g,r,WEISS,a,1.5,c));
      /* Wasserhahn */
      walze(g,.15,.12,METALL2,-.55,1.46,-.54); walze(g,.075,.85,SILBER,-.55,1.85,-.54); const bogen=ring(g,.27,.075,SILBER,-.55,2.27,-.27,Math.PI); bogen.rotation.y=Math.PI/2; walze(g,.095,.14,METALL2,-.55,2.2,0);
      [[-.85,ROT],[-.25,BLAU]].forEach(([a,f])=>{ walze(g,.07,.22,SILBER,a,1.55,-.54); ball(g,.11,f,a,1.7,-.54,1,.7,1); });
      /* Abtropfgestell mit Tellern */
      box(g,1.15,.08,.95,HOLZ,1.05,1.43,.05); [-.42,.42].forEach(c=>quer(walze(g,.035,1.15,HOLZ2,1.05,1.62,.05+c)));
      [0,1,2,3].forEach(i=>{ const x=.66+i*.25; quer(walze(g,.4,.05,WEISS,x,1.82,0)); quer(walze(g,.24,.065,i%2?0x4a88b8:ROT,x,1.82,0)); });
      rohr(g,.14,.11,.24,GELB,1.45,1.59,.52,12); box(g,.34,.14,.22,GELB,.3,1.46,.52); box(g,.34,.06,.22,GRUEN,.3,1.56,.52);
      rohr(g,.12,.15,.4,0x58b83a,-1.58,1.6,-.4,10); walze(g,.04,.18,WEISS,-1.58,1.88,-.4);
      /* Geschirrtuch */
      box(g,.55,.75,.05,WEISS,1.1,.92,.75); [.72,.86,1.12].forEach(y=>box(g,.56,.06,.06,ROT,1.1,y,.755));
      const strahl=hell(walze(g,.035,.7,durch(0x9adcff,.75),-.55,1.8,0));
      const tropfen=[0,1,2,3].map(i=>hell(ball(g,.045,durch(0xdaf4ff,.9),-.55,1.5,0)));
      const blasen=[0,1,2,3,4].map(i=>hell(ball(g,.08,durch(0xffffff,.55).clone(),-.7,1.6,.2)));
      k.anim.push(t=>{ strahl.scale.x=strahl.scale.z=.035*(1+Math.sin(t*14)*.18);
        tropfen.forEach((d,i)=>{ const u=(t*1.4+i/4)%1, a=i*1.7; d.position.set(-.55+Math.cos(a)*u*.35,1.48+Math.sin(u*Math.PI)*.24,Math.sin(a)*u*.3); });
        blasen.forEach((b,i)=>{ const u=(t*.28+i/5)%1; b.position.set(-1.0+i*.19+Math.sin(u*6+i)*.12,1.55+u*1.1,.28); b.scale.setScalar(.04+u*.07); b.material.opacity=.7*(1-u); }); }); } }
];

return { titel:'Der Speisewagen', breite:36, tiefe:27, oben:['30,16,12','82,44,30','150,100,66'], baue, gegenstaende, verstecke };
})();

/* Raum 4: Der Gepäckwagen. Breiter Wagen von innen: dunkles Holz, Eisenrippen, warme Lampen, kleine Fenster mit vorbeiziehender Landschaft,
   Gepäckablagen, Netze, Koffer, Säcke und Kisten. Ein Gepäckträger, eine Katze, eine Maus und ein Vogel bewegen sich.
   Gegenstände 1 bis 8 wie im 2D-Szenario, 9 und 10 sind neu.
   Ausgang: die große Rolltür in der Rückwand links, sie rollt hoch, dahinter liegt ein sonniger Bahnsteig. */
RAEUME3D.bahnhof[3] = (function(){
const { ROT, ROT2, WEISS, CREME, GELB, ORANGE, BLAU, GRUEN, SCHWARZ, GUMMI, METALL, METALL2, EISEN, GOLD, HOLZ, HOLZ2, HOLZ3, HELLHOLZ, STROH, STROH2, LAUB, LAUB2, LAUB3 } = BF;
const B=36, T=27, H=6.4, HINTEN=-13.5;
const AX=-9, TB=5.2, TH=4.5;      /* Rolltür: Mitte, Breite, Höhe der Öffnung */
const TOR=0x2f7a86, TOR2=0x3c909c, TORD=0x1c4c58, PAKET=0xc08c50, PAKET2=0xa87438, PAKET3=0xdcb478, SCHNUR=0x6a4a24,
  KISTGRUEN=0x4c7a5a, KISTBLAU=0x3c5c88, SACKG=0x6e7e4a, SACKG2=0x5a6a3c;

const hell=m=>{ m.castShadow=false; return m; };
const flach=m=>{ m.rotation.x=Math.PI/2; return m; };   /* Walze/Ring nach vorn bzw. flach legen */
const quer=m=>{ m.rotation.z=Math.PI/2; return m; };    /* Walze entlang x */
const ohneSchatten=g=>g.traverse(m=>{ if(m.isMesh) m.castShadow=false; });
const gedreht=(par,x,y,z,dreh)=>{ const g=gruppe(par,x,y,z); g.rotation.y=dreh||0; return g; };

/* ---------- Bilder ---------- */
/* Blick durch die offene Rolltür: blauer Himmel, Hügel, Bahnhofshäuschen, Bäume, Blumenwiese */
function aussichtBild(){
  return bild(1024,320,(g)=>{ const v=g.createLinearGradient(0,0,0,230); v.addColorStop(0,'#58aef8'); v.addColorStop(1,'#eefaff'); g.fillStyle=v; g.fillRect(0,0,1024,320);
    const l=g.createRadialGradient(600,74,8,600,74,130); l.addColorStop(0,'rgba(255,252,200,1)'); l.addColorStop(1,'rgba(255,236,140,0)'); g.fillStyle=l; g.fillRect(450,0,300,220);
    g.fillStyle='#fff6a0'; g.beginPath(); g.arc(600,74,34,0,7); g.fill();
    g.fillStyle='#ffffff'; [[170,60],[390,40],[830,66]].forEach(([x,y])=>[[0,0,28],[30,6,21],[-30,8,19]].forEach(([a,b,r])=>{ g.beginPath(); g.arc(x+a,y+b,r,0,7); g.fill(); }));
    g.fillStyle='#98c870'; g.beginPath(); g.moveTo(0,220); g.quadraticCurveTo(220,130,470,215); g.quadraticCurveTo(740,140,1024,200); g.lineTo(1024,320); g.lineTo(0,320); g.fill();
    g.fillStyle='#66a848'; g.beginPath(); g.moveTo(0,250); g.quadraticCurveTo(300,200,620,252); g.quadraticCurveTo(850,222,1024,246); g.lineTo(1024,320); g.lineTo(0,320); g.fill();
    [[280,196],[730,200]].forEach(([x,y],i)=>{ g.fillStyle=i?'#f4d890':'#fae8d0'; g.fillRect(x,y,110,62); g.fillStyle='#b8483a'; g.beginPath(); g.moveTo(x-12,y); g.lineTo(x+55,y-40); g.lineTo(x+122,y); g.fill(); g.fillStyle='#4a78a8'; [14,70].forEach(a=>g.fillRect(x+a,y+14,26,24)); });
    for(let i=0;i<13;i++){ const x=30+i*82+zufall()*20, y=238+zufall()*24; if((x>250&&x<420)||(x>700&&x<870)) continue; g.fillStyle='#6a4a28'; g.fillRect(x-4,y,8,36); g.fillStyle=i%2?'#357a32':'#4c9040'; g.beginPath(); g.arc(x,y-6,22+zufall()*12,0,7); g.fill(); }
    g.fillStyle='#56983e'; g.fillRect(0,292,1024,28); for(let i=0;i<90;i++){ g.fillStyle=['#ffffff','#ffd830','#f07aa0'][i%3]; g.beginPath(); g.arc(zufall()*1024,296+zufall()*20,3,0,7); g.fill(); } });
}
/* Ladeplan: Wagen von oben mit bunten Feldern, Rädern und Pfeil, ohne Wörter */
function planBild(){
  return bild(768,512,(g)=>{ g.fillStyle='#f4e8c4'; g.fillRect(0,0,768,512);
    g.strokeStyle='rgba(120,90,40,.2)'; g.lineWidth=2; for(let x=0;x<768;x+=32){ g.beginPath(); g.moveTo(x,0); g.lineTo(x,512); g.stroke(); } for(let y=0;y<512;y+=32){ g.beginPath(); g.moveTo(0,y); g.lineTo(768,y); g.stroke(); }
    g.fillStyle='#2e2a26'; [150,230,538,618].forEach(x=>{ g.fillRect(x-28,62,56,24); g.fillRect(x-28,372,56,24); });
    g.fillStyle='#fffaf0'; g.strokeStyle='#5a3a1c'; g.lineWidth=12; g.beginPath(); g.rect(72,86,624,286); g.fill(); g.stroke();
    g.fillStyle='#8a8f98'; g.fillRect(30,214,40,30); g.fillRect(698,214,40,30);
    const F=['#e0503c','#3a86c8','#f2c040','#46b466','#c89a5c','#9a64b8'];
    [[88,102,120,120],[88,232,120,124],[220,102,150,76],[220,188,70,80],[300,188,70,80],[220,280,150,76],[400,102,90,120],[500,102,90,60],[500,172,90,50],[600,102,80,254],[400,262,190,94]].forEach(([x,y,b,h],i)=>{
      g.fillStyle=F[i%6]; g.fillRect(x,y,b,h); g.strokeStyle='#4a3018'; g.lineWidth=4; g.strokeRect(x,y,b,h); g.fillStyle='rgba(255,255,255,.9)'; g.beginPath(); g.arc(x+b/2,y+h/2,13,0,7); g.fill(); g.fillStyle='#4a3018'; for(let j=0;j<=i%3;j++) g.fillRect(x+b/2-7,y+h/2-6+j*5,14,3); });
    g.strokeStyle='#c0281c'; g.fillStyle='#c0281c'; g.lineWidth=12; g.beginPath(); g.moveTo(150,446); g.lineTo(580,446); g.stroke(); g.beginPath(); g.moveTo(575,418); g.lineTo(630,446); g.lineTo(575,474); g.fill();
    F.forEach((f,i)=>{ g.fillStyle=f; g.fillRect(130+i*90,20,40,26); });
  });
}
/* Frachtbrief: großes Blatt mit Linien, Kistenbild, Zug und rotem Stempel, ohne Wörter */
function briefBild(){
  return bild(384,480,(g)=>{ g.fillStyle='#fffcf0'; g.fillRect(0,0,384,480);
    g.strokeStyle='#2c5c94'; g.lineWidth=12; g.strokeRect(14,14,356,452); g.fillStyle='#2c5c94'; g.fillRect(14,14,356,72);
    g.fillStyle='#ffffff'; g.fillRect(52,34,70,30); g.fillRect(126,24,34,40); [68,104,142].forEach(x=>{ g.beginPath(); g.arc(x,68,9,0,7); g.fill(); }); g.fillRect(190,42,140,10);
    g.strokeStyle='#50586a'; g.lineWidth=6; [124,156,188,220].forEach((y,i)=>{ g.beginPath(); g.moveTo(40,y); g.lineTo(i%2?270:340,y); g.stroke(); });
    g.lineWidth=3; g.strokeRect(36,248,312,120); [288,328].forEach(y=>{ g.beginPath(); g.moveTo(36,y); g.lineTo(348,y); g.stroke(); }); g.beginPath(); g.moveTo(140,248); g.lineTo(140,368); g.stroke();
    [268,308,348].forEach((y,i)=>{ g.fillStyle='#c08c50'; g.fillRect(70,y-13,28,26); g.fillStyle='#50586a'; for(let j=0;j<=i;j++) g.fillRect(170+j*30,y-10,8,20); });
    g.strokeStyle='#c8281c'; g.lineWidth=9; g.beginPath(); g.arc(286,414,40,0,7); g.stroke(); g.lineWidth=4; g.beginPath(); g.arc(286,414,25,0,7); g.stroke(); g.fillStyle='#c8281c'; g.fillRect(268,408,36,12);
    g.strokeStyle='#1c2c6a'; g.lineWidth=5; g.beginPath(); g.moveTo(46,424); g.bezierCurveTo(70,384,90,456,112,418); g.bezierCurveTo(130,392,140,440,184,414); g.stroke();
  });
}
/* Zifferblatt der Waage */
function waageBild(){
  return bild(256,256,(g)=>{ g.fillStyle='#fffdf4'; g.beginPath(); g.arc(128,128,126,0,7); g.fill();
    g.strokeStyle='#241c14'; g.lineCap='round'; for(let i=0;i<=40;i++){ const a=Math.PI*.75+i*Math.PI*1.5/40, gr=i%8===0; g.lineWidth=gr?7:3; g.beginPath(); g.moveTo(128+Math.cos(a)*(gr?92:104),128+Math.sin(a)*(gr?92:104)); g.lineTo(128+Math.cos(a)*116,128+Math.sin(a)*116); g.stroke(); }
    g.fillStyle='#241c14'; g.font='700 28px Andika, Arial, sans-serif'; g.textAlign='center'; g.textBaseline='middle'; [0,10,20,30,40,50].forEach((n,i)=>{ const a=Math.PI*.75+i*Math.PI*1.5/5; g.fillText(String(n),128+Math.cos(a)*70,128+Math.sin(a)*70); });
  });
}
/* Zifferblatt der Wanduhr (nur Striche und Ziffern) */
function uhrBild(){
  return bild(256,256,(g)=>{ g.fillStyle='#fffaec'; g.beginPath(); g.arc(128,128,126,0,7); g.fill(); g.fillStyle='#201810'; g.font='700 34px Andika, Arial, sans-serif'; g.textAlign='center'; g.textBaseline='middle';
    for(let i=1;i<=12;i++){ const a=i*Math.PI/6-Math.PI/2; g.fillText(String(i),128+Math.cos(a)*98,128+Math.sin(a)*98); } });
}
const rundBild=(par,tex,r,x,y,z)=>{ const m=new THREE.Mesh(new THREE.CircleGeometry(r,32),basis(0xe8e4d8,{map:tex})); m.position.set(x,y,z); par.add(m); return m; };

/* ---------- Ausgang: die große Rolltür ---------- */
function baueTor(k,sc,hinten){
  /* sonniger Bahnsteig dahinter */
  const aus=new THREE.Mesh(new THREE.PlaneGeometry(17,4.8),basis(0xffffff,{map:aussichtBild()})); aus.position.set(AX,2.35,HINTEN-7.4); hinten.add(aus);
  [-1,1].forEach(v=>{ const q=new THREE.Mesh(new THREE.PlaneGeometry(7.2,4.8),aus.material); q.position.set(AX+v*8.5,2.35,HINTEN-3.8); q.rotation.y=-v*Math.PI/2; hinten.add(q); }); /* Seiten, damit beim Drehen nichts Schwarzes bleibt */
  const hof=gruppe(hinten,0,0,0);
  hell(box(hof,17,.04,7.2,0xd0c8b8,AX,-.03,HINTEN-3.85)); hell(box(hof,17,.02,.28,GELB,AX,.0,HINTEN-4.7)); hell(box(hof,17,.02,1.7,0x58983e,AX,.0,HINTEN-6.55));
  for(let i=-7;i<=7;i++) hell(box(hof,.05,.012,4.6,0xa8a090,AX+i*1.12,-.004,HINTEN-2.5));
  /* Bank, Laterne, Blumenkübel, Zaun */
  const bank=gruppe(hof,AX+1.1,0,HINTEN-3.9); box(bank,2.0,.14,.6,0x2c7a48,0,.6,0); box(bank,2.0,.5,.1,0x348c54,0,1.05,-.3); [-.85,.85].forEach(a=>{ box(bank,.14,.6,.55,EISEN,a,.3,0); box(bank,.1,.7,.1,EISEN,a,.9,-.34); });
  walze(hof,.09,3.4,EISEN,AX-1.9,1.7,HINTEN-3.4); box(hof,.5,.55,.5,basis(0xfff2b0),AX-1.9,3.55,HINTEN-3.4); kegel(hof,.48,.28,EISEN,AX-1.9,3.97,HINTEN-3.4);
  [[-3.0,-2.2],[2.9,-2.0]].forEach(([a,c],i)=>{ rohr(hof,.48,.36,.6,0xb85c34,AX+a,.3,HINTEN+c); ball(hof,.5,LAUB2,AX+a,.75,HINTEN+c,1,.6,1); for(let j=0;j<7;j++) ball(hof,.11,[ROT,GELB,WEISS][(i+j)%3],AX+a+Math.cos(j*.9)*.34,1.0+(j%2)*.1,HINTEN+c+Math.sin(j*.9)*.3); });
  for(let i=0;i<19;i++) box(hof,.1,.75,.1,WEISS,AX-8.1+i*.9,.37,HINTEN-5.6); box(hof,16.4,.1,.08,WEISS,AX,.6,HINTEN-5.55);
  BF.laubbaum(hof,AX-4.8,HINTEN-6.2,3.4); BF.laubbaum(hof,AX+4.6,HINTEN-6.1,3.0,0x6cae42);
  ohneSchatten(hof);
  const tb=BF.taube(k,hinten,AX-.6,0,HINTEN-3.1,.3,{});
  k.anim.push(t=>{ tb.g.position.x=AX-.8+Math.sin(t*.45)*.8; tb.g.rotation.y=Math.cos(t*.45)>0?0:Math.PI; });
  /* Rahmen mit gelb-schwarzen Warnstreifen */
  const r=gruppe(hinten,AX,0,HINTEN);
  [-1,1].forEach(s=>{ for(let i=0;i<11;i++) box(r,.44,TH/11,.5,i%2?SCHWARZ:GELB,s*(TB/2+.22),TH/22+i*TH/11,.08); box(r,.14,TH,.3,EISEN,s*(TB/2-.05),TH/2,.12); });
  /* Rollkasten oben */
  box(r,TB+1.1,.66,.72,METALL2,0,TH+.34,.22); box(r,TB+1.18,.1,.78,EISEN,0,TH+.7,.22); [-2.3,-1.15,0,1.15,2.3].forEach(a=>ball(r,.07,GOLD,a,TH+.34,.6));
  hell(box(r,TB,.03,.55,EISEN,0,.012,.12));
  /* Leuchte mit Pfeil nach oben über dem Kasten */
  box(r,1.1,.7,.14,0x1c7a40,0,TH+1.12,.2); box(r,.16,.3,.05,basis(0xffffff),0,TH+1.02,.29); const pf=kegel(r,.24,.26,basis(0xffffff),0,TH+1.28,.29); pf.scale.z=.04;
  verschmelze(r);
  /* Torlamellen: rollen nach oben in den Kasten */
  const n=12, hh=TH/n, lamellen=[];
  for(let i=0;i<n;i++){ const l=gruppe(hinten,AX,hh*(i+.5),HINTEN+.05); l.userData.lebendig=true;
    box(l,TB-.12,hh-.04,.14,i%2?TOR:TOR2,0,0,0); box(l,TB-.12,.06,.19,TORD,0,-hh/2+.04,0);
    if(i===0){ box(l,TB-.12,.14,.22,GUMMI,0,-hh/2+.07,.02); [-1.7,1.7].forEach(a=>{ box(l,.62,.1,.14,GOLD,a,.04,.15); }); }
    verschmelze(l); lamellen.push(l); }
  const schlossG=gruppe(hinten,AX,1.8,HINTEN+.24); schlossG.userData.lebendig=true;
  box(schlossG,1.75,1.42,.07,WEISS,0,.1,-.04); box(schlossG,1.57,1.24,.08,TORD,0,.1,-.02);
  const schloss=BF.zahlenschloss(schlossG,0,-.02,.17); schloss.scale.setScalar(1.45); verschmelze(schlossG);
  const licht=new THREE.PointLight(0xfff2c8,.1,12,1.5); licht.position.set(AX,3.4,HINTEN-1.4); sc.add(licht);
  const sonnig=schein(hinten,'rgba(255,240,170,.35)',AX,2.4,HINTEN-.9,5.5); sonnig.visible=false;
  k.kasten(AX,-13.15,TB+.8,.8); /* geschlossene Tür: beim Öffnen läuft die Figur ohne Wegsuche hindurch */
  return ausgang(k,{ name:'Große Rolltür', einfach:'Große Tür', steh:[AX+1.4,-11.1], durch:[AX+.2,-15.7], losNach:1.5,
    treffer:{x:AX,y:2.25,z:-12.95,b:TB,h:4.5,t:.9}, schildOben:[AX,4.3,-12.2], glanz:[AX,1.8,-12.7],
    bewege:(auf)=>{ const a=Math.max(0,Math.min(1,(auf-.04)/.9)), hub=a*a*(3-2*a)*TH;
      lamellen.forEach((l,i)=>{ const y=hh*(i+.5)+hub; l.position.y=y; l.visible=y<TH-hh*.3; });
      schlossG.position.y=1.8+hub; schlossG.visible=1.8+hub<TH-.8;
      sonnig.visible=auf>.3; licht.intensity=.1+.85*auf; } });
}

/* ---------- Wandschmuck ---------- */
/* Eisenrippe des Wagens mit Nieten, oben gebogen; +z in den Raum */
function rippe(par,x,z,dreh){
  const g=gedreht(par,x,0,z,dreh);
  box(g,.24,H,.14,EISEN,0,H/2,.08); for(let i=0;i<8;i++) ball(g,.05,METALL,0,.5+i*.76,.17);
  strich(g,[0,5.1,.14],[0,5.85,.45],.09,EISEN); strich(g,[0,5.85,.45],[0,6.25,1.1],.09,EISEN);
}
function lampe(par,x,y,z,dreh){
  const g=gedreht(par,x,y,z,dreh);
  flach(walze(g,.28,.08,GOLD,0,.1,.05)); strich(g,[0,.2,.08],[0,.38,.42],.04,GOLD);
  rohr(g,.16,.34,.22,0x2c5c48,0,.3,.42,14); ball(g,.2,basis(0xffe4a0),0,.08,.42);
  [-.17,.17].forEach(a=>box(g,.03,.42,.03,EISEN,a,.06,.42)); flach(ring(g,.19,.022,EISEN,0,-.12,.42));
  schein(g,'rgba(255,205,125,.5)',0,.05,.65,1.9);
}
/* Gepäckablage aus Metall mit Koffern */
function ablage(par,x,y,z,dreh,farben){
  const g=gedreht(par,x,y,z,dreh), b=farben.length*1.05+.3;
  [.12,.4,.68,.94].forEach(c=>quer(walze(g,.045,b,METALL,0,0,c))); quer(walze(g,.04,b,GOLD,0,.28,.98));
  [-b/2+.1,0,b/2-.1].forEach(a=>{ box(g,.08,.08,.95,METALL2,a,-.03,.5); strich(g,[a,-.65,.06],[a,-.05,.8],.045,METALL2); strich(g,[a,0,.98],[a,.3,.98],.03,GOLD); });
  farben.forEach((f,i)=>{ const a=-b/2+.68+i*1.05; BF.gepaeck(g,a,.04,.5,(i%2?.08:-.06),f,.95+(i%3)*.08); box(g,.2,.14,.02,CREME,a+.12,.36,.69); });
}
/* Gepäcknetz an der Wand mit Rucksäcken und Deckenrollen */
function netz(par,x,y,z,dreh){
  const g=gedreht(par,x,y,z,dreh), b=3.0, h=1.7;
  [0xc0503c,0x3a74a8,0xd8a038].forEach((f,i)=>{ const q=quer(walze(g,.24,.85,f,-.95+i*.95,-.45+(i%2)*.12,.26)); q.rotation.y=(i-1)*.12; [-.22,.22].forEach(a=>quer(walze(g,.255,.07,HOLZ3,-.95+i*.95+a,-.45+(i%2)*.12,.26))); });
  [[-.7,0x5a8a4a],[.65,0x8a4a7a]].forEach(([a,f])=>{ ball(g,.36,f,a,.18,.24,1,1.15,.65); box(g,.4,.3,.1,CREME,a,.08,.48); ring(g,.13,.035,HOLZ3,a,.58,.28,Math.PI); });
  for(let i=0;i<=8;i++){ const a=-b/2+i*b/8; strich(g,[a,h/2,.1],[a*.94,-h/2,.52],.016,0xe8d8a8); }
  for(let j=0;j<=4;j++){ const v=h/2-j*h/4, c=.1+j*.105, s=1-j*.015; strich(g,[-b/2*s,v,c],[b/2*s,v,c],.016,0xe8d8a8); }
  quer(walze(g,.06,b+.3,HOLZ3,0,h/2+.04,.12)); [-b/2-.1,b/2+.1].forEach(a=>ball(g,.11,GOLD,a,h/2+.04,.14));
}
function wanduhr(k,par,x,y,z){
  const g=gruppe(par,x,y,z);
  flach(walze(g,.82,.2,HOLZ3,0,0,.1)); ring(g,.8,.08,GOLD,0,0,.21); rundBild(g,uhrBild(),.73,0,0,.215);
  const zeiger=(l,br,f,zz)=>{ const q=gruppe(g,0,0,zz); q.userData.lebendig=true; hell(box(q,br,l,.025,f,0,l/2-.07,0)); return q; };
  const st=zeiger(.4,.085,SCHWARZ,.24), mi=zeiger(.62,.05,SCHWARZ,.265), se=zeiger(.64,.022,ROT,.29); ball(g,.06,GOLD,0,0,.31);
  k.anim.push(t=>{ se.rotation.z=-Math.floor(t)*Math.PI/30; mi.rotation.z=-t*.05-1.2; st.rotation.z=-t*.0042+1.1; });
}

/* ---------- Deko am Boden (nichts davon ist ein Gegenstand) ---------- */
/* Lattenkiste: bunt gestrichen, flach, mit Eisenecken (deutlich anders als die große Holzkiste mit Kreuz) */
function latten(par,x,y,z,dreh,farbe,gr){
  const g=gedreht(par,x,y,z,dreh); g.scale.setScalar(gr||1);
  box(g,1.5,.7,1.0,0x2e2a24,0,.38,0);
  [.14,.39,.64].forEach(h=>box(g,1.56,.19,1.06,farbe,0,h,0));
  [-.74,.74].forEach(a=>[-.49,.49].forEach(c=>box(g,.14,.8,.14,METALL2,a,.4,c)));
  box(g,1.6,.09,1.1,HOLZ2,0,.8,0); [-.45,.45].forEach(a=>box(g,.12,.03,1.12,METALL2,a,.86,0));
}
/* Palette mit flach liegenden grünen Getreidesäcken mit Streifen */
function sackpalette(par,x,z,dreh,lagen){
  const g=gedreht(par,x,0,z,dreh);
  [-.55,0,.55].forEach(c=>box(g,2.1,.1,.34,HELLHOLZ,0,.2,c)); [-.9,0,.9].forEach(a=>box(g,.2,.15,1.45,HOLZ2,a,.08,0));
  const sack=(a,y,c,d)=>{ const q=gedreht(g,a,y,c,d); ball(q,.5,SACKG,0,0,0,1.1,.4,.72); [-.16,.16].forEach(s=>box(q,.07,.37,.69,CREME,s,0,0)); [-1,1].forEach(v=>box(q,.1,.1,.52,SACKG2,v*.55,0,0)); };
  sack(-.5,.44,.02,.05); sack(.52,.44,-.03,-.06); if(lagen>1){ sack(0,.8,0,.14); } if(lagen>2){ sack(.05,1.15,.02,-.2); }
}
/* Fass aus Holz */
function fass(par,x,z,farbe){
  const g=gruppe(par,x,0,z), f=farbe||0x8a5628;
  rohr(g,.58,.46,.65,f,0,.33,0); rohr(g,.46,.58,.65,f,0,.98,0); walze(g,.46,.08,HOLZ2,0,1.33,0); box(g,.5,.07,.12,HOLZ3,0,1.39,0);
  [.13,.54,.77,1.18].forEach(y=>flach(ring(g,y>.4&&y<1?.57:.5,.035,METALL2,0,y,0)));
}
/* Kofferturm: liegende Koffer übereinander */
function kofferturm(par,x,z,dreh,farben){
  const g=gedreht(par,x,0,z,dreh); let y=0;
  farben.forEach((f,i)=>{ const b=1.6-i*.22, h=.46-i*.04, q=gedreht(g,(i%2?.07:-.05),y,0,(i%2?.14:-.08)); box(q,b,h,1.0-i*.1,f,0,h/2,0);
    box(q,b+.02,.05,1.02-i*.1,HOLZ3,0,h/2,0); [-b/2+.22,b/2-.22].forEach(a=>box(q,.12,h+.02,1.03-i*.1,HOLZ3,a,h/2,0)); ring(q,.12,.03,EISEN,0,h/2,.53-i*.05,Math.PI); [-.2,.2].forEach(a=>ball(q,.04,GOLD,a,h*.7,.51-i*.05)); y+=h; });
  BF.gepaeck(g,.05,y,0,.4,0x3a7a8a,.62);
}
/* Teppichrollen im Ständer */
function teppiche(par,x,z,dreh){
  const g=gedreht(par,x,0,z,dreh);
  box(g,1.7,.4,.9,HOLZ3,0,.2,0);
  [[-.52,2.5,0xa8382c,.05],[0,2.9,0x2c5a8a,-.03],[.53,2.2,0x4a8a54,-.08]].forEach(([a,h,f,n])=>{ const q=gruppe(g,a,.35,0); q.rotation.z=n; walze(q,.27,h,f,0,h/2,0); [.25,.75].forEach(u=>flach(ring(q,.28,.035,STROH,0,h*u,0))); walze(q,.19,.03,CREME,0,h+.01,0); flach(ring(q,.1,.025,f,0,h+.03,0)); });
}
/* Cellokasten, stehend an einem kleinen Bock */
function cello(par,x,z,dreh){
  const g=gedreht(par,x,0,z,dreh), f=0x6a2430;
  box(g,1.2,.14,.7,HOLZ3,0,.07,0);
  const q=gruppe(g,0,.12,0); q.rotation.x=-.08;
  ball(q,.62,f,0,.62,0,1,1.05,.42); ball(q,.46,f,0,1.5,0,1,1,.5); box(q,.62,.5,.34,f,0,1.1,0); box(q,.3,.9,.26,f,0,2.25,0); ball(q,.2,f,0,2.75,0,1,1,.7);
  [.5,1.2,1.9].forEach(y=>[-1,1].forEach(v=>box(q,.09,.14,.05,GOLD,v*(y>1.5?.12:.24),y,.25)));
  ring(q,.14,.03,SCHWARZ,.14,1.15,.26,Math.PI);
}
/* Topfpflanze auf Reisen */
function pflanze(par,x,z){
  const g=gruppe(par,x,0,z);
  rohr(g,.45,.32,.6,0xc0643a,0,.3,0); flach(ring(g,.45,.05,0x9a4a28,0,.6,0)); walze(g,.08,.9,0x6e4a2a,0,1.0,0);
  [[0,1.75,0,.55],[-.38,1.45,.1,.35],[.36,1.5,-.1,.36]].forEach(([a,y,c,r],i)=>ball(g,r,[LAUB,LAUB2,LAUB3][i],a,y,c));
  [[-.2,1.9,.45],[.28,1.65,.34],[-.45,1.4,.38],[.1,1.45,.5]].forEach(([a,y,c])=>ball(g,.1,ORANGE,a,y,c));
}
/* Vogelkäfig mit Kanarienvogel auf einem Ständer */
function kaefig(k,x,z){
  const g=gruppe(k.scene,x,0,z);
  walze(g,.4,.08,HOLZ3,0,.04,0); walze(g,.08,1.1,HOLZ2,0,.6,0); walze(g,.56,.12,GOLD,0,1.2,0);
  for(let i=0;i<14;i++){ const a=i*Math.PI/7; walze(g,.016,1.0,GOLD,Math.cos(a)*.52,1.75,Math.sin(a)*.52); strich(g,[Math.cos(a)*.52,2.25,Math.sin(a)*.52],[0,2.62,0],.016,GOLD); }
  flach(ring(g,.52,.025,GOLD,0,2.25,0)); ring(g,.1,.025,GOLD,0,2.72,0); quer(walze(g,.025,.9,HOLZ,0,1.55,0));
  verschmelze(g); k.kreis(x,z,.62);
  const v=BF.vogel(k.scene,x,1.57,z,-.9,0xffd020,0xfff080); v.g.scale.setScalar(1.15);
  k.anim.push(t=>{ v.g.position.y=1.57+Math.max(0,Math.sin(t*4))*.12*(Math.sin(t*.9)>.2?1:0); v.g.rotation.y=-1.1+Math.sin(t*.7)*.8; v.fluegel.forEach((f,i)=>f.rotation.x=(i?1:-1)*Math.max(0,Math.sin(t*13))*.5*(Math.sin(t*.9)>.2?1:0)); });
}

/* ---------- Raum ---------- */
function baue(k){
  const sc=k.scene;
  const h=BF.huelle(k,{ B,T,H, dunkel:0x241810, himmelLicht:0xffe8c4, grund:0x5c4430, staerke:.72, sonne:0xffd8a0, sonneStaerke:.34,
    wandBild:BF.bretterBild([150,100,58]), bodenBild:BF.dielenBild([164,118,76]), bodenWdh:[B/7,T/7], leiste:0x3c3028, sockel:1.2, sockelFarbe:0x7a4c2a, oeffnung:{x:AX,b:TB,h:TH} });
  const hinten=h.hinten, links=h.links, rechts=h.rechts;
  const tuer=baueTor(k,sc,hinten);

  /* ---------- Rückwand ---------- */
  const dh=gruppe(hinten,0,0,0);
  BF.zugfenster(k,dh,-15.0,3.5,HINTEN,0,{ w:2.5, h:1.35, rahmen:EISEN, versatz:.1, tempo:.09 });
  BF.zugfenster(k,dh,4.55,3.6,HINTEN,0,{ w:2.5, h:1.35, rahmen:EISEN, versatz:.45, tempo:.09 });
  BF.zugfenster(k,dh,14.2,3.0,HINTEN,0,{ w:2.9, h:1.45, rahmen:EISEN, versatz:.7, tempo:.09 });
  wanduhr(k,dh,-4.1,3.75,HINTEN);
  [-17.5,-12.9,-5.35,-2.75,2.65,6.45,10.9,17.5].forEach(x=>rippe(dh,x,HINTEN,0));
  lampe(dh,-3.9,1.95,HINTEN); lampe(dh,11.8,4.45,HINTEN); lampe(dh,-15.0,5.0,HINTEN);
  ablage(dh,14.2,4.75,HINTEN,0,[0x9a4a2a,0x3a6a4a]);
  box(dh,B,.26,.2,EISEN,0,5.55,HINTEN+.08);
  /* ---------- Seitenwände ---------- */
  const seite=(wand,v)=>{ const g=gruppe(wand,0,0,0), X=v*B/2, D=-v*Math.PI/2;
    [-9.0,.2,8.8].forEach((z,i)=>BF.zugfenster(k,g,X,3.4,v<0?z:z-.6,D,{ w:2.4, h:1.35, rahmen:EISEN, versatz:.2*i+(v<0?0:.33), tempo:v<0?.09:-.09 }));
    [-12.9,-6.8,-2.2,2.5,6.6,11.3].forEach(z=>rippe(g,X,z,D));
    if(v<0){ ablage(g,X,3.5,-4.5,D,[0x3a6a4a,0x9a4a2a,0x35608a]); netz(g,X,3.3,4.5,D); ablage(g,X,5.0,.2,D,[0x8a3a5a,0xa87a34]); }
    else { netz(g,X,3.3,-4.7,D); ablage(g,X,3.5,4.0,D,[0xa87a34,0x35608a,0x9a3a2a]); netz(g,X,3.3,11.7,D); ablage(g,X,5.0,-.4,D,[0x3a6a4a,0x9a4a2a]); }
    [[-11.0],[ -2.4+(v<0?0:-1.8)],[v<0?9.8:6.2]].forEach(([z])=>lampe(g,X,v<0&&z===-11?3.4:2.0,z,D));
    box(g,.2,.26,T,EISEN,X-v*.1,5.55,0); verschmelze(g); ohneSchatten(g); };
  seite(links,-1); seite(rechts,1);
  verschmelze(dh); ohneSchatten(dh);

  /* ---------- Deko am Boden ---------- */
  const v=gruppe(sc,0,0,0), LD=Math.PI/2, RD=-Math.PI/2;
  /* hinten */
  latten(v,-16.7,0,-12.7,0,KISTGRUEN,1); latten(v,-14.9,0,-12.7,.04,KISTBLAU,1); latten(v,-15.85,.87,-12.7,-.06,0xa8503c,.9); k.kasten(-15.8,-12.7,3.6,1.2);
  fass(v,-4.5,-12.75); fass(v,-3.25,-12.8,0x9a6a38); k.kasten(-3.9,-12.7,2.4,1.2);
  kofferturm(v,4.5,-12.7,0,[0x7a3a2a,0x35608a,0xa87a34]); k.kasten(4.5,-12.7,1.9,1.2);
  sackpalette(v,12.2,-12.5,0,3); sackpalette(v,14.8,-12.55,.04,2); k.kasten(13.5,-12.5,4.9,1.6);
  teppiche(v,17.0,-12.7,0); k.kasten(17.0,-12.7,1.8,1.1);
  /* links */
  kofferturm(v,-17.15,-9.6,LD,[0x35608a,0x9a4a2a,0x3a6a4a]); k.kasten(-17.15,-9.6,1.3,2.0);
  sackpalette(v,-16.85,-1.6,LD,2); k.kasten(-16.85,-1.6,1.7,2.4);
  latten(v,-17.15,0,3.0,LD,KISTBLAU,1.1); latten(v,-17.15,.95,3.05,LD+.08,KISTGRUEN,.85); k.kasten(-17.15,3.0,1.35,2.0);
  fass(v,-17.15,6.3); fass(v,-17.15,7.55,0x9a6a38); k.kasten(-17.15,6.9,1.25,2.5);
  pflanze(v,-17.1,10.4); k.kreis(-17.1,10.4,.6);
  /* rechts */
  fass(v,17.15,-8.0,0x9a6a38); k.kreis(17.15,-8.0,.62);
  latten(v,17.1,0,-5.6,RD,0xa8503c,1.1); latten(v,17.1,.95,-5.55,RD-.07,KISTBLAU,.9); k.kasten(17.1,-5.6,1.35,2.0);
  cello(v,17.15,-2.4,RD); k.kasten(17.15,-2.4,1.1,1.4);
  sackpalette(v,16.85,1.4,RD,3); k.kasten(16.85,1.4,1.7,2.4);
  kofferturm(v,17.1,4.3,RD,[0x3a6a4a,0xa87a34,0x8a3a5a]); k.kasten(17.1,4.3,1.35,2.0);
  teppiche(v,17.1,10.9,RD); k.kasten(17.1,10.9,1.1,1.9);
  /* vorn (niedrig) */
  latten(v,-13.4,0,12.4,.05,KISTGRUEN,1); k.kasten(-13.4,12.4,1.8,1.3);
  sackpalette(v,-9.6,12.35,0,1); k.kasten(-9.6,12.35,2.4,1.6);
  kofferturm(v,-3.0,12.3,0,[0x9a4a2a,0x35608a]); k.kasten(-3.0,12.3,1.9,1.3);
  fass(v,1.6,12.3); k.kreis(1.6,12.3,.62);
  latten(v,6.0,0,12.35,-.05,KISTBLAU,1.1); k.kasten(6.0,12.35,1.9,1.4);
  sackpalette(v,9.9,12.35,.03,1); k.kasten(9.9,12.35,2.4,1.6);
  pflanze(v,16.2,12.4); k.kreis(16.2,12.4,.6);
  /* Inseln auf dem freien Boden */
  kofferturm(v,-6.2,-5.4,.35,[0x8a3a2a,0x3a6a4a,0xa87a34]); k.kasten(-6.2,-5.4,2.0,1.6);
  sackpalette(v,-.9,-5.6,.0,2); k.kasten(-.9,-5.6,2.4,1.6);
  fass(v,10.2,-5.2); fass(v,11.35,-4.6,0x9a6a38); k.kreis(10.2,-5.2,.62); k.kreis(11.35,-4.6,.62);
  latten(v,-13.6,0,7.4,.35,0xa8503c,1); k.kasten(-13.6,7.4,1.8,1.6);
  kofferturm(v,7.4,7.4,-.35,[0x6a2430,0x35608a]); k.kasten(7.4,7.4,1.8,1.5);
  kofferturm(v,14.0,-1.4,-.4,[0x35608a,0x9a4a2a]); k.kasten(14.0,-1.4,1.9,1.6);
  
  verschmelze(v);
  kaefig(k,-15.1,-8.0);

  /* ---------- Boden: Ladestreifen, Eisenschienen mit Zurr-Ringen, Gummimatte ---------- */
  const bo=gruppe(sc,0,0,0);
  hell(box(bo,25,.012,2.5,0x4a3c34,-.5,.008,.6)); [-.65,1.85].forEach(z=>hell(box(bo,25,.014,.12,GELB,-.5,.012,z)));
  for(let i=0;i<24;i++) hell(box(bo,.09,.016,2.2,0x5c4c42,-12.4+i*1.04,.012,.6));
  [-8.4,9.0].forEach(z=>{ hell(box(bo,31,.016,.22,METALL2,0,.01,z)); for(let i=0;i<14;i++){ const x=-14.3+i*2.2; hell(box(bo,.34,.024,.34,EISEN,x,.014,z)); const r=hell(flach(ring(bo,.13,.03,METALL,x,.05,z))); r.scale.z=1; } });
  /* gelbe Ecken um Waage und Holzkiste */
  [[4.4,-5.4,1.9,1.7],[9.5,1.0,1.9,1.8]].forEach(([x,z,a,c])=>[-1,1].forEach(s=>[-1,1].forEach(u=>{ hell(box(bo,.8,.016,.14,GELB,x+s*(a-.4),.022,z+u*c)); hell(box(bo,.14,.016,.8,GELB,x+s*a,.022,z+u*(c-.4))); })));
  verschmelze(bo);
  /* verstreute Strohhalme neben den Kisten */
  const halme=[]; for(let i=0;i<260;i++){ const rand=i%2===0, x=rand?(zufall()<.5?-1:1)*(13.5+zufall()*2.4):(zufall()-.5)*33, z=rand?(zufall()-.5)*24:(zufall()<.5?-1:1)*(9.6+zufall()*1.5); halme.push([x,.02,z,.14+zufall()*.18,.012,.022,[0xdcb45c,0xc49c48,0xe4c878][i%3],zufall()*3.14]); }
  BF.viele(sc,GEO.box,halme);

  /* ---------- Licht ---------- */
  flacker(k,-3.4,3.6,-10.0,0xffc880,.34,15); flacker(k,10.5,3.8,-9.6,0xffc880,.34,15);
  flacker(k,-13.4,3.8,3.0,0xffb870,.32,15); flacker(k,13.0,3.8,3.4,0xffb870,.32,15);
  flacker(k,0,5.0,3.0,0xffe0b0,.2,17);

  /* ---------- Leben: Gepäckträger, Katze, Maus ---------- */
  const traeger=gruppe(sc,0,0,0), m=BF.mensch(k,traeger,0,0,LD,{ haut:1, hemd:0x2c4c88, hose:0x2a2a34, muetze:0xb8281c, winkt:false });
  const koff=BF.gepaeck(m.armR,.12,-1.08,0,LD,0xb8742c,.65); koff.userData.lebendig=true;
  k.anim.push(t=>{ m.armL.rotation.x=Math.sin(t*5.5)*.45; });
  laeufer(k,traeger,[[-8.6,-2.4],[-2.8,-2.9],[1.2,-2.6],[1.4,-8.6],[-3.6,-9.4],[-8.8,-8.2]],1.15,2,7);
  katze(k,[[-8.2,4.6],[-4.2,4.4],[-3.4,9.9],[-8.6,10.4]],1.1);
  maeuschen(k,[[6.8,-9.4],[9.4,-10.5],[11.2,-9.8],[9.4,-8.0],[7.6,-7.8]],2.0,3);

  [hinten,links,rechts].forEach(ohneSchatten); /* Wände und Tür werfen keinen Schatten (weniger Zeichenaufrufe) */

  return { tuer, start:[-3.8,.6] };
}

/* Verstecke für die Edelsteine */
const verstecke=[[-14.6,-10.4],[-12.2,-6.6],[-4.2,-8.0],[2.2,-9.2],[6.4,-9.8],[15.2,-10.2],[-9.0,-2.6],[1.4,-3.0],[7.6,-2.2],[15.4,-3.8],
  [-15.0,.8],[-6.4,3.0],[1.0,2.6],[6.2,2.4],[14.6,7.0],[-15.2,9.0],[-9.0,6.2],[-.4,8.6],[4.4,9.8],[8.8,5.4]];

/* Gegenstände: Reihenfolge = ort 1 bis 10. steh = Platz der Figur davor, treffer = Tippfläche [Breite, Höhe, Tiefe] */
const gegenstaende=[
  { x:.0, z:HINTEN, wand:'hinten', steh:[.2,-11.0], kasten:[4.8,2.1], treffer:[4.7,4.7,1.2], baue(g,k){ /* 1 Paketregal */
      box(g,4.5,4.0,.08,0x4a2c14,0,2.05,.1);
      [-2.25,-.75,.75,2.25].forEach(a=>{ box(g,.16,4.1,.16,HELLHOLZ,a,2.05,.98); box(g,.12,4.1,.12,HOLZ,a,2.05,.18); });
      [.22,1.52,2.82,4.1].forEach(y=>{ box(g,4.7,.13,1.0,HELLHOLZ,0,y,.58); box(g,4.72,.07,.06,HOLZ,0,y-.03,1.1); });
      const paket=(x,y,b,h,f,band)=>{ const z=.6+(zufall()-.5)*.12; box(g,b,h,.78,f,x,y+h/2,z); box(g,.07,h+.025,.8,band,x,y+h/2,z); box(g,b+.025,.07,.8,band,x,y+h*.55,z); box(g,b*.34,h*.3,.02,WEISS,x-b*.24,y+h*.28,z+.4); box(g,b*.22,.025,.02,0x40506a,x-b*.24,y+h*.31,z+.415); box(g,.1,.12,.02,ROT,x+b*.34,y+h*.78,z+.4); ball(g,.09,band,x,y+h+.04,z+.38,1.4,.7,.7); };
      [[-1.5,.29,1.25,1.0,PAKET],[-.0,.29,1.2,.72,PAKET3],[1.5,.29,1.2,1.1,PAKET2],
       [-1.82,1.59,.62,.9,PAKET3],[-1.1,1.59,.66,.6,0x5a86b8],[-.05,1.59,1.2,1.08,PAKET2],[1.18,1.59,.64,.76,0xc05a44],[1.86,1.59,.58,1.0,PAKET],
       [-1.5,2.89,1.15,.78,PAKET2],[-.3,2.89,.72,1.05,PAKET],[.36,2.89,.5,.58,0x6a9a5a],[1.5,2.89,1.25,.92,PAKET3]].forEach(([x,y,b,hh,f])=>paket(x,y,b,hh,f,f===PAKET3?ROT2:SCHNUR));
      paket(-.8,4.17,.95,.55,PAKET,SCHNUR); paket(.75,4.17,1.15,.42,PAKET3,ROT2); } },
  { x:4.4, z:-5.5, steh:[4.4,-2.9], kasten:[3.0,2.6], treffer:[2.9,3.9,2.4], baue(g,k){ /* 2 Gepäckwaage */
      box(g,2.8,.22,2.2,EISEN,0,.11,.05); box(g,2.55,.16,1.8,METALL,0,.32,.2); for(let i=0;i<6;i++) box(g,.1,.03,1.7,METALL2,-1.05+i*.42,.41,.2);
      [-1.28,1.28].forEach(a=>[-.85,1.0].forEach(c=>ball(g,.1,GOLD,a,.24,c)));
      box(g,.34,2.4,.3,0x2a7a5a,0,1.4,-.88); box(g,.9,.2,.5,0x1c5a40,0,.4,-.88);
      flach(walze(g,.98,.34,0x2a7a5a,0,2.86,-.82)); ring(g,.92,.11,GOLD,0,2.86,-.64); rundBild(g,waageBild(),.86,0,2.86,-.63);
      ball(g,.15,GOLD,0,3.92,-.82); walze(g,.07,.14,GOLD,0,3.82,-.82);
      const z=gruppe(g,0,2.86,-.58); z.userData.lebendig=true; hell(box(z,.07,.7,.025,ROT,0,.28,0)); const sp=hell(kegel(z,.07,.18,ROT,0,.68,0)); sp.scale.z=.02; hell(ball(z,.09,SCHWARZ,0,0,.02,1,1,.5));
      k.anim.push(t=>{ z.rotation.z=-.55+Math.sin(t*2.2)*.12+Math.sin(t*7)*.03; });
      /* Koffer und Bündel auf der Platte */
      BF.gepaeck(g,-.28,.4,.4,.12,0xb8342a,1.5); BF.gepaeck(g,.78,.4,.35,-.5,0xd89a34,.85); box(g,.3,.2,.02,CREME,-.5,.82,.7).rotation.y=.12; } },
  { x:13.4, z:-7.9, steh:[11.7,-6.5], r:1.25, treffer:[2.5,3.2,2.3], baue(g,k){ /* 3 Postsack */
      const J=0xe0c480, J2=0xc4a45c, DUNK=0x8a6a30;
      ball(g,1.06,J,0,.82,0,1.08,.8,.95); rohr(g,.72,1.08,.9,J,0,1.28,0,20); rohr(g,.5,.72,.4,J,0,1.9,0,20);
      [-.78,.76].forEach(a=>ball(g,.36,J,a,.28,.35,1.1,.75,1)); [-.42,.48].forEach((a,i)=>strich(g,[a,1.95,.45],[a*1.8,.85,.82],.045,J2));
      rohr(g,.72,.46,.42,J2,0,2.3,0,12,true); flach(ring(g,.72,.07,J,0,2.5,0)); walze(g,.5,.05,DUNK,0,2.16,0);
      flach(ring(g,.53,.085,0x2a5c9a,0,2.08,0)); [-1,1].forEach(s=>{ strich(g,[0,2.08,.58],[s*.34,1.6,.86],.04,0x2a5c9a); ball(g,.09,GOLD,s*.34,1.56,.87); });
      /* Briefe schauen oben heraus */
      [[-.35,2.62,.1,.35,WEISS],[.08,2.78,-.12,-.08,0xfff0c0],[.38,2.58,.18,-.42,0xcfe4ff],[-.08,2.55,.35,.12,WEISS]].forEach(([x,y,z,n,f])=>{ const q=gruppe(g,x,y,z); q.rotation.z=n; q.rotation.x=-.2; box(q,.56,.72,.04,f,0,0,0); box(q,.12,.14,.02,ROT,.15,.22,.03); [.03,-.09].forEach(v=>box(q,.34,.03,.02,0x40506a,-.04,v,.03)); });
      /* Zeichen: großer Briefumschlag auf gelbem Kreis */
      const s=gruppe(g,0,1.08,.99); s.rotation.x=-.12; s.scale.setScalar(.82); box(s,.92,.66,.04,GELB,0,0,.02);
      box(s,.72,.48,.03,WEISS,0,0,.06); [-1,1].forEach(v=>strich(s,[v*.35,.23,.09],[0,-.03,.09],.022,0x2a5c9a)); strich(s,[-.36,-.24,.09],[.36,-.24,.09],.022,0x2a5c9a); ball(s,.07,ROT,0,-.04,.1,1,1,.4); } },
  { x:-10.6, z:1.6, steh:[-10.4,3.5], kasten:[4.0,1.5], treffer:[3.9,2.7,1.2], baue(g,k){ /* 4 Fahrrad */
      const R=.86, RAH=0x1e8ae0;
      [-1.2,1.2].forEach(a=>{ ring(g,R,.1,GUMMI,a,.96,0); ring(g,R-.13,.035,METALL,a,.96,0); for(let i=0;i<8;i++){ const w=i*Math.PI/8; strich(g,[a-Math.cos(w)*(R-.14),.96-Math.sin(w)*(R-.14),0],[a+Math.cos(w)*(R-.14),.96+Math.sin(w)*(R-.14),0],.014,METALL); }
        flach(walze(g,.11,.24,METALL2,a,.96,0)); ring(g,R+.12,.05,RAH,a,.96,0,Math.PI*.62).rotation.z=Math.PI*.2; });
      const hi=[-1.2,.96,0], vo=[1.2,.96,0], tret=[-.18,.82,0], sitz=[-.52,1.95,0], kopf=[.72,2.0,0];
      [[hi,tret],[hi,sitz],[tret,sitz],[sitz,kopf],[tret,[.8,1.75,0]],[kopf,vo]].forEach(([a,b])=>strich(g,a,b,.075,RAH));
      strich(g,sitz,[-.6,2.2,0],.045,METALL); ball(g,.2,HOLZ3,-.62,2.27,0,1.7,.5,.85);
      strich(g,kopf,[.62,2.42,0],.05,METALL); flach(walze(g,.045,.85,METALL,.62,2.42,0)); [-.45,.45].forEach(c=>flach(walze(g,.075,.28,SCHWARZ,.62,2.42,c))); ball(g,.12,GOLD,.62,2.53,.2,1,.7,1);
      ball(g,.17,basis(0xfff4b0),.94,1.88,0,.8,1,1);
      ring(g,.24,.045,EISEN,tret[0],tret[1],.08); [-1,1].forEach(s=>{ strich(g,[tret[0],tret[1],s*.14],[tret[0]+s*.18,tret[1]-s*.32,s*.14],.04,METALL2); box(g,.3,.09,.2,SCHWARZ,tret[0]+s*.18,tret[1]-s*.32,s*.26); });
      /* Gepäckträger, Korb vorn, gelber Anhänger */
      box(g,.82,.07,.42,EISEN,-1.38,2.0,0); [-.15,.15].forEach(c=>strich(g,[-1.2,.96,c],[-1.6,1.98,c],.025,EISEN));
      box(g,.62,.42,.56,0xc89048,1.24,2.2,0); [2.08,2.24,2.4].forEach(y=>box(g,.66,.06,.6,0x8a5c24,1.24,y,0));
      strich(g,[.1,1.97,.06],[.14,1.66,.12],.015,SCHNUR); box(g,.44,.3,.05,GELB,.17,1.52,.13).rotation.z=-.15; ball(g,.04,EISEN,.15,1.62,.17);
      /* Fahrradständer unten */
      box(g,3.6,.12,.8,HOLZ3,0,.06,0); [-1.2,1.2].forEach(a=>[-.22,.22].forEach(c=>box(g,.7,.26,.1,HOLZ2,a,.2,c))); } },
  { x:9.5, z:1.0, steh:[9.3,3.5], kasten:[2.8,2.5], treffer:[2.7,3.0,2.4], baue(g,k){ /* 5 Holzkiste */
      const HK=0xdcae68, RAH=0x8a5424;
      box(g,2.4,2.1,2.0,HK,0,1.1,0); [.62,1.1,1.58].forEach(y=>box(g,2.42,.04,2.02,0xa87438,0,y,0));
      [-1.18,1.18].forEach(a=>[-.98,.98].forEach(c=>box(g,.24,2.2,.24,RAH,a,1.1,c)));
      [.14,2.1].forEach(y=>{ [-1.0,1.0].forEach(c=>box(g,2.5,.24,.14,RAH,0,y,c)); [-1.2,1.2].forEach(a=>box(g,.14,.24,2.1,RAH,a,y,0)); });
      [-1,1].forEach(s=>{ strich(g,[-1.08,.24,1.03],[1.08,2.0,1.03],.09,RAH); strich(g,[-1.08,2.0,1.03],[1.08,.24,1.03],.09,RAH); });
      [-1,1].forEach(s=>strich(g,[s*1.22,.24,-.88],[s*1.22,2.0,.88],.08,RAH));
      /* Schild mit Pfeilen nach oben und Schirm */
      box(g,1.15,.74,.07,CREME,0,1.14,1.14); [-.3,.0].forEach(a=>{ box(g,.07,.3,.02,ROT,a,1.04,1.19); const p=kegel(g,.12,.2,ROT,a,1.3,1.19); p.scale.z=.03; });
      const sch=kegel(g,.2,.18,SCHWARZ,.33,1.28,1.19); sch.scale.z=.03; box(g,.035,.3,.02,SCHWARZ,.33,1.08,1.19); box(g,.9,.04,.02,SCHWARZ,0,.86,1.19);
      /* Deckel halb offen, Holzwolle quillt heraus */
      box(g,2.3,.06,1.9,0x5a3a18,0,2.19,0);
      for(let i=0;i<70;i++){ const s=box(g,.34+zufall()*.25,.028,.028,[STROH,0xf6dc80,STROH2][i%3],(zufall()-.5)*1.9,2.26+zufall()*.18,.15+zufall()*.75); s.rotation.set((zufall()-.5)*.8,zufall()*3,(zufall()-.5)*.8); }
      const d=gruppe(g,.1,2.55,-.45); d.rotation.set(-.42,.1,.06); box(d,2.55,.16,1.55,HK,0,0,0); [-.95,0,.95].forEach(a=>box(d,.18,.2,1.62,RAH,a,.02,0));
      [-1.18,1.18].forEach(a=>[.14,2.1].forEach(y=>ball(g,.06,EISEN,a,y,1.13))); } },
  { x:8.6, z:HINTEN, wand:'hinten', steh:[8.4,-11.1], kasten:[3.9,.8], treffer:[3.9,3.0,.8], trefferY:1.35, baue(g,k){ /* 6 Ladeplan */
      box(g,3.65,2.55,.1,HOLZ3,0,2.85,.12); BF.tafel(g,planBild(),3.36,2.26,0,2.85,.19);
      [-1,1].forEach(s=>box(g,.18,2.72,.2,GOLD,s*1.8,2.85,.2)); [1.55,4.15].forEach(y=>box(g,3.78,.18,.2,GOLD,0,y,.2));
      [-1.8,1.8].forEach(x=>[1.55,4.15].forEach(y=>ball(g,.14,ROT,x,y,.32)));
      [-1.3,1.3].forEach(a=>strich(g,[a,4.2,.2],[0,4.75,.14],.025,SCHNUR)); ball(g,.1,METALL,0,4.75,.18);
      box(g,2.6,.1,.38,HOLZ,0,1.35,.28); [[-.8,ROT],[-.45,BLAU],[-.1,GRUEN]].forEach(([a,f])=>{ quer(walze(g,.05,.3,f,a,1.45,.34)); }); box(g,.4,.18,.22,0x5a5a64,.75,1.49,.32); } },
  { x:-14.3, z:-3.4, steh:[-13.3,-1.5], r:1.2, treffer:[2.4,3.5,2.0], baue(g,k){ /* 7 Frachtbrief auf dem Stehpult */
      box(g,1.5,.14,1.1,HOLZ3,0,.07,0); box(g,.34,1.3,.34,HOLZ2,0,.75,-.1); box(g,1.5,.7,.9,HOLZ,0,1.45,-.1); box(g,1.3,.45,.05,HELLHOLZ,0,1.42,.37); ball(g,.08,GOLD,0,1.42,.43);
      const p=gruppe(g,0,2.55,-.02); p.rotation.x=-.5;
      box(p,2.1,2.0,.14,0x7a4a22,0,0,-.1); box(p,2.14,.16,.3,HOLZ3,0,-1.02,.05);
      BF.tafel(p,briefBild(),1.5,1.84,-.18,0,-.0);
      box(p,.5,.12,.12,METALL,-.18,.93,.06); ball(p,.07,GOLD,-.18,1.0,.1);
      /* Stempel und Feder-Stift am Rand */
      walze(p,.16,.14,ROT2,.8,-.74,.1); walze(p,.07,.28,HOLZ,.8,-.54,.1); ball(p,.12,HOLZ,.8,-.36,.1);
      strich(p,[.74,-.05,.08],[.88,.75,.08],.04,BLAU); const sp=kegel(p,.045,.12,SCHWARZ,.725,-.12,.08); sp.rotation.z=Math.PI-.17; ball(p,.055,GOLD,.89,.8,.08);
      } },
  { x:-10.4, z:7.6, steh:[-9.6,9.6], r:1.2, treffer:[2.4,3.4,2.0], baue(g,k){ /* 8 Laufkarren */
      const K=0x1c6cd0, K2=0x12488c, q=gruppe(g,0,0,0); q.rotation.y=-.25;
      /* Holme leicht nach hinten geneigt */
      [-.6,.6].forEach(a=>{ strich(q,[a,.2,.15],[a,2.85,-.55],.09,K); strich(q,[a,2.85,-.55],[a,3.1,-.85],.08,K); strich(q,[a,3.1,-.85],[a,3.12,-1.05],.1,SCHWARZ); strich(q,[a,.2,.15],[a,.2,1.15],.08,K); });
      [.75,1.65,2.55].forEach(y=>quer(walze(q,.065,1.2,K2,0,y,.15-(y-.2)*.264))); quer(walze(q,.065,1.2,K2,0,2.95,-.67));
      box(q,1.55,.1,1.05,METALL,0,.14,.7); box(q,1.58,.14,.12,METALL2,0,.15,1.24);
      quer(walze(q,.07,1.9,EISEN,0,.45,-.22));
      [-.88,.88].forEach(a=>{ quer(walze(q,.45,.26,GUMMI,a,.45,-.22)); quer(walze(q,.23,.3,GELB,a,.45,-.22)); quer(walze(q,.08,.34,EISEN,a,.45,-.22)); });
      /* zwei Pakete mit rotem Gurt */
      const l=gruppe(q,0,.2,.62); l.rotation.x=-.2; box(l,1.15,.9,.72,PAKET,0,.47,0); box(l,.9,.7,.62,PAKET3,.03,1.28,-.02).rotation.y=.12; box(l,.1,.93,.75,SCHNUR,-.18,.47,0); box(l,.36,.24,.02,WEISS,.3,.55,.37);
      box(l,1.19,.14,.76,ROT,0,.72,.0); box(l,.2,.2,.03,GOLD,.0,.72,.4); } },
  { x:-.1, z:.4, steh:[-.3,3.1], kasten:[3.4,3.0], treffer:[3.2,2.8,2.8], baue(g,k){ /* 9 Hundebox mit Hund */
      const K=0x3a8ac0, K2=0x22628e, FELL=0xe09c48, FELL2=0x9a5c24, SCHN=0xfff0d8;
      /* Box: hinten, Seiten, Dach, vorn offen */
      box(g,3.0,.2,2.2,K2,0,.1,-.25); box(g,2.9,2.1,.14,K,0,1.2,-1.28); box(g,2.6,1.9,.04,0x1c2c3c,0,1.15,-1.19);
      [-1.42,1.42].forEach(a=>{ box(g,.16,.9,2.1,K,a,.6,-.25); box(g,.16,.4,2.1,K,a,2.05,-.25); for(let i=0;i<6;i++) box(g,.14,.85,.12,K2,a,1.45,-1.2+i*.38); });
      box(g,3.15,.22,2.3,K,0,2.35,-.25); box(g,2.5,.16,1.7,K2,0,2.5,-.25); ring(g,.34,.07,SCHWARZ,0,2.57,-.25,Math.PI);
      [-1.36,1.36].forEach(a=>box(g,.24,2.1,.2,K2,a,1.2,.78)); box(g,2.95,.2,.2,K2,0,2.2,.78); box(g,2.95,.2,.2,K2,0,.2,.78);
      /* offene Gittertür zur Seite */
      const t=gruppe(g,-1.45,1.2,.86); t.rotation.y=-1.95; [-.9,.9].forEach(y=>box(t,1.15,.09,.07,METALL,.6,y,0)); for(let i=0;i<5;i++) walze(t,.035,1.85,METALL,.1+i*.26,0,0);
      /* Pfotenzeichen auf dem Dachrand */
      
      box(g,2.7,.12,1.6,ROT,0,.26,-.2);
      /* Hund: Körper in der Box, Brust, Pfoten und Kopf schauen heraus */
      const hund=gruppe(g,.05,0,.35); hund.userData.lebendig=true;
      const rumpf=gruppe(hund,0,0,0); ball(rumpf,.62,FELL,0,.82,-.4,1,.95,1.1); ball(rumpf,.45,FELL,0,.9,.28); ball(rumpf,.32,SCHN,0,.78,.52,1,1.15,.7);
      [-.36,.36].forEach(a=>{ strich(rumpf,[a,.8,.4],[a,.26,.95],.15,FELL); ball(rumpf,.21,SCHN,a,.22,1.06,1,.7,1.35); [-.08,.08].forEach(v=>box(rumpf,.025,.05,.1,FELL2,a+v,.26,1.33)); });
      flach(ring(rumpf,.37,.08,ROT,0,1.18,.4)).rotation.x=Math.PI/2+.35; ball(rumpf,.11,GOLD,0,.98,.82,1,1,.5); verschmelze(rumpf);
      const kopf=gruppe(hund,0,1.45,.65), kk=gruppe(kopf,0,0,0);
      ball(kk,.55,FELL,0,.08,0,1.05,.98,.95); ball(kk,.3,SCHN,0,-.12,.42,1.15,.8,1); ball(kk,.13,SCHWARZ,0,0,.72,1.2,.85,.9); ball(kk,.035,WEISS,-.05,.05,.83);
      [-.22,.22].forEach(a=>{ ball(kk,.135,WEISS,a,.24,.45,1,1.05,.6); ball(kk,.085,SCHWARZ,a*.95,.23,.53,1,1.1,.6); ball(kk,.028,WEISS,a*.95-.025,.27,.59); ball(kk,.09,FELL2,a*1.15,.43,.43,1.4,.5,.5); });
      ball(kk,.16,SCHN,0,.38,.42,.55,1.5,.6); ball(kk,.13,0x4a1c14,0,-.28,.55,1.4,.6,.8); verschmelze(kk);
      const zunge=gruppe(kopf,0,-.31,.62); ball(zunge,.11,0xf27890,0,-.07,.04,1,1.5,.45);
      const ohren=[-1,1].map(v=>{ const o=gruppe(kopf,v*.46,.34,-.02); ball(o,.24,FELL2,v*.1,-.28,.04,.75,1.6,.5); o.rotation.z=v*.2; verschmelze(o); return o; });
      /* Ball davor */
      ball(g,.2,0xe83a2c,-1.1,.2,1.3); flach(ring(g,.2,.03,WEISS,-1.1,.2,1.3));
      k.anim.push(t=>{ kopf.rotation.z=Math.sin(t*.8)*.17; kopf.rotation.y=Math.sin(t*.53)*.3; zunge.scale.y=1+Math.sin(t*8)*.18; ohren.forEach((o,i)=>o.rotation.z=(i?1:-1)*(.2+Math.max(0,Math.sin(t*2.6))*.14)); }); } },
  { x:12.8, z:6.4, steh:[11.2,8.3], r:1.35, treffer:[2.8,3.3,2.2], baue(g,k){ /* 10 Hutschachteln */
      const schachtel=(x,y,z,r,h,f,streif,band)=>{ walze(g,r,h,f,x,y+h/2,z); for(let i=0;i<12;i++){ const a=i*Math.PI/6, s=box(g,r*.2,h,.03,streif,x+Math.sin(a)*(r-.003),y+h/2,z+Math.cos(a)*(r-.003)); s.rotation.y=a; }
        walze(g,r*1.07,h*.24,band,x,y+h*.9,z); walze(g,r*.9,.03,f,x,y+h*1.025,z); };
      const schleife=(x,y,z,f)=>{ [-1,1].forEach(s=>{ const o=ring(g,.17,.065,f,x+s*.19,y+.1,z); o.rotation.z=s*.7; strich(g,[x,y+.05,z],[x+s*.28,y-.28,z+.07],.04,f); }); ball(g,.11,f,x,y+.07,z); };
      schachtel(-.3,0,-.15,1.0,.9,0xf488a8,WEISS,0xc8386c);
      schachtel(-.25,.93,-.18,.76,.72,0x58c4c0,CREME,0x1c7c80);
      schachtel(-.32,1.68,-.16,.54,.6,0xffd44a,ORANGE,0x8a4ab0);
      schleife(-.32,2.42,-.16,0xc8386c); schleife(-.3,.8,.96,WEISS);
      /* offene Schachtel mit Sonnenhut, Deckel angelehnt */
      schachtel(.95,0,.62,.6,.5,0x9a74d0,CREME,0x6a44a0);
      walze(g,.72,.06,0xf0cc68,.95,.62,.62); rohr(g,.3,.4,.34,0xf0cc68,.95,.8,.62,20); ball(g,.3,0xf0cc68,.95,.96,.62,1,.45,1); walze(g,.39,.1,ROT,.95,.72,.62);
      [0,1,2,3,4].forEach(i=>ball(g,.07,WEISS,1.2+Math.cos(i*1.257)*.09,.76+Math.sin(i*1.257)*.09,.97,1,1,.5)); ball(g,.055,GELB,1.2,.76,1.0);
      const d=gruppe(g,-1.12,.5,.72); d.rotation.set(1.2,-.35,0); walze(d,.55,.14,0x6a44a0,0,0,0); walze(d,.43,.03,CREME,0,.08,0); walze(d,.2,.03,0x9a74d0,0,.1,0); } }
];

return { titel:'Der Gepäckwagen', breite:36, tiefe:27, oben:['30,20,12','72,48,30','128,90,56'], baue, gegenstaende, verstecke };
})();

/* Raum 5: Der Lokführerstand. Großer Führerstand im Abendlicht: blaue Blechwände mit Nieten, Riffelblech-Boden,
   breite Frontscheibe mit Blick auf Gleise und ein rotes Signal, Seitenfenster, lange Pultreihe mit blinkenden Lämpchen,
   Schaltschränke, die Zugführerin läuft umher, draußen ziehen Wolken und Vögel.
   Gegenstände 1 bis 8 wie im 2D-Szenario, 9 und 10 sind neu.
   Ausgang: die rote Tür rechts neben der Frontscheibe. Das Signal springt auf Grün, die Tür schwingt nach außen auf. */
RAEUME3D.bahnhof[4] = (function(){
const { ROT, ROT2, WEISS, CREME, GELB, ORANGE, BLAU, GRUEN, SCHWARZ, GUMMI, METALL, METALL2, EISEN, GOLD, HOLZ, HOLZ2, HOLZ3, HELLHOLZ } = BF;
const B=36, T=27, H=6.4, HINTEN=-13.5;
const FL=-11.8, FR=2.8, FU=1.75, FO=5.5;          /* Frontscheibe: links, rechts, unten, oben */
const AX=7, TB=3.4, TH=4.3;                       /* Ausgangstür: Mitte, Breite, Höhe */
const SX=.9, SZ0=-17.7;                           /* Signal draußen */
const PULT=0x44566c, PULT2=0x2e3c50, SCHRANK=0x5c7a72, SCHRANK2=0x47615c, MESSING=0xd8aa3c, MESSING2=0xa87c22, SITZ=0x2f5fa8, SITZ2=0x244a86;

const hell=m=>{ m.castShadow=false; return m; };
const flach=m=>{ m.rotation.x=Math.PI/2; return m; };   /* Walze nach vorn zeigen lassen bzw. Ring flach legen */
const quer=m=>{ m.rotation.z=Math.PI/2; return m; };    /* Walze entlang x */
const ohneSchatten=g=>g.traverse(m=>{ if(m.isMesh) m.castShadow=false; });
const gedreht=(par,x,y,z,dreh)=>{ const g=gruppe(par,x,y,z); g.rotation.y=dreh||0; return g; };
const lebt=g=>{ g.userData.lebendig=true; return g; };

/* ---------- Lämpchen: sechs gemeinsame Materialien, die abwechselnd hell und dunkel werden ---------- */
const LAMPEN=[[0xff5a44,0x6a2420],[0xffd23a,0x6a5418],[0x48f080,0x1c5a30],[0x4ab8ff,0x1c4468],[0xffa030,0x66401a],[0xf4f8ff,0x60687a]];
let LM=[];
const lampe=(g,i,x,y,z,r)=>hell(ball(g,r||.08,LM[i%6],x,y,z,1,1,.7));

/* ---------- Bilder ---------- */
/* Boden: Riffelblech (kachelbar) */
function riffelBild(){
  return bild(512,512,(g)=>{ g.fillStyle='#737c8c'; g.fillRect(0,0,512,512);
    for(let i=0;i<700;i++){ g.fillStyle=i%2?'rgba(255,255,255,.07)':'rgba(20,24,40,.1)'; g.fillRect(zufall()*500,zufall()*500,3+zufall()*9,2+zufall()*3); }
    for(let r=0;r<8;r++) for(let s=0;s<8;s++){ const x=s*64+32, y=r*64+32, w=(r+s)%2?.785:-.785; g.save(); g.translate(x,y); g.rotate(w);
      g.fillStyle='rgba(20,26,40,.4)'; g.beginPath(); g.ellipse(2,3,21,5.5,0,0,7); g.fill(); g.fillStyle='#9aa4b4'; g.beginPath(); g.ellipse(0,0,21,5,0,0,7); g.fill(); g.restore(); }
    g.strokeStyle='rgba(20,26,40,.45)'; g.lineWidth=4; g.strokeRect(0,0,512,512); });
}
/* Wand: blaue Blechfelder mit Nieten */
function blechBild(){
  return bild(512,512,(g)=>{ g.fillStyle='#647c9a'; g.fillRect(0,0,512,512);
    for(let i=0;i<500;i++){ g.fillStyle=i%2?'rgba(255,255,255,.06)':'rgba(20,30,60,.08)'; g.fillRect(zufall()*500,zufall()*500,3+zufall()*10,2+zufall()*5); }
    for(let s=0;s<3;s++){ const x=s*170.6; g.fillStyle='rgba(20,30,52,.5)'; g.fillRect(x,0,5,512); g.fillStyle='rgba(255,255,255,.18)'; g.fillRect(x+5,0,3,512);
      for(let y=24;y<512;y+=58){ g.fillStyle='#a8bcd4'; g.beginPath(); g.arc(x+19,y,4.5,0,7); g.fill(); g.beginPath(); g.arc(x+156,y,4.5,0,7); g.fill(); } }
    g.fillStyle='rgba(20,30,52,.4)'; g.fillRect(0,254,512,4); });
}
/* Abendhimmel mit Hügeln, Dorf und Bäumen (Hintergrund draußen, 90 x 4.7) */
function abendBild(){
  return bild(2048,160,(g)=>{ const v=g.createLinearGradient(0,0,0,124); v.addColorStop(0,'#4c4c90'); v.addColorStop(.42,'#9a6cae'); v.addColorStop(.72,'#f08c80'); v.addColorStop(1,'#ffd890'); g.fillStyle=v; g.fillRect(0,0,2048,160);
    for(let i=0;i<110;i++){ g.fillStyle='rgba(255,255,230,'+(.4+zufall()*.5)+')'; g.fillRect(zufall()*2040,zufall()*42,2,2); }
    const l=g.createRadialGradient(1200,104,4,1200,104,120); l.addColorStop(0,'rgba(255,246,190,1)'); l.addColorStop(1,'rgba(255,170,110,0)'); g.fillStyle=l; g.fillRect(1060,0,280,130);
    g.fillStyle='#fff0a8'; g.beginPath(); g.ellipse(1200,102,15,22,0,0,7); g.fill();
    const huegel=(farbe,y,hub,n,p)=>{ g.fillStyle=farbe; g.beginPath(); g.moveTo(0,160); for(let x=0;x<=2048;x+=12) g.lineTo(x,y+Math.sin(x/2048*Math.PI*2*n+p)*hub); g.lineTo(2048,160); g.fill(); };
    huegel('#6a5886',104,11,7,0); huegel('#46586e',119,7,11,2);
    for(let i=0;i<34;i++){ const x=14+i*60+zufall()*24, y=116+zufall()*10;
      if(i%3===1){ g.fillStyle='#34344e'; g.fillRect(x-9,y-4,18,20); g.beginPath(); g.moveTo(x-13,y-4); g.lineTo(x,y-18); g.lineTo(x+13,y-4); g.fill(); g.fillStyle='#ffdc70'; g.fillRect(x-5,y+1,4,6); g.fillRect(x+2,y+1,4,6); }
      else { g.fillStyle='#2c4448'; g.beginPath(); g.ellipse(x,y,7+(i%4)*2,13+(i%3)*3,0,0,7); g.fill(); } }
    g.fillStyle='#3e5a40'; g.fillRect(0,136,2048,24); });
}
/* Zifferblatt der Geschwindigkeitsanzeige */
function tachoBild(){
  return bild(512,512,(g)=>{ g.fillStyle='#18222e'; g.fillRect(0,0,512,512);
    g.lineWidth=30; [['#2ecc71',.75,1.45],['#f2c14e',1.45,1.9],['#ee5040',1.9,2.25]].forEach(([f,a,b])=>{ g.strokeStyle=f; g.beginPath(); g.arc(256,256,215,a*Math.PI,b*Math.PI); g.stroke(); });
    g.textAlign='center'; g.textBaseline='middle'; g.font='700 40px Arial, sans-serif';
    for(let i=0;i<=16;i++){ const a=(.75+i*1.5/16)*Math.PI, c=Math.cos(a), s=Math.sin(a), gross=i%2===0;
      g.strokeStyle='#ffffff'; g.lineWidth=gross?9:4; g.beginPath(); g.moveTo(256+c*(gross?168:182),256+s*(gross?168:182)); g.lineTo(256+c*198,256+s*198); g.stroke();
      if(gross){ g.fillStyle='#ffffff'; g.fillText(String(i*10),256+c*130,256+s*130); } }
    g.fillStyle='#0a1018'; g.fillRect(186,366,140,62); g.strokeStyle='#8a96a8'; g.lineWidth=4; g.strokeRect(186,366,140,62); g.fillStyle='#8cf0a0'; g.font='700 46px Arial, sans-serif'; g.fillText('000',256,399); });
}
/* Wetterkarte: Land mit Fluss, Sonne, Wolken, Regen, Blitz, Wind */
function wetterBild(){
  return bild(768,512,(g)=>{ g.fillStyle='#a8dcf4'; g.fillRect(0,0,768,512);
    g.fillStyle='#94c870'; g.beginPath(); [[60,150],[190,70],[330,110],[470,60],[640,120],[710,260],[620,430],[450,470],[300,420],[130,450],[50,300]].forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])); g.closePath(); g.fill(); g.strokeStyle='#4a7a3a'; g.lineWidth=6; g.stroke();
    g.strokeStyle='#4a9ad8'; g.lineWidth=9; g.lineCap='round'; g.beginPath(); g.moveTo(330,115); g.bezierCurveTo(260,220,430,260,340,330); g.bezierCurveTo(290,370,330,400,300,418); g.stroke();
    const sonne=(x,y,r)=>{ g.strokeStyle='#f0a020'; g.lineWidth=9; for(let i=0;i<8;i++){ const a=i*Math.PI/4; g.beginPath(); g.moveTo(x+Math.cos(a)*r*1.3,y+Math.sin(a)*r*1.3); g.lineTo(x+Math.cos(a)*r*1.75,y+Math.sin(a)*r*1.75); g.stroke(); } g.fillStyle='#ffd028'; g.beginPath(); g.arc(x,y,r,0,7); g.fill(); g.lineWidth=5; g.stroke(); };
    const wolke=(x,y,s,f)=>{ g.fillStyle=f; g.strokeStyle='#5a6a80'; g.lineWidth=4; const t=[[-38,8,26],[0,-12,36],[38,6,28],[4,14,30]]; t.forEach(([a,b,r])=>{ g.beginPath(); g.arc(x+a*s,y+b*s,r*s,0,7); g.stroke(); }); t.forEach(([a,b,r])=>{ g.beginPath(); g.arc(x+a*s,y+b*s,r*s,0,7); g.fill(); }); };
    sonne(170,180,40); sonne(560,360,26); wolke(610,340,.8,'#ffffff');
    wolke(520,170,1.1,'#b4c0d0'); g.strokeStyle='#2470c0'; g.lineWidth=8; [-44,-12,20,52].forEach((a,i)=>{ g.beginPath(); g.moveTo(520+a,222+(i%2)*14); g.lineTo(508+a,254+(i%2)*14); g.stroke(); });
    wolke(210,340,1,'#8a98b0'); g.fillStyle='#ffd820'; g.strokeStyle='#9a6a00'; g.lineWidth=4; g.beginPath(); [[214,370],[182,420],[206,420],[190,466],[244,402],[216,402],[236,370]].forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])); g.closePath(); g.fill(); g.stroke();
    g.strokeStyle='#ffffff'; g.lineWidth=8; [[360,200],[372,230]].forEach(([x,y],i)=>{ g.beginPath(); g.moveTo(x-50,y); g.lineTo(x+36,y); g.arc(x+36,y-13,13,Math.PI/2,-Math.PI*.8,true); g.stroke(); });
    g.fillStyle='#1a2a3a'; g.font='700 40px Arial, sans-serif'; g.textAlign='center'; [['21',172,266],['14',520,296],['12',300,300],['19',560,424]].forEach(([t,x,y])=>g.fillText(t,x,y)); });
}
/* Fahrplan: Tabelle mit Zügen, Uhrzeiten und Strecken, ohne Wörter */
function planBild(){
  return bild(512,384,(g)=>{ g.fillStyle='#fffaec'; g.fillRect(0,0,512,384); g.fillStyle='#2a5a94'; g.fillRect(0,0,512,56);
    const zug=(x,y,f)=>{ g.fillStyle=f; g.fillRect(x,y-18,66,26); g.beginPath(); g.moveTo(x+66,y-18); g.lineTo(x+86,y+8); g.lineTo(x+66,y+8); g.fill(); g.fillStyle='#d8f0ff'; [6,26,46].forEach(a=>g.fillRect(x+a,y-12,13,11)); g.fillStyle='#14100c'; [14,48,70].forEach(a=>{ g.beginPath(); g.arc(x+a,y+11,6,0,7); g.fill(); }); };
    zug(212,36,'#ffffff');
    g.font='700 36px Arial, sans-serif'; g.textBaseline='middle';
    [['08:15','#c8362a',2],['09:40','#3a9448',1],['11:05','#ee7c22',3],['14:30','#3a74c0',4],['17:50','#8a4ab0',2]].forEach(([t,f,n],i)=>{ const y=90+i*62; if(i%2){ g.fillStyle='#e8eef8'; g.fillRect(0,y-30,512,62); }
      zug(18,y+4,f); g.fillStyle='#1a1a2a'; g.fillText(t,130,y+2); g.strokeStyle=f; g.lineWidth=6; g.beginPath(); g.moveTo(268,y); g.lineTo(420,y); g.stroke(); g.fillStyle=f; [268,344,420].forEach(x=>{ g.beginPath(); g.arc(x,y,9,0,7); g.fill(); });
      g.fillStyle='#1a1a2a'; g.fillText(String(n),462,y+2); });
    g.strokeStyle='#8a96a8'; g.lineWidth=3; g.beginPath(); g.moveTo(244,58); g.lineTo(244,384); g.moveTo(444,58); g.lineTo(444,384); g.stroke(); });
}
/* Papierstreifen des Fahrtenschreibers (läuft durch) */
function streifenBild(){
  const t=bild(512,256,(g)=>{ g.fillStyle='#fffdf4'; g.fillRect(0,0,512,256); g.strokeStyle='#b8d8e8'; g.lineWidth=3; for(let x=0;x<512;x+=32){ g.beginPath(); g.moveTo(x,0); g.lineTo(x,256); g.stroke(); } for(let y=16;y<256;y+=32){ g.beginPath(); g.moveTo(0,y); g.lineTo(512,y); g.stroke(); }
    const kurve=(f,basis,hub,p)=>{ g.strokeStyle=f; g.lineWidth=8; g.lineJoin='round'; g.beginPath(); for(let i=0;i<=16;i++){ const x=i*32, y=basis+((i*p)%5-2)*hub; i?g.lineTo(x,i===16?basis-2*hub:y):g.moveTo(x,basis-2*hub); } g.stroke(); };
    kurve('#d83a2a',76,18,3); kurve('#2470c0',178,22,2); });
  t.wrapS=THREE.RepeatWrapping; return t;
}
/* Zifferblatt der Taschenuhr */
function blattBild(){
  return bild(512,512,(g)=>{ g.fillStyle='#fffdf2'; g.fillRect(0,0,512,512); g.strokeStyle='#8a6a1a'; g.lineWidth=7; g.beginPath(); g.arc(256,256,236,0,7); g.stroke();
    for(let i=0;i<60;i++){ const a=i*Math.PI/30, gross=i%5===0; g.strokeStyle='#241a10'; g.lineWidth=gross?11:4; g.beginPath(); g.moveTo(256+Math.sin(a)*(gross?196:208),256-Math.cos(a)*(gross?196:208)); g.lineTo(256+Math.sin(a)*224,256-Math.cos(a)*224); g.stroke(); }
    g.fillStyle='#241a10'; g.textAlign='center'; g.textBaseline='middle'; g.font='700 56px Arial, sans-serif'; for(let i=1;i<=12;i++){ const a=i*Math.PI/6; g.fillText(String(i),256+Math.sin(a)*160,258-Math.cos(a)*160); } });
}
/* Ausgang-Bildzeichen: grünes Feld, Mensch geht durch die Tür, Pfeil */
function zeichenBild(){
  return bild(384,192,(g)=>{ g.fillStyle='#1e9a4a'; g.fillRect(0,0,384,192); g.strokeStyle='#ffffff'; g.lineWidth=8; g.strokeRect(8,8,368,176);
    g.lineWidth=12; g.strokeRect(236,40,86,120);
    g.fillStyle='#ffffff'; g.beginPath(); g.arc(160,52,18,0,7); g.fill(); g.lineWidth=17; g.lineCap='round'; g.lineJoin='round';
    [[[148,78],[130,118]],[[148,80],[186,100],[210,92]],[[146,86],[112,92],[104,112]],[[130,118],[166,136],[168,164]],[[130,118],[106,148],[74,154]]].forEach(l=>{ g.beginPath(); l.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])); g.stroke(); });
    g.fillRect(30,36,52,16); g.beginPath(); g.moveTo(74,22); g.lineTo(104,44); g.lineTo(74,66); g.fill(); });
}
/* Streckenbild für die kleinen Bildschirme auf dem Pult */
function schirmBild(nr){
  return bild(256,128,(g)=>{ g.fillStyle='#0c2430'; g.fillRect(0,0,256,128); g.lineWidth=6; g.lineCap='round';
    g.strokeStyle='#58d8f0'; g.beginPath(); g.moveTo(14,86); g.lineTo(242,86); g.moveTo(14+nr*30,86); g.lineTo(60+nr*30,40); g.lineTo(200,40); g.stroke();
    [[40,86,'#48f080'],[130,86,'#ffd23a'],[170,40,'#ff6a4a'],[222,86,'#48f080']].forEach(([x,y,f])=>{ g.fillStyle=f; g.beginPath(); g.arc(x,y,10,0,7); g.fill(); });
    g.fillStyle='#e8f4ff'; g.fillRect(84+nr*22,76,34,14); });
}

/* ---------- Draußen: Boden, Gleise, Bahnsteig, Signal, Abendhimmel ---------- */
function baueDraussen(k,hinten){
  const hg=new THREE.Mesh(new THREE.PlaneGeometry(90,4.7),basis(0xffffff,{map:abendBild()})); hg.position.set(0,2.28,-26.4); hinten.add(hg);
  const d=gruppe(hinten,0,0,0);
  const wiese=BF.kornBild('#566e4c',['rgba(190,170,110,.3)','rgba(30,50,40,.4)','rgba(120,80,70,.25)'],true); wiese.wrapS=wiese.wrapT=THREE.RepeatWrapping; wiese.repeat.set(12,2);
  const bd=new THREE.Mesh(new THREE.PlaneGeometry(90,12.7),new THREE.MeshLambertMaterial({map:wiese})); bd.rotation.x=-Math.PI/2; bd.position.set(0,-.03,-20.1); d.add(bd);
  /* Gleise laufen vom Führerstand weg */
  [[-4.6,13.9],[-11.4,13.9],[AX,17.2]].forEach(([x,ab])=>{ const g=gruppe(d,x,0,0); g.rotation.y=Math.PI/2; BF.gleis(g,ab,26.3,0,0); });
  /* kleiner Bahnsteig vor der Tür mit Geländer */
  box(d,4.6,.08,3.4,0xb08a5a,AX,-.03,HINTEN-1.9); for(let i=0;i<8;i++) box(d,.04,.02,3.4,0x7a5a34,AX-2.0+i*.57,.015,HINTEN-1.9);
  box(d,4.6,.04,.22,GELB,AX,.02,HINTEN-3.5);
  [-2.35,2.35].forEach(a=>{ [-.7,-2.0,-3.3].forEach(z=>{ walze(d,.07,1.2,METALL,AX+a,.6,HINTEN+z); ball(d,.1,MESSING,AX+a,1.22,HINTEN+z); }); box(d,.09,.09,2.7,METALL,AX+a,1.14,HINTEN-2.0); box(d,.07,.07,2.7,METALL2,AX+a,.65,HINTEN-2.0); });
  /* Büsche und Laternen entlang der Strecke */
  [[-15,-17.5],[-14,-22],[-8,-19],[-7.8,-23.5],[-1.6,-22.5],[3.4,-20],[3.0,-24],[11,-17.4],[12.8,-22],[17,-19],[-20,-20],[21,-24]].forEach(([x,z],i)=>BF.busch(d,x,z,.5+(i%3)*.16,[0x46703a,0x5a8040,0x3a6044][i%3]));
  [[-8.6,-16.4],[10.4,-20.5],[-15.8,-19.8],[3.8,-17.6]].forEach(([x,z])=>{ walze(d,.07,2.5,EISEN,x,1.25,z); box(d,.4,.34,.4,basis(0xffe498),x,2.6,z); kegel(d,.36,.22,EISEN,x,2.9,z); schein(d,'rgba(255,214,120,.5)',x,2.6,z+.3,1.5); });
  verschmelze(d); ohneSchatten(d);
  /* Wolken, die langsam ziehen */
  const WM=basis(0xe8a8b4), WM2=basis(0xb88cc0);
  [[-24,3.55,0],[-9,3.2,1],[5,3.75,0],[19,3.3,1]].forEach(([x,y,f],i)=>{ const w=lebt(gruppe(hinten,x,y,-25.6)); [[0,0,.9],[-.8,-.08,.6],[.85,-.05,.65],[.2,.14,.55]].forEach(([a,b,r])=>hell(ball(w,r,f?WM2:WM,a,b,0,1.2,.36,.2))); verschmelze(w);
    k.anim.push(t=>{ w.position.x=((x+30+t*(.28+i*.05))%60)-30; }); });
  /* Vögel am Abendhimmel und eine Taube neben dem Gleis */
  [0,1,2].forEach(i=>{ const v=BF.vogel(hinten,-14,3.2,-21,0,0x2c2440,0x6a4a6a); v.g.scale.setScalar(1.15);
    k.anim.push(t=>{ const x=((t*(1.5+i*.12)+i*2.3)%34)-19; v.g.position.set(x,3.0+i*.28+Math.sin(t*2+i*2)*.2,-20.5-i*1.1); v.fluegel.forEach((f,j)=>f.rotation.x=(j?1:-1)*Math.sin(t*11+i)*.9); }); });
  const tb=BF.taube(k,hinten,-1.7,0,-15.2,0,{ gr:1.3, phase:1 }); laeufer(k,tb.g,[[-2.6,-15.0],[-.4,-15.4],[-.8,-16.8],[-2.4,-16.4]],.5,0,9);
  /* Signal: erst Rot, beim Öffnen Grün */
  const s=gruppe(hinten,SX,0,SZ0);
  box(s,.9,.2,.9,0x8a8478,0,.1,0); walze(s,.13,2.4,METALL,0,1.2,0); for(let i=0;i<4;i++) walze(s,.15,.25,i%2?WEISS:ROT,0,.45+i*.25,0);
  box(s,1.15,2.15,.4,SCHWARZ,0,3.2,0); box(s,1.35,.14,.7,EISEN,0,4.34,.1); box(s,1.28,.08,.45,METALL2,0,2.1,0);
  [3.72,2.7].forEach(y=>{ ring(s,.43,.07,METALL,0,y,.23); flach(walze(s,.42,.06,0x20242c,0,y,.2)); });
  verschmelze(s);
  const rotM=basis(0xff2e20), gruenM=basis(0x17402a);
  const lr=lebt(gruppe(s,0,3.72,.25)); hell(ball(lr,.38,rotM,0,0,0,1,1,.35));
  const lg=lebt(gruppe(s,0,2.7,.25)); hell(ball(lg,.38,gruenM,0,0,0,1,1,.35));
  const sr=schein(s,'rgba(255,60,40,.8)',0,3.72,.6,2.4), sg=schein(s,'rgba(60,255,130,.85)',0,2.7,.6,2.8); sg.visible=false;
  return (auf)=>{ const g=auf>.18; rotM.color.set(g?0x4a1a18:0xff2e20); gruenM.color.set(g?0x30ff78:0x17402a); sr.visible=!g; sg.visible=g; };
}

/* ---------- Rückwand: Frontscheibe mit Rahmen und Scheibenwischern ---------- */
function baueFront(k,hinten,tex){
  const m=gruppe(hinten,0,0,0), breite=FR-FL, mx=(FL+FR)/2, links=AX-TB/2, rechts=AX+TB/2;
  /* Wandstücke rund um Scheibe und Tür */
  BF.mauer(m,tex,breite,FU,.5,mx,FU/2,HINTEN-.25); BF.mauer(m,tex,breite,H-FO,.5,mx,FO+(H-FO)/2,HINTEN-.25);
  BF.mauer(m,tex,links-FR,H,.5,(FR+links)/2,H/2,HINTEN-.25); BF.mauer(m,tex,TB,H-TH,.5,AX,TH+(H-TH)/2,HINTEN-.25);
  const r=gruppe(m,0,0,0);
  [FL,FR].forEach(x=>box(r,.34,FO-FU+.5,.62,MESSING,x,(FU+FO)/2,HINTEN-.1));
  box(r,breite+.34,.34,.62,MESSING,mx,FO+.08,HINTEN-.1); box(r,breite+.34,.24,.7,MESSING2,mx,FU-.05,HINTEN-.08);
  [-6.9,-2.0].forEach(x=>box(r,.2,FO-FU,.3,PULT2,x,(FU+FO)/2,HINTEN-.1));
  [[FL+.32,FU+.35],[FL+.32,FO-.25],[FR-.32,FU+.35],[FR-.32,FO-.25]].forEach(([x,y])=>{ const e=box(r,.6,.14,.14,PULT2,x,y,HINTEN-.05); e.rotation.z=(x<mx?1:-1)*(y>3?.785:-.785); });
  box(r,B,.2,.18,MESSING2,0,5.86,HINTEN+.08);
  verschmelze(r);
  /* Glanzstreifen auf der Scheibe */
  const glanz=mat(0xdff0ff,{transparent:true,opacity:.1,depthWrite:false});
  [[-10.3,.7],[-9.4,.28],[-5.6,.55],[-.9,.4]].forEach(([x,w])=>{ const q=hell(box(m,w,3.9,.02,glanz,x,3.6,HINTEN-.32)); q.rotation.z=-.5; q.scale.y=3.9; });
  /* Scheibenwischer */
  [-9.35,-4.45].forEach((x,i)=>{ const w=lebt(gruppe(hinten,x,FU+.12,HINTEN-.18)); strich(w,[0,0,0],[0,1.9,0],.045,SCHWARZ); box(w,.1,2.2,.06,GUMMI,.14,1.85,-.03); box(w,.24,.08,.06,METALL2,.07,1.9,0); ball(w,.14,METALL,0,0,.04); verschmelze(w);
    k.anim.push(t=>{ const u=(t+i*.15)%7, a=u<2.8?Math.sin(u/1.4*Math.PI):0; w.rotation.z=a*.75; }); });
  verschmelze(m);
}

/* ---------- Ausgang: rote Tür am Signal ---------- */
function baueTuer(k,sc,hinten,signal){
  const r=gruppe(hinten,AX,0,HINTEN);
  [-1,1].forEach(v=>{ box(r,.36,TH+.2,.55,GELB,v*(TB/2+.14),(TH+.2)/2,.02); for(let i=0;i<7;i++){ const s=box(r,.38,.2,.04,SCHWARZ,v*(TB/2+.14),.35+i*.6,.3); s.rotation.z=v*.5; s.scale.x=.36; } });
  box(r,TB+.64,.34,.6,GELB,0,TH+.14,.04);
  box(r,2.3,1.22,.14,METALL,0,5.2,.14);
  verschmelze(r);
  BF.tafel(r,zeichenBild(),2.1,1.04,0,5.2,.23).material.emissive.set(0x305038);
  /* Türblatt: Drehpunkt rechts, schwingt nach außen */
  const bl=lebt(gruppe(hinten,AX+TB/2-.04,.02,HINTEN-.08)), w=TB-.1, m=-w/2;
  box(bl,w,2.62,.16,ROT,m,1.31,0); box(bl,w,.46,.16,ROT,m,TH-.27,0);
  [-1,1].forEach(v=>box(bl,.5,1.22,.16,ROT,m+v*(w/2-.25),3.22,0));
  box(bl,w-.1,.22,.18,CREME,m,.92,0); box(bl,w-.2,.4,.2,METALL2,m,.28,0);
  [-1,1].forEach(v=>{ box(bl,.1,1.36,.22,MESSING,m+v*(w/2-.52),3.22,0); }); box(bl,w-.94,.1,.22,MESSING,m,2.62,0); box(bl,w-.94,.1,.22,MESSING,m,3.84,0);
  hell(box(bl,w-1.0,1.2,.03,mat(0xbfe6ff,{transparent:true,opacity:.22,depthWrite:false}),m,3.23,0));
  for(let i=0;i<6;i++) [-1,1].forEach(v=>ball(bl,.055,MESSING,m+v*(w/2-.17),.6+i*.7,.1));
  strich(bl,[-w+.35,1.55,.22],[-w+.35,2.35,.22],.065,METALL); [1.6,2.3].forEach(y=>strich(bl,[-w+.35,y,.06],[-w+.35,y,.22],.045,METALL2));
  box(bl,1.6,1.3,.07,PULT2,m+.12,1.78,.11);
  const schloss=BF.zahlenschloss(bl,m+.12,1.68,.27); schloss.scale.setScalar(1.45); lebt(schloss); verschmelze(schloss);
  verschmelze(bl);
  const glanz=schein(hinten,'rgba(255,225,110,.4)',AX,2.0,HINTEN+.8,1.2);
  k.kasten(AX,-13.15,TB+.4,.8); /* geschlossene Tür: beim Öffnen läuft die Figur ohne Wegsuche hindurch */
  return ausgang(k,{ name:'Tür am Signal', einfach:'Tür beim Signal', steh:[AX,-11.1], durch:[AX,-15.6],
    treffer:{x:AX,y:2.15,z:-12.95,b:TB+.3,h:4.3,t:.9}, schildOben:[AX-3.2,4.4,-12.0], glanz:[AX,1.8,-12.65], losNach:1.7, warte:.5, blick:{pitch:.36,zoom:.95},
    bewege:(auf)=>{ const a=Math.max(0,Math.min(1,(auf-.28)/.64)); bl.rotation.y=-1.72*a*a*(3-2*a); signal(auf); glanz.visible=auf<.05; } });
}

/* ---------- Pultreihe unter der Frontscheibe (nur Tasten, Schalter, Lämpchen, kleine Bildschirme) ---------- */
function bauePultreihe(sc){
  const g=gruppe(sc,0,0,0), von=-11.9, bis=2.7, n=5, w=(bis-von)/n;
  for(let i=0;i<n;i++){ const x=von+w*(i+.5), p=gruppe(g,x,0,HINTEN+.75);
    box(p,w-.08,1.12,1.15,i%2?PULT:0x4e627a,0,.56,-.05); box(p,w-.04,.12,1.24,PULT2,0,.06,-.03);
    for(let j=0;j<5;j++) box(p,w-1.2,.05,.04,PULT2,0,.34+j*.13,.54);
    const o=gruppe(p,0,1.32,.1); o.rotation.x=.38; box(o,w-.06,.14,1.3,PULT2,0,0,0); box(o,w-.06,.07,.1,MESSING,0,.08,.66);
    if(i%2===0){ box(o,1.35,.06,.76,SCHWARZ,-.55,.09,-.1); const s=new THREE.Mesh(new THREE.PlaneGeometry(1.2,.62),basis(0xffffff,{map:schirmBild(i/2)})); s.rotation.x=-Math.PI/2; s.position.set(-.55,.13,-.1); o.add(s);
      for(let a=0;a<4;a++) for(let b=0;b<3;b++) lampe(o,i+a+b*2,.42+a*.25,.12,-.34+b*.25,.07);
      [-.9,-.45,0].forEach((a,j)=>box(o,.28,.08,.14,[ROT,GELB,GRUEN][j],a,.1,.46)); }
    else { for(let a=0;a<9;a++){ lampe(o,i+a,-1.12+a*.28,.12,-.38,.08); box(o,.08,.16,.08,METALL,-1.12+a*.28,.14,-.02).rotation.x=a%3?-.4:.4; box(o,.2,.06,.14,METALL2,-1.12+a*.28,.09,-.02); }
      for(let a=0;a<6;a++) walze(o,.14,.12,[ROT,CREME,GRUEN,GELB,BLAU,CREME][a],-.95+a*.38,.12,.36); }
  }
  verschmelze(g);
}

/* ---------- Wandschmuck ---------- */
function wandlampe(par,x,y,z,dreh){
  const g=gedreht(par,x,y,z,dreh);
  box(g,.5,.5,.08,MESSING2,0,0,.05); strich(g,[0,0,.08],[0,.12,.34],.05,MESSING2); ball(g,.22,basis(0xffe2a0),0,.04,.4); flach(ring(g,.24,.035,MESSING,0,.04,.4)); ring(g,.24,.03,MESSING,0,.04,.4); kegel(g,.34,.24,MESSING,0,.34,.4);
  schein(g,'rgba(255,205,130,.45)',0,0,.62,1.6);
  verschmelze(g);
}
function lampenfeld(par,x,y,z,dreh,breite,nx,ny){
  const g=gedreht(par,x,y,z,dreh), h=ny*.36+.2;
  box(g,breite+.24,h+.2,.08,MESSING2,0,0,.05); box(g,breite,h,.1,0x1c2634,0,0,.08);
  for(let i=0;i<nx;i++) for(let j=0;j<ny;j++) lampe(g,i*2+j*3+Math.round(x),-breite/2+(i+.5)*breite/nx,-h/2+.28+j*.36,.16,.09);
  verschmelze(g);
}
function gitter(par,x,y,z,dreh,w,h){
  const g=gedreht(par,x,y,z,dreh); box(g,w,h,.08,PULT2,0,0,.04); for(let i=0;i<Math.round(h/.17);i++) box(g,w-.2,.07,.06,METALL,0,-h/2+.14+i*.17,.1);
  [-1,1].forEach(a=>[-1,1].forEach(b=>ball(g,.05,MESSING,a*(w/2-.08),b*(h/2-.08),.09))); verschmelze(g);
}
function warnweste(par,x,y,z,dreh){
  const g=gedreht(par,x,y,z,dreh);
  box(g,1.5,.14,.12,HOLZ2,0,.92,.08); [-.45,.45].forEach(a=>{ ball(g,.08,MESSING,a,.92,.2); });
  [-1,1].forEach(v=>{ box(g,.42,1.25,.14,ORANGE,-.45+v*.24,0,.18); box(g,.18,.45,.14,ORANGE,-.45+v*.32,.74,.18); });
  box(g,.9,.5,.12,ORANGE,-.45,-.36,.18); [-.18,-.46].forEach(y=>box(g,.92,.11,.16,0xe8f0f4,-.45,y,.19));
  /* Schutzhelm daneben */
  ball(g,.36,GELB,.45,.62,.3,1,.75,1); flach(ring(g,.37,.045,0xe0b020,.45,.55,.3)); box(g,.1,.1,.6,0xe0b020,.45,.9,.3);
  verschmelze(g);
}
function leitungen(par,x,z,dreh,l){
  const g=gedreht(par,x,0,z,dreh);
  [[5.45,.13,0xb86a34],[5.1,.09,METALL],[4.82,.06,0x3a8a78]].forEach(([y,r,f])=>{ quer(walze(g,r,l,f,0,y,.24)); for(let a=-l/2+1;a<l/2;a+=3.4) box(g,.2,r*2+.14,.3,EISEN,a,y,.16); });
  verschmelze(g);
}

/* ---------- Deko am Boden (nichts davon ist ein Gegenstand) ---------- */
function schrank(par,x,z,dreh,breite,hoch,versatz){
  const g=gedreht(par,x,0,z,dreh), h=hoch||3.2;
  box(g,breite,h,1.0,SCHRANK,0,h/2,0); box(g,breite+.1,.14,1.1,SCHRANK2,0,h+.05,0); box(g,breite+.1,.18,1.1,SCHWARZ,0,.09,0);
  const n=Math.max(1,Math.round(breite/1.1)), w=breite/n;
  for(let i=0;i<n;i++){ const a=-breite/2+(i+.5)*w; box(g,w-.12,h-.5,.06,SCHRANK2,a,h/2,.52); box(g,w-.24,h-.62,.07,SCHRANK,a,h/2,.53);
    for(let j=0;j<4;j++) box(g,w-.5,.06,.05,SCHWARZ,a,.5+j*.15,.58);
    box(g,w-.4,.5,.05,0x1c2634,a,h-.72,.58); for(let l=0;l<3;l++) lampe(g,versatz+i*3+l,a-(w-.7)/2+l*(w-.7)/2,h-.72,.63,.08);
    const bl=kegel(g,.2,.34,GELB,a,h*.55,.58); bl.scale.z=.04; box(g,.05,.12,.03,SCHWARZ,a,h*.55-.02,.61);
    box(g,.08,.4,.08,METALL,a+w/2-.22,h*.42,.6); }
  verschmelze(g);
}
function batteriekasten(par,x,z,dreh){
  const g=gedreht(par,x,0,z,dreh);
  box(g,2.0,.8,1.1,0x4a505c,0,.4,0); box(g,2.1,.12,1.2,GELB,0,.84,0); for(let i=0;i<6;i++){ const s=box(g,.18,.14,.04,SCHWARZ,-.8+i*.32,.84,.6); s.rotation.z=.6; }
  [-.55,.55].forEach((a,i)=>{ walze(g,.12,.16,i?SCHWARZ:ROT,a,.97,0); walze(g,.06,.1,MESSING,a,1.08,0); }); ring(g,.55,.06,SCHWARZ,0,.95,0,Math.PI).scale.y=.5;
  [-.7,0,.7].forEach(a=>box(g,.4,.34,.05,PULT2,a,.4,.57));
}
function werkzeugkiste(par,x,z,dreh){
  const g=gedreht(par,x,0,z,dreh);
  box(g,1.4,.62,.78,ROT,0,.31,0); box(g,1.46,.16,.84,ROT2,0,.68,0); strich(g,[-.4,.76,0],[-.4,.98,0],.05,METALL); strich(g,[.4,.76,0],[.4,.98,0],.05,METALL); quer(walze(g,.07,.86,SCHWARZ,0,.98,0)); [-.4,.4].forEach(a=>box(g,.16,.22,.05,METALL,a,.55,.43));
}
function kabeltrommel(par,x,z,dreh){
  const g=gedreht(par,x,0,z,dreh);
  [-.45,.45].forEach(a=>{ quer(walze(g,.72,.14,HOLZ,a,.72,0)); const r=ring(g,.6,.04,HOLZ3,a+(a>0?.09:-.09),.72,0); r.rotation.y=Math.PI/2; quer(walze(g,.14,.18,EISEN,a+(a>0?.06:-.06),.72,0)); });
  quer(walze(g,.42,.8,SCHWARZ,0,.72,0)); [-.24,0,.24].forEach(a=>{ const r=ring(g,.44,.06,0x34343c,a,.72,0); r.rotation.y=Math.PI/2; }); [-.55,.55].forEach(c=>box(g,1.1,.14,.24,HOLZ3,0,.07,c));
}
function putzzeug(par,x,z){
  const g=gruppe(par,x,0,z);
  rohr(g,.44,.34,.62,BLAU,0,.31,0,16); flach(ring(g,.44,.045,METALL,0,.62,0)); walze(g,.4,.03,0x9ad8f4,0,.56,0); ring(g,.43,.025,METALL2,0,.62,0,Math.PI);
  strich(g,[.1,.4,0],[.5,2.1,-.15],.05,HELLHOLZ); ball(g,.09,ROT,.51,2.14,-.16); for(let i=0;i<9;i++) ball(g,.11,WEISS,.04+Math.cos(i*.7)*.16,.66,Math.sin(i*.7)*.16,1,.7,1);
}
function leitkegel(par,x,z){
  const g=gruppe(par,x,0,z);
  [[-.4,0],[.45,.2]].forEach(([a,c])=>{ box(g,.7,.12,.7,SCHWARZ,a,.06,c); rohr(g,.09,.28,.9,ORANGE,a,.55,c,14); rohr(g,.165,.205,.18,WEISS,a,.6,c,14); ball(g,.1,ORANGE,a,1.0,c); });
}
function rucksack(par,x,z,dreh){
  const g=gedreht(par,x,0,z,dreh);
  box(g,1.3,.4,1.0,HOLZ,0,.2,0); box(g,1.36,.1,1.06,HOLZ3,0,.42,0);
  ball(g,.48,GRUEN,0,.98,0,1,1.12,.68); box(g,.66,.4,.24,0x2a7438,0,.76,.28); box(g,.7,.12,.1,GELB,0,1.0,.38); ring(g,.18,.045,SCHWARZ,0,1.52,0,Math.PI); [-.24,.24].forEach(a=>ball(g,.05,MESSING,a,.88,.43));
}
/* Haltestange mit Lampe (hoch, wird durchsichtig) */
function saeule(k,x,z,nr){
  const g=gruppe(k.scene,x,0,z);
  walze(g,.16,5.0,MESSING,0,2.5,0); walze(g,.46,.14,METALL2,0,.07,0); walze(g,.24,.2,MESSING2,0,.24,0); [1.5,3.4].forEach(y=>walze(g,.22,.16,MESSING2,0,y,0));
  box(g,.55,.55,.55,PULT2,0,5.1,0); ball(g,.17,basis(0xffe2a0),0,5.52,0); schein(g,'rgba(255,210,130,.4)',0,5.55,0,1.3);
  verschmelze(g); k.kreis(x,z,.46); k.verdecker(g,x,z,.45);
}

/* ---------- Raum ---------- */
function baue(k){
  const sc=k.scene;
  LM=LAMPEN.map(f=>basis(f[0]));
  const wand=blechBild(), mitte=(FL+AX+TB/2)/2;
  const h=BF.huelle(k,{ B,T,H, dunkel:0x1c1c34, himmelLicht:0xd8dcff, grund:0x66505c, staerke:.76, sonne:0xffb486, sonneStaerke:.38,
    wandBild:wand, bodenBild:riffelBild(), bodenWdh:[B/5,T/5], leiste:MESSING2, sockel:1.3, sockelFarbe:0x37485e, oeffnung:{x:mitte,b:AX+TB/2-FL,h:H} });
  sc.background=new THREE.Color(0x45447c);
  const hinten=h.hinten, links=h.links, rechts=h.rechts;
  const signal=baueDraussen(k,hinten);
  baueFront(k,hinten,wand);
  const tuer=baueTuer(k,sc,hinten,signal);

  /* ---------- Rückwand ---------- */
  const dh=gruppe(hinten,0,0,0);
  lampenfeld(dh,(FR+AX-TB/2)/2,3.5,HINTEN,0,1.5,4,6); gitter(dh,(FR+AX-TB/2)/2,1.05,HINTEN+.1,0,1.7,1.2);
  [-10,-6.9,-2.0,1.2].forEach((x,i)=>lampenfeld(dh,x,6.02,HINTEN+.12,0,1.7,6,1));
  wandlampe(dh,-17.35,4.3,HINTEN,0); wandlampe(dh,-12.5,4.5,HINTEN,0); wandlampe(dh,10.25,4.3,HINTEN,0); wandlampe(dh,16.6,4.5,HINTEN,0);
  gitter(dh,-17.2,2.4,HINTEN,0,1.1,1.5); lampenfeld(dh,16.7,2.6,HINTEN,0,1.5,4,4); gitter(dh,10.2,2.4,HINTEN,0,1.1,1.6);

  /* ---------- Seitenwände ---------- */
  const seite=(wd,v)=>{ const g=gruppe(wd,0,0,0), X=v*(B/2), D=-v*Math.PI/2;
    [[-6.6,.1],[4.4,.55]].forEach(([z,vs])=>BF.zugfenster(k,g,X-v*.02,3.25,z,D,{ w:5.0, h:2.0, tempo:0, abend:true, versatz:vs+(v>0?.2:0), rahmen:MESSING }));
    leitungen(g,X,0,D,T-.4);
    wandlampe(g,X,4.15,-11.4,D); wandlampe(g,X,3.7,-.9,D); wandlampe(g,X,3.7,v<0?10.7:10.8,D);
    if(v<0){ lampenfeld(g,X,3.4,-2.2,D,1.4,4,4); warnweste(g,X,2.7,9.0,D); gitter(g,X,2.8,12.0,D,1.6,1.3); }
    else { warnweste(g,X,3.45,-2.7,D); lampenfeld(g,X,2.9,9.0,D,2.2,6,4); gitter(g,X,2.8,12.2,D,1.4,1.3); }
    verschmelze(g); ohneSchatten(g); };
  seite(links,-1); seite(rechts,1);
  verschmelze(dh); ohneSchatten(dh);

  /* ---------- Möbel am Boden ---------- */
  bauePultreihe(sc); k.kasten((-11.9+2.7)/2,-12.7,14.8,1.7);
  const v=gruppe(sc,0,0,0), LD=Math.PI/2, RD=-Math.PI/2;
  /* links */
  schrank(v,-17.35,-11.4,LD,3.0,3.5,0); k.kasten(-17.35,-11.4,1.2,3.1);
  schrank(v,-17.35,-1.9,LD,2.4,2.2,2); k.kasten(-17.35,-1.9,1.2,2.5);
  batteriekasten(v,-17.25,1.2,LD); k.kasten(-17.25,1.2,1.3,2.2);
  schrank(v,-17.35,8.9,LD,2.2,1.9,4); k.kasten(-17.35,8.9,1.2,2.3);
  kabeltrommel(v,-17.1,11.9,LD+.2); k.kreis(-17.1,11.9,.85);
  /* rechts */
  schrank(v,17.35,-11.0,RD,3.4,3.5,1); k.kasten(17.35,-11.0,1.2,3.5);
  schrank(v,17.35,-6.4,RD,2.4,2.1,3); k.kasten(17.35,-6.4,1.2,2.5);
  schrank(v,17.35,-.9,RD,3.0,2.6,5); k.kasten(17.35,-.9,1.2,3.1);
  putzzeug(v,17.0,4.2); k.kreis(17.0,4.2,.55);
  batteriekasten(v,17.25,7.6,RD); k.kasten(17.25,7.6,1.3,2.2);
  schrank(v,17.35,11.3,RD,2.2,1.9,2); k.kasten(17.35,11.3,1.2,2.3);
  /* hinten rechts neben der Wetterkarte */
  werkzeugkiste(v,10.3,-12.8,0); k.kasten(10.3,-12.8,1.5,.9);
  /* vorn (niedrig) */
  batteriekasten(v,-12.8,12.4,0); k.kasten(-12.8,12.4,2.2,1.2);
  leitkegel(v,-8.4,12.2); k.kasten(-8.38,12.3,1.65,1.0);
  schrank(v,-3.4,12.55,Math.PI,3.3,1.2,1); k.kasten(-3.4,12.55,3.4,1.1);
  kabeltrommel(v,1.6,12.2,.15); k.kreis(1.6,12.2,.85);
  schrank(v,11.2,12.55,Math.PI,3.3,1.2,4); k.kasten(11.2,12.55,3.4,1.1);
  /* in der Mitte: kleine Dinge */
  werkzeugkiste(v,.3,-7.6,.35); k.kreis(.3,-7.6,.8);
  leitkegel(v,12.6,-7.4); k.kasten(12.62,-7.3,1.65,1.0);
  batteriekasten(v,-.8,7.8,.1); k.kreis(-.8,7.8,1.15);
  putzzeug(v,6.4,7.6); k.kreis(6.4,7.6,.55);
  kabeltrommel(v,13.4,7.0,-.5); k.kreis(13.4,7.0,.85);
  verschmelze(v);
  saeule(k,-8.4,2.6,0); saeule(k,14.4,1.4,2);

  /* flache Bodenzeichen: Gummimatten, gelbe Linien, Lüftungsroste (alles begehbar) */
  const f=gruppe(sc,0,0,0);
  const matte=(x,z,w,t)=>{ hell(box(f,w,.016,t,0x3c4250,x,.008,z)); for(let i=0;i<Math.floor(t/.42);i++) hell(box(f,w-.3,.008,.12,0x4a5264,x,.019,z-t/2+.3+i*.42)); };
  matte(.5,2.0,5.6,6.2); matte(AX,-8.4,3.2,4.4);
  const linie=(x,z,w,t)=>hell(box(f,w,.012,t,GELB,x,.022,z));
  [-2.55,3.55].forEach(x=>linie(x,2.0,.18,6.6)); [-1.2,5.2].forEach(z=>linie(.5,z,6.3,.18));
  linie(-4.6,-10.6,13.6,.2);
  for(let i=0;i<7;i++){ const s=linie(AX-1.5+i*.5,-11.9,.22,.9); s.rotation.y=.6; }
  [-1,1].forEach(s=>linie(AX+s*1.85,-8.4,.16,4.6));
  const rost=(x,z,w,t)=>{ hell(box(f,w+.24,.014,t+.24,MESSING2,x,.01,z)); hell(box(f,w,.016,t,0x1c222c,x,.014,z)); for(let i=0;i<Math.round(w/.3);i++) hell(box(f,.1,.016,t-.16,METALL,x-w/2+.18+i*.3,.022,z)); };
  rost(-.6,-4.4,2.4,1.6); rost(-9.2,-9.2,1.8,1.1); rost(11.2,7.8,1.5,1.5); rost(-11.8,9.0,2.2,1.2);
  /* Kabelkanal quer durch den Raum */
  hell(box(f,10.6,.05,.36,0x2a2e38,-9.0,.025,5.9)); for(let i=0;i<9;i++) hell(box(f,.14,.056,.38,GELB,-13.8+i*1.2,.028,5.9));
  verschmelze(f); ohneSchatten(f);

  /* ---------- Licht und Blinken ---------- */
  flacker(k,-9.2,3.4,-10.8,0xffc890,.34,13); flacker(k,-.6,3.4,-10.8,0x9cc8ff,.28,12); flacker(k,10.4,4.0,-10.2,0xffc890,.32,13);
  flacker(k,-13.6,4.0,2.0,0xffb878,.3,14); flacker(k,13.6,4.0,2.4,0xffb878,.3,14); flacker(k,0,5.0,3.0,0xffe0c0,.2,14);
  const AN=new THREE.Color(), tempo=[1.3,.9,1.7,.7,1.1,2.1];
  k.anim.push(t=>{ LM.forEach((m,i)=>{ m.color.set(LAMPEN[i][Math.sin(t*tempo[i]*2.2+i*1.7)>-.35?0:1]); }); });

  /* ---------- Zugführerin läuft umher, eine Maus huscht ---------- */
  const zf=gruppe(sc,-5,0,4.4), p=BF.mensch(k,zf,0,0,Math.PI/2,{ haut:2, hemd:0x2a3a6a, hose:0x1c2440, muetze:0x1c2a58, haar:0x8a4a1e, winkt:false });
  k.anim.push(t=>{ p.armL.rotation.x=Math.sin(t*5)*.5; p.armR.rotation.x=-Math.sin(t*5)*.5; });
  laeufer(k,zf,[[-5.6,4.0],[1.0,4.4],[5.4,3.0],[5.6,5.6],[1.8,6.4],[-5.2,4.9]],1.15,0,8);
  maeuschen(k,[[8.4,8.8],[11.4,9.6],[15.0,9.4],[11.8,10.4],[8.8,10.2]],1.4,2);

  return { tuer, start:[1.0,.8] };
}

/* Verstecke für die Edelsteine */
const verstecke=[[-15.4,-8.4],[-9.6,-10.6],[-2.0,-9.6],[3.6,-10.2],[10.2,-9.4],[15.4,-8.6],[-14.6,-3.4],[-7.4,-4.4],[4.8,-2.8],[8.4,-2.6],
  [15.2,-3.4],[-15.4,4.0],[-6.0,1.6],[7.0,.6],[15.2,5.8],[-14.8,10.2],[-4.4,9.8],[3.8,9.4],[8.8,6.4],[14.6,9.6]];

/* Gegenstände: Reihenfolge = ort 1 bis 10. steh = Platz der Figur davor, treffer = Tippfläche [Breite, Höhe, Tiefe] */
const gegenstaende=[
  { x:-14.8, z:HINTEN, wand:'hinten', steh:[-14.6,-11.2], kasten:[3.7,1.2], treffer:[3.8,3.8,.9], trefferY:1.4, baue(g,k){ /* 1 Geschwindigkeitsanzeige */
      box(g,3.7,3.7,.14,PULT2,0,3.25,.09); [-1.62,1.62].forEach(a=>[1.63,4.87].forEach(y=>ball(g,.12,MESSING,a,y,.18)));
      flach(walze(g,1.68,.16,METALL,0,3.25,.2)); ring(g,1.66,.14,MESSING,0,3.25,.3);
      const blatt=new THREE.Mesh(new THREE.CircleGeometry(1.56,48),basis(0xffffff,{map:tachoBild()})); blatt.position.set(0,3.25,.3); g.add(blatt);
      const z=lebt(gruppe(g,0,3.25,.38)); hell(box(z,.13,1.2,.05,basis(0xff4a30),0,.45,0)); hell(box(z,.2,.34,.05,basis(0xff4a30),0,-.2,0)); verschmelze(z);
      flach(walze(g,.2,.14,MESSING,0,3.25,.44)); ball(g,.09,METALL,0,3.25,.53);
      k.anim.push(t=>{ z.rotation.z=2.12-Math.sin(t*.8)*.18-Math.sin(t*2.9)*.04; });
      schein(g,'rgba(150,230,255,.25)',0,3.25,.7,4.2); } },
  { x:-11.6, z:-5.4, steh:[-11.0,-3.4], kasten:[3.4,1.9], treffer:[3.3,3.1,1.7], baue(g,k){ /* 2 Fahrtenschreiber */
      box(g,3.0,1.4,1.4,0x8a949c,0,.75,0); box(g,3.1,.16,1.5,EISEN,0,.08,0); for(let i=0;i<4;i++) box(g,2.2,.07,.04,EISEN,0,.42+i*.16,.71);
      box(g,3.1,.14,1.5,MESSING2,0,1.5,0);
      box(g,2.9,1.55,.5,0x6e7a86,0,2.33,-.35);
      const tex=streifenBild(), papier=new THREE.Mesh(new THREE.PlaneGeometry(2.1,1.12),basis(0xffffff,{map:tex})); papier.position.set(0,2.32,-.08); g.add(papier);
      [-1.17,1.17].forEach(a=>{ walze(g,.22,1.3,CREME,a,2.32,-.02); [1.64,3.0].forEach(y=>walze(g,.28,.1,EISEN,a,y,-.02)); ball(g,.09,MESSING,a,3.12,-.02); });
      box(g,2.2,.07,.08,MESSING,0,2.92,-.05); box(g,2.2,.07,.08,MESSING,0,1.73,-.05);
      /* Schreibarm mit roter Spitze */
      const arm=lebt(gruppe(g,.35,2.32,.04)); strich(arm,[0,.0,0],[.75,.0,.08],.035,METALL); ball(arm,.09,ROT,0,0,.0); verschmelze(arm);
      k.anim.push(t=>{ tex.offset.x=(t*.09)%1; arm.position.y=2.55+Math.sin(t*5.2)*.12+Math.sin(t*1.9)*.1; });
      [[-.9,ROT],[-.4,GELB],[.1,GRUEN]].forEach(([a,f])=>{ const q=walze(g,.15,.12,f,a,1.63,.35); q.scale.y=.14; });
      box(g,.8,.16,.36,SCHWARZ,.85,1.62,.38); [0,1,2,3].forEach(i=>box(g,.12,.03,.22,WEISS,.58+i*.18,1.72,.38)); } },
  { x:-15.2, z:-1.4, dreh:.4, steh:[-13.3,-.6], r:1.15, treffer:[2.6,3.7,1.7], baue(g,k){ /* 3 Funkgerät */
      walze(g,.75,.16,EISEN,0,.08,0); walze(g,.18,1.2,METALL2,0,.7,0); box(g,2.1,.14,1.1,MESSING2,0,1.34,0);
      box(g,2.0,1.2,.85,0x3e5c48,0,2.01,0); box(g,2.08,.12,.93,0x2c4434,0,2.66,0);
      /* Lautsprecher */
      flach(walze(g,.44,.06,SCHWARZ,-.46,2.0,.44)); [.44,.3,.16].forEach(r=>ring(g,r,.028,METALL,-.46,2.0,.49)); ball(g,.07,METALL,-.46,2.0,.49);
      /* Anzeige mit Wellen und Drehknöpfe */
      box(g,.86,.4,.05,MESSING,.45,2.27,.44); hell(box(g,.76,.3,.05,basis(0x8cf0a0),.45,2.27,.46));
      const balken=[0,1,2,3,4].map(i=>{ const q=lebt(gruppe(g,.2+i*.125,2.14,.5)); hell(box(q,.07,.2,.02,basis(0x14502c),0,.1,0)); return q; });
      [.22,.68].forEach(a=>{ flach(walze(g,.14,.16,SCHWARZ,a,1.72,.46)); box(g,.04,.12,.03,WEISS,a,1.78,.56); });
      /* Antenne mit Kugel */
      strich(g,[.75,2.7,-.15],[1.0,3.75,-.15],.045,METALL); ball(g,.12,ROT,1.01,3.8,-.15);
      const wellen=[0,1,2].map(()=>{ const m=mat(0x9ae8ff,{transparent:true,opacity:.8,depthWrite:false}).clone(); return hell(ring(g,.25,.03,m,1.01,3.8,-.15)); });
      /* Sprechteil am Spiralkabel */
      box(g,.38,.66,.26,SCHWARZ,-1.2,2.05,.12); for(let i=0;i<4;i++) box(g,.26,.04,.03,METALL,-1.2,2.14+i*.08,.27); box(g,.1,.2,.1,ROT,-1.43,2.1,.12);
      for(let i=0;i<8;i++){ const u=i/7; ring(g,.07,.022,SCHWARZ,-1.2+u*.55,1.65-Math.sin(u*Math.PI)*.6,.14+u*.25).rotation.y=1.2; }
      const l=lebt(gruppe(g,-.75,2.78,.1)), lm=basis(0x48f080); hell(ball(l,.11,lm,0,0,0));
      k.anim.push(t=>{ lm.color.set(Math.sin(t*4)>0?0x48ff80:0x1c5a30); balken.forEach((q,i)=>q.scale.y=.35+Math.abs(Math.sin(t*6+i*1.4))*.8);
        wellen.forEach((w,i)=>{ const u=(t*.6+i/3)%1; w.scale.setScalar(.6+u*1.7); w.material.opacity=.75*(1-u); }); }); } },
  { x:11.6, z:-4.8, steh:[11.0,-2.7], kasten:[3.6,1.9], treffer:[3.4,3.9,1.7], baue(g,k){ /* 4 Signalhebel */
      box(g,3.4,.18,1.7,EISEN,0,.09,0); box(g,3.1,.8,1.35,0x70747c,0,.58,0); box(g,3.2,.12,1.45,METALL,0,1.03,0);
      box(g,2.7,.22,.05,WEISS,0,.6,.7); for(let i=0;i<8;i++){ const s=box(g,.16,.24,.03,ROT,-1.15+i*.33,.6,.73); s.rotation.z=.5; }
      [[-.95,ROT,.3],[0,GELB,-.22],[.95,GRUEN,.18]].forEach(([x,f,n],i)=>{
        box(g,.22,.05,1.0,SCHWARZ,x,1.11,0);
        [-1,1].forEach(v=>{ const q=flach(ring(g,.34,.06,METALL2,x+v*.2,1.08,0,Math.PI)); q.rotation.set(0,Math.PI/2,0); });
        const h=gruppe(g,x,1.05,0); h.rotation.x=n;
        walze(h,.1,2.0,METALL,0,1.0,0); box(h,.07,.7,.1,EISEN,0,1.45,.14); walze(h,.17,.55,f,0,2.05,0); ball(h,.27,f,0,2.42,0); walze(h,.2,.08,MESSING,0,1.74,0);
        ball(g,.1,f,x,.9,.72); });
      [-1.5,1.5].forEach(a=>[-.6,.6].forEach(c=>ball(g,.09,MESSING,a,1.11,c))); } },
  { x:-4.4, z:-1.9, dreh:.08, steh:[-4.2,.5], kasten:[3.2,2.0], treffer:[3.0,2.7,1.8], baue(g,k){ /* 5 Fahrplan-Pult */
      [-1.0,1.0].forEach(a=>{ box(g,.24,1.45,.24,HOLZ2,a,.72,0); box(g,.5,.18,1.4,HOLZ3,a,.09,0); }); box(g,2.0,.14,.14,HOLZ3,0,.55,0); box(g,1.8,.4,.1,HOLZ,0,1.2,0);
      const o=gruppe(g,0,1.72,.05); o.rotation.x=.62;
      box(o,2.9,.16,1.85,HOLZ,0,0,0); box(o,2.98,.16,.16,HOLZ3,0,.1,.9); box(o,2.98,.2,.1,HOLZ3,0,.02,-.94);
      const blatt=new THREE.Mesh(new THREE.PlaneGeometry(2.45,1.62),new THREE.MeshLambertMaterial({map:planBild()})); blatt.rotation.x=-Math.PI/2; blatt.position.set(0,.095,-.04); blatt.material.emissive.set(0x383428); o.add(blatt);
      [-1.33,1.33].forEach(a=>{ ball(o,.08,ROT,a,.12,-.76); });
      /* grüne Leselampe */
      strich(g,[1.35,1.9,-.65],[1.35,2.55,-.75],.05,MESSING); strich(g,[1.35,2.55,-.75],[.5,2.62,-.55],.045,MESSING);
      const sch=quer(walze(g,.17,.85,0x2a8a5a,.15,2.62,-.52)); sch.castShadow=false; hell(box(g,.74,.06,.18,basis(0xfff0b0),.15,2.47,-.47));
      schein(g,'rgba(255,225,150,.35)',.15,2.2,-.1,1.7); } },
  { x:13.4, z:HINTEN, wand:'hinten', steh:[13.3,-11.2], kasten:[4.4,1.0], treffer:[4.4,3.3,.8], trefferY:1.55, baue(g,k){ /* 6 Wetterkarte */
      box(g,4.3,3.05,.08,HOLZ3,0,3.15,.1); BF.tafel(g,wetterBild(),4.0,2.72,0,3.15,.16);
      [-1,1].forEach(s=>box(g,.2,3.18,.2,HELLHOLZ,s*2.12,3.15,.17)); [1.66,4.64].forEach(y=>box(g,4.44,.2,.2,HELLHOLZ,0,y,.17));
      [-2.12,2.12].forEach(x=>[1.66,4.64].forEach(y=>ball(g,.15,MESSING,x,y,.29)));
      /* kleine Sonne als Schmuck oben */
      ball(g,.24,GELB,0,4.98,.2,1,1,.5); for(let i=0;i<8;i++){ const a=i*Math.PI/4; ball(g,.07,ORANGE,Math.cos(a)*.4,4.98+Math.sin(a)*.4,.2,1,1,.5); }
      /* Magnete */
      [[-1.75,4.35,ROT],[1.72,1.95,BLAU]].forEach(([x,y,f])=>ball(g,.1,f,x,y,.2,1,1,.5)); } },
  { x:2.4, z:-4.4, steh:[2.2,-2.3], r:1.2, treffer:[2.5,4.1,2.2], baue(g,k){ /* 7 Taschenuhr */
      walze(g,.7,.14,HOLZ3,0,.07,0); rohr(g,.16,.24,1.0,HOLZ2,0,.62,0,12); walze(g,1.15,.14,HOLZ,0,1.18,0); flach(ring(g,1.15,.06,MESSING,0,1.18,0));
      ball(g,.85,0x9a2a44,0,1.3,0,1.1,.22,.85); flach(ring(g,.9,.045,GOLD,0,1.3,0)).scale.set(1.05,.82,1);
      const u=gruppe(g,0,2.42,-.05); u.rotation.x=-.28;
      flach(walze(u,1.0,.34,GOLD,0,0,0)); ring(u,.97,.11,0xf6d468,0,0,.17); ring(u,.84,.035,MESSING2,0,0,.2);
      const blatt=new THREE.Mesh(new THREE.CircleGeometry(.84,48),new THREE.MeshLambertMaterial({map:blattBild()})); blatt.position.set(0,0,.185); blatt.material.emissive.set(0x403c30); u.add(blatt);
      /* Aufzugknopf mit Bügel */
      walze(u,.13,.22,MESSING,0,1.12,0); walze(u,.2,.18,GOLD,0,1.28,0); ring(u,.26,.06,GOLD,0,1.46,0);
      const zeiger=(l,b,f,z)=>{ const q=lebt(gruppe(u,0,0,z)); hell(box(q,b,l,.025,basis(f),0,l/2-.08,0)); return q; };
      const st=zeiger(.5,.1,0x241a10,.21), mi=zeiger(.76,.07,0x241a10,.235), se=zeiger(.82,.03,0xd83a2a,.26);
      flach(walze(u,.07,.1,MESSING2,0,0,.26));
      k.anim.push(t=>{ st.rotation.z=1.05-t*.004; mi.rotation.z=-1.05-t*.05; se.rotation.z=-Math.floor(t)*Math.PI/30*2; });
      /* Kette, die über den Tischrand hängt */
      [[-.28,3.8,-.45],[-.6,3.62,-.45],[-.88,3.35,-.4],[-1.05,3.0,-.3],[-1.12,2.62,-.18],[-1.1,2.22,-.05],[-1.08,1.82,.08],[-1.05,1.45,.22],[-1.08,1.3,.45],[-1.18,1.05,.5],[-1.22,.75,.52]].forEach((p,i,P)=>{ const q=ring(g,.12,.035,GOLD,p[0],p[1],p[2]); q.rotation.y=i%2?1.2:.1; if(i) strich(g,P[i-1],p,.04,GOLD); });
      strich(g,[-1.22,.75,.52],[-1.22,.52,.52],.04,GOLD);
      ball(g,.17,GOLD,-1.22,.52,.52,1,1.2,.7);
      schein(g,'rgba(255,220,120,.25)',0,2.45,.5,2.4); } },
  { x:-13.4, z:7.0, steh:[-12.4,5.2], r:1.05, treffer:[2.2,4.2,1.9], baue(g,k){ /* 8 Zugpfeife */
      walze(g,.85,.18,EISEN,0,.09,0); for(let i=0;i<6;i++){ const a=i*1.047; ball(g,.09,MESSING,Math.cos(a)*.68,.2,Math.sin(a)*.68); }
      walze(g,.18,1.3,0xb86a34,0,.8,0); walze(g,.28,.14,MESSING2,0,.5,0); walze(g,.28,.14,MESSING2,0,1.4,0);
      /* Handrad */
      strich(g,[0,.95,0],[0,.95,.48],.07,MESSING2); ring(g,.3,.065,ROT,0,.95,.5); [0,1.05,2.1].forEach(a=>{ const s=box(g,.58,.06,.05,ROT,0,.95,.5); s.rotation.z=a; }); ball(g,.1,MESSING,0,.95,.54);
      /* Pfeifenkörper */
      rohr(g,.55,.32,.32,MESSING,0,1.62,0,22); walze(g,.58,.1,MESSING2,0,1.82,0);
      walze(g,.2,.3,SCHWARZ,0,2.0,0); [0,1,2,3].forEach(i=>{ const a=i*1.571+.785; walze(g,.05,.34,MESSING2,Math.cos(a)*.38,2.0,Math.sin(a)*.38); });
      walze(g,.5,1.25,MESSING,0,2.74,0); [2.18,2.5,3.3].forEach(y=>flach(ring(g,.5,.05,MESSING2,0,y,0)));
      ball(g,.5,MESSING,0,3.36,0,1,.5,1); walze(g,.07,.22,MESSING2,0,3.66,0); ball(g,.13,GOLD,0,3.82,0);
      hell(box(g,.1,.8,.03,0xffec9a,-.24,2.82,.44));
      /* Zugleine mit Holzgriff */
      strich(g,[.1,1.65,.1],[.85,1.7,.15],.05,MESSING2); strich(g,[.85,1.7,.15],[.85,.95,.15],.025,CREME); quer(walze(g,.1,.46,ROT,.85,.9,.15)); [-.25,.25].forEach(a=>ball(g,.11,HOLZ3,.85+a,.9,.15));
      /* Dampfwölkchen */
      const dampf=[]; for(let i=0;i<7;i++){ const m=basis(0xffffff,{transparent:true,opacity:.6,depthWrite:false}); dampf.push(hell(ball(g,.2,m,0,4.0,0))); }
      k.anim.push(t=>{ dampf.forEach((d,i)=>{ const u=(t*.45+i/7)%1, a=i*2.4; d.position.set(Math.cos(a)*u*.55-u*.2,3.75+u*1.5,Math.sin(a)*u*.35); d.scale.setScalar(.06+u*.17); d.material.opacity=.7*(1-u); }); }); } },
  { x:-5.4, z:-7.9, dreh:-.55, steh:[-6.4,-5.9], r:1.25, treffer:[2.5,3.7,2.3], baue(g,k){ /* 9 Lokführersitz (Lehne hinten, Blick nach +z) */
      walze(g,.95,.14,EISEN,0,.07,0); walze(g,.24,.8,METALL,0,.55,0); flach(ring(g,.62,.065,METALL,0,.42,0)); [0,1.571].forEach(a=>{ const s=box(g,1.24,.07,.09,METALL2,0,.42,0); s.rotation.y=a; });
      box(g,1.5,.2,1.35,EISEN,0,1.02,.05);
      box(g,1.68,.32,1.52,SITZ,0,1.26,.08); quer(walze(g,.18,1.68,SITZ2,0,1.24,.84));
      [-.28,.28].forEach(a=>box(g,.06,.03,1.4,ORANGE,a,1.43,.1));
      const l=gruppe(g,0,1.35,-.68); l.rotation.x=-.13;
      box(l,1.5,1.7,.32,SITZ,0,.92,0); [-.7,.7].forEach(a=>{ walze(l,.2,1.6,SITZ2,a,.9,.07); ball(l,.2,SITZ2,a,1.7,.07); });
      [-.28,.28].forEach(a=>box(l,.06,1.5,.04,ORANGE,a,.9,.18)); quer(walze(l,.18,1.4,SITZ2,0,1.76,0));
      [-.22,.22].forEach(a=>walze(l,.06,.32,METALL,a,2.0,0)); box(l,.95,.52,.34,SITZ,0,2.34,0); box(l,.7,.06,.04,ORANGE,0,2.34,.18);
      [-1,1].forEach(v=>{ strich(g,[v*.86,1.15,-.35],[v*.96,1.92,-.35],.09,METALL2); box(g,.32,.2,1.15,SCHWARZ,v*.98,2.0,.08); ball(g,.17,SCHWARZ,v*.98,2.0,.66); }); } },
  { x:9.4, z:2.0, steh:[8.9,4.1], r:1.2, treffer:[2.5,3.5,2.0], baue(g,k){ /* 10 Thermoskanne mit Becher auf eigenem Tischchen */
      [-.85,.85].forEach(a=>[-.65,.65].forEach(c=>box(g,.16,1.05,.16,HOLZ3,a,.52,c))); box(g,2.2,.16,1.75,HOLZ,0,1.13,0); box(g,1.9,.1,1.45,HOLZ2,0,.45,0);
      box(g,1.9,.03,1.45,WEISS,0,1.23,0); [-.6,0,.6].forEach(a=>box(g,.28,.034,1.46,ROT,a,1.232,0));
      const x=-.35, F=0x1f9a8a, F2=0x146a60;
      walze(g,.58,.18,METALL,x,1.34,0); walze(g,.55,1.35,F,x,2.1,0); [1.62,2.58].forEach(y=>walze(g,.57,.14,CREME,x,y,0)); walze(g,.57,.08,F2,x,2.1,0);
      ball(g,.55,F,x,2.77,0,1,.34,1); walze(g,.36,.18,METALL,x,2.98,0);
      /* Becherdeckel */
      rohr(g,.36,.44,.52,ROT,x,3.3,0,20); walze(g,.37,.05,ROT2,x,3.57,0);
      const henkel=ring(g,.5,.11,SCHWARZ,x-.55,2.15,0,Math.PI); henkel.rotation.z=Math.PI/2; henkel.scale.set(1.15,.85,1); [1.58,2.72].forEach(y=>box(g,.26,.16,.2,SCHWARZ,x-.55,y,0));
      hell(box(g,.09,1.1,.03,0x8ae8d8,x-.2,2.1,.52));
      /* Tasse mit Tee */
      const tx=.68, tz=.28; walze(g,.42,.05,CREME,tx,1.27,tz); rohr(g,.29,.23,.48,GELB,tx,1.53,tz,18); walze(g,.26,.02,0xa8501c,tx,1.765,tz); flach(ring(g,.28,.03,0xfff0a0,tx,1.77,tz)); ring(g,.15,.05,GELB,tx+.32,1.54,tz);
      const dampf=[0,1,2,3].map(()=>{ const m=mat(0xffffff,{transparent:true,opacity:.6,depthWrite:false}).clone(); return hell(ball(g,.08,m,tx,2.0,tz)); });
      k.anim.push(t=>{ dampf.forEach((d,i)=>{ const u=(t*.4+i/4)%1; d.position.set(tx+Math.sin(u*7+i)*.1,1.85+u*.9,tz); d.scale.setScalar(.05+u*.12); d.material.opacity=.65*(1-u); }); }); } }
];

return { titel:'Der Lokführerstand', breite:36, tiefe:27, oben:['40,38,86','46,50,92','86,92,128'], baue, gegenstaende, verstecke };
})();

/* Schlussbild Bahnhof: Ankunft im Ferienort am Meer im Abendrot. Das Signal steht auf Grün, der Zug fährt über eine
   Bogenbrücke, die Spielfigur schaut aus dem offenen Führerstand der Lok. Am Bahnsteig winken Leute, Lichterketten
   gehen an, Möwen fliegen, Segelboote schaukeln, der Leuchtturm leuchtet, Konfetti und erste Sterne. Ohne Schrift. */
FINALE3D.bahnhof = function(k,kamera,figur){
  const sc=k.scene;
  if(!k.anim) k.anim=[];
  const DUNST=0xf4ac8c;
  sc.background=new THREE.Color(DUNST);
  sc.fog=new THREE.Fog(DUNST,45,150);
  sc.add(new THREE.HemisphereLight(0xffe6da,0x4a5a72,.76));
  const licht=new THREE.DirectionalLight(0xffc088,.52); licht.position.set(-10,22,14); licht.castShadow=true; licht.shadow.mapSize.set(2048,2048);
  const sk=licht.shadow.camera; sk.left=-24; sk.right=24; sk.top=18; sk.bottom=-18; sk.near=1; sk.far=60; licht.shadow.bias=-.001; sc.add(licht);
  const weich=x=>{ const a=Math.min(1,Math.max(0,x)); return a*a*(3-2*a); };
  const o=new THREE.Object3D(), FARBE=new THREE.Color();
  const menge=(geo,m,n)=>{ const t=new THREE.InstancedMesh(geo,m,n); t.frustumCulled=false; sc.add(t); return t; };
  const setze=(t,i,x,y,z,sx,sy,sz,rx,ry,rz)=>{ o.position.set(x,y,z); o.scale.set(sx,sy,sz); o.rotation.set(rx||0,ry||0,rz||0); o.updateMatrix(); t.setMatrixAt(i,o.matrix); };
  const BUNT=[0xff4f6e,0xffd21e,0x2fb4ff,0x3fd07a,0xb264ec,0xff8a30];
  const MEER=-3.2;

  /* ---------- Meer mit Glitzern ---------- */
  const meer=new THREE.Mesh(new THREE.PlaneGeometry(320,240),mat(0x3a78a8)); meer.rotation.x=-Math.PI/2; meer.position.y=MEER; sc.add(meer);
  const wellen=menge(GEO.box,basis(0xffd8b0,{transparent:true,opacity:.7}),150), wd=[];
  for(let i=0;i<150;i++) wd.push({ x:-40+zufall()*56, z:i<100?-4-zufall()*50:3+zufall()*22, l:.4+zufall()*1.2, p:zufall()*7 });

  /* ---------- Bogenbrücke von links bis zum Ufer (x = 2) ---------- */
  const br=gruppe(sc,0,0,0);
  box(br,52,.55,4.2,0xc8a48a,-24,-.32,0); box(br,52,.14,4.5,0xe4c8a8,-24,-.04,0);
  [-1,1].forEach(v=>{ box(br,52,.12,.14,0x8a5a4a,-24,.62,v*2.12); for(let x=-49;x<2;x+=1.5) box(br,.12,.62,.12,0x8a5a4a,x,.3,v*2.12); });
  for(let x=-47;x<=1;x+=8){ box(br,1.5,3.0,3.8,0xb8907a,x,-1.9,0); box(br,2.0,.3,4.1,0xe4c8a8,x,-.75,0);
    if(x<1) [-1,1].forEach(v=>{ const b=ring(br,3.3,.28,0xd8b498,x+4,-3.35,v*1.75,Math.PI); b.scale.y=.82; }); }
  verschmelze(br);
  BF.gleis(sc,-50,26,0,0);

  /* ---------- Ufer mit Bahnsteig und Ferienort ---------- */
  const land=gruppe(sc,0,0,0);
  box(land,44,3.3,30,0xe0c488,24,-1.7,-16.6); box(land,44,.12,29.4,0x78a850,24.6,-.06,-16.8);
  box(land,44,3.3,12,0xe0c488,24,-1.7,7.4); box(land,43,.1,11.6,0xd8c8a8,24.4,-.02,7.4);
  box(land,24,.3,2.6,0xcfc4b4,14,.15,-3.0); box(land,24,.06,.22,BF.GELB,14,.32,-1.85);
  for(let i=0;i<46;i++) ball(land,.35+zufall()*.55,i%2?0xb09a80:0x9a8670,1.9+zufall()*.5,MEER+.25,-31+i*.99,1,.7,1);
  /* Häuser: [x, z, Breite, Höhe, Wandfarbe, Dachfarbe] */
  [[6,-9,3,2.4,0xfaf0dc,0xc8503a],[10,-12,3.4,3.2,0xf4c06a,0x8a3a30],[14.4,-8.6,3,2.6,0x9ac8e0,0xb8402c],[18,-13,3.2,3.6,0xf09a8a,0x7a3428],[8,-18,3,3,0xb8dca0,0xc8503a],[13.5,-19,3.6,4,0xfaf0dc,0x3a6a9a],[22,-9,3,2.8,0xf8dc90,0xc8503a],[5,-26,3.2,3.4,0xf4c06a,0x3a6a9a],[18,-24,3.4,3.2,0x9ac8e0,0x8a3a30],[26,-17,4,4.2,0xfaf0dc,0xb8402c]].forEach(([x,z,w,h,f,d],i)=>{
    box(land,w,h,2.6,f,x,h/2,z);
    const dach=kegel(land,1,1.5,d,x,h+.75,z); dach.scale.set(w*.76,1.5,2.0); dach.rotation.y=Math.PI/4; dach.scale.set(w*.74,1.5,w*.74);
    box(land,.6,1.2,.08,0x7a4a28,x-w*.2,.6,z+1.33);
    [[w*.22,.9],[-w*.22,h-.75],[w*.22,h-.75]].forEach(([a,y])=>{ box(land,.64,.7,.06,BF.WEISS,x+a,y,z+1.32); box(land,.5,.56,.08,basis(i%2?0xffe090:0xffc870),x+a,y,z+1.33); }); });
  /* Bahnhofsdach am Bahnsteig */
  [9,13,17].forEach(x=>{ walze(land,.1,3.0,0x3a6a5a,x,1.8,-3.9); });
  box(land,10,.18,2.4,0xb8402c,13,3.35,-3.5); for(let i=0;i<20;i++) ball(land,.22,i%2?BF.WEISS:0xb8402c,8.25+i*.5,3.2,-2.3,1,1,.4);
  verschmelze(land);
  [[4,-14,3.4],[4.2,-20,2.8],[21,-18,3.6],[11,-25,3.2],[24,-26,4],[30,-10,3.6],[16,-29,3],[8,-30,3.8]].forEach(([x,z,h],i)=>BF.laubbaum(sc,x,z,h,[BF.LAUB,BF.LAUB2,BF.LAUB3][i%3]));
  BF.busch(sc,4.6,6.4,.8); BF.busch(sc,12.4,7.6,1.0); BF.gepaeck(sc,11.6,.3,-3.2,.4,0x2a7a9a,1.1); BF.gepaeck(sc,12.5,.3,-3.0,-.2,0xc8503a,.9);

  /* ---------- Leuchtturm auf einem Felsen ---------- */
  const lt=gruppe(sc,-13,MEER,-30);
  ball(lt,3.4,0x8a7a6a,0,0,0,1.3,.55,1);
  for(let i=0;i<5;i++) rohr(lt,1.3-(i+1)*.14,1.3-i*.14,1.5,i%2?BF.ROT:BF.WEISS,0,2.3+i*1.5,0,18);
  walze(lt,.9,.14,BF.EISEN,0,9.1,0); walze(lt,.5,.8,basis(0xfff2a0),0,9.55,0); kegel(lt,.85,.8,BF.ROT,0,10.35,0);
  verschmelze(lt);
  const turmSchein=schein(lt,'rgba(255,240,150,.85)',0,9.55,.8,4);

  /* ---------- Segelboote ---------- */
  const boote=[[-6,-14,0xf4f0e4],[-17,-19,0xffd23a],[-1.5,-38,0xff8a6a],[-9,8,0xf4f0e4]].map(([x,z,f],i)=>{ const g=gruppe(sc,x,MEER,z);
    ball(g,1,0x8a4a28,0,.2,0,1.5,.38,.6); walze(g,.06,2.8,BF.HOLZ3,0,1.7,0);
    const geo=new THREE.BufferGeometry(); geo.setAttribute('position',new THREE.Float32BufferAttribute([.1,.6,0, 1.5,.7,0, .1,3.0,0, -.1,.6,0, -.1,2.5,0, -1.0,.7,0],3)); geo.computeVertexNormals();
    const s=new THREE.Mesh(geo,mat(f,{side:THREE.DoubleSide})); g.add(s); return g; });

  /* ---------- Signal: grün ---------- */
  const si=gruppe(sc,9.2,0,-2.0);
  walze(si,.1,3.4,BF.METALL2,0,1.7,0); box(si,.6,1.25,.4,BF.SCHWARZ,0,3.9,0);
  ball(si,.17,0x5a1a14,0,4.2,.18,1,1,.5); const gruen=ball(si,.19,basis(0x40ff70),0,3.65,.19,1,1,.5);
  schein(si,'rgba(90,255,130,.9)',0,3.65,.45,2.0);

  /* ---------- Zug: Lok mit offenem Führerstand und zwei Wagen ---------- */
  const zug=gruppe(sc,0,.26,0);
  const l=gruppe(zug,0,0,0), r=gruppe(l,0,0,0);
  box(r,6.6,.26,2.2,BF.EISEN,.1,.74,0);
  /* Führerstand: niedrige Wände, Pfosten, Dach */
  box(r,2.5,.14,2.35,BF.HOLZ,-1.7,.92,0);
  [-1,1].forEach(v=>{ box(r,2.5,.95,.14,BF.ROT,-1.7,1.42,v*1.12); box(r,2.56,.12,.2,BF.GOLD,-1.7,1.93,v*1.12); [-2.9,-.5].forEach(x=>box(r,.14,2.2,.14,BF.ROT2,x,2.55,v*1.12)); });
  box(r,.14,1.1,2.35,BF.ROT,-2.95,1.48,0); box(r,2.9,.2,2.7,BF.CREME,-1.7,3.72,0); box(r,2.6,.16,2.3,BF.ROT2,-1.7,3.88,0);
  /* Kessel nach vorn */
  const kessel=walze(r,.82,3.4,BF.ROT,1.3,1.75,0); kessel.rotation.z=Math.PI/2;
  [.1,1.3,2.5].forEach(x=>{ const b=ring(r,.84,.05,BF.GOLD,x,1.75,0); b.rotation.y=Math.PI/2; });
  const front=walze(r,.7,.14,BF.EISEN,3.06,1.75,0); front.rotation.z=Math.PI/2; ball(r,.22,basis(0xfff6b0),3.18,1.75,0,.5,1,1);
  box(r,.3,1.5,1.8,BF.ROT,-.4,1.6,0); rohr(r,.34,.24,.7,BF.EISEN,2.35,2.85,0); ball(r,.34,BF.GOLD,1.0,2.55,0,1,.8,1);
  [-1,1].forEach(v=>{ box(r,3.4,.2,.3,BF.EISEN,1.4,.98,v*1.0); const p=walze(r,.16,.2,BF.METALL,3.6,.75,v*.7); p.rotation.z=Math.PI/2; strich(r,[3.2,.75,v*.7],[3.55,.75,v*.7],.08,BF.EISEN); });
  verschmelze(r);
  const raeder=BF.radsatz(l,[-2.2,-1.0,.7,2.2],.5,.98);
  const wagen=[[-7.7,BF.BLAU],[-16.2,BF.GRUEN]].map(([x,f])=>{ const w=BF.wagen(zug,x,0,0,{ farbe:f }); raeder.push(...w.raeder); return w; });
  box(zug,.9,.18,.5,BF.EISEN,-3.45,.74,0); box(zug,.9,.18,.5,BF.EISEN,-11.95,.74,0);
  figur.position.set(-1.7,.94,.45); figur.rotation.y=0; zug.add(figur);
  const dampf=[]; for(let i=0;i<6;i++){ const m=ball(zug,1,basis(0xfff4ee,{transparent:true,opacity:.8,depthWrite:false}),2.35,3.4,0); m.castShadow=false; dampf.push(m); }

  /* ---------- winkende Leute ---------- */
  const leute=[[5.2,-3.0,.1,{ haut:1, hemd:0x2a9a7a, hut:true, gr:1.05 }],[7.0,-3.3,0,{ haut:0, muetze:0x24468a, hemd:0x24468a, gr:1.15 }],[10.4,-2.7,-.4,{ haut:2, hemd:0xd84a8a, gr:.85 }],
    [5.6,4.2,-2.7,{ haut:3, hemd:0xffb020, gr:.82 }],[8.4,4.8,-2.4,{ haut:0, hemd:0x3a74c0, hut:true, gr:1.05 }]].map(([x,z,d,opt],i)=>{ const m=BF.mensch(null,sc,x,z,d,Object.assign({ winkt:false },opt)); const y=z<0?.3:0; m.g.position.y=y; return { m, y, kind:opt.gr<1 }; });

  /* ---------- Möwen ---------- */
  const moewen=[0,1,2,3,4].map(i=>{ const g=gruppe(sc,0,0,0); ball(g,.2,BF.WEISS,0,0,0,1.6,.8,.8); ball(g,.12,BF.WEISS,.3,.07,0); kegel(g,.04,.14,BF.ORANGE,.46,.06,0).rotation.z=-Math.PI/2;
    const f=[-1,1].map(v=>{ const q=gruppe(g,0,.03,v*.12); box(q,.28,.04,.6,BF.WEISS,0,0,v*.3); box(q,.2,.045,.18,0x6a7488,0,0,v*.62); return q; }); return { g, f, i }; });

  /* ---------- Lichterketten über dem Bahnsteig und vorn ---------- */
  const birnen=[];
  [[[3,3.0,-2.2],[9,3.0,-2.2]],[[9,3.0,-2.2],[18,3.0,-2.2]],[[7.4,3.3,4.2],[11.2,3.3,4.4]],[[11.2,3.3,4.4],[15,3.3,4.2]]].forEach(([a,b],n)=>{
    for(let i=0;i<=9;i++){ const u=i/9; birnen.push({ p:[a[0]+(b[0]-a[0])*u, a[1]-Math.sin(u*Math.PI)*.4, a[2]+(b[2]-a[2])*u], ab:6+n*.5+i*.06 }); } });
  [[3,-2.2,3.0],[9,-2.2,3.0],[18,-2.2,3.0],[7.4,4.2,3.3],[11.2,4.4,3.3],[15,4.2,3.3]].forEach(([x,z,h])=>walze(sc,.07,h,BF.HOLZ3,x,h/2,z));
  /* Schnüre unter den Lampen */
  birnen.forEach((b,i)=>{ if(i%10) strich(sc,birnen[i-1].p,b.p,.02,BF.EISEN).castShadow=false; });
  const lampen=menge(GEO.sph,basis(0xffffff),birnen.length);
  birnen.forEach((b,i)=>lampen.setColorAt(i,FARBE.set(BUNT[i%BUNT.length])));

  /* ---------- Himmel: Sonne, Sterne, Konfetti ---------- */
  const sonne=new THREE.Mesh(new THREE.CircleGeometry(1,36),basis(0xfff0a8,{fog:false})); sc.add(sonne);
  const sonnenSchein=schein(sc,'rgba(255,200,120,.75)',0,0,0,10); sonnenSchein.material.fog=false;
  const sterne=menge(new THREE.OctahedronGeometry(1),basis(0xfffbe0,{fog:false}),40), sd=[];
  for(let i=0;i<40;i++) sd.push({ x:-1+zufall()*2, y:.66+zufall()*.34, g:.004+zufall()*.005, ab:5+zufall()*5, p:zufall()*7 });
  const konfetti=menge(GEO.box,basis(0xffffff),150), kd=[];
  for(let i=0;i<150;i++){ kd.push({ x:-6+zufall()*17, y:zufall()*8, z:-1+zufall()*6, v:.6+zufall()*.6, p:zufall()*7 }); konfetti.setColorAt(i,FARBE.set(BUNT[i%BUNT.length])); }

  /* ---------- Kamera ---------- */
  const NEIG=.22, CN=Math.cos(NEIG), SN=Math.sin(NEIG), ZIELY=2.2, ZIELX=.8;
  const WICHTIG=[[-7.2,0,2.0],[-7.0,3.8,1.4],[8.6,0,4.8],[9.0,4.6,-2],[4.0,0,5.2],[-2,0,4.5]];
  const abstand=(a,tn)=>WICHTIG.reduce((m,p)=>{ const Y=p[1]-ZIELY, naeher=Y*SN+p[2]*CN, hoch=Math.abs(Y*CN-p[2]*SN);
    return Math.max(m,Math.abs(p[0]-ZIELX)/(.95*tn*a)+naeher,hoch/(.95*tn)+naeher); },10);
  const LOS=.3, HALT=8.0, FEST=7.6, START=-24, ENDE=3.0;
  let t0=null;

  return (zeit)=>{
    if(t0===null) t0=zeit; const t=zeit-t0;
    /* Zug fährt ein und bremst sanft */
    const u=Math.min(1,Math.max(0,(t-LOS)/(HALT-LOS))), weg=1-Math.pow(1-u,2), x=START+(ENDE-START)*weg;
    zug.position.x=x; zug.position.y=.26+Math.sin(t*16)*.006*(1-u);
    raeder.forEach(w=>{ w.rotation.z=-x/.46; });
    dampf.forEach((m,i)=>{ const q=(t*(.5+.4*(1-u))+i/6)%1, g=(.14+q*.5)*Math.min(1,(1-q)*2.5); m.position.set(2.35-q*(.4+2.4*(1-u)),3.3+q*2.0,Math.sin(i*2+t)*.12); m.scale.set(g,g,g); });
    /* Spielfigur winkt und jubelt */
    const ud=figur.userData, jubel=weich((t-HALT)/.7);
    ud.koerper.position.y=Math.abs(Math.sin(t*4.2))*.06*jubel;
    figur.rotation.y=.55*(1-jubel)+Math.sin(t*.9)*.12;
    ud.armR.rotation.z=2.5+Math.sin(t*7)*.3; ud.armL.rotation.z=-.18+(-2.3-Math.sin(t*7+1.5)*.3+.18)*jubel;
    leute.forEach((p,i)=>{ p.m.g.position.y=p.y+(p.kind?Math.abs(Math.sin(t*4.6+i))*.3*jubel:0); p.m.armR.rotation.z=2.4+Math.sin(t*5+i)*.35; p.m.armL.rotation.z=p.kind?-.18-2.2*jubel:-.18; });
    boote.forEach((b,i)=>{ b.position.y=MEER+Math.sin(t*1.2+i*2)*.09; b.rotation.z=Math.sin(t*.9+i)*.06; });
    moewen.forEach(m=>{ const a=t*(.28+m.i*.04)+m.i*1.4; m.g.position.set(-5+Math.cos(a)*(5+m.i),5.2+m.i*.5+Math.sin(a*2)*.3,-9-m.i*1.5+Math.sin(a)*3); m.g.rotation.y=-a-Math.PI/2; m.f.forEach((f,j)=>{ f.rotation.x=(j?1:-1)*Math.sin(t*5+m.i)*.5; }); });
    wd.forEach((w,i)=>{ const g=Math.max(0,Math.sin(t*1.1+w.p)); setze(wellen,i,w.x+Math.sin(t*.4+w.p)*.5,MEER+.04,w.z,w.l*g+.01,.02,.09,0,0,0); }); wellen.instanceMatrix.needsUpdate=true;
    const ls=3.2+Math.max(0,Math.sin(t*2.2))*3.4; turmSchein.scale.set(ls,ls,1);
    gruen.scale.setScalar(1); const gs=.19*(1+.08*Math.sin(t*4)); gruen.scale.set(gs,gs,gs*.5);

    /* Kamera fährt dem Zug entgegen */
    const asp=kamera.aspect||1.5, tn=Math.tan((asp<1.1?30:25)*Math.PI/180), d=abstand(asp,tn), z=weich(t/(HALT+.8));
    const zx=-5+(ZIELX+5)*z, weit=d*(1.12-.12*z), wippen=Math.sin(t*.2)*.25*weich((t-9.5)/3);
    kamera.position.set(zx+wippen,ZIELY+weit*SN,weit*CN); kamera.lookAt(zx,ZIELY,0);
    const c=kamera.position;
    const ort=(ox,oy,fern)=>{ const h=oy*fern*tn; return [c.x+ox*fern*tn*asp, c.y-SN*fern+CN*h, c.z-CN*fern-SN*h]; };
    const sp=ort(-.22,.64-.1*weich(t/14),90), sr=.09*90*tn;
    sonne.position.set(sp[0],sp[1],sp[2]); sonne.scale.setScalar(sr); sonne.lookAt(c.x,c.y,c.z);
    sonnenSchein.position.set(sp[0],sp[1],sp[2]+.5); const sw=sr*(5.5+Math.sin(t*1.2)*.2); sonnenSchein.scale.set(sw,sw,1);
    sd.forEach((s,i)=>{ const q=ort(s.x,s.y,65), g=s.g*65*tn*weich((t-s.ab)/1.5)*(.82+.18*Math.sin(t*1.7+s.p)); setze(sterne,i,q[0],q[1],q[2],g,g*1.4,g,0,0,0); }); sterne.instanceMatrix.needsUpdate=true;
    birnen.forEach((b,i)=>{ const an=weich((t-b.ab)/.4), g=.07+.06*an+.006*Math.sin(t*3+i)*an; setze(lampen,i,b.p[0],b.p[1]-.14,b.p[2],g,g*1.25,g,0,0,0); });
    lampen.instanceMatrix.needsUpdate=true;
    konfetti.visible=t>FEST;
    if(konfetti.visible){ const tempo=t-FEST;
      kd.forEach((q,i)=>{ const w=8+q.y*.3-tempo*q.v*1.7, hy=w>.2?w:.2+((((w-.2)%8)+8)%8), g=weich((t-FEST)/.6)*weich(hy/.5)*(w>.2?1:weich((8.2-hy)/.8));
        setze(konfetti,i,q.x+Math.sin(t*1.2+q.p)*.3,hy+.3,q.z,.09*g,.13*g,.012*g,t*1.7+q.p,t*1.2+q.p*2,Math.sin(t*1.6+q.p)); });
      konfetti.instanceMatrix.needsUpdate=true; }
  };
};

