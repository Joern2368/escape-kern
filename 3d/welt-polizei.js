document.body.insertAdjacentHTML('beforeend',"<svg width=\"0\" height=\"0\" style=\"position:absolute\" aria-hidden=\"true\">\n<defs>\n<symbol id=\"sym-postern\" viewBox=\"-20 -20 40 40\"><path fill=\"currentColor\" d=\"M0 -19L5 -6L19 -6L8 3L12 17L0 9L-12 17L-8 3L-19 -6L-5 -6Z\"/></symbol>\n<symbol id=\"sym-poampel\" viewBox=\"-20 -20 40 40\"><rect x=\"-10\" y=\"-19\" width=\"20\" height=\"38\" rx=\"5\" fill=\"currentColor\"/><circle cx=\"0\" cy=\"-10\" r=\"5\" fill=\"#fff\"/><circle cx=\"0\" cy=\"0\" r=\"5\" fill=\"#fff\" opacity=\".6\"/><circle cx=\"0\" cy=\"10\" r=\"5\" fill=\"#fff\" opacity=\".3\"/></symbol>\n<symbol id=\"sym-pohelm\" viewBox=\"-20 -20 40 40\"><path fill=\"currentColor\" d=\"M-18 8Q-18 -16 0 -16Q18 -16 18 8Z\"/><path d=\"M-8 -13L-4 4M4 -15V4M12 -10L10 4\" stroke=\"#fff\" stroke-width=\"2.5\" opacity=\".7\"/><path d=\"M-17 9H19\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/></symbol>\n<symbol id=\"sym-poschild\" viewBox=\"-20 -20 40 40\"><path d=\"M0 -16L17 14H-17Z\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"5\" stroke-linejoin=\"round\"/><path d=\"M0 -4V5\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"0\" cy=\"10\" r=\"2.5\" fill=\"currentColor\"/></symbol>\n<symbol id=\"sym-poschluessel\" viewBox=\"-20 -20 40 40\"><circle cx=\"-9\" cy=\"0\" r=\"8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"5\"/><path d=\"M-1 0H18M12 0V8M17 0V6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"5\" stroke-linecap=\"round\"/></symbol>\n</defs>\n</svg>");
const SZENARIEN={};
(function(){
const st=(s,k)=>s?` stroke="${s}" stroke-width="${k}"`:'';
const R=(x,y,w,h,f,s,k)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"${st(s,k)}/>`;
const C=(x,y,r,f,s,k)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"${st(s,k)}/>`;
const E=(x,y,a,b,f,s,k)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}"${st(s,k)}/>`;
const P=(d,f,s,k)=>`<path d="${d}" fill="${f}"${st(s,k)}/>`;
const L=(d,s,k)=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${k}" stroke-linecap="round"/>`;
const U=(id,x,y,w,c)=>`<use href="#sym-${id}" x="${x}" y="${y}" width="${w}" height="${w}" color="${c}"/>`;
const X=(x,y,t,g,f)=>`<text x="${x}" y="${y}" font-size="${g}" fill="${f}" font-family="Arial,Helvetica,sans-serif" font-weight="bold" text-anchor="middle">${t}</text>`;
const sch=rx=>E(0,4,rx,8,'rgba(0,0,0,.3)');
const bl='#1a4f9c',hb='#5a9ae0',nb='#0a2a5a',gr='#3a3a40',chrom='#c8ccd4',rot='#d83a2a',gruen='#2a9a4a',gelb='#f2c14e',orange='#f28a1a',holz='#b88850',dk='#5a3a1a',tk='#3a6a7a';
const rad=(x,y,r)=>C(x,y,r,'none','#1a1a1a',5)+C(x,y,4,chrom);
const defs=(b1,b2,l)=>`<defs>
 <linearGradient id="boden" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${b1}"/><stop offset="1" stop-color="${b2}"/></linearGradient>
 <radialGradient id="licht"><stop offset="0" stop-color="${l}" stop-opacity=".5"/><stop offset="1" stop-color="${l}" stop-opacity="0"/></radialGradient>
 <radialGradient id="vig" cx=".5" cy=".45" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".6"/></radialGradient>
</defs>`;
const hg=(id,a,b,c)=>`<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset=".6" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient>`;
function boden(m){let d='';const g='<polygon points="0,470 1600,470 1600,780 0,780" fill="url(#boden)"/>';
if(m==0){for(const y of[500,540,590,650,720])d+=`M0 ${y}H1600`;for(let x=-400;x<2000;x+=100)d+=`M${800+(x-800)*.55} 470L${x} 780`;return g+L(d,'rgba(90,110,140,.35)',2)+R(0,470,1600,8,bl);}
if(m==1){let z='';for(let k=0;k<6;k++)z+=R(1170-k*6,512+k*42,150+k*12,22,'#f4f4f0');for(let x=40;x<1600;x+=160)d+=`M${x} 625H${x+80}`;return g+R(0,470,1600,22,'#6ab04a')+L('M0 506H1600M0 752H1600','#f4f4f0',6)+L(d,'#f4f4f0',6)+z;}
if(m==2){for(let y=470;y<780;y+=26){d+=`M0 ${y}H1600`;for(let x=(y/26%2)*60;x<1600;x+=120)d+=`M${x} ${y}V${y+26}`;}return g+L(d,'rgba(90,60,30,.35)',2);}
if(m==3){for(const y of[505,550,610,680])d+=`M0 ${y}H1600`;for(let x=-400;x<2000;x+=130)d+=`M${800+(x-800)*.6} 470L${x} 780`;return g+L(d,'rgba(60,90,50,.3)',2)+E(560,640,330,70,'rgba(60,120,200,.25)');}
for(let k=0;k<170;k++)d+=R((k*97)%1600,474+(k*41)%296,38,16,['#5a5a66','#6a6a74','#4e4e58'][k%3]);return g+d+L('M150 560L120 770M450 560L470 770','#e8e8f0',5);}
const pinnwand=()=>`${R(-86,-64,172,128,'#d0a060','#8a6a40',6)}${[[-72,-52,52,42,'#fff8a0'],[-10,-56,44,52,'#fff'],[44,-48,32,36,'#a8e0ff'],[-66,4,58,44,'#fff'],[4,8,70,40,'#ffd0d8']].map(([x,y,w,h,c])=>R(x,y,w,h,c,'#bbb',1)+C(x+w/2,y+5,4,rot)+L(`M${x+8} ${y+h/2}H${x+w-8}M${x+8} ${y+h/2+9}H${x+w-14}`,'#8a8a90',2)).join('')}`;
const notruftafel=()=>`${R(-80,-70,160,140,bl,nb,5)}${R(-68,-58,136,36,'#fff')}${X(0,-31,'NOTRUF','24',bl)}${X(0,32,'110','54','#fff')}${P('M-56 38Q-62 22 -50 16L-44 26Q-48 30 -44 36Z','#fff')}${X(0,60,'Wer? Wo? Was?','14','#cfe0ff')}`;
const tresen=()=>`${sch(130)}${R(-130,-100,260,100,'#f4f6fa','#8a9ab0',4)}${R(-130,-62,260,14,bl)}${R(-140,-112,280,12,'#c8d4e4','#8a9ab0',2)}${R(60,-162,50,40,'#2a3440','#8a9ab0',3)}${R(66,-156,38,28,'#7ac8f0')}${L('M85 -122V-112','#8a9ab0',4)}${P('M-80 -112Q-80 -128 -66 -128Q-52 -128 -52 -112Z',gelb,'#8a6a10',2)}${C(-66,-130,3,'#8a6a10')}${X(0,-20,'EMPFANG','22',bl)}`;
const wachbuch=()=>`${sch(50)}${L('M0 -4V-112','#5a6a80',8)}${R(-40,-8,80,8,'#5a6a80')}${P('M-60 -112H60L52 -136H-52Z','#8a6a40',dk,3)}${P('M-50 -134L0 -128L50 -134L44 -152L0 -146L-44 -152Z','#fff','#8a8a90',2)}${R(-2,-148,4,20,bl)}${L('M-36 -142L-10 -139M10 -139L36 -142','#8a8a90',2)}`;
const stuehle=()=>`${sch(90)}${[-60,0,60].map(x=>R(x-24,-50,48,8,bl)+R(x-24,-96,48,46,hb,bl,3)+L(`M${x-20} -42V0M${x+20} -42V0`,gr,4)).join('')}`;
const stadtplan=()=>`${R(-90,-64,180,128,'#eef2e4','#3a5a8a',4)}${P('M-90 30Q-30 10 20 40T90 20V40Q40 50 20 60T-90 50Z','#8ac8f0')}${R(-60,-50,50,36,'#9ad070')}${L('M-90 -10H90M30 -64V64M-30 -64L-10 64','#fff',8)}${C(30,-10,9,rot,'#fff',3)}${R(48,-52,30,24,bl)}`;
const wasserspender=()=>`${sch(36)}${R(-28,-110,56,110,'#e8ecf2','#7a8aa0',3)}${R(-12,-76,24,6,gr)}${P('M-24 -110V-160Q-24 -176 0 -176Q24 -176 24 -160V-110Z','rgba(120,190,250,.7)','#3a7ab0',3)}${R(-12,-94,24,10,'#5a6a80')}${C(-8,-60,4,'#3a8ae0')}${C(8,-60,4,rot)}`;
const pflanze=()=>`${sch(40)}${[-50,-30,-10,10,30,50].map((a,k)=>P(`M0 -50Q${a} ${-100-k%2*30} ${a*1.4} ${-130-k%3*20}Q${a*.4} -90 0 -50Z`,'#3a9a4a','#1a6a2a',2)).join('')}${P('M-30 0L-36 -50H36L30 0Z','#e8e8f0','#8a9ab0',3)}${R(-36,-36,72,8,bl)}`;
const hinweistafel=()=>`${L('M-60 66V240M60 66V240','#6a6a70',8)}${R(-86,-66,172,136,'#fff','#2a5aa8',6)}${X(0,-38,'ÜBUNGSPLATZ','20',bl)}${[-12,16,44].map((y,k)=>C(-56,y,10,[rot,gruen,gelb][k])+L(`M-38 ${y}H${k==1?40:60}`,'#8a8a90',5)).join('')}`;
const vorfahrt=()=>`${L('M0 40V250','#8a8e98',8)}${P('M0 -52L52 0L0 52L-52 0Z','#fff','#2a2a30',3)}${P('M0 -36L36 0L0 36L-36 0Z',gelb)}`;
const fussampel=()=>`${sch(30)}${L('M0 0V-200','#4a4e58',8)}${R(-24,-252,48,94,'#2a2e38','#111',3)}${C(0,-228,15,rot)}${C(0,-182,15,'#1a4a2a')}${C(0,-237,3.5,'#fff')}${L('M0 -232V-222L-5 -214M0 -222L5 -214M-6 -228H6','#fff',3)}${R(-14,-130,28,36,gelb,'#8a6a10',2)}${C(0,-112,6,gr)}`;
const tretauto=()=>`${sch(70)}${P('M-70 -24V-56Q-60 -70 -30 -72L10 -100H40L60 -60H70V-24Z',bl,nb,3)}${R(-70,-52,140,8,'#fff')}${R(14,-108,14,8,'#5ab0ff')}${L('M10 -100L0 -122',gr,4)}${C(-2,-124,9,'none',gr,3)}${C(-44,-20,18,gr,'#111',3)}${C(46,-20,18,gr,'#111',3)}${C(-44,-20,6,chrom)}${C(46,-20,6,chrom)}`;
const leitkegel=()=>`${sch(70)}${[-44,0,44].map((x,k)=>P(`M${x-20} 0L${x-6} ${-60-k%2*16}H${x+6}L${x+20} 0Z`,orange,'#8a3a08',2)+R(x-24,-6,48,6,orange)+L(`M${x-13} -20H${x+13}M${x-9} -38H${x+9}`,'#fff',6)).join('')}`;
const schulweg=()=>`${R(-80,-66,160,132,'#fff','#2a5aa8',4)}${R(-70,-6,140,56,'#8a8e98')}${[-54,-30,-6,18,42].map(x=>R(x,-6,14,56,'#fff')).join('')}${C(-40,-46,10,'#f0c8a0')}${R(-48,-36,16,24,gelb)}${L('M-44 -12V0M-36 -12V0','#3a3a5a',4)}${X(28,-34,'SCHULWEG','16',bl)}`;
const radstaender=()=>`${sch(100)}${[-60,-20,20,60].map(x=>L(`M${x-14} 0V-50Q${x-14} -64 ${x} -64Q${x+14} -64 ${x+14} -50V0`,chrom,5)).join('')}${rad(-50,-36,30)}${rad(40,-36,30)}${L('M-50 -36L-14 -80L30 -80L40 -36M-14 -80L0 -36L30 -80M-16 -90H-4M30 -80L26 -96H38',gruen,5)}`;
const roller=()=>`${sch(46)}${L('M-40 -14H34L44 -124M32 -124H56','#3a3a5a',6)}${R(-34,-22,64,9,hb)}${C(-40,-10,10,gr)}${C(40,-10,10,gr)}`;
const etiketten=()=>`${R(-84,-62,168,124,'#fff',tk,4)}${[[-48,-30],[12,-34],[52,-12],[-38,24],[30,30]].map(([x,y],k)=>P(`M${x-24} ${y-12}H${x+14}L${x+24} ${y}L${x+14} ${y+12}H${x-24}Z`,['#fff8a0','#a8e0ff','#ffd0d8','#c8f0b8','#ffe0a0'][k],'#8a8a90',1.5)+C(x+14,y,3,'#fff','#555',1)+L(`M${x-16} ${y}H${x+4}`,'#6a6a70',2)).join('')}`;
const schluesselbrett=()=>`${R(-80,-50,160,100,holz,dk,4)}${[-56,-28,0,28,56].map((x,k)=>{const c=['#e0b030',chrom][k%2],y=k%2?10:2;return C(x,-30,4,chrom)+L(`M${x} -30V${y-9}`,gr,2)+C(x,y,8,'none',c,4)+R(x-3,y+8,6,18,c)+R(x+3,y+20,5,4,c);}).join('')}`;
const schirmstaender=()=>`${sch(46)}${[[-24,-170,rot],[0,-192,bl],[22,-160,gelb]].map(([x,y,c])=>L(`M${x} -40V${y}`,c,11)+L(`M${x} ${y}q0 -14 -10 -14`,gr,4)).join('')}${P('M-36 0L-40 -80H40L36 0Z',tk,'#1a3a4a',3)}${R(-40,-60,80,8,'#5a9aa8')}`;
const karteikasten=()=>`${sch(60)}${[-30,-18,-6,6,18,30].map(x=>R(x-5,-142,10,26,'#fff','#aaa',1)).join('')}${P('M-40 -100V-128H40V-100Z',tk,'#1a3a4a',2)}${R(-56,-100,112,100,holz,dk,3)}${[-90,-60,-30].map(y=>R(-48,y,96,24,'#c8a070',dk,2)+R(-8,y+9,16,6,chrom)).join('')}`;
const rucksackkiste=()=>`${sch(80)}${[[-40,'#e85a3a'],[10,'#3a9a5a'],[52,'#5a6ae0']].map(([x,c])=>P(`M${x-24} -40V-100Q${x-24} -124 ${x} -124Q${x+24} -124 ${x+24} -100V-40Z`,c,'rgba(0,0,0,.4)',2)+R(x-14,-82,28,22,'rgba(255,255,255,.3)')+L(`M${x-10} -124Q${x} -136 ${x+10} -124`,gr,3)).join('')}${R(-76,-56,152,56,'#8aa0b0','#3a4a5a',3)}${R(-76,-56,152,10,'#6a8090')}`;
const ordnungsplakat=()=>`${R(-80,-66,160,132,'#fff',tk,4)}${X(0,-40,'ORDNUNG','20',tk)}${[0,44].map(y=>R(-64,y,128,6,holz)).join('')}${[[-50,rot],[-14,bl],[22,gelb]].map(([x,c],k)=>R(x,-26,26,26,c)+X(x+13,-8,'ABC'[k],'14','#fff')+R(x+4,20,22,24,c,'#888',1)).join('')}${C(54,30,10,gruen)}`;
const fundrad=()=>`${sch(90)}${rad(-50,-36,34)}${rad(50,-36,34)}${L('M-50 -36L-12 -86L36 -86L50 -36M-12 -86L4 -36L36 -86M-18 -96H-2M36 -86L30 -104H48',tk,5)}${P('M46 -100L66 -92V-72L46 -80Z',gelb,'#8a6a10',2)}${L('M40 -104L50 -96',gr,2)}`;
const muetzenkorb=()=>`${sch(60)}${[[-34,rot],[0,'#3a8ae0'],[32,gruen]].map(([x,c])=>P(`M${x-22} -46Q${x-22} -80 ${x} -80Q${x+22} -80 ${x+22} -46Z`,c,'rgba(0,0,0,.3)',2)+C(x,-84,7,'#fff')).join('')}${P('M-60 -50H60L48 0H-48Z','#c8963a','#6a4a10',3)}${L('M-56 -34H56M-52 -18H52','#6a4a10',2)}`;
const wandtafel=()=>`${R(-110,-70,220,140,'#2a5a3a','#8a5a30',8)}${X(0,-34,'1 km = 1000 m','18','#f4f4e8')}${X(0,-4,'1 h = 60 min','18','#f4f4e8')}${L('M-70 30H60M48 20L60 30L48 40','#f4f4e8',3)}${R(-80,22,20,12,'#f4d070')}${R(-100,70,200,8,'#8a5a30')}`;
const schilderplakat=()=>`${R(-84,-64,168,128,'#fff','#c8781a',4)}${C(-42,-26,22,'#fff',rot,6)}${C(42,-26,22,'#2a6ae0')}${L('M42 -12V-38M32 -28L42 -40L52 -28','#fff',5)}${P('M-42 10L-18 50H-66Z','#fff',rot,5)}${R(20,10,44,44,'#2a6ae0')}${X(42,42,'P','30','#fff')}`;
const helmregal=()=>`${sch(80)}${R(-76,-124,152,124,'#e8e0d0','#8a7a5a',3)}${R(-76,-66,152,6,'#8a7a5a')}${[[-36,-66,rot],[34,-66,bl],[-36,-6,gelb],[34,-6,gruen]].map(([x,y,c])=>P(`M${x-26} ${y}Q${x-26} ${y-42} ${x} ${y-42}Q${x+26} ${y-42} ${x+26} ${y}Z`,c,'rgba(0,0,0,.35)',2)+L(`M${x-14} ${y-30}L${x-6} ${y-10}M${x+2} ${y-36}V${y-12}M${x+14} ${y-30}L${x+8} ${y-10}`,'rgba(255,255,255,.5)',3)).join('')}`;
const kreuzung=()=>`${sch(120)}${L('M-100 0V-62M100 0V-62',dk,7)}${R(-120,-76,240,16,holz,dk,3)}${P('M-110 -76L-80 -122H80L110 -76Z','#6ab04a','#3a7a2a',2)}${P('M-30 -76L-16 -122H16L30 -76Z','#7a7e88')}${P('M-100 -92L-95 -106H95L100 -92Z','#7a7e88')}${R(-64,-104,16,9,rot)}${R(4,-90,9,13,bl)}${L('M44 -104V-134','#333',3)}${C(44,-136,5,gruen)}${R(60,-120,14,14,'#e8d8c0')}`;
const pult=()=>`${sch(100)}${R(-90,-78,60,78,'#c89a60',dk,3)}${R(40,-78,50,78,'#c89a60',dk,3)}${R(-100,-92,200,14,holz,dk,3)}${R(-60,-112,50,20,bl)}${R(-56,-124,44,12,rot)}${L('M50 -98V-92',gr,4)}${C(50,-120,22,'#5ab0e8','#2a5aa8',3)}${P('M38 -132Q50 -138 60 -126Q54 -112 42 -116Z',gruen)}`;
const zeitplakat=()=>`${R(-84,-64,168,128,'#fff','#c8781a',4)}${R(-72,12,144,22,'#8a8e98')}${L('M-66 23H66','#fff',2)}${R(-66,-4,32,14,rot)}${C(-58,12,4,gr)}${C(-42,12,4,gr)}${L('M58 12V-34',gr,3)}${[0,1,2].map(k=>R(58+k*6,-34+(k%2)*6,6,6,gr)+R(58+k*6,-28-(k%2)*6,6,6,'#fff')).join('')}${C(-34,-36,18,'#fff',gr,3)}${L('M-34 -36V-48M-34 -36L-26 -32',gr,3)}${X(10,58,'Weg und Zeit','14','#c8781a')}`;
const westen=()=>`${sch(40)}${L('M0 0V-182',gr,6)}${L('M-30 0H30',gr,6)}${L('M-42 -172H42',gr,4)}${[-30,30].map(x=>P(`M${x-18} -172H${x+18}L${x+22} -90H${x-22}Z`,'#d8f03a','#7a8a10',2)+L(`M${x-20} -132H${x+20}M${x-21} -110H${x+21}`,'#e8e8ec',5)).join('')}`;
const buecherkiste=()=>`${sch(70)}${[-50,-30,-10,10,30,50].map((x,k)=>R(x-8,-80-k%3*8,16,60+k%3*8,['#d83a2a','#2a6ae0','#3a9a4a','#f2c14e','#8a4ac0','#f28a1a'][k],'rgba(0,0,0,.3)',1)).join('')}${R(-66,-52,132,52,holz,dk,3)}${L('M-66 -26H66',dk,2)}`;
const dienstplan=()=>`${L('M-60 60V240M60 60V240','#5a5e68',8)}${R(-86,-64,172,128,'#f4f6fa',bl,4)}${R(-86,-64,172,22,bl)}${X(0,-47,'DIENSTPLAN','15','#fff')}${[-20,6,32].map(y=>L(`M-76 ${y}H76`,'#b8c4d4',2)).join('')}${[-40,0,40].map(x=>L(`M${x} -42V56`,'#b8c4d4',2)).join('')}${[[-58,-8,hb],[-18,18,gelb],[22,-8,gruen],[58,44,hb],[-58,44,rot]].map(([x,y,c])=>R(x-14,y-8,28,14,c)).join('')}`;
const hofleuchte=()=>`${C(0,30,130,'url(#licht)')}${L('M-50 -30H0V-14',gr,5)}${R(-56,-50,10,40,gr)}${P('M-20 -14H20L26 14L0 40L-26 14Z','#fff6b0',gr,3)}${L('M-20 -14L0 40L20 -14',gr,2)}`;
const streifenwagen=()=>`${sch(130)}${P('M-130 -30V-70Q-130 -84 -110 -86L-70 -88L-40 -126H50L84 -88L118 -84Q130 -80 130 -66V-30Z','#f4f6fa','#2a3440',3)}${R(-130,-70,260,16,bl)}${P('M-36 -120L-64 -88H-2V-120Z','#9ad0f0')}${P('M6 -120V-88H74L46 -120Z','#9ad0f0')}${R(-12,-140,32,14,'#3a8ae0','#1a3a6a',2)}${X(0,-36,'POLIZEI','20',bl)}${C(-80,-28,22,'#2a2a30')}${C(80,-28,22,'#2a2a30')}${C(-80,-28,9,chrom)}${C(80,-28,9,chrom)}${C(124,-74,5,'#fff6b0')}`;
const staffel=()=>`${sch(110)}${[-50,56].map(x=>rad(x-34,-36,30)+rad(x+34,-36,30)+L(`M${x-34} -36L${x-4} -82L${x+26} -82L${x+34} -36M${x-4} -82L${x+6} -36L${x+26} -82M${x-10} -92H${x+2}M${x+26} -82L${x+22} -98H${x+36}`,bl,5)+R(x+20,-72,26,26,'#f4f6fa',bl,2)).join('')}`;
const fahnen=()=>`${sch(90)}${[-60,0,60].map((x,k)=>L(`M${x} 0V${-200+k%2*20}`,chrom,5)+C(x,-202+k%2*20,5,gelb)+P(`M${x+3} ${-196+k%2*20}Q${x+30} ${-206+k%2*20} ${x+54} ${-192+k%2*20}V${-152+k%2*20}Q${x+30} ${-166+k%2*20} ${x+3} ${-156+k%2*20}Z`,[bl,'#fff',hb][k],'rgba(0,0,0,.2)',1.5)).join('')}${R(-80,-10,160,10,'#8a8e98')}`;
const berufetafel=()=>`${R(-90,-64,180,128,'#fff8e8',bl,4)}${[[-56,'#f0c8a0'],[0,'#a8704a'],[56,'#e8b890']].map(([x,h],k)=>R(x-18,0,36,44,k==1?'#f4f6fa':bl,gr,1.5)+C(x,-16,15,h)+(k==0?R(x-16,-38,32,9,bl)+R(x-18,-30,36,4,nb):k==1?P(`M${x-18} -24Q${x} -48 ${x+18} -24Z`,'#fff',gr,2):P(`M${x-24} 56H${x+24}L${x+16} 44H${x-16}Z`,hb))).join('')}`;
const motorrad=()=>`${sch(90)}${rad(-60,-30,26)}${rad(60,-30,26)}${P('M-60 -30L-30 -70H30L60 -30Z','#f4f6fa',bl,3)}${R(-40,-82,56,14,'#2a2a30')}${L('M30 -70L44 -104M36 -104H56',gr,5)}${R(-70,-74,30,30,'#f4f6fa',bl,3)}${C(50,-90,6,'#3a8ae0')}`;
const kuebel=()=>`${sch(50)}${[[-24,'#e85a8a'],[0,gelb],[24,'#e85a8a'],[-12,'#fff'],[12,'#fff']].map(([x,c],k)=>L(`M${x} -60L${x} ${-90-k%2*16}`,gruen,3)+C(x,-92-k%2*16,9,c)).join('')}${P('M-44 0L-50 -64H50L44 0Z','#8a94a8','#4a5468',3)}${R(-50,-66,100,8,'#c8d4e4')}`;
const sPl=(n,y)=>{let d='';const x0=500-(n-1)*11;for(let k=0;k<n;k++)d+=`<circle cx="${x0+k*22}" cy="${y}" r="8" fill="${nb}" stroke="#fff" stroke-width="2"/>`;return`<rect x="${500-n*11-12}" y="${y-18}" width="${n*22+24}" height="36" rx="6" fill="${nb}" stroke="#fff" stroke-width="2"/>${d}`;};
const TSTIL=`<style>.tuer .tb{transition:transform 1.8s ease-in-out,opacity 1.8s ease-in-out}.tuer.offen .pl{opacity:0}.tuer.offen #pos1{transform:scaleX(.1)}.tuer.offen #pos2{transform:scaleX(.1)}.tuer.offen #posch{transform:rotate(-80deg)}.tuer.offen #pore{transform:translateX(-205px)}.tuer.offen #poam{transform:scaleX(.08)}.tuer.offen .por{opacity:.15}.tuer.offen .pog{opacity:1}.tuer.offen #pot1{transform:translateX(-96px)}.tuer.offen #pot2{transform:translateX(96px)}</style>`;
function tuerSchwing(n){
const fl=x=>R(x,190,100,280,'#e8eef6',bl,4)+C(x+50,260,22,'#bfe4fa',bl,4)+R(x+(x<500?86:6),320,8,50,'#8a9ab0')+R(x,420,100,14,bl);
return`${R(380,150,240,320,'#fff','#8a9ab0',5)}${R(400,190,200,280,'#cfe0f4')}${L('M400 300H600','#a8c0e0',3)}${C(500,250,90,'url(#licht)')}${[440,560].map(x=>R(x-14,200,28,6,'#fff')).join('')}${R(470,330,60,90,'#9ab4d8')}${R(380,150,240,30,bl)}${X(500,172,'FLUR','20','#fff')}
   <g id="pos1" class="tb" style="transform-origin:400px 300px">${fl(400)}</g>
   <g id="pos2" class="tb" style="transform-origin:600px 300px">${fl(500)}</g>
   <g class="tb pl">${sPl(n,340)}</g>`;
}
function tuerSchranke(n){
let s='';for(let k=0;k<6;k++)s+=R(430+k*30,372,30,16,k%2?'#fff':rot);
return`${R(380,160,240,310,'#bfe4fa')}${R(380,300,240,40,'#8ac860')}${P('M380 470L470 320H530L620 470Z','#9aa0a8')}${R(430,230,140,90,'#f4f0e0',tk,3)}${P('M420 232L500 190L580 232Z',tk)}${R(486,272,28,48,tk)}${X(500,260,'FUNDBÜRO','14',tk)}${R(360,180,30,290,'#e8ecf2','#5a6a80',3)}${R(610,180,30,290,'#e8ecf2','#5a6a80',3)}${R(352,166,46,18,bl)}${R(602,166,46,18,bl)}${R(370,360,40,50,'#f4f4f0',bl,3)}
   <g id="posch" class="tb" style="transform-origin:396px 380px">${R(396,370,214,20,'#fff','#2a2a30',2)}${s}${C(396,380,9,gr)}</g>
   <g class="tb pl">${sPl(n,440)}</g>`;
}
function tuerRegal(n){
return`${R(390,140,220,330,'#5a4a3a')}${R(410,160,180,310,'#fbeec0')}${C(500,280,100,'url(#licht)')}${R(430,190,140,90,'#2a5a3a','#8a5a30',4)}${R(410,400,180,70,'#c8a060')}
   <g id="pore" class="tb">${R(400,150,200,320,holz,dk,4)}${[230,310,390].map(y=>R(400,y,200,8,dk)).join('')}${C(440,214,14,rot)}${R(470,196,40,32,'#3a8ae0',gr,1.5)}${P('M530 230Q530 196 560 196Q590 196 590 230Z',gelb)}${C(440,290,18,'#fff',gr,2)}${P('M480 310V270Q500 256 520 270V310Z',gruen)}${R(540,278,40,32,'#c8945a',dk,2)}${E(450,382,24,10,'#6a4a3a')}${E(520,382,24,10,'#6a4a3a')}${L('M565 390V330','#5a3a8a',8)}${R(420,420,160,40,'#c8945a',dk,2)}</g>
   <g class="tb pl">${sPl(n,440)}</g>`;
}
function tuerAmpel(n){
return`${R(390,150,220,320,'#c89a60','#6a4a28',5)}${R(410,170,180,300,'#d8ecf8')}${R(410,380,180,90,'#7a7e88')}${L('M440 470L480 380M560 470L520 380','#fff',4)}${C(500,280,90,'url(#licht)')}
   <g id="poam" class="tb" style="transform-origin:410px 300px">${R(410,170,180,300,'#f4d070','#8a6a20',4)}${R(450,200,100,80,'#bfe4fa','#8a6a20',4)}${R(560,320,12,40,'#6a4a28')}${R(430,420,140,10,'#c8a040')}</g>
   ${R(614,190,36,92,'#2a2e38','#111',3)}<circle cx="632" cy="214" r="12" fill="#e83a2a" class="tb por"/><circle cx="632" cy="258" r="12" fill="#2ae05a" opacity=".15" class="tb pog"/>
   <g class="tb pl">${sPl(n,330)}</g>`;
}
function tuerTor(n){
const g=x=>{let s='';for(let k=0;k<6;k++)s+=L(`M${x+8+k*17} 200V460`,'#e8ecf2',6);return s+L(`M${x} 210H${x+100}M${x} 330H${x+100}M${x} 450H${x+100}`,'#e8ecf2',8)+R(x+30,300,40,40,bl,'#fff',2);};
return`${R(400,170,200,300,'#3a2e5a')}${R(420,300,60,170,'#5a4a7a')}${R(432,320,14,14,'#ffe08a')}${R(520,280,60,190,'#5a4a7a')}${R(540,300,14,14,'#ffe08a')}${C(500,260,80,'url(#licht)')}${R(400,420,200,50,'#5a5a62')}${R(370,150,30,320,'#c8d4e4','#5a6a80',3)}${R(600,150,30,320,'#c8d4e4','#5a6a80',3)}${C(385,140,14,'#fff6b0')}${C(615,140,14,'#fff6b0')}
   <g id="pot1" class="tb">${g(400)}</g><g id="pot2" class="tb">${g(500)}</g>
   <g class="tb pl">${sPl(n,260)}</g>`;
}
function tuer(n,bereit,def){
const dx=((def&&def.tuerX)||500)-500,art=(def&&def.tuerArt)||'schwingtuer';
const arten={schwingtuer:[tuerSchwing,'Schwingtür zum Flur mit Zahlenschloss'],schranke:[tuerSchranke,'Schranke am Übungsplatz mit Zahlenschloss'],regal:[tuerRegal,'Schiebe-Regal im Fundbüro mit Zahlenschloss'],ampeltuer:[tuerAmpel,'Tür mit Ampel und Zahlenschloss'],hoftor:[tuerTor,'Hoftor mit Zahlenschloss']};
const a=arten[art]||arten.schwingtuer;
return`${TSTIL}<g transform="translate(${dx} 0)"><g class="tuer${bereit?' bereit':''}" role="button" tabindex="0" aria-label="${a[1]}">${a[0](n)}</g></g>`;
}
const mensch=(x,y,h,hut)=>`${L(`M${x-7} ${y}V${y-30}M${x+7} ${y}V${y-30}`,nb,9)}${R(x-15,y-70,30,42,'#3a6ab0')}${R(x-15,y-56,30,5,'#fff')}${C(x,y-82,12,h)}${hut}<g class="powk" style="transform-origin:${x+13}px ${y-64}px">${L(`M${x+13} ${y-64}L${x+28} ${y-100}`,'#3a6ab0',8)}</g>${L(`M${x-13} ${y-64}L${x-20} ${y-34}`,'#3a6ab0',8)}`;
const kappe=(x,y)=>R(x-13,y-100,26,10,bl)+R(x-16,y-92,30,4,nb);
SZENARIEN.polizei={
name:"Die Polizei",
symbole:["postern","poampel","pohelm","poschild","poschluessel"],
symbolNamen:["Stern","Ampel","Helm","Schild","Schlüssel"],
emblem:`<svg viewBox="0 0 120 90" width="120" height="90" aria-hidden="true"><rect x="8" y="14" width="104" height="66" rx="10" fill="#1a4f9c"/><rect x="8" y="58" width="104" height="10" fill="#fff"/><path d="M42 20L48 34L63 34L51 43L55 57L42 49L29 57L33 43L21 34L36 34Z" fill="#f2c14e"/><rect x="78" y="22" width="20" height="40" rx="5" fill="#2a2e38" stroke="#fff" stroke-width="2"/><circle cx="88" cy="32" r="5" fill="#e83a2a"/><circle cx="88" cy="50" r="5" fill="#2ae05a"/></svg>`,
texte:{
einleitung:"Willkommen bei der Polizei! Heute dürft ihr einen Tag lang auf der Polizeiwache mithelfen. Ihr kommt in die Wache, auf den Verkehrsübungsplatz, ins Fundbüro, in die Verkehrsschule und auf den Polizeihof. Die Wachleiterin hat überall Rätsel versteckt. Jeder Durchgang hat ein Zahlenschloss. Untersucht die Gegenstände an jedem Ort. Hinter jeder gelösten Aufgabe verbirgt sich eine Ziffer. Wer alle Schlösser öffnet, bekommt am Ende eine Urkunde. Schafft ihr es?",
startKnopf:"Los geht&rsquo;s",
hinweisGeber:"Die Wachleiterin flüstert:",
richtig:"Richtig gelöst!",
falsch:["Das stimmt leider noch nicht. Versucht es noch einmal!","Die Wachleiterin schüttelt freundlich den Kopf … Prüft eure Antwort!","Fast! Lest die Aufgabe noch einmal ganz genau."],
schlossTitel:"Das Zahlenschloss am Durchgang",
schlossSymbol:"Über jedem Rad ist ein Zeichen eingeprägt. Stellt unter jedem Zeichen die Ziffer ein, die ihr dafür gefunden habt.",
schlossStelle:"Stellt jede gefundene Ziffer an der richtigen Stelle ein.",
schlossFalsch:"Das Schloss klickt – aber der Durchgang bleibt zu. Überprüft eure Ziffern!",
zeitUmTitel:"Feierabend auf der Wache!",
zeitUm:"Eure Zeit ist abgelaufen. Aber gebt nicht auf – ihr dürft weiterspielen und die Polizei trotzdem noch ganz erkunden!",
geschafft:"Ihr habt es geschafft!",
abschluss:"Geschafft! Ihr habt alle Rätsel zum Thema <b>{titel}</b> gelöst. Auf dem Polizeihof warten schon die Polizistinnen und Polizisten. Sie winken euch freundlich zu und überreichen euch eine Urkunde. Ihr seid jetzt echte Verkehrs-Expertinnen und Verkehrs-Experten!"
},
texteDu:{
einleitung:"Willkommen bei der Polizei! Heute darfst du einen Tag lang auf der Polizeiwache mithelfen. Du kommst in die Wache, auf den Verkehrsübungsplatz, ins Fundbüro, in die Verkehrsschule und auf den Polizeihof. Die Wachleiterin hat überall Rätsel versteckt. Jeder Durchgang hat ein Zahlenschloss. Untersuche die Gegenstände an jedem Ort. Hinter jeder gelösten Aufgabe verbirgt sich eine Ziffer. Wer alle Schlösser öffnet, bekommt am Ende eine Urkunde. Schaffst du es?",
falsch:["Das stimmt leider noch nicht. Versuche es noch einmal!","Die Wachleiterin schüttelt freundlich den Kopf … Prüfe deine Antwort!","Fast! Lies die Aufgabe noch einmal ganz genau."],
schlossSymbol:"Über jedem Rad ist ein Zeichen eingeprägt. Stelle unter jedem Zeichen die Ziffer ein, die du dafür gefunden hast.",
schlossStelle:"Stelle jede gefundene Ziffer an der richtigen Stelle ein.",
schlossFalsch:"Das Schloss klickt – aber der Durchgang bleibt zu. Überprüfe deine Ziffern!",
zeitUm:"Deine Zeit ist abgelaufen. Aber gib nicht auf – du darfst weiterspielen und die Polizei trotzdem noch ganz erkunden!",
geschafft:"Du hast es geschafft!",
abschluss:"Geschafft! Du hast alle Rätsel zum Thema <b>{titel}</b> gelöst. Auf dem Polizeihof warten schon die Polizistinnen und Polizisten. Sie winken dir freundlich zu und überreichen dir eine Urkunde. Du bist jetzt Verkehrs-Expertin oder Verkehrs-Experte!"
},
einfach:{
name:"Die Polizei",
symbolNamen:["Stern","Ampel","Helm","Schild","Schlüssel"],
texte:{
einleitung:"Ihr seid bei der Polizei. Ihr seht fünf Orte: die Wache, den Übungs-Platz, das Fund-Büro, die Verkehrs-Schule und den Hof. Die Chefin der Wache hat Rätsel versteckt. Jede Tür hat ein Zahlenschloss. Für jede richtige Aufgabe bekommt ihr eine Zahl. Am Ende bekommt ihr eine Urkunde. Schafft ihr es?",
falsch:["Das stimmt noch nicht. Versucht es noch einmal!","Leider falsch. Schaut noch einmal genau hin!","Fast! Lest die Aufgabe noch einmal."],
schlossTitel:"Das Zahlenschloss an der Tür",
schlossSymbol:"Über jedem Rad ist ein Zeichen. Stellt unter jedem Zeichen die passende Zahl ein.",
schlossStelle:"Stellt jede Zahl an die richtige Stelle.",
schlossFalsch:"Die Tür bleibt zu. Prüft eure Zahlen noch einmal!",
zeitUmTitel:"Die Zeit ist um!",
zeitUm:"Die Zeit ist vorbei. Aber ihr dürft weiterspielen!",
abschluss:"Super! Ihr habt alle Aufgaben zum Thema <b>{titel}</b> gelöst. Die Polizei gibt euch eine Urkunde. Alle winken euch zu!"
},
texteDu:{
einleitung:"Du bist bei der Polizei. Du siehst fünf Orte: die Wache, den Übungs-Platz, das Fund-Büro, die Verkehrs-Schule und den Hof. Die Chefin der Wache hat Rätsel versteckt. Jede Tür hat ein Zahlenschloss. Für jede richtige Aufgabe bekommst du eine Zahl. Am Ende bekommst du eine Urkunde. Schaffst du es?",
falsch:["Das stimmt noch nicht. Versuche es noch einmal!","Leider falsch. Schau noch einmal genau hin!","Fast! Lies die Aufgabe noch einmal."],
schlossSymbol:"Über jedem Rad ist ein Zeichen. Stelle unter jedem Zeichen die passende Zahl ein.",
schlossStelle:"Stelle jede Zahl an die richtige Stelle.",
schlossFalsch:"Die Tür bleibt zu. Prüfe deine Zahlen noch einmal!",
zeitUm:"Die Zeit ist vorbei. Aber du darfst weiterspielen!",
geschafft:"Du hast es geschafft!",
abschluss:"Super! Du hast alle Aufgaben zum Thema <b>{titel}</b> gelöst. Die Polizei gibt dir eine Urkunde. Alle winken dir zu!"
},
raeume:[
{titel:"Die Polizei-Wache",intro:"Hier ist es hell und freundlich. Die Polizei hilft allen Menschen. Die Tür zum Flur ist zu. Findet die Zahlen!",introDu:"Hier ist es hell und freundlich. Die Polizei hilft allen Menschen. Die Tür zum Flur ist zu. Finde die Zahlen!",
objekte:[{name:"Pinn-Wand",fund:"An der Pinn-Wand klebt:"},{name:"Notruf-Tafel",fund:"An der Tafel klebt:"},{name:"Warte-Stühle",fund:"Auf dem Stuhl liegt:"},{name:"Empfangs-Tisch",fund:"Auf dem Tisch liegt:"},{name:"Wach-Buch",fund:"Im Buch liegt:"}],
infoObjekte:[{name:"Stadt-Plan",fund:"Am Plan klebt:"},{name:"Wasser-Spender",fund:"Am Spender klebt:"},{name:"Grün-Pflanze",fund:"Bei der Pflanze liegt:"}]},
{titel:"Der Übungs-Platz",intro:"Die Sonne scheint. Hier gibt es kleine Straßen und Ampeln. Die Schranke ist zu. Findet die Zahlen!",introDu:"Die Sonne scheint. Hier gibt es kleine Straßen und Ampeln. Die Schranke ist zu. Finde die Zahlen!",
objekte:[{name:"Tafel am Zaun",fund:"An der Tafel klebt:"},{name:"Vorfahrt-Schild",fund:"Am Schild klebt:"},{name:"Fußgänger-Ampel",fund:"An der Ampel klebt:"},{name:"Tret-Auto",fund:"Im Auto liegt:"},{name:"Warn-Kegel",fund:"Unter dem Kegel liegt:"}],
infoObjekte:[{name:"Schulweg-Bild",fund:"Am Bild klebt:"},{name:"Fahrrad-Ständer",fund:"Am Ständer hängt:"},{name:"Roller",fund:"Am Roller hängt:"}]},
{titel:"Das Fund-Büro",intro:"Hier liegen verlorene Sachen. Alles hat einen Zettel. Ein Regal steht vor der Tür. Findet die Zahlen!",introDu:"Hier liegen verlorene Sachen. Alles hat einen Zettel. Ein Regal steht vor der Tür. Finde die Zahlen!",
objekte:[{name:"Zettel-Tafel",fund:"An der Tafel klebt:"},{name:"Schlüssel-Brett",fund:"Am Brett hängt:"},{name:"Schirm-Ständer",fund:"Im Ständer steckt:"},{name:"Karten-Kasten",fund:"Im Kasten liegt:"},{name:"Rucksack-Kiste",fund:"Im Rucksack liegt:"}],
infoObjekte:[{name:"Ordnungs-Bild",fund:"Am Bild klebt:"},{name:"Fund-Fahrrad",fund:"Am Fahrrad hängt:"},{name:"Mützen-Korb",fund:"Im Korb liegt:"}]},
{titel:"Die Verkehrs-Schule",intro:"Hier lernen Kinder die Regeln. An der Tür ist eine Ampel. Sie ist rot. Findet die Zahlen!",introDu:"Hier lernen Kinder die Regeln. An der Tür ist eine Ampel. Sie ist rot. Finde die Zahlen!",
objekte:[{name:"Tafel",fund:"An der Tafel klebt:"},{name:"Schilder-Bild",fund:"Am Bild klebt:"},{name:"Helm-Regal",fund:"Im Helm liegt:"},{name:"Mini-Kreuzung",fund:"Auf der Kreuzung liegt:"},{name:"Pult",fund:"Auf dem Pult liegt:"}],
infoObjekte:[{name:"Zeit-Weg-Bild",fund:"Am Bild klebt:"},{name:"Westen-Ständer",fund:"In der Weste steckt:"},{name:"Bücher-Kiste",fund:"In der Kiste liegt:"}]},
{titel:"Der Polizei-Hof",intro:"Es ist Abend. Das Polizei-Auto steht hier. Das Tor ist zu. Öffnet das letzte Schloss!",introDu:"Es ist Abend. Das Polizei-Auto steht hier. Das Tor ist zu. Öffne das letzte Schloss!",
objekte:[{name:"Dienst-Plan",fund:"Am Plan klebt:"},{name:"Hof-Lampe",fund:"An der Lampe klebt:"},{name:"Polizei-Auto",fund:"Im Auto liegt:"},{name:"Polizei-Fahrräder",fund:"In der Tasche liegt:"},{name:"Fahnen",fund:"An der Fahne hängt:"}],
infoObjekte:[{name:"Berufe-Tafel",fund:"An der Tafel klebt:"},{name:"Motor-Rad",fund:"Im Koffer liegt:"},{name:"Blumen-Kübel",fund:"Bei den Blumen liegt:"}]}
]
},
welt:{w:1600,h:780},
raeume:[
{titel:"Die Polizeiwache",
intro:"In der Polizeiwache ist es hell und freundlich. Durch die großen Fenster scheint die Sonne. Am Empfangstresen helfen die Polizistinnen und Polizisten allen, die eine Frage haben. Die Schwingtür zum Flur ist noch verschlossen. Findet die Ziffern, um sie zu öffnen!",
introDu:"In der Polizeiwache ist es hell und freundlich. Durch die großen Fenster scheint die Sonne. Am Empfangstresen helfen die Polizistinnen und Polizisten allen, die eine Frage haben. Die Schwingtür zum Flur ist noch verschlossen. Finde die Ziffern, um sie zu öffnen!",
tuerX:1250,tuerArt:"schwingtuer",
hintergrund:()=>`${defs('#e8ecf2','#b8c2d0','#f4faff')}${R(0,0,1600,470,'#f6f8fc')}${R(0,0,1600,34,'#dfe6f0')}${R(0,300,1600,170,'#e2eaf6')}${R(0,292,1600,12,bl)}${R(0,306,1600,4,'#fff')}${[[380,520],[780,900]].map(([a,b])=>R(a,90,b-a,170,'#bfe4fa','#8a9ab0',6)+L(`M${(a+b)/2} 90V260M${a} 175H${b}`,'#8a9ab0',5)+P(`M${a+10} 250L${a+50} 100H${a+70}L${a+30} 250Z`,'rgba(255,255,255,.5)')+C((a+b)/2,180,130,'url(#licht)')).join('')}${[150,650,1050,1450].map(x=>R(x-60,34,120,8,'#fff','#b8c4d4',2)+C(x,60,120,'url(#licht)')).join('')}${X(1250,100,'WACHE','30',bl)}${boden(0)}`,
objekte:[
{name:"Pinnwand",x:250,y:220,wand:true,by:-80,zeichne:pinnwand,fund:"An der Pinnwand hängt:"},
{name:"Notruftafel 110",x:650,y:210,wand:true,by:-85,zeichne:notruftafel,fund:"An der Notruftafel klebt:"},
{name:"Wartestühle",x:150,boden:700,fuss:4,by:-110,zeichne:stuehle,fund:"Auf einem Wartestuhl liegt:"},
{name:"Empfangstresen",x:450,boden:650,fuss:4,by:-180,zeichne:tresen,fund:"Auf dem Empfangstresen liegt:"},
{name:"Wachbuch auf dem Pult",x:850,boden:720,fuss:4,by:-165,zeichne:wachbuch,fund:"Im Wachbuch liegt:"}
],
infoObjekte:[{name:"Stadtplan",x:1000,y:230,wand:true,by:-80,zeichne:stadtplan,fund:"Am Stadtplan klebt:"},{name:"Wasserspender",x:1050,boden:600,fuss:4,by:-190,zeichne:wasserspender,fund:"Am Wasserspender klebt:"},{name:"Grünpflanze",x:1450,boden:740,fuss:4,by:-165,zeichne:pflanze,fund:"Neben der Grünpflanze liegt:"}]},
{titel:"Der Verkehrsübungsplatz",
intro:"Draußen auf dem Verkehrsübungsplatz scheint die Sonne. Hier gibt es kleine Straßen, Ampeln, Schilder und einen Zebrastreifen. Kinder üben mit Tretautos und Rollern, wie man sicher fährt. Die Schranke am Ausgang ist noch unten. Findet die Ziffern, um sie zu öffnen!",
introDu:"Draußen auf dem Verkehrsübungsplatz scheint die Sonne. Hier gibt es kleine Straßen, Ampeln, Schilder und einen Zebrastreifen. Kinder üben mit Tretautos und Rollern, wie man sicher fährt. Die Schranke am Ausgang ist noch unten. Finde die Ziffern, um sie zu öffnen!",
tuerX:450,tuerArt:"schranke",
hintergrund:()=>`${defs('#8a8e96','#5a5e66','#fff8d0')}${hg('poH','#3a8ae0','#9ad0f4','#e0f4fc')}${R(0,0,1600,470,'url(#poH)')}${C(1450,80,44,'#fff6b0')}${C(1450,80,180,'url(#licht)')}${[[200,70],[800,100],[1150,60]].map(([x,y])=>E(x,y,70,20,'#fff')+E(x-30,y-12,34,18,'#fff')+E(x+24,y-14,36,22,'#fff')).join('')}${P('M0 380Q300 300 600 360T1200 340T1600 360V470H0Z','#8ac860')}${[120,640,980,1380,1560].map(x=>R(x-6,300,12,120,'#6a4a2a')+C(x,290,44,'#3a8a3a')+C(x-24,310,30,'#4a9a3a')).join('')}${R(0,400,1600,8,'#f4f4f0')}${R(0,436,1600,8,'#f4f4f0')}${[...Array(41)].map((_,k)=>R(k*40,384,6,86,'#f4f4f0')).join('')}${boden(1)}`,
objekte:[
{name:"Hinweistafel am Zaun",x:800,y:230,wand:true,by:-85,zeichne:hinweistafel,fund:"An der Hinweistafel klebt:"},
{name:"Vorfahrtsschild",x:1250,y:200,wand:true,by:-70,zeichne:vorfahrt,fund:"Am Vorfahrtsschild klebt:"},
{name:"Fußgängerampel",x:150,boden:740,fuss:4,by:-270,zeichne:fussampel,fund:"An der Fußgängerampel klebt:"},
{name:"Tretauto",x:700,boden:680,fuss:4,by:-150,zeichne:tretauto,fund:"Im Tretauto liegt:"},
{name:"Leitkegel",x:1000,boden:560,fuss:4,by:-100,zeichne:leitkegel,fund:"Unter einem Leitkegel liegt:"}
],
infoObjekte:[{name:"Schulweg-Plakat",x:1480,y:240,wand:true,by:-85,zeichne:schulweg,fund:"Am Schulweg-Plakat klebt:"},{name:"Fahrradständer",x:1350,boden:700,fuss:4,by:-120,zeichne:radstaender,fund:"Am Fahrradständer hängt:"},{name:"Kinderroller",x:1500,boden:600,fuss:4,by:-145,zeichne:roller,fund:"Am Kinderroller hängt:"}]},
{titel:"Das Fundbüro",
intro:"Im Fundbüro stehen hohe Holzregale voller Fundsachen: Schirme, Mützen, Rucksäcke und sogar ein Fahrrad. An jedem Stück hängt ein Etikett. So finden alle ihre verlorenen Sachen wieder. Ein schweres Regal versperrt den Durchgang. Findet die Ziffern, um es zur Seite zu schieben!",
introDu:"Im Fundbüro stehen hohe Holzregale voller Fundsachen: Schirme, Mützen, Rucksäcke und sogar ein Fahrrad. An jedem Stück hängt ein Etikett. So finden alle ihre verlorenen Sachen wieder. Ein schweres Regal versperrt den Durchgang. Finde die Ziffern, um es zur Seite zu schieben!",
tuerX:800,tuerArt:"regal",
hintergrund:()=>`${defs('#c8a070','#8a6a40','#fff0c8')}${R(0,0,1600,470,'#d4ecee')}${R(0,0,1600,30,'#b8d8dc')}${R(0,330,1600,140,'#a8ccd2')}${R(0,322,1600,10,tk)}${[200,600,1000,1400].map(x=>L(`M${x} 30V80`,gr,3)+P(`M${x-34} 104L${x-16} 80H${x+16}L${x+34} 104Z`,tk)+C(x,130,140,'url(#licht)')).join('')}${regalW(360,690)}${regalW(920,1060)}${X(800,118,'FUNDBÜRO','30',tk)}${boden(2)}`,
objekte:[
{name:"Etikettentafel",x:250,y:220,wand:true,by:-80,zeichne:etiketten,fund:"An der Etikettentafel klebt:"},
{name:"Schlüsselbrett",x:1150,y:210,wand:true,by:-70,zeichne:schluesselbrett,fund:"Am Schlüsselbrett hängt:"},
{name:"Schirmständer",x:150,boden:700,fuss:4,by:-220,zeichne:schirmstaender,fund:"Im Schirmständer steckt:"},
{name:"Karteikasten",x:450,boden:650,fuss:4,by:-160,zeichne:karteikasten,fund:"Im Karteikasten steckt:"},
{name:"Rucksackkiste",x:1100,boden:720,fuss:4,by:-150,zeichne:rucksackkiste,fund:"In einem Rucksack liegt:"}
],
infoObjekte:[{name:"Ordnungsplakat",x:1480,y:240,wand:true,by:-85,zeichne:ordnungsplakat,fund:"Am Ordnungsplakat klebt:"},{name:"Fundfahrrad",x:1300,boden:600,fuss:4,by:-125,zeichne:fundrad,fund:"Am Fundfahrrad hängt:"},{name:"Mützenkorb",x:600,boden:740,fuss:4,by:-110,zeichne:muetzenkorb,fund:"Im Mützenkorb liegt:"}]},
{titel:"Die Verkehrsschule",
intro:"Im Klassenraum der Verkehrsschule scheint warmes Licht durch die Fenster. Hier lernen Kinder die Verkehrsregeln und die Verkehrszeichen. Auf einem Tisch steht eine kleine Kreuzung mit Autos und Ampeln. Die Ampel an der Tür zeigt noch Rot. Findet die Ziffern, damit sie grün wird!",
introDu:"Im Klassenraum der Verkehrsschule scheint warmes Licht durch die Fenster. Hier lernen Kinder die Verkehrsregeln und die Verkehrszeichen. Auf einem Tisch steht eine kleine Kreuzung mit Autos und Ampeln. Die Ampel an der Tür zeigt noch Rot. Finde die Ziffern, damit sie grün wird!",
tuerX:1300,tuerArt:"ampeltuer",
hintergrund:()=>`${defs('#c8dcb0','#8aa878','#fff0c0')}${R(0,0,1600,470,'#fbeec0')}${R(0,0,1600,30,'#f0dca0')}${R(0,360,1600,110,'#c89a60')}${R(0,352,1600,10,'#8a5a30')}${[...Array(20)].map((_,k)=>L(`M${k*80+40} 362V470`,'#a87a40',2)).join('')}${[[440,580],[1450,1580]].map(([a,b])=>R(a,70,b-a,200,'#bfe4fa','#c89a60',8)+L(`M${(a+b)/2} 70V270M${a} 170H${b}`,'#c89a60',5)+C((a+b)/2,170,170,'url(#licht)')+P(`M${a} 270L${b} 270L${b+140} 470H${a+60}Z`,'rgba(255,250,210,.25)')).join('')}${C(880,90,34,'#fff','#8a5a30',5)}${L('M880 90V68M880 90L896 98',gr,4)}${boden(3)}`,
objekte:[
{name:"Wandtafel",x:300,y:210,wand:true,by:-85,zeichne:wandtafel,fund:"An der Wandtafel klebt:"},
{name:"Schilder-Plakat",x:700,y:220,wand:true,by:-80,zeichne:schilderplakat,fund:"Am Schilder-Plakat klebt:"},
{name:"Helmregal",x:200,boden:700,fuss:4,by:-140,zeichne:helmregal,fund:"In einem Fahrradhelm liegt:"},
{name:"Modellkreuzung",x:550,boden:640,fuss:4,by:-150,zeichne:kreuzung,fund:"Auf der Modellkreuzung liegt:"},
{name:"Pult mit Globus",x:900,boden:720,fuss:4,by:-160,zeichne:pult,fund:"Auf dem Pult liegt:"}
],
infoObjekte:[{name:"Plakat Weg und Zeit",x:1050,y:230,wand:true,by:-80,zeichne:zeitplakat,fund:"Am Plakat Weg und Zeit klebt:"},{name:"Warnwesten-Ständer",x:1050,boden:600,fuss:4,by:-200,zeichne:westen,fund:"In einer Warnweste steckt:"},{name:"Bücherkiste",x:1500,boden:740,fuss:4,by:-110,zeichne:buecherkiste,fund:"In der Bücherkiste liegt:"}]},
{titel:"Der Polizeihof",
intro:"Draußen auf dem Polizeihof wird es Abend. Der Himmel leuchtet orange, und die Hofleuchte geht an. Der Streifenwagen und die Fahrräder der Fahrradstaffel sind geputzt. Die Fahnen wehen im Wind. Das Hoftor hat das letzte Zahlenschloss. Findet die Ziffern, dann wartet eine Überraschung!",
introDu:"Draußen auf dem Polizeihof wird es Abend. Der Himmel leuchtet orange, und die Hofleuchte geht an. Der Streifenwagen und die Fahrräder der Fahrradstaffel sind geputzt. Die Fahnen wehen im Wind. Das Hoftor hat das letzte Zahlenschloss. Finde die Ziffern, dann wartet eine Überraschung!",
tuerX:600,tuerArt:"hoftor",
hintergrund:()=>`${defs('#6a6a74','#3a3a44','#ffd090')}${hg('poA','#3a3a8a','#e8806a','#ffd080')}${R(0,0,1600,470,'url(#poA)')}${[[140,40],[420,60],[760,30],[1300,36],[1520,70]].map(([x,y])=>C(x,y,2.5,'#fff')).join('')}${C(300,300,60,'#ffe0a0')}${C(300,300,220,'url(#licht)')}${[...Array(9)].map((_,k)=>{const x=k*100,h=50+(k*37)%80;return R(x,300-h,90,h,'#5a4a7a')+R(x+30,316-h,14,14,'#ffe08a');}).join('')}${R(0,300,900,170,'#8a94a8','#4a5468',3)}${R(0,290,900,14,'#c8d4e4')}${R(880,110,720,360,'#e8eef6','#5a6a80',4)}${R(880,110,720,28,'#c8d4e4')}${R(880,262,720,16,bl)}${X(1240,132,'POLIZEI','22',bl)}${[[1150,160],[1520,160],[950,300],[1150,300],[1520,300]].map(([x,y])=>R(x-30,y,60,70,'#ffe08a','#5a6a80',4)+L(`M${x} ${y}V${y+70}`,'#5a6a80',3)).join('')}${boden(4)}`,
objekte:[
{name:"Dienstplan",x:200,y:230,wand:true,by:-80,zeichne:dienstplan,fund:"Am Dienstplan klebt:"},
{name:"Hofleuchte",x:1000,y:200,wand:true,by:-65,zeichne:hofleuchte,fund:"An der Hofleuchte klebt:"},
{name:"Streifenwagen",x:300,boden:700,fuss:4,by:-160,zeichne:streifenwagen,fund:"Im Streifenwagen liegt:"},
{name:"Räder der Fahrradstaffel",x:950,boden:640,fuss:4,by:-115,zeichne:staffel,fund:"In einer Fahrradtasche liegt:"},
{name:"Fahnenmasten",x:1250,boden:700,fuss:4,by:-220,zeichne:fahnen,fund:"An einem Fahnenmast hängt:"}
],
infoObjekte:[{name:"Tafel der Polizeiberufe",x:1350,y:240,wand:true,by:-82,zeichne:berufetafel,fund:"An der Tafel der Polizeiberufe klebt:"},{name:"Polizei-Motorrad",x:800,boden:740,fuss:4,by:-120,zeichne:motorrad,fund:"Im Koffer am Motorrad liegt:"},{name:"Blumenkübel",x:1450,boden:600,fuss:4,by:-125,zeichne:kuebel,fund:"Im Blumenkübel liegt:"}]}
],
tuer,
vignette:`<rect width="1000" height="600" fill="url(#vig)" pointer-events="none"/>`,
ausgang:()=>`<defs>${hg('poE','#2a3a8a','#e8806a','#ffd870')}<radialGradient id="poS"><stop offset="0" stop-color="#fff0c0" stop-opacity=".8"/><stop offset="1" stop-color="#fff0c0" stop-opacity="0"/></radialGradient></defs>
   <style>@keyframes pof{50%{transform:translateY(-10px)}}@keyframes pow{50%{transform:rotate(-30deg)}}.pofl{animation:pof 3s ease-in-out infinite}.powk{animation:pow .8s ease-in-out infinite}</style>
   <rect width="1000" height="600" fill="url(#poE)"/>${[[60,50],[240,30],[780,40],[940,90]].map(([x,y])=>C(x,y,3,'#fff6c8')).join('')}${C(500,160,240,'url(#poS)')}
   ${R(700,250,300,180,'#e8eef6','#5a6a80',3)}${R(700,330,300,14,bl)}${X(850,290,'POLIZEI','26',bl)}${[750,850,950].map(x=>R(x-20,360,40,50,'#ffe08a','#5a6a80',3)).join('')}${R(0,420,1000,180,'#4a4a56')}${R(0,420,1000,14,'#8a94a8')}
   ${[[590,bl],[630,'#fff'],[670,hb]].map(([x,c])=>L(`M${x} 420V250`,chrom,4)+P(`M${x+2} 254Q${x+16} 246 ${x+30} 258V290Q${x+16} 280 ${x+2} 286Z`,c,'rgba(0,0,0,.2)',1)).join('')}
   <g transform="translate(170 470) scale(.75)">${streifenwagen()}</g>
   <g class="pofl">${R(320,50,360,190,'#fffaf0','#c8a040',8)}${R(336,66,328,158,'none',bl,3)}${X(500,112,'URKUNDE','36',bl)}${X(500,156,'VERKEHRS-EXPERTEN','26','#2a2a30')}${U('postern',476,172,48,gelb)}${U('poampel',400,176,40,bl)}${U('pohelm',560,176,40,rot)}</g>
   ${mensch(70,570,'#f0c8a0',kappe(70,570))}${mensch(170,585,'#8a5a3a',E(170,488,16,8,'#fff','#aaa',2)+R(156,490,28,6,'#fff'))}${mensch(830,585,'#e8b890',kappe(830,585)+E(845,500,6,12,'#6a4a2a'))}${mensch(930,570,'#a8704a',kappe(930,570))}
   ${U('poschild',120,120,30,'#fff6c0')}${U('poschluessel',860,150,34,'#fff6c0')}${U('postern',260,70,26,'#fff6c0')}${U('postern',730,80,26,'#fff6c0')}`
};
const regalW=(a,b)=>{let s=R(a,120,b-a,350,'#9a6a3a',dk,4);for(const y of[200,280,360,440]){s+=R(a,y,b-a,8,dk);for(let j=0,x=a+14;x<b-40;j++,x+=46){const k=(j+y/40)%5;s+=k<2?R(x,y-40,34,40,['#e85a3a','#3a8ae0'][k],'rgba(0,0,0,.3)',1.5):k<4?P(`M${x} ${y}Q${x} ${y-34} ${x+17} ${y-34}Q${x+34} ${y-34} ${x+34} ${y}Z`,['#3a9a5a','#f2c14e'][k-2]):L(`M${x+8} ${y}V${y-60}M${x+24} ${y}V${y-56}`,'#5a3a8a',7);}s+=R(a+10,y-14,18,10,'#fff');}return s;};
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
   DIE POLIZEI in 3D: gemeinsame Bausteine für alle fünf Räume und das Schlussbild.
   Je Raum eine Datei polizei-raum<n>.js, die sich in RAEUME3D.polizei[n-1] einträgt.
   Global aus helfer3d.js: box, ball, walze, kegel, rohr, ring, strich, gruppe, teil, verschmelze, bild, schein, leuchtBild, mat, basis, GEO, V,
   zufall, textSprite, laeufer, katze, maeuschen, flacker, ausgang.
   =================================================================== */
RAEUME3D.polizei = [];
(function(){
/* Zwei neue Gegenstände je Raum (Nummer 9 und 10), damit bis zu 5 Rätsel mit je einer Wissenskarte gehen.
   [Name, Fundtext, leichter Name, leichter Fundtext] */
const NEU=[
  [['Funkpult','Auf dem Funkpult liegt:','Funk-Tisch','Auf dem Tisch liegt:'],['Aktenschrank','Im Aktenschrank liegt:','Akten-Schrank','Im Schrank liegt:']],
  [['Übungswippe','An der Übungswippe klebt:','Wippe','An der Wippe klebt:'],['Pumpstation','An der Pumpstation hängt:','Luft-Pumpe','An der Pumpe hängt:']],
  [['Kuscheltier-Regal','Im Kuscheltier-Regal liegt:','Teddy-Regal','Im Regal liegt:'],['Kofferstapel','Im obersten Koffer liegt:','Koffer-Turm','Im Koffer liegt:']],
  [['Lehrfilm-Bildschirm','Am Bildschirm klebt:','Bild-Schirm','Am Bild-Schirm klebt:'],['Maltisch','Auf dem Maltisch liegt:','Mal-Tisch','Auf dem Tisch liegt:']],
  [['Spürhund-Hütte','In der Hundehütte liegt:','Hunde-Hütte','In der Hütte liegt:'],['Waschplatz','Am Waschplatz liegt:','Wasch-Platz','Beim Eimer liegt:']]
];
const SZ3=SZENARIEN.polizei;
NEU.forEach((paar,r)=>paar.forEach(n=>{ SZ3.raeume[r].infoObjekte.push({ name:n[0], fund:n[1] }); if(SZ3.einfach) SZ3.einfach.raeume[r].infoObjekte.push({ name:n[2], fund:n[3] }); }));
})();

const PO = (function(){
const HOLZ=0xa8743a, HOLZ2=0x7a5028, HOLZ3=0x4a2a10, HELLHOLZ=0xd8aa70, LAUB=0x4f9a38, LAUB2=0x72b844, LAUB3=0x367830, TANNE=0x2f6a3a, TANNE2=0x3f8248, RINDE=0x6e4a2a, STEIN=0xa8a296, STEIN2=0x7e786c, MOOS=0x6a9a34, MOOS2=0x8cba48,
  ROT=0xd83a2a, GRUEN=0x3a9a4a, DUNKELGRUEN=0x1f5a30, BLAU=0x1a5ab0, HELLBLAU=0x6aa8e0, DUNKELBLAU=0x16325e, GELB=0xf2c14e, NEON=0xd8f030, ORANGE=0xf28a1a, BRAUN=0xb8742a, PAPPE=0xc8945a, CREME=0xf4ecd6, WEISS=0xfaf8f2, SCHWARZ=0x1c1814, GOLD=0xe8b830, METALL=0xc8ccd4, METALL2=0x6a7078, DUNKEL=0x3a3a40;
const HAUT=0xf0c098, HAUT2=0xd89868;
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
/* ---------- Polizei und Verkehr ---------- */
/* Mensch. o: { gr, farbe, hose, haar, haut, rock, kappe (Farbe), weste (Farbe), ruhig, winkt (true), phase }.
   Rückgabe wie mensch(): { g, rumpf, kopf, armL, armR } */
function person(k,par,x,z,dreh,o){
  o=o||{}; const f=mensch(par,x,z,dreh,{ gr:o.gr, kleid:o.farbe===undefined?HELLBLAU:o.farbe, rock:o.rock, hose:o.hose===undefined?0x3b4a6b:o.hose, haar:o.haar, haut:o.haut });
  if(o.weste!==undefined){ const w=gruppe(f.rumpf,0,0,0); rohr(w,.25,.32,.5,o.weste,0,1.16,0,14); [1.05,1.2].forEach(y=>walze(w,.305-(y-1.05)*.25,.045,METALL,0,y,0)); verschmelze(w); }
  if(o.kappe!==undefined){ const h=gruppe(f.kopf,0,0,0); ball(h,.32,o.kappe,0,.13,-.03,1.03,.72,1.03); box(h,.3,.04,.22,o.kappe,0,.2,.32); if(o.stern){ box(h,.34,.07,.06,WEISS,0,.2,.28); ball(h,.05,GOLD,0,.29,.27,1,1,.5); } verschmelze(h); }
  if(!o.ruhig&&k){ const p=o.phase||0; k.anim.push(t=>{ f.kopf.rotation.y=Math.sin(t*.8+p)*.3; if(o.winkt){ f.armR.rotation.z=2.3+Math.sin(t*6+p)*.4; } else f.armR.rotation.x=-.35+Math.sin(t*2+p)*.25; }); }
  return f;
}
/* Polizistin oder Polizist: blaue Uniform, Dienstmütze mit Stern, Gürtel ohne Ausrüstung. o wie person() */
function polizist(k,par,x,z,dreh,o){
  const f=person(k,par,x,z,dreh,Object.assign({ farbe:BLAU, hose:DUNKELBLAU, kappe:DUNKELBLAU, stern:true },o||{}));
  const s=gruppe(f.rumpf,0,0,0); walze(s,.31,.09,SCHWARZ,0,.93,0); box(s,.12,.1,.04,METALL,0,.93,.31); ball(s,.07,GOLD,-.13,1.36,.23,1,1,.4); [-1,1].forEach(v=>box(s,.16,.05,.2,DUNKELBLAU,v*.22,1.5,0)); verschmelze(s);
  return f;
}
/* Rad eines Fahrzeugs in der x-y-Ebene (Achse z) */
function rad(par,x,y,z,r,breite){ const w=gruppe(par,x,y,z); walze(w,r,breite,SCHWARZ,0,0,0).rotation.x=Math.PI/2; walze(w,r*.5,breite+.03,METALL,0,0,0).rotation.x=Math.PI/2; box(w,r*.7,r*.14,breite+.05,METALL2,0,0,0); return w; }
/* Streifenwagen, Räder auf dem Boden, vorn +x, Länge etwa 5, Breite 2.3, Höhe 2.2. Silber-weiß mit blauen Streifen und Blaulicht.
   Rückgabe { g, raeder:[...], blaulicht(an,t) }. Das Blaulicht ist aus, bis blaulicht(true,t) in der Bildschleife aufgerufen wird. Hindernis selbst setzen. */
function streifenwagen(par,x,z,dreh,o){
  o=o||{}; const g=gruppe(par,x,0,z); g.rotation.y=dreh||0; g.scale.setScalar(o.gr||1); g.userData.lebendig=true; const r=gruppe(g,0,0,0);
  box(r,5.0,.7,2.2,METALL,0,.82,0); box(r,1.5,.2,2.14,WEISS,1.65,1.24,0); box(r,1.0,.2,2.14,WEISS,-1.95,1.24,0);
  box(r,2.5,.75,2.05,0x8ac8e8,-.35,1.55,0); box(r,2.3,.14,2.1,WEISS,-.42,1.98,0); [-1.55,-.35,.85].forEach(px=>[-1,1].forEach(v=>box(r,.12,.78,.06,WEISS,px,1.55,v*1.03)));
  [-1,1].forEach(v=>{ box(r,5.02,.3,.03,BLAU,0,.9,v*1.11); box(r,5.02,.08,.035,NEON,0,.68,v*1.112); box(r,.28,.07,.05,DUNKEL,-.1,1.08,v*1.13); box(r,.28,.07,.05,DUNKEL,-1.25,1.08,v*1.13); ball(r,.14,WEISS,1.05,.95,v*1.12,1,1,.2); box(r,.2,.14,.2,DUNKEL,.95,1.38,v*1.2); ball(r,.14,0xfff2a0,2.48,.92,v*.75,.35,.9,1.3); box(r,.06,.18,.4,ROT,-2.5,.95,v*.75); });
  [-2.52,2.52].forEach(px=>box(r,.16,.24,2.26,DUNKEL,px,.55,0)); box(r,.04,.26,.8,DUNKEL,2.52,.9,0); box(r,.5,.1,1.5,DUNKEL,-.4,2.1,0);
  verschmelze(r);
  const raeder=[]; [-1.6,1.6].forEach(px=>[-1,1].forEach(v=>{ const w=rad(g,px,.45,v*1.08,.45,.32); verschmelze(w); raeder.push(w); }));
  const licht=[-1,1].map(v=>{ const m=mat(v<0?0x2a58c8:0x2a58c9,{emissive:0x000000}).clone(); const l=gruppe(g,-.4,2.26,v*.45); l.userData.lebendig=true; box(l,.4,.22,.55,m,0,0,0); const s=schein(l,'rgba(80,150,255,.9)',0,.15,0,1.8); s.visible=false; return { m, s }; });
  const blaulicht=(an,t)=>licht.forEach((l,i)=>{ const hell=an&&(Math.sin((t||0)*9+i*Math.PI)>0); l.s.visible=hell; l.m.emissive.setHex(hell?0x3070ff:0x000000); });
  return { g, raeder, blaulicht };
}
/* Fahrrad, Räder auf dem Boden, vorn +x, Länge etwa 2.1 (bei gr 1). o: { gr, farbe, korb (true), tasche (Farbe) } */
function fahrrad(par,x,z,dreh,o){
  o=o||{}; const g=gruppe(par,x,0,z); g.rotation.y=dreh||0; g.scale.setScalar(o.gr||1); const c=o.farbe===undefined?BLAU:o.farbe;
  [-.68,.68].forEach(px=>{ ring(g,.42,.06,SCHWARZ,px,.48,0); ring(g,.34,.018,METALL,px,.48,0); for(let i=0;i<4;i++){ const a=i*.785; strich(g,[px-Math.cos(a)*.34,.48-Math.sin(a)*.34,0],[px+Math.cos(a)*.34,.48+Math.sin(a)*.34,0],.008,METALL); } walze(g,.06,.16,DUNKEL,px,.48,0).rotation.x=Math.PI/2; });
  strich(g,[-.68,.48,0],[-.05,.42,0],.045,c); strich(g,[-.05,.42,0],[.45,1.0,0],.045,c); strich(g,[-.05,.42,0],[-.27,1.04,0],.045,c); strich(g,[-.68,.48,0],[-.25,.98,0],.035,c); strich(g,[-.26,.96,0],[.45,.98,0],.04,c); strich(g,[.68,.48,0],[.4,1.2,0],.045,c);
  box(g,.34,.08,.18,SCHWARZ,-.29,1.09,0); strich(g,[.4,1.2,0],[.33,1.32,0],.03,METALL2); strich(g,[.33,1.32,-.3],[.33,1.32,.3],.028,METALL2); [-1,1].forEach(v=>walze(g,.045,.14,SCHWARZ,.33,1.32,v*.32).rotation.x=Math.PI/2); ring(g,.12,.025,METALL2,-.05,.42,.08);
  if(o.korb){ box(g,.36,.26,.4,HELLHOLZ,.72,1.12,0); box(g,.4,.05,.44,HOLZ2,.72,1.27,0); }
  if(o.tasche!==undefined){ [-1,1].forEach(v=>box(g,.42,.34,.16,o.tasche,-.72,.78,v*.17)); box(g,.5,.05,.4,METALL2,-.7,.98,0); }
  return g;
}
/* Verkehrsschild auf Pfosten, Fuß bei y=0, Blick +z. art: 'stopp','vorfahrt','achtung','rad','fuss','parken' */
function verkehrsschild(par,x,z,art,h,dreh){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh||0; const H=h||2.4; walze(g,.06,H,METALL2,0,H/2,0); walze(g,.2,.08,DUNKEL,0,.04,0);
  const s=gruppe(g,0,H+.1,.08), scheibe=(r,n,f,tz,dr)=>{ const m=rohr(s,r,r,.05,f,0,0,tz,n); m.rotation.set(Math.PI/2,dr||0,0); return m; };
  if(art==='stopp'){ scheibe(.52,8,WEISS,0,Math.PI/8); scheibe(.45,8,ROT,.02,Math.PI/8); box(s,.58,.14,.03,WEISS,0,0,.05); }
  else if(art==='vorfahrt'){ scheibe(.55,4,WEISS,0,0); scheibe(.4,4,GELB,.02,0); }
  else if(art==='achtung'){ scheibe(.6,3,ROT,0,Math.PI); scheibe(.4,3,WEISS,.02,Math.PI); box(s,.08,.24,.02,SCHWARZ,0,.04,.05); ball(s,.05,SCHWARZ,0,-.16,.05,1,1,.4); }
  else if(art==='rad'){ scheibe(.5,24,BLAU,0); [-.2,.2].forEach(px=>ring(s,.14,.025,WEISS,px,-.08,.05)); strich(s,[-.2,-.08,.05],[0,.16,.05],.022,WEISS); strich(s,[0,.16,.05],[.2,-.08,.05],.022,WEISS); strich(s,[-.07,.16,.05],[.1,.16,.05],.022,WEISS); }
  else if(art==='fuss'){ scheibe(.5,24,BLAU,0); ball(s,.07,WEISS,0,.24,.05,1,1,.4); strich(s,[0,.15,.05],[0,-.06,.05],.04,WEISS); [-1,1].forEach(v=>{ strich(s,[0,-.06,.05],[v*.14,-.28,.05],.035,WEISS); strich(s,[0,.1,.05],[v*.16,-.02,.05],.028,WEISS); }); }
  else { box(s,.85,.85,.05,BLAU,0,0,0); box(s,.12,.55,.02,WEISS,-.14,0,.04); ring(s,.15,.055,WEISS,-.02,.13,.04,Math.PI*1.1).rotation.z=-Math.PI*.55; }
  verschmelze(g); return g;
}
/* Ampel auf Pfosten, Blick +z. Rückgabe { g, setze(n) } mit n: 0 rot, 1 gelb, 2 grün. h = Höhe der Kastenmitte, ohne Pfosten: pfosten:false */
function ampel(par,x,y,z,o){
  o=o||{}; const g=gruppe(par,x,y,z), gr=o.gr||1, H=o.h===undefined?2.4:o.h; g.userData.lebendig=true; g.scale.setScalar(gr);
  if(o.pfosten!==false){ walze(g,.08,H,METALL2,0,H/2,-.05); walze(g,.26,.1,DUNKEL,0,.05,-.05); }
  box(g,.55,1.35,.34,DUNKEL,0,H+.4,0);
  const F=[[0xff3a2a,0x4a1814],[0xffc020,0x4a3a10],[0x30e050,0x103a18]];
  const lampen=F.map((f,i)=>{ const m=basis(f[1]), y2=H+.82-i*.42; const b=ball(g,.16,m,0,y2,.17,1,1,.4); b.castShadow=false; box(g,.4,.05,.14,DUNKEL,0,y2+.18,.23); return m; });
  const setze=n=>lampen.forEach((m,i)=>m.color.setHex(F[i][i===n?0:1]));
  setze(o.an===undefined?0:o.an); return { g, setze };
}
/* Leitkegel */
function leitkegel(par,x,z,gr){ const g=gruppe(par,x,0,z); g.scale.setScalar(gr||1); box(g,.56,.08,.56,DUNKEL,0,.04,0); kegel(g,.24,.8,ORANGE,0,.46,0); walze(g,.145,.13,WEISS,0,.42,0); ball(g,.07,ORANGE,0,.86,0); return g; }
/* freundlicher Spürhund (Schäferhund), Pfoten bei y=0, schaut nach +x. Rückgabe { g, kopf, schwanz, beine }. Läuft mit laeufer() */
function hund(par,x,z,dreh,o){
  o=o||{}; const F=0xc8904a, D=0x3a2a1c, g=gruppe(par,x,0,z); g.rotation.y=dreh||0; g.scale.setScalar(o.gr||1); g.userData.lebendig=true; const r=gruppe(g,0,0,0);
  ball(r,.36,F,0,.68,0,1.65,.95,.85); ball(r,.33,D,-.08,.76,0,1.4,.8,.88); ball(r,.24,F,.45,.74,0,1,1.15,1); walze(r,.19,.09,ROT,.58,.93,0).rotation.z=-.7; ball(r,.06,GOLD,.76,.82,0);
  verschmelze(r);
  const kopf=gruppe(g,.68,1.1,0), k2=gruppe(kopf,0,0,0); ball(k2,.27,F,0,0,0); ball(k2,.17,F,.25,-.07,0,1.4,.8,.9); ball(k2,.07,SCHWARZ,.5,-.03,0); [-1,1].forEach(v=>{ const ohr=kegel(k2,.1,.28,D,-.05,.3,v*.16); ohr.rotation.x=v*.25; ball(k2,.038,SCHWARZ,.21,.08,v*.13); ball(k2,.014,WEISS,.24,.1,v*.13); }); box(k2,.09,.03,.1,0xe86a7a,.38,-.2,0); verschmelze(k2);
  const schwanz=gruppe(g,-.55,.75,0); strich(schwanz,[0,0,0],[-.35,.15,0],.085,D); strich(schwanz,[-.35,.15,0],[-.55,.42,0],.065,F);
  const beine=[[.36,.18],[.36,-.18],[-.36,.18],[-.36,-.18]].map(p=>{ const b=gruppe(g,p[0],.55,p[1]); walze(b,.08,.52,F,0,-.26,0); ball(b,.1,F,.04,-.5,0,1.25,.6,1); return b; });
  if(o.k){ o.k.anim.push(t=>{ schwanz.rotation.y=Math.sin(t*7)*.5; kopf.rotation.y=Math.sin(t*.9)*.35; if(o.laeuft) beine.forEach((b,i)=>b.rotation.z=Math.sin(t*7+(i%3?3.14:0))*.4); }); }
  return { g, kopf, schwanz, beine };
}
return { HOLZ, HOLZ2, HOLZ3, HELLHOLZ, LAUB, LAUB2, LAUB3, TANNE, TANNE2, RINDE, STEIN, STEIN2, ROT, GRUEN, DUNKELGRUEN, BLAU, HELLBLAU, DUNKELBLAU, GELB, NEON, ORANGE, BRAUN, PAPPE, CREME, WEISS, SCHWARZ, GOLD, METALL, METALL2, DUNKEL, HAUT,
  dielenBild, bretterBild, pflasterBild, kornBild, fliesenBild, ziegelBild, putzBild, tafel, mauer, huelle, zahlenschloss, viele, sparsam, tanne, laubbaum, busch, stein, wiesenschmuck, vogel, falter, freiluft, mensch, person, polizist,
  regal, warenreihe, karton, haus, lampe, topfblume, rad, streifenwagen, fahrrad, verkehrsschild, ampel, leitkegel, hund };
})();

/* Raum 1: Die Polizeiwache. Heller, freundlicher Innenraum mit großen Fenstern (Sonne), blauem Wandband, Hängelampen,
   Polizistin und Polizist an Tresen und Funkpult, Besuch am Tresen, Streifengang durch den Raum, Aquarium, Spielecke.
   Gegenstände 1 bis 8 wie im 2D-Szenario, 9 (Funkpult) und 10 (Aktenschrank) sind neu.
   Ausgang: die Schwingtür zum Flur in der Rückwand rechts, zwei blaue Flügel mit runden Fenstern, dahinter der Flur. */
RAEUME3D.polizei[0] = (function(){
const { HOLZ, HOLZ2, HOLZ3, HELLHOLZ, LAUB, LAUB2, LAUB3, ROT, GRUEN, BLAU, HELLBLAU, DUNKELBLAU, GELB, NEON, ORANGE, CREME, WEISS, SCHWARZ, GOLD, METALL, METALL2, DUNKEL } = PO;
const B=36, T=27, H=6.4, HINTEN=-13.5;
const AX=10;                      /* Mitte der Schwingtür */
const BANDBLAU=0xbcd6f2, KORK=0xc89458, ROSA=0xf2a0b4;

const hell=m=>{ m.castShadow=false; return m; };
const flach=m=>{ m.rotation.x=Math.PI/2; return m; };   /* Walze nach vorn bzw. Ring flach legen */
const quer=m=>{ m.rotation.z=Math.PI/2; return m; };    /* Walze entlang x */
const ohneSchatten=g=>g.traverse(m=>{ if(m.isMesh) m.castShadow=false; });
const lebt=(par,x,y,z)=>{ const g=gruppe(par,x,y,z); g.userData.lebendig=true; return g; };

/* ---------- Bilder ---------- */
/* Blick aus dem Fenster: blauer Himmel, Sonne, Häuser, Bäume */
function aussichtBild(){
  return bild(256,256,(g)=>{ const v=g.createLinearGradient(0,0,0,190); v.addColorStop(0,'#84c6f6'); v.addColorStop(1,'#fdf4d4'); g.fillStyle=v; g.fillRect(0,0,256,256);
    g.fillStyle='rgba(255,236,140,.5)'; g.beginPath(); g.arc(196,52,42,0,7); g.fill(); g.fillStyle='#ffe25a'; g.beginPath(); g.arc(196,52,25,0,7); g.fill();
    g.fillStyle='#ffffff'; [[50,58,20],[72,50,27],[98,60,17],[150,104,13],[166,100,17]].forEach(([x,y,r])=>{ g.beginPath(); g.arc(x,y,r,0,7); g.fill(); });
    [[14,160,'#e8b070'],[150,150,'#d8e0a8']].forEach(([x,y,f])=>{ g.fillStyle=f; g.fillRect(x,y,76,100); g.fillStyle='#b04a30'; g.beginPath(); g.moveTo(x-8,y+2); g.lineTo(x+38,y-34); g.lineTo(x+84,y+2); g.fill(); g.fillStyle='#4a78a8'; g.fillRect(x+13,y+18,18,22); g.fillRect(x+46,y+18,18,22); });
    [[118,190,30],[240,196,34],[4,206,24]].forEach(([x,y,r])=>{ g.fillStyle='#7a5030'; g.fillRect(x-4,y,8,46); g.fillStyle='#58a040'; g.beginPath(); g.arc(x,y,r,0,7); g.fill(); g.fillStyle='#78bc54'; g.beginPath(); g.arc(x-8,y-9,r*.55,0,7); g.fill(); });
    g.fillStyle='#8ac050'; g.fillRect(0,228,256,28); g.fillStyle='#a8a49a'; g.fillRect(0,242,256,14); });
}
/* Notruftafel */
function notrufBild(){
  return bild(512,448,(g)=>{ g.fillStyle='#1a4f9c'; g.fillRect(0,0,512,448); g.fillStyle='#ffffff'; g.fillRect(36,28,440,94);
    g.textAlign='center'; g.textBaseline='middle'; g.fillStyle='#1a4f9c'; g.font='700 70px Andika, Arial, sans-serif'; g.fillText('NOTRUF',256,78);
    g.fillStyle='#ffffff'; g.font='700 190px Andika, Arial, sans-serif'; g.fillText('110',304,248);
    /* Telefonhörer */
    g.strokeStyle='#ffe25a'; g.lineCap='round'; g.lineWidth=24; g.beginPath(); g.moveTo(66,196); g.quadraticCurveTo(46,266,112,306); g.stroke();
    g.lineWidth=46; g.beginPath(); g.moveTo(66,190); g.lineTo(86,202); g.stroke(); g.beginPath(); g.moveTo(98,300); g.lineTo(120,312); g.stroke();
    g.fillStyle='#d8e8ff'; g.font='700 52px Andika, Arial, sans-serif'; g.fillText('Wer? Wo? Was?',256,392); });
}
/* Stadtplan: Straßen, Fluss, Park, Häuser, roter Punkt */
function planBild(){
  return bild(512,384,(g)=>{ g.fillStyle='#f0f0e0'; g.fillRect(0,0,512,384);
    g.fillStyle='#a0d478'; g.fillRect(34,28,150,106); g.fillRect(372,236,110,70);
    g.fillStyle='#4a9a40'; [[60,56],[100,92],[148,52],[150,108],[70,110],[404,262],[448,280]].forEach(([x,y])=>{ g.beginPath(); g.arc(x,y,12,0,7); g.fill(); });
    [[230,34],[286,34],[230,84],[400,40],[452,40],[428,96],[40,180],[96,180],[40,230],[246,196],[300,196],[252,250],[370,160],[440,166]].forEach(([x,y],i)=>{ g.fillStyle=['#e8a060','#d87860','#e8c060','#9ab0d0'][i%4]; g.fillRect(x,y,40,32); });
    g.strokeStyle='#62b4ee'; g.lineWidth=34; g.beginPath(); g.moveTo(0,310); g.bezierCurveTo(130,264,230,366,330,336); g.bezierCurveTo(400,314,450,350,512,326); g.stroke();
    const weg=(p,b,f)=>{ g.strokeStyle=f; g.lineWidth=b; g.lineJoin='round'; g.beginPath(); p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])); g.stroke(); };
    const W=[[[0,156],[200,150],[340,134],[512,138]],[[208,0],[206,150],[226,290],[220,384]],[[350,0],[344,134],[352,220],[300,384]],[[0,270],[130,224],[206,172]],[[344,214],[512,208]]];
    W.forEach(p=>weg(p,24,'#8a8e98')); W.forEach(p=>weg(p,16,'#ffffff'));
    g.fillStyle='#d83a2a'; g.beginPath(); g.arc(278,106,20,0,7); g.fill(); g.strokeStyle='#ffffff'; g.lineWidth=7; g.stroke(); });
}

/* ---------- Ausgang: die Schwingtür zum Flur ---------- */
function baueTuer(k,sc,hinten){
  const Z=HINTEN;
  /* der Flur dahinter: Boden mit blauem Läufer, Wände, Fenster am Ende, Lampen, Jacken */
  const fl=gruppe(hinten,0,0,0);
  const wt=PO.putzBild('#fbf0d0');
  PO.tafel(hinten,wt,6.4,6.4,AX,3.2,Z-6.0);
  [-1,1].forEach(v=>{ const w=PO.tafel(hinten,wt,5.6,6.4,AX+v*2.9,3.2,Z-3.2); w.rotation.y=-v*Math.PI/2; });
  hell(box(fl,5.8,.04,5.6,0xb8c4d4,AX,-.012,Z-3.2)); hell(box(fl,2.2,.02,5.4,BLAU,AX,.015,Z-3.1)); [-.9,.9].forEach(v=>box(fl,.1,.01,5.4,WEISS,AX+v,.032,Z-3.1));
  [-1,1].forEach(v=>{ box(fl,.06,.3,5.4,BLAU,AX+v*2.84,1.45,Z-3.2); box(fl,.08,1.3,5.4,BANDBLAU,AX+v*2.85,.65,Z-3.2);
    [-2.0,-4.2].forEach(z=>{ ball(fl,.18,mat(0xfff2c0,{emissive:0xc8a850}),AX+v*2.72,3.9,Z+z,.7,1,1); box(fl,.1,.14,.4,METALL2,AX+v*2.82,3.68,Z+z); }); });
  box(fl,5.7,.3,.06,BLAU,AX,1.45,Z-5.94); box(fl,5.7,1.3,.08,BANDBLAU,AX,.65,Z-5.95);
  box(fl,2.5,2.1,.1,WEISS,AX,3.1,Z-5.93); PO.tafel(hinten,aussichtBild(),2.2,1.8,AX,3.1,Z-5.86); box(fl,.08,1.8,.05,WEISS,AX,3.1,Z-5.83); box(fl,2.8,.12,.4,HELLHOLZ,AX,2.0,Z-5.78);
  PO.lampe(fl,AX,4.4,Z-3.0,BLAU,.8);
  verschmelze(fl); ohneSchatten(fl);
  /* weißer Rahmen mit dunkelblauem Sturz und Schild */
  const r=gruppe(hinten,AX,0,Z);
  [-1,1].forEach(v=>{ box(r,.42,4.5,.56,WEISS,v*2.05,2.25,.2); box(r,.52,.4,.6,DUNKELBLAU,v*2.05,.2,.2); });
  box(r,4.52,.44,.56,WEISS,0,4.66,.2); box(r,4.7,.14,.62,DUNKELBLAU,0,4.95,.2); box(r,3.7,.05,.7,METALL,0,.025,.15);
  verschmelze(r);
  PO.tafel(hinten,bild(256,96,(g)=>{ g.fillStyle='#1a4f9c'; g.fillRect(0,0,256,96); g.strokeStyle='#ffffff'; g.lineWidth=6; g.strokeRect(6,6,244,84); g.fillStyle='#ffffff'; g.font='700 58px Andika, Arial, sans-serif'; g.textAlign='center'; g.textBaseline='middle'; g.fillText('FLUR',128,51); }),1.6,.6,AX,5.55,Z+.3);
  /* zwei Flügel: Drehpunkt außen, vor dem Rahmen; sie schwingen in den Raum */
  const fluegel=v=>{ /* v=-1 links, +1 rechts */
    const f=lebt(hinten,AX+v*1.82,0,Z+.59), m=-v*.9;    /* m = Mitte des Flügels */
    box(f,1.79,4.34,.14,0x3a7cc8,m,2.22,0);
    box(f,1.66,.55,.03,METALL,m,.42,.08); box(f,1.66,.12,.03,WEISS,m,2.35,.08);
    flach(walze(f,.56,.05,mat(0xd4f0ff,{emissive:0x6a90a8}),m,3.3,.075)); ring(f,.59,.1,WEISS,m,3.3,.11); ring(f,.69,.025,DUNKELBLAU,m,3.3,.11);
    strich(f,[m-.3,3.4,.115],[m-.05,3.68,.115],.028,WEISS); strich(f,[m-.14,3.2,.115],[m+.04,3.4,.115],.02,WEISS);
    /* Griffplatte zur Mitte hin */
    box(f,.2,v<0?.8:.46,.04,METALL,-v*1.6,v<0?1.65:.9,.085);
    if(v>0){ box(f,1.34,.98,.06,DUNKELBLAU,-1.0,1.72,.08); const s=PO.zahlenschloss(f,-1.0,1.62,.23); s.scale.setScalar(1.28); }
    verschmelze(f); return f; };
  const links=fluegel(-1), rechts=fluegel(1);
  const glanz=schein(hinten,'rgba(255,225,110,.4)',AX+.82,1.7,Z+1.1,1.2);
  const licht=new THREE.PointLight(0xfff0cc,.35,9,1.5); licht.position.set(AX,3.6,Z-2.6); sc.add(licht);
  k.kasten(AX,-12.95,4.6,1.0); /* geschlossene Tür */
  return ausgang(k,{ name:'Schwingtür', einfach:'Flur-Tür', steh:[AX-1.1,-10.4], durch:[AX,-15.4],
    treffer:{x:AX,y:2.3,z:-12.75,b:3.9,h:4.6,t:.9}, schildOben:[AX,5.75,-12.2], glanz:[AX,2.2,-12.5],
    bewege:(auf)=>{ const a=Math.max(0,Math.min(1,(auf-.05)/.88)), w=1.66*a*a*(3-2*a); links.rotation.y=-w; rechts.rotation.y=w; glanz.visible=auf<.05; licht.intensity=.35+.55*auf; } });
}

/* ---------- Wandschmuck ---------- */
function fenster(par,glas,x,z,dreh){
  const g=gruppe(par,x,3.15,z); g.rotation.y=dreh;
  const p=new THREE.Mesh(new THREE.PlaneGeometry(2.5,2.6),glas); p.position.set(0,0,.06); g.add(p);
  [-1.32,0,1.32].forEach(a=>box(g,a?.18:.09,2.8,.14,WEISS,a,0,.11)); [-1.35,.3,1.35].forEach(y=>box(g,2.82,y===.3?.09:.18,.14,WEISS,0,y,.11));
  box(g,3.1,.14,.45,HELLHOLZ,0,-1.5,.24);
  box(g,3.0,.3,.2,BLAU,0,1.55,.2); [0,1,2].forEach(i=>box(g,2.7,.07,.06,BANDBLAU,0,1.34-i*.12,.2));
}
function heizung(par,x){
  for(let i=0;i<11;i++) box(par,.14,.82,.22,WEISS,x-1.0+i*.2,.7,HINTEN+.24);
  [.34,1.06].forEach(y=>quer(walze(par,.05,2.3,METALL,x,y,HINTEN+.24))); [-.9,.9].forEach(a=>box(par,.08,.3,.12,METALL2,x+a,.15,HINTEN+.2));
  ball(par,.09,BLAU,x+1.2,1.06,HINTEN+.3);
}
/* Garderobe mit Uniformjacken, Mützen und Warnwesten */
function garderobe(par,x,z,dreh){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh;
  box(g,3.0,.2,.14,HOLZ,0,3.55,.09); box(g,3.0,.1,.5,HOLZ,0,3.95,.28);
  [[-.95,BLAU],[0,NEON],[.95,DUNKELBLAU]].forEach(([a,f],i)=>{ ball(g,.07,GOLD,a,3.5,.22); strich(g,[a,3.5,.2],[a-.26,3.18,.24],.025,METALL2); strich(g,[a,3.5,.2],[a+.26,3.18,.24],.025,METALL2);
    box(g,.66,1.25,.18,f,a,2.55,.24); [-1,1].forEach(v=>strich(g,[a+v*.3,3.08,.25],[a+v*.44,2.15,.28],.09,f));
    if(i===1) [2.3,2.55].forEach(y=>box(g,.68,.09,.2,METALL,a,y,.245)); else { box(g,.04,1.1,.02,METALL2,a,2.52,.34); [0,1,2].forEach(j=>ball(g,.045,GOLD,a+.1,2.9-j*.35,.34)); } });
  [-.7,.7].forEach(a=>{ walze(g,.3,.2,DUNKELBLAU,a,4.12,.3); walze(g,.34,.08,DUNKELBLAU,a,4.26,.3); box(g,.4,.04,.2,SCHWARZ,a,4.05,.58); ball(g,.06,GOLD,a,4.17,.6,1,1,.5); });
}
function uhr(k,par,x,y,z,dreh){
  const g=gruppe(par,x,y,z); g.rotation.y=dreh;
  flach(walze(g,.62,.1,WEISS,0,0,.07)); ring(g,.62,.08,BLAU,0,0,.12);
  for(let i=0;i<12;i++){ const a=i*Math.PI/6; ball(g,.035,SCHWARZ,Math.cos(a)*.48,Math.sin(a)*.48,.13); }
  box(g,.06,.34,.03,SCHWARZ,.0,.15,.15); box(g,.28,.06,.03,SCHWARZ,.12,0,.15);
  const z1=lebt(g,0,0,.18); box(z1,.035,.48,.02,ROT,0,.2,0); k.anim.push(t=>{ z1.rotation.z=-t*.8; });
}
/* Polizeistern als Wandzeichen */
function wandstern(par,x,y,z,dreh){
  const g=gruppe(par,x,y,z); g.rotation.y=dreh;
  flach(walze(g,.95,.08,BLAU,0,0,.07)); ring(g,.95,.07,GOLD,0,0,.11);
  for(let i=0;i<8;i++){ const a=i*Math.PI/4, s=gruppe(g,0,0,.15); s.rotation.z=a; const q=kegel(s,.18,i%2?.52:.74,GOLD,0,i%2?.3:.38,0); q.scale.z=.04; }
  flach(walze(g,.24,.1,WEISS,0,0,.18)); ball(g,.13,BLAU,0,0,.24,1,1,.4);
}
/* Wandbord mit Pokalen vom Sportfest */
function pokalbord(par,x,z,dreh){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh;
  [2.2,3.45].forEach((y,e)=>{ box(g,2.8,.11,.55,HELLHOLZ,0,y,.3); [-1.15,1.15].forEach(a=>strich(g,[a,y-.45,.06],[a,y-.05,.45],.05,HOLZ3));
    [-.9,0,.9].forEach((a,i)=>{ const f=(i+e)%3===0?METALL:((i+e)%3===1?GOLD:0xc8763a), s=i===1?1.15:.9;
      box(g,.34,.14,.3,HOLZ3,a,y+.12,.32); walze(g,.05,.22*s,f,a,y+.3,.32); rohr(g,.23*s,.09,.34*s,f,a,y+.41+.17*s,.32,12); [-1,1].forEach(v=>ring(g,.1,.025,f,a+v*.22*s,y+.6,.32)); }); });
}

/* ---------- Möbel und Deko am Boden ---------- */
function saeule(k,sc,x,z){
  const g=gruppe(sc,x,0,z);
  walze(g,.44,H,WEISS,0,H/2,0); walze(g,.56,.35,DUNKELBLAU,0,.17,0); walze(g,.47,.32,BLAU,0,1.55,0); walze(g,.46,.08,WEISS,0,1.55,0); walze(g,.47,.22,BLAU,0,5.15,0); walze(g,.58,.2,DUNKELBLAU,0,H-.1,0);
  verschmelze(g); k.kreis(x,z,.56); k.verdecker(g,x,z,.55);
}
function aquarium(k,par,x,z,dreh){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh;
  box(g,2.7,.95,.85,HOLZ,0,.48,0); [-.65,.65].forEach(a=>{ box(g,1.15,.7,.04,HELLHOLZ,a,.48,.44); ball(g,.06,GOLD,a*.4,.55,.48); }); box(g,2.8,.1,.95,HOLZ3,0,1.0,0);
  box(g,2.6,.12,.75,0xe8cc90,0,1.11,0); box(g,2.65,1.2,.04,0x2a78b8,0,1.7,-.37);
  [-1.3,1.3].forEach(a=>[-.38,.38].forEach(c=>box(g,.07,1.25,.07,DUNKEL,a,1.68,c))); box(g,2.72,.14,.86,DUNKEL,0,2.36,0);
  [-.9,-.6,.75,1.0].forEach((a,i)=>{ strich(g,[a,1.15,-.1],[a+(i%2?.12:-.1),1.55+(i%3)*.15,-.15],.04,i%2?LAUB2:LAUB3); ball(g,.09,i%2?LAUB:LAUB2,a,1.35,-.05,.5,1.6,.5); });
  ball(g,.22,0x8a847a,.2,1.22,0,1.3,.8,1); ball(g,.12,0xa8a296,.52,1.18,.15);
  const wasser=basis(0x7ad0ff,{transparent:true,opacity:.2,depthWrite:false}); hell(box(g,2.58,1.12,.03,wasser,0,1.73,.39));
  [[ORANGE,1.55,.1,.9,0],[GELB,1.95,0,.6,2],[ROT,1.75,.2,.75,4]].forEach(([f,y,c,tempo,p])=>{ const fi=lebt(g,0,y,c); ball(fi,.14,f,0,0,0,1.4,.9,.5); const s=kegel(fi,.1,.17,f,-.23,0,0); s.rotation.z=-Math.PI/2; s.scale.z=.03; ball(fi,.025,SCHWARZ,.13,.03,.065);
    k.anim.push(t=>{ const u=t*tempo+p; fi.position.set(Math.sin(u)*.95,y+Math.sin(u*2.3)*.1,c); fi.rotation.y=Math.cos(u)>0?0:Math.PI; }); });
  k.kasten(x,z,.95,2.8);
}
function kopierer(k,par,x,z,dreh){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh;
  box(g,1.6,1.15,1.1,0xd8dce4,0,.6,0); box(g,1.7,.24,1.2,DUNKEL,0,1.3,0); box(g,1.3,.14,1.0,0xeef0f4,-.1,1.49,-.05); box(g,.4,.1,.22,DUNKEL,.55,1.46,.55); ball(g,.05,0x40e060,.65,1.52,.55);
  [.35,.75].forEach(y=>{ box(g,1.35,.28,.04,0xeef0f4,0,y,.56); box(g,.45,.07,.05,METALL2,0,y+.03,.6); }); [-.65,.65].forEach(a=>flach(walze(g,.09,.9,SCHWARZ,a,.07,0)));
  k.kasten(x,z,1.25,1.75);
}
function muelltrenner(par,x,z){
  [BLAU,GELB,GRUEN].forEach((f,i)=>{ const a=x+i*.62; rohr(par,.28,.23,.8,f,a,.4,z,12); walze(par,.3,.1,DUNKEL,a,.85,z); ball(par,.06,METALL,a,.94,z); });
}
function fahne(k,par,x,z){
  walze(par,.34,.12,DUNKEL,x,.06,z); walze(par,.045,4.1,METALL,x,2.05,z); ball(par,.12,GOLD,x,4.16,z);
  const t=lebt(par,x+.05,3.45,z); box(t,.9,.36,.05,BLAU,.45,.36,0); box(t,.9,.36,.05,WEISS,.45,0,0); box(t,.9,.36,.05,HELLBLAU,.45,-.36,0); verschmelze(t);
  k.anim.push(s=>{ t.rotation.y=.12+Math.sin(s*1.7+x)*.18; });
}
/* Absperrpfosten mit blauem Band (Warteschlange vor dem Tresen) */
function pfosten(k,par,x1,x2,z){
  const n=2; for(let i=0;i<=n;i++){ const x=x1+(x2-x1)*i/n; walze(par,.26,.09,DUNKEL,x,.05,z); walze(par,.06,1.05,METALL,x,.55,z); ball(par,.1,METALL,x,1.12,z); }
  box(par,x2-x1,.14,.04,BLAU,(x1+x2)/2,.95,z);
  k.kasten((x1+x2)/2,z,x2-x1+.5,.4);
}
/* Spielecke: Teppich, Bauklötze, Spielzeug-Streifenwagen */
function spielecke(k,par,sc,x,z){
  hell(walze(par,2.4,.012,HELLBLAU,x,.012,z)); hell(walze(par,1.9,.012,CREME,x,.018,z)); hell(walze(par,1.5,.012,0x8ac878,x,.024,z));
  walze(par,.78,.1,HELLHOLZ,x-.5,.62,z-.2); walze(par,.12,.58,HOLZ2,x-.5,.3,z-.2); walze(par,.4,.07,HOLZ2,x-.5,.04,z-.2);
  [[-.75,.8,-.3,ROT],[-.38,.8,-.35,GELB],[-.56,1.07,-.32,BLAU],[-.3,.8,.05,GRUEN]].forEach(([a,y,c,f])=>box(par,.27,.27,.27,f,x+a,y,z+c));
  [[1.1,.14,-.7,GELB],[1.45,.14,-.4,ROT],[.9,.14,1.1,BLAU],[-1.5,.14,.9,ORANGE]].forEach(([a,y,c,f],i)=>box(par,.28,.28,.28,f,x+a,y,z+c).rotation.y=i*.6);
  const auto=PO.streifenwagen(sc,x+1.25,z+.4,-.5,{ gr:.32 }); ohneSchatten(auto.g);
  k.kasten(x,z,4.0,2.4);
}
/* Schaukasten mit alten Dienstmützen */
function vitrine(k,par,x,z){
  box(par,3.0,.7,1.1,HOLZ,x,.36,z); box(par,3.15,.1,1.22,HOLZ3,x,.76,z); box(par,2.8,.04,.95,0x8a1f3a,x,.83,z);
  [[-.9,DUNKELBLAU],[0,0x2a6a3a],[.9,WEISS]].forEach(([a,f])=>{ walze(par,.26,.22,f,x+a,.97,z); walze(par,.32,.08,f,x+a,1.12,z); box(par,.36,.04,.2,SCHWARZ,x+a,.88,z+.28); ball(par,.06,GOLD,x+a,1.0,z+.27,1,1,.5); });
  [-1.45,1.45].forEach(a=>[-.52,.52].forEach(c=>box(par,.07,.62,.07,METALL,x+a,1.1,z+c))); [-.52,.52].forEach(c=>box(par,2.96,.06,.07,METALL,x,1.42,z+c)); [-1.45,1.45].forEach(a=>box(par,.07,.06,1.1,METALL,x+a,1.42,z));
  const glas=basis(0xcfeaff,{transparent:true,opacity:.14,depthWrite:false}); hell(box(par,2.9,.58,.03,glas,x,1.11,z+.53));
  k.kasten(x,z,3.15,1.25);
}
function briefkasten(k,par,x,z){
  walze(par,.28,.08,DUNKEL,x,.04,z); walze(par,.09,.8,METALL2,x,.45,z); box(par,.95,.85,.6,BLAU,x,1.25,z); flach(walze(par,.31,.95,BLAU,x,1.66,z)).rotation.set(0,0,Math.PI/2);
  box(par,.62,.09,.04,SCHWARZ,x,1.45,z+.31); box(par,.4,.28,.03,WEISS,x,1.08,z+.31); strich(par,[x-.19,1.2,z+.335],[x,1.06,z+.335],.014,BLAU); strich(par,[x+.19,1.2,z+.335],[x,1.06,z+.335],.014,BLAU);
  k.kreis(x,z,.58);
}

/* ---------- Raum ---------- */
function baue(k){
  const sc=k.scene;
  const h=PO.huelle(k,{ B,T,H, himmelLicht:0xf6faff, grund:0x8a8070, staerke:.74, sonne:0xfff0cc, sonneStaerke:.4,
    wandBild:PO.putzBild('#eef0ec'), bodenBild:PO.fliesenBild([204,212,224],'#8c9ab0',4), bodenWdh:[6,4.5],
    leiste:BLAU, sockel:1.3, sockelFarbe:BANDBLAU, oeffnung:{x:AX,b:3.72,h:4.44} });
  sc.background=new THREE.Color(0x141a26);
  const hinten=h.hinten, links=h.links, rechts=h.rechts;
  const tuer=baueTuer(k,sc,hinten);

  /* ---------- blaues Wandband, Fenster, Wandschmuck ---------- */
  const glas=new THREE.MeshBasicMaterial({map:aussichtBild()});
  const dh=gruppe(hinten,0,0,0), Z=HINTEN;
  const bandstueck=(x1,x2)=>{ box(dh,x2-x1,.36,.06,BLAU,(x1+x2)/2,5.2,Z+.04); box(dh,x2-x1,.07,.07,WEISS,(x1+x2)/2,4.94,Z+.045); };
  bandstueck(-18,AX-2.35); bandstueck(AX+2.35,18);
  [-15.5,-6.7,1.65].forEach(x=>{ fenster(dh,glas,x,Z,0); heizung(dh,x); k.kasten(x,-13.2,2.5,.6); });
  const dl=gruppe(links,0,0,0), LX=-B/2, LD=Math.PI/2, dr=gruppe(rechts,0,0,0), RX=B/2, RD=-Math.PI/2;
  [[dl,-1],[dr,1]].forEach(([g,v])=>{ box(g,.06,.36,T,BLAU,v*(B/2-.04),5.2,0); box(g,.07,.07,T,WEISS,v*(B/2-.045),4.94,0); });
  [-8.4,-.9,7.8].forEach(z=>fenster(dl,glas,LX,z,LD));
  garderobe(dl,LX,-4.65,LD); uhr(k,dl,LX,4.05,3.6,LD); wandstern(dl,LX,3.0,11.4,LD);
  [-10.0,.8,8.2].forEach(z=>fenster(dr,glas,RX,z,RD));
  pokalbord(dr,RX,-3.7,RD); garderobe(dr,RX,4.5,RD); wandstern(dr,RX,3.0,11.7,RD); uhr(k,dr,RX,3.9,-6.7,RD);
  [dh,dl,dr].forEach(g=>{ PO.sparsam(g); ohneSchatten(g); });

  /* ---------- Hängelampen ---------- */
  const lp=gruppe(sc,0,0,0);
  [[-15.0,-9.4],[-6.8,-9.6],[1.7,-9.8],[15.6,-6.4],[-15.2,-.6],[15.4,4.8]].forEach(([x,z],i)=>PO.lampe(lp,x,5.35,z,i%2?DUNKELBLAU:BLAU,.9));
  verschmelze(lp); ohneSchatten(lp);

  /* ---------- Säulen ---------- */
  saeule(k,sc,-8.4,-1.0); saeule(k,sc,9.6,3.0);

  /* ---------- Möbel und Deko am Boden ---------- */
  const v=gruppe(sc,0,0,0);
  muelltrenner(v,-17.1,-12.5); k.kasten(-16.5,-12.5,1.9,.65);
  fahne(k,v,-17.15,-10.9); k.kreis(-17.15,-10.9,.36);
  fahne(k,v,12.7,-12.8); k.kreis(12.7,-12.8,.36);
  aquarium(k,v,17.35,-6.7,RD);
  kopierer(k,v,17.2,4.4,RD);
  pfosten(k,v,-6.8,-4.2,-1.5);
  spielecke(k,v,sc,-13.2,9.8);
  vitrine(k,v,-3.4,11.5);
  vitrine(k,v,10.4,11.5);
  briefkasten(k,v,3.4,11.6);
  muelltrenner(v,15.7,12.3); k.kasten(16.3,12.3,1.9,.65);
  PO.sparsam(v);
  /* Schatten nur von den großen Möbelteilen (weniger Zeichenaufrufe) */
  const gross=[HOLZ,HOLZ3,BLAU,0xd8dce4].map(c=>mat(c));
  v.children.forEach(m=>{ if(m.isMesh && gross.indexOf(m.material)<0) m.castShadow=false; });

  /* ---------- Bodenschmuck (flach, nicht fest) ---------- */
  const bd=gruppe(sc,0,0,0);
  /* großer Polizeistern im Boden */
  [[2.7,BLAU,.008],[2.45,WEISS,.012],[2.25,BLAU,.016]].forEach(([r,f,y])=>walze(bd,r,.008,f,1.2,y,4.2));
  for(let i=0;i<8;i++){ const s=gruppe(bd,1.2,.027,4.2); s.rotation.y=i*Math.PI/4; const l=i%2?1.35:2.0; const q=kegel(s,.45,l,GELB,0,0,-l/2); q.rotation.x=-Math.PI/2; q.scale.z=.006; }
  walze(bd,.68,.008,WEISS,1.2,.033,4.2); walze(bd,.45,.008,BLAU,1.2,.039,4.2);
  /* blauer Läufer zur Schwingtür */
  box(bd,2.4,.008,4.4,BLAU,AX,.012,-9.7); [-1.0,1.0].forEach(a=>box(bd,.12,.008,4.4,WEISS,AX+a,.019,-9.7));
  /* Fußmatte vorn */
  box(bd,4.2,.01,1.3,DUNKELBLAU,3.4,.012,13.2);
  verschmelze(bd); ohneSchatten(bd);
  /* Sonnenflecken unter den Seitenfenstern */
  const sonneTex=leuchtBild('rgba(255,224,140,.3)');
  [[-14.8,-8.0],[-14.8,-.5],[-14.8,8.2],[14.8,-9.6],[14.8,1.2],[14.8,8.6]].forEach(([x,z])=>{ const m=new THREE.Mesh(new THREE.PlaneGeometry(6,3.6),new THREE.MeshBasicMaterial({map:sonneTex,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending})); m.rotation.x=-Math.PI/2; m.position.set(x,.05,z); sc.add(m); });

  /* ---------- Licht: zwei warme Raumlichter (mit der Flurlampe drei Punktlichter) ---------- */
  [[-10,4.6,-3],[9,4.6,1]].forEach(([x,y,z])=>{ const l=new THREE.PointLight(0xffe8c0,.25,17,1.5); l.position.set(x,y,z); sc.add(l); });

  /* ---------- Leben ---------- */
  const leute=gruppe(sc,0,0,0);
  /* Polizistin tippt am Empfangstresen */
  const emp=PO.polizist(k,leute,-2.2,-6.95,.05,{ haar:0x7a3a14, ruhig:true }); k.kreis(-2.2,-6.95,.55);
  /* Polizist am Funkpult tippt */
  const funker=PO.polizist(k,leute,13.4,-4.0,0,{ haut:0xd89868, haar:0x241810, ruhig:true }); k.kreis(13.4,-4.0,.5);
  k.anim.push(t=>{ [[emp,0,-1.55],[funker,2,-1.2]].forEach(([f,p,a])=>{ f.armL.rotation.x=a+Math.sin(t*11+p)*.07; f.armR.rotation.x=a+Math.sin(t*11+p+2.4)*.07; }); /* tippende Hände */
    const u=Math.sin(t*.45); emp.kopf.rotation.y=u>0?-.45*Math.min(1,u*2):0; emp.kopf.rotation.x=u>0?0:.18; funker.kopf.rotation.y=Math.sin(t*.7+1)*.4; });
  /* Polizist begrüßt winkend an der Seite */
  PO.polizist(k,leute,-14.6,-9.3,.7,{ gr:1.05, haar:0xc89040, winkt:true, phase:2 }); k.kreis(-14.6,-9.3,.55);
  /* Besuch am Tresen: Mutter mit Kind */
  PO.person(k,leute,-3.7,-3.6,Math.PI-.15,{ rock:true, farbe:ROT, haar:0x3a2414, phase:1 }); k.kreis(-3.7,-3.6,.55);
  PO.person(k,leute,-4.9,-3.5,Math.PI+.3,{ gr:.68, farbe:GELB, haar:0xa85a20, winkt:true, phase:4 }); k.kreis(-4.9,-3.5,.4);
  /* Streifengang durch den Raum (nicht fest); die Figur schaut nach +z, laeufer() erwartet +x */
  const weg=gruppe(sc,0,0,0), gang=PO.polizist(k,weg,0,0,Math.PI/2,{ haar:0x5a3418, ruhig:true });
  const mappe=gruppe(gang.armL,-.2,-.62,.06); box(mappe,.1,.44,.36,GELB,0,0,0);
  laeufer(k,weg,[[-5.2,8.4],[-5.2,1.4],[6.6,1.4],[6.6,8.4]],1.3,1.0,7);
  k.anim.push(t=>{ gang.armR.rotation.x=Math.sin(t*5)*.4; });

  /* kleine Teile der Figuren werfen keinen Schatten */
  [...leute.children,weg.children[0]].forEach(f=>{ const rumpf=f.children[0]; if(rumpf) rumpf.children.slice(1).forEach(ohneSchatten); });

  return { tuer, start:[3.2,-.8] };
}

/* Verstecke für die Edelsteine */
const verstecke=[[-14.6,-11.4],[-8.2,-9.4],[1.2,-9.2],[6.6,-8.2],[13.0,-9.4],[-14.4,-6.0],[-9.8,-5.0],[2.8,-5.6],[7.4,-3.2],[15.0,1.4],
  [-15.0,.8],[-10.8,1.8],[-2.2,-.4],[6.2,-.2],[12.8,5.6],[-12.8,6.4],[-7.2,9.4],[.2,9.4],[7.6,9.2],[14.0,11.0]];

/* Gegenstände: Reihenfolge = ort 1 bis 10. steh = Platz der Figur davor, treffer = Tippfläche [Breite, Höhe, Tiefe] */
const gegenstaende=[
  { x:-11.1, z:HINTEN, wand:'hinten', steh:[-11.1,-11.3], kasten:[3.8,.8], treffer:[3.9,3.0,.8], trefferY:1.55, baue(g){ /* 1 Pinnwand */
      box(g,3.7,2.7,.08,KORK,0,3.05,.08);
      [-1.9,1.9].forEach(a=>box(g,.16,2.98,.18,HOLZ2,a,3.05,.1)); [1.66,4.44].forEach(y=>box(g,3.96,.16,.18,HOLZ2,0,y,.1));
      for(let i=0;i<50;i++) box(g,.05,.04,.01,i%2?0xa87438:0xe0b070,-1.75+((i*37)%35)*.1,1.85+((i*23)%24)*.1,.125);
      [[-1.15,3.72,.95,.8,0xfff49a,.07],[.05,3.8,.85,.95,WEISS,-.05],[1.2,3.65,.75,.65,0xa8dcff,.08],[-1.05,2.5,1.1,.85,WEISS,-.06],[.2,2.4,.95,.7,0xffc8d4,.05],[1.28,2.55,.7,.95,0xc4f0b0,-.09]].forEach(([x,y,w,hh,f,dr],i)=>{
        const z=gruppe(g,x,y,.15+i*.002); z.rotation.z=dr; box(z,w,hh,.02,f,0,0,0); ball(z,.065,[ROT,BLAU,GRUEN][i%3],0,hh/2-.09,.04);
        if(i===3){ /* gemaltes Haus mit Sonne */ box(z,.36,.28,.02,ORANGE,-.14,-.2,.015); const d=kegel(z,.28,.22,ROT,-.14,.05,.015); d.scale.z=.04; ball(z,.1,GELB,.3,.05,.015,1,1,.2); box(z,.9,.06,.02,GRUEN,0,-.36,.015); }
        else for(let j=0;j<3;j++) box(z,w*(j===2?.45:.7),.035,.01,0x6a6a78,j===2?-w*.12:0,hh*.12-j*hh*.2,.016); });
      ohneSchatten(g); } },
  { x:-2.35, z:HINTEN, wand:'hinten', steh:[-2.35,-11.2], kasten:[3.0,.8], treffer:[3.0,2.9,.8], trefferY:1.55, baue(g){ /* 2 Notruftafel 110 */
      box(g,2.9,2.6,.1,DUNKELBLAU,0,3.0,.08); PO.tafel(g,notrufBild(),2.66,2.33,0,3.0,.145);
      [-1.4,1.4].forEach(a=>box(g,.12,2.7,.16,METALL,a,3.0,.1)); [1.68,4.32].forEach(y=>box(g,2.92,.12,.16,METALL,0,y,.1));
      ball(g,.2,mat(0x3a80ff,{emissive:0x1a48b0}),0,4.52,.2,1.3,1,1); box(g,.6,.09,.24,DUNKEL,0,4.38,.2); ohneSchatten(g); } },
  { x:-12.8, z:-2.6, steh:[-12.8,-.6], kasten:[4.5,1.35], treffer:[4.5,2.3,1.35], baue(g){ /* 3 Wartestühle */
      quer(walze(g,.09,4.2,METALL2,0,.55,0)); [-1.9,1.9].forEach(a=>{ box(g,.14,.55,.14,METALL2,a,.28,0); box(g,.18,.1,1.1,METALL2,a,.05,0); });
      [-1.42,0,1.42].forEach(a=>{ box(g,1.24,.18,1.0,BLAU,a,.73,.06); box(g,1.1,.08,.86,HELLBLAU,a,.85,.08);
        box(g,1.24,1.0,.16,BLAU,a,1.55,-.48); box(g,1.0,.66,.06,HELLBLAU,a,1.6,-.38); quer(walze(g,.08,1.2,BLAU,a,2.05,-.48));
        [-.4,.4].forEach(c=>strich(g,[a+c,.62,-.4],[a+c,1.15,-.5],.05,METALL2)); });
      [-2.12,-.71,.71,2.12].forEach(a=>{ strich(g,[a,.6,.1],[a,1.14,.18],.045,METALL2); box(g,.14,.09,.75,DUNKEL,a,1.17,.02); }); } },
  { x:-1.4, z:-5.7, steh:[-.6,-3.5], kasten:[5.6,1.6], treffer:[5.6,2.3,1.6], baue(g){ /* 4 Empfangstresen */
      box(g,5.3,1.15,1.3,WEISS,0,.62,0); box(g,5.35,.14,1.34,DUNKELBLAU,0,.08,0); box(g,5.36,.3,.05,BLAU,0,.92,.66); box(g,5.36,.05,.05,NEON,0,.71,.662);
      [-2.69,2.69].forEach(a=>box(g,.05,.3,1.36,BLAU,a,.92,0));
      box(g,5.65,.14,1.62,HELLHOLZ,0,1.27,.04); box(g,5.65,.07,.06,HOLZ2,0,1.27,.86);
      PO.tafel(g,bild(384,80,(c)=>{ c.fillStyle='#ffffff'; c.fillRect(0,0,384,80); c.fillStyle='#1a4f9c'; c.font='700 54px Andika, Arial, sans-serif'; c.textAlign='center'; c.textBaseline='middle'; c.fillText('EMPFANG',192,43); }),1.9,.4,0,.44,.665);
      /* Bildschirm (Rückseite zum Besuch), Tastatur */
      box(g,1.0,.68,.1,DUNKEL,.9,1.85,.02); box(g,.6,.4,.05,METALL2,.9,1.85,.09); walze(g,.06,.3,METALL2,.9,1.45,-.02); box(g,.5,.05,.35,METALL2,.9,1.36,0); box(g,.85,.07,.3,DUNKEL,-.75,1.37,-.46);
      /* Tischklingel, Stiftebecher, Hörer */
      walze(g,.2,.05,DUNKEL,-1.9,1.37,.35); ball(g,.17,GOLD,-1.9,1.43,.35,1,.75,1); ball(g,.045,GOLD,-1.9,1.58,.35);
      walze(g,.13,.28,BLAU,2.2,1.48,.2); [[-.06,ROT],[.01,GELB],[.07,GRUEN]].forEach(([a,f])=>strich(g,[2.2+a,1.5,.2],[2.2+a*2.4,1.86,.2],.022,f));
      box(g,.55,.18,.4,DUNKEL,-2.15,1.43,-.25); quer(walze(g,.07,.42,SCHWARZ,-2.15,1.6,-.25)); [-.22,.22].forEach(a=>ball(g,.1,SCHWARZ,-2.15+a,1.58,-.25)); } },
  { x:-8.8, z:4.6, steh:[-8.8,6.5], r:.95, treffer:[2.0,2.4,1.5], baue(g){ /* 5 Wachbuch auf dem Pult */
      walze(g,.7,.12,HOLZ3,0,.06,0); walze(g,.5,.1,HOLZ2,0,.17,0); box(g,.3,1.1,.3,HOLZ,0,.75,0); walze(g,.24,.1,GOLD,0,1.25,0);
      const p=gruppe(g,0,1.45,0); p.rotation.x=.48; box(p,1.85,.12,1.25,HOLZ,0,0,0); box(p,1.85,.12,.09,HOLZ3,0,.08,.62);
      box(p,1.62,.07,1.04,DUNKELBLAU,0,.09,-.02);
      [-1,1].forEach(v=>{ const s=gruppe(p,v*.38,.16,-.03); s.rotation.z=v*.07; box(s,.72,.08,.92,WEISS,0,0,0); box(s,.4,.012,.07,DUNKELBLAU,0,.046,-.32); for(let j=0;j<5;j++) box(s,j===4?.3:.54,.012,.035,0x7a7a88,j===4?-.12:0,.046,-.16+j*.12); });
      box(p,.07,.04,1.15,ROT,.02,.2,.06); box(p,.07,.22,.04,ROT,.02,.1,.66);
      strich(p,[.84,.12,.25],[.96,.12,-.2],.03,SCHWARZ); ball(p,.045,GOLD,.96,.12,-.2); } },
  { x:5.35, z:HINTEN, wand:'hinten', steh:[5.0,-11.1], kasten:[3.4,.8], treffer:[3.4,2.9,.8], trefferY:1.55, baue(g){ /* 6 Stadtplan */
      PO.tafel(g,planBild(),3.1,2.33,0,3.0,.14);
      [-1.62,1.62].forEach(a=>box(g,.14,2.6,.16,HOLZ,a,3.0,.11)); [1.76,4.24].forEach(y=>box(g,3.38,.14,.16,HOLZ,0,y,.11));
      /* Stecknadeln */
      [[.13,3.52,ROT],[-.9,2.75,GELB],[1.0,2.55,GRUEN]].forEach(([x,y,f])=>{ strich(g,[x,y,.15],[x+.03,y+.09,.3],.018,METALL); ball(g,.09,f,x+.04,y+.12,.33); });
      box(g,1.2,.1,.22,HOLZ2,0,1.62,.16); ohneSchatten(g); } },
  { x:-16.85, z:3.6, dreh:Math.PI/2, steh:[-14.9,3.6], kasten:[1.3,1.6], treffer:[1.6,3.2,1.4], baue(g,k){ /* 7 Wasserspender */
      box(g,1.15,1.55,.95,WEISS,0,.84,0); box(g,1.2,.12,1.0,METALL2,0,.07,0); box(g,1.2,.12,1.0,BLAU,0,1.66,0);
      box(g,.8,.55,.05,0x8a98ac,0,1.15,.47); [[-.22,BLAU],[.22,ROT]].forEach(([a,f])=>{ box(g,.16,.18,.16,f,a,1.38,.55); walze(g,.04,.12,METALL,a,1.24,.57); });
      box(g,.8,.07,.28,METALL2,0,.9,.58); walze(g,.09,.2,WEISS,-.22,1.04,.6); box(g,.6,.4,.04,BANDBLAU,0,.45,.485);
      /* Becherrohr an der Seite */
      walze(g,.13,.75,WEISS,.72,1.15,.1); [0,1,2,3].forEach(i=>walze(g,.145,.03,BLAU,.72,.85+i*.2,.1));
      /* große Wasserflasche mit Blubberblasen */
      walze(g,.2,.18,BLAU,0,1.8,0);
      const wasser=basis(0x5ab8ff,{transparent:true,opacity:.55,depthWrite:false});
      hell(rohr(g,.46,.22,.25,wasser,0,1.99,0,18)); hell(walze(g,.46,.72,wasser,0,2.47,0)); hell(ball(g,.46,basis(0xbfe8ff,{transparent:true,opacity:.45,depthWrite:false}),0,2.83,0,1,.4,1));
      [2.25,2.65].forEach(y=>flach(ring(g,.47,.025,0x3a90d8,0,y,0)));
      const blasen=[0,1,2,3].map(i=>{ const b=lebt(g,0,2.1,0); hell(ball(b,.055+(i%2)*.025,basis(0xffffff),0,0,0)); return b; });
      k.anim.push(t=>blasen.forEach((b,i)=>{ const u=(t*.55+i*.27)%1; b.position.set(Math.sin(i*2.1+u*5)*.2,2.08+u*.8,.42*Math.cos(i*.9)*.5+.26); }));
      verschmelze(g); k.verdecker(g,-16.85,3.6,.8); } },
  { x:15.7, z:8.6, steh:[13.5,8.6], r:1.0, treffer:[2.4,3.4,2.2], baue(g,k){ /* 8 Grünpflanze */
      rohr(g,.78,.55,1.0,WEISS,0,.5,0,18); flach(ring(g,.76,.07,BLAU,0,.98,0)); flach(ring(g,.68,.08,BLAU,0,.5,0)); walze(g,.72,.06,0x5a3a1e,0,.99,0);
      for(let i=0;i<16;i++){ const a=i*2.4, aus=.45+(i%4)*.18, hoch=3.15-(i%4)*.36-(i%3)*.12, f=[LAUB,LAUB2,LAUB3][i%3];
        const px=Math.cos(a)*aus, pz=Math.sin(a)*aus;
        strich(g,[px*.15,1.0,pz*.15],[px*.75,hoch-.2,pz*.75],.035,LAUB3);
        const bl=gruppe(g,px,hoch,pz); bl.rotation.y=-a; const s=gruppe(bl,0,0,0); s.rotation.z=-.45-(i%4)*.12; ball(s,.3,f,.05,0,0,1.75,.17,.95); strich(s,[-.4,.055,0],[.5,.055,0],.012,LAUB3); }
      verschmelze(g); k.verdecker(g,15.7,8.6,1.0); } },
  { x:13.4, z:-2.7, steh:[13.0,-.6], kasten:[4.6,1.7], treffer:[4.6,2.6,1.7], baue(g,k){ /* 9 Funkpult */
      box(g,4.5,.16,1.6,HELLHOLZ,0,1.04,0); [-2.05,2.05].forEach(a=>box(g,.3,.98,1.4,DUNKELBLAU,a,.49,0)); box(g,3.9,.8,.12,BLAU,0,.55,.55);
      /* Funkzeichen vorn */
      ball(g,.09,WEISS,0,.55,.63,1,1,.4); [.22,.38].forEach(r=>[-1,1].forEach(v=>{ const q=ring(g,r,.025,WEISS,0,.55,.63,Math.PI*.55); q.rotation.z=v>0?-Math.PI*.275:Math.PI*.725; }));
      /* Bildschirme links und rechts, zur Mitte gedreht */
      [-1,1].forEach(v=>{ const m=gruppe(g,v*1.55,1.12,.02); m.rotation.y=-v*.4; walze(m,.06,.28,METALL2,0,.14,0); box(m,.42,.05,.3,METALL2,0,.03,0); box(m,1.05,.72,.1,DUNKEL,0,.62,0); box(m,.92,.6,.02,mat(0x2a70c0,{emissive:0x14406a}),0,.62,.06);
        if(v<0) [.18,.0,-.18].forEach((y,i)=>box(m,i===1?.5:.7,.05,.01,0xbfe4ff,i===1?-.1:0,.62+y,.075)); else { ring(m,.2,.018,0xbfe4ff,0,.62,.075); ring(m,.09,.018,0xbfe4ff,0,.62,.075); ball(m,.035,0x80ff90,.1,.72,.08); } });
      /* Funkgerät mit Drehknöpfen, Standmikrofon, Kopfhörer, Tastatur */
      box(g,1.1,.42,.5,DUNKEL,-.2,1.33,.2); [-.5,-.22,.06].forEach(a=>flach(walze(g,.075,.07,METALL,-.2+a+.02,1.27,.48))); [0,1,2,3,4].forEach(i=>box(g,.05,.16,.02,METALL2,.12+i*.07,1.4,.46));
      walze(g,.2,.07,SCHWARZ,.75,1.15,.3); strich(g,[.75,1.15,.3],[.75,1.6,.18],.03,METALL2); strich(g,[.75,1.6,.18],[.68,1.75,-.1],.03,METALL2); ball(g,.12,SCHWARZ,.67,1.77,-.15,1,1,1.2);
      ring(g,.25,.04,SCHWARZ,-.2,1.58,.2,Math.PI); [-.25,.25].forEach(a=>ball(g,.13,ROT,-.2+a,1.62,.2,.7,1,1));
      box(g,1.0,.07,.34,DUNKEL,0,1.15,-.62);
      /* Antenne mit Kugel */
      walze(g,.035,1.5,METALL,-2.1,1.85,-.55); ball(g,.1,ROT,-2.1,2.62,-.55); [2.0,2.28].forEach(y=>quer(walze(g,.025,.36,METALL,-2.1,y,-.55)));
      /* blinkende Lämpchen */
      const L=[0x40ff60,0xffd030,0xff4030,0x40b0ff,0x40ff60,0xffd030].map((f,i)=>{ const q=lebt(g,(i<3?-1.55+i*.28:.99+(i-3)*.28),.85,.63); hell(ball(q,.07,basis(f),0,0,0,1,1,.6)); return q; });
      k.anim.push(t=>L.forEach((q,i)=>{ q.visible=Math.sin(t*(2.2+i*.7)+i*1.9)>-.45; })); } },
  { x:15.5, z:-12.9, steh:[15.2,-10.9], kasten:[3.4,1.15], treffer:[3.4,4.2,1.15], baue(g){ /* 10 Aktenschrank */
      const F=0x8a9cb4, F2=0xaabcd2;
      box(g,3.2,3.2,.9,F,0,1.7,-.02); box(g,3.3,.14,1.0,DUNKEL,0,.07,0); box(g,3.36,.12,1.04,METALL2,0,3.34,0);
      for(let s=0;s<3;s++) for(let r=0;r<4;r++){ const a=-1.04+s*1.04, y=.52+r*.76; if(s===1&&r===2) continue;
        box(g,.94,.66,.07,F2,a,y,.46); box(g,.4,.15,.02,WEISS,a,y+.14,.51); box(g,.24,.03,.02,[ROT,BLAU,GRUEN,ORANGE][(s+r)%4],a,y+.14,.525); box(g,.42,.07,.08,METALL,a,y-.12,.53); }
      /* eine Schublade steht offen, darin bunte Mappen */
      box(g,.9,.62,.02,DUNKEL,0,2.04,.44); box(g,.94,.06,.5,F2,0,1.75,.7); [-.45,.45].forEach(a=>box(g,.05,.36,.5,F2,a,1.9,.7));
      [GELB,ROT,GRUEN,ORANGE,HELLBLAU].forEach((f,i)=>{ box(g,.8,.46,.04,f,0,2.05+(i%2)*.04,.52+i*.085); box(g,.2,.09,.04,f,-.26+i*.13,2.32+(i%2)*.04,.52+i*.085); });
      box(g,.94,.46,.07,F2,0,1.9,.98); box(g,.4,.13,.02,WEISS,0,1.99,1.025); box(g,.42,.07,.08,METALL,0,1.81,1.05);
      /* Ordner obendrauf */
      [[-1.15,ROT],[-.88,BLAU],[-.61,GELB],[-.34,GRUEN]].forEach(([a,f])=>{ box(g,.24,.75,.55,f,a,3.78,-.05); box(g,.14,.22,.02,WEISS,a,3.86,.235); ball(g,.05,DUNKEL,a,3.56,.235,1,1,.4); });
      box(g,.9,.45,.65,PO.PAPPE,.85,3.62,-.05); box(g,.96,.1,.7,0xb07a40,.85,3.89,-.05); ohneSchatten(g); } }
];

return { titel:'Die Polizeiwache', breite:B, tiefe:T, oben:['22,30,48','60,76,108','128,146,180'], baue, gegenstaende, verstecke };
})();

/* Raum 2: Der Verkehrsübungsplatz. Draußen bei Sonne: kleine Straßen mit Markierungen, Zebrastreifen, Ampeln,
   Verkehrszeichen, Zaun, Bäume und eine Häuserreihe als Horizont; Kinder auf Fahrrädern und zu Fuß, eine Polizistin, Vögel.
   Gegenstände 1 bis 8 wie im 2D-Szenario, 9 und 10 sind neu.
   Ausgang: die rot-weiße Schranke im Zaun hinten links; sie hebt sich, dahinter führt der Weg weiter. */
RAEUME3D.polizei[1] = (function(){
const B=36, T=27;
const EX=-8, ZZ=-10;             /* Mitte der Schranke und Linie des Zauns */
const HIMMEL=0xa8dcfa;
const ASPHALT=0x5e626c, RAND=0xd8d2c4, ZAUN=0x2f7a52;
const ohneSchatten=g=>g.traverse(m=>{ m.castShadow=false; });
/* Straßen: [x1,x2,z1,z2] */
const STRASSEN=[[-13.8,13.8,-6.8,-4],[-13.8,13.8,5.6,8.4],[-13.8,-11,-4,5.6],[11,13.8,-4,5.6],[1.2,4,-4,5.6]];

/* ---------- Boden, Straßen, Markierungen ---------- */
function platte(par,x1,x2,z1,z2,y,farbe){ const m=box(par,x2-x1,.01,z2-z1,farbe,(x1+x2)/2,y-.005,(z1+z2)/2); m.castShadow=false; return m; }
function strassen(k,D){
  const sc=PO.freiluft(k,{ himmelLicht:0xf0f8ff, grund:0x5c7040, staerke:.74, sonne:0xffeec4, sonneStaerke:.52 });
  sc.fog=new THREE.Fog(HIMMEL,50,120);
  STRASSEN.forEach(s=>platte(D,s[0],s[1],s[2],s[3],.008,ASPHALT));
  /* helle Randsteine */
  const quer=(x1,x2,z)=>platte(D,x1,x2,z-.11,z+.11,.026,RAND), laengs=(z1,z2,x)=>platte(D,x-.11,x+.11,z1,z2,.025,RAND);
  quer(-14.02,14.02,-6.9); quer(-14.02,14.02,8.5); laengs(-6.8,8.4,-13.9); laengs(-6.8,8.4,13.9);
  [[-11,1.2],[4,11]].forEach(([a,b])=>{ quer(a,b,-3.9); quer(a,b,5.5); laengs(-3.8,5.4,a+.1); laengs(-3.8,5.4,b-.1); });
  /* gestrichelte Mittellinien (an Zebrastreifen und Kreuzungen ausgespart) */
  for(let x=-10.6;x<=10.6;x+=1.5){ if(Math.abs(x-EX)>1.9 && Math.abs(x-2.6)>1.8) platte(D,x-.4,x+.4,-5.47,-5.33,.018,PO.WEISS); if(Math.abs(x+4.6)>1.9 && Math.abs(x-2.6)>1.8) platte(D,x-.4,x+.4,6.93,7.07,.018,PO.WEISS); }
  for(let z=-3.3;z<=5;z+=1.5){ [-12.4,12.4].forEach(x=>platte(D,x-.07,x+.07,z-.4,z+.4,.018,PO.WEISS)); if(Math.abs(z-1.2)>1.8) platte(D,2.53,2.67,z-.4,z+.4,.018,PO.WEISS); }
  /* Zebrastreifen: vor der Schranke, in der Mitte und unten */
  [[EX,-5.4],[-4.6,7]].forEach(([x,z])=>{ for(let i=0;i<5;i++) platte(D,x-1.25,x+1.25,z-1.22+i*.55,z-.94+i*.55,.022,PO.WEISS); });
  for(let i=0;i<5;i++) platte(D,1.38+i*.55,1.66+i*.55,0,2.4,.022,PO.WEISS);
  /* Haltelinien und Pfeile auf der Fahrbahn */
  platte(D,2.75,3.85,-.55,-.33,.022,PO.WEISS); platte(D,1.35,2.45,2.73,2.95,.022,PO.WEISS);
  [[7.6,-4.7,1],[-1.8,-6.1,-1],[8.8,6.3,-1]].forEach(([x,z,v])=>{ platte(D,x-.5,x+.3,z-.08,z+.08,.022,PO.WEISS); [-1,1].forEach(w=>{ const s=box(D,.5,.01,.14,PO.WEISS,x+.28*v,.018,z+w*.15); s.rotation.y=w*v*.65; s.castShadow=false; }); });
  /* Weg hinter der Schranke */
  platte(D,EX-1.8,EX+1.8,-18.4,-10,.006,0xe0c898);
  for(let z=-10.8;z>-18;z-=1.1) platte(D,EX-1.8,EX+1.8,z,z+.08,.012,0xb89c70);
  platte(D,-34,34,-20,-17.6,.01,ASPHALT); for(let x=-32;x<32;x+=2.4) platte(D,x,x+1.2,-18.87,-18.73,.02,PO.WEISS);
  [-1,1].forEach(v=>[-11.4,-13.6,-15.8].forEach((z,i)=>PO.busch(D,EX+v*(2.6+i%2*.3),z,.5+(i%2)*.1,i%2?PO.LAUB:PO.LAUB3)));
}

/* ---------- Zaun und Schranke ---------- */
function zaunStueck(D,x1,z1,x2,z2){
  const l=Math.hypot(x2-x1,z2-z1), n=Math.max(1,Math.round(l/1.8)), w=Math.atan2(-(z2-z1),x2-x1);
  for(let i=0;i<=n;i++){ const x=x1+(x2-x1)*i/n, z=z1+(z2-z1)*i/n; box(D,.16,1.3,.16,ZAUN,x,.65,z); ball(D,.11,PO.CREME,x,1.34,z); }
  [.45,1.05].forEach(y=>{ box(D,l,.1,.07,ZAUN,(x1+x2)/2,y,(z1+z2)/2).rotation.y=w; });
  const m=Math.round(l/.45); for(let i=0;i<m;i++){ const u=(i+.5)/m; box(D,.08,.85,.05,0x4a9a6c,x1+(x2-x1)*u,.7,z1+(z2-z1)*u).rotation.y=w; }
}
function schranke(k,D){
  const sc=k.scene;
  zaunStueck(D,-17.8,ZZ,EX-2.6,ZZ); zaunStueck(D,EX+2.55,ZZ,17.8,ZZ);
  k.kasten((-18+EX-2.4)/2,ZZ,EX-2.4+18,.35); k.kasten((EX+2.4+18)/2,ZZ,18-EX-2.4,.35);
  /* Schrankenkasten links, Auflage rechts */
  const px=EX-2.15;
  box(D,.66,1.5,.7,PO.METALL,px,.75,ZZ); box(D,.78,.14,.82,PO.ROT,px,1.57,ZZ); box(D,.9,.16,.92,PO.DUNKEL,px,.08,ZZ); box(D,.4,.5,.04,PO.GELB,px,.8,ZZ+.36);
  box(D,.26,1.05,.34,PO.METALL,EX+2.3,.52,ZZ-.05); [-1,1].forEach(v=>box(D,.3,.3,.07,PO.METALL2,EX+2.3,1.2,ZZ+.08+v*.17)); box(D,.5,.14,.55,PO.DUNKEL,EX+2.3,.07,ZZ);
  k.kasten(EX,ZZ,4.9,.5);
  const arm=gruppe(sc,px,1.22,ZZ+.46); arm.userData.lebendig=true; const a=gruppe(arm,0,0,0);
  for(let i=0;i<9;i++) box(a,.5,.28,.14,i%2?PO.WEISS:PO.ROT,.25+i*.5,0,0);
  box(a,.55,.4,.2,PO.DUNKEL,-.32,0,0); walze(a,.13,.12,PO.GOLD,0,0,.1).rotation.x=Math.PI/2; ball(a,.13,PO.ROT,4.55,0,0,.6,1.1,.6);
  verschmelze(a);
  const schloss=gruppe(sc,EX+.15,.6,ZZ+.68); schloss.userData.lebendig=true;
  [-.2,.2].forEach(v=>strich(schloss,[v,.72,-.14],[v*.8,.44,-.02],.025,PO.METALL2));
  PO.zahlenschloss(schloss,0,0,0).scale.setScalar(1.3);
  return ausgang(k,{ steh:[EX+1.7,-8.4], durch:[EX,-15], treffer:{x:EX,y:1.2,z:ZZ+.55,b:4.6,h:2.2,t:.8}, name:'Schranke', einfach:'Schranke', schildOben:[EX,3.1,ZZ+.5], glanz:[EX+.15,.75,ZZ+1.3],
    blick:{ pitch:.5, zoom:.95 }, losNach:1.4, warte:.4,
    bewege:auf=>{ arm.rotation.z=auf*1.42; const s=Math.max(0,1-auf*2.6); schloss.visible=s>.03; schloss.scale.setScalar(Math.max(.03,s)); schloss.position.y=.6-(1-s)*.4; } });
}

/* ---------- Horizont: Häuser, Bäume, Wolken, Außenzaun ---------- */
function horizont(k){
  const sc=k.scene, H=gruppe(sc,0,0,0);
  const F=[0xf0b878,0xe88a6a,0xf4dc8a,0x9ac8d8,0xc8d89a,0xe8a8b0,0xf4ecd6], DA=[0xb04a30,0x8a3a2a,0x5a5a6a,0xa85a2a];
  [[-39,-23,6,5.2],[-32,-24,5.4,6.4],[-25,-23,6,4.8],[-18,-24.5,5.6,6],[-8,-25,6.4,5],[-1,-23.4,5.6,4.6],[5.6,-24.6,5.4,6.4],[22,-23.2,5.8,5.6],[29,-24.4,5.6,4.6],[36,-23,6,6]]
    .forEach(([x,z,b,h],i)=>PO.haus(H,x,z,b,h,F[i%7],DA[i%4],0,false));
  /* die Schule hinter dem Platz mit Turm und Uhr */
  PO.haus(H,14,-24,9,5.2,0xd87a50,0x6a3a2a,0,false);
  box(H,2.2,3.4,2.2,0xd87a50,14,7.2,-24.6); kegel(H,1.9,2,0x6a3a2a,14,9.9,-24.6).rotation.y=Math.PI/4; walze(H,.7,.12,PO.WEISS,14,7.9,-23.45).rotation.x=Math.PI/2; box(H,.09,.5,.04,PO.SCHWARZ,14,8.1,-23.36); box(H,.36,.09,.04,PO.SCHWARZ,14.15,7.9,-23.36);
  [-1,1].forEach(v=>[[-9,5.6],[-2,4.6],[5.4,6],[13,4.8],[21,5.6]].forEach(([z,h],i)=>PO.haus(H,v*(27+(i%2)*1.2),z,6.2,h,F[(i*2+(v>0?1:4))%7],DA[(i+(v>0?0:2))%4],-v*Math.PI/2,false)));
  for(let i=0;i<13;i++) PO.haus(H,-54+i*9,-37-(i%3)*2,6.4,6.4+(i*5%4),F[(i*3)%7],DA[(i+1)%4],0,false);
  ohneSchatten(H); verschmelze(H);
  const G=gruppe(sc,0,0,0);
  [[-34,-14,5],[-21,-15,4.6],[-14,-15.4,4],[-2,-15,3.8],[3.4,-16,4.6],[9,-15,3.6],[19.6,-15.6,4.8],[28,-14,5],[-21.6,-7,4.4],[-22,3,5],[-21,12,4.4],[21.6,-6,4.6],[22,4,4.2],[21.2,13,5],[-33,8,5.4],[33,0,5.6],[-23,20,5],[23,21,4.6]]
    .forEach(([x,z,h],i)=>i%3===1?PO.tanne(G,x,z,h):PO.laubbaum(G,x,z,h,i%3?PO.LAUB:PO.LAUB3));
  /* niedriger Zaun an den Seiten und vorn, dahinter Büsche */
  [-1,1].forEach(v=>zaunStueck(G,v*18.5,ZZ,v*18.5,13.9)); zaunStueck(G,-18.5,13.9,18.5,13.9);
  for(let x=-34;x<=34;x+=3.4){ PO.busch(G,x+zufall(),15.5+zufall()*2,.35+zufall()*.35,PO.LAUB3); PO.busch(G,x+1.6,23+zufall()*7,.5+zufall()*.5,PO.LAUB); }
  [-1,1].forEach(v=>{ for(let z=-9;z<=13;z+=2.8) PO.busch(G,v*(19.4+zufall()),z+zufall(),.35+zufall()*.35,PO.LAUB3); });
  for(let x=-17;x<18;x+=2.9) if(Math.abs(x-EX)>3.4) PO.busch(G,x,-11.1-zufall()*.4,.4+zufall()*.2,zufall()<.5?PO.LAUB:PO.LAUB3);
  /* ein Streifenwagen parkt an der Straße hinten (ganz in der festen Kulisse) */
  PO.streifenwagen(G,5.4,-18.2,0,{ gr:.85 }).g.traverse(o=>{ o.userData.lebendig=false; });
  ohneSchatten(G); verschmelze(G);
  [[-30,14,-54,1.4],[-3,17,-62,1.8],[24,13,-50,1.1],[46,18,-58,1.5]].forEach(([x,y,z,s],i)=>{ const c=gruppe(sc,x,y,z); c.userData.lebendig=true; [[0,0,2.4],[-2.4,-.4,1.7],[2.5,-.3,1.9],[.8,.8,1.6]].forEach(e=>ball(c,e[2]*s,basis(0xffffff,{fog:false}),e[0]*s,e[1]*s,0,1.3,.65,.6).castShadow=false); verschmelze(c); k.anim.push(t=>{ c.position.x=x+Math.sin(t*.03+i*2)*9; }); });
  const sonne=ball(sc,2.2,basis(0xfff2a0,{fog:false}),34,22,-66); sonne.castShadow=false;
}

/* ---------- Ausstattung auf dem Platz ---------- */
/* hohes Ding einzeln: zusammenfassen, bei Bedarf durchsichtig, fest */
function hoch(k,g,x,z,rSicht,rFest){ verschmelze(g); ohneSchatten(g); k.verdecker(g,x,z,rSicht); k.kreis(x,z,rFest); return g; }
function baum(k,x,z,h,art){
  const g=gruppe(k.scene,x,0,z); ring(g,.55,.1,PO.STEIN,0,.08,0).rotation.x=Math.PI/2; walze(g,.52,.06,0x6a4a2a,0,.04,0);
  if(art) PO.tanne(g,0,0,h); else PO.laubbaum(g,0,0,h,h>3.4?PO.LAUB:PO.LAUB3);
  return hoch(k,g,x,z,1.2,art?.9:.65);
}
function zeichen(k,x,z,art,dreh){ const g=gruppe(k.scene,x,0,z); PO.verkehrsschild(g,0,0,art,2.1,dreh||0); hoch(k,g,x,z,.55,.28); }
function autoampel(k,x,z,dreh,versatz){
  const g=gruppe(k.scene,x,0,z), a=PO.ampel(g,0,0,0,{ h:2.5, an:0 }); a.g.rotation.y=dreh;
  /* die drei Lichter merken: verdecker() gibt jedem Teil ein eigenes Material, darum direkt am Teil umschalten */
  const lichter=a.g.children.filter(m=>m.material && m.material.isMeshBasicMaterial), F=[[0xff3a2a,0x4a1814],[0xffc020,0x4a3a10],[0x30e050,0x103a18]];
  lichter.forEach(m=>{ m.userData.lebendig=true; }); verschmelze(a.g); ohneSchatten(g);
  k.verdecker(g,x,z,.55); k.kreis(x,z,.3);
  k.anim.push(t=>{ const u=(t+versatz)%12, n=u<5?0:u<6?1:u<11?2:1; F.forEach((f,i)=>{ if(lichter[i]) lichter[i].material.color.setHex(f[i===n?0:1]); }); });
}
function laterne(k,x,z){
  const g=gruppe(k.scene,x,0,z); rohr(g,.18,.25,.35,0x2a4a5a,0,.17,0,10); walze(g,.07,3.2,0x2a4a5a,0,1.8,0); rohr(g,.28,.18,.45,mat(0xfff2b8,{emissive:0x605020}),0,3.6,0,8); kegel(g,.4,.26,0x2a4a5a,0,3.96,0); ball(g,.08,PO.GOLD,0,4.14,0);
  hoch(k,g,x,z,.45,.3);
}
function bank(D,k,x,z,dreh){
  const s=gruppe(D,x,0,z); s.rotation.y=dreh; box(s,2.1,.12,.58,PO.HOLZ,0,.55,0); [-.82,.82].forEach(a=>{ box(s,.14,.5,.48,PO.DUNKEL,a,.25,0); box(s,.1,.6,.1,PO.DUNKEL,a,.82,-.29); }); [.85,1.08].forEach(y=>box(s,2.1,.16,.08,PO.HOLZ,0,y,-.31));
  if(Math.abs(Math.sin(dreh))>.7) k.kasten(x,z,.75,2.2); else k.kasten(x,z,2.2,.75);
}
/* kleines Spielhaus am Straßenrand */
function spielhaus(k,x,z,farbe,dach,dreh){
  const g=gruppe(k.scene,x,0,z); const h=PO.haus(g,0,0,2.6,2.5,farbe,dach,0,false); h.scale.set(.52,.52,.4); g.rotation.y=dreh||0; verschmelze(g); ohneSchatten(g); k.verdecker(g,x,z,.8); k.kasten(x,z,1.5,1.3);
}
function beet(D,k,x,z,b){
  box(D,b,.24,.7,PO.HOLZ2,x,.12,z); box(D,b-.14,.05,.56,0x5a3c20,x,.25,z);
  for(let i=0;i<Math.round(b*5);i++){ const px=x-b/2+.18+i*.2, pz=z+((i%3)-1)*.15, h=.4+(i%4)*.05; box(D,.03,h-.2,.03,PO.LAUB3,px,.2+(h-.2)/2,pz); ball(D,.085,[PO.ROT,PO.GELB,0xf07a9a,0x9a7ae0,PO.WEISS][i%5],px,h+.03,pz); ball(D,.08,PO.LAUB,px,.29,pz,1.2,.5,1); }
  k.kasten(x,z,b,.7);
}
function ausstattung(k,D){
  baum(k,-16.1,-7.8,4.2); baum(k,-16,5.4,3.8); baum(k,-15.6,11.4,3.2,1); baum(k,16,-7.9,3.8,1); baum(k,16.1,1.8,4.2); baum(k,15.6,11.4,3.4);
  baum(k,-10.1,-2.9,3.2,1); baum(k,10.1,-3,3);
  zeichen(k,-14.7,-6,'achtung',.35); zeichen(k,14.7,-4.4,'stopp',-.35); zeichen(k,14.7,7.4,'rad',-.4); zeichen(k,-.1,4.4,'fuss',.15); zeichen(k,-14.7,9.2,'parken',.4);
  autoampel(k,4.6,-3.2,0,0); autoampel(k,.55,-7.45,0,6);
  laterne(k,-10.3,4.9); laterne(k,10.4,4.8); laterne(k,2.4,-9); laterne(k,-1.2,10.2); laterne(k,17,-3);
  spielhaus(k,-9.8,1.1,0xf4dc8a,0xb04a30,.2); spielhaus(k,9.7,1,0x9ac8d8,0x8a3a2a,-.2); spielhaus(k,-4.4,-2.6,0xe8a8b0,0x5a5a6a,0);
  bank(D,k,-16.4,1.2,Math.PI/2); bank(D,k,16.7,6,-Math.PI/2); bank(D,k,1.2,12.3,Math.PI);
  beet(D,k,-12.9,-9.2,2); beet(D,k,8.7,-9.3,1.4); beet(D,k,15,-9.2,1.6); beet(D,k,6.3,-3,1.8); beet(D,k,-2,4.8,1.6); beet(D,k,-11.2,12.4,2); beet(D,k,12.2,12.4,2);
  /* Geräteschuppen für Helme und Fahrzeuge */
  const s=gruppe(k.scene,-16.3,0,-3.2); box(s,2,1.9,2.4,0xc86a3a,0,.95,0); [-.66,0,.66].forEach(z=>box(s,.04,1.9,.07,0xa04a28,1.01,.95,z));
  [-1,1].forEach(v=>{ box(s,1.35,.14,2.7,PO.DUNKELBLAU,v*.56,2.18,0).rotation.z=-v*.45; }); box(s,1.1,.55,2.35,0xc86a3a,0,2.02,0);
  box(s,.06,.7,1.1,0x6a98c0,1.02,1.2,0); box(s,.08,.08,1.2,PO.CREME,1.03,1.58,0); box(s,.08,.08,1.2,PO.CREME,1.03,.82,0); box(s,.08,.75,.07,PO.CREME,1.04,1.2,0);
  hoch(k,s,-16.3,-3.2,1.5,.1); k.kasten(-16.3,-3.2,2.2,2.6);
  /* Büsche am Rand */
  [[-17,-5.9],[-17.1,3.6],[-17,8],[-17,12.6],[17,-5.8],[17,-.6],[17,4],[17,9],[17,12.6],[-4.3,12.7],[3.8,12.8],[16.9,-1.9]].forEach(([x,z],i)=>{ const r=.38+(i%3)*.07; PO.busch(D,x,z,r,[0x5c9c3c,0x4c8838,0x72b048][i%3]); k.kreis(x,z,r*1.25); });
  /* Flaggenmast vorn und Wimpelkette hinter dem Zaun */
  const wk=gruppe(k.scene,0,0,0), FA=[PO.ROT,PO.GELB,PO.BLAU,PO.GRUEN,PO.ORANGE];
  [[-17.5,-4.2],[-4.2,4.4],[4.4,17.5]].forEach(([a,b])=>{ const P=u=>[a+(b-a)*u,3.5-Math.sin(u*Math.PI)*.5,-10.45]; for(let i=0;i<16;i++){ strich(wk,P(i/16),P((i+1)/16),.014,PO.DUNKEL); const p=P((i+.5)/16), w=kegel(wk,.17,.38,FA[i%5],p[0],p[1]-.19,p[2]); w.rotation.x=Math.PI; w.scale.z=.04; } });
  [-17.5,-4.2,4.4,17.5].forEach(x=>{ walze(wk,.07,3.6,PO.HOLZ2,x,1.8,-10.45); ball(wk,.12,PO.GOLD,x,3.65,-10.45); });
  ohneSchatten(wk); verschmelze(wk);
  /* Gras und Blumen auf den Wiesen */
  const frei=(x,z)=>!STRASSEN.some(s=>x>s[0]-.3&&x<s[1]+.3&&z>s[2]-.3&&z<s[3]+.3) && !(Math.abs(x-EX)<2.1&&z<-9);
  PO.wiesenschmuck(k.scene,-17.6,17.6,-9.7,13.4,620,110,frei);
  PO.wiesenschmuck(k.scene,-26,26,14.5,30,220,50);
  [-1,1].forEach(v=>PO.wiesenschmuck(k.scene,v*19,v*24,-9,13,90,16));
}

/* ---------- Leben: Radkinder, Fußgänger, Polizistin, Vögel ---------- */
function radkind(k,punkte,tempo,start,rad,hemd,helm){
  const g=gruppe(k.scene,punkte[0][0],0,punkte[0][1]); g.userData.lebendig=true; const r=gruppe(g,0,0,0);
  PO.fahrrad(r,0,0,0,{ gr:.78, farbe:rad });
  strich(r,[-.22,.92,0],[-.02,1.32,0],.17,hemd); ball(r,.19,hemd,-.02,1.32,0);
  ball(r,.23,PO.HAUT,.05,1.66,0); ball(r,.25,helm,.02,1.76,0,1.1,.7,1.05); box(r,.5,.045,.07,PO.WEISS,.02,1.93,0);
  [-1,1].forEach(v=>{ ball(r,.03,PO.SCHWARZ,.265,1.67,v*.08); strich(r,[-.02,1.32,v*.15],[.26,1.04,v*.23],.055,hemd); ball(r,.065,PO.HAUT,.26,1.04,v*.23); });
  verschmelze(r); ohneSchatten(r);
  const beine=[-1,1].map(v=>{ const b=gruppe(g,-.2,.9,v*.15); b.userData.lebendig=true; strich(b,[0,0,0],[.34,-.18,v*.03],.075,PO.DUNKELBLAU); strich(b,[.34,-.18,v*.03],[.18,-.54,v*.05],.065,PO.DUNKELBLAU); ball(b,.09,PO.HOLZ3,.22,-.56,v*.05,1.4,.7,1); verschmelze(b); ohneSchatten(b); return b; });
  laeufer(k,g,punkte,tempo,start,5);
  k.anim.push(t=>beine.forEach((b,i)=>b.rotation.z=Math.sin(t*6+i*Math.PI)*.22));
}
function fussgaenger(k,punkte,tempo,start,o){
  const g=gruppe(k.scene,punkte[0][0],0,punkte[0][1]); g.userData.lebendig=true;
  const f=PO.person(null,g,0,0,Math.PI/2,Object.assign({ ruhig:true },o));
  box(f.rumpf,.22,.42,.4,PO.ORANGE,0,1.18,-.34); box(f.rumpf,.24,.07,.42,PO.NEON,0,1.2,-.34);
  f.g.userData.lebendig=false; verschmelze(g); ohneSchatten(g); laeufer(k,g,punkte,tempo,start,7);
}
function sperling(k,x,z,dreh,phase){
  const v=PO.vogel(k.scene,x,0,z,dreh,0x8a5a34,0xe8d4b0); v.g.scale.setScalar(.9); v.fluegel.forEach(f=>{ f.userData.lebendig=true; }); verschmelze(v.g); ohneSchatten(v.g);
  k.anim.push(t=>{ const u=t*.9+phase, h=Math.max(0,Math.sin(u))*Math.abs(Math.sin(t*9+phase));
    v.g.position.set(x+Math.sin(u*.37)*.4,h*.2,z+Math.cos(u*.29)*.3); v.g.rotation.y=dreh+Math.sin(u*.5)*1.3; v.g.rotation.z=h<.01?-Math.max(0,Math.sin(t*5+phase*3))*.35:0;
    v.fluegel[0].rotation.x=-h*1.6; v.fluegel[1].rotation.x=h*1.6; });
}
function flieger(k,mx,y,mz,rx,rz,tempo,phase){
  const v=PO.vogel(k.scene,mx,y,mz,0,0x3a5a90,0xf0f0f0); v.fluegel.forEach(f=>{ f.userData.lebendig=true; }); verschmelze(v.g); ohneSchatten(v.g);
  k.anim.push(t=>{ const u=t*tempo+phase; v.g.position.set(mx+Math.cos(u)*rx,y+Math.sin(u*2.3)*.4,mz+Math.sin(u)*rz); v.g.rotation.y=Math.atan2(-Math.cos(u)*rz,-Math.sin(u)*rx); v.fluegel[0].rotation.x=-Math.sin(t*13+phase)*.9; v.fluegel[1].rotation.x=Math.sin(t*13+phase)*.9; });
}
function leben(k,D){
  const RING=[[-12.4,-5.4],[12.4,-5.4],[12.4,7],[-12.4,7]], U=2*(24.8+12.4);
  radkind(k,RING,2.1,26,PO.ROT,PO.GELB,PO.GRUEN);
  radkind(k,RING,2.1,26+U/3,PO.GRUEN,0xd84a8a,PO.ROT);
  radkind(k,RING,2.1,26+2*U/3,0x9a5ac0,PO.ORANGE,PO.BLAU);
  /* zu Fuß: über den mittleren Zebrastreifen und vorn auf der Wiese */
  fussgaenger(k,[[1.7,1.7],[5.4,1.7],[5.4,.7],[1.7,.7]],.8,1,{ gr:.68, farbe:0xd84a6a, rock:true, haar:0x5a3414 });
  fussgaenger(k,[[-3.4,9.6],[3.6,9.6],[3.6,11],[-3.4,11]],.75,6,{ gr:.7, farbe:PO.GRUEN, haar:0x2a1a0a, kappe:PO.ROT });
  /* die Polizistin zeigt zur Fußgängerampel */
  const p=PO.polizist(null,k.scene,-2.1,-2.1,.25,{ ruhig:true, weste:PO.NEON, haar:0x8a4a1c }); k.kreis(-2.1,-2.1,.42);
  k.anim.push(t=>{ p.armR.rotation.z=1.55+Math.sin(t*3)*.18; p.armL.rotation.x=-.2+Math.sin(t*1.4)*.12; p.kopf.rotation.y=Math.sin(t*.7)*.35+.15; });
  /* ein Vater steht am Rand und schaut zu (ganz in der festen Kulisse) */
  const v=PO.person(null,D,15.2,4.4,-1.2,{ farbe:0x2e7a8a, haar:0x3a2410, ruhig:true }); v.armR.rotation.z=2.3; v.g.userData.lebendig=false; k.kreis(15.2,4.4,.42);
  [[-3,-8.1,.6,0],[-3,3.6,-1,3.1],[6.4,.6,1.2,4.4],[11.2,10,.2,5.3]].forEach(a=>sperling(k,a[0],a[1],a[2],a[3]));
  flieger(k,-4,5.4,-11,9,3,.35,0); flieger(k,8,6,-13,7,3.5,.28,2.4);
  PO.falter(k,-12,1.6,11,PO.GELB,0,1.4); PO.falter(k,13,1.8,-8,0xf07ab0,2.4,1.1);
}

/* ---------- Gegenstände ---------- */
function bildtafel(g,w,h,x,y,z,px,py,mal){ PO.tafel(g,bild(px,py,mal),w,h,x,y,z); }
/* 1 Hinweistafel am Zaun */
function hinweistafel(g){
  [-1,1].forEach(x=>{ walze(g,.09,2.5,PO.METALL2,x,1.25,-.1); walze(g,.18,.1,PO.DUNKEL,x,.05,-.1); ball(g,.12,PO.BLAU,x,2.55,-.1); });
  box(g,2.6,1.75,.1,PO.BLAU,0,1.75,0);
  bildtafel(g,2.4,1.56,0,1.75,.06,512,336,c=>{ c.fillStyle='#fbfaf4'; c.fillRect(0,0,512,336); c.fillStyle='#1a5ab0'; c.font='700 54px Andika, Arial, sans-serif'; c.textAlign='center'; c.textBaseline='middle'; c.fillText('ÜBUNGSPLATZ',256,56);
    ['#d83a2a','#3a9a4a','#f2b41e'].forEach((f,i)=>{ const y=134+i*74; c.fillStyle=f; c.beginPath(); c.arc(72,y,26,0,7); c.fill(); c.fillStyle='#8a8a94'; c.fillRect(124,y-7,[330,270,310][i],14); }); });
  [-1,1].forEach(x=>ball(g,.045,PO.METALL,x*1.22,2.52,.06));
}
/* 2 Vorfahrtsschild: große gelbe Raute */
function vorfahrt(g){
  walze(g,.085,2.3,PO.METALL2,0,1.15,-.06); walze(g,.3,.12,PO.DUNKEL,0,.06,-.06);
  const s=gruppe(g,0,2.5,.04), raute=(r,f,z)=>{ rohr(s,r,r,.06,f,0,0,z,4).rotation.x=Math.PI/2; };
  raute(.88,PO.SCHWARZ,-.02); raute(.83,PO.WEISS,0); raute(.62,PO.SCHWARZ,.015); raute(.58,mat(0xffcc20,{emissive:0x3a2800}),.03);
  [.35,.6].forEach(y=>ring(g,.11,.03,PO.DUNKEL,0,y+.9,-.06).rotation.x=Math.PI/2);
}
/* 3 Fußgängerampel: zwei Lichter mit Männchen und gelber Knopfkasten */
function fussampel(g,k){
  walze(g,.09,2.2,PO.METALL2,0,1.1,-.06); walze(g,.28,.12,PO.DUNKEL,0,.06,-.06);
  box(g,.72,1.34,.36,PO.SCHWARZ,0,2.75,0); [3.34,2.72].forEach(y=>box(g,.62,.07,.22,PO.SCHWARZ,0,y,.25));
  const mann=(farbe,geht)=>bild(128,128,c=>{ c.fillStyle='#14181c'; c.fillRect(0,0,128,128); c.fillStyle=farbe; c.strokeStyle=farbe; c.lineWidth=13; c.lineCap='round'; c.lineJoin='round'; c.beginPath(); c.arc(64,24,13,0,7); c.fill(); c.beginPath();
    if(geht){ c.moveTo(66,44); c.lineTo(60,74); c.lineTo(38,110); c.moveTo(60,74); c.lineTo(82,88); c.lineTo(90,112); c.moveTo(38,70); c.lineTo(64,48); c.lineTo(92,66); }
    else { c.moveTo(64,44); c.lineTo(64,78); c.moveTo(54,78); c.lineTo(54,112); c.moveTo(74,78); c.lineTo(74,112); c.moveTo(38,74); c.lineTo(46,48); c.lineTo(82,48); c.lineTo(90,74); } c.stroke(); });
  const lichter=[[mann('#ff3a2a',false),3.04],[mann('#30e860',true),2.44]].map(([t,y])=>{ const m=new THREE.MeshBasicMaterial({map:t}); const p=new THREE.Mesh(new THREE.PlaneGeometry(.5,.5),m); p.position.set(0,y,.185); g.add(p); return p; });
  box(g,.4,.52,.24,PO.GELB,0,1.35,.06); walze(g,.1,.06,PO.SCHWARZ,0,1.28,.2).rotation.x=Math.PI/2; walze(g,.06,.08,PO.WEISS,0,1.28,.22).rotation.x=Math.PI/2; box(g,.24,.07,.02,PO.SCHWARZ,0,1.5,.19);
  k.anim.push(t=>{ const gruen=(t%12)>=6; lichter[0].material.color.setHex(gruen?0x383838:0xffffff); lichter[1].material.color.setHex(gruen?0xffffff:0x383838); });
  /* durchsichtig, wenn die Figur dahinter steht */
  verschmelze(g); k.verdecker(g,.45,-.7,.8);
}
/* 4 Tretauto: blau mit weißem Streifen, Lenkrad und Wimpel */
function tretauto(g){
  box(g,2.4,.46,1.1,PO.BLAU,0,.58,0); box(g,.8,.26,1.0,PO.BLAU,.75,.92,0); box(g,.5,.46,1.04,PO.BLAU,-.9,.95,0);
  [-1,1].forEach(v=>{ box(g,2.42,.12,.03,PO.WEISS,0,.62,v*.56); ball(g,.12,0xfff2a0,1.2,.66,v*.32,.45,1,1); box(g,.08,.14,.2,PO.ROT,-1.21,.66,v*.32); });
  box(g,.14,.16,1.2,PO.METALL,1.26,.4,0); box(g,.14,.16,1.2,PO.METALL,-1.26,.4,0); box(g,.62,.02,.28,PO.WEISS,.76,1.06,0);
  box(g,.55,.12,.6,PO.SCHWARZ,-.4,.85,0); box(g,.14,.55,.66,PO.ROT,-.68,1.15,0);
  strich(g,[.32,.8,0],[.08,1.28,0],.04,PO.METALL2); const l=ring(g,.23,.045,PO.SCHWARZ,.06,1.32,0); l.rotation.y=Math.PI/2; l.rotation.x=0; strich(g,[.06,1.32,-.22],[.06,1.32,.22],.022,PO.SCHWARZ);
  box(g,.06,.34,.9,0x8ac8e8,.4,1.14,0).rotation.z=.4;
  [-.78,.78].forEach(x=>[-1,1].forEach(v=>{ walze(g,.38,.24,PO.SCHWARZ,x,.38,v*.66).rotation.x=Math.PI/2; walze(g,.2,.27,PO.GELB,x,.38,v*.66).rotation.x=Math.PI/2; walze(g,.07,.31,PO.METALL,x,.38,v*.66).rotation.x=Math.PI/2; }));
  walze(g,.025,1.3,PO.METALL,-1.12,1.7,-.4); box(g,.55,.32,.04,PO.ROT,-.84,2.18,-.4); ball(g,.06,PO.GOLD,-1.12,2.37,-.4);
}
/* 5 Leitkegel: drei in einer Reihe */
function kegelreihe(g){ [[-.82,0,1.4],[0,.12,1.65],[.82,0,1.4]].forEach(([x,z,s])=>PO.leitkegel(g,x,z,s)); }
/* 6 Schulweg-Plakat */
function schulweg(g){
  [-1,1].forEach(x=>{ walze(g,.1,2.7,PO.HOLZ2,x*1.05,1.35,-.1); box(g,.36,.1,.5,PO.HOLZ3,x*1.05,.05,-.08); });
  box(g,2.5,2.0,.1,PO.ORANGE,0,1.85,0);
  bildtafel(g,2.3,1.8,0,1.85,.06,512,400,c=>{ c.fillStyle='#bfe6fa'; c.fillRect(0,0,512,400); c.fillStyle='#fffdf4'; c.fillRect(0,0,512,86); c.fillStyle='#1a5ab0'; c.font='700 60px Andika, Arial, sans-serif'; c.textAlign='center'; c.textBaseline='middle'; c.fillText('SCHULWEG',256,46);
    c.fillStyle='#7ab84a'; c.fillRect(0,210,512,50); c.fillStyle='#686c76'; c.fillRect(0,260,512,140); c.fillStyle='#ffffff'; for(let i=0;i<7;i++) c.fillRect(150+i*34,268,20,124);
    c.fillStyle='#d87a50'; c.fillRect(344,140,130,110); c.fillStyle='#8a3a2a'; c.beginPath(); c.moveTo(330,142); c.lineTo(409,92); c.lineTo(488,142); c.fill(); c.fillStyle='#fff2a0'; [362,424].forEach(x=>c.fillRect(x,158,30,30)); c.fillStyle='#5a3414'; c.fillRect(394,200,30,50);
    c.fillStyle='#f0c098'; c.beginPath(); c.arc(100,172,28,0,7); c.fill(); c.fillStyle='#f2b41e'; c.fillRect(74,200,52,62); c.fillStyle='#d83a2a'; c.fillRect(52,206,24,40); c.strokeStyle='#2a3a6a'; c.lineWidth=14; c.lineCap='round'; c.beginPath(); c.moveTo(88,262); c.lineTo(74,320); c.moveTo(112,262); c.lineTo(132,318); c.stroke(); });
  box(g,2.7,.12,.4,0xb04a30,0,2.92,0);
}
/* 7 Fahrradständer mit drei Rädern */
function radstaender(g){
  [-.72,.12].forEach(z=>box(g,3.6,.08,.1,PO.METALL2,0,.06,z));
  [-1.65,-.55,.55,1.65].forEach(x=>{ [-.2,.2].forEach(v=>walze(g,.04,.8,PO.METALL,x+v,.4,-.6)); ring(g,.2,.04,PO.METALL,x,.8,-.6,Math.PI); });
  [[-1.15,PO.GRUEN],[0,PO.ROT],[1.15,PO.GELB]].forEach(([x,c],i)=>PO.fahrrad(g,x,0,-1.1,{ gr:.9, farbe:c, korb:i===1 }));
}
/* 8 Kinderroller auf seinem Ständer */
function roller(g){
  const C=0x18a8b8;
  box(g,1.45,.12,.42,C,-.05,.36,0); box(g,1.15,.04,.34,PO.SCHWARZ,-.12,.44,0);
  [[-.9,0],[.88,0]].forEach(([x])=>{ walze(g,.27,.2,PO.SCHWARZ,x,.27,0).rotation.x=Math.PI/2; walze(g,.14,.23,PO.ORANGE,x,.27,0).rotation.x=Math.PI/2; walze(g,.05,.3,PO.METALL,x,.27,0).rotation.x=Math.PI/2; });
  ring(g,.32,.045,C,-.9,.28,0,Math.PI*.75).rotation.z=.15;
  strich(g,[.65,.36,0],[.86,.6,0],.07,C); strich(g,[.88,.27,0],[.58,1.85,0],.065,C); strich(g,[.58,1.85,-.46],[.58,1.85,.46],.05,PO.METALL);
  [-1,1].forEach(v=>{ walze(g,.085,.26,PO.ORANGE,.58,1.85,v*.45).rotation.x=Math.PI/2; [0,1,2].forEach(i=>strich(g,[.58,1.81,v*.55],[.5+i*.07,1.55,v*(.6+i*.03)],.014,[PO.ROT,PO.GELB,PO.GRUEN][i])); });
  ball(g,.11,PO.GOLD,.54,1.94,.2,1,.7,1); strich(g,[-.2,.34,.2],[-.35,.02,.42],.03,PO.METALL2);
}
/* 9 Übungswippe: flache Wippe zum Befahren */
function wippe(g,k){
  walze(g,.28,1.15,PO.DUNKEL,0,.18,0).rotation.x=Math.PI/2; [-1,1].forEach(v=>box(g,.7,.12,.14,PO.METALL2,0,.07,v*.64));
  const w=gruppe(g,0,.5,0); w.userData.lebendig=true; const r=gruppe(w,0,0,0);
  box(r,3.7,.14,1.15,PO.HELLHOLZ,0,0,0);
  [-1,1].forEach(v=>{ for(let i=0;i<11;i++) box(r,.34,.18,.13,i%2?PO.SCHWARZ:PO.GELB,-1.7+i*.34,.01,v*.58); [.65,1.15,1.6].forEach(a=>box(r,.08,.04,.9,PO.HOLZ2,v*a,.085,0)); });
  [-.28,.28].forEach(a=>[-1,1].forEach(v=>{ box(r,.4,.025,.1,PO.WEISS,a,.09,v*.12).rotation.y=v*.7; }));
  verschmelze(r);
  k.anim.push(t=>{ w.rotation.z=.12*Math.tanh(Math.sin(t*.9)*3); });
}
/* 10 Pumpstation: Luftpumpe an einer Säule, Schlauch mit rundem Ventilkopf */
function pumpstation(g,k){
  const C=0x2aa05a;
  box(g,1.3,.12,.9,PO.METALL2,0,.06,0); rohr(g,.26,.32,2.0,C,-.2,1.1,0,14); ball(g,.27,C,-.2,2.1,0,1,.7,1); [.5,1.75].forEach(y=>walze(g,.31,.09,PO.GELB,-.2,y,0));
  walze(g,.34,.14,PO.SCHWARZ,-.2,2.55,.04).rotation.x=Math.PI/2; walze(g,.28,.16,PO.WEISS,-.2,2.55,.05).rotation.x=Math.PI/2; walze(g,.05,.2,PO.METALL2,-.2,2.28,0);
  const z=gruppe(g,-.2,2.55,.15); z.userData.lebendig=true; box(z,.04,.22,.02,PO.ROT,0,.09,0);
  /* Pumpzylinder mit Quergriff */
  walze(g,.13,1.15,PO.METALL,.38,.7,.12); walze(g,.17,.1,PO.DUNKEL,.38,.17,.12); const stab=gruppe(g,.38,1.45,.12); stab.userData.lebendig=true; walze(stab,.04,.55,PO.METALL2,0,-.1,0); walze(stab,.065,.6,PO.ROT,0,.2,0).rotation.z=Math.PI/2;
  const p=[[-.2,1.45,.28],[-.02,.75,.5],[.5,.35,.55],[.78,.62,.42],[.72,1.1,.28]]; for(let i=0;i<p.length-1;i++){ strich(g,p[i],p[i+1],.045,PO.SCHWARZ); ball(g,.047,PO.SCHWARZ,p[i+1][0],p[i+1][1],p[i+1][2]); }
  ball(g,.11,PO.GELB,.72,1.15,.28); strich(g,[.72,1.15,.28],[.1,1.2,.1],.025,PO.METALL2);
  /* kleines Rad-Zeichen */
  ring(g,.13,.03,PO.WEISS,-.2,1.12,.31); ball(g,.035,PO.WEISS,-.2,1.12,.31);
  k.anim.push(t=>{ z.rotation.z=-.7+Math.sin(t*1.3)*.5; stab.position.y=1.45+Math.sin(t*2.6)*.08; });
}

const verstecke=[[-14.4,-8.2],[-11.8,-8.4],[-5,-8.2],[3.8,-8.6],[9,-7.7],[14.8,-6.9],[-15.4,2.9],[-15.4,-.6],[15.4,-1],[15,9.6],[-8.6,-1.6],[-3.4,.6],[-5.4,4],[6,.4],[9.6,-.9],[-10.6,10],[-3,12.3],[3.6,9],[10.4,10.4],[-13.4,10.4]];
const gegenstaende=[
  { x:-2.4, z:-9.2, steh:[-2.4,-7.7], kasten:[2.6,.7], treffer:[2.7,2.7,.7], baue:hinweistafel },
  { x:5.8, z:-8.3, steh:[5.8,-6.8], r:.4, treffer:[1.8,3.5,.7], baue:vorfahrt },
  { x:.45, z:-.7, steh:[.1,.9], r:.38, treffer:[1.1,3.5,.8], baue:fussampel },
  { x:-6.6, z:-.4, dreh:.2, steh:[-6.2,1.55], kasten:[2.8,1.9], treffer:[2.7,2.3,1.7], baue:tretauto },
  { x:7.8, z:-1.7, steh:[7.8,-.1], kasten:[2.5,.9], treffer:[2.6,1.6,1], baue:kegelreihe },
  { x:12, z:-9.2, steh:[12,-7.7], kasten:[2.6,.7], treffer:[2.7,3,.7], baue:schulweg },
  { x:7.5, z:3.3, steh:[7.3,5.1], kasten:[3.6,2], treffer:[3.6,1.6,1.9], baue:radstaender },
  { x:-7.8, z:3.5, dreh:-.2, steh:[-7.5,5], kasten:[2.2,1.1], treffer:[2.3,2.2,1.1], baue:roller },
  { x:7.2, z:10.7, dreh:.15, steh:[7.4,12.4], kasten:[3.8,1.7], treffer:[3.8,1.1,1.5], baue:wippe },
  { x:-7, z:10.6, steh:[-6.8,12.2], kasten:[1.7,1.1], treffer:[1.9,2.9,1.1], baue:pumpstation }
];

function baue(k){
  /* Kulisse mit weniger Dreiecken (Figuren, Bäume, Häuser) */
  const feinKugel=GEO.sph, feinWalze=GEO.cyl, feinKegel=GEO.cone; GEO.sph=new THREE.SphereGeometry(1,10,7); GEO.cyl=new THREE.CylinderGeometry(1,1,1,10); GEO.cone=new THREE.ConeGeometry(1,1,8);
  const D=gruppe(k.scene,0,0,0); /* feste Zierteile, am Ende je Farbe zusammengefasst */
  strassen(k,D);
  const tuer=schranke(k,D);
  horizont(k);
  ausstattung(k,D);
  leben(k,D);
  verschmelze(D); ohneSchatten(D);
  GEO.sph=feinKugel; GEO.cyl=feinWalze; GEO.cone=feinKegel;
  return { tuer, start:[-3.4,2.8] };
}
return { titel:'Der Verkehrsübungsplatz', himmel:HIMMEL, breite:B, tiefe:T, baue, gegenstaende, verstecke };
})();

/* Raum 3: Das Fundbüro. Gemütlicher Innenraum mit hellem türkisem Putz, Dielenboden und hohen Holzregalen voller
   Fundsachen (Kisten, Bälle, Taschen, Bücher, Helme) an den Rändern, warme Lampen, eine Mitarbeiterin am Tisch,
   ein Kind, das seinen Teddy sucht, und eine Katze.
   Gegenstände 1 bis 8 wie im 2D-Szenario, 9 (Kuscheltier-Regal) und 10 (Kofferstapel) sind neu.
   Ausgang: das schwere Rollregal vor dem Durchgang in der Rückwand, es rollt auf Schienen nach rechts. */
RAEUME3D.polizei[2] = (function(){
const { HOLZ, HOLZ2, HOLZ3, HELLHOLZ, LAUB3, ROT, GRUEN, DUNKELGRUEN, BLAU, HELLBLAU, DUNKELBLAU, GELB, ORANGE, PAPPE, CREME, WEISS, SCHWARZ, GOLD, METALL, METALL2, DUNKEL } = PO;
const B=36, T=27, H=6.4, HINTEN=-13.5;
const AX=0;                          /* Mitte des Durchgangs */
const ROLLWEG=4.85;                  /* so weit rollt das Regal nach rechts */
const LILA=0x8a5ac0, ROSA=0xf07a9a, TUERKIS=0x2a8a90, TEDDY=0xb87838, TEDDY2=0xe8c088, WEIDE=0xc8963a, WEIDE2=0x8a6018, PAPPE2=0xb07e48;
const BUNT=[ROT,BLAU,GELB,GRUEN,ORANGE,LILA];

const lebt=(par,x,y,z)=>{ const g=gruppe(par,x,y,z); g.userData.lebendig=true; return g; };
const quer=m=>{ m.rotation.z=Math.PI/2; return m; };    /* Walze entlang x */
const flach=m=>{ m.rotation.x=Math.PI/2; return m; };   /* Walze nach vorn, Ring flach auf den Boden */
const hell=m=>{ m.castShadow=false; return m; };
const ohneSchatten=g=>g.traverse(m=>{ if(m.isMesh) m.castShadow=false; });

/* ---------- Bilder ---------- */
/* Plakat „Ordnung“: drei Regalbretter mit sortierten Formen und Haken */
function ordnungBild(){
  return bild(512,448,(g)=>{ g.fillStyle='#ffffff'; g.fillRect(0,0,512,448); g.fillStyle='#1f7a80'; g.fillRect(0,0,512,96);
    g.fillStyle='#ffffff'; g.font='700 64px Andika, Arial, sans-serif'; g.textAlign='center'; g.textBaseline='middle'; g.fillText('ORDNUNG',256,52);
    const F=['#d83a2a','#2a6ac8','#f2b020'];
    [0,1,2].forEach(r=>{ const y=200+r*100; g.fillStyle='#a8743a'; g.fillRect(36,y,380,14);
      for(let i=0;i<4;i++){ const x=64+i*92; g.fillStyle=F[r];
        if(r===0) g.fillRect(x,y-62,62,62);
        else if(r===1){ g.beginPath(); g.arc(x+31,y-31,31,0,7); g.fill(); }
        else { g.beginPath(); g.moveTo(x,y); g.lineTo(x+31,y-64); g.lineTo(x+62,y); g.fill(); } }
      g.strokeStyle='#2a9a3a'; g.lineWidth=13; g.beginPath(); g.moveTo(436,y-32); g.lineTo(456,y-12); g.lineTo(492,y-58); g.stroke(); }); });
}
/* Fenster im Flur */
function himmelBild(){
  return bild(256,256,(g)=>{ const v=g.createLinearGradient(0,0,0,256); v.addColorStop(0,'#8ac8f4'); v.addColorStop(1,'#fff0c8'); g.fillStyle=v; g.fillRect(0,0,256,256);
    g.fillStyle='#ffffff'; [[66,70,26],[96,62,32],[128,76,22],[190,130,18],[212,124,22]].forEach(([x,y,r])=>{ g.beginPath(); g.arc(x,y,r,0,7); g.fill(); });
    g.fillStyle='#5a9a3a'; [[40,240,52],[120,256,60],[210,236,56]].forEach(([x,y,r])=>{ g.beginPath(); g.arc(x,y,r,0,7); g.fill(); }); });
}

/* ---------- Fundsachen (Boden bei y) ---------- */
function kiste(par,x,y,z,b,h,t,farbe){
  box(par,b,h,t,farbe,x,y+h/2,z); box(par,b+.05,.08,t+.05,HOLZ3,x,y+h-.03,z); box(par,b*.4,h*.28,.03,CREME,x,y+h*.45,z+t/2+.01);
}
function ball1(par,x,y,z,r,farbe,art){
  ball(par,r,farbe,x,y+r,z);
  if(art%2){ ring(par,r*.99,r*.07,WEISS,x,y+r,z); }
  else [[0,0,1],[-.6,.45,.66],[.62,-.4,.66]].forEach(([a,b,c])=>ball(par,r*.22,WEISS,x+a*r*.93,y+r+b*r*.93,z+c*r*.93,1,1,.35));
}
/* Sporttasche: liegende Rolle mit zwei Henkeln */
function tasche(par,x,y,z,b,farbe){
  quer(walze(par,.25,b-.2,farbe,x,y+.25,z)); [-1,1].forEach(v=>ball(par,.25,farbe,x+v*(b/2-.1),y+.25,z,.5,1,1));
  ring(par,.2,.035,SCHWARZ,x,y+.45,z+.12,Math.PI); box(par,b-.3,.07,.04,CREME,x,y+.3,z+.245);
}
function buecher(par,x,y,z,n,seed){
  let px=x-n*.075; for(let i=0;i<n;i++){ const h=.55+((i*7+seed)%4)*.09, f=BUNT[(i+seed)%BUNT.length]; box(par,.13,h,.5,f,px,y+h/2,z); box(par,.135,.05,.02,CREME,px,y+h*.75,z+.255); px+=.15; }
}
/* Fahrradhelm mit Streifen und Kinnriemen */
function helm(par,x,y,z,farbe){
  ball(par,.31,farbe,x,y+.2,z,1.15,.85,1); box(par,.72,.09,.62,DUNKEL,x,y+.12,z); [-.14,.14].forEach(v=>box(par,.07,.06,.4,WEISS,x+v,y+.43,z+.04)); ring(par,.17,.022,SCHWARZ,x,y+.1,z+.25,Math.PI).rotation.z=Math.PI;
}
/* hohes Holzregal an der Wand, Vorderseite +z, Länge l */
function holzregal(par,x,z,dreh,l,n){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh||0; const felder=Math.max(2,Math.round(l/1.8)), fb=l/felder;
  box(g,l,5.0,.07,HOLZ2,0,2.6,-.47);
  for(let i=0;i<=felder;i++) box(g,.14,5.15,1.0,HOLZ,-l/2+i*fb,2.575,0);
  [.2,1.42,2.64,3.86,5.1].forEach(y=>box(g,l+.18,.13,1.06,HOLZ,0,y,0));
  [.27,1.49,2.71,3.93].forEach((y,e)=>{
    for(let i=0;i<felder;i++){ const m=-l/2+(i+.5)*fb, art=(i*2+e*3+n)%5, f=BUNT[(i+e*2+n)%BUNT.length];
      if(art===0) kiste(g,m,y,.02,fb-.45,.62+((i+e)%2)*.22,.75,(i+n)%2?PAPPE:PAPPE2);
      else if(art===1){ ball1(g,m-fb*.2,y,.05,.33,f,i+e); ball1(g,m+fb*.22,y,.12,.25,BUNT[(i+e+n+3)%6],i+e+1); }
      else if(art===2) tasche(g,m,y,.05,fb-.35,f);
      else if(art===3) buecher(g,m,y,.05,Math.floor((fb-.4)/.15),i+e+n);
      else { helm(g,m-fb*.22,y,.1,f); helm(g,m+fb*.22,y,.1,BUNT[(i+e+n+2)%6]); }
    } });
  /* obendrauf noch Kisten */
  for(let i=0;i<felder;i+=2) kiste(g,-l/2+(i+.5)*fb,5.17,0,fb-.5,.4+(i%3)*.12,.7,PAPPE);
  return g;
}

/* ---------- Ausgang: das Rollregal ---------- */
function pfeil(par,x,y,z,s,farbe){
  box(par,.9*s,.22*s,.06,farbe,x-.18*s,y,z); const d=rohr(par,.001,.34*s,.5*s,farbe,x+.5*s,y,z,3); d.rotation.set(0,0,-Math.PI/2); d.scale.z=.12;
}
function baueRollregal(k,sc,hinten){
  const Z=HINTEN;
  /* Flur dahinter: Fliesen, warme Wände, Fenster, Bank, Pflanze, roter Läufer */
  const fl=gruppe(hinten,0,0,0), putz=PO.putzBild('#ffe6a8');
  PO.tafel(hinten,putz,8,6.4,AX,3.2,Z-5.2);
  [-1,1].forEach(v=>{ const w=PO.tafel(hinten,putz,5,6.4,AX+v*3.6,3.2,Z-2.75); w.rotation.y=-v*Math.PI/2; });
  const kacheln=PO.fliesenBild([236,218,184],'#a88a60',5), boden=PO.tafel(hinten,kacheln,7.4,5.0,AX,.004,Z-2.7); boden.rotation.x=-Math.PI/2;
  hell(box(fl,1.8,.02,5.0,ROT,AX,.015,Z-2.7)); [-.78,.78].forEach(x=>hell(box(fl,.09,.025,5.0,GOLD,AX+x,.018,Z-2.7)));
  [-1,1].forEach(v=>{ box(fl,.08,1.2,5.0,TUERKIS,AX+v*3.54,.6,Z-2.7); box(fl,.14,.12,5.0,HOLZ2,AX+v*3.52,1.24,Z-2.7); });
  box(fl,7.2,1.2,.08,TUERKIS,AX,.6,Z-5.14); box(fl,7.2,.12,.14,HOLZ2,AX,1.24,Z-5.12);
  box(fl,2.5,2.0,.1,WEISS,AX,3.0,Z-5.14); PO.tafel(hinten,himmelBild(),2.2,1.7,AX,3.0,Z-5.07); box(fl,.09,1.7,.05,WEISS,AX,3.0,Z-5.04); box(fl,2.2,.09,.05,WEISS,AX,3.0,Z-5.04);
  box(fl,2.2,.16,.7,HELLHOLZ,AX-1.0,.7,Z-4.6); [-1.9,-.1].forEach(x=>box(fl,.14,.65,.6,HOLZ2,AX+x,.33,Z-4.6));
  PO.topfblume(fl,AX+1.8,0,Z-4.3,GELB,1.8);
  PO.lampe(fl,AX,4.3,Z-2.6,ORANGE,.8);
  PO.sparsam(fl); ohneSchatten(fl);
  const licht=new THREE.PointLight(0xffe0a0,.45,9,1.5); licht.position.set(AX,3.4,Z-2.2); sc.add(licht);

  /* Rahmen um den Durchgang, obere Laufschiene, Bodenschienen, Pfeile: alles fest */
  const r=gruppe(hinten,AX,0,Z);
  [-1,1].forEach(v=>box(r,.3,4.6,.12,HOLZ3,v*2.3,2.3,.06)); box(r,4.9,.3,.12,HOLZ3,0,4.55,.06);
  box(r,10.4,.18,.2,METALL2,2.5,5.2,.34); box(r,10.4,.05,.08,METALL,2.5,5.32,.4);
  [-2.65,2.5,7.65].forEach(x=>{ box(r,.24,.4,.2,DUNKEL,x,5.2,.1); });
  [.2,.78].forEach(z=>hell(box(r,10.2,.05,.1,METALL,2.45,.03,z)));
  [-2.7,7.6].forEach(x=>box(r,.18,.34,.84,ROT,x,.17,.49)); /* Anschläge */
  /* Parkplatz des Regals: Schild mit großen Pfeilen an der Wand */
  box(r,3.3,1.0,.07,DUNKELBLAU,4.75,2.7,.05); [3.75,4.95,6.15].forEach(x=>pfeil(r,x-.12,2.7,.11,.8,GELB));
  for(let i=0;i<7;i++) hell(box(r,.34,.02,.14,GELB,3.0+i*.7,.012,1.2));
  /* Pfeil über der Schiene und grüne Lampe */
  box(r,2.1,.66,.08,GRUEN,0,5.78,.12); pfeil(r,-.1,5.78,.18,1.05,WEISS);
  verschmelze(r);

  /* das schwere Regal auf Rollen */
  const reg=lebt(hinten,AX,0,Z+.58), g=gruppe(reg,0,0,0);
  box(g,4.8,4.4,.1,HOLZ3,0,2.55,-.36);
  [-2.33,2.33].forEach(x=>box(g,.2,4.55,.9,HOLZ2,x,2.62,0));
  [-1.2,1.2].forEach(x=>box(g,.12,4.4,.82,HOLZ2,x,2.55,0));
  [.45,1.55,2.75,3.85].forEach(y=>box(g,4.7,.13,.86,HOLZ,0,y,0));
  box(g,4.95,.24,.98,HOLZ2,0,4.8,0); box(g,4.9,.18,.94,HOLZ2,0,.38,0);
  /* Rollen unten und Laufrollen oben */
  [-1.9,0,1.9].forEach(x=>[-.38,.2].forEach(z=>{ flach(walze(g,.19,.14,SCHWARZ,x,.2,z)); flach(walze(g,.08,.17,METALL,x,.2,z)); box(g,.16,.14,.2,METALL2,x,.34,z); }));
  [-1.7,1.7].forEach(x=>{ box(g,.14,.5,.1,METALL2,x,5.0,-.1); flach(walze(g,.16,.12,DUNKEL,x,5.35,-.16)); });
  /* Fundsachen in den Seitenfächern */
  kiste(g,-1.76,.52,.02,.85,.75,.65,PAPPE); buecher(g,-1.76,1.62,.1,5,2); ball1(g,-1.76,2.82,.08,.38,ROT,1); helm(g,-1.76,3.92,.12,GELB);
  tasche(g,1.76,.52,.08,.95,GRUEN); helm(g,1.76,1.62,.12,BLAU); kiste(g,1.76,2.82,.02,.82,.65,.65,PAPPE2); buecher(g,1.76,3.92,.1,5,5);
  kiste(g,-.6,.52,.02,.8,.7,.65,PAPPE2); ball1(g,.55,.52,.1,.38,BLAU,0);
  buecher(g,-.55,3.92,.1,5,1); tasche(g,.6,3.92,.08,.9,ORANGE);
  /* Schloss-Feld in der Mitte, Pfeil und Griff */
  box(g,2.3,2.55,.12,BLAU,0,2.45,.4); box(g,2.1,2.35,.04,DUNKELBLAU,0,2.45,.46);
  PO.zahlenschloss(g,0,1.9,.58).scale.setScalar(1.7);
  pfeil(g,-.08,3.38,.51,1.0,GELB);
  [-.2,.2].forEach(y=>box(g,.16,.08,.2,METALL,-2.33,2.2+y*2,.52)); walze(g,.07,1.0,METALL,-2.33,2.2,.64);
  PO.sparsam(g);
  const glanz=schein(hinten,'rgba(255,225,110,.4)',AX,2.2,Z+1.5,1.6);
  k.kasten(AX,-12.9,5.1,1.1);          /* geschlossenes Regal: beim Öffnen läuft die Figur ohne Wegsuche hindurch */
  k.kasten(5.1,-12.95,5.3,1.0);        /* Schienen und Parkplatz */
  return ausgang(k,{ name:'Rollregal', einfach:'Roll-Regal', steh:[AX-1.3,-11.0], durch:[AX-.1,-15.8],
    treffer:{x:AX,y:2.5,z:-12.7,b:4.9,h:5.0,t:1.0}, schildOben:[AX,6.45,-12.3], glanz:[AX,2.2,-12.1],
    bewege:(auf)=>{ const a=Math.max(0,Math.min(1,(auf-.05)/.88)); reg.position.x=AX+a*a*(3-2*a)*ROLLWEG; glanz.visible=auf<.05; licht.intensity=.45+.5*auf; } });
}

/* ---------- Deko ---------- */
function stehlampe(k,x,z,farbe){
  const g=gruppe(k.scene,x,0,z); walze(g,.42,.1,DUNKEL,0,.05,0); walze(g,.05,3.3,HOLZ3,0,1.7,0); rohr(g,.34,.68,.7,farbe,0,3.45,0,16,true); ball(g,.22,basis(0xfff0b8),0,3.25,0);
  PO.sparsam(g); k.kreis(x,z,.48); k.verdecker(g,x,z,.6);
}
/* Holzkiste mit Gitterlatten voller Bälle */
function ballkiste(par,x,z){
  box(par,1.7,.1,1.1,HOLZ2,x,.1,z); [-.8,.8].forEach(a=>[-.5,.5].forEach(c=>box(par,.12,.9,.12,HOLZ2,x+a,.5,z+c)));
  [.35,.75].forEach(y=>{ [-.5,.5].forEach(c=>box(par,1.7,.16,.07,HOLZ,x,y,z+c)); [-.82,.82].forEach(a=>box(par,.07,.16,1.0,HOLZ,x+a,y,z)); });
  [[-.45,.5,-.15,.36],[.3,.5,.12,.4],[-.1,.88,.05,.32],[.5,.9,-.2,.27],[-.55,.86,.2,.25]].forEach(([a,y,c,r],i)=>ball1(par,x+a,y-r*.4,z+c,r,BUNT[i],i));
}
function buecherturm(par,x,z,n){
  for(let i=0;i<n;i++){ const q=gruppe(par,x,i*.19,z); q.rotation.y=((i*37)%11-5)*.07; const f=BUNT[(i+n)%6]; box(q,.9,.17,.65,f,0,.09,0); box(q,.84,.11,.02,CREME,.02,.09,.325); }
}
function schlitten(par,x,z,dreh){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh||0;
  [-.35,.35].forEach(c=>{ box(g,1.8,.08,.09,ROT,0,.06,c); ring(g,.24,.045,ROT,.9,.3,c,Math.PI/2).rotation.z=-Math.PI/2; [-.55,.45].forEach(a=>box(g,.08,.4,.08,ROT,a,.28,c)); });
  [-.27,0,.27].forEach(c=>box(g,1.5,.07,.2,HELLHOLZ,-.05,.52,c));
}
function skateboard(par,x,z,dreh){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh||0; box(g,1.3,.07,.42,TUERKIS,0,.24,0); [-.65,.65].forEach(a=>walze(g,.21,.07,TUERKIS,a,.24,0)); box(g,.9,.01,.12,GELB,0,.283,0);
  [-.45,.45].forEach(a=>[-.18,.18].forEach(c=>flach(walze(g,.1,.1,ORANGE,a,.1,c))));
}
function stiefel(par,x,z,farbe){
  [-.17,.17].forEach(a=>{ walze(par,.13,.55,farbe,x+a,.4,z); ball(par,.15,farbe,x+a,.13,z+.1,1,.85,1.6); walze(par,.145,.07,WEISS,x+a,.66,z); });
}
function trommel(par,x,z){
  walze(par,.5,.62,ROT,x,.33,z); [.03,.64].forEach(y=>flach(ring(par,.5,.045,GOLD,x,y,z))); walze(par,.47,.03,CREME,x,.66,z);
  for(let i=0;i<8;i++){ const a=i*.785, b=a+.39; strich(par,[x+Math.cos(a)*.52,.07,z+Math.sin(a)*.52],[x+Math.cos(b)*.52,.6,z+Math.sin(b)*.52],.016,WEISS); }
}
function gitarre(par,x,z,dreh){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh||0; walze(g,.3,.08,DUNKEL,0,.04,0);
  ball(g,.48,0xd88a30,0,.6,0,1,1,.28); ball(g,.36,0xd88a30,0,1.2,0,1,1,.28); flach(walze(g,.15,.03,HOLZ3,0,.9,.135)); box(g,.14,1.1,.09,HOLZ2,0,2.0,.04); box(g,.26,.36,.09,HOLZ3,0,2.7,.04); box(g,.3,.08,.04,SCHWARZ,0,.48,.15);
  [-.04,.04].forEach(a=>strich(g,[a,.48,.17],[a,2.7,.11],.008,METALL));
}
function wanduhr(par,x,y,z){
  flach(walze(par,.52,.12,HOLZ3,x,y,z+.07)); flach(walze(par,.43,.14,WEISS,x,y,z+.08)); strich(par,[x,y,z+.17],[x,y+.3,z+.17],.025,SCHWARZ); strich(par,[x,y,z+.17],[x+.22,y-.08,z+.17],.03,SCHWARZ);
}
function wandbrett(par,x1,x2,y,z,n){
  box(par,x2-x1,.12,.7,HOLZ,(x1+x2)/2,y,z+.35); [x1+.3,x2-.3].forEach(x=>strich(par,[x,y-.5,z+.05],[x,y-.05,z+.5],.05,HOLZ2));
  let i=0; for(let x=x1+.55;x<x2-.35;x+=.95,i++){ const a=(i+n)%4; if(a===0) kiste(par,x,y+.06,z+.36,.75,.5,.55,PAPPE); else if(a===1) ball1(par,x,y+.06,z+.38,.28,BUNT[(i+n)%6],i); else if(a===2) buecher(par,x,y+.06,z+.38,4,i+n); else helm(par,x,y+.06,z+.38,BUNT[(i+n+2)%6]); }
}

/* ---------- Leben ---------- */
function mitarbeiterin(k,x,z){
  /* Schreibtisch mit Lampe, Telefon, Tasse und Buch; sie steht dahinter */
  const t=gruppe(k.scene,x,0,z);
  box(t,3.2,.14,1.3,HELLHOLZ,0,1.05,0); box(t,3.0,.7,.08,TUERKIS,0,.62,.55); [-1.45,1.45].forEach(a=>box(t,.16,1.0,1.15,HOLZ2,a,.5,0));
  [-.4,.4].forEach((a,i)=>{ box(t,.5,.03,.66,CREME,a*.62,1.14,.05).rotation.z=(i?1:-1)*.07; for(let j=0;j<4;j++) box(t,.34,.012,.03,METALL2,a*.62,1.17,-.15+j*.13); });
  walze(t,.22,.07,DUNKELGRUEN,-1.2,1.16,-.1); strich(t,[-1.2,1.18,-.1],[-1.2,1.75,-.1],.03,GOLD); rohr(t,.14,.34,.28,DUNKELGRUEN,-1.1,1.83,-.05,14,true); ball(t,.11,basis(0xfff2b0),-1.1,1.74,-.05);
  box(t,.46,.14,.36,ROT,1.1,1.19,-.15); quer(walze(t,.07,.5,ROT,1.1,1.34,-.15)); walze(t,.11,.22,BLAU,.7,1.23,.28); ring(t,.07,.022,BLAU,.83,1.23,.28);
  PO.sparsam(t); k.kasten(x,z,3.3,1.4);
  const f=PO.person(k,k.scene,x+.1,z-1.15,0,{ farbe:TUERKIS, kappe:undefined, haar:0x8a3a18, ruhig:true });
  const d=gruppe(f.kopf,0,0,0); ball(d,.17,0x8a3a18,0,.32,-.14); [-.11,.11].forEach(a=>ring(d,.075,.014,SCHWARZ,a,.05,.31)); verschmelze(d);
  k.kreis(x+.1,z-1.15,.5);
  k.anim.push(t2=>{ f.kopf.rotation.y=Math.sin(t2*.6)*.45; f.armR.rotation.x=-.8+Math.sin(t2*5)*.12; f.armL.rotation.x=-.55; });
}
/* Kind, das seinen Teddy sucht: läuft umher, schaut links und rechts, gelbes Fragezeichen über dem Kopf */
function kind(k,weg){
  const g=lebt(k.scene,weg[0][0],0,weg[0][1]), innen=gruppe(g,0,0,0); innen.rotation.y=Math.PI/2;
  const f=PO.person(k,innen,0,0,0,{ gr:.74, farbe:ORANGE, hose:BLAU, haar:0xd89a30, ruhig:true });
  const q=lebt(g,0,2.2,0), q2=gruppe(q,0,0,0);
  ring(q2,.17,.055,basis(GELB),0,.34,0,Math.PI*1.4).rotation.z=-Math.PI*.45; strich(q2,[.03,.18,0],[0,.02,0],.055,basis(GELB)); ball(q2,.065,basis(GELB),0,-.14,0);
  verschmelze(q2);
  k.anim.push(t=>{ f.kopf.rotation.y=Math.sin(t*1.7)*.8; f.armR.rotation.x=-2.3+Math.sin(t*2)*.12; f.armL.rotation.x=Math.sin(t*6)*.4; q.rotation.y=-g.rotation.y; q.position.y=2.25+Math.sin(t*3)*.08; });
  laeufer(k,g,weg,.8,0,8);
}

/* ---------- Raum ---------- */
function baue(k){
  const sc=k.scene;
  const h=PO.huelle(k,{ B,T,H, himmelLicht:0xfff4e2, grund:0x5a4a38, staerke:.75, sonne:0xffe8c4, sonneStaerke:.38,
    wandBild:PO.putzBild('#bfeae4'), bodenBild:PO.dielenBild([174,122,76]), leiste:HOLZ2, sockel:1.3, sockelFarbe:0x7cc0bc, oeffnung:{x:AX,b:4.3,h:4.4} });
  const hinten=h.hinten, links=h.links, rechts=h.rechts;
  const tuer=baueRollregal(k,sc,hinten);

  /* ---------- hohe Holzregale an den Rändern (blenden mit den Wänden aus) ---------- */
  const rh=gruppe(hinten,0,0,0), rl=gruppe(links,0,0,0), rr=gruppe(rechts,0,0,0);
  holzregal(rh,-15.1,-12.95,0,5.4,1); holzregal(rh,15.1,-12.95,0,5.4,3);
  k.kasten(-15.1,-12.95,5.6,1.1); k.kasten(15.1,-12.95,5.6,1.1);
  [[-8.9,5.8],[-2.7,5.8],[3.5,5.8],[9.8,5.4]].forEach(([z,l],i)=>{ holzregal(rl,-17.4,z,Math.PI/2,l,i*2); holzregal(rr,17.4,z,-Math.PI/2,l,i*2+1); k.kasten(-17.4,z,1.15,l+.2); k.kasten(17.4,z,1.15,l+.2); });

  /* ---------- Rückwand: hohe Bretter, Uhr, Wandlampen ---------- */
  const wd=gruppe(hinten,0,0,0), Z=HINTEN;
  wandbrett(wd,-11.8,-4.3,5.05,Z,0); wandbrett(wd,8.4,12.0,5.05,Z,2);
  wanduhr(wd,-3.45,5.65,Z);
  [-12.0,-7.7,-3.4,8.15,11.9].forEach(x=>{ box(wd,.14,.4,.1,HOLZ3,x,3.5,Z+.06); rohr(wd,.16,.3,.34,ORANGE,x,3.8,Z+.3,12,true); ball(wd,.11,basis(0xfff0b8),x,3.7,Z+.3); strich(wd,[x,3.45,Z+.08],[x,3.68,Z+.3],.03,HOLZ3); });
  [wd,rh,rl,rr].forEach(g=>{ PO.sparsam(g); ohneSchatten(g); });
  /* Hängelampen über den Seiten (verdecken nichts) */
  const la=gruppe(sc,0,0,0);
  [[-14.2,-6],[14.2,-6],[-14.2,4.5],[14.2,4.5]].forEach(([x,z])=>PO.lampe(la,x,5.5,z,DUNKELGRUEN,1.2));
  ohneSchatten(la); verschmelze(la);

  /* ---------- Teppiche ---------- */
  const tp=gruppe(sc,0,0,0);
  [[-2.1,4.8,3.4,2.5,0x2a8a90,0x9ad8d4],[1.8,-5.2,2.8,2.0,0xc0503a,0xf0b878]].forEach(([x,z,a,b,f1,f2])=>{ hell(walze(tp,1,.012,f1,x,.008,z)).scale.set(a,.012,b); hell(walze(tp,1,.014,f2,x,.01,z)).scale.set(a*.8,.014,b*.78); hell(walze(tp,1,.016,f1,x,.012,z)).scale.set(a*.62,.016,b*.58); });
  verschmelze(tp);

  /* ---------- Deko am Boden ---------- */
  const v=gruppe(sc,0,0,0);
  /* vorn entlang */
  ballkiste(v,-14.6,12.0); k.kasten(-14.6,12.0,1.85,1.25);
  kiste(v,-12.4,0,12.2,1.4,1.0,1.1,PAPPE); kiste(v,-12.5,1.0,12.2,.9,.6,.8,PAPPE2); k.kasten(-12.4,12.2,1.5,1.2);
  schlitten(v,-9.8,12.2,.08); k.kasten(-9.7,12.2,2.5,1.0);
  buecherturm(v,-7.2,12.3,6); buecherturm(v,-6.2,12.5,3); k.kasten(-6.7,12.4,2.1,.9);
  stiefel(v,-4.2,12.3,GELB); stiefel(v,-3.2,12.4,ROT); stiefel(v,-2.2,12.25,GRUEN); k.kasten(-3.2,12.35,2.8,.75);
  trommel(v,0,12.2); k.kreis(0,12.2,.6);
  kiste(v,2.2,0,12.25,1.3,.85,1.0,PAPPE2); ball1(v,2.2,.85,12.25,.36,GRUEN,1); k.kasten(2.2,12.25,1.4,1.1);
  skateboard(v,4.7,12.3,.15); k.kasten(4.7,12.3,1.75,.8);
  tasche(v,7.0,0,12.3,1.4,BLAU); tasche(v,8.6,0,12.1,1.2,LILA); k.kasten(7.75,12.2,3.0,.85);
  buecherturm(v,10.6,12.3,4); k.kreis(10.6,12.3,.55);
  ballkiste(v,12.6,12.0); k.kasten(12.6,12.0,1.85,1.25);
  kiste(v,14.9,0,12.1,1.5,1.1,1.1,PAPPE); helm(v,14.9,1.1,12.15,ROT); k.kasten(14.9,12.1,1.6,1.2);
  /* im Raum, an den Seiten */
  gitarre(v,-15.4,-9.8,.5); k.kreis(-15.4,-9.8,.55);
  kiste(v,-15.2,0,5.0,1.5,.95,1.2,PAPPE); kiste(v,-15.3,.95,5.0,1.0,.65,.9,PAPPE2); ball1(v,-15.2,1.6,5.0,.33,ORANGE,0); k.kasten(-15.2,5.0,1.6,1.3);
  buecherturm(v,-15.4,-1.4,7); buecherturm(v,-15.1,-.35,4); k.kasten(-15.25,-.9,1.35,1.9);
  ballkiste(v,15.0,.9); k.kasten(15.0,.9,1.85,1.25);
  kiste(v,15.1,0,8.2,1.5,1.0,1.2,PAPPE2); tasche(v,15.1,1.0,8.25,1.3,ROT); k.kasten(15.1,8.2,1.6,1.3);
  trommel(v,15.2,-8.6); k.kreis(15.2,-8.6,.6);
  PO.topfblume(v,-13.0,0,-10.6,ROSA,2.0); k.kreis(-13.0,-10.6,.45);
  PO.topfblume(v,12.8,0,-10.6,GELB,2.0); k.kreis(12.8,-10.6,.45);
  kiste(v,-11.6,0,8.4,1.4,.9,1.1,PAPPE); buecher(v,-11.6,.9,8.45,6,3); k.kasten(-11.6,8.4,1.5,1.2);
  schlitten(v,12.6,9.2,-.5); k.kasten(12.6,9.2,2.2,1.6);
  PO.sparsam(v);
  stehlampe(k,-14.6,-3.8,ORANGE); stehlampe(k,14.6,5.0,GELB);

  /* ---------- Leben ---------- */
  mitarbeiterin(k,-2.2,5.2);
  kind(k,[[3.0,8.4],[7.0,9.2],[7.6,10.4],[1.8,10.2]]);
  katze(k,[[-2.6,-8.8],[2.8,-8.4],[2.4,-3.4],[-2.4,-2.2]],1.1);

  /* ---------- Licht (mit dem Flurlicht vier Punktlichter) ---------- */
  [[-10,5.2,-5,.34],[10,5.2,-3,.34],[-3.2,3.0,5.4,.3]].forEach(([x,y,z,s])=>{ const l=new THREE.PointLight(0xffd8a0,s,15,1.5); l.position.set(x,y,z); sc.add(l); });

  return { tuer, start:[2.4,.6] };
}

/* Verstecke für die Edelsteine */
const verstecke=[[-14.4,-8.4],[-11.4,-8.6],[-7.6,-8.8],[-3.8,-8.4],[4.6,-9.0],[8.2,-7.6],[15.0,-5.8],[-14.0,-1.8],[-9.2,-1.4],[-3.4,-5.6],
  [2.8,-5.8],[8.8,-1.2],[14.0,-1.4],[-13.6,7.0],[-6.8,9.2],[-.8,1.4],[1.0,7.4],[13.0,2.8],[-9.4,6.4],[12.2,6.8]];

/* ---------- kleine Bauteile der Gegenstände ---------- */
/* Fund-Etikett: spitzes Schild mit Loch, Spitze nach rechts */
function etikett(par,x,y,z,s,farbe,dreh){
  const g=gruppe(par,x,y,z); g.scale.setScalar(s); g.rotation.z=dreh||0;
  box(g,.66,.42,.05,farbe,-.08,0,0); const sp=rohr(g,.001,.297,.26,farbe,.38,0,0,4); sp.geometry.rotateY(Math.PI/4); sp.rotation.z=-Math.PI/2; sp.scale.z=.12;
  flach(walze(g,.055,.07,WEISS,.3,0,0)); flach(walze(g,.025,.08,SCHWARZ,.3,0,0));
  [.08,-.08].forEach((v,i)=>box(g,i?.3:.42,.035,.02,DUNKEL,i?-.2:-.14,v,.035));
  return g;
}
function schluessel(par,x,y,z,farbe,s){
  const g=gruppe(par,x,y,z); g.scale.setScalar(s||1);
  ring(g,.15,.05,farbe,0,0,0); box(g,.09,.5,.07,farbe,0,-.38,0); box(g,.17,.08,.07,farbe,.1,-.58,0); box(g,.12,.08,.07,farbe,.08,-.44,0);
}
/* Schirm, zusammengerollt: Spitze unten im Ständer, gebogener Griff oben */
function schirm(par,x,z,nx,nz,farbe){
  const g=gruppe(par,x,.4,z); g.rotation.set(nz,0,-nx);
  kegel(g,.2,1.4,farbe,0,.85,0).rotation.z=Math.PI; walze(g,.205,.09,farbe,0,1.57,0); walze(g,.13,.07,WEISS,0,1.05,0);
  walze(g,.04,.6,METALL2,0,1.85,0); ring(g,.15,.055,HOLZ2,.15,2.14,0,Math.PI); walze(g,.055,.14,HOLZ2,.3,2.08,0);
}
function rucksack(par,x,y,z,farbe,dreh,s){
  const g=gruppe(par,x,y,z); g.rotation.y=dreh||0; g.scale.setScalar(s||1);
  box(g,.8,.7,.45,farbe,0,.35,0); ball(g,.4,farbe,0,.7,0,1,.75,.56);
  box(g,.58,.4,.14,farbe,0,.34,.27); box(g,.6,.05,.03,WEISS,0,.52,.35); box(g,.05,.14,.03,GOLD,.18,.46,.36);
  ring(g,.15,.04,SCHWARZ,0,.97,0,Math.PI); [-.25,.25].forEach(a=>box(g,.09,.5,.03,SCHWARZ,a,.78,.235));
}
function muetze(par,x,y,z,farbe,kipp){
  const g=gruppe(par,x,y,z); g.rotation.z=kipp||0; ball(g,.34,farbe,0,.18,0,1,1.05,1); walze(g,.355,.17,farbe,0,.09,0); flach(ring(g,.355,.045,WEISS,0,.17,0)); ball(g,.14,WEISS,0,.6,0);
}
function koffer(par,x,y,z,b,h,t,farbe,dreh){
  const g=gruppe(par,x,y,z); g.rotation.y=dreh||0;
  box(g,b,h,t,farbe,0,h/2,0); [-b*.28,b*.28].forEach(a=>{ box(g,.14,h+.02,t+.03,HOLZ3,a,h/2,0); box(g,.18,.13,.04,GOLD,a,h*.72,t/2+.03); });
  [-1,1].forEach(v=>[.07,h-.07].forEach(c=>box(g,.18,.16,t+.05,GOLD,v*(b/2-.07),c,0)));
  ring(g,.2,.05,SCHWARZ,0,h*.5,t/2+.05,Math.PI); box(g,.5,.07,.08,SCHWARZ,0,h*.5,t/2+.04);
}
/* Kuscheltier sitzend, Boden bei y. art: 'baer','hase','frosch' */
function tier(par,x,y,z,art,farbe,s){
  const g=gruppe(par,x,y,z); g.scale.setScalar(s||1); const hellf=art==='frosch'?0xd8ee90:TEDDY2;
  ball(g,.23,farbe,0,.24,0,1,1.1,.85); ball(g,.14,hellf,0,.22,.14,1,1.1,.55);
  [-1,1].forEach(v=>{ ball(g,.1,farbe,v*.18,.08,.18,1,.85,1.35); ball(g,.05,hellf,v*.18,.08,.31,1,1,.4); strich(g,[v*.16,.36,.04],[v*.31,.2,.14],.065,farbe); ball(g,.075,farbe,v*.31,.2,.14); });
  ball(g,.21,farbe,0,.64,.02);
  if(art==='frosch'){ [-1,1].forEach(v=>{ ball(g,.085,farbe,v*.11,.83,.06); ball(g,.05,WEISS,v*.11,.84,.13); ball(g,.025,SCHWARZ,v*.11,.84,.175); }); box(g,.18,.025,.03,DUNKELGRUEN,0,.59,.22); }
  else { [-1,1].forEach(v=>{ if(art==='hase'){ ball(g,.065,farbe,v*.1,.98,0,1,3,.7); ball(g,.035,ROSA,v*.1,.98,.04,1,3.5,.5); } else { ball(g,.085,farbe,v*.16,.82,0,1,1,.6); ball(g,.045,hellf,v*.16,.82,.045,1,1,.5); } ball(g,.028,SCHWARZ,v*.075,.69,.2); });
    ball(g,.09,hellf,0,.58,.18,1,.8,.8); ball(g,.032,SCHWARZ,0,.61,.26); }
  box(g,.2,.06,.04,ROT,0,.46,.2);
}

/* Gegenstände: Reihenfolge = ort 1 bis 10. steh = Platz der Figur davor, treffer = Tippfläche [Breite, Höhe, Tiefe] */
const gegenstaende=[
  { x:-5.5, z:HINTEN, wand:'hinten', steh:[-5.5,-11.2], kasten:[2.8,.8], treffer:[2.7,2.7,.8], trefferY:1.5, baue(g){ /* 1 Etikettentafel */
      box(g,2.65,2.6,.1,HOLZ2,0,2.85,.07); box(g,2.43,2.38,.06,WEISS,0,2.85,.12);
      const F=[0xfff080,0x8ad0ff,0xffb0c0,0xa8e890,0xffc870,0xd0a8f0];
      [[-.6,3.6,.12],[.58,3.65,-.1],[-.55,2.85,-.14],[.62,2.9,.1],[-.58,2.1,.08],[.56,2.13,-.12]].forEach(([x,y,d],i)=>{ etikett(g,x,y,.2,1.1,F[i],d); const px=x+.33*Math.cos(d), py=y+.36*Math.sin(d); strich(g,[px,py,.22],[px+.04,py+.28,.2],.014,ROT); ball(g,.065,ROT,px+.04,py+.28,.2); }); } },
  { x:-9.6, z:HINTEN, wand:'hinten', steh:[-9.6,-11.2], kasten:[2.8,.8], treffer:[2.7,2.4,.8], trefferY:1.6, baue(g){ /* 2 Schlüsselbrett */
      box(g,2.7,2.25,.14,HOLZ,0,2.85,.09); box(g,2.8,.14,.2,HOLZ3,0,4.02,.11); box(g,2.8,.14,.2,HOLZ3,0,1.7,.11);
      [3.65,2.62].forEach((y,r)=>[-.96,-.32,.32,.96].forEach((x,i)=>{ box(g,.36,.14,.03,CREME,x,y+.2,.17); flach(walze(g,.045,.2,METALL2,x,y,.24)); schluessel(g,x,y-.13,.33,(i+r)%2?METALL:GOLD,(i+r*2)%3===0?1.1:.92); if((i+r)%3===1) ball(g,.11,BUNT[i],x-.2,y-.3,.28,1,1.3,.4); })); } },
  { x:-11.8, z:-4.8, steh:[-10.3,-3.2], r:1.15, treffer:[2.3,3.1,2.0], baue(g,k){ /* 3 Schirmständer */
      rohr(g,.72,.62,1.15,TUERKIS,0,.6,0,20,true); walze(g,.64,.08,DUNKEL,0,.06,0); [1.18,.7,.2].forEach((y,i)=>flach(ring(g,[.72,.68,.64][i],.055,GOLD,0,y,0)));
      [[-.28,.1,-.22,.08,ROT],[.28,.14,.2,.1,BLAU],[0,-.28,.02,-.2,GELB],[-.08,.3,-.05,.2,LILA],[.12,-.04,.1,-.05,GRUEN]].forEach(([x,z,a,b,f])=>schirm(g,x,z,a,b,f));
      /* ein offener Schirm lehnt davor */
      const o=gruppe(g,.82,.5,.55); o.rotation.set(.75,0,-.45);
      for(let i=0;i<8;i++){ const m=new THREE.Mesh(new THREE.ConeGeometry(.62,.34,3,1,true,i*Math.PI/4,Math.PI/4),mat(i%2?WEISS:ROT,{side:THREE.DoubleSide})); m.position.set(0,.17,0); m.castShadow=true; o.add(m); }
      walze(o,.025,.95,METALL2,0,-.1,0); walze(o,.03,.14,HOLZ2,0,.4,0); ring(o,.12,.045,HOLZ2,.12,-.57,0,Math.PI).rotation.z=Math.PI; 
      /* durchsichtig, wenn die Figur dahinter steht */
      verschmelze(g); k.verdecker(g,-11.8,-4.8,.9); } },
  { x:-5.8, z:-4.6, steh:[-5.0,-2.6], kasten:[3.0,1.5], treffer:[2.9,2.7,1.5], baue(g,k){ /* 4 Karteikasten */
      box(g,2.8,.14,1.35,HELLHOLZ,0,1.12,0); box(g,2.6,.8,1.2,HOLZ,0,.67,0); [-1.22,1.22].forEach(a=>[-.52,.52].forEach(c=>box(g,.16,.3,.16,HOLZ3,a,.15,c)));
      [-.65,.65].forEach(a=>{ box(g,1.14,.6,.05,HELLHOLZ,a,.68,.62); box(g,.5,.18,.03,CREME,a,.78,.66); box(g,.34,.08,.1,GOLD,a,.54,.68); });
      /* offener Kasten mit Karten und bunten Reitern */
      box(g,2.2,.08,.95,HOLZ2,0,1.23,0); [-1.08,1.08].forEach(a=>box(g,.1,.5,.95,HOLZ2,a,1.46,0)); box(g,2.2,.42,.08,HOLZ2,0,1.42,.45); box(g,2.2,.6,.08,HOLZ2,0,1.5,-.45);
      for(let i=0;i<10;i++){ const x=-.9+i*.2, q=gruppe(g,x,1.28,0); q.rotation.z=i<5?.2:-.14; box(q,.06,.72,.74,i%2?WEISS:CREME,0,.36,0); box(q,.07,.16,.24,BUNT[i%6],0,.77,-.24+(i%3)*.24); }
      box(g,.7,.22,.03,CREME,0,1.43,.5); box(g,.46,.05,.02,DUNKEL,0,1.43,.52);
      /* hochgeklappter Deckel */
      const d=gruppe(g,0,1.8,-.49); d.rotation.x=-.35; box(d,2.2,.8,.08,HOLZ2,0,.4,0); box(d,1.9,.55,.03,HOLZ,0,.4,.05); 
      /* durchsichtig, wenn die Figur dahinter steht */
      verschmelze(g); k.verdecker(g,-5.8,-4.6,1.4); } },
  { x:6.0, z:-5.4, steh:[4.9,-3.1], kasten:[3.1,2.0], treffer:[3.0,2.6,1.9], baue(g){ /* 5 Rucksackkiste */
      box(g,2.8,.12,1.7,HOLZ2,0,.1,0); [-1,1].forEach(v=>{ [.35,.72].forEach(y=>{ box(g,2.8,.28,.1,HELLHOLZ,0,y,v*.82); box(g,.1,.28,1.6,HELLHOLZ,v*1.35,y,0); }); [-1.35,1.35].forEach(x=>box(g,.18,.95,.18,HOLZ2,x,.5,v*.82)); });
      rucksack(g,-.8,.65,.2,ROT,.2,1.15); rucksack(g,.2,.8,-.3,GRUEN,-.1,1.2); rucksack(g,.9,.6,.28,0x5a6ae0,-.3,1.1); rucksack(g,-.3,.3,.35,GELB,-.05,1.0);
      etikett(g,.55,.55,.93,.9,CREME,-.15); } },
  { x:10.1, z:HINTEN, wand:'hinten', steh:[10.1,-11.2], kasten:[2.8,.8], treffer:[2.7,2.6,.8], trefferY:1.6, baue(g){ /* 6 Ordnungsplakat */
      box(g,2.72,2.42,.08,TUERKIS,0,2.9,.07); PO.tafel(g,ordnungBild(),2.5,2.2,0,2.9,.125);
      [-1.2,1.2].forEach(x=>[1.85,3.95].forEach(y=>ball(g,.08,GOLD,x,y,.14))); } },
  { x:12.0, z:-3.4, dreh:-.12, steh:[11.0,-1.4], kasten:[3.7,1.4], treffer:[3.6,2.6,1.3], baue(g){ /* 7 Fundfahrrad */
      box(g,3.5,.08,.9,HOLZ2,0,.04,0); [-1.02,1.02].forEach(x=>[-.2,.2].forEach(z=>box(g,.35,.3,.07,METALL2,x,.2,z)));
      PO.fahrrad(g,0,0,0,{ gr:1.45, farbe:ROT }).position.y=.05;
      /* großes Etikett an einer Schnur am Lenker */
      strich(g,[.48,1.95,.4],[.62,1.55,.5],.015,DUNKEL); etikett(g,.4,1.35,.52,1.15,0xfff080,.5); } },
  { x:-8.4, z:2.6, steh:[-6.5,3.5], r:1.3, treffer:[2.5,2.3,2.2], baue(g){ /* 8 Mützenkorb */
      rohr(g,1.08,.78,.95,WEIDE,0,.5,0,18); [.15,.4,.65,.88].forEach((y,i)=>flach(ring(g,.8+i*.095,.05,WEIDE2,0,y,0))); flach(ring(g,1.09,.1,WEIDE2,0,.98,0));
      for(let i=0;i<14;i++){ const a=i*.449; strich(g,[Math.cos(a)*.8,.05,Math.sin(a)*.8],[Math.cos(a)*1.09,.95,Math.sin(a)*1.09],.025,WEIDE2); }
      muetze(g,-.5,.92,.2,ROT,.25); muetze(g,.45,.95,.25,BLAU,-.2); muetze(g,0,1.12,-.3,GRUEN,.05); muetze(g,.05,.88,.55,GELB,-.05); muetze(g,-.45,.95,-.35,LILA,.3);
      /* eine Schirmmütze oben und eine neben dem Korb */
      [[.55,1.2,-.3,ORANGE],[.85,.02,.95,TUERKIS]].forEach(([x,y,z,f])=>{ ball(g,.3,f,x,y+.1,z,1,.65,1); box(g,.36,.05,.3,f,x,y+.08,z+.33); ball(g,.06,WEISS,x,y+.3,z); }); } },
  { x:9.8, z:5.4, steh:[8.6,7.3], kasten:[3.5,1.2], treffer:[3.4,3.4,1.2], baue(g,k){ /* 9 Kuscheltier-Regal */
      box(g,3.3,3.0,.08,HOLZ,0,1.55,-.45); [-1.62,1.62].forEach(x=>box(g,.14,3.1,1.0,HOLZ2,x,1.55,0));
      [.2,1.25,2.3].forEach(y=>box(g,3.2,.12,.98,HELLHOLZ,0,y,0)); box(g,3.5,.14,1.05,HOLZ2,0,3.15,0); box(g,3.2,.14,.06,ROSA,0,3.0,.48);
      tier(g,-1.0,.26,.12,'frosch',0x6ab83a,.95); tier(g,0,.26,.12,'baer',TEDDY,1.0); tier(g,1.0,.26,.12,'hase',0xe8e0d8,.85);
      tier(g,-1.02,1.31,.12,'hase',ROSA,.85); tier(g,0,1.31,.12,'frosch',0x4aa8d8,.95); tier(g,1.02,1.31,.12,'baer',0xe0a850,.98);
      tier(g,-.95,2.36,.12,'baer',0x8a5428,.7); tier(g,.02,2.36,.12,'hase',0xc8b0e8,.65); tier(g,.98,2.36,.12,'baer',0xf0d8a8,.7);
      verschmelze(g); k.verdecker(g,9.8,5.4,1.5); } },
  { x:6.6, z:2.0, dreh:-.1, steh:[5.2,3.6], r:1.2, treffer:[2.3,3.2,1.6], baue(g,k){ /* 10 Kofferstapel */
      koffer(g,0,0,0,2.2,.8,1.25,0x9a4a28,.05); koffer(g,.08,.8,0,1.85,.68,1.1,TUERKIS,-.12); koffer(g,-.08,1.48,0,1.5,.58,.95,GELB,.14);
      /* oberster Koffer, Deckel leicht offen */
      const o=gruppe(g,.02,2.06,0); o.rotation.y=-.08; koffer(o,0,0,0,1.15,.4,.76,ROT,0); box(o,1.07,.05,.7,CREME,0,.42,0);
      const d=gruppe(o,0,.44,-.37); d.rotation.x=-.75; box(d,1.15,.16,.76,ROT,0,.08,.38); box(d,1.0,.02,.62,CREME,0,-.005,.38); [-.32,.32].forEach(a=>box(d,.14,.18,.78,HOLZ3,a,.08,.38));
      /* durchsichtig, wenn die Figur dahinter steht */
      verschmelze(g); k.verdecker(g,6.6,2.0,1.2); } }
];

return { titel:'Das Fundbüro', breite:B, tiefe:T, oben:['20,26,26','44,66,66','96,140,136'], baue, gegenstaende, verstecke };
})();

/* Raum 4: Die Verkehrsschule. Warmer Klassenraum mit gelben Wänden, Holzsockel, Dielenboden, Fenstern mit Sonne,
   Kinderzeichnungen an Leinen, Schulbänken an den Rändern und einem Straßenteppich. Eine Polizistin unterrichtet, Kinder
   schauen zu und spielen, auf der Modellkreuzung fahren Autos nach den Ampeln, die Wanduhr läuft.
   Gegenstände 1 bis 8 wie im 2D-Szenario, 9 (Lehrfilm-Bildschirm) und 10 (Maltisch) sind neu.
   Ausgang: die Ampeltür in der Rückwand rechts mit großer Ampel daneben (Rot, beim Öffnen Gelb und Grün), dahinter der Hof. */
RAEUME3D.polizei[3] = (function(){
const { HOLZ, HOLZ2, HOLZ3, HELLHOLZ, LAUB, LAUB2, LAUB3, ROT, GRUEN, BLAU, HELLBLAU, DUNKELBLAU, GELB, NEON, ORANGE, CREME, WEISS, SCHWARZ, GOLD, METALL, METALL2, DUNKEL, HAUT } = PO;
const B=36, T=27, H=6.4, HINTEN=-13.5;
const AX=11;                       /* Mitte der Ampeltür */
const LILA=0x9a5ac0, ROSA=0xf07a9a, TUERBLAU=0x2f6aa8, TUERBLAU2=0x4a8ac4, ASPHALT=0x6a707a, GRAS=0x6ab04a;

const hell=m=>{ m.castShadow=false; return m; };
const flach=m=>{ m.rotation.x=Math.PI/2; return m; };
const quer=m=>{ m.rotation.z=Math.PI/2; return m; };
const ohneSchatten=g=>g.traverse(m=>{ if(m.isMesh) m.castShadow=false; });
const lebt=(par,x,y,z)=>{ const g=gruppe(par,x,y,z); g.userData.lebendig=true; return g; };
let KUPPEL=null;
/* halbe Kugel (Helmschale) */
function halb(par,c,x,y,z,sx,sy,sz){ const geo=KUPPEL||(KUPPEL=new THREE.SphereGeometry(1,16,8,0,Math.PI*2,0,Math.PI/2)); return teil(par,geo,c,x,y,z,sx,sy,sz); }

/* ---------- Bilder ---------- */
const kreis=(g,x,y,r,f)=>{ g.fillStyle=f; g.beginPath(); g.arc(x,y,r,0,7); g.fill(); };
const rechteck=(g,x,y,w,h,f)=>{ g.fillStyle=f; g.fillRect(x,y,w,h); };
const vieleck=(g,p,f)=>{ g.fillStyle=f; g.beginPath(); p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])); g.closePath(); g.fill(); };
const linie=(g,p,f,w)=>{ g.strokeStyle=f; g.lineWidth=w; g.lineCap='round'; g.beginPath(); p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])); g.stroke(); };
const schrift=(g,t,x,y,gr,f)=>{ g.fillStyle=f; g.font='700 '+gr+'px Andika, Arial, sans-serif'; g.textAlign='center'; g.textBaseline='middle'; g.fillText(t,x,y); };
/* Blick aus dem Fenster: Himmel mit Sonne, Häuser, Baum */
function aussichtBild(){
  return bild(256,256,(g)=>{ const v=g.createLinearGradient(0,0,0,190); v.addColorStop(0,'#8accf8'); v.addColorStop(1,'#fff0c8'); g.fillStyle=v; g.fillRect(0,0,256,256);
    const s=g.createRadialGradient(188,58,10,188,58,80); s.addColorStop(0,'rgba(255,240,150,1)'); s.addColorStop(1,'rgba(255,240,150,0)'); g.fillStyle=s; g.fillRect(90,0,166,150); kreis(g,188,58,28,'#ffd830');
    [[40,70,18],[62,64,24],[86,72,16]].forEach(([x,y,r])=>kreis(g,x,y,r,'#ffffff'));
    [[6,160,'#e8a868'],[92,142,'#a8c8e0'],[180,168,'#f0c878']].forEach(([x,y,f])=>{ rechteck(g,x,y,68,90,f); vieleck(g,[[x-8,y+2],[x+34,y-32],[x+76,y+2]],'#b84a30'); rechteck(g,x+12,y+18,16,20,'#4a78a8'); rechteck(g,x+40,y+18,16,20,'#4a78a8'); });
    kreis(g,86,208,30,'#5a9a3a'); kreis(g,168,218,22,'#72b844'); rechteck(g,0,232,256,24,'#7ab050'); });
}
/* Wandtafel: Merksätze und ein Auto auf einem Weg */
function tafelBild(){
  return bild(768,448,(g)=>{ rechteck(g,0,0,768,448,'#2a5e40'); for(let i=0;i<70;i++) rechteck(g,zufall()*720,zufall()*430,20+zufall()*60,3,'rgba(255,255,255,.04)');
    schrift(g,'1 km = 1000 m',384,84,70,'#f6f6ea'); schrift(g,'1 h = 60 min',384,176,70,'#f6f6ea');
    linie(g,[[80,372],[690,372]],'#f6f6ea',7); linie(g,[[652,346],[692,372],[652,398]],'#f6f6ea',7);
    rechteck(g,130,300,130,46,'#f4d070'); vieleck(g,[[155,300],[176,264],[226,264],[248,300]],'#f4d070'); rechteck(g,182,274,34,22,'#2a5e40'); kreis(g,160,350,18,'#f6f6ea'); kreis(g,232,350,18,'#f6f6ea');
    linie(g,[[560,368],[560,260]],'#f6f6ea',7); vieleck(g,[[562,262],[630,282],[562,306]],'#f08a70'); });
}
/* Plakat mit Verkehrszeichen */
function schilderBild(){
  return bild(512,384,(g)=>{ rechteck(g,0,0,512,384,'#ffffff'); rechteck(g,0,0,512,16,'#f2c14e'); rechteck(g,0,368,512,16,'#f2c14e');
    kreis(g,95,108,70,'#d83a2a'); kreis(g,95,108,50,'#ffffff');
    kreis(g,256,108,70,'#1a62c0'); linie(g,[[256,150],[256,70]],'#ffffff',20); linie(g,[[222,102],[256,68],[290,102]],'#ffffff',20);
    vieleck(g,[[417,34],[495,172],[339,172]],'#d83a2a'); vieleck(g,[[417,70],[466,153],[368,153]],'#ffffff'); rechteck(g,410,96,14,32,'#1c1814'); kreis(g,417,140,8,'#1c1814');
    rechteck(g,42,220,122,122,'#1a62c0'); schrift(g,'P',103,284,96,'#ffffff');
    const acht=[]; for(let i=0;i<8;i++){ const a=Math.PI/8+i*Math.PI/4; acht.push([256+Math.cos(a)*72,281+Math.sin(a)*72]); } vieleck(g,acht,'#d83a2a'); schrift(g,'STOP',256,283,40,'#ffffff');
    vieleck(g,[[417,208],[490,281],[417,354],[344,281]],'#c8c0a8'); vieleck(g,[[417,216],[482,281],[417,346],[352,281]],'#ffffff'); vieleck(g,[[417,236],[462,281],[417,326],[372,281]],'#f2c020'); });
}
/* Plakat Weg und Zeit: Uhr ohne Zahlen, Straße, Auto, Zielfahne */
function zeitBild(){
  return bild(512,384,(g)=>{ rechteck(g,0,0,512,384,'#fffaf0'); rechteck(g,0,0,512,14,'#c8781a'); rechteck(g,0,370,512,14,'#c8781a');
    kreis(g,128,118,86,'#3a3a40'); kreis(g,128,118,72,'#ffffff'); for(let i=0;i<12;i++){ const a=i*Math.PI/6; kreis(g,128+Math.cos(a)*57,118+Math.sin(a)*57,i%3?4:7,'#3a3a40'); } linie(g,[[128,118],[128,66]],'#d83a2a',9); linie(g,[[128,118],[164,138]],'#1c1814',11); kreis(g,128,118,9,'#1c1814');
    schrift(g,'Weg und Zeit',355,100,48,'#c8781a'); linie(g,[[252,146],[460,146]],'#2a6ae0',8); linie(g,[[432,126],[462,146],[432,166]],'#2a6ae0',8);
    rechteck(g,24,252,464,72,'#7a808a'); for(let i=0;i<9;i++) rechteck(g,38+i*52,285,28,7,'#ffffff');
    rechteck(g,62,230,116,44,'#d83a2a'); vieleck(g,[[84,230],[104,200],[148,200],[168,230]],'#d83a2a'); rechteck(g,108,208,34,22,'#bfe4fa'); kreis(g,88,276,19,'#2a2a30'); kreis(g,152,276,19,'#2a2a30');
    linie(g,[[440,262],[440,178]],'#3a3a40',8); for(let i=0;i<3;i++) for(let j=0;j<3;j++) rechteck(g,444+i*14,180+j*14,14,14,(i+j)%2?'#ffffff':'#1c1814');
    schrift(g,'Start',116,350,28,'#3a3a40'); schrift(g,'Ziel',436,350,28,'#3a3a40'); });
}
/* sechs Kinderzeichnungen */
function zeichnung(n){
  return bild(192,160,(g)=>{ rechteck(g,0,0,192,160,['#ffffff','#fdf6e0','#eef8ff'][n%3]);
    if(n===0){ rechteck(g,0,125,192,35,'#6ab04a'); rechteck(g,50,75,70,55,'#f0a040'); vieleck(g,[[40,78],[85,35],[130,78]],'#d83a2a'); rechteck(g,75,100,22,30,'#7a5028'); kreis(g,160,32,20,'#f8d020'); }
    else if(n===1){ rechteck(g,0,118,192,26,'#7a808a'); rechteck(g,40,80,110,36,'#2a6ae0'); vieleck(g,[[60,80],[78,52],[122,52],[140,80]],'#2a6ae0'); kreis(g,66,118,16,'#1c1814'); kreis(g,128,118,16,'#1c1814'); kreis(g,36,32,18,'#f8d020'); }
    else if(n===2){ rechteck(g,0,130,192,30,'#6ab04a'); rechteck(g,52,80,16,52,'#7a5028'); kreis(g,60,62,36,'#3a9a4a'); [[48,54],[72,70],[66,44]].forEach(([x,y])=>kreis(g,x,y,7,'#d83a2a')); kreis(g,138,84,15,'#f0c098'); linie(g,[[138,98],[138,126],[124,144]],'#8a4ac0',7); linie(g,[[138,126],[152,144]],'#8a4ac0',7); linie(g,[[118,108],[158,108]],'#8a4ac0',7); }
    else if(n===3){ [58,134].forEach(x=>{ g.strokeStyle='#1c1814'; g.lineWidth=7; g.beginPath(); g.arc(x,108,30,0,7); g.stroke(); }); linie(g,[[58,108],[86,68],[118,68],[134,108],[94,108],[86,68]],'#d83a2a',7); linie(g,[[118,68],[112,48],[130,48]],'#1c1814',6); linie(g,[[74,62],[96,62]],'#1c1814',6); }
    else if(n===4){ rechteck(g,0,60,192,100,'#7a808a'); for(let i=0;i<6;i++) rechteck(g,52,66+i*16,88,9,'#ffffff'); kreis(g,28,26,12,'#f0c098'); linie(g,[[28,36],[28,54]],'#2a6ae0',8); }
    else { ['#d83a2a','#f28a1a','#f8d020','#3a9a4a','#2a6ae0','#8a4ac0'].forEach((f,i)=>{ g.strokeStyle=f; g.lineWidth=12; g.beginPath(); g.arc(96,140,86-i*12,Math.PI,Math.PI*2); g.stroke(); }); rechteck(g,0,140,192,20,'#6ab04a'); } });
}
/* Straßenteppich */
function teppichBild(){
  return bild(768,576,(g)=>{ rechteck(g,0,0,768,576,'#e8a850'); rechteck(g,18,18,732,540,'#7ab85a');
    const weg=p=>{ g.lineJoin='round'; linie(g,p,'#e8e4d8',84); linie(g,p,'#767c88',68); g.setLineDash([22,20]); linie(g,p,'#ffffff',5); g.setLineDash([]); };
    weg([[100,100],[668,100],[668,476],[100,476],[100,100],[190,100]]); weg([[384,100],[384,476]]); weg([[100,288],[668,288]]);
    for(let i=0;i<5;i++){ rechteck(g,350+i*15,150,9,50,'#ffffff'); rechteck(g,500,254+i*15,50,9,'#ffffff'); }
    [[190,155,'#d86050'],[515,155,'#5a8ac8'],[190,345,'#f0c840']].forEach(([x,y,f])=>{ rechteck(g,x,y+28,78,54,f); vieleck(g,[[x-8,y+30],[x+39,y-2],[x+86,y+30]],'#a04830'); rechteck(g,x+30,y+52,18,30,'#7a5028'); });
    g.fillStyle='#6ac0e8'; g.beginPath(); g.ellipse(526,383,82,42,0,0,7); g.fill(); [[290,170],[290,390],[460,200],[620,200],[150,230]].forEach(([x,y])=>kreis(g,x,y,18,'#3a8a3a')); });
}
/* Himmel und Bäume im Hof hinter der Tür */
function hofBild(){
  return bild(512,384,(g)=>{ const v=g.createLinearGradient(0,0,0,280); v.addColorStop(0,'#7ac4f8'); v.addColorStop(1,'#fdf4d0'); g.fillStyle=v; g.fillRect(0,0,512,384); kreis(g,390,80,34,'#ffe040');
    [[90,90,26],[124,80,34],[160,94,24]].forEach(([x,y,r])=>kreis(g,x,y,r,'#ffffff'));
    for(let i=0;i<12;i++) kreis(g,i*48,292+(i%3)*10,44,i%2?'#5a9a3a':'#72b844'); rechteck(g,0,310,512,74,'#c89a60'); for(let i=0;i<16;i++) rechteck(g,i*34,296,12,60,'#e8d0a0'); rechteck(g,0,316,512,10,'#e8d0a0'); });
}
/* Erdkugel für den Globus */
function globusBild(){
  return bild(512,256,(g)=>{ rechteck(g,0,0,512,256,'#4aa0e0'); [[70,70,46,30],[100,150,26,48],[250,60,40,26],[268,130,34,50],[360,70,70,36],[420,180,34,22],[200,225,60,12]].forEach(([x,y,a,b])=>{ g.fillStyle='#5aaa48'; g.beginPath(); g.ellipse(x,y,a,b,.4,0,7); g.fill(); g.beginPath(); g.ellipse(x+a*.5,y-b*.4,a*.5,b*.6,-.5,0,7); g.fill(); }); rechteck(g,0,0,512,14,'#ffffff'); rechteck(g,0,242,512,14,'#ffffff'); });
}
/* Film: Wiese, Himmel und Straße mit Zebrastreifen */
function filmBild(){
  return bild(384,240,(g)=>{ rechteck(g,0,0,384,150,'#9ad8fa'); rechteck(g,0,118,384,52,'#6ab04a'); rechteck(g,0,162,384,78,'#6a707a'); for(let i=0;i<5;i++) rechteck(g,250,168+i*15,50,8,'#ffffff');
    [[30,80,'#e8a060'],[120,70,'#f0d070']].forEach(([x,y,f])=>{ rechteck(g,x,y,56,60,f); vieleck(g,[[x-6,y+2],[x+28,y-26],[x+62,y+2]],'#b84a30'); rechteck(g,x+10,y+14,14,16,'#4a78a8'); }); rechteck(g,334,100,10,50,'#7a5028'); kreis(g,339,92,24,'#3a8a3a'); });
}

/* ---------- Wandschmuck ---------- */
function fenster(par,tex,x,z,dreh){
  const g=gruppe(par,x,3.25,z); g.rotation.y=dreh;
  PO.tafel(g,tex,2.3,2.0,0,0,.07);
  [-1.22,0,1.22].forEach(a=>box(g,a?.18:.09,2.2,.14,WEISS,a,0,.12)); [-1.08,.15,1.08].forEach(y=>box(g,2.62,y===.15?.09:.18,.14,WEISS,0,y,.12));
  box(g,2.9,.14,.5,HELLHOLZ,0,-1.24,.27);
  [-1,1].forEach(s=>{ for(let i=0;i<3;i++) walze(g,.12,1.9-i*.24,i%2?CREME:ORANGE,s*(1.55-i*.17),.22+i*.12,.24); ball(g,.11,BLAU,s*1.46,-.34,.34,1.7,.6,.8); });
  quer(walze(g,.06,3.7,HOLZ3,0,1.36,.26)); [-1.86,1.86].forEach(a=>ball(g,.11,GOLD,a,1.36,.26));
  PO.topfblume(g,-.5,-1.17,.32,ROT,.7); PO.topfblume(g,.55,-1.17,.32,GELB,.6);
  schein(g,'rgba(255,230,140,.22)',.35,.3,.5,3.4);
}
/* Leine mit Zeichnungen, Mitte bei (x,y,z). Alle Bilder einer Leine liegen auf einer Fläche (ein Zeichenaufruf). */
function leine(par,bilder,x,y,z,dreh,n,ab){
  const g=gruppe(par,x,y,z); g.rotation.y=dreh; const w=n*1.05;
  strich(g,[-w/2-.15,.56,.1],[w/2+.15,.56,.1],.018,HOLZ3); [-1,1].forEach(v=>ball(g,.07,ROT,v*(w/2+.15),.56,.1));
  const t=bild(n*224,192,(c)=>{ for(let i=0;i<n;i++){ c.save(); c.translate(i*224+112,96+(i%2)*10); c.rotate(((i+ab)%3-1)*.05); c.drawImage(bilder[(i+ab)%6].image,-94,-80,188,160); c.restore(); } });
  const m=new THREE.Mesh(new THREE.PlaneGeometry(w,.9),new THREE.MeshLambertMaterial({map:t,transparent:true,alphaTest:.5})); m.position.set(0,.1,.12); g.add(m);
  for(let i=0;i<n;i++){ box(g,.1,.2,.06,[ROT,BLAU,GRUEN,GELB][(i+ab)%4],-w/2+.52+i*1.05,.52-(i%2)*.05,.14); }
}
function uhr(k,par,x,y,z){
  const g=gruppe(par,x,y,z);
  flach(walze(g,.72,.1,WEISS,0,0,.07)); ring(g,.72,.09,BLAU,0,0,.12);
  for(let i=0;i<12;i++){ const a=i*Math.PI/6; ball(g,i%3?.03:.05,SCHWARZ,Math.cos(a)*.55,Math.sin(a)*.55,.13); }
  const h=lebt(g,0,0,.16); box(h,.08,.34,.02,SCHWARZ,0,.15,0); const m=lebt(g,0,0,.19); box(m,.05,.52,.02,SCHWARZ,0,.22,0); const s=lebt(g,0,0,.22); box(s,.025,.55,.015,ROT,0,.2,0); ball(g,.06,ROT,0,0,.24);
  k.anim.push(t=>{ s.rotation.z=-t*Math.PI/30*3; m.rotation.z=-1.2-t*.02; h.rotation.z=1.1-t*.002; });
}

/* ---------- Möbel und Deko ---------- */
function stuhl(par,x,z,dreh,farbe){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh;
  box(g,.62,.09,.6,farbe,0,.55,0); [-1,1].forEach(a=>[-1,1].forEach(c=>walze(g,.04,.52,METALL2,a*.25,.27,c*.24)));
  [-1,1].forEach(a=>walze(g,.035,.6,METALL2,a*.25,.86,-.26)); box(g,.62,.28,.08,farbe,0,1.06,-.27);
}
/* Schulbank: Tisch mit zwei Stühlen (auf der Seite +z), darauf Hefte und Stifte. Hindernis wird gesetzt. */
function bank(k,par,x,z,dreh,farbe){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh;
  box(g,2.6,.12,1.0,HELLHOLZ,0,.98,0); box(g,2.66,.07,1.06,HOLZ,0,.9,0); [-1.18,1.18].forEach(a=>[-.38,.38].forEach(c=>walze(g,.05,.9,METALL2,a,.45,c))); box(g,2.3,.34,.05,HOLZ,0,.68,-.4);
  [-.65,.65].forEach((a,i)=>{ stuhl(g,a,.95,Math.PI,farbe); const heft=box(g,.5,.03,.36,[BLAU,ROT,GRUEN][(i+Math.round(Math.abs(x+z)))%3],a-.1,1.06,.08); heft.rotation.y=.2-i*.4; box(g,.4,.015,.27,WEISS,a-.1,1.083,.08).rotation.y=.2-i*.4;
    quer(walze(g,.025,.42,i?ORANGE:GELB,a+.35,1.065,.2)).rotation.y=.9; });
  walze(g,.11,.22,farbe,0,1.15,-.28); [-.04,0,.05].forEach((a,i)=>strich(g,[a,1.2,-.28],[a*3,1.48,-.28+(i-1)*.05],.018,[ROT,BLAU,GRUEN][i]));
  const q=Math.abs(Math.sin(dreh))>.5, mx=Math.sin(dreh)*.45, mz=Math.cos(dreh)*.45; k.kasten(x+mx,z+mz,q?2.0:2.7,q?2.7:2.0);
}
/* Schulranzen am Boden */
function ranzen(par,x,z,farbe,dreh){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh||0; box(g,.62,.62,.36,farbe,0,.34,0); ball(g,.32,farbe,0,.64,0,.97,.5,.56); box(g,.46,.26,.08,WEISS,0,.28,.2); box(g,.4,.2,.1,farbe,0,.28,.2); box(g,.64,.06,.38,METALL,0,.5,0); ring(g,.13,.03,DUNKEL,0,.82,0,Math.PI);
}
/* niedriger Schrank mit geschlossenen Türen, darauf Pflanze und Bauklötze */
function schrank(k,par,x,z,dreh,farbe){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh;
  box(g,2.8,1.2,.9,farbe,0,.65,0); box(g,3.0,.12,1.0,HELLHOLZ,0,1.31,0); box(g,2.7,.1,.8,HOLZ3,0,.05,0);
  [-.9,0,.9].forEach(a=>{ box(g,.78,.9,.05,CREME,a,.66,.46); ball(g,.07,GOLD,a+.2,.72,.52); });
  PO.topfblume(g,-.85,1.37,0,ROSA,1.15);
  [[.35,1.55,ROT],[.75,1.55,BLAU],[.55,1.91,GELB]].forEach(([a,y,f])=>box(g,.36,.36,.36,f,a,y,0)); kegel(g,.22,.34,GRUEN,1.15,1.55,0);
  const q=Math.abs(Math.sin(dreh))>.5; k.kasten(x,z,q?1.05:3.0,q?3.0:1.05);
}
/* Kind (nicht größer als die Spielfigur). sitzt: tiefer gesetzt */
function kind(k,par,x,z,dreh,farbe,haar,o){
  o=o||{}; const f=PO.person(k,par,x,z,dreh,{ gr:o.gr||.68, farbe, haar, haut:o.haut, rock:o.rock, hose:o.hose, winkt:o.winkt, phase:x+z });
  if(o.y) f.g.position.y=o.y; return f;
}

/* ---------- Ausgang: die Ampeltür ---------- */
function baueTuer(k,sc,hinten){
  const Z=HINTEN, st=gruppe(hinten,0,0,0);
  /* der Hof dahinter */
  const hof=hofBild();
  PO.tafel(hinten,hof,11,6.4,AX,3.2,Z-5.4);
  [-1,1].forEach(v=>{ const w=PO.tafel(hinten,hof,5,6.4,AX+v*5.45,3.2,Z-2.95); w.rotation.y=-v*Math.PI/2; });
  hell(box(st,10.9,.04,5.4,0x84b858,AX,-.03,Z-2.75)); hell(box(st,2.8,.03,5.4,0xd8c8a8,AX,-.008,Z-2.7));
  for(let i=0;i<7;i++) box(st,2.8,.01,.05,0xa89878,AX,.012,Z-.7-i*.72);
  PO.laubbaum(st,AX-2.9,Z-3.6,3.6); PO.laubbaum(st,AX+3.3,Z-4.4,3.0,LAUB2); PO.busch(st,AX+2.5,Z-1.8,.55); PO.busch(st,AX-2.4,Z-1.4,.45,LAUB2);
  [[-1.8,-2.4,ROT],[1.9,-3.2,GELB],[-1.9,-4.4,ROSA],[1.8,-4.8,WEISS],[3.6,-2.2,ROT],[-3.8,-1.8,GELB]].forEach(([a,c,f])=>{ walze(st,.025,.35,LAUB3,AX+a,.17,Z+c); ball(st,.13,f,AX+a,.38,Z+c); });
  ohneSchatten(st);
  /* Rahmen und Schwelle */
  const r=gruppe(hinten,AX,0,Z);
  [-1,1].forEach(s=>{ box(r,.42,4.5,.56,HOLZ3,s*1.8,2.25,.2); box(r,.56,.34,.66,PO.STEIN2,s*1.8,.17,.22); });
  box(r,4.2,.44,.6,HOLZ3,0,4.66,.22); box(r,4.4,.12,.68,HOLZ2,0,4.93,.22); box(r,3.2,.06,.9,PO.STEIN,0,.0,-.1);
  /* Arm der Ampel am Rahmen */
  box(r,.9,.14,.14,METALL2,-2.35,4.0,.18); box(r,.9,.14,.14,METALL2,-2.35,2.1,.18);
  verschmelze(r);
  /* Türblatt: blau mit Fenster, Drehpunkt links, schwingt in den Hof */
  const bl=lebt(hinten,AX-1.5,0,Z+.06);
  box(bl,3.0,4.38,.18,TUERBLAU,1.5,2.22,0);
  [.2,2.28,4.24].forEach(y=>box(bl,2.86,.18,.06,TUERBLAU2,1.5,y,.11)); [.16,2.84].forEach(x=>box(bl,.18,4.2,.06,TUERBLAU2,x,2.22,.11));
  box(bl,1.9,1.35,.06,WEISS,1.5,3.25,.11); box(bl,1.65,1.1,.05,mat(0xcdeeff,{emissive:0x5a7a90}),1.5,3.25,.135); box(bl,.07,1.1,.04,WEISS,1.5,3.25,.17); box(bl,1.65,.07,.04,WEISS,1.5,3.25,.17);
  strich(bl,[.85,3.35,.18],[1.15,3.68,.18],.025,WEISS);
  box(bl,1.65,1.35,.07,CREME,1.5,1.3,.12);
  const schloss=PO.zahlenschloss(bl,1.5,1.18,.27); schloss.scale.setScalar(1.45);
  ball(bl,.13,GOLD,2.62,2.0,.22); flach(walze(bl,.06,.14,METALL2,2.62,2.0,.13));
  verschmelze(bl);
  /* große Ampel direkt neben der Tür */
  const amp=PO.ampel(hinten,AX-2.62,2.5,Z+.38,{ pfosten:false, h:0, gr:1.75 });
  const lichter=['rgba(255,60,40,.65)','rgba(255,200,40,.65)','rgba(60,240,90,.65)'].map((f,i)=>{ const s=schein(hinten,f,AX-2.62,2.5+1.75*(.82-i*.42),Z+.85,1.25); s.visible=i===0; return s; });
  const setze=n=>{ amp.setze(n); lichter.forEach((s,i)=>s.visible=i===n); };
  const licht=new THREE.PointLight(0xfff0cc,.3,9,1.5); licht.position.set(AX,3.4,Z-2.4); sc.add(licht);
  k.kasten(AX,-13.1,4.2,.8); k.kasten(AX-2.62,-13.1,1.2,.8); /* geschlossene Tür und Ampel */
  let seit=null, stand=0;
  return ausgang(k,{ name:'Ampeltür', einfach:'Ampel-Tür', steh:[AX+.6,-11.2], durch:[AX+.2,-15.3], losNach:1.5,
    treffer:{x:AX-.4,y:2.4,z:-12.95,b:4.9,h:4.8,t:.9}, schildOben:[AX,5.55,-12.4], glanz:[AX,2.2,-12.8],
    bewege:(auf,t)=>{ if(auf<=.001) seit=null; else if(seit===null) seit=t;
      const e=seit===null?-1:t-seit, n=e<0?0:(e<.6?1:2); if(n!==stand){ stand=n; setze(n); }
      const a=Math.max(0,Math.min(1,(e-.5)/.9)); bl.rotation.y=Math.PI/2*a*a*(3-2*a); licht.intensity=.3+.6*a; } });
}

/* ---------- Raum ---------- */
function baue(k){
  const sc=k.scene;
  const h=PO.huelle(k,{ B,T,H, himmelLicht:0xfff0d4, grund:0x6a4c30, staerke:.73, sonne:0xffdca0, sonneStaerke:.42,
    wandBild:PO.putzBild('#f4d684'), bodenBild:PO.dielenBild([188,136,84],'#5a3a1c'), bodenWdh:[4.5,3.4],
    leiste:HOLZ2, sockel:1.25, sockelFarbe:0xb87c42, oeffnung:{x:AX,b:3.2,h:4.44} });
  sc.background=new THREE.Color(0x1c1208);
  const hinten=h.hinten, links=h.links, rechts=h.rechts;
  const tuer=baueTuer(k,sc,hinten);
  const aussicht=aussichtBild(), bilder=[0,1,2,3,4,5].map(zeichnung);

  /* ---------- Rückwand: Fenster, Uhr, Zeichnungen, Wimpelkette ---------- */
  const dh=gruppe(hinten,0,0,0), Z=HINTEN;
  fenster(dh,aussicht,-15.3,Z,0); fenster(dh,aussicht,15.7,Z,0);
  uhr(k,dh,6.0,4.15,Z+.1);
  leine(dh,bilder,6.1,2.15,Z,0,3,0); leine(dh,bilder,-.45,2.15,Z,0,2,3);
  let vor=null;
  for(let i=0;i<60;i++){ const x=-17.4+i*.59; if(Math.abs(x-AX+.5)<3.2){ vor=null; continue; }
    const y=5.72-Math.abs(Math.sin(i*.55))*.16, w=kegel(dh,.18,.34,[ROT,BLAU,GELB,GRUEN][i%4],x,y,Z+.2); w.rotation.x=Math.PI; w.scale.z=.04;
    if(vor) strich(dh,vor,[x,y+.17,Z+.2],.016,HOLZ3); vor=[x,y+.17,Z+.2]; }

  /* ---------- Seitenwände ---------- */
  const dl=gruppe(links,0,0,0), LX=-B/2, LD=Math.PI/2, dr=gruppe(rechts,0,0,0), RX=B/2, RD=-Math.PI/2;
  [-8.8,.2,9.0].forEach(z=>fenster(dl,aussicht,LX,z,LD));
  leine(dl,bilder,LX,3.55,-4.3,LD,4,1); leine(dl,bilder,LX,2.45,4.6,LD,4,4); leine(dl,bilder,LX,3.6,4.6,LD,3,2);
  [-8.0,1.0,9.4].forEach(z=>fenster(dr,aussicht,RX,z,RD));
  leine(dr,bilder,RX,3.55,-3.5,RD,4,3); leine(dr,bilder,RX,3.55,5.2,RD,4,0); leine(dr,bilder,RX,2.4,-3.5,RD,3,5);
  [dh,dl,dr].forEach(g=>{ PO.sparsam(g); ohneSchatten(g); });

  /* ---------- Hängelampen (nur an den Seiten) ---------- */
  const lp=gruppe(sc,0,0,0);
  [[-15.2,-9.4,ORANGE],[15.4,-8.8,ORANGE],[-15.4,-.6,GRUEN],[15.4,.4,GRUEN],[-15.0,8.4,ORANGE],[15.0,9.0,ORANGE]].forEach(([x,z,f])=>PO.lampe(lp,x,5.4,z,f,.9));
  verschmelze(lp); ohneSchatten(lp);

  /* ---------- Möbel und Deko am Boden ---------- */
  const v=gruppe(sc,0,0,0);
  /* hinten */
  PO.topfblume(v,-17.0,0,-12.4,ROT,1.8); k.kreis(-17.0,-12.4,.45);
  schrank(k,v,-15.2,-12.5,0,0x5a8a6a);
  schrank(k,v,15.8,-12.5,0,0x5a7ab0);
  PO.leitkegel(v,6.1,-12.5,1); PO.leitkegel(v,6.8,-12.4,.75); k.kasten(6.4,-12.45,1.4,.7);
  PO.topfblume(v,-.7,0,-12.6,GELB,1.5); k.kreis(-.7,-12.6,.4);
  /* Schulbänke an den Seiten und vorn */
  bank(k,v,-16.6,.2,Math.PI/2,ROT);
  bank(k,v,-16.6,8.2,Math.PI/2,BLAU);
  bank(k,v,16.6,.9,-Math.PI/2,GRUEN);
  bank(k,v,16.6,9.0,-Math.PI/2,ROT);
  bank(k,v,-12.2,9.8,0,GRUEN);
  bank(k,v,-1.4,10.7,0,ORANGE);
  bank(k,v,8.0,10.4,0,BLAU);
  /* Ranzen */
  [[-14.5,10.6,ROT,.4],[-3.5,11.8,BLAU,-.3],[10.1,11.5,LILA,.5],[-15.6,-1.9,GRUEN,1.4],[15.5,3.0,ROSA,-1.2]].forEach(([x,z,f,d])=>{ ranzen(v,x,z,f,d); k.kreis(x,z,.38); });
  /* Übungsrad und Kegel */
  const rad=PO.fahrrad(v,15.9,-9.6,-1.25,{ gr:.9, farbe:ROT, korb:true }); rad.userData.lebendig=false; k.kasten(15.9,-9.6,1.1,2.1);
  [[-13.4,-1.2],[-12.7,-.6],[-12.0,-1.3]].forEach(([x,z],i)=>{ PO.leitkegel(v,x,z,.8-i*.06); k.kreis(x,z,.28); });
  /* Pflanzen in den Ecken */
  [[-17.0,12.4,GELB],[17.0,12.4,ROT],[-6.8,12.2,ROSA],[13.0,12.2,ORANGE],[-17.0,-2.9,ROT],[17.0,-1.9,GELB]].forEach(([x,z,f])=>{ PO.topfblume(v,x,0,z,f,1.7); k.kreis(x,z,.45); });
  PO.sparsam(v);
  const gross=[HOLZ,HELLHOLZ,CREME,0x5a8a6a,0x5a7ab0].map(c=>mat(c));
  v.children.forEach(m=>{ if(m.isMesh && gross.indexOf(m.material)<0) m.castShadow=false; });

  /* ---------- Straßenteppich ---------- */
  const tp=PO.tafel(sc,teppichBild(),8.4,6.3,2.4,.014,5.4); tp.rotation.x=-Math.PI/2;

  /* ---------- Licht: zwei warme Raumlichter (mit der Hoflampe drei Punktlichter) ---------- */
  [[-10,4.6,1.5],[9,4.6,2.0]].forEach(([x,y,z])=>{ const l=new THREE.PointLight(0xffd090,.28,17,1.5); l.position.set(x,y,z); sc.add(l); });

  /* ---------- Leben: Polizistin als Lehrerin, Kinder ---------- */
  const leute=gruppe(sc,0,0,0);
  PO.polizist(k,leute,-13.1,-9.7,.5,{ haar:0x7a4018, winkt:true, phase:1 }); k.kreis(-13.1,-9.7,.55);
  /* zwei schauen der Modellkreuzung zu */
  kind(k,leute,-2.3,-4.9,1.45,ROT,0x3a2414); k.kreis(-2.3,-4.9,.4);
  kind(k,leute,4.9,-5.2,-1.35,GRUEN,0xe0b050); k.kreis(4.9,-5.2,.4);
  /* zwei spielen auf dem Teppich */
  const a=kind(k,leute,.4,6.3,1.2,LILA,0x2a1a0e,{ haut:0xb87848 }); k.kreis(.4,6.3,.45);
  const b=kind(k,leute,4.7,6.6,-1.5,ORANGE,0xc87830,{ winkt:true }); k.kreis(4.7,6.6,.45);
  /* eine malt am Maltisch mit */
  kind(k,leute,-9.0,6.7,1.35,0x30a8a8,0x7a4018); k.kreis(-9.0,6.7,.4);
  leute.children.forEach(f=>{ const rumpf=f.children[0]; if(rumpf) rumpf.children.slice(1).forEach(ohneSchatten); });

  return { tuer, start:[6.4,-.4] };
}

/* Verstecke für die Edelsteine */
const verstecke=[[-15.4,-9.0],[-10.6,-8.0],[-2.6,-10.4],[3.8,-9.6],[14.0,-10.6],[13.2,-1.4],[-12.4,-5.4],[-6.8,-3.6],[-13.8,-3.0],[-9.4,.8],
  [-4.4,1.2],[.8,1.0],[9.6,2.0],[13.8,2.6],[-14.0,6.2],[-2.4,6.2],[8.4,6.4],[-8.8,10.4],[3.6,10.4],[14.6,11.0]];

/* ---------- Modellkreuzung ---------- */
function modellauto(par,farbe){
  const g=lebt(par,0,1.27,0), r=gruppe(g,0,0,0);
  box(r,.56,.16,.3,farbe,0,.05,0); box(r,.3,.15,.27,farbe,-.04,.19,0); box(r,.22,.09,.285,0xbfe4fa,-.04,.2,0); box(r,.03,.09,.24,0xbfe4fa,.115,.19,0);
  [-.18,.18].forEach(a=>[-.15,.15].forEach(c=>flach(walze(r,.08,.07,SCHWARZ,a,-.03,c)))); [-.09,.09].forEach(c=>ball(r,.035,0xfff2a0,.285,.07,c));
  verschmelze(r); ohneSchatten(r); return g;
}
function kreuzungTisch(g,k){
  const W=5.0, D=3.8;
  box(g,W+.3,.16,D+.3,HOLZ,0,1.0,0); [-1,1].forEach(a=>[-1,1].forEach(c=>box(g,.24,.94,.24,HOLZ2,a*2.3,.47,c*1.7))); box(g,W-.4,.1,D-.4,HOLZ2,0,.34,0);
  [-1,1].forEach(v=>{ box(g,W+.3,.16,.1,HOLZ3,0,1.13,v*(D/2+.1)); box(g,.1,.16,D+.3,HOLZ3,v*(W/2+.1),1.13,0); });
  box(g,W,.06,D,GRAS,0,1.09,0);
  /* Gehwege, Straßen, Linien und Zebrastreifen */
  box(g,W,.025,1.3,0xd8d4c8,0,1.128,0); box(g,1.3,.027,D,0xd8d4c8,0,1.129,0); box(g,W,.04,.92,ASPHALT,0,1.14,0); box(g,.92,.042,D,ASPHALT,0,1.141,0);
  [-2.15,-1.7,-1.25,1.25,1.7,2.15].forEach(a=>box(g,.24,.01,.035,WEISS,a,1.167,0)); [-1.55,-1.15,1.15,1.55].forEach(c=>box(g,.035,.01,.22,WEISS,0,1.168,c));
  [-1,1].forEach(v=>{ for(let i=0;i<5;i++){ box(g,.24,.012,.1,WEISS,v*.66,1.17,-.36+i*.18); box(g,.1,.012,.24,WEISS,-.36+i*.18,1.17,v*.66); } });
  /* Häuser und Bäume */
  [[-1.75,-1.28,0xe86050],[1.75,-1.28,0xf0c040],[-1.75,1.28,0x6a9ad8]].forEach(([x,z,f])=>{ box(g,.62,.46,.5,f,x,1.35,z); const d=kegel(g,.48,.34,0xa8442c,x,1.75,z); d.rotation.y=Math.PI/4; box(g,.14,.24,.02,HOLZ3,x,1.24,z+.26); [-.18,.18].forEach(a=>box(g,.13,.13,.02,0xfff2b0,x+a,1.42,z+.26)); });
  [[1.35,1.2],[1.95,1.45],[2.05,.95],[-2.2,-.85],[-1.0,-1.55],[1.0,-1.6],[-2.2,.85]].forEach(([x,z])=>{ walze(g,.04,.24,PO.RINDE,x,1.23,z); ball(g,.17,LAUB,x,1.46,z); });
  /* Ampeln: zwei für die Querstraße, zwei für die Längsstraße */
  const A=[[-.62,.62,-Math.PI/2,0],[.62,-.62,Math.PI/2,0],[-.62,-.62,Math.PI,1],[.62,.62,0,1]].map(([x,z,d,achse])=>{ const a=PO.ampel(g,x,1.12,z,{ gr:.34, h:1.1 }); a.g.rotation.y=d; ohneSchatten(a.g); return { a, achse }; });
  /* Autos: [Richtung x, Richtung z, Spur, Startwert, Farbe] */
  const autos=[[1,0,.23,-2.0,ROT],[-1,0,-.23,-1.2,BLAU],[0,1,-.23,-1.65,GELB],[0,-1,.23,-1.1,LILA]].map(([rx,rz,spur,s,f])=>{ const m=modellauto(g,f); m.rotation.y=Math.atan2(-rz,rx); return { m, rx, rz, spur, s }; });
  let zeit=0, vorher=null;
  const farbe=(achse,u)=>{ const v=(u+(achse?6:0))%12; return v<3.2?2:(v<4.0?1:0); };
  const setze=()=>autos.forEach(c=>{ const halb=c.rx?W/2:D/2, gr=Math.max(.01,Math.min(1,(halb-.15-Math.abs(c.s))/.3)); c.m.position.set(c.rx?c.rx*c.s:c.spur,1.27,c.rz?c.rz*c.s:c.spur); c.m.scale.setScalar(gr); });
  setze();
  k.anim.push((t,dt)=>{ const d=Math.min(.05,dt||0); zeit+=d;
    A.forEach(e=>{ const n=farbe(e.achse,zeit); if(n!==e.n){ e.n=n; e.a.setze(n); } });
    autos.forEach(c=>{ const achse=c.rx?0:1, halt=-.98, halb=(c.rx?W/2:D/2)-.15; let s=c.s+d*.75;
      if(c.s<=halt && s>halt && farbe(achse,zeit)!==2) s=halt; if(s>halb) s=-halb; c.s=s; }); setze(); });
}

/* Gegenstände: Reihenfolge = ort 1 bis 10. steh = Platz der Figur davor, treffer = Tippfläche [Breite, Höhe, Tiefe] */
const gegenstaende=[
  { x:-9.5, z:HINTEN, wand:'hinten', steh:[-9.5,-11.2], kasten:[5.4,.8], treffer:[5.4,3.5,.8], trefferY:1.35, baue(g){ /* 1 Wandtafel */
      PO.tafel(g,tafelBild(),4.8,2.8,0,3.15,.14);
      [-2.5,2.5].forEach(a=>box(g,.2,3.18,.16,HOLZ2,a,3.15,.14)); [1.65,4.65].forEach(y=>box(g,5.2,.2,.16,HOLZ2,0,y,.14));
      box(g,4.8,.1,.42,HOLZ,0,1.5,.3); [[-1.5,WEISS],[-1.1,GELB],[-.7,ROSA],[-.3,HELLBLAU]].forEach(([a,f])=>quer(walze(g,.045,.3,f,a,1.6,.34))); box(g,.55,.16,.24,0xc89a60,1.4,1.63,.33); box(g,.55,.07,.24,DUNKEL,1.4,1.53,.33); ohneSchatten(g); } },
  { x:-3.4, z:HINTEN, wand:'hinten', steh:[-3.4,-11.2], kasten:[3.6,.8], treffer:[3.6,3.1,.8], trefferY:1.65, baue(g){ /* 2 Schilder-Plakat */
      PO.tafel(g,schilderBild(),3.3,2.48,0,3.2,.14);
      [-1.72,1.72].forEach(a=>box(g,.14,2.76,.14,ORANGE,a,3.2,.13)); [1.89,4.51].forEach(y=>box(g,3.58,.14,.14,ORANGE,0,y,.13));
      [-1.72,1.72].forEach(a=>[1.89,4.51].forEach(y=>ball(g,.11,BLAU,a,y,.22))); ohneSchatten(g); } },
  { x:-15.2, z:-6.0, dreh:.7, steh:[-13.0,-4.1], kasten:[3.0,2.8], treffer:[3.2,3.0,2.2], baue(g,k){ /* 3 Helmregal */
      [-1.55,1.55].forEach(a=>[-.42,.42].forEach(c=>box(g,.14,2.75,.14,HOLZ2,a,1.38,c))); box(g,3.2,2.55,.07,CREME,0,1.4,-.45);
      [.22,1.15,2.1].forEach(y=>box(g,3.2,.1,1.0,HELLHOLZ,0,y,0)); box(g,3.4,.14,1.1,HOLZ,0,2.78,0);
      const helm=(x,y,z,f,d)=>{ const h=gruppe(g,x,y,z); h.rotation.y=d; h.scale.setScalar(.85); halb(h,f,0,.1,0,.46,.5,.54); flach(ring(h,.46,.05,DUNKEL,0,.1,0)).scale.y=1.17;
        [-.2,0,.2].forEach(a=>{ const s=ring(h,.49-Math.abs(a)*.3,.028,WEISS,a,.12,0,Math.PI); s.rotation.y=Math.PI/2; s.scale.x=1.08; });
        [-1,1].forEach(v=>strich(h,[v*.38,.1,.1],[v*.12,-.02,.36],.025,DUNKEL)); box(h,.16,.07,.09,DUNKEL,0,-.02,.38); };
      helm(-.78,1.24,.06,ROT,.25); helm(.78,1.24,.06,BLAU,-.2); helm(-.78,2.19,.06,GELB,-.15); helm(.78,2.19,.06,GRUEN,.3); helm(-.78,.3,.06,ORANGE,.1); helm(.78,.3,.06,LILA,-.3);
      verschmelze(g); k.verdecker(g,-15.2,-6.0,1.5); } },
  { x:1.3, z:-4.4, steh:[.7,-1.5], kasten:[5.4,4.2], treffer:[5.4,2.2,4.2], baue(g,k){ /* 4 Modellkreuzung */
      kreuzungTisch(g,k); } },
  { x:-6.3, z:-8.6, steh:[-6.3,-6.4], kasten:[3.4,1.6], treffer:[3.4,2.9,1.6], baue(g,k){ /* 5 Pult mit Globus */
      box(g,3.2,.16,1.4,HOLZ,0,1.3,0); [-1.1,1.1].forEach(a=>{ box(g,.86,1.2,1.2,0xc89a60,a,.62,0); [.38,.74,1.08].forEach(y=>{ box(g,.7,.28,.04,HELLHOLZ,a,y,.62); box(g,.24,.05,.05,METALL2,a,y,.66); }); }); box(g,1.4,.8,.06,HOLZ2,0,.82,-.45);
      /* Globus */
      walze(g,.34,.1,HOLZ3,.75,1.43,0); walze(g,.07,.3,GOLD,.75,1.6,0);
      const b=ring(g,.66,.04,GOLD,.75,2.24,0,Math.PI*1.1); b.rotation.z=Math.PI*.95;
      const kugel=new THREE.Mesh(new THREE.SphereGeometry(.56,22,16),new THREE.MeshLambertMaterial({map:globusBild()})); kugel.position.set(.75,2.24,0); kugel.rotation.z=.3; kugel.castShadow=true; g.add(kugel); ball(g,.07,GOLD,.55,2.9,0);
      /* Apfel, Hefte, Stiftebecher */
      box(g,.8,.07,.58,BLAU,-.9,1.42,.1); box(g,.74,.07,.54,ROT,-.86,1.49,.1).rotation.y=.18; box(g,.62,.02,.42,WEISS,-.86,1.535,.1).rotation.y=.18;
      ball(g,.18,ROT,-.15,1.55,.32); walze(g,.02,.12,HOLZ3,-.15,1.74,.32); ball(g,.07,LAUB2,-.07,1.75,.32,1.3,.3,.8);
      rohr(g,.17,.15,.34,GRUEN,-1.1,1.55,-.35,12); [-.08,0,.08].forEach((a,i)=>strich(g,[-1.1+a*.4,1.6,-.35],[-1.1+a*2,2.0,-.35+(i-1)*.08],.025,[GELB,ROT,HELLBLAU][i])); 
      /* durchsichtig, wenn die Figur dahinter steht */
      verschmelze(g); k.verdecker(g,-6.3,-8.6,1.5); } },
  { x:2.4, z:HINTEN, wand:'hinten', steh:[2.4,-11.2], kasten:[3.4,.8], treffer:[3.4,3.0,.8], trefferY:1.75, baue(g){ /* 6 Plakat Weg und Zeit */
      PO.tafel(g,zeitBild(),3.1,2.32,0,3.3,.14);
      [-1.62,1.62].forEach(a=>box(g,.14,2.6,.14,BLAU,a,3.3,.13)); [2.07,4.53].forEach(y=>box(g,3.38,.14,.14,BLAU,0,y,.13));
      [-1.62,1.62].forEach(a=>[2.07,4.53].forEach(y=>ball(g,.1,GOLD,a,y,.22))); ohneSchatten(g); } },
  { x:14.4, z:-5.0, dreh:-.35, steh:[12.4,-3.8], kasten:[2.8,1.6], treffer:[2.8,3.6,1.6], baue(g,k){ /* 7 Warnwesten-Ständer */
      box(g,2.2,.12,.18,METALL2,0,.08,0); [-1.0,1.0].forEach(a=>box(g,.18,.12,1.1,METALL2,a,.08,0)); walze(g,.08,3.2,METALL,0,1.65,0); quer(walze(g,.07,2.8,METALL,0,3.1,0)); ball(g,.14,GOLD,0,3.38,0);
      [[-.72,NEON],[.72,ORANGE]].forEach(([x,f])=>{ strich(g,[x,3.1,0],[x,2.9,.08],.025,METALL2); strich(g,[x-.52,2.62,.08],[x,2.9,.08],.035,HOLZ); strich(g,[x+.52,2.62,.08],[x,2.9,.08],.035,HOLZ);
        /* Weste mit V-Ausschnitt: zwei Vorderteile, unten verbunden */
        [-1,1].forEach(v=>{ box(g,.46,1.15,.14,f,x+v*.34,1.85,.08); const s=box(g,.24,.52,.14,f,x+v*.38,2.52,.08); s.rotation.z=v*.18; });
        box(g,.3,.75,.13,f,x,1.65,.08); [1.45,1.85].forEach(y=>box(g,1.18,.13,.19,0xe8eef2,x,y,.08)); box(g,.03,.75,.16,DUNKEL,x,1.65,.09); });
      verschmelze(g); k.verdecker(g,14.4,-5.0,1.2); } },
  { x:12.9, z:5.6, dreh:-.25, steh:[11.0,4.3], kasten:[2.5,1.7], treffer:[2.5,1.9,1.7], baue(g){ /* 8 Bücherkiste */
      box(g,2.2,.14,1.35,HOLZ2,0,.14,0); [-1,1].forEach(v=>{ [.34,.66].forEach(y=>box(g,2.3,.26,.1,HOLZ,0,y,v*.68)); [.34,.66].forEach(y=>box(g,.1,.26,1.36,HOLZ,v*1.12,y,0)); }); [-1.12,1.12].forEach(a=>[-.68,.68].forEach(c=>box(g,.17,.9,.17,HOLZ3,a,.45,c)));
      const F=[ROT,BLAU,GRUEN,GELB,LILA,ORANGE];
      [-.32,.3].forEach((z,r)=>{ for(let i=0;i<7;i++){ const x=-.9+i*.3, hh=.78+((i*3+r)%4)*.12, b=gruppe(g,x,.2,z); b.rotation.z=((i+r)%3-1)*.07; box(b,.22,hh,.5,F[(i+r*3)%6],0,hh/2,0); box(b,.15,.02,.44,WEISS,0,hh+.005,0); box(b,.23,.07,.51,GOLD,0,hh*.75,0); } });
      /* ein Buch liegt davor an der Kiste, vorn ein Schild mit Buchzeichen */
      box(g,.85,.4,.04,CREME,0,.5,.75); [-1,1].forEach(v=>{ box(g,.28,.22,.03,BLAU,v*.15,.5,.78).rotation.z=v*.12; }); } },
  { x:-12.9, z:3.4, dreh:.4, steh:[-11.7,5.7], kasten:[3.2,2.1], treffer:[3.2,3.7,2.0], baue(g,k){ /* 9 Lehrfilm-Bildschirm */
      /* Rollwagen */
      [-1.1,1.1].forEach(a=>[-.5,.5].forEach(c=>{ flach(walze(g,.17,.13,SCHWARZ,a,.17,c)); walze(g,.06,1.1,METALL2,a,.8,c); }));
      [.38,1.32].forEach(y=>box(g,2.5,.09,1.2,METALL,0,y,0)); box(g,1.0,.28,.7,DUNKEL,0,.58,0); [-.25,0,.25].forEach((a,i)=>ball(g,.045,[0x40d060,GELB,ROT][i],a,.6,.37));
      walze(g,.12,.5,DUNKEL,0,1.58,-.05); box(g,3.0,2.0,.22,DUNKEL,0,2.75,0); ball(g,.04,0x40e070,1.3,1.84,.13);
      const bildflaeche=new THREE.Mesh(new THREE.PlaneGeometry(2.76,1.74),new THREE.MeshBasicMaterial({map:filmBild()})); bildflaeche.position.set(0,2.77,.125); g.add(bildflaeche);
      /* bewegtes Bild: Sonne, Wolke, Auto und ein Kind am Zebrastreifen */
      const sonne=lebt(g,.95,3.35,.14); hell(flach(walze(sonne,.16,.01,basis(0xffd820),0,0,0))); for(let i=0;i<8;i++){ const a=i*Math.PI/4; const s=hell(box(sonne,.1,.03,.01,basis(0xffd820),Math.cos(a)*.25,Math.sin(a)*.25,0)); s.rotation.z=a; }
      const wolke=lebt(g,-.8,3.35,.15); [[-.16,0,.11],[0,.05,.15],[.17,0,.1]].forEach(([a,y,r])=>hell(ball(wolke,r,basis(0xffffff),a,y,0,1,1,.08)));
      const auto=lebt(g,0,2.2,.17); hell(box(auto,.56,.2,.02,basis(0xe03828),0,.06,0)); hell(box(auto,.32,.18,.02,basis(0xe03828),-.03,.23,0)); hell(box(auto,.2,.1,.025,basis(0xcdeeff),-.02,.24,0));
      const raeder=[-.17,.17].map(a=>{ const w=gruppe(auto,a,-.05,.03); hell(flach(walze(w,.09,.02,basis(0x1c1814),0,0,0))); hell(box(w,.11,.025,.025,basis(0xdddddd),0,0,.005)); return w; });
      const mann=lebt(g,.62,2.28,.2); hell(ball(mann,.075,basis(0xf0c098),0,.3,0,1,1,.1)); hell(box(mann,.13,.22,.01,basis(0x2a5ad0),0,.12,0)); const beine=[-1,1].map(v=>{ const b=gruppe(mann,v*.03,.02,0); hell(box(b,.045,.17,.01,basis(0x2a2a40),0,-.08,0)); return b; });
      k.anim.push(t=>{ const u=(t*.22)%1;
        /* erst fährt das Auto heran und hält, dann geht das Kind, dann fährt das Auto weiter */
        const ax=u<.3?-1.05+u/.3*1.15:(u<.7?.1:.1+(u-.7)/.3*.95); auto.position.x=ax; auto.scale.setScalar(Math.max(.01,Math.min(1,Math.min(u/.06,(1-u)/.06))));
        raeder.forEach(w=>w.rotation.z=-ax*11);
        const geht=u>.35&&u<.65, w=Math.max(0,Math.min(1,(u-.35)/.3)); mann.position.set(.68-w*.1,2.5-w*.45,.2); beine.forEach((b,i)=>b.rotation.z=geht?Math.sin(t*9)*(i?-.5:.5):0);
        sonne.rotation.z=t*.5; wolke.position.x=-.9+((t*.09)%1)*1.3; });
      verschmelze(g); k.verdecker(g,-12.9,3.4,1.4); } },
  { x:-6.4, z:6.3, steh:[-4.2,6.3], kasten:[3.5,2.8], treffer:[3.6,2.0,2.8], baue(g){ /* 10 Maltisch */
      box(g,3.2,.14,1.9,GELB,0,.95,0); box(g,3.0,.1,1.7,HOLZ,0,.85,0); [-1.4,1.4].forEach(a=>[-.75,.75].forEach(c=>walze(g,.09,.88,ROT,a,.44,c)));
      /* Bilder und Stifte */
      const B1=PO.tafel(g,zeichnung(0),.85,.7,-.75,1.03,.25); B1.rotation.set(-Math.PI/2,0,.18); const B2=PO.tafel(g,zeichnung(5),.85,.7,.35,1.032,-.3); B2.rotation.set(-Math.PI/2,0,-.22); const B3=PO.tafel(g,zeichnung(1),.75,.62,.8,1.034,.45); B3.rotation.set(-Math.PI/2,0,.1);
      const F=[ROT,ORANGE,GELB,GRUEN,BLAU,LILA,ROSA,HOLZ2];
      F.forEach((f,i)=>{ const x=-.45+i*.1; const s=gruppe(g,x,1.06,.7); s.rotation.y=(i%3-1)*.12; box(s,.06,.05,.42,f,0,0,0); const sp=kegel(s,.035,.1,HELLHOLZ,0,0,-.26); sp.rotation.x=-Math.PI/2; });
      [[-1.2,-.5,BLAU],[1.25,-.45,ORANGE]].forEach(([x,z,c])=>{ rohr(g,.22,.19,.4,c,x,1.22,z,12); for(let i=0;i<6;i++){ const a=i*1.05; strich(g,[x+Math.cos(a)*.08,1.3,z+Math.sin(a)*.08],[x+Math.cos(a)*.24,1.78+(i%2)*.1,z+Math.sin(a)*.24],.03,F[i]); } });
      /* Farbkasten und Pinselglas */
      box(g,.85,.08,.42,WEISS,-.5,1.06,-.55); [ROT,GELB,GRUEN,BLAU,LILA].forEach((f,i)=>walze(g,.065,.04,f,-.8+i*.15,1.11,-.55));
      walze(g,.14,.26,0x8ad0e8,.0,1.15,.0); strich(g,[0,1.2,0],[.18,1.62,.04],.022,HOLZ); ball(g,.05,ROT,.19,1.65,.04);
      stuhl(g,-.8,-1.0,0,BLAU); stuhl(g,.5,1.05,Math.PI,GRUEN); } }
];

return { titel:'Die Verkehrsschule', breite:B, tiefe:T, oben:['30,20,8','82,58,28','150,112,60'], baue, gegenstaende, verstecke };
})();

/* Raum 5: Der Polizeihof. Abends hinter der Wache. Gegenstände 1 bis 8 wie im 2D-Szenario, 9 und 10 sind neu.
   Ausgang: Die beiden blauen Flügel des Hoftors schwingen nach außen auf, dahinter liegt die Straße. */
RAEUME3D.polizei[4] = (function(){
const B=36, T=27;
const TX=-6, MZ=-10.5;                   /* Hoftor: Mitte, Linie der Mauer */
const FRONT=-10.2;                       /* Vorderwand der Wache */
const HOLZ=PO.HOLZ, HOLZ2=PO.HOLZ2, HH=PO.HELLHOLZ, ROT=PO.ROT, GRUEN=PO.GRUEN, DGRUEN=PO.DUNKELGRUEN, BLAU=PO.BLAU, HBLAU=PO.HELLBLAU, DBLAU=PO.DUNKELBLAU, GELB=PO.GELB, NEON=PO.NEON, ORANGE=PO.ORANGE, WEISS=PO.WEISS, CREME=PO.CREME, SCHWARZ=PO.SCHWARZ, GOLD=PO.GOLD, METALL=PO.METALL, METALL2=PO.METALL2, DUNKEL=PO.DUNKEL, LAUB=PO.LAUB, LAUB2=PO.LAUB2, LAUB3=PO.LAUB3;
const ohneSchatten=g=>g.traverse(m=>{ m.castShadow=false; });
const fern=g=>{ ohneSchatten(g); PO.sparsam(g); return g; };
const flach=(par,w,t,tex,x,y,z)=>{ const m=new THREE.Mesh(new THREE.PlaneGeometry(w,t),new THREE.MeshLambertMaterial({map:tex})); m.rotation.x=-Math.PI/2; m.position.set(x,y,z); m.receiveShadow=true; par.add(m); return m; };
const kachel=(tex,x,y)=>{ tex.wrapS=tex.wrapT=THREE.RepeatWrapping; tex.repeat.set(x,y); return tex; };
const licht=(sc,x,y,z,farbe,staerke,weit)=>{ const l=new THREE.PointLight(farbe,staerke,weit,1.5); l.position.set(x,y,z); sc.add(l); return l; };

/* ---------- Abendhimmel, Wolken, Boden ---------- */
function grund(k){
  const sc=PO.freiluft(k,{ himmelLicht:0xffe4d4, grund:0x706072, staerke:.8, sonne:0xffbc80, sonneStaerke:.52, boden:false });
  const himmel=bild(8,512,g=>{ const v=g.createLinearGradient(0,0,0,512); v.addColorStop(0,'#372a6e'); v.addColorStop(.24,'#654a94'); v.addColorStop(.37,'#b46896'); v.addColorStop(.45,'#f28462'); v.addColorStop(.51,'#ffbc68'); v.addColorStop(1,'#ffbc68'); g.fillStyle=v; g.fillRect(0,0,8,512); });
  sc.add(new THREE.Mesh(new THREE.SphereGeometry(88,24,18),basis(0xffffff,{map:himmel,side:THREE.BackSide})));
  /* untergehende Sonne und erste Sterne */
  ball(sc,3.4,basis(0xffd488),48,5,-62,1,1,.3).castShadow=false; schein(sc,'rgba(255,165,85,.8)',46,5,-59,23);
  const sterne=[]; for(let i=0;i<70;i++){ const a=i*2.399, h=.45+zufall()*.5, r=80*Math.sqrt(1-h*h); sterne.push([Math.cos(a)*r,80*h,Math.sin(a)*r,.13,.13,.13,0xfff6d8]); }
  PO.viele(sc,GEO.sph,sterne).material=basis(0xffffff);
  const wolke=leuchtBild('rgba(255,176,166,.9)');
  [[-42,17,-58,24],[-10,22,-66,20],[22,16,-62,26],[58,20,-28,20],[-62,19,-4,22],[60,15,24,24],[-28,21,58,22],[20,17,62,26]].forEach(([x,y,z,w],i)=>{
    const s=new THREE.Sprite(new THREE.SpriteMaterial({map:wolke,transparent:true,depthWrite:false,opacity:.75})); s.position.set(x,y,z); s.scale.set(w,w*.22,1); sc.add(s); k.anim.push(t=>{ s.position.x=x+Math.sin(t*.05+i*2)*5; }); });
  /* Wiese weit außen, Hof aus Asphalt, Gehwege und Straßen */
  flach(sc,260,260,kachel(PO.kornBild('#607e48',['rgba(160,190,100,.4)','rgba(40,70,30,.4)'],true),28,28),0,-.016,0);
  flach(sc,37.4,25,kachel(PO.kornBild('#8a828a',['rgba(224,210,206,.28)','rgba(40,30,40,.28)','rgba(170,150,140,.25)']),8,6),0,0,1.9);
  flach(sc,3.2,25,kachel(PO.pflasterBild([172,144,132],'#5c4a44'),.9,7),-17.2,.006,1.9);
  flach(sc,3.2,25,kachel(PO.pflasterBild([172,144,132],'#5c4a44'),.9,7),17.2,.006,1.9);
  /* hinter dem Tor: Gehweg, Straße, Gehweg */
  flach(sc,90,4.6,kachel(PO.pflasterBild([180,150,136],'#604c44'),24,1.2),0,.002,-12.7);
  flach(sc,90,5.2,kachel(PO.kornBild('#605a66',['rgba(200,190,200,.25)','rgba(20,15,30,.3)']),20,1.2),0,-.002,-17.6);
  flach(sc,90,2.8,kachel(PO.pflasterBild([166,142,134],'#58483e'),28,.9),0,.002,-21.6);
  flach(sc,90,4.6,kachel(PO.kornBild('#5c5660',['rgba(200,190,200,.25)','rgba(20,15,30,.3)']),20,1),0,-.004,18.6);
  const m=gruppe(sc,0,0,0);
  for(let i=-14;i<=14;i++){ box(m,1.5,.01,.16,0xece0c4,i*3,.006,18.6); box(m,1.5,.01,.16,0xece0c4,i*3,.006,-17.6); }
  /* Zufahrt am Tor und Parkplätze */
  [-1.9,1.9].forEach(v=>box(m,.14,.008,3.6,GELB,TX+v,.008,-8.3));
  [-.9,5,8.3,12.6].forEach(x=>box(m,.14,.008,3.6,0xdcd4c8,x,.008,-4.5));
  box(m,13.6,.008,.14,0xdcd4c8,5.85,.008,-6.35);
  [[7,3.2],[11.4,3.2]].forEach(([x,z])=>box(m,.14,.008,3.2,0xdcd4c8,x,.008,z+1.2));
  [[-1.6,-6.6],[-13.6,7.2],[6.4,10.4]].forEach(([x,z])=>{ walze(m,.42,.02,0x8a7e82,x,.008,z); [-.2,0,.2].forEach(v=>box(m,.56,.012,.06,0x6e646a,x,.022,z+v)); });
  ohneSchatten(m); verschmelze(m);
  /* großer gemalter Stern in der Hofmitte */
  const stern=bild(512,512,c=>{ const kreis=(r,f)=>{ c.fillStyle=f; c.beginPath(); c.arc(256,256,r,0,7); c.fill(); };
    kreis(250,'#e8e0d0'); kreis(228,'#2a5a9c'); kreis(170,'#e8e0d0'); kreis(156,'#34689c');
    c.fillStyle='#f0c452'; c.beginPath(); for(let i=0;i<16;i++){ const a=i*Math.PI/8, r=i%2?62:(i%4?112:150); c.lineTo(256+Math.sin(a)*r,256-Math.cos(a)*r); } c.fill(); kreis(40,'#e8e0d0'); kreis(24,'#2a5a9c'); });
  const sm=new THREE.Mesh(new THREE.CircleGeometry(2.7,40),new THREE.MeshLambertMaterial({map:stern})); sm.rotation.x=-Math.PI/2; sm.position.set(-.4,.012,1.4); sm.receiveShadow=true; sc.add(sm);
  const laub=[]; for(let i=0;i<110;i++){ const s=i%2?1:-1; laub.push([s*(12.5+zufall()*4.6),.018,-8+zufall()*20,.06+zufall()*.07,.008,.04+zufall()*.04,[0xd8782a,0xe8b030,0xa85a24][i%3],zufall()*3]); } PO.viele(sc,GEO.box,laub);
}

/* ---------- Wache mit blauem Band, Hofmauer ---------- */
function gebaeude(k){
  const w=k.wand('hinten'), warm=basis(0xffdc86), orange=basis(0xffc468);
  const X1=-1.2, X2=18.6, BR=X2-X1, MX=(X1+X2)/2;
  PO.mauer(w,PO.putzBild('#e6d4c0'),BR,5.4,2.6,MX,2.7,FRONT-1.35);
  const g=gruppe(w,0,0,0);
  box(g,BR+.4,.32,3,DBLAU,MX,5.55,FRONT-1.35); box(g,BR+.1,.4,.12,0x6a5e68,MX,.2,FRONT+.04);
  box(g,BR+.06,.5,.1,BLAU,MX,3.35,FRONT+.03); box(g,BR+.08,.07,.12,WEISS,MX,3.64,FRONT+.03); box(g,BR+.08,.09,.12,NEON,MX,3.04,FRONT+.03);
  const fenster=(x,y,b,h,glas)=>{ box(g,b+.2,h+.2,.1,WEISS,x,y,FRONT+.02); box(g,b,h,.06,glas,x,y,FRONT+.07); box(g,.07,h+.04,.05,WEISS,x,y,FRONT+.11); box(g,b+.04,.06,.05,WEISS,x,y+h*.15,FRONT+.11); box(g,b+.34,.12,.26,0xb8a8a0,x,y-h/2-.14,FRONT+.12); };
  [0,2.4,4.8,9.4,11.8,14.2,16.6].forEach((x,i)=>fenster(x,4.52,1.35,1.0,i%3===2?orange:warm));
  [.1,6.5,9.2,11.9,14.6,17].forEach((x,i)=>{ fenster(x,1.7,1.3,1.4,i%3===1?orange:warm); if(i%2) { box(g,.5,.42,.04,DBLAU,x-.28,1.22,FRONT+.13); ball(g,.15,DBLAU,x-.28,1.56,FRONT+.13,1,1,.2); } });
  /* rundes Schild mit Stern über dem Band, ohne Schrift */
  walze(g,.85,.14,WEISS,7.1,4.5,FRONT+.1).rotation.x=Math.PI/2; walze(g,.72,.16,BLAU,7.1,4.5,FRONT+.11).rotation.x=Math.PI/2;
  for(let i=0;i<5;i++){ const a=i*1.2566, s=kegel(g,.17,.46,GOLD,7.1-Math.sin(a)*.3,4.5+Math.cos(a)*.3,FRONT+.2); s.rotation.z=a; s.scale.z=.05; } ball(g,.22,GOLD,7.1,4.5,FRONT+.2,1,1,.25);
  /* Dachaufbauten und Antenne */
  [2,9.5,15].forEach(x=>{ box(g,1.8,.7,1.4,0x9c949c,x,6.05,FRONT-1.5); walze(g,.45,.12,DUNKEL,x,6.45,FRONT-1.5); });
  walze(g,.06,2.2,METALL2,12.4,6.7,FRONT-1.8); [6.9,7.35,7.75].forEach((y,i)=>box(g,.9-i*.22,.05,.05,METALL2,12.4,y,FRONT-1.8));
  verschmelze(g);
  /* Hofmauer aus Ziegeln links vom Tor und zwischen Tor und Wache */
  const ziegel=PO.ziegelBild([172,92,66],'#c8b09c');
  [[-19,-8.7],[-3.3,-1.2]].forEach(([a,b])=>{ PO.mauer(w,ziegel,b-a,2.5,.5,(a+b)/2,1.25,MZ); const d=gruppe(w,0,0,0); box(d,b-a,.18,.68,0xc0b0a4,(a+b)/2,2.58,MZ); verschmelze(d); });
  /* alles hinter der Mauer ist gesperrt */
  k.kasten(0,(-T/2+FRONT)/2,B,FRONT+T/2);
}

/* ---------- Ausgang: Hoftor mit Zahlenschloss ---------- */
function hoftor(k){
  const sc=k.scene, g=gruppe(sc,0,0,0);
  [-1,1].forEach(v=>{ const x=TX+v*2.45; box(g,.5,3.5,.72,0xc8b8ac,x,1.75,MZ); box(g,.66,.2,.88,DBLAU,x,3.58,MZ); ball(g,.26,0xc8b8ac,x,3.86,MZ); box(g,.54,.34,.76,BLAU,x,2.75,MZ); });
  verschmelze(g);
  const fluegel=[-1,1].map(v=>{
    const f=gruppe(sc,TX+v*2.1,0,MZ); f.userData.lebendig=true; const r=gruppe(f,0,0,0), m=-v*1.05;
    [.32,1.28,2.55].forEach(y=>box(r,2.1,.16,.12,BLAU,m,y,0)); box(r,2.0,.88,.07,BLAU,m,.8,0); box(r,2.02,.14,.09,WEISS,m,.98,0); box(r,2.02,.07,.095,NEON,m,.8,0);
    [.06,2.04].forEach(u=>box(r,.12,2.75,.13,DBLAU,-v*u,1.55,0));
    for(let i=1;i<7;i++){ const x=-v*(.06+i*.283), h=1.62+Math.sin(i/7*Math.PI*.5)*.5; walze(r,.045,h,BLAU,x,1.28+h/2,0); ball(r,.085,DBLAU,x,1.28+h,0); }
    verschmelze(r); return f;
  });
  const schloss=gruppe(sc,TX,1.65,MZ+.16); box(schloss,1.35,1.05,.06,DBLAU,0,.08,-.04); const zs=PO.zahlenschloss(schloss,0,-.03,.07); zs.scale.setScalar(1.25); verschmelze(schloss);
  let tuer=null;
  tuer=ausgang(k,{ steh:[TX,-8.4], durch:[TX,-12.5], treffer:{x:TX,y:1.6,z:MZ+.1,b:4.4,h:3.2,t:.8}, name:'Hoftor', einfach:'Hof-Tor', schildOben:[TX,4.1,MZ+.2], glanz:[TX,3.2,MZ+.4],
    blick:{ pitch:.42, zoom:.85 }, losNach:1.6, warte:.5,
    bewege:auf=>{ const a=Math.min(1,auf*1.12)*Math.PI/2; fluegel[0].rotation.y=a; fluegel[1].rotation.y=-a; schloss.visible=!(tuer && tuer.offen); } });
  return tuer;
}

/* ---------- Leben: Spürhund, Polizistinnen und Polizisten, Falter, Vögel ---------- */
function leben(k){
  const sc=k.scene;
  /* Uniformteile zusammenfassen, Arme und Kopf bleiben beweglich */
  const polizist=(par,x,z,dreh,o)=>{ const f=PO.polizist(k,par,x,z,dreh,o); [f.armL,f.armR,f.kopf].forEach(t=>{ t.userData.lebendig=true; }); verschmelze(f.rumpf); verschmelze(f.kopf); return f; };
  const h=PO.hund(sc,-6,-.6,0,{ k, laeuft:true });
  laeufer(k,h.g,[[-6,-.6],[4.6,-1.2],[5.4,2.0],[.6,4.6],[-1.5,7.0],[-4.6,5.6],[-6.8,2.2]],1.5,0,8);
  polizist(sc,-1.6,-8.0,.3,{ haar:0x3a2410, winkt:true, phase:1 }); k.kreis(-1.6,-8.0,.45);
  polizist(sc,-14.6,7.4,1.9,{ haar:0xd8a040, haut:0xd89868, weste:NEON, phase:3 }); k.kreis(-14.6,7.4,.45);
  polizist(sc,14.4,6.2,-1.3,{ haar:0x1c1410, haut:0xa8704a, phase:5 }); k.kreis(14.4,6.2,.45);
  /* eine Polizistin geht vor der Wache auf und ab */
  const geht=gruppe(sc,6,0,-7.7); geht.userData.lebendig=true; polizist(geht,0,0,Math.PI/2,{ haar:0xb8601c, phase:2 });
  laeufer(k,geht,[[6.2,-7.7],[15.4,-7.7]],1.0,0,7);
  [[-3.6,3.2,11.2,0xffe27a,0,1.2],[11.6,2.6,10.6,0xfff6dc,2.4,1.1],[-15,2.9,2.4,0xffb86a,4.3,.8]].forEach(f=>PO.falter(k,f[0],f[1],f[2],f[3],f[4],f[5]).scale.setScalar(.5));
  /* Vögel: sitzen auf Dach und Mauer, andere fliegen */
  [[1.2,5.72,.3],[5.6,5.72,-.5],[16,5.72,.2],[-12.4,2.67,-.2],[-16,2.67,.4]].forEach(([x,y,d],i)=>{ const v=PO.vogel(k.wand('hinten'),x,y,y>3?FRONT-.1:MZ,-Math.PI/2+d,i%2?0x6a6a7a:0x8a5a3a); verschmelze(v.g); k.anim.push(t=>{ v.g.rotation.y=-Math.PI/2+d+Math.sin(t*.7+i*2)*.6; }); });
  [[-9,6.4,-13,5,.4,0],[8,7.4,-5,7,.3,2],[-20,6.4,8,4,.45,4],[22,7,2,5,.35,1],[-3,5.4,-16,3.5,.5,3]].forEach(([x,y,z,r,s,p])=>{ const v=PO.vogel(sc,x,y,z,0,0x3a3448,0x6a5a68); v.g.scale.setScalar(1.3); v.fluegel.forEach(f=>{ f.userData.lebendig=true; }); verschmelze(v.g);
    k.anim.push(t=>{ const u=t*s+p; v.g.position.set(x+Math.cos(u)*r,y+Math.sin(u*2.3)*.3,z+Math.sin(u)*r); v.g.rotation.y=Math.atan2(-Math.cos(u),-Math.sin(u)); const a=Math.sin(t*9+p)*.8; v.fluegel[0].rotation.x=a; v.fluegel[1].rotation.x=-a; }); });
}

/* ---------- Ausstattung im Hof (feste Dinge mit Hindernis) ---------- */
function hofdeko(k){
  const sc=k.scene, g=gruppe(sc,0,0,0);
  /* Bäume in Baumscheiben */
  [[-15.8,-7.8,4.2],[-15.8,11.2,3.7],[15.8,11.4,3.8],[16,-3.6,3.9],[1.4,12.2,2.9]].forEach(([x,z,h],i)=>{ walze(g,.8,.1,0x6c4c38,x,.05,z); ring(g,.8,.08,0xb4a8a0,x,.09,z).rotation.x=Math.PI/2; const baum=PO.laubbaum(sc,x,z,h,i%2?0x6a8c36:0x8a8c32); k.verdecker(baum,x,z,1.1); [0,1,2,3,4].forEach(j=>ball(g,.14,LAUB3,x+Math.cos(j*1.3)*.55,.14,z+Math.sin(j*1.3)*.55,1,.7,1)); k.kreis(x,z,.8); });
  /* zwei Bänke an den Seiten */
  [[-16.7,2.6,Math.PI/2],[16.7,8.4,-Math.PI/2]].forEach(([x,z,d])=>{ const b=gruppe(g,x,0,z); b.rotation.y=d; [.52,.62,.72].forEach((v,i)=>box(b,2.2,.08,.2,i%2?HH:HOLZ,0,.55,-.25+i*.23)); [.95,1.2].forEach(y=>box(b,2.2,.18,.08,HOLZ,0,y,-.38)); [-.95,.95].forEach(px=>{ box(b,.12,.55,.62,DUNKEL,px,.27,-.03); box(b,.1,.8,.08,DUNKEL,px,.95,-.43); }); k.kasten(x,z,.95,2.3); });
  /* Pausentisch mit Sonnendach vorn */
  const t=gruppe(g,10.4,0,10.2); box(t,2.3,.12,1.1,HOLZ,0,1.0,0); [-1,1].forEach(v=>{ box(t,2.3,.1,.4,HOLZ2,0,.55,v*.9); [-.85,.85].forEach(x=>strich(t,[x,0,v*.9],[x,.98,v*.25],.07,PO.HOLZ3)); }); [-.85,.85].forEach(x=>box(t,.12,.1,1.9,PO.HOLZ3,x,.48,0));
  [-.6,.15,.75].forEach((x,i)=>{ walze(t,.11,.24,[ROT,WEISS,HBLAU][i],x,1.18,i*.18-.18); ring(t,.07,.02,[ROT,WEISS,HBLAU][i],x+.13,1.18,i*.18-.18); }); k.kasten(10.4,10.2,2.4,2.3);
  /* Fahrbahnschranken zum Üben, flach gestapelt an der Mauer */
  const s=gruppe(g,-17,0,-4.2); for(let i=0;i<3;i++){ box(s,.16,.2,2.4,i%2?WEISS:ROT,i*.05,.12+i*.22,0); [-.8,0,.8].forEach(z=>box(s,.17,.205,.3,i%2?ROT:WEISS,i*.05,.12+i*.22,z)); } k.kasten(-16.95,-4.2,.5,2.5);
  /* niedrige Hecke neben dem Tor */
  PO.busch(g,-1.9,-9.55,.42,LAUB3); PO.busch(g,-13.4,-9.5,.55,LAUB); PO.busch(g,-12.3,-9.55,.45,0x7a8c32);
  k.kreis(-1.9,-9.55,.55); k.kreis(-13.4,-9.5,.7); k.kreis(-12.3,-9.55,.55);
  PO.sparsam(g);
}

/* ---------- Zaun, Büsche, Gras, Straßenlampen ---------- */
function rand(k){
  const sc=k.scene, links=k.wand('links'), rechts=k.wand('rechts');
  const zaun=(par,x1,z1,x2,z2)=>{ const g=gruppe(par,0,0,0), l=Math.hypot(x2-x1,z2-z1), n=Math.round(l/.42);
    for(let i=0;i<=n;i++){ const x=x1+(x2-x1)*i/n, z=z1+(z2-z1)*i/n, pf=i%7===0; walze(g,pf?.09:.035,pf?1.5:1.15,pf?DBLAU:0x4a6288,x,pf?.75:.64,z); if(pf) ball(g,.13,METALL,x,1.54,z); }
    [.3,1.08].forEach(y=>strich(g,[x1,y,z1],[x2,y,z2],.045,DBLAU)); fern(g); };
  zaun(links,-18.9,-10.4,-18.9,14.5); zaun(rechts,18.9,-9.9,18.9,14.5); zaun(sc,-18.9,14.5,18.9,14.5);
  [[links,-1],[rechts,1]].forEach(([w,s])=>{ const g=gruppe(w,0,0,0);
    for(let i=0;i<10;i++) PO.busch(g,s*(19.6+(i%2)*.2),-8.4+i*2.45,.6+(i%3)*.1,i%3?LAUB:0x7a8c32);
    [[22.2,-7,4.6],[23,3,3.8],[21.8,11,4.2],[24,-12,5.4],[34,7,5.6],[23.5,19,5],[40,-4,6.4],[38,20,5.4]].forEach(([x,z,h],i)=>i%3?PO.laubbaum(g,s*x,z,h,i%2?0x7a8c32:0x55803a):PO.tanne(g,s*x,z,h));
    fern(g); });
  const sued=gruppe(sc,0,0,0);
  for(let i=0;i<22;i++){ const x=-17.8+i*1.7; if(i%5!==2) PO.busch(sued,x,15.4,.5+(i%3)*.09,i%4?LAUB:0x8a8c36); }
  [-26,-19,-7,3,13,23].forEach((x,i)=>PO.laubbaum(sued,x,22.8+(i%2),3+(i%3)*.5,i%2?0x8a8c32:0x55803a));
  fern(sued);
  /* Bäume am Gehweg jenseits der Straße */
  const nord=gruppe(sc,0,0,0);
  [-27,-18,-13.5,1,10,19,28].forEach((x,i)=>PO.laubbaum(nord,x,-22.2,2.8+(i%3)*.4,i%2?0x7a8c32:0x55803a));
  [-11,-1.5,5.5,14.5].forEach((x,i)=>PO.busch(nord,x,-22.4,.5+(i%2)*.1,LAUB));
  fern(nord);
  /* Grasbüschel am Hofrand */
  const G=[]; for(let i=0;i<520;i++){ const seite=i%3, x=seite===2?-18.6+zufall()*37.2:(seite?1:-1)*(17.9+zufall()*.8), z=seite===2?13.8+zufall()*.6:-9.2+zufall()*23; const h=.14+zufall()*.22; G.push([x,h/2,z,.035,h,.035,[0x7a903e,0x969a46,0x587232][i%3],0,(zufall()-.5)*.7,(zufall()-.5)*.7]); }
  PO.viele(sc,GEO.cone,G);
  /* schlichte moderne Straßenlampen draußen (ohne echtes Licht) */
  const lat=gruppe(sc,0,0,0), glas=basis(0xffeab0);
  [[-23,-14.6,1],[-11.4,-20.4,1],[2.6,-20.4,1],[15,-20.4,1],[-14,20.8,-1],[12,20.8,-1]].forEach(([x,z,v])=>{ walze(lat,.08,3.6,METALL2,x,1.8,z); strich(lat,[x,3.55,z],[x,3.75,z+v*.7],.05,METALL2); box(lat,.34,.12,.6,METALL2,x,3.76,z+v*.9); box(lat,.28,.05,.5,glas,x,3.68,z+v*.9); schein(sc,'rgba(255,214,130,.5)',x,3.6,z+v*.95,1.8); });
  ohneSchatten(lat); verschmelze(lat);
}

/* ---------- Häuser mit leuchtenden Fenstern ringsum, ferne Baumkronen ---------- */
function stadt(k){
  const sc=k.scene, hell=basis(0xffd878), orange=basis(0xffb050);
  const reihe=(par,liste)=>{ const g=gruppe(par,0,0,0);
    liste.forEach(([x,z,b,h,f,d,dreh],i)=>{ PO.haus(g,x,z,b,h,f,d,dreh,false);
      const l=gruppe(g,x,0,z); l.rotation.y=dreh; const n=Math.max(1,Math.round(b/1.8)), e=Math.max(1,Math.floor((h-1.6)/1.4));
      for(let a=0;a<n;a++) for(let c=0;c<e;c++) if((a*3+c*2+i)%4){ const px=-b/2+(a+.5)*b/n, py=2.1+c*1.4; box(l,.6,.75,.04,(a+i)%3?hell:orange,px,py,1.57); box(l,.05,.75,.02,WEISS,px,py,1.6); }
      box(l,.5,1.2,.5,0x8a4a3a,b*.25,h+b*.28,0); });
    ohneSchatten(g); verschmelze(g); };
  const F=[0xe0a878,0xc8b8a8,0xd88870,0xa8a8c0,0xe8c890,0xb89098], D=[0x9a4030,0x5a4a6a,0x7a3a30];
  [[k.wand('links'),-1],[k.wand('rechts'),1]].forEach(([w,s])=>reihe(w,[[-9,5.6,5.4],[-.8,6.4,4.4],[7.4,5,6.2],[16.2,6,4.6],[25,5.4,5]].map(([z,b,h],i)=>[s*(26.5+(i%2)*3),z,b,h,F[(i+(s>0?2:0))%6],D[i%3],-s*Math.PI/2])));
  reihe(sc,[-28,-20.5,-13,-5,3,10.5,19,27].map((x,i)=>[x,28+(i%3)*1.6,5.2+(i%2),4.4+(i%3)*.8,F[(i+1)%6],D[(i+1)%3],Math.PI]));
  reihe(sc,[-31,-23.5,-15.5,-8,-.5,7.5,15.5,23.5,31].map((x,i)=>[x,-25.6-(i%2)*1.8,5.6+(i%2)*.6,3.4+(i%3)*.8,F[(i+3)%6],D[i%3],0]));
  /* Baumkronen als ferner Gürtel */
  const K=[]; for(let i=0;i<150;i++){ const a=i/150*6.283, r=43+(i%4)*3.5+zufall()*2, h=1.6+zufall()*1.8; K.push([Math.cos(a)*r,h*.7,Math.sin(a)*r,h*1.2,h,h*1.2,[0x4a5c3a,0x5a6436,0x3e5242,0x66623a][i%4]]); }
  PO.viele(sc,GEO.sph,K);
}

/* ---------- Gegenstände ---------- */
/* 1 Dienstplan: Wandtafel mit Wochenraster, bunten Schichtfeldern, Sonne und Mond (ohne Ziffern) */
function dienstplan(g){
  box(g,3.0,2.15,.1,BLAU,0,0,-.02);
  const t=bild(512,360,c=>{ const kreis=(x,y,r,f)=>{ c.fillStyle=f; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); };
    c.fillStyle='#f6f6f0'; c.fillRect(0,0,512,360); c.fillStyle='#1a5ab0'; c.fillRect(0,0,512,66);
    /* Uhr und Mütze in der Kopfzeile */
    kreis(52,33,24,'#fff'); c.strokeStyle='#16325e'; c.lineWidth=5; c.beginPath(); c.moveTo(52,16); c.lineTo(52,33); c.lineTo(64,40); c.stroke();
    c.fillStyle='#fff'; c.fillRect(100,20,170,10); c.fillRect(100,40,110,10); kreis(450,36,22,'#16325e'); c.fillStyle='#16325e'; c.fillRect(424,38,64,12); kreis(450,28,6,'#f2c14e');
    /* Zeilen: Gesichter links, Felder rechts */
    c.strokeStyle='#b8c4d4'; c.lineWidth=3; for(let i=0;i<=5;i++){ c.beginPath(); c.moveTo(14,112+i*48); c.lineTo(498,112+i*48); c.stroke(); } for(let i=0;i<=6;i++){ c.beginPath(); c.moveTo(96+i*67,72); c.lineTo(96+i*67,352); c.stroke(); }
    for(let i=0;i<6;i++){ const x=130+i*67; if(i%2){ kreis(x,92,14,'#3a4a8a'); kreis(x+7,87,12,'#f6f6f0'); } else { kreis(x,92,11,'#f2b01e'); for(let j=0;j<8;j++){ const a=j*.785; kreis(x+Math.cos(a)*18,92+Math.sin(a)*18,2.5,'#f2b01e'); } } }
    for(let r=0;r<5;r++){ kreis(55,136+r*48,17,['#f0c098','#d89868','#a8704a','#f0c098','#d89868'][r]); c.fillStyle='#16325e'; c.fillRect(35,116+r*48,40,10);
      for(let s=0;s<6;s++) if((r*2+s*3)%5<3){ c.fillStyle=['#6aa8e0','#f2c14e','#6ac05a','#f08a6a'][(r+s)%4]; c.fillRect(104+s*67,121+r*48,52,30); } } });
  PO.tafel(g,t,2.74,1.92,0,0,.05);
  [-1,1].forEach(a=>[-1,1].forEach(b=>ball(g,.06,METALL,a*1.4,b*.98,.05,1,1,.6)));
  box(g,1.0,.1,.28,DUNKEL,0,1.3,.2); box(g,.86,.05,.16,basis(0xfff0b8),0,1.23,.22); box(g,.08,.24,.08,DUNKEL,0,1.17,.01);
}
/* 2 Hofleuchte: verzierter Mast mit großer sechseckiger Laterne */
const LX=-11, LZ=-6.2;
function hofleuchte(g,k){
  const E=0x2e3040;
  rohr(g,.34,.46,.32,0xb8aca4,0,.16,0,10); rohr(g,.22,.3,.4,E,0,.52,0,10); walze(g,.1,2.4,E,0,1.9,0); [.78,1.9,3.0].forEach(y=>ring(g,.15,.05,GOLD,0,y,0).rotation.x=Math.PI/2);
  strich(g,[-.6,2.82,0],[.6,2.82,0],.035,E); [-1,1].forEach(v=>{ ball(g,.09,GOLD,v*.62,2.82,0); ring(g,.2,.025,E,v*.24,3.0,0); });
  rohr(g,.5,.32,.72,basis(0xfff3a8),0,3.5,0,6);
  for(let i=0;i<6;i++){ const a=i*1.0472; strich(g,[Math.sin(a)*.33,3.13,Math.cos(a)*.33],[Math.sin(a)*.51,3.87,Math.cos(a)*.51],.03,E); }
  walze(g,.37,.1,E,0,3.1,0); kegel(g,.74,.44,E,0,4.1,0); walze(g,.55,.06,GOLD,0,3.89,0); ball(g,.12,GOLD,0,4.4,0);
  schein(g,'rgba(255,226,130,.9)',0,3.5,.3,3.2);
  verschmelze(g); k.verdecker(g,LX,LZ,.8);
}
/* 3 Streifenwagen */
function streifenwagen(g){ PO.streifenwagen(g,0,0,0); }
/* 4 Räder der Fahrradstaffel: zwei Dienstfahrräder mit großen Taschen im Radständer */
function staffel(g){
  [[-.35,-.55,BLAU],[.35,.55,0x2a78d0]].forEach(([x,z,f])=>{ const r=PO.fahrrad(g,x,z,0,{ gr:1.25, farbe:f, tasche:WEISS });
    [-1,1].forEach(v=>{ box(r,.44,.09,.02,BLAU,-.72,.82,v*.26); box(r,.44,.04,.022,NEON,-.72,.71,v*.26); }); box(r,.16,.12,.14,0x3a8ae0,-.9,1.1,0); });
  /* Radständer: Bügel um jedes Vorderrad, unten mit Schiene verbunden */
  [[.5,-.55],[1.2,.55]].forEach(([x,z])=>{ [-1,1].forEach(v=>strich(g,[x,0,z+v*.22],[x,.58,z+v*.22],.035,METALL2)); strich(g,[x,.58,z-.22],[x,.58,z+.22],.035,METALL2); strich(g,[x,.04,z-.22],[x,.04,z+.22],.03,METALL2); });
  strich(g,[.5,.04,-.33],[1.2,.04,.33],.03,METALL2);
}
/* 5 Fahnenmasten: drei Masten mit wehenden Fantasie-Fahnen */
const FX=-13.4, FZ=-1.6;
function fahnen(g,k){
  box(g,4.0,.28,.9,0xb4a8a4,0,.14,0); box(g,3.8,.1,.7,0x8c848a,0,.33,0);
  const teile=[];
  [[-1.55,3.7,[BLAU,BLAU,GELB,BLAU,BLAU]],[-.1,4.3,[WEISS,GRUEN,WEISS,GRUEN,WEISS]],[1.35,3.5,[ORANGE,ORANGE,WEISS,0x7a4ab0,0x7a4ab0]]].forEach(([x,h,F],m)=>{
    walze(g,.07,h,METALL,x,.3+h/2,0); walze(g,.13,.16,DUNKEL,x,.44,0); ball(g,.12,GOLD,x,.36+h,0);
    for(let i=0;i<5;i++){ const s=gruppe(g,x+.17+i*.22,h-.22,0); s.userData.lebendig=true;
      if(m===0){ box(s,.235,.8,.05,F[i],0,0,0); if(i===2) ball(s,.2,GELB,0,0,0,1,1,.35); else box(s,.235,.1,.056,WEISS,0,-.27,0); }
      else if(m===1){ box(s,.235,.8,.05,WEISS,0,0,0); box(s,.235,.26,.056,GRUEN,0,-.27,0); if(i>0&&i<4) ball(s,i===2?.19:.12,GRUEN,0,.14,0,1,1,.35); }
      else { box(s,.235,.4,.05,F[i],0,.2,0); box(s,.235,.4,.05,F[4-i],0,-.2,0); }
      teile.push({ s,i,m,y:h-.22 }); } });
  k.anim.push(t=>teile.forEach(({s,i,m,y})=>{ const u=t*4-i*1.1+m*2; s.position.z=Math.sin(u)*.035*(i+1); s.position.y=y-i*.015+Math.sin(u*.5)*.012*i; s.rotation.y=-Math.cos(u)*.25; }));
  verschmelze(g); k.verdecker(g,FX,FZ,1.6);
}
/* 6 Tafel der Polizeiberufe: Tafel auf Pfosten mit Dach und drei Gesichtern */
function berufetafel(g,k){
  [-1.45,1.45].forEach(x=>{ box(g,.16,2.8,.16,DBLAU,x,1.4,-.08); box(g,.32,.12,.7,DUNKEL,x,.06,0); });
  box(g,3.06,1.9,.1,BLAU,0,1.76,-.02);
  const t=bild(512,310,c=>{ c.fillStyle='#fff6e0'; c.fillRect(0,0,512,310);
    const kreis=(x,y,r,f)=>{ c.fillStyle=f; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); };
    ['#f0c098','#a8704a','#e8b890'].forEach((haut,n)=>{ const x=88+n*168;
      c.fillStyle=['#c0dcf4','#d4e8b4','#f8dca0'][n]; c.fillRect(x-76,14,152,282);
      c.fillStyle=n===1?'#d8f030':'#1a5ab0'; c.beginPath(); c.moveTo(x-62,296); c.quadraticCurveTo(x-56,178,x,176); c.quadraticCurveTo(x+56,178,x+62,296); c.fill(); c.strokeStyle='#4a3a30'; c.lineWidth=4; c.stroke();
      kreis(x,130,46,haut); kreis(x-16,128,6,'#2a1a10'); kreis(x+16,128,6,'#2a1a10'); c.strokeStyle='#8a3020'; c.lineWidth=5; c.beginPath(); c.arc(x,140,19,.4,2.74); c.stroke();
      if(n===0){ c.fillStyle='#16325e'; c.beginPath(); c.arc(x,100,50,3.14,0); c.fill(); c.fillRect(x-56,94,112,14); kreis(x,76,9,'#f2c14e'); kreis(x-24,226,10,'#f2c14e'); c.fillStyle='#fff'; c.fillRect(x+10,218,30,9); }
      else if(n===1){ c.fillStyle='#fff'; c.beginPath(); c.arc(x,104,52,3.14,0); c.fill(); c.fillStyle='#1a5ab0'; c.fillRect(x-52,92,104,12); c.fillStyle='#c8ccd4'; c.fillRect(x-58,238,116,14); c.strokeStyle='#1c1814'; c.lineWidth=6; [-26,26].forEach(v=>{ c.beginPath(); c.arc(x+v,272,18,0,7); c.stroke(); }); c.beginPath(); c.moveTo(x-26,272); c.lineTo(x-4,250); c.lineTo(x+26,272); c.stroke(); }
      else { c.fillStyle='#16325e'; c.beginPath(); c.arc(x,102,48,3.14,0); c.fill(); c.fillRect(x-6,92,68,12);
        kreis(x+34,244,28,'#c8904a'); c.fillStyle='#3a2a1c'; [[-22,-1],[22,1]].forEach(([v,s])=>{ c.beginPath(); c.moveTo(x+34+v-9,226); c.lineTo(x+34+v+s*5,192); c.lineTo(x+34+v+9,226); c.fill(); }); kreis(x+25,238,4,'#1c1814'); kreis(x+43,238,4,'#1c1814'); kreis(x+34,256,8,'#1c1814'); } }); });
  PO.tafel(g,t,2.84,1.72,0,1.76,.05);
  [-1,1].forEach(v=>{ box(g,1.78,.12,.62,DBLAU,v*.82,2.96,0).rotation.z=-v*.2; }); ball(g,.14,GOLD,0,3.16,0);
  /* durchsichtig, wenn die Figur dahinter steht */
  verschmelze(g); k.verdecker(g,-11.4,3.8,1.7);
}
/* 7 Polizei-Motorrad: silberweiß mit blauem Streifen, Windschild und großem Koffer hinten */
function motorrad(g){
  const R=gruppe(g,.28,0,0); R.scale.setScalar(1.12);
  [-1.0,1.05].forEach(x=>{ ring(R,.42,.13,SCHWARZ,x,.55,0); walze(R,.27,.16,METALL,x,.55,0).rotation.x=Math.PI/2; walze(R,.1,.24,DUNKEL,x,.55,0).rotation.x=Math.PI/2; for(let i=0;i<3;i++){ const b=box(R,.62,.06,.18,METALL2,x,.55,0); b.rotation.z=i*1.047; } });
  [-1,1].forEach(v=>{ strich(R,[1.05,.55,v*.2],[.68,1.45,v*.16],.055,METALL); strich(R,[-1.0,.55,v*.2],[-.35,.7,v*.2],.06,METALL2); strich(R,[-.2,.5,v*.34],[-1.25,.5,v*.34],.09,METALL); });
  box(R,.8,.45,.46,DUNKEL,-.05,.62,0); [-.2,0,.2].forEach(x=>box(R,.08,.34,.54,METALL2,x,.58,0));
  ball(R,.42,METALL,.28,1.12,0,1.45,.85,.85); ball(R,.36,WEISS,.78,1.18,0,1,1.15,.95); ball(R,.3,METALL,-.75,1.0,0,1.7,.65,.85);
  [-1,1].forEach(v=>{ box(R,1.0,.16,.04,BLAU,.25,1.1,v*.36); box(R,.7,.06,.045,NEON,.2,.97,v*.36); });
  box(R,.85,.14,.4,SCHWARZ,-.45,1.34,0);
  ball(R,.14,0xfff2a0,1.14,1.22,0,.5,1,1); box(R,.07,.5,.62,mat(0x9ad4f4,{transparent:true,opacity:.7}),.9,1.76,0).rotation.z=.35; box(R,.09,.06,.66,DUNKEL,.8,1.99,0);
  strich(R,[.62,1.52,-.5],[.62,1.52,.5],.035,METALL2); [-1,1].forEach(v=>{ walze(R,.06,.22,SCHWARZ,.62,1.52,v*.53).rotation.x=Math.PI/2; strich(R,[.7,1.5,v*.3],[.74,1.76,v*.58],.018,DUNKEL); ball(R,.09,DUNKEL,.74,1.78,v*.58,.5,1,1.3); });
  /* Koffer hinten und an der Seite */
  box(R,.52,.36,.5,WEISS,-1.35,1.5,0); box(R,.55,.08,.53,BLAU,-1.35,1.71,0); box(R,.54,.07,.52,NEON,-1.35,1.43,0); [-.11,.11].forEach(x=>box(R,.06,.1,.03,DUNKEL,-1.35+x,1.58,.265));
  [-1,1].forEach(v=>{ box(R,.46,.26,.18,WEISS,-1.5,1.1,v*.36); box(R,.48,.07,.19,BLAU,-1.5,1.1,v*.365); });
  /* Gepäckträger mit Streben: trägt Koffer, Rücklicht, Seitenkoffer und Blaulicht-Stange */
  box(R,.82,.1,.6,DUNKEL,-1.4,1.27,0); strich(R,[-.9,1.05,0],[-1.15,1.27,0],.07,DUNKEL); strich(R,[-1.75,1.27,0],[-1.8,1.22,0],.06,DUNKEL);
  [-1,1].forEach(v=>{ strich(R,[-1.5,1.27,v*.26],[-1.5,1.18,v*.34],.05,DUNKEL); strich(R,[-1.15,1.0,v*.2],[-1.35,1.05,v*.34],.05,DUNKEL); });
  /* Blaulicht auf kurzer Stange (aus) */
  walze(R,.03,.86,METALL2,-1.72,1.73,0); ball(R,.12,0x2a58c8,-1.72,2.2,0,1,1.1,1);
  box(R,.12,.1,.5,ROT,-1.8,1.22,0); strich(R,[-.35,.5,.2],[-.55,.04,.55],.04,METALL2); box(R,.26,.05,.2,DUNKEL,-.55,.03,.55);
}
/* 8 Blumenkübel: großer Steinkübel mit vielen Blumen */
function kuebel(g){
  rohr(g,.98,.72,.85,0x939cae,0,.45,0,8); rohr(g,1.1,1.1,.18,0xccd6e6,0,.94,0,8); rohr(g,.8,.8,.1,0x5a6074,0,.08,0,8); ring(g,.87,.045,BLAU,0,.55,0).rotation.x=Math.PI/2;
  walze(g,.95,.08,0x4c3020,0,1.02,0);
  for(let i=0;i<9;i++){ const a=i*.698; ball(g,.24,i%2?LAUB:LAUB3,Math.cos(a)*.68,1.13,Math.sin(a)*.68,1.15,.7,1.15); }
  const F=[0xf05a8a,GELB,WEISS,0xf05a8a,0xb08ae0,GELB,ORANGE];
  for(let i=0;i<17;i++){ const a=i*2.399, r=.78*Math.sqrt((i+.5)/17), x=Math.cos(a)*r, z=Math.sin(a)*r, h=1.78-r*.5+(i%3)*.08, f=F[i%7];
    strich(g,[x*.8,1.02,z*.8],[x,h,z],.022,LAUB3); ball(g,.1,LAUB2,x*.9,(h+1.02)/2,z*.9,1.4,.4,.8);
    for(let j=0;j<5;j++){ const b=j*1.256; ball(g,.075,f,x+Math.cos(b)*.1,h,z+Math.sin(b)*.1,1,.55,1); } ball(g,.06,f===GELB?ORANGE:GELB,x,h+.04,z); }
}
/* 9 Spürhund-Hütte: Holzhütte mit rotem Dach, rundem Eingang und Napf */
function huette(g,k){
  box(g,2.1,.14,1.9,0x7a5a40,0,.07,-.2);
  box(g,1.8,1.25,1.5,HOLZ,0,.76,-.3); [.45,.75,1.05].forEach(y=>{ box(g,1.83,.03,1.53,HOLZ2,0,y,-.3); });
  for(let i=0;i<5;i++){ const u=(i+.5)/5; box(g,1.8*(1-u),.14,1.5,HOLZ,0,1.38+u*.65,-.3); }
  [-1,1].forEach(v=>{ box(g,1.28,.14,1.9,ROT,v*.52,1.78,-.25).rotation.z=-v*.65; }); strich(g,[0,2.16,-1.2],[0,2.16,.72],.08,0xa82a1e);
  /* runder Eingang mit Decke darin */
  walze(g,.44,.05,0x241408,0,.8,.46).rotation.x=Math.PI/2; box(g,.88,.62,.05,0x241408,0,.49,.46); ring(g,.46,.06,HH,0,.8,.49,Math.PI); [-1,1].forEach(v=>box(g,.11,.66,.07,HH,v*.46,.47,.49));
  ball(g,.34,BLAU,0,.22,.46,1.1,.25,.7);
  /* Schild mit Pfote */
  walze(g,.24,.05,CREME,0,1.58,.48).rotation.x=Math.PI/2; ball(g,.095,HOLZ2,0,1.54,.52,1.2,.9,.3); [[-.13,1.65],[-.045,1.71],[.055,1.71],[.14,1.65]].forEach(([x,y])=>ball(g,.043,HOLZ2,x,y,.52,1,1,.4));
  /* Napf mit Wasser und Ball */
  rohr(g,.3,.38,.2,0x2a78d0,.78,.1,.82,16); walze(g,.25,.03,0x9ae0ff,.78,.21,.82);
  ball(g,.17,NEON,-.8,.17,.82); ring(g,.17,.015,WEISS,-.8,.17,.82);
  /* durchsichtig, wenn die Figur dahinter steht */
  verschmelze(g); k.verdecker(g,13.2,.9,1.3);
}
/* 10 Waschplatz: Rost mit Eimer voll Schaum, Schwamm und aufgerolltem Schlauch mit runder Brause */
function waschplatz(g){
  box(g,3.2,.07,1.9,0x5a6878,0,.035,0); for(let i=0;i<11;i++) box(g,.08,.03,1.76,0xa8b8c8,-1.45+i*.29,.08,0);
  /* Eimer mit Schaum */
  const e=gruppe(g,-.8,.09,.3); rohr(e,.5,.38,.74,ROT,0,.37,0,18); ring(e,.5,.04,0xa82a1e,0,.74,0).rotation.x=Math.PI/2; ring(e,.52,.025,METALL,0,.74,0,Math.PI);
  [[0,.78,0,.24],[-.22,.76,.12,.17],[.22,.76,-.1,.19],[.12,.9,.14,.13],[-.1,.94,-.1,.14],[.28,.74,.22,.12]].forEach(([x,y,z,r])=>ball(e,r,0xf4fcff,x,y,z));
  /* Schwamm */
  const s=gruppe(g,.25,.09,.55); s.rotation.y=.4; box(s,.62,.26,.42,GELB,0,.14,0); box(s,.62,.1,.42,GRUEN,0,.32,0); [[-.18,.1],[.12,.18],[.2,.07]].forEach(([x,y])=>ball(s,.045,0xc89818,x,y,.21,1,1,.3));
  [[.62,.16,.35,.11],[-.15,.14,.75,.08],[.5,.13,.78,.07]].forEach(([x,y,z,r])=>ball(g,r,0xf4fcff,x,y,z,1,.7,1));
  /* Schlauchhalter mit aufgerolltem Schlauch */
  [.45,1.45].forEach(x=>walze(g,.065,1.9,METALL2,x,.95,-.7)); box(g,1.14,.12,.12,METALL2,.95,1.88,-.7);
  [0,1,2].forEach(i=>ring(g,.48-i*.045,.065,GRUEN,.95+(i-1)*.03,1.2-i*.015,-.56+i*.07)); walze(g,.14,.4,DUNKEL,.95,1.2,-.62).rotation.x=Math.PI/2;
  /* Ende mit runder Brause, hängt am Halter */
  strich(g,[1.38,1.2,-.5],[1.62,.8,-.32],.06,GRUEN); strich(g,[1.62,.8,-.32],[1.66,.55,-.22],.06,GRUEN);
  rohr(g,.09,.2,.2,METALL,1.67,.44,-.2,16); walze(g,.2,.05,0x3a8ae0,1.67,.32,-.2);
  /* Wasserhahn an der Seite */
  walze(g,.06,.9,METALL,1.35,.45,-.7); ring(g,.1,.025,ROT,1.45,.94,-.58);
}

const gegenstaende=[
  { x:3.5, z:-10.08, y:2.3, wand:'hinten', steh:[3.5,-8.7], treffer:[3.1,2.4,.6], trefferY:-1.15, baue:dienstplan },
  { x:LX, z:LZ, steh:[-10.4,-4.6], r:.5, treffer:[1.4,4.6,1.2], baue:hofleuchte },
  { x:2.0, z:-4.5, dreh:-.22, steh:[1.4,-2.2], kasten:[5.3,3.2], treffer:[5.2,2.5,2.5], baue:streifenwagen },
  { x:10.3, z:-4.2, dreh:-.25, steh:[9.4,-1.7], kasten:[3.7,2.8], treffer:[3.5,2,2.3], baue:staffel },
  { x:FX, z:FZ, steh:[-12.6,.2], kasten:[4.1,1.0], treffer:[4.1,4.1,.9], baue:fahnen },
  { x:-11.4, z:3.8, dreh:.25, steh:[-10.7,5.5], kasten:[3.3,1.5], treffer:[3.3,3.3,.9], baue:berufetafel },
  { x:9.0, z:4.4, dreh:-.35, steh:[8.2,6.5], kasten:[4.2,2.4], treffer:[4.1,2.6,1.6], baue:motorrad },
  { x:3.4, z:6.4, steh:[3.0,8.4], r:1.1, treffer:[2.3,2,2.3], baue:kuebel },
  { x:13.2, z:.9, dreh:-.55, steh:[11.2,2.5], kasten:[2.8,2.6], treffer:[2.4,2.3,2.2], baue:huette },
  { x:-8.4, z:9.0, dreh:.2, steh:[-6.0,8.6], kasten:[3.4,2.3], treffer:[3.3,2.1,2], baue:waschplatz }
];
const verstecke=[[-16.2,-5.8],[-13.6,-7.6],[-10.8,-8.6],[-2.8,-8.8],[7,-8.8],[16.4,-8.2],[13.6,-5.8],[16.2,-1],[15.6,3.8],[12.6,7.6],[13.4,12.4],[6.6,8.8],[4.6,12.2],[-2.6,12.4],[-11.6,12],[-16,6],[-15.4,.9],[-8,-2.6],[6,.6],[-12.6,8.8]];

function baue(k){
  grund(k); gebaeude(k);
  const tuer=hoftor(k);
  hofdeko(k); rand(k); stadt(k); leben(k);
  /* echtes Licht: Hofleuchte, Fenster der Wache, Zufahrt am Tor */
  flacker(k,LX,3.5,LZ+.8,0xffd078,.75,11); licht(k.scene,3.5,3.6,-8.3,0xffcc88,.45,9); licht(k.scene,12.5,3,-8.2,0xffc880,.45,9); licht(k.scene,TX,3.6,-8.8,0xffd8a0,.4,8);
  return { tuer, start:[-2.4,3.4] };
}
return { titel:'Der Polizeihof', breite:B, tiefe:T, himmel:0xf2946e, baue, gegenstaende, verstecke };
})();

/* Schlussbild Polizei: Polizeihof am Abend, das Hoftor steht offen. Polizistinnen, Polizisten und Kinder winken
   und hüpfen, der Spürhund springt fröhlich, am Streifenwagen blinkt das Blaulicht. Über dem Hof schwebt eine große
   Urkunde mit Stern, dazu Lichterketten, Luftballons und Konfetti. Die Spielfigur jubelt.
   Zeiten (Sekunden): Torflügel offen von Anfang an, Urkunde schwebt ab 0.3 herein, Fest voll ab 1.6. */
FINALE3D.polizei = function(k,kamera,figur){
  const sc=k.scene;
  if(!k.anim) k.anim=[];
  /* ---------- Abendhimmel und Licht (ohne Schattenwurf: spart Zeichenaufrufe) ---------- */
  sc.background=bild(4,256,g=>{ const v=g.createLinearGradient(0,0,0,256); v.addColorStop(0,'#1e2462'); v.addColorStop(.06,'#43428c'); v.addColorStop(.13,'#a0649a'); v.addColorStop(.2,'#f08a78'); v.addColorStop(.28,'#ffcc86'); v.addColorStop(.4,'#a87a88'); v.addColorStop(1,'#5a5470'); g.fillStyle=v; g.fillRect(0,0,4,256); });
  sc.fog=new THREE.Fog(0x8a6688,34,110);
  const himmelslicht=new THREE.HemisphereLight(0xffe4dc,0x56506a,.76); sc.add(himmelslicht);
  const sonne=new THREE.DirectionalLight(0xffcc9c,.42); sonne.position.set(-6,12,11); sc.add(sonne);
  const festlicht=new THREE.PointLight(0xffc870,0,24,1.5); festlicht.position.set(0,4.5,1.5); sc.add(festlicht);

  const weich=x=>{ const a=Math.min(1,Math.max(0,x)); return a*a*(3-2*a); };
  const misch=(a,b,u)=>a+(b-a)*u;
  const o=new THREE.Object3D(), FARBE=new THREE.Color();
  const menge=(par,geo,m,n)=>{ const t=new THREE.InstancedMesh(geo,m,n); t.frustumCulled=false; par.add(t); return t; };
  const setze=(t,i,x,y,z,sx,sy,sz,rx,ry,rz)=>{ o.position.set(x,y,z); o.scale.set(sx,sy,sz); o.rotation.set(rx||0,ry||0,rz||0); o.updateMatrix(); t.setMatrixAt(i,o.matrix); };
  const ohneSchatten=g=>g.traverse(m=>{ if(m.isMesh){ m.castShadow=false; m.receiveShadow=false; } });
  const fertig=g=>{ ohneSchatten(g); verschmelze(g); return g; };
  const fleckM=basis(0x140c24,{transparent:true,opacity:.28,depthWrite:false});
  const fleckGeo=new THREE.CircleGeometry(1,18);
  const fleck=(par,rx,rz,x,y,z)=>{ const m=new THREE.Mesh(fleckGeo,fleckM); m.rotation.x=-Math.PI/2; m.position.set(x,y,z); m.scale.set(rx,rz,1); par.add(m); return m; };
  const BUNT=[PO.ROT,PO.GELB,PO.HELLBLAU,PO.GRUEN,PO.ORANGE,0xb060d0,0xf07a9a];
  /* fünfzackiger Stern auf einer Zeichenfläche */
  const stern=(g,x,y,r,farbe,rand,dick)=>{ g.beginPath(); for(let i=0;i<10;i++){ const a=-Math.PI/2+i*Math.PI/5, q=i%2?r*.45:r; g[i?'lineTo':'moveTo'](x+Math.cos(a)*q,y+Math.sin(a)*q); } g.closePath(); g.fillStyle=farbe; g.fill(); if(rand){ g.lineWidth=dick||6; g.strokeStyle=rand; g.stroke(); } };

  /* ---------- Boden: Platten im Hof, Straße hinter dem Tor, Parkstreifen ---------- */
  const pl=PO.fliesenBild([154,142,150],'#695c6c',4); pl.wrapS=pl.wrapT=THREE.RepeatWrapping; pl.repeat.set(200/5,200/5);
  const boden=new THREE.Mesh(new THREE.PlaneGeometry(200,200),new THREE.MeshLambertMaterial({map:pl})); boden.rotation.x=-Math.PI/2; boden.position.y=-.01; sc.add(boden);
  const strasse=gruppe(sc,0,0,0);
  box(strasse,80,.02,6.4,0x4a4656,0,0,-13.6); for(let x=-30;x<=30;x+=3) box(strasse,1.4,.02,.18,PO.CREME,x,.012,-14.4);
  box(strasse,8,.02,1.1,0x4a4656,0,.002,-10);
  /* zwei Parklinien beim Streifenwagen */
  [[6.97,-.93],[5.63,-4.07]].forEach(p=>{ box(strasse,5.4,.012,.12,PO.CREME,p[0],.006,p[1]).rotation.y=.4; });
  fertig(strasse);

  /* ---------- Stadt hinter der Straße ---------- */
  const stadt=gruppe(sc,0,0,0);
  [ [-31,-20,6,6.4,0xd89a8a,0x5a4a6a,.3],[-23,-21,5.4,5.4,0xe8b878,0xa04030,.15],[-16,-22,6,7,0xa8a8d0,0x70382c,0],[-9,-21,5.4,5,0xf0d098,0xa84a30,0],
    [-3.1,-23,5.6,6,0xc88a9a,0x5a4a6a,0],[2.9,-22,5.6,4.6,0x9ab8a8,0xa04030,0],[9,-21.5,5.4,5.8,0xe8a870,0x70382c,0],[15.6,-22,6,5,0xf0d098,0x5a4a6a,0],
    [22.6,-21,5.6,6.6,0xa8c0d8,0xa04030,-.15],[30,-19.5,6,5.4,0xe8b878,0x8a3a30,-.3] ].forEach(h=>PO.haus(stadt,h[0],h[1],h[2],h[3],h[4],h[5],h[6],true));
  fertig(stadt);

  /* ---------- Polizeiwache links (ohne Schrift, Zeichen: goldener Stern) ---------- */
  const wache=gruppe(sc,0,0,0), WX=-11.6, WZ=-9.4;
  box(wache,9,4.6,2.2,0xe8e0d4,WX,2.3,WZ-1.1); box(wache,9.4,.35,2.5,PO.DUNKELBLAU,WX,4.77,WZ-1.1); box(wache,9.04,.45,.08,PO.BLAU,WX,2.9,WZ+.02);
  [-3.3,-1.4,1.4,3.3].forEach(x=>{ [1.45,3.85].forEach(y=>{ const h=y<2?1.5:.95; box(wache,1.25,h+.15,.08,PO.WEISS,WX+x,y,WZ+.02); box(wache,1.08,h,.1,0xffe08a,WX+x,y,WZ+.04); box(wache,.07,h,.12,PO.WEISS,WX+x,y,WZ+.05); }); });
  box(wache,1.3,2.3,.1,PO.DUNKELBLAU,WX,1.15,WZ+.03); [-1,1].forEach(v=>{ box(wache,.45,1.1,.12,0x9ad0ee,WX+v*.3,1.5,WZ+.04); ball(wache,.07,PO.GOLD,WX+v*.12,.95,WZ+.12); });
  box(wache,1.9,.14,.8,PO.BLAU,WX,2.45,WZ+.35);
  walze(wache,.82,.1,PO.DUNKELBLAU,WX,3.85,WZ+.06).rotation.x=Math.PI/2;
  fertig(wache);
  const zeichen=bild(256,256,g=>{ g.clearRect(0,0,256,256); g.fillStyle='#16325e'; g.beginPath(); g.arc(128,128,120,0,Math.PI*2); g.fill(); g.lineWidth=10; g.strokeStyle='#faf8f2'; g.stroke(); stern(g,128,134,92,'#f2c43e','#8a6414',5); });
  const zm=new THREE.Mesh(new THREE.CircleGeometry(.78,24),new THREE.MeshLambertMaterial({map:zeichen,emissive:0x282010})); zm.position.set(WX,3.85,WZ+.13); sc.add(zm);

  /* ---------- Garage rechts ---------- */
  const garage=gruppe(sc,0,0,0), GX=11.6;
  box(garage,9,3.8,2.2,0xd8b498,GX,1.9,WZ-1.1); box(garage,9.4,.3,2.5,0x70384a,GX,3.95,WZ-1.1);
  [-2.15,2.15].forEach(x=>{ box(garage,3.5,2.9,.08,PO.WEISS,GX+x,1.45,WZ+.02); box(garage,3.2,2.7,.1,PO.METALL,GX+x,1.35,WZ+.04); for(let i=1;i<8;i++) box(garage,3.2,.05,.12,PO.METALL2,GX+x,i*.33,WZ+.05); box(garage,3.22,.22,.12,PO.BLAU,GX+x,2.5,WZ+.06); });
  fertig(garage);

  /* ---------- Hofmauer und offenes Hoftor ---------- */
  const tor=gruppe(sc,0,0,0), TX=4.4, TZ=-9.2;
  [-1,1].forEach(v=>{
    /* Mauerstück zwischen Torpfosten und Gebäude */
    box(tor,2.3,1.5,.5,0xb86a52,v*5.95,.75,TZ); box(tor,2.35,.18,.62,PO.CREME,v*5.95,1.58,TZ);
    for(let i=0;i<6;i++) walze(tor,.035,.8,PO.DUNKEL,v*(5+i*.39),2.05,TZ); box(tor,2.2,.08,.1,PO.DUNKEL,v*5.95,2.42,TZ);
    /* Torpfosten mit Laterne */
    box(tor,.7,3.1,.7,0xa05844,v*TX,1.55,TZ); box(tor,.9,.22,.9,PO.CREME,v*TX,3.2,TZ); walze(tor,.1,.25,PO.DUNKEL,v*TX,3.43,TZ); ball(tor,.28,mat(0xfff0b8,{emissive:0xc89838}),v*TX,3.78,TZ);
    /* Torflügel, nach innen aufgeschwenkt */
    const f=gruppe(tor,v*(TX-.2),0,TZ+.42); f.rotation.y=v<0?-Math.PI+1.32:-1.32;
    [.35,1.35,2.2].forEach(y=>box(f,3.2,.12,.1,PO.BLAU,1.6,y,0));
    for(let i=0;i<10;i++){ const x=.08+i*.34; box(f,.08,2.15,.08,PO.BLAU,x,1.3,0); ball(f,.085,PO.GOLD,x,2.43,0); }
  });
  fertig(tor);

  /* ---------- Bäume, Büsche, Hofsachen ---------- */
  const gruen=gruppe(sc,0,0,0);
  [[-6.2,-18,4.6],[6.6,-18,4.8],[-19,-5.6,5],[18.6,-8.4,4.8],[-17,-1.5,4],[17,-.5,4.2],[-22,-8.6,5],[22,-8.6,5]].forEach(p=>PO.laubbaum(gruen,p[0],p[1],p[2]));
  [[-6.5,-8.35,.5],[6.5,-8.4,.45],[-15.8,2,.9],[15.4,2.4,.9],[-14.6,-5.6,.8],[15,-5.6,.8]].forEach(p=>PO.busch(gruen,p[0],p[1],p[2]));
  fertig(gruen);
  const hof=gruppe(sc,0,0,0);
  PO.fahrrad(hof,-10.8,-6.6,.12,{ farbe:PO.ROT, korb:true }); PO.fahrrad(hof,-8.1,-7.3,-.15,{ farbe:PO.GRUEN, gr:.8 });
  [[-10.4,-2.6],[-11.5,-1.3],[-12.4,.2],[11.2,-4.4],[12,-2.6]].forEach(p=>PO.leitkegel(hof,p[0],p[1],1));
  PO.verkehrsschild(hof,-13,-3.4,'rad',2.4,.35); PO.verkehrsschild(hof,13,-1.6,'parken',2.3,-.35);
  [[-8.6,-8.6],[-14.6,-8.6],[-5.45,-8.45],[5.45,-8.45],[10,3.4],[-10,3.4],[12.6,1.2],[-12.1,1.7]].forEach((p,i)=>PO.topfblume(hof,p[0],0,p[1],[PO.ROT,PO.GELB,0xf07a9a,0xb08ae0][i%4],1.2));
  fertig(hof);

  /* ---------- Lichterketten (nur an den Seiten und hinten außen, die Mitte bleibt frei für die Urkunde) ---------- */
  const masten=gruppe(sc,0,0,0);
  const P={ l:[-TX,3.4,TZ], r:[TX,3.4,TZ], ml:[-9.8,4.9,-4.6], mr:[10.4,4.9,-4.6], vl:[-13.2,5,2.6], vr:[13.2,5,2.6], wl:[-15.6,4.4,-9.38], wr:[15.6,3.7,-9.38] };
  ['ml','mr','vl','vr'].forEach(n=>{ const p=P[n]; walze(masten,.08,p[1],PO.HOLZ2,p[0],p[1]/2,p[2]); ball(masten,.15,PO.GOLD,p[0],p[1]+.08,p[2]); walze(masten,.28,.16,PO.DUNKEL,p[0],.08,p[2]); });
  const KETTEN=[[P.ml,P.l,.65,16],[P.r,P.mr,.65,16],[P.vl,P.ml,.8,14],[P.mr,P.vr,.8,14],[P.wl,P.ml,.6,12],[P.mr,P.wr,.6,12]];
  const birnen=[];
  KETTEN.forEach(c=>{ const a=c[0], b=c[1], punkt=u=>[misch(a[0],b[0],u),misch(a[1],b[1],u)-c[2]*4*u*(1-u),misch(a[2],b[2],u)];
    for(let i=0;i<12;i++) strich(masten,punkt(i/12),punkt((i+1)/12),.014,PO.DUNKEL);
    for(let i=0;i<c[3];i++){ const q=punkt((i+.5)/c[3]); birnen.push([q[0],q[1]-.13,q[2]]); } });
  fertig(masten);
  const lampen=menge(sc,new THREE.SphereGeometry(1,8,6),basis(0xffffff,{fog:false}),birnen.length);
  const LF=[0xffe27a,0xff7a5a,0x8ae0ff,0xa8f07a,0xff9ad0].map(c=>new THREE.Color(c));
  birnen.forEach((p,i)=>{ setze(lampen,i,p[0],p[1],p[2],.11,.14,.11); lampen.setColorAt(i,FARBE.copy(LF[i%5])); });
  const scheine=[[-TX,3.78,TZ+.45],[TX,3.78,TZ+.45],[-7,3.4,-6.8],[7,3.4,-6.8],[-11.4,4.2,-1],[11.8,4.2,-1]].map(p=>schein(sc,'rgba(255,205,110,.55)',p[0],p[1],p[2],2.2));

  /* ---------- Streifenwagen mit Blaulicht ---------- */
  const AX=6.3, AZ=-2.5;
  const wagen=PO.streifenwagen(sc,AX,AZ,Math.PI+.4,{});
  ohneSchatten(wagen.g);
  fleck(sc,3,1.5,AX,.016,AZ).rotation.z=Math.PI+.4;

  /* ---------- Menschen ---------- */
  const leute=[];
  const dazu=(f,x,z,gr,art)=>{ ohneSchatten(f.g); fleck(sc,.46*gr,.4*gr,x,.022,z); leute.push({ f, x, z, gr, art, p:leute.length*1.7 }); };
  const polizei=(x,z,gr,aus,art)=>dazu(PO.polizist(null,sc,x,z,0,Object.assign({ gr, ruhig:true },aus)),x,z,gr,art||'eine');
  const kind=(x,z,gr,aus,art)=>dazu(PO.person(null,sc,x,z,0,Object.assign({ gr, ruhig:true },aus)),x,z,gr,art||'beide');
  polizei(-6.45,-1.05,1.08,{ haar:0x6a3418, weste:PO.NEON },'eine');
  polizei(3.2,.2,1.05,{ haar:0x20140e, haut:0xa86a44 },'eine');
  polizei(-9.8,-.8,1.04,{ haar:0xe8c050 },'beide');
  polizei(-2.1,-4.9,1.04,{ haar:0xb8601c, weste:PO.NEON },'beide');
  polizei(9.5,.7,1,{ haar:0x3a2410 },'eine');
  kind(-5.65,2.2,.8,{ farbe:PO.ROT, haar:0xe8c050 });
  kind(-.85,-.6,.76,{ farbe:PO.GELB, rock:true, haar:0x20140e, haut:0xa86a44 });
  kind(4.35,2.1,.8,{ farbe:0x40a060, haar:0x8a4a20, kappe:PO.ROT },'eine');
  kind(5.95,.9,.74,{ farbe:0x8a5ac0, rock:true, haar:0x6a3418, weste:PO.NEON });
  kind(-7.7,2.1,.78,{ farbe:PO.ORANGE, haar:0x3a2410, haut:0xd89868 });
  kind(1.6,-3.9,.78,{ farbe:0xe86a8a, rock:true, haar:0xd8a040 });
  kind(8.3,2.2,.72,{ farbe:0x2a9a9a, haar:0x20140e });

  /* ---------- Spürhund ---------- */
  const HX=.95, HZ=1.75, HG=1.25, HW=-.55;
  const hund=PO.hund(sc,HX,HZ,HW,{ gr:HG }); hund.g.rotation.order='YXZ'; ohneSchatten(hund.g);
  const hundFleck=fleck(sc,1.15,.55,HX,.024,HZ); hundFleck.rotation.z=HW;

  /* ---------- Urkunde mit Stern, schwebt über dem Hof ---------- */
  const UZ=-3, UY=4.95, UB=5, UH=3.45;
  const blatt=bild(820,570,g=>{ g.fillStyle='#fdf6e0'; g.fillRect(0,0,820,570);
    g.strokeStyle='#c8961e'; g.lineWidth=18; g.strokeRect(20,20,780,530); g.lineWidth=5; g.strokeRect(46,46,728,478);
    [[68,68],[752,68],[68,502],[752,502]].forEach(p=>stern(g,p[0],p[1],17,'#c8961e'));
    g.fillStyle='#16325e'; g.textAlign='center'; g.textBaseline='middle'; g.font='700 124px Andika, Arial, sans-serif'; g.fillText('Urkunde',410,144);
    g.fillStyle='#d83a2a'; [-1,1].forEach(v=>{ g.beginPath(); g.moveTo(410+v*20,390); g.lineTo(410+v*112,498); g.lineTo(410+v*66,492); g.lineTo(410+v*46,526); g.lineTo(410-v*4,420); g.closePath(); g.fill(); });
    stern(g,410,348,142,'#f6c62e','#8a5e0c',9); stern(g,410,352,66,'#ffe27a');
    g.fillStyle='#b8a47a'; [[96,290],[96,350],[96,410],[564,290],[564,350],[564,410]].forEach(p=>g.fillRect(p[0],p[1],160,9)); });
  const urkunde=gruppe(sc,0,UY,UZ); urkunde.userData.lebendig=true;
  box(urkunde,UB+.3,UH+.3,.1,PO.GOLD,0,0,-.08);
  [-1,1].forEach(v=>[-1,1].forEach(w=>ball(urkunde,.16,PO.GOLD,v*(UB/2+.12),w*(UH/2+.12),-.04)));
  ohneSchatten(urkunde);
  const seite=new THREE.Mesh(new THREE.PlaneGeometry(UB,UH),basis(0xffffff,{map:blatt,fog:false})); seite.position.z=.01; urkunde.add(seite);
  const glanz=schein(sc,'rgba(255,220,130,.5)',0,UY,UZ-.5,7);
  const funkel=[[-2.95,1.8],[3,1.5],[-3.1,-.8],[3.05,-1.3],[-1.6,2.1],[1.75,2.08]].map(p=>({ p, s:schein(urkunde,'rgba(255,245,190,.95)',p[0],p[1],.15,.6) }));

  /* ---------- Ballonsträuße an den Seitenmasten (angebunden) ---------- */
  const straeusse=['ml','mr','vl','vr'].map((n,i)=>{ const p=P[n], g=gruppe(sc,p[0],p[1]+.15,p[2]); g.userData.lebendig=true;
    [[-.38,.7,0],[.36,.82,-.1],[0,1.2,.12]].forEach((q,j)=>{ const c=BUNT[(i*2+j)%BUNT.length]; strich(g,[0,0,0],[q[0],q[1]-.34,q[2]],.01,PO.CREME); ball(g,.3,c,q[0],q[1],q[2],1,1.18,1); kegel(g,.07,.1,c,q[0],q[1]-.37,q[2]); });
    fertig(g); return g; });
  /* steigende Ballons: starten hinten an den Seiten, weit weg von Gesichtern und Urkunde, und treiben nach außen */
  const STARTS=[[-6,-6.6],[6.2,-6.8],[-8.8,-5.8],[11.4,-6.4],[-12,-7],[8.8,-7.4],[-7.2,-7.8],[13,-5.6]];
  const NB=24, ballons=menge(sc,new THREE.SphereGeometry(1,12,9),new THREE.MeshLambertMaterial({color:0xffffff,emissive:0x302024}),NB), schnur=menge(sc,GEO.box,basis(0xf4ecd6),NB);
  for(let i=0;i<NB;i++) ballons.setColorAt(i,FARBE.set(BUNT[i%BUNT.length]));
  /* Konfetti: nicht durch die Urkunde, über dem Wagen bleibt es auf dem Dach liegen */
  const NK=240, konfetti=menge(sc,new THREE.PlaneGeometry(1,1),basis(0xffffff,{side:THREE.DoubleSide}),NK), kd=[];
  for(let i=0;i<NK;i++){ const x=-12.5+zufall()*25; let z=-6+zufall()*9.6;
    if(Math.abs(x)<3.4 && z<UZ+.7) z=UZ+.7+zufall()*5.5;
    const dx=x-AX, dz=z-AZ, c=Math.cos(.4), s=Math.sin(.4), laengs=dx*c-dz*s, quer=dx*s+dz*c;
    const unten=(Math.abs(laengs)<2.7 && Math.abs(quer)<1.35)?2.55:.035;
    kd.push({ x, z, unten, v:.8+zufall()*.9, ab:zufall()*3.5, p:zufall()*7 }); konfetti.setColorAt(i,FARBE.set(BUNT[i%BUNT.length])); }

  /* ---------- Spielfigur ---------- */
  const u=figur.userData, FS=1.45, FX=-3.15, FZ=1.35;
  figur.position.set(FX,0,FZ); figur.scale.set(FS,FS,FS); sc.add(figur);

  /* ---------- Kamera: Urkunde, Menschen, Hund, Wagen und Tor bleiben quer und hochkant groß im Bild ---------- */
  const NEIG=.2, CN=Math.cos(NEIG), SN=Math.sin(NEIG), ZIELY=2.35, ZIELZ=-1.6;
  /* [x,y,z]; Punkte mit |x| über 8 zählen nur im breiten Bild (hochkant darf der äußerste Rand angeschnitten sein) */
  const WICHTIG=[[-2.85,6.85,UZ],[2.85,6.85,UZ],[-TX-.4,4.1,TZ],[TX+.4,4.1,TZ],[-6.3,2.5,-1],[-5.9,0,2.4],[7.9,2.5,-3.4],
    [FX,0,FZ+.5],[FX,3.5,FZ],[HX,0,HZ+.8],[4.5,0,2.4],[-9.3,2.5,-.8],[9.8,2.3,.7],[8.5,0,2.4]];
  const abstand=(a,tn)=>WICHTIG.filter(p=>a>=1.9||Math.abs(p[0])<=8).reduce((m,p)=>{ const Y=p[1]-ZIELY, Z=p[2]-ZIELZ, naeher=Y*SN+Z*CN, h=Math.abs(Y*CN-Z*SN);
    return Math.max(m,(Math.abs(p[0])+.3)/(.97*tn*a)+naeher,h/(.95*tn)+naeher); },10);

  let t0=null, aAlt=0, dAlt=0;
  const schritt=(zeit,dt)=>{
    if(t0===null) t0=zeit; const t=zeit-t0;
    k.anim.forEach(fn=>fn(t,dt||.016));
    const a=kamera.aspect||1.55, tn=Math.tan((a<1.1?30:25)*Math.PI/180);
    if(a!==aAlt){ aAlt=a; dAlt=abstand(a,tn); }
    const d=dAlt, wippen=Math.sin(t*.22)*.25*weich((t-4)/4);
    kamera.position.set(wippen,ZIELY+d*SN,ZIELZ+d*CN); kamera.lookAt(0,ZIELY,ZIELZ);
    const c=kamera.position;
    sc.fog.near=d+14; sc.fog.far=Math.min(116,d+80);
    const fest=weich((t-.6)/1);

    wagen.blaulicht(true,t);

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

    /* Polizei und Kinder winken und hüpfen */
    leute.forEach((e,i)=>{ const f=e.f, vorn=Math.atan2(c.x-e.x,c.z-e.z);
      f.g.rotation.y=vorn+Math.sin(t*.8+e.p)*.14; f.kopf.rotation.y=Math.sin(t*.9+e.p)*.2;
      const hoch=e.gr<.9?(i%2?.34:.24):.13;
      f.g.position.y=Math.abs(Math.sin(t*(e.gr<.9?4.6:3.6)+e.p))*hoch*fest;
      f.rumpf.rotation.z=Math.sin(t*3+e.p)*.05*fest;
      f.armR.rotation.z=fest*(2.35+Math.sin(t*6.4+e.p)*.42);
      f.armL.rotation.z=e.art==='beide'?-fest*(2.35+Math.sin(t*6+e.p)*.4):-.08-.12*fest*(1+Math.sin(t*3+e.p)); });

    /* Spürhund: springt vorn hoch, wedelt */
    const sp=Math.abs(Math.sin(t*3.7))*fest;
    hund.g.position.y=sp*.62; hund.g.rotation.z=sp*.24;
    hund.schwanz.rotation.y=Math.sin(t*13)*.65; hund.kopf.rotation.y=Math.sin(t*1.4)*.3-.25; hund.kopf.rotation.z=Math.sin(t*2.1)*.1;
    hund.beine.forEach((b,i)=>b.rotation.z=(i<2?.55:-.4)*sp);
    const hf=1-sp*.3; hundFleck.scale.set(1.15*hf,.55*hf,1);

    /* Lichterketten funkeln */
    birnen.forEach((p,i)=>{ lampen.setColorAt(i,FARBE.copy(LF[i%5]).multiplyScalar(.55+fest*(.45+.22*Math.sin(t*5+i*1.9)))); });
    if(lampen.instanceColor) lampen.instanceColor.needsUpdate=true;
    scheine.forEach((s,i)=>{ const g=1.5+fest*(.9+Math.sin(t*3+i)*.25); s.scale.set(g,g,1); });
    festlicht.intensity=fest*(.3+Math.sin(t*3)*.04); himmelslicht.intensity=.76-.05*fest;

    straeusse.forEach((g,i)=>{ g.rotation.z=Math.sin(t*1.4+i*1.7)*.12; g.rotation.x=Math.sin(t*1.1+i)*.06; });
    for(let i=0;i<NB;i++){ const los=1.4+(i%8)*.4+Math.floor(i/8)*2.5, v=t<los?-1:((t-los)%7.5)/7.5, st=STARTS[i%8];
      if(v<0){ setze(ballons,i,0,-5,0,0,0,0); setze(schnur,i,0,-5,0,0,0,0); continue; }
      const g=Math.min(1,v*9)*Math.min(1,(1-v)*8), aussen=st[0]<0?-1:1, x=st[0]+aussen*v*1.6+Math.sin(t*.9+i)*.25*Math.min(1,v*3), y=1.2+v*10, z=st[1];
      setze(ballons,i,x,y,z,.33*g,.4*g,.33*g); setze(schnur,i,x,y-.75*g,z,.014*g,.75*g,.014*g,0,0,Math.sin(t*2+i)*.1); }
    ballons.instanceMatrix.needsUpdate=true; schnur.instanceMatrix.needsUpdate=true;
    kd.forEach((f,i)=>{ const q=t-.8-f.ab;
      if(q<0){ setze(konfetti,i,0,-5,0,0,0,0); return; }
      const weit=8-f.unten, y=8-(q*f.v)%weit, g=Math.min(1,(y-f.unten)*3);
      setze(konfetti,i,f.x+Math.sin(t*1.7+f.p)*.2,y,f.z,.13*g,.085*g,.13*g,t*3+f.p,t*2+f.p,f.p); });
    konfetti.instanceMatrix.needsUpdate=true;
  };
  schritt(0,.016); t0=null;
  return schritt;
};

