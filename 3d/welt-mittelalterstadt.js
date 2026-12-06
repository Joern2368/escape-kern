document.body.insertAdjacentHTML('beforeend',"<svg width=\"0\" height=\"0\" style=\"position:absolute\" aria-hidden=\"true\">\n<defs>\n<symbol id=\"sym-msglocke\" viewBox=\"-20 -20 40 40\"><g fill=\"currentColor\"><path d=\"M-14 12H14Q11 4 11 -4Q11 -15 0 -15Q-11 -15 -11 -4Q-11 4 -14 12Z\"/><circle cx=\"0\" cy=\"16\" r=\"3.5\"/><rect x=\"-2\" y=\"-19\" width=\"4\" height=\"5\"/></g></symbol>\n<symbol id=\"sym-msmuenze\" viewBox=\"-20 -20 40 40\"><g fill=\"currentColor\"><path fill-rule=\"evenodd\" d=\"M0 -17A17 17 0 1 0 0 17A17 17 0 1 0 0 -17ZM0 -12A12 12 0 1 1 0 12A12 12 0 1 1 0 -12Z\"/><rect x=\"-2.5\" y=\"-8\" width=\"5\" height=\"16\"/><rect x=\"-6\" y=\"-8\" width=\"5\" height=\"4\"/></g></symbol>\n<symbol id=\"sym-mshufeisen2\" viewBox=\"-20 -20 40 40\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M-12 15V-2Q-12 -15 0 -15Q12 -15 12 -2V15\"/></g><g fill=\"currentColor\"><circle cx=\"-12\" cy=\"2\" r=\"2\"/><circle cx=\"12\" cy=\"2\" r=\"2\"/><circle cx=\"-8\" cy=\"-10\" r=\"2\"/><circle cx=\"8\" cy=\"-10\" r=\"2\"/></g></symbol>\n<symbol id=\"sym-msfeder\" viewBox=\"-20 -20 40 40\"><path d=\"M16 -17Q-4 -15 -10 3L-14 16L-3 10Q11 6 16 -17Z\" fill=\"currentColor\"/><path d=\"M-14 17L8 -6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linecap=\"round\"/></symbol>\n<symbol id=\"sym-mssiegel\" viewBox=\"-20 -20 40 40\"><g fill=\"currentColor\"><path fill-rule=\"evenodd\" d=\"M0 -17A17 17 0 1 0 0 17A17 17 0 1 0 0 -17ZM0 -11A11 11 0 1 1 0 11A11 11 0 1 1 0 -11Z\"/><path d=\"M0 -7L2 -2L7 -2L3 1L5 6L0 3L-5 6L-3 1L-7 -2L-2 -2Z\"/></g></symbol>\n</defs>\n</svg>");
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
const holz='#8a5a30',dk='#3a2410',gold='#f2c14e';
const haus=(x,y,w,h,f,r)=>R(x,y,w,h,f,'#4a3a30',2)+P(`M${x-8} ${y}L${x+w/2} ${y-w*.5}L${x+w+8} ${y}Z`,r,'#3a2018',2)+L(`M${x} ${y+h*.45}H${x+w}M${x+w/3} ${y}V${y+h}M${x+w*2/3} ${y}V${y+h}M${x} ${y+h*.45}L${x+w/3} ${y}M${x+w} ${y+h*.45}L${x+w*2/3} ${y}`,'#6a4a30',3)+R(x+w*.08,y+h*.12,w*.18,h*.22,'#ffd890','#4a3a30',1.5)+R(x+w*.74,y+h*.12,w*.18,h*.22,'#ffd890','#4a3a30',1.5)+R(x+w*.4,y+h*.62,w*.2,h*.38,'#6a4a28');
const mauer=(y0,h,f)=>{let d='';for(let k=0;k*30<h;k++){d+=`M0 ${y0+k*30}H1600`;for(let j=0;j<27;j++)d+=`M${j*60+(k%2)*30} ${y0+k*30}v30`;}return R(0,y0,1600,h,f)+L(d,'rgba(50,40,30,.35)',2);};
const defs=(b1,b2,l)=>`<defs>
 <linearGradient id="boden" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${b1}"/><stop offset="1" stop-color="${b2}"/></linearGradient>
 <radialGradient id="licht"><stop offset="0" stop-color="${l}" stop-opacity=".5"/><stop offset="1" stop-color="${l}" stop-opacity="0"/></radialGradient>
 <radialGradient id="vig" cx=".5" cy=".45" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".6"/></radialGradient>
 <linearGradient id="himmel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8ac4ee"/><stop offset="1" stop-color="#fdeedd"/></linearGradient>
 <linearGradient id="abM" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a6ac0"/><stop offset=".6" stop-color="#f08a5a"/><stop offset="1" stop-color="#ffd890"/></linearGradient>
</defs>`;
function boden(m){let d='';const g='<polygon points="0,470 1600,470 1600,780 0,780" fill="url(#boden)"/>';
if(m==0){for(let k=0;k<40;k++)d+=E((k*173+40)%1600,500+(k*61)%270,10+k%4*4,4,'rgba(60,50,40,.35)');return g+d+L('M0 560Q500 540 1000 570T1600 556M0 700Q500 690 1000 710T1600 696','rgba(60,40,20,.3)',5);}
if(m==1){for(let x=30;x<1600;x+=110)for(const y of[500,560,630,700,760])d+=`M${x+(y%5)*13} ${y}h8`;return g+L(d,'rgba(0,0,0,.28)',6);}
if(m==2){for(let x=-1600;x<=3200;x+=120)d+=`M${800+(x-800)*.35} 470L${x} 780`;for(const y of[490,520,560,610,670,740])d+=`M0 ${y}H1600`;return g+L(d,'rgba(0,0,0,.2)',2);}
for(const y of[500,540,590,650,720]){d+=`M0 ${y}H1600`;for(let x=0;x<1600;x+=140+(y-470)/3)d+=`M${x+(y%3)*40} ${y}V${y+30}`;}return g+L(d,'rgba(0,0,0,.25)',3);}
const tafelw=()=>`${L('M-50 -50V-84M50 -50V-84','#4a4a52',4)}${R(-70,-50,140,100,'#7a5230','#2a1808',5)}${R(-58,-38,116,76,'#f4e8c4','#8a6a3a',2)}${L('M-42 -20H42M-42 -4H30M-42 12H42M-42 28H10','#6a5a40',3)}${C(40,26,9,gold,'#a07010',2)}`;
const wappen1=()=>`${P('M-44 -56H44V0Q44 40 0 62Q-44 40 -44 0Z','#f4e8c4',dk,4)}${P('M0 -56H44V0Q44 40 0 62Z','#c0303a')}${R(-30,-24,32,44,'#9a9080','#3a3630',2)}${[-30,-18,-6,6].map(x=>R(x,-32,8,10,'#9a9080','#3a3630',2)).join('')}${P('M-22 20V0Q-14 -12 -6 0V20Z',dk)}`;
const fass=()=>`${sch(44)}${P('M-34 0Q-44 -40 -34 -80H34Q44 -40 34 0Z','#a0703a',dk,3)}${E(0,-80,34,8,'#6ac0e8',dk,2)}${L('M-40 -20H40M-40 -60H40','#3a3a40',5)}${L('M-14 -78V-2M14 -78V-2','rgba(0,0,0,.2)',3)}`;
const rad=()=>`${sch(50)}${C(0,-60,56,'none','#8a5a30',9)}${C(0,-60,61,'none','#3a3a40',3)}${L('M-56 -60H56M0 -116V-4M-40 -100L40 -20M40 -100L-40 -20','#8a5a30',6)}${C(0,-60,12,'#a0703a',dk,3)}${C(0,-60,4,'#3a3a40')}`;
const bank=()=>`${sch(70)}${R(-64,-40,128,12,'#c89a60','#5a3a1c',3)}${R(-64,-76,128,10,'#c89a60','#5a3a1c',3)}${R(-56,-28,10,28,holz)}${R(46,-28,10,28,holz)}${R(-60,-76,6,40,holz)}${R(54,-76,6,40,holz)}${R(-20,-70,40,28,'#f4e8c4','#8a6a3a',2)}${L('M-12 -62H12M-12 -52H8','#6a5a40',2)}`;
const fackel=()=>`${sch(26)}${C(0,-190,70,'url(#licht)')}${R(-6,-170,12,170,'#6a4a28','#2a1808',2)}${R(-18,-150,36,6,'#3a3a40')}${P('M-12 -172H12L8 -190H-8Z','#3a3a40')}${P('M0 -228Q-16 -204 -8 -192H8Q16 -204 0 -228Z','#ff9a30')}${P('M0 -214Q-6 -200 0 -194Q6 -200 0 -214Z','#ffe070')}`;
const kette=()=>`${sch(84)}${R(-80,-60,14,60,'#8a8478','#3a3630',2)}${R(66,-60,14,60,'#8a8478','#3a3630',2)}${E(-73,-60,10,5,'#a8a498','#3a3630',2)}${E(73,-60,10,5,'#a8a498','#3a3630',2)}${L('M-70 -52Q0 -8 70 -52','#4a4a52',5)}${L('M-70 -52Q0 -8 70 -52','#a8a8b4',2)}`;
const plan=()=>`${R(-80,-56,160,112,'#f0dcb0','#7a5a2a',4)}${E(0,0,52,36,'#e8d4a0','#8a8478',5)}${L('M-52 0H52M0 -36V36M-30 -28L30 28','#a08a60',3)}${L('M-80 24Q-30 40 20 30T80 40','#6ab0e0',4)}${R(-12,-14,24,16,'#e8a090','#6a3a30',2)}${P('M-16 -14L0 -28L16 -14Z','#c0504a')}${C(34,-30,5,'#c0303a')}`;
const waage=()=>`${sch(40)}${R(-4,-130,8,130,'#a0703a')}${R(-30,-8,60,10,'#a0703a',dk,2)}${L('M-64 -126H64','#3a2410',6)}${L('M-62 -124L-78 -66M-62 -124L-40 -66M62 -124L40 -66M62 -124L78 -66','#4a4a52',2)}${E(-59,-64,26,6,'#d8b050','#7a5a20',2)}${E(59,-64,26,6,'#d8b050','#7a5a20',2)}${R(-68,-82,18,16,'#5a5a68','#2a2a38',2)}${R(-48,-76,14,10,'#8a8a98','#2a2a38',2)}${C(50,-72,8,'#e74c3c')}${C(68,-72,8,'#7ad06a')}${C(58,-82,7,'#e8a030')}`;
const korb=()=>`${sch(52)}${P('M-48 -44H48L38 0H-38Z','#c89a50','#6a4a1c',3)}${L('M-44 -30H44M-40 -16H40M-20 -44V0M0 -44V0M20 -44V0','#8a6a28',2)}${C(-28,-52,15,'#e74c3c')}${C(0,-58,15,'#e8a030')}${C(28,-52,15,'#7ad06a')}${C(-10,-66,12,'#f6d84a')}${C(16,-68,12,'#e74c3c')}`;
const tuch=()=>`${sch(60)}${[[-52,-28,'#c0303a','#e8707a'],[0,-28,'#2e6ac8','#6a9ae8'],[-26,-56,'#f2c14e','#f8e090']].map(([x,y,c,d])=>R(x,y,64,28,c,'#222',2)+E(x+64,y+14,8,14,d,'#222',2)+L(`M${x+10} ${y+4}V${y+24}M${x+30} ${y+4}V${y+24}`,d,3)).join('')}${R(-4,-62,12,6,'#fff')}`;
const preis=()=>`${L('M-40 -66V-48M40 -66V-48','#4a4a52',4)}${R(-60,-60,120,120,'#e8d098','#5a3a1c',4)}${[[-30,-34],[-30,0],[-30,34]].map(([x,y],k)=>[E(x,y,13,9,'#d8a050','#7a4a1c',2),C(x,y,8,'#e74c3c','#7a2a20',1.5),P(`M${x-14} ${y+8}L${x} ${y-10}L${x+14} ${y+8}Z`,'#f6d84a','#a08020',1.5)][k]+[1,2,3].map((_,j)=>j<=k?C(8+j*18,y,6,gold,'#a07010',1.5):'').join('')).join('')}`;
const brunnen=()=>`${sch(70)}${E(0,-18,66,18,'#a8aeb8','#4a5058',3)}${R(-66,-46,132,28,'#a8aeb8','#4a5058',3)}${E(0,-46,66,16,'#b8bec8','#4a5058',3)}${E(0,-46,52,10,'#6ac0e8')}${R(-62,-130,8,86,holz,dk,2)}${R(54,-130,8,86,holz,dk,2)}${R(-70,-138,140,10,'#a0703a',dk,2)}${P('M-76 -138L0 -176L76 -138Z','#c0504a','#6a2a20',3)}${L('M0 -128V-80','#6a4a2a',3)}${R(-10,-82,20,18,'#a0703e','#4a2a10',2)}`;
const truhe=()=>`${sch(64)}${R(-56,-46,112,46,'#a0603a','#4a2a10',4)}${P('M-56 -46L-48 -86H48L56 -46Z','#b8703a','#4a2a10',4)}${L('M-26 -86V0M26 -86V0','#5a5a68',6)}${R(-10,-50,20,18,gold,'#a07010',3)}${[[-34,-92],[-8,-100],[20,-96],[40,-90],[0,-110]].map(([x,y])=>E(x,y,12,5,gold,'#a07010',2)).join('')}`;
const brotstand=()=>`${sch(70)}${R(-60,-50,120,10,'#c89a60','#5a3a1c',3)}${R(-54,-40,8,40,holz)}${R(46,-40,8,40,holz)}${E(-30,-62,24,12,'#d8a050','#8a5a20',2)}${E(10,-64,22,12,'#e0b060','#8a5a20',2)}${E(40,-60,16,10,'#d8a050','#8a5a20',2)}${R(-56,-150,6,100,holz)}${R(50,-150,6,100,holz)}${[0,1,2,3].map(k=>P(`M${-60+k*30} -150H${-30+k*30}V-124Q${-45+k*30} -112 ${-60+k*30} -124Z`,k%2?'#fff':'#c0504a','#7a2a20',2)).join('')}`;
const markglocke=()=>`${L('M-60 -70H16','#3a3a40',7)}${L('M-30 -70L-4 -50','#3a3a40',4)}${P('M-30 -2H20Q16 -14 16 -30Q16 -50 -5 -50Q-26 -50 -26 -30Q-26 -14 -30 -2Z',gold,'#a07010',3)}${C(-5,6,5,'#6a4a20')}${L('M-5 -50V-70','#6a4a20',3)}${L('M24 -40Q40 -34 36 -22M30 -52Q52 -44 48 -26','#a08040',3)}`;
const amboss=()=>`${sch(60)}${R(-44,-44,88,44,holz,dk,3)}${P('M-72 -100H52V-86H34Q30 -70 38 -60V-44H-38V-60Q-30 -70 -34 -86H-50Q-68 -90 -72 -100Z','#5a5a68','#202028',3)}${L('M-60 -97H46','#a8a8b8',3)}${R(-14,-108,34,8,'#ff7030')}${R(-12,-112,22,5,'#ffb060')}`;
const balg=()=>`${sch(60)}${R(-50,-40,10,40,'#5a3a1c')}${R(40,-40,10,40,'#5a3a1c')}${R(-56,-50,112,12,holz,dk,3)}${P('M-46 -50L-30 -104H30L46 -50Z','#7a5230',dk,3)}${L('M-42 -62H42M-36 -78H36M-32 -92H32','#3a2410',3)}${P('M-30 -104L-24 -116H24L30 -104Z','#a0703a',dk,2)}${L('M-24 -116V-150M24 -116V-150M-24 -150H24','#5a3a1c',6)}${L('M46 -62L88 -44','#4a4a52',9)}${E(90,-43,6,4,'#ff9a30')}`;
const hufw=()=>`${R(-90,-60,180,120,'#5a3a1c','#2a1808',5)}${L('M-90 0H90','#3a2410',3)}${[-60,0,60].map(x=>[-34,26].map(y=>L(`M${x-10} ${y+14}V${y}Q${x-10} ${y-14} ${x} ${y-14}Q${x+10} ${y-14} ${x+10} ${y}V${y+14}`,'#b8b8c4',6)+C(x,y-18,3,'#3a3a40')).join('')).join('')}`;
const zuber=()=>`${sch(60)}${P('M-50 0L-56 -60H56L50 0Z','#a0703a',dk,3)}${E(0,-60,56,10,'#6ac0e8',dk,2)}${L('M-54 -18H54M-56 -42H56','#3a3a40',5)}${L('M-14 -70Q-22 -84 -12 -94T-14 -112M16 -70Q24 -84 14 -92','rgba(255,255,255,.7)',3)}`;
const werkz=()=>`${R(-80,-60,160,120,holz,dk,5)}${L('M-80 4H80','#6a4a28',3)}${L('M-52 -44V-4','#a0703e',7)}${R(-70,-50,36,14,'#8a9098','#4a5058',2)}${L('M-14 -48L-4 -4M-4 -48L6 -4','#8a9098',6)}${L('M-14 -48L-4 -48','#4a5058',3)}${L('M24 -50V-6','#a0703e',6)}${P('M14 -52H34V-40H14Z','#5a5a68','#2a2a38',2)}${P('M50 -50L62 -4L54 -4L46 -50Z','#8a9098','#4a5058',2)}${P('M-60 20H60V32H-60Z','#a0a0a8','#5a5a68',2)}${L('M-46 20V32M-26 20V32M-6 20V32M14 20V32M34 20V32M54 20V32','#3a3a48',2)}`;
const zunft=()=>`${L('M-70 -96H34','#3a3a40',7)}${L('M-70 -96V-70','#3a3a40',5)}${L('M-30 -94L-30 -56M30 -94L30 -56','#3a3a40',3)}${R(-48,-56,96,90,'#e8d098',dk,4)}${L('M-14 22V4Q-14 -14 0 -14Q14 -14 14 4V22','#6a6a78',8)}${L('M-30 -32L30 -32','#7a4a1c',7)}${R(-8,-44,16,26,'#5a3a1c')}${P('M-20 -46H20V-34H-20Z','#5a5a68','#2a2a38',2)}`;
const kohle=()=>`${sch(52)}${P('M-46 -50H46L36 0H-36Z','#8a6a3a','#4a2a10',3)}${L('M-42 -34H42M-38 -18H38','#5a3a1c',3)}${[[-30,-62],[0,-70],[28,-62],[-12,-56],[14,-54]].map(([x,y],k)=>P(`M${x-14} ${y+6}L${x-8} ${y-12}L${x+8} ${y-14}L${x+16} ${y+4}L${x} ${y+12}Z`,k%2?'#2a2a34':'#3a3a46','#16161c',2)).join('')}${L('M-18 -74l6 -4M10 -78l4 -6','#8a8a98',2)}`;
const schleif=()=>`${sch(56)}${L('M-40 0L-30 -70M40 0L30 -70','#7a5230',8)}${R(-46,-8,92,8,'#5a3a1c')}${C(0,-70,40,'#9a9aa8','#3a3a48',4)}${C(0,-70,12,'#6a6a78','#3a3a48',2)}${L('M0 -70H-30M0 -70L18 -48','#7a7a88',3)}${L('M0 -70H64','#4a4a52',4)}${C(66,-70,6,'#a0703e')}${L('M64 -70V-90','#a0703e',6)}${E(0,-4,30,7,'#6ac0e8')}`;
const banner=()=>`${R(-50,-82,100,8,'#8a6238',dk,2)}${C(-50,-78,5,gold)}${C(50,-78,5,gold)}${P('M-44 -74H44V74L0 52L-44 74Z','#c0303a','#6a1a20',3)}${U('msglocke',-20,-44,40,gold)}${L('M-36 -62H36','#f2c14e',3)}${L('M-30 40H30','#f2c14e',3)}${L('M-30 22l10 -8l10 8l10 -8l10 8','#f2c14e',3)}`;
const pult=()=>`${sch(60)}${R(-8,-60,16,60,'#7a5230',dk,2)}${R(-40,-8,80,10,'#7a5230',dk,2)}${P('M-56 -64L56 -64L48 -96L-48 -96Z','#a0703a',dk,3)}${P('M-40 -68L36 -68L30 -92L-34 -92Z','#f6ecc8','#7a5a2a',2)}${L('M-26 -80H18M-24 -74H12','#8a7a60',2)}${R(36,-84,16,16,'#2a2a34','#101018',2)}${P('M44 -86Q62 -120 80 -128Q74 -102 52 -86Z','#f6f0f0','#8a7a90',2)}`;
const stempel=()=>`${sch(60)}${R(-56,-50,112,10,'#a0703a',dk,3)}${R(-48,-40,8,40,'#7a5230')}${R(40,-40,8,40,'#7a5230')}${P('M-40 -52H4L8 -58H-36Z','#f6ecc8','#7a5a2a',2)}${C(-10,-60,6,'#c0303a','#6a1a20',2)}${R(26,-62,12,12,'#5a3a1c')}${R(24,-92,16,30,'#a0703a',dk,2)}${C(32,-96,12,'#c0303a','#6a1a20',3)}${C(-10,-62,10,'#c0303a','#6a1a20',2)}`;
const urne=()=>`${sch(50)}${R(-40,-76,80,76,'#a0703a',dk,4)}${R(-46,-86,92,14,'#8a5a30',dk,3)}${R(-20,-80,40,5,'#2a1808')}${P('M-12 -96L0 -110L12 -96Z','#f6ecc8','#7a5a2a',2)}${R(-40,-50,80,6,gold)}${U('mssiegel',-14,-36,28,'#c0303a')}`;
const leuchter=()=>`${C(0,-190,70,'url(#licht)')}${sch(40)}${R(-24,-8,48,10,'#a07a30','#5a4010',2)}${R(-5,-160,10,152,'#c89a40','#7a5a20',2)}${L('M0 -150Q-40 -150 -40 -176M0 -150Q40 -150 40 -176','#c89a40',5)}${[[-40,-176],[0,-190],[40,-176]].map(([x,y])=>R(x-6,y,12,36,'#fff6e0','#a89878',2)+P(`M${x} ${y-24}Q${x-9} ${y-8} ${x} ${y-2}Q${x+9} ${y-8} ${x} ${y-24}Z`,'#ffb030')).join('')}`;
const chronik=()=>`${sch(44)}${R(-6,-80,12,80,'#7a5230',dk,2)}${L('M-30 0L0 -20L30 0','#5a3a1c',6)}${P('M-54 -96H54L40 -128H-40Z','#7a5230',dk,3)}${P('M-48 -100L0 -100L0 -132L-38 -126Z','#fffbe8','#7a5a2a',2)}${P('M2 -100L48 -100L38 -126L2 -132Z','#fffbe8','#7a5a2a',2)}${L('M-38 -118H-8M-38 -110H-8M10 -118H34M10 -110H34','#8a7a60',2)}${R(-4,-100,8,6,'#c0303a')}`;
const standuhr=()=>`${sch(40)}${R(-34,-230,68,230,'#7a4a28',dk,4)}${R(-42,-240,84,14,'#5a3418',dk,3)}${R(-40,-14,80,14,'#5a3418',dk,3)}${C(0,-190,24,'#fffbe8','#5a4a3a',3)}${L('M0 -190V-206M0 -190L12 -184','#222',3)}${R(-20,-150,40,110,'#5a3418','#2a1808',2)}${L('M0 -146V-86','#c8a040',3)}${C(0,-80,12,gold,'#a07010',2)}`;
const urkunde=()=>`${R(-60,-62,120,124,holz,dk,5)}${P('M-46 -50H46V44Q30 52 14 44T-18 44T-46 44Z','#f6ecc8','#7a5a2a',3)}${L('M-32 -34H30M-32 -18H18M-32 -2H30','#6a5a40',3)}${C(14,28,12,'#c0303a','#6a1a20',2)}${P('M6 36L2 54L12 46L20 54L20 36Z','#c0303a')}${U('msfeder',20,-44,34,'#4a4a6a')}`;
const werk=()=>`${R(-70,-60,140,120,'#5a3a1c',dk,5)}${[[-26,-16,38,16],[34,22,26,13]].map(([x,y,r,n])=>C(x,y,r,'#a8a8b8','#3a3a48',3)+`<circle cx="${x}" cy="${y}" r="${r+6}" fill="none" stroke="#a8a8b8" stroke-width="8" stroke-dasharray="${n} ${n*.9}"/>`+L(`M${x-r} ${y}H${x+r}M${x} ${y-r}V${y+r}`,'#3a3a48',4)+C(x,y,6,gold,'#a07010',2)).join('')}${L('M-56 -48V-20','#c8a040',3)}${C(-56,-18,6,gold)}`;
const glocke=()=>`${sch(70)}${R(-84,-210,14,210,holz,dk,3)}${R(70,-210,14,210,holz,dk,3)}${R(-94,-224,188,18,'#7a4a28',dk,3)}${L('M-70 -190L-40 -206M70 -190L40 -206','#5a3418',6)}${P('M-46 -60H46Q40 -76 40 -100Q40 -150 0 -154Q-40 -150 -40 -100Q-40 -76 -46 -60Z',gold,'#a07010',4)}${L('M-40 -100H40','#c89a20',4)}${C(0,-52,8,'#6a4a20')}${L('M0 -154V-206','#6a4a20',6)}${L('M52 -104Q64 -90 56 -78','#fff6c8',3)}`;
const winde=()=>`${sch(70)}${R(-70,-100,12,100,holz,dk,2)}${R(58,-100,12,100,holz,dk,2)}${L('M-70 -92H70','#5a3418',4)}${R(-58,-84,116,40,'#a0703a',dk,3)}${L('M-40 -84V-44M-20 -84V-44M0 -84V-44M20 -84V-44M40 -84V-44','#6a4a28',3)}${L('M58 -64H90L96 -92','#4a4a52',5)}${C(96,-96,6,'#a0703e')}${L('M-20 -44V-14','#c8a868',5)}${R(-34,-14,28,16,'#a0703a',dk,2)}`;
const taubenhaus=()=>`${sch(24)}${R(-6,-100,12,100,'#7a5230',dk,2)}${R(-44,-180,88,84,'#e8d0a8','#5a3a1c',3)}${P('M-54 -180L0 -216L54 -180Z','#c0504a','#6a2a20',3)}${[[-22,-156],[22,-156],[-22,-122],[22,-122]].map(([x,y])=>C(x,y,9,'#3a2418')).join('')}${R(-34,-110,68,5,'#7a5230')}${E(-22,-122,9,6,'#fff','#9ab',1.5)}${E(30,-166,12,8,'#fff','#9ab',1.5)}${C(22,-160,6,'#fff','#9ab',1.5)}${P('M18 -160l-6 2l6 2Z',gold)}`;
const sonnenuhr=()=>`${sch(50)}${P('M-22 0L-14 -60H14L22 0Z','#a8a498','#4a4640',3)}${E(0,-64,56,16,'#c8c4b8','#4a4640',3)}${E(0,-64,44,11,'#e8e4d4','#6a665a',2)}${L('M0 -64V-50M-30 -64L-38 -58M30 -64L38 -58M-14 -72L-20 -78M14 -72L20 -78','#4a4640',2)}${P('M0 -64L-6 -64L0 -92Z','#3a3a40')}`;
const fernrohr=()=>`${sch(60)}${L('M0 -74L-34 0M0 -74L34 0M0 -74V0','#7a5230',6)}${C(0,-76,8,'#3a3a40')}${P('M-52 -92L-40 -106L42 -140L50 -124Z','#a0703a',dk,3)}${P('M38 -140L46 -158L60 -150L50 -124Z','#c89a40','#7a5a20',3)}${L('M-24 -102L-16 -116','#c89a40',5)}${C(-48,-100,7,'#4a4a52')}`;
const gemaelde=()=>`${R(-84,-58,168,116,'#7a4a28',dk,6)}${R(-74,-48,148,96,'url(#himmel)')}${P('M-74 30Q-30 6 0 20T74 10V48H-74Z','#8ab870')}${haus(-62,-6,26,36,'#e8d0b0','#c0504a')}${haus(-24,-12,30,40,'#f0d8a8','#4a7a9a')}${haus(20,-4,26,34,'#d8e0c0','#c0504a')}${R(52,-20,12,50,'#9a9080','#3a3630',1.5)}${P('M49 -20L58 -34L67 -20Z','#5a7ac8')}${C(-52,-32,8,'#fff6c8')}`;
const fahne=()=>`${sch(30)}${R(-5,-210,10,210,'#3a3a40')}${C(0,-214,7,gold)}${P('M0 -200L-6 -200L-6 -184L-52 -184L-68 -168L-52 -152L-6 -152L-6 -140L6 -140L6 -200Z','#4a4a52','#202028',2)}${P('M6 -180L58 -180L44 -166L58 -152L6 -152Z','#c0303a','#6a1a20',2)}${R(-24,-8,48,8,'#5a5a68','#3a3a48',2)}${L('M-18 -100l6 -4M16 -80l6 -4','#fff6c8',2)}`;
const sPl=(n,y)=>{let d='';const x0=500-(n-1)*11;for(let k=0;k<n;k++)d+=`<circle cx="${x0+k*22}" cy="${y}" r="8" fill="#2a1a08" stroke="#f2c14e" stroke-width="2"/>`;return`<rect x="${500-n*11-12}" y="${y-18}" width="${n*22+24}" height="36" rx="6" fill="#2a1a08" stroke="#f2c14e" stroke-width="2"/>${d}`;};
const TSTIL=`<style>.tuer .tb{transition:transform 1.8s ease-in-out,opacity 1.8s ease-in-out}.tuer.offen .pl{opacity:0}.tuer.offen #fl{transform:scaleX(.14)}.tuer.offen #fr{transform:scaleX(.14)}.tuer.offen #gi{transform:scaleY(.1);transition-delay:.8s}.tuer.offen #kl{transform:scaleY(.1)}.tuer.offen #ek{transform:scaleX(.14)}.tuer.offen #sl{transform:scaleX(.14);transition-delay:.8s}.tuer.offen #sr{transform:scaleX(.14);transition-delay:.8s}.tuer.offen #sg{transform:translateY(70px);opacity:0}.tuer.offen #lk{transform:scaleY(.1)}.tuer .ob{opacity:0}.tuer.offen .ob{opacity:1}</style>`;
function tuerTor(n){
let g='',h='';for(let k=0;k<6;k++)g+=`M${422+k*30} 190V470`;for(let k=0;k<5;k++)h+=`M410 ${222+k*50}H590`;
const fl=(x,o)=>R(x,190,90,280,holz,dk,4)+L(`M${x+30} 190V470M${x+60} 190V470`,'#5a3a18',3)+L(`M${x} 250H${x+90}M${x} 420H${x+90}`,'#3a3a40',9)+C(x+(o?78:12),330,7,'#3a3a40')+[0,1,2].map(k=>C(x+(o?12:78),250+k*85,3,'#9a9aa8')).join('');
return`${P('M366 470V230Q366 150 500 150Q634 150 634 230V470Z','#8a8478','#3a3630',5)}${L('M380 200Q500 130 620 200','#6a6458',4)}${R(410,190,180,280,'#ffd890')}${C(500,330,130,'url(#licht)')}${P('M410 410Q470 370 500 388T590 380V470H410Z','#b89868')}${haus(422,290,60,130,'#e8c898','#c0504a')}${haus(512,310,64,110,'#f0d8a8','#4a7a9a')}
   <g id="gi" class="tb" style="transform-origin:500px 190px">${L(g+h,'#3a3a40',6)}</g>
   <g id="fl" class="tb" style="transform-origin:410px 330px">${fl(410,0)}</g>
   <g id="fr" class="tb" style="transform-origin:590px 330px">${fl(500,1)}</g>
   <g class="tb pl">${sPl(n,330)}</g>`;
}
function tuerStand(n){
let a='';for(let k=0;k<6;k++)a+=P(`M${372+k*43} 150H${415+k*43}V190Q${393.5+k*43} 208 ${372+k*43} 190Z`,k%2?'#fff':'#d8403a','#7a2a20',2);
return`${R(410,190,180,250,'#ffe8b0')}${C(500,320,130,'url(#licht)')}${P('M410 440L470 380H530L590 440Z','#d8b888')}${haus(418,290,74,150,'#e8d0b0','#8a4a3a')}${haus(512,320,68,120,'#d8e0c0','#5a6a8a')}
   <g id="kl" class="tb" style="transform-origin:500px 190px">${R(410,190,180,250,'#9a6a3a',dk,4)}${L('M410 250H590M410 310H590M410 370H590','#6a4a28',3)}${R(420,200,160,40,'#e8d098','#5a3a1c',2)}${C(450,220,9,gold,'#a07010',2)}${C(480,220,9,gold,'#a07010',2)}${C(510,220,9,gold,'#a07010',2)}</g>
   ${R(396,440,208,30,'#a0703a',dk,3)}${C(430,432,10,'#e74c3c')}${C(452,434,9,'#7ad06a')}${C(560,432,10,'#e8a030')}${R(376,190,22,280,holz,dk,3)}${R(602,190,22,280,holz,dk,3)}${a}${R(372,146,256,6,dk)}
   <g class="tb pl">${sPl(n,330)}</g>`;
}
function tuerEsse(n){
let b='';for(let k=0;k<8;k++){b+=`M360 ${170+k*38}H640`;for(let j=0;j<7;j++)b+=`M${372+j*38+(k%2)*19} ${170+k*38}v38`;}
return`${R(472,20,56,70,'#6a5a58','#2a2220',3)}${P('M348 162L500 80L652 162Z','#5a4a48','#2a2220',4)}${P('M360 470V230Q360 150 500 150Q640 150 640 230V470Z','#8a5a4a','#3a2018',5)}${L(b,'rgba(40,20,10,.35)',2)}${R(410,190,180,280,'#14100e')}${P('M410 190H590L550 240V420L590 470H410L450 420V240Z','#2a201c')}${R(450,240,100,180,'#ffb860')}${C(500,330,140,'url(#licht)')}${[432,562,470,532].map((x,k)=>C(x,452+k%2*6,5,'#ff6a20')).join('')}
   <g id="ek" class="tb" style="transform-origin:410px 330px">${R(410,190,180,280,'#3a3a40','#16161a',4)}${L('M410 250H590M410 410H590','#2a2a30',10)}${[0,1,2,3].map(k=>C(424,208+k*80,4,'#8a8a98')+C(576,208+k*80,4,'#8a8a98')).join('')}${L('M424 200V460M576 200V460','#c04a20',2)}${C(560,330,9,'none','#a8a8b8',4)}</g>
   <g class="tb pl">${sPl(n,330)}</g>`;
}
function tuerRat(n){
const fl=(x,o)=>R(x,190,90,280,holz,dk,4)+R(x+8,200,74,110,'none','#5a3a18',4)+R(x+8,324,74,138,'none','#5a3a18',4)+C(x+(o?78:12),330,6,gold);
return`${P('M362 470V220Q362 136 500 136Q638 136 638 220V470Z','#a89a8a','#4a3a30',5)}${L('M376 220Q376 150 500 150Q624 150 624 220','#f2c14e',4)}${R(410,190,180,280,'#fff0c0')}${C(500,330,130,'url(#licht)')}${R(450,230,100,190,'#ffe8a0')}${P('M410 470L450 420H550L590 470Z','#c89a60')}${C(500,260,12,'#f2a030')}${L('M500 190V248','#5a3a1c',3)}
   <g id="sl" class="tb" style="transform-origin:410px 330px">${fl(410,0)}</g>
   <g id="sr" class="tb" style="transform-origin:590px 330px">${fl(500,1)}</g>
   <g id="sg" class="tb">${P('M500 300Q532 296 530 330Q534 366 500 360Q466 366 470 330Q468 296 500 300Z','#c0303a','#6a1a20',3)}${U('msglocke',486,314,28,'#f6c8c8')}${P('M488 358L480 392L496 380L500 396L504 380L520 392L512 358Z','#a0202a')}</g>
   <g class="tb pl">${sPl(n,430)}</g>`;
}
function tuerTurm(n){
let s='';for(let k=0;k<7;k++)s+=R(450-k*5,200+k*38,100+k*10,34,k%2?'#c89a60':'#b88a50','#5a3a1c',2)+L(`M${452-k*5} ${204+k*38}H${548+k*5}`,'#e8c890',2);
return`${R(370,150,260,320,'#5a3a1c','#2a1808',5)}${R(410,190,180,280,'#2a2a4a')}${R(410,190,180,70,'#ffd890')}${C(500,200,130,'url(#licht)')}${R(410,340,180,130,'#7a4a28',dk,3)}${L('M410 400H590M450 340V470M500 340V470M550 340V470','#5a3a18',3)}
   <g class="tb ob">${R(410,190,180,280,'#2a2a4a')}${R(410,190,180,60,'#ffd890')}${C(500,210,130,'url(#licht)')}${s}</g>
   <g id="lk" class="tb" style="transform-origin:500px 190px">${R(410,190,180,150,holz,dk,4)}${L('M440 190V340M470 190V340M500 190V340M530 190V340M560 190V340','#5a3a18',3)}${L('M410 215H590M410 315H590','#3a3a40',8)}${C(500,300,8,'none','#3a3a40',3)}</g>
   <g class="tb pl">${sPl(n,410)}</g>`;
}
function tuer(n,bereit,def){
const dx=((def&&def.tuerX)||500)-500,art=(def&&def.tuerArt)||'fallgitter';
const arten={fallgitter:[tuerTor,'Stadttor mit Fallgitter und Zahlenschloss'],klappe:[tuerStand,'Marktstand mit Klappe und Zahlenschloss'],esse:[tuerEsse,'Esse mit Rußklappe und Zahlenschloss'],siegel:[tuerRat,'Rathaustür mit Siegel und Zahlenschloss'],treppe:[tuerTurm,'Turmluke mit Treppe und Zahlenschloss']};
const a=arten[art]||arten.fallgitter;
return`${TSTIL}<g transform="translate(${dx} 0)"><g class="tuer${bereit?' bereit':''}" role="button" tabindex="0" aria-label="${a[1]}">${a[0](n)}</g></g>`;
}
SZENARIEN.mittelalterstadt={
name:"Die Mittelalterliche Stadt",
symbole:["msglocke","msmuenze","mshufeisen2","msfeder","mssiegel"],
symbolNamen:["Glocke","Münze","Hufeisen","Feder","Siegel"],
emblem:`<svg viewBox="0 0 120 90" width="120" height="90" aria-hidden="true"><rect x="8" y="48" width="104" height="34" fill="#a89e90" stroke="#4a4036" stroke-width="3"/>${[0,1,2,3,4].map(k=>`<rect x="${10+k*21}" y="40" width="12" height="10" fill="#a89e90" stroke="#4a4036" stroke-width="2"/>`).join('')}<rect x="44" y="14" width="32" height="68" fill="#b8ae9e" stroke="#4a4036" stroke-width="3"/><path d="M38 16L60 -2L82 16Z" fill="#c0504a" stroke="#6a2a20" stroke-width="3"/><path d="M52 82V62Q60 52 68 62V82Z" fill="#5a3a1c"/><use href="#sym-msglocke" x="48" y="24" width="24" height="24" color="#f2a81e"/></svg>`,
texte:{
einleitung:"Ihr besucht ein Stadtfest im Mittelalter. Überall duftet es nach Brot und Äpfeln. Da läutet die Abendglocke, und der freundliche Torwächter schließt alle Tore. Die Stadtschreiberin lächelt und ruft: Ich habe ein Rätselspiel für euch! Jeder Durchgang hat ein Zahlenschloss. Untersucht die Gegenstände in der Stadt. Hinter jeder gelösten Aufgabe verbirgt sich eine Ziffer. Wer alle Schlösser öffnet, kommt auf den Turm und läutet die Festglocke. Schafft ihr es?",
startKnopf:"In die Stadt gehen",
hinweisGeber:"Die Stadtschreiberin flüstert:",
richtig:"Richtig gelöst!",
falsch:["Das stimmt leider noch nicht. Versucht es noch einmal!","Die Stadtschreiberin schüttelt den Kopf … Prüft eure Antwort!","Fast! Lest die Aufgabe noch einmal ganz genau."],
schlossTitel:"Das Zahlenschloss am Durchgang",
schlossSymbol:"Über jedem Rad ist ein Zeichen eingeprägt. Stellt unter jedem Zeichen die Ziffer ein, die ihr dafür gefunden habt.",
schlossStelle:"Stellt jede gefundene Ziffer an der richtigen Stelle ein.",
schlossFalsch:"Das Schloss klickt – aber der Durchgang bleibt zu. Überprüft eure Ziffern!",
zeitUmTitel:"Die Nacht bricht an!",
zeitUm:"Eure Zeit ist abgelaufen. Aber gebt nicht auf – ihr dürft weiterspielen und die Festglocke trotzdem noch läuten!",
geschafft:"Ihr habt es geschafft!",
abschluss:"Geschafft! Ihr habt alle Rätsel zum Thema <b>{titel}</b> gelöst und die Festglocke geläutet. Die Stadtschreiberin ist stolz auf euch!"
},
texteDu:{
einleitung:"Du besuchst ein Stadtfest im Mittelalter. Überall duftet es nach Brot und Äpfeln. Da läutet die Abendglocke, und der freundliche Torwächter schließt alle Tore. Die Stadtschreiberin lächelt und ruft: Ich habe ein Rätselspiel für dich! Jeder Durchgang hat ein Zahlenschloss. Untersuche die Gegenstände in der Stadt. Hinter jeder gelösten Aufgabe verbirgt sich eine Ziffer. Wer alle Schlösser öffnet, kommt auf den Turm und läutet die Festglocke. Schaffst du es?",
falsch:["Das stimmt leider noch nicht. Versuche es noch einmal!","Die Stadtschreiberin schüttelt den Kopf … Prüfe deine Antwort!","Fast! Lies die Aufgabe noch einmal ganz genau."],
schlossSymbol:"Über jedem Rad ist ein Zeichen eingeprägt. Stelle unter jedem Zeichen die Ziffer ein, die du dafür gefunden hast.",
schlossStelle:"Stelle jede gefundene Ziffer an der richtigen Stelle ein.",
schlossFalsch:"Das Schloss klickt – aber der Durchgang bleibt zu. Überprüfe deine Ziffern!",
zeitUm:"Deine Zeit ist abgelaufen. Aber gib nicht auf – du darfst weiterspielen und die Festglocke trotzdem noch läuten!",
geschafft:"Du hast es geschafft!",
abschluss:"Geschafft! Du hast alle Rätsel zum Thema <b>{titel}</b> gelöst und die Festglocke geläutet. Die Stadtschreiberin ist stolz auf dich!"
},
einfach:{
name:"Die Mittelalterliche Stadt",
symbolNamen:["Glocke","Münze","Hufeisen","Feder","Siegel"],
texte:{
einleitung:"Ihr seid auf einem Stadtfest. Es ist früher als heute. Am Abend läutet die Glocke. Der Torwächter macht alle Tore zu. Die Stadtschreiberin sagt: Öffnet alle Zahlenschlösser. Dann dürft ihr auf den Turm. Dort läutet ihr die Festglocke. Für jede richtige Aufgabe bekommt ihr eine Zahl. Schafft ihr es?",
falsch:["Das stimmt noch nicht. Versucht es noch einmal!","Leider falsch. Schaut noch einmal genau hin!","Fast! Lest die Aufgabe noch einmal."],
schlossTitel:"Das Zahlenschloss am Durchgang",
schlossSymbol:"Über jedem Rad ist ein Zeichen. Stellt unter jedem Zeichen die passende Zahl ein.",
schlossStelle:"Stellt jede Zahl an die richtige Stelle.",
schlossFalsch:"Der Durchgang bleibt zu. Prüft eure Zahlen noch einmal!",
zeitUmTitel:"Die Nacht bricht an!",
zeitUm:"Die Zeit ist vorbei. Aber ihr dürft weiterspielen!",
abschluss:"Super! Ihr habt alle Aufgaben zum Thema <b>{titel}</b> gelöst und die Festglocke geläutet. Die Stadtschreiberin ist stolz auf euch!"
},
texteDu:{
einleitung:"Du bist auf einem Stadtfest. Es ist früher als heute. Am Abend läutet die Glocke. Der Torwächter macht alle Tore zu. Die Stadtschreiberin sagt: Öffne alle Zahlenschlösser. Dann darfst du auf den Turm. Dort läutest du die Festglocke. Für jede richtige Aufgabe bekommst du eine Zahl. Schaffst du es?",
falsch:["Das stimmt noch nicht. Versuche es noch einmal!","Leider falsch. Schau noch einmal genau hin!","Fast! Lies die Aufgabe noch einmal."],
schlossSymbol:"Über jedem Rad ist ein Zeichen. Stelle unter jedem Zeichen die passende Zahl ein.",
schlossStelle:"Stelle jede Zahl an die richtige Stelle.",
schlossFalsch:"Der Durchgang bleibt zu. Prüfe deine Zahlen noch einmal!",
zeitUm:"Die Zeit ist vorbei. Aber du darfst weiterspielen!",
geschafft:"Du hast es geschafft!",
abschluss:"Super! Du hast alle Aufgaben zum Thema <b>{titel}</b> gelöst und die Festglocke geläutet. Die Stadtschreiberin ist stolz auf dich!"
},
raeume:[
{titel:"Das Stadttor",intro:"Ihr steht vor dem großen Stadttor. Es ist Abend. Findet die Zahlen für das Tor!",introDu:"Du stehst vor dem großen Stadttor. Es ist Abend. Finde die Zahlen für das Tor!",
objekte:[{name:"Tor-Tafel",fund:"An der Tafel klebt:"},{name:"Stadt-Wappen",fund:"Am Wappen klebt:"},{name:"Wasser-Fass",fund:"Im Fass liegt:"},{name:"Wagen-Rad",fund:"Am Rad klebt:"},{name:"Holz-Bank",fund:"Auf der Bank liegt:"}],
infoObjekte:[{name:"Stadt-Plan",fund:"Am Plan klebt:"},{name:"Fackel",fund:"An der Fackel klebt:"},{name:"Ketten-Pfosten",fund:"An der Kette hängt:"}]},
{titel:"Der Marktplatz",intro:"Auf dem Markt ist viel los. Es gibt Obst, Brot und Stoffe. Ein Marktstand versperrt den Weg.",
objekte:[{name:"Waage",fund:"Unter der Waage liegt:"},{name:"Obst-Korb",fund:"Im Korb liegt:"},{name:"Preis-Tafel",fund:"An der Tafel klebt:"},{name:"Brunnen",fund:"Im Brunnen liegt:"},{name:"Münz-Truhe",fund:"In der Truhe liegt:"}],
infoObjekte:[{name:"Markt-Glocke",fund:"An der Glocke klebt:"},{name:"Stoff-Rollen",fund:"Bei den Stoffen liegt:"},{name:"Brot-Stand",fund:"Beim Brot liegt:"}]},
{titel:"Die Schmiede",intro:"In der Schmiede ist es warm. Das Feuer glüht rot. Die Klappe an der Esse ist noch zu.",
objekte:[{name:"Amboss",fund:"Am Amboss klebt:"},{name:"Blase-Balg",fund:"Am Balg klebt:"},{name:"Hufeisen-Wand",fund:"Am Hufeisen klebt:"},{name:"Wasser-Zuber",fund:"Im Zuber liegt:"},{name:"Werkzeug-Brett",fund:"Am Brett klebt:"}],
infoObjekte:[{name:"Zunft-Schild",fund:"Am Schild klebt:"},{name:"Kohle-Korb",fund:"Bei der Kohle liegt:"},{name:"Schleif-Stein",fund:"Am Stein klebt:"}]},
{titel:"Das Rathaus",intro:"Im Rathaus ist es schön ruhig. Hier arbeiten die Ratsleute. Auf der Tür klebt ein rotes Siegel.",
objekte:[{name:"Rats-Fahne",fund:"An der Fahne klebt:"},{name:"Schreib-Pult",fund:"Am Pult liegt:"},{name:"Stempel-Tisch",fund:"Am Stempel klebt:"},{name:"Wahl-Kasten",fund:"Im Kasten liegt:"},{name:"Kerzen-Ständer",fund:"An der Kerze klebt:"}],
infoObjekte:[{name:"Schrift-Rolle",fund:"An der Rolle klebt:"},{name:"Stadt-Buch",fund:"Im Buch liegt:"},{name:"Stand-Uhr",fund:"An der Uhr klebt:"}]},
{titel:"Der Glockenturm",intro:"Ihr seid ganz oben im Turm. Ihr seht die ganze Stadt. Öffnet die Luke und läutet die Glocke!",introDu:"Du bist ganz oben im Turm. Du siehst die ganze Stadt. Öffne die Luke und läute die Glocke!",
objekte:[{name:"Uhr-Werk",fund:"Am Uhrwerk klebt:"},{name:"Große Glocke",fund:"An der Glocke klebt:"},{name:"Seil-Winde",fund:"An der Winde klebt:"},{name:"Tauben-Haus",fund:"Im Taubenhaus liegt:"},{name:"Sonnen-Uhr",fund:"An der Uhr klebt:"}],
infoObjekte:[{name:"Stadt-Bild",fund:"Hinter dem Bild klebt:"},{name:"Fern-Rohr",fund:"Am Fernrohr klebt:"},{name:"Wind-Fahne",fund:"An der Fahne klebt:"}]}
]
},
welt:{w:1600,h:780},
raeume:[
{titel:"Das Stadttor",
intro:"Die Abendsonne scheint auf die hohe Stadtmauer. Hinter den Zinnen schauen die Fachwerkhäuser hervor. Das große Holztor mit dem Fallgitter ist zu. Findet die Ziffern, um es zu öffnen!",
introDu:"Die Abendsonne scheint auf die hohe Stadtmauer. Hinter den Zinnen schauen die Fachwerkhäuser hervor. Das große Holztor mit dem Fallgitter ist zu. Finde die Ziffern, um es zu öffnen!",
tuerX:1300,tuerArt:"fallgitter",
hintergrund:()=>`${defs('#9a8a6e','#6a5a46','#ffb060')}${R(0,0,1600,470,'url(#abM)')}${C(280,250,44,'#fff0b0')}${C(280,250,150,'url(#licht)')}${[[60,70],[420,40],[980,60],[1450,90]].map(([x,y])=>E(x,y,70,16,'rgba(255,255,255,.55)')).join('')}${[[140,50,110,140,'#e8c898','#c0504a'],[420,70,90,130,'#f0d8a8','#4a7a9a'],[620,40,120,160,'#d8c8a8','#c0504a'],[880,60,100,140,'#e8d0b0','#8a4a3a'],[1120,50,100,150,'#f0d8a8','#c0504a'],[1440,70,110,130,'#e8c898','#4a7a9a']].map(([x,y,w,h,f,r])=>haus(x,y,w,h,f,r)).join('')}${mauer(170,300,'#a89e90')}${[...Array(20)].map((_,k)=>R(k*84+10,138,48,34,'#a89e90','#4a4036',2)).join('')}${R(0,166,1600,8,'#8a8070','#4a4036',2)}${R(20,30,120,440,'#9a9080','#4a4036',4)}${P('M6 34L80 -34L154 34Z','#c0504a','#6a2a20',4)}${R(62,120,36,60,'#ffd890','#4a4036',3)}${[1500].map(x=>R(x,10,100,460,'#9a9080','#4a4036',4)+P(`M${x-14} 14L${x+50} -50L${x+114} 14Z`,'#5a7ac8','#2a3a7a',4)+R(x+32,110,36,60,'#ffd890','#4a4036',3)).join('')}${boden(0)}`,
objekte:[
{name:"Torwächter-Tafel",x:300,y:240,wand:true,by:-105,zeichne:tafelw,fund:"An der Tafel klebt:"},
{name:"Stadtwappen",x:700,y:250,wand:true,by:-78,zeichne:wappen1,fund:"Am Wappen klebt:"},
{name:"Wasserfass",x:150,boden:690,fuss:4,by:-100,zeichne:fass,fund:"Im Fass liegt:"},
{name:"Wagenrad",x:520,boden:700,fuss:4,by:-135,zeichne:rad,fund:"Am Wagenrad klebt:"},
{name:"Holzbank",x:850,boden:730,fuss:4,by:-100,zeichne:bank,fund:"Auf der Bank liegt:"}
],
infoObjekte:[{name:"Stadtplan",x:1000,y:250,wand:true,by:-70,zeichne:plan,fund:"Am Stadtplan klebt:"},{name:"Fackelpfosten",x:1000,boden:620,fuss:4,by:-240,zeichne:fackel,fund:"Am Pfosten klebt:"},{name:"Pfostenkette",x:1450,boden:740,fuss:4,by:-80,zeichne:kette,fund:"An der Kette hängt:"}]},
{titel:"Der Marktplatz",
intro:"Auf dem Marktplatz duftet es nach frischem Brot. Bunte Planen schmücken die Stände, und ein Brunnen plätschert. Ein Marktstand versperrt die Gasse. Findet die Ziffern für sein Schloss!",
introDu:"Auf dem Marktplatz duftet es nach frischem Brot. Bunte Planen schmücken die Stände, und ein Brunnen plätschert. Ein Marktstand versperrt die Gasse. Finde die Ziffern für sein Schloss!",
tuerX:500,tuerArt:"klappe",
hintergrund:()=>`${defs('#b0a490','#7a6e5c','#fff0c0')}${R(0,0,1600,470,'url(#himmel)')}${[[200,60],[700,40],[1300,70]].map(([x,y])=>E(x,y,80,18,'#fff')).join('')}${[[60,120,300,350,'#f0e0c0','#c0504a'],[400,200,160,270,'#e8d0b0','#5a7aa8'],[620,150,200,320,'#f4e4c4','#8a4a3a'],[900,110,300,360,'#e8d8b8','#c0504a'],[1230,170,170,300,'#f0d8a8','#4a7a9a'],[1420,130,180,340,'#e8d0b0','#c0504a']].map(([x,y,w,h,f,r])=>haus(x,y,w,h,f,r)).join('')}${L('M0 60Q200 110 400 60T800 60T1200 60T1600 60','#5a3a24',3)}${[...Array(16)].map((_,k)=>P(`M${k*100+10} ${70+(k%2)*8}h30l-15 30Z`,['#d8403a','#f2c14e','#2e6ac8','#fff'][k%4],'#555',1)).join('')}${[[700,'#2e9ac8'],[1320,'#d8403a']].map(([x,c])=>R(x,340,150,130,'#e8d098','#5a3a1c',3)+[0,1,2,3,4].map(k=>P(`M${x+k*30} 330H${x+k*30+30}V350Q${x+k*30+15} 366 ${x+k*30} 350Z`,k%2?'#fff':c,'#444',2)).join('')+R(x-4,326,158,8,'#5a3a1c')).join('')}${boden(1)}`,
objekte:[
{name:"Marktwaage",x:750,boden:650,fuss:4,by:-160,zeichne:waage,fund:"Unter der Waage liegt:"},
{name:"Obstkorb",x:150,boden:740,fuss:4,by:-95,zeichne:korb,fund:"Im Obstkorb liegt:"},
{name:"Preisschild-Tafel",x:220,y:250,wand:true,by:-80,zeichne:preis,fund:"An der Tafel klebt:"},
{name:"Marktbrunnen",x:1250,boden:700,fuss:4,by:-190,zeichne:brunnen,fund:"Im Brunnen liegt:"},
{name:"Münztruhe",x:1450,boden:600,fuss:4,by:-125,zeichne:truhe,fund:"In der Truhe liegt:"}
],
infoObjekte:[{name:"Marktglocke",x:1050,y:250,wand:true,by:-85,zeichne:markglocke,fund:"An der Glocke klebt:"},{name:"Tuchballen",x:330,boden:640,fuss:4,by:-78,zeichne:tuch,fund:"Zwischen den Tüchern liegt:"},{name:"Brotstand",x:950,boden:740,fuss:4,by:-165,zeichne:brotstand,fund:"Beim Brot liegt:"}]},
{titel:"Die Schmiede",
intro:"In der Schmiede glüht das Feuer rot, und das dunkle Gebälk knarrt leise. Die Rußklappe an der großen Esse ist verschlossen. Findet die Ziffern, um sie zu öffnen!",
introDu:"In der Schmiede glüht das Feuer rot, und das dunkle Gebälk knarrt leise. Die Rußklappe an der großen Esse ist verschlossen. Finde die Ziffern, um sie zu öffnen!",
tuerX:900,tuerArt:"esse",
hintergrund:()=>`${defs('#5a4a40','#241a14','#ff7a30')}${R(0,0,1600,470,'#3a2e28')}${mauer(240,230,'#5e4c44')}${[...Array(11)].map((_,k)=>R(k*150,0,150,26,'#2a1a10','#14100a',2)).join('')}${[20,460,1130,1560].map(x=>R(x,0,34,470,'#2a1a10','#14100a',3)).join('')}${R(0,226,1600,16,'#2a1a10')}${[[300,120],[1250,130]].map(([x,y])=>R(x-34,y-28,68,56,'#14202a','#2a1a10',6)+C(x,y,8,'#ffe8a0')).join('')}${C(900,360,560,'url(#licht)')}${C(300,470,200,'url(#licht)')}${boden(3)}${E(900,740,300,40,'rgba(255,90,20,.18)')}`,
objekte:[
{name:"Amboss",x:700,boden:680,fuss:4,by:-135,zeichne:amboss,fund:"Am Amboss klebt:"},
{name:"Blasebalg",x:1100,boden:640,fuss:4,by:-165,zeichne:balg,fund:"Am Blasebalg klebt:"},
{name:"Hufeisenwand",x:250,y:250,wand:true,by:-75,zeichne:hufw,fund:"Am Hufeisen klebt:"},
{name:"Wasserzuber",x:150,boden:740,fuss:4,by:-125,zeichne:zuber,fund:"Im Zuber liegt:"},
{name:"Werkzeugbrett",x:600,y:250,wand:true,by:-75,zeichne:werkz,fund:"Am Brett klebt:"}
],
infoObjekte:[{name:"Zunftzeichen-Tafel",x:1300,y:240,wand:true,by:-105,zeichne:zunft,fund:"Am Schild klebt:"},{name:"Kohlekorb",x:1450,boden:720,fuss:4,by:-90,zeichne:kohle,fund:"Bei der Kohle liegt:"},{name:"Schleifstein",x:420,boden:730,fuss:4,by:-112,zeichne:schleif,fund:"Am Schleifstein klebt:"}]},
{titel:"Das Rathaus",
intro:"Im Rathaus ist es feierlich still. Warmes Kerzenlicht fällt auf die hohe Holzhalle, und an den Wänden hängen die Fahnen der Stadt. Auf der Doppeltür klebt ein großes rotes Siegel. Findet die Ziffern, um die Tür zu öffnen!",
introDu:"Im Rathaus ist es feierlich still. Warmes Kerzenlicht fällt auf die hohe Holzhalle, und an den Wänden hängen die Fahnen der Stadt. Auf der Doppeltür klebt ein großes rotes Siegel. Finde die Ziffern, um die Tür zu öffnen!",
tuerX:400,tuerArt:"siegel",
hintergrund:()=>`${defs('#9a6a3a','#4a2a14','#ffd890')}${R(0,0,1600,470,'#7a4a28')}${[...Array(16)].map((_,k)=>R(k*100,40,100,430,k%2?'#744426':'#7e4e2c','#5a3418',2)).join('')}${R(0,300,1600,170,'#5a3418')}${[...Array(14)].map((_,k)=>R(k*116+14,316,88,140,'none','#3a2410',4)).join('')}${R(0,296,1600,10,'#3a2410')}${R(0,0,1600,40,'#3a2410')}${[150,1300,1480].map(x=>P(`M${x-50} 280V120Q${x-50} 60 ${x} 60Q${x+50} 60 ${x+50} 120V280Z`,'#f0c070','#3a2410',6)+L(`M${x} 60V280M${x-50} 160H${x+50}`,'#3a2410',4)+R(x-44,124,42,34,'#c0303a')+R(x+2,160,42,34,'#2e6ac8')).join('')}${[700,1250].map(x=>L(`M${x} 0V70`,'#3a2410',3)+C(x,70,100,'url(#licht)')+E(x,76,50,10,'#a07a30','#5a4010',3)+[-36,0,36].map(d=>R(x+d-5,50,10,26,'#fff6e0','#a89878',1.5)+P(`M${x+d} 38Q${x+d-6} 48 ${x+d} 52Q${x+d+6} 48 ${x+d} 38Z`,'#ffb030')).join('')).join('')}${boden(2)}${P('M600 560H1500L1560 760H540Z','#8a2a2a','#5a1818',4)}${P('M640 580H1460L1500 740H590Z','none','#f2c14e',3)}`,
objekte:[
{name:"Ratsbanner",x:700,y:250,wand:true,by:-95,zeichne:banner,fund:"Am Banner klebt:"},
{name:"Schreibpult mit Feder",x:900,boden:700,fuss:4,by:-135,zeichne:pult,fund:"Auf dem Pult liegt:"},
{name:"Stempeltisch",x:1350,boden:700,fuss:4,by:-118,zeichne:stempel,fund:"Beim Stempel liegt:"},
{name:"Wahlurne",x:650,boden:740,fuss:4,by:-115,zeichne:urne,fund:"In der Urne liegt:"},
{name:"Kerzenleuchter",x:1480,boden:600,fuss:4,by:-240,zeichne:leuchter,fund:"Am Leuchter klebt:"}
],
infoObjekte:[{name:"Urkunde",x:1050,y:250,wand:true,by:-80,zeichne:urkunde,fund:"An der Urkunde klebt:"},{name:"Chronik auf dem Ständer",x:1150,boden:620,fuss:4,by:-160,zeichne:chronik,fund:"In der Chronik liegt:"},{name:"Standuhr",x:150,boden:740,fuss:4,by:-255,zeichne:standuhr,fund:"An der Standuhr klebt:"}]},
{titel:"Der Glockenturm",
intro:"Ihr seid ganz oben im Glockenturm! Der Abendhimmel glüht, und tief unten liegen die Dächer der Stadt. Eine Luke in der Decke führt zur Festglocke. Findet die Ziffern für das letzte Schloss!",
introDu:"Du bist ganz oben im Glockenturm! Der Abendhimmel glüht, und tief unten liegen die Dächer der Stadt. Eine Luke in der Decke führt zur Festglocke. Finde die Ziffern für das letzte Schloss!",
tuerX:1000,tuerArt:"treppe",
hintergrund:()=>`${defs('#8a6a44','#4a3220','#ffb870')}<linearGradient id="abN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3a8a"/><stop offset=".55" stop-color="#e8707a"/><stop offset="1" stop-color="#ffc888"/></linearGradient>${R(0,0,1600,470,'url(#abN)')}${[[100,40],[300,90],[800,50],[1100,80],[1400,40]].map(([x,y])=>C(x,y,2,'#fff')).join('')}${C(600,300,64,'#ffe0a0')}${C(600,300,200,'url(#licht)')}${P('M0 380Q300 330 600 370T1200 340T1600 370V470H0Z','#7a5a8a')}${[[0,340,90,130,'#6a4a5a'],[100,370,70,100,'#5a3a4a'],[180,330,100,140,'#6a4a5a'],[300,360,80,110,'#5a3a4a'],[400,340,90,130,'#6a4a5a'],[500,380,70,90,'#5a3a4a'],[580,350,110,120,'#6a4a5a'],[700,370,80,100,'#5a3a4a'],[1160,350,100,120,'#6a4a5a'],[1270,330,90,140,'#5a3a4a'],[1370,360,80,110,'#6a4a5a'],[1460,340,100,130,'#5a3a4a']].map(([x,y,w,h,f])=>haus(x,y,w,h,f,'#8a3a3a')).join('')}<path d="M0 0H1600V470H0Z M490 470V190Q490 120 600 120Q710 120 710 190V470Z M1170 470V200Q1170 140 1250 140Q1330 140 1330 200V470Z" fill="#7a5230" fill-rule="evenodd" stroke="#3a2410" stroke-width="5"/>${[...Array(26)].map((_,k)=>L(`M${k*62+30} 0V470`,'rgba(0,0,0,.22)',2)).join('')}${R(0,0,1600,34,'#3a2410')}${R(0,0,34,470,'#3a2410')}${R(1566,0,34,470,'#3a2410')}${R(480,420,240,16,'#8a6238',dk,3)}${R(1160,420,180,16,'#8a6238',dk,3)}${[500,600,700,1180,1250,1320].map(x=>R(x-5,436,10,34,'#6a4a28')).join('')}${boden(2)}`,
objekte:[
{name:"Turmuhr-Mechanik",x:220,y:240,wand:true,by:-90,zeichne:werk,fund:"Am Uhrwerk klebt:"},
{name:"Festglocke",x:450,boden:690,fuss:4,by:-240,zeichne:glocke,fund:"An der Glocke klebt:"},
{name:"Seilwinde",x:1300,boden:700,fuss:4,by:-115,zeichne:winde,fund:"An der Winde klebt:"},
{name:"Taubenschlag",x:1180,boden:610,fuss:4,by:-230,zeichne:taubenhaus,fund:"Im Taubenschlag liegt:"},
{name:"Sonnenuhr",x:150,boden:740,fuss:4,by:-105,zeichne:sonnenuhr,fund:"An der Sonnenuhr klebt:"}
],
infoObjekte:[{name:"Gemälde der Stadt",x:1450,y:250,wand:true,by:-75,zeichne:gemaelde,fund:"Hinter dem Gemälde klebt:"},{name:"Fernrohr",x:850,boden:740,fuss:4,by:-165,zeichne:fernrohr,fund:"Am Fernrohr klebt:"},{name:"Wetterfahne",x:700,boden:680,fuss:4,by:-240,zeichne:fahne,fund:"An der Wetterfahne klebt:"}]}
],
tuer,
vignette:`<rect width="1000" height="600" fill="url(#vig)" pointer-events="none"/>`,
ausgang:()=>{
const taube=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})">${P('M0 0Q-14 -16 -28 -8Q-14 -2 0 4Q14 -2 28 -8Q14 -16 0 0Z','#fff','#9ab0c8',1.5)}${E(0,2,9,5,'#fff','#9ab0c8',1.5)}${C(10,-2,3.5,'#fff','#9ab0c8',1.5)}</g>`;
return`<defs><linearGradient id="himmelA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2a6a"/><stop offset=".6" stop-color="#d86a8a"/><stop offset="1" stop-color="#ffc070"/></linearGradient></defs>
   <rect width="1000" height="600" fill="url(#himmelA)"/>${[[120,60],[300,100],[430,40],[620,80],[780,40],[900,110]].map(([x,y])=>C(x,y,3,'#fff6c8')).join('')}
   ${[[0,330,110,150,'#8a6a8a','#c0504a'],[120,350,90,130,'#7a5a7a','#4a7a9a'],[230,320,100,160,'#8a6a8a','#c0504a'],[680,330,100,150,'#7a5a7a','#c0504a'],[790,350,90,130,'#8a6a8a','#4a7a9a'],[890,320,110,160,'#7a5a7a','#c0504a']].map(([x,y,w,h,f,r])=>haus(x,y,w,h,f,r)).join('')}
   <path d="M0 470H1000V600H0Z" fill="#6a5a6a"/><path d="M0 410Q250 470 500 420T1000 410" fill="none" stroke="#333" stroke-width="3"/>${[...Array(15)].map((_,k)=>C(k*70+20,422+Math.sin(k*1.3)*20,7,['#ffd060','#f08ac0','#7ab8f0','#7ad06a'][k%4])).join('')}
   <path d="M260 330V440M740 330V440" stroke="#5a3a1c" stroke-width="5"/>${[[260,330,'#c0303a'],[740,330,'#2e6ac8']].map(([x,y,c])=>P(`M${x} ${y}H${x+36}V${y+64}L${x+18} ${y+48}L${x} ${y+64}Z`,c,'#222',2)).join('')}
   <g transform="translate(300 520)">${R(-60,-30,120,20,'#a0703e','#4a2a10',3)}${R(-50,-10,10,30,'#7a5230')}${R(40,-10,10,30,'#7a5230')}${C(-30,-42,10,'#f6d84a')}${C(0,-42,10,'#e8507a')}${C(30,-42,10,'#7ad06a')}</g>
   <g transform="translate(700 520)">${C(0,-60,40,'url(#licht)')}${R(-3,-90,6,90,'#3a3a40')}${R(-14,-60,28,40,'rgba(255,220,130,.7)','#3a3a40',3)}${E(0,-40,5,9,'#ffd060')}</g>
   ${taube(380,200,1.2)}${taube(560,150,1)}${taube(660,240,.8)}${taube(250,260,.8)}
   <path d="M0 0H1000V600H0Z M200 600V230Q200 130 500 130Q800 130 800 230V600Z" fill="#7a6a5a" fill-rule="evenodd"/><path d="M200 600V230Q200 130 500 130Q800 130 800 230V600" stroke="#3a2a1a" stroke-width="18" fill="none"/>${U('msglocke',464,48,72,gold)}${L('M440 90Q420 80 424 62M560 90Q580 80 576 62','#f2c14e',5)}`;
}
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
   DIE MITTELALTERLICHE STADT in 3D: gemeinsame Bausteine für alle fünf Räume und das Schlussbild.
   Je Raum eine Datei mittelalterstadt-raum<n>.js, die sich in RAEUME3D.mittelalterstadt[n-1] einträgt.
   Global aus helfer3d.js: box, ball, walze, kegel, rohr, ring, strich, gruppe, teil, verschmelze, bild, schein, leuchtBild, mat, basis, GEO, V,
   zufall, textSprite, laeufer, katze, maeuschen, flacker, ausgang.
   Grundlage: Bausteine des Märchenbuchs (hier im Objekt MS), dazu Steinmauer, Fackel, Fachwerkhaus, Zinnenmauer.
   Kindgerecht: keine Waffen (Torwache ohne Speer, Schmiede nur mit Werkzeug), kein Fleisch, keine religiösen Zeichen als Deko.
   =================================================================== */
RAEUME3D.mittelalterstadt = [];
(function(){
/* Zwei neue Gegenstände je Raum (Nummer 9 und 10), damit bis zu 5 Rätsel mit je einer Wissenskarte gehen.
   [Name, Fundtext, leichter Name, leichter Fundtext] */
const NEU=[
  [['Meilenstein','Am Meilenstein klebt:','Stein am Weg','Am Stein klebt:'],['Gänsegatter','Am Gänsegatter hängt:','Zaun mit Gänsen','Am Zaun hängt:']],
  [['Käsestand','Am Käsestand hängt:','Stand mit Käse','Am Stand hängt:'],['Puppenbühne','An der Puppenbühne hängt:','Bühne mit Puppen','An der Bühne hängt:']],
  [['Werkbank mit Schraubstock','An der Werkbank hängt:','Werk-Bank','An der Bank hängt:'],['Pferd am Beschlagplatz','Am Halfter des Pferdes hängt:','Pferd','Am Pferd hängt:']],
  [['Wandteppich','Am Wandteppich steckt:','Teppich an der Wand','Am Teppich steckt:'],['Kachelofen','Am Kachelofen klebt:','Ofen','Am Ofen klebt:']],
  [['Türmerhorn','Am Türmerhorn hängt:','Horn','Am Horn hängt:'],['Signal-Laterne','An der Signal-Laterne hängt:','Laterne','An der Laterne hängt:']]
];
const SZ3=SZENARIEN.mittelalterstadt;
/* In 3D steht die Festglocke schon im Turmzimmer; die Luke liegt oben an der Leiter */
const R5=SZ3.raeume[4]; ['intro','introDu'].forEach(f=>{ if(R5[f]) R5[f]=R5[f].split('Eine Luke in der Decke führt zur Festglocke.').join('Eine Leiter führt hinauf zur Luke.'); });
NEU.forEach((paar,r)=>paar.forEach(n=>{ SZ3.raeume[r].infoObjekte.push({ name:n[0], fund:n[1] }); if(SZ3.einfach) SZ3.einfach.raeume[r].infoObjekte.push({ name:n[2], fund:n[3] }); }));
})();

const MS = (function(){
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
/* ---------- Menschen ---------- */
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
}

/* ---------- Mittelalter ---------- */
const EISEN=0x3a3d44, FACHWERK=0x4a2c16, LEHM=0xf0e2c0, LEHM2=0xe8d0a0, ZIEGELDACH=0xa8442a, SCHIEFER=0x4a5060, SANDSTEIN=0xcdb48a, STROH=0xd9b455, BANNERROT=0xb02a2a, BANNERBLAU=0x2a4a9a, ABENDROT=0xf08a4a, GLUT=0xff6a20;
/* Mauerwerk aus Quadern (Stadtmauer, Turm, Schmiede). grund = Helligkeit 0-255, hell = Streuung; warm = true färbt sandsteinartig */
function steinBild(grund,hell,warm){
  return bild(512,512,(g)=>{
    g.fillStyle='#2c2a2b'; g.fillRect(0,0,512,512);
    for(let r=0;r<8;r++){ let x=(r%2)*-48;
      while(x<512){ const w=96+((r*7+Math.floor(x/96)*3)%3)*16; const h=grund+Math.floor(zufall()*hell);
        const mal=xx=>{ g.fillStyle=warm?'rgb('+(h+18)+','+(h+4)+','+(h-16)+')':'rgb('+h+','+(h+2)+','+(h+10)+')'; g.fillRect(xx+3,r*64+3,w-6,58);
          g.fillStyle='rgba(255,255,255,.09)'; g.fillRect(xx+3,r*64+3,w-6,7); g.fillStyle='rgba(0,0,0,.2)'; g.fillRect(xx+3,r*64+52,w-6,9);
          for(let k=0;k<22;k++){ g.fillStyle=k%2?'rgba(0,0,0,.14)':'rgba(255,255,255,.08)'; g.fillRect(xx+8+((k*37)%(w-18)),r*64+8+((k*23)%44),4,3); } };
        mal(x); if(x<0) mal(x+512); x+=w; } }
  });
}
/* Wandfackel mit flackernder Flamme (nur Leuchten), Halter an der Wand bei (x,y,z), nachVorn = Drehung um y (0: Blick nach +z) */
function fackel(par,k,x,y,z,nachVorn){
  const g=gruppe(par,x,y,z); g.rotation.y=nachVorn||0; g.userData.lebendig=true;
  box(g,.3,.5,.1,EISEN,0,-.15,.02);
  strich(g,[0,-.35,.05],[0,.25,.34],.07,HOLZ2);
  walze(g,.14,.18,EISEN,0,.32,.37);
  const f1=kegel(g,.17,.55,basis(0xff8a1e),0,.65,.37), f2=kegel(g,.09,.36,basis(0xffe066),0,.58,.4);
  f1.castShadow=f2.castShadow=false;
  const s=schein(g,'rgba(255,170,70,.75)',0,.65,.45,2.2);
  if(k) k.anim.push(t=>{ const a=1+Math.sin(t*13+x)*.12+Math.sin(t*7.3+x*3)*.1; f1.scale.y=.55*a; f2.scale.y=.36*(2-a); s.scale.set(2.2*a,2.2*a,1); });
  return g;
}
/* Fachwerkhaus (Hintergrund), Fuß bei y=0, Vorderseite +z. b Breite, h Höhe bis Traufe, farbe Gefach, dach Ziegelfarbe,
   licht = true: einige Fenster leuchten warm (Abend). Obergeschoss kragt vor. Hindernis selbst setzen (Tiefe etwa 4.6). */
function fachwerkhaus(par,x,z,b,h,farbe,dach,dreh,licht){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh||0; const t=4, c=farbe===undefined?LEHM:farbe, d=dach===undefined?ZIEGELDACH:dach, F=FACHWERK;
  const eg=Math.min(2.8,h*.45);
  box(g,b,eg,t,SANDSTEIN,0,eg/2,0);
  box(g,b+.4,h-eg,t+.4,c,0,eg+(h-eg)/2,.2);
  box(g,b+.5,.18,.12,F,0,eg+.09,t/2+.42); box(g,b+.5,.18,.12,F,0,h-.09,t/2+.42);
  const n=Math.max(2,Math.round(b/1.6));
  for(let i=0;i<=n;i++){ const px=-b/2-.2+i*(b+.4)/n; box(g,.16,h-eg,.12,F,px,eg+(h-eg)/2,t/2+.42); }
  for(let i=0;i<n;i++){ const x1=-b/2-.2+i*(b+.4)/n, x2=x1+(b+.4)/n, ym=eg+(h-eg)*.2;
    strich(g,[x1+.1,eg+.2,t/2+.43],[x1+.5,ym+.3,t/2+.43],.05,F); strich(g,[x2-.1,eg+.2,t/2+.43],[x2-.5,ym+.3,t/2+.43],.05,F); }
  for(let i=0;i<n;i++){ const px=-b/2-.2+(i+.5)*(b+.4)/n, py=eg+(h-eg)*.6; box(g,.66,.76,.06,licht&&i%2?mat(0xffd880,{emissive:0xc89030}):0x3a4a5a,px,py,t/2+.44); box(g,.06,.76,.08,F,px,py,t/2+.46); box(g,.8,.08,.14,F,px,py-.42,t/2+.47); }
  box(g,1,1.9,.1,HOLZ2,-b*.22,.95,t/2+.05); ball(g,.05,EISEN,-b*.22+.35,.95,t/2+.12);
  box(g,1.2,.9,.08,licht?mat(0xffd070,{emissive:0xa07020}):0x3a4a5a,b*.2,1.4,t/2+.05); box(g,1.4,.1,.5,HOLZ,b*.2,.9,t/2+.25);
  const s=b*.75, w=Math.atan2(s,b/2+.3), l=Math.hypot(s,b/2+.3);
  for(let i=0;i<6;i++){ const u=(i+.5)/6; box(g,(b+.4)*(1-u),s/6+.02,.3,c,0,h+u*s,t/2+.3); }
  [-1,1].forEach(v=>{ box(g,l+.4,.22,t+1.2,d,v*(b/4+.08),h+s/2+.05,.2).rotation.z=-v*w; });
  verschmelze(g); return g;
}
/* gerade Mauer mit Zinnen (Blick nach +z), Fuß bei y=0, Mitte bei (x,z). tex = steinBild(...). Hindernis selbst setzen. */
function zinnenmauer(par,tex,x,z,b,h,d,dreh){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh||0; const t=d||1.4;
  mauer(g,tex,b,h,t,0,h/2,0);
  const n=Math.max(3,Math.round(b/1.4)|1);
  for(let i=0;i<n;i+=2) mauer(g,tex,b/n,.9,t,-b/2+(i+.5)*b/n,h+.45,0);
  return g;
}
/* Farben der Zeitreise (bleiben verfügbar) und des Märchenbuchs */
const FELL=0xb88a5a, FELL2=0x8a5e34, HOEHLE=0x7a6a5a, HOEHLE2=0x5a4c40, MARMOR=0xf0ece4, MARMOR2=0xd0c8b8, TERRAKOTTA=0xc0663a, MEER=0x2a8ac8, PERGAMENT=0xf0e0b8, TINTE=0x2a2a4a, ZAHNKUPFER=0xc0763a, MESSING=0xd8aa40, NEONBLAU=0x4ad0ff, NEONVIOLETT=0xb06aff;
const WOLKE=0xf6f8ff, WOLKE2=0xdce4f4, PASTELLBLAU=0xbcd8f4, ROSENROT=0xd8345a, ROSEGOLD=0xe8b4a0, SAMT=0x8a1a3a, SAMTBLAU=0x2a3a8a, ELFENBEIN=0xfff6e0, KUERBIS=0xf08a24, SPIEGEL=0xcfe0ec;
return { HOLZ, HOLZ2, HOLZ3, HELLHOLZ, LAUB, LAUB2, LAUB3, TANNE, TANNE2, RINDE, STEIN, STEIN2, ROT, GRUEN, DUNKELGRUEN, BLAU, HELLBLAU, DUNKELBLAU, GELB, NEON, ORANGE, BRAUN, PAPPE, CREME, WEISS, SCHWARZ, GOLD, METALL, METALL2, DUNKEL, HAUT, HAUT2,
  MINT, TUERKIS, ROSA, LILA, HIMMEL, GLAS, FELL, FELL2, HOEHLE, HOEHLE2, MARMOR, MARMOR2, TERRAKOTTA, MEER, PERGAMENT, TINTE, ZAHNKUPFER, MESSING, NEONBLAU, NEONVIOLETT, WOLKE, WOLKE2, PASTELLBLAU, ROSENROT, ROSEGOLD, SAMT, SAMTBLAU, ELFENBEIN, KUERBIS, SPIEGEL,
  dielenBild, bretterBild, pflasterBild, kornBild, fliesenBild, ziegelBild, putzBild, tafel, mauer, huelle, zahlenschloss, viele, sparsam, tanne, laubbaum, busch, farn, stein, wiesenschmuck, vogel, falter, freiluft, mensch, person, kind,
  regal, karton, haus, lampe, topfblume,
  EISEN, FACHWERK, LEHM, LEHM2, ZIEGELDACH, SCHIEFER, SANDSTEIN, STROH, BANNERROT, BANNERBLAU, ABENDROT, GLUT, steinBild, fackel, fachwerkhaus, zinnenmauer };
})();

/* Raum 1: Das Stadttor (2D-Raum 1, tuerX 1300, Fallgitter). Draußen vor der Stadt am Abend: warmes, tiefes Sonnenlicht, Himmel mit Abendrot.
   Hinten quer die hohe Stadtmauer mit Zinnen, leicht rechts der Mitte das mächtige Torhaus mit zwei Türmen (spitze Schieferdächer, Fähnchen).
   Hinter den Zinnen schauen Fachwerkhäuser hervor, einige Fenster leuchten. Vor dem Tor Pflaster, dann ein Erdweg; sonst Wiese mit Blumen,
   an den Seiten Bäume, Büsche, Felsen, ein Heuhaufen und ein Holzstapel. In der Ferne Hügel und eine Windmühle.
   Leben: drei Gänse im Gatter (watscheln und picken), Tauben auf dem Weg und auf der Mauer, ein Vogel kreist, eine Katze streift vorn umher,
   Fackeln flackern; die Torwächterin (ohne Waffe, mit Laterne) steht links neben dem Torhaus, ein Junge schaut den Gänsen zu.
   Gegenstände 1 bis 8 wie im 2D-Szenario, 9 (Meilenstein) und 10 (Gänsegatter) sind neu.
   Ausgang: das große Holztor im Torhaus mit Fallgitter. Beim Öffnen fährt das Fallgitter hoch, dann schwingen die Torflügel nach innen auf;
   dahinter liegt die Gasse der Stadt mit Fachwerkhäusern. Das Zahlenschloss sitzt rechts neben dem Tor am rechten Turm. */
RAEUME3D.mittelalterstadt[0] = (function(){
const { HOLZ, HOLZ2, HOLZ3, HELLHOLZ, LAUB, LAUB2, LAUB3, RINDE, STEIN, STEIN2, ROT, BLAU, GELB, ORANGE, WEISS, SCHWARZ, GOLD, DUNKEL,
  EISEN, FACHWERK, LEHM, LEHM2, ZIEGELDACH, SCHIEFER, SANDSTEIN, STROH, BANNERROT, BANNERBLAU } = MS;
const B=36, T=27;
const GX=2.5;                 /* Mitte des Tors */
const GV=-12.0;               /* Vorderseite des Torhauses */
const TV=-11.6;               /* Vorderseite der Türme */
const TZ=-13.8;               /* Mitte der Türme und des Torhauses */
const MZ=-14.2, MH=6.2;       /* Stadtmauer: Mitte und Höhe */
const STEINFARBE=0xb4a48c, STEINDUNKEL=0x8a7c68, WASSER=0x3a7ab8;

const lebt=(par,x,y,z)=>{ const g=gruppe(par,x,y,z); g.userData.lebendig=true; return g; };
/* Bildfläche mit Licht, Blick nach +z */
const flaeche=(par,tex,w,h,x,y,z,durch)=>{ const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshLambertMaterial(durch?{map:tex,transparent:true,alphaTest:.4}:{map:tex})); m.position.set(x,y,z); m.receiveShadow=true; par.add(m); return m; };
/* Bodenstreifen mit wiederholtem Bild */
function streifen(par,tex,x1,x2,z1,z2,y,wdh){
  const t=tex.clone(); t.needsUpdate=true; t.wrapS=t.wrapT=THREE.RepeatWrapping; t.repeat.set((x2-x1)/wdh,(z2-z1)/wdh);
  const m=new THREE.Mesh(new THREE.PlaneGeometry(x2-x1,z2-z1),new THREE.MeshLambertMaterial({map:t})); m.rotation.x=-Math.PI/2; m.position.set((x1+x2)/2,y,(z1+z2)/2); m.receiveShadow=true; par.add(m); return m;
}
/* Alle einfarbigen, festen Teile einer Deko-Gruppe zu einem Körper mit Eckfarben zusammenfassen (wenige Zeichenaufrufe) */
function backe(gr){
  gr.updateMatrixWorld(true);
  const inv=new THREE.Matrix4().copy(gr.matrixWorld).invert(), toepfe=new Map(), weg=[];
  gr.traverse(m=>{ if(!m.isMesh || m.isInstancedMesh) return; const s=m.material;
    if(!s.visible || s.transparent || s.map || !s.isMeshLambertMaterial || (s.emissive && s.emissive.getHex && s.emissive.getHex())) return;
    for(let p=m; p && p!==gr; p=p.parent) if(p.userData && p.userData.lebendig) return;
    if(!toepfe.has(s.side)) toepfe.set(s.side,[]); toepfe.get(s.side).push(m); weg.push(m); });
  toepfe.forEach((liste,seite)=>{
    const P=[], N=[], F=[]; let schatten=false;
    liste.forEach(m=>{ const q=m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone(); q.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv,m.matrixWorld));
      const p=q.attributes.position.array, n=q.attributes.normal.array, c=m.material.color;
      for(let i=0;i<p.length;i+=3){ P.push(p[i],p[i+1],p[i+2]); N.push(n[i],n[i+1],n[i+2]); F.push(c.r,c.g,c.b); }
      if(m.castShadow) schatten=true; q.dispose(); });
    const geo=new THREE.BufferGeometry(); geo.setAttribute('position',new THREE.Float32BufferAttribute(P,3)); geo.setAttribute('normal',new THREE.Float32BufferAttribute(N,3)); geo.setAttribute('color',new THREE.Float32BufferAttribute(F,3));
    const neu=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({vertexColors:true,side:seite})); neu.castShadow=schatten; neu.receiveShadow=true; gr.add(neu);
  });
  weg.forEach(m=>m.parent.remove(m));
  return gr;
}

/* ---------- Bilder ---------- */
function himmelBild(){
  return bild(4,256,(g)=>{ const v=g.createLinearGradient(0,0,0,256);
    [[0,'#34407e'],[.18,'#5a5a9e'],[.3,'#a46a9a'],[.39,'#e8826a'],[.45,'#f6a464'],[.5,'#ffd48a'],[.56,'#f0b882'],[1,'#c89a78']].forEach(s=>v.addColorStop(s[0],s[1])); g.fillStyle=v; g.fillRect(0,0,4,256); });
}
/* Torwächter-Tafel: Sonne mit 6, Mond mit 21, dazwischen ein offenes Tor (keine Schrift außer Zahlen) */
function torTafelBild(){
  return bild(512,352,(g)=>{ g.fillStyle='#e8d2a0'; g.fillRect(0,0,512,352); g.strokeStyle='#6a4420'; g.lineWidth=12; g.strokeRect(6,6,500,340);
    g.fillStyle='rgba(120,80,30,.12)'; for(let i=0;i<30;i++) g.fillRect(14,20+i*11,484,2);
    /* Sonne */
    g.fillStyle='#f2a020'; g.beginPath(); g.arc(100,112,44,0,7); g.fill(); g.strokeStyle='#f2a020'; g.lineWidth=8;
    for(let i=0;i<10;i++){ const a=i*.6283; g.beginPath(); g.moveTo(100+Math.cos(a)*56,112+Math.sin(a)*56); g.lineTo(100+Math.cos(a)*76,112+Math.sin(a)*76); g.stroke(); }
    /* Mond mit Sternen */
    g.fillStyle='#3a4a8a'; g.beginPath(); g.arc(412,112,48,0,7); g.fill(); g.fillStyle='#e8d2a0'; g.beginPath(); g.arc(436,96,44,0,7); g.fill();
    g.fillStyle='#3a4a8a'; [[470,60],[456,162],[352,58]].forEach(s=>{ g.beginPath(); for(let i=0;i<10;i++){ const a=i*Math.PI/5-Math.PI/2, r=i%2?5:13; g.lineTo(s[0]+Math.cos(a)*r,s[1]+Math.sin(a)*r); } g.fill(); });
    /* Tor in der Mitte */
    g.fillStyle='#8a7c68'; g.fillRect(206,50,100,130); g.fillStyle='#5a3418'; g.beginPath(); g.moveTo(226,180); g.lineTo(226,110); g.arc(256,110,30,Math.PI,0); g.lineTo(286,180); g.fill();
    g.fillStyle='#8a7c68'; for(let i=0;i<4;i++) g.fillRect(206+i*28,34,16,18);
    /* Zahlen */
    g.font='900 92px Arial, sans-serif'; g.textAlign='center'; g.textBaseline='middle'; g.fillStyle='#3a2410';
    g.fillText('6',100,268); g.fillText('21',412,268);
    g.fillStyle='#3a2410'; g.fillRect(180,262,152,12); g.beginPath(); g.moveTo(332,248); g.lineTo(360,268); g.lineTo(332,288); g.fill(); });
}
/* Stadtplan: runde Stadtmauer mit Toren, Fluss, Häuser, Marktplatz, Bäume (keine Schrift) */
function planBild(){
  return bild(512,400,(g)=>{ g.fillStyle='#f2deb0'; g.fillRect(0,0,512,400);
    g.fillStyle='rgba(150,110,50,.12)'; for(let i=0;i<60;i++) g.fillRect(zufall()*500,zufall()*390,8+zufall()*30,3);
    g.strokeStyle='#7a5228'; g.lineWidth=10; g.strokeRect(5,5,502,390);
    /* Wiese und Bäume */
    g.fillStyle='#b8d488'; g.fillRect(12,12,488,376);
    g.fillStyle='#4a8a3a'; for(let i=0;i<26;i++){ const a=i*.24, r=175+(i%3)*8; g.beginPath(); g.arc(256+Math.cos(a)*r*1.25,200+Math.sin(a)*r*.95,9,0,7); g.fill(); }
    /* Fluss */
    g.strokeStyle='#4a8ad8'; g.lineWidth=18; g.beginPath(); g.moveTo(0,300); g.bezierCurveTo(140,250,330,380,512,320); g.stroke();
    /* Stadt mit Mauer */
    g.fillStyle='#ecd8b0'; g.beginPath(); g.ellipse(256,190,150,120,0,0,7); g.fill();
    g.strokeStyle='#6a6258'; g.lineWidth=12; g.beginPath(); g.ellipse(256,190,150,120,0,0,7); g.stroke();
    g.fillStyle='#6a6258'; for(let i=0;i<16;i++){ const a=i*.3927; g.beginPath(); g.arc(256+Math.cos(a)*150,190+Math.sin(a)*120,11,0,7); g.fill(); }
    /* Tore */
    g.fillStyle='#b8d488'; [[256,310],[256,70],[106,190],[406,190]].forEach(p=>{ g.fillRect(p[0]-12,p[1]-12,24,24); });
    g.fillStyle='#6a3a1a'; [[256,310],[256,70],[106,190],[406,190]].forEach(p=>{ g.beginPath(); g.arc(p[0],p[1],7,0,7); g.fill(); });
    /* Gassen */
    g.strokeStyle='#c8a878'; g.lineWidth=10; g.beginPath(); g.moveTo(256,300); g.lineTo(256,80); g.moveTo(116,190); g.lineTo(396,190); g.stroke();
    /* Häuser */
    const F=['#c0504a','#a8442a','#8a4a3a','#4a5a8a'];
    for(let i=0;i<40;i++){ const a=zufall()*6.283, r=.25+zufall()*.6, x=256+Math.cos(a)*r*130, y=190+Math.sin(a)*r*100; if(Math.abs(x-256)<14||Math.abs(y-190)<14||Math.hypot(x-256,y-190)<34) continue; g.fillStyle=F[i%4]; g.fillRect(x-9,y-7,18,14); }
    /* Marktplatz mit Brunnen und Turm */
    g.fillStyle='#f6e8c8'; g.beginPath(); g.arc(256,190,30,0,7); g.fill(); g.fillStyle='#4a8ad8'; g.beginPath(); g.arc(256,190,9,0,7); g.fill();
    g.fillStyle='#5a5a6a'; g.beginPath(); g.arc(330,120,14,0,7); g.fill();
    /* roter Punkt: Hier bist du (am unteren Tor) */
    g.fillStyle='#e02a2a'; g.beginPath(); g.arc(256,342,12,0,7); g.fill(); g.strokeStyle='#ffffff'; g.lineWidth=4; g.stroke(); });
}
/* Stadtwappen: links rot, rechts hell, in der Mitte ein goldener Turm */
function wappenBild(){
  return bild(300,380,(g)=>{ g.fillStyle='#b02a2a'; g.fillRect(0,0,150,380); g.fillStyle='#f4ecd6'; g.fillRect(150,0,150,380);
    g.fillStyle='#e8b830'; g.strokeStyle='#5a3a10'; g.lineWidth=6;
    g.beginPath(); g.moveTo(95,300); g.lineTo(95,150); g.lineTo(80,150); g.lineTo(80,100); g.lineTo(106,100); g.lineTo(106,120); g.lineTo(136,120); g.lineTo(136,100); g.lineTo(164,100); g.lineTo(164,120); g.lineTo(194,120); g.lineTo(194,100); g.lineTo(220,100); g.lineTo(220,150); g.lineTo(205,150); g.lineTo(205,300); g.closePath(); g.fill(); g.stroke();
    g.fillStyle='#3a2410'; g.beginPath(); g.moveTo(128,300); g.lineTo(128,250); g.arc(150,250,22,Math.PI,0); g.lineTo(172,300); g.fill();
    g.fillRect(140,176,20,30); });
}
/* eingemeißelte Zahlen für den Meilenstein (durchsichtiger Grund) */
function meilenBild(){
  return bild(256,256,(g)=>{ g.clearRect(0,0,256,256); g.textAlign='center'; g.textBaseline='middle';
    g.font='900 116px Arial, sans-serif'; g.fillStyle='rgba(255,250,235,.55)'; g.fillText('12',131,82); g.fillStyle='#4a4238'; g.fillText('12',128,78);
    g.fillStyle='#4a4238'; g.fillRect(40,140,176,10);
    g.font='900 84px Arial, sans-serif'; g.fillStyle='rgba(255,250,235,.55)'; g.fillText('3',131,206); g.fillStyle='#4a4238'; g.fillText('3',128,202); });
}

/* ---------- Bauteile ---------- */
/* Gans, Blick nach +x. Rückgabe { g, hals } */
function gans(par,farbe,fluegel){
  const g=gruppe(par,0,0,0), c=farbe||WEISS; g.userData.lebendig=true;
  ball(g,.3,c,0,.45,0,1.4,.85,.95); kegel(g,.13,.3,c,-.46,.6,0).rotation.z=Math.PI/2-.6;
  [-1,1].forEach(v=>{ ball(g,.22,fluegel||0xdedad0,-.06,.52,v*.2,1.3,.55,.35); walze(g,.03,.3,ORANGE,.03,.15,v*.1); box(g,.16,.03,.12,ORANGE,.09,.015,v*.1); });
  const hals=gruppe(g,.3,.55,0); strich(hals,[0,0,0],[.06,.42,0],.075,c); ball(hals,.13,c,.1,.48,0); kegel(hals,.05,.2,ORANGE,.28,.45,0).rotation.z=-Math.PI/2;
  [-1,1].forEach(v=>ball(hals,.025,SCHWARZ,.17,.53,v*.085));
  hals.userData.lebendig=true; verschmelze(g); verschmelze(hals);
  return { g, hals };
}
/* Huhn, Blick nach +x. Rückgabe { g, kopf } */
function huhn(par,farbe){
  const g=gruppe(par,0,0,0), c=farbe||0xb8642a; g.userData.lebendig=true;
  ball(g,.2,c,0,.3,0,1.25,1,.9); kegel(g,.1,.22,c,-.26,.42,0).rotation.z=Math.PI/2-.9; ball(g,.13,0x8a4218,-.02,.32,0,1.2,.7,1.25);
  [-1,1].forEach(v=>{ walze(g,.02,.18,0xe8a030,.02,.09,v*.07); box(g,.1,.02,.08,0xe8a030,.05,.01,v*.07); });
  const kopf=gruppe(g,.2,.42,0); ball(kopf,.1,c,.04,.1,0); kegel(kopf,.035,.1,0xe8a030,.16,.09,0).rotation.z=-Math.PI/2; box(kopf,.1,.06,.02,0xd8302a,.04,.21,0); ball(kopf,.03,0xd8302a,.1,.02,0);
  [-1,1].forEach(v=>ball(kopf,.018,SCHWARZ,.09,.12,v*.06));
  kopf.userData.lebendig=true; verschmelze(g); verschmelze(kopf);
  return { g, kopf };
}
/* Laubbaum für den Abend (etwas dunkler) */
function baum(par,x,z,h,farbe){ return MS.laubbaum(par,x,z,h,farbe); }
/* Heuhaufen */
function heuhaufen(par,x,z,r){
  const g=gruppe(par,x,0,z); ball(g,r,STROH,0,r*.35,0,1.1,.85,1); ball(g,r*.7,0xe6c46a,r*.6,r*.25,r*.3,1,.8,1); ball(g,r*.55,0xc8a04a,-r*.65,r*.2,r*.2,1,.7,1);
  for(let i=0;i<10;i++){ const a=i*.63; strich(g,[Math.cos(a)*r*1.05,.05,Math.sin(a)*r*.95],[Math.cos(a)*r*1.25,.02,Math.sin(a)*r*1.15],.03,STROH); }
  return g;
}
/* Holzstapel aus Scheiten */
function holzstapel(par,x,z,dreh){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh||0;
  for(let r=0;r<4;r++) for(let i=0;i<6-r;i++){ const w=walze(g,.17,1.1,HOLZ2,-.85+i*.34+r*.17,.17+r*.3,0); w.rotation.x=Math.PI/2; walze(g,.12,1.11,HELLHOLZ,-.85+i*.34+r*.17,.17+r*.3,0).rotation.x=Math.PI/2; }
  [-1.2,1.2].forEach(x=>box(g,.12,1.4,.12,HOLZ3,x,.7,.6));
  return g;
}

/* ---------- Himmel, Hügel, Ferne ---------- */
function umgebung(k,sc){
  const kuppel=new THREE.Mesh(new THREE.SphereGeometry(88,28,18),new THREE.MeshBasicMaterial({map:himmelBild(),side:THREE.BackSide,depthWrite:false})); kuppel.frustumCulled=false; kuppel.renderOrder=-10; sc.add(kuppel);
  /* tief stehende Abendsonne links hinten */
  const sonne=new THREE.Mesh(new THREE.SphereGeometry(4,16,12),basis(0xfff0b0)); sonne.position.set(-46,9,-66); sc.add(sonne);
  schein(sc,'rgba(255,190,110,.95)',-46,9,-65,34);
  schein(sc,'rgba(255,150,90,.5)',-30,6,-70,60);
  /* rosa Abendwolken */
  [[-24,30,-62,1.2],[16,34,-68,1],[44,26,-46,.9],[-58,24,-30,1],[0,40,-74,.8],[52,30,-10,.8],[-50,32,10,.7]].forEach((e,i)=>{ const w=lebt(sc,e[0],e[1],e[2]); w.scale.setScalar(e[3]*2.4);
    [[0,0,0,2.4,.6],[-2.2,-.2,.2,1.7,.5],[2.3,-.1,-.2,1.8,.5],[.6,.4,.1,1.4,.5]].forEach(c=>ball(w,c[3],basis(i%2?0xf6b0a0:0xf8c8b0),c[0],c[1],c[2],1,c[4]/c[3],.8)); verschmelze(w);
    k.anim.push(t=>{ w.position.x=e[0]+Math.sin(t*.02+i)*6; }); });
  /* Hügel ringsum in der Ferne (blauviolett im Abendlicht) */
  const H=[];
  for(let i=0;i<46;i++){ const a=Math.PI*(.9+i/45*1.2), r=62+zufall()*16, x=Math.cos(a)*r, z=Math.sin(a)*r*.9-6, s=10+zufall()*12;
    H.push([x,-s*.35,z,s*1.4,s*.75,s,[0x6a6a8a,0x5a6a7a,0x7a7090,0x4e6a5a][i%4]]); }
  for(let i=0;i<30;i++){ const a=zufall()*6.283, r=40+zufall()*14, x=Math.cos(a)*r, z=Math.sin(a)*r; if(z<-20 && Math.abs(x)<36) continue; const s=4+zufall()*5;
    H.push([x,-s*.4,z,s*1.6,s*.7,s*1.2,[0x5a8a44,0x4a7a3a,0x6a9050][i%3]]); }
  MS.viele(sc,GEO.sph,H);
  /* Baumgruppen am Horizont */
  const W=[]; for(let i=0;i<60;i++){ const a=zufall()*6.283, r=30+zufall()*20, x=Math.cos(a)*r, z=Math.sin(a)*r; if(z<-17 && Math.abs(x)<34) continue; const s=1.4+zufall()*1.6;
    W.push([x,s*.9,z,s,s*1.2,s,[0x2e5a2a,0x3a6a30,0x2a4e2e][i%3]]); }
  MS.viele(sc,GEO.sph,W);
  /* Windmühle rechts hinten in der Ferne, Flügel drehen sich */
  { const m=gruppe(sc,50,0,-36); m.rotation.y=-.95; rohr(m,1.6,2.6,7,0xe8dcc0,0,3.5,0,12); kegel(m,2.2,2.6,0x8a4a3a,0,8.3,0); box(m,.8,1.4,.1,HOLZ2,0,.7,2.4); verschmelze(m);
    const f=lebt(m,0,6.6,2.0); for(let i=0;i<4;i++){ const a=gruppe(f,0,0,0); a.rotation.z=i*Math.PI/2; box(a,.2,4.6,.08,HOLZ2,0,2.3,0); box(a,.9,3.6,.04,0xf2e8d0,.5,2.6,.05); } verschmelze(f);
    k.anim.push(t=>{ f.rotation.z=t*.5; }); }
  /* Weg führt weit nach vorn in die Ferne */
  streifen(sc,MS.kornBild('#a07a50',['rgba(220,190,140,.45)','rgba(90,60,30,.35)']),GX-2.1,GX+2.1,-9.2,14.6,.006,4);
  /* vorn schließt eine Hecke den Platz ab (kein zweiter Weg hinaus) */
  { const h=gruppe(sc,0,0,0); for(let x=-6;x<=11;x+=1.1) MS.busch(h,x+zufall()*.3,14.3+zufall()*.4,.85+zufall()*.25); h.scale.y=.5; backe(h); }
}

/* ---------- Stadt hinter der Mauer und Gasse hinter dem Tor ---------- */
function stadt(k,sc){
  const g=gruppe(sc,0,0,0);
  /* Gasse hinter dem Tor: Häuser rechts und links mit Front zur Gasse, eines schließt die Gasse ab */
  [[-19.6,5,LEHM,ZIEGELDACH,8.4],[-25.2,5.4,0xf2d4a8,0x8a4a3a,9.2],[-30.8,5,LEHM2,SCHIEFER,8.6]].forEach((e,i)=>{
    MS.fachwerkhaus(g,GX-5.3,e[0],e[1],e[4],e[2],e[3],Math.PI/2,true);
    MS.fachwerkhaus(g,GX+5.3,e[0]-1.2,e[1],e[4]-.6+i*.5,[0xf6e6c8,LEHM,0xf0d0a8][i],[SCHIEFER,ZIEGELDACH,0xa04a30][i],-Math.PI/2,true); });
  MS.fachwerkhaus(g,GX,-37.5,6.5,9,0xf4dcb4,ZIEGELDACH,0,true);
  /* Häuser hinter der Mauer: die Dächer und oberen Stockwerke schauen über die Zinnen */
  [[-27,-20,6,9.5,LEHM,ZIEGELDACH],[-20.5,-21,5.4,10,0xf2d4a8,SCHIEFER],[-14,-20,6,9.6,LEHM2,0x8a4a3a],[-8.8,-23.5,5,10.6,0xf6e6c8,ZIEGELDACH],
   [14.2,-20.5,5.6,10,0xf0d0a8,ZIEGELDACH],[19.4,-20,6,9.4,LEHM,SCHIEFER],[26,-21,5.4,10.2,0xf6e6c8,0x8a4a3a],[-22,-28,6,11.5,LEHM,ZIEGELDACH],[22,-28.5,6,11.5,0xf2d4a8,ZIEGELDACH],[-11,-30,5.6,12,LEHM2,SCHIEFER],[13,-31,6,12.4,LEHM,0x8a4a3a]].forEach((e,i)=>
    MS.fachwerkhaus(g,e[0],e[1],e[2],e[3],e[4],e[5],0,i%3!==1));
  /* ein Kirchturm wäre ein religiöses Zeichen: stattdessen ein schlanker Wachturm der Stadt mit Schieferhelm */
  { const t=gruppe(g,-9,0,-36.5); box(t,3,15,3,STEINFARBE,0,7.5,0); kegel(t,2.4,4.5,SCHIEFER,0,17.2,0).rotation.y=Math.PI/4; box(t,.7,1.2,.1,0xffd880,0,12,1.55); box(t,.5,1,.1,0x3a3a44,0,8,1.55); ball(t,.22,GOLD,0,19.6,0); }
  /* Pflaster in der Gasse und im Tordurchgang */
  streifen(sc,MS.pflasterBild([150,132,112]),GX-2.9,GX+2.9,-40,-12.0,.01,3);
  verschmelze(g);
  /* Licht in der Gasse (geht beim Öffnen an) */
  const l=new THREE.PointLight(0xffc880,0,16,1.5); l.position.set(GX,3.5,-19); sc.add(l);
  const s=schein(sc,'rgba(255,200,120,.7)',GX,3,-24,8); s.material.opacity=0;
  return { l, s };
}

/* ---------- Stadtmauer und Torhaus mit Ausgang ---------- */
function mauerUndTor(k,sc,gasse){
  const WT=MS.steinBild(150,36,true), M=gruppe(sc,0,0,0);
  /* Stadtmauer links und rechts des Torhauses, an den Enden Ecktürme, dann läuft die Mauer nach hinten */
  MS.zinnenmauer(M,WT,(-32+GX-5.7)/2,MZ,32+GX-5.7,MH,1.4);
  MS.zinnenmauer(M,WT,(32+GX+5.7)/2,MZ,32-GX-5.7,MH,1.4);
  [-1,1].forEach(v=>{ MS.zinnenmauer(M,WT,v*32.7,MZ-13,26,MH,1.4,Math.PI/2);
    const e=gruppe(M,v*32.5,0,MZ); MS.mauer(e,WT,3.6,9,3.6,0,4.5,0); kegel(e,2.8,3.6,SCHIEFER,0,10.8,0).rotation.y=Math.PI/4; });
  /* Wehrgang-Abdeckung oben auf der Mauer (heller Streifen) */
  box(M,64,.14,1.5,STEINDUNKEL,0,MH+.02,MZ);
  /* Efeu und Moos an der Mauer */
  { const E=[]; [[-15.2,1.8,3],[-8.6,2.6,2.4],[-14.0,4.4,2],[10.8,1.4,2.8],[16.6,3.2,3],[13.8,5.0,1.6],[-4.6,1.0,1.4],[11.5,.6,1.4]].forEach((e,i)=>{ for(let j=0;j<14;j++){ const x=e[0]+(zufall()-.5)*e[2], y=Math.max(.3,e[1]+(zufall()-.5)*e[2]*.8);
      E.push([x,y,MZ+.72,.22+zufall()*.18,.2+zufall()*.15,.08,[LAUB3,LAUB,0x2e6a2a][j%3]]); } });
    MS.viele(sc,GEO.sph,E); }
  verschmelze(M);
  /* Türme links und rechts des Tors */
  [-1,1].forEach(v=>{ const x=GX+v*4, t=gruppe(sc,x,0,0);
    MS.mauer(t,WT,3.4,10,4.4,0,5,TZ);
    const z=gruppe(t,0,0,0);
    [[-1.45,-1],[1.45,-1],[-1.45,1],[1.45,1],[0,-1],[0,1]].forEach(p=>box(z,p[0]?.5:.9,.85,.5,STEINFARBE,p[0],10.42,TZ+p[1]*1.95));
    [-1,1].forEach(s=>box(z,.5,.85,.9,STEINFARBE,s*1.45,10.42,TZ));
    box(z,3.6,.2,4.6,STEINDUNKEL,0,10.05,TZ);
    kegel(z,2.15,4.2,SCHIEFER,0,12.3,TZ).rotation.y=Math.PI/4; ball(z,.18,GOLD,0,14.5,TZ); walze(z,.04,1.4,DUNKEL,0,15.1,TZ);
    /* schmale Fenster, eines leuchtet */
    box(z,.3,1.1,.06,0x2a2630,0,7.6,TV+.02); box(z,.5,.7,.06,mat(0xffd27a,{emissive:0xb07a20}),-v*.6,5.6,TV+.02); box(z,.66,.1,.12,STEINDUNKEL,-v*.6,5.2,TV+.06);
    verschmelze(z);
    /* Fähnchen auf der Turmspitze weht */
    const f=lebt(t,0,15.4,TZ); box(f,1.1,.55,.03,v<0?BANNERROT:BANNERBLAU,.58,0,0); box(f,.5,.55,.035,GELB,.86,0,0);
    k.anim.push(tt=>{ f.rotation.y=Math.sin(tt*1.3+v)*.4; f.children.forEach((c,i)=>c.rotation.y=Math.sin(tt*3+i)*.15); });
    k.kasten(x,TZ,3.4,4.6);
    if(v>0) k.kasten(GX,-12.9,4.2,1.4); /* Sperre vor Fallgitter und Tor: sie beginnt bei z = -12.2, mit Abstand ab -11.8. Beim Öffnen läuft die Figur auf einem festen Weg hindurch */
    /* Fackel am Turm */
    MS.fackel(sc,k,x,4.3,TV,0);
    flacker(k,x,5.2,TV+1.1,0xffa050,.8,9); });
  /* Torhaus zwischen den Türmen: Pfeiler, Block über dem Tor, Zinnen */
  const th=gruppe(sc,GX,0,0), DT=3.6, ZM=GV-DT/2;
  [-1,1].forEach(v=>MS.mauer(th,WT,.5,4.8,DT,v*2.05,2.4,ZM));
  MS.mauer(th,WT,4.6,3.8,DT,0,6.7,ZM);
  { const z=gruppe(th,0,0,0); [-1.9,-.6,.6,1.9].forEach(x=>box(z,.7,.8,.5,STEINFARBE,x,9.0,GV-.25)); box(z,4.6,.16,DT,STEINDUNKEL,0,8.62,ZM);
    /* Bogen aus Sandsteinen über dem Tor und Zwickel */
    ring(z,1.98,.2,SANDSTEIN,0,3.0,GV+.02,Math.PI); box(z,.5,.5,.24,0xd8c49a,0,5.0,GV+.04);
    for(let i=0;i<8;i++){ const h=(i+.5)*.225, ax=Math.sqrt(Math.max(0,1.8*1.8-h*h)), w=1.8-ax+.02; [-1,1].forEach(v=>box(z,w,.235,.3,STEINFARBE,v*(1.8-w/2),3.0+h,GV-.15)); }
    /* Banner rechts und links über dem Bogen (nur Streifen, kein Wappen) */
    [-1,1].forEach(v=>{ box(z,.7,2.0,.05,v<0?BANNERROT:BANNERBLAU,v*1.45,6.6,GV+.04); box(z,.7,.18,.06,GELB,v*1.45,5.75,GV+.05); box(z,.12,2.0,.06,GELB,v*1.45,6.6,GV+.05); walze(z,.04,.9,DUNKEL,v*1.45,7.62,GV+.08).rotation.z=Math.PI/2; });
    /* Rillen für das Fallgitter */
    [-1,1].forEach(v=>box(z,.08,4.8,.1,0x3a342c,v*1.82,2.4,GV-.4));
    verschmelze(z); }
  /* Fallgitter (fährt beim Öffnen hoch) */
  const gitter=lebt(sc,GX,0,GV-.42);
  { const gi=gruppe(gitter,0,0,0); for(let i=0;i<7;i++) box(gi,.11,4.8,.11,EISEN,-1.5+i*.5,2.4,0); for(let j=0;j<6;j++) box(gi,3.6,.1,.12,EISEN,0,.35+j*.82,0); box(gi,3.6,.16,.16,EISEN,0,.08,0); verschmelze(gi); }
  /* zwei Torflügel aus Holz mit Eisenbändern, oben rund. Drehpunkt an der Seite */
  const fluegel=[-1,1].map(v=>{ const f=lebt(sc,GX+v*1.8,0,GV-1.4), innen=gruppe(f,0,0,0);
    box(innen,1.8,3.0,.2,HOLZ2,-v*.9,1.5,0);
    const rund=new THREE.Mesh(new THREE.CylinderGeometry(1.8,1.8,.2,16,1,false,v>0?Math.PI/2:Math.PI,Math.PI/2),mat(HOLZ2)); rund.rotation.x=Math.PI/2; rund.position.set(-v*1.8,3.0,0); innen.add(rund);
    for(let i=1;i<5;i++) box(innen,.04,3.0+Math.sqrt(Math.max(0,3.24-Math.pow(1.8-i*.36,2)))*.98,.03,HOLZ3,-v*i*.36,(3.0+Math.sqrt(Math.max(0,3.24-Math.pow(1.8-i*.36,2)))*.98)/2,.11);
    [.5,1.6,2.7].forEach(y=>{ box(innen,1.7,.14,.04,EISEN,-v*.88,y,.12); [.25,.75,1.25].forEach(x=>ball(innen,.045,0x8a8e96,-v*x,y,.15)); });
    ring(innen,.16,.035,0x8a8e96,-v*1.45,1.45,.16); ball(innen,.06,EISEN,-v*1.45,1.6,.14);
    verschmelze(innen); return f; });
  /* Zahlenschloss rechts neben dem Tor am rechten Turm */
  const zs=MS.zahlenschloss(sc,GX+3.05,1.75,TV+.12); zs.scale.setScalar(1.3); box(zs,1.15,.9,.08,0x5a3a18,0,0,-.12); verschmelze(zs);
  const glanz=schein(sc,'rgba(255,225,110,.4)',GX+3.05,1.75,TV+.4,1.4);
  return ausgang(k,{ name:'Stadttor', einfach:'Tor', steh:[GX,-10.3], durch:[GX,-21],
    treffer:{x:GX,y:2.4,z:GV+.1,b:3.8,h:4.8,t:1}, schildOben:[GX,5.5,GV+.6], glanz:[GX,2.4,GV+.4],
    bewege:(auf,t)=>{ const a=Math.max(0,Math.min(1,auf*1.8)), w=a*a*(3-2*a), b=Math.max(0,Math.min(1,(auf-.3)/.6)), d=b*b*(3-2*b);
      gitter.position.y=w*3.75;
      fluegel[0].rotation.y=d*1.5; fluegel[1].rotation.y=-d*1.5;
      gasse.l.intensity=1.2*auf; gasse.s.material.opacity=auf*.8; gasse.s.visible=auf>.01; glanz.visible=auf<.05; } });
}

/* ---------- Raum ---------- */
function baue(k){
  const sc=k.scene;
  MS.freiluft(k,{ himmelLicht:0xffe2c4, grund:0x6a5a40, staerke:.84, sonne:0xffc080, sonneStaerke:.62, bodenFarbe:'#6a9a3e' });
  umgebung(k,sc);
  const gasse=stadt(k,sc);
  const tuer=mauerUndTor(k,sc,gasse);
  /* Pflaster vor dem Tor (halbrund auslaufend) */
  { const t=MS.pflasterBild([168,148,124]); streifen(sc,t,GX-4.2,GX+4.2,-12.6,-8.6,.014,3); }

  /* ---------- Deko mit Hindernissen ---------- */
  const deko=gruppe(sc,0,0,0);
  heuhaufen(deko,-15.4,-11.2,1.15); k.kreis(-15.4,-11.2,1.3);
  holzstapel(deko,15.6,-11.9,0); k.kasten(15.6,-11.9,2.5,1.3);
  /* Büsche, Felsen */
  [[-7.6,-12.4,.85],[11.6,-12.5,.9],[16.8,-7.6,.9],[-16.6,-6.4,.8],[-13.4,12.4,.85],[9.6,12.6,.85],[17.0,0.0,.8],[-17.0,4.0,.8]].forEach(e=>{ MS.busch(deko,e[0],e[1],e[2]); k.kreis(e[0],e[1],e[2]+.1); });
  [[-16.4,-1.6,.65],[16.3,5.8,.6],[11.2,11.6,.45],[-6.6,-7.6,.4],[-9.0,-8.6,.4]].forEach(e=>{ MS.stein(deko,e[0],e[1],e[2]); k.kreis(e[0],e[1],e[2]+.15); });
  /* Blumenbeete an der Mauer (flach) */
  [[-13,-13.1],[-4.5,-13.0],[10,-13.1],[14.2,-13.0]].forEach((e,i)=>{ for(let j=0;j<9;j++){ const x=e[0]-1+j*.25; walze(deko,.015,.3,LAUB3,x,.15,e[1]+(j%2)*.18); ball(deko,.08,[ROT,GELB,0xf07a9a,WEISS][(i+j)%4],x,.32,e[1]+(j%2)*.18); } });
  verschmelze(deko);
  /* Bäume an den Seiten (zu einem Körper verschmolzen) */
  { const bg=gruppe(sc,0,0,0); [[-17.3,-9.6,5.6],[-17.4,7.6,6.2],[17.3,-3.6,6],[17.4,9.0,5.8],[-17.0,-3.2,4.8],[17.2,-10.2,5.2]].forEach(e=>{ baum(bg,e[0],e[1],e[2],[LAUB,0x3f8a30,LAUB3][Math.floor(e[2])%3]); k.kreis(e[0],e[1],.6); });
    /* Bäume außerhalb des Raums */
    [[-22,-8,7],[-23,3,6.5],[-21,12,7],[22,-6,7],[23,5,6.6],[21.5,14,6.8],[-14,18,6],[14,19,6.4],[-3,21,6],[6,22,5.6]].forEach(e=>baum(bg,e[0],e[1],e[2],[LAUB,0x3f8a30,LAUB3][Math.floor(e[2])%3]));
    backe(bg); }
  /* Bäume vorn an den Ecken: blenden aus, wenn sie die Figur verdecken */
  [[-16.0,12.3,5.4],[16.1,12.5,5.6]].forEach(e=>{ const t=baum(sc,e[0],e[1],e[2],LAUB2); k.kreis(e[0],e[1],.6); k.verdecker(t,e[0],e[1],1.8); });
  /* Wiese: Gras und Blumen (nicht auf dem Weg) */
  MS.wiesenschmuck(sc,-22,22,-13,22,1700,320,(x,z)=>(Math.abs(x-GX)>2.4 || z>26) && !(Math.abs(x-GX)<4.4 && z<-8.4));
  /* Blumentupfer in kleinen Gruppen */
  { const K=[], KE=[];
    [[-13.6,-4.6],[-10.6,0.8],[-1.4,6.4],[8.6,9.4],[11.2,1.4],[-12.4,9.6],[9.4,-9.4],[-2.2,-6.8],[15.0,-6.0],[-6.4,-9.6]].forEach((c,i)=>{
      for(let j=0;j<7;j++){ const a=j*.9+i, d=.12+(j%3)*.16, x=c[0]+Math.cos(a)*d, z=c[1]+Math.sin(a)*d, h=.26+(j%2)*.1;
        KE.push([x,h/2,z,.02,h,.02,0x4a8a3a]); K.push([x,h+.03,z,.07,.06,.07,[0xf6d050,0xe8506a,0xffffff,0xb08ae0,0xf08a3a][(i+j)%5]]); } });
    MS.viele(sc,GEO.sph,K); MS.viele(sc,GEO.cone,KE); }
  /* Steine am Wegrand */
  { const S=[]; for(let z=-8.4;z<13;z+=.9){ [-1,1].forEach(v=>{ if(zufall()<.45) S.push([GX+v*(2.15+zufall()*.25),.05,z+zufall()*.4,.14+zufall()*.1,.08,.12,[STEIN,STEIN2,0x9a8e7a][Math.floor(zufall()*3)]]); }); } MS.viele(sc,GEO.sph,S); }

  /* rechts vorn: Säcke auf einer Holzpalette, Heuhaufen, Steinhaufen mit blühendem Busch */
  { const d=gruppe(sc,0,0,0);
    { const p=gruppe(d,11.0,0,1.8); p.rotation.y=.3; box(p,1.5,.14,1.1,HOLZ2,0,.07,0);
      [[-.4,-.25,0xd8c49a],[.35,-.22,0xc8b088],[-.3,.28,0xc8b088],[.4,.3,0xd8c49a]].forEach((e,i)=>{ ball(p,.34,e[2],e[0],.42,e[1],1,1.15,.85); ball(p,.12,e[2],e[0],.86,e[1],1,1.2,1); walze(p,.08,.05,HOLZ3,e[0],.76,e[1]); });
      ball(p,.32,0xd8c49a,0,.95,0,1.25,.7,.85); }
    k.kasten(11.0,1.8,1.8,1.5);
    MS.stein(d,-2.0,5.8,.35); k.kreis(-2.0,5.8,.45);
    heuhaufen(d,10.0,8.8,.95); k.kreis(10.0,8.8,1.1);
    /* kleiner Steinhaufen und ein blühender Busch statt Trog */
    { const t=gruppe(d,7.4,0,10.3); [[-.35,.18,-.1,.32],[.3,.16,.12,.28],[0,.14,.35,.24],[.05,.42,0,.24],[-.1,.12,-.4,.2]].forEach((e,i)=>ball(t,e[3],[STEIN,STEIN2,0x9a8e7a][i%3],e[0],e[1],e[2],1.2,.8,1)); }
    MS.busch(d,8.4,10.9,.55); [[8.2,.75,10.9],[8.6,.6,11.2],[8.0,.55,11.1],[8.7,.7,10.7],[8.3,.85,10.6]].forEach((e,i)=>ball(d,.08,[0xf07a9a,WEISS,GELB][i%3],e[0],e[1],e[2]));
    k.kreis(7.5,10.3,.65); k.kreis(8.4,10.9,.6);
    verschmelze(d); }
  /* Fuhrspuren auf dem Erdweg */
  { const S=[];
    for(let z=-8.2;z<13.4;z+=.55) [-1,1].forEach(v=>S.push([GX+v*.85+Math.sin(z*.3)*.08,.009,z,.17,.006,.32,0x7a5a36]));
    MS.viele(sc,GEO.sph,S); }
  /* Blumen und Grasbüschel vorn am Wegrand */
  { const K=[], KE=[]; [[-.6,12.2],[5.6,11.8],[-1.0,5.0],[6.0,2.4],[-.8,-1.6],[5.4,-5.2],[-8.6,3.4],[-6.2,5.4],[-3.0,6.8],[-9.4,5.8],[-2.2,3.6],[-4.4,9.6]].forEach((c,i)=>{ for(let j=0;j<9;j++){ const a=j*.8+i, d=.1+(j%3)*.15, x=c[0]+Math.cos(a)*d, z=c[1]+Math.sin(a)*d, h=.3+(j%3)*.08;
      KE.push([x,h/2,z,.025,h,.025,0x4a8a3a]); if(j%2) K.push([x,h+.03,z,.07,.06,.07,[0xf6d050,0xffffff,0xe8506a][(i+j)%3]]); } });
    MS.viele(sc,GEO.sph,K); MS.viele(sc,GEO.cone,KE); }

  /* ---------- Leben ---------- */
  /* drei Hühner scharren rechts neben dem Weg */
  [0xb8642a,0xf4ecdc,0x8a4a22].forEach((c,i)=>{ const h=huhn(sc,c); h.g.scale.setScalar(1.3); laeufer(k,h.g,[[6.9,3.4],[9.0,3.0],[9.6,5.6],[7.7,6.0]],.4,i*2.6,6);
    k.anim.push(t=>{ h.kopf.rotation.z=-Math.max(0,Math.sin(t*2.2+i*2))*.9; }); });
  /* Torwächterin ohne Waffe, mit Laterne und Schlüsselbund, links neben dem Torhaus */
  { const f=MS.person(k,sc,-5.3,-10.9,.45,{ farbe:BANNERBLAU, rock:true, haar:0x6a3a18, kappe:0x9aa0aa, phase:1 });
    const w=gruppe(f.rumpf,0,0,0); box(w,.52,.5,.04,GELB,0,1.15,.3); box(w,.58,.08,.5,HOLZ3,0,.9,0); ring(w,.08,.02,0x8a8e96,.2,.78,.27); verschmelze(w);
    const lat=gruppe(f.armL,-.16,-.74,.06); box(lat,.22,.04,.22,EISEN,0,0,0); box(lat,.22,.04,.22,EISEN,0,-.32,0); box(lat,.16,.26,.16,mat(0xffd880,{emissive:0xd09030}),0,-.16,0); ring(lat,.08,.015,EISEN,0,.1,0,Math.PI);
    f.armL.rotation.x=-.35; k.kreis(-5.3,-10.9,.5); }
  /* Junge schaut den Gänsen zu */
  { const f=MS.kind(k,sc,-10.1,9.4,Math.PI/2,{ farbe:0x3a8a4a, hose:HOLZ2, haar:0x8a5a28, phase:2 }); k.kreis(-10.1,9.4,.4); }
  /* Tauben picken auf dem Platz vor dem Tor */
  [[[-1.6,-6.4],[0.2,-7.2],[0.8,-5.6],[-0.8,-4.8]],[[5.6,-6.8],[6.6,-8.4],[4.8,-8.8]]].forEach((weg,i)=>{ [0,1].forEach(j=>{ if(i===1&&j===1) return;
    const v=MS.vogel(sc,0,0,0,0,0x8a8e9c,0xc8c8d4); v.g.scale.setScalar(1.3); verschmelze(v.g);
    laeufer(k,v.g,weg,.35,j*2.4+i,5); k.anim.push(t=>{ v.g.rotation.z=-Math.max(0,Math.sin(t*2.6+i*2+j*3))*.6; }); }); });
  /* Tauben auf der Mauer nicken */
  [[-9.4,MH,MZ+.5],[-12.6,MH,MZ+.45],[14.6,MH,MZ+.5]].forEach((e,i)=>{ const v=MS.vogel(sc,e[0],e[1],e[2],-Math.PI/2+.4*(i-1),0x9a9ea8,0xd8d8e0); v.g.scale.setScalar(1.3); verschmelze(v.g);
    k.anim.push(t=>{ v.g.rotation.z=Math.sin(t*1.8+i*2)>.6?-.4:0; }); });
  /* ein Vogel kreist über dem Platz */
  { const v=MS.vogel(sc,0,0,0,0,0x5a5a6a,0xe8c8a0); v.fluegel.forEach(f=>f.userData.lebendig=true); verschmelze(v.g); v.g.scale.setScalar(1.6);
    k.anim.push(t=>{ const a=t*.3, x=Math.cos(a)*9, z=-2+Math.sin(a)*6; v.g.position.set(x,9+Math.sin(t*.8)*.6,z); v.g.rotation.y=Math.atan2(-Math.cos(a)*6,-Math.sin(a)*9);
      const fl=Math.sin(t*12); v.fluegel[0].rotation.x=-fl*.7; v.fluegel[1].rotation.x=fl*.7; }); }
  /* Katze streift vorn an der Wiese entlang */
  katze(k,[[-11.2,12.0],[7.2,12.2]],1.1);

  return { tuer, start:[1.6,10.6] };
}

/* Verstecke für den Edelstein */
const verstecke=[[-13.2,-11.2],[-9.0,-10.8],[-3.4,-8.6],[8.6,-10.6],[13.6,-10.0],
  [-15.2,-6.6],[-11.6,-4.2],[-2.0,-3.0],[10.2,-5.2],[15.4,-2.6],
  [-15.2,0.8],[-8.6,1.4],[0.0,1.0],[12.6,0.2],[15.0,2.4],
  [-15.6,8.4],[-2.4,8.2],[8.0,6.2],[12.6,10.4],[-6.0,12.2]];

/* Gegenstände: Reihenfolge = ort 1 bis 10. steh = Platz der Figur davor, treffer = Tippfläche [Breite, Höhe, Tiefe] */
const gegenstaende=[
  { x:-11, z:-13.15, steh:[-11,-11.0], kasten:[2.8,.6], treffer:[2.8,3.6,.6], baue(g){ /* 1 Torwächter-Tafel an der Mauer, mit kleinem Dach */
      [-1.25,1.25].forEach(x=>{ box(g,.16,3.4,.16,HOLZ2,x,1.7,-.12); box(g,.3,.12,.3,EISEN,x,2.0,-.1); });
      box(g,2.7,1.95,.14,HOLZ,0,2.35,0); flaeche(g,torTafelBild(),2.5,1.72,0,2.35,.075);
      [-1,1].forEach(v=>{ const d=box(g,1.62,.1,.7,ZIEGELDACH,v*.74,3.6,.05); d.rotation.z=-v*.3; });
      box(g,2.7,.08,.24,HOLZ3,0,1.3,.08); } },
  { x:GX-4, z:TV+.12, steh:[GX-4,-9.8], kasten:[1.8,.3], treffer:[1.8,2.3,.5], trefferY:1.55, baue(g){ /* 2 Stadtwappen am linken Torturm */
      const f=new THREE.Shape(); f.moveTo(-.75,.9); f.lineTo(.75,.9); f.lineTo(.75,.1); f.quadraticCurveTo(.75,-.6,0,-1.0); f.quadraticCurveTo(-.75,-.6,-.75,.1); f.lineTo(-.75,.9);
      const rand=new THREE.Mesh(new THREE.ExtrudeGeometry(f,{depth:.14,bevelEnabled:false}),mat(GOLD)); rand.scale.set(1.12,1.1,1); rand.position.set(0,2.65,-.06); rand.castShadow=true; g.add(rand);
      const t=wappenBild(); t.repeat.set(1/1.5,1/1.9); t.offset.set(.5,1/1.9);
      const vorn=new THREE.Mesh(new THREE.ShapeGeometry(f),new THREE.MeshLambertMaterial({map:t})); vorn.position.set(0,2.65,.1); g.add(vorn);
      box(g,.5,.12,.2,EISEN,0,3.68,.0); ball(g,.08,GOLD,0,3.78,.06); } },
  { x:-14, z:3.5, steh:[-12.0,4.3], r:.85, treffer:[1.7,1.9,1.7], baue(g,k){ /* 3 Wasserfass mit Wasser und Schöpfkelle */
      rohr(g,.62,.72,.68,HOLZ,0,.34,0,18,true); rohr(g,.72,.62,.68,HOLZ,0,1.02,0,18,true); walze(g,.66,.05,HOLZ2,0,.04,0);
      for(let i=0;i<14;i++){ const a=i*.4488; box(g,.03,1.3,.03,HOLZ2,Math.cos(a)*.7,.68,Math.sin(a)*.7).rotation.y=-a; }
      [.12,.62,1.22].forEach((y,i)=>{ const r=ring(g,i===1?.73:.66,.04,EISEN,0,y,0); r.rotation.x=Math.PI/2; });
      walze(g,.64,.04,mat(WASSER,{emissive:0x183a60}),0,1.3,0);
      ring(g,.62,.05,HOLZ2,0,1.36,0).rotation.x=Math.PI/2;
      strich(g,[.2,1.45,.1],[.95,1.75,.5],.04,HELLHOLZ); rohr(g,.17,.12,.14,HELLHOLZ,.15,1.42,.08,12); walze(g,.15,.02,mat(WASSER,{emissive:0x183a60}),.15,1.48,.08);
      const r=new THREE.Mesh(new THREE.TorusGeometry(1,.02,6,24),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.6,depthWrite:false})); r.rotation.x=Math.PI/2; r.position.y=1.33; g.add(r);
      k.anim.push(t=>{ const u=(t*.4)%1; r.scale.setScalar(.1+u*.48); r.material.opacity=.7*(1-u); }); } },
  { x:-8, z:-4.6, steh:[-8,-2.5], kasten:[2.4,1.4], treffer:[2.4,2.2,1.4], baue(g){ /* 4 großes Wagenrad, an einen Holzbock gelehnt */
      const bock=gruppe(g,0,0,-.55); box(bock,2.3,.16,.16,HOLZ3,0,1.05,0); [-1,1].forEach(v=>{ strich(bock,[v*1.0,0,-.3],[v*1.0,1.05,0],.07,HOLZ3); strich(bock,[v*1.0,0,.3],[v*1.0,1.05,0],.07,HOLZ3); });
      const w=gruppe(g,0,0,.05); w.rotation.x=-.28; const r=gruppe(w,0,.98,0);
      ring(r,.86,.085,HOLZ2,0,0,0); ring(r,.95,.045,EISEN,0,0,0);
      for(let i=0;i<10;i++){ const a=i*.6283; strich(r,[Math.cos(a)*.15,Math.sin(a)*.15,0],[Math.cos(a)*.82,Math.sin(a)*.82,0],.045,HOLZ); }
      const n=walze(r,.18,.36,HOLZ2,0,0,0); n.rotation.x=Math.PI/2; const n2=walze(r,.2,.08,EISEN,0,0,.16); n2.rotation.x=Math.PI/2; ball(r,.07,SCHWARZ,0,0,.2);
    } },
  { x:12.5, z:-6.9, steh:[12.5,-4.8], kasten:[2.8,1.0], treffer:[2.8,1.6,1.0], baue(g){ /* 5 Holzbank mit Lehne */
      [-1.05,1.05].forEach(x=>{ box(g,.14,.5,.6,HOLZ3,x,.25,0); box(g,.14,.85,.12,HOLZ3,x,.85,-.28); box(g,.12,.08,.62,HOLZ2,x,.82,.0); });
      [-.18,0,.18].forEach(z=>box(g,2.5,.07,.17,HOLZ,0,.53,z+.02));
      [.75,1.0].forEach(y=>box(g,2.5,.15,.06,HOLZ,0,y,-.3));
      box(g,2.2,.07,.07,HOLZ2,0,.2,-.2); [-1.12,1.12].forEach(x=>ball(g,.06,HOLZ2,x,1.12,-.28)); } },
  { x:14, z:5, dreh:-.5, steh:[13.0,7.0], kasten:[2.6,1.7], treffer:[2.5,3.1,.6], baue(g){ /* 6 Stadtplan auf einer Holztafel mit Dach */
      [-1.15,1.15].forEach(x=>{ box(g,.16,2.9,.16,HOLZ2,x,1.45,-.08); ball(g,.1,HOLZ3,x,.06,-.08,1.4,.5,1.4); });
      box(g,2.5,1.95,.1,HOLZ,0,1.85,0); flaeche(g,planBild(),2.32,1.8,0,1.85,.06);
      [-1,1].forEach(v=>{ const d=box(g,1.5,.08,.62,SCHIEFER,v*.68,3.05,.02); d.rotation.z=-v*.32; }); ball(g,.08,GOLD,0,3.3,.02); } },
  { x:7.5, z:-2.8, steh:[7.5,-0.9], r:.5, treffer:[1.1,3.6,1.1], baue(g,k){ /* 7 Fackelpfosten: Holzpfosten mit Feuerkorb und flackernder Flamme */
      walze(g,.45,.3,STEINFARBE,0,.15,0); walze(g,.36,.12,STEINDUNKEL,0,.36,0);
      walze(g,.14,2.6,HOLZ2,0,1.6,0); [.8,1.6,2.4].forEach(y=>walze(g,.155,.08,EISEN,0,y,0));
      rohr(g,.32,.16,.36,EISEN,0,3.05,0,10,true); for(let i=0;i<6;i++){ const a=i*1.047; strich(g,[Math.cos(a)*.16,2.88,Math.sin(a)*.16],[Math.cos(a)*.34,3.25,Math.sin(a)*.34],.025,EISEN); }
      walze(g,.2,.12,0x3a2414,0,3.0,0);
      verschmelze(g); k.verdecker(g,7.5,-2.8,1.0);
      /* Flamme aus weichen Kugeln: außen orange, innen gelb, oben kleine Flammenzungen */
      const fl=lebt(g,0,3.12,0), F=[[0,.12,0,.3,.5,0xff7a1a],[.12,.2,.06,.2,.42,0xff9a2a],[-.12,.18,-.05,.2,.4,0xff9a2a],[0,.22,0,.2,.36,0xffd040],[0,.18,0,.12,.24,0xfff4a0],[.05,.5,0,.1,.18,0xffb030],[-.06,.44,.05,.09,.16,0xffc040]].map((e,i)=>{ const b=ball(fl,1,basis(e[5]),e[0],e[1],e[2]); b.scale.set(e[3],e[4],e[3]); b.castShadow=false; return {b,e,i}; });
      const s=schein(fl,'rgba(255,170,70,.9)',0,.35,0,3.4), s2=schein(fl,'rgba(255,230,140,.9)',0,.25,0,1.4);
      k.anim.push(t=>{ F.forEach(o=>{ const a=1+Math.sin(t*11+o.i*1.7)*.15+Math.sin(t*6.3+o.i)*.1; o.b.scale.set(o.e[3]*(2-a)*.5+o.e[3]*.5,o.e[4]*a,o.e[3]*(2-a)*.5+o.e[3]*.5); o.b.position.y=o.e[1]+(a-1)*.15; }); const a=1+Math.sin(t*13)*.1; s.scale.set(3.4*a,3.4*a,1); s2.scale.set(1.4*(2-a),1.4*(2-a),1); });
      flacker(k,7.5,3.6,-2.8,0xffa050,.9,10); } },
  { x:-4.6, z:1.5, steh:[-4.6,3.3], kasten:[4.6,.5], treffer:[4.6,1.4,.6], baue(g){ /* 8 Pfostenkette: drei Pfosten mit Eisenkette */
      [-2,0,2].forEach(x=>{ walze(g,.16,1.1,STEINFARBE,x,.55,0); walze(g,.2,.12,STEINDUNKEL,x,.06,0); ball(g,.17,STEINDUNKEL,x,1.14,0); ring(g,.07,.025,EISEN,x,.98,.16); });
      [[-2,0],[0,2]].forEach(p=>{ const n=16; for(let i=0;i<=n;i++){ const u=i/n, x=p[0]+.12+u*(p[1]-p[0]-.24), y=.96-.32*(1-Math.pow(2*u-1,2));
        const l=ring(g,.07,.022,EISEN,x,y,.16); l.scale.set(1.3,.85,1); l.rotation.z=(2*u-1)*.4; if(i%2) l.rotation.y=Math.PI/2; } }); } },
  { x:5.8, z:6.4, steh:[4.0,7.6], r:.6, treffer:[1.2,2.3,1.0], baue(g){ /* 9 Meilenstein: gedrungener Sandsteinpfosten mit Pyramidenkopf, eingemeißelten Zahlen und kleinem Wegweiser */
      g.rotation.y=-.5;
      box(g,1.05,.2,1.05,0xb89c70,0,.1,0); box(g,.8,.85,.8,SANDSTEIN,0,.62,0); box(g,.9,.1,.9,0xb89c70,0,1.08,0);
      const kopf=rohr(g,.02,.62,.42,SANDSTEIN,0,1.34,0,4); kopf.rotation.y=Math.PI/4;
      flaeche(g,meilenBild(),.7,.7,0,.64,.405,true);
      walze(g,.05,.75,HOLZ2,0,1.85,0); box(g,.62,.16,.05,HELLHOLZ,.22,2.02,0); const sp=kegel(g,.13,.2,HELLHOLZ,.6,2.02,0); sp.rotation.z=-Math.PI/2; sp.scale.z=.25;
      box(g,.62,.16,.05,HELLHOLZ,-.22,1.8,.02); const sp2=kegel(g,.13,.2,HELLHOLZ,-.6,1.8,.02); sp2.rotation.z=Math.PI/2; sp2.scale.z=.25;
      ball(g,.22,0x6a9a34,-.5,.12,.3,1.2,.5,1); ball(g,.16,0x8cba48,.5,.1,.35,1.2,.5,1); } },
  { x:-7.5, z:8.5, steh:[-5.0,8.5], kasten:[3.6,2.8], treffer:[3.6,1.6,2.8], baue(g,k){ /* 10 Gänsegatter: niedriger Holzzaun im Viereck mit drei Gänsen */
      const BX=1.7, BZ=1.3;
      [[-BX,-BZ],[0,-BZ],[BX,-BZ],[-BX,BZ],[0,BZ],[BX,BZ],[-BX,0],[BX,0]].forEach(p=>{ box(g,.14,.95,.14,HOLZ2,p[0],.47,p[1]); box(g,.18,.06,.18,HOLZ3,p[0],.96,p[1]); });
      [.35,.75].forEach(y=>{ [-BZ,BZ].forEach(z=>box(g,BX*2,.1,.06,HOLZ,0,y,z)); [-BX,BX].forEach(x=>box(g,.06,.1,BZ*2,HOLZ,x,y,0)); });
      box(g,BX*2-.2,.03,BZ*2-.2,0xd8b860,0,.015,0);
      walze(g,.32,.12,STEINFARBE,0,.06,.05); walze(g,.26,.04,mat(WASSER,{emissive:0x183a60}),0,.11,.05);
      [[-1.3,.95],[-1.2,-.95],[1.3,.95],[1.3,-.95]].forEach(e=>ball(g,.06,0xe8c860,e[0],.04,e[1],1.4,.4,1.4));
      const weg=[[-1.0,-.62],[.4,-.75],[1.0,.1],[.5,.75],[-.9,.7]];
      [[WEISS,0xdedad0],[WEISS,0xdedad0],[0xa8a090,0x8a8070]].forEach((c,i)=>{ const v=gans(g,c[0],c[1]); laeufer(k,v.g,weg,.28,i*2.2,4);
        k.anim.push(t=>{ v.hals.rotation.z=-Math.max(0,Math.sin(t*1.5+i*2.1))*1.05; }); }); } }
];

return { titel:'Das Stadttor', breite:B, tiefe:T, himmel:0xe8a070, baue, gegenstaende, verstecke };
})();

/* Raum 2: Der Marktplatz (2D-Raum 2, tuerX 500, Tür-Art Klappe). Draußen am hellen Tag (Raum 1 ist Abend):
   Kopfsteinpflaster, ringsum Fachwerkhäuser in vielen Farben (hinten und an beiden Seiten), bunte Wimpelketten zwischen den Häusern,
   in der Mitte der plätschernde Marktbrunnen, Stände mit gestreiften Planen, dahinter Dächer, ein Stadtturm und grüne Hügel.
   Gegenstände 1 bis 8 wie im 2D-Szenario (Marktwaage, Obstkorb, Preisschild-Tafel, Marktbrunnen, Münztruhe, Marktglocke, Tuchballen, Brotstand),
   9 Käsestand und 10 Puppenbühne sind neu.
   Ausgang: Ein Marktstand auf Rädern versperrt hinten links die Gasse zwischen zwei Häusern. Beim Öffnen rollt er nach rechts zur Seite,
   dahinter liegt die freie, sonnige Gasse. Das Zahlenschloss hängt vorn rechts am Stand.
   Leben: Bäcker und Käsefrau hinter ihren Ständen, ein Tuchhändler, Spaziergänger, spielende Kinder, ein Gaukler mit Bällen, zwei Handpuppen,
   pickende Hühner, Tauben am Brunnen und am Himmel, Wasser im Brunnen, ziehende Wolken. */
RAEUME3D.mittelalterstadt[1] = (function(){
const { HOLZ, HOLZ2, HOLZ3, HELLHOLZ, LAUB, LAUB2, LAUB3, RINDE, STEIN, STEIN2, ROT, GRUEN, BLAU, HELLBLAU, DUNKELBLAU, GELB, ORANGE, CREME, WEISS, SCHWARZ, GOLD, DUNKEL,
  ROSA, LILA, EISEN, LEHM, ZIEGELDACH, SCHIEFER, SANDSTEIN, STROH, BANNERROT, BANNERBLAU, TERRAKOTTA } = MS;
const B=36, T=27;
const AX=-6, AZ=-12.6;            /* Mitte des Marktstands vor der Gasse */
const HZ=-15.95;                  /* Mitte der hinteren Häuserreihe (Vorderseite bei etwa -13.5) */
const SX=20.45;                   /* Mitte der seitlichen Häuserreihen */
const MESSING=0xd8aa40, KAESE=0xf2c440, KAESE2=0xf8e08a, KRUSTE=0xd8962a, BROT=0xc8843a, BROT2=0xa8642a, BROTHELL=0xe8b878, WASSER=0x4aa8e8,
  TAUBE=0x8e93a2, TAUBE2=0x6a6f80, KORB=0xc89a50, KORB2=0x8a6228, BRUNNEN=0xb8b2a4, BRUNNEN2=0x948e80;
const lebt=(par,x,y,z)=>{ const g=gruppe(par,x,y,z); g.userData.lebendig=true; return g; };
const bis1=v=>Math.max(0,Math.min(1,v));
const weich=v=>{ const a=bis1(v); return a*a*(3-2*a); };

/* ---------- Bilder ---------- */
function himmelBild(){
  return bild(4,256,(g)=>{ const v=g.createLinearGradient(0,0,0,256); [[0,'#3c8ee0'],[.3,'#72b6ee'],[.47,'#bfe0f8'],[.5,'#e6f2fc'],[1,'#eef4f8']].forEach(s=>v.addColorStop(s[0],s[1])); g.fillStyle=v; g.fillRect(0,0,4,256); });
}
/* Preisschild-Tafel: Brot, Apfel und Käse mit 1, 2 und 3 Münzen, ohne Schrift */
function preisBild(){
  return bild(512,512,(g)=>{ g.fillStyle='#ecd49c'; g.fillRect(0,0,512,512); g.strokeStyle='#7a5228'; g.lineWidth=18; g.strokeRect(9,9,494,494);
    g.lineWidth=4; g.strokeStyle='rgba(122,82,40,.5)'; [176,336].forEach(y=>{ g.beginPath(); g.moveTo(34,y); g.lineTo(478,y); g.stroke(); });
    g.fillStyle='#c8843a'; g.beginPath(); g.ellipse(124,96,76,42,0,0,7); g.fill(); g.strokeStyle='#8a5020'; g.lineWidth=7; [-34,0,34].forEach(d=>{ g.beginPath(); g.moveTo(108+d,68); g.lineTo(138+d,122); g.stroke(); });
    g.fillStyle='#d83a2a'; g.beginPath(); g.arc(124,262,50,0,7); g.fill(); g.fillStyle='rgba(255,255,255,.35)'; g.beginPath(); g.arc(106,244,14,0,7); g.fill();
    g.fillStyle='#5a3a1c'; g.fillRect(120,196,8,26); g.fillStyle='#4a9a3a'; g.beginPath(); g.ellipse(148,206,22,10,-.5,0,7); g.fill();
    g.fillStyle='#f2c440'; g.beginPath(); g.moveTo(56,462); g.lineTo(196,462); g.lineTo(196,378); g.closePath(); g.fill(); g.fillStyle='#d89a28'; g.fillRect(56,456,140,8);
    g.fillStyle='#e0a830'; [[160,440,11],[178,410,8],[128,448,7]].forEach(c=>{ g.beginPath(); g.arc(c[0],c[1],c[2],0,7); g.fill(); });
    [96,256,420].forEach((y,k)=>{ for(let j=0;j<=k;j++){ const x=296+j*72; g.fillStyle='#e8b830'; g.beginPath(); g.arc(x,y,30,0,7); g.fill(); g.strokeStyle='#a07010'; g.lineWidth=6; g.stroke(); g.lineWidth=3; g.beginPath(); g.arc(x,y,15,0,7); g.stroke(); } }); });
}

/* kleinteiliges Kopfsteinpflaster: 12 Reihen mit je 12 runden Steinen in vielen Grau-, Braun- und Beigetönen */
function kopfsteinBild(){
  const F=[[150,144,136],[170,158,140],[128,122,118],[182,168,146],[140,126,108],[160,152,150],[118,110,100],[176,150,124]];
  return bild(512,512,(g)=>{ g.fillStyle='#4a4038'; g.fillRect(0,0,512,512);
    const s=512/12;
    for(let r=0;r<12;r++) for(let c=-1;c<13;c++){ const x=c*s+(r%2)*s/2, y=r*s, f=F[Math.floor(zufall()*F.length)], v=Math.floor(zufall()*20)-10, w=s*(.4+zufall()*.06), h=s*(.38+zufall()*.06);
      const mal=xx=>{ g.fillStyle='rgb('+(f[0]+v)+','+(f[1]+v)+','+(f[2]+v)+')'; g.beginPath(); g.ellipse(xx+s/2,y+s/2,w,h,zufall()*.4-.2,0,7); g.fill();
        g.fillStyle='rgba(255,250,235,.16)'; g.beginPath(); g.ellipse(xx+s/2-w*.25,y+s/2-h*.3,w*.5,h*.35,0,0,7); g.fill();
        g.fillStyle='rgba(30,24,18,.18)'; g.beginPath(); g.ellipse(xx+s/2+w*.2,y+s/2+h*.45,w*.7,h*.25,0,0,7); g.fill(); };
      mal(x); if(x<s) mal(x+512); if(x>512-s) mal(x-512); }
    for(let i=0;i<160;i++){ g.fillStyle=i%2?'rgba(90,120,60,.5)':'rgba(40,32,26,.4)'; g.fillRect(zufall()*510,zufall()*510,2+zufall()*3,2); } });
}

/* ---------- Bauteile ---------- */
/* Marktstand mit gestreifter Plane (Vorderseite +z, Fuß bei y=0). b Breite, t Tiefe, f1/f2 Streifenfarben, n Streifen */
function stand(g,b,t,f1,f2,n){
  const H=2.6, zf=t/2, zb=-t/2;
  [-1,1].forEach(v=>{ box(g,.14,H,.14,HOLZ2,v*(b/2-.08),H/2,zf-.08); box(g,.14,H+.5,.14,HOLZ2,v*(b/2-.08),(H+.5)/2,zb+.08); box(g,.1,.1,t,HOLZ2,v*(b/2-.08),2.2,0); });
  box(g,b,.12,t*.62,HELLHOLZ,0,1.02,zf-t*.31);
  box(g,b-.2,.92,.08,HOLZ,0,.5,zf-.06); box(g,b-.2,.07,.1,HOLZ3,0,.94,zf-.02); box(g,b-.2,.07,.1,HOLZ3,0,.12,zf-.02);
  for(let i=1;i<4;i++) box(g,.05,.8,.1,HOLZ3,-b/2+.1+i*(b-.2)/4,.52,zf-.02);
  const m=n||7, dy=.5, lz=t+.5, len=Math.hypot(lz,dy), a=Math.atan2(dy,lz);
  for(let i=0;i<m;i++){ const p=box(g,b/m+.01,.05,len,i%2?f2:f1,-b/2+(i+.5)*b/m,H+.29,(zb+zf+.5)/2); p.rotation.x=a; }
  for(let i=0;i<m;i++) ball(g,b/m/2,i%2?f2:f1,-b/2+(i+.5)*b/m,H-.12,zf+.5,1,.7,.18);
}
/* loses Stroh: blasse, unruhige Kuppel mit abstehenden Halmen. Mitte (x,y,z), Breite b, Tiefe t, Höhe h */
function stroh(g,x,y,z,b,t,h){
  const F=[0xe6d6a2,0xd8c48a,0xeee0b4,0xcbb47a];
  for(let i=0;i<9;i++){ const a=i*2.4, r=i?.3+(i%3)*.12:0; ball(g,Math.min(b,t)*(.32-(i?.08:0)),F[i%4],x+Math.cos(a)*r*b*.5,y+h*(i?.35:.5),z+Math.sin(a)*r*t*.5,1.2,h/Math.min(b,t)*1.3,1); }
  for(let i=0;i<26;i++){ const a=i*1.7, r=.35+(i%4)*.06, px=x+Math.cos(a)*r*b, pz=z+Math.sin(a)*r*t, py=y+h*(.2+(i%5)*.15);
    const s=box(g,.025,.02,.32+(i%3)*.1,F[(i+1)%4],px,py,pz); s.rotation.y=a+.4; s.rotation.x=(i%2?.5:-.4); }
}

/* Wimpelkette: Seil zwischen zwei Punkten mit Durchhang, Wimpel als Instanzen in L */
function wimpelkette(par,L,a,b,durch){
  const dx=b[0]-a[0], dz=b[2]-a[2], len=Math.hypot(dx,dz), n=Math.floor(len/.62), F=[BANNERROT,GELB,BANNERBLAU,WEISS,0x3a9a4a,ORANGE], dreh=Math.atan2(-dz,dx);
  let vor=a;
  for(let i=1;i<=n;i++){ const u=i/n, p=[a[0]+dx*u,a[1]+(b[1]-a[1])*u-durch*4*u*(1-u),a[2]+dz*u]; strich(par,vor,p,.018,0x5a4a3a); vor=p;
    if(i<n) L.push([p[0],p[1]-.24,p[2],.2,.42,.04,F[i%F.length],dreh,0,Math.PI]); }
}
/* Rad mit Speichen, Achse entlang z (für den Ausgang) */
function rad(par,x,y,z){
  const g=lebt(par,x,y,z); ring(g,.46,.06,HOLZ3,0,0,0); ring(g,.4,.035,EISEN,0,0,.02);
  for(let i=0;i<4;i++){ const s=box(g,.88,.06,.06,HOLZ2,0,0,0); s.rotation.z=i*Math.PI/4; }
  const nabe=walze(g,.1,.16,HOLZ3,0,0,0); nabe.rotation.x=Math.PI/2; verschmelze(g); return g;
}
/* Huhn, schaut nach +x (für laeufer). Rückgabe { o, kopf } */
function huhn(par,farbe,kamm){
  const o=lebt(par,0,0,0), r=gruppe(o,0,0,0);
  ball(r,.24,farbe,0,.42,0,1.25,1,.9); ball(r,.17,farbe,-.27,.58,0,.7,1.25,.55); ball(r,.13,farbe===WEISS?0xe8e0d0:0x8a4a1c,-.05,.44,.16,1.3,.7,.35); ball(r,.13,farbe===WEISS?0xe8e0d0:0x8a4a1c,-.05,.44,-.16,1.3,.7,.35);
  [-1,1].forEach(v=>{ strich(r,[0,.22,v*.08],[.02,0,v*.08],.025,ORANGE); box(r,.12,.02,.07,ORANGE,.05,.01,v*.08); });
  verschmelze(r);
  const kopf=lebt(o,.22,.55,0); ball(kopf,.12,farbe,.06,.12,0); ball(kopf,.07,kamm||ROT,.06,.25,0,1.1,.8,.35); kegel(kopf,.035,.1,ORANGE,.2,.11,0).rotation.z=-Math.PI/2;
  ball(kopf,.04,ROT,.14,.02,0,.6,1,.4); [-1,1].forEach(v=>ball(kopf,.022,SCHWARZ,.13,.15,v*.08)); verschmelze(kopf);
  return { o, kopf };
}
/* Taube am Boden, pickt. Rückgabe Gruppe */
function taube(k,par,x,z,dreh,p){
  const o=lebt(par,x,0,z); o.rotation.y=dreh; const r=gruppe(o,0,0,0);
  ball(r,.16,TAUBE,0,.22,0,1.35,.9,.85); ball(r,.1,TAUBE2,-.2,.24,0,1.2,.35,.7); ball(r,.09,0x6a8a8a,.12,.28,0,.8,.9,.9);
  [-1,1].forEach(v=>{ ball(r,.1,TAUBE2,-.04,.25,v*.1,1.4,.5,.3); strich(r,[0,.1,v*.05],[.02,0,v*.05],.015,0xd87a6a); }); verschmelze(r);
  const kopf=lebt(o,.18,.32,0); ball(kopf,.075,TAUBE,.04,.05,0); kegel(kopf,.02,.06,0x4a4a4a,.13,.04,0).rotation.z=-Math.PI/2; [-1,1].forEach(v=>ball(kopf,.015,0xe8702a,.08,.08,v*.05)); verschmelze(kopf);
  k.anim.push(t=>{ const u=Math.sin(t*2.6+p); kopf.rotation.z=u>.4?-(u-.4)*1.6:0; o.rotation.y=dreh+Math.sin(t*.4+p)*.6; });
  return o;
}
/* Mensch, der einen Weg entlang läuft (laeufer dreht nach +x, die Figur schaut nach +z, darum innen um 90 Grad gedreht) */
function geher(k,o,weg,tempo,start,kind){
  const h=lebt(k.scene,0,0,0), f=kind?MS.kind(k,h,0,0,Math.PI/2,o):MS.person(k,h,0,0,Math.PI/2,o);
  laeufer(k,h,weg,tempo,start,kind?9:5);
  const p=start||0; k.anim.push(t=>{ f.armL.rotation.x=Math.sin(t*5+p)*.4; f.rumpf.rotation.z=Math.sin(t*5+p)*.03; });
  return f;
}

/* ---------- Himmel, Hügel, Häuser ---------- */
function umgebung(k,sc){
  const kuppel=new THREE.Mesh(new THREE.SphereGeometry(90,28,18),new THREE.MeshBasicMaterial({map:himmelBild(),side:THREE.BackSide,depthWrite:false})); kuppel.frustumCulled=false; kuppel.renderOrder=-10; sc.add(kuppel);
  schein(sc,'rgba(255,248,215,.95)',-30,44,-56,26);
  /* Pflaster weit hinaus, damit beim Drehen keine Löcher entstehen */
  { const t=kopfsteinBild(); t.wrapS=t.wrapT=THREE.RepeatWrapping; t.repeat.set(240/5,240/5);
    const m=new THREE.Mesh(new THREE.PlaneGeometry(240,240),new THREE.MeshLambertMaterial({map:t})); m.rotation.x=-Math.PI/2; m.position.y=-.01; m.receiveShadow=true; sc.add(m); }
  /* grüne Hügel in der Ferne, auf einem ein runder Stadtturm */
  const H=[]; for(let i=0;i<30;i++){ const a=i/30*6.283+zufall()*.1, r=64+zufall()*16, s=12+zufall()*10; H.push([Math.cos(a)*r,-s*.35,Math.sin(a)*r-4,s*1.4,s*.75,s,[LAUB,LAUB2,LAUB3,0x5a9a3a][i%4]]); }
  MS.viele(sc,GEO.sph,H);
  { const g=gruppe(sc,-22,0,-46); rohr(g,2.6,2.9,22,SANDSTEIN,0,11,0,16); for(let i=0;i<10;i++){ const a=i*.628; box(g,.9,1,.9,SANDSTEIN,Math.cos(a)*2.6,22.4,Math.sin(a)*2.6); }
    kegel(g,3.4,5,ZIEGELDACH,0,25.4,0); walze(g,.06,2,DUNKEL,0,28.6,0); const f=box(g,1.4,.7,.05,BANNERBLAU,.72,29.2,0); f.castShadow=false;
    [6,10,14,18].forEach(y=>box(g,.6,1,.1,0x2a2a34,0,y,2.85)); verschmelze(g); }
  /* ziehende Wolken */
  [[-34,30,-58,1],[14,34,-64,.9],[44,28,-38,.8],[-56,30,-26,1.1],[4,38,-72,.7],[30,32,30,.9]].forEach((e,i)=>{ const w=lebt(sc,e[0],e[1],e[2]); w.scale.setScalar(e[3]*2.4);
    [[0,0,0,2.4,.8],[-2,-.3,.2,1.7,.6],[2.2,-.2,-.2,1.9,.65],[.6,.5,.1,1.4,.6]].forEach(c=>ball(w,c[3],basis(0xffffff),c[0],c[1],c[2],1,c[4]/c[3],.8)); verschmelze(w);
    k.anim.push(t=>{ w.position.x=e[0]+((t*.35+i*17)%100)-50; }); });
}
function haeuser(k,sc){
  const hinten=k.wand('hinten'), links=k.wand('links'), rechts=k.wand('rechts');
  /* hintere Reihe mit der Lücke für die Gasse (x -8 bis -4) */
  [[-18,8,7.2,0xf2d9a0,ZIEGELDACH],[-11,6,6.4,0xe8b8a4,SCHIEFER],[-1,6,7.0,0xc8dcec,ZIEGELDACH],[5.3,6.6,6.4,LEHM,0x8a3a24],[11.7,6.2,7.6,0xd4e6bc,ZIEGELDACH],[18.1,6.6,6.6,0xf0c8d8,SCHIEFER]]
    .forEach(e=>MS.fachwerkhaus(hinten,e[0],HZ,e[1],e[2],e[3],e[4],0,false));
  /* Dächer der zweiten Reihe */
  [[-17,8,9.6,0xf4ece0,SCHIEFER],[-12,6,10.2,0xf2d9a0,ZIEGELDACH],[3,7,9.8,0xe8c8a8,ZIEGELDACH],[11,8,9.2,0xc8dcec,0x8a3a24],[19,7,10,LEHM,ZIEGELDACH]]
    .forEach(e=>MS.fachwerkhaus(hinten,e[0],-25,e[1],e[2],e[3],e[4],0,false));
  /* Gasse hinter dem Stand: zwei lange Hauswände, hinten ein sonniges Haus */
  [-1,1].forEach(v=>{ const x=AX+v*2.6, c=v<0?0xf0dcc0:0xe6d2b4; box(hinten,1.2,7,16,c,x,3.5,-26); box(hinten,1.3,.25,16,0x4a2c16,x,2.8,-26);
    for(let z=-20;z>=-32;z-=3){ box(hinten,.1,.9,.7,0x3a4a5a,x-v*.62,4.6,z); box(hinten,.14,.1,.9,HOLZ2,x-v*.64,4.1,z); box(hinten,.24,.22,.7,v<0?0x3a9a4a:0xd8403a,x-v*.7,4.05,z); } });
  MS.fachwerkhaus(hinten,AX,-37,6,6.6,0xf8e6a8,ZIEGELDACH,0,false);
  wimpelLane(hinten);
  /* linke und rechte Reihe (Vorderseite zum Platz) und die Dächer dahinter */
  const SEITE=[[-10.5,6,6.8,0xd4e6bc,ZIEGELDACH],[-4.3,6.4,7.4,0xf2d9a0,SCHIEFER],[2,6.2,6.6,0xf0c8d8,ZIEGELDACH],[8.2,6.2,7.2,0xc8dcec,0x8a3a24],[14.4,6.2,6.8,LEHM,ZIEGELDACH]];
  SEITE.forEach((e,i)=>{ MS.fachwerkhaus(links,-SX,e[0],e[1],e[2],e[3],e[4],Math.PI/2,false); const f=SEITE[(i+2)%5]; MS.fachwerkhaus(rechts,SX,e[0],e[1],e[2]-.2+(i%2)*.6,f[3],f[4],-Math.PI/2,false); });
  [[-8,9.4],[2,10],[12,9.2]].forEach((e,i)=>{ MS.fachwerkhaus(links,-29,e[0],9,e[1],[0xf4ece0,0xe8c8a8,0xf2d9a0][i],SCHIEFER,Math.PI/2,false); MS.fachwerkhaus(rechts,29,e[0]+2,9,e[1]+.4,[0xe8b8a4,0xf4ece0,0xd4e6bc][i],ZIEGELDACH,-Math.PI/2,false); });
  /* Blumenkästen und Töpfe an den Hauswänden (klein, als Instanzen) */
  const P=[], BL=[];
  [-20.5,-17.6,-12.4,-9.4,2.4,4.2,8.4,14.2,15.8,19.6].forEach((x,i)=>{ if(x>-8.6&&x<-3.4) return; P.push([x,.25,-13.25,.24,.5,.24,TERRAKOTTA]); for(let j=0;j<4;j++) BL.push([x+(j%2?.1:-.1),.58+(j>>1)*.1,-13.25+(j>>1?.08:-.08),.09,.09,.09,[ROT,GELB,ROSA,WEISS][(i+j)%4]]); });
  MS.viele(sc,GEO.cyl,P); MS.viele(sc,GEO.sph,BL);
  [hinten,links,rechts].forEach(verschmelze);
  /* vordere Häuser weit weg (nur beim Umschauen zu sehen) */
  const vorn=gruppe(sc,0,0,0);
  [[-24,7,7.4,0xf2d9a0],[-17,7,6.8,0xc8dcec],[-10,7,7.6,0xf0c8d8],[-3,7,7,LEHM],[4,7,7.4,0xd4e6bc],[11,7,6.8,0xe8b8a4],[18,7,7.6,0xf2d9a0],[25,7,7,0xc8dcec]]
    .forEach((e,i)=>MS.fachwerkhaus(vorn,e[0],40,e[1],e[2],e[3],i%2?SCHIEFER:ZIEGELDACH,Math.PI,false));
  verschmelze(vorn);
}
/* bunte Wimpel quer über die Gasse */
function wimpelLane(par){ const L=[]; for(let z=-19;z>=-31;z-=6) wimpelkette(par,L,[AX-2,5.8,z],[AX+2,5.8,z],.5); MS.viele(par,new THREE.ConeGeometry(1,1,3),L); }

/* ---------- Ausgang: Marktstand auf Rädern vor der Gasse ---------- */
function baueTuer(k,sc){
  const g=lebt(sc,AX,0,AZ), w=gruppe(g,0,0,0), WAGEN=0x3a7a4a, LEISTE=0xe8c048;
  /* Wagenkasten mit gelben Leisten und Brettern */
  box(w,4.2,.95,1.3,WAGEN,0,1.0,0); box(w,4.3,.1,1.4,LEISTE,0,1.52,0); box(w,4.3,.1,1.4,LEISTE,0,.5,0);
  for(let i=0;i<5;i++) box(w,.06,.8,.06,0x2a5a36,-1.7+i*.85,1.0,.66);
  [-1.5,-.5].forEach(x=>{ box(w,.6,.4,.04,LEISTE,x,1.0,.67); box(w,.4,.22,.05,WAGEN,x,1.0,.68); });
  /* Pfosten, Theke und Plane rot-gelb */
  [-1,1].forEach(v=>{ box(w,.14,1.5,.14,HOLZ2,v*2.0,2.3,.58); box(w,.14,1.9,.14,HOLZ2,v*2.0,2.5,-.58); });
  const n=8, lz=1.6, dy=.42, len=Math.hypot(lz,dy), a=Math.atan2(dy,lz);
  for(let i=0;i<n;i++){ const p=box(w,4.3/n+.01,.06,len,i%2?GELB:BANNERROT,-2.15+(i+.5)*4.3/n,3.25,.1); p.rotation.x=a; ball(w,4.3/n/2,i%2?GELB:BANNERROT,-2.15+(i+.5)*4.3/n,2.92,.9,1,.7,.18); }
  /* Holzwaren: Schüsseln, Becher, Kochlöffel an der Rückwand (über der Klappe zu sehen) */
  box(w,4.0,1.3,.08,HELLHOLZ,0,2.25,-.6);
  for(let i=0;i<7;i++){ const x=-1.6+i*.52; strich(w,[x,2.75,-.52],[x,2.15,-.52],.03,HOLZ); ball(w,.08,HOLZ,x,2.08,-.5,1,1.3,.5); }
  [[-1.3,0],[-.3,.1],[1.5,-.1]].forEach((e,i)=>{ rohr(w,.32,.2,.18,i%2?HOLZ:HELLHOLZ,e[0],1.66,e[1],12); rohr(w,.28,.18,.16,i%2?HELLHOLZ:HOLZ,e[0],1.82,e[1],12); });
  [.5,.85].forEach(x=>{ rohr(w,.12,.1,.3,HOLZ2,x,1.72,.15,10); });
  /* geschlossene Klappe vorn über der Theke, darauf das Zahlenschloss */
  box(w,4.0,.92,.07,HELLHOLZ,0,2.02,.66); box(w,4.1,.08,.1,LEISTE,0,2.5,.67); box(w,4.1,.08,.1,LEISTE,0,1.56,.67);
  for(let i=0;i<6;i++) box(w,.04,.84,.09,HOLZ,-1.67+i*.67,2.02,.67);
  [-1.2,.2].forEach(x=>{ box(w,.3,.06,.1,0x3a3d44,x,2.3,.7); box(w,.3,.06,.1,0x3a3d44,x,1.74,.7); });
  verschmelze(w);
  /* Räder (Achse entlang z): rollen beim Öffnen */
  const raeder=[[-1.4,.73],[1.4,.73],[-1.4,-.73],[1.4,-.73]].map(e=>rad(g,e[0],.5,e[1]));
  /* Zahlenschloss vorn rechts auf einer hellen Platte */
  const zs=MS.zahlenschloss(g,1.25,2.02,.84); zs.scale.setScalar(1.1); box(zs,1.1,.86,.08,0xfff6e0,0,0,-.1); verschmelze(zs);
  k.kasten(AX,-12.6,4.5,1.7);
  return ausgang(k,{ name:'Marktstand', einfach:'Markt-Stand', steh:[AX,-10.5], durch:[AX,-19.5],
    treffer:{x:AX,y:1.7,z:AZ+.2,b:4.5,h:3.4,t:1.6}, schildOben:[AX,4.3,AZ+.4], glanz:[AX+1.25,2.05,AZ+1.1],
    bewege:(auf)=>{ const s=weich((auf-.05)/.9), d=s*4.7; g.position.x=AX+d; raeder.forEach(r=>r.rotation.z=-d/.46); } });
}

/* ---------- Deko ---------- */
function deko(k,sc){
  const d=gruppe(sc,0,0,0);
  /* Töpferstand links (blau-weiß): Krüge und Töpfe */
  { const g=gruppe(d,-15.5,0,6.0); g.rotation.y=Math.PI/2; stand(g,3.2,1.5,BANNERBLAU,WEISS,7);
    [[-1.2,.25],[-.6,.35],[0,.2],[.6,.35],[1.2,.25]].forEach((e,i)=>{ const c=[TERRAKOTTA,0xb8643a,0x6a8aa8][i%3]; rohr(g,.14,.2,.34,c,e[0],1.25,e[1],10); ball(g,.17,c,e[0],1.36,e[1],1,.6,1); walze(g,.08,.12,c,e[0],1.5,e[1]); });
    [[-1.3,1.2],[1.3,1.1]].forEach(e=>{ rohr(g,.22,.3,.55,TERRAKOTTA,e[0],.28,e[1],10); ball(g,.26,TERRAKOTTA,e[0],.6,e[1],1,.5,1); }); }
  k.kasten(-15.5,6.0,2.0,3.6);
  /* Blumenstand rechts (grün-weiß): Eimer mit Blumen */
  { const g=gruppe(d,15.5,0,9.5); g.rotation.y=-Math.PI/2; stand(g,3.2,1.5,0x3a9a4a,WEISS,7);
    for(let i=0;i<5;i++){ const x=-1.2+i*.6; rohr(g,.18,.14,.32,0x9aa0a8,x,1.24,.2,10); for(let j=0;j<6;j++){ const a=j*1.05; strich(g,[x,1.3,.2],[x+Math.cos(a)*.14,1.72,.2+Math.sin(a)*.14],.015,LAUB3); ball(g,.08,[ROT,GELB,LILA,WEISS,ROSA][(i+j)%5],x+Math.cos(a)*.14,1.75,.2+Math.sin(a)*.14); } }
    [[-1.3,1.15],[1.3,1.15]].forEach(e=>{ rohr(g,.26,.22,.4,0x9aa0a8,e[0],.2,e[1],10); ball(g,.3,LAUB2,e[0],.6,e[1],1,.6,1); for(let j=0;j<5;j++) ball(g,.08,[ROT,GELB,ROSA][j%3],e[0]+Math.cos(j*1.3)*.2,.78,e[1]+Math.sin(j*1.3)*.2); }); }
  k.kasten(15.5,9.5,2.0,3.6);
  /* Fässer in der Ecke hinten links */
  [[-17.1,-12.7],[-16.0,-12.9]].forEach((e,i)=>{ rohr(d,.42,.42,1.0,HOLZ,e[0],.5,e[1],12); ball(d,.46,HOLZ,e[0],.5,e[1],1,.75,1); [.15,.85].forEach(y=>rohr(d,.45,.45,.06,EISEN,e[0],y,e[1],12)); walze(d,.4,.02,HOLZ2,e[0],1.01,e[1]); k.kreis(e[0],e[1],.5); });
  /* Handkarren mit losem Stroh hinten links an der Seite (Deichsel nach hinten) */
  { const g=gruppe(d,-16.4,0,-5.6); g.rotation.y=Math.PI/2; box(g,2.0,.12,1.2,HOLZ,0,.7,0); [-1,1].forEach(v=>{ box(g,2.0,.4,.08,HOLZ2,0,.95,v*.6); ring(g,.45,.06,HOLZ3,-.3,.45,v*.68); });
    strich(g,[1,.75,.4],[2.0,.5,.4],.05,HOLZ2); strich(g,[1,.75,-.4],[2.0,.5,-.4],.05,HOLZ2); stroh(g,-.1,.8,0,1.6,1.0,.55); }
  k.kasten(-16.4,-6.0,1.6,3.4);
  /* Handkarren mit Kohlköpfen hinten rechts: dicke Köpfe mit großen, abstehenden Blättern */
  { const g=gruppe(d,16.0,0,-11.6); box(g,2.0,.12,1.2,HOLZ,0,.7,0); [-1,1].forEach(v=>{ box(g,2.0,.36,.08,HOLZ2,0,.93,v*.6); ring(g,.45,.06,HOLZ3,-.3,.45,v*.68); });
    box(g,.08,.36,1.2,HOLZ2,-1.0,.93,0); strich(g,[1,.75,.4],[2.0,.5,.4],.05,HOLZ2); strich(g,[1,.75,-.4],[2.0,.5,-.4],.05,HOLZ2);
    [[-.6,-.3],[-.6,.3],[0,-.3],[0,.3],[.6,-.3],[.6,.3],[-.3,0,1],[.3,0,1]].forEach((e,i)=>{ const y=1.0+(e[2]?.24:0);
      ball(g,.2,0xb8d88a,e[0],y,e[1],1,.9,1);
      for(let j=0;j<6;j++){ const a=j*1.047+i, s=ball(g,.2,j%2?0x4a8a3a:0x5a9a44,e[0]+Math.cos(a)*.17,y-.02,e[1]+Math.sin(a)*.17,1,.14,.75); s.rotation.y=-a; s.rotation.z=.5*Math.cos(a); s.rotation.x=-.5*Math.sin(a); } }); }
  k.kasten(16.0,-11.6,3.0,1.6);
  /* Linde mit runder Bank vorn links */
  { const t=MS.laubbaum(sc,-16.2,12.0,7); k.verdecker(t,-16.2,12.0,2.2); }
  { const g=gruppe(d,-16.2,0,12.0); for(let i=0;i<10;i++){ const a=i*.628, s=box(g,.7,.08,.4,HELLHOLZ,Math.cos(a)*.9,.48,Math.sin(a)*.9); s.rotation.y=-a+Math.PI/2; } [0,2.1,4.2].forEach(a=>box(g,.12,.45,.12,HOLZ2,Math.cos(a)*.9,.22,Math.sin(a)*.9)); }
  k.kreis(-16.2,12.0,1.3);
  /* Bank vorn */
  { const g=gruppe(d,3.5,0,12.9); [-.8,.8].forEach(x=>box(g,.12,.45,.4,HOLZ2,x,.22,0)); box(g,2.0,.1,.48,HOLZ,0,.48,0); }
  k.kasten(3.5,12.9,2.1,.6);
  /* Kisten mit losem, blassem Stroh (ohne Ware) */
  [[9.0,4.6,.3],[14.6,1.0,-.2]].forEach(e=>{ const g=gruppe(d,e[0],0,e[1]); g.rotation.y=e[2]; box(g,.9,.55,.7,HELLHOLZ,0,.28,0); box(g,.92,.06,.72,HOLZ2,0,.42,0); stroh(g,0,.5,0,.8,.6,.22); k.kasten(e[0],e[1],1.0,1.0); });
  /* Steinkreis um den Brunnen im Pflaster, Strohhalme und Körner auf dem Boden */
  { const S=[], H=[]; for(let i=0;i<44;i++){ const a=i/44*6.283; S.push([1.5+Math.cos(a)*2.75,.012,-2.5+Math.sin(a)*2.75,.2,.025,.32,i%2?0xd8ccb4:0xc4b49a,-a]); }
    for(let i=0;i<70;i++){ const x=-17+zufall()*34, z=-12.5+zufall()*25; H.push([x,.012,z,.025,.012,.12+zufall()*.1,i%3?0xe0c060:0xc8a048,zufall()*3]); }
    /* dunkles Steinband quer über den Platz */
    for(let x=-17.6;x<17.6;x+=.4) S.push([x,.01,-7.9,.36,.02,.22,Math.round(x*2.5)%2?0x726a60:0x625a52]);
    MS.viele(sc,GEO.box,S); MS.viele(sc,GEO.box,H);
    /* kleine dunkle Pfütze */
    [[2.6,5.9,.55,.35],[2.95,6.15,.4,.3],[2.3,6.2,.3,.22]].forEach(e=>{ const m=walze(sc,1,.01,mat(0x4a5864,{emissive:0x101820}),e[0],.013,e[1]); m.scale.set(e[2],.01,e[3]); m.castShadow=false; }); }
  /* Marktleben vorn und in der Mitte: Blumenkübel, Fässer, Strohhaufen */
  [[-1.2,4.4],[4.0,4.0],[-9.4,-12.8]].forEach((e,i)=>{ const g=gruppe(d,e[0],0,e[1]); rohr(g,.5,.4,.6,BRUNNEN2,0,.3,0,8); walze(g,.46,.04,0x5a3a1c,0,.6,0); ball(g,.42,LAUB2,0,.78,0,1,.55,1);
    for(let j=0;j<9;j++){ const a=j*.7; ball(g,.09,[ROT,GELB,ROSA,WEISS,LILA][(i+j)%5],Math.cos(a)*.28,.95+(j%2)*.04,Math.sin(a)*.28); } k.kreis(e[0],e[1],.6); });
  [[10.0,9.4],[10.6,8.6]].forEach(e=>{ rohr(d,.42,.42,1.0,HOLZ,e[0],.5,e[1],12); ball(d,.46,HOLZ,e[0],.5,e[1],1,.75,1); [.15,.85].forEach(y=>rohr(d,.45,.45,.06,EISEN,e[0],y,e[1],12)); walze(d,.4,.02,HOLZ2,e[0],1.01,e[1]); k.kreis(e[0],e[1],.5); });
  { const g=gruppe(d,-11.6,0,8.6); stroh(g,0,0,0,1.7,1.4,.7); for(let i=0;i<14;i++){ const s=box(g,.025,.015,.35,0xe6d6a2,Math.cos(i*1.3)*1.1,.02,Math.sin(i*1.3)*.95); s.rotation.y=i; } }
  k.kreis(-11.6,8.6,.9);
  /* niedrige Deko vorn nahe der Mitte: Fass, leere Holzkiste, kleiner Blumenkübel */
  { rohr(d,.38,.38,.85,HOLZ,-2.4,.43,12.9,12); ball(d,.42,HOLZ,-2.4,.43,12.9,1,.7,1); [.12,.73].forEach(y=>rohr(d,.41,.41,.05,EISEN,-2.4,y,12.9,12)); walze(d,.36,.02,HOLZ2,-2.4,.86,12.9); k.kreis(-2.4,12.9,.45);
    const g=gruppe(d,-3.6,0,12.6); g.rotation.y=.3; box(g,.8,.45,.6,HELLHOLZ,0,.23,0); box(g,.82,.05,.62,HOLZ2,0,.36,0); box(g,.7,.04,.5,HOLZ3,0,.46,0); k.kasten(-3.6,12.6,1.0,.9);
    const b=gruppe(d,1.6,0,12.95); rohr(b,.36,.28,.45,BRUNNEN2,0,.23,0,8); ball(b,.3,LAUB2,0,.52,0,1,.5,1); for(let j=0;j<6;j++){ const a=j*1.05; ball(b,.07,[ROT,WEISS,GELB][j%3],Math.cos(a)*.18,.64,Math.sin(a)*.18); } k.kreis(1.6,12.95,.45); }
  /* niedrige Deko am vorderen Rand: kleine Blumenkübel, Kiste mit Blumentöpfen */
  [[-6.5,12.9],[8.2,13.0]].forEach((e,i)=>{ const g=gruppe(d,e[0],0,e[1]); rohr(g,.4,.32,.5,BRUNNEN2,0,.25,0,8); ball(g,.34,LAUB2,0,.6,0,1,.5,1);
    for(let j=0;j<7;j++){ const a=j*.9; ball(g,.08,[ROT,GELB,WEISS,ROSA][(i+j)%4],Math.cos(a)*.22,.74,Math.sin(a)*.22); } k.kreis(e[0],e[1],.5); });
  { const g=gruppe(d,-12.4,0,12.9); box(g,1.0,.4,.6,HELLHOLZ,0,.2,0); [-.3,0,.3].forEach((x,i)=>{ rohr(g,.12,.09,.18,TERRAKOTTA,x,.49,0,8); ball(g,.12,[ROT,GELB,LILA][i],x,.64,0,1,.8,1); }); }
  k.kasten(-12.4,12.9,1.1,.7);
  /* Wimpelketten zwischen den Häusern */
  { const L=[];
    wimpelkette(d,L,[-17.95,6.2,-6.5],[-9,6.1,-13.35],.8);
    wimpelkette(d,L,[-9,6.1,-13.35],[-3,6.1,-13.35],.45);
    wimpelkette(d,L,[2,6.2,-13.35],[17.95,6.2,-5],1.0);
    MS.viele(sc,new THREE.ConeGeometry(1,1,3),L); }
  MS.sparsam(d);
}

/* ---------- Leben ---------- */
function leben(k,sc){
  /* Spaziergänger: Frau und Mann um den Brunnen */
  const RUND=[[-3,-7],[6.5,-7],[7.5,-1.5],[5.5,2.8],[-2.5,2.5],[-3.5,-2.5]];
  geher(k,{ farbe:0xc0504a, rock:true, haar:0x8a4a1c, kappe:0xf4f0e8 },RUND,.9,0);
  geher(k,{ farbe:0x4a7a3a, hose:0x5a4030, haar:0x3a2a1a },RUND,.9,13);
  /* Marktfrau mit Krug links */
  { const f=geher(k,{ farbe:0x7a5ab0, rock:true, haar:0xd89a50, kappe:0xf4e8d8 },[[-10.5,-6],[-8.6,-1.5],[-10.5,4.5],[-13,0]],.7,4);
    const krug=gruppe(f.rumpf,.42,1.3,.1); rohr(krug,.12,.16,.34,TERRAKOTTA,0,0,0,10); ball(krug,.15,TERRAKOTTA,0,.12,0,1,.6,1); verschmelze(krug); }
  /* zwei Kinder spielen Fangen */
  const FANG=[[9,-6.5],[12.5,-7],[12.5,1.5],[9,2.5]];
  geher(k,{ farbe:GELB, hose:0x3a5a8a, haar:0x8a5a2a },FANG,1.9,0,true);
  geher(k,{ farbe:ROSA, rock:true, haar:0xc87a3a },FANG,1.9,3.2,true);
  /* Gaukler mit drei Bällen rechts zwischen Käsestand und Blumenstand */
  { const f=MS.person(null,sc,16.4,3.4,-Math.PI/2,{ farbe:0xe0602a, hose:GELB, haar:0x3a2a1a, kappe:0x2a6ac0, ruhig:true });
    const kopfhut=gruppe(f.kopf,0,0,0); kegel(kopfhut,.24,.4,0x2a6ac0,0,.42,0); ball(kopfhut,.07,GELB,0,.64,0); verschmelze(kopfhut);
    const baelle=[ROT,GELB,0x3a9a4a].map(c=>{ const b=lebt(f.g,0,0,0); ball(b,.11,c,0,0,0); return b; });
    k.anim.push(t=>{ f.armL.rotation.x=-1.1+Math.sin(t*6)*.2; f.armR.rotation.x=-1.1-Math.sin(t*6)*.2; f.kopf.rotation.x=-.2;
      baelle.forEach((b,i)=>{ const u=(t*1.2+i/3)%1, s=u<.5?1:-1, v=(u%.5)*2; b.position.set(s*(.32-.64*v),2.05+Math.sin(v*Math.PI)*1.0,.55); }); });
    k.kreis(16.4,3.4,.5); }
  /* Tuchhändler hinter den Tuchballen */
  MS.person(k,sc,-14.8,-11.0,0,{ farbe:LILA, hose:DUNKELBLAU, haar:SCHWARZ, kappe:0x8a2a3a, phase:2 }); k.kreis(-14.8,-11.0,.45);
  /* zwei Kinder schauen der Puppenbühne zu und jubeln */
  [[13.5,-8.9,LAUB2],[8.5,-9.0,ORANGE]].forEach((e,i)=>{ MS.kind(k,sc,e[0],e[1],Math.atan2(11-e[0],-10.8-e[1]),{ farbe:e[2], rock:i===0, haar:[0xc87a3a,0x3a2a1a][i], winkt:true, phase:i*2 }); k.kreis(e[0],e[1],.4); });
  /* Bauer am Kohlkarren und ein Mann bei den Fässern */
  MS.person(k,sc,13.9,-12.4,Math.PI/2,{ farbe:0x8a6a3a, hose:0x4a5a3a, haar:0x6a4a2a, kappe:0x5a7a3a, phase:4 }); k.kreis(13.9,-12.4,.45);
  MS.person(k,sc,9.2,8.2,-.9,{ farbe:0x2a6a8a, hose:0x5a4030, haar:0xd8b060, phase:5 }); k.kreis(9.2,8.2,.45);
  /* Hühner vorn links und vorn rechts */
  const H1=[[-9.6,5.8],[-7.4,6.4],[-7.2,9.6],[-9,11.8],[-10.4,10.4]], H2=[[11,11],[11.4,11.9],[2.5,11.6],[2.2,10.4]];
  [[H1,0,WEISS],[H1,7,0xb8662a],[H2,2,0xc87a3a],[H2,9,WEISS]].forEach((e,i)=>{ const h=huhn(sc,e[2]); laeufer(k,h.o,e[0],.45,e[1],3);
    k.anim.push(t=>{ const u=Math.sin(t*3.1+i*1.7); h.kopf.rotation.z=u>.5?-(u-.5)*2.2:Math.sin(t*6+i)*.08; }); });
  /* Tauben am Brunnen und beim Brotstand */
  [[200,0],[250,1],[320,2],[20,3],[160,4]].forEach(e=>{ const a=e[0]*Math.PI/180; taube(k,sc,1.5+Math.cos(a)*3.1,-2.5+Math.sin(a)*3.1,e[1]*1.3,e[1]*1.1); });
  taube(k,sc,3.8,8.0,.6,6); taube(k,sc,2.9,7.6,2.4,7); taube(k,sc,-.7,13.1,1.0,8); taube(k,sc,.3,13.2,2.6,9); taube(k,sc,5.6,13.0,-.4,10);
  /* zwei Tauben fliegen über den Platz */
  [0,3.1].forEach((p,i)=>{ const v=MS.vogel(sc,0,0,0,0,TAUBE,0xb8bcc8); v.fluegel.forEach(f=>f.userData.lebendig=true); verschmelze(v.g); v.g.scale.setScalar(1.5);
    k.anim.push(t=>{ const a=t*.34+p, rx=7+i*2, rz=5+i; v.g.position.set(1.5+Math.cos(a)*rx,7+i*.8+Math.sin(t*.8+p)*.4,-2.5+Math.sin(a)*rz); v.g.rotation.y=Math.atan2(-Math.cos(a)*rz,-Math.sin(a)*rx);
      const fl=Math.sin(t*12+p); v.fluegel[0].rotation.x=-fl*.7; v.fluegel[1].rotation.x=fl*.7; }); });
}

/* ---------- Raum ---------- */
function baue(k){
  const sc=k.scene;
  MS.freiluft(k,{ boden:false, himmelLicht:0xf2f8ff, grund:0x9a8a70, staerke:.86, sonne:0xfff2d6, sonneStaerke:.62 });
  umgebung(k,sc);
  haeuser(k,sc);
  const tuer=baueTuer(k,sc);
  deko(k,sc);
  leben(k,sc);
  return { tuer, start:[0,11] };
}

/* Verstecke für den Edelstein */
const verstecke=[[-13.4,-5.6],[-10.6,-12.6],[-2.2,-9.6],[1.0,-12.6],[8.0,-12.7],[17.0,-8.4],
  [-9.6,-3.6],[-16.8,1.8],[-4.0,-.6],[6.8,-4.6],[11.0,-3.0],[17.0,5.6],
  [-14.4,3.0],[-3.4,5.4],[2.6,4.6],[10.6,4.4],[-9.0,12.6],[-13.8,10.8],[13.4,12.4],[6.6,12.6]];

/* Gegenstände: Reihenfolge = ort 1 bis 10. steh = Platz der Figur davor, treffer = Tippfläche [Breite, Höhe, Tiefe] */
const gegenstaende=[
  { x:-6.5, z:2.4, steh:[-6.5,4.6], kasten:[2.8,1.0], treffer:[2.8,2.9,1.0], baue(g,k){ /* 1 Marktwaage: Balkenwaage am Pfosten, links Gewichte, rechts Äpfel; der Balken wippt */
      [0,Math.PI/2].forEach(a=>{ const f=box(g,1.2,.14,.18,HOLZ2,0,.07,0); f.rotation.y=a; });
      walze(g,.09,2.5,HOLZ,0,1.3,0); ball(g,.13,MESSING,0,2.6,0); box(g,.3,.2,.12,HOLZ3,0,2.45,0);
      /* kleiner Tisch mit Gewichten daneben */
      box(g,.6,.06,.5,HELLHOLZ,.9,.7,.25); [-1,1].forEach(v=>box(g,.06,.68,.06,HOLZ2,.9+v*.25,.34,.25)); [[.75,.2],[.95,.14],[1.1,.1]].forEach((e,i)=>walze(g,e[1],e[1]*1.3,EISEN,e[0],.73+e[1]*.65,.25));
      const balken=lebt(g,0,2.6,0); box(balken,2.6,.09,.09,EISEN,0,0,0); [-1,1].forEach(v=>ball(balken,.07,MESSING,v*1.3,0,0)); kegel(balken,.05,.3,MESSING,0,.2,0); verschmelze(balken);
      const schalen=[-1,1].map(v=>{ const s=lebt(g,v*1.25,2.6,0), i=gruppe(s,0,0,0);
        [0,2.1,4.2].forEach(a=>strich(i,[0,0,0],[Math.cos(a)*.38,-1.15,Math.sin(a)*.38],.012,0x5a5a62));
        rohr(i,.44,.3,.12,MESSING,0,-1.2,0,16,true); walze(i,.3,.02,MESSING,0,-1.26,0);
        if(v<0){ walze(i,.15,.2,EISEN,-.08,-1.06,.05); walze(i,.1,.14,EISEN,.16,-1.1,-.06); walze(i,.07,.1,EISEN,.06,-.92,.05); }
        else [[0,0,ROT],[.18,.08,0xd8302a],[-.15,.1,0x8ac83a],[.02,-.17,ROT]].forEach(e=>ball(i,.12,e[2],e[0],-1.04+(e[2]===0x8ac83a?.04:0),e[1]));
        verschmelze(i); return s; });
      k.anim.push(t=>{ const a=Math.sin(t*.9)*.08; balken.rotation.z=a; schalen.forEach((s,i)=>{ const v=i?1:-1; s.position.set(v*1.25*Math.cos(a),2.6+v*1.25*Math.sin(a),0); }); });
      verschmelze(g); k.verdecker(g,-6.5,2.4,1.4); } },
  { x:-5.0, z:6.0, steh:[-5.0,8.1], r:.95, treffer:[1.9,1.6,1.9], baue(g){ /* 2 Obstkorb: großer Weidenkorb mit Äpfeln, Birnen, Pflaumen und Trauben */
      rohr(g,.85,.62,.72,KORB,0,.36,0,18); [.14,.32,.5].forEach(y=>rohr(g,.64+y*.38,.64+y*.38,.05,KORB2,0,y,0,18)); rohr(g,.9,.9,.08,KORB2,0,.72,0,18);
      for(let i=0;i<12;i++){ const a=i*.5236; box(g,.04,.68,.05,KORB2,Math.cos(a)*.75,.36,Math.sin(a)*.75).rotation.y=-a; }
      const F=[[0,0,ROT],[.42,.1,0xe8a030],[-.4,.18,0x9ad040],[.12,.42,ROT],[-.18,-.42,0xe8a030],[.38,-.32,0x9ad040],[-.45,-.12,ROT]];
      F.forEach((e,i)=>{ if(e[2]===0x9ad040) ball(g,.17,e[2],e[0],.86,e[1],.9,1.25,.9); else ball(g,.19,e[2],e[0],.86,e[1]); });
      ball(g,.17,ROT,-.05,1.1,.1); ball(g,.15,0xe8a030,.22,1.06,-.12);
      for(let i=0;i<9;i++) ball(g,.075,0x6a3a8a,-.2+(i%3)*.12,.98+Math.floor(i/3)*-.07,-.2+(i%2)*.05);
      [[.6,.08,.9,0x5a2a6a],[.8,.08,.75,ROT]].forEach(e=>ball(g,.12,e[3],e[0],e[1],e[2]));
      const h=ring(g,.8,.045,KORB2,0,.72,0,Math.PI); h.rotation.y=Math.PI/2; ball(g,.035,LAUB3,.1,1.25,0); } },
  { x:-16.2, z:-.6, dreh:Math.PI/2, steh:[-14.1,-.6], kasten:[.6,2.8], treffer:[2.6,3.2,.5], baue(g){ /* 3 Preisschild-Tafel: Brett mit Bildern und Münzen an zwei Pfosten unter einem Dächlein */
      [-1.2,1.2].forEach(x=>{ box(g,.16,3.3,.16,HOLZ2,x,1.65,0); });
      const d1=box(g,2.9,.1,.8,ZIEGELDACH,0,3.35,0); d1.rotation.x=.25; box(g,2.7,.12,.12,HOLZ3,0,3.12,0);
      [-.7,.7].forEach(x=>strich(g,[x,3.06,0],[x,2.82,.04],.02,DUNKEL));
      box(g,2.06,2.06,.1,HOLZ3,0,1.78,.04);
      const m=new THREE.Mesh(new THREE.PlaneGeometry(1.9,1.9),new THREE.MeshLambertMaterial({map:preisBild()})); m.position.set(0,1.78,.1); g.add(m); } },
  { x:1.5, z:-2.5, steh:[1.5,.3], r:2.15, treffer:[4.2,3.4,4.2], baue(g,k){ /* 4 Marktbrunnen: achteckiges Becken, Säule mit Schale, Wasser fällt in vier Strahlen herab */
      rohr(g,2.0,2.05,.85,BRUNNEN,0,.43,0,8,true); walze(g,1.95,.1,BRUNNEN2,0,.06,0);
      for(let i=0;i<8;i++){ const a=Math.PI/8+i*Math.PI/4, s=box(g,1.62,.16,.3,BRUNNEN2,Math.sin(a)*1.88,.92,Math.cos(a)*1.88); s.rotation.y=a; }
      for(let i=0;i<8;i++){ const a=i*Math.PI/4; walze(g,.09,.95,BRUNNEN2,Math.sin(a)*2.05,.47,Math.cos(a)*2.05); }
      walze(g,1.8,.05,mat(WASSER,{emissive:0x1a5a9a}),0,.7,0);
      walze(g,.28,2.2,BRUNNEN,0,1.1,0); ring(g,.3,.06,BRUNNEN2,0,.85,0).rotation.x=Math.PI/2;
      rohr(g,.85,.32,.32,BRUNNEN,0,2.28,0,16); walze(g,.78,.04,mat(WASSER,{emissive:0x1a5a9a}),0,2.42,0);
      walze(g,.14,.6,BRUNNEN2,0,2.7,0); rohr(g,.3,.14,.18,BRUNNEN,0,3.05,0,12); ball(g,.2,GOLD,0,3.3,0); kegel(g,.08,.22,GOLD,0,3.52,0);
      for(let i=0;i<4;i++){ const a=i*Math.PI/2+Math.PI/4; strich(g,[Math.sin(a)*.75,2.4,Math.cos(a)*.75],[Math.sin(a)*1.0,2.36,Math.cos(a)*1.0],.06,BRUNNEN2); }
      verschmelze(g); k.verdecker(g,1.5,-2.5,2.3);
      /* fallende Tropfen in vier Strahlen */
      const n=40, im=new THREE.InstancedMesh(new THREE.SphereGeometry(1,6,4),basis(0xd4ecff),n), o=new THREE.Object3D(); im.frustumCulled=false; im.userData.lebendig=true; g.add(im);
      const kreise=[0,1,2,3,4].map(i=>{ const r=new THREE.Mesh(new THREE.TorusGeometry(1,.03,6,24),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.7,depthWrite:false})); r.rotation.x=Math.PI/2; g.add(r); return r; });
      k.anim.push(t=>{ for(let i=0;i<n;i++){ const s=i%4, a=s*Math.PI/2+Math.PI/4, u=((t*.9)+Math.floor(i/4)/10)%1, r=.95+u*.55, y=2.36-u*u*1.64;
          o.position.set(Math.sin(a)*r,y,Math.cos(a)*r); o.scale.set(.05,.09,.05); o.updateMatrix(); im.setMatrixAt(i,o.matrix); } im.instanceMatrix.needsUpdate=true;
        kreise.forEach((r,i)=>{ const u=(t*.6+i*.25)%1; if(i<4){ const a=i*Math.PI/2+Math.PI/4; r.position.set(Math.sin(a)*1.5,.73,Math.cos(a)*1.5); r.scale.setScalar(.08+u*.4); } else { r.position.set(0,.73,0); r.scale.setScalar(.35+u*1.3); } r.material.opacity=.7*(1-u); }); }); } },
  { x:13.0, z:7.5, steh:[13.0,9.6], kasten:[1.9,1.3], treffer:[1.9,1.9,1.3], baue(g){ /* 5 Münztruhe: offene Holztruhe mit Eisenbändern, voller Goldmünzen */
      box(g,1.6,.8,1.0,0x8a4a24,0,.4,0); box(g,1.66,.08,1.06,EISEN,0,.06,0); box(g,1.66,.08,1.06,EISEN,0,.78,0);
      [-.5,.5].forEach(x=>box(g,.1,.82,1.06,EISEN,x,.4,0)); box(g,.24,.26,.06,GOLD,0,.6,.52); ball(g,.04,SCHWARZ,0,.58,.56);
      const deckel=gruppe(g,0,.82,-.5); deckel.rotation.x=-1.95; box(deckel,1.6,.12,1.0,0x8a4a24,0,.06,.5); [-.5,.5].forEach(x=>box(deckel,.1,.14,1.04,EISEN,x,.06,.5));
      ball(g,.74,GOLD,0,.74,0,1,.28,.6);
      const M=[]; for(let i=0;i<34;i++){ const x=(zufall()-.5)*1.3, z=(zufall()-.5)*.8; M.push([x,.88+zufall()*.1-Math.abs(x)*.08,z,.1,.025,.1,i%3?GOLD:0xf2cc50,0,(zufall()-.5)*.6,(zufall()-.5)*.6]); }
      [[.95,.6],[1.1,.3],[.85,.85],[-.95,.55],[.4,.75]].forEach(e=>M.push([e[0],.015,e[1],.1,.025,.1,GOLD]));
      for(let i=0;i<4;i++) M.push([1.0,.03+i*.03,.62,.1,.025,.1,GOLD]);
      MS.viele(g,GEO.cyl,M); } },
  { x:6.6, z:-11.2, steh:[6.6,-9.1], kasten:[2.6,.8], treffer:[2.6,3.8,.8], baue(g,k){ /* 6 Marktglocke: goldene Glocke in einem Holzgestell mit Dach, sie schwingt leicht */
      [-1.1,1.1].forEach(x=>{ box(g,.2,3.4,.2,HOLZ2,x,1.7,0); box(g,.5,.12,.6,HOLZ3,x,.06,0); strich(g,[x,.1,.28],[x,.9,.06],.05,HOLZ2); strich(g,[x,.1,-.28],[x,.9,-.06],.05,HOLZ2); });
      box(g,2.6,.22,.28,HOLZ,0,3.3,0);
      [-1,1].forEach(v=>{ const d=box(g,1.6,.1,.9,ZIEGELDACH,v*.66,3.72,0); d.rotation.z=-v*.55; });
      const gl=lebt(g,0,3.18,0), i=gruppe(gl,0,0,0);
      walze(i,.04,.2,EISEN,0,-.1,0); ball(i,.24,GOLD,0,-.36,0,1,.8,1); rohr(i,.25,.5,.62,GOLD,0,-.62,0,18,true); ring(i,.48,.05,GOLD,0,-.93,0).rotation.x=Math.PI/2;
      ring(i,.33,.03,0xc89a20,0,-.55,0).rotation.x=Math.PI/2; walze(i,.03,.6,EISEN,0,-.85,0); ball(i,.09,EISEN,0,-1.15,0);
      verschmelze(i);
      const seil=lebt(g,.35,2.2,.05); walze(seil,.03,1.4,0xd8c090,0,-.2,0); ball(seil,.07,0xc8a870,0,-.9,0); verschmelze(seil);
      k.anim.push(t=>{ const a=Math.sin(t*1.4)*.16; gl.rotation.x=a; seil.position.y=2.2+Math.max(0,-Math.sin(t*1.4))*.12; });
      verschmelze(g); k.verdecker(g,6.6,-11.2,1.4); } },
  { x:-14.8, z:-9.5, steh:[-14.8,-7.4], kasten:[3.0,1.4], treffer:[3.0,2.0,1.4], baue(g){ /* 7 Tuchballen: Holzbock-Tisch mit bunten Stoffrollen, ein Stoff hängt vorn herab */
      [-1.1,1.1].forEach(x=>{ strich(g,[x,0,.5],[x,.9,0],.05,HOLZ2); strich(g,[x,0,-.5],[x,.9,0],.05,HOLZ2); box(g,.1,.1,.9,HOLZ2,x,.9,0); });
      box(g,2.9,.1,1.2,HELLHOLZ,0,.98,0);
      const R=[[-.95,BANNERROT,0xf08a8a],[-.32,BANNERBLAU,0x8aaaf0],[.32,0x3a9a4a,0xa8e0a0],[.95,LILA,0xd8c0f0],[-.63,GELB,WEISS],[0,0xe07a2a,0xf8d0a0],[.63,0x2aa8a8,0xbcecec],[-.32,0xf4ece0,BANNERROT],[.32,0xd83a6a,0xf8c0d0]];
      R.forEach((e,i)=>{ const reihe=i<4?0:i<7?1:2, y=1.25+reihe*.38; const w=walze(g,.2,1.0,e[1],e[0],y,0); w.rotation.x=Math.PI/2;
        [-.25,.25].forEach(z=>{ const s=walze(g,.205,.08,e[2],e[0],y,z); s.rotation.x=Math.PI/2; }); const k2=walze(g,.08,1.02,0xf4e8d0,e[0],y,0); k2.rotation.x=Math.PI/2; });
      box(g,.9,.04,.6,BANNERROT,-.95,1.06,.35); box(g,.9,.75,.04,BANNERROT,-.95,.68,.66); [-1.3,-.95,-.6].forEach(x=>box(g,.06,.75,.05,0xf08a8a,x,.68,.67)); } },
  { x:6.5, z:6.4, steh:[6.5,8.9], kasten:[3.6,2.4], treffer:[3.6,3.2,2.0], baue(g,k){ /* 8 Brotstand: rot-weiße Plane, Brote, Brezeln und ein Korb mit Brötchen, dahinter der Bäcker */
      stand(g,3.4,1.6,BANNERROT,WEISS,8);
      [[-1.2,.25],[-.75,.5],[.85,.3]].forEach(e=>{ ball(g,.26,BROT,e[0],1.2,e[1],1.35,.62,.8); [-.12,0,.12].forEach(d=>{ const s=box(g,.04,.02,.3,BROTHELL,e[0]+d*1.6,1.36,e[1]); s.rotation.y=.6; }); });
      [[-.25,.15],[.3,.6]].forEach(e=>{ ball(g,.24,BROT2,e[0],1.18,e[1],1,.65,1); box(g,.3,.02,.04,BROTHELL,e[0],1.33,e[1]); box(g,.04,.02,.3,BROTHELL,e[0],1.33,e[1]); });
      [[.1,.62],[.5,.05]].forEach(e=>{ const r=ring(g,.11,.045,BROT,e[0]-.07,1.15,e[1]); r.rotation.x=Math.PI/2; const r2=ring(g,.11,.045,BROT,e[0]+.07,1.15,e[1]); r2.rotation.x=Math.PI/2; });
      rohr(g,.36,.28,.24,KORB,1.3,1.2,.4,14,true); walze(g,.3,.02,KORB2,1.3,1.1,.4); for(let i=0;i<6;i++) ball(g,.1,BROTHELL,1.3+Math.cos(i)*.17,1.32,.4+Math.sin(i)*.17,1,.7,1);
      for(let i=0;i<4;i++) ball(g,.11,BROT,-1.3+i*.85,2.25,.75,1.3,.7,.8);
      strich(g,[-1.6,2.38,.75],[1.6,2.38,.75],.02,HOLZ3);
      verschmelze(g);
      MS.person(k,g,0,-.62,0,{ farbe:0xf4ece0, hose:0x6a5a4a, haar:HOLZ2, kappe:WEISS, phase:1 });
      k.verdecker(g,6.5,6.4,2.0); } },
  { x:15.3, z:-3.0, dreh:-Math.PI/2, steh:[12.6,-3.0], kasten:[2.0,3.8], treffer:[3.6,3.2,2.0], baue(g,k){ /* 9 Käsestand: gelb-weiße Plane, große runde Käselaibe, einer ist angeschnitten */
      stand(g,3.4,1.6,GELB,WEISS,8);
      const laib=(x,y,z,r,h)=>{ walze(g,r,h,KAESE,x,y+h/2,z); walze(g,r*1.01,h*.12,KRUSTE,x,y+h*.94,z); walze(g,r*1.01,h*.12,KRUSTE,x,y+h*.06,z); };
      laib(-1.05,1.08,.25,.48,.3); laib(-1.05,1.38,.25,.44,.28); laib(-1.0,1.66,.22,.36,.24);
      laib(1.15,1.08,.35,.32,.22); laib(1.05,1.08,-.2,.3,.22); laib(1.1,1.3,.1,.27,.2);
      /* angeschnittener Laib: ein Stück fehlt, die Schnittflächen sind heller und haben Löcher */
      { const x=0, y=1.08, z=.3, r=.5, h=.34, a0=.54, a1=a0+5.2;
        const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,24,1,false,a0,5.2),mat(KAESE)); m.position.set(x,y+h/2,z); m.castShadow=true; g.add(m);
        [[a0,-1],[a1,1]].forEach(e=>{ const a=e[0], nx=Math.cos(a)*e[1]*.012, nz=-Math.sin(a)*e[1]*.012;
          const s=box(g,r,h,.02,KAESE2,x+Math.sin(a)*r/2,y+h/2,z+Math.cos(a)*r/2); s.rotation.y=a-Math.PI/2;
          [[.2,.05],[.36,-.08],[.12,-.1]].forEach(f=>ball(g,.035,0xd8a838,x+Math.sin(a)*f[0]+nx,y+h/2+f[1],z+Math.cos(a)*f[0]+nz)); }); }
      /* kleine Käse hängen an der Vorderkante */
      for(let i=0;i<5;i++){ const x=-1.3+i*.65; strich(g,[x,2.5,1.1],[x,2.15,1.1],.012,0x8a6a3a); ball(g,.13,i%2?KAESE:0xe8a83a,x,2.05,1.1,1,1.1,1); }
      verschmelze(g);
      MS.person(k,g,0,-.62,0,{ farbe:0x3a8a5a, rock:true, haar:0xc87a3a, kappe:0xf4f0e8, phase:3 });
      k.verdecker(g,15.3,-3.0,2.0); } },
  { x:11.0, z:-10.8, steh:[11.0,-8.6], kasten:[2.8,1.4], treffer:[2.6,3.4,1.2], baue(g,k){ /* 10 Puppenbühne der Gaukler: bunte Holzbühne mit rotem Vorhang, zwei Handpuppen spielen */
      box(g,2.5,1.55,1.0,0xd83a3a,0,.78,0);
      for(let i=0;i<4;i++){ const r=box(g,.3,.3,.03,GELB,-.9+i*.6,.78,.51); r.rotation.z=Math.PI/4; ball(g,.06,BANNERBLAU,-.9+i*.6,.78,.53); }
      box(g,2.6,.1,1.05,GELB,0,1.58,0); box(g,2.6,.1,1.05,GELB,0,.05,0);
      [-1,1].forEach(v=>{ box(g,.4,1.45,1.0,0x2a5ab0,v*1.05,2.3,0); for(let j=0;j<3;j++) box(g,.06,1.3,.06,0x4a7ad0,v*1.05+(j-1)*.12,2.3,.51); });
      box(g,1.7,1.4,.06,0x1e2a5a,0,2.3,-.45);
      box(g,2.6,.62,1.0,0x2a5ab0,0,3.32,0); ball(g,.26,GELB,0,3.32,.51,1,1,.2); [-.75,.75].forEach(x=>ball(g,.14,0xf08a2a,x,3.32,.51,1,1,.2));
      for(let i=0;i<9;i++) ball(g,.15,i%2?GELB:0xd83a3a,-1.2+i*.3,3.72,0,1,.9,1);
      /* Vorhang links und rechts mit Falten, oben ein Volant */
      [-1,1].forEach(v=>{ for(let j=0;j<3;j++) walze(g,.08,1.3,0xb0182a,v*(.78-j*.09),2.32,.36); });
      for(let i=0;i<8;i++) ball(g,.11,0xb0182a,-.75+i*.215,2.93,.38,1,.8,.4);
      verschmelze(g); k.verdecker(g,11.0,-10.8,1.6);
      /* zwei Handpuppen: eine mit spitzer gelber Mütze, eine mit blauem Kopftuch */
      const puppe=(x,kleid,hut,p)=>{ const o=lebt(g,x,1.62,.05), i=gruppe(o,0,0,0);
        rohr(i,.13,.24,.55,kleid,0,.28,0,12); ball(i,.17,0xf0c098,0,.7,0); ball(i,.04,0xd88060,0,.7,.17); [-1,1].forEach(v=>{ ball(i,.025,SCHWARZ,v*.06,.75,.15); ball(i,.07,0xf0c098,v*.2,.46,.04); });
        if(hut){ kegel(i,.16,.4,GELB,0,.96,0).rotation.z=.25; ball(i,.06,ROT,-.1,1.15,0); } else { ball(i,.18,0x3a7ad8,0,.76,-.03,1.05,.9,1.05); ball(i,.06,0x8a4a1c,0,.6,-.12); }
        verschmelze(i);
        k.anim.push(t=>{ o.position.y=1.62+Math.abs(Math.sin(t*3+p))*.16; o.rotation.y=Math.sin(t*1.2+p)*.5-x*.6; o.rotation.z=Math.sin(t*2.4+p)*.12; o.position.x=x+Math.sin(t*.7+p)*.12; }); };
      puppe(-.4,0xd83a3a,true,0); puppe(.4,0x3a9a4a,false,2); } }
];

return { titel:'Der Marktplatz', breite:B, tiefe:T, himmel:0x9fd2f4, baue, gegenstaende, verstecke };
})();

/* Raum 3: Die Schmiede. Innenraum mit Wänden aus rußigem Stein, dunklem Holzgebälk an den Wänden, Lehmboden und Steinplatten vor der Esse.
   An der Rückwand steht die große gemauerte Esse mit Rauchfang; die Glut darin glüht rot und flackert, Funken steigen auf.
   Gegenstände 1 bis 8 wie im 2D-Szenario (Amboss, Blasebalg, Hufeisenwand, Wasserzuber, Werkzeugbrett, Zunftzeichen-Tafel, Kohlekorb, Schleifstein),
   9 (Werkbank mit Schraubstock) und 10 (Pferd am Beschlagplatz) sind neu. Werkzeug nur Zangen, Hämmer, Feilen (keine Waffen).
   Leben: Glut flackert im Takt des Blasebalgs, Funken und Rauch steigen auf, der Blasebalg hebt und senkt sich, der Schleifstein dreht sich,
   das Pferd nickt und schlägt mit dem Schweif, ein Spatz pickt, eine Katze läuft vorn herum, Schmiedin und Schmied stehen am Rand.
   Ausgang: die große eiserne Rußklappe in der Mauer der Esse (rechts neben der Feuerstelle, unter dem Rauchfang), Zahlenschloss rechts daneben.
   Beim Öffnen schwingt sie nach hinten auf, dahinter liegt eine helle Gasse mit Fachwerkhäusern. */
RAEUME3D.mittelalterstadt[2] = (function(){
const { HOLZ, HOLZ2, HOLZ3, HELLHOLZ, STEIN, STEIN2, ROT, GELB, CREME, WEISS, SCHWARZ, GOLD, METALL, METALL2, DUNKEL, LAUB, LAUB2, LAUB3, EISEN, FACHWERK, LEHM, LEHM2, ZIEGELDACH, STROH, BANNERBLAU, BANNERROT } = MS;
const B=36, T=27, H=6.2, HINTEN=-T/2;
const RUSS=0x2e2622, RUSS2=0x3e342e, LEDER=0x6a3e1e, LEDER2=0x8a5430, FELL=0x8a5530, FELL2=0x6e4024, MAEHNE=0x2e1c12, MAUL=0xc49a78, HUF=0x2e2a26,
  WASSER=0x3a7ea8, KOHLE=0x26262e, KOHLE2=0x383844, STAHL=0x9aa0aa, HEU=0xe0bc58, HEU2=0xc49a3a;
/* Rußklappe: Mitte, Breite, Höhe; Vorderseite der Essen-Mauer */
const TX=1.8, TB=2.4, TH=3.0, ESSE_Z=-12.4;
/* Die ganze Esse steht um DZ vor der Rückwand (dahinter gemauert), damit sie im Startbild ganz zu sehen ist; der Rauchfang ist niedrig */
const DZ=.9;

const flach=m=>{ m.rotation.x=Math.PI/2; return m; };
const quer=m=>{ m.rotation.z=Math.PI/2; return m; };
const lebt=(par,x,y,z)=>{ const g=gruppe(par,x,y,z); g.userData.lebendig=true; return g; };
const ohneSchatten=g=>g.traverse(m=>{ if(m.isMesh) m.castShadow=false; });
const schirm=(par,tex,w,h,x,y,z)=>{ const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tex})); m.position.set(x,y,z); par.add(m); return m; };
/* Glut: zwei eigene Leuchtstoffe, damit sie flackern können */
const GLUT1=new THREE.MeshLambertMaterial({color:0xff7a2a,emissive:0xff3a00}), GLUT2=new THREE.MeshLambertMaterial({color:0x4a1c0c,emissive:0x9a2400});
const WERKSTUECK=new THREE.MeshLambertMaterial({color:0xff8a3a,emissive:0xe04000});
/* Blasebalg: Öffnung (Winkel) und Luftstoß (0 bis 1) zur Zeit t, die Glut glüht beim Zudrücken heller */
const balgAuf=t=>.17*(1-Math.cos(t*1.9));
const pust=t=>Math.max(0,-Math.sin(t*1.9));
let KOHLEGEO=null;
const kohleStueck=(par,r,c,x,y,z)=>{ const geo=KOHLEGEO||(KOHLEGEO=new THREE.DodecahedronGeometry(1)); const m=teil(par,geo,c,x,y,z,r,r*.8,r); m.rotation.set(x*7,z*5,y*3); return m; };

/* ---------- Bilder ---------- */
/* Blick durch die offene Rußklappe: helle Gasse mit Fachwerkhäusern und Pflaster */
function gasseBild(){
  return bild(512,384,(g)=>{ const v=g.createLinearGradient(0,0,0,384); v.addColorStop(0,'#7ab8e8'); v.addColorStop(.6,'#cfe6f6'); v.addColorStop(1,'#f4ead0'); g.fillStyle=v; g.fillRect(0,0,512,384);
    g.fillStyle='rgba(255,255,255,.85)'; [[90,60,38],[130,52,30],[390,80,44],[430,70,30]].forEach(([x,y,r])=>{ g.beginPath(); g.arc(x,y,r,0,7); g.fill(); });
    /* Häuserzeilen links und rechts, nach hinten kleiner */
    const haus=(x,y,w,h,farbe,dach)=>{ g.fillStyle=farbe; g.fillRect(x,y,w,h); g.fillStyle=dach; g.beginPath(); g.moveTo(x-6,y); g.lineTo(x+w/2,y-h*.55); g.lineTo(x+w+6,y); g.fill();
      g.strokeStyle='#4a2c16'; g.lineWidth=Math.max(2,w/24); g.strokeRect(x,y,w,h); g.beginPath(); g.moveTo(x,y+h*.45); g.lineTo(x+w,y+h*.45); g.moveTo(x+w/2,y); g.lineTo(x+w/2,y+h); g.moveTo(x,y); g.lineTo(x+w/2,y+h*.45); g.moveTo(x+w,y); g.lineTo(x+w/2,y+h*.45); g.stroke();
      g.fillStyle='#3a4a5a'; g.fillRect(x+w*.15,y+h*.12,w*.2,h*.2); g.fillRect(x+w*.65,y+h*.12,w*.2,h*.2); g.fillStyle='#6a4020'; g.fillRect(x+w*.38,y+h*.62,w*.24,h*.38); };
    [[0,150,120,190,'#f0e2c0','#a8442a'],[118,196,70,120,'#e8d0a0','#8a3a24'],[186,222,44,80,'#f4e8cc','#a8442a']].forEach(e=>haus(...e));
    [[392,150,120,190,'#e8d8b0','#9a4028'],[324,196,70,120,'#f0e2c0','#a8442a'],[282,222,44,80,'#e4cc9a','#8a3a24']].forEach(e=>haus(...e));
    g.fillStyle='#9a8a74'; g.beginPath(); g.moveTo(130,384); g.lineTo(232,302); g.lineTo(280,302); g.lineTo(382,384); g.fill();
    g.fillStyle='rgba(60,50,40,.35)'; for(let i=0;i<60;i++){ const u=zufall(), y=302+u*82, b=48+u*204; g.fillRect(256-b/2+zufall()*b,y,4+u*10,2+u*3); }
    g.fillStyle='#4a8a3a'; g.beginPath(); g.arc(256,250,26,0,7); g.fill(); g.fillStyle='#6a4a2a'; g.fillRect(252,262,8,40); });
}
/* Zunftzeichen: Amboss, Hammer und Hufeisen auf hellem Grund (keine Schrift) */
function zunftBild(){
  return bild(256,208,(g)=>{ g.fillStyle='#ecd8a0'; g.fillRect(0,0,256,208); g.strokeStyle='#7a4a1c'; g.lineWidth=12; g.strokeRect(6,6,244,196); g.strokeStyle='#c8a050'; g.lineWidth=3; g.strokeRect(18,18,220,172);
    g.strokeStyle='#d8a030'; g.lineWidth=12; g.beginPath(); g.arc(128,66,30,Math.PI*.15,Math.PI*.85,true); g.stroke();
    g.fillStyle='#3a3a44'; g.beginPath(); g.moveTo(56,118); g.lineTo(200,118); g.lineTo(200,134); g.lineTo(170,134); g.quadraticCurveTo(156,142,160,158); g.lineTo(168,170); g.lineTo(88,170); g.lineTo(96,158); g.quadraticCurveTo(100,142,86,134); g.lineTo(56,134); g.quadraticCurveTo(40,128,56,118); g.fill();
    g.fillStyle='#7a4a1c'; g.save(); g.translate(176,92); g.rotate(-.6); g.fillRect(-5,-8,10,60); g.fillStyle='#5a5a68'; g.fillRect(-20,-22,40,18); g.restore(); });
}

/* ---------- Ausgang: Rußklappe in der Essen-Mauer ---------- */
function baueAusgang(k,sc,hinten){
  /* draußen: Gasse mit Pflaster, Häuserwänden und Himmel (erst beim Öffnen sichtbar) */
  const d=gruppe(hinten,0,0,0);
  const pf=MS.pflasterBild([150,136,118],'#5a4a3a'); pf.wrapS=pf.wrapT=THREE.RepeatWrapping; pf.repeat.set(2,3);
  const weg=new THREE.Mesh(new THREE.PlaneGeometry(9,10),new THREE.MeshLambertMaterial({map:pf})); weg.rotation.x=-Math.PI/2; weg.position.set(TX,.01,-19); d.add(weg);
  schirm(d,gasseBild(),14,10.5,TX,4.4,-23.8);
  const aw=gruppe(d,0,0,0);
  [-1,1].forEach(s=>{ box(aw,.3,4.2,9,LEHM,TX+s*3.4,2.1,-19); for(let i=0;i<4;i++) box(aw,.34,4.2,.18,FACHWERK,TX+s*3.38,2.1,-15.4+i*-2.4); box(aw,.34,.2,9,FACHWERK,TX+s*3.38,2.2,-19);
    box(aw,.36,.9,.8,0x3a4a5a,TX+s*3.36,3.2,-16.6); box(aw,.36,.9,.8,0x3a4a5a,TX+s*3.36,3.2,-21.4); });
  /* Fass und Blumenkasten in der Gasse */
  walze(aw,.38,.9,HOLZ,TX-2.3,.45,-17.6); [.15,.75].forEach(y=>walze(aw,.4,.06,EISEN,TX-2.3,y,-17.6));
  box(aw,.5,.3,1.6,HOLZ2,TX+3.0,.15,-18.6); [-.5,0,.5].forEach((dz,i)=>ball(aw,.2,[ROT,GELB,0xf07a9a][i],TX+3.0,.42,-18.6+dz));
  verschmelze(aw);
  d.visible=false;
  /* Rahmen aus Eisen um die Klappe, Schwelle aus Stein (alles um DZ nach vorn gerückt) */
  const vor=gruppe(hinten,0,0,DZ), r=gruppe(vor,0,0,0);
  [-1,1].forEach(s=>box(r,.22,TH+.2,.3,EISEN,TX+s*(TB/2+.1),TH/2,ESSE_Z+.08)); box(r,TB+.44,.24,.3,EISEN,TX,TH+.1,ESSE_Z+.08);
  box(r,TB+.4,.1,.6,STEIN2,TX,.05,ESSE_Z+.1);
  [[-1,.5],[-1,1.5],[-1,2.5],[1,.5],[1,1.5],[1,2.5]].forEach(([s,y])=>ball(r,.05,METALL2,TX+s*(TB/2+.1),y,ESSE_Z+.24));
  verschmelze(r);
  /* Klappe: dicke Eisenplatte mit Bändern, Nieten, kleinem Guckloch und Ring, Angeln links */
  const s=lebt(vor,TX-TB/2,0,ESSE_Z-.06);
  const w=gruppe(s,0,0,0);
  box(w,TB-.04,TH-.04,.12,0x34363e,TB/2,TH/2,0);
  [.45,1.5,2.55].forEach(y=>{ box(w,TB-.1,.16,.05,0x4a4c56,TB/2,y,.08); for(let i=0;i<6;i++) ball(w,.04,METALL,.2+i*(TB-.4)/5,y,.11); });
  [.12,TB-.12].forEach(x=>box(w,.1,TH-.2,.05,0x4a4c56,x,TH/2,.08));
  box(w,.56,.42,.06,0x24262c,TB/2,2.05,.1); box(w,.44,.3,.03,0x5a3020,TB/2,2.05,.13);
  [.45,2.55].forEach(y=>{ box(w,.7,.12,.05,DUNKEL,.35,y,.12); walze(w,.06,.3,DUNKEL,0,y,.04); });
  ring(w,.13,.025,METALL2,TB-.42,1.25,.14); ball(w,.05,METALL2,TB-.42,1.38,.14);
  verschmelze(w);
  /* Zahlenschloss rechts neben der Klappe auf einem Eisenblech */
  const zs=gruppe(vor,3.85,0,ESSE_Z);
  box(zs,1.25,1.1,.08,HOLZ2,0,1.75,.05); box(zs,1.35,.08,.12,HOLZ3,0,2.32,.06); box(zs,1.35,.08,.12,HOLZ3,0,1.18,.06);
  const sl=MS.zahlenschloss(zs,0,1.72,.2); sl.scale.setScalar(1.15); verschmelze(zs);
  const glanz=schein(vor,'rgba(255,225,110,.4)',3.85,1.75,ESSE_Z+.55,1.3);
  const licht=new THREE.PointLight(0xfff0d0,0,13,1.5); licht.position.set(TX,2.8,-16.2); sc.add(licht);
  return ausgang(k,{ name:'Rußklappe', einfach:'Ruß-Klappe', steh:[TX,ESSE_Z+DZ+1.8], durch:[TX,-19.2],
    treffer:{x:TX,y:1.6,z:ESSE_Z+DZ+.2,b:TB+.6,h:3.2,t:.8}, schildOben:[TX,3.9,ESSE_Z+DZ+.6], glanz:[3.85,1.8,ESSE_Z+DZ+.4],
    bewege:(auf,t)=>{ const a=Math.max(0,Math.min(1,(auf-.04)/.9)), q=a*a*(3-2*a);
      s.rotation.y=q*1.55; d.visible=auf>.02; licht.intensity=1.4*auf; glanz.visible=auf<.5; glanz.scale.setScalar(1.2+Math.sin((t||0)*3)*.15); } });
}

/* ---------- Esse mit Feuerstelle, Glut, Rauchfang, Funken und Rauch ---------- */
function baueEsse(k,sc,hinten){
  const ZT=MS.ziegelBild([104,50,36],'#2a1e18'), es=gruppe(hinten,0,0,DZ), ZM=-12.95-DZ/2, TM=1.1+DZ;
  /* Mauer der Esse links (mit Feuerstelle) und rechts der Rußklappe, darüber ein Sturz; reicht bis an die Rückwand */
  MS.mauer(es,ZT,7.0,3.55,TM,-2.9,1.775,ZM);
  MS.mauer(es,ZT,1.6,3.55,TM,3.8,1.775,ZM);
  MS.mauer(es,ZT,TB,.55,TM,TX,TH+.275,ZM);
  /* Durchgang durch die dicke Mauer: Seitenwände und Boden */
  [-1,1].forEach(s=>box(es,.12,TH,1.6+DZ,RUSS,TX+s*(TB/2+.04),TH/2,-13.2-DZ/2)); box(es,TB,.06,2.2+DZ,STEIN2,TX,.0,-13.4-DZ/2);
  /* Feuerstelle: gemauerter Herd */
  MS.mauer(es,ZT,4.4,1.0,1.5,-3.2,.5,-11.65);
  const st=gruppe(es,0,0,0);
  box(st,4.6,.14,.32,STEIN2,-3.2,1.07,-10.95); [-1,1].forEach(s=>box(st,.32,.14,1.5,STEIN2,-3.2+s*2.14,1.07,-11.65)); box(st,4.6,.14,.3,STEIN2,-3.2,1.07,-12.32);
  box(st,3.9,.05,1.1,0x140a06,-3.2,1.03,-11.65);
  /* Rauchfang: große Haube über Feuerstelle und Klappe, darüber der Schornstein */
  const hd=(2.4+DZ)/2, hp=gruppe(st,-.9,4.2,-11.2-hd); hp.scale.set(8.06,1,hd*1.414); rohr(hp,.28,1,1.4,RUSS2,0,0,0,4).rotation.y=Math.PI/4;
  box(st,11.7,.34,.36,HOLZ3,-.9,3.66,-11.2); box(st,11.8,.08,.4,EISEN,-.9,3.45,-11.2);
  [-6.4,4.6].forEach(x=>{ box(st,.36,.9,.36,HOLZ3,x,3.1,-11.2); box(st,.3,.3,1.0,HOLZ3,x,2.8,-11.6); });
  box(st,3.0,3.2,1.2+DZ,RUSS,-.9,6.4,-12.9-DZ/2); box(st,3.2,.2,1.4+DZ,RUSS2,-.9,8.0,-12.9-DZ/2);
  /* Löscheimer neben dem Herd */
  rohr(st,.22,.18,.36,HOLZ2,-.3,.18,-10.4,10); [.06,.3].forEach(y=>ring(st,y<.2?.19:.215,.018,EISEN,-.3,y,-10.4).rotation.x=Math.PI/2); walze(st,.2,.02,WASSER,-.3,.33,-10.4);
  verschmelze(st);
  /* Glut: flaches Glutbett aus vielen Stücken */
  const gl=gruppe(es,0,0,0);
  ball(gl,.8,GLUT1,-3.2,1.05,-11.65,2.2,.16,.6);
  for(let i=0;i<30;i++){ const x=-5.0+zufall()*3.6, z=-12.1+zufall()*.9; kohleStueck(gl,.1+zufall()*.08,i%3?GLUT2:GLUT1,x,1.1+zufall()*.06,z); }
  for(let i=0;i<8;i++) kohleStueck(gl,.12,KOHLE,-5.0+i*.5,1.12,-12.15+(i%2)*.1);
  verschmelze(gl); ohneSchatten(gl);
  const sch1=schein(es,'rgba(255,110,40,.85)',-3.2,1.5,-11.3,3.6), sch2=schein(es,'rgba(255,80,20,.45)',-3.2,2.6,-11.6,5.5);
  /* Licht der Glut, im Takt des Blasebalgs heller */
  const L=new THREE.PointLight(0xff6a2a,1.8,17,1.5); L.position.set(-3.2,2.1,-10.2+DZ); sc.add(L);
  /* Funken: ein Punktwolken-Körper, steigt in den Rauchfang */
  const N=28, P=new Float32Array(N*3), F=[]; for(let i=0;i<N;i++) F.push([-4.8+zufall()*3.2,-12.0+zufall()*.7,zufall(),.5+zufall()*.6,(zufall()-.5)*.8]);
  const fgeo=new THREE.BufferGeometry(), fattr=new THREE.BufferAttribute(P,3); fgeo.setAttribute('position',fattr);
  const funken=new THREE.Points(fgeo,new THREE.PointsMaterial({color:0xffc060,size:.16,map:leuchtBild('rgba(255,210,120,1)'),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));
  funken.frustumCulled=false; es.add(funken);
  /* Rauch: drei graue Schwaden ziehen in den Rauchfang */
  const RB=leuchtBild('rgba(70,60,56,.55)');
  const rauch=[0,1,2].map(()=>{ const r=new THREE.Sprite(new THREE.SpriteMaterial({map:RB,transparent:true,depthWrite:false})); es.add(r); return r; });
  k.anim.push(t=>{ const p=pust(t), f=1+Math.sin(t*11)*.07+Math.sin(t*6.3)*.06;
    GLUT1.emissiveIntensity=(.85+p*.45)*f; GLUT2.emissiveIntensity=(.7+p*.6)*f; L.intensity=(1.6+p*.8)*f;
    const s1=(3.4+p*.6)*f; sch1.scale.set(s1,s1*.8,1); sch2.scale.set(5.5*f,5.5*f,1);
    for(let i=0;i<N;i++){ const e=F[i], u=(t*e[3]*.45+e[2])%1; P[i*3]=e[0]+Math.sin(u*6+i)*.25+e[4]*u; P[i*3+1]=1.15+u*3.2; P[i*3+2]=e[1]-u*.6; }
    fattr.needsUpdate=true;
    rauch.forEach((r,i)=>{ const u=(t*.18+i/3)%1; r.position.set(-3.2+Math.sin(t*.7+i*2)*.8,1.6+u*3.4,-11.9-u*.4); const gr=.8+u*1.8; r.scale.set(gr,gr,1); r.material.opacity=1-u; }); });
}

/* ---------- kleine Teile ---------- */
/* Fass mit Eisenreifen */
function fass(par,x,z,h,r){ const g=gruppe(par,x,0,z); walze(g,r*.9,h,HOLZ,0,h/2,0); ball(g,r,HOLZ,0,h/2,0,1,h/2/r*.9,1); [.15,.5,.85].forEach(u=>walze(g,r*(u===.5?1.0:.94),.05,EISEN,0,h*u,0)); walze(g,r*.86,.03,HOLZ2,0,h+.01,0); return g; }
/* kleines Fenster hoch in der Wand mit Tageslicht und offenen Läden (Blick nach +z) */
function fenster(par,x,z,dreh){
  const f=gruppe(par,x,0,z); f.rotation.y=dreh;
  const m=new THREE.Mesh(new THREE.PlaneGeometry(1.1,.9),new THREE.MeshBasicMaterial({color:0xfff2c8})); m.position.set(0,4.3,.03); f.add(m);
  box(f,1.3,.12,.2,HOLZ3,0,4.8,.08); box(f,1.4,.12,.3,HOLZ3,0,3.8,.12); [-1,1].forEach(s=>{ box(f,.12,1.1,.2,HOLZ3,s*.6,4.3,.08); box(f,.5,.9,.06,HOLZ2,s*.95,4.3,.12); box(f,.5,.06,.07,HOLZ3,s*.95,4.5,.15); box(f,.5,.06,.07,HOLZ3,s*.95,4.1,.15); });
  box(f,.05,.9,.05,HOLZ3,0,4.3,.06);
  return f;
}

/* ---------- Raum ---------- */
function baue(k){
  const sc=k.scene;
  const lehm=MS.kornBild('#5e4a3a',['rgba(30,20,14,.35)','rgba(140,110,80,.22)','rgba(84,64,46,.4)','rgba(20,14,10,.25)']);
  const h=MS.huelle(k,{ B,T,H, himmelLicht:0xffd2b0, grund:0x3a2418, staerke:.7, sonne:0xffc898, sonneStaerke:.34,
    wandBild:MS.steinBild(58,30), bodenBild:lehm, bodenWdh:[B/7,T/7], leiste:HOLZ3, sockel:0, oeffnung:{x:TX,b:TB,h:TH} });
  sc.background=new THREE.Color(0x0e0a08);
  const hinten=h.hinten, links=h.links, rechts=h.rechts;
  baueEsse(k,sc,hinten);
  const tuer=baueAusgang(k,sc,hinten);
  /* Esse und Herd sind fest; die Rußklappe ist zu, bis sie aufgeht */
  k.kasten(-.9,-12.95+DZ/2,11.0,1.1+DZ); k.kasten(-3.2,-12.2+DZ/2,4.4,2.6+DZ); k.kreis(-.3,-10.4+DZ,.3);

  /* Steinplatten vor der Esse (feuerfester Boden um Herd und Amboss) */
  { const t=MS.pflasterBild([96,88,82],'#2a2420'); t.wrapS=t.wrapT=THREE.RepeatWrapping; t.repeat.set(3,1.7);
    const m=new THREE.Mesh(new THREE.PlaneGeometry(13,7),new THREE.MeshLambertMaterial({map:t})); m.rotation.x=-Math.PI/2; m.position.set(-1.6,.015,-7.4); m.receiveShadow=true; sc.add(m); }

  /* ---------- Wände: dunkles Gebälk (Pfosten, Kopfbänder, Rähm, Balkenköpfe), Fenster, Borde ---------- */
  const dh=gruppe(hinten,0,0,0), dl=gruppe(links,0,0,0), dr=gruppe(rechts,0,0,0);
  box(dh,B,.45,.5,HOLZ3,0,5.75,HINTEN+.25); [-1,1].forEach((v,i)=>box([dl,dr][i],.5,.45,T,HOLZ3,v*(B/2-.25),5.75,0));
  for(let x=-16;x<=16;x+=3.2){ if(x>-3&&x<1.2) continue; box(dh,.42,.42,.9,HOLZ3,x,5.75,HINTEN+.5); }
  [-1,1].forEach((v,i)=>{ for(let z=-12;z<=12;z+=3.0) box([dl,dr][i],.9,.42,.42,HOLZ3,v*(B/2-.5),5.75,z); });
  const pfosten=(par,x,z,seite)=>{ /* seite: 0 hinten, -1 links, 1 rechts */
    if(seite===0){ box(par,.4,5.6,.3,HOLZ3,x,2.8,HINTEN+.15); [-1,1].forEach(s=>{ const kb=box(par,.22,1.4,.22,HOLZ2,x+s*.5,5.05,HINTEN+.2); kb.rotation.z=-s*.75; }); }
    else { box(par,.3,5.6,.4,HOLZ3,seite*(B/2-.15),2.8,z); [-1,1].forEach(s=>{ const kb=box(par,.22,1.4,.22,HOLZ2,seite*(B/2-.2),5.05,z+s*.5); kb.rotation.x=s*.75; }); } };
  [-17.6,-10.8,6.2,12.4,17.6].forEach(x=>pfosten(dh,x,0,0));
  [-12.6,-2.6,4.6,12.6].forEach(z=>pfosten(dl,0,z,-1)); [-12.6,-5.8,2.2,12.6].forEach(z=>pfosten(dr,0,z,1));
  fenster(dh,-14.4,HINTEN,0); fenster(dh,15.0,HINTEN,0);
  fenster(dl,-B/2,1.0,Math.PI/2); fenster(dl,-B/2,8.6,Math.PI/2); fenster(dr,B/2,-9.2,-Math.PI/2); fenster(dr,B/2,7.4,-Math.PI/2);
  /* Wandbord hinten links mit Krügen und Töpfen */
  { const q=gruppe(dh,-12.6,0,HINTEN); box(q,2.6,.08,.42,HOLZ,0,2.7,.22); [-1.1,1.1].forEach(x=>box(q,.07,.32,.38,HOLZ2,x,2.52,.2));
    [[-.9,0x8a5a3a,.16],[-.4,0xc0663a,.14],[.15,0x5a6a7a,.18],[.7,0xd8c8a0,.15]].forEach(([x,c,r])=>{ walze(q,r,.36,c,x,2.92,.22); walze(q,r*.7,.08,c,x,3.14,.22); }); }
  /* hinten rechts: Haken mit Ketten, Ringen, Seil und Lederschurz */
  { const q=gruppe(dh,14.6,0,HINTEN); box(q,2.6,.16,.08,HOLZ,0,3.3,.05); [-1,-.3,.4,1.1].forEach(x=>flach(walze(q,.04,.24,EISEN,x,3.3,.16)));
    for(let i=0;i<7;i++) ring(q,.07,.022,METALL2,-1,3.18-i*.12,.2).rotation.y=(i%2)*Math.PI/2;
    ring(q,.22,.04,METALL2,-.3,3.02,.18); ring(q,.16,.035,METALL2,-.3,3.0,.22);
    [0,1,2].forEach(i=>ring(q,.26-i*.03,.05,0xc8a870,.4,2.9-i*.04,.2+i*.03));
    box(q,.6,1.2,.05,LEDER,1.1,2.6,.14); box(q,.6,.07,.06,LEDER2,1.1,3.12,.16); }
  /* links: Lederschurz und Kittel am Haken, Wandlaterne (nur Schein) */
  { const q=gruppe(dl,-B/2,0,-2.6); q.rotation.y=Math.PI/2; box(q,.36,.36,.36,EISEN,1.2,3.2,.2); walze(q,.16,.4,0xffe2a0,1.2,3.5,.38); kegel(q,.22,.24,EISEN,1.2,3.82,.38); walze(q,.18,.05,EISEN,1.2,3.28,.38); box(q,.06,.06,.36,EISEN,1.2,3.6,.2); }
  const lat=schein(links,'rgba(255,200,110,.7)',-B/2+.4,3.5,-3.8,1.6);
  /* Heunetz an der rechten Wand über dem Sattel */
  { const q=gruppe(dr,B/2-.5,0,4.6); flach(walze(q,.04,.5,EISEN,.2,3.3,0)).rotation.set(0,0,Math.PI/2); ball(q,.45,HEU,-.05,2.75,0,.75,1.1,1); ball(q,.3,HEU2,-.2,2.45,.15,.9,.8,1);
    for(let i=0;i<5;i++){ const r=ring(q,.36-Math.abs(i-2)*.07,.012,0x8a6a40,-.05,2.45+i*.16,0); r.rotation.x=Math.PI/2; } }
  [dh,dl,dr].forEach(g=>{ verschmelze(g); ohneSchatten(g); });

  /* ---------- Deko am Boden ---------- */
  const v=gruppe(sc,0,0,0);
  /* Fässer: hinten links, vorn rechts */
  fass(v,-16.8,-12.3,1.1,.5); fass(v,-15.8,-12.6,.9,.42); k.kreis(-16.8,-12.3,.55); k.kreis(-15.8,-12.6,.46);
  fass(v,16.5,12.3,1.1,.5); fass(v,15.5,12.6,.9,.42); k.kreis(16.5,12.3,.55); k.kreis(15.5,12.6,.46);
  /* Brennholzstapel an der linken Wand */
  { const X=-17.15, Z0=5.4; [[0,4],[1,3],[2,2]].forEach(([rw,n])=>{ for(let i=0;i<n;i++){ const x=X-(n-1)*.16+i*.32, y=.16+rw*.28; flach(walze(v,.15,2.4,HOLZ2,x,y,Z0)); [-1,1].forEach(s=>flach(walze(v,.13,.02,HELLHOLZ,x,y,Z0+s*1.21))); } }); k.kasten(X,Z0,1.3,2.6); }
  /* Wagenrad lehnt an der linken Wand vorn */
  { const q=gruppe(v,-17.55,0,11.4); q.rotation.y=Math.PI/2; const rr=gruppe(q,0,.85,0); rr.rotation.x=-.12;
    ring(rr,.8,.07,HOLZ2,0,0,0); walze(rr,.14,.22,HOLZ3,0,0,0).rotation.x=Math.PI/2; for(let i=0;i<6;i++){ const sp=box(rr,.07,1.5,.06,HOLZ,0,0,0); sp.rotation.z=i*Math.PI/6; } ring(rr,.82,.03,EISEN,0,0,0); k.kasten(-17.55,11.4,.8,1.8); }
  /* Gestell mit Eisenstangen an der rechten Wand (liegende Stangen ohne Spitzen) */
  { const q=gruppe(v,17.2,0,-8.4); [-1,1].forEach(s=>{ box(q,.7,.1,.1,HOLZ2,0,.5,s*1.0); box(q,.7,.1,.1,HOLZ2,0,1.1,s*1.0); [-.3,.3].forEach(x=>box(q,.1,1.2,.1,HOLZ3,x,.6,s*1.0)); });
    for(let i=0;i<6;i++){ const st=walze(q,.04,2.4,i%2?EISEN:METALL2,-.24+i*.09,.6,0); st.rotation.x=Math.PI/2; }
    for(let i=0;i<4;i++){ const st=box(q,.1,.06,2.4,EISEN,-.2+i*.13,1.18,0); } k.kasten(17.2,-8.4,1.0,2.4); }
  /* Heuhaufen beim Pferd (flach und zerzaust, nah am Maul) und Wassereimer */
  { const q=gruppe(v,9.5,0,-1.0); [[0,.12,0,.5],[-.42,.08,.2,.36],[.38,.08,-.18,.38],[.12,.07,.42,.3],[-.22,.07,-.38,.32]].forEach(([x,y,z,r],i)=>ball(q,r,[HEU2,0xb8903a,0xc8a048][i%3],x,y,z,1.15,.38,1.05)); const S=[]; for(let i=0;i<110;i++){ const a=zufall()*6.3, r=.1+zufall()*.7; S.push([Math.cos(a)*r,.06+zufall()*.22*(1.1-r),Math.sin(a)*r,.25+zufall()*.3,.014,.02,[HEU2,0xb8903a,0xd0aa50][i%3],-a+(zufall()-.5)*1.6,(zufall()-.5)*.6,(zufall()-.5)*1.6]); } MS.viele(q,GEO.box,S); k.kreis(9.5,-1.0,.7); }
  { const q=gruppe(v,14.6,0,2.7); rohr(q,.24,.2,.42,HOLZ,0,.21,0,10); [.08,.34].forEach(y=>ring(q,y<.2?.21:.235,.02,EISEN,0,y,0).rotation.x=Math.PI/2); walze(q,.22,.02,WASSER,0,.38,0); k.kreis(14.6,2.7,.3); }
  /* Stroh auf dem Boden um das Pferd */
  { const S=[]; for(let i=0;i<70;i++){ const x=9+zufall()*5.4, z=-1.2+zufall()*3.6; S.push([x,.02,z,.25+zufall()*.2,.015,.02,i%2?HEU:HEU2,zufall()*3]); } MS.viele(v,GEO.box,S); }
  /* Hocker bei der Werkbank */
  { const q=gruppe(v,-8.4,0,.9); walze(q,.3,.08,HOLZ,0,.5,0); [0,1,2].forEach(i=>{ const a=i*2.094; strich(q,[Math.cos(a)*.18,.48,Math.sin(a)*.18],[Math.cos(a)*.3,0,Math.sin(a)*.3],.035,HOLZ2); }); k.kreis(-8.4,.9,.36); }
  /* Holzklötze vorn rechts (Sitzplatz) */
  { const q=gruppe(v,3.6,0,12.2); walze(q,.36,.55,HOLZ2,0,.27,0); walze(q,.3,.02,HELLHOLZ,0,.55,0); walze(q,.3,.45,HOLZ2,.9,.22,.25); walze(q,.25,.02,HELLHOLZ,.9,.45,.25); k.kreis(3.6,12.2,.4); k.kreis(4.5,12.45,.34); }


  /* ---------- mehr Leben auf dem Boden: Trittsteine (kleine, eckige, dunkle Steine), Steinchen, Flecken, Späne, Stroh, Kohlenstaub ---------- */
  { const W=[], weg=(a,c,b,n)=>{ for(let i=0;i<n;i++){ const u=i/(n-1), q=1-u, x=q*q*a[0]+2*u*q*c[0]+u*u*b[0], z=q*q*a[1]+2*u*q*c[1]+u*u*b[1];
        const tx=2*q*(c[0]-a[0])+2*u*(b[0]-c[0]), tz=2*q*(c[1]-a[1])+2*u*(b[1]-c[1]), l=Math.hypot(tx,tz)||1, nx=-tz/l, nz=tx/l, seite=(i%2?1:-1)*(.12+zufall()*.18), col=[0x4e4740,0x564e46,0x48423c][i%3];
        W.push([x+nx*seite+(zufall()-.5)*.15,.03,z+nz*seite+(zufall()-.5)*.15,.26+zufall()*.12,.06,.22+zufall()*.1,col,zufall()*3]); } };
    weg([.9,12.2],[-1.8,5.5],[1.0,-2.6],17); weg([-.4,7.6],[-4.6,3.8],[-8.8,2.4],9); weg([.4,1.2],[3.6,3.2],[8.0,3.0],8);
    MS.viele(v,GEO.box,W); }
  { const S=[], F=[], K=[], SP=[];
    for(let i=0;i<170;i++){ const x=-16+zufall()*32, z=-9+zufall()*21; S.push([x,.03,z,.05+zufall()*.07,.04,.05+zufall()*.06,[0x7a7066,0x5a524a,0x8a8070][i%3],zufall()*3]); }
    for(let i=0;i<30;i++){ const x=-14+zufall()*28, z=-6+zufall()*17, r=.16+zufall()*.18; F.push([x,.006,z,r,.01,r*(.8+zufall()*.25),i%2?0x50402f:0x574634,zufall()*3]); }
    for(let i=0;i<90;i++){ const a=zufall()*6.3, r=zufall(), x=i<60?-3.2+Math.cos(a)*r*3.2:13.5+Math.cos(a)*r*1.6, z=i<60?-8.6+Math.sin(a)*r*1.1:9.5+Math.sin(a)*r*1.6;
      K.push([x,.015,z,.04+zufall()*.06,.02,.04+zufall()*.05,i%2?0x222228:0x34343c,zufall()*3]); }
    for(let i=0;i<70;i++){ const bei=i<40, x=bei?-11+(zufall()-.5)*4:-15.4+(zufall()-.5)*2.0, z=bei?.9+zufall()*1.0:3.0+(zufall()-.5)*2.0;
      SP.push([x,.02,z,.14+zufall()*.1,.02,.05,i%3?0xe0b880:0xc89a60,zufall()*3,0,(zufall()-.5)*.4]); }
    for(let i=0;i<60;i++){ const x=-12+zufall()*24, z=-4+zufall()*15; SP.push([x,.015,z,.22+zufall()*.2,.012,.018,i%2?HEU:HEU2,zufall()*3]); }
    MS.viele(v,GEO.sph,S); MS.viele(v,new THREE.CylinderGeometry(1,1,1,20),F); MS.viele(v,GEO.box,K); MS.viele(v,GEO.box,SP); }
  /* Hackklotz mit gespaltenen Holzscheiten */
  { const q=gruppe(v,-15.4,0,3.0); walze(q,.46,.6,HOLZ2,0,.3,0); walze(q,.42,.02,HELLHOLZ,0,.61,0); [.15,.45].forEach(y=>walze(q,.47,.03,0x5a3a1c,0,y,0));
    const sch=(x,y,z,d)=>{ const m=box(q,.6,.16,.18,HOLZ,x,y,z); m.rotation.y=d; const n=box(q,.02,.15,.17,HELLHOLZ,x+Math.cos(d)*.31,y,z-Math.sin(d)*.31); n.rotation.y=d; };
    sch(0,.7,0,.3); [[.75,.3,.4],[-.7,.4,2.2],[.2,.75,1.4],[-.3,-.75,2.8],[.85,-.4,-.6]].forEach(([x,z,d])=>sch(x,.08,z,d)); k.kreis(-15.4,3.0,.55); }
  /* zweiter kleiner Brennholzstapel vorn */
  { const X=-3.6, Z0=9.2; [[0,5],[1,4],[2,3]].forEach(([rw,n])=>{ for(let i=0;i<n;i++){ const z=Z0-(n-1)*.17+i*.34, y=.16+rw*.28; quer(walze(v,.15,1.6,rw%2?HOLZ2:0x6a4224,X,y,z)); [-1,1].forEach(s=>quer(walze(v,.13,.02,HELLHOLZ,X+s*.81,y,z))); } }); k.kasten(X,Z0,1.8,1.8); }
  /* Bündel Eisenstangen auf zwei Holzklötzen (stumpfe Enden) */
  { const q=gruppe(v,5.4,0,-6.8); [-.8,.8].forEach(x=>box(q,.3,.18,.6,HOLZ2,x,.09,0));
    for(let i=0;i<7;i++){ const st=walze(q,.05,2.2,i%2?EISEN:METALL2,0,.24+(i>3?.09:0),-.16+(i%4)*.1+(i>3?.05:0)); st.rotation.z=Math.PI/2; }
    [-.5,.5].forEach(x=>{ const b=ring(q,.2,.025,0x5a5e68,x,.27,0); b.rotation.y=Math.PI/2; }); k.kasten(5.4,-6.8,2.4,.7); }
  /* Fässer bei den Pferdesachen */
  fass(v,9.4,-4.6,1.0,.45); fass(v,10.2,-5.3,.8,.38); k.kreis(9.4,-4.6,.5); k.kreis(10.2,-5.3,.42);
  /* Sägebock mit Stamm */
  { const q=gruppe(v,4.0,0,-1.8); [-.6,.6].forEach(x=>{ strich(q,[x-.15,0,-.3],[x+.1,.8,.25],.05,HOLZ2); strich(q,[x-.15,0,.3],[x+.1,.8,-.25],.05,HOLZ2); });
    quer(walze(q,.2,1.7,0x7a5028,0,.82,0)); [-1,1].forEach(s=>{ const e=walze(q,.18,.02,HELLHOLZ,s*.86,.82,0); e.rotation.z=Math.PI/2; }); k.kasten(4.0,-1.8,1.8,.8); }
  /* Strohballen beim Pferd */
  { const q=gruppe(v,8.6,0,4.4); box(q,1.26,.56,.66,HEU2,0,.29,0); [-.35,.35].forEach(x=>{ box(q,.03,.6,.7,0x8a5a2a,x,.3,0); });
    const S=[]; for(let i=0;i<110;i++){ const f=i%3, c=[HEU,0xf0d070,HEU2,0xd8b050][i%4];
      if(f===0) S.push([(zufall()-.5)*1.3,.58+zufall()*.04,(zufall()-.5)*.66,.28+zufall()*.2,.018,.03,c,(zufall()-.5)*.6]);
      else if(f===1) S.push([(zufall()-.5)*1.3,.04+zufall()*.52,.335,.26+zufall()*.2,.025,.018,c,0,0,(zufall()-.5)*.5]);
      else S.push([(zufall()-.5)*1.3,.04+zufall()*.52,-.335,.26+zufall()*.2,.025,.018,c,0,0,(zufall()-.5)*.5]); }
    for(let i=0;i<14;i++) S.push([(i<7?-1:1)*(.63+zufall()*.02),.05+(i%7)*.08,(zufall()-.5)*.6,.02,.02,.2+zufall()*.1,i%2?HEU:HEU2,0]);
    MS.viele(q,GEO.box,S); k.kasten(8.6,4.4,1.4,.8); }
  /* Vordergrund (eher am Rand): liegende Holzscheite, Schemel, flache Eisenbleche, niedrige Bank, Holzspäne */
  { const q=gruppe(v,-5.8,0,7.4); [[0,.1,0,.2],[.05,.1,.34,-.1],[-.02,.29,.17,.05]].forEach(([x,y,z,d])=>{ const m=quer(walze(q,.1,1.1,y>.2?0x7a5028:HOLZ2,x,y,z)); m.rotation.y=d; }); [-1,1].forEach(s2=>{ box(q,.02,.18,.18,HELLHOLZ,s2*.56,.1,0); box(q,.02,.18,.18,HELLHOLZ,s2*.56,.1,.34); }); k.kasten(-5.8,7.55,1.3,.8); }
  { const q=gruppe(v,2.9,0,7.9); walze(q,.24,.07,HOLZ,0,.46,0); [0,1,2].forEach(i=>{ const a=i*2.094+.4; strich(q,[Math.cos(a)*.14,.44,Math.sin(a)*.14],[Math.cos(a)*.26,0,Math.sin(a)*.26],.03,HOLZ2); }); k.kreis(2.9,7.9,.3); }
  { const q=gruppe(v,-7.2,0,5.6); box(q,.5,.4,.5,HOLZ2,.45,.2,0); const a=box(q,1.0,.04,.62,0x34383e,-.05,.32,0); a.rotation.z=-.55; const b=box(q,.85,.04,.5,0x2c3036,-.1,.24,.05); b.rotation.z=-.4; [[-.2,.38,.12],[.12,.5,-.15],[-.35,.22,-.05]].forEach(([x,y,z])=>{ const r=ball(q,.07,0x8a4a22,x,y+.03,z,1.3,.25,1); r.rotation.z=-.55; }); box(q,.95,.005,.6,mat(0x6a707a,{emissive:0x101418}),-.05,.345,0).rotation.z=-.55; k.kasten(-7.2,5.6,1.2,.8); }
  { const q=gruppe(v,-1.9,0,8.8); ball(q,.36,0x8a6e44,0,.3,0,1,.85,.9); ball(q,.26,0x9a7c4e,.05,.62,0,.85,.7,.8); walze(q,.08,.12,0x7a5e38,.05,.82,0); ring(q,.09,.02,0x5a3e20,.05,.78,0).rotation.x=Math.PI/2; ball(q,.1,0x8a6e44,.08,.92,0,1.3,.6,1);
    [[.2,.36,.3],[-.25,.2,.28],[.3,.2,-.25]].forEach(([x,y,z])=>{ const n=box(q,.2,.012,.012,0x6a5434,x,y,z); n.rotation.y=x; }); kohleStueck(q,.06,KOHLE,.32,.04,.36); kohleStueck(q,.05,KOHLE2,.22,.03,.5); k.kreis(-1.9,8.8,.38); }
  { const q=gruppe(v,3.0,0,9.3); q.rotation.y=.18; box(q,2.2,.3,.32,0x6a4426,0,.15,0); box(q,.02,.28,.3,0x9a7448,1.1,.15,0); box(q,.02,.28,.3,0x9a7448,-1.1,.15,0); [-.6,.3].forEach(x=>box(q,.25,.02,.33,0x4a2e18,x,.3,0)); k.kasten(3.0,9.3,2.2,.7); }
  { const q=gruppe(v,5.6,0,10.0); box(q,1.6,.08,.42,HOLZ,0,.45,0); [-.6,.6].forEach(x=>box(q,.1,.42,.36,HOLZ2,x,.21,0)); k.kasten(5.6,10.0,1.7,.5); }
  { const SP=[]; for(let i=0;i<50;i++) SP.push([-1+zufall()*3.2,.02,8.1+zufall()*1.6,.12+zufall()*.1,.02,.05,i%3?0xe0b880:0xc89a60,zufall()*3,0,(zufall()-.5)*.4]); MS.viele(v,GEO.box,SP); }
  /* rechts vorn: Sattel auf dem Bock, Haferkiste mit Bürsten */
  { const q=gruppe(v,15.8,0,4.6); [-.55,.55].forEach(z=>{ strich(q,[-.35,0,z],[0,.9,z],.05,HOLZ2); strich(q,[.35,0,z],[0,.9,z],.05,HOLZ2); }); flach(walze(q,.08,1.4,HOLZ3,0,.92,0));
    const sa=gruppe(q,0,.98,0); ball(sa,.4,0x7a3a1a,0,0,0,1.25,.4,1.1); box(sa,1.0,.5,.05,0x6a3018,0,-.2,.38); box(sa,1.0,.5,.05,0x6a3018,0,-.2,-.38); ball(sa,.12,0x5a2a10,0,.14,-.35,1,1,.8);
    box(sa,1.15,.06,1.0,BANNERROT,0,-.06,0); [-1,1].forEach(s=>{ strich(sa,[0,-.3,s*.4],[0,-.75,s*.42],.015,EISEN); ring(sa,.08,.018,METALL2,0,-.82,s*.42).rotation.y=Math.PI/2; });
    k.kasten(15.8,4.6,.9,1.4); }
  { const q=gruppe(v,16.9,0,9.0); box(q,.8,.6,1.3,HOLZ,0,.3,0); box(q,.86,.08,1.36,HOLZ2,0,.64,0); [-.45,.45].forEach(z=>box(q,.84,.62,.06,EISEN,0,.31,z));
    box(q,.3,.1,.5,HOLZ2,0,.72,-.2); for(let i=0;i<5;i++) box(q,.04,.08,.04,0x3a2a1a,-.1+i*.05,.8,-.2); ball(q,.12,0xd8b050,.05,.72,.35,1.2,.5,1); k.kasten(16.9,9.0,.9,1.4); }
  verschmelze(v);

  /* ---------- Licht: zwei warme Grundlichter (mit Glut und Gasse vier Punktlichter) ---------- */
  [[7,4.8,-3,.5,22],[-6,4.8,6,.45,22]].forEach(([x,y,z,i,d])=>{ const l=new THREE.PointLight(0xffc890,i,d,1.5); l.position.set(x,y,z); sc.add(l); });
  k.anim.push(t=>{ const s=1.6+Math.sin(t*5.3)*.08; lat.scale.set(s,s,1); });

  /* ---------- Leben: Schmied und Schmiedin am Rand, Katze vorn ---------- */
  const schurz=(f,c)=>{ const w=gruppe(f.rumpf,0,0,0); box(w,.5,.95,.04,c,0,.95,.3); box(w,.44,.04,.36,c,0,1.4,.12); verschmelze(w); };
  { const f=MS.person(k,sc,-14.4,-11.6,.7,{ farbe:0xd8c8a0, hose:0x4a3a2a, haar:0x3a2414, phase:0 }); schurz(f,LEDER);
    const hm=gruppe(f.armR,0,0,0); strich(hm,[.16,-.6,.02],[.18,-.62,.55],.035,HOLZ); box(hm,.28,.14,.14,METALL2,.18,-.62,.6); k.kreis(-14.4,-11.6,.5); }
  { const f=MS.person(k,sc,14.0,-11.3,-.6,{ farbe:0x7a8a5a, rock:true, haar:0xb86a2a, kappe:CREME, phase:2 }); schurz(f,LEDER2);
    const zg=gruppe(f.armR,0,0,0); strich(zg,[.16,-.6,.02],[.2,-.7,.6],.022,EISEN); strich(zg,[.16,-.6,.02],[.12,-.7,.6],.022,EISEN); k.kreis(14.0,-11.3,.5); }
  { const n=sc.children.length; katze(k,[[-7,11.6],[-3,12.3],[2.2,11.8],[2.6,10.4],[-1.5,10.3],[-6.4,10.4]],1.0); sc.children[n].scale.setScalar(.68); }

  return { tuer, start:[0,4.5] };
}

/* Verstecke für den Edelstein */
const verstecke=[[-12.4,-11.4],[-16.0,-4.2],[-5.8,-8.8],[0.2,-7.6],[5.6,-11.0],[11.6,-9.4],[16.2,-5.4],[7.6,-5.2],[2.2,-0.6],[-7.4,-3.2],
  [-15.6,1.2],[-14.6,6.6],[-8.0,6.9],[-3.6,12.0],[1.2,9.6],[9.0,7.6],[16.6,7.0],[15.4,-1.8],[8.4,2.4],[-12.8,12.2]];

/* Gegenstände: Reihenfolge = ort 1 bis 10. steh = Platz der Figur davor, treffer = Tippfläche [Breite, Höhe, Tiefe] */
const gegenstaende=[
  { x:-3.5, z:-6.0, kasten:[2.6,1.2], steh:[-3.5,-3.9], treffer:[2.5,1.8,1.2], baue(g,k){ /* 1 Amboss auf dem Holzklotz */
      walze(g,.56,.7,0x5a3a22,0,.35,0); walze(g,.5,.02,0x8a6038,0,.71,0); [.12,.58].forEach(y=>walze(g,.575,.05,EISEN,0,y,0));
      box(g,.9,.14,.62,EISEN,0,.78,0); box(g,.5,.32,.38,EISEN,0,1.0,0); box(g,1.3,.28,.5,0x464a54,0,1.28,0); box(g,1.28,.03,.48,STAHL,0,1.43,0);
      const horn=kegel(g,.22,.75,0x464a54,-1.02,1.3,0); horn.rotation.z=Math.PI/2; box(g,.3,.2,.34,0x464a54,.78,1.32,0);
      /* glühendes Werkstück (Hufeisen) mit Zange, Hammer liegt daneben */
      const ws=ring(g,.16,.04,WERKSTUECK,-.15,1.47,0,Math.PI*1.4); ws.rotation.set(-Math.PI/2,0,-.2*Math.PI); ws.castShadow=false;
      strich(g,[-.05,1.48,.05],[.75,1.5,.75],.025,EISEN); strich(g,[.02,1.48,-.02],[.85,1.5,.62],.025,EISEN);
      box(g,.12,.06,.7,HOLZ,.5,1.47,-.05).rotation.y=.4; box(g,.26,.13,.13,METALL2,.38,1.53,-.36).rotation.y=.4;
      const sc=schein(g,'rgba(255,120,40,.8)',-.15,1.55,0,.9);
      k.anim.push(t=>{ const f=1+Math.sin(t*9)*.08; WERKSTUECK.emissiveIntensity=.8*f; sc.scale.set(.9*f,.9*f,1); }); } },
  { x:-7.6, z:-11.8, kasten:[3.4,1.4], steh:[-7.6,-9.6], treffer:[3.4,1.9,1.4], baue(g,k){ /* 2 Blasebalg: großer Lederbalg auf dem Bock, Düse bis an den Herd */
      [-.8,.8].forEach(x=>{ [-1,1].forEach(s=>strich(g,[x,0,s*.5],[x,.66,0],.06,HOLZ2)); box(g,.12,.1,1.0,HOLZ2,x,.3,0); });
      box(g,2.0,.1,.14,HOLZ3,0,.62,0);
      /* Keilform: hinten breit, vorn schmal */
      const breit=x=>.45+.8*(1.0-x)/2.3, XS=[-1.15,-.82,-.49,-.16,.17,.5,.83];
      XS.forEach(x=>box(g,.34,.08,breit(x)+.08,HOLZ,x,.7,0));
      /* Kopfstück mit Eisenbändern und Düse */
      box(g,.4,.62,.56,HOLZ3,1.18,1.03,0); [1.04,1.32].forEach(x=>box(g,.05,.64,.6,EISEN,x,1.03,0));
      const du=rohr(g,.09,.17,.95,0x6a6e78,1.8,.95,0,14); du.rotation.z=-Math.PI/2; [1.42,1.8].forEach(x=>walze(g,.19-(x-1.42)*.12,.07,METALL,x,.95,0).rotation.z=Math.PI/2); walze(g,.11,.08,METALL,2.2,.95,0).rotation.z=Math.PI/2;
      /* Leder: kräftig braun, Streifen mit Falten, wachsen mit der Öffnung (mindestens 0,4) */
      const led=lebt(g,0,0,0), L=[];
      XS.forEach((x,i)=>{ const m=box(led,.34,1,breit(x),i%2?0x4a2410:0x56301a,x,.99,0), f1=box(led,.36,.07,breit(x)+.18,0x2a1408,x,.99,0), f2=box(led,.36,.07,breit(x)+.18,0x2a1408,x,.99,0); L.push([m,f1,f2,x]); });
      /* Deckbrett mit Griffstange, dreht am Kopfstück */
      const dk=lebt(g,1.0,1.14,0);
      XS.forEach(x=>box(dk,.34,.08,breit(x)+.08,HOLZ,x-1.0,.04,0)); [-2.0,-1.2,-.4].forEach(x=>box(dk,.05,.05,breit(x+1.0)+.1,HOLZ3,x,.1,0));
      [-1,1].forEach(s=>strich(dk,[-2.1,.08,s*.42],[-2.2,.72,s*.42],.045,HOLZ3)); flach(walze(dk,.06,1.0,HOLZ2,-2.2,.74,0));
      k.anim.push(t=>{ const a=balgAuf(t); dk.rotation.z=-a; L.forEach(([m,f1,f2,x])=>{ const sp=.4+(1.0-x)*Math.tan(a); m.scale.y=sp; m.position.y=.74+sp/2; f1.position.y=.74+sp*.33; f2.position.y=.74+sp*.67; }); }); } },
  { x:-B/2, z:-7.0, wand:'links', dreh:Math.PI/2, kasten:[.8,3.6], steh:[-16.2,-7.0], treffer:[3.6,2.4,.6], trefferY:1.4, baue(g){ /* 3 Hufeisenwand: Brett mit acht Hufeisen */
      box(g,3.4,2.1,.12,HOLZ2,0,2.6,.08); [-1,1].forEach(s=>box(g,.14,2.3,.18,HOLZ3,s*1.72,2.6,.1)); box(g,3.6,.14,.2,HOLZ3,0,3.72,.1); box(g,3.6,.14,.2,HOLZ3,0,1.5,.1);
      box(g,3.3,.06,.14,HOLZ3,0,2.6,.16);
      [3.15,2.05].forEach((y,r)=>[-1.2,-.4,.4,1.2].forEach((x,i)=>{ const hf=ring(g,.25,.06,(r+i)%3?STAHL:0x7a8088,x,y,.2,Math.PI*1.4); hf.rotation.z=-.2*Math.PI; ball(g,.045,EISEN,x,y+.32,.22); }));
      ohneSchatten(g); } },
  { x:-11.5, z:8.0, r:1.05, steh:[-9.3,8.6], treffer:[2.1,1.4,2.1], baue(g,k){ /* 4 Wasserzuber mit Dampf */
      rohr(g,1.0,.86,.86,HOLZ,0,.43,0,22,true); walze(g,.86,.04,HOLZ2,0,.04,0);
      for(let i=0;i<14;i++){ const a=i*Math.PI/7; box(g,.03,.86,.04,HOLZ3,Math.cos(a)*.94,.43,Math.sin(a)*.94).rotation.y=-a; }
      [.2,.66].forEach(y=>{ const rr=ring(g,y<.4?.89:.97,.035,EISEN,0,y,0); rr.rotation.x=Math.PI/2; });
      [-1,1].forEach(s=>{ box(g,.16,.14,.3,HOLZ,s*1.05,.82,0); });
      walze(g,.95,.04,WASSER,0,.74,0); walze(g,.5,.02,0x6aa8d0,.2,.765,-.15);
      /* Schöpfkelle am Rand */
      strich(g,[.5,.76,.5],[1.0,1.1,.95],.03,HOLZ2); rohr(g,.14,.1,.12,HOLZ,.4,.72,.4,10);
      const da=lebt(g,0,.8,0), DB=leuchtBild('rgba(255,255,255,.5)');
      const w=[0,1,2,3].map(()=>{ const s=new THREE.Sprite(new THREE.SpriteMaterial({map:DB,transparent:true,depthWrite:false})); da.add(s); return s; });
      k.anim.push(t=>{ w.forEach((s,i)=>{ const u=(t*.32+i/4)%1; s.position.set(Math.sin(i*1.7)*.4+u*.2,u*1.3,Math.cos(i*2.3)*.4); const gr=.25+u*.7; s.scale.set(gr,gr,1); s.material.opacity=.9*(1-u); }); }); } },
  { x:9.0, z:HINTEN, wand:'hinten', steh:[9.0,-11.6], treffer:[3.8,2.2,.6], trefferY:1.5, baue(g){ /* 5 Werkzeugbrett: Zangen, Hämmer, Feilen */
      box(g,3.6,1.9,.1,HOLZ,0,2.6,.06); [-1,1].forEach(s=>box(g,.14,2.06,.16,HOLZ3,s*1.8,2.6,.08)); box(g,3.74,.14,.18,HOLZ3,0,3.6,.08); box(g,3.74,.14,.18,HOLZ3,0,1.6,.08);
      box(g,3.4,.1,.12,HOLZ2,0,3.3,.14);
      const pflock=(x,y)=>flach(walze(g,.035,.2,EISEN,x,y,.18));
      /* zwei Hämmer */
      [[-1.4,.9],[-.95,.7]].forEach(([x,l])=>{ pflock(x,3.25); box(g,.07,l,.06,HOLZ2,x,3.15-l/2,.2); box(g,.34,.14,.14,METALL2,x,3.15-l-.05,.2); });
      /* zwei Zangen */
      [[-.35,EISEN],[.15,0x5a5e68]].forEach(([x,c])=>{ pflock(x,3.25); strich(g,[x-.05,3.2,.2],[x-.16,2.0,.2],.025,c); strich(g,[x+.05,3.2,.2],[x+.16,2.0,.2],.025,c); ball(g,.05,c,x,3.0,.21); strich(g,[x-.05,3.2,.2],[x+.05,3.2,.2],.02,c); });
      /* zwei Feilen mit Holzgriff */
      [.65,1.05].forEach((x,i)=>{ pflock(x,3.25); box(g,.1,.24,.08,HOLZ2,x,3.05,.2); box(g,.08,.75-i*.1,.03,0x8a9098,x,2.55+i*.05,.2); for(let j=0;j<5;j++) box(g,.09,.02,.035,0x5a606a,x,2.3+j*.12+i*.05,.21); });
      /* Nagelreihe und Bürste */
      for(let i=0;i<7;i++) ball(g,.035,METALL2,1.3+(i%2)*.15,2.0+i*.15,.16);
      box(g,.5,.12,.1,HOLZ2,-.9,1.85,.2); for(let i=0;i<6;i++) box(g,.03,.1,.06,0x3a3a3a,-1.1+i*.08,1.75,.2);
      ohneSchatten(g); } },
  { x:16.8, z:-3.0, wand:'rechts', steh:[16.3,-1.1], treffer:[2.2,1.9,.8], trefferY:2.4, baue(g,k){ /* 6 Zunftzeichen-Tafel am Ausleger */
      box(g,.16,.9,.3,EISEN,1.15,4.1,0); strich(g,[1.2,4.35,0],[-.95,4.35,0],.05,EISEN); strich(g,[1.15,3.75,0],[.1,4.33,0],.035,EISEN);
      ring(g,.2,.03,EISEN,.65,4.12,0,Math.PI*1.5); ball(g,.07,GOLD,-.97,4.35,0);
      const sb=lebt(g,-.15,4.33,0);
      [-.55,.55].forEach(x=>strich(sb,[x*.9,0,0],[x,-.38,0],.015,EISEN));
      box(sb,1.62,1.32,.08,HOLZ3,0,-1.04,0);
      const tex=zunftBild(); [1,-1].forEach(s=>{ const m=new THREE.Mesh(new THREE.PlaneGeometry(1.48,1.18),new THREE.MeshLambertMaterial({map:tex})); m.position.set(0,-1.04,s*.045); if(s<0) m.rotation.y=Math.PI; sb.add(m); });
      k.anim.push(t=>{ sb.rotation.x=Math.sin(t*.9)*.06; sb.rotation.z=Math.sin(t*.6)*.02; }); } },
  { x:13.5, z:9.5, r:.75, steh:[11.4,9.5], treffer:[1.5,1.4,1.5], baue(g){ /* 7 Kohlekorb mit Schaufel */
      rohr(g,.66,.5,.8,0x8a6a3a,0,.4,0,18,true); walze(g,.5,.03,0x5a3a1c,0,.02,0);
      [.12,.32,.52,.72].forEach((y,i)=>{ const rr=ring(g,.5+y*.2,.03,i%2?0x6a4a24:0xa8844a,0,y,0); rr.rotation.x=Math.PI/2; });
      for(let i=0;i<12;i++){ const a=i*Math.PI/6; strich(g,[Math.cos(a)*.5,.02,Math.sin(a)*.5],[Math.cos(a)*.66,.8,Math.sin(a)*.66],.022,0x5a3a1c); }
      [-1,1].forEach(s=>{ const h=ring(g,.18,.035,0x6a4a24,s*.68,.82,0,Math.PI); h.rotation.y=Math.PI/2; });
      walze(g,.6,.05,KOHLE,0,.72,0);
      for(let i=0;i<16;i++){ const a=i*2.4, rr=i<6?.18:.42; kohleStueck(g,.13+(i%3)*.03,i%2?KOHLE:KOHLE2,Math.cos(a)*rr,.8+(i<6?.12:0),Math.sin(a)*rr); }
      strich(g,[.3,.85,.2],[.9,1.6,.7],.035,HOLZ2); const sb=box(g,.3,.04,.36,METALL2,.24,.82,.15); sb.rotation.set(.5,-.7,.3); } },
  { x:6.0, z:5.0, kasten:[1.8,1.1], steh:[6.0,7.2], treffer:[1.8,1.9,1.2], baue(g,k){ /* 8 Schleifstein mit Kurbel und Wassertrog */
      [-1,1].forEach(s=>{ strich(g,[-.75,0,s*.3],[0,1.05,s*.3],.06,HOLZ2); strich(g,[.75,0,s*.3],[0,1.05,s*.3],.06,HOLZ2); box(g,1.7,.12,.12,HOLZ3,0,.06,s*.3); });
      box(g,.2,.14,.8,HOLZ3,0,1.05,0);
      box(g,.9,.28,.4,HOLZ,0,.3,0); box(g,.8,.03,.3,WASSER,0,.43,0);
      const st=lebt(g,0,1.05,0);
      const sw=walze(st,.55,.2,0x9a9aa8,0,0,0); sw.rotation.x=Math.PI/2; walze(st,.2,.22,0x7a7a88,0,0,0).rotation.x=Math.PI/2;
      [0,1,2,3].forEach(i=>{ const a=i*Math.PI/2, m=box(st,.08,.14,.21,0x6a6a78,Math.cos(a)*.42,Math.sin(a)*.42,0); m.rotation.z=a; });
      walze(st,.05,.9,EISEN,0,0,.25).rotation.x=Math.PI/2;
      box(st,.5,.08,.06,EISEN,.22,0,.7); walze(st,.05,.3,HOLZ,.45,0,.84).rotation.x=Math.PI/2;
      k.anim.push(t=>{ st.rotation.z=-t*1.4; }); } },
  { x:-11.0, z:-.5, kasten:[3.4,1.6], steh:[-11.6,1.8], treffer:[3.4,1.6,1.6], baue(g){ /* 9 Werkbank mit Schraubstock */
      box(g,3.2,.16,1.1,HOLZ,0,.95,0); box(g,3.2,.04,1.0,0x7a5028,0,.88,0);
      [[-1.45,-.45],[-1.45,.45],[1.45,-.45],[1.45,.45]].forEach(([x,z])=>box(g,.16,.88,.16,HOLZ2,x,.44,z));
      box(g,3.0,.08,.9,HOLZ2,0,.22,0); box(g,3.0,.12,.08,HOLZ3,0,.75,.48);
      /* großer Schraubstock vorn rechts mit Kurbel */
      const vx=1.05, vz=.5;
      box(g,.5,.12,.5,EISEN,vx,1.09,vz-.15); box(g,.44,.42,.16,0x4a4e58,vx,1.36,vz-.02); box(g,.44,.42,.16,0x4a4e58,vx,1.36,vz+.26);
      box(g,.46,.06,.06,STAHL,vx,1.55,vz+.06); box(g,.46,.06,.06,STAHL,vx,1.55,vz+.18);
      flach(walze(g,.05,.5,EISEN,vx,1.3,vz+.36)); flach(walze(g,.08,.1,EISEN,vx,1.3,vz+.58));
      quer(walze(g,.035,.7,METALL2,vx,1.3,vz+.6)); [-1,1].forEach(s=>ball(g,.07,HOLZ3,vx+s*.36,1.3,vz+.6));
      box(g,.3,.05,.05,0x7a8088,vx,1.62,vz+.12);
      /* Werkstücke: Eisenstäbe, ein Blech, Nagelkasten, Holzhammer */
      for(let i=0;i<3;i++) quer(walze(g,.04,1.0,i%2?EISEN:METALL2,-.4,1.07+i*.0,-.25+i*.12));
      box(g,.6,.03,.4,0x8a9098,.1,1.05,.15);
      box(g,.5,.2,.32,HOLZ2,-1.1,1.13,.1); for(let i=0;i<10;i++) ball(g,.03,METALL2,-1.28+(i%5)*.09,1.24,.02+(i>4?.14:0));
      box(g,.1,.1,.6,HOLZ,-.55,1.08,.3).rotation.y=.5; box(g,.22,.2,.2,HELLHOLZ,-.4,1.13,.55);
      /* unten: Kiste mit Lappen */
      box(g,.8,.4,.6,HOLZ,-.8,.46,0); box(g,.5,.08,.4,0xa83a2a,-.8,.7,0); } },
  { x:11.5, z:.5, kasten:[4.6,1.8], steh:[11.5,2.5], treffer:[3.6,2.8,1.4], baue(g,k){ /* 10 Pferd am Anbindebalken */
      /* Anbindebalken mit Ring */
      [-1,1].forEach(s=>{ walze(g,.09,1.3,HOLZ2,-2.2,.65,s*.75); walze(g,.11,.06,HOLZ3,-2.2,1.32,s*.75); });
      flach(walze(g,.07,1.7,HOLZ,-2.2,1.15,0)); ring(g,.08,.018,EISEN,-2.2,1.08,0).rotation.y=Math.PI/2;
      strich(g,[-2.2,1.1,0],[-1.84,1.86,0],.022,0xc8a870);
      /* Körper, Beine, Hals, Decke */
      ball(g,.6,FELL,0,1.35,0,1.75,.95,.75); ball(g,.48,FELL,-.75,1.42,0,1,1.1,.9); ball(g,.5,FELL,.78,1.44,0,1,1.05,.95);
      [[-.78,.22,0],[-.78,-.22,1],[.78,.22,0],[.78,-.22,1]].forEach(([x,z,w])=>{ walze(g,.12,.75,FELL,x,.92,z); walze(g,.085,.5,w?WEISS:FELL2,x,.37,z); walze(g,.12,.14,HUF,x,.07,z); });
      strich(g,[-.85,1.55,0],[-1.3,2.25,0],.27,FELL); ball(g,.3,FELL,-1.25,2.2,0,1,1,.85);
      for(let i=0;i<6;i++) ball(g,.1,MAEHNE,-.68-i*.12,1.86+i*.13,0,.8,1.3,.6);
      for(let i=-4;i<=4;i++){ const f=i*.3, d=box(g,.9,.03,.18,BANNERBLAU,-.02,1.35+.61*Math.cos(f),.49*Math.sin(f)); d.rotation.x=f; }
      [-1,1].forEach(s2=>{ box(g,.9,.36,.03,BANNERBLAU,-.02,1.42,s2*.5); box(g,.92,.05,.035,GELB,-.02,1.25,s2*.5); });
      /* Kopf: nickt, Ohren spielen */
      const kp=lebt(g,-1.34,2.32,0), kk=gruppe(kp,0,0,0);
      const kf=ball(kk,.24,FELL,-.24,-.2,0,1.55,.85,.8); kf.rotation.z=.75;
      ball(kk,.18,MAUL,-.5,-.43,0,1.1,.9,.95); [-1,1].forEach(s=>{ ball(kk,.035,0x2a1a10,-.64,-.45,s*.08); ball(kk,.05,WEISS,-.14,-.02,s*.17); ball(kk,.035,SCHWARZ,-.17,-.02,s*.2); });
      const bl=box(kk,.05,.42,.1,WEISS,-.36,-.17,0); bl.rotation.z=.75; ball(kk,.1,MAEHNE,-.04,.14,0,1,.8,1.2);
      const hz=gruppe(kk,-.44,-.36,0); hz.rotation.z=.75; ring(hz,.2,.025,ROT,0,0,0).rotation.y=Math.PI/2;
      const hz2=gruppe(kk,-.1,-.07,0); hz2.rotation.z=.75; ring(hz2,.27,.025,ROT,0,0,0).rotation.y=Math.PI/2;
      const ohr=[-1,1].map(s=>{ const o=lebt(kp,.0,.18,s*.11); kegel(o,.06,.24,FELL,0,.1,0); return [o,s]; });
      /* Schweif */
      const sw=lebt(g,1.22,1.62,0); strich(sw,[0,0,0],[.22,-.35,0],.08,MAEHNE); ball(sw,.13,MAEHNE,.3,-.75,0,.7,2.6,.7);
      k.anim.push(t=>{ const c=t%6, nick=c<1.2?Math.sin(c/1.2*Math.PI):0; kp.rotation.z=-nick*.35+Math.sin(t*.8)*.05; kp.rotation.y=Math.sin(t*.5)*.15;
        ohr.forEach(([o,s])=>{ o.rotation.x=s*(.2+Math.sin(t*1.7+s)*.15); o.rotation.z=-.15; });
        sw.rotation.x=Math.sin(t*2.2)*.35; sw.rotation.z=.1+Math.sin(t*1.3)*.08; });
      /* Spatz auf dem Anbindebalken pickt */
      const vg=MS.vogel(g,-2.2,1.35,.75,Math.PI/2,0x8a6a4a,0xe8d8b8);
      k.anim.push(t=>{ const c=(t+1.5)%3.4; vg.g.rotation.z=c<.6?-Math.sin(c/.6*Math.PI)*.6:0; vg.fluegel.forEach((f,i)=>f.rotation.x=(i?-1:1)*(c>2.8&&c<3.2?Math.abs(Math.sin(t*20))*.8:0)); }); } }
];

return { titel:'Die Schmiede', breite:B, tiefe:T, oben:['14,9,7','28,20,16','50,36,28'], baue, gegenstaende, verstecke };
})();

/* Raum 4: Das Rathaus. Hohe, feierliche Holzhalle: Wände mit Holzvertäfelung, Boden aus Schachbrett-Steinplatten, ringsum
   sichtbare Deckenbalken mit Balkenköpfen, warmes Kerzenlicht von Wandkerzen, farbige Fahnen der Stadt (rot, blau, gold),
   hohe Spitzbogenfenster mit buntem Glas (nur Rauten und Blüten), in der Mitte der lange Ratstisch mit Stühlen (nur Deko).
   Gegenstände 1 bis 8 wie im 2D-Szenario, 9 (Wandteppich mit Bild der Stadt) und 10 (grüner Kachelofen mit Bank) sind neu.
   Dazu Zuhörerbänke und Wartebänke mit sitzenden Bürgerinnen und Bürgern, niedrige Holzschranke, Ehrenstühle auf einem Podest, Aktenregale mit Schriftrollen.
   Leben: Ratsfrau am Schreibpult, Ratsherr am Ratstisch, sitzende Leute drehen den Kopf, Taube auf dem Fensterbrett, Mäuschen, flackernde Kerzen,
   Pendel und Zeiger der Standuhr, das Ratsbanner bewegt sich leicht.
   Ausgang: Doppeltür aus dunklem Holz mit großem rotem Siegel in einem Spitzbogen-Portal an einem vertäfelten Vorbau, der hinten links bis z=-9.6 in die Halle ragt (vom Start aus sichtbar), Zahlenschloss rechts daneben.
   Beim Öffnen fällt das Siegel ab, beide Flügel schwingen nach draußen auf, dahinter führt eine Steintreppe durch die Rückwand nach oben zum Turm. */
RAEUME3D.mittelalterstadt[3] = (function(){
const { HOLZ, HOLZ2, HOLZ3, HELLHOLZ, LAUB, LAUB2, LAUB3, ROT, GRUEN, BLAU, GELB, ORANGE, CREME, WEISS, SCHWARZ, GOLD, METALL, METALL2, DUNKEL,
  TERRAKOTTA, MESSING, ELFENBEIN, SAMT, EISEN, SANDSTEIN, BANNERROT, BANNERBLAU, GLUT } = MS;
const B=36, T=27, H=7.5, HINTEN=-13.5, AX=-5.5;
const DUNKELHOLZ=0x3a2010, TAEFEL=0x5a3418, KACHEL=0x2f7a44, KACHEL2=0x1f5a30, TAUBE=0x9aa0aa, TAUBE2=0x6a7078, PURPUR=0x6a2a6a;

const hell=m=>{ m.castShadow=false; return m; };
const flach=m=>{ m.rotation.x=Math.PI/2; return m; };
const quer=m=>{ m.rotation.z=Math.PI/2; return m; };
const ohneSchatten=g=>g.traverse(m=>{ if(m.isMesh) m.castShadow=false; });
const lebt=(par,x,y,z)=>{ const g=gruppe(par,x,y,z); g.userData.lebendig=true; return g; };
/* flache Bildfläche, Blick nach +z; licht = true: leuchtet selbst (Glasfenster) */
function flaeche(par,tex,w,h,x,y,z,licht){
  const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h), licht ? new THREE.MeshBasicMaterial({map:tex,alphaTest:.5}) : new THREE.MeshLambertMaterial({map:tex,alphaTest:.5,side:THREE.DoubleSide}));
  m.position.set(x,y,z); m.receiveShadow=true; par.add(m); return m;
}

/* ---------- Bilder ---------- */
/* Holzvertäfelung: Felder mit Rahmen (eine Kachel = 6 mal 6 Einheiten, 4 mal 4 Felder) */
function taefelBild(){
  return bild(512,512,(g)=>{ g.fillStyle='#3e2210'; g.fillRect(0,0,512,512);
    for(let r=0;r<4;r++) for(let c=0;c<4;c++){ const x=c*128, y=r*128, v=Math.floor(zufall()*16)-8;
      g.fillStyle='rgb('+(124+v)+','+(78+v)+','+(42+v)+')'; g.fillRect(x+5,y+5,118,118);
      g.fillStyle='rgba(255,220,170,.16)'; g.fillRect(x+5,y+5,118,6); g.fillRect(x+5,y+5,6,118);
      g.fillStyle='rgba(30,14,4,.32)'; g.fillRect(x+5,y+117,118,6); g.fillRect(x+117,y+5,6,118);
      g.fillStyle='rgb('+(104+v)+','+(64+v)+','+(32+v)+')'; g.fillRect(x+24,y+24,80,80);
      g.fillStyle='rgba(30,14,4,.28)'; g.fillRect(x+24,y+24,80,4); g.fillRect(x+24,y+24,4,80);
      g.fillStyle='rgba(50,24,8,.2)'; for(let k=0;k<4;k++) g.fillRect(x+32+k*18+zufall()*6,y+30,2,68); } });
}
/* Schachbrett aus hellen und rotbraunen Steinplatten (4 mal 4 je Kachel) */
function schachBild(){
  return bild(512,512,(g)=>{ g.fillStyle='#3a2a22'; g.fillRect(0,0,512,512);
    for(let r=0;r<4;r++) for(let c=0;c<4;c++){ const v=Math.floor(zufall()*14)-7, A=(r+c)%2?[146,124,100]:[206,190,160];
      g.fillStyle='rgb('+(A[0]+v)+','+(A[1]+v)+','+(A[2]+v)+')'; g.fillRect(c*128+3,r*128+3,122,122);
      g.fillStyle='rgba(255,255,255,.06)'; g.fillRect(c*128+8,r*128+8,90,5);
      for(let k=0;k<26;k++){ g.fillStyle=k%2?'rgba(0,0,0,.08)':'rgba(255,255,255,.08)'; g.fillRect(c*128+8+zufall()*110,r*128+8+zufall()*110,3,2); } } });
}
/* Spitzbogen als Pfad: von x0 bis x1, Bogen beginnt bei yS, unten bei yB */
function bogenPfad(g,x0,x1,yS,yB){ const w=x1-x0; g.beginPath(); g.moveTo(x0,yB); g.lineTo(x0,yS); g.arc(x1,yS,w,Math.PI,Math.PI*4/3); g.arc(x0,yS,w,-Math.PI/3,0); g.lineTo(x1,yB); g.closePath(); }
/* hohes Spitzbogenfenster mit buntem Glas (Rauten, oben eine Blüte), außen durchsichtig */
function fensterBild(){
  const F=['#e05a4a','#4a7ad8','#f2c14e','#5ab86a','#b07ad8','#f0f0d0','#e88a3a'];
  return bild(128,280,(g)=>{
    bogenPfad(g,0,128,118,280); g.fillStyle='#c8b088'; g.fill(); g.strokeStyle='#8a7050'; g.lineWidth=3; g.stroke();
    g.save(); bogenPfad(g,13,115,124,268); g.clip(); g.fillStyle='#f0e8c8'; g.fillRect(0,0,128,280);
    for(let r=0;r<26;r++) for(let c=-1;c<7;c++){ const cx=c*24+(r%2)*12, cy=r*12;
      g.beginPath(); g.moveTo(cx,cy-12); g.lineTo(cx+12,cy); g.lineTo(cx,cy+12); g.lineTo(cx-12,cy); g.closePath(); g.fillStyle=F[Math.floor(zufall()*F.length)]; g.fill(); g.strokeStyle='#2a2420'; g.lineWidth=2.4; g.stroke(); }
    g.fillStyle='#f6e8a0'; g.beginPath(); g.arc(64,76,26,0,7); g.fill(); g.stroke();
    for(let i=0;i<6;i++){ const a=i*Math.PI/3; g.fillStyle=F[i]; g.beginPath(); g.arc(64+Math.cos(a)*15,76+Math.sin(a)*15,8,0,7); g.fill(); g.stroke(); }
    g.fillStyle='#e8a830'; g.beginPath(); g.arc(64,76,6,0,7); g.fill(); g.stroke();
    g.restore(); bogenPfad(g,13,115,124,268); g.strokeStyle='#3a3028'; g.lineWidth=5; g.stroke(); });
}
/* Glocke (Zeichen der Stadt) auf ein Bild malen */
function glocke(g,cx,cy,s,farbe){
  g.fillStyle=farbe; g.beginPath(); g.moveTo(cx-.5*s,cy+.42*s); g.quadraticCurveTo(cx-.4*s,cy-.05*s,cx-.3*s,cy-.28*s); g.quadraticCurveTo(cx,cy-.62*s,cx+.3*s,cy-.28*s); g.quadraticCurveTo(cx+.4*s,cy-.05*s,cx+.5*s,cy+.42*s); g.closePath(); g.fill();
  g.fillRect(cx-.58*s,cy+.38*s,1.16*s,.1*s); g.beginPath(); g.arc(cx,cy+.6*s,.1*s,0,7); g.fill();
  g.strokeStyle=farbe; g.lineWidth=.05*s; g.beginPath(); g.arc(cx,cy-.52*s,.09*s,0,7); g.stroke();
}
/* großes Ratsbanner: rot mit goldenem Rand, goldene Glocke, Zickzack, unten zwei Zipfel */
function bannerBild(){
  return bild(256,400,(g)=>{
    g.beginPath(); g.moveTo(0,0); g.lineTo(256,0); g.lineTo(256,400); g.lineTo(128,330); g.lineTo(0,400); g.closePath(); g.fillStyle='#c0303a'; g.fill();
    g.beginPath(); g.moveTo(14,14); g.lineTo(242,14); g.lineTo(242,372); g.lineTo(128,312); g.lineTo(14,372); g.closePath(); g.strokeStyle='#f2c14e'; g.lineWidth=8; g.stroke();
    g.fillStyle='#f2c14e'; g.fillRect(36,48,184,8);
    glocke(g,128,170,130,'#f2c14e');
    g.strokeStyle='#f2c14e'; g.lineWidth=7; g.beginPath(); g.moveTo(44,272); for(let i=1;i<=8;i++) g.lineTo(44+i*21,i%2?254:272); g.stroke();
    g.fillStyle='#f6d878'; [[48,90],[208,90],[48,230],[208,230]].forEach(([x,y])=>{ g.beginPath(); g.arc(x,y,7,0,7); g.fill(); }); });
}
/* schmale Fahne der Stadt mit zwei Zipfeln, Muster je nach art */
function fahnenBild(art){
  return bild(64,160,(g)=>{ g.beginPath(); g.moveTo(0,0); g.lineTo(64,0); g.lineTo(64,160); g.lineTo(32,126); g.lineTo(0,160); g.closePath(); g.save(); g.clip();
    if(art===0){ for(let i=0;i<4;i++){ g.fillStyle=i%2?'#f2c14e':'#2a4a9a'; g.fillRect(i*16,0,16,160); } }
    else if(art===1){ g.fillStyle='#b02a2a'; g.fillRect(0,0,64,160); g.fillStyle='#f2c14e'; g.fillRect(0,64,64,26); }
    else if(art===2){ g.fillStyle='#2a4a9a'; g.fillRect(0,0,64,160); g.strokeStyle='#f2c14e'; g.lineWidth=7; [36,76,116].forEach(y=>{ g.beginPath(); g.moveTo(4,y-18); g.lineTo(32,y); g.lineTo(60,y-18); g.stroke(); }); }
    else { g.fillStyle='#f2c14e'; g.fillRect(0,0,64,160); g.fillStyle='#b02a2a'; for(let r=0;r<6;r++) for(let c=0;c<2;c++) if((r+c)%2) g.fillRect(c*32,r*26,32,26); }
    g.restore(); g.strokeStyle='rgba(60,30,10,.5)'; g.lineWidth=3; g.beginPath(); g.moveTo(0,0); g.lineTo(64,0); g.lineTo(64,160); g.lineTo(32,126); g.lineTo(0,160); g.closePath(); g.stroke(); });
}
/* Wandteppich: Bild der Stadt mit Mauer, Türmen und Fachwerkhäusern, bunter Rand */
function teppichBild(){
  return bild(512,368,(g)=>{ g.fillStyle='#8a1a2a'; g.fillRect(0,0,512,368);
    for(let i=0;i<26;i++){ g.fillStyle=i%2?'#f2c14e':'#4a7ad8'; g.beginPath(); const x=10+i*19.2; g.moveTo(x,4); g.lineTo(x+7,11); g.lineTo(x,18); g.lineTo(x-7,11); g.fill(); g.beginPath(); g.moveTo(x,350); g.lineTo(x+7,357); g.lineTo(x,364); g.lineTo(x-7,357); g.fill(); }
    const v=g.createLinearGradient(0,22,0,240); v.addColorStop(0,'#7ab8e8'); v.addColorStop(1,'#e8f0d8'); g.fillStyle=v; g.fillRect(22,22,468,324);
    g.fillStyle='#f6c840'; g.beginPath(); g.arc(424,70,26,0,7); g.fill();
    g.fillStyle='#ffffff'; [[90,60],[250,48]].forEach(([x,y])=>{ g.beginPath(); g.arc(x,y,14,0,7); g.arc(x+16,y-6,16,0,7); g.arc(x+34,y,13,0,7); g.fill(); });
    g.fillStyle='#7aa850'; g.beginPath(); g.moveTo(22,230); g.quadraticCurveTo(140,170,256,214); g.quadraticCurveTo(380,170,490,220); g.lineTo(490,346); g.lineTo(22,346); g.fill();
    /* Häuser hinter der Mauer */
    [[60,48,150],[120,40,160],[300,44,156],[350,50,146],[410,40,162]].forEach(([x,w,y])=>{ g.fillStyle='#f0e2c0'; g.fillRect(x,y,w,214-y); g.strokeStyle='#5a3418'; g.lineWidth=3; g.strokeRect(x,y,w,214-y);
      g.beginPath(); g.moveTo(x,y); g.lineTo(x+w,214); g.moveTo(x+w,y); g.lineTo(x,214); g.stroke(); g.fillStyle='#b8442a'; g.beginPath(); g.moveTo(x-5,y); g.lineTo(x+w/2,y-26); g.lineTo(x+w+5,y); g.fill(); });
    /* Stadtmauer mit Zinnen */
    g.fillStyle='#a8a296'; g.fillRect(36,206,440,74); for(let x=36;x<470;x+=26) g.fillRect(x,194,14,14);
    g.strokeStyle='rgba(60,56,50,.45)'; g.lineWidth=2; for(let y=218;y<280;y+=14){ g.beginPath(); g.moveTo(36,y); g.lineTo(476,y); g.stroke(); }
    /* Türme mit roten Spitzdächern und Wimpeln */
    [[52,46,120],[228,60,96],[418,46,116]].forEach(([x,w,y],i)=>{ g.fillStyle='#bcb6a8'; g.fillRect(x,y,w,280-y); g.fillStyle='#c0402a'; g.beginPath(); g.moveTo(x-6,y); g.lineTo(x+w/2,y-46); g.lineTo(x+w+6,y); g.fill();
      g.fillStyle='#5a3418'; g.fillRect(x+w/2-1,y-62,3,18); g.fillStyle=i%2?'#2a4a9a':'#f2c14e'; g.beginPath(); g.moveTo(x+w/2+2,y-62); g.lineTo(x+w/2+20,y-56); g.lineTo(x+w/2+2,y-50); g.fill();
      g.fillStyle='#3a3040'; g.fillRect(x+w/2-6,y+22,12,18); });
    g.fillStyle='#4a3020'; g.beginPath(); g.moveTo(240,280); g.lineTo(240,246); g.quadraticCurveTo(258,226,276,246); g.lineTo(276,280); g.fill();
    g.fillStyle='#c8a870'; g.beginPath(); g.moveTo(240,280); g.lineTo(276,280); g.lineTo(330,346); g.lineTo(190,346); g.fill();
    [[60,310,'#f2c14e'],[110,330,'#e05a7a'],[380,318,'#ffffff'],[440,334,'#f2c14e'],[150,304,'#b07ad8'],[420,300,'#e05a7a']].forEach(([x,y,c])=>{ g.fillStyle=c; g.beginPath(); g.arc(x,y,5,0,7); g.fill(); });
    g.strokeStyle='#f2c14e'; g.lineWidth=5; g.strokeRect(24,24,464,320); });
}
/* Urkunde: Pergament mit Wellenlinien (keine Schrift) und verziertem Rand */
function urkundeBild(){
  return bild(256,320,(g)=>{ const v=g.createRadialGradient(128,160,40,128,160,200); v.addColorStop(0,'#fbf0d0'); v.addColorStop(1,'#d8bc84'); g.fillStyle=v; g.fillRect(0,0,256,320);
    g.strokeStyle='#b02a2a'; g.lineWidth=4; g.strokeRect(14,14,228,292); g.strokeStyle='#d8a830'; g.lineWidth=2; g.strokeRect(22,22,212,276);
    g.strokeStyle='#4a3a2a'; g.lineWidth=5; g.beginPath(); g.moveTo(60,58); for(let x=60;x<196;x+=16) g.quadraticCurveTo(x+8,44,x+16,58); g.stroke();
    g.lineWidth=2.5; for(let y=92;y<240;y+=20){ const e=y>200?150:206; g.beginPath(); g.moveTo(40,y); for(let x=40;x<e;x+=12) g.quadraticCurveTo(x+6,y-5,x+12,y); g.stroke(); } });
}
/* aufgeschlagene Seiten der Chronik: Wellenzeilen und ein kleines Bild */
function buchBild(){
  return bild(256,160,(g)=>{ g.fillStyle='#fbf2d8'; g.fillRect(0,0,256,160); g.fillStyle='rgba(120,90,40,.25)'; g.fillRect(124,0,8,160);
    g.strokeStyle='#4a3a2a'; g.lineWidth=2; [[16,112],[144,240]].forEach(([a,b],s)=>{ for(let y=22;y<150;y+=13){ if(s&&y<84) continue; g.beginPath(); g.moveTo(a,y); for(let x=a;x<b;x+=10) g.quadraticCurveTo(x+5,y-4,x+10,y); g.stroke(); } });
    g.fillStyle='#b02a2a'; g.fillRect(16,12,18,20);
    g.fillStyle='#9ad0f0'; g.fillRect(146,12,92,62); g.fillStyle='#7aa850'; g.fillRect(146,54,92,20); g.fillStyle='#f0e2c0'; g.fillRect(170,30,30,30); g.fillStyle='#b8442a'; g.beginPath(); g.moveTo(166,30); g.lineTo(185,16); g.lineTo(204,30); g.fill(); g.strokeStyle='#5a3418'; g.strokeRect(146,12,92,62); });
}
/* Zifferblatt der Standuhr (nur Striche und Punkte) */
function uhrBild(){
  return bild(128,128,(g)=>{ g.fillStyle='#fbf4e0'; g.beginPath(); g.arc(64,64,62,0,7); g.fill(); g.strokeStyle='#c8a040'; g.lineWidth=6; g.stroke();
    for(let i=0;i<12;i++){ const a=i*Math.PI/6; g.fillStyle='#2a1a08'; g.save(); g.translate(64+Math.cos(a)*48,64+Math.sin(a)*48); g.rotate(a); g.fillRect(-7,-2.5,14,5); g.restore(); }
    g.fillStyle='#c8a040'; g.beginPath(); g.arc(64,64,8,0,7); g.fill(); });
}
/* grüne Ofenkacheln mit runder Blüte in der Mitte */
function kachelBild(){
  return bild(256,256,(g)=>{ g.fillStyle='#143a20'; g.fillRect(0,0,256,256);
    for(let r=0;r<4;r++) for(let c=0;c<4;c++){ const x=c*64, y=r*64, v=Math.floor(zufall()*16)-8;
      g.fillStyle='rgb('+(48+v)+','+(128+v)+','+(72+v)+')'; g.fillRect(x+3,y+3,58,58);
      g.fillStyle='rgba(255,255,255,.22)'; g.fillRect(x+6,y+6,50,5); g.fillRect(x+6,y+6,5,50);
      g.fillStyle='rgba(0,30,10,.35)'; g.fillRect(x+8,y+55,50,4);
      g.fillStyle='rgb('+(30+v)+','+(96+v)+','+(52+v)+')'; g.beginPath(); g.arc(x+32,y+32,16,0,7); g.fill();
      g.fillStyle='rgba(230,200,90,.8)'; g.beginPath(); g.arc(x+32,y+32,5,0,7); g.fill(); } });
}
/* roter Teppich mit goldenem Rand und Rauten */
function teppichRotBild(){
  return bild(128,256,(g)=>{ g.fillStyle='#6a1c22'; g.fillRect(0,0,128,256); g.strokeStyle='#b8943e'; g.lineWidth=5; g.strokeRect(8,-10,112,276); g.lineWidth=2; g.strokeRect(16,-10,96,276);
    g.fillStyle='#9a7a3a'; for(let y=32;y<256;y+=64){ g.beginPath(); g.moveTo(64,y-18); g.lineTo(84,y); g.lineTo(64,y+18); g.lineTo(44,y); g.fill(); } });
}

/* ---------- Kleinteile ---------- */
/* hohes Spitzbogenfenster mit Steinbank, Blick nach +z */
function fenster(par,x,z,dreh,glas){
  const f=gruppe(par,x,0,z); f.rotation.y=dreh;
  const m=new THREE.Mesh(new THREE.PlaneGeometry(1.9,4.15),glas); m.position.set(0,4.7,.04); f.add(m);
  box(f,2.2,.14,.4,SANDSTEIN,0,2.58,.18); box(f,2.0,.1,.1,0x8a7050,0,2.48,.36);
  return f;
}
/* Wandkerze: Halter, Kerze, Flamme und Schein (Schein flackert) */
const SCHEINE=[];
function wandkerze(par,x,z,dreh,y){
  const f=gruppe(par,x,y||3.3,z); f.rotation.y=dreh;
  box(f,.16,.4,.05,EISEN,0,0,.03); strich(f,[0,-.1,.05],[0,.02,.32],.03,EISEN); walze(f,.13,.04,MESSING,0,.04,.34);
  walze(f,.06,.32,ELFENBEIN,0,.22,.34); hell(kegel(f,.05,.16,basis(0xffb030),0,.46,.34)); hell(kegel(f,.025,.09,basis(0xfff0a0),0,.43,.36));
  SCHEINE.push(schein(f,'rgba(255,190,90,.7)',0,.48,.4,1.4));
  return f;
}
/* Fahne der Stadt an kurzer Stange, Blick nach +z */
function fahne(par,x,z,dreh,art){
  const f=gruppe(par,x,0,z); f.rotation.y=dreh;
  box(f,.12,.3,.1,EISEN,0,6.95,.05); flach(walze(f,.035,.5,HOLZ3,0,6.95,.3)); quer(walze(f,.035,1.25,HOLZ3,0,6.9,.52)); [-1,1].forEach(s=>ball(f,.07,GOLD,s*.64,6.9,.52));
  flaeche(f,fahnenBild(art),1.05,2.6,0,5.55,.55);
  return f;
}
/* Becher (Pokal) */
function pokal(par,x,y,z,farbe){ walze(par,.08,.02,farbe,x,y+.01,z); walze(par,.02,.12,farbe,x,y+.08,z); rohr(par,.08,.04,.14,farbe,x,y+.21,z,10); }
/* hochlehniger Stuhl, Lehne hinten (-z), Blick nach +z */
function stuhl(par,x,z,dreh,polster,hoch){
  const f=gruppe(par,x,0,z); f.rotation.y=dreh; const L=hoch||1.5;
  [-1,1].forEach(a=>[-1,1].forEach(b=>box(f,.08,.5,.08,HOLZ2,a*.24,.25,b*.22)));
  box(f,.58,.07,.54,HOLZ2,0,.52,0); box(f,.5,.06,.46,polster,0,.58,.02);
  [-1,1].forEach(a=>box(f,.08,L,.08,HOLZ2,a*.25,.5+L/2,-.24)); box(f,.5,L*.6,.04,polster,0,.62+L*.38,-.24); box(f,.6,.1,.1,HOLZ2,0,.5+L,-.24);
  ball(f,.06,GOLD,-.25,.56+L,-.24); ball(f,.06,GOLD,.25,.56+L,-.24);
  return f;
}
/* Lorbeerbaum im Kübel */
function lorbeer(par,x,z){
  const f=gruppe(par,x,0,z); rohr(f,.42,.34,.7,TERRAKOTTA,0,.35,0,12); walze(f,.44,.06,0x9a4a2a,0,.68,0); walze(f,.06,1.0,HOLZ2,0,1.1,0);
  ball(f,.55,LAUB3,0,1.95,0,1,1.1,1); ball(f,.38,LAUB,.2,2.2,.15); ball(f,.34,LAUB2,-.22,1.8,.2);
  return f;
}

/* sitzende Person, Blick nach +z, Sitzhöhe 0.5. o: { farbe, hose, rock, haar, kappe, haut, phase } */
function sitzend(k,par,x,z,dreh,o){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh||0; g.userData.lebendig=true; const K=o.farbe, HA=o.haut||MS.HAUT, HO=o.hose||0x4a3a2a;
  const r=gruppe(g,0,0,0);
  [-1,1].forEach(s=>{ box(r,.17,.16,.5,HO,s*.12,.6,.18); walze(r,.075,.5,HO,s*.12,.3,.42); ball(r,.09,HOLZ3,s*.12,.05,.5,1,.7,1.5); });
  if(o.rock){ rohr(r,.2,.3,.5,K,0,.44,.24,12); box(r,.34,.08,.42,K,0,.66,.16); }
  rohr(r,.2,.27,.62,K,0,.93,-.02,12); ball(r,.21,K,0,1.22,-.02,1.1,.55,1);
  [-1,1].forEach(s=>{ strich(r,[s*.25,1.18,0],[s*.2,.8,.28],.07,K); ball(r,.075,HA,s*.17,.76,.32); });
  verschmelze(r);
  const kopf=gruppe(g,0,1.52,0), kk=gruppe(kopf,0,0,0); ball(kk,.25,HA,0,0,0); [-1,1].forEach(s=>ball(kk,.035,SCHWARZ,s*.09,.04,.23)); ball(kk,.05,0xd89868,0,-.03,.25);
  if(o.haar!==null) ball(kk,.26,o.haar||HOLZ2,0,.06,-.05,1.02,.95,1); if(o.kappe) ball(kk,.27,o.kappe,0,.12,-.02,1.03,.6,1.03);
  verschmelze(kk);
  const p=o.phase||0; k.anim.push(t=>{ kopf.rotation.y=Math.sin(t*.6+p)*.35; kopf.rotation.x=Math.sin(t*.9+p)*.06; });
  return g;
}
/* Bank mit Lehne (Lehne hinten, Blick nach +z), leute: [[dx, o], ...] sitzen darauf */
function bank(k,par,x,z,dreh,len,polster,leute){
  const q=gruppe(par,x,0,z); q.rotation.y=dreh;
  box(q,len,.08,.45,HOLZ,0,.48,0); [-1,1].forEach(s=>{ box(q,.08,.46,.4,HOLZ2,s*(len/2-.15),.23,0); box(q,.08,1.0,.08,HOLZ2,s*(len/2-.15),.5,-.22); });
  box(q,len-.1,.06,.06,HOLZ2,0,.15,0); box(q,len,.36,.05,HOLZ,0,.82,-.24); box(q,len+.06,.08,.08,HOLZ3,0,1.02,-.24);
  if(polster) ball(q,.5,polster,0,.55,0,len/1.1,.1,.4);
  (leute||[]).forEach(([dx,o])=>sitzend(k,k.scene,x+dx*Math.cos(dreh),z-dx*Math.sin(dreh),dreh,o));
  if(Math.abs(Math.sin(dreh))<.5) k.kasten(x,z,len+.2,.7); else k.kasten(x,z,.7,len+.2);
}
/* Aktenregal mit Fächern voller Schriftrollen, Rückseite an der Wand, Blick nach +z */
function aktenregal(k,par,x,z,dreh,b){
  const q=gruppe(par,x,0,z); q.rotation.y=dreh; const h=2.4, t=.55, n=Math.round(b/.6), F=[];
  box(q,b,h,.05,HOLZ3,0,h/2,-t/2+.02); [-1,1].forEach(s=>box(q,.07,h,t,HOLZ2,s*(b/2-.035),h/2,0)); box(q,b+.1,.1,t+.06,HOLZ3,0,h+.05,0); box(q,b,.12,t,HOLZ2,0,.06,0);
  for(let i=1;i<n;i++) box(q,.05,h-.12,t,HOLZ2,-b/2+i*b/n,h/2,0);
  for(let j=0;j<4;j++){ const y=.12+j*.57; box(q,b,.05,t,HOLZ2,0,y,0);
    for(let i=0;i<n;i++){ const cx=-b/2+(i+.5)*b/n, m=2+((i+j)%3); for(let r=0;r<m;r++){ const rx=cx-.15+(r%3)*.15+(r>2?.07:0), ry=y+.09+(r>2?.12:0); F.push([rx,ry,.02,.065,.46,.065,[0xf4e8c8,0xe8d8b0,0xf0e0c0][r%3],0,Math.PI/2]); F.push([rx,ry,.25,.07,.03,.07,[0xb02a2a,0x2a4a9a,0xc89a30][(i+r+j)%3],0,Math.PI/2]); } } }
  MS.viele(q,GEO.cyl,F);
  if(Math.abs(Math.sin(dreh))<.5) k.kasten(x,z,b+.2,t+.15); else k.kasten(x,z,t+.15,b+.2);
}
/* niedrige Holzschranke mit Docken, entlang x */
function schranke(k,par,x1,x2,z){
  const q=gruppe(par,0,0,z), L=x2-x1, m=(x1+x2)/2;
  box(q,L,.1,.16,HOLZ3,m,.92,0); box(q,L,.1,.14,HOLZ2,m,.15,0);
  for(let x=x1+.3;x<x2-.2;x+=.3) walze(q,.045,.72,HOLZ,x,.53,0);
  [x1,x2].forEach(x=>{ box(q,.18,1.05,.18,HOLZ3,x,.52,0); ball(q,.1,HOLZ2,x,1.1,0); });
  k.kasten(m,z,L+.2,.3);
}

/* ---------- Ausgang: Doppeltür mit Siegel in einem Vorbau (ragt bis z=-9.6 in die Halle, damit man die Tür vom Start aus sieht) ---------- */
const XL=AX-3.0, XR=AX+3.4, ZF=-9.6;
function baueTuer(k,sc,hinten,wandTex){
  const X=AX, Z=HINTEN, ZM=(Z+ZF)/2, TL=ZF-Z;
  /* Vorbau: zwei Seitenwände, Front mit Öffnung, Dach; vertäfelt wie die Halle */
  const vb=gruppe(hinten,0,0,0);
  MS.mauer(vb,wandTex,.4,7.5,TL,XL+.2,3.75,ZM); MS.mauer(vb,wandTex,.4,7.5,TL,XR-.2,3.75,ZM);
  MS.mauer(vb,wandTex,X-1.5-XL,7.5,.4,(XL+X-1.5)/2,3.75,ZF-.2); MS.mauer(vb,wandTex,XR-X-1.5,7.5,.4,(XR+X+1.5)/2,3.75,ZF-.2); MS.mauer(vb,wandTex,3.0,3.1,.4,X,5.95,ZF-.2);
  const vr=gruppe(vb,0,0,0);
  box(vr,XR-XL+.5,.35,TL+.5,DUNKELHOLZ,(XL+XR)/2,7.65,ZM); box(vr,XR-XL+.7,.2,.6,HOLZ3,(XL+XR)/2,7.35,ZF+.05);
  [XL,XR].forEach(x=>{ box(vr,.5,7.5,.5,DUNKELHOLZ,x,3.75,ZF); box(vr,.08,1.5,TL,TAEFEL,x+(x<X?-.04:.04),.75,ZM); });
  [[XL,X-1.5],[X+1.5,XR]].forEach(([a,b])=>box(vr,b-a,1.5,.06,TAEFEL,(a+b)/2,.75,ZF+.03));
  verschmelze(vr);
  /* dahinter: Steintreppe nach oben, weiter durch die Rückwand in den Turmgang (erst beim Öffnen sichtbar) */
  const d=gruppe(hinten,0,0,0), STB=MS.steinBild(140,40,true);
  box(d,3.8,.1,9,0x8a7a64,X,-.05,Z-4.5);
  for(let i=0;i<13;i++) box(d,3.0,.3*(i+1),.5,i%2?0xb8a07a:0xa8906a,X,.15*(i+1),ZF-.65-i*.5);
  MS.mauer(d,STB,.5,7.5,9,X-1.8,3.75,Z-4.5); MS.mauer(d,STB,.5,7.5,9,X+1.8,3.75,Z-4.5); MS.mauer(d,STB,3.6,7.5,.5,X,3.75,Z-9);
  const lk=gruppe(d,X-1.25,3.0,ZF-2.0); lk.rotation.y=Math.PI/2; box(lk,.16,.4,.05,EISEN,0,0,.03); walze(lk,.06,.3,ELFENBEIN,0,.25,.3); walze(lk,.12,.04,MESSING,0,.08,.3); kegel(lk,.05,.15,basis(0xffb030),0,.48,.3);
  schein(d,'rgba(255,190,90,.75)',X-.95,3.5,ZF-2.0,1.6);
  d.visible=false;
  /* Portal: Steinpfeiler, Sturz, Spitzbogen mit goldener Glocke */
  const r=gruppe(hinten,0,0,0);
  [-1,1].forEach(s=>{ box(r,.55,4.6,.5,SANDSTEIN,X+s*1.78,2.3,ZF+.2); box(r,.75,.3,.6,0xb89a70,X+s*1.78,.15,ZF+.22); box(r,.7,.2,.6,0xb89a70,X+s*1.78,4.5,ZF+.22); });
  box(r,4.2,.36,.56,SANDSTEIN,X,4.58,ZF+.2);
  const bogen=(w,rad)=>{ const s=new THREE.Shape(), c=w/2-rad, a=Math.acos(c/rad); s.moveTo(-w/2,0); s.absarc(-c,0,rad,Math.PI,a,true); s.absarc(c,0,rad,Math.PI-a,0,true); s.lineTo(-w/2,0); return new THREE.ShapeGeometry(s,12); };
  const ba=new THREE.Mesh(bogen(4.2,2.5),mat(SANDSTEIN)); ba.position.set(X,4.76,ZF+.02); r.add(ba);
  const bi=new THREE.Mesh(bogen(3.2,1.9),mat(0x5a1a20)); bi.position.set(X,4.76,ZF+.04); r.add(bi);
  const gl=gruppe(r,X,5.55,ZF+.08); ball(gl,.32,GOLD,0,0,0,1,1.05,.3); box(gl,.78,.1,.1,GOLD,0,-.3,0); ball(gl,.08,GOLD,0,-.42,0); ring(gl,.07,.025,GOLD,0,.38,0);
  verschmelze(r);
  /* zwei Türflügel aus dunklem Holz, Angeln außen */
  const fluegel=[-1,1].map(s=>{ const p=lebt(hinten,X+s*1.5,0,ZF-.2), w=gruppe(p,0,0,0), m=-s;
    for(let i=0;i<3;i++) box(w,.48,4.36,.14,i%2?DUNKELHOLZ:0x4a2814,m*(.26+i*.49),2.18,0);
    [.7,2.2,3.7].forEach(y=>{ box(w,1.42,.12,.04,EISEN,m*.74,y,.09); [.2,.75,1.3].forEach(u=>ball(w,.035,METALL2,m*u,y,.12)); });
    box(w,1.3,.1,.05,0x6a4020,m*.75,1.5,.09); box(w,1.3,.1,.05,0x6a4020,m*.75,2.95,.09);
    ring(w,.12,.022,GOLD,m*1.25,1.75,.14); ball(w,.05,GOLD,m*1.25,1.87,.13);
    verschmelze(w); return [p,s]; });
  /* großes rotes Siegel auf der Fuge, mit Bändern und goldener Glocke */
  const sg=lebt(hinten,X,2.55,ZF-.02);
  const sd=walze(sg,.48,.08,0xc0303a,0,0,.04); sd.rotation.x=Math.PI/2;
  [0,1,2,3,4,5,6,7].forEach(i=>{ const a=i*Math.PI/4; ball(sg,.1,0xa8202a,Math.cos(a)*.46,Math.sin(a)*.46,.05,1,1,.5); });
  /* kleine goldene Glocke: Körper, Rand, Klöppel, Öse */
  rohr(sg,.07,.17,.24,GOLD,0,.06,.11,12); box(sg,.4,.05,.05,GOLD,0,-.07,.11); ball(sg,.04,GOLD,0,-.13,.11); ring(sg,.04,.014,GOLD,0,.21,.11);
  [-1,1].forEach(s=>{ const b=box(sg,.22,.36,.02,0x8a1820,s*.3,-.5,.0); b.rotation.z=s*.5; });
  verschmelze(sg);
  /* Zahlenschloss rechts neben der Tür auf einem Brett an der Front des Vorbaus */
  const zs=gruppe(hinten,XR-.72,0,ZF);
  box(zs,1.05,1.15,.08,HOLZ2,0,1.78,.05); box(zs,1.15,.08,.12,HOLZ3,0,2.38,.06); box(zs,1.15,.08,.12,HOLZ3,0,1.2,.06);
  const sl=MS.zahlenschloss(zs,0,1.75,.2); sl.scale.setScalar(1.1); verschmelze(zs);
  const glanz=schein(hinten,'rgba(255,225,110,.4)',XR-.72,1.78,ZF+.6,1.3);
  const licht=new THREE.PointLight(0xffc880,0,12,1.5); licht.position.set(X,3.4,ZF-1.6); sc.add(licht);
  k.kasten((XL+XR)/2,ZM,XR-XL+.5,TL+.3);
  return ausgang(k,{ name:'Rathaustür', einfach:'Tür mit Siegel', steh:[X+.2,-8.0], durch:[X,-10.6], hoch:.6, losNach:1.5, warte:.3,
    treffer:{x:X,y:2.3,z:ZF+.1,b:4.2,h:4.6,t:1.2}, schildOben:[X,5.3,ZF+.5], glanz:[XR-.72,1.85,ZF+.4],
    bewege:(auf,t)=>{ const fall=Math.min(1,auf/.3), a=Math.max(0,Math.min(1,(auf-.2)/.75)), q=a*a*(3-2*a);
      sg.position.y=2.55-fall*fall*2.2; sg.scale.setScalar(Math.max(.01,1-fall)); sg.visible=fall<.99;
      fluegel.forEach(([p,s])=>p.rotation.y=-s*q*1.4);
      d.visible=auf>.02; licht.intensity=1.3*auf; glanz.visible=auf<.5; glanz.scale.setScalar(1.2+Math.sin((t||0)*3)*.15); } });
}

/* ---------- Raum ---------- */
function baue(k){
  const sc=k.scene; SCHEINE.length=0;
  const TT=taefelBild(), h=MS.huelle(k,{ B,T,H, himmelLicht:0xffe0b8, grund:0x4a2e18, staerke:.66, sonne:0xffd8a0, sonneStaerke:.32,
    wandBild:TT, bodenBild:schachBild(), bodenWdh:[B/3,T/3], leiste:DUNKELHOLZ, sockel:1.5, sockelFarbe:TAEFEL, oeffnung:{x:AX,b:3.0,h:4.4} });
  sc.background=new THREE.Color(0x120c08);
  const hinten=h.hinten, links=h.links, rechts=h.rechts;
  const tuer=baueTuer(k,sc,hinten,TT);

  /* ---------- Wände: Deckenbalken, Fenster, Fahnen, Wandkerzen, Bänke ---------- */
  const dh=gruppe(hinten,0,0,0), dl=gruppe(links,0,0,0), dr=gruppe(rechts,0,0,0);
  /* Balkenkranz oben mit Balkenköpfen und Kopfbändern */
  box(dh,B,.42,.45,DUNKELHOLZ,0,7.05,HINTEN+1.3); [-1,1].forEach((v,i)=>box([dl,dr][i],.45,.42,T,DUNKELHOLZ,v*(B/2-1.3),7.05,0));
  for(let x=-16.5;x<=16.6;x+=3){ box(dh,.36,.36,1.5,HOLZ3,x,6.8,HINTEN+.75); if((x<XL-.3 || x>XR+.3) && Math.abs(x-6)>1.6) strich(dh,[x,5.6,HINTEN+.05],[x,6.65,HINTEN+1.0],.08,HOLZ3); }
  [-1,1].forEach((v,i)=>{ for(let z=-12;z<=12.1;z+=3){ box([dl,dr][i],1.5,.36,.36,HOLZ3,v*(B/2-.75),6.8,z); if(v>0 || z<-.5 || z>5.5) strich([dl,dr][i],[v*(B/2-.05),5.6,z],[v*(B/2-1.0),6.65,z],.08,HOLZ3); } });
  /* Spitzbogenfenster mit buntem Glas */
  const GLAS=new THREE.MeshBasicMaterial({map:fensterBild(),alphaTest:.5});
  [-12,0,12].forEach(x=>fenster(dh,x,HINTEN,0,GLAS));
  [-4.5,10.5].forEach(z=>fenster(dl,-B/2,z,Math.PI/2,GLAS)); [1.5,7.5].forEach(z=>fenster(dr,B/2,z,-Math.PI/2,GLAS));
  /* Fahnen der Stadt */
  fahne(dh,-10,HINTEN,0,0); fahne(dh,9,HINTEN,0,2);
  fahne(dl,-B/2,-10.5,Math.PI/2,1); fahne(dl,-B/2,7.5,Math.PI/2,3);
  fahne(dr,B/2,-1.5,-Math.PI/2,3); fahne(dr,B/2,10.5,-Math.PI/2,1);
  /* Wandkerzen */
  [-15.6,-1.2,3.2,10.4].forEach(x=>wandkerze(dh,x,HINTEN,0)); [XL,XR].forEach((x,i)=>wandkerze(dh,x,ZF-1.8,i?Math.PI/2:-Math.PI/2));
  [-6.6,-1.4,12.2].forEach(z=>wandkerze(dl,-B/2,z,Math.PI/2)); [-9.0,3.2,12.2].forEach(z=>wandkerze(dr,B/2,z,-Math.PI/2));
  /* Wandbank hinten links unter dem Fenster, mit Kissen */
  { const q=gruppe(dh,-14.2,0,HINTEN); box(q,3.4,.1,.6,HOLZ,0,.5,.45); [-1.5,0,1.5].forEach(x=>box(q,.1,.48,.5,HOLZ2,x,.24,.45)); box(q,3.4,.7,.08,HOLZ2,0,1.1,.06);
    [[-1.1,BANNERROT],[0,BANNERBLAU],[1.1,0xd8a830]].forEach(([x,c])=>ball(q,.42,c,x,.6,.45,1.05,.24,.6)); k.kasten(-14.2,-12.95,3.6,.8); }
  /* Wandbank links vorn */
  { const q=gruppe(dl,-B/2,0,9.8); q.rotation.y=Math.PI/2; box(q,3.4,.1,.6,HOLZ,0,.5,.45); [-1.5,0,1.5].forEach(x=>box(q,.1,.48,.5,HOLZ2,x,.24,.45)); box(q,3.4,.7,.08,HOLZ2,0,1.1,.06);
    [[-1.1,0xd8a830],[0,BANNERROT],[1.1,BANNERBLAU]].forEach(([x,c])=>ball(q,.42,c,x,.6,.45,1.05,.24,.6)); k.kasten(-17.25,9.8,.8,3.6); }
  /* Taube auf dem Fensterbrett (hinten, Mitte) */
  const taube=MS.vogel(dh,.35,2.65,HINTEN+.2,-.6,TAUBE,0xd8dce4); taube.g.scale.setScalar(1.25);
  k.anim.push(t=>{ const c=t%6, flatt=c<.8?Math.abs(Math.sin(t*18)):0; taube.fluegel.forEach((f,i)=>f.rotation.x=(i?-1:1)*flatt*.9); taube.g.rotation.y=-.6+Math.sin(t*.7)*.5; taube.g.position.y=2.65+(c>3&&c<3.4?Math.sin((c-3)/.4*Math.PI)*.08:0); });
  [dh,dl,dr].forEach(g=>{ verschmelze(g); ohneSchatten(g); });
  k.anim.push(t=>SCHEINE.forEach((s,i)=>{ const a=1.4*(1+Math.sin(t*11+i*1.7)*.1+Math.sin(t*6.3+i)*.07); s.scale.set(a,a,1); }));

  /* ---------- Teppiche (flach, nicht fest) ---------- */
  { const RT=teppichRotBild(); RT.wrapS=RT.wrapT=THREE.RepeatWrapping;
    const lege=(w,l,x,z,dreh,wdh)=>{ const t=RT.clone(); t.needsUpdate=true; t.wrapS=t.wrapT=THREE.RepeatWrapping; t.repeat.set(1,wdh); const m=new THREE.Mesh(new THREE.PlaneGeometry(w,l),new THREE.MeshLambertMaterial({map:t})); m.rotation.set(-Math.PI/2,0,dreh||0); m.position.set(x,.021,z); m.receiveShadow=true; sc.add(m); };
    lege(1.4,13.4,0,5.6,0,4); lege(4.4,8.0,5.5,-6.6,Math.PI/2,2); lege(2.4,2.0,AX,-8.2,0,1); lege(1.2,8.0,11.6,8.2,Math.PI/2,3); lege(1.2,7.0,-12.6,7.8,Math.PI/2,3); }

  /* ---------- Möbel und Deko am Boden ---------- */
  const v=gruppe(sc,0,0,0);
  /* langer Ratstisch mit Stühlen (nur Deko) */
  { const q=gruppe(v,5.5,0,-6.6);
    box(q,6,.12,1.7,HOLZ2,0,.92,0); box(q,5.8,.2,1.5,HOLZ3,0,.78,0);
    [-2.6,0,2.6].forEach(x=>{ box(q,.24,.7,.24,HOLZ3,x,.38,-.55); box(q,.24,.7,.24,HOLZ3,x,.38,.55); box(q,.3,.1,1.4,HOLZ3,x,.08,0); });
    box(q,5.4,.02,.5,BANNERBLAU,0,.99,0); box(q,5.4,.025,.08,GOLD,0,.995,.22); box(q,5.4,.025,.08,GOLD,0,.995,-.22);
    [-2.2,-1.1,1.1,2.2].forEach((x,i)=>pokal(q,x,.98,i%2?.5:-.5,i%2?MESSING:METALL));
    rohr(q,.32,.2,.14,0xf4f0e8,0,1.06,0,14,true); [[-.12,.04,ROT],[.12,-.04,0x8ac040],[0,.12,ROT],[.04,-.12,GELB]].forEach(([x,z,c])=>ball(q,.1,c,x,1.16,z));
    stuhl(q,0,-1.25,0,BANNERROT,2.0); [-2.0,-1.0,1.0,2.0].forEach(x=>stuhl(q,x,-1.15,0,BANNERBLAU,1.5));
    [-2.0,-1.0,0,1.0,2.0].forEach(x=>stuhl(q,x,1.15,Math.PI,BANNERBLAU,1.0));
    [-1,1].forEach(s=>stuhl(q,s*3.35,0,-s*Math.PI/2,0xd8a830,1.3));
    k.kasten(5.5,-6.6,7.4,3.2); }
  /* zwei geschnitzte Holzpfosten mit Kopfbändern (werden durchsichtig, wenn sie verdecken) */
  [[-5.8,1.2],[4.2,1.2]].forEach(([x,z])=>{ const q=gruppe(sc,x,0,z); box(q,.8,.3,.8,HOLZ3,0,.15,0); walze(q,.3,H-.3,HOLZ2,0,(H-.3)/2+.15,0);
    [1.2,3.0,4.8].forEach(y=>walze(q,.34,.12,HOLZ3,0,y,0)); box(q,.8,.25,.8,HOLZ3,0,H-.4,0); box(q,2.4,.3,.5,DUNKELHOLZ,0,H-.15,0);
    [-1,1].forEach(s=>strich(q,[0,H-1.4,0],[s*.95,H-.3,0],.08,HOLZ3));
    verschmelze(q); k.kreis(x,z,.42); k.verdecker(q,x,z,.6); });
  /* Lorbeerbäumchen in Kübeln */
  [[-16.4,12.5],[16.8,3.8],[-16.7,-1.6]].forEach(([x,z])=>{ lorbeer(v,x,z); k.kreis(x,z,.48); });
  /* kleiner Beistelltisch rechts vorn mit Krug und Bechern */
  { const q=gruppe(v,16.6,0,12.1); walze(q,.5,.06,HOLZ,0,.8,0); walze(q,.07,.76,HOLZ2,0,.4,0); walze(q,.3,.05,HOLZ2,0,.03,0);
    ball(q,.15,BLAU,-.1,.98,0,1,1.15,1); walze(q,.08,.14,BLAU,-.1,1.15,0); pokal(q,.2,.83,.15,MESSING); pokal(q,.18,.83,-.18,MESSING); k.kreis(16.6,12.1,.55); }
  /* Zuhörerbänke links und rechts des Läufers (Blick zum Ratstisch), mit Bürgerinnen und Bürgern */
  bank(k,v,-2.4,3.2,Math.PI,2.0,BANNERROT,[[-.5,{ farbe:0x3a7a5a, rock:true, haar:0x6a3a1a, kappe:WEISS, phase:.3 }],[.5,{ farbe:0xc8783a, haar:0x3a2a1a, phase:1.4 }]]);
  bank(k,v,-2.4,6.2,Math.PI,2.0,BANNERBLAU,[[.4,{ farbe:0x8a4a9a, rock:true, haar:0xd8b060, phase:2.2 }]]);
  bank(k,v,2.4,3.2,Math.PI,2.0,BANNERBLAU,[[.3,{ farbe:0x4a6aa8, haar:0x9a9a9a, kappe:0x5a3a2a, phase:.9 }]]);
  bank(k,v,2.4,6.2,Math.PI,2.0,BANNERROT,[[-.5,{ farbe:0xb83a3a, rock:true, haar:0x2a1a10, phase:3.1 }],[.5,{ farbe:0x6a8a3a, haar:0xa86a2a, phase:1.9 }]]);
  /* niedrige Holzschranke vorn, Durchgang in der Mitte */
  schranke(k,v,-6.4,-1.2,8.6); schranke(k,v,1.2,6.4,8.6);
  /* Wartebänke vorn mit Leuten (Blick nach vorn) */
  bank(k,v,-4.3,12.2,0,2.6,0xd8a830,[[-.6,{ farbe:0x2a5a8a, haar:0x4a2a10, phase:.6 }],[.55,{ farbe:0xc04a6a, rock:true, haar:0xe0c070, kappe:WEISS, phase:2.6 }]]);
  bank(k,v,4.3,12.2,0,2.6,BANNERBLAU,[[-.5,{ farbe:0x7a5a3a, haar:0x8a8a8a, phase:1.2 }],[.6,{ farbe:0x5a9a6a, rock:true, haar:0x6a3a1a, phase:3.4 }]]);
  /* vorn neben dem Läufer: runde Teppiche, kleine Kübel, Hocker */
  [[-2.6,10.3,1.1,0x7a4a2a],[2.6,10.3,1.1,0x2a4a6a],[-8.6,11.0,1.4,0x5a2a3a],[8.6,11.0,1.4,0x3a5a3a]].forEach(([x,z,rr,c])=>{ const m=new THREE.Mesh(new THREE.CircleGeometry(rr,28),mat(c)); m.rotation.x=-Math.PI/2; m.position.set(x,.022,z); m.receiveShadow=true; sc.add(m);
    const rg=new THREE.Mesh(new THREE.RingGeometry(rr-.12,rr-.05,28),mat(0xb8943e)); rg.rotation.x=-Math.PI/2; rg.position.set(x,.024,z); sc.add(rg); });
  [[-1.9,12.6],[1.9,12.6],[-7.2,12.6],[7.2,12.6]].forEach(([x,z])=>{ const q=gruppe(v,x,0,z); rohr(q,.3,.24,.5,TERRAKOTTA,0,.25,0,12); walze(q,.31,.05,0x9a4a2a,0,.49,0);
    ball(q,.34,LAUB3,0,.78,0,1,.85,1); ball(q,.22,LAUB,.12,.98,.08); [0,1,2,3,4].forEach(i=>ball(q,.06,[ROT,GELB,0xf07a9a,WEISS,ROT][i],Math.cos(i*1.26)*.3,.85+(i%2)*.12,Math.sin(i*1.26)*.3)); k.kreis(x,z,.36); });
  [[-8.6,10.6],[8.6,10.6],[-9.6,11.6]].forEach(([x,z],i)=>{ const q=gruppe(v,x,0,z); walze(q,.3,.08,HOLZ,0,.5,0); [0,1,2].forEach(j=>{ const a=j*2.094+i; strich(q,[Math.cos(a)*.18,.48,Math.sin(a)*.18],[Math.cos(a)*.3,0,Math.sin(a)*.3],.035,HOLZ2); });
    ball(q,.26,[BANNERROT,BANNERBLAU,0xd8a830][i],0,.6,0,1,.3,1); k.kreis(x,z,.36); });
  /* Ehrenstühle auf einem Podest rechts (Blick zur Mitte) */
  { const q=gruppe(v,10.8,0,3.6); box(q,2.8,.15,1.8,DUNKELHOLZ,0,.075,0); box(q,2.5,.02,1.5,0x6a1c22,0,.16,0);
    const st=gruppe(q,0,.15,0); [-.55,.55].forEach(z=>stuhl(st,.4,z,-Math.PI/2,BANNERROT,2.2));
    walze(q,.25,.5,HOLZ,-.3,.4,0); walze(q,.3,.04,HOLZ2,-.3,.66,0); pokal(q,-.3,.68,0,GOLD); k.kasten(10.8,3.6,2.8,1.8); }
  /* Aktenregale mit Schriftrollen-Fächern an den Seitenwänden */
  aktenregal(k,v,17.62,-1.5,-Math.PI/2,2.4); aktenregal(k,v,17.62,9.6,-Math.PI/2,1.8); aktenregal(k,v,-17.62,-5.0,Math.PI/2,1.8);
  /* Kübelpflanzen neben dem Vorbau und vorn */
  [[XL-.6,-9.0],[XR+.7,-9.0],[-11.2,12.6],[11.2,12.6]].forEach(([x,z])=>{ lorbeer(v,x,z); k.kreis(x,z,.48); });
  /* Kleiderständer vorn links mit zwei Umhängen */
  { const q=gruppe(v,-13.6,0,12.0); walze(q,.3,.08,HOLZ3,0,.04,0); walze(q,.06,2.0,HOLZ2,0,1.04,0); ball(q,.1,HOLZ3,0,2.08,0);
    [[.6,BANNERROT],[-.9,0x2a6a4a]].forEach(([a,c])=>{ const ux=Math.cos(a)*.18, uz=Math.sin(a)*.18; ball(q,.05,HOLZ3,ux,1.85,uz); rohr(q,.12,.34,1.2,c,ux*1.4,1.2,uz*1.4,10); ball(q,.13,c,ux*1.2,1.83,uz*1.2,1,.6,1); });
    k.kreis(-13.6,12.0,.4); }
  /* runde Teppiche unter Wahlurne und Chronik (flach) */
  [[-6.6,5.6,1.3,0x2a4a7a],[4.5,4.5,1.2,0x2a5a4a]].forEach(([x,z,rr,c])=>{ const m=new THREE.Mesh(new THREE.CircleGeometry(rr,32),mat(c)); m.rotation.x=-Math.PI/2; m.position.set(x,.022,z); m.receiveShadow=true; sc.add(m);
    const rg=new THREE.Mesh(new THREE.RingGeometry(rr-.14,rr-.06,32),mat(0xb8943e)); rg.rotation.x=-Math.PI/2; rg.position.set(x,.024,z); sc.add(rg); });
  verschmelze(v);

  /* ---------- Licht: zwei warme Grundlichter (mit Leuchter, Ofen und Tür fünf Punktlichter) ---------- */
  [[0,5.5,-4,.55,24],[0,5,7,.45,22]].forEach(([x,y,z,i,dd])=>{ const l=new THREE.PointLight(0xffd0a0,i,dd,1.5); l.position.set(x,y,z); sc.add(l); });

  /* ---------- Leben: Ratsfrau am Pult, Ratsherr hinter dem Tisch, Maus ---------- */
  MS.person(k,sc,-12.7,-4.3,Math.PI/2,{ farbe:BANNERBLAU, rock:true, kittel:0x8a1a3a, kappe:WEISS, haar:0x8a5a2a, phase:.4 }); k.kreis(-12.7,-4.3,.45);
  MS.person(k,sc,1.2,-6.6,Math.PI/2,{ farbe:PURPUR, hose:0x3a2a4a, kittel:BANNERROT, kappe:0x2a2a3a, haar:0x9a9a9a, phase:2.1 }); k.kreis(1.2,-6.6,.45);
  maeuschen(k,[[1.0,-11.6],[9.5,-11.6],[9.8,-9.4],[1.2,-9.4]],1.3,0);

  return { tuer, start:[0,9.5] };
}

/* Verstecke für den Edelstein */
const verstecke=[[-15.8,-11.0],[-9.5,-11.6],[-1.0,-11.8],[8.6,-11.4],[12.4,-8.6],[15.6,-2.6],[7.0,-3.4],[-6.8,-2.0],[-15.0,-6.2],[-14.4,6.8],
  [-10.6,2.0],[-.6,1.6],[8.0,2.6],[15.8,10.6],[11.0,10.6],[-2.0,10.6],[-12.0,11.8],[2.6,-1.0],[14.6,1.8],[-4.6,7.2]];

/* Gegenstände: Reihenfolge = ort 1 bis 10. steh = Platz der Figur davor, treffer = Tippfläche [Breite, Höhe, Tiefe] */
const gegenstaende=[
  { x:6, z:HINTEN, wand:'hinten', steh:[6,-11.3], treffer:[2.5,3.6,.8], trefferY:2.0, baue(g,k){ /* 1 Ratsbanner */
      [-1,1].forEach(s=>{ box(g,.12,.35,.1,EISEN,s*1.05,5.75,.05); flach(walze(g,.04,.3,EISEN,s*1.05,5.75,.22)); });
      quer(walze(g,.05,2.7,GOLD,0,5.72,.3)); [-1,1].forEach(s=>{ ball(g,.1,GOLD,s*1.38,5.72,.3); kegel(g,.06,.14,GOLD,s*1.38,5.86,.3); });
      const ba=lebt(g,0,5.65,.32);
      flaeche(ba,bannerBild(),2.1,3.28,0,-1.64,0);
      [-1,1].forEach(s=>{ walze(ba,.025,.5,GOLD,s*1.05,-3.55,.01); kegel(ba,.08,.24,GOLD,s*1.05,-3.9,.01); ball(ba,.05,GOLD,s*1.05,-3.76,.01); });
      /* goldene Kordel mit Quasten neben dem Banner */
      [-1,1].forEach(s=>{ walze(g,.025,1.6,0xd8a830,s*1.22,4.9,.32); kegel(g,.09,.3,0xd8a830,s*1.22,3.95,.32); ball(g,.06,0xd8a830,s*1.22,4.12,.32); });
      k.anim.push(t=>{ ba.rotation.x=Math.sin(t*.9)*.04; ba.rotation.z=Math.sin(t*.6)*.015; });
      ohneSchatten(g); } },
  { x:-11, z:-4.5, kasten:[1.8,2.1], steh:[-11,-2.4], treffer:[1.8,2.0,1.4], baue(g,k){ /* 2 Schreibpult mit Feder (als Schreibtisch) */
      /* Schreibtisch mit Stuhl, kleinem Schreibbrett, Pergament, Tintenfass und großer weißer Feder */
      box(g,1.7,.08,.85,HOLZ,0,.82,0); box(g,1.6,.16,.04,HOLZ2,0,.7,.4);
      [-1,1].forEach(a=>[-1,1].forEach(b=>box(g,.1,.78,.1,HOLZ2,a*.75,.39,b*.35))); box(g,1.5,.05,.05,HOLZ2,0,.15,0);
      stuhl(g,0,-.85,0,BANNERBLAU,1.2);
      const b=gruppe(g,-.25,.9,.05); b.rotation.x=.3; box(b,.8,.05,.55,HOLZ2,0,0,0); box(b,.6,.012,.42,0xf6ecc8,0,.03,0); [-.12,-.04,.04,.12].forEach(z=>box(b,.46,.014,.02,0x8a7a60,0,.035,z));
      box(g,.32,.012,.26,0xf4e2b0,.35,.87,.22).rotation.y=.3;
      walze(g,.11,.16,SCHWARZ,.5,.94,-.15); walze(g,.07,.04,DUNKEL,.5,1.04,-.15);
      const fe=gruppe(g,.5,1.03,-.15); fe.rotation.set(-.25,0,-.45);
      walze(fe,.015,.9,0xe8e0d0,0,.45,0); ball(fe,.15,WEISS,0,.6,0,.7,2.6,.18); ball(fe,.1,0xe6e6f0,-.03,.62,.01,.8,2.4,.16); box(fe,.012,.7,.03,0xc8c0d0,0,.6,.02); } },
  { x:10.5, z:-1.5, kasten:[2.3,1.3], steh:[10.5,.7], treffer:[2.2,1.9,1.2], baue(g){ /* 3 Stempeltisch */
      box(g,2.1,.1,1.0,HOLZ,0,.88,0); box(g,1.9,.18,.04,HOLZ2,0,.74,.48); box(g,1.9,.18,.04,HOLZ2,0,.74,-.48);
      [-1,1].forEach(a=>[-1,1].forEach(b=>box(g,.1,.84,.1,HOLZ2,a*.95,.42,b*.42))); box(g,1.9,.06,.8,HOLZ2,0,.25,0);
      box(g,.6,.08,.5,HOLZ2,0,.3,0);
      /* großer Stempel mit rotem Knauf */
      walze(g,.22,.1,MESSING,.45,.98,-.05); walze(g,.07,.45,HOLZ2,.45,1.25,-.05); ball(g,.17,0xc0303a,.45,1.55,-.05); ring(g,.075,.02,GOLD,.45,1.1,-.05).rotation.x=Math.PI/2;
      /* Stempelkissen */
      box(g,.55,.07,.4,DUNKEL,-.05,.965,.18); box(g,.47,.015,.32,0xa0202a,-.05,1.005,.18);
      /* Blätter mit roten Siegeln */
      [[-.6,.1,.25],[-.5,-.2,-.2],[-.75,.2,-.05]].forEach(([x,z,dr],i)=>{ const p=box(g,.5,.01,.38,0xf6ecc8,x,.94+i*.01,z); p.rotation.y=dr; const s=walze(g,.08,.02,0xc0303a,x+.08,.96+i*.01,z+.06); });
      /* liegender kleiner Stempel und Siegelwachs */
      const kl=quer(walze(g,.04,.3,HOLZ2,.15,.97,-.32)); kl.rotation.y=.4; ball(g,.07,0xc0303a,.29,.97,-.38);
      box(g,.3,.05,.05,0xb02028,-.15,.96,-.36).rotation.y=-.3; } },
  { x:-6.6, z:5.6, r:.7, steh:[-6.6,7.7], treffer:[1.2,2.0,1.2], baue(g){ /* 4 Wahlurne */
      /* hoher einfacher Kasten mit gewölbtem Deckel, heller Zettel halb im Schlitz */
      box(g,1.0,.14,.9,HOLZ3,0,.07,0); box(g,.84,1.15,.74,HOLZ,0,.715,0); box(g,.9,.08,.8,HOLZ2,0,1.3,0);
      const dk=walze(g,.4,.88,HOLZ2,0,1.34,0); dk.rotation.z=Math.PI/2; dk.scale.set(.4,.9,.38);
      box(g,.5,.04,.09,0x1a1008,0,1.7,0);
      const z1=box(g,.34,.36,.015,WEISS,.02,1.86,0); z1.rotation.z=.08;
      /* rotes Siegel mit kleiner goldener Glocke und kleines Schloss vorn */
      const s=walze(g,.17,.04,0xc0303a,0,.95,.38); s.rotation.x=Math.PI/2; rohr(g,.03,.07,.1,GOLD,0,.97,.41,10); box(g,.16,.025,.03,GOLD,0,.92,.41);
      box(g,.16,.14,.06,METALL,0,1.18,.4); ring(g,.05,.015,METALL2,0,1.27,.4); } },
  { x:13.5, z:6.5, r:.55, steh:[13.5,8.6], treffer:[1.3,3.0,1.3], baue(g,k){ /* 5 Kerzenleuchter */
      [0,1,2].forEach(i=>{ const a=i*2.094+.5; strich(g,[0,.4,0],[Math.cos(a)*.5,.04,Math.sin(a)*.5],.045,GOLD); ball(g,.08,GOLD,Math.cos(a)*.5,.06,Math.sin(a)*.5); });
      walze(g,.07,2.0,GOLD,0,1.4,0); [.45,1.1,1.8].forEach(y=>ball(g,.13,GOLD,0,y,0,1,.7,1)); walze(g,.18,.06,GOLD,0,2.4,0);
      const K=[[0,0,2.62],[-.5,0,2.5],[.5,0,2.5],[0,-.5,2.42],[0,.5,2.42]];
      K.forEach(([x,z,y])=>{ if(x||z){ strich(g,[0,2.4,0],[x*.8,2.38,z*.8],.03,GOLD); strich(g,[x*.8,2.38,z*.8],[x,y-.08,z],.03,GOLD); } walze(g,.11,.05,GOLD,x,y-.05,z); walze(g,.055,.4,ELFENBEIN,x,y+.17,z); });
      const fl=lebt(g,0,0,0), F=K.map(([x,z,y],i)=>{ const f=hell(kegel(fl,.06,.2,basis(0xffb030),x,y+.48,z)); hell(kegel(fl,.03,.1,basis(0xfff0a0),x,y+.44,z+.02)); return f; });
      const gl=schein(g,'rgba(255,200,110,.7)',0,2.95,0,2.6);
      flacker(k,13.5,3.1,6.5,0xffc070,1.1,13);
      k.anim.push(t=>{ F.forEach((f,i)=>f.scale.y=.2*(1+Math.sin(t*12+i*1.9)*.18)); const s=2.6+Math.sin(t*9)*.15; gl.scale.set(s,s,1); }); } },
  { x:B/2, z:-5.5, wand:'rechts', dreh:-Math.PI/2, steh:[16.1,-5.5], treffer:[1.9,2.3,.6], trefferY:1.75, baue(g){ /* 6 Urkunde */
      box(g,1.75,2.15,.1,HOLZ2,0,2.9,.06); [[0,1.03,1.75,.1],[0,-1.03,1.75,.1]].forEach(([x,y,w,hh])=>box(g,w,hh,.06,GOLD,x,2.9+y,.12)); [-1,1].forEach(s=>box(g,.1,2.15,.06,GOLD,s*.84,2.9,.12));
      flaeche(g,urkundeBild(),1.42,1.8,0,2.9,.13);
      strich(g,[-.6,3.98,.1],[0,4.4,.06],.015,0xd8a830); strich(g,[.6,3.98,.1],[0,4.4,.06],.015,0xd8a830); ball(g,.06,GOLD,0,4.42,.06);
      /* großes rotes Siegel mit Bändern */
      const s=walze(g,.2,.05,0xc0303a,.38,2.2,.17); s.rotation.x=Math.PI/2; ball(g,.08,0xa0202a,.38,2.2,.2,1,1,.4);
      [-1,1].forEach(i=>{ const b=box(g,.09,.5,.02,0xb02028,.38+i*.08,1.88,.15); b.rotation.z=i*.15; });
      ohneSchatten(g); } },
  { x:4.5, z:4.5, kasten:[1.3,1.1], steh:[4.5,6.6], treffer:[1.4,2.0,1.1], baue(g){ /* 7 Chronik auf dem Ständer */
      box(g,.95,.08,.95,HOLZ3,0,.04,0); [-1,1].forEach(s=>{ const f=box(g,.9,.1,.16,HOLZ2,0,.12,0); f.rotation.y=s*.785; });
      walze(g,.09,1.05,HOLZ2,0,.65,0); [.35,.75].forEach(y=>ball(g,.13,HOLZ3,0,y,0,1,.6,1)); walze(g,.12,.08,HOLZ3,0,1.16,0);
      const b=gruppe(g,0,1.25,0); b.rotation.x=.5;
      box(b,1.15,.07,.8,HOLZ3,0,0,0); box(b,1.15,.1,.06,HOLZ3,0,.05,.4);
      /* dickes Buch: roter Einband mit Goldecken, zwei Seitenblöcke */
      box(b,1.08,.06,.74,SAMT,0,.07,0); [-1,1].forEach(a=>[-1,1].forEach(c=>box(b,.1,.07,.1,GOLD,a*.5,.075,c*.33)));
      [-1,1].forEach(s=>{ const p=box(b,.5,.1,.68,0xfbf2d8,s*.255,.14,0); p.rotation.z=-s*.07; });
      flaeche(b,buchBild(),1.0,.64,0,.205,0).rotation.x=-Math.PI/2;
      box(b,.05,.012,.42,0xc0303a,.04,.21,.3); box(b,.05,.3,.012,0xc0303a,.04,.08,.52); } },
  { x:-17.0, z:-8.5, dreh:Math.PI/2, kasten:[1.0,1.2], steh:[-15.1,-8.5], treffer:[1.1,3.5,.9], baue(g,k){ /* 8 Standuhr */
      box(g,1.0,.45,.62,HOLZ3,0,.22,0); box(g,.78,1.95,.5,HOLZ2,0,1.42,0); box(g,1.0,.12,.62,HOLZ3,0,2.42,0);
      box(g,.98,.98,.6,HOLZ2,0,2.96,0); box(g,1.06,.12,.68,HOLZ3,0,3.5,0);
      const gi=walze(g,.42,.6,HOLZ3,0,3.56,0); gi.rotation.x=Math.PI/2; gi.scale.set(.42,.6,.25); ball(g,.08,GOLD,0,4.04,0);
      [-1,1].forEach(s=>{ box(g,.06,1.6,.04,GOLD,s*.3,1.42,.26); ball(g,.06,GOLD,s*.42,3.5,.32); });
      box(g,.46,1.45,.02,0x1a1008,0,1.42,.255);
      const zb=new THREE.Mesh(new THREE.CircleGeometry(.36,28),new THREE.MeshLambertMaterial({map:uhrBild()})); zb.position.set(0,2.96,.31); g.add(zb);
      ring(g,.37,.035,GOLD,0,2.96,.31);
      const zeiger=lebt(g,0,2.96,.33), gross=gruppe(zeiger,0,0,0), klein=gruppe(zeiger,0,0,0);
      box(gross,.03,.28,.015,SCHWARZ,0,.13,0); box(klein,.04,.19,.015,SCHWARZ,0,.09,.01); ball(zeiger,.035,GOLD,0,0,.02);
      const pe=lebt(g,0,2.1,.28); walze(pe,.018,1.05,GOLD,0,-.52,0); const sch=walze(pe,.15,.03,GOLD,0,-1.1,0); sch.rotation.x=Math.PI/2;
      k.anim.push(t=>{ pe.rotation.z=Math.sin(t*3.1)*.22; gross.rotation.z=-t*.4; klein.rotation.z=-t*.033-1; }); } },
  { x:-B/2, z:2.5, wand:'links', dreh:Math.PI/2, steh:[-16.1,2.5], treffer:[5.0,4.0,.6], trefferY:1.6, baue(g){ /* 9 Wandteppich */
      [-1,1].forEach(s=>{ box(g,.14,.32,.1,EISEN,s*2.3,5.72,.05); flach(walze(g,.04,.3,EISEN,s*2.3,5.72,.2)); });
      quer(walze(g,.06,5.5,HOLZ3,0,5.72,.26)); [-1,1].forEach(s=>ball(g,.12,GOLD,s*2.8,5.72,.26));
      flaeche(g,teppichBild(),5.0,3.6,0,3.86,.28);
      const FR=[]; for(let i=0;i<42;i++){ const x=-2.45+i*.1195; FR.push([x,1.98,.28,.035,.2,.02,[0xf2c14e,0x8a1a2a,0x4a7ad8][i%3]]); }
      MS.viele(g,GEO.box,FR);
      ohneSchatten(g); } },
  { x:15.4, z:-11.4, kasten:[3.5,2.8], steh:[14.8,-8.6], treffer:[3.0,3.0,2.4], baue(g,k){ /* 10 Kachelofen mit Bank */
      const KT=kachelBild(), km=(rx,ry)=>{ const t=KT.clone(); t.needsUpdate=true; t.wrapS=t.wrapT=THREE.RepeatWrapping; t.repeat.set(rx,ry); return new THREE.MeshLambertMaterial({map:t}); };
      const st=gruppe(g,0,0,0);
      box(st,2.0,.35,1.8,SANDSTEIN,.7,.175,-.5);
      box(st,1.8,1.5,1.6,km(2,1.7),.7,1.1,-.5); box(st,2.0,.16,1.8,KACHEL2,.7,1.92,-.5);
      const ob=walze(st,.72,1.05,km(4,1.2),.7,2.52,-.55); box(st,1.7,.12,1.6,KACHEL2,.7,2.1,-.52);
      ball(st,.74,KACHEL2,.7,3.05,-.55,1,.55,1); ball(st,.12,GOLD,.7,3.5,-.55); walze(st,.76,.08,GOLD,.7,3.06,-.55);
      /* Ofentür mit glühendem Spalt */
      box(st,.6,.46,.05,EISEN,.7,.82,.32); box(st,.44,.07,.03,mat(GLUT,{emissive:0xc83a00}),.7,.88,.35); ball(st,.04,MESSING,.92,.82,.36);
      /* Bank rundherum (vorn und links), mit Kissen */
      box(st,3.4,.08,.5,HOLZ,0,.5,.82); [-1.5,-.3,.9,1.6].forEach(x=>box(st,.08,.46,.4,HOLZ2,x,.23,.82));
      box(st,.5,.08,2.0,HOLZ,-1.38,.5,-.42); [-1.2,.2].forEach(z=>box(st,.4,.46,.08,HOLZ2,-1.38,.23,z));
      box(st,.8,.1,.42,BANNERROT,-.6,.59,.82); box(st,.42,.1,.8,BANNERBLAU,-1.38,.59,-.6);
      verschmelze(st); k.verdecker(st,16.1,-11.9,1.1);
      const gl=schein(g,'rgba(255,140,60,.75)',.7,.9,.55,1.5);
      flacker(k,15.6,1.1,-10.0,0xff9050,.9,9);
      k.anim.push(t=>{ const s=1.5+Math.sin(t*3.1)*.15+Math.sin(t*7.3)*.08; gl.scale.set(s,s,1); }); } }
];

return { titel:'Das Rathaus', breite:B, tiefe:T, oben:['24,14,8','60,36,20','104,66,36'], baue, gegenstaende, verstecke };
})();

/* Raum 5: Der Glockenturm. Ganz oben im Turm: eine große Glockenstube mit Holzdielen, kräftigen Balken und Steinpfeilern,
   ringsum offene Rundbögen mit Brüstung. Durch die Bögen sieht man den glühenden Abendhimmel (Orange, Rosa, Violett) und tief unten
   die roten Ziegeldächer der Stadt, die Stadtmauer, Felder und Hügel (Kulisse innerhalb von 90 Einheiten, tiefer als der Boden).
   Gegenstände 1 bis 8 wie im 2D-Szenario, 9 (Türmerhorn) und 10 (Signal-Laterne der Brandwache) sind neu.
   Leben: Tauben fliegen um den Taubenschlag und picken am Boden, die Zahnräder der Turmuhr drehen sich, das Pendel schwingt,
   die Festglocke schwingt leicht, die Wetterfahne dreht sich, die Seilwinde zieht einen Korb auf und ab, Wolken ziehen,
   eine Türmerin geht an der Brüstung entlang, ein Türmer schaut durch einen Bogen hinaus.
   Ausgang: hinten in der Mitte führt eine Leiter zu einer Luke im Zwischenboden (Decke). Zahlenschloss an der Leiter.
   Beim Öffnen klappt die Luke auf, goldenes Licht fällt herein, die Figur steigt hinauf. Keine Kreuze, keine Waffen. */
RAEUME3D.mittelalterstadt[4] = (function(){
const { HOLZ, HOLZ2, HOLZ3, HELLHOLZ, LAUB, LAUB2, LAUB3, STEIN, STEIN2, ROT, GRUEN, BLAU, GELB, ORANGE, CREME, WEISS, SCHWARZ, GOLD, METALL, METALL2, DUNKEL,
  EISEN, FACHWERK, LEHM, LEHM2, ZIEGELDACH, SCHIEFER, SANDSTEIN, STROH, BANNERROT, BANNERBLAU, MESSING, TERRAKOTTA } = MS;
const B=36, T=27, H=6.4, HINTEN=-13.5;
const SIMS=1.1, KAEMPFER=4.3, BOGEN=1.5;        /* Brüstungshöhe, Beginn der Rundung, halbe Bogenbreite */
const BODEN=-20;                                /* Boden der Stadt tief unten */
const LY=3.0;                                   /* Höhe des Zwischenbodens mit der Luke */
const BRONZE=0xc8963a, TAUBE=0xb4bac8, TAUBE2=0xdfe2ea, SEIL=0xd8c08a, KORB=0xb8864a, LEDER=0x8a4a24;
/* Bögen je Wand (Mitte entlang der Wand, u-Koordinate der Wand) */
const BOEGEN={ hinten:[-15.2,-11,-6.8,6.8,11,15.2], links:[11,1.3,-3.0,-7.3,-11.1], rechts:[-11,-6.6,-2.2,9.2] };

const hell=m=>{ m.castShadow=false; return m; };
const lebt=(par,x,y,z)=>{ const g=gruppe(par,x,y,z); g.userData.lebendig=true; return g; };
const quer=m=>{ m.rotation.z=Math.PI/2; return m; };
const flach=m=>{ m.rotation.x=Math.PI/2; return m; };

/* ---------- Bilder ---------- */
/* Abendhimmel für die Himmelskuppel: Violett oben, Rosa, glühendes Orange am Horizont, darunter Dunst; Sonne bei u */
function himmelBild(){
  return bild(1024,512,(g)=>{ const v=g.createLinearGradient(0,0,0,512);
    v.addColorStop(0,'#26205e'); v.addColorStop(.22,'#4a3488'); v.addColorStop(.36,'#a24a96'); v.addColorStop(.44,'#e8728a'); v.addColorStop(.485,'#ffa064'); v.addColorStop(.5,'#ffc878');
    v.addColorStop(.53,'#e0a088'); v.addColorStop(.62,'#9a7088'); v.addColorStop(1,'#4a3a5a'); g.fillStyle=v; g.fillRect(0,0,1024,512);
    const sx=863, sy=236, h=g.createRadialGradient(sx,sy,6,sx,sy,170); h.addColorStop(0,'rgba(255,246,200,1)'); h.addColorStop(.12,'rgba(255,214,140,.9)'); h.addColorStop(.45,'rgba(255,150,90,.35)'); h.addColorStop(1,'rgba(255,120,90,0)');
    g.fillStyle=h; g.fillRect(sx-180,sy-180,360,360);
    g.fillStyle='#fff6d8'; g.beginPath(); g.arc(sx,sy,15,0,7); g.fill();
    g.fillStyle='rgba(255,250,230,.9)'; for(let i=0;i<46;i++){ const x=zufall()*1024, y=zufall()*110; g.fillRect(x,y,2,2); } });
}
/* Rundum-Kulisse: ferne Hügel, Wälder, Felder, kleine Dörfer; oben durchsichtig */
function kulisseBild(){
  return bild(2048,256,(g)=>{ g.clearRect(0,0,2048,256);
    const huegel=(farbe,basis,amp,frq,ph)=>{ g.fillStyle=farbe; g.beginPath(); g.moveTo(0,256); for(let x=0;x<=2048;x+=16) g.lineTo(x,basis-Math.sin(x*frq+ph)*amp-Math.sin(x*frq*2.7+ph*2)*amp*.4); g.lineTo(2048,256); g.fill(); };
    huegel('#b88aa8',96,26,.006,1); huegel('#9a7a98',122,22,.009,2.4); huegel('#7a7a7a',150,14,.013,.7);
    /* Felder in Streifen */
    for(let i=0;i<120;i++){ g.fillStyle=['#a8a05a','#c8b060','#7a8a4a','#9a6a4a','#b8a870'][i%5]; g.globalAlpha=.75; g.fillRect(zufall()*2048,160+zufall()*70,40+zufall()*90,6+zufall()*10); }
    g.globalAlpha=1;
    /* Wälder als dunkle Tupfen */
    for(let i=0;i<260;i++){ g.fillStyle=i%2?'#4a5a48':'#5a6a50'; g.beginPath(); g.arc(zufall()*2048,150+zufall()*90,4+zufall()*6,0,7); g.fill(); }
    /* ferne Dörfer mit roten Dächern */
    for(let d=0;d<7;d++){ const x0=zufall()*1900; for(let i=0;i<7;i++){ const x=x0+i*13+zufall()*6, y=170+zufall()*30; g.fillStyle='#e8d8c0'; g.fillRect(x,y,9,7); g.fillStyle='#b0503a'; g.beginPath(); g.moveTo(x-2,y); g.lineTo(x+4.5,y-6); g.lineTo(x+11,y); g.fill(); } }
    /* Dächer der Vorstadt im unteren Band */
    for(let i=0;i<340;i++){ const x=zufall()*2048, y=196+zufall()*56, w=8+zufall()*10; g.fillStyle=['#efe0c8','#e8c898','#d8c0a0'][i%3]; g.fillRect(x,y,w,6); g.fillStyle=['#b04a30','#c0603a','#8a3a24'][i%3]; g.beginPath(); g.moveTo(x-2,y+1); g.lineTo(x+w/2,y-6); g.lineTo(x+w+2,y+1); g.fill(); }
  });
}
/* Boden der Stadt von oben: Felder und Wiesen, Fluss, Gassen in der Stadt */
function stadtBodenBild(){
  return bild(1024,1024,(g)=>{ g.fillStyle='#7a9050'; g.fillRect(0,0,1024,1024);
    for(let i=0;i<300;i++){ g.save(); g.translate(zufall()*1024,zufall()*1024); g.rotate(zufall()*3); g.fillStyle=['#a8a858','#c8b468','#6a8a44','#8a7a4a','#98a85a','#b89a5a'][i%6]; g.fillRect(-30,-16,40+zufall()*60,20+zufall()*30); g.restore(); }
    g.fillStyle='#8a7e6c'; g.beginPath(); g.arc(512,512,340,0,7); g.fill();
    g.strokeStyle='#a89a84'; g.lineWidth=10; for(let i=0;i<14;i++){ const a=i*.45; g.beginPath(); g.moveTo(512,512); g.lineTo(512+Math.cos(a)*340,512+Math.sin(a)*340); g.stroke(); }
    [120,200,280].forEach(r=>{ g.beginPath(); g.arc(512,512,r,0,7); g.stroke(); });
    g.strokeStyle='#4a7aa8'; g.lineWidth=22; g.beginPath(); g.moveTo(0,860); g.bezierCurveTo(300,760,420,980,700,900); g.bezierCurveTo(860,850,960,940,1024,920); g.stroke(); });
}
/* Gemälde der Stadt: Abendhimmel, Fachwerkhäuser, Stadtmauer, der Turm */
function gemaeldeBild(){
  return bild(384,256,(g)=>{ const v=g.createLinearGradient(0,0,0,256); v.addColorStop(0,'#4a3a8a'); v.addColorStop(.5,'#e8808a'); v.addColorStop(.75,'#ffc888'); g.fillStyle=v; g.fillRect(0,0,384,256);
    g.fillStyle='#ffe8a8'; g.beginPath(); g.arc(300,120,20,0,7); g.fill();
    g.fillStyle='#8aa868'; g.beginPath(); g.moveTo(0,200); g.quadraticCurveTo(190,170,384,196); g.lineTo(384,256); g.lineTo(0,256); g.fill();
    g.fillStyle='#9a9080'; g.fillRect(0,196,384,22); for(let x=0;x<384;x+=18) g.fillRect(x,188,10,10);
    [[20,150,46,'#f0dcb0','#c0503a'],[70,140,52,'#e8c898','#b04a30'],[128,156,44,'#f4e4c0','#4a7a9a'],[232,146,50,'#e8d0a8','#c0503a'],[290,158,44,'#f0d8b0','#b04a30'],[338,150,40,'#e0c8a0','#c0503a']].forEach(([x,y,w,f,d])=>{
      g.fillStyle=f; g.fillRect(x,y,w,206-y); g.fillStyle=d; g.beginPath(); g.moveTo(x-4,y); g.lineTo(x+w/2,y-26); g.lineTo(x+w+4,y); g.fill();
      g.strokeStyle='#5a3418'; g.lineWidth=3; g.strokeRect(x,y,w,206-y); g.beginPath(); g.moveTo(x,y); g.lineTo(x+w,206); g.stroke();
      g.fillStyle='#ffd870'; g.fillRect(x+8,y+14,10,10); g.fillRect(x+w-18,y+14,10,10); });
    g.fillStyle='#b8a890'; g.fillRect(180,70,32,140); g.fillStyle='#8a5a3a'; g.beginPath(); g.moveTo(172,70); g.lineTo(196,30); g.lineTo(220,70); g.fill();
    [[186,92],[186,130],[200,92],[200,130]].forEach(([x,y])=>{ g.fillStyle='#3a2a2a'; g.beginPath(); g.arc(x+3,y,5,Math.PI,0); g.fillRect(x-2,y,10,10); g.fill(); });
    g.strokeStyle='#fff'; g.lineWidth=2; [[90,60],[120,50],[260,70]].forEach(([x,y])=>{ g.beginPath(); g.moveTo(x-8,y); g.quadraticCurveTo(x-4,y-5,x,y); g.quadraticCurveTo(x+4,y-5,x+8,y); g.stroke(); }); });
}
/* weiche Wolke */
function wolkeBild(){
  return bild(256,128,(g)=>{ [[70,74,44],[120,60,52],[176,72,42],[128,86,58],[200,86,30],[50,90,30]].forEach(([x,y,r])=>{ const v=g.createRadialGradient(x,y,0,x,y,r); v.addColorStop(0,'rgba(255,255,255,.9)'); v.addColorStop(.6,'rgba(255,255,255,.55)'); v.addColorStop(1,'rgba(255,255,255,0)'); g.fillStyle=v; g.fillRect(x-r,y-r,2*r,2*r); }); });
}
/* Wappenbanner der Stadt: Streifen und ein Turm-Zeichen (keine Schrift, kein Kreuz) */
function bannerBild(f1,f2){
  return bild(128,320,(g)=>{ g.fillStyle=f1; g.fillRect(0,0,128,320); g.fillStyle=f2; g.fillRect(0,0,128,34); g.fillRect(0,250,128,22);
    g.fillStyle='#f2c14e'; g.fillRect(44,96,40,90); for(let i=0;i<3;i++) g.fillRect(40+i*18,82,12,16); g.fillStyle=f1; g.beginPath(); g.arc(64,186,12,Math.PI,0); g.fillRect(52,186,24,1); g.fill();
    g.fillStyle='#f2c14e'; g.beginPath(); g.moveTo(0,320); g.lineTo(64,286); g.lineTo(128,320); g.fill(); });
}

/* ---------- Wände: Stein mit Rundbögen (ein Körper je Wand), innen Pfeiler, Simse, Balkenkranz, Ziegel-Traufe ---------- */
function bogenWand(k,seite,wandMat,dekoFarben){
  const wg=k.wand(seite), r=gruppe(wg,0,0,0);
  if(seite==='hinten') r.position.set(0,0,HINTEN); else if(seite==='links'){ r.position.set(-B/2,0,0); r.rotation.y=Math.PI/2; } else { r.position.set(B/2,0,0); r.rotation.y=-Math.PI/2; }
  const u1=seite==='hinten'?-B/2-.6:(seite==='links'?-14.1:-13.5), u2=seite==='hinten'?B/2+.6:(seite==='links'?13.5:14.1), L=BOEGEN[seite];
  const f=new THREE.Shape(); f.moveTo(u1,0); f.lineTo(u2,0); f.lineTo(u2,H); f.lineTo(u1,H); f.lineTo(u1,0);
  L.forEach(c=>{ const p=new THREE.Path(); p.moveTo(c-BOGEN,SIMS); p.lineTo(c+BOGEN,SIMS); p.lineTo(c+BOGEN,KAEMPFER); p.absarc(c,KAEMPFER,BOGEN,0,Math.PI,false); p.lineTo(c-BOGEN,SIMS); f.holes.push(p); });
  const m=new THREE.Mesh(new THREE.ExtrudeGeometry(f,{depth:.6,bevelEnabled:false,curveSegments:12}),wandMat); m.position.z=-.6; m.castShadow=true; m.receiveShadow=true; r.add(m);
  const d=gruppe(r,0,0,0);
  /* Sims und Bogenrand je Öffnung */
  L.forEach(c=>{ box(d,3.4,.16,.85,SANDSTEIN,c,SIMS,-.2); box(d,3.4,.1,.7,0x8a7a62,c,SIMS-.12,-.25);
    for(let i=0;i<=8;i++){ const a=i*Math.PI/8; box(d,.34,.34,.12,SANDSTEIN,c+Math.cos(a)*(BOGEN+.12),KAEMPFER+Math.sin(a)*(BOGEN+.12),.05).rotation.z=a; }
    [-1,1].forEach(s=>box(d,.24,KAEMPFER-SIMS,.12,SANDSTEIN,c+s*(BOGEN+.12),(SIMS+KAEMPFER)/2,.05)); });
  /* Steinpfeiler zwischen den Bögen und an den Ecken */
  const kanten=[u1+.6,u2-.6]; L.forEach(c=>{ kanten.push(c-BOGEN-.6); kanten.push(c+BOGEN+.6); });
  const pf=[]; kanten.sort((a,b)=>a-b).forEach(x=>{ if(!pf.some(p=>Math.abs(p-x)<1.4)) pf.push(x); });
  pf.forEach(x=>{ if(L.some(c=>Math.abs(c-x)<BOGEN+.4)) return; walze(d,.36,H-.4,STEIN,x,(H-.4)/2,.18); box(d,.95,.3,.6,STEIN2,x,H-.5,.15); box(d,.95,.35,.6,STEIN2,x,.17,.15); });
  /* Balkenkranz oben mit Balkenköpfen, Ziegel-Traufe nach innen */
  box(d,u2-u1,.42,.5,HOLZ3,(u1+u2)/2,H+.2,.05); for(let x=u1+1;x<u2-.5;x+=2.2) box(d,.32,.32,.7,HOLZ2,x,H-.1,.35);
  const tr=box(d,u2-u1+.4,.12,1.5,ZIEGELDACH,(u1+u2)/2,H+.6,.35); tr.rotation.x=.35;
  for(let x=u1+.4;x<u2;x+=.55) box(d,.06,.08,1.5,0x8a3420,x,H+.66,.37).rotation.x=.35;
  /* Blumenkästen auf einigen Simsen */
  L.forEach((c,i)=>{ if(i%2) return; box(d,1.6,.3,.34,HOLZ,c,SIMS+.25,.05); for(let j=0;j<6;j++){ ball(d,.13,LAUB3,c-.62+j*.25,SIMS+.48,.05); ball(d,.09,dekoFarben[(i+j)%dekoFarben.length],c-.62+j*.25,SIMS+.6,.08); } });
  verschmelze(d); return { wg, r };
}

/* ---------- Kulisse: Himmel, Wolken, Stadt tief unten, Hügel ---------- */
function baueKulisse(k){
  const sc=k.scene;
  const kuppel=new THREE.Mesh(new THREE.SphereGeometry(88,32,20),new THREE.MeshBasicMaterial({map:himmelBild(),side:THREE.BackSide,depthWrite:false})); kuppel.renderOrder=-2; sc.add(kuppel);
  const sonne=schein(sc,'rgba(255,190,110,.9)',-47,10,-71,44); sonne.renderOrder=-1;
  /* Wolken ziehen langsam um den Turm */
  const wo=gruppe(sc,0,0,0), WT=wolkeBild();
  const W=[[.2,18,30,10,0xffc8d8],[1.1,26,36,12,0xffd8c0],[2.0,14,26,9,0xf0b8d0],[2.9,30,40,13,0xffd0b0],[3.7,20,30,10,0xe8b0d0],[4.6,24,34,11,0xffc0a8],[5.4,16,28,9,0xffd8c8],[6.0,34,42,14,0xd8a8d0]];
  W.forEach(([a,y,b,h,c])=>{ const s=new THREE.Sprite(new THREE.SpriteMaterial({map:WT,color:c,transparent:true,opacity:.85,depthWrite:false})); s.position.set(Math.cos(a)*72,y,Math.sin(a)*72); s.scale.set(b,h,1); s.renderOrder=-1; wo.add(s); });
  k.anim.push(t=>{ wo.rotation.y=t*.006; });
  /* ferne Hügel als Rundum-Bild */
  const kt=kulisseBild(); kt.wrapS=THREE.RepeatWrapping; kt.repeat.set(4,1);
  const ring=new THREE.Mesh(new THREE.CylinderGeometry(83,83,22,64,1,true),new THREE.MeshBasicMaterial({map:kt,side:THREE.DoubleSide,alphaTest:.5})); ring.position.y=BODEN+10; sc.add(ring);
  /* Boden der Stadt */
  const bt=stadtBodenBild(); const bo=new THREE.Mesh(new THREE.CircleGeometry(84,48),new THREE.MeshLambertMaterial({map:bt})); bo.rotation.x=-Math.PI/2; bo.position.y=BODEN; sc.add(bo);
  /* der Turm selbst unter der Plattform */
  const st=MS.steinBild(132,40,true); st.wrapS=st.wrapT=THREE.RepeatWrapping; st.repeat.set(6,2.6);
  const tm=new THREE.Mesh(GEO.box,new THREE.MeshLambertMaterial({map:st})); tm.scale.set(37.6,-BODEN,28.6); tm.position.set(0,BODEN/2-.04,.3); sc.add(tm);
  /* Häuser mit Satteldächern (Instanzen), Stadtmauer mit Rundtürmen, Bäume vor der Mauer */
  const prisma=new THREE.CylinderGeometry(1,1,1,3).toNonIndexed(); prisma.rotateZ(Math.PI/2); prisma.rotateX(-Math.PI/2); prisma.computeVertexNormals();
  const HS=[], DA=[], WA=[LEHM,0xf4e6cc,0xe8c898,0xd8b890,0xf0dcb8,0xe0d0c0], DF=[ZIEGELDACH,0xb8502e,0x8a3a24,0xc0603a,0xa84a30,SCHIEFER];
  const haus=(x,z,w,d,h,dr,i)=>{ HS.push([x,BODEN+h/2,z,w,h,d,WA[i%WA.length],dr]); const rh=1.4+zufall()*1.4; DA.push([x,BODEN+h+.5*rh/1.5,z,w+.4,rh/1.5,(d+.5)/1.732,DF[i%DF.length],dr]); };
  for(let i=0;i<420;i++){ const r=24+zufall()*40, a=zufall()*Math.PI*2, x=Math.cos(a)*r, z=Math.sin(a)*r; if(Math.abs(x)<21.5 && Math.abs(z)<17) continue;
    haus(x,z,2.2+zufall()*2.2,2.0+zufall()*1.8,2.2+zufall()*2.6,-a+(i%2?0:Math.PI/2)+(zufall()-.5)*.2,i); }
  for(let i=0;i<50;i++){ const r=69+zufall()*9, a=(Math.floor(i/6)*1.3+zufall()*.25), x=Math.cos(a)*r, z=Math.sin(a)*r; haus(x,z,2.4+zufall()*2,2.2+zufall()*1.6,2.4+zufall()*1.6,-a+zufall(),i); }
  MS.viele(sc,GEO.box,HS); MS.viele(sc,prisma,DA);
  const ma=new THREE.Mesh(new THREE.CylinderGeometry(66,66,4.0,80,1,true),mat(0xb0a28a,{side:THREE.DoubleSide})); ma.position.y=BODEN+2.0; sc.add(ma);
  const TW=[], TD=[]; for(let i=0;i<12;i++){ const a=i*Math.PI/6+.2; TW.push([Math.cos(a)*66,BODEN+3.2,Math.sin(a)*66,2.0,6.4,2.0,0xa89a84]); TD.push([Math.cos(a)*66,BODEN+7.4,Math.sin(a)*66,2.5,2.2,2.5,i%2?ZIEGELDACH:SCHIEFER]); }
  MS.viele(sc,GEO.cyl,TW); MS.viele(sc,GEO.cone,TD);
  const BA=[]; for(let i=0;i<170;i++){ const r=69+zufall()*11, a=zufall()*Math.PI*2, s=1.2+zufall()*1.1; BA.push([Math.cos(a)*r,BODEN+s*.9,Math.sin(a)*r,s,s*1.1,s,[LAUB3,0x4a7a34,LAUB,0x5a8a3a][i%4]]); }
  for(let i=0;i<40;i++){ const r=27+zufall()*36, a=zufall()*Math.PI*2, x=Math.cos(a)*r, z=Math.sin(a)*r; if(Math.abs(x)<22 && Math.abs(z)<18) continue; BA.push([x,BODEN+1.2,z,1.1,1.1,1.1,LAUB2]); }
  MS.viele(sc,GEO.sph,BA);
}

/* ---------- Ausgang: Leiter zur Luke im Zwischenboden ---------- */
function baueLuke(k,sc){
  const Z0=HINTEN, ZV=-8.6, HL=-9.9, HV=-8.75;     /* Zwischenboden von Z0 bis ZV, Lukenöffnung von HL bis HV, x von -0.9 bis 0.9 */
  const r=gruppe(sc,0,0,0), BR=MS.dielenBild([140,96,56],'#2a1608');
  /* Bretterboden oben (mit Loch für die Luke), Randbalken, Stützpfosten mit Kopfbändern */
  const bretter=(x1,x2,z1,z2)=>{ const t=BR.clone(); t.needsUpdate=true; t.wrapS=t.wrapT=THREE.RepeatWrapping; t.repeat.set((x2-x1)/5,(z2-z1)/5); return box(r,x2-x1,.26,z2-z1,new THREE.MeshLambertMaterial({map:t}),(x1+x2)/2,LY+.13,(z1+z2)/2); };
  bretter(-3.8,3.8,Z0,HL); bretter(-3.8,-.9,HL,ZV); bretter(.9,3.8,HL,ZV); bretter(-.9,.9,HV,ZV);
  box(r,7.8,.34,.36,HOLZ3,0,LY-.05,ZV+.05); [-1,1].forEach(s=>box(r,.36,.34,ZV-Z0,HOLZ3,s*3.8,LY-.05,(Z0+ZV)/2));
  [-1,1].forEach(s=>{ box(r,.38,LY,.38,HOLZ2,s*3.45,LY/2,ZV+.25); strich(r,[s*3.45,LY-1.0,ZV+.25],[s*2.4,LY-.1,ZV+.25],.1,HOLZ2); strich(r,[s*3.45,LY-1.0,ZV+.25],[s*3.45,LY-.1,ZV-.9],.1,HOLZ2);
    box(r,.38,LY,.38,HOLZ2,s*3.45,LY/2,-11.3); });
  /* erhöhter Lukenrahmen mit goldenen Kanten, damit die Luke von vorn gut zu sehen ist */
  box(r,2.1,.22,.2,HOLZ3,0,LY+.37,HL-.05); box(r,2.1,.22,.2,HOLZ3,0,LY+.37,HV+.05); [-1,1].forEach(s=>box(r,.2,.22,1.35,HOLZ3,s*1.0,LY+.37,(HL+HV)/2));
  box(r,2.14,.05,.05,GOLD,0,LY+.47,HV+.16); [-1,1].forEach(s=>box(r,.05,.05,1.4,GOLD,s*1.1,LY+.47,(HL+HV)/2));
  /* Geländer oben am Zwischenboden, Lücke über der Leiter */
  [-3.6,-2.2,2.2,3.6].forEach(x=>box(r,.12,.8,.12,HOLZ,x,LY+.66,ZV+.12)); [-1,1].forEach(s=>box(r,1.6,.1,.12,HOLZ,s*2.9,LY+1.05,ZV+.12));
  /* unter dem Zwischenboden: Kisten und Fässer (im Hindernis) */
  [[-2.6,-12.6,1.0,.8],[-1.7,-12.9,.8,.7],[2.4,-12.5,1.1,.9],[-2.5,-10.6,.9,.7],[2.6,-10.2,.8,.6]].forEach(([x,z,b,h])=>{ box(r,b,h,b,HOLZ,x,h/2,z); box(r,b+.04,.08,b+.04,HOLZ3,x,h*.7,z); });
  [[1.2,-12.9],[-1.3,-11.4]].forEach(([x,z])=>{ walze(r,.42,1.0,HOLZ2,x,.5,z); [.2,.8].forEach(y=>walze(r,.44,.06,EISEN,x,y,z)); });
  /* oben auf dem Zwischenboden: Kisten */
  [[-2.8,-12.8,.9],[-2.1,-13.0,.7],[2.6,-12.9,1.0],[3.0,-11.2,.7]].forEach(([x,z,b])=>box(r,b,b*.8,b,HOLZ,x,LY+.26+b*.4,z));
  /* Leiter von unten bis zur Luke */
  const LZ=-7.2, oben=[LY+.3,HV-.1];
  [-.55,.55].forEach(x=>{ strich(r,[x,0,LZ],[x,oben[0]+.5,oben[1]-.2],.08,HELLHOLZ); ball(r,.11,HOLZ3,x,oben[0]+.52,oben[1]-.2); });
  for(let i=1;i<=8;i++){ const u=i/9, y=u*oben[0], z=LZ+(oben[1]-LZ)*u; box(r,1.2,.09,.14,i%2?HELLHOLZ:0xdcae74,0,y,z); }
  /* Zahlenschloss an der Leiter auf einem Brett */
  const uS=.66, yS=uS*oben[0], zS=LZ+(oben[1]-LZ)*uS+.14;
  box(r,1.3,.95,.08,HOLZ2,0,yS,zS); box(r,1.4,.08,.12,HOLZ3,0,yS+.5,zS+.02); box(r,1.4,.08,.12,HOLZ3,0,yS-.5,zS+.02);
  const sl=MS.zahlenschloss(r,0,yS-.02,zS+.16); sl.scale.setScalar(1.2);
  verschmelze(r);
  /* goldenes Licht in der Luke (erst sichtbar, wenn sie offen ist) */
  const lichtFeld=box(sc,1.8,.02,1.15,basis(0xffe8a0),0,LY+.3,(HL+HV)/2); lichtFeld.castShadow=false; lichtFeld.visible=false;
  const saeule=new THREE.Mesh(GEO.box,basis(0xffe0a0,{transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending})); saeule.scale.set(1.7,LY,1.1); saeule.position.set(0,LY/2,(HL+HV)/2); sc.add(saeule);
  const strahl=schein(sc,'rgba(255,230,150,.9)',0,LY+1.0,(HL+HV)/2,0); strahl.visible=false;
  /* Klappe auf dem Rahmen: Drehpunkt hinten, klappt nach oben auf */
  const kl=lebt(sc,0,LY+.5,HL-.1);
  [-.75,-.25,.25,.75].forEach((x,i)=>box(kl,.48,.1,1.36,i%2?0x9a5c28:0xb06e32,x,0,.68));
  [.3,1.05].forEach(z=>{ box(kl,2.04,.04,.14,EISEN,0,.06,z); [-.8,-.27,.27,.8].forEach(x=>ball(kl,.045,METALL,x,.09,z)); });
  ring(kl,.15,.03,GOLD,0,.1,.85).rotation.x=Math.PI/2; ball(kl,.06,GOLD,0,.1,.7);
  verschmelze(kl);
  const glanz=schein(sc,'rgba(255,225,110,.5)',0,yS,zS+.4,1.2);
  const licht=new THREE.PointLight(0xffd890,0,12,1.5); licht.position.set(0,LY-.6,-8.0); sc.add(licht);
  k.kasten(0,-10.2,7.6,6.6);
  return ausgang(k,{ name:'Turmluke', einfach:'Luke', steh:[-1.2,-5.9], durch:[0,(HL+HV)/2], hoch:LY+.27, losNach:1.4, warte:.3, blick:{ pitch:.5, zoom:1.0, hoehe:.55 },
    treffer:{x:0,y:1.9,z:-8.2,b:3.2,h:3.9,t:2.6}, schildOben:[0,4.6,-7.8], glanz:[0,yS,zS+.45],
    bewege:(auf,t)=>{ const a=Math.max(0,Math.min(1,(auf-.04)/.9)), q=a*a*(3-2*a);
      kl.rotation.x=-1.95*q; lichtFeld.visible=auf>.03; saeule.material.opacity=.28*q; licht.intensity=1.6*q;
      strahl.visible=auf>.05; const s=(2.6+Math.sin((t||0)*3)*.2)*q; strahl.scale.set(s,s,1); glanz.visible=auf<.05; } });
}

/* ---------- Leben ---------- */
/* fliegende Taube auf einer Kreisbahn */
/* Taube aus MS.vogel, Körper und Flügel je für sich verschmolzen (weniger Zeichenaufrufe) */
function taube(par,x,y,z,dreh,gr){
  const v=MS.vogel(par,x,y,z,dreh,TAUBE,TAUBE2); v.g.scale.setScalar(gr||1.3); v.fluegel.forEach(f=>f.userData.lebendig=true); verschmelze(v.g); v.fluegel.forEach(f=>verschmelze(f)); return v;
}
function taubeFliegt(k,cx,cy,cz,r,tempo,ph,auf){
  const v=taube(k.scene,0,0,0,0);
  k.anim.push(t=>{ const a=t*tempo+ph; v.g.position.set(cx+Math.cos(a)*r,cy+Math.sin(a*2+ph)*auf,cz+Math.sin(a)*r*.8);
    const dx=-Math.sin(a)*r, dz=Math.cos(a)*r*.8; v.g.rotation.y=Math.atan2(-dz*Math.sign(tempo),dx*Math.sign(tempo));
    v.fluegel.forEach((f,i)=>f.rotation.x=(i?1:-1)*(.2+Math.sin(t*15+ph)*.8)); });
}
/* pickende Taube, läuft langsam einen Weg ab */
function taubePickt(k,weg,start){
  const o=lebt(k.scene,0,0,0), v=taube(o,0,0,0,0);
  laeufer(k,o,weg,.45,start,5);
  k.anim.push(t=>{ v.g.rotation.z=-Math.max(0,Math.sin(t*3.1+start))*.7; });
}

/* ---------- Raum ---------- */
function baue(k){
  const sc=k.scene;
  sc.background=new THREE.Color(0x3a2a6a);
  /* eigener Startblick: etwas flacher als sonst, damit über der Rückwand der glühende Abendhimmel im Bild ist */
  sc.add(new THREE.HemisphereLight(0xffd4bc,0x5a4058,.74));
  const sonne=new THREE.DirectionalLight(0xffb878,.66); sonne.position.set(-16,15,-21); sonne.castShadow=true; sonne.shadow.mapSize.set(2048,2048);
  const c=sonne.shadow.camera; c.left=-25; c.right=25; c.top=22; c.bottom=-22; c.near=1; c.far=70; sonne.shadow.bias=-.001; sc.add(sonne);
  { const l=new THREE.PointLight(0xffc89a,.35,28,1.5); l.position.set(0,5,4); sc.add(l); }

  /* Holzdielen, Steinrand rundum */
  const dt=MS.dielenBild([156,108,64],'#3a2210'); dt.wrapS=dt.wrapT=THREE.RepeatWrapping; dt.repeat.set(B/7,T/7);
  const boden=new THREE.Mesh(new THREE.PlaneGeometry(B,T),new THREE.MeshLambertMaterial({map:dt})); boden.rotation.x=-Math.PI/2; boden.receiveShadow=true; sc.add(boden);
  baueKulisse(k);

  /* Wände mit Bögen */
  const wt=MS.steinBild(150,38,true); wt.wrapS=wt.wrapT=THREE.RepeatWrapping; wt.repeat.set(1/6,1/6);
  const wandMat=new THREE.MeshLambertMaterial({map:wt});
  const BL=[ROT,GELB,0xf07a9a,WEISS,0xb08ae0];
  const wh=bogenWand(k,'hinten',wandMat,BL), wl=bogenWand(k,'links',wandMat,BL), wr=bogenWand(k,'rechts',wandMat,BL);
  /* vorn: niedrige Brüstung mit Abdeckplatten */
  { const v=gruppe(sc,0,0,T/2); MS.mauer(v,wt,B+1.2,1.05,.6,0,.52,.3); const d=gruppe(v,0,0,0); box(d,B+1.4,.14,.85,SANDSTEIN,0,1.1,.3);
    for(let x=-17;x<=17;x+=4.25) box(d,.7,1.25,.75,STEIN2,x,.62,.25); verschmelze(d); }

  /* Wand-Schmuck: Banner, Fackeln, Haken mit Ledereimern */
  { const d=gruppe(wh.r,0,0,0);
    [[-2.4,BANNERROT,'#f4ecd6'],[2.4,BANNERBLAU,'#f4ecd6']].forEach(([x,f,f2])=>{ const m=new THREE.Mesh(new THREE.PlaneGeometry(1.0,2.0),new THREE.MeshLambertMaterial({map:bannerBild('#'+f.toString(16).padStart(6,'0'),f2),side:THREE.DoubleSide})); m.position.set(x,5.0,.06); wh.r.add(m); box(d,1.3,.08,.08,HOLZ3,x,6.05,.1); });
    MS.fackel(wh.r,k,-4.6,2.0,.05,0); MS.fackel(wh.r,k,4.6,2.0,.05,0);
    verschmelze(d); }
  MS.fackel(wr.r,k,.4,2.3,.05,0); MS.fackel(wr.r,k,6.9,2.3,.05,0); MS.fackel(wl.r,k,8.4,2.3,.05,0);

  const tuer=baueLuke(k,sc);

  /* ---------- Deko am Boden ---------- */
  const v=gruppe(sc,0,0,0);
  /* Bank des Türmers an der linken Wand, mit Decke, Sanduhr und Becher */
  { const q=gruppe(v,-16.9,0,6.4); q.rotation.y=Math.PI/2; box(q,2.6,.1,.6,HOLZ,0,.5,0); [-1.1,1.1].forEach(x=>box(q,.1,.48,.5,HOLZ2,x,.25,0));
    box(q,1.0,.06,.62,0x3a6a9a,-.6,.57,0); box(q,1.0,.3,.06,0x3a6a9a,-.6,.42,.3); box(q,.9,.07,.64,0xf4ecd6,-.6,.58,0);
    const su=gruppe(q,.5,.55,0); [0,.38].forEach(y=>walze(su,.13,.04,HOLZ3,0,y,0)); ball(su,.1,0xf4e8c8,0,.12,0,1,1.2,1); ball(su,.1,0xf4e8c8,0,.26,0,1,1.2,1); [-1,1].forEach(s=>walze(su,.015,.38,HOLZ3,s*.11,.19,0));
    walze(q,.07,.16,TERRAKOTTA,1.0,.63,.1); k.kasten(-16.9,6.4,.8,2.7); }
  /* Seilrolle und Kisten vorn rechts */
  { for(let i=0;i<4;i++) flach(ring(v,.42-i*.02,.08,SEIL,13.9,.08+i*.15,11.7)); k.kreis(13.9,11.7,.6);
    [[16.2,11.5,1.2,1.0],[16.3,11.5,.9,.8,1],[15.0,12.2,.8,.7]].forEach(([x,z,b,h,auf])=>{ const y=auf?1.0:0; box(v,b,h,b,HOLZ,x,y+h/2,z); box(v,b+.03,.08,b+.03,HOLZ3,x,y+h*.75,z); box(v,b+.03,.08,b+.03,HOLZ3,x,y+h*.25,z); });
    k.kasten(15.9,11.7,2.0,1.6); }
  /* Wasserfass und Ledereimer der Brandwache */
  { walze(v,.5,1.1,HOLZ,16.8,.55,-6.6); [.2,.9].forEach(y=>walze(v,.52,.07,EISEN,16.8,y,-6.6)); walze(v,.45,.02,0x4a7aa8,16.8,1.1,-6.6); k.kreis(16.8,-6.6,.55);
    [[16.9,-5.3],[16.4,-4.9]].forEach(([x,z])=>{ rohr(v,.2,.15,.38,LEDER,x,.19,z,12); ring(v,.17,.015,HOLZ3,x,.45,z); }); k.kreis(16.7,-5.1,.4); }
  /* Brennholz an der rechten Wand */
  { const q=gruppe(v,17.0,0,-.2); q.rotation.y=Math.PI/2; [[0,4],[1,3],[2,2]].forEach(([rr,n])=>{ for(let i=0;i<n;i++){ const x=-(n-1)*.17+i*.34, y=.16+rr*.28; flach(walze(q,.15,1.3,HOLZ2,x,y,0)); flach(walze(q,.13,.02,HELLHOLZ,x,y,.66)); } }); k.kasten(17.0,-.2,1.0,1.4); }
  /* Stroh und Federn unter dem Taubenschlag */
  { const S=[]; for(let i=0;i<60;i++){ const a=zufall()*6.3, rr=zufall()*1.7; S.push([11.5+Math.cos(a)*rr,.02,-8+Math.sin(a)*rr,.28+zufall()*.2,.015,.02,i%2?STROH:0xc8a040,zufall()*3]); }
    for(let i=0;i<10;i++) S.push([11.5+(zufall()-.5)*3,.03,-8+(zufall()-.5)*3,.12,.01,.05,WEISS,zufall()*3]); MS.viele(v,GEO.box,S); }
  /* kräftige Bodenbalken unter dem Glockenstuhl */
  { [-1,1].forEach(s=>box(v,4.8,.22,.4,HOLZ3,-7.5,.11,-3.0+s*1.0)); }
  /* kleine Hocker */
  { [[-9.3,10.9],[7.2,3.4]].forEach(([x,z])=>{ walze(v,.3,.08,HOLZ,x,.48,z); [0,1,2].forEach(i=>{ const a=i*2.094; strich(v,[x+Math.cos(a)*.18,.46,z+Math.sin(a)*.18],[x+Math.cos(a)*.3,0,z+Math.sin(a)*.3],.035,HOLZ2); }); k.kreis(x,z,.38); }); }
  /* Querbalken über den Raum mit vier Stützen und Kopfbändern */
  { box(v,B,.42,.42,HOLZ3,0,5.7,-5.0); [-12.5,-3.8,3.8,12.5].forEach(x=>{ const q=gruppe(sc,x,0,-5.0); box(q,.42,5.5,.42,HOLZ2,0,2.75,0); box(q,.6,.2,.6,STEIN2,0,.1,0);
      [-1,1].forEach(s=>strich(q,[0,4.4,0],[s*1.1,5.5,0],.1,HOLZ2)); verschmelze(q); k.kreis(x,-5.0,.32); k.verdecker(q,x,-5.0,.4); }); }
  /* Strohballen mitten im Raum */
  { [[-2.6,2.0,0,0],[-2.6,2.0,.62,0],[-3.9,1.9,0,.3]].forEach(([x,z,y,d])=>{ const q=gruppe(v,x,y,z); q.rotation.y=d; box(q,1.3,.62,.8,STROH,0,.31,0); [-.35,.35].forEach(xx=>box(q,.05,.64,.82,0xa8782a,xx,.31,0)); });
    const S=[]; for(let i=0;i<40;i++) S.push([-3.2+(zufall()-.5)*3.2,.02,2.0+(zufall()-.5)*2.2,.25+zufall()*.2,.015,.02,i%2?STROH:0xc8a040,zufall()*3]); MS.viele(v,GEO.box,S);
    k.kasten(-3.2,2.0,2.8,1.4); }
  /* Werkzeugkiste des Türmers (offen) mit Hammer, Zange und Ölkanne, daneben Holzkisten */
  { const q=gruppe(v,3.4,0,4.8); q.rotation.y=-.3; box(q,1.1,.45,.6,HOLZ,0,.23,0); box(q,1.14,.06,.64,HOLZ3,0,.47,0); [-1,1].forEach(s=>box(q,.06,.5,.06,HOLZ3,s*.5,.7,0)); box(q,1.06,.06,.06,HOLZ3,0,.93,0);
    box(q,.6,.06,.06,HELLHOLZ,-.15,.52,.12); box(q,.12,.1,.18,EISEN,.18,.53,.12); strich(q,[.1,.5,-.12],[.4,.6,-.18],.025,EISEN); walze(q,.1,.22,METALL2,1.0,.11,.2); strich(q,[1.0,.22,.2],[1.18,.32,.2],.02,METALL2);
    [[4.6,4.4,.9,.8],[4.6,4.4,.7,.6,.8],[5.4,5.3,.8,.7]].forEach(([x,z,b,h,y])=>{ box(v,b,h,b,HOLZ,x,(y||0)+h/2,z); box(v,b+.03,.08,b+.03,HOLZ3,x,(y||0)+h*.7,z); });
    k.kasten(4.3,4.8,3.4,1.6); }
  /* Seilrollen und Glockenseil-Führung (Rolle am Boden, Seil zur Glocke) */
  { [[-8.6,5.2],[-7.6,5.9]].forEach(([x,z],j)=>{ for(let i=0;i<4-j;i++) flach(ring(v,.4-i*.03,.08,SEIL,x,.08+i*.15,z)); }); k.kreis(-8.1,5.5,.9);
    box(v,.5,.3,.3,HOLZ3,-5.2,.15,-.6); flach(walze(v,.16,.12,METALL2,-5.2,.34,-.45)); strich(v,[-5.2,.34,-.45],[-6.0,4.4,-2.9],.025,SEIL); strich(v,[-5.2,.32,-.45],[-6.9,.05,1.2],.025,SEIL); k.kreis(-5.2,-.6,.35); }
  /* Wasserfass der Brandwache mit Schöpfeimer */
  { walze(v,.5,1.0,HOLZ,8.6,.5,4.6); [.2,.8].forEach(y=>walze(v,.52,.07,EISEN,8.6,y,4.6)); walze(v,.45,.02,0x4a7aa8,8.6,1.0,4.6); rohr(v,.18,.14,.3,LEDER,9.4,.15,4.9,10); ring(v,.16,.015,HOLZ3,9.4,.36,4.9); k.kreis(8.8,4.7,.75); }
  /* Bretterstapel hinter der Glocke und Futtertrog der Tauben (Holz, auf Füßen) */
  { for(let i=0;i<5;i++) box(v,3.0,.08,.32,i%2?HOLZ:HELLHOLZ,-11.0,.05+i*.09,-8.2+(i%2)*.05); k.kasten(-11.0,-8.2,3.2,.6);
    { const q=gruppe(v,9.6,0,-1.4); q.rotation.y=.4; [-1,1].forEach(s=>[-1,1].forEach(w=>box(q,.07,.3,.07,HOLZ2,s*.45,.15,w*.12))); box(q,1.1,.06,.36,HOLZ,0,.33,0); [-1,1].forEach(w=>box(q,1.1,.22,.05,HOLZ,0,.45,w*.17)); [-1,1].forEach(s=>box(q,.05,.22,.38,HOLZ2,s*.55,.45,0));
      box(q,1.0,.04,.28,0xc8a040,0,.4,0); const K=[]; for(let i=0;i<16;i++) K.push([(zufall()-.5)*.9,.43,(zufall()-.5)*.22,.035,.025,.035,i%2?GELB:0xd8b060]); MS.viele(q,GEO.sph,K); } k.kreis(9.6,-1.4,.6); }
  /* flache Deko vorn in der Mitte: Läufer, Bank an der Brüstung, Strohhalme */
  { const lb=bild(128,384,(g)=>{ g.fillStyle='#8a2a24'; g.fillRect(0,0,128,384); ['#d8a040','#f4e4c0','#2a4a7a','#d8a040'].forEach((c,i)=>{ g.fillStyle=c; g.fillRect(10+i*4,0,4,384); g.fillRect(102+i*4,0,4,384); }); for(let y=24;y<384;y+=48){ g.fillStyle='#d8a040'; g.beginPath(); g.moveTo(64,y); g.lineTo(84,y+20); g.lineTo(64,y+40); g.lineTo(44,y+20); g.fill(); } });
    const tep=new THREE.Mesh(new THREE.PlaneGeometry(1.8,5.4),new THREE.MeshLambertMaterial({map:lb})); tep.rotation.set(-Math.PI/2,0,.06); tep.position.set(1.0,.02,8.4); tep.receiveShadow=true; sc.add(tep);
    const q=gruppe(v,3.2,0,12.55); box(q,3.0,.1,.55,HOLZ,0,.48,0); [-1.2,1.2].forEach(x=>box(q,.12,.46,.45,HOLZ2,x,.23,0)); box(q,2.6,.08,.08,HOLZ2,0,.14,0); box(q,.9,.08,.5,0x2a4a7a,-.7,.56,0); k.kasten(3.2,12.55,3.2,.7);
    const S=[]; for(let i=0;i<50;i++){ const x=-3+zufall()*9, z=5+zufall()*7.5; S.push([x,.018,z,.22+zufall()*.2,.012,.02,i%2?STROH:0xc8a040,zufall()*3]); } MS.viele(v,GEO.box,S); }
  /* verstreute Taubenfedern */
  { const F=[]; for(let i=0;i<36;i++) F.push([-12+zufall()*24,.025,-4+zufall()*16.5,.12,.01,.05,i%3?WEISS:TAUBE,zufall()*3]); MS.viele(v,GEO.box,F); }
  verschmelze(v);

  /* ---------- Leben: Tauben, Türmerin, Türmer ---------- */
  taubeFliegt(k,11.5,4.8,-8,3.2,.9,0,.5); taubeFliegt(k,11.5,5.6,-8,2.4,-1.2,2,.4); taubeFliegt(k,0,8.2,-1,13,.35,1,1.2);
  taubePickt(k,[[7.6,1.2],[10.4,.6],[9.0,2.4]],0); taubePickt(k,[[9.0,-4.4],[10.8,-3.0],[8.4,-2.6]],1.5); taubePickt(k,[[-3.8,4.2],[-1.8,5.4],[-3.6,6.6]],.7);
  { const o=lebt(sc,0,0,0), f=MS.person(k,o,0,0,Math.PI/2,{ rock:true, farbe:0x3a7a6a, kappe:0xf4ecd6, haar:0x8a5a2a }); laeufer(k,o,[[-16.0,12.3],[-7.6,12.5]],.5,0,0); }
  { const f=MS.person(null,sc,16.5,-11.0,Math.PI/2,{ farbe:BANNERROT, hose:0x4a3a2a, kappe:0x2a3a5a, haar:0x4a2a14, ruhig:true }); k.kreis(16.5,-11.0,.5);
    k.anim.push(t=>{ f.armR.rotation.x=-2.3+Math.sin(t*.7)*.08; f.armR.rotation.z=-.35; f.kopf.rotation.y=Math.sin(t*.5)*.45; }); }

  return { tuer, start:[0,9.5], pitch:.42 };
}

/* Verstecke für den Edelstein */
const verstecke=[[-15.5,-12.2],[-11.0,-12.3],[-7.5,-12.2],[6.5,-12.3],[9.8,-11.9],[14.8,-12.6],[-15.8,-2.5],[-10.5,-1.5],[-5.2,-6.4],[-1.5,-1.0],
  [2.2,-5.6],[8.6,-3.4],[14.6,3.0],[10.5,3.5],[-8.0,4.0],[-15.8,9.4],[-8.6,9.4],[0.5,12.3],[6.8,11.8],[16.0,8.0]];

/* Gegenstände: Reihenfolge = ort 1 bis 10. steh = Platz der Figur davor, treffer = Tippfläche [Breite, Höhe, Tiefe] */
const gegenstaende=[
  { x:-B/2, z:-5.2, wand:'links', dreh:Math.PI/2, steh:[-15.9,-5.2], kasten:[.9,3.8], treffer:[3.8,3.6,1.0], trefferY:.6, baue(g,k){ /* 1 Turmuhr-Mechanik */
      box(g,3.8,3.2,.14,HOLZ2,0,2.6,.07); [-1,1].forEach(s=>{ box(g,.18,3.4,.3,HOLZ3,s*1.9,2.6,.15); box(g,3.96,.18,.3,HOLZ3,0,2.6+s*1.62,.15); });
      [[-1.5,.9],[1.5,.9],[-1.5,4.3],[1.5,4.3]].forEach(([x,y])=>ball(g,.08,GOLD,x,y,.32));
      box(g,3.4,.12,.12,EISEN,0,3.9,.3); box(g,.12,2.6,.12,EISEN,-1.55,2.6,.3); box(g,.12,2.6,.12,EISEN,1.55,2.6,.3);
      const rad=(x,y,z,R,n,farbe,tempo)=>{ const r=lebt(g,x,y,z); flach(walze(r,R,.1,farbe,0,0,0));
        for(let i=0;i<n;i++){ const a=i*Math.PI*2/n; box(r,.14,.2,.12,farbe,Math.cos(a)*(R+.07),Math.sin(a)*(R+.07),0).rotation.z=a; }
        flach(walze(r,R*.72,.13,0x5a5a62,0,0,.01)); for(let i=0;i<4;i++) box(r,R*1.4,.08,.14,farbe,0,0,.02).rotation.z=i*Math.PI/4+.2;
        flach(walze(r,.12,.2,GOLD,0,0,.06)); verschmelze(r); k.anim.push(t=>{ r.rotation.z=t*tempo; }); return r; };
      rad(-.7,3.0,.36,.85,18,METALL,.35); rad(.78,3.42,.42,.48,11,MESSING,-.62); rad(.95,2.18,.48,.34,8,METALL,.9); rad(-.2,1.75,.44,.26,7,MESSING,-1.1);
      /* Pendel und zwei Gewichte an Ketten */
      const p=lebt(g,-.7,2.05,.6); walze(p,.03,1.6,MESSING,0,-.8,0); flach(walze(p,.24,.06,GOLD,0,-1.65,0)); verschmelze(p);
      k.anim.push(t=>{ p.rotation.z=Math.sin(t*2.2)*.28; });
      [1.25,1.6].forEach((x,i)=>{ strich(g,[x,3.85,.42],[x,1.6+i*.3,.42],.02,EISEN); walze(g,.13,.5,EISEN,x,1.35+i*.3,.42); });
      /* kleines Zifferblatt oben rechts mit Zeigern (ohne Zahlen) */
      flach(walze(g,.32,.06,CREME,1.0,3.95,.3)); ring(g,.32,.03,GOLD,1.0,3.95,.33); box(g,.03,.22,.02,SCHWARZ,1.0,4.04,.34); box(g,.16,.03,.02,SCHWARZ,1.07,3.95,.34); } },
  { x:-7.5, z:-3.0, steh:[-7.5,-0.6], kasten:[4.2,2.4], treffer:[4.0,4.9,2.2], baue(g,k){ /* 2 Festglocke im Glockenstuhl */
      const st=gruppe(g,0,0,0);
      [-1,1].forEach(s=>{ [-1,1].forEach(w=>strich(st,[s*1.75,0,w*.95],[s*1.75,4.6,0],.13,HOLZ2)); box(st,.3,.3,2.2,HOLZ3,s*1.75,.15,0); strich(st,[s*1.75,1.6,-.6],[s*1.75,1.6,.6],.08,HOLZ3); });
      box(st,4.3,.4,.4,HOLZ3,0,4.68,0); [-1,1].forEach(s=>strich(st,[s*1.75,3.6,0],[s*.9,4.5,0],.09,HOLZ2));
      [-1.6,1.6].forEach(x=>ball(st,.09,GOLD,x,4.68,.22));
      verschmelze(st);
      const pv=lebt(g,0,4.45,0);
      const pr=[[1.18,0],[1.16,.1],[1.0,.28],[.86,.72],[.78,1.22],[.74,1.58],[.62,1.86],[.34,2.0],[0,2.03]].map(p=>new THREE.Vector2(p[0],p[1]));
      const gl=new THREE.Mesh(new THREE.LatheGeometry(pr,28),mat(BRONZE,{side:THREE.DoubleSide})); gl.position.y=-2.2; gl.castShadow=true; pv.add(gl);
      [[.79,-.98],[1.17,-2.08],[1.1,-1.96]].forEach(([rr,y])=>flach(ring(pv,rr,.035,GOLD,0,y,0)));
      [-1,1].forEach(s=>ring(pv,.16,.05,BRONZE,s*.14,0,0)); walze(pv,.06,.4,DUNKEL,0,-.25,0);
      walze(pv,.035,1.6,DUNKEL,0,-1.2,0); ball(pv,.15,DUNKEL,0,-2.0,0);
      verschmelze(pv);
      k.anim.push(t=>{ pv.rotation.x=Math.sin(t*.9)*.09; });
      /* Glockenseil mit Griff */
      strich(g,[1.45,4.45,.1],[1.5,1.0,.45],.03,SEIL); ring(g,.12,.035,BANNERROT,1.5,.88,.45);
      k.verdecker(g,-7.5,-3.0,2.2); } },
  { x:10, z:8.6, steh:[10,10.6], kasten:[3.4,1.8], treffer:[5.2,4.3,2.0], baue(g,k){ /* 3 Seilwinde mit Ladebaum */
      [-1,1].forEach(s=>{ [-1,1].forEach(w=>strich(g,[s*1.2,0,w*.6],[s*1.2,1.5,0],.09,HOLZ2)); box(g,.2,.2,1.3,HOLZ3,s*1.2,.1,0); });
      const tr=lebt(g,0,1.48,0); quer(walze(tr,.42,2.2,HOLZ,0,0,0)); for(let i=0;i<7;i++) ring(tr,.44,.04,SEIL,-.75+i*.25,0,0).rotation.y=Math.PI/2;
      [-1,1].forEach(s=>quer(walze(tr,.5,.08,HOLZ3,s*1.1,0,0)));
      /* Kurbelrad */
      const rd=gruppe(tr,1.45,0,0); ring(rd,.82,.06,HOLZ3,0,0,0).rotation.y=Math.PI/2; for(let i=0;i<4;i++) box(rd,.06,1.64,.08,HOLZ2,0,0,0).rotation.x=i*Math.PI/4; walze(rd,.11,.14,GOLD,0,0,0).rotation.z=Math.PI/2;
      for(let i=0;i<8;i++){ const a=i*Math.PI/4; strich(rd,[0,Math.cos(a)*.82,Math.sin(a)*.82],[.25,Math.cos(a)*.95,Math.sin(a)*.95],.035,HOLZ); }
      verschmelze(tr);
      /* Ladebaum mit Rolle */
      walze(g,.15,4.3,HOLZ2,2.3,2.15,-.2); box(g,1.9,.22,.22,HOLZ3,3.05,4.2,-.2); strich(g,[2.3,3.2,-.2],[3.4,4.1,-.2],.07,HOLZ2);
      flach(walze(g,.2,.12,METALL2,3.7,4.0,-.2)); strich(g,[.3,1.88,-.1],[3.6,4.1,-.2],.025,SEIL);
      box(g,1.2,.12,1.2,HOLZ3,2.3,.06,-.2);
      const kb=lebt(g,3.7,1.6,-.2); rohr(kb,.42,.32,.55,KORB,0,0,0,14,true); walze(kb,.3,.03,HOLZ2,0,-.27,0); flach(ring(kb,.42,.035,HOLZ3,0,.27,0));
      for(let i=0;i<10;i++){ const a=i*.63; box(kb,.03,.55,.02,HOLZ2,Math.cos(a)*.38,0,Math.sin(a)*.38).rotation.y=-a; }
      ball(kb,.18,0xd8a050,-.1,.3,0,1.4,.7,1); ball(kb,.15,LAUB2,.16,.28,.1); [-1,1].forEach(s=>strich(kb,[s*.4,.27,0],[0,.75,0],.018,SEIL));
      verschmelze(kb);
      const seil=lebt(g,3.7,0,-.2), sm=walze(seil,.025,1,SEIL,0,0,0);
      k.anim.push(t=>{ const h=1.7+Math.sin(t*.35)*.75; kb.position.y=h; const l=4.0-(h+.75); sm.scale.y=l; sm.position.y=h+.75+l/2; tr.rotation.x=-Math.sin(t*.35)*1.8; });
      k.kasten(13.4,8.4,2.2,1.6); k.verdecker(g,11.6,8.4,1.8); } },
  { x:11.5, z:-8, r:1.1, steh:[11.5,-5.9], treffer:[2.4,4.8,2.0], baue(g,k){ /* 4 Taubenschlag */
      walze(g,.17,2.7,HOLZ2,0,1.35,0); [0,1,2,3].forEach(i=>{ const a=i*Math.PI/2+.78; strich(g,[Math.cos(a)*.7,0,Math.sin(a)*.7],[0,1.1,0],.06,HOLZ3); });
      box(g,2.0,1.6,1.5,LEHM,0,3.45,0); box(g,2.2,.14,1.7,HOLZ3,0,2.65,0);
      [-1,1].forEach(s=>{ box(g,.12,1.6,.12,FACHWERK,s*.96,3.45,.76); box(g,.12,1.6,.12,FACHWERK,s*.96,3.45,-.76); }); box(g,2.0,.12,.12,FACHWERK,0,3.45,.77);
      for(let i=0;i<6;i++){ const u=(i+.5)/6; box(g,2.0*(1-u)+.02,.72/6+.02,.16,LEHM,0,4.25+u*.72,.7); box(g,2.0*(1-u)+.02,.72/6+.02,.16,LEHM,0,4.25+u*.72,-.7); }
      [-1,1].forEach(s=>{ box(g,1.48,.12,2.0,ZIEGELDACH,s*.6,4.62,0).rotation.z=-s*.62; });
      ball(g,.11,GOLD,0,5.05,0);
      [[-.5,3.0],[.5,3.0],[-.5,3.85],[.5,3.85]].forEach(([x,y])=>{ flach(walze(g,.22,.06,0x2a1a10,x,y,.76)); box(g,.6,.06,.3,HOLZ,x,y-.27,.88); });
      /* zwei Tauben sitzen auf den Brettern, eine nickt */
      [[-.5,2.76,.9,1.4],[.5,3.61,.9,1.8]].forEach(([x,y,z,d],i)=>{ const tv=taube(g,x,y,z,d,1.15); if(i) k.anim.push(t=>{ tv.g.rotation.z=-Math.max(0,Math.sin(t*2.4))*.4; }); });
      k.verdecker(g,11.5,-8,1.4); } },
  { x:-11.5, z:8, r:.9, steh:[-11.5,9.95], treffer:[1.8,1.6,1.8], baue(g){ /* 5 Sonnenuhr */
      box(g,1.5,.2,1.5,STEIN2,0,.1,0); rohr(g,.34,.46,.9,STEIN,0,.65,0,12); walze(g,.56,.14,STEIN2,0,1.15,0);
      const s=gruppe(g,0,1.3,0); s.rotation.x=-.25;
      walze(s,.9,.08,0xe8e2d0,0,0,0); flach(ring(s,.9,.035,GOLD,0,.03,0));
      for(let i=0;i<=8;i++){ const a=Math.PI+i*Math.PI/8; box(s,.035,.02,.55,0x4a4640,Math.cos(a)*.48,.05,-Math.sin(a)*.48).rotation.y=a+Math.PI/2; }
      for(let i=0;i<=8;i+=2){ const a=Math.PI+i*Math.PI/8; ball(s,.05,0x4a4640,Math.cos(a)*.8,.06,-Math.sin(a)*.8); }
      /* feiner Schattenstab: schmales dunkelgraues Dreieck */
      const dr=new THREE.Shape(); dr.moveTo(0,0); dr.lineTo(.6,0); dr.lineTo(0,.42); dr.lineTo(0,0);
      const gn=new THREE.Mesh(new THREE.ExtrudeGeometry(dr,{depth:.025,bevelEnabled:false}),mat(0x4a4a52)); gn.rotation.y=-Math.PI/2; gn.position.set(-.012,.04,-.3); gn.castShadow=true; s.add(gn); } },
  { x:B/2, z:4.0, wand:'rechts', dreh:-Math.PI/2, steh:[15.9,4.0], kasten:[.6,3.6], treffer:[3.5,2.6,.5], trefferY:1.45, baue(g){ /* 6 Gemälde der Stadt */
      box(g,3.5,2.5,.12,0x7a4a28,0,2.75,.06); MS.tafel(g,gemaeldeBild(),3.0,2.0,0,2.75,.14);
      box(g,3.6,.16,.18,GOLD,0,3.98,.1); box(g,3.6,.16,.18,GOLD,0,1.52,.1); [-1,1].forEach(s=>box(g,.16,2.62,.18,GOLD,s*1.72,2.75,.1));
      [-1,1].forEach(s=>ball(g,.1,GOLD,s*1.72,3.98,.2)); strich(g,[-1.2,4.06,.1],[0,4.7,.06],.015,SEIL); strich(g,[1.2,4.06,.1],[0,4.7,.06],.015,SEIL); ball(g,.07,EISEN,0,4.72,.06); } },
  { x:-4.5, z:10.9, r:.8, steh:[-4.5,8.9], treffer:[2.0,2.0,2.0], baue(g){ /* 7 Fernrohr auf dem Dreibein */
      [0,1,2].forEach(i=>{ const a=i*2.094+.5; strich(g,[Math.cos(a)*.7,0,Math.sin(a)*.7],[0,1.35,0],.05,HOLZ2); ball(g,.06,EISEN,Math.cos(a)*.7,.04,Math.sin(a)*.7); });
      ball(g,.12,MESSING,0,1.4,0);
      const r=gruppe(g,0,1.48,0); r.rotation.y=-.55; const tb=gruppe(r,0,0,0); tb.rotation.x=Math.PI/2-.28;
      walze(tb,.13,1.9,MESSING,0,.2,0); walze(tb,.17,.5,0x8a5a2a,0,.95,0); rohr(tb,.2,.17,.12,MESSING,0,1.22,0,16); walze(tb,.16,.02,0x9ad0f0,0,1.29,0);
      walze(tb,.08,.4,MESSING,0,-.88,0); walze(tb,.1,.08,DUNKEL,0,-1.08,0); [-.4,.1,.55].forEach(y=>walze(tb,.145,.06,DUNKEL,0,y,0)); } },
  { x:6.0, z:0, r:.75, steh:[6.0,1.9], treffer:[2.4,5.6,1.6], baue(g,k){ /* 8 Wetterfahne */
      box(g,1.2,.6,1.2,STEIN,0,.3,0); box(g,1.4,.12,1.4,STEIN2,0,.62,0); walze(g,.09,5.0,EISEN,0,3.1,0);
      [1.2,3.3].forEach(y=>walze(g,.14,.1,GOLD,0,y,0)); ball(g,.2,GOLD,0,5.75,0);
      const f=lebt(g,0,4.75,0);
      quer(walze(f,.04,2.2,EISEN,.2,0,0)); ball(f,.16,GOLD,-.9,0,0);
      box(f,1.0,.72,.05,0x3a3a44,.7,.42,0); box(f,.5,.34,.05,BANNERROT,1.45,.58,0); box(f,.5,.34,.05,BANNERROT,1.45,.18,0);
      box(f,.08,.78,.08,EISEN,.2,.4,0); ring(f,.2,.04,GOLD,.7,.42,.03);
      verschmelze(f);
      k.anim.push(t=>{ f.rotation.y=.8+Math.sin(t*.35)*.6+Math.sin(t*1.9)*.07; }); } },
  { x:-13.5, z:1.5, kasten:[3.2,1.2], steh:[-13.5,3.4], treffer:[3.4,2.4,1.4], baue(g){ /* 9 Türmerhorn auf dem Holzständer */
      const yH=x=>1.34+.95*Math.pow((x+1.5)/2.9,2), rH=x=>.045+.1*Math.pow((x+1.5)/2.9,1.8);
      [-1,1].forEach(s=>{ const x=s*.85, h=yH(x)-rH(x)-.08; [-1,1].forEach(w=>strich(g,[x,0,w*.45],[x,h,0],.06,HOLZ2)); strich(g,[x,.4,-.3],[x,.4,.3],.04,HOLZ3); box(g,.3,.12,.26,HOLZ3,x,h+.02,0); });
      strich(g,[-.85,.4,0],[.85,.4,0],.045,HOLZ3);
      const P=[]; for(let i=0;i<=10;i++){ const s=i/10, x=-1.5+2.9*s; P.push([x,yH(x),0,rH(x)]); }
      for(let i=0;i<10;i++) strich(g,[P[i][0],P[i][1],0],[P[i+1][0],P[i+1][1],0],P[i+1][3],MESSING);
      const e=P[10], tx=P[10][0]-P[9][0], ty=P[10][1]-P[9][1], bg=gruppe(g,e[0],e[1],0); bg.rotation.z=Math.atan2(ty,tx)-Math.PI/2;
      rohr(bg,.5,.15,.62,MESSING,0,.31,0,20,true); flach(ring(bg,.5,.04,GOLD,0,.62,0));
      walze(g,.05,.16,GOLD,-1.58,1.34,0).rotation.z=Math.PI/2; ball(g,.07,GOLD,-1.66,1.34,0);
      [-.6,.4].forEach(x=>{ const y=yH(x); ring(g,rH(x)+.03,.03,GOLD,x,y,0).rotation.y=Math.PI/2; });
      strich(g,[-.6,yH(-.6),.08],[.4,yH(.4),.12],.02,BANNERROT); [-.6,.4].forEach(x=>{ const y=yH(x); strich(g,[x,y,.1],[x+.05,y-.45,.14],.02,BANNERROT); ball(g,.06,BANNERROT,x+.05,y-.5,.14,1,1.4,1); }); } },
  { x:15.2, z:-2.5, r:.6, steh:[13.6,-1.2], treffer:[1.4,4.3,1.4], baue(g,k){ /* 10 Signal-Laterne der Brandwache */
      box(g,.9,.4,.9,STEIN,0,.2,0); walze(g,.13,2.8,HOLZ3,0,1.8,0); box(g,.8,.1,.8,DUNKEL,0,3.22,0);
      const GL=mat(0xffd880,{emissive:0xe09838});
      hell(box(g,.62,.85,.62,GL,0,3.7,0)); [-1,1].forEach(a=>[-1,1].forEach(b=>box(g,.07,.92,.07,DUNKEL,a*.33,3.7,b*.33)));
      [-1,1].forEach(s=>{ box(g,.7,.05,.05,DUNKEL,0,3.7,s*.33); box(g,.05,.05,.7,DUNKEL,s*.33,3.7,0); });
      box(g,.82,.08,.82,DUNKEL,0,4.17,0); rohr(g,0,.6,.5,DUNKEL,0,4.45,0,4).rotation.y=Math.PI/4; ring(g,.12,.03,DUNKEL,0,4.8,0); ball(g,.06,GOLD,0,4.72,0);
      hell(ball(g,.12,mat(0xfff0b0,{emissive:0xffb040}),0,3.6,0,1,1.6,1));
      /* Haken mit Ledereimern am Pfosten */
      [-1,1].forEach(s=>{ box(g,.5,.05,.05,EISEN,s*.3,1.95,0); rohr(g,.17,.13,.32,LEDER,s*.5,1.7,0,10); ring(g,.15,.012,HOLZ3,s*.5,1.9,0).rotation.y=Math.PI/2; });
      const sch=schein(g,'rgba(255,200,110,.8)',0,3.7,0,2.8); flacker(k,15.2,3.6,-2.5,0xffb060,1.15,13);
      k.anim.push(t=>{ const s=2.8+Math.sin(t*9)*.15+Math.sin(t*5.3)*.1; sch.scale.set(s,s,1); }); } }
];

return { titel:'Der Glockenturm', breite:B, tiefe:T, himmel:0x3a2a6a, baue, gegenstaende, verstecke };
})();

/* Schlussbild Mittelalterstadt: Stadtfest auf dem Marktplatz am Abend.
   Kopfsteinpflaster, rundherum Fachwerkhäuser mit warm leuchtenden Fenstern, Fackeln an den Hauswänden, Marktstände, Fässer, Bänke
   und ein Brunnen mit springendem Wasser. Bunte Lampions hängen an drei Leinen über dem Platz und schwingen sanft; Wimpelketten
   laufen vom Glockenturm zu den Häusern, Fahnen und Banner wehen. Hinten überragt der Glockenturm (ohne Kreuz) die Dächer,
   oben schwingt die Festglocke, goldene Klangringe gehen von ihr aus, Schwalben kreisen um den Turm.
   Auf dem Platz: zwei Gaukler jonglieren mit bunten Bällen (die Bälle fliegen wirklich von Hand zu Hand), sechs Kinder tanzen
   im Kreis, zwei Musikanten spielen Trommel und Flöte (Noten steigen auf), Gäste schauen zu.
   Vorn winken groß: die Torwächterin (Helm, Wappenrock, Schlüsselbund, ohne Waffe), die Marktfrau (Schürze, Kopftuch, Korb),
   in der Mitte jubelt die Spielfigur, dann der Schmied (Lederschürze, Bart) und die Bürgermeisterin (Mantel, Amtskette, Barett).
   Große Urkunde links über dem Platz. Abendhimmel mit Mond und Sternen, Hügel als Schattenriss, alles innerhalb von etwa 90.
   Keine Waffen, keine religiösen Zeichen, keine Schrift außer dem Wort Urkunde.
   Zeiten (Sekunden): Glocke schwingt ab 0 (voll ab etwa 2), Urkunde schwebt ab 0.3 herein, Menschen winken ab 0.6 (voll ab 1.6),
   Konfetti ab 0.8, Kinderkreis dreht sich ab 0.6, Gaukler jonglieren von Anfang an; Kamera pendelt sanft ab 4. */
FINALE3D.mittelalterstadt = function(k,kamera,figur){
  const sc=k.scene;
  if(!k.anim) k.anim=[];
  const { HOLZ, HOLZ2, HOLZ3, HELLHOLZ, LAUB, LAUB2, LAUB3, ROT, BLAU, HELLBLAU, GELB, ORANGE, CREME, WEISS, SCHWARZ, GOLD, METALL, METALL2, DUNKEL, ROSA, LILA, MINT, TUERKIS,
    EISEN, LEHM, ZIEGELDACH, SCHIEFER, SANDSTEIN, STROH, BANNERROT, BANNERBLAU, STEIN, STEIN2 } = MS;
  const BUNT=[0xff4f6e,0xffc21a,0x2fb4ff,0x3fd07a,0xb264ec,0xff8a30];
  const LAMP=[0xff5a4a,0xffb030,0xffe066,0x6ad0ff,0x8ae06a,0xe07ad8,0xff8a3a];

  /* ---------- Werkzeuge ---------- */
  const weich=x=>{ const a=Math.min(1,Math.max(0,x)); return a*a*(3-2*a); };
  const o=new THREE.Object3D(), oh=new THREE.Object3D(), FARBE=new THREE.Color(), HAND=new THREE.Vector3();
  oh.rotation.order='YXZ';
  const menge=(par,geo,m,n)=>{ const t=new THREE.InstancedMesh(geo,m,n); t.frustumCulled=false; par.add(t); return t; };
  const setze=(t,i,x,y,z,sx,sy,sz,rx,ry,rz)=>{ o.position.set(x,y,z); o.scale.set(sx,sy,sz); o.rotation.set(rx||0,ry||0,rz||0); o.updateMatrix(); t.setMatrixAt(i,o.matrix); };
  /* hängende Dinge: erst um y (Richtung der Leine), dann um die eigene x-Achse schwingen */
  const setzeH=(t,i,x,y,z,sx,sy,sz,ry,rx)=>{ oh.position.set(x,y,z); oh.scale.set(sx,sy,sz); oh.rotation.set(rx||0,ry||0,0); oh.updateMatrix(); t.setMatrixAt(i,oh.matrix); };
  const ohneSchatten=g=>g.traverse(m=>{ if(m.isMesh){ m.castShadow=false; m.receiveShadow=false; } });
  const fertig=g=>{ ohneSchatten(g); verschmelze(g); return g; };
  const stern=(g,x,y,r,farbe)=>{ g.beginPath(); for(let i=0;i<10;i++){ const a=-Math.PI/2+i*Math.PI/5, q=i%2?r*.45:r; g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q); } g.closePath(); g.fillStyle=farbe; g.fill(); };
  const hand=(f,v)=>gruppe(v>0?f.armR:f.armL,v*.16,-.62,.04);
  const still=f=>{ f.g.userData.lebendig=false; return f; };

  /* ---------- Abendhimmel, Licht, Dunst ---------- */
  const DUNST=0xd88c7c;
  sc.background=new THREE.Color(0x2a2a5a);
  sc.fog=new THREE.Fog(DUNST,46,104);
  const himmelslicht=new THREE.HemisphereLight(0xffd8c0,0x45385a,.78); sc.add(himmelslicht);
  const abend=new THREE.DirectionalLight(0xffc08a,.5); abend.position.set(-8,14,20); sc.add(abend);
  const L1=new THREE.PointLight(0xffb060,1.1,18); L1.position.set(-6,4.6,-2.5); sc.add(L1);
  const L2=new THREE.PointLight(0xffa850,1.1,18); L2.position.set(6,4.6,-3.5); sc.add(L2);
  const L3=new THREE.PointLight(0xffc070,.9,16); L3.position.set(0,4.4,4); sc.add(L3);

  /* Himmelskuppel folgt der Kamera (Halbmesser 88), darin Mond und Sterne */
  const himmel=gruppe(sc,0,0,0);
  const himmelBild=bild(4,512,g=>{ const v=g.createLinearGradient(0,0,0,512); v.addColorStop(0,'#141a46'); v.addColorStop(.24,'#262c6a'); v.addColorStop(.36,'#4a3e88'); v.addColorStop(.43,'#a8628e');
    v.addColorStop(.47,'#ec8a72'); v.addColorStop(.5,'#ffb478'); v.addColorStop(.52,'#d88c7c'); v.addColorStop(1,'#d88c7c'); g.fillStyle=v; g.fillRect(0,0,4,512); });
  const kuppel=new THREE.Mesh(new THREE.SphereGeometry(88,24,24),new THREE.MeshBasicMaterial({map:himmelBild,side:THREE.BackSide,fog:false,depthWrite:false}));
  kuppel.frustumCulled=false; kuppel.renderOrder=-2; himmel.add(kuppel);
  const mond=new THREE.Mesh(new THREE.CircleGeometry(3,32),basis(0xfff4d2,{fog:false})); mond.position.set(-30,30,-72); mond.lookAt(0,0,0); himmel.add(mond);
  [[.9,.6,.7],[-1,-.4,.5],[.3,-1.2,.4]].forEach(p=>{ const f=new THREE.Mesh(new THREE.CircleGeometry(p[2],16),basis(0xeadcb0,{fog:false})); f.position.set(p[0],p[1],.05); mond.add(f); });
  const mondSchein=schein(himmel,'rgba(255,236,190,.55)',-30,30,-72,18); mondSchein.material.fog=false;
  const NS=90, sterne=menge(himmel,new THREE.OctahedronGeometry(1,0),basis(0xfff6d8,{fog:false}),NS), sd=[];
  for(let i=0;i<NS;i++){ const e=.32+Math.pow(zufall(),.8)*1.1, a=(zufall()-.5)*3.6; sd.push({ x:Math.sin(a)*Math.cos(e)*82, y:Math.sin(e)*82, z:-Math.cos(a)*Math.cos(e)*82, g:i%8?.12+zufall()*.12:.32, p:zufall()*6.28 }); }

  /* Hügel als Schattenriss, ferne Stadtmauer mit Türmen */
  const huegel=gruppe(sc,0,0,0), huegelM=basis(0x3a2c4c,{fog:false});
  [[-42,-54,24,9],[-14,-60,22,7],[12,-58,26,10],[40,-52,22,8]].forEach(h=>{ const m=new THREE.Mesh(GEO.sph,huegelM); m.scale.set(h[2],h[3],h[2]*.45); m.position.set(h[0],-1,h[1]); huegel.add(m); });
  fertig(huegel);
  const fern=gruppe(sc,0,0,0), WMAUER=0x8a7a7c;
  box(fern,84,4.4,1.6,WMAUER,0,2.2,-31);
  for(let x=-41;x<=41;x+=2) box(fern,1,.9,1.6,WMAUER,x,4.85,-31);
  [-30,-7,22].forEach(x=>{ walze(fern,2.2,8,0x7a6a6e,x,4,-31); kegel(fern,2.8,3.4,0x6a2a2a,x,9.7,-31); });
  fertig(fern);

  /* ---------- Boden: Kopfsteinpflaster, heller Ring um den Brunnen ---------- */
  const pfl=MS.pflasterBild([150,128,112],'#4a3a30'); pfl.wrapS=pfl.wrapT=THREE.RepeatWrapping; pfl.repeat.set(38,38);
  const boden=new THREE.Mesh(new THREE.PlaneGeometry(150,150),new THREE.MeshLambertMaterial({map:pfl})); boden.rotation.x=-Math.PI/2; boden.position.set(0,0,-8); sc.add(boden);
  const BX=.3, BZ=-6.8; /* Brunnen */
  const kreisM=new THREE.Mesh(new THREE.RingGeometry(2.6,4.2,40),mat(0xb8a48c)); kreisM.rotation.x=-Math.PI/2; kreisM.position.set(BX,.012,BZ); sc.add(kreisM);

  /* ---------- Fachwerkhäuser rundherum, Fenster leuchten warm ---------- */
  const stadt=gruppe(sc,0,0,0);
  const HF=[LEHM,0xf2d6b4,0xe8c4b0,0xdfe2c8,0xf4e6c8,0xe6d0a8], DF=[ZIEGELDACH,0x8a3a26,SCHIEFER,0xb8562e];
  [6,7,5.6,6.6,5.8,6.8,6.2,7].forEach((h,i)=>MS.fachwerkhaus(stadt,-20.2+i*5.4,-13.6,5,h,HF[i%6],DF[i%4],0,true));
  [6,6.6,5.8,6.4].forEach((h,i)=>{ const z=-8.2+i*5.4; MS.fachwerkhaus(stadt,-19.6,z,5,h,HF[(i+2)%6],DF[(i+1)%4],Math.PI/2,true); MS.fachwerkhaus(stadt,19.6,z,5,h+.3,HF[(i+4)%6],DF[(i+3)%4],-Math.PI/2,true); });
  [[-19,8.4],[-13,9],[-7,8],[-1,8.8],[12,8.2],[18,9]].forEach((p,i)=>MS.fachwerkhaus(stadt,p[0],-21.5,5.4,p[1],HF[(i+3)%6],DF[i%4],0,true));
  [-6,0,6].forEach((z,i)=>{ MS.fachwerkhaus(stadt,-25.8,z,5,7.6+i*.5,HF[i%6],DF[(i+2)%4],Math.PI/2,true); MS.fachwerkhaus(stadt,25.8,z,5,8-i*.4,HF[(i+1)%6],DF[i%4],-Math.PI/2,true); });
  /* Blumenkästen und Kübel vor den Häusern */
  [[-15,-10.6],[-4,-10.6],[9.5,-10.6],[-16.6,-1],[16.6,-1],[-16.6,4.6],[16.6,4.6]].forEach((p,i)=>{ walze(stadt,.42,.6,0x9a5a34,p[0],.3,p[1]); ball(stadt,.4,LAUB,p[0],.75,p[1],1,.7,1);
    for(let j=0;j<5;j++){ const a=j*1.26+i; ball(stadt,.09,[ROT,GELB,ROSA,WEISS][(i+j)%4],p[0]+Math.cos(a)*.3,.92,p[1]+Math.sin(a)*.3); } });
  fertig(stadt);

  /* Fackeln an den Seitenhäusern */
  [[-17.55,-5,Math.PI/2],[-17.55,.4,Math.PI/2],[17.55,-5,-Math.PI/2],[17.55,.4,-Math.PI/2]].forEach(p=>MS.fackel(sc,k,p[0],2.1,p[1],p[2]));

  /* ---------- Glockenturm (ohne Kreuz): Schaft aus Quadern, Uhr, offene Glockenstube, spitzes Schieferdach ---------- */
  const TX=5.5, TZT=-18, TB=4.4, TH=10, VORN=TB/2+.03;
  const turm=gruppe(sc,TX,0,TZT);
  MS.mauer(turm,MS.steinBild(118,38,true),TB,TH,TB,0,TH/2,0);
  const tz=gruppe(turm,0,0,0);
  box(tz,TB+.4,.4,TB+.4,SANDSTEIN,0,.2,0); box(tz,TB+.24,.22,TB+.24,SANDSTEIN,0,6,0); box(tz,TB+.5,.4,TB+.5,SANDSTEIN,0,TH+.15,0);
  [[0,2.6,0],[0,4.4,1]].forEach(f=>{ box(tz,.6,1.3,.06,f[2]?mat(0xffd880,{emissive:0xc89030}):0x2a2238,f[0],f[1],VORN); ring(tz,.3,.06,SANDSTEIN,f[0],f[1]+.65,VORN,Math.PI); box(tz,.8,.1,.2,SANDSTEIN,f[0],f[1]-.7,VORN+.05); });
  /* Uhr ohne Ziffern */
  const uhr=walze(tz,1.25,.08,0xf4ecd0,0,7.9,VORN+.04); uhr.rotation.x=Math.PI/2;
  ring(tz,1.25,.09,GOLD,0,7.9,VORN+.08);
  for(let i=0;i<12;i++){ const a=i/12*Math.PI*2; box(tz,.07,i%3?.16:.3,.04,DUNKEL,Math.sin(a)*1.02,7.9+Math.cos(a)*1.02,VORN+.1).rotation.z=-a; }
  box(tz,.08,.7,.04,DUNKEL,.22,8.12,VORN+.13).rotation.z=-.6; box(tz,.1,.5,.04,DUNKEL,-.2,7.8,VORN+.13).rotation.z=-2.3; ball(tz,.08,GOLD,0,7.9,VORN+.16);
  /* Glockenstube: vier Eckpfeiler, Bögen, Brüstung, Deckplatte */
  const GY=TH+.35;
  [-1,1].forEach(v=>[-1,1].forEach(w=>box(tz,.7,3.3,.7,SANDSTEIN,v*1.85,GY+1.65,w*1.85)));
  [0,Math.PI/2,Math.PI,-Math.PI/2].forEach(d=>{ const s=gruppe(tz,0,0,0); s.rotation.y=d; ring(s,1.15,.2,SANDSTEIN,0,GY+2.3,1.95,Math.PI); box(s,3,.5,.3,SANDSTEIN,0,GY+.25,1.95); box(s,3.2,.12,.4,STEIN2,0,GY+.52,1.95); });
  box(tz,TB+.7,.45,TB+.7,SANDSTEIN,0,GY+3.5,0); box(tz,3.8,.22,.35,HOLZ3,0,GY+2.95,0);
  const dach=new THREE.Mesh(new THREE.ConeGeometry(3.55,4.6,4),mat(SCHIEFER)); dach.rotation.y=Math.PI/4; dach.position.set(0,GY+3.72+2.3,0); tz.add(dach);
  const DT=GY+3.72+4.6;
  ball(tz,.3,GOLD,0,DT+.1,0); strich(tz,[0,DT,0],[0,DT+1.5,0],.05,DUNKEL); ball(tz,.1,GOLD,0,DT+1.52,0);
  fertig(tz);
  const stubeSchein=schein(sc,'rgba(255,200,120,.5)',TX,GY+1.6,TZT+.6,5.5);
  const L4=new THREE.PointLight(0xffc070,1,9); L4.position.set(TX,GY+1.4,TZT+1.2); sc.add(L4);
  /* Festglocke (schwingt), Klöppel schwingt nach */
  const BRONZE=0xd4a446;
  const glocke=gruppe(sc,TX,GY+2.85,TZT); glocke.userData.lebendig=true;
  const gk=gruppe(glocke,0,0,0);
  strich(gk,[0,0,0],[0,-.32,0],.08,EISEN); ball(gk,.42,BRONZE,0,-.5,0,1,.62,1); rohr(gk,.42,.82,1.05,BRONZE,0,-.98,0,20); ring(gk,.82,.07,BRONZE,0,-1.5,0).rotation.x=Math.PI/2; ring(gk,.55,.04,GOLD,0,-.8,0).rotation.x=Math.PI/2;
  fertig(gk);
  const kloeppel=gruppe(glocke,0,-.55,0); { const kk=gruppe(kloeppel,0,0,0); strich(kk,[0,0,0],[0,-.85,0],.04,EISEN); ball(kk,.14,EISEN,0,-.92,0); fertig(kk); }
  /* Klangringe gehen von der Glocke aus */
  const klang=[0,1,2].map(()=>{ const m=new THREE.Mesh(new THREE.TorusGeometry(1,.05,6,40),basis(0xffe08a,{transparent:true,depthWrite:false,fog:false})); m.position.set(TX,GY+1.9,TZT+2.4); sc.add(m); return m; });

  /* ---------- Fahnen und Banner (wehen) ---------- */
  const fahnen=[];
  const fahne=(x,y,z,w,h,tex,dreh,banner)=>{ const geo=new THREE.PlaneGeometry(w,h,12,6); geo.translate(banner?0:w/2,-h/2,0);
    const m=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({map:tex,side:THREE.DoubleSide,alphaTest:.5})); m.position.set(x,y,z); m.rotation.y=dreh||0; sc.add(m);
    fahnen.push({ geo, base:Float32Array.from(geo.attributes.position.array), w, h, banner, p:fahnen.length*1.7 }); return m; };
  const fahnenBild=(a,b,c)=>bild(128,80,g=>{ g.fillStyle=a; g.fillRect(0,0,128,80); g.fillStyle=b; g.fillRect(0,26,128,28); stern(g,44,40,17,c); });
  const bannerBild=(a,c)=>bild(64,160,g=>{ g.fillStyle=a; g.beginPath(); g.moveTo(0,0); g.lineTo(64,0); g.lineTo(64,160); g.lineTo(32,126); g.lineTo(0,160); g.closePath(); g.fill();
    g.fillStyle=c; g.fillRect(0,0,64,10); g.fillRect(6,10,4,118); g.fillRect(54,10,4,118); g.beginPath(); g.arc(32,62,17,0,Math.PI*2); g.fill(); g.fillStyle=a; g.beginPath(); g.arc(32,62,9,0,Math.PI*2); g.fill(); });
  fahne(TX+.06,DT+1.45,TZT,2.1,1.25,fahnenBild('#c8302a','#f2c14e','#c8302a'),0);
  const masten=gruppe(sc,0,0,0);
  [[-14.6,4.6,0,fahnenBild('#2a4a9a','#ffffff','#f2c14e')],[14.6,4.6,Math.PI,fahnenBild('#2f8a46','#f2c14e','#2f8a46')]].forEach(p=>{
    box(masten,.7,.5,.7,SANDSTEIN,p[0],.25,p[1]); walze(masten,.08,7.6,HOLZ2,p[0],3.8,p[1]); ball(masten,.16,GOLD,p[0],7.7,p[1]);
    fahne(p[0],7.5,p[1],2.5,1.5,p[3],p[2]); });
  fertig(masten);
  fahne(-9.4,5.25,-11.05,1.2,2.5,bannerBild('#b02a2a','#f2c14e'),0,true);
  fahne(12.2,5.8,-11.05,1.2,2.6,bannerBild('#2a4a9a','#f2c14e'),0,true);

  /* ---------- Lampions an drei Leinen quer über den Platz ---------- */
  const leinen=gruppe(sc,0,0,0);
  const LEINEN=[[-17.2,6.3,-8.6,17.2,6.3,-8.6,1.5],[-17.2,6.1,-3.3,17.2,6.1,-3.3,1.7],[-17.2,5.9,1.9,17.2,5.9,1.9,1.5]];
  const NL=13, lampions=menge(sc,new THREE.SphereGeometry(1,10,8),basis(0xffffff),LEINEN.length*NL), kappen=menge(sc,GEO.cyl,mat(0x6a4a2a),LEINEN.length*NL), lp=[];
  const leinePunkt=(gl,u)=>[gl[0]+(gl[3]-gl[0])*u,gl[1]+(gl[4]-gl[1])*u-gl[6]*4*u*(1-u),gl[2]+(gl[5]-gl[2])*u];
  LEINEN.forEach((gl,gi)=>{
    for(let i=0;i<22;i++) strich(leinen,leinePunkt(gl,i/22),leinePunkt(gl,(i+1)/22),.022,DUNKEL);
    for(let i=0;i<NL;i++){ const q=leinePunkt(gl,(i+.5)/NL), n=gi*NL+i; lp.push({ q, p:zufall()*6.28, w:1.3+zufall()*.6 }); lampions.setColorAt(n,FARBE.set(LAMP[(i+gi*3)%LAMP.length])); } });
  /* Wimpelketten vom Glockenturm zu den Häusern */
  const WIMPEL=[[TX-2.1,GY+.3,TZT+2.2,-17.2,7.4,-5.6,.9],[TX+2.1,GY+.3,TZT+2.2,17.2,7.4,-5.6,.9],[TX-2.1,GY+.3,TZT+2.2,-17.2,7,4.4,1.1],[TX+2.1,GY+.3,TZT+2.2,17.2,7,4.4,1.1]];
  const wimpelGeo=new THREE.BufferGeometry(); wimpelGeo.setAttribute('position',new THREE.Float32BufferAttribute([-.5,0,0,.5,0,0,0,-1,0],3)); wimpelGeo.computeVertexNormals();
  const wd=[];
  WIMPEL.forEach(gl=>{ const lang=Math.hypot(gl[3]-gl[0],gl[4]-gl[1],gl[5]-gl[2]), n=Math.round(lang/.75), ry=-Math.atan2(gl[5]-gl[2],gl[3]-gl[0]);
    for(let i=0;i<24;i++) strich(leinen,leinePunkt(gl,i/24),leinePunkt(gl,(i+1)/24),.018,DUNKEL);
    for(let i=1;i<n;i++) wd.push({ q:leinePunkt(gl,i/n), ry, p:zufall()*6.28 }); });
  fertig(leinen);
  const wimpelM=menge(sc,wimpelGeo,basis(0xffffff,{side:THREE.DoubleSide}),wd.length);
  wd.forEach((w,i)=>wimpelM.setColorAt(i,FARBE.set(BUNT[i%BUNT.length])));

  /* ---------- Brunnen mit springendem Wasser ---------- */
  const brunnen=gruppe(sc,BX,0,BZ);
  rohr(brunnen,2.2,2.32,.8,STEIN,0,.4,0,28); ring(brunnen,2.2,.14,SANDSTEIN,0,.82,0).rotation.x=Math.PI/2;
  walze(brunnen,2.06,.06,mat(0x4a90c0,{emissive:0x10304a}),0,.7,0);
  walze(brunnen,.3,2.1,SANDSTEIN,0,1.6,0); rohr(brunnen,.95,.35,.4,STEIN,0,2.6,0,20); walze(brunnen,.86,.05,mat(0x5aa0d0,{emissive:0x10304a}),0,2.79,0);
  walze(brunnen,.12,.5,SANDSTEIN,0,3.05,0); ball(brunnen,.22,GOLD,0,3.38,0);
  fertig(brunnen);
  const ND=48, tropfen=menge(sc,new THREE.SphereGeometry(1,6,4),basis(0xc8ecff),ND);

  /* ---------- Marktstände mit gestreiften Dächern, Fässer, Bänke ---------- */
  const markt=gruppe(sc,0,0,0);
  const stand=(x,z,dreh,c1,c2,ware)=>{ const g=gruppe(markt,x,0,z); g.rotation.y=dreh;
    box(g,3,.12,1.3,HOLZ,0,.95,0); box(g,3,.85,.08,HOLZ2,0,.5,.62);
    [-1,1].forEach(v=>{ walze(g,.07,2.5,HOLZ2,v*1.45,1.25,.6); walze(g,.07,3,HOLZ2,v*1.45,1.5,-.6); });
    const d=gruppe(g,0,2.75,0); d.rotation.x=.32; for(let i=0;i<6;i++) box(d,.54,.05,1.9,i%2?c2:c1,-1.35+i*.54,0,0);
    for(let i=0;i<9;i++) ball(g,.12,i%2?c2:c1,-1.4+i*.35,2.42,.9,1,.8,.5);
    if(ware==='obst') for(let i=0;i<3;i++){ box(g,.8,.25,.8,HELLHOLZ,-1+i,1.14,0); for(let j=0;j<6;j++) ball(g,.12,[ROT,LAUB2,GELB][i],-1.2+i+(j%3)*.2,1.33,-.2+Math.floor(j/3)*.35); }
    if(ware==='brot'){ for(let i=0;i<5;i++) ball(g,.2,0xc8842a,-1.1+i*.55,1.15,.1,1.4,.7,.8); for(let i=0;i<3;i++) ring(g,.16,.05,0xa86420,-.8+i*.8,1.12,-.4).rotation.x=Math.PI/2; }
    if(ware==='kaese') for(let i=0;i<4;i++){ walze(g,.3,.18,0xf2c84a,-1.05+i*.7,1.1,.05); walze(g,.22,.14,0xe8b840,-1.05+i*.7,1.26,.05); }
    if(ware==='blumen') for(let i=0;i<4;i++){ walze(g,.2,.35,METALL2,-1.05+i*.7,1.18,0); for(let j=0;j<6;j++){ const a=j*1.05; ball(g,.09,[ROT,GELB,ROSA,LILA,WEISS][(i+j)%5],-1.05+i*.7+Math.cos(a)*.14,1.5+(j%2)*.08,Math.sin(a)*.14); } ball(g,.18,LAUB,-1.05+i*.7,1.4,0,1,.6,1); }
    return g; };
  stand(-12.6,-6.4,.75,ROT,CREME,'obst'); stand(12.9,-6.6,-.75,BLAU,CREME,'brot'); stand(-6.4,-9.6,.15,0x2f8a46,GELB,'blumen'); stand(10.6,-0.4,-1.2,ORANGE,CREME,'kaese');
  const fass=(x,z)=>{ walze(markt,.46,1,HOLZ,x,.5,z); [.18,.82].forEach(y=>ring(markt,.47,.04,EISEN,x,y,z).rotation.x=Math.PI/2); walze(markt,.4,.02,HOLZ2,x,1.01,z); };
  [[15.8,-3.6],[16.2,-2.6],[-15.9,6.4],[-16.1,-6.8],[15.8,7]].forEach(p=>fass(p[0],p[1]));
  [[-10.6,6.2,.35],[10.6,6.2,-.35]].forEach(p=>{ const g=gruppe(markt,p[0],0,p[1]); g.rotation.y=p[2]; box(g,2.4,.12,.5,HOLZ,0,.5,0); [-1,1].forEach(v=>box(g,.12,.5,.45,HOLZ2,v*1,.25,0)); });
  fertig(markt);

  /* ---------- Gäste am Rand (stehen still, zu einem Körper verschmolzen) ---------- */
  const gaeste=gruppe(sc,0,0,0);
  const GF=[0x8a4a2a,0x3a6a9a,0x6a8a3a,0xa83a4a,0x7a5a9a,0xc8964a,0x3a7a7a,0x9a6a4a];
  [[-14.2,-3.2,1,0],[-10.8,-8.8,0,1],[-2.4,-10,1,0],[2.2,-10,0,1],[8.6,-9.6,1,1],[14,-3.8,0,0],[9.4,1.8,1,1],[8.6,-5.4,0,0],[-15.2,3.4,1,1],[15.2,3.2,0,1],[-8.4,-6.2,0,0],[12.6,3.8,1,0]].forEach((p,i)=>{
    const f=still(MS.person(null,gaeste,p[0],p[1],Math.atan2(-p[0],-1.5-p[1]),{ gr:1+((i*7)%3)*.05, farbe:GF[i%GF.length], rock:!!p[2], hose:[0x4a3a2a,0x3a3a4a,0x5a4a3a][i%3], haar:[0x3a2a1a,0x8a5a2a,0xd8b060,0x1a1410,0xa0a0a0][i%5], kappe:p[2]&&i%2?[CREME,0xd84a3a,0x6a8ad0][i%3]:undefined, schuh:HOLZ3 }));
    if(p[3]){ f.armR.rotation.z=2.5; f.armL.rotation.z=-2.5; } });
  fertig(gaeste);

  /* ---------- Kinder tanzen im Kreis (zwei Gruppen hüpfen im Wechsel) ---------- */
  const KX=-4.8, KZ=-1.6, KR=1.3;
  const reigen=gruppe(sc,KX,0,KZ); reigen.userData.lebendig=true;
  const reihe=[gruppe(reigen,0,0,0),gruppe(reigen,0,0,0)];
  [[ROSA,1,0xd8b060],[GELB,0,0x3a2a1a],[HELLBLAU,1,0x8a5a2a],[LAUB2,0,0xb86a2a],[ORANGE,1,0x1a1410],[LILA,0,0xd8b060]].forEach((e,i)=>{
    const a=i/6*Math.PI*2, f=still(MS.kind(null,reihe[i%2],Math.sin(a)*KR,Math.cos(a)*KR,a+Math.PI,{ gr:.74, farbe:e[0], rock:!!e[1], haar:e[2], hose:0x3b4a6b, schuh:HOLZ3 }));
    f.armR.rotation.z=1.3; f.armL.rotation.z=-1.3; });
  reihe.forEach(fertig);

  /* ---------- Gaukler jonglieren ---------- */
  const gaukler=[];
  const narr=(x,z,dreh,c1,c2,o2)=>{ const f=MS.person(null,sc,x,z,dreh,Object.assign({ gr:1.15, farbe:c1, hose:c2, schuh:c1 },o2||{}));
    const b=gruppe(f.rumpf,0,0,0); box(b,.24,.62,.05,c2,.12,1.12,.29); ring(b,.25,.07,c2,0,1.45,0).rotation.x=Math.PI/2; [-.2,0,.2].forEach(v=>ball(b,.05,GOLD,v,1.36,.24)); fertig(b);
    const h=gruppe(f.kopf,0,0,0); ball(h,.32,c1,0,.1,0,1.03,.6,1.03);
    [-1,1].forEach(v=>{ const z2=gruppe(h,v*.18,.24,0); z2.rotation.z=-v*.95; kegel(z2,.12,.52,v<0?c1:c2,0,.24,0); ball(z2,.07,GOLD,0,.52,0); }); fertig(h);
    f.armL.rotation.x=f.armR.rotation.x=-1.15;
    gaukler.push({ f, x, z, dreh, p:gaukler.length*1.3, baelle:gaukler.length*3 }); return f; };
  narr(3.6,-1.1,-.3,0xd83a2a,0xf2c14e);
  narr(6.9,-3,-.5,0x2a6ab0,0x3fd07a,{ haar:0xb86a2a });
  const baelle=menge(sc,new THREE.SphereGeometry(1,12,9),new THREE.MeshLambertMaterial({color:0xffffff,emissive:0x40302a}),6);
  [0xff4f6e,0xffc21a,0x2fb4ff,0x3fd07a,0xb264ec,0xff8a30].forEach((c,i)=>baelle.setColorAt(i,FARBE.set(c)));

  /* ---------- Musikanten: Trommlerin und Flötenspieler, Noten steigen auf ---------- */
  const trommlerin=MS.person(null,sc,-10.6,2.4,.95,{ gr:1.1, farbe:0xb8742a, rock:true, haar:0x3a2a1a, kappe:0x2f8a46, schuh:HOLZ3 });
  { const b=gruppe(trommlerin.rumpf,0,0,0); walze(b,.34,.42,0xd84a3a,0,.98,.48); walze(b,.33,.03,CREME,0,1.2,.48); walze(b,.35,.05,GOLD,0,.77,.48);
    for(let i=0;i<6;i++){ const a=i/6*Math.PI*2; strich(b,[Math.sin(a)*.34,.8,.48+Math.cos(a)*.34],[Math.sin(a+.5)*.34,1.17,.48+Math.cos(a+.5)*.34],.012,CREME); } strich(b,[-.25,1.4,.1],[.3,.85,.4],.03,HOLZ2); fertig(b); }
  [-1,1].forEach(v=>{ const s=hand(trommlerin,v); strich(s,[0,0,0],[0,-.1,.42],.03,HELLHOLZ); ball(s,.06,CREME,0,-.1,.44); fertig(s); });
  const floete=MS.person(null,sc,-12.5,1,1.05,{ gr:1.1, farbe:0x5a6ab0, hose:0x4a3a2a, haar:0x8a5a2a, schuh:HOLZ3 });
  { const h=gruppe(floete.kopf,0,0,0); strich(h,[-.08,-.12,.3],[.62,-.22,.42],.03,HELLHOLZ); ball(h,.3,0xa83a4a,0,.16,0,1.02,.5,1.02); fertig(h); }
  floete.armR.rotation.set(-1.25,0,.75); floete.armL.rotation.set(-1.35,0,-.45);
  const noteBild=bild(64,64,g=>{ g.fillStyle='#fff2c0'; g.beginPath(); g.ellipse(22,48,11,8,-.4,0,7); g.fill(); g.fillRect(30,10,5,38); g.beginPath(); g.moveTo(35,10); g.quadraticCurveTo(52,18,48,34); g.quadraticCurveTo(46,22,35,20); g.fill(); });
  const noten=[0,1,2,3,4].map(()=>{ const s=new THREE.Sprite(new THREE.SpriteMaterial({map:noteBild,transparent:true,depthWrite:false,fog:false})); s.scale.set(.6,.6,1); sc.add(s); return s; });

  /* ---------- Schwalben kreisen um den Turm ---------- */
  const voegel=[0,1,2].map(i=>{ const v=MS.vogel(sc,TX,GY,TZT,0,0x2a2a40,0xf0e8e0); v.g.scale.setScalar(2); return v; });

  /* ---------- Vorn winken die vier Hauptfiguren ---------- */
  const GR=1.3, leute=[];
  const dazu=(f,x,z,art)=>leute.push({ f, x, z, art, p:leute.length*1.37 });
  /* Torwächterin: Helm, Wappenrock, Gürtel mit Schlüsselbund, langer Zopf (ohne Waffe) */
  const tw=MS.person(null,sc,-5,6.5,0,{ gr:GR, farbe:0x8c9098, hose:0x4a3a2a, haar:0x7a3a1a, schuh:HOLZ3 });
  { const b=gruppe(tw.rumpf,0,0,0); box(b,.44,.66,.06,BANNERBLAU,0,1.12,.29); box(b,.44,.12,.07,GELB,0,1.2,.31); box(b,.12,.4,.07,GELB,0,1.04,.31);
    ring(b,.3,.05,HOLZ3,0,.9,0).rotation.x=Math.PI/2; ring(b,.1,.025,GOLD,.31,.78,.1); box(b,.04,.22,.03,GOLD,.29,.62,.14); box(b,.04,.18,.03,GOLD,.35,.64,.1); fertig(b);
    const h=gruppe(tw.kopf,0,0,0); ball(h,.335,METALL,0,.1,0,1.02,.72,1.02); ring(h,.37,.05,METALL2,0,.04,0).rotation.x=Math.PI/2; ball(h,.07,GOLD,0,.38,0);
    for(let i=0;i<4;i++) ball(h,.1-i*.012,0x7a3a1a,0,-.22-i*.15,-.3-i*.02); fertig(h); }
  dazu(tw,-5,6.5,'eins');
  /* Marktfrau: Kopftuch, weiße Schürze, Korb mit Äpfeln */
  const mf=MS.person(null,sc,-2.5,7,0,{ gr:GR, farbe:0x3a8a4a, rock:true, haar:0xb86a2a, kappe:0xd84a3a, schuh:HOLZ3 });
  { const b=gruppe(mf.rumpf,0,0,0); const s=box(b,.5,.66,.03,WEISS,0,.62,.4); s.rotation.x=-.26; box(b,.3,.26,.03,WEISS,0,1.18,.27); fertig(b);
    const h=gruppe(mf.kopf,0,0,0); [[.12,.25],[-.15,.28],[.02,.33],[-.05,.2]].forEach(p=>ball(h,.04,WEISS,p[0],p[1],.22)); fertig(h);
    const kb=gruppe(hand(mf,-1),0,-.2,.12); rohr(kb,.28,.2,.26,STROH,0,0,0,14); ring(kb,.24,.025,HOLZ,0,.13,0,Math.PI);
    [[ROT,.1,.05],[LAUB2,-.1,.06],[ROT,0,-.1],[GELB,-.06,-.02],[ROT,.12,-.08]].forEach(a=>ball(kb,.09,a[0],a[1],.16,a[2])); fertig(kb); }
  mf.armL.rotation.set(-.5,0,-.2);
  dazu(mf,-2.5,7,'korb');
  /* Schmied: kräftig, Lederschürze, Bart */
  const LEDER=0x5a3a20;
  const sm=MS.person(null,sc,2.5,7,0,{ gr:GR*1.07, farbe:0xd8b888, hose:0x3a3028, haar:0x2a1a10, schuh:HOLZ3 });
  sm.rumpf.scale.x=1.1;
  { const b=gruppe(sm.rumpf,0,0,0); const s=box(b,.58,.95,.05,LEDER,0,.92,.34); s.rotation.x=-.06; box(b,.4,.42,.05,LEDER,0,1.32,.27);
    [-1,1].forEach(v=>strich(b,[v*.17,1.52,.25],[v*.2,1.55,-.15],.025,LEDER)); box(b,.2,.16,.03,0x4a2a14,.12,.85,.38); fertig(b);
    const h=gruppe(sm.kopf,0,0,0); ball(h,.21,0x2a1a10,0,-.17,.15,1.1,.95,.8); ball(h,.06,0x2a1a10,0,-.08,.29,2,.5,.6); fertig(h); }
  dazu(sm,2.5,7,'beide');
  /* Bürgermeisterin: Mantel mit Pelzkragen, goldene Amtskette mit Anhänger, Barett mit Feder */
  const bm=MS.person(null,sc,5,6.5,0,{ gr:GR, farbe:0x6a2a7a, rock:true, haar:0x8a5a3a, schuh:HOLZ3 });
  { const b=gruppe(bm.rumpf,0,0,0);
    const mantel=new THREE.Mesh(new THREE.CylinderGeometry(.34,.64,1.38,18,1,true,.55,Math.PI*2-1.1),mat(0xb02a3a,{side:THREE.DoubleSide})); mantel.position.set(0,.74,-.03); b.add(mantel);
    ring(b,.3,.09,WEISS,0,1.46,0).rotation.x=Math.PI/2; [0,1.3,2.6,3.9,5.2].forEach(a=>ball(b,.03,SCHWARZ,Math.cos(a)*.33,1.5,Math.sin(a)*.33));
    const kette=ring(b,.27,.045,GOLD,0,1.4,.07); kette.rotation.x=Math.PI/2-.55;
    const anh=walze(b,.15,.05,GOLD,0,1.16,.31); anh.rotation.x=Math.PI/2-.15; ball(b,.06,ROT,0,1.16,.35); fertig(b);
    const h=gruppe(bm.kopf,0,0,0); const br=walze(h,.36,.09,0x2a1a3a,0,.26,0); br.rotation.z=.12; ball(h,.24,0x2a1a3a,0,.32,0,1,.42,1);
    const fe=ball(h,.06,WEISS,.26,.46,-.04,1,3.2,1); fe.rotation.z=-.6; fertig(h); }
  dazu(bm,5,6.5,'eins');

  /* ---------- Spielfigur jubelt vorn in der Mitte ---------- */
  const u=figur.userData, FS=1.42, FX=0, FZ=7.7;
  figur.position.set(FX,0,FZ); figur.scale.set(FS,FS,FS); sc.add(figur);
  figur.traverse(m=>{ if(m.isMesh) m.castShadow=false; });

  /* ---------- Urkunde mit Stadtwappen (Tor und Glocke), schwebt links über dem Platz ---------- */
  const UX=-4.3, UZ=-5, UY=9.4, UB=5, UH=3.5;
  const blatt=bild(820,570,g=>{ g.fillStyle='#fdf6e0'; g.fillRect(0,0,820,570);
    g.strokeStyle='#c8961e'; g.lineWidth=18; g.strokeRect(20,20,780,530); g.lineWidth=5; g.strokeRect(46,46,728,478);
    [[74,76],[746,76],[74,494],[746,494]].forEach(p=>stern(g,p[0],p[1],24,'#b02a2a'));
    g.fillStyle='#7a1a1a'; g.textAlign='center'; g.textBaseline='middle'; g.font='700 124px Andika, Arial, sans-serif'; g.fillText('Urkunde',410,144);
    g.fillStyle='#2a4a9a'; g.beginPath(); g.moveTo(300,236); g.lineTo(520,236); g.lineTo(520,370); g.quadraticCurveTo(520,450,410,486); g.quadraticCurveTo(300,450,300,370); g.closePath(); g.fill();
    g.lineWidth=11; g.strokeStyle='#e0b030'; g.stroke();
    g.fillStyle='#f4e8c8'; g.fillRect(338,300,144,120); [338,372,414,448].forEach(x=>g.fillRect(x,286,22,16)); g.fillRect(326,268,40,152); g.fillRect(454,268,40,152);
    [326,346,454,474].forEach(x=>g.fillRect(x,256,14,14));
    g.fillStyle='#2a4a9a'; g.beginPath(); g.moveTo(382,420); g.lineTo(382,372); g.arc(410,372,28,Math.PI,0); g.lineTo(438,420); g.closePath(); g.fill();
    g.fillStyle='#e0b030'; g.beginPath(); g.moveTo(392,402); g.lineTo(428,402); g.bezierCurveTo(422,396,424,368,418,362); g.quadraticCurveTo(410,354,402,362); g.bezierCurveTo(396,368,398,396,392,402); g.fill();
    g.beginPath(); g.arc(410,407,5,0,Math.PI*2); g.fill();
    g.fillStyle='#b8a47a'; [[96,300],[96,360],[96,420],[564,300],[564,360],[564,420]].forEach(p=>g.fillRect(p[0],p[1],160,9)); });
  const urkunde=gruppe(sc,UX,UY,UZ); urkunde.userData.lebendig=true;
  box(urkunde,UB+.3,UH+.3,.1,GOLD,0,0,-.08);
  [-1,1].forEach(v=>[-1,1].forEach(w=>ball(urkunde,.15,GOLD,v*(UB/2+.12),w*(UH/2+.12),-.04)));
  ohneSchatten(urkunde);
  const seite=new THREE.Mesh(new THREE.PlaneGeometry(UB,UH),basis(0xffffff,{map:blatt,fog:false})); seite.position.z=.01; urkunde.add(seite);
  const glanz=schein(sc,'rgba(255,226,140,.5)',UX,UY,UZ-.5,7);
  const funkel=[[-2.85,1.7],[2.9,1.4],[-3,-.8],[2.95,-1.2],[-1.5,2],[1.7,1.98]].map(p=>schein(urkunde,'rgba(255,245,190,.95)',p[0],p[1],.15,.6));

  /* ---------- Konfetti ---------- */
  const NK=200, konfetti=menge(sc,new THREE.PlaneGeometry(1,1),basis(0xffffff,{side:THREE.DoubleSide}),NK), kd=[];
  for(let i=0;i<NK;i++){ kd.push({ x:-13+zufall()*26, z:-9+zufall()*17, v:.8+zufall()*.9, ab:zufall()*3.5, p:zufall()*7 }); konfetti.setColorAt(i,FARBE.set(BUNT[i%BUNT.length])); }

  /* ---------- Kamera: alle winkenden Figuren groß im Bild. Hoch- und normales Querformat: dazu Turmspitze und Urkunde über dem Platz.
     Sehr breite Streifen (Seitenverhältnis über 2): Turm nur bis zur Glockenstube, Urkunde schwebt links neben den Figuren ---------- */
  const UBREIT=[-9,7,-1];
  const NEIG=.1, CN=Math.cos(NEIG), SN=Math.sin(NEIG), ZIELZ=-2.5;
  const WICHTIG=[[-5.8,0,6.9],[5.8,0,6.9],[-5.7,3.9,6.5],[5.7,3.9,6.5],[0,0,8.4],[0,3.5,7.7],[-2.9,3.6,7.1],[2.9,3.7,7.1],
    [UX-2.75,UY+1.95,UZ,1],[UX+2.75,UY+1.95,UZ,1],[UX-2.75,UY-1.95,UZ,1],[TX,DT+1.6,TZT,1],[TX+2.2,DT+1.45,TZT,1],[TX-2.4,GY,TZT,1],[TX,GY+3,TZT,2],
    [UBREIT[0]-2.75,UBREIT[1]+1.95,UBREIT[2],2],[UBREIT[0]+2.75,UBREIT[1]+1.95,UBREIT[2],2],[UBREIT[0]-2.75,UBREIT[1]-1.95,UBREIT[2],2],[UBREIT[0]+2.75,UBREIT[1]-1.95,UBREIT[2],2]];
  /* viertes Feld: 1 = nur bis Seitenverhältnis 2, 2 = nur darüber */
  const abstand=(a,tn,zy)=>WICHTIG.filter(p=>!(p[3]===1&&a>2)&&!(p[3]===2&&a<=2)).reduce((m,p)=>{ const Y=p[1]-zy, Z=p[2]-ZIELZ, naeher=Y*SN+Z*CN, h=Math.abs(Y*CN-Z*SN);
    return Math.max(m,(Math.abs(p[0])+.3)/(.97*tn*a)+naeher,h/(.94*tn)+naeher); },12);
  let t0=null, aAlt=0, dAlt=0, yAlt=6, uy=UY;

  const schritt=(zeit,dt)=>{
    if(t0===null) t0=zeit; const t=zeit-t0; dt=dt||.016;
    k.anim.forEach(fn=>fn(t,dt));
    const a=kamera.aspect||1.55, tn=Math.tan((a<1.1?30:25)*Math.PI/180);
    if(a!==aAlt){ aAlt=a; dAlt=1e9; const breit=a>2; uy=breit?UBREIT[1]:UY; urkunde.position.x=glanz.position.x=breit?UBREIT[0]:UX; urkunde.position.z=breit?UBREIT[2]:UZ; glanz.position.z=urkunde.position.z-.5;
      for(let zy=1;zy<=10;zy+=.25){ const d=abstand(a,tn,zy); if(d<dAlt){ dAlt=d; yAlt=zy; } } }
    const d=dAlt, ZIELY=yAlt, wippen=Math.sin(t*.22)*.25*weich((t-4)/4);
    kamera.position.set(wippen,ZIELY+d*SN,ZIELZ+d*CN); kamera.lookAt(0,ZIELY,ZIELZ);
    const c=kamera.position;
    himmel.position.set(c.x,0,c.z);
    const fest=weich((t-.6)/1), an=weich(t/2);

    /* Sterne funkeln */
    sd.forEach((s,i)=>{ const g=s.g*(.6+.4*Math.sin(t*2.2+s.p)); setze(sterne,i,s.x,s.y,s.z,g,g,g,0,t*.3+s.p,0); });
    sterne.instanceMatrix.needsUpdate=true;

    /* Glocke schwingt, Klöppel schwingt nach, Klangringe */
    const sw=Math.sin(t*2.1)*.6*an;
    glocke.rotation.x=sw; kloeppel.rotation.x=Math.sin(t*2.1-.8)*.4*an-sw*.3;
    stubeSchein.scale.setScalar(5.5+Math.abs(Math.sin(t*2.1))*1.2*an);
    klang.forEach((r,i)=>{ const q=((t*.48+i/3)%1), g=1+q*4.2; r.scale.set(g,g,1); r.material.opacity=(1-q)*.75*an; });

    /* Fahnen und Banner wehen */
    fahnen.forEach(f=>{ const A=f.geo.attributes.position.array, B=f.base;
      for(let i=0;i<A.length;i+=3){
        if(f.banner){ const q=-B[i+1]/f.h; A[i+2]=B[i+2]+Math.sin(q*3-t*2.2+f.p)*.14*q; A[i]=B[i]+Math.sin(t*1.3+f.p)*.06*q; }
        else { const q=B[i]/f.w; A[i+2]=Math.sin(q*5-t*5.5+f.p)*.24*q+Math.sin(t*2.3+f.p)*.06*q; A[i+1]=B[i+1]-q*q*.12; } }
      f.geo.attributes.position.needsUpdate=true; f.geo.computeVertexNormals(); });

    /* Lampions schwingen sanft an ihren Leinen */
    lp.forEach((l,i)=>{ const w=Math.sin(t*l.w+l.p)*.28, q=l.q, cy=Math.cos(w), sz=Math.sin(w);
      setzeH(lampions,i,q[0],q[1]-.62*cy,q[2]+.62*sz,.3,.38,.3,0,w); setzeH(kappen,i,q[0],q[1]-.25*cy,q[2]+.25*sz,.17,.09,.17,0,w); });
    lampions.instanceMatrix.needsUpdate=true; kappen.instanceMatrix.needsUpdate=true; if(lampions.instanceColor) lampions.instanceColor.needsUpdate=true;
    /* Wimpel flattern */
    wd.forEach((w,i)=>setzeH(wimpelM,i,w.q[0],w.q[1]-.02,w.q[2],.42,.55,.42,w.ry,Math.sin(t*3+w.p)*.35));
    wimpelM.instanceMatrix.needsUpdate=true; if(wimpelM.instanceColor) wimpelM.instanceColor.needsUpdate=true;
    L1.intensity=1.1+Math.sin(t*3.1)*.06; L2.intensity=1.1+Math.sin(t*2.7+1)*.06;

    /* Brunnen: acht Wasserbögen */
    for(let i=0;i<ND;i++){ const j=i%8, s=((t*.8+Math.floor(i/8)/6)%1), wa=j/8*Math.PI*2, r=.9+.8*s, y=2.8+.9*s-3*s*s;
      setze(tropfen,i,BX+Math.cos(wa)*r,y,BZ+Math.sin(wa)*r,.07,.1,.07); }
    tropfen.instanceMatrix.needsUpdate=true;

    /* Kinder tanzen im Kreis und hüpfen im Wechsel */
    reigen.rotation.y=t*.9*fest;
    reihe[0].position.y=Math.abs(Math.sin(t*4.5))*.14*fest; reihe[1].position.y=Math.abs(Math.cos(t*4.5))*.14*fest;

    /* Gaukler: Hände wippen, je drei Bälle fliegen von Hand zu Hand */
    gaukler.forEach((gk,n)=>{ const f=gk.f, tk=.62;
      f.g.rotation.y=gk.dreh+Math.sin(t*.7+gk.p)*.12; f.g.position.y=Math.abs(Math.sin(t*Math.PI/tk+gk.p))*.04;
      f.armL.rotation.x=-1.15+Math.sin(t*Math.PI/tk*2+gk.p)*.18; f.armR.rotation.x=-1.15-Math.sin(t*Math.PI/tk*2+gk.p)*.18;
      f.kopf.rotation.x=-.25; f.g.updateMatrixWorld(true);
      const hL=f.armL.localToWorld(HAND.set(-.16,-.62,.1)).clone(), hR=f.armR.localToWorld(HAND.set(.16,-.62,.1)).clone();
      for(let i=0;i<3;i++){ let s=(t/tk+i*2/3+gk.p)%2, A=hL, B=hR; if(s>=1){ s-=1; A=hR; B=hL; }
        const x=A.x+(B.x-A.x)*s, y=A.y+(B.y-A.y)*s+4*1.9*s*(1-s)+.12, z=A.z+(B.z-A.z)*s+Math.sin(s*Math.PI)*.15;
        setze(baelle,n*3+i,x,y,z,.14,.14,.14); } });
    baelle.instanceMatrix.needsUpdate=true; if(baelle.instanceColor) baelle.instanceColor.needsUpdate=true;

    /* Musikanten */
    trommlerin.armR.rotation.x=-.95+Math.max(0,Math.sin(t*9))*.35; trommlerin.armL.rotation.x=-.95+Math.max(0,Math.sin(t*9+Math.PI))*.35;
    trommlerin.g.position.y=Math.abs(Math.sin(t*4.5))*.05; trommlerin.kopf.rotation.y=Math.sin(t*1.1)*.25;
    floete.g.rotation.y=1.05+Math.sin(t*1.3)*.12; floete.kopf.rotation.z=Math.sin(t*2.2)*.06; floete.rumpf.rotation.z=Math.sin(t*1.1)*.04;
    noten.forEach((s,i)=>{ const q=((t*.32+i/5)%1); s.position.set(-11.6+q*2.2+Math.sin(t*2+i)*.3,3+q*4,1.8+q*1.5); s.material.opacity=Math.sin(q*Math.PI)*.95; const g=.45+q*.3; s.scale.set(g,g,1); });

    /* Schwalben kreisen um den Turm */
    voegel.forEach((v,i)=>{ const w=t*.7+i*2.1, rx=5+i*.8, x=TX+Math.cos(w)*rx, z=TZT+1+Math.sin(w)*rx*.7, y=GY+2+Math.sin(w*1.6+i)*1.3, dx=-Math.sin(w)*rx, dz=Math.cos(w)*rx*.7;
      v.g.position.set(x,y,z); v.g.rotation.y=Math.atan2(-dz,dx); const s=Math.sin(t*13+i*2)*.9; v.fluegel[0].rotation.x=s; v.fluegel[1].rotation.x=-s; });

    /* Urkunde schwebt von oben herein und pendelt sanft */
    const da=weich((t-.3)/1.3), gr=.15+.85*da;
    urkunde.position.y=uy+(1-da)*2.4+Math.sin(t*1.3)*.09*da;
    urkunde.scale.set(gr,gr,gr); urkunde.rotation.y=.12+Math.sin(t*.7)*.08; urkunde.rotation.z=Math.sin(t*.9)*.015;
    glanz.position.y=urkunde.position.y; const gg=(7.4+Math.sin(t*2)*.5)*da; glanz.scale.set(gg,gg,1);
    funkel.forEach((f,i)=>{ const s=Math.max(0,Math.sin(t*3.2+i*2.1))*.75*da; f.scale.set(s,s,1); });

    /* Spielfigur jubelt */
    figur.rotation.y=Math.atan2(c.x-FX,c.z-FZ)+Math.sin(t*1.2)*.25*fest;
    u.armR.rotation.z=.18+fest*(2.45+Math.sin(t*8)*.25-.18);
    u.armL.rotation.z=-.18+fest*(-2.45-Math.sin(t*8+1.4)*.25+.18);
    u.koerper.position.y=Math.abs(Math.sin(t*4.4))*.22*fest; u.koerper.rotation.z=Math.sin(t*2.2)*.05*fest;

    /* Hauptfiguren winken und hüpfen */
    leute.forEach((e,i)=>{ const f=e.f, vorn=Math.atan2(c.x-e.x,c.z-e.z);
      f.g.rotation.y=vorn+Math.sin(t*.8+e.p)*.14;
      f.kopf.rotation.y=Math.sin(t*.9+e.p)*.2;
      f.g.position.y=Math.abs(Math.sin(t*(3.4+(i%3)*.5)+e.p))*.12*fest;
      f.rumpf.rotation.z=Math.sin(t*3+e.p)*.05*fest;
      f.armR.rotation.z=fest*(2.35+Math.sin(t*6.4+e.p)*.42);
      if(e.art==='beide') f.armL.rotation.z=-fest*(2.35+Math.sin(t*6+e.p)*.4);
      else if(e.art==='eins') f.armL.rotation.z=-.08-.12*fest*(1+Math.sin(t*3+e.p)); });

    /* Konfetti fällt */
    kd.forEach((f,i)=>{ const q=t-.8-f.ab;
      if(q<0){ setze(konfetti,i,0,-50,0,0,0,0); return; }
      const y=13-(q*f.v)%12.97, g=Math.min(1,(y-.03)*3);
      setze(konfetti,i,f.x+Math.sin(t*1.7+f.p)*.2,y,f.z,.13*g,.085*g,.13*g,t*3+f.p,t*2+f.p,f.p); });
    konfetti.instanceMatrix.needsUpdate=true; if(konfetti.instanceColor) konfetti.instanceColor.needsUpdate=true;
    himmelslicht.intensity=.78+.04*fest;
  };
  schritt(0,.016); t0=null;
  return schritt;
};

