document.body.insertAdjacentHTML('beforeend',"<svg width=\"0\" height=\"0\" style=\"position:absolute\" aria-hidden=\"true\">\n<defs>\n<symbol id=\"sym-wkschiff\" viewBox=\"-20 -20 40 40\"><g fill=\"currentColor\"><path d=\"M-19 3Q-10 16 0 16Q10 16 19 3Q10 8 0 8Q-10 8 -19 3ZM-19 3Q-23 -7 -16 -11L-13 -7Q-17 -3 -15 3Z\"/><rect x=\"-1.5\" y=\"-18\" width=\"3\" height=\"25\"/><path d=\"M-12 -15H12L14 3H-14Z\"/></g></symbol>\n<symbol id=\"sym-wkrune\" viewBox=\"-20 -20 40 40\"><path d=\"M-6 -18V18M-6 -18L10 -8M-6 -5L10 5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></symbol>\n<symbol id=\"sym-wkwelle\" viewBox=\"-20 -20 40 40\"><path d=\"M-18 -5Q-12 -13 -6 -5T6 -5T18 -5M-18 8Q-12 0 -6 8T6 8T18 8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4.5\" stroke-linecap=\"round\"/></symbol>\n<symbol id=\"sym-wkmoewe\" viewBox=\"-20 -20 40 40\"><path fill=\"currentColor\" d=\"M-19 -3Q-10 -15 0 1Q10 -15 19 -3Q10 -7 0 11Q-10 -7 -19 -3Z\"/></symbol>\n<symbol id=\"sym-wksonne\" viewBox=\"-20 -20 40 40\"><path fill=\"currentColor\" d=\"M-18 8A18 18 0 0 1 18 8Z\"/><path d=\"M0 -6V-18M-12 -1L-18 -10M12 -1L18 -10M-18 14H18\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3.5\" stroke-linecap=\"round\"/></symbol>\n</defs>\n</svg>");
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
const holz='#8a5a30',dk='#3a2410',gold='#f2c14e',ei='#6a6e78',ed='#2a2c32',rot='#b8402a',stein='#8a8a84',sd='#3a3a36',fell='#c8a070',ws='#f4f0e6';
const RU=['M0 -10V10M0 -10l7 5M0 -3l7 5','M-4 10V-10l8 5V10','M-3 -10V10M-3 -5l6 5l-6 5','M-4 10V-10l7 4l-7 4l7 8','M0 10V-10M0 -2l-6 -7M0 -2l6 -7','M0 10V-10M-6 -4L0 -10L6 -4','M-5 -10V10M5 -10V10M-5 -6L5 6','M0 -10V10M-5 -4L5 4'];
const rn=(x,y,k,s,c,w)=>`<path d="${RU[k%8]}" transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const mw=(x,y,s,c)=>L(`M${x-14*s} ${y}q${7*s} ${-9*s} ${14*s} 0q${7*s} ${-9*s} ${14*s} 0`,c||'#3a3a48',2.5);
const dboot=(x,y,s)=>{let sg='';for(let i=1;i<6;i+=2){const a=-90+i*30,b=-100+i*33.3;sg+=P(`M${a} -210H${a+30}L${b+33.3} -70H${b}Z`,rot);}let o='';for(let i=-4;i<5;i++)o+=`M${i*38} -26l-16 52`;return`<g transform="translate(${x} ${y}) scale(${s} ${Math.abs(s)})">${L(o,fell,5)}${L('M0 -30V-226',dk,8)}${P('M-90 -210H90L100 -70H-100Z',ws,'#8a6a3a',3)}${sg}${L('M-104 -212H104',dk,6)}${P('M-214 -80Q-150 30 0 30Q150 30 214 -80Q120 -30 0 -30Q-120 -30 -214 -80Z',holz,dk,4)}${L('M-190 -50Q0 22 190 -50M-160 -30Q0 26 160 -30','#6a4020',3)}${L('M-212 -78Q-246 -130 -222 -160Q-206 -176 -188 -160',holz,12)}${C(-210,-158,3,gold)}${L('M212 -78Q246 -120 226 -150Q210 -164 198 -146',holz,12)}</g>`;};
const birke=(x,h)=>E(x,470-h,46,70,'#14302a')+R(x-6,470-h,12,h,'#e8e4dc')+L(`M${x-6} ${490-h}h6M${x} ${530-h}h6M${x-6} ${570-h}h5`,'#2a2a2a',3);
const defs=(b1,b2,l)=>`<defs>
 <linearGradient id="boden" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${b1}"/><stop offset="1" stop-color="${b2}"/></linearGradient>
 <radialGradient id="licht"><stop offset="0" stop-color="${l}" stop-opacity=".5"/><stop offset="1" stop-color="${l}" stop-opacity="0"/></radialGradient>
 <radialGradient id="vig" cx=".5" cy=".45" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".6"/></radialGradient>
</defs>`;
const verl=(id,a,b,c)=>`<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/>${c?`<stop offset=".55" stop-color="${b}"/><stop offset="1" stop-color="${c}"/>`:`<stop offset="1" stop-color="${b}"/>`}</linearGradient>`;
function boden(m){let d='';const g='<polygon points="0,470 1600,470 1600,780 0,780" fill="url(#boden)"/>';
if(m==0){const r=[470,500,535,575,620,670,725,780];for(let k=1;k<7;k++)d+=`M0 ${r[k]}H1600`;for(let k=0;k<7;k++)for(let x=(k%2)*70;x<1600;x+=150+k*15)d+=`M${x} ${r[k]}V${r[k+1]}`;return g+L(d,'rgba(40,20,5,.45)',3)+R(0,466,1600,8,'#5a3a1c');}
if(m==1){for(let k=0;k<80;k++){const x=(k*137+20)%1600,y=490+(k*53)%280;d+=`M${x} ${y}l${14+k%3*6} ${-3+k%5}`;}let f='';for(let k=0;k<10;k++)f+=E((k*233+120)%1600,520+(k*61)%220,70,10,'rgba(30,15,5,.25)');return g+f+L(d,'#c8a050',2);}
if(m==2){for(let k=0;k<70;k++)d+=C((k*149+30)%1600,490+(k*47)%285,2+k%3,k%9?'#141010':'#ff8a3a');return g+d;}
if(m==3){for(let k=0;k<70;k++){const x=(k*137+20)%1600,y=490+(k*53)%280;d+=`M${x} ${y}l-5 -12M${x} ${y}l2 -14M${x} ${y}l7 -10`;}let f='';for(let k=0;k<30;k++)f+=C((k*211+60)%1600,500+(k*79)%260,2.5,'rgba(180,255,220,.6)');return g+L(d,'#2a5a3a',3)+f;}
for(let k=0;k<50;k++)d+=E((k*181+50)%1600,500+(k*59)%270,4+k%3*2,3+k%2,['#e8d0b0','#fff4e8','#b8a080'][k%3]);return g+R(0,470,1600,14,'#e8f4f8')+L('M0 486Q100 478 200 486T400 486T600 486T800 486T1000 486T1200 486T1400 486T1600 486','#fff',4)+d;}
const netz=()=>{let d='';for(let i=0;i<7;i++)d+=`M${-66+i*22} -44V52`;for(let j=0;j<5;j++)d+=`M-76 ${-34+j*22}Q0 ${-22+j*22} 76 ${-34+j*22}`;return`${L('M-80 -64V64M80 -64V64',holz,8)}${L('M-82 -46Q0 -30 82 -46',dk,4)}${L(d,'#d8c8a0',2)}${[-60,-20,20,60].map((x,k)=>E(x,-40,8,6,k%2?'#e8503a':gold,dk,1.5)).join('')}${P('M-20 20Q0 6 20 20Q0 34 -20 20ZM20 20L32 10V30Z','#8ab0c8','#3a5a7a',2)}`;};
const moewe=()=>`${R(-10,0,20,90,'#6a4020',dk,3)}${E(0,0,16,5,'#5a3418')}${L('M-6 -6V2M6 -6V2',gold,3)}${P('M-30 -14L-48 -24L-44 -10Z','#9aa2ac')}${E(-2,-18,30,15,ws,'#6a6a70',2)}${P('M-26 -22Q-4 -36 22 -20Q0 -12 -26 -22Z','#9aa2ac','#6a6a70',1.5)}${C(22,-34,11,ws,'#6a6a70',2)}${P('M32 -35L46 -31L32 -27Z',gold)}${C(25,-37,2,'#222')}`;
const boot=()=>`${sch(120)}${L('M0 -44V-190',dk,6)}${P('M4 -184L64 -148L4 -84Z',ws,'#8a8070',2)}${L('M4 -150L50 -144',rot,6)}${P('M-124 -66Q-100 0 0 0Q100 0 124 -66Q60 -44 0 -44Q-60 -44 -124 -66Z',holz,dk,4)}${L('M-110 -40Q0 -8 110 -40M-96 -22Q0 6 96 -22','#6a4020',3)}${L('M-80 -50L-130 -6',fell,5)}${R(-70,-74,40,24,'#7a5a3a',dk,2)}${P('M-64 -78Q-50 -88 -40 -78Q-50 -70 -64 -78Z','#8ab0c8')}${C(118,-70,5,gold)}`;
const fass=()=>`${sch(44)}${P('M-40 0Q-48 -55 -40 -110H40Q48 -55 40 0Z','#9a6a3a',dk,4)}${L('M-44 -24H44M-46 -86H46',ei,5)}${L('M-16 -108V-2M16 -108V-2','#6a4020',2)}${E(0,-110,40,8,'#b88a50',dk,3)}${[-20,0,20].map(x=>P(`M${x-6} -112L${x} -132L${x+6} -112Z`,'#a8c0d0','#4a6a80',1.5)+P(`M${x-7} -134L${x} -128L${x+7} -134Z`,'#a8c0d0')).join('')}`;
const reuse=()=>`${sch(72)}${P('M-70 -40Q-70 -82 -40 -86L70 -62Q84 -40 70 -18L-40 0Q-70 -2 -70 -40Z','#c8a060','#6a4a20',3)}${L('M-40 -86Q-30 -42 -40 0M0 -78Q10 -40 0 -8M40 -70Q48 -40 40 -14M-60 -40H76','#8a6a30',3)}${E(-70,-42,12,38,'#5a3a18','#6a4a20',3)}${L('M70 -62L92 -76M70 -18L92 -6',fell,3)}`;
const htafel=()=>`${L('M-60 -60L0 -84L60 -60',dk,3)}${R(-86,-60,172,120,'#c89a60',dk,4)}${L('M0 -54V54M-80 0H80','#6a4020',3)}${P('M-66 -40Q-56 -50 -40 -44Q-24 -50 -16 -38L-22 -12Q-40 -6 -60 -12Z','#8a5a38','#4a2a10',2)}${C(40,-26,15,'#e8902a','#8a4a10',2)}${C(36,-30,5,'#ffd080')}${C(-40,28,18,'#d8dce4','#6a6e78',3)}${C(-40,28,8,'none','#6a6e78',2)}${P('M28 46L22 14Q40 4 58 14L52 46Z','#b8683a','#5a2a10',2)}${R(30,8,20,6,'#b8683a')}`;
const taurolle=()=>`${sch(54)}${E(0,-12,54,16,'#c8a060','#6a4a20',4)}${E(0,-26,44,13,'#d0aa68','#6a4a20',4)}${E(0,-38,32,10,'#c8a060','#6a4a20',4)}${E(0,-46,14,5,'#6a4a20')}${L('M50 -8Q84 0 74 14',fell,6)}`;
const hkiste=()=>`${sch(70)}${R(-60,-70,120,70,'#7a4a24',dk,4)}${P('M-64 -70Q0 -104 64 -70Z',holz,dk,4)}${L('M-30 -88V0M30 -88V0',ei,6)}${R(-9,-60,18,16,gold,'#8a6a10',2)}${E(74,-14,14,14,'#3a6ab0','#1a3a6a',2)}${L('M60 -24H88',gold,3)}`;
const schilde=()=>[[-60,'#3a6ab0',0],[0,rot,1],[60,'#e8c050',2]].map(([x,c,k])=>C(x,0,32,c,dk,4)+[L(`M${x-32} 0H${x+32}M${x} -32V32`,ws,5),L(`M${x} 0m-22 0a22 22 0 1 1 22 22a12 12 0 1 1 -12 -12`,ws,4),C(x,0,22,'none',ws,4)+C(x,0,13,'none',dk,3)][k]+C(x,0,8,gold,dk,2)).join('');
const teppich=()=>`${L('M-82 -72H82',holz,7)}${R(-70,-70,140,140,'#a83a2a','#5a1a10',3)}${R(-62,-62,124,124,'none',gold,3)}${C(30,-28,14,gold)}${P('M-46 12Q-20 30 20 30Q40 30 50 12Q20 20 -46 12Z',holz)}${L('M-6 22V-30',dk,3)}${P('M-24 -26H12L14 6H-26Z',ws)}${L('M-56 46Q-44 38 -32 46T-8 46T16 46T40 46T56 46','#7ab8e0',4)}${L('M-60 70v12M-40 70v12M-20 70v12M0 70v12M20 70v12M40 70v12M60 70v12',gold,3)}`;
const webstuhl=()=>{let w='';for(let i=0;i<9;i++)w+=`M${-40+i*10} -146V-42`;return`${sch(70)}${L('M-62 0L-50 -224M62 0L50 -224',holz,8)}${L('M-64 -216H64',dk,8)}${[0,1,2,3,4].map(k=>R(-46,-208+k*12,92,12,['#c83a2a','#e8c050','#3a6ab0','#e8c050','#c83a2a'][k])).join('')}${L(w,'#e8dcc0',2)}${L('M-52 -86H52',dk,4)}${[...Array(9)].map((_,i)=>E(-40+i*10,-34,5,7,stein,sd,1.5)).join('')}`;};
const fellbank=()=>`${sch(90)}${L('M-76 0V-40M76 0V-40',dk,8)}${R(-90,-50,180,14,holz,dk,3)}${P('M-72 -50Q-62 -80 -20 -74Q20 -84 62 -72Q78 -62 72 -48Z',fell,'#7a5a30',3)}${L('M-50 -64l6 -6M-20 -70l6 -6M14 -72l6 -6M44 -66l6 -6','#7a5a30',3)}${P('M60 -50Q80 -40 76 -20L64 -22Q66 -36 52 -44Z',fell,'#7a5a30',2)}`;
const feuer=()=>`${C(0,-40,120,'url(#licht)')}${L('M-60 0L0 -156L60 0',dk,5)}${L('M0 -156V-98',ei,3)}${P('M-30 -98Q-34 -62 0 -58Q34 -62 30 -98Z','#3a3a40','#111',3)}${L('M-12 -110q-8 -14 0 -26M12 -110q-8 -14 0 -26','rgba(255,255,255,.6)',3)}${P('M-40 -8Q-30 -40 -14 -46Q-10 -30 0 -54Q10 -34 16 -46Q34 -36 40 -8Z','#ff7a20')}${P('M-22 -8Q-14 -26 0 -34Q14 -26 22 -8Z','#ffd060')}${[-70,-42,-14,14,42,70].map((x,k)=>E(x,-4+(k%2)*3,16,10,k%2?stein:'#7a7a74',sd,2)).join('')}`;
const jahreskreis=()=>`${L('M0 -62V-80',dk,4)}${C(0,0,62,'#c89a60',dk,5)}${L('M0 -58V58M-58 0H58','#6a4020',3)}${C(0,0,16,gold,dk,2)}${C(-30,-30,9,gold)}${L('M-30 -44V-16M-44 -30H-16',gold,2)}${L('M30 -42V-18M20 -36L40 -24M20 -24L40 -36','#5aa0d8',3)}${P('M-42 36Q-30 14 -18 26Q-26 42 -42 36Z','#6a9a3a')}${[0,72,144,216,288].map(a=>C(30+9*Math.sin(a*Math.PI/180),30-9*Math.cos(a*Math.PI/180),5,'#e85a8a')).join('')}${C(30,30,4,gold)}`;
const kruege=()=>`${sch(80)}${[[-46,1,'#b8683a'],[4,1.25,'#a8582a'],[52,.9,'#c07848']].map(([x,s,c])=>P(`M${x-16*s} 0Q${x-34*s} ${-40*s} ${x-14*s} ${-70*s}H${x+14*s}Q${x+34*s} ${-40*s} ${x+16*s} 0Z`,c,'#5a2a10',3)+E(x,-70*s,16*s,5*s,'#e8dcc0','#5a2a10',2)+L(`M${x-18*s} ${-40*s}H${x+18*s}`,'#5a2a10',2)).join('')}`;
const muehle=()=>`${sch(70)}${R(-50,-40,100,40,holz,dk,3)}${R(-42,-64,84,22,stein,sd,3)}${E(0,-64,42,9,'#9a9a94',sd,3)}${C(0,-64,6,sd)}${L('M24 -66L28 -100',dk,6)}${P('M58 0Q50 -36 66 -46Q80 -40 84 -46Q96 -30 88 0Z','#e8dcc0','#8a7a60',2)}${L('M64 -40l8 6l8 -6','#8a7a60',2)}`;
const werkbrett=()=>`${R(-86,-58,172,116,'#7a5030',dk,4)}${L('M-62 -40L-40 34M-40 -40L-62 34',ei,6)}${C(-51,-4,4,ed)}${R(-6,-36,8,70,holz)}${R(-20,-46,36,18,ei,ed,2)}${R(46,-40,10,56,'#a8aeb8',ed,1.5)}${R(46,16,10,22,holz)}${C(-51,-50,3,dk)}${C(-2,-52,3,dk)}${C(51,-48,3,dk)}`;
const schmuck=()=>`${R(-80,-56,160,112,'#2a3a5a','#141c30',4)}${[-48,-8].map(x=>E(x,-14,18,24,gold,'#8a6a10',3)+E(x,-14,9,13,'none','#8a6a10',2)+C(x,-14,3,'#c8402a')).join('')}${C(44,-24,14,'none','#d8dce4',5)}${L('M-60 30Q0 56 60 30','#8a6a10',2)}${[-48,-30,-12,6,24,42].map((x,k)=>C(x,36+Math.abs(x)*-.1+(k%2?6:0)*0,6,['#e8902a','#3a8ad0','#40a060'][k%3])).join('')}`;
const esse=()=>`${C(0,-110,130,'url(#licht)')}${sch(100)}${P('M-70 -150L-30 -250H30L70 -150Z','#5a4a40',sd,4)}${R(-90,-100,180,100,stein,sd,4)}${L('M-90 -66H90M-90 -34H90M-40 -100V-66M30 -100V-66M-10 -66V-34M60 -66V-34M-60 -34V0M20 -34V0','#5a5a56',3)}${R(-80,-112,160,14,'#3a2a20',sd,3)}${E(0,-114,68,10,'#ff7a20')}${E(0,-116,38,6,'#ffd060')}${P('M90 -70L150 -96Q160 -70 150 -44Z','#8a5a30',dk,3)}${L('M98 -66L148 -92M98 -60L150 -60M98 -54L148 -48','#5a3418',2)}${L('M150 -70H170',dk,6)}`;
const amboss=()=>`${sch(52)}${R(-40,-70,80,70,'#7a5030',dk,4)}${E(0,-70,40,7,'#a07040',dk,2)}${L('M-24 -50V-10M10 -56V-16','#5a3418',2)}${P('M-26 -72L-20 -86H-50Q-62 -96 -42 -104H52V-86H22L28 -72Z',ei,ed,3)}${R(-8,-112,30,7,'#ff8a3a')}${C(7,-108,14,'url(#licht)')}`;
const trog=()=>`${sch(84)}${P('M-80 -60L-70 0H70L80 -60Z',holz,dk,4)}${L('M-76 -30H76',dk,3)}${E(0,-60,76,8,'#5a9ac8','#2a5a7a',2)}${L('M-30 -72q-10 -14 0 -28M0 -72q-10 -14 0 -28M30 -72q-10 -14 0 -28','rgba(255,255,255,.55)',4)}`;
const mtafel=()=>`${R(-82,-60,164,120,'#c8a878','#5a3a1c',4)}${R(-64,-46,52,40,'#8a8e98',ed,2)}${R(12,-46,52,40,'#c87a3a','#6a3a10',2)}${R(-64,8,52,40,'#d8dce4','#6a6e78',2)}${R(12,8,52,40,gold,'#8a6a10',2)}${L('M-56 -38l14 0M20 -38l14 0M-56 16l14 0M20 16l14 0','rgba(255,255,255,.7)',3)}`;
const kohle=()=>`${sch(56)}${P('M-50 0L-58 -60H58L50 0Z','#a07a40','#5a3a1c',3)}${L('M-56 -40H56M-53 -20H53M-30 -60L-26 0M0 -60V0M30 -60L26 0','#7a5a28',2)}${[...Array(14)].map((_,k)=>C(-46+(k%7)*15,-64-(k>6?12:0)+(k%3)*2,8,k%4?'#1a1a1a':'#3a3434')).join('')}`;
const waage=()=>`${sch(40)}${R(-30,-8,60,8,dk)}${L('M0 -4V-124',dk,5)}${L('M-62 -118H62',gold,4)}${C(0,-122,5,gold)}${L('M-62 -118L-80 -64M-62 -118L-44 -64M62 -118L44 -70M62 -118L80 -70','#8a6a10',1.5)}${P('M-84 -64Q-62 -48 -40 -64Z',gold,'#8a6a10',2)}${P('M40 -70Q62 -54 84 -70Z',gold,'#8a6a10',2)}${R(-70,-74,10,10,ei)}${R(-56,-72,8,8,ei)}${C(62,-76,7,'#d8dce4','#6a6e78',2)}`;
const eule=()=>`${L('M-80 40H80',dk,8)}${P('M-22 -36L-26 -54L-10 -40ZM22 -36L26 -54L10 -40Z','#6a4a30')}${E(0,0,30,40,'#8a6a4a','#3a2a1a',3)}${E(0,12,18,22,'#c8a878')}${L('M-8 4l4 4l4 -4l4 4M-8 16l4 4l4 -4l4 4','#8a6a4a',2)}${C(-12,-16,11,'#f4e8c8','#3a2a1a',2)}${C(12,-16,11,'#f4e8c8','#3a2a1a',2)}${C(-12,-16,5,'#1a1a1a')}${C(12,-16,5,'#1a1a1a')}${P('M-4 -6L0 2L4 -6Z',gold)}${L('M-8 38v6M8 38v6',gold,3)}`;
const mond=()=>`${C(0,0,90,'url(#licht)')}${C(0,0,46,'#f4f0d0')}${C(-14,-12,9,'#e2dcb0')}${C(16,8,12,'#e2dcb0')}${C(-6,22,6,'#e2dcb0')}`;
const runenstein=()=>`${sch(90)}${P('M-70 0L-82 -150Q-72 -250 0 -262Q68 -250 78 -150L70 0Z',stein,sd,5)}${P('M-60 -20Q-40 -60 -64 -120','none','#9a9a94',6)}${L('M-46 -14Q-62 -150 0 -224Q58 -150 44 -14',rot,12)}${[[0,-196,0],[-14,-160,3],[14,-130,5],[-12,-100,2],[10,-70,7],[-6,-40,1]].map(([x,y,k])=>rn(x,y,k,1.3,'#2a2a28',3)).join('')}${E(-50,-6,24,8,'#3a6a3a')}${E(54,-4,20,7,'#3a6a3a')}`;
const rentier=()=>`${sch(70)}${L('M-40 -60V0M-20 -60V-2M30 -60V0M48 -60V-2','#6a4a30',7)}${E(0,-80,62,28,'#8a6a4a','#3a2a1a',3)}${E(-30,-74,22,16,'#e8dcc0')}${P('M-46 -96L-70 -140L-54 -146L-34 -100Z','#8a6a4a','#3a2a1a',3)}${E(-74,-146,20,11,'#8a6a4a','#3a2a1a',3)}${C(-92,-146,4,'#2a1a1a')}${C(-74,-150,2.5,'#111')}${L('M-66 -156L-56 -196M-60 -176L-44 -184M-58 -192L-40 -204M-76 -156L-92 -192M-86 -176L-104 -180M-90 -190L-104 -206','#d8c8a0',4)}${L('M60 -88l10 -6','#e8dcc0',6)}`;
const beutel=()=>`${sch(60)}${P('M-30 0Q-48 -40 -20 -60H20Q48 -40 30 0Z','#8a5a30',dk,3)}${L('M-22 -58Q0 -48 22 -58',gold,4)}${P('M-20 -60L-28 -76M20 -60L28 -76','none',dk,3)}${[[44,-8,0],[64,-4,2],[-50,-6,4]].map(([x,y,k])=>E(x,y,13,9,'#c8c4ba',sd,2)+rn(x,y,k,.6,rot,3)).join('')}`;
const rtafel=()=>`${L('M-110 -78H110','#2a3a2a',8)}${L('M-60 -78V-50M60 -78V-50','#c8a060',3)}${R(-90,-50,180,100,'#a07a4a',dk,4)}${[0,1,2,3,4,5,6,7].map(k=>rn(-70+k*20,-22,k,1.1,'#2a1a0a',3)+rn(-70+k*20,22,7-k,1.1,'#2a1a0a',3)).join('')}${L('M-80 0H80','#6a4a2a',2)}`;
const sternplatte=()=>`${sch(84)}${P('M-80 0L-70 -32H70L80 0Z','#5a5a62',sd,3)}${R(-80,-2,160,8,'#44444a')}${L('M-50 -14L-30 -22L-6 -18L14 -24L30 -12L56 -16L48 -26','#d8e8ff',1.5)}${[[-50,-14],[-30,-22],[-6,-18],[14,-24],[30,-12],[56,-16],[48,-26]].map(([x,y])=>C(x,y,3,'#fff6c0')).join('')}`;
const steinkreis=()=>`${sch(90)}${[5,6,7,4,0,3,1,2].map(k=>{const a=k*Math.PI/4;return P(`M${Math.cos(a)*70-10} ${Math.sin(a)*16-2}V${Math.sin(a)*16-30-k%3*8}Q${Math.cos(a)*70} ${Math.sin(a)*16-40-k%3*8} ${Math.cos(a)*70+10} ${Math.sin(a)*16-30-k%3*8}V${Math.sin(a)*16-2}Z`,k%2?stein:'#9a9a90',sd,2);}).join('')}${L('M-20 -2l-4 -10M0 0l2 -12M20 -2l6 -10','#3a7a4a',3)}`;
const fahne=()=>`${L('M0 -76V90',dk,6)}${P('M4 -70H66Q66 -30 4 -20Z',gold,'#8a6a10',3)}${C(24,-52,4,'#8a6a10')}${C(44,-52,4,'#8a6a10')}${L('M20 -26l-2 12M36 -32l-2 12M52 -42l-2 12','#8a6a10',3)}${L('M6 -70Q10 -94 30 -90Q40 -84 34 -76',gold,5)}`;
const schwarm=()=>[[-60,-20,2.4],[0,-44,2.8],[58,-10,2.2],[22,26,2],[-38,32,1.8]].map(([x,y,s])=>L(`M${x-14*s} ${y}q${7*s} ${-9*s} ${14*s} 0q${7*s} ${-9*s} ${14*s} 0`,'#fff',8)+mw(x,y,s)).join('');
const ruder=()=>`${sch(100)}${R(-70,-14,20,14,'#6a4020')}${R(50,-14,20,14,'#6a4020')}${[0,1,2,3].map(k=>L(`M-100 ${-18-k*14}L70 ${-24-k*14}`,fell,7)+P(`M68 ${-32-k*14}L106 ${-34-k*14}Q112 ${-24-k*14} 106 ${-16-k*14}L68 ${-18-k*14}Z`,'#a07040',dk,2)).join('')}`;
const proviant=()=>`${sch(64)}${P('M-60 -50Q-56 0 0 0Q56 0 60 -50Z','#c8a060','#6a4a20',3)}${L('M-56 -30Q0 -14 56 -30M-40 -50V-6M0 -50V0M40 -50V-6','#8a6a30',2)}${E(-26,-56,26,12,'#c8884a','#7a4a20',2)}${L('M-40 -60l6 -4M-26 -62l6 -4M-12 -60l6 -4','#7a4a20',2)}${C(18,-56,10,'#d0302a')}${C(38,-54,9,'#e04a2a')}${P('M46 -70Q72 -78 82 -60Q70 -44 46 -50Z','#a8c0d0','#4a6a80',2)}`;
const sonnenstein=()=>`${sch(50)}${C(0,-56,46,'url(#licht)')}${R(-40,-40,80,40,'#7a4a24',dk,3)}${P('M-40 -40L-34 -70H34L40 -40Z','#5a3418',dk,2)}${R(-30,-40,60,8,'#c83a2a')}${P('M-14 -50L0 -76L14 -50L0 -40Z','rgba(220,240,255,.9)','#6a8ab8',2)}${L('M0 -88V-96M-18 -78l-6 -6M18 -78l6 -6','#fff6c0',3)}`;
const seekarte=()=>`${R(-88,-62,176,124,'#f0e0b8','#8a6a3a',4)}${R(-78,-52,156,104,'#a8d0e8')}${P('M30 52L24 10L40 -20L50 -52H78V52Z','#7aa860','#4a6a30',2)}${E(-50,-22,22,12,'#7aa860','#4a6a30',2)}${C(-6,-36,5,'#7aa860')}<path d="M30 14Q0 0 -6 -30Q-20 -30 -40 -16" fill="none" stroke="#c8402a" stroke-width="3" stroke-dasharray="6 6"/>${U('wkschiff',-24,16,30,'#5a3418')}${L('M-62 36V14M-73 25H-51','#5a3418',2)}`;
const anker=()=>`${sch(54)}${L('M0 -138V-10',ei,8)}${L('M-44 -36Q0 12 44 -36',ei,8)}${P('M-52 -44L-40 -30L-56 -26Z',ei)}${P('M52 -44L40 -30L56 -26Z',ei)}${C(0,-150,12,'none',ei,6)}${L('M-26 -118H26',holz,9)}${L('M10 -150Q40 -120 30 -80Q24 -40 60 -10',fell,4)}`;
const muscheln=()=>`${sch(70)}${E(0,-10,66,14,'#e8d4a8')}${[[-40,-16,'#f4d8c8'],[-6,-24,'#fff0e0'],[30,-14,'#f0c0a8']].map(([x,y,c])=>P(`M${x-18} ${y}Q${x} ${y-34} ${x+18} ${y}Z`,c,'#a07a5a',2)+L(`M${x} ${y}V${y-22}M${x} ${y}L${x-10} ${y-18}M${x} ${y}L${x+10} ${y-18}`,'#a07a5a',1.5)).join('')}${C(56,-16,10,'#c8a87a','#7a5a3a',2)}${L('M56 -16m-5 0a5 5 0 1 1 5 5','#7a5a3a',2)}`;
const sPl=(n,y)=>{let d='';const x0=500-(n-1)*11;for(let k=0;k<n;k++)d+=`<circle cx="${x0+k*22}" cy="${y}" r="8" fill="#1a2a3a" stroke="#f2c14e" stroke-width="2"/>`;return`<rect x="${500-n*11-12}" y="${y-18}" width="${n*22+24}" height="36" rx="6" fill="#1a2a3a" stroke="#f2c14e" stroke-width="2"/>${d}`;};
const TSTIL=`<style>.tuer .tb{transition:transform 1.8s ease-in-out,opacity 1.8s ease-in-out}.tuer.offen .pl{opacity:0}.tuer.offen #wkh1,.tuer.offen #wkh2,.tuer.offen #wkd{transform:scaleX(.14)}.tuer.offen #wks{transform:translateX(184px)}.tuer.offen #wkt1{transform:translateX(-94px)}.tuer.offen #wkt2{transform:translateX(94px)}.tuer.offen #wkg{opacity:1}.tuer.offen #wkp{transform:scaleY(.07)}.tuer.offen #wkr{opacity:0}</style>`;
function tuerHafen(n){
const fl=x=>{let s='';for(let k=0;k<5;k++)s+=P(`M${x+k*18} 470V206L${x+k*18+9} 190L${x+k*18+18} 206V470Z`,k%2?'#9a6a3a':holz,dk,2);return s+L(`M${x+4} 250H${x+86}M${x+4} 420H${x+86}`,dk,8);};
return`${R(410,170,180,300,'#cfe2ee')}${P('M410 330Q470 300 590 320V470H410Z','#7aa860')}${P('M486 470L500 340L514 470Z','#c8b088')}${R(430,286,56,44,holz,dk,2)}${P('M420 290L458 252L496 290Z','#5a8a3a')}${R(522,294,52,36,'#9a6a3a',dk,2)}${P('M514 298L548 266L582 298Z','#6a9a40')}${R(370,150,40,320,'#7a4a24',dk,4)}${R(590,150,40,320,'#7a4a24',dk,4)}${P('M370 150L390 124L410 150Z','#7a4a24',dk,3)}${P('M590 150L610 124L630 150Z','#7a4a24',dk,3)}${R(360,150,280,26,'#6a4020',dk,4)}${C(500,116,28,'#6a4020',dk,3)}${U('wkschiff',478,94,44,gold)}
   <g id="wkh1" class="tb" style="transform-origin:410px 330px">${fl(410)}</g>
   <g id="wkh2" class="tb" style="transform-origin:590px 330px">${fl(500)}</g>
   <g class="tb pl">${sPl(n,340)}</g>`;
}
function tuerDrache(n){
let b='';for(let k=1;k<6;k++)b+=`M${410+k*30} 190V470`;
return`${R(380,160,240,310,'#5a3418',dk,5)}${R(410,190,180,280,'#2a140a')}${C(500,400,150,'url(#licht)')}${E(500,440,60,16,'#ff8a3a')}${E(500,440,30,8,'#ffd060')}${R(366,150,268,30,'#7a4a24',dk,4)}${L('M384 165Q404 155 424 165T464 165T504 165T544 165T584 165T616 165',gold,3)}${L('M378 160Q350 120 384 96Q414 80 424 104Q426 118 410 120',holz,12)}${L('M622 160Q650 120 616 96Q586 80 576 104Q574 118 590 120',holz,12)}${C(398,102,4,gold)}${C(602,102,4,gold)}${P('M424 104L442 98L428 112Z',holz)}${P('M576 104L558 98L572 112Z',holz)}
   <g id="wkd" class="tb" style="transform-origin:410px 330px">${R(410,190,180,280,'#8a5a2c',dk,4)}${L(b,'#5a3418',3)}${L('M410 300H520Q540 300 540 286M410 430H520Q540 430 540 444',ed,7)}${L('M468 272Q474 222 508 222Q530 224 528 246Q520 240 512 246',gold,5)}${C(506,234,3,gold)}${C(566,370,14,'none',ed,5)}${C(566,356,4,ed)}</g>
   <g class="tb pl">${sPl(n,350)}</g>`;
}
function tuerTor(n){
return`${R(380,160,240,310,'#5a4a40',sd,5)}${R(410,190,180,280,'#0e1830')}${[[430,210],[470,240],[560,220],[530,262],[450,282]].map(([x,y])=>C(x,y,2.5,'#fff6c8')).join('')}${L('M410 250Q470 220 520 250T590 240','rgba(90,255,170,.5)',14)}${P('M410 470V380Q500 330 590 380V470Z','#16302a')}${P('M486 400L490 344Q500 334 510 344L514 400Z',stein,sd,2)}${R(392,172,216,14,ei,ed,2)}${R(600,160,12,310,'#4a3e34')}
   <g id="wks" class="tb">${R(410,190,180,280,'#6a4426',dk,4)}${L('M440 190V470M470 190V470M500 190V470M530 190V470M560 190V470','#4a2c14',3)}${L('M410 240H590M410 420H590',ed,8)}${L('M420 410L580 250',ed,7)}${C(430,186,7,ed)}${C(570,186,7,ed)}${R(420,310,10,40,ed)}</g>
   <g class="tb pl">${sPl(n,330)}</g>`;
}
function tuerStein(n){
const h=s=>P(s<0?'M410 470L404 222L420 196H500V470Z':'M500 470V196H580L596 222L590 470Z',stein,sd,4)+L(s<0?'M500 262A68 68 0 0 0 500 398':'M500 262A68 68 0 0 1 500 398',rot,8)+rn(s<0?452:548,330,s<0?0:3,1.8,'#2a2a28',3)+rn(s<0?440:560,236,s<0?5:4,1.3,'#2a2a28',3)+rn(s<0?440:560,432,s<0?6:2,1.3,'#2a2a28',3);
return`${P('M350 470Q350 120 500 110Q650 120 650 470Z','#2a4a3a','#10201a',4)}${R(410,196,180,274,'#ffc8a0')}${C(500,350,30,'#fff0a0')}${R(410,360,180,110,'#4a6a9a')}${R(410,444,180,26,'#e8d0a0')}${R(370,150,260,46,'#7a7a74',sd,4)}${[440,500,560].map((x,k)=>rn(x,173,k+1,1.3,'#9affd0',3)).join('')}
   <g id="wkg" class="tb" opacity="0">${C(500,330,170,'url(#licht)')}</g>
   <g id="wkt1" class="tb">${h(-1)}</g><g id="wkt2" class="tb">${h(1)}</g>
   <g class="tb pl">${sPl(n,330)}</g>`;
}
function tuerPlanke(n){
let s='';for(let k=1;k<4;k++)s+=`M420 ${200+k*68}H580`;
return`${L('M500 380V170',dk,6)}${R(440,180,120,110,ws,'#8a6a3a',2)}${R(464,180,24,110,rot)}${R(512,180,24,110,rot)}${L('M430 180H570',dk,5)}${P('M350 420Q500 470 650 420L660 356Q500 400 340 356Z',holz,dk,4)}${L('M350 390Q500 432 650 390',dk,3)}${L('M344 358Q326 300 350 276Q366 266 374 282',holz,11)}${C(352,282,3,gold)}${R(372,250,24,220,'#6a4020',dk,3)}${R(604,250,24,220,'#6a4020',dk,3)}
   <g id="wkr" class="tb">${L('M384 262Q500 304 616 262',fell,6)}</g>
   <g id="wkp" class="tb" style="transform-origin:500px 470px">${R(420,200,160,270,'#a0703e',dk,4)}${L(s,'#6a4020',5)}${L('M450 200V470M550 200V470','#7a4a24',2)}</g>
   <g class="tb pl">${sPl(n,330)}</g>`;
}
function tuer(n,bereit,def){
const dx=((def&&def.tuerX)||500)-500,art=(def&&def.tuerArt)||'hafentor';
const arten={hafentor:[tuerHafen,'Hafentor zum Dorf mit Zahlenschloss'],drachentuer:[tuerDrache,'Holztür mit Drachenkopf und Zahlenschloss'],schiebetor:[tuerTor,'Schiebetor der Schmiede mit Zahlenschloss'],steintor:[tuerStein,'Steintor mit Runen und Zahlenschloss'],planke:[tuerPlanke,'Laufplanke zum Drachenboot mit Zahlenschloss']};
const a=arten[art]||arten.hafentor;
return`${TSTIL}<g transform="translate(${dx} 0)"><g class="tuer${bereit?' bereit':''}" role="button" tabindex="0" aria-label="${a[1]}">${a[0](n)}</g></g>`;
}
const kind=(x,y,c,h,hc)=>`${L(`M${x-6} ${y}V${y-24}M${x+6} ${y}V${y-24}`,'#5a3a1c',7)}${P(`M${x-16} ${y-20}L${x-12} ${y-62}H${x+12}L${x+16} ${y-20}Z`,c)}${L(`M${x-14} ${y-40}H${x+14}`,gold,3)}${L(`M${x-12} ${y-56}L${x-20} ${y-30}`,c,7)}<g class="wkwi" style="transform-origin:${x+11}px ${y-56}px">${L(`M${x+11} ${y-56}L${x+26} ${y-90}`,c,7)}${C(x+27,y-92,5,h)}</g>${C(x,y-74,12,h)}${P(`M${x-13} ${y-74}Q${x-12} ${y-94} ${x} ${y-90}Q${x+12} ${y-94} ${x+13} ${y-74}Q${x} ${y-84} ${x-13} ${y-74}Z`,hc)}`;
SZENARIEN.wikingerdorf={
name:"Das Wikingerdorf",
symbole:["wkschiff","wkrune","wkwelle","wkmoewe","wksonne"],
symbolNamen:["Schiff","Rune","Welle","Möwe","Sonne"],
emblem:`<svg viewBox="0 0 120 90" width="120" height="90" aria-hidden="true"><circle cx="98" cy="20" r="11" fill="#f6c84a"/><path d="M58 64V12" stroke="#3a2410" stroke-width="3"/><path d="M38 16H78L82 58H34Z" fill="#f4f0e6" stroke="#5a1a10" stroke-width="2"/><path d="M46 16H54V58H44ZM62 16H70L74 58H64Z" fill="#b8402a"/><path d="M6 56Q30 80 60 80Q90 80 114 56Q90 66 60 66Q30 66 6 56Z" fill="#8a5a30" stroke="#3a2410" stroke-width="3"/><path d="M8 58Q0 40 10 30Q18 24 22 32" fill="none" stroke="#8a5a30" stroke-width="5" stroke-linecap="round"/><path d="M112 58Q120 44 112 36" fill="none" stroke="#8a5a30" stroke-width="5" stroke-linecap="round"/><path d="M0 86Q15 80 30 86T60 86T90 86T120 86" fill="none" stroke="#4a8ac8" stroke-width="4"/></svg>`,
texte:{
einleitung:"Willkommen im Wikingerdorf am Fjord! Hier leben Wikingerfrauen und Wikinger als Händlerinnen und Händler, als Handwerkerinnen und Handwerker und als Seefahrerinnen und Seefahrer. Ihr dürft den Hafen, das Langhaus, die Schmiede, den Runenstein und das Drachenboot erkunden. Die Dorfälteste hat überall Rätsel versteckt. Jeder Durchgang hat ein Zahlenschloss. Untersucht die Gegenstände an jedem Ort. Hinter jeder gelösten Aufgabe verbirgt sich eine Ziffer. Wer alle Schlösser öffnet, darf am Ende mit dem Drachenboot in See stechen. Schafft ihr es?",
startKnopf:"Los geht&rsquo;s",
hinweisGeber:"Die Dorfälteste flüstert:",
richtig:"Richtig gelöst!",
falsch:["Das stimmt leider noch nicht. Versucht es noch einmal!","Die Dorfälteste schüttelt den Kopf … Prüft eure Antwort!","Fast! Lest die Aufgabe noch einmal ganz genau."],
schlossTitel:"Das Zahlenschloss am Durchgang",
schlossSymbol:"Über jedem Rad ist ein Zeichen eingeritzt. Stellt unter jedem Zeichen die Ziffer ein, die ihr dafür gefunden habt.",
schlossStelle:"Stellt jede gefundene Ziffer an der richtigen Stelle ein.",
schlossFalsch:"Das Schloss klickt – aber der Durchgang bleibt zu. Überprüft eure Ziffern!",
zeitUmTitel:"Die Flut kommt!",
zeitUm:"Eure Zeit ist abgelaufen. Aber gebt nicht auf – ihr dürft weiterspielen und das Wikingerdorf trotzdem noch ganz erkunden!",
geschafft:"Ihr habt es geschafft!",
abschluss:"Geschafft! Ihr habt alle Rätsel zum Thema <b>{titel}</b> gelöst. Bei Sonnenaufgang sticht das Drachenboot in See, und die Kinder des Dorfes winken vom Ufer. Die Dorfälteste ist stolz auf euch – ihr seid echte Entdeckerinnen und Entdecker!"
},
texteDu:{
einleitung:"Willkommen im Wikingerdorf am Fjord! Hier leben Wikingerfrauen und Wikinger als Händlerinnen und Händler, als Handwerkerinnen und Handwerker und als Seefahrerinnen und Seefahrer. Du darfst den Hafen, das Langhaus, die Schmiede, den Runenstein und das Drachenboot erkunden. Die Dorfälteste hat überall Rätsel versteckt. Jeder Durchgang hat ein Zahlenschloss. Untersuche die Gegenstände an jedem Ort. Hinter jeder gelösten Aufgabe verbirgt sich eine Ziffer. Wer alle Schlösser öffnet, darf am Ende mit dem Drachenboot in See stechen. Schaffst du es?",
falsch:["Das stimmt leider noch nicht. Versuche es noch einmal!","Die Dorfälteste schüttelt den Kopf … Prüfe deine Antwort!","Fast! Lies die Aufgabe noch einmal ganz genau."],
schlossSymbol:"Über jedem Rad ist ein Zeichen eingeritzt. Stelle unter jedem Zeichen die Ziffer ein, die du dafür gefunden hast.",
schlossStelle:"Stelle jede gefundene Ziffer an der richtigen Stelle ein.",
schlossFalsch:"Das Schloss klickt – aber der Durchgang bleibt zu. Überprüfe deine Ziffern!",
zeitUm:"Deine Zeit ist abgelaufen. Aber gib nicht auf – du darfst weiterspielen und das Wikingerdorf trotzdem noch ganz erkunden!",
geschafft:"Du hast es geschafft!",
abschluss:"Geschafft! Du hast alle Rätsel zum Thema <b>{titel}</b> gelöst. Bei Sonnenaufgang sticht das Drachenboot in See, und die Kinder des Dorfes winken vom Ufer. Die Dorfälteste ist stolz auf dich – du bist eine echte Entdeckerin oder ein echter Entdecker!"
},
einfach:{
name:"Das Wikingerdorf",
symbolNamen:["Schiff","Rune","Welle","Möwe","Sonne"],
texte:{
einleitung:"Ihr besucht ein Dorf der Wikinger. Ihr seht fünf Orte: den Hafen, das lange Haus, die Schmiede, den Stein mit Zeichen und das große Boot. Die älteste Frau im Dorf hat Rätsel versteckt. Überall ist ein Zahlenschloss. Für jede richtige Aufgabe bekommt ihr eine Zahl. Am Ende fahrt ihr mit dem Boot auf das Meer. Schafft ihr es?",
falsch:["Das stimmt noch nicht. Versucht es noch einmal!","Leider falsch. Schaut noch einmal genau hin!","Fast! Lest die Aufgabe noch einmal."],
schlossTitel:"Das Zahlenschloss",
schlossSymbol:"Über jedem Rad ist ein Zeichen. Stellt unter jedem Zeichen die passende Zahl ein.",
schlossStelle:"Stellt jede Zahl an die richtige Stelle.",
schlossFalsch:"Das Schloss bleibt zu. Prüft eure Zahlen noch einmal!",
zeitUmTitel:"Die Zeit ist um!",
zeitUm:"Die Zeit ist vorbei. Aber ihr dürft weiterspielen!",
abschluss:"Super! Ihr habt alle Aufgaben zum Thema <b>{titel}</b> gelöst. Das Boot fährt auf das Meer. Die Kinder winken euch zu!"
},
texteDu:{
einleitung:"Du besuchst ein Dorf der Wikinger. Du siehst fünf Orte: den Hafen, das lange Haus, die Schmiede, den Stein mit Zeichen und das große Boot. Die älteste Frau im Dorf hat Rätsel versteckt. Überall ist ein Zahlenschloss. Für jede richtige Aufgabe bekommst du eine Zahl. Am Ende fährst du mit dem Boot auf das Meer. Schaffst du es?",
falsch:["Das stimmt noch nicht. Versuche es noch einmal!","Leider falsch. Schau noch einmal genau hin!","Fast! Lies die Aufgabe noch einmal."],
schlossSymbol:"Über jedem Rad ist ein Zeichen. Stelle unter jedem Zeichen die passende Zahl ein.",
schlossStelle:"Stelle jede Zahl an die richtige Stelle.",
schlossFalsch:"Das Schloss bleibt zu. Prüfe deine Zahlen noch einmal!",
zeitUm:"Die Zeit ist vorbei. Aber du darfst weiterspielen!",
geschafft:"Du hast es geschafft!",
abschluss:"Super! Du hast alle Aufgaben zum Thema <b>{titel}</b> gelöst. Das Boot fährt auf das Meer. Die Kinder winken dir zu!"
},
raeume:[
{titel:"Der Hafen",intro:"Es ist früh am Morgen. Am Steg liegen Boote. Möwen fliegen über dem Wasser. Das Tor zum Dorf ist zu. Findet die Zahlen!",introDu:"Es ist früh am Morgen. Am Steg liegen Boote. Möwen fliegen über dem Wasser. Das Tor zum Dorf ist zu. Finde die Zahlen!",
objekte:[{name:"Fischer-Netz",fund:"Am Netz hängt:"},{name:"Möwe",fund:"Bei der Möwe liegt:"},{name:"Fisch-Korb",fund:"Im Korb liegt:"},{name:"Fischer-Boot",fund:"Im Boot liegt:"},{name:"Fisch-Fass",fund:"Am Fass klebt:"}],
infoObjekte:[{name:"Waren-Tafel",fund:"An der Tafel klebt:"},{name:"Seil-Rolle",fund:"In der Rolle liegt:"},{name:"Waren-Kiste",fund:"In der Kiste liegt:"}]},
{titel:"Das Langhaus",intro:"Das Haus ist aus Holz. In der Mitte brennt ein Feuer. Viele Menschen wohnen hier zusammen. Die Tür ist zu.",
objekte:[{name:"Zier-Schilde",fund:"Am Schild klebt:"},{name:"Wand-Teppich",fund:"Am Teppich klebt:"},{name:"Web-Stuhl",fund:"Am Web-Stuhl hängt:"},{name:"Fell-Bank",fund:"Unter dem Fell liegt:"},{name:"Feuer-Stelle",fund:"Am Kessel klebt:"}],
infoObjekte:[{name:"Jahres-Scheibe",fund:"An der Scheibe klebt:"},{name:"Ton-Krüge",fund:"Im Krug liegt:"},{name:"Mühl-Stein",fund:"Am Stein klebt:"}]},
{titel:"Die Schmiede",intro:"Hier ist es warm. Das Feuer glüht hell. Hier macht die Schmiedin Schmuck und Werkzeug. Das Tor ist zu.",
objekte:[{name:"Werkzeug-Brett",fund:"Am Brett hängt:"},{name:"Schmuck-Brett",fund:"Am Brett klebt:"},{name:"Esse",fund:"An der Esse klebt:"},{name:"Amboss",fund:"Am Amboss liegt:"},{name:"Wasser-Trog",fund:"Am Trog klebt:"}],
infoObjekte:[{name:"Metall-Tafel",fund:"An der Tafel klebt:"},{name:"Kohlen-Korb",fund:"Im Korb liegt:"},{name:"Waage",fund:"Auf der Waage liegt:"}]},
{titel:"Der Runenstein",intro:"Es ist Nacht. Am Himmel leuchten Sterne und grüne Lichter. Hier steht ein großer Stein mit Zeichen. Das Stein-Tor ist zu.",
objekte:[{name:"Eule",fund:"Bei der Eule liegt:"},{name:"Mond",fund:"Am Mond klebt:"},{name:"Rentier",fund:"Beim Rentier liegt:"},{name:"Runen-Beutel",fund:"Im Beutel liegt:"},{name:"Runen-Stein",fund:"Am Stein klebt:"}],
infoObjekte:[{name:"Runen-Tafel",fund:"An der Tafel klebt:"},{name:"Stern-Platte",fund:"Auf der Platte liegt:"},{name:"Stein-Kreis",fund:"Im Kreis liegt:"}]},
{titel:"Das Drachenboot",intro:"Die Sonne geht auf. Das große Boot liegt am Strand. Das Brett zum Boot ist oben. Öffnet das letzte Schloss!",introDu:"Die Sonne geht auf. Das große Boot liegt am Strand. Das Brett zum Boot ist oben. Öffne das letzte Schloss!",
objekte:[{name:"Wetter-Fahne",fund:"An der Fahne klebt:"},{name:"Möwen-Schwarm",fund:"Bei den Möwen liegt:"},{name:"Ruder",fund:"Unter den Rudern liegt:"},{name:"Essens-Korb",fund:"Im Korb liegt:"},{name:"Sonnen-Stein",fund:"Im Kästchen liegt:"}],
infoObjekte:[{name:"See-Karte",fund:"An der Karte klebt:"},{name:"Anker",fund:"Am Anker klebt:"},{name:"Muscheln",fund:"Bei den Muscheln liegt:"}]}
]
},
welt:{w:1600,h:780},
raeume:[
{titel:"Der Hafen am Fjord",
intro:"Morgennebel liegt über dem Fjord. Am Holzsteg schaukeln die Fischerboote, und Möwen kreischen über den Netzen. Händlerinnen und Händler bringen Waren aus fernen Ländern. Das Hafentor zum Dorf ist noch verschlossen. Findet die Ziffern, um es zu öffnen!",
introDu:"Morgennebel liegt über dem Fjord. Am Holzsteg schaukeln die Fischerboote, und Möwen kreischen über den Netzen. Händlerinnen und Händler bringen Waren aus fernen Ländern. Das Hafentor zum Dorf ist noch verschlossen. Finde die Ziffern, um es zu öffnen!",
tuerX:1250,tuerArt:"hafentor",
hintergrund:()=>`${defs('#a0703e','#6a4420','#fff4e0')}${verl('wkH','#b8cede','#f6e8d6')}${R(0,0,1600,470,'url(#wkH)')}${C(300,140,44,'#fff8e0')}${C(300,140,180,'url(#licht)')}${P('M0 330L120 150L260 240L420 110L600 300L700 330Z','#6a7e94')}${P('M380 150L420 110L460 150L430 140Z','#fff')}${P('M880 330L1060 160L1200 240L1380 100L1600 210V330Z','#5a6e86')}${P('M1340 140L1380 100L1420 140L1384 128Z','#fff')}${R(0,320,1600,150,'#4a6a84')}${L('M40 360q20 -8 40 0M300 390q20 -8 40 0M620 350q20 -8 40 0M820 400q20 -8 40 0M140 430q20 -8 40 0M960 440q20 -8 40 0','#8ab0c8',3)}${[[640,380],[880,350]].map(([x,y])=>P(`M${x-50} ${y}Q${x} ${y+30} ${x+50} ${y}Z`,'#6a4020')+L(`M${x} ${y}V${y-60}`,dk,3)+P(`M${x+2} ${y-58}L${x+30} ${y-30}L${x+2} ${y-12}Z`,ws)).join('')}${E(400,320,320,22,'rgba(255,255,255,.55)')}${E(1000,300,380,20,'rgba(255,255,255,.5)')}${E(700,360,260,14,'rgba(255,255,255,.45)')}${[[1080,190],[1180,170],[1420,190]].map(([x,y])=>P(`M${x-60} 260L${x} ${y}L${x+60} 260Z`,'#5a8a3a','#3a5a2a',3)).join('')}${[...Array(21)].map((_,k)=>P(`M${1000+k*24} 470V262L${1012+k*24} 244L${1024+k*24} 262V470Z`,k%2?'#9a6a3a':holz,dk,2)).join('')}${L('M1000 300H1504M1000 420H1504',dk,6)}${[80,200,520,760].map(x=>R(x,400,14,70,'#5a3a1c')).join('')}${mw(560,90,1.6)}${mw(640,130,1.2)}${mw(980,80,1.4)}${boden(0)}`,
objekte:[
{name:"Fischernetz",x:250,y:230,wand:true,by:-85,zeichne:netz,fund:"Im Fischernetz hängt:"},
{name:"Möwe auf dem Pfahl",x:650,y:240,wand:true,by:-60,zeichne:moewe,fund:"Bei der Möwe liegt:"},
{name:"Fischreuse",x:150,boden:700,fuss:4,by:-110,zeichne:reuse,fund:"In der Fischreuse liegt:"},
{name:"Fischerboot",x:450,boden:650,fuss:4,by:-210,zeichne:boot,fund:"Im Fischerboot liegt:"},
{name:"Heringsfass",x:850,boden:720,fuss:4,by:-150,zeichne:fass,fund:"Am Heringsfass klebt:"}
],
infoObjekte:[{name:"Handelstafel",x:1000,y:250,wand:true,by:-100,zeichne:htafel,fund:"An der Handelstafel klebt:"},{name:"Taurolle",x:1050,boden:600,fuss:4,by:-80,zeichne:taurolle,fund:"In der Taurolle steckt:"},{name:"Handelskiste",x:1450,boden:740,fuss:4,by:-115,zeichne:hkiste,fund:"In der Handelskiste liegt:"}]},
{titel:"Das Langhaus",
intro:"Im Langhaus knistert das Feuer in der Mitte. Rauch steigt durch die Öffnung im Dach, und auf den Bänken liegen warme Felle. Hier wohnen viele Familien zusammen. Die Holztür mit dem geschnitzten Drachenkopf ist verschlossen. Findet die Ziffern, um sie zu öffnen!",
introDu:"Im Langhaus knistert das Feuer in der Mitte. Rauch steigt durch die Öffnung im Dach, und auf den Bänken liegen warme Felle. Hier wohnen viele Familien zusammen. Die Holztür mit dem geschnitzten Drachenkopf ist verschlossen. Finde die Ziffern, um sie zu öffnen!",
tuerX:450,tuerArt:"drachentuer",
hintergrund:()=>`${defs('#6a4a2a','#3a2614','#ffa040')}${R(0,0,1600,470,'#4a2e16')}${L([...Array(40)].map((_,k)=>`M${k*40+20} 60V470`).join(''),'rgba(0,0,0,.25)',3)}${R(0,0,1600,60,'#2a1a0c')}${L('M0 60L200 0M300 60L500 0M700 60L900 0M1100 60L1300 0M1500 60L1600 30','#5a3418',14)}${R(0,52,1600,16,'#6a4020',dk,3)}${P('M940 0H1060L1140 470H860Z','rgba(255,240,200,.07)')}${L('M990 40q-14 -20 0 -40M1010 50q-14 -20 0 -40','rgba(200,200,200,.4)',6)}${C(1000,420,340,'url(#licht)')}${[220,660,1380].map(x=>R(x-18,60,36,410,'#6a4020',dk,3)+L(`M${x-10} 120q10 -10 20 0M${x-10} 140q10 -10 20 0`,gold,2)).join('')}${R(0,400,1600,34,'#6a4020',dk,3)}${R(0,434,1600,36,'#3a2410')}${[[60,'#6a9a3a'],[1520,'#9a7a3a']].map(([x,c])=>L(`M${x} 70V130M${x-12} 130l12 -40l12 40`,c,4)).join('')}${boden(1)}`,
objekte:[
{name:"Zierschilde",x:800,y:230,wand:true,by:-60,zeichne:schilde,fund:"Hinter den Zierschilden steckt:"},
{name:"Wandteppich",x:1250,y:220,wand:true,by:-100,zeichne:teppich,fund:"Am Wandteppich klebt:"},
{name:"Webstuhl",x:150,boden:700,fuss:4,by:-260,zeichne:webstuhl,fund:"Am Webstuhl hängt:"},
{name:"Fellbank",x:700,boden:720,fuss:4,by:-110,zeichne:fellbank,fund:"Unter dem Fell liegt:"},
{name:"Feuerstelle mit Kessel",x:1000,boden:600,fuss:4,by:-190,zeichne:feuer,fund:"Am Kessel klebt:"}
],
infoObjekte:[{name:"Jahreskreis-Scheibe",x:1480,y:240,wand:true,by:-100,zeichne:jahreskreis,fund:"An der Jahreskreis-Scheibe klebt:"},{name:"Vorratskrüge",x:1300,boden:720,fuss:4,by:-120,zeichne:kruege,fund:"In einem Vorratskrug liegt:"},{name:"Handmühle",x:1500,boden:600,fuss:4,by:-120,zeichne:muehle,fund:"An der Handmühle klebt:"}]},
{titel:"Die Schmiede",
intro:"In der Schmiede glüht die Esse, und der Blasebalg pustet Luft hinein. Hier fertigen die Schmiedin und der Schmied Spangen, Nadeln und Werkzeuge. Es riecht nach Holzkohle. Das schwere Schiebetor nach draußen ist noch zu. Findet die Ziffern, um es aufzuschieben!",
introDu:"In der Schmiede glüht die Esse, und der Blasebalg pustet Luft hinein. Hier fertigen die Schmiedin und der Schmied Spangen, Nadeln und Werkzeuge. Es riecht nach Holzkohle. Das schwere Schiebetor nach draußen ist noch zu. Finde die Ziffern, um es aufzuschieben!",
tuerX:800,tuerArt:"schiebetor",
hintergrund:()=>`${defs('#4a3a30','#1e1610','#ff8a3a')}${R(0,0,1600,470,'#3e322a')}${[...Array(180)].map((_,k)=>E((k%18)*90+(Math.floor(k/18)%2)*45,64+Math.floor(k/18)*40,42,18,['#4a3e34','#54463a','#463a30'][k%3],'#2a201a',2)).join('')}${R(0,0,1600,44,'#2a1e14')}${[100,500,900,1300].map(x=>L(`M${x} 44L${x+200} 0`,'#4a3424',12)).join('')}${R(1240,90,100,80,'#7ab0d8',dk,6)}${L('M1290 90V170M1240 130H1340',dk,4)}${P('M1240 170L1180 470H1400L1340 170Z','rgba(160,210,255,.06)')}${C(150,380,340,'url(#licht)')}${C(450,420,200,'url(#licht)')}${R(0,440,1600,30,'#2a201a')}${boden(2)}`,
objekte:[
{name:"Werkzeugbrett",x:250,y:230,wand:true,by:-78,zeichne:werkbrett,fund:"Am Werkzeugbrett hängt:"},
{name:"Schmuckbrett",x:1100,y:240,wand:true,by:-76,zeichne:schmuck,fund:"Am Schmuckbrett klebt:"},
{name:"Esse mit Blasebalg",x:150,boden:680,fuss:4,by:-275,zeichne:esse,fund:"Am Blasebalg klebt:"},
{name:"Amboss-Werkbank",x:450,boden:650,fuss:4,by:-135,zeichne:amboss,fund:"Neben dem Amboss liegt:"},
{name:"Wassertrog",x:1100,boden:720,fuss:4,by:-115,zeichne:trog,fund:"Am Wassertrog klebt:"}
],
infoObjekte:[{name:"Metalltafel",x:1480,y:250,wand:true,by:-80,zeichne:mtafel,fund:"An der Metalltafel klebt:"},{name:"Kohlenkorb",x:1300,boden:600,fuss:4,by:-100,zeichne:kohle,fund:"Im Kohlenkorb liegt:"},{name:"Händlerwaage",x:600,boden:740,fuss:4,by:-145,zeichne:waage,fund:"Auf der Händlerwaage liegt:"}]},
{titel:"Der Runenstein",
intro:"Auf dem Hügel ist es still. Über euch funkeln die Sterne, und grüne Nordlichter tanzen am Himmel. Der große Runenstein erzählt Geschichten aus alter Zeit. Das Steintor zum Strand ist fest verschlossen. Findet die Ziffern, damit es sich teilt!",
introDu:"Auf dem Hügel ist es still. Über dir funkeln die Sterne, und grüne Nordlichter tanzen am Himmel. Der große Runenstein erzählt Geschichten aus alter Zeit. Das Steintor zum Strand ist fest verschlossen. Finde die Ziffern, damit es sich teilt!",
tuerX:1300,tuerArt:"steintor",
hintergrund:()=>`${defs('#2a4a3a','#10201a','#9affd0')}${verl('wkN','#060a24','#1a3a5a')}${R(0,0,1600,470,'url(#wkN)')}${[...Array(60)].map((_,k)=>C((k*173+40)%1600,20+(k*67)%280,1+k%3,'#fff6d8')).join('')}${L('M0 120Q200 60 400 130T800 110T1200 140T1600 90','rgba(90,255,170,.32)',40)}${L('M0 170Q260 110 520 180T1000 150T1600 170','rgba(120,200,255,.22)',30)}${L('M100 90Q400 30 700 90T1400 60','rgba(180,120,255,.15)',20)}${P('M0 400Q300 300 700 360T1600 320V470H0Z','#16302a')}${P('M0 440Q500 380 900 420T1600 400V470H0Z','#1e3a30')}${[60,560,860,1520].map((x,k)=>birke(x,150+k%2*60)).join('')}${boden(3)}`,
objekte:[
{name:"Eule",x:300,y:200,wand:true,by:-70,zeichne:eule,fund:"Bei der Eule liegt:"},
{name:"Vollmond",x:750,y:170,wand:true,by:-65,zeichne:mond,fund:"Im Mondlicht schimmert:"},
{name:"Rentier",x:150,boden:700,fuss:4,by:-225,zeichne:rentier,fund:"Beim Rentier liegt:"},
{name:"Runenbeutel",x:550,boden:680,fuss:4,by:-100,zeichne:beutel,fund:"Im Runenbeutel liegt:"},
{name:"Großer Runenstein",x:1000,boden:600,fuss:4,by:-290,zeichne:runenstein,fund:"Am großen Runenstein klebt:"}
],
infoObjekte:[{name:"Runentafel",x:1050,y:260,wand:true,by:-100,zeichne:rtafel,fund:"An der Runentafel klebt:"},{name:"Sternenplatte",x:350,boden:600,fuss:4,by:-70,zeichne:sternplatte,fund:"Auf der Sternenplatte liegt:"},{name:"Steinkreis",x:1500,boden:740,fuss:4,by:-90,zeichne:steinkreis,fund:"Im Steinkreis liegt:"}]},
{titel:"Das Drachenboot",
intro:"Am Strand geht die Sonne auf. Das Drachenboot liegt bereit, das gestreifte Segel ist schon gesetzt. Die Seefahrerinnen und Seefahrer warten auf euch. Nur die Laufplanke ist noch hochgeklappt. Findet die Ziffern für das letzte Schloss!",
introDu:"Am Strand geht die Sonne auf. Das Drachenboot liegt bereit, das gestreifte Segel ist schon gesetzt. Die Seefahrerinnen und Seefahrer warten auf dich. Nur die Laufplanke ist noch hochgeklappt. Finde die Ziffern für das letzte Schloss!",
tuerX:600,tuerArt:"planke",
hintergrund:()=>`${defs('#f0d8a0','#c8a870','#ffd890')}${verl('wkS','#5a4a9a','#f49a80','#ffe0a0')}${R(0,0,1600,470,'url(#wkS)')}${C(1150,380,70,'#fff0a0')}${C(1150,380,320,'url(#licht)')}${[[300,90],[800,60],[1400,120]].map(([x,y])=>E(x,y,90,16,'rgba(255,220,230,.7)')+E(x+30,y-10,46,14,'rgba(255,230,240,.7)')).join('')}${P('M0 380L160 250L300 320L460 220L640 380Z','#7a6a9a')}${P('M1300 380L1440 270L1600 330V380Z','#6a5a8a')}${R(0,380,1600,90,'#4a6a9a')}${L('M1060 400H1240M1090 420H1210M1110 440H1190M1130 458H1170','#ffe8a0',4)}${L('M100 420q20 -8 40 0M400 450q20 -8 40 0M700 410q20 -8 40 0M1400 440q20 -8 40 0','#8ab0d8',3)}${dboot(260,410,.24)}${mw(900,150,1.6)}${mw(980,190,1.2)}${mw(420,120,1.3)}${boden(4)}`,
objekte:[
{name:"Wetterfahne",x:200,y:220,wand:true,by:-90,zeichne:fahne,fund:"An der Wetterfahne klebt:"},
{name:"Möwenschwarm",x:1000,y:180,wand:true,by:-75,zeichne:schwarm,fund:"Eine Möwe lässt fallen:"},
{name:"Ruderstapel",x:300,boden:700,fuss:4,by:-100,zeichne:ruder,fund:"Unter dem Ruderstapel liegt:"},
{name:"Proviantkorb",x:950,boden:640,fuss:4,by:-100,zeichne:proviant,fund:"Im Proviantkorb liegt:"},
{name:"Sonnenstein-Kästchen",x:1250,boden:700,fuss:4,by:-110,zeichne:sonnenstein,fund:"Im Kästchen beim Sonnenstein liegt:"}
],
infoObjekte:[{name:"Seekarte",x:1350,y:240,wand:true,by:-85,zeichne:seekarte,fund:"An der Seekarte klebt:"},{name:"Anker",x:1450,boden:600,fuss:4,by:-175,zeichne:anker,fund:"Am Anker klebt:"},{name:"Muschelhaufen",x:800,boden:740,fuss:4,by:-70,zeichne:muscheln,fund:"Zwischen den Muscheln liegt:"}]}
],
tuer,
vignette:`<rect width="1000" height="600" fill="url(#vig)" pointer-events="none"/>`,
ausgang:()=>`<defs>${verl('wkE','#4a4a9a','#f8a080','#ffe0a0')}<radialGradient id="wkL"><stop offset="0" stop-color="#fff0c0" stop-opacity=".9"/><stop offset="1" stop-color="#fff0c0" stop-opacity="0"/></radialGradient></defs>
   <style>@keyframes wkf{from{transform:translateX(-140px)}to{transform:translateX(250px)}}@keyframes wkw{50%{transform:rotate(-35deg)}}@keyframes wkm{50%{transform:translateY(-12px)}}.wkfa{animation:wkf 9s ease-in-out both}.wkwi{animation:wkw .8s ease-in-out infinite}.wkmo{animation:wkm 2s ease-in-out infinite}</style>
   <rect width="1000" height="600" fill="url(#wkE)"/>${[[90,50],[260,90],[760,60],[920,110]].map(([x,y])=>C(x,y,3,'#fff6c8')).join('')}${C(620,390,260,'url(#wkL)')}${C(620,390,70,'#fff0a0')}
   ${P('M0 390L120 290L230 340L340 270L470 390Z','#7a6a9a')}${P('M760 390L880 300L1000 350V390Z','#6a5a8a')}${R(0,390,1000,120,'#4a6aa0')}${L('M560 408H680M580 426H660M600 444H640','#ffe8a0',4)}${L('M60 430q20 -8 40 0M260 470q20 -8 40 0M800 450q20 -8 40 0M900 490q20 -8 40 0','#8ab0d8',3)}
   <g class="wkfa">${dboot(330,440,-.8)}</g>
   ${P('M0 500Q500 474 1000 500V600H0Z','#f0d8a0')}${L('M0 500Q250 486 500 487T1000 500','#fff',5)}
   ${kind(130,575,'#3a7ab0','#f0c8a0','#e8c050')}${kind(230,585,'#c8402a','#a8704a','#3a2410')}${kind(790,585,'#40a060','#e8b890','#8a4a20')}${kind(890,575,'#e8902a','#f0c8a0','#d8a040')}
   <g class="wkmo">${mw(200,170,2)}${mw(270,140,1.5)}${mw(780,190,1.8)}</g>`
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
   WIKINGERDORF in 3D: gemeinsame Bausteine für alle fünf Räume und das Schlussbild.
   Je Raum eine Datei wikingerdorf-raum<n>.js, die sich in RAEUME3D.wikingerdorf[n-1] einträgt.
   Global aus helfer3d.js: box, ball, walze, kegel, rohr, ring, strich, gruppe, teil, verschmelze, bild, schein, leuchtBild, mat, basis, GEO, V,
   zufall, textSprite, laeufer, katze, maeuschen, flacker, ausgang.
   =================================================================== */
RAEUME3D.wikingerdorf = [];
(function(){
/* Zwei neue Gegenstände je Raum (Nummer 9 und 10), damit bis zu 5 Rätsel mit je einer Wissenskarte gehen.
   [Name, Fundtext, leichter Name, leichter Fundtext] */
const NEU=[
  [['Handkarren','Im Handkarren liegt:','Hand-Wagen','Im Wagen liegt:'],['Signalfeuer-Korb','Am Feuerkorb hängt:','Feuer-Korb','Am Feuer-Korb hängt:']],
  [['Holztruhe','In der Holztruhe liegt:','Truhe','In der Truhe liegt:'],['Butterfass','Am Butterfass klebt:','Butter-Fass','Am Butter-Fass klebt:']],
  [['Schleifstein','Am Schleifstein klebt:','Schleif-Stein','Am Schleif-Stein klebt:'],['Gussformen-Tisch','Auf dem Gussformen-Tisch liegt:','Tisch mit Formen','Auf dem Tisch liegt:']],
  [['Signalhorn','Am Signalhorn hängt:','Horn','Am Horn hängt:'],['Lagerfeuer','Beim Lagerfeuer liegt:','Lager-Feuer','Beim Feuer liegt:']],
  [['Strandzelt','Im Strandzelt liegt:','Zelt','Im Zelt liegt:'],['Rudertrommel','Auf der Rudertrommel liegt:','Trommel','Auf der Trommel liegt:']]
];
const SZ3=SZENARIEN.wikingerdorf;
NEU.forEach((paar,r)=>paar.forEach(n=>{ SZ3.raeume[r].infoObjekte.push({ name:n[0], fund:n[1] }); if(SZ3.einfach) SZ3.einfach.raeume[r].infoObjekte.push({ name:n[2], fund:n[3] }); }));
})();

const WK = (function(){
const HOLZ=0x8e5c30, HOLZ2=0x63401f, HOLZ3=0x3e2712, HELLHOLZ=0xc89a62, RINDE=0x6e4a2a, RINDE2=0x523419, ERDE=0x9a6c44, ERDE2=0x74502e, MOOS=0x6a9a34, MOOS2=0x8cba48,
  LAUB=0x4f9038, LAUB2=0x6cae42, LAUB3=0x367030, TANNE=0x2f6a3a, TANNE2=0x3f8248, STEIN=0xa8a296, STEIN2=0x7e786c, ROT=0xc8362a, BLAU=0x3a6aa8, GELB=0xffd23a, ORANGE=0xe07a28,
  CREME=0xf4ecd6, WEISS=0xfaf6ee, SCHWARZ=0x1c140c, GOLD=0xe8b830, METALL=0x98a2aa, METALL2=0x50585e, EISEN=0x2c3034, WASSER=0x3a9ac0, SCHILF=0x88a840;
const LEDER2=0x5a2e14;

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
  sc.background=new THREE.Color(0x160e08);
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
  const aussen=new THREE.Mesh(new THREE.PlaneGeometry(160,160),basis(0x261a0e)); aussen.rotation.x=-Math.PI/2; aussen.position.y=-.06; sc.add(aussen);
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
/* ---------- Rinde (kachelbar) ---------- */
function rindenBild(grund){
  const G=grund||[110,76,44];
  return bild(512,512,(g)=>{ g.fillStyle='rgb('+G.join(',')+')'; g.fillRect(0,0,512,512);
    for(let i=0;i<420;i++){ const x=zufall()*508, y=zufall()*500; g.fillStyle=i%2?'rgba(40,22,8,.45)':'rgba(190,140,90,.28)'; g.fillRect(x,y,3+zufall()*5,18+zufall()*60); } });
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
/* Außenraum im Wald: Licht, Himmel-Boden (Raster 280), Rückgabe der Szene. opt: bodenFarbe, punkte, himmelLicht, grund, staerke, sonne, sonneStaerke */
function freiluft(k,opt){
  opt=opt||{}; const sc=k.scene;
  sc.add(new THREE.HemisphereLight(opt.himmelLicht||0xeaf6ff,opt.grund||0x5a6a40,opt.staerke||.76));
  const sonne=new THREE.DirectionalLight(opt.sonne||0xfff0cc,opt.sonneStaerke===undefined?.5:opt.sonneStaerke); sonne.position.set(-8,26,11); sonne.castShadow=true; sonne.shadow.mapSize.set(2048,2048);
  const c=sonne.shadow.camera; c.left=-23; c.right=23; c.top=20; c.bottom=-20; c.near=1; c.far=60; sonne.shadow.bias=-.001; sc.add(sonne);
  if(opt.boden!==false){ const t=kornBild(opt.bodenFarbe||'#6c9c42',opt.punkte||['rgba(176,214,96,.5)','rgba(50,90,28,.42)','rgba(130,90,50,.28)'],true); t.wrapS=t.wrapT=THREE.RepeatWrapping; t.repeat.set(280/9,280/9);
    const m=new THREE.Mesh(new THREE.PlaneGeometry(280,280),new THREE.MeshLambertMaterial({map:t})); m.rotation.x=-Math.PI/2; m.position.y=-.012; m.receiveShadow=true; sc.add(m); }
  return sc;
}
const HAUT=0xf0c098, HAUT2=0xd89868;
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
/* ---------- Wikingerzeit ---------- */
/* Mensch im Dorf: Kittel oder langes Trägerkleid, Gürtel, ohne Hörnerhelm, ohne Waffen.
   o: { gr, farbe, rock (true: langes Kleid), haar (Farbe), bart (Farbe oder nichts), zoepfe (true), kappe (Farbe), ruhig, winkt (true), phase } */
function wikinger(k,par,x,z,dreh,o){
  o=o||{}; const C=o.farbe===undefined?BLAU:o.farbe, haar=o.haar===undefined?0xb8601c:o.haar, f=mensch(par,x,z,dreh,{ gr:o.gr, kleid:C, rock:o.rock, hose:HOLZ2, haar:haar });
  const s=gruppe(f.rumpf,0,0,0); walze(s,.31,.1,HOLZ3,0,.95,0); box(s,.13,.11,.04,GOLD,0,.95,.31);
  if(o.rock){ const sch=new THREE.Mesh(new THREE.CylinderGeometry(.325,.515,.74,12,1,true,-.62,1.24),mat(CREME,{side:THREE.DoubleSide})); sch.position.set(0,.55,0); s.add(sch); walze(s,.335,.05,CREME,0,.89,0); [-1,1].forEach(v=>ball(s,.06,GOLD,v*.15,1.38,.24)); }
  verschmelze(s);
  const h=gruppe(f.kopf,0,0,0);
  if(o.bart!==undefined){ ball(h,.2,o.bart,0,-.24,.17,1.1,.9,.7); [-1,1].forEach(v=>ball(h,.09,o.bart,v*.09,-.11,.29,1.3,.55,.7)); }
  if(o.zoepfe) [-1,1].forEach(v=>{ [0,1,2].forEach(i=>ball(h,.1-i*.012,haar,v*(.3+i*.02),-.14-i*.15,.02)); ball(h,.05,ROT,v*.35,-.55,.02); });
  if(o.kappe!==undefined){ ball(h,.32,o.kappe,0,.14,-.04,1.03,.72,1.03); walze(h,.325,.07,HOLZ3,0,.17,-.03); }
  verschmelze(h);
  if(!o.ruhig&&k){ const p=o.phase||0; k.anim.push(t=>{ f.kopf.rotation.y=Math.sin(t*.8+p)*.3; if(o.winkt){ f.armR.rotation.z=2.3+Math.sin(t*6+p)*.4; } else f.armR.rotation.x=-.35+Math.sin(t*2+p)*.25; }); }
  return f;
}
/* Möwe, Füße bei y, Schnabel nach +x. o: { gr, fliegt }. Rückgabe { g, fluegel:[l,r] } */
function moewe(par,x,y,z,dreh,o){
  o=o||{}; const g=gruppe(par,x,y,z); g.rotation.y=dreh||0; g.scale.setScalar(o.gr||1); g.userData.lebendig=true; const r=gruppe(g,0,0,0);
  ball(r,.2,WEISS,0,.28,0,1.5,.9,.9); ball(r,.13,WEISS,.26,.47,0); kegel(r,.04,.17,GELB,.44,.45,0).rotation.z=-Math.PI/2; [-1,1].forEach(v=>ball(r,.022,SCHWARZ,.33,.51,v*.085));
  const s=box(r,.24,.04,.15,0x6a727c,-.34,.31,0); s.rotation.z=.2;
  if(!o.fliegt) [-1,1].forEach(v=>{ strich(r,[0,.14,v*.07],[.01,.01,v*.07],.016,ORANGE); box(r,.13,.025,.08,ORANGE,.06,.012,v*.07); });
  verschmelze(r);
  const fluegel=[-1,1].map(v=>{ const f=gruppe(g,0,.34,v*.15), f2=gruppe(f,0,0,0);
    if(o.fliegt){ box(f2,.24,.035,.46,0x9aa4b0,-.02,0,v*.22); box(f2,.15,.03,.3,0x5a626e,-.07,0,v*.56); }
    else ball(f2,.14,0x9aa4b0,-.06,-.03,v*.03,1.6,.6,.3);
    verschmelze(f2); return f; });
  return { g, fluegel };
}
/* kreisende Möwe um (x,y,z) mit Radius r */
function flugmoewe(k,x,y,z,r,tempo,phase,gr){
  const m=moewe(k.scene,x,y,z,0,{ fliegt:true, gr:gr||1 }), p=phase||0, v=tempo||.35;
  k.anim.push(t=>{ const u=t*v+p; m.g.position.set(x+Math.cos(u)*r,y+Math.sin(u*2.3)*.4,z+Math.sin(u)*r*.6); m.g.rotation.y=Math.atan2(-Math.cos(u)*.6,-Math.sin(u)); const a=Math.sin(t*5+p)*.45; m.fluegel[0].rotation.x=a; m.fluegel[1].rotation.x=-a; });
  return m;
}
/* runder, bunt bemalter Schild mit Buckel (Wand- und Bootsschmuck), Blick nach +z */
function schild(par,x,y,z,r,f1,f2){
  const g=gruppe(par,x,y,z); walze(g,r,.08,HOLZ2,0,0,0).rotation.x=Math.PI/2; walze(g,r*.86,.1,f1===undefined?ROT:f1,0,0,.01).rotation.x=Math.PI/2;
  const c=f2===undefined?CREME:f2; box(g,r*1.62,r*.28,.04,c,0,0,.06); box(g,r*.28,r*1.62,.04,c,0,0,.062); ball(g,r*.26,METALL,0,0,.09,1,1,.6); ring(g,r*.93,r*.06,METALL2,0,0,.05);
  return g;
}
/* Runen als Schmuckzeichen aus Strichen (reine Fantasiezeichen). i = Nummer 0 bis 7, h = Höhe, Blick nach +z */
const RUNEN=[[[0,0,0,1],[0,1,.5,.75],[0,.65,.5,.4]],[[0,0,0,1],[0,1,.5,.6],[.5,.6,.5,0]],[[0,0,.5,.5],[.5,.5,0,1],[.25,0,.25,.3]],[[.25,0,.25,1],[0,.7,.25,1],[.5,.7,.25,1]],
  [[0,0,0,1],[0,.75,.45,.55],[.45,.55,0,.4],[0,.4,.45,0]],[[0,.2,.5,.8],[.5,.2,0,.8],[.25,0,.25,1]],[[0,0,0,1],[.5,0,.5,1],[0,.65,.5,.35]],[[.25,0,.5,.35],[.5,.35,.25,.7],[.25,.7,0,.35],[0,.35,.25,0],[.25,.7,.25,1]]];
function rune(par,i,x,y,z,h,farbe){
  const g=gruppe(par,x,y,z); RUNEN[((i%8)+8)%8].forEach(s=>strich(g,[(s[0]-.25)*h*.8,(s[1]-.5)*h,0],[(s[2]-.25)*h*.8,(s[3]-.5)*h,0],h*.055,farbe===undefined?CREME:farbe)); return g;
}
/* geschnitzter, freundlicher Drachenkopf aus Holz auf geschwungenem Hals; Fuß bei y=0, schaut nach +x */
function drachenkopf(par,x,y,z,gr,farbe){
  const g=gruppe(par,x,y,z), c=farbe===undefined?HOLZ:farbe; g.scale.setScalar(gr||1);
  const P=[[0,0],[.28,.55],[.34,1.15],[.2,1.7],[.28,2.15]]; for(let i=0;i<4;i++){ strich(g,[P[i][0],P[i][1],0],[P[i+1][0],P[i+1][1],0],.24-i*.025,c); ball(g,.24-i*.025,c,P[i+1][0],P[i+1][1],0); }
  ball(g,.34,c,.4,2.28,0,1.15,.95,.85); ball(g,.2,c,.82,2.2,0,1.5,.7,.9); strich(g,[.5,2.0,0],[1.0,1.94,0],.09,HOLZ2);
  [-1,1].forEach(v=>{ ball(g,.1,WEISS,.52,2.4,v*.23); ball(g,.05,SCHWARZ,.57,2.41,v*.3); kegel(g,.08,.34,GOLD,.2,2.62,v*.17).rotation.z=.6; ball(g,.035,HOLZ3,1.08,2.28,v*.08); });
  [[.0,.5],[.04,1.05],[-.08,1.6],[-.02,2.05]].forEach(p=>kegel(g,.1,.3,ROT,p[0]-.1,p[1],0).rotation.z=1.2);
  ring(g,.2,.05,GOLD,.31,1.4,0).rotation.x=Math.PI/2; ring(g,.18,.05,HOLZ3,-.0,2.0,0,Math.PI*1.4);
  verschmelze(g); return g;
}
/* Langboot, Wasserlinie bei y=0, Länge entlang x (Bug +x). o: { l (Länge), b (Breite), drache (true: Drachenkopf und Schweif), segel (true), schilde (Anzahl je Seite), holz }.
   Rückgabe Gruppe; Bordkante liegt etwa bei y = b*.34. Hindernis immer selbst setzen. */
function boot(par,x,y,z,dreh,o){
  o=o||{}; const L=o.l||7, B=o.b||2.2, H=B*.34, c=o.holz===undefined?HOLZ:o.holz, g=gruppe(par,x,y,z); g.rotation.y=dreh||0;
  const rumpf=gruppe(g,0,0,0), N=14, breite=u=>B/2*Math.pow(Math.max(0,1-u*u),.55), hoch=u=>H+Math.pow(Math.abs(u),3)*B*.42;
  [-1,1].forEach(v=>{ for(let i=0;i<N;i++){ const u=-1+2*i/N, w=-1+2*(i+1)/N;
    [[1,1,.075,c],[.9,.55,.085,HOLZ2],[.68,.1,.09,c],[.4,-.2,.09,HOLZ3]].forEach(p=>strich(rumpf,[u*L/2,hoch(u)*p[1],v*breite(u)*p[0]],[w*L/2,hoch(w)*p[1],v*breite(w)*p[0]],p[2]*Math.min(1.4,B/2.2),p[3]));
  } });
  /* geschlossene Bordwand und Deck aus Brettern */
  for(let i=0;i<N;i++){ const u=-1+2*(i+.5)/N, w=breite(u), s=L/N;
    box(rumpf,s*1.04,.07,w*1.7,HELLHOLZ,u*L/2,H*.28,0);
    [-1,1].forEach(v=>{ const d=Math.atan2(breite(-1+2*(i+1)/N)-breite(-1+2*i/N),s)*v, m=box(rumpf,s*1.1,hoch(u)*.95,.1,i%2?c:HOLZ2,u*L/2,hoch(u)*.46,v*w*.92); m.rotation.y=-d; }); }
  [-1,1].forEach(e=>strich(rumpf,[e*L/2,-.05,0],[e*L/2*1.02,hoch(1)+.15,0],.13,HOLZ2));
  verschmelze(rumpf);
  if(o.drache){ drachenkopf(g,L/2,hoch(1)*.8,0,B*.34,c); const s=gruppe(g,-L/2,hoch(1)*.8,0); const k=B*.34; strich(s,[0,0,0],[-.35*k,.8*k,0],.18*k,c); strich(s,[-.35*k,.8*k,0],[-.2*k,1.5*k,0],.13*k,c); ring(s,.3*k,.09*k,GOLD,.1*k,1.55*k,0,Math.PI*1.5); verschmelze(s); }
  if(o.segel){ const s=gruppe(g,0,0,0), M=B*1.9; walze(s,.1,M,HOLZ2,0,M/2,0); walze(s,.07,B*1.7,HOLZ2,0,M*.93,0).rotation.x=Math.PI/2; walze(s,.06,B*1.55,HOLZ2,0,M*.4,0).rotation.x=Math.PI/2;
    for(let i=0;i<7;i++){ const br=B*1.5/7, m=box(s,.06,M*.5,br,i%2?CREME:ROT,.16,M*.665,-B*.75+br*(i+.5)); m.position.x+=Math.sin((i+.5)/7*Math.PI)*.18; }
    [-1,1].forEach(v=>{ strich(s,[0,M*.98,0],[L*.46,H,0],.018,HOLZ3); strich(s,[0,M*.98,0],[-L*.46,H,0],.018,HOLZ3); }); verschmelze(s); }
  const n=o.schilde||0, F=[ROT,BLAU,GELB,0x3a8a4a];
  if(n){ const s=gruppe(g,0,0,0); [-1,1].forEach(v=>{ for(let i=0;i<n;i++){ const u=-.68+1.36*(n>1?i/(n-1):.5), sc=schild(s,u*L/2,H*.8,v*(breite(u)+.1),Math.min(B*.17,L*.55/n),F[(i+(v>0?0:2))%4]); if(v<0) sc.rotation.y=Math.PI; } }); verschmelze(s); }
  return g;
}
/* Wikinger-Langhaus als Hintergrundhaus, Fuß bei y=0, Giebel nach +z; Breite b, Tiefe t. Hindernis selbst setzen. */
function langhaus(par,x,z,b,t,dreh,dach){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh||0; const H=b*.34, D=dach===undefined?0x8a7a3a:dach, s=b*.46, w=Math.atan2(s,b/2), l=Math.hypot(s,b/2);
  box(g,b,H,t,HOLZ,0,H/2,0); for(let i=-4;i<=4;i++) box(g,.07,H,.05,HOLZ3,i*b/9,H/2,t/2+.02);
  for(let i=0;i<7;i++){ const u=(i+.5)/7; box(g,b*(1-u)*.98,s/7+.02,.12,HOLZ2,0,H+u*s,t/2-.03); box(g,b*(1-u)*.98,s/7+.02,.12,HOLZ2,0,H+u*s,-t/2+.03); }
  [-1,1].forEach(v=>{ box(g,l+.35,.22,t+.5,D,v*b/4,H+s/2+.1,0).rotation.z=-v*w; strich(g,[v*b*.56,H-.1,t/2+.3],[-v*b*.1,H+s+b*.1,t/2+.3],.07,HOLZ3); });
  box(g,b*.2,H*.82,.08,HOLZ3,0,H*.41,t/2+.05); ring(g,b*.035,.025,GOLD,b*.04,H*.42,t/2+.11);
  [-1,1].forEach(v=>box(g,b*.12,H*.28,.06,0xffd878,v*b*.3,H*.55,t/2+.05));
  verschmelze(g); return g;
}
return { HOLZ, HOLZ2, HOLZ3, HELLHOLZ, RINDE, RINDE2, ERDE, ERDE2, MOOS, MOOS2, LAUB, LAUB2, LAUB3, TANNE, TANNE2, STEIN, STEIN2, ROT, BLAU, GELB, ORANGE, CREME, WEISS, SCHWARZ, GOLD, METALL, METALL2, EISEN, WASSER, SCHILF, HAUT,
  dielenBild, bretterBild, pflasterBild, kornBild, rindenBild, tafel, mauer, huelle, zahlenschloss, viele, sparsam, tanne, laubbaum, busch, farn, stein, wiesenschmuck, vogel, falter, freiluft, mensch, wikinger, moewe, flugmoewe, schild, rune, drachenkopf, boot, langhaus };
})();

/* Raum 1: Der Hafen am Fjord. Früher Morgen mit leichtem Nebel: hinten der Fjord mit Inseln und Bergen, ein Holzsteg,
   schaukelnde Boote, Möwen, Langhäuser und eine Händlerin an ihrem Stand.
   Gegenstände 1 bis 8 wie im 2D-Szenario, 9 und 10 sind neu.
   Ausgang: das Hafentor zum Dorf in einem Zaun aus rund geschnitzten Pfählen. */
RAEUME3D.wikingerdorf[0] = (function(){
const B=36, T=27;
const EX=8;                      /* Mitte des Hafentors */
const ZF=-10.8;                  /* Linie des Pfahlzauns */
const UFER=-7;                   /* hier beginnt vorn das Wasser */
const OST=1.5;                   /* östlich davon liegt das Dorf (Land) */
const JX=-6, JB=3.4, JE=-12.2;   /* Steg: Mitte, Breite, Ende */
const WY=-.45;                   /* Höhe des Wassers */
const HIMMEL=0xd6e1e8;
const TAU=0xd4ac66, TAU2=0xa87c3c, NETZ=0xeadcb4, FLECHT=0xc89c58, FLECHT2=0x8a6630;
const KLEIN=()=>new THREE.SphereGeometry(1,8,6);
const ohneSchatten=g=>g.traverse(m=>{ m.castShadow=false; });
const leuchtend=(c,e)=>mat(c,{emissive:e});
/* flache Form (Umriss als Punkteliste) mit etwas Dicke, Vorderseite nach +z */
function platte(par,punkte,dicke,farbe,x,y,z){
  const s=new THREE.Shape(); s.moveTo(punkte[0][0],punkte[0][1]); for(let i=1;i<punkte.length;i++) s.lineTo(punkte[i][0],punkte[i][1]); s.lineTo(punkte[0][0],punkte[0][1]);
  const m=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:dicke,bevelEnabled:false}),mat(farbe)); m.position.set(x,y,z); m.castShadow=true; m.receiveShadow=true; par.add(m); return m;
}
/* kleiner Fisch, Kopf nach +x */
function fisch(par,x,y,z,gr,farbe){
  const g=gruppe(par,x,y,z); g.scale.setScalar(gr);
  ball(g,.2,farbe||0x9ab8cc,0,0,0,1.6,.75,.45); platte(g,[[-.28,0],[-.5,.17],[-.45,0],[-.5,-.17]],.05,farbe||0x9ab8cc,0,0,-.025);
  [-1,1].forEach(v=>ball(g,.032,WK.SCHWARZ,.18,.04,v*.08));
  return g;
}

/* Dorfmensch, dessen Teile in Kopf und Rumpf je Farbe zusammengefasst sind (weniger Zeichenaufrufe) */
function mann(k,par,x,z,dreh,o){
  const f=WK.wikinger(k,par,x,z,dreh,o);
  verschmelze(f.kopf);
  [f.kopf,f.armL,f.armR].forEach(t=>{ t.userData.lebendig=true; });
  verschmelze(f.rumpf);
  return f;
}

/* ---------- Boden, Wasser, Licht ---------- */
function landflaeche(sc,x1,x2,z1,z2){
  const t=WK.kornBild('#7c9a52',['rgba(180,204,110,.45)','rgba(60,92,36,.4)','rgba(140,108,70,.3)'],true);
  t.wrapS=t.wrapT=THREE.RepeatWrapping; t.repeat.set((x2-x1)/9,(z2-z1)/9); t.offset.set((x1/9)%1,(-z2/9)%1);
  const m=new THREE.Mesh(new THREE.PlaneGeometry(x2-x1,z2-z1),new THREE.MeshLambertMaterial({map:t})); m.rotation.x=-Math.PI/2; m.position.set((x1+x2)/2,-.012,(z1+z2)/2); m.receiveShadow=true; sc.add(m);
}
/* Sand und Wege als weiche Schichten */
function malBoden(sc,x1,x2,z1,z2,mal){
  const M=26, w=Math.round((x2-x1)*M), h=Math.round((z2-z1)*M);
  const t=bild(w,h,g=>mal(g,x=>(x-x1)*M,z=>(z-z1)*M,M));
  const m=new THREE.Mesh(new THREE.PlaneGeometry(x2-x1,z2-z1),new THREE.MeshLambertMaterial({map:t,transparent:true,depthWrite:false})); m.rotation.x=-Math.PI/2; m.position.set((x1+x2)/2,.006,(z1+z2)/2); m.receiveShadow=true; sc.add(m);
}
function wegSpur(g,X,Z,M,P,breit){
  g.lineCap='round'; g.lineJoin='round';
  [[1.35,'rgba(176,142,96,.35)'],[1,'rgba(196,162,112,.75)'],[.6,'rgba(214,184,134,.6)']].forEach(([b,f])=>{ g.strokeStyle=f; g.lineWidth=b*breit*M; g.beginPath(); g.moveTo(X(P[0][0]),Z(P[0][1])); for(let i=1;i<P.length;i++) g.lineTo(X(P[i][0]),Z(P[i][1])); g.stroke(); });
}
function boden(k,D){
  const sc=WK.freiluft(k,{ boden:false, himmelLicht:0xe8f2ff, grund:0x68705a, staerke:.78, sonne:0xffdfae, sonneStaerke:.52 });
  sc.fog=new THREE.Fog(HIMMEL,34,118);
  landflaeche(sc,-140,140,UFER,140);
  landflaeche(sc,OST,140,-34,UFER);
  malBoden(sc,-20,20,UFER,15.5,(g,X,Z,M)=>{
    /* festgetretener Sandplatz am Hafen */
    [[-6,-3.6,13,4.6],[4,-2,10,7],[-9,2,8,6],[10,-5,9,4],[1,6,9,4.5]].forEach(([x,z,rx,rz])=>{ for(let i=0;i<3;i++){ g.fillStyle='rgba(190,164,118,.3)'; g.beginPath(); g.ellipse(X(x),Z(z),rx*M*(1-i*.18),rz*M*(1-i*.18),0,0,7); g.fill(); } });
    wegSpur(g,X,Z,M,[[EX,-7],[6.5,-4],[3,-1],[1,4],[1.6,10],[1,13]],2.4);
    wegSpur(g,X,Z,M,[[JX,-7],[JX+.4,-4.6],[-2,-2.4],[3,-1]],2.2);
    wegSpur(g,X,Z,M,[[1,4],[-5,3.4],[-11,4.6],[-14,7]],1.5);
    wegSpur(g,X,Z,M,[[3,-1],[9,1.6],[16,5.4]],1.5);
    /* kleine Kiesel */
    for(let i=0;i<700;i++){ g.fillStyle=['rgba(110,100,86,.4)','rgba(150,136,110,.45)','rgba(90,78,60,.3)'][i%3]; g.beginPath(); g.ellipse(X(-18+zufall()*36),Z(-6.8+zufall()*18),1.5+zufall()*2.5,1+zufall()*1.8,zufall()*3,0,7); g.fill(); }
    /* weicher Rand nach vorn */
    g.globalCompositeOperation='destination-out'; const a=g.createLinearGradient(0,Z(10),0,Z(15.3)); a.addColorStop(0,'rgba(0,0,0,0)'); a.addColorStop(1,'rgba(0,0,0,1)'); g.fillStyle=a; g.fillRect(0,Z(10),40*M,6*M); g.globalCompositeOperation='source-over';
  });
  malBoden(sc,OST+.2,15,-31,UFER,(g,X,Z,M)=>{
    wegSpur(g,X,Z,M,[[EX,-7],[EX,-10.8],[EX+.3,-16],[EX-.6,-21],[EX+.2,-27]],2.6);
    wegSpur(g,X,Z,M,[[EX,-15],[5,-17.5],[4,-17]],1.2); wegSpur(g,X,Z,M,[[EX,-14],[11.5,-15],[13,-15]],1.2);
  });
  /* Uferkanten (Erde und Bohlen) */
  box(D,141.5,.9,.3,WK.ERDE2,(-140+OST)/2,-.47,UFER+.15);
  box(D,.3,.9,27.3,WK.ERDE2,OST+.15,-.47,(-34+UFER+.3)/2);
  box(D,138.5,.9,.3,WK.ERDE2,(OST+140)/2,-.47,-33.85);
  const bohlen=[], steine=[];
  for(let x=-26;x<OST;x+=.42) bohlen.push([x,-.36+(zufall()-.5)*.05,UFER-.04,.36,.7,.14,[WK.HOLZ2,WK.RINDE,WK.HOLZ3][Math.floor(zufall()*3)]]);
  for(let z=UFER;z>-19;z-=.42) bohlen.push([OST-.04,-.36+(zufall()-.5)*.05,z,.14,.7,.36,[WK.HOLZ2,WK.RINDE,WK.HOLZ3][Math.floor(zufall()*3)]]);
  for(let x=-70;x<-26;x+=.9){ const r=.4+zufall()*.5; steine.push([x,-.3,UFER-.1,r*1.3,r*.7,r,x%2?WK.STEIN:WK.STEIN2,zufall()*3]); }
  for(let x=2;x<44;x+=1.1){ const r=.4+zufall()*.5; steine.push([x,-.35,-34.1,r*1.3,r*.7,r,WK.STEIN2,zufall()*3]); }
  for(let z=-19.4;z>-34;z-=.8){ const r=.35+zufall()*.4; steine.push([OST,-.3,z,r,r*.7,r*1.2,WK.STEIN,zufall()*3]); }
  WK.viele(sc,GEO.box,bohlen); WK.viele(sc,GEO.sph,steine);
}

/* ---------- Wasser, Wellen, Nebel, Morgensonne ---------- */
function fjord(k){
  const sc=k.scene;
  const t=bild(512,512,g=>{ g.fillStyle='#5a8aa6'; g.fillRect(0,0,512,512);
    for(let i=0;i<260;i++){ const x=zufall()*440, y=zufall()*500, w=24+zufall()*60; g.strokeStyle=['rgba(190,222,236,.4)','rgba(40,80,110,.28)','rgba(255,232,200,.22)'][i%3]; g.lineWidth=2+zufall()*3; g.lineCap='round'; g.beginPath(); g.moveTo(x,y); g.quadraticCurveTo(x+w/2,y-6,x+w,y); g.stroke(); } });
  t.wrapS=t.wrapT=THREE.RepeatWrapping; t.repeat.set(24,24);
  const w=new THREE.Mesh(new THREE.PlaneGeometry(300,300),new THREE.MeshLambertMaterial({map:t})); w.rotation.x=-Math.PI/2; w.position.set(0,WY,-20); w.receiveShadow=true; sc.add(w);
  k.anim.push(tt=>{ t.offset.set((tt*.006)%1,Math.sin(tt*.22)*.03); });
  /* Wellenkämme, die auf das Ufer zurollen */
  for(let n=0;n<3;n++){
    const l=[];
    for(let i=0;i<70;i++){ const x=-46+zufall()*46.6, z=-34+zufall()*25.4, s=.45+zufall()*1.1; if(Math.abs(x-JX)<JB/2+s/2+.1 && z>JE-.3) continue; l.push([x,0,z,s,.07,.09,i%3?0xdcf0f8:0xb4dcea]); }
    const g=gruppe(sc,0,WY,0); const im=WK.viele(g,GEO.sph,l); im.receiveShadow=false;
    k.anim.push(tt=>{ const u=tt*.8+n*2.09; g.position.z=Math.sin(u)*.55; g.position.x=Math.cos(u*.6)*.25; g.position.y=WY-.025+Math.max(-.01,Math.sin(u+1)*.045); });
  }
  /* Schaum am Ufer */
  const schaum=gruppe(sc,0,WY,0), l=[];
  for(let x=-24;x<1;x+=.75){ if(Math.abs(x-JX)<JB/2+.3) continue; l.push([x+zufall()*.3,0,UFER-.25-zufall()*.12,.32+zufall()*.25,.04,.1,0xf2fbff]); }
  WK.viele(schaum,GEO.sph,l);
  k.anim.push(tt=>{ schaum.position.z=Math.sin(tt*1.5)*.1; schaum.position.y=WY+.01+Math.sin(tt*1.5)*.03; });
  /* ziehende Nebelschwaden */
  const nb=leuchtBild('rgba(244,248,250,.95)');
  [[-34,-20,22],[-14,-26,26],[-2,-18,14],[-26,-38,30],[4,-46,34],[-48,-30,28],[26,-48,30],[-10,-52,40],[-20,-15,12]].forEach(([x,z,b],i)=>{
    const s=new THREE.Sprite(new THREE.SpriteMaterial({map:nb,transparent:true,depthWrite:false,opacity:.5})); s.position.set(x,.5+(i%3)*.45,z); s.scale.set(b,2.2+(i%3)*.6,1); sc.add(s);
    k.anim.push(tt=>{ s.position.x=x+Math.sin(tt*.07+i*1.9)*6; s.material.opacity=.4+Math.sin(tt*.2+i)*.12; });
  });
  /* tief stehende Morgensonne */
  const so=schein(sc,'rgba(255,230,170,.95)',-30,10,-76,26); so.material.fog=false;
  const kern=new THREE.Mesh(KLEIN(),basis(0xfff4cc,{fog:false})); kern.position.set(-30,10,-76); kern.scale.setScalar(2.4); sc.add(kern);
}

/* ---------- Ferne: Berge, anderes Ufer, Inseln mit Tannen ---------- */
function tannenwald(par,orte){
  const st=[], kr=[], F=[0x2f6a42,0x3c7c4a,0x275c3c,0x4a8a50];
  orte.forEach(([x,z,h],i)=>{ st.push([x,h*.12,z,h*.05,h*.28,h*.05,WK.RINDE2]); [[.3,.42,.42],[.23,.36,.65],[.15,.3,.87]].forEach((e,j)=>kr.push([x,h*e[2],z,h*e[0],h*e[1],h*e[0],F[(i+j)%4],i])); });
  WK.viele(par,new THREE.CylinderGeometry(1,1.2,1,6),st); WK.viele(par,new THREE.ConeGeometry(1,1,8),kr);
}
function ferne(k,D){
  const sc=k.scene, berg=[], schnee=[];
  const BG=new THREE.ConeGeometry(1,1,9);
  [[-96,-58,28,19],[-70,-82,34,30],[-40,-74,24,17],[-14,-86,36,33],[18,-78,28,23],[46,-84,36,29],[78,-72,30,22],[104,-44,28,18],[-108,-24,30,20],[-92,8,26,14],[96,-6,28,16],[-56,-62,18,11],[4,-66,15,9],[62,-60,18,12],[-100,44,28,16],[98,38,28,15]].forEach(([x,z,r,h],i)=>{
    berg.push([x,h/2-1,z,r,h,r*.7,[0x5c7690,0x6a849c,0x54708a][i%3],i*.7]);
    if(h>15){ schnee.push([x,h*.84-1,z,r*.325,h*.325,r*.7*.325,0xf2f6fa,i*.7]); }
  });
  WK.viele(sc,BG,berg); WK.viele(sc,BG,schnee);
  /* bewaldetes Ufer gegenüber */
  const huegel=[], baum=[];
  for(let x=-90;x<=90;x+=11){ const z=-60+Math.sin(x*.3)*3; huegel.push([x,-.8,z,9,2.4+Math.abs(Math.sin(x))*1.6,5,x%2?0x4f7a58:0x5c8a60,0]); }
  WK.viele(sc,GEO.sph,huegel);
  for(let x=-76;x<=76;x+=1.9) baum.push([x+zufall()*1.2,-55.4+Math.sin(x*.3)*3+zufall()*1.6,2.4+zufall()*2.4]);
  /* Inseln im Fjord */
  const insel=gruppe(D,0,0,0);
  [[-27,-27,5,3],[-6,-39,6,3.2],[-45,-15,6,3.4],[-36,-44,7,4]].forEach(([x,z,r,t],i)=>{
    ball(insel,1,0x8a9086,x,WY,z,r,.9,t); ball(insel,1,0x62864a,x,WY+.45,z,r*.8,.65,t*.75); ball(insel,.8,WK.STEIN,x+r*.85,WY+.1,z+t*.3,1.2,.8,1);
    for(let j=0;j<9;j++){ const a=j*2.4, u=.15+.55*((j*37)%10)/10; baum.push([x+Math.cos(a)*r*u,z+Math.sin(a)*t*u,1.6+((j*53)%10)/6]); }
  });
  /* kleine Häuser auf der Insel und am anderen Ufer */
  WK.langhaus(insel,-27,-25.4,2.4,2.4,.4); WK.langhaus(insel,24,-52,3.4,3,0); WK.langhaus(insel,-56,-52,3.4,3,.3);
  ohneSchatten(insel);
  /* Wald hinter dem Dorf */
  for(let i=0;i<150;i++){ const x=2.5+zufall()*62, z=-33+zufall()*10; baum.push([x,z-(x>38?-zufall()*14:0),2.6+zufall()*2.4]); }
  tannenwald(sc,baum);
}

/* ---------- Steg und Boote ---------- */
function steg(k,D){
  const sc=k.scene;
  const baueSteg=(x,br,ende)=>{
    const l=[];
    for(let z=UFER+.4;z>ende+.1;z-=.44) l.push([x+(zufall()-.5)*.08,-.05,z-.22,br+(zufall()-.5)*.12,.16,.4,[0xa87a48,0x98693a,0xb58852,0x8e6234][Math.floor(zufall()*4)]]);
    WK.viele(sc,GEO.box,l);
    [-1,1].forEach(v=>{ box(D,.18,.2,UFER-ende,WK.HOLZ3,x+v*(br/2-.2),-.23,(UFER+ende)/2);
      for(let z=UFER-.5;z>=ende-.01;z-=(UFER-.5-ende)/3){ walze(D,.17,1.35,WK.RINDE2,x+v*(br/2+.08),-.3,z); ball(D,.17,WK.RINDE,x+v*(br/2+.08),.38,z,1,.5,1); } });
  };
  baueSteg(JX,JB,JE);
  baueSteg(-22.5,2.4,-13);
  /* Das Wasser ist für die Figur gesperrt, nur der Steg ist begehbar */
  const l=JX-JB/2, r=JX+JB/2;
  k.kasten((-18.6+l)/2,(UFER-14)/2,l+18.6,UFER+14);
  k.kasten((r+OST)/2,(UFER-14)/2,OST-r,UFER+14);
  k.kasten(JX,(JE-14)/2,JB,JE+14);
}
/* Boot im Wasser, das sanft schaukelt */
function schaukelboot(k,x,z,dreh,o,phase){
  const g=WK.boot(k.scene,x,WY+.12,z,dreh,o); g.rotation.order='YXZ'; verschmelze(g); ohneSchatten(g);
  k.anim.push(t=>{ g.position.y=WY+.12+Math.sin(t*1.3+phase)*.09; g.rotation.x=Math.sin(t*.9+phase)*.07; g.rotation.z=Math.sin(t*.7+phase*2)*.025; });
  return g;
}
function boote(k,D){
  /* vertäutes Boot rechts neben dem Steg, mit Leine */
  schaukelboot(k,-2.55,-13.5,-Math.PI/2,{ l:5, b:1.7, holz:0xa8703a },.8);
  strich(D,[JX+JB/2+.08,.36,-12.2],[-3.3,.34,-12.7],.035,TAU2);
  schaukelboot(k,-12.4,-16.2,.18,{ l:5.6, b:1.8, segel:true },0);
  schaukelboot(k,-1.3,-19.5,2.6,{ l:5, b:1.7, schilde:0, holz:0x7a5030 },1.7);
  schaukelboot(k,-26.2,-11.2,1.5,{ l:5.2, b:1.7 },3.1);
  schaukelboot(k,-19.2,-12.4,1.65,{ l:4.4, b:1.5, holz:0x9a6c40 },4.4);
  schaukelboot(k,-17,-31,.5,{ l:8, b:2.4, segel:true, drache:true, schilde:4 },2.2);
  /* ein Ruderboot zieht langsam über den Fjord */
  const w=gruppe(k.scene,-20,WY+.12,-22.5); w.userData.lebendig=true;
  verschmelze(WK.boot(w,0,0,0,0,{ l:4.2, b:1.5 }));
  const m=mann(null,w,-.5,0,Math.PI/2,{ gr:.8, farbe:0x4a7a4a, kappe:0x8a3a2a, bart:0x8a5a2a, ruhig:true }); m.g.position.y=.1;
  const ruder=[-1,1].map(v=>{ const a=gruppe(w,0,.7,v*.7); strich(a,[0,.1,-v*.5],[0,-.55,v*1.2],.045,WK.HELLHOLZ); box(a,.34,.06,.5,WK.HELLHOLZ,0,-.58,v*1.3).rotation.x=v*.5; verschmelze(a); return a; });
  k.anim.push(t=>{ const u=t*.07; w.position.set(-17+Math.sin(u)*15,WY+.14+Math.sin(t*1.5)*.05,-22.5+Math.cos(u*2)*1.2); w.rotation.y=Math.cos(u)>0?0:Math.PI; ruder.forEach(a=>{ a.rotation.z=Math.sin(t*2.2)*.45; }); });
  ohneSchatten(w);
}

/* ---------- Ausgang: das Hafentor ---------- */
function hafentor(k,D){
  const sc=k.scene, st=[], kopf=[], F=[0x9a6a3a,0x8a5a30,0xa87644,0x7e522c];
  const pfahl=(x,z,h,i)=>{ st.push([x,h/2-.1,z,.27,h+.2,.27,F[i%4]]); kopf.push([x,h,z,.27,.2,.27,F[(i+1)%4]]); };
  let i=0;
  for(let x=OST+.45;x<EX-2.45;x+=.52,i++) pfahl(x,ZF,2.55+Math.sin(i*1.7)*.16,i);
  for(let x=EX+2.7;x<44;x+=.52,i++) pfahl(x,ZF,2.55+Math.sin(i*1.7)*.16,i);
  for(let z=ZF-.52;z>-18.6;z-=.52,i++) pfahl(OST+.45,z,2.3+Math.sin(i*1.9)*.15,i);
  WK.viele(sc,new THREE.CylinderGeometry(1,1,1,10),st).castShadow=true; WK.viele(sc,GEO.sph,kopf);
  /* Querbalken vor dem Zaun */
  [.65,1.9].forEach(y=>{ box(D,EX-2.3-OST-.2,.16,.12,WK.HOLZ3,(OST+.2+EX-2.3)/2,y,ZF+.29); box(D,44-EX-2.5,.16,.12,WK.HOLZ3,(44+EX+2.5)/2,y,ZF+.29); });
  /* dicke Torpfosten mit Balken */
  [-1,1].forEach(v=>{ const x=EX+v*2.18; rohr(D,.38,.44,4.3,WK.HOLZ2,x,2.15,ZF,14); ball(D,.42,WK.HOLZ,x,4.42,ZF,1,.75,1); [.5,2.9,3.75].forEach(y=>ring(D,.43,.055,y===2.9?WK.GOLD:WK.HOLZ3,x,y,ZF).rotation.x=Math.PI/2); });
  box(D,5.4,.42,.55,WK.HOLZ3,EX,3.82,ZF); box(D,5.0,.1,.62,WK.HOLZ,EX,4.07,ZF);
  [-1.65,-1.1,1.1,1.65].forEach((a,j)=>WK.rune(D,j*2+1,EX+a,3.82,ZF+.31,.32,WK.CREME));
  /* Wappentafel mit Schiff */
  walze(D,.55,.14,0x35648e,EX,4.45,ZF+.2).rotation.x=Math.PI/2; ring(D,.55,.07,WK.GOLD,EX,4.45,ZF+.29);
  platte(D,[[-.4,-.06],[.4,-.06],[.24,-.26],[-.24,-.26]],.05,WK.GOLD,EX,4.43,ZF+.28); box(D,.05,.5,.05,WK.GOLD,EX,4.6,ZF+.31); platte(D,[[0,0],[.3,0],[0,.36]],.04,WK.CREME,EX+.04,4.46,ZF+.28);
  /* zwei Torflügel */
  const fluegel=[-1,1].map(v=>{
    const f=gruppe(sc,EX+v*1.78,0,ZF), r=-v;
    for(let j=0;j<5;j++){ const x=r*(.18+j*.35), h=3.0+Math.sin((j+.5)/5*Math.PI*.5)*.38; box(f,.33,h,.2,j%2?0xb07c46:0xc28e54,x,h/2+.05,0); walze(f,.165,.2,j%2?0xb07c46:0xc28e54,x,h+.05,0).rotation.x=Math.PI/2; }
    [.6,2.65].forEach(y=>{ box(f,1.72,.22,.08,WK.EISEN,r*.88,y,.13); for(let j=0;j<5;j++) ball(f,.05,WK.METALL,r*(.18+j*.35),y,.18); });
    strich(f,[r*.15,.7,.13],[r*1.6,2.55,.13],.07,WK.HOLZ3);
    ring(f,.17,.035,WK.GOLD,r*1.45,1.35,.18);
    verschmelze(f); return f; });
  const schloss=gruppe(sc,EX,2.0,ZF+.38);
  box(schloss,1.6,.14,.08,WK.METALL2,0,.12,-.1);
  WK.zahlenschloss(schloss,0,0,.05).scale.setScalar(1.35);
  const tuer=ausgang(k,{ steh:[EX-1.4,-8.7], durch:[EX,-16.5], treffer:{x:EX,y:2.1,z:ZF+.2,b:4,h:4.2,t:1}, name:'Hafentor', einfach:'Tor zum Dorf', schildOben:[EX,5.4,ZF+.5], glanz:[EX+.65,2.05,ZF+1],
    blick:{ pitch:.4, zoom:.9 }, losNach:1.4, warte:.4,
    bewege:auf=>{ fluegel[0].rotation.y=auf*1.75; fluegel[1].rotation.y=-auf*1.75; const s=Math.max(0,1-auf*2.4); schloss.visible=s>.02; schloss.scale.setScalar(Math.max(.02,s)); schloss.position.y=2-(1-s)*1.2; } });
  k.kasten((OST+18.5)/2,(ZF+.4-14)/2,18.5-OST,ZF+.4+14);
  [-1,1].forEach(v=>k.kreis(EX+v*2.18,ZF+.05,.48));
  return tuer;
}
/* ein gehender Mensch: außen läuft (Blick nach +x), innen die Figur */
function spaziergang(k,punkte,tempo,start,o,buendel){
  const g=gruppe(k.scene,punkte[0][0],0,punkte[0][1]); g.userData.lebendig=true;
  const m=mann(k,g,0,0,Math.PI/2,o);
  if(buendel!==undefined){ const b=gruppe(m.rumpf,0,1.15,.45); walze(b,.2,.75,buendel,0,0,0).rotation.z=Math.PI/2; [-.2,.2].forEach(x=>walze(b,.215,.07,WK.CREME,x,0,0).rotation.z=Math.PI/2); verschmelze(b); }
  laeufer(k,g,punkte,tempo,start,7);
  return g;
}
function dorf(k,D){
  const G=gruppe(D,0,0,0);
  WK.langhaus(G,3.9,-20.2,3.8,4.6,.4,0x9a7c34);
  WK.langhaus(G,13.3,-17.4,4.6,4.4,-.45,0x7c8a3a);
  WK.langhaus(G,7.7,-30,5.6,4.4,0,0x8a6a34);
  WK.langhaus(G,19.5,-24,5,5,-.2); WK.langhaus(G,28,-16.5,5,4.6,-.55,0x7c8a3a); WK.langhaus(G,37,-22,5.4,5,-.3,0x9a7c34);
  [[5.6,-14.2,.5],[11,-13.4,.45],[11.2,-22,.6],[4.6,-25.4,.55],[15.8,-14,.5],[23,-14,.6],[33,-13.6,.5]].forEach(([x,z,r],i)=>WK.busch(G,x,z,r,i%2?WK.LAUB:WK.LAUB3));
  ohneSchatten(spaziergang(k,[[8.7,-14.5],[8.1,-25],[7.2,-25],[7.5,-14.5]],1.1,2,{ farbe:0xa8482e, rock:true, zoepfe:true, haar:0xd8a038, gr:.95 },0xd8c8a0));
  ohneSchatten(mann(k,k.scene,9.5,-13.5,-.4,{ farbe:0x3a7a5a, bart:0x6a3a14, haar:0x6a3a14, winkt:true, phase:1 }).g);
  rauch(k,13.3,4.3,-17.4); rauch(k,3.9,3.7,-20.2);
}
function rauch(k,x,y,z){
  const m=basis(0xf4f4f2,{transparent:true,opacity:.5,depthWrite:false});
  const P=[0,1,2,3].map(i=>ball(k.scene,.3,m,x,y,z)); P.forEach(p=>p.castShadow=false);
  k.anim.push(t=>P.forEach((p,i)=>{ const u=(t*.12+i*.25)%1; p.position.set(x+u*u*1.6+Math.sin(t+i)*.12,y+u*2.6,z); p.scale.setScalar(.14+Math.sin(u*Math.PI)*.34); }));
}

/* ---------- Rechts, links und vorn: Häuser, Bäume, Wiese (außerhalb des Spielfelds) ---------- */
function ringsum(k){
  const sc=k.scene;
  [-1,1].forEach(v=>{
    const w=k.wand(v<0?'links':'rechts'), g=gruppe(w,0,0,0);
    WK.langhaus(g,v*23.5,-2.2,4.4,4.6,-v*1.15,v<0?0x8a7a3a:0x9a7c34); WK.langhaus(g,v*24.6,7.4,4.8,4.4,-v*1.35,0x7c8a3a); WK.langhaus(g,v*31,.6,5,5,-v*.9);
    [[19.8,-5.2,.7],[20,2.4,.55],[20.4,12.6,.8],[22,16,.6],[26,2.8,.7],[28,13,.9],[21,-8.9,.6]].forEach(([x,z,r],i)=>{ if(v<0 && z<-6.5) return; /* links liegt dort das Wasser */ WK.busch(g,v*x,z,r,i%2?WK.LAUB:WK.LAUB3); });
    [[19.7,5.2,.5],[21.4,10.6,.6],[20.6,-1.4,.35]].forEach(([x,z,r])=>WK.stein(g,v*x,z,r));
    /* Weidezaun */
    for(let z=-4;z<=12;z+=1.4){ walze(g,.09,.8,WK.RINDE,v*19.1,.4,z); ball(g,.09,WK.RINDE,v*19.1,.8,z); }
    [.32,.62].forEach(y=>box(g,.07,.09,16,WK.RINDE2,v*19.1,y,4));
    ohneSchatten(g); WK.sparsam(g);
    const baum=[];
    for(let x=29;x<80;x+=4.2) for(let z=-5;z<44;z+=4.4){ const px=v*(x+zufall()*2.6), pz=z+zufall()*2.8; if(x<36 && Math.abs(pz-.6)<5) continue; baum.push([px,pz,2.8+zufall()*3.4]); }
    tannenwald(w,baum);
    const halm=[], blume=[];
    for(let i=0;i<260;i++){ const x=v*(18.4+zufall()*16), z=-6.4+zufall()*28; halm.push([x,.1,z,.05,.2+zufall()*.14,.05,[WK.LAUB,WK.LAUB2,WK.MOOS2][i%3],0,(zufall()-.5)*.5,(zufall()-.5)*.5]); if(i%4===0) blume.push([x+.3,.14,z,.08,.06,.08,[WK.WEISS,WK.GELB,0xb08ae0][i%3]]); }
    WK.viele(w,GEO.cone,halm); WK.viele(w,GEO.sph,blume);
  });
  /* vorn nur niedrig: Büsche, Steine, Gras */
  const g=gruppe(sc,0,0,0);
  for(let x=-40;x<=40;x+=3.3){ const z=15.2+zufall()*3; WK.busch(g,x+zufall(),z,.35+zufall()*.35,[WK.LAUB,WK.LAUB3,0x5c8c3c][Math.floor(zufall()*3)]); if(x%2) WK.stein(g,x+1.6,z+3+zufall()*4,.3+zufall()*.4,false); WK.busch(g,x+1.4,23+zufall()*8,.5+zufall()*.5,WK.LAUB3); }
  ohneSchatten(g); WK.sparsam(g);
  WK.wiesenschmuck(sc,-30,30,13.8,32,420,90);
}

/* ---------- Ausstattung auf dem Hafenplatz ---------- */
/* Marktstand mit gestreiftem Dach, Händlerin dahinter */
function marktstand(k,D){
  const x=12.4, z=-7.6, g=gruppe(D,x,0,z);
  box(g,3.1,.14,1.1,WK.HELLHOLZ,0,.98,.4); box(g,2.95,.55,.08,0x3a6a8a,0,.62,.92);
  [-1.4,1.4].forEach(a=>[.02,.8].forEach(b=>box(g,.14,.95,.14,WK.HOLZ2,a,.47,b)));
  [-1.55,1.55].forEach(a=>{ walze(g,.07,3.05,WK.HOLZ2,a,1.52,-.85); walze(g,.07,3.38,WK.HOLZ2,a,1.69,.9); });
  const dach=gruppe(g,0,3.23,.04); dach.rotation.x=-.19; for(let i=0;i<8;i++) box(dach,.43,.08,2.2,i%2?WK.CREME:0xb04430,-1.5+i*.43,0,0);
  for(let i=0;i<8;i++) kegel(g,.18,.18,i%2?WK.CREME:0xb04430,-1.5+i*.43,3.33,1.12).rotation.x=Math.PI;
  /* Tonkrüge links, Stoffballen, Brot und Äpfel rechts neben der Händlerin */
  [[-1.25,.4,1.1],[-.95,.72,.8],[-.72,.28,.65]].forEach(([a,b,s],i)=>{ const c=[0xb8683a,0x8a4a2a,0xc87c48][i]; ball(g,.2*s,c,a,1.05+.2*s,b,1,1.15,1); walze(g,.075*s,.16*s,c,a,1.05+.45*s,b); ring(g,.08*s,.025,c,a,1.05+.53*s,b).rotation.x=Math.PI/2; });
  [0x4a8a5a,0xd8a838,0x6a4a9a].forEach((c,i)=>walze(g,.12,.62,c,.72,1.17+(i===2?.2:0),[.22,.5,.36][i]).rotation.z=Math.PI/2);
  [[1.3,.2],[1.32,.5]].forEach(([a,b])=>ball(g,.17,0xc88a3c,a,1.15,b,1.25,.65,.85));
  [[1.15,.78],[1.32,.82],[.98,.8],[1.2,.9]].forEach(([a,b],i)=>ball(g,.085,i%2?0xc8362a:0x9ab83a,a,1.13+(i===3?.11:0),b));
  mann(k,k.scene,x-.15,z-.4,.1,{ farbe:0x8a3a6a, rock:true, zoepfe:true, haar:0xe0a830, gr:1.02, phase:2 });
  k.kasten(x,z+.05,3.4,2.1);
  mann(k,k.scene,15.4,-7.9,-.9,{ farbe:0x4a6a3a, bart:0x8a4a1c, haar:0x8a4a1c, kappe:0x6a4a2a, phase:4 }); k.kreis(15.4,-7.9,.45);
}
function holzstapel(g,k,x,z){
  const s=gruppe(g,x,0,z);
  [[0,4],[1,3],[2,2]].forEach(([r,n])=>{ for(let i=0;i<n;i++){ const a=(i-(n-1)/2)*.46; walze(s,.22,1.5,i%2?WK.RINDE:WK.RINDE2,a,.22+r*.38,0).rotation.x=Math.PI/2; walze(s,.17,1.53,WK.HELLHOLZ,a,.22+r*.38,0).rotation.x=Math.PI/2; ring(s,.09,.012,WK.HOLZ,a,.22+r*.38,.775); } });
  k.kasten(x,z,2,1.7);
}
/* Ruder liegen waagerecht auf einem Holzgestell, flache Blätter abwechselnd links und rechts */
function ruderstaender(g,k,x,z){
  const s=gruppe(g,x,0,z);
  [-.62,.62].forEach(a=>{ box(s,.16,1.5,.16,WK.HOLZ3,a,.75,-.1); box(s,.2,.1,.8,WK.HOLZ3,a,.05,.05); [.34,.64,.94,1.24].forEach(y=>box(s,.12,.08,.36,WK.HOLZ3,a,y,.1)); });
  [.43,.73,1.03,1.33].forEach((y,i)=>{ const v=i%2?-1:1;
    box(s,1.9,.08,.09,WK.HELLHOLZ,-v*.3,y,.16); box(s,.14,.12,.12,WK.HOLZ2,-v*1.27,y,.16);
    box(s,.78,.2,.05,0xa87a48,v*.98,y,.18); walze(s,.1,.05,0xa87a48,v*1.37,y,.18).rotation.x=Math.PI/2; box(s,.7,.025,.06,WK.HELLHOLZ,v*.95,y,.185); });
  k.kasten(x,z,3,.9);
}
function wimpel(k,D,x,z,farbe,phase){
  walze(D,.08,3.6,WK.HOLZ2,x,1.8,z); ball(D,.13,WK.GOLD,x,3.68,z);
  const f=gruppe(k.scene,x,3.35,z); f.userData.lebendig=true;
  platte(f,[[0,.22],[1.15,0],[0,-.32]],.04,farbe,.06,0,-.02); platte(f,[[0,.04],[.6,-.04],[0,-.14]],.05,WK.CREME,.07,0,-.025);
  k.anim.push(t=>{ f.rotation.y=-.35+Math.sin(t*2.4+phase)*.3; f.rotation.x=Math.sin(t*5+phase)*.08; });
  k.kreis(x,z,.2);
}
function beet(g,k,x,z,art){
  const s=gruppe(g,x,0,z); box(s,2.6,.16,1.3,WK.ERDE2,0,.08,0); [-.7,.7].forEach(b=>box(s,2.75,.24,.1,WK.HOLZ2,0,.12,b)); [-1.35,1.35].forEach(a=>box(s,.1,.24,1.45,WK.HOLZ2,a,.12,0));
  for(let i=0;i<4;i++) for(let j=0;j<2;j++){ const a=-.95+i*.63, b=-.3+j*.6; if(art){ ball(s,.17,0x6aa848,a,.27,b,1,.8,1); ball(s,.11,0x9ac860,a,.38,b); } else { [-.07,.07,0].forEach((c,n)=>kegel(s,.05,.38+n*.05,WK.LAUB2,a+c,.34,b+c*.5)); ball(s,.07,WK.ORANGE,a,.19,b+.12); } }
  k.kasten(x,z,2.8,1.5);
}
function bank(g,k,x,z){
  const s=gruppe(g,x,0,z); box(s,2.2,.14,.55,WK.HOLZ,0,.55,0); [-.85,.85].forEach(a=>box(s,.18,.5,.45,WK.HOLZ3,a,.25,0)); box(s,2.2,.18,.1,WK.HOLZ,0,.95,.26); [-.85,.85].forEach(a=>box(s,.12,.5,.1,WK.HOLZ3,a,.78,.27));
  k.kasten(x,z,2.3,.7);
}
function ausstattung(k,D){
  const sc=k.scene;
  /* zwei Langhäuser in den vorderen Ecken */
  [[-15.6,10.4,.35,0x8a7a3a],[15.7,10.3,-.35,0x9a7c34]].forEach(([x,z,d,dach])=>{ const g=gruppe(sc,0,0,0); WK.langhaus(g,x,z,3.9,3.6,d,dach); verschmelze(g); k.verdecker(g,x,z,2.2); k.kasten(x,z,4.7,4.4); });
  marktstand(k,D);
  const g=gruppe(D,0,0,0);
  holzstapel(g,k,-16.6,-2.2); ruderstaender(g,k,-16.2,-6.1); holzstapel(g,k,16.7,-.8);
  beet(g,k,-8.4,11.8,true); beet(g,k,-4.4,11.8,false); beet(g,k,9.8,11.8,true); beet(g,k,-1.6,6.8,false);
  bank(g,k,3.8,12.2); bank(g,k,-16.8,6);
  wimpel(k,D,4.9,-9.7,0xb8402e,0); wimpel(k,D,11,-9.7,0x2e6a9a,1.6); wimpel(k,D,-17.2,-.1,0xd89a20,3);
  [[-17.2,-4.3,.45],[17.2,-8.9,.55],[17.3,2.4,.5],[17.1,5.2,.45],[-17.2,3.9,.4],[-12.3,12.4,.5],[-1,12.6,.45],[1.8,12.7,.35],[13,12.5,.5],[7.2,12.7,.4]].forEach(([x,z,r],i)=>{ WK.busch(g,x,z,r,[0x5c9c3c,0x4c8838,0x72b048][i%3]); k.kreis(x,z,r*1.3); });
  [[-10.2,-6.4,.28],[-17,-.1,.22],[.4,-6.3,.26],[17.2,-4.9,.35],[6.6,1.2,.2],[-13.8,7.4,.24]].forEach(([x,z,r])=>{ WK.stein(g,x,z,r,false); k.kreis(x,z,r*1.25); });
  /* flacher Bohlenweg vom Platz nach vorn */
  const bohlen=[], WEG=[[3,-.6],[1.3,3.2],[1.1,7],[1.8,12]];
  for(let i=0;i<WEG.length-1;i++){ const a=WEG[i], b=WEG[i+1], l=Math.hypot(b[0]-a[0],b[1]-a[1]), n=Math.floor(l/.55), dreh=Math.atan2(b[0]-a[0],b[1]-a[1]);
    for(let j=0;j<n;j++){ const u=(j+.5)/n; bohlen.push([a[0]+(b[0]-a[0])*u,.02,a[1]+(b[1]-a[1])*u,1.6+zufall()*.3,.05,.4,[0x98693a,0xa87a48,0x8a5e34][(i+j)%3],dreh+(zufall()-.5)*.1]); } }
  WK.viele(sc,GEO.box,bohlen).castShadow=false;
  /* Gras und Blumen am Rand und vorn neben dem Weg (flach) */
  const wegfrei=(x,z)=>x<-.2||x>3.4;
  const frei=(x,z)=>(Math.abs(x)>13.5||z>8.6||(x>-4.6&&x<7.5&&z>1.6&&wegfrei(x,z))) && !gegenstaende.some(d=>Math.hypot(d.x-x,d.z-z)<2);
  WK.wiesenschmuck(sc,-17.8,17.8,-6.4,13.4,620,120,frei);
}

/* ---------- Tiere und Leute ---------- */
function huhn(k,punkte,tempo,start,farbe){
  const g=gruppe(k.scene,punkte[0][0],0,punkte[0][1]); g.userData.lebendig=true; const r=gruppe(g,0,0,0);
  ball(r,.22,farbe,0,.3,0,1.3,1,.9); ball(r,.13,farbe,.25,.52,0); kegel(r,.045,.13,WK.GELB,.4,.5,0).rotation.z=-Math.PI/2; ball(r,.055,WK.ROT,.26,.66,0,1.2,1,.5); ball(r,.035,WK.ROT,.34,.43,0);
  [-1,1].forEach(v=>{ ball(r,.022,WK.SCHWARZ,.32,.55,v*.1); strich(r,[0,.15,v*.08],[.02,0,v*.08],.016,WK.ORANGE); box(r,.11,.025,.07,WK.ORANGE,.06,.015,v*.08); ball(r,.11,farbe,-.03,.32,v*.18,1.3,.8,.35); });
  platte(r,[[0,0],[-.26,.26],[-.1,-.04]],.1,farbe,-.22,.34,-.05);
  verschmelze(r); laeufer(k,g,punkte,tempo,start,11);
}
function leben(k){
  /* Fischer am Netzplatz und ein winkendes Kind */
  mann(k,k.scene,-15.9,-4.4,.9,{ farbe:0x2e5a7a, bart:0xb8601c, kappe:0x8a3a2a, phase:.5 }); k.kreis(-15.9,-4.4,.45);
  mann(k,k.scene,5.1,-6,-.15,{ farbe:0xd89a20, gr:.68, haar:0x8a4a1c, winkt:true, phase:3 }); k.kreis(5.1,-6,.35);
  spaziergang(k,[[8,-1],[10.6,1],[9,3],[3.4,2.6],[4.4,.2]],1.2,0,{ farbe:0x3a8a5a, rock:true, haar:0x6a3a14, zoepfe:true },0xb04430);
  spaziergang(k,[[-11.8,8.4],[-4,7.8],[-2.4,2.4],[-5.6,2.6],[-11,3.4]],1,9,{ farbe:0xa86a2a, bart:0x5a3a14, haar:0x5a3a14, kappe:0x3a5a3a },0x4a6a9a);
  katze(k,[[-4.4,5],[-4,9.4],[-.6,10],[2.4,8.4],[1.4,4],[-1.4,4.4]],1.1);
  huhn(k,[[10.2,8.2],[12.2,9],[10.8,10.2],[9.2,9]],.6,0,0xb86a30);
  huhn(k,[[3.4,4.6],[4.4,2.8],[3,1.8],[1.4,3]],.45,2,0xf4ecd6);
  huhn(k,[[-12.4,8.8],[-10.4,9.4],[-11.2,10.8],[-12.4,10]],.55,1,0xf4ecd6);
  /* Möwen in der Luft */
  [[-8,5.6,-13,4.5,.4,0,1.2],[-17,7,-19,7,.28,2,1.3],[2,5.8,-16,5,.34,4,1.1],[-28,8,-30,9,.22,3,1.5],[11,7.4,-22,6,.3,5,1.1]].forEach(a=>ohneSchatten(WK.flugmoewe(k,a[0],a[1],a[2],a[3],a[4],a[5],a[6]).g));
}

/* ---------- Gegenstände ---------- */
/* 1 Fischernetz an einem Gestell */
function fischernetz(g,k){
  [-1.65,1.65].forEach(x=>{ walze(g,.13,3,WK.HOLZ2,x,1.5,0); ball(g,.15,WK.HOLZ,x,3.02,0,1,.7,1); strich(g,[x,.9,0],[x,0,-.6],.07,WK.HOLZ3); box(g,.4,.14,.5,WK.HOLZ3,x,.07,.05); });
  walze(g,.08,3.7,WK.HOLZ3,0,2.82,0).rotation.z=Math.PI/2;
  const n=gruppe(g,0,2.74,.06); n.userData.lebendig=true; const r=gruppe(n,0,0,0);
  const N=11, M=7, P=(i,j)=>{ const x=-1.45+2.9*i/N, s=Math.sin(i/N*Math.PI); return [x*(1-.04*j/M),-j/M*(1.75+s*.55),Math.sin(j/M*Math.PI)*.12*s]; };
  for(let i=0;i<=N;i++) for(let j=0;j<M;j++) strich(r,P(i,j),P(i,j+1),.018,NETZ);
  for(let j=1;j<=M;j++) for(let i=0;i<N;i++) strich(r,P(i,j),P(i+1,j),j===M?.035:.018,j===M?TAU2:NETZ);
  /* bunte Schwimmer oben, kleine Steine unten, ein Fisch im Netz */
  for(let i=0;i<=N;i+=2){ ball(r,.12,i%4?WK.GELB:0xe0482e,P(i,0)[0],-.04,.06,1,1.25,1); const u=P(i,M); ball(r,.08,WK.STEIN2,u[0],u[1]-.05,u[2]); }
  fisch(r,-.35,-1.25,.2,1.15,0x7ab0d0).rotation.z=.35;
  verschmelze(r);
  k.anim.push(t=>{ n.rotation.x=Math.sin(t*1.2)*.04; });
}
/* 2 Möwe auf dem Pfahl */
function moewenpfahl(g,k){
  rohr(g,.25,.3,2.75,WK.RINDE,0,.7,0,14); walze(g,.32,.14,WK.HELLHOLZ,0,2.12,0);
  [1.45,1.72].forEach((y,i)=>ring(g,.28,.07,i?WK.CREME:WK.ROT,0,y,0).rotation.x=Math.PI/2);
  const m=WK.moewe(g,0,2.18,0,-.9,{ gr:1.9 });
  k.anim.push(t=>{ const f=Math.max(0,Math.sin(t*.7)-.75)*4, a=Math.abs(Math.sin(t*11))*f*.8; m.fluegel[0].rotation.x=-a; m.fluegel[1].rotation.x=a; m.g.position.y=2.18+f*.1; m.g.rotation.y=-.9+Math.sin(t*.45)*.35; });
}
/* 3 Fischreuse: geflochtener Fangkorb auf zwei Hölzern */
function reuse(g,k){
  [-.75,.7].forEach(x=>box(g,.24,.2,1.45,WK.HOLZ2,x,.1,0));
  const R=x=> x<-.4 ? .62+(x+1.25)*.12 : .72-(x+.4)*.26, X=[-1.25,-.9,-.5,-.1,.3,.7,1.05,1.32], Y=.86;
  X.forEach((x,i)=>{ ring(g,R(x),i===0?.08:.045,i===0?FLECHT2:FLECHT,x,Y,0).rotation.y=Math.PI/2; });
  for(let j=0;j<12;j++){ const a=j/12*6.283; for(let i=0;i<X.length-1;i++) strich(g,[X[i],Y+Math.sin(a)*R(X[i]),Math.cos(a)*R(X[i])],[X[i+1],Y+Math.sin(a)*R(X[i+1]),Math.cos(a)*R(X[i+1])],.03,j%2?FLECHT:FLECHT2); }
  /* Trichter als Eingang und zugebundene Spitze */
  for(let j=0;j<10;j++){ const a=j/10*6.283; strich(g,[-1.25,Y+Math.sin(a)*.62,Math.cos(a)*.62],[-.6,Y+Math.sin(a)*.2,Math.cos(a)*.2],.022,FLECHT2); strich(g,[1.32,Y+Math.sin(a)*R(1.32),Math.cos(a)*R(1.32)],[1.62,Y,0],.025,FLECHT); }
  ring(g,.2,.035,FLECHT2,-.6,Y,0).rotation.y=Math.PI/2; ball(g,.11,TAU2,1.64,Y,0);
  const f=gruppe(g,.1,Y-.12,0); f.userData.lebendig=true; const r=gruppe(f,0,0,0); fisch(r,0,0,0,1.25,0x6aa8d0); verschmelze(r);
  k.anim.push(t=>{ f.rotation.y=Math.sin(t*3)*.18; f.position.x=.1+Math.sin(t*.8)*.12; });
}
/* 4 Fischerboot, an Land gezogen */
function fischerboot(g){
  [-1.5,1.3].forEach(x=>{ walze(g,.16,2.3,WK.RINDE,x,.16,0).rotation.x=Math.PI/2; });
  [-1,1].forEach(v=>[-.9,.8].forEach(x=>strich(g,[x,0,v*1.1],[x,.75,v*.82],.08,WK.HOLZ3)));
  WK.boot(g,0,.45,0,0,{ l:5.2, b:1.9, holz:0xb0763c });
  walze(g,.09,3.1,WK.HOLZ3,.25,2.1,-.05); walze(g,.055,1.75,WK.HOLZ3,1.05,1.65,-.05).rotation.z=Math.PI/2;
  platte(g,[[0,0],[1.55,0],[0,1.8]],.05,WK.CREME,.36,1.74,-.07);
  platte(g,[[0,.45],[1.16,.45],[.82,.85],[0,.85]],.08,WK.ROT,.36,1.74,-.085);
  platte(g,[[0,0],[.5,-.17],[0,-.34]],.04,WK.BLAU,.3,3.68,-.07);
  /* Ruder und ein Eimerchen im Boot */
  strich(g,[-2.1,1.05,.4],[-.3,1.2,.75],.055,WK.HELLHOLZ); ball(g,.18,WK.HELLHOLZ,-2.2,1.04,.39,2,.3,1);
  box(g,.3,.1,1.5,WK.HOLZ3,-.8,.98,0);
  WK.schild(g,1.25,.78,.99,.32,WK.BLAU,WK.CREME);
}
/* 5 Heringsfass */
function heringsfass(g){
  rohr(g,.72,.58,.72,0xa87040,0,.36,0,20); rohr(g,.58,.72,.72,0xa87040,0,1.08,0,20);
  for(let i=0;i<18;i++){ const a=i/18*6.283, s=Math.sin(a), c=Math.cos(a); strich(g,[s*.585,.02,c*.585],[s*.722,.72,c*.722],.012,WK.HOLZ3); strich(g,[s*.722,.72,c*.722],[s*.585,1.43,c*.585],.012,WK.HOLZ3); }
  [[.16,.625],[.45,.69],[.99,.69],[1.3,.625]].forEach(([y,r])=>ring(g,r,.04,WK.EISEN,0,y,0).rotation.x=Math.PI/2);
  walze(g,.55,.05,WK.HOLZ2,0,1.45,0); ring(g,.58,.05,WK.HELLHOLZ,0,1.45,0).rotation.x=Math.PI/2;
  /* Heringe schauen oben heraus */
  [[-.25,.05,1.35],[.05,-.2,1.75],[.28,.1,1.2],[0,.25,1.55]].forEach(([x,z,w],i)=>{ const f=fisch(g,x,1.72,z,.95,i%2?0x7a9cb4:0xa8c8dc); f.rotation.z=-w; f.rotation.y=i*.35-.5; });
  /* Zeichen mit Fisch vorn am Fass */
  walze(g,.3,.05,WK.CREME,0,.72,.725).rotation.x=Math.PI/2; fisch(g,.04,.72,.76,.82,0x2e6a9a);
}
/* 6 Handelstafel mit Bildern der Waren */
function handelstafel(g){
  [-1.15,1.15].forEach(x=>{ walze(g,.1,2.5,WK.HOLZ2,x,1.25,-.06); });
  box(g,2.3,1.5,.14,WK.HOLZ,0,1.55,0);
  const t=bild(512,320,c=>{ c.fillStyle='#e8cf98'; c.fillRect(0,0,512,320); c.strokeStyle='#7a4c22'; c.lineWidth=8; c.beginPath(); c.moveTo(256,14); c.lineTo(256,306); c.moveTo(14,160); c.lineTo(498,160); c.stroke();
    /* Stoffballen */
    ['#b8402e','#3a6a9a','#4a8a4a'].forEach((f,i)=>{ c.fillStyle=f; c.fillRect(60+i*12,34+i*34,118,30); c.fillStyle='#fff2d0'; c.beginPath(); c.arc(178+i*12,49+i*34,15,0,7); c.fill(); c.fillStyle=f; c.beginPath(); c.arc(178+i*12,49+i*34,6,0,7); c.fill(); });
    /* Bernstein */
    [[350,80,34],[420,100,26],[390,46,20]].forEach(([x,y,r])=>{ c.fillStyle='#e8901c'; c.beginPath(); c.ellipse(x,y,r,r*.82,.5,0,7); c.fill(); c.fillStyle='#ffd070'; c.beginPath(); c.arc(x-r*.3,y-r*.3,r*.28,0,7); c.fill(); });
    /* Silbermünzen */
    [[90,240,36],[150,262,32],[162,208,26]].forEach(([x,y,r])=>{ c.fillStyle='#dfe4ea'; c.strokeStyle='#6a747e'; c.lineWidth=6; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke(); c.beginPath(); c.arc(x,y,r*.5,0,7); c.stroke(); });
    /* Krug */
    c.fillStyle='#b8622e'; c.beginPath(); c.ellipse(372,246,52,48,0,0,7); c.fill(); c.fillRect(350,178,44,40); c.fillRect(340,172,64,14); c.strokeStyle='#b8622e'; c.lineWidth=12; c.beginPath(); c.arc(420,222,24,-1.6,1.4); c.stroke(); c.fillStyle='#f0d8a0'; c.fillRect(326,238,92,10); });
  WK.tafel(g,t,2.08,1.3,0,1.55,.085);
  box(g,2.45,.13,.24,WK.HOLZ3,0,.84,.02); box(g,2.45,.13,.24,WK.HOLZ3,0,2.26,.02); [-1.12,1.12].forEach(x=>box(g,.13,1.5,.24,WK.HOLZ3,x,1.55,.02));
  [-1,1].forEach(v=>{ box(g,1.45,.14,.6,0x7a5c2c,v*.66,2.62,0).rotation.z=-v*.26; }); ball(g,.11,WK.GOLD,0,2.86,0);
}
/* 7 Taurolle: dickes Seil in Ringen aufgeschossen */
function taurolle(g){
  const HELL=0xeccb86;
  walze(g,1.08,.06,WK.HOLZ3,0,.03,0);
  /* Schnecke aus einem Seil: außen eine Lage, innen eine zweite darauf */
  const schnecke=(r0,r1,runden,y0,y1,start)=>{ const N=Math.round(runden*18), P=i=>{ const u=i/N, a=start+u*runden*6.283, r=r0+(r1-r0)*u; return [Math.cos(a)*r,y0+(y1-y0)*u,Math.sin(a)*r]; };
    for(let i=0;i<N;i++){ const a=P(i), b=P(i+1), c=Math.floor(i/18)%2?TAU:HELL; strich(g,a,b,.1,c); ball(g,.1,c,b[0],b[1],b[2]);
      if(i%2===0){ const l=Math.hypot(a[0],a[2])||1, nx=a[0]/l, nz=a[2]/l; strich(g,[a[0]-nx*.07,a[1]+.085,a[2]-nz*.07],[b[0]+nx*.07,b[1]+.085,b[2]+nz*.07],.014,TAU2); } }
    return P(N); };
  schnecke(.2,.9,3,.18,.16,0);
  const innen=schnecke(.16,.55,1.7,.4,.36,1.2);
  ball(g,.11,HELL,innen[0],innen[1],innen[2]);
  /* loses Ende vom äußeren Ring weg nach vorn, mit Knoten und Fransen */
  const P=[[.9,.16,0],[.96,.14,.45],[.72,.13,.92],[.25,.13,1.22],[-.3,.13,1.16],[-.72,.13,1.34],[-1.12,.13,1.24]];
  for(let i=0;i<P.length-1;i++){ strich(g,P[i],P[i+1],.1,HELL); ball(g,.1,HELL,P[i+1][0],P[i+1][1],P[i+1][2]); }
  ball(g,.17,TAU2,-1.18,.17,1.23); [-.17,0,.17].forEach(a=>strich(g,[-1.25,.15,1.23],[-1.58,.09,1.2+a],.035,HELL));
  WK.sparsam(g);
}
/* 8 Handelskiste */
function handelskiste(g){
  box(g,1.8,.85,1.05,0x8a5228,0,.48,0); [-.5,.5].forEach(z=>[-.86,.86].forEach(x=>box(g,.16,.14,.16,WK.HOLZ3,x,.07,z)));
  [.28,.58].forEach(y=>box(g,1.82,.03,1.07,WK.HOLZ3,0,y,0));
  const d=gruppe(g,0,.9,0); const w=walze(d,.5,1.84,0xa8683a,0,0,0); w.rotation.z=Math.PI/2; w.scale.set(.52,1.84,.54);
  [-.58,.58].forEach(x=>{ box(g,.15,.87,1.1,WK.EISEN,x,.49,0); const b=ring(g,.52,.06,WK.EISEN,x,.9,0,Math.PI); b.rotation.y=Math.PI/2; b.scale.set(1.04,1,1); for(let i=0;i<4;i++) ball(g,.035,WK.METALL,x,.18+i*.22,.565); });
  box(g,1.86,.09,1.12,WK.HOLZ3,0,.9,0);
  box(g,.36,.38,.07,WK.GOLD,0,.74,.57); ball(g,.05,WK.SCHWARZ,0,.77,.61); box(g,.04,.12,.02,WK.SCHWARZ,0,.69,.61);
  /* blaues Tuch, Bernsteine und eine Perlenkette davor */
  box(g,.4,.03,.4,0x3a6ab0,.5,.945,.42); box(g,.4,.45,.03,0x3a6ab0,.5,.74,.59); box(g,.42,.07,.04,WK.GOLD,.5,.56,.6);
  [[-.9,.75,.12],[-.65,.88,.09],[-1.05,.95,.07]].forEach(([x,z,r])=>ball(g,r,leuchtend(0xf0961c,0x502800),x,r*.8,z,1.2,.85,1));
  for(let i=0;i<9;i++) ball(g,.055,[0xe0483a,0x48a8d8,WK.GELB][i%3],.35+i*.085,.06,.82+Math.sin(i/8*Math.PI)*.2);
}
/* 9 Handkarren mit Heu und Tonkrügen */
function handkarren(g){
  box(g,2.1,.14,1.15,WK.HOLZ,0,.78,0);
  [-.55,.55].forEach(z=>{ box(g,2.1,.14,.09,WK.HELLHOLZ,0,1.0,z); box(g,2.1,.14,.09,WK.HELLHOLZ,0,1.22,z); [-.98,-.33,.33,.98].forEach(x=>box(g,.1,.55,.11,WK.HOLZ2,x,1.07,z)); });
  [-1.02,1.02].forEach(x=>{ box(g,.09,.14,1.15,WK.HELLHOLZ,x,1.0,0); box(g,.09,.14,1.15,WK.HELLHOLZ,x,1.22,0); });
  walze(g,.07,1.6,WK.HOLZ3,-.15,.62,0).rotation.x=Math.PI/2;
  [-.77,.77].forEach(z=>{ ring(g,.55,.085,WK.HOLZ2,-.15,.63,z); ring(g,.63,.025,WK.EISEN,-.15,.63,z);
    for(let i=0;i<8;i++){ const a=i/8*6.283; strich(g,[-.15,.63,z],[-.15+Math.cos(a)*.52,.63+Math.sin(a)*.52,z],.04,WK.HELLHOLZ); } walze(g,.13,.16,WK.HOLZ3,-.15,.63,z).rotation.x=Math.PI/2; });
  /* Deichsel und Stütze */
  [-.42,.42].forEach(z=>{ strich(g,[1.0,.8,z],[1.85,.66,z],.06,WK.HOLZ2); }); walze(g,.06,.96,WK.HOLZ3,1.85,.66,0).rotation.x=Math.PI/2; strich(g,[.9,.72,0],[1.0,0,0],.07,WK.HOLZ3);
  /* Ladung */
  ball(g,.5,0xe0bc4a,-.45,1.08,0,1.25,.72,.95); for(let i=0;i<26;i++){ const a=i*2.4, r=.15+(i%5)*.1; strich(g,[-.45+Math.cos(a)*r,1.24,Math.sin(a)*r*.7],[-.45+Math.cos(a)*(r+.24),1.38+(i%3)*.07,Math.sin(a)*(r+.2)*.7],.013,0xf4d870); }
  [[.38,.2,1],[.76,-.18,.85]].forEach(([x,z,s],i)=>{ const c=i?0x9a4a28:0xc0703c; ball(g,.29*s,c,x,.86+.28*s,z,1,1.15,1); walze(g,.11*s,.24*s,c,x,.86+.64*s,z); ring(g,.12*s,.035,c,x,.86+.77*s,z).rotation.x=Math.PI/2; ring(g,.28*s,.022,WK.CREME,x,.86+.3*s,z).rotation.x=Math.PI/2; });
}
/* 10 Signalfeuer-Korb auf einem Pfahl */
function feuerkorb(g,k){
  walze(g,.14,2.0,WK.HOLZ2,0,1.0,0);
  [0,2.09,4.19].forEach(a=>{ strich(g,[Math.sin(a)*.75,0,Math.cos(a)*.75],[0,1.0,0],.085,WK.HOLZ3); ball(g,.14,WK.STEIN2,Math.sin(a)*.75,.07,Math.cos(a)*.75,1.2,.6,1.2); });
  walze(g,.4,.08,WK.EISEN,0,2.02,0);
  [[2.05,.4],[2.35,.53],[2.68,.64]].forEach(([y,r])=>ring(g,r,.045,WK.METALL2,0,y,0).rotation.x=Math.PI/2);
  for(let i=0;i<10;i++){ const a=i/10*6.283, s=Math.sin(a), c=Math.cos(a); strich(g,[s*.4,2.04,c*.4],[s*.64,2.7,c*.64],.032,WK.METALL2); strich(g,[s*.64,2.7,c*.64],[s*.7,2.84,c*.7],.025,WK.METALL2); }
  [0,1.05,2.1].forEach((a,i)=>{ const h=walze(g,.1,.85,i%2?WK.RINDE:WK.RINDE2,0,2.24+i*.07,0); h.rotation.set(Math.PI/2,0,a); });
  const f=gruppe(g,0,2.42,0); f.userData.lebendig=true;
  const Z=[[0,0,.3,.95,0xff7a18],[-.24,.1,.19,.62,0xffa01c],[.23,-.08,.2,.7,0xff5a14],[.05,.2,.15,.5,0xffd030],[-.06,-.2,.14,.55,0xffc028]].map(([x,z,r,h,c])=>{ const m=kegel(f,r,h,basis(c),x,h/2,z); m.castShadow=false; return {m,h,x,z}; });
  const kern=kegel(f,.16,.5,basis(0xfff08a),0,.28,.17); kern.castShadow=false;
  const glut=schein(g,'rgba(255,170,60,.75)',0,2.85,0,2.6);
  k.anim.push(t=>{ Z.forEach((e,i)=>{ const s=1+Math.sin(t*9+i*2.1)*.2+Math.sin(t*14+i)*.1; e.m.scale.y=e.h*s; e.m.position.y=e.h*s/2; e.m.rotation.z=Math.sin(t*5+i*1.4)*.14; }); const a=2.4+Math.sin(t*8)*.25; glut.scale.set(a,a,1); });
}

const verstecke=[[-15.8,-.6],[-10.9,-3.2],[-6,-5.4],[-6,-11.2],[-2.8,-1.2],[.4,-4.6],[-11.6,.4],[-12.2,6],[-6.2,8.8],[-1.6,2],[2.6,9.6],[8.6,9.2],[8,4],[11.2,-.4],[16.2,6],[10.4,-3.6],[5.6,-2.8],[14.4,-1.2],[-10.4,10],[6,11]];
const gegenstaende=[
  { x:-12.6, z:-5.2, steh:[-12.2,-3.4], kasten:[3.8,1], treffer:[3.8,3.1,.9], baue:fischernetz },
  { x:-3.55, z:-9.7, steh:[-5.2,-9.5], r:.35, treffer:[1.5,3.8,1.2], baue:moewenpfahl },
  { x:-14.4, z:2, dreh:.12, steh:[-14,3.9], kasten:[3.2,1.7], treffer:[3.2,1.7,1.6], baue:reuse },
  { x:-8, z:-1, dreh:.14, steh:[-7.2,1.5], kasten:[5.6,2.2], treffer:[5.4,3,2], baue:fischerboot },
  { x:-1, z:-4.8, steh:[-.7,-3], r:.78, treffer:[1.7,2.1,1.6], baue:heringsfass },
  { x:3, z:-8.4, dreh:.1, steh:[2.9,-6.8], kasten:[2.5,.6], treffer:[2.5,2.9,.6], baue:handelstafel },
  { x:-8.4, z:5.6, steh:[-6.8,6.4], r:1.08, treffer:[2.3,.9,2.3], baue:taurolle },
  { x:13.8, z:2.4, dreh:-.2, steh:[12.8,4.1], kasten:[2.2,1.4], treffer:[2.3,1.6,1.4], baue:handelskiste },
  { x:5.8, z:6.4, dreh:-.15, steh:[5,8.4], kasten:[3.2,1.8], treffer:[3.4,1.9,1.7], baue:handkarren },
  { x:14.4, z:-3.8, steh:[12.8,-2.6], r:.85, treffer:[1.7,3.7,1.7], baue:(g,k)=>{ feuerkorb(g,k); flacker(k,14.4,3.1,-3.4,0xffa040,.8,8); } }
];

function baue(k){
  /* beim Aufbau der Kulisse Kugeln und Walzen mit weniger Dreiecken verwenden (Figuren, Möwen, Boote) */
  const feinKugel=GEO.sph, feinWalze=GEO.cyl, feinKegel=GEO.cone; GEO.cone=new THREE.ConeGeometry(1,1,8); GEO.sph=new THREE.SphereGeometry(1,10,8); GEO.cyl=new THREE.CylinderGeometry(1,1,1,10);
  const D=gruppe(k.scene,0,0,0); /* alle festen Zierteile, am Ende je Farbe zusammengefasst */
  boden(k,D);
  fjord(k);
  ferne(k,D);
  steg(k,D);
  boote(k,D);
  const tuer=hafentor(k,D);
  dorf(k,D);
  ringsum(k);
  ausstattung(k,D);
  leben(k);
  WK.sparsam(D);
  GEO.sph=feinKugel; GEO.cyl=feinWalze; GEO.cone=feinKegel;
  return { tuer, start:[2.2,-.4] };
}
return { titel:'Der Hafen am Fjord', himmel:HIMMEL, breite:B, tiefe:T, baue, gegenstaende, verstecke };
})();

/* Raum 2: Das Langhaus. Warmer Holzraum mit langer Feuerstelle in der Mitte, Rauch, der zur Dachöffnung zieht,
   Schlafpodesten, geschnitzten Pfosten, einer Familie, einer schaukelnden Wiege und einem Hund.
   Gegenstände 1 bis 8 wie im 2D-Szenario, 9 (Holztruhe) und 10 (Butterfass) sind neu.
   Ausgang: die Holztür mit dem geschnitzten Drachenkopf in der Rückwand links, sie schwingt nach draußen auf. */
RAEUME3D.wikingerdorf[1] = (function(){
const { HOLZ, HOLZ2, HOLZ3, HELLHOLZ, RINDE, RINDE2, ERDE, MOOS, LAUB, LAUB2, LAUB3, STEIN, STEIN2, ROT, BLAU, GELB, ORANGE, CREME, WEISS, SCHWARZ, GOLD, METALL, METALL2, EISEN } = WK;
const B=36, T=27, H=6.4, HINTEN=-13.5;
const AX=-6;                      /* Mitte der Drachentür */
const TON=0xb8683a, TON2=0xa4502a, TON3=0xc8824c, WOLLE=0xe8dcc0, GRUEN=0x4f8a4a, LILA=0x7a4a8a;
const FEUERX=0, FEUERZ=-1.5;

const hell=m=>{ m.castShadow=false; return m; };
const flach=m=>{ m.rotation.x=Math.PI/2; return m; };   /* Walze nach vorn bzw. Ring flach legen */
const quer=m=>{ m.rotation.z=Math.PI/2; return m; };    /* Walze entlang x */
const ohneSchatten=g=>g.traverse(m=>{ if(m.isMesh) m.castShadow=false; });
const lebt=(par,x,y,z)=>{ const g=gruppe(par,x,y,z); g.userData.lebendig=true; return g; };

/* ---------- Bilder ---------- */
/* Blick durch die offene Tür: heller Morgen am Fjord mit Weg und Häusern */
function draussenBild(){
  return bild(512,384,(g)=>{ const v=g.createLinearGradient(0,0,0,260); v.addColorStop(0,'#9ad0f0'); v.addColorStop(1,'#fff0c8'); g.fillStyle=v; g.fillRect(0,0,512,384);
    const l=g.createRadialGradient(256,170,8,256,170,190); l.addColorStop(0,'rgba(255,252,225,1)'); l.addColorStop(1,'rgba(255,235,160,0)'); g.fillStyle=l; g.fillRect(0,0,512,384);
    const berg=(p,f)=>{ g.fillStyle=f; g.beginPath(); g.moveTo(p[0][0],p[0][1]); p.slice(1).forEach(q=>g.lineTo(q[0],q[1])); g.fill(); };
    berg([[0,250],[90,110],[175,215],[240,160],[300,250]],'#7890a8'); berg([[230,250],[370,100],[512,230],[512,250]],'#5e7a94');
    berg([[62,150],[90,110],[117,146],[92,138]],'#ffffff'); berg([[336,134],[370,100],[408,134],[372,126]],'#ffffff');
    g.fillStyle='#5a9ac8'; g.fillRect(0,246,512,50); g.fillStyle='rgba(255,255,255,.6)'; for(let i=0;i<22;i++) g.fillRect((i*83)%490,254+(i*13)%36,26,3);
    g.fillStyle='#6cae42'; g.fillRect(0,290,512,94);
    [[110,300],[400,296]].forEach(([x,y])=>{ g.fillStyle='#8e5c30'; g.fillRect(x-48,y-30,96,42); g.fillStyle='#8a7a3a'; g.beginPath(); g.moveTo(x-62,y-28); g.lineTo(x,y-80); g.lineTo(x+62,y-28); g.fill(); g.fillStyle='#3e2712'; g.fillRect(x-10,y-14,20,26); });
    g.fillStyle='#e8cc90'; g.beginPath(); g.moveTo(244,290); g.lineTo(268,290); g.lineTo(350,384); g.lineTo(162,384); g.fill(); });
}
/* gewebter Wandteppich: Schiff mit Segel, Sonne, Wellen, bunte Borte */
function teppichBild(){
  return bild(512,448,(g)=>{ g.fillStyle='#a83a2a'; g.fillRect(0,0,512,448);
    g.fillStyle='#e8b830'; g.fillRect(26,26,460,396); g.fillStyle='#2e5a8a'; for(let x=30;x<480;x+=40){ [28,402].forEach(y=>{ g.beginPath(); g.moveTo(x,y+9); g.lineTo(x+16,y); g.lineTo(x+32,y+9); g.lineTo(x+16,y+18); g.fill(); }); }
    g.fillStyle='#f0e2bc'; g.fillRect(52,56,408,336);
    g.fillStyle='#f0a028'; g.beginPath(); g.arc(390,116,34,0,7); g.fill(); g.strokeStyle='#f0a028'; g.lineWidth=8; for(let i=0;i<8;i++){ const a=i*Math.PI/4; g.beginPath(); g.moveTo(390+Math.cos(a)*44,116+Math.sin(a)*44); g.lineTo(390+Math.cos(a)*60,116+Math.sin(a)*60); g.stroke(); }
    g.strokeStyle='#5a3418'; g.lineWidth=10; g.beginPath(); g.moveTo(234,288); g.lineTo(234,86); g.stroke();
    for(let i=0;i<6;i++){ g.fillStyle=i%2?'#faf6ee':'#c8362a'; g.fillRect(144+i*30,106,30,128); }
    g.fillStyle='#6a4020'; g.beginPath(); g.moveTo(92,262); g.quadraticCurveTo(240,300,382,262); g.quadraticCurveTo(350,340,240,340); g.quadraticCurveTo(130,340,92,262); g.fill();
    g.strokeStyle='#6a4020'; g.lineWidth=14; g.beginPath(); g.moveTo(100,270); g.quadraticCurveTo(66,230,88,200); g.quadraticCurveTo(112,188,116,214); g.stroke(); g.beginPath(); g.moveTo(374,270); g.quadraticCurveTo(414,230,392,206); g.stroke();
    [150,196,242,288,330].forEach((x,i)=>{ g.fillStyle=['#3a6aa8','#e8b830','#4f8a4a'][i%3]; g.beginPath(); g.arc(x,296,16,0,7); g.fill(); });
    g.strokeStyle='#2e6a9a'; g.lineWidth=9; [352,374].forEach((y,r)=>{ g.beginPath(); g.moveTo(60+r*20,y); for(let x=60+r*20;x<420;x+=48) g.quadraticCurveTo(x+24,y-22,x+48,y); g.stroke(); });
    g.fillStyle='rgba(80,40,10,.12)'; for(let y=0;y<448;y+=8) g.fillRect(0,y,512,2); });
}
/* Jahreskreis: vier Jahreszeiten mit Blume, Sonne, Blatt und Schneeflocke, außen zwölf Monatskerben */
function jahrBild(){
  return bild(512,512,(g)=>{ const F=['#9ad06a','#f8d048','#e08838','#a8d0ec'];
    g.fillStyle='#c8955a'; g.beginPath(); g.arc(256,256,256,0,7); g.fill();
    F.forEach((f,i)=>{ g.fillStyle=f; g.beginPath(); g.moveTo(256,256); g.arc(256,256,206,i*Math.PI/2-Math.PI,i*Math.PI/2-Math.PI/2); g.fill(); });
    g.strokeStyle='#5a3418'; g.lineWidth=7; for(let i=0;i<4;i++){ const a=i*Math.PI/2; g.beginPath(); g.moveTo(256,256); g.lineTo(256+Math.cos(a)*206,256+Math.sin(a)*206); g.stroke(); }
    g.beginPath(); g.arc(256,256,208,0,7); g.stroke();
    for(let i=0;i<12;i++){ const a=i*Math.PI/6+.26; g.beginPath(); g.moveTo(256+Math.cos(a)*218,256+Math.sin(a)*218); g.lineTo(256+Math.cos(a)*244,256+Math.sin(a)*244); g.stroke(); }
    /* Frühling oben links */
    g.fillStyle='#e8508a'; for(let i=0;i<5;i++){ const a=i*1.256; g.beginPath(); g.arc(160+Math.cos(a)*28,160+Math.sin(a)*28,22,0,7); g.fill(); } g.fillStyle='#fff0a0'; g.beginPath(); g.arc(160,160,17,0,7); g.fill();
    /* Sommer oben rechts */
    g.fillStyle='#e8601a'; g.beginPath(); g.arc(352,160,30,0,7); g.fill(); g.strokeStyle='#e8601a'; g.lineWidth=9; for(let i=0;i<8;i++){ const a=i*Math.PI/4; g.beginPath(); g.moveTo(352+Math.cos(a)*40,160+Math.sin(a)*40); g.lineTo(352+Math.cos(a)*60,160+Math.sin(a)*60); g.stroke(); }
    /* Herbst unten rechts */
    g.fillStyle='#a83a1a'; g.beginPath(); g.moveTo(312,396); g.quadraticCurveTo(300,310,398,306); g.quadraticCurveTo(404,396,312,396); g.fill(); g.strokeStyle='#5a2008'; g.lineWidth=6; g.beginPath(); g.moveTo(300,408); g.lineTo(376,328); g.stroke();
    /* Winter unten links */
    g.strokeStyle='#ffffff'; g.lineWidth=9; for(let i=0;i<6;i++){ const a=i*Math.PI/3, c=Math.cos(a), s=Math.sin(a); g.beginPath(); g.moveTo(160,352); g.lineTo(160+c*54,352+s*54); g.moveTo(160+c*32,352+s*32); g.lineTo(160+c*32+Math.cos(a+.8)*18,352+s*32+Math.sin(a+.8)*18); g.moveTo(160+c*32,352+s*32); g.lineTo(160+c*32+Math.cos(a-.8)*18,352+s*32+Math.sin(a-.8)*18); g.stroke(); } });
}

/* Fellzeichnung: Grundfarbe mit unregelmäßigen dunklen und hellen Flecken und Haarstrichen */
function fellBild(grund,dunkel,licht){
  return bild(256,512,(g)=>{ g.fillStyle=grund; g.fillRect(0,0,256,512);
    const fleck=(x,y,r,f)=>{ g.fillStyle=f; g.beginPath(); for(let i=0;i<=14;i++){ const a=i*Math.PI/7, q=r*(.6+zufall()*.7); const px=x+Math.cos(a)*q, py=y+Math.sin(a)*q*1.3; if(i) g.lineTo(px,py); else g.moveTo(px,py); } g.fill(); };
    [[60,80,52],[196,190,64],[80,330,46],[170,450,50]].forEach(([x,y,r])=>fleck(x,y,r,dunkel));
    [[180,60,34],[66,210,40],[190,340,36],[50,460,30]].forEach(([x,y,r])=>fleck(x,y,r,licht));
    g.lineWidth=3; for(let i=0;i<900;i++){ const x=zufall()*256, y=zufall()*512; g.strokeStyle=i%2?'rgba(60,30,8,.4)':'rgba(255,240,210,.4)'; g.beginPath(); g.moveTo(x,y); g.lineTo(x+(zufall()-.5)*9,y+9+zufall()*11); g.stroke(); } });
}
/* Fell als Band entlang weg ([z,y]), Mitte mx, halbe Breite hb, gezackter Rand mit Beinzipfeln an beiden Enden */
function pelz(par,weg,mx,hb,tex,hub,s){
  const R=[]; for(let i=0;i<weg.length-1;i++) for(let j=0;j<5;j++){ const u=j/5; R.push([weg[i][0]+(weg[i+1][0]-weg[i][0])*u,weg[i][1]+(weg[i+1][1]-weg[i][1])*u]); } R.push(weg[weg.length-1]);
  const N=R.length, Q=8, P=[], UV=[], I=[];
  R.forEach((p,i)=>{ const u=i/(N-1), zipfel=Math.max(0,1-Math.abs(u-.09)/.08)+Math.max(0,1-Math.abs(u-.86)/.09);
    const rand=v=>hb*(.82+.13*Math.sin(i*.55+s+v)+.28*zipfel)+((i+(v>0?1:0))%2?.09:-.02);
    const l=mx-rand(-1), re=mx+rand(1);
    for(let q=0;q<=Q;q++){ const w=q/Q; let y=p[1], z=p[0];
      if(i===N-1) y+=(q%2?.2:-.04)+Math.abs(w-.5)*-.16;
      if(i===0) y+=(q%2?-.16:.04);
      const x=l+(re-l)*w; P.push(x, y+hub+(q%2?.012:0), z+(z>.62?hub:0)+(q%2?.012:0)); UV.push((x-mx)/(hb*2.8)+.5,u); } });
  for(let i=0;i<N-1;i++) for(let q=0;q<Q;q++){ const a=i*(Q+1)+q, b=a+Q+1; I.push(a,b,a+1,a+1,b,b+1); }
  const geo=new THREE.BufferGeometry(); geo.setAttribute('position',new THREE.Float32BufferAttribute(P,3)); geo.setAttribute('uv',new THREE.Float32BufferAttribute(UV,2)); geo.setIndex(I); geo.computeVertexNormals();
  const m=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({map:tex,side:THREE.DoubleSide})); m.castShadow=true; m.receiveShadow=true; par.add(m); return m;
}
/* flache ausgeschnittene Form (Relief), Blick nach +z. punkte: [x,y] = gerade, [cx,cy,x,y] = Bogen */
function form(par,punkte,farbe,z,dicke){
  const s=new THREE.Shape(); punkte.forEach((p,i)=>{ if(!i) s.moveTo(p[0],p[1]); else if(p.length>2) s.quadraticCurveTo(p[0],p[1],p[2],p[3]); else s.lineTo(p[0],p[1]); });
  const m=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:dicke,bevelEnabled:false,curveSegments:8}),mat(farbe)); m.position.z=z; m.castShadow=true; m.receiveShadow=true; par.add(m); return m;
}
/* Drachenrelief für das Türblatt (Maße im Türblatt, Kopf schaut nach rechts) */
function drachenrelief(par){
  const G=0x62b048, G2=0x2e7a44, G3=0xc8e468;
  /* Flügel mit Zacken und Rippen */
  form(par,[[1.25,2.8],[.14,3.72],[.5,3.3,.16,2.98],[.62,3.02,.52,2.52],[.82,2.7,.92,2.14],[1.0,2.4,1.38,2.22]],G2,.09,.05);
  [[.16,3.7],[.18,3.0],[.53,2.54],[.92,2.18]].forEach(p=>strich(par,[1.25,2.65,.15],[p[0],p[1],.15],.028,G3));
  /* kurzer Hals in S-Form */
  form(par,[[.78,1.98],[.72,2.6,1.38,2.9],[1.75,3.1,1.55,3.5],[2.1,3.62],[2.5,3.0,1.9,2.62],[1.5,2.3,1.78,1.98]],G,.09,.12);
  [[1.4,2.07,1.68,2.05],[1.4,2.32,1.68,2.33],[1.55,2.55,1.88,2.6],[1.76,2.78,2.08,2.84],[1.87,3.03,2.19,3.08]].forEach(p=>strich(par,[p[0],p[1],.22],[p[2],p[3],.22],.045,G3));
  [[.82,2.35,1.25],[.95,2.7,.95],[1.27,2.93,.6],[1.46,3.18,1.2]].forEach(p=>{ kegel(par,.11,.3,ORANGE,p[0]-.04,p[1]+.04,.16).rotation.z=p[2]; });
  /* großer Kopf mit langer Schnauze und offenem, lachendem Maul */
  form(par,[[1.45,3.55],[1.42,4.04,1.92,4.04],[2.2,4.0],[2.3,3.76,2.58,3.76],[2.78,3.9,2.96,3.84],[3.14,3.72,3.06,3.5],[2.96,3.4,2.72,3.43],[2.18,3.42],[2.9,3.2],[2.88,3.0,2.5,3.02],[1.95,3.04,1.62,3.3]],G,.09,.18);
  form(par,[[2.26,3.4],[2.78,3.25],[2.68,3.42,2.26,3.4]],ROT,.09,.13);
  [2.42,2.62,2.82].forEach(x=>{ kegel(par,.045,.13,WEISS,x,3.37,.25).rotation.z=Math.PI; });
  strich(par,[2.18,3.42,.28],[2.74,3.44,.28],.022,G2);
  ball(par,.085,G,2.9,3.78,.25,1.2,.9,.7); ball(par,.045,SCHWARZ,2.93,3.76,.32,1.2,.9,.6);
  /* Auge mit Braue */
  ball(par,.15,WEISS,2.02,3.73,.27,1,1,.4); ball(par,.075,SCHWARZ,2.07,3.72,.33,1,1.1,.4); ball(par,.025,WEISS,2.05,3.76,.37);
  strich(par,[1.82,3.9,.3],[2.2,3.94,.3],.045,G2);
  /* zwei geschwungene Hörner und ein spitzes Ohr */
  form(par,[[1.62,3.94],[1.35,4.3,.72,4.2],[1.35,4.52,1.98,4.0]],CREME,.09,.15);
  form(par,[[1.58,3.82],[1.15,4.02,.72,3.74],[1.1,3.76,1.5,3.58]],CREME,.09,.14);
  form(par,[[1.58,3.62],[1.12,3.46],[1.62,3.36]],G2,.09,.2);
}

/* ---------- Ausgang: die Drachentür ---------- */
function baueTuer(k,sc,hinten){
  const aus=new THREE.Mesh(new THREE.PlaneGeometry(11,6.4),basis(0xffffff,{map:draussenBild()})); aus.position.set(AX,3.2,HINTEN-4.4); hinten.add(aus);
  const wiese=hell(box(hinten,9,.04,4.4,0x6aa844,AX,-.012,HINTEN-2.2)); wiese.receiveShadow=true;
  const d=gruppe(hinten,0,0,0);
  box(d,2.0,.03,3.9,0xe4c88c,AX+.1,.015,HINTEN-2.1);
  WK.tanne(d,AX-3.2,HINTEN-2.4,3.4); WK.busch(d,AX+2.1,HINTEN-1.6,.5); WK.stein(d,AX-1.8,HINTEN-1.4,.35);
  /* Rahmen: zwei dicke Pfosten mit Runen, Balken mit goldenen Knäufen */
  const r=gruppe(hinten,AX,0,HINTEN);
  [-1,1].forEach(s=>{ box(r,.52,4.7,.55,0xa8743c,s*1.86,2.35,.24); box(r,.66,.3,.66,HOLZ3,s*1.86,.15,.26); [.7,3.9].forEach(y=>box(r,.6,.14,.62,GOLD,s*1.86,y,.25));
    [0,1,2,3].forEach(i=>WK.rune(r,i+(s>0?4:0),s*1.86,1.25+i*.72,.54,.46,CREME)); });
  box(r,4.5,.5,.6,0xa8743c,0,4.72,.25); box(r,4.6,.1,.66,HOLZ3,0,5.0,.25);
  for(let i=0;i<9;i++) ring(r,.14,.035,i%2?GOLD:CREME,-1.2+i*.3,4.72,.57);
  [-1,1].forEach(s=>{ ball(r,.26,GOLD,s*1.86,5.25,.28); ring(r,.2,.05,HOLZ3,s*1.86,5.08,.28).rotation.x=Math.PI/2; });
  box(r,3.2,.07,.8,STEIN,0,.025,.1);
  verschmelze(r);
  /* Türblatt: Drehpunkt links, schwingt nach draußen */
  const bl=lebt(hinten,AX-1.58,0,HINTEN+.06);
  box(bl,3.16,4.42,.18,0x5e3a1a,1.58,2.24,0);
  for(let i=1;i<6;i++) box(bl,.05,4.4,.03,HOLZ3,i*.527,2.24,.1);
  [.45,4.33].forEach(y=>{ box(bl,3.0,.14,.06,EISEN,1.58,y,.12); for(let i=0;i<7;i++) ball(bl,.055,METALL,.3+i*.43,y,.16); });
  /* geschnitztes, grün bemaltes Drachenrelief */
  drachenrelief(bl);
  box(bl,1.5,1.0,.07,HELLHOLZ,1.58,1.12,.11);
  const schloss=WK.zahlenschloss(bl,1.58,1.02,.26); schloss.scale.setScalar(1.3);
  ring(bl,.2,.05,METALL,2.78,1.9,.17);
  verschmelze(bl);
  const glanz=schein(hinten,'rgba(255,225,110,.4)',AX,2.3,HINTEN+.7,1.2);
  const licht=new THREE.PointLight(0xffd8a0,.25,9,1.5); licht.position.set(AX,3.4,HINTEN+1.6); sc.add(licht);
  k.kasten(AX,-13.1,4.4,.8); /* geschlossene Tür: beim Öffnen läuft die Figur ohne Wegsuche hindurch */
  return ausgang(k,{ name:'Drachentür', einfach:'Tür mit Drache', steh:[AX+1.2,-11.0], durch:[AX+.2,-15.3],
    treffer:{x:AX,y:2.5,z:-12.95,b:4.0,h:5.0,t:.9}, schildOben:[AX,5.75,-12.4], glanz:[AX,2.2,-12.8],
    bewege:(auf)=>{ const a=Math.max(0,Math.min(1,(auf-.05)/.88)); bl.rotation.y=1.8*a*a*(3-2*a); glanz.visible=auf<.05; licht.intensity=.25+.9*auf; licht.position.z=HINTEN+1.6-3*auf; } });
}

/* ---------- Wandschmuck ---------- */
/* geschnitzter Wandpfosten mit Ringen und Runen */
function wandpfosten(par,x,z,dreh,n){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh||0;
  box(g,.55,H,.35,0xa06c38,0,H/2,.17); box(g,.72,.34,.48,HOLZ3,0,.17,.22); box(g,.9,.3,.5,HOLZ3,0,H-.15,.22);
  [1.0,4.9].forEach(y=>[0,.2].forEach(v=>box(g,.62,.09,.4,v?GOLD:HOLZ3,0,y+v,.19)));
  [0,1,2,3].forEach(i=>WK.rune(g,i+n,0,1.75+i*.74,.38,.48,CREME));
  [-1,1].forEach(s=>strich(g,[s*.2,5.3,.25],[s*.95,6.15,.2],.1,HOLZ2));
}
/* Zierleiste oben mit Flechtmuster */
function fries(par,x,z,dreh,laenge){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh||0;
  box(g,laenge,.42,.08,HOLZ3,0,5.7,.07);
  const n=Math.floor(laenge/.7);
  for(let i=0;i<n;i++){ const a=-laenge/2+(i+.5)*laenge/n; ring(g,.14,.035,i%2?GOLD:0xc8603a,a,5.7,.13); }
}
/* Öllampe an der Wand */
function lampe(par,x,z,dreh){
  const g=gruppe(par,x,3.5,z); g.rotation.y=dreh||0;
  box(g,.22,.6,.08,EISEN,0,.1,.06); strich(g,[0,.3,.08],[0,.4,.5],.035,EISEN); [-.2,.2].forEach(a=>strich(g,[0,.4,.5],[a,-.02,.5],.015,EISEN));
  ball(g,.28,STEIN2,0,-.08,.5,1,.45,1); ball(g,.1,basis(0xffa020),0,.14,.5,1,1.8,1); ball(g,.05,basis(0xffee90),0,.1,.58,1,1.6,1);
  schein(g,'rgba(255,170,60,.5)',0,.15,.65,1.8);
}
/* Kräuterbündel und Zwiebelzöpfe zum Trocknen an einer Stange */
function kraeuter(par,x,z,dreh){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh||0;
  quer(walze(g,.07,2.8,HOLZ3,0,4.75,.3)); [-1.3,1.3].forEach(a=>strich(g,[a,4.75,.3],[a,4.95,.04],.04,HOLZ3));
  [-1.05,-.52,0,.52,1.05].forEach((a,i)=>{ strich(g,[a,4.72,.32],[a,4.45,.32],.015,0xd8bc80);
    if(i===2){ for(let j=0;j<5;j++) ball(g,.14,j%2?0xe8c890:0xc87850,a+(j%2?.07:-.07),4.32-j*.19,.34,1,.9,1); }
    else { const f=[0x7aaa3a,0x9a7ac0,0,0xc8a848,0x5a9a4a][i];
      /* Stiele oben zusammengebunden, unten locker aufgefächert mit einzelnen Blättern */
      for(let j=0;j<7;j++){ const v=j-3, unten=[a+v*.075+(zufall()-.5)*.06,3.72+zufall()*.3,.34+(j%3)*.05];
        strich(g,[a-v*.025,4.58+(j%2)*.06,.33],[a,4.38,.34],.012,0x8a7a40); strich(g,[a,4.38,.34],unten,.012,0x8a7a40);
        [.45,.75,1].forEach((u,n)=>{ const b=ball(g,.085,n===2&&j%2?f:(i===1?0x7a9a58:f),a+(unten[0]-a)*u+(n%2?.05:-.05),4.38+(unten[1]-4.38)*u,.36+(j%3)*.04,.38,1,.2); b.rotation.z=v*.2+(n%2?.7:-.7); }); }
      ring(g,.065,.028,ROT,a,4.38,.34).rotation.x=Math.PI/2; } });
}
/* Brett mit Holzschalen und Löffeln */
function schalenbrett(par,x,z,dreh){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh||0;
  [2.2,3.15].forEach(y=>{ box(g,2.6,.11,.5,HELLHOLZ,0,y,.28); [-1.05,1.05].forEach(a=>strich(g,[a,y-.45,.06],[a,y-.05,.4],.05,HOLZ3)); });
  [-.85,0,.85].forEach((a,i)=>{ rohr(g,.34,.18,.24,i%2?HOLZ:0xb07c44,a,3.33,.3,14); walze(g,.28,.03,HOLZ3,a,3.45,.3); });
  [-.7,.55].forEach(a=>{ [0,1,2].forEach(j=>rohr(g,.3-j*.02,.2,.1,j%2?HELLHOLZ:HOLZ,a,2.32+j*.1,.3,14)); });
  [-.15,.05,1.05].forEach(a=>{ strich(g,[a,2.14,.5],[a,1.72,.5],.025,HELLHOLZ); ball(g,.09,HELLHOLZ,a,1.64,.5,1,1.3,.5); });
}
/* Umhänge an Holzhaken */
function umhaenge(par,x,z,dreh){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh||0;
  box(g,2.4,.2,.12,HOLZ3,0,3.75,.1);
  [[-.8,BLAU,0x264a78],[.1,GRUEN,0x30603a],[1.0,LILA,0x50285c]].forEach(([a,f,d])=>{ strich(g,[a,3.75,.1],[a,3.82,.4],.05,HELLHOLZ);
    /* Stoff mit welligem Saum und Falten */
    form(g,[[a-.2,3.4],[a-.3,2.7,a-.46,1.95],[a-.34,1.74,a-.2,1.98],[a-.08,2.12,a+.05,1.82],[a+.18,1.7,a+.26,2.02],[a+.36,2.14,a+.43,1.88],[a+.28,2.8,a+.2,3.4]],f,.14,.1);
    [[-.09,-.2,2.05],[.07,.06,1.9],[.15,.3,2.1]].forEach(p=>strich(g,[a+p[0],3.2,.25],[a+p[1],p[2],.25],.028,d));
    /* Kapuze mit dunkler Öffnung und hängendem Zipfel */
    form(g,[[a-.34,3.2],[a-.42,3.82,a,3.86],[a+.34,3.84,a+.34,3.5],[a+.5,2.98],[a+.18,3.24],[a,3.08,a-.34,3.2]],f,.24,.14);
    form(g,[[a-.2,3.34],[a-.3,3.72,a,3.72],[a+.2,3.7,a+.14,3.34],[a,3.22,a-.2,3.34]],d,.38,.02);
    ball(g,.07,GOLD,a-.05,3.16,.42); });
}

/* ---------- Pfosten im Raum und Möbel ---------- */
/* freistehender geschnitzter Pfosten mit Tierkopf */
function pfosten(k,x,z){
  const g=gruppe(k.scene,x,0,z);
  walze(g,.55,.3,STEIN2,0,.15,0); rohr(g,.3,.36,5.5,0xa87440,0,3.0,0,12);
  [.65,1.35,3.9,4.6].forEach((y,i)=>flach(ring(g,.37-y*.01,.07,i%2?GOLD:HOLZ3,0,y,0)));
  for(let i=0;i<22;i++){ const a=i*.55, y=1.55+i*.1; ball(g,.09,HOLZ2,Math.cos(a)*.31,y,Math.sin(a)*.31); ball(g,.07,HOLZ3,Math.cos(a+Math.PI)*.31,y,Math.sin(a+Math.PI)*.31); }
  /* freundlicher Bärenkopf */
  ball(g,.52,0x8a5a2c,0,5.95,0); [-1,1].forEach(s=>{ ball(g,.18,0x8a5a2c,s*.38,6.38,0); ball(g,.09,HELLHOLZ,s*.38,6.38,.13); ball(g,.075,WEISS,s*.18,6.08,.43); ball(g,.042,SCHWARZ,s*.18,6.08,.5); });
  ball(g,.23,HELLHOLZ,0,5.8,.4,1.1,.8,.8); ball(g,.08,SCHWARZ,0,5.88,.58);
  WK.sparsam(g); k.kreis(x,z,.6); k.verdecker(g,x,z,.7);
}
/* Schlafpodest an der Seitenwand mit gestreiften Wolldecken; Länge entlang z, v = -1 links, 1 rechts */
function podest(k,par,x,z1,z2,v){
  const l=z2-z1, m=(z1+z2)/2, F=[BLAU,CREME,GRUEN,CREME,ORANGE];
  box(par,1.8,.55,l,HOLZ2,x,.28,m); box(par,1.95,.12,l+.1,HELLHOLZ,x,.6,m);
  for(let i=0;i<Math.round(l/1.1);i++) box(par,.06,.4,.8,HOLZ3,x-v*.92,.28,z1+.55+i*1.1);
  const n=Math.floor((l-1.4)/.3); for(let i=0;i<n;i++) box(par,1.5,.1,.3,F[i%5],x,.7,z1+.2+i*.3+.15);
  ball(par,.55,WOLLE,x+v*.1,.88,z2-.65,1.25,.45,.9); ball(par,.42,0xc8603a,x-v*.15,1.05,z2-.55,1.1,.4,.85);
  k.kasten(x,m,1.95,l+.1);
}
function holzstapel(par,x,z,dreh){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh||0; let n=0;
  [[4,.24],[3,.66],[2,1.08]].forEach(([zahl,y])=>{ for(let i=0;i<zahl;i++){ const a=(i-(zahl-1)/2)*.47; n++; flach(walze(g,.24,.95,n%2?RINDE:RINDE2,a,y,0)); flach(walze(g,.18,.04,0xe8c088,a,y,.49)); flach(walze(g,.08,.05,0xc89658,a,y,.495)); } });
}
/* Korb mit Wollknäueln */
function wollkorb(par,x,z){
  rohr(par,.55,.4,.5,0xc89a52,x,.25,z,14); flach(ring(par,.55,.07,0x9a7030,x,.5,z)); flach(ring(par,.48,.04,0x9a7030,x,.22,z));
  [[-.2,0,ROT],[.22,.1,BLAU],[0,-.23,GELB],[.02,.2,GRUEN]].forEach(([a,c,f],i)=>{ ball(par,.21,f,x+a,.58+(i%2)*.1,z+c); const r=ring(par,.215,.012,CREME,x+a,.58+(i%2)*.1,z+c); r.rotation.set(1+i*.4,i*.7,0); });
}
/* langer niedriger Tisch mit Fladenbrot, Äpfeln und Holzbechern */
function esstisch(par,x,z){
  [-.32,.02,.36].forEach((c,i)=>box(par,3.4,.12,.33,i%2?HOLZ:HELLHOLZ,x,.8,z+c));
  [-1.35,1.35].forEach(a=>{ box(par,.2,.75,.9,HOLZ2,x+a,.38,z); }); box(par,2.6,.1,.14,HOLZ3,x,.35,z);
  [[-1.2,.05],[-.7,-.1]].forEach(([a,c])=>{ ball(par,.3,0xd89a50,x+a,.94,z+c,1,.35,1); ball(par,.16,0xf0c880,x+a,1.0,z+c,1,.3,1); });
  rohr(par,.38,.24,.22,HOLZ2,x+.25,.97,z,14); [[-.15,0],[.14,.1],[.02,-.14]].forEach(([a,c],i)=>ball(par,.15,i%2?0x9ab838:ROT,x+.25+a,1.13,z+c));
  [.95,1.4].forEach(a=>{ rohr(par,.13,.11,.32,0xb07c44,x+a,1.02,z-.05,10); flach(ring(par,.13,.02,HOLZ3,x+a,1.1,z-.05)); });
}
/* gewebter Läufer mit Streifen, Zickzack und Fransen (flach, nicht fest) */
function webBild(F){
  return bild(512,320,(g)=>{ g.fillStyle=F[0]; g.fillRect(0,0,512,320);
    [[16,30,1],[274,30,1],[62,12,2],[246,12,2],[142,36,2]].forEach(([y,h,i])=>{ g.fillStyle=F[i]; g.fillRect(0,y,512,h); });
    g.strokeStyle=F[3]; g.lineWidth=11; [102,218].forEach(y=>{ g.beginPath(); for(let x=0,i=0;x<=512;x+=32,i++) g.lineTo(x,y+(i%2?-16:16)); g.stroke(); });
    g.fillStyle=F[3]; for(let x=32;x<512;x+=64){ g.beginPath(); g.moveTo(x-18,160); g.lineTo(x,144); g.lineTo(x+18,160); g.lineTo(x,176); g.fill(); }
    g.fillStyle='rgba(60,30,8,.14)'; for(let x=0;x<512;x+=7) g.fillRect(x,0,2,320); });
}
function laeuferTeppich(sc,tex,x,z,b,t,fransen){
  const m=new THREE.Mesh(new THREE.PlaneGeometry(b,t),new THREE.MeshLambertMaterial({map:tex})); m.rotation.x=-Math.PI/2; m.position.set(x,.032,z); m.receiveShadow=true; sc.add(m);
  for(let c=-t/2+.1;c<t/2;c+=.2) [-1,1].forEach(v=>fransen.push([x+v*(b/2+.14),.025,z+c,.3,.025,.06,WOLLE]));
}
/* lange schlichte Holzbank ohne Lehne, Länge entlang z */
function langbank(par,x,z,l){
  [-.24,.24].forEach((c,i)=>box(par,.45,.14,l,i?HOLZ:HELLHOLZ,x+c,.62,z));
  [-1,0,1].forEach(v=>{ box(par,.86,.56,.18,HOLZ2,x,.29,z+v*(l/2-.35)); }); box(par,.14,.12,l-.7,HOLZ3,x,.28,z);
}
/* Weidenkorb mit Henkel; art 0 = Äpfel, 1 = Rüben, 2 = Reisig */
function korb(par,x,z,art){
  rohr(par,.52,.38,.52,0xb8884a,x,.26,z,14); [[.52,.5],[.46,.3],[.41,.1]].forEach(([r,y])=>flach(ring(par,r,.05,0x8a6028,x,y,z))); walze(par,.48,.03,0x5a3a18,x,.5,z);
  ring(par,.5,.045,0x8a6028,x,.52,z,Math.PI);
  for(let i=0;i<9;i++){ const a=i*2.4, q=i<6?.3:.1, px=x+Math.cos(a)*q, pz=z+Math.sin(a)*q;
    if(art===0) ball(par,.16,i%3?ROT:0x9ab838,px,.6+(i<6?0:.12),pz);
    else if(art===1){ ball(par,.15,i%2?0xf0e4d0:0xa86ab0,px,.58+(i<6?0:.12),pz,1,.9,1); strich(par,[px,.68,pz],[px+Math.cos(a)*.15,.92,pz+Math.sin(a)*.15],.035,LAUB2); }
    else { const ex=px+Math.cos(a)*.3, ey=.72+(i%3)*.06, ez=pz+Math.sin(a)*.18, f=i%2?RINDE:RINDE2; strich(par,[px-.1,.45,pz],[ex,ey,ez],.022,f); strich(par,[(px+ex)/2,(.45+ey)/2,(pz+ez)/2],[ex-.14,ey+.1,ez+.08],.014,f); strich(par,[ex,ey,ez],[ex+.1,ey+.05,ez-.12],.012,f); } }
}
function schemel(par,x,z){ walze(par,.45,.14,HELLHOLZ,x,.55,z); [0,1,2].forEach(i=>{ const a=i*2.1; strich(par,[x+Math.cos(a)*.38,0,z+Math.sin(a)*.38],[x+Math.cos(a)*.24,.52,z+Math.sin(a)*.24],.07,HOLZ2); }); }
/* niedriger Eckpfahl mit geschnitztem Knauf (vorne) */
function pfahl(par,x,z){ rohr(par,.24,.3,1.5,0xa87440,x,.75,z,12); [.4,1.1].forEach(y=>flach(ring(par,.3,.06,HOLZ3,x,y,z))); ball(par,.32,HOLZ,x,1.7,z); flach(ring(par,.28,.05,GOLD,x,1.55,z)); }
/* Schuhe aus Leder, paarweise */
function schuhe(par,x,z){ [[-.45,0x7a4a22],[.45,0x5a3418]].forEach(([a,f])=>[-.17,.17].forEach(c=>{ ball(par,.16,f,x+a+c,.12,z,.8,.7,1.5); rohr(par,.11,.13,.28,f,x+a+c,.26,z-.13,10); })); }
/* hölzernes Spielschiff */
function spielschiff(par,x,z,dreh){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh||0;
  ball(g,.4,HOLZ,0,.17,0,1.4,.4,.55); [-1,1].forEach(s=>strich(g,[s*.45,.18,0],[s*.65,.5,0],.06,HOLZ)); ball(g,.09,HOLZ,.66,.54,0);
  strich(g,[0,.2,0],[0,.9,0],.025,HOLZ3); [0,1,2,3].forEach(i=>box(g,.03,.38,.13,i%2?CREME:ROT,.04,.64,-.2+i*.13));
}
/* schaukelnde Wiege mit schlafendem Kind */
function wiege(k,x,z){
  const g=lebt(k.scene,x,.18,z); g.rotation.y=.5; const w=gruppe(g,0,0,0);
  box(w,1.5,.14,.8,HOLZ2,0,.22,0); [-.42,.42].forEach(c=>box(w,1.55,.42,.09,HOLZ,0,.45,c)); [-.76,.76].forEach(a=>{ box(w,.09,.7,.92,HOLZ,a,.55,0); ball(w,.09,GOLD,a,.95,0); const b=ring(w,.62,.06,HOLZ3,a,.6,0,Math.PI*.6); b.rotation.set(0,Math.PI/2,Math.PI*1.2); });
  ball(w,.5,BLAU,-.14,.52,0,1.1,.4,.65); ball(w,.19,WK.HAUT,.46,.66,0); ball(w,.2,CREME,.52,.68,0,.9,.95,1.05); [-.07,.07].forEach(c=>box(w,.02,.015,.07,SCHWARZ,.45,.855,c));
  verschmelze(w);
  k.anim.push(t=>{ w.rotation.x=Math.sin(t*1.8)*.13; });
  k.kreis(x,z,.9);
}
/* Hund: braun mit hellem Bauch, Schlappohren und wedelndem Schwanz */
function hund(k,weg){
  const g=gruppe(k.scene,weg[0][0],0,weg[0][1]); g.userData.lebendig=true; const F=0xa8622c, D=0x6a3a18, r=gruppe(g,0,0,0);
  ball(r,.4,F,0,.68,0,1.55,.85,.82); ball(r,.28,CREME,.38,.6,0,1,1,1); strich(r,[.42,.75,0],[.66,1.05,0],.17,F);
  ball(r,.28,F,.72,1.14,0); ball(r,.16,CREME,.96,1.05,0,1.35,.8,.95); ball(r,.065,SCHWARZ,1.16,1.09,0); ball(r,.06,0xe8707a,1.05,.92,0,1.3,.4,.8);
  [-1,1].forEach(s=>{ ball(r,.048,SCHWARZ,.93,1.23,s*.14); const o=ball(r,.17,D,.64,1.13,s*.27,.75,1.4,.4); o.rotation.x=-s*.3; });
  ring(r,.2,.045,ROT,.56,.92,0).rotation.set(0,Math.PI/2,0);
  verschmelze(r);
  const schwanz=lebt(g,-.58,.82,0), s2=gruppe(schwanz,0,0,0); strich(s2,[0,0,0],[-.28,.3,0],.085,F); strich(s2,[-.28,.3,0],[-.32,.58,0],.065,F); ball(s2,.08,CREME,-.32,.6,0);
  const beine=[[.4,.2],[.4,-.2],[-.4,.2],[-.4,-.2]].map(p=>{ const b=gruppe(g,p[0],.56,p[1]); walze(b,.09,.52,F,0,-.26,0); ball(b,.11,CREME,.04,-.5,0,1.25,.55,1); return b; });
  k.anim.push(t=>{ beine.forEach((b,i)=>b.rotation.z=Math.sin(t*6.5+(i%3?3.14:0))*.45); schwanz.rotation.x=Math.sin(t*9)*.6; });
  laeufer(k,g,weg,1.5,0,6.5);
}

/* ---------- Raum ---------- */
function baue(k){
  const sc=k.scene;
  const boden=WK.kornBild('#94663e',['rgba(214,170,110,.3)','rgba(70,40,16,.28)','rgba(224,190,100,.35)']);
  const h=WK.huelle(k,{ B,T,H, himmelLicht:0xffe8c8, grund:0x4a2e18, staerke:.72, sonne:0xffd8a0, sonneStaerke:.34,
    wandBild:WK.bretterBild([142,94,54],'#2e1a0a'), bodenBild:boden, bodenWdh:[5,3.8], leiste:HOLZ3, sockel:1.2, sockelFarbe:HOLZ2, oeffnung:{x:AX,b:3.2,h:4.46} });
  sc.background=new THREE.Color(0x160c06);
  const hinten=h.hinten, links=h.links, rechts=h.rechts;
  const tuer=baueTuer(k,sc,hinten);

  /* ---------- Rückwand ---------- */
  const dh=gruppe(hinten,0,0,0), Z=HINTEN;
  [-17.6,-10.4,-2.4,4.8,11.8,17.6].forEach((x,i)=>wandpfosten(dh,x,Z,0,i));
  fries(dh,-13.9,Z,0,6.2); fries(dh,1.2,Z,0,6.4); fries(dh,8.3,Z,0,6.2); fries(dh,14.7,Z,0,5.0);
  lampe(dh,-9.3,Z); lampe(dh,-2.4,Z+.3); lampe(dh,4.8,Z+.3); lampe(dh,11.8,Z+.3);
  /* ---------- Seitenwände ---------- */
  const dl=gruppe(links,0,0,0), LX=-B/2, LD=Math.PI/2;
  [-8.4,2.2,10.6].forEach((z,i)=>wandpfosten(dl,LX,z,LD,i+2));
  fries(dl,LX,0,LD,26); umhaenge(dl,LX,-10.6,LD); kraeuter(dl,LX,-5.6,LD); schalenbrett(dl,LX,-1.4,LD); lampe(dl,LX,.8,LD); kraeuter(dl,LX,6.4,LD); umhaenge(dl,LX,12.0,LD); lampe(dl,LX,8.6,LD);
  const dr=gruppe(rechts,0,0,0), RX=B/2, RD=-Math.PI/2;
  [-9.6,-3.4,7.0].forEach((z,i)=>wandpfosten(dr,RX,z,RD,i+5));
  fries(dr,RX,0,RD,26); kraeuter(dr,RX,-11.5,RD); schalenbrett(dr,RX,-6.5,RD); kraeuter(dr,RX,-1.2,RD); lampe(dr,RX,1.4,RD); umhaenge(dr,RX,4.0,RD); schalenbrett(dr,RX,9.2,RD); lampe(dr,RX,11.6,RD);
  [dh,dl,dr].forEach(g=>{ WK.sparsam(g); ohneSchatten(g); });

  /* ---------- Möbel und Deko am Boden ---------- */
  pfosten(k,-11,-2.2); pfosten(k,11,-2.2);
  const v=gruppe(sc,0,0,0);
  /* hinten */
  holzstapel(v,-16.6,-12.7); k.kasten(-16.6,-12.7,2.0,1.0);
  schuhe(v,-9.4,-12.75); k.kasten(-9.4,-12.75,1.5,.7);
  wollkorb(v,4.9,-12.3); k.kreis(4.9,-12.3,.62);
  schemel(v,11.8,-12.4); ball(v,.32,0xd89a50,11.8,.72,-12.4,1,.38,1); k.kreis(11.8,-12.4,.5);
  holzstapel(v,16.6,-12.7); k.kasten(16.6,-12.7,2.0,1.0);
  /* Seiten */
  podest(k,v,-16.95,-8.0,.9,-1);
  podest(k,v,16.95,-3.6,1.2,1);
  holzstapel(v,-16.9,9.4,Math.PI/2); k.kasten(-16.9,9.4,1.0,2.0);
  wollkorb(v,-17.0,2.4); k.kreis(-17.0,2.4,.62);
  esstisch(v,13.4,10.4); k.kasten(13.4,10.4,3.5,1.1);
  schemel(v,10.8,10.8); k.kreis(10.8,10.8,.5);
  schemel(v,16.2,9.4); k.kreis(16.2,9.4,.5);
  /* vorn (niedrig) */
  pfahl(v,-17.0,12.4); k.kreis(-17.0,12.4,.38); pfahl(v,17.0,12.4); k.kreis(17.0,12.4,.38);
  esstisch(v,-9.6,11.4); k.kasten(-9.6,11.4,3.5,1.1);
  schemel(v,-12.4,11.2); k.kreis(-12.4,11.2,.5);
  holzstapel(v,-4.2,12.3); k.kasten(-4.2,12.3,2.0,1.0);
  wollkorb(v,1.4,12.3); k.kreis(1.4,12.3,.62);
  holzstapel(v,7.0,12.3); k.kasten(7.0,12.3,2.0,1.0);
  schemel(v,-4.6,-5.2); k.kreis(-4.6,-5.2,.5);
  schemel(v,-3.4,1.0); k.kreis(-3.4,1.0,.5);
  spielschiff(v,6.9,8.5,-.5); k.kreis(6.9,8.5,.6);
  /* Mitte: lange Bänke zu beiden Seiten der Feuerstelle, Körbe */
  langbank(v,-7.7,-2.2,5.2); k.kasten(-7.7,-2.2,1.05,5.3);
  langbank(v,8.3,-1.3,3.8); k.kasten(8.3,-1.3,1.05,3.9);
  korb(v,-8.2,-8.0,2); k.kreis(-8.2,-8.0,.58);
  korb(v,3.0,-8.4,1); k.kreis(3.0,-8.4,.58);
  korb(v,-6.7,9.7,0); k.kreis(-6.7,9.7,.58);
  korb(v,4.9,10.7,1); k.kreis(4.9,10.7,.58);
  korb(v,10.4,7.2,2); k.kreis(10.4,7.2,.58);
  /* vorn in der Mitte ein langer Tisch */
  esstisch(v,-.7,11.1); k.kasten(-.7,11.1,3.5,1.1);
  WK.sparsam(v);

  /* gewebte Läufer */
  const fransen=[], web=webBild(['#a83a2a','#e8b830','#2e5a8a','#f0e2bc']), web2=webBild(['#3a6a5a','#f0e2bc','#c8602a','#e8c860']);
  const L=[[web,.3,7.6,6.4,3.9],[web2,-10.6,8.4,3.6,2.4],[web2,12.2,1.0,2.8,2.2],[web2,1.4,-9.0,4.4,2.4],[web,-11.8,-5.6,3.2,2.2]];
  L.forEach(e=>laeuferTeppich(sc,e[0],e[1],e[2],e[3],e[4],fransen));
  WK.viele(sc,GEO.box,fransen);

  /* Stroh auf dem Lehmboden (flach, nicht fest) */
  const stroh=[];
  for(let i=0;i<520;i++){ const x=-17.6+zufall()*35.2, z=-13+zufall()*26; if(Math.hypot(x-FEUERX,z-FEUERZ)<2.8 || L.some(e=>Math.abs(x-e[1])<e[3]/2+.4 && Math.abs(z-e[2])<e[4]/2+.2)) continue; stroh.push([x,.012,z,.035,.012,.2+zufall()*.3,[0xe0bc5c,0xc8a048,0xecd080][i%3],zufall()*3.14]); }
  WK.viele(sc,GEO.box,stroh);

  /* ---------- Licht: Feuer und zwei Raumlichter (mit der Türlampe vier Punktlichter) ---------- */
  flacker(k,FEUERX,2.4,FEUERZ+.4,0xff8a28,1.0,17);
  flacker(k,-12.6,4.0,-5.0,0xffc070,.35,15); flacker(k,12.4,4.0,-3.0,0xffc070,.35,15);

  /* ---------- Leben: Familie, Wiege, Hund ---------- */
  const fam=gruppe(sc,0,0,0);
  const mutter=WK.wikinger(k,fam,3.7,-3.7,-1.05,{ rock:true, farbe:GRUEN, haar:0xd89030, zoepfe:true, phase:1 }); k.kreis(3.7,-3.7,.55);
  /* Kochlöffel in der Hand */
  const loeffel=gruppe(mutter.armR,.16,-.6,.02); strich(loeffel,[0,0,0],[0,-.1,.65],.035,HELLHOLZ); ball(loeffel,.1,HELLHOLZ,0,-.12,.72,1,.5,1.3); verschmelze(loeffel);
  WK.wikinger(k,fam,-4.2,-3.1,1.15,{ farbe:BLAU, haar:0x7a4418, bart:0x8a501c, gr:1.08, phase:3 }); k.kreis(-4.2,-3.1,.55);
  WK.wikinger(k,fam,5.4,7.3,-.7,{ farbe:ORANGE, haar:0xe8b040, gr:.68, winkt:true, phase:2 }); k.kreis(5.4,7.3,.45);
  /* Nachbarin mit Apfelkorb */
  const gast=WK.wikinger(k,fam,-5.0,8.5,.55,{ rock:true, farbe:ROT, haar:0x6a3a14, zoepfe:true, gr:1.02, phase:4 }); k.kreis(-5.0,8.5,.55);
  const k2=gruppe(gast.rumpf,.52,.55,.22); k2.scale.setScalar(.55); korb(k2,0,0,0); verschmelze(k2);
  WK.wikinger(k,fam,-15.7,-9.5,.75,{ rock:true, farbe:LILA, haar:0xc8c4bc, kappe:CREME, gr:.98, phase:5 }); k.kreis(-15.7,-9.5,.55);
  wiege(k,6.0,-4.6);
  hund(k,[[-2.8,6.4],[1.0,5.8],[3.4,7.2],[2.4,9.6],[-1.8,9.0]]);

  return { tuer, start:[-2.6,3.6] };
}

/* Verstecke für die Edelsteine */
const verstecke=[[-8.6,-6.8],[-10.2,-9.4],[-1.8,-10.8],[4.8,-9.8],[7.2,-9.6],[16.4,-9.2],[-13.4,-4.2],[-7.4,-6.6],[2.0,-5.8],[8.4,-6.0],
  [14.0,-.8],[-14.4,1.8],[-8.8,-.8],[4.8,.2],[9.6,6.6],[15.8,7.0],[-15.2,7.2],[-8.0,8.2],[2.4,10.6],[-1.0,3.0]];

/* Gegenstände: Reihenfolge = ort 1 bis 10. steh = Platz der Figur davor, treffer = Tippfläche [Breite, Höhe, Tiefe] */
const gegenstaende=[
  { x:1.2, z:HINTEN, wand:'hinten', steh:[1.2,-11.3], kasten:[4.6,.8], treffer:[4.7,2.0,.8], trefferY:2.0, baue(g){ /* 1 Zierschilde */
      box(g,4.6,.26,.1,HELLHOLZ,0,3.0,.09);
      WK.schild(g,-1.6,3.0,.22,.72,BLAU,CREME);
      /* mittlerer Schild: rot-weiße Ringe */
      const m=gruppe(g,0,3.05,.24); [[.86,HOLZ2],[.76,ROT],[.56,CREME],[.38,ROT]].forEach(([r,f],i)=>flach(walze(m,r,.07,f,0,0,i*.025))); ball(m,.2,GOLD,0,0,.12,1,1,.6); ring(m,.81,.05,METALL2,0,0,.05);
      for(let i=0;i<8;i++){ const a=i*Math.PI/4; ball(m,.05,GOLD,Math.cos(a)*.66,Math.sin(a)*.66,.08); }
      /* rechter Schild: gelb mit grünen Strahlen */
      const s=gruppe(g,1.6,3.0,.22); flach(walze(s,.72,.08,HOLZ2,0,0,0)); flach(walze(s,.62,.1,GELB,0,0,.01));
      for(let i=0;i<6;i++){ const a=i*Math.PI/3; [[.2,.07],[.34,.09],[.48,.11]].forEach(([d,r])=>ball(s,r,GRUEN,Math.cos(a+d*.9)*d,Math.sin(a+d*.9)*d,.07,1,1,.25)); }
      ball(s,.18,METALL,0,0,.09,1,1,.6); ring(s,.67,.045,METALL2,0,0,.05); } },
  { x:8.4, z:HINTEN, wand:'hinten', steh:[8.4,-11.3], kasten:[4.0,.8], treffer:[3.9,3.5,.8], trefferY:1.4, baue(g){ /* 2 Wandteppich */
      WK.tafel(g,teppichBild(),3.4,2.97,0,3.15,.16);
      quer(walze(g,.1,3.9,HOLZ3,0,4.7,.17)); [-1.95,1.95].forEach(a=>{ ball(g,.17,GOLD,a,4.7,.17); strich(g,[a*.9,4.7,.17],[0,5.4,.08],.025,0xd8bc80); }); ball(g,.12,GOLD,0,5.4,.1);
      for(let i=0;i<17;i++){ const x=-1.6+i*.2; strich(g,[x,1.67,.17],[x,1.38,.17],.025,GELB); ball(g,.055,i%2?ROT:BLAU,x,1.36,.17); } } },
  { x:-13.3, z:-12.0, steh:[-12.7,-10.0], kasten:[3.5,1.3], treffer:[3.5,4.3,1.3], baue(g,k){ /* 3 Webstuhl */
      [-1.55,1.55].forEach(a=>{ strich(g,[a,0,.55],[a*.97,4.1,-.45],.14,HELLHOLZ); ball(g,.17,HOLZ,a*.97,4.15,-.46); box(g,.5,.14,1.1,HOLZ3,a,.07,.15); });
      quer(walze(g,.15,3.5,HOLZ,0,3.95,-.4));
      /* gewebtes Tuch in Streifen, folgt der Neigung */
      const tuch=gruppe(g,0,3.9,-.35); tuch.rotation.x=-.24;
      [ROT,GELB,BLAU,CREME,ROT,GRUEN,GELB].forEach((f,i)=>box(tuch,2.5,.21,.07,f,0,-.14-i*.21,0));
      for(let i=0;i<17;i++) strich(tuch,[-1.2+i*.15,-1.55,0],[-1.2+i*.15,-3.05,0],.013,WOLLE);
      quer(walze(tuch,.06,3.2,HOLZ2,0,-1.62,.06)); quer(walze(tuch,.06,3.2,HOLZ2,0,-2.35,.1));
      /* Webgewichte aus Stein, schwingen leicht */
      const gew=[0,1,2,3,4,5,6,7].map(i=>{ const q=lebt(tuch,-1.12+i*.32,-2.85,.02); strich(q,[0,0,0],[0,-.3,0],.014,WOLLE); ball(q,.13,i%2?STEIN:STEIN2,0,-.42,0,1,1.1,.7); return q; });
      k.anim.push(t=>gew.forEach((q,i)=>{ q.rotation.z=Math.sin(t*1.7+i*.8)*.08; }));
      /* Webschiffchen mit rotem Garn */
      ball(g,.24,HOLZ,1.2,.12,.6,1.5,.35,.55); ball(g,.13,ROT,1.2,.2,.6,1.4,.6,.8); } },
  { x:-6.8, z:3.4, steh:[-6.0,5.4], kasten:[3.9,1.8], treffer:[3.9,2.1,1.6], baue(g){ /* 4 Fellbank */
      [-.35,.02,.39].forEach((c,i)=>box(g,3.4,.18,.35,i%2?HOLZ:HELLHOLZ,0,.7,c));
      [-1.65,1.65].forEach(a=>{ box(g,.26,1.35,1.25,HOLZ2,a,.68,0); ball(g,.22,HOLZ,a,1.5,.48); ring(g,.14,.04,GOLD,a+(a<0?-.15:.15),.85,.1).rotation.y=Math.PI/2; });
      [-1.5,1.5].forEach(a=>strich(g,[a,.7,-.55],[a,1.9,-.65],.1,HOLZ2)); box(g,3.2,.3,.14,HOLZ,0,1.8,-.64);
      /* zwei zottige Felle mit gezacktem Rand: über die Lehne, den Sitz und vorn herunter */
      const weg=[[-.8,1.35],[-.79,2.02],[-.56,2.04],[-.52,1.5],[-.46,.98],[-.24,.85],[.3,.85],[.6,.84],[.69,.68],[.72,.2]];
      pelz(g,weg,-.5,.74,fellBild('#a87444','#5a3418','#e0bc8c'),0,3);
      pelz(g,weg.slice(2),.82,.52,fellBild('#ead8b4','#8a5c34','#fff4dc'),.025,11); } },
  { x:FEUERX, z:FEUERZ, steh:[.3,1.3], r:1.85, treffer:[3.4,3.5,3.0], baue(g,k){ /* 5 Feuerstelle mit Kessel */
      walze(g,1.65,.08,0x4a3a30,0,.045,0); for(let i=0;i<14;i++){ const a=i*Math.PI/7; ball(g,.3,i%2?STEIN:STEIN2,Math.cos(a)*1.55,.18,Math.sin(a)*1.55,1,.75,1); }
      [0,1,2,3].forEach(i=>{ const q=gruppe(g,0,.2+i*.03,0); q.rotation.y=i*.8+.3; quer(walze(q,.13,2.1,i%2?RINDE:RINDE2,0,0,0)); [-1.06,1.06].forEach(a=>quer(walze(q,.1,.03,0xe8c088,a,0,0))); });
      const flammen=[[-.55,.5,.75,0xff7a18],[0,.75,.95,0xff9a20],[.55,.45,.72,0xff6a10],[-.28,.85,.6,0xffe060],[.32,.82,.62,0xffd040],[-.7,-.2,.8,0xff8a18],[.7,-.15,.72,0xffa828],[0,-.5,.9,0xff7a18]]
        .map(([a,c,hh,f])=>{ const q=lebt(g,a,.22,c); const m=hell(kegel(q,.2,hh,basis(f),0,hh/2,0)); m.scale.z=.12; const n=hell(kegel(q,.11,hh*.6,basis(0xfff0a0),0,hh*.3,.02)); n.scale.z=.1; return q; });
      k.anim.push(t=>flammen.forEach((q,i)=>{ q.scale.y=.82+Math.sin(t*(9+i*1.3)+i*2)*.2+Math.sin(t*17+i)*.07; q.rotation.z=Math.sin(t*(5+i*.6)+i*1.3)*.14; }));
      /* Dreibein mit Kette und Eisenkessel */
      [[-1.35,.5],[1.35,.5],[0,-1.4]].forEach(([a,c])=>strich(g,[a,.1,c],[a*.04,3.35,c*.04],.075,EISEN)); ball(g,.15,METALL2,0,3.37,0);
      [3.1,2.88,2.66].forEach((y,i)=>{ const r=ring(g,.11,.028,METALL2,0,y,0); r.rotation.y=i%2?Math.PI/2:0; });
      ring(g,.66,.035,METALL2,0,1.9,0,Math.PI);
      ball(g,.74,0x3a3a46,0,1.5,0,1,.8,1); rohr(g,.68,.66,.28,0x3a3a46,0,1.85,0,20); flach(ring(g,.69,.08,METALL2,0,2.0,0)); ball(g,.14,0x8a8aa0,-.38,1.6,.6,.7,1.3,.35);
      walze(g,.63,.04,0xc8802c,0,1.99,0); [[-.25,.1,ORANGE],[.2,.22,LAUB2],[.1,-.2,CREME]].forEach(([a,c,f])=>ball(g,.1,f,a,2.02,c,1,.6,1));
      const dampf=[0,1,2,3].map(()=>hell(ball(g,.14,basis(0xffffff,{transparent:true,opacity:.2,depthWrite:false}),0,2.3,0)));
      k.anim.push(t=>dampf.forEach((d,i)=>{ const u=(t*.35+i/4)%1; d.position.set(Math.sin(u*6+i*2)*.3,2.15+u*1.1,Math.cos(u*5+i)*.2); d.scale.setScalar(.05+u*.11); d.material.opacity=.22*(1-u); }));
      /* Rauch zieht zur Dachöffnung, darüber fällt helles Licht herein */
      const rauch=[]; for(let i=0;i<10;i++) rauch.push(hell(ball(g,.3,basis(0xb8aea6,{transparent:true,opacity:.1,depthWrite:false}),0,4,0)));
      k.anim.push(t=>rauch.forEach((d,i)=>{ const u=(t*.12+i/10)%1; d.position.set(Math.sin(u*5+i*1.9)*(.2+u*.55),3.5+u*5.4,Math.cos(u*4+i)*(.15+u*.4)); d.scale.setScalar(.09+u*.28); d.material.opacity=.15*Math.min(1,u*5)*(1-u); }));
      const strahl=new THREE.Mesh(new THREE.CylinderGeometry(.45,.85,6.5,20,1,true),basis(0xffe8c0,{transparent:true,opacity:.028,depthWrite:false,side:THREE.DoubleSide})); strahl.position.set(0,6.0,0); g.add(strahl);
      schein(g,'rgba(255,140,40,.42)',0,1.0,.9,3.4); } },
  { x:14.7, z:HINTEN, wand:'hinten', steh:[14.4,-11.3], kasten:[3.0,.8], treffer:[2.9,3.2,.8], trefferY:1.5, baue(g,k){ /* 6 Jahreskreis-Scheibe */
      flach(walze(g,1.37,.12,HOLZ2,0,3.1,.12));
      const m=new THREE.Mesh(new THREE.CircleGeometry(1.3,40),new THREE.MeshLambertMaterial({map:jahrBild()})); m.position.set(0,3.1,.2); g.add(m);
      ring(g,1.34,.09,HOLZ3,0,3.1,.2); for(let i=0;i<12;i++){ const a=i*Math.PI/6; ball(g,.075,GOLD,Math.cos(a)*1.34,3.1+Math.sin(a)*1.34,.29); }
      strich(g,[-.7,4.25,.12],[0,5.05,.08],.03,0xd8bc80); strich(g,[.7,4.25,.12],[0,5.05,.08],.03,0xd8bc80); ball(g,.12,EISEN,0,5.05,.1);
      const z=lebt(g,0,3.1,.3); box(z,.09,.9,.05,HOLZ3,0,.4,0); const sp=kegel(z,.14,.28,HOLZ3,0,.96,0); sp.scale.z=.04; ball(z,.14,GOLD,0,0,.02,1,1,.6);
      k.anim.push(t=>{ z.rotation.z=-t*.25; }); } },
  { x:13.6, z:-7.4, steh:[12.0,-5.7], r:1.4, treffer:[2.8,2.5,2.0], baue(g){ /* 7 Vorratskrüge */
      [[-.8,.15,1.15,TON],[.45,-.35,1.38,TON2],[.65,.8,.8,TON3]].forEach(([x,z,s,f],i)=>{
        const q=gruppe(g,x,0,z); q.scale.setScalar(s);
        rohr(q,.48,.32,.5,f,0,.25,0,18); rohr(q,.5,.48,.28,f,0,.63,0,18); rohr(q,.27,.5,.42,f,0,.98,0,18); rohr(q,.34,.27,.16,f,0,1.27,0,18); flach(ring(q,.34,.045,0x6a2c14,0,1.35,0));
        flach(ring(q,.505,.03,CREME,0,.75,0)); flach(ring(q,.5,.03,CREME,0,.52,0)); for(let j=0;j<12;j++){ const a=j*Math.PI/6; ball(q,.04,CREME,Math.cos(a)*.505,.635,Math.sin(a)*.505); }
        [-1,1].forEach(v=>{ const h=ring(q,.17,.045,0x8a3c1c,v*.4,1.05,0,Math.PI); h.rotation.z=-v*1.15; });
        if(i!==2){ walze(q,.34,.09,HELLHOLZ,0,1.4,0); ball(q,.09,HOLZ,0,1.5,0); } else { walze(q,.28,.02,0xe8c860,0,1.34,0); ball(q,.2,0xe8c860,0,1.34,0,1,.5,1); } });
      for(let i=0;i<14;i++) ball(g,.055,i%2?0xe8c860:0xc8a040,1.05+(i%4)*.11,.04,1.0+(i%3)*.12,1.3,.6,1); } },
  { x:7.4, z:2.8, steh:[7.0,4.8], r:1.3, treffer:[2.5,2.2,2.2], baue(g,k){ /* 8 Handmühle */
      walze(g,1.15,.2,HELLHOLZ,0,.72,0); flach(ring(g,1.15,.05,HOLZ3,0,.72,0)); [0,1,2,3].forEach(i=>{ const a=i*Math.PI/2+.78; strich(g,[Math.cos(a)*.95,0,Math.sin(a)*.95],[Math.cos(a)*.7,.66,Math.sin(a)*.7],.12,HOLZ2); });
      rohr(g,.72,.76,.3,STEIN2,-.15,.97,0,22); flach(ring(g,.7,.035,0xe8dcb8,-.15,1.13,0));
      const o=lebt(g,-.15,1.3,0); rohr(o,.62,.66,.34,STEIN,0,0,0,22); walze(o,.17,.04,HOLZ3,0,.18,0); ball(o,.1,0xe8c860,0,.2,0,1,.4,1);
      [[.35,.2],[-.3,-.3],[-.35,.3]].forEach(([a,c])=>ball(o,.05,STEIN2,a,.18,c,1,.4,1)); walze(o,.075,.65,HOLZ,.45,.45,0); ball(o,.12,HOLZ3,.45,.8,0);
      k.anim.push(t=>{ o.rotation.y=t*1.1; });
      /* Mehl und Schale mit Körnern */
      ball(g,.28,WEISS,.55,.84,.55,1.2,.4,1); rohr(g,.32,.2,.22,HOLZ,.72,.93,-.42,14); ball(g,.27,0xe8c050,.72,1.02,-.42,1,.45,1);
      [[-.1,1.35],[.15,1.28],[.4,1.38]].forEach(([a,c])=>{ strich(g,[a,.03,c],[a+.7,.1,c+.15],.016,0xc8a040); [0,1,2].forEach(j=>ball(g,.06,0xe8c050,a+.7+j*.09,.11,c+.15+j*.02,1.3,.7,.7)); }); } },
  { x:13.6, z:4.4, dreh:-.45, steh:[11.4,5.6], kasten:[2.8,2.1], treffer:[2.8,2.0,1.6], baue(g){ /* 9 Holztruhe */
      const F=0x9a3c24;
      [-1.05,1.05].forEach(a=>[-.48,.48].forEach(c=>box(g,.28,.22,.28,HOLZ3,a,.11,c)));
      box(g,2.45,.9,1.25,F,0,.65,0); box(g,2.55,.12,1.34,HOLZ3,0,1.13,0); quer(walze(g,.6,2.45,0xb04c2c,0,1.18,0)).scale.x*=.75;
      [-.85,.85].forEach(a=>{ box(g,.17,.92,1.3,EISEN,a,.65,0); quer(walze(g,.625,.17,EISEN,a,1.18,0)).scale.x*=.76; [.35,.65,.95].forEach(y=>ball(g,.055,METALL,a,y,.67)); });
      box(g,.4,.46,.08,GOLD,0,.98,.69); ball(g,.07,SCHWARZ,0,1.02,.74); box(g,.05,.14,.03,SCHWARZ,0,.92,.74);
      [-.48,.48].forEach(a=>{ ring(g,.22,.035,GOLD,a,.6,.64); ball(g,.08,CREME,a,.6,.64,1,1,.4); });
      [-1,1].forEach(v=>{ ring(g,.22,.05,EISEN,v*1.27,.8,0).rotation.y=Math.PI/2; }); } },
  { x:-12.8, z:4.4, steh:[-11.3,6.0], r:1.05, treffer:[1.9,3.0,1.8], baue(g,k){ /* 10 Butterfass */
      rohr(g,.46,.68,1.75,HELLHOLZ,-.1,.9,0,16); [[.15,.67],[.65,.61],[1.55,.5]].forEach(([y,r])=>flach(ring(g,r,.055,EISEN,-.1,y,0)));
      for(let i=0;i<10;i++){ const a=i*Math.PI/5; strich(g,[-.1+Math.cos(a)*.665,.05,Math.sin(a)*.665],[-.1+Math.cos(a)*.47,1.76,Math.sin(a)*.47],.016,HOLZ2); }
      walze(g,.52,.13,HOLZ,-.1,1.83,0); walze(g,.16,.1,HOLZ3,-.1,1.93,0);
      const s=lebt(g,-.1,2.3,0); walze(s,.07,1.5,HOLZ2,0,.0,0); quer(walze(s,.08,.65,HOLZ,0,.75,0)); [-.33,.33].forEach(a=>ball(s,.1,HOLZ3,a,.75,0));
      k.anim.push(t=>{ s.position.y=2.25+Math.sin(t*3.4)*.28; });
      /* Schale mit gelber Butter */
      walze(g,.34,.34,HOLZ2,.72,.17,.55); rohr(g,.4,.28,.18,HOLZ,.72,.43,.55,14); ball(g,.27,0xffe070,.72,.52,.55,1,.65,1); ball(g,.12,0xffec98,.7,.68,.55,1,.8,1); } }
];

return { titel:'Das Langhaus', breite:B, tiefe:T, oben:['22,12,6','52,32,16','92,60,32'], baue, gegenstaende, verstecke };
})();

/* Raum 3: Die Schmiede. Steinwände, glühende Esse mit Blasebalg, Funken, eine Schmiedin am Amboss und eine Katze.
   Hier entstehen Spangen, Nadeln, Schmuck und Werkzeug.
   Gegenstände 1 bis 8 wie im 2D-Szenario, 9 (Schleifstein) und 10 (Gussformen-Tisch) sind neu.
   Ausgang: das große Schiebetor aus Holz in der Rückwand. Es gleitet nach rechts, dahinter Abendhimmel mit Nordlicht. */
RAEUME3D.wikingerdorf[2] = (function(){
const { HOLZ, HOLZ2, HOLZ3, HELLHOLZ, STEIN, STEIN2, ROT, BLAU, GELB, ORANGE, CREME, WEISS, SCHWARZ, GOLD, METALL, METALL2, EISEN } = WK;
const B=36, T=27, H=6.4, HINTEN=-13.5;
const AX=0;                       /* Mitte des Schiebetors */
const SCHUB=4.9;                  /* so weit gleitet das Tor nach rechts */
const KUPFER=0xd0763a, SILBER=0xdce2ea, LEDER=0x8a5226, LEDER2=0x6a3a18, TON=0xb8683a, SEIL=0xc8a468, KOHLE=0x1c1a1c, KOHLE2=0x3a3436;
const MAUER=[0x8a7c6e,0x74685e,0x998a7a,0x665c56];

const hell=m=>{ m.castShadow=false; return m; };
const flach=m=>{ m.rotation.x=Math.PI/2; return m; };   /* Walze: Achse nach vorn; Ring: flach auf den Boden */
const quer=m=>{ m.rotation.z=Math.PI/2; return m; };    /* Walze entlang x */
const ohneSchatten=g=>g.traverse(m=>{ if(m.isMesh) m.castShadow=false; });
const gruppeDreh=(par,x,y,z,dreh)=>{ const g=gruppe(par,x,y,z); g.rotation.y=dreh||0; return g; };
const lebendig=(par,x,y,z)=>{ const g=gruppe(par,x,y,z); g.userData.lebendig=true; return g; };
const leucht=(f,s)=>mat(f,{emissive:f,emissiveIntensity:s});
/* kantige Brocken (Kohle, Steine) */
let BROCKEN=null;
const brocken=(par,x,y,z,sx,sy,sz,farbe,dreh)=>{ const m=teil(par,BROCKEN,farbe,x,y,z,sx,sy,sz); m.rotation.y=dreh||0; m.rotation.x=(dreh||0)*.6; return m; };

/* ---------- Bilder ---------- */
/* Steinmauer: unregelmäßige Quader mit dunklen Fugen (kachelbar) */
function mauerBild(){
  return bild(512,512,(g)=>{ g.fillStyle='#352a24'; g.fillRect(0,0,512,512);
    const F=['#75675a','#84766a','#695d54','#7c6c5c','#8a7c70'];
    for(let r=0;r<8;r++){ let x=(r*61)%100, n=0; const ende=x+512;
      while(x<ende-1){ let w=66+Math.floor(zufall()*70); if(ende-x-w<60) w=ende-x;
        const f=F[Math.floor(zufall()*F.length)], o=zufall()*5;
        [0,-512].forEach(v=>{ const a=x+v+4, b=r*64+4, c=w-7, d=56;
          g.fillStyle=f; g.beginPath(); g.moveTo(a+10,b+o*.4); g.lineTo(a+c-9,b); g.lineTo(a+c,b+12); g.lineTo(a+c-3,b+d-8); g.lineTo(a+c-13,b+d); g.lineTo(a+8,b+d-o*.5); g.lineTo(a,b+d-13); g.lineTo(a+2,b+11); g.closePath(); g.fill();
          g.strokeStyle='rgba(255,226,196,.2)'; g.lineWidth=4; g.beginPath(); g.moveTo(a+6,b+13); g.lineTo(a+13,b+5); g.lineTo(a+c-12,b+4); g.stroke();
          g.fillStyle='rgba(30,18,10,.16)'; g.fillRect(a+8,b+d-14,c-18,8); });
        x+=w; n++; } }
    for(let i=0;i<500;i++){ g.fillStyle=i%2?'rgba(20,12,8,.22)':'rgba(220,200,180,.12)'; g.fillRect(zufall()*508,zufall()*508,3,3); } });
}
/* Abendhimmel über dem Fjord (hinter dem Tor) */
function abendBild(){
  return bild(1024,384,(g)=>{ const v=g.createLinearGradient(0,0,0,300); v.addColorStop(0,'#101a48'); v.addColorStop(.5,'#2c3a78'); v.addColorStop(.78,'#8a5a96'); v.addColorStop(1,'#f0a070');
    g.fillStyle=v; g.fillRect(0,0,1024,384);
    for(let i=0;i<110;i++){ g.fillStyle='rgba(255,248,220,'+(.4+zufall()*.6)+')'; const s=1.5+zufall()*3; g.fillRect(zufall()*1020,zufall()*170,s,s); }
    const berg=(f,y,P)=>{ g.fillStyle=f; g.beginPath(); g.moveTo(0,y); P.forEach(p=>g.lineTo(p[0],p[1])); g.lineTo(1024,y); g.closePath(); g.fill(); };
    berg('#3a3466',292,[[0,230],[120,170],[230,262],[330,215],[420,285],[600,290],[700,196],[800,250],[900,150],[1024,235]]);
    berg('#241e44',300,[[0,262],[90,232],[210,296],[780,298],[880,236],[960,268],[1024,248]]);
    const w=g.createLinearGradient(0,296,0,384); w.addColorStop(0,'#b8789a'); w.addColorStop(1,'#1c3058'); g.fillStyle=w; g.fillRect(0,296,1024,88);
    g.strokeStyle='rgba(180,255,220,.35)'; g.lineWidth=3; for(let i=0;i<28;i++){ const x=340+zufall()*340, y=304+zufall()*50; g.beginPath(); g.moveTo(x,y); g.lineTo(x+20+zufall()*40,y); g.stroke(); }
    /* Dorfdächer und ein Steg als Weg nach draußen */
    g.fillStyle='#161028'; [[300,318,90],[690,314,110]].forEach(([x,y,b])=>{ g.fillRect(x,y,b,34); g.beginPath(); g.moveTo(x-10,y); g.lineTo(x+b/2,y-34); g.lineTo(x+b+10,y); g.fill(); g.fillStyle='#ffd070'; g.fillRect(x+b/2-8,y+10,16,14); g.fillStyle='#161028'; });
    g.fillStyle='#2a2430'; g.fillRect(0,350,1024,34);
    g.fillStyle='#6a5240'; g.beginPath(); g.moveTo(486,332); g.lineTo(538,332); g.lineTo(620,384); g.lineTo(404,384); g.fill(); });
}
function nordlichtBild(){
  return bild(512,256,(g)=>{ [['90,255,170',70,26,0],['110,220,255',110,18,1.7],['180,130,255',44,14,3.1]].forEach(([f,y,d,p])=>{
    for(let x=0;x<512;x+=7){ const yy=y+Math.sin(x*.021+p)*24+Math.sin(x*.057+p*2)*9, v=g.createLinearGradient(0,yy-d*2.2,0,yy+d*.5);
      v.addColorStop(0,'rgba('+f+',0)'); v.addColorStop(.8,'rgba('+f+','+(.35+.3*Math.abs(Math.sin(x*.09+p)))+')'); v.addColorStop(1,'rgba('+f+',0)'); g.fillStyle=v; g.fillRect(x,yy-d*2.2,6,d*2.7); } }); });
}

/* ---------- Ausgang: das große Schiebetor ---------- */
function baueTor(k,sc,hinten){
  const himmel=new THREE.Mesh(new THREE.PlaneGeometry(15,5.9),basis(0xffffff,{map:abendBild()})); himmel.position.set(AX,2.9,HINTEN-3.3); hinten.add(himmel);
  const nm=basis(0xffffff,{map:nordlichtBild(),transparent:true,opacity:.8,depthWrite:false,blending:THREE.AdditiveBlending});
  const nord=new THREE.Mesh(new THREE.PlaneGeometry(12,3.4),nm); nord.position.set(AX,4.1,HINTEN-3.2); hinten.add(nord);
  const st=gruppe(hinten,0,0,0);
  hell(box(st,6.4,.04,3.2,0x5a4a42,AX,-.008,HINTEN-1.7));
  [-.75,0,.75].forEach((x,i)=>hell(box(st,.68,.05,3.1,i%2?HOLZ2:HOLZ,AX+x,.012,HINTEN-1.65)));
  [[-2.3,-1.4,.4],[2.4,-1.9,.5],[-2.7,-2.6,.55],[2.8,-.9,.3]].forEach(([x,z,r],i)=>brocken(st,AX+x,r*.4,HINTEN+z,r,r*.7,r,MAUER[i%4],i));
  /* Rahmen: dicke Pfosten und Sturz */
  const r=gruppe(hinten,AX,0,HINTEN);
  box(r,.38,4.75,.22,HOLZ3,-2.86,2.37,.04); box(r,.3,4.5,.16,HOLZ3,2.66,2.25,0);
  /* eiserne Laufschiene über dem Tor */
  box(r,10.9,.17,.2,EISEN,2.45,5.12,.36);
  [-2.9,-.4,2.45,5.2,7.85].forEach(x=>{ box(r,.16,.34,.4,METALL2,x,5.16,.18); ball(r,.07,METALL,x,5.28,.4); });
  box(r,.18,.34,.3,ROT,-2.92,5.12,.42); box(r,.18,.34,.3,ROT,7.84,5.12,.42);
  /* Führung am Boden */
  hell(box(r,10.4,.05,.14,METALL2,2.4,.03,.36));
  verschmelze(r); verschmelze(st);
  const tor=lebendig(hinten,AX,0,HINTEN+.28);
  for(let i=0;i<8;i++) box(tor,.65,4.55,.18,i%2?0xa06a36:0x8a5a2c,-2.31+i*.66,2.33,0);
  [.35,2.95,4.3].forEach(y=>{ box(tor,5.34,.26,.07,EISEN,0,y,.12); for(let i=0;i<8;i++) ball(tor,.055,METALL,-2.31+i*.66,y,.17); });
  [-1,1].forEach(s=>box(tor,.22,4.55,.08,HOLZ2,s*2.56,2.33,.12));
  const sb=box(tor,5.25,.24,.06,HOLZ2,0,3.62,.11); sb.rotation.z=.22;
  [[-1],[1]].forEach(([s])=>{ const q=box(tor,3.1,.2,.06,HOLZ2,s*1.25,1.62,.11); q.rotation.z=s*.78; });
  /* Griff und Zahlenschloss */
  ring(tor,.24,.06,METALL,-1.75,2.1,.22); box(tor,.2,.2,.1,EISEN,-1.75,2.36,.16);
  box(tor,1.5,1.2,.07,EISEN,0,2.1,.15);
  const schloss=WK.zahlenschloss(tor,0,2.02,.3); schloss.scale.setScalar(1.35);
  const rollen=[-1.8,1.8].map(x=>{ box(tor,.14,.62,.08,EISEN,x,4.76,.08); const g=lebendig(tor,x,5.18,.24); flach(walze(g,.25,.1,METALL2,0,0,0)); box(g,.38,.07,.13,METALL,0,0,0); ball(g,.07,GOLD,0,0,.09); verschmelze(g); return g; });
  verschmelze(tor); ohneSchatten(tor); ohneSchatten(r); ohneSchatten(st);
  const licht=new THREE.PointLight(0x8affc8,.15,10,1.5); licht.position.set(AX,3.2,HINTEN+.9); sc.add(licht);
  k.kasten(AX,-13.15,5.6,.8); /* geschlossenes Tor: beim Öffnen läuft die Figur ohne Wegsuche hindurch */
  return ausgang(k,{ name:'Schiebetor', einfach:'Tor', steh:[AX,-11.1], durch:[AX,-15.4],
    treffer:{x:AX,y:2.4,z:-12.9,b:5,h:4.8,t:.8}, schildOben:[AX,4.35,-12.4], glanz:[AX,2.1,-12.6],
    bewege:(auf,t)=>{ const a=Math.max(0,Math.min(1,auf/.9)), w=a*a*(3-2*a); tor.position.x=AX+SCHUB*w; rollen.forEach(r=>r.rotation.z=-SCHUB*w/.25);
      nm.opacity=.65+.25*Math.sin(t*.9); nord.position.x=AX+Math.sin(t*.23)*.7; licht.intensity=.15+.8*auf; } });
}

/* dicker Metallbarren: unten breit, oben schmaler */
function barren(par,x,y,z,w,h,d,m){
  const t=rohr(par,.5,.7071,h,m,x,y,z,4); t.geometry.rotateY(Math.PI/4); t.scale.set(w,1,d); return t;
}
/* ---------- Wandschmuck ---------- */
function pfosten(par,x){ box(par,.42,6.3,.36,HOLZ2,x,3.15,.18); box(par,.6,.28,.52,HOLZ3,x,.14,.24); [-1,1].forEach(s=>strich(par,[x+s*.12,5.35,.3],[x+s*.8,6.2,.3],.09,HOLZ3)); [4.6,1.5].forEach(y=>ball(par,.06,METALL2,x,y,.38)); }
function hufeisen(par,x,y,gr){
  const g=gruppe(par,x,y,.1); g.scale.setScalar(gr||1); const h=ring(g,.26,.07,0xa8b0b8,0,0,0,4.6); h.rotation.z=-.72;
  [-1,1].forEach(s=>ball(g,.075,0xa8b0b8,s*.19,-.18,0)); flach(walze(g,.045,.16,HOLZ3,0,.34,-.02));
}
function seilbund(par,x,y){ const g=gruppe(par,x,y,.14); [0,1,2].forEach(i=>ring(g,.42-i*.07,.055,SEIL,i*.03,-i*.02,i*.05)); strich(g,[.25,-.3,.1],[.34,-.85,.1],.045,SEIL); flach(walze(g,.07,.3,HOLZ3,0,.42,.02)); }
function kette(par,x,y,z,n){ for(let i=0;i<n;i++){ const r=ring(par,.1,.028,METALL2,x,y-i*.16,z); r.rotation.y=i%2?1.35:0; } const h=ring(par,.15,.04,METALL2,x,y-n*.16-.07,z,4.4); h.rotation.z=2.5; }
/* Regalbrett mit Töpfen, Schalen und Kannen */
function regal(par,x,y,br){
  const g=gruppe(par,x,y,0); box(g,br,.14,.62,HOLZ,0,0,.34); [-br/2+.25,br/2-.25].forEach(a=>strich(g,[a,-.6,.06],[a,-.04,.56],.06,HOLZ3));
  const n=Math.floor(br/.72); for(let i=0;i<n;i++){ const a=-br/2+.42+i*(br-.84)/Math.max(1,n-1), art=i%4;
    if(art===0){ ball(g,.27,TON,a,.32,.36,1,1.05,1); rohr(g,.11,.14,.18,TON,a,.64,.36,10); }
    else if(art===1){ rohr(g,.3,.18,.24,KUPFER,a,.19,.36,12); flach(ring(g,.3,.025,GOLD,a,.31,.36)); }
    else if(art===2){ rohr(g,.14,.22,.6,0x6a7a8a,a,.37,.36,10); ring(g,.14,.035,0x6a7a8a,a+.2,.42,.36); }
    else [0,1].forEach(j=>flach(ring(g,.22,.06,SEIL,a,.12+j*.12,.36))); }
}
/* Fell oder Leder, an zwei Zapfen aufgehängt */
function leder(par,x,y,f){ const g=gruppe(par,x,y,.1); box(g,1.05,1.35,.07,f,0,0,0); ball(g,.55,f,0,-.62,0,1,.4,.08); [-1,1].forEach(s=>{ ball(g,.22,f,s*.52,.55,0,1.1,.8,.16); ball(g,.2,f,s*.5,-.5,0,1,.9,.16); ball(g,.07,HOLZ3,s*.45,.68,.08); }); }
function fenster(par,x,y){
  const g=gruppe(par,x,y,.06); box(g,1.7,1.35,.08,basis(0x7a9ad8),0,0,0); box(g,1.7,.45,.02,basis(0xd890a8),0,-.42,.06);
  [[-.5,.35],[.35,.45],[.6,.15]].forEach(([a,b])=>box(g,.07,.07,.02,basis(0xfff6c8),a,b,.06));
  [-.75,.75].forEach(b=>box(g,2.05,.18,.26,HOLZ3,0,b,.08)); [-.92,.92].forEach(a=>box(g,.18,1.6,.24,HOLZ3,a,0,.08)); box(g,.1,1.35,.12,HOLZ3,0,0,.1); box(g,1.7,.09,.12,HOLZ3,0,0,.1);
  [-1,1].forEach(s=>{ box(g,.7,1.5,.1,HOLZ,s*1.42,0,.06); [-.45,.45].forEach(b=>box(g,.74,.12,.05,EISEN,s*1.42,b,.13)); });
}
function laterne(par,x){
  const g=gruppe(par,x,0,.95);
  strich(g,[0,5.55,-.75],[0,5.55,0],.07,HOLZ3); strich(g,[0,4.9,-.75],[0,5.5,-.15],.05,HOLZ3); strich(g,[0,5.55,0],[0,5.05,0],.022,EISEN);
  kegel(g,.3,.24,EISEN,0,4.95,0); box(g,.3,.4,.3,basis(0xffc860),0,4.64,0); box(g,.4,.08,.4,EISEN,0,4.4,0);
  [-.16,.16].forEach(a=>[-.16,.16].forEach(c=>box(g,.045,.46,.045,EISEN,a,4.66,c)));
  schein(g,'rgba(255,170,70,.55)',0,4.65,.15,2.2);
}

/* ---------- Deko am Boden (nichts davon ist ein Gegenstand) ---------- */
function fass(par,x,z,gr){
  const g=gruppe(par,x,0,z); g.scale.setScalar(gr||1);
  rohr(g,.62,.5,.7,HOLZ,0,.35,0,12); rohr(g,.5,.62,.7,HOLZ,0,1.05,0,12); walze(g,.46,.06,HOLZ2,0,1.41,0); box(g,.7,.02,.04,HOLZ3,0,1.45,0);
  [.14,.55,.85,1.28].forEach(y=>flach(ring(g,y>.4&&y<1?.6:.53,.04,EISEN,0,y,0)));
}
function kiste(par,x,y,z,gr,dreh){
  const g=gruppeDreh(par,x,y,z,dreh); box(g,gr,gr,gr,HELLHOLZ,0,gr/2,0);
  [-1,1].forEach(s=>{ [.06,.94].forEach(h=>box(g,gr+.06,gr*.13,.06,HOLZ2,0,gr*h,s*gr/2)); box(g,gr*.12,gr,.07,HOLZ2,s*gr*.44,gr/2,gr/2); const q=box(g,gr*1.1,gr*.1,.04,HOLZ,0,gr/2,s*(gr/2+.01)); q.rotation.z=.72; });
}
/* Brennholz-Stapel: runde Scheite entlang z, Stirnseiten hell */
function holzstapel(par,x,z,dreh){
  const g=gruppeDreh(par,x,0,z,dreh);
  [[5,.26],[4,.69],[3,1.12]].forEach(([n,y],r)=>{ for(let i=0;i<n;i++){ const a=(i-(n-1)/2)*.5; flach(walze(g,.25,1.5,(i+r)%2?WK.RINDE:WK.RINDE2,a,y,0)); [-1,1].forEach(s=>{ flach(walze(g,.18,.04,0xdcb078,a,y,s*.76)); flach(walze(g,.06,.05,0xa87440,a,y,s*.765)); }); } });
  [-1.42,1.42].forEach(a=>box(g,.18,1.1,.2,HOLZ3,a,.55,0));
}
/* Wagenrad, lehnt an der Wand */
function wagenrad(par,x,y,z,r){
  const g=gruppe(par,x,y,z); ring(g,r,.11,HOLZ,0,0,0); ring(g,r+.1,.045,EISEN,0,0,0);
  for(let i=0;i<8;i++){ const a=i*Math.PI/4; strich(g,[0,0,0],[Math.cos(a)*r,Math.sin(a)*r,0],.06,HOLZ2); } flach(walze(g,.2,.24,HOLZ3,0,0,0)); flach(walze(g,.08,.28,METALL,0,0,0));
}
/* Werkbank-Hocker mit Lederschürze */
function schuerzenbank(par,x,z){
  const g=gruppe(par,x,0,z); box(g,2.6,.16,.8,HOLZ,0,.72,0); [-1.05,1.05].forEach(a=>[-.25,.25].forEach(c=>strich(g,[a*1.08,0,c*1.3],[a,.68,c],.08,HOLZ3)));
  box(g,.85,.07,.86,LEDER,-.55,.83,0); box(g,.85,.55,.07,LEDER,-.55,.56,.44); ring(g,.22,.035,LEDER2,-.55,.88,-.1).rotation.x=Math.PI/2;
  /* Paar Handschuhe */
  [[.45,.05],[.85,-.12]].forEach(([a,c])=>{ ball(g,.19,LEDER2,a,.9,c,.85,.45,1.15); ball(g,.07,LEDER2,a+.17,.88,c+.08,1.2,.7,1); box(g,.28,.11,.14,CREME,a,.87,c-.25); });
}
/* Säcke mit Sand zum Gießen */
function sack(par,x,z,gr,dreh){
  const g=gruppeDreh(par,x,0,z,dreh); g.scale.setScalar(gr||1); ball(g,.52,SEIL,0,.46,0,1,.95,.9); rohr(g,.14,.34,.34,SEIL,0,.96,0,10); kegel(g,.22,.24,0xb89458,0,1.22,0).rotation.x=Math.PI; flach(ring(g,.15,.035,LEDER2,0,1.08,0));
}
/* Stapel halbfertiger Fassreifen: hell, achteckig, mit Abstandshölzern und Nieten */
function reifenstapel(par,x,z){
  const g=gruppe(par,x,0,z), hellM=mat(METALL2);
  for(let n=0;n<6;n++){ const y=.14+n*.24, R=.66-(n%2)*.04, dreh=(n%3)*.14;
    for(let i=0;i<8;i++){ const a=i*Math.PI/4+dreh, m=box(g,R*.84,.13,.1,n%2?METALL:hellM,Math.cos(a)*R,y,Math.sin(a)*R); m.rotation.y=Math.PI/2-a; ball(g,.035,0x2a2e32,Math.cos(a)*(R+.06),y,Math.sin(a)*(R+.06)); }
    if(n<5) [0,1,2,3].forEach(i=>{ const a=i*Math.PI/2+.4; box(g,.13,.13,.13,HELLHOLZ,Math.cos(a)*.6,y+.12,Math.sin(a)*.6); }); }
}
function leiter(par,x,z){ const g=gruppeDreh(par,x,0,z,-Math.PI/2); [-.4,.4].forEach(a=>strich(g,[a,0,.7],[a,3.9,-.25],.07,HOLZ)); for(let i=1;i<8;i++){ const u=i/8.4; strich(g,[-.4,u*3.9,.7-u*.95],[.4,u*3.9,.7-u*.95],.05,HELLHOLZ); } }

/* ---------- Raum ---------- */
function baue(k){
  const sc=k.scene; BROCKEN=new THREE.DodecahedronGeometry(1,0);
  const boden=WK.kornBild('#715c4c',['rgba(196,168,136,.3)','rgba(40,24,14,.3)','rgba(120,104,96,.35)']);
  const h=WK.huelle(k,{ B,T,H, himmelLicht:0xffe2c4, grund:0x4a3630, staerke:.76, sonne:0xffdcb4, sonneStaerke:.38,
    wandBild:mauerBild(), bodenBild:boden, bodenWdh:[4,3], leiste:0x3a2412, sockel:0, oeffnung:{x:AX,b:5,h:4.5} });
  sc.background=new THREE.Color(0x140c0a);
  const hinten=h.hinten, links=h.links, rechts=h.rechts;
  const tuer=baueTor(k,sc,hinten);

  /* ---------- Rückwand ---------- */
  const rw=gruppe(hinten,0,0,HINTEN), dh=gruppe(rw,0,0,0);
  [-17.6,-11.7,-4.0,12.05,17.6].forEach(x=>pfosten(dh,x));
  hufeisen(dh,-11.0,3.3,1); hufeisen(dh,-10.95,2.35,.85);
  seilbund(dh,-4.9,3.0);
  hufeisen(dh,-17.0,2.8,.9); leder(dh,16.8,2.5,LEDER);
  regal(dh,9.7,1.2,3.1); kette(dh,12.55,4.9,.45,9);
  [-11.7,-4.0,12.05].forEach(x=>laterne(dh,x));
  verschmelze(dh); ohneSchatten(dh);
  [-11.7,-4.0,12.05].forEach(x=>k.kreis(x,-13.2,.4));
  /* ---------- Seitenwände ---------- */
  [[links,-B/2,Math.PI/2],[rechts,B/2,-Math.PI/2]].forEach(([w,x,dreh],s)=>{
    const g=gruppeDreh(w,x,0,0,dreh), d=gruppe(g,0,0,0);
    [-12.9,-6.4,0,6.4,12.9].forEach(a=>pfosten(d,a));
    [-6.4,6.4].forEach(a=>laterne(d,a));
    if(!s){ /* links: lokal +x zeigt nach hinten */
      regal(d,9.6,3.3,4.2); regal(d,9.6,1.9,4.2); fenster(d,3.2,3.3); leder(d,-2.4,2.8,LEDER2); leder(d,-4.2,2.5,0xb8884e); seilbund(d,-9.6,3.2); kette(d,-11.4,4.8,.35,11); hufeisen(d,1.2,5.0,.8); hufeisen(d,5.2,5.0,.8);
    } else { /* rechts: lokal +x zeigt nach vorn */
      fenster(d,-3.2,3.3); regal(d,3.2,3.4,4.0); leder(d,-10.4,3.3,0xb8884e); seilbund(d,-8.3,3.2); [0,1,2,3].forEach(i=>hufeisen(d,8.2+i*.85,3.5-(i%2)*.45,.95)); kette(d,11.6,4.9,.35,8); wagenrad(d,-9.2,1.12,.45,.95);
    }
    verschmelze(d); ohneSchatten(d); });
  [-12.9,-6.4,0,6.4,12.9].forEach(z=>[-1,1].forEach(s=>k.kreis(s*17.7,z,.36)));
  k.kasten(17.5,-9.2,.8,2.2); /* Wagenrad rechts */

  /* ---------- Deko am Boden ---------- */
  const v=gruppe(sc,0,0,0);
  /* hinten */
  fass(v,-16.6,-8.7); fass(v,-16.8,-7.3,.85); k.kasten(-16.65,-8.05,1.55,2.6);
  holzstapel(v,-3.7,-11.7,0); k.kasten(-3.7,-11.7,1.7,1.7); /* Brennholz neben der Esse */
  sack(v,4.5,-12.2,1,.3); sack(v,5.55,-12.1,.85,-.4); k.kasten(5.0,-12.15,2.1,1.1);
  fass(v,17.0,-11.9,.9); k.kreis(17.0,-11.9,.6);
  /* linke Seite */
  holzstapel(v,-16.5,.8,Math.PI/2); k.kasten(-16.5,.8,1.7,3.1);
  leiter(v,-17.0,-4.2); k.kasten(-17.0,-4.2,1.2,1.1);
  fass(v,-16.8,8.0); k.kreis(-16.8,8.0,.66);
  kiste(v,-16.6,0,10.5,1.25,.15); kiste(v,-16.65,1.25,10.4,.85,-.3); k.kreis(-16.6,10.5,.95);
  /* rechte Seite */
  kiste(v,16.7,0,-3.4,1.2,-.1); kiste(v,16.8,1.2,-3.5,.8,.35); kiste(v,16.8,0,-2.1,.9,.25); k.kasten(16.75,-2.85,1.5,2.5);
  reifenstapel(v,17.0,4.6); k.kreis(17.0,4.6,.8);
  fass(v,17.0,8.4); fass(v,16.2,9.6,.8); k.kasten(16.65,8.95,1.7,2.3);
  /* vorn (niedrig) */
  holzstapel(v,-12.0,12.1,.04); k.kasten(-12.0,12.1,3.1,1.6);
  schuerzenbank(v,-5.6,12.1); k.kasten(-5.6,12.1,2.8,1.1);
  sack(v,1.6,12.2,.9,.5); sack(v,2.65,12.35,.75,-.2); k.kasten(2.1,12.25,2.0,1.0);
  kiste(v,8.4,0,12.2,1.0,.2); kiste(v,9.6,0,12.25,.8,-.25); k.kasten(8.95,12.2,2.4,1.2);
  reifenstapel(v,14.0,12.2); k.kreis(14.0,12.2,.8);
  /* in der Fläche */
  fass(v,-2.0,-8.0,.8); sack(v,-1.0,-7.6,.7,.8); k.kasten(-1.6,-7.85,2.1,1.3);
  kiste(v,11.8,0,-6.3,1.0,.35); sack(v,12.9,-6.1,.75,-.6); k.kasten(12.3,-6.2,2.2,1.3);
  fass(v,-5.4,6.4,.75); kiste(v,-6.5,0,6.2,.8,-.2); k.kasten(-5.95,6.3,2.0,1.1);
  sack(v,11.2,6.9,.75,.2); fass(v,12.2,7.2,.65); k.kasten(11.7,7.05,1.9,1.1);
  verschmelze(v);
  /* Pflastersteine, Steinchen und Holzspäne am Boden (flach) */
  const platten=[], kies=[], spaene=[], aussen=[];
  /* Steinplatten vor der Esse (Funkenschutz) */
  for(let i=0;i<5;i++) for(let j=0;j<3;j++) platten.push([-10.6+i*1.3+(j%2)*.3,.008,-10.1+j*.95,1.2,.025,.85,MAUER[(i+j*2)%4],(zufall()-.5)*.08]);
  for(let i=0;i<260;i++){ const x=(zufall()-.5)*34.5, z=(zufall()-.5)*25.5, r=.04+zufall()*.07; kies.push([x,r*.2,z,r*1.3,r*.45,r,MAUER[i%4],zufall()*3]); }
  for(let i=0;i<150;i++){ const x=-4+(zufall()-.5)*20, z=2+(zufall()-.5)*20; spaene.push([x,.012,z,.14+zufall()*.12,.015,.035,[0xc89a62,0xa87c48,0xdcb880][i%3],zufall()*3]); }
  for(let i=0;i<110;i++){ const s=i%2?1:-1, x=s*(19.5+zufall()*13), z=-15+zufall()*40, r=.3+zufall()*.7; aussen.push([x,r*.2,z,r,r*.55,r*.85,MAUER[i%4],zufall()*3]); }
  for(let i=0;i<50;i++){ const x=-30+zufall()*60, z=16+zufall()*18, r=.25+zufall()*.55; aussen.push([x,r*.2,z,r,r*.5,r*.85,MAUER[i%4],zufall()*3]); }
  WK.viele(sc,GEO.box,platten); WK.viele(sc,BROCKEN,kies); WK.viele(sc,GEO.box,spaene); WK.viele(sc,BROCKEN,aussen);

  /* ---------- Katze ---------- */
  katze(k,[[-8.6,9.4],[-2.2,8.6],[.8,2.6],[-2.0,.8],[-8.2,1.2],[-9.0,5.8]],1.25);

  /* ---------- Licht (mit Torlicht und Esse fünf Punktlichter) ---------- */
  flacker(k,-13.6,4.5,3.0,0xffb060,.45,15); flacker(k,12.8,4.6,-8.0,0xffc078,.45,15); flacker(k,12.4,4.5,6.2,0xffb060,.45,15);

  return { tuer, start:[0,.4] };
}

/* Verstecke für die Edelsteine */
const verstecke=[[-14.6,-8.2],[-11.2,-7.4],[-3.4,-9.4],[3.2,-9.8],[7.6,-8.6],[15.4,-7.8],[-9.0,-1.0],[-1.0,-4.6],[2.4,-1.8],[9.4,-2.4],
  [14.8,2.8],[-14.6,6.0],[-8.6,8.0],[-2.6,4.6],[1.4,7.6],[8.6,2.0],[8.4,8.8],[14.2,6.4],[-1.8,10.4],[5.6,10.2]];

/* Gegenstände: Reihenfolge = ort 1 bis 10. steh = Platz der Figur davor, treffer = Tippfläche [Breite, Höhe, Tiefe] */
const gegenstaende=[
  { x:-14.3, z:HINTEN, wand:'hinten', steh:[-14.1,-11.35], kasten:[3.9,1.2], treffer:[3.7,3.0,.9], trefferY:1.5, baue(g,k){ /* 1 Werkzeugbrett: Hämmer, Zangen, Holzschlegel, Bürste */
      box(g,3.5,2.6,.16,HELLHOLZ,0,2.95,.14); [1.6,4.3].forEach(y=>box(g,3.74,.18,.28,HOLZ3,0,y,.17)); [-1.8,1.8].forEach(x=>box(g,.18,2.86,.28,HOLZ3,x,2.95,.17));
      [-.6,.6].forEach(x=>box(g,.03,2.5,.02,HOLZ,x,2.95,.23));
      const v=.38, haken=(x,y)=>{ flach(walze(g,.05,.22,EISEN,x,y,.3)); ball(g,.075,GOLD,x,y,.42); };
      /* großer und kleiner Hammer */
      haken(-1.35,4.0); strich(g,[-1.35,3.9,v],[-1.35,2.35,v],.085,HOLZ); box(g,.74,.38,.28,EISEN,-1.35,3.82,v); box(g,.12,.42,.32,METALL,-1.7,3.82,v);
      haken(-.65,3.8); strich(g,[-.65,3.7,v],[-.65,2.65,v],.065,HOLZ); box(g,.48,.26,.2,METALL2,-.65,3.6,v); ball(g,.13,METALL2,-.4,3.6,v);
      /* zwei Zangen mit roten und blauen Griffen */
      [[.08,ROT,1],[.78,BLAU,.82]].forEach(([x,f,m])=>{ haken(x,3.98); const y=3.4; [-1,1].forEach(s=>{ strich(g,[x+s*.06,y,v],[x+s*.2*m,y+.38*m,v],.055,EISEN); strich(g,[x+s*.2*m,y+.38*m,v],[x+s*.06,y+.52*m,v],.055,EISEN); strich(g,[x+s*.02,y,v],[x-s*.16*m,y-.55*m,v],.05,EISEN); strich(g,[x-s*.16*m,y-.55*m,v],[x-s*.22*m,y-1.15*m,v],.075,f); }); flach(walze(g,.1,.16,GOLD,x,y,v+.03)); });
      /* Holzschlegel */
      haken(1.42,3.98); strich(g,[1.42,3.8,v],[1.42,2.6,v],.08,HOLZ2); quer(walze(g,.28,.6,0xd8a868,1.42,3.6,v)); [-.22,.22].forEach(a=>quer(walze(g,.29,.07,HOLZ2,1.42+a,3.6,v)));
      /* Brettchen mit Bürste und Dosen */
      box(g,3.1,.1,.4,HOLZ2,0,1.92,.38); box(g,.7,.16,.24,HOLZ,-.85,2.14,.4); box(g,.66,.1,.2,0xe8d090,-.85,2.02,.4);
      [[.15,ROT],[.6,GELB],[1.05,BLAU]].forEach(([x,f])=>{ walze(g,.16,.3,f,x,2.12,.4); walze(g,.17,.06,CREME,x,2.3,.4); });
      ohneSchatten(g); } },
  { x:9.7, z:HINTEN, wand:'hinten', steh:[9.5,-11.35], kasten:[3.7,1.2], treffer:[3.5,3.0,.9], trefferY:1.8, baue(g,k){ /* 2 Schmuckbrett: blaues Tuch mit Spangen, Armreif, Ring, Nadeln und Perlenkette */
      box(g,3.2,2.4,.14,HOLZ2,0,3.3,.14); box(g,2.9,2.1,.06,0x2c4478,0,3.3,.23);
      [2.12,4.48].forEach(y=>box(g,3.4,.18,.26,HOLZ3,0,y,.16)); [-1.62,1.62].forEach(x=>box(g,.18,2.5,.26,HOLZ3,x,3.3,.16));
      [-1.62,1.62].forEach(x=>[2.12,4.48].forEach(y=>ball(g,.09,GOLD,x,y,.31)));
      const gold=leucht(GOLD,.28), silber=leucht(SILBER,.2), v=.31;
      /* zwei ovale Spangen */
      [-.95,-.32].forEach(x=>{ ball(g,.27,gold,x,3.85,v,.85,1.2,.35); ring(g,.15,.03,0x9a7010,x,3.85,v+.09).scale.y=1.4; ball(g,.08,mat(ROT),x,3.85,v+.1); [-1,1].forEach(s=>ball(g,.045,silber,x,3.85+s*.23,v+.09)); });
      /* Ringspange mit Nadel, Armreif */
      ring(g,.28,.07,silber,.38,3.85,v); strich(g,[.04,3.7,v+.07],[.76,4.02,v+.07],.025,SILBER); ball(g,.07,gold,.04,3.7,v+.07);
      ring(g,.27,.055,gold,1.07,3.85,v,5.3).rotation.z=2.1;
      /* Perlenkette im Bogen */
      const F=[mat(ORANGE),mat(0x50b0f0),mat(0x58c070),mat(0xf07a9a)];
      for(let i=0;i<13;i++){ const u=i/12*2-1; ball(g,.085,F[i%4],u*1.15,2.72+u*u*.55,v); }
      /* Gewandnadeln mit runden Köpfen und kleine Ringe */
      [-.7,0,.7].forEach((x,i)=>{ ring(g,.1,.032,i===1?silber:gold,x,3.17,v); });
      const s=schein(g,'rgba(255,245,200,.85)',-.95,4.0,.6,.4);
      k.anim.push(t=>{ const u=Math.floor(t*.6)%3; s.position.set([-.95,.38,1.07][u],[4.0,4.05,3.95][u],.6); s.scale.setScalar(.08+Math.sin((t*.6%1)*Math.PI)*.5); });
      ohneSchatten(g); } },
  { x:-8.0, z:-12.1, steh:[-7.4,-9.5], kasten:[6.0,2.8], treffer:[5.6,4.3,2.6], baue(g,k){ /* 3 Esse mit Blasebalg */
      /* gemauerter Herd */
      box(g,3.2,.95,2.1,0x6a5e56,-.75,.48,0);
      for(let r=0;r<2;r++) for(let i=0;i<4;i++){ const w=.76; box(g,w,.4,.1,MAUER[(i+r)%4],-1.98+i*.82+(r?.04:-.02),.26+r*.46,1.07); }
      box(g,3.45,.2,2.3,STEIN2,-.75,1.05,0);
      /* Randsteine um die Glut */
      [[-.75,-.82,2.9,.36],[-.75,.9,2.9,.3]].forEach(([x,z,w,d])=>box(g,w,.22,d,STEIN,x,1.24,z)); [-2.15,.65].forEach(x=>box(g,.34,.22,1.4,STEIN,x,1.24,.05));
      /* Glutbett */
      box(g,2.5,.08,1.3,leucht(0xc83808,.7),-.75,1.19,.05);
      const gl=[leucht(0xff7a10,.9),leucht(0xffc030,.95),leucht(0xd83c08,.7),mat(KOHLE2)];
      for(let i=0;i<46;i++){ const u=zufall()*2-1, w=zufall()*2-1, r=.1+zufall()*.1; brocken(g,-.75+u*1.12,1.27+(1-Math.abs(u))*.12,.05+w*.52,r,r*.75,r,gl[Math.abs(u)>.75?3:i%4],i*1.7); }
      const flammen=[[-1.35,.1,.7],[-.75,-.1,1],[-.2,.15,.78],[-1.0,.35,.5],[-.45,-.3,.62]].map(([x,z,s],i)=>{ const f=lebendig(g,x,1.3,z); hell(kegel(f,.2*s,.85*s,basis(0xff7a10,{transparent:true,opacity:.8,depthWrite:false}),0,.42*s,0)); hell(kegel(f,.1*s,.52*s,basis(0xffe060),0,.27*s,.04)); k.anim.push(t=>{ f.scale.set(1+Math.sin(t*7+i*2)*.15,.85+Math.sin(t*11+i*3.1)*.28+Math.sin(t*5.3+i)*.12,1); }); return f; });
      /* Rückwand aus Stein, Rauchfang und Kamin */
      box(g,3.45,2.2,.4,0x544842,-.75,2.2,-1.08);
      const haube=rohr(g,.72,1.9,1.35,0x7a5a48,-.75,3.8,-.72,4); haube.geometry.rotateY(Math.PI/4); haube.scale.set(1.3,1,.65);
      box(g,3.65,.24,1.95,EISEN,-.75,3.08,-.72); [-1.9,-.75,.4].forEach(x=>ball(g,.08,GOLD,x,3.08,.27));
      box(g,1.2,1.9,.8,0x6a5e56,-.75,5.4,-.9); [4.75,5.45,6.15].forEach(y=>box(g,1.28,.09,.86,STEIN2,-.75,y,-.9));
      [-2.3,.8].forEach(x=>box(g,.34,2.0,.34,STEIN2,x,2.15,-.9));
      /* Blasebalg auf einem Bock, Düse in die Glut */
      [[1.4,-.45],[1.4,.45],[2.35,-.45],[2.35,.45]].forEach(([x,z])=>box(g,.14,.82,.14,HOLZ3,x,.41,z)); box(g,1.35,.12,1.15,HOLZ2,1.9,.86,0);
      quer(walze(g,.09,.75,METALL2,.82,1.24,0)); quer(walze(g,.14,.2,EISEN,1.14,1.24,0));
      const brett=(p,y)=>{ box(p,.75,.12,.5,HOLZ,.42,y,0); flach(walze(p,.58,.12,HOLZ,1.02,y,0)).rotation.x=0; box(p,.5,.12,.9,HOLZ,.75,y,0); [[.5,0],[1.15,.32],[1.15,-.32]].forEach(([a,c])=>ball(p,.065,GOLD,a,y+.07,c)); };
      const unten=gruppe(g,1.15,1.0,0); brett(unten,0);
      const falten=[1,2,3].map(i=>{ const f=lebendig(g,1.15,1.04,0); ball(f,.55,i%2?LEDER:LEDER2,.9,0,0,1.1,.16,1); ball(f,.3,i%2?LEDER:LEDER2,.45,0,0,1.4,.2,.9); verschmelze(f); return f; });
      const oben=lebendig(g,1.15,1.1,0); brett(oben,0); strich(oben,[1.3,.05,0],[2.05,.2,0],.08,HELLHOLZ); quer(walze(oben,.1,.1,HOLZ3,2.08,.21,0)); verschmelze(oben);
      /* Funken */
      const funken=[]; for(let i=0;i<14;i++){ const f=lebendig(g,-.75,1.4,0); hell(box(f,.07,.07,.07,basis(i%3?0xffb020:0xfff080),0,0,0)); funken.push(f); }
      const gluehen=schein(g,'rgba(255,120,30,.7)',-.75,1.6,.5,3.6);
      k.anim.push(t=>{ const p=.5+.5*Math.sin(t*2.2), w=.09+.34*p; oben.rotation.z=w; falten.forEach((f,i)=>{ f.rotation.z=w*(i+.5)/3.4; });
        gluehen.scale.setScalar(3.1+(1-p)*1.0+Math.sin(t*9)*.15);
        funken.forEach((f,i)=>{ const u=(t*(.45+(i%4)*.09)+i*.137)%1; f.position.set(-.75+Math.sin(i*5.3)*.9+Math.sin(t*3+i)*.18*u,1.4+u*1.55,.1+Math.cos(i*3.7)*.45+u*.15); f.scale.setScalar(1.1-u*.85); }); });
      ohneSchatten(g); flacker(k,-8.6,2.3,-10.4,0xff7a28,.95,13); } },
  { x:-4.1, z:-3.3, steh:[-3.1,-1.3], kasten:[4.5,2.0], treffer:[4.4,2.7,1.9], baue(g,k){ /* 4 Amboss-Werkbank, an der die Schmiedin arbeitet */
      const AM=-.35;
      /* Amboss auf einem Holzklotz */
      rohr(g,.55,.68,.78,WK.RINDE,AM,.39,0,12); walze(g,.53,.05,HELLHOLZ,AM,.8,0); flach(ring(g,.62,.05,EISEN,AM,.25,0)); flach(ring(g,.3,.02,HOLZ,AM,.83,0));
      const E=0x4a525c;
      box(g,.8,.14,.6,E,AM,.9,0); box(g,.4,.24,.34,E,AM,1.07,0); box(g,1.05,.22,.5,E,AM+.05,1.29,0); box(g,1.07,.04,.52,METALL,AM+.05,1.41,0);
      const horn=kegel(g,.22,.66,E,AM+.9,1.29,0); horn.rotation.z=-Math.PI/2;
      /* glühendes Werkstück: eine Spange */
      ring(g,.15,.05,leucht(0xff8a20,.9),AM-.05,1.47,0,5.2).rotation.x=Math.PI/2;
      const glut=schein(g,'rgba(255,140,40,.7)',AM-.05,1.55,.1,.9);
      /* Werkbank daneben */
      [[.95,-.55],[.95,.55],[2.1,-.55],[2.1,.55]].forEach(([x,z])=>box(g,.17,1.0,.17,HOLZ3,x,.5,z));
      box(g,1.45,.16,1.45,HOLZ,1.52,1.08,0); box(g,1.3,.1,1.25,HOLZ2,1.52,.4,0);
      ring(g,.2,.05,leucht(GOLD,.25),1.2,1.21,-.3).rotation.x=Math.PI/2; ball(g,.19,leucht(KUPFER,.15),1.75,1.2,-.35,1.2,.28,.85); ball(g,.05,ROT,1.75,1.26,-.35);
      strich(g,[1.1,1.2,.25],[1.75,1.2,.5],.045,HELLHOLZ); box(g,.24,.16,.36,METALL2,1.82,1.23,.52);
      rohr(g,.22,.17,.25,TON,2.0,1.29,.05,10); [0,1,2].forEach(i=>ball(g,.07,SILBER,1.94+i*.06,1.43,.02+(i%2)*.08));
      kiste(g,1.5,.45,0,.5,.2);
      /* Schmiedin */
      const s=WK.wikinger(k,g,AM-1.07,.52,Math.PI/2,{ gr:1.1, farbe:0x3a7a58, haar:0xb85018, zoepfe:true, ruhig:true });
      const sch=gruppe(s.rumpf,0,0,0); const latz=new THREE.Mesh(new THREE.CylinderGeometry(.33,.4,.62,12,1,true,-.7,1.4),mat(LEDER,{side:THREE.DoubleSide})); latz.position.set(0,.74,0); sch.add(latz); box(sch,.3,.3,.06,LEDER,0,1.22,.31); [-1,1].forEach(v=>strich(sch,[v*.13,1.35,.31],[v*.17,1.56,.08],.025,LEDER2)); box(sch,.22,.16,.04,LEDER2,0,.68,.38).rotation.x=-.2; verschmelze(sch);
      const tuch=gruppe(s.kopf,0,0,0); ball(tuch,.32,ROT,0,.13,-.05,1.04,.72,1.04); ball(tuch,.1,ROT,0,.12,-.38); verschmelze(tuch);
      const ham=gruppe(s.armR,.16,-.6,.02); strich(ham,[0,0,-.08],[0,-.06,.55],.04,HELLHOLZ); box(ham,.2,.34,.22,EISEN,0,-.06,.58); box(ham,.22,.06,.24,METALL,0,.12,.58); verschmelze(ham);
      s.armL.rotation.x=-.8; s.armL.rotation.z=.15;
      const zange=gruppe(s.armL,-.16,-.6,.02); [-.04,.04].forEach(a=>strich(zange,[a,0,-.1],[.65+a*.3,-.28,.62],.028,EISEN)); verschmelze(zange);
      ohneSchatten(s.g);
      const funken=[]; for(let i=0;i<9;i++){ const f=lebendig(g,AM,1.5,0); hell(box(f,.06,.06,.06,basis(i%2?0xffe060:0xffa030),0,0,0)); funken.push(f); }
      k.anim.push(t=>{ const u=(t*1.1)%1, w=u<.72?u/.72:1-(u-.72)/.28; s.armR.rotation.x=-.85-w*1.15; s.kopf.rotation.x=.18-w*.08;
        funken.forEach((f,i)=>{ const q=u<.38?u/.38:1; f.visible=u<.38; f.position.set(AM-.05+Math.cos(i*1.7)*q*.85,1.5+q*(.5+(i%3)*.2)-q*q*.55,Math.sin(i*2.3)*q*.7); });
        glut.scale.setScalar(.7+(u<.2?(1-u/.2)*.9:0)); }); } },
  { x:-12.8, z:-3.6, dreh:.08, steh:[-12.0,-1.55], kasten:[3.3,1.9], treffer:[3.1,1.8,1.7], baue(g,k){ /* 5 Wassertrog aus Holz mit Dampf */
      [-1.1,1.1].forEach(x=>{ box(g,.34,.32,1.55,HOLZ3,x,.16,0); });
      box(g,2.7,.14,1.0,HOLZ2,0,.37,0);
      [-1,1].forEach(s=>{ [0,1,2].forEach(i=>{ const q=box(g,2.8+i*.1,.28,.14,i%2?HOLZ2:HOLZ,0,.55+i*.27,s*(.53+i*.065)); q.rotation.x=s*.23; });
        const e=box(g,.16,.86,1.38,HOLZ2,s*1.43,.82,0); e.rotation.z=-s*.1; });
      [-.85,.85].forEach(x=>[-1,1].forEach(s=>{ const q=box(g,.14,.9,.06,EISEN,x,.83,s*.675); q.rotation.x=s*.23; ball(g,.05,METALL,x,1.12,s*.78); }));
      [-1,1].forEach(s=>{ box(g,3.1,.1,.16,HOLZ3,0,1.27,s*.71); box(g,.18,.1,1.55,HOLZ3,s*1.5,1.27,0); });
      const wm=basis(0x48a8d8,{transparent:true,opacity:.88});
      hell(box(g,2.86,.04,1.3,wm,0,1.16,0));
      const wellen=[0,1,2].map(i=>{ const m=new THREE.Mesh(new THREE.TorusGeometry(1,.035,4,24),basis(0xd8f4ff,{transparent:true,opacity:.6,depthWrite:false})); m.rotation.x=Math.PI/2; m.position.set([-.7,.5,.05][i],1.2,[.1,-.15,.2][i]); g.add(m); return m; });
      /* runde Holzkelle am Rand */
      rohr(g,.24,.18,.22,HELLHOLZ,1.55,1.44,.35,10); strich(g,[1.55,1.5,.5],[1.62,1.45,1.05],.05,HELLHOLZ);
      const dampf=[0,1,2,3,4,5,6,7,8].map(i=>{ const d=schein(g,'rgba(200,215,230,.34)',0,1.3,0,.3); d.material.blending=THREE.NormalBlending; return d; });
      k.anim.push(t=>{ wellen.forEach((w,i)=>{ const u=(t*.45+i/3)%1; w.scale.set(.08+u*.45,.08+u*.38,1); w.material.opacity=.65*(1-u); });
        dampf.forEach((d,i)=>{ const u=(t*(.24+(i%3)*.04)+i*.381)%1; d.position.set(-1.0+((i*5)%9)*.25+Math.sin(t*.9+i*2+u*4)*.14,1.25+u*.95,Math.sin(i*2.6)*.4); const q=Math.sin(u*Math.PI)*(.22+u*.22)+.01; d.scale.set(q*1.3,q*.8,1); }); }); } },
  { x:14.4, z:HINTEN, wand:'hinten', steh:[14.2,-11.35], kasten:[3.5,1.2], treffer:[3.3,3.0,.9], trefferY:1.5, baue(g,k){ /* 6 Metalltafel: vier Metalle als Proben (Eisen, Kupfer, Silber, Gold) */
      box(g,3.0,2.8,.18,HELLHOLZ,0,2.8,.15); [1.32,4.28].forEach(y=>box(g,3.2,.18,.3,HOLZ3,0,y,.17)); [-1.55,1.55].forEach(x=>box(g,.18,3.14,.3,HOLZ3,x,2.8,.17));
      /* je Feld ein Brettchen mit 2 oder 3 dicken, gestapelten Barren (oben schmaler) */
      [[-.74,3.02,0x6a727e,0xb8c0cc,3],[.74,3.02,0xd87434,0xffc090,2],[-.74,1.82,0xd4dce6,0xffffff,2],[.74,1.82,0xf0b820,0xfff0a0,3]].forEach(([x,y,f,l,n])=>{
        box(g,1.3,.14,.62,HOLZ2,x,y,.53); [-.5,.5].forEach(a=>strich(g,[x+a,y-.24,.26],[x+a,y-.04,.72],.045,HOLZ3));
        const m=leucht(f,.22), plaetze=n>2?[[-.29,0],[.29,0],[0,1]]:[[0,0],[.04,1]];
        plaetze.forEach(([a,e])=>{ const w=n>2?.54:.9-e*.14, yy=y+.07+.17+e*.34;
          barren(g,x+a,yy,.55,w,.32,.4,m);
          ball(g,.06,basis(l),x+a-w*.2,yy+.05,.55+.19,1.5,.7,.35); });
      });
      /* Zeichen oben: Zahnkranz aus Perlen */
      ball(g,.2,leucht(GOLD,.3),0,4.62,.2,1,1,.5); ring(g,.3,.05,EISEN,0,4.62,.2);
      ohneSchatten(g); } },
  { x:-11.6, z:3.6, steh:[-10.7,5.6], r:1.15, treffer:[2.4,2.3,2.2], baue(g,k){ /* 7 Kohlenkorb: geflochtener Korb voll Holzkohle */
      const R=0xc89448, R2=0x9a6a2c;
      rohr(g,1.0,.78,1.15,R2,0,.58,0,18);
      for(let i=0;i<18;i++){ const a=i*Math.PI/9; strich(g,[Math.cos(a)*.8,.04,Math.sin(a)*.8],[Math.cos(a)*1.03,1.17,Math.sin(a)*1.03],.045,R); }
      [.2,.45,.7,.95].forEach((y,i)=>flach(ring(g,.82+y*.19,.06,i%2?R:HELLHOLZ,0,y,0)));
      flach(ring(g,1.03,.11,R,0,1.17,0));
      [-1,1].forEach(s=>ring(g,.3,.075,R2,s*1.04,1.2,0,Math.PI).rotation.y=Math.PI/2);
      const K=[mat(KOHLE),mat(KOHLE2),leucht(0x2a2c38,.25)];
      for(let i=0;i<34;i++){ const a=i*2.4, d=Math.sqrt(i/34)*.82, r=.2+zufall()*.09; brocken(g,Math.cos(a)*d,1.2+(1-d)*.42,Math.sin(a)*d,r,r*.85,r,K[i%3],i*1.3); }
      [[1.15,.75],[.85,1.05],[1.3,.35]].forEach(([x,z],i)=>brocken(g,x,.13,z,.17,.13,.16,K[i%3],i));
      const gl=schein(g,'rgba(190,210,255,.8)',0,1.75,.3,.3);
      k.anim.push(t=>{ gl.scale.setScalar(.05+Math.pow(Math.max(0,Math.sin(t*1.9)),4)*.45); }); } },
  { x:6.2, z:-4.2, dreh:-.08, steh:[5.8,-2.2], kasten:[3.0,1.8], treffer:[2.8,3.4,1.6], baue(g,k){ /* 8 Händlerwaage auf einem Tisch */
      [-1.15,1.15].forEach(x=>[-.55,.55].forEach(z=>box(g,.19,.9,.19,HOLZ3,x,.45,z))); box(g,2.8,.17,1.5,HOLZ,0,.98,0); box(g,2.4,.12,.1,HOLZ2,0,.45,.55);
      const M=leucht(GOLD,.18), M2=0xa8781c;
      walze(g,.42,.12,M2,0,1.13,-.1); walze(g,.26,.12,M,0,1.24,-.1); walze(g,.08,1.8,M,0,2.15,-.1); ball(g,.14,M,0,3.2,-.1); ring(g,.12,.03,M2,0,3.38,-.1);
      const balken=lebendig(g,0,3.0,.04); quer(walze(balken,.06,2.5,M,0,0,0)); [-1.25,1.25].forEach(x=>ball(balken,.1,M2,x,0,0)); flach(walze(balken,.11,.14,M2,0,0,0)); kegel(balken,.06,.4,M2,0,-.22,.08).rotation.x=Math.PI; verschmelze(balken);
      const schalen=[-1,1].map(s=>{ const p=lebendig(g,s*1.25,3.0,.04);
        [0,2.1,4.2].forEach(a=>strich(p,[0,0,0],[Math.cos(a)*.48,-1.12,Math.sin(a)*.48],.016,M2));
        rohr(p,.56,.34,.17,M,0,-1.2,0,18); flach(ring(p,.56,.035,M2,0,-1.11,0));
        if(s<0){ [[-.15,.1,.15],[.18,-.08,.12],[.05,.22,.1]].forEach(([x,z,r])=>{ walze(p,r,r*1.6,EISEN,x,-1.1+r*.8,z); ball(p,r*.35,METALL,x,-1.1+r*1.75,z); }); }
        else { for(let i=0;i<7;i++){ const a=i*1.9, d=i?.22:0; ball(p,.11,leucht(i%2?0xf08a20:SILBER,.25),Math.cos(a)*d,-1.07+(i?0:.1),Math.sin(a)*d,1,.7,1); } }
        verschmelze(p); ohneSchatten(p); return p; });
      /* Gewichte auf dem Tisch */
      [[-.8,.45,.15],[-.42,.5,.12],[-.12,.52,.09]].forEach(([x,z,r])=>{ walze(g,r,r*1.7,EISEN,x,1.07+r*.85,z); ball(g,r*.35,METALL,x,1.07+r*1.85,z); });
      ball(g,.26,LEDER,.75,1.28,.35,1.1,.9,1); kegel(g,.13,.2,LEDER,.75,1.55,.35); flach(ring(g,.09,.025,GOLD,.75,1.5,.35));
      k.anim.push(t=>{ const w=Math.sin(t*1.1)*.09; balken.rotation.z=w; schalen.forEach((p,i)=>{ const s=i?1:-1; p.position.set(s*1.25*Math.cos(w),3.0+s*1.25*Math.sin(w),.04); }); }); } },
  { x:12.2, z:.2, dreh:-.14, steh:[11.5,2.25], kasten:[3.0,2.0], treffer:[2.7,2.7,1.8], baue(g,k){ /* 9 Schleifstein: großes Steinrad mit Kurbel in einem Holzgestell */
      [-.62,.62].forEach(z=>{ [-1,1].forEach(s=>strich(g,[s*1.15,.05,z],[s*.12,1.38,z],.13,HOLZ)); box(g,2.5,.2,.26,HOLZ3,0,.14,z); box(g,.5,.22,.28,HOLZ2,0,1.38,z); });
      [-1.15,1.15].forEach(x=>box(g,.22,.17,1.5,HOLZ3,x,.14,0));
      flach(walze(g,.09,1.75,EISEN,0,1.4,0));
      const rad=lebendig(g,0,1.4,0);
      flach(walze(rad,1.12,.46,0xc8bca0,0,0,0)); [-.24,.24].forEach(z=>{ ring(rad,.9,.025,0xa89c80,0,0,z); ring(rad,.55,.02,0xa89c80,0,0,z); flach(walze(rad,.24,.05,HOLZ2,0,0,z)); box(rad,.14,.14,.07,EISEN,0,0,z); });
      [[.7,.15,.07],[-.35,.68,.05],[-.65,-.4,.08],[.15,-.75,.05],[.35,.55,.04]].forEach(([x,y,r])=>ball(rad,r,0x8a8070,x,y,.235,1,1,.25));
      strich(rad,[0,0,.82],[.5,.12,.82],.065,METALL2); flach(walze(rad,.09,.42,HELLHOLZ,.5,.12,1.0));
      verschmelze(rad);
      /* Tretbrett */
      const tritt=box(g,1.35,.1,.34,HELLHOLZ,.35,.32,.9); tritt.rotation.z=.12;
      const funken=[]; for(let i=0;i<6;i++){ const f=lebendig(g,-1,1.9,0); hell(box(f,.05,.05,.05,basis(0xffd860),0,0,0)); funken.push(f); }
      k.anim.push(t=>{ rad.rotation.z=t*1.5; const an=Math.sin(t*.8)>.35; funken.forEach((f,i)=>{ const u=(t*1.8+i/6)%1; f.visible=an; f.position.set(-.8-u*.75,1.98+u*.45-u*u*1.1,.18+Math.sin(i*2.1)*u*.3); }); }); } },
  { x:5.0, z:4.4, dreh:.1, steh:[4.5,6.5], kasten:[3.7,2.1], treffer:[3.4,2.1,1.9], baue(g,k){ /* 10 Gussformen-Tisch: Steinformen und ein Schmelztiegel */
      [-1.35,1.35].forEach(x=>[-.65,.65].forEach(z=>box(g,.24,.95,.24,HOLZ3,x,.48,z))); box(g,3.3,.2,1.8,HOLZ,0,1.04,0); [-.6,0,.6].forEach(z=>box(g,3.25,.02,.03,HOLZ2,0,1.15,z)); box(g,2.9,.14,.12,HOLZ2,0,.42,0);
      const F=0xc4b49c, TIEF=0x4a3c34, gold=leucht(0xffc830,.45), silber=leucht(SILBER,.25);
      const form=(x,z,dreh)=>{ const f=gruppeDreh(g,x,1.15,z,dreh); box(f,.85,.17,.68,F,0,.085,0); [-1,1].forEach(s=>ball(f,.04,TIEF,s*.34,.17,s*.25,1,.5,1)); return f; };
      /* Form für einen Ring (leer) */
      const a=form(-1.05,-.38,.15); flach(ring(a,.18,.055,TIEF,0,.17,0)); box(a,.09,.03,.18,TIEF,0,.17,.27);
      /* Form für eine ovale Spange (gefüllt) */
      const b=form(-.8,.45,-.2); ball(b,.26,TIEF,0,.165,0,1.15,.12,.82); ball(b,.2,gold,0,.19,0,1.15,.18,.82); box(b,.1,.03,.2,gold,.32,.175,0);
      /* Form für einen Haken und Perlen */
      const c=form(.1,-.25,-.1); ring(c,.17,.05,silber,-.06,.18,0,4.4).rotation.x=Math.PI/2; [-.16,.04,.22].forEach(z=>ball(c,.06,TIEF,.26,.17,z,1,.4,1));
      /* Schmelztiegel mit flüssigem Metall auf einem Stein */
      box(g,.9,.14,.9,STEIN2,1.0,1.22,.05);
      rohr(g,.4,.28,.52,TON,1.0,1.55,.05,14); flach(ring(g,.4,.06,0x8a4a28,1.0,1.81,.05)); walze(g,.35,.03,leucht(0xff9a18,1),1.0,1.81,.05);
      kegel(g,.12,.24,TON,.56,1.78,.05).rotation.z=Math.PI/2+.25;
      const gl=schein(g,'rgba(255,150,40,.75)',1.0,1.98,.15,1.3);
      const blasen=[0,1,2].map(i=>{ const f=lebendig(g,1.0,1.82,.05); hell(ball(f,.07,basis(0xffe060),0,0,0)); return f; });
      /* kleine Zange und fertige Stücke */
      [-.05,.05].forEach(z=>strich(g,[-.15,1.19,.6+z],[.75,1.19,.68-z],.028,EISEN));
      ring(g,.1,.035,gold,1.42,1.19,-.55).rotation.x=Math.PI/2; ring(g,.09,.032,silber,1.05,1.19,-.62).rotation.x=Math.PI/2;
      k.anim.push(t=>{ gl.scale.setScalar(1.2+Math.sin(t*3.2)*.22); blasen.forEach((f,i)=>{ const u=(t*.8+i/3)%1; f.position.set(1.0+Math.cos(i*2.2)*.18,1.8+Math.sin(u*Math.PI)*.07,.05+Math.sin(i*2.2)*.18); f.scale.setScalar(Math.sin(u*Math.PI)+.01); }); }); } }
];
return { titel:'Die Schmiede', breite:36, tiefe:27, oben:['14,9,8','34,22,18','60,42,32'], baue, gegenstaende, verstecke };
})();

/* Raum 4: Der Runenstein. Nacht auf einem Hügel: Sterne, bewegte grüne Nordlichter, unten der Fjord und das Dorf
   mit warmen Fenstern, Glühwürmchen und ein Fuchs.
   Gegenstände 1 bis 8 wie im 2D-Szenario, 9 (Signalhorn) und 10 (Lagerfeuer) sind neu.
   Ausgang: das Steintor mit Runen. Zwei Steinflügel öffnen sich, dahinter führt der Weg zum Strand im ersten Morgenlicht. */
RAEUME3D.wikingerdorf[3] = (function(){
const B=36, T=27, HINTEN=-13.5;
const AX=7.4, TZ=-12.4;                 /* Mitte und Ebene des Steintors */
const KANTE=-16.6, WASSER_Y=-5;         /* hintere Hügelkante, Höhe des Fjords */
const STEIN=0xaab0ba, STEIN2=0x858c9a, STEIN3=0xc4cad2, STEIND=0x5c6272, MOOS=0x4f8a4a, MOOS2=0x6aa456;
const HOLZ=0x9a6a3c, HOLZ2=0x70482a, HOLZ3=0x4a2e18, HELLHOLZ=0xd0a46c, ROT=0xc83c30, GOLD=0xf0bc34, CREME=0xf6ecd2, WEISS=0xfaf8f2, SCHWARZ=0x16100c, LEDER=0xa86c38;

const ohneSchatten=g=>g.traverse(m=>{ if(m.isMesh) m.castShadow=false; });
const weich=u=>{ const a=Math.max(0,Math.min(1,u)); return a*a*(3-2*a); };
let K7=null; const KLEIN=()=>K7||(K7=new THREE.SphereGeometry(1,7,5));
let KA=null; const KANTIG=()=>KA||(KA=new THREE.DodecahedronGeometry(1,0));
/* verjüngtes Rohrstück von a nach b (r1 am Anfang, r2 am Ende) */
function zapfen(par,a,b,r1,r2,c){
  const A=V(a[0],a[1],a[2]), E=V(b[0],b[1],b[2]), d=E.clone().sub(A), l=d.length();
  const m=rohr(par,r2,r1,l,c,0,0,0,12); m.position.copy(A).addScaledVector(d,.5); m.quaternion.setFromUnitVectors(V(0,1,0),d.normalize()); return m;
}
function fels(par,x,y,z,sx,sy,sz,c,dreh){ const m=teil(par,KANTIG(),c,x,y,z,sx,sy,sz); m.rotation.y=dreh||0; return m; }
/* viele leuchtende Punkte als ein Zeichenaufruf. liste: [[x,y,z]] */
function punkte(par,liste,farbe,groesse,opt){
  const P=[]; liste.forEach(p=>P.push(p[0],p[1],p[2]));
  const geo=new THREE.BufferGeometry(); geo.setAttribute('position',new THREE.Float32BufferAttribute(P,3));
  const m=new THREE.PointsMaterial(Object.assign({ color:farbe, size:groesse, transparent:true, depthWrite:false, blending:THREE.AdditiveBlending, map:leuchtBild('rgba(255,255,255,1)') },opt||{}));
  const o=new THREE.Points(geo,m); o.frustumCulled=false; par.add(o); return o;
}
function flaeche(par,w,h,m,x,y,z){ const q=new THREE.Mesh(new THREE.PlaneGeometry(w,h),m); q.position.set(x,y,z); par.add(q); return q; }

/* ---------- Bilder ---------- */
function himmelBild(){
  return bild(64,512,g=>{ const v=g.createLinearGradient(0,0,0,512); v.addColorStop(0,'#060a24'); v.addColorStop(.3,'#0d1a42'); v.addColorStop(.47,'#24507a'); v.addColorStop(.52,'#2c5a74'); v.addColorStop(1,'#10223a'); g.fillStyle=v; g.fillRect(0,0,64,512); });
}
/* Nordlicht-Vorhang: senkrechte Strahlen, unten hell, nach oben verblassend (kachelbar) */
function nordlichtBild(farben){
  return bild(512,256,g=>{
    for(let x=0;x<512;x+=3){
      const w=x/512*Math.PI*2, unten=198+Math.sin(w*2)*30+Math.sin(w*5+1)*14, hoch=96+Math.sin(w*3+2)*44+zufall()*46, a=.3+.4*Math.abs(Math.sin(w*4+.7))+zufall()*.22;
      const v=g.createLinearGradient(0,unten-hoch,0,unten+16);
      v.addColorStop(0,'rgba('+farben[1]+',0)'); v.addColorStop(.5,'rgba('+farben[1]+','+(a*.45)+')'); v.addColorStop(.88,'rgba('+farben[0]+','+Math.min(1,a)+')'); v.addColorStop(1,'rgba('+farben[0]+',0)');
      g.fillStyle=v; g.fillRect(x,unten-hoch,3.6,hoch+16); } });
}
function wasserBild(){
  return bild(512,512,g=>{ g.fillStyle='#1c4466'; g.fillRect(0,0,512,512);
    for(let i=0;i<520;i++){ g.fillStyle=['rgba(120,200,220,.28)','rgba(10,26,52,.4)','rgba(110,240,190,.16)'][i%3]; g.fillRect(zufall()*480,zufall()*508,10+zufall()*34,2); } });
}
/* weiche Glanzstreifen für Spiegelungen auf dem Wasser */
function streifenBild(farbe){
  return bild(256,256,g=>{ for(let i=0;i<90;i++){ const y=i*2.8+zufall()*4, mitte=128+(zufall()-.5)*70, br=20+zufall()*90, a=.75*Math.sin(Math.PI*Math.min(1,(i+4)/96));
    const v=g.createLinearGradient(mitte-br,0,mitte+br,0); v.addColorStop(0,'rgba('+farbe+',0)'); v.addColorStop(.5,'rgba('+farbe+','+a+')'); v.addColorStop(1,'rgba('+farbe+',0)'); g.fillStyle=v; g.fillRect(mitte-br,y,br*2,1.6); } });
}
/* Blick durch das offene Tor: Sonnenaufgang, Meer und Strand */
function morgenBild(){
  return bild(384,384,g=>{ const v=g.createLinearGradient(0,0,0,215); v.addColorStop(0,'#6a64b0'); v.addColorStop(.55,'#f8947c'); v.addColorStop(1,'#ffe4a0'); g.fillStyle=v; g.fillRect(0,0,384,384);
    const l=g.createRadialGradient(192,205,8,192,205,150); l.addColorStop(0,'rgba(255,252,215,1)'); l.addColorStop(.25,'rgba(255,230,140,.85)'); l.addColorStop(1,'rgba(255,200,110,0)'); g.fillStyle=l; g.fillRect(0,0,384,230);
    g.fillStyle='#fff6c0'; g.beginPath(); g.arc(192,214,44,Math.PI,0); g.fill();
    g.fillStyle='#4a7aa8'; g.fillRect(0,214,384,76);
    g.fillStyle='rgba(255,224,140,.85)'; for(let i=0;i<16;i++){ const br=22+i*5+zufall()*20; g.fillRect(192-br/2+(zufall()-.5)*24,219+i*4.4,br,2); }
    g.fillStyle='#4a4470'; g.beginPath(); g.moveTo(0,216); g.lineTo(46,170); g.lineTo(112,216); g.fill(); g.beginPath(); g.moveTo(292,216); g.lineTo(346,160); g.lineTo(384,190); g.lineTo(384,216); g.fill();
    g.fillStyle='#ecd09a'; g.beginPath(); g.moveTo(0,288); g.quadraticCurveTo(190,262,384,292); g.lineTo(384,384); g.lineTo(0,384); g.fill();
    g.strokeStyle='rgba(255,255,245,.9)'; g.lineWidth=5; g.beginPath(); g.moveTo(0,288); g.quadraticCurveTo(190,262,384,292); g.stroke();
    g.fillStyle='#d8b474'; g.beginPath(); g.moveTo(176,282); g.lineTo(208,282); g.lineTo(290,384); g.lineTo(94,384); g.fill(); });
}

/* ---------- Himmel: Kuppel, Sterne, Nordlichter ---------- */
function himmel(k){
  const sc=k.scene;
  const dom=new THREE.Mesh(new THREE.SphereGeometry(86,32,24),basis(0xffffff,{map:himmelBild(),side:THREE.BackSide,depthWrite:false})); dom.renderOrder=-5; sc.add(dom);
  /* Sterne in drei Gruppen, die verschieden funkeln */
  const gruppen=[0,1,2].map(i=>{ const L=[]; for(let j=0;j<150;j++){ const a=Math.PI+(zufall()-.5)*4.4, e=.012+Math.pow(zufall(),1.7)*.85, r=83; L.push([Math.sin(a)*Math.cos(e)*r,Math.sin(e)*r,Math.cos(a)*Math.cos(e)*r]); }
    return punkte(sc,L,[0xfff6d8,0xdcecff,0xffffff][i],[5,3.6,7][i],{ sizeAttenuation:false }); });
  k.anim.push(t=>gruppen.forEach((s,i)=>{ s.material.opacity=.68+.32*Math.sin(t*(1.4+i*.7)+i*2.1); }));
  /* Nordlichter: zwei gewellte Vorhänge */
  [{ r:81, y:17, h:24, f:['110,255,170','120,120,255'], v:.011, deck:.95, p:0 },{ r:83.5, y:22, h:26, f:['90,240,210','190,110,240'], v:-.007, deck:.7, p:2.4 }].forEach(o=>{
    const tex=nordlichtBild(o.f); tex.wrapS=THREE.RepeatWrapping; tex.repeat.set(2,1);
    const geo=new THREE.CylinderGeometry(o.r,o.r,o.h,96,1,true,Math.PI-1.9,3.8);
    const m=basis(0xffffff,{ map:tex, transparent:true, opacity:o.deck, side:THREE.DoubleSide, depthWrite:false, blending:THREE.AdditiveBlending });
    const vorhang=new THREE.Mesh(geo,m); vorhang.position.y=o.y; vorhang.renderOrder=-3; vorhang.frustumCulled=false; sc.add(vorhang);
    const pos=geo.attributes.position, grund=[]; for(let i=0;i<pos.count;i++) grund.push([pos.getX(i),pos.getY(i),pos.getZ(i)]);
    k.anim.push(t=>{ for(let i=0;i<grund.length;i++){ const g=grund[i], a=Math.atan2(g[0],g[2]), f=1+Math.sin(a*9+t*.55+o.p)*.014+Math.sin(a*4-t*.3)*.012;
        pos.setXYZ(i,g[0]*f,g[1]+Math.sin(a*5+t*.45+o.p)*1.5,g[2]*f); }
      if(grund.length) pos.needsUpdate=true; tex.offset.x=t*o.v; m.opacity=o.deck*(.82+.18*Math.sin(t*.7+o.p)); });
  });
}

/* ---------- Himmelszeichen im Blickfeld ----------
   Die Kamera schaut immer leicht nach unten: im Normalblick sieht man hinter der Hügelkante nur den Bereich etwa y -2,5 bis +2,5
   (bei z -22 bis -30). Dort schweben deshalb niedrige Nordlicht-Bänder und funkelnde Sterne über Fjord und Dorf. */
function bandBild(unten,oben){
  return bild(512,128,g=>{
    for(let x=0;x<512;x+=3){
      const w=x/512*Math.PI*2, mitte=74+Math.sin(w*3)*17+Math.sin(w*7+2)*7, hoch=36+Math.sin(w*5+1)*12+zufall()*14, a=.5+.3*Math.abs(Math.sin(w*8+.6))+zufall()*.2;
      const v=g.createLinearGradient(0,mitte-hoch,0,mitte+22);
      v.addColorStop(0,'rgba('+oben+',0)'); v.addColorStop(.45,'rgba('+oben+','+(a*.4)+')'); v.addColorStop(.74,'rgba('+unten+','+Math.min(1,a)+')'); v.addColorStop(1,'rgba('+unten+',0)');
      g.fillStyle=v; g.fillRect(x,mitte-hoch,3.4,hoch+22); } });
}
/* vierzackiger Funkelstern */
function sternBild(){
  return bild(64,64,g=>{ const v=g.createRadialGradient(32,32,0,32,32,13); v.addColorStop(0,'rgba(255,255,255,1)'); v.addColorStop(1,'rgba(255,255,255,0)'); g.fillStyle=v; g.fillRect(0,0,64,64);
    g.fillStyle='#ffffff'; g.beginPath(); [[32,1],[36,28],[63,32],[36,36],[32,63],[28,36],[1,32],[28,28]].forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])); g.fill(); });
}
function nahHimmel(k){
  const sc=k.scene;
  [{ z:-23, y:-.5, h:3.8, f:['90,255,150','60,200,220'], deck:.5, v:.012, p:0 },{ z:-28.5, y:.4, h:4.4, f:['80,240,200','150,120,255'], deck:.6, v:-.009, p:2.1 }].forEach(o=>{
    const tex=bandBild(o.f[0],o.f[1]); tex.wrapS=THREE.RepeatWrapping; tex.repeat.set(1.6,1);
    const geo=new THREE.PlaneGeometry(84,o.h,84,1);
    const m=basis(0xffffff,{ map:tex, transparent:true, opacity:o.deck, side:THREE.DoubleSide, depthWrite:false, blending:THREE.AdditiveBlending });
    const q=new THREE.Mesh(geo,m); q.position.set(0,o.y,o.z); q.frustumCulled=false; sc.add(q);
    const pos=geo.attributes.position, grund=[]; for(let i=0;i<pos.count;i++) grund.push([pos.getX(i),pos.getY(i)]);
    k.anim.push(t=>{ for(let i=0;i<grund.length;i++){ const x=grund[i][0]; pos.setXYZ(i,x,grund[i][1]+Math.sin(x*.17+t*.6+o.p)*.55+Math.sin(x*.07-t*.35)*.35,Math.sin(x*.12+t*.4+o.p)*1.1); }
      if(grund.length) pos.needsUpdate=true; tex.offset.x=t*o.v; m.opacity=o.deck*(.8+.2*Math.sin(t*.8+o.p)); });
  });
  /* Sterne: oben am Rand des Blicks und als Glitzern auf dem Fjord */
  const st=sternBild();
  [0,1,2].forEach(i=>{ const L=[];
    for(let j=0;j<26;j++){ const z=-31-zufall()*13; L.push([-40+(j+zufall())*3.1,-2.3+zufall()*3.5,z]); }
    for(let j=0;j<22;j++) L.push([-36+(j+zufall())*3.3,WASSER_Y+.25,-37-zufall()*11]);
    const P=punkte(sc,L,[0xfff6d0,0xe0efff,0xffffff][i],[11,8,14][i],{ sizeAttenuation:false, map:st });
    k.anim.push(t=>{ P.material.opacity=.62+.38*Math.sin(t*(1.7+i*.8)+i*2.1); }); });
}

/* ---------- Landschaft jenseits des Hügels: Fjord, Berge, Dorf, Boote ---------- */
const UFER={ x:0, y:-5.5, z:-61, rx:50, ry:1.9, rz:12 };
const uferHoehe=(x,z)=>{ const q=1-Math.pow((x-UFER.x)/UFER.rx,2)-Math.pow((z-UFER.z)/UFER.rz,2); return UFER.y+UFER.ry*Math.sqrt(Math.max(0,q)); };
function fjord(k){
  const sc=k.scene;
  const wt=wasserBild(); wt.wrapS=wt.wrapT=THREE.RepeatWrapping; wt.repeat.set(9,9);
  const see=new THREE.Mesh(new THREE.CircleGeometry(85.5,48),new THREE.MeshLambertMaterial({map:wt,emissive:0x0c2438})); see.rotation.x=-Math.PI/2; see.position.y=WASSER_Y; sc.add(see);
  k.anim.push(t=>{ wt.offset.set(Math.sin(t*.09)*.08,t*.006); });
  /* Spiegelungen: Nordlicht grün, Mond hell */
  const spiegel=(farbe,w,l,x,z,deck,dreh,ph)=>{ const m=basis(0xffffff,{map:streifenBild(farbe),transparent:true,opacity:deck,depthWrite:false,blending:THREE.AdditiveBlending});
    const q=flaeche(sc,w,l,m,x,WASSER_Y+.06,z); q.rotation.x=-Math.PI/2; q.rotation.z=dreh;
    k.anim.push(t=>{ m.opacity=deck*(.75+.25*Math.sin(t*1.1+ph)); q.position.x=x+Math.sin(t*.35+ph)*.9; }); };
  spiegel('90,255,170',30,24,8,-43,1,.1,0); spiegel('110,230,255',22,20,-27,-44,.85,-.16,2); spiegel('130,255,180',22,20,31,-42,.9,.2,4); spiegel('100,255,190',18,16,-3,-40,.85,-.1,5);
  spiegel('255,248,205',6,22,-17,-41,.9,.2,1);
  /* Ufer mit dem Dorf */
  const land=ball(sc,1,0x28503e,UFER.x,UFER.y,UFER.z,UFER.rx,UFER.ry,UFER.rz); land.castShadow=false;
  const dorf=gruppe(sc,0,0,0), glut=[], rauch=[];
  const fenster=basis(0xffca58);
  [[-31,-60,4,5,.35],[-23,-57,3.6,4.6,-.2],[-16,-62,4.6,5.4,.15],[-8,-55.5,3.8,4.4,-.1],[-.5,-60,5.4,6,0],[7.5,-55,3.4,4,.3],[14,-61,4.4,5,-.25],[22,-56.5,3.8,4.6,.2],[30,-60,4.2,5,-.35],[-4,-66,3.6,4,.2],[20,-66,3.6,4,0],[-25,-65,3.4,4,-.1]].forEach((h,i)=>{
    const [x,z,b,t,d]=h, y=uferHoehe(x,z+t*.3)-.15, g=gruppe(dorf,x,y,z); g.scale.setScalar(1.15);
    WK.langhaus(g,0,0,b,t,d,[0x6a6448,0x7a5a3a,0x4e6a46][i%3]);
    const f=gruppe(g,0,0,0); f.rotation.y=d; const H=b*.34;
    [-1,1].forEach(v=>box(f,b*.14,H*.34,.06,fenster,v*b*.3,H*.55,t/2+.12)); box(f,b*.09,b*.09,.06,fenster,0,H+b*.16,t/2+.12);
    const c=Math.cos(d), s=Math.sin(d), lx=(px,pz)=>[x+(px*c+pz*s)*1.15, z+(-px*s+pz*c)*1.15];
    [-1,1].forEach(v=>{ const p=lx(v*b*.3,t/2+.5); glut.push([p[0],y+H*.62,p[1]]); });
    if(i%2===0) rauch.push([x,y+H+b*.5+.6,z]);
  });
  /* Feuerschein vor den Türen und Lichter am Steg */
  for(let i=0;i<22;i++){ const x=-30+i*2.8+zufall(), z=-51.5-zufall()*2; glut.push([x,uferHoehe(x,z)+.5,z]); }
  verschmelze(dorf); ohneSchatten(dorf);
  const licht=punkte(sc,glut,0xffa840,2.6,{ opacity:.8 });
  k.anim.push(t=>{ licht.material.opacity=.72+.1*Math.sin(t*2.3)+.05*Math.sin(t*7); });
  const steg=gruppe(sc,0,0,0); [-19,3,18].forEach(x=>{ box(steg,1.4,.18,6,HOLZ2,x,WASSER_Y+.45,-49); for(let i=0;i<3;i++) [-.7,.7].forEach(a=>walze(steg,.12,.9,HOLZ3,x+a,WASSER_Y+.3,-51+i*2)); });
  verschmelze(steg); ohneSchatten(steg);
  const wolken=[]; rauch.forEach((r,i)=>{ for(let j=0;j<3;j++) wolken.push([r,j/3+i*.17]); });
  const R=punkte(sc,wolken.map(w=>w[0]),0x8898b8,1.7,{ opacity:.55, blending:THREE.NormalBlending });
  k.anim.push(t=>{ const p=R.geometry.attributes.position; wolken.forEach((w,i)=>{ const u=(t*.12+w[1])%1; p.setXYZ(i,w[0][0]+u*1.8,w[0][1]+u*3,w[0][2]); }); p.needsUpdate=true; });
  /* zwei kleine Boote schaukeln auf dem Fjord */
  [[-10,-43,.3,0],[24,-45,-.5,2]].forEach(([x,z,d,p])=>{ const b=WK.boot(sc,x,WASSER_Y+.25,z,d,{ l:5.5, b:1.7, segel:false, drache:false }); ohneSchatten(b);
    k.anim.push(t=>{ b.position.y=WASSER_Y+.25+Math.sin(t*1.3+p)*.1; b.rotation.z=Math.sin(t*.9+p)*.04; }); });
  /* Bergkette rundherum mit Schneekuppen, davor Tannen am Ufer */
  const berg=[], schnee=[], tannen=[];
  for(let i=0;i<58;i++){ const a=Math.PI+(i/57-.5)*4.7+(zufall()-.5)*.05, r=75+(i%3)*3.4+zufall()*1.5, x=Math.sin(a)*r, z=Math.cos(a)*r, h=7+zufall()*8+(i%3)*1.2, br=6.5+zufall()*4, f=[0x253c60,0x2f4a70,0x1e3252][i%3];
    berg.push([x,WASSER_Y+h/2,z,br,h,br*.8,f,a]); schnee.push([x,WASSER_Y+h*.84,z,br*.335,h*.33,br*.275,[0xc4d6f4,0xaabfe4][i%2],a]); }
  const kegelGeo=new THREE.ConeGeometry(1,1,7);
  WK.viele(sc,kegelGeo,berg).receiveShadow=false; WK.viele(sc,kegelGeo,schnee).receiveShadow=false;
  for(let i=0;i<150;i++){ const x=-46+zufall()*92, z=-62.5-zufall()*8, y=uferHoehe(x,z); if(y<-5.2) continue; const h=1.2+zufall()*1.6; tannen.push([x,y+h/2,z,h*.28,h,h*.28,[0x16382c,0x1e4636,0x123028][i%3],0]); }
  for(let i=0;i<120;i++){ const s=i%2?1:-1, x=s*(52+zufall()*18), z=-52+zufall()*66, h=3+zufall()*4; tannen.push([x,WASSER_Y+h/2,z,h*.3,h,h*.3,[0x16382c,0x1e4636,0x123028][i%3],0]); }
  WK.viele(sc,kegelGeo,tannen);
  [-1,1].forEach(s=>{ const u=ball(sc,1,0x1e3c34,s*62,WASSER_Y-.4,-18,15,2.2,42); u.castShadow=false; });
}

/* ---------- der Hügel: Boden, Hang, Weg ---------- */
function huegel(k){
  const sc=k.scene;
  const t=WK.kornBild('#3a6258',['rgba(110,170,150,.38)','rgba(14,34,44,.48)','rgba(130,165,220,.24)'],true); t.wrapS=t.wrapT=THREE.RepeatWrapping; t.repeat.set(88/9,88/9);
  const bm=new THREE.MeshLambertMaterial({map:t});
  const boden=flaeche(sc,88,88,bm,0,-.012,KANTE+44); boden.rotation.x=-Math.PI/2; boden.receiveShadow=true;
  /* Hänge hinten und seitlich */
  const hm=mat(0x223f40), lang=Math.hypot(6.5,5.3), w=Math.atan2(5.3,6.5);
  const h=flaeche(sc,88,lang,hm,0,-2.662,KANTE-3.25); h.rotation.x=-Math.PI/2-w;
  [-1,1].forEach(s=>{ const g=gruppe(sc,s*47.25,-2.662,KANTE+44); g.rotation.z=-s*w; const q=flaeche(g,lang,88,hm,0,0,0); q.rotation.x=-Math.PI/2;
    ball(sc,1,0x223f40,s*44,-5.3,KANTE,7,5.2,7).castShadow=false; });
  /* Weg, weich gemalt, vom Tor zum Runenstein und weiter */
  const wb=bild(1024,768,g=>{ const X=x=>(x+B/2)/B*1024, Z=z=>(z+T/2)/T*768; g.lineCap='round'; g.lineJoin='round';
    const spur=(P,f)=>{ [[78,'rgba(176,150,108,.2)'],[56,'rgba(176,152,112,.5)'],[30,'rgba(196,172,130,.6)']].forEach(([b,c])=>{ g.strokeStyle=c; g.lineWidth=b*f; g.beginPath(); g.moveTo(X(P[0][0]),Z(P[0][1])); for(let i=1;i<P.length-1;i++) g.quadraticCurveTo(X(P[i][0]),Z(P[i][1]),X((P[i][0]+P[i+1][0])/2),Z((P[i][1]+P[i+1][1])/2)); const e=P[P.length-1]; g.lineTo(X(e[0]),Z(e[1])); g.stroke(); }); };
    spur([[AX,-13.5],[AX,-10.4],[5.6,-7.2],[3.6,-3.8],[3.2,0],[1.4,3.8],[.2,8],[1,13.5]],1);
    spur([[3.2,.2],[0,1.8],[-3,3.6],[-6.2,5.2]],.6);
    g.globalCompositeOperation='destination-out'; const aus=g.createLinearGradient(0,Z(8),0,Z(13.4)); aus.addColorStop(0,'rgba(0,0,0,0)'); aus.addColorStop(1,'rgba(0,0,0,1)'); g.fillStyle=aus; g.fillRect(0,Z(8),1024,768-Z(8)); g.globalCompositeOperation='source-over';
    for(let i=0;i<420;i++){ g.fillStyle=['rgba(225,240,255,.55)','rgba(190,220,150,.5)','rgba(40,70,50,.45)'][i%3]; g.beginPath(); g.ellipse(zufall()*1020,zufall()*764,1.5+(i%3),1.2,i,0,7); g.fill(); } });
  const wm=flaeche(sc,B,T,new THREE.MeshLambertMaterial({map:wb,transparent:true,depthWrite:false}),0,.006,0); wm.rotation.x=-Math.PI/2; wm.receiveShadow=true;
}

/* ---------- Bewuchs rings um den Platz (Instanzen) ---------- */
function bewuchs(k){
  const sc=k.scene, links=k.wand('links'), rechts=k.wand('rechts');
  const kegelGeo=new THREE.ConeGeometry(1,1,8), stammGeo=new THREE.CylinderGeometry(1,1.25,1,7);
  const toepfe=[0,1,2].map(()=>({ stamm:[], nadel:[] }));
  const topf=(x,z)=>toepfe[(z<-15||Math.abs(x)>35)?0:(x<-18.5?1:(x>18.5?2:0))];
  const tanne=(x,y,z,h)=>{ const p=topf(x,z), f=[0x24583e,0x2e6a48,0x1c4832][Math.floor(zufall()*3)];
    p.stamm.push([x,y+h*.14,z,h*.05,h*.3,h*.05,0x5a3c26,0]);
    [[.3,.4,.4],[.24,.36,.6],[.16,.32,.8]].forEach((e,i)=>p.nadel.push([x,y+h*e[2],z,h*e[0],h*e[1],h*e[0],i===2?0x3a7a56:f,zufall()*6])); };
  /* Tannen links und rechts */
  for(let z=-14.5;z<42;z+=3.3) for(let x=20.4;x<43;x+=3.6) [-1,1].forEach(s=>{ const px=s*(x+(zufall()-.5)*2), pz=z+(zufall()-.5)*2; if(Math.abs(px)<19.8) return; tanne(px,0,pz,(pz>10?2.4:3.4)+zufall()*2.2); });
  /* am Hang: nur seitlich, damit der Blick auf den Fjord frei bleibt */
  for(let i=0;i<46;i++){ const s=i%2?1:-1, x=s*(21+zufall()*21), u=.15+zufall()*.75; tanne(x,-u*5.3,KANTE-u*6.5,2.4+zufall()*2); }
  /* vorn nur niedrig */
  for(let i=0;i<70;i++){ const x=(zufall()-.5)*40, z=20+zufall()*24; tanne(x,0,z,1+zufall()*1.1); }
  [sc,links,rechts].forEach((par,i)=>{ const p=toepfe[i]; if(p.stamm.length) WK.viele(par,stammGeo,p.stamm); if(p.nadel.length) WK.viele(par,kegelGeo,p.nadel); });
  /* Felsen: Hügelkante, Ränder, Vordergrund */
  const felsen=[], moos=[];
  const brocken=(x,y,z,r)=>{ felsen.push([x,y+r*.35,z,r*1.2,r*.75,r,[0x7a8292,0x686f80,0x8a909c][Math.floor(zufall()*3)],zufall()*6]); if(zufall()<.6) moos.push([x-r*.15,y+r*.95,z,r*.75,r*.22,r*.65,[MOOS,MOOS2,0x3e7444][Math.floor(zufall()*3)],0]); };
  for(let x=-43;x<=43;x+=1.25){ if(Math.abs(x-AX)<3.2) continue; brocken(x+(zufall()-.5)*.5,-.3,KANTE+.35+(zufall()-.5)*.6,.28+zufall()*.24); }
  for(let i=0;i<90;i++){ const u=zufall(), x=-42+zufall()*84; brocken(x,-u*5.2-.4,KANTE-u*6.4,.4+zufall()*.8); }
  /* kleine Trockenmauer am hinteren Rand */
  for(let x=-18;x<=18.01;x+=.62){ if(Math.abs(x-AX)<3.3) continue; felsen.push([x,.1,-13.75,.36,.17,.28,[0x8a909c,0x767d8c][Math.floor(zufall()*2)],zufall()*6]); }
  for(let i=0;i<40;i++){ const s=i%2?1:-1; brocken(s*(18.5+zufall()*3),0,-13+zufall()*34,.35+zufall()*.55); }
  for(let i=0;i<34;i++) brocken((zufall()-.5)*50,0,14.3+zufall()*16,.2+zufall()*.55);
  WK.viele(sc,KANTIG(),felsen); WK.viele(sc,KLEIN(),moos);
  /* Büsche und Heide an den Rändern */
  const busch=[], heide=[];
  for(let i=0;i<170;i++){ const s=i%3; let x,z; if(s===0){ x=-18.3-zufall()*3; z=-13+zufall()*30; } else if(s===1){ x=18.3+zufall()*3; z=-13+zufall()*30; } else { x=(zufall()-.5)*42; z=14+zufall()*12; }
    const r=.28+zufall()*.4; busch.push([x,r*.55,z,r,r*.75,r,[0x2e6440,0x3c7a4a,0x265038][Math.floor(zufall()*3)],0]); for(let j=0;j<4;j++) heide.push([x+(zufall()-.5)*r*1.6,r*1.1+zufall()*.14,z+(zufall()-.5)*r*1.4,.07,.07,.07,[0xb48ae0,0xe0a0d8,0xdceaff][j%3],0]); }
  WK.viele(sc,KLEIN(),busch); WK.viele(sc,KLEIN(),heide);
  /* Gras, Blümchen, Kiesel auf dem Platz */
  const weg=(x,z)=>!(Math.hypot(x-.4,z+3.2)<2.3 || Math.hypot(x-AX,z+10.5)<1.6 || Math.hypot(x+8.5,z-6.6)<2.4 || Math.hypot(x-10.8,z-5.8)<2.5);
  const halme=[], gras=(x1,x2,z1,z2,n,frei)=>{ for(let i=0;i<n;i++){ const x=x1+zufall()*(x2-x1), z=z1+zufall()*(z2-z1); if(frei&&!frei(x,z)) continue; halme.push([x,.09,z,.04,.18+zufall()*.1,.04,[0x3a7458,0x4c8a68,0x2c5c4c,0x5c9484][i%4],0,(zufall()-.5)*.5,(zufall()-.5)*.5]); } };
  gras(-18,18,-13,13.4,520,weg); gras(-30,30,13.5,30,420); gras(-40,40,-16,-14.2,110,x=>Math.abs(x-AX)>3.2);
  WK.viele(sc,GEO.cone,halme);
  const bl=[], st=[];
  for(let i=0;i<230;i++){ const x=-18+zufall()*36, z=-12.8+zufall()*26; if(!weg(x,z)) continue; bl.push([x,.12,z,.055,.04,.055,[0xffffff,0xbcd8ff,0xd8b8f8,0xfff0a0][i%4],0]); }
  for(let i=0;i<110;i++){ const x=-18+zufall()*36, z=-12.8+zufall()*26; if(!weg(x,z)) continue; const r=.06+zufall()*.11; st.push([x,r*.3,z,r*1.2,r*.6,r,[0x8a90a0,0xa4aab4][i%2],i]); }
  WK.viele(sc,KLEIN(),bl); WK.viele(sc,KANTIG(),st);
}
/* Birke: heller Stamm mit dunklen Strichen, lockere Krone; wird vor der Figur durchsichtig */
function birke(k,x,z,h){
  const g=gruppe(k.scene,x,0,z), q=gruppe(g,0,0,0);
  rohr(q,h*.028,h*.05,h*.82,0xe4e8e4,0,h*.41,0,9);
  for(let i=0;i<9;i++){ const y=h*(.08+i*.075); box(q,h*.07,.06,.03,0x30302c,(i%2?1:-1)*.03,y,h*.046-i*.008); }
  [-1,1].forEach(s=>{ strich(q,[0,h*.55,0],[s*h*.17,h*.74,0],h*.016,0xd0d6d0); });
  [[0,.9,0,.17],[-.17,.76,.02,.13],[.18,.74,-.03,.13],[.04,.72,.13,.11],[-.07,1.0,-.02,.11]].forEach((e,i)=>ball(q,h*e[3],[0x4a8a50,0x5ea05c,0x3c7648][i%3],h*e[0],h*e[1],h*e[2],1,.85,1));
  WK.sparsam(q); k.verdecker(g,x,z,h*.22); k.kreis(x,z,.45);
}
/* schlafendes Schaf */
function schaf(k,x,z,dreh,ph){
  const g=gruppe(k.scene,x,0,z); g.rotation.y=dreh; g.userData.lebendig=true;
  const r=gruppe(g,0,0,0);
  [[0,.48,0,.55],[-.4,.45,.08,.4],[.32,.46,-.1,.4],[-.15,.72,-.05,.34],[.2,.7,.1,.3],[-.55,.55,-.15,.22]].forEach(([a,b,c,s])=>ball(r,s,0xdcdee4,a,b,c,1,.85,1));
  ball(r,.26,0x4a4044,.78,.4,.18,1.15,.95,.9); [-1,1].forEach(s=>ball(r,.1,0x4a4044,.68,.55,.18+s*.24,.7,.5,1.4)); ball(r,.2,0xeceef2,.7,.64,.18,1,.7,1);
  [-.09,.09].forEach(s=>box(r,.03,.022,.09,0x16100c,1.065,.45,.18+s)); [[.45,.35],[-.35,.42]].forEach(([a,c])=>ball(r,.13,0x4a4044,a,.09,c,1.7,.6,1));
  WK.sparsam(r); k.anim.push(t=>{ r.scale.y=1+Math.sin(t*1.5+ph)*.035; }); k.kreis(x+Math.cos(dreh)*.2,z-Math.sin(dreh)*.2,.95);
}
/* kleine Laterne auf einem Pfosten (nur Schein, kein eigenes Licht) */
function laterne(k,x,z){
  const g=gruppe(k.scene,x,0,z); walze(g,.08,1.25,HOLZ3,0,.62,0); box(g,.34,.06,.34,HOLZ2,0,1.26,0); box(g,.22,.3,.22,basis(0xffd070),0,1.44,0); [-1,1].forEach(a=>[-1,1].forEach(b=>box(g,.035,.34,.035,HOLZ3,a*.13,1.45,b*.13))); kegel(g,.28,.2,HOLZ2,0,1.7,0);
  schein(g,'rgba(255,180,80,.5)',0,1.45,0,1.5); verschmelze(g); k.kreis(x,z,.25);
}
function pilze(par,x,z){ [[0,0,1],[.34,.18,.7],[-.2,.26,.55]].forEach(([a,c,s])=>{ walze(par,.07*s,.3*s,CREME,x+a,.15*s,z+c); ball(par,.2*s,0xd88448,x+a,.32*s,z+c,1,.55,1); }); }

/* ---------- bewegte Tiere ---------- */
function fuchs(k){
  const g=gruppe(k.scene,0,0,0), F=0xe86a24, D=0x34201a, rumpf=gruppe(g,0,0,0); g.userData.lebendig=true;
  ball(rumpf,.34,F,0,.58,0,1.7,.85,.8); ball(rumpf,.22,WEISS,.34,.5,0,1.1,.95,1.05);
  ball(rumpf,.26,F,.66,.9,0); zapfen(rumpf,[.78,.86,0],[1.14,.78,0],.14,.045,F); ball(rumpf,.11,WEISS,.86,.76,0,1.5,.6,1.1); ball(rumpf,.055,SCHWARZ,1.15,.79,0);
  [-1,1].forEach(s=>{ kegel(rumpf,.12,.32,F,.6,1.2,s*.15); kegel(rumpf,.06,.17,D,.6,1.31,s*.15); ball(rumpf,.04,SCHWARZ,.87,.96,s*.15); ball(rumpf,.013,WEISS,.9,.975,s*.175); });
  const sw=gruppe(rumpf,-.52,.62,0); zapfen(sw,[0,0,0],[-.42,.06,0],.09,.23,F); zapfen(sw,[-.42,.06,0],[-.78,.18,0],.23,.13,F); ball(sw,.15,WEISS,-.82,.2,0,1.35,.9,.9); sw.userData.lebendig=true;
  const beine=[[.34,.16],[.34,-.16],[-.34,.16],[-.34,-.16]].map(p=>{ const b=gruppe(g,p[0],.46,p[1]); walze(b,.062,.42,D,0,-.21,0); ball(b,.08,D,.03,-.41,0,1.3,.6,1); return b; });
  verschmelze(rumpf);
  k.anim.push(t=>{ beine.forEach((b,i)=>b.rotation.z=Math.sin(t*7+(i%3?3.14:0))*.5); sw.rotation.y=Math.sin(t*3)*.3; });
  laeufer(k,g,[[-7.6,-7.6],[-3.2,-9.6],[1.8,-9.0],[3.2,-7.2],[-.6,-6.4],[-4.8,-6.0]],1.5,0,7);
}
function gluehwuermchen(k){
  [0,1,2].forEach(n=>{ const B0=[]; for(let i=0;i<16;i++) B0.push([-17+zufall()*34,.5+zufall()*2.2,-12+zufall()*24,zufall()*6.3]);
    const P=punkte(k.scene,B0,[0xd8ff70,0xfff080,0xb0ffa0][n],.46);
    k.anim.push(t=>{ const p=P.geometry.attributes.position; B0.forEach((b,i)=>p.setXYZ(i,b[0]+Math.sin(t*.45+b[3])*1.1,b[1]+Math.sin(t*1.2+b[3]*2)*.35,b[2]+Math.cos(t*.37+b[3]*1.7)*.9)); p.needsUpdate=true; P.material.opacity=.55+.45*Math.sin(t*2.1+n*2.1); }); });
}

/* ---------- Ausgang: das Steintor ---------- */
function steintor(k){
  const sc=k.scene, hinten=k.wand('hinten');
  const g=gruppe(hinten,AX,0,TZ);
  /* Pfeiler aus großen Blöcken, breiter Sturz */
  [-1,1].forEach(s=>{ [[.45,1.2,.9],[1.32,1.05,.84],[2.18,1.12,.86],[3.04,1.0,.82]].forEach(([y,b,h],i)=>{ const m=box(g,b,h,1.15-i*.04,[STEIN2,STEIN,STEIN2,STEIN][i],s*2.18,y,0); m.rotation.y=(i%2?.05:-.04)*s; });
    ball(g,.5,MOOS,s*2.45,.12,.55,1.3,.35,.8); fels(g,s*3.05,.45,0,.7,.75,.65,STEIN2,s); fels(g,s*3.75,.28,.05,.55,.48,.5,STEIN,s*2); });
  box(g,5.9,.9,1.3,STEIN3,0,3.92,0); box(g,4.8,.34,1.1,STEIN,0,4.52,0); fels(g,0,4.86,0,.85,.45,.55,STEIN3,.4);
  [-1,1].forEach(s=>{ ball(g,.4,MOOS2,s*2.3,4.72,.1,1.5,.3,1.2); fels(g,s*2.75,4.5,0,.4,.4,.5,STEIN2,s); });
  const leucht=basis(0x7affd0);
  [-2,-1,0,1,2].forEach((i,n)=>WK.rune(g,n+1,i*.9,3.92,.68,.55,leucht));
  [-1,1].forEach(s=>[1.0,1.85,2.7].forEach((y,n)=>WK.rune(g,n*2+(s>0?1:4),s*2.18,y,.63,.52,leucht)));
  verschmelze(g);
  /* zwei Steinflügel, außen angeschlagen */
  const fluegel=[-1,1].map(s=>{ const f=gruppe(hinten,AX+s*1.6,0,TZ+.12); f.userData.lebendig=true; const q=gruppe(f,0,0,0), x=-s*.8;
    box(q,1.58,3.45,.34,0x8e96b0,x,1.73,0); box(q,1.36,3.2,.05,0xa0a8c0,x,1.73,.19);
    [.34,3.12].forEach(y=>{ box(q,1.4,.16,.08,STEIND,x,y,.22); }); [-1,1].forEach(a=>ball(q,.08,GOLD,x+a*.55,3.12,.27));
    WK.rune(q,s>0?3:0,x+s*.05,2.8,.26,.46,CREME); WK.rune(q,s>0?6:5,x+s*.05,.68,.26,.46,CREME); WK.rune(q,s>0?7:2,x+s*.4,1.72,.26,.46,CREME);
    verschmelze(q); return f; });
  const schloss=gruppe(hinten,AX,1.66,TZ+.55); schloss.userData.lebendig=true;
  box(schloss,1.34,1.24,.08,STEIND,0,.1,-.12); [-1,1].forEach(a=>[-1,1].forEach(b=>ball(schloss,.065,GOLD,a*.55,.1+b*.5,-.07)));
  WK.zahlenschloss(schloss,0,0,.02).scale.setScalar(1.3); verschmelze(schloss);
  /* Weg zum Strand im ersten Morgenlicht (erst beim Öffnen sichtbar) */
  const morgen=gruppe(hinten,AX,0,TZ); morgen.visible=false;
  flaeche(morgen,4.3,3.75,basis(0xffffff,{map:morgenBild()}),0,1.86,-3.7);
  const sand=flaeche(morgen,3.3,3.9,basis(0xd8b47c),0,.03,-1.85); sand.rotation.x=-Math.PI/2;
  const spur=flaeche(morgen,1.3,3.9,basis(0xf4d8a0),0,.036,-1.85); spur.rotation.x=-Math.PI/2;
  schein(morgen,'rgba(255,200,120,.75)',0,1.3,-2.6,4.2);
  const wange=gruppe(hinten,AX,0,TZ);
  [-1,1].forEach(s=>{ [[-1.0,.75],[-2.1,.62],[-3.2,.8]].forEach(([z,r],i)=>{ fels(wange,s*2.55,r*.7,z,r,r*1.25,r*.9,i%2?STEIN:STEIN2,i+s); fels(wange,s*2.5,r*1.7,z-.2,r*.6,r*.6,r*.6,STEIND,i); }); });
  verschmelze(wange); ohneSchatten(wange);
  const glanz=new THREE.PointLight(0x9affd8,.45,9,1.5); glanz.position.set(AX,2.6,TZ+1.8); sc.add(glanz);
  k.kasten(AX,TZ,5.4,1.2); [-1,1].forEach(s=>k.kreis(AX+s*3.5,TZ,.75));
  return ausgang(k,{ name:'Steintor', einfach:'Tor aus Stein', steh:[AX-1.35,-10.2], durch:[AX,-15.6], treffer:{x:AX,y:2.5,z:TZ+.2,b:5.4,h:5.0,t:1.2}, schildOben:[AX,5.8,-11.7], glanz:[AX+.75,1.7,TZ+1.2],
    blick:{ pitch:.4, zoom:.85 }, losNach:1.5, warte:.4,
    bewege:auf=>{ const a=weich(auf/.96); fluegel[0].rotation.y=a*1.62; fluegel[1].rotation.y=-a*1.62;
      const s=Math.max(0,1-auf*2.4); schloss.visible=s>.02; schloss.scale.setScalar(Math.max(.02,s)); schloss.position.y=1.66-(1-s)*1.1;
      morgen.visible=auf>.03; glanz.color.setHex(auf>.1?0xffc880:0x9affd8); glanz.intensity=.45+auf*.8; } });
}

function baue(k){
  WK.freiluft(k,{ boden:false, himmelLicht:0xc8dcff, grund:0x586a60, staerke:.8, sonne:0xdce6ff, sonneStaerke:.48 });
  himmel(k); fjord(k); nahHimmel(k); huegel(k); bewuchs(k);
  const tuer=steintor(k);
  birke(k,-16.2,-10.8,5.2); birke(k,-15.9,10.2,4.2); birke(k,16.4,-11.4,4.8); birke(k,16.5,1.8,4.4);
  schaf(k,-15.6,4.4,.35,0); schaf(k,15.4,10.4,2.6,2.2);
  laterne(k,AX+4.4,-11.2); laterne(k,-3.2,10.0); laterne(k,-15.8,-3.8);
  /* Baumstümpfe, Pilze, Findlinge als Schmuck */
  const d=gruppe(k.scene,0,0,0);
  [[-8.4,-11.9,.8],[2.6,-12.1,.65],[15.8,6.4,.75],[-16.4,-.2,.7],[5.4,10.6,.6]].forEach(([x,z,r],i)=>{ fels(d,x,r*.45,z,r*1.1,r*.75,r,i%2?STEIN2:STEIN,i*1.7); ball(d,r*.55,MOOS,x-r*.1,r*.98,z,1.2,.3,1); fels(d,x+r,r*.2,z+r*.4,r*.45,r*.32,r*.45,STEIND,i); k.kreis(x+r*.25,z+r*.1,r*1.25); });
  [[-6.8,-12.0],[-14.2,-11.2],[14.2,2.6],[-13.2,11.0],[12.4,10.8],[3.6,-11.9]].forEach(([x,z])=>pilze(d,x,z));
  WK.sparsam(d); ohneSchatten(d);
  fuchs(k); gluehwuermchen(k);
  /* Licht: zusammen mit Tor und Lagerfeuer vier Punktlichter */
  flacker(k,.6,2.6,-1.0,0x7affc8,.4,9);
  flacker(k,-8.5,1.9,6.6,0xff9a40,1.05,14);
  return { tuer, start:[2.4,3.6] };
}

/* Verstecke für die Edelsteine */
const verstecke=[[-14.8,-12.0],[-10.4,-11.4],[-.8,-11.6],[3.0,-9.9],[15.6,-10.4],[15.2,-5.0],[-15.2,-6.4],[-8.2,-4.4],[-4.0,-7.6],[5.2,-5.6],
  [9.6,-2.6],[15.0,4.6],[-14.4,1.8],[-9.0,2.0],[-1.8,5.8],[5.0,5.2],[14.2,12.0],[-12.4,9.4],[-4.2,10.8],[7.4,9.8]];

/* Gegenstände: Reihenfolge = ort 1 bis 10. steh = Platz der Figur davor, treffer = Tippfläche [Breite, Höhe, Tiefe] */
const gegenstaende=[
  { x:-11.8, z:-7.4, steh:[-10.8,-5.5], r:.9, treffer:[2.8,4.3,1.8], baue(g,k){ /* 1 Eule auf einem alten Ast */
      const R=0x6e5238, R2=0x8a6a48;
      zapfen(g,[-.75,0,-.15],[-.85,3.1,-.2],.42,.24,R); zapfen(g,[-.85,3.0,-.2],[-1.15,3.9,-.25],.2,.07,R); zapfen(g,[-.82,2.5,-.2],[-.2,3.6,-.5],.13,.04,R2);
      [[-.4,.35],[.3,-.1],[-.2,-.55]].forEach(([a,c])=>zapfen(g,[-.75,.5,-.15],[-.75+a*1.5,.05,c],.2,.06,R));
      ball(g,.13,HOLZ3,-.72,1.3,.16,.8,1.3,.4);
      /* kräftiger Ast nach rechts */
      zapfen(g,[-.8,1.75,-.15],[1.05,1.92,.15],.22,.12,R2); ball(g,.13,HELLHOLZ,1.07,1.92,.15,.5,1,1); zapfen(g,[.65,1.9,.1],[1.15,2.35,-.1],.07,.03,R);
      ball(g,.3,MOOS,-.45,1.98,-.12,1.4,.35,.9);
      const o=gruppe(g,.3,2.0,.0); o.userData.lebendig=true; const q=gruppe(o,0,0,0), F=0xb08050, F2=0x7a5232, BAUCH=0xecd2a0;
      ball(q,.52,F,0,.62,0,1,1.22,.88); ball(q,.38,BAUCH,0,.52,.2,1,1.2,.72);
      for(let r=0;r<3;r++) for(let i=0;i<3-(r%2);i++){ const x=(i-(2-(r%2))/2)*.2, y=.34+r*.19, z=.49-Math.abs(x)*.22-(r===2?.03:0); [-1,1].forEach(v=>strich(q,[x,y,z],[x+v*.055,y+.06,z-.008],.016,F2)); }
      [-1,1].forEach(v=>{ const f=ball(q,.3,F2,v*.46,.58,-.02,.45,1.45,.85); f.rotation.z=v*.16; for(let i=0;i<3;i++) ball(q,.06,CREME,v*.55,.78-i*.2,.2,.6,1,.5);
        [-.09,0,.09].forEach(a=>ball(q,.055,GOLD,v*.17+a,.03,.34,.8,.9,1.5)); });
      for(let i=0;i<3;i++) ball(q,.12,F2,(i-1)*.14,.06,-.35,.8,.5,2);
      verschmelze(q);
      const kopf=gruppe(o,0,1.42,.02), k2=gruppe(kopf,0,0,0);
      ball(k2,.46,F,0,0,0,1.1,.92,.9);
      [-1,1].forEach(v=>{ ball(k2,.24,CREME,v*.2,0,.31,1,1.08,.5); ring(k2,.235,.03,F2,v*.2,0,.38); const o2=kegel(k2,.12,.42,F2,v*.37,.45,0); o2.rotation.z=-v*.5; kegel(k2,.06,.22,BAUCH,v*.37,.44,.07).rotation.z=-v*.5; });
      const schnabel=kegel(k2,.085,.24,0xf0a428,0,-.12,.5); schnabel.rotation.x=Math.PI-.5;
      verschmelze(k2);
      const augen=[-1,1].map(v=>{ const a=gruppe(kopf,v*.2,.02,.43); a.userData.lebendig=true; ball(a,.155,basis(0xffcc30),0,0,0,1,1,.35); ball(a,.082,basis(0x120c08),0,0,.045,1,1,.4); ball(a,.028,basis(0xffffff),.035,.04,.082,1,1,.4); return a; });
      k.anim.push(t=>{ kopf.rotation.y=Math.sin(t*.55)*.45+Math.sin(t*1.4)*.08; const zu=(t%4.3)<.16; augen.forEach(a=>a.scale.y=zu?.12:1); });
      schein(g,'rgba(190,215,255,.2)',.3,2.9,.1,3.0); } },
  { x:-6.2, z:HINTEN, wand:'hinten', steh:[-4.3,-11.2], treffer:[3.2,3.0,1.2], trefferY:.55, baue(g,k){ /* 2 Mond: Sichel mit dunkelblauem Hof, tief über dem Fjord */
      const M=basis(0xfff3b0), K1=basis(0xecd684), R=1.25, Y=2.0;
      const q=gruppe(g,-.15,Y,0); q.rotation.z=.32;
      /* Sichel: außen ein Halbkreis, innen eine flachere Kurve */
      const s=new THREE.Shape(); s.moveTo(0,R);
      for(let i=1;i<=24;i++){ const a=Math.PI/2-i/24*Math.PI; s.lineTo(Math.cos(a)*R,Math.sin(a)*R); }
      for(let i=1;i<=24;i++){ const a=-Math.PI/2+i/24*Math.PI; s.lineTo(Math.cos(a)*R*.3,Math.sin(a)*R); }
      const m=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:.22,bevelEnabled:true,bevelThickness:.08,bevelSize:.04,bevelSegments:2}),M); m.position.z=-.11; q.add(m);
      [[.72,.46,.14],[.88,-.12,.2],[.6,-.62,.12],[.46,.86,.08]].forEach(([x,y,r])=>ball(q,r,K1,x,y,.19,1,1,.14));
      ohneSchatten(g);
      const hof=new THREE.Sprite(new THREE.SpriteMaterial({map:leuchtBild('rgba(8,16,62,1)'),transparent:true,depthWrite:false})); hof.position.set(0,Y,-.7); hof.scale.set(5.6,5.6,1); g.add(hof);
      const rand=schein(g,'rgba(255,238,150,.34)',.45,Y,-.35,2.6);
      const sterne=[[-1.25,.75],[-.85,-.65],[1.5,.95],[-1.55,-.05]].map(([x,y])=>{ const p=new THREE.Sprite(new THREE.SpriteMaterial({map:sternBild(),color:0xfff6d0,transparent:true,depthWrite:false})); p.position.set(x,Y+y,.1); g.add(p); return p; });
      k.anim.push(t=>{ const u=2.6+Math.sin(t*1.3)*.2; rand.scale.set(u,u,1); sterne.forEach((p,i)=>{ const v=.2+.16*Math.max(0,Math.sin(t*2+i*1.6)); p.scale.set(v,v,1); }); }); } },
  { x:-12.4, z:.2, dreh:-.3, steh:[-10.0,1.6], kasten:[3.3,2.0], treffer:[3.4,3.9,1.8], baue(g,k){ /* 3 Rentier */
      const F=0xa87c56, F2=0x7c5638, HELL=0xf0e6d2, HORN=0xe8d4a4, HUF=0x2c201a;
      const r=gruppe(g,0,0,0);
      ball(r,.62,F,-.15,1.38,0,1.6,.95,.88); ball(r,.5,F,.45,1.45,0,1,1.05,.92); ball(r,.42,HELL,-.98,1.45,0,.55,.95,.92); ball(r,.17,HELL,-1.18,1.68,0,1,.8,.8);
      ball(r,.38,HELL,.72,1.3,0,.8,1.15,.9); zapfen(r,[.62,1.55,0],[1.18,2.22,0],.34,.2,F); zapfen(r,[.82,1.5,0],[1.22,2.04,0],.2,.13,HELL);
      [[.55,.3],[.55,-.3],[-.72,.3],[-.72,-.3]].forEach(([x,z],i)=>{ const v=i<2?.05:-.08; zapfen(r,[x,1.3,z],[x+v,.7,z],.17,.095,F); zapfen(r,[x+v,.72,z],[x+v*.6,.16,z],.095,.075,F2); ball(r,.095,HELL,x+v*.6,.24,z,1,.7,1); walze(r,.11,.17,HUF,x+v*.6+.02,.085,z); });
      verschmelze(r);
      const hals=gruppe(g,1.18,2.2,0); hals.userData.lebendig=true; const h=gruppe(hals,0,0,0);
      ball(h,.28,F,.1,.1,0,1.15,.95,.92); zapfen(h,[.2,.08,0],[.66,-.08,0],.22,.14,F); ball(h,.16,HELL,.66,-.1,0,1.1,.9,1); ball(h,.08,HUF,.81,-.06,0,.8,.7,1.15);
      [-1,1].forEach(s=>{ ball(h,.052,SCHWARZ,.27,.2,s*.235); ball(h,.017,WEISS,.3,.22,s*.275);
        const o=ball(h,.17,F2,-.12,.27,s*.3,.55,.55,1.35); o.rotation.x=-s*.6;
        /* verzweigtes Geweih */
        const P=[[.05,.3,s*.14],[-.16,.78,s*.36],[-.1,1.24,s*.55],[.22,1.58,s*.62]];
        for(let i=0;i<3;i++){ zapfen(h,P[i],P[i+1],.072-i*.012,.06-i*.012,HORN); ball(h,.062-i*.012,HORN,P[i+1][0],P[i+1][1],P[i+1][2]); }
        [[P[1],[-.52,1.04,s*.46]],[P[2],[-.46,1.55,s*.62]],[P[2],[.1,1.2,s*.86]],[[.01,.42,s*.18],[.46,.66,s*.26]],[[.46,.66,s*.26],[.56,.9,s*.3]]].forEach(([a,b])=>{ zapfen(h,a,b,.045,.025,HORN); ball(h,.028,HORN,b[0],b[1],b[2]); }); });
      verschmelze(h);
      /* rotes Halsband mit goldener Glocke */
      const hb=ring(g,.29,.045,ROT,1.0,2.0,0); hb.quaternion.setFromUnitVectors(V(0,0,1),V(.56,.67,0).normalize());
      ball(g,.11,GOLD,1.27,1.78,0);
      k.anim.push(t=>{ const u=Math.sin(t*.5); hals.rotation.z=-Math.max(0,u)*.28+Math.sin(t*1.7)*.025; hals.rotation.y=-.32+Math.sin(t*.37)*.22; });
      /* Rentierflechten: flache, zackig verzweigte Büschel */
      [[1.9,.45],[2.1,-.15],[1.6,-.45]].forEach(([x,z],n)=>{ for(let i=0;i<11;i++){ const a=i*.571+n, l=.2+((i*7+n)%4)*.045, f=[0x7e9c84,0x94ae92,0x688470][i%3], m=[x+Math.cos(a)*l*.6,.07+(i%3)*.025,z+Math.sin(a)*l*.6], e=[x+Math.cos(a)*l*1.25,.05+(i%2)*.1,z+Math.sin(a)*l*1.25];
        strich(g,[x,.02,z],m,.022,f); strich(g,m,e,.013,f); [-1,1].forEach(v=>strich(g,m,[m[0]+Math.cos(a+v*.9)*l*.55,m[1]+.06,m[2]+Math.sin(a+v*.9)*l*.55],.011,f)); } }); } },
  { x:-4.6, z:.2, steh:[-3.9,2.1], r:1.05, treffer:[2.4,2.5,2.0], baue(g,k){ /* 4 Runenbeutel auf einem Baumstumpf */
      rohr(g,.88,1.05,.72,0x74502e,0,.36,0,14); walze(g,.86,.07,HELLHOLZ,0,.75,0); [.62,.4,.18].forEach(r=>{ ring(g,r,.014,HOLZ,0,.79,0).rotation.x=Math.PI/2; });
      [0,1.5,2.9,4.4].forEach(a=>zapfen(g,[Math.cos(a)*.85,.3,Math.sin(a)*.85],[Math.cos(a)*1.3,.04,Math.sin(a)*1.3],.2,.07,0x74502e));
      /* faltiger Stoffbeutel: Umriss gedreht, mit Falten und gezackten Zipfeln über der Schnur */
      const b=gruppe(g,-.18,.78,-.1);
      const geo=new THREE.LatheGeometry([[.02,0],[.46,.02],[.64,.17],[.62,.36],[.48,.56],[.27,.75],[.15,.86],[.19,.96],[.3,1.08],[.4,1.2]].map(p=>new THREE.Vector2(p[0],p[1])),40);
      const pos=geo.attributes.position;
      for(let i=0;i<pos.count;i++){ const x=pos.getX(i), y=pos.getY(i), z=pos.getZ(i), a=Math.atan2(x,z), f=1+Math.sin(a*8+y*2)*(.05+.13*Math.min(1,Math.max(0,y-.35)))+Math.sin(a*3+1)*.06;
        const zipfel=y>1.15?Math.abs(Math.sin(a*2.5))*.24-.08:0; pos.setXYZ(i,x*f,y+zipfel+Math.sin(a*2)*.03*y,z*f); }
      geo.computeVertexNormals();
      const stoff=new THREE.Mesh(geo,mat(0x9c7a4e,{side:THREE.DoubleSide})); stoff.castShadow=true; stoff.receiveShadow=true; b.add(stoff);
      const sn=ring(b,.18,.045,ROT,0,.86,0); sn.rotation.x=Math.PI/2; ball(b,.075,ROT,.04,.86,.2);
      [-1,1].forEach(s=>{ strich(b,[.04,.86,.2],[s*.22,.66,.46],.022,ROT); strich(b,[s*.22,.66,.46],[s*.3,.42,.65],.022,ROT); ball(b,.055,GOLD,s*.3,.4,.66,1,1.3,1); });
      /* aufgenähter Flicken mit Rune */
      const fl=gruppe(b,-.02,.32,.65); fl.rotation.x=-.12; box(fl,.4,.38,.05,0xc8a874,0,0,0); [-.15,-.05,.05,.15].forEach(a=>{ [-.19,.19].forEach(y=>box(fl,.045,.018,.02,HOLZ3,a,y,.03)); }); WK.rune(fl,7,0,0,.045,.28,HOLZ3);
      /* herausgerollte Runensteine */
      [[.5,.82,.3,1],[.5,.82,-.26,4],[.18,.82,.64,2],[-.64,.82,.34,5],[.82,.1,.82,0],[1.08,.1,.36,6],[.28,.1,1.1,3]].forEach(([x,y,z,n],i)=>{ const q=gruppe(g,x,y,z); q.rotation.y=i*.8-1.4; ball(q,.2,0xdcdee6,0,.02,0,1,.45,1.2); const m=gruppe(q,0,.12,0); m.rotation.x=-Math.PI/2; WK.rune(m,n,0,0,0,.22,ROT); });
      schein(g,'rgba(255,215,130,.25)',0,1.4,.4,2.6); } },
  { x:.4, z:-3.3, steh:[.2,-.5], r:2.0, treffer:[3.6,4.0,1.8], baue(g,k){ /* 5 Großer Runenstein */
      const q=gruppe(g,0,0,0);
      const s=new THREE.Shape(); s.moveTo(-1.42,0); s.lineTo(-1.62,2.1); s.quadraticCurveTo(-1.6,4.1,-.55,4.86); s.quadraticCurveTo(.05,5.25,.7,4.8); s.quadraticCurveTo(1.55,4.1,1.55,2.5); s.lineTo(1.38,0); s.lineTo(-1.42,0);
      const m=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:.62,bevelEnabled:true,bevelThickness:.14,bevelSize:.12,bevelSegments:2,curveSegments:14}),mat(0xa4acbc)); m.position.set(0,0,-.31); m.castShadow=true; m.receiveShadow=true; q.add(m);
      /* geschlängeltes rotes Band, zum Schwanz hin dünn, unten und links offen, mit großem freundlichem Kopf */
      const P=[[.72,.5],[1.1,1.1],[1.12,2.0],[1.05,2.9],[.9,3.55],[.55,4.12],[0,4.4],[-.55,4.15],[-.95,3.55],[-1.12,2.95],[-1.13,2.45]], Z=.53, N=80;
      const kurve=u=>{ const f=Math.min(P.length-1.001,u*(P.length-1)), i=Math.floor(f), w=f-i, a=P[Math.max(0,i-1)], b=P[i], c=P[i+1], d=P[Math.min(P.length-1,i+2)];
        return [0,1].map(n=>.5*(2*b[n]+(c[n]-a[n])*w+(2*a[n]-5*b[n]+4*c[n]-d[n])*w*w+(3*b[n]-a[n]-3*c[n]+d[n])*w*w*w)); };
      const spur=[]; for(let i=0;i<=N;i++){ const u=i/N, a=kurve(u), b=kurve(Math.min(1,u+.01)), c=kurve(Math.max(0,u-.01)), dx=b[0]-c[0], dy=b[1]-c[1], l=Math.hypot(dx,dy)||1, w=Math.sin(u*40)*.15*Math.min(1,(1-u)*7);
        spur.push([a[0]-dy/l*w,a[1]+dx/l*w,.018+.105*Math.min(1,u*1.25)]); }
      for(let i=1;i<spur.length;i++){ const a=spur[i-1], b=spur[i]; strich(q,[a[0],a[1],Z],[b[0],b[1],Z],b[2],ROT); ball(q,b[2],ROT,b[0],b[1],Z); if(i%5===0&&i<72) ball(q,b[2]*.42,GOLD,b[0],b[1],Z+b[2]*.9,1,1,.4); }
      const kx=-1.17, ky=2.18;
      ball(q,.36,ROT,kx,ky,Z+.06,1,1.1,.62);
      [-1,1].forEach(v=>{ ball(q,.135,WEISS,kx+v*.16,ky+.1,Z+.25,1,1.1,.55); ball(q,.068,SCHWARZ,kx+v*.15,ky+.08,Z+.33,1,1,.5); ball(q,.024,WEISS,kx+v*.15-.025,ky+.115,Z+.37); ball(q,.055,0xf08a70,kx+v*.23,ky-.13,Z+.24,1,.7,.4); });
      const mund=ring(q,.12,.022,SCHWARZ,kx,ky-.13,Z+.3,Math.PI); mund.rotation.z=Math.PI;
      strich(q,[kx,ky-.34,Z+.12],[kx,ky-.58,Z+.1],.034,0xff7a98); [-1,1].forEach(v=>strich(q,[kx,ky-.57,Z+.1],[kx+v*.11,ky-.72,Z+.1],.028,0xff7a98));
      /* leuchtende Runen */
      const L=basis(0x8affd4);
      [[-.58,3.2,0],[0,3.45,3],[.58,3.2,1],[-.55,2.38,5],[.02,2.5,2],[.6,2.38,7],[-.55,1.56,6],[.03,1.62,4],[.58,1.56,0],[-.04,3.98,7],[-.3,.9,1],[.34,.9,5]].forEach(([x,y,n])=>WK.rune(q,n,x,y,.47,.6,L));
      /* Moos und Steine am Fuß */
      [[-1.35,.16,.45,.5],[1.4,.14,.4,.44],[-.5,.1,.62,.32],[.75,.1,.6,.28]].forEach(([x,y,z,r])=>ball(q,r,MOOS,x,y,z,1.4,.5,.8));
      ball(q,.5,MOOS2,.6,4.82,-.05,1.1,.25,.8);
      [[-1.75,.1,.55],[1.8,-.2,.5],[-1.6,-.65,.45],[1.35,.75,.34],[-1.05,.9,.3],[.15,-.8,.55]].forEach(([x,z,r],i)=>fels(q,x,r*.45,z,r,r*.75,r*.9,i%2?STEIN:STEIN2,i*1.9));
      verschmelze(q); k.verdecker(q,.4,-3.3,1.7);
      const sch=schein(g,'rgba(110,255,200,.3)',0,2.4,.8,4.6);
      const funken=[0,1,2,3,4,5].map(()=>schein(g,'rgba(170,255,220,.9)',0,1,.8,.34));
      k.anim.push(t=>{ const s=4.5+Math.sin(t*1.4)*.6; sch.scale.set(s,s,1); funken.forEach((f,i)=>{ const u=(t*.16+i/6)%1; f.position.set(Math.sin(i*2.3+t*.4)*1.7,.6+u*4.4,.75+Math.cos(i+t*.5)*.2); const gr=.42*Math.sin(u*Math.PI); f.scale.set(gr,gr,1); }); }); } },
  { x:12.6, z:-7.9, dreh:-.32, steh:[11.6,-5.7], kasten:[3.5,1.5], treffer:[3.5,3.5,1.1], baue(g,k){ /* 6 Runentafel */
      [-1.5,1.5].forEach(x=>{ walze(g,.15,3.1,HOLZ3,x,1.55,-.04); ball(g,.19,GOLD,x,3.18,-.04); [-1,1].forEach(s=>zapfen(g,[x,.5,-.04],[x+s*.4,.02,.06],.1,.07,HOLZ3)); });
      strich(g,[-1.75,2.92,0],[1.75,2.92,0],.1,HOLZ2);
      [-.95,.95].forEach(x=>{ strich(g,[x,2.9,.06],[x,2.52,.08],.035,GOLD); });
      box(g,2.65,1.75,.18,HELLHOLZ,0,1.68,.05);
      [2.58,.78].forEach(y=>box(g,2.82,.14,.26,HOLZ,0,y,.05)); [-1.36,1.36].forEach(x=>box(g,.14,1.92,.26,HOLZ,x,1.68,.05));
      box(g,2.4,.04,.03,HOLZ,0,1.68,.15);
      for(let i=0;i<7;i++){ WK.rune(g,i,-.99+i*.33,2.11,.18,.52,0x3a1c0c); WK.rune(g,(i*3+4)%8,-.99+i*.33,1.25,.18,.52,i%3===1?0xa02818:0x3a1c0c); }
      [-1.2,1.2].forEach(x=>[.92,2.44].forEach(y=>ball(g,.06,GOLD,x,y,.2)));
      schein(g,'rgba(255,210,140,.22)',0,1.9,.6,3.2); } },
  { x:6.6, z:.4, steh:[5.6,2.6], r:1.55, treffer:[3.0,1.6,2.6], trefferY:0, baue(g,k){ /* 7 Sternenplatte */
      rohr(g,.75,.95,.56,STEIND,0,.28,0,8);
      const p=gruppe(g,0,.72,0); p.rotation.x=.38;
      walze(p,1.5,.24,0x363c60,0,0,0); rohr(p,1.52,1.38,.14,STEIN,0,-.16,0,24); ring(p,1.46,.075,STEIN3,0,.13,0).rotation.x=Math.PI/2; ring(p,1.24,.022,GOLD,0,.13,0).rotation.x=Math.PI/2;
      for(let i=0;i<12;i++){ const a=i*Math.PI/6; ball(p,.055,GOLD,Math.cos(a)*1.35,.14,Math.sin(a)*1.35,1,.5,1); }
      /* Sternbild aus leuchtenden Punkten und Linien */
      const S=[[-.9,.28],[-.55,-.08],[-.18,.06],[.2,-.22],[.48,.18],[.92,.08],[.76,-.38]], L=basis(0xbcdcff), M=basis(0xfff2a0);
      for(let i=1;i<S.length;i++) strich(p,[S[i-1][0],.135,S[i-1][1]],[S[i][0],.135,S[i][1]],.022,L);
      strich(p,[S[6][0],.135,S[6][1]],[S[4][0],.135,S[4][1]],.022,L);
      S.forEach(([x,z],i)=>{ ball(p,i%3?.085:.115,M,x,.15,z,1,.5,1); });
      for(let i=0;i<24;i++){ const a=zufall()*6.28, r=.2+Math.sqrt(zufall())*.9; ball(p,.022+zufall()*.018,L,Math.cos(a)*r,.128,Math.sin(a)*r,1,.4,1); }
      const gl=S.map(([x,z])=>schein(p,'rgba(255,240,170,.75)',x,.28,z,.5));
      k.anim.push(t=>gl.forEach((s,i)=>{ const v=.3+.28*Math.max(0,Math.sin(t*1.8+i*1.3)); s.scale.set(v,v,1); }));
      schein(g,'rgba(150,190,255,.25)',0,1.2,.3,3.6);
      [[-1.5,.8,.24],[1.55,.55,.3],[1.2,-1.0,.2]].forEach(([x,z,r])=>fels(g,x,r*.4,z,r,r*.65,r,STEIN2,x)); } },
  { x:11.0, z:5.6, steh:[8.2,5.4], r:2.3, treffer:[4.4,1.8,4.2], baue(g,k){ /* 8 Steinkreis */
      /* runde, ungleiche Findlinge im Kreis, dazwischen ein weiches Leuchten */
      for(let i=0;i<9;i++){ const a=i*6.283/9+.2, x=Math.cos(a)*1.8, z=Math.sin(a)*1.8, h=.55+((i*5)%4)*.18, c=[STEIN,STEIN2,STEIN3][i%3];
        fels(g,x,h*.48,z,.42,h*.62,.4,c,a*2); fels(g,x+.03,h*.98,z,.28,.28,.27,c,i); ball(g,.3,i%2?MOOS:MOOS2,x*.98,h*1.15,z*.98,1,.28,1); ball(g,.2,MOOS,x*1.18,.08,z*1.18,1.4,.5,1.1);
        const b=a+.35; fels(g,Math.cos(b)*1.85,.1,Math.sin(b)*1.85,.18,.13,.18,STEIND,i); }
      const kreis=new THREE.Mesh(new THREE.CircleGeometry(1.45,36),basis(0xffffff,{map:leuchtBild('rgba(130,255,220,.85)'),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending})); kreis.rotation.x=-Math.PI/2; kreis.position.y=.05; g.add(kreis);
      for(let i=0;i<46;i++){ const a=i*2.4, r=.25+((i*37)%100)/100*1.0; ball(g,.05,i%3?0xeaf4ff:0x9ad8ff,Math.cos(a)*r,.09,Math.sin(a)*r,1,.7,1); }
      const licht=[0,1,2,3,4,5,6].map(i=>schein(g,'rgba(180,255,230,.95)',0,.4,0,.35));
      k.anim.push(t=>{ kreis.material.opacity=.65+.3*Math.sin(t*1.5); licht.forEach((s,i)=>{ const u=(t*.22+i/7)%1, a=i*.9+t*.35; s.position.set(Math.cos(a)*.9,.15+u*1.4,Math.sin(a)*.9); const v=.45*Math.sin(u*Math.PI); s.scale.set(v,v,1); }); }); } },
  { x:12.8, z:-1.2, dreh:-.22, steh:[11.2,1.0], kasten:[4.0,1.9], treffer:[3.9,3.5,1.6], baue(g,k){ /* 9 Signalhorn auf einem Holzgestell */
      /* zwei Böcke und Querbalken */
      [-1.05,.75].forEach((x,i)=>{ const h=i?1.5:1.15; [-1,1].forEach(s=>zapfen(g,[x,0,s*.65],[x,h,s*.12],.13,.1,HOLZ2)); strich(g,[x,h,-.28],[x,h,.28],.12,HOLZ3); strich(g,[x,.5,-.46],[x,.5,.46],.06,HOLZ); [-1,1].forEach(s=>ball(g,.08,GOLD,x,h,s*.3)); });
      strich(g,[-1.05,.5,0],[.75,.5,0],.07,HOLZ);
      /* gebogenes Horn: schmales Mundstück links, große Öffnung rechts oben */
      const P=[[-1.75,2.0,0],[-1.4,1.52,0],[-.9,1.38,0],[-.3,1.45,0],[.3,1.62,0],[.85,1.92,0],[1.3,2.36,0],[1.55,2.82,0]], R=[.07,.11,.15,.2,.26,.33,.42,.62];
      const F=[0xf0dcac,0xf0dcac,0xe4c890,0xf0dcac,0xe4c890,0xf0dcac,0xe4c890];
      for(let i=0;i<7;i++){ zapfen(g,P[i],P[i+1],R[i],R[i+1],F[i]); if(i<6) ball(g,R[i+1]*.98,F[i],P[i+1][0],P[i+1][1],0); }
      const ringAn=(i,r,d,c)=>{ const m=ring(g,r,d,c,P[i][0],P[i][1],P[i][2]); m.quaternion.setFromUnitVectors(V(0,0,1),V(P[Math.min(7,i+1)][0]-P[i-1][0],P[Math.min(7,i+1)][1]-P[i-1][1],0).normalize()); return m; };
      ringAn(2,.17,.05,GOLD); ringAn(4,.28,.055,GOLD); ringAn(6,.44,.06,GOLD);
      /* Schallöffnung, zum Betrachter gedreht */
      const richt=V(.25,.46,.28).normalize(), o=gruppe(g,P[7][0],P[7][1],0); o.quaternion.setFromUnitVectors(V(0,0,1),richt);
      ring(o,.62,.09,GOLD,0,0,.02); teil(o,new THREE.CircleGeometry(1,28),basis(0x4a2c14),0,0,.03,.57,.57,1).castShadow=false;
      ring(o,.36,.03,0x7a5428,0,0,.045);
      ball(g,.1,GOLD,P[0][0]-.03,P[0][1]+.04,0,1,1,1); const mu=ring(g,.09,.035,GOLD,P[0][0],P[0][1],0); mu.rotation.x=Math.PI/2; mu.rotation.y=.64;
      /* Halterungen und rotes Band mit Quasten */
      [[-.9,1.15,1.28],[.75,1.5,1.66]].forEach(([x,a,b])=>strich(g,[x,a,0],[x,b,0],.07,HOLZ3));
      [[-.3,1.45],[.85,1.9]].forEach(([x,y])=>strich(g,[x,y-.15,.3],[x,y-.15,.34],.03,ROT));
      [[[-.3,1.32,.33],[.15,.85,.45]],[[.15,.85,.45],[.85,1.62,.4]]].forEach(([a,b])=>strich(g,a,b,.045,ROT));
      [-.12,.12].forEach(x=>{ strich(g,[.15+x*.3,.85,.46],[.15+x,.5,.5],.025,ROT); ball(g,.085,GOLD,.15+x,.46,.5,1,1.4,1); });
      schein(g,'rgba(255,220,150,.22)',.2,2.0,.7,3.6); } },
  { x:-8.5, z:6.6, steh:[-6.2,5.2], r:1.85, treffer:[3.4,2.8,3.2], baue(g,k){ /* 10 Lagerfeuer */
      /* Steinring, Glut und Holzscheite */
      walze(g,1.12,.06,0x2a2020,0,.03,0); walze(g,.72,.05,basis(0xd8501c),0,.07,0);
      for(let i=0;i<13;i++){ const a=i*6.283/13; fels(g,Math.cos(a)*1.22,.18,Math.sin(a)*1.22,.3,.24,.27,[STEIN,STEIN2,STEIN3][i%3],i*1.3); }
      for(let i=0;i<6;i++){ const a=i*1.047+.3, A=[Math.cos(a)*.95,.14,Math.sin(a)*.95], E=[-Math.cos(a)*.12,.95,-Math.sin(a)*.12]; zapfen(g,A,E,.14,.11,i%2?0x6a4426:0x835630); const m=ball(g,.13,0xe0b478,A[0],A[1],A[2],1,1,1); m.scale.set(.1,.12,.12); }
      const fl=gruppe(g,0,.2,0); fl.userData.lebendig=true;
      const Z=[[0,0,.42,1.65,0xff8a18],[-.36,.14,.26,1.0,0xff5410],[.34,-.08,.28,1.2,0xff6a14],[.08,.3,.24,.95,0xffa820],[0,.22,.19,.9,0xffe060]].map(([a,c,r,h,f])=>{ const q=gruppe(fl,a,0,c), m=basis(f); kegel(q,r,h*.76,m,0,h*.52,0).castShadow=false; ball(q,r,m,0,h*.14,0,1,.8,1).castShadow=false; return q; });
      const hof=schein(fl,'rgba(255,140,40,.55)',0,.7,.2,3.6);
      k.anim.push(t=>{ Z.forEach((q,i)=>{ q.scale.y=.86+Math.sin(t*(7+i*1.7)+i*2)*.18+Math.sin(t*14+i)*.07; q.rotation.z=Math.sin(t*(4+i)+i)*.13; }); const s=3.5+Math.sin(t*9)*.2; hof.scale.set(s,s,1); });
      const funken=[0,1,2,3,4,5,6,7].map(()=>schein(g,'rgba(255,200,90,1)',0,1,0,.18));
      k.anim.push(t=>funken.forEach((f,i)=>{ const u=(t*.38+i*.137)%1; f.position.set(Math.sin(i*2.1+u*5)*(.2+u*.5),1.0+u*2.7,Math.cos(i*1.7+u*4)*(.2+u*.35)); const s=.24*(1-u); f.scale.set(s,s,1); }));
      /* Sitzstamm dahinter */
      const A=[-1.35,.28,-1.15], E=[.25,.28,-1.6]; zapfen(g,A,E,.28,.28,0x74502e); [A,E].forEach((p,i)=>{ const m=ball(g,.27,HELLHOLZ,p[0],p[1],p[2]); m.scale.set(.06,.27,.27); m.rotation.y=.27; }); } }
];

return { titel:'Der Runenstein', breite:36, tiefe:27, himmel:0x0b1734, baue, gegenstaende, verstecke };
})();

/* Raum 5: Das Drachenboot. Strand am Fjord bei Sonnenaufgang. Gegenstände 1 bis 8 wie im 2D-Szenario, 9 und 10 sind neu.
   Ausgang: Die hochgezogene Laufplanke senkt sich auf den Strand, die Figur läuft hinauf aufs Boot. */
RAEUME3D.wikingerdorf[4] = (function(){
const B=36, T=27;
const GV=-6.4;                       /* Uferlinie: davor Sand, dahinter Wasser */
const BX=0, BZ=-10.2, BL=15, BB=4;   /* Drachenboot */
const PX=-3;                         /* Mitte der Laufplanke */
const ZU=-5.5, ZO=-8.1, HY=1.8;      /* Planke: unteres Ende, Drehachse an der Bordwand, Höhe oben */
const G=WK.GOLD, H1=WK.HOLZ, H2=WK.HOLZ2, H3=WK.HOLZ3, HH=WK.HELLHOLZ, ROT=WK.ROT, BLAU=WK.BLAU, GELB=WK.GELB, CREME=WK.CREME, WEISS=WK.WEISS, EISEN=WK.EISEN, SEIL=0xd8b878;
const ohneSchatten=g=>g.traverse(m=>{ m.castShadow=false; });
/* Körper mit weniger Dreiecken für kugelreiche Teile */
function leicht(g){ const k=new THREE.SphereGeometry(1,10,7); g.traverse(m=>{ if(m.isMesh && m.geometry===GEO.sph) m.geometry=k; }); }
const fertig=g=>{ ohneSchatten(g); leicht(g); verschmelze(g); };

/* ---------- Himmel, Sonne, Wolken, Sand ---------- */
function grund(k){
  const sc=WK.freiluft(k,{ himmelLicht:0xffe4d4, grund:0x80664e, staerke:.76, sonne:0xffcc90, sonneStaerke:.54, boden:false });
  const himmel=bild(8,512,g=>{ const v=g.createLinearGradient(0,0,0,512); v.addColorStop(0,'#4a4a9a'); v.addColorStop(.26,'#7a72bc'); v.addColorStop(.39,'#e08aa0'); v.addColorStop(.46,'#f8a484'); v.addColorStop(.51,'#ffe0a0'); v.addColorStop(1,'#ffe0a0'); g.fillStyle=v; g.fillRect(0,0,8,512); });
  sc.add(new THREE.Mesh(new THREE.SphereGeometry(88,24,18),basis(0xffffff,{map:himmel,side:THREE.BackSide})));
  /* aufgehende Sonne über dem Fjord */
  ball(sc,4.6,basis(0xfff2b0),17,2.4,-76,1,1,.2).castShadow=false;
  schein(sc,'rgba(255,225,140,.95)',17,2.8,-73,30); schein(sc,'rgba(255,170,130,.5)',17,3,-72,56);
  const wolke=leuchtBild('rgba(255,214,214,.9)');
  [[-46,15,-56,22],[-20,20,-66,24],[6,15,-68,17],[40,19,-56,22],[-62,15,-16,20],[64,13,-10,18],[-20,22,56,24],[30,18,58,20]].forEach(([x,y,z,w],i)=>{
    const s=new THREE.Sprite(new THREE.SpriteMaterial({map:wolke,transparent:true,depthWrite:false,opacity:.72})); s.position.set(x,y,z); s.scale.set(w,w*.23,1); sc.add(s); k.anim.push(t=>{ s.position.x=x+Math.sin(t*.05+i*2)*5; }); });
  /* Sandstrand */
  const sand=WK.kornBild('#dcb67c',['rgba(255,238,198,.5)','rgba(150,102,52,.28)','rgba(255,255,236,.3)']); sand.wrapS=sand.wrapT=THREE.RepeatWrapping; sand.repeat.set(200/7,96/7);
  const m=new THREE.Mesh(new THREE.PlaneGeometry(200,96),new THREE.MeshLambertMaterial({map:sand})); m.rotation.x=-Math.PI/2; m.position.set(0,-.012,GV+48); m.receiveShadow=true; sc.add(m);
  /* nasser Sand am Ufer */
  const nass=new THREE.Mesh(new THREE.PlaneGeometry(200,1.1),new THREE.MeshLambertMaterial({color:0xa8845a,transparent:true,opacity:.65,depthWrite:false})); nass.rotation.x=-Math.PI/2; nass.position.set(0,0,GV+.5); nass.receiveShadow=true; sc.add(nass);
}

/* ---------- Fjord: Wasser, Wellen, Schaum, Sonnenglitzern ---------- */
function wasser(k){
  const sc=k.scene;
  const w=new THREE.Mesh(new THREE.PlaneGeometry(200,84),mat(0x4a82b4,{emissive:0x182a48})); w.rotation.x=-Math.PI/2; w.position.set(0,.004,GV-42); w.receiveShadow=true; sc.add(w);
  const imBoot=(x,z)=>Math.abs(x-BX)<BL/2+.6 && Math.abs(z-BZ)<BB/2+.15;
  const o=new THREE.Object3D();
  const reihe=(n,geo,farbe)=>{ const im=new THREE.InstancedMesh(geo,basis(farbe),n); im.frustumCulled=false; sc.add(im); return im; };
  /* rollende Wellenkämme */
  const kugel=new THREE.SphereGeometry(1,8,5);
  const N=110, wellen=reihe(N,kugel,0x74aad0), W=[];
  for(let i=0;i<N;i++) W.push([-46+zufall()*92,zufall()*34,.7+zufall()*1.5,zufall()*6.28]);
  /* Schaum am Ufer */
  const M=150, schaum=reihe(M,kugel,0xfff4ea);
  /* Glitzerbahn zur Sonne */
  const Q=60, glitz=reihe(Q,GEO.box,0xffe0a0), GL=[];
  for(let i=0;i<Q;i++){ const u=i/Q; GL.push([3+u*13+(zufall()-.5)*(2+u*5),-13.2-u*42-zufall()*1.5,.25+u*.8,zufall()*6.28]); }
  k.anim.push(t=>{
    W.forEach((p,i)=>{ const v=(p[1]+t*.55)%34, z=GV-35+v, x=p[0]+Math.sin(t*.4+p[3])*.5, s=Math.max(0,Math.sin(v/34*Math.PI))*(.75+Math.sin(t*1.8+p[3])*.25);
      o.position.set(x,.01,z); if(imBoot(x,z)) o.scale.set(0,0,0); else o.scale.set(p[2]*s,.07*s,.13*s); o.updateMatrix(); wellen.setMatrixAt(i,o.matrix); }); wellen.instanceMatrix.needsUpdate=true;
    for(let i=0;i<M;i++){ const x=-45+i*.6, h=Math.sin(t*1.3+i*.23)*.22+Math.sin(t*.7+i*.09)*.12; o.position.set(x,.012,GV-.06+h); o.scale.set(.4+Math.sin(i*2.3)*.1,.025,.09+Math.max(0,h)*.2); o.updateMatrix(); schaum.setMatrixAt(i,o.matrix); } schaum.instanceMatrix.needsUpdate=true;
    GL.forEach((p,i)=>{ const s=Math.max(0,Math.sin(t*2+p[3])); o.position.set(p[0]+Math.sin(t*.5+i)*.3,.05,p[1]); o.scale.set(p[2]*(.3+s),.02,.07); o.updateMatrix(); glitz.setMatrixAt(i,o.matrix); }); glitz.instanceMatrix.needsUpdate=true;
  });
}

/* ---------- Drachenboot mit geschwelltem Segel ---------- */
function drachenboot(k){
  const sc=k.scene;
  WK.boot(sc,BX,0,BZ,0,{ l:BL, b:BB, drache:true });
  const breite=u=>BB/2*Math.pow(Math.max(0,1-u*u),.55);
  /* bunte Schilde als Schmuck, an der Planke ausgespart */
  const s=gruppe(sc,0,0,0);
  [[-5.6,0],[-4.72,1],[-.95,2],[.45,3],[1.85,0],[3.25,1],[4.65,2],[5.85,3]].forEach(([x,i])=>{ const u=(x-BX)/(BL/2), dz=(breite(u+.02)-breite(u-.02))/(.04*BL/2), F=[ROT,BLAU,GELB,0x3a8a4a];
    WK.schild(s,x,BB*.34*.8+(Math.abs(u)>.6?.12:0),BZ+breite(u)+.15,.55,F[i],i===2?ROT:CREME).rotation.y=-Math.atan(dz); });
  /* Mast, Rahe, Taue */
  walze(s,.16,6.5,H2,BX,3.25,BZ-.22); ball(s,.22,G,BX,6.55,BZ-.22);
  walze(s,.11,7,H2,BX,5.68,BZ-.02).rotation.z=Math.PI/2; [-1,1].forEach(v=>ball(s,.15,G,BX+v*3.5,5.68,BZ-.02));
  [-1,1].forEach(v=>{ strich(s,[BX,6.4,BZ-.22],[BX+v*6.9,1.75,BZ],.025,H3); strich(s,[BX+v*3.2,2.4,BZ+.08],[BX+v*5.2,.9,BZ+.6],.02,H3); });
  /* Seitenruder am Heck und Ruderbänke */
  [-5,-.9,1,2.9,4.8].forEach(x=>box(s,.45,.14,breite(x/(BL/2))*1.6,H2,BX+x,.72,BZ));
  verschmelze(s);
  /* Segel: rot-weiß gestreift, bauscht sich im Morgenwind */
  const tex=bild(512,256,c=>{ for(let i=0;i<8;i++){ c.fillStyle=i%2?'#f6ecd6':'#c8382a'; c.fillRect(i*64,0,64,256); c.fillStyle='rgba(90,40,10,.18)'; c.fillRect(i*64,0,3,256); }
    c.strokeStyle='#e8b830'; c.lineWidth=12; c.strokeRect(6,6,500,244); });
  const geo=new THREE.PlaneGeometry(6.4,3.25,16,8), p=geo.attributes.position, grundP=[];
  for(let i=0;i<p.count;i++) grundP.push([p.getX(i),p.getY(i)]);
  const segel=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({map:tex,side:THREE.DoubleSide,emissive:0x2a1810})); segel.position.set(BX,4.0,BZ+.06); segel.frustumCulled=false; sc.add(segel);
  k.anim.push(t=>{ for(let i=0;i<p.count;i++){ const u=grundP[i][0]/6.4+.5, v=grundP[i][1]/3.25+.5; p.setZ(i,Math.sin(u*Math.PI)*Math.sin((1-v)*Math.PI*.72)*(.42+Math.sin(t*1.4+u*3)*.09)+Math.sin(t*3.2-u*7)*.025*(1-v)); } p.needsUpdate=true; geo.computeVertexNormals(); });
  /* Wimpel an der Mastspitze */
  const fg=new THREE.PlaneGeometry(1.7,.55,8,1), fp=fg.attributes.position, f0=[];
  for(let i=0;i<fp.count;i++){ const u=(fp.getX(i)+.85)/1.7; f0.push([u*1.7,fp.getY(i)*(1-u*.85)]); }
  const fahne=new THREE.Mesh(fg,basis(0xf2c14e,{side:THREE.DoubleSide})); fahne.position.set(BX+.15,6.95,BZ-.22); fahne.frustumCulled=false; sc.add(fahne); walze(sc,.035,.7,EISEN,BX,6.95,BZ-.22);
  k.anim.push(t=>{ for(let i=0;i<fp.count;i++){ const u=f0[i][0]/1.7; fp.setXYZ(i,f0[i][0],f0[i][1]+Math.sin(t*3-u*4)*.05*u,Math.sin(t*5-u*6)*.18*u); } fp.needsUpdate=true; });
  /* Seefahrerinnen und Seefahrer an Bord */
  const a=WK.wikinger(k,sc,1.7,BZ+.15,0,{ farbe:0x3a8a4a, bart:0xc86a20, haar:0xc86a20, kappe:0x8a5a30, winkt:true, phase:1 }); a.g.position.y=.45;
  const b=WK.wikinger(k,sc,4.3,BZ,-.3,{ farbe:ROT, rock:true, zoepfe:true, haar:0xe8c050, winkt:false, phase:3 }); b.g.position.y=.45;
  const c=WK.wikinger(k,sc,-5.4,BZ,.4,{ farbe:GELB, haar:0x3a2410, winkt:false, phase:5, gr:.92 }); c.g.position.y=.5;
}

/* ---------- Ausgang: hochgezogene Laufplanke mit Zahlenschloss ---------- */
function planke(k){
  const sc=k.scene, L=Math.hypot(ZU-ZO,HY-.06), AUF=Math.atan2(HY-.06,ZU-ZO);
  /* Podest an Bord, auf dem die Figur ankommt, und zwei Hebepfosten */
  const fest=gruppe(sc,0,0,0);
  for(let i=0;i<4;i++) box(fest,1.9,.13,.37,i%2?HH:0xb8854e,PX,HY-.075,ZO-.2-i*.38);
  [-1,1].forEach(v=>{ [-.4,-1.35].forEach(z=>walze(fest,.09,1.25,H3,PX+v*.78,1.05,ZO+z));
    walze(fest,.13,5.1,H2,PX+v*1.2,2.95,-8.95); ball(fest,.24,G,PX+v*1.2,5.62,-8.95); [4.9,5.15].forEach(y=>walze(fest,.17,.1,y<5?ROT:G,PX+v*1.2,y,-8.95)); });
  verschmelze(fest);
  /* Planke: Drehpunkt oben an der Bordwand */
  const g=gruppe(sc,PX,HY,ZO), holz=gruppe(g,0,0,0);
  for(let i=0;i<5;i++) box(holz,.37,.13,L,i%2?0xc8935a:0xac7840,-.76+i*.38,-.07,L/2);
  for(let i=0;i<7;i++) box(holz,1.9,.05,.1,H3,0,.015,.3+i*.43);            /* Trittleisten oben */
  [.22,L*.9].forEach(z=>{ box(holz,1.98,.06,.17,EISEN,0,-.16,z); [-.76,-.38,0,.38,.76].forEach(x=>ball(holz,.055,G,x,-.2,z,1,.6,1)); });
  [-1,1].forEach(v=>{ box(holz,.12,.2,L,H3,v*1.0,-.07,L/2); ball(holz,.13,G,v*1.0,-.07,L-.02); });
  verschmelze(holz);
  const schloss=gruppe(g,0,-.2,L*.5); schloss.rotation.x=Math.PI/2;
  box(schloss,1.62,1.22,.07,EISEN,0,.04,-.08); const zs=WK.zahlenschloss(schloss,0,-.08,.05); zs.scale.setScalar(1.4); verschmelze(schloss);
  /* zwei Taue vom Pfosten zur Plankenspitze */
  const taue=[-1,1].map(v=>{ const t=walze(sc,.04,1,SEIL,0,0,0); t.userData.v=v; return t; }), hoch=V(0,1,0);
  /* Anleger am unteren Ende: Bohlen im Sand und zwei Pfosten mit Laternen */
  const an=gruppe(sc,0,0,0);
  for(let i=0;i<4;i++) box(an,2.1,.05,.36,i%2?0x9a6a3a:0xb07c44,PX+(i%2?.05:-.04),.015,ZU+.2+i*.45);
  [-1,1].forEach(v=>{ const x=PX+v*1.45, z=-5.75; walze(an,.14,1.5,H2,x,.75,z); walze(an,.18,.1,SEIL,x,1.1,z); box(an,.3,.34,.3,basis(0xffd870),x,1.68,z); kegel(an,.28,.2,EISEN,x,1.96,z); box(an,.38,.07,.38,EISEN,x,1.49,z); k.kreis(x,z,.2); });
  verschmelze(an);
  let tuer=null;
  const stelle=auf=>{
    const u=Math.min(1,auf*1.1), w=-Math.PI/2+(AUF+Math.PI/2)*u; g.rotation.x=w; schloss.visible=!(tuer && tuer.offen);
    taue.forEach(t=>{ const v=t.userData.v, a=V(PX+v*1.2,5.35,-8.95), b=V(PX+v*1.06,HY-Math.sin(w)*(L-.1),ZO+Math.cos(w)*(L-.1)), d=b.clone().sub(a), l=d.length();
      t.position.copy(a).addScaledVector(d,.5); t.scale.set(.04,l,.04); t.quaternion.setFromUnitVectors(hoch,d.normalize()); });
  };
  stelle(0);
  tuer=ausgang(k,{ steh:[PX,-4.9], durch:[PX,-9.0], treffer:{x:PX,y:3.1,z:ZO+.15,b:2.4,h:3.8,t:.7}, name:'Laufplanke', einfach:'Brett zum Boot', schildOben:[PX,5.75,ZO+.4], glanz:[PX,3.3,ZO+.7],
    blick:{ pitch:.5, zoom:.9 }, losNach:1.7, warte:.5, bewege:stelle });
  /* die Figur steigt auf der Planke nach oben */
  k.anim.push(()=>{ if(!tuer.offen) return; const f=k.figur(); if(!f||!f.position) return; const z=f.position.z; f.position.y=z<ZU?Math.min(1,(ZU-z)/(ZU-ZO))*(HY-.02)+.02:0; });
  /* Wasser und Boot sind gesperrt */
  k.kasten(0,(-T/2+GV)/2,B,GV+T/2);
  return tuer;
}

/* ---------- Seefahrerinnen und Seefahrer am Strand ---------- */
function leute(k){
  const sc=k.scene;
  const a=WK.wikinger(k,sc,.9,-5.2,.15,{ farbe:0x2e7a9a, rock:true, zoepfe:true, haar:0xb8601c, winkt:true, phase:2 }); k.kreis(.9,-5.2,.45);
  /* Seemann mit Seilrolle */
  const b=WK.wikinger(k,sc,-6.4,-4.9,.5,{ farbe:0x7a4a9a, bart:0x6a4020, haar:0x6a4020, winkt:false, phase:4 }); k.kreis(-6.4,-4.9,.45);
  const seil=gruppe(b.armL,-.16,-.55,.12); [0,.06,-.06].forEach(v=>ring(seil,.2,.035,SEIL,v*.5,-.1,v)); verschmelze(seil);
  /* Trägerin mit Deckenbündel geht über den Strand, ein Kind läuft hinterher */
  const lauf=(o,weg,tempo,start,traegt)=>{ const g=gruppe(sc,weg[0][0],0,weg[0][1]); g.userData.lebendig=true; const f=WK.wikinger(null,g,0,0,Math.PI/2,Object.assign({ ruhig:true },o));
    if(traegt){ const p=gruppe(f.rumpf,0,1.12,.45); walze(p,.2,.8,0x3a6aa8,0,0,0).rotation.z=Math.PI/2; [-.22,.22].forEach(x=>walze(p,.215,.07,CREME,x,0,0).rotation.z=Math.PI/2); verschmelze(p); f.armL.rotation.x=f.armR.rotation.x=-1.15; }
    else k.anim.push(t=>{ f.armL.rotation.x=Math.sin(t*7)*.6; f.armR.rotation.x=-Math.sin(t*7)*.6; });
    laeufer(k,g,weg,tempo,start,9); };
  const weg=[[-4.8,.1],[2.6,-.9],[2.4,4.6],[-4.6,5.4]];
  lauf({ farbe:0xc86a28, rock:true, haar:0xe8c050, zoepfe:true },weg,1.0,3,true);
  lauf({ farbe:0x3a8a4a, haar:0x8a4a20, gr:.68 },weg,1.0,1.2,false);
}

/* ---------- Tiere: Möwen, Krebse, Robben ---------- */
function krebs(k,punkte,tempo,start,farbe){
  const g=gruppe(k.scene,punkte[0][0],0,punkte[0][1]), r=gruppe(g,0,0,0); g.userData.lebendig=true; /* Blick nach +z, Lauf nach +x: Krebse laufen seitwärts */
  const c=farbe||0xe0502a;
  ball(r,.26,c,0,.2,0,1.25,.55,.95);
  [-1,1].forEach(v=>{ strich(r,[v*.08,.28,.18],[v*.1,.46,.24],.025,c); ball(r,.06,WEISS,v*.1,.49,.25); ball(r,.03,WK.SCHWARZ,v*.1,.49,.3);
    strich(r,[v*.24,.2,.12],[v*.42,.24,.32],.05,c); ball(r,.13,c,v*.45,.27,.39,.9,.7,1.2); ball(r,.06,0xf8a080,v*.4,.32,.5,.7,.6,1.4);
    [0,1,2].forEach(i=>{ const z=.06-i*.14; strich(r,[v*.22,.18,z],[v*.45,.24,z-.04],.028,c); strich(r,[v*.45,.24,z-.04],[v*.55,.02,z-.08],.022,c); }); });
  fertig(r); laeufer(k,g,punkte,tempo,start,13);
}
function tiere(k){
  const sc=k.scene;
  WK.flugmoewe(k,-12,4.6,-9,4,.34,0,1.15); WK.flugmoewe(k,3,6.4,-13,6,.28,2.4,1.1); WK.flugmoewe(k,-3,5.2,-17,7,.22,4.4,1.2); WK.flugmoewe(k,-26,6,2,4,.3,1.4,1.2); WK.flugmoewe(k,27,6.5,6,5,.26,3.3,1.2);
  krebs(k,[[-5.4,-1.8],[-1.2,-3.4],[-4,-2.8]],.5,0);
  krebs(k,[[14.2,-.8],[16.6,-.2],[16.2,1.4],[14.4,.8]],.4,1,0xd0402a);
  krebs(k,[[-3.4,10.6],[-.6,11.8],[1,10.4],[-1.4,9.4]],.45,2,0xf07a30);
  krebs(k,[[-16.4,-4.6],[-14.4,-5.4],[-14.6,-1.8],[-16.2,-1.2]],.38,3);
  /* zwei Robben auf einem Felsen im Wasser */
  const g=gruppe(sc,13.6,0,-10.6);
  ball(g,1.5,WK.STEIN2,0,.1,0,1.3,.55,1); ball(g,.8,WK.STEIN,-1.4,.05,.5,1.2,.55,1);
  fertig(g);
  [[-.2,.95,.2,1,-.2],[1.15,.9,-.25,.72,.5]].forEach(([x,y,z,s,d],i)=>{ const r=gruppe(g,x,y,z); r.scale.setScalar(s); r.rotation.y=-Math.PI/2+d; r.userData.lebendig=true; const f=0x8a8078;
    ball(r,.42,f,0,0,0,1.6,.75,.85); ball(r,.2,f,-.8,-.1,0,1.4,.5,.7); [-1,1].forEach(v=>{ ball(r,.18,0x6a625c,-1.04,-.12,v*.14,1.2,.25,.8); ball(r,.17,0x6a625c,.18,-.24,v*.36,1,.3,.9); });
    verschmelze(r); const kopf=gruppe(r,.5,.12,0); ball(kopf,.27,f,.08,.2,0,.9,1.15,.9); ball(kopf,.24,f,.22,.46,0); ball(kopf,.13,0xc8c0b4,.42,.4,0,.9,.7,1.1); ball(kopf,.045,WK.SCHWARZ,.53,.45,0); [-1,1].forEach(v=>{ ball(kopf,.04,WK.SCHWARZ,.39,.55,v*.12); strich(kopf,[.45,.38,v*.08],[.5,.34,v*.38],.006,WEISS); }); verschmelze(kopf);
    k.anim.push(t=>{ kopf.rotation.z=Math.sin(t*.9+i*2)*.22; kopf.rotation.y=Math.sin(t*.5+i)*.4; }); });
}

/* ---------- Umgebung: Berge, Ufer, Häuser, Dünen ---------- */
/* flache Sanddüne (Breite r, Höhe h, Tiefe t) mit Büscheln von Dünengras obenauf; gras sammelt die Halme */
function duene(par,gras,x,z,r,h,t){
  ball(par,1,0xc4a068,x,-.08,z,r,h,t);
  const n=Math.round(r*2.4);
  for(let i=0;i<n;i++){ const a=i*2.4+x, d=Math.sqrt((i+.4)/n)*.72, px=x+Math.cos(a)*d*r, pz=z+Math.sin(a)*d*t, y=-.08+h*Math.sqrt(1-d*d);
    for(let j=0;j<8;j++){ const l=.25+zufall()*.35; gras.push([px+(zufall()-.5)*.6,y+l/2-.06,pz+(zufall()-.5)*.4,.035,l,.035,[0x8a9a3c,0xaca64e,0x6c8636][j%3],0,(zufall()-.5)*.7,(zufall()-.5)*.7]); } }
}
function umgebung(k){
  const sc=k.scene, links=k.wand('links'), rechts=k.wand('rechts');
  /* Berge rings um den Fjord */
  const fern=gruppe(sc,0,0,0);
  const berg=(x,z,r,h,f,schnee)=>{ rohr(fern,0,r,h,f,x,h/2-.4,z,7); if(schnee) rohr(fern,0,r*.36,h*.34,0xfff0f0,x,h*.83-.36,z,7); };
  [[-56,-46,17,17,0x6a5e8e,1],[-38,-58,17,14,0x7a6a9a,1],[-19,-67,15,11,0x8a76a6,1],[-2,-72,12,7,0x9a82ac],[37,-67,14,10,0x8a74a2,1],[48,-52,17,15,0x745f90,1],[62,-34,15,13,0x665884,1],
    [-30,-46,10,6,0x5a5a82],[-47,-30,14,9,0x4f5e74],[40,-38,11,7,0x54587c],
    [-70,-14,16,12,0x5c5a80,1],[-70,14,17,9,0x4e6468],[-62,38,17,10,0x566a60],[70,-8,16,11,0x5c5880,1],[70,20,17,9,0x4e6468],[60,42,17,10,0x566a60],
    [-34,64,20,9,0x5a7060],[0,70,22,7,0x66786a],[34,64,20,10,0x566c5c]].forEach(b=>berg(...b));
  /* grüne Uferhänge mit Tannen zu beiden Seiten des Fjords */
  [-1,1].forEach(s=>{ [[31,-15,10,3.2],[42,-24,13,5],[29,-31,7,2.4],[50,-10,12,4]].forEach(([x,z,r,h],i)=>{ ball(fern,1,i%2?0x5a8250:0x4c7448,s*x,-.2,z,r,h,r*.62);
    for(let j=0;j<6;j++){ const a=(zufall()-.5)*1.5, c=(zufall()-.5)*.9; const px=s*x+a*r*.8, pz=z+c*r*.5, y=h*Math.sqrt(Math.max(0,1-a*a*.64-c*c*.7))-.5, th=1.6+zufall()*1.4; kegel(fern,th*.3,th,j%2?WK.TANNE:WK.TANNE2,px,y+th/2,pz); } }); });
  /* ferne Fischerboote */
  [[-17,-24,.2,ROT],[24,-30,-.3,BLAU],[-4,-38,.1,0x3a8a4a]].forEach(([x,z,d,f])=>{ const g=gruppe(fern,x,0,z); g.rotation.y=d; ball(g,1,H2,0,.15,0,1.7,.45,.6); walze(g,.07,2.4,H3,0,1.4,0); box(g,1.5,1.2,.06,CREME,0,1.8,.08); [-.4,.4].forEach(px=>box(g,.26,1.2,.08,f,px,1.8,.09)); [-1,1].forEach(v=>strich(g,[v*1.45,.2,0],[v*1.95,.85,0],.1,H2)); });
  /* Tannen und Felsen südlich, weit weg und niedrig */
  for(let i=0;i<46;i++){ const x=-48+i*2.1+zufall()*1.4, z=27+zufall()*18, h=2.4+zufall()*2.4; walze(fern,h*.06,h*.3,WK.RINDE,x,h*.12,z); kegel(fern,h*.34,h*.6,WK.TANNE,x,h*.46,z); kegel(fern,h*.22,h*.45,WK.TANNE2,x,h*.76,z); }
  fertig(fern);
  /* Seiten: Dünen, Langhäuser, Bäume, Netztrockner, kleines Boot */
  [[links,-1],[rechts,1]].forEach(([w,s])=>{ const g=gruppe(w,0,0,0);
    WK.langhaus(g,s*27,2.5,6.4,8,-s*1.2,s<0?0x8a8a3a:0x9a6a34); WK.langhaus(g,s*30,15,5.6,7,-s*1.45,s<0?0x7a8a3a:0x8a7a3a); WK.langhaus(g,s*37,-1,5,6,-s*.9);
    [[23,-4.6,4.6],[24.6,9,4],[22.4,17.5,3.6],[34,7,5.6],[38,19,5.2],[42,8,6],[45,-3,5],[33,25,4.8],[26,23,4.2]].forEach(([x,z,h],i)=>i%3?WK.tanne(g,s*x,z,h):WK.laubbaum(g,s*x,z,h,0x6a9a44));
    [[19.6,-5.2,.8],[20.8,1.6,.55],[19.8,11.6,.7],[22.6,13,.5],[19.5,-9,1.1],[23.5,-10.5,1.4]].forEach(([x,z,r])=>WK.stein(g,s*x,z,r,z>-6));
    const gras=[]; [[24,-1,3.4,1],[21.5,7,2,.6],[24,13,3,.9],[29,8.5,4,1.1],[22,22,3.5,1]].forEach(([x,z,r,h])=>duene(g,gras,s*x,z,r,h*.5,r*.8));
    ohneSchatten(g); leicht(g); verschmelze(g); WK.viele(w,GEO.cone,gras); });
  /* links: umgedrehtes Boot auf Böcken; rechts: Netze zum Trocknen */
  const um=gruppe(links,-20.4,0,5.4); um.rotation.y=1.3; ball(um,1,H1,0,.85,0,2.2,.65,.9); box(um,4.1,.1,.16,H3,0,1.5,0); [-.55,.55].forEach(v=>ball(um,1,H2,0,.85+Math.abs(v)*.12,v,2.0,.12,.38)); [-1,1].forEach(v=>box(um,.3,.5,1.5,H3,v*1.3,.25,0)); fertig(um);
  const netz=gruppe(rechts,21,0,5.4); netz.rotation.y=-1.35; [-1.8,0,1.8].forEach(x=>{ walze(netz,.09,2.3,H2,x,1.15,0); ball(netz,.13,H3,x,2.33,0); }); strich(netz,[-1.8,2.15,0],[1.8,2.15,0],.05,H2);
  for(let i=0;i<=12;i++){ const x=-1.7+i*.283; strich(netz,[x,2.1,0],[x+.12,.7+Math.sin(i*.5)*.2,.15],.012,0x7a8a80); } [1.75,1.35,.95].forEach(y=>strich(netz,[-1.7,y,.06],[1.75,y,.06],.012,0x7a8a80)); [0,1,2,3,4].forEach(i=>ball(netz,.12,i%2?ROT:CREME,-1.4+i*.7,.62,.16)); fertig(netz);
  /* Wimpelmasten am Strandrand (runde Spitzen) */
  [[links,-18.7,-3.4,ROT],[links,-18.7,12,BLAU],[rechts,18.7,-3.4,GELB],[rechts,18.7,12,0x3a8a4a]].forEach(([w,x,z,f],i)=>{ walze(w,.09,4.2,H2,x,2.1,z); ball(w,.17,G,x,4.3,z);
    const m=gruppe(w,x,3.75,z); m.userData.lebendig=true; const d=new THREE.Mesh(new THREE.CircleGeometry(1,3),basis(f,{side:THREE.DoubleSide})); d.scale.set(.8,.36,1); d.position.x=.42; m.add(d); k.anim.push(t=>{ m.rotation.y=Math.sin(t*2+i*1.7)*.35+(x>0?3.14:0); }); });
  /* Südrand: niedrige Dünen, Treibholz, Steine */
  const sued=gruppe(sc,0,0,0);
  const dgras=[]; [[-24,19,5,1.1],[-14,17.5,4,.8],[-4,20,5,1],[7,17.8,4.4,.85],[17,19.5,5,1.2],[27,18,4,1],[0,26,8,1.3],[-30,28,8,1.6],[30,28,8,1.6]].forEach(([x,z,r,h])=>duene(sued,dgras,x,z,r,h*.5,r*.55));
  WK.viele(sc,GEO.cone,dgras);
  [[-9,15.6,.4],[10.5,15.2,-.3],[-19,15,1.2],[20.5,15.8,.8]].forEach(([x,z,d])=>{ const a=gruppe(sued,x,0,z); a.rotation.y=d; walze(a,.22,2.6,0xa89078,0,.2,0).rotation.z=Math.PI/2; strich(a,[.5,.25,0],[1,.8,.3],.1,0x9a8068); ball(a,.22,0xc8b098,1.3,.2,0,.4,1,1); });
  fertig(sued);
  [[-14,15,.55],[3,15.4,.45],[15,14.8,.6],[-2,18,.5]].forEach(([x,z,r])=>WK.stein(sc,x,z,r,false));
  /* flache Felsen am Rand des Spielfelds */
  [[-17,-5.3,.75],[17,-5.3,.7],[-17.1,12.4,.65],[16.9,12.5,.7],[-17.2,.4,.5],[17.1,6.6,.55]].forEach(([x,z,r])=>{ WK.stein(sc,x,z,r); k.kreis(x,z,r*1.2); });
  strand(sc); spuren(k);
}
/* Kiesel, kleine Muscheln, Dünengras: alles flach oder dünn, die Wege bleiben frei */
function strand(sc){
  const frei=(x,z,a)=>!gegenstaende.some(d=>Math.hypot(d.x-x,d.z-z)<a || Math.hypot(d.steh[0]-x,d.steh[1]-z)<.8) && !verstecke.some(v=>Math.hypot(v[0]-x,v[1]-z)<.8) && !(Math.abs(x-PX)<1.8 && z<-2.5);
  const kiesel=[], gras=[], tang=[];
  for(let i=0;i<520;i++){ const x=-26+zufall()*52, z=GV+.7+zufall()*24; if(!frei(x,z,1.6)) continue; const r=.035+zufall()*.06; kiesel.push([x,.02,z,r*1.3,r*.55,r,[0xb8aa9a,0x8e8478,0xe8dcc8,0xc89a80][i%4],zufall()*6]); }
  for(let i=0;i<260;i++){ const x=-30+i*.23+zufall()*.2, z=GV+.55+zufall()*.55+Math.sin(i*.4)*.18; if(Math.abs(x-PX)<1.8) continue; tang.push([x,.014,z,.1+zufall()*.14,.014,.03,[0x4a6a34,0x6a7a30,0x7a5a30][i%3],zufall()*3]); }
  const bueschel=(x,z,gr)=>{ for(let j=0;j<11;j++){ const h=(.25+zufall()*.35)*gr; gras.push([x+(zufall()-.5)*.55*gr,h/2,z+(zufall()-.5)*.4*gr,.035,h,.035,[0x9aa844,0xbcb458,0x78923a][j%3],0,(zufall()-.5)*.7,(zufall()-.5)*.7]); } };
  [-1,1].forEach(s=>{ for(let i=0;i<30;i++) bueschel(s*(17.5+zufall()*.8),-4.6+i*.62,1.1); for(let i=0;i<50;i++) bueschel(s*(18.6+zufall()*14),-4.5+zufall()*30,1.5); });
  for(let i=0;i<110;i++){ const x=-28+zufall()*56, z=13.9+zufall()*12; bueschel(x,z,1.25); }
  for(let i=0;i<26;i++){ const x=-16.5+zufall()*33, z=-4+zufall()*17; if(frei(x,z,2.3) && Math.abs(x)>5) bueschel(x,z,.55); }
  WK.viele(sc,GEO.sph,kiesel); WK.viele(sc,GEO.box,tang).castShadow=false; WK.viele(sc,GEO.cone,gras);
  /* kleine Seesterne, flach im Sand */
  const st=gruppe(sc,0,0,0);
  [[-15.2,-.6,0],[-6.8,12.4,1],[9.2,-1.6,2],[16,9.8,0],[-1.8,-1.2,1],[7.6,12.4,2]].forEach(([x,z,c],i)=>{ for(let j=0;j<5;j++){ const a=j*1.2566+i; strich(st,[x,.03,z],[x+Math.cos(a)*.22,.025,z+Math.sin(a)*.22],.035,[0xf08040,0xe0605a,0xf4a840][c]); } ball(st,.07,[0xf08040,0xe0605a,0xf4a840][c],x,.035,z,1,.5,1); });
  fertig(st);
}

/* Belebung der freien Sandflächen: Fußspuren, Wasserlachen mit Kieseln, eine Taurolle am rechten Rand */
function spuren(k){
  const sc=k.scene, tritte=[], rund=new THREE.CylinderGeometry(1,1,1,10);
  const weg=(P,gr)=>{ for(let i=0;i<P.length-1;i++){ const [ax,az]=P[i], [bx,bz]=P[i+1], dx=bx-ax, dz=bz-az, l=Math.hypot(dx,dz), n=Math.floor(l/.55), d=Math.atan2(dx,dz);
      for(let j=0;j<n;j++){ const u=j/n, v=j%2?1:-1, x=ax+dx*u+dz/l*v*.17, z=az+dz*u-dx/l*v*.17;
        tritte.push([x,.006,z,.085*gr,.006,.15*gr,0xa87c4c,d]); tritte.push([x-dx/l*.2*gr,.006,z-dz/l*.2*gr,.065*gr,.006,.065*gr,0xa87c4c,d]); } } };
  weg([[1.2,17],[.4,12.8],[-2.6,8.4],[-2.2,4.6],[-3.2,.4],[-3,-2.4]],1);
  weg([[-15.6,11.8],[-9,13],[-4.6,11.2],[-5.4,7],[-7,4.4]],.75);
  WK.viele(sc,rund,tritte).castShadow=false;
  /* unregelmäßige Wasserlachen, in denen sich der Morgenhimmel spiegelt */
  const nass=[], wasser=[], kiesel=[];
  [[3.4,12,1],[-5,2.6,.75],[13.9,12.3,.7],[9.4,4.9,.65]].forEach(([x,z,s],n)=>{
    [[0,0,1.1,.62],[.75,.22,.7,.42],[-.7,-.2,.62,.36],[.2,-.34,.6,.3]].forEach(([a,b,rx,rz],i)=>{ const px=x+a*s, pz=z+b*s; nass.push([px,.004+i*.0004,pz,(rx+.2)*s,.004,(rz+.16)*s,0xb28a5a,n+i*.3]); wasser.push([px,.012+i*.0004,pz,rx*s,.004,rz*s,0x8ab4d0,n+i*.3]); });
    for(let i=0;i<9;i++){ const a=i*.75+n, r=.05+zufall()*.07; kiesel.push([x+Math.cos(a)*1.55*s,.03,z+Math.sin(a)*.82*s,r*1.3,r*.7,r,[0x8e8478,0xb8aa9a,0x7a6a5e][i%3],a]); } });
  WK.viele(sc,rund,nass).castShadow=false; WK.viele(sc,rund,wasser).castShadow=false; WK.viele(sc,GEO.sph,kiesel);
  const t=gruppe(sc,16.1,0,11.2); [0,1,2].forEach(i=>ring(t,.5-i*.07,.085,i%2?0xb89458:0xd0ac70,0,.09+i*.14,0).rotation.x=Math.PI/2); strich(t,[.42,.1,.2],[.2,.07,1.0],.07,0xd0ac70); fertig(t); k.kreis(16.1,11.2,.6);
}

/* ---------- Gegenstände ---------- */
/* 1 Wetterfahne: goldene Fahne auf einem Mast, dreht sich im Wind */
function wetterfahne(g,k){
  rohr(g,.5,.66,.34,WK.STEIN2,0,.17,0,10); rohr(g,.34,.46,.26,WK.STEIN,0,.46,0,10);
  walze(g,.1,3.0,H2,0,2.0,0); [1.0,1.25].forEach(y=>walze(g,.14,.08,SEIL,0,y,0));
  /* Windrose */
  [[1,0],[0,1]].forEach(([a,b])=>{ strich(g,[-a*.65,2.35,-b*.65],[a*.65,2.35,b*.65],.035,EISEN); [-1,1].forEach(v=>ball(g,.1,G,v*a*.68,2.35,v*b*.68)); });
  const f=gruppe(g,0,3.15,0); f.userData.lebendig=true;
  const form=new THREE.Shape(); form.moveTo(.06,.62); form.lineTo(1.32,.62); form.quadraticCurveTo(1.28,-.12,.06,-.34); form.lineTo(.06,.62);
  teil(f,new THREE.ExtrudeGeometry(form,{depth:.07,bevelEnabled:false}),mat(G,{emissive:0x4a3404}),0,0,-.035,1,1,1);
  [[.4,.36],[.7,.36],[1.0,.36],[.4,.08],[.7,.14]].forEach(([x,y])=>walze(f,.075,.1,0x8a5a08,x,y,0).rotation.x=Math.PI/2);
  [[.34,-.28],[.64,-.16],[.94,.04],[1.17,.28]].forEach(([x,y])=>{ strich(f,[x,y,0],[x+.03,y-.2,0],.024,0x8a5a08); ball(f,.05,ROT,x+.03,y-.23,0); });
  strich(f,[0,.64,0],[1.32,.64,0],.04,G);
  ring(f,.2,.04,G,.18,.82,0,4.6); strich(f,[0,0,0],[-.55,0,0],.045,G); ball(f,.17,ROT,-.62,0,0,1,1,.45);
  verschmelze(f); walze(g,.04,.6,EISEN,0,3.75,0); ball(g,.15,G,0,4.12,0);
  k.anim.push(t=>{ f.rotation.y=Math.sin(t*.8)*.38+Math.sin(t*2.7)*.07; });
}
/* 2 Möwenschwarm: Möwen auf Pfählen und in der Luft */
function schwarm(g,k){
  const P=[[-1.05,.15,.95],[-.35,-.2,1.75],[.45,.1,1.25],[1.12,-.1,2.05]];
  P.forEach(([x,z,h],i)=>{ walze(g,.2,h,i%2?0x7a5a3a:0x8e6c48,x,h/2,z); walze(g,.22,.07,0xc8a478,x,h,z); walze(g,.23,.09,SEIL,x,h-.28,z); WK.moewe(g,x,h+.03,z,[-.7,-2.2,-1.2,-1.8][i],{ gr:1.15 }); });
  for(let i=0;i<3;i++){ const a=P[i], b=P[i+1], m=[(a[0]+b[0])/2,Math.min(a[2],b[2])-.55,(a[1]+b[1])/2]; strich(g,[a[0],a[2]-.28,a[1]+.2],m,.03,SEIL); strich(g,m,[b[0],b[2]-.28,b[1]+.2],.03,SEIL); }
  WK.moewe(g,.05,0,.68,-.5,{ gr:1.05 });
  [[0,3.15,0,.75,0],[-.8,2.65,.2,.5,2.2],[.75,3.55,-.1,.55,4.3]].forEach(([x,y,z,r,p],i)=>{ const m=WK.moewe(g,x,y,z,0,{ fliegt:true, gr:.95 });
    k.anim.push(t=>{ const u=t*(.9+i*.15)+p; m.g.position.set(x+Math.cos(u)*r,y+Math.sin(u*2)*.18,z+Math.sin(u)*r*.5); m.g.rotation.y=Math.atan2(-Math.cos(u)*.5,-Math.sin(u)); const a=Math.sin(t*8+p)*.55; m.fluegel[0].rotation.x=a; m.fluegel[1].rotation.x=-a; }); });
}
/* 3 Ruderstapel: lange Ruder mit bunten Blättern auf zwei Böcken */
function ruderstapel(g){
  [-1.1,.9].forEach(x=>{ [-1,1].forEach(v=>{ strich(g,[x,0,v*.72],[x,.45,v*.45],.09,H3); walze(g,.07,.95,H3,x,.82,v*.62); ball(g,.1,G,x,1.32,v*.62); }); box(g,.2,.16,1.36,H2,x,.42,0); });
  [[.55,-.42],[.55,0],[.55,.42],[.77,-.22],[.77,.22],[.99,0]].forEach(([y,z],i)=>{
    const d=(i%3-1)*.1; strich(g,[-1.75+d,y,z],[.95+d,y+.04,z],.07,i%2?HH:0xd8ac74); ball(g,.1,H2,-1.78+d,y,z);
    const f=[ROT,BLAU,GELB][i%3]; box(g,.22,.15,.12,H2,1.02+d,y+.04,z); box(g,.7,.27,.09,f,1.43+d,y+.045,z); ball(g,.135,f,1.78+d,y+.045,z,.9,1,.33); box(g,.1,.28,.1,CREME,1.35+d,y+.045,z); });
}
/* 4 Proviantkorb mit Broten und Äpfeln */
function proviant(g){
  rohr(g,.98,.7,.9,0xc08c48,0,.46,0,18); walze(g,.74,.08,0x8a5c28,0,.05,0);
  [[.2,.76],[.42,.82],[.64,.89]].forEach(([y,r])=>ring(g,r,.04,0x8a5c28,0,y,0).rotation.x=Math.PI/2);
  for(let i=0;i<18;i++){ const a=i/18*6.283; strich(g,[Math.sin(a)*.72,.07,Math.cos(a)*.72],[Math.sin(a)*1.0,.9,Math.cos(a)*1.0],.028,0xe0b470); }
  ring(g,.98,.1,0xd8a860,0,.91,0).rotation.x=Math.PI/2; ring(g,.96,.07,0x8a5c28,0,.98,-.1,Math.PI); walze(g,.93,.1,0xa87838,0,.86,0);
  /* rot-weißes Tuch */
  box(g,.95,.05,.55,CREME,.42,1.0,.68).rotation.x=.5; [-.2,.1,.4].forEach(x=>box(g,.09,.06,.56,ROT,.42+x,1.005,.685).rotation.x=.5);
  /* Brote */
  const brot=(x,y,z,d,l)=>{ const b=gruppe(g,x,y,z); b.rotation.y=d; ball(b,.28,0xc8843a,0,0,0,l,.85,.95); ball(b,.24,0xe0a458,0,.07,0,l*.95,.75,.8); [-.2,.04,.28].forEach(u=>box(b,.07,.05,.3,0x9a5a20,u*l,.25-Math.abs(u)*.1,0).rotation.y=.5); };
  brot(-.38,1.14,-.2,.5,1.6); brot(.34,1.18,-.4,-.4,1.35); brot(-.1,1.35,-.5,.1,1.15);
  /* Äpfel */
  [[.25,1.13,.2,0],[.62,1.08,.08,1],[.02,1.1,.55,0],[-.4,1.1,.42,2],[-.68,1.06,.08,0],[.38,1.1,.5,1],[.3,1.4,.05,0]].forEach(([x,y,z,c])=>{ ball(g,.2,[0xd8242a,0xe8582a,0x8ab83a][c],x,y,z); ball(g,.05,0xffe0d0,x-.07,y+.09,z+.15); strich(g,[x,y+.17,z],[x+.04,y+.3,z],.018,H3); ball(g,.07,WK.MOOS2,x+.11,y+.25,z,1.3,.3,.7); });
  [[1.15,.55],[-1.05,.75]].forEach(([x,z])=>{ ball(g,.17,0xd8242a,x,.16,z); strich(g,[x,.3,z],[x+.03,.4,z],.016,H3); });
}
/* 5 Sonnenstein-Kästchen auf einem Felssockel */
function sonnenstein(g,k){
  rohr(g,.72,.92,.55,WK.STEIN2,0,.27,0,9); walze(g,.8,.16,WK.STEIN,0,.62,0);
  box(g,1.2,.1,.82,H2,0,.75,0); [-1,1].forEach(v=>{ box(g,1.2,.4,.08,H1,0,.98,v*.38); box(g,.08,.4,.76,H1,v*.57,.98,0); });
  box(g,1.04,.06,.66,0x7a2a4a,0,.92,0);
  [-.42,.42].forEach(x=>{ box(g,.12,.46,.05,ROT,x,.98,.43); ball(g,.04,G,x,1.1,.47); ball(g,.04,G,x,.86,.47); }); box(g,.2,.2,.05,G,0,1.04,.43);
  ring(g,.13,.025,G,0,.95,.46);
  const deckel=gruppe(g,0,1.18,-.42); deckel.rotation.x=-.35; box(deckel,1.24,.8,.1,H2,0,.4,0); box(deckel,1.04,.62,.04,0x8a3458,0,.4,.06); ring(deckel,.17,.025,G,0,.4,.09); for(let i=0;i<8;i++){ const a=i*.785; strich(deckel,[Math.cos(a)*.22,.4+Math.sin(a)*.22,.09],[Math.cos(a)*.31,.4+Math.sin(a)*.31,.09],.015,G); }
  /* der Sonnenstein: klarer, schräger Kristallblock, der über dem Kästchen schwebt */
  const geo=new THREE.BoxGeometry(.5,.62,.36), p=geo.attributes.position; for(let i=0;i<p.count;i++) p.setX(i,p.getX(i)+p.getY(i)*.45); geo.computeVertexNormals();
  const s=gruppe(g,0,1.75,0); s.userData.lebendig=true;
  s.add(new THREE.Mesh(geo,new THREE.MeshPhongMaterial({color:0xeaf6ff,emissive:0x6a88a0,transparent:true,opacity:.82,shininess:100,flatShading:true})));
  const glanz=schein(g,'rgba(255,244,190,.75)',0,1.75,0,2.1);
  k.anim.push(t=>{ s.position.y=1.75+Math.sin(t*1.6)*.1; s.rotation.y=t*.6; const u=1.9+Math.sin(t*2.4)*.35; glanz.scale.set(u,u,1); });
}
/* 6 Seekarte auf einem Holzständer */
function seekarte(g){
  [-1.12,1.12].forEach(x=>{ box(g,.17,2.6,.17,H2,x,1.3,-.08); box(g,.26,.12,.76,H3,x,.06,0); ball(g,.14,G,x,2.7,-.08); });
  box(g,2.5,1.7,.1,H1,0,1.65,-.03);
  const t=bild(512,340,c=>{ c.fillStyle='#f2e0b4'; c.fillRect(0,0,512,340); c.fillStyle='#9acce4'; c.fillRect(20,20,472,300);
    const land=pts=>{ c.beginPath(); pts.forEach((p,i)=>i?c.quadraticCurveTo(p[0],p[1],p[2],p[3]):c.moveTo(p[0],p[1])); c.closePath(); c.fillStyle='#86b060'; c.fill(); c.strokeStyle='#4a6a30'; c.lineWidth=5; c.stroke(); };
    land([[492,20],[330,30,350,90],[300,130,366,150],[330,190,372,224],[330,280,380,320],[492,320,492,320]]);
    land([[40,60],[110,30,160,70],[180,120,110,110],[40,120,40,60]]); land([[70,230],[100,200,140,236],[130,280,80,264]]); land([[196,56],[224,38,240,66],[220,90,196,56]]);
    c.fillStyle='#8a7a5a'; [[430,110],[462,150],[420,240]].forEach(([x,y])=>{ c.beginPath(); c.moveTo(x-24,y+18); c.lineTo(x,y-22); c.lineTo(x+24,y+18); c.fill(); });
    c.strokeStyle='#c8382a'; c.lineWidth=7; c.setLineDash([14,10]); c.beginPath(); c.moveTo(352,230); c.bezierCurveTo(250,260,260,130,170,140); c.quadraticCurveTo(110,150,120,200); c.stroke(); c.setLineDash([]);
    c.beginPath(); c.moveTo(108,184); c.lineTo(136,214); c.moveTo(136,184); c.lineTo(108,214); c.stroke();
    c.fillStyle='#6a3a18'; c.beginPath(); c.moveTo(214,206); c.quadraticCurveTo(250,232,290,206); c.closePath(); c.fill(); c.fillRect(250,156,4,50); c.fillStyle='#fffaf0'; c.fillRect(228,162,48,34); c.fillStyle='#c8382a'; c.fillRect(240,162,10,34); c.fillRect(262,162,10,34);
    c.fillStyle='#f6ecd0'; c.beginPath(); c.arc(232,272,40,0,7); c.fill(); c.fillStyle='#b8302a'; c.beginPath(); c.moveTo(232,226); c.lineTo(244,272); c.lineTo(220,272); c.fill(); c.fillStyle='#3a4a7a'; c.beginPath(); c.moveTo(232,318); c.lineTo(244,272); c.lineTo(220,272); c.fill(); c.beginPath(); c.moveTo(186,272); c.lineTo(232,262); c.lineTo(278,272); c.lineTo(232,282); c.fill();
    c.strokeStyle='#4a80a8'; c.lineWidth=3; [[60,170],[200,120],[300,60],[290,290],[60,300]].forEach(([x,y])=>{ c.beginPath(); c.arc(x,y,9,3.4,6); c.arc(x+18,y,9,3.4,6); c.stroke(); });
    c.strokeStyle='#8a6428'; c.lineWidth=8; c.strokeRect(18,18,476,304); });
  WK.tafel(g,t,2.3,1.53,0,1.65,.04);
  [-1,1].forEach(v=>walze(g,.1,1.72,0xe0c890,v*1.18,1.65,.07)); [-1,1].forEach(a=>[-1,1].forEach(b=>ball(g,.07,ROT,a*1.18,1.65+b*.87,.07)));
  [-1,1].forEach(v=>{ box(g,1.45,.1,.5,BLAU,v*.66,2.82,0).rotation.z=-v*.2; }); ball(g,.12,G,0,2.99,0);
}
/* 7 Anker, an einen Holzblock gelehnt, mit Tau */
function anker(g){
  box(g,2.2,.28,.9,H2,0,.14,-.05); box(g,.5,1.5,.34,H3,0,.95,-.32);
  const E=0x3e4854, E2=0x66727e;
  walze(g,.13,2.35,E,0,1.55,0); ring(g,.3,.09,E,0,2.98,0); ball(g,.18,E2,0,2.7,0);
  walze(g,.12,1.7,0x9a6a3a,0,2.38,.02).rotation.z=Math.PI/2; [-1,1].forEach(v=>{ ball(g,.16,E2,v*.86,2.38,.02); walze(g,.14,.1,E,v*.5,2.38,.02).rotation.z=Math.PI/2; });
  const bogen=ring(g,.95,.14,E,0,1.42,0,Math.PI*.82); bogen.rotation.z=Math.PI*1.09; ball(g,.22,E2,0,.47,0);
  [-1,1].forEach(v=>{ const f=gruppe(g,v*.93,1.16,0); f.rotation.z=-v*.28; const form=new THREE.Shape(); form.moveTo(-.34,-.12); form.quadraticCurveTo(-.14,.46,0,.54); form.quadraticCurveTo(.14,.46,.34,-.12); form.quadraticCurveTo(0,-.02,-.34,-.12); teil(f,new THREE.ExtrudeGeometry(form,{depth:.14,bevelEnabled:false}),mat(E),0,0,-.07,1,1,1); });
  /* Tau am Ring, liegt daneben in Schlingen */
  const A=[.28,2.98,.06], C=[.36,.45,.64], Z=[.95,.54,.55], P=[]; for(let i=0;i<=16;i++){ const t=i/16; P.push([0,1,2].map(j=>(1-t)*(1-t)*A[j]+2*t*(1-t)*C[j]+t*t*Z[j])); }
  for(let i=0;i<16;i++){ strich(g,P[i],P[i+1],.05,SEIL); ball(g,.05,SEIL,...P[i+1]); }
  [0,1,2].forEach(i=>ring(g,.34-i*.04,.065,i%2?0xc8a468:SEIL,.95,.33+i*.1,.4).rotation.x=Math.PI/2);
  [-.85,.85].forEach(x=>ball(g,.06,G,x,.16,.41,1,1,.5));
}
/* 8 Muschelhaufen: große Fächermuscheln, Schneckenhäuser, Seestern */
function muschelhaufen(g){
  ball(g,1.0,0xf0d8ac,0,0,0,1,.3,.85);
  const faecher=(x,y,z,s,f,f2,dreh,neig)=>{ const m=gruppe(g,x,y,z); m.rotation.set(neig,dreh,0); m.scale.setScalar(s);
    const form=new THREE.Shape(); form.moveTo(-.14,0); form.lineTo(-.5,.34); for(let i=0;i<5;i++){ const a=2.55-i*.39, b=a-.39, c=a-.195; form.quadraticCurveTo(Math.cos(c)*.82,.16+Math.sin(c)*.74,Math.cos(b)*.62,.16+Math.sin(b)*.56); } form.lineTo(.14,0); form.lineTo(-.14,0);
    teil(m,new THREE.ExtrudeGeometry(form,{depth:.09,bevelEnabled:false}),mat(f),0,0,-.045,1,1,1);
    for(let i=0;i<6;i++){ const a=2.55-i*.39; strich(m,[0,.04,.065],[Math.cos(a)*.56,.16+Math.sin(a)*.5,.065],.022,f2); } box(m,.36,.1,.12,f2,0,.02,0); };
  faecher(-.05,.42,-.15,1.2,0xf4a8a0,0xfff0e8,0,-.25); faecher(-.68,.2,.28,.82,0xfff2e0,0xd8a880,.35,-.55); faecher(.66,.2,.3,.88,0xf0a860,0xfff0d0,-.4,-.5); faecher(.1,.18,.66,.62,0xe8b8e0,0xfff0fa,.1,-.9); faecher(.45,.42,-.35,.72,0xfff4c8,0xc89860,-.5,-.3);
  /* Schneckenhäuser */
  [[-.48,.38,-.22,1,0xd89058],[.78,.2,-.05,.7,0xc8a8d8]].forEach(([x,y,z,s,f])=>{ const m=gruppe(g,x,y,z); m.scale.setScalar(s); [[0,0,.3],[.22,.16,.23],[.36,.31,.16],[.45,.43,.1],[.5,.51,.06]].forEach(([a,b,r],i)=>{ ball(m,r,i%2?0xfff0d8:f,-a*.4,b,0); ring(m,r*.92,.018,H1,-a*.4,b,0).rotation.x=Math.PI/2; }); ball(m,.16,0xf4c0b0,.18,-.06,.16,1,.7,.8); });
  for(let j=0;j<5;j++){ const a=j*1.2566+.4; strich(g,[-.2,.33,.52],[-.2+Math.cos(a)*.34,.2,.52+Math.sin(a)*.28],.065,0xf06a30); } ball(g,.12,0xf06a30,-.2,.34,.52,1,.6,1);
  [[.4,.3,.35],[-.28,.45,.15],[.95,.1,.5],[-.95,.1,-.1]].forEach(([x,y,z])=>{ ball(g,.09,WEISS,x,y,z); });
  [[1.0,.06,.2,0xf4a8a0],[-.8,.06,.62,0xffe0a0]].forEach(([x,y,z,f])=>ball(g,.16,f,x,y,z,1,.4,.8));
}
/* 9 Strandzelt aus gestreiftem Stoff mit geschnitzten Giebelbrettern, vorn offen */
function strandzelt(g,k){
  const B2=1.45, H=2.35, TI=1.1, w=Math.atan2(H,B2), l=Math.hypot(H,B2);
  [-1,1].forEach(v=>{ for(let i=0;i<6;i++){ const z=-TI+(i+.5)*TI*2/6, m=box(g,l,.07,TI*2/6,i%2?CREME:0x2e6aa8,v*B2/2,H/2,z); m.rotation.z=-v*w; } });
  [TI+.04,-TI-.04].forEach(z=>{ [-1,1].forEach(v=>{ strich(g,[v*(B2+.14),0,z],[-v*.38,H+.58,z],.075,H2); ball(g,.15,H1,-v*.42,H+.64,z); ball(g,.06,G,-v*.42,H+.64,z+.14); }); ball(g,.09,G,0,H+.05,z+.07); });
  strich(g,[0,H+.02,-TI],[0,H+.02,TI],.07,H3);
  /* Rückwand und zurückgeschlagene Eingangsbahnen */
  const dreieck=(pts,f,z)=>{ const s=new THREE.Shape(); s.moveTo(pts[0][0],pts[0][1]); pts.slice(1).forEach(p=>s.lineTo(p[0],p[1])); teil(g,new THREE.ExtrudeGeometry(s,{depth:.05,bevelEnabled:false}),mat(f),0,0,z,1,1,1); };
  dreieck([[-B2,0],[B2,0],[0,H],[-B2,0]],0xb8a078,-TI+.04);
  [-1,1].forEach(v=>{ dreieck([[v*B2,0],[v*.86,0],[v*.04,H-.1],[v*B2,0]],0xe8d8b0,TI-.08); ring(g,.12,.035,ROT,v*.86,.8,TI); });
  /* Schlaflager aus Fell, Kissen und Laterne */
  box(g,1.5,.16,1.7,0x9a7a58,0,.1,-.1); box(g,1.3,.1,.9,0xc8a880,0,.22,.25); ball(g,.34,ROT,-.25,.34,-.55,1.3,.6,.8); ball(g,.28,GELB,.36,.32,-.62,1.2,.6,.8);
  walze(g,.02,.5,EISEN,0,1.92,.55); box(g,.24,.3,.24,basis(0xffd870),0,1.52,.55); kegel(g,.22,.16,EISEN,0,1.75,.55); box(g,.3,.06,.3,EISEN,0,1.34,.55);
  schein(g,'rgba(255,200,100,.6)',0,1.52,.75,1.3);
}
/* 10 Rudertrommel mit zwei Schlägeln */
function rudertrommel(g,k){
  [-1,1].forEach(v=>{ strich(g,[v*.85,0,.55],[-v*.2,.6,.45],.09,H2); strich(g,[v*.85,0,-.55],[-v*.2,.6,-.45],.09,H2); }); box(g,1.3,.12,.9,H3,0,.52,0);
  rohr(g,.85,.7,1.05,0x2e6aa8,0,1.1,0,18);
  [.62,1.6].forEach(y=>{ ring(g,y>1?.86:.72,.07,H1,0,y,0).rotation.x=Math.PI/2; }); ring(g,.79,.035,G,0,1.12,0).rotation.x=Math.PI/2;
  walze(g,.84,.07,0xf2dcae,0,1.66,0); ring(g,.5,.014,0xb89460,0,1.7,0).rotation.x=Math.PI/2; walze(g,.16,.012,0xc8382a,0,1.702,0);
  for(let i=0;i<12;i++){ const P=(j,y,r)=>{ const a=j/12*6.283; return [Math.sin(a)*r,y,Math.cos(a)*r]; }; strich(g,P(i,1.58,.9),P(i+.5,.66,.76),.026,SEIL); strich(g,P(i+.5,.66,.76),P(i+1,1.58,.9),.026,SEIL); ball(g,.055,G,...P(i,1.58,.9)); }
  /* Schlägel */
  const S=[-1,1].map(v=>{ const s=gruppe(g,v*.72,1.76,.42); s.userData.lebendig=true; strich(s,[0,0,0],[-v*.42,.07,-.46],.045,HH); ball(s,.15,0xfaf0e0,-v*.45,.08,-.49); ring(s,.09,.025,ROT,-v*.35,.065,-.38).rotation.y=v*.75; ball(s,.07,H2,0,0,0); verschmelze(s); return s; });
  k.anim.push(t=>{ S.forEach((s,i)=>{ const u=(t*.9+i*.5)%1; s.rotation.x=u<.35?Math.sin(u/.35*Math.PI)*.35:0; }); });
}

const gegenstaende=[
  { x:-12.6, z:-3.8, steh:[-11.5,-2.5], r:.7, treffer:[2.4,4.3,1.6], baue:wetterfahne },
  { x:12.4, z:-3.8, steh:[11.2,-2.2], kasten:[2.8,1.2], treffer:[3,3.8,1.4], baue:schwarm },
  { x:-8.6, z:1.6, steh:[-8.2,3.4], kasten:[3.8,1.5], treffer:[3.8,1.6,1.5], baue:ruderstapel },
  { x:6.6, z:.8, steh:[5.8,2.7], r:1.1, treffer:[2.3,1.9,2.1], baue:proviant },
  { x:13.2, z:3.4, steh:[11.3,4.2], r:.95, treffer:[1.9,2.4,1.8], baue:sonnenstein },
  { x:6, z:-4.6, steh:[5.6,-2.9], kasten:[2.7,.85], treffer:[2.8,3.1,.9], baue:seekarte },
  { x:-13.6, z:3.8, dreh:.2, steh:[-11.4,4.9], kasten:[2.8,1.3], treffer:[2.7,3.3,1.2], baue:anker },
  { x:3.8, z:7, steh:[1.9,8.1], r:1.1, treffer:[2.3,1.5,1.9], baue:muschelhaufen },
  { x:-11.4, z:9, dreh:.35, steh:[-8.7,9.8], r:1.65, treffer:[3.2,3.2,2.5], baue:strandzelt },
  { x:11.6, z:9.2, steh:[9.7,9.6], r:1.0, treffer:[2,2,1.9], baue:rudertrommel }
];
const verstecke=[[-15.6,-4],[-9.4,-4],[-8.8,-1.2],[-.4,-3.2],[2.8,-4.4],[8.6,-4.4],[15.6,-3],[15.2,2],[9.8,.4],[2.6,.8],[-3.6,2.6],[-11,.2],[-15.8,1.8],[-15.4,6.4],[-6,8],[-1.4,12],[5.8,10.8],[8,5.8],[15.4,8],[-6.6,12]];

function baue(k){
  grund(k); wasser(k); drachenboot(k);
  const tuer=planke(k);
  leute(k); tiere(k); umgebung(k);
  return { tuer, start:[-1.4,2.4] };
}
return { titel:'Das Drachenboot', breite:B, tiefe:T, himmel:0xf8c8a0, baue, gegenstaende, verstecke };
})();

/* Schlussbild Wikingerdorf: Sonnenaufgang am Fjord. Das Drachenboot legt ab und fährt auf den Fjord hinaus,
   die Spielfigur steht vorn auf dem Bugpodest und jubelt. Seefahrerinnen und Seefahrer rudern, die Kinder des
   Dorfes winken vom Steg und vom Ufer. Möwen, Kielwasser, Sonnenglitzern, Berge und Langhäuser. Ohne Schrift. */
FINALE3D.wikingerdorf = function(k,kamera,figur){
  const sc=k.scene;
  if(!k.anim) k.anim=[];
  const DUNST=0xe8a8a0;
  /* Himmel: der Horizont liegt wegen der gesenkten Kamera etwa bei 30 Prozent von oben, darunter die Farbe des Dunstes */
  sc.background=bild(4,256,g=>{ const v=g.createLinearGradient(0,0,0,256); v.addColorStop(0,'#3e4690'); v.addColorStop(.12,'#8a6cac'); v.addColorStop(.21,'#f49a88'); v.addColorStop(.28,'#ffd29a'); v.addColorStop(.33,'#e8a8a0'); v.addColorStop(1,'#e8a8a0'); g.fillStyle=v; g.fillRect(0,0,4,256); });
  sc.fog=new THREE.Fog(DUNST,36,112);
  sc.add(new THREE.HemisphereLight(0xffe4e0,0x6a5a60,.74));
  const sonnenlicht=new THREE.DirectionalLight(0xffc890,.5); sonnenlicht.position.set(9,12,5); sc.add(sonnenlicht); /* ohne Schattenwurf: spart Zeichenaufrufe */
  const weich=x=>{ const a=Math.min(1,Math.max(0,x)); return a*a*(3-2*a); };
  const misch=(a,b,u)=>a+(b-a)*u;
  const o=new THREE.Object3D(), FARBE=new THREE.Color();
  const menge=(par,geo,m,n)=>{ const t=new THREE.InstancedMesh(geo,m,n); t.frustumCulled=false; par.add(t); return t; };
  const setze=(t,i,x,y,z,sx,sy,sz,rx,ry,rz)=>{ o.position.set(x,y,z); o.scale.set(sx,sy,sz); o.rotation.set(rx||0,ry||0,rz||0); o.updateMatrix(); t.setMatrixAt(i,o.matrix); };
  const ohneSchatten=g=>g.traverse(m=>{ if(m.isMesh){ m.castShadow=false; m.receiveShadow=false; } });
  const fleckM=basis(0x2a1430,{transparent:true,opacity:.24,depthWrite:false});
  const fleckGeo=new THREE.CircleGeometry(1,16);
  const fleck=(par,r,x,y,z)=>{ const m=new THREE.Mesh(fleckGeo,fleckM); m.rotation.x=-Math.PI/2; m.position.set(x,y,z); m.scale.set(r,r,1); par.add(m); };

  /* ---------- Fjordwasser mit leichten Wellenstrichen ---------- */
  const wasser=new THREE.Mesh(new THREE.PlaneGeometry(340,200),mat(0x4a74ac)); wasser.rotation.x=-Math.PI/2; wasser.position.set(0,-.02,-90); sc.add(wasser);
  const NW=190, wellen=menge(sc,GEO.box,basis(0xffffff,{transparent:true,opacity:.5,depthWrite:false}),NW), wd=[];
  for(let i=0;i<NW;i++){ const z=4.4-Math.pow(zufall(),1.5)*46, x=(zufall()-.5)*(30+(4.4-z)*2.2); wd.push({ x, z, l:.35+zufall()*.9, p:zufall()*7 }); wellen.setColorAt(i,FARBE.set([0x86aede,0xb0c8ee,0xf4b8b0,0x2e5488][i%4])); }

  /* ---------- Ufer vorn: Strand mit geschwungener Kante, Wiese dahinter ---------- */
  const kante=x=>5.5+Math.sin(x*.33+.6)*.45+Math.sin(x*.87)*.18;
  const form=(rand,hinten,farbe,y)=>{ const s=new THREE.Shape(); s.moveTo(-130,-hinten); for(let x=-130;x<=130;x+=1.3) s.lineTo(x,-rand(x)); s.lineTo(130,-hinten);
    const m=new THREE.Mesh(new THREE.ShapeGeometry(s),mat(farbe)); m.rotation.x=-Math.PI/2; m.position.y=y; sc.add(m); return m; };
  form(kante,90,0xe6c690,.1);
  form(x=>Math.max(9.4,11.8+Math.sin(x*.5)*.7-Math.max(0,Math.abs(x)-14)*.12),90,0x78984a,.12);
  const NS=200, schaum=menge(sc,GEO.sph,basis(0xfff4ee),NS);
  const strand=[];
  for(let i=0;i<260;i++){ const x=-28+zufall()*56, z=kante(x)+.35+zufall()*6; strand.push([x,.11,z,.07+zufall()*.14,.05+zufall()*.05,.07+zufall()*.1,[0xc8b090,0xa89880,0xf4e8d0,0xd8a890][i%4],zufall()*3]); }
  WK.viele(sc,GEO.sph,strand);
  WK.wiesenschmuck(sc,-26,26,11.8,19,420,60);
  const ufer=gruppe(sc,0,0,0);
  [[-11.6,8.6,.55],[-4.6,10.4,.32],[3.2,9.9,.28],[12.6,8,.6],[14.4,10,.45],[-15.5,11,.8],[17.5,7.5,.5]].forEach(p=>WK.stein(ufer,p[0],p[1],p[2]));
  [[-17,13,.8],[-9.5,13.6,.55],[9,13.4,.6],[16,13,.9],[-22,8.5,.7],[22,9,.8]].forEach(p=>WK.busch(ufer,p[0],p[1],p[2]));
  /* Fässer, Kisten, Netzgestell, Treibholz */
  [[-10.9,8],[-11.6,7.4],[11.3,7.7]].forEach(p=>{ walze(ufer,.36,.8,WK.HOLZ,p[0],.5,p[1]); [.28,.72].forEach(y=>walze(ufer,.385,.07,WK.EISEN,p[0],y,p[1])); walze(ufer,.3,.04,WK.HELLHOLZ,p[0],.92,p[1]); });
  [[12.5,7,.7],[12.2,7.9,.5]].forEach(p=>{ box(ufer,p[2],p[2],p[2],WK.HELLHOLZ,p[0],.1+p[2]/2,p[1]); box(ufer,p[2]+.04,.08,p[2]+.04,WK.HOLZ2,p[0],.1+p[2]*.75,p[1]); });
  [-1,1].forEach(v=>walze(ufer,.07,1.9,WK.HOLZ2,15.2+v*1.2,1,8.6)); walze(ufer,.05,2.6,WK.HOLZ2,15.2,1.85,8.6).rotation.z=Math.PI/2;
  for(let i=0;i<9;i++) strich(ufer,[14.2+i*.25,1.85,8.6],[14.1+i*.27,.5,8.75],.014,0x6a7a5a); [.8,1.15,1.5].forEach(y=>strich(ufer,[14.1,y,8.68],[16.3,y,8.68],.014,0x6a7a5a));
  strich(ufer,[-2.6,.22,8.9],[-.9,.2,9.5],.13,0xa88a68); strich(ufer,[-1.8,.22,9.18],[-1.3,.45,8.8],.06,0xa88a68);
  ohneSchatten(ufer); verschmelze(ufer);

  /* ---------- Bootssteg links ---------- */
  const steg=gruppe(sc,0,0,0), SX=-9.8, SY=.62;
  for(let z=1.7;z<=7.6;z+=.42) box(steg,2.1,.12,.37,Math.round(z*7)%2?WK.HOLZ:WK.HELLHOLZ,SX,SY-.06,z);
  [-1,1].forEach(v=>{ box(steg,.16,.16,6.2,WK.HOLZ2,SX+v*.85,SY-.18,4.6); [1.7,3.6,5.5].forEach(z=>{ walze(steg,.14,1.5,WK.HOLZ2,SX+v*1.07,.42,z); walze(steg,.17,.1,WK.HOLZ3,SX+v*1.07,1.2,z); }); });
  ring(steg,.2,.045,0xd8c090,SX+1.07,.98,1.7).rotation.x=Math.PI/2;
  ohneSchatten(steg); verschmelze(steg);

  /* ---------- Wimpelketten zum Fest: am Steg und am rechten Ufer (seitlich, verdecken das Boot nicht) ---------- */
  const girlande=gruppe(sc,0,0,0), KETTEN=[];
  [ [[SX-1.07,3.5,1.7],[SX-1.07,3.5,4.6]], [[SX-1.07,3.5,4.6],[SX-1.07,3.5,7.5]], [[7.2,3.1,5.9],[10.2,3.1,5.7]], [[10.2,3.1,5.7],[13.2,3.1,6.2]] ].forEach(k2=>{
    k2.forEach(p=>{ walze(girlande,.06,p[1],WK.HOLZ2,p[0],p[1]/2,p[2]); ball(girlande,.11,WK.GOLD,p[0],p[1]+.05,p[2]); });
    const a=k2[0], b=k2[1], punkt=u=>[misch(a[0],b[0],u),misch(a[1],b[1],u)-.45*4*u*(1-u),misch(a[2],b[2],u)];
    for(let i=0;i<8;i++) strich(girlande,punkt(i/8),punkt((i+1)/8),.014,WK.HOLZ3);
    for(let i=0;i<7;i++){ const p=punkt((i+.5)/7), q=punkt((i+.6)/7); KETTEN.push({ p, d:Math.atan2(-(b[2]-a[2]),b[0]-a[0]), n:Math.atan2(q[1]-p[1],Math.hypot(q[0]-p[0],q[2]-p[2])) }); } });
  ohneSchatten(girlande); verschmelze(girlande);
  const dreieck=new THREE.Shape(); dreieck.moveTo(-.17,0); dreieck.lineTo(.17,0); dreieck.lineTo(0,-.4); dreieck.lineTo(-.17,0);
  const fest=menge(sc,new THREE.ShapeGeometry(dreieck),new THREE.MeshLambertMaterial({color:0xffffff,side:THREE.DoubleSide}),KETTEN.length);
  KETTEN.forEach((w,i)=>fest.setColorAt(i,FARBE.set([WK.ROT,WK.GELB,0x3a8ad8,0x4aaa5a,0xf08a30][i%5])));

  /* ---------- Landzungen links und rechts mit Langhäusern, Tannen, Feuerholz ---------- */
  const land=gruppe(sc,0,0,0);
  [-1,1].forEach(v=>{
    [[26,-17,12.5,0x6c9444],[40,-12,16,0x5e8640],[52,-30,22,0x54783e],[30,-31,12,0x5e8640]].forEach((p,i)=>{ const h=.9+i*.07; rohr(land,p[2],p[2]+1.1,h,p[3],v*p[0],h/2-.1,p[1],24); rohr(land,p[2]+1.12,p[2]+1.7,.22,0xcab088,v*p[0],.02,p[1],24); });
    [[34,-33,13,6.5],[56,-34,18,10],[70,-18,16,8]].forEach(p=>ball(land,1,0x4a6a44,v*p[0],.2,p[1],p[2],p[3],p[2]*.6));
  });
  ohneSchatten(land); verschmelze(land);
  const dorf=gruppe(sc,0,0,0);
  const HAEUSER=[[-18.5,-15,4.4,5.4,.5,0x8a7a3a],[-26,-20,5,6,.3,0x6a8a38],[-24,-10.5,3.8,4.6,.8,0xa88a40],[-34,-15,4.6,5.4,.6,0x8a7a3a],
    [19.5,-17,4.4,5.4,-.5,0x6a8a38],[27,-12,4.2,5,-.7,0xa88a40],[29,-22,5,6,-.35,0x8a7a3a],[37,-15,4.6,5.4,-.6,0x6a8a38]];
  HAEUSER.forEach(h=>{ const g=WK.langhaus(dorf,h[0],h[1],h[2],h[3],h[4],h[5]); g.position.y=.85; });
  [[-15.2,-19],[-21,-25],[-30,-25],[-38,-23],[-31,-8],[-41,-10],[-15.6,-10.2],[-45,-18],[-27,-29],[-36,-30],[15.4,-21],[22,-26],[33,-28],[40,-22],[34,-8],[43,-9],[16,-11.5],[47,-17],[26,-30],[38,-31],
   [-50,-26],[-56,-12],[50,-26],[57,-12],[-20,-6.8],[21.5,-6.5],[-28,-5],[29,-5.5]].forEach((p,i)=>WK.tanne(dorf,p[0],p[1],2.6+(i*7%5)*.45,i%3?WK.TANNE:WK.LAUB3).position.y=.7);
  /* kleine Boote am Dorfufer */
  [[-11.4,-12,1.1],[11.8,-13,-1.2]].forEach(b=>WK.boot(dorf,b[0],.12,b[1],b[2],{ l:4, b:1.3 }));
  ohneSchatten(dorf); verschmelze(dorf);
  [[-18,-12],[-25.4,-16.5],[19,-14],[28,-9.2]].forEach(p=>schein(sc,'rgba(255,200,110,.4)',p[0],2.2,p[1],3));
  const rauch=menge(sc,new THREE.SphereGeometry(1,8,6),basis(0xf0dce4,{transparent:true,opacity:.45,depthWrite:false}),20);
  const RAUCH=[[-18.5,5,-15],[-26,5.6,-20],[19.5,5,-17],[29,5.6,-22]];

  /* ---------- Berge mit Schneekappen, in der Mitte niedrig (dort geht die Sonne auf) ---------- */
  const berge=gruppe(sc,0,0,0);
  const berg=(x,z,r,h,c,schnee)=>{ rohr(berge,0,r,h,c,x,h/2-.3,z,7); if(schnee) rohr(berge,0,r*.36,h*.36,0xfff0ee,x,h*.82-.24,z,7); };
  [[-74,-52,17,17],[-54,-58,16,21],[-37,-50,12,14],[-23,-60,14,17],[-8,-62,12,10.5],[4,-64,9,5.5],[14,-66,10,4.5],[24,-63,10,7],[35,-56,13,14],[50,-60,16,20],[69,-50,17,16],[90,-45,18,14],[-92,-40,18,13]]
    .forEach((b,i)=>berg(b[0],b[1],b[2],b[3],i%2?0x6a5c94:0x7a6aa0,b[3]>9));
  [[-46,-43,11,7.5],[-30,-45,9,6],[-15,-50,9,4.5],[31,-45,9,5.5],[45,-43,12,8.5],[62,-37,11,7],[-63,-36,11,7]].forEach(b=>berg(b[0],b[1],b[2],b[3],0x4e5478,false));
  ohneSchatten(berge); verschmelze(berge);

  /* ---------- Sonne, Strahlenschein, Wolken (richten sich nach der Kamera) ---------- */
  const sonne=new THREE.Mesh(new THREE.CircleGeometry(1,36),basis(0xfff2a8,{fog:false})); sc.add(sonne);
  const hof=schein(sc,'rgba(255,220,130,.85)',0,0,0,10); hof.material.fog=false;
  const hof2=schein(sc,'rgba(255,150,110,.45)',0,0,0,20); hof2.material.fog=false;
  const WOLKEN=[[-.72,.78,.2],[-.2,.9,.14],[.62,.86,.18],[.9,.66,.12],[-.48,.62,.1]];
  const wolken=menge(sc,GEO.sph,basis(0xffffff,{fog:false,transparent:true,opacity:.75,depthWrite:false}),WOLKEN.length*5);
  WOLKEN.forEach((w,i)=>{ for(let j=0;j<5;j++) wolken.setColorAt(i*5+j,FARBE.set([0xffc8c8,0xf8b0c0,0xffdcc0][(i+j)%3])); });
  /* Glitzerbahn der Sonne auf dem Wasser */
  const NG=90, glitzer=menge(sc,GEO.box,basis(0xffffff,{transparent:true,opacity:.9,depthWrite:false}),NG), gd=[];
  for(let i=0;i<NG;i++){ gd.push({ u:Math.pow((i+.5)/NG,1.6), s:zufall()-.5, p:zufall()*7, v:2+zufall()*4 }); glitzer.setColorAt(i,FARBE.set([0xfff0a0,0xffd070,0xffffff,0xffb080][i%4])); }

  /* ---------- Drachenboot ---------- */
  const L=10.5, B=3.1, DECK=B*.34*.28+.04;
  const schiff=gruppe(sc,0,0,0); schiff.userData.lebendig=true;
  const rumpf=WK.boot(schiff,0,0,0,0,{ l:L, b:B, drache:true, segel:false, schilde:5 });
  ohneSchatten(rumpf); verschmelze(rumpf);
  /* Bugpodest für die Spielfigur (über der Bordkante) und Steuerstand am Heck */
  const PX=3.35, PY=1.56;
  const holz=gruppe(schiff,0,0,0);
  box(holz,1.55,.14,1.5,WK.HELLHOLZ,PX,PY-.07,.15); box(holz,1.6,.1,.1,WK.HOLZ2,PX,PY-.08,.92);
  [-1,1].forEach(a=>[-.5,.7].forEach(z=>walze(holz,.08,PY-DECK,WK.HOLZ2,PX+a*.62,(PY+DECK)/2-.05,z)));
  box(holz,1.1,.35,1.2,WK.HOLZ,-3.9,DECK+.17,0);
  /* Ladung */
  [[2.25,-.45]].forEach(p=>{ walze(holz,.32,.65,WK.HOLZ,p[0],DECK+.32,p[1]); walze(holz,.345,.07,WK.EISEN,p[0],DECK+.5,p[1]); });
  box(holz,.7,.5,.6,WK.HOLZ2,2.2,DECK+.25,.45); box(holz,.74,.08,.64,WK.GOLD,2.2,DECK+.4,.45);
  /* Mast und Rah */
  const MX=-1.2;
  walze(holz,.11,6.3,WK.HOLZ2,MX,3.15,0); ball(holz,.17,WK.GOLD,MX,6.38,0);
  ohneSchatten(holz); verschmelze(holz);
  /* gestreiftes Segel, schräg gestellt, damit man die Fläche sieht; leicht gebläht */
  const segel=gruppe(schiff,MX,0,0); segel.rotation.y=-.95;
  const tuch=gruppe(segel,0,0,0);
  const SB=4.3, SU=2.75, SO=5.75, NB=9, NH=4;
  for(let i=0;i<NB;i++){ const u=(i+.5)/NB; for(let j=0;j<NH;j++){ const v=(j+.5)/NH, bauch=Math.sin(u*Math.PI)*Math.sin(.25+v*2.4)*.55;
    box(tuch,.09,(SO-SU)/NH+.06,SB/NB+.015,i%2?WK.CREME:WK.ROT,.14+bauch,SU+v*(SO-SU),-SB/2+u*SB); } }
  [SU-.04,SO+.05].forEach(y=>walze(tuch,.08,SB+.35,WK.HOLZ2,.14,y,0).rotation.x=Math.PI/2);
  ohneSchatten(tuch); verschmelze(tuch);
  const seile=gruppe(schiff,0,0,0);
  strich(seile,[MX,6.25,0],[L*.45,1.9,0],.018,WK.HOLZ3); strich(seile,[MX,6.25,0],[-L*.47,2.1,0],.018,WK.HOLZ3);
  ohneSchatten(seile); verschmelze(seile);
  const wimpelForm=new THREE.Shape(); wimpelForm.moveTo(0,0); wimpelForm.lineTo(-1.15,-.2); wimpelForm.lineTo(0,-.45); wimpelForm.lineTo(0,0);
  const wimpel=new THREE.Mesh(new THREE.ShapeGeometry(wimpelForm),new THREE.MeshLambertMaterial({color:0xffc828,side:THREE.DoubleSide})); wimpel.position.set(MX-.08,6.3,0); schiff.add(wimpel);

  /* Menschen: feste Teile noch einmal zusammenfassen (weniger Zeichenaufrufe) */
  const knapp=f=>{ const fest=gruppe(f.rumpf,0,0,0); f.rumpf.children.slice().forEach(c=>{ if(c!==fest && c!==f.kopf && c!==f.armL && c!==f.armR) fest.add(c); }); verschmelze(fest); verschmelze(f.kopf); ohneSchatten(f.g); return f; };

  /* ---------- Rudernde (je Ruder eine sitzende Person auf ihrer Bank), Steuermann ---------- */
  const LI=.8, RA=2.4; /* Holm innen (bis zu den Händen) und außen */
  const bordbreite=x=>B/2*Math.pow(Math.max(0,1-Math.pow(x/(L/2),2)),.55);
  const bordhoehe=x=>B*.34+Math.pow(Math.abs(x/(L/2)),3)*B*.42;
  const bank=gruppe(schiff,0,0,0);
  /* [Sitzplatz x, Seite (1 = zur Kamera), Aussehen] ; versetzt, damit man alle sechs sieht */
  const RUDERNDE=[
    [-2.5,1,{ farbe:0x3a8a4a, bart:0xc8742a, kappe:0x7a4a26 }],
    [-.75,1,{ farbe:WK.ROT, zoepfe:true, haar:0xd8a840 }],
    [1.0,1,{ farbe:WK.BLAU, bart:0x6a3418, haar:0x6a3418 }],
    [-1.95,-1,{ farbe:0xe07a28, haar:0x20140e }],
    [-.2,-1,{ farbe:0x7a4a9e, zoepfe:true, haar:0x6a3418 }],
    [1.5,-1,{ farbe:0x2a9a9a, haar:0xb8601c, kappe:0x8a2a20 }]
  ].map(e=>{
    const x=e[0], s=e[1], aus=e[2], px=x-.5, pz=bordbreite(px)+.03, py=bordhoehe(px)+.12, hy=py-.12, z=s*(pz-.66);
    /* Bank mit Stützen, Dolle auf der Bordwand */
    const innen=Math.abs(z)-.42, aussen=bordbreite(x)*.9;
    box(bank,.4,.1,aussen-innen,WK.HOLZ2,x+.04,hy-.17,s*(innen+aussen)/2);
    [innen+.08,aussen-.1].forEach(w=>box(bank,.12,hy-.22-DECK,.1,WK.HOLZ3,x+.04,(hy-.22+DECK)/2,s*w));
    walze(bank,.04,.28,WK.HOLZ3,px-.09,py-.07,s*pz); walze(bank,.04,.28,WK.HOLZ3,px+.09,py-.07,s*pz);
    /* Beine: Oberschenkel nach vorn (zum Heck), Unterschenkel hinunter, Füße auf dem Deck */
    [-1,1].forEach(v=>{ const bz=z+v*.15;
      strich(bank,[x,hy-.02,bz],[x-.48,hy+.02,bz],.11,WK.HOLZ2); ball(bank,.115,WK.HOLZ2,x-.48,hy+.02,bz);
      strich(bank,[x-.48,hy+.02,bz],[x-.62,DECK+.1,bz],.09,WK.HOLZ2); ball(bank,.12,WK.HOLZ3,x-.68,DECK+.08,bz,1.5,.7,1); });
    /* Oberkörper dreht sich um die Hüfte */
    const leib=gruppe(schiff,x,hy,z), l2=gruppe(leib,0,0,0);
    ball(l2,.22,aus.farbe,0,.02,0,1,.8,1.1); rohr(l2,.2,.24,.54,aus.farbe,0,.29,0,12); ball(l2,.22,aus.farbe,0,.53,0,.95,.7,1.25); walze(l2,.245,.09,WK.HOLZ3,0,.1,0);
    ohneSchatten(l2); verschmelze(l2);
    /* Kopf (mit Haar, Bart, Mütze) von den Dorfleuten übernommen */
    const f=WK.wikinger(null,new THREE.Group(),0,0,0,Object.assign({ ruhig:true },aus)), kopf=f.kopf;
    schiff.add(kopf); kopf.scale.setScalar(.85); verschmelze(kopf); ohneSchatten(kopf);
    return { x, s, z, px, py, pz, hy, leib, kopf, farbe:aus.farbe, runter:Math.asin(Math.min(.9,(py+.02)/(RA-.05))) };
  });
  ohneSchatten(bank); verschmelze(bank);
  const NR=RUDERNDE.length, stiele=menge(schiff,GEO.cyl,mat(WK.HELLHOLZ),NR), blaetter=menge(schiff,GEO.box,mat(WK.HOLZ),NR);
  const aermel=menge(schiff,GEO.cyl,new THREE.MeshLambertMaterial({color:0xffffff}),NR*4), haende=menge(schiff,GEO.sph,mat(WK.HAUT),NR*2);
  RUDERNDE.forEach((e,i)=>{ for(let j=0;j<4;j++) aermel.setColorAt(i*4+j,FARBE.set(e.farbe)); });
  const hoch=V(0,1,0), ra=V(0,0,0), richt=V(0,0,0);
  const glied=(n,a,b,r)=>{ richt.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]); const l=richt.length(); richt.normalize();
    o.position.set((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2); o.quaternion.setFromUnitVectors(hoch,richt); o.scale.set(r,l,r); o.updateMatrix(); aermel.setMatrixAt(n,o.matrix); };
  /* Steuermann steht auf dem Kasten, die linke Hand liegt auf dem Griff des Steuerruders */
  const SY2=DECK+.345, SG=.92, SD=.5;
  const steuer=knapp(WK.wikinger(null,schiff,-4.0,.15,SD,{ gr:SG, farbe:0x2e6a8a, bart:0xf0ece4, haar:0xf0ece4, kappe:0x8a2a20, ruhig:true })); steuer.g.position.y=SY2;
  const schulter=[-4.0-.3*SG*Math.cos(SD), SY2+1.4*SG, .15+.3*SG*Math.sin(SD)];
  const zum=V(-.12,-.42,.32).normalize(), arm=Math.hypot(.16,.6,.02);
  const griff=[schulter[0]+zum.x*arm*SG, schulter[1]+zum.y*arm*SG, schulter[2]+zum.z*arm*SG];
  steuer.armL.quaternion.setFromUnitVectors(V(-.16,-.6,.02).normalize(),V(zum.x*Math.cos(SD)-zum.z*Math.sin(SD),zum.y,zum.x*Math.sin(SD)+zum.z*Math.cos(SD)));
  const pinne=gruppe(schiff,0,0,0);
  strich(pinne,griff,[-5.15,-.1,1.35],.055,WK.HOLZ2); box(pinne,.34,.7,.09,WK.HOLZ,-5.12,.05,1.33).rotation.z=-.5;
  ohneSchatten(pinne); verschmelze(pinne);

  /* ---------- Spielfigur am Bug ---------- */
  const u=figur.userData, FS=1.55;
  figur.position.set(PX,PY,.3); figur.scale.set(FS,FS,FS); schiff.add(figur);

  /* ---------- Kielwasser, Bugwelle ---------- */
  const NKI=110, kiel=menge(sc,GEO.sph,basis(0xf4f8ff,{transparent:true,opacity:.7,depthWrite:false}),NKI), kd=[];
  for(let i=0;i<NKI;i++) kd.push({ u:i/NKI, s:i%2?1:-1, q:zufall(), p:zufall()*7 });

  /* ---------- Kinder des Dorfes und die Dorfälteste winken ---------- */
  const winker=[];
  const KINDER=[
    /* x, y, z, Drehung, Größe, Aussehen */
    [-10.1,SY,2.5,1.25,.86,{ farbe:0x3a7ab0, haar:0xe8c050 }],
    [-9.3,SY,4.4,1.05,.82,{ farbe:WK.ROT, rock:true, zoepfe:true, haar:0x3a2410, haut:0xa86a44 }],
    [-7.4,.1,6.7,.95,.84,{ farbe:0x40a060, haar:0x8a4a20 }],
    [-5.6,.1,7.3,.7,.76,{ farbe:0xe8b030, rock:true, zoepfe:true, haar:0xb8601c }],
    [4.4,.1,7.3,-.65,.8,{ farbe:0xe8702a, haar:0xd8a040 }],
    [6.2,.1,6.8,-.85,.74,{ farbe:0x8a5ac8, rock:true, zoepfe:true, haar:0x20140e, haut:0xa86a44 }],
    [7.9,.1,7.2,-1.0,.86,{ farbe:0x2a9a9a, haar:0x6a3418, kappe:0x8a2a20 }],
    [9.5,.1,6.4,-1.15,1.08,{ farbe:0x6a4a8a, rock:true, haar:0xe4e0d8 }]
  ];
  KINDER.forEach((e,i)=>{ const opt=Object.assign({ gr:e[4], ruhig:true },e[5]);
    const f=knapp(WK.wikinger(null,sc,e[0],e[2],e[3],opt)); f.g.position.y=e[1];
    if(i===2||i===5){ const t=gruppe(f.armL,-.16,-.62,.02), tg=gruppe(t,0,0,0); walze(tg,.025,.9,WK.HOLZ2,0,-.35,0); box(tg,.5,.34,.03,i===2?WK.GELB:WK.ROT,-.24,-.62,0); ohneSchatten(tg); verschmelze(tg); }
    fleck(sc,.42*e[4],e[0],e[1]+.03,e[2]);
    winker.push({ f, y:e[1], d:e[3], p:i*1.9, gross:e[4]>1 }); });

  /* ---------- Möwen ---------- */
  [[-8,6.2,-4,2.6,.45,0,1.2],[6.5,7.4,-8,3.2,.35,2,1.3],[-2,8.4,-14,4,.3,4,1.5],[12,5,-3,2,.55,1,1],[-15,8,-12,3,.4,3,1.4],[3,9.6,-20,5,.25,5,1.7]]
    .forEach(m=>ohneSchatten(WK.flugmoewe(k,m[0],m[1],m[2],m[3],m[4],m[5],m[6]).g));
  const sitz=[WK.moewe(sc,SX-1.07,1.25,3.6,.4,{}),WK.moewe(sc,SX+1.07,1.25,5.5,-.7,{})]; sitz.forEach(m=>ohneSchatten(m.g));

  /* ---------- Kamera: so weit weg, dass Boot, Spielfigur und Kinder im Bild sind ---------- */
  const NEIG=.19, CN=Math.cos(NEIG), SN=Math.sin(NEIG), ZIELY=2.5, ZIELZ=0;
  const START=[-2.6,.7], ENDE=[1.1,-2.4], GIER=.24;
  const WICHTIG=[];
  [START,ENDE].forEach(p=>{ [[-L/2-.2,.2,0],[-L/2,2.7,0],[L/2+1.6,3.2,0],[L/2+.6,4.9,0],[MX,6.55,0],[PX,5.05,.3],[PX+1.2,4.2,.3],[0,-.1,3.2]].forEach(q=>WICHTIG.push([p[0]+q[0]*Math.cos(GIER)+q[2]*Math.sin(GIER),q[1],p[1]-q[0]*Math.sin(GIER)+q[2]*Math.cos(GIER)])); });
  KINDER.forEach(e=>{ const rand=e[0]+Math.sign(e[0])*.65; WICHTIG.push([rand,e[1],e[2]+.3],[rand,e[1]+2.4*e[4],e[2]]); });
  const abstand=(a,tn)=>WICHTIG.reduce((m,p)=>{ const Y=p[1]-ZIELY, Z=p[2]-ZIELZ, naeher=Y*SN+Z*CN, h=Math.abs(Y*CN-Z*SN);
    return Math.max(m,(Math.abs(p[0])+.35)/(.96*tn*a)+naeher,h/(.94*tn)+naeher); },14);

  let t0=null, aAlt=0, dAlt=0;
  const schritt=(zeit,dt)=>{
    if(t0===null) t0=zeit; const t=zeit-t0;
    k.anim.forEach(fn=>fn(t,dt||.016));
    /* Kamera */
    const a=kamera.aspect||1.5, tn=Math.tan((a<1.1?30:25)*Math.PI/180);
    if(a!==aAlt){ aAlt=a; dAlt=abstand(a,tn); }
    const d=dAlt, wippen=Math.sin(t*.2)*.25*weich((t-4)/3);
    kamera.position.set(wippen,ZIELY+d*SN,ZIELZ+d*CN); kamera.lookAt(0,ZIELY,ZIELZ);
    const c=kamera.position;
    sc.fog.near=d+15; sc.fog.far=Math.min(116,d+90);
    /* Weltpunkt zu einem Bildplatz (x,y von -1 bis 1) in der Entfernung weit */
    const ort=(bx,by,weit)=>{ const h=by*weit*tn; return [c.x+bx*weit*tn*a, c.y-SN*weit+CN*h, c.z-CN*weit-SN*h]; };

    /* Boot fährt hinaus, wird langsamer und wiegt sich */
    const q=Math.max(0,t-.8), fahrt=weich(q/1.5), weg=1-Math.exp(-q*q/(q+1.5)/4.2);
    const sx=misch(START[0],ENDE[0],weg), sz=misch(START[1],ENDE[1],weg);
    schiff.position.set(sx,Math.sin(t*1.5)*.07,sz); schiff.rotation.set(Math.sin(t*1.1)*.012,GIER,Math.sin(t*1.5+1)*.012);
    /* Rudern: Zug zum Heck im Wasser, zurück in der Luft; Hände bleiben am Holm, der Oberkörper geht mit */
    const takt=t*2.4;
    RUDERNDE.forEach((e,i)=>{ const zug=Math.sin(takt)*.3*fahrt, heb=Math.max(0,Math.cos(takt))*.22*fahrt, runter=e.runter-heb, s=e.s;
      ra.set(Math.sin(zug)*Math.cos(runter),-Math.sin(runter),s*Math.cos(zug)*Math.cos(runter));
      const am=w=>[e.px+ra.x*w, e.py+ra.y*w, s*e.pz+ra.z*w];
      const m=am((RA-LI)/2); o.position.set(m[0],m[1],m[2]); o.quaternion.setFromUnitVectors(hoch,ra); o.scale.set(.045,RA+LI,.045); o.updateMatrix(); stiele.setMatrixAt(i,o.matrix);
      const b=am(RA-.05); o.position.set(b[0],b[1],b[2]); o.scale.set(.2,.65,.07); o.updateMatrix(); blaetter.setMatrixAt(i,o.matrix);
      const neig=.2+zug*.8, sn=Math.sin(neig), cn=Math.cos(neig);
      e.leib.rotation.z=neig;
      e.kopf.position.set(e.x-.86*sn,e.hy+.86*cn,e.z); e.kopf.rotation.y=-Math.PI/2+.75+Math.sin(t*.7+i*2)*.25;
      /* zwei Arme: innere Hand am Holmende, äußere ein Stück weiter außen; der Ellbogen knickt nach unten */
      [-LI+.03,-LI+.34].forEach((w,j)=>{ const h=am(w), sch=[e.x-.52*sn, e.hy+.52*cn, e.z+s*(j?.24:-.24)];
        const d=Math.hypot(h[0]-sch[0],h[1]-sch[1],h[2]-sch[2]), knick=Math.sqrt(Math.max(0,.15-d*d/4));
        /* Knickrichtung: nach unten und etwas nach hinten, senkrecht zur Linie Schulter-Hand */
        const ax=(h[0]-sch[0])/d, ay=(h[1]-sch[1])/d, az=(h[2]-sch[2])/d, w0=.35, w1=-1, w2=s*(j?.35:-.35), q=w0*ax+w1*ay+w2*az;
        const kx=w0-q*ax, ky=w1-q*ay, kz=w2-q*az, f=knick/Math.hypot(kx,ky,kz);
        const el=[(sch[0]+h[0])/2+kx*f, (sch[1]+h[1])/2+ky*f, (sch[2]+h[2])/2+kz*f];
        glied(i*4+j*2,sch,el,.08); glied(i*4+j*2+1,el,h,.065);
        setze(haende,i*2+j,h[0],h[1],h[2],.085,.085,.085); }); });
    [stiele,blaetter,aermel,haende].forEach(m=>m.instanceMatrix.needsUpdate=true);
    steuer.armR.rotation.z=2.3+Math.sin(t*5.5)*.4;
    KETTEN.forEach((w,i)=>{ o.position.set(w.p[0],w.p[1],w.p[2]); o.scale.set(1,1,1); o.rotation.set(Math.sin(t*3+i*.9)*.3,w.d,w.n,'YZX'); o.updateMatrix(); fest.setMatrixAt(i,o.matrix); });
    fest.instanceMatrix.needsUpdate=true; o.rotation.order='XYZ';
    tuch.scale.x=1+Math.sin(t*2.1)*.08; wimpel.rotation.y=Math.sin(t*4)*.35;

    /* Spielfigur jubelt, schaut zur Kamera */
    const jubel=weich((t-.6)/.6), zurKamera=Math.atan2(c.x-(sx+PX*Math.cos(GIER)),c.z-(sz-PX*Math.sin(GIER)))-GIER;
    figur.position.set(PX,PY,.3); figur.rotation.y=zurKamera+Math.sin(t*1.1)*.25+.12;
    u.armR.rotation.z=misch(.18,2.5+Math.sin(t*8)*.25,jubel); u.armL.rotation.z=misch(-.18,-2.5-Math.sin(t*8+1.4)*.25,jubel);
    u.koerper.position.y=Math.abs(Math.sin(t*4.4))*.16*jubel; u.koerper.rotation.z=Math.sin(t*2.2)*.04*jubel;

    /* Kinder winken und hüpfen, die Köpfe folgen dem Boot */
    winker.forEach((e,i)=>{ const f=e.f;
      f.g.position.y=e.y+(e.gross?0:Math.abs(Math.sin(t*4.2+e.p))*(i%2?.26:.08));
      f.armR.rotation.z=2.4+Math.sin(t*6.5+e.p)*.45;
      f.armL.rotation.z=(i%3===1||i===2||i===5)?-2.2-Math.sin(t*6+e.p)*.35:-.2;
      f.kopf.rotation.y=Math.sin(t*.9+e.p)*.25; });
    sitz.forEach((m,i)=>{ const s=Math.sin(t*.9+i*3); m.fluegel[0].rotation.x=s>.8?Math.sin(t*14)*.5:0; m.fluegel[1].rotation.x=-m.fluegel[0].rotation.x; });

    /* Kielwasser hinter dem Heck und Welle am Bug */
    const cg=Math.cos(GIER), sg=Math.sin(GIER), kraft=.25+.75*fahrt*(1-.45*weich((t-9)/5));
    kd.forEach((f,i)=>{ const v=(f.u+t*.22)%1; let lx, lz, g;
      if(i<80){ lx=-L/2+.4-v*6.5; lz=f.s*(.25+v*2.5)+(f.q-.5)*.5; g=(.09+v*.2)*(1-v)*1.5*kraft; }
      else { lx=L/2-.1-v*5; lz=f.s*(bordbreite(Math.min(L/2-.2,lx))+.15+v*.7); g=.17*(1-v)*kraft*(.7+.3*Math.sin(t*9+f.p)); }
      setze(kiel,i,sx+lx*cg+lz*sg,.02,sz-lx*sg+lz*cg,g*1.7,g*.3,g,0,GIER,0); });
    kiel.instanceMatrix.needsUpdate=true;

    /* Sonne steigt hinter den Bergen auf */
    const steig=weich(t/10), weit=104, sbx=.3, sby=misch(.42,.64,steig), sp=ort(sbx,sby,weit), sr=weit*tn*.12;
    sonne.position.set(sp[0],sp[1],sp[2]); sonne.scale.set(sr,sr,sr); sonne.lookAt(c.x,c.y,c.z);
    const hp=ort(sbx,sby,weit-3), puls=1+Math.sin(t*1.3)*.05;
    hof.position.set(hp[0],hp[1],hp[2]); hof.scale.set(sr*5*puls,sr*5*puls,1); hof2.position.set(hp[0],hp[1],hp[2]+.5); hof2.scale.set(sr*12,sr*8,1);
    WOLKEN.forEach((w,i)=>{ const x=w[0]+Math.sin(t*.05+i*2)*.05; for(let j=0;j<5;j++){ const p=ort(x+(j-2)*w[2]*.34,w[1]+(j%2)*.025-.01,100+i), g=100*tn*w[2]*(j===2?.5:j%2?.38:.26);
      setze(wolken,i*5+j,p[0],p[1],p[2],g*1.5/Math.max(1,a*.6),g*.34,g*.3); } });
    wolken.instanceMatrix.needsUpdate=true;
    /* Glitzern: senkrecht unter der Sonne von weit hinten bis zum Ufer */
    gd.forEach((f,i)=>{ const z=misch(3.8,-52,f.u), ant=(c.z-z)/(c.z-sp[2]), breit=.7+(1-f.u)*1.9;
      const x=c.x+(sp[0]-c.x)*ant+f.s*breit*2+Math.sin(t*.8+f.p)*.25, hell=Math.max(0,Math.sin(t*f.v+f.p));
      setze(glitzer,i,x,.015,z,(.25+f.u*.9)*(.3+hell),.012,.07+f.u*.14); });
    glitzer.instanceMatrix.needsUpdate=true;
    wd.forEach((w,i)=>setze(wellen,i,w.x+Math.sin(t*.6+w.p)*.45,0,w.z,w.l*(.7+.3*Math.sin(t*1.4+w.p)),.01,.06));
    wellen.instanceMatrix.needsUpdate=true;
    for(let i=0;i<NS;i++){ const x=-30+i*.3, w=Math.sin(t*1.6+x*.7); setze(schaum,i,x,.1,kante(x)-.02+w*.12,.24,.035,.1+.07*(w+1)); }
    schaum.instanceMatrix.needsUpdate=true;
    RAUCH.forEach((r,i)=>{ for(let j=0;j<5;j++){ const v=(t*.16+j/5+i*.17)%1, g=(.18+v*.55)*Math.min(1,(1-v)*2.5)*Math.min(1,v*6);
      setze(rauch,i*5+j,r[0]+v*v*2+Math.sin(t+j)*.1,r[1]+v*3,r[2],g,g,g); } });
    rauch.instanceMatrix.needsUpdate=true;
  };
  schritt(0,.016); t0=null;
  return schritt;
};

