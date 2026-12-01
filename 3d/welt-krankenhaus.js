document.body.insertAdjacentHTML('beforeend',"<svg width=\"0\" height=\"0\" style=\"position:absolute\" aria-hidden=\"true\">\n<defs>\n<symbol id=\"sym-khherz\" viewBox=\"-20 -20 40 40\"><path fill=\"currentColor\" d=\"M0 17C-26 0 -20 -19 -7 -16Q-2 -15 0 -9Q2 -15 7 -16C20 -19 26 0 0 17Z\"/></symbol>\n<symbol id=\"sym-khteddy\" viewBox=\"-20 -20 40 40\"><circle cx=\"-11\" cy=\"-12\" r=\"7\" fill=\"currentColor\"/><circle cx=\"11\" cy=\"-12\" r=\"7\" fill=\"currentColor\"/><circle cx=\"0\" cy=\"2\" r=\"15\" fill=\"currentColor\"/><ellipse cx=\"0\" cy=\"8\" rx=\"7\" ry=\"5\" fill=\"#fff\" opacity=\".7\"/><circle cx=\"-5\" cy=\"-2\" r=\"2.2\" fill=\"#fff\"/><circle cx=\"5\" cy=\"-2\" r=\"2.2\" fill=\"#fff\"/></symbol>\n<symbol id=\"sym-khstetho\" viewBox=\"-20 -20 40 40\"><path d=\"M-11 -17V-4Q-11 8 0 8Q11 8 11 -4V-17M0 8V12Q0 18 7 18H9\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><circle cx=\"13\" cy=\"15\" r=\"6\" fill=\"currentColor\"/><circle cx=\"-11\" cy=\"-17\" r=\"3\" fill=\"currentColor\"/><circle cx=\"11\" cy=\"-17\" r=\"3\" fill=\"currentColor\"/></symbol>\n<symbol id=\"sym-khthermo\" viewBox=\"-20 -20 40 40\"><rect x=\"-5\" y=\"-19\" width=\"10\" height=\"28\" rx=\"5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\"/><circle cx=\"0\" cy=\"12\" r=\"8\" fill=\"currentColor\"/><rect x=\"-2\" y=\"-6\" width=\"4\" height=\"16\" fill=\"currentColor\"/><path d=\"M8 -14H13M8 -7H13M8 0H13\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linecap=\"round\"/></symbol>\n<symbol id=\"sym-khheli\" viewBox=\"-20 -20 40 40\"><ellipse cx=\"3\" cy=\"0\" rx=\"13\" ry=\"9\" fill=\"currentColor\"/><path d=\"M-9 -2H-19V3H-9Z\" fill=\"currentColor\"/><path d=\"M-15 -14H19M3 -9V-14M-7 15H15M-2 8V15M10 8V15M-19 -6V4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\"/></symbol>\n</defs>\n</svg>");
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
const gr='#3a4450',bl='#3a8ad8',hb='#bfe4fa',gn='#3aa86a',rt='#e8504a',gb='#f2c14e',og='#f28a1a',pk='#f4a6c0',li='#a88ae0',tb='#b8844a',chrom='#c8ccd4',mg='#5a6070',bunt=[rt,bl,gn,gb,li,og];
const ted=(x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s})">${C(-10,-27,6,c,'#5a3a1a',2)}${C(10,-27,6,c,'#5a3a1a',2)}${E(0,4,15,16,c,'#5a3a1a',2)}${C(0,-16,13,c,'#5a3a1a',2)}${E(0,-11,6,4.5,'#f4dcb0')}${C(-4,-19,1.8,'#2a1a0a')}${C(4,-19,1.8,'#2a1a0a')}${C(0,-12,1.6,'#2a1a0a')}${E(0,6,8,9,'#f4dcb0')}</g>`;
const hase=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})">${E(-7,-30,5,15,'#fff','#aaa',2)}${E(7,-30,5,15,'#fff','#aaa',2)}${C(0,-8,15,'#fff','#aaa',2)}${C(-5,-10,2,gr)}${C(5,-10,2,gr)}${E(0,-4,3,2,pk)}</g>`;
const stern=(x,y,r,c)=>P(`M${x} ${y-r}L${x+r*.3} ${y-r*.3}L${x+r} ${y-r*.2}L${x+r*.45} ${y+r*.25}L${x+r*.6} ${y+r}L${x} ${y+r*.6}L${x-r*.6} ${y+r}L${x-r*.45} ${y+r*.25}L${x-r} ${y-r*.2}L${x-r*.3} ${y-r*.3}Z`,c,'#c89010',1.5);
const kn=(x,y,l,r)=>[[-l,-r*.6],[-l,r*.6],[l,-r*.6],[l,r*.6]].map(([a,b])=>C(x+a,y+b,r*.7,'#fff8e8','#8a7a5a',2)).join('')+L(`M${x-l} ${y}H${x+l}`,'#fff8e8',r);
const defs=(b1,b2,l)=>`<defs>
 <linearGradient id="boden" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${b1}"/><stop offset="1" stop-color="${b2}"/></linearGradient>
 <radialGradient id="licht"><stop offset="0" stop-color="${l}" stop-opacity=".5"/><stop offset="1" stop-color="${l}" stop-opacity="0"/></radialGradient>
 <radialGradient id="vig" cx=".5" cy=".45" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".6"/></radialGradient>
</defs>`;
const gitter=(ys,sp,f,c,k)=>{let d='';for(const y of ys)d+=`M0 ${y}H1600`;for(let x=-400;x<2000;x+=sp)d+=`M${800+(x-800)*f} 470L${x} 780`;return L(d,c,k);};
function boden(m){let d='';const g='<polygon points="0,470 1600,470 1600,780 0,780" fill="url(#boden)"/>';
if(m==0){for(let k=0;k<6;k++)d+=E(k*290+130,560+(k*71)%160,100,10,'rgba(255,255,255,.4)');return g+gitter([500,540,590,650,720],160,.55,'rgba(150,140,120,.35)',2)+d;}
if(m==1){for(let k=0;k<5;k++)d+=E(560+k*60,560+k*34,7,10,'rgba(255,255,255,.22)')+E(590+k*60,550+k*34,7,10,'rgba(255,255,255,.22)');return g+gitter([510,560,620,700],200,.5,'rgba(190,220,255,.18)',2)+d;}
if(m==2){for(const y of[490,512,538,568,602,640,684,732])d+=`M0 ${y}H1600`;return g+L(d,'rgba(160,110,50,.35)',2)+E(420,640,280,60,'rgba(168,138,224,.3)')+E(1220,660,300,70,'rgba(242,193,78,.35)');}
if(m==3){const ys=[470,500,540,590,650,720,780],q=(x,y)=>(800+(x-800)*(.6+.4*(y-470)/310)).toFixed(1);for(let r=0;r<6;r++)for(let c=0;c<17;c++){if((r+c)%2)continue;const a=-400+c*140,b=a+140,y1=ys[r],y2=ys[r+1];d+=`<polygon points="${q(a,y1)},${y1} ${q(b,y1)},${y1} ${q(b,y2)},${y2} ${q(a,y2)},${y2}" fill="rgba(90,110,130,.18)"/>`;}return g+d;}
return g+gitter([560,680],400,.5,'rgba(0,0,0,.15)',3)+E(700,620,330,110,'none',gb,10)+L('M640 570V670M760 570V670M640 620H760','#fff',16)+L('M0 486H1600','#f2c14e',6);}
const pflanze=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})">${P('M-40 0L-48 -70H48L40 0Z','#e8e0d0','#8a7a6a',3)}${R(-52,-78,104,12,'#d8ccb8','#8a7a6a',2)}${[[-50,-190],[-20,-230],[20,-220],[50,-180],[0,-160],[-60,-130],[60,-140]].map(([a,b])=>P(`M0 -78Q${a*.3} ${(b-78)/2} ${a} ${b}Q${a*.9} ${b+50} 0 -78Z`,'#4aa84a','#2a6a2a',2)).join('')}</g>`;
const infotafel=()=>`${R(-90,-66,180,132,'#fff','#2a7ab0',4)}${R(-90,-66,180,26,'#2a7ab0')}${X(0,-46,'INFO','20','#fff')}${[[-14,rt],[14,gn],[42,bl]].map(([y,c])=>C(-66,y-6,9,c)+L(`M-48 ${y-6}H34`,'#8a96a0',5)+P(`M50 ${y-14}L68 ${y-6}L50 ${y+2}Z`,c)).join('')}`;
const wanduhr=()=>`${C(0,0,54,'#fff',gn,9)}${[...Array(12)].map((_,k)=>{const a=k*Math.PI/6,s=Math.sin(a),c=Math.cos(a);return L(`M${(s*34).toFixed(1)} ${(c*34).toFixed(1)}L${(s*41).toFixed(1)} ${(c*41).toFixed(1)}`,gr,k%3?2:4);}).join('')}${L('M0 0V-30M0 0L20 10',gr,5)}${C(0,0,4,rt)}`;
const tresen=()=>`${sch(140)}${R(-140,-110,280,110,'#e8f4ee','#5a8a7a',4)}${R(-150,-122,300,16,'#8ac8b0','#4a7a6a',3)}${R(-140,-70,280,8,gn)}${U('khherz',-20,-60,40,rt)}${R(60,-190,64,46,'#2a3440','#8a96a0',3)}${R(66,-184,52,34,'#9ad8f0')}${L('M92 -144V-122','#8a96a0',6)}${P('M-116 -122Q-116 -146 -100 -146Q-84 -146 -84 -122Z',gb,'#8a6a10',2)}${C(-100,-150,4,'#8a6a10')}${R(-40,-150,20,28,hb,'#5a8ab0',2)}${C(-30,-160,10,pk)}${C(-22,-170,7,gb)}`;
const wartestuehle=()=>`${sch(120)}${[[-80,bl],[0,gn],[80,og]].map(([x,c])=>R(x-32,-118,64,56,c,gr,2)+R(x-34,-64,68,14,c,gr,2)+L(`M${x-28} -50V0M${x+28} -50V0`,gr,4)).join('')}${ted(0,-84,1,tb)}`;
const zimmerpflanze=()=>`${sch(60)}${pflanze(0,0,1)}`;
const haendeplakat=()=>`${R(-84,-66,168,132,'#eaf8ff',bl,4)}${P('M-40 50V-6Q-40 -16 -30 -16V-40Q-30 -48 -24 -48Q-18 -48 -18 -40V-20H-14V-46Q-14 -54 -8 -54Q-2 -54 -2 -46V-20H2V-40Q2 -48 8 -48Q14 -48 14 -40V0L24 -12Q32 -18 36 -10L20 24Q10 50 -20 50Z','#f4c8a0','#a0704a',2)}${[[44,-40,10],[60,-14,7],[34,-58,6],[-62,-40,8],[-58,20,11],[56,30,9]].map(([x,y,r])=>C(x,y,r,'rgba(255,255,255,.8)','#7ab8e8',2)).join('')}`;
const spielkiste=()=>`${sch(80)}${R(-74,-70,148,70,gb,'#9a7010',3)}${R(-74,-70,148,14,'#e8a020')}${C(-40,-86,22,rt,'#8a2a1a',2)}${L('M-62 -86H-18','#fff',4)}${R(-8,-108,30,30,bl,gr,2)}${X(7,-86,'A','20','#fff')}${R(26,-96,26,26,gn,gr,2)}${ted(50,-120,.9,tb)}`;
const wasserspender=()=>`${sch(50)}${R(-34,-150,68,150,'#f4f6f8','#8a96a0',3)}${P('M-26 -150V-210Q-26 -226 -10 -226H10Q26 -226 26 -210V-150Z','rgba(120,190,250,.7)','#3a7ab0',3)}${R(-8,-236,16,12,'#3a7ab0')}${R(-12,-110,24,20,'#3a4a5a')}${R(-6,-90,4,10,bl)}${R(4,-90,4,10,rt)}${R(-24,-60,48,6,'#8a96a0')}${[46,58].map((x,k)=>P(`M${x-8} ${-80-k*12}H${x+8}L${x+5} ${-60-k*12}H${x-5}Z`,'#fff','#8a96a0',1.5)).join('')}`;
const leuchtkasten=()=>`${R(-92,-70,184,140,chrom,mg,5)}${R(-80,-58,160,116,'#1a2a44')}${C(0,0,70,'url(#licht)')}${C(-22,-44,9,'none',hb,2)}${C(22,-44,9,'none',hb,2)}${C(0,-30,18,'none',hb,2)}${E(0,16,22,26,'none',hb,2)}${L('M-6 -33h1M6 -33h1M-6 -24Q0 -19 6 -24',hb,3)}${L('M0 -8V36M-12 2Q0 8 12 2M-13 12Q0 18 13 12M-12 22Q0 28 12 22M-20 4L-40 -8M20 4L40 -8M-10 38L-14 54M10 38L14 54','#fff',3)}${[[-40,-8],[40,-8],[-14,54],[14,54]].map(([x,y])=>C(x,y,3.5,'#fff')).join('')}`;
const handbild=()=>`${R(-66,-80,132,160,'#1a2a44','#8a96a0',4)}${R(-22,-90,44,16,'#8a96a0')}${[[-30,-46],[-12,-60],[6,-58],[24,-44]].map(([x,y])=>L(`M${x*.4} 30L${x} ${y+46}M${x} ${y+40}V${y+22}M${x} ${y+17}V${y}`,'#e8f4ff',5)).join('')}${L('M-14 34L-44 6M-47 2L-56 -12','#e8f4ff',5)}${C(-8,42,6,'#e8f4ff')}${C(6,42,6,'#e8f4ff')}${L('M-8 50V74M8 50V74','#e8f4ff',6)}`;
const knochenposter=()=>`${R(-84,-66,168,132,'#fffaf0','#8a6a40',4)}${R(-84,-66,168,10,'#e8a060')}${kn(0,-30,48,14)}${kn(-34,10,28,10)}${kn(38,10,22,9)}${kn(0,44,40,8)}`;
const schutzwand=()=>`${sch(80)}${R(-70,-210,140,190,'#7a8aa8','#3a4a60',4)}${R(-46,-190,92,60,'rgba(190,230,250,.7)','#3a4a60',3)}${L('M-36 -160L-16 -180M-30 -140L4 -174','#fff',3)}${R(-50,-110,100,40,gb,'#8a6a10',2)}${U('khteddy',-16,-106,32,'#8a5a2a')}${R(-80,-24,160,12,'#3a4a60')}${C(-64,-6,9,gr)}${C(64,-6,9,gr)}`;
const roentgentisch=()=>`${sch(130)}${R(-120,-90,240,18,'#e8ecf0',mg,3)}${R(-20,-72,40,72,'#8a96a0','#4a5260',3)}${R(-60,-8,120,8,'#4a5260')}${L('M110 -90V-250H20','#8a96a0',10)}${R(-30,-270,60,40,chrom,'#4a5260',3)}${P('M-22 -230H22L14 -210H-14Z','#e8ecf0','#4a5260',2)}${E(-80,-98,24,9,'#fff',chrom,2)}<g transform="rotate(-90 -30 -108)">${ted(-30,-108,1.05,tb)}</g>${R(-12,-112,80,22,'#a8d8f0','#3a7ab0',2)}`;
const schuerzen=()=>`${sch(60)}${L('M0 0V-220M-60 -220H60M-40 0H40',gr,6)}${[[-40,bl],[0,gn],[40,pk]].map(([x,c])=>L(`M${x} -220V-206`,gr,3)+P(`M${x-18} -206H${x+18}L${x+22} -110H${x-22}Z`,c,gr,2)+C(x,-196,5,'#fff')).join('')}`;
const teddyrollstuhl=()=>`${sch(70)}${C(-20,-40,38,'none',gr,6)}${C(-20,-40,4,gr)}${C(50,-10,10,'none',gr,4)}${L('M-50 -86H30L46 -20M-50 -86V-150M30 -86L40 -110',gr,6)}${R(-48,-96,70,14,bl)}${ted(-6,-118,1.2,tb)}${L('M-22 -132Q-6 -110 10 -128','#fff',6)}`;
const kuschelkorb=()=>`${sch(70)}${ted(-28,-60,1,'#e8c890')}${hase(26,-58,1)}${P('M-64 -56H64L52 0H-52Z','#c8963a','#6a4a10',3)}${L('M-58 -38H58M-54 -20H54','#6a4a10',2)}`;
const fieberkurve=()=>`${R(-90,-66,180,132,'#fff',rt,4)}${L('M-70 -20H76M-70 6H76M-70 26H76','#d8dce4',1.5)}${L('M-70 -46V46H76',gr,3)}${L('M-60 -30L-34 -8L-8 4L18 16L44 24L70 28',rt,4)}${[[-60,-30],[-34,-8],[-8,4],[18,16],[44,24],[70,28]].map(([x,y])=>C(x,y,4,rt)).join('')}${U('khthermo',56,-60,26,bl)}`;
const mobile=()=>`${L('M0 -100V-40M-70 -40H70M-70 -40V-4M70 -40V-14M0 -40V20M-35 20H35M-35 20V36M35 20V46','#8a96a0',2)}${stern(-70,8,14,gb)}${P('M70 -14A22 22 0 1 0 92 12A17 17 0 1 1 70 -14Z',gb,'#c89010',1.5)}${E(0,30,20,10,'#fff','#9ab8d8',2)}${E(-35,46,14,9,pk,'#c86a8a',2)}${P('M-21 46L-12 38V54Z',pk)}${stern(35,58,12,hb)}`;
const essensplakat=()=>`${R(-84,-66,168,132,'#f4fff0',gn,4)}${C(-10,4,50,'#fff','#8a96a0',3)}${P('M-10 4V-46A50 50 0 0 1 40 4Z','#8ad86a')}${P('M-10 4H40A50 50 0 0 1 -10 54Z','#f2a040')}${P('M-10 4V54A50 50 0 0 1 -60 4Z','#e8c070')}${P('M-10 4H-60A50 50 0 0 1 -10 -46Z','#f27a6a')}${R(54,-30,20,50,'#fff','#5a8ab0',2)}${R(54,-14,20,12,hb)}`;
const kinderbett=()=>`${sch(130)}${R(-130,-80,260,30,'#fff','#8a96a0',3)}${L('M-124 -50V0M124 -50V0',gr,6)}${C(-124,0,6,gr)}${C(124,0,6,gr)}${R(-136,-150,16,150,pk,'#a85a7a',3)}${R(120,-118,16,118,pk,'#a85a7a',3)}${E(-90,-90,34,14,'#fff',chrom,2)}${ted(-88,-104,1.1,tb)}${P('M-64 -84Q-60 -112 0 -110H118V-80H-64Z','#8ac8f0','#3a7ab0',2)}${[-30,10,50,90].map(x=>C(x,-96,7,'#fff')).join('')}`;
const buecherregal=()=>`${sch(90)}${R(-90,-130,180,130,'#f2d8a0','#a8743a',4)}${R(-90,-68,180,6,'#a8743a')}${[...Array(8)].map((_,k)=>R(-82+k*20,-122+(k%3)*8,14,52-(k%3)*8,bunt[k%6],gr,1.5)).join('')}${[0,1,2].map(k=>R(-80+k*4,-20-k*14,90,14,bunt[(k+2)%6],gr,1.5)).join('')}${P('M-30 -130L0 -140L30 -130V-150L0 -160L-30 -150Z','#fff','#8a96a0',2)}`;
const spielecke=()=>`${sch(110)}${E(0,-8,110,20,'#a8d8a0','#5a9a5a',3)}${[[-60,-14,bl],[-60,-42,rt],[-60,-70,gb],[-30,-14,gn]].map(([x,y,c])=>R(x-14,y-28,28,28,c,gr,2)).join('')}${C(30,-34,22,'#f2a040','#8a5010',2)}${L('M10 -40Q30 -30 50 -40','#fff',4)}${R(60,-40,46,20,li,gr,2)}${C(70,-18,7,gr)}${C(96,-18,7,gr)}`;
const kinderwaage=()=>`${sch(70)}${R(-60,-22,120,22,'#e8ecf0',mg,3)}${L('M48 -22V-150',gr,6)}${R(26,-190,56,42,'#2a3a4a','#8a96a0',3)}${R(32,-184,44,26,'#9af0c0')}${X(54,-164,'12','18',gr)}${ted(-10,-48,1.3,'#c8945a')}`;
const gitterbett=()=>{let b='';for(let x=-96;x<100;x+=24)b+=`M${x} -122V-58`;return`${sch(110)}${R(-104,-70,208,14,'#fff',chrom,2)}${hase(-50,-70,1.2)}${R(-20,-84,110,20,'#f8d0e0','#c86a8a',2)}${L(b,'#7ab8e8',4)}${R(-110,-130,220,10,'#7ab8e8','#3a7ab0',2)}${R(-110,-58,220,10,'#7ab8e8','#3a7ab0',2)}${L('M-110 -140V0M110 -140V0','#3a7ab0',7)}`;};
const reagenzregal=()=>`${R(-90,-40,180,16,'#c8a070','#6a4a20',3)}${[...Array(6)].map((_,k)=>{const x=-65+k*26,c=bunt[k],h=30+(k%3)*12;return R(x-8,-70,16,104,'rgba(230,245,255,.6)','#7a8a9a',2)+R(x-7,34-h,14,h,c);}).join('')}${R(-90,30,180,16,'#c8a070','#6a4a20',3)}${L('M-84 -24V30M84 -24V30','#6a4a20',5)}`;
const laborkittel=()=>`${R(-60,-80,120,12,'#a8743a','#4a2a10',2)}${C(0,-70,5,gr)}${P('M-14 -66H14L52 -46L62 64H-62L-52 -46Z','#fff','#9aa4ae',2)}${L('M0 -58V64M-14 -66L0 -30L14 -66','#9aa4ae',2)}${R(24,0,24,22,'none','#9aa4ae',2)}${R(30,-6,4,16,bl)}${U('khherz',-44,-24,20,rt)}${[-10,14,38].map(y=>C(-6,y,3,'#9aa4ae')).join('')}`;
const lebewesenposter=()=>`${R(-84,-66,168,132,'#f4fff8','#3aa8a0',4)}${C(-14,0,46,'#e8fff4','#3aa8a0',4)}${L('M18 32L56 58','#3aa8a0',10)}${[[-34,-14,10,gn],[-4,-22,8,li],[-20,18,9,og],[10,8,7,bl]].map(([x,y,r,c])=>C(x,y,r,c)+C(x-3,y-2,1.5,gr)+C(x+3,y-2,1.5,gr)+L(`M${x-3} ${y+3}Q${x} ${y+5} ${x+3} ${y+3}`,gr,1.5)).join('')}${E(58,-38,16,8,gn)}${E(58,-12,8,8,pk)}`;
const mikroskoptisch=()=>`${sch(110)}${R(-110,-110,220,14,'#e8ecf0',mg,3)}${L('M-100 -96V0M100 -96V0','#8a96a0',6)}${R(-30,-124,60,14,gr)}${P('M-6 -124Q-26 -170 -6 -210L10 -206Q-8 -170 14 -124Z',gr)}${R(-22,-152,48,8,chrom)}${P('M-8 -206L-22 -248L-6 -254L8 -212Z','#e8ecf0',gr,2)}${R(-28,-262,24,10,gr)}${E(-72,-114,20,5,'rgba(200,240,200,.8)','#7a9a7a',1.5)}${R(46,-130,44,20,'#fff','#8a96a0',2)}`;
const laborwaage=()=>`${sch(70)}${R(-60,-90,120,90,'#dfe8ee',mg,3)}${R(-50,-72,100,8,'#8a96a0')}${C(30,-40,5,mg)}${R(-56,-112,112,22,'#f4f6f8',mg,3)}${R(-44,-106,44,12,'#9af0c0')}${X(-22,-97,'2,5','11',gr)}${E(16,-114,26,5,chrom,mg,2)}${R(8,-132,16,16,gb)}${R(-50,-190,100,78,'rgba(210,240,255,.4)','#7a8a9a',3)}`;
const zentrifuge=()=>`${sch(80)}${R(-70,-60,140,60,chrom,mg,3)}${C(-56,-4,7,gr)}${C(56,-4,7,gr)}${P('M-64 -60V-100Q-64 -120 -40 -120H40Q64 -120 64 -100V-60Z','#f4f6f8',mg,3)}${E(0,-122,56,14,hb,mg,3)}${[0,60,120,180,240,300].map(a=>C((Math.cos(a*Math.PI/180)*30).toFixed(1),(-122+Math.sin(a*Math.PI/180)*7).toFixed(1),4,bunt[(a/60)%3])).join('')}${R(-50,-96,40,16,'#2a3a4a')}${C(30,-88,7,gn)}`;
const messbecher=()=>`${sch(70)}${L('M-60 -8V-140M60 -8V-140','#8a96a0',5)}${R(-66,-140,132,8,mg)}${R(-66,-72,132,8,mg)}${C(-56,-4,6,gr)}${C(56,-4,6,gr)}${[[-38,-140,40,bl],[0,-140,30,rt],[38,-140,22,gn],[-24,-72,26,gb],[24,-72,36,li]].map(([x,y,h,c])=>P(`M${x-14} ${y}V${y-50}H${x+14}V${y}Z`,'rgba(230,245,255,.6)','#7a8a9a',2)+R(x-13,y-h,26,h,c)+L(`M${x+6} ${y-10}h7M${x+6} ${y-20}h7M${x+6} ${y-30}h7M${x+6} ${y-40}h7`,mg,1.5)).join('')}`;
const kuehlschrank=()=>`${sch(60)}${R(-56,-220,112,220,'#f4f6f8',mg,4)}${R(-46,-208,92,180,'rgba(190,230,250,.5)','#7a8a9a',3)}${[-160,-110,-60].map(y=>R(-46,y,92,4,'#8a96a0')+[-30,-10,10,30].map((x,k)=>R(x-5,y-28,10,28,bunt[k],mg,1)).join('')).join('')}${R(36,-140,6,40,mg)}${X(0,-8,'4 °C','14',bl)}`;
const windsack=()=>{let s='';for(let k=0;k<4;k++){const a=-56+k*30,b=a+30,ha=30-(a+56)*.15,hc=30-(b+56)*.15,da=(a+56)*.15,db=(b+56)*.15;s+=P(`M${a} ${(da-ha).toFixed(1)}L${b} ${(db-hc).toFixed(1)}L${b} ${(db+hc).toFixed(1)}L${a} ${(da+ha).toFixed(1)}Z`,k%2?'#fff':og,'#a04a10',1.5);}return L('M-60 -40V140',gr,6)+C(-60,-42,5,gr)+s;};
const wetterstation=()=>`${L('M0 -70V120',gr,5)}${L('M-40 -70H40M0 -70V-90',gr,3)}${C(-40,-70,9,'#fff',gr,2)}${C(40,-70,9,'#fff',gr,2)}${C(0,-90,9,'#fff',gr,2)}${R(-44,-10,88,60,'#2a3a4a','#8a96a0',3)}${R(-36,-2,72,24,'#9af0c0')}${X(0,16,'18 °C','15',gr)}${L('M-24 38H20M12 32L20 38L12 44',hb,3)}`;
const notrufschild=()=>`${R(-84,-66,168,132,'#fff',rt,6)}${R(-84,-66,168,34,rt)}${X(0,-42,'NOTRUF','20','#fff')}${X(20,30,'112','46',rt)}${P('M-66 -10Q-70 20 -46 44L-36 34L-46 22L-52 26Q-58 12 -54 0L-46 -2L-48 -16Z',gr)}`;
const trage=()=>`${sch(120)}${L('M-90 -64L70 -12M90 -64L-70 -12','#8a96a0',5)}${C(-70,-6,8,gr)}${C(70,-6,8,gr)}${R(-120,-80,240,16,chrom,mg,3)}${E(-90,-90,26,10,'#fff',chrom,2)}${ted(-80,-104,1,'#d8a860')}${R(-60,-100,170,22,'#f2a040','#a8601a',2)}`;
const rucksack=()=>`${sch(60)}${L('M-30 -140Q0 -170 30 -140','#8a2a10',6)}${P('M-50 0V-110Q-50 -140 -20 -140H20Q50 -140 50 -110V0Z','#e8603a','#8a2a10',3)}${R(-40,-70,80,50,'#f27a4a','#8a2a10',2)}${R(-16,-122,32,32,'#fff')}${U('khherz',-14,-120,28,rt)}${L('M-40 -46H40','#ffe080',4)}`;
const funkpult=()=>`${sch(100)}${L('M0 -140V-120','#8a96a0',6)}${R(-40,-200,80,60,'#1a2a3a','#8a96a0',3)}${R(-34,-194,68,48,'#6ab8e8')}${L('M-30 -160Q-10 -180 10 -164T30 -176','#fff',2)}${C(10,-170,8,'#fff')}${X(10,-165,'H','12',rt)}${R(-100,-90,200,90,'#5a6a7a','#2a3440',4)}${P('M-100 -90L-80 -120H80L100 -90Z','#3a4a5a','#2a3440',3)}${R(-70,-116,50,22,'#9af0c0')}${[0,1,2].map(k=>C(10+k*20,-104,6,[rt,gb,gn][k])).join('')}${L('M62 -118Q76 -150 90 -118','#2a2a30',4)}${C(62,-116,7,'#2a2a30')}${C(90,-116,7,'#2a2a30')}`;
const helmregal=()=>`${sch(80)}${L('M-70 -8V-170M70 -8V-170',gr,5)}${R(-76,-90,152,8,mg)}${R(-76,-170,152,8,mg)}${[[-36,-90,'#fff'],[34,-90,gb],[-30,-170,og],[36,-170,bl]].map(([x,y,c])=>P(`M${x-26} ${y}Q${x-28} ${y-44} ${x} ${y-44}Q${x+28} ${y-44} ${x+26} ${y}Z`,c,gr,2)+R(x-20,y-24,32,12,'#2a3a4a')).join('')}`;
const deckenkiste=()=>`${sch(70)}${R(-64,-60,128,60,gn,'#1a5a3a',3)}${[0,1,2,3].map(k=>R(-50+(k%2)*6,-76-k*16,100,16,[pk,hb,gb,li][k],gr,1.5)).join('')}${ted(26,-140,.8,tb)}`;
const sPl=(n,y)=>{let d='';const x0=500-(n-1)*11;for(let k=0;k<n;k++)d+=`<circle cx="${x0+k*22}" cy="${y}" r="8" fill="#2a3440" stroke="#9af0c0" stroke-width="2"/>`;return`<rect x="${500-n*11-12}" y="${y-18}" width="${n*22+24}" height="36" rx="6" fill="#2a3440" stroke="#9af0c0" stroke-width="2"/>${d}`;};
const TSTIL=`<style>.tuer .tb{transition:transform 1.8s ease-in-out,opacity 1.8s ease-in-out}.tuer.offen .pl{opacity:0}.tuer.offen #khg1{transform:translateX(-100px)}.tuer.offen #khg2{transform:translateX(100px)}.tuer.offen #khs{transform:translateX(200px)}.tuer .khgn{opacity:0}.tuer.offen .khgn{opacity:1}.tuer.offen .khrt{opacity:0}.tuer.offen #kht{transform:scaleX(.1)}.tuer.offen #khd{transform:translateY(-240px);opacity:.25}.tuer.offen #khw{transform:rotate(540deg)}.tuer.offen #khh{transform:translateX(-112px)}</style>`;
function tuerGlas(n){
const gl=x=>R(x,180,110,290,'rgba(190,230,250,.5)','#8a9aa8',5)+L(`M${x+16} 230L${x+50} 206M${x+16} 280L${x+76} 236`,'#fff',3)+C(x+55,320,8,gn);
return`${R(360,140,280,330,'#dfe8e4','#5a8a7a',5)}${R(390,180,220,290,'#fdf4dc')}${R(390,380,220,90,'#e8dcc4')}${R(440,220,120,130,'#fff8e8','#c8b898',3)}${C(500,280,90,'url(#licht)')}${pflanze(570,430,.4)}${R(400,96,200,36,gn,'#1a6a4a',3)}${X(500,122,'STATIONEN','20','#fff')}${R(480,146,40,12,'#2a3440')}${C(500,152,3,rt)}
   <g id="khg1" class="tb">${gl(390)}</g>
   <g id="khg2" class="tb">${gl(500)}</g>
   <g class="tb pl">${sPl(n,330)}</g>`;
}
function tuerSchleuse(n){
return`${R(380,170,440,12,'#4a5468')}${R(360,150,280,320,'#8a96a8','#3a4458',6)}${R(390,186,220,284,'#fde8c8')}${R(420,220,160,100,'#fff8e8','#d8c0a0',3)}${C(500,270,90,'url(#licht)')}${R(390,400,220,70,'#e8d0b0')}${R(450,104,100,40,'#2a3440','#8a96a0',3)}<g class="tb khrt">${C(500,124,14,rt)}${C(500,124,26,'rgba(232,80,74,.3)')}</g><g class="tb khgn">${C(500,124,14,'#4ad86a')}${C(500,124,26,'rgba(74,216,106,.3)')}</g>
   <g id="khs" class="tb">${R(390,186,220,284,'#b8c0cc','#4a5468',5)}${R(460,220,80,60,'rgba(190,230,250,.6)','#4a5468',3)}${R(404,300,10,80,'#4a5468')}${R(440,330,120,70,gb,'#8a6a10',3)}${U('khteddy',476,338,48,'#8a5a2a')}</g>
   <g class="tb pl">${sPl(n,430)}</g>`;
}
function tuerTier(n){
const tuerform='M400 470V205Q400 170 435 170H565Q600 170 600 205V470Z';
return`${P('M378 470V200Q378 148 430 148H570Q622 148 622 200V470Z',pk,'#a85a7a',5)}${P(tuerform,'#e8f8e0')}${R(440,200,120,90,'#bfe4fa','#fff',5)}${C(530,230,18,gb)}${R(400,400,200,70,'#c8e8b8')}
   <g id="kht" class="tb" style="transform-origin:400px 300px">${P(tuerform,'#ffe08a','#a8743a',4)}${C(450,226,24,hb,'#a8743a',4)}${L('M528 392L548 262',og,22)}${E(500,398,50,26,og)}${L('M466 412V462M486 418V462M516 418V462M536 412V462',og,9)}${E(558,250,22,13,og)}${L('M552 238L548 224M564 238L566 224','#8a5010',4)}${C(566,248,2.5,gr)}${[[480,392],[510,404],[530,380],[540,330],[536,296],[468,402]].map(([x,y])=>C(x,y,6,'#a8601a')).join('')}${C(418,330,8,'#a8743a')}</g>
   <g class="tb pl">${sPl(n,450)}</g>`;
}
function tuerRad(n){
return`${R(350,140,300,330,'#d0dce2',mg,5)}${R(380,170,240,300,'#f0fff4')}${C(500,250,110,'url(#licht)')}${R(400,300,200,10,'#8a96a0')}${[420,460,500,540,580].map((x,k)=>R(x-8,262,16,38,bunt[k],mg,1.5)).join('')}${R(380,400,240,70,'#dfece6')}${R(420,100,160,34,'#3aa8a0')}${X(500,124,'LABOR','20','#fff')}
   <g id="khd" class="tb">${R(380,170,240,300,'rgba(200,240,250,.55)','#7a8a9a',5)}${L('M400 230L450 190M400 290L500 210','#fff',4)}${R(380,330,240,14,'#9ad8a0')}</g>
   ${R(662,250,30,150,'#8a96a0',mg,2)}<g id="khw" class="tb" style="transform-origin:677px 320px">${C(677,320,30,'none','#c83a2a',6)}${L('M647 320H707M677 290V350M656 299L698 341M698 299L656 341','#c83a2a',4)}${C(677,320,7,mg)}</g>
   <g class="tb pl">${sPl(n,370)}</g>`;
}
function tuerHeli(n){
return`${L('M440 430V470M620 430V470',gr,6)}${L('M380 470H690',gr,7)}${P('M700 330L800 314V338L700 384Z',gb,'#8a6a10',3)}${C(800,324,22,'none',gr,4)}${R(500,238,20,34,gr)}${L('M300 236H740',gr,8)}${P('M330 420Q320 300 420 272H600Q680 272 712 340L720 420Z',gb,'#8a6a10',4)}${P('M342 380Q348 304 420 288V380Z','#9ad0f0','#8a6a10',3)}${R(330,394,390,14,rt)}${U('khherz',620,330,44,rt)}${R(450,292,120,124,'#4a5a6a')}${R(462,350,40,50,'#3a8ad8')}${ted(530,380,1,tb)}
   <g id="khh" class="tb">${R(450,292,120,124,gb,'#8a6a10',3)}${R(468,306,84,40,'#9ad0f0','#8a6a10',2)}${R(546,360,14,6,'#8a6a10')}${R(450,394,120,14,rt)}</g>
   <g class="tb pl">${sPl(n,370)}</g>`;
}
function tuer(n,bereit,def){
const dx=((def&&def.tuerX)||500)-500,art=(def&&def.tuerArt)||'glas';
const arten={glas:[tuerGlas,'Automatische Glas-Schiebetür mit Zahlenschloss'],schleuse:[tuerSchleuse,'Schwere Tür vom Röntgenraum mit Lampe und Zahlenschloss'],tier:[tuerTier,'Tür mit Giraffe mit Zahlenschloss'],rad:[tuerRad,'Glastür mit Handrad und Zahlenschloss'],heli:[tuerHeli,'Tür vom Rettungshubschrauber mit Zahlenschloss']};
const a=arten[art]||arten.glas;
return`${TSTIL}<g transform="translate(${dx} 0)"><g class="tuer${bereit?' bereit':''}" role="button" tabindex="0" aria-label="${a[1]}">${a[0](n)}</g></g>`;
}
const mensch=(x,y,h,k,extra)=>`${L(`M${x-7} ${y}V${y-30}M${x+7} ${y}V${y-30}`,'#3a3a5a',9)}${R(x-15,y-70,30,42,k)}${C(x,y-82,12,h)}${extra}<g class="khwk" style="transform-origin:${x+13}px ${y-64}px">${L(`M${x+13} ${y-64}L${x+28} ${y-100}`,k,8)}</g>${L(`M${x-13} ${y-64}L${x-20} ${y-34}`,k,8)}`;
SZENARIEN.krankenhaus={
name:"Das Krankenhaus",
symbole:["khherz","khteddy","khstetho","khthermo","khheli"],
symbolNamen:["Herz","Teddy","Stethoskop","Thermometer","Hubschrauber"],
emblem:`<svg viewBox="0 0 120 90" width="120" height="90" aria-hidden="true"><rect x="20" y="26" width="80" height="58" fill="#f6faf4" stroke="#3a8ad8" stroke-width="3"/><path d="M14 28L60 6L106 28Z" fill="#3aa86a"/><path d="M60 52C40 40 44 24 54 27Q58 28 60 33Q62 28 66 27C76 24 80 40 60 52Z" fill="#e8504a"/><rect x="50" y="62" width="20" height="22" fill="#8ac8f0" stroke="#3a8ad8" stroke-width="2"/><circle cx="32" cy="42" r="6" fill="#8ac8f0"/><circle cx="88" cy="42" r="6" fill="#8ac8f0"/></svg>`,
texte:{
einleitung:"Willkommen im Krankenhaus! Heute ist Teddy-Tag: Viele Kinder bringen ihre kranken Kuscheltiere mit. Ihr helft den Ärztinnen, Ärzten und Pflegekräften. Ihr kommt zum Empfang, in den Röntgenraum, auf die Kinderstation, ins Labor und auf den Dachlandeplatz. Die Stationsleiterin hat überall Rätsel versteckt. Jede Tür hat ein Zahlenschloss. Untersucht die Gegenstände an jedem Ort. Hinter jeder gelösten Aufgabe verbirgt sich eine Ziffer. Wer alle Schlösser öffnet, macht am Ende alle Teddys wieder gesund. Schafft ihr es?",
startKnopf:"Los geht&rsquo;s",
hinweisGeber:"Die Stationsleiterin flüstert:",
richtig:"Richtig gelöst!",
falsch:["Das stimmt leider noch nicht. Versucht es noch einmal!","Die Stationsleiterin schüttelt freundlich den Kopf … Prüft eure Antwort!","Fast! Lest die Aufgabe noch einmal ganz genau."],
schlossTitel:"Das Zahlenschloss an der Tür",
schlossSymbol:"Über jedem Rad ist ein Zeichen eingeprägt. Stellt unter jedem Zeichen die Ziffer ein, die ihr dafür gefunden habt.",
schlossStelle:"Stellt jede gefundene Ziffer an der richtigen Stelle ein.",
schlossFalsch:"Das Schloss klickt – aber die Tür bleibt zu. Überprüft eure Ziffern!",
zeitUmTitel:"Schichtende im Krankenhaus!",
zeitUm:"Eure Zeit ist abgelaufen. Aber gebt nicht auf – ihr dürft weiterspielen und das Krankenhaus trotzdem noch ganz erkunden!",
geschafft:"Ihr habt es geschafft!",
abschluss:"Geschafft! Ihr habt alle Rätsel zum Thema <b>{titel}</b> gelöst. Alle Teddys und alle Kinder sind wieder gesund. Die Ärztinnen, Ärzte und Pflegekräfte winken euch fröhlich zu, und der Rettungshubschrauber fliegt los in den Regenbogen. Ihr seid jetzt echte Krankenhaus-Profis!"
},
texteDu:{
einleitung:"Willkommen im Krankenhaus! Heute ist Teddy-Tag: Viele Kinder bringen ihre kranken Kuscheltiere mit. Du hilfst den Ärztinnen, Ärzten und Pflegekräften. Du kommst zum Empfang, in den Röntgenraum, auf die Kinderstation, ins Labor und auf den Dachlandeplatz. Die Stationsleiterin hat überall Rätsel versteckt. Jede Tür hat ein Zahlenschloss. Untersuche die Gegenstände an jedem Ort. Hinter jeder gelösten Aufgabe verbirgt sich eine Ziffer. Wer alle Schlösser öffnet, macht am Ende alle Teddys wieder gesund. Schaffst du es?",
falsch:["Das stimmt leider noch nicht. Versuche es noch einmal!","Die Stationsleiterin schüttelt freundlich den Kopf … Prüfe deine Antwort!","Fast! Lies die Aufgabe noch einmal ganz genau."],
schlossSymbol:"Über jedem Rad ist ein Zeichen eingeprägt. Stelle unter jedem Zeichen die Ziffer ein, die du dafür gefunden hast.",
schlossStelle:"Stelle jede gefundene Ziffer an der richtigen Stelle ein.",
schlossFalsch:"Das Schloss klickt – aber die Tür bleibt zu. Überprüfe deine Ziffern!",
zeitUm:"Deine Zeit ist abgelaufen. Aber gib nicht auf – du darfst weiterspielen und das Krankenhaus trotzdem noch ganz erkunden!",
geschafft:"Du hast es geschafft!",
abschluss:"Geschafft! Du hast alle Rätsel zum Thema <b>{titel}</b> gelöst. Alle Teddys und alle Kinder sind wieder gesund. Die Ärztinnen, Ärzte und Pflegekräfte winken dir fröhlich zu, und der Rettungshubschrauber fliegt los in den Regenbogen. Du bist jetzt ein echter Krankenhaus-Profi!"
},
einfach:{
name:"Das Kranken-Haus",
symbolNamen:["Herz","Teddy","Hör-Rohr","Fieber-Messer","Hubschrauber"],
texte:{
einleitung:"Ihr seid im Kranken-Haus. Heute ist Teddy-Tag. Kinder bringen ihre kranken Teddys mit. Ihr seht fünf Orte: den Empfang, den Röntgen-Raum, die Kinder-Station, das Labor und das Dach. Die Chefin der Station hat Rätsel versteckt. Jede Tür hat ein Zahlenschloss. Für jede richtige Aufgabe bekommt ihr eine Zahl. Am Ende sind alle Teddys gesund. Schafft ihr es?",
falsch:["Das stimmt noch nicht. Versucht es noch einmal!","Leider falsch. Schaut noch einmal genau hin!","Fast! Lest die Aufgabe noch einmal."],
schlossTitel:"Das Zahlenschloss an der Tür",
schlossSymbol:"Über jedem Rad ist ein Zeichen. Stellt unter jedem Zeichen die passende Zahl ein.",
schlossStelle:"Stellt jede Zahl an die richtige Stelle.",
schlossFalsch:"Die Tür bleibt zu. Prüft eure Zahlen noch einmal!",
zeitUmTitel:"Die Zeit ist um!",
zeitUm:"Die Zeit ist vorbei. Aber ihr dürft weiterspielen!",
geschafft:"Ihr habt es geschafft!",
abschluss:"Super! Ihr habt alle Aufgaben zum Thema <b>{titel}</b> gelöst. Alle Teddys sind gesund. Der Hubschrauber fliegt los. Alle winken euch zu!"
},
texteDu:{
einleitung:"Du bist im Kranken-Haus. Heute ist Teddy-Tag. Kinder bringen ihre kranken Teddys mit. Du siehst fünf Orte: den Empfang, den Röntgen-Raum, die Kinder-Station, das Labor und das Dach. Die Chefin der Station hat Rätsel versteckt. Jede Tür hat ein Zahlenschloss. Für jede richtige Aufgabe bekommst du eine Zahl. Am Ende sind alle Teddys gesund. Schaffst du es?",
falsch:["Das stimmt noch nicht. Versuche es noch einmal!","Leider falsch. Schau noch einmal genau hin!","Fast! Lies die Aufgabe noch einmal."],
schlossSymbol:"Über jedem Rad ist ein Zeichen. Stelle unter jedem Zeichen die passende Zahl ein.",
schlossStelle:"Stelle jede Zahl an die richtige Stelle.",
schlossFalsch:"Die Tür bleibt zu. Prüfe deine Zahlen noch einmal!",
zeitUm:"Die Zeit ist vorbei. Aber du darfst weiterspielen!",
geschafft:"Du hast es geschafft!",
abschluss:"Super! Du hast alle Aufgaben zum Thema <b>{titel}</b> gelöst. Alle Teddys sind gesund. Der Hubschrauber fliegt los. Alle winken dir zu!"
},
raeume:[
{titel:"Der Empfang",intro:"Die Halle ist hell. Hier warten Kinder mit ihren Teddys. Die Glas-Tür ist zu. Findet die Zahlen!",introDu:"Die Halle ist hell. Hier warten Kinder mit ihren Teddys. Die Glas-Tür ist zu. Finde die Zahlen!",
objekte:[{name:"Info-Tafel",fund:"An der Tafel klebt:"},{name:"Wand-Uhr",fund:"An der Uhr klebt:"},{name:"Warte-Stühle",fund:"Auf dem Stuhl liegt:"},{name:"Empfangs-Tresen",fund:"Auf dem Tresen liegt:"},{name:"Große Pflanze",fund:"Im Blumen-Topf liegt:"}],
infoObjekte:[{name:"Hände-Plakat",fund:"Am Plakat klebt:"},{name:"Spiel-Kiste",fund:"In der Kiste liegt:"},{name:"Wasser-Spender",fund:"Am Wasser-Spender klebt:"}]},
{titel:"Der Röntgen-Raum",intro:"Das Licht ist leise und blau. Am Leucht-Kasten seht ihr die Knochen von einem Teddy. Röntgen tut nicht weh. Über der Tür ist eine rote Lampe.",introDu:"Das Licht ist leise und blau. Am Leucht-Kasten siehst du die Knochen von einem Teddy. Röntgen tut nicht weh. Über der Tür ist eine rote Lampe.",
objekte:[{name:"Leucht-Kasten",fund:"Am Kasten klebt:"},{name:"Hand-Bild",fund:"Am Bild klebt:"},{name:"Schutz-Wand",fund:"An der Wand klebt:"},{name:"Röntgen-Tisch",fund:"Auf dem Tisch liegt:"},{name:"Schürzen-Ständer",fund:"An der Schürze hängt:"}],
infoObjekte:[{name:"Knochen-Plakat",fund:"Am Plakat klebt:"},{name:"Teddy-Rollstuhl",fund:"Am Rollstuhl klebt:"},{name:"Kuschel-Korb",fund:"Im Korb liegt:"}]},
{titel:"Die Kinder-Station",intro:"Die Wände sind bunt. In den Betten liegen Kinder mit Teddys. An der Tür ist eine Giraffe. Die Tür ist zu.",
objekte:[{name:"Fieber-Tafel",fund:"An der Tafel klebt:"},{name:"Mobile",fund:"Am Mobile hängt:"},{name:"Kinder-Bett",fund:"Im Bett liegt:"},{name:"Bücher-Regal",fund:"Im Regal liegt:"},{name:"Spiel-Ecke",fund:"In der Spiel-Ecke liegt:"}],
infoObjekte:[{name:"Essens-Plakat",fund:"Am Plakat klebt:"},{name:"Kinder-Waage",fund:"Auf der Waage liegt:"},{name:"Hasen-Bett",fund:"Im Bett liegt:"}]},
{titel:"Das Labor",intro:"Hier ist alles weiß und sauber. In den Gläsern ist buntes Wasser. Die Glas-Tür hat ein rotes Rad. Die Tür ist zu.",
objekte:[{name:"Röhrchen-Regal",fund:"Im Regal steckt:"},{name:"Labor-Kittel",fund:"Im Kittel steckt:"},{name:"Labor-Waage",fund:"Auf der Waage liegt:"},{name:"Mikroskop",fund:"Am Mikroskop liegt:"},{name:"Schleuder-Maschine",fund:"An der Maschine klebt:"}],
infoObjekte:[{name:"Lupen-Plakat",fund:"Am Plakat klebt:"},{name:"Mess-Becher",fund:"Am Becher klebt:"},{name:"Kühl-Schrank",fund:"Im Kühl-Schrank liegt:"}]},
{titel:"Das Dach",intro:"Ihr seid oben auf dem Dach. Der Himmel ist orange. Der Hubschrauber wartet. Öffnet seine Tür!",introDu:"Du bist oben auf dem Dach. Der Himmel ist orange. Der Hubschrauber wartet. Öffne seine Tür!",
objekte:[{name:"Wind-Sack",fund:"Am Wind-Sack hängt:"},{name:"Wetter-Station",fund:"An der Station klebt:"},{name:"Trage",fund:"Auf der Trage liegt:"},{name:"Not-Rucksack",fund:"Im Rucksack steckt:"},{name:"Funk-Pult",fund:"Auf dem Pult liegt:"}],
infoObjekte:[{name:"Notruf-Schild",fund:"Am Schild klebt:"},{name:"Helm-Regal",fund:"Im Helm liegt:"},{name:"Decken-Kiste",fund:"In der Kiste liegt:"}]}
]
},
welt:{w:1600,h:780},
raeume:[
{titel:"Der Empfang",
intro:"Durch große Fenster scheint die Sonne in die helle Eingangshalle. Am Empfang begrüßt euch eine freundliche Pflegekraft. Im Wartebereich sitzen Kinder mit ihren Teddys. Die automatische Glas-Schiebetür zu den Stationen hat ein Zahlenschloss. Findet die Ziffern, um sie zu öffnen!",
introDu:"Durch große Fenster scheint die Sonne in die helle Eingangshalle. Am Empfang begrüßt dich eine freundliche Pflegekraft. Im Wartebereich sitzen Kinder mit ihren Teddys. Die automatische Glas-Schiebetür zu den Stationen hat ein Zahlenschloss. Finde die Ziffern, um sie zu öffnen!",
tuerX:1250,tuerArt:"glas",
hintergrund:()=>`${defs('#f0ece4','#d8d0c4','#fffbe8')}<linearGradient id="khH" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8ac8f0"/><stop offset="1" stop-color="#e0f4fc"/></linearGradient>${R(0,0,1600,470,'#f6faf4')}${R(0,300,1600,170,'#d8efe4')}${R(0,296,1600,8,gn)}${[...Array(8)].map((_,k)=>R(15+k*200,24,170,90,'url(#khH)','#b8c8c0',5)+E(70+k*200,104,40,16,'#7ac87a')+E(130+k*200,108,30,12,'#5aa85a')).join('')}${[200,600,1000,1400].map(x=>R(x-70,0,140,8,'#fff')+C(x,40,160,'url(#licht)')).join('')}${R(360,128,180,36,gn,'#1a6a4a',3)}${X(450,154,'EMPFANG','22','#fff')}${pflanze(1080,470,.7)}${pflanze(1520,470,.8)}${boden(0)}`,
objekte:[
{name:"Informationstafel",x:250,y:220,wand:true,by:-82,zeichne:infotafel,fund:"An der Informationstafel klebt:"},
{name:"Wanduhr",x:650,y:210,wand:true,by:-72,zeichne:wanduhr,fund:"An der Wanduhr klebt:"},
{name:"Wartestühle",x:150,boden:720,fuss:4,by:-160,zeichne:wartestuehle,fund:"Auf einem Wartestuhl liegt:"},
{name:"Empfangstresen",x:450,boden:650,fuss:4,by:-205,zeichne:tresen,fund:"Auf dem Empfangstresen liegt:"},
{name:"Zimmerpflanze",x:850,boden:700,fuss:4,by:-245,zeichne:zimmerpflanze,fund:"Im Blumentopf steckt:"}
],
infoObjekte:[{name:"Plakat zum Händewaschen",x:950,y:240,wand:true,by:-82,zeichne:haendeplakat,fund:"Am Plakat zum Händewaschen klebt:"},{name:"Spielzeugkiste",x:1050,boden:600,fuss:4,by:-160,zeichne:spielkiste,fund:"In der Spielzeugkiste liegt:"},{name:"Wasserspender",x:1450,boden:740,fuss:4,by:-250,zeichne:wasserspender,fund:"Am Wasserspender klebt:"}]},
{titel:"Der Röntgenraum",
intro:"Im Röntgenraum ist das Licht gedämpft und bläulich. Am Leuchtkasten hängt ein Röntgenbild von einem Teddy – man sieht seine Knochen! Keine Sorge: Röntgen tut nicht weh. Über der schweren Tür leuchtet eine rote Lampe. Findet die Ziffern, damit sie grün wird!",
introDu:"Im Röntgenraum ist das Licht gedämpft und bläulich. Am Leuchtkasten hängt ein Röntgenbild von einem Teddy – man sieht seine Knochen! Keine Sorge: Röntgen tut nicht weh. Über der schweren Tür leuchtet eine rote Lampe. Finde die Ziffern, damit sie grün wird!",
tuerX:400,tuerArt:"schleuse",
hintergrund:()=>`${defs('#3a4a6a','#22304a','#c0e0ff')}${R(0,0,1600,470,'#6a7898')}${[...Array(8)].map((_,k)=>R(k*200+8,40,184,250,'#7684a4','#5a6888',3)).join('')}${R(0,300,1600,170,'#5a6888')}${L('M0 300H1600',gb,6)}${L('M0 22H1600','#3a4860',14)}${[650,1300].map(x=>R(x-60,30,120,10,'#e8f4ff')+C(x,60,180,'url(#licht)')).join('')}${[[620,130],[1000,90],[1320,120],[140,110],[960,380],[1540,360]].map(([x,y],k)=>stern(x,y,10+k%3*4,['#fff6b0',hb,pk][k%3])).join('')}${boden(1)}`,
objekte:[
{name:"Leuchtkasten",x:800,y:220,wand:true,by:-85,zeichne:leuchtkasten,fund:"Am Leuchtkasten klebt:"},
{name:"Röntgenbild der Hand",x:1150,y:210,wand:true,by:-105,zeichne:handbild,fund:"Am Röntgenbild der Hand klebt:"},
{name:"Röntgen-Schutzwand",x:150,boden:720,fuss:4,by:-225,zeichne:schutzwand,fund:"An der Röntgen-Schutzwand klebt:"},
{name:"Röntgentisch",x:700,boden:640,fuss:4,by:-285,zeichne:roentgentisch,fund:"Auf dem Röntgentisch liegt:"},
{name:"Schürzenständer",x:1000,boden:720,fuss:4,by:-235,zeichne:schuerzen,fund:"In einer Schutzschürze steckt:"}
],
infoObjekte:[{name:"Knochen-Poster",x:1450,y:230,wand:true,by:-82,zeichne:knochenposter,fund:"Am Knochen-Poster klebt:"},{name:"Teddy im Rollstuhl",x:1280,boden:600,fuss:4,by:-165,zeichne:teddyrollstuhl,fund:"Am Rollstuhl vom Teddy klebt:"},{name:"Kuscheltier-Korb",x:1500,boden:740,fuss:4,by:-115,zeichne:kuschelkorb,fund:"Im Kuscheltier-Korb liegt:"}]},
{titel:"Die Kinderstation",
intro:"Auf der Kinderstation sind die Wände bunt wie ein Regenbogen. In den Betten kuscheln Kinder mit ihren Teddys, und in der Spielecke wird gebaut. Die Tür mit der Giraffe hat ein Zahlenschloss. Findet die Ziffern, um sie zu öffnen!",
introDu:"Auf der Kinderstation sind die Wände bunt wie ein Regenbogen. In den Betten kuscheln Kinder mit ihren Teddys, und in der Spielecke wird gebaut. Die Tür mit der Giraffe hat ein Zahlenschloss. Finde die Ziffern, um sie zu öffnen!",
tuerX:800,tuerArt:"tier",
hintergrund:()=>`${defs('#e8c898','#c89a60','#fff0c0')}${[...Array(16)].map((_,k)=>R(k*100,0,100,470,['#fff4c8','#d8f4e4','#fde0e8','#dcecfc'][k%4])).join('')}${R(0,0,1600,24,'#fff')}${[rt,og,gb,gn,bl,li].map((c,k)=>{const r=170-k*14;return`<path d="M${800-r} 150A${r} ${r} 0 0 1 ${800+r} 150" fill="none" stroke="${c}" stroke-width="14" opacity=".6"/>`;}).join('')}${R(1360,70,200,200,'#bfe4fa','#fff',10)}${C(1500,130,30,'#fff2a0')}${C(1500,130,120,'url(#licht)')}${E(1420,220,40,14,'#fff')}${L('M1460 70V270M1360 170H1560','#fff',6)}${R(0,400,1600,70,'#f8f0e0')}${L('M0 400H1600','#f2a6c0',6)}${[100,500,1100].map(x=>stern(x,60,12,gb)).join('')}${boden(2)}`,
objekte:[
{name:"Fieberkurve",x:250,y:220,wand:true,by:-82,zeichne:fieberkurve,fund:"An der Fieberkurve klebt:"},
{name:"Mobile",x:520,y:170,wand:true,by:-110,zeichne:mobile,fund:"Am Mobile hängt:"},
{name:"Kinderbett",x:200,boden:690,fuss:4,by:-165,zeichne:kinderbett,fund:"Unter dem Kopfkissen im Kinderbett liegt:"},
{name:"Bilderbuch-Regal",x:560,boden:740,fuss:4,by:-175,zeichne:buecherregal,fund:"Im Bilderbuch-Regal steckt:"},
{name:"Spielecke",x:1050,boden:700,fuss:4,by:-115,zeichne:spielecke,fund:"In der Spielecke liegt:"}
],
infoObjekte:[{name:"Plakat zum gesunden Essen",x:1200,y:230,wand:true,by:-82,zeichne:essensplakat,fund:"Am Plakat zum gesunden Essen klebt:"},{name:"Kinderwaage",x:1300,boden:600,fuss:4,by:-205,zeichne:kinderwaage,fund:"Auf der Kinderwaage liegt:"},{name:"Gitterbett mit Hase",x:1480,boden:740,fuss:4,by:-155,zeichne:gitterbett,fund:"Im Gitterbett liegt:"}]},
{titel:"Das Labor",
intro:"Im Labor ist alles weiß und blitzsauber. In Reagenzgläsern leuchtet buntes Wasser, und unter dem Mikroskop sieht man winzige Dinge ganz groß. Die Glastür hinten lässt sich nur mit dem roten Handrad öffnen – und das hat ein Zahlenschloss. Findet die Ziffern!",
introDu:"Im Labor ist alles weiß und blitzsauber. In Reagenzgläsern leuchtet buntes Wasser, und unter dem Mikroskop sieht man winzige Dinge ganz groß. Die Glastür hinten lässt sich nur mit dem roten Handrad öffnen – und das hat ein Zahlenschloss. Finde die Ziffern!",
tuerX:600,tuerArt:"rad",
hintergrund:()=>{let t='';for(let x=0;x<1600;x+=40)t+=`M${x} 300V470`;for(let y=300;y<470;y+=40)t+=`M0 ${y}H1600`;return`${defs('#f4f8fa','#c8d4dc','#e8fcff')}${R(0,0,1600,470,'#eef8fa')}${R(0,300,1600,170,'#e0f0f0')}${L(t,'#c8dcdc',2)}${R(0,0,1600,30,'#d0dce2')}${[250,950,1350].map(x=>R(x-80,30,160,10,'#fff')+C(x,50,170,'url(#licht)')).join('')}${R(1050,40,460,90,'#bfe4fa','#fff',8)}${L('M1203 40V130M1356 40V130','#fff',6)}${R(0,392,1600,12,'#5a6a7a')}${R(0,404,1600,66,'#dfe8ee')}${[[60,rt],[110,bl],[170,gn],[1080,gb],[1140,li],[1450,og],[1510,bl]].map(([x,c])=>P(`M${x-10} 392V366H${x+10}V392Z`,'rgba(230,245,255,.7)','#7a8a9a',2)+R(x-9,376,18,16,c)).join('')}${boden(3)}`;},
objekte:[
{name:"Reagenzglas-Regal",x:250,y:220,wand:true,by:-90,zeichne:reagenzregal,fund:"Im Reagenzglas-Regal steckt:"},
{name:"Laborkittel",x:950,y:230,wand:true,by:-95,zeichne:laborkittel,fund:"In der Tasche vom Laborkittel steckt:"},
{name:"Laborwaage",x:150,boden:700,fuss:4,by:-205,zeichne:laborwaage,fund:"Auf der Laborwaage liegt:"},
{name:"Mikroskop-Tisch",x:1000,boden:650,fuss:4,by:-275,zeichne:mikroskoptisch,fund:"Neben dem Mikroskop liegt:"},
{name:"Zentrifuge",x:1250,boden:720,fuss:4,by:-145,zeichne:zentrifuge,fund:"An der Zentrifuge klebt:"}
],
infoObjekte:[{name:"Poster der kleinen Lebewesen",x:1350,y:230,wand:true,by:-82,zeichne:lebewesenposter,fund:"Am Poster der kleinen Lebewesen klebt:"},{name:"Messbecher-Wagen",x:1500,boden:620,fuss:4,by:-205,zeichne:messbecher,fund:"Am Messbecher-Wagen klebt:"},{name:"Proben-Kühlschrank",x:380,boden:740,fuss:4,by:-235,zeichne:kuehlschrank,fund:"Im Proben-Kühlschrank liegt:"}]},
{titel:"Der Dachlandeplatz",
intro:"Ganz oben auf dem Dach weht ein frischer Wind. Der Abendhimmel leuchtet orange über der Stadt. Auf dem großen H wartet der Rettungshubschrauber. Seine Tür hat das letzte Zahlenschloss. Findet die Ziffern, damit er starten kann!",
introDu:"Ganz oben auf dem Dach weht ein frischer Wind. Der Abendhimmel leuchtet orange über der Stadt. Auf dem großen H wartet der Rettungshubschrauber. Seine Tür hat das letzte Zahlenschloss. Finde die Ziffern, damit er starten kann!",
tuerX:1100,tuerArt:"heli",
hintergrund:()=>`${defs('#9a9aa0','#6a6a72','#ffd090')}<linearGradient id="khA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a4a9a"/><stop offset=".6" stop-color="#f0907a"/><stop offset="1" stop-color="#ffd888"/></linearGradient>${R(0,0,1600,470,'url(#khA)')}${[[140,40],[420,70],[760,36],[1520,60]].map(([x,y])=>C(x,y,2.5,'#fff')).join('')}${C(300,380,70,'#ffe0a0')}${C(300,380,260,'url(#licht)')}${[[700,110],[1250,80]].map(([x,y])=>E(x,y,80,18,'rgba(255,230,220,.7)')+E(x-30,y-12,40,16,'rgba(255,230,220,.7)')).join('')}${[...Array(16)].map((_,k)=>{const x=k*100,h=70+(k*37)%110;return R(x,440-h,90,h,'#5a4a7a')+R(x+16,450-h,14,14,'#ffe08a')+R(x+56,470-h,14,14,k%2?'#ffe08a':'#3a2e5a');}).join('')}${L('M0 420H1600M0 446H1600','#c8ccd4',5)}${[...Array(33)].map((_,k)=>L(`M${k*50} 420V470`,'#c8ccd4',4)).join('')}${boden(4)}`,
objekte:[
{name:"Windsack",x:250,y:200,wand:true,by:-70,zeichne:windsack,fund:"Am Windsack hängt:"},
{name:"Wetterstation",x:600,y:230,wand:true,by:-115,zeichne:wetterstation,fund:"An der Wetterstation klebt:"},
{name:"Fahrbare Trage",x:200,boden:700,fuss:4,by:-150,zeichne:trage,fund:"Auf der fahrbaren Trage liegt:"},
{name:"Notfall-Rucksack",x:480,boden:640,fuss:4,by:-180,zeichne:rucksack,fund:"Im Notfall-Rucksack steckt:"},
{name:"Funkpult",x:800,boden:720,fuss:4,by:-215,zeichne:funkpult,fund:"Auf dem Funkpult liegt:"}
],
infoObjekte:[{name:"Notruf-Schild",x:1500,y:230,wand:true,by:-82,zeichne:notrufschild,fund:"Am Notruf-Schild klebt:"},{name:"Helmregal",x:1500,boden:620,fuss:4,by:-230,zeichne:helmregal,fund:"In einem Helm liegt:"},{name:"Kiste mit Decken",x:1250,boden:740,fuss:4,by:-180,zeichne:deckenkiste,fund:"In der Kiste mit Decken liegt:"}]}
],
tuer,
vignette:`<rect width="1000" height="600" fill="url(#vig)" pointer-events="none"/>`,
ausgang:()=>`<defs><linearGradient id="khE" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a5ab0"/><stop offset=".55" stop-color="#f4a07a"/><stop offset="1" stop-color="#ffe08a"/></linearGradient><radialGradient id="khS"><stop offset="0" stop-color="#fff4c0" stop-opacity=".8"/><stop offset="1" stop-color="#fff4c0" stop-opacity="0"/></radialGradient></defs>
   <style>@keyframes khf{0%{transform:translate(0,0)}25%{transform:translate(0,-40px)}100%{transform:translate(420px,-380px)}}@keyframes khwa{50%{transform:rotate(-30deg)}}@keyframes khr{50%{transform:scaleX(.15)}}.khfl{animation:khf 7s ease-in 1s both}.khwk{animation:khwa .8s ease-in-out infinite}.khro{animation:khr .3s linear infinite;transform-origin:430px 282px}</style>
   <rect width="1000" height="600" fill="url(#khE)"/>${C(820,320,200,'url(#khS)')}${C(820,320,54,'#fff0a0')}
   ${bunt.map((c,j)=>{const r=430-j*18;return`<path d="M${500-r} 440A${r} ${r} 0 0 1 ${500+r} 440" fill="none" stroke="${[rt,og,gb,gn,bl,li][j]}" stroke-width="18" opacity=".7"/>`;}).join('')}
   ${[...Array(10)].map((_,k)=>{const x=k*100,h=50+(k*37)%80;return R(x,430-h,90,h,'#5a4a7a')+R(x+30,446-h,14,14,'#ffe08a');}).join('')}${R(0,430,1000,170,'#7a7a82')}${E(500,520,300,60,'none',gb,8)}${L('M0 432H1000',chrom,6)}
   <g class="khfl">${P('M490 330L600 314V334L500 360Z',gb,'#8a6a10',3)}${C(600,322,18,'none',gr,4)}${R(424,284,12,24,gr)}<g class="khro">${L('M330 282H530',gr,8)}</g>${E(430,340,80,44,gb,'#8a6a10',4)}${P('M356 340Q360 306 410 300V340Z','#9ad0f0')}${R(352,356,160,10,rt)}${U('khherz',440,312,34,rt)}${L('M380 400H490M400 384V400M470 384V400',gr,6)}</g>
   ${mensch(110,570,'#f0c8a0','#fff',U('khstetho',100,488,20,bl))}${ted(150,575,1.1,tb)}${mensch(230,585,'#8a5a3a','#5ab0c8','')}${mensch(340,570,'#e8b890','#fff',R(326,486,28,8,'#3aa86a'))}${hase(380,580,1.1)}
   ${mensch(660,570,'#a8704a','#8ad0a0','')}${ted(700,580,1.1,'#e8c890')}${mensch(780,585,'#f4d0b0','#fff',U('khstetho',770,503,20,rt))}${mensch(890,570,'#6a4a2a','#f4a6c0','')}${ted(935,575,1.1,tb)}
   ${U('khherz',120,330,34,'#ff8a9a')}${U('khherz',300,260,28,'#ff8a9a')}${U('khherz',760,250,30,'#ff8a9a')}${U('khteddy',880,360,34,'#fff6c0')}${U('khstetho',60,420,30,'#fff6c0')}`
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
   DAS KRANKENHAUS in 3D: gemeinsame Bausteine für alle fünf Räume und das Schlussbild.
   Je Raum eine Datei krankenhaus-raum<n>.js, die sich in RAEUME3D.krankenhaus[n-1] einträgt.
   Global aus helfer3d.js: box, ball, walze, kegel, rohr, ring, strich, gruppe, teil, verschmelze, bild, schein, leuchtBild, mat, basis, GEO, V,
   zufall, textSprite, laeufer, katze, maeuschen, flacker, ausgang.
   =================================================================== */
RAEUME3D.krankenhaus = [];
(function(){
/* Zwei neue Gegenstände je Raum (Nummer 9 und 10), damit bis zu 5 Rätsel mit je einer Wissenskarte gehen.
   [Name, Fundtext, leichter Name, leichter Fundtext] */
const NEU=[
  [['Aquarium','Am Aquarium klebt:','Fisch-Becken','Am Becken klebt:'],['Kiosk','Am Kiosk liegt:','Kiosk','Am Kiosk liegt:']],
  [['Schaltpult','Am Schaltpult klebt:','Schalt-Tisch','Am Tisch klebt:'],['Gipswagen','Auf dem Gipswagen liegt:','Gips-Wagen','Auf dem Wagen liegt:']],
  [['Puppentheater','Im Puppentheater liegt:','Puppen-Theater','Im Theater liegt:'],['Essenswagen','Auf dem Essenswagen liegt:','Essens-Wagen','Auf dem Wagen liegt:']],
  [['Wärmeschrank','Im Wärmeschrank liegt:','Wärme-Schrank','Im Schrank liegt:'],['Spülbecken','Am Spülbecken liegt:','Spül-Becken','Am Becken liegt:']],
  [['Tanksäule','An der Tanksäule hängt:','Tank-Säule','An der Säule hängt:'],['Werkzeugwagen','Im Werkzeugwagen liegt:','Werkzeug-Wagen','Im Wagen liegt:']]
];
const SZ3=SZENARIEN.krankenhaus;
NEU.forEach((paar,r)=>paar.forEach(n=>{ SZ3.raeume[r].infoObjekte.push({ name:n[0], fund:n[1] }); if(SZ3.einfach) SZ3.einfach.raeume[r].infoObjekte.push({ name:n[2], fund:n[3] }); }));
})();

const KH = (function(){
const HOLZ=0xa8743a, HOLZ2=0x7a5028, HOLZ3=0x4a2a10, HELLHOLZ=0xd8aa70, LAUB=0x4f9a38, LAUB2=0x72b844, LAUB3=0x367830, TANNE=0x2f6a3a, TANNE2=0x3f8248, RINDE=0x6e4a2a, STEIN=0xa8a296, STEIN2=0x7e786c, MOOS=0x6a9a34, MOOS2=0x8cba48,
  ROT=0xd83a2a, GRUEN=0x3a9a4a, DUNKELGRUEN=0x1f5a30, BLAU=0x1a5ab0, HELLBLAU=0x6aa8e0, DUNKELBLAU=0x16325e, GELB=0xf2c14e, NEON=0xd8f030, ORANGE=0xf28a1a, BRAUN=0xb8742a, PAPPE=0xc8945a, CREME=0xf4ecd6, WEISS=0xfaf8f2, SCHWARZ=0x1c1814, GOLD=0xe8b830, METALL=0xc8ccd4, METALL2=0x6a7078, DUNKEL=0x3a3a40;
const HAUT=0xf0c098, HAUT2=0xd89868;
/* Farben der Klinik: Mint und Türkis (Kasack), Kittelweiß, Rosa, Lila */
const MINT=0x8ad8c4, TUERKIS=0x2fa3a8, KITTEL=0xf6f8fa, ROSA=0xf2a0b4, LILA=0xa07ad0, HIMMEL=0x9ad0f0;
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
/* ---------- Menschen im Krankenhaus ---------- */
/* Mensch. o: { gr, farbe, hose, haar, haut, rock, kappe (Farbe, Haube), kittel (Farbe: langer offener Kittel), ruhig, winkt (true), phase }.
   Rückgabe wie mensch(): { g, rumpf, kopf, armL, armR } */
function person(k,par,x,z,dreh,o){
  o=o||{}; const f=mensch(par,x,z,dreh,{ gr:o.gr, kleid:o.farbe===undefined?HELLBLAU:o.farbe, rock:o.rock, hose:o.hose===undefined?0x3b4a6b:o.hose, haar:o.haar, haut:o.haut, schuh:o.schuh });
  if(o.kittel!==undefined){ const w=gruppe(f.rumpf,0,0,0); rohr(w,.26,.37,.95,o.kittel,0,1.0,0,14); [-1,1].forEach(v=>box(w,.08,.62,.03,o.kittel,v*.1,1.2,.27)); [-1,1].forEach(v=>box(w,.15,.12,.03,o.kittel,v*.2,.78,.33)); verschmelze(w); }
  if(o.kappe!==undefined){ const h=gruppe(f.kopf,0,0,0); ball(h,.32,o.kappe,0,.12,-.03,1.03,.62,1.03); verschmelze(h); }
  if(!o.ruhig&&k){ const p=o.phase||0; k.anim.push(t=>{ f.kopf.rotation.y=Math.sin(t*.8+p)*.3; if(o.winkt){ f.armR.rotation.z=2.3+Math.sin(t*6+p)*.4; } else f.armR.rotation.x=-.35+Math.sin(t*2+p)*.25; }); }
  return f;
}
/* Ärztin oder Arzt: weißer Kittel über hellem Hemd, Stethoskop um den Hals. o wie person() */
function arzt(k,par,x,z,dreh,o){
  const f=person(k,par,x,z,dreh,Object.assign({ farbe:HIMMEL, hose:0x4a5a7a, kittel:KITTEL, schuh:WEISS },o||{}));
  const s=gruppe(f.rumpf,0,0,0); ring(s,.2,.02,DUNKEL,0,1.47,.08,Math.PI).rotation.z=Math.PI; strich(s,[-.17,1.45,.12],[-.1,1.12,.3],.018,DUNKEL); strich(s,[.17,1.45,.12],[-.04,1.12,.3],.018,DUNKEL); ball(s,.06,METALL,-.07,1.08,.31,1,1,.5);
  box(s,.13,.16,.02,HELLBLAU,.17,1.22,.3); box(s,.03,.14,.02,BLAU,.2,1.25,.31); verschmelze(s);
  return f;
}
/* Pflegekraft: Kasack und Hose in Mint oder Türkis, weiße Schuhe. o wie person() */
function pflege(k,par,x,z,dreh,o){
  const c=(o&&o.farbe)||MINT;
  const f=person(k,par,x,z,dreh,Object.assign({ farbe:c, hose:c, schuh:WEISS },o||{}));
  const s=gruppe(f.rumpf,0,0,0); box(s,.15,.12,.02,WEISS,.15,1.22,.3); box(s,.1,.05,.02,ROT,.15,1.25,.315); verschmelze(s);
  return f;
}
/* Kind (kleine Figur). o wie person(), dazu teddy:true legt einen Teddy in den Arm */
function kind(k,par,x,z,dreh,o){
  o=Object.assign({ gr:.68, farbe:[ROSA,GELB,HELLBLAU,LAUB2,ORANGE,LILA][Math.floor(zufall()*6)] },o||{});
  const f=person(k,par,x,z,dreh,o);
  if(o.teddy){ const t=teddy(f.rumpf,.0,1.0,.36,0,.55); t.rotation.y=0; }
  return f;
}
/* Teddy, sitzend, Po bei y, schaut nach +z. gr Standard 1 (etwa 0,7 hoch). Rückgabe Gruppe */
function teddy(par,x,y,z,dreh,gr,farbe,schleife){
  const g=gruppe(par,x,y,z); g.rotation.y=dreh||0; g.scale.setScalar(gr||1); const F=farbe===undefined?0xb87a40:farbe, F2=0xe8c090;
  ball(g,.22,F,0,.22,0,1,1.1,.9); ball(g,.13,F2,0,.2,.15,1,1.2,.5);
  ball(g,.17,F,0,.52,0); ball(g,.08,F2,0,.49,.14,1.1,.8,.8); ball(g,.03,SCHWARZ,0,.51,.21);
  [-1,1].forEach(v=>{ ball(g,.065,F,v*.12,.66,0); ball(g,.035,F2,v*.12,.66,.04); ball(g,.025,SCHWARZ,v*.06,.57,.15);
    ball(g,.08,F,v*.2,.28,.07,1,1.5,1); ball(g,.09,F,v*.12,.06,.14,1,.8,1.4); ball(g,.05,F2,v*.12,.06,.26,1,1,.3); });
  if(schleife!==undefined){ [-1,1].forEach(v=>ball(g,.06,schleife,v*.06,.38,.12,1.2,.8,.6)); ball(g,.03,schleife,0,.38,.14); }
  verschmelze(g); return g;
}
/* Krankenbett (weiß, mit Rädern, Gitter), Kopfende bei -x, Fuß bei y=0, Länge 2.3, Breite 1.1.
   o: { decke (Farbe), kissen (Farbe), gitter (true), drin: (g)=>{} legt etwas hinein (Oberfläche bei y=.82) }. Hindernis selbst setzen. */
function krankenbett(par,x,z,dreh,o){
  o=o||{}; const g=gruppe(par,x,0,z); g.rotation.y=dreh||0;
  box(g,2.2,.14,1.0,METALL,0,.42,0); [-1,1].forEach(a=>[-1,1].forEach(v=>{ walze(g,.035,.34,METALL2,a*.95,.24,v*.42); ball(g,.07,DUNKEL,a*.95,.07,v*.42,1,1,.6); }));
  box(g,2.1,.24,.96,WEISS,0,.6,0); box(g,1.5,.1,1.0,o.decke===undefined?HIMMEL:o.decke,.28,.75,0); box(g,1.52,.05,1.02,deckenRand(o.decke),.28,.8,0);
  box(g,.45,.16,.7,o.kissen===undefined?WEISS:o.kissen,-.78,.79,0);
  box(g,.1,1.1,1.06,WEISS,-1.12,.82,0); box(g,.12,.12,1.1,METALL,-1.12,1.4,0); box(g,.1,.75,1.06,WEISS,1.12,.62,0); box(g,.12,.1,1.1,METALL,1.12,1.0,0);
  if(o.gitter!==false) [-1,1].forEach(v=>{ box(g,1.3,.05,.05,METALL,-.25,1.08,v*.5); for(let i=0;i<5;i++) walze(g,.02,.28,METALL,-.8+i*.27,.94,v*.5); });
  if(o.drin) o.drin(g);
  return g;
}
function deckenRand(c){ return c===undefined?0xc8e6f8:c; }
/* Rollstuhl, Räder auf dem Boden, Sitz zeigt nach +z. gr Standard 1. Rückgabe Gruppe */
function rollstuhl(par,x,z,dreh,gr,farbe){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh||0; g.scale.setScalar(gr||1); const c=farbe===undefined?BLAU:farbe;
  [-1,1].forEach(v=>{ const r=ring(g,.4,.04,SCHWARZ,v*.36,.44,-.1); r.rotation.y=Math.PI/2; const r2=ring(g,.33,.015,METALL,v*.4,.44,-.1); r2.rotation.y=Math.PI/2;
    ball(g,.08,SCHWARZ,v*.26,.08,.38,.6,1,1); strich(g,[v*.3,.48,-.2],[v*.3,.48,.38],.025,METALL); strich(g,[v*.3,.48,.38],[v*.26,.12,.38],.022,METALL); strich(g,[v*.3,.48,-.2],[v*.3,1.15,-.3],.025,METALL); strich(g,[v*.3,.75,-.2],[v*.3,.75,.25],.02,METALL); });
  box(g,.6,.07,.55,c,0,.52,.08); box(g,.6,.5,.05,c,0,.86,-.24); box(g,.4,.04,.16,METALL2,0,.18,.48);
  return g;
}
/* Stationsflur-Wand mit Handlauf: einfache Leiste in Mint auf Hüfthöhe (für Raumwände). par = Wandgruppe, von (x1,z1) bis (x2,z2) */
function handlauf(par,x1,z1,x2,z2,farbe){ strich(par,[x1,.95,z1],[x2,.95,z2],.045,farbe===undefined?HELLHOLZ:farbe); }
/* Großes rotes Kreuz vermeiden (Schutzzeichen): Klinikzeichen ist ein weißes Herz auf Türkis. Bild für Schilder */
function herzBild(grund,herz){
  return bild(128,128,(g)=>{ g.fillStyle=grund||'#2fa3a8'; g.fillRect(0,0,128,128); g.fillStyle=herz||'#ffffff'; g.beginPath(); g.moveTo(64,104); g.bezierCurveTo(14,70,18,26,46,26); g.bezierCurveTo(58,26,64,36,64,42); g.bezierCurveTo(64,36,70,26,82,26); g.bezierCurveTo(110,26,114,70,64,104); g.fill(); });
}
/* Rettungshubschrauber, Kufen auf dem Boden, Nase +x, Länge etwa 8.6, Höhe etwa 3.3 (gr 1). Rot mit weißen Streifen, ohne Schriftzug.
   Rückgabe { g, rotor, heckrotor, tuer, lichter(an,t) }. tuer: Schiebetür an der Seite +z (tuer.position.x von 0 bis -1.5 öffnet).
   Rotoren drehen sich nicht von selbst: in der Bildschleife rotor.rotation.y und heckrotor.rotation.z setzen. Hindernis selbst setzen. */
function hubschrauber(par,x,z,dreh,o){
  o=o||{}; const g=gruppe(par,x,0,z); g.rotation.y=dreh||0; g.scale.setScalar(o.gr||1); g.userData.lebendig=true; const R=o.farbe===undefined?0xd8322a:o.farbe;
  const r=gruppe(g,0,0,0);
  /* Kufen */
  [-1,1].forEach(v=>{ walze(r,.07,4.2,METALL2,.2,.12,v*1.0).rotation.z=Math.PI/2; ball(r,.07,METALL2,2.3,.18,v*1.0); [-1.0,1.3].forEach(a=>strich(r,[a,.12,v*1.0],[a+.1,1.0,v*.6],.06,METALL2)); });
  /* Rumpf */
  ball(r,1.25,R,.6,1.85,0,1.85,.95,.92); box(r,2.6,.8,2.1,R,.2,1.3,0); ball(r,.9,WEISS,-.2,1.25,0,2.2,.5,1.02);
  box(r,3.2,.18,2.26,WEISS,.4,1.62,0);
  /* Glaskanzel vorn */
  ball(r,.95,mat(0x7ac0e8,{emissive:0x14405a}),1.95,2.0,0,1.05,.75,.82);
  /* Heckausleger, Leitwerk */
  strich(r,[-1.4,2.15,0],[-5.0,2.45,0],.32,R); strich(r,[-3.4,2.3,0],[-5.0,2.45,0],.33,WEISS);
  box(r,.7,1.25,.12,R,-5.05,3.0,0).rotation.z=-.25; box(r,.9,.08,1.3,R,-4.6,2.45,0);
  /* Triebwerk oben */
  box(r,2.2,.55,1.1,0xb8b8c0,-.3,2.95,0); ball(r,.32,DUNKEL,-1.45,2.95,0,.4,1,1); walze(r,.16,.6,METALL2,.2,3.4,0);
  /* Fenster hinten, Rücklicht, Herz am Heck */
  [-1,1].forEach(v=>{ box(r,1.0,.6,.04,mat(0x7ac0e8,{emissive:0x14405a}),-.2,2.05,v*1.12); ball(r,.06,ROT,-5.2,2.6,v*.1); });
  verschmelze(r);
  const herz=new THREE.Mesh(new THREE.PlaneGeometry(.75,.75),new THREE.MeshLambertMaterial({map:herzBild('#d8322a'),transparent:true})); herz.position.set(-3.2,2.4,.34); g.add(herz);
  const herz2=herz.clone(); herz2.position.z=-.34; herz2.rotation.y=Math.PI; g.add(herz2);
  /* Schiebetür an der Seite +z: in einer Gruppe, damit sie sich verschieben lässt */
  const tuer=gruppe(g,0,0,0); tuer.userData.lebendig=true; const t2=gruppe(tuer,0,0,0);
  box(t2,1.5,1.5,.08,R,.35,1.75,1.16); box(t2,1.0,.55,.04,mat(0x7ac0e8,{emissive:0x14405a}),.35,2.15,1.21); box(t2,.3,.06,.06,METALL,-.2,1.6,1.22); box(t2,1.5,.14,.09,WEISS,.35,1.62,1.17);
  verschmelze(t2);
  /* Rotor oben (vier Blätter) und Heckrotor */
  const rotor=gruppe(g,.2,3.75,0); rotor.userData.lebendig=true; walze(rotor,.22,.25,DUNKEL,0,0,0);
  for(let i=0;i<4;i++){ const b=box(rotor,4.4,.05,.3,DUNKEL,2.25,.1,0); const h=gruppe(rotor,0,0,0); h.rotation.y=i*Math.PI/2; h.add(b); }
  const heckrotor=gruppe(g,-5.15,3.0,.18); heckrotor.userData.lebendig=true; [0,1].forEach(i=>{ const b=box(heckrotor,.12,1.2,.04,DUNKEL,0,0,0); b.rotation.z=i*Math.PI/2; });
  /* Warnlichter */
  const lm=[mat(0xff3020,{emissive:0x000000}).clone(), mat(0xffffff,{emissive:0x000000}).clone()];
  const l1=box(g,.14,.1,.14,lm[0],-.3,3.28,.4), l2=box(g,.14,.1,.14,lm[1],-5.25,2.7,0); l1.castShadow=l2.castShadow=false;
  const lichter=(an,t)=>{ const u=(t||0)%1.2; lm[0].emissive.setHex(an&&u<.15?0xff2010:0x000000); lm[1].emissive.setHex(an&&u>.6&&u<.7?0xffffff:0x000000); };
  return { g, rotor, heckrotor, tuer, lichter };
}
/* Krankenwagen, Räder auf dem Boden, vorn +x, Länge etwa 6, Breite 2.3, Höhe 2.9. Weiß mit rot-gelben Streifen, ohne Schriftzug.
   Rückgabe { g, raeder, blaulicht(an,t) }. Hindernis selbst setzen. */
function krankenwagen(par,x,z,dreh,o){
  o=o||{}; const g=gruppe(par,x,0,z); g.rotation.y=dreh||0; g.scale.setScalar(o.gr||1); g.userData.lebendig=true; const r=gruppe(g,0,0,0);
  box(r,4.2,2.3,2.3,WEISS,-.8,1.55,0); box(r,1.8,1.3,2.2,WEISS,2.1,1.05,0); box(r,1.2,.9,2.15,WEISS,1.9,2.0,0);
  box(r,.9,.75,2.17,mat(0x7ac0e8,{emissive:0x14405a}),2.3,1.95,0);
  [-1,1].forEach(v=>{ box(r,6.0,.22,.03,ROT,.1,1.0,v*1.16); box(r,4.2,.14,.03,GELB,-.8,1.22,v*1.16); box(r,.7,.6,.03,mat(0x7ac0e8,{emissive:0x14405a}),1.9,1.95,v*1.09);
    ball(r,.13,0xfff2a0,3.0,.95,v*.8,.35,.9,1.2); box(r,.06,.18,.3,ROT,-2.92,1.0,v*.85); box(r,.2,.14,.2,DUNKEL,2.4,1.9,v*1.2); });
  box(r,.18,.3,2.32,DUNKEL,3.02,.55,0); box(r,.18,.3,2.32,DUNKEL,-2.92,.45,0); box(r,.05,2.0,.03,METALL2,-2.92,1.6,0);
  verschmelze(r);
  const herz=new THREE.Mesh(new THREE.PlaneGeometry(.9,.9),new THREE.MeshLambertMaterial({map:herzBild('#ffffff','#d8322a'),transparent:true})); herz.position.set(-.8,1.85,1.17); g.add(herz);
  const herz2=herz.clone(); herz2.position.z=-1.17; herz2.rotation.y=Math.PI; g.add(herz2);
  const raeder=[]; [-1.8,2.0].forEach(px=>[-1,1].forEach(v=>{ const w=gruppe(g,px,.45,v*1.08); walze(w,.45,.32,SCHWARZ,0,0,0).rotation.x=Math.PI/2; walze(w,.22,.35,METALL,0,0,0).rotation.x=Math.PI/2; verschmelze(w); raeder.push(w); }));
  const licht=[-1,1].map(v=>{ const m=mat(v<0?0x2a58c8:0x2a58c9,{emissive:0x000000}).clone(); const l=gruppe(g,1.9,2.55,v*.6); l.userData.lebendig=true; box(l,.35,.2,.5,m,0,0,0); const s=schein(l,'rgba(80,150,255,.9)',0,.15,0,1.8); s.visible=false; return { m, s }; });
  const blaulicht=(an,t)=>licht.forEach((l,i)=>{ const hell=an&&(Math.sin((t||0)*9+i*Math.PI)>0); l.s.visible=hell; l.m.emissive.setHex(hell?0x3070ff:0x000000); });
  return { g, raeder, blaulicht };
}
/* Infusionsständer ohne Nadel und Schlauch (nur Deko): Stange auf Rollfuß, Beutel mit klarer Flüssigkeit */
function staender(par,x,z){
  const g=gruppe(par,x,0,z); [0,1,2,3,4].forEach(i=>{ const a=i*1.257; strich(g,[0,.1,0],[Math.cos(a)*.3,.06,Math.sin(a)*.3],.025,METALL); ball(g,.04,DUNKEL,Math.cos(a)*.3,.04,Math.sin(a)*.3); });
  walze(g,.025,1.9,METALL,0,1.05,0); strich(g,[-.2,1.95,0],[.2,1.95,0],.018,METALL); box(g,.2,.3,.06,0xdff0f8,.16,1.75,0); return g;
}
return { HOLZ, HOLZ2, HOLZ3, HELLHOLZ, LAUB, LAUB2, LAUB3, TANNE, TANNE2, RINDE, STEIN, STEIN2, ROT, GRUEN, DUNKELGRUEN, BLAU, HELLBLAU, DUNKELBLAU, GELB, NEON, ORANGE, BRAUN, PAPPE, CREME, WEISS, SCHWARZ, GOLD, METALL, METALL2, DUNKEL, HAUT,
  MINT, TUERKIS, KITTEL, ROSA, LILA, HIMMEL,
  dielenBild, bretterBild, pflasterBild, kornBild, fliesenBild, ziegelBild, putzBild, tafel, mauer, huelle, zahlenschloss, viele, sparsam, tanne, laubbaum, busch, stein, wiesenschmuck, vogel, falter, freiluft, mensch, person, arzt, pflege, kind, teddy,
  regal, warenreihe, karton, haus, lampe, topfblume, krankenbett, rollstuhl, handlauf, herzBild, hubschrauber, krankenwagen, staender };
})();

/* Raum 1: Der Empfang. Helle Eingangshalle mit großen Fenstern (Sonne, Blick auf Stadt und Bäume), hellem Fliesenboden,
   Wandband in Mint und Türkis, Klinikzeichen (weißes Herz auf Türkis) über dem Empfangstresen.
   Leben: Pflegekraft am Tresen winkt, Kinder mit Teddys warten auf den Stühlen, ein Kind mit Teddy im Rollstuhl,
   eine Mutter mit Kind am Tresen, eine Ärztin geht langsam durch die Halle, Verkäufer im Kiosk, Fische im Aquarium.
   Gegenstände 1 bis 8 wie im 2D-Szenario, 9 (Aquarium) und 10 (Kiosk) sind neu.
   Ausgang: automatische Glas-Schiebetür zu den Stationen in der Rückwand bei x = 10, zwei Glasflügel gleiten in die Wand,
   dahinter ein heller Flur. Das Zahlenschloss hängt links neben der Tür. */
RAEUME3D.krankenhaus[0] = (function(){
const { HOLZ2, HOLZ3, HELLHOLZ, LAUB, LAUB2, LAUB3, ROT, GRUEN, BLAU, HELLBLAU, GELB, ORANGE, CREME, WEISS, SCHWARZ, METALL, METALL2, DUNKEL, HAUT,
  MINT, TUERKIS, ROSA, LILA, HIMMEL } = KH;
const B=36, T=27, H=6.4, HINTEN=-13.5;
const AX=10;                      /* Mitte der Glas-Schiebetür */
const HELLMINT=0xd4f2e8, KACHEL=0xeef4f0;

const hell=m=>{ m.castShadow=false; return m; };
const flach=m=>{ m.rotation.x=Math.PI/2; return m; };   /* Walze nach vorn bzw. Ring flach legen */
const quer=m=>{ m.rotation.z=Math.PI/2; return m; };    /* Walze entlang x */
const ohneSchatten=g=>g.traverse(m=>{ if(m.isMesh) m.castShadow=false; });
const lebt=(par,x,y,z)=>{ const g=gruppe(par,x,y,z); g.userData.lebendig=true; return g; };
const schrift=(g,text,px,farbe,x,y)=>{ g.fillStyle=farbe; g.font='700 '+px+'px Andika, Arial, sans-serif'; g.textAlign='center'; g.textBaseline='middle'; g.fillText(text,x,y); };

/* ---------- Bilder ---------- */
/* Blick aus dem Fenster: Himmel, Sonne, Wolken, Stadthäuser und Bäume */
function aussichtBild(){
  return bild(256,256,(g)=>{ const v=g.createLinearGradient(0,0,0,200); v.addColorStop(0,'#7cc4f4'); v.addColorStop(1,'#f4fbf0'); g.fillStyle=v; g.fillRect(0,0,256,256);
    g.fillStyle='rgba(255,236,140,.5)'; g.beginPath(); g.arc(60,50,40,0,7); g.fill(); g.fillStyle='#ffe25a'; g.beginPath(); g.arc(60,50,24,0,7); g.fill();
    g.fillStyle='#ffffff'; [[150,50,18],[172,44,24],[196,54,16],[110,96,11],[126,92,15]].forEach(([x,y,r])=>{ g.beginPath(); g.arc(x,y,r,0,7); g.fill(); });
    [[6,150,'#f0c890',60],[96,128,'#c8dce8',58],[176,156,'#f4a890',70]].forEach(([x,y,f,b])=>{ g.fillStyle=f; g.fillRect(x,y,b,120); g.fillStyle='#b8573a'; g.fillRect(x-3,y-8,b+6,10);
      for(let i=0;i<3;i++) for(let j=0;j<3;j++){ g.fillStyle=(i+j)%3?'#5a90c0':'#ffe8a0'; g.fillRect(x+8+i*(b-16)/3,y+12+j*26,(b-16)/3-8,16); } });
    [[80,192,26],[160,198,30],[236,190,24],[20,204,20]].forEach(([x,y,r])=>{ g.fillStyle='#7a5030'; g.fillRect(x-4,y,8,46); g.fillStyle='#4f9a38'; g.beginPath(); g.arc(x,y,r,0,7); g.fill(); g.fillStyle='#78bc54'; g.beginPath(); g.arc(x-7,y-8,r*.55,0,7); g.fill(); });
    g.fillStyle='#8ac050'; g.fillRect(0,230,256,26); g.fillStyle='#b8b4aa'; g.fillRect(0,244,256,12); });
}
/* Informationstafel: blauer Kopf mit INFO, drei Zeilen mit Punkt und Pfeil */
function infoBild(){
  return bild(512,384,(g)=>{ g.fillStyle='#ffffff'; g.fillRect(0,0,512,384); g.fillStyle='#2a7ab0'; g.fillRect(0,0,512,92); schrift(g,'INFO',70,'#ffffff',256,50);
    [['#d83a2a',156],['#3a9a4a',236],['#2a5ab0',316]].forEach(([f,y])=>{ g.fillStyle=f; g.beginPath(); g.arc(64,y,26,0,7); g.fill();
      g.fillStyle='#8a96a0'; g.fillRect(112,y-8,250,16); g.fillRect(112,y+16,160,10);
      g.fillStyle=f; g.beginPath(); g.moveTo(400,y-30); g.lineTo(462,y); g.lineTo(400,y+30); g.fill(); g.fillRect(380,y-10,30,20); }); });
}
/* Plakat zum Händewaschen: Hand mit Seifenblasen und Wassertropfen */
function haendeBild(){
  return bild(384,512,(g)=>{ g.fillStyle='#eaf8ff'; g.fillRect(0,0,384,512); g.strokeStyle='#2a7ab0'; g.lineWidth=14; g.strokeRect(7,7,370,498);
    /* Hand */
    g.fillStyle='#f4c8a0'; g.strokeStyle='#a0704a'; g.lineWidth=5; g.lineJoin='round';
    const finger=(x,y,b,h)=>{ g.beginPath(); g.moveTo(x,y+h); g.lineTo(x,y+b/2); g.arc(x+b/2,y+b/2,b/2,Math.PI,0); g.lineTo(x+b,y+h); g.closePath(); g.fill(); g.stroke(); };
    finger(110,96,40,170); finger(152,72,40,190); finger(194,82,40,180); finger(236,112,36,150);
    g.beginPath(); g.moveTo(104,250); g.lineTo(276,250); g.lineTo(276,330); g.quadraticCurveTo(270,400,190,404); g.quadraticCurveTo(110,400,104,330); g.closePath(); g.fill(); g.stroke();
    g.beginPath(); g.moveTo(272,300); g.quadraticCurveTo(320,240,334,262); g.quadraticCurveTo(344,280,300,340); g.lineTo(272,340); g.closePath(); g.fill(); g.stroke();
    g.fillStyle='#f4c8a0'; g.fillRect(108,240,164,30);
    /* Seifenblasen */
    [[70,120,26],[56,214,18],[318,140,22],[330,210,14],[80,300,20],[300,90,12],[200,250,16],[160,300,20]].forEach(([x,y,r])=>{ g.fillStyle='rgba(255,255,255,.8)'; g.strokeStyle='#7ab8e8'; g.lineWidth=4; g.beginPath(); g.arc(x,y,r,0,7); g.fill(); g.stroke();
      g.fillStyle='#ffffff'; g.beginPath(); g.arc(x-r*.35,y-r*.35,r*.25,0,7); g.fill(); });
    g.fillStyle='#4aa8e8'; [[150,40],[210,30],[260,46]].forEach(([x,y])=>{ g.beginPath(); g.moveTo(x,y-14); g.quadraticCurveTo(x+12,y+4,x,y+12); g.quadraticCurveTo(x-12,y+4,x,y-14); g.fill(); });
    schrift(g,'Hände waschen!',40,'#2a7ab0',192,456); });
}
function schildBild(text,grund,farbe){ return bild(512,112,(g)=>{ g.fillStyle=grund; g.fillRect(0,0,512,112); g.strokeStyle='#ffffff'; g.lineWidth=8; g.strokeRect(8,8,496,96); schrift(g,text,64,farbe,256,60); }); }

/* ---------- sitzendes Kind (auf einem Stuhl oder im Rollstuhl), Sitzfläche bei y, Blick nach +z ---------- */
function sitzkind(k,par,x,y,z,dreh,o){
  o=o||{}; const g=gruppe(par,x,y,z); g.rotation.y=dreh||0; g.userData.lebendig=true; g.scale.setScalar(o.gr||1);
  const K=o.farbe===undefined?ROSA:o.farbe, HO=o.hose===undefined?0x3b4a6b:o.hose, HH=o.haut||HAUT;
  const r=gruppe(g,0,0,0);
  [-1,1].forEach(v=>{ strich(r,[v*.1,.09,-.04],[v*.1,.09,.36],.08,HO); strich(r,[v*.1,.09,.36],[v*.1,-.27,.4],.07,HO); ball(r,.085,o.schuh===undefined?WEISS:o.schuh,v*.1,-.31,.46,1,.7,1.5); });
  ball(r,.17,HO,0,.08,0,1.15,.55,1.1);
  rohr(r,.16,.2,.44,K,0,.3,-.04,14); ball(r,.16,K,0,.52,-.04,1,.5,1);
  verschmelze(r);
  const kopf=gruppe(g,0,.76,-.02), k2=gruppe(kopf,0,0,0);
  ball(k2,.21,HH,0,0,0); ball(k2,.045,0xd89868,0,-.03,.21);
  [-1,1].forEach(v=>{ ball(k2,.03,SCHWARZ,v*.075,.04,.19); ball(k2,.04,0xe89080,v*.13,-.06,.16,1,.7,.5); ball(k2,.05,HH,v*.21,0,0,.6,1,.8); });
  const mund=ring(k2,.055,.012,0x8a3020,0,-.07,.195,Math.PI); mund.rotation.z=Math.PI;
  ball(k2,.22,o.haar===undefined?HOLZ2:o.haar,0,.06,-.04,1.02,.96,1);
  if(o.zoepfe) [-1,1].forEach(v=>ball(k2,.07,o.haar===undefined?HOLZ2:o.haar,v*.22,-.06,-.06,1,1.4,1));
  verschmelze(k2);
  const arme=[-1,1].map(v=>{ const a=gruppe(g,v*.2,.5,-.04), a2=gruppe(a,0,0,0); strich(a2,[0,0,0],[-v*.06,-.26,.3],.06,K); ball(a2,.065,HH,-v*.07,-.28,.34); verschmelze(a2); return a; });
  if(o.teddy) KH.teddy(g,0,.04,.3,0,.42,o.teddyFarbe,o.schleife);
  return { g, kopf, armL:arme[0], armR:arme[1] };
}

/* ---------- Ausgang: die Glas-Schiebetür zu den Stationen ---------- */
function baueTuer(k,sc,hinten){
  const Z=HINTEN;
  /* heller Flur dahinter: Boden, Wände mit Mint-Band und Handlauf, Fenster am Ende, Lampe, ein Bett am Rand */
  const fl=gruppe(hinten,0,0,0);
  const wt=KH.putzBild('#f6faf6');
  KH.tafel(hinten,wt,6.4,6.4,AX,3.2,Z-6.0);
  [-1,1].forEach(v=>{ const w=KH.tafel(hinten,wt,5.6,6.4,AX+v*2.9,3.2,Z-3.2); w.rotation.y=-v*Math.PI/2; });
  hell(box(fl,5.8,.04,5.6,0xdfe8e4,AX,-.012,Z-3.2)); hell(box(fl,1.2,.02,5.4,MINT,AX,.012,Z-3.1));
  [-1,1].forEach(v=>{ box(fl,.06,.25,5.4,TUERKIS,AX+v*2.84,1.3,Z-3.2); box(fl,.08,1.1,5.4,HELLMINT,AX+v*2.85,.55,Z-3.2); box(fl,.1,.08,5.4,HELLHOLZ,AX+v*2.8,.95,Z-3.2);
    [-2.0,-4.2].forEach(z=>ball(fl,.18,mat(0xfff2c0,{emissive:0xc8a850}),AX+v*2.72,3.6,Z+z,.7,1,1)); });
  box(fl,5.7,.25,.06,TUERKIS,AX,1.3,Z-5.94); box(fl,5.7,1.1,.08,HELLMINT,AX,.55,Z-5.95);
  box(fl,2.5,2.1,.1,WEISS,AX,2.9,Z-5.93); KH.tafel(hinten,aussichtBild(),2.2,1.8,AX,2.9,Z-5.86); box(fl,.08,1.8,.05,WEISS,AX,2.9,Z-5.83); box(fl,2.8,.12,.4,HELLHOLZ,AX,1.8,Z-5.78);
  KH.krankenbett(fl,AX+1.85,Z-3.4,Math.PI/2,{ decke:HELLMINT, gitter:false });
  KH.topfblume(fl,AX-2.3,0,Z-5.4,ROSA,1.6);
  KH.lampe(fl,AX,4.0,Z-3.0,TUERKIS,.6);
  verschmelze(fl); ohneSchatten(fl);
  /* Rahmen in Aluminium, Kopfteil mit Bewegungsmelder, Schild darüber */
  const r=gruppe(hinten,AX,0,Z);
  [-1,1].forEach(v=>{ box(r,.32,3.95,.62,METALL,v*2.16,1.97,0); box(r,.36,.3,.66,METALL2,v*2.16,.15,0); });
  box(r,4.64,.42,.62,METALL,0,3.98,0); box(r,4.3,.08,.66,TUERKIS,0,3.82,0); box(r,3.9,.04,.6,METALL2,0,.02,-.1);
  box(r,.7,.22,.22,DUNKEL,0,4.06,.36); box(r,.5,.08,.04,0x3a4a5a,0,4.0,.48);
  verschmelze(r);
  const melder=lebt(hinten,AX+.2,4.0,Z+.5); const lm=mat(0x40e060,{emissive:0x000000}).clone(); hell(ball(melder,.045,lm,0,0,0));
  KH.tafel(hinten,schildBild('STATIONEN','#2fa3a8','#ffffff'),2.6,.58,AX,4.75,Z+.04);
  /* zwei Glasflügel: in der Wand verschiebbar, gleiten beim Öffnen seitlich in die Wand */
  const glas=basis(0xcfeefa,{transparent:true,opacity:.32,depthWrite:false});
  const fluegel=v=>{ /* v=-1 links, +1 rechts */
    const f=lebt(hinten,AX+v*.94,0,Z-.22);
    hell(box(f,1.86,3.62,.04,glas,0,1.86,0));
    box(f,1.9,.1,.1,METALL,0,3.67,0); box(f,1.9,.16,.1,METALL,0,.08,0); [-1,1].forEach(s=>box(f,.08,3.66,.1,METALL,s*.91,1.85,0));
    box(f,1.76,.12,.06,MINT,0,1.25,0); box(f,1.76,.06,.06,TUERKIS,0,1.42,0);
    verschmelze(f); return f; };
  const links=fluegel(-1), rechts=fluegel(1);
  /* Zahlenschloss gut sichtbar links neben der Tür auf einer türkisen Platte */
  const zs=gruppe(hinten,AX-3.0,0,Z);
  box(zs,1.5,1.3,.1,TUERKIS,0,1.7,.06); box(zs,1.6,.08,.14,WEISS,0,2.38,.06); box(zs,1.6,.08,.14,WEISS,0,1.02,.06);
  const s=KH.zahlenschloss(zs,0,1.68,.25); s.scale.setScalar(1.3); verschmelze(zs);
  const glanz=schein(hinten,'rgba(255,225,110,.4)',AX-3.0,1.7,Z+.7,1.3);
  const licht=new THREE.PointLight(0xfff6e0,.35,9,1.5); licht.position.set(AX,3.3,Z-2.6); sc.add(licht);
  k.kasten(AX,-12.95,4.8,1.0); /* geschlossene Tür */
  return ausgang(k,{ name:'Glas-Schiebetür', einfach:'Glas-Tür', steh:[AX+1.0,-10.9], durch:[AX,-15.6],
    treffer:{x:AX,y:2.0,z:-12.9,b:4.4,h:4.0,t:.9}, schildOben:[AX,5.6,-12.6], glanz:[AX,2.0,-12.6],
    bewege:(auf,t)=>{ const a=Math.max(0,Math.min(1,(auf-.05)/.88)), w=1.9*a*a*(3-2*a); links.position.x=AX-.94-w; rechts.position.x=AX+.94+w;
      glanz.visible=auf<.05; licht.intensity=.35+.55*auf; lm.emissive.setHex(auf>.02||Math.sin((t||0)*3)>.6?0x30c050:0x000000); } });
}

/* ---------- Wandschmuck ---------- */
function fenster(par,glas,x,z,dreh){
  const g=gruppe(par,x,3.15,z); g.rotation.y=dreh;
  const p=new THREE.Mesh(new THREE.PlaneGeometry(2.8,2.7),glas); p.position.set(0,0,.06); g.add(p);
  [-1.45,0,1.45].forEach(a=>box(g,a?.18:.09,2.9,.14,WEISS,a,0,.11)); [-1.4,.35,1.4].forEach(y=>box(g,3.08,y===.35?.09:.18,.14,WEISS,0,y,.11));
  box(g,3.3,.12,.42,WEISS,0,-1.52,.22); box(g,3.3,.05,.44,MINT,0,-1.6,.23);
}
/* Wandband in Mint und Türkis oben an allen Wänden, sanfte Welle aus Kreisen darunter */
function wandband(g,x1,x2,z){
  box(g,x2-x1,.34,.06,TUERKIS,(x1+x2)/2,5.25,z+.04); box(g,x2-x1,.12,.07,MINT,(x1+x2)/2,5.0,z+.045);
}

/* ---------- Möbel und Deko am Boden ---------- */
function saeule(k,sc,x,z){
  const g=gruppe(sc,x,0,z);
  walze(g,.44,H,WEISS,0,H/2,0); walze(g,.55,.3,TUERKIS,0,.15,0); walze(g,.46,.5,MINT,0,1.25,0); walze(g,.47,.06,WEISS,0,1.25,0); walze(g,.47,.2,MINT,0,5.2,0); walze(g,.56,.2,TUERKIS,0,H-.1,0);
  verschmelze(g); k.kreis(x,z,.56); k.verdecker(g,x,z,.55);
}
function muelleimer(par,x,z,f){ rohr(par,.26,.22,.75,f,x,.38,z,12); walze(par,.28,.08,WEISS,x,.78,z); ball(par,.05,METALL,x,.84,z); }
function schirmstaender(par,x,z){
  rohr(par,.24,.22,.7,METALL2,x,.35,z,12);
  [[GELB,.08,.05],[ROT,-.07,.06],[BLAU,0,-.08]].forEach(([f,a,c])=>{ strich(par,[x+a,.3,z+c],[x+a*1.6,1.15,z+c*1.6],.05,f); kegel(par,.09,.3,f,x+a*1.6,1.0,z+c*1.6); ring(par,.06,.02,HOLZ3,x+a*1.6,1.24,z+c*1.6,Math.PI); });
}
/* Bank an der Wand (Blick nach +z) */
function bank(par,x,z,dreh){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh||0;
  box(g,2.4,.12,.6,HELLHOLZ,0,.5,0); [-1.05,1.05].forEach(a=>box(g,.12,.46,.5,METALL2,a,.24,0)); [.82,1.02].forEach(y=>box(g,2.4,.14,.06,HELLHOLZ,0,y,-.28));
  return g;
}

/* runde Sitzinsel: Polsterring, in der Mitte ein Pflanzkübel mit kleinem Baum */
function sitzinsel(par,x,z){
  const g=gruppe(par,x,0,z);
  rohr(g,1.65,1.7,.3,WEISS,0,.15,0,24); rohr(g,1.6,1.6,.14,MINT,0,.37,0,24); flach(ring(g,1.6,.07,TUERKIS,0,.44,0));
  rohr(g,.85,.75,.95,TUERKIS,0,.48,0,18); walze(g,.78,.05,0x5a3a1e,0,.96,0);
  const b=gruppe(g,0,.95,0); KH.laubbaum(b,0,0,2.4);
  [0,1,2,3,4].forEach(i=>{ const a=i*1.257+.3; ball(g,.16,[LAUB,LAUB2,LAUB3][i%3],Math.cos(a)*.55,1.05,Math.sin(a)*.55,1.2,.8,1.2); });
  return g;
}
/* Sessel (Blick nach +z), Sitzfläche bei 0,5 */
function sessel(par,x,z,dreh,f){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh||0;
  box(g,1.1,.42,.95,f,0,.24,0); box(g,1.0,.12,.85,CREME,0,.47,.04); box(g,1.1,.85,.22,f,0,.8,-.38); [-1,1].forEach(v=>box(g,.18,.6,.95,f,v*.55,.42,0));
  [-1,1].forEach(v=>[-1,1].forEach(w=>walze(g,.04,.08,HOLZ3,v*.45,.04,w*.38))); return g;
}
/* Kinderwagen (Blick nach +x): Wanne mit Verdeck, vier Räder, Schiebegriff */
function kinderwagen(par,x,z,dreh){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh||0;
  box(g,.95,.42,.55,0x6a8ac8,0,.72,0); box(g,.85,.06,.5,WEISS,0,.95,0);
  const v=ball(g,.4,0x4a6aa8,-.3,.92,0,1,.9,.72); v.scale.set(.42,.38,.29);
  [-1,1].forEach(s=>{ [-.35,.35].forEach(a=>{ ring(g,.16,.035,SCHWARZ,a,.17,s*.3); walze(g,.03,.07,METALL,a,.17,s*.3).rotation.x=Math.PI/2; });
    strich(g,[-.35,.17,s*.28],[0,.52,s*.25],.022,METALL2); strich(g,[.35,.17,s*.28],[0,.52,s*.25],.022,METALL2); strich(g,[.4,.75,s*.25],[.75,1.15,s*.25],.025,METALL2); });
  walze(g,.04,.56,SCHWARZ,.75,1.15,0).rotation.x=Math.PI/2;
  return g;
}
/* Bobbycar (Blick nach +x) */
function bobbycar(par,x,z,dreh){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh||0;
  box(g,.7,.18,.34,ROT,0,.24,0); ball(g,.2,ROT,.3,.3,0,1.1,.7,.9); box(g,.24,.1,.3,GELB,-.15,.38,0); box(g,.08,.2,.28,ROT,-.28,.4,0);
  walze(g,.03,.2,DUNKEL,.28,.48,0); walze(g,.12,.03,WEISS,.3,.58,0);
  [-.22,.24].forEach(a=>[-1,1].forEach(s=>{ walze(g,.09,.06,SCHWARZ,a,.09,s*.2).rotation.x=Math.PI/2; }));
  return g;
}
/* langer, niedriger Pflanzkasten mit Büschen */
function pflanzkasten(par,x,z,l){
  const g=gruppe(par,x,0,z); box(g,l,.55,.8,WEISS,0,.28,0); box(g,l+.1,.07,.9,TUERKIS,0,.56,0); box(g,l-.1,.05,.7,0x5a3a1e,0,.58,0);
  const n=Math.max(2,Math.round(l/.9)); for(let i=0;i<n;i++) ball(g,.42,[LAUB,LAUB2,LAUB3][i%3],-l/2+(i+.5)*l/n,.85,0,1.1,.85,.9);
  [-.3,.4].forEach((a,i)=>ball(g,.09,[GELB,ROSA][i],a*l/2,1.25,.2));
  return g;
}

/* ---------- Raum ---------- */
function baue(k){
  const sc=k.scene;
  const h=KH.huelle(k,{ B,T,H, himmelLicht:0xf8fcff, grund:0x8a9088, staerke:.78, sonne:0xfff2d0, sonneStaerke:.42,
    wandBild:KH.putzBild('#f4f6f0'), bodenBild:KH.fliesenBild([236,238,232],'#c4cac2',4), bodenWdh:[9,6.75],
    leiste:TUERKIS, sockel:1.1, sockelFarbe:HELLMINT, oeffnung:{x:AX,b:4.0,h:3.8} });
  sc.background=new THREE.Color(0x16201e);
  const hinten=h.hinten, links=h.links, rechts=h.rechts;
  const tuer=baueTuer(k,sc,hinten);

  /* ---------- Wandband, Fenster, Klinikzeichen ---------- */
  const glas=new THREE.MeshBasicMaterial({map:aussichtBild()});
  const dh=gruppe(hinten,0,0,0), Z=HINTEN;
  wandband(dh,-18,AX-2.4,Z); wandband(dh,AX+2.4,18,Z);
  [.6,15.4].forEach(x=>{ fenster(dh,glas,x,Z,0); k.kasten(x,-13.2,3.0,.6); });
  KH.topfblume(dh,-.4,1.6,Z+.25,GELB,.8); KH.topfblume(dh,1.6,1.6,Z+.25,ROSA,.8); KH.topfblume(dh,15.4,1.6,Z+.25,LILA,.8);
  const dl=gruppe(links,0,0,0), LX=-B/2, LD=Math.PI/2, dr=gruppe(rechts,0,0,0), RX=B/2, RD=-Math.PI/2;
  [[dl,-1],[dr,1]].forEach(([g,v])=>{ box(g,.06,.34,T,TUERKIS,v*(B/2-.04),5.25,0); box(g,.07,.12,T,MINT,v*(B/2-.045),5.0,0); });
  [-9.5,-1.5,9.5].forEach(z=>fenster(dl,glas,LX,z,LD));
  [-10.5,1.0,8.5].forEach(z=>fenster(dr,glas,RX,z,RD));
  [[dl,LX+.25,-9.5,GELB],[dl,LX+.25,9.5,ROSA],[dr,RX-.25,-10.5,ROSA],[dr,RX-.25,1.0,GELB],[dr,RX-.25,8.5,LILA]].forEach(([g,x,z,f])=>KH.topfblume(g,x,1.6,z,f,.8));
  [dh,dl,dr].forEach(g=>{ KH.sparsam(g); ohneSchatten(g); });
  /* Klinikzeichen und Schild über dem Tresen */
  const herz=gruppe(hinten,-9,0,Z);
  box(herz,1.8,1.8,.12,WEISS,0,4.45,.06); KH.tafel(herz,KH.herzBild(),1.6,1.6,0,4.45,.13);
  KH.tafel(herz,schildBild('EMPFANG','#ffffff','#2fa3a8'),2.8,.62,0,3.1,.05);
  verschmelze(herz);

  /* ---------- Deckenlampen ---------- */
  const lp=gruppe(sc,0,0,0);
  [[-13.5,-8.0],[-5.0,-8.5],[3.5,-8.5],[-12.0,2.5],[-2.0,1.5],[13.5,-3.0],[13.0,5.0]].forEach(([x,z],i)=>KH.lampe(lp,x,5.35,z,i%2?MINT:TUERKIS,.9));
  verschmelze(lp); ohneSchatten(lp);

  /* ---------- Säulen ---------- */
  saeule(k,sc,-6.5,6.5);

  /* ---------- Möbel und Deko am Boden ---------- */
  const v=gruppe(sc,0,0,0);
  muelleimer(v,-17.2,-12.6,TUERKIS); muelleimer(v,-16.5,-12.6,GELB); k.kasten(-16.85,-12.6,1.5,.7);
  muelleimer(v,13.2,-12.7,MINT); k.kreis(13.2,-12.7,.35);
  schirmstaender(v,16.8,12.4); k.kreis(16.8,12.4,.35);
  bank(v,17.0,-.4,-Math.PI/2); bank(v,17.0,4.6,-Math.PI/2); k.kasten(17.1,-.4,.8,2.5); k.kasten(17.1,4.6,.8,2.5);
  /* Sitzinsel mit Baum rechts zwischen Tür und Wasserspender */
  { const ins=sitzinsel(sc,11.0,-5.0); KH.sparsam(ins); k.verdecker(ins,11.0,-5.0,2.0); } k.kreis(11.0,-5.0,2.0);
  /* Leseecke vorn: zwei Sessel und ein runder Tisch mit Blumenvase */
  sessel(v,-5.9,10.6,.5,0x6ab8b0); sessel(v,-2.9,10.6,-.5,0xf2a0b4); k.kasten(-4.4,10.6,4.4,1.5);
  walze(v,.45,.06,HELLHOLZ,-4.4,.6,10.9); walze(v,.06,.56,METALL2,-4.4,.3,10.9); walze(v,.28,.04,METALL2,-4.4,.02,10.9);
  rohr(v,.09,.12,.3,HELLBLAU,-4.4,.78,10.9,10); [[0,GELB],[.08,ROSA],[-.08,LILA]].forEach(([a,f])=>ball(v,.08,f,-4.4+a,1.0,10.9));
  /* Kinderwagen vorn, Bobbycar bei der Spielecke */
  kinderwagen(v,6.8,10.4,Math.PI); k.kasten(6.8,10.4,1.8,.9);
  bobbycar(v,-7.4,10.8,.6); k.kreis(-7.4,10.8,.45);
  /* Pflanzkästen an der Vorderkante */
  pflanzkasten(v,-14.8,12.6,4.2); k.kasten(-14.8,12.6,4.3,.9);
  pflanzkasten(v,9.0,12.6,3.6); k.kasten(9.0,12.6,3.7,.9);
  KH.sparsam(v); ohneSchatten(v);

  /* ---------- Bodenschmuck (flach, nicht fest) ---------- */
  const bd=gruppe(sc,0,0,0);
  /* Leitlinie in Mint vom Eingang zur Glas-Schiebetür */
  box(bd,.3,.008,19.5,MINT,4.2,.012,2.25); box(bd,.12,.008,19.5,TUERKIS,4.65,.014,2.25);
  { const dx=AX-4.2, dz=-12.2+7.5, l=Math.hypot(dx,dz); const s1=box(bd,.3,.008,l,MINT,4.2+dx/2,.012,-7.5+dz/2); s1.rotation.y=Math.atan2(dx,dz); }
  /* Fußmatte am Eingang vorn, Teppich in der Spielecke */
  box(bd,4.4,.01,1.4,0x5a6a68,3.0,.012,12.8);
  [[2.5,0x9ad0f0,.008],[2.0,CREME,.014],[1.5,0xb8e6a8,.02]].forEach(([r,f,y])=>walze(bd,r,.008,f,-10.8,y,7.6));
  verschmelze(bd); ohneSchatten(bd);
  /* Sonnenflecken unter den Seitenfenstern */
  const sonneTex=leuchtBild('rgba(255,226,150,.3)');
  [[-14.8,-9.5],[-14.8,-1.5],[-14.8,9.5],[14.8,-10.5],[14.8,1.0],[14.8,8.5]].forEach(([x,z])=>{ const m=new THREE.Mesh(new THREE.PlaneGeometry(6,3.6),new THREE.MeshBasicMaterial({map:sonneTex,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending})); m.rotation.x=-Math.PI/2; m.position.set(x,.05,z); sc.add(m); });

  /* ---------- Licht: zwei helle Raumlichter (mit dem Flur drei Punktlichter) ---------- */
  [[-9,4.6,-3],[8,4.6,1]].forEach(([x,y,z])=>{ const l=new THREE.PointLight(0xfff2dc,.25,17,1.5); l.position.set(x,y,z); sc.add(l); });

  /* ---------- Leben ---------- */
  const leute=gruppe(sc,0,0,0);
  /* Pflegekraft hinter dem Empfangstresen winkt */
  KH.pflege(k,leute,-9.0,-10.0,0,{ haar:0x6a3a14, winkt:true, phase:2 }); k.kreis(-9.0,-10.0,.5);
  /* Mutter mit Kind am Tresen */
  KH.person(k,leute,-11.9,-6.3,Math.PI-.25,{ rock:true, farbe:LILA, haar:0x3a2414, phase:1 }); k.kreis(-11.9,-6.3,.5);
  KH.kind(k,leute,-13.0,-5.8,2.3,{ teddy:true, farbe:GELB, haar:0xa85a20, winkt:true, phase:4 }); k.kreis(-13.0,-5.8,.4);
  /* Kinder mit Teddys warten auf den Wartestühlen (Sitzfläche bei 0,85) */
  const sitzer=[ sitzkind(k,sc,-4.42,.86,-2.9,0,{ gr:.82, farbe:ROSA, haar:0x8a4a1a, zoepfe:true, teddy:true }),
    sitzkind(k,sc,-1.58,.86,-2.9,0,{ gr:.82, farbe:HELLBLAU, haar:0x2a1a10, haut:0xc89068, teddy:true, teddyFarbe:0xe8d8c0, schleife:ROT }) ];
  /* Kind im Rollstuhl mit Teddy, winkt */
  KH.rollstuhl(sc,.9,-2.9,-.25,1,TUERKIS); k.kreis(.9,-2.9,.6);
  const rk=sitzkind(k,sc,.9,.55,-2.9,-.25,{ gr:.82, farbe:ORANGE, haar:0xd8a040, teddy:true, teddyFarbe:0xa86a38, schleife:BLAU });
  sitzer.push(rk);
  /* Familie auf der Sitzinsel: Mama, Kind mit Teddy, Opa mit Zeitung */
  sitzer.push(sitzkind(k,sc,11.0,.44,-3.55,0,{ gr:1.15, farbe:0x3a9a8a, hose:0x3b4a6b, haar:0x5a3418 }));
  sitzer.push(sitzkind(k,sc,12.25,.44,-4.05,.9,{ gr:.8, farbe:GELB, haar:0x2a1a10, haut:0xc89068, teddy:true, teddyFarbe:0xd8b080, schleife:GRUEN }));
  const opa=sitzkind(k,sc,9.55,.44,-4.4,-1.0,{ gr:1.15, farbe:0x8a6ab0, hose:0x5a5a60, haar:0xd8d8d8, schuh:HOLZ3 });
  [-1,1].forEach(v=>{ const z=gruppe(opa.g,v*.26,.42,.44); z.rotation.y=-v*.38; box(z,.52,.72,.02,0xd4d4cc,0,0,0); box(z,.48,.12,.03,0x2a7ab0,0,.27,0); [.1,0,-.1,-.2].forEach(y=>box(z,.4,.035,.03,0x8a8a84,0,y,0)); box(z,.18,.2,.03,0xc8a070,v*.1,-.22,0); }); sitzer.push(opa);
  /* Oma liest vorn im Sessel */
  const oma=sitzkind(k,sc,-2.9,.53,10.6,-.5,{ gr:1.15, farbe:ROSA, hose:0x6a5a7a, haar:0xe8e8e8, schuh:HOLZ3 });
  box(oma.g,.5,.36,.03,0x3a9ae8,0,.32,.4); sitzer.push(oma);
  /* Vater schiebt den Kinderwagen, Kind steht daneben */
  KH.person(k,leute,5.5,10.4,Math.PI/2,{ farbe:0x4a7ab8, hose:0x3a3a48, haar:0x2a1a10, phase:5 }); k.kreis(5.5,10.4,.5);
  KH.kind(k,leute,7.1,9.2,.3,{ farbe:LAUB2, haar:0xd8a040, winkt:true, phase:6, teddy:true }); k.kreis(7.1,9.2,.4);
  k.anim.push(t=>{ sitzer.forEach((s,i)=>{ s.kopf.rotation.y=Math.sin(t*.7+i*2)*.35; s.kopf.rotation.z=Math.sin(t*.5+i)*.08; });
    rk.armR.rotation.z=2.2+Math.sin(t*6)*.4; rk.armR.rotation.x=-.3;
    sitzer[0].armL.rotation.x=Math.sin(t*1.3)*.08; });
  /* Verkäufer im Kiosk */
  KH.person(k,leute,12.0,7.55,0,{ farbe:GELB, hose:0x4a5a7a, haar:0x5a3418, phase:3 });
  /* eine Ärztin geht langsam durch die Halle (nicht fest); die Figur schaut nach +z, laeufer() erwartet +x */
  const weg=gruppe(sc,0,0,0), gang=KH.arzt(k,weg,0,0,Math.PI/2,{ haar:0x8a5a28, rock:true, ruhig:true });
  const mappe=gruppe(gang.armL,-.18,-.6,.08); box(mappe,.06,.44,.34,TUERKIS,0,0,0); box(mappe,.07,.36,.28,WEISS,.01,0,0);
  laeufer(k,weg,[[-12.5,-4.6],[6.5,-4.6],[6.5,1.5],[-12.5,1.5]],.75,2.0,5);
  k.anim.push(t=>{ gang.armR.rotation.x=Math.sin(t*3.2)*.35; gang.kopf.rotation.y=Math.sin(t*.6)*.25; });

  /* kleine Teile der Figuren werfen keinen Schatten */
  [...leute.children,weg.children[0]].forEach(f=>{ const rumpf=f&&f.children[0]; if(rumpf) rumpf.children.slice(1).forEach(ohneSchatten); });
  sitzer.forEach(s=>{ s.kopf.traverse(m=>{ if(m.isMesh) m.castShadow=false; }); });

  return { tuer, start:[1.0,3.5] };
}

/* Verstecke für die Edelsteine */
const verstecke=[[-15.6,-11.6],[-12.6,-11.8],[-6.2,-11.6],[2.6,-11.4],[7.0,-9.2],[14.6,-11.4],[-15.0,-6.6],[-7.2,-4.0],[-5.8,-1.2],[2.4,-4.4],
  [8.4,-6.9],[15.0,-7.6],[-14.6,1.6],[-8.0,4.8],[-13.6,10.2],[-8.8,12.6],[5.6,8.0],[9.8,11.4],[15.4,10.4],[14.6,2.2]];

/* Gegenstände: Reihenfolge = ort 1 bis 10. steh = Platz der Figur davor, treffer = Tippfläche [Breite, Höhe, Tiefe] */
const gegenstaende=[
  { x:-14.6, z:HINTEN, wand:'hinten', steh:[-14.6,-11.3], kasten:[3.0,.8], treffer:[3.0,2.6,.8], trefferY:1.7, baue(g){ /* 1 Informationstafel */
      box(g,2.9,2.24,.1,0x2a7ab0,0,3.0,.08); KH.tafel(g,infoBild(),2.7,2.02,0,3.0,.14);
      [-1.45,1.45].forEach(a=>box(g,.12,2.36,.16,METALL,a,3.0,.1)); [1.86,4.14].forEach(y=>box(g,3.02,.12,.16,METALL,0,y,.1));
      box(g,1.2,.1,.24,METALL2,0,1.72,.16); [-.3,0,.3].forEach((a,i)=>box(g,.24,.32,.03,[MINT,GELB,ROSA][i],a,1.88,.22));
      ohneSchatten(g); } },
  { x:-3.6, z:HINTEN, wand:'hinten', steh:[-3.6,-11.3], kasten:[1.8,.8], treffer:[1.8,1.8,.7], trefferY:2.8, baue(g,k){ /* 2 Wanduhr */
      const u=gruppe(g,0,3.7,0);
      flach(walze(u,.75,.1,WEISS,0,0,.08)); ring(u,.75,.09,TUERKIS,0,0,.13); ring(u,.66,.025,MINT,0,0,.14);
      for(let i=0;i<12;i++){ const a=i*Math.PI/6; box(u,i%3?.04:.07,i%3?.12:.2,.03,DUNKEL,Math.sin(a)*.55,Math.cos(a)*.55,.15).rotation.z=-a; }
      const st=gruppe(u,0,0,.17); st.rotation.z=-.6; box(st,.06,.36,.03,DUNKEL,0,.16,0);
      const mi=gruppe(u,0,0,.19); mi.rotation.z=-3.6; box(mi,.045,.52,.03,DUNKEL,0,.24,0);
      const se=lebt(u,0,0,.22); box(se,.022,.58,.02,ROT,0,.2,0); ball(se,.05,ROT,0,0,0);
      k.anim.push(t=>{ se.rotation.z=-Math.floor(t)*Math.PI/30; });
      ohneSchatten(g); } },
  { x:-3.0, z:-3.0, steh:[-3.0,-.8], kasten:[4.5,1.3], treffer:[4.5,2.0,1.3], baue(g){ /* 3 Wartestühle */
      quer(walze(g,.09,4.3,METALL2,0,.5,0)); [-1.95,1.95].forEach(a=>{ box(g,.14,.5,.14,METALL2,a,.25,0); box(g,.18,.08,1.0,METALL2,a,.04,0); });
      [[-1.42,BLAU,HELLBLAU],[0,GRUEN,0x8ad898],[1.42,ORANGE,0xf8c070]].forEach(([a,f,f2])=>{ box(g,1.24,.16,.95,f,a,.72,.05); box(g,1.08,.06,.8,f2,a,.82,.08);
        box(g,1.24,.95,.14,f,a,1.45,-.46); box(g,1.0,.62,.05,f2,a,1.5,-.37);
        [-.4,.4].forEach(c=>box(g,.06,.55,.06,METALL2,a+c,.9,-.42)); });
      /* auf dem mittleren Stuhl sitzt ein kleiner Teddy */
      KH.teddy(g,0,.85,.12,0,.6,0xc88848,LILA); } },
  { x:-9.0, z:-8.3, steh:[-7.6,-6.3], kasten:[6.2,1.7], treffer:[6.0,1.9,1.6], baue(g){ /* 4 Empfangstresen */
      box(g,5.8,1.1,1.3,WEISS,0,.58,0); box(g,5.85,.14,1.34,TUERKIS,0,.07,0); box(g,5.86,.34,.05,MINT,0,.86,.66); box(g,5.86,.06,.05,TUERKIS,0,.66,.665);
      [-2.92,2.92].forEach(a=>box(g,.05,.34,1.36,MINT,a,.86,0));
      box(g,6.0,.12,1.6,HELLHOLZ,0,1.18,.06); box(g,6.0,.06,.06,HOLZ2,0,1.18,.88);
      /* niedriger Teil rechts für Kinder und Rollstühle */
      box(g,1.6,.1,.6,HELLHOLZ,2.2,.82,.95); [1.55,2.85].forEach(a=>box(g,.08,.8,.08,METALL2,a,.42,1.1));
      KH.tafel(g,KH.herzBild(),.7,.7,-1.2,.45,.665); KH.tafel(g,KH.herzBild(),.7,.7,1.2,.45,.665);
      /* Bildschirm (Rückseite zum Besuch), Tastatur */
      box(g,1.0,.66,.1,DUNKEL,-.6,1.72,-.1); box(g,.6,.38,.05,METALL2,-.6,1.72,-.03); walze(g,.06,.3,METALL2,-.6,1.34,-.14); box(g,.5,.05,.35,METALL2,-.6,1.26,-.14); box(g,.85,.06,.3,DUNKEL,-.6,1.27,-.5);
      /* Tischklingel, Stiftebecher, Vase mit Blumen, Telefon */
      walze(g,.2,.05,DUNKEL,1.0,1.27,.4); ball(g,.17,0xe8c040,1.0,1.33,.4,1,.75,1); ball(g,.045,0xe8c040,1.0,1.48,.4);
      walze(g,.13,.28,TUERKIS,2.4,1.38,.2); [[-.06,ROT],[.01,GELB],[.07,GRUEN]].forEach(([a,f])=>strich(g,[2.4+a,1.4,.2],[2.4+a*2.4,1.76,.2],.022,f));
      rohr(g,.12,.16,.4,HELLBLAU,-1.4,1.44,.3,12); [[0,ROT],[.12,GELB],[-.12,ROSA],[.05,LILA]].forEach(([a,f],i)=>{ strich(g,[-1.4,1.6,.3],[-1.4+a,1.95+(i%2)*.1,.3+(i%3-1)*.06],.016,LAUB3); ball(g,.09,f,-1.4+a,1.97+(i%2)*.1,.3+(i%3-1)*.06); });
      box(g,.5,.16,.36,WEISS,1.9,1.32,-.3); quer(walze(g,.06,.4,0x3a4a5a,1.9,1.48,-.3)); [-.2,.2].forEach(a=>ball(g,.09,0x3a4a5a,1.9+a,1.46,-.3)); } },
  { x:-16.2, z:-2.0, steh:[-14.2,-2.0], r:1.0, treffer:[2.2,3.4,2.2], baue(g,k){ /* 5 Zimmerpflanze */
      rohr(g,.72,.52,1.0,WEISS,0,.5,0,18); flach(ring(g,.71,.07,TUERKIS,0,.98,0)); flach(ring(g,.64,.07,MINT,0,.5,0)); walze(g,.67,.06,0x5a3a1e,0,.99,0);
      for(let i=0;i<16;i++){ const a=i*2.4, aus=.45+(i%4)*.18, hoch=3.15-(i%4)*.36-(i%3)*.12, f=[LAUB,LAUB2,LAUB3][i%3];
        const px=Math.cos(a)*aus, pz=Math.sin(a)*aus;
        strich(g,[px*.15,1.0,pz*.15],[px*.75,hoch-.2,pz*.75],.035,LAUB3);
        const bl=gruppe(g,px,hoch,pz); bl.rotation.y=-a; const s=gruppe(bl,0,0,0); s.rotation.z=-.45-(i%4)*.12; ball(s,.32,f,.05,0,0,1.75,.17,1.0); strich(s,[-.4,.055,0],[.5,.055,0],.012,LAUB3); }
      verschmelze(g); k.verdecker(g,-16.2,-2.0,1.0); } },
  { x:4.4, z:HINTEN, wand:'hinten', steh:[4.4,-11.3], kasten:[2.4,.8], treffer:[2.3,2.9,.8], trefferY:1.55, baue(g){ /* 6 Plakat zum Händewaschen */
      box(g,2.14,2.84,.08,0x2a7ab0,0,3.0,.06); KH.tafel(g,haendeBild(),1.98,2.64,0,3.0,.11);
      [[-1.0,4.35],[1.0,4.35],[-1.0,1.65],[1.0,1.65]].forEach(([x,y])=>ball(g,.06,MINT,x,y,.14));
      ohneSchatten(g); } },
  { x:-10.8, z:7.6, steh:[-10.8,9.6], kasten:[3.1,1.4], treffer:[2.0,1.8,1.3], baue(g){ /* 7 Spielzeugkiste */
      box(g,1.8,.85,1.1,0xf2c14e,0,.45,0); box(g,1.84,.16,1.14,0xe8a020,0,.84,0); box(g,1.84,.14,1.14,0xe8a020,0,.14,0);
      [-.6,0,.6].forEach((a,i)=>ball(g,.1,[ROT,BLAU,GRUEN][i],a,.48,.56,1,1,.3));
      const d=gruppe(g,0,.92,-.55); d.rotation.x=-1.9; box(d,1.84,.1,1.12,0xe8a020,0,0,.56); box(d,1.6,.04,.9,0xf2c14e,0,-.06,.56);
      /* Inhalt: Ball, Bauklötze, Teddy, Holzauto */
      ball(g,.24,ROT,-.45,1.02,.05); strich(g,[-.69,1.02,.05],[-.21,1.02,.05],.012,WEISS);
      box(g,.3,.3,.3,BLAU,.1,1.0,.2).rotation.y=.4; box(g,.26,.26,.26,GRUEN,.32,.98,-.15);
      KH.teddy(g,.55,.82,.05,-.3,.65,0xb87a40,ROT);
      box(g,.5,.18,.26,ROT,-.1,1.0,-.28); [-.18,.18].forEach(a=>[-.14,.14].forEach(c=>flach(walze(g,.07,.05,DUNKEL,-.1+a,.92,-.28+c))));
      /* daneben auf dem Teppich: Ball und Stapelturm */
      ball(g,.2,0x3a9ae8,1.25,.2,.5); walze(g,.2,.06,HOLZ2,-1.25,.03,.4); walze(g,.05,.6,HOLZ2,-1.25,.33,.4); [[.18,ROT],[.15,ORANGE],[.12,GELB],[.09,GRUEN]].forEach(([r,f],i)=>flach(ring(g,r,.05,f,-1.25,.1+i*.11,.4))); } },
  { x:16.85, z:-5.0, dreh:-Math.PI/2, steh:[14.9,-5.0], kasten:[1.3,1.6], treffer:[1.6,3.2,1.4], baue(g,k){ /* 8 Wasserspender */
      box(g,1.15,1.55,.95,WEISS,0,.84,0); box(g,1.2,.12,1.0,METALL2,0,.07,0); box(g,1.2,.12,1.0,TUERKIS,0,1.66,0);
      box(g,.8,.55,.05,0x8a98ac,0,1.15,.47); [[-.22,BLAU],[.22,ROT]].forEach(([a,f])=>{ box(g,.16,.18,.16,f,a,1.38,.55); walze(g,.04,.12,METALL,a,1.24,.57); });
      box(g,.8,.07,.28,METALL2,0,.9,.58); walze(g,.09,.2,WEISS,-.22,1.04,.6); box(g,.6,.4,.04,HELLMINT,0,.45,.485);
      /* Becherrohr an der Seite */
      walze(g,.13,.75,WEISS,.72,1.15,.1); [0,1,2,3].forEach(i=>walze(g,.145,.03,TUERKIS,.72,.85+i*.2,.1));
      /* große Wasserflasche mit Blubberblasen */
      walze(g,.2,.18,TUERKIS,0,1.8,0);
      const wasser=basis(0x5ab8ff,{transparent:true,opacity:.55,depthWrite:false});
      hell(rohr(g,.46,.22,.25,wasser,0,1.99,0,18)); hell(walze(g,.46,.72,wasser,0,2.47,0)); hell(ball(g,.46,basis(0xbfe8ff,{transparent:true,opacity:.45,depthWrite:false}),0,2.83,0,1,.4,1));
      [2.25,2.65].forEach(y=>flach(ring(g,.47,.025,0x3a90d8,0,y,0)));
      const blasen=[0,1,2,3].map(i=>{ const b=lebt(g,0,2.1,0); hell(ball(b,.055+(i%2)*.025,basis(0xffffff),0,0,0)); return b; });
      k.anim.push(t=>blasen.forEach((b,i)=>{ const u=(t*.55+i*.27)%1; b.position.set(Math.sin(i*2.1+u*5)*.2,2.08+u*.8,.42*Math.cos(i*.9)*.5+.26); }));
      verschmelze(g); k.verdecker(g,16.85,-5.0,.8); } },
  { x:-16.75, z:5.0, dreh:Math.PI/2, steh:[-14.7,5.0], kasten:[1.2,3.0], treffer:[2.9,2.6,1.1], baue(g,k){ /* 9 Aquarium auf einem Unterschrank */
      box(g,2.8,.95,.9,HELLHOLZ,0,.48,0); [-.68,.68].forEach(a=>{ box(g,1.2,.72,.04,HELLMINT,a,.48,.46); box(g,.3,.05,.05,METALL,a,.7,.49); }); box(g,2.9,.1,1.0,TUERKIS,0,1.0,0);
      box(g,2.65,.12,.75,0xe8d8a8,0,1.11,0); box(g,2.65,1.2,.04,0x2a88c0,0,1.7,-.37);
      [-1.32,1.32].forEach(a=>[-.38,.38].forEach(c=>box(g,.07,1.25,.07,WEISS,a,1.68,c))); box(g,2.78,.14,.86,WEISS,0,2.36,0); box(g,2.4,.05,.6,mat(0xfff2c0,{emissive:0xa89850}),0,2.29,0);
      /* Wasserpflanzen, Steine, kleine Muschel */
      [-1.0,-.7,-.45,.75,1.0].forEach((a,i)=>{ strich(g,[a,1.15,-.1],[a+(i%2?.12:-.1),1.6+(i%3)*.15,-.15],.04,i%2?LAUB2:LAUB3); ball(g,.09,i%2?LAUB:LAUB2,a,1.38,-.05,.5,1.7,.5); ball(g,.07,LAUB2,a+(i%2?.08:-.06),1.6+(i%3)*.12,-.12,.5,1.4,.5); });
      ball(g,.22,0x8a847a,.2,1.22,0,1.3,.8,1); ball(g,.12,0xa8a296,.52,1.18,.15); ball(g,.08,0xf4c8b0,-.2,1.2,.2,1.2,.6,1);
      const wasser=basis(0x7ad0ff,{transparent:true,opacity:.2,depthWrite:false}); hell(box(g,2.58,1.12,.03,wasser,0,1.73,.39));
      /* Fische schwimmen hin und her */
      [[ORANGE,1.55,.1,.8,0],[GELB,1.95,0,.55,2],[0xe85a8a,1.75,.2,.7,4],[0x3a9ae8,1.4,-.1,.6,1]].forEach(([f,y,c,tempo,p])=>{ const fi=lebt(g,0,y,c); ball(fi,.13,f,0,0,0,1.4,.9,.5); const s=kegel(fi,.1,.17,f,-.22,0,0); s.rotation.z=-Math.PI/2; s.scale.z=.03; ball(fi,.025,SCHWARZ,.12,.03,.06); ball(fi,.025,SCHWARZ,.12,.03,-.06);
        k.anim.push(t=>{ const u=t*tempo+p; fi.position.set(Math.sin(u)*.95,y+Math.sin(u*2.3)*.1,c); fi.rotation.y=Math.cos(u)>0?0:Math.PI; }); });
      /* Blasen steigen auf */
      const bl=[0,1,2,3,4].map(i=>{ const b=lebt(g,.85,1.2,-.1); hell(ball(b,.035+(i%2)*.015,basis(0xffffff,{transparent:true,opacity:.7,depthWrite:false}),0,0,0)); return b; });
      k.anim.push(t=>bl.forEach((b,i)=>{ const u=(t*.45+i*.2)%1; b.position.set(.85+Math.sin(u*9+i)*.05,1.2+u*1.0,-.1); }));
      walze(g,.05,.12,METALL2,.85,1.17,-.1); } },
  { x:12.0, z:8.1, steh:[12.0,10.2], kasten:[4.8,2.4], treffer:[4.4,3.2,2.2], baue(g){ /* 10 Kiosk */
      /* Theke vorn mit Streifen */
      box(g,3.2,1.05,.9,WEISS,0,.53,.4); for(let i=0;i<7;i++) box(g,.22,.85,.03,i%2?MINT:TUERKIS,-1.38+i*.46,.55,.86);
      box(g,3.4,.12,1.05,HELLHOLZ,0,1.1,.42);
      /* Rückwand mit Regal, Pfosten, Markise */
      box(g,3.2,2.4,.12,HELLMINT,0,1.2,-.95); [1.0,1.6].forEach(y=>box(g,3.0,.06,.3,HELLHOLZ,0,y,-.78));
      [-1.45,-.95,-.45,.05,.55,1.05].forEach((a,i)=>{ box(g,.36,.42,.06,[ROT,GELB,BLAU,GRUEN,ORANGE,LILA][i],a+.2,1.3,-.72).rotation.x=-.12; box(g,.38,.3,.18,[WEISS,ROSA,HELLBLAU,GELB,MINT,CREME][i],a+.2,1.78,-.74); });
      [-1.55,1.55].forEach(a=>[-.95,.85].forEach(c=>walze(g,.05,2.6,METALL2,a,1.3,c)));
      for(let i=0;i<8;i++){ const s=box(g,.42,.06,2.2,i%2?WEISS:TUERKIS,-1.47+i*.42,2.72,-.05); s.rotation.x=-.12; }
      for(let i=0;i<8;i++) box(g,.42,.22,.05,i%2?WEISS:TUERKIS,-1.47+i*.42,2.52,1.06);
      KH.tafel(g,schildBild('KIOSK','#ffffff','#2fa3a8'),1.6,.36,0,2.52,1.1);
      /* Obstschale auf der Theke */
      walze(g,.38,.12,HELLBLAU,.6,1.22,.45); [[0,ROT],[.18,GRUEN],[-.18,ORANGE],[.08,ROT],[-.1,GELB]].forEach(([a,f],i)=>ball(g,.11,f,.6+a,1.33+(i>2?.1:0),.45+(i%2?.1:-.08)));
      { const ba=gruppe(g,.68,1.46,.5); ba.rotation.z=.4; ball(ba,.06,GELB,0,0,0,3,1,1); }
      /* Kasse und kleine Zeitungen auf der Theke */
      box(g,.5,.2,.4,DUNKEL,-.8,1.26,.4); box(g,.4,.06,.3,METALL,-.8,1.4,.45);
      /* Zeitschriften-Ständer rechts neben dem Kiosk */
      const z=gruppe(g,1.95,0,.35); box(z,.08,1.6,.08,METALL2,-.3,.8,0); box(z,.08,1.6,.08,METALL2,.3,.8,0); box(z,.7,.06,.5,METALL2,0,.05,0);
      [.45,.9,1.35].forEach((y,i)=>{ box(z,.66,.04,.2,METALL,0,y-.18,.12); [-.16,.16].forEach((a,j)=>{ const m=box(z,.28,.36,.03,[ROSA,GELB,HELLBLAU,GRUEN,ORANGE,LILA][i*2+j],a,y,.1); m.rotation.x=-.2; }); });
      /* Blumen in Eimern links vorn */
      [[-2.0,.5,ROT],[-2.0,-.15,GELB],[-1.95,1.1,ROSA]].forEach(([a,c,f])=>{ rohr(g,.2,.16,.42,METALL,a,.21,c,12);
        for(let i=0;i<6;i++){ const w=i*1.05, px=Math.cos(w)*.1, pz=Math.sin(w)*.1; strich(g,[a,.3,c],[a+px*1.5,.75+(i%2)*.1,c+pz*1.5],.015,LAUB3); ball(g,.075,i%3?f:WEISS,a+px*1.6,.78+(i%2)*.1,c+pz*1.6); } }); } }
];

return { titel:'Der Empfang', breite:B, tiefe:T, oben:['30,44,46','74,104,104','150,190,186'], baue, gegenstaende, verstecke };
})();

/* Raum 2: Der Röntgenraum. Gedämpftes, bläuliches Licht, glatte hellblaue Wände mit Sternen und Wolken, Bodenbelag in Blaugrau,
   Deckenschienen mit dem Röntgengerät über dem Röntgentisch. Der Leuchtkasten zeigt die Knochen eines Teddys.
   Leben: Ärztin am Schaltpult hinter der Glasscheibe, Pflegerin am Röntgentisch, Kind mit Teddy und Mutter warten, ein Pfleger geht vorn entlang;
   vorn Wartebereich mit zwei Familien, Spielteppich, Wäschewagen, Regal mit Kassetten und Ordnern.
   Gegenstände 1 bis 8 wie im 2D-Szenario, 9 (Schaltpult) und 10 (Gipswagen) sind neu.
   Ausgang: die schwere, gepolsterte Tür in der Rückwand links (x = -9), darüber eine runde Lampe: rot, beim Öffnen grün. Dahinter der Flur. */
RAEUME3D.krankenhaus[1] = (function(){
const { LAUB, LAUB2, LAUB3, ROT, GRUEN, BLAU, HELLBLAU, DUNKELBLAU, GELB, ORANGE, WEISS, SCHWARZ, METALL, METALL2, DUNKEL, MINT, TUERKIS, ROSA, LILA, HIMMEL } = KH;
const B=36, T=27, H=6.4, HINTEN=-13.5;
const AX=-9;                       /* Mitte der schweren Tür */
const SOCKEL=0x8ea6c2, LEISTE=0x4a6890, GRAUBLAU=0x6a7e98, PANEEL=0x9fb4cc, TUERGRAU=0x7f8c9e, POLSTER=0xbcd2e8;

const hell=m=>{ m.castShadow=false; return m; };
const flach=m=>{ m.rotation.x=Math.PI/2; return m; };   /* Walze nach vorn bzw. Ring flach legen */
const quer=m=>{ m.rotation.z=Math.PI/2; return m; };    /* Walze entlang x */
const ohneSchatten=g=>g.traverse(m=>{ if(m.isMesh) m.castShadow=false; });
const lebt=(par,x,y,z)=>{ const g=gruppe(par,x,y,z); g.userData.lebendig=true; return g; };

/* ---------- Bilder ---------- */
/* Röntgenbild eines Teddys: weicher hellblauer Umriss, helle Knochen auf Dunkelblau, freundliches Gesicht (kein Totenkopf) */
function teddyRoentgen(){
  return bild(512,384,(g)=>{ const v=g.createRadialGradient(256,200,20,256,200,300); v.addColorStop(0,'#2c5690'); v.addColorStop(1,'#0c1a34'); g.fillStyle=v; g.fillRect(0,0,512,384);
    g.lineCap='round'; g.lineJoin='round';
    g.strokeStyle='rgba(150,205,255,.8)'; g.lineWidth=6; g.fillStyle='rgba(120,180,240,.16)';
    const kreis=(x,y,r)=>{ g.beginPath(); g.arc(x,y,r,0,7); g.fill(); g.stroke(); };
    const oval=(x,y,rx,ry,w)=>{ g.beginPath(); g.ellipse(x,y,rx,ry,w,0,7); g.fill(); g.stroke(); };
    kreis(198,52,24); kreis(314,52,24); oval(162,214,28,60,.85); oval(350,214,28,60,-.85); oval(218,328,34,40,.25); oval(294,328,34,40,-.25); oval(256,236,76,92,0); kreis(256,100,58);
    /* Gesicht: Augen, Nase, Lächeln */
    g.fillStyle='rgba(185,225,255,.95)'; [[232,88],[280,88]].forEach(p=>{ g.beginPath(); g.arc(p[0],p[1],7,0,7); g.fill(); });
    g.beginPath(); g.ellipse(256,108,10,7,0,0,7); g.fill();
    g.strokeStyle='rgba(185,225,255,.95)'; g.lineWidth=5; g.beginPath(); g.arc(256,112,22,.2*Math.PI,.8*Math.PI); g.stroke();
    /* Knochen */
    g.strokeStyle='#f2f8ff'; g.fillStyle='#f2f8ff';
    const kn=(x1,y1,x2,y2,d)=>{ g.lineWidth=d; g.beginPath(); g.moveTo(x1,y1); g.lineTo(x2,y2); g.stroke(); [[x1,y1],[x2,y2]].forEach(p=>{ g.beginPath(); g.arc(p[0],p[1],d*.8,0,7); g.fill(); }); };
    for(let i=0;i<9;i++){ g.beginPath(); g.ellipse(256,170+i*17,12,6,0,0,7); g.fill(); }
    g.lineWidth=7; [0,1,2,3].forEach(i=>{ g.beginPath(); g.arc(256,236+i*20,58-i*7,1.15*Math.PI,1.85*Math.PI); g.stroke(); });
    g.lineWidth=8; g.beginPath(); g.ellipse(256,318,40,16,0,0,Math.PI); g.stroke();
    kn(214,190,146,240,12); kn(298,190,366,240,12); kn(234,334,220,364,13); kn(278,334,292,364,13);
    /* Klammern oben */
    g.fillStyle='#5a6878'; g.fillRect(150,0,40,16); g.fillRect(322,0,40,16); });
}
/* Röntgenbild einer Hand */
function handRoentgen(){
  return bild(256,320,(g)=>{ const v=g.createRadialGradient(128,170,10,128,170,190); v.addColorStop(0,'#28508a'); v.addColorStop(1,'#0c1a34'); g.fillStyle=v; g.fillRect(0,0,256,320);
    g.lineCap='round'; g.strokeStyle='#e8f4ff'; g.fillStyle='#e8f4ff';
    const kn=(x1,y1,x2,y2,d)=>{ g.lineWidth=d; g.beginPath(); g.moveTo(x1,y1); g.lineTo(x2,y2); g.stroke(); [[x1,y1],[x2,y2]].forEach(p=>{ g.beginPath(); g.arc(p[0],p[1],d*.7,0,7); g.fill(); }); };
    kn(112,318,118,252,12); kn(146,318,140,252,11);
    [[112,236],[128,232],[144,236],[120,220],[136,220]].forEach(p=>{ g.beginPath(); g.arc(p[0],p[1],8,0,7); g.fill(); });
    /* Mittelhand und Finger: je Finger drei Glieder */
    [[100,150,86,62],[120,138,116,40],[142,138,146,44],[162,150,176,74]].forEach(([x,y,fx,fy])=>{ kn(122+(x-130)*.35,212,x,y,9);
      const dx=(fx-x)/3, dy=(fy-y)/3; for(let i=0;i<3;i++) kn(x+dx*i+dx*.12,y+dy*i+dy*.12,x+dx*(i+1)-dx*.12,y+dy*(i+1)-dy*.12,8-i); });
    kn(104,214,76,178,9); kn(70,170,54,146,8); kn(50,138,40,120,7); });
}
/* Knochen-Poster */
function posterBild(){
  return bild(384,288,(g)=>{ g.fillStyle='#fff8ec'; g.fillRect(0,0,384,288); g.fillStyle='#e8a060'; g.fillRect(0,0,384,58);
    g.fillStyle='#ffffff'; g.font='700 40px Andika, Arial, sans-serif'; g.textAlign='center'; g.textBaseline='middle'; g.fillText('KNOCHEN',192,31);
    const L=[[192,118,170,24,0],[104,196,92,17,.5],[286,196,84,16,-.45],[192,252,128,14,0]];
    const form=(x,y,l,d,w,dazu)=>{ g.save(); g.translate(x,y); g.rotate(w); g.fillRect(-l/2,-d/2-dazu,l,d+dazu*2); [-1,1].forEach(a=>[-1,1].forEach(b=>{ g.beginPath(); g.arc(a*l/2,b*d*.5,d*.62+dazu,0,7); g.fill(); })); g.restore(); };
    g.fillStyle='#8a6a40'; L.forEach(b=>form(b[0],b[1],b[2],b[3],b[4],3));
    g.fillStyle='#ffffff'; L.forEach(b=>form(b[0],b[1],b[2],b[3],b[4],0));
    g.strokeStyle='#e8a060'; g.lineWidth=6; g.strokeRect(3,3,378,282); });
}
/* gelber Aufkleber mit Teddygesicht */
function teddyAufkleber(){
  return bild(128,64,(g)=>{ g.fillStyle='#f2c14e'; g.fillRect(0,0,128,64); g.fillStyle='#b87a40';
    [[46,18,10],[82,18,10],[64,36,22]].forEach(p=>{ g.beginPath(); g.arc(p[0],p[1],p[2],0,7); g.fill(); });
    g.fillStyle='#e8c090'; g.beginPath(); g.ellipse(64,42,10,7,0,0,7); g.fill(); g.fillStyle='#1c1814'; [[56,32],[72,32],[64,39]].forEach(p=>{ g.beginPath(); g.arc(p[0],p[1],3,0,7); g.fill(); }); });
}
/* Blick aus dem Flurfenster */
function himmelBild(){
  return bild(128,128,(g)=>{ const v=g.createLinearGradient(0,0,0,128); v.addColorStop(0,'#8ac6f2'); v.addColorStop(1,'#eaf6ff'); g.fillStyle=v; g.fillRect(0,0,128,128);
    g.fillStyle='#ffffff'; [[34,40,14],[50,36,18],[66,42,12],[96,78,10],[108,74,13]].forEach(p=>{ g.beginPath(); g.arc(p[0],p[1],p[2],0,7); g.fill(); });
    g.fillStyle='#8ac050'; g.fillRect(0,112,128,16); });
}
/* Stern für die Wände (flach, Blick nach +z) */
let STERN=null;
function stern(par,x,y,z,gr,farbe,dreh){
  if(!STERN){ const s=new THREE.Shape(); for(let i=0;i<10;i++){ const a=Math.PI/2+i*Math.PI/5, r=i%2?.45:1; if(i) s.lineTo(Math.cos(a)*r,Math.sin(a)*r); else s.moveTo(Math.cos(a)*r,Math.sin(a)*r); } STERN=new THREE.ShapeGeometry(s); }
  const m=new THREE.Mesh(STERN,mat(farbe)); m.position.set(x,y,z); m.scale.set(gr,gr,1); m.rotation.y=dreh||0; par.add(m); return m;
}
/* Wolke an der Wand: flache Kugeln, quer = Achse, die zur Wand zeigt ('x' oder 'z') */
function wolke(par,x,y,z,achse){
  [[-.55,0,.42],[0,.16,.55],[.55,0,.42],[.22,-.1,.4],[-.25,-.1,.4]].forEach(([a,b,r])=>{ if(achse==='z') ball(par,r,WEISS,x+a,y+b,z,1,.8,.12); else ball(par,r,WEISS,x,y+b,z+a,.12,.8,1); });
}

/* ---------- Ausgang: die schwere Tür ---------- */
function baueTuer(k,sc,hinten){
  const Z=HINTEN;
  /* der Flur dahinter */
  const fl=gruppe(hinten,0,0,0), wt=KH.putzBild('#e4ecf4');
  KH.tafel(hinten,wt,4.6,6.4,AX,3.2,Z-6.0);
  [-1,1].forEach(v=>{ const w=KH.tafel(hinten,wt,6.0,6.4,AX+v*2.3,3.2,Z-3.0); w.rotation.y=-v*Math.PI/2; });
  hell(box(fl,4.6,.04,6.0,0xb4c2d2,AX,-.012,Z-3.0)); hell(box(fl,1.2,.02,5.8,TUERKIS,AX,.012,Z-3.1));
  [-1,1].forEach(v=>{ box(fl,.08,1.0,5.8,PANEEL,AX+v*2.26,.5,Z-3.0); box(fl,.12,.1,5.8,MINT,AX+v*2.2,.95,Z-3.0); });
  box(fl,2.0,1.8,.1,WEISS,AX,3.0,Z-5.94); KH.tafel(hinten,himmelBild(),1.7,1.5,AX,3.0,Z-5.88); box(fl,.08,1.5,.05,WEISS,AX,3.0,Z-5.85); box(fl,2.3,.1,.35,WEISS,AX,2.06,Z-5.8);
  KH.lampe(fl,AX,4.6,Z-3.0,TUERKIS,.8);
  verschmelze(fl); ohneSchatten(fl);
  /* grauer Stahlrahmen */
  const r=gruppe(hinten,AX,0,Z);
  [-1,1].forEach(v=>{ box(r,.36,3.4,.62,0x9aa4b0,v*1.49,1.7,.12); box(r,.44,.3,.66,GRAUBLAU,v*1.49,.15,.12); });
  box(r,3.34,.32,.62,0x9aa4b0,0,3.41,.12); box(r,2.62,.04,.7,METALL2,0,.02,.1);
  verschmelze(r);
  /* runde Lampe über der Tür: rot, beim Öffnen grün */
  const lampeM=new THREE.MeshLambertMaterial({color:0xff3a2a,emissive:0xd02010});
  const lg=gruppe(hinten,AX,4.0,Z+.02);
  flach(walze(lg,.44,.16,0x5a6470,0,0,.08)); ring(lg,.37,.05,METALL,0,0,.2);
  const scheibe=ball(lg,.33,lampeM,0,0,.18,1,1,.45); scheibe.castShadow=false;
  const rot=schein(hinten,'rgba(255,70,50,.85)',AX,4.0,Z+.55,1.9), gruen=schein(hinten,'rgba(90,255,130,.85)',AX,4.0,Z+.55,2.1); gruen.visible=false;
  const ll=new THREE.PointLight(0xff4030,.45,6,1.5); ll.position.set(AX,3.85,Z+1.0); sc.add(ll);
  /* Türblatt: Drehpunkt links, schwenkt in den Flur. Gepolstert: weiche Kissen in Reihen mit Knöpfen */
  const f=lebt(hinten,AX-1.27,0,Z-.02), m=1.27;
  box(f,2.52,3.22,.18,TUERGRAU,m,1.63,0);
  for(let rr=0;rr<4;rr++) for(let c=0;c<2;c++) ball(f,.5,POLSTER,m+(c-.5)*1.1,.66+rr*.72,.1,1.04,.69,.12);
  for(let rr=0;rr<3;rr++) [-1,0,1].forEach(c=>ball(f,.05,0x5a7aa8,m+c*1.1,1.02+rr*.72,.14));
  [-1,1].forEach(v=>box(f,.06,3.16,.06,0x6a7890,m+v*1.23,1.63,.1)); box(f,2.5,.06,.06,0x6a7890,m,3.21,.1);
  box(f,2.3,.32,.04,METALL,m,.2,.11);
  box(f,1.15,.9,.05,0x4a5460,1.55,1.72,.17); const schloss=KH.zahlenschloss(f,1.55,1.66,.24); schloss.scale.setScalar(1.25);
  box(f,.09,1.0,.09,METALL,2.32,1.2,.26); [-1,1].forEach(v=>box(f,.06,.06,.16,METALL,2.32,1.2+v*.4,.18));
  verschmelze(f);
  const fluri=new THREE.PointLight(0xfff0d8,.3,8,1.5); fluri.position.set(AX,3.4,Z-3.4); sc.add(fluri);
  k.kasten(AX,-12.95,3.2,1.0); /* geschlossene Tür */
  return ausgang(k,{ name:'Schwere Tür', einfach:'Tür', steh:[AX-1.0,-11.2], durch:[AX,-16.4],
    treffer:{x:AX,y:1.7,z:-13.0,b:2.9,h:3.4,t:.9}, schildOben:[AX,4.75,-12.6], glanz:[AX+.5,1.8,-12.9],
    bewege:(auf,t)=>{ const a=Math.max(0,Math.min(1,(auf-.05)/.9)), w=1.5*a*a*(3-2*a); f.rotation.y=w;
      const gr=auf>.06; lampeM.color.setHex(gr?0x3ade6a:0xff3a2a); lampeM.emissive.setHex(gr?0x18a040:0xd02010); rot.visible=!gr; gruen.visible=gr; ll.color.setHex(gr?0x50ff80:0xff4030);
      const s=2.0+Math.sin((t||0)*2.6)*.25; rot.scale.set(s,s,1); fluri.intensity=.3+.5*auf; } });
}

/* ---------- Möbel und Deko ---------- */
/* Rollhocker */
function hocker(par,x,z,farbe){
  walze(par,.27,.1,farbe,x,.58,z); walze(par,.05,.45,METALL,x,.3,z);
  for(let i=0;i<5;i++){ const a=i*1.257; box(par,.3,.04,.06,METALL2,x+Math.cos(a)*.15,.08,z+Math.sin(a)*.15).rotation.y=-a; ball(par,.045,DUNKEL,x+Math.cos(a)*.3,.045,z+Math.sin(a)*.3); }
}
/* große Grünpflanze im Topf */
function pflanze(par,x,z){
  rohr(par,.45,.34,.7,WEISS,x,.35,z,14); flach(ring(par,.44,.05,TUERKIS,x,.62,z)); walze(par,.42,.04,0x5a3a1e,x,.69,z);
  /* Stiele mit schräg hängenden Blättern */
  for(let i=0;i<10;i++){ const a=i*2.4+.3, n=.42+(i%3)*.2, hh=1.25+(i%4)*.3, ex=x+Math.cos(a)*n, ez=z+Math.sin(a)*n;
    strich(par,[x+Math.cos(a)*.06,.7,z+Math.sin(a)*.06],[ex,hh,ez],.025,LAUB3);
    const bl=gruppe(par,ex,hh,ez); bl.rotation.y=-a; const s=gruppe(bl,0,0,0); s.rotation.z=-.45-(i%3)*.18; ball(s,.34,[LAUB,LAUB2,LAUB3][i%3],.24,0,0,1,.12,.38); }
}
/* Stuhlreihe, Sitze schauen nach +z, Mitte bei x */
function stuhlreihe(par,x,z,n,farbe){
  const w=n; quer(walze(par,.07,w,METALL2,x,.5,z));
  [-1,1].forEach(v=>{ box(par,.12,.5,.12,METALL2,x+v*(w/2-.15),.25,z); box(par,.16,.08,.9,METALL2,x+v*(w/2-.15),.04,z); });
  for(let i=0;i<n;i++){ const a=x-w/2+i+.5; box(par,.9,.14,.8,farbe,a,.62,z+.05); box(par,.9,.8,.12,farbe,a,1.1,z-.36); }
}
/* kleiner runder Tisch */
function tischchen(par,x,z,farbe,gr){
  walze(par,.45*gr,.06,farbe,x,.7*gr,z); walze(par,.05,.7*gr,METALL,x,.35*gr,z); walze(par,.3*gr,.04,METALL2,x,.02,z);
}

/* ---------- Raum ---------- */
function baue(k){
  const sc=k.scene;
  const h=KH.huelle(k,{ B,T,H, himmelLicht:0xd2e2ff, grund:0x3c4a66, staerke:.8, sonne:0xdce8ff, sonneStaerke:.34,
    wandBild:KH.putzBild('#c6d6e8'), bodenBild:KH.fliesenBild([164,178,198],'#8a98ac',4), bodenWdh:[6,4.5],
    leiste:LEISTE, sockel:1.15, sockelFarbe:SOCKEL, oeffnung:{x:AX,b:2.62,h:3.25} });
  sc.background=new THREE.Color(0x0e1626);
  const hinten=h.hinten, links=h.links, rechts=h.rechts, Z=HINTEN;
  const tuer=baueTuer(k,sc,hinten);

  /* ---------- Wandschmuck: Bänder, Sterne, Wolken, Uhr ---------- */
  const dh=gruppe(hinten,0,0,0);
  box(dh,B,.3,.06,LEISTE,0,5.25,Z+.04); box(dh,B,.06,.07,WEISS,0,5.04,Z+.045);
  [[-18,AX-1.7],[AX+1.7,18]].forEach(([a,b])=>box(dh,b-a,.1,.06,TUERKIS,(a+b)/2,1.6,Z+.04));
  [[-15.6,3.7,.34,GELB],[-12.6,4.5,.26,ROSA],[-6.2,4.4,.3,HIMMEL],[.8,4.75,.24,GELB],[6.0,4.6,.3,ROSA],[11.0,4.0,.26,GELB],[13.4,4.6,.32,HIMMEL],[16.4,3.4,.28,ROSA]].forEach(([x,y,gr,f])=>stern(dh,x,y,Z+.05,gr,f));
  wolke(dh,-14.2,2.8,Z+.06,'z'); wolke(dh,8.6,2.6,Z+.06,'z');
  /* Händedesinfektion neben der Tür */
  box(dh,.32,.46,.18,WEISS,-6.2,1.9,Z+.09); box(dh,.2,.08,.08,TUERKIS,-6.2,1.62,Z+.2); box(dh,.06,.12,.06,METALL2,-6.2,1.5,Z+.22); box(dh,.18,.14,.04,WEISS,-6.9,1.45,Z+.02);
  /* Wanduhr mit laufendem Zeiger */
  flach(walze(dh,.48,.08,WEISS,7.4,3.55,Z+.06)); ring(dh,.48,.06,LEISTE,7.4,3.55,Z+.1);
  for(let i=0;i<12;i++){ const a=i*Math.PI/6; ball(dh,.03,DUNKEL,7.4+Math.cos(a)*.38,3.55+Math.sin(a)*.38,Z+.11); }
  box(dh,.05,.26,.02,DUNKEL,7.4,3.66,Z+.12);
  const zeiger=lebt(hinten,7.4,3.55,Z+.14); box(zeiger,.03,.38,.02,ROT,0,.16,0); k.anim.push(t=>{ zeiger.rotation.z=-t*.7; });
  const dl=gruppe(links,0,0,0), dr=gruppe(rechts,0,0,0);
  [[dl,-1],[dr,1]].forEach(([g,v])=>{ box(g,.06,.3,T,LEISTE,v*(B/2-.04),5.25,0); box(g,.07,.06,T,WEISS,v*(B/2-.045),5.04,0); box(g,.06,.1,T,TUERKIS,v*(B/2-.04),1.6,0); });
  [[-1.5,4.3,.3,GELB],[3.6,3.4,.24,ROSA],[8.6,4.5,.32,HIMMEL],[12.0,3.6,.26,GELB]].forEach(([z,y,gr,f])=>stern(dl,-B/2+.05,y,z,gr,f,Math.PI/2));
  [[-9.5,4.2,.28,ROSA],[1.6,4.4,.3,GELB],[9.6,3.8,.26,HIMMEL],[12.4,4.6,.24,ROSA]].forEach(([z,y,gr,f])=>stern(dr,B/2-.05,y,z,gr,f,-Math.PI/2));
  wolke(dl,-B/2+.06,3.0,0.8,'x'); wolke(dl,-B/2+.06,3.2,10.0,'x'); wolke(dr,B/2-.06,2.9,-7.2,'x'); wolke(dr,B/2-.06,2.8,11.2,'x');
  /* Hängeschränke über der Anrichte links */
  box(dl,.55,1.1,4.4,WEISS,-B/2+.28,3.9,-9.25); [-1,1].forEach(c=>{ box(dl,.04,1.0,2.1,0xe8f0f8,-B/2+.57,3.9,-9.25+c*1.1); box(dl,.06,.3,.08,TUERKIS,-B/2+.6,3.75,-9.25+c*.2); });
  box(dl,.2,.42,.5,WEISS,-B/2+.1,2.05,-6.6); box(dl,.04,.08,.3,0xdfe8f0,-B/2+.21,1.82,-6.6);
  /* Wandschrank rechts */
  box(dr,.55,1.4,3.0,WEISS,B/2-.28,3.4,5.2); box(dr,.04,1.3,1.4,0xe8f0f8,B/2-.57,3.4,4.45); box(dr,.04,1.3,1.4,0xe8f0f8,B/2-.57,3.4,5.95); [-1,1].forEach(c=>box(dr,.06,.32,.08,TUERKIS,B/2-.6,3.3,5.2+c*.18));
  /* Wandleuchten an den Seitenwänden */
  const LM=mat(0xf4f8ff,{emissive:0x8aa0c0});
  [-6.5,2.5,8.5].forEach(z=>{ ball(dl,.28,LM,-B/2+.05,4.4,z,.5,.6,1.2); box(dl,.08,.1,.8,LEISTE,-B/2+.04,4.12,z); });
  [-7.0,.5,8.8].forEach(z=>{ ball(dr,.28,LM,B/2-.05,4.4,z,.5,.6,1.2); box(dr,.08,.1,.8,LEISTE,B/2-.04,4.12,z); });
  [dh,dl,dr].forEach(g=>{ KH.sparsam(g); ohneSchatten(g); });

  /* ---------- Deckenschienen mit Röntgengerät über dem Tisch ---------- */
  const dg=gruppe(sc,0,0,0), TX=.5, TZ=-6;
  [TX-1.0,TX+1.0].forEach(x=>{ box(dg,.16,.14,12.4,METALL,x,6.12,-6.9); [-12.6,-9.4,-6.2,-3.0,-1.0].forEach(z=>box(dg,.06,.32,.06,METALL2,x,6.34,z)); });
  box(dg,2.5,.2,.5,0xd8dee6,TX,5.95,TZ); box(dg,.72,.3,.72,0xc8d0da,TX,5.72,TZ);
  box(dg,.4,1.3,.4,0xe0e6ee,TX,4.95,TZ); box(dg,.3,1.0,.3,0xd0d8e2,TX,3.95,TZ);
  box(dg,1.1,.5,.6,0xeef2f6,TX,3.25,TZ); [-1,1].forEach(v=>{ quer(walze(dg,.3,.22,0xd8dee6,TX+v*.62,3.25,TZ)); box(dg,.06,.06,.4,METALL2,TX+v*.6,2.9,TZ+.38); });
  box(dg,.6,.36,.6,0xc8d0da,TX,2.82,TZ); box(dg,.4,.03,.4,mat(0xfff4c0,{emissive:0x8a7a40}),TX,2.63,TZ); box(dg,.5,.12,.04,TUERKIS,TX,2.95,TZ+.31);
  [[-.15,0x40e070],[.0,0xffd030],[.15,0x40b0ff]].forEach(([a,c])=>ball(dg,.035,basis(c),TX+a,2.82,TZ+.31));
  strich(dg,[TX+1.0,6.0,-12.8],[TX+.3,5.9,TZ],.04,DUNKEL);
  verschmelze(dg); ohneSchatten(dg);

  /* ---------- Möbel am Boden ---------- */
  const v=gruppe(sc,0,0,0);
  /* Anrichte mit Waschbecken links hinten */
  box(v,.85,1.0,4.5,WEISS,-17.5,.5,-9.25); box(v,.95,.08,4.6,0x8aa0b8,-17.47,1.04,-9.25);
  [-10.9,-9.8,-8.7,-7.6].forEach(z=>{ box(v,.03,.8,1.0,0xe8f0f8,-17.06,.52,z); box(v,.05,.06,.3,TUERKIS,-17.03,.85,z); });
  walze(v,.3,.04,METALL,-17.45,1.09,-8.1); strich(v,[-17.8,1.08,-8.1],[-17.8,1.45,-8.1],.035,METALL); strich(v,[-17.8,1.45,-8.1],[-17.5,1.42,-8.1],.03,METALL);
  walze(v,.07,.22,ROSA,-17.7,1.19,-7.6);
  KH.topfblume(v,-17.5,1.08,-10.9,GELB,1);
  k.kasten(-17.5,-9.25,.95,4.6);
  /* Mülleimer mit Fußpedal */
  rohr(v,.28,.24,.62,GRAUBLAU,-16.9,.31,-6.2,14); walze(v,.3,.06,0x5a6e88,-16.9,.64,-6.2); box(v,.2,.05,.14,METALL2,-16.9,.06,-5.88); k.kreis(-16.9,-6.2,.38);
  /* Wartebank links vorn */
  box(v,.7,.12,4.0,TUERKIS,-17.25,.52,6.5); box(v,.12,.6,4.0,TUERKIS,-17.56,.95,6.5); [-1.7,0,1.7].forEach(c=>{ box(v,.6,.46,.08,METALL2,-17.25,.23,6.5+c); });
  k.kasten(-17.25,6.5,.9,4.1);
  /* Hocker neben dem Tisch */
  hocker(v,3.3,-7.6,0x2a4a6a); k.kreis(3.3,-7.6,.36);
  /* Pflanzen in den Ecken */
  pflanze(v,16.8,-12.4); k.kreis(16.8,-12.4,.6);
  pflanze(v,-17.0,12.3); k.kreis(-17.0,12.3,.6);
  pflanze(v,16.9,12.3); k.kreis(16.9,12.3,.6);
  pflanze(v,9.0,-1.0); k.kreis(9.0,-1.0,.6);
  pflanze(v,-8.6,12.4); k.kreis(-8.6,12.4,.6);
  pflanze(v,2.6,12.9); k.kreis(2.6,12.9,.6);
  /* Wartebereich vorn links: vier Stühle, eine Tasche und eine Jacke */
  stuhlreihe(v,-5,6.0,4,HELLBLAU); k.kasten(-5,6.0,4.2,1.0);
  ball(v,.2,0xf2a0b4,-6.5,.69,6.1,1,.75,1); walze(v,.21,.06,WEISS,-6.5,.72,6.1); ball(v,.08,WEISS,-6.5,.86,6.1);
  box(v,.7,.06,.6,0x3aa86a,-3.5,.72,6.1); box(v,.7,.5,.06,0x3aa86a,-3.5,1.0,5.75);
  /* zweite Stuhlreihe in der Mitte */
  stuhlreihe(v,3.6,1.0,3,TUERKIS); k.kasten(3.6,1.0,3.2,1.0);
  /* Spielteppich vorn rechts mit Kindertisch, Hockern und Bauklötzen */
  box(v,4.0,.014,2.8,0xf2c14e,11.2,.01,9.2); box(v,3.6,.014,2.4,0x8ad8c4,11.2,.018,9.2);
  [-1.2,-.4,.4,1.2].forEach((a,i)=>box(v,.7,.014,2.4,[ROSA,HIMMEL,0xf6e08a,LILA][i],11.2+a,.026,9.2));
  tischchen(v,10.4,9.6,ROT,.75); [[-.65,.2],[.65,.25]].forEach(([a,c])=>walze(v,.2,.32,GELB,10.4+a,.16,9.6+c));
  [[-.15,0,ROT],[.12,0,BLAU],[0,.22,GELB]].forEach(([a,b,c])=>box(v,.18,.18,.18,c,10.3+a,.62+b,9.55));
  [[12.3,8.6,LAUB2],[12.7,8.9,ORANGE],[11.9,10.1,BLAU],[12.5,10.0,ROT]].forEach(([x,z,c],i)=>{ box(v,.26,.26,.26,c,x,.15,z).rotation.y=i*.7; });
  k.kasten(11.2,9.4,3.2,2.2);
  /* Wäschewagen links vorn */
  [-1,1].forEach(a=>[-1,1].forEach(c=>{ walze(v,.03,1.0,METALL,-14.2+a*.6,.55,11+c*.38); ball(v,.07,DUNKEL,-14.2+a*.6,.07,11+c*.38); }));
  box(v,1.24,.04,.8,METALL,-14.2,1.05,11); box(v,1.1,.8,.7,0x9ac8e8,-14.2,.62,11); box(v,1.12,.06,.72,0x6aa0c8,-14.2,.95,11);
  ball(v,.5,WEISS,-14.35,1.08,11,1,.22,.7); ball(v,.35,0xf2a0b4,-13.9,1.12,11.05,1,.2,.8);
  k.kasten(-14.2,11,1.4,.95);
  /* Regal an der rechten Wand: Röntgenkassetten und Ordner */
  KH.regal(v,17.35,1.8,-Math.PI/2,{ b:3.0, h:2.3, t:.6, boeden:3, farbe:WEISS, ware:(g,b,i,y)=>{
    if(i===0) for(let x=-1.2;x<1.25;x+=.2) box(g,.05,.42,.46,x<0?0x5a6878:0x7a8898,x,y+.21,0);
    else { const F=[0x3a6ec8,ROT,GELB,0x3aa86a,LILA,ORANGE]; for(let n=0,x=-1.25;x<1.2;x+=.2,n++){ box(g,.16,.44,.42,F[(n+i)%F.length],x,y+.22,0); box(g,.1,.12,.01,WEISS,x,y+.3,.215); } } } });
  k.kasten(17.35,1.8,.75,3.1);
  /* neben dem Teddy-Rollstuhl: Tischchen mit Wasserkrug, Bechern und Blume */
  tischchen(v,12.4,2.3,WEISS,1); walze(v,.1,.3,HIMMEL,12.25,.88,2.2); walze(v,.05,.12,GELB,12.55,.79,2.15); walze(v,.05,.12,ROSA,12.6,.79,2.42);
  KH.topfblume(v,12.35,.73,2.55,ROT,.7); k.kreis(12.4,2.3,.5);
  KH.sparsam(v);
  const gross=[WEISS,TUERKIS,GRAUBLAU].map(c=>mat(c));
  v.children.forEach(m=>{ if(m.isMesh && gross.indexOf(m.material)<0) m.castShadow=false; });

  /* ---------- Licht: Leuchtkasten, Lampe über der Tür, Flur und zwei bläuliche Raumlichter (5 Punktlichter) ---------- */
  const lk=new THREE.PointLight(0xbfe0ff,.6,9,1.5); lk.position.set(-3,3.2,-11.8); sc.add(lk);
  [[-9,5,1],[8,5,2]].forEach(([x,y,z])=>{ const l=new THREE.PointLight(0xc8dcff,.28,18,1.5); l.position.set(x,y,z); sc.add(l); });

  /* ---------- Leben ---------- */
  const leute=gruppe(sc,0,0,0);
  /* Pflegerin am Röntgentisch streichelt den Teddy */
  const pf=KH.pflege(k,leute,1.2,-7.55,-.15,{ ruhig:true, farbe:MINT, haar:0x6a3a1a, rock:true }); k.kreis(1.2,-7.55,.5);
  /* Kind mit Teddy wartet, daneben die Mutter */
  const kd=KH.kind(k,leute,-6.3,-3.4,.55,{ teddy:true, ruhig:true, farbe:GELB, haar:0xa85a20 }); k.kreis(-6.3,-3.4,.42);
  KH.person(k,leute,-7.3,-3.95,.45,{ rock:true, farbe:LILA, haar:0x3a2414, phase:1 }); k.kreis(-7.3,-3.95,.5);
  /* vorn wartet eine zweite Familie: Vater und Tochter, an der Stuhlreihe Mutter und Sohn */
  KH.person(k,leute,-1.9,6.2,-.3,{ farbe:0x3aa86a, haar:0x241810, phase:2 }); k.kreis(-1.9,6.2,.5);
  KH.kind(k,leute,-1.1,6.7,-.5,{ farbe:ROSA, haar:0x6a3a1a, winkt:true, phase:3 }); k.kreis(-1.1,6.7,.4);
  KH.person(k,leute,1.6,-.2,.4,{ rock:true, farbe:ORANGE, haar:0xc89040, phase:4 }); k.kreis(1.6,-.2,.5);
  KH.kind(k,leute,5.9,1.7,-.4,{ farbe:HELLBLAU, haar:0x3a2414, phase:5 }); k.kreis(5.9,1.7,.4);
  k.anim.push(t=>{ pf.armL.rotation.x=-.95+Math.sin(t*1.6)*.15; pf.armR.rotation.x=-.4+Math.sin(t*1.6+1)*.1; pf.kopf.rotation.x=.22; pf.kopf.rotation.y=Math.sin(t*.6)*.35;
    kd.rumpf.rotation.z=Math.sin(t*1.4)*.05; kd.kopf.rotation.y=Math.sin(t*.7)*.5; });
  /* Pfleger geht vorn entlang (nicht fest); die Figur schaut nach +z, laeufer() erwartet +x */
  const weg=gruppe(sc,0,0,0), gang=KH.pflege(k,weg,0,0,Math.PI/2,{ farbe:TUERKIS, haar:0x241810, ruhig:true });
  const brett=gruppe(gang.armL,-.12,-.62,.08); box(brett,.06,.44,.34,0x8a6a40,0,0,0); box(brett,.07,.36,.28,WEISS,.01,0,0);
  laeufer(k,weg,[[-7,9.6],[8,9.6],[8,11.6],[-7,11.6]],1.2,0,7);
  k.anim.push(t=>{ gang.armR.rotation.x=Math.sin(t*5)*.4; gang.armL.rotation.x=-.5; });
  [...leute.children,weg.children[0]].forEach(f=>{ const rumpf=f.children[0]; if(rumpf) rumpf.children.slice(1).forEach(ohneSchatten); });

  return { tuer, start:[-7,-.5] };
}

/* Verstecke für die Edelsteine */
const verstecke=[[-15.8,-12.2],[-12.5,-11.8],[-5.6,-12.3],[1.5,-9.4],[6.8,-12.3],[16.8,-9.5],[-14.6,-5.8],[-2.6,-6.0],[4.0,-5.2],[8.0,-3.2],
  [16.4,-1.0],[-16.4,.5],[-8.8,-5.8],[-11.2,2.2],[11.6,1.2],[-15.8,9.8],[-3.0,7.2],[5.2,6.4],[16.6,6.6],[14.6,12.2]];

/* Gegenstände: Reihenfolge = ort 1 bis 10. steh = Platz der Figur davor, treffer = Tippfläche [Breite, Höhe, Tiefe] */
const gegenstaende=[
  { x:-3, z:HINTEN, wand:'hinten', steh:[-3,-11.4], treffer:[3.9,3.0,.8], trefferY:1.6, baue(g){ /* 1 Leuchtkasten mit dem Röntgenbild des Teddys */
      box(g,3.8,2.8,.22,0xdfe6ee,0,3.1,.11); box(g,3.9,.12,.32,METALL2,0,1.66,.16); box(g,3.9,.12,.32,METALL2,0,4.54,.16);
      const lt=new THREE.Mesh(new THREE.PlaneGeometry(3.4,2.5),new THREE.MeshBasicMaterial({map:teddyRoentgen()})); lt.position.set(0,3.12,.225); g.add(lt);
      [-1,1].forEach(a=>box(g,.32,.14,.06,METALL,a*.9,4.36,.26));
      box(g,.2,.2,.05,WEISS,1.7,1.9,.25); ball(g,.04,basis(0x40e070),1.7,1.9,.28);
      schein(g,'rgba(150,205,255,.3)',0,3.1,.6,4.6); ohneSchatten(g); } },
  { x:4, z:HINTEN, wand:'hinten', steh:[4,-11.4], treffer:[2.2,2.8,.8], trefferY:1.8, baue(g){ /* 2 Röntgenbild der Hand an der Klemmleiste */
      box(g,2.2,.12,.12,METALL,0,4.42,.06); [-1,1].forEach(a=>box(g,.06,.2,.1,METALL2,a*1.0,4.42,.05));
      box(g,1.56,1.96,.04,0x4a5868,0,3.32,.1);
      const hb=new THREE.Mesh(new THREE.PlaneGeometry(1.44,1.82),new THREE.MeshBasicMaterial({map:handRoentgen()})); hb.position.set(0,3.32,.125); g.add(hb);
      box(g,.36,.22,.08,DUNKEL,0,4.3,.16); ball(g,.05,METALL,0,4.3,.21);
      schein(g,'rgba(150,205,255,.18)',0,3.3,.4,2.4); ohneSchatten(g); } },
  { x:-14.5, z:-4.5, steh:[-14.5,-2.9], kasten:[2.3,.9], treffer:[2.3,2.5,1.0], baue(g,k){ /* 3 Röntgen-Schutzwand zum Rollen */
      box(g,2.1,.1,.7,METALL2,0,.18,0); [-1,1].forEach(a=>[-1,1].forEach(c=>ball(g,.08,DUNKEL,a*.95,.08,c*.3,1,1,.7)));
      box(g,2.0,1.95,.12,0x7a8aa8,0,1.3,0); [-1,1].forEach(a=>box(g,.08,2.05,.16,0x3a4a60,a*1.0,1.3,0)); box(g,2.08,.08,.16,0x3a4a60,0,2.3,0);
      box(g,1.3,.66,.03,mat(0xbfe6fa,{emissive:0x2a4a5a}),0,1.82,.075); box(g,1.38,.06,.05,0x3a4a60,0,2.16,.08); box(g,1.38,.06,.05,0x3a4a60,0,1.48,.08);
      strich(g,[-.45,1.6,.095],[-.2,2.0,.095],.018,WEISS); strich(g,[-.25,1.58,.095],[.05,2.04,.095],.012,WEISS);
      KH.tafel(g,teddyAufkleber(),.9,.45,0,.98,.065);
      [-1,1].forEach(a=>{ box(g,.05,.5,.05,METALL,a*1.14,1.35,0); box(g,.12,.05,.05,METALL,a*1.08,1.6,0); box(g,.12,.05,.05,METALL,a*1.08,1.1,0); });
      verschmelze(g); k.verdecker(g,-14.5,-4.5,1.1); } },
  { x:.5, z:-6, steh:[.5,-4.2], kasten:[4.4,1.5], treffer:[4.0,1.6,1.4], baue(g){ /* 4 Röntgentisch mit liegendem Teddy */
      box(g,1.4,.08,1.0,GRAUBLAU,0,.04,0); box(g,.8,.72,.7,GRAUBLAU,0,.42,0);
      box(g,3.6,.14,1.25,0xe8ecf0,0,.86,0); box(g,3.62,.05,1.27,TUERKIS,0,.79,0); box(g,1.0,.08,.9,DUNKEL,.2,.74,0);
      box(g,3.3,.08,1.05,0xa8d8f0,0,.97,0); box(g,.5,.12,.72,WEISS,-1.35,1.07,0);
      /* Teddy liegt auf dem Rücken, Kopf auf dem Kissen */
      const hal=gruppe(g,-.62,1.21,0); hal.rotation.y=Math.PI/2; const td=KH.teddy(hal,0,0,0,0,1.0); td.rotation.x=-Math.PI/2;
      /* Tritt für Kinder */
      box(g,.62,.26,.6,TUERKIS,2.05,.13,.2); box(g,.62,.04,.6,0x1f7a80,2.05,.27,.2);
      [-1,1].forEach(a=>box(g,.08,.08,.08,METALL2,a*1.75,.86,.66)); } },
  { x:6.5, z:-2.5, steh:[6.5,-.7], r:.8, treffer:[1.9,2.6,1.2], baue(g){ /* 5 Schürzenständer mit drei Schutzschürzen */
      walze(g,.55,.08,GRAUBLAU,0,.04,0); ball(g,.12,GRAUBLAU,0,.12,0,1,.6,1); walze(g,.05,2.4,METALL,0,1.25,0);
      quer(walze(g,.04,1.7,METALL,0,2.42,0)); [-.85,.85].forEach(a=>ball(g,.06,METALL,a,2.42,0));
      [[-.56,0x3a6ec8],[0,0x3aa86a],[.56,ROSA]].forEach(([a,c])=>{ box(g,.04,.12,.04,METALL2,a,2.36,0); ball(g,.05,WEISS,a,2.3,.04);
        box(g,.5,1.05,.07,c,a,1.6,.06); [-1,1].forEach(s=>box(g,.12,.3,.07,c,a+s*.17,2.2,.06)); box(g,.52,.07,.08,0x3a4a60,a,1.08,.06); box(g,.36,.06,.08,WEISS,a,1.9,.1); }); } },
  { x:18, z:-3, wand:'rechts', dreh:-Math.PI/2, steh:[16.3,-3], treffer:[2.6,2.4,.8], trefferY:1.9, baue(g){ /* 6 Knochen-Poster */
      box(g,2.5,1.95,.06,0x8a6a40,0,3.1,.03); KH.tafel(g,posterBild(),2.36,1.78,0,3.1,.07);
      [-1,1].forEach(a=>ball(g,.05,ROT,a*1.1,3.92,.09)); ohneSchatten(g); } },
  { x:10.5, z:2.5, steh:[10.5,4.4], r:.75, treffer:[1.4,2.6,1.3], baue(g,k){ /* 7 Teddy im Rollstuhl mit Armschlinge und Luftballon */
      KH.rollstuhl(g,0,0,0,1.05,LILA);
      KH.teddy(g,0,.58,.05,0,1.05);
      box(g,.2,.18,.08,WEISS,.21,.9,.19); strich(g,[.21,.99,.2],[-.08,1.16,.12],.03,WEISS); strich(g,[.21,.99,.2],[.14,1.16,.1],.03,WEISS);
      const bd=walze(g,.105,.14,WEISS,.126,.66,.18); bd.rotation.x=Math.PI/2;
      const bl=lebt(g,.32,0,-.3); strich(bl,[0,1.18,0],[0,2.0,0],.01,WEISS); ball(bl,.24,ORANGE,0,2.2,0,1,1.15,1); kegel(bl,.05,.08,ORANGE,0,1.95,0).rotation.x=Math.PI;
      k.anim.push(t=>{ bl.rotation.z=Math.sin(t*1.3)*.07; bl.rotation.x=Math.sin(t*.9)*.05; }); } },
  { x:15.5, z:8.5, steh:[13.7,8.5], r:.75, treffer:[1.5,1.6,1.5], baue(g){ /* 8 Kuscheltier-Korb mit Teddy und Hase */
      rohr(g,.62,.5,.6,0xc8963a,0,.3,0,16); walze(g,.56,.04,0xf6c8d8,0,.61,0);
      flach(ring(g,.61,.035,0x8a5a20,0,.6,0)); flach(ring(g,.55,.03,0x8a5a20,0,.2,0)); flach(ring(g,.585,.03,0x8a5a20,0,.4,0));
      ring(g,.5,.035,0x8a5a20,0,.6,0,Math.PI).rotation.y=Math.PI/2;
      KH.teddy(g,-.24,.42,0,.25,.85,0xe8c890,ROSA);
      const H2=gruppe(g,.24,.5,.02); H2.rotation.y=-.3;
      ball(H2,.2,WEISS,0,.15,0,1,1.1,.9); ball(H2,.16,WEISS,0,.46,.02); [-1,1].forEach(s=>{ ball(H2,.055,WEISS,s*.07,.72,-.02,.7,2.4,.6); ball(H2,.03,ROSA,s*.07,.72,.02,.6,2.0,.3); ball(H2,.022,SCHWARZ,s*.06,.5,.15); });
      ball(H2,.025,ROSA,0,.44,.18); ball(H2,.07,WEISS,0,.12,.17,1,1,.6); } },
  { x:12, z:-9.4, steh:[12,-7.2], kasten:[4.8,2.6], treffer:[4.8,2.8,2.6], baue(g,k){ /* 9 Schaltpult hinter der Glasscheibe */
      k.kasten(12,-12.1,4.8,2.8); /* hinterer Teil der Kabine */
      const GL=basis(0xcfeaff,{transparent:true,opacity:.18,depthWrite:false});
      /* Glasscheibe vorn: unten fest, oben Glas; dazu Seitenwände bis zur Rückwand */
      box(g,4.6,1.05,.14,PANEEL,0,.53,1.15); box(g,4.7,.08,.34,WEISS,0,1.08,1.15); hell(box(g,4.44,1.55,.04,GL,0,1.86,1.15)); box(g,4.8,.16,.2,GRAUBLAU,0,2.72,1.15);
      strich(g,[1.85,1.3,1.18],[2.15,1.9,1.18],.02,WEISS); strich(g,[1.95,1.25,1.18],[2.18,1.65,1.18],.012,WEISS);
      [-1,1].forEach(a=>{ box(g,.16,2.8,.2,GRAUBLAU,a*2.32,1.4,1.15); box(g,.14,1.05,5.25,PANEEL,a*2.32,.53,-1.48); box(g,.2,.08,5.25,WEISS,a*2.32,1.08,-1.48);
        hell(box(g,.04,1.55,5.2,GL,a*2.32,1.86,-1.48)); box(g,.18,.16,5.25,GRAUBLAU,a*2.32,2.72,-1.48); });
      /* Pult mit Knöpfen */
      box(g,3.8,.9,.85,0x51627a,0,.45,0); box(g,3.9,.06,.95,0x34404f,0,.93,0);
      [[-1.5,ROT],[-1.25,GELB],[-1.0,GRUEN],[1.0,BLAU],[1.25,ROT],[1.5,GELB]].forEach(([a,c])=>ball(g,.07,c,a,.98,-.22,1,.5,1));
      for(let i=0;i<4;i++) for(let j=0;j<2;j++) box(g,.12,.04,.1,0xd8dee6,-.3+i*.18,.97,-.32+j*.14);
      box(g,.12,.2,.12,DUNKEL,.6,1.04,-.25); ball(g,.08,ROT,.6,1.16,-.25);
      /* Sprechanlage mit Mikrofon */
      box(g,.34,.12,.24,DUNKEL,1.5,1.0,.2); strich(g,[1.5,1.06,.2],[1.4,1.4,0],.02,METALL2); ball(g,.05,DUNKEL,1.4,1.42,-.02);
      /* blinkende Lämpchen */
      const L=[0x40ff60,0xffd030,0xff4030,0x40b0ff,0x40ff60].map((f,i)=>{ const q=lebt(g,-1.5+i*.28,.97,.3); hell(ball(q,.055,basis(f),0,0,0,1,.6,1)); return q; });
      /* zwei Bildschirme, zur Scheibe gedreht */
      const SCR=mat(0x2a70c0,{emissive:0x14406a}), SL=basis(0xbfe4ff);
      [-1,1].forEach(a=>{ const m=gruppe(g,a*1.05,.96,.3); m.rotation.y=Math.PI+a*.25; walze(m,.05,.3,METALL2,0,.15,0); box(m,.4,.04,.25,METALL2,0,.02,0); box(m,1.1,.72,.08,DUNKEL,0,.66,0); box(m,.98,.6,.02,SCR,0,.66,.05);
        if(a<0){ ball(m,.1,SL,0,.8,.065,1,1,.1); [-1,1].forEach(s=>ball(m,.04,SL,s*.08,.88,.065,1,1,.1)); ball(m,.13,SL,0,.56,.065,1,1.1,.1); }
        else { [0,1,2,3,4,5].forEach(i=>box(m,.14,.03,.01,SL,-.36+i*.14,.66+((i%3)-1)*.1,.065)); ball(m,.035,basis(0x80ff90),.36,.86,.07); } });
      /* kleiner dritter Bildschirm oben an der Scheibe, für die Kinder: Teddy mit Herz */
      const m3=gruppe(g,-1.4,2.82,1.32); walze(m3,.03,.2,METALL2,0,.08,-.05); box(m3,.86,.56,.08,DUNKEL,0,-.25,0); box(m3,.76,.46,.02,SCR,0,-.25,.045);
      ball(m3,.08,SL,-.12,-.18,.06,1,1,.1); [-1,1].forEach(s=>ball(m3,.035,SL,-.12+s*.07,-.1,.06,1,1,.1)); ball(m3,.1,SL,-.12,-.36,.06,1,1.1,.1); ball(m3,.06,basis(0xff8aa8),.2,-.25,.06,1,1,.1);
      /* Ärztin am Pult, Kopf schaut zwischen Bildschirmen und Raum hin und her */
      const d=KH.arzt(k,g,.3,-1.0,0,{ ruhig:true, haar:0x3a2414, rock:true });
      hocker(g,-1.35,-1.5,0x2a4a6a);
      k.anim.push(t=>{ d.kopf.rotation.y=Math.sin(t*.5)*.55; d.kopf.rotation.x=.12+Math.sin(t*.9)*.06; d.armL.rotation.x=-.8+Math.sin(t*7)*.06; d.armR.rotation.x=-.8+Math.sin(t*7+2)*.06;
        L.forEach((q,i)=>{ q.visible=Math.sin(t*(2.1+i*.6)+i*1.7)>-.3; }); }); } },
  { x:-10.5, z:3.5, steh:[-10.5,5.3], kasten:[2.2,1.1], treffer:[2.2,1.8,1.2], baue(g){ /* 10 Gipswagen */
      [-1,1].forEach(a=>[-1,1].forEach(c=>{ walze(g,.035,.92,METALL,a*.8,.55,c*.4); ball(g,.08,DUNKEL,a*.8,.08,c*.4,1,1,.6); }));
      box(g,1.75,.07,.95,WEISS,0,.98,0); box(g,1.75,.05,.95,WEISS,0,.4,0);
      [-1,1].forEach(c=>box(g,1.8,.1,.04,TUERKIS,0,1.03,c*.48)); [-1,1].forEach(a=>box(g,.04,.1,.98,TUERKIS,a*.88,1.03,0));
      [-1,1].forEach(c=>box(g,.05,.3,.05,METALL,-.9,1.15,c*.36)); flach(walze(g,.04,.82,METALL,-.9,1.3,0));
      /* Schüssel mit Wasser */
      walze(g,.2,.03,WEISS,-.42,1.03,-.05); rohr(g,.3,.2,.2,WEISS,-.42,1.12,-.05,16,true); walze(g,.27,.02,mat(0x8ad0f4,{emissive:0x1a4a6a}),-.42,1.17,-.05);
      /* weiße Gipsbinden-Rollen */
      [[.08,-.3],[.36,-.3],[.08,-.08],[.36,-.08]].forEach(([x,z])=>quer(walze(g,.09,.26,WEISS,x,1.11,z))); quer(walze(g,.09,.26,0xf4f0e8,.22,1.27,-.19));
      /* bunte Binden */
      [[ROSA,-.32],[HELLBLAU,-.1],[LAUB2,.12]].forEach(([c,z])=>{ walze(g,.085,.16,c,.7,1.1,z); walze(g,.03,.17,WEISS,.7,1.1,z); });
      /* bunte Schienen, nebeneinander */
      [[ROSA,.24],[GELB,.36],[HELLBLAU,.48]].forEach(([c,z],i)=>{ const s=box(g,.72,.03,.09,c,-.1+i*.08,1.035,z-.04); s.rotation.y=.08*(i-1); });
      /* unten: Schale mit Rollen und Wasserkanne */
      box(g,.9,.2,.6,HELLBLAU,-.3,.52,0); [-.55,-.3,-.05].forEach(x=>quer(walze(g,.08,.22,WEISS,x,.62,0)));
      walze(g,.12,.32,0x3a7cc8,.5,.58,0); walze(g,.04,.1,0x3a7cc8,.5,.78,0); } }
];

return { titel:'Der Röntgenraum', breite:B, tiefe:T, oben:['12,20,38','36,52,86','92,114,156'], baue, gegenstaende, verstecke };
})();

/* Raum 3: Die Kinderstation. Wände in Regenbogen-Streifen mit aufgemalter Sonne, Wolken, Elefant, Löwe und Ballon,
   großer Regenbogen über der Tür, heller Boden, Wimpelketten, bunte Hängelampen.
   Kinder sitzen mit Teddys in den Betten, eine Mutter liest vor, ein Arzt besucht ein Kind, ein Kind baut in der Spielecke,
   zwei Kinder schauen dem Puppentheater zu, eine Pflegekraft geht durch den Raum.
   Gegenstände 1 bis 8 wie im 2D-Szenario, 9 (Puppentheater) und 10 (Essenswagen) sind neu.
   Ausgang: die Giraffen-Tür in der Mitte der Rückwand (ein Flügel mit aufgemalter Giraffe, schwenkt in den Raum), dahinter der Flur. */
RAEUME3D.krankenhaus[2] = (function(){
const { HOLZ2, HOLZ3, HELLHOLZ, LAUB, LAUB2, LAUB3, ROT, GRUEN, BLAU, HELLBLAU, GELB, ORANGE, WEISS, SCHWARZ, METALL, METALL2, DUNKEL, MINT, TUERKIS, ROSA, LILA, HIMMEL } = KH;
const B=36, T=27, H=6.4, HINTEN=-13.5;
const AX=0;                       /* Mitte der Giraffen-Tür */
const PINK=0xf2a6c0, SAHNE=0xfff8ec, BROT=0xd89a52;
const BUNT=[ROT,GELB,HELLBLAU,GRUEN,ORANGE,LILA,ROSA,BLAU];
const RB=[0xe8404a,0xf28a2a,0xf6d040,0x5ac05a,0x4a8ae0,0x9a6ad8];

const hell=m=>{ m.castShadow=false; return m; };
const quer=m=>{ m.rotation.z=Math.PI/2; return m; };    /* Walze entlang x */
const flach=m=>{ m.rotation.x=Math.PI/2; return m; };   /* Walze nach vorn */
const ohneSchatten=g=>g.traverse(m=>{ if(m.isMesh) m.castShadow=false; });
const lebt=(par,x,y,z)=>{ const g=gruppe(par,x,y,z); g.userData.lebendig=true; return g; };
/* aufgemaltes Bild (durchsichtige Stellen fallen weg) */
const malen=(par,tex,w,h,x,y,z,dreh)=>{ const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshLambertMaterial({map:tex,alphaTest:.5})); m.position.set(x,y,z); m.rotation.y=dreh||0; m.receiveShadow=true; par.add(m); return m; };
/* flacher Stern als ein Körper, Blick nach +z */
function sternGeo(r){ const s=new THREE.Shape(); for(let i=0;i<10;i++){ const a=Math.PI/2+i*Math.PI/5, q=i%2?r*.45:r; if(i) s.lineTo(Math.cos(a)*q,Math.sin(a)*q); else s.moveTo(Math.cos(a)*q,Math.sin(a)*q); } return new THREE.ExtrudeGeometry(s,{depth:.06,bevelEnabled:false}); }
function stern(par,r,f,x,y,z){ const m=new THREE.Mesh(sternGeo(r),mat(f)); m.position.set(x,y,z); m.castShadow=true; par.add(m); return m; }

/* ---------- Bilder ---------- */
/* Wand: senkrechte Streifen in Pastellfarben */
function streifenBild(){
  return bild(512,512,(g)=>{ ['#fff4c8','#d8f4e4','#fde0e8','#dcecfc'].forEach((f,i)=>{ g.fillStyle=f; g.fillRect(i*128,0,128,512); });
    for(let i=0;i<600;i++){ g.fillStyle=i%2?'rgba(255,255,255,.2)':'rgba(140,110,90,.05)'; g.fillRect(zufall()*510,zufall()*510,2+zufall()*3,2+zufall()*3); }
    g.fillStyle='rgba(255,255,255,.45)'; for(let i=0;i<4;i++) g.fillRect(i*128,0,4,512); });
}
/* großer Regenbogen über der Tür, Wolken an den Enden (Mitte unten) */
function regenbogenBild(){
  return bild(1024,512,(g)=>{ g.lineWidth=15; ['#e8404a','#f28a2a','#f6d040','#5ac05a','#4a8ae0','#9a6ad8'].forEach((f,i)=>{ g.strokeStyle=f; g.beginPath(); g.arc(512,520,497-i*14,Math.PI,0); g.stroke(); });
    [-1,1].forEach(v=>{ const K=[[0,486,40],[-34,500,28],[34,498,30],[0,462,26]]; g.fillStyle='#bcd8ee'; K.forEach(([x,y,r])=>{ g.beginPath(); g.arc(512+v*462+x,y,r+4,0,7); g.fill(); });
      g.fillStyle='#ffffff'; K.forEach(([x,y,r])=>{ g.beginPath(); g.arc(512+v*462+x,y,r,0,7); g.fill(); }); }); });
}
/* Türflügel mit großer Giraffe */
function giraffeBild(){
  return bild(256,352,(g)=>{ const v=g.createLinearGradient(0,0,0,352); v.addColorStop(0,'#9ad6f6'); v.addColorStop(1,'#e6f6ff'); g.fillStyle=v; g.fillRect(0,0,256,352);
    g.fillStyle='#8ad070'; g.fillRect(0,302,256,50); g.fillStyle='#ffe25a'; g.beginPath(); g.arc(212,42,22,0,7); g.fill();
    g.fillStyle='#ffffff'; [[36,58,15],[56,52,19],[76,60,13]].forEach(([x,y,r])=>{ g.beginPath(); g.arc(x,y,r,0,7); g.fill(); });
    const GF='#f6c040', FL='#a8642a';
    g.fillStyle=GF; [22,44,90,112].forEach(x=>g.fillRect(x,232,14,80)); g.fillStyle=FL; [22,44,90,112].forEach(x=>g.fillRect(x,304,14,10));
    g.fillStyle=GF; g.beginPath(); g.ellipse(70,238,62,34,0,0,7); g.fill();
    g.beginPath(); g.moveTo(96,222); g.lineTo(128,84); g.lineTo(152,90); g.lineTo(128,234); g.closePath(); g.fill();
    g.beginPath(); g.ellipse(150,78,30,19,-.35,0,7); g.fill(); g.beginPath(); g.ellipse(120,66,12,6,.5,0,7); g.fill();
    g.strokeStyle=FL; g.lineWidth=5; g.beginPath(); g.moveTo(136,62); g.lineTo(132,40); g.moveTo(150,58); g.lineTo(150,36); g.stroke();
    g.fillStyle=FL; [[132,38],[150,34]].forEach(([x,y])=>{ g.beginPath(); g.arc(x,y,6,0,7); g.fill(); });
    [[40,230,12],[70,224,14],[100,238,11],[54,254,9],[84,256,8],[116,190,8],[124,150,7],[134,112,6],[108,214,7],[24,244,7]].forEach(([x,y,r])=>{ g.beginPath(); g.ellipse(x,y,r,r*.8,.4,0,7); g.fill(); });
    for(let i=0;i<7;i++){ g.beginPath(); g.arc(122+i*3.4,98+i*19,5,0,7); g.fill(); }
    g.fillStyle='#2a1a10'; g.beginPath(); g.arc(150,70,4.5,0,7); g.fill(); g.beginPath(); g.arc(174,84,2.5,0,7); g.fill();
    g.strokeStyle='#2a1a10'; g.lineWidth=2.5; g.beginPath(); g.arc(162,84,9,.3,1.6); g.stroke();
    g.strokeStyle=GF; g.lineWidth=5; g.beginPath(); g.moveTo(10,232); g.lineTo(6,266); g.stroke(); g.fillStyle=FL; g.beginPath(); g.arc(6,270,6,0,7); g.fill();
    g.strokeStyle='#f6c040'; g.lineWidth=10; g.strokeRect(5,5,246,342); });
}
function himmelBild(){
  return bild(128,128,(g)=>{ const v=g.createLinearGradient(0,0,0,128); v.addColorStop(0,'#84c6f6'); v.addColorStop(1,'#eaf6ff'); g.fillStyle=v; g.fillRect(0,0,128,128);
    g.fillStyle='#ffffff'; [[40,50,16],[58,44,20],[78,52,14]].forEach(([x,y,r])=>{ g.beginPath(); g.arc(x,y,r,0,7); g.fill(); }); g.fillStyle='#8ac050'; g.fillRect(0,108,128,20); });
}
function fieberBild(){
  return bild(320,240,(g)=>{ g.fillStyle='#ffffff'; g.fillRect(0,0,320,240); g.strokeStyle='#e04a4a'; g.lineWidth=10; g.strokeRect(5,5,310,230);
    g.fillStyle='#2a3a5a'; g.font='700 30px Andika, Arial, sans-serif'; g.textBaseline='middle'; g.fillText('Fieber',26,36);
    g.strokeStyle='#d8dce4'; g.lineWidth=2; for(let i=0;i<5;i++){ g.beginPath(); g.moveTo(40,80+i*30); g.lineTo(296,80+i*30); g.stroke(); }
    for(let i=0;i<7;i++){ g.beginPath(); g.moveTo(52+i*40,70); g.lineTo(52+i*40,206); g.stroke(); }
    g.strokeStyle='#3a4a5a'; g.lineWidth=4; g.beginPath(); g.moveTo(40,64); g.lineTo(40,206); g.lineTo(300,206); g.stroke();
    const P=[[52,96],[92,128],[132,150],[172,170],[212,182],[252,188],[292,190]];
    g.strokeStyle='#e03a3a'; g.lineWidth=5; g.beginPath(); P.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y)); g.stroke();
    g.fillStyle='#e03a3a'; P.forEach(([x,y])=>{ g.beginPath(); g.arc(x,y,7,0,7); g.fill(); });
    g.fillStyle='#4a8ae0'; g.fillRect(266,18,14,42); g.beginPath(); g.arc(273,62,11,0,7); g.fill(); g.fillStyle='#e03a3a'; g.fillRect(270,38,8,24); g.beginPath(); g.arc(273,62,7,0,7); g.fill(); });
}
function essenBild(){
  return bild(320,256,(g)=>{ g.fillStyle='#f4fff0'; g.fillRect(0,0,320,256); g.strokeStyle='#5ab05a'; g.lineWidth=10; g.strokeRect(5,5,310,246);
    g.fillStyle='#2a5a2a'; g.font='700 30px Andika, Arial, sans-serif'; g.textAlign='center'; g.textBaseline='middle'; g.fillText('Gesund essen',160,34);
    const mx=126, my=152, r=80; g.fillStyle='#ffffff'; g.beginPath(); g.arc(mx,my,r+9,0,7); g.fill(); g.strokeStyle='#b8c0c8'; g.lineWidth=3; g.stroke();
    [['#a8e08a',-Math.PI/2,0],['#ffc890',0,Math.PI/2],['#f0d8a0',Math.PI/2,Math.PI],['#cfe8ff',Math.PI,Math.PI*1.5]].forEach(([f,a,b])=>{ g.fillStyle=f; g.beginPath(); g.moveTo(mx,my); g.arc(mx,my,r,a,b); g.closePath(); g.fill(); });
    /* Brokkoli */ g.fillStyle='#6a9a3a'; g.fillRect(mx+34,my-38,8,22); g.fillStyle='#3a8a3a'; [[mx+30,my-44],[mx+46,my-44],[mx+38,my-54]].forEach(([x,y])=>{ g.beginPath(); g.arc(x,y,11,0,7); g.fill(); });
    /* Apfel */ g.fillStyle='#e03a3a'; g.beginPath(); g.arc(mx+38,my+40,17,0,7); g.fill(); g.fillStyle='#4a9a3a'; g.beginPath(); g.ellipse(mx+44,my+20,7,4,-.5,0,7); g.fill();
    /* Brot */ g.fillStyle='#c8843a'; g.beginPath(); g.ellipse(mx-40,my+38,26,16,0,0,7); g.fill(); g.strokeStyle='#8a5420'; g.lineWidth=3; [-10,0,10].forEach(d=>{ g.beginPath(); g.moveTo(mx-40+d-5,my+30); g.lineTo(mx-40+d+5,my+46); g.stroke(); });
    /* Milch */ g.fillStyle='#ffffff'; g.fillRect(mx-54,my-58,26,38); g.fillStyle='#4a8ae0'; g.fillRect(mx-54,my-46,26,10); g.beginPath(); g.moveTo(mx-54,my-58); g.lineTo(mx-41,my-70); g.lineTo(mx-28,my-58); g.fill();
    /* Wasserglas */ g.fillStyle='#e8f6ff'; g.fillRect(246,100,44,96); g.fillStyle='#8ac8f0'; g.fillRect(248,128,40,66); g.strokeStyle='#5a8ab0'; g.lineWidth=4; g.strokeRect(246,100,44,96); });
}
function anzeigeBild(){
  return bild(128,72,(g)=>{ g.fillStyle='#1a3a2a'; g.fillRect(0,0,128,72); g.fillStyle='#9af0c0'; g.font='700 40px Andika, Arial, sans-serif'; g.textAlign='center'; g.textBaseline='middle'; g.fillText('12 kg',64,38); });
}
function sonneBild(){
  return bild(256,256,(g)=>{ g.fillStyle='#ffb830'; for(let i=0;i<12;i++){ const a=i*Math.PI/6; g.beginPath(); g.moveTo(128+Math.cos(a-.17)*72,128+Math.sin(a-.17)*72); g.lineTo(128+Math.cos(a)*124,128+Math.sin(a)*124); g.lineTo(128+Math.cos(a+.17)*72,128+Math.sin(a+.17)*72); g.fill(); }
    g.fillStyle='#ffe04a'; g.beginPath(); g.arc(128,128,78,0,7); g.fill();
    g.fillStyle='#5a3a10'; [104,152].forEach(x=>{ g.beginPath(); g.arc(x,112,8,0,7); g.fill(); });
    g.fillStyle='rgba(240,120,100,.5)'; [90,166].forEach(x=>{ g.beginPath(); g.arc(x,142,13,0,7); g.fill(); });
    g.strokeStyle='#5a3a10'; g.lineWidth=6; g.lineCap='round'; g.beginPath(); g.arc(128,134,30,.35,Math.PI-.35); g.stroke(); });
}
function wolkeBild(){
  return bild(256,128,(g)=>{ const K=[[70,78,34],[120,58,44],[172,74,36],[206,88,24],[44,92,22],[128,90,32]];
    g.fillStyle='#bcd8ee'; K.forEach(([x,y,r])=>{ g.beginPath(); g.arc(x,y,r+4,0,7); g.fill(); }); g.fillStyle='#ffffff'; K.forEach(([x,y,r])=>{ g.beginPath(); g.arc(x,y,r,0,7); g.fill(); }); });
}
function elefantBild(){
  return bild(256,200,(g)=>{ const F='#9aa8bc', D='#7a889c';
    g.fillStyle=F; [70,100,156,184].forEach(x=>g.fillRect(x-14,120,28,70)); g.fillStyle='#e8ecf2'; [70,100,156,184].forEach(x=>g.fillRect(x-14,184,28,6));
    g.fillStyle=F; g.beginPath(); g.ellipse(128,112,82,52,0,0,7); g.fill(); g.beginPath(); g.arc(200,82,40,0,7); g.fill();
    g.strokeStyle=F; g.lineWidth=20; g.lineCap='round'; g.beginPath(); g.moveTo(228,96); g.quadraticCurveTo(252,130,236,160); g.stroke();
    g.fillStyle=D; g.beginPath(); g.ellipse(178,88,24,32,-.2,0,7); g.fill();
    g.fillStyle='#2a2a3a'; g.beginPath(); g.arc(214,72,5,0,7); g.fill(); g.fillStyle='rgba(240,140,160,.6)'; g.beginPath(); g.arc(222,96,8,0,7); g.fill();
    g.strokeStyle=F; g.lineWidth=5; g.beginPath(); g.moveTo(48,104); g.lineTo(32,132); g.stroke(); });
}
function loeweBild(){
  return bild(256,256,(g)=>{ g.fillStyle='#f2c060'; g.beginPath(); g.ellipse(128,198,62,38,0,0,7); g.fill(); [86,110,146,170].forEach(x=>g.fillRect(x-10,206,20,44));
    g.fillStyle='#d8782a'; for(let i=0;i<14;i++){ const a=i*Math.PI/7; g.beginPath(); g.arc(128+Math.cos(a)*60,100+Math.sin(a)*60,26,0,7); g.fill(); }
    g.fillStyle='#f6c860'; g.beginPath(); g.arc(128,100,58,0,7); g.fill(); [92,164].forEach(x=>{ g.beginPath(); g.arc(x,56,14,0,7); g.fill(); });
    g.fillStyle='#3a2410'; [108,148].forEach(x=>{ g.beginPath(); g.arc(x,92,7,0,7); g.fill(); });
    g.fillStyle='#8a4a2a'; g.beginPath(); g.moveTo(116,112); g.lineTo(140,112); g.lineTo(128,126); g.fill();
    g.strokeStyle='#8a4a2a'; g.lineWidth=4; g.lineCap='round'; g.beginPath(); g.arc(118,130,10,.2,Math.PI-.4); g.stroke(); g.beginPath(); g.arc(138,130,10,.4,Math.PI-.2); g.stroke(); });
}
function ballonBild(){
  return bild(192,256,(g)=>{ g.save(); g.beginPath(); g.arc(96,92,80,0,7); g.clip(); ['#e8404a','#f6d040','#4a8ae0','#5ac05a','#f28a2a'].forEach((f,i)=>{ g.fillStyle=f; g.fillRect(16+i*32,0,32,200); }); g.restore();
    g.strokeStyle='#7a5a3a'; g.lineWidth=3; g.beginPath(); g.moveTo(44,152); g.lineTo(80,212); g.moveTo(148,152); g.lineTo(112,212); g.stroke(); g.fillStyle='#b07a40'; g.fillRect(76,208,40,32); });
}

/* ---------- Ausgang: die Giraffen-Tür zum Flur ---------- */
function baueTuer(k,sc,hinten){
  const Z=HINTEN;
  /* der Flur dahinter */
  const fl=gruppe(hinten,0,0,0), wt=KH.putzBild('#fdeef2');
  KH.tafel(hinten,wt,6.4,6.4,AX,3.2,Z-6.0);
  [-1,1].forEach(v=>{ const w=KH.tafel(hinten,wt,5.6,6.4,AX+v*2.9,3.2,Z-3.2); w.rotation.y=-v*Math.PI/2; });
  hell(box(fl,5.8,.04,5.6,0xe8e0d0,AX,-.012,Z-3.2)); hell(box(fl,2.0,.02,5.4,0xf6d860,AX,.015,Z-3.1));
  [-1,1].forEach(v=>{ box(fl,.08,1.0,5.4,0xd8f4e4,AX+v*2.85,.5,Z-3.2); strich(fl,[AX+v*2.78,.95,Z-.6],[AX+v*2.78,.95,Z-5.8],.045,HELLHOLZ); });
  box(fl,2.4,2.0,.1,WEISS,AX,3.0,Z-5.93); box(fl,.07,1.7,.05,WEISS,AX,3.0,Z-5.83);
  KH.lampe(fl,AX,4.6,Z-3.0,PINK,.8);
  verschmelze(fl); ohneSchatten(fl);
  const fen=new THREE.Mesh(new THREE.PlaneGeometry(2.1,1.7),new THREE.MeshBasicMaterial({map:himmelBild()})); fen.position.set(AX,3.0,Z-5.87); hinten.add(fen);
  /* gelber Rahmen mit grünem Sturz und kleinen Herzen */
  const r=gruppe(hinten,AX,0,Z);
  [-1,1].forEach(v=>{ box(r,.4,4.7,.5,GELB,v*1.85,2.35,.2); box(r,.46,.3,.54,0x5ac05a,v*1.85,.15,.2); });
  box(r,4.1,.4,.5,0x5ac05a,0,4.7,.2); box(r,3.4,.05,.6,METALL,0,.025,.15);
  verschmelze(r);
  [-1,1].forEach(v=>KH.tafel(hinten,KH.herzBild('#5ac05a'),.34,.34,AX+v*1.3,4.7,Z+.46));
  /* Türflügel: Drehpunkt links, schwingt in den Raum */
  const f=lebt(hinten,AX-1.62,0,Z+.32);
  box(f,3.22,4.42,.12,0xf6c040,1.61,2.23,0);
  const gb=new THREE.Mesh(new THREE.PlaneGeometry(3.0,4.2),new THREE.MeshLambertMaterial({map:giraffeBild()})); gb.position.set(1.61,2.25,.065); f.add(gb);
  box(f,1.3,1.0,.04,WEISS,2.42,1.7,.08); const s=KH.zahlenschloss(f,2.42,1.62,.2); s.scale.setScalar(1.28);
  box(f,.12,.36,.06,METALL2,3.0,1.0,.09); ball(f,.07,METALL,3.0,1.0,.15);
  [1.9,2.6].forEach(y=>box(f,.1,.3,.1,METALL2,.02,y,.02));
  verschmelze(f);
  const glanz=schein(hinten,'rgba(255,225,110,.4)',AX+.9,1.7,Z+1.0,1.2);
  const licht=new THREE.PointLight(0xfff0dd,.35,9,1.5); licht.position.set(AX,3.6,Z-2.6); sc.add(licht);
  k.kasten(AX,-12.95,3.6,1.0); /* geschlossene Tür */
  return ausgang(k,{ name:'Giraffen-Tür', einfach:'Giraffen-Tür', steh:[AX+1.0,-10.4], durch:[AX,-15.4],
    treffer:{x:AX,y:2.3,z:-12.9,b:3.4,h:4.6,t:.9}, schildOben:[AX,5.55,-12.4], glanz:[AX+.8,2.2,-12.6],
    bewege:(auf)=>{ const a=Math.max(0,Math.min(1,(auf-.05)/.88)), w=1.72*a*a*(3-2*a); f.rotation.y=-w; glanz.visible=auf<.05; licht.intensity=.35+.55*auf; } });
}

/* ---------- Bausteine ---------- */
/* Wimpelkette von a nach b ([x,y,z]), hängt in der Mitte um durch herab. L = Liste für KH.viele */
function wimpel(par,L,a,b,durch,dreh){
  const n=Math.max(2,Math.round(Math.hypot(b[0]-a[0],b[2]-a[2])/.5)), P=[];
  for(let i=0;i<=n;i++){ const u=i/n, y=a[1]+(b[1]-a[1])*u-Math.sin(u*Math.PI)*durch, x=a[0]+(b[0]-a[0])*u, z=a[2]+(b[2]-a[2])*u; P.push([x,y,z]);
    if(i>0&&i<n) L.push([x,y-.2,z,.2,.38,.02,RB[i%6],dreh,Math.PI]); }
  for(let i=0;i<P.length-1;i+=2){ const e=P[Math.min(P.length-1,i+2)]; strich(par,P[i],e,.012,WEISS); }
}
/* Hase (Kuscheltier), sitzt, Po bei y, schaut nach +z */
function hase(par,x,y,z,gr){
  const g=gruppe(par,x,y,z); g.scale.setScalar(gr||1); const F=0xf4f0ec, I=0xf6b8c8;
  ball(g,.2,F,0,.2,0,1,1.1,.9); ball(g,.12,0xfffafa,0,.18,.12,1,1.2,.5); ball(g,.14,F,0,.5,.02); ball(g,.06,WEISS,0,.12,-.19);
  [-1,1].forEach(v=>{ ball(g,.055,F,v*.065,.76,0,.7,2.4,.6); ball(g,.03,I,v*.065,.76,.03,.6,2.0,.3); ball(g,.022,SCHWARZ,v*.055,.53,.125);
    ball(g,.06,F,v*.12,.05,.12,1,.7,1.5); ball(g,.05,F,v*.17,.26,.1,1,1.4,1); });
  ball(g,.025,I,0,.48,.15); return g;
}
/* Kind sitzt im Krankenbett, Blick zum Fußende, Decke über den Beinen */
function sitzendesKind(k,bett,o,decke){
  const f=KH.kind(k,bett,-.55,0,Math.PI/2,o); f.g.position.y=.3;
  box(bett,1.75,.26,1.02,decke,.15,.82,0);
  return f;
}
/* Sitzsack */
function sitzsack(par,x,z,f,dreh){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh||0; ball(g,.62,f,0,.36,0,1,.62,1); ball(g,.42,f,0,.62,-.3,1,.9,.6); ball(g,.06,WEISS,0,.6,.5,1,1,.3); return g;
}
/* kleiner Nachttisch mit Becher und Blümchen */
function nachttisch(par,x,z){
  box(par,.72,.75,.6,WEISS,x,.38,z); box(par,.6,.25,.04,0xd8f4e4,x,.55,z+.3); ball(par,.04,METALL,x,.55,z+.33);
  rohr(par,.07,.06,.16,ORANGE,x-.15,.83,z); walze(par,.06,.18,HELLBLAU,x+.16,.84,z); ball(par,.06,GELB,x+.16,1.0,z); ball(par,.045,ROSA,x+.2,1.02,z+.04);
}

/* Wandleuchte (Halbkugel mit Schirm), Blick nach +z */
function wandleuchte(par,x,y,z,dreh,f){
  const g=gruppe(par,x,y,z); g.rotation.y=dreh||0; box(g,.36,.36,.06,WEISS,0,0,.03); ball(g,.26,f,0,.05,.18,1,.7,.7); ball(g,.17,mat(0xfff2c0,{emissive:0xc8a850}),0,-.1,.2,1,.5,1);
}
/* Kinderhocker */
function hocker(par,x,z,f){ walze(par,.22,.06,f,x,.3,z); [-1,1].forEach(a=>[-1,1].forEach(b=>walze(par,.025,.3,HELLHOLZ,x+a*.13,.15,z+b*.13))); }
/* Stuhl mit Lehne, Sitz bei .45, Blick nach +z */
function stuhl(par,x,z,dreh,f){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh||0; box(g,.6,.08,.55,f,0,.45,0); box(g,.6,.6,.07,f,0,.78,-.26);
  [-1,1].forEach(a=>[-1,1].forEach(b=>box(g,.05,.45,.05,METALL,a*.26,.22,b*.24))); return g;
}
/* Kinderrutsche mit Leiter, Plattform bei (x,z), Rutsche nach +x */
function rutsche(par,x,z){
  const g=gruppe(par,x,0,z);
  [-1,1].forEach(a=>[-1,1].forEach(b=>walze(g,.05,1.45,0x4a8ae0,a*.55,.72,b*.55)));
  box(g,1.25,.1,1.25,GELB,0,1.42,0); [-1,1].forEach(b=>box(g,1.25,.5,.06,0x4a8ae0,0,1.72,b*.6)); box(g,.06,.5,1.25,0x4a8ae0,-.6,1.72,0);
  [-1,1].forEach(b=>strich(g,[-.62,0,b*.35],[-.95,1.4,b*.35],.04,ROT)); for(let i=1;i<6;i++){ const u=i/6; strich(g,[-.62-.33*u,1.4*u,-.35],[-.62-.33*u,1.4*u,.35],.03,HELLHOLZ); }
  const r=gruppe(g,.6,1.42,0); r.rotation.z=-.48; box(r,2.9,.06,.8,0xf28a2a,1.45,0,0); [-1,1].forEach(b=>box(r,2.9,.22,.06,0xe8404a,1.45,.1,b*.42));
  box(g,.5,.06,.8,0xf28a2a,3.35,.12,0); return g;
}
/* Bobbycar, Blick nach +x */
function bobbycar(par){
  const g=gruppe(par,0,0,0); box(g,1.0,.28,.46,0xe8404a,0,.3,0); box(g,.35,.2,.44,0xe8404a,.38,.5,0); box(g,.4,.08,.36,DUNKEL,-.2,.48,0);
  strich(g,[.42,.58,0],[.32,.82,0],.03,DUNKEL); const lr=ring(g,.14,.03,DUNKEL,.3,.85,0); lr.rotation.y=Math.PI/2; lr.rotation.x=.4;
  [-1,1].forEach(a=>[-1,1].forEach(b=>flach(walze(g,.13,.08,DUNKEL,a*.36,.13,b*.25)))); ball(g,.06,0xfff2a0,.5,.36,.15,.4,1,1); ball(g,.06,0xfff2a0,.5,.36,-.15,.4,1,1);
  return g;
}
/* Puppenwagen, Blick nach +x, Griff bei -x */
function puppenwagen(par){
  const g=gruppe(par,0,0,0); box(g,.75,.42,.48,0xb8a0e8,0,.66,0); ball(g,.27,0x8a6ad0,-.2,.86,0,.9,.9,.98); box(g,.7,.06,.5,WEISS,.03,.88,0);
  ball(g,.09,0xf0c098,.15,.92,0); ball(g,.1,0xfce0ea,.15,.98,0,1,.5,1);
  [-1,1].forEach(b=>{ strich(g,[-.35,.7,b*.2],[-.62,1.0,b*.2],.025,METALL); [-1,1].forEach(a=>{ strich(g,[a*.28,.46,b*.2],[a*.32,.18,b*.26],.02,METALL); flach(walze(g,.16,.05,DUNKEL,a*.32,.16,b*.27)); }); });
  strich(g,[-.62,1.0,-.24],[-.62,1.0,.24],.035,WEISS); return g;
}
/* Kuschelsofa an der Wand, Blick nach +z */
function sofa(par,x,z,dreh){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh||0; const F=0x7ac8c0;
  box(g,2.0,.4,.8,F,0,.3,0); box(g,2.0,.7,.25,F,0,.75,-.3); [-1,1].forEach(a=>box(g,.22,.55,.8,F,a*1.0,.45,0)); [-1,1].forEach(a=>box(g,.85,.14,.62,0xa8e0d8,a*.44,.57,.06));
  [[-.55,ROSA],[.55,GELB]].forEach(([a,f])=>{ const k2=box(g,.42,.4,.12,f,a,.82,-.12); k2.rotation.x=-.2; }); return g;
}

/* ---------- Raum ---------- */
function baue(k){
  const sc=k.scene;
  const h=KH.huelle(k,{ B,T,H, himmelLicht:0xfffaf2, grund:0x9a8a7a, staerke:.8, sonne:0xfff2d8, sonneStaerke:.4,
    wandBild:streifenBild(), bodenBild:KH.fliesenBild([238,234,222],'#cfc6b4',4), bodenWdh:[6,4.5],
    leiste:PINK, sockel:1.0, sockelFarbe:SAHNE, oeffnung:{x:AX,b:3.3,h:4.5} });
  sc.background=new THREE.Color(0x1e1a24);
  const hinten=h.hinten, links=h.links, rechts=h.rechts;
  const tuer=baueTuer(k,sc,hinten);

  /* ---------- Wandschmuck: Regenbogen, Fries, Wimpel, aufgemalte Bilder ---------- */
  const dh=gruppe(hinten,0,0,0), dl=gruppe(links,0,0,0), dr=gruppe(rechts,0,0,0), Z=HINTEN, LX=-B/2+.03, RX=B/2-.03, LD=Math.PI/2, RD=-Math.PI/2;
  malen(hinten,regenbogenBild(),12.8,6.4,AX,3.2,Z+.11);
  RB.forEach((f,i)=>{ const y=6.0-i*.11;
    [[-18,-4.2],[4.2,18]].forEach(([a,b])=>box(dh,b-a,.11,.04,f,(a+b)/2,y,Z+.03));
    [[dl,-1],[dr,1]].forEach(([g,v])=>box(g,.04,.11,T,f,v*(B/2-.03),y,0)); });
  const W1=[], W2=[], W3=[], TRI=new THREE.ConeGeometry(1,1,3);
  wimpel(dh,W1,[-13.6,5.35,Z+.1],[-4.6,5.35,Z+.1],.4,0); wimpel(dh,W1,[4.6,5.35,Z+.1],[13.6,5.35,Z+.1],.4,0);
  wimpel(dl,W2,[LX+.05,5.2,-13.2],[LX+.05,5.2,-.4],.5,LD); wimpel(dl,W2,[LX+.05,5.2,-.4],[LX+.05,5.2,13.0],.5,LD);
  wimpel(dr,W3,[RX-.05,5.2,-13.2],[RX-.05,5.2,-.4],.5,RD); wimpel(dr,W3,[RX-.05,5.2,-.4],[RX-.05,5.2,13.0],.5,RD);
  KH.viele(dh,TRI,W1); KH.viele(dl,TRI,W2); KH.viele(dr,TRI,W3);
  const wolke=wolkeBild();
  malen(hinten,wolke,2.6,1.3,-11.8,4.2,Z+.06); malen(hinten,wolke,2.2,1.1,15.0,4.3,Z+.06);
  malen(links,elefantBild(),3.2,2.5,LX,3.3,-4.3,LD); malen(links,wolke,2.4,1.2,LX,4.4,.6,LD); malen(links,ballonBild(),1.8,2.4,LX,3.4,9.4,LD); malen(links,wolke,2.0,1.0,LX,4.3,-10.6,LD);
  malen(rechts,sonneBild(),2.8,2.8,RX,3.9,-10.0,RD); malen(rechts,loeweBild(),2.6,2.6,RX,3.6,2.2,RD); malen(rechts,wolke,2.4,1.2,RX,4.5,-3.6,RD); malen(rechts,wolke,2.2,1.1,RX,4.4,10.6,RD);
  [dh,dl,dr].forEach(g=>{ verschmelze(g); ohneSchatten(g); });

  /* ---------- Wandleuchten (keine Hängelampen, der Raum hat keine Decke) ---------- */
  const wl=gruppe(links,0,0,0), wr=gruppe(rechts,0,0,0);
  [[-8.6,3.2,PINK],[.0,3.6,GELB],[6.6,3.4,MINT]].forEach(([z,y,f])=>wandleuchte(wl,LX,y,z,LD,f));
  [[-6.4,3.2,MINT],[-1.0,3.2,PINK],[8.4,3.6,GELB]].forEach(([z,y,f])=>wandleuchte(wr,RX,y,z,RD,f));
  [wl,wr].forEach(g=>{ verschmelze(g); ohneSchatten(g); });

  /* ---------- Möbel und Deko am Boden ---------- */
  const v=gruppe(sc,0,0,0), figuren=[];
  /* Bett hinten links: Kind sitzt mit Teddy */
  KH.krankenbett(v,-11.6,-12.25,-Math.PI/2,{ decke:0xfff0a0, drin:(g)=>{ figuren.push(sitzendesKind(k,g,{ teddy:true, farbe:HELLBLAU, haar:0x7a3a14, phase:3 },0xfff0a0)); } });
  k.kasten(-11.6,-12.25,1.3,2.4);
  nachttisch(v,-9.9,-12.85); k.kasten(-9.9,-12.85,.8,.7);
  /* drei Luftballons am Fußende */
  const ballons=[[ROT,-.25,2.5],[GELB,.05,2.8],[HELLBLAU,.3,2.4]].map(([f,dx,y],i)=>{ const g=lebt(sc,-11.6+dx,0,-11.0); ball(g,.26,f,0,y,0,1,1.18,1); kegel(g,.05,.08,f,0,y-.33,0); strich(g,[0,y-.36,0],[-dx,1.0,0],.008,WEISS); ohneSchatten(g); return g; });
  k.anim.push(t=>ballons.forEach((g,i)=>{ g.rotation.z=Math.sin(t*.9+i*2)*.05; g.rotation.x=Math.sin(t*.7+i)*.04; }));
  /* zwei Betten links und rechts der Giraffen-Tür (im Startbild): zwei Kinder sitzen mit Teddy, eines winkt */
  KH.krankenbett(v,-4.6,-12.2,-Math.PI/2,{ decke:0xb8e8c8, drin:(g)=>{ figuren.push(sitzendesKind(k,g,{ teddy:true, winkt:true, farbe:ROSA, haar:0x3a2414, phase:2 },0xb8e8c8)); } });
  k.kasten(-4.6,-12.2,1.3,2.4);
  KH.krankenbett(v,4.6,-12.2,-Math.PI/2,{ decke:0xd8d0f6, drin:(g)=>{ figuren.push(sitzendesKind(k,g,{ teddy:true, farbe:GELB, haar:0xc89040, phase:6 },0xd8d0f6)); } });
  k.kasten(4.6,-12.2,1.3,2.4);
  /* Bett hinten rechts: Kind sitzt mit Teddy und winkt dem Arzt */
  KH.krankenbett(v,15.0,-12.25,-Math.PI/2,{ decke:0xfcd0dc, drin:(g)=>{ figuren.push(sitzendesKind(k,g,{ teddy:true, winkt:true, farbe:GELB, haar:0xc89040, phase:1 },0xfcd0dc)); } });
  k.kasten(15.0,-12.25,1.3,2.4);
  /* Bett vorn links (weit weg vom Kinderbett): Kind sitzt mit Teddy, die Mutter sitzt auf dem Stuhl und liest vor */
  KH.krankenbett(v,-15.6,10.6,0,{ decke:0xfff0a0, drin:(g)=>{ figuren.push(sitzendesKind(k,g,{ teddy:true, farbe:HELLBLAU, haar:0x6a3a1a, phase:5 },0xfff0a0)); } });
  k.kasten(-15.6,10.6,2.4,1.2);
  stuhl(v,-13.7,10.6,-Math.PI/2,0x8ac8f0); k.kreis(-13.7,10.6,.55);
  /* Topfblumen neben der Tür, vorn und an der rechten Wand */
  [[-2.6,-12.9,ROT],[2.6,-12.9,GELB],[-17.0,12.4,ROSA],[17.0,12.4,LILA],[-8.8,12.5,GELB],[9.0,12.5,ROT],[17.0,-3.4,ROSA]].forEach(([x,z,f])=>{ KH.topfblume(v,x,0,z,f,2.3); k.kreis(x,z,.5); });
  /* Sitzsäcke in der Leseecke */
  sitzsack(v,-16.4,7.0,LILA,.6); k.kreis(-16.4,7.0,.65); sitzsack(v,-15.0,8.2,GELB,-.4); k.kreis(-15.0,8.2,.65);
  /* Kuschelsofa an der rechten Wand */
  sofa(v,17.0,2.4,-Math.PI/2); k.kasten(17.0,2.4,.9,2.3);
  /* Kinderrutsche vorn links */
  rutsche(v,-10.2,8.0); k.kasten(-8.9,8.0,4.7,1.4);
  /* Knettisch rechts der Mitte: eckiger Kindertisch ohne Teppich, drei eckige Hocker, Knete */
  const tx=4.0, tz=-4.6;
  box(v,1.6,.06,1.0,0xfff0a0,tx,.55,tz); box(v,1.64,.04,1.04,0xf28a2a,tx,.51,tz); [-1,1].forEach(a=>[-1,1].forEach(b=>box(v,.07,.5,.07,0xf28a2a,tx+a*.72,.25,tz+b*.42)));
  [[tx-1.0,tz,ROT],[tx+1.0,tz,HELLBLAU],[tx,tz+.85,GELB]].forEach(([x,z,f])=>{ box(v,.42,.06,.42,f,x,.3,z); [-1,1].forEach(a=>[-1,1].forEach(b=>box(v,.04,.28,.04,HELLHOLZ,x+a*.17,.14,z+b*.17))); });
  [[-.35,.1,ROT],[.3,-.2,BLAU],[.1,.3,GRUEN],[-.1,-.3,GELB]].forEach(([a,b,f])=>ball(v,.09,f,tx+a,.64,tz+b,1,.8,1));
  strich(v,[tx-.2,.61,tz-.15],[tx+.15,.61,tz+.05],.04,0xf28a2a); quer(walze(v,.05,.4,HELLHOLZ,tx+.45,.62,tz+.25)).rotation.y=.5;
  stern(v,.12,LILA,tx-.5,.6,tz-.25).rotation.x=-Math.PI/2;
  k.kasten(tx,tz,3.0,2.2);
  /* Sitzbank vorn mit zwei Kuscheltieren */
  box(v,2.6,.1,.6,HELLHOLZ,0,.48,12.6); box(v,2.6,.5,.08,HELLHOLZ,0,.85,12.88); [-1.1,1.1].forEach(a=>box(v,.1,.45,.5,HOLZ2,a,.24,12.6));
  KH.teddy(v,-.6,.53,12.55,0,.7,0xe8c090,ROSA); hase(v,.6,.53,12.55,.9); k.kasten(0,12.6,2.8,.8);
  KH.sparsam(v);
  const gross=[WEISS,METALL,0xfff0a0,0xb8e8c8,0xfcd0dc,0xd8d0f6].map(c=>mat(c));
  v.children.forEach(m=>{ if(m.isMesh && gross.indexOf(m.material)<0) m.castShadow=false; });

  /* ---------- Bodenschmuck (flach, nicht fest): gelber Weg zur Giraffen-Tür ---------- */
  const bd=gruppe(sc,0,0,0);
  box(bd,2.4,.008,7.0,0xfff0a8,AX,.012,-9.0); [-1.25,1.25].forEach(a=>box(bd,.12,.008,7.0,0x8ad070,AX+a,.016,-9.0));
  verschmelze(bd); ohneSchatten(bd);

  /* ---------- Licht: zwei warme Raumlichter (mit der Flurlampe drei Punktlichter) ---------- */
  [[-8,4.6,-1],[8,4.6,1]].forEach(([x,y,z])=>{ const l=new THREE.PointLight(0xfff0dc,.25,17,1.5); l.position.set(x,y,z); sc.add(l); });

  /* ---------- Leben ---------- */
  const leute=gruppe(sc,0,0,0);
  /* Mutter sitzt auf dem Stuhl am Bett vorn links und liest vor (blättert um) */
  const mama=KH.person(k,leute,-13.7,10.6,-Math.PI/2,{ rock:true, farbe:0x4a8ae0, haar:0x3a2414, ruhig:true }); mama.g.position.y=-.36; figuren.push(mama);
  mama.armL.rotation.x=-1.1; mama.armR.rotation.x=-1.1;
  const buch=gruppe(mama.rumpf,0,1.18,.56); buch.rotation.x=-.9;
  [-1,1].forEach(s=>{ const h2=gruppe(buch,0,0,0); h2.rotation.z=s*.2; box(h2,.3,.03,.4,0xe8404a,s*.15,0,0); box(h2,.27,.02,.37,0xfffbe8,s*.15,.02,0); });
  const blatt=lebt(buch,0,.04,0); box(blatt,.27,.012,.36,0xfffbe8,.14,0,0);
  k.anim.push(t=>{ const u=(t*.2)%1; blatt.rotation.z=u<.12?Math.PI*.92*(u/.12):(u<.5?Math.PI*.92:0); mama.kopf.rotation.x=.28+Math.sin(t*.9)*.05; mama.kopf.rotation.y=Math.sin(t*.4)*.15; mama.rumpf.rotation.x=Math.sin(t*.5)*.03; });
  /* Arzt besucht das Kind hinten rechts */
  figuren.push(KH.arzt(k,leute,13.3,-11.2,Math.PI/2,{ haar:0x5a3418, phase:3 })); k.kreis(13.3,-11.2,.5);
  /* Kind baut in der Spielecke (Arm mit Bauklotz) */
  const bau=KH.kind(k,leute,-5.25,-4.75,Math.PI/2,{ farbe:ORANGE, haar:0x6a3a1a, ruhig:true }); figuren.push(bau);
  box(bau.armR,.22,.22,.22,BLAU,.17,-.72,.08);
  k.anim.push(t=>{ const u=Math.sin(t*2.2); bau.armR.rotation.x=-1.0+u*.45; bau.armL.rotation.x=-.4; bau.kopf.rotation.x=.25; bau.kopf.rotation.y=Math.sin(t*.6)*.25; });
  /* zweites Kind in der Spielecke schiebt die Eisenbahn */
  const bau2=KH.kind(k,leute,-3.1,-3.55,Math.PI,{ farbe:GRUEN, haar:0x241810, ruhig:true }); figuren.push(bau2); bau2.g.position.y=-.2;
  k.anim.push(t=>{ bau2.armR.rotation.x=-1.2+Math.sin(t*1.8)*.3; bau2.armL.rotation.x=-.9+Math.sin(t*1.8+1)*.2; bau2.kopf.rotation.x=.35; });
  /* zwei Kinder kneten am Kindertisch */
  [[tx-1.0,tz,Math.PI/2,LILA,0x241810,0],[tx+1.0,tz,-Math.PI/2,HELLBLAU,0xc89040,2]].forEach(([x,z,d,f,hr,p])=>{
    const c=KH.kind(k,leute,x,z,d,{ farbe:f, haar:hr, ruhig:true }); c.g.position.y=-.26; figuren.push(c);
    k.anim.push(t=>{ c.armR.rotation.x=-1.05+Math.sin(t*3+p)*.2; c.armL.rotation.x=-1.05+Math.sin(t*3+p+Math.PI)*.2; c.kopf.rotation.x=.3; c.kopf.rotation.y=Math.sin(t*.5+p)*.3; }); });
  /* Kind oben auf der Rutsche winkt */
  const ru=KH.kind(k,leute,-10.2,8.0,Math.PI/2,{ farbe:0xf28a2a, haar:0x7a3a14, winkt:true, phase:1 }); ru.g.position.y=1.47; figuren.push(ru);
  /* zwei Kinder schauen dem Puppentheater zu, eines klatscht */
  const z1=KH.kind(k,leute,13.4,4.3,1.07,{ farbe:LILA, haar:0x241810, ruhig:true }); k.kreis(13.4,4.3,.4); figuren.push(z1);
  k.anim.push(t=>{ const c=.32+Math.sin(t*10)*.2; z1.armL.rotation.set(-1.15,0,c); z1.armR.rotation.set(-1.15,0,-c); z1.kopf.rotation.y=Math.sin(t*.7)*.15; });
  figuren.push(KH.kind(k,leute,13.4,7.8,2.1,{ teddy:true, farbe:HELLBLAU, haar:0xc89040, phase:4 })); k.kreis(13.4,7.8,.4);
  /* Kind fährt Bobbycar (nicht fest); Figur schaut nach +z, laeufer() erwartet +x */
  const bw=gruppe(sc,0,0,0); bobbycar(bw); const bk=KH.kind(k,bw,-.12,0,Math.PI/2,{ farbe:GELB, haar:0x3a2414, ruhig:true }); bk.g.position.y=-.1; figuren.push(bk);
  bk.armL.rotation.x=bk.armR.rotation.x=-.9;
  laeufer(k,bw,[[-2.4,6.2],[2.4,6.2],[2.4,10.2],[-2.4,10.2]],.9,0,9);
  /* Kind schiebt den Puppenwagen */
  const pw=gruppe(sc,0,0,0); const pwg=puppenwagen(pw); pwg.position.x=.35; const pk=KH.kind(k,pw,-.55,0,Math.PI/2,{ farbe:ROSA, haar:0x6a3a1a, ruhig:true }); figuren.push(pk);
  pk.armL.rotation.x=pk.armR.rotation.x=-1.0;
  laeufer(k,pw,[[4.8,6.4],[10.0,6.4],[10.0,10.6],[4.8,10.6]],.6,3,5);
  /* Pflegekraft geht durch den Raum (nicht fest) */
  const weg=gruppe(sc,0,0,0), gang=KH.pflege(k,weg,0,0,Math.PI/2,{ farbe:TUERKIS, haar:0x7a3a14, ruhig:true }); figuren.push(gang);
  laeufer(k,weg,[[-2.6,-1.4],[10.6,-1.4],[10.6,3.2],[-2.6,3.2]],1.2,2.0,7);
  k.anim.push(t=>{ gang.armR.rotation.x=Math.sin(t*5)*.4; gang.armL.rotation.x=-Math.sin(t*5)*.4; gang.kopf.rotation.y=Math.sin(t*.8)*.3; });
  /* kleine Teile der Figuren werfen keinen Schatten */
  figuren.forEach(f=>f.rumpf.children.slice(1).forEach(ohneSchatten));

  return { tuer, start:[1.2,-6.0] };
}

/* Verstecke für die Edelsteine */
const verstecke=[[-17.0,-9.8],[-13.2,-12.4],[-9.6,-11.4],[-6.2,-12.4],[6.2,-12.4],[12.9,-8.9],[17.0,-9.6],[17.0,-4.4],[15.9,2.4],[17.1,9.6],
  [12.0,10.8],[4.0,12.2],[-4.5,12.0],[-14.4,12.4],[-17.0,9.0],[-17.1,.9],[-12.6,-3.8],[-7.5,6.0],[9.0,-6.5],[8.6,2.2]];

/* Gegenstände: Reihenfolge = ort 1 bis 10. steh = Platz der Figur davor, treffer = Tippfläche [Breite, Höhe, Tiefe] */
const gegenstaende=[
  { x:-8.0, z:HINTEN, wand:'hinten', steh:[-8.0,-11.2], kasten:[2.9,.8], treffer:[2.9,2.4,.8], trefferY:1.85, baue(g){ /* 1 Fieberkurve */
      box(g,2.72,2.08,.06,0xe04a4a,0,3.0,.06); KH.tafel(g,fieberBild(),2.5,1.88,0,3.0,.1);
      box(g,.7,.2,.1,METALL2,0,4.02,.11); ball(g,.07,METALL,0,4.08,.17); ohneSchatten(g); } },
  { x:-15.2, z:HINTEN, wand:'hinten', steh:[-15.2,-11.0], kasten:[2.4,.8], treffer:[2.6,2.6,3.0], trefferY:2.2, baue(g,k){ /* 2 Mobile, dreht sich */
      box(g,.5,.5,.08,HELLHOLZ,0,4.9,.05); strich(g,[0,4.9,.08],[0,4.9,1.45],.05,HELLHOLZ); strich(g,[0,4.5,.08],[0,4.88,.95],.035,HELLHOLZ); ball(g,.09,ROSA,0,4.9,1.47);
      const oben=lebt(g,0,4.85,1.45), teile=[];
      strich(oben,[0,0,0],[0,-.55,0],.012,0x8a96a0); strich(oben,[-.85,-.55,0],[.85,-.55,0],.025,HELLHOLZ);
      const haenge=(par,x,y,len,mal)=>{ strich(par,[x,y,0],[x,y-len,0],.01,0x8a96a0); const h2=lebt(par,x,y-len,0), innen=gruppe(h2,0,0,0); mal(innen); verschmelze(innen); teile.push(h2); };
      haenge(oben,-.85,-.55,.45,(p)=>stern(p,.24,GELB,0,-.24,-.03));
      haenge(oben,.85,-.55,.3,(p)=>{ const m=ring(p,.19,.07,0xf6d040,0,-.2,0,Math.PI*1.25); m.rotation.z=Math.PI*.9; });
      strich(oben,[0,-.55,0],[0,-1.0,0],.012,0x8a96a0);
      const unter=lebt(oben,0,-1.0,0); strich(unter,[-.55,0,0],[.55,0,0],.022,HELLHOLZ);
      haenge(unter,-.55,0,.35,(p)=>{ [[0,-.2,.14],[-.15,-.25,.1],[.15,-.24,.11]].forEach(([x,y,r])=>ball(p,r,WEISS,x,y,0,1,.85,.7)); });
      haenge(unter,.55,0,.5,(p)=>{ ball(p,.13,0xf27aa0,0,-.14,0,1.5,.9,.5); const s=kegel(p,.1,.16,0xf27aa0,-.24,-.14,0); s.rotation.z=Math.PI/2; s.scale.z=.04; ball(p,.025,SCHWARZ,.1,-.11,.06); });
      haenge(unter,0,0,.45,(p)=>stern(p,.17,0x4a8ae0,0,-.17,-.03));
      ohneSchatten(oben);
      k.anim.push(t=>{ oben.rotation.y=t*.3; unter.rotation.y=-t*.55; teile.forEach((p,i)=>{ p.rotation.z=Math.sin(t*1.3+i)*.12; p.rotation.y=Math.sin(t*.8+i*2)*.5; }); }); } },
  { x:-15.6, z:-6.8, steh:[-13.3,-6.8], kasten:[2.7,1.5], treffer:[2.6,1.8,1.4], baue(g){ /* 3 Kinderbett mit Teddy */
      box(g,2.3,.16,1.2,HELLHOLZ,0,.42,0); [-1,1].forEach(a=>[-1,1].forEach(v=>box(g,.12,.42,.12,HELLHOLZ,a*1.05,.2,v*.52)));
      box(g,2.2,.22,1.1,WEISS,0,.6,0);
      box(g,.14,1.0,1.24,PINK,-1.18,.75,0); quer(walze(g,.62,.14,PINK,-1.18,1.25,0)); stern(g,.26,GELB,-1.1,1.3,0).rotation.y=Math.PI/2;
      box(g,.14,.75,1.24,PINK,1.18,.6,0); quer(walze(g,.5,.14,PINK,1.18,.98,0));
      /* Betthimmel: Stange mit Krone und halbrundem Schleier hinter dem Kopfende */
      walze(g,.04,1.0,HELLHOLZ,-1.18,2.15,0); ball(g,.12,GELB,-1.18,2.68,0); [0,1,2,3,4].forEach(i=>{ const a=i*1.257; ball(g,.045,ROSA,-1.18+Math.cos(a)*.13,2.78,Math.sin(a)*.13); });
      const hm=new THREE.Mesh(new THREE.CylinderGeometry(.12,.85,1.5,16,1,true,Math.PI,Math.PI),mat(0xfbd0e0,{side:THREE.DoubleSide})); hm.position.set(-1.18,1.9,0); hm.castShadow=true; g.add(hm);
      [-1,1].forEach(v=>{ ball(g,.07,0xf27aa0,-1.18,1.22,v*.84); });
      box(g,1.45,.12,1.14,0x8ac8f0,.3,.77,0); [[-.25,-.22],[.15,.24],[.55,-.2],[.85,.26],[-.05,.02],[.45,.04]].forEach(([x,z])=>ball(g,.06,WEISS,x,.835,z,1,.2,1));
      box(g,.45,.16,.8,WEISS,-.78,.8,0);
      KH.teddy(g,-.72,.86,0,Math.PI/2,.85,0xb87a40,0x4a8ae0); } },
  { x:-17.35, z:3.6, dreh:Math.PI/2, steh:[-15.3,3.6], kasten:[1.2,3.3], treffer:[3.1,2.6,1.0], baue(g){ /* 4 Bilderbuch-Regal */
      const W=3.0, Hh=1.9;
      [-1,1].forEach(v=>box(g,.1,Hh,.6,HELLHOLZ,v*(W/2-.05),Hh/2,0)); box(g,W,Hh,.05,0xfde0e8,0,Hh/2,-.28);
      [.08,.7,1.32].forEach(y=>box(g,W,.07,.6,HELLHOLZ,0,y,0)); box(g,W,.07,.6,HELLHOLZ,0,Hh,0);
      [-1,1].forEach(v=>{ const d=box(g,1.75,.1,.66,0xf28a8a,v*.75,Hh+.36,0); d.rotation.z=-v*.45; });
      [.12,.74].forEach((y,e)=>{ let x=-1.36; for(let i=0;x<1.3;i++){ const w=.1+((i*7+e*3)%4)*.02, hh=.36+((i*5+e)%4)*.04; if((i+e)%6===5){ x+=.22; continue; }
        const bu=box(g,w,hh,.4,BUNT[(i+e*3)%8],x+w/2,y+hh/2,.02); if((i+e)%7===3) bu.rotation.z=-.18; box(g,w+.005,.04,.405,WEISS,x+w/2,y+hh*.75,.02); x+=w+.02; } });
      [-.95,0,.95].forEach((x,i)=>{ const p=gruppe(g,x,1.36,-.1); p.rotation.x=-.2; box(p,.62,.66,.05,[0x8ac8f0,0xfff0a0,0xb8e8c8][i],0,.33,0);
        ball(p,.11,[GELB,ROT,ORANGE][i],.12,.45,.03,1,1,.3); box(p,.5,.1,.02,[GRUEN,BLAU,LILA][i],0,.14,.03); box(p,.08,.2,.02,HOLZ2,-.15,.28,.03); }); } },
  { x:-4.0, z:-4.6, steh:[-4.0,-2.0], kasten:[4.0,2.6], treffer:[4.0,1.6,2.6], baue(g){ /* 5 Spielecke */
      [[1.9,0xa8d8a0,.012],[1.5,0xfff0a0,.018],[1.05,0xf6b8c8,.024]].forEach(([r,f,y])=>{ const m=hell(walze(g,r,.012,f,0,y,0)); m.scale.z=r*.66; });
      [ROT,BLAU,GELB,GRUEN].forEach((f,i)=>box(g,.3,.3,.3,f,-.3,.18+i*.3,-.05).rotation.y=i*.25);
      [[.5,.6,ORANGE,.4],[.95,-.5,LILA,.9],[-.95,.62,HELLBLAU,.2],[.2,-.55,GELB,1.3],[-.65,-.5,ROT,.7]].forEach(([x,z,f,d])=>box(g,.28,.28,.28,f,x,.15,z).rotation.y=d);
      const bogen=box(g,.6,.3,.28,BLAU,.55,.33,.6); bogen.rotation.y=.4;
      ball(g,.26,ORANGE,1.35,.26,-.2); flach(ring(g,.26,.03,WEISS,1.35,.26,-.2)).rotation.y=.6;
      /* Holzeisenbahn */
      const z=gruppe(g,-.2,0,.75); z.rotation.y=-.3;
      box(z,.5,.3,.3,ROT,0,.27,0); box(z,.22,.25,.3,ROT,-.15,.5,0); walze(z,.07,.18,DUNKEL,.17,.5,0); box(z,.5,.22,.3,GELB,-.6,.23,0); box(z,.16,.16,.16,GRUEN,-.6,.42,0);
      [0,-.6].forEach(a=>[-1,1].forEach(v=>[-.15,.15].forEach(b=>flach(walze(z,.08,.05,DUNKEL,a+b,.1,v*.16)))));
      strich(z,[-.3,.2,0],[-.25,.2,0],.03,DUNKEL); } },
  { x:8.0, z:HINTEN, wand:'hinten', steh:[8.0,-11.2], kasten:[2.9,.8], treffer:[2.9,2.5,.8], trefferY:1.8, baue(g){ /* 6 Plakat zum gesunden Essen */
      box(g,2.72,2.2,.06,0x5ab05a,0,3.0,.06); KH.tafel(g,essenBild(),2.5,2.0,0,3.0,.1);
      [-1,1].forEach(v=>ball(g,.06,v<0?ROT:GELB,v*1.15,3.92,.13)); ohneSchatten(g); } },
  { x:16.4, z:-.8, dreh:-Math.PI/2, steh:[14.6,-.8], kasten:[1.3,1.3], treffer:[1.3,2.2,1.3], baue(g){ /* 7 Kinderwaage mit Teddy */
      box(g,1.1,.16,.95,0xe8ecf0,0,.08,0); box(g,.95,.05,.8,MINT,0,.185,.03); box(g,1.12,.04,.97,TUERKIS,0,.02,0);
      box(g,.14,1.6,.14,METALL,0,.9,-.4); box(g,.72,.5,.18,0x2a3a4a,0,1.85,-.36); KH.tafel(g,anzeigeBild(),.56,.32,0,1.86,-.265);
      ball(g,.05,0x40e060,.28,1.66,-.26); ball(g,.05,ROT,-.28,1.66,-.26);
      KH.teddy(g,0,.21,.05,0,.9,0xc8945a,ROT); } },
  { x:16.3, z:-6.3, dreh:-Math.PI/2, steh:[14.2,-6.3], kasten:[1.4,2.3], treffer:[2.3,1.6,1.4], baue(g){ /* 8 Gitterbett mit Hase */
      const L=2.0, Bt=1.1;
      [-1,1].forEach(a=>[-1,1].forEach(v=>{ box(g,.1,1.3,.1,HELLHOLZ,a*L/2,.65,v*Bt/2); ball(g,.08,ROSA,a*L/2,1.34,v*Bt/2); }));
      [-1,1].forEach(v=>{ [.3,1.2].forEach(y=>box(g,L,.07,.07,HELLHOLZ,0,y,v*Bt/2)); for(let i=1;i<10;i++) walze(g,.022,.9,WEISS,-L/2+i*L/10,.75,v*Bt/2); });
      [-1,1].forEach(a=>{ [.3,1.2].forEach(y=>box(g,.07,.07,Bt,HELLHOLZ,a*L/2,y,0)); for(let i=1;i<5;i++) walze(g,.022,.9,WEISS,a*L/2,.75,-Bt/2+i*Bt/5); });
      box(g,L-.1,.16,Bt-.1,WEISS,0,.42,0); box(g,1.0,.08,Bt-.12,ROSA,.4,.53,0); box(g,.4,.1,.6,WEISS,-.65,.55,0);
      hase(g,-.25,.5,0,1.1); } },
  { x:16.6, z:6.0, dreh:-Math.PI/2, steh:[14.0,6.0], kasten:[1.5,3.0], treffer:[2.8,3.2,1.4], baue(g,k){ /* 9 Puppentheater mit Frosch und Ente */
      const R=0xd8323a, BL=0x2a5ab0;
      box(g,2.6,1.5,.12,BL,0,.75,.35); [-.8,0,.8].forEach((x,i)=>stern(g,.15,[GELB,WEISS,GELB][i],x,.85,.41));
      [-1,1].forEach(v=>box(g,.18,3.2,.8,R,v*1.3,1.6,0));
      box(g,2.78,.5,.14,R,0,2.95,.35); for(let i=0;i<9;i++) ball(g,.11,GELB,-1.12+i*.28,2.7,.38,1,.8,.4);
      box(g,2.5,1.8,.06,0x1a2a5a,0,2.1,-.38); [[-.7,2.6],[.5,2.4],[0,2.75],[.9,2.7],[-.3,2.3]].forEach(([x,y])=>ball(g,.04,GELB,x,y,-.34));
      box(g,2.5,.08,.7,HELLHOLZ,0,1.5,0);
      [-1,1].forEach(v=>{ box(g,.42,1.22,.08,R,v*1.0,2.08,.3); ball(g,.09,GELB,v*1.0,1.85,.36,1.4,.8,.6); });
      /* Frosch */
      const frosch=lebt(g,-.45,1.25,0), fi=gruppe(frosch,0,0,0), GR=0x5ac050;
      rohr(fi,.16,.2,.5,0x3a9a40,0,.25,0); ball(fi,.22,GR,0,.62,0,1.2,.85,1);
      [-1,1].forEach(s=>{ ball(fi,.085,GR,s*.11,.8,.04); ball(fi,.06,WEISS,s*.11,.82,.1); ball(fi,.03,SCHWARZ,s*.11,.83,.15); ball(fi,.07,GR,s*.2,.4,.08); });
      const mund=ring(fi,.12,.018,0xc83a3a,0,.6,.19,Math.PI); mund.rotation.z=Math.PI; verschmelze(fi);
      /* Ente */
      const ente=lebt(g,.45,1.25,0), ei=gruppe(ente,0,0,0);
      rohr(ei,.16,.2,.5,0x4a8ae0,0,.25,0); ball(ei,.2,0xf6d040,0,.62,0); const sn=kegel(ei,.07,.18,ORANGE,0,.58,.24); sn.rotation.x=Math.PI/2;
      [-1,1].forEach(s=>{ ball(ei,.035,SCHWARZ,s*.08,.7,.16); ball(ei,.07,0xf6d040,s*.2,.42,.06,1,.6,1); }); ball(ei,.05,0xf6d040,0,.84,-.02,.6,1.2,.6); verschmelze(ei);
      k.anim.push(t=>{ frosch.position.y=1.22+Math.max(0,Math.sin(t*1.6))*.25; frosch.rotation.z=Math.sin(t*3.1)*.18; frosch.rotation.y=.3+Math.sin(t*1.1)*.25;
        ente.position.y=1.22+Math.max(0,Math.sin(t*1.6+Math.PI))*.25; ente.rotation.z=Math.sin(t*2.7+1)*.18; ente.rotation.y=-.3+Math.sin(t*.9)*.35; }); } },
  { x:11.0, z:-12.5, steh:[11.0,-10.7], kasten:[2.0,1.1], treffer:[2.0,1.6,1.1], baue(g){ /* 10 Essenswagen (Obst, Gemüse, Brot, Tee) */
      [-1,1].forEach(a=>[-1,1].forEach(v=>{ box(g,.06,1.0,.06,METALL,a*.85,.6,v*.37); ball(g,.08,DUNKEL,a*.85,.08,v*.37,1,1,.6); }));
      [.25,.62,1.0].forEach(y=>box(g,1.8,.05,.82,0xdfe6ee,0,y,0));
      [-1,1].forEach(v=>strich(g,[-.88,1.0,v*.3],[-1.02,1.14,v*.3],.025,METALL)); strich(g,[-1.02,1.14,-.32],[-1.02,1.14,.32],.035,MINT);
      /* Tabletts oben mit Tellern */
      [[-.45,HELLBLAU],[.45,0xf6c8d0]].forEach(([x,f])=>{ box(g,.82,.04,.7,f,x,1.045,0); walze(g,.25,.03,WEISS,x,1.08,-.04); });
      ball(g,.08,ROT,-.55,1.17,-.08); strich(g,[-.55,1.24,-.08],[-.53,1.29,-.08],.012,HOLZ3);
      strich(g,[-.4,1.12,.04],[-.3,1.13,-.08],.04,GELB); strich(g,[-.3,1.13,-.08],[-.24,1.16,-.2],.035,GELB);
      [[-.5,.04],[-.46,.0],[-.53,-.0],[-.49,.08]].forEach(([x,z])=>ball(g,.04,0x8a4ab0,x,1.12,z+.05));
      rohr(g,.06,.05,.12,ORANGE,-.18,1.13,.24);
      const brot=box(g,.17,.12,.05,BROT,.32,1.15,-.06); brot.rotation.x=-.4; box(g,.15,.04,.12,0xf6d040,.52,1.12,.02);
      const mo=kegel(g,.035,.2,ORANGE,.42,1.12,-.18); mo.rotation.z=Math.PI/2; ball(g,.03,LAUB,.31,1.12,-.18);
      [[.55,-.12],[.6,-.04]].forEach(([x,z])=>walze(g,.045,.02,0x8ad070,x,1.105,z)); ball(g,.06,0xe8403a,.3,1.14,.12);
      rohr(g,.06,.05,.12,HELLBLAU,.72,1.13,.24);
      /* Teekanne und Becher in der Mitte */
      ball(g,.16,0xf6c8d0,-.45,.8,0,1,.85,1); ball(g,.05,0xf6c8d0,-.45,.95,0); strich(g,[-.33,.78,0],[-.2,.9,0],.03,0xf6c8d0); const hk=ring(g,.08,.02,0xf6c8d0,-.62,.8,0); hk.rotation.y=Math.PI/2;
      [[.1,GELB],[.35,HELLBLAU],[.6,0x8ad070]].forEach(([x,f])=>{ rohr(g,.07,.06,.15,f,x,.72,.05); const h2=ring(g,.04,.012,f,x+.08,.73,.05); });
      /* Obstschale unten */
      rohr(g,.28,.18,.14,HELLHOLZ,0,.34,0); [[0,0,ROT],[.1,.06,0x8ad070],[-.1,.04,ROT],[.04,-.1,GELB],[-.06,-.08,0x8ad070]].forEach(([x,z,f])=>ball(g,.075,f,x,.45,z)); } }
];

return { titel:'Die Kinderstation', breite:B, tiefe:T, oben:['30,24,34','82,70,92','196,184,206'], baue, gegenstaende, verstecke };
})();

/* Raum 4: Das Labor. Alles weiß und blitzsauber: weiße Fliesen, helle Arbeitsflächen, Deckenlampen.
   Farbtupfer durch buntes Wasser in Gläsern, Röhrchen und Messbechern. Leben: eine Laborkraft schaut ins Mikroskop und nickt,
   eine zweite trägt einen Ständer mit Röhrchen durch den Raum, eine dritte arbeitet hinten an der Laborbank; buntes Wasser blubbert, Lämpchen blinken.
   Gegenstände 1 bis 8 wie im 2D-Szenario, 9 (Wärmeschrank) und 10 (Spülbecken) sind neu.
   Ausgang: die Glastür hinten links (x = -4,5) mit großem rotem Handrad; beim Öffnen dreht sich das Rad, dann gleitet die Tür zur Seite. Dahinter ein Gang. */
RAEUME3D.krankenhaus[3] = (function(){
const { HOLZ2, HELLHOLZ, LAUB, LAUB2, LAUB3, ROT, GELB, WEISS, SCHWARZ, METALL, METALL2, DUNKEL, BLAU, HELLBLAU, MINT, TUERKIS, KITTEL, ROSA, LILA, HAUT } = KH;
const B=36, T=27, H=6.4, HINTEN=-13.5;
const AX=-4.5;                                     /* Mitte der Glastür */
const SCHRANK=0xf4f7f8, FLAECHE=0xe2e8ec, STAHL=0xb8c2ca, GLASHELL=0xe4f3fa, RADROT=0xd8322a, MINTHELL=0xd8f0ec;
/* buntes Wasser: Rot, Blau, Grün, Gelb, Lila, Orange */
const W=[0xf0506a,0x3a9af0,0x46c870,0xf6c430,0xa070e0,0xf88a30];

const hell=m=>{ m.castShadow=false; return m; };
const flach=m=>{ m.rotation.x=Math.PI/2; return m; };   /* Walze nach vorn bzw. Ring flach legen */
const quer=m=>{ m.rotation.z=Math.PI/2; return m; };    /* Walze entlang x */
const ohneSchatten=g=>g.traverse(m=>{ if(m.isMesh) m.castShadow=false; });
const lebt=(par,x,y,z)=>{ const g=gruppe(par,x,y,z); g.userData.lebendig=true; return g; };
/* leuchtendes buntes Wasser (leicht von innen hell) */
const fluss=c=>mat(c,{emissive:(c>>2)&0x3f3f3f});
/* durchsichtiges Glas (nur für große Scheiben, jede Scheibe kostet einen Zeichenaufruf) */
const GLAS=()=>mat(0xcfeefa,{transparent:true,opacity:.26,depthWrite:false});
/* Lämpchen, das blinkt (eigenes Material, damit es allein leuchtet) */
function blink(k,par,x,y,z,farbe,tempo,phase,gr){
  const m=mat(farbe,{emissive:0x000000}).clone(); hell(ball(par,gr||.045,m,x,y,z,1,1,.6));
  k.anim.push(t=>{ m.emissive.setHex(Math.sin(t*tempo+phase)>-.2?farbe:0x000000); });
}
/* Blasen: alle Blasen im Raum sind eine Instanz-Gruppe (ein Zeichenaufruf). Quelle: [x,y,z,breite,hoehe] in Weltkoordinaten */
let QUELLEN=[];

/* ---------- kleine Glasgeräte ---------- */
/* Reagenzglas: unten buntes Wasser, oben helles Glas. Fuß bei y */
function roehrchen(par,x,y,z,h,c,f){
  const v=f||.55; ball(par,.065,fluss(c),x,y+.065,z); walze(par,.066,h*v,fluss(c),x,y+.065+h*v/2,z); walze(par,.068,h*(1-v),GLASHELL,x,y+.065+h*v+h*(1-v)/2,z);
  flach(ring(par,.068,.014,GLASHELL,x,y+.065+h,z));
}
/* Erlenmeyerkolben (Fuß bei y, Radius r unten) */
function kolben(par,x,y,z,r,c){
  rohr(par,r*.34,r,r*1.3,GLASHELL,x,y+r*.65,z,14); rohr(par,r*.72,r*1.02,r*.6,fluss(c),x,y+r*.3,z,14);
  walze(par,r*.3,r*.6,GLASHELL,x,y+r*1.6,z); flach(ring(par,r*.32,.016,GLASHELL,x,y+r*1.9,z));
}
/* Messbecher: Glas mit buntem Wasser und Strichen. Fuß bei y */
function becher(par,x,y,z,r,h,fuell,c){
  walze(par,r,h,GLASHELL,x,y+h/2,z); walze(par,r*1.02,h*fuell,fluss(c),x,y+h*fuell/2,z);
  for(let i=1;i<5;i++) box(par,i%2?.06:.1,.014,.01,DUNKEL,x+r*.45,y+h*i/5,z+r*1.03);
  box(par,.07,.04,.06,GLASHELL,x,y+h-.01,z+r); flach(ring(par,r,.015,GLASHELL,x,y+h,z));
}
/* Glasschale mit bunten Punkten (Petrischale), Boden bei y */
function schale(par,x,y,z,r,farben){
  walze(par,r,.045,0xf2f6ee,x,y+.022,z); flach(ring(par,r,.012,GLASHELL,x,y+.046,z));
  farben.forEach((c,i)=>{ const a=i*2.3+x, d=r*(.25+(i%3)*.2); ball(par,.035+(i%2)*.015,c,x+Math.cos(a)*d,y+.05,z+Math.sin(a)*d,1,.35,1); });
}

/* ---------- Bilder ---------- */
/* Blick aus dem Fenster: Himmel, Sonne, Bäume, Häuser */
function aussichtBild(){
  return bild(256,256,(g)=>{ const v=g.createLinearGradient(0,0,0,190); v.addColorStop(0,'#84c6f6'); v.addColorStop(1,'#eef8f4'); g.fillStyle=v; g.fillRect(0,0,256,256);
    g.fillStyle='rgba(255,236,140,.5)'; g.beginPath(); g.arc(60,52,40,0,7); g.fill(); g.fillStyle='#ffe25a'; g.beginPath(); g.arc(60,52,24,0,7); g.fill();
    g.fillStyle='#ffffff'; [[150,50,20],[174,44,26],[200,54,17]].forEach(([x,y,r])=>{ g.beginPath(); g.arc(x,y,r,0,7); g.fill(); });
    [[22,150,'#e8d8b8'],[160,140,'#d8e8f0']].forEach(([x,y,f])=>{ g.fillStyle=f; g.fillRect(x,y,74,110); g.fillStyle='#6a98c0'; for(let i=0;i<3;i++) for(let j=0;j<2;j++) g.fillRect(x+10+j*32,y+12+i*30,20,18); });
    [[120,186,30],[236,196,30],[10,206,24]].forEach(([x,y,r])=>{ g.fillStyle='#7a5030'; g.fillRect(x-4,y,8,50); g.fillStyle='#58a040'; g.beginPath(); g.arc(x,y,r,0,7); g.fill(); g.fillStyle='#78bc54'; g.beginPath(); g.arc(x-8,y-9,r*.55,0,7); g.fill(); });
    g.fillStyle='#8ac050'; g.fillRect(0,232,256,24); });
}
/* Poster der kleinen Lebewesen: große Lupe mit freundlichen bunten Mikroben */
function posterBild(){
  return bild(512,400,(g)=>{ g.fillStyle='#f4fff8'; g.fillRect(0,0,512,400); g.strokeStyle='#3aa8a0'; g.lineWidth=16; g.strokeRect(8,8,496,384);
    g.fillStyle='#ddf8ee'; g.beginPath(); g.arc(200,190,140,0,7); g.fill();
    g.lineCap='round'; g.strokeStyle='#3aa8a0'; g.lineWidth=30; g.beginPath(); g.moveTo(302,292); g.lineTo(380,362); g.stroke();
    g.lineWidth=18; g.beginPath(); g.arc(200,190,140,0,7); g.stroke();
    const wesen=(x,y,r,farbe,art)=>{ g.fillStyle=farbe; g.strokeStyle=farbe; g.lineWidth=4;
      if(art==='haare') for(let i=0;i<14;i++){ const a=i*.45; g.beginPath(); g.moveTo(x+Math.cos(a)*r,y+Math.sin(a)*r); g.lineTo(x+Math.cos(a)*(r+10),y+Math.sin(a)*(r+10)); g.stroke(); }
      if(art==='geissel'){ g.beginPath(); g.moveTo(x-r,y); g.quadraticCurveTo(x-r-18,y-16,x-r-30,y); g.quadraticCurveTo(x-r-42,y+16,x-r-54,y); g.stroke(); }
      g.beginPath();
      if(art==='stab') g.ellipse(x,y,r*1.6,r*.8,0,0,7);
      else for(let i=0;i<=24;i++){ const a=i/24*Math.PI*2, rr=r*(1+.1*Math.sin(a*5)); if(i) g.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr); else g.moveTo(x+rr,y); }
      g.fill();
      g.fillStyle='rgba(255,255,255,.35)'; g.beginPath(); g.arc(x-r*.35,y-r*.4,r*.25,0,7); g.fill();
      [-1,1].forEach(s=>{ g.fillStyle='#ffffff'; g.beginPath(); g.arc(x+s*r*.32,y-r*.12,r*.22,0,7); g.fill(); g.fillStyle='#1c1814'; g.beginPath(); g.arc(x+s*r*.32,y-r*.08,r*.11,0,7); g.fill(); });
      g.strokeStyle='#1c1814'; g.lineWidth=3; g.beginPath(); g.arc(x,y+r*.15,r*.3,.3,Math.PI-.3); g.stroke(); };
    wesen(150,140,38,'#7ad07a','rund'); wesen(250,118,28,'#b08ae0','haare'); wesen(180,248,32,'#f2a040','stab'); wesen(268,222,26,'#6ab0f0','geissel'); wesen(104,222,20,'#f27aa0','rund');
    wesen(430,90,26,'#7ad07a','stab'); wesen(436,206,24,'#f2c84a','haare'); wesen(370,56,16,'#f27aa0','rund'); });
}
/* Bildschirm mit einer großen Zelle */
function zellBild(){
  return bild(128,96,(g)=>{ g.fillStyle='#1a3a4a'; g.fillRect(0,0,128,96); g.fillStyle='#8ae0c8'; g.beginPath(); g.ellipse(64,48,44,32,0,0,7); g.fill();
    g.fillStyle='#b08ae0'; g.beginPath(); g.arc(70,44,13,0,7); g.fill(); g.fillStyle='#f6c430'; [[40,36],[48,64],[92,60],[90,30]].forEach(([x,y])=>{ g.beginPath(); g.arc(x,y,4,0,7); g.fill(); }); });
}

/* ---------- Ausgang: Glastür mit rotem Handrad ---------- */
function baueTuer(k,sc,hinten){
  const Z=HINTEN;
  /* der Gang dahinter: helle Fliesen, Mint-Streifen, Fenster am Ende, Lampe, Pflanze */
  const fl=gruppe(hinten,0,0,0);
  const wt=KH.fliesenBild([236,242,244],'#c0cad0',6);
  KH.tafel(hinten,wt,5.2,5.4,AX,2.7,Z-6.2);
  [-1,1].forEach(v=>{ const w=KH.tafel(hinten,wt,6.0,5.4,AX+v*2.55,2.7,Z-3.2); w.rotation.y=-v*Math.PI/2; });
  hell(box(fl,5.2,.04,6.2,0xd0dadf,AX,-.012,Z-3.1)); hell(box(fl,1.6,.02,6.0,MINT,AX,.012,Z-3.1));
  [-1,1].forEach(v=>{ box(fl,.08,.1,5.8,MINT,AX+v*2.48,.95,Z-3.2); box(fl,.06,1.1,5.9,MINTHELL,AX+v*2.52,.55,Z-3.2); });
  box(fl,2.7,2.0,.1,WEISS,AX,3.0,Z-6.13); KH.tafel(hinten,aussichtBild(),2.4,1.7,AX,3.0,Z-6.06); box(fl,2.9,.1,.35,WEISS,AX,1.96,Z-5.98);
  box(fl,1.8,.16,.22,METALL,AX,4.6,Z-6.05); hell(box(fl,1.7,.1,.04,mat(0xffffff,{emissive:0xd8e8f0}),AX,4.58,Z-5.93));
  KH.topfblume(fl,AX+2.1,0,Z-1.0,undefined,1.4);   /* seitlich hinter der Wand, damit sie nicht durch die Glastür auffällt */
  verschmelze(fl); ohneSchatten(fl);
  /* Rahmen aus Edelstahl mit Mint-Kante, Herz-Schild darüber */
  const r=gruppe(hinten,AX,0,Z);
  [-1,1].forEach(v=>{ box(r,.36,4.3,.5,STAHL,v*1.78,2.15,.1); box(r,.06,4.0,.52,MINT,v*1.58,2.0,.1); });
  box(r,3.92,.36,.5,STAHL,0,4.18,.1); box(r,3.3,.05,.52,MINT,0,3.98,.1); box(r,3.4,.04,.6,METALL2,0,.02,.12);
  verschmelze(r);
  KH.tafel(hinten,KH.herzBild(),.8,.8,AX,4.95,Z+.06);
  /* die Tür: Glasscheibe im Stahlrahmen, Zahlenschloss, rotes Handrad; sie gleitet nach links vor die Wand */
  const tuerG=lebt(hinten,AX,0,Z+.42);
  box(tuerG,3.3,.24,.12,STAHL,0,.12,0); box(tuerG,3.3,.2,.12,STAHL,0,3.92,0); [-1,1].forEach(v=>box(tuerG,.2,3.9,.12,STAHL,v*1.55,2.0,0));
  hell(box(tuerG,2.9,3.6,.03,GLAS(),0,2.02,0));
  box(tuerG,2.9,.1,.04,MINT,0,.95,.01);
  box(tuerG,1.1,.86,.06,STAHL,-.6,1.42,.05); const schloss=KH.zahlenschloss(tuerG,-.6,1.42,.15); schloss.scale.setScalar(1.1);
  flach(walze(tuerG,.16,.3,STAHL,0,2.9,.1));
  verschmelze(tuerG);
  const rad=lebt(tuerG,0,2.9,.26);
  ring(rad,.62,.07,RADROT,0,0,0); [0,1].forEach(i=>{ const s=box(rad,1.24,.08,.06,RADROT,0,0,0); s.rotation.z=i*Math.PI/2; });
  ball(rad,.15,RADROT,0,0,.03,1,1,.6); [0,1,2,3].forEach(i=>{ const a=i*Math.PI/2+Math.PI/4; ball(rad,.09,WEISS,Math.cos(a)*.62,Math.sin(a)*.62,.04); });
  verschmelze(rad);
  const licht=new THREE.PointLight(0xf4fbff,.3,9,1.5); licht.position.set(AX,3.6,Z-2.8); sc.add(licht);
  k.kasten(AX,Z+.4,3.9,1.0); /* geschlossene Tür */
  return ausgang(k,{ name:'Glastür', einfach:'Glas-Tür', steh:[AX+1.5,-11.3], durch:[AX,-17.4],
    treffer:{x:AX,y:2.1,z:-13.0,b:3.4,h:4.2,t:.8}, schildOben:[AX,5.65,-12.6], glanz:[AX,2.6,-12.8],
    bewege:(auf)=>{ const a=Math.min(1,auf/.45), b=Math.max(0,Math.min(1,(auf-.35)/.6));
      rad.rotation.z=-a*a*(3-2*a)*Math.PI*2.5; tuerG.position.x=AX-3.5*b*b*(3-2*b); licht.intensity=.3+.5*auf; } });
}

/* ---------- Wandschmuck ---------- */
function fenster(par,glas,x,z,dreh){
  const g=gruppe(par,x,3.25,z); g.rotation.y=dreh;
  const p=new THREE.Mesh(new THREE.PlaneGeometry(2.4,2.2),glas); p.position.set(0,0,.06); g.add(p);
  [-1.26,0,1.26].forEach(a=>box(g,a?.16:.08,2.4,.14,WEISS,a,0,.11)); [-1.16,1.16].forEach(y=>box(g,2.68,.16,.14,WEISS,0,y,.11));
  box(g,2.9,.12,.4,WEISS,0,-1.3,.22); box(g,2.8,.14,.1,MINT,0,1.32,.14);
}
/* Wandleuchte: langes Leuchtband oben an der Wand (Blick nach +z) */
function wandleuchte(par,x,z,dreh){
  const g=gruppe(par,x,5.3,z); g.rotation.y=dreh;
  box(g,1.9,.2,.26,METALL,0,0,.13); hell(box(g,1.8,.13,.04,mat(0xffffff,{emissive:0xd8e8f0}),0,-.01,.27)); hell(box(g,1.8,.03,.2,mat(0xffffff,{emissive:0xd8e8f0}),0,-.11,.13));
}
/* Kurvenbild für den Wandbildschirm */
function kurveBild(){
  return bild(128,96,(g)=>{ g.fillStyle='#1a3a4a'; g.fillRect(0,0,128,96); g.strokeStyle='#3a6070'; g.lineWidth=1; for(let i=1;i<4;i++){ g.beginPath(); g.moveTo(8,i*22); g.lineTo(120,i*22); g.stroke(); }
    g.lineWidth=4; [['#8ae0c8',0],['#f6c430',1.5]].forEach(([f,p])=>{ g.strokeStyle=f; g.beginPath(); for(let x=8;x<=120;x+=4){ const y=50+Math.sin(x/14+p)*22; if(x===8) g.moveTo(x,y); else g.lineTo(x,y); } g.stroke(); }); });
}
function uhr(k,par,x,y,z,dreh){
  const g=gruppe(par,x,y,z); g.rotation.y=dreh;
  flach(walze(g,.55,.1,WEISS,0,0,.07)); ring(g,.55,.07,MINT,0,0,.12);
  for(let i=0;i<12;i++){ const a=i*Math.PI/6; ball(g,.03,SCHWARZ,Math.cos(a)*.43,Math.sin(a)*.43,.13); }
  box(g,.05,.3,.03,SCHWARZ,0,.13,.15); box(g,.24,.05,.03,SCHWARZ,.1,0,.15);
  const z1=lebt(g,0,0,.18); box(z1,.03,.42,.02,ROT,0,.18,0); k.anim.push(t=>{ z1.rotation.z=-t*.8; });
}
/* Handschuh-Halter mit drei bunten Schachteln */
function handschuhe(par,x,z){
  /* dezent: helle Schachteln, nur schmale Farbstreifen */
  box(par,1.1,.36,.04,0xdfe6ea,x,1.75,z+.03);
  [[-.34,BLAU],[0,LILA],[.34,MINT]].forEach(([a,f])=>{ box(par,.3,.28,.14,0xeef2f4,x+a,1.76,z+.12); box(par,.3,.03,.01,f,x+a,1.68,z+.195); });
}

/* ---------- Möbel und Deko am Boden ---------- */
function hocker(k,par,x,z){
  [0,1,2,3,4].forEach(i=>{ const a=i*1.257; strich(par,[x,.08,z],[x+Math.cos(a)*.32,.05,z+Math.sin(a)*.32],.025,METALL2); ball(par,.04,DUNKEL,x+Math.cos(a)*.32,.04,z+Math.sin(a)*.32); });
  walze(par,.04,.62,STAHL,x,.4,z); walze(par,.24,.08,MINT,x,.75,z); walze(par,.22,.03,0xe8f8f4,x,.8,z); flach(ring(par,.16,.015,STAHL,x,.32,z));
  k.kreis(x,z,.35);
}
function eimer(k,par,x,z,farbe){
  rohr(par,.26,.22,.6,farbe,x,.3,z,14); walze(par,.28,.06,WEISS,x,.62,z); box(par,.2,.04,.12,METALL2,x,.04,z+.24);
  k.kreis(x,z,.38);
}
/* große Grünpflanze */
function pflanze(k,par,x,z,gr){
  const g=gruppe(par,x,0,z); g.scale.setScalar(gr||1);
  rohr(g,.48,.36,.7,WEISS,0,.35,0,16); flach(ring(g,.47,.05,MINT,0,.66,0)); walze(g,.44,.05,0x5a3a1e,0,.69,0);
  for(let i=0;i<12;i++){ const a=i*2.4, aus=.3+(i%4)*.12, hoch=2.1-(i%4)*.25, f=[LAUB,LAUB2,LAUB3][i%3], px=Math.cos(a)*aus, pz=Math.sin(a)*aus;
    strich(g,[px*.15,.7,pz*.15],[px*.75,hoch-.15,pz*.75],.03,LAUB3);
    const bl=gruppe(g,px,hoch,pz); bl.rotation.y=-a; const s=gruppe(bl,0,0,0); s.rotation.z=-.45-(i%4)*.12; ball(s,.24,f,.05,0,0,1.75,.17,.95); }
  k.kreis(x,z,.62*(gr||1));
}
/* Laborbank hinten rechts mit blubbernden Kolben auf Rührplatten und einem Wandbrett mit Vorratsgläsern */
function laborbank(k,par,x,z,b){
  const g=gruppe(par,x,0,z);
  box(g,b,.86,.85,SCHRANK,0,.47,0); box(g,b-.1,.08,.8,METALL2,0,.04,.02);
  const n=4; for(let i=0;i<n;i++){ const a=-b/2+(i+.5)*b/n; box(g,b/n-.08,.7,.03,0xeef3f5,a,.48,.44); box(g,.28,.04,.04,STAHL,a,.78,.46); }
  box(g,b+.1,.07,.95,FLAECHE,0,.935,0);
  /* drei Rührplatten mit Kolben */
  [[-1.5,W[1]],[-.4,W[2]],[.7,W[0]]].forEach(([a,c],i)=>{ box(g,.42,.08,.42,0xf4f6f8,a,1.01,.1); box(g,.36,.04,.02,DUNKEL,a,1.0,.32); blink(k,g,a+.12,1.0,.33,i===1?0xffa020:0x40ff60,2.4+i,i*1.7,.035);
    kolben(g,a,1.05,.1,.2,c); QUELLEN.push([x+a,1.05+.38,z+.1,.06,.55]); });
  /* Messzylinder, Vorratsflasche, Schachtel mit Pipettenspitzen */
  walze(g,.12,.03,DUNKEL,1.55,.985,.05); walze(g,.07,.62,GLASHELL,1.55,1.3,.05); walze(g,.072,.34,fluss(W[4]),1.55,1.16,.05);
  walze(g,.15,.38,0x9a5a2a,2.0,1.16,-.05); walze(g,.06,.1,0x9a5a2a,2.0,1.4,-.05); walze(g,.07,.06,WEISS,2.0,1.47,-.05);
  box(g,.5,.14,.34,BLAU,-2.0,1.04,.05); for(let i=0;i<8;i++) ball(g,.022,GELB,-2.17+(i%4)*.11,1.115,-.03+Math.floor(i/4)*.14,1,.5,1);
  /* Wandbildschirm mit Kurven an einem Schwenkarm */
  box(g,.3,.3,.06,STAHL,-.6,2.4,-.5); strich(g,[-.6,2.4,-.47],[-.6,2.4,-.3],.04,STAHL);
  box(g,1.5,.95,.07,DUNKEL,-.6,2.4,-.27); KH.tafel(g,kurveBild(),1.38,.83,-.6,2.4,-.23);
  /* Steckdosenleiste an der Wand */
  box(g,2.0,.12,.06,WEISS,1.1,1.25,-.5); [0,1,2,3].forEach(i=>ball(g,.03,DUNKEL,.5+i*.4,1.25,-.46,1,1,.4));
  k.kasten(x,z,b+.2,1.1);
  return g;
}
/* Schreibtisch mit Bildschirm (an der linken Wand, Vorderseite +x) */
function schreibtisch(k,par,x,z){
  const g=gruppe(par,x,0,z); g.rotation.y=Math.PI/2;
  box(g,2.4,.07,1.0,FLAECHE,0,.78,0); [-1,1].forEach(v=>box(g,.06,.76,.9,STAHL,v*1.12,.39,0)); box(g,.7,.6,.9,SCHRANK,.75,.42,0);
  [0,1].forEach(i=>{ box(g,.62,.24,.02,0xeef3f5,.75,.6-i*.28,.46); box(g,.2,.03,.03,STAHL,.75,.66-i*.28,.48); });
  walze(g,.05,.3,METALL2,-.3,.95,-.25); box(g,.35,.03,.22,METALL2,-.3,.82,-.25); box(g,.95,.62,.06,DUNKEL,-.3,1.35,-.25);
  KH.tafel(g,zellBild(),.86,.53,-.3,1.35,-.215);
  box(g,.75,.04,.24,0xe8ecf0,-.3,.83,.15); box(g,.12,.04,.18,0xe8ecf0,.25,.83,.15);
  walze(g,.1,.22,MINT,.85,.92,-.25); [[-.03,ROT],[.03,BLAU]].forEach(([a,f])=>strich(g,[.85+a,.95,-.25],[.85+a*2,1.18,-.25],.016,f));
  k.kasten(x,z,1.2,2.6);
  /* Bürostuhl davor */
  const s=gruppe(par,x+1.25,0,z); s.rotation.y=-Math.PI/2;
  [0,1,2,3,4].forEach(i=>{ const a=i*1.257; strich(s,[0,.1,0],[Math.cos(a)*.3,.06,Math.sin(a)*.3],.025,METALL2); ball(s,.045,DUNKEL,Math.cos(a)*.3,.045,Math.sin(a)*.3); });
  walze(s,.045,.4,METALL2,0,.3,0); box(s,.55,.1,.5,TUERKIS,0,.52,0); box(s,.5,.55,.08,TUERKIS,0,.88,-.24); box(s,.06,.3,.06,METALL2,0,.6,-.24);
  k.kreis(x+1.25,z,.4);
}
/* kleiner runder Tisch mit Pflanze vorn */
function blumentisch(k,par,x,z){
  walze(par,.3,.05,STAHL,x,.03,z); walze(par,.04,.6,STAHL,x,.33,z); walze(par,.45,.05,WEISS,x,.64,z);
  KH.topfblume(par,x,.67,z,undefined,1.3);
  k.kreis(x,z,.5);
}

/* Arbeitsinsel in der Mitte: Schrank mit Türen an beiden Seiten, Aufsatz mit Spritzflaschen, Kolben und Laptop.
   schuettler: true stellt ein Schüttelgerät mit wackelnden Kolben darauf, sonst zwei blubbernde Kolben */
function insel(k,par,x,z,b,schuettler){
  const g=gruppe(par,x,0,z);
  box(g,b,.86,1.2,SCHRANK,0,.47,0); box(g,b-.1,.08,1.15,METALL2,0,.04,0);
  const n=Math.round(b/1.1); for(let i=0;i<n;i++){ const a=-b/2+(i+.5)*b/n; [-1,1].forEach(s=>{ box(g,b/n-.08,.7,.03,0xeef3f5,a,.48,s*.6); box(g,.28,.04,.04,STAHL,a,.78,s*.62); }); }
  box(g,b+.1,.07,1.35,FLAECHE,0,.935,0);
  /* Aufsatz: zwei Stangen, Brett mit weißen Spritzflaschen und Kartons */
  [-1,1].forEach(s=>box(g,.06,.9,.06,STAHL,s*(b/2-.25),1.42,0)); box(g,b-.3,.05,.36,FLAECHE,0,1.86,0);
  for(let i=0;i<3;i++){ const a=-b/2+.6+i*.32; walze(g,.09,.26,WEISS,a,2.01,0); walze(g,.04,.06,[MINT,ROSA,HELLBLAU][i],a,2.17,0); }
  box(g,.5,.3,.3,KH.PAPPE,b/2-.7,2.03,0); box(g,.4,.24,.28,0xe8eef2,b/2-1.25,2.0,0);
  box(g,b-.4,.08,.08,WEISS,0,1.1,0); [0,1,2].forEach(i=>ball(g,.025,DUNKEL,-.4+i*.4,1.1,.045,1,1,.4));
  /* Laptop */
  box(g,.6,.03,.42,0xc8ced4,-b/2+.6,.985,.35); const sch=box(g,.6,.4,.03,0xc8ced4,-b/2+.6,1.18,.15); sch.rotation.x=-.2;
  if(schuettler){
    box(g,1.0,.18,.7,0xe8ecf0,b/2-.9,1.06,.25); box(g,.5,.1,.02,0x2a3a4a,b/2-.9,1.05,.605); blink(k,g,b/2-.6,1.05,.61,0x40ff60,2.8,.5);
    const p=lebt(g,b/2-.9,1.17,.25); box(p,.9,.04,.6,STAHL,0,0,0); [[-.25,-.12,W[3]],[.2,-.1,W[5]],[0,.15,W[2]]].forEach(([a,c,f])=>kolben(p,a,.02,c,.13,f));
    k.anim.push(t=>{ p.position.x=b/2-.9+Math.sin(t*9)*.04; p.position.z=.25+Math.cos(t*9)*.04; });
  } else {
    [[.3,W[1]],[.9,W[4]]].forEach(([a,c])=>{ kolben(g,a,.97,.3,.18,c); QUELLEN.push([x+a,.97+.34,z+.3,.05,.5]); });
    box(g,.4,.06,.3,MINT,-b/2+1.3,1.0,-.3);
  }
  k.kasten(x,z,b+.2,1.55);
}
/* geschlossener Schrankwagen (Vorderseite +x, an der linken Wand): Türen und Schubladen in Mint, Rollen, Griffbügel */
function schrankwagen(k,par,x,z){
  const g=gruppe(par,x,0,z); g.rotation.y=Math.PI/2;
  box(g,1.2,1.05,.75,0xe8eef0,0,.66,0); box(g,1.26,.05,.8,FLAECHE,0,1.2,0);
  [-1,1].forEach(a=>[-1,1].forEach(c=>{ walze(g,.03,.1,STAHL,a*.5,.12,c*.28); ball(g,.07,DUNKEL,a*.5,.07,c*.28,1,1,.6); }));
  [.95,.78].forEach(y=>{ box(g,1.1,.14,.02,MINT,0,y,.38); box(g,.3,.03,.03,STAHL,0,y,.4); });
  [-1,1].forEach(a=>{ box(g,.53,.5,.02,MINT,a*.28,.4,.38); box(g,.03,.2,.03,STAHL,a*.06,.42,.4); });
  [-1,1].forEach(c=>strich(g,[.6,.9,c*.28],[.75,1.05,c*.28],.025,STAHL)); box(g,.04,.04,.6,STAHL,.75,1.05,0);
  k.kasten(x,z,1.0,1.4);
}
/* Augendusche: grüne Säule mit zwei Brauseköpfen und Drückplatte (ohne Warnzeichen) */
function augendusche(k,par,x,z){
  const G=0x2aa860;
  walze(par,.25,.06,G,x,.03,z); walze(par,.05,1.0,G,x,.52,z); strich(par,[x,1.0,z],[x+.3,1.0,z],.04,G);
  [-1,1].forEach(s=>{ rohr(par,.11,.06,.08,G,x+.3,1.06,z+s*.12,12); walze(par,.09,.01,0xe8fff0,x+.3,1.105,z+s*.12); });
  box(par,.06,.24,.2,G,x+.1,.86,z); flach(ring(par,.22,.02,G,x+.3,1.04,z));
  k.kreis(x,z+.0,.45);
}
/* Abzug an der rechten Wand (Vorderseite -x): Unterschrank, Glasschieber, helles Innenlicht, Rohr nach oben */
function abzug(k,par,x,z){
  const g=gruppe(par,x,0,z); g.rotation.y=-Math.PI/2;
  box(g,3.0,.88,1.0,SCHRANK,0,.46,0); [-1,0,1].forEach(a=>{ box(g,.92,.7,.03,0xeef3f5,a*.98,.46,.51); box(g,.26,.04,.04,STAHL,a*.98,.76,.53); });
  box(g,3.1,.06,1.05,FLAECHE,0,.93,0);
  [-1,1].forEach(s=>box(g,.12,1.7,1.0,SCHRANK,s*1.49,1.8,0)); box(g,3.1,.7,1.05,SCHRANK,0,2.97,0); box(g,2.9,.06,.06,MINT,0,2.66,.5);
  box(g,2.86,1.66,.04,mat(0xeaf6ff,{emissive:0x2a3a44}),0,1.8,-.46);
  [1.45,2.55].forEach(y=>box(g,2.9,.08,.06,STAHL,0,y,.47)); hell(box(g,2.86,1.02,.02,GLAS(),0,2.0,.47));
  walze(g,.28,3.0,STAHL,0,4.8,-.15); flach(ring(g,.3,.04,METALL2,0,3.7,-.15));
  box(g,.5,.16,.02,0x2a3a4a,.95,2.97,.53); blink(k,g,.85,2.97,.545,0x40ff60,2,1); blink(k,g,1.05,2.97,.545,0x40c0ff,1.4,0);
  /* im Abzug: zwei Kolben auf einem Gestell (blubbern) */
  [[-.6,W[0]],[.5,W[2]]].forEach(([a,c])=>{ box(g,.4,.06,.4,0xf4f6f8,a,.99,-.05); kolben(g,a,1.02,-.05,.18,c); QUELLEN.push([x+.05,1.02+.34,z+a,.05,.4]); });
  strich(g,[-1.2,.96,-.3],[-1.2,1.7,-.3],.02,STAHL); strich(g,[-1.2,1.55,-.3],[-.9,1.55,-.1],.015,STAHL); ring(g,.08,.015,STAHL,-.88,1.55,-.08);
  k.kasten(x,z,1.2,3.2);
}

/* ---------- Raum ---------- */
function baue(k){
  const sc=k.scene; QUELLEN=[];
  const h=KH.huelle(k,{ B,T,H, himmelLicht:0xffffff, grund:0xa8b4b8, staerke:.86, sonne:0xfffaf0, sonneStaerke:.36,
    wandBild:KH.fliesenBild([240,244,246],'#c8d2d8',8), bodenBild:KH.fliesenBild([226,232,236],'#aab6be',4), bodenWdh:[9,6.75],
    leiste:0x9ad8d0, sockel:1.1, sockelFarbe:MINTHELL, oeffnung:{x:AX,b:3.3,h:4.0} });
  sc.background=new THREE.Color(0x1c262c);
  const hinten=h.hinten, links=h.links, rechts=h.rechts;
  const tuer=baueTuer(k,sc,hinten);

  /* ---------- Mint-Band, Fenster, Wandschmuck ---------- */
  const glas=new THREE.MeshBasicMaterial({map:aussichtBild()});
  const dh=gruppe(hinten,0,0,0), Z=HINTEN;
  const band=(x1,x2)=>{ box(dh,x2-x1,.2,.05,MINT,(x1+x2)/2,4.75,Z+.04); };
  band(-18,AX-2.0); band(AX+2.0,18);
  fenster(dh,glas,5.3,Z,0);
  handschuhe(dh,-1.0,Z);
  const dl=gruppe(links,0,0,0), LX=-B/2, LD=Math.PI/2, dr=gruppe(rechts,0,0,0), RX=B/2, RD=-Math.PI/2;
  [[dl,-1],[dr,1]].forEach(([g,v])=>box(g,.05,.2,T,MINT,v*(B/2-.04),4.75,0));
  fenster(dl,glas,LX,.2,LD); fenster(dl,glas,LX,11.0,LD);
  fenster(dr,glas,RX,-10.4,RD);
  uhr(k,dr,RX,3.9,.9,RD);
  /* Wandleuchten oben an den Wänden (keine Seile ins Leere) */
  [-15.2,-9.0,0.2,11.4,16.4].forEach(x=>wandleuchte(dh,x,Z,0));
  [-10.0,-2.2,6.2,12.6].forEach(z=>wandleuchte(dl,LX,z,LD));
  [-7.2,4.2,12.8].forEach(z=>wandleuchte(dr,RX,z,RD));
  [dh,dl,dr].forEach(g=>{ KH.sparsam(g); ohneSchatten(g); });

  /* ---------- Möbel und Deko am Boden ---------- */
  const v=gruppe(sc,0,0,0);
  laborbank(k,v,14.2,-12.95,4.6);
  schreibtisch(k,v,-17.2,9.2);
  pflanze(k,v,-16.6,-12.4,1.1); pflanze(k,v,16.8,12.6,1.0); pflanze(k,v,-16.8,12.4,.9);
  blumentisch(k,v,-2.6,12.4);
  hocker(k,v,-9.3,-11.5); hocker(k,v,6.2,-6.3); hocker(k,v,-13.0,6.5); hocker(k,v,17.0,-10.6);
  /* vorn: zwei Arbeitsinseln mit Hockern; Schrankwagen und Augendusche links, Abzug rechts */
  insel(k,v,-7.5,10.5,4.4,false); insel(k,v,4.5,10.6,3.6,true);
  hocker(k,v,-8.6,12.0); hocker(k,v,-6.4,12.0); hocker(k,v,3.5,12.2); hocker(k,v,5.5,12.2);
  schrankwagen(k,v,-17.1,-9.2);
  abzug(k,v,17.45,9.8);
  augendusche(k,v,-17.4,-2.1);
  eimer(k,v,-1.0,-12.9,WEISS); eimer(k,v,13.2,11.8,MINT);
  KH.sparsam(v);
  const gross=[SCHRANK,FLAECHE,0xeef3f5].map(c=>mat(c));
  v.traverse(m=>{ if(m.isMesh && gross.indexOf(m.material)<0) m.castShadow=false; });

  /* ---------- Bodenschmuck (flach, nicht fest) ---------- */
  const bd=gruppe(sc,0,0,0);
  box(bd,2.2,.008,3.6,MINT,AX,.012,-10.5); [-.95,.95].forEach(a=>box(bd,.1,.008,3.6,WEISS,AX+a,.019,-10.5));
  box(bd,1.6,.01,1.2,MINTHELL,-15.9,.012,-5.0);
  verschmelze(bd); ohneSchatten(bd);

  /* ---------- Licht: zwei helle Raumlichter (mit Gang und Wärmeschrank vier Punktlichter) ---------- */
  [[-9,4.8,1],[9,4.8,1]].forEach(([x,y,z])=>{ const l=new THREE.PointLight(0xf4faff,.22,17,1.5); l.position.set(x,y,z); sc.add(l); });

  /* ---------- Blasen über den Kolben (eine Instanz-Gruppe für alle) ---------- */
  const NB=36, blasen=new THREE.InstancedMesh(new THREE.SphereGeometry(1,8,6),basis(0xffffff,{transparent:true,opacity:.75,depthWrite:false}),NB), o=new THREE.Object3D();
  blasen.frustumCulled=false; sc.add(blasen);
  k.anim.push(t=>{ for(let i=0;i<NB;i++){ const q=QUELLEN[i%Math.max(1,QUELLEN.length)], j=Math.floor(i/Math.max(1,QUELLEN.length));
      if(!q || j>=3){ o.position.set(0,-5,0); o.scale.set(.001,.001,.001); }
      else { const u=(t*.55+j*.33+i*.11)%1, s=(.028+(i%3)*.01)*(1-u*.5); o.position.set(q[0]+Math.sin(u*8+i)*q[3],q[1]+u*q[4],q[2]+Math.cos(u*6+i)*q[3]*.6); o.scale.set(s,s,s); }
      o.updateMatrix(); blasen.setMatrixAt(i,o.matrix); }
    blasen.instanceMatrix.needsUpdate=true; });

  /* ---------- Leben ---------- */
  const leute=gruppe(sc,0,0,0);
  /* Laborkraft schaut ins Mikroskop und nickt */
  const lab=KH.arzt(k,leute,3.5,-6.25,0,{ haar:0x3a2414, haut:0xd89868, ruhig:true }); k.kreis(3.5,-6.25,.45);
  const brille=gruppe(lab.kopf,0,0,0); box(brille,.44,.12,.06,mat(0x8ad8f0,{emissive:0x1a4a5a}),0,.06,.28); box(brille,.6,.05,.5,TUERKIS,0,.06,0); verschmelze(brille);
  lab.rumpf.rotation.x=.1;
  /* Laborkraft an der Laborbank (Rücken zum Raum), sie füllt mit der Pipette ab */
  const pip=KH.pflege(k,leute,14.2,-11.3,Math.PI,{ farbe:TUERKIS, kittel:KITTEL, haar:0x7a3a14, ruhig:true }); k.kreis(14.2,-11.3,.5);
  const pipette=gruppe(pip.armR,.16,-.62,.05); strich(pipette,[0,0,0],[0,.32,0],.035,WEISS); box(pipette,.06,.05,.06,MINT,0,.34,0);
  k.anim.push(t=>{ lab.kopf.rotation.x=.32+Math.sin(t*1.4)*.12; lab.kopf.rotation.y=Math.sin(t*.4)*.08;
    lab.armL.rotation.x=-1.15; lab.armR.rotation.x=-1.2+Math.sin(t*2.2)*.08;
    pip.armR.rotation.x=-.95+Math.sin(t*2.6)*.18; pip.armL.rotation.x=-.8; pip.kopf.rotation.x=.22; pip.kopf.rotation.y=Math.sin(t*.7)*.25; });
  /* Laborkraft trägt einen Ständer mit Röhrchen durch den Raum (nicht fest); die Figur schaut nach +z, laeufer() erwartet +x */
  /* Laborkraft hinter der Insel schreibt auf ein Klemmbrett */
  const sch=KH.person(k,leute,-7.5,9.1,0,{ kittel:KITTEL, farbe:KH.HIMMEL, hose:0x3b4a6b, haar:0x241810, haut:0xc88858, ruhig:true }); k.kreis(-7.5,9.1,.45);
  const brett=gruppe(sch.armL,-.1,-.6,.12); box(brett,.32,.42,.03,HELLHOLZ,0,0,0); box(brett,.26,.32,.01,WEISS,0,-.02,.02); verschmelze(brett);
  /* Laborkraft schaut dem Schüttelgerät zu */
  const zu=KH.pflege(k,leute,7.0,10.6,-Math.PI/2,{ farbe:LILA, kittel:KITTEL, haar:0xa85a20, ruhig:true }); k.kreis(7.0,10.6,.45);
  /* Laborkraft am Abzug */
  const ab=KH.arzt(k,leute,15.9,9.8,Math.PI/2,{ haar:0x6a4020, rock:true, ruhig:true }); k.kreis(15.9,9.8,.45);
  k.anim.push(t=>{ sch.armL.rotation.x=-1.0; sch.armR.rotation.x=-1.1+Math.sin(t*7)*.06; sch.kopf.rotation.x=.25+Math.sin(t*.6)*.1;
    zu.kopf.rotation.y=Math.sin(t*.8)*.35; zu.kopf.rotation.x=.2; zu.armR.rotation.z=Math.sin(t*1.3)*.1;
    ab.armL.rotation.x=-1.2+Math.sin(t*1.8)*.1; ab.armR.rotation.x=-1.3+Math.sin(t*1.8+2)*.1; ab.kopf.rotation.x=.15; });
  const weg=gruppe(sc,0,0,0), trag=KH.person(k,weg,0,0,Math.PI/2,{ kittel:KITTEL, farbe:ROSA, hose:0x4a5a7a, haar:0xc89040, haut:HAUT, ruhig:true });
  const st=gruppe(trag.rumpf,0,1.0,.5); box(st,.72,.05,.26,WEISS,0,0,0); box(st,.72,.05,.26,WEISS,0,.2,0); [-1,1].forEach(a=>box(st,.04,.25,.24,MINT,a*.34,.1,0));
  for(let i=0;i<5;i++) roehrchen(st,-.26+i*.13,.02,0,.34,W[i],.5);
  verschmelze(st);
  laeufer(k,weg,[[-7,2.2],[7.8,2.2],[7.8,-2.3],[-7,-2.3]],1.15,0,7);
  k.anim.push(t=>{ trag.armL.rotation.x=-.95; trag.armR.rotation.x=-.95; trag.kopf.rotation.y=Math.sin(t*.9)*.3; });

  return { tuer, start:[-1.5,5.0] };
}

/* Verstecke für die Edelsteine */
const verstecke=[[-15.4,-11.3],[-9.0,-12.4],[0.0,-12.5],[10.4,-12.2],[16.9,-9.4],[-14.3,-7.6],[5.3,-6.6],[1.2,-6.3],[-15.4,-7.9],[-16.2,-.6],
  [13.2,-6.4],[12.9,2.4],[-6.6,6.0],[-4.6,11.0],[1.8,10.8],[-14.6,9.6],[-11.2,11.0],[2.0,12.6],[8.4,9.8],[15.0,11.6]];

/* Gegenstände: Reihenfolge = ort 1 bis 10. steh = Platz der Figur davor, treffer = Tippfläche [Breite, Höhe, Tiefe] */
const gegenstaende=[
  { x:-12, z:HINTEN, wand:'hinten', steh:[-12,-11.3], kasten:[3.8,2.0], treffer:[3.8,3.6,1.9], baue(g){ /* 1 Reagenzglas-Regal über der Laborbank */
      box(g,3.6,.86,.85,SCHRANK,0,.47,.45); box(g,3.5,.08,.8,METALL2,0,.04,.47);
      [-1.18,0,1.18].forEach(a=>{ box(g,1.12,.7,.03,0xeef3f5,a,.48,.885); box(g,.3,.04,.04,STAHL,a,.78,.905); });
      box(g,3.7,.07,.95,FLAECHE,0,.935,.47);
      /* Holzregal an der Wand mit zwei Reihen Reagenzgläsern */
      box(g,3.4,2.05,.05,MINTHELL,0,2.6,.04);
      [-1.64,1.64].forEach(a=>box(g,.1,2.05,.42,HOLZ2,a,2.6,.24));
      [1.7,2.72].forEach((y,e)=>{ box(g,3.2,.07,.4,HELLHOLZ,0,y,.24); box(g,3.2,.06,.4,HELLHOLZ,0,y+.42,.24); box(g,3.2,.1,.04,HOLZ2,0,y+.42,.45);
        for(let i=0;i<12;i++) roehrchen(g,-1.4+i*.255,y+.035,.24,.62,W[(i+e*3)%6],.38+((i*7+e)%4)*.1); });
      box(g,3.3,.08,.42,HELLHOLZ,0,3.62,.24);
      /* auf der Bank: kleiner Ständer mit Röhrchen und Spritzflasche */
      box(g,.8,.05,.26,WEISS,-.9,1.02,.5); box(g,.8,.05,.26,WEISS,-.9,1.2,.5); [-1,1].forEach(a=>box(g,.04,.22,.24,MINT,-.9+a*.38,1.1,.5));
      for(let i=0;i<5;i++) roehrchen(g,-1.18+i*.14,.99,.5,.36,W[(i+1)%6],.5);
      walze(g,.12,.32,WEISS,.9,1.13,.45); walze(g,.06,.06,0xe84a5a,.9,1.32,.45); strich(g,[.9,1.35,.45],[.9,1.48,.45],.012,WEISS); strich(g,[.9,1.48,.45],[1.05,1.44,.55],.012,WEISS);
      ohneSchatten(g); } },
  { x:2.0, z:HINTEN, wand:'hinten', steh:[2.0,-11.6], kasten:[2.4,1.0], treffer:[2.2,2.4,.9], trefferY:1.4, baue(g){ /* 2 Laborkittel am Haken */
      box(g,2.2,.12,.08,HELLHOLZ,0,3.6,.05);
      [-.25,.75].forEach(x=>{ strich(g,[x,3.56,.08],[x,3.46,.2],.025,STAHL); ball(g,.04,STAHL,x,3.46,.2); });
      /* Kleiderbügel und Kittel */
      strich(g,[-.25,3.46,.2],[-.25,3.36,.22],.012,STAHL); strich(g,[-.62,3.27,.22],[.12,3.27,.22],.03,HELLHOLZ);
      const k1=rohr(g,.36,.5,1.7,KITTEL,-.25,2.43,.22,16); k1.scale.z=.55;
      ball(g,.37,KITTEL,-.25,3.27,.22,1.1,.28,.55);
      [-1,1].forEach(s=>{ const l=box(g,.12,.52,.02,0xdde4ea,-.25+s*.09,3.02,.43); l.rotation.z=s*.35;
        strich(g,[-.25+s*.38,3.2,.22],[-.25+s*.5,2.05,.27],.11,KITTEL); walze(g,.12,.1,0xdde4ea,-.25+s*.5,2.0,.27); ball(g,.085,0xe8ecf0,-.25+s*.5,1.96,.27,1,.5,1);
        box(g,.3,.26,.02,0xe6ecf0,-.25+s*.2,2.05,.5); });
      box(g,.025,1.35,.02,0xc8d0d6,-.25,2.2,.5);
      [2.75,2.45,2.15,1.85].forEach(y=>ball(g,.03,0xc8d0d6,-.21,y,.505,1,1,.5));
      /* Brusttasche mit Stiften, rotes Herz, Namensschild in Mint */
      box(g,.22,.2,.02,0xe6ecf0,-.08,2.83,.47); [[-.13,BLAU],[-.08,ROT],[-.03,GELB]].forEach(([a,f])=>strich(g,[a,2.86,.48],[a,3.02,.48],.016,f));
      [-1,1].forEach(s=>ball(g,.04,ROT,-.42+s*.03,2.9,.47,1,1,.4)); const hz=kegel(g,.06,.08,ROT,-.42,2.84,.47); hz.rotation.z=Math.PI; hz.scale.z=.3;
      box(g,.2,.07,.02,MINT,-.42,2.74,.48);
      /* Schutzbrille am zweiten Haken */
      ring(g,.13,.012,DUNKEL,.75,3.32,.2); box(g,.44,.15,.1,mat(0x9ad8f0,{emissive:0x1a4a5a}),.75,3.15,.22); box(g,.46,.04,.11,TUERKIS,.75,3.24,.22);
      ohneSchatten(g); } },
  { x:-11, z:6.5, steh:[-11,8.0], kasten:[1.7,1.2], treffer:[1.7,1.9,1.2], baue(g){ /* 3 Laborwaage unter der Glashaube */
      box(g,1.5,.08,1.0,FLAECHE,0,.92,0); [-1,1].forEach(a=>[-1,1].forEach(c=>box(g,.06,.88,.06,STAHL,a*.68,.44,c*.44))); box(g,1.4,.04,.9,SCHRANK,0,.3,0);
      box(g,.8,.14,.62,0xdfe8ee,0,1.03,0); box(g,.5,.14,.08,DUNKEL,0,1.04,.31);
      box(g,.36,.08,.02,mat(0x9af0c0,{emissive:0x2a6a40}),-.02,1.05,.355); [-.1,-.03,.07].forEach(a=>box(g,.04,.05,.01,0x1a4a2a,a,1.05,.367));
      [-.2,.18].forEach((a,i)=>ball(g,.025,i?0x40ff60:ROT,a,1.05,.36,1,1,.5));
      walze(g,.22,.03,STAHL,0,1.12,-.04); walze(g,.03,.04,STAHL,0,1.1,-.04);
      walze(g,.1,.07,GELB,0,1.17,-.04); walze(g,.08,.02,0xfff0b0,0,1.205,-.04);
      /* Glashaube mit Stahlkanten */
      hell(box(g,.74,.55,.56,GLAS(),0,1.38,-.04));
      [-1,1].forEach(a=>[-1,1].forEach(c=>box(g,.025,.55,.025,STAHL,a*.37,1.38,-.04+c*.28))); [-1,1].forEach(c=>box(g,.76,.025,.025,STAHL,0,1.66,-.04+c*.28)); [-1,1].forEach(a=>box(g,.025,.025,.58,STAHL,a*.37,1.66,-.04));
      /* Gewichte auf dem Tablett */
      box(g,.36,.03,.3,0xe8ecf0,.52,.975,.2); [[.43,.06],[.55,.045],[.64,.035]].forEach(([a,r])=>{ walze(g,r,r*1.6,0xc8a848,a,.99+r*.8,.2); ball(g,r*.5,0xc8a848,a,.99+r*1.7,.2); });
      walze(g,.09,.22,W[3],-.55,1.07,.25); walze(g,.092,.06,WEISS,-.55,1.21,.25); } },
  { x:3.5, z:-5, steh:[3.0,-3.4], kasten:[3.4,1.5], treffer:[3.4,2.0,1.5], baue(g){ /* 4 Mikroskop-Tisch */
      box(g,3.2,.09,1.3,FLAECHE,0,.95,0); [-1,1].forEach(a=>[-1,1].forEach(c=>box(g,.07,.9,.07,STAHL,a*1.52,.45,c*.58)));
      box(g,.9,.78,1.1,SCHRANK,-1.0,.42,0); [0,1,2].forEach(i=>{ box(g,.82,.22,.02,0xeef3f5,-1.0,.7-i*.25,.555); box(g,.24,.03,.03,STAHL,-1.0,.75-i*.25,.57); });
      /* Mikroskop: Fuß, Bogen, Tisch mit Glasplättchen, Objektive, Einblick zur Laborkraft */
      const M=0xf0f2f4, MD=0x3a4a5a;
      box(g,.5,.09,.42,M,0,1.04,-.3); strich(g,[0,1.08,-.48],[0,1.55,-.5],.07,M); strich(g,[0,1.55,-.5],[0,1.66,-.32],.065,M);
      box(g,.42,.04,.36,MD,0,1.27,-.24); hell(box(g,.3,.012,.1,0xcfeefa,0,1.297,-.22)); ball(g,.03,W[4],0,1.305,-.22,1,.3,1);
      ball(g,.05,mat(0xfff2c0,{emissive:0xc8a850}),0,1.14,-.24,1,.5,1);
      walze(g,.1,.06,STAHL,0,1.52,-.24); [-.05,.05].forEach(a=>walze(g,.03,.14,MD,a,1.42,-.24));
      box(g,.2,.15,.24,M,0,1.64,-.34);
      [-.06,.06].forEach(a=>{ strich(g,[a,1.68,-.42],[a,1.8,-.6],.035,MD); walze(g,.04,.04,DUNKEL,a,1.82,-.62).rotation.x=-.9; });
      [-1,1].forEach(s=>quer(walze(g,.07,.06,MD,s*.11,1.18,-.44)));
      /* Glasschalen, Kasten mit Plättchen, Heft mit Stift, kleine Lampe */
      schale(g,.95,.995,.15,.24,[W[0],W[2],W[3],W[2]]); schale(g,1.35,.995,-.2,.2,[W[4],W[1],W[4]]);
      box(g,.5,.08,.3,MINT,-1.1,1.04,.2); for(let i=0;i<5;i++) box(g,.02,.06,.24,0xe8f8ff,-1.28+i*.09,1.08,.2);
      box(g,.5,.02,.36,0xfff8e8,-.55,1.005,.3); box(g,.012,.022,.34,0xb8c0c8,-.55,1.006,.3); strich(g,[-.4,1.02,.2],[-.32,1.02,.4],.012,BLAU);
      walze(g,.12,.03,DUNKEL,-1.35,1.01,-.35); strich(g,[-1.35,1.02,-.35],[-1.3,1.45,-.4],.02,STAHL); strich(g,[-1.3,1.45,-.4],[-1.1,1.5,-.2],.02,STAHL); kegel(g,.1,.14,MINT,-1.08,1.46,-.18).rotation.x=Math.PI; } },
  { x:10, z:6.5, steh:[10,8.0], kasten:[1.5,1.3], treffer:[1.5,1.5,1.3], baue(g,k){ /* 5 Zentrifuge: Deckel mit Fenster, drinnen dreht sich der Rotor */
      box(g,1.36,.08,1.16,METALL2,0,.04,0); box(g,1.3,.85,1.1,0xeef1f4,0,.5,0);
      [-1,1].forEach(s=>{ for(let i=0;i<4;i++) box(g,.01,.05,.6,0xc0c8d0,s*.655,.3+i*.1,0); });
      box(g,1.1,.24,.04,0x2a3a4a,0,.72,.56); box(g,.42,.1,.02,mat(0x8af0d0,{emissive:0x2a8a70}),-.22,.74,.585);
      [-.04,.06,.16].forEach(a=>box(g,.06,.06,.01,0x1a4a3a,-.22+a-.08,.74,.597));
      ball(g,.04,0xe8ecf0,.15,.72,.58,1,1,.5); ball(g,.04,0xe8ecf0,.27,.72,.58,1,1,.5);
      blink(k,g,.4,.74,.585,0x40ff60,3,0); blink(k,g,.48,.74,.585,0xffb020,1.7,1.2);
      /* Deckel: Platte, dunkle Kammer, Rotor, Glasfenster mit Rand, Scharnier */
      box(g,1.3,.06,1.1,0xdfe5ea,0,.955,0); walze(g,.42,.01,0x2a3036,0,.99,-.05);
      const rotor=lebt(g,0,1.005,-.05); walze(rotor,.3,.02,STAHL,0,0,0); walze(rotor,.07,.05,DUNKEL,0,.02,0);
      for(let i=0;i<6;i++){ const a=i*Math.PI/3; ball(rotor,.055,W[i],Math.cos(a)*.21,.025,Math.sin(a)*.21,1,.5,1); box(rotor,.14,.01,.03,DUNKEL,Math.cos(a)*.11,.015,Math.sin(a)*.11).rotation.y=-a; }
      k.anim.push(t=>{ rotor.rotation.y=t*9; });
      hell(walze(g,.43,.012,GLAS(),0,1.04,-.05)); flach(ring(g,.44,.04,STAHL,0,1.04,-.05)); flach(ring(g,.5,.025,MINT,0,1.0,-.05));
      box(g,.6,.06,.1,STAHL,0,1.0,-.5); box(g,.3,.04,.1,DUNKEL,0,1.0,.5); } },
  { x:18, z:-4, dreh:-Math.PI/2, wand:'rechts', steh:[16.2,-4], treffer:[3.0,2.4,.6], trefferY:1.8, baue(g){ /* 6 Poster der kleinen Lebewesen */
      box(g,3.0,2.36,.06,MINT,0,3.0,.04); KH.tafel(g,posterBild(),2.82,2.2,0,3.0,.08);
      [[-1.4,1.08],[1.4,1.08],[-1.4,-1.08],[1.4,-1.08]].forEach(([a,b])=>ball(g,.05,STAHL,a,3.0+b,.1,1,1,.5));
      ohneSchatten(g); } },
  { x:15.3, z:4, steh:[15.3,5.6], kasten:[1.8,1.1], treffer:[1.8,1.8,1.1], baue(g,k){ /* 7 Messbecher-Wagen */
      [-1,1].forEach(a=>[-1,1].forEach(c=>{ box(g,.05,1.0,.05,STAHL,a*.65,.57,c*.36); ball(g,.06,DUNKEL,a*.65,.06,c*.36); }));
      [.35,.95].forEach(y=>{ box(g,1.4,.05,.8,SCHRANK,0,y,0); [-1,1].forEach(c=>box(g,1.4,.08,.02,MINT,0,y+.05,c*.4)); });
      box(g,.05,.05,.7,STAHL,.86,1.12,0); [-1,1].forEach(c=>strich(g,[.65,1.05,c*.3],[.86,1.12,c*.3],.022,STAHL));
      becher(g,-.42,.975,.05,.17,.4,.6,W[1]); becher(g,.05,.975,.1,.14,.32,.5,W[0]); becher(g,.45,.975,0,.12,.26,.65,W[2]);
      becher(g,-.35,.375,.05,.15,.34,.55,W[3]); becher(g,.3,.375,0,.18,.44,.45,W[4]);
      /* Messkanne mit Henkel */
      walze(g,.12,.3,GLASHELL,.0,.525,-.2); walze(g,.122,.14,fluss(W[5]),.0,.445,-.2); ring(g,.08,.02,GLASHELL,.14,.53,-.2,Math.PI).rotation.z=-Math.PI/2;
      QUELLEN.push([15.3-.42,1.4,4.05,.05,.45]); } },
  { x:-17.45, z:4.5, dreh:Math.PI/2, steh:[-15.9,4.5], kasten:[1.2,1.6], treffer:[1.6,2.8,1.2], baue(g){ /* 8 Proben-Kühlschrank mit Glastür */
      const F=0xf4f6f8;
      box(g,1.4,2.5,.06,F,0,1.3,-.47); [-1,1].forEach(s=>box(g,.08,2.5,1.0,F,s*.66,1.3,0)); box(g,1.4,.28,1.0,F,0,2.42,0); box(g,1.4,.32,1.0,F,0,.21,0);
      box(g,1.36,.08,.95,METALL2,0,.04,0);
      box(g,1.24,1.98,.02,mat(0xc8e8ff,{emissive:0x3a6ab0}),0,1.3,-.43);
      [.78,1.32,1.86].forEach((y,e)=>{ box(g,1.24,.03,.8,0xcfe6f0,0,y,0);
        for(let i=0;i<6;i++) roehrchen(g,-.45+i*.18,y+.015,.05,.3,W[(i+e*2)%6],.55);
        box(g,.3,.12,.2,e===1?MINT:HELLBLAU,.0,y+.075,-.26); });
      /* Tür: Rahmen, Glas, Griff; Anzeige mit Schneeflocke */
      /* kalt: blauer Türrahmen, bläuliches Licht, große blaue Schneeflocke oben */
      [-1,1].forEach(s=>box(g,.1,2.2,.06,HELLBLAU,s*.65,1.32,.52)); box(g,1.4,.1,.06,HELLBLAU,0,2.37,.52); box(g,1.4,.1,.06,HELLBLAU,0,.42,.52);
      hell(box(g,1.2,1.85,.02,GLAS(),0,1.4,.52)); box(g,.05,.6,.06,STAHL,.52,1.4,.6);
      [0,1,2].forEach(i=>{ const s=box(g,.24,.035,.02,BLAU,0,2.43,.51); s.rotation.z=i*Math.PI/3; });
      for(let i=0;i<6;i++){ const a=i*Math.PI/3; ball(g,.022,BLAU,Math.cos(a)*.12,2.43+Math.sin(a)*.12,.52,1,1,.4); }
      ohneSchatten(g); } },
  { x:8.5, z:-12.85, steh:[8.5,-11.2], kasten:[2.2,1.4], treffer:[2.2,2.8,1.4], baue(g,k){ /* 9 Wärmeschrank (Brutschrank) mit Glastür und warmem Licht */
      const F=0xeef1f4;
      box(g,2.1,.3,1.2,0xd8dee2,0,.15,0);
      box(g,2.0,2.3,.06,F,0,1.45,-.57); [-1,1].forEach(s=>box(g,.1,2.3,1.2,F,s*.95,1.45,0)); box(g,2.0,.12,1.2,F,0,.36,0); box(g,2.0,.42,1.2,F,0,2.39,0);
      box(g,1.8,1.8,.02,mat(0xffd890,{emissive:0xc8782a}),0,1.42,-.53);
      [-1,1].forEach(s=>box(g,.02,1.8,1.0,mat(0xffe4b0,{emissive:0x8a5a1a}),s*.89,1.42,-.02));
      /* Gitterböden mit Glasschalen */
      [.72,1.28,1.84].forEach((y,e)=>{ box(g,1.78,.025,1.0,STAHL,0,y,0);
        for(let i=0;i<4;i++){ const a=-.6+i*.4, n=2+((i+e)%2); for(let j=0;j<n;j++) schale(g,a,y+.012+j*.05,-.05+((i+e)%2)*.15,.15,j===n-1?[W[(i+e)%6],W[(i+e+2)%6],W[(i+e)%6]]:[]); } });
      /* Glastür im Rahmen, Griff, Anzeige oben */
      /* warm: oranger Türrahmen, Sonne oben */
      [-1,1].forEach(s=>box(g,.1,1.98,.06,KH.ORANGE,s*.93,1.42,.62)); box(g,1.96,.1,.06,KH.ORANGE,0,2.38,.62); box(g,1.96,.1,.06,KH.ORANGE,0,.46,.62);
      ball(g,.1,KH.ORANGE,.6,2.42,.61,1,1,.3); for(let i=0;i<8;i++){ const a=i*Math.PI/4, s=box(g,.08,.025,.02,KH.ORANGE,.6+Math.cos(a)*.16,2.42+Math.sin(a)*.16,.61); s.rotation.z=a; }
      hell(box(g,1.78,1.82,.02,GLAS(),0,1.42,.62)); box(g,.05,.7,.07,STAHL,.82,1.42,.7);
      box(g,.6,.2,.02,0x2a3a4a,-.4,2.42,.61); box(g,.4,.12,.02,mat(0xffa040,{emissive:0xa04a10}),-.42,2.42,.625);
      blink(k,g,.1,2.42,.62,0xff8a20,2,0); blink(k,g,.25,2.42,.62,0x40ff60,1.3,2);
      const l=new THREE.PointLight(0xffc070,.45,5,1.5); l.position.set(0,1.4,1.0); g.add(l);
      schein(g,'rgba(255,190,90,.3)',0,1.45,.75,2.4); } },
  { x:-17.45, z:-5, dreh:Math.PI/2, steh:[-15.9,-5], kasten:[1.3,3.7], treffer:[3.6,2.4,1.1], baue(g){ /* 10 Spülbecken mit Trockengestell */
      box(g,3.4,.84,.85,SCHRANK,0,.46,0); box(g,3.3,.08,.8,METALL2,0,.04,.02);
      [-1.13,0,1.13].forEach(a=>{ box(g,1.07,.68,.03,0xeef3f5,a,.48,.44); box(g,.28,.04,.04,STAHL,a,.76,.46); });
      /* Arbeitsplatte aus Edelstahl mit eingelassenem Becken */
      box(g,.8,.06,.95,STAHL,-1.35,.91,0); box(g,1.8,.06,.95,STAHL,.85,.91,0); [-1,1].forEach(c=>box(g,.9,.06,.17,STAHL,-.5,.91,c*.39));
      box(g,.9,.03,.62,0x9aa4ac,-.5,.66,0); [-1,1].forEach(s=>{ box(g,.02,.26,.62,0xa8b0b8,-.5+s*.45,.79,0); box(g,.9,.26,.02,0xa8b0b8,-.5,.79,s*.31); });
      box(g,.86,.02,.58,mat(0x8ad0f0,{emissive:0x1a4a60}),-.5,.69,0);
      /* Wasserhahn: Schwanenhals mit zwei Hebeln */
      walze(g,.05,.12,STAHL,-.5,1.0,-.38); strich(g,[-.5,1.0,-.38],[-.5,1.55,-.38],.035,STAHL);
      const bo=ring(g,.16,.035,STAHL,-.5,1.55,-.22,Math.PI); bo.rotation.y=Math.PI/2; strich(g,[-.5,1.55,-.06],[-.5,1.45,-.06],.035,STAHL);
      [-1,1].forEach(s=>box(g,.18,.035,.04,STAHL,-.5+s*.16,1.06,-.36));
      /* Trockengestell an der Wand: Stäbe mit Kolben und Gläsern kopfüber */
      box(g,1.7,1.15,.05,0xf0f4f6,.85,2.1,-.4); box(g,1.7,.05,.2,STAHL,.85,1.5,-.32);
      const tinte=[0xe4f3fa,0xf0e6ff,0xe6ffee,0xfff4e0];
      for(let r=0;r<3;r++) for(let c=0;c<4;c++){ const px=.3+c*.37, py=1.7+r*.32; strich(g,[px,py,-.37],[px,py+.1,-.17],.016,STAHL);
        const t=tinte[(r+c)%4];
        if((r+c)%2){ rohr(g,.13,.05,.2,t,px,py+.08,-.2,12); walze(g,.04,.08,t,px,py+.22,-.2); } else { walze(g,.08,.2,t,px,py+.1,-.2); } }
      /* Seifenspender und Tücher, Bürste im Becher, Schwamm */
      box(g,.22,.34,.14,MINT,-1.4,1.55,-.36); box(g,.06,.05,.12,WEISS,-1.4,1.75,-.3); walze(g,.02,.06,WEISS,-1.4,1.7,-.24);
      box(g,.5,.4,.2,0xf4f6f8,-1.4,2.25,-.33); box(g,.3,.12,.02,WEISS,-1.4,2.02,-.22);
      walze(g,.09,.2,TUERKIS,1.3,1.04,.1); strich(g,[1.3,1.1,.1],[1.36,1.45,.12],.02,WEISS); ball(g,.05,GELB,1.37,1.47,.12,1,1.6,1);
      box(g,.22,.08,.14,GELB,.6,.98,.2); box(g,.22,.03,.14,LAUB2,.6,1.035,.2);
      ohneSchatten(g); } }
];

return { titel:'Das Labor', breite:B, tiefe:T, oben:['36,48,54','120,146,156','200,216,222'], baue, gegenstaende, verstecke };
})();

/* Raum 5: Der Dachlandeplatz. Flaches Krankenhausdach am Abend, rundum ein Geländer, tief unten die Stadt.
   Gegenstände 1 bis 8 wie im 2D-Szenario, 9 und 10 sind neu.
   Ausgang: Der Rettungshubschrauber steht hinten auf dem großen H. Seine Schiebetür (zur Kamera) hat das Zahlenschloss daneben;
   beim Öffnen gleitet die Tür auf, der Rotor dreht langsam an, die Figur steigt ein. */
RAEUME3D.krankenhaus[4] = (function(){
const B=36, T=27;
const HX=6.75, HZ=-8.0;                  /* Hubschrauber: Mitte der Gruppe (Nase nach +x, Tür nach +z) */
const PX=7.0, PZ=-8.0, PR=5.0;           /* Landeplatz: Mitte und Halbmesser */
const ROT=KH.ROT, GELB=KH.GELB, ORANGE=KH.ORANGE, WEISS=KH.WEISS, SCHWARZ=KH.SCHWARZ, METALL=KH.METALL, METALL2=KH.METALL2, DUNKEL=KH.DUNKEL,
  BLAU=KH.BLAU, HELLBLAU=KH.HELLBLAU, GRUEN=KH.GRUEN, LAUB=KH.LAUB, LAUB2=KH.LAUB2, LAUB3=KH.LAUB3, HOLZ=KH.HOLZ, HOLZ2=KH.HOLZ2,
  TUERKIS=KH.TUERKIS, ROSA=KH.ROSA, LILA=KH.LILA, HIMMEL=KH.HIMMEL, MINT=KH.MINT;
const BETON=0xb8b4ae, BETON2=0x8c8884, RO=0xe8582a, FLUG=0x34507a, NEBEL=0xf2a27e, TECHNIK=0xc4c8cc;
const ohneSchatten=g=>{ g.traverse(m=>{ m.castShadow=false; }); return g; };
const flach=(par,w,t,tex,x,y,z)=>{ const m=new THREE.Mesh(new THREE.PlaneGeometry(w,t),new THREE.MeshLambertMaterial({map:tex})); m.rotation.x=-Math.PI/2; m.position.set(x,y,z); m.receiveShadow=true; par.add(m); return m; };
const kachel=(tex,x,y)=>{ tex.wrapS=tex.wrapT=THREE.RepeatWrapping; tex.repeat.set(x,y); return tex; };
const licht=(sc,x,y,z,farbe,staerke,weit)=>{ const l=new THREE.PointLight(farbe,staerke,weit,1.5); l.position.set(x,y,z); sc.add(l); return l; };
/* Leuchtpunkt mit gemeinsamem Bild, jeder mit eigenem Material (für Blinken) */
let GLANZ=null;
const glanz=(par,x,y,z,gr,farbe)=>{ GLANZ=GLANZ||leuchtBild('rgba(255,236,170,.95)'); const s=new THREE.Sprite(new THREE.SpriteMaterial({map:GLANZ,color:farbe===undefined?0xffffff:farbe,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending})); s.position.set(x,y,z); s.scale.set(gr,gr,1); par.add(s); return s; };
const kreisMal=(c,x,y,r,f)=>{ c.fillStyle=f; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); };
const herzMal=(c,x,y,s,f)=>{ c.fillStyle=f; c.beginPath(); c.moveTo(x,y+40*s); c.bezierCurveTo(x-50*s,y+6*s,x-46*s,y-38*s,x-18*s,y-38*s); c.bezierCurveTo(x-6*s,y-38*s,x,y-28*s,x,y-22*s); c.bezierCurveTo(x,y-28*s,x+6*s,y-38*s,x+18*s,y-38*s); c.bezierCurveTo(x+46*s,y-38*s,x+50*s,y+6*s,x,y+40*s); c.fill(); };

/* ---------- Abendhimmel, Dachfläche, Landeplatz, Hauswand ---------- */
function grund(k){
  const sc=KH.freiluft(k,{ himmelLicht:0xffe2d0, grund:0x6a5a6a, staerke:.82, sonne:0xffb47a, sonneStaerke:.55, boden:false });
  sc.fog=new THREE.Fog(NEBEL,34,96);
  const himmel=bild(8,512,g=>{ const v=g.createLinearGradient(0,0,0,512); v.addColorStop(0,'#3e3478'); v.addColorStop(.22,'#6a4c96'); v.addColorStop(.36,'#c46a9a'); v.addColorStop(.45,'#f4896c'); v.addColorStop(.5,'#f8a47c'); v.addColorStop(1,'#f2a27e'); g.fillStyle=v; g.fillRect(0,0,8,512); });
  sc.add(new THREE.Mesh(new THREE.SphereGeometry(88,24,18),basis(0xffffff,{map:himmel,side:THREE.BackSide,fog:false})));
  /* tief stehende Sonne hinten links, erste Sterne */
  const sonne=ball(sc,4.4,basis(0xffd890,{fog:false}),-52,9,-58,1,1,.3); sonne.castShadow=false; sonne.lookAt(0,9,0);
  const ss=schein(sc,'rgba(255,170,90,.85)',-50,9,-55,26); ss.material.fog=false;
  const sterne=[]; for(let i=0;i<34;i++){ const a=i*2.399, h=.55+zufall()*.4, r=80*Math.sqrt(1-h*h); sterne.push([Math.cos(a)*r,80*h,Math.sin(a)*r,.14,.14,.14,0xfff6d8]); }
  KH.viele(sc,GEO.sph,sterne).material=basis(0xffffff,{fog:false});
  const wolke=leuchtBild('rgba(255,184,170,.9)');
  [[-40,16,-62,26],[-6,21,-68,20],[26,15,-62,26],[60,19,-26,20],[-64,18,-6,22],[62,14,24,24],[-30,20,60,22],[22,16,64,26]].forEach(([x,y,z,w],i)=>{
    const s=new THREE.Sprite(new THREE.SpriteMaterial({map:wolke,transparent:true,depthWrite:false,opacity:.75,fog:false})); s.position.set(x,y,z); s.scale.set(w,w*.22,1); sc.add(s); k.anim.push(t=>{ s.position.x=x+Math.sin(t*.05+i*2)*5; }); });
  /* Dachfläche aus hellen Betonplatten, Kiesstreifen am Rand */
  flach(sc,B+1,T+1,kachel(KH.fliesenBild([178,174,170],'#8c8884',2),(B+1)/3,(T+1)/3),0,0,0);
  const kies=(w,t,x,z)=>flach(sc,w,t,kachel(KH.kornBild('#a8a29a',['rgba(240,236,226,.5)','rgba(90,84,80,.45)']),Math.max(1,w/2),Math.max(1,t/2)),x,.004,z);
  kies(B+1,.8,0,-T/2+.1); kies(B+1,.8,0,T/2-.1); kies(.8,T-.6,-B/2+.1,0); kies(.8,T-.6,B/2-.1,0);
  /* Landeplatz: dunkler Kreis, gelber Ring, großes weißes H */
  const platz=bild(512,512,c=>{ kreisMal(c,256,256,254,'#f2c14e'); kreisMal(c,256,256,232,'#4a4c56'); c.strokeStyle='#f6f2e8'; c.lineWidth=8; c.beginPath(); c.arc(256,256,196,0,7); c.stroke();
    c.fillStyle='#f2c14e'; for(let i=0;i<24;i++){ const a=i*Math.PI/12; c.save(); c.translate(256+Math.cos(a)*214,256+Math.sin(a)*214); c.rotate(a); c.fillRect(-4,-12,8,24); c.restore(); }
    c.fillStyle='#fbfaf4'; c.fillRect(168,120,52,272); c.fillRect(292,120,52,272); c.fillRect(168,230,176,52); });
  const pm=new THREE.Mesh(new THREE.CircleGeometry(PR,48),new THREE.MeshLambertMaterial({map:platz})); pm.rotation.x=-Math.PI/2; pm.position.set(PX,.012,PZ); pm.receiveShadow=true; sc.add(pm);
  /* gelbe Fußweg-Linien vom Treppenhaus zum Landeplatz */
  const m=gruppe(sc,0,0,0);
  for(let x=-11.6;x<1.4;x+=1.1) [-7.3,-8.9].forEach(z=>box(m,.7,.01,.12,GELB,x,.008,z));
  [-7.3,-8.9].forEach(z=>box(m,.12,.01,.12,GELB,1.6,.008,z));
  ohneSchatten(m); verschmelze(m);
  /* Hauswand unter dem Dach mit Fensterreihen (beim Blick über das Geländer) */
  const fenster=bild(256,256,c=>{ c.fillStyle='#e2dacc'; c.fillRect(0,0,256,256); for(let r=0;r<4;r++) for(let s=0;s<4;s++){ c.fillStyle=(r*3+s*5)%4?'#5a6a84':'#ffd27a'; c.fillRect(s*64+14,r*64+16,36,34); c.fillStyle='#f6f2ea'; c.fillRect(s*64+12,r*64+50,40,4); } c.fillStyle='#2fa3a8'; c.fillRect(0,0,256,6); });
  const fw=new THREE.Mesh(GEO.box,new THREE.MeshLambertMaterial({map:kachel(fenster,6,4)})); fw.scale.set(B+1.3,22,T+1.3); fw.position.set(0,-11.03,0); sc.add(fw);
}

/* ---------- Brüstung und Geländer am Dachrand (vorn in der Szene, sonst in den Wandgruppen) ---------- */
function gelaender(k){
  const sc=k.scene, X=B/2+.24, Z=T/2+.24;
  const stueck=(par,x1,z1,x2,z2)=>{ const g=gruppe(par,0,0,0), l=Math.hypot(x2-x1,z2-z1), n=Math.max(1,Math.round(l/1.5)), q=x1===x2;
    box(g,q?.46:l+.46,.5,q?l+.46:.46,BETON2,(x1+x2)/2,.25,(z1+z2)/2); box(g,q?.56:l+.56,.07,q?l+.56:.56,BETON,(x1+x2)/2,.53,(z1+z2)/2);
    for(let i=0;i<=n;i++){ const x=x1+(x2-x1)*i/n, z=z1+(z2-z1)*i/n; walze(g,.045,.74,METALL2,x,.9,z); }
    strich(g,[x1,.92,z1],[x2,.92,z2],.03,METALL); strich(g,[x1,1.27,z1],[x2,1.27,z2],.055,0xe8c040);
    verschmelze(g); };
  stueck(k.wand('hinten'),-X,-Z,X,-Z); stueck(k.wand('links'),-X,-Z,-X,Z); stueck(k.wand('rechts'),X,-Z,X,Z); stueck(sc,-X,Z,X,Z);
}

/* ---------- Die Stadt tief unten: Häuser mit Licht in den Fenstern, Hochhäuser, Bäume, Straßen ---------- */
function stadt(k){
  const sc=k.scene, G=-22, s=gruppe(sc,0,G,0);
  flach(s,300,300,kachel(KH.kornBild('#5e6a50',['rgba(150,170,110,.35)','rgba(40,50,30,.35)'],true),40,40),0,0,0);
  const WEGE=[-62,-46,-30,30,46,62], S=[];
  WEGE.forEach(v=>{ S.push([v,.03,0,4.2,.06,170,0x5a5860]); S.push([0,.03,v,170,.06,4.2,0x5a5860]); });
  KH.viele(s,GEO.box,S);
  const K=[], D=[], F=[], KR=[], ST=[];
  const hausF=[0xe8c8a0,0xd8a888,0xc8c0b4,0xe0b090,0xb8a8b8,0xd8d0b8,0xc89878], dachF=[0x9a4a3a,0x7a3a34,0x5a4a5a,0x8a5a40], turmF=[0xa8b0c0,0x8890a8,0xc0b8b0];
  const fensterAn=(x,z,th,px,py,pz,hell)=>F.push([x+px*Math.cos(th)+pz*Math.sin(th),py,z-px*Math.sin(th)+pz*Math.cos(th),.7,.9,.06,hell?((px*7+py)%3>1?0xffb860:0xffd880):0x4a5068,th]);
  const nahWeg=(x,z)=>WEGE.some(v=>Math.abs(x-v)<4.6||Math.abs(z-v)<4.6);
  for(let gx=-74;gx<=74;gx+=9) for(let gz=-74;gz<=74;gz+=9){
    const x=gx+(zufall()-.5)*3, z=gz+(zufall()-.5)*3, r=Math.hypot(x,z);
    if(r>78 || (Math.abs(x)<29 && Math.abs(z)<29) || nahWeg(x,z)) continue;
    const turm=r>48 && zufall()<.16, b=turm?7+zufall()*3:4+zufall()*3, t=turm?7:4+zufall()*2, h=turm?26+zufall()*10:5+zufall()*7, th=Math.atan2(-x,-z);
    K.push([x,h/2,z,b,h,t,turm?turmF[Math.floor(zufall()*3)]:hausF[Math.floor(zufall()*7)],th]);
    if(!turm && zufall()<.7){ const sl=b*.3, w=Math.atan2(sl,b/2), l=Math.hypot(sl,b/2), df=dachF[Math.floor(zufall()*4)];
      [-1,1].forEach(v=>{ const lx=v*b/4; D.push([x+lx*Math.cos(th),h+sl/2,z-lx*Math.sin(th),l+.3,.18,t+.4,df,th,0,-v*w]); });
      K.push([x,h+sl*.3,z,b*.62,sl*.6,t,K[K.length-1][6],th]); }
    else K.push([x,h+.15,z,b+.2,.3,t+.2,0x6a6670,th]);
    const n=Math.max(1,Math.round(b/1.7)), e=Math.max(1,Math.floor((h-1.2)/(turm?2.4:2.6)));
    for(let a=0;a<n;a++) for(let c=0;c<e;c++) fensterAn(x,z,th,-b/2+(a+.5)*b/n,1.8+c*(turm?2.4:2.6),t/2+.04,zufall()<.62);
    if(!turm && zufall()<.55){ const bx=x+(zufall()-.5)*7, bz=z+(zufall()-.5)*7; KR.push([bx,3.2,bz,1.8,1.6,1.8,[0x4a6a3a,0x5a7438,0x3e5a3a][Math.floor(zufall()*3)]]); ST.push([bx,1.2,bz,.22,2.4,.22,0x5a4030]); }
  }
  /* Bäume an den Straßen */
  WEGE.forEach(v=>{ const a=v+Math.sign(v)*3.2; for(let u=-76;u<=76;u+=7){ [[a,u],[u,a]].forEach(([x,z])=>{ if(Math.hypot(x,z)>80 || (Math.abs(x)<29 && Math.abs(z)<29)) return; KR.push([x,2.8,z,1.4,1.3,1.4,[0x4a6a3a,0x5a7438,0x66703a][(u+76)%3]]); ST.push([x,1,z,.18,2,.18,0x5a4030]); }); } });
  /* Flügel der Klinik unten (zwischen Haus und Straßenring), mit Gründach und Fenstern vorn */
  [[23.25,0,8.5,12,20],[0,20.25,24,9,11.5],[-23.25,-4,8.5,10,16]].forEach(([x,z,b,h,t],i)=>{ K.push([x,h/2,z,b,h,t,0xe6ded2,0]); K.push([x,h+.1,z,b,.2,t,0x7a9a5a,0]);
    const n=Math.round(b/2); for(let a=0;a<n;a++) for(let c=0;c<Math.floor(h/2.6);c++){ const px=-b/2+(a+.5)*b/n; F.push([x+px,1.8+c*2.6,z+t/2+.04,.9,1,.06,(a+c+i)%3>0?0xffd880:0x4a5068,0]); }
    const m=Math.round(t/2.2); for(let a=0;a<m;a++) for(let c=0;c<Math.floor(h/2.6);c++){ const pz=-t/2+(a+.5)*t/m, sx=i===2?-1:1; if(i!==1) F.push([x+sx*(b/2+.04),1.8+c*2.6,z+pz,.06,1,.9,(a*2+c+i)%3>0?0xffd880:0x4a5068,0]); } });
  /* Park zwischen Klinik und Straßen */
  [[24,20],[-24,18],[22,-20],[-22,-22],[0,-24],[12,-25],[-12,-25],[25,13],[-25,10],[16,24],[-16,24]].forEach(([x,z],i)=>{ KR.push([x,3.2,z,2,1.8,2,[0x4a6a3a,0x5a7438,0x66703a][i%3]]); ST.push([x,1.2,z,.24,2.4,.24,0x5a4030]); });
  KH.viele(s,GEO.box,K); KH.viele(s,GEO.box,D); KH.viele(s,GEO.box,F).material=basis(0xffffff);
  KH.viele(s,GEO.sph,KR); KH.viele(s,GEO.cyl,ST);
  /* Straßenlaternen als warme Punkte */
  [[25,30],[-25,34],[40,-30],[-40,-34],[58,6],[-58,-8],[6,40],[-8,-40],[25,-48],[-25,52]].forEach(([x,z])=>glanz(s,x+2.4,4.6,z,2.2,0xffd890));
}

/* ---------- Treppenhaus-Häuschen hinten links (Tür seitlich, geschlossen und unauffällig) ---------- */
function treppenhaus(k){
  const sc=k.scene, g=gruppe(sc,0,0,0), x1=-17.9, x2=-12.4, z1=-13.5, z2=-9.5, mx=(x1+x2)/2, mz=(z1+z2)/2, h=3.3;
  KH.mauer(g,KH.putzBild('#e8e0d4'),x2-x1,h,z2-z1,mx,h/2,mz);
  const d=gruppe(g,0,0,0);
  box(d,x2-x1+.4,.22,z2-z1+.4,BETON2,mx,h+.11,mz); box(d,x2-x1+.02,.18,z2-z1+.02,TUERKIS,mx,h-.35,mz);
  box(d,x2-x1+.1,.25,z2-z1+.1,BETON2,mx,.12,mz);
  /* Die Tür des Treppenhauses liegt auf der Rückseite zum Geländer: von vorn sieht man sie nicht (kein zweiter Ausgang) */
  /* kleines rundes Fenster vorn */
  walze(d,.32,.06,0x7ab0d0,-16.6,2.35,z2+.01).rotation.x=Math.PI/2; ring(d,.33,.04,WEISS,-16.6,2.35,z2+.04);
  /* Lüftungshaube und Antenne auf dem Dach */
  box(d,1.0,.5,.8,TECHNIK,-16.6,h+.47,-12.4); walze(d,.32,.12,BETON2,-16.6,h+.78,-12.4);
  walze(d,.05,2.4,METALL2,-13.4,h+1.4,-12.6); [h+1.0,h+1.5,h+2.0].forEach((y,i)=>box(d,.8-i*.2,.04,.04,METALL2,-13.4,y,-12.6));
  verschmelze(d);
  /* rotes Warnlicht auf der Antenne blinkt */
  const warn=basis(0x5a1810), wl=ball(sc,.11,warn,-13.4,h+2.65,-12.6); wl.castShadow=false; const wg=glanz(sc,-13.4,h+2.65,-12.6,1.1,0xff5040);
  k.anim.push(t=>{ const an=(t%1.6)<.5; warn.color.setHex(an?0xff3020:0x5a1810); wg.visible=an; });
  k.kasten(mx,mz,x2-x1,z2-z1);
  /* durchsichtig, wenn die Figur dahinter steht */
  k.verdecker(g,mx,mz,2.6);
}

/* ---------- Lüftungskästen, Klimageräte und Pilz-Lüfter ---------- */
function technik(k){
  const sc=k.scene, g=gruppe(sc,0,0,0), raeder=[];
  const geraet=(x,z,b,h,t,luefter)=>{ const q=gruppe(g,x,0,z);
    box(q,b+.12,.1,t+.12,BETON2,0,.05,0); box(q,b,h,t,TECHNIK,0,h/2+.1,0); box(q,b+.04,.06,t+.04,0x9aa0a6,0,h+.12,0);
    for(let i=0;i<Math.floor((h-.3)/.16);i++) box(q,b*.78,.05,.02,0x7a8088,0,.32+i*.16,t/2+.01);
    (luefter||[]).forEach(lx=>{ walze(q,.46,.22,0x9aa0a8,lx,h+.25,0); ring(q,.42,.04,0x6a7078,lx,h+.37,0).rotation.x=Math.PI/2;
      const r=gruppe(sc,x+lx,h+.33,z); for(let i=0;i<4;i++){ const b2=gruppe(r,0,0,0); b2.rotation.y=i*Math.PI/2; box(b2,.36,.02,.12,DUNKEL,.2,0,0); } walze(r,.07,.06,DUNKEL,0,0,0); raeder.push(r); });
    return q; };
  geraet(9.5,11.3,3.0,1.2,1.6,[-.75,.75]); k.kasten(9.5,11.3,3.2,1.8);
  const b=geraet(16.3,9.5,1.4,1.5,2.2); walze(b,.16,1.1,METALL2,0,2.1,.5); ball(b,.2,METALL2,0,2.7,.5); k.kasten(16.3,9.5,1.6,2.4);
  geraet(16.5,-11.5,1.4,1.0,1.6,[0]); k.kasten(16.5,-11.5,1.6,1.8);
  geraet(-10.5,-12.4,2.0,.9,.9); k.kasten(-10.5,-12.4,2.2,1.1);
  /* Pilz-Lüfter */
  [[2.5,12.3,1],[4.0,12.5,.85],[-1.0,12.4,.9]].forEach(([x,z,s])=>{ walze(g,.16*s,.7*s,METALL,x,.35*s,z); ball(g,.36*s,0xd0d4d8,x,.78*s,z,1,.45,1); walze(g,.3*s,.05,0x8a9096,x,.68*s,z); k.kreis(x,z,.38*s); });
  verschmelze(g);
  k.anim.push((t,dt)=>raeder.forEach((r,i)=>{ r.rotation.y+=dt*(5+i); }));
}

/* ---------- Dachgarten, Bank, Leitkegel ---------- */
function deko(k){
  const sc=k.scene, g=gruppe(sc,0,0,0);
  /* langer Pflanzkasten vorn links mit Büschen und Blumen */
  box(g,5.2,.6,.8,0x8a6a4a,-13.2,.3,12.75); box(g,5.3,.08,.9,HOLZ,-13.2,.62,12.75); box(g,5.0,.05,.6,0x4c3020,-13.2,.6,12.75);
  for(let i=0;i<6;i++) ball(g,.38+(i%2)*.08,[LAUB,LAUB2,LAUB3][i%3],-15.4+i*.88,.92,12.75,1.1,.85,.9);
  const BL=[]; for(let i=0;i<26;i++) BL.push([-15.6+zufall()*4.8,1.12+zufall()*.18,12.45+zufall()*.6,.07,.06,.07,[ROSA,GELB,WEISS,LILA,0xf07a5a][i%5]]);
  KH.viele(sc,GEO.sph,BL); k.kasten(-13.2,12.75,5.2,.8);
  /* Bank für die Crew, schaut zum Dach */
  const bk=gruppe(g,-9.8,0,12.35); bk.rotation.y=Math.PI;
  [.5,.6,.7].forEach((v,i)=>box(bk,2.0,.07,.18,i%2?KH.HELLHOLZ:HOLZ,0,.5,-.22+i*.2)); [.9,1.12].forEach(y=>box(bk,2.0,.16,.07,HOLZ,0,y,-.36));
  [-.85,.85].forEach(px=>{ box(bk,.1,.5,.6,DUNKEL,px,.25,-.03); box(bk,.08,.75,.07,DUNKEL,px,.88,-.38); });
  rohr(bk,.1,.08,.3,0x2a78d0,.55,.69,0,10); walze(bk,.09,.06,DUNKEL,.55,.87,0);
  k.kasten(-9.8,12.35,2.2,.8);
  /* zwei Leitkegel neben der Tanksäule */
  [[16.7,-2.4],[16.7,-1.2]].forEach(([x,z])=>{ box(g,.46,.05,.46,DUNKEL,x,.025,z); rohr(g,.04,.2,.62,ORANGE,x,.36,z,12); rohr(g,.11,.14,.1,WEISS,x,.42,z,12); k.kreis(x,z,.3); });
  /* Topfpflanzen an der Hauswand */
  KH.topfblume(g,-12.0,0,-9.0,ROSA,1.3); k.kreis(-12.0,-9.0,.3);
  KH.sparsam(g);
}

/* ---------- Mitte des Dachs: Holzterrasse mit Kübelbäumchen und Bank, Wartebereich der Crew, Solarplatten, Wasserkisten ---------- */
function mitte(k){
  const sc=k.scene, g=gruppe(sc,0,0,0);
  /* Holzterrasse vorn in der Mitte */
  const deck=flach(sc,10,3.2,kachel(KH.dielenBild([170,124,78]),2.5,.8),2,.02,10.2); deck.castShadow=false;
  box(g,10.1,.05,.08,HOLZ2,2,.03,8.6);
  /* Pflanzkübel mit kleinen Bäumen und Blumen */
  const kuebel=(x,z,f)=>{ rohr(g,.72,.6,.7,0xc8683a,x,.35,z,14); ring(g,.72,.05,0xa8502a,x,.7,z).rotation.x=Math.PI/2; walze(g,.66,.05,0x4c3020,x,.68,z);
    KH.laubbaum(g,x,z,1.8,f); [0,1,2,3,4,5].forEach(i=>ball(g,.07,[ROSA,GELB,WEISS][i%3],x+Math.cos(i*1.05)*.48,.78,z+Math.sin(i*1.05)*.48)); k.kreis(x,z,.8); };
  kuebel(-2.5,9.5,LAUB); kuebel(6,9.8,0x6a9a3a); kuebel(-.5,1.5,LAUB2);
  KH.topfblume(g,8,0,8.4,GELB,1.4); k.kreis(8,8.4,.35); KH.topfblume(g,-3.6,0,4.0,LILA,1.4); k.kreis(-3.6,4.0,.35);
  /* Bank auf der Terrasse */
  const bk=gruppe(g,1.8,0,10.8); bk.rotation.y=Math.PI;
  [0,1,2].forEach(i=>box(bk,2.0,.07,.18,i%2?KH.HELLHOLZ:HOLZ,0,.5,-.22+i*.2)); [.9,1.12].forEach(y=>box(bk,2.0,.16,.07,HOLZ,0,y,-.36));
  [-.85,.85].forEach(px=>{ box(bk,.1,.5,.6,DUNKEL,px,.25,-.03); box(bk,.08,.75,.07,DUNKEL,px,.88,-.38); });
  k.kasten(1.8,10.8,2.2,.8);
  /* Wartebereich der Crew: Tisch, zwei Bänke, Sonnenschirm, Thermoskanne und Becher */
  const w=gruppe(g,10,0,1);
  box(w,1.2,.06,.8,KH.HELLHOLZ,0,.78,0); [-1,1].forEach(a=>[-1,1].forEach(v=>box(w,.06,.76,.06,DUNKEL,a*.52,.38,v*.32)));
  [-1,1].forEach(v=>{ box(w,1.6,.07,.4,HOLZ,0,.46,v*.95); [-.65,.65].forEach(x=>box(w,.06,.44,.32,DUNKEL,x,.22,v*.95)); });
  walze(w,.04,2.3,METALL,0,1.15,0); const schirm=kegel(w,1.3,.45,TUERKIS,0,2.25,0); schirm.castShadow=true; ball(w,.07,WEISS,0,2.5,0);
  rohr(w,.07,.07,.3,RO,-.3,.96,.1,10); walze(w,.075,.05,DUNKEL,-.3,1.13,.1);
  [[.15,-.15,WEISS],[.35,.12,GELB],[-.05,.22,HELLBLAU]].forEach(([x,z,c])=>{ rohr(w,.05,.04,.1,c,x,.86,z,10); });
  k.kasten(10,1,2.4,2.6);
  /* Solarplatten auf Gestellen */
  for(let i=0;i<3;i++){ const q=gruppe(g,10.6+i*1.45,0,6.8); [-1,1].forEach(v=>{ box(q,.06,.35,.06,METALL2,v*.55,.18,.45); box(q,.06,1.0,.06,METALL2,v*.55,.5,-.45); });
    const pl=gruppe(q,0,.68,0); pl.rotation.x=.55; box(pl,1.3,.05,1.3,0x24406e,0,0,0); for(let j=1;j<4;j++){ box(pl,1.31,.055,.02,0x8aa0c0,0,0,-.65+j*.325); box(pl,.02,.055,1.31,0x8aa0c0,-.65+j*.325,0,0); } }
  k.kasten(12.05,6.8,4.4,1.6);
  /* Wasserkisten mit Flaschen auf einer Palette, beim Wartebereich der Crew */
  const p=gruppe(g,12.3,0,-1.0); p.rotation.y=.2;
  box(p,1.3,.12,1.1,0xc8a070,0,.06,0); [-.45,0,.45].forEach(z=>box(p,1.3,.04,.18,HOLZ,0,.14,z));
  const kasten=(x,y,z)=>{ box(p,.6,.32,.5,0x6a7e90,x,y+.16,z); box(p,.5,.02,.4,0x56687a,x,y+.31,z); for(let a=0;a<3;a++) for(let b=0;b<2;b++) walze(p,.05,.08,0xd8eef8,x-.18+a*.18,y+.34,z-.12+b*.24); };
  kasten(-.32,.16,-.26); kasten(.32,.16,-.26); kasten(-.32,.16,.26); kasten(.32,.16,.26); kasten(0,.48,0);
  k.kasten(12.3,-1.0,1.6,1.4);
  KH.sparsam(g);
}

/* ---------- Lampen am Rand des Landeplatzes (Lauflicht) ---------- */
function landelichter(k){
  const sc=k.scene, g=gruppe(sc,0,0,0), glas=basis(0xfff0a0), L=[];
  for(let i=0;i<18;i++){ const a=i/18*Math.PI*2, x=PX+Math.cos(a)*(PR+.25), z=PZ+Math.sin(a)*(PR+.25); if(z<-13.1) continue;
    walze(g,.14,.08,DUNKEL,x,.04,z); ball(g,.09,glas,x,.1,z,1,.8,1); L.push(glanz(sc,x,.22,z,.9,0xffe080)); }
  ohneSchatten(g); verschmelze(g);
  k.anim.push(t=>L.forEach((s,i)=>{ const u=((t*.8-i/L.length)%1+1)%1; s.material.opacity=.3+.7*Math.max(0,1-u*4); }));
}

/* ---------- Ausgang: Rettungshubschrauber mit Schiebetür und Zahlenschloss ---------- */
function rettungshubschrauber(k){
  const sc=k.scene, h=KH.hubschrauber(sc,HX,HZ,0);
  /* dunkler Innenraum hinter der Tür (sieht man, wenn sie aufgleitet), mit zwei Sitzen */
  const innen=gruppe(h.g,0,0,0); box(innen,1.42,1.42,.04,0x2a2a36,.35,1.75,1.09); [0,.7].forEach(x=>{ box(innen,.5,.55,.02,BLAU,x,1.62,1.112); box(innen,.5,.12,.03,HELLBLAU,x,1.33,1.115); }); verschmelze(innen);
  /* Trittstufe unter der Tür */
  const st=gruppe(h.g,0,0,0); box(st,1.1,.06,.36,METALL,.35,.52,1.32); [-.12,.82].forEach(x=>strich(st,[x,.14,1.02],[x,.52,1.3],.03,METALL2)); verschmelze(st);
  /* Zahlenschloss rechts neben der Tür auf heller Platte */
  const schloss=gruppe(h.g,1.62,1.75,1.18); box(schloss,1.0,.92,.06,WEISS,0,0,0); box(schloss,.5,.8,.3,WEISS,.22,0,-.16); box(schloss,1.04,.08,.07,TUERKIS,0,.44,0); const zs=KH.zahlenschloss(schloss,0,-.04,.12); zs.scale.setScalar(1.05); verschmelze(schloss);
  let auf=0, tuer=null;
  tuer=ausgang(k,{ steh:[HX+.35,HZ+2.7], durch:[HX+.35,HZ+1.35], hoch:.95,
    treffer:{ x:HX+.8, y:1.6, z:HZ+1.25, b:2.8, h:2.4, t:.6 }, name:'Hubschrauber-Tür', einfach:'Tür vom Hubschrauber',
    schildOben:[HX+.6,4.45,HZ+1.6], glanz:[HX+.6,1.9,HZ+1.55], blick:{ pitch:.42, zoom:.9, hoehe:.5 }, losNach:1.4, warte:.6,
    bewege:(a,t)=>{ auf=a; h.tuer.position.x=-1.5*Math.min(1,a*1.15); schloss.visible=!(tuer && tuer.offen); h.lichter(true,t); } });
  /* Rotor steht still und dreht beim Öffnen langsam an */
  let w=.35, w2=0; k.anim.push((t,dt)=>{ const v=auf*auf; w+=dt*v*6; w2+=dt*v*14; h.rotor.rotation.y=w; h.heckrotor.rotation.z=w2; });
  /* Rumpf und Heck sind fest; hinter den Hubschrauber kommt man nicht */
  k.kasten(7.3,-10.1,4.9,6.8); k.kasten(3.12,-10.4,3.45,6.2);
  /* durchsichtig, wenn die Figur dahinter steht. Die beiden Warnlichter (Würfel .14 x .1 x .14) nehmen wir dabei kurz heraus,
     denn verdecker() kopiert die Materialien und lichter() färbt nur die ursprünglichen */
  const warn=[]; h.g.children.slice().forEach(m=>{ if(m.isMesh && m.scale && Math.abs(m.scale.x-.14)<.001 && Math.abs(m.scale.y-.1)<.001){ warn.push(m); h.g.remove(m); } });
  k.verdecker(h.g,HX+1,HZ,2.6); warn.forEach(m=>h.g.add(m));
  return tuer;
}

/* ---------- Leben: Crew, Sanitäter, Taube, Möwen ---------- */
function leben(k){
  const sc=k.scene;
  const fest=f=>{ [f.armL,f.armR,f.kopf].forEach(t=>{ t.userData.lebendig=true; }); verschmelze(f.rumpf); return f; };
  const streifen=(f,c)=>{ const s=gruppe(f.rumpf,0,0,0); ring(s,.29,.028,c,0,.98,0).rotation.x=Math.PI/2; ring(s,.26,.028,c,0,1.24,0).rotation.x=Math.PI/2; verschmelze(s); };
  /* Pilotin mit weißem Helm wartet vorn am Hubschrauber */
  const p=KH.person(k,sc,10.9,-4.3,-.9,{ farbe:FLUG, hose:FLUG, haar:0x3a2410, schuh:SCHWARZ, phase:1 });
  const hl=gruppe(p.kopf,0,0,0); ball(hl,.33,WEISS,0,.15,-.11,1.02,.8,1.0); ball(hl,.24,0x8ab8d8,0,.3,.07,1,.28,.7); box(hl,.06,.05,.4,ROT,0,.4,-.1); [-1,1].forEach(v=>ball(hl,.08,WEISS,v*.3,0,-.04,.5,1,1)); verschmelze(hl);
  const ab=gruppe(p.rumpf,0,0,0); box(ab,.16,.1,.02,GELB,-.14,1.3,.29); box(ab,.16,.1,.02,0x2a6ac8,.14,1.3,.29); verschmelze(ab);
  fest(p); k.kreis(10.9,-4.3,.45);
  /* Notärztin in Rot-Orange winkt */
  const n=KH.person(k,sc,4.3,-4.1,.5,{ farbe:RO, hose:RO, haar:0x6a3a1a, winkt:true, phase:3 }); streifen(n,0xf4f0c8); fest(n); k.kreis(4.3,-4.1,.45);
  /* Notfallsanitäter geht mit Koffer über das Dach */
  const geht=gruppe(sc,0,0,0); geht.userData.lebendig=true;
  const s=KH.person(k,geht,0,0,Math.PI/2,{ farbe:RO, hose:0x2a3a5a, haar:0xd8a040, haut:0xd89868, phase:5 }); streifen(s,0xf4f0c8);
  const koffer=gruppe(s.armL,0,0,0); box(koffer,.42,.3,.15,WEISS,-.17,-.82,0); box(koffer,.44,.06,.16,RO,-.17,-.74,0); box(koffer,.14,.04,.04,DUNKEL,-.17,-.65,0); verschmelze(koffer);
  fest(s); laeufer(k,geht,[[-11,-8.1],[.6,-8.1],[.6,-7.5],[-11,-7.5]],1.1,0,7);
  /* eine Taube trippelt über das Dach */
  const taube=KH.vogel(sc,0,0,0,0,0x8a8a9a,0xb8b8c8); taube.g.scale.setScalar(.9); verschmelze(taube.g); laeufer(k,taube.g,[[-3.2,6.4],[-1.6,7.2],[-2.4,8.2],[-4,7.4]],.6,0,12);
  /* Möwen sitzen auf dem Geländer und drehen sich um */
  [[-4.5,13.74,0],[12.5,13.74,2],[-18.24,5,4],[18.24,-1.5,1]].forEach(([x,z,ph],i)=>{ const v=KH.vogel(i===2?k.wand('links'):i===3?k.wand('rechts'):sc,x,1.3,z,0,0xeceef2,0xffffff); verschmelze(v.g); k.anim.push(t=>{ v.g.rotation.y=ph+Math.sin(t*.6+ph)*1.2; }); });
  /* Möwen fliegen über der Stadt */
  [[-26,7,-6,5,.4,0],[12,9,-26,6,.3,2],[28,6,8,5,.45,4],[-10,10,24,6,.35,1],[2,8.5,-30,4,.5,3]].forEach(([x,y,z,r,sp,ph])=>{ const v=KH.vogel(sc,x,y,z,0,0xeceef2,0xffffff); v.g.scale.setScalar(1.4); v.fluegel.forEach(f=>{ f.userData.lebendig=true; }); verschmelze(v.g);
    k.anim.push(t=>{ const u=t*sp+ph; v.g.position.set(x+Math.cos(u)*r,y+Math.sin(u*2.3)*.4,z+Math.sin(u)*r); v.g.rotation.y=Math.atan2(-Math.cos(u),-Math.sin(u)); const a=Math.sin(t*8+ph)*.8; v.fluegel[0].rotation.x=a; v.fluegel[1].rotation.x=-a; }); });
}

/* ---------- Gegenstände ---------- */
/* 1 Windsack: Mast am linken Geländer, orange-weißer Sack flattert im Wind */
function windsack(g,k){
  k.kreis(-17.55,-2.5,.28);
  rohr(g,.36,.46,.2,BETON2,0,.1,0,12); walze(g,.07,4.5,METALL,0,2.4,0); [1.2,2.2,3.2].forEach(y=>walze(g,.075,.4,RO,0,y,0)); ball(g,.12,ROT,0,4.72,0);
  const kopf=gruppe(g,0,4.35,0); kopf.userData.lebendig=true;
  walze(kopf,.1,.22,DUNKEL,0,0,0); box(kopf,.5,.05,.05,METALL,.25,0,0);
  const ring0=ring(kopf,.32,.035,METALL,.5,0,0); ring0.rotation.y=Math.PI/2;
  const teile=[]; let par=kopf;
  for(let i=0;i<5;i++){ const s=gruppe(par,i?.48:.5,0,0), r0=.31-i*.045, r1=r0-.045; const m=rohr(s,r1,r0,.5,i%2?WEISS:ORANGE,.25,0,0,14,true); m.rotation.z=-Math.PI/2; teile.push(s); par=s; }
  k.anim.push(t=>{ kopf.rotation.y=Math.sin(t*.35)*.4; teile.forEach((s,i)=>{ s.rotation.y=Math.sin(t*5-i*.9)*.07*(i+1)*.6; s.rotation.z=-.03-.03*Math.sin(t*1.3+i*.5); }); });
}
/* 2 Wetterstation: Mast mit Windrad aus Schalen, Windfahne, Strahlenschutz und Anzeige */
function wetterstation(g,k){
  k.kreis(-6,-13.05,.3);
  box(g,.6,.12,.6,BETON2,0,.06,0); walze(g,.06,3.3,METALL,0,1.7,0);
  const anz=bild(256,180,c=>{ c.fillStyle='#2a3a4a'; c.fillRect(0,0,256,180); c.fillStyle='#9af0c0'; c.fillRect(12,12,232,156);
    kreisMal(c,62,62,24,'#f2b01e'); c.strokeStyle='#f2b01e'; c.lineWidth=5; for(let i=0;i<8;i++){ const a=i*.785; c.beginPath(); c.moveTo(62+Math.cos(a)*30,62+Math.sin(a)*30); c.lineTo(62+Math.cos(a)*40,62+Math.sin(a)*40); c.stroke(); }
    kreisMal(c,120,78,18,'#ffffff'); kreisMal(c,140,68,22,'#ffffff'); kreisMal(c,160,80,16,'#ffffff'); c.fillStyle='#ffffff'; c.fillRect(120,80,40,16);
    c.fillStyle='#ffffff'; c.fillRect(204,26,18,100); kreisMal(c,213,134,16,'#e8503a'); c.fillStyle='#e8503a'; c.fillRect(208,70,10,62);
    c.strokeStyle='#1a5ab0'; c.lineWidth=6; c.lineCap='round'; [118,146].forEach((y,i)=>{ c.beginPath(); c.moveTo(30,y); c.quadraticCurveTo(70,y-14,110,y); c.quadraticCurveTo(140,y+12,170-i*30,y-4); c.stroke(); }); });
  box(g,.95,.72,.22,0x2a3a4a,0,1.35,.16); KH.tafel(g,anz,.8,.56,0,1.36,.28); box(g,1.05,.06,.38,WEISS,0,1.75,.16);
  /* Strahlenschutz: weiße runde Lamellen */
  strich(g,[0,2.25,0],[.32,2.25,0],.03,METALL); [0,1,2,3].forEach(i=>walze(g,.2-i*.015,.05,WEISS,.42,2.05+i*.11,0)); walze(g,.06,.45,WEISS,.42,2.22,0);
  /* kleine Solarplatte */
  const sp=box(g,.5,.04,.34,0x2a4a7a,-.3,2.6,.1); sp.rotation.x=.6;
  strich(g,[-.55,3.05,0],[.55,3.05,0],.03,METALL);
  const rad=gruppe(g,-.55,3.28,0); rad.userData.lebendig=true; walze(rad,.04,.12,DUNKEL,0,0,0);
  for(let i=0;i<3;i++){ const a=gruppe(rad,0,0,0); a.rotation.y=i*2.094; box(a,.32,.025,.025,METALL,.16,0,0); ball(a,.08,WEISS,.32,0,.04,1,1,.6); }
  walze(g,.03,.22,METALL2,-.55,3.15,0);
  const fahne=gruppe(g,.55,3.28,0); fahne.userData.lebendig=true; walze(fahne,.035,.1,DUNKEL,0,-.05,0); box(fahne,.6,.03,.03,METALL,0,0,0); ball(fahne,.06,DUNKEL,.3,0,0); box(fahne,.22,.18,.02,RO,-.3,0,0);
  walze(g,.03,.22,METALL2,.55,3.15,0); ball(g,.05,ROT,0,3.38,0);
  k.anim.push((t,dt)=>{ rad.rotation.y+=dt*4; fahne.rotation.y=Math.PI/2+Math.sin(t*.5)*.5; });
}
/* 3 Fahrbare Trage: Scherengestell auf Rollen, orange Matratze, Gurte, Teddy */
function trage(g){
  [-1,1].forEach(a=>[-1,1].forEach(v=>{ ball(g,.09,DUNKEL,a*.85,.09,v*.3,1,1,.6); walze(g,.03,.12,METALL2,a*.85,.22,v*.3); }));
  [-1,1].forEach(v=>{ box(g,1.9,.06,.06,METALL,0,.28,v*.3); strich(g,[-.8,.28,v*.3],[.8,.76,v*.3],.035,METALL); strich(g,[.8,.28,v*.3],[-.8,.76,v*.3],.035,METALL); });
  box(g,2.1,.07,.72,METALL,0,.8,0); box(g,1.96,.16,.62,0xf2a040,0,.92,0); box(g,.48,.15,.52,WEISS,-.76,1.07,0);
  [-.1,.55].forEach(x=>{ box(g,.1,.03,.66,0x2a3a5a,x,1.01,0); box(g,.12,.04,.1,GELB,x,1.02,.2); });
  [-1,1].forEach(a=>{ [-1,1].forEach(v=>strich(g,[a*1.0,.8,v*.28],[a*1.22,.84,v*.28],.025,METALL)); strich(g,[a*1.22,.84,-.28],[a*1.22,.84,.28],.03,DUNKEL); });
  [-1,1].forEach(v=>{ box(g,1.2,.04,.04,METALL,.1,1.18,v*.36); [-.4,.6].forEach(x=>walze(g,.02,.3,METALL,x,1.03,v*.36)); });
  KH.teddy(g,.45,1.0,0,0,.6,0xd8a860,ROSA);
}
/* 4 Notfall-Rucksack: großer rot-oranger Rucksack mit Herz, Leuchtstreifen und Taschen */
function rucksack(g){
  const R1=0xe0502e, R2=0xf27a4a;
  box(g,.8,.08,.5,0x5a2a18,0,.04,0); box(g,.8,.86,.46,R1,0,.5,0); ball(g,.4,R1,0,.92,0,1,.42,.58);
  box(g,.64,.42,.14,R2,0,.42,.27); box(g,.6,.03,.15,0x8a2a10,0,.6,.28);
  box(g,.82,.08,.48,0xffe080,0,.8,0);
  [-1,1].forEach(v=>{ box(g,.12,.4,.3,R2,v*.45,.4,0); box(g,.13,.05,.31,0x8a2a10,v*.45,.55,0); });
  ring(g,.14,.035,DUNKEL,0,1.12,0,Math.PI); box(g,.04,.04,.4,DUNKEL,.18,1.0,0);
  [-1,1].forEach(v=>strich(g,[v*.25,.95,-.24],[v*.28,.2,-.26],.04,DUNKEL));
  KH.tafel(g,KH.herzBild(),.3,.3,0,1.0,.235);
}
/* 5 Funkpult: Pult mit Knöpfen, Bildschirm mit Karte, Mikrofon, Kopfhörer und Antenne */
function funkpult(g){
  box(g,1.9,.85,.8,0x5a6a7a,0,.43,0); [-.5,.5].forEach(x=>box(g,.75,.6,.02,0x4a5a6a,x,.42,.41)); [-.5,.5].forEach(x=>box(g,.2,.04,.04,METALL,x,.66,.43));
  box(g,1.96,.08,.86,0x3a4a5a,0,.9,0); box(g,1.9,.26,.26,0x3a4a5a,0,1.06,-.28);
  box(g,.5,.18,.02,basis(0x9af0c0),-.5,1.08,-.14);
  [[0,ROT],[.18,GELB],[.36,0x3ac05a]].forEach(([x,c])=>{ walze(g,.06,.05,c,.2+x,.96,.1); });
  [-.75,-.55,-.35].forEach(x=>walze(g,.04,.08,DUNKEL,x,.97,.15));
  walze(g,.05,.4,METALL2,0,1.35,-.32); box(g,1.05,.72,.08,DUNKEL,0,1.85,-.32);
  const karte=bild(256,170,c=>{ c.fillStyle='#d8ecd8'; c.fillRect(0,0,256,170); c.fillStyle='#a8d898'; c.fillRect(20,20,70,50); c.fillRect(170,100,70,52);
    c.fillStyle='#7ab8e8'; c.beginPath(); c.moveTo(0,130); c.quadraticCurveTo(90,100,140,170); c.lineTo(0,170); c.fill();
    c.strokeStyle='#ffffff'; c.lineWidth=8; [[0,90,256,80],[120,0,130,170]].forEach(([a,b,d,e])=>{ c.beginPath(); c.moveTo(a,b); c.lineTo(d,e); c.stroke(); });
    c.strokeStyle='#e8503a'; c.lineWidth=4; c.setLineDash([8,6]); c.beginPath(); c.moveTo(60,140); c.quadraticCurveTo(80,60,190,48); c.stroke(); c.setLineDash([]);
    kreisMal(c,200,46,22,'#ffffff'); c.fillStyle='#d8322a'; c.fillRect(189,34,6,24); c.fillRect(205,34,6,24); c.fillRect(189,43,22,6); kreisMal(c,60,140,8,'#1a5ab0'); });
  KH.tafel(g,karte,.94,.62,0,1.85,-.27);
  /* Mikrofon am Schwanenhals */
  strich(g,[.7,.94,-.1],[.75,1.25,0],.022,DUNKEL); strich(g,[.75,1.25,0],[.62,1.4,.12],.022,DUNKEL); ball(g,.06,SCHWARZ,.6,1.42,.15,1,1.3,1);
  /* Kopfhörer liegt auf dem Pult */
  const kh=ring(g,.15,.03,DUNKEL,-.2,1.03,.16,Math.PI); kh.rotation.x=-.9; [-1,1].forEach(v=>ball(g,.08,DUNKEL,-.2+v*.15,.98,.16,1,.6,1));
  /* kleine Antenne */
  walze(g,.03,1.0,METALL2,.85,1.65,-.38); ball(g,.05,ROT,.85,2.17,-.38);
}
/* 6 Notruf-Schild an der Wand des Treppenhauses, mit kleiner Lampe darüber */
function notrufschild(g){
  const t=bild(320,260,c=>{ c.fillStyle='#ffffff'; c.fillRect(0,0,320,260); c.fillStyle='#d8322a'; c.fillRect(0,0,320,72);
    c.strokeStyle='#d8322a'; c.lineWidth=14; c.strokeRect(7,7,306,246);
    c.fillStyle='#ffffff'; c.font='700 46px Andika, Arial, sans-serif'; c.textAlign='center'; c.textBaseline='middle'; c.fillText('NOTRUF',160,40);
    c.strokeStyle='#2a2a30'; c.lineWidth=24; c.lineCap='round'; c.beginPath(); c.arc(98,166,52,Math.PI*.72,Math.PI*1.72); c.stroke();
    kreisMal(c,98+Math.cos(Math.PI*.72)*52,166+Math.sin(Math.PI*.72)*52,20,'#2a2a30'); kreisMal(c,98+Math.cos(Math.PI*1.72)*52,166+Math.sin(Math.PI*1.72)*52,20,'#2a2a30');
    kreisMal(c,230,166,54,'#2fa3a8'); herzMal(c,230,168,.95,'#ffffff'); });
  box(g,1.6,1.3,.06,0xd8322a,0,.65,.03); KH.tafel(g,t,1.5,1.2,0,.65,.07);
  [-1,1].forEach(a=>[-1,1].forEach(b=>ball(g,.04,METALL,a*.7,.65+b*.55,.08,1,1,.5)));
  box(g,.5,.08,.22,DUNKEL,0,1.48,.1); box(g,.4,.04,.14,basis(0xfff0b8),0,1.43,.12); box(g,.06,.14,.06,DUNKEL,0,1.4,.02);
}
/* 7 Helmregal: zwei Böden mit vier Fliegerhelmen und einem Kopfhörer am Haken */
function helmregal(g){
  [-1,1].forEach(v=>[-1,1].forEach(w=>box(g,.08,1.95,.08,METALL2,v*.76,.98,w*.22)));
  box(g,1.6,1.8,.04,0xd8dce0,0,1.0,-.24);
  [.12,.95,1.75].forEach(y=>box(g,1.6,.06,.52,METALL,0,y,0));
  const helm=(x,y,c)=>{ ball(g,.22,c,x,y+.17,0,1,.88,1.1); ball(g,.15,0x9ac4e0,x,y+.3,.1,.95,.3,.6); box(g,.3,.04,.2,c,x,y+.04,.06); };
  helm(-.38,.98,WEISS); helm(.36,.98,GELB); helm(-.38,1.78,RO); helm(.36,1.78,0x2a78d0);
  /* Kopfhörer am Haken unten */
  strich(g,[0,.7,-.2],[0,.7,.05],.02,METALL2); const kh=ring(g,.16,.03,DUNKEL,0,.6,.06,Math.PI); kh.rotation.z=Math.PI; [-1,1].forEach(v=>ball(g,.09,DUNKEL,v*.16,.6,.06,1,1,.6));
  /* Stiefel unten */
  [-.5,-.2].forEach(x=>{ box(g,.16,.34,.24,SCHWARZ,x,.32,.05); box(g,.16,.1,.36,SCHWARZ,x,.2,.11); });
}
/* 8 Kiste mit Decken: grüne Kiste, Deckel offen, weiche bunte Decken und ein Teddy */
function deckenkiste(g){
  const GR=0x2f8a5a, GR2=0x1f6a42;
  box(g,1.5,.62,.9,GR,0,.31,0); box(g,1.54,.06,.94,GR2,0,.6,0); [-1,1].forEach(v=>box(g,.06,.62,.94,GR2,v*.7,.31,0));
  [-1,1].forEach(v=>box(g,.24,.05,.08,DUNKEL,v*.77,.45,0));
  const deckel=gruppe(g,0,.62,-.45); deckel.rotation.x=-1.9; box(deckel,1.54,.06,.92,GR,0,0,.46); box(deckel,1.4,.02,.8,GR2,0,.035,.46);
  /* weiche, dicke Decken: rund gefaltete Kanten, ungleich groß, eine schräg gelegt, oben eine Rolle */
  [[ROSA,1.26,.74,0,-.02,0],[HIMMEL,1.12,.64,.07,.05,.14],[0xf6d870,1.18,.7,-.06,0,-.3]].forEach(([c,w,d,dx,dz,dr],i)=>{
    const q=gruppe(g,dx,.72+i*.2,dz); q.rotation.y=dr; box(q,w,.2,d-.2,c,0,0,0); [-1,1].forEach(v=>walze(q,.1,w,c,0,0,v*(d/2-.1)).rotation.z=Math.PI/2); });
  walze(g,.15,.8,LILA,-.2,1.37,0).rotation.z=Math.PI/2; const sp=ring(g,.08,.025,0xc8a8e8,.205,1.37,0); sp.rotation.y=Math.PI/2;
  /* eine Decke hängt vorn über den Rand */
  box(g,.7,.06,.3,0x8ad8c4,-.25,.62,.4); const haeng=box(g,.7,.5,.05,0x8ad8c4,-.25,.38,.47); haeng.rotation.x=-.08; walze(g,.05,.7,0x8ad8c4,-.25,.12,.48).rotation.z=Math.PI/2;
  KH.teddy(g,.42,1.22,.05,0,.7,0xb87a40,HIMMEL);
}
/* 9 Tanksäule: gelbe Säule mit Anzeige, Schlauch auf einer Rolle, runder Zapfhahn im Halter */
function tanksaeule(g){
  box(g,2.3,.1,1.0,0x5a6070,-.33,.05,0); box(g,2.32,.04,1.02,GELB,-.33,.1,0);
  box(g,.9,1.9,.6,GELB,0,1.05,0); box(g,.96,.14,.66,DUNKEL,0,2.05,0); box(g,.92,.12,.62,DUNKEL,0,.16,0);
  const anz=bild(200,150,c=>{ c.fillStyle='#1a2a3a'; c.fillRect(0,0,200,150);
    c.fillStyle='#f2a040'; c.beginPath(); c.moveTo(46,22); c.quadraticCurveTo(76,62,72,82); c.arc(46,82,26,0,Math.PI); c.quadraticCurveTo(16,62,46,22); c.fill();
    ['#3ac05a','#3ac05a','#3ac05a','#9ae05a','#3a4a5a'].forEach((f,i)=>{ c.fillStyle=f; c.fillRect(98+i*18,118-i*16,12,i*16+12); });
    c.fillStyle='#f6f2e8'; c.fillRect(20,124,60,8); });
  box(g,.72,.56,.04,DUNKEL,0,1.5,.31); KH.tafel(g,anz,.62,.46,0,1.5,.335);
  [[-.2,0x3ac05a],[0,GELB],[.2,ROT]].forEach(([x,c])=>{ walze(g,.06,.05,c,x,1.08,.31).rotation.x=Math.PI/2; });
  box(g,.9,.18,.02,WEISS,0,.6,.305); box(g,.9,.05,.025,RO,0,.6,.31);
  /* Halter und runder Zapfhahn (ohne Griff und Abzug) */
  box(g,.12,.3,.22,DUNKEL,.5,1.2,.08); ball(g,.13,DUNKEL,.58,1.22,.22,1,1.1,1); ring(g,.1,.03,ROT,.58,1.22,.3); walze(g,.06,.16,METALL2,.58,1.04,.22);
  /* Schlauchrolle an der Seite */
  const rx=-.95, ry=.8;
  [-.18,.18].forEach(z=>walze(g,.48,.04,ROT,rx,ry,z).rotation.x=Math.PI/2); walze(g,.12,.4,DUNKEL,rx,ry,0).rotation.x=Math.PI/2;
  [-.12,-.04,.04,.12].forEach((z,i)=>ring(g,.3+(i%2)*.04,.06,SCHWARZ,rx,ry,z));
  [-1,1].forEach(v=>strich(g,[rx+v*.4,.1,0],[rx,ry,0],.04,METALL2));
  /* Schlauch läuft von der Rolle zum Zapfhahn */
  strich(g,[rx+.2,ry-.32,.08],[-.4,.16,.4],.06,SCHWARZ); strich(g,[-.4,.16,.4],[.3,.16,.45],.06,SCHWARZ); strich(g,[.3,.16,.45],[.6,.6,.3],.06,SCHWARZ); strich(g,[.6,.6,.3],[.58,.96,.22],.06,SCHWARZ);
  /* Erdungskabel-Rolle klein und Warnstreifen am Sockel */
  for(let i=0;i<6;i++) box(g,.15,.02,.05,i%2?DUNKEL:GELB,-1.3+i*.2,.115,.49);
}
/* 10 Werkzeugwagen: roter Rollwagen, Schubladen (eine offen), Schraubenschlüssel, Lampe */
function werkzeugwagen(g){
  const RW=0xd8322a, RW2=0xa82418;
  [-1,1].forEach(a=>[-1,1].forEach(v=>{ walze(g,.03,.12,METALL2,a*.42,.17,v*.24); ball(g,.075,SCHWARZ,a*.42,.075,v*.24,.7,1,1); }));
  box(g,1.0,.96,.6,RW,0,.69,0);
  [.36,.56,.76].forEach(y=>{ box(g,.9,.17,.02,RW2,0,y,.305); box(g,.4,.035,.05,METALL,0,y+.03,.33); });
  /* oberste Schublade ist herausgezogen */
  const s=gruppe(g,0,.99,.32); box(s,.86,.03,.6,0x3a3a40,0,-.06,0); box(s,.9,.17,.03,RW2,0,0,.3); box(s,.4,.035,.05,METALL,0,.03,.33); [-1,1].forEach(v=>box(s,.03,.14,.6,RW,v*.43,0,0));
  strich(s,[-.32,-.02,-.12],[.02,-.02,.08],.025,METALL); ring(s,.06,.02,METALL,.07,-.02,.11,Math.PI*1.5).rotation.x=Math.PI/2;
  walze(s,.04,.18,GELB,.2,-.01,-.1).rotation.z=Math.PI/2; walze(s,.012,.2,METALL,.38,-.01,-.1).rotation.z=Math.PI/2;
  ball(s,.05,0x2a78d0,.25,-.02,.14);
  /* Ablage oben mit Rand */
  box(g,1.06,.04,.66,DUNKEL,0,1.19,0); [-1,1].forEach(v=>{ box(g,1.06,.06,.03,DUNKEL,0,1.23,v*.32); box(g,.03,.06,.66,DUNKEL,v*.52,1.23,0); });
  /* großer Schraubenschlüssel */
  strich(g,[-.38,1.24,.08],[.12,1.24,-.12],.035,METALL); [[-.42,.1],[.17,-.14]].forEach(([x,z])=>ring(g,.08,.025,METALL,x,1.24,z,Math.PI*1.5).rotation.x=Math.PI/2);
  /* Lampe: gelbe Taschenlampe mit hellem Glas */
  walze(g,.06,.32,GELB,.22,1.27,.14).rotation.z=Math.PI/2; walze(g,.08,.06,DUNKEL,.4,1.27,.14).rotation.z=Math.PI/2; walze(g,.07,.02,basis(0xfff6c0),.44,1.27,.14).rotation.z=Math.PI/2;
  /* kleiner Kasten und Klebeband */
  box(g,.3,.16,.2,BLAU,-.28,1.29,-.16); ring(g,.07,.03,0xe8e0c8,.3,1.24,-.18).rotation.x=Math.PI/2;
  /* Schiebegriff an der Seite */
  [-1,1].forEach(v=>strich(g,[-.5,.95,v*.2],[-.68,.98,v*.2],.025,METALL)); strich(g,[-.68,.98,-.24],[-.68,.98,.24],.035,DUNKEL);
}

const gegenstaende=[
  { x:-17.55, z:-2.5, wand:'links', steh:[-16.0,-2.5], treffer:[2.0,5.0,1.6], baue:windsack },
  { x:-6, z:-13.05, wand:'hinten', steh:[-4.6,-11.6], treffer:[1.5,3.5,1.0], baue:wetterstation },
  { x:-9.5, z:-3.5, dreh:.3, steh:[-9.3,-1.6], kasten:[2.5,1.5], treffer:[2.4,1.5,1.0], baue:trage },
  { x:-13.5, z:2.5, dreh:.4, steh:[-12.6,4.1], r:.55, treffer:[1.0,1.4,.9], baue:rucksack },
  { x:-3, z:-5.5, dreh:-.25, steh:[-2.8,-3.5], kasten:[2.3,1.5], treffer:[2.1,2.3,1.0], baue:funkpult },
  { x:-14.8, z:-9.42, y:1.0, wand:'hinten', steh:[-14.8,-7.9], treffer:[1.6,1.6,.3], baue:notrufschild },
  { x:-16.3, z:7.5, dreh:1.0, steh:[-14.4,6.6], kasten:[1.5,1.7], treffer:[1.7,2.0,.7], baue:helmregal },
  { x:-6.5, z:9.5, dreh:-.2, steh:[-4.6,10.8], kasten:[1.9,1.4], treffer:[1.7,1.6,1.1], baue:deckenkiste },
  { x:15.2, z:-5.8, dreh:-Math.PI/2, steh:[13.4,-5.8], kasten:[1.2,2.8], treffer:[2.6,2.2,1.1], baue:tanksaeule },
  { x:14, z:3, dreh:-1.2, steh:[12.4,2.4], kasten:[1.5,1.5], treffer:[1.4,1.7,1.0], baue:werkzeugwagen }
];
const verstecke=[[-11.6,-8.2],[-16.6,-8.6],[-10.4,-11.0],[-3.5,-12.4],[.5,-12.4],[-12.5,-3.2],[-7.5,-6.5],[-16.6,1.5],[-15.0,5.3],[-16.8,11.0],
  [-8.0,10.8],[-3.6,11.6],[6.4,12.4],[12.4,11.8],[16.6,6.6],[16.6,.6],[16.8,-9.0],[12.3,-10.5],[1.5,-2.0],[9.0,-2.6]];

function baue(k){
  GLANZ=null;
  grund(k); gelaender(k); stadt(k); treppenhaus(k); technik(k); deko(k); mitte(k); landelichter(k);
  const tuer=rettungshubschrauber(k);
  leben(k);
  /* echtes Licht: über dem Landeplatz, Lampe am Notruf-Schild, Werkzeugecke, vorn */
  licht(k.scene,PX-1,4.2,PZ+5.2,0xffc890,.55,13); licht(k.scene,-14.8,2.8,-8.6,0xffd8a0,.4,7); licht(k.scene,12.5,3.2,1,0xffc888,.35,9); licht(k.scene,-6,3.4,6,0xffd0a0,.3,10);
  return { tuer, start:[1.5,5.0] };
}
return { titel:'Der Dachlandeplatz', breite:B, tiefe:T, himmel:NEBEL, baue, gegenstaende, verstecke };
})();

/* Schlussbild Krankenhaus: Auf dem Krankenhausdach am Abend. Der Rettungshubschrauber hebt vom großen H ab,
   steigt, dreht sich und fliegt in einem weiten Bogen über die Stadt (Warnlichter blinken). Auf dem Dach winken und
   hüpfen Kinder mit Teddys, Pflegekräfte, Ärztinnen und Ärzte. Unten auf der Straße fährt ein Krankenwagen mit Blaulicht.
   Über dem Dach schwebt eine große Urkunde mit Herz, dazu Lichterketten, Luftballons und Konfetti. Die Spielfigur jubelt.
   Kein Rotes Kreuz, keine Spritzen. Zeiten (Sekunden): Urkunde schwebt ab 0.3 herein, Fest voll ab 1.6,
   Rotor läuft an ab 0, Abheben ab 2.2, Bogen über die Stadt ab 4.4 (danach kreist der Hubschrauber weiter). */
FINALE3D.krankenhaus = function(k,kamera,figur){
  const sc=k.scene;
  if(!k.anim) k.anim=[];
  /* Die Stadt reicht bis zum Horizont: Sichtweite der Kamera nur für das Schlussbild vergrößern */
  if(kamera.far<320){ kamera.far=320; kamera.updateProjectionMatrix(); }

  /* ---------- Abendhimmel und Licht (ohne Schattenwurf: spart Zeichenaufrufe) ---------- */
  sc.background=bild(4,256,g=>{ const v=g.createLinearGradient(0,0,0,256); v.addColorStop(0,'#24286c'); v.addColorStop(.07,'#4c4494'); v.addColorStop(.14,'#a85e9c'); v.addColorStop(.21,'#ee8582'); v.addColorStop(.28,'#ffbc80'); v.addColorStop(.34,'#f4a48a'); v.addColorStop(1,'#d88c8a'); g.fillStyle=v; g.fillRect(0,0,4,256); });
  sc.fog=new THREE.Fog(0xd88c8a,60,220);
  const himmelslicht=new THREE.HemisphereLight(0xffe2d8,0x4a4466,.8); sc.add(himmelslicht);
  const sonne=new THREE.DirectionalLight(0xffc89a,.45); sonne.position.set(-6,12,11); sc.add(sonne);
  const festlicht=new THREE.PointLight(0xffc870,0,26,1.5); festlicht.position.set(1,4.5,2); sc.add(festlicht);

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
  const punkte=(liste,farben,gr,nebel)=>{ const geo=new THREE.BufferGeometry(); geo.setAttribute('position',new THREE.Float32BufferAttribute(liste,3)); geo.setAttribute('color',new THREE.Float32BufferAttribute(farben,3));
    const p=new THREE.Points(geo,new THREE.PointsMaterial({ size:gr, vertexColors:true, fog:!!nebel })); p.frustumCulled=false; sc.add(p); return p; };
  const BUNT=[KH.ROT,KH.GELB,KH.HELLBLAU,KH.GRUEN,KH.ORANGE,KH.LILA,KH.ROSA];
  /* Herz auf einer Zeichenfläche (Mitte x,y, halbe Größe s) */
  const herz=(g,x,y,s,farbe,rand,dick)=>{ g.beginPath(); g.moveTo(x,y+.625*s);
    g.bezierCurveTo(x-.78*s,y+.094*s,x-.72*s,y-.594*s,x-.28*s,y-.594*s); g.bezierCurveTo(x-.094*s,y-.594*s,x,y-.438*s,x,y-.344*s);
    g.bezierCurveTo(x,y-.438*s,x+.094*s,y-.594*s,x+.28*s,y-.594*s); g.bezierCurveTo(x+.72*s,y-.594*s,x+.78*s,y+.094*s,x,y+.625*s);
    g.closePath(); g.fillStyle=farbe; g.fill(); if(rand){ g.lineWidth=dick||6; g.strokeStyle=rand; g.stroke(); } };

  /* ---------- Stadt unten (Boden bei DY), Straße mit Krankenwagen hinter dem Krankenhaus ---------- */
  const DY=-5, SZ=-32, AV=[-64,-22,24,66];
  const boden=new THREE.Mesh(new THREE.PlaneGeometry(600,600),new THREE.MeshLambertMaterial({color:0x4a3e52})); boden.rotation.x=-Math.PI/2; boden.position.y=DY-.01; sc.add(boden);
  const strasse=gruppe(sc,0,0,0);
  box(strasse,240,.04,6.4,0x34303c,0,DY+.02,SZ); [-1,1].forEach(v=>box(strasse,240,.06,1.6,0x8a8090,0,DY+.03,SZ+v*4));
  for(let x=-100;x<=100;x+=4) box(strasse,1.8,.02,.16,0xf2ead8,x,DY+.045,SZ);
  AV.forEach(a=>box(strasse,7,.03,200,0x34303c,a,DY+.015,-135));
  box(strasse,40,.02,17,0x5a5262,0,DY+.01,-16.5);
  /* Straßenlaternen an beiden Seiten */
  const lichtPos=[], lichtFarbe=[], WARM=new THREE.Color(0xffd890);
  const laterne=(x,z,v)=>{ walze(strasse,.07,3.4,0x3a3440,x,DY+1.7,z); strich(strasse,[x,DY+3.35,z],[x,DY+3.45,z+v*.9],.05,0x3a3440); box(strasse,.4,.12,.25,0x3a3440,x,DY+3.5,z+v*.9);
    lichtPos.push(x,DY+3.38,z+v*.9); lichtFarbe.push(WARM.r,WARM.g,WARM.b); };
  for(let x=-96;x<=96;x+=12){ laterne(x,SZ+3.4,-1); laterne(x+6,SZ-3.4,1); }
  fertig(strasse);
  /* Laternenlichter entlang der Alleen bis zum Horizont */
  AV.forEach(a=>{ for(let z=-40;z>-236;z-=10) [-1,1].forEach(v=>{ lichtPos.push(a+v*4,DY+3.4,z+(v>0?5:0)); lichtFarbe.push(WARM.r,WARM.g,WARM.b); }); });
  punkte(lichtPos,lichtFarbe,1.3,false);

  /* ---------- Flugbahn des Hubschraubers: Abheben vom H, dann ein Bogen (Ellipse) über der Stadt, Start links ---------- */
  const HX=-7.8, HZ=-3.9, HD=-.45;
  const BOGEN={ x:0, z:-45, rx:22, rz:14, y:9, dauer:30 };
  const bogen=t=>{ const w=Math.PI+(t-4.4)*Math.PI*2/BOGEN.dauer; return [BOGEN.x+BOGEN.rx*Math.cos(w),BOGEN.y+1.5*Math.sin(2*w),BOGEN.z+BOGEN.rz*Math.sin(w)]; };
  const heliOrt=t=>{ const hoch=6.5*weich((t-2.2)/2.6), b=weich((t-4.4)/6), z=bogen(t), w=Math.sin(t*1.7)*.12*weich((t-2.4)/1);
    return [misch(HX,z[0],b),misch(hoch+w,z[1],b),misch(HZ,z[2],b)]; };
  /* Punkte der Flugbahn (eine ganze Runde und das Abheben): Häuser in ihrer Nähe bleiben niedrig */
  const FLUG=[]; for(let t=2.2;t<4.4+BOGEN.dauer+.1;t+=.25) FLUG.push(heliOrt(t));
  const niedrig=(x,z,w,d,h)=>{ let top=h; FLUG.forEach(f=>{ const dx=Math.max(0,Math.abs(f[0]-x)-w/2), dz=Math.max(0,Math.abs(f[2]-z)-d/2); if(Math.hypot(dx,dz)<8) top=Math.min(top,f[1]-3-DY); }); return Math.max(1.6,top); };
  /* Häuser als eine Instanz-Gruppe, erleuchtete Fenster als Lichtpunkte */
  const PAL=[0x8a7a9e,0x9a8494,0x7a8aa8,0xa8909a,0x6e6a8e,0xb09a8a,0x8e9aa6,0x9a7a8a,0xa88a9c,0x7e8498];
  const FF=[0xffd27a,0xffe6a8,0xfff2d0,0xffc070,0xb8dcff].map(c=>new THREE.Color(c));
  const haeuser=[], fPos=[], fFarbe=[];
  const neuesHaus=(x,z,w,d,h)=>{ h=niedrig(x,z,w,d,h); haeuser.push([x,z,w,d,h,PAL[Math.floor(zufall()*PAL.length)]]);
    const n=Math.max(1,Math.floor(w/1.7)), m=Math.max(1,Math.floor((h-.8)/1.9)), p=z<-150?.28:.42;
    for(let i=0;i<n;i++) for(let j=0;j<m;j++) if(zufall()<p){ const c=FF[Math.floor(zufall()*FF.length)]; fPos.push(x-w/2+(i+.5)*w/n,DY+1.3+j*1.9,z+d/2+.08); fFarbe.push(c.r,c.g,c.b); } };
  for(let z=-46;z>-235;z-=12) for(let x=-170;x<170;x+=11){ if(AV.some(a=>Math.abs(x-a)<8)) continue;
    const w=5.5+zufall()*4, d=5.5+zufall()*4, hoch=zufall()<.13, h=3.5+zufall()*9+(hoch?10+zufall()*16:0)+(z<-120?4:0);
    neuesHaus(x+(zufall()-.5)*2.4,z+(zufall()-.5)*1.6,w,d,h); }
  /* Nachbarhäuser links und rechts vom Krankenhaus: niedriger als das Dach */
  [-1,1].forEach(s=>{ for(let z=8;z>-16;z-=10) for(let i=0;i<3;i++) neuesHaus(s*(25+i*11+zufall()*2),z,7+zufall()*2,7,2.2+zufall()*1.6);
    neuesHaus(s*48,-23.4,28,6.4,7); });
  const hausMenge=menge(sc,GEO.box,new THREE.MeshLambertMaterial({color:0xffffff}),haeuser.length);
  haeuser.forEach((h,i)=>{ setze(hausMenge,i,h[0],DY+h[4]/2,h[1],h[2],h[4],h[3]); hausMenge.setColorAt(i,FARBE.set(h[5])); });
  /* Dachkanten der Häuser etwas dunkler */
  const kanten=menge(sc,GEO.box,new THREE.MeshLambertMaterial({color:0xffffff}),haeuser.length);
  haeuser.forEach((h,i)=>{ setze(kanten,i,h[0],DY+h[4]+.1,h[1],h[2]+.3,.2,h[3]+.3); kanten.setColorAt(i,FARBE.set(h[5]).multiplyScalar(.7)); });
  punkte(fPos,fFarbe,.75,false);
  /* Bäume hinter der Straße und neben dem Krankenhaus */
  const kronen=[], staemme=[], LB=[0x4a7a4a,0x5a8a50,0x3e6e4e,0x6a8e56];
  const baum=(x,z,h)=>{ staemme.push([x,DY+h*.25,z,.16*h/3,h*.5,.16*h/3,0x5a4030]); kronen.push([x,DY+h*.68,z,h*.32,h*.3,h*.32,LB[Math.floor(zufall()*LB.length)]]); };
  for(let x=-110;x<=110;x+=7) if(!AV.some(a=>Math.abs(x-a)<5)) baum(x+(zufall()-.5)*2,SZ-5.6,3.2+zufall()*1.2);
  for(let i=0;i<34;i++){ const s=i%2?1:-1; baum(s*(20+zufall()*40),12-zufall()*26,2.8+zufall()*1.6); }
  AV.forEach(a=>{ for(let z=-45;z>-200;z-=14) [-1,1].forEach(v=>baum(a+v*3.2,z,3+zufall())); });
  KH.viele(sc,GEO.cyl,staemme); KH.viele(sc,GEO.sph,kronen);

  /* Sonne tief am Horizont und rosa Abendwolken */
  const sonneM=new THREE.SpriteMaterial({ map:leuchtBild('rgba(255,236,170,1)'), transparent:true, depthWrite:false, fog:false });
  const sonnenball=new THREE.Sprite(sonneM); sonnenball.position.set(-75,9,-240); sonnenball.scale.set(52,52,1); sc.add(sonnenball);
  const wolkeBild=bild(256,96,g=>{ g.clearRect(0,0,256,96); [[60,58,46,22],[120,46,58,28],[186,56,48,22],[150,64,70,18]].forEach(e=>{ const v=g.createRadialGradient(e[0],e[1],0,e[0],e[1],e[2]); v.addColorStop(0,'rgba(255,196,188,.85)'); v.addColorStop(1,'rgba(255,196,188,0)'); g.fillStyle=v; g.beginPath(); g.ellipse(e[0],e[1],e[2],e[3]*1.6,0,0,Math.PI*2); g.fill(); }); });
  const wolkeM=new THREE.SpriteMaterial({ map:wolkeBild, transparent:true, depthWrite:false, fog:false });
  const wolken=[[-110,30,-220,60],[-20,38,-240,74],[70,27,-215,56],[150,34,-235,66],[-170,24,-200,50]].map(w=>{ const s=new THREE.Sprite(wolkeM); s.position.set(w[0],w[1],w[2]); s.scale.set(w[3],w[3]*.36,1); sc.add(s); return { s, x:w[0] }; });

  /* ---------- Krankenhaus: Gebäude unter dem Dach, Dachfläche, Brüstung mit Geländer ---------- */
  const RB=17, RV=8.5, RH=-7.6, RM=(RV+RH)/2, RT=RV-RH;
  const haus=gruppe(sc,0,0,0);
  box(haus,2*RB,-DY,RT,0xeef2ee,0,DY/2,RM); box(haus,2*RB+.04,.4,RT+.04,KH.MINT,0,-.3,RM); box(haus,2*RB+.04,.25,RT+.04,KH.TUERKIS,0,DY+1.6,RM);
  for(let x=-RB+1.4;x<RB-1;x+=2.4){ box(haus,1.4,1.1,.06,0xffe8a8,x,-2.6,RV+.02); box(haus,1.4,1.1,.06,0xffe8a8,x,-2.6,RH-.02); }
  for(let z=RH+1.4;z<RV-1;z+=2.4) [-1,1].forEach(v=>box(haus,.06,1.1,1.4,0xffe8a8,v*(RB+.02),-2.6,z));
  /* Brüstung rundherum */
  const BR=0xe2ded6, KAPPE=0xb4aebc;
  [RV+.05,RH-.05].forEach(z=>{ box(haus,2*RB+.4,.5,.3,BR,0,.25,z); box(haus,2*RB+.5,.08,.4,KAPPE,0,.54,z); });
  [-1,1].forEach(v=>{ box(haus,.3,.5,RT+.4,BR,v*(RB+.05),.25,RM); box(haus,.4,.08,RT+.5,KAPPE,v*(RB+.05),.54,RM); });
  /* Geländer: Pfosten und zwei Stangen */
  const ecken=[[-RB,RV],[RB,RV],[RB,RH],[-RB,RH]];
  ecken.forEach((a,i)=>{ const b=ecken[(i+1)%4], l=Math.hypot(b[0]-a[0],b[1]-a[1]), n=Math.round(l/2.5);
    const hinten=a[1]===RH&&b[1]===RH;
    for(let j=0;j<n;j++){ const u=j/n; if(!hinten||j===0) walze(haus,.035,.55,KH.METALL,misch(a[0],b[0],u),.85,misch(a[1],b[1],u)); }
    (hinten?[1.12]:[.84,1.12]).forEach(y=>strich(haus,[a[0],y,a[1]],[b[0],y,b[1]],y>1?.045:.025,KH.METALL)); });
  fertig(haus);
  const dachBild=KH.fliesenBild([156,152,162],'#6c6876',4); dachBild.wrapS=dachBild.wrapT=THREE.RepeatWrapping; dachBild.repeat.set(2*RB/4,RT/4);
  const dach=new THREE.Mesh(new THREE.PlaneGeometry(2*RB,RT),new THREE.MeshLambertMaterial({map:dachBild})); dach.rotation.x=-Math.PI/2; dach.position.set(0,.005,RM); sc.add(dach);

  /* ---------- Landeplatz mit großem H und Lichtern ---------- */
  const padBild=bild(512,512,g=>{ g.clearRect(0,0,512,512); g.fillStyle='#4e5a5e'; g.beginPath(); g.arc(256,256,254,0,Math.PI*2); g.fill();
    g.lineWidth=26; g.strokeStyle='#f2c43e'; g.beginPath(); g.arc(256,256,214,0,Math.PI*2); g.stroke();
    g.fillStyle='#ffffff'; g.fillRect(150,120,56,272); g.fillRect(306,120,56,272); g.fillRect(150,228,212,56); });
  const pad=new THREE.Mesh(new THREE.CircleGeometry(3.7,40),new THREE.MeshLambertMaterial({map:padBild,transparent:true})); pad.rotation.x=-Math.PI/2; pad.rotation.z=HD; pad.position.set(HX,.015,HZ); sc.add(pad);
  const NP=14, padLichter=menge(sc,new THREE.SphereGeometry(1,8,6),basis(0xffffff),NP);
  for(let i=0;i<NP;i++){ const a=i/NP*Math.PI*2; setze(padLichter,i,HX+Math.cos(a)*3.95,.07,HZ+Math.sin(a)*3.95,.1,.07,.1); padLichter.setColorAt(i,FARBE.set(0x7aff8a)); }

  /* ---------- Treppenhaus mit leuchtendem Klinikzeichen (Herz), Lüftungskasten, Windsack ---------- */
  const TX=12.5, TZ=-5.3;
  const treppe=gruppe(sc,0,0,0);
  box(treppe,4.4,3.2,3.6,0xf0ece4,TX,1.6,TZ); box(treppe,4.7,.2,3.9,0x6a7480,TX,3.3,TZ); box(treppe,4.42,.3,3.62,KH.MINT,TX,2.75,TZ);
  box(treppe,1.3,2.3,.08,KH.TUERKIS,TX-.9,1.15,TZ+1.81); box(treppe,.9,.9,.1,mat(0x9ad0ee,{emissive:0x284a5a}),TX-.9,1.7,TZ+1.83); box(treppe,.08,.3,.12,KH.METALL,TX-.45,1.1,TZ+1.86);
  box(treppe,1.2,1.0,.08,0xffffff,TX+1.05,1.75,TZ+1.81); box(treppe,1.05,.85,.1,0xffe08a,TX+1.05,1.75,TZ+1.83);
  [-1,1].forEach(v=>walze(treppe,.06,1.2,KH.METALL2,TX+v*.8,3.9,TZ+1.3)); box(treppe,2.1,2.1,.14,0xffffff,TX,4.55,TZ+1.3);
  /* Lüftungskasten */
  box(treppe,1.6,1.1,1.4,0xb8bcc4,15.2,.55,-1.2); for(let i=0;i<5;i++) box(treppe,1.4,.05,.04,0x7a8088,15.2,.25+i*.17,-.49); walze(treppe,.45,.1,0x7a8088,15.2,1.14,-1.2);
  /* Windsack-Mast */
  walze(treppe,.06,4.2,KH.METALL,15.9,2.1,-7.0); ball(treppe,.1,KH.ROT,15.9,4.25,-7.0);
  fertig(treppe);
  const zeichen=new THREE.Mesh(new THREE.PlaneGeometry(1.85,1.85),basis(0xffffff,{map:KH.herzBild(),fog:false})); zeichen.position.set(TX,4.55,TZ+1.38); sc.add(zeichen);
  const zeichenSchein=schein(sc,'rgba(120,230,230,.5)',TX,4.55,TZ+1.6,3.6);
  const windsack=gruppe(sc,15.9,4.05,-7.0); windsack.userData.lebendig=true;
  const sackAchse=gruppe(windsack,0,0,0); sackAchse.rotation.z=-Math.PI/2;
  for(let i=0;i<5;i++) rohr(sackAchse,.3-(i+1)*.035,.3-i*.035,.44,i%2?KH.WEISS:KH.ORANGE,0,.25+i*.44,0,12,true);
  ring(windsack,.3,.03,KH.METALL,.03,0,0).rotation.y=Math.PI/2;
  fertig(windsack);

  /* ---------- Pflanzkübel, Topfblumen, großer Teddy, Rollstuhl mit Teddy ---------- */
  const deko=gruppe(sc,0,0,0);
  [-12.4,-6,6,12.4].forEach((x,i)=>{ box(deko,2.4,.6,.7,KH.HOLZ,x,.3,RV-.75); box(deko,2.5,.06,.8,KH.HOLZ2,x,.62,RV-.75);
    const kb=gruppe(deko,0,.55,0); KH.busch(kb,x-.6,RV-.75,.42); KH.busch(kb,x+.6,RV-.75,.4);
    for(let j=0;j<5;j++) ball(deko,.09,[KH.ROT,KH.GELB,KH.ROSA,KH.LILA][(i+j)%4],x-1+j*.5,1.0+(j%2)*.1,RV-.55); });
  [[-16,-6.6],[-16,7.6],[16,7.6],[8.6,-6.8]].forEach((p,i)=>KH.topfblume(deko,p[0],0,p[1],[KH.ROT,KH.GELB,KH.ROSA,KH.LILA][i],2.2));
  /* Sitzbank */
  box(deko,2.2,.1,.6,KH.HELLHOLZ,-12.6,.5,.2); box(deko,2.2,.5,.1,KH.HELLHOLZ,-12.6,.8,-.08); [-1,1].forEach(v=>box(deko,.1,.5,.55,KH.METALL2,-12.6+v*.95,.25,.2));
  fertig(deko);
  const grosserTeddy=KH.teddy(sc,13.2,0,6.2,-.5,2.3,0xc08850,KH.ROT); ohneSchatten(grosserTeddy);
  const rs=KH.rollstuhl(sc,10.6,5.8,-.35,1,KH.TUERKIS); KH.teddy(rs,0,.56,.1,0,.95,0xe0b070,KH.HELLBLAU); fertig(rs);

  /* ---------- Lichterketten (nur an den Seiten, die Mitte bleibt frei für die Urkunde) ---------- */
  const masten=gruppe(sc,0,0,0);
  const P={ a:[-14.2,4.6,-6.6], b:[-14,4.8,4.4], c:[-7.2,4.3,6.9], d:[7.2,4.3,6.9], e:[14,4.8,4.4], f:[TX-2.2,3.3,TZ+1.8] };
  ['a','b','c','d','e'].forEach(n=>{ const p=P[n]; walze(masten,.08,p[1],KH.HOLZ2,p[0],p[1]/2,p[2]); ball(masten,.15,KH.GOLD,p[0],p[1]+.08,p[2]); walze(masten,.28,.16,KH.DUNKEL,p[0],.08,p[2]); });
  const KETTEN=[[P.a,P.b,.7,15],[P.b,P.c,.6,12],[P.d,P.e,.6,12],[P.e,P.f,.7,13]];
  const birnen=[];
  KETTEN.forEach(c=>{ const a=c[0], b=c[1], punkt=u=>[misch(a[0],b[0],u),misch(a[1],b[1],u)-c[2]*4*u*(1-u),misch(a[2],b[2],u)];
    for(let i=0;i<12;i++) strich(masten,punkt(i/12),punkt((i+1)/12),.014,KH.DUNKEL);
    for(let i=0;i<c[3];i++){ const q=punkt((i+.5)/c[3]); birnen.push([q[0],q[1]-.13,q[2]]); } });
  fertig(masten);
  const lampen=menge(sc,new THREE.SphereGeometry(1,8,6),basis(0xffffff,{fog:false}),birnen.length);
  const LF=[0xffe27a,0xff7a5a,0x8ae0ff,0xa8f07a,0xff9ad0].map(c=>new THREE.Color(c));
  birnen.forEach((p,i)=>{ setze(lampen,i,p[0],p[1],p[2],.11,.14,.11); lampen.setColorAt(i,FARBE.copy(LF[i%5])); });
  const scheine=[P.a,P.b,P.c,P.d,P.e].map(p=>schein(sc,'rgba(255,205,110,.55)',p[0],p[1]-.4,p[2],2.2));

  /* ---------- Rettungshubschrauber auf dem H ---------- */
  const heli=KH.hubschrauber(sc,HX,HZ,HD,{}); heli.g.rotation.order='YXZ'; ohneSchatten(heli.g);
  const scheibe=new THREE.Mesh(new THREE.CircleGeometry(4.45,32),basis(0x2a2a32,{transparent:true,opacity:0,depthWrite:false,side:THREE.DoubleSide}));
  scheibe.rotation.x=-Math.PI/2; scheibe.position.set(.2,3.86,0); heli.g.add(scheibe);
  const blinkRot=schein(heli.g,'rgba(255,70,50,.95)',-.3,3.32,.4,1.8), blinkWeiss=schein(heli.g,'rgba(255,255,255,.95)',-5.25,2.7,0,1.8);
  const heliFleck=fleck(sc,3,1.6,HX,.03,HZ); heliFleck.rotation.z=HD;
  /* weiter Bogen über der Stadt (Ellipse), Start links hinten */
  let heliAlt=heliOrt(0), gier=HD, gierRate=0, rotorW=0;

  /* ---------- Krankenwagen und Autos auf der Straße ---------- */
  const AMB=KH.krankenwagen(sc,-30,SZ+1.5,0,{ gr:1.5 }); AMB.g.position.y=DY; ohneSchatten(AMB.g);
  const ambGlanz=schein(AMB.g,'rgba(90,150,255,.85)',1.9,2.9,0,3.4), ambVorn=schein(AMB.g,'rgba(255,240,200,.8)',3.1,.95,0,2.2);
  const AUTOS=[[20,1,SZ+1.5,0xe8c050],[-20,-1,SZ-1.5,0x5a8ad0],[12,-1,SZ-1.5,0xd06a5a],[44,-1,SZ-1.5,0x6ab08a]];
  const autoKoerper=menge(sc,GEO.box,new THREE.MeshLambertMaterial({color:0xffffff}),AUTOS.length), autoDach=menge(sc,GEO.box,new THREE.MeshLambertMaterial({color:0xffffff}),AUTOS.length);
  AUTOS.forEach((a,i)=>{ autoKoerper.setColorAt(i,FARBE.set(a[3])); autoDach.setColorAt(i,FARBE.set(a[3]).multiplyScalar(.8)); });
  const AUTOV=7, rund=x=>((x+50)%100+100)%100-50; /* Wenden bei x = ±50 hinter den Häuserblöcken */

  /* ---------- Menschen auf dem Dach ---------- */
  const leute=[];
  const dazu=(f,x,z,gr,art,teddy)=>{ ohneSchatten(f.g); fleck(sc,.46*gr,.4*gr,x,.022,z); leute.push({ f, x, z, gr, art, teddy, p:leute.length*1.7 }); };
  const arzt=(x,z,gr,aus,art)=>dazu(KH.arzt(null,sc,x,z,0,Object.assign({ gr, ruhig:true },aus)),x,z,gr,art||'eine');
  const pflege=(x,z,gr,aus,art)=>dazu(KH.pflege(null,sc,x,z,0,Object.assign({ gr, ruhig:true },aus)),x,z,gr,art||'eine');
  const kind=(x,z,gr,aus,art)=>dazu(KH.kind(null,sc,x,z,0,Object.assign({ gr, ruhig:true },aus)),x,z,gr,art||'beide',!!(aus&&aus.teddy));
  arzt(-5.4,.9,1.06,{ haar:0x3a2410 },'eine');
  pflege(-9.4,1.8,1.04,{ farbe:KH.MINT, haar:0xe8c050 },'beide');
  arzt(6.4,.4,1.04,{ rock:true, haar:0xb8601c },'beide');
  pflege(9.6,1.6,1.02,{ farbe:KH.TUERKIS, haut:0xa86a44, haar:0x20140e },'eine');
  pflege(3.6,-1.2,1,{ farbe:KH.MINT, rock:true, haar:0x6a3418, kappe:KH.MINT },'beide');
  arzt(1.3,-.9,1,{ haar:0xb8b8b8, haut:0xd89868 },'eine');
  kind(-3.6,3.7,.78,{ farbe:KH.ROSA, haar:0xe8c050, teddy:true },'eine');
  kind(2.0,3.5,.74,{ farbe:KH.GELB, rock:true, haar:0x20140e, haut:0xa86a44 },'beide');
  kind(4.9,2.7,.76,{ farbe:KH.HELLBLAU, haar:0x8a4a20, teddy:true },'eine');
  kind(-6.9,3.9,.72,{ farbe:KH.ORANGE, rock:true, haar:0x6a3418 },'beide');
  kind(7.9,4.0,.76,{ farbe:KH.GRUEN, haar:0x3a2410, teddy:true },'eine');
  kind(-10.6,4.4,.74,{ farbe:KH.LILA, rock:true, haar:0xd8a040, teddy:true },'eine');

  /* ---------- Urkunde mit Herz, schwebt über dem Dach ---------- */
  const UX=2, UZ=-3, UY=5, UB=5, UH=3.45;
  const blatt=bild(820,570,g=>{ g.fillStyle='#fdf6e0'; g.fillRect(0,0,820,570);
    g.strokeStyle='#c8961e'; g.lineWidth=18; g.strokeRect(20,20,780,530); g.lineWidth=5; g.strokeRect(46,46,728,478);
    [[70,72],[750,72],[70,500],[750,500]].forEach(p=>herz(g,p[0],p[1],22,'#d8506a'));
    g.fillStyle='#1e6a70'; g.textAlign='center'; g.textBaseline='middle'; g.font='700 124px Andika, Arial, sans-serif'; g.fillText('Urkunde',410,144);
    g.fillStyle='#2fa3a8'; [-1,1].forEach(v=>{ g.beginPath(); g.moveTo(410+v*20,390); g.lineTo(410+v*112,498); g.lineTo(410+v*66,492); g.lineTo(410+v*46,526); g.lineTo(410-v*4,420); g.closePath(); g.fill(); });
    g.fillStyle='#2fa3a8'; g.beginPath(); g.arc(410,346,112,0,Math.PI*2); g.fill(); g.lineWidth=12; g.strokeStyle='#e0b030'; g.stroke();
    herz(g,410,352,96,'#ffffff'); herz(g,410,352,44,'#f07a8c');
    g.fillStyle='#b8a47a'; [[96,290],[96,350],[96,410],[564,290],[564,350],[564,410]].forEach(p=>g.fillRect(p[0],p[1],160,9)); });
  const urkunde=gruppe(sc,UX,UY,UZ); urkunde.userData.lebendig=true;
  box(urkunde,UB+.3,UH+.3,.1,KH.GOLD,0,0,-.08);
  [-1,1].forEach(v=>[-1,1].forEach(w=>ball(urkunde,.16,KH.GOLD,v*(UB/2+.12),w*(UH/2+.12),-.04)));
  ohneSchatten(urkunde);
  const seite=new THREE.Mesh(new THREE.PlaneGeometry(UB,UH),basis(0xffffff,{map:blatt,fog:false})); seite.position.z=.01; urkunde.add(seite);
  const glanz=schein(sc,'rgba(255,220,130,.5)',UX,UY,UZ-.5,7);
  const funkel=[[-2.95,1.8],[3,1.5],[-3.1,-.8],[3.05,-1.3],[-1.6,2.1],[1.75,2.08]].map(p=>({ p, s:schein(urkunde,'rgba(255,245,190,.95)',p[0],p[1],.15,.6) }));

  /* ---------- Ballonsträuße an den Masten (angebunden) ---------- */
  const straeusse=['b','c','d','e'].map((n,i)=>{ const p=P[n], g=gruppe(sc,p[0],p[1]+.15,p[2]); g.userData.lebendig=true;
    [[-.38,.7,0],[.36,.82,-.1],[0,1.2,.12]].forEach((q,j)=>{ const c=BUNT[(i*2+j)%BUNT.length]; strich(g,[0,0,0],[q[0],q[1]-.34,q[2]],.01,KH.CREME); ball(g,.3,c,q[0],q[1],q[2],1,1.18,1); kegel(g,.07,.1,c,q[0],q[1]-.37,q[2]); });
    fertig(g); return g; });
  /* steigende Ballons: starten rechts und vorn links, weg von Hubschrauber, Gesichtern und Urkunde, und treiben nach außen */
  const STARTS=[[6.6,-6.6],[9.6,-6.3],[16,-1.8],[15.8,2.6],[-15.6,3.2],[-15.2,6.6],[7.4,-5.2],[16.2,6.2]];
  const NB=24, ballons=menge(sc,new THREE.SphereGeometry(1,12,9),new THREE.MeshLambertMaterial({color:0xffffff,emissive:0x302024}),NB), schnur=menge(sc,GEO.box,basis(0xf4ecd6),NB);
  for(let i=0;i<NB;i++) ballons.setColorAt(i,FARBE.set(BUNT[i%BUNT.length]));
  /* Konfetti: nicht durch die Urkunde und nicht durch den Hubschrauber, auf dem Treppenhaus bleibt es oben liegen */
  const NK=240, konfetti=menge(sc,new THREE.PlaneGeometry(1,1),basis(0xffffff,{side:THREE.DoubleSide}),NK), kd=[];
  for(let i=0;i<NK;i++){ let x=0, z=0;
    for(let v=0;v<12;v++){ x=-13+zufall()*26; z=-6.5+zufall()*13; if(Math.hypot(x-HX,z-HZ)>5.2) break; }
    if(Math.abs(x-UX)<3.4 && z<UZ+.7) z=UZ+.7+zufall()*5.5;
    const unten=(x>TX-2.3 && x<TX+2.3 && z>TZ-1.9 && z<TZ+1.9)?3.42:.035;
    kd.push({ x, z, unten, v:.8+zufall()*.9, ab:zufall()*3.5, p:zufall()*7 }); konfetti.setColorAt(i,FARBE.set(BUNT[i%BUNT.length])); }

  /* ---------- Spielfigur ---------- */
  const u=figur.userData, FS=1.45, FX=-1.2, FZ=2.4;
  figur.position.set(FX,0,FZ); figur.scale.set(FS,FS,FS); sc.add(figur);
  figur.traverse(m=>{ if(m.isMesh) m.castShadow=false; });

  /* ---------- Kamera: Urkunde, Hubschrauber, Menschen und Spielfigur quer und hochkant groß im Bild ---------- */
  const NEIG=.26, CN=Math.cos(NEIG), SN=Math.sin(NEIG), ZIELY=2.4, ZIELZ=-1.2;
  /* [x,y,z]; Punkte mit |x| über 8 zählen nur im breiten Bild */
  const WICHTIG=[[UX-2.85,6.85,UZ],[UX+2.85,6.85,UZ],[HX,4,HZ],[-12.6,1,-6.3],[-5.4,2.6,.9],[-6.9,0,4.4],[FX,0,FZ+.5],[FX,3.5,FZ],
    [2,0,4],[4.9,0,3.2],[7.9,0,4.5],[-9.4,2.5,1.8],[9.6,2.4,1.6],[-10.6,0,4.9],[TX,5.6,TZ+1.3],[13.2,0,6.8]];
  const abstand=(a,tn)=>WICHTIG.filter(p=>a>=1.9||Math.abs(p[0])<=8).reduce((m,p)=>{ const Y=p[1]-ZIELY, Z=p[2]-ZIELZ, naeher=Y*SN+Z*CN, h=Math.abs(Y*CN-Z*SN);
    return Math.max(m,(Math.abs(p[0])+.3)/(.97*tn*a)+naeher,h/(.95*tn)+naeher); },10);

  let t0=null, aAlt=0, dAlt=0;
  const schritt=(zeit,dt)=>{
    if(t0===null) t0=zeit; const t=zeit-t0; dt=dt||.016;
    k.anim.forEach(fn=>fn(t,dt));
    const a=kamera.aspect||1.55, tn=Math.tan((a<1.1?30:25)*Math.PI/180);
    if(a!==aAlt){ aAlt=a; dAlt=abstand(a,tn); }
    const d=dAlt, wippen=Math.sin(t*.22)*.25*weich((t-4)/4);
    kamera.position.set(wippen,ZIELY+d*SN,ZIELZ+d*CN); kamera.lookAt(0,ZIELY,ZIELZ);
    const c=kamera.position;
    sc.fog.near=d+30; sc.fog.far=d+200;
    const fest=weich((t-.6)/1);

    /* Hubschrauber: Rotor läuft an, abheben, steigen, drehen, Bogen über die Stadt */
    rotorW=2+30*weich(t/2.2);
    heli.rotor.rotation.y+=rotorW*dt; heli.heckrotor.rotation.z+=rotorW*1.5*dt;
    scheibe.material.opacity=.16*weich((t-.8)/1.6);
    const hp=heliOrt(t), vx=(hp[0]-heliAlt[0])/dt, vz=(hp[2]-heliAlt[2])/dt, tempo=Math.hypot(vx,vz); heliAlt=hp;
    let dreh=0;
    if(tempo>.4){ dreh=Math.atan2(-vz,vx)-gier; while(dreh>Math.PI) dreh-=Math.PI*2; while(dreh<-Math.PI) dreh+=Math.PI*2; }
    const schwenk=dreh*Math.min(1,dt*2.2); gier+=schwenk; gierRate=misch(gierRate,schwenk/dt,Math.min(1,dt*3));
    heli.g.position.set(hp[0],hp[1],hp[2]); heli.g.rotation.y=gier;
    heli.g.rotation.x=Math.max(-.35,Math.min(.35,-gierRate*.6)); heli.g.rotation.z=-Math.min(.22,tempo*.014)+Math.sin(t*1.3)*.02*weich((t-2.4)/1);
    heli.lichter(true,t); const ub=t%1.2; blinkRot.visible=ub<.15; blinkWeiss.visible=ub>.6&&ub<.7;
    const fg=1-weich((t-2.3)/1.8); heliFleck.visible=fg>.02; heliFleck.scale.set(3*fg+.01,1.6*fg+.01,1);
    for(let i=0;i<NP;i++){ const h=.35+.65*Math.max(0,Math.sin(t*4-i*.9)); padLichter.setColorAt(i,FARBE.setRGB(.48*h,1*h,.54*h)); }
    if(padLichter.instanceColor) padLichter.instanceColor.needsUpdate=true;

    /* Krankenwagen fährt mit Blaulicht, die Autos fahren mit */
    const ax=rund(-30+t*AUTOV);
    AMB.g.position.x=ax; AMB.blaulicht(true,t); AMB.raeder.forEach(w=>{ w.rotation.z=-(ax/1.5)/.45; });
    const bl=2.6+Math.max(0,Math.sin(t*9))*1.8; ambGlanz.scale.set(bl,bl,1);
    AUTOS.forEach((e,i)=>{ const x=rund(e[0]+e[1]*AUTOV*t), r=e[1]>0?0:Math.PI;
      setze(autoKoerper,i,x,DY+.7,e[2],3.6,.95,1.7,0,r,0); setze(autoDach,i,x-e[1]*.3,DY+1.5,e[2],2,.7,1.5,0,r,0); });
    autoKoerper.instanceMatrix.needsUpdate=true; autoDach.instanceMatrix.needsUpdate=true;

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

    /* Kinder, Pflegekräfte, Ärztinnen und Ärzte winken und hüpfen; Kinder mit Teddy halten ihn mit einem Arm */
    leute.forEach((e,i)=>{ const f=e.f, vorn=Math.atan2(c.x-e.x,c.z-e.z);
      f.g.rotation.y=vorn+Math.sin(t*.8+e.p)*.14; f.kopf.rotation.y=Math.sin(t*.9+e.p)*.2;
      const hoch=e.gr<.9?(i%2?.34:.24):.13;
      f.g.position.y=Math.abs(Math.sin(t*(e.gr<.9?4.6:3.6)+e.p))*hoch*fest;
      f.rumpf.rotation.z=Math.sin(t*3+e.p)*.05*fest;
      f.armR.rotation.z=fest*(2.35+Math.sin(t*6.4+e.p)*.42);
      if(e.teddy){ f.armL.rotation.z=-.25; f.armL.rotation.x=-.95; }
      else f.armL.rotation.z=e.art==='beide'?-fest*(2.35+Math.sin(t*6+e.p)*.4):-.08-.12*fest*(1+Math.sin(t*3+e.p)); });

    /* Windsack weht, Klinikzeichen leuchtet, Wolken ziehen */
    windsack.rotation.y=.4+Math.sin(t*.6)*.25; windsack.rotation.z=-.12+Math.sin(t*2.3)*.06;
    const zs=3.4+Math.sin(t*2)*.3; zeichenSchein.scale.set(zs,zs,1);
    wolken.forEach((w,i)=>{ w.s.position.x=w.x+Math.sin(t*.03+i)*8; });

    /* Lichterketten funkeln */
    birnen.forEach((p,i)=>{ lampen.setColorAt(i,FARBE.copy(LF[i%5]).multiplyScalar(.55+fest*(.45+.22*Math.sin(t*5+i*1.9)))); });
    if(lampen.instanceColor) lampen.instanceColor.needsUpdate=true;
    scheine.forEach((s,i)=>{ const g=1.5+fest*(.9+Math.sin(t*3+i)*.25); s.scale.set(g,g,1); });
    festlicht.intensity=fest*(.3+Math.sin(t*3)*.04); himmelslicht.intensity=.8-.05*fest;

    straeusse.forEach((g,i)=>{ g.rotation.z=Math.sin(t*1.4+i*1.7)*.12; g.rotation.x=Math.sin(t*1.1+i)*.06; });
    for(let i=0;i<NB;i++){ const los=1.4+(i%8)*.4+Math.floor(i/8)*2.5, v=t<los?-1:((t-los)%7.5)/7.5, st=STARTS[i%8];
      if(v<0){ setze(ballons,i,0,-50,0,0,0,0); setze(schnur,i,0,-50,0,0,0,0); continue; }
      const g=Math.min(1,v*9)*Math.min(1,(1-v)*8), aussen=st[0]<0?-1:1, x=st[0]+aussen*v*1.6+Math.sin(t*.9+i)*.25*Math.min(1,v*3), y=1.2+v*10, z=st[1];
      setze(ballons,i,x,y,z,.33*g,.4*g,.33*g); setze(schnur,i,x,y-.75*g,z,.014*g,.75*g,.014*g,0,0,Math.sin(t*2+i)*.1); }
    ballons.instanceMatrix.needsUpdate=true; schnur.instanceMatrix.needsUpdate=true;
    kd.forEach((f,i)=>{ const q=t-.8-f.ab;
      if(q<0){ setze(konfetti,i,0,-50,0,0,0,0); return; }
      const weit=8-f.unten, y=8-(q*f.v)%weit, g=Math.min(1,(y-f.unten)*3);
      setze(konfetti,i,f.x+Math.sin(t*1.7+f.p)*.2,y,f.z,.13*g,.085*g,.13*g,t*3+f.p,t*2+f.p,f.p); });
    konfetti.instanceMatrix.needsUpdate=true;
  };
  schritt(0,.016); t0=null; heliAlt=heliOrt(0); gier=HD; gierRate=0;
  return schritt;
};

