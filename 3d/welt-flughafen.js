document.body.insertAdjacentHTML('beforeend',"<svg width=\"0\" height=\"0\" style=\"position:absolute\" aria-hidden=\"true\">\n<defs>\n<symbol id=\"sym-flugzeug\" viewBox=\"-20 -20 40 40\"><path d=\"M0 -18Q3 -18 3 -12V-4L17 4V9L3 5V12L8 15V18L0 16L-8 18V15L-3 12V5L-17 9V4L-3 -4V-12Q-3 -18 0 -18Z\" fill=\"currentColor\"/></symbol>\n<symbol id=\"sym-koffer\" viewBox=\"-20 -20 40 40\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M-13 -9H13V13H-13Z\"/><path d=\"M-5 -9V-15H5V-9\"/><path d=\"M-13 3H13\"/><path d=\"M-9 13V17M9 13V17\"/></g></symbol>\n<symbol id=\"sym-weltkugel\" viewBox=\"-20 -20 40 40\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\"><circle cx=\"0\" cy=\"0\" r=\"16\"/><ellipse cx=\"0\" cy=\"0\" rx=\"7\" ry=\"16\"/><path d=\"M-16 0H16M-13 -8H13M-13 8H13\"/></g></symbol>\n<symbol id=\"sym-ticket\" viewBox=\"-20 -20 40 40\"><path fill-rule=\"evenodd\" d=\"M-18 -11H18V11H-18ZM-13 -6H-1V-3H-13ZM-13 1H-5V4H-13Z\" fill=\"currentColor\"/><path d=\"M6 -7V7M10 -7V7M14 -7V7\" stroke=\"currentColor\" stroke-width=\"2\" fill=\"none\"/></symbol>\n<symbol id=\"sym-kompass\" viewBox=\"-20 -20 40 40\"><circle cx=\"0\" cy=\"0\" r=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\"/><path d=\"M0 -11L5 0H-5Z\" fill=\"currentColor\"/><path d=\"M0 11L5 0H-5Z\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><path d=\"M0 -16V-13M16 0H13M0 16V13M-16 0H-13\" stroke=\"currentColor\" stroke-width=\"2\" fill=\"none\"/></symbol>\n</defs>\n</svg>");
const SZENARIEN={};
(function(){
const st=(s,k)=>s?` stroke="${s}" stroke-width="${k}"`:'';
const R=(x,y,w,h,f,s,k)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"${st(s,k)}/>`;
const C=(x,y,r,f,s,k)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"${st(s,k)}/>`;
const E=(x,y,a,b,f,s,k)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}"${st(s,k)}/>`;
const P=(d,f,s,k)=>`<path d="${d}" fill="${f}"${st(s,k)}/>`;
const L=(d,s,k)=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${k}" stroke-linecap="round"/>`;
const U=(id,x,y,w,c)=>`<use href="#sym-${id}" x="${x}" y="${y}" width="${w}" height="${w}" color="${c}"/>`;
const T=(x,y,s,c,t)=>`<text x="${x}" y="${y}" font-size="${s}" font-weight="bold" fill="${c}" text-anchor="middle" font-family="Arial,sans-serif">${t}</text>`;
const sch=rx=>E(0,4,rx,8,'rgba(0,0,0,.3)');
const zf=(r,c)=>[0,1,2,3,4,5,6,7,8,9,10,11].map(k=>{const a=k*Math.PI/6,s=Math.sin(a),o=-Math.cos(a);return L(`M${(s*r*.85).toFixed(1)} ${(o*r*.85).toFixed(1)}L${(s*r).toFixed(1)} ${(o*r).toFixed(1)}`,c,k%3?2:4);}).join('');
const hd=(a,l,w,c)=>L(`M0 0L${(Math.sin(a)*l).toFixed(1)} ${(-Math.cos(a)*l).toFixed(1)}`,c,w);
const defs=(b1,b2,l)=>`<defs>
 <linearGradient id="boden" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${b1}"/><stop offset="1" stop-color="${b2}"/></linearGradient>
 <radialGradient id="licht"><stop offset="0" stop-color="${l}" stop-opacity=".5"/><stop offset="1" stop-color="${l}" stop-opacity="0"/></radialGradient>
 <radialGradient id="vig" cx=".5" cy=".45" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".6"/></radialGradient>
 <linearGradient id="himmel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6ab0ec"/><stop offset="1" stop-color="#fbeed0"/></linearGradient>
</defs>`;
function boden(m){let d='';const g='<polygon points="0,470 1600,470 1600,780 0,780" fill="url(#boden)"/>';
if(m==1){for(const y of[490,515,545,580,620,665,715,770])d+=`M0 ${y}H1600`;for(let x=0;x<1600;x+=160)d+=`M${x} 470V780`;return g+L(d,'rgba(0,0,0,.25)',3);}
if(m==2){for(const y of[510,560,620,690,770])d+=`M0 ${y}H1600`;return g+R(0,478,1600,10,'#f2c14e')+L(d,'rgba(0,0,0,.14)',3);}
for(let x=-1600;x<=3200;x+=140)d+=`M${800+(x-800)*.35} 470L${x} 780`;for(const y of[490,520,560,610,670,740])d+=`M0 ${y}H1600`;return g+L(d,'rgba(0,0,0,.2)',2);}
const abflug=()=>`${R(-90,-62,180,124,'#10182a','#6a7280',5)}${R(-82,-54,164,14,'#f2c14e')}${[0,1,2,3].map(k=>R(-78,-30+k*21,34,9,'#fff')+R(-34,-30+k*21,56,9,'#9ec8f0')+R(32,-30+k*21,44,9,k%2?'#8fe08f':'#f2c14e')).join('')}${L('M-60 -62V-80M60 -62V-80','#555',4)}`;
const waage=()=>`${sch(70)}${R(-64,-22,128,22,'#8a8f98','#3a4048',3)}${R(-54,-30,108,10,'#c8ccd4','#6a7078',2)}${R(-14,-120,28,98,'#6a7280','#2a3440',3)}${R(-36,-170,72,52,'#111','#555',3)}${R(-28,-162,56,30,'#9ae0a0')}${L('M-18 -150H18','#1a4a2a',4)}${R(-46,-70,56,40,'#c0392b','#6a1a10',3)}${L('M-28 -70V-78H-8V-70','#6a1a10',3)}`;
const stempel=()=>`${sch(60)}${R(-56,-70,112,70,'#8a6a3a','#4a3018',3)}${R(-62,-78,124,10,'#a07a44','#4a3018',2)}${R(-30,-110,24,34,'#c0392b','#6a1a10',2)}${R(-34,-118,32,10,'#333')}${R(14,-98,34,20,'#2e6cb0','#173a66',2)}${C(31,-88,6,'#f2c14e')}`;
const kofferA=()=>`${sch(60)}${R(-48,-110,96,110,'#2e6cb0','#173a66',4)}${R(-18,-126,36,16,'none','#173a66',5)}${R(-48,-70,96,6,'#173a66')}${C(-24,-92,11,'#f2c14e')}${P('M10 -100L24 -80L38 -100Z','#e74c3c')}${R(-34,-54,24,18,'#fff')}${C(20,-44,10,'#2ecc71')}${C(-32,4,6,'#222')}${C(32,4,6,'#222')}`;
const schalter=()=>`${sch(100)}${R(-92,-80,184,80,'#c8ccd4','#6a7280',4)}${R(-92,-88,184,12,'#2e6cb0')}${R(-84,-66,168,4,'#fff')}${R(-80,-170,60,50,'#222','#000',3)}${R(-74,-164,48,36,'#9ad0f0')}${R(-52,-120,4,32,'#555')}${R(30,-150,56,30,'#fff','#2e6cb0',3)}${L('M38 -140H78M38 -130H64','#2e6cb0',3)}${R(-20,-96,40,8,'#555')}`;
const weltuhr=()=>`${R(-96,-50,192,100,'#1c2a3a','#8a96a4',5)}${[-60,0,60].map((x,k)=>C(x,-6,24,'#fff','#555',3)+L(`M${x} -6V-22M${x} -6L${x+10+k*3} 2`,'#222',3)+R(x-22,26,44,10,'#f2c14e')).join('')}${L('M-60 -50V-70M60 -50V-70','#555',4)}`;
const infosaeule=()=>`${sch(30)}${R(-18,-170,36,170,'#2e6cb0','#173a66',3)}${C(0,-136,22,'#fff')}${R(-3,-152,6,12,'#2e6cb0')}${C(0,-122,3,'#2e6cb0')}${R(-14,-96,28,52,'#9ad0f0','#173a66',2)}${L('M-8 -84H8M-8 -74H8M-8 -64H2','#fff',3)}`;
const fahnen=()=>`${sch(50)}${R(-40,-8,80,8,'#555')}${[[-34,'#c0392b','#fff'],[0,'#2e6cb0','#f2c14e'],[34,'#2e7d32','#fff']].map(([x,a,b],k)=>R(x-2,-150+k*10,4,150-k*10,'#8a8f98')+R(x+2,-150+k*10,30,22,a)+R(x+2,-139+k*10,30,6,b)).join('')}`;
const bandschild=()=>`${R(-80,-34,160,68,'#f2c14e','#6a5a10',4)}${L('M-70 -34V-60M70 -34V-60','#555',4)}${R(-70,-22,140,12,'#222')}${P('M-40 14H20V4L40 18L20 32V22H-40Z','#222')}`;
const bandnr=()=>`${R(-50,-44,100,88,'#111','#555',4)}${R(-42,-36,84,60,'#1a2a4a')}${T(0,12,50,'#f2c14e','3')}${R(-42,28,84,8,'#2ecc71')}${L('M-30 -44V-62M30 -44V-62','#555',4)}`;
const kofferB=()=>`${sch(56)}${R(-50,-76,100,76,'#2f7a8a','#17434c',4)}${R(-18,-92,36,16,'none','#17434c',5)}${R(-50,-44,100,5,'#17434c')}${L('M30 -76Q50 -60 46 -40','#222',2)}${R(36,-40,24,32,'#fff','#888',2)}${L('M40 -32H56M40 -24H52','#c0392b',2)}${C(-34,4,6,'#222')}${C(34,4,6,'#222')}`;
const fundkiste=()=>`${sch(60)}${R(-54,-70,108,70,'#b88a50','#5a3a1c',4)}${L('M-54 -40H54','#8a5a2a',3)}${R(-36,-88,18,20,'#e74c3c')}${P('M-8 -70L4 -104L16 -70Z','#2e86c1')}${C(34,-80,10,'#f2c14e','#7a5a10',2)}${R(-30,-58,60,22,'#f6e8c0','#6a4a22',2)}${L('M-22 -48H22','#6a4a22',3)}`;
const rollwagen=()=>`${sch(70)}${L('M-60 -100V-20H60','#8a8f98',6)}${R(-64,-24,128,10,'#555')}${R(-50,-60,56,36,'#c0392b','#6a1a10',3)}${R(-40,-96,44,36,'#2f7a8a','#17434c',3)}${R(10,-50,44,26,'#f2c14e','#7a5a10',3)}${C(-40,-6,9,'#222')}${C(40,-6,9,'#222')}`;
const wetterkarte=()=>`${R(-84,-60,168,120,'#bfe0f0','#5a6a7a',5)}${P('M-70 -20Q-50 -50 -20 -34T20 -30Q40 -10 20 10T-30 30Q-60 20 -70 -20Z','#8cc06a')}${P('M30 -40L50 -48L64 -20L44 -10Z','#8cc06a')}${C(-36,-14,10,'#f2c14e')}${E(34,20,16,8,'#fff','#888',1.5)}${L('M-6 30V42M2 30V42M10 30V42','#2e86c1',3)}${R(-84,36,168,24,'#fff','#5a6a7a',3)}${L('M-70 48H70','#999',3)}`;
const reisetasche=()=>`${sch(56)}${P('M-52 0Q-60 -56 -30 -60H30Q60 -56 52 0Z','#e67e22','#8a4a10',4)}${L('M-24 -60Q0 -96 24 -60','#6a3a10',6)}${R(-52,-26,104,5,'#8a4a10')}${C(0,-20,6,'#f2c14e')}${R(-30,-44,60,8,'#8a4a10')}`;
const regelaufst=()=>`${sch(50)}${L('M-40 0L-24 -70M40 0L24 -70','#555',6)}${R(-54,-166,108,100,'#fff','#c0392b',5)}${R(-44,-156,88,16,'#c0392b')}${L('M-38 -126H38M-38 -112H30M-38 -98H38M-38 -84H20','#6a6a7a',3)}${C(36,-80,6,'#c0392b')}`;
const handgep=()=>`${R(-80,-60,160,120,'#fff','#2e6cb0',5)}${R(-80,-60,160,14,'#2e6cb0')}${R(-34,-34,68,52,'#2e6cb0')}${R(-14,-46,28,12,'none','#2e6cb0',4)}${L('M-52 30H52M-52 24V36M52 24V36M-50 -34V18M-56 -34H-44M-56 18H-44','#c0392b',3)}${L('M-60 -60V-76M60 -60V-76','#555',4)}`;
const scanner=()=>`${sch(90)}${R(-86,-26,172,26,'#6a7280','#2a3440',3)}${R(-52,-120,104,100,'#e8eef4','#8a96a4',4)}${R(-38,-106,76,76,'#2a3a50','#1a222c',3)}${R(-60,-34,120,8,'#333')}${R(-78,-48,30,16,'#c0392b','#6a1a10',2)}${C(0,-136,5,'#2ecc71')}`;
const koerbe=()=>`${sch(70)}${R(-60,-50,120,50,'#8a96a4','#4a5560',3)}${[[-44,-80,'#2e86c1'],[4,-80,'#2e86c1'],[-20,-110,'#2ecc71']].map(([x,y,c])=>P(`M${x} ${y}h44l-6 30h-32Z`,c,'#173a66',2)+L(`M${x+6} ${y+10}h32`,'#fff',2)).join('')}`;
const sprachen=()=>`${R(-84,-40,168,80,'#fff','#2e6cb0',4)}${[[-52,'#c0392b'],[0,'#2e6cb0'],[52,'#2e7d32']].map(([x,c])=>P(`M${x-22} -28h44v26h-26l-8 10v-10h-10Z`,c)+L(`M${x-14} -20h28M${x-14} -12h18`,'#fff',3)).join('')}${R(-84,16,168,8,'#2e6cb0')}${L('M-60 -40V-60M60 -40V-60','#555',4)}`;
const fluessig=()=>`${sch(40)}${L('M-30 0L-18 -90M30 0L18 -90','#555',6)}${R(-48,-170,96,90,'#fff','#2e86c1',5)}${R(-38,-136,76,50,'#e6f4fb','#2e86c1',3)}${R(-28,-124,16,34,'#e74c3c')}${R(-26,-130,12,8,'#555')}${R(2,-120,16,30,'#2ecc71')}${R(5,-126,10,8,'#555')}${R(-38,-164,76,16,'#2e86c1')}`;
const weltkarte=()=>`${R(-100,-64,200,128,'#bfe4f8','#5a6a7a',5)}${P('M-80 -30Q-70 -50 -40 -44L-20 -20L-34 10Q-50 20 -64 0Z','#8cc06a')}${P('M-6 -46Q20 -56 40 -40Q70 -46 84 -20Q70 6 50 0L36 30L16 36L10 0L-4 -20Z','#8cc06a')}${P('M-30 24L-10 24L-14 50L-28 46Z','#8cc06a')}${C(-52,-18,5,'#c0392b')}${C(32,-18,5,'#c0392b')}${L('M-52 -18Q-10 -50 32 -18','#c0392b',2)}`;
const wartebank=()=>`${sch(80)}${R(-74,-106,148,34,'#3a7ac0','#173a66',3)}${R(-74,-60,148,18,'#2e6cb0','#173a66',3)}${R(-68,-42,6,42,'#555')}${R(62,-42,6,42,'#555')}${P('M-40 -60L-34 -84H-10L-4 -60Z','#e67e22','#8a4a10',2)}`;
const standuhr=()=>`${sch(40)}${R(-34,-190,68,190,'#6a4a2a','#3a2410',4)}${R(-22,-110,44,90,'#4a2a10')}${C(0,-60,12,'#f2c14e')}<g transform="translate(0 -150)">${C(0,0,24,'#fffdf2','#3a2410',3)}${zf(20,'#222')}${hd(.8,14,3,'#222')}${hd(3.9,18,2,'#222')}</g>`;
const flugplan=()=>`${R(-86,-56,172,112,'#f6f0dc','#6a4a22',5)}${R(-86,-56,172,18,'#2e6cb0')}${[0,1,2,3].map(k=>R(-76,-28+k*20,30,8,'#6a6a7a')+R(-36,-28+k*20,60,8,'#9ec8f0')+C(52,-24+k*20,6,k%2?'#2ecc71':'#f2c14e')).join('')}`;
const windanz=()=>`${R(-60,-60,120,120,'#10182a','#8a96a4',5)}${C(0,0,46,'#1a2a4a','#8a96a4',3)}${zf(40,'#9ec8f0')}${L('M0 0L22 -30','#f2c14e',5)}${P('M18 -34L30 -38L26 -26Z','#f2c14e')}${C(0,0,4,'#fff')}${L('M-30 52H30','#2ecc71',4)}`;
const radar=()=>`${sch(60)}${R(-56,-50,112,50,'#2a3040','#12161e',3)}${R(-6,-60,12,12,'#555')}${C(0,-110,52,'#0a1a10','#6a7280',6)}${C(0,-110,36,'none','#2ecc71',1.5)}${C(0,-110,18,'none','#2ecc71',1.5)}${L('M0 -110L30 -130','#7aff9a',3)}${C(-14,-92,3,'#7aff9a')}${C(22,-96,3,'#7aff9a')}${C(-20,-22,5,'#e74c3c')}${C(0,-22,5,'#f2c14e')}${C(20,-22,5,'#2ecc71')}`;
const funk=()=>`${sch(50)}${R(-44,-60,88,60,'#3a4a5a','#1a222c',3)}${R(-34,-50,40,22,'#9ae0a0')}${C(22,-38,10,'#222')}${C(22,-38,4,'#e74c3c')}${R(-34,-20,30,10,'#222')}${L('M34 -60L48 -130','#555',4)}${C(48,-132,4,'#e74c3c')}${R(-24,-96,6,36,'#555')}${E(-21,-100,12,9,'#222')}`;
const fernglas=()=>`${sch(40)}${L('M0 0V-80M-30 0L0 -50L30 0','#555',5)}${R(-34,-120,26,50,'#222','#000',2)}${R(8,-120,26,50,'#222','#000',2)}${R(-10,-106,20,12,'#555')}${C(-21,-120,10,'#9ad0f0','#000',2)}${C(21,-120,10,'#9ad0f0','#000',2)}`;
const lotsentafel=()=>`${R(-70,-58,140,116,'#2a4a3a','#8a6238',6)}${U('flugzeug',-44,-46,50,'#fff')}${L('M20 -30H58M20 -16H50M-56 24H56M-56 40H30','#fff',3)}`;
const wetterstation=()=>`${sch(40)}${R(-4,-150,8,150,'#8a8f98')}${R(-40,-30,80,30,'#c8ccd4','#6a7078',3)}${L('M-30 -156H30','#555',4)}${C(-32,-156,9,'#e74c3c')}${C(32,-156,9,'#2e86c1')}${R(-16,-120,8,60,'#fff','#555',2)}${R(-15,-90,6,30,'#e74c3c')}${R(8,-110,26,40,'#fff','#888',2)}${L('M12 -96H30M12 -86H26','#888',2)}`;
const kompass=()=>`${sch(44)}${R(-5,-70,10,70,'#555')}${E(0,-70,40,8,'#8a5a30','#4a2a10',3)}${C(0,-96,34,'#fffdf2','#8a6a1a',5)}${zf(30,'#222')}${P('M0 -124L8 -96L0 -96Z','#c0392b')}${P('M0 -68L-8 -96L0 -96Z','#2a3a5a')}${C(0,-96,3,'#222')}`;
const gate=()=>`${R(-60,-44,120,88,'#f2c14e','#6a5a10',5)}${T(0,24,56,'#222','B7')}${P('M-40 -34H20V-40L36 -30L20 -20V-26H-40Z','#222')}`;
const windsack=()=>`${sch(30)}${R(-5,-200,10,200,'#8a8f98')}${R(-18,-8,36,8,'#6a7280')}${[0,1,2,3,4].map(k=>P(`M${5+k*22} ${-190+k*3}h22v${30-k*5}h-22Z`,k%2?'#fff':'#e67e22')).join('')}${C(0,-198,7,'#555')}`;
const gepwagen=()=>`${sch(110)}${R(-100,-52,70,40,'#e67e22','#8a4a10',3)}${R(-90,-72,40,22,'#9ad0f0','#555',2)}${R(-24,-34,150,8,'#555')}${R(-10,-76,50,42,'#c0392b','#6a1a10',3)}${R(46,-66,50,32,'#2f7a8a','#17434c',3)}${R(60,-90,34,24,'#f2c14e','#7a5a10',2)}${C(-80,-8,13,'#222')}${C(-24,-8,13,'#222')}${C(30,-8,10,'#222')}${C(100,-8,10,'#222')}`;
const tankwagen=()=>`${sch(100)}${E(10,-76,92,40,'#dfe3ea','#6a7280',4)}${R(-96,-60,52,50,'#c0392b','#6a1a10',3)}${R(-90,-54,34,22,'#9ad0f0')}${R(-60,-26,160,16,'#555')}${L('M-30 -76H50','#c0392b',6)}${L('M96 -50Q112 -30 104 -8','#222',4)}${C(-70,-8,12,'#222')}${C(0,-8,12,'#222')}${C(70,-8,12,'#222')}`;
const kelle=()=>`${sch(34)}${R(-4,-90,8,90,'#555')}${R(-26,-6,52,6,'#555')}${R(-16,-100,32,12,'#6a7280')}${L('M-6 -96L-30 -146M6 -96L30 -146','#6a4a2a',6)}${C(-34,-154,15,'#e67e22','#8a4a10',3)}${C(34,-154,15,'#e67e22','#8a4a10',3)}${C(-34,-154,6,'#f2c14e')}${C(34,-154,6,'#f2c14e')}`;
const staedte=()=>`${R(-70,-60,140,120,'#2e6cb0','#173a66',5)}${[0,1,2].map(k=>R(-58,-48+k*34,116,24,'#fff')+P(`M-50 ${-44+k*34}L-34 ${-36+k*34}L-50 ${-28+k*34}Z`,'#2e6cb0')+L(`M-22 ${-36+k*34}H${30+k*8}`,'#2e6cb0',5)).join('')}${C(-64,-54,3,'#fff')}${C(64,-54,3,'#fff')}`;
const rad=()=>`${sch(60)}${R(-8,-170,16,110,'#8a8f98','#4a5058',2)}${C(0,-50,50,'#222','#000',3)}${C(0,-50,24,'#c8ccd4','#6a7078',4)}${C(0,-50,6,'#6a7280')}${L('M-4 -130L-26 -100','#555',5)}`;
const kegel=()=>`${sch(34)}${R(-34,-8,68,8,'#e67e22','#8a4a10',2)}${P('M-26 -8L-10 -90H10L26 -8Z','#e67e22','#8a4a10',3)}${R(-20,-50,40,10,'#fff')}${R(-14,-72,28,8,'#fff')}`;
const sPl=(n,y)=>{let d='';const x0=500-(n-1)*11;for(let k=0;k<n;k++)d+=`<circle cx="${x0+k*22}" cy="${y}" r="8" fill="#2a1a08" stroke="#f2c14e" stroke-width="2"/>`;return`<rect x="${500-n*11-12}" y="${y-18}" width="${n*22+24}" height="36" rx="6" fill="#2a1a08" stroke="#f2c14e" stroke-width="2"/>${d}`;};
const TSTIL=`<style>.tuer .tb{transition:transform 1.8s ease-in-out,opacity 1.8s ease-in-out}.tuer.offen .pl{opacity:0}.tuer.offen #dka{transform:rotate(120deg)}.tuer.offen #dkf{transform:rotate(-85deg)}.tuer.offen #kla{transform:scaleX(.12)}.tuer.offen #klb{transform:scaleX(.12)}.tuer.offen #gla{transform:translateX(-92px)}.tuer.offen #glb{transform:translateX(92px)}.tuer #lgr{opacity:0}.tuer.offen #lgr{opacity:1}.tuer.offen #lro{opacity:0}.tuer #az2{opacity:0}.tuer.offen #az2{opacity:1}.tuer.offen #az1{opacity:0}.tuer.offen #aza{transform:translateX(-90px)}.tuer.offen #azb{transform:translateX(90px)}.tuer.offen #gtu{transform:scaleX(.1)}.tuer #gtr{transform:translateX(-240px)}.tuer.offen #gtr{transform:none}</style>`;
function tuerDreh(n){
const arm=a=>L(`M500 380L${(500+Math.sin(a)*58).toFixed(1)} ${(380-Math.cos(a)*58).toFixed(1)}`,'#8a8f98',9)+C((500+Math.sin(a)*58).toFixed(1),(380-Math.cos(a)*58).toFixed(1),7,'#c0392b');
return`${R(410,190,180,280,'#eaf4ff')}${C(500,320,120,'url(#licht)')}${R(410,420,180,50,'#d8d0bc')}${R(412,330,70,140,'rgba(200,225,245,.6)','#6a7280',3)}${R(488,280,24,190,'#6a7280','#2a3440',3)}${C(500,280,12,'#8a96a4','#2a3440',2)}
   <g id="dka" class="tb" style="transform-origin:500px 380px">${arm(0)}${arm(2.094)}${arm(4.189)}${C(500,380,12,'#58606e','#2a3440',3)}</g>
   <g id="dkf" class="tb" style="transform-origin:522px 378px">${R(522,372,66,12,'#e74c3c','#8a2a1a',2)}${R(540,372,12,12,'#fff')}${R(566,372,12,12,'#fff')}</g>
   ${R(580,330,14,140,'#8a96a4','#3a424e',3)}${R(380,170,40,300,'#8a96a4','#3a424e',4)}${R(596,170,24,300,'#8a96a4','#3a424e',4)}${R(380,170,240,26,'#58606e','#2a3440',3)}
   <g class="tb pl">${sPl(n,246)}</g>`;
}
function tuerKlappe(n){
const ls=(x)=>[0,1,2,3,4,5].map(k=>R(x+k*15,190,15,280,k%2?'#3a3e48':'#4a505c','#222',1)).join('');
return`${R(372,170,256,300,'#58606e','#2a3440',5)}${[0,1,2,3,4,5,6,7].map(k=>R(380+k*30,176,15,14,'#f2c14e')).join('')}${R(410,190,180,280,'#fff8e0')}${C(500,330,110,'url(#licht)')}${R(410,430,180,40,'#c8ccd4')}${L('M410 440H590','#aab',3)}
   <g id="kla" class="tb" style="transform-origin:410px 330px">${ls(410)}</g>
   <g id="klb" class="tb" style="transform-origin:590px 330px">${ls(500)}</g>
   ${R(410,190,180,12,'#2a2e36')}
   <g class="tb pl">${sPl(n,330)}</g>`;
}
function tuerGlas(n){
const g=(id,x)=>`<g id="${id}" class="tb">${R(x,190,90,280,'rgba(150,200,240,.55)','#6a7280',4)}${R(x+(id=='gla'?60:20),300,10,60,'#fff')}${L(`M${x+10} 400L${x+80} 220`,'rgba(255,255,255,.6)',6)}</g>`;
return`<defs><clipPath id="glc"><rect x="410" y="190" width="180" height="280"/></clipPath></defs>${R(380,170,240,300,'#e8eef4','#8a96a4',4)}${R(410,190,180,280,'#e6f4ff')}${C(500,320,120,'url(#licht)')}${R(410,440,180,30,'#c8d4e0')}
   <g clip-path="url(#glc)">${g('gla',410)}${g('glb',500)}</g>
   ${R(440,172,120,22,'#2a3440')}${C(500,183,8,'#555')}<g id="lro" class="tb">${C(500,183,8,'#e74c3c')}</g><g id="lgr" class="tb">${C(500,183,8,'#2ecc71')}</g>
   <g class="tb pl">${sPl(n,330)}</g>`;
}
function tuerAufzug(n){
const h=(id,x)=>`<g id="${id}" class="tb">${R(x,200,90,270,'#c8ccd4','#6a7280',3)}${L(`M${x+(id=='aza'?70:20)} 214V456`,'#aab4c0',3)}</g>`;
return`<defs><clipPath id="azc"><rect x="410" y="200" width="180" height="270"/></clipPath></defs>${R(374,150,252,320,'#aab4c0','#58606e',5)}${R(440,158,120,34,'#10182a','#222',3)}
   <g id="az1" class="tb">${T(500,184,26,'#f2c14e','4')}${P('M530 168H550L540 184Z','#f2c14e')}</g>
   <g id="az2" class="tb">${T(500,184,26,'#2ecc71','0')}${C(540,176,6,'#2ecc71')}</g>
   ${R(410,200,180,270,'#f4e8c8')}${C(500,330,110,'url(#licht)')}${L('M420 360H580','#8a8f98',5)}${R(410,440,180,30,'#9a8a6a')}
   <g clip-path="url(#azc)">${h('aza',410)}${h('azb',500)}</g>
   <g class="tb pl">${sPl(n,340)}</g>`;
}
function tuerGang(n){
const tr=[0,1,2,3,4].map(k=>R(330+k*26,470-(k+1)*14,26,(k+1)*14,'#b8c0cc','#6a7280',2)).join('');
return`<defs><clipPath id="gwc"><rect x="340" y="150" width="300" height="330"/></clipPath></defs>${R(410,190,180,220,'#aab4c0','#6a7280',5)}${R(420,200,160,200,'#ffe4a8')}${C(500,300,110,'url(#licht)')}${R(430,330,30,70,'#2e6cb0')}${R(540,330,30,70,'#2e6cb0')}${C(445,326,10,'#2e6cb0')}${C(555,326,10,'#2e6cb0')}
   <g id="gtu" class="tb" style="transform-origin:420px 300px">${R(420,200,160,200,'#f4f6fa','#8a96a4',4)}${C(500,262,26,'#9ad0f0','#8a96a4',4)}${R(556,300,14,8,'#555')}</g>
   ${R(410,396,180,8,'#6a7280')}<g class="tb pl">${sPl(n,440)}</g>
   <g clip-path="url(#gwc)"><g id="gtr" class="tb">${tr}${R(452,396,70,8,'#8a96a4','#4a5058',2)}${L('M334 404L452 332V396','#e67e22',4)}${R(520,396,5,74,'#6a7280')}</g></g>`;
}
function tuer(n,bereit,def){
const dx=((def&&def.tuerX)||500)-500,art=(def&&def.tuerArt)||'drehkreuz';
const arten={drehkreuz:[tuerDreh,'Drehkreuz mit Zahlenschloss'],klappe:[tuerKlappe,'Gepäckklappe mit Zahlenschloss'],glas:[tuerGlas,'Glasschleuse mit Zahlenschloss'],aufzug:[tuerAufzug,'Aufzug mit Zahlenschloss'],gangway:[tuerGang,'Flugzeugtür mit Zahlenschloss']};
const a=arten[art]||arten.drehkreuz;
return`${TSTIL}<g transform="translate(${dx} 0)"><g class="tuer${bereit?' bereit':''}" role="button" tabindex="0" aria-label="${a[1]}">${a[0](n)}</g></g>`;
}
SZENARIEN.flughafen={
name:"Der Flughafen",
symbole:["flugzeug","koffer","weltkugel","ticket","kompass"],
symbolNamen:["Flugzeug","Koffer","Weltkugel","Flugticket","Kompass"],
emblem:`<svg viewBox="0 0 120 90" width="120" height="90" aria-hidden="true"><circle cx="60" cy="45" r="40" fill="#bfe4f8" stroke="#2a4a7a" stroke-width="3"/><use href="#sym-flugzeug" x="34" y="12" width="48" height="48" color="#2e6cb0"/><use href="#sym-weltkugel" x="68" y="42" width="30" height="30" color="#2e7d32"/><use href="#sym-koffer" x="22" y="48" width="28" height="28" color="#e67e22"/></svg>`,
texte:{
einleitung:"Ihr wollt mit eurer Klasse in den Urlaub fliegen. Kurz vor dem Abflug sind alle Durchgänge gesperrt! Die Flughafen-Lotsin hat ein Rätselspiel für euch hinterlassen: Jeder Durchgang hat ein Zahlenschloss. Untersucht die Gegenstände am Flughafen. Hinter jeder gelösten Aufgabe verbirgt sich eine Ziffer. Wenn ihr das Rollfeld erreicht und die Flugzeugtür öffnet, dürft ihr an Bord. Schafft ihr es?",
startKnopf:"Zum Flughafen gehen",
hinweisGeber:"Die Lotsin flüstert:",
richtig:"Richtig gelöst!",
falsch:["Das stimmt leider noch nicht. Versucht es noch einmal!","Die Lotsin schüttelt den Kopf … Prüft eure Antwort!","Fast! Lest die Aufgabe noch einmal ganz genau."],
schlossTitel:"Das Zahlenschloss am Durchgang",
schlossSymbol:"Über jedem Rad ist ein Zeichen aufgedruckt. Stellt unter jedem Zeichen die Ziffer ein, die ihr dafür gefunden habt.",
schlossStelle:"Stellt jede gefundene Ziffer an der richtigen Stelle ein.",
schlossFalsch:"Das Schloss klickt – aber der Durchgang bleibt zu. Überprüft eure Ziffern!",
zeitUmTitel:"Das Flugzeug wartet nicht!",
zeitUm:"Eure Zeit ist abgelaufen. Aber gebt nicht auf – ihr dürft weiterspielen und das Flugzeug trotzdem noch erreichen!",
geschafft:"Ihr habt es geschafft!",
abschluss:"Geschafft! Ihr habt alle Rätsel zum Thema <b>{titel}</b> gelöst und das Flugzeug erreicht. Die Lotsin ist stolz auf euch!"
},
texteDu:{
einleitung:"Du willst mit deiner Klasse in den Urlaub fliegen. Kurz vor dem Abflug sind alle Durchgänge gesperrt! Die Flughafen-Lotsin hat ein Rätselspiel für dich hinterlassen: Jeder Durchgang hat ein Zahlenschloss. Untersuche die Gegenstände am Flughafen. Hinter jeder gelösten Aufgabe verbirgt sich eine Ziffer. Wenn du das Rollfeld erreichst und die Flugzeugtür öffnest, darfst du an Bord. Schaffst du es?",
falsch:["Das stimmt leider noch nicht. Versuche es noch einmal!","Die Lotsin schüttelt den Kopf … Prüfe deine Antwort!","Fast! Lies die Aufgabe noch einmal ganz genau."],
schlossSymbol:"Über jedem Rad ist ein Zeichen aufgedruckt. Stelle unter jedem Zeichen die Ziffer ein, die du dafür gefunden hast.",
schlossStelle:"Stelle jede gefundene Ziffer an der richtigen Stelle ein.",
schlossFalsch:"Das Schloss klickt – aber der Durchgang bleibt zu. Überprüfe deine Ziffern!",
zeitUm:"Deine Zeit ist abgelaufen. Aber gib nicht auf – du darfst weiterspielen und das Flugzeug trotzdem noch erreichen!",
geschafft:"Du hast es geschafft!",
abschluss:"Geschafft! Du hast alle Rätsel zum Thema <b>{titel}</b> gelöst und das Flugzeug erreicht. Die Lotsin ist stolz auf dich!"
},
einfach:{
name:"Der Flughafen",
symbolNamen:["Flugzeug","Koffer","Weltkugel","Flugticket","Kompass"],
texte:{
einleitung:"Ihr wollt mit der Klasse in den Urlaub fliegen. Aber alle Durchgänge sind zu! Die Lotsin hat ein Rätsel-Spiel versteckt. An jedem Durchgang hängt ein Zahlenschloss. Löst die Aufgaben. Für jede richtige Aufgabe bekommt ihr eine Zahl. Geht bis zum Flugzeug. Dann dürft ihr an Bord!",
falsch:["Das stimmt noch nicht. Versucht es noch einmal!","Leider falsch. Schaut noch einmal genau hin!","Fast! Lest die Aufgabe noch einmal."],
schlossTitel:"Das Zahlenschloss am Durchgang",
schlossSymbol:"Über jedem Rad ist ein Zeichen. Stellt unter jedem Zeichen die passende Zahl ein.",
schlossStelle:"Stellt jede Zahl an die richtige Stelle.",
schlossFalsch:"Der Durchgang bleibt zu. Prüft eure Zahlen noch einmal!",
zeitUmTitel:"Das Flugzeug wartet nicht!",
zeitUm:"Die Zeit ist vorbei. Aber ihr dürft weiterspielen!",
abschluss:"Super! Ihr habt alle Aufgaben zum Thema <b>{titel}</b> gelöst. Das Flugzeug fliegt in den Urlaub!"
},
texteDu:{
einleitung:"Du willst mit der Klasse in den Urlaub fliegen. Aber alle Durchgänge sind zu! Die Lotsin hat ein Rätsel-Spiel versteckt. An jedem Durchgang hängt ein Zahlenschloss. Löse die Aufgaben. Für jede richtige Aufgabe bekommst du eine Zahl. Geh bis zum Flugzeug. Dann darfst du an Bord!",
falsch:["Das stimmt noch nicht. Versuche es noch einmal!","Leider falsch. Schau noch einmal genau hin!","Fast! Lies die Aufgabe noch einmal."],
schlossSymbol:"Über jedem Rad ist ein Zeichen. Stelle unter jedem Zeichen die passende Zahl ein.",
schlossStelle:"Stelle jede Zahl an die richtige Stelle.",
schlossFalsch:"Der Durchgang bleibt zu. Prüfe deine Zahlen noch einmal!",
zeitUm:"Die Zeit ist vorbei. Aber du darfst weiterspielen!",
geschafft:"Du hast es geschafft!",
abschluss:"Super! Du hast alle Aufgaben zum Thema <b>{titel}</b> gelöst. Das Flugzeug fliegt in den Urlaub!"
},
raeume:[
{titel:"Die Check-in-Halle",intro:"Die Halle ist groß und hell. An der Tafel stehen viele Städte. Aber das Drehkreuz ist zu. Findet die Zahlen für das Schloss!",introDu:"Die Halle ist groß und hell. An der Tafel stehen viele Städte. Aber das Drehkreuz ist zu. Finde die Zahlen für das Schloss!",
objekte:[{name:"Tafel mit Flügen",fund:"Hinter der Tafel klebt:"},{name:"Waage für Koffer",fund:"An der Waage klebt:"},{name:"Pult mit Stempel",fund:"Auf dem Pult liegt:"},{name:"Koffer mit Bildern",fund:"Im Koffer liegt:"},{name:"Schalter zum Einchecken",fund:"Am Schalter liegt:"}],
infoObjekte:[{name:"Uhren der Welt",fund:"An den Uhren klebt:"},{name:"Säule mit Auskunft",fund:"An der Säule klebt:"},{name:"Ständer mit Fahnen",fund:"An den Fahnen klebt:"}]},
{titel:"Das Gepäckband",intro:"Viele Koffer fahren im Kreis. Das Licht ist kühl. Die Klappe zum Tunnel ist zu. Suche die Zahlen!",
objekte:[{name:"Schild am Band",fund:"Am Schild klebt:"},{name:"Nummer vom Band",fund:"An der Nummer klebt:"},{name:"Koffer mit Zettel",fund:"Im Koffer liegt:"},{name:"Kiste für Verlorenes",fund:"In der Kiste liegt:"},{name:"Wagen für Koffer",fund:"Auf dem Wagen liegt:"}],
infoObjekte:[{name:"Karte vom Wetter",fund:"An der Karte klebt:"},{name:"Tasche zum Reisen",fund:"In der Tasche liegt:"},{name:"Schild mit Regeln",fund:"Am Schild klebt:"}]},
{titel:"Die Sicherheitskontrolle",intro:"Hier ist alles weiß und blau. Die Glastüren sind zu. Löst die Aufgaben, dann gehen sie auf. Findet die Zahlen!",introDu:"Hier ist alles weiß und blau. Die Glastüren sind zu. Löse die Aufgaben, dann gehen sie auf. Finde die Zahlen!",
objekte:[{name:"Tafel für Taschen",fund:"An der Tafel klebt:"},{name:"Gerät zum Durchleuchten",fund:"Am Gerät klebt:"},{name:"Körbe zum Ablegen",fund:"In den Körben liegt:"},{name:"Schilder in Sprachen",fund:"An den Schildern klebt:"},{name:"Schild für Flaschen",fund:"Am Schild klebt:"}],
infoObjekte:[{name:"Karte der Welt",fund:"An der Karte klebt:"},{name:"Bank zum Warten",fund:"Auf der Bank liegt:"},{name:"Uhr zum Stehen",fund:"An der Uhr klebt:"}]},
{titel:"Der Tower",intro:"Von hier oben seht ihr den ganzen Flughafen. Auf den Pulten blinken kleine Lichter. Der Aufzug ist zu. Löst die Aufgaben!",introDu:"Von hier oben siehst du den ganzen Flughafen. Auf den Pulten blinken kleine Lichter. Der Aufzug ist zu. Löse die Aufgaben!",
objekte:[{name:"Plan der Flüge",fund:"Am Plan klebt:"},{name:"Anzeige für Wind",fund:"An der Anzeige klebt:"},{name:"Gerät mit Radar",fund:"Am Radar klebt:"},{name:"Funk",fund:"Am Funk klebt:"},{name:"Fernrohr",fund:"Am Fernrohr klebt:"}],
infoObjekte:[{name:"Tafel der Lotsen",fund:"An der Tafel klebt:"},{name:"Gerät für das Wetter",fund:"Am Gerät klebt:"},{name:"Kompass zum Stellen",fund:"Am Kompass klebt:"}]},
{titel:"Das Rollfeld",intro:"Die Morgensonne scheint. Euer Flugzeug steht bereit. Hier ist das letzte Schloss. Öffnet es!",introDu:"Die Morgensonne scheint. Dein Flugzeug steht bereit. Hier ist das letzte Schloss. Öffne es!",
objekte:[{name:"Schild vom Gate",fund:"Am Schild klebt:"},{name:"Wind-Sack",fund:"Am Sack klebt:"},{name:"Wagen mit Koffern",fund:"Im Wagen liegt:"},{name:"Wagen mit Benzin",fund:"Am Wagen klebt:"},{name:"Kelle zum Winken",fund:"An der Kelle klebt:"}],
infoObjekte:[{name:"Schild mit Städten",fund:"Am Schild klebt:"},{name:"Rad vom Flugzeug",fund:"Am Rad klebt:"},{name:"Hütchen",fund:"Am Hütchen klebt:"}]}
]
},
welt:{w:1600,h:780},
raeume:[
{titel:"Die Check-in-Halle",
intro:"In der hellen Check-in-Halle summt es leise. Auf der großen Tafel stehen viele Städte. Aber das Drehkreuz zum nächsten Bereich ist gesperrt! Findet die Ziffern für das Zahlenschloss!",
introDu:"In der hellen Check-in-Halle summt es leise. Auf der großen Tafel stehen viele Städte. Aber das Drehkreuz zum nächsten Bereich ist gesperrt! Finde die Ziffern für das Zahlenschloss!",
tuerX:1300,tuerArt:"drehkreuz",
hintergrund:()=>`${defs('#d4d0c6','#9a968a','#fff4d0')}${R(0,0,1600,470,'#eef1f4')}${R(0,0,1600,46,'#2e4a7a')}${[150,500,850,1200].map(x=>R(x,46,120,8,'#fff6c8')).join('')}${[0,1,2,3,4,5,6,7].map(k=>R(30+k*200,66,160,74,'#cfe8ff','#8a96a4',5)+L(`M${110+k*200} 66V140`,'#8a96a4',3)).join('')}${R(0,396,1600,74,'#b8c0cc')}${R(0,396,1600,8,'#2e6cb0')}${[90,330,570,810,1050].map(x=>R(x,360,120,36,'#dfe4ea','#8a96a4',2)+R(x+40,336,40,24,'#222')).join('')}${C(800,520,430,'url(#licht)')}${boden(0)}`,
objekte:[
{name:"Abflugtafel",x:700,y:230,wand:true,by:-80,zeichne:abflug,fund:"Hinter der Abflugtafel klebt:"},
{name:"Gepäckwaage",x:700,boden:620,fuss:4,by:-190,zeichne:waage,fund:"An der Gepäckwaage klebt:"},
{name:"Stempel-Pult",x:940,boden:730,fuss:4,by:-132,zeichne:stempel,fund:"Auf dem Stempel-Pult liegt:"},
{name:"Koffer mit Aufklebern",x:450,boden:730,fuss:4,by:-150,zeichne:kofferA,fund:"Im Koffer liegt:"},
{name:"Check-in-Schalter",x:220,boden:590,fuss:4,by:-190,zeichne:schalter,fund:"Am Check-in-Schalter liegt:"}
],
infoObjekte:[{name:"Weltuhr",x:1050,y:250,wand:true,by:-80,zeichne:weltuhr,fund:"An der Weltuhr klebt:"},{name:"Infosäule",x:1020,boden:600,fuss:4,by:-200,zeichne:infosaeule,fund:"An der Infosäule klebt:"},{name:"Fahnenständer",x:1450,boden:740,fuss:4,by:-170,zeichne:fahnen,fund:"An den Fahnen klebt:"}]},
{titel:"Das Gepäckband",
intro:"Am Gepäckband fahren viele Koffer im Kreis. Das Licht ist kühl und grau. Die Gummiklappe zum Tunnel bleibt zu. Irgendwo hier sind die Ziffern für das Schloss versteckt …",
tuerX:400,tuerArt:"klappe",
hintergrund:()=>`${defs('#6a7482','#3a4252','#cfe8ff')}${R(0,0,1600,470,'#7e92a6')}${R(0,0,1600,40,'#4a5668')}${[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14].map(k=>L(`M${k*110} 40V400`,'#6a7e92',3)).join('')}${[120,520,920,1320].map(x=>L(`M${x} 40V80`,'#333',3)+P(`M${x-50} 80H${x+50}L${x+36} 104H${x-36}Z`,'#e8eef4','#333',2)+C(x,110,60,'url(#licht)')).join('')}${R(0,404,1600,50,'#2a2e36')}${R(0,400,1600,6,'#f2c14e')}${R(0,454,1600,16,'#586070')}${[...Array(40)].map((_,k)=>R(k*40,420,24,18,'#3a3e48')).join('')}${[[70,'#c0392b'],[230,'#2e6cb0'],[640,'#2f7a8a'],[780,'#e67e22'],[1150,'#8e44ad'],[1500,'#2e7d32']].map(([x,c])=>R(x,372,64,32,c,'#222',2)+L(`M${x+22} 372V364H${x+42}V372`,'#222',3)).join('')}${boden(1)}`,
objekte:[
{name:"Förderband-Schild",x:800,y:230,wand:true,by:-60,zeichne:bandschild,fund:"Am Förderband-Schild klebt:"},
{name:"Bandnummer-Anzeige",x:1100,y:240,wand:true,by:-70,zeichne:bandnr,fund:"An der Bandnummer-Anzeige klebt:"},
{name:"Koffer mit Anhänger",x:700,boden:620,fuss:4,by:-110,zeichne:kofferB,fund:"Im Koffer liegt:"},
{name:"Fundbüro-Kiste",x:1000,boden:720,fuss:4,by:-125,zeichne:fundkiste,fund:"In der Fundbüro-Kiste liegt:"},
{name:"Rollwagen",x:200,boden:700,fuss:4,by:-125,zeichne:rollwagen,fund:"Auf dem Rollwagen liegt:"}
],
infoObjekte:[{name:"Wetterkarte",x:1380,y:250,wand:true,by:-80,zeichne:wetterkarte,fund:"An der Wetterkarte klebt:"},{name:"Reisetasche",x:440,boden:740,fuss:4,by:-110,zeichne:reisetasche,fund:"In der Reisetasche liegt:"},{name:"Gepäckregel-Aufsteller",x:1200,boden:600,fuss:4,by:-190,zeichne:regelaufst,fund:"Am Aufsteller klebt:"}]},
{titel:"Die Sicherheitskontrolle",
intro:"In der Sicherheitskontrolle ist alles ruhig und weiß-blau. Die gläsernen Türen sind noch zu. Sie gehen auf, wenn ihr die Rätsel löst. Findet die Ziffern!",
introDu:"In der Sicherheitskontrolle ist alles ruhig und weiß-blau. Die gläsernen Türen sind noch zu. Sie gehen auf, wenn du die Rätsel löst. Finde die Ziffern!",
tuerX:900,tuerArt:"glas",
hintergrund:()=>`${defs('#c4d0de','#8696aa','#e8f4ff')}${R(0,0,1600,470,'#f2f6fa')}${R(0,0,1600,40,'#d4dee8')}${[0,1,2,3,4,5,6,7].map(k=>R(40+k*200,12,120,16,'#fff','#9ab',2)).join('')}${[0,1,2,3,4,5,6,7,8].map(k=>L(`M${k*200} 40V400`,'#d4dee8',4)).join('')}${R(0,300,1600,6,'#2e6cb0')}${R(0,396,1600,74,'#dbe6f2')}${R(0,396,1600,8,'#2e6cb0')}${C(900,500,430,'url(#licht)')}${boden(0)}`,
objekte:[
{name:"Handgepäck-Tafel",x:330,y:240,wand:true,by:-90,zeichne:handgep,fund:"An der Handgepäck-Tafel klebt:"},
{name:"Scanner",x:560,boden:610,fuss:4,by:-150,zeichne:scanner,fund:"Am Scanner klebt:"},
{name:"Kontrollkörbe",x:150,boden:720,fuss:4,by:-140,zeichne:koerbe,fund:"In den Kontrollkörben liegt:"},
{name:"Sprachen-Schilder",x:1250,y:240,wand:true,by:-75,zeichne:sprachen,fund:"An den Sprachen-Schildern klebt:"},
{name:"Flüssigkeits-Aufsteller",x:1400,boden:700,fuss:4,by:-190,zeichne:fluessig,fund:"Am Flüssigkeits-Aufsteller klebt:"}
],
infoObjekte:[{name:"Weltkarte",x:620,y:250,wand:true,by:-90,zeichne:weltkarte,fund:"An der Weltkarte klebt:"},{name:"Wartebank",x:1050,boden:700,fuss:4,by:-135,zeichne:wartebank,fund:"Auf der Wartebank liegt:"},{name:"Standuhr",x:400,boden:640,fuss:4,by:-222,zeichne:standuhr,fund:"An der Standuhr klebt:"}]},
{titel:"Der Tower",
intro:"Im Tower seht ihr über den ganzen Flughafen. Auf den Pulten blinken kleine Lämpchen. Der Aufzug zum Rollfeld ist gesperrt. Löst die Aufgaben, um ihn zu öffnen!",
introDu:"Im Tower siehst du über den ganzen Flughafen. Auf den Pulten blinken kleine Lämpchen. Der Aufzug zum Rollfeld ist gesperrt. Löse die Aufgaben, um ihn zu öffnen!",
tuerX:600,tuerArt:"aufzug",
hintergrund:()=>`${defs('#2a3040','#12161e','#7ab0e0')}${R(0,0,1600,470,'#232a3a')}${R(40,20,1520,195,'url(#himmel)')}${P('M40 160Q400 140 800 156T1560 150V215H40Z','#6a8a6a')}${P('M300 215L700 160H900L1300 215Z','#4a4e58')}${L('M800 212V164M780 212L836 164','#fff',3)}${U('flugzeug',1100,70,34,'#fff')}${U('flugzeug',360,110,26,'#fff')}${[0,1,2,3,4,5,6,7,8].map(k=>R(34+k*190,16,16,204,'#12161e')).join('')}${R(0,214,1600,14,'#12161e')}${[...Array(40)].map((_,k)=>C(20+k*40,234,3,['#2ecc71','#f2c14e','#e74c3c','#3498db'][k%4])).join('')}${C(600,420,420,'url(#licht)')}${boden(1)}`,
objekte:[
{name:"Flugplan",x:1000,y:290,wand:true,by:-80,zeichne:flugplan,fund:"Am Flugplan klebt:"},
{name:"Windsack-Anzeige",x:250,y:290,wand:true,by:-80,zeichne:windanz,fund:"An der Windsack-Anzeige klebt:"},
{name:"Radar",x:850,boden:600,fuss:4,by:-180,zeichne:radar,fund:"Am Radar klebt:"},
{name:"Funkgerät",x:1150,boden:700,fuss:4,by:-150,zeichne:funk,fund:"Am Funkgerät klebt:"},
{name:"Fernglas",x:150,boden:700,fuss:4,by:-150,zeichne:fernglas,fund:"Am Fernglas klebt:"}
],
infoObjekte:[{name:"Lotsen-Tafel",x:1300,y:290,wand:true,by:-85,zeichne:lotsentafel,fund:"An der Lotsen-Tafel klebt:"},{name:"Wetterstation",x:1450,boden:620,fuss:4,by:-190,zeichne:wetterstation,fund:"An der Wetterstation klebt:"},{name:"Kompass",x:380,boden:620,fuss:4,by:-150,zeichne:kompass,fund:"Am Kompass klebt:"}]},
{titel:"Das Rollfeld",
intro:"Auf dem Rollfeld scheint die Morgensonne. Euer Flugzeug steht bereit, aber die Treppe ist noch nicht da. Hier ist das letzte Schloss – öffnet es!",
introDu:"Auf dem Rollfeld scheint die Morgensonne. Dein Flugzeug steht bereit, aber die Treppe ist noch nicht da. Hier ist das letzte Schloss – öffne es!",
tuerX:1100,tuerArt:"gangway",
hintergrund:()=>`${defs('#6a6e76','#3a3e46','#fff0c0')}${R(0,0,1600,470,'url(#himmel)')}${C(250,230,200,'url(#licht)')}${C(250,230,40,'#fff6c8')}${E(1000,100,140,24,'#fff')}${E(1150,84,90,18,'#fff')}${E(420,80,110,20,'#fff')}${R(0,420,1600,50,'#8a9a8a')}${R(600,40,60,92,'#cfd6de','#8a96a4',3)}${R(590,20,80,30,'#9ad0f0','#58606e',3)}${R(0,150,720,320,'#cfd6de','#8a96a4',4)}${R(0,130,740,26,'#58606e')}${R(0,176,720,12,'#2e6cb0')}${[0,1,2,3,4,5,6].map(k=>R(20+k*100,360,80,60,'#9ad0f0','#58606e',3)).join('')}${P('M780 200L800 60L880 60L900 190Z','#2e6cb0')}${P('M1180 400L1520 440L1500 456L1160 440Z','#cfd6de','#8a96a4',3)}${E(1400,450,44,26,'#aab4c0','#6a7280',3)}<rect x="740" y="170" width="870" height="290" rx="130" fill="#f4f6fa" stroke="#aab4c0" stroke-width="4"/>${R(800,296,800,10,'#2e6cb0')}${[0,1,2,3,4,5,6,7,8,9,10,11].map(k=>800+k*64).filter(x=>x<980||x>1220).map(x=>C(x,236,16,'#9ad0f0','#8a96a4',3)).join('')}${boden(2)}`,
objekte:[
{name:"Gate-Schild",x:250,y:250,wand:true,by:-66,zeichne:gate,fund:"Am Gate-Schild klebt:"},
{name:"Windsack",x:750,boden:600,fuss:4,by:-220,zeichne:windsack,fund:"Am Windsack klebt:"},
{name:"Gepäckwagen",x:150,boden:700,fuss:4,by:-110,zeichne:gepwagen,fund:"Im Gepäckwagen liegt:"},
{name:"Tankwagen",x:1480,boden:600,fuss:4,by:-125,zeichne:tankwagen,fund:"Am Tankwagen klebt:"},
{name:"Lotsen-Kelle",x:980,boden:740,fuss:4,by:-180,zeichne:kelle,fund:"An der Lotsen-Kelle klebt:"}
],
infoObjekte:[{name:"Städte-Tafel",x:520,y:250,wand:true,by:-80,zeichne:staedte,fund:"An der Städte-Tafel klebt:"},{name:"Flugzeug-Rad",x:1250,boden:700,fuss:4,by:-175,zeichne:rad,fund:"Am Flugzeug-Rad klebt:"},{name:"Leitkegel",x:600,boden:740,fuss:4,by:-110,zeichne:kegel,fund:"Am Leitkegel klebt:"}]}
],
tuer,
vignette:`<rect width="1000" height="600" fill="url(#vig)" pointer-events="none"/>`,
ausgang:()=>`<defs><linearGradient id="himmelA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2e6cc0"/><stop offset=".6" stop-color="#8cc4f0"/><stop offset="1" stop-color="#e8f4ff"/></linearGradient></defs>
   <rect width="1000" height="600" fill="#e8e4da"/><rect x="0" y="0" width="1000" height="70" fill="#d4d0c6"/>
   <g clip-path="url(#fenster)"><clipPath id="fenster"><path d="M260 100H740Q880 100 880 240V360Q880 500 740 500H260Q120 500 120 360V240Q120 100 260 100Z"/></clipPath>
   <rect width="1000" height="600" fill="url(#himmelA)"/><circle cx="700" cy="230" r="90" fill="#fff6c8" opacity=".45"/><circle cx="700" cy="230" r="42" fill="#fff6c8"/>
   ${[[200,440,110,34],[360,470,130,36],[540,450,120,34],[720,480,140,38],[860,440,100,32],[120,490,100,30]].map(([x,y,a,b])=>E(x,y,a,b,'#fff')).join('')}
   <path d="M120 430L520 360L560 372L120 500Z" fill="#cfd6de" stroke="#8a96a4" stroke-width="3"/><path d="M500 363L560 372L520 360Z" fill="#c0392b"/></g>
   <path d="M0 0H1000V600H0Z M260 100H740Q880 100 880 240V360Q880 500 740 500H260Q120 500 120 360V240Q120 100 260 100Z" fill="#e8e4da" fill-rule="evenodd"/><path d="M260 100H740Q880 100 880 240V360Q880 500 740 500H260Q120 500 120 360V240Q120 100 260 100Z" stroke="#9a968a" stroke-width="14" fill="none"/>
   <rect x="0" y="540" width="1000" height="60" fill="#2e4a7a"/>
   ${[[240,'#e74c3c'],[400,'#2e86c1'],[580,'#2ecc71'],[740,'#f2c14e']].map(([x,c],k)=>`<g transform="translate(${x} 600)">${R(-9,-40,18,40,c)}${C(0,-50,10,'#f0c8a0')}${P('M-10 -54Q0 -68 10 -54Z',k%2?'#4a2a10':'#2a2a2a')}${L(k%2?'M-9 -34L-20 -60M9 -34L20 -56':'M-9 -34L-18 -52M9 -34L22 -62','#f0c8a0',4)}</g>`).join('')}${U('flugzeug',470,20,60,'#2e6cb0')}`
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
   DER FLUGHAFEN in 3D: gemeinsame Bausteine für alle fünf Räume und das Schlussbild.
   Je Raum eine Datei flughafen-raum<n>.js, die sich in RAEUME3D.flughafen[n-1] einträgt.
   Global aus helfer3d.js: box, ball, walze, kegel, rohr, ring, strich, gruppe, teil, verschmelze, bild, schein, leuchtBild, mat, basis, GEO, V,
   zufall, textSprite, laeufer, katze, maeuschen, flacker, ausgang.
   Kindgerecht: keine echten Fluggesellschaften, keine Logos, keine Waffen (auch nicht im Scanner-Bild).
   =================================================================== */
RAEUME3D.flughafen = [];
(function(){
/* Zwei neue Gegenstände je Raum (Nummer 9 und 10), damit bis zu 5 Rätsel mit je einer Wissenskarte gehen.
   [Name, Fundtext, leichter Name, leichter Fundtext] */
const NEU=[
  [['Check-in-Automat','Am Check-in-Automaten klebt:','Automat zum Einchecken','Am Automaten klebt:'],['Prospektständer','Im Prospektständer steckt:','Ständer mit Heften','Im Ständer steckt:']],
  [['Sperrgepäck-Ausgabe','An der Sperrgepäck-Ausgabe hängt:','Ausgabe für große Sachen','An der Ausgabe hängt:'],['Schließfächer','Im Schließfach liegt:','Fächer zum Abschließen','Im Fach liegt:']],
  [['Kontrollbogen','Am Kontrollbogen klebt:','Bogen zum Durchgehen','Am Bogen klebt:'],['Spürhund-Platz','Am Spürhund-Platz liegt:','Platz für den Spürhund','Beim Hund liegt:']],
  [['Vorfeld-Bildschirme','An den Bildschirmen klebt:','Bildschirme vom Vorfeld','An den Bildschirmen klebt:'],['Befeuerungs-Pult','Am Pult für die Lichter klebt:','Pult für die Lichter','Am Pult klebt:']],
  [['Gepäckförderwagen','Am Gepäckförderwagen hängt:','Wagen mit Band','Am Wagen hängt:'],['Catering-Hubwagen','Am Catering-Hubwagen hängt:','Wagen mit Essen','Am Wagen hängt:']]
];
const SZ3=SZENARIEN.flughafen;
NEU.forEach((paar,r)=>paar.forEach(n=>{ SZ3.raeume[r].infoObjekte.push({ name:n[0], fund:n[1] }); if(SZ3.einfach) SZ3.einfach.raeume[r].infoObjekte.push({ name:n[2], fund:n[3] }); }));
})();

const FH = (function(){
const HOLZ=0xa8743a, HOLZ2=0x7a5028, HOLZ3=0x4a2a10, HELLHOLZ=0xd8aa70, LAUB=0x4f9a38, LAUB2=0x72b844, LAUB3=0x367830, TANNE=0x2f6a3a, TANNE2=0x3f8248, RINDE=0x6e4a2a, STEIN=0xa8a296, STEIN2=0x7e786c, MOOS=0x6a9a34, MOOS2=0x8cba48,
  ROT=0xd83a2a, GRUEN=0x3a9a4a, DUNKELGRUEN=0x1f5a30, BLAU=0x1a5ab0, HELLBLAU=0x6aa8e0, DUNKELBLAU=0x16325e, GELB=0xf2c14e, NEON=0xd8f030, ORANGE=0xf28a1a, BRAUN=0xb8742a, PAPPE=0xc8945a, CREME=0xf4ecd6, WEISS=0xfaf8f2, SCHWARZ=0x1c1814, GOLD=0xe8b830, METALL=0xc8ccd4, METALL2=0x6a7078, DUNKEL=0x3a3a40;
const HAUT=0xf0c098, HAUT2=0xd89868;
/* Farben des Flughafens: Flughafenblau, Signalgelb (Warnweste), Glas, Teppich */
const MINT=0x8ad8c4, TUERKIS=0x2fa3a8, KITTEL=0xf6f8fa, ROSA=0xf2a0b4, LILA=0xa07ad0, HIMMEL=0x9ad0f0, FBLAU=0x1d4e9a, WESTE=0xe8f020, GLAS=0x9ccfe8, ASPHALT=0x4a4c52;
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
    for(let i=0;i<120;i++){ g.fillStyle='rgba(224,186,80,.7)'; g.fillRect(zufall()*500,zufall()*500,2+zufall()*10,2); } });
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
  sc.background=new THREE.Color(0x14100c);
  sc.add(new THREE.HemisphereLight(opt.himmelLicht||0xfff0d6,opt.grund||0x54402a,opt.staerke||.76));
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
  const aussen=new THREE.Mesh(new THREE.PlaneGeometry(160,160),basis(0x241c14)); aussen.rotation.x=-Math.PI/2; aussen.position.y=-.06; sc.add(aussen);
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
/* Fliesen (n x n je Kachel). grund = [r,g,b] */
function fliesenBild(grund,fuge,n){
  const G=grund||[226,230,234], N=n||4, s=512/N;
  return bild(512,512,(g)=>{ g.fillStyle=fuge||'#9aa4ac'; g.fillRect(0,0,512,512);
    for(let r=0;r<N;r++) for(let c=0;c<N;c++){ const v=Math.floor(zufall()*14)-7; g.fillStyle='rgb('+(G[0]+v)+','+(G[1]+v)+','+(G[2]+v)+')'; g.fillRect(c*s+3,r*s+3,s-6,s-6); g.fillStyle='rgba(255,255,255,.22)'; g.fillRect(c*s+8,r*s+8,s*.5,5); } });
}
/* Ziegelwand. grund = [r,g,b] */
function ziegelBild(grund,fuge){
  const G=grund||[176,88,58];
  return bild(512,512,(g)=>{ g.fillStyle=fuge||'#d8c8b0'; g.fillRect(0,0,512,512);
    for(let r=0;r<12;r++){ for(let s=-1;s<6;s++){ const x=s*102.4+(r%2)*51.2, v=((r*7+((s+6)%5)*13)%25)-12; g.fillStyle='rgb('+(G[0]+v)+','+(G[1]+v)+','+(G[2]+v)+')'; g.fillRect(x+3,r*42.67+3,97,37); } } });
}
/* glatter, leicht fleckiger Putz. grund = CSS-Farbe */
function putzBild(grund){
  return kornBild(grund||'#f0dcb0',['rgba(255,255,255,.16)','rgba(120,90,50,.07)']);
}
/* ---------- Pflanzen (Deko; Hindernis immer selbst setzen) ---------- */
let KUGEL_MITTEL=null;
/* Deko-Kugeln mit weniger Dreiecken, dann verschmelzen */
function sparsam(g){ const k=KUGEL_MITTEL||(KUGEL_MITTEL=new THREE.SphereGeometry(1,10,7)); g.traverse(m=>{ if(m.isMesh && m.geometry===GEO.sph) m.geometry=k; }); verschmelze(g); return g; }
/* Tanne, Fuß bei y=0, Höhe etwa h */
function tanne(par,x,z,h,farbe){
  const g=gruppe(par,x,0,z), c=farbe||TANNE; walze(g,h*.06,h*.3,RINDE,0,h*.15,0);
  [[.34,.38,.38],[.27,.34,.58],[.2,.3,.76],[.12,.24,.9]].forEach((e,i)=>kegel(g,h*e[0],h*e[1],i%2?TANNE2:c,0,h*e[2],0));
  verschmelze(g); return g;
}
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
/* Farn: Büschel gefiederter Wedel */
function farn(par,x,z,gr){
  const g=gruppe(par,x,0,z); g.scale.setScalar(gr||1);
  for(let i=0;i<7;i++){ const w=gruppe(g,0,0,0); w.rotation.y=i*.9+zufall()*.3;
    strich(w,[0,.04,0],[.4,.5,0],.022,LAUB3); strich(w,[.4,.5,0],[.82,.42,0],.016,LAUB3);
    for(let j=0;j<5;j++){ const u=.18+j*.15, px=u*.95, py=u<.45?.06+u*1.05:.53-(u-.45)*.25; ball(w,.14*(1-j*.13),i%2?LAUB2:LAUB,px,py,0,.55,.12,1.25); } }
  return sparsam(g);
}
/* runder Fels mit Moosflecken */
function stein(par,x,z,r,moos){
  const g=gruppe(par,x,0,z); ball(g,r,STEIN,0,r*.4,0,1.15,.7,1); ball(g,r*.6,STEIN2,r*.7,r*.22,r*.35,1,.65,1);
  if(moos!==false) { ball(g,r*.62,MOOS,-r*.15,r*.9,0,1.15,.28,.95); ball(g,r*.3,MOOS2,r*.35,r*.82,r*.3,1,.35,1); }
  return sparsam(g);
}
/* viele Grashalme und Blümchen im Rechteck, frei(x,z) darf Stellen ausschließen */
function wiesenschmuck(par,x1,x2,z1,z2,nGras,nBlumen,frei){
  const G=[], B=[];
  for(let i=0;i<nGras;i++){ const x=x1+zufall()*(x2-x1), z=z1+zufall()*(z2-z1); if(frei&&!frei(x,z)) continue; G.push([x,.09,z,.04,.18+zufall()*.1,.04,[LAUB,LAUB2,LAUB3,MOOS2][i%4],0,(zufall()-.5)*.5,(zufall()-.5)*.5]); }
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
/* Schmetterling, flattert um (x,y,z) */
function falter(k,x,y,z,farbe,phase,weit){
  const g=gruppe(k.scene,x,y,z); g.userData.lebendig=true; walze(g,.025,.24,SCHWARZ,0,0,0).rotation.z=Math.PI/2;
  const F=[-1,1].map(v=>{ const f=gruppe(g,0,0,0); ball(f,.14,farbe,.05,0,v*.14,1,.12,1.1); ball(f,.1,farbe,-.1,0,v*.11,1,.12,1.1); ball(f,.04,WEISS,.07,.02,v*.19,1,.2,1); return f; });
  const p=phase||0, w=weit||1.6;
  k.anim.push(t=>{ const u=t*.5+p; g.position.set(x+Math.sin(u)*w,y+Math.sin(u*2.7)*.35,z+Math.sin(u*1.6+p)*w*.6); g.rotation.y=Math.atan2(-Math.cos(u*1.6+p)*w*.96,Math.cos(u)*w); F.forEach((f,i)=>f.rotation.x=(i?-1:1)*(.25+Math.abs(Math.sin(t*11+p))*.9)); });
  return g;
}
/* Außenraum (Markt, Hof): Licht, Himmel-Boden (Raster 280), Rückgabe der Szene. opt: bodenFarbe, punkte, himmelLicht, grund, staerke, sonne, sonneStaerke */
function freiluft(k,opt){
  opt=opt||{}; const sc=k.scene;
  sc.add(new THREE.HemisphereLight(opt.himmelLicht||0xeaf6ff,opt.grund||0x5a6a40,opt.staerke||.76));
  const sonne=new THREE.DirectionalLight(opt.sonne||0xfff0cc,opt.sonneStaerke===undefined?.5:opt.sonneStaerke); sonne.position.set(-8,26,11); sonne.castShadow=true; sonne.shadow.mapSize.set(2048,2048);
  const c=sonne.shadow.camera; c.left=-23; c.right=23; c.top=20; c.bottom=-20; c.near=1; c.far=60; sonne.shadow.bias=-.001; sc.add(sonne);
  if(opt.boden!==false){ const t=kornBild(opt.bodenFarbe||'#6c9c42',opt.punkte||['rgba(176,214,96,.5)','rgba(50,90,28,.42)','rgba(130,90,50,.28)'],true); t.wrapS=t.wrapT=THREE.RepeatWrapping; t.repeat.set(280/9,280/9);
    const m=new THREE.Mesh(new THREE.PlaneGeometry(280,280),new THREE.MeshLambertMaterial({map:t})); m.rotation.x=-Math.PI/2; m.position.y=-.012; m.receiveShadow=true; sc.add(m); }
  return sc;
}
/* Grundfigur. o: { gr, kleid (Farbe), rock (true: langer Rock statt Beine), hose, schuh, haar (null = ohne), haut }.
   Rückgabe { g, rumpf, kopf, armL, armR }; Arme drehen mit rotation.z (seitlich heben) und rotation.x (nach vorn: negativ) */
function mensch(par,x,z,dreh,o){
  o=o||{}; const K=o.kleid===undefined?BLAU:o.kleid, H=o.haut||HAUT, g=gruppe(par,x,0,z); g.rotation.y=dreh||0; g.scale.setScalar(o.gr||1); g.userData.lebendig=true;
  const rumpf=gruppe(g,0,0,0), r=gruppe(rumpf,0,0,0);
  if(o.rock){ rohr(r,.24,.5,.95,K,0,.52,0,16); [-1,1].forEach(v=>ball(r,.12,o.schuh||HOLZ3,v*.18,.08,.34,1,.7,1.5)); }
  else [-1,1].forEach(v=>{ walze(r,.12,.76,o.hose||HOLZ2,v*.17,.48,0); ball(r,.15,o.schuh||HOLZ3,v*.17,.11,.08,1,.75,1.55); });
  rohr(r,.23,.31,.62,K,0,1.14,0,14); ball(r,.23,K,0,1.43,0,1,.6,1);
  verschmelze(r);
  const kopf=gruppe(rumpf,0,1.8,0), k2=gruppe(kopf,0,0,0);
  ball(k2,.3,H,0,0,0); ball(k2,.065,HAUT2,0,-.04,.3);
  [-1,1].forEach(v=>{ ball(k2,.04,SCHWARZ,v*.11,.05,.275); ball(k2,.055,0xe89080,v*.18,-.08,.23,1,.7,.5); ball(k2,.07,H,v*.3,0,0,.6,1,.8); });
  const mund=ring(k2,.08,.016,0x8a3020,0,-.09,.278,Math.PI); mund.rotation.z=Math.PI;
  if(o.haar!==null){ const h=o.haar===undefined?HOLZ2:o.haar; ball(k2,.31,h,0,.07,-.05,1.02,.98,1); }
  verschmelze(k2);
  const arme=[-1,1].map(v=>{ const a=gruppe(rumpf,v*.3,1.4,0), a2=gruppe(a,0,0,0); strich(a2,[0,0,0],[v*.14,-.52,.02],.085,K); ball(a2,.095,H,v*.16,-.6,.02); verschmelze(a2); return a; });
  return { g, rumpf, kopf, armL:arme[0], armR:arme[1] };
}
/* Regalgestell, Fuß bei y=0, Vorderseite +z. o: { b, h, t, boeden, farbe, ware: (g,breite,ebene,y)=>{} stellt Waren auf jeden Boden } */
function regal(par,x,z,dreh,o){
  o=o||{}; const b=o.b||3, h=o.h||2.6, t=o.t||.7, n=o.boeden||3, c=o.farbe===undefined?METALL:o.farbe, g=gruppe(par,x,0,z); g.rotation.y=dreh||0;
  [-1,1].forEach(v=>[-1,1].forEach(w=>box(g,.1,h,.1,METALL2,v*(b/2-.05),h/2,w*(t/2-.05))));
  box(g,b,h,.05,c,0,h/2,-t/2+.02);
  for(let i=0;i<n;i++){ const y=.25+i*(h-.35)/n; box(g,b,.08,t,c,0,y,0); if(o.ware) o.ware(g,b,i,y+.05); }
  box(g,b,.08,t,c,0,h,0); return g;
}
/* Warenreihe für regal(): Dosen, Flaschen, Schachteln, Gläser. art: 'dose','flasche','packung','glas' */
function warenreihe(g,breite,y,art,z){
  const F=[ROT,BLAU,GELB,GRUEN,ORANGE,WEISS,0x9a5ac0];
  const s=art==='packung'?.36:.28; for(let x=-breite/2+.25;x<breite/2-.18;x+=s){ const c=F[Math.floor(zufall()*F.length)], zz=z||0;
    if(art==='flasche'){ walze(g,.09,.36,c,x,y+.18,zz); walze(g,.035,.14,c,x,y+.42,zz); walze(g,.045,.04,WEISS,x,y+.5,zz); }
    else if(art==='packung'){ const h=.36+zufall()*.16; box(g,.28,h,.22,c,x,y+h/2,zz); box(g,.2,.12,.02,WEISS,x,y+h*.55,zz+.115); }
    else if(art==='glas'){ walze(g,.11,.26,c,x,y+.13,zz); walze(g,.095,.06,METALL,x,y+.29,zz); }
    else { walze(g,.11,.3,c,x,y+.15,zz); walze(g,.115,.09,WEISS,x,y+.15,zz); walze(g,.11,.03,METALL,x,y+.315,zz); } }
}
/* Pappkarton, Boden bei y */
function karton(par,x,y,z,b,h,t,dreh){
  const g=gruppe(par,x,y,z); g.rotation.y=dreh||0; box(g,b,h,t,PAPPE,0,h/2,0); box(g,b*.16,.02,t+.01,0xe8cc98,0,h+.005,0); box(g,b*.16,h*.3,.02,0xe8cc98,0,h*.85,t/2+.005); box(g,b*.3,h*.2,.02,WEISS,-b*.22,h*.35,t/2+.006); return g;
}
/* Stadthaus als Hintergrund, Fuß bei y=0, Vorderseite +z. Hindernis selbst setzen. */
function haus(par,x,z,b,h,farbe,dach,dreh,licht){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh||0; const t=3, c=farbe===undefined?0xe8b878:farbe, d=dach===undefined?0xb04a30:dach;
  box(g,b,h,t,c,0,h/2,0); const s=b*.32, w=Math.atan2(s,b/2), l=Math.hypot(s,b/2);
  for(let i=0;i<6;i++){ const u=(i+.5)/6; box(g,b*(1-u),s/6+.02,t-.1,c,0,h+u*s,0); }
  [-1,1].forEach(v=>{ box(g,l+.3,.18,t+.4,d,v*b/4,h+s/2+.08,0).rotation.z=-v*w; });
  const n=Math.max(1,Math.round(b/1.8)), e=Math.max(1,Math.floor((h-1.6)/1.4));
  for(let i=0;i<n;i++) for(let j=0;j<e;j++){ const px=-b/2+(i+.5)*b/n, py=2.1+j*1.4; box(g,.75,.9,.08,WEISS,px,py,t/2); box(g,.6,.75,.1,licht&&(i+j)%2?0xffe08a:0x6a98c0,px,py,t/2+.01); box(g,.05,.75,.12,WEISS,px,py,t/2+.01); }
  box(g,.9,1.35,.1,HOLZ2,-b*.2,.68,t/2); box(g,b*.3,.8,.1,0x8ac8e8,b*.2,.75,t/2);
  verschmelze(g); return g;
}
/* hängende Deckenlampe (Schirm mit leuchtender Scheibe), Mitte bei (x,y,z) */
function lampe(par,x,y,z,farbe,kabel){
  const g=gruppe(par,x,y,z); walze(g,.025,kabel||1.2,DUNKEL,0,(kabel||1.2)/2+.15,0); rohr(g,.18,.55,.34,farbe===undefined?DUNKELGRUEN:farbe,0,0,0,16,true); walze(g,.34,.05,mat(0xfff2c0,{emissive:0xc8a850}),0,-.14,0); return g;
}
/* Topfpflanze, Fuß bei y */
function topfblume(par,x,y,z,farbe,gr){
  const g=gruppe(par,x,y,z); g.scale.setScalar(gr||1); rohr(g,.2,.14,.3,0xc8683a,0,.15,0,10); ball(g,.17,LAUB,0,.38,0,1.1,.8,1.1);
  for(let i=0;i<6;i++){ const a=i*1.1, px=Math.cos(a)*.14*(i?1:0), pz=Math.sin(a)*.14*(i?1:0); strich(g,[px*.4,.35,pz*.4],[px,.55+(i%3)*.06,pz],.014,LAUB3); ball(g,.065,farbe===undefined?[ROT,GELB,0xf07a9a][i%3]:farbe,px,.57+(i%3)*.06,pz); }
  return g;
}
/* ---------- Menschen am Flughafen ---------- */
/* Mensch. o: { gr, farbe, hose, haar, haut, rock, kappe (Farbe, Haube), kittel (Farbe: langer offener Kittel), ruhig, winkt (true), phase }.
   Rückgabe wie mensch(): { g, rumpf, kopf, armL, armR } */
function person(k,par,x,z,dreh,o){
  o=o||{}; const f=mensch(par,x,z,dreh,{ gr:o.gr, kleid:o.farbe===undefined?HELLBLAU:o.farbe, rock:o.rock, hose:o.hose===undefined?0x3b4a6b:o.hose, haar:o.haar, haut:o.haut, schuh:o.schuh });
  if(o.kittel!==undefined){ const w=gruppe(f.rumpf,0,0,0); rohr(w,.26,.37,.95,o.kittel,0,1.0,0,14); [-1,1].forEach(v=>box(w,.08,.62,.03,o.kittel,v*.1,1.2,.27)); [-1,1].forEach(v=>box(w,.15,.12,.03,o.kittel,v*.2,.78,.33)); verschmelze(w); }
  if(o.kappe!==undefined){ const h=gruppe(f.kopf,0,0,0); ball(h,.32,o.kappe,0,.12,-.03,1.03,.62,1.03); verschmelze(h); }
  if(!o.ruhig&&k){ const p=o.phase||0; k.anim.push(t=>{ f.kopf.rotation.y=Math.sin(t*.8+p)*.3; if(o.winkt){ f.armR.rotation.z=2.3+Math.sin(t*6+p)*.4; } else f.armR.rotation.x=-.35+Math.sin(t*2+p)*.25; }); }
  return f;
}
/* Kind (kleine Figur). o wie person() */
function kind(k,par,x,z,dreh,o){
  o=Object.assign({ gr:.68, farbe:[ROSA,GELB,HELLBLAU,LAUB2,ORANGE,LILA][Math.floor(zufall()*6)] },o||{});
  const f=person(k,par,x,z,dreh,o);
  return f;
}/* Rollkoffer, aufrecht, Rollen bei y, Vorderseite +z, etwa 0,75 hoch (gr 1). griff: true zeigt den ausgezogenen Teleskopgriff */
function rollkoffer(par,x,y,z,dreh,farbe,gr,griff){
  const g=gruppe(par,x,y,z); g.rotation.y=dreh||0; g.scale.setScalar(gr||1); const c=farbe===undefined?ROT:farbe;
  box(g,.48,.62,.26,c,0,.41,0); [-.12,0,.12].forEach(v=>box(g,.04,.58,.28,c,v,.41,0)); box(g,.5,.04,.28,DUNKEL,0,.73,0);
  box(g,.14,.04,.05,DUNKEL,0,.76,0); [-1,1].forEach(v=>{ ball(g,.045,SCHWARZ,v*.19,.045,-.1); ball(g,.045,SCHWARZ,v*.19,.045,.1); });
  if(griff!==false){ [-1,1].forEach(v=>walze(g,.015,.5,METALL,v*.09,.98,-.1)); box(g,.24,.04,.05,DUNKEL,0,1.24,-.1); }
  return g;
}
/* Koffer liegend (auf einem Band), Unterseite bei y, Länge entlang x. Rückgabe Gruppe */
function kofferFlach(par,x,y,z,dreh,farbe,gr){
  const g=gruppe(par,x,y,z); g.rotation.y=dreh||0; g.scale.setScalar(gr||1); const c=farbe===undefined?BLAU:farbe;
  box(g,.7,.26,.48,c,0,.13,0); [-.18,0,.18].forEach(v=>box(g,.04,.28,.5,c,v,.13,0)); box(g,.2,.05,.06,DUNKEL,0,.2,.27); box(g,.72,.03,.5,DUNKEL,0,.27,0);
  return g;
}
/* Reisende oder Reisender mit Rollkoffer an der rechten Hand. o wie person(), dazu koffer (Farbe). Rückgabe wie person() plus koffer */
function reisende(k,par,x,z,dreh,o){
  o=o||{}; const f=person(k,par,x,z,dreh,Object.assign({ ruhig:true },o));
  const kf=rollkoffer(f.g,.42,0,-.5,0,o.koffer===undefined?[ROT,BLAU,GELB,0x6a3a9a,GRUEN,ORANGE][Math.floor(zufall()*6)]:o.koffer,.95,true);
  f.armR.rotation.z=-.15; f.armR.rotation.x=.25; f.koffer=kf;
  if(!o.ruhig&&k){ const p=o.phase||0; k.anim.push(t=>{ f.kopf.rotation.y=Math.sin(t*.8+p)*.25; }); }
  return f;
}
/* Pilotin oder Pilot: dunkelblaue Uniform, Mütze mit goldenem Band, goldene Streifen am Ärmel. o wie person() */
function pilot(k,par,x,z,dreh,o){
  const f=person(k,par,x,z,dreh,Object.assign({ farbe:0x1c2a4a, hose:0x1c2a4a, schuh:SCHWARZ },o||{}));
  const s=gruppe(f.rumpf,0,0,0); box(s,.16,.36,.03,WEISS,0,1.28,.29); box(s,.06,.3,.03,0x1c2a4a,0,1.24,.3); box(s,.12,.05,.02,GOLD,.17,1.4,.28);
  verschmelze(s);
  const m=gruppe(f.kopf,0,0,0); walze(m,.33,.16,0x1c2a4a,0,.3,0); walze(m,.335,.05,GOLD,0,.24,0); box(m,.36,.04,.2,SCHWARZ,0,.22,.3); ball(m,.05,GOLD,0,.32,.32); verschmelze(m);
  [f.armL,f.armR].forEach((a,i)=>{ const st=gruppe(a,0,0,0); ring(st,.09,.016,GOLD,(i?1:-1)*.15,-.5,.02).rotation.x=Math.PI/2; });
  return f;
}
/* Bodenpersonal: Arbeitskleidung mit gelber Warnweste (zwei silberne Streifen), Gehörschutz auf Wunsch (o.ohren). o wie person() */
function personal(k,par,x,z,dreh,o){
  o=o||{}; const f=person(k,par,x,z,dreh,Object.assign({ farbe:0x2a3a5a, hose:0x2a3a5a, schuh:SCHWARZ },o));
  const w=gruppe(f.rumpf,0,0,0); rohr(w,.25,.33,.5,WESTE,0,1.18,0,14); [1.05,1.25].forEach(y=>rohr(w,.262+(1.25-y)*.13,.27+(1.25-y)*.13,.05,0xd8dce0,0,y,0,14)); verschmelze(w);
  if(o.ohren){ const h=gruppe(f.kopf,0,0,0); ring(h,.32,.03,o.ohren===true?ORANGE:o.ohren,0,.05,0,Math.PI); [-1,1].forEach(v=>walze(h,.1,.1,o.ohren===true?ORANGE:o.ohren,v*.32,0,0).rotation.z=Math.PI/2); verschmelze(h); }
  return f;
}
/* Kopfhörer mit Mikrofon (Fluglotsin, Fluglotse, Check-in), an den Kopf einer Figur hängen */
function headset(f,farbe){
  const h=gruppe(f.kopf,0,0,0), c=farbe===undefined?DUNKEL:farbe; ring(h,.31,.022,c,0,.04,0,Math.PI);
  [-1,1].forEach(v=>walze(h,.08,.06,c,v*.31,0,0).rotation.z=Math.PI/2); strich(h,[.32,-.04,0],[.12,-.16,.26],.012,c); ball(h,.03,c,.12,-.16,.26); verschmelze(h); return h;
}
/* Wartebank: Reihe aus n Schalensitzen auf einem Metallholm, Sitzfläche bei y .46, Vorderseite +z, Breite n*.62. Hindernis selbst setzen */
function sitzreihe(par,x,z,dreh,n,farbe){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh||0; const c=farbe===undefined?FBLAU:farbe, b=n*.62;
  box(g,b,.08,.12,METALL2,0,.36,-.05); [-1,1].forEach(v=>{ box(g,.08,.36,.5,METALL2,v*(b/2-.25),.18,-.02); box(g,.12,.03,.6,METALL2,v*(b/2-.25),.015,-.02); });
  for(let i=0;i<n;i++){ const px=-b/2+(i+.5)*.62; box(g,.52,.07,.48,c,px,.46,.02); box(g,.52,.5,.07,c,px,.74,-.24); if(i<n-1) box(g,.06,.2,.4,METALL2,px+.31,.6,0); }
  verschmelze(g); return g;
}
/* Fluganzeige (Bild): dunkelblau, gelbe Schrift, Kopfzeile, zeilen = [[Zeit, Ort, Flug, Stand]] */
function anzeigeBild(kopf,zeilen,breit,hoch){
  const W=breit||512, Hh=hoch||320, n=zeilen.length, zh=(Hh-64)/n;
  return bild(W,Hh,(g)=>{ g.fillStyle='#0f2240'; g.fillRect(0,0,W,Hh); g.fillStyle='#1d4e9a'; g.fillRect(0,0,W,54);
    g.fillStyle='#ffffff'; g.font='700 34px Andika, Arial, sans-serif'; g.textBaseline='middle'; g.textAlign='left'; g.fillText(kopf,18,28);
    zeilen.forEach((z,i)=>{ const y=64+i*zh+zh/2; if(i%2){ g.fillStyle='rgba(255,255,255,.06)'; g.fillRect(0,64+i*zh,W,zh); }
      g.font='700 '+Math.floor(Math.min(zh*.5,W/18))+'px Andika, Arial, sans-serif'; g.fillStyle='#ffd84a'; g.textAlign='left';
      g.fillText(z[0],14,y); g.fillText(z[1],W*.2,y); g.fillStyle='#ffffff'; g.fillText(z[2]||'',W*.5,y); g.fillStyle=z[3]==='Gate offen'?'#6ae07a':'#ffd84a'; g.textAlign='right'; g.fillText(z[3]||'',W-14,y); }); });
}
/* Passagierflugzeug (weiß, Leitwerk blau, ohne Schriftzug), Räder auf dem Boden, Nase +x. Bei gr 1: Länge etwa 22, Spannweite 18, Rumpfmitte y 2.7, Höhe bis 7.6.
   o: { gr, farbe (Leitwerk), streifen }. Rückgabe { g, tuer (Gruppe, vordere Tür an der Seite +z bei x 4.8, Schwelle y 2.0), fans [Gruppen, drehen um x], lichter(an,t) }.
   Tür öffnen: tuer.rotation.y von 0 bis etwa 1.9 (schwenkt nach außen, Drehpunkt an der vorderen Kante). Hindernis selbst setzen. */
function flugzeug(par,x,z,dreh,o){
  o=o||{}; const g=gruppe(par,x,0,z); g.rotation.y=dreh||0; g.scale.setScalar(o.gr||1); g.userData.lebendig=true;
  const L=o.farbe===undefined?FBLAU:o.farbe, ST=o.streifen===undefined?0x2a8ad8:o.streifen, BAUCH=0xd8dce2, FEN=mat(0x24385a,{emissive:0x0a1424}), r=gruppe(g,0,0,0);
  /* Rumpf, Nase, Heck */
  walze(r,1.6,14,WEISS,-1,2.7,0).rotation.z=Math.PI/2; ball(r,1.6,WEISS,6,2.7,0,1.9,1,1); ball(r,1.45,BAUCH,-1,2.2,0,4.9,.62,.95);
  rohr(r,.4,1.6,5,WEISS,-10.5,2.85,0,18).rotation.z=Math.PI/2; ball(r,.4,WEISS,-13,2.95,0,.6,1,1);
  /* Fenster, Streifen, Cockpit */
  for(let px=-7.4;px<4.2;px+=.72) [-1,1].forEach(v=>box(r,.26,.36,.08,FEN,px,3.05,v*1.55));
  [-1,1].forEach(v=>{ box(r,13.6,.14,.05,ST,-1.4,2.45,v*1.585); box(r,13.6,.06,.05,L,-1.4,2.3,v*1.565);
  });
  /* Cockpitfenster als Band auf der Nase (Ellipsoid 3.04 x 1.6 x 1.6 um x 6, y 2.7) */
  [-1.05,-.62,-.2,.2,.62,1.05].forEach(w=>{ const c=.955, nx=Math.cos(w)/3.04, nz=Math.sin(w)/1.6, f=box(r,.1,.34,.5,FEN,6+3.04*Math.cos(w)*c,3.17,1.6*Math.sin(w)*c); f.rotation.y=-Math.atan2(nz,nx); });
  /* Tragflächen mit Pfeilung und Winglets */
  [-1,1].forEach(v=>{ const w=box(r,3.2,.24,8.8,0xe4e8ee,-1.6,1.95,v*5.2); w.rotation.y=-v*.38; w.rotation.x=v*.05;
    box(r,.9,1.1,.14,L,-3.6,2.7,v*9.2).rotation.y=-v*.38; ball(r,.09,v>0?0x30d050:ROT,-3.4,2.3,v*9.3);
    /* Triebwerk */
    walze(r,.72,2.8,METALL,.4,1.05,v*4.4).rotation.z=Math.PI/2; walze(r,.76,.3,WEISS,1.75,1.05,v*4.4).rotation.z=Math.PI/2; walze(r,.5,.2,DUNKEL,-1.1,1.05,v*4.4).rotation.z=Math.PI/2;
    box(r,1.6,.6,.18,0xe4e8ee,-.3,1.65,v*4.4); });
  /* Höhenleitwerk und Seitenleitwerk */
  [-1,1].forEach(v=>{ const h=box(r,1.9,.14,3.4,0xe4e8ee,-11.8,3.3,v*1.9); h.rotation.y=-v*.4; });
  const fin=box(r,2.6,4.0,.26,L,-12.1,5.2,0); fin.rotation.z=.55; box(r,1.0,1.4,.27,ST,-13.2,6.4,0).rotation.z=.55;
  /* Fahrwerk */
  [[6.4,0,1],[-1.2,1.3,2],[-1.2,-1.3,2]].forEach(([px,pz,n])=>{ walze(r,.08,1.1,METALL2,px,.95,pz);
    for(let i=0;i<n;i++){ const ww=walze(r,.42,.28,SCHWARZ,px+(n>1?(i?.5:-.5):0),.42,pz); ww.rotation.x=Math.PI/2; const nb=walze(r,.2,.3,METALL,px+(n>1?(i?.5:-.5):0),.42,pz); nb.rotation.x=Math.PI/2; } });
  verschmelze(r);
  /* drehende Triebwerks-Schaufeln vorn */
  const fans=[-1,1].map(v=>{ const f=gruppe(g,1.82,1.05,v*4.4); f.userData.lebendig=true; walze(f,.12,.06,METALL,0,0,0).rotation.z=Math.PI/2;
    for(let i=0;i<8;i++){ const s=gruppe(f,0,0,0); s.rotation.x=i*Math.PI/4; box(s,.03,.55,.12,METALL2,0,.32,0).rotation.y=.4; } return f; });
  /* vordere Tür an der Seite +z: Drehpunkt an der vorderen Kante (x 5.3) */
  const tuer=gruppe(g,5.3,2.0,1.5); tuer.userData.lebendig=true; const t2=gruppe(tuer,0,0,0);
  box(t2,1.0,1.9,.1,WEISS,-.5,.95,.06); box(t2,.24,.32,.04,FEN,-.5,1.35,.12); box(t2,.18,.05,.06,METALL2,-.85,.9,.14); verschmelze(t2);
  /* Lichter: Blitzlicht oben und unten */
  const lm=mat(0xff3020,{emissive:0x000000}).clone(); const l1=ball(g,.12,lm,-1,4.32,0), l2=ball(g,.12,lm,-1,1.08,0); l1.castShadow=l2.castShadow=false;
  const lichter=(an,t)=>{ lm.emissive.setHex(an&&((t||0)%1.1)<.15?0xff2010:0x000000); };
  return { g, tuer, fans, lichter };
}
/* Treppenwagen (Fluggasttreppe), Fuß bei (x,z), steigt entlang +x bis Höhe h (Plattform oben bei x etwa h*1.25). Weiß-blau, Geländer.
   Rückgabe Gruppe. Hindernis selbst setzen. */
function treppenwagen(par,x,z,dreh,h,farbe){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh||0; const c=farbe===undefined?FBLAU:farbe, Hh=h||2, n=Math.round(Hh/.22), lang=Hh*1.25;
  box(g,lang+1.6,.5,1.6,c,lang/2+.2,.55,0); [[.4,-1],[.4,1],[lang,-1],[lang,1]].forEach(([px,v])=>{ const w=walze(g,.32,.25,SCHWARZ,px,.32,v*.82); w.rotation.x=Math.PI/2; });
  for(let i=0;i<n;i++){ const px=(i+.5)*lang/n, py=(i+1)*Hh/n; box(g,lang/n+.02,.08,1.3,0xb8bec8,px,py,0); box(g,lang/n,py-.8>0?py-.8:.05,.08,c,px,(py+.8)/2,.62); box(g,lang/n,py-.8>0?py-.8:.05,.08,c,px,(py+.8)/2,-.62); }
  box(g,1.2,.1,1.4,0xb8bec8,lang+.6,Hh,0);
  [-1,1].forEach(v=>{ strich(g,[0,1.0,v*.68],[lang,Hh+1.0,v*.68],.04,WEISS); strich(g,[lang,Hh+1.0,v*.68],[lang+1.1,Hh+1.0,v*.68],.04,WEISS);
    for(let i=0;i<=4;i++){ const u=i/4; strich(g,[u*lang,u*Hh+.05,v*.68],[u*lang,u*Hh+1.0,v*.68],.03,WEISS); } });
  verschmelze(g); return g;
}
/* Leitkegel (orange-weiß), Fuß bei y=0 */
function kegelchen(par,x,z,gr){
  const g=gruppe(par,x,0,z); g.scale.setScalar(gr||1); box(g,.42,.04,.42,ORANGE,0,.02,0); kegel(g,.17,.6,ORANGE,0,.34,0); rohr(g,.105,.125,.1,WEISS,0,.36,0,14); verschmelze(g); return g;
}
return { HOLZ, HOLZ2, HOLZ3, HELLHOLZ, LAUB, LAUB2, LAUB3, TANNE, TANNE2, RINDE, STEIN, STEIN2, ROT, GRUEN, DUNKELGRUEN, BLAU, HELLBLAU, DUNKELBLAU, GELB, NEON, ORANGE, BRAUN, PAPPE, CREME, WEISS, SCHWARZ, GOLD, METALL, METALL2, DUNKEL, HAUT,
  MINT, TUERKIS, KITTEL, ROSA, LILA, HIMMEL, FBLAU, WESTE, GLAS, ASPHALT,
  dielenBild, bretterBild, pflasterBild, kornBild, fliesenBild, ziegelBild, putzBild, tafel, mauer, huelle, zahlenschloss, viele, sparsam, tanne, laubbaum, busch, stein, wiesenschmuck, vogel, falter, freiluft, mensch, person, kind,
  regal, warenreihe, karton, haus, lampe, topfblume, rollkoffer, kofferFlach, reisende, pilot, personal, headset, sitzreihe, anzeigeBild, flugzeug, treppenwagen, kegelchen };
})();

/* Raum 1: Die Check-in-Halle. Große, helle Halle mit glänzendem, hellem Steinboden. Rechts eine Glasfront mit Blick auf Himmel,
   Vorfeld und Flugzeuge (Bild), links ein Fensterband oben, Stahlträger an den Wänden, Hängelampen, Flughafenblau als Leitfarbe.
   Leben: Reisende ziehen Rollkoffer durch die Halle, eine Pilotin geht mit Koffer vorbei, eine Putzmaschine fährt langsam,
   eine Familie wartet in der Schlange am Schalter, die Mitarbeiterin mit Headset winkt, ein Kind winkt am Fenster den Flugzeugen.
   Gegenstände 1 bis 8 wie im 2D-Szenario, 9 (Check-in-Automat) und 10 (Prospektständer) sind neu.
   Ausgang: das Drehkreuz zu den Gates in der Rückwand bei x = 7. Zwei Edelstahl-Sockel mit Glasaufsatz, dazwischen ein Drehkreuz;
   beim Öffnen klappt der Querarm nach unten und das Licht wird grün. Dahinter ein heller Gang. Das Zahlenschloss hängt rechts daneben. */
RAEUME3D.flughafen[0] = (function(){
const { HOLZ2, HOLZ3, LAUB, LAUB2, LAUB3, ROT, GRUEN, BLAU, HELLBLAU, DUNKELBLAU, GELB, ORANGE, CREME, WEISS, SCHWARZ, GOLD, METALL, METALL2, DUNKEL,
  ROSA, LILA, TUERKIS, FBLAU } = FH;
const B=36, T=27, H=7, HINTEN=-13.5;
const AX=7;                       /* Mitte des Drehkreuz-Durchgangs */
const UNIFORM=0x1c2a4a;

const hell=m=>{ m.castShadow=false; return m; };
const flach=m=>{ m.rotation.x=Math.PI/2; return m; };   /* Walze nach vorn bzw. Ring aufrecht stellen */
const quer=m=>{ m.rotation.z=Math.PI/2; return m; };    /* Walze entlang x */
const ohneSchatten=g=>g.traverse(m=>{ if(m.isMesh) m.castShadow=false; });
const lebt=(par,x,y,z)=>{ const g=gruppe(par,x,y,z); g.userData.lebendig=true; return g; };
const schrift=(g,text,px,farbe,x,y)=>{ g.fillStyle=farbe; g.font='700 '+px+'px Andika, Arial, sans-serif'; g.textAlign='center'; g.textBaseline='middle'; g.fillText(text,x,y); };
/* leuchtende Bildfläche (Bildschirm, Fensterbild), Blick nach +z */
const schirm=(par,tex,w,h,x,y,z,durch)=>{ const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial(durch?{map:tex,transparent:true,alphaTest:.5,side:THREE.DoubleSide}:{map:tex})); m.position.set(x,y,z); par.add(m); return m; };

/* ---------- Bilder ---------- */
/* Flugzeug von der Seite (Nase nach rechts bei d = 1) */
function flieger(g,x,y,s,d,neig){
  g.save(); g.translate(x,y); g.rotate(neig||0); g.scale(s*(d||1),s);
  g.fillStyle='#c8ccd4'; g.beginPath(); g.moveTo(-20,8); g.lineTo(-80,58); g.lineTo(-50,60); g.lineTo(30,8); g.fill();
  g.fillStyle='#1d4e9a'; g.beginPath(); g.moveTo(-138,-8); g.lineTo(-178,-86); g.lineTo(-146,-86); g.lineTo(-100,-8); g.fill();
  g.fillStyle='#ffffff'; g.beginPath(); g.ellipse(0,0,165,24,0,0,7); g.fill();
  g.fillStyle='#dfe3e8'; g.beginPath(); g.ellipse(0,8,160,14,0,0,Math.PI); g.fill();
  g.fillStyle='#2a8ad8'; g.fillRect(-140,4,270,4);
  g.fillStyle='#24385a'; for(let i=0;i<18;i++) g.fillRect(-110+i*12,-8,6,7); g.fillRect(132,-10,18,7);
  g.fillStyle='#1d4e9a'; g.beginPath(); g.moveTo(-160,-4); g.lineTo(-196,-22); g.lineTo(-180,-22); g.lineTo(-140,-4); g.fill();
  g.fillStyle='#9aa0a8'; g.beginPath(); g.ellipse(-12,30,26,11,0,0,7); g.fill();
  g.restore();
}
/* Blick durch die Glasfront: Himmel, Wolken, Vorfeld mit Flugzeugen */
function vorfeldBild(){
  return bild(2048,400,(g)=>{ const v=g.createLinearGradient(0,0,0,300); v.addColorStop(0,'#4f9ee6'); v.addColorStop(1,'#dcf0fc'); g.fillStyle=v; g.fillRect(0,0,2048,400);
    g.fillStyle='rgba(255,240,160,.5)'; g.beginPath(); g.arc(1760,80,62,0,7); g.fill(); g.fillStyle='#ffe25a'; g.beginPath(); g.arc(1760,80,38,0,7); g.fill();
    g.fillStyle='rgba(255,255,255,.92)'; [[220,70,30],[262,60,40],[306,74,28],[760,110,24],[792,100,32],[826,112,22],[1300,56,30],[1340,46,40],[1384,60,28],[1560,150,20],[1590,142,26]].forEach(([x,y,r])=>{ g.beginPath(); g.arc(x,y,r,0,7); g.fill(); });
    g.fillStyle='#8ab870'; g.fillRect(0,270,2048,24); g.fillStyle='#6a9a58'; for(let x=0;x<2048;x+=46){ g.beginPath(); g.arc(x+20,272,18,Math.PI,0); g.fill(); }
    g.fillStyle='#7a8088'; g.fillRect(0,292,2048,12); g.fillStyle='#ffffff'; for(let x=0;x<2048;x+=90) g.fillRect(x,297,46,2);
    g.fillStyle='#a4aab0'; g.fillRect(0,304,2048,96); g.fillStyle='#f2c14e'; for(let x=-40;x<2048;x+=420){ g.fillRect(x,350,300,5); g.fillRect(x+300,330,5,70); }
    flieger(g,1050,120,.45,1,-.22); flieger(g,1640,262,.28,-1); flieger(g,420,318,1.35,1); flieger(g,1340,322,1.1,-1);
    [[760,370,'#f2c14e'],[1020,378,'#ffffff'],[1800,372,'#f2c14e']].forEach(([x,y,f])=>{ g.fillStyle=f; g.fillRect(x,y-20,60,22); g.fillStyle='#24385a'; g.fillRect(x+40,y-17,14,9); g.fillStyle='#222222'; g.beginPath(); g.arc(x+12,y+3,7,0,7); g.arc(x+48,y+3,7,0,7); g.fill(); }); });
}
/* Himmel fürs Fensterband links */
function himmelBild(){
  return bild(1024,64,(g)=>{ const v=g.createLinearGradient(0,0,0,64); v.addColorStop(0,'#5aa8ec'); v.addColorStop(1,'#cfeafc'); g.fillStyle=v; g.fillRect(0,0,1024,64);
    g.fillStyle='rgba(255,255,255,.9)'; [[90,30,14],[110,26,18],[132,32,12],[430,40,12],[452,34,16],[760,24,14],[784,20,18],[806,28,12]].forEach(([x,y,r])=>{ g.beginPath(); g.arc(x,y,r,0,7); g.fill(); }); });
}
/* kleine Anzeige Ankunft: dunkelgrau, damit sie nicht wie die blaue Abflugtafel aussieht */
function ankunftBild(){
  return bild(512,320,(g)=>{ g.fillStyle='#2a2c30'; g.fillRect(0,0,512,320); g.fillStyle='#4a4d54'; g.fillRect(0,0,512,64); schrift(g,'Ankunft',38,'#ffffff',256,34);
    [['07:50','Lissabon','gelandet'],['08:25','Athen','gelandet'],['09:10','Wien','pünktlich']].forEach((z,i)=>{ const y=104+i*80; g.font='700 30px Andika, Arial, sans-serif'; g.textBaseline='middle';
      g.fillStyle='#e8e8e8'; g.textAlign='left'; g.fillText(z[0],18,y); g.fillText(z[1],130,y); g.fillStyle='#9ad8a0'; g.textAlign='right'; g.fillText(z[2],494,y); }); });
}
function schildBild(text,grund,farbe){ return bild(512,112,(g)=>{ g.fillStyle=grund; g.fillRect(0,0,512,112); g.strokeStyle='#ffffff'; g.lineWidth=8; g.strokeRect(8,8,496,96); schrift(g,text,58,farbe,256,60); }); }
/* Weltuhr: Städtenamen unter den Uhren, mit Sonne oder Mond */
function staedteBild(){
  return bild(1024,96,(g)=>{ g.fillStyle='#1d4e9a'; g.fillRect(0,0,1024,96);
    ['Berlin','London','New York','Tokio'].forEach((n,i)=>{ const x=128+i*256; schrift(g,n,40,'#ffffff',x+14,50);
      const nacht=i===3; g.fillStyle=nacht?'#e8e8f8':'#ffd84a'; g.beginPath(); g.arc(x-86+(n.length>6?-14:0),48,13,0,7); g.fill();
      if(nacht){ g.fillStyle='#1d4e9a'; g.beginPath(); g.arc(x-80+(n.length>6?-14:0),43,12,0,7); g.fill(); } }); });
}
/* Anzeige der Gepäckwaage */
function waageBild(){ return bild(256,112,(g)=>{ g.fillStyle='#0c1410'; g.fillRect(0,0,256,112); schrift(g,'0,0 kg',62,'#5af07a',128,58); }); }
/* Bildschirm des Check-in-Automaten */
function automatBild(){
  return bild(256,192,(g)=>{ g.fillStyle='#1d4e9a'; g.fillRect(0,0,256,192); schrift(g,'Willkommen!',30,'#ffffff',128,34);
    g.fillStyle='#ffffff'; g.fillRect(28,66,200,46); schrift(g,'Einchecken',26,'#1d4e9a',128,90);
    g.fillStyle='#ffd84a'; g.fillRect(28,126,94,40); g.fillStyle='#6ae07a'; g.fillRect(134,126,94,40);
    g.fillStyle='#ffffff'; g.beginPath(); g.moveTo(200,30); g.lineTo(236,40); g.lineTo(200,50); g.fill(); });
}
/* Bildschirm der Infosäule: Hallenplan mit Punkten */
function infoschirmBild(){
  return bild(256,320,(g)=>{ g.fillStyle='#eef4fa'; g.fillRect(0,0,256,320); g.fillStyle='#1d4e9a'; g.fillRect(0,0,256,64); schrift(g,'Auskunft',36,'#ffffff',128,34);
    g.fillStyle='#c8d6e4'; g.fillRect(24,86,208,150); g.fillStyle='#ffffff'; g.fillRect(36,98,80,56); g.fillRect(132,98,88,126); g.fillRect(36,166,80,58);
    [['#d83a2a',76,126],['#3a9a4a',176,150],['#f2a01a',76,196]].forEach(([f,x,y])=>{ g.fillStyle=f; g.beginPath(); g.arc(x,y,12,0,7); g.fill(); });
    g.fillStyle='#1d4e9a'; g.fillRect(24,254,98,46); g.fillRect(134,254,98,46); schrift(g,'Gates',24,'#ffffff',73,278); schrift(g,'Hilfe',24,'#ffffff',183,278); });
}
/* großes i für die Infosäule */
function iBild(){ return bild(128,128,(g)=>{ g.fillStyle='#ffffff'; g.fillRect(0,0,128,128); g.fillStyle='#1d4e9a'; g.beginPath(); g.arc(64,64,54,0,7); g.fill(); schrift(g,'i',84,'#ffffff',64,68); }); }
/* Aufkleber auf dem alten Koffer: Sonne, Palme, Flugzeug, Herz, Stern, Städtenamen */
function aufkleberBild(){
  return bild(256,288,(g)=>{ g.fillStyle='#a8622c'; g.fillRect(0,0,256,288); g.fillStyle='rgba(60,30,10,.14)'; for(let i=0;i<12;i++) g.fillRect(0,i*24+10,256,3);
    const dreh=(x,y,w,f)=>{ g.save(); g.translate(x,y); g.rotate(w); f(); g.restore(); };
    dreh(62,58,-.2,()=>{ g.fillStyle='#ffd84a'; g.beginPath(); g.arc(0,0,40,0,7); g.fill(); g.fillStyle='#f28a1a'; g.beginPath(); g.arc(0,0,20,0,7); g.fill(); g.strokeStyle='#f28a1a'; g.lineWidth=5; for(let i=0;i<8;i++){ const a=i*Math.PI/4; g.beginPath(); g.moveTo(Math.cos(a)*25,Math.sin(a)*25); g.lineTo(Math.cos(a)*35,Math.sin(a)*35); g.stroke(); } });
    dreh(178,50,.15,()=>{ g.fillStyle='#ffffff'; g.fillRect(-56,-26,112,52); g.fillStyle='#d83a2a'; g.fillRect(-50,-20,100,40); schrift(g,'PARIS',30,'#ffffff',0,2); });
    dreh(70,160,.1,()=>{ g.fillStyle='#bfe8ff'; g.beginPath(); g.arc(0,0,44,0,7); g.fill(); g.fillStyle='#f2d68a'; g.fillRect(-44,14,88,30); g.strokeStyle='#7a5030'; g.lineWidth=7; g.beginPath(); g.moveTo(4,26); g.quadraticCurveTo(0,-4,8,-20); g.stroke();
      g.fillStyle='#3a9a4a'; [[-14,-24,-.4],[28,-22,.4],[8,-34,0]].forEach(([x,y,w])=>{ g.beginPath(); g.ellipse(x,y,20,7,w,0,7); g.fill(); }); });
    dreh(184,150,-.12,()=>{ g.fillStyle='#ffffff'; g.fillRect(-52,-30,104,60); g.fillStyle='#2a8ad8'; g.fillRect(-46,-24,92,48); g.fillStyle='#ffffff'; g.beginPath(); g.moveTo(-30,4); g.lineTo(30,-6); g.lineTo(34,0); g.lineTo(-28,10); g.fill(); g.beginPath(); g.moveTo(-2,0); g.lineTo(-16,-18); g.lineTo(-8,-18); g.lineTo(10,-2); g.fill(); });
    dreh(64,248,.2,()=>{ g.fillStyle='#f07a9a'; g.beginPath(); g.moveTo(0,22); g.bezierCurveTo(-40,-6,-22,-34,0,-14); g.bezierCurveTo(22,-34,40,-6,0,22); g.fill(); });
    dreh(184,240,.08,()=>{ g.fillStyle='#3a9a4a'; g.fillRect(-50,-22,100,44); schrift(g,'ROM',30,'#ffffff',0,2); });
    dreh(124,104,0,()=>{ g.fillStyle='#ffd84a'; g.beginPath(); for(let i=0;i<10;i++){ const a=-Math.PI/2+i*Math.PI/5, r=i%2?9:22; g.lineTo(Math.cos(a)*r,Math.sin(a)*r); } g.fill(); });
    dreh(128,206,0,()=>{ g.fillStyle='#ffffff'; g.beginPath(); g.arc(0,0,20,0,7); g.fill(); g.fillStyle='#a07ad0'; g.beginPath(); g.arc(0,0,15,0,7); g.fill(); }); });
}
/* drei Reisehefte nebeneinander (Lücken durchsichtig). v = 0: Strand, Berge, See; v = 1: Städte, Inseln, Wandern */
function prospektBild(v){
  return bild(512,176,(g)=>{ g.clearRect(0,0,512,176);
    const arten=v?['stadt','insel','wald']:['strand','berge','see'], TITEL={ strand:'Strand', berge:'Berge', see:'Am See', stadt:'Städte', insel:'Inseln', wald:'Wandern' };
    arten.forEach((a,i)=>{ const x=8+i*168, w=160, y=4, h=168; g.save(); g.beginPath(); g.rect(x,y,w,h); g.clip();
      g.fillStyle=a==='stadt'?'#ffd0a0':'#8ad0f4'; g.fillRect(x,y,w,h);
      if(a==='strand'){ g.fillStyle='#2a8ad0'; g.fillRect(x,y+96,w,30); g.fillStyle='#f2d68a'; g.fillRect(x,y+126,w,50); g.fillStyle='#ffe25a'; g.beginPath(); g.arc(x+120,y+60,16,0,7); g.fill();
        g.strokeStyle='#7a5030'; g.lineWidth=6; g.beginPath(); g.moveTo(x+40,y+150); g.quadraticCurveTo(x+34,y+110,x+46,y+80); g.stroke(); g.fillStyle='#3a9a4a'; [[-16,-4,-.4],[18,-2,.4],[2,-12,0]].forEach(([dx,dy,r])=>{ g.beginPath(); g.ellipse(x+46+dx,y+80+dy,20,7,r,0,7); g.fill(); }); }
      if(a==='berge'){ g.fillStyle='#8a94a0'; g.beginPath(); g.moveTo(x-10,y+140); g.lineTo(x+50,y+56); g.lineTo(x+100,y+140); g.fill(); g.beginPath(); g.moveTo(x+60,y+140); g.lineTo(x+120,y+48); g.lineTo(x+180,y+140); g.fill();
        g.fillStyle='#ffffff'; g.beginPath(); g.moveTo(x+38,y+73); g.lineTo(x+50,y+56); g.lineTo(x+62,y+73); g.fill(); g.beginPath(); g.moveTo(x+106,y+70); g.lineTo(x+120,y+48); g.lineTo(x+134,y+70); g.fill(); g.fillStyle='#6ab84a'; g.fillRect(x,y+136,w,40); }
      if(a==='see'){ g.fillStyle='#4f9a38'; g.fillRect(x,y+100,w,76); g.fillStyle='#3a9ad8'; g.beginPath(); g.ellipse(x+80,y+132,70,26,0,0,7); g.fill(); g.fillStyle='#ffffff'; g.beginPath(); g.moveTo(x+78,y+124); g.lineTo(x+78,y+84); g.lineTo(x+104,y+124); g.fill(); g.fillStyle='#d83a2a'; g.fillRect(x+66,y+124,46,8);
        g.fillStyle='#2f6a3a'; [20,140].forEach(dx=>{ g.beginPath(); g.moveTo(x+dx-14,y+110); g.lineTo(x+dx,y+70); g.lineTo(x+dx+14,y+110); g.fill(); }); }
      if(a==='stadt'){ [['#e8b878',10,90],['#c8dce8',44,64],['#f4a890',84,80],['#d8c8f0',118,100]].forEach(([f,dx,hh])=>{ g.fillStyle=f; g.fillRect(x+dx,y+176-hh,34,hh); g.fillStyle='#5a90c0'; for(let r=0;r<Math.floor(hh/22);r++){ g.fillRect(x+dx+6,y+184-hh+r*22,8,10); g.fillRect(x+dx+20,y+184-hh+r*22,8,10); } }); }
      if(a==='insel'){ g.fillStyle='#2a8ad0'; g.fillRect(x,y+90,w,86); g.fillStyle='#f2d68a'; g.beginPath(); g.ellipse(x+80,y+124,52,16,0,0,7); g.fill(); g.strokeStyle='#7a5030'; g.lineWidth=5; g.beginPath(); g.moveTo(x+80,y+120); g.quadraticCurveTo(x+74,y+96,x+86,y+76); g.stroke();
        g.fillStyle='#3a9a4a'; [[-14,-2,-.4],[16,0,.4]].forEach(([dx,dy,r])=>{ g.beginPath(); g.ellipse(x+86+dx,y+76+dy,18,6,r,0,7); g.fill(); }); }
      if(a==='wald'){ g.fillStyle='#6ab84a'; g.fillRect(x,y+120,w,56); g.fillStyle='#d8b878'; g.beginPath(); g.moveTo(x+70,y+176); g.lineTo(x+90,y+120); g.lineTo(x+96,y+120); g.lineTo(x+110,y+176); g.fill();
        [[20,'#2f6a3a'],[52,'#3f8248'],[126,'#2f6a3a'],[150,'#3f8248']].forEach(([dx,f])=>{ g.fillStyle=f; g.beginPath(); g.moveTo(x+dx-18,y+130); g.lineTo(x+dx,y+60); g.lineTo(x+dx+18,y+130); g.fill(); }); }
      g.restore(); g.fillStyle='rgba(255,255,255,.92)'; g.fillRect(x,y,w,30); schrift(g,TITEL[a],22,'#1d4e9a',x+w/2,y+16); }); });
}

/* ---------- Ausgang: das Drehkreuz zu den Gates ---------- */
function baueTuer(k,sc,hinten){
  const Z=HINTEN;
  /* heller Gang dahinter: Boden mit blauer Leitlinie, Wände, Fenster mit Flugzeugen am Ende, Schild zu den Gates */
  const fl=gruppe(hinten,0,0,0), wt=FH.putzBild('#f2f4f6');
  FH.tafel(hinten,wt,6.4,7,AX,3.5,Z-8.2);
  [-1,1].forEach(v=>{ const w=FH.tafel(hinten,wt,8,7,AX+v*2.7,3.5,Z-4.2); w.rotation.y=-v*Math.PI/2; });
  hell(box(fl,5.6,.04,8.0,0xe6e4de,AX,-.012,Z-4.2)); hell(box(fl,.3,.02,7.6,FBLAU,AX,.012,Z-4.4));
  [-1,1].forEach(v=>{ box(fl,.06,.3,8,FBLAU,AX+v*2.66,5.0,Z-4.2); box(fl,.06,.12,8,METALL2,AX+v*2.66,.06,Z-4.2);
    [-2.4,-5.2].forEach(z=>ball(fl,.18,mat(0xfff2c0,{emissive:0xc8a850}),AX+v*2.58,4.2,Z+z,.7,1,1)); });
  box(fl,4.8,2.6,.1,METALL2,AX,2.6,Z-8.12); schirm(hinten,vorfeldBild(),4.5,2.3,AX,2.6,Z-8.05); box(fl,.08,2.3,.06,METALL2,AX,2.6,Z-8.0);
  FH.tafel(hinten,schildBild('Gates A1 – A12 →','#1d4e9a','#ffffff'),2.8,.62,AX,4.6,Z-8.1);
  FH.topfblume(fl,AX-2.1,0,Z-7.4,GELB,1.5); FH.topfblume(fl,AX+2.1,0,Z-7.4,ROSA,1.5);
  verschmelze(fl); ohneSchatten(fl);
  /* Rahmen der Öffnung, Schild darüber */
  const r=gruppe(hinten,AX,0,Z);
  [-1,1].forEach(v=>box(r,.3,3.75,.6,METALL,v*2.35,1.87,0)); box(r,5.0,.3,.6,METALL,0,3.75,0); box(r,4.4,.06,.62,FBLAU,0,3.58,0);
  FH.tafel(r,schildBild('Zu den Gates','#1d4e9a','#ffffff'),3.4,.74,0,4.4,.32); box(r,3.6,.9,.08,WEISS,0,4.4,.26);
  /* zwei Sockel aus Edelstahl mit Glasaufsatz, blaue Matte im Durchgang */
  [-1,1].forEach(v=>{ const x=v*1.35;
    box(r,1.6,1.0,2.0,METALL,x,.5,.2); box(r,1.64,.06,2.04,METALL2,x,1.02,.2); box(r,1.62,.12,2.02,DUNKEL,x,.06,.2);
    box(r,.8,.1,.06,FBLAU,x,.75,1.21); [-1,1].forEach(s=>box(r,.04,.9,1.9,METALL2,x+s*.6,1.48,.2));
    box(r,1.2,.05,1.9,METALL2,x,1.95,.2); });
  box(r,1.1,.012,2.4,FBLAU,0,.008,.4);
  /* Kartenleser auf dem rechten Sockel */
  box(r,.4,.08,.34,DUNKEL,1.45,1.08,.9); hell(box(r,.3,.02,.24,mat(0x4a90e0,{emissive:0x2a5aa8}),1.45,1.13,.9));
  verschmelze(r);
  /* Glas zwischen den Pfosten der Sockel */
  const glas=basis(0xcfeefa,{transparent:true,opacity:.3,depthWrite:false});
  [-1,1].forEach(v=>hell(box(hinten,.03,.9,1.88,glas,AX+v*.75,1.48,Z+.2)));
  /* Signallichter vorn an den Sockeln: rot = zu, grün = offen */
  const sig=new THREE.MeshLambertMaterial({color:0x601010,emissive:0xd02020});
  [-1,1].forEach(v=>hell(box(hinten,.3,.2,.04,sig,AX+v*1.35,.9,Z+1.23)));
  /* das Drehkreuz am linken Sockel: Nabe, zwei feste Arme, ein Querarm (klappt beim Öffnen nach unten) */
  const nabe=gruppe(hinten,AX-.55,.95,Z+.4);
  { const n=walze(nabe,.13,.24,METALL2,0,0,0); n.rotation.x=Math.PI/4; ball(nabe,.08,METALL,0,0,0);
    [[-.5,.612,-.612],[-.5,-.612,.612]].forEach(d=>{ strich(nabe,[0,0,0],[d[0],d[1],d[2]],.06,0xf2c400); ball(nabe,.08,0xf2c400,d[0],d[1],d[2]); }); }
  const arm=lebt(nabe,0,0,0); strich(arm,[0,0,0],[1.05,0,0],.06,0xf2c400); ball(arm,.08,0xf2c400,1.05,0,0); quer(walze(arm,.065,.12,DUNKEL,.85,0,0));
  /* Zahlenschloss gut sichtbar rechts neben dem Drehkreuz auf einer blauen Platte */
  const zs=gruppe(hinten,AX+3.2,0,Z);
  box(zs,1.5,1.3,.1,FBLAU,0,1.7,.06); box(zs,1.6,.08,.14,WEISS,0,2.38,.06); box(zs,1.6,.08,.14,WEISS,0,1.02,.06);
  const s=FH.zahlenschloss(zs,0,1.68,.25); s.scale.setScalar(1.3); verschmelze(zs);
  const glanz=schein(hinten,'rgba(255,225,110,.4)',AX+3.2,1.7,Z+.7,1.3);
  const licht=new THREE.PointLight(0xfff6e0,.35,10,1.5); licht.position.set(AX,3.4,Z-4.0); sc.add(licht);
  k.kasten(AX,-13.0,4.8,1.4); /* geschlossenes Drehkreuz und Sockel */
  return ausgang(k,{ name:'Drehkreuz', einfach:'Drehkreuz', steh:[AX,-11.1], durch:[AX,-18.6],
    treffer:{x:AX,y:1.7,z:-12.9,b:4.6,h:3.4,t:1.4}, schildOben:[AX,5.4,-12.8], glanz:[AX,1.3,-12.3],
    bewege:(auf,t)=>{ const a=Math.max(0,Math.min(1,(auf-.05)/.8)), w=a*a*(3-2*a); arm.rotation.z=-w*Math.PI/2;
      const gruen=a>.3; sig.emissive.setHex(gruen?0x20c040:(Math.sin((t||0)*4)>-.2?0xd02020:0x701010)); sig.color.setHex(gruen?0x106020:0x601010);
      glanz.visible=auf<.05; licht.intensity=.35+.55*auf; } });
}

/* ---------- Möbel und Deko ---------- */
/* große Kübelpflanze: Ficus (Kugelkrone) oder Bogenhanf (spitze Blätter) */
function kuebel(par,x,z,art,gr){
  const g=gruppe(par,x,0,z); g.scale.setScalar(gr||1);
  rohr(g,.46,.36,.8,WEISS,0,.4,0,16); rohr(g,.47,.47,.1,FBLAU,0,.72,0,16); walze(g,.42,.04,0x5a3a1e,0,.78,0);
  if(art==='ficus'){ rohr(g,.05,.08,1.4,HOLZ2,0,1.4,0,8); [[0,2.3,0,.5,0],[-.32,2.0,.12,.38,1],[.3,2.05,-.1,.4,2],[.05,1.85,.3,.34,1],[-.1,2.55,-.1,.34,2]].forEach(e=>ball(g,e[3],[LAUB,LAUB2,LAUB3][e[4]],e[0],e[1],e[2],1,.85,1)); }
  else for(let i=0;i<11;i++){ const a=i*2.4, w=.1+(i%3)*.06, h=.9+(i%4)*.28, b=kegel(g,.09,h,i%2?LAUB3:LAUB,Math.cos(a)*w,.78+h/2,Math.sin(a)*w); b.scale.z=.3; b.rotation.y=-a; b.rotation.x=Math.sin(a)*.12; b.rotation.z=-Math.cos(a)*.12; }
  return g;
}
/* Gepäckwagen (Kofferkuli), lang entlang x, Griff bei -x */
function gepaeckwagen(par,x,z){
  const g=gruppe(par,x,0,z);
  box(g,1.0,.05,.62,METALL,0,.2,0); for(let i=0;i<5;i++) box(g,.04,.06,.6,METALL2,-.4+i*.2,.24,0);
  [-1,1].forEach(v=>{ strich(g,[-.48,.2,v*.27],[-.62,1.1,v*.27],.025,METALL); strich(g,[-.5,.5,v*.27],[.45,.5,v*.27],.02,METALL); strich(g,[.45,.2,v*.27],[.45,.5,v*.27],.02,METALL);
    [[-.4,v*.24],[.4,v*.24]].forEach(([a,c])=>{ const r=walze(g,.08,.05,SCHWARZ,a,.08,c); r.rotation.x=Math.PI/2; }); });
  quer(walze(g,.04,.62,ROT,-.62,1.1,0)).rotation.y=Math.PI/2; box(g,.04,.3,.56,FBLAU,-.55,.72,0);
  return g;
}
/* Absperrpfosten mit blauem Band */
function absperrung(par,k,x1,x2,z){
  const n=Math.max(1,Math.round((x2-x1)/1.3)), d=(x2-x1)/n;
  for(let i=0;i<=n;i++){ const x=x1+i*d; walze(par,.18,.04,METALL2,x,.02,z); walze(par,.035,.95,METALL,x,.5,z); ball(par,.06,METALL,x,.98,z); }
  box(par,x2-x1,.06,.02,FBLAU,(x1+x2)/2,.9,z);
  k.kasten((x1+x2)/2,z,x2-x1+.36,.36);
}
/* Rucksack, liegt auf einer Sitzfläche */
function rucksack(par,x,y,z,f){ box(par,.36,.42,.22,f,x,y+.21,z); box(par,.28,.16,.06,DUNKEL,x,y+.14,z+.13); ball(par,.17,f,x,y+.42,z,1.05,.4,.65); }

/* ---------- Raum ---------- */
function baue(k){
  const sc=k.scene;
  const h=FH.huelle(k,{ B,T,H, himmelLicht:0xf6faff, grund:0x8a8c88, staerke:.8, sonne:0xfff2d8, sonneStaerke:.44,
    wandBild:FH.putzBild('#eef1f4'), bodenBild:FH.fliesenBild([232,229,222],'#bcb6ac',2), bodenWdh:[B/4,T/4],
    leiste:METALL2, sockel:0, oeffnung:{x:AX,b:4.4,h:3.6} });
  sc.background=new THREE.Color(0x182232);
  const hinten=h.hinten, links=h.links, rechts=h.rechts, Z=HINTEN;
  const tuer=baueTuer(k,sc,hinten);

  /* ---------- Rückwand: blaues Band, Sockelleiste, Stahlfachwerk, Wandpfeiler ---------- */
  const dh=gruppe(hinten,0,0,0);
  box(dh,B,.4,.06,FBLAU,0,5.4,Z+.04); box(dh,B,.08,.07,WEISS,0,5.12,Z+.045);
  box(dh,AX-2.2+B/2,.16,.05,METALL2,(-B/2+AX-2.2)/2,.08,Z+.03); box(dh,B/2-AX-2.2,.16,.05,METALL2,(B/2+AX+2.2)/2,.08,Z+.03);
  const fachwerk=(g,laenge,setze)=>{ /* Obergurt, Untergurt und Streben entlang einer Wand; setze(u,y) gibt die Lage [x,y,z] */
    const n=Math.round(laenge/1.5);
    strich(g,setze(0,6.05),setze(1,6.05),.09,METALL2); strich(g,setze(0,6.8),setze(1,6.8),.09,METALL2);
    for(let i=0;i<n;i++){ strich(g,setze(i/n,6.05),setze((i+.5)/n,6.8),.05,METALL); strich(g,setze((i+.5)/n,6.8),setze((i+1)/n,6.05),.05,METALL); } };
  fachwerk(dh,B,(u,y)=>[-B/2+u*B,y,Z+.25]);
  [-17.6,-8.0,1.2,12.6,17.6].forEach(x=>{ box(dh,.36,H,.3,METALL2,x,H/2,Z+.15); box(dh,.5,.2,.4,METALL,x,.1,Z+.2); });
  /* Fenster oben in der Rückwand rechts: Himmel */
  const himmel=himmelBild();
  box(dh,5.4,1.5,.08,METALL2,15.0,4.15,Z+.04); schirm(hinten,himmel,5.1,1.2,15.0,4.15,Z+.09); [13.7,15.0,16.3].forEach(x=>box(dh,.08,1.2,.1,METALL2,x,4.15,Z+.1));

  /* ---------- linke Wand: Fensterband oben, Check-in-Schild, Fachwerk ---------- */
  const dl=gruppe(links,0,0,0), LX=-B/2;
  { const m=schirm(links,himmel,T,1.3,LX+.06,6.1-.6,0); m.rotation.y=Math.PI/2; }
  box(dl,.06,.12,T,METALL2,LX+.05,4.8,0); box(dl,.06,.36,T,FBLAU,LX+.05,4.55,0); box(dl,.08,.1,T,METALL2,LX+.07,6.18,0);
  for(let z=-12;z<=12;z+=3) box(dl,.1,1.3,.08,METALL2,LX+.08,5.5,z);
  box(dl,.16,.12,T,METALL2,LX+.04,.06,0);
  fachwerk(dl,T,(u,y)=>[LX+.25,y,-T/2+u*T]);
  [-12.6,-0.4,7.4].forEach(z=>box(dl,.3,H,.36,METALL2,LX+.15,H/2,z));
  { const s=FH.tafel(links,schildBild('Check-in','#1d4e9a','#ffffff'),3.4,.75,LX+.1,3.5,-4.2); s.rotation.y=Math.PI/2; }
  box(dl,.06,.9,3.6,WEISS,LX+.05,3.5,-4.2);

  /* ---------- rechte Wand: Glasfront mit Blick aufs Vorfeld ---------- */
  const dr=gruppe(rechts,0,0,0), RX=B/2;
  { const m=schirm(rechts,vorfeldBild(),T,5.6,RX-.08,3.15,0); m.rotation.y=-Math.PI/2; }
  for(let z=-13.5;z<=13.51;z+=3) box(dr,.22,6.2,.16,METALL2,RX-.15,3.1,z);
  [.3,2.3,4.3,5.98].forEach((y,i)=>box(dr,.24,i===0?.6:.12,T,METALL2,RX-.15,y,0));
  fachwerk(dr,T,(u,y)=>[RX-.25,y,-T/2+u*T]);
  /* Sonnenflecken auf dem Boden vor der Glasfront */
  { const st=leuchtBild('rgba(255,236,180,.28)'); [-9,-2,5,11].forEach(z=>{ const m=new THREE.Mesh(new THREE.PlaneGeometry(5,4),new THREE.MeshBasicMaterial({map:st,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending})); m.rotation.x=-Math.PI/2; m.position.set(14.8,.04,z); sc.add(m); }); }
  [dh,dl,dr].forEach(g=>{ verschmelze(g); ohneSchatten(g); });

  /* ---------- Hängelampen ---------- */
  const lp=gruppe(sc,0,0,0);
  const LAMPEN=[[-13,-8],[-13,0],[-13,8],[-7.5,-4],[-7.5,6],[12.5,-8],[12.5,0],[12.5,8]];
  LAMPEN.forEach(([x,z])=>{ walze(lp,.02,.22,METALL2,x,6.89,z); walze(lp,.5,.07,METALL2,x,6.76,z); hell(walze(lp,.44,.02,mat(0xfff6dc,{emissive:0xd8c8a0}),x,6.72,z)); });
  verschmelze(lp); ohneSchatten(lp);
  /* Glanz der Lampen auf dem polierten Boden */
  { const gl=leuchtBild('rgba(255,255,255,.16)'); LAMPEN.forEach(([x,z])=>{ const m=new THREE.Mesh(new THREE.PlaneGeometry(2.6,2.6),new THREE.MeshBasicMaterial({map:gl,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending})); m.rotation.x=-Math.PI/2; m.position.set(x,.03,z); sc.add(m); }); }

  /* ---------- Stahlsäulen ---------- */
  [[-8.5,5.0],[0.8,-7.6]].forEach(([x,z])=>{ const g=gruppe(sc,x,0,z);
    walze(g,.32,H,METALL,0,H/2,0); walze(g,.42,.3,METALL2,0,.15,0); walze(g,.36,.4,FBLAU,0,2.2,0); walze(g,.42,.25,METALL2,0,H-.12,0);
    verschmelze(g); k.kreis(x,z,.42); k.verdecker(g,x,z,.45); });

  /* ---------- Möbel und Deko am Boden ---------- */
  const v=gruppe(sc,0,0,0);
  /* Kübelpflanzen an Wänden und Bänken */
  [[-17.0,-12.6,'ficus',1],[-7.9,-12.6,'hanf',1],[2.4,-12.7,'hanf',.9],[17.0,-12.6,'ficus',1],[-17.0,12.6,'ficus',1.05],[17.0,12.6,'hanf',1.1],[13.3,3.1,'ficus',.85],[-1.0,11.4,'hanf',.85]].forEach(([x,z,a,gr])=>{ kuebel(v,x,z,a,gr); k.kreis(x,z,.48*gr); });
  /* Wartebänke: Doppelreihe rechts, eine Reihe vorn links, eine Reihe am Fenster mit Blick nach draußen */
  FH.sitzreihe(sc,10.5,2.6,0,6); FH.sitzreihe(sc,10.5,3.6,Math.PI,6); k.kasten(10.5,3.1,4.1,1.9);
  FH.sitzreihe(sc,-4.0,11.4,0,5,0x2a8ad8); k.kasten(-4.0,11.4,3.3,.9);
  FH.sitzreihe(sc,16.8,4.5,Math.PI/2,5); k.kasten(16.8,4.5,.9,3.3);
  /* Sitzinsel mit großer Pflanze vorn in der Mitte */
  { const x=1.6, z=6.4; rohr(v,1.5,1.55,.45,WEISS,x,.23,z,24); rohr(v,1.45,1.45,.1,FBLAU,x,.5,z,24); flach(ring(v,1.46,.05,METALL2,x,.55,z)); kuebel(v,x,z,'ficus',1.2); k.kreis(x,z,1.6);
    rucksack(v,x+.4,.55,z+1.0,ORANGE); }
  rucksack(v,9.3,.5,2.65,ROT); rucksack(v,-5.0,.5,11.45,GRUEN);
  /* Gepäckwagen ineinander geschoben hinten rechts */
  [0,1,2,3].forEach(i=>gepaeckwagen(v,13.4+i*.42,-11.8)); k.kasten(14.1,-11.8,2.4,.9);
  /* Mülltrenner hinten links */
  [[-6.3,FBLAU],[-5.75,GELB],[-5.2,GRUEN]].forEach(([x,f])=>{ box(v,.5,.85,.5,f,x,.43,-12.9); box(v,.52,.06,.52,METALL2,x,.88,-12.9); walze(v,.09,.02,DUNKEL,x,.92,-12.9); }); k.kasten(-5.75,-12.9,1.7,.6);
  /* Schlange am Schalter: Absperrpfosten mit Band */
  absperrung(v,k,-13.6,-8.4,-6.2); absperrung(v,k,-12.0,-8.4,-2.4);
  /* hinter dem Schalter darf niemand laufen */
  k.kasten(-16.6,-4.2,1.8,3.8);
  /* Anzeige "Ankunft" an einer Stange nahe der linken Wand (Deko, klein und hoch) */
  { const a=gruppe(sc,-16.9,0,10.2); a.rotation.y=Math.PI/2;
    box(a,1.75,1.1,.12,DUNKEL,0,4.4,0); [-.5,.5].forEach(x=>walze(a,.03,2.0,METALL2,x,6.0,0));
    schirm(a,ankunftBild(),1.6,1.0,0,4.4,.07);
    verschmelze(a); }
  FH.sparsam(v); ohneSchatten(v);

  /* ---------- Bodenschmuck (flach, nicht fest) ---------- */
  const bd=gruppe(sc,0,0,0);
  box(bd,.26,.008,24.6,FBLAU,AX,.012,.1); box(bd,.08,.008,24.6,WEISS,AX+.26,.014,.1);
  box(bd,B,.008,.5,0xc8c2b8,0,.01,-12.9); box(bd,.5,.008,T,0xc8c2b8,-17.4,.01,0);
  box(bd,4.6,.01,1.4,0x5a6470,1.0,.012,12.9);
  verschmelze(bd); ohneSchatten(bd);

  /* ---------- Licht: zwei helle Raumlichter (mit dem Gang drei Punktlichter) ---------- */
  [[-8,4.8,-3],[9,4.8,2]].forEach(([x,y,z])=>{ const l=new THREE.PointLight(0xfff4e4,.25,18,1.5); l.position.set(x,y,z); sc.add(l); });

  /* ---------- Leben ---------- */
  const leute=gruppe(sc,0,0,0);
  /* Mitarbeiterin hinter dem Check-in-Schalter mit Headset, winkt */
  { const f=FH.person(k,leute,-16.4,-4.4,Math.PI/2,{ farbe:FBLAU, hose:UNIFORM, rock:true, haar:0x4a2a14, winkt:true, phase:1 }); FH.headset(f);
    const tuch=gruppe(f.rumpf,0,0,0); ball(tuch,.12,GELB,0,1.44,.2,1.3,.5,.6); verschmelze(tuch); }
  k.kreis(-16.4,-4.4,.45);
  /* Familie in der Schlange: Mutter, Kind (winkt), Vater mit Rollkoffer */
  FH.person(k,leute,-11.3,-4.7,-Math.PI/2+.15,{ rock:true, farbe:LILA, haar:0x6a3a14, phase:2 }); k.kreis(-11.3,-4.7,.45);
  FH.kind(k,leute,-11.2,-3.6,-Math.PI/2+.6,{ farbe:GELB, haar:0xd8a040, winkt:true, phase:3 }); k.kreis(-11.2,-3.6,.4);
  FH.reisende(k,leute,-9.9,-4.4,-Math.PI/2,{ farbe:0x3a8a5a, haar:0x2a1a10, koffer:BLAU, phase:4, ruhig:false }); k.kreis(-9.9,-4.4,.45); k.kreis(-9.4,-3.9,.35);
  /* Kind am Fenster winkt den Flugzeugen */
  FH.kind(k,leute,16.7,.4,Math.PI/2-.3,{ farbe:ROT, haar:0x2a1a10, haut:0xc89068, winkt:true, phase:5 }); k.kreis(16.7,.4,.4);
  /* Reisende ziehen Rollkoffer durch die Halle (nicht fest); die Figur schaut nach +z, laeufer() erwartet +x */
  const PFAD=[[-7,9.3],[6.4,9.3],[6.4,-.8],[-7,-.8]];
  [[0,0xd85a3a,0x5a3418,ROT,false],[16,0x6a9ad8,0xd8a040,GELB,true],[32,0x8a6ab0,0x1a1410,TUERKIS,false]].forEach(([start,farbe,haar,koffer,rock],i)=>{
    const w=gruppe(sc,0,0,0), f=FH.reisende(k,w,0,0,Math.PI/2,{ farbe, haar, koffer, rock, hose:i===1?0x3a3a48:0x3b4a6b, ruhig:true });
    laeufer(k,w,PFAD,.85,start,4.5);
    k.anim.push(t=>{ f.armL.rotation.x=Math.sin(t*3.2+i)*.35; f.kopf.rotation.y=Math.sin(t*.7+i*2)*.25; }); });
  /* eine Pilotin geht mit ihrem Koffer zu den Gates und zurück */
  { const w=gruppe(sc,0,0,0), f=FH.pilot(k,w,0,0,Math.PI/2,{ rock:true, haar:0x8a4a1a, ruhig:true });
    FH.rollkoffer(f.g,.42,0,-.5,0,UNIFORM,.9,true); f.armR.rotation.z=-.15; f.armR.rotation.x=.25;
    laeufer(k,w,[[2.4,-8.6],[15.2,-8.6],[15.2,-2.6],[2.4,-2.6]],.8,5,4.5);
    k.anim.push(t=>{ f.armL.rotation.x=Math.sin(t*3+1)*.3; f.kopf.rotation.y=Math.sin(t*.6)*.3; }); }
  /* Putzmaschine fährt langsam ihre Runde, ein Reinigungsmann schiebt sie */
  { const w=gruppe(sc,0,0,0), m=gruppe(w,0,0,0);
    box(m,.95,.5,.66,0x2a7ad8,.42,.42,0); box(m,.9,.12,.62,GELB,.42,.72,0); walze(m,.2,.1,DUNKEL,.6,.82,0); box(m,1.0,.14,.72,DUNKEL,.42,.1,0);
    [-1,1].forEach(s=>{ const r=walze(m,.12,.06,SCHWARZ,.1,.12,s*.36); r.rotation.x=Math.PI/2; strich(m,[0,.6,s*.26],[-.18,1.0,s*.26],.025,METALL2); });
    quer(walze(m,.035,.62,SCHWARZ,-.18,1.0,0)).rotation.y=Math.PI/2; box(m,.3,.2,.04,WEISS,.9,.45,0).rotation.y=Math.PI/2;
    verschmelze(m);
    const blink=new THREE.MeshLambertMaterial({color:0xf28a1a,emissive:0x000000}); hell(ball(m,.08,blink,.6,.95,0));
    const f=FH.personal(k,w,-.62,0,Math.PI/2,{ ruhig:true, haar:0x2a1a10, haut:0xc89068 }); f.armL.rotation.x=-.95; f.armR.rotation.x=-.95;
    laeufer(k,w,[[-5.6,3.4],[-1.3,3.4],[-1.3,6.6],[-5.6,6.6]],.45,0,3);
    k.anim.push(t=>{ blink.emissive.setHex(t%1<.5?0xe86a10:0x000000); f.kopf.rotation.y=Math.sin(t*.5)*.2; }); }

  return { tuer, start:[-1.0,0] };
}

/* Verstecke für den Edelstein */
const verstecke=[[-15.6,-11.8],[-9.2,-12.2],[3.6,-12.2],[11.8,-12.4],[17.0,-10.2],[-16.9,-7.2],[-8.0,-7.0],[-7.6,-3.2],[-13.6,2.6],[-16.7,7.6],
  [-15.6,12.4],[-9.6,10.6],[-6.4,12.4],[-2.6,12.6],[3.6,3.6],[8.4,1.4],[13.8,5.4],[17.0,7.4],[11.6,12.3],[13.6,-6.8]];

/* Gegenstände: Reihenfolge = ort 1 bis 10. steh = Platz der Figur davor, treffer = Tippfläche [Breite, Höhe, Tiefe] */
const gegenstaende=[
  { x:-3.0, z:HINTEN, wand:'hinten', steh:[-3.0,-11.3], kasten:[5.4,.8], treffer:[5.3,3.3,.7], trefferY:1.45, baue(g){ /* 1 Abflugtafel */
      box(g,5.4,3.25,.18,DUNKEL,0,3.1,.09); box(g,5.5,.14,.24,METALL2,0,4.78,.12); box(g,5.5,.14,.24,METALL2,0,1.42,.12);
      schirm(g,FH.anzeigeBild('Abflug',[['08:15','Paris','Möwe 12','Gate offen'],['08:40','Rom','Sonne 7','pünktlich'],['09:05','London','Wolke 3','Boarding'],
        ['09:30','Madrid','Stern 21','pünktlich'],['10:10','Oslo','Mond 5','später'],['10:45','Athen','Delfin 9','pünktlich'],['11:20','Wien','Adler 4','pünktlich']],768,448),5.1,2.97,0,3.1,.19);
      [-2.2,2.2].forEach(a=>{ box(g,.12,2.2,.12,METALL2,a,5.9,.12); });
      ohneSchatten(g); } },
  { x:-15.2, z:.6, dreh:Math.PI/2, steh:[-13.4,.6], kasten:[1.3,1.3], treffer:[1.2,1.7,1.1], baue(g){ /* 2 Gepäckwaage */
      box(g,1.1,.12,.9,METALL2,0,.06,.08); box(g,1.0,.04,.8,DUNKEL,0,.14,.08); for(let i=0;i<6;i++) box(g,.92,.012,.03,0x5a5a60,0,.165,-.22+i*.12);
      for(let i=0;i<6;i++) box(g,.18,.1,.02,i%2?SCHWARZ:GELB,-.45+i*.18,.06,.54);
      box(g,.22,1.25,.16,METALL,0,.72,-.42); box(g,.6,.42,.16,FBLAU,0,1.45,-.4); box(g,.62,.06,.18,WEISS,0,1.69,-.4);
      schirm(g,waageBild(),.5,.22,0,1.47,-.315);
      /* Schild mit Gewicht-Zeichen */
      box(g,.3,.24,.03,WEISS,0,1.0,-.33); box(g,.16,.1,.035,DUNKEL,0,.96,-.32); ring(g,.035,.012,DUNKEL,0,1.04,-.315); } },
  { x:12.0, z:-5.5, steh:[12.0,-3.7], kasten:[1.5,1.1], treffer:[1.4,1.6,1.0], baue(g){ /* 3 Stempel-Pult */
      box(g,1.0,.06,.7,METALL2,0,.03,0); box(g,.5,1.0,.36,FBLAU,0,.55,0); box(g,.52,.08,.38,WEISS,0,.6,0);
      schirm(g,schildBild('Reisestempel','#1d4e9a','#ffffff'),.48,.11,0,.85,.185);
      const p=gruppe(g,0,1.1,0); p.rotation.x=.22;
      box(p,1.3,.08,.8,WEISS,0,0,0); box(p,1.34,.04,.06,FBLAU,0,.02,.41);
      /* Stempel mit rotem Knauf, Stempelkissen, gestempelte Karten, kleines Heft */
      box(p,.22,.08,.16,DUNKEL,-.3,.08,.05); walze(p,.045,.22,HOLZ2,-.3,.23,.05); ball(p,.08,ROT,-.3,.38,.05);
      box(p,.34,.04,.24,DUNKEL,.05,.06,.05); box(p,.3,.02,.2,FBLAU,.05,.085,.05);
      box(p,.3,.02,.2,CREME,.4,.05,.12); hell(flach(ring(p,.06,.012,ROT,.4,.07,.12))); box(p,.3,.02,.2,CREME,.42,.06,-.18).rotation.y=.3; hell(flach(ring(p,.05,.012,BLAU,.42,.08,-.18)));
      box(p,.18,.03,.24,DUNKELBLAU,-.5,.06,-.2);
      /* Ständer mit zwei weiteren Stempeln */
      box(g,.32,.06,.14,METALL2,.0,1.2,-.38); [-.08,.08].forEach((a,i)=>{ walze(g,.035,.16,HOLZ2,a,1.31,-.38); ball(g,.055,[GELB,GRUEN][i],a,1.42,-.38); }); } },
  { x:5.0, z:4.2, steh:[5.0,6.0], kasten:[1.2,.9], treffer:[1.2,1.5,.8], baue(g){ /* 4 Koffer mit Aufklebern (aufrecht, leicht gedreht) */
      const s=gruppe(g,0,0,0); s.rotation.y=-.35;
      box(s,.95,1.05,.42,0xa8622c,0,.62,0); box(s,.97,.06,.44,HOLZ3,0,1.12,0); box(s,.97,.06,.44,HOLZ3,0,.12,0);
      [-1,1].forEach(a=>[-1,1].forEach(b=>box(s,.1,.1,.44,0x5a3418,a*.45,.62+b*.48,0)));
      [-.25,.25].forEach(a=>box(s,.07,1.06,.44,HOLZ3,a,.62,0));
      box(s,.3,.05,.06,HOLZ3,0,1.24,0); [-.14,.14].forEach(a=>box(s,.04,.1,.06,HOLZ3,a,1.18,0));
      [-.38,.38].forEach(a=>ball(s,.05,SCHWARZ,a,.05,-.14)); [-.38,.38].forEach(a=>ball(s,.05,SCHWARZ,a,.05,.14));
      FH.tafel(s,aufkleberBild(),.86,.96,0,.62,.215);
      /* Kofferanhänger am Griff */
      strich(s,[.1,1.2,.03],[.18,1.02,.05],.008,ROT); box(s,.12,.16,.02,GELB,.2,.96,.06);
      /* Aufkleber an der Seite */
      [[.75,.12,GRUEN],[.4,-.1,ROT]].forEach(([y,c,f])=>{ const a=walze(s,.09,.01,f,.48,y,c); a.rotation.z=Math.PI/2; }); } },
  { x:-15.0, z:-4.2, dreh:Math.PI/2, steh:[-13.3,-4.2], kasten:[1.2,3.6], treffer:[3.5,1.9,1.1], baue(g){ /* 5 Check-in-Schalter */
      box(g,3.4,1.05,.9,WEISS,0,.53,0); box(g,3.42,.72,.04,FBLAU,0,.5,.46); box(g,3.42,.06,.05,WEISS,0,.9,.47); box(g,3.42,.1,.92,METALL2,0,.05,0);
      box(g,3.5,.08,1.0,METALL,0,1.1,0); box(g,3.5,.22,.14,0xd8dce2,0,1.24,.44);
      /* Bildschirm (Rückseite zum Gast), Tastatur, Drucker für Bordkarten, Bordkarten, Pflanze */
      box(g,.75,.48,.06,DUNKEL,-.5,1.55,-.15); walze(g,.04,.2,METALL2,-.5,1.24,-.18); box(g,.6,.04,.22,DUNKEL,-.5,1.16,-.35);
      box(g,.38,.2,.32,METALL2,.6,1.24,-.12); box(g,.22,.02,.12,WEISS,.6,1.36,.02);
      box(g,.24,.03,.1,WEISS,1.05,1.36,.42); box(g,.24,.01,.03,FBLAU,1.05,1.38,.4);
      FH.topfblume(g,-1.4,1.14,-.2,GELB,.7);
      /* Anzeige auf einer Stange am Schalter */
      walze(g,.04,1.3,METALL2,1.5,1.8,.3); box(g,1.0,.38,.08,DUNKEL,1.5,2.55,.3);
      schirm(g,FH.anzeigeBild('Check-in 1',[['08:15','Paris','Möwe 12','']],512,160),.94,.3,1.5,2.55,.345); } },
  { x:-12.5, z:HINTEN, wand:'hinten', steh:[-12.5,-11.3], kasten:[4.7,.8], treffer:[4.7,2.3,.7], trefferY:2.1, baue(g,k){ /* 6 Weltuhr */
      box(g,4.7,2.0,.12,FBLAU,0,3.25,.06); box(g,4.8,.08,.16,METALL2,0,4.26,.08); box(g,4.8,.08,.16,METALL2,0,2.24,.08);
      schirm(g,staedteBild(),4.4,.41,0,2.56,.13);
      const zeit=[[10,10],[9,10],[4,10],[6,10]];
      [-1.65,-.55,.55,1.65].forEach((x,i)=>{ const u=gruppe(g,x,3.45,0);
        flach(walze(u,.44,.08,WEISS,0,0,.14)); flach(ring(u,.44,.05,METALL,0,0,.18));
        for(let j=0;j<12;j++){ const a=j*Math.PI/6; box(u,j%3?.03:.05,j%3?.07:.12,.02,DUNKEL,Math.sin(a)*.34,Math.cos(a)*.34,.19).rotation.z=-a; }
        const [hh,mm]=zeit[i];
        const st=gruppe(u,0,0,.2); st.rotation.z=-(hh+mm/60)*Math.PI/6; box(st,.05,.2,.02,DUNKEL,0,.09,0);
        const mi=gruppe(u,0,0,.21); mi.rotation.z=-mm*Math.PI/30; box(mi,.035,.3,.02,DUNKEL,0,.13,0);
        const se=lebt(u,0,0,.23); box(se,.015,.34,.01,ROT,0,.12,0); ball(se,.03,ROT,0,0,0);
        k.anim.push(t=>{ se.rotation.z=-Math.floor(t+i*7)*Math.PI/30; }); });
      ohneSchatten(g); } },
  { x:1.0, z:-2.5, steh:[1.0,-.6], r:.55, treffer:[1.0,2.8,1.0], baue(g,k){ /* 7 Infosäule */
      walze(g,.5,.08,METALL2,0,.04,0); box(g,.62,2.0,.52,FBLAU,0,1.08,0); box(g,.64,.06,.54,WEISS,0,.5,0);
      box(g,.56,.74,.06,DUNKEL,0,1.35,.26); schirm(g,infoschirmBild(),.48,.62,0,1.35,.295);
      box(g,.5,.2,.08,METALL2,0,.85,.27); ball(g,.07,GELB,-.12,.85,.32,1,1,.5); for(let i=0;i<4;i++) box(g,.14,.015,.02,DUNKEL,.12,.79+i*.04,.315);
      box(g,.72,.56,.62,WEISS,0,2.36,0); box(g,.74,.06,.64,FBLAU,0,2.08,0); box(g,.74,.06,.64,FBLAU,0,2.64,0);
      const i=iBild(); schirm(g,i,.46,.46,0,2.36,.315); { const s=schirm(g,i,.46,.46,.365,2.36,0); s.rotation.y=Math.PI/2; } { const s=schirm(g,i,.46,.46,-.365,2.36,0); s.rotation.y=-Math.PI/2; }
      verschmelze(g); k.verdecker(g,1.0,-2.5,.55); } },
  { x:14.4, z:9.4, steh:[14.4,11.3], kasten:[3.9,.9], treffer:[3.9,3.3,.9], baue(g,k){ /* 8 Fahnenständer */
      box(g,3.8,.14,.6,METALL2,0,.07,0); box(g,3.82,.04,.62,FBLAU,0,.15,0);
      const FAHNEN=[[[0x1c1814,0xd83a2a,0xf2c14e],false],[[0x1d4e9a,0xfaf8f2,0xd83a2a],true],[[0x3a9a4a,0xfaf8f2,0xd83a2a],true],[[0xd83a2a,0xfaf8f2,0xd83a2a],false],[[0xc8322a,0xfaf8f2,0x1d4e9a],false]];
      const F=FAHNEN.map(([farben,senkrecht],i)=>{ const x=-1.7+i*.85;
        walze(g,.18,.06,METALL,x,.17,0); walze(g,.035,3.1,METALL,x,1.7,0); ball(g,.07,GOLD,x,3.28,0);
        const f=lebt(g,x+.035,2.86,0);
        farben.forEach((c,j)=>{ if(senkrecht) box(f,.24,.48,.02,c,.12+j*.24,0,0); else box(f,.72,.16,.02,c,.36,.16-j*.16,0); });
        verschmelze(f); return f; });
      k.anim.push(t=>F.forEach((f,i)=>{ f.rotation.y=Math.sin(t*1.4+i*1.7)*.28; f.rotation.z=Math.sin(t*2.1+i)*.03; })); } },
  { x:-16.6, z:5.0, dreh:Math.PI/2, steh:[-14.8,5.0], kasten:[1.0,1.0], treffer:[.9,2.3,.8], baue(g){ /* 9 Check-in-Automat */
      box(g,.8,.1,.62,METALL2,0,.05,0); box(g,.7,1.15,.5,WEISS,0,.65,0); [-1,1].forEach(v=>box(g,.05,1.9,.56,FBLAU,v*.37,1.0,0));
      box(g,.7,.6,.4,WEISS,0,1.5,-.05);
      const s=gruppe(g,0,1.5,.16); s.rotation.x=-.32; box(s,.62,.5,.06,DUNKEL,0,0,0); schirm(s,automatBild(),.54,.41,0,0,.035);
      /* Schlitz für die Bordkarte (eine schaut heraus), Kartenleser, Glasplatte für den Pass */
      box(g,.32,.05,.06,DUNKEL,0,1.02,.26); { const t=box(g,.18,.01,.1,WEISS,0,1.0,.3); t.rotation.x=.35; }
      box(g,.14,.18,.05,DUNKEL,.2,.86,.26); hell(box(g,.04,.04,.02,mat(0x40e060,{emissive:0x20a040}),.2,.92,.29));
      box(g,.34,.03,.24,0x24385a,-.12,1.18,.2); box(g,.38,.05,.28,METALL2,-.12,1.15,.2);
      /* Schild oben */
      box(g,.8,.28,.08,FBLAU,0,2.05,-.05); schirm(g,schildBild('Check-in','#1d4e9a','#ffffff'),.72,.16,0,2.05,-.005); } },
  { x:-11.5, z:9.6, steh:[-11.5,11.4], kasten:[1.2,.8], treffer:[1.2,2.0,.8], baue(g){ /* 10 Prospektständer: Drahtständer mit schräg eingesteckten Reiseheften */
      walze(g,.42,.04,METALL2,0,.02,0); box(g,.08,.1,.5,METALL2,0,.07,0);
      [-1,1].forEach(v=>walze(g,.018,1.85,METALL,v*.5,.95,-.1));
      for(let i=0;i<5;i++){ const y=.3+i*.36; quer(walze(g,.012,1.0,METALL,0,y,-.1)); }
      [-.25,0,.25].forEach(a=>walze(g,.01,1.6,METALL,a,.95,-.1));
      const tex=[prospektBild(0),prospektBild(1)];
      [.36,.72,1.08,1.44].forEach((y,i)=>{
        quer(walze(g,.014,1.02,METALL,0,y,.13)); quer(walze(g,.014,1.02,METALL,0,y-.02,-.02));
        [-1,1].forEach(v=>strich(g,[v*.5,y-.02,-.08],[v*.5,y,.13],.012,METALL));
        const p=gruppe(g,0,y+.15,.04); p.rotation.x=-.28;
        [-.33,0,.33].forEach((a,j)=>box(p,.31,.32,.015,[ROT,BLAU,GELB,GRUEN,ORANGE,LILA][(i*3+j)%6],a,0,-.012));
        schirm(p,tex[i%2],.98,.34,0,0,.0,true); });
      /* Schild oben: Reisehefte */
      box(g,1.04,.22,.04,FBLAU,0,1.98,-.1); schirm(g,schildBild('Reisehefte','#1d4e9a','#ffffff'),.98,.19,0,1.98,-.075); } }
];

return { titel:'Die Check-in-Halle', breite:B, tiefe:T, oben:['40,52,70','120,150,190','205,222,240'], baue, gegenstaende, verstecke };
})();

/* Raum 2: Das Gepäckband. Graue Gepäckhalle mit kühlem Licht (hohe Fensterbänder, lange Leuchtröhren), graue Fliesen,
   in der Mitte ein großes ovales Gepäckband mit Stahllamellen, auf dem bunte Koffer im Kreis fahren. Von oben kommt eine
   Rutsche aus einem Kasten an der Decke, aus der immer wieder ein Koffer aufs Band rutscht.
   Leben: Reisende warten am Band, einer greift nach einem Koffer, ein Kind sitzt auf einem Koffer und winkt,
   eine Familie mit Koffer, ein Gepäckarbeiter mit Warnweste schiebt eine Reihe leerer Gepäckwagen,
   eine Reinigungskraft schiebt ihren Putzwagen durch die Halle.
   Gegenstände 1 bis 8 wie im 2D-Szenario, 9 (Sperrgepäck-Ausgabe) und 10 (Schließfächer) sind neu.
   Ausgang: die Gepäckklappe (Gummilamellen-Klappe) in der Rückwand links bei x = -9; die Gummistreifen schieben sich
   zur Seite, dahinter ein Tunnel mit einem Gepäckband. Das Zahlenschloss hängt rechts neben der Klappe. */
RAEUME3D.flughafen[1] = (function(){
const { HOLZ, HOLZ2, HOLZ3, HELLHOLZ, LAUB, LAUB2, LAUB3, ROT, GRUEN, BLAU, HELLBLAU, GELB, ORANGE, PAPPE, CREME, WEISS, SCHWARZ, GOLD, METALL, METALL2, DUNKEL, HAUT,
  MINT, ROSA, LILA, FBLAU, WESTE } = FH;
const B=36, T=27, H=6.4, HINTEN=-13.5;
const AX=-9, OB=3.4, OH=3.4;               /* Gepäckklappe: Mitte, Breite, Höhe der Öffnung */
const CX=1.5, CZ=-6.0, LG=8, R=2.4;        /* Gepäckband: Mitte, Länge der geraden Stücke, Radius der Bandmitte */
const KX=CX-3.5;                           /* Rutsche aus dem Deckenkasten */
const TEAL=0x2f7a8a, GUMMI=0x3a3e48, GUMMI2=0x4a505c, BETON=0x6a7078, WANDGRAU=0xb8c0ca;

const hell=m=>{ m.castShadow=false; return m; };
const flach=m=>{ m.rotation.x=Math.PI/2; return m; };   /* Walze nach vorn bzw. Ring flach legen */
const quer=m=>{ m.rotation.z=Math.PI/2; return m; };    /* Walze entlang x */
const ohneSchatten=g=>g.traverse(m=>{ if(m.isMesh) m.castShadow=false; });
const lebt=(par,x,y,z)=>{ const g=gruppe(par,x,y,z); g.userData.lebendig=true; return g; };
const schrift=(g,text,px,farbe,x,y,ausr)=>{ g.fillStyle=farbe; g.font='700 '+px+'px Andika, Arial, sans-serif'; g.textAlign=ausr||'center'; g.textBaseline='middle'; g.fillText(text,x,y); };
const leucht=c=>mat(c,{emissive:c});

/* ---------- Weg des Gepäckbands (Stadion-Form): s -> [x, z, Drehung] ---------- */
const UMFANG=2*LG+2*Math.PI*R;
function bahn(s){
  s=((s%UMFANG)+UMFANG)%UMFANG; const h=LG/2, bog=Math.PI*R;
  if(s<LG) return [CX-h+s, CZ+R, 0];
  s-=LG; if(s<bog){ const th=s/R; return [CX+h+R*Math.sin(th), CZ+R*Math.cos(th), th]; }
  s-=bog; if(s<LG) return [CX+h-s, CZ-R, Math.PI];
  s-=LG; const th=s/R; return [CX-h-R*Math.sin(th), CZ-R*Math.cos(th), th+Math.PI];
}

/* ---------- Bilder ---------- */
function foerderSchildBild(){
  return bild(512,224,(g)=>{ g.fillStyle='#f2c14e'; g.fillRect(0,0,512,224); g.strokeStyle='#6a5a10'; g.lineWidth=10; g.strokeRect(5,5,502,214);
    g.fillStyle='#222222'; g.fillRect(10,10,492,58); schrift(g,'GEPÄCKBAND',40,'#ffffff',256,40);
    /* Koffer-Bild */
    g.fillStyle='#222222'; g.fillRect(40,104,88,74); g.lineWidth=8; g.strokeStyle='#222222'; g.strokeRect(66,88,36,20); g.fillStyle='#f2c14e'; g.fillRect(56,124,56,6); g.fillRect(56,150,56,6);
    /* Band unter dem Koffer */
    g.fillStyle='#222222'; g.fillRect(30,186,110,10); [44,84,124].forEach(x=>{ g.beginPath(); g.arc(x,202,8,0,7); g.fill(); });
    /* dicker Pfeil */
    g.beginPath(); g.moveTo(190,128); g.lineTo(380,128); g.lineTo(380,96); g.lineTo(470,148); g.lineTo(380,200); g.lineTo(380,168); g.lineTo(190,168); g.closePath(); g.fill(); });
}
function bandNummerBild(){
  return bild(256,256,(g)=>{ g.fillStyle='#1a2a4a'; g.fillRect(0,0,256,256);
    schrift(g,'BAND',38,'#ffffff',128,34); schrift(g,'3',170,'#f2c14e',128,138); g.fillStyle='#2ecc71'; g.fillRect(20,218,216,22); });
}
function wetterBild(){
  return bild(512,384,(g)=>{ g.fillStyle='#bfe0f0'; g.fillRect(0,0,512,384);
    g.fillStyle='#8cc06a'; g.beginPath(); g.moveTo(40,160); g.quadraticCurveTo(80,60,170,100); g.quadraticCurveTo(230,60,270,120); g.quadraticCurveTo(320,190,260,230); g.quadraticCurveTo(200,290,120,262); g.quadraticCurveTo(30,250,40,160); g.fill();
    g.beginPath(); g.moveTo(340,90); g.lineTo(420,70); g.lineTo(470,150); g.lineTo(390,180); g.closePath(); g.fill();
    g.fillStyle='#6aa850'; g.beginPath(); g.arc(150,190,18,0,7); g.fill();
    /* Sonne */
    g.strokeStyle='#f2a01e'; g.lineWidth=8; for(let i=0;i<8;i++){ const a=i*Math.PI/4; g.beginPath(); g.moveTo(130+Math.cos(a)*40,130+Math.sin(a)*40); g.lineTo(130+Math.cos(a)*58,130+Math.sin(a)*58); g.stroke(); }
    g.fillStyle='#f2c14e'; g.beginPath(); g.arc(130,130,32,0,7); g.fill();
    /* Wolke mit Regen */
    g.fillStyle='#ffffff'; [[380,110,30],[414,100,36],[446,116,26]].forEach(([x,y,r])=>{ g.beginPath(); g.arc(x,y,r,0,7); g.fill(); }); g.fillRect(360,110,100,32);
    g.strokeStyle='#2e86c1'; g.lineWidth=7; [380,410,440].forEach(x=>{ g.beginPath(); g.moveTo(x,154); g.lineTo(x-8,184); g.stroke(); });
    /* kleine Wolke über dem Land */
    g.fillStyle='#ffffff'; [[230,190,20],[254,182,24],[276,192,18]].forEach(([x,y,r])=>{ g.beginPath(); g.arc(x,y,r,0,7); g.fill(); });
    /* Zahlen für die Wärme */
    g.fillStyle='rgba(255,255,255,.85)'; g.fillRect(70,214,70,40); g.fillRect(330,200,74,40); schrift(g,'18°',30,'#c0392b',105,235); schrift(g,'12°',30,'#2e6cb0',367,221);
    g.fillStyle='#ffffff'; g.fillRect(0,312,512,72); g.fillStyle='#9aa4ac'; g.fillRect(40,342,432,10);
    g.strokeStyle='#5a6a7a'; g.lineWidth=12; g.strokeRect(6,6,500,372); });
}
function regelBild(){
  return bild(256,256,(g)=>{ g.fillStyle='#ffffff'; g.fillRect(0,0,256,256); g.fillStyle='#c0392b'; g.fillRect(0,0,256,58);
    schrift(g,'GEPÄCK',34,'#ffffff',128,30);
    [86,128,170,212].forEach((y,i)=>{ g.fillStyle='#2ecc71'; g.beginPath(); g.arc(30,y,13,0,7); g.fill(); g.strokeStyle='#ffffff'; g.lineWidth=4; g.beginPath(); g.moveTo(23,y); g.lineTo(29,y+6); g.lineTo(38,y-6); g.stroke();
      g.fillStyle='#6a6a7a'; g.fillRect(56,y-7,i%2?140:176,14); });
    g.strokeStyle='#c0392b'; g.lineWidth=10; g.strokeRect(5,5,246,246); });
}
function fundBild(){ return bild(256,72,(g)=>{ g.fillStyle='#f6e8c0'; g.fillRect(0,0,256,72); g.strokeStyle='#6a4a22'; g.lineWidth=6; g.strokeRect(3,3,250,66); schrift(g,'FUNDBÜRO',38,'#6a4a22',128,38); }); }
function sperrBild(){
  return bild(512,128,(g)=>{ g.fillStyle='#1d4e9a'; g.fillRect(0,0,512,128); g.strokeStyle='#ffffff'; g.lineWidth=6; g.strokeRect(6,6,500,116);
    /* Fahrrad-Bild */
    g.strokeStyle='#ffffff'; g.lineWidth=7; [[60,80],[140,80]].forEach(([x,y])=>{ g.beginPath(); g.arc(x,y,26,0,7); g.stroke(); });
    g.beginPath(); g.moveTo(60,80); g.lineTo(92,40); g.lineTo(130,40); g.lineTo(140,80); g.moveTo(92,40); g.lineTo(100,80); g.lineTo(130,40); g.stroke();
    schrift(g,'SPERRGEPÄCK',50,'#ffffff',330,66); });
}
function faecherBild(){
  /* Nummern und Schlüssellöcher auf durchsichtigem Grund, passend zu 4 x 3 Fächern */
  return bild(512,288,(g)=>{ g.clearRect(0,0,512,288);
    for(let r=0;r<3;r++) for(let c=0;c<4;c++){ const x=c*128, y=r*96, n=r*4+c+1; if(n===6) continue;
      g.fillStyle='rgba(255,255,255,.92)'; g.beginPath(); g.arc(x+30,y+28,19,0,7); g.fill(); schrift(g,String(n),26,'#1a2a4a',x+30,y+29);
      g.fillStyle='#2a2a2a'; g.beginPath(); g.arc(x+104,y+48,6,0,7); g.fill(); g.fillRect(x+102,y+48,4,12); } });
}
/* Riffelblech: metallgrau mit schrägen Rauten */
function riffelBild(){ return bild(128,128,(g)=>{ g.fillStyle='#8a929c'; g.fillRect(0,0,128,128);
  for(let r=0;r<8;r++) for(let c=0;c<8;c++){ const x=c*16+(r%2)*8, y=r*16; g.save(); g.translate(x+4,y+8); g.rotate((r+c)%2?.7:-.7);
    g.fillStyle='#a8b0ba'; g.fillRect(-6,-1.5,12,3); g.fillStyle='#6a727c'; g.fillRect(-6,1.5,12,1.5); g.restore(); } }); }

/* ---------- kleine Bausteine ---------- */
/* leerer Gepäckwagen (Flughafen-Wagen), Länge entlang +x, Griff am Ende -x */
function gepaeckwagen(par,x,z,dreh){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh||0;
  box(g,1.0,.05,.62,METALL,0,.22,0); [-.28,.28].forEach(v=>box(g,1.0,.07,.05,METALL2,0,.19,v)); box(g,.05,.26,.62,METALL,.5,.33,0);
  [-.42,.42].forEach(a=>[-.27,.27].forEach(v=>{ flach(walze(g,.08,.05,SCHWARZ,a,.08,v)); box(g,.04,.12,.04,METALL2,a,.15,v); }));
  [-.27,.27].forEach(v=>{ strich(g,[-.44,.22,v],[-.56,1.06,v],.025,METALL); strich(g,[-.47,.6,v],[.1,.6,v],.02,METALL2); });
  [.45,.75].forEach(y=>box(g,.03,.03,.56,METALL2,-.48-(y-.22)*.12,y,0));
  flach(walze(g,.045,.72,FBLAU,-.57,1.07,0));
  return g;
}
/* Kinderwagen (Blick nach +x): Wanne mit Verdeck, vier Räder, Schiebegriff */
function kinderwagen(par,x,y,z,dreh){
  const g=gruppe(par,x,y,z); g.rotation.y=dreh||0;
  box(g,.95,.42,.55,0x6a8ac8,0,.72,0); box(g,.85,.06,.5,WEISS,0,.95,0);
  const v=ball(g,.4,0x4a6aa8,-.3,.92,0,1,.9,.72); v.scale.set(.42,.38,.29);
  [-1,1].forEach(s=>{ [-.35,.35].forEach(a=>{ ring(g,.16,.035,SCHWARZ,a,.17,s*.3); flach(walze(g,.03,.07,METALL,a,.17,s*.3)); });
    strich(g,[-.35,.17,s*.28],[0,.52,s*.25],.022,METALL2); strich(g,[.35,.17,s*.28],[0,.52,s*.25],.022,METALL2); strich(g,[.4,.75,s*.25],[.75,1.15,s*.25],.025,METALL2); });
  flach(walze(g,.04,.56,SCHWARZ,.75,1.15,0));
  return g;
}
/* Fahrrad (Länge entlang x, Räder in der x-y-Ebene) */
function fahrrad(par,x,y,z,dreh,farbe){
  const g=gruppe(par,x,y,z); g.rotation.y=dreh||0; const F=farbe||ROT;
  [-.55,.55].forEach(a=>{ ring(g,.32,.035,SCHWARZ,a,.34,0); ring(g,.26,.01,METALL,a,.34,0); flach(walze(g,.05,.08,METALL2,a,.34,0)); });
  const P=(a,b)=>strich(g,[a[0],a[1],0],[b[0],b[1],0],.025,F);
  const RH=[-.55,.34], BB=[-.05,.36], S=[-.18,.88], HD=[.38,.86], FH2=[.55,.34];
  P(RH,BB); P(RH,S); P(BB,S); P(BB,HD); P(S,HD); P(HD,FH2);
  box(g,.26,.06,.12,SCHWARZ,-.2,.92,0); strich(g,[.38,.86,0],[.36,1.0,0],.022,METALL2); flach(walze(g,.022,.5,METALL2,.36,1.0,0));
  [-1,1].forEach(v=>ball(g,.04,SCHWARZ,.36,1.0,v*.25,1,1,1.5));
  flach(walze(g,.06,.04,METALL2,-.05,.36,0)); [-1,1].forEach(v=>box(g,.12,.03,.06,SCHWARZ,-.05+v*.1,.36-v*.1,v*.08));
  return g;
}
/* Säule: rund, hellgrau, blaues Band, gelb-schwarzer Rammschutz unten */
function saeule(k,sc,x,z){
  const g=gruppe(sc,x,0,z);
  walze(g,.46,H,0xd4d8de,0,H/2,0); walze(g,.5,.5,GELB,0,.25,0); [.1,.3].forEach(y=>walze(g,.505,.08,SCHWARZ,0,y+.04,0));
  walze(g,.48,.4,FBLAU,0,2.6,0); walze(g,.485,.06,WEISS,0,2.35,0); walze(g,.55,.25,METALL2,0,H-.12,0);
  verschmelze(g); k.kreis(x,z,.55); k.verdecker(g,x,z,.55);
}
function muelleimer(par,x,z,f){ rohr(par,.26,.22,.75,f,x,.38,z,12); walze(par,.28,.08,METALL2,x,.78,z); ball(par,.05,METALL,x,.84,z); }
/* sitzendes Kind, Sitzfläche bei y, Blick nach +z */
function sitzkind(k,par,x,y,z,dreh,o){
  o=o||{}; const g=gruppe(par,x,y,z); g.rotation.y=dreh||0; g.userData.lebendig=true; g.scale.setScalar(o.gr||1);
  const K=o.farbe===undefined?ROSA:o.farbe, HO=o.hose===undefined?0x3b4a6b:o.hose, HH=o.haut||HAUT;
  const r=gruppe(g,0,0,0);
  [-1,1].forEach(v=>{ strich(r,[v*.1,.09,-.04],[v*.1,.09,.36],.08,HO); strich(r,[v*.1,.09,.36],[v*.1,-.24,.4],.07,HO); ball(r,.085,WEISS,v*.1,-.27,.46,1,.7,1.5); });
  ball(r,.17,HO,0,.08,0,1.15,.55,1.1); rohr(r,.16,.2,.44,K,0,.3,-.04,14); ball(r,.16,K,0,.52,-.04,1,.5,1);
  verschmelze(r);
  const kopf=gruppe(g,0,.76,-.02), k2=gruppe(kopf,0,0,0);
  ball(k2,.21,HH,0,0,0); ball(k2,.045,0xd89868,0,-.03,.21);
  [-1,1].forEach(v=>{ ball(k2,.03,SCHWARZ,v*.075,.04,.19); ball(k2,.04,0xe89080,v*.13,-.06,.16,1,.7,.5); ball(k2,.05,HH,v*.21,0,0,.6,1,.8); });
  const mund=ring(k2,.055,.012,0x8a3020,0,-.07,.195,Math.PI); mund.rotation.z=Math.PI;
  ball(k2,.22,o.haar===undefined?HOLZ2:o.haar,0,.06,-.04,1.02,.96,1);
  if(o.zoepfe) [-1,1].forEach(v=>ball(k2,.07,o.haar===undefined?HOLZ2:o.haar,v*.22,-.06,-.06,1,1.4,1));
  verschmelze(k2);
  const arme=[-1,1].map(v=>{ const a=gruppe(g,v*.2,.5,-.04), a2=gruppe(a,0,0,0); strich(a2,[0,0,0],[-v*.06,-.26,.3],.06,K); ball(a2,.065,HH,-v*.07,-.28,.34); verschmelze(a2); return a; });
  return { g, kopf, armL:arme[0], armR:arme[1] };
}

/* ---------- Ausgang: die Gepäckklappe zum Tunnel ---------- */
function baueTuer(k,sc,hinten){
  const Z=HINTEN;
  /* Tunnel dahinter: Betonwände, Decke mit Lampen, Gepäckband an der linken Seite, dunkles Ende */
  const tu=gruppe(hinten,0,0,0);
  box(tu,OB+.4,.04,7.6,0x4a4e56,AX,-.02,Z-3.9); box(tu,.5,.012,7.4,GELB,AX+.6,.008,Z-3.9);
  [-1,1].forEach(v=>{ box(tu,.2,OH+.2,7.6,BETON,AX+v*(OB/2+.1),(OH+.2)/2,Z-3.9); box(tu,.06,.3,7.4,FBLAU,AX+v*(OB/2-.03),1.9,Z-3.9); });
  box(tu,OB+.6,.2,7.6,0x5a6068,AX,OH+.1,Z-3.9); box(tu,OB+.4,OH+.2,.2,0x16181c,AX,(OH+.2)/2,Z-7.7);
  [-1.6,-3.6,-5.6].forEach(z=>box(tu,.9,.06,.25,leucht(0xeaf2ff),AX+.4,OH-.03,Z+z));
  /* Band im Tunnel */
  box(tu,.95,.5,7.4,METALL2,AX-1.1,.25,Z-3.9); box(tu,.88,.06,7.4,0x2a2c30,AX-1.1,.53,Z-3.9); box(tu,1.0,.08,7.4,GELB,AX-1.1,.06,Z-3.9);
  FH.kofferFlach(tu,AX-1.1,.56,Z-5.6,Math.PI/2+.1,GRUEN,.9);
  verschmelze(tu); ohneSchatten(tu);
  /* ein Koffer fährt auf dem Band in den Tunnel */
  const tk=FH.kofferFlach(hinten,AX-1.1,.56,Z-1,Math.PI/2,ROT,.85); tk.userData.lebendig=true; verschmelze(tk); ohneSchatten(tk);
  k.anim.push(t=>{ const u=(t*.35)%1; tk.position.z=Z-.6-u*6.6; tk.visible=u<.92; });
  /* Rahmen mit gelb-schwarzen Warnstreifen, Kopfteil mit gelben Feldern */
  const r=gruppe(hinten,AX,0,Z);
  [-1,1].forEach(s=>{ for(let i=0;i<10;i++) box(r,.38,(OH+.3)/10,.5,i%2?0x2a2c30:GELB,s*(OB/2+.19),(OH+.3)/20+i*(OH+.3)/10,.12); });
  box(r,OB+.76,.6,.56,0x2a2c30,0,OH+.6,.12); for(let i=0;i<8;i++) box(r,.22,.22,.04,GELB,-1.75+i*.5,OH+.6,.42);
  box(r,OB,.06,.6,METALL2,0,.03,.1); flach(quer(walze(r,.06,OB,METALL,0,OH+.25,.12)));
  verschmelze(r);
  /* Rundumleuchte auf dem Kopfteil */
  const rl=lebt(hinten,AX+1.5,OH+.9,Z+.2); const lm=mat(0xf28a1a,{emissive:0x000000}).clone();
  walze(rl,.16,.08,DUNKEL,0,0,0); hell(walze(rl,.13,.22,lm,0,.15,0)); const spiegel=gruppe(rl,0,.15,0); hell(box(spiegel,.02,.18,.2,METALL,0,0,0));
  /* Gummilamellen: zwei Hälften, schieben sich beim Öffnen zur Seite zusammen */
  const w=OB/12;
  const haelfte=v=>{ const f=lebt(hinten,AX+v*OB/2,0,Z+.12);
    for(let i=0;i<6;i++){ const px=-v*(i+.5)*w; box(f,w-.02,OH-.12,.04,i%2?GUMMI:GUMMI2,px,OH/2+.02,i%2?.02:0); box(f,w-.02,.1,.05,GELB,px,.1,i%2?.02:0); }
    verschmelze(f); return f; };
  const links=haelfte(-1), rechts=haelfte(1);
  /* Zahlenschloss gut sichtbar rechts neben der Klappe auf einer blauen Platte */
  const zs=gruppe(hinten,AX+2.85,0,Z);
  box(zs,1.5,1.3,.1,FBLAU,0,1.7,.06); box(zs,1.6,.08,.14,WEISS,0,2.38,.06); box(zs,1.6,.08,.14,WEISS,0,1.02,.06);
  const s=FH.zahlenschloss(zs,0,1.68,.25); s.scale.setScalar(1.3); verschmelze(zs);
  const licht=new THREE.PointLight(0xeaf2ff,.25,9,1.5); licht.position.set(AX,2.8,Z-3); sc.add(licht);
  k.kasten(AX,-12.95,OB+.9,1.0); /* geschlossene Klappe */
  return ausgang(k,{ name:'Gepäckklappe', einfach:'Klappe zum Tunnel', steh:[AX-.5,-11.0], durch:[AX+.45,-16.6],
    treffer:{x:AX,y:1.8,z:-12.9,b:OB+.8,h:3.7,t:.9}, schildOben:[AX,5.0,-12.6], glanz:[AX,1.8,-12.6],
    bewege:(auf,t)=>{ const a=Math.max(0,Math.min(1,(auf-.05)/.85)), e=a*a*(3-2*a), sx=1-.88*e;
      links.scale.x=sx; rechts.scale.x=sx; licht.intensity=.25+.7*auf;
      const an=auf>.02; lm.emissive.setHex(an?0xd86a10:0x000000); if(an) spiegel.rotation.y=(t||0)*5; } });
}

/* ---------- Raum ---------- */
function baue(k){
  const sc=k.scene;
  const h=FH.huelle(k,{ B,T,H, himmelLicht:0xe8f0ff, grund:0x505a66, staerke:.8, sonne:0xe4eeff, sonneStaerke:.4,
    wandBild:FH.putzBild('#d4dae2'), bodenBild:FH.fliesenBild([150,156,164],'#6a727c',4), bodenWdh:[9,6.75],
    leiste:FBLAU, sockel:.9, sockelFarbe:0x9aa4b0, oeffnung:{x:AX,b:OB,h:OH} });
  sc.background=new THREE.Color(0x141820);
  const hinten=h.hinten, links=h.links, rechts=h.rechts;
  const tuer=baueTuer(k,sc,hinten);

  /* ---------- Wände: blaues Band, Rohre, hohe Fensterbänder mit kühlem Himmel ---------- */
  const dh=gruppe(hinten,0,0,0), dl=gruppe(links,0,0,0), dr=gruppe(rechts,0,0,0), Z=HINTEN;
  box(dh,B,.32,.06,FBLAU,0,4.75,Z+.04); box(dh,B,.08,.07,WEISS,0,4.5,Z+.045);
  quer(walze(dh,.16,B,0x8a96a4,0,5.85,Z+.35)); quer(walze(dh,.1,B,FBLAU,0,5.5,Z+.3));
  for(let x=-16;x<=16;x+=4) box(dh,.08,.5,.4,METALL2,x,5.7,Z+.2);
  const himmel=basis(0xcfe6f6);
  [[dl,-1],[dr,1]].forEach(([g,v])=>{ box(g,.06,.32,T,FBLAU,v*(B/2-.04),4.75,0); box(g,.07,.08,T,WEISS,v*(B/2-.045),4.5,0);
    [-9,-3,3,9].forEach(z=>{ hell(box(g,.04,.8,4.8,himmel,v*(B/2-.03),5.55,z)); box(g,.14,.1,5.0,METALL2,v*(B/2-.07),5.1,z); box(g,.14,.1,5.0,METALL2,v*(B/2-.07),6.0,z);
      for(let i=0;i<=4;i++) box(g,.12,.9,.08,METALL2,v*(B/2-.06),5.55,z-2.4+i*1.2); }); });
  [dh,dl,dr].forEach(g=>{ verschmelze(g); ohneSchatten(g); });

  /* ---------- Deckenleuchten: lange Röhren mit kühlem Licht ---------- */
  const lp=gruppe(sc,0,0,0), roehre=leucht(0xeaf4ff);
  [-12,-4,4,12].forEach(x=>[-1,12].forEach(z=>{ box(lp,2.8,.05,.2,METALL2,x,6.33,z); box(lp,2.6,.03,.12,roehre,x,6.29,z); }));
  verschmelze(lp); ohneSchatten(lp);

  /* ---------- Gepäckband: Sockel, Mittelinsel, Gummirand, Lamellen ---------- */
  const bd=gruppe(sc,0,0,0), RA=R+.6, RI=R-.6;
  box(bd,LG,.5,2*RA,0xaab2bc,CX,.25,CZ); [-1,1].forEach(v=>walze(bd,RA,.5,0xaab2bc,CX+v*LG/2,.25,CZ));
  box(bd,LG,.06,2*RA+.04,METALL2,CX,.03,CZ); [-1,1].forEach(v=>walze(bd,RA+.02,.06,METALL2,CX+v*LG/2,.03,CZ));
  /* Mittelinsel etwas höher, Deckblech aus metallgrauem Riffelblech, niedrige Mittelleiste */
  box(bd,LG,.32,2*RI,0x6a727c,CX,.66,CZ); [-1,1].forEach(v=>walze(bd,RI,.32,0x6a727c,CX+v*LG/2,.66,CZ));
  { const rt=riffelBild(); rt.wrapS=rt.wrapT=THREE.RepeatWrapping; rt.repeat.set(6,2); const rm=new THREE.MeshLambertMaterial({map:rt});
    box(sc,LG,.04,2*RI-.3,rm,CX,.83,CZ); [-1,1].forEach(v=>walze(sc,RI-.15,.04,rm,CX+v*LG/2,.83,CZ)); }
  [-1,1].forEach(v=>box(bd,LG+.1,.05,.08,0x4a505a,CX,.84,CZ+v*(RI-.12)));
  box(bd,LG+2*RI-1.2,.14,.22,METALL2,CX,.91,CZ); box(bd,LG+2*RI-1.3,.03,.06,GELB,CX,.995,CZ);
  /* schwarzer Gummirand außen */
  [-1,1].forEach(v=>box(bd,LG,.12,.1,SCHWARZ,CX,.5,CZ+v*RA));
  [-1,1].forEach(v=>{ const e=gruppe(bd,CX+v*LG/2,.5,CZ); e.rotation.y=v*Math.PI/2; flach(ring(e,RA,.06,SCHWARZ,0,0,0,Math.PI)); });
  /* gelbe Wartelinie am Boden rund ums Band */
  const RL=RA+.9;
  [-1,1].forEach(v=>box(bd,LG,.01,.12,GELB,CX,.012,CZ+v*RL));
  [-1,1].forEach(v=>{ const e=gruppe(bd,CX+v*LG/2,.012,CZ); e.rotation.y=v*Math.PI/2; const rr=flach(ring(e,RL,.06,GELB,0,0,0,Math.PI)); rr.scale.z=.15; });
  verschmelze(bd);
  k.kasten(CX,CZ,LG,2*RA); [-1,1].forEach(v=>k.kreis(CX+v*LG/2,CZ,RA));
  /* Stahllamellen als eine Instanz-Gruppe, die im Kreis läuft */
  const NL=Math.round(UMFANG/.44), TEMPO=.55, liste=[];
  for(let i=0;i<NL;i++){ const p=bahn(i*UMFANG/NL); liste.push([p[0],.53,p[1],.52,.05,1.12,i%2?0x5a6068:0x6e757e,p[2]]); }
  const lam=FH.viele(sc,GEO.box,liste), dummy=new THREE.Object3D();
  k.anim.push(t=>{ for(let i=0;i<NL;i++){ const p=bahn(i*UMFANG/NL+t*TEMPO); dummy.position.set(p[0],.53,p[1]); dummy.rotation.set(0,p[2],0); dummy.scale.set(.52,.05,1.12); dummy.updateMatrix(); lam.setMatrixAt(i,dummy.matrix); }
    lam.instanceMatrix.needsUpdate=true; });
  /* bunte Koffer fahren auf dem Band (keine Farbe wie der Koffer mit Anhänger oder die Reisetasche) */
  const KF=[ROT,BLAU,GELB,LILA,0x3a9a4a,0xd8d0c0,0x2a2a30,ROSA,0x8a3a2a,0x5a7ac8];
  const koffer=KF.map((f,i)=>{ const kg=FH.kofferFlach(sc,0,0,0,0,f,.85+(i%3)*.1); kg.userData.lebendig=true; verschmelze(kg); return { g:kg, s0:i*UMFANG/KF.length+(i%2)*.4, d:((i*37)%7-3)*.08 }; });
  k.anim.push(t=>{ koffer.forEach(o=>{ const p=bahn(o.s0+t*TEMPO); o.g.position.set(p[0],.56,p[1]); o.g.rotation.y=p[2]+o.d; }); });

  /* ---------- Rutsche aus dem Deckenkasten aufs Band ---------- */
  const ru=gruppe(sc,0,0,0), ZO=-11.2, YO=4.4, ZU=CZ-R+.15, YU=.95, LR=Math.hypot(YO-YU,ZU-ZO), WR=Math.atan2(YO-YU,ZU-ZO);
  box(ru,2.2,1.5,1.7,0x7a8490,KX,5.05,-11.85); box(ru,2.24,.12,1.74,FBLAU,KX,4.35,-11.85); box(ru,1.5,.9,.06,0x1c1e22,KX,4.85,-10.99);
  [-.8,.8].forEach(a=>walze(ru,.04,.6,DUNKEL,KX+a,6.1,-11.85));
  const bahnR=gruppe(ru,KX,(YO+YU)/2,(ZO+ZU)/2); bahnR.rotation.x=WR;
  box(bahnR,1.3,.06,LR,0xc8ccd4,0,0,0); [-1,1].forEach(v=>box(bahnR,.06,.32,LR,0x8a929c,v*.65,.14,0)); box(bahnR,1.42,.05,LR,FBLAU,0,-.05,0);
  verschmelze(ru); ohneSchatten(ru); k.verdecker(ru,KX,-11.0,1.6); k.kasten(KX,-9.5,1.6,.9); /* unter dem tiefen Ende der Rutsche nicht durchlaufen */
  /* Koffer rutscht immer wieder herunter */
  const rk=lebt(sc,KX,YO,ZO); rk.rotation.x=WR; const rkk=FH.kofferFlach(rk,0,.03,0,Math.PI/2,0xe8a0c0,.8); verschmelze(rkk);
  k.anim.push(t=>{ const u=(t*.3)%1, v=Math.min(1,u/.55), e=v*v; rk.position.set(KX,YO+(YU-YO)*e,ZO+(ZU-ZO)*e); rk.visible=u<.6; });
  /* Rundumleuchte am Deckenkasten */
  const bl=lebt(sc,KX+.8,5.9,-11.2); const blm=leucht(0xf2a01e); walze(bl,.12,.2,blm,0,0,0); const bls=gruppe(bl,0,0,0); hell(box(bls,.02,.16,.18,METALL,0,0,0));
  k.anim.push(t=>{ bls.rotation.y=t*4; });

  /* ---------- Säulen ---------- */
  saeule(k,sc,-12.5,-8.5); saeule(k,sc,12.5,-8.5); saeule(k,sc,-14.2,3.6); saeule(k,sc,13.0,4.6);

  /* ---------- Möbel und Deko am Boden ---------- */
  const v=gruppe(sc,0,0,0);
  /* Reihe leerer Gepäckwagen an der rechten Wand */
  for(let i=0;i<9;i++) gepaeckwagen(v,16.9,6.1+i*.5,-Math.PI/2);
  box(v,.12,.9,5.4,METALL2,17.5,.45,8.4); k.kasten(16.9,8.4,1.1,5.6);
  /* Bänke: rechts an der Wand, links vorn, links an der Wand */
  FH.sitzreihe(v,16.8,-.5,-Math.PI/2,4,FBLAU); k.kasten(16.8,-.5,.8,2.6);
  FH.sitzreihe(v,-9.0,11.9,Math.PI,4,0x2a7ab0); k.kasten(-9.0,11.9,2.6,.8);
  FH.sitzreihe(v,-17.0,9.5,Math.PI/2,3,FBLAU); k.kasten(-17.0,9.5,.8,2.0);
  /* Rucksack auf der Bank links */
  box(v,.4,.48,.26,0x3a9a4a,-17.05,.74,9.0); ball(v,.18,0x3a9a4a,-17.05,.98,9.0,1.1,.5,.7);
  /* vorn: zwei weitere Wartebänke (Blick in die Halle), Getränkeautomat an der linken Wand */
  FH.sitzreihe(v,-1.5,12.2,Math.PI,4,FBLAU); k.kasten(-1.5,12.2,2.6,.8);
  FH.sitzreihe(v,7.0,12.7,Math.PI,4,0x2a7ab0); k.kasten(7.0,12.7,2.6,.8);
  { const ga=gruppe(v,-17.1,0,6.6); ga.rotation.y=Math.PI/2;
    box(ga,1.2,2.1,.9,ROT,0,1.05,0); box(ga,.8,1.4,.04,0x24385a,-.12,1.25,.46);
    for(let r2=0;r2<4;r2++) for(let c=0;c<4;c++) walze(ga,.06,.24,[GELB,0x3a9a4a,ORANGE,HELLBLAU][(r2+c)%4],-.42+c*.2,.7+r2*.33,.38);
    [.75,1.08,1.41,1.74].forEach(y=>box(ga,.78,.03,.12,METALL,-.12,y-.17,.4));
    box(ga,.22,.5,.05,DUNKEL,.43,1.35,.46); box(ga,.14,.06,.06,GOLD,.43,1.5,.49); box(ga,.6,.18,.06,0x1a1a1a,-.12,.3,.46); box(ga,1.22,.2,.92,WEISS,0,2.0,0); }
  k.kasten(-17.1,6.6,1.0,1.3);
  /* Mülleimer */
  muelleimer(v,10.5,-12.9,FBLAU); k.kreis(10.5,-12.9,.35);
  muelleimer(v,-4.5,12.7,0x8a96a4); k.kreis(-4.5,12.7,.35);
  verschmelze(v);
  /* große Pflanzen in den Ecken */
  const pf=gruppe(sc,0,0,0);
  [[-17.0,12.6],[17.0,12.6],[17.0,-12.6],[1.0,12.6],[14.2,12.7],[3.2,12.7]].forEach(([x,z],i)=>{ FH.topfblume(pf,x,0,z,[GELB,ROSA,WEISS,ROT,GELB,ROSA][i],2.3); k.kreis(x,z,.5); });
  FH.sparsam(pf); ohneSchatten(pf);
  /* Bodenmarkierung in Blau vor der Sperrgepäck-Ausgabe */
  { const mk=gruppe(sc,0,0,0); box(mk,1.4,.01,4.0,0x4a7ac8,15.0,.012,-5.5); box(mk,1.2,.012,3.8,0x8ab0e0,15.0,.014,-5.5); verschmelze(mk); ohneSchatten(mk); }

  /* ---------- Licht: zwei kühle Raumlichter (mit Tunnel drei Punktlichter) ---------- */
  [[-8,4.6,0],[8,4.6,-2]].forEach(([x,y,z])=>{ const l=new THREE.PointLight(0xe4eeff,.25,18,1.5); l.position.set(x,y,z); sc.add(l); });

  /* ---------- Leben ---------- */
  const leute=gruppe(sc,0,0,0);
  /* Reisende wartet mit Koffer am Band */
  FH.reisende(k,leute,-3.2,-2.0,Math.PI,{ rock:true, farbe:0xc04a6a, haar:0x3a2414, koffer:ROT, phase:1 }); k.kreis(-3.4,-1.75,.65);
  /* Mann greift nach einem Koffer */
  const greifer=FH.person(k,leute,3.4,-2.1,Math.PI,{ farbe:0x3a9a4a, hose:0x3a3a48, haar:0x2a1a10, ruhig:true }); k.kreis(3.4,-2.1,.5);
  /* Reisender am rechten Ende mit kleinem Koffer */
  FH.person(k,leute,9.7,-5.4,-Math.PI/2,{ farbe:BLAU, haar:0x5a3418, haut:0xc89068, phase:2 }); FH.rollkoffer(sc,9.9,0,-4.55,-Math.PI/2,0x6a3a9a,.85,false); k.kreis(9.75,-5.0,.7);
  /* Reisende am linken Ende */
  FH.person(k,leute,-6.7,-6.6,Math.PI/2,{ rock:true, farbe:GELB, haar:0xd8a040, phase:4 }); k.kreis(-6.7,-6.6,.5);
  /* Kind sitzt auf einem Koffer und winkt */
  { const kf=FH.kofferFlach(sc,-.6,0,-1.9,.25,ROSA,1.05); verschmelze(kf); }
  const sk=sitzkind(k,sc,-.6,.31,-1.9,.35,{ gr:.85, farbe:GELB, haar:0x8a4a1a, zoepfe:true }); k.kreis(-.6,-1.9,.5);
  /* Familie mit Koffer */
  FH.reisende(k,leute,-9.6,4.6,-.4,{ rock:true, farbe:LILA, haar:0x2a1a10, haut:0xc89068, koffer:GELB, phase:3 }); k.kreis(-9.6,4.6,.55); k.kreis(-10.0,4.1,.35);
  FH.kind(k,leute,-8.6,5.0,-.6,{ winkt:true, farbe:ORANGE, haar:0x2a1a10, haut:0xc89068, phase:5 }); k.kreis(-8.6,5.0,.4);
  k.anim.push(t=>{ greifer.armR.rotation.x=-1.05+Math.sin(t*1.4)*.3; greifer.armL.rotation.x=-.8+Math.sin(t*1.4)*.25; greifer.kopf.rotation.x=.25;
    sk.armR.rotation.z=2.2+Math.sin(t*6)*.4; sk.armR.rotation.x=-.3; sk.kopf.rotation.y=Math.sin(t*.7)*.35; });
  /* Gepäckarbeiter mit Warnweste und Gehörschutz schiebt eine Reihe leerer Gepäckwagen (nicht fest) */
  const zug=gruppe(sc,0,0,0);
  const arb=FH.personal(k,zug,0,0,Math.PI/2,{ ohren:true, ruhig:true, haar:0x5a3418 });
  arb.armL.rotation.x=-1.15; arb.armR.rotation.x=-1.15;
  const kette=gruppe(zug,0,0,0); [0,1,2].forEach(i=>gepaeckwagen(kette,1.3+i*.46,0,0)); verschmelze(kette);
  laeufer(k,zug,[[2.5,8.8],[12.5,8.8],[12.5,10.3],[2.5,10.3]],.7,0,5);
  k.anim.push(t=>{ arb.kopf.rotation.y=Math.sin(t*.6)*.25; });
  /* Reinigungskraft schiebt den Putzwagen (nicht fest) */
  const putz=gruppe(sc,0,0,0);
  const rk2=FH.person(k,putz,0,0,Math.PI/2,{ farbe:0x3aa890, hose:0x2a4a48, haar:0x3a2414, ruhig:true });
  rk2.armL.rotation.x=-1.1; rk2.armR.rotation.x=-1.1;
  const pw=gruppe(putz,0,0,0);
  box(pw,.9,.08,.55,0x3a7ad8,1.15,.25,0); box(pw,.9,.08,.55,0x3a7ad8,1.15,.75,0); [-1,1].forEach(a=>[-1,1].forEach(c=>{ box(pw,.05,.7,.05,METALL2,1.15+a*.42,.5,c*.25); flach(walze(pw,.07,.05,SCHWARZ,1.15+a*.38,.07,c*.25)); }));
  flach(walze(pw,.035,.6,METALL2,.66,1.0,0)); [-1,1].forEach(c=>strich(pw,[.66,1.0,c*.25],[.72,.75,c*.25],.025,METALL2));
  rohr(pw,.22,.18,.32,GELB,1.0,.45,0,12); walze(pw,.2,.03,0x5ab8ff,1.0,.6,0);
  strich(pw,[1.0,.4,0],[1.1,1.6,.05],.025,0x8a6a3a); rohr(pw,.16,.1,.3,0x8a929c,1.35,.95,-.1,10);
  verschmelze(pw);
  laeufer(k,putz,[[-14,-.4],[-6.5,-.4],[-6.5,1.4],[-14,1.4]],.6,3,5);

  /* kleine Teile der Figuren werfen keinen Schatten */
  [...leute.children,zug.children[0],putz.children[0]].forEach(f=>{ const rumpf=f&&f.children[0]; if(rumpf) rumpf.children.slice(1).forEach(ohneSchatten); });
  sk.kopf.traverse(m=>{ if(m.isMesh) m.castShadow=false; });

  return { tuer, start:[-3.5,5.5] };
}

/* Verstecke für die Edelsteine */
const verstecke=[[-16.8,-12.3],[-12.5,-10.0],[-4.0,-12.2],[5.4,-12.3],[11.4,-11.6],[16.8,-10.2],[13.8,-8.5],[-15.5,-7.5],[-16.9,1.0],[-15.4,4.2],
  [-15.6,7.6],[-11.0,12.6],[-3.6,11.0],[7.2,1.6],[9.4,-2.4],[15.2,2.0],[14.6,6.2],[15.4,12.4],[-9.0,-7.4],[-2.8,.9]];

/* Gegenstände: Reihenfolge = ort 1 bis 10. steh = Platz der Figur davor, treffer = Tippfläche [Breite, Höhe, Tiefe] */
const gegenstaende=[
  { x:3.0, z:HINTEN, wand:'hinten', steh:[3.0,-11.3], kasten:[2.6,.8], treffer:[2.6,1.7,.6], trefferY:2.95, baue(g){ /* 1 Förderband-Schild */
      [-1,1].forEach(v=>walze(g,.03,.9,METALL2,v*.95,4.55,.3)); box(g,2.1,.06,.3,METALL2,0,4.98,.16);
      box(g,2.5,1.12,.08,0x6a5a10,0,3.8,.3); FH.tafel(g,foerderSchildBild(),2.4,1.05,0,3.8,.345);
      ohneSchatten(g); } },
  { x:7.8, z:HINTEN, wand:'hinten', steh:[7.8,-11.3], kasten:[1.6,.8], treffer:[1.6,1.8,.6], trefferY:2.8, baue(g){ /* 2 Bandnummer-Anzeige */
      [-1,1].forEach(v=>walze(g,.03,.6,METALL2,v*.45,4.45,.3));
      box(g,1.45,1.45,.24,0x111111,0,3.55,.2); box(g,1.5,.08,.28,METALL2,0,4.3,.2);
      const m=new THREE.Mesh(new THREE.PlaneGeometry(1.24,1.24),new THREE.MeshBasicMaterial({map:bandNummerBild()})); m.position.set(0,3.55,.325); g.add(m);
      ohneSchatten(g); } },
  { x:-2.8, z:2.2, steh:[-2.8,3.9], r:.6, treffer:[1.1,1.6,.8], baue(g){ /* 3 Koffer mit Anhänger: großer türkiser Rollkoffer mit großem weißem Anhänger */
      FH.rollkoffer(g,0,0,0,0,TEAL,1.55,false);
      box(g,.36,.12,.12,DUNKEL,0,1.24,0); [-1,1].forEach(v=>box(g,.05,.12,.05,DUNKEL,v*.16,1.18,0));
      strich(g,[.16,1.2,.06],[.42,1.0,.24],.012,0x222222); strich(g,[.42,1.0,.24],[.46,.92,.26],.012,0x222222);
      const a=gruppe(g,.48,.66,.27); a.rotation.y=-.35; a.rotation.z=.08;
      box(a,.36,.5,.03,WEISS,0,0,0); box(a,.4,.54,.02,GELB,0,0,-.012); [.1,0,-.1].forEach((y,i)=>box(a,i===1?.18:.26,.035,.04,ROT,-.02,y,.01)); ball(a,.03,0x888888,0,.2,.02);
      box(g,.2,.2,.02,0xf2c14e,-.2,.75,.215); } },
  { x:5.6, z:2.6, steh:[5.6,4.3], kasten:[1.7,1.3], treffer:[1.6,1.4,1.2], baue(g){ /* 4 Fundbüro-Kiste */
      box(g,1.4,.8,1.0,HOLZ,0,.42,0); [.18,.42,.66].forEach(y=>box(g,1.42,.04,1.02,HOLZ2,0,y,0)); [-1,1].forEach(v=>box(g,.08,.82,1.04,HOLZ2,v*.67,.42,0));
      box(g,1.42,.06,1.02,HOLZ3,0,.04,0);
      FH.tafel(g,fundBild(),.9,.26,0,.55,.515);
      /* offener Deckel hinten */
      const d=gruppe(g,0,.82,-.5); d.rotation.x=-1.95; box(d,1.42,.06,1.0,HOLZ,0,0,.5); box(d,1.42,.07,.08,HOLZ2,0,0,.9);
      /* Fundsachen: rote Handschuhe, blaue Mütze mit Bommel, gelber Ball, grüner Schal, Schirm */
      box(g,.2,.08,.28,ROT,-.4,.86,.05).rotation.y=.4; box(g,.07,.07,.12,ROT,-.31,.86,-.09);
      ball(g,.2,0x2e86c1,0,.86,-.1,1,.8,1); walze(g,.2,.06,0x1a5a90,0,.82,-.1); ball(g,.08,WEISS,0,1.06,-.1);
      ball(g,.16,GELB,.42,.92,.12);
      box(g,.22,.03,.5,0x3a9a4a,.28,.83,.3); box(g,.22,.32,.03,0x3a9a4a,.28,.68,.53); [-.06,.06].forEach(a=>box(g,.03,.08,.03,0x2a7a3a,.28+a,.48,.535));
      strich(g,[-.15,.7,.25],[.35,1.25,-.25],.025,0x6a3a9a); ring(g,.06,.018,0x6a3a9a,-.21,.66,.25,Math.PI); } },
  { x:-12.6, z:7.2, dreh:.3, steh:[-12.6,9.0], kasten:[2.2,1.6], treffer:[2.0,1.6,1.1], baue(g){ /* 5 Rollwagen: flacher Wagen mit Koffern */
      box(g,1.8,.1,.9,0x4a6a8a,0,.32,0); box(g,1.84,.05,.94,METALL2,0,.26,0);
      [-.7,.7].forEach(a=>[-.38,.38].forEach(c=>{ flach(walze(g,.13,.08,SCHWARZ,a,.14,c)); box(g,.06,.14,.06,METALL2,a,.25,c); }));
      [-.4,.4].forEach(c=>{ walze(g,.035,.9,METALL2,-.88,.78,c); }); flach(walze(g,.045,.86,GELB,-.88,1.22,0)); flach(walze(g,.03,.8,METALL2,-.88,.8,0));
      { const a=FH.kofferFlach(g,-.25,.37,.05,0,ROT,1.15); }
      FH.rollkoffer(g,.48,.37,-.1,.2,BLAU,1.0,false);
      box(g,.5,.34,.4,GELB,-.25,.88,.05); box(g,.52,.04,.42,0xe0a830,-.25,1.05,.05);
      ball(g,.18,0x8a3a2a,.5,.53,.3,1.4,.8,.9); } },
  { x:14.0, z:HINTEN, wand:'hinten', steh:[14.0,-11.3], kasten:[3.0,.8], treffer:[2.9,2.2,.6], trefferY:2.3, baue(g){ /* 6 Wetterkarte */
      box(g,2.9,2.2,.08,0x5a6a7a,0,3.4,.06); FH.tafel(g,wetterBild(),2.76,2.06,0,3.4,.105);
      [[-1.3,4.38],[1.3,4.38],[-1.3,2.42],[1.3,2.42]].forEach(([x,y])=>ball(g,.05,METALL,x,y,.12));
      ohneSchatten(g); } },
  { x:-6.0, z:8.0, dreh:.25, steh:[-6.0,9.7], r:.7, treffer:[1.4,1.0,.8], baue(g){ /* 7 Reisetasche: orange Sporttasche */
      quer(walze(g,.3,.95,ORANGE,0,.32,0)); [-1,1].forEach(v=>ball(g,.3,ORANGE,v*.47,.32,0,.25,1,1));
      [-1,1].forEach(v=>quer(walze(g,.305,.06,0x8a4a10,v*.25,.32,0)));
      box(g,.5,.2,.04,0xd86a10,0,.3,.29); box(g,.5,.03,.05,0x8a4a10,0,.38,.3);
      [-1,1].forEach(v=>{ const r=ring(g,.17,.025,0x6a3a10,0,.6,v*.07,Math.PI); r.rotation.y=0; });
      ball(g,.05,GELB,.3,.42,.29); quer(walze(g,.02,.98,0x6a3a10,0,.64,0)); } },
  { x:11.0, z:-1.0, steh:[11.0,.8], kasten:[1.3,.9], treffer:[1.3,1.9,.9], baue(g){ /* 8 Gepäckregel-Aufsteller */
      /* zwei Tafeln als Dreieck (A-Form), oben treffen sie sich */
      const tf=gruppe(g,0,0,.38); tf.rotation.x=-.19;
      box(tf,1.12,1.12,.05,0xc0392b,0,1.3,0); FH.tafel(tf,regelBild(),1.04,1.04,0,1.3,.03);
      const rueck=gruppe(g,0,0,-.38); rueck.rotation.x=.19; box(rueck,1.12,1.12,.05,0xc0392b,0,1.3,0); box(rueck,1.0,1.0,.02,WEISS,0,1.3,-.03);
      [-1,1].forEach(v=>{ strich(g,[v*.52,0,.4],[v*.52,1.9,.04],.03,0x555555); strich(g,[v*.52,0,-.4],[v*.52,1.9,-.04],.03,0x555555); box(g,.06,.04,.84,0x555555,v*.52,.3,0); });
      flach(quer(walze(g,.04,1.12,0x555555,0,1.92,0))); } },
  { x:16.4, z:-5.5, dreh:-Math.PI/2, steh:[14.4,-5.5], kasten:[2.0,5.4], treffer:[4.6,3.3,1.6], baue(g,k){ /* 9 Sperrgepäck-Ausgabe mit Gummivorhang, Fahrrad, Surfbrett, Kinderwagen */
      const F=0x5a6a80;
      /* Wand mit kleiner Durchreiche (1,4 breit, von 1,0 bis 1,9 hoch), dahinter eine helle Rückwand */
      box(g,1.0,3.3,.3,F,-1.2,1.65,-1.15); box(g,1.0,3.3,.3,F,1.2,1.65,-1.15); box(g,1.4,1.0,.3,F,0,.5,-1.15); box(g,1.4,1.4,.3,F,0,2.6,-1.15);
      box(g,1.4,.9,.1,0xe4e8ee,0,1.45,-1.3); box(g,3.5,.14,.36,METALL2,0,3.36,-1.15);
      FH.tafel(g,sperrBild(),2.6,.66,0,2.9,-.99);
      [-1,1].forEach(v=>{ box(g,.34,3.0,.32,FBLAU,v*1.75,1.5,-1.15); box(g,.36,.12,.34,METALL2,v*1.75,3.0,-1.15); });
      /* halbhoher Gummivorhang über dem Rollenband, schwingt leicht */
      const vh=lebt(g,0,1.9,-.97); for(let i=0;i<5;i++) box(vh,.25,.45,.03,i%2?0x8a96a4:0x9aa6b4,-.54+i*.27,-.225,i%2?.015:0); verschmelze(vh);
      k.anim.push(t=>{ vh.rotation.x=Math.sin(t*1.7)*.05; });
      /* Rollenband davor */
      box(g,2.0,.85,1.2,METALL2,-.2,.425,-.35); box(g,2.1,.06,1.3,GELB,-.2,.03,-.35);
      for(let i=0;i<9;i++) quer(walze(g,.06,1.9,METALL,-.2,.9,-.85+i*.125));
      [-1,1].forEach(c=>box(g,2.05,.12,.06,GELB,-.2,.95,-.35+c*.62));
      kinderwagen(g,-.35,.9,-.35,0);
      /* Fahrrad rechts, Surfbrett links an der Wand */
      const fr=fahrrad(g,1.95,0,-.65,0,ROT); fr.rotation.x=-.08;
      const sb=gruppe(g,-1.85,0,-.85); sb.rotation.z=-.12; sb.rotation.x=-.1;
      ball(sb,1,0x4ab0e0,0,1.25,0,.32,1.2,.05); ball(sb,1,WEISS,0,1.25,.01,.07,1.12,.05); kegel(sb,.12,.22,0x2a6a9a,0,.32,.05); } },
  { x:-17.15, z:-3.0, dreh:Math.PI/2, steh:[-15.3,-3.0], kasten:[1.1,4.7], treffer:[4.5,2.6,1.1], baue(g){ /* 10 Schließfächer */
      box(g,4.5,2.55,.9,0xb8c0c8,0,1.33,0); box(g,4.55,.1,.95,0x4a505c,0,.05,0); box(g,4.55,.18,.95,FBLAU,0,2.66,0);
      const FARB=[FBLAU,GELB,ROT,0x3a9a4a,ORANGE,HELLBLAU,LILA,0x2fa3a8,ROSA,GELB,FBLAU,ROT];
      for(let r=0;r<3;r++) for(let c=0;c<4;c++){ const n=r*4+c, x=-1.6+c*1.07, y=2.1-r*.8;
        if(n===5){ box(g,.98,.74,.4,0x2a2c30,x,y,.25); box(g,.42,.34,.22,ROT,x+.1,y-.18,.2); ball(g,.12,ROT,x+.1,y,.2,1.6,.6,.9);
          const d=gruppe(g,x-.49,y,.46); d.rotation.y=-1.25; box(d,.98,.74,.04,FARB[n],.49,0,0); continue; }
        box(g,.98,.74,.05,FARB[n],x,y,.47);
        if(n%3!==1){ box(g,.04,.12,.08,GOLD,x+.33,y-.05,.53); ring(g,.05,.015,GOLD,x+.33,y-.15,.57); } }
      const m=new THREE.Mesh(new THREE.PlaneGeometry(4.28,2.4),new THREE.MeshLambertMaterial({map:faecherBild(),transparent:true,depthWrite:false})); m.position.set(0,1.73,.505); g.add(m); } }
];

return { titel:'Das Gepäckband', breite:B, tiefe:T, oben:['22,26,34','62,72,88','140,152,170'], baue, gegenstaende, verstecke };
})();

/* Raum 3: Die Sicherheitskontrolle. Alles weiß und blau, helles Licht, heller Fliesenboden mit blauem Wandband.
   Links die Warteschlange mit Absperrbändern an Pfosten (Schlangenführung), in der Mitte das Laufband mit dem
   Röntgen-Scanner (graue Körbe fahren langsam hindurch, im Bildschirm nur harmlose Dinge), dahinter der Gang mit
   dem Kontrollbogen und einer Glaswand. Rechts Wartebank, Getränkeautomat und der Platz des Spürhunds.
   Leben: Körbe fahren durch den Scanner, drei Reisende gehen nacheinander durch den Kontrollbogen (Lämpchen wird grün),
   die Kontrolleurin winkt, der Spürhund wedelt mit dem Schwanz, das Pendel der Standuhr schwingt.
   Gegenstände 1 bis 8 wie im 2D-Szenario, 9 (Kontrollbogen) und 10 (Spürhund-Platz) sind neu.
   Ausgang: Glasschleuse (zwei Glas-Schiebetüren) in der Rückwand bei x = 4, dahinter ein heller Wartebereich am Gate.
   Das Zahlenschloss hängt rechts neben der Tür. */
RAEUME3D.flughafen[2] = (function(){
const { HOLZ, HOLZ2, HOLZ3, LAUB, LAUB2, LAUB3, ROT, GRUEN, BLAU, HELLBLAU, GELB, ORANGE, WEISS, SCHWARZ, GOLD, METALL, METALL2, DUNKEL,
  ROSA, LILA, FBLAU } = FH;
const B=36, T=27, H=6.4, HINTEN=-13.5;
const AX=4;                         /* Mitte der Glasschleuse */
const HELLBLAU2=0xdbe6f2, KORB=0x9aa4b0, BAND=0x2a2c30, GERAET=0xeef2f6, GERAET2=0xdfe6ee, HEMD=0x4a86d0, HOSE=0x22304a;

const hell=m=>{ m.castShadow=false; return m; };
const flach=m=>{ m.rotation.x=Math.PI/2; return m; };   /* Walze nach vorn bzw. Ring flach legen */
const ohneSchatten=g=>g.traverse(m=>{ if(m.isMesh) m.castShadow=false; });
const lebt=(par,x,y,z)=>{ const g=gruppe(par,x,y,z); g.userData.lebendig=true; return g; };
const schrift=(g,text,px,farbe,x,y)=>{ g.fillStyle=farbe; g.font='700 '+px+'px Andika, Arial, sans-serif'; g.textAlign='center'; g.textBaseline='middle'; g.fillText(text,x,y); };
const rund=(g,x,y,w,h,r)=>{ g.beginPath(); g.moveTo(x+r,y); g.arcTo(x+w,y,x+w,y+h,r); g.arcTo(x+w,y+h,x,y+h,r); g.arcTo(x,y+h,x,y,r); g.arcTo(x,y,x+w,y,r); g.closePath(); };

/* ---------- Bilder ---------- */
/* Blick nach draußen: Himmel, Rollfeld, ein Flugzeug (ohne Schrift) */
function aussichtBild(){
  return bild(256,256,(g)=>{ const v=g.createLinearGradient(0,0,0,170); v.addColorStop(0,'#6ab4ec'); v.addColorStop(1,'#e8f6ff'); g.fillStyle=v; g.fillRect(0,0,256,256);
    g.fillStyle='#ffffff'; [[60,46,16],[80,40,22],[102,50,14],[180,70,12],[196,64,17]].forEach(([x,y,r])=>{ g.beginPath(); g.arc(x,y,r,0,7); g.fill(); });
    g.fillStyle='#9ac870'; g.fillRect(0,160,256,30); g.fillStyle='#8a9098'; g.fillRect(0,182,256,74); g.fillStyle='#f4f4f0'; for(let x=6;x<256;x+=40) g.fillRect(x,214,22,4);
    g.fillStyle='#e8c030'; g.fillRect(0,196,256,2);
    /* Flugzeug */
    g.fillStyle='#ffffff'; g.beginPath(); g.ellipse(132,168,74,11,0,0,7); g.fill();
    g.fillStyle='#1d4e9a'; g.beginPath(); g.moveTo(66,166); g.lineTo(50,128); g.lineTo(66,128); g.lineTo(88,162); g.fill();
    g.fillStyle='#d8dce2'; g.beginPath(); g.moveTo(112,170); g.lineTo(150,170); g.lineTo(118,192); g.lineTo(104,192); g.fill();
    g.fillStyle='#24385a'; for(let x=100;x<190;x+=9) g.fillRect(x,163,5,4); g.fillRect(196,161,8,5);
    g.fillStyle='#c8ccd4'; g.fillRect(118,176,20,8); g.fillStyle='#1c1814'; [[110,182],[176,182]].forEach(([x,y])=>{ g.beginPath(); g.arc(x,y,4,0,7); g.fill(); }); });
}
/* Handgepäck-Tafel: blauer Kopf, blauer Koffer mit roten Maßpfeilen */
function handgepaeckBild(){
  return bild(512,384,(g)=>{ g.fillStyle='#ffffff'; g.fillRect(0,0,512,384); g.fillStyle='#1d4e9a'; g.fillRect(0,0,512,78); schrift(g,'Handgepäck',50,'#ffffff',256,42);
    g.fillStyle='#2e6cb0'; rund(g,180,140,150,150,16); g.fill(); g.strokeStyle='#1d4e9a'; g.lineWidth=8; rund(g,224,112,62,36,10); g.stroke();
    g.fillStyle='#4a8ad0'; [214,254,294].forEach(x=>g.fillRect(x-4,150,8,130)); g.fillStyle='#1c1814'; [200,310].forEach(x=>{ g.beginPath(); g.arc(x,298,10,0,7); g.fill(); });
    g.strokeStyle='#d83a2a'; g.lineWidth=6; g.beginPath(); g.moveTo(180,330); g.lineTo(330,330); g.moveTo(180,318); g.lineTo(180,342); g.moveTo(330,318); g.lineTo(330,342);
    g.moveTo(140,140); g.lineTo(140,290); g.moveTo(128,140); g.lineTo(152,140); g.moveTo(128,290); g.lineTo(152,290);
    g.moveTo(348,290); g.lineTo(400,250); g.stroke();
    g.fillStyle='#e8f0f8'; rund(g,410,110,80,100,10); g.fill(); g.fillStyle='#2e6cb0'; rund(g,425,130,50,64,10); g.fill(); g.fillRect(436,118,28,10); });
}
/* Röntgenbild im Scanner: zwei Taschen mit Kuscheltier, Buch, Wasserflasche und Kamm (kachelbar nach x) */
function roentgenBild(){
  return bild(512,256,(g)=>{ g.fillStyle='#0a1830'; g.fillRect(0,0,512,256);
    g.strokeStyle='rgba(120,180,240,.15)'; g.lineWidth=1; for(let x=0;x<512;x+=32){ g.beginPath(); g.moveTo(x,0); g.lineTo(x,256); g.stroke(); }
    const tasche=(x)=>{ g.fillStyle='rgba(90,160,230,.28)'; g.strokeStyle='#7ac0f4'; g.lineWidth=6; rund(g,x,50,210,160,20); g.fill(); g.stroke(); rund(g,x+70,26,70,34,12); g.stroke(); };
    tasche(20); tasche(276);
    /* Kuscheltier (orange) */
    g.fillStyle='#f0a040'; [[80,150,34],[80,104,24],[60,86,10],[100,86,10],[54,150,12],[106,150,12],[66,184,13],[94,184,13]].forEach(([x,y,r])=>{ g.beginPath(); g.arc(x,y,r,0,7); g.fill(); });
    g.fillStyle='#0a1830'; [[72,100],[88,100]].forEach(([x,y])=>{ g.beginPath(); g.arc(x,y,3,0,7); g.fill(); });
    /* Buch (grün) */
    g.fillStyle='#6ad070'; g.fillRect(138,92,70,92); g.fillStyle='#3a9a4a'; for(let y=104;y<180;y+=14) g.fillRect(146,y,54,4);
    /* Wasserflasche (blau) */
    g.fillStyle='#5ab0ff'; rund(g,306,96,46,100,12); g.fill(); g.fillRect(318,74,22,26); g.fillStyle='#2a70c0'; g.fillRect(314,70,30,10);
    /* Kamm (türkis) */
    g.fillStyle='#4ae0d0'; g.fillRect(380,110,96,16); for(let x=384;x<474;x+=8) g.fillRect(x,126,4,30); });
}
/* Sprachen-Schilder: drei Sprechblasen mit Grüßen */
function sprachenBild(){
  return bild(512,256,(g)=>{ g.fillStyle='#ffffff'; g.fillRect(0,0,512,256); g.strokeStyle='#1d4e9a'; g.lineWidth=10; g.strokeRect(5,5,502,246);
    [['#d83a2a','Hallo',16],['#2e6cb0','Hello',181],['#2e8a3a','Hola',346]].forEach(([f,w,x])=>{ g.fillStyle=f; rund(g,x,40,150,100,18); g.fill();
      g.beginPath(); g.moveTo(x+40,136); g.lineTo(x+34,172); g.lineTo(x+74,136); g.fill(); schrift(g,w,42,'#ffffff',x+75,92); });
    g.fillStyle='#1d4e9a'; g.fillRect(10,206,492,40); });
}
/* Flüssigkeits-Aufsteller: durchsichtiger Beutel mit kleinen Flaschen */
function fluessigBild(){
  return bild(384,512,(g)=>{ g.fillStyle='#ffffff'; g.fillRect(0,0,384,512); g.strokeStyle='#2e86c1'; g.lineWidth=14; g.strokeRect(7,7,370,498);
    g.fillStyle='#2e86c1'; g.fillRect(7,7,370,84); schrift(g,'Flüssigkeiten',42,'#ffffff',192,52);
    g.fillStyle='#e6f4fb'; g.strokeStyle='#7ab8e0'; g.lineWidth=6; rund(g,60,140,264,250,18); g.fill(); g.stroke(); g.fillStyle='#d83a2a'; g.fillRect(60,152,264,10);
    [['#e74c3c',92,60],['#2ecc71',158,50],['#3a8ae0',218,66],['#f2c14e',282,44]].forEach(([f,x,h])=>{ g.fillStyle='#555a60'; g.fillRect(x+6,350-h-110,22,16); g.fillStyle=f; rund(g,x,350-h-96,34,h+96,8); g.fill(); g.fillStyle='rgba(255,255,255,.7)'; g.fillRect(x+6,350-h-80,6,h+50); });
    g.fillStyle='#2ecc71'; g.beginPath(); g.arc(192,448,34,0,7); g.fill(); g.strokeStyle='#ffffff'; g.lineWidth=9; g.beginPath(); g.moveTo(174,448); g.lineTo(188,462); g.lineTo(212,434); g.stroke(); });
}
/* Weltkarte: Meer, Erdteile, Flugroute mit zwei roten Punkten */
function weltkarteBild(){
  return bild(512,320,(g)=>{ g.fillStyle='#bfe4f8'; g.fillRect(0,0,512,320);
    g.strokeStyle='rgba(255,255,255,.6)'; g.lineWidth=2; for(let x=0;x<512;x+=64){ g.beginPath(); g.moveTo(x,0); g.lineTo(x,320); g.stroke(); } for(let y=0;y<320;y+=64){ g.beginPath(); g.moveTo(0,y); g.lineTo(512,y); g.stroke(); }
    g.fillStyle='#8cc06a'; const land=p=>{ g.beginPath(); g.moveTo(p[0],p[1]); for(let i=2;i<p.length;i+=2) g.lineTo(p[i],p[i+1]); g.closePath(); g.fill(); };
    land([40,60,110,40,170,52,180,80,150,110,130,150,104,140,80,110,50,96]); /* Nordamerika */
    land([140,170,176,180,184,214,160,270,140,280,132,230,124,190]); /* Südamerika */
    land([236,56,280,46,300,70,270,96,244,92]); /* Europa */
    land([240,112,300,104,320,140,300,210,272,236,256,190,236,150]); /* Afrika */
    land([300,40,420,36,470,64,460,110,420,130,380,150,340,120,310,96]); /* Asien */
    land([400,204,452,196,470,232,430,252,400,240]); /* Australien */
    g.fillStyle='#ffffff'; g.fillRect(150,300,240,10); g.fillRect(60,10,380,8);
    g.strokeStyle='#d83a2a'; g.lineWidth=5; g.setLineDash([14,10]); g.beginPath(); g.moveTo(262,72); g.quadraticCurveTo(330,10,420,90); g.stroke(); g.setLineDash([]);
    g.fillStyle='#d83a2a'; [[262,72],[420,90]].forEach(([x,y])=>{ g.beginPath(); g.arc(x,y,10,0,7); g.fill(); }); });
}

/* ---------- Bauteile ---------- */
/* grauer Kontrollkorb (offen), Boden bei y, lange Seite entlang x */
function korb(par,x,y,z,farbe){
  const g=gruppe(par,x,y,z), c=farbe===undefined?KORB:farbe;
  box(g,.62,.03,.46,c,0,.015,0);
  [-1,1].forEach(v=>{ box(g,.62,.2,.03,c,0,.1,v*.215); box(g,.03,.2,.46,c,v*.295,.1,0); box(g,.02,.05,.14,DUNKEL,v*.31,.15,0); });
  return g;
}
/* Fenster in einer Wand, Blick nach +z */
function fenster(par,glas,x,z,dreh){
  const g=gruppe(par,x,3.15,z); g.rotation.y=dreh;
  const p=new THREE.Mesh(new THREE.PlaneGeometry(2.8,2.7),glas); p.position.set(0,0,.06); g.add(p);
  [-1.45,0,1.45].forEach(a=>box(g,a?.18:.09,2.9,.14,WEISS,a,0,.11)); [-1.4,.35,1.4].forEach(y=>box(g,3.08,y===.35?.09:.18,.14,WEISS,0,y,.11));
  box(g,3.3,.12,.42,WEISS,0,-1.52,.22); box(g,3.3,.05,.44,FBLAU,0,-1.6,.23);
}
/* Pfosten mit Absperrband: Pfosten an den Punkten px (Liste x), Bänder zwischen Nachbarn außer den Lücken */
function schlange(k,par,z,px,luecken){
  px.forEach(x=>{ walze(par,.2,.05,METALL2,x,.025,z); walze(par,.035,.95,METALL,x,.5,z); walze(par,.06,.08,FBLAU,x,1.0,z); k.kreis(x,z,.2); });
  for(let i=0;i<px.length-1;i++){ if(luecken.indexOf(i)>=0) continue; const a=px[i], b=px[i+1];
    box(par,b-a-.1,.07,.02,FBLAU,(a+b)/2,.93,z); k.kasten((a+b)/2,z,b-a,.2); }
}
/* Spürhund (sitzt), Blick nach +x. Rückgabe { g, kopf, schwanz } */
function hund(par,x,z,dreh){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh||0; g.userData.lebendig=true;
  const F=0xd09a58, D=0x8a5a2a, W=0xf6ead8, r=gruppe(g,0,0,0);
  const leib=ball(r,.3,F,-.04,.42,0,1.15,.95,.78); leib.rotation.z=.7;
  const weste=ball(r,.31,FBLAU,-.05,.43,0,.55,.97,.82); weste.rotation.z=.7;
  ball(r,.19,W,.15,.56,0,.8,1.1,.9);
  [-1,1].forEach(v=>{ walze(r,.055,.48,F,.2,.25,v*.1); ball(r,.07,W,.24,.04,v*.1,1.3,.6,1);
    ball(r,.17,F,-.2,.2,v*.15,1.25,.85,.6); ball(r,.07,W,-.02,.04,v*.18,1.6,.6,1); });
  flach(ring(r,.11,.03,ROT,.2,.73,0)); ball(r,.035,GOLD,.3,.66,0);
  verschmelze(r);
  const kopf=gruppe(g,.24,.9,0), k2=gruppe(kopf,0,0,0);
  ball(k2,.18,F,0,0,0,1.05,1,.95); ball(k2,.1,F,.17,-.05,0,1.4,.8,.85); ball(k2,.085,W,.2,-.08,0,1.3,.6,.8);
  ball(k2,.04,SCHWARZ,.31,-.03,0); ball(k2,.03,0xe86a7a,.25,-.14,0,1,.5,1.2);
  [-1,1].forEach(v=>{ ball(k2,.03,SCHWARZ,.13,.06,v*.08); ball(k2,.1,D,-.02,-.07,v*.16,.55,1.35,.3); });
  verschmelze(k2);
  const schwanz=gruppe(g,-.38,.12,0); ball(schwanz,.05,F,-.12,.02,0,2.6,.7,.7); ball(schwanz,.045,W,-.26,.03,0);
  return { g, kopf, schwanz };
}

/* ---------- Ausgang: die Glasschleuse zum Wartebereich am Gate ---------- */
function baueTuer(k,sc,hinten){
  const Z=HINTEN;
  /* heller Wartebereich dahinter: Boden, Wände mit blauem Band, großes Fenster zum Rollfeld, Anzeige, Pflanze */
  const fl=gruppe(hinten,0,0,0);
  const wt=FH.putzBild('#f8fafc');
  FH.tafel(hinten,wt,6.4,6.4,AX,3.2,Z-6.0);
  [-1,1].forEach(v=>{ const w=FH.tafel(hinten,wt,5.6,6.4,AX+v*2.9,3.2,Z-3.2); w.rotation.y=-v*Math.PI/2; });
  hell(box(fl,5.8,.04,5.6,0xe8eef4,AX,-.012,Z-3.2)); hell(box(fl,1.2,.02,5.4,HELLBLAU2,AX,.012,Z-3.1));
  [-1,1].forEach(v=>{ box(fl,.06,.25,5.4,FBLAU,AX+v*2.84,1.2,Z-3.2); box(fl,.08,1.0,5.4,HELLBLAU2,AX+v*2.85,.5,Z-3.2); });
  box(fl,5.7,.25,.06,FBLAU,AX,1.2,Z-5.94);
  box(fl,4.6,2.8,.1,WEISS,AX,2.9,Z-5.93); FH.tafel(hinten,aussichtBild(),4.3,2.5,AX,2.9,Z-5.86); box(fl,.08,2.5,.05,WEISS,AX,2.9,Z-5.83);
  FH.topfblume(fl,AX-2.3,0,Z-5.3,ROT,1.6);
  FH.lampe(fl,AX,4.0,Z-3.0,FBLAU,.6);
  verschmelze(fl); ohneSchatten(fl);
  const abflug=FH.tafel(hinten,FH.anzeigeBild('Abflug',[['10:15','Paris','','Gate offen'],['10:40','Rom','',''],['11:05','Oslo','','']]),2.2,1.4,AX+2.84,3.0,Z-3.4); abflug.rotation.y=-Math.PI/2;
  /* Rahmen in Aluminium, dunkler Kopf mit Lämpchen (rot, beim Öffnen grün) */
  const r=gruppe(hinten,AX,0,Z);
  [-1,1].forEach(v=>{ box(r,.32,3.95,.62,METALL,v*2.16,1.97,0); box(r,.36,.3,.66,METALL2,v*2.16,.15,0); });
  box(r,4.64,.5,.62,0x2a3440,0,4.05,0); box(r,4.64,.08,.66,FBLAU,0,3.82,0); box(r,3.9,.04,.6,METALL2,0,.02,-.1);
  box(r,1.0,.3,.1,DUNKEL,0,4.08,.33);
  verschmelze(r);
  const rot=mat(0xe74c3c).clone(), gruen=mat(0x2ecc71).clone();
  const lampen=gruppe(hinten,AX,4.08,Z+.38); hell(ball(lampen,.11,rot,-.24,0,0)); hell(ball(lampen,.11,gruen,.24,0,0));
  /* zwei Glasflügel: gleiten beim Öffnen seitlich in die Wand */
  const glas=basis(0xcfeefa,{transparent:true,opacity:.32,depthWrite:false});
  const fluegel=v=>{ /* v=-1 links, +1 rechts */
    const f=lebt(hinten,AX+v*.94,0,Z-.22);
    hell(box(f,1.86,3.62,.04,glas,0,1.86,0));
    box(f,1.9,.1,.1,METALL,0,3.67,0); box(f,1.9,.16,.1,METALL,0,.08,0); [-1,1].forEach(s=>box(f,.08,3.66,.1,METALL,s*.91,1.85,0));
    box(f,1.76,.1,.06,FBLAU,0,1.25,0); box(f,1.76,.05,.06,HELLBLAU,0,1.4,0);
    verschmelze(f); return f; };
  const links=fluegel(-1), rechts=fluegel(1);
  /* Zahlenschloss gut sichtbar rechts neben der Tür auf einer blauen Platte */
  const zs=gruppe(hinten,AX+3.1,0,Z);
  box(zs,1.5,1.3,.1,FBLAU,0,1.7,.06); box(zs,1.6,.08,.14,WEISS,0,2.38,.06); box(zs,1.6,.08,.14,WEISS,0,1.02,.06);
  const s=FH.zahlenschloss(zs,0,1.68,.25); s.scale.setScalar(1.3); verschmelze(zs);
  const glanz=schein(hinten,'rgba(255,225,110,.4)',AX+3.1,1.7,Z+.7,1.3);
  const licht=new THREE.PointLight(0xf4f8ff,.35,9,1.5); licht.position.set(AX,3.3,Z-2.6); sc.add(licht);
  k.kasten(AX,-12.95,4.8,1.0); /* geschlossene Tür */
  return ausgang(k,{ name:'Glasschleuse', einfach:'Glastüren', steh:[AX-1.0,-10.9], durch:[AX,-15.6],
    treffer:{x:AX,y:2.0,z:-12.9,b:4.4,h:4.0,t:.9}, schildOben:[AX,5.6,-12.6], glanz:[AX,2.0,-12.6],
    bewege:(auf,t)=>{ const a=Math.max(0,Math.min(1,(auf-.05)/.88)), w=1.9*a*a*(3-2*a); links.position.x=AX-.94-w; rechts.position.x=AX+.94+w;
      glanz.visible=auf<.05; licht.intensity=.35+.55*auf;
      rot.emissive.setHex(auf>.02?0x000000:(Math.sin((t||0)*3)>-.3?0xb02010:0x400800)); gruen.emissive.setHex(auf>.02?0x20c040:0x000000); } });
}

/* ---------- Raum ---------- */
function baue(k){
  const sc=k.scene;
  const h=FH.huelle(k,{ B,T,H, himmelLicht:0xf6faff, grund:0x8a94a4, staerke:.82, sonne:0xfff6e8, sonneStaerke:.42,
    wandBild:FH.putzBild('#f6f8fb'), bodenBild:FH.fliesenBild([232,238,246],'#b8c4d2',4), bodenWdh:[9,6.75],
    leiste:FBLAU, sockel:1.0, sockelFarbe:HELLBLAU2, oeffnung:{x:AX,b:4.0,h:3.8} });
  sc.background=new THREE.Color(0x141c2a);
  const hinten=h.hinten, links=h.links, rechts=h.rechts;
  const tuer=baueTuer(k,sc,hinten);

  /* ---------- Wände: blaues Band, Fenster ---------- */
  const glasBild=new THREE.MeshBasicMaterial({map:aussichtBild()});
  const dh=gruppe(hinten,0,0,0), Z=HINTEN;
  [[-18,AX-2.4],[AX+2.4,18]].forEach(([a,b])=>{ box(dh,b-a,.3,.06,FBLAU,(a+b)/2,5.15,Z+.04); box(dh,b-a,.08,.07,HELLBLAU,(a+b)/2,4.9,Z+.045); });
  fenster(dh,glasBild,13.0,Z,0);
  const dl=gruppe(links,0,0,0), dr=gruppe(rechts,0,0,0);
  [[dl,-1],[dr,1]].forEach(([g,v])=>{ box(g,.06,.3,T,FBLAU,v*(B/2-.04),5.15,0); box(g,.07,.08,T,HELLBLAU,v*(B/2-.045),4.9,0); });
  [2.5,9.5].forEach(z=>fenster(dl,glasBild,-B/2,z,Math.PI/2));
  [1.5,8.5].forEach(z=>fenster(dr,glasBild,B/2,z,-Math.PI/2));
  [dh,dl,dr].forEach(g=>{ verschmelze(g); ohneSchatten(g); });

  /* ---------- Deckenleuchten (flache Lichtfelder) ---------- */
  const lp=gruppe(sc,0,0,0), lm=mat(0xffffff,{emissive:0xc8d4e4});
  [-13,-6,1,8,14].forEach(x=>[-9,-2,5].forEach(z=>{ box(lp,2.6,.08,.8,lm,x,5.6,z); box(lp,2.8,.06,.9,METALL,x,5.66,z); [-1,1].forEach(v=>walze(lp,.012,.7,DUNKEL,x+v*1.1,6.0,z)); }));
  verschmelze(lp); ohneSchatten(lp);

  /* ---------- Warteschlange mit Absperrbändern (links vorn) ---------- */
  const q=gruppe(sc,0,0,0), PX=[-16.6,-14.9,-13.2,-11.5,-9.8];
  schlange(k,q,7.2,PX,[]); schlange(k,q,5.0,PX,[0]); schlange(k,q,2.8,PX,[3]); schlange(k,q,.6,PX,[0]);
  verschmelze(q);

  /* ---------- Glaswand hinter dem Gang mit dem Kontrollbogen ---------- */
  const gw=gruppe(sc,0,0,0), GX1=-9.0, GX2=2.5, GZ=-8.3, gl=(GX2-GX1);
  for(let i=0;i<=8;i++) box(gw,.08,2.8,.12,METALL,GX1+i*gl/8,1.4,GZ);
  box(gw,gl+.1,.1,.14,METALL,(GX1+GX2)/2,2.82,GZ); box(gw,gl+.1,.08,.16,METALL2,(GX1+GX2)/2,.04,GZ);
  box(gw,gl,.22,.04,HELLBLAU2,(GX1+GX2)/2,1.3,GZ); box(gw,gl,.05,.045,FBLAU,(GX1+GX2)/2,1.12,GZ);
  verschmelze(gw);
  hell(box(gw,gl,2.7,.03,basis(0xcfe8f8,{transparent:true,opacity:.22,depthWrite:false}),(GX1+GX2)/2,1.4,GZ));
  k.kasten((GX1+GX2)/2,GZ,gl,.2);

  /* ---------- Möbel und Deko ---------- */
  const v=gruppe(sc,0,0,0);
  /* Gepäckwagen-Station vorn links: fünf ineinandergeschobene Gepäckwagen in einem Bügel */
  { const gw2=gruppe(v,-3.2,0,12.0);
    for(let i=0;i<5;i++){ const x=-1.0+i*.42, w=gruppe(gw2,x,0,0);
      box(w,.06,.05,.9,METALL2,-.2,.12,0); box(w,.06,.05,.9,METALL2,.2,.12,0); box(w,.5,.04,.6,METALL,0,.2,.05);
      [-1,1].forEach(c=>strich(w,[c*.2,.15,-.4],[c*.2,1.05,-.48],.025,METALL));
      walze(w,.035,.5,FBLAU,0,1.05,-.48).rotation.z=Math.PI/2;
      box(w,.5,.5,.03,METALL,0,.55,-.42);
      [-1,1].forEach(c=>[-.35,.35].forEach(zz=>{ const rr=walze(w,.08,.05,SCHWARZ,c*.2,.08,zz); rr.rotation.z=Math.PI/2; })); }
    [-1,1].forEach(c=>{ box(gw2,.08,.9,.08,FBLAU,c*1.45,.45,-.55); }); box(gw2,2.98,.08,.08,FBLAU,0,.9,-.55);
    box(gw2,.9,.32,.04,WEISS,0,1.15,-.56); }
  k.kasten(-3.2,12.0,3.2,1.2);
  /* Getränkeautomat an der rechten Wand (Blick nach -x) */
  { const ga=gruppe(v,17.45,0,4.75); ga.rotation.y=-Math.PI/2;
    box(ga,1.1,2.0,.8,FBLAU,0,1.0,0); box(ga,.72,1.3,.04,0xdfe8f4,-.12,1.25,.405);
    for(let j=0;j<4;j++) for(let i=0;i<4;i++) walze(ga,.06,.22,[ROT,GRUEN,GELB,0x3a8ae0][(i+j)%4],-.38+i*.17,.79+j*.3,.48);
    [.66,.96,1.26,1.56].forEach(y=>box(ga,.7,.03,.12,METALL,-.12,y,.47));
    box(ga,.2,.5,.04,DUNKEL,.38,1.3,.41); box(ga,.6,.18,.05,DUNKEL,-.12,.3,.41); box(ga,1.14,.1,.84,WEISS,0,2.03,0); }
  k.kasten(17.45,4.75,1.0,1.3);
  /* zweite kurze Sitzreihe vorn (grau, Blick in den Raum) */
  FH.sitzreihe(v,5.4,12.2,Math.PI,3,0xb8c4d2); k.kasten(5.4,12.2,2.1,.9);
  /* Mülleimer in Blau und Weiß an der rechten Wand */
  [[17.0,-10.6,FBLAU],[17.0,-11.5,WEISS]].forEach(([x,z,f])=>{ rohr(v,.3,.26,.85,f,x,.43,z,12); walze(v,.32,.06,DUNKEL,x,.88,z); });
  k.kasten(17.0,-11.05,.8,1.6);
  /* große Pflanzen in weißen Töpfen in den Ecken */
  const pf=gruppe(sc,0,0,0);
  [[-16.9,-12.6],[16.9,12.5],[-16.9,12.5],[16.9,-3.6]].forEach(([x,z])=>{ rohr(pf,.5,.4,.8,WEISS,x,.4,z,14); flach(ring(pf,.5,.05,FBLAU,x,.8,z)); walze(pf,.46,.04,0x5a3a1e,x,.79,z);
    const b=gruppe(pf,x,.8,z); FH.laubbaum(b,0,0,2.2); k.kreis(x,z,.6); });
  /* runder Pflanzkübel mit kleinem Baum am rechten Rand */
  const ins=gruppe(sc,15.2,0,6.2);
  rohr(ins,.72,.65,.6,WEISS,0,.3,0,18); flach(ring(ins,.72,.05,FBLAU,0,.6,0)); walze(ins,.66,.04,0x5a3a1e,0,.6,0);
  { const b=gruppe(ins,0,.6,0); FH.laubbaum(b,0,0,2.0); }
  FH.sparsam(ins); k.kreis(15.2,6.2,.78);
  FH.sparsam(v); FH.sparsam(pf); ohneSchatten(v);

  /* ---------- Bodenschmuck (flach, nicht fest) ---------- */
  const bd=gruppe(sc,0,0,0);
  box(bd,11.6,.006,7.6,0xc8d6e6,-3.25,.01,-4.3);             /* Fläche der Kontrollspur */
  box(bd,2.4,.01,1.9,0x5a626e,-.8,.014,-6.6);                  /* Gummimatte unter dem Kontrollbogen */
  box(bd,.16,.008,1.6,GELB,-9.15,.016,-6.6);                   /* gelbe Wartelinie vor dem Bogen */
  box(bd,.24,.008,8.0,FBLAU,-8.0,.012,6.0);                  /* Leitlinie zur Schlange */
  /* Bodenpfeile vom Eingang zur Schlange (zeigen nach links) */
  [[3.0,9.6],[0,9.6],[-3.0,9.6],[-6.0,9.6]].forEach(([x,z])=>{ box(bd,1.0,.008,.22,FBLAU,x+.2,.012,z); [-1,1].forEach(c=>{ const s2=box(bd,.6,.008,.22,FBLAU,x-.22,.013,z+c*.18); s2.rotation.y=c*.75; }); });
  box(bd,2.4,.01,1.0,0x1d3a70,1.5,.012,12.7);                  /* Fußmatte vorn */
  verschmelze(bd); ohneSchatten(bd);

  /* ---------- Licht: zwei helle Raumlichter (mit dem Wartebereich drei Punktlichter) ---------- */
  [[-6,4.6,-2],[9,4.6,2]].forEach(([x,y,z])=>{ const l=new THREE.PointLight(0xf4f8ff,.25,17,1.5); l.position.set(x,y,z); sc.add(l); });

  /* ---------- Leben ---------- */
  const leute=gruppe(sc,0,0,0);
  const koffer=f=>{ if(f.koffer) verschmelze(f.koffer); return f; };
  /* Reisende in der Warteschlange */
  koffer(FH.reisende(k,leute,-12.2,6.1,-Math.PI/2,{ farbe:0xe8a040, haar:0x3a2414, koffer:ROT, phase:1 })); k.kreis(-12.2,6.1,.45);
  koffer(FH.reisende(k,leute,-14.6,3.9,Math.PI/2,{ farbe:LILA, rock:true, haar:0xc89040, koffer:GELB, phase:2 })); k.kreis(-14.6,3.9,.45);
  FH.kind(k,leute,-13.6,3.6,Math.PI/2+.5,{ farbe:ROSA, haar:0x6a3a14, winkt:true, phase:3 }); k.kreis(-13.6,3.6,.35);
  /* Familie liest den Flüssigkeits-Aufsteller */
  koffer(FH.reisende(k,leute,-5.2,6.0,Math.atan2(-7.2+5.2,4.5-6.0),{ farbe:GRUEN, haar:0x2a1a10, haut:0xc89068, koffer:0x6a3a9a, phase:4 })); k.kreis(-5.2,6.0,.45);
  FH.kind(k,leute,-4.3,6.7,Math.atan2(-7.2+4.3,4.5-6.7),{ farbe:GELB, haar:0xd8a040, phase:5 }); k.kreis(-4.3,6.7,.35);
  /* Kontrolleurin am Kontrollbogen winkt */
  const kontrolle=FH.person(k,leute,.9,-7.6,-.5,{ farbe:HEMD, hose:HOSE, schuh:SCHWARZ, haar:0x8a4a1a, rock:true, winkt:true, phase:2 }); k.kreis(.9,-7.6,.4);
  /* Kontrolleur am Ende des Laufbands schaut auf die Körbe */
  const pruefer=FH.person(k,leute,.3,-3.0,-Math.PI/2,{ farbe:HEMD, hose:HOSE, schuh:SCHWARZ, haar:0x2a1a10, haut:0xc89068, phase:6 }); k.kreis(.3,-3.0,.4);
  [kontrolle,pruefer].forEach(f=>{ const a=gruppe(f.rumpf,0,0,0); box(a,.16,.2,.03,WEISS,.13,1.2,.29); box(a,.1,.05,.035,FBLAU,.13,1.27,.3); verschmelze(a); });

  /* drei Reisende gehen nacheinander durch den Kontrollbogen (nicht fest); die Figur schaut nach +z, laeufer() erwartet +x */
  const WEG=[[-9.6,-6.6],[3.2,-6.6],[3.2,-.6],[-9.6,-.6]];
  const gaenger=[[0xe0a030,0x3a2414,0],[0x3a9a8a,0xd8a040,12.5],[0xd85a5a,0x2a1a10,25]].map(([f,hr,st],i)=>{
    const w=gruppe(sc,0,0,0), p=FH.person(k,w,0,0,Math.PI/2,{ farbe:f, haar:hr, ruhig:true, rock:i===1 });
    laeufer(k,w,WEG,.7,st,5); return { w, p }; });
  k.anim.push(t=>gaenger.forEach((e,i)=>{ e.p.armR.rotation.x=Math.sin(t*3.2+i)*.35; e.p.armL.rotation.x=-Math.sin(t*3.2+i)*.35; e.p.armR.rotation.z=.12; e.p.armL.rotation.z=-.12; }));
  BOGEN.gaenger=gaenger;

  /* kleine Teile der Figuren werfen keinen Schatten */
  leute.children.forEach(f=>{ const rumpf=f&&f.children[0]; if(rumpf) rumpf.children.slice(1).forEach(ohneSchatten); });

  return { tuer, start:[1.5,9.0] };
}
/* Verbindung zwischen den Gängern (im Raum gebaut) und den Lämpchen am Kontrollbogen (im Gegenstand gebaut) */
const BOGEN={ gaenger:[] };

/* Verstecke für die Edelsteine */
const verstecke=[[-14.5,-12.4],[-8.0,-12.4],[-1.0,-12.0],[8.8,-12.5],[15.0,-12.4],[-16.6,-4.5],[-13.0,-1.4],[-11.2,1.7],[-7.5,-6.8],[1.8,-6.0],
  [5.0,-8.0],[11.5,-5.0],[16.6,-1.6],[12.5,.1],[16.8,6.0],[14.8,12.2],[8.0,11.8],[-6.0,12.2],[-12.5,9.6],[16.8,2.6]];

/* Gegenstände: Reihenfolge = ort 1 bis 10. steh = Platz der Figur davor, treffer = Tippfläche [Breite, Höhe, Tiefe] */
const gegenstaende=[
  { x:-12.0, z:HINTEN, wand:'hinten', steh:[-12.0,-11.3], kasten:[3.0,.8], treffer:[3.0,2.5,.8], trefferY:1.75, baue(g){ /* 1 Handgepäck-Tafel */
      box(g,2.84,2.16,.08,FBLAU,0,3.0,.06); FH.tafel(g,handgepaeckBild(),2.64,1.96,0,3.0,.11);
      [-1.2,1.2].forEach(a=>{ walze(g,.03,1.4,METALL2,a,4.75,.1); ball(g,.06,METALL,a,4.08,.12); });
      ohneSchatten(g); } },
  { x:-4.5, z:-4.2, steh:[-4.5,-2.1], kasten:[8.0,1.6], treffer:[3.0,2.7,1.6], baue(g,k){ /* 2 Scanner: Röntgen-Tunnel mit Laufband und Bildschirm */
      /* Laufband vor dem Tunnel (Gummiband) und Rollenbahn dahinter */
      [-1,1].forEach(s=>{ const x=s*2.55;
        box(g,2.7,.18,1.0,METALL2,x,.71,0); [-1,1].forEach(c=>box(g,2.7,.08,.06,METALL,x,.86,c*.5));
        [-1,1].forEach(a=>[-1,1].forEach(c=>box(g,.08,.62,.08,METALL2,x+a*1.2,.31,c*.42)));
        box(g,2.6,.42,.04,GERAET2,x,.42,.46); box(g,2.6,.06,.045,FBLAU,x,.56,.47); });
      box(g,2.7,.03,.9,BAND,-2.55,.815,0);
      for(let i=0;i<12;i++) flach(walze(g,.05,.9,METALL,1.32+i*.22,.79,0));
      /* Tunnel: Sockel, Seitenwände, Dach, blaue Kappe, Gummivorhänge an beiden Öffnungen */
      box(g,2.4,.8,1.4,GERAET2,0,.4,0); box(g,2.4,.03,.9,BAND,0,.815,0);
      [-1,1].forEach(c=>box(g,2.4,.55,.15,GERAET,0,1.075,c*.625));
      box(g,2.4,.6,1.4,GERAET,0,1.65,0); box(g,2.5,.08,1.5,FBLAU,0,1.99,0); box(g,2.42,.12,.02,FBLAU,0,1.45,.71); box(g,2.42,.04,.02,HELLBLAU,0,1.3,.71);
      [-1,1].forEach(s=>{ for(let z=-.42;z<.45;z+=.14) box(g,.02,.52,.12,0x3a3c42,s*1.21,1.07,z); });
      hell(ball(g,.06,mat(0x2ecc71,{emissive:0x18a040}),-.9,1.78,.71));
      /* Bildschirm oben auf dem Tunnel: im Bild nur harmlose Dinge, das Bild läuft langsam mit */
      walze(g,.06,.5,METALL2,.5,2.25,0); box(g,.5,.04,.36,METALL2,.5,2.04,0);
      const mon=gruppe(g,.5,2.95,0); mon.rotation.order='YXZ'; mon.rotation.y=.35; mon.rotation.x=-.3;
      box(mon,1.54,1.12,.1,DUNKEL,0,0,0);
      const tex=roentgenBild(); tex.wrapS=THREE.RepeatWrapping; tex.repeat.set(.5,1);
      FH.tafel(mon,tex,1.4,1.0,0,0,.056);
      k.anim.push(t=>{ tex.offset.x=(t*.03)%1; });
      /* Körbe und ein kleiner Koffer fahren langsam über das Band durch den Tunnel */
      const inhalt=[
        b=>{ box(b,.36,.16,.26,BLAU,0,.11,0); box(b,.2,.08,.04,0x1a3a80,0,.1,.14); },                                         /* Rucksack */
        b=>{ ball(b,.1,0xb87a40,-.04,.1,0,1.2,.8,1); ball(b,.07,0xb87a40,.12,.15,0); [-1,1].forEach(c=>ball(b,.03,0xb87a40,.12,.21,c*.05)); }, /* Kuscheltier */
        b=>{ box(b,.5,.06,.36,ROT,0,.05,0); [-1,1].forEach(c=>box(b,.16,.08,.08,DUNKEL,.12,.12,c*.08)); },                       /* Jacke und Schuhe */
        b=>{ box(b,.24,.05,.18,GRUEN,-.12,.05,0); ball(b,.1,GELB,.14,.06,0,1,.5,1); },                                          /* Buch und Mütze */
        null ];
      const fahr=inhalt.map((f,i)=>{ const b=lebt(g,0,.83,0);
        if(f){ korb(b,0,0,0); f(b); } else FH.kofferFlach(b,0,0,0,0,ORANGE,.62);
        verschmelze(b); return b; });
      k.anim.push(t=>fahr.forEach((b,i)=>{ const u=((t*.42+i*1.52)%7.6)-3.8, s=Math.max(.01,Math.min(1,(u+3.8)/.35,(3.8-u)/.35)); b.position.x=u; b.scale.set(s,s,s); })); } },
  { x:-10.8, z:-4.2, steh:[-10.8,-2.3], kasten:[1.2,1.0], treffer:[1.1,1.6,1.0], baue(g){ /* 3 Kontrollkörbe: Stapel auf einem Rollwagen */
      box(g,.8,.06,.6,METALL2,0,.16,0); [-1,1].forEach(a=>[-1,1].forEach(c=>{ walze(g,.02,.1,METALL2,a*.34,.09,c*.24); ball(g,.05,SCHWARZ,a*.34,.05,c*.24); }));
      [KORB,KORB,KORB,KORB,0x2e86c1,0x2e86c1,0x2ecc71].forEach((f,i)=>korb(g,0,.19+i*.13,0,f)); } },
  { x:B/2, z:-7.0, wand:'rechts', dreh:-Math.PI/2, steh:[16.2,-7.0], kasten:[.8,3.6], treffer:[3.5,2.3,.8], trefferY:1.85, baue(g){ /* 4 Sprachen-Schilder */
      box(g,3.44,1.76,.08,FBLAU,0,3.0,.06); FH.tafel(g,sprachenBild(),3.24,1.6,0,3.0,.11);
      [-1.3,1.3].forEach(a=>{ walze(g,.025,2.5,METALL2,a,5.1,.1); ball(g,.05,METALL,a,3.88,.12); });
      ohneSchatten(g); } },
  { x:-7.2, z:4.5, steh:[-7.2,6.3], kasten:[1.3,.7], treffer:[1.3,2.4,.7], baue(g){ /* 5 Flüssigkeits-Aufsteller */
      box(g,1.2,.05,.6,METALL2,0,.025,0); [-1,1].forEach(a=>{ walze(g,.035,1.4,METALL,a*.42,.75,0); });
      box(g,1.12,1.48,.06,0x2e86c1,0,1.75,0); FH.tafel(g,fluessigBild(),1.0,1.34,0,1.75,.035);
      /* kleiner durchsichtiger Beutel mit Fläschchen auf dem Fuß */
      box(g,.3,.3,.06,mat(0xe6f4fb),.36,.18,.12); [[.3,0xe74c3c],[.4,0x2ecc71]].forEach(([a,f])=>box(g,.06,.16,.04,f,a,.16,.16)); } },
  { x:-4.5, z:HINTEN, wand:'hinten', steh:[-4.5,-11.3], kasten:[3.4,.8], treffer:[3.4,2.4,.8], trefferY:1.8, baue(g){ /* 6 Weltkarte */
      box(g,3.36,2.2,.08,0x5a6a7a,0,3.0,.06); FH.tafel(g,weltkarteBild(),3.2,2.04,0,3.0,.11);
      [[-1.6,4.06],[1.6,4.06],[-1.6,1.94],[1.6,1.94]].forEach(([x,y])=>ball(g,.06,FBLAU,x,y,.14));
      ohneSchatten(g); } },
  { x:12.5, z:1.5, steh:[12.5,3.3], kasten:[2.7,1.0], treffer:[2.7,1.4,1.0], baue(g){ /* 7 Wartebank */
      FH.sitzreihe(g,0,0,0,4,FBLAU);
      /* orange Tasche auf dem zweiten Sitz */
      box(g,.42,.36,.24,ORANGE,-.31,.68,.02); box(g,.44,.04,.26,0xa85a10,-.31,.87,.02); strich(g,[-.47,.88,.02],[-.31,1.08,.02],.02,0xa85a10); strich(g,[-.31,1.08,.02],[-.15,.88,.02],.02,0xa85a10); } },
  { x:-17.3, z:-8.0, dreh:Math.PI/2, steh:[-15.4,-8.0], kasten:[.9,1.0], treffer:[1.0,2.8,.8], baue(g,k){ /* 8 Standuhr mit Pendel */
      box(g,.8,.45,.52,HOLZ2,0,.23,0); box(g,.62,1.35,.44,HOLZ,0,1.12,0); box(g,.42,1.0,.02,HOLZ3,0,1.12,.225);
      box(g,.8,.7,.52,HOLZ2,0,2.15,0); box(g,.86,.1,.58,HOLZ3,0,2.55,0); box(g,.5,.14,.4,HOLZ2,0,2.67,0);
      flach(walze(g,.27,.04,0xfffdf2,0,2.15,.27)); ring(g,.27,.03,GOLD,0,2.15,.29);
      for(let i=0;i<12;i++){ const a=i*Math.PI/6; box(g,.025,i%3?.05:.08,.02,DUNKEL,Math.sin(a)*.21,2.15+Math.cos(a)*.21,.3).rotation.z=-a; }
      const hz=gruppe(g,0,2.15,.31); hz.rotation.z=-1.0; box(hz,.03,.14,.015,DUNKEL,0,.06,0);
      const mz=gruppe(g,0,2.15,.32); mz.rotation.z=.4; box(mz,.022,.2,.015,DUNKEL,0,.09,0);
      /* Pendel schwingt */
      const p=lebt(g,0,1.72,.25); walze(p,.012,.66,GOLD,0,-.33,0); flach(walze(p,.09,.02,GOLD,0,-.7,0));
      k.anim.push(t=>{ p.rotation.z=Math.sin(t*2.6)*.18; });
      k.verdecker(g,-17.3,-8.0,.6); } },
  { x:-.8, z:-6.6, steh:[-2.6,-6.6], kasten:[.9,1.75], treffer:[1.1,2.9,1.8], baue(g,k){ /* 9 Kontrollbogen: Torbogen zum Durchgehen (lichte Weite etwa 1,25) */
      [-1,1].forEach(c=>{ box(g,.6,2.2,.12,0xb8c0ca,0,1.1,c*.69); box(g,.5,.08,.02,FBLAU,0,1.6,c*.62); box(g,.5,.08,.02,FBLAU,0,.7,c*.62); box(g,.72,.06,.26,METALL2,0,.03,c*.69);
        /* blauer Rahmen an den Kanten der Seitenwände */
        [-1,1].forEach(a=>box(g,.08,2.22,.16,FBLAU,a*.3,1.11,c*.69)); });
      box(g,.72,.36,1.6,0x9aa4ae,0,2.38,0); box(g,.76,.08,1.64,FBLAU,0,2.2,0); box(g,.76,.08,1.64,FBLAU,0,2.56,0);
      box(g,.4,.12,.8,DUNKEL,0,2.66,0);
      const rot=mat(0xe74c3c).clone(), gruen=mat(0x2ecc71).clone();
      hell(ball(g,.14,rot,0,2.82,-.22)); hell(ball(g,.14,gruen,0,2.82,.22));
      /* das Lämpchen wird grün, wenn jemand durch den Bogen geht, sonst leuchtet es rot */
      k.anim.push(()=>{ const da=BOGEN.gaenger.some(e=>Math.abs(e.w.position.x+.8)<.7 && Math.abs(e.w.position.z+6.6)<.5);
        gruen.emissive.setHex(da?0x20d040:0x000000); rot.emissive.setHex(da?0x000000:0xb02010); }); } },
  { x:10.5, z:8.5, steh:[10.5,10.4], kasten:[3.2,1.8], treffer:[3.2,2.0,1.8], baue(g,k){ /* 10 Spürhund-Platz */
      /* Hundekörbchen mit Decke */
      const bett=rohr(g,.62,.66,.22,FBLAU,-.8,.11,0,20); bett.scale.z=.75;
      const rand=flach(ring(g,.62,.09,FBLAU,-.8,.22,0)); rand.scale.y=.75;
      const kissen=walze(g,.56,.1,0xdfe8f4,-.8,.12,0); kissen.scale.z=.4;
      const decke=box(g,.62,.04,.48,0xe8a0b0,-.85,.2,.05); decke.rotation.y=.3;
      /* Wassernapf und ein gelber Ball */
      rohr(g,.16,.12,.1,METALL,.9,.05,.6,14); walze(g,.13,.02,0x5aaee8,.9,.09,.6); ball(g,.08,GELB,-.1,.08,.7);
      /* freundlicher Hund sitzt vor dem Körbchen und wedelt */
      const hd=hund(g,.15,.15,-Math.PI/2-.3);
      k.anim.push(t=>{ hd.schwanz.rotation.y=Math.sin(t*9)*.6; hd.kopf.rotation.z=Math.sin(t*.9)*.12; hd.kopf.rotation.x=Math.sin(t*.7)*.15; });
      /* Hundeführerin daneben, die Leine in der Hand */
      FH.person(k,g,1.3,-.35,-.45,{ farbe:HEMD, hose:HOSE, schuh:SCHWARZ, haar:0x3a2414, phase:4 });
      strich(g,[.89,.82,-.55],[.09,.73,.34],.012,ROT); } }
];

return { titel:'Die Sicherheitskontrolle', breite:B, tiefe:T, oben:['20,30,48','60,86,120','200,214,230'], baue, gegenstaende, verstecke };
})();

/* Raum 4: Der Tower. Kanzel des Towers hoch oben: links und rechts schräge Glasfenster über einer Brüstung (Aussicht als Bild:
   Startbahn, Rollwege, Vorfeld, Terminal, kleine Flugzeuge, Wolken), die Rückwand ist die einzige Wand ohne Fenster.
   Dunkler Teppich, ein großes Pult in Bogenform mit Bildschirmen, Knöpfen und blinkenden Lämpchen, Fluglotsinnen und Fluglotsen mit Headset.
   Leben: Radarstrich dreht, Lämpchen blinken, eine Lotsin spricht ins Headset (Kopf nickt, Hand bewegt sich), die Schichtleiterin geht umher,
   draußen startet ein Flugzeug in Schleife (linkes Fenster), ein Flugzeug rollt und ein Vogel fliegt vorbei (rechtes Fenster).
   Gegenstände 1 bis 8 wie im 2D-Szenario, 9 (Vorfeld-Bildschirme) und 10 (Befeuerungs-Pult) sind neu.
   Ausgang: Aufzug zum Rollfeld in der Rückwand bei x = -5, zwei Metalltüren gleiten auseinander, innen eine beleuchtete Kabine.
   Das Zahlenschloss hängt links neben dem Aufzug. */
RAEUME3D.flughafen[3] = (function(){
const { HOLZ, HOLZ2, HOLZ3, LAUB, LAUB2, LAUB3, ROT, GRUEN, BLAU, HELLBLAU, GELB, ORANGE, CREME, WEISS, SCHWARZ, GOLD, METALL, METALL2, DUNKEL,
  ROSA, LILA, FBLAU, WESTE } = FH;
const B=36, T=27, H=6.4, HINTEN=-13.5;
const AX=-5.0;                                   /* Mitte des Aufzugs */
const KONSOLE=0x3a4352, KONSOLE2=0x262c36, PLATTE=0xb8c0cc, BRUEST=0x485264, RAHMEN=0x2a3038, KABINE=0xeadcc0, TUERMETALL=0xb8c0ca;
const NEIG=.22, BR=.72, GLAS_H=5.45, GLAS_L=GLAS_H/Math.cos(NEIG);
const WL=31.5, WZ=2.25;                          /* Fensterwand: Länge und Mitte (reicht vorn bis z = 18) */   /* Schräge der Fenster und Länge der Glasfläche */
const BOGEN={ x:0, z:4, r:9 };                  /* Pult in Bogenform: Mittelpunkt und Radius */

const hell=m=>{ m.castShadow=false; return m; };
const flach=m=>{ m.rotation.x=Math.PI/2; return m; };   /* Walze nach vorn legen bzw. Ring flach legen */
const quer=m=>{ m.rotation.z=Math.PI/2; return m; };    /* Walze entlang x */
const ohneSchatten=g=>g.traverse(m=>{ if(m.isMesh) m.castShadow=false; });
const lebt=(par,x,y,z)=>{ const g=gruppe(par,x,y,z); g.userData.lebendig=true; return g; };
const schrift=(g,text,px,farbe,x,y,ausr)=>{ g.fillStyle=farbe; g.font='700 '+px+'px Andika, Arial, sans-serif'; g.textAlign=ausr||'center'; g.textBaseline='middle'; g.fillText(text,x,y); };
/* leuchtende Bildfläche (Bildschirm), Blick nach +z */
function schirm(par,tex,w,h,x,y,z){ const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),tex.isMaterial?tex:basis(0xffffff,{map:tex})); m.position.set(x,y,z); par.add(m); return m; }
/* blinkendes Lämpchen-Material: an/aus im Takt */
function blinker(k,farbe,takt,phase,anteil){ const m=mat(farbe,{emissive:0x000000}).clone(); const a=anteil||.5;
  k.anim.push(t=>{ m.emissive.setHex(((t*takt+phase)%1)<a?farbe:0x000000); }); return m; }
const leucht=f=>mat(f,{emissive:f});

/* ---------- Bilder ---------- */
/* Flugzeug von der Seite, Nase nach rechts, Mitte (x,y), Länge l */
function fliegerMalen(g,x,y,l,farbe,raeder){
  const h=l*.13;
  g.fillStyle='#8a929c'; g.beginPath(); g.moveTo(x-l*.02,y+h*.15); g.lineTo(x-l*.26,y+h*.55); g.lineTo(x-l*.2,y+h*.6); g.lineTo(x+l*.1,y+h*.15); g.closePath(); g.fill();
  if(raeder){ g.fillStyle='#22262c'; [[x+l*.32,y+h*.72],[x-l*.08,y+h*.74]].forEach(([a,b])=>{ g.fillRect(a-1,y+h*.4,2,h*.3); g.beginPath(); g.arc(a,b,h*.16,0,7); g.fill(); }); }
  g.fillStyle='#f4f6fa'; g.beginPath(); g.moveTo(x-l*.5,y-h*.35); g.lineTo(x+l*.36,y-h*.5); g.quadraticCurveTo(x+l*.5,y-h*.45,x+l*.5,y+h*.05);
  g.quadraticCurveTo(x+l*.48,y+h*.5,x+l*.36,y+h*.5); g.lineTo(x-l*.3,y+h*.5); g.lineTo(x-l*.5,y-h*.05); g.closePath(); g.fill();
  g.fillStyle=farbe; g.beginPath(); g.moveTo(x-l*.5,y-h*.3); g.lineTo(x-l*.47,y-h*2.0); g.lineTo(x-l*.38,y-h*2.0); g.lineTo(x-l*.3,y-h*.45); g.closePath(); g.fill();
  g.fillRect(x-l*.45,y+h*.12,l*.86,h*.12);
  g.fillStyle='#c8d0da'; g.beginPath(); g.moveTo(x-l*.02,y+h*.18); g.lineTo(x-l*.16,y+h*.95); g.lineTo(x-l*.1,y+h*.95); g.lineTo(x+l*.12,y+h*.18); g.closePath(); g.fill();
  g.fillStyle='#9aa2ac'; g.beginPath(); g.ellipse(x+l*.01,y+h*.72,l*.07,h*.22,0,0,7); g.fill();
  g.fillStyle='#2a4a7a'; for(let i=0;i<13;i++) g.fillRect(x-l*.3+i*l*.05,y-h*.22,Math.max(1,l*.022),h*.22);
  g.fillStyle='#1c2a40'; g.fillRect(x+l*.39,y-h*.3,l*.06,h*.2);
}
/* Aussicht durch die Fenster: art 'bahn' (Startbahn, links) oder 'vorfeld' (Terminal und Vorfeld, rechts). Unten am Bild ist die Brüstung. */
function aussichtBild(art){
  return bild(2048,400,(g,W)=>{
    const v=g.createLinearGradient(0,0,0,180); v.addColorStop(0,'#5ea6e6'); v.addColorStop(1,'#dcf0fa'); g.fillStyle=v; g.fillRect(0,0,W,184);
    /* Wolken */
    g.fillStyle='rgba(255,255,255,.95)';
    (art==='bahn'?[[180,70],[620,96],[1080,60],[1500,104],[1880,74]]:[[300,90],[760,58],[1240,96],[1700,66]]).forEach(([x,y])=>{ [[0,0,46],[40,-12,38],[78,4,32],[-38,6,28]].forEach(([a,b,r])=>{ g.beginPath(); g.ellipse(x+a,y+b,r*1.3,r*.8,0,0,7); g.fill(); }); });
    /* ferne Hügel und Wald am Horizont */
    g.fillStyle='#8fb0a8'; g.beginPath(); g.moveTo(0,184); for(let x=0;x<=W;x+=32) g.lineTo(x,168+Math.sin(x*.006)*8+Math.sin(x*.017)*4); g.lineTo(W,186); g.closePath(); g.fill();
    g.fillStyle='#5e8a5a'; for(let x=0;x<W;x+=18) { g.beginPath(); g.arc(x,180,10+((x*7)%9),Math.PI,0); g.fill(); }
    /* Wiese mit gemähten Streifen */
    const w=g.createLinearGradient(0,182,0,400); w.addColorStop(0,'#86b05e'); w.addColorStop(1,'#6a9a46'); g.fillStyle=w; g.fillRect(0,182,W,218);
    g.fillStyle='rgba(255,255,255,.07)'; for(let x=0;x<W;x+=120) g.fillRect(x,182,60,218);
    if(art==='bahn'){
      /* Hallen am Horizont, Windsack */
      g.fillStyle='#b8c0ca'; g.fillRect(1560,152,180,32); g.fillStyle='#8a96a4'; g.fillRect(1560,148,180,6); g.fillStyle='#d0d6de'; g.fillRect(1760,160,120,24);
      g.fillStyle='#ffffff'; g.fillRect(1940,190,3,30); g.fillStyle='#f28a1a'; g.beginPath(); g.moveTo(1943,192); g.lineTo(1975,196); g.lineTo(1975,202); g.lineTo(1943,204); g.fill(); g.fillStyle='#ffffff'; g.fillRect(1955,194,7,9);
      /* Startbahn mit Rändern, Mittellinie, Schwelle */
      g.fillStyle='#55585e'; g.fillRect(60,238,1960,54);
      g.fillStyle='#ffffff'; g.fillRect(60,241,1960,2); g.fillRect(60,287,1960,2);
      for(let x=200;x<2000;x+=56) g.fillRect(x,263,30,3);
      for(let i=0;i<8;i++) g.fillRect(80,246+i*5.2,64,3);
      [340,1800].forEach(x=>{ g.fillRect(x,251,70,6); g.fillRect(x,273,70,6); });
      g.fillStyle='#ffe890'; for(let x=70;x<2020;x+=40){ g.fillRect(x,234,3,3); g.fillRect(x,294,3,3); }
      g.fillStyle='#f4f4f4'; for(let x=4;x<58;x+=9) g.fillRect(x,263,4,4);
      /* Rollweg und Verbindungen */
      g.fillStyle='#696c72'; g.fillRect(0,318,W,22);
      [520,1120,1720].forEach(x=>{ g.beginPath(); g.moveTo(x,318); g.lineTo(x+60,292); g.lineTo(x+120,292); g.lineTo(x+60,318); g.closePath(); g.fill(); });
      g.fillStyle='#f2c14e'; g.fillRect(0,328,W,2);
      /* Vorfeld unten mit Flugzeugen und Fahrzeugen */
      g.fillStyle='#8a8d92'; g.fillRect(0,352,W,48); g.fillStyle='rgba(255,255,255,.5)'; for(let x=0;x<W;x+=160) g.fillRect(x,356,2,40);
      fliegerMalen(g,300,374,150,'#1d4e9a',true); fliegerMalen(g,820,374,140,'#d83a2a',true); fliegerMalen(g,1540,374,160,'#2fa3a8',true);
      [[560,382,'#f2c14e',36],[1180,384,'#f28a1a',30],[1020,380,'#2e6cb0',60],[1860,384,'#ffffff',40]].forEach(([x,y,f,b])=>{ g.fillStyle=f; g.fillRect(x,y,b,14); g.fillStyle='#222'; g.beginPath(); g.arc(x+6,y+15,4,0,7); g.arc(x+b-6,y+15,4,0,7); g.fill(); });
    } else {
      /* ferne Startbahn */
      g.fillStyle='#62656c'; g.fillRect(0,192,W,14); g.fillStyle='#ffffff'; g.fillRect(0,193,W,1); g.fillRect(0,204,W,1); for(let x=20;x<W;x+=50) g.fillRect(x,199,22,1.5);
      /* Vorfeld */
      g.fillStyle='#8e9196'; g.fillRect(0,282,W,118);
      /* Terminal mit Glasband */
      g.fillStyle='#c8ccd4'; g.fillRect(60,212,1090,72); g.fillStyle='#8a9098'; g.fillRect(50,206,1110,10);
      g.fillStyle='#6a98c0'; g.fillRect(70,226,1070,34); g.fillStyle='#c8ccd4'; for(let x=70;x<1140;x+=36) g.fillRect(x,226,3,34);
      g.fillStyle='#1d4e9a'; g.fillRect(60,266,1090,6);
      /* Fluggastbrücken und Flugzeuge an den Gates */
      [260,600,940].forEach(x=>{ g.fillStyle='#a8aeb8'; g.beginPath(); g.moveTo(x-40,268); g.lineTo(x-24,268); g.lineTo(x+48,300); g.lineTo(x+32,306); g.closePath(); g.fill(); g.fillStyle='#6a7078'; g.fillRect(x+30,300,6,20); });
      fliegerMalen(g,300,312,180,'#1d4e9a',true); fliegerMalen(g,640,312,170,'#f2c14e',true); fliegerMalen(g,980,312,190,'#2fa3a8',true);
      /* Halle und Tanks rechts */
      g.fillStyle='#9aa8b8'; g.beginPath(); g.moveTo(1300,284); g.lineTo(1300,226); g.quadraticCurveTo(1500,170,1700,226); g.lineTo(1700,284); g.closePath(); g.fill();
      g.fillStyle='#d8dce2'; g.fillRect(1380,236,240,48); g.fillStyle='#b8bec8'; for(let x=1380;x<1620;x+=30) g.fillRect(x,236,2,48);
      g.fillStyle='#f4f4f4'; [1780,1860,1940].forEach(x=>{ g.fillRect(x,240,60,44); g.beginPath(); g.ellipse(x+30,240,30,8,0,0,7); g.fill(); });
      /* Rollweg mit gelber Linie (hier rollt ein Flugzeug) */
      g.fillStyle='#f2c14e'; g.fillRect(0,351,W,3); g.fillStyle='rgba(255,255,255,.55)'; for(let x=40;x<W;x+=140) g.fillRect(x,332,40,2);
      /* Fahrzeuge vorn */
      g.fillStyle='#6a7078'; g.fillRect(360,380,40,10); [[404,'#d83a2a'],[440,'#2e6cb0'],[476,'#3a9a4a']].forEach(([x,f])=>{ g.fillStyle=f; g.fillRect(x,376,30,14); });
      g.fillStyle='#f4f6fa'; g.fillRect(820,374,70,18); g.fillStyle='#3a9a4a'; g.fillRect(890,370,26,22);
      g.fillStyle='#f2c14e'; g.fillRect(1240,380,40,12); g.fillStyle='#222'; for(let i=0;i<4;i++) g.fillRect(1244+i*9,376,5,4);
      g.fillStyle='#222'; [[370,392],[396,392],[420,392],[456,392],[492,392],[830,394],[880,394],[906,394],[1248,394],[1272,394]].forEach(([x,y])=>{ g.beginPath(); g.arc(x,y,4,0,7); g.fill(); });
    }
    /* Sonnenrollo oben und leichter Glanz auf dem Glas */
    g.fillStyle='rgba(30,40,52,.5)'; g.fillRect(0,0,W,34); g.fillStyle='#2a3240'; g.fillRect(0,32,W,6);
    g.fillStyle='rgba(255,255,255,.07)'; for(let x=-200;x<W;x+=340){ g.beginPath(); g.moveTo(x,400); g.lineTo(x+60,400); g.lineTo(x+260,40); g.lineTo(x+200,40); g.closePath(); g.fill(); }
  });
}
/* Flugzeug allein (durchsichtiger Hintergrund) für die Bewegung im Fenster */
function fliegerBild(farbe){ return bild(256,112,(g)=>{ g.clearRect(0,0,256,112); fliegerMalen(g,128,68,220,farbe,true); }); }
function vogelBild(){ return bild(64,32,(g)=>{ g.clearRect(0,0,64,32); g.strokeStyle='#2a2a30'; g.lineWidth=4; g.lineCap='round'; g.beginPath(); g.moveTo(4,10); g.quadraticCurveTo(18,2,32,16); g.quadraticCurveTo(46,2,60,10); g.stroke(); }); }
/* Wandfläche der Rückwand: graue Paneele mit Fugen */
function paneelBild(){
  return bild(512,512,(g)=>{ g.fillStyle='#5e6a7c'; g.fillRect(0,0,512,512);
    for(let i=0;i<4;i++){ const v=Math.floor(zufall()*10)-5; g.fillStyle='rgb('+(94+v)+','+(106+v)+','+(124+v)+')'; g.fillRect(i*128+3,3,122,250); g.fillRect(i*128+3,259,122,250); }
    g.fillStyle='rgba(255,255,255,.06)'; for(let i=0;i<4;i++){ g.fillRect(i*128+6,6,116,8); g.fillRect(i*128+6,262,116,8); } });
}
/* Bildschirme auf dem Pult: 0 kleines Radar, 1 Liste mit Flugstreifen, 2 Karte mit Bahnen */
function monitorBild(art){
  return bild(256,160,(g)=>{
    if(art===0){ g.fillStyle='#061a0e'; g.fillRect(0,0,256,160); g.strokeStyle='#2ecc71'; g.lineWidth=2; [30,55,75].forEach(r=>{ g.beginPath(); g.arc(128,80,r,0,7); g.stroke(); });
      g.beginPath(); g.moveTo(128,0); g.lineTo(128,160); g.moveTo(40,80); g.lineTo(216,80); g.stroke(); g.fillStyle='#9affb0'; [[100,50],[170,66],[150,120],[84,104]].forEach(([x,y])=>{ g.fillRect(x-3,y-3,6,6); g.fillRect(x+6,y-10,22,4); }); }
    else if(art===1){ g.fillStyle='#0f2240'; g.fillRect(0,0,256,160); g.fillStyle='#1d4e9a'; g.fillRect(0,0,256,24); schrift(g,'FLÜGE',18,'#ffffff',10,13,'left');
      ['#f2c14e','#6ae07a','#9ad0f0','#f2c14e','#6ae07a'].forEach((f,i)=>{ const y=32+i*25; g.fillStyle=f; g.fillRect(8,y,10,18); g.fillStyle='rgba(255,255,255,.85)'; g.fillRect(24,y+4,60,10); g.fillStyle='rgba(255,255,255,.5)'; g.fillRect(94,y+4,90,10); g.fillStyle=f; g.fillRect(196,y+4,50,10); }); }
    else { g.fillStyle='#14202e'; g.fillRect(0,0,256,160); g.strokeStyle='#6ab8e8'; g.lineWidth=10; g.beginPath(); g.moveTo(20,120); g.lineTo(236,60); g.stroke();
      g.lineWidth=5; g.strokeStyle='#4a7a9a'; g.beginPath(); g.moveTo(40,140); g.lineTo(230,90); g.moveTo(80,130); g.lineTo(70,104); g.moveTo(180,102); g.lineTo(172,76); g.stroke();
      g.fillStyle='#f2c14e'; g.beginPath(); g.moveTo(120,86); g.lineTo(136,92); g.lineTo(120,98); g.closePath(); g.fill(); g.fillStyle='#6ae07a'; g.fillRect(200,24,40,12); g.fillRect(200,42,28,12); }
  });
}
/* Radarschirm: dunkelgrün, Ringe, Kreuz, Punkte (Flugzeuge) */
function radarBild(){
  return bild(256,256,(g)=>{ g.fillStyle='#041408'; g.fillRect(0,0,256,256); const v=g.createRadialGradient(128,128,10,128,128,128); v.addColorStop(0,'#0e3a1c'); v.addColorStop(1,'#04140a'); g.fillStyle=v; g.beginPath(); g.arc(128,128,128,0,7); g.fill();
    g.strokeStyle='#2ecc71'; g.lineWidth=2; [40,80,118].forEach(r=>{ g.beginPath(); g.arc(128,128,r,0,7); g.stroke(); });
    g.beginPath(); g.moveTo(128,8); g.lineTo(128,248); g.moveTo(8,128); g.lineTo(248,128); g.stroke();
    g.strokeStyle='rgba(46,204,113,.45)'; g.lineWidth=6; g.beginPath(); g.moveTo(70,170); g.lineTo(180,90); g.stroke();
    g.fillStyle='#9affb0'; [[90,70],[170,60],[190,170],[64,150],[140,200],[110,112]].forEach(([x,y])=>{ g.beginPath(); g.arc(x,y,5,0,7); g.fill(); g.fillRect(x+8,y-12,20,4); }); });
}
/* Flugplan: Kopf in Flughafenblau, Zeilen mit Zeit, Ziel, Stand */
function flugplanBild(){
  return bild(640,440,(g)=>{ g.fillStyle='#f6f0dc'; g.fillRect(0,0,640,440); g.fillStyle='#2e6cb0'; g.fillRect(0,0,640,74); schrift(g,'FLUGPLAN',46,'#ffffff',320,40);
    [['08:15','Berlin','#2ecc71'],['09:40','Paris','#f2c14e'],['10:05','Rom','#2ecc71'],['11:30','Wien','#f2c14e'],['12:50','Oslo','#2ecc71'],['14:10','Madrid','#2ecc71']].forEach(([z,o,f],i)=>{ const y=104+i*55;
      if(i%2){ g.fillStyle='rgba(46,108,176,.08)'; g.fillRect(0,y-26,640,52); }
      g.fillStyle='#6a6a7a'; g.fillRect(30,y-16,110,32); schrift(g,z,28,'#ffffff',85,y+1);
      g.fillStyle='#9ec8f0'; g.fillRect(160,y-16,300,32); schrift(g,o,28,'#1a2a4a',176,y+1,'left');
      g.fillStyle=f; g.beginPath(); g.arc(560,y,16,0,7); g.fill(); });
    g.strokeStyle='#6a4a22'; g.lineWidth=10; g.strokeRect(5,5,630,430); });
}
/* Windsack-Anzeige: runde Skala mit Strichen und Himmelsrichtungen, rechts ein Windsack und ein grüner Balken */
function windBild(){
  return bild(512,420,(g)=>{ g.fillStyle='#10182a'; g.fillRect(0,0,512,420);
    g.fillStyle='#1a2a4a'; g.strokeStyle='#8a96a4'; g.lineWidth=8; g.beginPath(); g.arc(170,220,150,0,7); g.fill(); g.stroke();
    g.strokeStyle='#9ec8f0'; for(let i=0;i<36;i++){ const a=i*Math.PI/18, r1=i%9?128:112; g.lineWidth=i%9?3:6; g.beginPath(); g.moveTo(170+Math.sin(a)*r1,220-Math.cos(a)*r1); g.lineTo(170+Math.sin(a)*140,220-Math.cos(a)*140); g.stroke(); }
    [['N',0,-92],['O',92,0],['S',0,92],['W',-92,0]].forEach(([b,x,y])=>schrift(g,b,34,'#ffffff',170+x,222+y));
    schrift(g,'WIND',40,'#9ec8f0',410,50);
    g.fillStyle='#d8dce0'; g.fillRect(350,90,8,140); g.fillStyle='#f28a1a'; g.beginPath(); g.moveTo(358,96); g.lineTo(480,112); g.lineTo(480,140); g.lineTo(358,158); g.closePath(); g.fill();
    g.fillStyle='#ffffff'; g.beginPath(); g.moveTo(398,101); g.lineTo(438,106); g.lineTo(438,146); g.lineTo(398,152); g.closePath(); g.fill();
    g.fillStyle='#2ecc71'; [0,1,2,3].forEach(i=>g.fillRect(350+i*34,300-i*14,26,60+i*14)); g.fillStyle='#3a4a5a'; g.fillRect(486,258,26,102);
    schrift(g,'12 kn',36,'#6ae07a',420,392); });
}
/* Lotsen-Tafel: grüne Kreidetafel mit Flugzeug und Kreidelinien */
function lotsenBild(){
  return bild(560,460,(g)=>{ g.fillStyle='#2a4a3a'; g.fillRect(0,0,560,460); g.fillStyle='rgba(255,255,255,.05)'; for(let i=0;i<30;i++) g.fillRect(zufall()*540,zufall()*440,40+zufall()*80,3);
    g.strokeStyle='#ffffff'; g.fillStyle='#ffffff'; g.lineWidth=6; g.lineCap='round';
    /* Flugzeug von oben */
    g.save(); g.translate(120,110); g.rotate(-.5); g.beginPath(); g.ellipse(0,0,70,12,0,0,7); g.fill(); g.beginPath(); g.moveTo(-6,0); g.lineTo(-30,-62); g.lineTo(-14,-62); g.lineTo(18,0); g.lineTo(-14,62); g.lineTo(-30,62); g.closePath(); g.fill();
    g.beginPath(); g.moveTo(-50,0); g.lineTo(-66,-26); g.lineTo(-58,-26); g.lineTo(-44,0); g.lineTo(-58,26); g.lineTo(-66,26); g.closePath(); g.fill(); g.restore();
    schrift(g,'LOTSEN',48,'#ffffff',380,70);
    [[260,130,520],[260,180,480],[40,260,520],[40,320,420],[40,380,480]].forEach(([x,y,x2])=>{ g.beginPath(); g.moveTo(x,y); g.lineTo(x2,y); g.stroke(); });
    g.fillStyle='#f2c14e'; g.beginPath(); g.arc(470,320,16,0,7); g.fill(); });
}
/* Kompass: Rose mit N, O, S, W */
function kompassBild(){
  return bild(256,256,(g)=>{ g.fillStyle='#fffdf2'; g.beginPath(); g.arc(128,128,126,0,7); g.fill();
    g.strokeStyle='#8a6a1a'; for(let i=0;i<72;i++){ const a=i*Math.PI/36, r1=i%9?108:96; g.lineWidth=i%9?2:4; g.beginPath(); g.moveTo(128+Math.sin(a)*r1,128-Math.cos(a)*r1); g.lineTo(128+Math.sin(a)*120,128-Math.cos(a)*120); g.stroke(); }
    [['N',0,-74,'#c0392b'],['O',74,0,'#222222'],['S',0,74,'#222222'],['W',-74,0,'#222222']].forEach(([b,x,y,f])=>schrift(g,b,36,f,128+x,130+y));
    g.fillStyle='rgba(138,106,26,.25)'; g.beginPath(); for(let i=0;i<8;i++){ const a=i*Math.PI/4, r=i%2?22:56; g.lineTo(128+Math.sin(a)*r,128-Math.cos(a)*r); const b=a+Math.PI/8; g.lineTo(128+Math.sin(b)*12,128-Math.cos(b)*12); } g.closePath(); g.fill(); });
}
/* Wetteranzeige: Sonne mit Wolke, Temperatur */
function wetterBild(){
  return bild(256,160,(g)=>{ g.fillStyle='#10223a'; g.fillRect(0,0,256,160);
    g.fillStyle='#ffd84a'; g.beginPath(); g.arc(64,66,30,0,7); g.fill(); g.strokeStyle='#ffd84a'; g.lineWidth=5; for(let i=0;i<8;i++){ const a=i*Math.PI/4; g.beginPath(); g.moveTo(64+Math.cos(a)*38,66+Math.sin(a)*38); g.lineTo(64+Math.cos(a)*50,66+Math.sin(a)*50); g.stroke(); }
    g.fillStyle='#ffffff'; [[78,92,22],[104,84,26],[128,96,18]].forEach(([x,y,r])=>{ g.beginPath(); g.arc(x,y,r,0,7); g.fill(); }); g.fillRect(78,92,50,22);
    schrift(g,'18°',58,'#ffffff',200,64); schrift(g,'Wind 12',24,'#9ec8f0',196,124); });
}
/* sechs Kamerabilder vom Vorfeld (3 x 2) */
function vorfeldBild(){
  return bild(768,440,(g)=>{ g.fillStyle='#14181e'; g.fillRect(0,0,768,440);
    const feld=(c,r,mal)=>{ const x=c*256+8, y=r*220+8, w=240, h=204; g.save(); g.beginPath(); g.rect(x,y,w,h); g.clip();
      const v=g.createLinearGradient(0,y,0,y+h); v.addColorStop(0,'#a8d4f0'); v.addColorStop(.42,'#e4f2fa'); v.addColorStop(.43,'#9a9ea4'); v.addColorStop(1,'#7e8288'); g.fillStyle=v; g.fillRect(x,y,w,h);
      g.fillStyle='#f2c14e'; g.fillRect(x,y+h*.78,w,3); mal(x,y,w,h); g.fillStyle='#d83a2a'; g.beginPath(); g.arc(x+w-14,y+14,6,0,7); g.fill(); g.restore(); };
    feld(0,0,(x,y,w,h)=>{ g.fillStyle='#a8aeb8'; g.fillRect(x,y+40,50,40); g.fillRect(x+40,y+62,60,16); fliegerMalen(g,x+150,y+118,180,'#1d4e9a',true); });
    feld(1,0,(x,y,w,h)=>{ fliegerMalen(g,x+120,y+96,300,'#2fa3a8',true); g.fillStyle='#f4f6fa'; g.fillRect(x+40,y+130,110,40); g.fillStyle='#3a9a4a'; g.fillRect(x+150,y+124,40,46); g.fillStyle='#222'; [x+60,x+130,x+170].forEach(a=>{ g.beginPath(); g.arc(a,y+172,9,0,7); g.fill(); }); });
    feld(2,0,(x,y,w,h)=>{ [[20,'#d83a2a'],[90,'#2e6cb0'],[160,'#3a9a4a']].forEach(([a,f])=>{ g.fillStyle='#5a6068'; g.fillRect(x+a,y+150,60,10); g.fillStyle=f; g.fillRect(x+a+6,y+126,22,24); g.fillStyle='#f2c14e'; g.fillRect(x+a+30,y+132,22,18); g.fillStyle='#222'; g.beginPath(); g.arc(x+a+10,y+164,6,0,7); g.arc(x+a+50,y+164,6,0,7); g.fill(); }); });
    feld(0,1,(x,y,w,h)=>{ g.fillStyle='#f2c14e'; g.fillRect(x+60,y+120,120,40); g.fillRect(x+90,y+98,64,26); g.fillStyle='#6a98c0'; g.fillRect(x+96,y+102,52,18); g.fillStyle='#222'; for(let i=0;i<6;i++) g.fillRect(x+64+i*20,y+140,10,8); g.beginPath(); g.arc(x+86,y+164,10,0,7); g.arc(x+156,y+164,10,0,7); g.fill(); g.fillStyle='#f28a1a'; g.fillRect(x+116,y+92,12,8); });
    feld(1,1,(x,y,w,h)=>{ g.fillStyle='#1d4e9a'; g.fillRect(x+20,y+130,80,30); g.fillStyle='#d8dce2'; for(let i=0;i<6;i++){ g.fillRect(x+30+i*12,y+150-i*10,14,4); } g.fillStyle='#2e6cb0'; g.fillRect(x+120,y+110,110,46); g.fillStyle='#9ad0f0'; for(let i=0;i<5;i++) g.fillRect(x+126+i*20,y+116,14,14); g.fillStyle='#222'; g.beginPath(); g.arc(x+140,y+160,9,0,7); g.arc(x+210,y+160,9,0,7); g.arc(x+36,y+164,7,0,7); g.arc(x+86,y+164,7,0,7); g.fill(); });
    feld(2,1,(x,y,w,h)=>{ fliegerMalen(g,x+130,y+120,170,'#d83a2a',true); g.fillStyle='#ffffff'; g.fillRect(x,y+180,w,2); });
    schrift(g,'VORFELD',20,'rgba(255,255,255,.7)',384,430); });
}
/* Anzeige über dem Aufzug: Stockwerk */
function stockBild(text,farbe,pfeil){
  return bild(256,96,(g)=>{ g.fillStyle='#10182a'; g.fillRect(0,0,256,96); schrift(g,text,70,farbe,pfeil?100:128,52);
    if(pfeil){ g.fillStyle=farbe; g.beginPath(); g.moveTo(150,30); g.lineTo(190,30); g.lineTo(170,70); g.closePath(); g.fill(); } });
}
function schildBild(text,grund,farbe){ return bild(512,112,(g)=>{ g.fillStyle=grund; g.fillRect(0,0,512,112); g.strokeStyle='#ffffff'; g.lineWidth=8; g.strokeRect(8,8,496,96); schrift(g,text,64,farbe,256,60); }); }

/* ---------- Ausgang: Aufzug zum Rollfeld ---------- */
function baueAufzug(k,sc,hinten){
  const Z=HINTEN, X=AX;
  /* beleuchtete Kabine hinter der Öffnung */
  const kb=gruppe(hinten,0,0,0);
  box(kb,3.3,.08,2.9,0x9a8a6a,X,-.02,Z-1.95); box(kb,2.6,.02,2.0,0x6a5a48,X,.03,Z-1.95);
  box(kb,3.4,3.9,.1,KABINE,X,1.95,Z-3.4); [-1,1].forEach(v=>box(kb,.1,3.9,2.9,KABINE,X+v*1.65,1.95,Z-1.95));
  box(kb,3.4,.1,2.9,0xd8d0b8,X,3.85,Z-1.95); box(kb,2.2,.04,1.6,mat(0xfff6dc,{emissive:0xe8d8a8}),X,3.78,Z-1.95);
  box(kb,2.6,1.4,.03,0xc8d8e6,X,2.45,Z-3.33); box(kb,2.7,.06,.04,METALL,X,1.72,Z-3.32);
  box(kb,2.9,.07,.07,METALL,X,1.0,Z-3.28); [-1,1].forEach(v=>box(kb,.07,.07,2.4,METALL,X+v*1.55,1.0,Z-2.0));
  box(kb,.04,.8,.3,METALL,X+1.58,1.45,Z-.95); [1.25,1.4,1.55,1.7].forEach(y=>ball(kb,.035,0xf2c14e,X+1.55,y,Z-.95));
  box(kb,3.3,.25,.06,0xb89a6a,X,.12,Z-3.33);
  verschmelze(kb); ohneSchatten(kb);
  /* Rahmen aus Metall, Anzeige darüber */
  const r=gruppe(hinten,X,0,Z);
  [-1,1].forEach(v=>{ box(r,.32,3.95,.6,METALL,v*1.66,1.97,0); box(r,.34,.18,.62,METALL2,v*1.66,.09,0); });
  box(r,3.64,.42,.6,METALL,0,3.82,0); box(r,3.0,.04,.5,METALL2,0,.02,-.05);
  box(r,1.3,.5,.1,0x2a3240,0,4.4,.05);
  verschmelze(r);
  const anz1=schirm(hinten,stockBild('4','#f2c14e',true),1.14,.4,X,4.4,Z+.11), anz2=schirm(hinten,stockBild('0','#2ecc71',false),1.14,.4,X,4.4,Z+.11); anz2.visible=false;
  /* Rufknöpfe rechts neben der Tür */
  const kn=gruppe(hinten,X+2.25,0,Z); box(kn,.36,.7,.06,METALL,0,1.45,.03); box(kn,.3,.64,.02,METALL2,0,1.45,.07);
  const knopf=mat(0xffffff,{emissive:0x000000}).clone(); hell(ball(kn,.07,knopf,0,1.58,.09,1,1,.5)); hell(ball(kn,.07,0xdfe4ea,0,1.32,.09,1,1,.5));
  kegel(kn,.04,.06,DUNKEL,0,1.58,.14); const pf=kegel(kn,.04,.06,DUNKEL,0,1.32,.14); pf.rotation.z=Math.PI;
  /* zwei Metalltüren in der Wand: gleiten beim Öffnen auseinander */
  const fluegel=v=>{ const f=lebt(hinten,X+v*.775,0,Z-.22);
    box(f,1.55,3.56,.06,TUERMETALL,0,1.78,0); box(f,.04,3.5,.07,0x8a929c,-v*.76,1.78,0); [1.0,2.6].forEach(y=>box(f,1.4,.03,.07,0xd0d6de,0,y,0));
    verschmelze(f); return f; };
  const links=fluegel(-1), rechts=fluegel(1);
  /* Zahlenschloss links neben dem Aufzug auf einer blauen Platte */
  const zs=gruppe(hinten,X-2.75,0,Z);
  box(zs,1.5,1.3,.1,FBLAU,0,1.7,.06); box(zs,1.6,.08,.14,WEISS,0,2.38,.06); box(zs,1.6,.08,.14,WEISS,0,1.02,.06);
  const s=FH.zahlenschloss(zs,0,1.68,.25); s.scale.setScalar(1.3); verschmelze(zs);
  const glanz=schein(hinten,'rgba(255,225,110,.4)',X-2.75,1.7,Z+.7,1.3);
  const licht=new THREE.PointLight(0xfff0d0,.25,9,1.5); licht.position.set(X,3.2,Z-1.8); sc.add(licht);
  FH.tafel(hinten,schildBild('AUFZUG','#2a3240','#ffffff'),1.6,.36,X,5.0,Z+.04);
  k.kasten(X,-12.95,3.9,1.0); /* geschlossene Tür */
  return ausgang(k,{ name:'Aufzug zum Rollfeld', einfach:'Aufzug', steh:[X+1.0,-11.2], durch:[X,-15.4],
    treffer:{x:X,y:1.9,z:-12.9,b:3.4,h:3.8,t:.9}, schildOben:[X,5.7,-12.6], glanz:[X,2.0,-12.6],
    bewege:(auf,t)=>{ const a=Math.max(0,Math.min(1,(auf-.05)/.88)), w=1.6*a*a*(3-2*a); links.position.x=X-.775-w; rechts.position.x=X+.775+w;
      anz1.visible=auf<.02; anz2.visible=!anz1.visible; glanz.visible=auf<.05; licht.intensity=.25+.6*auf;
      knopf.emissive.setHex(auf>.02||Math.sin((t||0)*3)>.4?0xf2c14e:0x000000); } });
}

/* ---------- Fensterwand links (v=-1) oder rechts (v=1): Brüstung, schräges Glas mit Aussicht, Sprossen ---------- */
function fensterwand(k,par,v,art){
  const W=gruppe(par,v*B/2,0,WZ); W.rotation.y=-v*Math.PI/2;   /* lokal: x entlang der Wand, +z in den Raum */
  const b=gruppe(W,0,0,0);
  box(b,WL,BR,.5,BRUEST,0,BR/2,-.25); box(b,WL,.12,.06,RAHMEN,0,.06,.02); box(b,WL,.07,.46,0xd0d6de,0,BR+.03,0);
  for(let i=0;i<=9;i++) box(b,.05,BR-.16,.03,0x3a4454,-WL/2+i*WL/9,BR/2,.01);
  box(b,WL,.32,1.7,RAHMEN,0,BR+GLAS_H+.15,-.55);
  verschmelze(b);
  const S=gruppe(W,0,BR+.05,0); S.rotation.x=-NEIG;          /* schräg: oben nach außen */
  schirm(S,aussichtBild(art),WL,GLAS_L,0,GLAS_L/2,0);
  const sp=gruppe(S,0,0,0);
  for(let i=0;i<=9;i++) box(sp,.13,GLAS_L,.14,RAHMEN,-WL/2+i*WL/9,GLAS_L/2,.07);
  box(sp,WL,.16,.16,RAHMEN,0,GLAS_L-.06,.07); box(sp,WL,.12,.14,RAHMEN,0,.06,.07);
  verschmelze(sp); ohneSchatten(sp);
  return { W, S };
}
/* bewegtes Bild vor dem Fenster (Flugzeug, Vogel): Rückgabe Mesh mit eigenem Material */
function vorDemFenster(S,tex,w,h){ const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false})); m.position.set(0,0,.035); m.userData.lebendig=true; S.add(m); return m; }

/* ---------- Möbel und Deko ---------- */
/* Bürostuhl, Sitz bei 0,5, Blick nach +z */
function buerostuhl(par,x,z,dreh,f){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh||0;
  for(let i=0;i<5;i++){ const a=i*1.2566; strich(g,[0,.1,0],[Math.sin(a)*.32,.06,Math.cos(a)*.32],.025,DUNKEL); ball(g,.04,SCHWARZ,Math.sin(a)*.32,.04,Math.cos(a)*.32); }
  walze(g,.035,.38,METALL2,0,.3,0); box(g,.52,.08,.5,f,0,.5,0); box(g,.48,.6,.08,f,0,.86,-.24); box(g,.06,.2,.06,DUNKEL,0,.6,-.24);
  [-1,1].forEach(v=>{ box(g,.05,.2,.05,DUNKEL,v*.27,.62,0); box(g,.07,.04,.32,DUNKEL,v*.27,.73,.02); });
  return g;
}
/* große Topfpflanze, Fuß bei y=0 */
function grossePflanze(par,x,z,gr){
  const g=gruppe(par,x,0,z); g.scale.setScalar(gr||1);
  rohr(g,.36,.28,.62,0xf4f6fa,0,.31,0,14); walze(g,.33,.04,0x4a3018,0,.61,0); walze(g,.37,.06,FBLAU,0,.5,0);
  for(let i=0;i<9;i++){ const a=i*2.4, aus=.12+(i%3)*.12, hoch=1.0+(i%4)*.32; strich(g,[0,.6,0],[Math.cos(a)*aus,hoch,Math.sin(a)*aus],.03,LAUB3); ball(g,.26,[LAUB,LAUB2,LAUB3][i%3],Math.cos(a)*aus*1.2,hoch+.1,Math.sin(a)*aus*1.2,1.2,.7,1.2); }
  return g;
}
/* Sofa für die Pause, Blick nach +z */
function sofa(par,x,z,dreh){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh||0;
  box(g,2.6,.42,.95,0x2e6cb0,0,.25,0); box(g,2.4,.16,.8,0x4a86c8,0,.52,.05); box(g,2.6,.7,.24,0x2e6cb0,0,.75,-.38); [-1,1].forEach(v=>box(g,.24,.62,.95,0x2e6cb0,v*1.2,.4,0));
  box(g,.5,.4,.14,GELB,-.7,.78,-.2).rotation.z=.1; box(g,.5,.4,.14,0xf2a0b4,.75,.78,-.2).rotation.z=-.1;
  [-1,1].forEach(v=>[-1,1].forEach(w=>walze(g,.04,.06,DUNKEL,v*1.15,.03,w*.4)));
  return g;
}

/* ---------- Pult in Bogenform (Deko): 10 Abschnitte mit Bildschirmen, Tastaturen, Knöpfen, Flugstreifen ---------- */
function pultBogen(k,sc){
  const g=gruppe(sc,0,0,0), schirmM=[0,1,2].map(i=>basis(0xffffff,{map:monitorBild(i)}));
  const leds=[leucht(0x2ecc71),mat(0xc04030),leucht(0xf2c14e),blinker(k,0xff4030,1.3,0),blinker(k,0x40e060,.8,.3,.7),blinker(k,0x50a0ff,2.1,.6)];
  for(let i=0;i<10;i++){
    const phi=-1+(i+.5)*.2, px=BOGEN.x+BOGEN.r*Math.sin(phi), pz=BOGEN.z-BOGEN.r*Math.cos(phi);
    const s=gruppe(g,px,0,pz); s.rotation.y=-phi;            /* lokal +z zeigt zur Mitte (zu den Lotsen) */
    box(s,1.86,.88,1.0,KONSOLE,0,.44,-.05); box(s,1.2,.66,.03,KONSOLE2,0,.42,.46); box(s,1.86,.1,.04,0x1e242c,0,.05,.46);
    box(s,1.92,.08,1.2,PLATTE,0,.92,0); box(s,1.92,.05,.05,FBLAU,0,.9,.6); box(s,1.92,.05,.05,FBLAU,0,.9,-.6);
    [-.46,.46].forEach((a,j)=>{ if(i%3===2 && j) return;
      walze(s,.04,.22,DUNKEL,a,1.06,-.3); box(s,.3,.03,.2,DUNKEL,a,.97,-.3); box(s,.84,.52,.06,0x16181c,a,1.43,-.33);
      schirm(s,schirmM[(i+j)%3],.76,.44,a,1.43,-.295); });
    if(i%3===2){ /* Halter mit bunten Flugstreifen */
      box(s,.7,.3,.2,0x2a2e36,.46,1.1,-.3).rotation.x=-.3;
      for(let j=0;j<4;j++) box(s,.6,.05,.03,[GELB,0x6ae07a,0x9ad0f0,0xf2a0b4][j],.46,1.0+j*.06,-.18+j*.012); }
    box(s,.62,.03,.2,0x2a2e36,-.35,.975,.28); for(let r=0;r<3;r++) box(s,.56,.012,.04,0x4a505a,-.35,.995,.21+r*.06);
    box(s,.08,.03,.12,0x2a2e36,.05,.975,.3);
    box(s,.5,.04,.32,0x20262e,.46,.98,.2);
    for(let r=0;r<2;r++) for(let c=0;c<5;c++) box(s,.05,.03,.05,leds[(i*7+r*5+c*3)%leds.length],.3+c*.08,1.01,.12+r*.14);
    if(i===1||i===7){ box(s,.3,.08,.22,0x2a2e36,-.72,1.0,.18); box(s,.26,.05,.08,0x2a2e36,-.72,1.07,.12); }  /* Telefon */
    if(i===4){ rohr(s,.06,.05,.13,0xf4f6fa,-.78,1.03,.3,10); ring(s,.04,.012,0xf4f6fa,-.71,1.03,.3,Math.PI*1.4); }  /* Tasse */
    k.kreis(px,pz,.95);
  }
  verschmelze(g);
  return g;
}

/* ---------- Raum ---------- */
function baue(k){
  const sc=k.scene;
  /* Licht */
  sc.background=new THREE.Color(0x101826);
  sc.add(new THREE.HemisphereLight(0xeaf4ff,0x3a4252,.88));
  const sonne=new THREE.DirectionalLight(0xfff4dc,.45); sonne.position.set(-8,26,11); sonne.castShadow=true; sonne.shadow.mapSize.set(2048,2048);
  const c=sonne.shadow.camera; c.left=-23; c.right=23; c.top=20; c.bottom=-20; c.near=1; c.far=60; sonne.shadow.bias=-.001; sc.add(sonne);
  /* dunkler Teppich (läuft vorn und seitlich weiter, damit beim Drehen keine Löcher entstehen) */
  const tep=FH.kornBild('#46526a',['rgba(255,255,255,.05)','rgba(0,0,0,.2)','rgba(90,120,170,.14)']); tep.wrapS=tep.wrapT=THREE.RepeatWrapping;
  const bodenM=new THREE.MeshLambertMaterial({map:tep}), wdh=[9,6.75];
  const flaeche=(x1,x2,z1,z2)=>{ const geo=new THREE.PlaneGeometry(x2-x1,z2-z1,Math.max(1,Math.round((x2-x1)/.5)),Math.max(1,Math.round((z2-z1)/.5))), uv=geo.attributes.uv;
    for(let i=0;i<uv.count;i++) uv.setXY(i,((x1+B/2)+uv.getX(i)*(x2-x1))/B*wdh[0],((T/2-z2)+uv.getY(i)*(z2-z1))/T*wdh[1]);
    const m=new THREE.Mesh(geo,bodenM); m.rotation.x=-Math.PI/2; m.position.set((x1+x2)/2,0,(z1+z2)/2); m.receiveShadow=true; sc.add(m); };
  flaeche(-B/2,B/2,-T/2,T/2); flaeche(-B/2-18,B/2+18,T/2,T/2+26); flaeche(-B/2-18,-B/2,-T/2,T/2); flaeche(B/2,B/2+18,-T/2,T/2);
  const aussen=new THREE.Mesh(new THREE.PlaneGeometry(160,160),basis(0x0e1420)); aussen.rotation.x=-Math.PI/2; aussen.position.y=-.06; sc.add(aussen);

  /* Rückwand (einzige Wand ohne Fenster) mit Öffnung für den Aufzug */
  const hinten=k.wand('hinten'), links=k.wand('links'), rechts=k.wand('rechts');
  const pt=paneelBild(), ob=3.0, oh=3.6, l1=(AX-ob/2)-(-B/2-1.5), r1=(B/2+1.5)-(AX+ob/2);
  FH.mauer(hinten,pt,l1,H,.5,-B/2-1.5+l1/2,H/2,HINTEN-.25); FH.mauer(hinten,pt,r1,H,.5,B/2+1.5-r1/2,H/2,HINTEN-.25); FH.mauer(hinten,pt,ob,H-oh,.5,AX,oh+(H-oh)/2,HINTEN-.25);
  const dh=gruppe(hinten,0,0,0);
  [[-B/2-1.5,AX-1.82],[AX+1.82,B/2+1.5]].forEach(([a,e])=>{ box(dh,e-a,.14,.05,FBLAU,(a+e)/2,2.55,HINTEN+.03); box(dh,e-a,.04,.05,0x9ad0f0,(a+e)/2,2.42,HINTEN+.03);
    box(dh,e-a,.16,.08,RAHMEN,(a+e)/2,.08,HINTEN+.04); });
  box(dh,B+3,.3,.72,RAHMEN,0,H+.13,HINTEN-.25);
  /* Haken mit Warnwesten und einem Headset zwischen Aufzug und Flugplan */
  box(dh,2.0,.08,.08,METALL2,-.6,2.3,HINTEN+.06);
  [-1.3,-.6,.1].forEach((x,i)=>{ box(dh,.05,.05,.14,METALL,x,2.22,HINTEN+.12);
    if(i<2){ box(dh,.56,.78,.08,WESTE,x,1.78,HINTEN+.16); [1.62,1.86].forEach(y=>box(dh,.57,.05,.09,0xd8dce0,x,y,HINTEN+.17)); box(dh,.2,.12,.09,WESTE,x,2.16,HINTEN+.16); } });
  ring(dh,.17,.02,DUNKEL,.1,2.06,HINTEN+.14,Math.PI).rotation.z=Math.PI; [-1,1].forEach(v=>flach(walze(dh,.07,.05,DUNKEL,.1+v*.17,2.04,HINTEN+.14)));
  verschmelze(dh); ohneSchatten(dh);
  FH.tafel(hinten,schildBild('TOWER','#1d4e9a','#ffffff'),2.6,.58,8.0,4.7,HINTEN+.04);
  const tuer=baueAufzug(k,sc,hinten);

  /* Fensterwände links und rechts (blenden beim Drehen aus) */
  const fl=fensterwand(k,links,-1,'bahn'), fr=fensterwand(k,rechts,1,'vorfeld');
  /* Blumen auf den Fensterbänken */
  const fb=[gruppe(fl.W,0,0,0),gruppe(fr.W,0,0,0)];
  [[0,-9,GELB],[0,1.5,ROSA],[0,-12.2,LILA],[1,-10,ROSA],[1,1.8,GELB],[1,-7.5,LILA]].forEach(([i,z,f])=>FH.topfblume(fb[i],i?z-WZ:WZ-z,BR+.06,.05,f,.75));
  fb.forEach(g=>{ FH.sparsam(g); ohneSchatten(g); });
  /* draußen: ein Flugzeug startet (linkes Fenster), eines rollt und ein Vogel fliegt (rechtes Fenster) */
  const vr=GLAS_L*(1-265/400)+.12;
  const start=vorDemFenster(fl.S,fliegerBild('#1d4e9a'),1.5,.66);
  k.anim.push(t=>{ const s=(t%18)/18; let u, y, gr, neig=0;
    if(s<.55){ const p=s/.55; u=-13+14*p*p; y=vr; gr=1; } else { const q=(s-.55)/.45; u=1+14*q; y=vr+3.0*Math.pow(q,1.4); gr=1-.45*q; neig=.2*Math.min(1,q*4); }
    start.position.set(u,y,.035); start.scale.set(gr,gr,1); start.rotation.z=neig; start.material.opacity=Math.min(1,s*14,(1-s)*12); });
  const roll=vorDemFenster(fr.S,fliegerBild('#d83a2a'),1.2,.53), vy=GLAS_L*(1-352/400)+.2;
  k.anim.push(t=>{ const s=(t%46)/46; roll.position.set(-17+34*s,vy,.035); roll.material.opacity=Math.min(1,s*20,(1-s)*20); });
  const vg=vorDemFenster(fr.S,vogelBild(),.42,.21);
  k.anim.push(t=>{ const s=(t%13)/13, an=s<.6, q=s/.6; vg.visible=an; if(!an) return; vg.position.set(16-32*q,3.6+Math.sin(q*9)*.25,.035); vg.scale.y=.45+Math.abs(Math.sin(t*9))*.7; });

  /* Pult in Bogenform */
  pultBogen(k,sc);
  /* leere Bürostühle am Pult */
  const st=gruppe(sc,0,0,0);
  [-.55,0,.55].forEach(phi=>{ const x=BOGEN.r*.85*Math.sin(phi), z=BOGEN.z-BOGEN.r*.85*Math.cos(phi); buerostuhl(st,x,z,Math.PI-phi+.3,0x2a3a5a); k.kreis(x,z,.4); });
  verschmelze(st);

  /* Möbel und Pflanzen am Rand */
  const v=gruppe(sc,0,0,0);
  [[-17.0,-12.7],[17.0,-12.7],[-9.0,12.6],[8.5,12.6]].forEach(([x,z])=>{ grossePflanze(v,x,z,1); k.kreis(x,z,.55); });
  /* Pausenecke vorn links: Sofa und runder Tisch */
  sofa(v,-16.6,11.0,Math.PI/2); k.kasten(-16.6,11.0,1.1,2.8);
  walze(v,.5,.06,HOLZ,-14.6,.55,11.0); walze(v,.06,.5,METALL2,-14.6,.27,11.0); walze(v,.3,.04,METALL2,-14.6,.02,11.0); k.kreis(-14.6,11.0,.55);
  rohr(v,.07,.06,.14,ROT,-14.4,.65,10.9,10); rohr(v,.07,.06,.14,WEISS,-14.8,.65,11.2,10);
  /* Kaffee-Ecke vorn rechts: Theke mit Kaffeemaschine, Tassen, Obst */
  { const kf=gruppe(v,16.6,0,10.5); kf.rotation.y=-Math.PI/2;
    box(kf,3.0,.95,.9,0xf4f6fa,0,.48,0); box(kf,3.1,.06,1.0,HOLZ,0,.98,0); box(kf,2.9,.04,.02,FBLAU,0,.7,.46); [-.75,.75].forEach(a=>box(kf,.04,.6,.02,METALL2,a,.5,.46));
    box(kf,.5,.6,.4,DUNKEL,-.9,1.31,-.1); box(kf,.3,.08,.2,METALL,-.9,1.1,.12); box(kf,.2,.06,.08,0x6ae07a,-.9,1.5,.11); rohr(kf,.06,.05,.12,WEISS,-.9,1.08,.16,10);
    [[-.2,ROT],[.05,BLAU],[.3,GELB]].forEach(([a,f])=>rohr(kf,.06,.05,.12,f,a,1.07,.2,10));
    walze(kf,.3,.1,HELLBLAU,.95,1.06,0); [[0,ROT],[.14,GRUEN],[-.14,ORANGE],[.06,GELB]].forEach(([a,f],i)=>ball(kf,.09,f,.95+a,1.15+(i>2?.08:0),i%2?.08:-.06));
    walze(kf,.12,.3,METALL,.35,1.16,-.2); }
  k.kasten(16.6,10.5,1.0,3.0);
  /* Papierkörbe */
  [[-17.3,-7.5],[17.3,3.6]].forEach(([x,z])=>{ rohr(v,.22,.18,.55,0x5a6474,x,.28,z,12); k.kreis(x,z,.3); });
  /* vorn: Regal mit bunten Ordnern, zweiter Arbeitstisch mit Bildschirm, Drucker, Wasserspender */
  { const r=gruppe(v,-4.5,0,12.9);
    box(r,2.4,1.3,.5,0xf4f6fa,0,.65,0); box(r,2.3,1.2,.04,0xd0d6de,0,.66,-.22); box(r,2.4,.05,.52,0xd0d6de,0,.66,0); box(r,2.46,.05,.54,FBLAU,0,1.32,0);
    [.12,.72].forEach((y,j)=>{ for(let i=0;i<9;i++){ const f=[ROT,BLAU,GELB,GRUEN,ORANGE,LILA,HELLBLAU,ROSA,0x3a4a5a][(i+j*4)%9]; box(r,.18,.46,.36,f,-1.02+i*.235+j*.05,y+.24,.02); box(r,.08,.1,.01,WEISS,-1.02+i*.235+j*.05,y+.3,.205); } });
    rohr(r,.08,.07,.18,ROT,.7,1.44,0,10); }
  k.kasten(-4.5,12.9,2.5,.6);
  { const t=gruppe(v,4.5,0,11.6);
    box(t,1.8,.06,.85,0xe8e4dc,0,.76,0); [-1,1].forEach(a=>[-1,1].forEach(c=>box(t,.06,.74,.06,METALL2,a*.84,.37,c*.36))); box(t,1.7,.4,.03,0xd0d6de,0,.5,.4);
    walze(t,.04,.2,DUNKEL,0,.88,.15); box(t,.3,.03,.2,DUNKEL,0,.8,.15); box(t,.9,.56,.06,0x16181c,0,1.22,.17);
    box(t,.6,.03,.2,0x2a2e36,-.1,.8,-.18); box(t,.1,.03,.14,0x2a2e36,.35,.8,-.18); FH.topfblume(t,.72,.79,.12,GELB,.6); }
  schirm(sc,monitorBild(2),.82,.48,4.5,1.22,11.6+.21);
  buerostuhl(v,4.5,10.8,0,0x2a3a5a); k.kasten(4.5,11.6,1.9,.9); k.kreis(4.5,10.8,.4);
  { const d=gruppe(v,-11.8,0,12.7);
    box(d,1.1,.75,.6,0xd0d6de,0,.38,0); box(d,1.12,.04,.62,METALL2,0,.77,0); box(d,.04,.5,.01,DUNKEL,0,.4,.3);
    box(d,.7,.32,.5,0xe8eaee,0,.95,0); box(d,.6,.04,.3,0x3a3e46,0,1.12,.02); box(d,.5,.02,.3,WEISS,0,1.15,.05); box(d,.5,.05,.1,0x3a3e46,0,.86,.28); ball(d,.03,leucht(0x2ecc71),.28,1.06,.26); }
  k.kasten(-11.8,12.7,1.2,.7);
  { const w=gruppe(v,13.4,0,12.8);
    box(w,.6,1.1,.5,WEISS,0,.55,0); box(w,.62,.08,.52,FBLAU,0,1.12,0); box(w,.4,.3,.04,0x8a98ac,0,.85,.25);
    [[-.1,BLAU],[.1,ROT]].forEach(([a,f])=>box(w,.08,.1,.08,f,a,.95,.28)); box(w,.42,.04,.16,METALL2,0,.68,.28); }
  { const fl=rohr(v,.26,.26,.6,basis(0x7ac0f0,{transparent:true,opacity:.6,depthWrite:false}),13.4,1.46,12.8,16); fl.castShadow=false; }
  k.kreis(13.4,12.8,.45);
  FH.sparsam(v); ohneSchatten(v);

  /* Bodenschmuck: helle Teppichkante unter dem Bogen */
  const bd=gruppe(sc,0,0,0);
  for(let i=0;i<24;i++){ const phi=-1.05+(i+.5)*2.1/24, l=2.1/24*10.4; const s=box(bd,l+.05,.008,.12,0x4a5a78,BOGEN.r*1.16*Math.sin(phi),.012,BOGEN.z-BOGEN.r*1.16*Math.cos(phi)); s.rotation.y=-phi; }
  box(bd,2.6,.008,9.8,0x6a7a98,0,.014,8.6); [-1,1].forEach(w=>box(bd,.12,.008,9.8,0x9ad0f0,w*1.2,.018,8.6));
  for(let i=0;i<5;i++) box(bd,1.6,.008,.12,0x9ad0f0,0,.018,4.6+i*2);
  verschmelze(bd); ohneSchatten(bd);
  /* Lichtflecken unter den Deckenleuchten */
  const fleck=leuchtBild('rgba(255,244,214,.32)');
  [[-6,9.5],[0,7.2],[6.5,9.0],[-10.5,10.2],[11,8.5],[-12.5,-.5],[12.5,0],[-3,-8.5],[9,-10.5]].forEach(([x,z])=>{ const m=new THREE.Mesh(new THREE.PlaneGeometry(4.6,4.6),new THREE.MeshBasicMaterial({map:fleck,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending})); m.rotation.x=-Math.PI/2; m.position.set(x,.03,z); sc.add(m); });

  /* Licht: zwei Raumlichter (mit der Kabine drei Punktlichter) */
  [[-6,4.8,-1],[6,4.8,4],[0,4.6,10]].forEach(([x,y,z])=>{ const l=new THREE.PointLight(0xf4f8ff,.22,17,1.5); l.position.set(x,y,z); sc.add(l); });

  /* ---------- Leben: Fluglotsinnen und Fluglotsen mit Headset ---------- */
  const leute=gruppe(sc,0,0,0), r2=BOGEN.r*.855;
  const L=[[-.8,{ farbe:0xf4f6fa, hose:0x2a2e3a, haar:0x3a2414, phase:0, dreh:-Math.PI/2-.3 }],[-.3,{ farbe:FBLAU, hose:0x2a2e3a, haar:0xd8a040, rock:true, phase:2 }],
    [.3,{ farbe:0x8ab8e0, hose:0x3a3a48, haar:0x1a1410, haut:0xc89068, phase:4 }],[.8,{ farbe:0xf2a0b4, hose:0x2a2e3a, haar:0x6a3a14, rock:true, phase:1, ruhig:true, dreh:-.35 }]];
  const lotsen=L.map(([phi,o])=>{ const x=r2*Math.sin(phi), z=BOGEN.z-r2*Math.cos(phi); const f=FH.person(k,leute,x,z,o.dreh===undefined?Math.PI-phi:o.dreh,o); FH.headset(f,DUNKEL); k.kreis(x,z,.45); return f; });
  /* die Lotsin rechts spricht ins Headset: Kopf nickt und dreht, die Hand bewegt sich */
  const sp=lotsen[3];
  k.anim.push(t=>{ sp.kopf.rotation.x=Math.sin(t*7)*.05+Math.sin(t*1.3)*.04; sp.kopf.rotation.y=Math.sin(t*.6)*.35;
    sp.armR.rotation.z=2.3+Math.sin(t*6)*.4; sp.armL.rotation.x=-.5+Math.sin(t*2.4)*.3; });
  /* Fluglotse vorn rechts mit Kaffeetasse */
  const kaffee=FH.person(k,leute,15.2,11.3,-Math.PI/2-.5,{ farbe:0x3a9a8a, hose:0x3a3a48, haar:0x8a8a8a, ruhig:true }); k.kreis(15.2,11.3,.45);
  FH.headset(kaffee,DUNKEL); { const ta=gruppe(kaffee.armR,.16,-.66,.06); rohr(ta,.06,.05,.13,WEISS,0,.08,0,10); }
  k.anim.push(t=>{ kaffee.kopf.rotation.y=Math.sin(t*.5)*.35; kaffee.armR.rotation.x=-.9-Math.max(0,Math.sin(t*.8))*.6; });
  /* Schichtleiterin geht vorn langsam auf und ab (nicht fest); Figur schaut nach +z, laeufer() erwartet +x */
  const weg=gruppe(sc,0,0,0), chefin=FH.person(k,weg,0,0,Math.PI/2,{ farbe:FBLAU, hose:0x2a2e3a, haar:0x6a3a14, rock:true, ruhig:true });
  FH.headset(chefin,DUNKEL);
  { const mappe=gruppe(chefin.armL,-.16,-.6,.1); box(mappe,.05,.44,.34,0x2a3240,0,0,0); box(mappe,.06,.36,.28,WEISS,.01,0,0); }
  laeufer(k,weg,[[-7,6.4],[7,6.4],[7,8.5],[-7,8.5]],.7,3.0,5);
  k.anim.push(t=>{ chefin.armR.rotation.x=Math.sin(t*3.0)*.35; chefin.kopf.rotation.y=Math.sin(t*.7)*.3; });
  /* kleine Teile der Figuren werfen keinen Schatten */
  [...leute.children,weg.children[0]].forEach(f=>{ const rumpf=f&&f.children[0]; if(rumpf) rumpf.children.slice(1).forEach(ohneSchatten); });

  return { tuer, start:[2.2,10.6] };
}

/* Verstecke für die Edelsteine */
const verstecke=[[-16.4,-11.2],[-9.8,-12.5],[-2.5,-12.4],[.8,-7.2],[-6.8,-5.4],[6.4,-5.8],[15.6,-12.3],[16.8,-8.6],[16.8,1.0],[16.6,7.0],
  [11.6,12.6],[5.5,12.8],[-1.8,12.8],[-13.2,9.0],[-16.9,3.0],[-16.9,-4.5],[-13.8,-8.8],[-4.0,-.4],[4.6,.2],[8.6,-12.0]];

/* Gegenstände: Reihenfolge = ort 1 bis 10. steh = Platz der Figur davor, treffer = Tippfläche [Breite, Höhe, Tiefe] */
const gegenstaende=[
  { x:3.5, z:HINTEN, wand:'hinten', steh:[3.5,-11.3], kasten:[3.4,.8], treffer:[3.3,2.4,.8], trefferY:1.8, baue(g){ /* 1 Flugplan */
      box(g,3.3,2.3,.1,0x6a4a22,0,3.0,.06); FH.tafel(g,flugplanBild(),3.1,2.12,0,3.0,.12);
      [[-1.5,4.05],[1.5,4.05]].forEach(([x,y])=>ball(g,.06,METALL,x,y,.14));
      ohneSchatten(g); } },
  { x:-13.5, z:HINTEN, wand:'hinten', steh:[-13.5,-11.3], kasten:[3.0,.8], treffer:[2.9,2.6,.8], trefferY:1.75, baue(g,k){ /* 2 Windsack-Anzeige */
      box(g,2.5,2.1,.14,0x8a96a4,0,2.95,.07); schirm(g,windBild(),2.3,1.89,0,2.95,.15);
      /* Zeiger auf der Skala zeigt die Windrichtung und wackelt */
      const z=lebt(g,-.39,2.905,.17); box(z,.06,.42,.02,basis(0xf2c14e),0,.21,0); const sp=kegel(z,.09,.14,basis(0xf2c14e),0,.47,0); sp.castShadow=false; ball(z,.05,basis(0xffffff),0,0,.01);
      k.anim.push(t=>{ z.rotation.z=-.6+Math.sin(t*.7)*.25+Math.sin(t*2.3)*.05; });
      /* kleiner echter Windsack oben am Rahmen */
      walze(g,.03,.6,METALL,1.0,4.25,.12); const ws=lebt(g,1.0,4.48,.12);
      [[0,ORANGE,.11],[.14,WEISS,.095],[.28,ORANGE,.08],[.42,WEISS,.065]].forEach(([a,f,r])=>{ const s=rohr(ws,r,r-.012,.15,f,a+.08,0,0,12,true); s.rotation.z=Math.PI/2; });
      k.anim.push(t=>{ ws.rotation.y=.25+Math.sin(t*.9)*.35; ws.rotation.z=-.15+Math.sin(t*1.7)*.08; });
      ohneSchatten(g); } },
  { x:0, z:1.2, steh:[0,3.2], r:.9, treffer:[1.6,2.2,1.2], baue(g,k){ /* 3 Radar: runder grüner Bildschirm mit drehendem Strich */
      box(g,1.3,.9,.9,KONSOLE,0,.45,0); box(g,1.36,.06,.96,PLATTE,0,.92,0); box(g,1.0,.5,.03,KONSOLE2,0,.45,.46);
      [[-.3,0xe74c3c],[0,0xf2c14e],[.3,0x2ecc71]].forEach(([a,f])=>ball(g,.07,leucht(f),a,.72,.47,1,1,.5));
      for(let c=0;c<6;c++) box(g,.08,.04,.04,[0x4a505a,0x9ad0f0,0x4a505a][c%3],-.4+c*.16,.3,.465);
      box(g,.5,.5,.2,KONSOLE2,0,1.1,-.22);
      const S=gruppe(g,0,1.5,.02); S.rotation.x=-.45;
      flach(walze(S,.66,.14,0x6a7280,0,0,-.02)); ring(S,.62,.05,0x3a4048,0,0,.06);
      const sch=new THREE.Mesh(new THREE.CircleGeometry(.56,40),basis(0xffffff,{map:radarBild()})); sch.position.set(0,0,.06); S.add(sch);
      const sw=lebt(S,0,0,.075);
      box(sw,.025,.56,.01,basis(0x9affb0),0,.28,0);
      const keil=new THREE.Mesh(new THREE.CircleGeometry(.56,16,Math.PI/2,.7),basis(0x40ff70,{transparent:true,opacity:.3,depthWrite:false})); keil.position.z=-.004; sw.add(keil);
      k.anim.push(t=>{ sw.rotation.z=-t*1.6; });
      ohneSchatten(g); } },
  { x:11.0, z:4.5, steh:[11.0,6.5], kasten:[1.6,1.0], treffer:[1.6,2.2,1.0], baue(g,k){ /* 4 Funkgerät auf einem Tischchen */
      box(g,1.4,.06,.8,PLATTE,0,.85,0); [-1,1].forEach(v=>[-1,1].forEach(w=>box(g,.06,.82,.06,METALL2,v*.62,.41,w*.34)));
      box(g,.9,.5,.45,0x3a4a5a,0,1.13,-.05); box(g,.92,.06,.47,0x1a222c,0,1.4,-.05);
      box(g,.38,.2,.02,leucht(0x9ae0a0),-.18,1.22,.18); box(g,.3,.04,.02,0x1a222c,-.18,1.22,.19);
      flach(walze(g,.1,.06,0x222222,.25,1.17,.19)); flach(walze(g,.04,.08,0xe74c3c,.25,1.17,.2));
      for(let i=0;i<4;i++) box(g,.05,.04,.02,[0xf2c14e,0x2ecc71,0x9ad0f0,0xe74c3c][i],.08+i*.08,.98,.18);
      for(let i=0;i<4;i++) box(g,.3,.015,.02,0x222222,-.2,.94+i*.04,.18);  /* Lautsprecher */
      /* Antenne mit blinkender Spitze */
      walze(g,.018,.8,0x555555,.33,1.78,-.18); hell(ball(g,.045,blinker(k,0xe74c3c,1.1,0),.33,2.2,-.18));
      /* Tischmikrofon am Schwanenhals (keine Griff-Form) */
      walze(g,.11,.04,0x222222,-.48,.9,.18); walze(g,.015,.32,0x555555,-.48,1.06,.18); ball(g,.06,0x222222,-.46,1.25,.22,1,1.4,1); ball(g,.03,leucht(0x2ecc71),-.48,.93,.29);
      /* Headset liegt daneben */
      const hs=gruppe(g,.45,.9,.25); hs.rotation.x=-Math.PI/2; ring(hs,.13,.015,DUNKEL,0,0,0,Math.PI); [-1,1].forEach(w=>quer(walze(hs,.05,.04,DUNKEL,w*.13,0,0)));
      box(g,1.3,.04,.04,FBLAU,0,.8,.4); } },
  { x:-16.3, z:7.5, steh:[-14.3,7.5], r:.6, treffer:[1.2,1.8,1.2], baue(g){ /* 5 Fernglas auf einem Stativ, schaut zum Fenster */
      [0,2.1,4.2].forEach(a=>strich(g,[0,1.2,0],[Math.cos(a)*.48,0,Math.sin(a)*.48],.03,0xc8ccd4));
      [0,2.1,4.2].forEach(a=>ball(g,.04,0x222222,Math.cos(a)*.48,.03,Math.sin(a)*.48));
      walze(g,.05,.35,0xc8ccd4,0,1.3,0); box(g,.18,.1,.18,FBLAU,0,1.48,0);
      [-1,1].forEach(v=>{ quer(walze(g,.11,.56,0x1d3a6a,0,1.62,v*.13)); quer(walze(g,.14,.12,WEISS,-.3,1.62,v*.13)); quer(walze(g,.115,.04,WEISS,.12,1.62,v*.13));
        const gl=quer(walze(g,.115,.02,basis(0x9ad0f0),-.375,1.62,v*.13)); gl.castShadow=false;
        quer(walze(g,.065,.12,0x111111,.33,1.62,v*.12)); });
      box(g,.22,.08,.14,0xc8ccd4,.02,1.62,0); flach(walze(g,.04,.12,WEISS,.1,1.7,0)); } },
  { x:12.5, z:HINTEN, wand:'hinten', steh:[12.5,-11.3], kasten:[3.2,.8], treffer:[3.0,2.6,.8], trefferY:1.65, baue(g){ /* 6 Lotsen-Tafel */
      box(g,3.0,2.5,.1,0x8a6238,0,3.0,.06); FH.tafel(g,lotsenBild(),2.76,2.27,0,3.0,.12);
      box(g,2.8,.07,.2,0x8a6238,0,1.72,.16); box(g,.3,.06,.1,WEISS,-.8,1.78,.18); box(g,.2,.05,.06,GELB,-.4,1.77,.18); box(g,.42,.12,.16,0x3a3a40,.7,1.81,.16);
      ohneSchatten(g); } },
  { x:16.0, z:-5.0, dreh:-Math.PI/2, steh:[14.0,-5.0], r:.7, treffer:[1.6,3.2,1.2], baue(g,k){ /* 7 Wetterstation */
      box(g,.95,1.0,.6,0xc8ccd4,0,.5,0); box(g,1.0,.06,.65,0x6a7078,0,1.02,0); box(g,.95,.12,.6,0x6a7078,0,.06,0);
      schirm(g,wetterBild(),.72,.45,0,.66,.305);
      walze(g,.05,2.0,0x8a8f98,0,2.0,-.1);
      /* Thermometer am Mast */
      box(g,.16,.7,.06,WEISS,0,1.75,-.04); walze(g,.03,.5,0xe74c3c,0,1.72,-.0); ball(g,.05,0xe74c3c,0,1.44,0);
      /* Querarm: links drehende Windschalen (rot), rechts die Windfahne (blau) */
      box(g,1.2,.05,.05,0x555555,0,2.95,-.1);
      const sch=lebt(g,-.55,3.05,-.1); walze(sch,.025,.16,0x555555,0,-.04,0);
      for(let i=0;i<3;i++){ const a=i*2.094, arm=gruppe(sch,0,0,0); arm.rotation.y=a; box(arm,.32,.02,.02,0x555555,.16,.04,0); const sc=ball(arm,.08,0xe74c3c,.32,.04,0,1,1,.6); sc.rotation.y=Math.PI/2; }
      k.anim.push(t=>{ sch.rotation.y=t*4; });
      const fa=lebt(g,.55,3.08,-.1); walze(fa,.02,.16,0x555555,0,-.05,0); box(fa,.5,.03,.03,0x2e86c1,0,.03,0); kegel(fa,.06,.14,0x2e86c1,.3,.03,0).rotation.z=-Math.PI/2; box(fa,.03,.18,.14,0x2e86c1,-.24,.06,0);
      k.anim.push(t=>{ fa.rotation.y=Math.sin(t*.8)*.4; });
      ball(g,.06,0x555555,0,3.0,-.1); } },
  { x:-11.0, z:-8.0, steh:[-11.0,-6.0], r:.6, treffer:[1.2,1.6,1.2], baue(g,k){ /* 8 Kompass auf einer Säule */
      walze(g,.35,.08,0x4a2a10,0,.04,0); walze(g,.11,.9,0x555555,0,.5,0); walze(g,.56,.08,0x8a5a30,0,.96,0); walze(g,.58,.03,0x4a2a10,0,.92,0);
      const C=gruppe(g,0,1.06,0); C.rotation.x=.45;
      walze(C,.48,.1,GOLD,0,0,0); const f=new THREE.Mesh(new THREE.CircleGeometry(.42,40),new THREE.MeshLambertMaterial({map:kompassBild()})); f.rotation.x=-Math.PI/2; f.position.y=.052; C.add(f);
      const n=lebt(C,0,.07,0); const a=kegel(n,.05,.34,0xc0392b,0,0,-.17); a.rotation.x=-Math.PI/2; const b=kegel(n,.05,.34,0x2a3a5a,0,0,.17); b.rotation.x=Math.PI/2; ball(n,.03,0x222222,0,.01,0);
      k.anim.push(t=>{ n.rotation.y=Math.sin(t*.9)*.15+Math.sin(t*2.7)*.04; }); } },
  { x:6.5, z:-9.0, steh:[6.5,-6.9], kasten:[3.6,.9], treffer:[3.4,3.0,.9], baue(g,k){ /* 9 Vorfeld-Bildschirme: Gestell mit 6 Bildschirmen */
      [-1,1].forEach(v=>{ box(g,.12,2.95,.12,0x555c66,v*1.68,1.48,-.05); box(g,.16,.06,.8,0x555c66,v*1.68,.03,0); });
      box(g,3.3,.06,.08,0x555c66,0,.98,-.05); box(g,3.3,.08,.08,0x555c66,0,2.95,-.05);
      box(g,3.24,1.9,.1,0x16181c,0,1.95,0); schirm(g,vorfeldBild(),3.12,1.79,0,1.95,.056);
      box(g,3.2,.04,.04,0x2a2e36,0,1.95,.07); [-.53,.53].forEach(a=>box(g,.04,1.86,.04,0x2a2e36,a,1.95,.07));
      /* Ablage mit Bedienteil */
      box(g,1.4,.05,.4,PLATTE,0,1.02,.2); box(g,.7,.06,.26,0x2a2e36,-.2,1.07,.22); for(let i=0;i<4;i++) box(g,.06,.03,.06,[0x2ecc71,0xf2c14e,0x9ad0f0,0xe74c3c][i],.3+i*.1,1.06,.22);
      hell(ball(g,.05,blinker(k,0xff3020,1.0,.2,.6),1.45,2.98,.08)); } },
  { x:-11.0, z:4.5, steh:[-11.0,6.6], kasten:[2.0,1.2], treffer:[2.0,1.8,1.2], baue(g,k){ /* 10 Befeuerungs-Pult: Plan der Landebahn mit Lichtern, Schieberegler */
      box(g,1.8,.86,.9,KONSOLE,0,.43,0); box(g,1.2,.6,.03,KONSOLE2,0,.43,.46); box(g,1.86,.06,.96,PLATTE,0,.88,0);
      const P=gruppe(g,0,.9,.42); P.rotation.x=-.7;            /* steil, damit man den Plan von vorn gut sieht */
      box(P,1.8,1.0,.08,0x1a2230,0,.5,0); box(P,1.84,1.04,.05,0x6a7280,0,.5,-.03);
      /* Landebahn */
      box(P,.86,.24,.02,0x6a6e76,-.03,.64,.05); for(let i=0;i<5;i++) box(P,.08,.016,.01,WEISS,-.34+i*.16,.64,.065);
      /* Randlichter blinken abwechselnd, Schwelle grün, Ende rot, Rollweg blau */
      const randA=blinker(k,0xfff0a0,.9,0,.65), randB=blinker(k,0xfff0a0,.9,.5,.65), gruen=blinker(k,0x40ff60,.7,.2,.7), rot=blinker(k,0xff3020,.7,.6,.7), blau=leucht(0x4a9aff);
      for(let i=0;i<6;i++) [-1,1].forEach(w=>hell(ball(P,.045,i%2?randA:randB,-.42+i*.156,.64+w*.15,.07)));
      for(let i=0;i<3;i++){ hell(ball(P,.04,gruen,-.47,.56+i*.08,.07)); hell(ball(P,.04,rot,.44,.56+i*.08,.07)); }
      box(P,.76,.08,.02,0x4a4e56,-.02,.3,.05); for(let i=0;i<5;i++) hell(ball(P,.04,blau,-.34+i*.16,.22,.07));
      /* Anflug-Lichter vor der Bahn: leuchten nacheinander auf */
      const lauf=[0,1,2,3,4].map(()=>mat(0xfff8e0,{emissive:0x000000}).clone());
      lauf.forEach((m,i)=>{ hell(ball(P,.05,m,-.84+i*.075,.64,.07)); });
      [-1,1].forEach(w=>hell(ball(P,.04,lauf[2],-.69,.64+w*.11,.07)));
      k.anim.push(t=>{ const n=Math.floor(t*7)%7; lauf.forEach((m,i)=>m.emissive.setHex(i===n?0xffffff:0x2a2a20)); });
      schein(P,'rgba(255,240,170,.5)',-.2,.64,.14,1.2);
      /* Schieberegler rechts, einer bewegt sich langsam */
      [.55,.65,.75].forEach((x,i)=>{ box(P,.025,.6,.01,0x050608,x,.55,.05); box(P,.09,.05,.05,WEISS,x,.4+i*.12,.08); });
      box(P,.025,.6,.01,0x050608,.85,.55,.05); const rg=lebt(P,.85,.55,.08); box(rg,.09,.05,.05,GELB,0,0,0);
      k.anim.push(t=>{ rg.position.y=.55+Math.sin(t*.6)*.2; });
      /* Knöpfe unten */
      for(let i=0;i<6;i++) box(P,.1,.07,.03,[0x2ecc71,0xf2c14e,0xe74c3c,0x9ad0f0,0x2ecc71,WEISS][i],-.6+i*.17,.12,.06);
      box(g,1.7,.04,.04,FBLAU,0,.82,.48); } }
];

return { titel:'Der Tower', breite:B, tiefe:T, oben:['14,20,32','28,38,54','62,76,98'], baue, gegenstaende, verstecke };
})();

/* Raum 5: Das Rollfeld. Draußen am Morgen auf dem Vorfeld: heller Betonboden, gelbe Linien, Rasenstreifen am Rand,
   in der Ferne das Terminal mit Fluggastbrücken, der Tower und weitere Flugzeuge.
   Gegenstände 1 bis 8 wie im 2D-Szenario, 9 und 10 sind neu.
   Ausgang: Das Flugzeug steht hinten quer (Nase nach rechts), die Tür zeigt zum Raum. Der Treppenwagen wartet davor,
   das Zahlenschloss steht auf einem Pfosten rechts am Fuß der Treppe. Beim Öffnen rollt die Treppe an die Tür,
   die Tür schwingt auf, die Figur steigt die Stufen hinauf und geht hinein. */
RAEUME3D.flughafen[4] = (function(){
const B=36, T=27;
const PX=1.7, PZ=-13.2, PG=.9;            /* Flugzeug: Mitte der Gruppe, Nase nach +x, Tür nach +z (zum Raum) */
const DX=PX+4.8*PG;                      /* Mitte der vorderen Tür (x 6.02) */
const SX=DX-.2, HH=1.8, LANG=HH*1.25;    /* Treppenwagen: Mitte, Höhe der Plattform, Länge der Stufen */
const ZF=-8.35, ZF0=-6.25;               /* Fuß der Treppe: angedockt und vorher (die Treppe ist noch nicht ganz da) */
const LX=SX+1.6, LZ=-6.3;                /* Pfosten mit dem Zahlenschloss rechts am Fuß der Treppe */
const ROT=FH.ROT, GELB=FH.GELB, ORANGE=FH.ORANGE, WEISS=FH.WEISS, SCHWARZ=FH.SCHWARZ, METALL=FH.METALL, METALL2=FH.METALL2, DUNKEL=FH.DUNKEL,
  BLAU=FH.BLAU, HELLBLAU=FH.HELLBLAU, GRUEN=FH.GRUEN, LAUB=FH.LAUB, LAUB2=FH.LAUB2, LAUB3=FH.LAUB3, FBLAU=FH.FBLAU, PAPPE=FH.PAPPE,
  HOLZ=FH.HOLZ, HOLZ2=FH.HOLZ2, ROSA=FH.ROSA, LILA=FH.LILA, HAUT=FH.HAUT, CREME=FH.CREME;
const NEBEL=0xf2e2cc, HELLGRAU=0xd8dce2, BETON=0xb4b6b8, ULD=0xb0b8c0;
const FEN=mat(0x24385a,{emissive:0x0a1424});
const ohneSchatten=g=>{ g.traverse(m=>{ m.castShadow=false; }); return g; };
const flach=(par,w,t,tex,x,y,z)=>{ const m=new THREE.Mesh(new THREE.PlaneGeometry(w,t),new THREE.MeshLambertMaterial({map:tex})); m.rotation.x=-Math.PI/2; m.position.set(x,y,z); m.receiveShadow=true; par.add(m); return m; };
const kachel=(tex,x,y)=>{ tex.wrapS=tex.wrapT=THREE.RepeatWrapping; tex.repeat.set(x,y); return tex; };
let GLANZ=null;
const glanz=(par,x,y,z,gr,farbe)=>{ GLANZ=GLANZ||leuchtBild('rgba(255,236,170,.95)'); const s=new THREE.Sprite(new THREE.SpriteMaterial({map:GLANZ,color:farbe===undefined?0xffffff:farbe,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending})); s.position.set(x,y,z); s.scale.set(gr,gr,1); par.add(s); return s; };
/* Rad: Reifen mit Felge, Achse quer (entlang z) */
const rad=(g,r,b,x,y,z)=>{ walze(g,r,b,SCHWARZ,x,y,z).rotation.x=Math.PI/2; walze(g,r*.5,b+.02,METALL,x,y,z).rotation.x=Math.PI/2; };
/* Betonplatten des Vorfelds (2 x 2 Platten je Kachel) */
const betonBild=()=>bild(256,256,c=>{ c.fillStyle='#7c7e84'; c.fillRect(0,0,256,256);
  for(let r=0;r<2;r++) for(let s=0;s<2;s++){ const v=Math.floor(zufall()*12)-6; c.fillStyle='rgb('+(178+v)+','+(180+v)+','+(182+v)+')'; c.fillRect(s*128+2,r*128+2,124,124); }
  for(let i=0;i<900;i++){ c.fillStyle=i%3?'rgba(120,122,128,.25)':'rgba(240,240,244,.3)'; c.fillRect(zufall()*254,zufall()*254,2,2); } });

/* ---------- Morgenhimmel, Sonne, Wolken, Boden, Rasen, Linien ---------- */
function grund(k){
  const sc=FH.freiluft(k,{ himmelLicht:0xeef6ff, grund:0x6a6a62, staerke:.86, sonne:0xfff0d4, sonneStaerke:.6, boden:false });
  sc.fog=new THREE.Fog(NEBEL,42,112);
  const himmel=bild(8,512,g=>{ const v=g.createLinearGradient(0,0,0,512); v.addColorStop(0,'#3f86d0'); v.addColorStop(.24,'#78b4e6'); v.addColorStop(.42,'#bcdcf2'); v.addColorStop(.48,'#f6dcc0'); v.addColorStop(.52,'#f8e4cc'); v.addColorStop(1,'#efe6d8'); g.fillStyle=v; g.fillRect(0,0,8,512); });
  sc.add(new THREE.Mesh(new THREE.SphereGeometry(88,24,18),basis(0xffffff,{map:himmel,side:THREE.BackSide,fog:false})));
  /* Morgensonne tief hinten links */
  const sonne=ball(sc,4.2,basis(0xfff2c8,{fog:false}),-50,11,-62,1,1,.3); sonne.castShadow=false; sonne.lookAt(0,11,0);
  const ss=schein(sc,'rgba(255,214,140,.85)',-48,11,-59,30); ss.material.fog=false;
  const wolke=leuchtBild('rgba(255,255,255,.95)');
  [[-34,17,-64,24],[-4,22,-70,20],[30,16,-62,26],[62,20,-24,20],[-64,18,-10,22],[60,15,26,24],[-30,21,60,22],[24,17,64,26]].forEach(([x,y,z,w],i)=>{
    const s=new THREE.Sprite(new THREE.SpriteMaterial({map:wolke,transparent:true,depthWrite:false,opacity:.8,fog:false})); s.position.set(x,y,z); s.scale.set(w,w*.24,1); sc.add(s); k.anim.push(t=>{ s.position.x=x+Math.sin(t*.05+i*2)*5; }); });
  /* Boden: Asphalt weit ringsum, heller Beton auf dem Vorfeld, Rasenstreifen am Rand */
  flach(sc,280,280,kachel(FH.kornBild('#55575d',['rgba(210,210,214,.22)','rgba(25,25,30,.35)','rgba(120,120,126,.3)']),280/7,280/7),0,-.02,0);
  flach(sc,38,34.5,kachel(betonBild(),3.8,3.45),0,0,-2.75);
  flach(sc,120,24,kachel(betonBild(),12,2.4),-20,0,-32);
  const rasen=()=>kachel(FH.kornBild('#6c9a46',['rgba(176,214,96,.5)','rgba(50,90,28,.42)','rgba(130,110,60,.2)'],true),2,6);
  flach(sc,6,40,rasen(),-22,.004,0); flach(sc,6,40,rasen(),22,.004,0); const fr=flach(sc,50,5.5,kachel(FH.kornBild('#6c9a46',['rgba(176,214,96,.5)','rgba(50,90,28,.42)'],true),10,1),0,.004,17.25); fr.receiveShadow=true;
  /* blaue Randlichter am Rasen */
  const L=[];
  for(let z=-19;z<=19;z+=3.2){ L.push([-18.85,.12,z,.09,.09,.09,0x2a6aff]); L.push([18.85,.12,z,.09,.09,.09,0x2a6aff]); }
  for(let x=-17.6;x<=17.6;x+=3.2) L.push([x,.12,14.65,.09,.09,.09,0x2a6aff]);
  FH.viele(sc,GEO.sph,L).material=basis(0xffffff);
  /* Linien: gelbe Rollbahn-Mittellinie unter dem Flugzeug mit Stopp-Balken, Fahrweg vorn (Ränder und Mittelstriche),
     Parkfeld des Tankwagens, weiße Streifen als Laufweg zur Treppe */
  const m=gruppe(sc,0,0,0), li=(w,t,x,z,c)=>box(m,w,.01,t,c===undefined?GELB:c,x,.007,z);
  li(38,.16,0,PZ); li(.16,2.2,PX+7.0*PG,PZ); li(35.4,.14,0,9.35); li(35.4,.14,0,13.0);
  for(let x=-17;x<17.5;x+=2.6) li(1.3,.12,x,11.15);
  /* Abstellfläche für Geräte vorn links: gelber Rahmen mit schrägen Streifen */
  [[-6,6.1,6.2,.12],[-6,8.9,6.2,.12],[-9.05,7.5,.12,2.9],[-2.95,7.5,.12,2.9]].forEach(([x,z,w,t])=>li(w,t,x,z));
  for(let x=-8.6;x<-3.2;x+=.9){ const q=li(1.4,.1,x+.3,7.5); q.rotation.y=.8; }
  /* rot-weiße Sicherheitslinie quer über das Vorfeld */
  for(let x=-17.4;x<17.5;x+=1.2) li(.6,.12,x,-.6,(Math.round((x+17.4)/1.2))%2?0xf2f2ee:0xd8322a);
  /* Standnummer B7 groß auf dem Boden */
  const nr=bild(256,128,c=>{ c.fillStyle='#f2c14e'; c.font='700 112px Andika, Arial, sans-serif'; c.textAlign='center'; c.textBaseline='middle'; c.fillText('B7',128,68); });
  const nm=new THREE.Mesh(new THREE.PlaneGeometry(2.8,1.4),new THREE.MeshLambertMaterial({map:nr,transparent:true,depthWrite:false})); nm.rotation.x=-Math.PI/2; nm.position.set(-1.0,.012,2.2); sc.add(nm);
  [[12.8,.45,7.2,.12],[12.8,3.55,7.2,.12],[9.2,2.0,.12,3.2],[16.4,2.0,.12,3.2]].forEach(([x,z,w,t])=>li(w,t,x,z));
  for(let z=-4.6;z<6;z+=1.05) li(1.9,.42,SX,z,0xf2f2ee);
  ohneSchatten(m); verschmelze(m);
}

/* ---------- In der Ferne: Terminal mit Fluggastbrücken, Tower, Halle, Lichtmasten, Bäume ---------- */
function ferne(k){
  const sc=k.scene, g=gruppe(sc,0,0,0), TZ=-44;
  /* Terminal: lang, hell, blaues Band, Glasfront */
  box(g,96,8,10,0xdfe3e8,-28,4,TZ); box(g,97,.7,11,0x9aa3ad,-28,8.35,TZ); box(g,96,.5,.12,FBLAU,-28,7.2,TZ+5.04);
  box(g,14,4,8,0xd0d6de,-28,10.6,TZ-1); box(g,14.4,.4,8.4,0x9aa3ad,-28,12.7,TZ-1);
  const glas=bild(128,128,c=>{ c.fillStyle='#e6eaee'; c.fillRect(0,0,128,128); c.fillStyle='#7aaed4'; c.fillRect(6,10,116,100); c.fillStyle='rgba(255,255,255,.35)'; c.fillRect(10,14,30,90);
    c.fillStyle='#e6eaee'; c.fillRect(62,10,4,100); c.fillRect(6,58,116,4); });
  const front=new THREE.Mesh(new THREE.PlaneGeometry(96,5.2),new THREE.MeshLambertMaterial({map:kachel(glas,32,1)})); front.position.set(-28,3.4,TZ+5.03); sc.add(front);
  /* Fluggastbrücken: Rotunde am Terminal, Gang, Kopf an der Flugzeugtür, Stütze mit Rädern */
  const BR=[-50,-26,22];
  BR.forEach(x=>{ walze(g,1.3,4.6,0xc8ccd2,x,2.3,TZ+6.2); box(g,1.7,2,7.4,0xc8ccd2,x,4.4,TZ+10.2); box(g,1.72,.25,7.42,0x9aa3ad,x,5.5,TZ+10.2);
    box(g,2.6,2.6,2.4,0xb8bec6,x+.4,4.4,TZ+14.4); box(g,.3,2.1,1.6,0x3a3e46,x+1.75,4.3,TZ+14.4);
    walze(g,.22,3.2,METALL2,x,1.6,TZ+12.8); box(g,2.2,.5,.9,DUNKEL,x,.35,TZ+12.8); });
  /* Tower rechts hinten: Schaft, Kanzel aus Glas, Dach, Antenne */
  walze(g,1.8,22,0xe8e4dc,40,11,-42); rohr(g,3.3,2.4,1.4,0xd8dce0,40,22.6,-42,16); rohr(g,3.7,3.4,2.4,mat(0x6a9ac0,{emissive:0x0a1a2a}),40,24.5,-42,16);
  rohr(g,2.2,3.9,.7,0x9aa3ad,40,26,-42,16); walze(g,.1,3,METALL2,40,28.6,-42); walze(g,4.2,.3,FBLAU,40,21.8,-42);
  /* Halle rechts mit runden Dach */
  box(g,22,8,16,0xc8ccd2,58,4,-14); const dach=walze(g,8,22.2,0x9aa3ad,58,8,-14); dach.rotation.z=Math.PI/2; dach.scale.set(4.2,22.2,8);
  box(g,18,6.5,.1,0x8a96a4,58,3.3,-5.98);
  /* Lichtmasten am Rand */
  [[-21.5,-17],[21.5,-17],[-21.5,17]].forEach(([x,z])=>{ walze(g,.22,15,METALL2,x,7.5,z); box(g,2.4,1.0,.4,DUNKEL,x,15.2,z); box(g,2.2,.8,.06,basis(0xfff8dc),x,15.2,z+(z<0?.22:-.22)); });
  /* Baumreihen weit hinten und an den Seiten */
  const K=[], S=[];
  for(let x=-52;x<=52;x+=5.5){ const z=-60+(zufall()-.5)*3; K.push([x,3.4,z,2.4,2.2,2.4,[0x4a7a3a,0x5a8a40,0x3e6a34][Math.floor(zufall()*3)]]); S.push([x,1.2,z,.25,2.4,.25,0x5a4030]); }
  for(let z=-36;z<=50;z+=6) [-58,58].forEach(x=>{ const xx=x+(zufall()-.5)*3; K.push([xx,3.4,z,2.4,2.2,2.4,[0x4a7a3a,0x5a8a40,0x3e6a34][Math.floor(zufall()*3)]]); S.push([xx,1.2,z,.25,2.4,.25,0x5a4030]); });
  for(let x=-56;x<=56;x+=5){ const z=27+(zufall()-.5)*3; K.push([x,3.4,z,2.4,2.2,2.4,[0x4a7a3a,0x5a8a40,0x3e6a34][Math.floor(zufall()*3)]]); S.push([x,1.2,z,.25,2.4,.25,0x5a4030]); }
  FH.viele(sc,GEO.sph,K); FH.viele(sc,GEO.cyl,S);
  /* Zaun hinter dem vorderen Rasen und eine Halle rechts vorn */
  const ZP=[]; for(let x=-44;x<=44;x+=2.5) ZP.push([x,1.1,21.5,.07,2.2,.07,0x8a9096]); FH.viele(sc,GEO.cyl,ZP);
  [.5,1.3,2.1].forEach(y=>box(g,88,.04,.04,0x9aa0a6,0,y,21.5));
  box(g,20,7,12,0xc8ccd2,30,3.5,33); const hd=walze(g,1,1,0x9aa3ad,30,7,33); hd.rotation.z=Math.PI/2; hd.scale.set(3.6,20.2,6); box(g,16,5.5,.1,0x8a96a4,30,2.8,26.95);
  box(g,14,5,9,0xd8d2c4,-32,2.5,31); box(g,14.4,.4,9.4,0x9a5a40,-32,5.2,31);
  ohneSchatten(g); verschmelze(g);
  /* Flugzeuge an den Fluggastbrücken (klein, ohne Bewegung): Nase zum Terminal */
  [[-52,0xd83a2a,0xf2c14e],[-28,0x3a9a4a,0x9ad87a],[20,ORANGE,0xf6d070]].forEach(([x,f,s])=>{ const p=FH.flugzeug(sc,x,TZ+14.4+2.64,Math.PI/2,{ gr:.55, farbe:f, streifen:s });
    p.fans.forEach(q=>{ q.userData.lebendig=false; }); p.tuer.userData.lebendig=false; ohneSchatten(p.g); verschmelze(p.g); });
  /* Ein Flugzeug startet immer wieder weit hinten auf der Startbahn */
  const st=FH.flugzeug(sc,0,-66,0,{ gr:.5, farbe:FBLAU }); st.fans.forEach(q=>{ q.userData.lebendig=false; }); st.tuer.userData.lebendig=false; ohneSchatten(st.g); verschmelze(st.g);
  k.anim.push(t=>{ const u=(t*.035+.3)%1, x=-48+u*96, h=Math.max(0,x-4)*.26; st.g.position.set(x,h,-66); st.g.rotation.z=h>0?.18:0; st.g.visible=u<.98; st.lichter(true,t); });
}

/* ---------- Ausgang: Flugzeug quer hinten, Treppenwagen, Pfosten mit Zahlenschloss ---------- */
function stufenHoehe(u){
  const P=[[-1.15,0],[-.95,.4],[-.62,.4],[-.5,.8],[.95,.8],[LANG,HH]];
  if(u<=P[0][0]) return 0; if(u>=LANG) return HH;
  for(let i=1;i<P.length;i++) if(u<=P[i][0]){ const a=P[i-1], b=P[i]; return a[1]+(b[1]-a[1])*(u-a[0])/(b[0]-a[0]); }
  return HH;
}
function flugzeugAusgang(k){
  const sc=k.scene, p=FH.flugzeug(sc,PX,PZ,0,{ gr:PG });
  /* dunkle Öffnung hinter der vorderen Tür (nur sichtbar, wenn sie aufschwingt), mit warmem Licht oben */
  const off=gruppe(p.g,0,0,0); box(off,.96,1.84,.04,0x2a2630,4.8,2.95,1.615); box(off,.7,.06,.03,basis(0xffe8b0),4.8,3.78,1.64); verschmelze(off); off.visible=false;
  /* offene Frachtluke für das Förderband (hinter dem Flügel) */
  const lx=(-5.4-PX)/PG, fl=gruppe(p.g,0,0,0);
  box(fl,1.4,.9,.06,0x2a2a32,lx,1.88,1.4); box(fl,1.4,.06,.92,0xe4e8ee,lx,2.38,1.78); box(fl,1.44,.06,.06,METALL2,lx,1.42,1.42); verschmelze(fl);
  /* Treppenwagen mit Trittstufe davor: wartet noch ein Stück vor dem Flugzeug */
  const tw=FH.treppenwagen(sc,SX,ZF0,Math.PI/2,HH,FBLAU); box(tw,.5,.4,1.3,0xb8bec8,-.85,.2,0); box(tw,.52,.04,1.32,GELB,-.85,.41,0); verschmelze(tw);
  /* Pfosten mit Zahlenschloss: gelb-schwarz gestreift, weiße Tafel, blaues Dach */
  const post=gruppe(sc,LX,0,LZ); box(post,.5,.08,.5,DUNKEL,0,.04,0); box(post,.16,1.05,.16,GELB,0,.58,0); [.3,.62].forEach(y=>box(post,.17,.14,.17,SCHWARZ,0,y,0));
  box(post,1.05,.88,.14,WEISS,0,1.42,0); box(post,1.1,.08,.2,FBLAU,0,1.9,0); verschmelze(post);
  const schloss=FH.zahlenschloss(sc,LX,1.4,LZ+.16); schloss.scale.setScalar(1.05); verschmelze(schloss);
  k.kreis(LX,LZ,.32);
  let tuer=null;
  tuer=ausgang(k,{ steh:[SX-.1,-4.55], durch:[DX,-12.45], hoch:HH, losNach:1.7, warte:.5,
    treffer:{ x:SX+.5, y:2.2, z:-8.6, b:3.8, h:4.4, t:6.8 }, name:'Flugzeugtür', einfach:'Tür vom Flugzeug',
    schildOben:[SX,4.8,-8.2], glanz:[LX,1.45,LZ+.45], blick:{ pitch:.42, zoom:1.0, hoehe:.5 },
    bewege:(a,t)=>{
      const s=Math.min(1,a/.7), e=s*s*(3-2*s); tw.position.z=ZF0+(ZF-ZF0)*e;          /* Treppe rollt an die Tür */
      const d=Math.max(0,Math.min(1,(a-.7)/.25)); p.tuer.rotation.y=1.7*d; off.visible=d>.01;  /* dann schwingt die Tür auf */
      schloss.visible=!(tuer && tuer.offen); p.lichter(true,t);
      /* die Figur steigt Stufe für Stufe hinauf */
      const f=k.figur(); if(a>0 && f && Math.abs(f.position.x-SX)<1.1 && f.position.z<ZF+1.4){ const u=ZF-f.position.z; f.position.y=stufenHoehe(u);
        /* auf der Plattform duckt sich die Figur (passt durch die Türöffnung), hinter der Türschwelle verschwindet sie im Flugzeug */
        f.scale.setScalar(u>LANG?Math.max(.78,1-(u-LANG)*.3):1); f.visible=f.position.z>-11.9; }
    } });
  /* Triebwerksschaufeln drehen langsam */
  k.anim.push((t,dt)=>p.fans.forEach(f=>{ f.rotation.x+=dt*1.4; }));
  /* Hindernisse: Rumpf, vorderer Flügel (Kreise entlang der Mittellinie), Triebwerk, Treppe (vorher und angedockt) */
  k.kasten(PX+(-13.4+9.1)/2*PG,PZ,22.5*PG,3.2*PG);
  const w0=[PX+.03*PG,PZ+1.11*PG], w1=[PX-3.23*PG,PZ+9.29*PG];
  for(let i=0;i<=6;i++){ const u=i/6; k.kreis(w0[0]+(w1[0]-w0[0])*u,w0[1]+(w1[1]-w0[1])*u,1.3); }
  k.kasten(PX+.45*PG,PZ+4.4*PG,2.9*PG,1.65*PG);
  k.kasten(SX,(ZF0+1.1+ZF-LANG-1.2)/2,1.9,(ZF0+1.1)-(ZF-LANG-1.2));
  return tuer;
}

/* ---------- Geräte am Rand: Frachtcontainer, Container-Anhänger, Flugzeugschlepper, Bodenstromgerät ---------- */
function container(g,x,y,z){ box(g,1.5,1.5,1.5,ULD,x,y+.75,z); const sr=box(g,.62,1.05,1.5,ULD,x+.98,y+.98,z); sr.rotation.z=.48; box(g,.04,1.3,1.3,0x8a929c,x-.76,y+.75,z);
  [.4,.8,1.2].forEach(h=>box(g,1.52,.05,1.52,0x9aa2ac,x,y+h,z)); box(g,1.2,.9,.04,0x5a7a9a,x,y+.75,z+.76); }
function dolly(g,x,z,l){ box(g,l,.12,1.7,METALL2,x,.42,z); [-1,1].forEach(a=>[-1,1].forEach(v=>rad(g,.2,.14,x+a*(l/2-.35),.2,z+v*.72))); strich(g,[x+l/2,.35,z],[x+l/2+.9,.22,z],.04,DUNKEL); }
function geraete(k){
  const sc=k.scene, g=gruppe(sc,0,0,0);
  /* zwei Frachtcontainer auf einem Anhänger hinten links */
  dolly(g,-16.4,-12.3,3.6); container(g,-17.4,.48,-12.3); container(g,-15.6,.48,-12.3); k.kasten(-16.2,-12.3,4.6,1.8);
  /* Anhänger mit einem Container vorn rechts */
  dolly(g,15.4,10.6,2.0); container(g,15.1,.48,10.6); k.kasten(15.6,10.6,2.8,1.8);
  /* Flugzeugschlepper vorn links: flach, breit, gelb, kleine Kabine */
  const s=gruppe(g,-16.6,0,10.0); s.rotation.y=-Math.PI/2;
  box(s,3.0,.6,1.7,GELB,0,.65,0); box(s,3.04,.12,1.74,DUNKEL,0,.98,0); [-1,1].forEach(a=>[-1,1].forEach(v=>rad(s,.36,.3,a*1.0,.36,v*.86)));
  box(s,.9,.8,1.1,GELB,-.9,1.4,0); box(s,.7,.5,.04,FEN,-.9,1.5,.56); box(s,.04,.5,.9,FEN,-.44,1.5,0); box(s,1.0,.08,1.2,DUNKEL,-.9,1.84,0); ball(s,.1,ORANGE,-.9,1.95,0);
  box(s,.2,.3,1.6,DUNKEL,1.55,.55,0); [-1,1].forEach(v=>ball(s,.08,basis(0xfff6c0),1.52,.85,v*.6));
  k.kasten(-16.6,10.0,1.9,3.3);
  /* Bodenstromgerät an der Nase mit Kabel */
  const GX=10.9, GZ=-11.0;
  box(g,1.3,.8,.8,HELLGRAU,GX,.75,GZ); box(g,1.32,.1,.82,FBLAU,GX,1.1,GZ); [-1,1].forEach(a=>rad(g,.18,.12,GX+a*.45,.18,GZ+.42)); box(g,.4,.3,.04,0x3a4a5a,GX,.8,GZ+.41);
  strich(g,[GX-.6,.9,GZ],[GX-1.2,.06,GZ-.4],.04,SCHWARZ); strich(g,[GX-1.2,.06,GZ-.4],[8.7,1.4,-12.6],.04,SCHWARZ);
  k.kasten(GX,GZ,1.4,.95);
  /* gelbe Bremsklötze an Bug- und Hauptfahrwerk */
  [[PX+6.4*PG,PZ+.5],[PX-1.2*PG-.6,PZ+1.17+.45],[PX-1.2*PG+.6,PZ+1.17+.45]].forEach(([x,z])=>{ const b=box(g,.5,.22,.3,GELB,x,.11,z); b.rotation.x=.3; box(g,.52,.04,.32,SCHWARZ,x,.24,z); });
  /* Reihe leerer Gepäckkarren am linken Rand (flach, ohne Dach, ohne Koffer) */
  for(let i=0;i<3;i++){ const q=gruppe(g,-17.0,0,2.7+i*2.15); q.rotation.y=Math.PI/2; box(q,1.9,.1,1.2,METALL2,0,.45,0); box(q,1.9,.25,.05,METALL2,0,.6,-.58); box(q,.05,.5,1.2,METALL2,-.93,.7,0);
    [-1,1].forEach(a=>[-1,1].forEach(v=>rad(q,.16,.12,a*.7,.16,v*.5))); strich(q,[.95,.38,0],[1.25,.3,0],.03,DUNKEL); }
  k.kasten(-17.0,4.85,1.4,6.6);
  /* zwei leere Gerätewagen auf der Abstellfläche vorn links */
  [-7.5,-4.5].forEach(x=>{ box(g,2.2,.12,1.4,0x7a828c,x,.42,7.5); [-1,1].forEach(a=>[-1,1].forEach(v=>rad(g,.18,.12,x+a*.8,.18,7.5+v*.6))); box(g,2.2,.3,.06,0x7a828c,x,.62,6.83); });
  k.kasten(-6.0,7.5,5.6,1.6);
  FH.sparsam(g);
}

/* ---------- Leben: Einweiserin, Pilot, Ladearbeiter, Gepäckschlepper mit Anhängern, Vögel ---------- */
function leben(k){
  const sc=k.scene;
  /* Einweiserin mit Warnweste und Gehörschutz winkt mit zwei runden Kellen */
  const e=FH.personal(k,sc,10.6,-7.2,-2.0,{ ohren:true, ruhig:true, haar:0x6a3a1a });
  const stab=basis(0xff9a30);
  [[e.armL,-1],[e.armR,1]].forEach(([arm,v])=>{ const q=gruppe(arm,0,0,0); walze(q,.045,.16,DUNKEL,v*.17,-.7,.02); walze(q,.04,.55,stab,v*.17,-1.05,.02); ball(q,.04,stab,v*.17,-1.33,.02); });
  k.anim.push(t=>{ const a=2.25+Math.sin(t*3)*.5; e.armR.rotation.z=a; e.armL.rotation.z=-a; e.kopf.rotation.y=Math.sin(t*.7)*.2; });
  k.kreis(10.6,-7.2,.45);
  /* Pilot steht neben der Treppe und winkt */
  FH.pilot(k,sc,4.1,-6.5,.3,{ winkt:true, phase:2, haar:0x3a2410 }); k.kreis(4.1,-6.5,.45);
  /* Ladearbeiter mit rotem Gehörschutz hebt einen Koffer aufs Förderband */
  const a=FH.personal(k,sc,-7.4,-8.4,Math.PI/2,{ ohren:ROT, ruhig:true, haar:0xd8a040, haut:0xd89868 });
  const kf=FH.kofferFlach(a.rumpf,0,.95,.5,Math.PI/2,0x6a3a9a,.75); verschmelze(kf);
  k.anim.push(t=>{ const h=Math.sin(t*1.6)*.12; a.armL.rotation.x=a.armR.rotation.x=-1.05+h; a.rumpf.position.y=Math.max(0,h*.4); a.kopf.rotation.y=Math.sin(t*.5)*.25; });
  k.kreis(-7.4,-8.4,.45);
  /* Gepäckschlepper mit zwei Anhängern fährt auf dem Fahrweg vorn eine Runde */
  const weg=[[-12,12.3],[9,12.3],[10.8,11.15],[9,10.0],[-12,10.0],[-13.8,11.15]];
  let ges=0; weg.forEach((p,i)=>{ const q=weg[(i+1)%weg.length]; ges+=Math.hypot(q[0]-p[0],q[1]-p[1]); });
  const zug=gruppe(sc,0,0,0); zug.userData.lebendig=true;
  const sl=gruppe(zug,0,0,0);
  box(sl,1.7,.55,1.15,ORANGE,0,.55,0); box(sl,.6,.3,1.05,ORANGE,.55,.97,0); box(sl,1.74,.1,1.19,DUNKEL,0,.3,0); [-1,1].forEach(a=>[-1,1].forEach(v=>rad(sl,.26,.2,a*.55,.26,v*.58)));
  box(sl,.4,.1,.5,DUNKEL,-.25,.88,0); box(sl,.08,.45,.5,DUNKEL,-.48,1.1,0); [-1,1].forEach(a=>[-1,1].forEach(v=>walze(sl,.03,1.1,METALL2,a*.4-.1,1.4,v*.5))); box(sl,1.0,.06,1.15,WEISS,-.1,1.97,0); ball(sl,.09,ORANGE,-.1,2.06,0);
  rohr(sl,.2,.24,.5,FH.WESTE,-.25,1.2,0,10); ball(sl,.17,HAUT,-.25,1.6,0); ball(sl,.18,0x2a3a5a,-.27,1.66,0,1,.6,1); ring(sl,.15,.03,DUNKEL,.05,1.15,0).rotation.y=Math.PI/2;
  [-1,1].forEach(v=>ball(sl,.06,basis(0xfff6c0),.86,.62,v*.4));
  sl.scale.setScalar(.85); verschmelze(sl); laeufer(k,sl,weg,2.0,6,0);
  [0,1].forEach(i=>{ const h=gruppe(zug,0,0,0); box(h,1.7,.1,1.15,METALL2,0,.42,0); [-1,1].forEach(a=>[-1,1].forEach(v=>rad(h,.18,.14,a*.55,.18,v*.5))); strich(h,[.85,.4,0],[1.25,.3,0],.035,DUNKEL);
    FH.karton(h,-.4,.47,-.2,.6,.5,.5,.1+i*.3); FH.karton(h,.35,.47,.2,.55,.45,.5,-.2); if(i===0) FH.karton(h,-.1,.97,0,.5,.4,.45,.3);
    h.scale.setScalar(.75); verschmelze(h); laeufer(k,h,weg,2.0,ges+6-1.75*(i+1),0); });
  /* Vögel fliegen Kreise über dem Vorfeld */
  [[-6,8,2,6,.35,0],[8,9.5,-4,5,.45,2],[-14,7,-2,4,.4,4],[14,10,6,6,.3,1]].forEach(([x,y,z,r,sp,ph])=>{ const v=FH.vogel(sc,x,y,z,0,0xeceef2,0xffffff); v.g.scale.setScalar(1.3); v.fluegel.forEach(f=>{ f.userData.lebendig=true; }); verschmelze(v.g);
    k.anim.push(t=>{ const u=t*sp+ph; v.g.position.set(x+Math.cos(u)*r,y+Math.sin(u*2.3)*.4,z+Math.sin(u)*r); v.g.rotation.y=Math.atan2(-Math.cos(u),-Math.sin(u)); const w=Math.sin(t*8+ph)*.8; v.fluegel[0].rotation.x=w; v.fluegel[1].rotation.x=-w; }); });
}

/* ---------- Gegenstände ---------- */
/* 1 Gate-Schild: gelbes Schild auf zwei Pfosten, schwarze Schrift Gate B7 und Pfeil */
function gateSchild(g){
  const t=bild(360,200,c=>{ c.fillStyle='#f2c14e'; c.fillRect(0,0,360,200); c.strokeStyle='#1c1814'; c.lineWidth=10; c.strokeRect(5,5,350,190);
    c.fillStyle='#1c1814'; c.textAlign='left'; c.textBaseline='middle'; c.font='700 40px Andika, Arial, sans-serif'; c.fillText('Gate',30,50);
    c.font='700 104px Andika, Arial, sans-serif'; c.fillText('B7',26,132);
    c.beginPath(); c.moveTo(212,112); c.lineTo(278,112); c.lineTo(278,80); c.lineTo(334,130); c.lineTo(278,180); c.lineTo(278,148); c.lineTo(212,148); c.closePath(); c.fill(); });
  [-1,1].forEach(v=>{ box(g,.3,.06,.3,DUNKEL,v*.75,.03,0); walze(g,.06,2.7,METALL2,v*.75,1.35,-.02); });
  box(g,1.86,1.06,.08,SCHWARZ,0,2.15,-.02); FH.tafel(g,t,1.76,.96,0,2.15,.025);
  box(g,1.9,.08,.2,DUNKEL,0,2.72,0); box(g,1.5,.04,.1,basis(0xfff4c8),0,2.68,.08);
}
/* 2 Windsack: Mast mit rot-weißen Ringen, orange-weißer Sack flattert im Wind */
function windsack(g,k){
  rohr(g,.36,.46,.2,0x8c8884,0,.1,0,12); walze(g,.07,4.5,METALL,0,2.4,0); [1.2,2.2,3.2].forEach(y=>walze(g,.075,.4,ROT,0,y,0)); ball(g,.12,ROT,0,4.72,0);
  const kopf=gruppe(g,0,4.35,0); kopf.userData.lebendig=true;
  walze(kopf,.1,.22,DUNKEL,0,0,0); box(kopf,.5,.05,.05,METALL,.25,0,0);
  ring(kopf,.32,.035,METALL,.5,0,0).rotation.y=Math.PI/2;
  const teile=[]; let par=kopf;
  for(let i=0;i<5;i++){ const s=gruppe(par,i?.48:.5,0,0), r0=.31-i*.045, r1=r0-.045; rohr(s,r1,r0,.5,i%2?WEISS:ORANGE,.25,0,0,14,true).rotation.z=-Math.PI/2; teile.push(s); par=s; }
  k.anim.push(t=>{ kopf.rotation.y=Math.sin(t*.35)*.4; teile.forEach((s,i)=>{ s.rotation.y=Math.sin(t*5-i*.9)*.07*(i+1)*.6; s.rotation.z=-.03-.03*Math.sin(t*1.3+i*.5); }); });
}
/* 3 Gepäckwagen: Anhänger mit blauem Dach, eingerollte Planen, bunte Koffer darin, Deichsel */
function gepaeckwagen(g){
  box(g,3.0,.14,1.5,METALL2,0,.55,0); box(g,3.0,.04,1.42,0x9aa2ac,0,.63,0);
  [-1,1].forEach(a=>[-1,1].forEach(v=>{ rad(g,.26,.18,a*1.05,.26,v*.68); box(g,.08,1.4,.08,METALL2,a*1.44,1.32,v*.7); }));
  box(g,3.2,.1,1.7,FBLAU,0,2.06,0); box(g,3.22,.06,1.72,WEISS,0,1.98,0);
  [-1,1].forEach(v=>{ const p=walze(g,.1,2.9,0x3a6ab0,0,1.86,v*.74); p.rotation.z=Math.PI/2; });
  box(g,.06,1.3,1.4,0x3a6ab0,-1.45,1.3,0);
  FH.rollkoffer(g,-.95,.65,-.3,0,ROT,.95,false); FH.rollkoffer(g,-.35,.65,-.32,.1,0x2a8a5a,1.0,false); FH.rollkoffer(g,.95,.65,-.3,-.1,0x6a3a9a,.9,false);
  FH.kofferFlach(g,.3,.65,.25,0,GELB,.9); FH.kofferFlach(g,.25,.9,.2,.2,0xe87a3a,.8); FH.kofferFlach(g,-.75,.65,.3,0,BLAU,.85);
  strich(g,[1.5,.5,0],[2.3,.34,0],.045,DUNKEL); ring(g,.1,.03,DUNKEL,2.35,.34,0).rotation.x=Math.PI/2;
}
/* 4 Tankwagen: rote Kabine, großer silbern-weißer Tank mit roten Bändern, Laufsteg, Leiter, Schlauch mit runder Düse */
function tankwagen(g,k){
  const a=gruppe(g,0,0,0);
  box(a,5.9,.3,1.5,DUNKEL,0,.82,0);
  [-2.1,-1.2,2.2].forEach(x=>[-1,1].forEach(v=>{ rad(a,.46,.32,x,.46,v*.86); box(a,.95,.1,.4,SCHWARZ,x,.98,v*.86); }));
  /* Kabine */
  box(a,1.4,1.6,2.0,ROT,2.35,1.75,0); box(a,1.44,.12,2.04,0xa82418,2.35,2.6,0); box(a,.06,.72,1.72,FEN,3.06,2.05,0);
  [-1,1].forEach(v=>{ box(a,.7,.55,.04,FEN,2.45,2.08,v*1.01); ball(a,.1,basis(0xfff6c0),3.06,1.2,v*.7); }); box(a,.12,.3,2.0,DUNKEL,3.1,.9,0); ball(a,.12,ORANGE,2.35,2.75,0);
  /* Tank */
  const tk=walze(a,.95,4.0,0xe8ecf0,-.7,2.05,0); tk.rotation.z=Math.PI/2; [-2.7,1.3].forEach(x=>ball(a,.95,0xe8ecf0,x,2.05,0,.22,1,1));
  [-2.0,.6].forEach(x=>{ const b=walze(a,.97,.14,ROT,x,2.05,0); b.rotation.z=Math.PI/2; });
  [-1,1].forEach(v=>{ box(a,3.6,.55,.16,0xc8ccd4,-.7,1.2,v*.78); for(let i=0;i<3;i++) box(a,.03,.5,.17,0x8a9096,-2.1+i*1.2,1.2,v*.79); });
  /* Laufsteg mit Geländer und Leiter hinten */
  box(a,3.0,.05,.45,METALL2,-.7,3.02,0); [-2.2,-.7,.8].forEach(x=>strich(a,[x,3.02,.2],[x,3.5,.2],.025,GELB)); strich(a,[-2.2,3.5,.2],[.8,3.5,.2],.03,GELB);
  [-1,1].forEach(v=>strich(a,[-3.0,.95,v*.25],[-2.75,3.0,v*.25],.03,METALL)); for(let i=0;i<6;i++){ const u=i/5; strich(a,[-3.0+u*.25,1.1+u*1.7,-.25],[-3.0+u*.25,1.1+u*1.7,.25],.02,METALL); }
  verschmelze(a); a.userData.lebendig=true; if(k) k.verdecker(a,12.8,2.0,2.5);
  /* Schlauchtrommel hinten und Schlauch mit runder Düse (ohne Griff und Abzug) */
  [-.25,.25].forEach(z=>{ const s=walze(g,.42,.04,ROT,-2.75,1.05,z+.55); s.rotation.x=Math.PI/2; });
  const tr=walze(g,.28,.46,SCHWARZ,-2.75,1.05,.55); tr.rotation.x=Math.PI/2;
  strich(g,[-2.75,.8,.85],[-3.1,.08,1.15],.06,SCHWARZ); strich(g,[-3.1,.08,1.15],[-2.55,.08,1.22],.06,SCHWARZ);
  ball(g,.12,DUNKEL,-2.45,.12,1.22,1.2,1,1); ring(g,.09,.03,ROT,-2.35,.12,1.22).rotation.y=Math.PI/2;
  /* Schild mit blauem Tropfen */
  const tb=bild(128,96,c=>{ c.fillStyle='#ffffff'; c.fillRect(0,0,128,96); c.strokeStyle='#1d4e9a'; c.lineWidth=6; c.strokeRect(3,3,122,90);
    c.fillStyle='#2a78d0'; c.beginPath(); c.moveTo(64,14); c.quadraticCurveTo(92,50,88,62); c.arc(64,62,24,0,Math.PI); c.quadraticCurveTo(36,50,64,14); c.fill(); });
  FH.tafel(g,tb,.62,.46,-.7,1.22,.87);
}
/* 5 Lotsen-Kelle: Ständer mit Halter, zwei runde orange Kellen an Stielen */
function lotsenKelle(g){
  walze(g,.3,.06,DUNKEL,0,.03,0); walze(g,.05,1.0,METALL2,0,.55,0); rohr(g,.15,.1,.22,GELB,0,1.12,0,12); walze(g,.155,.04,DUNKEL,0,1.23,0);
  [-1,1].forEach(v=>{ const q=gruppe(g,v*.05,1.18,0); q.rotation.z=-v*.32;
    walze(q,.03,.5,HOLZ2,0,.25,0); walze(q,.035,.1,SCHWARZ,0,.04,0);
    const s=walze(q,.24,.035,ORANGE,0,.72,0); s.rotation.x=Math.PI/2; const m=walze(q,.1,.045,GELB,0,.72,0); m.rotation.x=Math.PI/2; ring(q,.24,.018,WEISS,0,.72,0); });
}
/* 6 Städte-Tafel: blaue Tafel auf zwei Beinen, drei weiße Zeilen mit Zielen */
function staedteTafel(g){
  const t=bild(400,300,c=>{ c.fillStyle='#2e6cb0'; c.fillRect(0,0,400,300); c.strokeStyle='#173a66'; c.lineWidth=10; c.strokeRect(5,5,390,290);
    c.fillStyle='#ffffff'; c.font='700 38px Andika, Arial, sans-serif'; c.textAlign='center'; c.textBaseline='middle'; c.fillText('Ziele',200,42);
    ['Rom','Paris','Oslo'].forEach((s,i)=>{ const y=78+i*70; c.fillStyle='#ffffff'; c.fillRect(24,y,352,54); c.fillStyle='#2e6cb0'; c.beginPath(); c.moveTo(40,y+12); c.lineTo(68,y+27); c.lineTo(40,y+42); c.closePath(); c.fill();
      c.font='700 36px Andika, Arial, sans-serif'; c.textAlign='left'; c.fillText(s,88,y+28); }); });
  [-1,1].forEach(v=>{ walze(g,.06,2.4,METALL2,v*.9,1.2,-.03); box(g,.32,.06,.32,DUNKEL,v*.9,.03,-.03); });
  box(g,2.12,1.56,.08,0x173a66,0,1.6,-.03); FH.tafel(g,t,2.0,1.46,0,1.6,.015);
}
/* 7 Flugzeug-Rad: großer Ersatzreifen aufrecht in einem Gestell */
function flugzeugRad(g){
  [-1,1].forEach(v=>{ box(g,1.7,.1,.12,METALL2,0,.05,v*.42); strich(g,[-.75,.08,v*.4],[0,1.0,v*.36],.05,0xd8322a); strich(g,[.75,.08,v*.4],[0,1.0,v*.36],.05,0xd8322a); });
  [-.75,.75].forEach(x=>box(g,.12,.1,.96,METALL2,x,.05,0));
  const ac=walze(g,.06,.86,METALL,0,1.0,0); ac.rotation.x=Math.PI/2;
  const rf=walze(g,.86,.44,SCHWARZ,0,1.0,0); rf.rotation.x=Math.PI/2;
  [-1,1].forEach(v=>{ ring(g,.7,.05,0x2a2a2e,0,1.0,v*.22); });
  const fe=walze(g,.5,.46,METALL,0,1.0,0); fe.rotation.x=Math.PI/2; const nb=walze(g,.18,.52,METALL2,0,1.0,0); nb.rotation.x=Math.PI/2;
  for(let i=0;i<6;i++){ const w=i*Math.PI/3; ball(g,.04,DUNKEL,Math.cos(w)*.32,1.0+Math.sin(w)*.32,.24); }
}
/* 8 Leitkegel: großer orange Kegel mit zwei weißen Leuchtstreifen */
function leitkegel(g){
  box(g,.72,.07,.72,ORANGE,0,.035,0); box(g,.74,.02,.74,DUNKEL,0,.075,0);
  const r=y=>.36-.3*(y-.08)/1.15;
  rohr(g,.06,.36,1.15,ORANGE,0,.08+.575,0,16);
  [.42,.8].forEach(y=>rohr(g,r(y+.08)+.012,r(y-.08)+.012,.16,WEISS,0,y,0,16));
  ball(g,.07,ORANGE,0,1.24,0);
}
/* 9 Gepäckförderwagen: kleines Fahrzeug mit schrägem Förderband, Koffer laufen hinauf zur Frachtluke */
function foerderwagen(g,k){
  box(g,3.5,.15,1.4,DUNKEL,-.3,.32,0); box(g,3.4,.42,1.5,GELB,-.3,.6,0); box(g,3.42,.06,1.52,WEISS,-.3,.82,0);
  [-1.5,.9].forEach(x=>[-1,1].forEach(v=>rad(g,.3,.22,x,.3,v*.72)));
  /* Fahrersitz hinten links mit Lenkrad */
  box(g,.45,.1,.45,DUNKEL,-1.6,.95,-.45); box(g,.08,.5,.45,DUNKEL,-1.85,1.2,-.45); box(g,.22,.4,.5,DUNKEL,-1.15,1.05,-.45);
  ring(g,.16,.025,SCHWARZ,-1.2,1.32,-.45).rotation.y=Math.PI/2; ball(g,.08,ORANGE,-1.9,1.55,-.45);
  /* schräges Band */
  const x0=-1.6, y0=.85, x1=2.4, y1=1.7, w=Math.atan2(y1-y0,x1-x0), l=Math.hypot(x1-x0,y1-y0);
  const band=gruppe(g,(x0+x1)/2,(y0+y1)/2,.25); band.rotation.z=w;
  box(band,l,.14,.8,METALL2,0,0,0); box(band,l-.1,.03,.66,SCHWARZ,0,.085,0); [-1,1].forEach(v=>{ box(band,l,.16,.05,GELB,0,.12,v*.42); walze(band,.1,.72,METALL,v*l/2,0,0).rotation.x=Math.PI/2; });
  for(let i=0;i<5;i++){ const u=-l/2+.3+i*(l-.6)/4; [-1,1].forEach(v=>strich(band,[u,.18,v*.42],[u,.45,v*.42],.02,METALL)); }
  [-1,1].forEach(v=>strich(band,[-l/2+.3,.45,v*.42],[l/2-.3,.45,v*.42],.025,METALL));
  /* Stützen unter dem Band */
  [-1,1].forEach(v=>strich(g,[.9,.85,.25+v*.3],[1.5,1.48,.25+v*.3],.05,METALL2)); walze(g,.07,.7,DUNKEL,.3,1.05,.25);
  /* Koffer laufen auf dem Band hinauf */
  const lauf=gruppe(band,0,.1,0); lauf.userData.lebendig=true;
  const K=[[0xd8322a,.7],[0x2a8a5a,.65],[0xf2c14e,.7]].map(([f,s])=>{ const q=FH.kofferFlach(lauf,0,0,0,0,f,s); verschmelze(q); return q; });
  if(k) k.anim.push(t=>K.forEach((q,i)=>{ q.position.x=-l/2+.35+((t*.55+i*1.25)%(l-.7)); }));
}
/* 10 Catering-Hubwagen: Lkw mit hochgefahrenem Kasten auf Scherenhub; vorne offen: Trolleys, Kisten mit Obst, Brötchen, Saft */
function catering(g){
  box(g,5.0,.3,1.6,DUNKEL,0,.75,0); [-1.6,-.8,1.7].forEach(x=>[-1,1].forEach(v=>rad(g,.42,.3,x,.42,v*.82)));
  /* Kabine */
  box(g,1.3,1.5,2.0,WEISS,1.95,1.6,0); box(g,1.32,.16,2.02,FBLAU,1.95,1.2,0); box(g,.06,.7,1.7,FEN,2.61,1.95,0);
  [-1,1].forEach(v=>{ box(g,.6,.5,.04,FEN,2.05,2.0,v*1.01); ball(g,.09,basis(0xfff6c0),2.62,1.05,v*.7); }); ball(g,.11,ORANGE,1.95,2.42,0);
  /* Scherenhub */
  [-1,1].forEach(v=>{ strich(g,[-2.0,.92,v*.6],[.4,2.28,v*.6],.06,METALL2); strich(g,[.4,.92,v*.6],[-2.0,2.28,v*.6],.06,METALL2); ball(g,.07,DUNKEL,-.8,1.6,v*.62); });
  strich(g,[-.2,.95,0],[-1.2,2.25,0],.09,DUNKEL);
  /* Kasten: Boden, Dach, Rückwand, Seiten, oben eingerolltes Tor, blaue Streifen */
  const X=-.75, Y=2.3;
  box(g,3.4,.12,2.0,METALL2,X,Y+.06,0); box(g,3.5,.12,2.1,WEISS,X,Y+2.06,0); box(g,3.4,2.0,.08,0xeef0f2,X,Y+1.06,-.96);
  [-1,1].forEach(v=>box(g,.08,2.0,2.0,WEISS,X+v*1.7,Y+1.06,0));
  box(g,3.3,.3,.14,0xd8dce0,X,Y+1.84,.98); box(g,3.42,.14,.04,FBLAU,X,Y+2.02,1.04); [-1,1].forEach(v=>box(g,.12,2.0,.1,WEISS,X+v*1.68,Y+1.06,.98));
  [-1,1].forEach(v=>box(g,.03,.14,1.8,FBLAU,X+v*1.75,Y+1.6,0));
  /* Trolleys aus Metall mit Schubfächern und Griff */
  [-1.35,-.82].forEach(x=>{ box(g,.46,1.1,.8,METALL,X+x,Y+.67,-.35);
    for(let i=0;i<3;i++) box(g,.47,.02,.02,0x8a9096,X+x,Y+.5+i*.3,.06); box(g,.3,.05,.05,DUNKEL,X+x,Y+1.15,.08); });
  /* Kisten: grün mit Äpfeln, orange mit Brötchen, Flaschen Saft */
  box(g,.7,.36,.6,0x2f8a5a,X+.1,Y+.3,-.25); for(let i=0;i<6;i++) ball(g,.09,i%2?0xd8322a:0x8ac040,X-.12+(i%3)*.22,Y+.5,-.38+Math.floor(i/3)*.24);
  box(g,.7,.36,.6,ORANGE,X+.95,Y+.3,-.25); for(let i=0;i<6;i++) ball(g,.1,0xd8a060,X+.73+(i%3)*.22,Y+.5,-.38+Math.floor(i/3)*.24,1.2,.75,1);
  box(g,.7,.3,.6,0x2a78d0,X+.5,Y+.69,-.3); for(let i=0;i<6;i++){ walze(g,.05,.26,i%2?0xf2a040:0xf2d040,X+.3+(i%3)*.2,Y+.97,-.42+Math.floor(i/3)*.24); }
  /* Plattform mit Geländer vorne am Kasten */
  box(g,.7,.08,2.0,METALL2,X-2.05,Y+.08,0); [-1,1].forEach(v=>{ strich(g,[X-2.35,Y+.1,v*.95],[X-2.35,Y+1.0,v*.95],.03,GELB); strich(g,[X-2.35,Y+1.0,v*.95],[X-1.75,Y+1.0,v*.95],.03,GELB); });
  strich(g,[X-2.35,Y+1.0,-.95],[X-2.35,Y+1.0,.95],.03,GELB);
}

const gegenstaende=[
  { x:-14.5, z:-9.4, dreh:.3, steh:[-14.1,-7.6], kasten:[2.0,.9], treffer:[1.9,2.8,.5], baue:gateSchild },
  { x:16.6, z:-6.0, dreh:Math.PI, steh:[15.2,-4.9], r:.35, treffer:[2.0,5.0,1.4], baue:windsack },
  { x:-11.5, z:1.4, steh:[-11.3,3.2], kasten:[3.8,1.8], treffer:[3.4,2.3,1.6], baue:gepaeckwagen },
  { x:12.8, z:2.0, steh:[11.0,4.1], kasten:[6.6,2.4], treffer:[6.2,3.0,2.2], baue:tankwagen },
  { x:8.2, z:-3.0, dreh:-.3, steh:[8.2,-1.5], r:.4, treffer:[1.0,2.0,.8], baue:lotsenKelle },
  { x:-16.4, z:-3.2, dreh:.9, steh:[-14.8,-2.0], r:1.05, treffer:[2.2,2.6,.5], baue:staedteTafel },
  { x:-5.6, z:2.8, dreh:.15, steh:[-5.6,4.5], r:.95, treffer:[2.0,2.0,1.2], baue:flugzeugRad },
  { x:-2.4, z:-2.6, steh:[-1.8,-1.0], r:.5, treffer:[.9,1.4,.9], baue:leitkegel },
  { x:-5.4, z:-9.3, dreh:Math.PI/2, steh:[-5.3,-6.4], kasten:[1.9,4.6], treffer:[4.4,2.0,1.8], baue:foerderwagen },
  { x:14.3, z:-10.6, steh:[13.6,-8.4], kasten:[5.4,2.4], treffer:[5.0,4.6,2.3], baue:catering }
];
const verstecke=[[-12.4,-12.5],[-12.6,-10.6],[-9.6,-10.8],[-3.4,-10.8],[4.15,-8.6],[7.8,-10.8],[9.3,-10.6],[16.8,-8.4],[16.8,-1.2],[12.6,.2],
  [16.9,4.4],[15.6,8.7],[13.2,12.6],[-15.6,7.4],[-13.8,12.6],[-11.8,-.2],[-17.0,-6.4],[-17.0,.9],[-7.3,1.6],[-3.8,-7.6]];

function baue(k){
  GLANZ=null;
  grund(k); ferne(k); geraete(k);
  const tuer=flugzeugAusgang(k);
  leben(k);
  /* hinter dem Catering-Wagen ist kein Durchgang (dort wäre die Figur verdeckt) */
  k.kasten(14.3,-12.4,5.4,1.4);
  return { tuer, start:[1.5,4.0] };
}
return { titel:'Das Rollfeld', breite:B, tiefe:T, himmel:NEBEL, baue, gegenstaende, verstecke };
})();

/* Schlussbild Flughafen: Morgensonne über dem Rollfeld. Auf der Besucherterrasse jubeln die Spielfigur, Kinder, Reisende
   mit Rollkoffern, eine Pilotin, Bodenpersonal mit Warnweste (einer mit orangen Einweiser-Stäben) und eine Fluglotsin.
   Das Flugzeug rollt über den Rollweg auf die Startbahn, beschleunigt, hebt die Nase, hebt ab, steigt in einem Bogen
   über die Wolken in die Morgensonne und kreist dann weiter (Blitzlicht blinkt, Triebwerke drehen, Kondensstreifen).
   Im Hintergrund Terminal mit Fluggastbrücken, ein geparktes Flugzeug, Tower und Halle. Große Urkunde, Wimpelketten,
   Luftballons und Konfetti. Keine Logos, keine Fluggesellschaften, keine Schrift außer „Urkunde“.
   Zeiten (Sekunden): Urkunde schwebt ab 0.3 herein, Fest voll ab 1.6; Rollen auf die Startbahn 0 bis 5, kurzer Halt,
   Startlauf ab 5.6, Nase hoch ab etwa 8.2, Abheben bei etwa 9 (vor der Terrasse, etwas rechts), Linkskurve ab etwa 10,
   über den Wolken auf etwa 40 Höhe, danach Kreise in der Ferne (rechts von der Urkunde, vor der Sonne). */
FINALE3D.flughafen = function(k,kamera,figur){
  const sc=k.scene;
  if(!k.anim) k.anim=[];
  /* Rollfeld, Terminal und Flugbahn reichen weit: Sichtweite nur für das Schlussbild vergrößern */
  if(kamera.far<460){ kamera.far=460; kamera.updateProjectionMatrix(); }

  /* ---------- Morgenhimmel und Licht (ohne Schattenwurf: spart Zeichenaufrufe) ---------- */
  const DUNST=0xfcd2a4;
  sc.background=bild(4,256,g=>{ const v=g.createLinearGradient(0,0,0,256); v.addColorStop(0,'#4e8ed8'); v.addColorStop(.18,'#7cb0e8'); v.addColorStop(.32,'#b8d4ec'); v.addColorStop(.41,'#ffd9b0'); v.addColorStop(.47,'#ffc47e'); v.addColorStop(.52,'#ffcf96'); v.addColorStop(1,'#f8d6b0'); g.fillStyle=v; g.fillRect(0,0,4,256); });
  sc.fog=new THREE.Fog(DUNST,90,420);
  const himmelslicht=new THREE.HemisphereLight(0xfff4e4,0x5a7048,.82); sc.add(himmelslicht);
  const sonne=new THREE.DirectionalLight(0xffd8a0,.55); sonne.position.set(30,14,-30); sc.add(sonne);
  const vorn=new THREE.DirectionalLight(0xfff0dc,.22); vorn.position.set(-6,10,20); sc.add(vorn);

  const weich=x=>{ const a=Math.min(1,Math.max(0,x)); return a*a*(3-2*a); };
  const misch=(a,b,u)=>a+(b-a)*u;
  const o=new THREE.Object3D(), FARBE=new THREE.Color();
  const menge=(par,geo,m,n)=>{ const t=new THREE.InstancedMesh(geo,m,n); t.frustumCulled=false; par.add(t); return t; };
  const setze=(t,i,x,y,z,sx,sy,sz,rx,ry,rz)=>{ o.position.set(x,y,z); o.scale.set(sx,sy,sz); o.rotation.set(rx||0,ry||0,rz||0); o.updateMatrix(); t.setMatrixAt(i,o.matrix); };
  const ohneSchatten=g=>g.traverse(m=>{ if(m.isMesh){ m.castShadow=false; m.receiveShadow=false; } });
  const fertig=g=>{ ohneSchatten(g); verschmelze(g); return g; };
  const fleckM=basis(0x1a2418,{transparent:true,opacity:.26,depthWrite:false});
  const fleckGeo=new THREE.CircleGeometry(1,18);
  const fleck=(par,rx,rz,x,y,z,m)=>{ const f=new THREE.Mesh(fleckGeo,m||fleckM); f.rotation.x=-Math.PI/2; f.position.set(x,y,z); f.scale.set(rx,rz,1); par.add(f); return f; };
  const winkel=w=>{ while(w>Math.PI) w-=Math.PI*2; while(w<-Math.PI) w+=Math.PI*2; return w; };
  const BUNT=[FH.ROT,FH.GELB,FH.HELLBLAU,FH.LAUB2,FH.ORANGE,FH.LILA,FH.ROSA];
  /* Stern auf einer Zeichenfläche */
  const stern=(g,x,y,r,farbe)=>{ g.beginPath(); for(let i=0;i<10;i++){ const a=-Math.PI/2+i*Math.PI/5, q=i%2?r*.45:r; g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q); } g.closePath(); g.fillStyle=farbe; g.fill(); };

  /* ---------- Boden: Wiese, Vorfeld aus Beton ---------- */
  const wiese=new THREE.Mesh(new THREE.PlaneGeometry(1000,1000),new THREE.MeshLambertMaterial({color:0x7aac52})); wiese.rotation.x=-Math.PI/2; wiese.position.y=-.02; sc.add(wiese);
  const vorfeld=new THREE.Mesh(new THREE.PlaneGeometry(150,46),new THREE.MeshLambertMaterial({color:0xaeb0b4})); vorfeld.rotation.x=-Math.PI/2; vorfeld.position.set(-10,-.005,-50); sc.add(vorfeld);

  /* ---------- Startbahn (z = -14, Richtung +x) mit Markierungen ---------- */
  const SBZ=-14, SBA=-24;
  const bahn=gruppe(sc,0,0,0);
  box(bahn,420,.02,11,FH.ASPHALT,SBA+210,.01,SBZ);
  [-1,1].forEach(v=>box(bahn,420,.025,.22,0xf4f2ea,SBA+210,.015,SBZ+v*5.2));
  for(let x=-8;x<=200;x+=9) box(bahn,4.5,.025,.3,0xf4f2ea,x,.015,SBZ);
  /* Schwelle mit weißen Streifen, Aufsetzzonen */
  for(let i=0;i<8;i++){ const zz=SBZ-4.3+i*(8.6/7); box(bahn,4,.025,.5,0xf4f2ea,SBA+3,.015,zz); }
  [10,32].forEach(x=>[-1,1].forEach(v=>box(bahn,5,.025,1.1,0xf4f2ea,x,.015,SBZ+v*2.6)));
  /* Rollweg: von links gerade zur Startbahn, dann ein Viertelkreis (Mitte -18|-2, Halbmesser 12) */
  const RWX=-30, RMX=-18, RMZ=-2, RR=12;
  box(bahn,6.4,.02,18,FH.ASPHALT,RWX,.008,5);
  for(let i=0;i<12;i++){ const a=Math.PI+(i+.5)/12*Math.PI/2, st=box(bahn,6.4,.02,3.3,FH.ASPHALT,RMX+RR*Math.cos(a),.008,RMZ+RR*Math.sin(a)); st.rotation.y=-a; }
  for(let z=13;z>-2;z-=1.6) box(bahn,.18,.025,.9,FH.GELB,RWX,.016,z);
  for(let i=0;i<14;i++){ const a=Math.PI+(i+.5)/14*Math.PI/2, st=box(bahn,.18,.025,.9,FH.GELB,RMX+RR*Math.cos(a),.016,RMZ+RR*Math.sin(a)); st.rotation.y=-a; }
  /* Rollweg vom Vorfeld zur Startbahn (hinten) */
  box(bahn,7,.02,10,FH.ASPHALT,-58,.008,-24); box(bahn,7,.02,10,FH.ASPHALT,40,.008,-24);
  fertig(bahn);
  /* Randlichter der Startbahn und des Rollwegs, Anflug-Lauflicht links vor der Schwelle */
  const RL=[];
  for(let x=SBA+1;x<=200;x+=6) [-1,1].forEach(v=>RL.push([x,SBZ+v*5.7,0xfff4c8]));
  for(let i=0;i<8;i++) RL.push([SBA+1,SBZ+(i-3.5)*1.2,0x60e070]);
  for(let z=12;z>-2;z-=3) [-1,1].forEach(v=>RL.push([RWX+v*3.5,z,0x5aa0ff]));
  const randLichter=menge(sc,new THREE.SphereGeometry(1,8,6),basis(0xffffff),RL.length);
  RL.forEach((p,i)=>{ setze(randLichter,i,p[0],.14,p[1],.13,.1,.13); randLichter.setColorAt(i,FARBE.set(p[2])); });
  const NA=10, anflug=menge(sc,new THREE.SphereGeometry(1,8,6),basis(0xffffff),NA*3);
  for(let i=0;i<NA;i++) for(let j=0;j<3;j++) setze(anflug,i*3+j,SBA-4-i*4.5,.45,SBZ+(j-1)*1.4,.2,.2,.2);
  const anflugMast=gruppe(sc,0,0,0);
  for(let i=0;i<NA;i++){ walze(anflugMast,.05,.4,FH.METALL2,SBA-4-i*4.5,.2,SBZ); box(anflugMast,.08,.06,3,FH.METALL2,SBA-4-i*4.5,.4,SBZ); }
  fertig(anflugMast);

  /* ---------- Terminal mit Glasfront und Fluggastbrücken, Tower, Halle ---------- */
  const TZ=-58;
  const term=gruppe(sc,0,0,0);
  box(term,46,8,12,0xe8eaee,-31,4,TZ); box(term,47,.6,13.2,FH.FBLAU,-31,8.3,TZ+.3); box(term,46.2,.5,.3,0x6a7078,-31,.25,TZ+6.05);
  box(term,45,5.6,.12,mat(FH.GLAS,{emissive:0x22384a}),-31,4.2,TZ+6.05);
  for(let x=-53.5;x<=-8;x+=2.5) box(term,.18,5.8,.2,0xf4f6f8,x,4.2,TZ+6.12);
  box(term,45.2,.18,.2,0xf4f6f8,-31,4.4,TZ+6.12);
  /* geschwungenes Dach als flacher Bogen */
  for(let i=0;i<5;i++){ const b=box(term,47,.35,2.6,0xd0d4da,-31,8.75+Math.sin((i+.5)/5*Math.PI)*.9,TZ-5+i*2.6); b.rotation.x=-Math.cos((i+.5)/5*Math.PI)*.33; }
  [-46,-32,-18].forEach(x=>{ box(term,2.2,2.4,7,0xd8dce2,x,4.6,TZ+9.6); box(term,2.4,2.6,1.2,0x9aa0aa,x,4.6,TZ+13.4);
    walze(term,.22,3.4,FH.METALL2,x,1.7,TZ+11.4); box(term,1.6,.5,.9,FH.METALL2,x,.25,TZ+11.4); });
  fertig(term);
  /* geparktes Flugzeug am Terminal (Nase zum Terminal), Triebwerksschaufeln stehen still */
  const geparkt=FH.flugzeug(sc,-32,TZ+20.5,Math.PI/2,{ gr:.8, farbe:0x2a8a6a, streifen:0x52b890 });
  geparkt.fans.forEach(f=>{ f.userData.lebendig=false; }); geparkt.tuer.userData.lebendig=false; ohneSchatten(geparkt.g); verschmelze(geparkt.g);
  const tankwagen=gruppe(sc,-24,0,TZ+17);
  box(tankwagen,1.8,1.4,1.7,0xf0f0f0,1.9,.95,0); box(tankwagen,1.2,.7,1.62,mat(FH.GLAS,{emissive:0x1a2a3a}),2.1,1.35,0);
  walze(tankwagen,.85,3.6,0xdfe2e6,-.9,1.25,0).rotation.z=Math.PI/2; box(tankwagen,5.6,.3,1.6,FH.DUNKEL,.2,.4,0);
  [[-2,1],[-2,-1],[2,1],[2,-1],[-1,1],[-1,-1]].forEach(([px,v])=>{ const r=walze(tankwagen,.34,.3,FH.SCHWARZ,px,.34,v*.8); r.rotation.x=Math.PI/2; });
  box(tankwagen,3.2,.25,1.72,FH.GELB,-.9,1.25,0);
  fertig(tankwagen);
  /* Tower */
  const TWX=4, TWZ=-64;
  const tower=gruppe(sc,0,0,0);
  box(tower,6,3.2,5,0xe2e4e8,TWX,1.6,TWZ); box(tower,6.2,.3,5.2,FH.FBLAU,TWX,3.3,TWZ);
  walze(tower,1.2,18,0xf0f2f4,TWX,12,TWZ); for(let y=6;y<20;y+=3.4) walze(tower,1.23,.25,0xc8ccd4,TWX,y,TWZ);
  rohr(tower,2.7,1.6,1.4,0xe8eaee,TWX,20.6,TWZ,20); walze(tower,3,.28,FH.FBLAU,TWX,21.4,TWZ);
  rohr(tower,2.9,2.6,2.6,mat(FH.GLAS,{emissive:0x2a4a66}),TWX,22.9,TWZ,20);
  for(let i=0;i<12;i++){ const a=i/12*Math.PI*2; box(tower,.12,2.6,.12,0xf4f6f8,TWX+Math.cos(a)*2.78,22.9,TWZ+Math.sin(a)*2.78); }
  rohr(tower,1.2,3.1,.6,0xf0f2f4,TWX,24.5,TWZ,20); walze(tower,.06,3,FH.METALL2,TWX+.6,26.2,TWZ); ball(tower,.35,0xf4f6f8,TWX-.7,25.2,TWZ);
  fertig(tower);
  const towerLicht=ball(sc,.16,basis(0xff3020),TWX+.6,27.75,TWZ);
  /* Flugzeughalle mit rundem Dach */
  const halle=gruppe(sc,0,0,0);
  const dach=walze(halle,10,26,0xc4c8d0,44,0,-74); dach.rotation.x=Math.PI/2;
  box(halle,16,7.6,.2,0x9aa2ae,44,3.8,-60.9); for(let x=37;x<=51;x+=2) box(halle,.12,7.4,.24,0x7a8290,x,3.7,-60.8);
  box(halle,20.6,.6,.3,FH.FBLAU,44,8.4,-60.9);
  fertig(halle);
  /* Gepäckschlepper mit Wagen fährt über das Vorfeld */
  const schlepper=gruppe(sc,0,0,TZ+8.5);
  box(schlepper,1.8,.9,1.3,FH.GELB,0,.65,0); box(schlepper,.9,.8,1.2,mat(FH.GLAS,{emissive:0x1a2a3a}),-.3,1.45,0); box(schlepper,1.2,.08,1.4,FH.DUNKEL,-.3,1.88,0);
  [[-.6,1],[-.6,-1],[.6,1],[.6,-1]].forEach(([px,v])=>{ const r=walze(schlepper,.26,.22,FH.SCHWARZ,px,.26,v*.66); r.rotation.x=Math.PI/2; });
  [1,2,3].forEach(n=>{ const x=-n*2.6; box(schlepper,2.1,.12,1.3,FH.METALL2,x,.6,0); [-1,1].forEach(v=>box(schlepper,2.1,.7,.06,FH.METALL,x,1,v*.62));
    FH.kofferFlach(schlepper,x-.4,.66,.05,0,BUNT[n%7],1); FH.kofferFlach(schlepper,x+.45,.66,-.1,.3,BUNT[(n+3)%7],1); FH.kofferFlach(schlepper,x,.94,0,-.2,BUNT[(n+5)%7],.9);
    [[-.7,1],[-.7,-1],[.7,1],[.7,-1]].forEach(([px,v])=>{ const r=walze(schlepper,.2,.15,FH.SCHWARZ,x+px,.2,v*.6); r.rotation.x=Math.PI/2; }); });
  fertig(schlepper);
  const rundumM=basis(0xff9a20), rundum=ball(schlepper,.12,rundumM,-.3,2.0,0);
  /* Leitkegel am Vorfeld */
  const kegelGr=gruppe(sc,0,0,0); [[-12,-34],[-9,-34],[-6,-34],[18,-34],[21,-34]].forEach(p=>FH.kegelchen(kegelGr,p[0],p[1],1.3)); fertig(kegelGr);

  /* ---------- Windsack hinter der Startbahn ---------- */
  const WSX=-8, WSZ=-27;
  const wsMast=gruppe(sc,0,0,0); walze(wsMast,.08,5,FH.METALL,WSX,2.5,WSZ); fertig(wsMast);
  const windsack=gruppe(sc,WSX,4.85,WSZ); windsack.userData.lebendig=true;
  const sackAchse=gruppe(windsack,0,0,0); sackAchse.rotation.z=-Math.PI/2;
  for(let i=0;i<5;i++) rohr(sackAchse,.42-(i+1)*.05,.42-i*.05,.6,i%2?FH.WEISS:FH.ORANGE,0,.3+i*.6,0,12,true);
  ring(windsack,.42,.04,FH.METALL,.03,0,0).rotation.y=Math.PI/2;
  fertig(windsack);

  /* ---------- Landschaft: Bäume am Rand des Flughafens, Hügel am Horizont ---------- */
  const staemme=[], kronen=[], LB=[0x4e8a42,0x5e9a4a,0x3e7a48,0x6aa252];
  const baum=(x,z,h)=>{ staemme.push([x,h*.25,z,.18*h/3,h*.5,.18*h/3,0x6a4a2a]); kronen.push([x,h*.68,z,h*.34,h*.32,h*.34,LB[Math.floor(zufall()*LB.length)]]); };
  for(let x=-200;x<=220;x+=7){ if(x>-60&&x<20) continue; baum(x+(zufall()-.5)*3,-88-zufall()*10,4+zufall()*2.5); }
  for(let x=-60;x<=20;x+=8) baum(x+(zufall()-.5)*3,-96-zufall()*8,4.5+zufall()*2);
  for(let i=0;i<40;i++) baum(-200+zufall()*420,-120-zufall()*60,5+zufall()*3);
  FH.viele(sc,GEO.cyl,staemme); FH.viele(sc,GEO.sph,kronen);
  const huegel=[]; for(let x=-420;x<=420;x+=55) huegel.push([x+(zufall()-.5)*20,0,-300-zufall()*40,40+zufall()*35,10+zufall()*14,26+zufall()*10,[0x86a878,0x96b488,0x7a9e72][Math.floor(zufall()*3)]]);
  FH.viele(sc,GEO.sph,huegel);

  /* ---------- Morgensonne und Wolken (die Wolken liegen tiefer als die Flugbahn) ---------- */
  /* Sonne: feste helle Scheibe plus additiver warmer Schein (kein grauer Fleck vor hellem Himmel) */
  const SO=[62,40,-290];
  const sonnenScheibe=new THREE.Mesh(new THREE.SphereGeometry(9,24,16),basis(0xfff2b0,{fog:false})); sonnenScheibe.position.set(SO[0],SO[1],SO[2]); sc.add(sonnenScheibe);
  const sonnenM=new THREE.SpriteMaterial({ map:leuchtBild('rgba(255,200,90,.9)'), transparent:true, depthWrite:false, fog:false, blending:THREE.AdditiveBlending });
  const sonnenball=new THREE.Sprite(sonnenM); sonnenball.position.set(SO[0],SO[1],SO[2]+12); sonnenball.scale.set(70,70,1); sc.add(sonnenball);
  const sonnenKern=new THREE.Sprite(new THREE.SpriteMaterial({ map:leuchtBild('rgba(255,240,170,1)'), transparent:true, depthWrite:false, fog:false, blending:THREE.AdditiveBlending })); sonnenKern.position.set(SO[0],SO[1],SO[2]+14); sonnenKern.scale.set(30,30,1); sc.add(sonnenKern);
  const wolkeBild=bild(256,96,g=>{ g.clearRect(0,0,256,96); [[60,58,46,22],[120,46,58,28],[186,56,48,22],[150,64,70,18]].forEach(e=>{ const v=g.createRadialGradient(e[0],e[1],0,e[0],e[1],e[2]); v.addColorStop(0,'rgba(255,250,240,.95)'); v.addColorStop(.6,'rgba(255,236,214,.7)'); v.addColorStop(1,'rgba(255,230,210,0)'); g.fillStyle=v; g.beginPath(); g.ellipse(e[0],e[1],e[2],e[3]*1.6,0,0,Math.PI*2); g.fill(); }); });
  const wolkeM=new THREE.SpriteMaterial({ map:wolkeBild, transparent:true, depthWrite:false, fog:false });
  const wolken=[[-120,22,-230,64],[-40,26,-250,70],[20,18,-170,46],[70,24,-200,58],[130,20,-240,62],[-80,16,-160,40],[110,30,-150,44],[40,32,-260,66],[-160,28,-200,52]].map(w=>{ const s=new THREE.Sprite(wolkeM); s.position.set(w[0],w[1],w[2]); s.scale.set(w[3],w[3]*.36,1); sc.add(s); return { s, x:w[0] }; });

  /* ---------- Besucherterrasse: Pflaster, Zaun, Wimpelketten, Blumen, Bänke ---------- */
  const terr=gruppe(sc,0,0,0);
  box(terr,35,.03,12,0xd6cfc2,0,.012,6.7);
  for(let x=-16.5;x<=16.6;x+=1.65){ walze(terr,.05,1.15,0xf4f6f8,x,.58,.75); }
  [.55,1.12].forEach(y=>box(terr,33.1,.07,.07,0xf4f6f8,0,y,.75));
  [-1,1].forEach(v=>{ for(let z=.75;z<=12.4;z+=1.665) walze(terr,.05,1.15,0xf4f6f8,v*16.6,.58,z); [.55,1.12].forEach(y=>box(terr,.07,.07,11.7,0xf4f6f8,v*16.6,y,6.6)); });
  /* Bänke hinten an den Seiten */
  /* Blumenkästen an der Vorderkante der Terrasse */
  [-12.6,-7.4,7.4,12.6].forEach((x,i)=>{ box(terr,3.2,.55,.8,FH.HOLZ,x,.28,12); box(terr,3.3,.06,.9,FH.HOLZ2,x,.57,12);
    const kb=gruppe(terr,0,.5,0); FH.busch(kb,x-.8,12,.45); FH.busch(kb,x+.8,12,.42);
    for(let j=0;j<6;j++) ball(terr,.1,[FH.ROT,FH.GELB,FH.ROSA,FH.LILA][(i+j)%4],x-1.25+j*.5,.95+(j%2)*.1,12.25); });
  [[-13.4,10.4],[13.4,10.4]].forEach(p=>{ box(terr,2.4,.1,.6,FH.HELLHOLZ,p[0],.5,p[1]); box(terr,2.4,.5,.1,FH.HELLHOLZ,p[0],.8,p[1]+.3); [-1,1].forEach(v=>box(terr,.1,.5,.55,FH.METALL2,p[0]+v*1.05,.25,p[1])); });
  fertig(terr);
  const blumen=gruppe(sc,0,0,0); [[-15.6,3.3],[15.6,3.3],[-15.6,7.6],[15.6,7.6],[-3.4,11.6],[3.8,11.6]].forEach((p,i)=>FH.topfblume(blumen,p[0],0,p[1],[FH.ROT,FH.GELB,FH.ROSA,FH.LILA,FH.ORANGE,FH.ROT][i],2.4)); fertig(blumen);
  /* Masten für Wimpelketten und Ballonsträuße */
  const PM=[[-15.4,4.4,1.5],[-10.4,4.2,1.4],[5.6,4.2,1.4],[15.4,4.4,1.5]];
  const masten=gruppe(sc,0,0,0);
  PM.forEach(p=>{ walze(masten,.08,p[1],FH.WEISS,p[0],p[1]/2,p[2]); ball(masten,.15,FH.GOLD,p[0],p[1]+.08,p[2]); walze(masten,.3,.16,FH.DUNKEL,p[0],.08,p[2]); });
  const wimpel=[];
  [[0,1],[1,2],[2,3]].forEach(([a,b])=>{ const A=PM[a], Bm=PM[b], punkt=u=>[misch(A[0],Bm[0],u),misch(A[1]-.15,Bm[1]-.15,u)-.7*4*u*(1-u),misch(A[2],Bm[2],u)];
    for(let i=0;i<12;i++) strich(masten,punkt(i/12),punkt((i+1)/12),.016,FH.DUNKEL);
    for(let i=0;i<13;i++){ const q=punkt((i+.5)/13); wimpel.push(q); } });
  fertig(masten);
  const dreieck=new THREE.BufferGeometry(); dreieck.setAttribute('position',new THREE.Float32BufferAttribute([-.5,0,0,.5,0,0,0,-1,0],3)); dreieck.computeVertexNormals();
  const wimpelM=menge(sc,dreieck,basis(0xffffff,{side:THREE.DoubleSide}),wimpel.length);
  wimpel.forEach((q,i)=>wimpelM.setColorAt(i,FARBE.set(BUNT[i%BUNT.length])));

  /* ---------- Das Flugzeug: Bahn vorberechnen (Rollen, Startlauf, Abheben, Steigflug, Kreis) ---------- */
  const F=FH.flugzeug(sc,RWX,4,Math.PI/2,{}); F.g.rotation.order='YZX'; ohneSchatten(F.g);
  const flugFleckM=basis(0x1a2418,{transparent:true,opacity:.3,depthWrite:false});
  const flugFleck=fleck(sc,1,1,RWX,.03,4,flugFleckM);
  const T_ROLL=5, T_START=5.6, LGER=6, LGES=LGER+RR*Math.PI/2;
  /* Rollen auf die Startbahn: erst gerade nach hinten (-z), dann im Viertelkreis nach rechts auf die Startbahn */
  const rollen=t=>{ const s=LGES*weich(t/T_ROLL);
    if(s<LGER) return [RWX,0,4-s,Math.PI/2,0,0];
    const a=Math.PI+(s-LGER)/RR; return [RMX+RR*Math.cos(a),0,RMZ+RR*Math.sin(a),Math.atan2(-Math.cos(a),-Math.sin(a)),0,0]; };
  const KX=62, KZ=-165, KR=22, HOCH=29, SH=1/60, T_END=75, NT=Math.round((T_END-T_START)/SH)+1, TAB=new Float32Array(NT*6);
  (function(){
    let x=RMX, y=0, z=SBZ, psi=0, v=0, vy=0, pit=0, rol=0, boden=true, tLos=0;
    for(let i=0;i<NT;i++){ const t=T_START+i*SH;
      TAB[i*6]=x; TAB[i*6+1]=y; TAB[i*6+2]=z; TAB[i*6+3]=psi; TAB[i*6+4]=pit; TAB[i*6+5]=rol;
      if(boden){ v+=6.5*SH; if(v>11.5) pit=Math.min(.19,pit+.24*SH); if(v>=15){ boden=false; tLos=t; } }
      else {
        v=Math.min(22,v+2.5*SH);
        const soll=Math.max(-3,Math.min(5.5,(HOCH-y)*.4))*weich((t-tLos)/.8); vy+=(soll-vy)*Math.min(1,SH*2.5);
        let rate=0;
        if(t>tLos+.3){ const nx=KX-x, nz=KZ-z, l=Math.hypot(nx,nz)||1, ex=nx/l, ez=nz/l, kor=Math.max(-1.5,Math.min(3,(l-KR)/KR*2.5)), dx=-ez+kor*ex, dz=ex+kor*ez;
          rate=Math.max(-.8,Math.min(.8,winkel(Math.atan2(-dz,dx)-psi)*1.3))*weich((t-tLos-.3)/1); }
        psi+=rate*SH; y+=vy*SH;
        pit+=(Math.min(.3,Math.atan2(vy,v)+.05)-pit)*Math.min(1,SH*2);
        const kipp=Math.min(.6,.04+y*.06); rol+=(Math.max(-kipp,Math.min(kipp,-rate*1.2))-rol)*Math.min(1,SH*2.5); }
      x+=v*Math.cos(psi)*SH; z-=v*Math.sin(psi)*SH; }
  })();
  /* nach dem Ende der Tabelle: gleichmäßiger Kreis */
  const LZ=(NT-1)*6, VZ=(NT-2)*6, KRX=TAB[LZ]-KX, KRZ=TAB[LZ+2]-KZ, KR0=Math.hypot(KRX,KRZ), KPHI=Math.atan2(KRZ,KRX),
    KOM=(KRX*(TAB[LZ+2]-TAB[VZ+2])/SH-KRZ*(TAB[LZ]-TAB[VZ])/SH)/(KR0*KR0);
  const flugOrt=t=>{
    if(t<T_ROLL) return rollen(t);
    if(t<T_START) return [RMX,0,SBZ,0,0,0];
    if(t>=T_END){ const w=KPHI+KOM*(t-T_END); return [KX+KR0*Math.cos(w),TAB[LZ+1],KZ+KR0*Math.sin(w),TAB[LZ+3]-KOM*(t-T_END),TAB[LZ+4],TAB[LZ+5]]; }
    const f=(t-T_START)/SH, i=Math.min(NT-2,Math.floor(f)), u=f-i, r=[];
    for(let j=0;j<6;j++) r.push(misch(TAB[i*6+j],TAB[i*6+6+j],u)); return r; };
  /* Kondensstreifen hinter beiden Triebwerken (nur in der Luft) */
  const NS=80, streifen=menge(sc,new THREE.SphereGeometry(1,8,6),basis(0xffffff,{transparent:true,opacity:.55,depthWrite:false}),NS*2);
  let fanW=0;

  /* ---------- Menschen auf der Terrasse ---------- */
  const leute=[];
  const dazu=(f,x,z,gr,art,schaut,koffer)=>{ ohneSchatten(f.g); fleck(sc,.46*gr,.4*gr,x,.03,z); leute.push({ f, x, z, gr, art, schaut, koffer, p:leute.length*1.7 }); return f; };
  /* Pilotin */
  dazu(FH.pilot(null,sc,-3.4,3.3,0,{ gr:1.04, rock:true, haar:0xe0b050, ruhig:true }),-3.4,3.3,1.04,'beide',false);
  /* Bodenpersonal mit Gehörschutz und orangen Einweiser-Stäben */
  const einweiser=FH.personal(null,sc,4.1,2.7,0,{ gr:1.03, ohren:true, haar:0x3a2410, ruhig:true });
  [einweiser.armL,einweiser.armR].forEach((a,i)=>{ const st=gruppe(a,0,0,0), v=i?1:-1; walze(st,.05,.6,FH.ORANGE,v*.16,-.9,.02); walze(st,.06,.12,FH.DUNKEL,v*.16,-.62,.02); fertig(st); });
  dazu(einweiser,4.1,2.7,1.03,'beide',false);
  /* Bodenpersonal mit Warnweste */
  dazu(FH.personal(null,sc,-7.6,2.5,0,{ gr:1, haut:0xa86a44, haar:0x20140e, ruhig:true }),-7.6,2.5,1,'eine',true);
  /* Fluglotsin mit Headset */
  const lotsin=FH.person(null,sc,10.4,2.6,0,{ gr:1, farbe:0xf4f6f8, hose:0x2a3a5a, rock:true, haar:0x6a3418, ruhig:true }); FH.headset(lotsin);
  dazu(lotsin,10.4,2.6,1,'eine',true);
  /* Reisende mit Rollkoffer (rechte Hand am Koffer, linke winkt) */
  dazu(FH.reisende(null,sc,7.6,4.2,0,{ gr:1, farbe:FH.ORANGE, haar:0xb8601c, koffer:FH.HELLBLAU, ruhig:true }),7.6,4.2,1,'eine',true,true);
  dazu(FH.reisende(null,sc,-10.6,4.6,0,{ gr:1.02, farbe:FH.LILA, rock:true, haut:0xd89868, haar:0x20140e, koffer:FH.GELB, ruhig:true }),-10.6,4.6,1.02,'eine',false,true);
  dazu(FH.person(null,sc,12.8,5.2,0,{ gr:1.0, farbe:FH.GRUEN, haar:0xb8b8b8, ruhig:true }),12.8,5.2,1,'beide',false);
  /* Kinder */
  [[-2.6,6.6,FH.ROSA,true,0xe8c050],[3.4,6.8,FH.GELB,false,0x20140e,0xa86a44],[-6,6.4,FH.HELLBLAU,false,0x8a4a20],[6.2,7.2,FH.LAUB2,true,0x3a2410],
   [-9,8.6,FH.ORANGE,true,0x6a3418],[9.6,8.8,FH.LILA,false,0xd8a040],[-13,7.4,FH.ROT,false,0x3a2410,0xd89868],[-.4,9.6,FH.HELLBLAU,true,0x20140e,0xa86a44]]
    .forEach((d,i)=>{ const f=FH.kind(null,sc,d[0],d[1],0,{ gr:.7+(i%3)*.03, farbe:d[2], rock:d[3], haar:d[4], haut:d[5], ruhig:true }); dazu(f,d[0],d[1],.7+(i%3)*.03,i%2?'beide':'eine',i%3===0); });

  /* ---------- Urkunde mit Flugzeug-Abzeichen, schwebt links über der Terrasse ---------- */
  const UX=-4.4, UZ=-3, UY=9.4, UB=5, UH=3.45;
  const blatt=bild(820,570,g=>{ g.fillStyle='#fdf6e0'; g.fillRect(0,0,820,570);
    g.strokeStyle='#c8961e'; g.lineWidth=18; g.strokeRect(20,20,780,530); g.lineWidth=5; g.strokeRect(46,46,728,478);
    [[74,76],[746,76],[74,494],[746,494]].forEach(p=>stern(g,p[0],p[1],24,'#2a6ad0'));
    g.fillStyle='#1d4e9a'; g.textAlign='center'; g.textBaseline='middle'; g.font='700 124px Andika, Arial, sans-serif'; g.fillText('Urkunde',410,144);
    g.fillStyle='#2a8ad8'; [-1,1].forEach(v=>{ g.beginPath(); g.moveTo(410+v*20,390); g.lineTo(410+v*112,498); g.lineTo(410+v*66,492); g.lineTo(410+v*46,526); g.lineTo(410-v*4,420); g.closePath(); g.fill(); });
    g.fillStyle='#1d4e9a'; g.beginPath(); g.arc(410,346,112,0,Math.PI*2); g.fill(); g.lineWidth=12; g.strokeStyle='#e0b030'; g.stroke();
    /* kleine Sonne oben rechts im Abzeichen */
    g.fillStyle='#ffd84a'; g.beginPath(); g.arc(462,300,24,0,Math.PI*2); g.fill();
    /* Flugzeug von oben, schräg nach oben rechts */
    g.save(); g.translate(404,360); g.rotate(-.6); g.fillStyle='#ffffff';
    g.beginPath(); g.ellipse(0,0,84,14,0,0,Math.PI*2); g.fill();
    [-1,1].forEach(v=>{ g.beginPath(); g.moveTo(14,v*8); g.lineTo(-22,v*80); g.lineTo(-40,v*80); g.lineTo(-18,v*8); g.closePath(); g.fill();
      g.beginPath(); g.moveTo(-58,v*6); g.lineTo(-76,v*34); g.lineTo(-88,v*34); g.lineTo(-78,v*6); g.closePath(); g.fill(); });
    g.restore();
    g.fillStyle='#b8a47a'; [[96,290],[96,350],[96,410],[564,290],[564,350],[564,410]].forEach(p=>g.fillRect(p[0],p[1],160,9)); });
  const urkunde=gruppe(sc,UX,UY,UZ); urkunde.userData.lebendig=true;
  box(urkunde,UB+.3,UH+.3,.1,FH.GOLD,0,0,-.08);
  [-1,1].forEach(v=>[-1,1].forEach(w=>ball(urkunde,.16,FH.GOLD,v*(UB/2+.12),w*(UH/2+.12),-.04)));
  ohneSchatten(urkunde);
  const seite=new THREE.Mesh(new THREE.PlaneGeometry(UB,UH),basis(0xffffff,{map:blatt,fog:false})); seite.position.z=.01; urkunde.add(seite);
  const glanz=schein(sc,'rgba(255,226,140,.5)',UX,UY,UZ-.5,7);
  const funkel=[[-2.95,1.8],[3,1.5],[-3.1,-.8],[3.05,-1.3],[-1.6,2.1],[1.75,2.08]].map(p=>({ p, s:schein(urkunde,'rgba(255,245,190,.95)',p[0],p[1],.15,.6) }));

  /* ---------- Ballonsträuße an den Masten, steigende Ballons, Konfetti ---------- */
  const straeusse=PM.map((p,i)=>{ const g=gruppe(sc,p[0],p[1]+.15,p[2]); g.userData.lebendig=true;
    [[-.38,.7,0],[.36,.82,-.1],[0,1.2,.12]].forEach((q,j)=>{ const c=BUNT[(i*2+j)%BUNT.length]; strich(g,[0,0,0],[q[0],q[1]-.34,q[2]],.01,FH.CREME); ball(g,.3,c,q[0],q[1],q[2],1,1.18,1); kegel(g,.07,.1,c,q[0],q[1]-.37,q[2]); });
    fertig(g); return g; });
  const STARTS=[[-15,2.4],[-11.4,9.8],[15,2.6],[11.4,9.8],[-16,5.4],[16,5.6],[-16,9.6],[16,9.6]];
  const NB=24, ballons=menge(sc,new THREE.SphereGeometry(1,12,9),new THREE.MeshLambertMaterial({color:0xffffff,emissive:0x302420}),NB), schnur=menge(sc,GEO.box,basis(0xf4ecd6),NB);
  for(let i=0;i<NB;i++) ballons.setColorAt(i,FARBE.set(BUNT[i%BUNT.length]));
  const NK=240, konfetti=menge(sc,new THREE.PlaneGeometry(1,1),basis(0xffffff,{side:THREE.DoubleSide}),NK), kd=[];
  for(let i=0;i<NK;i++){ kd.push({ x:-15+zufall()*30, z:1.4+zufall()*10, v:.8+zufall()*.9, ab:zufall()*3.5, p:zufall()*7 }); konfetti.setColorAt(i,FARBE.set(BUNT[i%BUNT.length])); }

  /* ---------- Spielfigur jubelt vorn in der Mitte der Terrasse ---------- */
  const u=figur.userData, FS=1.45, FX=.5, FZ=4.9;
  figur.position.set(FX,0,FZ); figur.scale.set(FS,FS,FS); sc.add(figur);
  figur.traverse(m=>{ if(m.isMesh) m.castShadow=false; });

  /* ---------- Kamera: Urkunde, Terrasse mit allen Leuten, Startbahn und Himmel im Bild ---------- */
  const NEIG=.1, CN=Math.cos(NEIG), SN=Math.sin(NEIG), ZIELY=3.6, ZIELZ=-3;
  /* [x,y,z]; Punkte mit |x| über 8 zählen nur im breiten Bild */
  const WICHTIG=[[UX-2.85,UY+1.95,UZ],[UX+2.85,UY+1.95,UZ],[UX-2.85,UY-1.95,UZ],[FX,0,FZ+.6],[FX,3.2,FZ],[-2.6,0,7.1],[3.4,0,7.3],[0,0,8.9],
    [-10.6,2.3,4.6],[12.8,2.3,5.2],[-13,0,7.3],[-18,7.6,SBZ],[18,7.6,SBZ],[TWX,27.8,TWZ],[KX,HOCH+5,KZ+KR,1],[0,0,12.6,2]];
  /* viertes Feld: 1 = nur im breiten Bild, 2 = nur hochkant */
  const abstand=(a,tn)=>WICHTIG.filter(p=>(a>=1.2||Math.abs(p[0])<=8)&&!(p[3]===1&&a<1.2)&&!(p[3]===2&&a>=1.2)).reduce((m,p)=>{ const Y=p[1]-ZIELY, Z=p[2]-ZIELZ, naeher=Y*SN+Z*CN, h=Math.abs(Y*CN-Z*SN);
    return Math.max(m,(Math.abs(p[0])+.3)/(.97*tn*a)+naeher,h/(.95*tn)+naeher); },12);

  let t0=null, aAlt=0, dAlt=0;
  const schritt=(zeit,dt)=>{
    if(t0===null) t0=zeit; const t=zeit-t0; dt=dt||.016;
    k.anim.forEach(fn=>fn(t,dt));
    const a=kamera.aspect||1.55, tn=Math.tan((a<1.1?30:25)*Math.PI/180);
    if(a!==aAlt){ aAlt=a; dAlt=abstand(a,tn); }
    const d=dAlt, wippen=Math.sin(t*.22)*.25*weich((t-4)/4);
    kamera.position.set(wippen,ZIELY+d*SN,ZIELZ+d*CN); kamera.lookAt(0,ZIELY,ZIELZ);
    const c=kamera.position;
    const fest=weich((t-.6)/1);

    /* Flugzeug: Lage aus der vorberechneten Bahn; beim Anheben der Nase dreht es um das Hauptfahrwerk */
    const fp=flugOrt(t);
    const FG=1+.6*weich((t-9.5)/6); F.g.scale.setScalar(FG);
    F.g.position.set(fp[0],fp[1]+1.2*FG*Math.sin(fp[4]),fp[2]); F.g.rotation.set(fp[5],fp[3],fp[4]);
    F.lichter(true,t);
    fanW=misch(fanW,t<T_START?9:45,Math.min(1,dt*1.5)); F.fans.forEach(f=>{ f.rotation.x+=fanW*dt; });
    const fh=1-weich(fp[1]/14); flugFleck.visible=fh>.02; flugFleckM.opacity=.3*fh;
    flugFleck.position.set(fp[0],.03,fp[2]); flugFleck.rotation.z=fp[3]; flugFleck.scale.set(11*(.4+.6*fh),9*(.4+.6*fh),1);
    for(let i=0;i<NS;i++){ const tt=t-(i+1)*.04, q=flugOrt(tt), alt=(i+1)/NS, sp=Math.sin(q[3]), cp=Math.cos(q[3]), fg=1+.6*weich((tt-9.5)/6);
      const g=q[1]>3?Math.min(1,(q[1]-3)/4)*(.5+alt*1.3)*(1-alt*alt)*fg:0;
      [-1,1].forEach((v,j)=>{ const bx=q[0]-cp*1.5*fg+v*4.4*fg*sp, bz=q[2]+sp*1.5*fg+v*4.4*fg*cp, by=q[1]+1.05*fg;
        setze(streifen,i*2+j,bx,by,bz,g,g,g); }); }
    streifen.instanceMatrix.needsUpdate=true;

    /* Lauflicht vor der Startbahn, Randlichter, Tower-Licht, Schlepper fährt */
    const hase=NA-1-Math.floor(((t*1.3)%1)*NA);
    for(let i=0;i<NA;i++) for(let j=0;j<3;j++) anflug.setColorAt(i*3+j,FARBE.set(i===hase?0xffffff:0x9a9478));
    if(anflug.instanceColor) anflug.instanceColor.needsUpdate=true;
    towerLicht.visible=(t%1.4)<.5;
    const sx=((t*4+60)%120+120)%120-80; schlepper.position.x=sx; rundum.visible=(t*3%1)<.5;

    /* Urkunde schwebt von oben herein und pendelt sanft */
    const da=weich((t-.3)/1.3), gr=.15+.85*da;
    urkunde.position.y=UY+(1-da)*2.4+Math.sin(t*1.3)*.09*da;
    urkunde.scale.set(gr,gr,gr); urkunde.rotation.y=Math.sin(t*.7)*.1; urkunde.rotation.z=Math.sin(t*.9)*.015;
    glanz.position.y=urkunde.position.y; const gg=(7.6+Math.sin(t*2)*.5)*da; glanz.scale.set(gg,gg,1);
    funkel.forEach((f,i)=>{ const s=Math.max(0,Math.sin(t*3.2+i*2.1))*.75*da; f.s.scale.set(s,s,1); });

    /* Spielfigur jubelt */
    const zurKamera=Math.atan2(c.x-FX,c.z-FZ);
    figur.rotation.y=zurKamera+Math.sin(t*1.2)*.25*fest;
    u.armR.rotation.z=.18+fest*(2.45+Math.sin(t*8)*.25-.18);
    u.armL.rotation.z=-.18+fest*(-2.45-Math.sin(t*8+1.4)*.25+.18);
    u.koerper.position.y=Math.abs(Math.sin(t*4.4))*.22*fest; u.koerper.rotation.z=Math.sin(t*2.2)*.05*fest;

    /* Menschen winken und hüpfen; manche schauen dem Flugzeug nach; Reisende halten den Koffer */
    leute.forEach((e,i)=>{ const f=e.f, vorn=Math.atan2(c.x-e.x,c.z-e.z);
      f.g.rotation.y=vorn+Math.sin(t*.8+e.p)*.14;
      if(e.schaut){ const zumFlug=winkel(Math.atan2(fp[0]-e.x,fp[2]-e.z)-f.g.rotation.y); f.kopf.rotation.y=Math.max(-1,Math.min(1,zumFlug)); }
      else f.kopf.rotation.y=Math.sin(t*.9+e.p)*.2;
      const hoch=e.koffer?.06:(e.gr<.9?(i%2?.34:.24):.13);
      f.g.position.y=Math.abs(Math.sin(t*(e.gr<.9?4.6:3.6)+e.p))*hoch*fest;
      f.rumpf.rotation.z=Math.sin(t*3+e.p)*.05*fest;
      if(e.koffer){ f.armL.rotation.z=-fest*(2.35+Math.sin(t*6+e.p)*.4); return; }
      f.armR.rotation.z=fest*(2.35+Math.sin(t*6.4+e.p)*.42);
      f.armL.rotation.z=e.art==='beide'?-fest*(2.35+Math.sin(t*6+e.p)*.4):-.08-.12*fest*(1+Math.sin(t*3+e.p)); });

    /* Windsack weht, Wolken ziehen, Sonne glüht */
    windsack.rotation.y=.5+Math.sin(t*.6)*.25; windsack.rotation.z=-.1+Math.sin(t*2.3)*.06;
    wolken.forEach((w,i)=>{ w.s.position.x=w.x+Math.sin(t*.03+i)*8; });
    const sg=68+Math.sin(t*.8)*3; sonnenball.scale.set(sg,sg,1);
    himmelslicht.intensity=.82+.04*fest;

    /* Wimpel flattern, Ballonsträuße schaukeln, Ballons steigen, Konfetti fällt */
    wimpel.forEach((q,i)=>setze(wimpelM,i,q[0],q[1],q[2],.42,.5,.42,Math.sin(t*3+i*.8)*.35,0,Math.sin(t*2.1+i)*.06));
    wimpelM.instanceMatrix.needsUpdate=true;
    straeusse.forEach((g,i)=>{ g.rotation.z=Math.sin(t*1.4+i*1.7)*.12; g.rotation.x=Math.sin(t*1.1+i)*.06; });
    for(let i=0;i<NB;i++){ const los=1.4+(i%8)*.4+Math.floor(i/8)*2.5, v=t<los?-1:((t-los)%7.5)/7.5, st=STARTS[i%8];
      if(v<0){ setze(ballons,i,0,-50,0,0,0,0); setze(schnur,i,0,-50,0,0,0,0); continue; }
      const g=Math.min(1,v*9)*Math.min(1,(1-v)*8), aussen=st[0]<0?-1:1, x=st[0]+aussen*v*1.8+Math.sin(t*.9+i)*.25*Math.min(1,v*3), y=1.2+v*11, z=st[1];
      setze(ballons,i,x,y,z,.33*g,.4*g,.33*g); setze(schnur,i,x,y-.75*g,z,.014*g,.75*g,.014*g,0,0,Math.sin(t*2+i)*.1); }
    ballons.instanceMatrix.needsUpdate=true; schnur.instanceMatrix.needsUpdate=true;
    kd.forEach((f,i)=>{ const q=t-.8-f.ab;
      if(q<0){ setze(konfetti,i,0,-50,0,0,0,0); return; }
      const y=8-(q*f.v)%7.97, g=Math.min(1,(y-.03)*3);
      setze(konfetti,i,f.x+Math.sin(t*1.7+f.p)*.2,y,f.z,.13*g,.085*g,.13*g,t*3+f.p,t*2+f.p,f.p); });
    konfetti.instanceMatrix.needsUpdate=true;
  };
  schritt(0,.016); t0=null; fanW=0;
  return schritt;
};

