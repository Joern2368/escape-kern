document.body.insertAdjacentHTML('beforeend',"<svg width=\"0\" height=\"0\" style=\"position:absolute\" aria-hidden=\"true\">\n<defs>\n<symbol id=\"sym-zrsanduhr\" viewBox=\"-20 -20 40 40\"><path d=\"M-13 -18H13M-13 18H13\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M-10 -16H10Q10 -4 2 0Q10 4 10 16H-10Q-10 4 -2 0Q-10 -4 -10 -16Z\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\"/><path d=\"M-6 -9H6L0 -2ZM0 4L7 14H-7Z\" fill=\"currentColor\"/></symbol>\n<symbol id=\"sym-zramphore\" viewBox=\"-20 -20 40 40\"><path d=\"M-4 -18H4V-14Q14 -8 13 2Q12 12 4 17H-4Q-12 12 -13 2Q-14 -8 -4 -14Z\" fill=\"currentColor\"/><path d=\"M-5 -15Q-14 -15 -11 -5M5 -15Q14 -15 11 -5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\"/><path d=\"M-11 0H11M-10 6H10\" stroke=\"#fff\" stroke-width=\"2\" opacity=\".6\"/></symbol>\n<symbol id=\"sym-zrfeder\" viewBox=\"-20 -20 40 40\"><path d=\"M16 -19Q-8 -14 -10 8L-4 6Q14 0 16 -19Z\" fill=\"currentColor\"/><path d=\"M-10 8L-17 18\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M14 -16L-7 7\" stroke=\"#fff\" stroke-width=\"1.8\" opacity=\".7\"/></symbol>\n<symbol id=\"sym-zrzahnrad\" viewBox=\"-20 -20 40 40\"><circle r=\"13\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"9\" stroke-dasharray=\"5.1 5.1\"/><circle r=\"10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"5\"/></symbol>\n<symbol id=\"sym-zrbirne\" viewBox=\"-20 -20 40 40\"><path d=\"M-6 8Q-6 2 -10 -2Q-15 -8 -13 -13Q-9 -20 0 -20Q9 -20 13 -13Q15 -8 10 -2Q6 2 6 8Z\" fill=\"currentColor\"/><rect x=\"-6\" y=\"10\" width=\"12\" height=\"4\" rx=\"1\" fill=\"currentColor\"/><rect x=\"-4\" y=\"15\" width=\"8\" height=\"3\" rx=\"1\" fill=\"currentColor\"/><path d=\"M-3 4V-6L0 -9L3 -6V4\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.5\" opacity=\".8\"/></symbol>\n</defs>\n</svg>");
const SZENARIEN={};
(function(){
const N=v=>+v.toFixed(1);
const st=(s,k)=>s?` stroke="${s}" stroke-width="${k}"`:'';
const R=(x,y,w,h,f,s,k)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"${st(s,k)}/>`;
const C=(x,y,r,f,s,k)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"${st(s,k)}/>`;
const E=(x,y,a,b,f,s,k)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}"${st(s,k)}/>`;
const P=(d,f,s,k)=>`<path d="${d}" fill="${f}"${st(s,k)}/>`;
const PE=(d,f,s,k)=>`<path fill-rule="evenodd" d="${d}" fill="${f}"${st(s,k)}/>`;
const L=(d,s,k)=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${k}" stroke-linecap="round"/>`;
const U=(id,x,y,w,c)=>`<use href="#sym-${id}" x="${x}" y="${y}" width="${w}" height="${w}" color="${c}"/>`;
const X=(x,y,t,g,f)=>`<text x="${x}" y="${y}" font-size="${g}" fill="${f}" font-family="Arial,Helvetica,sans-serif" font-weight="bold" text-anchor="middle">${t}</text>`;
const sch=rx=>E(0,4,rx,8,'rgba(0,0,0,.3)');
const gold='#f2c14e',mess='#d8a83a',kupfer='#c87a3a',cyan='#5ae0f0',pink='#f06ac8',lila='#9a7af0',marmor='#f8f6f0',mg='#a8a090',holz='#8a5a2a',dh='#4a2a10',ocker='#a8442a',dbr='#5a3a2a',bunt=['#e8504a','#3a8ad8','#3aa86a',gold,lila,'#f28a1a'];
const defs=(b1,b2,l)=>`<defs>
 <linearGradient id="boden" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${b1}"/><stop offset="1" stop-color="${b2}"/></linearGradient>
 <radialGradient id="licht"><stop offset="0" stop-color="${l}" stop-opacity=".5"/><stop offset="1" stop-color="${l}" stop-opacity="0"/></radialGradient>
 <radialGradient id="vig" cx=".5" cy=".45" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".6"/></radialGradient>
</defs>`;
const lg=(id,a,b,c)=>`<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset=".6" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient>`;
const gitter=(ys,sp,f,c,k)=>{let d='';for(const y of ys)d+=`M0 ${y}H1600`;for(let x=-400;x<2000;x+=sp)d+=`M${800+(x-800)*f} 470L${x} 780`;return L(d,c,k);};
const ZR=(x,y,r,n,f,s)=>{let d='';for(let k=0;k<n*2;k++){const q=k%2?r*.75:r,a=k*Math.PI/n,b=(k+1)*Math.PI/n;d+=(k?'L':'M')+N(x+Math.cos(a)*q)+' '+N(y+Math.sin(a)*q)+'L'+N(x+Math.cos(b)*q)+' '+N(y+Math.sin(b)*q);}return P(d+'Z',f,s,2)+C(x,y,N(r*.3),s);};
const ZK=(x,y,r)=>ZR(N(x-r*.9),N(y-r*.8),N(r*.36),8,mess,'#6a4a1a')+ZR(N(x+r*.92),N(y+r*.72),N(r*.3),7,kupfer,'#5a2a10')+C(x,y,r,'#2a2a6a',gold,N(r*.12))+C(x,y,N(r*.78),'none',cyan,N(r*.08))+C(x,y,N(r*.58),'none',pink,N(r*.07))+C(x,y,N(r*.38),'#fff8c0')+L(`M${x} ${y}V${N(y-r*.3)}M${x} ${y}L${N(x+r*.22)} ${N(y+r*.1)}`,'#2a2a6a',N(r*.06));
function boden(m){let d='';const g='<polygon points="0,470 1600,470 1600,780 0,780" fill="url(#boden)"/>';
if(m==0){for(let k=0;k<26;k++)d+=E((k*137)%1600,490+(k*53)%280,8+k%4*4,4+k%3*2,k%2?'#7a5a3a':'#b8a07a');return g+d+E(800,620,520,90,'rgba(255,220,160,.15)');}
if(m==1){const ys=[470,500,540,590,650,720,780],q=(x,y)=>(800+(x-800)*(.6+.4*(y-470)/310)).toFixed(1);for(let r=0;r<6;r++)for(let c=0;c<17;c++){if((r+c)%2)continue;const a=-400+c*140,b=a+140,y1=ys[r],y2=ys[r+1];d+=`<polygon points="${q(a,y1)},${y1} ${q(b,y1)},${y1} ${q(b,y2)},${y2} ${q(a,y2)},${y2}" fill="rgba(160,150,130,.2)"/>`;}return g+d;}
if(m==2)return g+gitter([500,540,590,650,720],170,.55,'rgba(110,90,60,.35)',3)+E(800,640,360,70,'rgba(160,60,60,.25)');
if(m==3){const ys=[470,490,515,545,580,620,665,715,780];for(let r=0;r<8;r++){d+=`M0 ${ys[r+1]}H1600`;for(let j=0;j<8;j++)d+=`M${(j*230+r*97)%1600} ${ys[r]}V${ys[r+1]}`;}return g+L(d,'rgba(60,30,10,.35)',2);}
return g+gitter([520,580,650,730],160,.5,'rgba(90,224,240,.35)',2)+E(800,640,300,60,'none',lila,6)+E(800,640,220,40,'none',cyan,4);}
const hand=(x,y,c)=>E(x,y+6,11,13,c)+L(`M${x-10} ${y}L${x-18} ${y-12}M${x-5} ${y-6}V${y-24}M${x} ${y-6}V${y-28}M${x+5} ${y-6}V${y-25}M${x+10} ${y-2}V${y-18}`,c,5);
const hoehlenbild=()=>`${P('M-92 -60Q-60 -78 0 -70Q70 -80 94 -50Q104 0 88 54Q40 72 -20 66Q-84 70 -96 40Q-104 -10 -92 -60Z','#d8b08a','#8a6248',4)}${E(-30,-6,30,20,ocker)}${C(-62,-14,14,ocker)}${L('M-72 -6Q-82 14 -74 26M-46 10V34M-36 10V34M-20 10V34M-6 6V30',ocker,6)}${E(44,10,22,11,dbr)}${C(66,0,7,dbr)}${L('M30 18V40M56 18V40M66 -6L60 -26M66 -6L76 -24M60 -26L54 -32M76 -24L82 -30',dbr,4)}${C(50,-42,12,'#e8a030')}`;
const handwand=()=>`${P('M-86 -56Q0 -76 88 -54Q100 0 84 58Q0 74 -84 58Q-100 0 -86 -56Z','#c8986e','#8a6248',4)}${hand(-48,-8,ocker)}${hand(-6,22,'#f4ecd8')}${hand(40,-14,dbr)}${hand(56,34,ocker)}${C(-50,40,6,dbr)}${C(-30,46,4,dbr)}`;
const fellrahmen=()=>`${L('M-80 -70H80M-80 70H80M-70 -80V80M70 -80V80','#6a4a2a',8)}${P('M-62 -60Q0 -50 62 -60Q54 0 62 60Q0 50 -62 60Q-54 0 -62 -60Z','#e8c898','#8a6a4a',2)}${L('M-62 -60L-70 -70M62 -60L70 -70M-62 60L-70 70M62 60L70 70','#8a6a4a',2)}${C(-26,-18,14,'#c8502a')}${P('M30 -34A16 16 0 1 0 30 -2A12 12 0 1 1 30 -34Z',dbr)}${L('M-40 26H40M-30 40H30','#8a5a3a',4)}`;
const fellzelt=()=>`${sch(110)}${P('M-110 0L0 -200L110 0Z','#a8784a','#5a3a1a',4)}${P('M-30 0L0 -110L30 0Z','#3a2a1a')}${L('M-20 -222L10 -190M20 -222L-10 -190','#6a4a2a',6)}${[[-60,-40],[40,-60],[-20,-130],[70,-20],[-80,-14]].map(([x,y])=>E(x,y,10,6,'#7a5230')).join('')}`;
const steintisch=()=>`${sch(120)}${R(-90,-44,40,44,'#8a847a','#5a564e',3)}${R(50,-44,40,44,'#8a847a','#5a564e',3)}${P('M-120 -60Q-110 -90 -40 -94Q60 -98 116 -80Q130 -50 110 -40Q0 -30 -110 -40Z','#9a9488','#5a564e',4)}${P('M-80 -94Q-70 -130 -56 -94Z','#c8b89a','#6a5a40',2)}${P('M-30 -96Q-24 -112 4 -110Q20 -104 10 -96Z','#a8a090','#5a564e',2)}${L('M30 -100L74 -110','#f4ecd8',4)}${C(76,-110,3,'#f4ecd8')}${E(96,-102,18,8,holz,dh,2)}${C(90,-108,4,'#a83a5a')}${C(100,-108,4,'#5a3a8a')}`;
const steinkreis=()=>`${E(0,-6,90,22,'#6a5a48')}${C(0,-60,64,'url(#licht)')}${R(-22,-80,44,60,'#ffd070','#8a5a2a',4)}${P('M-28 -80L0 -104L28 -80Z',holz)}${L('M-12 -64V-30M12 -64V-30',holz,3)}${[...Array(9)].map((_,k)=>{const a=k*Math.PI/4.5;return E(N(Math.cos(a)*80),N(-6+Math.sin(a)*18),16,10,'#a8a090','#5a564e',2);}).join('')}`;
const knochenhuette=()=>`${sch(110)}${P('M-100 0Q-100 -150 0 -150Q100 -150 100 0Z','#8a6a4a','#4a3220',4)}${L('M-90 -10Q-100 -130 -20 -160M90 -10Q100 -130 20 -160M-50 0Q-60 -100 0 -140M50 0Q60 -100 0 -140','#f4ecd8',9)}${P('M-26 0V-50Q0 -76 26 -50V0Z','#3a2a1a')}`;
const beerenkorb=()=>`${sch(60)}${[[-30,-66,'#a83a5a'],[-12,-70,'#5a3a8a'],[8,-66,'#a83a5a'],[26,-70,holz],[40,-64,'#5a3a8a'],[-2,-80,holz]].map(([x,y,c])=>C(x,y,8,c)).join('')}${P('M-56 -60H56L44 0H-44Z','#c8a060','#6a4a1a',3)}${L('M-52 -40H52M-48 -20H48M-30 -60L-24 0M0 -60V0M30 -60L24 0','#8a6a2a',2)}`;
const amph=(x,s,c)=>`<g transform="translate(${x} -10) scale(${s})">${P('M-10 -90H10V-80Q34 -66 32 -36Q30 -10 10 0H-10Q-30 -10 -32 -36Q-34 -66 -10 -80Z',c,'#5a2a10',2)}${L('M-12 -84Q-26 -84 -24 -66M12 -84Q26 -84 24 -66','#5a2a10',4)}${L('M-30 -44H30M-28 -28H28','#2a1a10',4)}${R(-14,-96,28,8,c,'#5a2a10',2)}</g>`;
const tafelGr=()=>`${R(-90,-64,180,128,marmor,mg,4)}${R(-90,-64,180,14,'#5a8ad8')}${X(0,-6,'Α Β Γ Δ','30','#2a4a8a')}${X(0,40,'Ε Ζ Η Θ','30','#2a4a8a')}`;
const mosaik=()=>`${R(-80,-64,160,128,'#e8f4fc','#d8743a',6)}${[...Array(7)].map((_,k)=>L(`M-70 ${-42+k*14}H70`,'rgba(42,138,216,.2)',6)).join('')}${P('M-50 20Q-20 -40 40 -20Q60 -14 66 -4L50 -2Q20 -10 0 10Q-20 30 -50 20Z','#2a6ab8','#1a3a6a',2)}${P('M-50 20L-68 6L-62 30Z','#2a6ab8')}${P('M10 -30L20 -50L26 -24Z','#2a6ab8')}${C(42,-12,3,'#fff')}${L('M-70 50Q-50 40 -30 50T10 50T50 50','#2a8ad8',5)}`;
const olymptafel=()=>`${R(-90,-64,180,128,'#fffdf6',mg,4)}${R(-90,-64,180,14,'#d8743a')}${[...Array(6)].map((_,k)=>E(-40+k*3,-30+k*13,10,5,'#7a9a3a')+E(40-k*3,-30+k*13,10,5,'#7a9a3a')).join('')}${C(0,-26,7,'#2a2a2a')}${L('M0 -18L-4 6M-4 6L-16 26M-4 6L10 24M-2 -12L-16 -2M-2 -12L14 -16','#2a2a2a',5)}`;
const amphoren=()=>`${sch(110)}${R(-110,-10,220,10,'#c8c0b0','#7a7468',2)}${amph(-62,1,'#d8743a')}${amph(0,1.2,'#e8904a')}${amph(64,.9,'#c8602a')}`;
const olive=()=>`${sch(80)}${P('M-16 0Q-6 -60 -24 -110L-10 -114Q4 -70 10 -120L22 -116Q14 -60 16 0Z','#7a5a3a','#4a3220',3)}${[[-60,-150],[0,-180],[60,-150],[-30,-120],[40,-115],[0,-140],[-80,-118],[80,-120]].map(([x,y])=>E(x,y,40,24,'#8aa05a','#5a7030',2)).join('')}${[[-50,-140],[20,-170],[56,-130],[-10,-118]].map(([x,y])=>C(x,y,5,'#3a3a5a')).join('')}`;
const zielband=()=>`${sch(120)}${L('M-110 0V-150M110 0V-150',marmor,10)}${C(-110,-154,8,gold)}${C(110,-154,8,gold)}${P('M-110 -110Q0 -96 110 -110V-96Q0 -82 -110 -96Z','#e8504a')}${X(0,-56,'ZIEL','26','#2a4a8a')}${L('M-130 0H130',marmor,4)}`;
const podest=()=>`${sch(110)}${R(-40,-100,80,100,marmor,mg,3)}${R(-110,-66,70,66,'#e8e4da',mg,3)}${R(40,-46,70,46,'#e8e4da',mg,3)}${X(0,-60,'1','30',mess)}${X(-75,-30,'2','26','#8a96a0')}${X(75,-16,'3','24','#b8743a')}${E(0,-110,24,8,'none','#7a9a3a',6)}`;
const brunnen=()=>`${sch(80)}${P('M-80 -50H80L64 0H-64Z','#f4f0e6',mg,3)}${E(0,-50,80,12,'#7ac8f0',mg,3)}${R(-10,-110,20,60,'#f4f0e6',mg,2)}${E(0,-112,30,8,'#f4f0e6',mg,2)}${L('M0 -116Q-30 -130 -40 -56M0 -116Q30 -130 40 -56','#9ad8f8',4)}`;
const fensterGarten=()=>`${P('M-70 80V-30Q-70 -90 0 -90Q70 -90 70 -30V80Z','#e8d8b8','#9a8060',6)}${P('M-56 70V-26Q-56 -76 0 -76Q56 -76 56 -26V70Z','#bfe8fa')}${R(-56,20,112,50,'#7ac06a')}${[-40,-20,0,20,40].map((x,k)=>L(`M${x} 70V${30-k%2*14}`,'#3a8a3a',4)+C(x,26-k%2*14,7,[gold,'#c87ae0','#fff','#f28a6a',gold][k])).join('')}${L('M0 -76V70M-56 0H56','#9a8060',5)}`;
const pergament=()=>`${R(-74,-70,148,140,'#f8ecc8','#b8986a',3)}${E(-74,0,8,70,'#e8d8a8','#b8986a',2)}${E(74,0,8,70,'#e8d8a8','#b8986a',2)}${R(-56,-54,46,46,'#c83a3a',mess,3)}${X(-33,-18,'A','36','#f2d060')}${L('M0 -46H56M0 -30H56M-56 0H56M-56 16H56M-56 32H40M-56 48H50','#6a5a40',3)}`;
const roemtafel=()=>`${R(-88,-62,176,124,'#4a3a2a',holz,6)}${X(0,-12,'I · V · X','30','#f8ecc8')}${X(0,36,'L · C · M','30','#f2d060')}`;
const schreibpult=()=>`${sch(80)}${L('M-50 0L-40 -90M50 0L40 -90','#6a4020',8)}${P('M-70 -90L70 -120L76 -100L-64 -70Z','#9a6a3a',dh,3)}${P('M-50 -90L40 -108L44 -96L-46 -78Z','#f8ecc8')}${R(50,-136,18,16,'#2a2a4a')}${P('M58 -140Q40 -190 22 -210Q46 -186 62 -142Z','#fff','#8a8a9a',2)}`;
const lesepult=()=>`${sch(70)}${R(-10,-140,20,140,'#6a4020')}${R(-50,-8,100,8,dh)}${P('M-80 -150L0 -170L80 -150V-130L0 -150L-80 -130Z','#7a4a20')}${P('M-76 -154Q-40 -176 -2 -164V-148Q-40 -158 -76 -138Z','#fffaf0','#b8986a',2)}${P('M76 -154Q40 -176 2 -164V-148Q40 -158 76 -138Z','#fffaf0','#b8986a',2)}${L('M-64 -152L-14 -162M-64 -146L-14 -156M14 -162L64 -152M14 -156L64 -146','#8a7a5a',1.5)}`;
const truhe=()=>`${sch(90)}${P('M-80 -70L-90 -140H90L80 -70Z','#6a3a18',dh,3)}${[-50,-20,10,40].map((x,k)=>R(x-6,-104+k%2*8,24,40,'#f8ecc8','#b8986a',2)+R(x,-104+k%2*8,12,4,'#c83a3a')).join('')}${R(-80,-70,160,70,holz,dh,4)}${L('M-80 -40H80M-50 -70V0M50 -70V0',mess,4)}`;
const farbregal=()=>`${sch(80)}${R(-80,-150,160,150,'#9a6a3a',dh,4)}${R(-80,-78,160,8,dh)}${['#c83a3a','#2a6ad8','#3aa86a',gold].map((c,k)=>R(-68+k*36,-108,24,30,c,dh,2)+R(-68+k*36,-36,24,30,bunt[(k+4)%6],dh,2)).join('')}${L('M-46 -108L-38 -136M34 -36L40 -62','#c8a060',3)}`;
const ledlaterne=()=>`${sch(50)}${L('M-36 0L-28 -60M36 0L28 -60','#6a4020',7)}${R(-40,-68,80,12,holz,dh,2)}${C(0,-110,56,'url(#licht)')}${R(-20,-130,40,60,'#fff2b0','#5a4a3a',4)}${P('M-26 -130L0 -150L26 -130Z','#5a4a3a')}${C(0,-158,6,'none','#5a4a3a',3)}${C(0,-100,8,'#fff')}`;
const bauplan=()=>`${R(-90,-64,180,128,'#2a5a9a','#d8e8f8',3)}${L('M-80 -40H80M-80 0H80M-80 40H80M-40 -60V60M0 -60V60M40 -60V60','rgba(255,255,255,.15)',1.5)}${E(0,0,50,16,'none','#fff',3)}${L('M-70 -24H70M-20 -24V-12M20 -24V-12M-10 16L-24 40M10 16L24 40','#fff',3)}${C(-24,44,6,'none','#fff',2)}${C(24,44,6,'none','#fff',2)}${C(-84,-58,5,'#e8504a')}${C(84,-58,5,'#e8504a')}`;
const pendeluhr=()=>`${P('M-46 -80L0 -104L46 -80Z','#6a4020')}${R(-40,-80,80,170,holz,dh,4)}${C(0,-40,30,'#fffaf0',mess,5)}${L('M0 -40V-60M0 -40L14 -32','#2a2a2a',3)}${R(-28,0,56,80,'#5a3a1a')}${L('M0 0V60',mess,3)}${C(0,64,12,mess,'#8a6a1a',2)}`;
const erftafel=()=>`${R(-90,-64,180,128,'#f4e8d0',holz,5)}${R(-90,-64,180,16,kupfer)}${U('zrbirne',-76,-40,44,mess)}${U('zrzahnrad',-22,-40,44,'#6a4a2a')}${U('zrfeder',32,-40,44,'#2a5a9a')}${L('M-70 30H70M-70 46H50','#8a6a4a',4)}`;
const werkbank=()=>`${sch(120)}${R(-120,-90,240,16,'#a8743a','#5a3a1a',3)}${L('M-108 -74V0M108 -74V0','#5a3a1a',8)}${R(-100,-40,200,8,'#7a4a20')}${ZR(-60,-108,18,8,mess,'#6a4a1a')}${ZR(-26,-102,12,7,kupfer,'#6a3a1a')}${L('M10 -96L60 -106',mess,6)}${L('M60 -106L84 -110','#3a3a3a',4)}${P('M90 -90V-118H108V-90Z','#3aa8a0','#1a5a5a',2)}${L('M108 -112L124 -124','#1a5a5a',3)}`;
const dampf=()=>`${sch(100)}${R(-100,-20,200,20,'#6a4a2a','#3a2a10',3)}${R(-80,-90,110,70,kupfer,'#6a3a1a',3)}${E(-80,-55,10,35,'#d8904a','#6a3a1a',3)}${R(-60,-140,24,50,'#5a5a5a','#2a2a2a',2)}${C(-48,-156,12,'#fff')}${C(-36,-176,16,'#fff')}${C(-20,-202,20,'rgba(255,255,255,.8)')}${C(60,-60,40,'none','#5a5a5a',6)}${L('M60 -60L32 -32M60 -60L88 -88M60 -60V-100M60 -60V-20M20 -60H100','#5a5a5a',3)}${L('M30 -60H60',mess,5)}`;
const presse=()=>`${sch(90)}${L('M-60 0V-170M60 0V-170','#6a4020',12)}${R(-70,-180,140,20,'#7a4a20','#3a2a10',2)}${L('M0 -160V-110','#5a5a5a',8)}${L('M-50 -140H50','#5a5a5a',5)}${C(-50,-140,6,mess)}${C(50,-140,6,mess)}${R(-44,-110,88,14,'#5a5a5a')}${R(-70,-70,140,16,'#a8743a','#3a2a10',2)}${R(-40,-90,80,20,'#fffaf0',mg,2)}${X(0,-75,'ABC','14','#2a2a2a')}`;
const birnenkiste=()=>`${sch(70)}${[-36,0,36].map((x,k)=>C(x,-90-k%2*10,28,'url(#licht)')+C(x,-90-k%2*10,16,'#fff2a0','#c8a040',2)+R(x-7,-76-k%2*10,14,14,'#8a8a8a')).join('')}${R(-64,-64,128,64,'#c8904a','#5a3a1a',3)}${L('M-64 -32H64M-30 -64V0M30 -64V0',holz,3)}`;
const globus=()=>`${sch(50)}${R(-30,-10,60,10,'#6a4020')}${L('M0 -10V-44','#6a4020',6)}${P('M-50 -130A56 56 0 0 0 40 -60','none',mess,5)}${C(0,-100,44,'#5ab0e8','#2a5a8a',3)}${P('M-24 -126Q-6 -136 6 -120Q-4 -104 -20 -110Z','#6ab05a')}${P('M8 -96Q30 -100 28 -76Q10 -70 6 -84Z','#6ab05a')}`;
const robo=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})">${L('M-14 0V-30M14 0V-30','#8a96b0',8)}${R(-30,-90,60,60,'#e8eef8','#6a7aa0',3)}${C(0,-60,10,cyan)}${R(-24,-136,48,40,'#e8eef8','#6a7aa0',3)}${C(-10,-118,6,cyan)}${C(10,-118,6,cyan)}${L('M-8 -106Q0 -100 8 -106','#6a7aa0',2)}${L('M0 -136V-150','#6a7aa0',3)}${C(0,-154,5,pink)}${L('M-30 -80L-48 -50','#8a96b0',7)}<g class="zrwk" style="transform-origin:30px -80px">${L('M30 -80L50 -112','#8a96b0',7)}</g></g>`;
const holo=()=>`${R(-92,-66,184,132,'rgba(90,224,240,.25)',cyan,4)}${L('M-70 40H70',cyan,2)}${[[-60,30],[-30,50],[0,20],[30,60],[60,40]].map(([x,h])=>R(x-10,40-h,20,h,'rgba(154,122,240,.7)')).join('')}${C(50,-34,20,'none',pink,3)}${E(50,-34,20,8,'none',pink,2)}${X(-36,-28,'2026','20','#2a6a8a')}`;
const grosseUhr=()=>`${C(0,0,62,'#fff',lila,10)}${C(0,0,50,'none',cyan,3)}${[...Array(12)].map((_,k)=>{const a=k*Math.PI/6;return C(N(Math.sin(a)*40),N(Math.cos(a)*40),k%3?2.5:5,'#3a3a6a');}).join('')}${L('M0 0V-30M0 0L22 8','#3a3a6a',5)}${C(0,0,5,pink)}`;
const zeitstrahl=()=>`${R(-90,-60,180,120,'#fff',lila,4)}${L('M-76 10H70','#3a3a6a',5)}${P('M70 0L86 10L70 20Z','#3a3a6a')}${[['#b8743a',-64],['#3a8ad8',-30],[holz,4],[mess,38],[cyan,66]].map(([c,x],k)=>L(`M${x} ${k%2?24:-4}V${k%2?44:-30}`,c,4)+C(x,10,9,c,'#fff',2)).join('')}`;
const steuerpult=()=>`${sch(120)}${L('M96 -84L110 -126','#6a7aa0',6)}${C(110,-130,9,pink)}${P('M-110 0V-80L-80 -120H80L110 -80V0Z','#e8eef8','#6a7aa0',4)}${R(-70,-112,80,30,'#1a2a4a')}${X(-30,-90,'1850','20',cyan)}${[[30,'#e8504a'],[54,gold],[78,'#3aa86a']].map(([x,c])=>C(x,-98,8,c)).join('')}${R(-90,-60,180,10,lila)}${[...Array(6)].map((_,k)=>R(-80+k*28,-40,18,12,[cyan,pink,gold][k%3])).join('')}`;
const roboter=()=>`${sch(60)}${robo(0,0,1.3)}`;
const sessel=()=>`${sch(80)}${R(-10,-30,20,30,'#8a96b0')}${R(-50,-8,100,8,'#6a7aa0')}${P('M-70 -40Q-80 -150 0 -160Q80 -150 70 -40Z',lila,'#5a4aa0',4)}${P('M-50 -50Q-56 -130 0 -136Q56 -130 50 -50Z','#e8e4ff')}${R(-60,-60,120,26,pink,'#a83a88',3)}`;
const vitrine=()=>`${sch(80)}${R(-70,-60,140,60,'#c8d0e8','#6a7aa0',3)}${R(-66,-150,132,90,'rgba(200,240,255,.45)','#6a7aa0',3)}${U('zramphore',-60,-126,40,'#d8743a')}${U('zrsanduhr',-20,-126,40,'#6a7aa0')}${U('zrbirne',22,-126,40,gold)}${L('M-50 -140L-30 -120','#fff',3)}`;
const sternentisch=()=>`${sch(80)}${R(-10,-60,20,60,'#8a96b0')}${P('M-60 -70L-40 -150H40L60 -70Z','rgba(90,224,240,.25)')}${E(0,-64,80,16,'#e8eef8','#6a7aa0',3)}${L('M-20 -130L10 -140L24 -110L0 -96L-30 -104Z',cyan,1.5)}${[[-20,-130],[10,-140],[24,-110],[-30,-104],[0,-96]].map(([x,y])=>C(x,y,4,'#fff')).join('')}`;
const sPl=(n,y)=>{let d='';const x0=500-(n-1)*11;for(let k=0;k<n;k++)d+=`<circle cx="${x0+k*22}" cy="${y}" r="8" fill="#2a2a6a" stroke="${cyan}" stroke-width="2"/>`;return`<rect x="${500-n*11-12}" y="${y-18}" width="${n*22+24}" height="36" rx="6" fill="#2a2a6a" stroke="${gold}" stroke-width="2"/>${d}`;};
const TSTIL=`<style>.tuer .tb{transition:transform 1.8s ease-in-out,opacity 1.8s ease-in-out}.tuer.offen .pl{opacity:0}.tuer.offen #zrf1{transform:translateX(-110px)}.tuer.offen #zrf2{transform:translateX(110px)}.tuer.offen #zrs1,.tuer.offen #zrs2{transform:scaleX(.1)}.tuer.offen #zrb{transform:scaleX(.06)}.tuer.offen #zrr{transform:translateX(60px)}.tuer.offen #zrz{transform:translateX(250px) rotate(360deg);opacity:.2}.tuer.offen #zrp{transform:scale(.05);opacity:0}.tuer .fit{opacity:0}.tuer.offen .fit{opacity:1}@keyframes zrg{50%{opacity:.4}}.zrgl{animation:zrg 2s ease-in-out infinite}</style>`;
const glut=(y,r)=>`${C(500,y,140,'url(#licht)')}<g class="zrgl">${ZK(500,y,r)}</g>`;
function tuerFels(n){
return`${R(390,150,220,320,'#2a1a5a')}${glut(290,72)}
   <g id="zrf1" class="tb">${P('M388 470V200Q396 150 470 150H500L480 220L505 290L475 360L500 470Z','#9a7250','#5a3a20',4)}${L('M420 220L450 260M410 380L440 350','#5a3a20',3)}</g>
   <g id="zrf2" class="tb">${P('M500 150H530Q604 150 612 200V470H500L475 360L505 290L480 220Z','#9a7250','#5a3a20',4)}${L('M560 210L580 250M540 400L580 380','#5a3a20',3)}</g>
   ${PE('M340 470V190Q340 100 500 100Q660 100 660 190V470ZM388 470V200Q396 150 470 150H530Q604 150 612 200V470Z','#7a5638','#4a2e18',4)}${E(380,130,30,12,'#7a9a4a')}${E(630,150,24,10,'#7a9a4a')}${ZK(500,124,20)}
   <g class="tb pl">${sPl(n,330)}</g>`;
}
function tuerSaeule(n){
const fl=x=>R(x,182,90,288,'#f4f0e6',mg,3)+L(`M${x+12} 200H${x+78}M${x+12} 450H${x+78}`,'#5a8ad8',4)+R(x+20,240,50,170,'none','#c8c0b0',2)+C(x+(x<500?80:10),330,6,mess);
const sl=x=>R(x-20,182,40,280,'#fffdf6','#b8b0a0',2)+L(`M${x-8} 186V458M${x} 186V458M${x+8} 186V458`,'#d8d2c4',2)+R(x-28,172,56,12,'#f4f0e6',mg,2);
return`${R(410,180,180,290,'#e8f6ff')}${glut(320,70)}
   <g id="zrs1" class="tb" style="transform-origin:410px 320px">${fl(410)}</g>
   <g id="zrs2" class="tb" style="transform-origin:590px 320px">${fl(500)}</g>
   ${sl(390)}${sl(610)}${R(350,160,300,22,marmor,mg,3)}${P('M350 160L500 96L650 160Z',marmor,mg,4)}${ZK(500,136,16)}${R(340,460,320,14,'#e8e2d4',mg,2)}
   <g class="tb pl">${sPl(n,330)}</g>`;
}
function tuerBuch(n){
return`${R(390,170,220,300,'#1a1a3a')}${glut(320,70)}
   <g id="zrb" class="tb" style="transform-origin:500px 320px">${R(400,176,200,294,'#7a4a20','#3a2008',4)}${[230,300,370,440].map((y,r)=>R(404,y,192,8,'#3a2008')+[...Array(9)].map((_,k)=>R(410+k*20,y-46+(k+r)%3*6,16,46-(k+r)%3*6,bunt[(k+r)%5],'#3a2008',1)).join('')).join('')}</g>
   <g id="zrr" class="tb">${R(560,300,90,16,'#9a9a9a','#3a3a3a',2)}${C(566,308,8,mess)}</g>
   ${PE('M360 470V200Q360 120 500 120Q640 120 640 200V470ZM400 470V210Q400 170 500 170Q600 170 600 210V470Z','#c8b490','#8a7450',4)}${R(616,288,40,40,'#6a6a6a','#3a3a3a',2)}${ZK(500,140,16)}
   <g class="tb pl">${sPl(n,400)}</g>`;
}
function tuerRad(n){
return`${R(390,180,220,290,'#2a2040')}${glut(330,72)}
   <g id="zrz" class="tb" style="transform-origin:500px 330px">${ZR(500,330,118,12,kupfer,'#5a2a10')}${C(500,330,86,'#d8a050','#5a2a10',4)}${L('M500 250V410M420 330H580M444 274L556 386M556 274L444 386','#8a5020',10)}${C(500,330,26,mess,'#5a2a10',4)}</g>
   ${PE('M360 470V190Q360 130 420 130H580Q640 130 640 190V470ZM392 470V200Q392 166 426 166H574Q608 166 608 200V470Z','#8a5030',dh,4)}${[[376,190],[624,190],[376,300],[624,300],[376,440],[624,440]].map(([x,y])=>C(x,y,5,mess)).join('')}${ZR(372,140,28,8,mess,'#6a4a1a')}${ZR(632,148,22,7,kupfer,'#5a2a10')}${ZK(500,148,14)}
   <g class="tb pl">${sPl(n,330)}</g>`;
}
function tuerPortal(n){
return`${R(380,150,240,320,'#e8f4ff',lila,6)}${C(500,310,150,'url(#licht)')}${ZK(500,310,112)}
   <g class="tb fit">${P('M500 310m-60 0a60 60 0 1 0 120 0a45 45 0 1 0 -90 0a30 30 0 1 0 60 0','none','#fff',5)}</g>
   <g id="zrp" class="tb" style="transform-origin:500px 310px">${C(500,310,84,'rgba(90,224,240,.6)','#fff',4)}${L('M440 270L560 350M440 350L560 270M500 230V390','rgba(255,255,255,.6)',3)}</g>
   ${R(360,128,280,24,'#c8d0e8','#6a7aa0',3)}${X(500,146,'ZEITPORTAL','16','#5a4aa0')}${R(370,452,260,18,'#c8d0e8','#6a7aa0',3)}${R(372,150,12,302,cyan)}${R(616,150,12,302,cyan)}
   <g class="tb pl">${sPl(n,430)}</g>`;
}
function tuer(n,bereit,def){
const dx=((def&&def.tuerX)||500)-500,art=(def&&def.tuerArt)||'felsspalte';
const arten={felsspalte:[tuerFels,'Felsspalte mit Zeitkreis und Zahlenschloss'],saeulentor:[tuerSaeule,'Säulentor mit Zeitkreis und Zahlenschloss'],buecherwand:[tuerBuch,'Drehende Bücherwand mit Riegel und Zahlenschloss'],zahnradtor:[tuerRad,'Zahnrad-Tor mit Zahlenschloss'],portal:[tuerPortal,'Zeitportal mit Zahlenschloss']};
const a=arten[art]||arten.felsspalte;
return`${TSTIL}<g transform="translate(${dx} 0)"><g class="tuer${bereit?' bereit':''}" role="button" tabindex="0" aria-label="${a[1]}">${a[0](n)}</g></g>`;
}
const mensch=(x,y,h,k,extra)=>`${L(`M${x-7} ${y}V${y-30}M${x+7} ${y}V${y-30}`,'#3a3a5a',9)}${R(x-15,y-70,30,42,k)}${C(x,y-82,12,h)}${extra}<g class="zrwk" style="transform-origin:${x+13}px ${y-64}px">${L(`M${x+13} ${y-64}L${x+28} ${y-100}`,k,8)}</g>${L(`M${x-13} ${y-64}L${x-20} ${y-34}`,k,8)}`;
const rock=(x,y,c)=>P(`M${x-15} ${y-30}L${x-20} ${y}H${x+20}L${x+15} ${y-30}Z`,c);
SZENARIEN.zeitreise={
name:"Die Zeitreise",
symbole:["zrsanduhr","zramphore","zrfeder","zrzahnrad","zrbirne"],
symbolNamen:["Sanduhr","Amphore","Feder","Zahnrad","Glühbirne"],
emblem:`<svg viewBox="0 0 120 90" width="120" height="90" aria-hidden="true"><circle cx="30" cy="64" r="15" fill="none" stroke="#d8a83a" stroke-width="9" stroke-dasharray="6 5"/><circle cx="94" cy="24" r="11" fill="none" stroke="#c87a3a" stroke-width="8" stroke-dasharray="5 4"/><circle cx="60" cy="45" r="34" fill="#2a2a6a" stroke="#f2c14e" stroke-width="5"/><circle cx="60" cy="45" r="25" fill="none" stroke="#5ae0f0" stroke-width="4"/><circle cx="60" cy="45" r="17" fill="none" stroke="#f06ac8" stroke-width="3"/><circle cx="60" cy="45" r="11" fill="#fff8c0"/><path d="M60 45V37M60 45L66 48" stroke="#2a2a6a" stroke-width="2.5" stroke-linecap="round"/></svg>`,
texte:{
einleitung:"Willkommen im Museum! Hinten im Saal steht eine alte Zeitmaschine. Die Zeitwächterin lädt euch zu einer Zeitreise ein: Ihr besucht die Steinzeit, das alte Griechenland, eine Schreibstube im Kloster, eine Werkstatt voller Erfindungen und zum Schluss die Zeitmaschinen-Zentrale. Jedes Zeitportal hat ein Zahlenschloss. Untersucht die Gegenstände an jedem Ort. Hinter jeder gelösten Aufgabe verbirgt sich eine Ziffer. Wer alle Portale öffnet, landet sicher wieder in der Gegenwart. Schafft ihr es?",
startKnopf:"Los geht&rsquo;s",
hinweisGeber:"Die Zeitwächterin flüstert:",
richtig:"Richtig gelöst!",
falsch:["Das stimmt leider noch nicht. Versucht es noch einmal!","Die Zeitwächterin schüttelt freundlich den Kopf … Prüft eure Antwort!","Fast! Lest die Aufgabe noch einmal ganz genau."],
schlossTitel:"Das Zahlenschloss am Zeitportal",
schlossSymbol:"Über jedem Rad ist ein Zeichen eingeprägt. Stellt unter jedem Zeichen die Ziffer ein, die ihr dafür gefunden habt.",
schlossStelle:"Stellt jede gefundene Ziffer an der richtigen Stelle ein.",
schlossFalsch:"Die Zahnräder klicken – aber das Portal bleibt zu. Überprüft eure Ziffern!",
zeitUmTitel:"Die Sanduhr ist abgelaufen!",
zeitUm:"Eure Zeit ist abgelaufen. Aber gebt nicht auf – ihr dürft weiterspielen und die Zeitreise trotzdem zu Ende bringen!",
geschafft:"Ihr habt es geschafft!",
abschluss:"Geschafft! Ihr habt alle Rätsel zum Thema <b>{titel}</b> gelöst. Die Zeitmaschine bringt euch sicher zurück ins Museum. Sie glüht noch in allen Farben, und Menschen aus allen Zeiten winken euch fröhlich zu: ein Mensch aus der Steinzeit, eine Griechin, eine Nonne und ein Mönch, eine Erfinderin und ein kleiner Roboter. Ihr seid jetzt echte Zeitreise-Profis!"
},
texteDu:{
einleitung:"Willkommen im Museum! Hinten im Saal steht eine alte Zeitmaschine. Die Zeitwächterin lädt dich zu einer Zeitreise ein: Du besuchst die Steinzeit, das alte Griechenland, eine Schreibstube im Kloster, eine Werkstatt voller Erfindungen und zum Schluss die Zeitmaschinen-Zentrale. Jedes Zeitportal hat ein Zahlenschloss. Untersuche die Gegenstände an jedem Ort. Hinter jeder gelösten Aufgabe verbirgt sich eine Ziffer. Wer alle Portale öffnet, landet sicher wieder in der Gegenwart. Schaffst du es?",
falsch:["Das stimmt leider noch nicht. Versuche es noch einmal!","Die Zeitwächterin schüttelt freundlich den Kopf … Prüfe deine Antwort!","Fast! Lies die Aufgabe noch einmal ganz genau."],
schlossSymbol:"Über jedem Rad ist ein Zeichen eingeprägt. Stelle unter jedem Zeichen die Ziffer ein, die du dafür gefunden hast.",
schlossStelle:"Stelle jede gefundene Ziffer an der richtigen Stelle ein.",
schlossFalsch:"Die Zahnräder klicken – aber das Portal bleibt zu. Überprüfe deine Ziffern!",
zeitUm:"Deine Zeit ist abgelaufen. Aber gib nicht auf – du darfst weiterspielen und die Zeitreise trotzdem zu Ende bringen!",
geschafft:"Du hast es geschafft!",
abschluss:"Geschafft! Du hast alle Rätsel zum Thema <b>{titel}</b> gelöst. Die Zeitmaschine bringt dich sicher zurück ins Museum. Sie glüht noch in allen Farben, und Menschen aus allen Zeiten winken dir fröhlich zu: ein Mensch aus der Steinzeit, eine Griechin, eine Nonne und ein Mönch, eine Erfinderin und ein kleiner Roboter. Du bist jetzt ein echter Zeitreise-Profi!"
},
einfach:{
name:"Die Zeit-Reise",
symbolNamen:["Sand-Uhr","Krug","Feder","Zahn-Rad","Glüh-Birne"],
texte:{
einleitung:"Ihr seid im Museum. Dort steht eine Zeit-Maschine. Die Zeit-Wächterin lädt euch ein. Ihr reist in fünf Zeiten: in die Stein-Zeit, zu den alten Griechen, in ein Kloster, in eine Werkstatt und in die Zentrale. Jedes Tor hat ein Zahlenschloss. Für jede richtige Aufgabe bekommt ihr eine Zahl. Am Ende seid ihr wieder im Museum. Schafft ihr es?",
falsch:["Das stimmt noch nicht. Versucht es noch einmal!","Leider falsch. Schaut noch einmal genau hin!","Fast! Lest die Aufgabe noch einmal."],
schlossTitel:"Das Zahlenschloss am Zeit-Tor",
schlossSymbol:"Über jedem Rad ist ein Zeichen. Stellt unter jedem Zeichen die passende Zahl ein.",
schlossStelle:"Stellt jede Zahl an die richtige Stelle.",
schlossFalsch:"Das Tor bleibt zu. Prüft eure Zahlen noch einmal!",
zeitUmTitel:"Die Zeit ist um!",
zeitUm:"Die Zeit ist vorbei. Aber ihr dürft weiterspielen!",
geschafft:"Ihr habt es geschafft!",
abschluss:"Super! Ihr habt alle Aufgaben zum Thema <b>{titel}</b> gelöst. Ihr seid wieder im Museum. Die Zeit-Maschine leuchtet bunt. Alle winken euch zu!"
},
texteDu:{
einleitung:"Du bist im Museum. Dort steht eine Zeit-Maschine. Die Zeit-Wächterin lädt dich ein. Du reist in fünf Zeiten: in die Stein-Zeit, zu den alten Griechen, in ein Kloster, in eine Werkstatt und in die Zentrale. Jedes Tor hat ein Zahlenschloss. Für jede richtige Aufgabe bekommst du eine Zahl. Am Ende bist du wieder im Museum. Schaffst du es?",
falsch:["Das stimmt noch nicht. Versuche es noch einmal!","Leider falsch. Schau noch einmal genau hin!","Fast! Lies die Aufgabe noch einmal."],
schlossSymbol:"Über jedem Rad ist ein Zeichen. Stelle unter jedem Zeichen die passende Zahl ein.",
schlossStelle:"Stelle jede Zahl an die richtige Stelle.",
schlossFalsch:"Das Tor bleibt zu. Prüfe deine Zahlen noch einmal!",
zeitUm:"Die Zeit ist vorbei. Aber du darfst weiterspielen!",
geschafft:"Du hast es geschafft!",
abschluss:"Super! Du hast alle Aufgaben zum Thema <b>{titel}</b> gelöst. Du bist wieder im Museum. Die Zeit-Maschine leuchtet bunt. Alle winken dir zu!"
},
raeume:[
{titel:"Die Höhle aus der Stein-Zeit",intro:"Es ist früh am Morgen. Ihr steht vor einer Höhle. An der Wand sind Tiere gemalt. Hinten im Fels leuchtet ein Zeit-Kreis. Findet die Zahlen!",introDu:"Es ist früh am Morgen. Du stehst vor einer Höhle. An der Wand sind Tiere gemalt. Hinten im Fels leuchtet ein Zeit-Kreis. Finde die Zahlen!",
objekte:[{name:"Tier-Bild",fund:"Am Bild klebt:"},{name:"Hände-Bild",fund:"Am Bild klebt:"},{name:"Fell-Zelt",fund:"Im Zelt liegt:"},{name:"Stein-Tisch",fund:"Auf dem Tisch liegt:"},{name:"Stein-Kreis",fund:"Im Kreis liegt:"}],
infoObjekte:[{name:"Fell-Bild",fund:"Am Fell klebt:"},{name:"Beeren-Korb",fund:"Im Korb liegt:"},{name:"Knochen-Hütte",fund:"In der Hütte liegt:"}]},
{titel:"Das alte Griechen-Land",intro:"Die Sonne scheint. Der Himmel ist blau. Ihr seht weiße Säulen und das Meer. Zwischen zwei Säulen ist ein Tor. Öffnet das Tor!",introDu:"Die Sonne scheint. Der Himmel ist blau. Du siehst weiße Säulen und das Meer. Zwischen zwei Säulen ist ein Tor. Öffne das Tor!",
objekte:[{name:"Buchstaben-Tafel",fund:"An der Tafel klebt:"},{name:"Delfin-Bild",fund:"Am Bild klebt:"},{name:"Krüge",fund:"Im Krug liegt:"},{name:"Oliven-Baum",fund:"Am Baum hängt:"},{name:"Ziel-Band",fund:"Am Band hängt:"}],
infoObjekte:[{name:"Sport-Tafel",fund:"An der Tafel klebt:"},{name:"Brunnen",fund:"Am Brunnen liegt:"},{name:"Sieger-Treppe",fund:"Auf der Treppe liegt:"}]},
{titel:"Die Schreib-Stube",intro:"Hier ist es still. Mönche und Nonnen schreiben Bücher mit der Hand. Kleine Lampen geben Licht. Hinter der Bücher-Wand ist ein Tor. Findet die Zahlen!",introDu:"Hier ist es still. Mönche und Nonnen schreiben Bücher mit der Hand. Kleine Lampen geben Licht. Hinter der Bücher-Wand ist ein Tor. Finde die Zahlen!",
objekte:[{name:"Fenster",fund:"Am Fenster klebt:"},{name:"Schöner Buchstabe",fund:"Am Blatt klebt:"},{name:"Schreib-Tisch",fund:"Auf dem Tisch liegt:"},{name:"Lese-Pult",fund:"Im Buch liegt:"},{name:"Truhe",fund:"In der Truhe liegt:"}],
infoObjekte:[{name:"Zahlen-Tafel",fund:"An der Tafel klebt:"},{name:"Farb-Regal",fund:"Im Regal liegt:"},{name:"Laterne",fund:"An der Laterne klebt:"}]},
{titel:"Die Werkstatt",intro:"Hier tickt und surrt es. Lampen leuchten. Zahn-Räder drehen sich. Das Tor ist ein großes Zahn-Rad. Findet die Zahlen!",introDu:"Hier tickt und surrt es. Lampen leuchten. Zahn-Räder drehen sich. Das Tor ist ein großes Zahn-Rad. Finde die Zahlen!",
objekte:[{name:"Bau-Plan",fund:"Am Plan klebt:"},{name:"Pendel-Uhr",fund:"An der Uhr klebt:"},{name:"Werk-Bank",fund:"Auf der Bank liegt:"},{name:"Dampf-Maschine",fund:"An der Maschine klebt:"},{name:"Druck-Maschine",fund:"In der Maschine liegt:"}],
infoObjekte:[{name:"Erfinder-Tafel",fund:"An der Tafel klebt:"},{name:"Lampen-Kiste",fund:"In der Kiste liegt:"},{name:"Globus",fund:"Am Globus klebt:"}]},
{titel:"Die Zentrale",intro:"Der Raum leuchtet. Ihr seht eine Tafel aus Licht und die Stadt. Das letzte Tor summt. Findet die Zahlen! Dann seid ihr wieder im Museum.",introDu:"Der Raum leuchtet. Du siehst eine Tafel aus Licht und die Stadt. Das letzte Tor summt. Finde die Zahlen! Dann bist du wieder im Museum.",
objekte:[{name:"Licht-Tafel",fund:"An der Tafel klebt:"},{name:"Runde Uhr",fund:"An der Uhr klebt:"},{name:"Steuer-Pult",fund:"Auf dem Pult liegt:"},{name:"Roboter",fund:"Der Roboter hält:"},{name:"Sessel",fund:"Auf dem Sessel liegt:"}],
infoObjekte:[{name:"Zeit-Strahl",fund:"Am Zeit-Strahl klebt:"},{name:"Sternen-Tisch",fund:"Auf dem Tisch liegt:"},{name:"Glas-Kasten",fund:"Im Kasten liegt:"}]}
]
},
welt:{w:1600,h:780},
raeume:[
{titel:"Die Steinzeit-Höhle",
intro:"Die Zeitmaschine landet mit einem leisen Summen vor einer großen Höhle. Es ist früher Morgen, und die Sonne geht gerade auf. An den Felswänden haben Menschen der Steinzeit Tiere gemalt. Am Lagerplatz stehen ein Fellzelt und eine Hütte aus Mammutknochen. Hinten in einer Felsspalte leuchtet der Zeitkreis. Findet die Ziffern, damit sich der Fels öffnet!",
introDu:"Die Zeitmaschine landet mit einem leisen Summen vor einer großen Höhle. Es ist früher Morgen, und die Sonne geht gerade auf. An den Felswänden haben Menschen der Steinzeit Tiere gemalt. Am Lagerplatz stehen ein Fellzelt und eine Hütte aus Mammutknochen. Hinten in einer Felsspalte leuchtet der Zeitkreis. Finde die Ziffern, damit sich der Fels öffnet!",
tuerX:1250,tuerArt:"felsspalte",
hintergrund:()=>`${defs('#b8885a','#8a6038','#ffe0b0')}${lg('zrM','#f8a6b0','#ffd0a0','#fff0c0')}${R(0,0,1600,470,'#c8996e')}${[...Array(9)].map((_,k)=>E(k*190+60,150+(k*67)%200,90,50,k%2?'#bc8c62':'#d4a67a')).join('')}${P('M420 340Q408 140 505 116Q602 140 592 340Z','url(#zrM)')}${C(505,300,34,'#fff4b0')}${P('M420 340Q470 280 505 296Q550 266 592 340Z','#8ab870')}${C(505,240,260,'url(#licht)')}${P('M0 0H1600V70L1540 110L1490 70L1420 120L1360 76L1280 104L1200 70L1120 116L1060 72L980 100L900 66L820 110L760 70L680 96L620 64L540 92L480 60L400 104L340 70L260 112L200 72L120 100L60 66L0 90Z','#7a5436')}${R(0,410,1600,60,'#a87a50')}${[80,640,1480].map(x=>P(`M${x-30} 410L${x} 360L${x+30} 410Z`,'#8a6040')).join('')}${boden(0)}`,
objekte:[
{name:"Höhlenmalerei mit Tieren",x:300,y:210,wand:true,by:-92,zeichne:hoehlenbild,fund:"Neben der Höhlenmalerei steckt:"},
{name:"Handabdrücke an der Felswand",x:700,y:200,wand:true,by:-88,zeichne:handwand,fund:"Zwischen den Handabdrücken steckt:"},
{name:"Fellzelt",x:180,boden:690,fuss:4,by:-235,zeichne:fellzelt,fund:"Im Fellzelt liegt:"},
{name:"Steinwerkbank",x:520,boden:720,fuss:4,by:-145,zeichne:steintisch,fund:"Auf der Steinwerkbank liegt:"},
{name:"Steinkreis mit Leuchtlaterne",x:880,boden:650,fuss:4,by:-125,zeichne:steinkreis,fund:"Neben der Leuchtlaterne liegt:"}
],
infoObjekte:[{name:"Gespanntes Fell mit Zeichen",x:1000,y:230,wand:true,by:-92,zeichne:fellrahmen,fund:"Am gespannten Fell hängt:"},{name:"Korb mit Beeren und Nüssen",x:1060,boden:600,fuss:4,by:-100,zeichne:beerenkorb,fund:"Im Korb mit Beeren und Nüssen liegt:"},{name:"Hütte aus Mammutknochen",x:1480,boden:740,fuss:4,by:-175,zeichne:knochenhuette,fund:"In der Hütte aus Mammutknochen liegt:"}]},
{titel:"Das alte Griechenland",
intro:"Die Mittagssonne strahlt vom blauen Himmel. Weiße Säulen glänzen, und hinter dem Tempel glitzert das Meer. Auf der Laufbahn finden gerade Wettläufe statt – wie bei den Olympischen Spielen. Zwischen zwei Säulen wartet das nächste Zeitportal. Findet die Ziffern, damit sich das Säulentor öffnet!",
introDu:"Die Mittagssonne strahlt vom blauen Himmel. Weiße Säulen glänzen, und hinter dem Tempel glitzert das Meer. Auf der Laufbahn finden gerade Wettläufe statt – wie bei den Olympischen Spielen. Zwischen zwei Säulen wartet das nächste Zeitportal. Finde die Ziffern, damit sich das Säulentor öffnet!",
tuerX:450,tuerArt:"saeulentor",
hintergrund:()=>`${defs('#f4efe2','#d8d0c0','#fffbe0')}${lg('zrB','#3a9ae8','#8acbf4','#d8f2ff')}${R(0,0,1600,470,'url(#zrB)')}${C(1250,70,46,'#fff8b0')}${C(1250,70,220,'url(#licht)')}${E(300,60,90,18,'#fff')}${E(600,110,70,14,'#fff')}${R(0,320,1600,150,'#2a8ad8')}${L('M40 350H160M260 380H400M520 340H600',marmor,3)}${P('M0 390Q200 300 420 350Q560 320 660 360V470H0Z','#a8c070')}${R(100,270,180,12,marmor)}${[...Array(5)].map((_,k)=>R(110+k*38,282,14,56,marmor)).join('')}${P('M90 270L190 236L290 270Z',marmor)}${R(660,150,940,320,'#f8f4ea')}${R(640,130,980,24,'#e8e2d4','#b8b0a0',3)}${[...Array(7)].map((_,k)=>R(666+k*155,154,28,300,'#fffdf6','#c8c0b0',2)).join('')}${R(0,440,1600,30,'#e8e2d4')}${boden(1)}`,
objekte:[
{name:"Tafel mit griechischen Buchstaben",x:800,y:220,wand:true,by:-80,zeichne:tafelGr,fund:"An der Tafel mit griechischen Buchstaben klebt:"},
{name:"Mosaik mit Delfin",x:1100,y:210,wand:true,by:-80,zeichne:mosaik,fund:"Am Mosaik mit Delfin klebt:"},
{name:"Drei Amphoren",x:150,boden:720,fuss:4,by:-140,zeichne:amphoren,fund:"In einer Amphore steckt:"},
{name:"Olivenbaum",x:760,boden:700,fuss:4,by:-215,zeichne:olive,fund:"Am Olivenbaum hängt:"},
{name:"Zielband der Laufbahn",x:1060,boden:650,fuss:4,by:-175,zeichne:zielband,fund:"Am Zielband hängt:"}
],
infoObjekte:[{name:"Tafel der Olympischen Spiele",x:1450,y:230,wand:true,by:-80,zeichne:olymptafel,fund:"An der Tafel der Olympischen Spiele klebt:"},{name:"Marmor-Brunnen",x:1230,boden:600,fuss:4,by:-140,zeichne:brunnen,fund:"Am Marmor-Brunnen liegt:"},{name:"Siegerpodest mit Olivenkranz",x:1350,boden:740,fuss:4,by:-130,zeichne:podest,fund:"Auf dem Siegerpodest liegt:"}]},
{titel:"Die Schreibstube im Kloster",
intro:"In der Schreibstube des Klosters ist es ganz still. Hier schreiben Mönche und Nonnen Bücher mit der Hand ab – Buchstabe für Buchstabe. Statt Kerzen leuchten kleine Laternen. Durch das Fenster seht ihr den Kräutergarten. Das Zeitportal ist hinter einer Bücherwand versteckt. Findet die Ziffern, damit sie sich dreht!",
introDu:"In der Schreibstube des Klosters ist es ganz still. Hier schreiben Mönche und Nonnen Bücher mit der Hand ab – Buchstabe für Buchstabe. Statt Kerzen leuchten kleine Laternen. Durch das Fenster siehst du den Kräutergarten. Das Zeitportal ist hinter einer Bücherwand versteckt. Finde die Ziffern, damit sie sich dreht!",
tuerX:800,tuerArt:"buecherwand",
hintergrund:()=>{let t='';for(let y=70;y<400;y+=50)t+=`M0 ${y}H1600`;return`${defs('#b8a07a','#8a7450','#fff0c0')}${R(0,0,1600,470,'#e8d8b4')}${L(t,'rgba(160,130,90,.25)',2)}${[...Array(5)].map((_,k)=>P(`M${k*320} 170Q${k*320+160} -40 ${k*320+320} 170`,'none','#b89a6a',16)).join('')}${R(0,0,1600,24,'#c8b490')}${[320,640,960,1280].map(x=>R(x-18,150,36,320,'#d8c49a','#a8906a',2)).join('')}${R(0,400,1600,70,'#a87a4a')}${L('M0 400H1600',dh,5)}${[480,1120,1440].map(x=>L(`M${x} 24V90`,'#5a4a3a',3)+C(x,110,90,'url(#licht)')+R(x-14,90,28,36,'#fff2b0','#5a4a3a',3)).join('')}${boden(2)}`;},
objekte:[
{name:"Fenster zum Kräutergarten",x:250,y:200,wand:true,by:-102,zeichne:fensterGarten,fund:"Am Fenster zum Kräutergarten klebt:"},
{name:"Pergament mit Zierbuchstaben",x:520,y:220,wand:true,by:-85,zeichne:pergament,fund:"Am Pergament mit Zierbuchstaben klebt:"},
{name:"Schreibpult mit Feder",x:200,boden:700,fuss:4,by:-222,zeichne:schreibpult,fund:"Auf dem Schreibpult liegt:"},
{name:"Lesepult mit großem Buch",x:520,boden:740,fuss:4,by:-190,zeichne:lesepult,fund:"Im großen Buch liegt:"},
{name:"Truhe mit Pergamentrollen",x:1050,boden:680,fuss:4,by:-155,zeichne:truhe,fund:"In der Truhe mit Pergamentrollen liegt:"}
],
infoObjekte:[{name:"Tafel mit römischen Zahlen",x:1150,y:230,wand:true,by:-78,zeichne:roemtafel,fund:"An der Tafel mit römischen Zahlen klebt:"},{name:"Regal mit Farbtöpfen",x:1300,boden:600,fuss:4,by:-165,zeichne:farbregal,fund:"Im Regal mit Farbtöpfen liegt:"},{name:"Laterne auf dem Hocker",x:1480,boden:740,fuss:4,by:-182,zeichne:ledlaterne,fund:"Neben der Laterne liegt:"}]},
{titel:"Die Werkstatt der Erfindungen",
intro:"In der Werkstatt tickt und surrt es überall. Glühbirnen leuchten, Zahnräder drehen sich, und an der Wand hängen Baupläne. Hier tüfteln eine Erfinderin und ein Erfinder an neuen Ideen. Das Zeitportal ist ein riesiges Zahnrad. Findet die Ziffern, damit es zur Seite rollt!",
introDu:"In der Werkstatt tickt und surrt es überall. Glühbirnen leuchten, Zahnräder drehen sich, und an der Wand hängen Baupläne. Hier tüfteln eine Erfinderin und ein Erfinder an neuen Ideen. Das Zeitportal ist ein riesiges Zahnrad. Finde die Ziffern, damit es zur Seite rollt!",
tuerX:1100,tuerArt:"zahnradtor",
hintergrund:()=>{let t='';for(let x=160;x<1600;x+=160)t+=`M${x} 70V300`;let p='';for(let x=40;x<1600;x+=80)p+=`M${x} 300V470`;return`${defs('#a8743a','#6a4020','#ffe8a0')}${R(0,0,1600,470,'#d8a070')}${L(t+'M0 180H1600','#b87a48',4)}${R(0,300,1600,170,'#7a4a2a')}${L(p,'#5a3418',3)}${L('M0 300H1600',dh,6)}${L('M0 56H1600',kupfer,16)}${L('M0 56H1600','#f0b070',4)}${ZR(860,170,56,10,'#c8904a','#7a4a20')}${ZR(930,96,30,8,mess,'#6a4a1a')}${[420,780,1300,1520].map(x=>L(`M${x} 0V100`,'#3a2a1a',2)+C(x,118,110,'url(#licht)')+C(x,118,14,'#fff2a0','#c8a040',2)+R(x-6,98,12,8,'#5a5a5a')).join('')}${boden(3)}`;},
objekte:[
{name:"Wand mit Bauplänen",x:250,y:210,wand:true,by:-80,zeichne:bauplan,fund:"An der Wand mit Bauplänen hängt:"},
{name:"Pendeluhr",x:600,y:200,wand:true,by:-118,zeichne:pendeluhr,fund:"An der Pendeluhr klebt:"},
{name:"Werkbank mit Werkzeug",x:180,boden:700,fuss:4,by:-140,zeichne:werkbank,fund:"Auf der Werkbank liegt:"},
{name:"Modell einer Dampfmaschine",x:500,boden:650,fuss:4,by:-232,zeichne:dampf,fund:"Am Modell der Dampfmaschine klebt:"},
{name:"Modell einer Druckerpresse",x:820,boden:730,fuss:4,by:-195,zeichne:presse,fund:"In der Druckerpresse liegt:"}
],
infoObjekte:[{name:"Tafel der Erfindungen",x:1400,y:230,wand:true,by:-80,zeichne:erftafel,fund:"An der Tafel der Erfindungen klebt:"},{name:"Kiste mit Glühbirnen",x:1340,boden:610,fuss:4,by:-140,zeichne:birnenkiste,fund:"In der Kiste mit Glühbirnen liegt:"},{name:"Globus der Erfinderin",x:1500,boden:740,fuss:4,by:-158,zeichne:globus,fund:"Am Globus klebt:"}]},
{titel:"Die Zeitmaschinen-Zentrale",
intro:"Ihr seid in der leuchtenden Zeitmaschinen-Zentrale. Auf der Hologramm-Tafel leuchten bunte Bilder, und durch das große Fenster seht ihr die Stadt von heute. Am Zeitstrahl seht ihr alle Orte eurer Reise. Das letzte Zeitportal summt schon. Findet die Ziffern, damit es euch zurück ins Museum bringt!",
introDu:"Du bist in der leuchtenden Zeitmaschinen-Zentrale. Auf der Hologramm-Tafel leuchten bunte Bilder, und durch das große Fenster siehst du die Stadt von heute. Am Zeitstrahl siehst du alle Orte deiner Reise. Das letzte Zeitportal summt schon. Finde die Ziffern, damit es dich zurück ins Museum bringt!",
tuerX:600,tuerArt:"portal",
hintergrund:()=>`${defs('#e0e6f4','#b8c4e0','#f0faff')}${lg('zrC','#7ac8ff','#bfe6ff','#e8f8ff')}${R(0,0,1600,470,'#f6f8ff')}${R(0,0,1600,36,'#e0e6f4')}${R(60,60,320,240,'url(#zrC)','#c8d0e8',10)}${E(140,92,40,12,'#fff')}${[...Array(8)].map((_,k)=>{const h=60+(k*53)%120;return R(70+k*38,300-h,32,h,['#9ab0d8','#b8c8e8','#8aa0c8'][k%3])+R(78+k*38,310-h,8,8,'#fff')+R(90+k*38,330-h,8,8,'#fff');}).join('')}${L('M220 60V300M60 180H380','#c8d0e8',6)}${R(0,330,1600,8,cyan)}${R(0,344,1600,5,lila)}${[1000,1400].map(x=>R(x-90,36,180,8,'#fff')+C(x,60,180,'url(#licht)')).join('')}${boden(4)}`,
objekte:[
{name:"Hologramm-Tafel",x:950,y:220,wand:true,by:-82,zeichne:holo,fund:"An der Hologramm-Tafel leuchtet:"},
{name:"Große Uhr",x:1250,y:200,wand:true,by:-82,zeichne:grosseUhr,fund:"An der großen Uhr klebt:"},
{name:"Steuerpult der Zeitmaschine",x:200,boden:700,fuss:4,by:-145,zeichne:steuerpult,fund:"Auf dem Steuerpult liegt:"},
{name:"Roboter-Helfer",x:950,boden:680,fuss:4,by:-220,zeichne:roboter,fund:"Der Roboter-Helfer hält:"},
{name:"Kapsel-Sessel",x:1150,boden:740,fuss:4,by:-175,zeichne:sessel,fund:"Auf dem Kapsel-Sessel liegt:"}
],
infoObjekte:[{name:"Zeitstrahl an der Wand",x:1500,y:230,wand:true,by:-76,zeichne:zeitstrahl,fund:"Am Zeitstrahl klebt:"},{name:"Sternenkarten-Tisch",x:360,boden:610,fuss:4,by:-165,zeichne:sternentisch,fund:"Auf dem Sternenkarten-Tisch liegt:"},{name:"Vitrine mit Fundstücken",x:1400,boden:620,fuss:4,by:-165,zeichne:vitrine,fund:"In der Vitrine mit Fundstücken liegt:"}]}
],
tuer,
vignette:`<rect width="1000" height="600" fill="url(#vig)" pointer-events="none"/>`,
ausgang:()=>`<defs>${lg('zrE','#fff4dc','#f8e4c8','#f0d4b0')}<radialGradient id="zrS"><stop offset="0" stop-color="#bff4ff" stop-opacity=".9"/><stop offset="1" stop-color="#f06ac8" stop-opacity="0"/></radialGradient></defs>
   <style>@keyframes zrwa{50%{transform:rotate(-30deg)}}.zrwk{animation:zrwa .8s ease-in-out infinite}@keyframes zrg{50%{opacity:.4}}.zrgl{animation:zrg 2s ease-in-out infinite}@keyframes zrdr{to{transform:rotate(360deg)}}.zrdr{animation:zrdr 8s linear infinite;transform-origin:500px 270px}</style>
   <rect width="1000" height="600" fill="url(#zrE)"/>${[60,250,750,940].map(x=>R(x-22,60,44,380,'#fffdf6','#c8b898',2)+R(x-30,48,60,14,'#f4ecdc','#c8b898',2)).join('')}${R(0,30,1000,20,'#e8d8bc')}${R(400,62,200,40,'#c83a3a')}${X(500,90,'MUSEUM','24','#fff')}${R(0,440,1000,160,'#c8a070')}${L('M0 440H1000M0 480H1000M0 530H1000M0 590H1000','#a8804a',3)}
   <g class="zrgl">${C(500,270,230,'url(#zrS)')}</g><g class="zrdr"><circle cx="500" cy="270" r="140" fill="none" stroke="${cyan}" stroke-width="6" stroke-dasharray="22 14"/></g>${ZK(500,270,110)}${P('M400 440L420 390H580L600 440Z','#8a96b0','#6a7aa0',3)}${R(430,402,140,12,cyan)}
   ${mensch(90,575,'#c8905a','#a8784a',E(90,-1+575-92,13,7,'#3a2a1a')+C(84,519,3,'#7a5230')+C(97,531,3,'#7a5230'))}${mensch(210,580,'#f0c8a0','#fffdf6',rock(210,580,'#fffdf6')+R(195,528,30,4,mess)+E(210,488,13,4,'none','#7a9a3a',3))}${robo(330,585,.9)}
   ${mensch(670,580,'#f4d0b0','#3a3a4a',rock(670,580,'#3a3a4a')+L('M657 490Q654 510 652 522M683 490Q686 510 688 522','#3a3a4a',6)+R(658,484,24,5,'#fff'))}${mensch(790,575,'#a8704a','#8a6a3a',rock(790,575,'#8a6a3a')+L('M775 529H805','#f2d090',3))}${mensch(910,580,'#e8b890','#3aa86a',R(899,518,22,34,'#c8904a')+C(905,498,4,'none',mess,2)+C(915,498,4,'none',mess,2)+C(910,484,7,'#8a4a2a'))}
   ${U('zrsanduhr',120,300,34,mess)}${U('zramphore',250,250,30,'#d8743a')}${U('zrfeder',730,250,30,lila)}${U('zrzahnrad',860,300,34,kupfer)}${U('zrbirne',40,380,30,gold)}`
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
   DIE ZEITREISE in 3D: gemeinsame Bausteine für alle fünf Räume und das Schlussbild.
   Je Raum eine Datei zeitreise-raum<n>.js, die sich in RAEUME3D.zeitreise[n-1] einträgt.
   Global aus helfer3d.js: box, ball, walze, kegel, rohr, ring, strich, gruppe, teil, verschmelze, bild, schein, leuchtBild, mat, basis, GEO, V,
   zufall, textSprite, laeufer, katze, maeuschen, flacker, ausgang.
   Kindgerecht: keine Waffen, keine Flammen (Laternen und Glut nur als Leuchten), keine religiösen Zeichen als Deko.
   =================================================================== */
RAEUME3D.zeitreise = [];
(function(){
/* Zwei neue Gegenstände je Raum (Nummer 9 und 10), damit bis zu 5 Rätsel mit je einer Wissenskarte gehen.
   [Name, Fundtext, leichter Name, leichter Fundtext] */
const NEU=[
  [['Baumstamm-Trommel','An der Trommel klebt:','Trommel aus Holz','An der Trommel klebt:'],['Reibstein mit Körnern','Am Reibstein liegt:','Stein zum Mahlen','Am Stein liegt:']],
  [['Sonnenuhr','An der Sonnenuhr hängt:','Uhr mit Sonne','An der Uhr hängt:'],['Startblöcke der Laufbahn','An den Startblöcken klebt:','Startsteine zum Rennen','An den Steinen klebt:']],
  [['Kräuter-Trockengestell','Am Trockengestell hängt:','Gestell für Kräuter','Am Gestell hängt:'],['Sanduhr auf dem Regal','An der Sanduhr klebt:','Sand-Uhr im Regal','An der Uhr klebt:']],
  [['Zahnrad-Wand','An der Zahnrad-Wand klebt:','Wand mit Zahn-Rädern','An der Wand klebt:'],['Hochrad','Am Hochrad hängt:','Rad mit großem Vorder-Rad','Am Rad hängt:']],
  [['Planetenmodell','Am Planetenmodell klebt:','Modell von den Planeten','Am Modell klebt:'],['Kristallgenerator','Am Kristallgenerator klebt:','Kristall mit Kraft','Am Kristall klebt:']]
];
const SZ3=SZENARIEN.zeitreise;
NEU.forEach((paar,r)=>paar.forEach(n=>{ SZ3.raeume[r].infoObjekte.push({ name:n[0], fund:n[1] }); if(SZ3.einfach) SZ3.einfach.raeume[r].infoObjekte.push({ name:n[2], fund:n[3] }); }));
})();

const ZR = (function(){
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

/* Farben der Zeitreise */
const FELL=0xb88a5a, FELL2=0x8a5e34, HOEHLE=0x7a6a5a, HOEHLE2=0x5a4c40, MARMOR=0xf0ece4, MARMOR2=0xd0c8b8, TERRAKOTTA=0xc0663a, MEER=0x2a8ac8, PERGAMENT=0xf0e0b8, TINTE=0x2a2a4a, ZAHNKUPFER=0xc0763a, MESSING=0xd8aa40, NEONBLAU=0x4ad0ff, NEONVIOLETT=0xb06aff;
return { HOLZ, HOLZ2, HOLZ3, HELLHOLZ, LAUB, LAUB2, LAUB3, TANNE, TANNE2, RINDE, STEIN, STEIN2, ROT, GRUEN, DUNKELGRUEN, BLAU, HELLBLAU, DUNKELBLAU, GELB, NEON, ORANGE, BRAUN, PAPPE, CREME, WEISS, SCHWARZ, GOLD, METALL, METALL2, DUNKEL, HAUT, HAUT2,
  MINT, TUERKIS, ROSA, LILA, HIMMEL, GLAS, FELL, FELL2, HOEHLE, HOEHLE2, MARMOR, MARMOR2, TERRAKOTTA, MEER, PERGAMENT, TINTE, ZAHNKUPFER, MESSING, NEONBLAU, NEONVIOLETT,
  dielenBild, bretterBild, pflasterBild, kornBild, fliesenBild, ziegelBild, putzBild, tafel, mauer, huelle, zahlenschloss, viele, sparsam, tanne, laubbaum, busch, farn, stein, wiesenschmuck, vogel, falter, freiluft, mensch, person, kind,
  regal, karton, haus, lampe, topfblume };
})();

/* Raum 1: Die Steinzeit-Höhle (2D-Raum 1, tuerX 1250). Große, dunkle Felshöhle mit Zacken an den Wänden, Tropfsteinen, Stalagmiten,
   Fellteppichen und einem Steinkreis. Warmes Licht kommt von der Leuchtlaterne und von Bernstein-Kristallen (keine Flammen),
   Tageslicht fällt durch den Höhleneingang in der linken Wand: Blick auf die Tundra beim Sonnenaufgang mit einer Mammutherde.
   Leben: Ein Höhlenhund-Welpe tollt vorn herum, ein Steinzeitkind malt an der Wand, eine Erwachsene sortiert Beeren,
   ein Mammutbaby (Plüschtier-Größe) wedelt am Rand mit dem Rüssel, zwei Fledermäuse kreisen unter der Decke, ein Tropfen fällt ins Felsbecken.
   Gegenstände 1 bis 8 wie im 2D-Szenario, 9 (Baumstamm-Trommel) und 10 (Reibstein mit Körnern) sind neu.
   Ausgang: eine Felsspalte hinten rechts (x = 10). Eine Felsplatte mit leuchtendem Zeitkreis (Zahnräder im Kreis) verschließt sie;
   beim Öffnen sinkt die Platte in den Boden, dahinter dreht sich ein großer Zeitkreis in einem leuchtenden Gang. Das Zahlenschloss
   hängt gut sichtbar rechts daneben auf einer Steinplatte. */
RAEUME3D.zeitreise[0] = (function(){
const { HOLZ, HOLZ2, HOLZ3, HELLHOLZ, LAUB, LAUB2, LAUB3, ROT, GELB, ORANGE, BRAUN, CREME, WEISS, SCHWARZ, METALL2, DUNKEL, STEIN, STEIN2,
  FELL, FELL2, HOEHLE, HOEHLE2, NEONBLAU, NEONVIOLETT, HAUT, HAUT2 } = ZR;
const B=36, T=27, H=8, HINTEN=-13.5;
const AX=10;                         /* Mitte der Felsspalte */
const KNOCHEN=0xe8dcc0, OCKER=0xc8843a, ROTOCKER=0xa8442a, KOHLE=0x2a2420;

const hell=m=>{ m.castShadow=false; return m; };
const flach=m=>{ m.rotation.x=Math.PI/2; return m; };        /* Walze nach vorn stellen */
const quer=m=>{ m.rotation.z=Math.PI/2; return m; };         /* Walze entlang x */
const ohneSchatten=g=>g.traverse(m=>{ if(m.isMesh) m.castShadow=false; });
const lebt=(par,x,y,z)=>{ const g=gruppe(par,x,y,z); g.userData.lebendig=true; return g; };
/* leuchtende Bildfläche (Höhleneingang), Blick nach +z; durch = durchsichtige Ränder */
const schirm=(par,tex,w,h,x,y,z,durch)=>{ const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial(durch?{map:tex,transparent:true,alphaTest:.5,side:THREE.DoubleSide}:{map:tex})); m.position.set(x,y,z); par.add(m); return m; };
/* beleuchtete Bildfläche mit durchsichtigem Rand (gespanntes Fell) */
const fellfeld=(par,tex,w,h,x,y,z)=>{ const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshLambertMaterial({map:tex,transparent:true,alphaTest:.5})); m.position.set(x,y,z); m.receiveShadow=true; par.add(m); return m; };

/* ---------- Bilder ---------- */
/* Fels: Schichten, Flecken und Risse (kachelbar) */
function felsBild(){
  return bild(512,512,(g)=>{ g.fillStyle='rgb(118,100,84)'; g.fillRect(0,0,512,512);
    for(let i=0;i<54;i++){ const y=zufall()*512, hh=5+zufall()*26, v=zufall()-.5; g.fillStyle=v>0?'rgba(255,230,196,'+(v*.22)+')':'rgba(30,18,10,'+(-v*.34)+')'; g.fillRect(0,y,512,hh); }
    for(let i=0;i<300;i++){ const x=zufall()*512, y=zufall()*512, r=3+zufall()*12; g.fillStyle=zufall()>.5?'rgba(150,128,104,.34)':'rgba(48,36,26,.28)'; g.beginPath(); g.ellipse(x,y,r*1.5,r,0,0,7); g.fill(); }
    g.strokeStyle='rgba(28,18,10,.5)'; g.lineWidth=3;
    for(let i=0;i<20;i++){ let x=zufall()*512, y=zufall()*512; g.beginPath(); g.moveTo(x,y); for(let j=0;j<5;j++){ x+=(zufall()-.5)*60; y+=zufall()*44; g.lineTo(x,y); } g.stroke(); } });
}
/* Boden: festgetretene Erde mit Kieseln */
function erdBild(){
  return bild(512,512,(g)=>{ g.fillStyle='#6c5a44'; g.fillRect(0,0,512,512);
    for(let i=0;i<700;i++){ g.fillStyle=['rgba(40,28,18,.24)','rgba(168,142,108,.3)','rgba(94,76,56,.35)'][i%3]; g.fillRect(zufall()*505,zufall()*505,2+zufall()*6,2+zufall()*4); }
    for(let i=0;i<46;i++){ const x=zufall()*500+6, y=zufall()*500+6, r=4+zufall()*9; g.fillStyle='rgba(138,120,98,.5)'; g.beginPath(); g.ellipse(x,y,r*1.3,r,0,0,7); g.fill(); g.strokeStyle='rgba(30,20,12,.4)'; g.lineWidth=2; g.stroke(); } });
}
/* ein Tier als Wandmalerei. Standlinie y, Länge etwa 230 * s, Blick nach rechts bei d = 1 */
function tierMalen(g,art,x,y,s,farbe,d){
  g.save(); g.translate(x,y); g.scale(s*(d||1),s); g.fillStyle=farbe; g.strokeStyle=farbe; g.lineCap='round'; g.lineJoin='round';
  const el=(a,b,rx,ry,r)=>{ g.beginPath(); g.ellipse(a,b,rx,ry,r||0,0,7); g.fill(); };
  const bein=(a,b,w)=>{ g.lineWidth=w; g.beginPath(); g.moveTo(a,b); g.lineTo(a,0); g.stroke(); };
  const linie=(w,pts)=>{ g.lineWidth=w; g.beginPath(); g.moveTo(pts[0],pts[1]); for(let i=2;i<pts.length;i+=2) g.lineTo(pts[i],pts[i+1]); g.stroke(); };
  if(art==='mammut'){
    el(-5,-84,92,58); el(80,-98,40,48); el(42,-130,34,24); [-62,-24,34,66].forEach(a=>bein(a,-44,24));
    g.lineWidth=20; g.beginPath(); g.moveTo(108,-84); g.quadraticCurveTo(136,-34,120,6); g.stroke();
    linie(8,[-92,-90,-110,-60,-104,-30]); el(60,-120,10,16,.4);
    g.strokeStyle='#efe4c8'; g.lineWidth=9; g.beginPath(); g.moveTo(96,-66); g.quadraticCurveTo(160,-44,146,-104); g.stroke();
  } else if(art==='bison'){
    el(0,-72,72,44); el(36,-104,38,30); el(88,-60,28,24); [-48,-24,30,52].forEach(a=>bein(a,-40,18));
    g.strokeStyle='#efe4c8'; g.lineWidth=7; g.beginPath(); g.moveTo(82,-80); g.quadraticCurveTo(96,-108,114,-90); g.stroke();
    linie(7,[-70,-82,-92,-54]);
  } else if(art==='pferd'){
    el(0,-86,64,26); g.beginPath(); g.moveTo(40,-94); g.lineTo(80,-146); g.lineTo(98,-138); g.lineTo(72,-80); g.closePath(); g.fill(); el(106,-140,24,12,.55);
    [-46,-30,36,52].forEach(a=>bein(a,-70,10)); linie(8,[-62,-96,-92,-66,-88,-30]);
  } else if(art==='hirsch'){
    el(0,-88,48,22); g.beginPath(); g.moveTo(34,-96); g.lineTo(70,-142); g.lineTo(84,-134); g.lineTo(60,-84); g.closePath(); g.fill(); el(88,-142,17,10,.5);
    [-34,-20,26,40].forEach(a=>bein(a,-72,8));
    linie(5,[82,-150,70,-186,56,-208]); linie(5,[72,-176,92,-198]); linie(5,[68,-190,50,-176]); linie(5,[86,-150,102,-182,114,-204]); linie(5,[102,-182,84,-190]);
  }
  g.restore();
}
/* Höhlenmalerei: Mammut, Auerochse, Pferd, Hirsch, Punktreihen */
function tierWandBild(){
  return bild(1024,512,(g)=>{ g.fillStyle='#d6bc96'; g.fillRect(0,0,1024,512);
    for(let i=0;i<120;i++){ g.fillStyle=zufall()>.5?'rgba(255,240,210,.16)':'rgba(120,90,60,.12)'; g.beginPath(); g.ellipse(zufall()*1024,zufall()*512,20+zufall()*50,8+zufall()*20,0,0,7); g.fill(); }
    tierMalen(g,'mammut',250,430,1.55,'#3a2418'); tierMalen(g,'bison',720,300,1.25,'#8a3a22'); tierMalen(g,'pferd',590,470,1.05,'#a8501e',-1);
    tierMalen(g,'hirsch',880,480,.95,'#2a2420'); tierMalen(g,'pferd',770,120,.55,'#8a3a22'); tierMalen(g,'hirsch',60,120,.5,'#3a2418',-1);
    g.fillStyle='#a8442a'; for(let i=0;i<9;i++){ g.beginPath(); g.arc(470+i*26,70,7,0,7); g.fill(); } for(let i=0;i<6;i++){ g.beginPath(); g.arc(560+i*26,104,6,0,7); g.fill(); }
    g.strokeStyle='#3a2418'; g.lineWidth=7; g.lineCap='round'; for(let i=0;i<7;i++){ g.beginPath(); g.moveTo(40+i*24,40); g.lineTo(46+i*24,100); g.stroke(); } });
}
/* Handform (offen), Mitte der Handfläche bei (0,0), Finger nach oben */
function handForm(g){
  const teil=(x,y,rx,ry,r)=>{ g.beginPath(); g.ellipse(x,y,rx,ry,r,0,7); g.fill(); };
  teil(0,0,27,31,0); [[-21,-40,7,24,-.3],[-8,-58,7,28,-.1],[7,-60,7,30,.06],[21,-50,7,26,.24]].forEach(a=>teil(a[0],a[1],a[2],a[3],a[4])); teil(-37,-8,8,22,-1.0);
}
function hand(g,x,y,s,r,farbe,negativ,grund){
  g.save(); g.translate(x,y); g.rotate(r); g.scale(s,s);
  if(negativ){ g.shadowColor=farbe; g.shadowBlur=24; g.fillStyle=grund; for(let i=0;i<3;i++) handForm(g); g.shadowBlur=0; g.fillStyle=grund; handForm(g); }
  else { g.fillStyle=farbe; handForm(g); }
  g.restore();
}
function handBild(){
  return bild(768,512,(g)=>{ const grund='#c4a882'; g.fillStyle=grund; g.fillRect(0,0,768,512);
    for(let i=0;i<90;i++){ g.fillStyle=zufall()>.5?'rgba(255,240,210,.18)':'rgba(120,90,60,.14)'; g.beginPath(); g.ellipse(zufall()*768,zufall()*512,16+zufall()*44,7+zufall()*16,0,0,7); g.fill(); }
    const F=['#a8442a','#f4ecd6','#2a2420','#c8843a'];
    [[110,170,.9,-.3],[260,120,.85,.2],[420,190,1.0,0],[580,110,.9,.25],[680,230,.85,-.2],[170,350,.85,.35],[330,380,.95,-.1],[500,360,.9,.15],[650,400,.8,-.3]].forEach((a,i)=>hand(g,a[0],a[1],a[2],a[3],F[i%4],i%3!==2,grund)); });
}
/* Zeichen auf dem gespannten Fell: Sonne, Wellen, Fußspuren, Zickzack, Punkte */
function zeichenBild(){
  return bild(512,460,(g)=>{ g.clearRect(0,0,512,460);
    g.fillStyle='#b88a5a'; g.beginPath(); g.ellipse(256,230,238,210,0,0,7); g.fill();
    for(let i=0;i<260;i++){ const a=zufall()*6.28, r=zufall(), x=256+Math.cos(a)*r*226, y=230+Math.sin(a)*r*198; g.strokeStyle=zufall()>.5?'rgba(255,220,170,.28)':'rgba(70,40,16,.25)'; g.lineWidth=2; g.beginPath(); g.moveTo(x,y); g.lineTo(x+(zufall()-.5)*14,y+6+zufall()*8); g.stroke(); }
    g.strokeStyle='rgba(74,42,16,.7)'; g.lineWidth=8; g.beginPath(); g.ellipse(256,230,232,204,0,0,7); g.stroke();
    g.strokeStyle='#5a2a14'; g.fillStyle='#5a2a14'; g.lineWidth=9; g.lineCap='round'; g.lineJoin='round';
    g.beginPath(); g.arc(130,120,32,0,7); g.stroke(); for(let i=0;i<8;i++){ const a=i*Math.PI/4; g.beginPath(); g.moveTo(130+Math.cos(a)*44,120+Math.sin(a)*44); g.lineTo(130+Math.cos(a)*62,120+Math.sin(a)*62); g.stroke(); }
    [300,332,364].forEach(y=>{ g.beginPath(); g.moveTo(80,y-130); g.quadraticCurveTo(110,y-160,140,y-130); g.quadraticCurveTo(170,y-100,200,y-130); g.stroke(); });
    g.beginPath(); g.moveTo(250,90); g.lineTo(290,150); g.lineTo(330,90); g.lineTo(370,150); g.lineTo(410,90); g.stroke();
    [[300,260],[360,320],[300,370]].forEach(([x,y],i)=>{ g.beginPath(); g.ellipse(x,y,15,19,i*.4,0,7); g.fill(); [-1,0,1].forEach(v=>{ g.beginPath(); g.ellipse(x+v*17,y-27,6,8,v*.3+i*.4,0,7); g.fill(); }); });
    for(let i=0;i<6;i++){ g.beginPath(); g.arc(110+i*34,320,7,0,7); g.fill(); } });
}
/* kleine Kritzelei des Kindes: Striche und eine Sonne */
function kritzelBild(){
  return bild(256,192,(g)=>{ g.fillStyle='#c4a882'; g.fillRect(0,0,256,192); g.strokeStyle='#a8442a'; g.lineWidth=9; g.lineCap='round';
    for(let i=0;i<5;i++){ g.beginPath(); g.moveTo(30+i*18,40); g.lineTo(34+i*18,100); g.stroke(); }
    g.beginPath(); g.arc(170,64,24,0,7); g.stroke(); for(let i=0;i<7;i++){ const a=i*Math.PI/3.5; g.beginPath(); g.moveTo(170+Math.cos(a)*34,64+Math.sin(a)*34); g.lineTo(170+Math.cos(a)*46,64+Math.sin(a)*46); g.stroke(); }
    g.beginPath(); g.moveTo(40,150); g.quadraticCurveTo(100,110,160,150); g.quadraticCurveTo(190,166,220,140); g.stroke(); });
}
/* Blick durch den Höhleneingang: Tundra beim Sonnenaufgang, Mammutherde in der Ferne. Außerhalb des Bogens durchsichtig */
function tundraBild(){
  return bild(1024,576,(g)=>{ g.clearRect(0,0,1024,576);
    const rand=[]; for(let a=0;a<=24;a++){ const w=Math.PI-a*Math.PI/24; rand.push([512+Math.cos(w)*486+(a%2?8:-8)*(zufall()+.3),296-Math.sin(w)*276+(zufall()-.5)*18]); }
    const pfad=()=>{ g.beginPath(); g.moveTo(26,576); rand.forEach(p=>g.lineTo(p[0],p[1])); g.lineTo(998,576); g.closePath(); };
    g.save(); pfad(); g.clip();
    const himmel=g.createLinearGradient(0,0,0,380); himmel.addColorStop(0,'#5a6aa8'); himmel.addColorStop(.5,'#f2a6a0'); himmel.addColorStop(1,'#ffe4a0'); g.fillStyle=himmel; g.fillRect(0,0,1024,400);
    const halo=g.createRadialGradient(700,370,10,700,370,260); halo.addColorStop(0,'rgba(255,248,200,.9)'); halo.addColorStop(1,'rgba(255,230,160,0)'); g.fillStyle=halo; g.fillRect(400,100,600,300);
    g.fillStyle='#fff6c0'; g.beginPath(); g.arc(700,372,62,Math.PI,0); g.fill();
    g.fillStyle='rgba(255,196,190,.8)'; [[200,110,90,18],[420,70,110,16],[860,120,100,18],[130,200,70,12]].forEach(([x,y,rx,ry])=>{ g.beginPath(); g.ellipse(x,y,rx,ry,0,0,7); g.fill(); });
    g.fillStyle='#9a8cb8'; g.beginPath(); g.moveTo(0,380); [[80,300],[170,350],[270,250],[380,360],[470,300],[560,372],[820,330],[900,270],[1000,360],[1024,380]].forEach(p=>g.lineTo(p[0],p[1])); g.lineTo(1024,400); g.lineTo(0,400); g.fill();
    g.fillStyle='#ffffff'; [[270,250],[900,270],[80,300]].forEach(([x,y])=>{ g.beginPath(); g.moveTo(x-34,y+44); g.lineTo(x,y); g.lineTo(x+34,y+44); g.fill(); });
    const boden=g.createLinearGradient(0,380,0,576); boden.addColorStop(0,'#b0a070'); boden.addColorStop(1,'#6a7a3c'); g.fillStyle=boden; g.fillRect(0,376,1024,200);
    g.fillStyle='rgba(255,255,255,.85)'; [[160,470,110,18],[560,520,150,22],[860,440,90,12],[380,420,70,10]].forEach(([x,y,rx,ry])=>{ g.beginPath(); g.ellipse(x,y,rx,ry,0,0,7); g.fill(); });
    for(let i=0;i<140;i++){ g.strokeStyle=i%2?'#7a8a3a':'#8a7a46'; g.lineWidth=2; const x=zufall()*1024, y=400+zufall()*170; g.beginPath(); g.moveTo(x,y); g.lineTo(x+(zufall()-.5)*8,y-8-zufall()*10); g.stroke(); }
    [[330,410],[390,404],[450,414],[290,398],[510,402]].forEach(([x,y],i)=>tierMalen(g,'mammut',x,y,.2+(i%2)*.03,'#3a2a22',i%2?1:-1));
    [[120,420],[620,408]].forEach(([x,y])=>{ g.fillStyle='#34502a'; for(let j=0;j<3;j++){ g.beginPath(); g.moveTo(x-16+j*4,y-j*12); g.lineTo(x+4,y-26-j*12); g.lineTo(x+24-j*4,y-j*12); g.fill(); } });
    g.strokeStyle='#4a3a30'; g.lineWidth=3; [[560,150],[600,176],[520,180]].forEach(([x,y])=>{ g.beginPath(); g.moveTo(x-10,y); g.lineTo(x,y+6); g.lineTo(x+10,y); g.stroke(); });
    g.restore();
    pfad(); g.strokeStyle='#4a3a2c'; g.lineWidth=16; g.stroke(); });
}

/* ---------- Bausteine ---------- */
/* Zahnrad (dreht sich, Achse nach +z), r = Radius, n Zähne */
function zahnrad(par,x,y,z,r,n,farbe){
  const g=lebt(par,x,y,z); flach(walze(g,r,.12,farbe,0,0,0));
  for(let i=0;i<n;i++){ const a=i*Math.PI*2/n; box(g,r*.32,r*.3,.12,farbe,Math.cos(a)*r*1.02,Math.sin(a)*r*1.02,0).rotation.z=a; }
  verschmelze(g); return g;
}
/* Zeitkreis: leuchtender Ring mit acht kleinen Zahnrädern um ein großes in der Mitte. tempo.v steuert die Drehung */
function zeitkreis(par,k,x,y,z,r,tempo){
  const g=gruppe(par,x,y,z), blau=mat(NEONBLAU,{emissive:0x2c9cc8}), violett=mat(NEONVIOLETT,{emissive:0x6a3ab8}), rad=[];
  ring(g,r,r*.07,blau,0,0,0);
  hell(ball(g,r*.97,basis(0x6ad8ff,{transparent:true,opacity:.2,depthWrite:false}),0,0,-.03,1,1,.03));
  rad.push({ g:zahnrad(g,0,0,.03,r*.3,10,violett), d:1, s:.9 });
  for(let i=0;i<8;i++){ const a=i*Math.PI/4+Math.PI/8; rad.push({ g:zahnrad(g,Math.cos(a)*r*.68,Math.sin(a)*r*.68,.03,r*.2,8,i%2?blau:violett), d:i%2?-1:1, s:1.3 }); }
  rad.forEach(o=>o.w=0);
  k.anim.push((t,dt)=>{ rad.forEach(o=>{ o.w+=(dt||.016)*o.s*tempo.v; o.g.rotation.z=o.d*o.w; }); });
  return g;
}
/* Felsblock aus Kugeln, mit Hindernis */
function felsblock(par,k,x,z,r,h){
  const g=gruppe(par,x,0,z);
  ball(g,r,HOEHLE,0,h*.38,0,1.1,h/r*.5,1); ball(g,r*.62,STEIN2,r*.7,h*.24,r*.3,1,.8,1); ball(g,r*.5,HOEHLE2,-r*.6,h*.2,-r*.3,1,.9,1); ball(g,r*.34,STEIN,-r*.1,h*.78,r*.2,1,.8,1);
  ZR.sparsam(g); k.kreis(x,z,r*.95); return g;
}
/* Tropfstein-Gruppe: spitze Kegel in Creme und Beige, mit Hindernis */
function tropfsteine(par,k,x,z,n,gr){
  const g=gruppe(par,x,0,z);
  for(let i=0;i<n;i++){ const a=i*2.4, d=i?(.35+(i%3)*.18)*gr:0, hh=(.9+((i*37)%9)/9*1.3)*gr, rr=(.2+((i*17)%5)*.04)*gr;
    kegel(g,rr,hh,[0xd6c8ac,0xc4b496,0xe2d6bc][i%3],Math.cos(a)*d,hh/2,Math.sin(a)*d); }
  verschmelze(g); k.kreis(x,z,.9*gr); return g;
}
/* Kristalle: kühle, kompakte Prismen mit blassem Schein (keine Flamme), mit Hindernis */
function kristalle(par,k,x,z,gr,farbe,emi){
  const g=gruppe(par,x,0,z), m=mat(farbe||0x9ad8e8,{emissive:emi||0x3a8aa0});
  ball(g,.5*gr,HOEHLE2,0,.18*gr,0,1.3,.5,1.1);
  [[0,.55,0,.12,1.0,0,0],[.28,.4,.1,.1,.75,.4,-.3],[-.26,.38,-.08,.1,.7,-.45,.25],[.06,.34,.3,.09,.6,.2,.5],[-.12,.32,-.28,.09,.58,-.3,-.5]].forEach(e=>{
    const c=rohr(g,e[3]*gr*.8,e[3]*gr*.8,e[4]*gr*.7,m,e[0]*gr,e[1]*gr*.8+.2*gr,e[2]*gr,6); c.rotation.z=e[5]; c.rotation.x=e[6]; c.castShadow=false; });
  verschmelze(g); schein(g,'rgba(170,210,255,.28)',0,.5*gr,0,1.3*gr); k.kreis(x,z,.62*gr); return g;
}
/* Leuchtpilze: kleine mintgrüne Schirmchen, die leuchten */
function pilze(par,x,z,n){
  const g=gruppe(par,x,0,z), m=mat(0x8af0d8,{emissive:0x30a888});
  for(let i=0;i<n;i++){ const a=i*2.1, d=i?.22+(i%2)*.14:0, hh=.16+(i%3)*.1; walze(g,.03,hh,0xdad0b8,Math.cos(a)*d,hh/2,Math.sin(a)*d); hell(ball(g,.1+(i%2)*.03,m,Math.cos(a)*d,hh+.02,Math.sin(a)*d,1,.55,1)); }
  verschmelze(g); return g;
}
/* Fellteppich: flach auf dem Boden, mit dunklen Flecken */
function fellteppich(par,x,z,rx,rz,dreh,farbe){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh||0;
  ball(g,1,farbe,0,.03,0,rx,.035,rz); ball(g,1,0x6a4a2a,0,.028,0,rx*1.06,.02,rz*1.06);
  [[-.4,.1,.16],[.3,-.25,.2],[.45,.3,.14],[-.1,-.4,.15],[.0,.35,.12]].forEach(e=>ball(g,1,FELL2,e[0]*rx,.06,e[1]*rz,e[2]*rx,.02,e[2]*rz*1.2));
  [[1,0],[-1,0],[0,1],[0,-1]].forEach(e=>ball(g,.2,farbe,e[0]*rx*.98,.04,e[1]*rz*.98,1,.18,1));
  verschmelze(g); ohneSchatten(g); return g;
}
/* Pelz für Steinzeitfiguren: Kragen, Saum und Gürtel */
function pelz(f,rock){
  const g=gruppe(f.rumpf,0,0,0);
  ball(g,.27,FELL2,0,1.48,0,1.3,.45,1.15); rohr(g,.25,.26,.1,ROTOCKER,0,1.02,0,14);
  if(rock) rohr(g,.5,.52,.14,FELL2,0,.14,0,14); else [-1,1].forEach(v=>rohr(g,.14,.15,.1,FELL2,v*.17,.26,0,10));
  [-1,1].forEach(v=>ball(g,.1,FELL2,v*.3,1.4,0,1,.7,1));
  verschmelze(g);
}
/* Höhlenhund-Welpe (vierbeinig, läuft den Weg ab, wedelt mit dem Schwanz) */
function welpe(k,weg){
  const g=gruppe(k.scene,0,0,0), F=0xb89a78, D=0x7a5c40, W=0xf0e4cc, rumpf=gruppe(g,0,0,0); g.userData.lebendig=true;
  ball(rumpf,.3,F,0,.38,0,1.45,.85,.85); ball(rumpf,.2,D,-.05,.5,0,1.5,.5,.8); ball(rumpf,.22,W,.14,.28,0,1.1,.7,.8);
  ball(rumpf,.25,F,.46,.6,0,1,1,.95); ball(rumpf,.13,W,.66,.52,0,1,.7,.9); ball(rumpf,.04,SCHWARZ,.77,.55,0);
  [-1,1].forEach(v=>{ ball(rumpf,.035,SCHWARZ,.62,.67,v*.1); const o=ball(rumpf,.11,D,.4,.74,v*.2,.5,1,.8); o.rotation.x=v*.5; });
  ball(rumpf,.06,0xe88a96,.7,.43,0,1.1,.4,.8);
  const schwanz=gruppe(rumpf,-.42,.46,0); schwanz.userData.lebendig=true; strich(schwanz,[0,0,0],[-.2,.22,0],.05,F); ball(schwanz,.06,W,-.22,.24,0);
  verschmelze(rumpf);
  const beine=[[.3,.13],[.3,-.13],[-.27,.13],[-.27,-.13]].map(p=>{ const b=gruppe(g,p[0],.34,p[1]); walze(b,.055,.32,F,0,-.16,0); ball(b,.075,W,.02,-.32,0,1.2,.6,1); return b; });
  k.anim.push(t=>{ beine.forEach((b,i)=>b.rotation.z=Math.sin(t*9+(i%3?3.14:0))*.5); schwanz.rotation.y=Math.sin(t*16)*.6; rumpf.rotation.z=Math.sin(t*9)*.03; });
  laeufer(k,g,weg,1.3,0,9);
  return g;
}
/* Mammutbaby, Plüschtier-Größe, steht am Rand und wedelt mit dem Rüssel */
function mammutbaby(k,x,z,dreh){
  const g=gruppe(k.scene,x,0,z), FE=0x7a4a28, FD=0x5a3418; g.rotation.y=dreh; g.userData.lebendig=true;
  const rumpf=gruppe(g,0,0,0);
  ball(rumpf,.5,FE,0,.62,0,.95,.9,1.15); ball(rumpf,.38,FE,0,.98,.36,1,1.05,.95); ball(rumpf,.26,FD,0,1.28,.38,1,.8,1);
  ball(rumpf,.4,FD,0,.38,0,1.02,.35,1.2);
  [-1,1].forEach(v=>{ ball(rumpf,.22,FD,v*.36,1.02,.28,.3,1,.9); ball(rumpf,.045,SCHWARZ,v*.17,1.04,.7); kegel(rumpf,.04,.2,KNOCHEN,v*.16,.78,.7).rotation.x=Math.PI/2+.3; });
  ball(rumpf,.24,FD,0,.5,-.52,.7,.8,.7);
  verschmelze(rumpf);
  const beine=[[.28,.28],[-.28,.28],[.28,-.3],[-.28,-.3]].map(p=>{ const b=gruppe(g,p[0],.4,p[1]); walze(b,.13,.42,FD,0,-.2,0); ball(b,.14,FE,0,-.4,0,1,.5,1.1); return b; });
  const ruessel=gruppe(g,0,.86,.72); ruessel.userData.lebendig=true;
  strich(ruessel,[0,0,0],[0,-.24,.1],.09,FE); strich(ruessel,[0,-.24,.1],[0,-.46,.06],.075,FE); ball(ruessel,.07,FD,0,-.5,.06);
  k.anim.push(t=>{ ruessel.rotation.z=Math.sin(t*3.2)*.45; ruessel.rotation.x=-.2+Math.sin(t*3.2+1)*.25; beine[0].rotation.x=Math.sin(t*1.5)*.05; g.position.y=Math.abs(Math.sin(t*3.2))*.012; });
  return g;
}
/* Fledermaus: kreist unter der Decke */
function fledermaus(k,cx,cy,cz,rx,rz,sp,ph){
  const g=gruppe(k.scene,cx,cy,cz); g.userData.lebendig=true; const F=0x2a2220;
  ball(g,.1,F,0,0,0,1.3,.8,.8); ball(g,.07,F,.12,.02,0); [-1,1].forEach(v=>kegel(g,.025,.06,F,.14,.09,v*.03));
  const fl=[-1,1].map(v=>{ const f=gruppe(g,0,.02,v*.05); ball(f,.12,0x3a302c,0,0,v*.16,1.4,.1,1.5); return f; });
  k.anim.push(t=>{ const u=t*sp+ph; g.position.set(cx+Math.cos(u)*rx,cy+Math.sin(u*2)*.3,cz+Math.sin(u)*rz); g.rotation.y=Math.atan2(-Math.cos(u)*rz,-Math.sin(u)*rx);
    fl.forEach((f,i)=>f.rotation.x=(i?1:-1)*(.2+Math.abs(Math.sin(t*13+ph))*.85)); });
}

/* ---------- Ausgang: Felsspalte mit Zeitkreis ---------- */
function baueTuer(k,sc,hinten,fels){
  const Z=HINTEN, tief=7.4, g=gruppe(hinten,0,0,0), tempo={ v:1 };
  /* Gang hinter der Spalte: Felswände, Boden, Rückwand mit großem Zeitkreis */
  ZR.mauer(hinten,fels,.5,H,tief,AX-2.05,H/2,Z-tief/2); ZR.mauer(hinten,fels,.5,H,tief,AX+2.05,H/2,Z-tief/2); ZR.mauer(hinten,fels,4.6,H,.5,AX,H/2,Z-tief-.25);
  box(g,3.6,.1,tief,0x6a5848,AX,-.04,Z-tief/2);
  { const gl=new THREE.Mesh(new THREE.PlaneGeometry(3.4,5.6),new THREE.MeshBasicMaterial({map:leuchtBild('rgba(120,210,255,.5)'),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending})); gl.rotation.x=-Math.PI/2; gl.position.set(AX,.04,Z-tief/2); hinten.add(gl); }
  [-1,1].forEach(v=>[-5.6,-3.4].forEach(dz=>{ const s=kegel(g,.2,.9,HOEHLE2,AX+v*1.55,H-.45-1.1,Z+dz*.3); s.rotation.x=Math.PI; }));
  [-1.2,-.4,.4,1.2].forEach(dx=>{ const s=kegel(g,.15,.5,HOEHLE2,AX+dx,4.45,Z+.1); s.rotation.x=Math.PI; });
  zeitkreis(g,k,AX,2.35,Z-tief+.05,1.55,tempo);
  const licht=new THREE.PointLight(0x7ac8ff,.4,12,1.5); licht.position.set(AX,2.6,Z-4.4); sc.add(licht);
  verschmelze(g);
  /* Felsplatte vor der Spalte, trägt einen kleinen Zeitkreis (sinkt beim Öffnen in den Boden) */
  const platte=lebt(hinten,AX,0,Z-.12), korper=gruppe(platte,0,0,0);
  box(korper,3.7,4.8,.4,0x8a7a68,0,2.4,0); [[.8,.5,.3],[1.9,.9,.2],[3.1,.6,.35],[4.2,.7,.25]].forEach(e=>box(korper,3.74,e[2]*.2+.05,.44,0x76665a,0,e[0],0));
  box(korper,.3,4.6,.46,HOEHLE,-1.7,2.4,0); box(korper,.3,4.6,.46,HOEHLE,1.7,2.4,0);
  verschmelze(korper);
  const emb=gruppe(platte,0,2.4,.24), tp2={ v:1 }; zeitkreis(emb,k,0,0,0,1.1,tp2);
  /* Zahlenschloss gut sichtbar rechts daneben auf einer Steinplatte */
  const zs=gruppe(hinten,AX+4.4,0,Z);
  box(zs,2.2,1.8,.16,HOEHLE2,0,1.9,.08); box(zs,2.3,.12,.2,KNOCHEN,0,2.84,.1); box(zs,2.3,.12,.2,KNOCHEN,0,.98,.1); [-1,1].forEach(v=>walze(zs,.07,.3,KNOCHEN,v*1.0,.9,.12));
  const s=ZR.zahlenschloss(zs,0,1.88,.26); s.scale.setScalar(1.35); verschmelze(zs);
  const glanz=schein(hinten,'rgba(255,225,110,.4)',AX+4.4,1.9,Z+.8,1.4);
  k.kasten(AX,-13.0,3.8,1.2);
  return ausgang(k,{ name:'Felsspalte mit Zeitkreis', einfach:'Zeit-Kreis', steh:[AX,-11.2], durch:[AX,-19.4], losNach:1.7,
    treffer:{x:AX,y:2.3,z:-12.9,b:3.9,h:4.6,t:1.4}, schildOben:[AX,5.5,-12.7], glanz:[AX,2.3,-12.4],
    bewege:(auf,t)=>{ const w=Math.max(0,Math.min(1,(auf-.04)/.8)), e=w*w*(3-2*w); platte.position.y=-5.0*e; tempo.v=1+3*e; tp2.v=1+2*auf;
      licht.intensity=.4+.9*e; glanz.visible=auf<.05; } });
}

/* ---------- Raum ---------- */
function baue(k){
  const sc=k.scene, fels=felsBild();
  const h=ZR.huelle(k,{ B,T,H, himmelLicht:0xffe6c4, grund:0x5a4630, staerke:.74, sonne:0xffe0b0, sonneStaerke:.26,
    wandBild:fels, bodenBild:erdBild(), bodenWdh:[B/9,T/9], leiste:HOEHLE2, sockel:0, oeffnung:{x:AX,b:3.6,h:4.7} });
  sc.background=new THREE.Color(0x120e0a);
  const hinten=h.hinten, links=h.links, rechts=h.rechts, Z=HINTEN;
  const tuer=baueTuer(k,sc,hinten,fels);

  /* ---------- Wände: Zacken (Tropfsteine an der Decke) und Felsbuckel ---------- */
  const FARBEN=[0x8a7a68,0x9a8a74,0x6e5e4e,0xa89880];
  const zacken=(par,laenge,setze,von,bis,n)=>{ const L=[]; for(let i=0;i<n;i++){ const u=von+(i+.5)*(bis-von)/n+(zufall()-.5)*.8, len=.7+zufall()*1.6, r=.14+zufall()*.2, p=setze(u); L.push([p[0],H-len/2+.05,p[1],r,len,r,FARBEN[i%4],0,Math.PI,0]); } ZR.viele(par,GEO.cone,L); };
  zacken(hinten,B,u=>[u,Z+.2],-17.4,17.4,44); zacken(links,T,u=>[-B/2+.2,u],-12.8,12.8,34); zacken(rechts,T,u=>[B/2-.2,u],-12.8,12.8,34);
  const buckel=(par,setze,zonen,n,seite)=>{ const L=[]; for(let i=0;i<n;i++){ const hoch=i%2===0, zone=zonen[i%zonen.length], u=zone[0]+zufall()*(zone[1]-zone[0]), y=hoch?5.3+zufall()*2.2:.4+zufall()*3.4;
      if(!hoch && !zone[2]) continue; const r=.5+zufall()*1.0, p=setze(u,r); const hg=r*(.7+zufall()*.5); L.push(seite?[p[0],y,p[1],r*.5,hg,r,FARBEN[i%4]]:[p[0],y,p[1],r,hg,r*.5,FARBEN[i%4]]); } ZR.viele(par,GEO.sph,L); };
  buckel(hinten,(u,r)=>[u,Z-.1],[[-17.6,17.6,false],[-17.8,-16.0,true],[3.2,6.2,true]],36,false);
  buckel(links,(u,r)=>[-B/2-.05,u],[[-12.8,12.8,false],[-12.5,-4.0,true],[9.4,12.5,true]],30,true);
  buckel(rechts,(u,r)=>[B/2+.05,u],[[-12.8,12.8,false],[-12.5,-10.4,true],[-2.5,12.5,true]],30,true);
  /* Kind-Kritzelei an der Rückwand */
  ZR.tafel(hinten,kritzelBild(),1.5,1.1,-13.2,1.75,Z+.04);

  /* ---------- Höhleneingang in der linken Wand: Blick auf die Tundra ---------- */
  { const LX=-B/2, m=schirm(links,tundraBild(),9.8,5.5,LX+.07,3.05,2.6,true); m.rotation.y=Math.PI/2;
    const zk=gruppe(links,0,0,0);
    [[-2.4,5.5],[0,6.0],[2.5,6.0],[5.2,5.8],[7.4,5.4]].forEach(e=>{ const s=kegel(zk,.28,.9,0x8a7a68,LX+.35,e[1]+.35,e[0]+.2); s.rotation.x=Math.PI; });
    ZR.viele(zk,GEO.sph,[[LX+.5,.5,-2.3,.7,.6,.5,0x8a7a68],[LX+.5,.4,7.6,.8,.7,.5,0x76665a],[LX+.5,5.6,-2.2,.6,.9,.5,0x9a8a74],[LX+.5,5.6,7.4,.6,.9,.5,0x9a8a74]]);
    verschmelze(zk);
    const tl=new THREE.PointLight(0xfff0d0,.95,18,1.4); tl.position.set(-15.2,4.2,2.6); sc.add(tl);
    const fl=new THREE.Mesh(new THREE.PlaneGeometry(11,9),new THREE.MeshBasicMaterial({map:leuchtBild('rgba(255,236,190,.34)'),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending})); fl.rotation.x=-Math.PI/2; fl.position.set(-13,.05,2.6); sc.add(fl);
    /* Schneewehen am Eingang */
    ZR.viele(sc,GEO.sph,[[-17.0,.1,-1.4,.9,.18,.8,0xf0f4f8],[-16.6,.1,2.5,1.0,.2,1.2,0xe8eef4],[-16.9,.1,6.4,.8,.16,.9,0xf0f4f8],[-15.6,.07,4.2,.5,.12,.5,0xe8eef4]]); }

  /* ---------- Felsen, Tropfsteine, Kristalle, Pilze, Säule, Becken ---------- */
  const dek=gruppe(sc,0,0,0);
  felsblock(dek,k,-16.6,-12.2,1.0,1.7); felsblock(dek,k,16.9,-12.3,1.0,1.6);
  tropfsteine(dek,k,2.8,-12.6,6,1.0); tropfsteine(dek,k,17.0,-9.6,5,.75); tropfsteine(dek,k,17.2,5.8,5,.8);
  kristalle(dek,k,16.9,-10.3,1.2,0x9ad8e8,0x3a8aa0); kristalle(dek,k,-16.6,-10.0,1.0,0xc0a0f0,0x6a4aa8);
  { const l=new THREE.PointLight(0xa8d8ff,.5,14,1.5); l.position.set(15.4,2.3,-10.8); sc.add(l); const l2=new THREE.PointLight(0xc8a8ff,.4,12,1.5); l2.position.set(-14.8,2.2,-9.8); sc.add(l2); }
  pilze(dek,-15.4,-1.6,6); pilze(dek,-17.0,-5.6,5); pilze(dek,1.2,-12.8,4); pilze(dek,17.1,2.6,5);
  /* Säule aus Tropfstein (Spitze von unten trifft Spitze von oben) */
  { const x=15.8, z=-1.2, g=gruppe(sc,x,0,z); kegel(g,.85,4.2,0x6e5e4e,0,2.1,0); const o=kegel(g,.85,4.2,0x62544a,0,H-2.1,0); o.rotation.x=Math.PI; walze(g,.34,2.4,0x6a5a4a,0,4.0,0); verschmelze(g); k.kreis(x,z,.8); k.verdecker(g,x,z,.9); }
  /* kleines Felsbecken mit Wasser, ein Tropfen fällt von einer Zacke darüber */
  { const x=-16.6, z=-3.2, g=gruppe(sc,x,0,z);
    for(let i=0;i<9;i++){ const a=i*.7; ball(g,.26,i%2?STEIN2:HOEHLE,Math.cos(a)*.78,.16,Math.sin(a)*.78,1,.7,1); }
    hell(walze(g,.75,.04,basis(0x4a8ab0,{transparent:true,opacity:.8}),0,.1,0)); k.kreis(x,z,.95);
    const sp=kegel(sc,.2,1.4,0x9a8a74,x,H-.7,z); sp.rotation.x=Math.PI;
    const tropf=ball(sc,.05,0xbfe4ff,x,H-1.5,z), kr=flach(ring(sc,.2,.02,0xbfe4ff,x,.13,z)); kr.rotation.x=-Math.PI/2; kr.visible=false; tropf.castShadow=false;
    tropf.userData.lebendig=true; kr.userData.lebendig=true;
    k.anim.push(t=>{ const u=(t%2.6)/2.6; if(u<.6){ const f=u/.6; tropf.visible=true; kr.material.opacity=1; tropf.position.y=H-1.5-(H-1.7)*f*f; kr.visible=false; } else { tropf.visible=false; kr.visible=true; const w=(u-.6)/.4; kr.scale.setScalar(.4+w*2.2); kr.material.opacity=1-w; kr.material.transparent=true; } }); verschmelze(g); }
  /* Fellteppiche, flach am Boden */
  fellteppich(sc,-13.5,-4.0,1.5,.8,.2,0xa87a4a); fellteppich(sc,4.5,-1.2,1.5,.85,-.15,0x9a6e42); fellteppich(sc,6.8,5.2,1.3,.8,.3,0xb08050);
  /* kleine Kiesel am Boden */
  { const L=[]; for(let i=0;i<150;i++){ const x=(zufall()-.5)*(B-3), z=(zufall()-.5)*(T-3); L.push([x,.04,z,.07+zufall()*.1,.04,.06+zufall()*.08,[0x8a8478,0x6a6258,0x9a9084][i%3],zufall()*3]); } ZR.viele(sc,GEO.sph,L); }
  /* Farbtöpfchen und Muschel beim malenden Kind (klein, fest) */
  { const x=-12.4, z=-12.0, g=gruppe(sc,x,0,z); rohr(g,.16,.12,.14,0x9a5a3a,0,.07,0,10); walze(g,.14,.02,ROTOCKER,0,.14,0); ball(g,.12,KNOCHEN,.4,.05,.1,1.2,.4,1); verschmelze(g); }
  verschmelze(dek); ohneSchatten(dek);
  [hinten,links,rechts].forEach(g=>ohneSchatten(g));

  /* ---------- Leben ---------- */
  const leute=gruppe(sc,0,0,0);
  /* Kind malt an der Rückwand, Arm geht auf und ab */
  { const f=ZR.kind(k,leute,-13.2,-12.0,Math.PI,{ farbe:FELL, hose:FELL2, haar:KOHLE, schuh:FELL2, ruhig:true, phase:1 }); pelz(f,false); ball(f.armR,.08,ROTOCKER,.16,-.6,.02);
    k.kreis(-13.2,-12.0,.4);
    k.anim.push(t=>{ f.armR.rotation.x=-2.5+Math.sin(t*5)*.22; f.armR.rotation.z=Math.sin(t*2.5)*.15; f.kopf.rotation.x=-.2; f.kopf.rotation.y=Math.sin(t*.7)*.15; }); }
  /* Erwachsene sortiert Beeren auf einem Blatt, beugt sich leicht vor */
  { const f=ZR.person(k,leute,-9.2,9.4,-Math.PI/2,{ farbe:FELL, rock:true, haar:KOHLE, schuh:FELL2, ruhig:true }); pelz(f,true); ball(f.armR,.07,ROT,.16,-.6,.02);
    k.kreis(-9.2,9.4,.45);
    const bl=gruppe(sc,-10.2,0,9.4); ball(bl,.5,LAUB,0,.03,0,1,.07,.8); ball(bl,.4,LAUB2,.1,.05,.1,.8,.05,.6);
    [[ROT,-.12,-.08],[ROT,-.02,.1],[0x4a3a98,.12,-.1],[0x4a3a98,.04,.0],[ROT,.2,.08],[0x7a2a6a,-.2,.12],[0x4a3a98,-.04,-.2]].forEach(e=>ball(bl,.065,e[0],e[1],.1,e[2]));
    verschmelze(bl); k.kreis(-10.2,9.4,.35);
    k.anim.push(t=>{ f.rumpf.rotation.x=.16; f.kopf.rotation.x=.4+Math.sin(t*.9)*.08; f.armR.rotation.x=-.85+Math.sin(t*3)*.35; f.armL.rotation.x=-.55+Math.sin(t*3+2)*.25; }); }
  welpe(k,[[-6.8,5.4],[-1.6,5.4],[-1.6,8.4],[-6.8,8.4]]);
  mammutbaby(k,16.2,9.8,-1.2); k.kreis(16.2,9.8,.7);
  fledermaus(k,-2,6.2,-2,7,5,.5,0); fledermaus(k,8,6.8,2,6,6,.42,2.5);

  return { tuer, start:[2.0,4.0] };
}

/* Verstecke für den Edelstein (frei und erreichbar) */
const verstecke=[[-15.4,-11.0],[-10.4,-11.6],[-0.8,-9.2],[6.6,-12.4],[12.6,-12.2],[14.8,-9.0],[-17.0,-8.4],[-10.2,-3.0],[-8.4,-9.6],[0.6,-5.0],
  [8.6,-4.0],[15.4,-4.6],[-16.6,1.6],[-9.4,5.6],[1.6,1.0],[9.0,1.4],[16.6,2.0],[-14.6,12.0],[-2.4,12.2],[11.4,12.0]];

/* Gegenstände: Reihenfolge = ort 1 bis 10. steh = Platz der Figur davor, treffer = Tippfläche [Breite, Höhe, Tiefe] */
const gegenstaende=[
  { x:-8.0, z:HINTEN, wand:'hinten', steh:[-8.0,-11.3], kasten:[6.6,1.2], treffer:[6.5,3.5,.7], trefferY:1.3, baue(g){ /* 1 Höhlenmalerei mit Tieren */
      box(g,6.7,3.5,.14,0x7a6850,0,3.05,.07); ZR.tafel(g,tierWandBild(),6.3,3.2,0,3.05,.15);
      box(g,6.9,.2,.5,HOEHLE2,0,1.2,.25); ball(g,.12,OCKER,-2.2,1.38,.3,1,.7,1); ball(g,.1,ROTOCKER,-1.9,1.36,.24,1,.7,1); ball(g,.1,KOHLE,2.0,1.36,.3,1.1,.6,.8); ball(g,.12,KNOCHEN,2.5,1.34,.28,1.2,.4,1); } },
  { x:-1.5, z:HINTEN, wand:'hinten', steh:[-1.5,-11.3], kasten:[4.8,1.2], treffer:[4.7,3.0,.7], trefferY:1.55, baue(g){ /* 2 Handabdrücke an der Felswand */
      box(g,4.8,3.1,.14,0x7a6850,0,3.05,.07); ZR.tafel(g,handBild(),4.5,2.9,0,3.05,.15);
      box(g,5.0,.2,.5,HOEHLE2,0,1.45,.25); [[-1.5,ROTOCKER],[-.5,WEISS],[.5,KOHLE],[1.5,OCKER]].forEach(e=>{ rohr(g,.16,.11,.12,0x8a6a4a,e[0],1.61,.3,10); walze(g,.13,.02,e[1],e[0],1.68,.3); }); } },
  { x:-13.5, z:-7.5, r:2.1, steh:[-13.5,-4.7], treffer:[3.6,3.4,3.2], baue(g){ /* 3 Fellzelt */
      kegel(g,2.0,3.3,FELL,0,1.65,0); kegel(g,2.1,1.0,FELL2,0,.5,0); kegel(g,1.5,1.2,0x9c6a3c,0,1.7,0);
      [[-.5,2.9,0,.3,4.2,.1],[.5,2.9,.1,-.3,4.2,0],[0,2.9,-.5,.05,4.1,.4]].forEach(e=>{ strich(g,[e[0],e[1],e[2]],[e[3],e[4],e[5]],.05,HOLZ2); ball(g,.07,HOLZ2,e[3],e[4],e[5]); });
      ball(g,.62,0x1a1208,0,.95,1.4,1,1.5,.3);
      [-1,1].forEach(v=>{ const f=box(g,.85,1.9,.08,FELL2,v*.78,.95,1.26); f.rotation.y=-v*.45; f.rotation.x=-.45; });
      for(let i=0;i<12;i++){ const a=i*Math.PI/6+.2; ball(g,.2,i%2?STEIN2:HOEHLE,Math.cos(a)*2.15,.12,Math.sin(a)*2.15,1,.6,1); }
      [[.3,1.8],[2.2,1.3],[3.9,2.2],[5.2,.9],[.9,2.6],[4.6,1.6]].forEach(e=>{ const R=2.0*(1-e[1]/3.3)*.98; ball(g,.22,FELL2,Math.cos(e[0])*R,e[1],Math.sin(e[0])*R,1,.6,1); }); } },
  { x:-6.3, z:-7.0, steh:[-6.3,-4.6], kasten:[3.0,1.4], treffer:[3.0,1.8,1.4], baue(g){ /* 4 Steinwerkbank */
      box(g,3.0,.22,1.2,0x9a9084,0,1.0,0); box(g,.7,.9,.9,STEIN2,-1.0,.45,0); box(g,.7,.9,.9,STEIN2,1.0,.45,0); box(g,3.04,.05,1.24,0x86807a,0,.89,0);
      [[-.9,.1,.4],[-.3,.2,-.3],[.5,-.3,.9]].forEach(e=>{ ball(g,.2,0x8a8478,e[0],1.14,e[1],1,.16,.66).rotation.y=e[2]; });
      box(g,.5,.03,.12,0x6a6a62,.9,1.14,.2).rotation.y=.4; box(g,.4,.03,.1,0x6a6a62,1.0,1.14,-.2).rotation.y=-.3; ball(g,.14,0x7a7468,.3,1.22,-.3); ball(g,.12,0x4a4a52,-1.3,1.18,-.2); ball(g,.1,0x4a4a52,-1.15,1.17,-.35);
      quer(walze(g,.05,.8,KNOCHEN,.1,1.14,.3)).rotation.y=.3; ball(g,.07,KNOCHEN,-.3,1.16,.32);
      for(let i=0;i<12;i++){ const a=i*2.1; box(g,.06,.02,.04,i%2?0x7a7468:0x4a4a52,Math.cos(a)*(1.0+i*.05),.02,.9+Math.sin(a)*.3).rotation.y=a; }
      box(g,.5,.4,.5,STEIN,1.9,.2,.6); } },
  { x:4.5, z:-5.0, r:2.1, steh:[4.5,-2.0], treffer:[3.8,2.4,3.8], baue(g,k){ /* 5 Steinkreis mit Leuchtlaterne */
      for(let i=0;i<8;i++){ const a=i*Math.PI/4, hh=1.0+(i%3)*.3, s=box(g,.6,hh,.42,i%2?STEIN:STEIN2,Math.cos(a)*1.7,hh/2,Math.sin(a)*1.7); s.rotation.y=-a+.2; ball(g,.26,i%2?STEIN2:STEIN,Math.cos(a)*1.7,hh,Math.sin(a)*1.7,1,.5,.8); }
      ball(g,1.3,0x7a6a58,0,.02,0,1,.03,1); walze(g,.32,.9,STEIN2,0,.45,0); walze(g,.4,.07,STEIN,0,.93,0);
      const lampe=mat(0xfff0b8,{emissive:0xe0b050}); hell(ball(g,.3,lampe,0,1.38,0,1,1.15,1));
      for(let i=0;i<6;i++){ const a=i*Math.PI/3; box(g,.05,.66,.05,HOLZ2,Math.cos(a)*.32,1.38,Math.sin(a)*.32); }
      rohr(g,.34,.34,.06,HOLZ2,0,1.04,0,10); kegel(g,.38,.3,HOLZ2,0,1.86,0); ring(g,.1,.02,HOLZ2,0,2.1,0);
      const gl=schein(g,'rgba(255,214,120,.65)',0,1.38,0,3.4);
      const l=new THREE.PointLight(0xffc878,1.0,16,1.4); l.position.set(0,1.5,0); g.add(l);
      const bp=new THREE.Mesh(new THREE.PlaneGeometry(7,7),new THREE.MeshBasicMaterial({map:leuchtBild('rgba(255,200,120,.38)'),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending})); bp.rotation.x=-Math.PI/2; bp.position.y=.05; g.add(bp);
      k.anim.push(t=>{ l.intensity=1.0+Math.sin(t*2.2)*.07; gl.material.opacity=.92+Math.sin(t*2.2)*.06; }); } },
  { x:18.0, z:-6.5, wand:'rechts', dreh:-Math.PI/2, steh:[16.0,-6.5], kasten:[.9,3.8], treffer:[3.8,3.8,.8], trefferY:.9, baue(g){ /* 6 gespanntes Fell mit Zeichen */
      [-1.75,1.75].forEach(v=>box(g,.16,4.4,.16,HOLZ2,v,2.2,.16)); box(g,3.7,.14,.14,HOLZ2,0,1.2,.16); box(g,3.7,.14,.14,HOLZ2,0,4.1,.16);
      ball(g,1.62,FELL2,0,2.65,.2,1,.9,.03); fellfeld(g,zeichenBild(),3.1,2.8,0,2.65,.26);
      [[.2,1.3],[.5,1.3],[-.2,1.3],[.2,-1.3],[-.2,-1.3],[.5,-1.3]].forEach(e=>{ const a=e[0]*Math.PI, ox=Math.cos(a)*1.45*(e[1]>0?1:-1), oy=2.65+Math.sin(a)*1.3; strich(g,[ox,oy,.26],[e[1]>0?1.75:-1.75,oy,.18],.018,CREME); });
      [-.9,0,.9].forEach(x=>{ strich(g,[x,3.95,.26],[x,4.1,.18],.018,CREME); strich(g,[x,1.35,.26],[x,1.2,.18],.018,CREME); });
      ball(g,.07,KNOCHEN,-1.75,4.4,.16); ball(g,.07,KNOCHEN,1.75,4.4,.16); } },
  { x:-12.6, z:9.2, r:.9, steh:[-12.6,11.1], treffer:[1.6,1.5,1.6], baue(g){ /* 7 Korb mit Beeren und Nüssen */
      rohr(g,.55,.72,.7,0xb88a48,0,.35,0,18); [.12,.3,.5,.68].forEach((y,i)=>{ const r=ring(g,.56+y*.24,.04,i%2?0x9a7236:0xc89a58,0,y,0); r.rotation.x=Math.PI/2; });
      [-1,1].forEach(v=>ring(g,.12,.03,0x9a7236,v*.72,.5,0).rotation.y=Math.PI/2);
      walze(g,.7,.04,0x5a4020,0,.7,0);
      const F=[0xd02a3a,0x4a3a98,0xd02a3a,0x7a2a6a,0xe83a50]; for(let i=0;i<26;i++){ const a=i*2.4, d=Math.sqrt(i/26)*.58; ball(g,.1,F[i%5],Math.cos(a)*d,.76+(.58-d)*.35,Math.sin(a)*d); }
      for(let i=0;i<9;i++){ const a=i*2.8+1, d=.2+(i%3)*.15; ball(g,.09,0x8a5a2a,Math.cos(a)*d,.9+(i%2)*.04,Math.sin(a)*d,1.1,.9,.9); }
      ball(g,.16,LAUB2,.45,.78,.3,1,.15,.6); ZR.sparsam(g); } },
  { x:12.5, z:3.5, r:2.1, steh:[12.5,6.3], treffer:[3.8,3.8,3.8], baue(g){ /* 8 Hütte aus Mammutknochen: Rippen als Gestell */
      kegel(g,1.7,3.0,FELL2,0,1.5,0); ball(g,.55,0x1a1208,0,.9,1.2,1,1.5,.35);
      for(let i=0;i<10;i++){ const a=i*Math.PI/5; let p=[Math.cos(a)*2.0,0,Math.sin(a)*2.0];
        for(let j=1;j<=5;j++){ const t=j/5, r=2.0*Math.pow(1-t,.85), q=[Math.cos(a)*r,3.5*Math.pow(t,.8),Math.sin(a)*r]; strich(g,p,q,.1-t*.03,KNOCHEN); ball(g,.1-t*.03,KNOCHEN,q[0],q[1],q[2]); p=q; } }
      [.9,1.9,2.8].forEach(y=>{ const r=2.0*Math.pow(1-Math.pow(y/3.5,1.25),.85); const gr=gruppe(g,0,y,0); gr.rotation.y=4.36; const rg=ring(gr,r+.03,.045,0xd8ccae,0,0,0,5.5); rg.rotation.x=Math.PI/2; });
      /* Knochentor vorn: zwei große Zähne bilden einen Bogen */
      { let p=[-.85,0,2.05]; for(let j=1;j<=8;j++){ const a=Math.PI-j*Math.PI/8, q=[Math.cos(a)*.85,Math.sin(a)*1.9,2.05+Math.sin(a)*.1]; strich(g,p,q,.12,KNOCHEN); ball(g,.12,KNOCHEN,q[0],q[1],q[2]); p=q; } }
      for(let i=0;i<3;i++) quer(walze(g,.08,.8,KNOCHEN,1.7+i*.1,.1+i*.12,2.4-i*.1)).rotation.y=.5+i*.3; } },
  { x:6.8, z:8.3, r:.75, steh:[6.8,10.1], treffer:[1.4,1.6,1.4], baue(g){ /* 9 Baumstamm-Trommel */
      rohr(g,.6,.66,1.1,0x7a5030,0,.55,0,16); [0,1,2].forEach(i=>{ const a=i*2.1; kegel(g,.17,.4,0x6a4428,Math.cos(a)*.62,.12,Math.sin(a)*.62).rotation.z=Math.cos(a)*.9; });
      [[.5,.5],[-.2,.7],[.6,.2],[-.6,.4]].forEach(e=>ball(g,.09,0x4a2c14,Math.cos(e[0]*3)*.6,.3+e[1]*.7,Math.sin(e[0]*3)*.6,1,.8,.4));
      rohr(g,.64,.6,.08,0xc8a870,0,1.1,0,18); walze(g,.55,.04,0xe8d0a0,0,1.14,0);
      for(let i=0;i<8;i++){ const a=i*Math.PI/4; strich(g,[Math.cos(a)*.6,1.1,Math.sin(a)*.6],[Math.cos(a+Math.PI/8)*.64,.62,Math.sin(a+Math.PI/8)*.64],.018,CREME); strich(g,[Math.cos(a+Math.PI/8)*.64,.62,Math.sin(a+Math.PI/8)*.64],[Math.cos(a+Math.PI/4)*.6,1.1,Math.sin(a+Math.PI/4)*.6],.018,CREME); }
      [[-.3,.9],[.2,.9],[.5,.9]].forEach((e,i)=>{ const f=box(g,.1,.06,.34,ROTOCKER,Math.cos(i*2.1+.5)*.62,.45+i*.2,Math.sin(i*2.1+.5)*.62); f.rotation.y=-(i*2.1+.5); });
      [[-.18,0,.1],[.12,.04,-.45]].forEach(e=>{ strich(g,[e[0]-.3,1.2,e[1]-.1],[e[0]+.3,1.2,e[1]+.1],.035,HELLHOLZ); ball(g,.07,HELLHOLZ,e[0]+.3,1.2,e[1]+.1); ball(g,.07,HELLHOLZ,e[0]-.3,1.2,e[1]-.1); }); } },
  { x:-5.0, z:1.5, steh:[-5.0,3.4], kasten:[1.8,1.3], treffer:[1.8,1.2,1.4], baue(g,k){ /* 10 Reibstein mit Körnern */
      g.rotation.y=.3; box(g,.9,.42,.7,STEIN2,0,.21,.2); box(g,1.4,.2,.95,0x9a9084,0,.52,0); ball(g,.5,0x5a544a,0,.62,0,1.2,.1,.82); ball(g,.2,0x8a8478,.48,.68,.1,2.2,.45,1.5);
      const L=[]; for(let i=0;i<34;i++){ const a=i*2.4, d=Math.sqrt(i/34)*.26; L.push([-.2+Math.cos(a)*d,.67+(.26-d)*.4,Math.sin(a)*d,.045,.035,.045,[0xe8c860,0xd8b048,0xf0d880][i%3]]); }
      for(let i=0;i<14;i++) L.push([-.9+(i%7)*.12,.065,.7+Math.floor(i/7)*.12,.04,.03,.04,0xe8c860]);
      ZR.viele(g,GEO.sph,L);
      for(let i=0;i<5;i++){ strich(g,[.6+i*.04,.07,.8],[.98+i*.03,.07,.5+i*.12],.012,0xd8b048); ball(g,.04,0xe8c860,.98+i*.03,.07,.5+i*.12,1,1,2.2); } } }
];

return { titel:'Die Steinzeit-Höhle', breite:B, tiefe:T, oben:['26,18,12','58,46,36','104,86,68'], baue, gegenstaende, verstecke };
})();

/* Raum 2: Das alte Griechenland. Offener Hof unter blauem Himmel in der Mittagssonne: Pflaster aus hellem Marmor, niedrige weiße Mauer,
   dahinter Wiese, Strand und das blaue Meer mit Segelbooten und einem springenden Delfin, Hügel mit Zypressen, Olivenbäumen und weißen Häusern.
   Hinten links das Säulentor (zwei weiße Säulen mit Gebälk und Giebel, zwei Torflügel); rechts daneben eine Marmorstele mit dem Zahlenschloss.
   Rechts die Laufbahn aus Sand (Zielband hinten, Startblöcke vorn). In der Mitte hinten der Marmor-Brunnen, links der Olivenbaum und die Amphoren,
   vorn links das Bodenmosaik, vorn rechts das Siegerpodest.
   Leben: Möwen kreisen und sitzen auf der Mauer, ein Delfin springt im Meer, Segelboote kreuzen, Tauben am Brunnen, ein Kind füllt am Brunnen einen Eimer,
   eine Läuferin und ein Läufer trainieren auf der Laufbahn, Schmetterlinge, Wolken ziehen.
   Gegenstände 1 bis 8 wie im 2D-Szenario, 9 (Sonnenuhr) und 10 (Startblöcke der Laufbahn) sind neu.
   Ausgang: das Säulentor in der Rückwand bei x = -9; beim Öffnen schwingen die Flügel nach hinten auf, dahinter leuchtet das Zeitportal. */
RAEUME3D.zeitreise[1] = (function(){
const { HOLZ, HOLZ2, HOLZ3, HELLHOLZ, LAUB, LAUB2, LAUB3, RINDE, STEIN, STEIN2, ROT, GRUEN, DUNKELGRUEN, BLAU, HELLBLAU, DUNKELBLAU, GELB, ORANGE, CREME, WEISS,
  SCHWARZ, GOLD, METALL, METALL2, DUNKEL, HAUT, HAUT2, ROSA, LILA, MARMOR, MARMOR2, TERRAKOTTA, MESSING } = ZR;
const B=36, T=27, H=1.4, HINTEN=-13.5;
const AX=-9;                        /* Mitte des Säulentors */
const FX=1.5, FZ=-5.5;              /* Mitte des Brunnens */
const SAND=0xe0c488;

const ohneSchatten=g=>g.traverse(m=>{ if(m.isMesh) m.castShadow=false; });
const lebt=(par,x,y,z)=>{ const g=gruppe(par,x,y,z); g.userData.lebendig=true; return g; };
const quer=m=>{ m.rotation.z=Math.PI/2; return m; };
const flach=m=>{ m.rotation.x=Math.PI/2; return m; };
const schrift=(g,text,px,farbe,x,y)=>{ g.fillStyle=farbe; g.font='700 '+px+'px Andika, Arial, sans-serif'; g.textAlign='center'; g.textBaseline='middle'; g.fillText(text,x,y); };
/* Bildfläche mit Beleuchtung (Tafeln), Blick nach +z */
const flaeche=(par,tex,w,h,x,y,z)=>{ const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshLambertMaterial({map:tex})); m.position.set(x,y,z); m.receiveShadow=true; par.add(m); return m; };
/* einzelnes Dreieck (beidseitig sichtbar): Segel, Giebel, Schattenstab */
function dreieck(par,a,b,c,farbe){
  const geo=new THREE.BufferGeometry(); geo.setAttribute('position',new THREE.Float32BufferAttribute([a[0],a[1],a[2],b[0],b[1],b[2],c[0],c[1],c[2]],3)); geo.computeVertexNormals();
  const m=new THREE.Mesh(geo,mat(farbe,{side:THREE.DoubleSide})); m.castShadow=true; m.receiveShadow=true; par.add(m); return m;
}

/* ---------- Bilder ---------- */
function tafelBild(){
  return bild(512,384,(g)=>{ g.fillStyle='#f0ece4'; g.fillRect(0,0,512,384); g.strokeStyle='#c8c0b0'; g.lineWidth=10; g.strokeRect(5,5,502,374);
    g.fillStyle='#5a8ad8'; g.fillRect(10,10,492,56); for(let i=0;i<14;i++){ g.fillStyle='#f0ece4'; g.fillRect(24+i*34,28,18,10); }
    schrift(g,'Α Β Γ Δ',84,'#2a4a8a',256,168); schrift(g,'Ε Ζ Η Θ',84,'#2a4a8a',256,290); });
}
function olympBild(){
  return bild(512,384,(g)=>{ g.fillStyle='#fffdf6'; g.fillRect(0,0,512,384); g.fillStyle='#d8743a'; g.fillRect(0,0,512,60); g.fillRect(0,330,512,54);
    for(let k=0;k<6;k++){ [[70,1],[442,-1]].forEach(([x0,s])=>{ g.fillStyle='#7a9a3a'; g.beginPath(); g.ellipse(x0+s*(k*3-8),110+k*34,34,13,s*(-.5+k*.05),0,7); g.fill(); }); }
    g.strokeStyle='#8a6a3a'; g.lineWidth=5; g.beginPath(); g.moveTo(70,100); g.quadraticCurveTo(48,200,92,316); g.moveTo(442,100); g.quadraticCurveTo(464,200,420,316); g.stroke();
    /* Läufer als Strichfigur */
    g.strokeStyle='#2a2a2a'; g.lineWidth=11; g.lineCap='round'; g.fillStyle='#2a2a2a'; g.beginPath(); g.arc(262,126,19,0,7); g.fill();
    g.beginPath(); g.moveTo(256,150); g.lineTo(240,222); g.moveTo(240,222); g.lineTo(200,284); g.moveTo(240,222); g.lineTo(284,274); g.moveTo(252,166); g.lineTo(212,190); g.moveTo(252,166); g.lineTo(298,150); g.stroke(); });
}
function mosaikBild(){
  return bild(512,384,(g)=>{ g.fillStyle='#e8f4fc'; g.fillRect(0,0,512,384);
    for(let r=0;r<32;r++) for(let c=0;c<43;c++){ const v=Math.floor(zufall()*20)-10; g.fillStyle='rgb('+(232+v)+','+(240+v)+','+(248+v/2)+')'; g.fillRect(c*12,r*12,12,12); }
    g.fillStyle='#d8743a'; g.fillRect(0,0,512,26); g.fillRect(0,358,512,26); g.fillRect(0,0,26,384); g.fillRect(486,0,26,384);
    g.fillStyle='#2a3a6a'; for(let i=0;i<20;i++){ g.fillRect(34+i*24,8,12,10); g.fillRect(34+i*24,366,12,10); } for(let i=0;i<14;i++){ g.fillRect(8,34+i*24,10,12); g.fillRect(494,34+i*24,10,12); }
    g.strokeStyle='rgba(42,138,216,.35)'; g.lineWidth=7; for(let k=0;k<7;k++){ g.beginPath(); g.moveTo(40,76+k*34); g.lineTo(472,76+k*34); g.stroke(); }
    g.save(); g.translate(256,196); g.scale(3.1,3.1); g.fillStyle='#2a6ab8'; g.strokeStyle='#1a3a6a'; g.lineWidth=1.4;
    g.beginPath(); g.moveTo(-50,20); g.quadraticCurveTo(-20,-40,40,-20); g.quadraticCurveTo(60,-14,66,-4); g.lineTo(50,-2); g.quadraticCurveTo(20,-10,0,10); g.quadraticCurveTo(-20,30,-50,20); g.fill(); g.stroke();
    g.beginPath(); g.moveTo(-50,20); g.lineTo(-68,6); g.lineTo(-62,30); g.fill(); g.beginPath(); g.moveTo(10,-30); g.lineTo(20,-50); g.lineTo(26,-24); g.fill();
    g.fillStyle='#ffffff'; g.beginPath(); g.arc(42,-12,3,0,7); g.fill(); g.restore();
    g.strokeStyle='#2a8ad8'; g.lineWidth=7; g.beginPath(); g.moveTo(60,334); g.quadraticCurveTo(100,310,140,334); g.quadraticCurveTo(180,358,220,334); g.quadraticCurveTo(260,310,300,334); g.quadraticCurveTo(340,358,380,334); g.stroke();
    g.strokeStyle='rgba(90,70,50,.22)'; g.lineWidth=1; for(let x=0;x<=512;x+=12){ g.beginPath(); g.moveTo(x,0); g.lineTo(x,384); g.stroke(); } for(let y=0;y<=384;y+=12){ g.beginPath(); g.moveTo(0,y); g.lineTo(512,y); g.stroke(); } });
}
function seeBild(){
  return bild(256,256,(g)=>{ g.fillStyle='#2a8ad0'; g.fillRect(0,0,256,256);
    for(let i=0;i<150;i++){ g.strokeStyle=i%3?'rgba(255,255,255,.28)':'rgba(10,60,120,.25)'; g.lineWidth=2+zufall()*2; const x=zufall()*256, y=zufall()*256; g.beginPath(); g.moveTo(x,y); g.quadraticCurveTo(x+12,y-4,x+26,y); g.stroke(); } });
}
function himmelBild(){
  return bild(4,256,(g)=>{ const v=g.createLinearGradient(0,0,0,256); [[0,'#2f7fe0'],[.3,'#5aa8ee'],[.46,'#bfe2fa'],[.5,'#eaf6ff'],[1,'#d4e8f6']].forEach(s=>v.addColorStop(s[0],s[1])); g.fillStyle=v; g.fillRect(0,0,4,256); });
}
function portalBild(){
  return bild(256,256,(g)=>{ const v=g.createRadialGradient(128,128,10,128,128,126); v.addColorStop(0,'rgba(255,255,255,.95)'); v.addColorStop(.35,'rgba(150,240,255,.85)'); v.addColorStop(.7,'rgba(190,120,255,.6)'); v.addColorStop(1,'rgba(120,60,200,0)'); g.fillStyle=v; g.fillRect(0,0,256,256);
    g.strokeStyle='rgba(255,255,255,.7)'; g.lineWidth=4; for(let k=0;k<3;k++){ g.beginPath(); for(let a=0;a<6.3;a+=.15){ const r=14+a*(15+k*3), x=128+Math.cos(a+k*2.1)*r, y=128+Math.sin(a+k*2.1)*r; if(a===0) g.moveTo(x,y); else g.lineTo(x,y); } g.stroke(); } });
}
function zielBild(){
  return bild(256,96,(g)=>{ g.fillStyle='#fffdf6'; g.fillRect(0,0,256,96); g.fillStyle='#e8504a'; g.fillRect(0,0,256,14); g.fillRect(0,82,256,14); schrift(g,'ZIEL',58,'#2a4a8a',128,50); });
}
function zifferBild(z){
  return bild(128,128,(g)=>{ g.clearRect(0,0,128,128); schrift(g,z,96,'#b8903a',64,70); });
}

/* ---------- Bauteile ---------- */
/* dorische Säule, Fuß bei y = 0 */
function saeule(par,x,z,h,r){
  const g=gruppe(par,x,0,z), L=h-.8;
  box(g,r*2.6,.25,r*2.6,MARMOR2,0,.125,0); rohr(g,r*.88,r,L,MARMOR,0,.25+L/2,0,16);
  for(let i=0;i<8;i++){ const a=i*Math.PI/4; box(g,.05,L-.2,.05,MARMOR2,Math.cos(a)*r*.93,.25+L/2,Math.sin(a)*r*.93); }
  rohr(g,r*1.25,r*.88,.3,MARMOR2,0,h-.4,0,16); box(g,r*2.8,.25,r*2.8,MARMOR,0,h-.125,0);
  verschmelze(g); return g;
}
/* Amphore (Drehkörper), Fuß bei y = 0 */
function amphore(par,x,z,s,farbe,dreh){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh||0; g.scale.setScalar(s);
  const P=[[0,0],[.13,0],[.2,.07],[.33,.38],[.38,.68],[.31,.98],[.17,1.2],[.12,1.34],[.19,1.42],[.19,1.48],[0,1.48]].map(p=>new THREE.Vector2(p[0],p[1]));
  const m=new THREE.Mesh(new THREE.LatheGeometry(P,16),mat(farbe)); m.castShadow=true; m.receiveShadow=true; g.add(m);
  rohr(g,.376,.376,.1,0x3a1a0a,0,.62,0,16); rohr(g,.26,.3,.06,0x3a1a0a,0,.95,0,16); rohr(g,.14,.14,.05,0x3a1a0a,0,1.3,0,12);
  [-1,1].forEach(v=>{ const r=ring(g,.22,.035,farbe,v*.17,1.12,0,Math.PI); r.rotation.z=v>0?-Math.PI/2:Math.PI/2; });
  verschmelze(g); return g;
}
/* kleine Pflanzschale aus Terrakotta mit Blumenbusch (flach und breit, keine Amphore) */
function schale(par,x,z,blume,gr){
  const g=gruppe(par,x,0,z); g.scale.setScalar(gr||1);
  rohr(g,.5,.34,.42,TERRAKOTTA,0,.21,0,14); rohr(g,.54,.5,.08,0xa8502a,0,.45,0,14); walze(g,.46,.04,0x5a3a1e,0,.46,0);
  ball(g,.3,LAUB,0,.62,0,1.2,.8,1.2); ball(g,.2,LAUB2,.26,.58,.1,1,.8,1);
  for(let i=0;i<5;i++){ const a=i*1.3; ball(g,.07,blume,Math.cos(a)*.26,.8+(i%2)*.06,Math.sin(a)*.26); }
  verschmelze(g); return g;
}
function zypresse(par,x,z,h){
  const g=gruppe(par,x,0,z); walze(g,.1,.3,RINDE,0,.15,0); ball(g,.5,0x2e6a3a,0,h*.52,0,1,h*.5,1); ball(g,.36,0x3a7a44,.08,h*.78,0,1,h*.26,1);
  verschmelze(g); return g;
}
function marmorbank(par,k,x,z,dreh,l){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh||0; box(g,l,.14,.55,MARMOR,0,.5,0); [-1,1].forEach(v=>box(g,.3,.5,.5,MARMOR2,v*(l/2-.25),.25,0)); box(g,l+.1,.06,.6,MARMOR2,0,.6,0);
  verschmelze(g); k.kasten(x,z,Math.abs(Math.cos(dreh||0))*l+Math.abs(Math.sin(dreh||0))*.7,Math.abs(Math.sin(dreh||0))*l+Math.abs(Math.cos(dreh||0))*.7); return g;
}
/* Olivenbaum, Fuß bei y = 0 */
function olive(par,x,z,gr){
  const g=gruppe(par,x,0,z); g.scale.setScalar(gr||1);
  rohr(g,.2,.34,1.5,0x7a6a58,.05,.75,0,8); rohr(g,.14,.2,1.2,0x6a5a48,-.15,1.9,.05,8).rotation.z=.2;
  [[-.55,2.4,.1],[.6,2.5,-.2],[.05,2.9,.2]].forEach(e=>strich(g,[0,1.7,0],e,.08,0x6a5a48));
  const BL=[0x5a7440,0x6a8448,0x4c6a38,0x768e50];
  for(let i=0;i<16;i++){ const a=i*2.4, r=.5+(i%4)*.38, y=2.3+(i%5)*.3+(i>11?.5:0); ball(g,.5+(i%3)*.08,BL[i%4],Math.cos(a)*r,y,Math.sin(a)*r,1.2,.6,1.2); }
  for(let i=0;i<10;i++){ const a=i*2.1; ball(g,.06,0x2a2a3a,Math.cos(a)*(.5+i%3*.35),2.3+(i%4)*.25,Math.sin(a)*(.5+i%3*.35)); }
  verschmelze(g); return g;
}

/* ---------- Läuferinnen und Läufer in kurzer Tunika ---------- */
function laeuferFigur(par,farbe,haar,frau){
  const g=lebt(par,0,0,0); g.rotation.y=Math.PI/2; /* schaut nach +x, laeufer() erwartet das */
  const lean=gruppe(g,0,.82,0); lean.rotation.x=.14;
  rohr(lean,.2,.27,.58,farbe,0,.34,0,12); rohr(lean,.28,.28,.07,GOLD,0,.1,0,12); ball(lean,.23,farbe,0,.64,0,1,.6,1);
  walze(lean,.07,.14,HAUT,0,.78,0);
  const kopf=gruppe(lean,0,.98,0);
  ball(kopf,.25,HAUT,0,0,0); ball(kopf,.055,HAUT2,0,-.03,.24); [-1,1].forEach(v=>{ ball(kopf,.032,SCHWARZ,v*.09,.04,.21); ball(kopf,.045,0xe89080,v*.15,-.07,.18,1,.7,.5); });
  ball(kopf,.27,haar,0,.06,-.05,1.02,.94,1.02); box(kopf,.52,.05,.53,frau?ROSA:BLAU,0,.12,-.02);
  if(frau){ strich(kopf,[0,.1,-.22],[0,-.05,-.5],.07,haar); ball(kopf,.09,haar,0,-.1,-.54); }
  const arme=[-1,1].map(v=>{ const a=gruppe(lean,v*.29,.6,0); strich(a,[0,0,0],[0,-.22,.06],.07,HAUT); strich(a,[0,-.22,.06],[0,-.3,.34],.065,HAUT); ball(a,.075,HAUT,0,-.3,.36); verschmelze(a); a.userData.lebendig=true; return a; });
  verschmelze(kopf); verschmelze(lean);
  const beine=[-1,1].map(v=>{ const b=gruppe(g,v*.13,.82,0); walze(b,.085,.8,HAUT,0,-.4,0); ball(b,.11,HOLZ3,0,-.8,.06,1,.6,1.6); box(b,.18,.04,.22,0xc89a58,0,-.85,.06); verschmelze(b); b.userData.lebendig=true; return b; });
  return { g, lean, arme, beine };
}
function laufen(k,f,pfad,tempo,start){
  laeufer(k,f.g.parent,pfad,tempo,start,0);
  const w=tempo*2.6;
  k.anim.push(t=>{ const s=Math.sin(t*w+start); f.beine[0].rotation.x=s*.95; f.beine[1].rotation.x=-s*.95; f.arme[0].rotation.x=-s*.9-.3; f.arme[1].rotation.x=s*.9-.3;
    f.lean.position.y=.82+Math.abs(Math.cos(t*w+start))*.07; });
}

/* ---------- Tiere ---------- */
function moewe(par,sitzend){
  const g=lebt(par,0,0,0), s=1.5;
  const koerper=gruppe(g,0,0,0); ball(koerper,.2*s,WEISS,0,0,0,1.5,.75,.8); ball(koerper,.13*s,0x9aa2aa,-.14*s,.07*s,0,1.2,.5,.8); box(koerper,.2*s,.03*s,.16*s,WEISS,-.34*s,.02*s,0);
  const kopf=gruppe(g,.28*s,.1*s,0); ball(kopf,.1*s,WEISS,0,0,0); kegel(kopf,.03*s,.14*s,GELB,.13*s,-.02*s,0).rotation.z=-Math.PI/2; [-1,1].forEach(v=>ball(kopf,.02*s,SCHWARZ,.06*s,.03*s,v*.07*s));
  verschmelze(koerper); verschmelze(kopf); kopf.userData.lebendig=true;
  const fl=[-1,1].map(v=>{ const f=gruppe(g,0,.06*s,v*.12*s); ball(f,.3*s,WEISS,0,0,v*.28*s,.55,.07,1); ball(f,.13*s,0x606870,-.02*s,0,v*.56*s,.7,.08,.8); verschmelze(f); f.userData.lebendig=true; if(sitzend) f.rotation.x=v*1.15; return f; });
  return { g, kopf, fl };
}
function delfin(par){
  const g=lebt(par,0,0,0); const koerper=gruppe(g,0,0,0);
  ball(koerper,.38,0x6a8aa8,0,0,0,2.5,.8,.8); ball(koerper,.34,0xe0e8f0,.04,-.13,0,2.3,.55,.78); kegel(koerper,.11,.55,0x6a8aa8,1.05,-.02,0).rotation.z=-Math.PI/2;
  kegel(koerper,.11,.4,0x5a7a98,-.15,.42,0).rotation.z=.45; [-1,1].forEach(v=>ball(koerper,.12,0x5a7a98,.35,-.22,v*.28,1.5,.3,.6)); [-1,1].forEach(v=>ball(koerper,.035,SCHWARZ,.8,.07,v*.17));
  const schwanz=gruppe(g,-.92,0,0); ball(schwanz,.2,0x6a8aa8,.1,0,0,1.5,.5,.5); [-1,1].forEach(v=>ball(schwanz,.16,0x5a7a98,-.1,0,v*.2,.5,.15,1.1)); verschmelze(koerper); verschmelze(schwanz); schwanz.userData.lebendig=true;
  return { g, schwanz };
}
function segelboot(par,x0,z,segel,ph,tempo,gr){
  const g=lebt(par,x0,.04,z); g.scale.setScalar(gr||1); const r=gruppe(g,0,0,0);
  box(r,2.6,.5,.9,WEISS,0,.25,0); box(r,2.64,.1,.94,BLAU,0,.4,0); const bug=box(r,.9,.5,.8,WEISS,1.55,.28,0); bug.rotation.z=-.45; box(r,2.4,.05,.8,HELLHOLZ,-.1,.52,0);
  walze(r,.04,3.6,HOLZ,0,2.3,0); dreieck(r,[.08,.6,0],[.08,3.9,0],[-1.9,.62,0],segel); dreieck(r,[.2,.6,0],[.2,3.4,0],[1.9,.6,0],WEISS); walze(r,.03,.2,ROT,0,4.1,0);
  verschmelze(r);
  return { g, x0, ph, tempo };
}
function bootBewegung(k,b,weite){
  k.anim.push(t=>{ const u=t*b.tempo+b.ph; b.g.position.x=b.x0+Math.sin(u)*weite; b.g.rotation.y=Math.cos(u)>=0?0:Math.PI; b.g.position.y=.04+Math.sin(t*1.1+b.ph)*.06; b.g.rotation.z=Math.sin(t*.9+b.ph)*.03; });
}

/* ---------- Himmel, Meer, Hügel, Wiese ---------- */
function umgebung(k,sc){
  /* Himmelskuppel, Sonne, Wolken */
  const kuppel=new THREE.Mesh(new THREE.SphereGeometry(92,28,18),new THREE.MeshBasicMaterial({map:himmelBild(),side:THREE.BackSide,depthWrite:false})); kuppel.frustumCulled=false; kuppel.renderOrder=-10; sc.add(kuppel);
  schein(sc,'rgba(255,248,200,.95)',-32,46,-58,34);
  [[-30,34,-62,1],[22,38,-66,.9],[48,30,-48,.8],[-56,32,-40,1.1],[4,42,-78,.7]].forEach((e,i)=>{ const w=gruppe(sc,e[0],e[1],e[2]); w.scale.setScalar(e[3]*2.4);
    [[0,0,0,2.4,.8],[-2,-.3,.2,1.7,.6],[2.2,-.2,-.2,1.9,.65],[.6,.5,.1,1.4,.6]].forEach(c=>ball(w,c[3],basis(0xffffff),c[0],c[1],c[2],1,c[4]/c[3],.8)); verschmelze(w);
    k.anim.push(t=>{ w.position.x=e[0]+((t*.35+i*17)%100)-50; }); });
  /* Wiese ringsum (der Hof selbst liegt auf dem Pflaster) */
  const gt=ZR.kornBild('#8ea25a',['rgba(180,196,110,.35)','rgba(80,110,46,.4)','rgba(170,140,90,.3)'],true); gt.wrapS=gt.wrapT=THREE.RepeatWrapping;
  const wiese=(x1,x2,z1,z2,y)=>{ const t=gt.clone(); t.needsUpdate=true; t.wrapS=t.wrapT=THREE.RepeatWrapping; t.repeat.set((x2-x1)/9,(z2-z1)/9); const m=new THREE.Mesh(new THREE.PlaneGeometry(x2-x1,z2-z1),new THREE.MeshLambertMaterial({map:t})); m.rotation.x=-Math.PI/2; m.position.set((x1+x2)/2,y,(z1+z2)/2); m.receiveShadow=true; sc.add(m); };
  wiese(-140,-18.5,-13.75,140,.015); wiese(18.5,140,-13.75,140,.015); wiese(-18.5,18.5,14.4,140,.015); wiese(-140,140,-21,-13.75,.015);
  /* Strand und Meer */
  const sand=new THREE.Mesh(new THREE.PlaneGeometry(220,1.4),new THREE.MeshLambertMaterial({color:0xecd8a0})); sand.rotation.x=-Math.PI/2; sand.position.set(0,.02,-21.7); sc.add(sand);
  const st=seeBild(); st.wrapS=st.wrapT=THREE.RepeatWrapping; st.repeat.set(24,16);
  const meer=new THREE.Mesh(new THREE.PlaneGeometry(220,90),new THREE.MeshLambertMaterial({map:st})); meer.rotation.x=-Math.PI/2; meer.position.set(0,.03,-67); sc.add(meer);
  k.anim.push(t=>{ st.offset.set(t*.004,t*.0025); });
  /* Hügel mit Zypressen, Olivenbäumen und weißen Häusern */
  const HUEGEL=[[-50,-38,26,20,9,0x86a85a],[52,-36,28,22,10,0x7a9c52],[-66,8,22,32,8,0x8aaa5c],[68,4,22,32,9,0x7e9e56],[-24,-92,30,9,6,0x6a8a62],[34,-94,28,9,7,0x688860],[0,-86,16,6,3,0x7a9a6a],[-32,60,32,20,8,0x86a85a],[34,66,32,20,9,0x7e9e56],[0,96,44,16,8,0x7a9a58],[-96,38,24,30,8,0x8aaa5c],[98,36,24,30,8,0x7e9e56]];
  HUEGEL.forEach(h=>{ ball(sc,1,h[5],h[0],-.4,h[1],h[2],h[4],h[3]).castShadow=false; });
  const hoehe=(h,x,z)=>{ const a=(x-h[0])/h[2], b=(z-h[1])/h[3], q=1-a*a-b*b; return q>0?h[4]*Math.sqrt(q)-.4:-1; };
  const zyp=[], oli=[], haus=[], dach=[];
  HUEGEL.filter((h,i)=>i<4||i>6).forEach((h,hi)=>{
    for(let i=0;i<70;i++){ const a=zufall()*6.283, rr=Math.sqrt(zufall())*.85, x=h[0]+Math.cos(a)*rr*h[2], z=h[1]+Math.sin(a)*rr*h[3], y=hoehe(h,x,z); if(y<0) continue;
      if(Math.abs(x)<26 && z>-30 && z<38) continue;
      if(i%3===0) zyp.push([x,y+1.5,z,.55,3.2+zufall()*1.4,.55,[0x2e6a3a,0x255a30][i%2]]); else oli.push([x,y+.9,z,1.5+zufall()*.7,1+zufall()*.4,1.5+zufall()*.7,[0x8aa05a,0x7a9450,0x9ab070][i%3]]); }
    for(let i=0;i<5;i++){ const a=zufall()*6.283, rr=.2+zufall()*.5, x=h[0]+Math.cos(a)*rr*h[2], z=h[1]+Math.sin(a)*rr*h[3], y=hoehe(h,x,z); if(y<0.5||(Math.abs(x)<26&&z>-30&&z<38)) continue;
      haus.push([x,y+.9,z,2.6,1.8,2.2,WEISS,zufall()*.5]); dach.push([x,y+2.0,z,3.0,.5,2.6,TERRAKOTTA,0]); } });
  ZR.viele(sc,GEO.cone,zyp); ZR.viele(sc,GEO.sph,oli); if(haus.length){ ZR.viele(sc,GEO.box,haus); ZR.viele(sc,GEO.box,dach); }
  /* Säulenhalle hinten links auf dem Hügel, nur Bauwerk */
  { const g=gruppe(sc,-38,hoehe(HUEGEL[0],-38,-34)+.1,-34); box(g,16,.5,5,MARMOR2,0,.25,0); for(let i=0;i<8;i++) walze(g,.4,3.4,MARMOR,-7+i*2,2.2,-1.8); box(g,16,.5,5,MARMOR,0,4.1,0); dreieck(g,[-8,4.35,.2],[8,4.35,.2],[0,6.2,.2],MARMOR); verschmelze(g); ohneSchatten(g); }
  /* Zypressen und Büsche im Streifen hinter der Mauer */
  [[-17,-16.8,5],[-4,-18.5,4.2],[3,-17.2,3.6],[12,-19,5],[19,-16.6,4.6],[-26,-17,5.2],[28,-18,4.6]].forEach(e=>zypresse(sc,e[0],e[1],e[2]));
  const busch=[]; for(let i=0;i<46;i++){ const x=-30+zufall()*60, z=-14.6-zufall()*6; if(Math.abs(x-AX)<2.6&&z>-17.5) continue; busch.push([x,.3,z,.55+zufall()*.5,.4+zufall()*.3,.55+zufall()*.5,[LAUB,LAUB2,LAUB3,0x9ab070][i%4]]); }
  ZR.viele(sc,GEO.sph,busch);
  ZR.wiesenschmuck(sc,-45,45,-21,-14.2,300,60,(x,z)=>!(Math.abs(x-AX)<2.4&&z>-17.5));
  ZR.wiesenschmuck(sc,-50,-19,-13,40,260,50); ZR.wiesenschmuck(sc,19,50,-13,40,260,50); ZR.wiesenschmuck(sc,-18,18,14.6,30,200,40);
  /* Wiesenbüsche links, rechts, vorn */
  const b2=[]; for(let i=0;i<60;i++){ const s=i%3, x=s===0?-19.5-zufall()*14:s===1?19.5+zufall()*14:-18+zufall()*36, z=s===2?15.5+zufall()*8:-12+zufall()*34; b2.push([x,.3,z,.5+zufall()*.6,.4+zufall()*.4,.5+zufall()*.6,[LAUB,LAUB2,LAUB3,0xe8a0b0][i%4]]); }
  ZR.viele(sc,GEO.sph,b2);
  /* Segelboote, Delfin, Möwen */
  const boote=[segelboot(sc,-14,-32,ROT,0,.09,1),segelboot(sc,20,-44,BLAU,2.1,.07,1.3),segelboot(sc,-4,-58,GELB,4.2,.05,1.6)];
  boote.forEach((b,i)=>bootBewegung(k,b,[18,26,30][i]));
  const d=delfin(sc), ring1=new THREE.Mesh(new THREE.TorusGeometry(1,.06,6,28),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0,depthWrite:false})), ring2=new THREE.Mesh(new THREE.TorusGeometry(1,.06,6,28),ring1.material.clone());
  [ring1,ring2].forEach(r=>{ r.rotation.x=Math.PI/2; r.position.y=.06; sc.add(r); });
  const DX=-1, DZ=-24.5, WEITE=7, PERIODE=9;
  k.anim.push(t=>{ const u=(t%PERIODE)/PERIODE, j=u/.3;
    if(j<1){ const y=-.5+3.4*Math.sin(Math.PI*j), dy=3.4*Math.PI*Math.cos(Math.PI*j)/WEITE; d.g.visible=true; d.g.position.set(DX+j*WEITE,y+.03,DZ); d.g.rotation.z=Math.atan(dy); d.schwanz.rotation.z=Math.sin(t*14)*.4; } else d.g.visible=false;
    const s1=u<.1?u/.1:2, s2=u>.27&&u<.45?(u-.27)/.18:2;
    ring1.position.x=DX; ring1.position.z=DZ; ring1.scale.setScalar(.2+(s1<2?s1*2.4:0)); ring1.material.opacity=s1<2?.7*(1-s1):0;
    ring2.position.x=DX+WEITE; ring2.position.z=DZ; ring2.scale.setScalar(.2+(s2<2?s2*2.8:0)); ring2.material.opacity=s2<2?.7*(1-s2):0; });
  [[0,-22,13,10,.22,0],[3.1,-6,11,9.5,.18,2],[1.5,-10,15,8,.26,1]].forEach(e=>{ const m=moewe(sc,false); k.anim.push(t=>{ const a=t*e[4]*1.2+e[0], c=Math.cos(a), s=Math.sin(a);
      m.g.position.set(e[1]+c*e[2],e[3]+Math.sin(t*.7+e[5])*.7,-18+s*e[2]*.5); m.g.rotation.y=Math.atan2(-c*e[2]*.5,-s*e[2]); m.g.rotation.x=-.18;
      const f=Math.sin(t*(e[5]%2?6:5.2)+e[0]); m.fl[0].rotation.x=f*.5; m.fl[1].rotation.x=-f*.5; }); });
  /* sitzende Möwen auf der Mauer */
  [[-15.2,H+.32,HINTEN,.3],[13.0,H+.32,HINTEN,-.5],[-B/2-.25,H+.32,3.5,Math.PI/2],[B/2+.25,H+.32,-6,-Math.PI/2+.4]].forEach((e,i)=>{ const m=moewe(sc,true); m.g.position.set(e[0],e[1],e[2]); m.g.rotation.y=e[3]; k.anim.push(t=>{ m.kopf.rotation.y=Math.sin(t*.8+i*2)*.5; }); });
}

/* ---------- Säulentor: Ausgang ---------- */
function baueTuer(k,sc,hinten){
  const Z=HINTEN, g=gruppe(sc,AX,0,Z);
  /* Zwei Säulen, Gebälk mit Fries, Giebel */
  [-2.5,2.5].forEach(v=>{ const s=saeule(sc,AX+v,Z,4.9,.46); k.verdecker(s,AX+v,Z,.7); });
  box(g,6.8,.35,1.0,MARMOR2,0,4.95,0); box(g,6.6,.55,.9,MARMOR,0,5.4,0); for(let i=0;i<9;i++){ box(g,.28,.45,.08,MARMOR2,-3.0+i*.75,5.4,.5); }
  box(g,7.0,.18,1.1,MARMOR2,0,5.76,0); dreieck(g,[-3.4,5.85,.2],[3.4,5.85,.2],[0,7.0,.2],MARMOR); dreieck(g,[-2.6,5.95,.24],[2.6,5.95,.24],[0,6.8,.24],0xd8e6f2);
  box(g,6.8,.1,1.0,MARMOR2,0,.05,0);
  verschmelze(g);
  /* Torflügel (Scharniere an den Säulen), bewegt */
  const mitte=mat(0x9a6a3a), band=mat(MESSING);
  const fluegel=[-1,1].map(v=>{ const f=lebt(sc,AX+v*2.0,0,Z-.02); const innen=gruppe(f,0,0,0);
    box(innen,1.96,4.5,.22,0x9a6a3a,-v*1.0,2.25,0); [1.0,2.25,3.5].forEach(y=>box(innen,1.96,.12,.26,MESSING,-v*1.0,y,0)); box(innen,.12,4.5,.26,MESSING,-v*1.0,2.25,0);
    [[.5,.9],[1.5,.9],[.5,2.5],[1.5,2.5],[.5,3.9],[1.5,3.9]].forEach(e=>ball(innen,.07,MESSING,-v*e[0]*1.0-v*.1,e[1],.13)); ring(innen,.17,.035,MESSING,-v*1.7,2.0,.14); verschmelze(innen); return f; });
  /* Zeitportal dahinter */
  const pt=portalBild(), pm=new THREE.MeshBasicMaterial({map:pt,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:0,side:THREE.DoubleSide});
  const portal=new THREE.Mesh(new THREE.PlaneGeometry(4.2,4.8),pm); portal.position.set(AX,2.4,Z-.9); sc.add(portal);
  const portal2=new THREE.Mesh(new THREE.PlaneGeometry(3.2,3.6),pm.clone()); portal2.position.set(AX,2.4,Z-.95); sc.add(portal2);
  const licht=new THREE.PointLight(0x9af0ff,0,12,1.5); licht.position.set(AX,2.6,Z-2); sc.add(licht);
  /* Stele mit Zahlenschloss rechts vom Tor */
  const sx=-4.9, sz=-12.75, s=gruppe(sc,sx,0,sz);
  box(s,1.9,.25,.8,MARMOR2,0,.125,0); box(s,1.7,2.5,.5,MARMOR,0,1.5,0); box(s,1.9,.2,.65,MARMOR2,0,2.85,0); box(s,1.4,1.0,.06,0x2a4a8a,0,1.75,.28); box(s,1.5,.08,.1,MESSING,0,2.3,.3); box(s,1.5,.08,.1,MESSING,0,1.2,.3);
  const zs=ZR.zahlenschloss(s,0,1.75,.4); zs.scale.setScalar(1.35); verschmelze(s);
  const glanz=schein(sc,'rgba(255,225,110,.4)',sx,1.8,sz+.8,1.6);
  k.kasten(sx,sz,2.0,.9); k.kasten(AX,-13.45,6.2,.9);
  return ausgang(k,{ name:'Säulentor', einfach:'Tor', steh:[AX,-11.3], durch:[AX,-18.2],
    treffer:{x:AX,y:2.4,z:-13.0,b:4.2,h:4.6,t:1.4}, schildOben:[AX,6.2,-12.6], glanz:[AX,2.2,-12.4],
    bewege:(auf,t)=>{ const a=Math.max(0,Math.min(1,(auf-.05)/.85)), w=a*a*(3-2*a); fluegel[0].rotation.y=w*1.7; fluegel[1].rotation.y=-w*1.7;
      pm.opacity=auf>.08?Math.min(1,(auf-.08)*1.6):0; portal2.material.opacity=pm.opacity; portal.visible=portal2.visible=pm.opacity>.01;
      portal.rotation.z=(t||0)*.5; portal2.rotation.z=-(t||0)*.8; licht.intensity=1.1*auf; glanz.visible=auf<.05; } });
}

/* ---------- Raum ---------- */
function baue(k){
  const sc=k.scene;
  const h=ZR.huelle(k,{ B,T,H, himmelLicht:0xeaf4ff, grund:0xb8a888, staerke:.8, sonne:0xfff0d0, sonneStaerke:.45,
    wandBild:ZR.putzBild('#f6f0e0'), bodenBild:ZR.pflasterBild([196,190,176],'#8a8068'), bodenWdh:[B/5,T/5],
    leiste:MARMOR2, sockel:0, oeffnung:{x:AX,b:4.0,h:H} });
  /* Die Abschlussleiste der Huelle läuft über das Tor; wir ersetzen sie durch zwei Stücke links und rechts davon */
  { const kinder=h.hinten.children, s0=kinder[kinder.length-1]; if(s0 && s0.isGroup) h.hinten.remove(s0);
    box(h.hinten,AX-2.0+B/2+.5,.3,.72,MARMOR2,(-B/2-.5+AX-2.0)/2,H+.13,-T/2-.25); box(h.hinten,B/2+.5-AX-2.0,.3,.72,MARMOR2,(B/2+.5+AX+2.0)/2,H+.13,-T/2-.25); }
  umgebung(k,sc);
  const tuer=baueTuer(k,sc,h.hinten);

  /* ---------- Laufbahn aus Sand ---------- */
  const lb=gruppe(sc,0,0,0), TX=13.5;
  { const t=ZR.kornBild('#e0c488',['rgba(255,240,200,.4)','rgba(150,110,50,.3)'],false); t.wrapS=t.wrapT=THREE.RepeatWrapping; t.repeat.set(3,6);
    const m=new THREE.Mesh(new THREE.PlaneGeometry(4.4,21),new THREE.MeshLambertMaterial({map:t})); m.rotation.x=-Math.PI/2; m.position.set(TX,.03,0); m.receiveShadow=true; sc.add(m); }
  for(let i=0;i<5;i++) box(lb,.07,.012,20.4,WEISS,11.5+i,.045,0);
  [11.35,15.65].forEach(x=>box(lb,.24,.14,21,MARMOR,x,.07,0)); box(lb,4.5,.012,.1,WEISS,TX,.045,-8.8); box(lb,4.5,.012,.1,WEISS,TX,.045,8.1);
  verschmelze(lb); ohneSchatten(lb);

  /* ---------- Bodenschmuck (flach, nicht fest) ---------- */
  const bd=gruppe(sc,0,0,0);
  box(bd,6.3,.015,.3,0xd8743a,-8.0,.02,1.6); box(bd,6.3,.015,.3,0xd8743a,-8.0,.02,6.4);
  for(let i=0;i<4;i++) box(bd,.4,.01,.4,0xf2c14e,-13+i*.8,.016,-12.2+((i%2)*.3)+1.0);
  verschmelze(bd); ohneSchatten(bd);

  /* ---------- Hecken und Blumenstreifen ---------- */
  const hg=[], hb=[];
  for(let z=-9.5;z<=11.6;z+=.95){ hg.push([-17.4,.45,z,.55,.5,.55,[0x3a7a3a,0x4a8a40,0x2f6a36][Math.round(z*3)%3]]); if(Math.round(z)%3===0) hb.push([-17.1,1.0,z,.12,.1,.12,WEISS]); }
  for(let z=-10;z<=11.6;z+=.95){ hg.push([17.2,.5,z,.6,.55,.6,[0x3a7a3a,0x4a8a40,0x2f6a36][Math.round(z*3+9)%3]]); for(let j=0;j<2;j++) hb.push([17.2+(j?-.3:.3),.95+zufall()*.2,z+zufall()*.6,.17,.14,.17,[0xf07a9a,0xf4a0b8,0xe05a86][(j+Math.round(z))%3]]); }
  ZR.viele(sc,GEO.sph,hg); ZR.viele(sc,GEO.sph,hb);
  k.kasten(-17.4,1.0,1.1,21.6); k.kasten(17.2,.8,1.2,22);
  [[-17.0,-12.3],[17.0,-12.4]].forEach(e=>{ const z=zypresse(sc,e[0],e[1],5.4); k.kreis(e[0],e[1],.5); k.verdecker(z,e[0],e[1],.8); });
  [[-0.4,-12.6,ROT],[4.4,-12.6,GELB],[10.0,-12.6,ROSA],[-17.5,12.7,LILA],[8.8,12.7,GELB]].forEach(e=>{ schale(sc,e[0],e[1],e[2],1.05); k.kreis(e[0],e[1],.5); });
  marmorbank(sc,k,-2.4,-12.0,0,2.6); marmorbank(sc,k,10.2,11.2,Math.PI/2,2.4);
  /* Säulenstümpfe (Reste einer alten Halle) */
  { const g=gruppe(sc,0,0,0); [[5.6,-3.6,1.6],[7.4,-4.6,.9]].forEach(e=>{ rohr(g,.42,.46,e[2],MARMOR,e[0],e[2]/2,e[1],14); box(g,1.1,.15,1.1,MARMOR2,e[0],.075,e[1]); k.kreis(e[0],e[1],.6); });
    rohr(g,.4,.4,1.0,MARMOR2,4.0,.4,-2.4,14).rotation.z=Math.PI/2; box(g,1.0,.12,1.0,MARMOR2,4.0,.06,-2.4).rotation.y=.4; k.kreis(4.0,-2.4,.55); verschmelze(g); }
  /* Diskus-Gestell (nur Deko, Scheiben hängen am Gestell) */
  { const g=gruppe(sc,9.9,0,-1.4); box(g,2.0,.1,.5,HOLZ2,0,.05,0); [-.85,.85].forEach(v=>box(g,.1,1.5,.1,HOLZ2,v,.8,0)); box(g,2.0,.1,.1,HOLZ2,0,1.5,0);
    [-.5,0,.5].forEach(v=>{ const d=walze(g,.26,.05,0x8a8a92,v,1.05,.07); d.rotation.x=Math.PI/2; walze(g,.06,.055,GOLD,v,1.05,.07).rotation.x=Math.PI/2; strich(g,[v,1.5,.02],[v,1.3,.06],.01,HOLZ3); });
    verschmelze(g); k.kasten(9.9,-1.4,2.2,.7); }
  /* Schale mit leuchtendem Stein (statt Feuer) am Zielband */
  { const g=gruppe(sc,9.7,0,-8.6); [0,2.1,4.2].forEach(a=>strich(g,[Math.cos(a)*.35,0,Math.sin(a)*.35],[0,1.1,0],.04,MESSING)); rohr(g,.4,.18,.32,MESSING,0,1.2,0,16); ball(g,.2,mat(0xdff4ff,{emissive:0x6ab8f0}),0,1.42,0,1,.8,1); verschmelze(g);
    const gl=schein(sc,'rgba(170,220,255,.5)',9.7,1.45,-8.6,1.8); k.kreis(9.7,-8.6,.45); }

  /* ---------- Licht ---------- */
  [[-8,5,2],[8,5,-4]].forEach(([x,y,z])=>{ const l=new THREE.PointLight(0xfff4e0,.2,22,1.5); l.position.set(x,y,z); sc.add(l); });

  /* ---------- Leben ---------- */
  /* Läuferin und Läufer auf der Laufbahn: gegenläufig in zwei Bahnen */
  { const w1=gruppe(sc,0,0,0), a=laeuferFigur(w1,0xf4ecd6,0x4a2a14,true); laufen(k,a,[[12.2,7.0],[12.2,-7.4],[13.1,-7.4],[13.1,7.0]],3.0,0);
    const w2=gruppe(sc,0,0,0), b=laeuferFigur(w2,0xc8602a,0x2a1a10,false); laufen(k,b,[[14.4,7.0],[14.4,-7.4],[15.0,-7.4],[15.0,7.0]],3.3,4); }
  /* Kind am Brunnen */
  { const w=gruppe(sc,0,0,0), K=ZR.mensch(w,FX+2.15,FZ+.3,-Math.PI/2,{ gr:.72, kleid:0xe8d8b0, hose:HAUT, schuh:HOLZ3, haar:0x6a3a14 });
    const eimer=gruppe(sc,FX+1.7,0,FZ-.9); rohr(eimer,.18,.14,.32,HOLZ2,0,.16,0,10); rohr(eimer,.19,.19,.04,HOLZ3,0,.32,0,10); verschmelze(eimer);
    k.kreis(FX+2.15,FZ+.3,.4);
    k.anim.push(t=>{ const u=Math.sin(t*.9)*.5+.5; K.rumpf.rotation.x=.25+u*.35; K.armL.rotation.x=-.9-u*.5; K.armR.rotation.x=-.9-u*.5; K.kopf.rotation.x=.1; }); }
  /* Tauben am Brunnenrand und auf dem Pflaster */
  [[FX+1.1,.84,FZ-.85,2.4,0],[FX-.95,.84,FZ+1.05,-.8,1],[FX+.15,.84,FZ+1.4,1.5,2]].forEach(e=>{ const v=ZR.vogel(sc,e[0],e[1],e[2],e[3],0xa8aeb8,0xe8e8f0); verschmelze(v.g); v.fluegel.forEach(f=>f.userData.lebendig=true);
    k.anim.push(t=>{ v.g.position.y=.84+Math.max(0,Math.sin(t*2.2+e[4]*2))*.05; v.g.rotation.y=e[3]+Math.sin(t*.7+e[4])*.3; }); });
  [[FX-2.9,FZ+.9,0],[FX-3.5,FZ+1.6,1.5]].forEach(e=>{ const v=ZR.vogel(sc,e[0],0,e[1],e[2],0x9aa0aa,0xdcdce4); verschmelze(v.g); k.anim.push(t=>{ v.g.rotation.z=-Math.max(0,Math.sin(t*3+e[2]*2))*.45; }); });
  /* Schmetterlinge */
  ZR.falter(k,-12.5,1.6,-1.0,0xf2c14e,0,2.0); ZR.falter(k,-6.0,1.3,9.0,0xf07a9a,2.1,2.4); ZR.falter(k,5.0,1.5,8.0,0x8ac0f0,4.0,2.0);

  return { tuer, start:[0.5,7.5] };
}

/* Verstecke für den Edelstein */
const verstecke=[[-12.6,-9.2],[-6.8,-9.6],[-1.2,-8.8],[4.6,-8.8],[8.6,-6.2],[-15.5,-1.0],[-11.0,-2.2],[-4.6,-4.6],[-6.5,-1.0],[3.6,0.6],
  [7.8,2.0],[9.6,6.6],[-15.3,9.0],[-11.8,10.2],[-5.4,9.6],[-2.2,12.0],[2.6,6.4],[5.8,10.6],[10.4,-5.4],[9.8,5.6]];

/* Gegenstände: Reihenfolge = ort 1 bis 10. steh = Platz der Figur davor, treffer = Tippfläche [Breite, Höhe, Tiefe] */
const gegenstaende=[
  { x:-14.3, z:-11.6, steh:[-14.3,-9.7], kasten:[3.7,.7], treffer:[3.5,2.6,.8], trefferY:1.0, baue(g,k){ /* 1 Tafel mit griechischen Buchstaben */
      box(g,3.9,.15,.7,MARMOR2,0,.075,0); [-1.6,1.6].forEach(v=>box(g,.28,3.0,.28,MARMOR,v,1.6,-.05)); box(g,3.8,2.35,.2,MARMOR,0,2.35,0); box(g,3.95,.18,.34,MARMOR2,0,3.62,0);
      flaeche(g,tafelBild(),3.4,2.55,0,2.35,.105); box(g,3.5,.1,.2,MARMOR2,0,1.1,.05); } },
  { x:-8.0, z:4.0, steh:[-8.0,6.9], treffer:[6.2,.6,4.6], baue(g){ /* 2 Mosaik mit Delfin (Bodenmosaik) */
      box(g,6.7,.04,5.1,MARMOR2,0,.02,0); const m=flaeche(g,mosaikBild(),6.4,4.8,0,.045,0); m.rotation.x=-Math.PI/2; } },
  { x:-14.6, z:4.2, steh:[-14.6,6.2], kasten:[3.7,1.4], treffer:[3.6,1.8,1.4], baue(g){ /* 3 drei Amphoren */
      box(g,3.7,.16,1.5,0xb8a888,0,.08,0); box(g,3.5,.06,1.3,0xd8c898,0,.18,0);
      amphore(g,-1.1,.0,1.0,TERRAKOTTA,.2); amphore(g,0,-.1,1.25,0xe8904a,-.3); amphore(g,1.15,.05,.85,0xc8602a,.5);
      for(let i=0;i<5;i++) box(g,.5,.03,.05,0xd8c070,-1.3+i*.5,.2,.62).rotation.y=i*.5; } },
  { x:-14.8, z:-4.2, steh:[-13.0,-2.4], r:.5, treffer:[1.6,3.0,1.6], baue(g,k){ /* 4 Olivenbaum */
      box(g,1.3,.1,1.3,0x8a7a5a,0,.05,0).rotation.y=.5; olive(g,0,0,1.0); verschmelze(g); k.verdecker(g,-14.8,-4.2,1.2); } },
  { x:13.5, z:-8.8, steh:[13.5,-6.9], treffer:[4.4,3.0,.8], trefferY:.4, baue(g,k){ /* 5 Zielband der Laufbahn */
      [-2.15,2.15].forEach(v=>{ rohr(g,.2,.24,3.0,MARMOR,v,1.5,0,12); box(g,.55,.2,.55,MARMOR2,v,.1,0); ball(g,.17,GOLD,v,3.12,0); k.kreis(13.5+v,-8.8,.3); });
      const f=lebt(g,0,0,0); box(f,4.1,.2,.05,0xe8504a,0,2.45,.0); box(f,4.1,.05,.06,WEISS,0,2.58,.0); const b=flaeche(f,zielBild(),2.0,.75,0,1.95,.04); k.anim.push(t=>{ f.rotation.x=Math.sin(t*1.7)*.02; b.rotation.z=Math.sin(t*2.3)*.03; }); } },
  { x:6.5, z:-11.7, steh:[6.5,-9.8], kasten:[3.9,.7], treffer:[3.8,2.6,.7], trefferY:1.0, baue(g,k){ /* 6 Tafel der Olympischen Spiele */
      [-1.8,1.8].forEach(v=>box(g,.2,3.1,.2,HOLZ2,v,1.55,-.05)); box(g,3.9,.14,.6,HOLZ3,0,3.2,-.02); box(g,3.7,2.5,.12,HOLZ,0,2.3,0); box(g,4.1,.16,.56,0xd8743a,0,3.34,-.02);
      flaeche(g,olympBild(),3.45,2.3,0,2.3,.065); box(g,3.7,.1,.2,HOLZ3,0,1.0,.04); } },
  { x:FX, z:FZ, steh:[FX,-3.1], r:1.55, treffer:[3.2,3.0,3.2], baue(g,k){ /* 7 Marmor-Brunnen */
      rohr(g,1.5,1.35,.8,MARMOR,0,.4,0,28); rohr(g,1.62,1.55,.14,MARMOR2,0,.83,0,28); rohr(g,1.28,1.28,.06,mat(0x7ac8f0,{emissive:0x2a5a78}),0,.7,0,28); walze(g,1.75,.12,MARMOR2,0,.06,0);
      rohr(g,.36,.42,1.1,MARMOR,0,1.2,0,16); rohr(g,.7,.4,.28,MARMOR2,0,1.88,0,20); rohr(g,.64,.64,.06,mat(0x7ac8f0,{emissive:0x2a5a78}),0,2.0,0,20); rohr(g,.14,.2,.7,MARMOR,0,2.3,0,12); ball(g,.17,MARMOR2,0,2.72,0);
      for(let i=0;i<6;i++){ const a=i*Math.PI/3; strich(g,[Math.cos(a)*.12,2.7,Math.sin(a)*.12],[Math.cos(a)*.62,2.15,Math.sin(a)*.62],.02,0x9ad8f8); strich(g,[Math.cos(a)*.62,2.15,Math.sin(a)*.62],[Math.cos(a)*.78,1.98,Math.sin(a)*.78],.015,0x9ad8f8); }
      for(let i=0;i<4;i++){ const a=i*Math.PI/2+.4; box(g,.3,.22,.3,MARMOR2,Math.cos(a)*1.58,.9,Math.sin(a)*1.58).rotation.y=-a; }
      verschmelze(g);
      [0,.5].forEach(ph=>{ const r=new THREE.Mesh(new THREE.TorusGeometry(1,.03,6,28),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.5,depthWrite:false})); r.rotation.x=Math.PI/2; r.position.y=.74; g.add(r);
        k.anim.push(t=>{ const u=((t*.4)+ph)%1; r.scale.setScalar(.2+u*1.05); r.material.opacity=.55*(1-u); }); }); } },
  { x:6.5, z:4.5, steh:[6.5,6.6], kasten:[3.9,1.5], treffer:[3.8,1.8,1.4], baue(g){ /* 8 Siegerpodest mit Olivenkranz */
      const stufen=[[0,1.1,0,'1'],[-1.2,.8,.05,'2'],[1.2,.55,.05,'3']];
      stufen.forEach(([x,hh,z,n])=>{ box(g,1.2,hh,1.1,MARMOR,x,hh/2,z); box(g,1.26,.06,1.16,MARMOR2,x,hh+.03,z); const p=flaeche(g,zifferBild(n),.7,.7,x,hh*.5,z+.56); p.material.transparent=true; });
      const k=gruppe(g,0,1.18,0); k.rotation.x=-.1; flach(ring(k,.34,.05,0x5a8a30,0,0,0));
      for(let i=0;i<14;i++){ const a=i*6.283/14; ball(k,.09,i%2?0x7aa83a:0x5a8a30,Math.cos(a)*.34,.01,Math.sin(a)*.34,1.5,.4,1).rotation.y=-a; }
      [.5,3.6].forEach(a=>ball(k,.045,0x2a2a3a,Math.cos(a)*.34,.05,Math.sin(a)*.34)); box(k,.05,.01,.2,GOLD,.34,.02,.1); } },
  { x:-1.5, z:1.5, steh:[-1.5,3.5], r:.8, treffer:[1.7,1.6,1.7], baue(g,k){ /* 9 Sonnenuhr */
      box(g,1.1,.18,1.1,MARMOR2,0,.09,0); box(g,.7,.7,.7,MARMOR,0,.53,0); box(g,.9,.1,.9,MARMOR2,0,.93,0); walze(g,.85,.12,0xd8d0c0,0,1.03,0); walze(g,.78,.02,0xe8e0d0,0,1.1,0);
      for(let i=0;i<12;i++){ const a=i*Math.PI/6; box(g,.04,.012,i%3?.1:.18,SCHWARZ,Math.cos(a)*.66,1.115,Math.sin(a)*.66).rotation.y=-a+Math.PI/2; }
      dreieck(g,[0,1.1,.5],[0,1.1,-.45],[0,1.75,-.45],MESSING); walze(g,.045,.04,MESSING,0,1.12,0);
      const p=lebt(g,0,1.12,0); const sch=new THREE.Mesh(GEO.box,basis(0x20201a,{transparent:true,opacity:.4,depthWrite:false})); sch.scale.set(.06,.008,.72); sch.position.set(.36,.003,0); p.add(sch);
      p.rotation.y=Math.PI*.8; k.anim.push(t=>{ p.rotation.y=Math.PI*.8+t*.06; });
      verschmelze(g); } },
  { x:13.5, z:8.6, steh:[13.5,10.0], kasten:[4.4,.8], treffer:[4.4,.8,1.0], baue(g){ /* 10 Startblöcke der Laufbahn: Steinschwellen mit Rillen */
      [-1.5,-.5,.5,1.5].forEach(x=>{ box(g,.86,.2,.5,0xb8b0a0,x,.1,0); box(g,.9,.06,.54,0xd0c8b8,x,.23,0); [-.18,.18].forEach(v=>box(g,.2,.05,.08,0x4a4438,x+v,.255,0).rotation.y=.35); box(g,.5,.12,.04,0x4a4438,x,.08,.27); });
      box(g,4.3,.012,.12,WEISS,0,.02,-.45); } }
];

return { titel:'Das alte Griechenland', breite:B, tiefe:T, himmel:0xdcecf8, baue, gegenstaende, verstecke };
})();

/* Raum 3: Die Schreibstube im Kloster. Warme, gedämpfte Steinhalle: Wände aus hellen Quadern mit Rundbögen (Pfeiler und Bögen), Holzbalken oben
   an den Wänden, Holzdielen, ein großer Teppich, kleine Hängelampen (Messingschalen mit warmem Leuchten, keine Flammen). Durch das große Rundbogenfenster
   links hinten fällt ein Sonnenstrahl mit tanzenden Staubflöckchen; draußen sieht man den Kräutergarten, am Fensterbrett sitzt eine Taube,
   Bienen und ein Schmetterling fliegen am Fenster. Leben: ein Schreiber in einfacher Kutte schreibt am Schreibpult (der Arm bewegt sich),
   ein Gelehrter liest in einem Buch, die Klosterkatze streicht über den Teppich, eine zweite Katze schläft auf der Bank.
   Gegenstände 1 bis 8 wie im 2D-Szenario, 9 (Kräuter-Trockengestell) und 10 (Sanduhr auf dem Regal) sind neu.
   Ausgang: die Bücherwand in der Mitte der Rückwand ist ein Bücherregal an der Steinbogen-Öffnung. Beim Öffnen schwingt es links in den Gang
   zurück (Scharniere), dahinter liegt ein steinerner Gang mit einem leuchtenden Zeitkreis am Ende. Das Zahlenschloss hängt rechts daneben. */
RAEUME3D.zeitreise[2] = (function(){
const { HOLZ, HOLZ2, HOLZ3, HELLHOLZ, LAUB, LAUB2, LAUB3, STEIN, STEIN2, ROT, GRUEN, DUNKELGRUEN, BLAU, HELLBLAU, DUNKELBLAU, GELB, ORANGE, BRAUN, CREME, WEISS, SCHWARZ,
  GOLD, METALL, METALL2, DUNKEL, LILA, ROSA, TERRAKOTTA, PERGAMENT, TINTE, MESSING } = ZR;
const B=36, T=27, H=7, HINTEN=-13.5;
const SAND=0xdccb9c, SAND2=0xc4b184, KUTTE=0x8a6a46, STRICK=0xe8dcb4, BUCHROT=0x8a2a24, BUCHBLAU=0x2a4a7a, BUCHGRUEN=0x3a6a44, KORN=0xe8c870;

const hell=m=>{ m.castShadow=false; return m; };
const flach=m=>{ m.rotation.x=Math.PI/2; return m; };
const quer=m=>{ m.rotation.z=Math.PI/2; return m; };
const ohneSchatten=g=>g.traverse(m=>{ if(m.isMesh) m.castShadow=false; });
const lebt=(par,x,y,z)=>{ const g=gruppe(par,x,y,z); g.userData.lebendig=true; return g; };
const schrift=(g,text,px,farbe,x,y)=>{ g.fillStyle=farbe; g.font='700 '+px+'px Andika, Arial, sans-serif'; g.textAlign='center'; g.textBaseline='middle'; g.fillText(text,x,y); };
/* leuchtende Bildfläche, Blick nach +z; durch = Lücken durchsichtig */
const schirm=(par,tex,w,h,x,y,z,durch)=>{ const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial(durch?{map:tex,transparent:true,alphaTest:.5,side:THREE.DoubleSide}:{map:tex})); m.position.set(x,y,z); par.add(m); return m; };

/* ---------- Bilder ---------- */
/* helle Quader, kachelbar (eine Kachel = 6 mal 6 Einheiten, Steine 1,5 breit) */
function quaderBild(){
  return bild(512,512,(g)=>{ g.fillStyle='#8a7e68'; g.fillRect(0,0,512,512);
    const h=512/6;
    for(let r=0;r<6;r++) for(let s=-1;s<5;s++){ const x=s*128+(r%2)*64, v=((r*17+((s+5)%4)*29)%30)-14;
      const mal=xx=>{ g.fillStyle='rgb('+(212+v)+','+(200+v)+','+(170+v)+')'; g.fillRect(xx+3,r*h+3,122,h-6);
        g.fillStyle='rgba(255,250,235,.16)'; g.fillRect(xx+5,r*h+5,118,5); g.fillStyle='rgba(90,70,40,.1)'; g.fillRect(xx+5,r*h+h-12,118,6); };
      mal(x); if(x<0) mal(x+512); if(x+128>512) mal(x-512); } });
}
/* Blick aus dem Rundbogenfenster in den Kräutergarten (Bogen ausgeschnitten, 3,0 mal 4,6) */
function gartenBild(){
  return bild(300,460,(g)=>{
    const v=g.createLinearGradient(0,0,0,210); v.addColorStop(0,'#6ab0ec'); v.addColorStop(1,'#d8f0fc'); g.fillStyle=v; g.fillRect(0,0,300,460);
    g.fillStyle='rgba(255,255,255,.92)'; [[60,70,16],[82,62,22],[104,72,14],[196,110,12],[216,102,18],[238,112,12]].forEach(([x,y,r])=>{ g.beginPath(); g.arc(x,y,r,0,7); g.fill(); });
    g.fillStyle='rgba(255,240,150,.5)'; g.beginPath(); g.arc(238,48,26,0,7); g.fill(); g.fillStyle='#ffe66a'; g.beginPath(); g.arc(238,48,15,0,7); g.fill();
    g.fillStyle='#a8c880'; g.beginPath(); g.moveTo(0,200); g.quadraticCurveTo(80,158,160,196); g.quadraticCurveTo(230,168,300,190); g.lineTo(300,240); g.lineTo(0,240); g.fill();
    g.fillStyle='#8ab468'; g.beginPath(); g.moveTo(0,215); g.quadraticCurveTo(110,190,300,214); g.lineTo(300,240); g.lineTo(0,240); g.fill();
    /* Gartenmauer mit Holzzaun */
    g.fillStyle='#d8c8a0'; g.fillRect(0,226,300,24); g.fillStyle='rgba(120,100,70,.45)'; for(let x=0;x<300;x+=26) g.fillRect(x,226,2,24);
    g.fillStyle='#8a5a30'; for(let x=4;x<300;x+=14) g.fillRect(x,214,8,20); g.fillStyle='#6a4220'; g.fillRect(0,222,300,4);
    /* Boden, Wege und Beete in Reihen (vorn größer) */
    g.fillStyle='#78a848'; g.fillRect(0,250,300,210); g.fillStyle='#dcc690'; g.fillRect(138,250,26,210);
    const F=['#3f9a3f','#9a7ac8','#e8c83a','#6ab04a','#f4f4e4','#e07a98','#8ab87a'];
    for(let r=0;r<5;r++){ const y=262+r*38, hh=18+r*5, rad=5+r*1.8;
      [[8,128],[170,292]].forEach(([a,b],s)=>{ g.fillStyle='#7a5230'; g.fillRect(a,y,b-a,hh);
        for(let x=a+rad;x<b-rad+1;x+=rad*1.7){ g.fillStyle=F[(Math.floor(x/rad)+r*2+s)%F.length]; g.beginPath(); g.arc(x,y+hh*.5,rad,0,7); g.fill(); g.fillStyle='rgba(255,255,255,.18)'; g.beginPath(); g.arc(x-rad*.25,y+hh*.5-rad*.3,rad*.4,0,7); g.fill(); } }); }
    /* Apfelbaum links */
    g.fillStyle='#6a4220'; g.fillRect(20,176,10,50); g.fillStyle='#4f9a38'; g.beginPath(); g.arc(25,162,32,0,7); g.arc(8,176,22,0,7); g.arc(44,176,22,0,7); g.fill();
    g.fillStyle='#d83a2a'; [[14,160],[34,168],[26,150],[44,180],[8,184]].forEach(([x,y])=>{ g.beginPath(); g.arc(x,y,4,0,7); g.fill(); });
    /* Bogen ausschneiden: Mitte x 150, Radius 150 */
    g.globalCompositeOperation='destination-in'; g.fillStyle='#000'; g.beginPath(); g.moveTo(0,460); g.lineTo(0,150); g.arc(150,150,150,Math.PI,0); g.lineTo(300,460); g.closePath(); g.fill(); });
}
/* Pergament mit großem Zierbuchstaben, Ranken und Schriftzeilen */
function pergamentBild(){
  return bild(256,352,(g)=>{
    const v=g.createLinearGradient(0,0,256,352); v.addColorStop(0,'#f4e6bc'); v.addColorStop(.5,'#ecd9a8'); v.addColorStop(1,'#e0c690'); g.fillStyle=v; g.fillRect(0,0,256,352);
    g.fillStyle='rgba(150,100,40,.12)'; [[30,40,30],[210,300,40],[200,60,22],[40,310,26]].forEach(([x,y,r])=>{ g.beginPath(); g.arc(x,y,r,0,7); g.fill(); });
    g.strokeStyle='#a8741c'; g.lineWidth=5; g.strokeRect(10,10,236,332); g.strokeStyle='#2a4a8a'; g.lineWidth=2; g.strokeRect(18,18,220,316);
    g.fillStyle='#2a4a8a'; g.fillRect(28,28,92,92); g.strokeStyle='#e8b830'; g.lineWidth=4; g.strokeRect(32,32,84,84);
    g.fillStyle='#e8b830'; [[36,36],[112,36],[36,112],[112,112]].forEach(([x,y])=>{ g.beginPath(); g.arc(x,y,5,0,7); g.fill(); });
    schrift(g,'A',92,'#e8321e',74,80);
    /* Ranken mit Blättern am Buchstaben */
    g.strokeStyle='#3a8a3a'; g.lineWidth=3; g.beginPath(); g.moveTo(124,120); g.bezierCurveTo(150,150,110,170,140,196); g.stroke();
    g.fillStyle='#4f9a38'; [[134,140],[122,166],[142,190]].forEach(([x,y])=>{ g.beginPath(); g.ellipse(x,y,9,4,.6,0,7); g.fill(); }); g.fillStyle='#d86a8a'; g.beginPath(); g.arc(146,200,6,0,7); g.fill();
    /* Zeilen in Tintenschrift */
    for(let i=0;i<15;i++){ const y=40+i*16.5, x0=i<5?132:30, x1=226; let x=x0;
      g.fillStyle=i===0||i===9?'#8a2a1c':'#2a2420';
      while(x<x1-12){ const w=5+zufall()*16; g.fillRect(x,y,Math.min(w,x1-x),5); x+=w+4; } }
    g.fillStyle='#e8321e'; g.fillRect(30,306,24,5); });
}
/* Tafel mit römischen Zahlen, Kreide auf dunklem Grün */
function roemBild(){
  return bild(512,320,(g)=>{ g.fillStyle='#2f4a3a'; g.fillRect(0,0,512,320);
    g.fillStyle='rgba(255,255,255,.05)'; for(let i=0;i<30;i++) g.fillRect(zufall()*480,zufall()*300,30+zufall()*60,10+zufall()*20);
    schrift(g,'Zahlen der Römer',36,'#f2e6a0',256,36);
    ['I   II   III   IV   V','VI   VII   VIII   IX   X','L   C   D   M'].forEach((t,i)=>schrift(g,t,i===0?50:(i===1?40:46),'#f4f4e8',256,112+i*72));
    g.strokeStyle='rgba(244,244,232,.5)'; g.lineWidth=3; g.beginPath(); g.moveTo(40,64); g.lineTo(472,64); g.stroke(); });
}
/* aufgeschlagenes großes Buch, zwei Seiten mit Schrift und Zierbuchstabe */
function buchseiteBild(){
  return bild(512,330,(g)=>{ g.fillStyle='#f0e2b8'; g.fillRect(0,0,512,330);
    g.fillStyle='#ead8a6'; g.fillRect(0,0,6,330); g.fillRect(506,0,6,330);
    const m=g.createLinearGradient(236,0,276,0); m.addColorStop(0,'rgba(120,80,30,0)'); m.addColorStop(.5,'rgba(120,80,30,.45)'); m.addColorStop(1,'rgba(120,80,30,0)'); g.fillStyle=m; g.fillRect(226,0,60,330);
    for(let s=0;s<2;s++){ const x0=s?290:26, x1=s?486:222;
      for(let i=0;i<16;i++){ const y=26+i*18, start=(s&&i<4)?x0+58:x0; let x=start; g.fillStyle='#2a2420';
        while(x<x1-10){ const w=6+zufall()*18; g.fillRect(x,y,Math.min(w,x1-x),5); x+=w+4; } } }
    g.fillStyle='#2a4a8a'; g.fillRect(290,22,50,50); g.strokeStyle='#e8b830'; g.lineWidth=3; g.strokeRect(293,25,44,44); schrift(g,'D',46,'#e8321e',315,48);
    g.fillStyle='#3a8a3a'; g.beginPath(); g.ellipse(52,318,16,5,.2,0,7); g.fill(); });
}
/* Teppich: dunkelrot mit ockerfarbener und blauer Borte, Rautenmuster (keine Kreuze) */
function teppichBild(){
  return bild(512,352,(g)=>{ g.fillStyle='#7a2a26'; g.fillRect(0,0,512,352);
    g.fillStyle='#d8b060'; g.fillRect(14,14,484,324); g.fillStyle='#2a3a6a'; g.fillRect(20,20,472,312); g.fillStyle='#8a3028'; g.fillRect(44,44,424,264);
    g.fillStyle='#d8b060'; for(let x=44;x<468;x+=26){ [[x+13,32],[x+13,320]].forEach(([cx,cy])=>{ g.beginPath(); g.moveTo(cx,cy-8); g.lineTo(cx+9,cy); g.lineTo(cx,cy+8); g.lineTo(cx-9,cy); g.fill(); }); }
    for(let y=44;y<308;y+=26){ [[32,y+13],[480,y+13]].forEach(([cx,cy])=>{ g.beginPath(); g.moveTo(cx,cy-8); g.lineTo(cx+8,cy); g.lineTo(cx,cy+8); g.lineTo(cx-8,cy); g.fill(); }); }
    for(let r=0;r<7;r++) for(let c=0;c<12;c++){ const cx=70+c*32+(r%2)*16, cy=66+r*34; if(cx>448) continue; g.fillStyle=(r+c)%2?'#d8b060':'#2a3a6a'; g.beginPath(); g.moveTo(cx,cy-11); g.lineTo(cx+10,cy); g.lineTo(cx,cy+11); g.lineTo(cx-10,cy); g.fill(); }
    g.fillStyle='#d8b060'; g.beginPath(); g.moveTo(256,102); g.lineTo(316,176); g.lineTo(256,250); g.lineTo(196,176); g.fill(); g.fillStyle='#2a3a6a'; g.beginPath(); g.moveTo(256,122); g.lineTo(298,176); g.lineTo(256,230); g.lineTo(214,176); g.fill();
    g.fillStyle='#8a3028'; g.beginPath(); g.moveTo(256,144); g.lineTo(282,176); g.lineTo(256,208); g.lineTo(230,176); g.fill();
    g.strokeStyle='#e8dcb4'; g.lineWidth=2; for(let y=0;y<352;y+=8){ g.beginPath(); g.moveTo(0,y); g.lineTo(10,y); g.moveTo(502,y); g.lineTo(512,y); g.stroke(); } });
}
/* langer Läufer vor dem Ausgang */
function laeuferBild(){
  return bild(256,512,(g)=>{ g.fillStyle='#3a5a44'; g.fillRect(0,0,256,512); g.fillStyle='#d8b060'; g.fillRect(10,10,236,492); g.fillStyle='#3a5a44'; g.fillRect(16,16,224,480);
    for(let y=40;y<480;y+=44){ g.fillStyle=(y/44)%2?'#d8b060':'#8a3028'; g.beginPath(); g.moveTo(128,y-16); g.lineTo(148,y); g.lineTo(128,y+16); g.lineTo(108,y); g.fill(); g.fillStyle='#d8b060'; g.fillRect(36,y-2,40,4); g.fillRect(180,y-2,40,4); } });
}
/* Wandbehang aus Stoff mit Rautenmuster */
function bannerBild(grund,zier){
  return bild(128,384,(g)=>{ g.fillStyle=grund; g.fillRect(0,0,128,384); g.fillStyle=zier; g.fillRect(8,8,112,6); g.fillRect(8,370,112,6);
    for(let i=0;i<5;i++){ const cy=60+i*58; g.beginPath(); g.moveTo(64,cy-22); g.lineTo(88,cy); g.lineTo(64,cy+22); g.lineTo(40,cy); g.fill(); g.fillStyle=grund; g.beginPath(); g.moveTo(64,cy-11); g.lineTo(76,cy); g.lineTo(64,cy+11); g.lineTo(52,cy); g.fill(); g.fillStyle=zier; }
    g.beginPath(); g.moveTo(0,384); for(let x=0;x<=128;x+=32){ g.lineTo(x+16,350); g.lineTo(x+32,384); } g.fill(); });
}
/* Zeitkreis am Ende des Gangs: leuchtendes Blau und Gold */
function zeitBild(){
  return bild(256,288,(g)=>{ const v=g.createRadialGradient(128,150,4,128,150,150); v.addColorStop(0,'#ffffff'); v.addColorStop(.25,'#bfe8ff'); v.addColorStop(.6,'#4a7ae0'); v.addColorStop(1,'#14224a'); g.fillStyle=v; g.fillRect(0,0,256,288);
    g.strokeStyle='rgba(255,236,150,.85)'; g.lineWidth=4; [30,56,82,108].forEach((r,i)=>{ g.beginPath(); g.arc(128,150,r,i,i+4.6); g.stroke(); });
    g.fillStyle='#fff3c0'; for(let i=0;i<20;i++){ const a=i*.9, r=20+i*5.6; g.beginPath(); g.arc(128+Math.cos(a)*r,150+Math.sin(a)*r,2.5,0,7); g.fill(); } });
}
/* Fenster des Sonnenstrahls auf dem Boden (Bogenform mit senkrechtem Steg) */
function fleckBild(){
  return bild(128,160,(g)=>{ g.fillStyle='rgba(255,236,170,.55)'; g.beginPath(); g.moveTo(8,156); g.lineTo(8,64); g.arc(64,64,56,Math.PI,0); g.lineTo(120,156); g.closePath(); g.fill();
    g.globalCompositeOperation='destination-out'; g.fillStyle='rgba(0,0,0,.6)'; g.fillRect(60,0,8,160);
    const f=g.createLinearGradient(0,0,0,160); f.addColorStop(0,'rgba(0,0,0,0)'); f.addColorStop(1,'rgba(0,0,0,.55)'); g.fillStyle=f; g.fillRect(0,0,128,160); });
}
/* Lichtstrahl: oben hell, unten verlaufend, seitlich weich */
function strahlBild(){
  return bild(32,128,(g)=>{ const v=g.createLinearGradient(0,0,0,128); v.addColorStop(0,'rgba(255,236,170,.42)'); v.addColorStop(1,'rgba(255,236,170,.06)'); g.fillStyle=v; g.fillRect(0,0,32,128);
    g.globalCompositeOperation='destination-in'; const h=g.createLinearGradient(0,0,32,0); h.addColorStop(0,'rgba(0,0,0,0)'); h.addColorStop(.35,'rgba(0,0,0,1)'); h.addColorStop(.65,'rgba(0,0,0,1)'); h.addColorStop(1,'rgba(0,0,0,0)'); g.fillStyle=h; g.fillRect(0,0,32,128); });
}

/* ---------- Kleinteile ---------- */
/* Biene: gelb-schwarz, schwirrt in einer Schleife um (cx,cy,cz) */
function biene(par,k,cx,cy,cz,rx,ry,ph){
  const g=lebt(par,cx,cy,cz);
  ball(g,.045,0xf2c14e,0,0,0,1.5,1,1); ball(g,.03,SCHWARZ,-.035,.004,0,.6,1.05,1.05); ball(g,.03,SCHWARZ,.03,.004,0,.6,1.05,1.05); ball(g,.03,0x2a2418,.075,0,0,1,1,1);
  const fl=[-1,1].map(v=>{ const f=gruppe(g,0,.035,v*.012); ball(f,.04,mat(0xeaf4ff,{transparent:true,opacity:.6,depthWrite:false}),0,0,v*.04,1.2,.15,1); return f; });
  k.anim.push(t=>{ const u=t*(1.5+ph*.07)+ph, dx=Math.cos(u)*rx, dz=-Math.sin(u*1.3)*.2;
    g.position.set(cx+Math.sin(u)*rx,cy+Math.sin(u*1.7)*ry,cz+Math.cos(u*1.3)*.15); g.rotation.y=Math.atan2(-dz,dx); fl.forEach((f,i)=>f.rotation.x=(i?-1:1)*Math.sin(t*70+ph)*.7); });
}
/* kleine Kutte-Figur: Schreiber */
function kutte(f){ ring(f.rumpf,.27,.03,STRICK,0,.86,0).rotation.x=Math.PI/2; ball(f.rumpf,.07,STRICK,.27,.78,0,.7,1.4,.7); }
/* Fass */
function fass(par,k,x,z,gr){
  const g=gruppe(par,x,0,z); g.scale.setScalar(gr||1);
  walze(g,.4,.88,HOLZ,0,.46,0); ball(g,.46,HOLZ,0,.46,0,1,.95,1); [.18,.74].forEach(y=>walze(g,.44,.06,METALL2,0,y,0)); walze(g,.37,.03,HOLZ2,0,.915,0);
  k.kreis(x,z,.52*(gr||1)); return g;
}
/* Tonkrug */
function krug(par,x,z,gr){
  const g=gruppe(par,x,0,z); g.scale.setScalar(gr||1);
  ball(g,.2,TERRAKOTTA,0,.24,0,1,1.15,1); walze(g,.08,.2,TERRAKOTTA,0,.55,0); walze(g,.11,.04,0xa8502a,0,.66,0); ring(g,.11,.025,TERRAKOTTA,.17,.38,0).rotation.y=0; return g;
}
/* Bank, Länge entlang x (nach dreh), Sitzhöhe .52 */
function bank(par,x,z,dreh,L,kissen){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh;
  box(g,L,.1,.55,HOLZ,0,.52,0); [-1,1].forEach(s=>[-1,1].forEach(a=>box(g,.12,.5,.12,HOLZ2,s*(L/2-.2),.26,a*.2)));
  box(g,L-.4,.07,.08,HOLZ3,0,.2,0);
  if(kissen) box(g,L-.5,.1,.46,kissen,0,.62,0);
  return g;
}
/* Kübelpflanze (Lorbeer mit Kugelkrone) */
function lorbeer(par,k,x,z,gr){
  const g=gruppe(par,x,0,z); g.scale.setScalar(gr||1);
  rohr(g,.4,.3,.55,TERRAKOTTA,0,.28,0,14); rohr(g,.41,.41,.08,0xa8502a,0,.58,0,14); walze(g,.34,.03,0x5a3a1e,0,.6,0);
  rohr(g,.05,.07,1.2,HOLZ2,0,1.2,0,8); [[0,2.1,0,.52,0],[-.3,1.85,.1,.36,1],[.3,1.9,-.08,.38,2],[.04,1.66,.28,.3,1]].forEach(e=>ball(g,e[3],[LAUB,LAUB2,LAUB3][e[4]],e[0],e[1],e[2],1,.9,1));
  k.kreis(x,z,.5*(gr||1)); return g;
}
/* hängende Schalenlampe: Kette, Messingschale, warm leuchtende Scheibe darunter */
function schalenlampe(par,x,z,y){
  const g=gruppe(par,x,y,z); walze(g,.015,H-y,METALL2,0,(H-y)/2+.1,0); rohr(g,.1,.4,.24,MESSING,0,0,0,16,true); ball(g,.12,MESSING,0,.12,0,1,.5,1);
  hell(walze(g,.34,.04,mat(0xfff0c0,{emissive:0xd8b060}),0,-.12,0)); return g;
}
/* Säule aus hellem Stein mit Sockel und Kapitell */
function saeule(k,par,x,z){
  const g=gruppe(par,x,0,z);
  box(g,.95,.3,.95,SAND2,0,.15,0); walze(g,.32,4.0,SAND,0,2.3,0); [1.0,3.6].forEach(y=>walze(g,.36,.1,SAND2,0,y,0)); box(g,.95,.3,.95,SAND2,0,4.45,0); box(g,1.1,.14,1.1,SAND,0,4.67,0);
  verschmelze(g); ohneSchatten(g); k.kreis(x,z,.5); k.verdecker(g,x,z,.55); return g;
}
/* kleine schlafende Katze auf der Bank (zusammengerollt, atmet) */
function schlafkatze(par,x,y,z,dreh,F){
  const g=lebt(par,x,y,z); g.rotation.y=dreh;
  const rumpf=gruppe(g,0,0,0); ball(rumpf,.27,F,0,.16,0,1.35,.72,1); ball(rumpf,.17,0xf6ead8,.05,.1,.2,1.3,.5,.8);
  ball(g,.15,F,.3,.14,.1,1,.9,1); [-1,1].forEach(s=>kegel(g,.05,.1,F,.32,.27,.1+s*.08)); ball(g,.03,0xe0707a,.43,.12,.1);
  ring(g,.22,.05,0xa85a18,-.08,.1,0,4.2).rotation.x=Math.PI/2;
  ohneSchatten(g); return { g, rumpf };
}

/* ---------- Ausgang: die Bücherwand ---------- */
function baueTuer(k,sc,hinten){
  const Z=HINTEN, AX=0;
  /* Gang dahinter: Steinboden, Wände mit Leuchten, am Ende der Zeitkreis (erst beim Öffnen sichtbar) */
  const gang=gruppe(hinten,0,0,0), GM=Z-2.35;
  box(gang,4.4,.1,4.7,0x8a7a62,0,-.045,GM);
  [-1,1].forEach(s=>{ box(gang,.2,4.6,4.7,0xc8b88c,s*2.15,2.3,GM);
    [-1.2,-2.7,-4.2].forEach(d=>{ box(gang,.14,4.6,.22,SAND2,s*2.0,2.3,Z+d); }); [-1.8,-3.6].forEach(d=>hell(ball(gang,.16,mat(0xfff0c0,{emissive:0xe0b860}),s*1.92,3.4,Z+d,.7,1.1,.8))); });
  box(gang,4.4,.1,4.7,0x6a5a42,0,4.7,GM);
  box(gang,1.3,.02,4.7,0x8a3028,0,.012,GM); [-.7,.7].forEach(x=>box(gang,.08,.025,4.7,0xd8b060,x,.018,GM));
  const ende=new THREE.Mesh(new THREE.PlaneGeometry(4.2,4.6),new THREE.MeshBasicMaterial({map:zeitBild()})); ende.position.set(0,2.3,Z-4.75); gang.add(ende);
  verschmelze(gang); gang.visible=false;
  /* fester Rahmen: Steinpfeiler, Rundbogen darüber mit Schlussstein, dunkle Lünette */
  const r=gruppe(hinten,0,0,0);
  [-1,1].forEach(s=>{ box(r,.55,4.7,.5,SAND,s*2.35,2.35,Z+.2); box(r,.8,.3,.6,SAND2,s*2.35,.15,Z+.22); box(r,.75,.24,.6,SAND2,s*2.35,4.55,Z+.22); });
  ring(r,2.35,.24,SAND,0,4.45,Z+.2,Math.PI); ring(r,2.05,.07,SAND2,0,4.45,Z+.46,Math.PI); box(r,.5,.5,.55,SAND2,0,6.85,Z+.2);
  const lue=new THREE.Mesh(new THREE.CircleGeometry(2.1,28,0,Math.PI),mat(HOLZ3)); lue.position.set(0,4.4,Z+.02); r.add(lue);
  [-1.2,0,1.2].forEach(x=>box(r,.08,1.7*(1-Math.abs(x)/3.5),.04,MESSING,x,5.3,Z+.06));
  verschmelze(r);
  /* die Bücherwand selbst: Scharniere links, schwingt in den Gang */
  const s=gruppe(hinten,-2.0,0,Z+.5); s.userData.lebendig=true;
  const w=gruppe(s,0,0,0);                         /* Regal: von x 0 bis 4,0 */
  box(w,4.0,4.3,.66,HOLZ2,2.0,2.15,0); box(w,3.7,4.0,.1,HOLZ3,2.0,2.15,-.32);
  [0,1.0,2.0,3.0,4.0].forEach(y=>box(w,3.8,.1,.62,HOLZ,2.0,.3+y*.95,.02));
  [.1,3.9].forEach(x=>box(w,.2,4.4,.7,HOLZ,x,2.2,0)); box(w,4.2,.2,.72,HOLZ,2.0,4.4,0);
  const FARBEN=[BUCHROT,BUCHBLAU,BUCHGRUEN,0xb08a30,0x6a3a6a,0x4a4a52,0xa05a2a,CREME,0x2a6a70];
  for(let b=0;b<4;b++){ let x=.25; const y=.35+b*.95; while(x<3.75){ const bw=.12+zufall()*.16, bh=.55+zufall()*.3; if(zufall()<.07){ x+=.3; continue; }
    box(w,bw,bh,.46,FARBEN[Math.floor(zufall()*FARBEN.length)],x+bw/2,y+bh/2,.1); box(w,bw*.8,.04,.02,GOLD,x+bw/2,y+bh*.6,.34); x+=bw+.01; } }
  [.45,3.55].forEach(x=>{ box(w,.1,.5,.06,METALL2,x,4.1,.37); ball(w,.07,MESSING,x,4.1,.4); });
  /* Scharniere am linken Pfosten */
  [.7,3.6].forEach(y=>{ walze(s,.07,.5,MESSING,0,y,0); box(s,.28,.4,.05,MESSING,.14,y,.35); });
  verschmelze(w);
  /* Zahlenschloss rechts daneben auf einer Holzplatte, gut sichtbar */
  const zs=gruppe(hinten,3.6,0,Z);
  box(zs,1.6,1.5,.1,HOLZ2,0,1.9,.06); box(zs,1.7,.1,.14,MESSING,0,2.68,.06); box(zs,1.7,.1,.14,MESSING,0,1.12,.06);
  const sl=ZR.zahlenschloss(zs,0,1.86,.25); sl.scale.setScalar(1.35); verschmelze(zs);
  const glanz=schein(hinten,'rgba(255,225,110,.4)',3.6,1.9,Z+.7,1.4);
  const licht=new THREE.PointLight(0xffd488,0,12,1.5); licht.position.set(0,2.8,Z-3.2); sc.add(licht);
  k.kasten(AX,Z+.45,4.8,1.0);
  return ausgang(k,{ name:'Bücherwand', einfach:'Wand aus Büchern', steh:[1.2,-11.2], durch:[.2,-17.6],
    treffer:{x:1.2,y:2.4,z:-12.8,b:7.4,h:4.8,t:1.4}, schildOben:[0,6.0,-12.6], glanz:[3.6,2.0,-12.4],
    bewege:(auf,t)=>{ const a=Math.max(0,Math.min(1,(auf-.04)/.9)), q=a*a*(3-2*a);
      s.rotation.y=q*1.5; gang.visible=auf>.02; licht.intensity=1.5*auf; glanz.visible=auf<.5; glanz.scale.setScalar(1.3+Math.sin((t||0)*3)*.15); } });
}

/* ---------- Raum ---------- */
function baue(k){
  const sc=k.scene;
  const h=ZR.huelle(k,{ B,T,H, himmelLicht:0xffe6bc, grund:0x6a4a2a, staerke:.8, sonne:0xffd9a0, sonneStaerke:.34,
    wandBild:quaderBild(), bodenBild:ZR.dielenBild([150,104,62],'#2e1a0a'), bodenWdh:[B/6,T/6], leiste:HOLZ3, sockel:1.15, sockelFarbe:HOLZ2, oeffnung:{x:0,b:4.2,h:4.4} });
  sc.background=new THREE.Color(0x18120c);
  const hinten=h.hinten, links=h.links, rechts=h.rechts;
  const tuer=baueTuer(k,sc,hinten);

  /* ---------- Wände: Pfeiler mit Rundbögen, Holzbalken oben ---------- */
  const dh=gruppe(hinten,0,0,0), dl=gruppe(links,0,0,0), dr=gruppe(rechts,0,0,0);
  const SPRING=3.1;
  /* Pfeiler mit Sockel und Kapitell, Blick nach +z in der Gruppe g an der Stelle (x,z) */
  const pfeiler=(g,x,z,dreh)=>{ const p=gruppe(g,x,0,z); p.rotation.y=dreh; box(p,.55,SPRING+.2,.34,SAND,0,(SPRING+.2)/2+.1,.17); box(p,.78,.5,.44,SAND2,0,.25,.22); box(p,.76,.26,.44,SAND2,0,SPRING+.2,.22); };
  const bogen=(g,xm,r,z,dreh)=>{ const p=gruppe(g,0,0,0); p.position.set(xm[0],0,xm[1]); p.rotation.y=dreh; ring(p,r,.15,SAND,0,SPRING+.3,.12,Math.PI); };
  const hp=[-17.55,-14.4,-7.8,5.85,11.7,17.55];
  hp.forEach(x=>pfeiler(dh,x,HINTEN,0));
  [[-17.55,-14.4],[-14.4,-7.8],[-7.8,-2.35],[2.35,5.85],[5.85,11.7],[11.7,17.55]].forEach(([a,b])=>bogen(dh,[(a+b)/2,HINTEN],(b-a)/2-.3,0,0));
  const sp=[-13.2,-6.75,0,6.75,13.2];
  sp.forEach(z=>{ pfeiler(dl,-B/2,z,Math.PI/2); pfeiler(dr,B/2,z,-Math.PI/2); });
  for(let i=0;i<sp.length-1;i++){ const zm=(sp[i]+sp[i+1])/2, r=(sp[i+1]-sp[i])/2-.3; bogen(dl,[-B/2,zm],r,0,Math.PI/2); bogen(dr,[B/2,zm],r,0,-Math.PI/2); }
  /* Holzbalken oben mit Balkenköpfen */
  box(dh,B,.5,.5,HOLZ2,0,6.62,HINTEN+.3); [-1,1].forEach((v,i)=>box([dl,dr][i],.5,.5,T,HOLZ2,v*(B/2-.3),6.62,0));
  hp.forEach(x=>box(dh,.36,.5,.5,HOLZ3,x,6.1,HINTEN+.3)); sp.forEach(z=>{ box(dl,.5,.5,.36,HOLZ3,-B/2+.3,6.1,z); box(dr,.5,.5,.36,HOLZ3,B/2-.3,6.1,z); });
  /* Wandbehänge zwischen den Pfeilern (Rautenmuster) */
  [[dl,-B/2+.04,-3.4,Math.PI/2,'#2e5a3e','#d8b060'],[dr,B/2-.04,3.4,-Math.PI/2,'#2a3f6a','#e8dcb4']].forEach(([g,x,z,d,a,b])=>{
    const q=gruppe(g,x,0,z); q.rotation.y=d; box(q,1.9,.1,.12,HOLZ3,0,5.6,.06); [-.85,.85].forEach(v=>ball(q,.09,MESSING,v,5.6,.06));
    const m=new THREE.Mesh(new THREE.PlaneGeometry(1.6,4.2),new THREE.MeshLambertMaterial({map:bannerBild(a,b),side:THREE.DoubleSide})); m.position.set(0,3.45,.08); q.add(m); });
  [dh,dl,dr].forEach(g=>{ verschmelze(g); ohneSchatten(g); });

  /* ---------- Wandleuchten an den Pfeilern (Messingschale an einem Arm, warmes Leuchten) ---------- */
  const lp=gruppe(sc,0,0,0), WL=[];
  const wandlampe=(par,x,z,dreh,gx,gz)=>{ const p=gruppe(par,x,0,z); p.rotation.y=dreh; box(p,.14,.14,.8,METALL2,0,3.45,.5); box(p,.2,.5,.08,METALL2,0,3.3,.06); walze(p,.012,.4,METALL2,0,3.2,.86);
    rohr(p,.1,.36,.22,MESSING,0,2.9,.86,16,true); ball(p,.11,MESSING,0,3.0,.86,1,.5,1); hell(walze(p,.3,.04,mat(0xfff0c0,{emissive:0xd8b060}),0,2.79,.86)); WL.push([gx,gz]); };
  [-6.75,0,6.75].forEach(z=>{ wandlampe(lp,-B/2,z,Math.PI/2,-16.4,z); wandlampe(lp,B/2,z,-Math.PI/2,16.4,z); });
  [-7.8,5.85,11.7].forEach(x=>wandlampe(lp,x,HINTEN,0,x,-12.2));
  verschmelze(lp); ohneSchatten(lp);
  { const gl=leuchtBild('rgba(255,224,150,.14)'); WL.forEach(([x,z])=>{
      const m=new THREE.Mesh(new THREE.PlaneGeometry(3.2,3.2),new THREE.MeshBasicMaterial({map:gl,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending})); m.rotation.x=-Math.PI/2; m.position.set(x,.03,z); sc.add(m); }); }

  /* ---------- Teppiche (flach, nicht fest) ---------- */
  { const t1=new THREE.Mesh(new THREE.PlaneGeometry(11.5,7.8),new THREE.MeshLambertMaterial({map:teppichBild()})); t1.rotation.x=-Math.PI/2; t1.position.set(-1.0,.025,4.5); t1.receiveShadow=true; sc.add(t1);
    const t2=new THREE.Mesh(new THREE.PlaneGeometry(2.8,6.2),new THREE.MeshLambertMaterial({map:laeuferBild()})); t2.rotation.x=-Math.PI/2; t2.position.set(1.2,.024,-8.6); t2.receiveShadow=true; sc.add(t2); }

  /* ---------- Sonnenstrahl vom Fenster, Fleck auf dem Boden, Staubflöckchen ---------- */
  const st=strahlBild();
  const strahl=(xa,xb,xc,xd)=>{ const geo=new THREE.BufferGeometry(); geo.setAttribute('position',new THREE.Float32BufferAttribute([xa,5.6,-13.3, xb,5.6,-13.3, xd,.06,-7.9, xc,.06,-7.9],3));
    geo.setAttribute('uv',new THREE.Float32BufferAttribute([0,1,1,1,1,0,0,0],2)); geo.setIndex([0,1,2,0,2,3]);
    const m=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({map:st,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide})); m.frustumCulled=false; sc.add(m); return m; };
  const s1=strahl(-12.5,-9.5,-7.4,-4.2), s2=strahl(-12.0,-10.5,-6.6,-5.0);
  { const m=new THREE.Mesh(new THREE.PlaneGeometry(3.0,4.2),new THREE.MeshBasicMaterial({map:fleckBild(),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending})); m.rotation.set(-Math.PI/2,0,.76); m.position.set(-5.6,.05,-8.4); sc.add(m); }
  const N=70, pos=new Float32Array(N*3), basis3=[];
  for(let i=0;i<N;i++){ const u=zufall(), l=(zufall()-.5)*3.0*(1-u*.3); basis3.push([-11+u*5.4+l*.8, 5.5-u*5.3, -13.2+u*5.4+l*.7, i*1.7]); }
  const punkte=new THREE.Points(new THREE.BufferGeometry(),new THREE.PointsMaterial({color:0xfff2cc,size:.075,transparent:true,opacity:.8,depthWrite:false,blending:THREE.AdditiveBlending}));
  punkte.geometry.setAttribute('position',new THREE.BufferAttribute(pos,3)); punkte.frustumCulled=false; sc.add(punkte);
  k.anim.push(t=>{ for(let i=0;i<N;i++){ const b=basis3[i]; pos[i*3]=b[0]+Math.sin(t*.3+b[3])*.28; pos[i*3+1]=Math.max(.2,b[1]+Math.sin(t*.45+b[3]*1.3)*.3); pos[i*3+2]=b[2]+Math.cos(t*.27+b[3])*.25; }
    punkte.geometry.attributes.position.needsUpdate=true; s1.material.opacity=.85+Math.sin(t*.6)*.12; });

  /* ---------- Möbel und Deko am Boden ---------- */
  const v=gruppe(sc,0,0,0);
  /* Bänke an den Wänden (Länge entlang der Wand) */
  bank(v,-17.4,-10.0,Math.PI/2,3.4,0x3a6a70); k.kasten(-17.4,-10.0,.8,3.5);
  bank(v,17.4,10.0,Math.PI/2,3.4,0xa04a38); k.kasten(17.4,10.0,.8,3.5);
  /* Fässer, Krüge */
  fass(v,k,-17.0,11.9,1); fass(v,k,-15.8,12.5,.85); krug(v,-16.2,10.7,1); k.kreis(-16.2,10.7,.3); krug(v,-14.9,11.4,.8); k.kreis(-14.9,11.4,.25);
  /* Lorbeer im Kübel */
  lorbeer(v,k,-17.0,-12.4,1.1); lorbeer(v,k,17.0,-9.6,1); lorbeer(v,k,6.7,12.3,.9);
  /* Kleinteile in der Mitte und vorn: Kübel, Bücherstapel am Boden, Korb mit Schriftrollen, Tonkrüge, kleine Bank */
  lorbeer(v,k,12.5,3.0,1); lorbeer(v,k,-16.5,6.8,.95);
  { const q=gruppe(v,-2.5,0,11.8); [[1.0,.14,.1,BUCHROT],[.9,.14,.0,BUCHBLAU],[.8,.12,-.08,BUCHGRUEN],[.6,.1,.04,0xb08a30]].forEach(([b,hh,dx,c],i)=>{ const y=[.07,.21,.34,.46][i]; box(q,b,hh,.62,c,dx,y,0).rotation.y=i*.25; }); k.kreis(-2.5,11.8,.55); }
  { const q=gruppe(v,6.0,0,9.6); rohr(q,.42,.34,.55,0xc8a060,0,.28,0,14); [[-.15,.1],[.12,-.1],[.0,.18],[.18,.12]].forEach(([x,z],i)=>{ quer(walze(q,.07,.7,PERGAMENT,x,.78,z)).rotation.y=i*.7; quer(walze(q,.075,.05,i%2?ROT:BLAU,x,.78,z)).rotation.y=i*.7; }); k.kreis(6.0,9.6,.5); }
  krug(v,-8.6,12.0,1.1); krug(v,-7.9,12.5,.8); k.kreis(-8.3,12.2,.55);
  bank(v,0.8,12.3,0,3.0,0x8a3a2a); k.kasten(0.8,12.3,3.1,.65);
  ohneSchatten(v); verschmelze(v);
  saeule(k,sc,-9.8,10.2); saeule(k,sc,9.8,10.2);
  /* Bodenschmuck: Streifen an den Wänden (flach) */
  { const bd=gruppe(sc,0,0,0); box(bd,B,.008,.5,0x6a4a2a,0,.012,-12.95); verschmelze(bd); ohneSchatten(bd); }

  /* ---------- Licht: warm und gedämpft (mit dem Gang und der Laterne fünf Punktlichter) ---------- */
  [[-11,4.6,-10.5,.95,16],[-3,5,1,.5,18],[9,5,0,.5,18]].forEach(([x,y,z,i,d])=>{ const l=new THREE.PointLight(0xffe0a8,i,d,1.5); l.position.set(x,y,z); sc.add(l); });

  /* ---------- Leben ---------- */
  const leute=gruppe(sc,0,0,0);
  /* Schreiber in einfacher Kutte am Schreibpult, schreibt */
  { const f=ZR.person(k,leute,-13.5,-5.35,0,{ farbe:KUTTE, rock:true, haar:0x5a3a20, hose:KUTTE, ruhig:true }); kutte(f); k.kreis(-13.5,-5.35,.45);
    k.anim.push(t=>{ f.armR.rotation.x=-1.12+Math.sin(t*4.2)*.07; f.armR.rotation.z=-.1+Math.sin(t*1.9)*.1; f.armL.rotation.x=-.85; f.kopf.rotation.x=.3+Math.sin(t*.7)*.05; f.kopf.rotation.y=Math.sin(t*.5)*.12; }); }
  /* zweite Person liest in einem Buch (grünes Gewand) */
  { const f=ZR.person(k,leute,-12.6,8.0,.55,{ farbe:0x4f7a58, hose:0x3a4a3a, haar:0x8a5a2a, ruhig:true });
    const bk=gruppe(f.g,0,1.22,.46); bk.rotation.x=-1.0; box(bk,.5,.04,.38,BUCHBLAU,0,0,0); box(bk,.46,.06,.34,CREME,0,.04,0); box(bk,.02,.07,.34,0x8a6a40,0,.045,0); verschmelze(bk);
    f.armL.rotation.x=-1.15; f.armR.rotation.x=-1.15; k.kreis(-12.6,8.0,.45);
    k.anim.push(t=>{ f.kopf.rotation.x=.38+Math.sin(t*.5)*.04; f.kopf.rotation.y=Math.sin(t*.35)*.15; f.armR.rotation.x=-1.15+Math.max(0,Math.sin(t*.8))*.1; }); }
  /* Klosterkatze streicht über den Teppich, eine graue Katze schläft auf der Bank */
  katze(k,[[-8,6.5],[-2,8.5],[5,7.5],[6,2.5],[1,3.5],[-3,3.5]],1.2);
  { const c=schlafkatze(leute,17.2,.67,9.4,-.3,0x8a8a92); k.anim.push(t=>{ c.rumpf.scale.y=1+Math.sin(t*1.8)*.04; }); }

  return { tuer, start:[0,1] };
}

/* Verstecke für den Edelstein */
const verstecke=[[-14.8,-12.0],[-8.0,-12.2],[-3.2,-11.6],[5.9,-12.0],[12.0,-10.0],[16.6,-7.8],[13.8,-6.4],[-9.5,-8.4],[-2.4,-7.0],[7.2,-8.0],
  [3.4,-2.4],[-11.4,-1.0],[-16.2,0.2],[-8.6,4.0],[6.6,3.8],[15.6,1.0],[-5.0,11.4],[2.0,10.4],[9.0,6.0],[-15.6,9.4]];

/* Gegenstände: Reihenfolge = ort 1 bis 10. steh = Platz der Figur davor, treffer = Tippfläche [Breite, Höhe, Tiefe] */
const gegenstaende=[
  { x:-11.0, z:HINTEN, wand:'hinten', steh:[-11.0,-11.2], kasten:[3.9,.8], treffer:[3.5,4.9,.7], trefferY:1.3, baue(g,k){ /* 1 Fenster zum Kräutergarten */
      const YU=1.4, YR=4.5;
      schirm(g,gartenBild(),3.0,4.6,0,YU+2.3,.03,true);
      [-1,1].forEach(s=>{ box(g,.3,YR-YU+.2,.46,SAND,s*1.65,(YU+YR)/2,.2); box(g,.42,.3,.56,SAND2,s*1.65,YU-.1,.22); box(g,.4,.24,.56,SAND2,s*1.65,YR,.22); });
      ring(g,1.65,.17,SAND,0,YR,.2,Math.PI); ring(g,1.46,.06,SAND2,0,YR,.44,Math.PI); box(g,.34,.4,.5,SAND2,0,YR+1.65,.2);
      box(g,4.0,.16,.8,SAND,0,YU-.06,.32);
      /* aufgeklappte Holzläden an beiden Seiten */
      [-1,1].forEach(s=>{ const l=gruppe(g,s*2.4,0,.07); box(l,.95,3.1,.07,HOLZ,0,3.0,0); [.3,.8].forEach(y=>box(l,.95,.12,.09,HOLZ3,0,1.9+y*2.2,0)); [-.3,.3].forEach(x=>box(l,.04,3.0,.09,HOLZ2,x,3.0,0));
        [1.6,4.0].forEach(y=>{ box(l,.95,.08,.1,METALL2,0,y,.01); ball(l,.07,METALL2,-s*.4,y,.06); }); ball(l,.06,MESSING,-s*.35,3.0,.06); });
      /* Kräutertöpfe auf dem Fensterbrett */
      [[-1.4,LAUB],[-.9,LAUB3],[-.4,0x9ab89a],[.15,LAUB2]].forEach(([x,c],i)=>{ rohr(g,.15,.11,.24,TERRAKOTTA,x,1.54,.4,10); ball(g,.18,c,x,1.82,.4,1.1,.9,1.1); ball(g,.05,[GELB,LILA,WEISS,ROSA][i],x+.05,2.0,.42); });
      /* Taube auf dem Fensterbrett */
      const tb=ZR.vogel(g,1.2,1.42,.42,Math.PI*.85,0x9aa0a8,0xc4aec0); tb.g.scale.setScalar(1.7);
      k.anim.push(t=>{ tb.g.rotation.z=Math.sin(t*2.6)*.05; tb.fluegel.forEach((f,i)=>f.rotation.x=(i?-1:1)*Math.max(0,Math.sin(t*.55)-.82)*3); });
      /* Bienen am Kräuterbeet, Schmetterling am Fenster */
      [[-.9,2.1,.3,.5,.18,0],[.5,2.4,.3,.6,.22,2],[-.1,1.9,.28,.4,.14,4],[.9,2.6,.3,.45,.2,1],[-1.2,2.7,.3,.35,.2,5]].forEach(([x,y,z,rx,ry,p])=>biene(g,k,x,y,z,rx,ry,p));
      ZR.falter({ scene:g, anim:k.anim },.2,3.4,.7,0xf2c14e,1.2,.75);
      schein(g,'rgba(255,240,190,.3)',0,3.6,.3,3.6);
      ohneSchatten(g); } },
  { x:-5.2, z:HINTEN, wand:'hinten', steh:[-5.2,-11.3], kasten:[2.7,.8], treffer:[2.5,3.4,.6], trefferY:1.25, baue(g){ /* 2 Pergament mit Zierbuchstaben */
      box(g,2.5,3.3,.1,HOLZ2,0,2.95,.07); ZR.tafel(g,pergamentBild(),2.15,2.95,0,2.95,.14);
      [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>ball(g,.06,MESSING,a*1.0,2.95+b*1.4,.16));
      box(g,1.5,.1,.14,HOLZ3,0,4.82,.12); [-.7,.7].forEach(s=>strich(g,[s,4.77,.12],[s*.2,4.55,.1],.012,STRICK)); strich(g,[-.8,4.58,.1],[.8,4.58,.1],.012,STRICK);
      ohneSchatten(g); } },
  { x:-13.5, z:-4.5, steh:[-13.5,-2.9], kasten:[2.0,1.0], treffer:[1.9,2.6,1.1], baue(g){ /* 3 Schreibpult mit Feder */
      [-1,1].forEach(a=>{ box(g,.12,1.5,.12,HOLZ2,a*.82,.75,-.36); box(g,.12,1.12,.12,HOLZ2,a*.82,.56,.36); box(g,.12,.12,.84,HOLZ3,a*.82,.2,0); });
      box(g,1.7,.08,.7,HOLZ,0,.45,0); box(g,1.7,.1,.1,HOLZ3,0,1.0,.36);
      const p=gruppe(g,0,1.3,0); p.rotation.x=.44; box(p,1.9,.08,.95,HOLZ,0,0,0); box(p,1.9,.12,.07,HOLZ2,0,.07,.47);
      box(p,1.2,.016,.66,PERGAMENT,-.15,.05,0); for(let i=0;i<7;i++) box(p,.9-(i%3)*.12,.006,.025,TINTE,-.2,.062,-.24+i*.075); box(p,.1,.006,.1,0xd8321e,-.62,.062,-.24);
      walze(p,.075,.14,0x24242c,.68,.1,-.1); walze(p,.085,.02,MESSING,.68,.17,-.1);
      strich(p,[.68,.14,-.1],[.82,.64,-.2],.014,CREME); ball(p,.11,WEISS,.79,.46,-.18,.3,2.1,.1).rotation.z=-.28;
      /* Schriftrollen auf dem unteren Brett */
      [-.5,-.2,.1].forEach((x,i)=>{ quer(walze(g,.07,.55,PERGAMENT,x,.55,i%2?.1:-.08)).rotation.y=.4*i; });
      box(g,.5,.05,.5,BUCHGRUEN,.55,.5,0); } },
  { x:-6.0, z:0, steh:[-6.0,1.8], kasten:[1.2,1.0], treffer:[1.4,2.3,1.2], baue(g){ /* 4 Lesepult mit großem Buch */
      box(g,1.0,.12,.9,HOLZ3,0,.06,0); walze(g,.2,1.0,HOLZ2,0,.62,0); [.28,1.0].forEach(y=>walze(g,.27,.08,HOLZ3,0,y,0)); box(g,.9,.14,.6,HOLZ2,0,1.17,0);
      const p=gruppe(g,0,1.4,0); p.rotation.x=.5; box(p,1.25,.08,.85,HOLZ,0,0,0); box(p,1.25,.12,.08,HOLZ2,0,.07,.42);
      box(p,1.08,.1,.76,BUCHROT,0,.09,0); box(p,.5,.09,.66,CREME,-.26,.15,0); box(p,.5,.09,.66,CREME,.26,.15,0);
      const t=ZR.tafel(p,buchseiteBild(),1.0,.64,0,.21,0); t.rotation.x=-Math.PI/2;
      [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>box(p,.1,.11,.1,GOLD,a*.54,.09,b*.38)); box(p,.05,.012,.34,ROT,.1,.215,.4);
      ohneSchatten(g); } },
  { x:10.5, z:-3.5, dreh:-.2, steh:[10.5,-1.5], kasten:[1.9,1.2], treffer:[1.8,1.9,1.1], baue(g){ /* 5 Truhe mit Pergamentrollen */
      box(g,1.6,.7,.86,HOLZ,0,.45,0); [-.52,.52].forEach(x=>box(g,.12,.74,.9,METALL2,x,.45,0)); [-1,1].forEach(a=>[-1,1].forEach(b=>box(g,.14,.14,.14,METALL2,a*.78,.12,b*.4)));
      box(g,1.46,.04,.72,HOLZ3,0,.8,0); box(g,.2,.2,.04,MESSING,0,.62,.45);
      const l=gruppe(g,0,.8,-.43); l.rotation.x=-1.2; box(l,1.62,.1,.9,HOLZ2,0,.05,.45); [-.52,.52].forEach(x=>box(l,.12,.12,.94,METALL2,x,.1,.45));
      [[-.62,.5,.1],[-.38,.62,-.08],[-.12,.55,.12],[.14,.7,-.1],[.4,.58,.08],[.64,.52,-.06]].forEach(([x,hh,z],i)=>{ const q=gruppe(g,x,.8,z); q.rotation.z=(i%3-1)*.12; walze(q,.095,hh,PERGAMENT,0,hh/2+.1,0); walze(q,.1,.04,i%2?ROT:BLAU,0,hh*.6,0); walze(q,.097,.015,HOLZ3,0,hh+.1,0); });
      box(g,.5,.02,.46,PERGAMENT,.6,.07,.8).rotation.y=.3; quer(walze(g,.07,.5,PERGAMENT,-.5,.07,.8)).rotation.y=-.3;
      ohneSchatten(g); } },
  { x:8.6, z:HINTEN, wand:'hinten', steh:[8.6,-11.3], kasten:[3.5,.8], treffer:[3.3,2.4,.5], trefferY:2.2, baue(g){ /* 6 Tafel mit römischen Zahlen */
      box(g,3.4,2.5,.1,HOLZ2,0,3.45,.07); box(g,3.2,2.3,.06,HOLZ3,0,3.45,.12); ZR.tafel(g,roemBild(),3.0,1.88,0,3.45,.16);
      box(g,3.5,.1,.16,HOLZ,0,4.75,.1); box(g,3.5,.1,.16,HOLZ,0,2.15,.1);
      [-1.4,1.4].forEach(x=>strich(g,[x,4.8,.1],[x*.5,5.5,.1],.015,STRICK)); box(g,1.0,.1,.14,HOLZ3,0,5.55,.1);
      box(g,.9,.08,.2,HOLZ2,-.9,2.0,.14); [-1.1,-.9,-.7].forEach(x=>box(g,.14,.05,.05,WEISS,x,2.08,.16));
      ohneSchatten(g); } },
  { x:-17.2, z:3.4, dreh:Math.PI/2, steh:[-15.3,3.4], kasten:[1.0,3.5], treffer:[3.3,2.5,.9], baue(g){ /* 7 Regal mit Farbtöpfen */
      [-1,1].forEach(s=>box(g,.1,2.4,.7,HOLZ,s*1.6,1.2,0)); box(g,3.3,2.4,.05,HOLZ3,0,1.2,-.33);
      [.35,.95,1.55,2.15].forEach(y=>box(g,3.3,.07,.7,HOLZ2,0,y,0)); box(g,3.5,.08,.8,HOLZ,0,2.42,0);
      const PIG=[0xd8321e,0x2a4fb0,0xe8b81e,0x3a8a3c,0x8a3a9a,0xf4f4ea,0xc88030,0x2a2a30];
      [.38,.98,1.58].forEach((y,i)=>{ for(let j=0;j<7;j++){ const x=-1.35+j*.45, c=PIG[(i*3+j)%PIG.length], m=(i+j)%3;
        if(m===0){ walze(g,.15,.26,TERRAKOTTA,x,y+.16,0); walze(g,.12,.03,c,x,y+.3,0); walze(g,.155,.04,0xa8502a,x,y+.3,0); }
        else if(m===1){ rohr(g,.17,.12,.12,WEISS,x,y+.1,.02,12); kegel(g,.14,.18,c,x,y+.25,.02); }
        else { walze(g,.12,.34,mat(0xcfeaf8,{transparent:true,opacity:.5,depthWrite:false}),x,y+.2,0); walze(g,.1,.12,c,x,y+.12,0); walze(g,.07,.06,HOLZ2,x,y+.4,0); } } });
      /* oben: Mörser und ein Glas mit Pinseln */
      rohr(g,.2,.14,.2,STEIN2,-.9,2.55,0,12); walze(g,.04,.3,HOLZ,-.8,2.7,.04).rotation.z=.5;
      walze(g,.12,.3,mat(0xcfeaf8,{transparent:true,opacity:.5,depthWrite:false}),.5,2.62,0); [-.04,0,.05].forEach((a,i)=>strich(g,[.5+a,2.55,0],[.5+a*3,3.0+i*.04,0],.012,[ROT,BLAU,GELB][i]));
      ohneSchatten(g); } },
  { x:13.0, z:8.0, r:.55, steh:[13.0,9.7], treffer:[1.1,2.3,1.1], baue(g,k){ /* 8 Laterne auf dem Hocker */
      walze(g,.4,.09,HOLZ,0,.72,0); [0,1,2].forEach(i=>{ const a=i*2.094+.5; strich(g,[Math.cos(a)*.3,.7,Math.sin(a)*.3],[Math.cos(a)*.5,.02,Math.sin(a)*.5],.04,HOLZ2); });
      flach(ring(g,.4,.022,HOLZ3,0,.3,0));
      const glas=mat(0xfff4c8,{transparent:true,opacity:.26,depthWrite:false});
      walze(g,.27,.05,METALL2,0,.8,0); [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>strich(g,[a*.2,.82,b*.2],[a*.2,1.46,b*.2],.022,METALL2));
      [-1,1].forEach(s=>{ box(g,.4,.6,.02,glas,0,1.14,s*.2); box(g,.02,.6,.4,glas,s*.2,1.14,0); });
      hell(ball(g,.13,mat(0xfff0b0,{emissive:0xffe08a}),0,1.1,0)); strich(g,[0,1.46,0],[0,.9,0],.012,METALL2); walze(g,.27,.05,METALL2,0,1.46,0);
      kegel(g,.3,.2,METALL2,0,1.6,0); ring(g,.12,.016,METALL,0,1.85,0); ball(g,.04,METALL,0,1.72,0);
      const wx=g.position.x, wz=g.position.z, l=new THREE.PointLight(0xffd890,.55,9,1.5); l.position.set(wx,1.5,wz); k.scene.add(l);
      const gl=schein(g,'rgba(255,230,160,.6)',0,1.12,0,1.5); gl.renderOrder=3;
      k.anim.push(t=>{ l.intensity=.55+Math.sin(t*2.1)*.04; const s=1.5+Math.sin(t*2.1)*.06; gl.scale.set(s,s,1); }); } },
  { x:14.5, z:-12.4, steh:[14.5,-10.3], kasten:[3.7,1.0], treffer:[3.6,3.3,1.0], baue(g){ /* 9 Kräuter-Trockengestell */
      [-1,1].forEach(s=>{ box(g,.15,3.4,.15,HOLZ2,s*1.7,1.7,0); box(g,.15,.15,1.0,HOLZ2,s*1.7,.08,.1); strich(g,[s*1.7,.3,.4],[s*1.7,1.0,.0],.04,HOLZ3); });
      [[3.1,-.18],[3.1,.18],[2.35,.0]].forEach(([y,z])=>quer(walze(g,.045,3.4,HOLZ,0,y,z)));
      [[3.05,-.18,0],[3.05,.18,1],[2.3,0,2]].forEach(([y,z,row],ri)=>{ for(let i=0;i<10;i++){ const x=-1.45+i*.32+(ri%2)*.12; if(ri===2&&i>8) continue;
        const L=.5+((i*7+ri*3)%5)*.07, c=[LAUB,LAUB3,0x6a8a4a,0x8a6a3a,0x9ab89a,LAUB2,0x7a5a30][(i+ri*2)%7];
        strich(g,[x,y,z],[x,y-.2,z],.01,STRICK); kegel(g,.13,L,c,x,y-.2-L/2,z); ball(g,.06,c,x,y-.2-L,z,1.3,.5,1); if(i%2) ball(g,.04,[CREME,0xb89a60,WEISS][i%3],x+.04,y-.2-L*.5,z+.1); } });
      box(g,3.3,.06,.5,HOLZ3,0,.62,.1); [-1.5,-.7,.1,.9,1.5].forEach((x,i)=>{ rohr(g,.14,.1,.2,TERRAKOTTA,x,.75,.1,10); ball(g,.15,[LAUB,LAUB2,0x9ab89a,LAUB3,LAUB][i],x,.94,.1,1.1,.8,1.1); });
      ohneSchatten(g); } },
  { x:17.5, z:-3.4, dreh:-Math.PI/2, steh:[15.7,-3.4], kasten:[.9,2.9], treffer:[2.8,3.1,.9], baue(g,k){ /* 10 Sanduhr auf dem Regal */
      [-1,1].forEach(s=>box(g,.1,1.5,.8,HOLZ,s*1.4,.75,0)); box(g,2.8,1.5,.05,HOLZ3,0,.75,-.37); [.04,.55,1.05].forEach(y=>box(g,2.8,.08,.8,HOLZ2,0,y+.04,0)); box(g,3.0,.1,.9,HOLZ,0,1.55,0);
      const FB=[BUCHROT,BUCHBLAU,BUCHGRUEN,0xb08a30,0x6a3a6a,0x4a4a52,0xa05a2a,0x2a6a70];
      [.12,.63].forEach(y=>{ let x=-1.3; while(x<1.25){ const bw=.1+zufall()*.14, bh=.32+zufall()*.1; if(zufall()<.08){ x+=.25; continue; } box(g,bw,bh,.5,FB[Math.floor(zufall()*FB.length)],x+bw/2,y+bh/2,.04); x+=bw+.01; } });
      /* Sanduhr: Rahmen fest, Sand bewegt sich */
      const u=gruppe(g,0,1.6,0), glas=mat(0xcfeaf8,{transparent:true,opacity:.28,depthWrite:false}); u.scale.setScalar(1.05);
      [0,1.18].forEach(y=>walze(u,.45,.08,HOLZ2,0,y+.04,0)); [0,1.18].forEach(y=>walze(u,.4,.04,MESSING,0,y+(y?-.02:.1),0));
      [0,1,2,3].forEach(i=>{ const a=i*Math.PI/2+.78; walze(u,.032,1.16,HOLZ3,Math.cos(a)*.37,.62,Math.sin(a)*.37); });
      ball(u,.33,glas,0,.38,0,1,1.1,1); ball(u,.33,glas,0,.88,0,1,1.1,1); walze(u,.05,.18,glas,0,.62,0);
      const sand=mat(KORN), ob=lebt(u,0,0,0), unt=lebt(u,0,0,0), fl=lebt(u,0,0,0);
      const kO=kegel(ob,.22,.45,sand,0,.85,0); kO.rotation.x=Math.PI; const kU=kegel(unt,.24,.3,sand,0,.26,0);
      const strom=walze(fl,.008,.4,sand,0,.4,0), kn=[0,1,2].map(i=>ball(fl,.014,sand,0,.4,0));
      k.anim.push(t=>{ const f=(t%32)/32, a=Math.max(.04,1-f), b=Math.max(.04,f), spitzeY=.1+.3*b;
        kO.scale.set(.22*a,.45*a,.22*a); kO.position.y=.62+.45*a/2; kU.scale.set(.24*b,.3*b,.24*b); kU.position.y=.1+.3*b/2;
        const L=.62-spitzeY; strom.scale.set(.008,L,.008); strom.position.y=spitzeY+L/2; strom.visible=f<.97; kn.forEach((q,i)=>{ q.position.y=.6-((t*1.1+i/3)%1)*L; q.visible=strom.visible; }); });
      ohneSchatten(g); } }
];

return { titel:'Die Schreibstube im Kloster', breite:B, tiefe:T, oben:['30,20,10','100,76,46','180,150,100'], baue, gegenstaende, verstecke };
})();

/* Raum 4: Die Werkstatt der Erfindungen (um 1880). Backsteinwände, dunkle Holzbalken und Pfosten, Messing und Kupfer, Rohre mit Ventilen,
   Gaslampen-Optik als leuchtende Glaskugeln (ohne Flamme). Rechts ein Fensterband mit Blick auf Fabrikschornsteine, davor Spatzen auf dem Sims.
   Leben: überall langsam drehende Zahnräder (Ketten an den Wänden, Zahnrad auf dem Boden), Treibriemen-Scheiben oben an der Rückwand,
   das Dampfmaschinen-Modell bewegt Kolben und Schwungrad und stößt Dampfwölkchen aus, das Pendel schwingt, die Druckerpresse senkt den Tiegel,
   ein kleiner Dampfroboter aus Blech fährt auf einer Bahn vorn links, die Erfinderin mit Schutzbrille hämmert an der Werkbank,
   der Gehilfe mit Kappe zieht den Hebel der Druckerpresse.
   Gegenstände 1 bis 8 wie im 2D-Szenario, 9 (Zahnrad-Wand) und 10 (Hochrad) sind neu.
   Ausgang: das Zahnradtor in der Rückwand bei x = 7. Ein riesiges Zahnrad hängt an einer Zahnstange über der Öffnung und rollt beim Öffnen
   nach links zur Seite (dreht sich dabei), kleinere Zahnräder darüber drehen schneller mit. Dahinter ein warm leuchtender Gang mit dem Zeitportal.
   Das Zahlenschloss hängt rechts daneben auf einer Eisenplatte. */
RAEUME3D.zeitreise[3] = (function(){
const { HOLZ, HOLZ2, HOLZ3, HELLHOLZ, STEIN, ROT, GRUEN, BLAU, HELLBLAU, DUNKELBLAU, GELB, ORANGE, CREME, PAPPE, WEISS, SCHWARZ, GOLD, METALL, METALL2, DUNKEL,
  MESSING, ZAHNKUPFER, PERGAMENT, LAUB, LAUB3 } = ZR;
const B=36, T=27, H=7, HINTEN=-13.5, AX=7;
const KUPFER=ZAHNKUPFER, EISEN=0x4a4e56, BLECH=0x9aa8b6, BLECH2=0x7a8898, LEDER=0x3a2418, ZIEGEL=0x8a4a34, BRONZE=0x7a5a30;
const glas=()=>mat(0xfff0b4,{emissive:0xe2c060});

const lebt=(par,x,y,z)=>{ const g=gruppe(par,x,y,z); g.userData.lebendig=true; return g; };
const hell=m=>{ m.castShadow=false; return m; };
const ohneSchatten=g=>g.traverse(m=>{ if(m.isMesh) m.castShadow=false; });
const quer=m=>{ m.rotation.z=Math.PI/2; return m; };   /* Walze entlang x */
const vorn=m=>{ m.rotation.x=Math.PI/2; return m; };   /* Walze entlang z (zeigt zur Kamera) */
const schrift=(g,text,px,farbe,x,y)=>{ g.fillStyle=farbe; g.font='700 '+px+'px Andika, Arial, sans-serif'; g.textAlign='center'; g.textBaseline='middle'; g.fillText(text,x,y); };
/* leuchtende Bildfläche, Blick nach +z */
const schirm=(par,tex,w,h,x,y,z)=>{ const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tex})); m.position.set(x,y,z); par.add(m); return m; };

/* ---------- Zahnräder: ein Körper je Rad (ExtrudeGeometry), Achse entlang z, Zähne zeigen nach außen ---------- */
const RGEO={};
function radGeo(r,n,tiefe,fenster){
  const key=[r,n,tiefe,fenster].join('_'); if(RGEO[key]) return RGEO[key];
  const s=new THREE.Shape(), ri=r*.84, st=Math.PI*2/Math.max(n,1);
  if(n>0){ for(let j=0;j<n;j++){ const a=j*st; [[-.3,ri],[-.17,r],[.17,r],[.3,ri]].forEach((p,i)=>{ const w=a+p[0]*st, x=Math.cos(w)*p[1], y=Math.sin(w)*p[1]; if(j===0&&i===0) s.moveTo(x,y); else s.lineTo(x,y); }); } }
  else { s.moveTo(r,0); s.absarc(0,0,r,0,Math.PI*2,false); }
  if(fenster>0){ const cr=r*.55, wr=Math.min(r*.2,cr*Math.sin(Math.PI/fenster)*.78);
    for(let i=0;i<fenster;i++){ const a=i*Math.PI*2/fenster, h=new THREE.Path(); h.absarc(Math.cos(a)*cr,Math.sin(a)*cr,wr,0,Math.PI*2,true); s.holes.push(h); } }
  const geo=new THREE.ExtrudeGeometry(s,{depth:tiefe,bevelEnabled:false,curveSegments:6}); geo.translate(0,0,-tiefe/2);
  return RGEO[key]=geo;
}
/* Zahnrad (bewegte Gruppe). o: glatt (Riemenscheibe ohne Zähne), tiefe, fenster, nabe (Farbe) */
function rad(par,x,y,z,r,c,o){
  o=o||{}; const n=o.glatt?0:Math.max(6,Math.round(r*12)), t=o.tiefe||Math.min(.16,.05+r*.08), g=lebt(par,x,y,z);
  const m=new THREE.Mesh(radGeo(r,n,t,r>=.45?(o.fenster||5):0),mat(c)); m.castShadow=false; m.receiveShadow=true; g.add(m);
  if(r>=.7||o.nabe){ const hb=walze(g,r*.16,t+.06,o.nabe||MESSING,0,0,0); hb.rotation.x=Math.PI/2; hb.castShadow=false; }
  return { g, x, y, r, n:n||999, st:Math.PI*2/(n||999), phi:0, w:1 };
}
/* Kette ineinandergreifender Zahnräder in einer Ebene (z0). neu = erstes Rad, an = Nachbar im Winkel w (Bogenmaß) */
function raeder(par,z0){
  const L=[];
  return { L,
    neu(x,y,r,c,opt){ const R=rad(par,x,y,z0+(L.length%2)*.03,r,c,opt); L.push(R); return R; },
    an(p,w,r,c,opt){ const d=.92*(p.r+r), R=rad(par,p.x+Math.cos(w)*d,p.y+Math.sin(w)*d,z0+(L.length%2)*.03,r,c,opt);
      R.w=-p.w*p.n/R.n; const u=(((w-p.phi)/p.st)%1+1)%1; R.phi=w+Math.PI-R.st*(.5-u); R.g.rotation.z=R.phi; L.push(R); return R; },
    dreh(a){ L.forEach(R=>{ R.g.rotation.z=R.phi+a*R.w; }); } };
}
/* feststehendes Zahnrad (Deko, wird verschmolzen), liegt flach auf einer Fläche */
function festRad(par,x,y,z,r,c){ const n=Math.max(6,Math.round(r*12)), m=new THREE.Mesh(radGeo(r,n,.05,0),mat(c)); m.rotation.x=-Math.PI/2; m.position.set(x,y,z); m.castShadow=false; par.add(m); return m; }

/* Dampfwölkchen: n Sprites steigen auf, wachsen und werden durchsichtig */
let WOLKE=null;
function dampf(k,par,x,y,z,n,hoch,gr,takt,drift){
  if(!WOLKE) WOLKE=leuchtBild('rgba(255,255,255,.95)');
  const S=[]; for(let i=0;i<n;i++){ const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:WOLKE,transparent:true,depthWrite:false,opacity:0})); sp.renderOrder=5; par.add(sp); S.push(sp); }
  k.anim.push(t=>S.forEach((sp,i)=>{ const u=((t/takt)+i/n)%1; sp.position.set(x+(drift||0)*u+Math.sin(u*6+i)*.05*hoch,y+u*hoch,z); const s=gr*(.4+u*1.5); sp.scale.set(s,s,1); sp.material.opacity=.7*Math.min(1,u*6)*(1-u); }));
}
/* Rohrleitung durch Punkte [[x,y,z],...] mit Gelenkkugeln */
function rohrLauf(par,pts,r,c){ for(let i=0;i<pts.length-1;i++) strich(par,pts[i],pts[i+1],r,c); pts.forEach(p=>ball(par,r*1.25,MESSING,p[0],p[1],p[2])); }
/* Ventilrad (rotes Handrad) auf einem Rohr */
function ventil(par,x,y,z,dreh){ const g=gruppe(par,x,y,z); g.rotation.y=dreh||0; walze(g,.07,.2,MESSING,0,.1,0); ring(g,.17,.025,ROT,0,.24,0).rotation.x=Math.PI/2; return g; }
/* Gaslampe: Messingkappe, Kette, leuchtende Glaskugel (ohne Flamme) */
function gaslampe(par,x,y,z,lang){
  const g=gruppe(par,x,y,z); walze(g,.02,lang,EISEN,0,.45+lang/2,0); kegel(g,.2,.22,MESSING,0,.42,0); walze(g,.13,.1,MESSING,0,.26,0); ball(g,.27,glas(),0,0,0); walze(g,.1,.08,MESSING,0,-.25,0); return g;
}
/* Schutzbrille für einen Kopf (Gruppe kopf) */
function brille(kopf){ const b=gruppe(kopf,0,0,0); [-1,1].forEach(v=>{ ring(b,.085,.022,MESSING,v*.12,.06,.285); vorn(walze(b,.075,.02,0x9ad8ee,v*.12,.06,.29)); });
  const band=ring(b,.31,.018,LEDER,0,.06,0); band.rotation.x=Math.PI/2; verschmelze(b); return b; }

/* ---------- Bilder ---------- */
function zahnLinie(g,x,y,r,n){ g.beginPath(); for(let i=0;i<n*2;i++){ const a=i*Math.PI/n, rr=i%2?r*.8:r; g.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr); } g.closePath(); g.stroke(); g.beginPath(); g.arc(x,y,r*.22,0,7); g.stroke(); }
/* blauer Bauplan: v 0 Dampfmaschine, 1 Glühlampe, 2 Hochrad, 3 Zahnräder */
function bauplanBild(v){
  return bild(512,384,(g)=>{ g.fillStyle='#1f58a6'; g.fillRect(0,0,512,384);
    g.strokeStyle='rgba(255,255,255,.18)'; g.lineWidth=1; for(let x=16;x<512;x+=32){ g.beginPath(); g.moveTo(x,0); g.lineTo(x,384); g.stroke(); } for(let y=16;y<384;y+=32){ g.beginPath(); g.moveTo(0,y); g.lineTo(512,y); g.stroke(); }
    g.strokeStyle='#ffffff'; g.lineWidth=3; g.strokeRect(10,10,492,364);
    if(v===0){ g.strokeRect(60,170,190,90); g.strokeRect(250,200,70,36); g.beginPath(); g.moveTo(120,170); g.lineTo(120,100); g.lineTo(150,100); g.lineTo(150,170); g.stroke(); zahnLinie(g,390,215,62,14); schrift(g,'Dampfmaschine',32,'#ffffff',256,52); }
    if(v===1){ g.beginPath(); g.arc(256,170,78,0,7); g.stroke(); g.strokeRect(236,244,40,50); g.beginPath(); g.moveTo(236,262); g.lineTo(276,262); g.moveTo(236,278); g.lineTo(276,278); g.moveTo(236,170); g.lineTo(246,140); g.lineTo(256,170); g.lineTo(266,140); g.lineTo(276,170); g.stroke(); schrift(g,'Glühlampe',32,'#ffffff',256,52); }
    if(v===2){ g.beginPath(); g.arc(190,230,100,0,7); g.stroke(); g.beginPath(); g.arc(380,282,40,0,7); g.stroke(); g.beginPath(); g.moveTo(190,230); g.lineTo(200,110); g.lineTo(300,130); g.lineTo(380,282); g.stroke(); g.beginPath(); g.moveTo(190,230); g.lineTo(190,130); g.moveTo(190,230); g.lineTo(290,230); g.moveTo(190,230); g.lineTo(100,230); g.stroke(); schrift(g,'Hochrad',32,'#ffffff',256,52); }
    if(v===3){ zahnLinie(g,170,215,86,16); zahnLinie(g,310,150,56,10); zahnLinie(g,400,260,46,8); schrift(g,'Zahnräder',32,'#ffffff',256,52); }
    g.lineWidth=2; g.beginPath(); g.moveTo(40,336); g.lineTo(300,336); g.moveTo(40,328); g.lineTo(40,344); g.moveTo(300,328); g.lineTo(300,344); g.stroke(); schrift(g,'Maßstab 1:10',22,'#ffffff',400,336); });
}
/* Tafel der Erfindungen: sechs Zeichnungen mit Namen */
function tafelBild(){
  return bild(768,512,(g)=>{ g.fillStyle='#f2e4c4'; g.fillRect(0,0,768,512); g.fillStyle='#b8743a'; g.fillRect(0,0,768,76); schrift(g,'Große Erfindungen',46,'#ffffff',384,40);
    g.strokeStyle='#8a6a4a'; g.lineWidth=2; g.beginPath(); g.moveTo(256,96); g.lineTo(256,496); g.moveTo(512,96); g.lineTo(512,496); g.moveTo(16,296); g.lineTo(752,296); g.stroke();
    const feld=(i)=>[128+(i%3)*256,(i<3?190:390)];
    { const [x,y]=feld(0); g.fillStyle='#ffe27a'; g.strokeStyle='#5a4a2a'; g.lineWidth=4; g.beginPath(); g.arc(x,y-20,40,0,7); g.fill(); g.stroke(); g.fillStyle='#8a8a8a'; g.fillRect(x-16,y+18,32,26); schrift(g,'Glühbirne',30,'#3a2a1a',x,y+74); }
    { const [x,y]=feld(1); g.strokeStyle='#6a4a2a'; g.fillStyle='#c0763a'; g.lineWidth=4; g.beginPath(); for(let i=0;i<24;i++){ const a=i*Math.PI/12, rr=i%2?36:48; g.lineTo(x+Math.cos(a)*rr,y-10+Math.sin(a)*rr); } g.closePath(); g.fill(); g.stroke(); g.fillStyle='#f2e4c4'; g.beginPath(); g.arc(x,y-10,14,0,7); g.fill(); g.stroke(); schrift(g,'Zahnrad',30,'#3a2a1a',x,y+74); }
    { const [x,y]=feld(2); g.fillStyle='#3a3a40'; g.fillRect(x-56,y-22,70,38); g.fillRect(x-40,y-60,16,40); g.strokeStyle='#4a4e56'; g.lineWidth=6; g.beginPath(); g.arc(x+36,y,30,0,7); g.stroke(); g.fillStyle='#ffffff'; g.beginPath(); g.arc(x-32,y-72,12,0,7); g.arc(x-20,y-86,9,0,7); g.fill(); schrift(g,'Dampfmaschine',24,'#3a2a1a',x,y+74); }
    { const [x,y]=feld(3); g.fillStyle='#3a3a40'; g.fillRect(x-50,y-14,100,24); g.fillStyle='#ffffff'; g.fillRect(x-40,y-50,80,34); schrift(g,'ABC',26,'#2a2a2a',x,y-33); g.fillStyle='#7a5028'; g.fillRect(x-60,y+10,120,14); schrift(g,'Buchdruck',30,'#3a2a1a',x,y+74); }
    { const [x,y]=feld(4); g.strokeStyle='#2a5a9a'; g.lineWidth=6; g.beginPath(); g.moveTo(x-50,y-50); for(let i=0;i<7;i++) g.lineTo(x+(i%2?-36:36),y-50+i*14+14); g.lineTo(x,y+50); g.stroke(); schrift(g,'Feder',30,'#3a2a1a',x,y+74); }
    { const [x,y]=feld(5); g.strokeStyle='#2a2a2a'; g.lineWidth=5; g.beginPath(); g.arc(x-14,y-8,44,0,7); g.stroke(); g.beginPath(); g.arc(x+50,y+26,14,0,7); g.stroke(); g.beginPath(); g.moveTo(x-14,y-8); g.lineTo(x-4,y-52); g.moveTo(x-14,y-8); g.lineTo(x+50,y+26); g.stroke(); schrift(g,'Hochrad',30,'#3a2a1a',x,y+74); } });
}
/* Globus (Weltkarte, Länge über die Breite) */
function globusBild(){
  return bild(512,256,(g)=>{ g.fillStyle='#3a8ad0'; g.fillRect(0,0,512,256); g.fillStyle='#6ab05a';
    [[110,90,60,40],[150,170,24,46],[250,80,34,30],[270,150,36,48],[360,86,70,36],[420,170,36,22],[60,44,26,16]].forEach(([x,y,a,b])=>{ g.beginPath(); g.ellipse(x,y,a,b,0,0,7); g.fill(); });
    g.fillStyle='#d8c890'; [[330,80,26,16],[250,150,16,22]].forEach(([x,y,a,b])=>{ g.beginPath(); g.ellipse(x,y,a,b,0,0,7); g.fill(); });
    g.fillStyle='#f4f8fc'; g.fillRect(0,0,512,16); g.fillRect(0,240,512,16); });
}
/* Fenster: Fabrikschornsteine mit Rauch im Abendlicht */
function fabrikBild(){
  return bild(2048,256,(g)=>{ const v=g.createLinearGradient(0,0,0,256); v.addColorStop(0,'#7aa8d2'); v.addColorStop(.6,'#f1d9a2'); v.addColorStop(1,'#f4b878'); g.fillStyle=v; g.fillRect(0,0,2048,256);
    g.fillStyle='rgba(255,246,200,.9)'; g.beginPath(); g.arc(1500,130,34,0,7); g.fill();
    g.fillStyle='rgba(130,130,138,.55)'; [[260,44,34],[320,30,40],[392,20,34],[900,52,30],[960,40,38],[1030,28,34],[1620,56,32],[1690,42,38],[1760,30,34],[1990,70,26]].forEach(([x,y,r])=>{ g.beginPath(); g.arc(x,y,r,0,7); g.fill(); });
    g.fillStyle='#8a7a7c'; for(let x=0;x<2048;x+=76){ const hh=44+((x*7)%58); g.fillRect(x,226-hh,72,hh+30); }
    [200,880,1590,1960].forEach(cx=>{ g.fillStyle='#6a4034'; g.beginPath(); g.moveTo(cx-14,256); g.lineTo(cx-9,90); g.lineTo(cx+9,90); g.lineTo(cx+14,256); g.fill(); g.fillStyle='#4a2a22'; g.fillRect(cx-12,84,24,10); });
    g.fillStyle='#5a4a4c'; for(let x=20;x<2048;x+=130){ g.fillRect(x,206,120,50); g.beginPath(); g.moveTo(x-6,206); g.lineTo(x+60,176); g.lineTo(x+126,206); g.fill(); }
    g.fillStyle='#ffd070'; for(let x=40;x<2048;x+=130){ g.fillRect(x,222,14,12); g.fillRect(x+40,222,14,12); } });
}
function manometerBild(){
  return bild(128,128,(g)=>{ g.fillStyle='#f6eed8'; g.beginPath(); g.arc(64,64,60,0,7); g.fill(); g.strokeStyle='#2a2a2a'; g.lineWidth=3;
    for(let i=0;i<11;i++){ const a=Math.PI*.75+i*Math.PI*1.5/10; g.beginPath(); g.moveTo(64+Math.cos(a)*44,64+Math.sin(a)*44); g.lineTo(64+Math.cos(a)*54,64+Math.sin(a)*54); g.stroke(); }
    g.strokeStyle='#d83a2a'; g.lineWidth=7; g.beginPath(); g.arc(64,64,36,Math.PI*1.85,Math.PI*2.25); g.stroke(); });
}
function gangBild(){
  return bild(256,256,(g)=>{ const v=g.createLinearGradient(0,0,0,256); v.addColorStop(0,'#9a6a40'); v.addColorStop(1,'#ffe8b0'); g.fillStyle=v; g.fillRect(0,0,256,256);
    g.strokeStyle='rgba(70,36,14,.35)'; g.lineWidth=3; for(let y=0;y<256;y+=32){ g.beginPath(); g.moveTo(0,y); g.lineTo(256,y); g.stroke(); for(let x=(y/32%2)*32;x<256;x+=64){ g.beginPath(); g.moveTo(x,y); g.lineTo(x,y+32); g.stroke(); } } });
}
function portalBild(){
  return bild(512,512,(g)=>{ const v=g.createRadialGradient(256,256,0,256,256,256); v.addColorStop(0,'rgba(255,255,255,1)'); v.addColorStop(.35,'rgba(255,232,150,.92)'); v.addColorStop(.7,'rgba(255,170,60,.45)'); v.addColorStop(1,'rgba(255,140,40,0)'); g.fillStyle=v; g.fillRect(0,0,512,512);
    g.strokeStyle='rgba(255,255,255,.7)'; g.lineWidth=6; for(let i=0;i<5;i++){ g.beginPath(); g.arc(256,256,40+i*38,i*1.3,i*1.3+2.2); g.stroke(); } });
}
function etikettBild(text){ return bild(256,96,(g)=>{ g.fillStyle='#f0e0b0'; g.fillRect(0,0,256,96); g.strokeStyle='#8a2a1a'; g.lineWidth=6; g.strokeRect(5,5,246,86); schrift(g,text,38,'#3a2214',128,50); }); }
function druckBild(){ return bild(128,96,(g)=>{ g.fillStyle='#f4ecd6'; g.fillRect(0,0,128,96); g.fillStyle='#2a2a2a'; g.fillRect(14,12,100,10); for(let i=0;i<5;i++) g.fillRect(14,34+i*10,i%2?70:100,4); }); }

/* ---------- Ausgang: das Zahnradtor ---------- */
function baueTuer(k,sc,hinten){
  const Z=HINTEN, GY=2.7, R=2.6, GZ=Z+.5;
  /* Gang dahinter: warm leuchtende Backsteinwände, Boden, Decke, am Ende das Zeitportal */
  const gang=gangBild(), fl=gruppe(hinten,0,0,0);
  [-1,1].forEach(v=>{ const m=new THREE.Mesh(new THREE.PlaneGeometry(8,7),new THREE.MeshBasicMaterial({map:gang})); m.position.set(AX+v*2.7,3.5,Z-4.2); m.rotation.y=-v*Math.PI/2; hinten.add(m); });
  hell(box(fl,5.4,.04,8,0x8a7a62,AX,-.012,Z-4.2)); hell(box(fl,.5,.02,7.6,MESSING,AX,.012,Z-4.4)); hell(box(fl,5.4,.1,8,0x2a1c12,AX,6.3,Z-4.2));
  const ende=new THREE.Mesh(new THREE.PlaneGeometry(5.4,7),new THREE.MeshBasicMaterial({color:0xffe9a8})); ende.position.set(AX,3.5,Z-8.2); hinten.add(ende);
  const portal=lebt(hinten,AX,3.0,Z-8.1), pm=new THREE.Mesh(new THREE.PlaneGeometry(5,5),new THREE.MeshBasicMaterial({map:portalBild(),transparent:true,depthWrite:false})); portal.add(pm);
  schein(hinten,'rgba(255,236,170,.85)',AX,3.0,Z-7.7,6.5);
  k.anim.push(t=>{ portal.rotation.z=-t*.35; });
  verschmelze(fl);
  /* Eisenrahmen mit Eckstücken (aus dem Rechteck wird ein Achteck, rund um das Zahnrad) */
  const rm=gruppe(hinten,AX,0,Z);
  [-1,1].forEach(v=>{ box(rm,.36,5.6,.7,EISEN,v*2.88,2.8,.15); box(rm,.5,.16,.76,MESSING,v*2.88,5.58,.15); box(rm,.5,.16,.76,MESSING,v*2.88,.08,.15);
    [0,5.4].forEach(y=>{ box(rm,1.3,1.3,.6,EISEN,v*2.7,y,.05).rotation.z=Math.PI/4; ball(rm,.07,MESSING,v*2.7,y===0?.55:4.85,.38); });
    [1.2,3.2].forEach(y=>ball(rm,.07,MESSING,v*2.88,y,.52)); });
  verschmelze(rm);
  /* Zahnstange oben, an der das Rad hängt */
  const rk=gruppe(hinten,0,0,GZ);
  box(rk,11.8,.3,.3,EISEN,4.1,5.65,0); box(rk,11.8,.06,.34,MESSING,4.1,5.82,0);
  for(let i=0;i<22;i++) box(rk,.24,.12,.22,MESSING,-1.7+i*.5236,5.46,0);
  [-1.4,4.1,9.7].forEach(x=>box(rk,.3,.3,.5,EISEN,x,5.65,-.25));
  verschmelze(rk);
  /* das riesige Zahnrad */
  const tor=rad(hinten,AX,GY,GZ,R,KUPFER,{tiefe:.34,fenster:6,nabe:MESSING});
  hell(ring(tor.g,2.07,.05,MESSING,0,0,.18)); hell(ball(tor.g,.2,GOLD,0,0,.26));
  /* Antrieb: Kette kleiner Zahnräder über der Zahnstange, dreht beim Öffnen schnell mit */
  const antrieb=raeder(hinten,GZ);
  { let a=antrieb.neu(1.5,6.45,.55,MESSING); [.4,.55,.4,.55,.4,.55,.4].forEach((r,i)=>{ a=antrieb.an(a,0,r,i%2?MESSING:KUPFER); }); }
  /* Signallichter am Rahmen: rot = zu, grün = offen */
  const sig=new THREE.MeshLambertMaterial({color:0x601010,emissive:0xd02020});
  [-1,1].forEach(v=>hell(box(hinten,.26,.26,.06,sig,AX+v*2.88,4.6,Z+.52)));
  /* Zahlenschloss gut sichtbar rechts neben dem Tor auf einer Eisenplatte */
  const zs=gruppe(hinten,AX+4.0,0,Z);
  box(zs,1.7,1.5,.12,EISEN,0,1.9,.07); [2.72,1.08].forEach(y=>box(zs,1.8,.1,.16,MESSING,0,y,.07)); [-.75,.75].forEach(x=>[1.4,2.4].forEach(y=>ball(zs,.06,MESSING,x,y,.15)));
  const sl=ZR.zahlenschloss(zs,0,1.88,.26); sl.scale.setScalar(1.35); verschmelze(zs);
  const glanzSchloss=schein(hinten,'rgba(255,225,110,.4)',AX+4.0,1.9,Z+.75,1.6);
  const licht=new THREE.PointLight(0xffe2a8,.35,12,1.5); licht.position.set(AX,3.4,Z-3.6); sc.add(licht);
  k.kasten(AX,Z+.6,5.8,1.5);        /* geschlossenes Tor und Rahmen */
  k.kasten(1.4,Z+.6,5.4,1.2);        /* hier rollt das Zahnrad hin */
  k.kasten(AX+4.0,Z+.2,1.9,.7);      /* Schlossplatte */
  return ausgang(k,{ name:'Zahnradtor', einfach:'Großes Zahnrad', steh:[AX,-11.0], durch:[AX,-18.6],
    treffer:{x:AX,y:2.7,z:Z+.5,b:5.6,h:5.4,t:1.4}, schildOben:[AX,6.0,-12.6], glanz:[AX,2.7,Z+1.3],
    bewege:(auf,t)=>{ const w=Math.max(0,Math.min(1,(auf-.04)/.9)), e=w*w*(3-2*w), x=AX-5.6*e;
      tor.g.position.x=x; tor.g.rotation.z=(x-AX)/R; antrieb.dreh((t||0)*.5+e*14);
      const gruen=w>.3; sig.emissive.setHex(gruen?0x20c040:(Math.sin((t||0)*4)>-.2?0xd02020:0x701010)); sig.color.setHex(gruen?0x106020:0x601010);
      glanzSchloss.visible=auf<.05; licht.intensity=.35+.6*auf; } });
}

/* ---------- Möbel und Deko ---------- */
function fass(par,x,z){ const g=gruppe(par,x,0,z); walze(g,.46,1.0,BLECH2,0,.5,0); [.2,.5,.8].forEach(y=>ring(g,.465,.03,EISEN,0,y,0).rotation.x=Math.PI/2); walze(g,.38,.03,EISEN,0,1.01,0); walze(g,.07,.06,MESSING,.2,1.05,.1); return g; }
function kistePlain(par,x,z,dreh){ const g=gruppe(par,x,0,z); g.rotation.y=dreh||0; box(g,1.2,.6,.9,HOLZ,0,.3,0); [-.5,.5].forEach(a=>box(g,.1,.62,.94,HOLZ3,a,.31,0)); box(g,1.24,.06,.94,HOLZ2,0,.63,0); box(g,1.1,.5,.8,PAPPE,0,.88,0); box(g,1.14,.04,.84,HOLZ3,0,1.13,0); return g; }
function hocker(par,x,z){ const g=gruppe(par,x,0,z); walze(g,.3,.06,HOLZ,0,.5,0); [0,1,2].forEach(i=>{ const a=i*2.09; strich(g,[Math.cos(a)*.2,.0,Math.sin(a)*.2],[Math.cos(a)*.14,.5,Math.sin(a)*.14],.025,HOLZ3); });
  box(g,.4,.14,.26,EISEN,0,.6,0); box(g,.4,.04,.06,ROT,0,.7,0); box(g,.1,.06,.26,HOLZ2,.1,.68,0); return g; }
function wagen(par,x,z){ const g=gruppe(par,x,0,z); box(g,1.5,.1,.8,HOLZ,0,.45,0); [-1,1].forEach(v=>box(g,1.5,.3,.05,HOLZ2,0,.62,v*.38)); [-1,1].forEach(v=>box(g,.05,.3,.8,HOLZ2,v*.72,.62,0));
  [-.5,.5].forEach(a=>[-1,1].forEach(v=>vorn(walze(g,.2,.06,SCHWARZ,a,.2,v*.42)))); strich(g,[.72,.5,0],[1.15,1.0,0],.03,METALL2); box(g,.1,.04,.5,METALL2,1.15,1.0,0);
  box(g,.4,.12,.3,EISEN,-.3,.56,0); festRad(g,.2,.52,.1,.2,KUPFER); festRad(g,.35,.54,-.15,.14,MESSING); return g; }
function holzstapel(par,x,z){ const g=gruppe(par,x,0,z); for(let l=0;l<5;l++) for(let i=0;i<4;i++) box(g,1.2,.16,.52,l%2?HOLZ:HELLHOLZ,l%2?(i-1.5)*.02:0,.1+l*.17,(i-1.5)*.56); for(let l=0;l<2;l++) [-.5,.5].forEach(a=>box(g,.1,.02,2.3,HOLZ3,a,.19+l*.34,0)); return g; }
function amboss(par,x,z){ const g=gruppe(par,x,0,z); walze(g,.4,.55,HOLZ2,0,.28,0); walze(g,.42,.04,EISEN,0,.56,0); box(g,.34,.2,.22,EISEN,0,.68,0); box(g,.85,.12,.32,EISEN,0,.84,0); box(g,.32,.1,.24,EISEN,.55,.84,0); box(g,.9,.03,.34,BLECH2,0,.91,0); return g; }
function buecherregal(par,x,z){
  const g=gruppe(par,x,0,z); g.rotation.y=Math.PI/2; const bs=4.2, hh=4.0, FARBEN=[ROT,BLAU,GRUEN,ORANGE,0x7a4a8a,HOLZ3,CREME,0x2a6a7a];
  box(g,bs,hh,.1,HOLZ3,0,hh/2,-.2); [-1,1].forEach(v=>box(g,.1,hh,.5,HOLZ2,v*bs/2,hh/2,0)); for(let i=0;i<=4;i++) box(g,bs,.1,.5,HOLZ2,0,.1+i*(hh-.2)/4,0);
  for(let i=0;i<4;i++){ let x0=-bs/2+.2; let j=0; while(x0<bs/2-.5){ const bw=.1+((i*7+j*3)%4)*.03, bh=.55+((i*5+j*11)%5)*.06; box(g,bw,bh,.3,FARBEN[(i*3+j)%FARBEN.length],x0+bw/2,.15+i*(hh-.2)/4+bh/2+.05,-.02); x0+=bw+.02; j++; if(j%9===0) x0+=.5; } }
  ball(g,.14,MESSING,-1.2,hh+.15,0); return g;
}
/* Treibriemen-Scheiben mit Riemen oben an einer Wand: Scheiben [x,r] auf Höhe y, Tiefe z; k.anim dreht sie */
function scheibenband(k,par,y,z,liste,tempo){
  const R=liste.map(([x,r])=>rad(par,x,y,z,r,KUPFER,{glatt:true,fenster:4,tiefe:.12,nabe:MESSING}));
  const bel=gruppe(par,0,0,0);
  for(let i=0;i<R.length-1;i++){ const a=R[i], b=R[i+1]; strich(bel,[a.x,y+a.r,z],[b.x,y+b.r,z],.035,LEDER); strich(bel,[a.x,y-a.r,z],[b.x,y-b.r,z],.035,LEDER); }
  verschmelze(bel);
  k.anim.push(t=>R.forEach(s=>{ s.g.rotation.z=-t*tempo*R[0].r/s.r; }));
}
/* kleiner Dampfroboter aus Blech, Blick nach +x (laeufer erwartet +x) */
function roboter(k,par){
  const w=gruppe(par,0,0,0), m=gruppe(w,0,0,0);
  box(m,.8,.85,.62,BLECH,0,.98,0); box(m,.82,.1,.64,KUPFER,0,.68,0); box(m,.82,.1,.64,KUPFER,0,1.32,0);
  [-.3,0,.3].forEach(z=>[.72,1.28].forEach(y=>ball(m,.035,MESSING,.42,y,z)));
  box(m,.04,.34,.34,0x1c1814,.42,.98,0); ring(m,.15,.025,MESSING,.45,.98,0).rotation.y=Math.PI/2; hell(box(m,.02,.08,.18,mat(0xfff0a0,{emissive:0xe8c060}),.45,.98,0));
  box(m,.5,.4,.46,BLECH,.04,1.68,0); box(m,.04,.14,.36,mat(0x7ad8ff,{emissive:0x3a98c8}),.3,1.7,0); ball(m,.2,BLECH2,.04,1.9,0,1,.5,.9);
  walze(m,.07,.34,EISEN,-.2,2.0,0); walze(m,.1,.06,MESSING,-.2,2.2,0); strich(m,[.04,1.9,0],[.04,2.3,0],.015,METALL); ball(m,.05,ROT,.04,2.33,0);
  [-1,1].forEach(v=>{ box(m,.14,.5,.14,BLECH2,0,1.0,v*.4); ball(m,.09,KUPFER,0,.72,v*.4); box(m,.34,.2,.06,EISEN,0,.42,v*.34); });
  verschmelze(m);
  const rader=[[.3,.34],[.3,-.34],[-.3,.34],[-.3,-.34]].map(([x,z])=>rad(w,x,.24,z,.22,EISEN,{glatt:true,fenster:4,tiefe:.08,nabe:MESSING}));
  k.anim.push(t=>rader.forEach(R=>{ R.g.rotation.z=-t*4; }));
  dampf(k,w,-.2,2.28,0,3,.9,.4,2.0,-.3);
  return w;
}

/* ---------- Raum ---------- */
function baue(k){
  const sc=k.scene;
  const h=ZR.huelle(k,{ B,T,H, himmelLicht:0xfff0d8, grund:0x6a4a30, staerke:.8, sonne:0xffe2b0, sonneStaerke:.4,
    wandBild:ZR.ziegelBild([150,72,50],'#c9b89c'), bodenBild:ZR.pflasterBild([118,104,92],'#4a3e34'), bodenWdh:[B/6,T/6],
    leiste:0x4a2c14, sockel:1.1, sockelFarbe:0x7a5028, oeffnung:{x:AX,b:5.4,h:5.4} });
  sc.background=new THREE.Color(0x1c140e);
  const hinten=h.hinten, links=h.links, rechts=h.rechts, Z=HINTEN;
  const tuer=baueTuer(k,sc,hinten);

  /* ---------- Rückwand: Querbalken, Pfosten, Riemenscheiben, Zahnrad-Kette über dem Tor ---------- */
  const dh=gruppe(hinten,0,0,0);
  box(dh,B,.32,.3,HOLZ3,0,5.65,Z+.15);
  [-17.6,-11.15,-4.0,12.7,17.6].forEach(x=>box(dh,.4,H,.34,HOLZ3,x,H/2,Z+.17));
  box(dh,AX-2.2+B/2,.16,.05,METALL2,(-B/2+AX-2.2)/2,.08,Z+.03);
  verschmelze(dh); ohneSchatten(dh);
  scheibenband(k,hinten,6.3,Z+.5,[[-16,.55],[-11.5,.4],[-7,.7],[-2.5,.45]],.6);
  { const c=raeder(hinten,Z+.5); let a=c.neu(11.4,6.4,.55,KUPFER); [.4,.55,.4,.55,.4,.55,.4].forEach((r,i)=>{ a=c.an(a,0,r,i%2?KUPFER:MESSING); }); k.anim.push(t=>c.dreh(t*.5)); }

  /* ---------- linke Wand: Steinpfeiler, Werkzeugwand, Anzeigetafel mit Zeigern, Rohrleitung, Zahnradkette ---------- */
  const dl=gruppe(links,0,0,0), lw=gruppe(dl,-18,0,0); lw.rotation.y=Math.PI/2;   /* lokal: x entlang der Wand (Welt -z), z von der Wand weg (Welt +x) */
  [-11.8,-6.4,7.4,13.0].forEach(z=>{ box(lw,.5,H,.5,ZIEGEL,-z,H/2,.25); box(lw,.62,.18,.62,STEIN,-z,H-.1,.25); box(lw,.62,.18,.62,STEIN,-z,.1,.25); });
  /* Werkzeugwand hinter der Erfinderin (Welt z = -2) */
  box(lw,3.4,2.4,.1,HOLZ,2.0,3.2,.05);
  box(lw,.07,.9,.05,HOLZ2,1.0,3.3,.12); box(lw,.3,.16,.1,EISEN,1.0,3.82,.12);
  [[1.6,.55],[2.0,.65],[2.4,.8]].forEach(([x,l])=>{ box(lw,.08,l,.04,METALL,x,3.0+l/2-.25,.12); ring(lw,.1,.03,METALL,x,3.0+l-.2,.12); });
  box(lw,.08,.5,.04,METALL,2.9,3.1,.12); box(lw,.18,.14,.04,ROT,2.9,3.4,.12);
  walze(lw,.1,.34,HOLZ2,1.35,2.6,.12).rotation.x=Math.PI/2; box(lw,.07,.7,.05,HOLZ2,1.35,3.0,.12);
  box(lw,.12,.16,.06,DUNKEL,2.2,2.3,.12);
  /* Anzeigetafel mit vier Druckmessern (Welt z = 4 bis 6) */
  box(lw,3.0,1.4,.12,EISEN,-5.05,3.6,.06);
  const man=manometerBild(), nad=[];
  [-6.1,-5.4,-4.7,-4.0].forEach((x,i)=>{ ZR.tafel(lw,man,.56,.56,x,3.6,.14); ring(lw,.29,.03,MESSING,x,3.6,.14); const n=lebt(lw,x,3.6,.16); box(n,.025,.24,.01,ROT,0,.1,0); nad.push(n); });
  k.anim.push(t=>nad.forEach((n,i)=>{ n.rotation.z=-.4-Math.abs(Math.sin(t*.4+i*1.7))*1.6; }));
  /* Rohre */
  rohrLauf(lw,[[-13,4.75,.3],[-3,4.75,.3],[3,4.75,.3],[11.8,4.75,.3]],.09,KUPFER);
  [11.8,6.4,-7.4].forEach(x=>{ strich(lw,[x,4.75,.3],[x,1.1,.3],.085,KUPFER); ball(lw,.13,MESSING,x,1.2,.3); });
  ventil(lw,-6.0,4.85,.3); ventil(lw,7.0,4.85,.3);
  dampf(k,lw,-6.0,5.0,.3,3,1.0,.45,2.4,0);
  /* Zahnradkette ganz oben (Welt z von 7 bis -1) */
  { const c=raeder(lw,.3); let a=c.neu(-7,6.3,.55,KUPFER); [.4,.55,.4,.55,.4,.55,.4,.55].forEach((r,i)=>{ a=c.an(a,0,r,i%2?MESSING:KUPFER); }); k.anim.push(t=>c.dreh(t*.45)); }
  verschmelze(dl); ohneSchatten(dl);

  /* ---------- rechte Wand: Fensterband zu den Fabrikschornsteinen, Sims, Rohr, Zahnradkette ---------- */
  const dr=gruppe(rechts,0,0,0), rw=gruppe(dr,B/2,0,0); rw.rotation.y=-Math.PI/2;   /* lokal: x entlang der Wand (Welt +z), z von der Wand weg (Welt -x) */
  { const m=schirm(rechts,fabrikBild(),T-2,3.4,B/2-.08,3.95,0); m.rotation.y=-Math.PI/2; }
  [-12.5,-6.5,-.5,5.5,11.5,12.8].forEach(z=>box(dr,.22,3.7,.16,EISEN,B/2-.15,3.95,z));
  [2.1,5.7].forEach(y=>box(dr,.24,.14,T-1.6,EISEN,B/2-.15,y,0));
  box(dr,.5,.14,T-1.6,STEIN,B/2-.3,2.0,0);
  rohrLauf(rw,[[-12.5,1.5,.3],[-3,1.5,.3],[3,1.5,.3],[12.5,1.5,.3]],.08,KUPFER);
  [-8,8].forEach(x=>{ strich(rw,[x,1.5,.3],[x,.3,.3],.075,KUPFER); ball(rw,.12,MESSING,x,.4,.3); });
  ventil(rw,-2.0,1.6,.3); ventil(rw,5.0,1.6,.3);
  dampf(k,rw,5.0,1.8,.3,3,1.0,.45,2.6,0);
  [-13.0,13.0].forEach(z=>{ box(rw,.5,H,.5,ZIEGEL,z,H/2,.25); box(rw,.62,.18,.62,STEIN,z,H-.1,.25); box(rw,.62,.18,.62,STEIN,z,.1,.25); });
  { const c=raeder(rw,.3); let a=c.neu(-10,6.4,.55,MESSING); [.4,.55,.4,.55,.4,.55,.4,.55,.4].forEach((r,i)=>{ a=c.an(a,0,r,i%2?KUPFER:MESSING); }); k.anim.push(t=>c.dreh(-t*.4)); }
  /* zwei Spatzen auf dem Sims, hüpfen und drehen den Kopf */
  const spatzen=[ZR.vogel(dr,B/2-.34,2.07,-6.2,Math.PI,0x8a6a48,0xe8dcc0), ZR.vogel(dr,B/2-.34,2.07,-5.5,Math.PI-.5,0x7a5a3c,0xdcd0b4)];
  k.anim.push(t=>spatzen.forEach((v,i)=>{ const s=Math.max(0,Math.sin(t*1.3+i*2.4)); const hop=Math.pow(s,10)*.14; v.g.position.y=2.07+hop; v.g.rotation.y=Math.PI-i*.5+Math.sin(t*.8+i*1.7)*.5; v.fluegel.forEach((f,j)=>{ f.rotation.x=(j?-1:1)*(hop>.02?.9:.08); }); }));
  verschmelze(dr); ohneSchatten(dr);

  /* ---------- Hängelampen (leuchtende Glaskugeln, ohne Flamme) ---------- */
  const lp=gruppe(sc,0,0,0);
  const LAMPEN=[[-9,-1],[0,-7],[10,0],[-11,6],[2,6],[12,5]];
  LAMPEN.forEach(([x,z])=>gaslampe(lp,x,5.9,z,1.0));
  verschmelze(lp); ohneSchatten(lp);
  LAMPEN.forEach(([x,z])=>schein(sc,'rgba(255,226,140,.55)',x,5.9,z,2.6));
  [[-8,4.8,-2],[9,4.8,3]].forEach(([x,y,z])=>{ const l=new THREE.PointLight(0xffe6b8,.28,18,1.5); l.position.set(x,y,z); sc.add(l); });

  /* ---------- Möbel und Deko am Boden ---------- */
  const v=gruppe(sc,0,0,0);
  [[16.3,11.4],[15.3,12.2],[16.8,10.1]].forEach(([x,z])=>{ fass(v,x,z); k.kreis(x,z,.5); });
  [[-9.5,-.3],[-8.7,.6]].forEach(([x,z])=>{ fass(v,x,z); k.kreis(x,z,.5); });
  kistePlain(v,6.0,7.5,.2); k.kasten(6.0,7.5,1.4,1.2);
  hocker(v,3.5,2.5); k.kreis(3.5,2.5,.4);
  wagen(v,-1.0,9.0); k.kasten(-1.0,9.0,1.7,1.0);
  fass(v,14.0,5.0); k.kreis(14.0,5.0,.5);
  holzstapel(v,-16.7,-9.3); k.kasten(-16.7,-9.3,1.4,2.6);
  amboss(v,-16.6,3.6); k.kreis(-16.6,3.6,.5);
  buecherregal(v,-17.2,10.5); k.kasten(-17.1,10.5,.8,4.4);
  ZR.topfblume(v,16.6,0,-9.8,GELB,1.4); k.kreis(16.6,-9.8,.35);
  verschmelze(v); ohneSchatten(v);

  /* Zahnrad im Boden: dreht sich ganz langsam (nicht fest, man läuft darüber) */
  { const fb=gruppe(sc,-7.0,.05,3.8); fb.rotation.x=-Math.PI/2; const fg=rad(fb,0,0,0,2.0,BRONZE,{tiefe:.05,fenster:6,nabe:MESSING}); k.anim.push(t=>{ fg.g.rotation.z=t*.12; }); }

  /* Schienen für den Dampfroboter (flach, nicht fest) */
  const PFAD=[[-12.5,6.4],[-4.8,6.4],[-3.2,8.0],[-3.2,9.2],[-4.8,10.8],[-12.5,10.8],[-14.1,9.2],[-14.1,8.0]];
  { const s=gruppe(sc,0,0,0);
    PFAD.forEach((p,i)=>{ const q=PFAD[(i+1)%PFAD.length], dx=q[0]-p[0], dz=q[1]-p[1], l=Math.hypot(dx,dz), nx=-dz/l*.3, nz=dx/l*.3;
      strich(s,[p[0]+nx,.04,p[1]+nz],[q[0]+nx,.04,q[1]+nz],.03,METALL2); strich(s,[p[0]-nx,.04,p[1]-nz],[q[0]-nx,.04,q[1]-nz],.03,METALL2);
      const n=Math.floor(l/.7); for(let j=0;j<n;j++){ const u=(j+.5)/n, b=box(s,.12,.04,.7,HOLZ3,p[0]+dx*u,.02,p[1]+dz*u); b.rotation.y=Math.atan2(dx,dz)+Math.PI/2; } });
    verschmelze(s); ohneSchatten(s); }

  /* ---------- Leben ---------- */
  const leute=gruppe(sc,0,0,0);
  /* Erfinderin mit Schutzbrille hämmert an der Werkbank */
  { const f=ZR.person(k,leute,-14.7,-2.0,Math.PI/2,{ farbe:HELLBLAU, hose:0x3a3a48, haar:0x3a2214, kittel:0x8a6038, ruhig:true });
    brille(f.kopf); ball(f.kopf,.13,0x3a2214,0,.33,-.14);
    k.anim.push(t=>{ f.armR.rotation.x=-1.05+Math.sin(t*5)*.2; f.armL.rotation.x=-.9+Math.sin(t*2.2)*.08; f.kopf.rotation.x=.25+Math.sin(t*.9)*.05; });
    k.kreis(-14.7,-2.0,.45); }
  /* Gehilfe mit Kappe zieht den Hebel der Druckerpresse */
  { const f=ZR.person(k,leute,4.6,-5.8,-Math.PI/2,{ farbe:0xc8a878, hose:HOLZ3, haar:0x5a3a1a, kappe:0x5a5a62, ruhig:true });
    k.anim.push(t=>{ const q=.5-.5*Math.cos(t*1.1); f.armR.rotation.x=-1.0+.45*q; f.armL.rotation.x=-1.0+.45*q; f.kopf.rotation.y=Math.sin(t*.5)*.2; });
    k.kreis(4.6,-5.8,.45); }
  /* Dampfroboter fährt auf seiner Bahn */
  { const w=roboter(k,sc); laeufer(k,w,PFAD,.9,0,0); }

  return { tuer, start:[-1.0,2.0] };
}

/* Verstecke für den Edelstein */
const verstecke=[[-16.9,-12.0],[-11.5,-9.0],[-5.5,-9.5],[-.5,-9.0],[4.0,-10.0],[13.0,-10.5],[17.0,-7.0],[8.5,-6.5],[-12.0,-7.0],[-4.0,-2.5],
  [6.5,.5],[14.5,-1.0],[-17.0,.8],[-10.5,2.0],[-3.5,3.5],[8.5,4.0],[16.8,3.0],[-17.0,6.5],[2.5,11.8],[13.0,12.0]];

/* Gegenstände: Reihenfolge = ort 1 bis 10. steh = Platz der Figur davor, treffer = Tippfläche [Breite, Höhe, Tiefe] */
const gegenstaende=[
  { x:-7.5, z:HINTEN, wand:'hinten', steh:[-7.5,-11.3], kasten:[5.8,.8], treffer:[5.8,3.6,.7], trefferY:1.6, baue(g){ /* 1 Wand mit Bauplänen */
      box(g,5.8,3.6,.12,HOLZ3,0,3.4,.06); box(g,5.5,3.3,.06,0xa87a48,0,3.4,.13);
      const blatt=(v,w,hh,x,y,rz)=>{ const m=ZR.tafel(g,bauplanBild(v),w,hh,x,y,.17); m.rotation.z=rz; };
      blatt(0,2.6,1.95,-1.3,3.7,.03); blatt(1,1.8,1.35,1.5,4.15,-.05); blatt(2,1.9,1.4,1.6,2.55,.04); blatt(3,1.5,1.12,-1.95,2.2,-.03);
      [[-2.55,4.6],[-.05,4.6],[.7,4.8],[2.4,4.8],[.75,3.3],[2.5,3.3],[-2.7,2.7],[-1.2,2.7]].forEach(([x,y])=>ball(g,.05,ROT,x,y,.2));
      box(g,5.8,.1,.34,HOLZ2,0,1.45,.17);
      [[-1.9,.14],[-.4,.12],[1.1,.14]].forEach(([x,r],i)=>{ quer(walze(g,r,1.1,i%2?CREME:PERGAMENT,x,1.64,.2)); quer(walze(g,r*.8,.06,0x1f58a6,x-.57,1.64,.2)); });
      box(g,.9,.04,.02,LEDER,2.3,1.6,.2); } },
  { x:-2.6, z:HINTEN, wand:'hinten', steh:[-2.6,-11.3], kasten:[1.7,.8], treffer:[1.7,5.5,.7], baue(g,k){ /* 2 Pendeluhr */
      box(g,1.5,.9,.62,HOLZ3,0,.45,0); box(g,1.64,.12,.7,HOLZ2,0,.96,.02); box(g,1.1,2.7,.5,HOLZ2,0,2.3,0); box(g,.84,1.95,.04,0x1a0e06,0,2.3,.26);
      [-1,1].forEach(a=>box(g,.06,2.0,.06,HOLZ3,a*.46,2.3,.27)); box(g,.92,.06,.06,HOLZ3,0,3.3,.27); box(g,.92,.06,.06,HOLZ3,0,1.3,.27);
      box(g,1.45,1.5,.55,HOLZ,0,4.45,0); box(g,1.64,.14,.64,HOLZ3,0,3.72,0); box(g,1.65,.16,.6,HOLZ3,0,5.28,0); box(g,1.2,.3,.5,HOLZ2,0,5.5,0); ball(g,.1,MESSING,0,5.75,0);
      vorn(walze(g,.58,.05,CREME,0,4.45,.28)); ring(g,.58,.05,MESSING,0,4.45,.3);
      for(let i=0;i<12;i++){ const a=i*Math.PI/6; box(g,i%3?.03:.05,i%3?.07:.12,.02,SCHWARZ,Math.sin(a)*.47,4.45+Math.cos(a)*.47,.32).rotation.z=-a; }
      [[.3,.4],[.2,.26]].forEach(([x,l],i)=>{ const hd=lebt(g,0,4.45,.34+i*.01); box(hd,.05,l,.02,SCHWARZ,0,l/2-.03,0); k.anim.push(t=>{ hd.rotation.z=-t*(i?.04:.5); }); });
      walze(g,.1,.4,MESSING,-.3,1.6,.33); strich(g,[-.3,2.45,.33],[-.3,1.8,.33],.012,METALL2); ball(g,.04,MESSING,-.3,2.45,.33);
      const p=lebt(g,0,3.35,.33); strich(p,[0,0,0],[0,-1.4,0],.015,MESSING); vorn(walze(p,.2,.05,MESSING,0,-1.45,0)); ring(p,.2,.03,GOLD,0,-1.45,.03); ball(p,.04,MESSING,0,0,0);
      k.anim.push(t=>{ p.rotation.z=Math.sin(t*2.4)*.18; }); } },
  { x:-13.0, z:-2.0, dreh:Math.PI/2, steh:[-11.0,-2.0], kasten:[1.1,3.9], treffer:[3.8,1.9,1.1], baue(g,k){ /* 3 Werkbank mit Werkzeug */
      box(g,3.8,.14,1.0,HELLHOLZ,0,.98,0); box(g,3.6,.22,.9,HOLZ2,0,.78,0);
      [-1.75,1.75].forEach(x=>[-.4,.4].forEach(z=>box(g,.18,.9,.18,HOLZ3,x,.45,z)));
      box(g,3.5,.08,.8,HOLZ2,0,.28,0); box(g,.9,.3,.5,PAPPE,-1.0,.47,0); box(g,.6,.3,.5,METALL2,.1,.47,0); walze(g,.2,.34,BLECH2,1.1,.45,0);
      /* Schraubstock am rechten Ende */
      box(g,.34,.3,.3,EISEN,1.55,1.2,.28); box(g,.1,.22,.3,EISEN,1.55,1.25,.0); strich(g,[1.55,1.18,.45],[1.55,1.18,.75],.025,METALL); ball(g,.05,EISEN,1.55,1.18,.78);
      /* Hammer */
      { const t=gruppe(g,-1.3,1.05,.12); t.rotation.y=.35; box(t,.6,.05,.05,HOLZ2,0,.03,0); box(t,.14,.14,.1,EISEN,.28,.06,0); }
      /* Zange mit stumpfen Backen */
      { const t=gruppe(g,-.4,1.06,.15); t.rotation.y=-.2; strich(t,[-.25,.02,-.05],[.12,.02,.04],.022,METALL); strich(t,[-.25,.02,.05],[.12,.02,-.04],.022,METALL); box(t,.14,.04,.1,METALL,.2,.02,0); ball(t,.03,MESSING,.02,.04,0); box(t,.12,.05,.05,ROT,-.28,.02,-.06); box(t,.12,.05,.05,ROT,-.28,.02,.06); }
      /* Schraubenschlüssel mit Ring und offenem Maul */
      { const t=gruppe(g,.5,1.06,-.1); t.rotation.y=.5; box(t,.6,.04,.1,METALL,0,.02,0); const o=ring(t,.1,.03,METALL,.36,.02,0,Math.PI*1.6); o.rotation.x=Math.PI/2; ring(t,.09,.03,METALL,-.36,.02,0).rotation.x=Math.PI/2; }
      /* Zahnräder auf der Platte, Ölkanne, Schraubenkästchen, Schreibtischlampe mit Glaskugel */
      festRad(g,-.7,1.07,-.28,.22,KUPFER); festRad(g,.1,1.07,-.3,.16,MESSING); festRad(g,.55,1.07,.2,.2,EISEN);
      walze(g,.1,.22,BLECH,1.0,1.1,-.25); strich(g,[1.0,1.18,-.25],[1.22,1.3,-.25],.015,BLECH); ring(g,.07,.015,BLECH,.9,1.22,-.25);
      box(g,.3,.1,.2,PAPPE,-1.6,1.1,-.2); [-.1,0,.1].forEach(a=>ball(g,.03,METALL,-1.6+a,1.17,-.2));
      walze(g,.12,.04,MESSING,1.5,1.07,-.3); strich(g,[1.5,1.08,-.3],[1.5,1.7,-.3],.02,MESSING); strich(g,[1.5,1.7,-.3],[1.3,1.85,-.3],.02,MESSING); ball(g,.14,glas(),1.28,1.8,-.3); } },
  { x:-8.5, z:-5.5, steh:[-8.5,-3.4], kasten:[3.0,1.3], treffer:[3.0,2.8,1.3], baue(g,k){ /* 4 Modell einer Dampfmaschine */
      box(g,2.7,.9,1.1,HOLZ2,0,.45,0); box(g,3.0,.1,1.3,HELLHOLZ,0,.95,0); box(g,.5,.14,.02,MESSING,0,.55,.56);
      const y0=1.0, yf=1.55, xf=1.1, rc=.18, L=.55;
      box(g,2.5,.08,.8,EISEN,0,y0+.04,0);
      const kes=gruppe(g,-.85,y0+.55,0); quer(walze(kes,.34,1.3,KUPFER,0,0,0)); [-1,1].forEach(v=>ball(kes,.34,KUPFER,v*.65,0,0,.4,1,1)); [-.4,0,.4].forEach(x=>quer(walze(kes,.355,.06,MESSING,x,0,0)));
      walze(kes,.12,.2,MESSING,-.25,.4,0); ball(kes,.12,MESSING,-.25,.5,0); walze(kes,.07,.3,MESSING,-.6,.42,0); ball(kes,.07,MESSING,-.6,.6,0);
      walze(g,.09,.8,EISEN,-1.3,2.3,0); walze(g,.13,.08,MESSING,-1.3,2.72,0);
      [-1.2,-.5].forEach(x=>box(g,.2,.3,.7,EISEN,x,y0+.2,0));
      strich(g,[-.5,1.9,0],[-.05,1.75,0],.035,MESSING);
      quer(walze(g,.17,.55,METALL2,.025,yf,0)); [-.27,.32].forEach(x=>quer(walze(g,.19,.05,MESSING,x,yf,0))); box(g,.3,.16,.22,MESSING,.025,yf+.2,0);
      [-.28,.28].forEach(z=>box(g,.14,.5,.1,EISEN,xf,y0+.3,z));
      [.4,.7].forEach(x=>{ box(g,.7,.03,.1,METALL2,x,yf-.09,.12); box(g,.7,.03,.1,METALL2,x,yf+.09,.12); });
      const rd=rad(g,xf,yf,0,.45,0x7a2a22,{glatt:true,fenster:6,tiefe:.1,nabe:MESSING}); ring(rd.g,.44,.04,EISEN,0,0,0); ball(rd.g,.05,MESSING,rc,0,.12);
      const ch=lebt(g,0,yf,.12); box(ch,.16,.1,.1,MESSING,0,0,0); box(ch,.55,.04,.04,METALL,-.3,0,0);
      const cr=lebt(g,0,0,.12); box(cr,L,.045,.04,KUPFER,L/2,0,0);
      k.anim.push(t=>{ const th=t*2.4, px=xf+rc*Math.cos(th), py=yf+rc*Math.sin(th), xc=px-Math.sqrt(L*L-(py-yf)*(py-yf));
        rd.g.rotation.z=th; ch.position.x=xc; cr.position.set(px,py,.12); cr.rotation.z=Math.atan2(yf-py,xc-px); });
      dampf(k,k.scene,-8.5-1.3,2.85,-5.5,5,1.3,.55,3.2,.15); dampf(k,k.scene,-8.2,1.95,-5.5,3,.7,.3,1.4,0);
      verschmelze(g); k.verdecker(g,-8.5,-5.5,1.6); } },
  { x:2.4, z:-5.8, steh:[2.4,-3.8], kasten:[2.0,1.4], treffer:[2.1,2.0,1.2], baue(g,k){ /* 5 Modell einer Druckerpresse */
      box(g,2.2,.9,1.2,HOLZ2,0,.45,0); box(g,2.4,.1,1.3,HELLHOLZ,0,.95,0); box(g,.5,.14,.02,MESSING,0,.55,.61);
      const y0=1.0;
      box(g,1.0,.16,.64,HOLZ2,0,y0+.08,0);
      [-1,1].forEach(v=>box(g,.2,1.3,.45,HOLZ,v*.62,1.65,0)); box(g,1.5,.3,.5,HOLZ2,0,2.4,0); box(g,1.6,.06,.54,MESSING,0,2.58,0);
      box(g,.6,.05,.4,0x3a3a40,0,1.19,0);
      for(let i=0;i<6;i++) for(let j=0;j<4;j++) box(g,.07,.03+((i+j)%3)*.012,.07,METALL,-.25+i*.1,1.23,-.14+j*.09);
      walze(g,.07,.9,EISEN,0,2.7,0); ball(g,.12,MESSING,0,3.0,0);
      box(g,.3,.06,.3,DUNKEL,-.95,1.03,.3); [-1,1].forEach(a=>walze(g,.08,.1,0x8a5a3a,-.95+a*.08,1.1,.3));
      box(g,.3,.14,.22,CREME,.95,1.07,.3); box(g,.3,.02,.2,CREME,.95,1.16,.3);
      ZR.tafel(g,druckBild(),.26,.19,.95,1.18,.3).rotation.x=-Math.PI/2;
      const hebel=lebt(g,0,2.78,0); box(hebel,1.6,.07,.07,HOLZ2,0,0,0); [-1,1].forEach(v=>ball(hebel,.1,EISEN,v*.82,0,0));
      const tiegel=lebt(g,0,1.7,0); box(tiegel,.9,.1,.55,METALL2,0,0,0); box(tiegel,.5,.05,.4,BLECH2,0,-.07,0);
      const stange=lebt(g,0,2.25,0); box(stange,.12,1,.12,EISEN,0,-.5,0);
      k.anim.push(t=>{ const q=.5-.5*Math.cos(t*1.1), y=1.75-.43*q; hebel.rotation.y=-q*1.5; tiegel.position.y=y; stange.scale.y=2.25-(y+.05); });
      verschmelze(g); k.verdecker(g,2.4,-5.8,1.5); } },
  { x:15.4, z:HINTEN, wand:'hinten', steh:[15.4,-11.3], kasten:[3.8,.8], treffer:[3.8,2.9,.6], trefferY:2.0, baue(g){ /* 6 Tafel der Erfindungen */
      box(g,3.9,3.0,.12,HOLZ3,0,3.4,.06); box(g,3.7,.2,.16,KUPFER,0,4.75,.08); ZR.tafel(g,tafelBild(),3.5,2.34,0,3.28,.13);
      [-1.3,1.3].forEach(x=>{ strich(g,[x,4.85,.1],[x,5.05,.55],.03,MESSING); strich(g,[x,5.05,.55],[x,4.75,.7],.03,MESSING); ball(g,.17,glas(),x,4.68,.72); walze(g,.07,.1,MESSING,x,4.88,.72); });
      box(g,3.9,.1,.2,HOLZ2,0,1.85,.14); } },
  { x:11.5, z:-3.5, steh:[11.5,-1.5], kasten:[1.9,1.3], treffer:[1.9,1.5,1.3], baue(g){ /* 7 Kiste mit Glühbirnen */
      box(g,1.8,.08,1.1,HOLZ2,0,.04,0); [-1,1].forEach(v=>{ box(g,1.8,.7,.07,HOLZ,0,.4,v*.52); box(g,.07,.7,1.1,HOLZ,v*.86,.4,0); });
      [-.7,.7].forEach(x=>box(g,.1,.72,1.14,HOLZ3,x,.4,0)); box(g,1.64,.1,.96,0xd8b868,0,.55,0);
      for(let i=0;i<3;i++) for(let j=0;j<3;j++){ const x=-.55+i*.55, z=-.3+j*.3, hh=.95+((i+j)%2)*.12;
        walze(g,.06,.16,METALL,x,hh-.2,z); ball(g,.15,glas(),x,hh+.02,z,1,1.15,1); walze(g,.05,.1,glas(),x,hh-.1,z); }
      const lose=gruppe(g,.0,.62,.64); lose.rotation.z=.5; ball(lose,.13,glas(),0,.12,0,1,1.15,1); walze(lose,.05,.16,METALL,0,-.06,0);
      ZR.tafel(g,etikettBild('Glühbirnen'),1.0,.38,0,.4,.545);
      schein(g,'rgba(255,230,140,.6)',0,1.3,0,2.4); } },
  { x:15.5, z:-5.0, r:.7, steh:[15.5,-3.0], treffer:[1.5,2.4,1.5], baue(g,k){ /* 8 Globus der Erfinderin */
      walze(g,.55,.08,HOLZ3,0,.04,0); rohr(g,.1,.16,.8,HOLZ2,0,.5,0,12); walze(g,.3,.06,HOLZ2,0,.1,0);
      ring(g,.82,.04,MESSING,0,1.55,0); box(g,.14,.1,.1,MESSING,0,.9,0);
      const neig=gruppe(g,0,1.55,0); neig.rotation.z=.41; strich(neig,[0,-.78,0],[0,.78,0],.025,MESSING);
      const dr=lebt(neig,0,0,0); ball(dr,.62,new THREE.MeshLambertMaterial({map:globusBild()}),0,0,0);
      k.anim.push(t=>{ dr.rotation.y=t*.3; });
      verschmelze(g); k.verdecker(g,15.5,-5.0,.8); } },
  { x:-14.5, z:HINTEN, wand:'hinten', steh:[-14.5,-11.3], kasten:[5.2,.8], treffer:[5.2,3.8,.7], trefferY:1.5, baue(g,k){ /* 9 Zahnrad-Wand: Brett mit ineinandergreifenden Zahnrädern */
      box(g,5.4,3.8,.14,HOLZ3,0,3.4,.07); box(g,5.1,3.5,.04,0x2a1a10,0,3.4,.15);
      [[-2.5,1.8],[2.5,1.8],[-2.5,5.0],[2.5,5.0]].forEach(([x,y])=>ball(g,.08,MESSING,x,y,.19));
      const c=raeder(g,.22);
      const g1=c.neu(-1.0,3.5,.85,KUPFER,{nabe:MESSING}), g2=c.an(g1,.45,.6,MESSING), g3=c.an(g2,-.5,.5,METALL2), g4=c.an(g3,-.9,.62,KUPFER), g5=c.an(g1,-1.0,.55,MESSING), g6=c.an(g5,.1,.45,KUPFER), g7=c.an(g1,2.7,.4,METALL2);
      c.an(g7,1.2,.35,MESSING);
      strich(g1.g,[0,0,.12],[.55,0,.12],.03,MESSING); ball(g1.g,.07,ROT,.58,0,.12);   /* Kurbel */
      k.anim.push(t=>c.dreh(t*.6)); } },
  { x:11.0, z:7.5, steh:[11.0,9.6], kasten:[3.8,1.0], treffer:[3.8,3.1,1.0], baue(g,k){ /* 10 Hochrad auf einem Ständer */
      const speichenrad=(x,y,r,n,pedale)=>{ const w=gruppe(g,x,y,0); ring(w,r,.045,SCHWARZ,0,0,0); ring(w,r-.05,.02,MESSING,0,0,0);
        for(let i=0;i<n;i++){ const a=i*2*Math.PI/n; strich(w,[0,0,0],[Math.cos(a)*(r-.05),Math.sin(a)*(r-.05),0],.008,METALL); }
        vorn(walze(w,.1,.14,MESSING,0,0,0));
        if(pedale){ strich(w,[0,0,.16],[.02,-.38,.2],.025,MESSING); box(w,.22,.05,.12,SCHWARZ,.02,-.4,.25); strich(w,[0,0,-.16],[-.02,.38,-.2],.025,MESSING); box(w,.22,.05,.12,SCHWARZ,-.02,.4,-.25); }
        verschmelze(w); w.userData.lebendig=true; return w; };
      const vr=speichenrad(.5,1.35,1.2,36,true), hr=speichenrad(-1.5,.55,.4,16,false);
      k.anim.push(t=>{ vr.rotation.z=-t*.5; hr.rotation.z=-t*1.5; });
      box(g,3.9,.12,.9,HOLZ2,-.1,.06,0); [.5,-1.5].forEach((x,i)=>[-1,1].forEach(v=>box(g,.7,.14,.1,EISEN,x,.19,v*.25)));
      [-1,1].forEach(v=>strich(g,[.5,1.35,v*.14],[.66,2.55,v*.1],.035,SCHWARZ)); ball(g,.09,MESSING,.66,2.6,0);
      strich(g,[.66,2.65,-.5],[.66,2.65,.5],.025,SCHWARZ); [-1,1].forEach(v=>{ const gr=walze(g,.04,.22,MESSING,.66,2.65,v*.55); gr.rotation.x=Math.PI/2; });
      const RUECKEN=[[.62,2.5],[.2,2.55],[-.3,2.3],[-.75,1.8],[-1.15,1.2],[-1.45,.8],[-1.5,.55]];
      for(let i=0;i<RUECKEN.length-1;i++) strich(g,[RUECKEN[i][0],RUECKEN[i][1],0],[RUECKEN[i+1][0],RUECKEN[i+1][1],0],.05,SCHWARZ);
      [-1,1].forEach(v=>strich(g,[-1.5,.55,v*.12],[-1.46,.8,0],.025,SCHWARZ));
      ball(g,.22,LEDER,-.1,2.75,0,1.4,.35,.8); strich(g,[-.1,2.45,0],[-.1,2.7,0],.02,METALL); box(g,.3,.05,.2,EISEN,-1.2,1.05,0);
      verschmelze(g); k.verdecker(g,11.0,7.5,1.8); } }
];

return { titel:'Die Werkstatt der Erfindungen', breite:B, tiefe:T, oben:['30,20,14','90,58,38','168,118,78'], baue, gegenstaende, verstecke };
})();

/* Raum 5: Die Zeitmaschinen-Zentrale. Futuristische Zentrale in dunklem Metallblau mit Neonblau und Violett und einem warmen Gold-Akzent.
   Rundfenster mit Sternen und Nebel (eines mit der Stadt von heute), Bodenplatten mit leuchtenden Linien, Kabel, Zahnräder als Zierde.
   Leben: Roboter-Helfer blinkt, kreisende Planeten, die Zeit-Wächterin am Steuerpult, eine kleine Schwebe-Drohne, Lichtimpulse in den Bodenlinien,
   funkelnde Sterne in den Fenstern, drehende Zahnräder, pulsierender Kristall.
   Gegenstände 1 bis 8 wie im 2D-Szenario, 9 (Planetenmodell) und 10 (Kristallgenerator) sind neu.
   Ausgang: Zeitportal in der Rückwand bei x = 0,4. Großer Ring mit wirbelndem blau-violettem Licht, Zahnräder am Rand; ein Siegel verschließt es und
   dreht sich beim Öffnen weg, dahinter öffnet sich der Strudel mit einem Lichttunnel. Das Zahlenschloss hängt rechts daneben. */
RAEUME3D.zeitreise[4] = (function(){
const { GOLD, METALL, METALL2, DUNKEL, WEISS, CREME, SCHWARZ, ROT, GRUEN, GELB, ORANGE, LILA, ROSA, TERRAKOTTA, PERGAMENT, ZAHNKUPFER, MESSING, NEONBLAU, NEONVIOLETT, HAUT, HOLZ2 } = ZR;
const B=36, T=27, H=6.4, HINTEN=-13.5;
const AX=.4;                      /* Mitte des Zeitportals */
const PLATTE=0x2c3e66, PLATTE2=0x1a2848, TIEF=0x101a34, SILBER=0xb4c0d6, WEISSBLAU=0xdfe9fa, CYAN=0xbff4ff, PINK=0xff6ac8, STAHL=0x3a4a70;

const lebt=(par,x,y,z)=>{ const g=gruppe(par,x,y,z); g.userData.lebendig=true; return g; };
const NB={}; const neon=c=>NB[c]||(NB[c]=basis(c));          /* geteiltes Leuchtmaterial, damit verschmelze() es zusammenfasst */
const hell=m=>{ m.castShadow=false; return m; };
const flach=m=>{ m.rotation.x=Math.PI/2; return m; };       /* Walze nach vorn bzw. Ring flach legen */
const quer=m=>{ m.rotation.z=Math.PI/2; return m; };        /* Walze entlang x */
const ohneSchatten=g=>g.traverse(m=>{ if(m.isMesh) m.castShadow=false; });
const glas=(c,a)=>mat(c,{transparent:true,opacity:a,depthWrite:false});
const schirm=(par,tex,w,h,x,y,z,add)=>{ const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial(add?{map:tex,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}:{map:tex})); m.position.set(x,y,z); par.add(m); return m; };
const glatt=u=>u*u*(3-2*u);

/* ---------- Zahnräder (eine Form je Größe, ein Körper je Rad) ---------- */
const ZG={};
function zahnradGeo(r,n,tief,loch){
  const key=[r,n,tief,loch].join('_'); if(ZG[key]) return ZG[key];
  const s=new THREE.Shape(), a=Math.PI*2/n, ri=r*.8, P=[];
  for(let i=0;i<n;i++){ const w=i*a; [[ri,-.5],[ri,-.22],[r,-.13],[r,.13],[ri,.22]].forEach(e=>P.push([Math.cos(w+e[1]*a)*e[0],Math.sin(w+e[1]*a)*e[0]])); }
  P.forEach((p,i)=>{ if(i) s.lineTo(p[0],p[1]); else s.moveTo(p[0],p[1]); });
  const h=new THREE.Path(); h.absarc(0,0,r*loch,0,Math.PI*2,true); s.holes.push(h);
  const geo=new THREE.ExtrudeGeometry(s,{depth:tief,bevelEnabled:false}); geo.translate(0,0,-tief/2); ZG[key]=geo; return geo;
}
/* Zahnrad in der Ebene xy (Achse = z). dreh = true: wird bewegt und bleibt ein eigenes Teil */
function zahnrad(par,r,n,tief,farbe,loch,x,y,z,dreh){
  const m=new THREE.Mesh(zahnradGeo(r,n,tief,loch||.3),typeof farbe==='number'?mat(farbe):farbe);
  m.position.set(x,y,z); m.castShadow=true; m.receiveShadow=true; m.userData.lebendig=!!dreh; par.add(m); return m;
}
const dreht=(k,m,tempo,phase)=>k.anim.push(t=>{ m.rotation.z=t*tempo+(phase||0); });

/* ---------- Bilder ---------- */
function wandBild(){
  return bild(512,512,(g)=>{ g.fillStyle='#16223f'; g.fillRect(0,0,512,512);
    for(let i=0;i<2;i++) for(let j=0;j<2;j++){ const v=((i*3+j*5)%4)*4; g.fillStyle='rgb('+(36+v)+','+(54+v)+','+(94+v)+')'; g.fillRect(i*256+5,j*256+5,246,246);
      g.fillStyle='rgba(255,255,255,.07)'; g.fillRect(i*256+8,j*256+8,240,6);
      g.fillStyle='rgba(8,14,32,.55)'; for(let s=0;s<4;s++){ g.beginPath(); g.arc(i*256+22+(s%2)*212,j*256+22+(s>>1)*212,5,0,7); g.fill(); } }
    g.fillStyle='rgba(74,208,255,.4)'; g.fillRect(0,252,512,4); g.fillStyle='rgba(176,106,255,.35)'; for(let x=0;x<512;x+=64) g.fillRect(x+10,246,30,3); });
}
function bodenBild(){
  return bild(512,512,(g)=>{ g.fillStyle='#0a1228'; g.fillRect(0,0,512,512);
    for(let i=0;i<2;i++) for(let j=0;j<2;j++){ const v=((i+j*2)%3)*5; g.fillStyle='rgb('+(24+v)+','+(36+v)+','+(66+v)+')'; g.fillRect(i*256+4,j*256+4,248,248);
      g.fillStyle='rgba(120,170,255,.09)'; g.fillRect(i*256+8,j*256+8,240,5); g.fillRect(i*256+8,j*256+8,5,240);
      g.fillStyle='rgba(6,10,24,.6)'; [[16,16],[240,16],[16,240],[240,240]].forEach(p=>{ g.beginPath(); g.arc(i*256+p[0],j*256+p[1],4,0,7); g.fill(); });
      g.strokeStyle='rgba(60,90,150,.28)'; g.lineWidth=2; g.strokeRect(i*256+60,j*256+60,136,136); } });
}
/* Blick aus einem Rundfenster: Sterne und Nebel, auf Wunsch die Stadt von heute am unteren Rand */
function sternBild(stadt,sam){
  return bild(512,512,(g)=>{ const v=g.createLinearGradient(0,0,0,512); v.addColorStop(0,'#050822'); v.addColorStop(.6,'#1a1252'); v.addColorStop(1,'#3a1a6a'); g.fillStyle=v; g.fillRect(0,0,512,512);
    [[130,150,170,'rgba(130,80,255,.5)'],[370,110,130,'rgba(70,200,255,.42)'],[320,330,190,'rgba(255,90,200,.3)'],[110,390,120,'rgba(80,140,255,.4)']].forEach(([x,y,r,c])=>{ const xx=(x+sam*83)%480+16, yy=(y+sam*41)%420+30;
      const n=g.createRadialGradient(xx,yy,0,xx,yy,r); n.addColorStop(0,c); n.addColorStop(1,'rgba(0,0,0,0)'); g.fillStyle=n; g.fillRect(0,0,512,512); });
    for(let i=0;i<150;i++){ const a=.4+zufall()*.6; g.fillStyle='rgba(255,255,255,'+a+')'; g.fillRect(zufall()*510,zufall()*510,1+zufall()*2.2,1+zufall()*2.2); }
    if(stadt){ const s=g.createLinearGradient(0,330,0,512); s.addColorStop(0,'rgba(255,150,90,0)'); s.addColorStop(1,'rgba(255,170,100,.55)'); g.fillStyle=s; g.fillRect(0,330,512,182);
      g.fillStyle='#0a0c20'; for(let x=0;x<512;x+=38){ const h=50+((x*7)%9)*16; g.fillRect(x,470-h,34,h+60); }
      g.fillStyle='rgba(255,224,130,.9)'; for(let x=0;x<512;x+=38){ const h=50+((x*7)%9)*16; for(let y=470-h+8;y<500;y+=14) if(((x+y)>>3)%3) g.fillRect(x+6,y,6,6); g.fillRect(x+20,470-h+14,5,5); }
      g.fillStyle='#070a18'; g.fillRect(0,490,512,22); }
  });
}
/* helle Sterne mit Strahlen, liegen über dem Fenster und funkeln */
function funkelBild(){
  return bild(512,512,(g)=>{ g.clearRect(0,0,512,512);
    for(let i=0;i<34;i++){ const x=20+zufall()*470, y=20+zufall()*470, r=3+zufall()*5, s=g.createRadialGradient(x,y,0,x,y,r*2.4);
      s.addColorStop(0,'rgba(255,255,255,1)'); s.addColorStop(1,'rgba(180,220,255,0)'); g.fillStyle=s; g.beginPath(); g.arc(x,y,r*2.4,0,7); g.fill();
      g.strokeStyle='rgba(255,255,255,.85)'; g.lineWidth=1.6; g.beginPath(); g.moveTo(x-r*3.2,y); g.lineTo(x+r*3.2,y); g.moveTo(x,y-r*3.2); g.lineTo(x,y+r*3.2); g.stroke(); } });
}
/* Hologramm-Tafel: bunte Bilder aus den Zeiten */
function holoBild(){
  return bild(1024,512,(g)=>{ g.fillStyle='#071634'; g.fillRect(0,0,1024,512);
    g.strokeStyle='rgba(74,208,255,.8)'; g.lineWidth=5; g.strokeRect(6,6,1012,500);
    const Z=[['#3a2a5a',(x,y)=>{ g.fillStyle='#8a7a6a'; g.beginPath(); g.moveTo(x-110,y+80); g.lineTo(x-30,y-60); g.lineTo(x+20,y+10); g.lineTo(x+70,y-30); g.lineTo(x+120,y+80); g.fill(); g.fillStyle='#ffd060'; g.beginPath(); g.arc(x+70,y-70,24,0,7); g.fill(); g.fillStyle='#1a1018'; g.beginPath(); g.ellipse(x-20,y+60,34,22,0,Math.PI,0); g.fill(); }],
      ['#1a4a7a',(x,y)=>{ g.fillStyle='#f4f0e6'; g.beginPath(); g.moveTo(x-120,y-20); g.lineTo(x,y-80); g.lineTo(x+120,y-20); g.fill(); [-90,-30,30,90].forEach(a=>g.fillRect(x+a-10,y-16,20,90)); g.fillRect(x-130,y+74,260,14); }],
      ['#5a2a4a',(x,y)=>{ g.fillStyle='#f6ecd0'; g.fillRect(x-110,y-70,100,140); g.fillRect(x+10,y-70,100,140); g.fillStyle='#8a6a40'; for(let i=0;i<6;i++){ g.fillRect(x-98,y-50+i*20,76,5); g.fillRect(x+22,y-50+i*20,76,5); } g.fillStyle='#c83a3a'; g.fillRect(x-6,y-70,12,140); }],
      ['#3a4a2a',(x,y)=>{ g.fillStyle='#e8b830'; g.beginPath(); for(let i=0;i<24;i++){ const a=i*Math.PI/12, r=i%2?62:84; g.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r); } g.fill(); g.fillStyle='#3a2a1a'; g.beginPath(); g.arc(x,y,26,0,7); g.fill(); }],
      ['#5a4a1a',(x,y)=>{ g.fillStyle='#fff0a0'; g.beginPath(); g.arc(x,y-20,56,0,7); g.fill(); g.fillStyle='#8a929c'; g.fillRect(x-24,y+30,48,40); g.fillStyle='#4a525a'; g.fillRect(x-24,y+42,48,6); g.fillRect(x-24,y+56,48,6); g.strokeStyle='#ffd060'; g.lineWidth=6; for(let i=0;i<5;i++){ const a=-2.6+i*.65; g.beginPath(); g.moveTo(x+Math.cos(a)*74,y-20+Math.sin(a)*74); g.lineTo(x+Math.cos(a)*100,y-20+Math.sin(a)*100); g.stroke(); } }],
      ['#14204a',(x,y)=>{ g.fillStyle='#4ad0ff'; g.beginPath(); g.arc(x,y,54,0,7); g.fill(); g.strokeStyle='#ffd060'; g.lineWidth=10; g.beginPath(); g.ellipse(x,y,100,26,-.4,0,7); g.stroke(); g.fillStyle='#fff'; [[-90,-60],[100,-50],[80,70],[-70,66]].forEach(p=>{ g.beginPath(); g.arc(x+p[0],y+p[1],6,0,7); g.fill(); }); }]];
    Z.forEach((e,i)=>{ const cx=186+(i%3)*326, cy=136+Math.floor(i/3)*240; g.fillStyle=e[0]; g.fillRect(cx-150,cy-110,300,220); e[1](cx,cy); g.strokeStyle='rgba(140,230,255,.9)'; g.lineWidth=4; g.strokeRect(cx-150,cy-110,300,220); });
    g.fillStyle='rgba(120,220,255,.1)'; for(let y=0;y<512;y+=6) g.fillRect(0,y,1024,2); });
}
/* Zeitstrahl: leuchtende Leiste mit fünf Zeitmarken */
function zeitstrahlBild(){
  return bild(1536,192,(g)=>{ g.fillStyle='#0a1634'; g.fillRect(0,0,1536,192);
    const v=g.createLinearGradient(80,0,1456,0); v.addColorStop(0,'#4ad0ff'); v.addColorStop(.5,'#b06aff'); v.addColorStop(1,'#ffd060'); g.fillStyle=v; g.fillRect(70,92,1396,10);
    g.fillStyle='rgba(180,220,255,.6)'; for(let x=100;x<1450;x+=34) g.fillRect(x,x%102?100:84,3,x%102?12:28);
    const M=[(x,y)=>{ g.fillStyle='#d8c8a8'; g.beginPath(); g.moveTo(x-26,y+18); g.lineTo(x-4,y-24); g.lineTo(x+8,y-4); g.lineTo(x+26,y+18); g.fill(); },
      (x,y)=>{ g.fillStyle='#f4f0e6'; [-16,0,16].forEach(a=>g.fillRect(x+a-4,y-14,8,34)); g.beginPath(); g.moveTo(x-26,y-14); g.lineTo(x,y-30); g.lineTo(x+26,y-14); g.fill(); },
      (x,y)=>{ g.fillStyle='#f6ecd0'; g.fillRect(x-24,y-20,22,40); g.fillRect(x+2,y-20,22,40); g.fillStyle='#c83a3a'; g.fillRect(x-2,y-20,4,40); },
      (x,y)=>{ g.fillStyle='#e8b830'; g.beginPath(); for(let i=0;i<16;i++){ const a=i*Math.PI/8, r=i%2?16:26; g.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r); } g.fill(); g.fillStyle='#0a1634'; g.beginPath(); g.arc(x,y,8,0,7); g.fill(); },
      (x,y)=>{ g.fillStyle='#4ad0ff'; g.beginPath(); g.arc(x,y,17,0,7); g.fill(); g.strokeStyle='#ffd060'; g.lineWidth=5; g.beginPath(); g.ellipse(x,y,32,9,-.4,0,7); g.stroke(); }];
    M.forEach((m,i)=>{ const x=170+i*299, y=96; g.fillStyle='#16284e'; g.beginPath(); g.arc(x,y,50,0,7); g.fill(); g.strokeStyle=i===4?'#ffd060':'#4ad0ff'; g.lineWidth=5; g.beginPath(); g.arc(x,y,50,0,7); g.stroke(); m(x,y); }); });
}
/* leuchtende Sternenkarte */
function kartenBild(){
  return bild(512,320,(g)=>{ g.fillStyle='#071636'; g.fillRect(0,0,512,320); g.strokeStyle='rgba(74,208,255,.28)'; g.lineWidth=2;
    [60,110,160].forEach(r=>{ g.beginPath(); g.arc(256,160,r,0,7); g.stroke(); }); for(let a=0;a<8;a++){ g.beginPath(); g.moveTo(256,160); g.lineTo(256+Math.cos(a*Math.PI/4)*170,160+Math.sin(a*Math.PI/4)*170); g.stroke(); }
    const S=[[60,60],[110,100],[170,70],[230,120],[200,190],[290,230],[360,200],[420,120],[380,60],[320,100],[110,240],[60,200],[450,260]];
    g.strokeStyle='rgba(255,220,120,.85)'; g.lineWidth=2.5; g.beginPath(); S.slice(0,9).forEach((p,i)=>{ if(i) g.lineTo(p[0],p[1]); else g.moveTo(p[0],p[1]); }); g.stroke();
    g.beginPath(); S.slice(10,12).forEach((p,i)=>{ if(i) g.lineTo(p[0],p[1]); else g.moveTo(p[0],p[1]); }); g.stroke();
    S.forEach(p=>{ const s=g.createRadialGradient(p[0],p[1],0,p[0],p[1],12); s.addColorStop(0,'#fff'); s.addColorStop(1,'rgba(160,220,255,0)'); g.fillStyle=s; g.beginPath(); g.arc(p[0],p[1],12,0,7); g.fill(); });
    g.fillStyle='#b06aff'; g.beginPath(); g.arc(256,160,16,0,7); g.fill(); g.strokeStyle='#ffd060'; g.lineWidth=4; g.beginPath(); g.ellipse(256,160,34,9,-.4,0,7); g.stroke(); });
}
/* Bildschirm am Steuerpult: Linien und Balken */
function pultBild(){
  return bild(512,160,(g)=>{ g.fillStyle='#06122a'; g.fillRect(0,0,512,160); g.strokeStyle='rgba(74,208,255,.25)'; g.lineWidth=1; for(let x=0;x<512;x+=32){ g.beginPath(); g.moveTo(x,0); g.lineTo(x,160); g.stroke(); } for(let y=0;y<160;y+=32){ g.beginPath(); g.moveTo(0,y); g.lineTo(512,y); g.stroke(); }
    g.strokeStyle='#4ad0ff'; g.lineWidth=4; g.beginPath(); for(let x=0;x<=512;x+=8){ const y=80+Math.sin(x*.03)*34+Math.sin(x*.11)*10; if(x) g.lineTo(x,y); else g.moveTo(x,y); } g.stroke();
    g.strokeStyle='#ff6ac8'; g.lineWidth=3; g.beginPath(); for(let x=0;x<=512;x+=8){ const y=90+Math.cos(x*.045)*26; if(x) g.lineTo(x,y); else g.moveTo(x,y); } g.stroke();
    g.fillStyle='#ffd060'; [40,110,180,250,320,390,460].forEach((x,i)=>g.fillRect(x,150-14-((i*37)%44),18,14+((i*37)%44))); });
}
/* wirbelndes Licht im Portal */
function wirbelBild(){
  return bild(512,512,(g)=>{ g.clearRect(0,0,512,512);
    const v=g.createRadialGradient(256,256,0,256,256,256); v.addColorStop(0,'rgba(255,255,255,1)'); v.addColorStop(.18,'rgba(170,240,255,.96)'); v.addColorStop(.5,'rgba(90,120,255,.92)'); v.addColorStop(.85,'rgba(130,60,230,.88)'); v.addColorStop(1,'rgba(70,24,150,.8)');
    g.fillStyle=v; g.beginPath(); g.arc(256,256,256,0,7); g.fill(); g.lineCap='round';
    for(let a=0;a<6;a++){ [['rgba(255,255,255,.5)',9],['rgba(200,150,255,.45)',22]].forEach(([c,w])=>{ g.strokeStyle=c; g.lineWidth=w; g.beginPath();
      for(let s=0;s<=60;s++){ const u=s/60, ang=a*Math.PI*2/6+u*5, rad=14+u*232, px=256+Math.cos(ang)*rad, py=256+Math.sin(ang)*rad; if(s) g.lineTo(px,py); else g.moveTo(px,py); } g.stroke(); }); } });
}
/* Siegel vor dem geschlossenen Portal: Zeitkreis mit Zahnrädern, dunkles Wirbellicht */
function siegelBild(){
  return bild(512,512,(g)=>{ const v=g.createRadialGradient(256,256,10,256,256,256); v.addColorStop(0,'#2a1a6a'); v.addColorStop(.6,'#16205a'); v.addColorStop(1,'#0a1234'); g.fillStyle=v; g.beginPath(); g.arc(256,256,256,0,7); g.fill(); g.lineCap='round';
    for(let a=0;a<5;a++){ g.strokeStyle='rgba(120,150,255,.38)'; g.lineWidth=14; g.beginPath(); for(let s=0;s<=50;s++){ const u=s/50, ang=a*Math.PI*2/5+u*4, rad=20+u*215, px=256+Math.cos(ang)*rad, py=256+Math.sin(ang)*rad; if(s) g.lineTo(px,py); else g.moveTo(px,py); } g.stroke(); }
    g.strokeStyle='#e8b830'; g.lineWidth=10; g.beginPath(); g.arc(256,256,168,0,7); g.stroke();
    g.fillStyle='#e8b830'; for(let i=0;i<24;i++){ const a=i*Math.PI/12; g.save(); g.translate(256+Math.cos(a)*184,256+Math.sin(a)*184); g.rotate(a); g.fillRect(-9,-12,18,24); g.restore(); }
    g.strokeStyle='#4ad0ff'; g.lineWidth=5; g.beginPath(); g.arc(256,256,226,0,7); g.stroke(); });
}

/* ---------- Rundfenster (Wandgruppe, Blick nach +z; rot dreht an die Seitenwände) ---------- */
function fenster(par,k,x,y,z,r,rot,sam,stadt,tex,fk){
  const g=gruppe(par,x,y,z); g.rotation.y=rot;
  const a=new THREE.Mesh(new THREE.CircleGeometry(r*.94,40),new THREE.MeshBasicMaterial({map:tex})); a.position.z=.03; g.add(a);
  const b=new THREE.Mesh(new THREE.CircleGeometry(r*.94,40),new THREE.MeshBasicMaterial({map:fk,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false})); b.position.z=.05; g.add(b);
  ring(g,r*.97,r*.07,METALL2,0,0,.07); ring(g,r*.88,.035,neon(NEONBLAU),0,0,.11);
  for(let i=0;i<8;i++){ const w=i*Math.PI/4+.4; ball(g,r*.045,SILBER,Math.cos(w)*r*1.07,Math.sin(w)*r*1.07,.08); }
  k.anim.push(t=>{ b.material.opacity=.3+.7*(.5+.5*Math.sin(t*1.7+sam*2.1)); });
  return g;
}

/* ---------- Ausgang: das Zeitportal ---------- */
function baueTuer(k,sc,hinten){
  const Z=HINTEN, CY=2.4;
  /* Wandplatte mit rundem Loch */
  const form=new THREE.Shape(); form.moveTo(-2.4,0); form.lineTo(2.4,0); form.lineTo(2.4,4.7); form.lineTo(-2.4,4.7); form.lineTo(-2.4,0);
  const loch=new THREE.Path(); loch.absarc(0,CY,2.1,0,Math.PI*2,true); form.holes.push(loch);
  const platte=new THREE.Mesh(new THREE.ShapeGeometry(form,40),mat(PLATTE)); platte.position.set(AX,0,Z+.012); platte.receiveShadow=true; hinten.add(platte);
  /* Strudel im Loch, dahinter der Lichttunnel (erst beim Öffnen sichtbar) */
  const wirbel=new THREE.Mesh(new THREE.CircleGeometry(2.1,48),new THREE.MeshBasicMaterial({map:wirbelBild(),transparent:true,opacity:.92,depthWrite:false,side:THREE.DoubleSide})); wirbel.position.set(AX,CY,Z-.25); hinten.add(wirbel);
  const tun=gruppe(hinten,AX,0,0);
  box(tun,4.2,.1,6.4,PLATTE2,0,-.05,Z-3.4);
  [-1,1].forEach(s=>box(tun,.06,.05,6.2,neon(NEONBLAU),s*1.9,.03,Z-3.4));
  for(let i=0;i<6;i++) ring(tun,2.0-i*.2,.05,neon(i%2?NEONVIOLETT:NEONBLAU),0,CY,Z-1.0-i*1.05);
  const ende=schirm(tun,wirbelBild(),5.4,5.4,0,CY,Z-7.0); verschmelze(tun); tun.visible=false;
  /* Rahmenring, Zahnräder am Rand, Neonringe */
  const rahmen=gruppe(hinten,AX,CY,Z+.22);
  ring(rahmen,2.2,.2,METALL,0,0,0); ring(rahmen,1.98,.045,neon(NEONVIOLETT),0,0,.14); ring(rahmen,2.42,.03,neon(NEONBLAU),0,0,.12);
  for(let i=0;i<16;i++){ const w=i*Math.PI/8+.2; ball(rahmen,.05,SILBER,Math.cos(w)*2.2,Math.sin(w)*2.2,.2); }
  verschmelze(rahmen);
  const rad=[[-1.95,1.95,GOLD,10,.55,1],[1.95,1.95,MESSING,10,.55,-1],[-1.95,-1.95,MESSING,10,.5,-1],[1.95,-1.95,GOLD,10,.5,1]];
  rad.forEach(([dx,dy,c,n,r,d],i)=>{ const m=zahnrad(hinten,r,n,.14,c,.35,AX+dx,CY+dy,Z+.1,true); dreht(k,m,d*.7,i); });
  /* Siegel: dreht sich beim Öffnen weg */
  const siegel=new THREE.Mesh(new THREE.CircleGeometry(2.03,48),new THREE.MeshBasicMaterial({map:siegelBild()})); siegel.position.set(AX,CY,Z+.07); hinten.add(siegel);
  /* Zahlenschloss rechts daneben, auf einer Tafel mit Neonrand */
  const zs=gruppe(hinten,AX+4.6,0,Z);
  box(zs,1.8,2.3,.12,TIEF,0,1.8,.06); box(zs,1.9,.07,.14,neon(NEONBLAU),0,2.97,.07); box(zs,1.9,.07,.14,neon(NEONBLAU),0,.63,.07); [-1,1].forEach(s=>box(zs,.07,2.4,.14,neon(NEONBLAU),s*.93,1.8,.07));
  const sl=ZR.zahlenschloss(zs,0,1.78,.25); sl.scale.setScalar(1.3); verschmelze(zs);
  const glanz=schein(hinten,'rgba(255,225,110,.4)',AX+4.6,1.8,Z+.8,1.6);
  const licht=new THREE.PointLight(0x9a7aff,.9,14,1.5); licht.position.set(AX,3.0,Z+2.5); sc.add(licht);
  k.kasten(AX,-13.0,5.0,1.4);  /* geschlossenes Portal */
  return ausgang(k,{ name:'Zeitportal', einfach:'Zeit-Tor', steh:[AX,-11.1], durch:[AX,-18.4], losNach:1.5, warte:.5,
    treffer:{x:AX,y:2.4,z:-12.9,b:4.8,h:4.8,t:1.4}, schildOben:[AX,5.6,-12.8], glanz:[AX,1.0,-12.0],
    bewege:(auf,t)=>{ const w=glatt(Math.max(0,Math.min(1,(auf-.04)/.8)));
      siegel.scale.setScalar(Math.max(.001,1-w)); siegel.visible=w<.98; siegel.rotation.z=(t||0)*.3+w*7;
      wirbel.rotation.z=-(t||0)*(.5+auf*2.4); wirbel.scale.setScalar(.7+.3*Math.min(1,auf*1.5)); ende.rotation.z=(t||0)*.9;
      tun.visible=w>.04; glanz.visible=auf<.05; licht.intensity=.9+1.4*auf+Math.sin((t||0)*3)*.1; } });
}

/* ---------- Möbel und Deko ---------- */
/* Serverschrank mit blinkenden Lichtern; Front nach +x (an der linken Wand) */
function rack(par,k,x,z,phase){
  const g=gruppe(par,x,0,z); g.rotation.y=Math.PI/2;
  box(g,1.2,3.0,.9,DUNKEL,0,1.5,0); box(g,1.1,2.8,.04,TIEF,0,1.5,.46); box(g,1.24,.08,.94,METALL2,0,3.02,0);
  for(let r=0;r<6;r++){ box(g,1.0,.26,.03,PLATTE2,0,.4+r*.46,.49); for(let c=0;c<5;c++) box(g,.1,.06,.02,neon([NEONBLAU,GRUEN,NEONBLAU,NEONVIOLETT,GOLD][(r+c)%5]),-.36+c*.18,.4+r*.46,.51); }
  verschmelze(g);
  const L=lebt(g,0,0,0), m=[0,1,2].map(i=>{ const b=new THREE.Mesh(GEO.box,basis(0xff6a50)); b.scale.set(.1,.06,.02); b.position.set(.38,.4+(i*2+1)*.46,.51); L.add(b); return b; });
  k.anim.push(t=>{ m.forEach((b,i)=>{ b.material.color.setHex(Math.sin(t*3.1+i*2.3+phase)>0?0xff6a50:0x40181a); }); });
}
/* Wandkonsole mit Bildschirm; side = -1 links, 1 rechts */
function konsole(par,k,x,z,side,tex){
  const g=gruppe(par,x,0,z); g.rotation.y=-side*Math.PI/2;
  box(g,2.6,.95,.9,DUNKEL,0,.48,0); box(g,2.7,.08,1.0,METALL2,0,.98,0); box(g,2.4,.08,.7,PLATTE,0,1.04,.05);
  for(let i=0;i<8;i++) box(g,.18,.05,.14,neon([NEONBLAU,GOLD,NEONVIOLETT,PINK][i%4]),-.9+i*.26,1.1,.2);
  const m=gruppe(g,0,1.5,-.2); m.rotation.x=-.2; box(m,2.0,.9,.1,TIEF,0,0,0); schirm(m,tex,1.8,.68,0,0,.06);
  verschmelze(g); k.kasten(x,z,.9,2.7);
}
/* Energiesäule vom Boden bis zur Decke */
function saeule(par,k,x,z){
  const g=gruppe(par,x,0,z); walze(g,.55,.3,PLATTE2,0,.15,0); walze(g,.3,H,STAHL,0,H/2,0);
  [1.0,2.4,3.8,5.2].forEach((y,i)=>{ walze(g,.36,.1,neon(i%2?NEONVIOLETT:NEONBLAU),0,y,0); walze(g,.34,.3,METALL2,0,y+.4,0); });
  walze(g,.5,.16,METALL2,0,H-.08,0); verschmelze(g); k.kreis(x,z,.5); k.verdecker(g,x,z,.55);
}
/* kleines schwebendes Leuchtzeichen auf einem Sockel (Deko, klein, am Rand) */
function zeichen(par,k,x,z,farbe,phase){
  const g=gruppe(par,x,0,z); walze(g,.3,.18,PLATTE2,0,.09,0); flach(ring(g,.26,.03,neon(farbe),0,.19,0)); verschmelze(g);
  const L=lebt(g,0,1.4,0), r1=ring(L,.3,.035,neon(farbe),0,0,0), r2=ring(L,.3,.035,neon(farbe),0,0,0); r2.rotation.y=Math.PI/2; const kern=new THREE.Mesh(new THREE.OctahedronGeometry(.1,0),neon(CYAN)); L.add(kern);
  k.anim.push(t=>{ L.rotation.y=t*.8+phase; r1.rotation.x=t*1.1; L.position.y=1.4+Math.sin(t*1.3+phase)*.1; });
  k.kreis(x,z,.32);
}

/* ---------- Raum ---------- */
function baue(k){
  const sc=k.scene;
  const h=ZR.huelle(k,{ B,T,H, himmelLicht:0x9ab8ff, grund:0x2a3558, staerke:.92, sonne:0xa8c0ff, sonneStaerke:.4,
    wandBild:wandBild(), bodenBild:bodenBild(), bodenWdh:[B/8,T/8], leiste:STAHL, sockel:0, oeffnung:{x:AX,b:4.8,h:4.7} });
  sc.background=new THREE.Color(0x0a1028);
  const hinten=h.hinten, links=h.links, rechts=h.rechts, Z=HINTEN, LX=-B/2, RX=B/2;
  const tuer=baueTuer(k,sc,hinten);
  const sterne=[sternBild(false,0),sternBild(false,1),sternBild(true,2),sternBild(false,3)], fk=funkelBild();

  /* ---------- Rückwand: Sockelband, Neonfries, Pfeiler, Rundfenster ---------- */
  const dh=gruppe(hinten,0,0,0);
  const seg=(x1,x2)=>{ box(dh,x2-x1,.5,.1,PLATTE2,(x1+x2)/2,.25,Z+.05); box(dh,x2-x1,.05,.12,neon(NEONBLAU),(x1+x2)/2,.52,Z+.06); };
  seg(-B/2,AX-2.4); seg(AX+2.4,B/2);
  box(dh,B,.07,.1,neon(NEONVIOLETT),0,5.7,Z+.05); box(dh,B,.14,.12,STAHL,0,5.85,Z+.06);
  [-17.7,-11.6,-2.5,6.5,13.6,17.7].forEach(x=>{ box(dh,.5,H,.3,STAHL,x,H/2,Z+.15); box(dh,.62,.2,.4,METALL2,x,.1,Z+.2); box(dh,.08,H-1,.05,neon(NEONBLAU),x,H/2,Z+.32); });
  fenster(dh,k,16.0,3.4,Z,1.5,0,0,false,sterne[0],fk); fenster(dh,k,-14.0,3.4,Z,1.5,0,1,true,sterne[2],fk);
  verschmelze(dh); ohneSchatten(dh);

  /* ---------- linke Wand: Rundfenster, Zahnräder, Leitungen ---------- */
  const dl=gruppe(links,0,0,0);
  box(dl,.1,.5,T,PLATTE2,LX+.05,.25,0); box(dl,.12,.05,T,neon(NEONBLAU),LX+.06,.52,0); box(dl,.1,.07,T,neon(NEONVIOLETT),LX+.05,5.7,0); box(dl,.12,.14,T,STAHL,LX+.06,5.85,0);
  [-12.9,-6.6,0.9,5.2,11.6].forEach(z=>{ box(dl,.3,H,.5,STAHL,LX+.15,H/2,z); box(dl,.4,.2,.62,METALL2,LX+.2,.1,z); });
  fenster(dl,k,LX,3.6,-3.7,1.5,Math.PI/2,2,false,sterne[3],fk); fenster(dl,k,LX,3.6,8.4,1.5,Math.PI/2,3,false,sterne[0],fk);
  /* Leitung mit leuchtenden Bändern */
  flach(walze(dl,.14,19.6,METALL2,LX+.3,1.55,5.5)); for(let z=-3.5;z<=14;z+=1.4) flach(walze(dl,.16,.08,neon(NEONBLAU),LX+.3,1.55,z));
  [[ -.4,3.4,1.5,14,0,1],[2.0,2.0,.8,9,0,-1]].forEach(([z,y,r,n,p,d])=>{ const hd=gruppe(dl,LX+.12,y,z); hd.rotation.y=Math.PI/2; const m=zahnrad(hd,r,n,.14,d>0?GOLD:ZAHNKUPFER,.3,0,0,0,true); dreht(k,m,d*.5,p); });
  verschmelze(dl); ohneSchatten(dl);

  /* ---------- rechte Wand: großes Fenster mit der Stadt von heute, weitere Fenster, Zahnräder ---------- */
  const dr=gruppe(rechts,0,0,0);
  box(dr,.1,.5,T,PLATTE2,RX-.05,.25,0); box(dr,.12,.05,T,neon(NEONBLAU),RX-.06,.52,0); box(dr,.1,.07,T,neon(NEONVIOLETT),RX-.05,5.7,0); box(dr,.12,.14,T,STAHL,RX-.06,5.85,0);
  [-12.9,-6.6,-1.2,5.6,11.6].forEach(z=>{ box(dr,.3,H,.5,STAHL,RX-.15,H/2,z); box(dr,.4,.2,.62,METALL2,RX-.2,.1,z); });
  fenster(dr,k,RX,3.7,2.0,1.9,-Math.PI/2,4,false,sterne[0],fk); fenster(dr,k,RX,3.6,-9.6,1.4,-Math.PI/2,5,false,sterne[1],fk); fenster(dr,k,RX,3.6,10.6,1.4,-Math.PI/2,6,false,sterne[3],fk);
  [[-4.4,4.2,1.2,12,0,-1],[-3.1,2.6,.7,8,.3,1]].forEach(([z,y,r,n,p,d])=>{ const hd=gruppe(dr,RX-.12,y,z); hd.rotation.y=-Math.PI/2; const m=zahnrad(hd,r,n,.14,d>0?MESSING:GOLD,.3,0,0,0,true); dreht(k,m,d*.55,p); });
  flach(walze(dr,.14,19.6,METALL2,RX-.3,1.55,-3.5)); for(let z=-12;z<=6;z+=1.4) flach(walze(dr,.16,.08,neon(NEONVIOLETT),RX-.3,1.55,z));
  verschmelze(dr); ohneSchatten(dr);

  /* ---------- Boden: Leuchtlinien, Zeitkreis-Einlage, Kabel ---------- */
  const bd=gruppe(sc,0,0,0);
  const LINIEN=[[-17,-10,17,-10],[AX,-12.4,AX,12.8],[-17,9.6,17,9.6],[-8,-10,-8,9.6],[9.6,-10,9.6,9.6]];
  LINIEN.forEach(([x1,z1,x2,z2],i)=>{ const waag=z1===z2; box(bd,waag?x2-x1:.09,.012,waag?.09:z2-z1,neon(i%2?NEONVIOLETT:NEONBLAU),(x1+x2)/2,.014,(z1+z2)/2); });
  { const cx=-3.6, cz=5.6; flach(ring(bd,2.6,.05,neon(GOLD),cx,.02,cz)); flach(ring(bd,1.9,.04,neon(NEONVIOLETT),cx,.02,cz));
    for(let i=0;i<12;i++){ const a=i*Math.PI/6; const b=box(bd,.34,.012,.2,neon(GOLD),cx+Math.cos(a)*2.9,.02,cz+Math.sin(a)*2.9); b.rotation.y=-a; }
    [0,1,2,3].forEach(i=>{ const a=i*Math.PI/2; box(bd,.07,.012,.9,neon(NEONBLAU),cx+Math.cos(a)*1.25,.02,cz+Math.sin(a)*1.25).rotation.y=-a+Math.PI/2; }); }
  { const kabel=(pts,c)=>{ for(let i=0;i<pts.length-1;i++){ strich(bd,[pts[i][0],.05,pts[i][1]],[pts[i+1][0],.05,pts[i+1][1]],.05,c); ball(bd,.05,c,pts[i][0],.05,pts[i][1]); } ball(bd,.05,c,pts[pts.length-1][0],.05,pts[pts.length-1][1]); };
    kabel([[-6.0,-3.6],[-7.4,-4.8],[-9.0,-5.6],[-10.2,-6.3],[-10.8,-7.1]],0x0c1224); kabel([[-6.1,-3.9],[-7.8,-4.4],[-9.4,-4.7],[-12.2,-5.9]],0x2a1a5a);
    kabel([[-16.1,-8.5],[-15.0,-7.9],[-13.6,-7.9]],0x0c1224); kabel([[17.0,4.6],[15.9,5.0],[15.5,6.6]],0x2a1a5a); kabel([[16.6,-6.6],[15.8,-5.2],[15.1,-3.6],[13.8,-3.0]],0x0c1224); }
  verschmelze(bd); ohneSchatten(bd);
  /* Lichtimpulse laufen durch die Bodenlinien */
  { const P=LINIEN.map(l=>l), imp=[];
    for(let i=0;i<9;i++){ const l=P[i%P.length], waag=l[1]===l[3], m=hell(box(sc,waag?.7:.14,.03,waag?.14:.7,neon(i%2?CYAN:PINK),0,.03,0)); m.userData.lebendig=true; imp.push({m,l,tempo:.045+(i%3)*.02,start:i*.37}); }
    k.anim.push(t=>{ imp.forEach(e=>{ const u=(e.start+t*e.tempo)%1, l=e.l; e.m.position.set(l[0]+(l[2]-l[0])*u,.03,l[1]+(l[3]-l[1])*u); }); }); }

  /* ---------- Möbel und Deko am Boden ---------- */
  const v=gruppe(sc,0,0,0);
  [-10.6,-9.2,-7.8].forEach((z,i)=>rack(sc,k,-17.1,z,i*1.7)); k.kasten(-17.1,-9.2,.95,3.8);
  const ktex=pultBild(); konsole(v,k,-17.3,2.0,-1,ktex); konsole(v,k,17.3,2.0,1,ktex);
  saeule(sc,k,-9.5,9.0); saeule(sc,k,9.8,3.6);
  zeichen(sc,k,-16.5,10.8,NEONBLAU,0); zeichen(sc,k,16.8,11.8,NEONVIOLETT,2); zeichen(sc,k,16.9,-1.6,PINK,4);
  /* Hocker am Sternenkarten-Tisch */
  { const hk=gruppe(v,-12.5,0,1.9); walze(hk,.34,.1,PLATTE,0,.62,0); walze(hk,.07,.58,METALL,0,.3,0); walze(hk,.26,.06,METALL2,0,.03,0); k.kreis(-12.5,1.9,.35); }
  /* Kisten mit leuchtenden Streifen an der Seite */
  [[-16.6,-2.4,.9,.8],[-16.7,-1.2,.7,.6],[16.7,-12.2,.9,.9],[-16.6,12.3,1.0,.8]].forEach(([x,z,b,hh])=>{ box(v,b,hh,b,PLATTE2,x,hh/2,z); box(v,b+.02,.07,b+.02,neon(NEONBLAU),x,hh*.6,z); box(v,b*.5,.05,b+.03,neon(GOLD),x,hh-.04,z); k.kasten(x,z,b+.1,b+.1); });
  /* Raummitte: Kabeltrommel, Energiebox, Hocker */
  { const kt=gruppe(v,-2.4,0,2.6); [-.2,.2].forEach(z=>{ const d=walze(kt,.5,.1,METALL2,0,.5,z); d.rotation.x=Math.PI/2; }); const n=walze(kt,.3,.3,0x1a2240,0,.5,0); n.rotation.x=Math.PI/2; box(kt,.5,.04,.06,neon(NEONBLAU),0,.12,.4); k.kreis(-2.4,2.6,.55);
    box(v,.9,.6,.6,PLATTE2,2.6,.3,4.6); box(v,.92,.06,.62,neon(NEONVIOLETT),2.6,.45,4.6); box(v,.5,.05,.02,neon(GOLD),2.6,.2,4.92); k.kasten(2.6,4.6,1.0,.7);
    walze(v,.32,.1,PLATTE,1.2,.52,8.4); walze(v,.06,.48,METALL,1.2,.26,8.4); walze(v,.24,.05,METALL2,1.2,.03,8.4); k.kreis(1.2,8.4,.36); }
  verschmelze(v); ohneSchatten(v);

  /* ---------- Licht ---------- */
  [[-5,2.2,-3,0x44ccff,.55,10],[7,2.6,6,0xffc860,.5,8],[-12.5,1.6,4,0x66aaff,.35,7],[0,5.8,2,0xaac4ff,.32,26]].forEach(([x,y,z,c,s,w])=>{ const l=new THREE.PointLight(c,s,w,1.5); l.position.set(x,y,z); sc.add(l); });

  /* ---------- Leben ---------- */
  /* die Zeit-Wächterin am Steuerpult: Overall, goldener Gürtel und Zeitkreis-Abzeichen */
  { const f=ZR.person(k,sc,-7.0,-6.9,-Math.PI/2,{ farbe:0x2a58b8, hose:0x2a58b8, haar:0x6a3a1a, phase:1, schuh:0x1a1a2a });
    const z=gruppe(f.rumpf,0,0,0); box(z,.58,.08,.42,GOLD,0,.92,0); ring(z,.09,.025,GOLD,0,1.36,.285); verschmelze(z);
    k.kreis(-7.0,-6.9,.46); }
  /* kleine Schwebe-Drohne fliegt eine Runde */
  { const w=gruppe(sc,0,0,0); w.userData.lebendig=true; const d=gruppe(w,0,2.7,0);
    ball(d,.26,SILBER,0,0,0,1.25,.5,1.25); ball(d,.12,0x2a58b8,0,.08,0,1,.7,1); box(d,.34,.06,.05,neon(CYAN),0,-.05,.28);
    const rotor=[[.34,.34],[-.34,.34],[.34,-.34],[-.34,-.34]].map((p,i)=>{ strich(d,[p[0]*.5,0,p[1]*.5],[p[0],.06,p[1]],.025,METALL2); const r=new THREE.Mesh(GEO.cyl,glas(0xdfe9fa,.5)); r.scale.set(.2,.012,.2); r.position.set(p[0],.09,p[1]); d.add(r); return r; });
    const led=ball(d,.045,basis(0xff5040),0,-.12,0,1,1,1);
    laeufer(k,w,[[-12,2],[-4,10.4],[8,11],[14,3],[6,-4.6],[-5,-0.6]],1.3,0,0);
    k.anim.push(t=>{ d.position.y=2.7+Math.sin(t*2.2)*.12; rotor.forEach((r,i)=>r.rotation.y=t*30*(i%2?1:-1)); led.material.color.setHex(Math.sin(t*5)>0?0xff5040:0x401410); }); }

  return { tuer, start:[0,10] };
}

/* Verstecke für den Edelstein */
const verstecke=[[-16.0,-12.0],[-7.4,-11.6],[4.4,-10.4],[8.2,-12.2],[14.4,-12.2],[15.6,-8.0],[-7.0,-9.4],[-1.8,-5.4],[2.8,-0.4],[9.8,-1.6],
  [16.6,-4.2],[-16.2,-4.6],[-9.2,1.6],[-16.6,7.6],[-9.4,12.2],[-3.0,12.4],[3.0,11.0],[10.2,11.8],[14.4,12.8],[16.6,7.0]];

/* Gegenstände: Reihenfolge = ort 1 bis 10. steh = Platz der Figur davor, treffer = Tippfläche [Breite, Höhe, Tiefe] */
const gegenstaende=[
  { x:-8.5, z:HINTEN, wand:'hinten', steh:[-8.5,-11.3], kasten:[4.8,.8], treffer:[4.8,3.5,.8], trefferY:1.6, baue(g,k){ /* 1 Hologramm-Tafel */
      box(g,5.0,3.4,.2,TIEF,0,3.4,.1); box(g,5.2,.14,.28,SILBER,0,5.14,.12); box(g,5.2,.14,.28,SILBER,0,1.66,.12); [-1,1].forEach(s=>box(g,.14,3.5,.28,SILBER,s*2.55,3.4,.12));
      schirm(g,holoBild(),4.6,2.3,0,3.4,.22); box(g,4.6,.07,.02,neon(NEONBLAU),0,2.2,.24); box(g,4.6,.07,.02,neon(NEONBLAU),0,4.6,.24);
      const hl=new THREE.Mesh(GEO.box,glas(0x6ad8ff,.1)); hl.scale.set(4.6,2.3,.3); hl.position.set(0,3.4,.4); g.add(hl);
      [-1.6,1.6].forEach(x=>{ walze(g,.3,.14,STAHL,x,1.57,.4); flach(ring(g,.24,.03,neon(NEONBLAU),x,1.65,.4)); });
      const L=lebt(g,0,0,0), s=new THREE.Mesh(new THREE.PlaneGeometry(4.6,.12),new THREE.MeshBasicMaterial({color:0xbff4ff,transparent:true,opacity:.35,blending:THREE.AdditiveBlending,depthWrite:false})); s.position.set(0,3.4,.25); L.add(s);
      k.anim.push(t=>{ s.position.y=2.25+((t*.35)%1)*2.3; });
      ohneSchatten(g); } },
  { x:-4.4, z:HINTEN, wand:'hinten', steh:[-4.4,-11.3], kasten:[2.8,.8], treffer:[2.8,2.8,.7], trefferY:2.5, baue(g,k){ /* 2 Große Uhr */
      const rad=zahnrad(g,1.4,18,.12,MESSING,.8,0,3.9,.14,true); dreht(k,rad,.15,0);
      walze(g,1.02,.16,TIEF,0,3.9,.2).rotation.x=Math.PI/2; ring(g,1.0,.045,neon(NEONBLAU),0,3.9,.29);
      for(let i=0;i<12;i++){ const a=i*Math.PI/6, l=i%3?.1:.2; const b=box(g,.07,l,.04,neon(i%3?CYAN:GOLD),Math.sin(a)*.84,3.9+Math.cos(a)*.84,.29); b.rotation.z=-a; }
      const L=lebt(g,0,3.9,.31), zeiger=(len,br,farbe)=>{ const p=gruppe(L,0,0,0); box(p,br,len,.03,farbe,0,len/2-.08,0); return p; };
      const hh=zeiger(.48,.09,GOLD), mm=zeiger(.78,.06,GOLD), ss=zeiger(.84,.025,neon(NEONVIOLETT));
      ball(L,.07,GOLD,0,0,.02);
      k.anim.push(t=>{ ss.rotation.z=-t*1.6; mm.rotation.z=-t*.27; hh.rotation.z=-t*.023; });
      ohneSchatten(g); } },
  { x:-10, z:-7, steh:[-10,-5.1], kasten:[4.4,1.7], treffer:[4.2,1.9,1.5], baue(g,k){ /* 3 Steuerpult der Zeitmaschine */
      box(g,4.0,.9,1.1,PLATTE,0,.45,0); box(g,4.1,.05,1.2,neon(NEONBLAU),0,.1,0); box(g,4.1,.06,1.2,SILBER,0,.92,0);
      const p=gruppe(g,0,.95,.05); p.rotation.x=.28; box(p,3.8,.1,1.25,TIEF,0,.05,0);
      for(let i=0;i<14;i++) for(let j=0;j<3;j++) box(p,.2,.06,.15,neon([NEONBLAU,GOLD,NEONVIOLETT,PINK,0x40e070][(i+j*2)%5]),-1.7+i*.22,.13,.32-j*.2);
      [-.3,.5,1.3].forEach((x,i)=>{ box(p,.07,.04,.9,METALL2,x,.12,-.1); box(p,.2,.1,.12,i===1?GOLD:SILBER,x,.17,-.1+(i-1)*.25); });
      walze(p,.28,.08,MESSING,-1.55,.16,-.3); flach(ring(p,.22,.025,neon(NEONBLAU),-1.55,.21,-.3)); strich(p,[1.65,.12,.1],[1.65,.7,-.1],.05,METALL); ball(p,.1,ROT,1.65,.72,-.1);
      const m=gruppe(g,0,1.35,-.4); m.rotation.x=-.18; box(m,2.7,.95,.1,TIEF,0,.28,0); schirm(m,pultBild(),2.5,.78,0,.28,.06);
      [-1,1].forEach(s=>{ const q=gruppe(g,s*1.65,1.2,-.3); q.rotation.y=-s*.4; box(q,.9,.62,.08,TIEF,0,.2,0); schirm(q,kartenBild(),.8,.5,0,.2,.05); });
      verschmelze(g);
      const L=lebt(g,0,0,0), bl=[-1.9,-1.6,1.9].map((x,i)=>{ const b=new THREE.Mesh(GEO.sph,basis(0x40e070)); b.scale.setScalar(.06); b.position.set(x,1.02,.62-(i>1?.3:0)); L.add(b); return b; });
      k.anim.push(t=>{ bl.forEach((b,i)=>b.material.color.setHex(Math.sin(t*2.6+i*2)>0?0x40e070:0x103a20)); }); } },
  { x:5.5, z:-6, steh:[5.5,-4.2], r:.8, treffer:[1.6,2.1,1.2], baue(g,k){ /* 4 Roboter-Helfer */
      [-1,1].forEach(s=>{ box(g,.26,.34,1.0,DUNKEL,s*.5,.2,0); [-.3,.3].forEach(z=>flach(walze(g,.17,.28,METALL2,s*.5,.2,z))); });
      box(g,.95,.14,.8,METALL2,0,.38,0); box(g,.9,.8,.62,WEISSBLAU,0,.9,0); box(g,.5,.4,.04,DUNKEL,0,.9,.33); box(g,.96,.08,.64,SILBER,0,1.3,0);
      [-1,1].forEach(s=>{ ball(g,.17,SILBER,s*.58,1.12,0); });
      strich(g,[.6,1.05,0],[.7,.55,.1],.07,METALL2); box(g,.16,.18,.1,GOLD,.7,.45,.12);
      strich(g,[-.6,1.05,0],[-.72,.8,.35],.07,METALL2); const hz=zahnrad(g,.2,10,.06,GOLD,.3,-.74,.82,.42,false); hz.rotation.x=0;
      walze(g,.12,.12,METALL2,0,1.4,0); verschmelze(g);
      const kopf=lebt(g,0,1.72,0); ball(kopf,.4,WEISSBLAU,0,0,0,1.05,.78,.92); box(kopf,.58,.17,.07,0x0a1020,0,.02,.34);
      const led=new THREE.Mesh(GEO.box,basis(0x4ad0ff)); led.scale.set(.44,.05,.02); led.position.set(0,.02,.385); kopf.add(led);
      [-1,1].forEach(s=>{ walze(kopf,.12,.08,GOLD,s*.42,0,0).rotation.z=Math.PI/2; });
      strich(kopf,[0,.3,0],[0,.62,0],.025,METALL2); const ant=new THREE.Mesh(GEO.sph,basis(0xff5040)); ant.scale.setScalar(.07); ant.position.set(0,.66,0); kopf.add(ant);
      const L=lebt(g,0,0,0), br=[-.16,0,.16].map((x,i)=>{ const b=new THREE.Mesh(GEO.sph,basis(0x40e070)); b.scale.setScalar(.045); b.position.set(x,.9,.36); L.add(b); return b; });
      verschmelze(g); k.verdecker(g,5.5,-6,.85);
      k.anim.push(t=>{ kopf.rotation.y=Math.sin(t*.7)*.5; led.material.color.setHex(Math.sin(t*3)>-.3?0x4ad0ff:0x103a50); ant.material.color.setHex(t%1<.5?0xff5040:0x401410);
        br.forEach((b,i)=>b.material.color.setHex(((Math.floor(t*3)+i)%3===0)?0xffd060:0x2a3a28)); }); } },
  { x:11.5, z:-7, steh:[11.5,-4.6], r:1.7, treffer:[3.2,3.6,3.2], baue(g,k){ /* 5 Kapsel-Sessel */
      walze(g,1.55,.25,PLATTE,0,.12,0); box(g,.6,.03,.06,neon(CYAN),0,.3,1.1); flach(ring(g,1.42,.07,neon(CYAN),0,.27,0)); flach(ring(g,1.16,.03,neon(NEONVIOLETT),0,.27,0));
      walze(g,.3,.5,SILBER,0,.5,0); box(g,1.05,.22,1.0,0x4a74d0,0,.8,.05); box(g,1.07,.04,1.02,neon(NEONBLAU),0,.69,.05);
      const rl=gruppe(g,0,1.5,-.5); rl.rotation.x=-.16; box(rl,1.05,1.3,.22,0x4a74d0,0,0,0); box(rl,.62,.38,.2,0x4a74d0,0,.88,0); box(rl,.04,1.1,.02,neon(NEONBLAU),0,0,.12);
      [-1,1].forEach(s=>{ box(g,.14,.14,.9,PLATTE,s*.64,1.1,.1); box(g,.2,.06,.14,neon(GOLD),s*.64,1.19,.34); }); box(g,.9,.1,.5,PLATTE,0,.3,.7);
      rohr(g,1.35,1.35,2.9,mat(0xa8e0ff,{transparent:true,opacity:.14,depthWrite:false,side:THREE.DoubleSide}),0,1.7,0,28,true).castShadow=false;
      ball(g,1.35,mat(0xa8e0ff,{transparent:true,opacity:.14,depthWrite:false,side:THREE.DoubleSide}),0,3.15,0,1,.5,1).castShadow=false;
      [0,1,2,3].forEach(i=>{ const a=i*Math.PI/2+.8; box(g,.08,2.9,.08,STAHL,Math.cos(a)*1.36,1.7,Math.sin(a)*1.36); });
      flach(ring(g,1.36,.07,STAHL,0,3.15,0)); flach(ring(g,1.36,.04,neon(NEONVIOLETT),0,.4,0)); flach(ring(g,1.36,.04,neon(NEONBLAU),0,3.2,0));
      const kr=zahnrad(g,.5,12,.08,GOLD,.3,0,3.75,0,true); kr.rotation.x=-Math.PI/2;
      const L=lebt(g,0,.3,0), ps=[0,1,2,3,4,5].map(i=>{ const b=new THREE.Mesh(GEO.sph,neon(CYAN)); b.scale.setScalar(.07); const a=i*Math.PI/3; b.position.set(Math.cos(a)*1.3,0,Math.sin(a)*1.3); L.add(b); return b; });
      k.anim.push(t=>{ L.rotation.y=t*.9; kr.rotation.z=t*.5; }); } },
  { x:9.6, z:HINTEN, wand:'hinten', steh:[9.6,-11.3], kasten:[6.2,.8], treffer:[6.0,1.5,.8], trefferY:3.05, baue(g,k){ /* 6 Zeitstrahl an der Wand */
      box(g,6.1,1.4,.14,TIEF,0,3.8,.07); box(g,6.3,.1,.2,SILBER,0,4.55,.1); box(g,6.3,.1,.2,SILBER,0,3.05,.1); [-1,1].forEach(s=>box(g,.12,1.5,.2,SILBER,s*3.1,3.8,.1));
      schirm(g,zeitstrahlBild(),5.8,.73,0,3.8,.16); box(g,5.8,.04,.02,neon(GOLD),0,3.38,.17);
      [-1,1].forEach(s=>zahnrad(g,.4,10,.1,MESSING,.3,s*3.45,3.8,.12,false));
      const L=lebt(g,0,4.45,.2), z=kegel(L,.1,.24,GOLD,0,0,0); z.rotation.z=Math.PI;
      k.anim.push(t=>{ L.position.x=Math.sin(t*.35)*2.7; });
      ohneSchatten(g); } },
  { x:-12.5, z:4, steh:[-12.5,6.0], kasten:[3.6,2.2], treffer:[3.4,1.8,2.0], baue(g,k){ /* 7 Sternenkarten-Tisch */
      [-1,1].forEach(a=>[-1,1].forEach(b=>box(g,.12,.95,.12,METALL2,a*1.4,.48,b*.8))); box(g,2.9,.1,1.7,PLATTE2,0,.35,0);
      const top=gruppe(g,0,1.0,0); top.rotation.x=.18; box(top,3.2,.14,2.0,TIEF,0,0,0);
      const m=schirm(top,kartenBild(),2.9,1.7,0,.08,0); m.rotation.x=-Math.PI/2;
      [[-1.5,1.9],[1.5,1.9]].forEach(([x,w])=>box(top,.06,.05,2.0,neon(NEONBLAU),x,.09,0)); box(top,3.2,.05,.06,neon(NEONBLAU),0,.09,.97); box(top,3.2,.05,.06,neon(NEONBLAU),0,.09,-.97);
      [[-.8,.2],[.6,-.3]].forEach(([x,z])=>{ kegel(top,.07,.2,GOLD,x,.2,z); ball(top,.05,GOLD,x,.34,z); });
      box(g,3.0,.03,1.8,neon(NEONVIOLETT),0,.18,0);
      verschmelze(g); ohneSchatten(g); } },
  { x:12.5, z:6, steh:[12.5,8.0], kasten:[2.8,1.4], treffer:[2.6,2.2,1.2], baue(g,k){ /* 8 Vitrine mit Fundstücken */
      box(g,2.7,.4,1.2,TIEF,0,.2,0); box(g,2.74,.05,1.24,neon(NEONBLAU),0,.4,0); box(g,2.6,.12,1.1,STAHL,0,2.18,0);
      [-1,1].forEach(a=>[-1,1].forEach(b=>box(g,.07,1.76,.07,SILBER,a*1.27,1.28,b*.52)));
      box(g,2.4,.05,.95,PLATTE2,0,.46,0); box(g,2.4,.05,.95,PLATTE2,0,1.36,0); box(g,2.3,.05,.04,neon(CYAN),0,2.08,.5);
      /* unten: Faustkeil, Amphore, Pergamentrolle */
      ball(g,.2,0x8a8478,-.85,.54,0,1,.28,.66).rotation.y=.5; kegel(g,.09,.3,0x8a8478,-.62,.52,.04).rotation.z=-Math.PI/2;
      ball(g,.2,TERRAKOTTA,-.2,.76,0,1,1.3,1); walze(g,.07,.2,TERRAKOTTA,-.2,1.04,0); flach(ring(g,.1,.03,TERRAKOTTA,-.2,1.14,0)); [-1,1].forEach(s=>ring(g,.09,.025,TERRAKOTTA,-.2+s*.2,.9,0,Math.PI).rotation.z=s>0?-Math.PI/2:Math.PI/2);
      quer(walze(g,.1,.55,PERGAMENT,.55,.6,0)); [.4,.7].forEach(x=>quer(walze(g,.105,.04,ROT,x,.6,0)));
      /* oben: Zahnrad auf Ständer, Glühbirne */
      box(g,.06,.2,.06,METALL2,-.6,1.48,0); zahnrad(g,.27,12,.08,GOLD,.3,-.6,1.74,.02,false);
      walze(g,.1,.1,METALL,.55,1.43,0); walze(g,.06,.14,SILBER,.55,1.52,0); ball(g,.17,mat(0xfff0b0,{emissive:0xffcc50}),.55,1.78,0);
      [-.85,-.2,.55].forEach(x=>{ box(g,.36,.015,.1,neon(CYAN),x,.5,.4); box(g,.36,.015,.1,neon(CYAN),x,1.4,.4); });
      verschmelze(g);
      const gl=new THREE.Mesh(GEO.box,glas(0xbfe4ff,.13)); gl.scale.set(2.42,1.72,1.0); gl.position.set(0,1.28,0); gl.castShadow=false; g.add(gl);
      k.verdecker(g,12.5,6,1.3); } },
  { x:7, z:6, steh:[7,8.1], r:1.0, treffer:[3.4,2.6,3.4], trefferY:.1, baue(g,k){ /* 9 Planetenmodell */
      walze(g,.9,.3,PLATTE2,0,.15,0); walze(g,.55,.18,STAHL,0,.39,0); flach(ring(g,.82,.04,neon(NEONBLAU),0,.31,0)); walze(g,.1,1.3,METALL,0,1.05,0);
      [.7,1.0,1.35,1.7].forEach((r,i)=>{ flach(ring(g,r,.014,neon(i%2?NEONVIOLETT:NEONBLAU),0,1.9,0)); });
      verschmelze(g);
      const L=lebt(g,0,1.9,0); const sonne=ball(L,.34,mat(0xffc040,{emissive:0xf09010}),0,0,0); const sch=schein(L,'rgba(255,200,90,.8)',0,0,0,2.0);
      const PL=[[.7,.1,0x6ab0ff,.9,0],[1.0,.14,ROT,.7,.6],[1.35,.2,0x5ac878,.5,1.6],[1.7,.17,0xd8a050,.36,2.8]];
      const P=PL.map(([r,gr,c,tempo,ph],i)=>{ const pv=gruppe(L,0,0,0); pv.rotation.z=(i%2?.12:-.1); const w=gruppe(pv,0,0,0); const b=ball(w,gr,c,r,0,0);
        if(i===3){ const rr=ring(w,gr*1.7,.025,GOLD,r,0,0); rr.rotation.x=Math.PI/2-.3; } if(i===0) ball(w,.045,CREME,r+.22,.05,0); return { w, tempo, ph }; });
      k.anim.push(t=>{ P.forEach(e=>{ e.w.rotation.y=-t*e.tempo+e.ph; }); sonne.rotation.y=t*.3; sch.scale.setScalar(2.0+Math.sin(t*2)*.12); });
      k.verdecker(g,7,6,1.0); } },
  { x:-5, z:-3, steh:[-5,-1.1], r:1.1, treffer:[2.4,3.4,2.4], baue(g,k){ /* 10 Kristallgenerator */
      walze(g,.95,.35,PLATTE2,0,.17,0); walze(g,.7,.2,STAHL,0,.45,0); flach(ring(g,.9,.04,neon(NEONVIOLETT),0,.36,0));
      [0,1,2].forEach(i=>{ const a=i*Math.PI*2/3+.5; strich(g,[Math.cos(a)*.62,.5,Math.sin(a)*.62],[Math.cos(a)*.3,2.7,Math.sin(a)*.3],.06,METALL2); box(g,.06,.5,.06,neon(NEONBLAU),Math.cos(a)*.5,1.2,Math.sin(a)*.5); });
      flach(ring(g,.34,.05,GOLD,0,2.75,0)); verschmelze(g);
      const L=lebt(g,0,1.75,0);
      const kr=new THREE.Mesh(new THREE.OctahedronGeometry(1,0),new THREE.MeshLambertMaterial({color:0x5ad8ff,emissive:0x1a90d0,transparent:true,opacity:.88})); kr.scale.set(.5,.9,.5); kr.castShadow=false; L.add(kr);
      const ki=new THREE.Mesh(new THREE.OctahedronGeometry(1,0),new THREE.MeshLambertMaterial({color:0xc08aff,emissive:0x8a40e0,transparent:true,opacity:.95})); ki.scale.set(.22,.4,.22); L.add(ki);
      const r1=ring(L,.7,.025,neon(CYAN),0,0,0), r2=ring(L,.7,.025,neon(NEONVIOLETT),0,0,0); r2.rotation.y=Math.PI/2; r1.rotation.x=1.2;
      const gl=schein(L,'rgba(90,210,255,.75)',0,0,0,2.4);
      k.verdecker(g,-5,-3,1.1);
      k.anim.push(t=>{ const p=1+Math.sin(t*2.4)*.07; kr.scale.set(.5*p,.9*p,.5*p); kr.rotation.y=t*.6; ki.rotation.y=-t*1.1; kr.material.emissiveIntensity=.8+.5*Math.sin(t*2.4);
        r1.rotation.z=t*.9; r2.rotation.x=t*.7; gl.scale.setScalar(2.4+Math.sin(t*2.4)*.35); }); } }
];

return { titel:'Die Zeitmaschinen-Zentrale', breite:B, tiefe:T, oben:['6,10,36','20,28,84','70,50,130'], baue, gegenstaende, verstecke };
})();

/* Schlussbild Zeitreise: Die Kinder sind zurück im Museum. Hohe helle Halle mit Marmorboden, drei Rundbogenfenstern mit
   Tageslicht (Lichtstrahlen), Vitrinen und Sockeln an den Wänden, Wimpelketten, Bannern und Luftballons.
   In der Mitte steht die Zeitmaschine: eine kleine Kapsel vor einem großen Zeitkreis aus Zahnrädern, dessen Wirbel in
   Neonblau und Violett glüht, pulsiert und die Farbe wechselt; Funken steigen auf, Konfetti fällt.
   Davor jubeln die Spielfigur und Gäste aus allen Zeitaltern: Steinzeitkind in Fell mit Mammutbaby, Läuferin mit
   Olivenkranz, Schreiber mit Feder und Pergamentrolle, Erfinderin mit Schutzbrille und Glühbirne, Zeit-Wächterin im
   Overall und die Museumsführerin mit Fähnchen; dazu der kleine Roboter-Helfer, Tauben und Schmetterlinge.
   Große Urkunde über dem Zeitkreis. Keine Waffen, keine Flammen, keine religiösen Zeichen, keine Schrift außer „Urkunde“.
   Zeiten (Sekunden): Zeitkreis läuft von 0 an (voll ab etwa 2), Funken ab 0.4, Urkunde schwebt ab 0.3 herein,
   Menschen winken und jubeln ab 0.6 (voll ab 1.6), Konfetti ab 0.8, Ballons steigen ab 1.4 (alle oben ab etwa 8),
   Tauben und Schmetterlinge von Anfang an; Kamera pendelt sanft ab 4. */
FINALE3D.zeitreise = function(k,kamera,figur){
  const sc=k.scene;
  if(!k.anim) k.anim=[];
  const { METALL, METALL2, GOLD, WEISS, CREME, SCHWARZ, GELB, ORANGE, ROT, BLAU, DUNKELBLAU, HELLBLAU, LAUB2, LAUB3, ROSA, LILA, MINT, TUERKIS,
    HOLZ2, HOLZ3, HELLHOLZ, BRAUN, STEIN, STEIN2, HAUT, HAUT2, GLAS, FELL, FELL2, MARMOR, MARMOR2, TERRAKOTTA, MEER, PERGAMENT, ZAHNKUPFER, MESSING,
    NEONBLAU, NEONVIOLETT, DUNKEL } = ZR;
  const BUNT=[0xff4f6e,0xffc21a,0x2fb4ff,0x3fd07a,0xb264ec,0xff8a30];

  /* ---------- Werkzeuge ---------- */
  const weich=x=>{ const a=Math.min(1,Math.max(0,x)); return a*a*(3-2*a); };
  const o=new THREE.Object3D(), FARBE=new THREE.Color();
  const menge=(par,geo,m,n)=>{ const t=new THREE.InstancedMesh(geo,m,n); t.frustumCulled=false; par.add(t); return t; };
  const setze=(t,i,x,y,z,sx,sy,sz,rx,ry,rz)=>{ o.position.set(x,y,z); o.scale.set(sx,sy,sz); o.rotation.set(rx||0,ry||0,rz||0); o.updateMatrix(); t.setMatrixAt(i,o.matrix); };
  const ohneSchatten=g=>g.traverse(m=>{ if(m.isMesh){ m.castShadow=false; m.receiveShadow=false; } });
  const fertig=g=>{ ohneSchatten(g); verschmelze(g); return g; };
  const stern=(g,x,y,r,farbe)=>{ g.beginPath(); for(let i=0;i<10;i++){ const a=-Math.PI/2+i*Math.PI/5, q=i%2?r*.45:r; g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q); } g.closePath(); g.fillStyle=farbe; g.fill(); };

  /* ---------- Licht und Hintergrund (ohne Schattenwurf, wenige Punktlichter) ---------- */
  sc.background=new THREE.Color(0xe8dcc4);
  const himmelslicht=new THREE.HemisphereLight(0xfff6e6,0xb8a888,.9); sc.add(himmelslicht);
  const sonne=new THREE.DirectionalLight(0xfff0d0,.55); sonne.position.set(8,16,12); sc.add(sonne);
  const HH=14, ZM=-4.2; /* Hallenhöhe, Mitte der Zeitmaschine */

  /* ---------- Boden: Marmor mit Schachbrettmuster und goldener Scheibe um die Zeitmaschine ---------- */
  const marmor=bild(512,512,g=>{ const s=128;
    for(let r=0;r<4;r++) for(let c=0;c<4;c++){ g.fillStyle=(r+c)%2?'#f3efe6':'#e2dac8'; g.fillRect(c*s,r*s,s,s);
      g.strokeStyle='rgba(150,138,118,.2)'; g.lineWidth=2; for(let j=0;j<3;j++){ g.beginPath(); g.moveTo(c*s+zufall()*s,r*s); g.lineTo(c*s+zufall()*s,r*s+s); g.stroke(); } }
    g.strokeStyle='rgba(120,108,90,.55)'; g.lineWidth=3; for(let i=0;i<=4;i++){ g.beginPath(); g.moveTo(i*s,0); g.lineTo(i*s,512); g.moveTo(0,i*s); g.lineTo(512,i*s); g.stroke(); } });
  marmor.wrapS=marmor.wrapT=THREE.RepeatWrapping; marmor.repeat.set(11,11);
  const boden=new THREE.Mesh(new THREE.PlaneGeometry(100,100),new THREE.MeshLambertMaterial({map:marmor})); boden.rotation.x=-Math.PI/2; boden.position.set(0,0,10); sc.add(boden);
  const scheibe=new THREE.Mesh(new THREE.CircleGeometry(5.6,48),mat(0xdce6f0)); scheibe.rotation.x=-Math.PI/2; scheibe.position.set(0,.015,ZM+.2); sc.add(scheibe);
  const goldring=new THREE.Mesh(new THREE.RingGeometry(5.6,6.1,48),mat(GOLD)); goldring.rotation.x=-Math.PI/2; goldring.position.set(0,.02,ZM+.2); sc.add(goldring);

  /* ---------- Halle: Wände, Decke mit Balken, Lampen ---------- */
  const halle=gruppe(sc,0,0,0);
  const WAND=0xf3ead4;
  box(halle,48.6,HH,.6,WAND,0,HH/2,-16.3); box(halle,.6,HH,80,WAND,-24.3,HH/2,22); box(halle,.6,HH,80,WAND,24.3,HH/2,22);
  box(halle,48.6,.3,.7,GOLD,0,12.7,-15.85); box(halle,48.6,.5,.8,MARMOR2,0,HH-.25,-15.8);
  [-1,1].forEach(v=>{ box(halle,.7,.3,80,GOLD,v*23.9,12.7,22); box(halle,.8,.5,80,MARMOR2,v*23.85,HH-.25,22); });
  const decke=new THREE.Mesh(new THREE.PlaneGeometry(48,84),mat(0xf6efe0,{side:THREE.DoubleSide})); decke.rotation.x=Math.PI/2; decke.position.set(0,HH,22); sc.add(decke);
  for(let z=-12;z<=44;z+=8) box(halle,48,.5,.6,HELLHOLZ,0,HH-.3,z);
  [-16,-8,0,8,16].forEach(x=>box(halle,.6,.5,80,HELLHOLZ,x,HH-.3,22));
  const LAMPE=mat(0xfff0c8,{emissive:0xffe8a0});
  [[-12,-10],[12,-10],[-12,4],[12,4],[-12,18],[12,18]].forEach(p=>{ walze(halle,.03,1.6,DUNKEL,p[0],HH-.9,p[1]); ball(halle,.55,LAMPE,p[0],HH-1.9,p[1],1,.8,1); ring(halle,.62,.05,GOLD,p[0],HH-1.9,p[1]).rotation.x=Math.PI/2; });
  /* Pilaster (Wandsäulen) an der Rückwand */
  [-21,-7,7,21].forEach(x=>{ box(halle,1.5,.5,.9,MARMOR2,x,.25,-15.7); box(halle,1.1,11.8,.55,MARMOR,x,6.4,-15.7); box(halle,1.7,.5,.9,MARMOR2,x,12.3,-15.7); box(halle,1.9,.25,1,GOLD,x,12.5,-15.65); });
  fertig(halle);

  /* Rundbogenfenster mit Himmel (Wolken), Rahmen und Sprossen */
  const himmel=bild(256,384,g=>{ const v=g.createLinearGradient(0,0,0,384); v.addColorStop(0,'#7cb4f0'); v.addColorStop(.6,'#bcdcf8'); v.addColorStop(1,'#eef6ff'); g.fillStyle=v; g.fillRect(0,0,256,384);
    g.fillStyle='rgba(255,255,255,.9)'; [[60,120,44,16],[170,90,50,18],[120,210,56,17],[200,260,40,14],[50,300,46,15]].forEach(e=>{ g.beginPath(); g.ellipse(e[0],e[1],e[2],e[3],0,0,7); g.fill(); g.beginPath(); g.ellipse(e[0]+e[2]*.5,e[1]-e[3]*.6,e[2]*.6,e[3]*.9,0,0,7); g.fill(); }); });
  const rahmen=gruppe(sc,0,0,0);
  [-14,0,14].forEach(wx=>{
    const sh=new THREE.Shape(); sh.moveTo(-3,3); sh.lineTo(3,3); sh.lineTo(3,9); sh.absarc(0,9,3,0,Math.PI,false); sh.lineTo(-3,3);
    const geo=new THREE.ShapeGeometry(sh,18), uv=geo.attributes.uv, pos=geo.attributes.position;
    for(let i=0;i<uv.count;i++) uv.setXY(i,(pos.getX(i)+3)/6,(pos.getY(i)-3)/9);
    const glas=new THREE.Mesh(geo,basis(0xffffff,{map:himmel,fog:false})); glas.position.set(wx,0,-15.96); sc.add(glas);
    box(rahmen,.3,6.2,.3,MARMOR2,wx-3.1,6,-15.85); box(rahmen,.3,6.2,.3,MARMOR2,wx+3.1,6,-15.85); box(rahmen,6.8,.35,.5,MARMOR2,wx,2.9,-15.8);
    ring(rahmen,3.1,.17,MARMOR2,wx,9,-15.85,Math.PI); box(rahmen,.12,12,.14,MARMOR2,wx,6,-15.85); box(rahmen,6,.12,.14,MARMOR2,wx,6.6,-15.85);
    ring(rahmen,1.6,.06,MARMOR2,wx,9,-15.85,Math.PI);
  });
  fertig(rahmen);
  /* Lichtstrahlen aus den Fenstern (additiv, weich) */
  const strahlBild=bild(64,256,g=>{ const v=g.createLinearGradient(0,0,0,256); v.addColorStop(0,'rgba(255,240,190,.55)'); v.addColorStop(1,'rgba(255,240,190,0)'); g.fillStyle=v; g.fillRect(0,0,64,256);
    const w=g.createLinearGradient(0,0,64,0); w.addColorStop(0,'rgba(0,0,0,.9)'); w.addColorStop(.3,'rgba(0,0,0,0)'); w.addColorStop(.7,'rgba(0,0,0,0)'); w.addColorStop(1,'rgba(0,0,0,.9)'); g.globalCompositeOperation='destination-out'; g.fillStyle=w; g.fillRect(0,0,64,256); });
  const strahlen=[-14,0,14].map(wx=>{ const m=new THREE.Mesh(new THREE.PlaneGeometry(5.4,17),new THREE.MeshBasicMaterial({map:strahlBild,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,fog:false}));
    m.position.set(wx*1.05,6,-8); m.rotation.x=-.65; sc.add(m); return m; });

  /* Banner an den Pilastern (ohne Schrift) */
  const banner=gruppe(sc,0,0,0);
  [[-7,BLAU],[7,0xb0303a]].forEach(b=>{ box(banner,1.7,5.6,.1,b[1],b[0],8.3,-15.28); box(banner,1.9,.18,.16,GOLD,b[0],11.15,-15.25); kegel(banner,.85,.7,b[1],b[0],5.15,-15.28).rotation.x=Math.PI; ball(banner,.42,GOLD,b[0],8.7,-15.2,1,1,.3); ball(banner,.22,b[1],b[0],8.7,-15.15,1,1,.3); });
  fertig(banner);

  /* Vitrinen mit Ausstellungsstücken: [x, z, Drehung, Nummer] */
  const glasM=mat(GLAS,{transparent:true,opacity:.2,depthWrite:false});
  const vitrinen=gruppe(sc,0,0,0);
  const vitrine=(x,z,dreh,nr)=>{
    const g=gruppe(vitrinen,x,0,z); g.rotation.y=dreh;
    box(g,2.4,1.1,1.5,HOLZ2,0,.55,0); box(g,2.5,.12,1.6,GOLD,0,1.14,0);
    const w=new THREE.Mesh(GEO.box,glasM); w.scale.set(2.2,1.7,1.3); w.position.set(0,2.0,0); g.add(w);
    const s=gruppe(g,0,1.2,0);
    if(nr===0){ rohr(s,.22,.3,.8,TERRAKOTTA,0,.4,0,14); rohr(s,.14,.22,.2,TERRAKOTTA,0,.9,0,14); [-1,1].forEach(v=>ring(s,.16,.03,TERRAKOTTA,v*.26,.65,0).rotation.y=Math.PI/2); }
    else if(nr===1){ ring(s,.36,.14,STEIN,0,.5,0); ring(s,.18,.1,STEIN2,.04,.5,0); ball(s,.1,STEIN2,.04,.5,0); }
    else if(nr===2){ box(s,.5,.06,.5,HOLZ2,0,.05,0); ball(s,.4,MEER,0,.55,0); ring(s,.5,.03,GOLD,0,.55,0).rotation.y=.5; ball(s,.18,LAUB3,.15,.7,.32,1,.8,.3); }
    else if(nr===3){ kegel(s,.3,.6,STEIN,0,.3,0).rotation.z=-1.3; kegel(s,.12,.3,STEIN2,.3,.18,.1).rotation.z=-1.4; }
    else if(nr===4){ ball(s,.3,CREME,0,.35,0,1,1.3,1); [[.1,.5,.26],[-.15,.3,.27],[.16,.2,.25]].forEach(p=>ball(s,.05,HAUT2,p[0],p[1],p[2])); }
    else if(nr===5){ ring(s,.3,.06,GOLD,0,.35,0).rotation.x=Math.PI/2; for(let i=0;i<5;i++){ const a=i/5*Math.PI*2; kegel(s,.07,.22,GOLD,Math.cos(a)*.3,.5,Math.sin(a)*.3); ball(s,.04,ROT,Math.cos(a)*.3,.64,Math.sin(a)*.3); } }
    else if(nr===6){ box(s,.7,.05,.5,DUNKEL,0,.03,0); box(s,.18,.7,.14,METALL2,-.1,.4,0); box(s,.34,.12,.14,METALL2,.04,.78,0); walze(s,.07,.4,METALL,.2,.5,0).rotation.z=.5; }
    else { box(s,.4,.5,.4,CREME,0,.28,0); box(s,.3,.34,.02,PERGAMENT,0,.3,.21); ball(s,.08,ROT,0,.62,0); }
    return g; };
  [[-20,-14.6,0,0],[-10,-14.6,0,1],[10,-14.6,0,2],[20,-14.6,0,3]].forEach(a=>vitrine(a[0],a[1],a[2],a[3]));
  [[-22.6,-7,Math.PI/2,4],[-22.6,1,Math.PI/2,5],[-22.6,9,Math.PI/2,6],[22.6,-7,-Math.PI/2,7],[22.6,1,-Math.PI/2,0],[22.6,9,-Math.PI/2,1]].forEach(a=>vitrine(a[0],a[1],a[2],a[3]));
  fertig(vitrinen);
  /* Sockel mit Büsten */
  const sockel=gruppe(sc,0,0,0);
  [[-15.5,-13.4,HAUT,0x3a2a1a],[15.5,-13.4,HAUT2,0xa0a0a0],[-22.7,15,HAUT,0x6a4a2a],[22.7,15,HAUT,0x2a1a10]].forEach(a=>{ box(sockel,1.2,1.6,1.2,MARMOR2,a[0],.8,a[1]); box(sockel,1.4,.2,1.4,MARMOR,a[0],1.7,a[1]);
    rohr(sockel,.3,.4,.6,MARMOR,a[0],2.1,a[1],12); ball(sockel,.3,MARMOR,a[0],2.7,a[1]); ball(sockel,.31,a[3]===0xa0a0a0?MARMOR2:MARMOR2,a[0],2.82,a[1]-.04,1,.7,1); });
  fertig(sockel);

  /* ---------- Zeitmaschine: Plattform, Kapsel, Zeitkreis mit Zahnrädern ---------- */
  const CY=4.5, CZ=ZM-1.3, RR=3.6; /* Mitte und Halbmesser des Zeitkreises */
  const zm=gruppe(sc,0,0,0);
  walze(zm,4.3,.5,METALL,0,.25,ZM); walze(zm,4.0,.08,DUNKEL,0,.54,ZM); box(zm,1,.5,.5,METALL2,-1.9,.7,CZ); box(zm,1,.5,.5,METALL2,1.9,.7,CZ);
  /* Stufen aus kleinen Scheiben */
  walze(zm,4.7,.18,METALL2,0,.09,ZM);
  /* Kapsel (Kopfhöhe etwa 3.5), steht vor dem Kreis */
  const KZ=ZM+.9;
  rohr(zm,1.05,1.5,.5,METALL2,0,.85,KZ,18); ball(zm,1.0,0xe8ecf2,0,2.0,KZ,1,1.45,1); ring(zm,1.0,.07,GOLD,0,1.7,KZ).rotation.x=Math.PI/2; ring(zm,.85,.06,GOLD,0,2.9,KZ).rotation.x=Math.PI/2;
  ring(zm,.52,.09,GOLD,0,2.3,KZ+.82); [-1,1].forEach(v=>box(zm,.16,.9,.5,METALL2,v*1.05,.95,KZ).rotation.z=v*-.3);
  strich(zm,[0,3.4,KZ],[0,4.05,KZ],.03,METALL2);
  fertig(zm);
  /* leuchtende Teile der Kapsel (nicht verschmolzen) */
  const fenster=ball(sc,.5,basis(NEONBLAU),0,2.3,KZ+.8,1,1.15,.4);
  const spitze=ball(sc,.1,basis(ORANGE),0,4.12,KZ);
  const plattRand=new THREE.Mesh(new THREE.TorusGeometry(4.05,.06,6,48),basis(NEONBLAU)); plattRand.rotation.x=Math.PI/2; plattRand.position.set(0,.6,ZM); sc.add(plattRand);
  /* Zeitkreis: Ring, Gelenke, Wirbelscheiben */
  const kreis=gruppe(sc,0,CY,CZ);
  ring(kreis,RR,.22,METALL2,0,0,0);
  const innenRing=new THREE.Mesh(new THREE.TorusGeometry(3.05,.07,8,48),basis(NEONBLAU)); kreis.add(innenRing);
  const wirbel=bild(512,512,g=>{ const v=g.createRadialGradient(256,256,0,256,256,256); v.addColorStop(0,'#ffffff'); v.addColorStop(.1,'#c8f6ff'); v.addColorStop(.38,'#38b6ff'); v.addColorStop(.7,'#6a4af0'); v.addColorStop(1,'#241a86'); g.fillStyle=v; g.fillRect(0,0,512,512);
    g.lineCap='round'; for(let arm=0;arm<4;arm++){ g.strokeStyle=arm%2?'rgba(255,255,255,.4)':'rgba(190,150,255,.5)'; g.lineWidth=14; g.beginPath(); for(let a=0;a<4.6;a+=.1){ const r=14+a*50, ph=a+arm*Math.PI/2, x=256+Math.cos(ph)*r, y=256+Math.sin(ph)*r; if(a===0) g.moveTo(x,y); else g.lineTo(x,y); } g.stroke(); } });
  const scheibeA=new THREE.Mesh(new THREE.CircleGeometry(3.0,48),new THREE.MeshBasicMaterial({map:wirbel,transparent:true,opacity:.95,fog:false})); scheibeA.position.z=.02; kreis.add(scheibeA);
  const scheibeB=new THREE.Mesh(new THREE.CircleGeometry(3.0,48),new THREE.MeshBasicMaterial({map:wirbel,transparent:true,opacity:.35,blending:THREE.AdditiveBlending,depthWrite:false,fog:false})); scheibeB.position.z=.06; kreis.add(scheibeB);
  const kreisSchein=schein(sc,'rgba(255,255,255,.8)',0,CY,CZ+.4,13);
  /* Zahnräder rund um den Ring (jedes dreht für sich, der Kranz kreist langsam) */
  const zahnGeo={};
  const zahnrad=(r,n)=>{ const key=r+'_'+n; if(zahnGeo[key]) return zahnGeo[key]; const s=new THREE.Shape(), N=n*4;
    for(let i=0;i<N;i++){ const a=i/N*Math.PI*2, zahn=(i%4===1||i%4===2), q=zahn?r:r*.8, x=Math.cos(a)*q, y=Math.sin(a)*q; if(i===0) s.moveTo(x,y); else s.lineTo(x,y); }
    s.closePath(); const h=new THREE.Path(); h.absarc(0,0,r*.28,0,Math.PI*2,true); s.holes.push(h);
    const geo=new THREE.ExtrudeGeometry(s,{depth:.3,bevelEnabled:false}); geo.translate(0,0,-.15); zahnGeo[key]=geo; return geo; };
  const kranz=gruppe(kreis,0,0,0); kranz.userData.lebendig=true;
  const rader=[];
  for(let i=0;i<10;i++){ const a=i/10*Math.PI*2, gr=i%2?.55:.78, m=new THREE.Mesh(zahnrad(gr,i%2?8:10),mat([ZAHNKUPFER,MESSING,METALL,GOLD][i%4]));
    m.position.set(Math.cos(a)*RR,Math.sin(a)*RR,.05); m.userData.lebendig=true; kranz.add(m); rader.push({ m, v:(i%2?-1:1)*(.5+(i%3)*.25) }); }
  /* Knoten am Innenring, farbwechselnd */
  const NN=14, knoten=menge(kreis,new THREE.SphereGeometry(1,8,6),basis(0xffffff),NN);
  for(let i=0;i<NN;i++){ const a=i/NN*Math.PI*2; setze(knoten,i,Math.cos(a)*3.05,Math.sin(a)*3.05,.1,.11,.11,.11); knoten.setColorAt(i,FARBE.set(0x66ccff)); }
  /* zwei Punktlichter, die mit dem Zeitkreis die Farbe wechseln */
  const licht1=new THREE.PointLight(0x66ccff,1.5,26,1.5); licht1.position.set(0,3.5,ZM+2.5); sc.add(licht1);
  const licht2=new THREE.PointLight(0xb070ff,1.1,26,1.5); licht2.position.set(0,7.5,CZ+1); sc.add(licht2);
  /* Funken, die aus dem Zeitkreis aufsteigen */
  const NS=130, funken=menge(sc,new THREE.SphereGeometry(1,6,4),basis(0xffffff),NS), fd=[];
  for(let i=0;i<NS;i++){ const a=zufall()*Math.PI*2, r=Math.sqrt(zufall())*3; fd.push({ x:Math.cos(a)*r*.9, y0:CY+Math.sin(a)*r*.6-1, z:CZ+.5+zufall()*2.4, v:1.1+zufall()*1.6, p:zufall()*10, w:zufall()*.7+.3 }); funken.setColorAt(i,FARBE.set([0x66ccff,0xb070ff,0xffffff,0xff8ad8,0xffe066][i%5])); }

  /* ---------- Hilfen für Menschen ---------- */
  const leute=[];
  const dazu=(f,x,z,gr,art)=>{ leute.push({ f, x, z, gr, art, p:zufall()*6 }); return f; };
  const hand=(f,seite)=>gruppe(seite>0?f.armR:f.armL,seite*.16,-.6,.02);

  /* Steinzeitkind in Fell, Knochen im Haar */
  const sk=ZR.person(null,sc,-7.2,5.6,0,{ gr:.8, farbe:FELL, rock:true, haar:0x2a1a10, schuh:FELL2, ruhig:true });
  { const w=gruppe(sk.rumpf,0,0,0);
    [[.14,.62,.34],[-.14,.6,.34],[0,.4,.42],[.2,.3,.44],[-.2,.28,.44]].forEach(p=>ball(w,.07,FELL2,p[0],p[1],p[2],1,.8,.4));
    for(let i=0;i<10;i++){ const a=i/10*Math.PI*2; kegel(w,.07,.2,FELL2,Math.cos(a)*.48,.06,Math.sin(a)*.48).rotation.x=Math.PI; }
    strich(w,[-.2,1.45,.05],[.22,1.12,.12],.07,FELL2); fertig(w);
    const h=gruppe(sk.kopf,0,0,0); [[-.2,.3,.05],[.18,.32,0],[0,.36,-.1]].forEach(p=>ball(h,.12,0x2a1a10,p[0],p[1],p[2]));
    box(h,.34,.06,.06,CREME,0,.4,.1).rotation.z=.3; ball(h,.06,CREME,-.15,.34,.1); ball(h,.06,CREME,.15,.46,.1); fertig(h); }
  dazu(sk,-7.2,5.6,.8,'beide');

  /* Mammutbaby */
  const mam=gruppe(sc,-5.2,0,6.6); mam.scale.setScalar(1.15); mam.userData.lebendig=true;
  { const mk=gruppe(mam,0,0,0);
    ball(mk,.52,FELL2,0,.66,0,1.35,.95,.95); ball(mk,.36,FELL2,.05,1.0,0,1,.8,1);
    [[.35,.2],[.35,-.2],[-.35,.2],[-.35,-.2]].forEach(p=>{ walze(mk,.13,.5,FELL,p[0],.25,p[1]); ball(mk,.15,0x4a3020,p[0]+.03,.04,p[1],1,.4,1.1); });
    ball(mk,.38,FELL2,.62,.82,0); ball(mk,.2,FELL,.68,1.14,0,1.1,.7,1);
    [-1,1].forEach(s=>{ ball(mk,.2,FELL,.5,.88,s*.36,.2,1,.9); ball(mk,.045,SCHWARZ,.93,.92,s*.17); strich(mk,[.82,.6,s*.17],[1.0,.46,s*.22],.045,CREME); strich(mk,[1.0,.46,s*.22],[1.14,.6,s*.2],.035,CREME); });
    ball(mk,.1,FELL,-.7,.8,0); verschmelze(mk); }
  const rue=gruppe(mam,.95,.74,0);
  strich(rue,[0,0,0],[.2,-.18,0],.1,FELL2); strich(rue,[.2,-.18,0],[.34,-.48,0],.075,FELL2); ball(rue,.09,FELL,.35,-.5,0);

  /* Läuferin mit Olivenkranz, Pferdeschwanz, weißer Tunika */
  const la=ZR.person(null,sc,-2.0,8.0,0,{ gr:1.0, farbe:WEISS, rock:true, haar:0x20140e, schuh:HELLHOLZ, ruhig:true });
  { const h=gruppe(la.kopf,0,0,0);
    ring(h,.29,.04,LAUB3,0,.14,0).rotation.x=Math.PI/2+.2;
    for(let i=0;i<8;i++){ const a=i/8*Math.PI*2; ball(h,.065,LAUB2,Math.cos(a)*.29,.13+Math.sin(a)*.05,Math.sin(a)*.29,1.3,.5,.8); }
    [0,2.1,4.2].forEach(a=>ball(h,.04,0x2a2a1a,Math.cos(a)*.3,.12,Math.sin(a)*.3));
    strich(h,[0,.0,-.32],[0,-.3,-.45],.07,0x20140e); ball(h,.09,0x20140e,0,-.34,-.46); fertig(h);
    const b=gruppe(la.rumpf,0,0,0); ring(b,.3,.04,GOLD,0,.95,0).rotation.x=Math.PI/2; strich(b,[-.3,1.45,.1],[.3,.95,.2],.05,GOLD); fertig(b); }
  dazu(la,-2.0,8.0,1.0,'beide');

  /* Schreiber mit Feder und Pergamentrolle */
  const sr=ZR.person(null,sc,-4.2,5.2,0,{ gr:1.0, farbe:BRAUN, rock:true, haar:null, schuh:HOLZ3, ruhig:true });
  { const h=gruppe(sr.kopf,0,0,0); ring(h,.27,.075,0x6a4a2a,0,.0,0).rotation.x=Math.PI/2; ball(h,.12,0x6a4a2a,0,-.02,-.27); fertig(h);
    const b=gruppe(sr.rumpf,0,0,0); ring(b,.3,.045,CREME,0,.98,0).rotation.x=Math.PI/2; strich(b,[.2,.95,.28],[.24,.5,.4],.025,CREME); ball(b,.04,CREME,.24,.48,.4); fertig(b);
    const q=hand(sr,1); strich(q,[0,0,.04],[0,-.55,.04],.014,WEISS); ball(q,.07,CREME,0,-.45,.04,.3,1.8,.9); strich(q,[0,-.55,.04],[0,-.62,.04],.01,SCHWARZ); fertig(q);
    const r=hand(sr,-1); walze(r,.1,.5,PERGAMENT,0,-.05,.04).rotation.z=Math.PI/2; [-1,1].forEach(v=>walze(r,.11,.03,0xd0b878,v*.25,-.05,.04).rotation.z=Math.PI/2); ring(r,.1,.015,ROT,0,-.05,.04).rotation.y=Math.PI/2; fertig(r); }
  dazu(sr,-4.2,5.2,1.0,'beide');

  /* Erfinderin mit Schutzbrille, Kittel und Glühbirne */
  const er=ZR.person(null,sc,3.4,5.6,0,{ gr:1.0, farbe:TUERKIS, haar:0xd8681c, kittel:0xf6f8fa, ruhig:true });
  let birne=null;
  { const h=gruppe(er.kopf,0,0,0); ball(h,.16,0xd8681c,0,.25,-.22,1,1,1); ring(h,.305,.035,0x2a2a3a,0,.06,0).rotation.x=Math.PI/2;
    [-1,1].forEach(v=>{ ring(h,.1,.03,0x2a2a3a,v*.13,.06,.3); ball(h,.085,0x9ad8ff,v*.13,.06,.3,1,1,.3); }); box(h,.08,.03,.04,0x2a2a3a,0,.06,.32); fertig(h);
    const r=hand(er,1); walze(r,.045,.14,METALL,0,-.08,.02); birne=gruppe(r,0,-.3,.02); ball(birne,.14,basis(0xffe880),0,0,0,1,1.15,1); birne.userData.lebendig=true; verschmelze(r); }
  const birneSchein=schein(birne,'rgba(255,230,120,.9)',0,0,0,1.5);
  dazu(er,3.4,5.6,1.0,'beide');

  /* Zeit-Wächterin im Overall mit leuchtendem Zeit-Armband */
  const wa=ZR.person(null,sc,6.0,5.0,0,{ gr:1.0, farbe:0x2a3a8a, hose:0x2a3a8a, haar:0x1c1814, kappe:0x2a3a8a, schuh:0xe8ecf2, ruhig:true });
  { const b=gruppe(wa.rumpf,0,0,0); ring(b,.29,.045,METALL,0,.82,0).rotation.x=Math.PI/2; box(b,.1,.55,.04,NEONBLAU,0,1.12,.29); ball(b,.075,basis(NEONBLAU),0,1.32,.3,1,1,.4); fertig(b);
    const h=gruppe(wa.kopf,0,0,0); box(h,.36,.05,.2,0x2a3a8a,0,.12,.34); fertig(h); }
  const armband=ring(hand(wa,-1),.1,.035,basis(NEONVIOLETT),0,.02,0); armband.rotation.x=Math.PI/2;
  dazu(wa,6.0,5.0,1.0,'eine');

  /* Museumsführerin mit Brille, Schal und Fähnchen */
  const fu=ZR.person(null,sc,7.8,6.8,0,{ gr:1.0, farbe:0xa82c3a, rock:true, haar:0xb8b8b8, schuh:0x3a2a2a, ruhig:true });
  { const h=gruppe(fu.kopf,0,0,0); [-1,1].forEach(v=>ring(h,.09,.02,0x3a3a40,v*.12,.04,.3)); box(h,.08,.02,.02,0x3a3a40,0,.05,.31); ball(h,.14,0xb8b8b8,0,.26,-.2); fertig(h);
    const b=gruppe(fu.rumpf,0,0,0); ring(b,.2,.06,MINT,0,1.52,0).rotation.x=Math.PI/2; fertig(b);
    const f=hand(fu,1); strich(f,[0,0,.02],[0,-1.2,.02],.015,HELLHOLZ); box(f,.55,.34,.02,TUERKIS,.28,-1.0,.02); ball(f,.05,GOLD,0,-1.22,.02); box(f,.5,.07,.03,GELB,.28,-.9,.02); fertig(f); }
  dazu(fu,7.8,6.8,1.0,'eine');

  /* Roboter-Helfer */
  const rb=gruppe(sc,5.2,0,8.2); rb.scale.setScalar(1.3);
  const rk=gruppe(rb,0,0,0);
  box(rk,.55,.6,.42,METALL,0,.7,0); box(rk,.3,.18,.04,DUNKEL,0,.78,.22); ring(rk,.2,.03,ZAHNKUPFER,0,.46,0).rotation.x=Math.PI/2;
  [-1,1].forEach(v=>{ box(rk,.2,.12,.34,METALL2,v*.17,.06,.04); walze(rk,.06,.3,METALL2,v*.17,.25,0); }); fertig(rk);
  const rbn=basis(NEONBLAU);
  box(rb,.2,.1,.02,rbn,0,.8,.245);
  const rkopf=gruppe(rb,0,1.28,0);
  box(rkopf,.5,.44,.44,METALL,0,0,0); box(rkopf,.38,.16,.02,DUNKEL,0,.02,.225); strich(rkopf,[0,.22,0],[0,.46,0],.025,METALL2); [-1,1].forEach(v=>walze(rkopf,.06,.1,METALL2,v*.28,0,0).rotation.z=Math.PI/2);
  fertig(rkopf);
  [-1,1].forEach(v=>{ box(rkopf,.1,.09,.02,rbn,v*.1,.03,.24); }); const rball=ball(rkopf,.06,basis(ORANGE),0,.5,0);
  const rarme=[-1,1].map(v=>{ const a=gruppe(rb,v*.34,.95,0); strich(a,[0,0,0],[v*.1,-.4,.04],.045,METALL2); ball(a,.07,GELB,v*.1,-.44,.04); return a; });

  /* ---------- Spielfigur jubelt vorn in der Mitte ---------- */
  const u=figur.userData, FS=1.45, FX=.6, FZ=7.2;
  figur.position.set(FX,0,FZ); figur.scale.set(FS,FS,FS); sc.add(figur);
  figur.traverse(m=>{ if(m.isMesh) m.castShadow=false; });

  /* ---------- Urkunde mit Zeit-Abzeichen, schwebt über dem Zeitkreis ---------- */
  const UX=0, UZ=CZ-.2, UY=10.4, UB=5.2, UH=3.6;
  const blatt=bild(820,570,g=>{ g.fillStyle='#fdf6e0'; g.fillRect(0,0,820,570);
    g.strokeStyle='#c8961e'; g.lineWidth=18; g.strokeRect(20,20,780,530); g.lineWidth=5; g.strokeRect(46,46,728,478);
    [[74,76],[746,76],[74,494],[746,494]].forEach(p=>stern(g,p[0],p[1],24,'#6a4af0'));
    g.fillStyle='#2a1a86'; g.textAlign='center'; g.textBaseline='middle'; g.font='700 124px Andika, Arial, sans-serif'; g.fillText('Urkunde',410,144);
    g.fillStyle='#2a1a86'; g.beginPath(); g.arc(410,350,118,0,Math.PI*2); g.fill(); g.lineWidth=12; g.strokeStyle='#e0b030'; g.stroke();
    const v=g.createRadialGradient(410,350,4,410,350,96); v.addColorStop(0,'#ffffff'); v.addColorStop(.4,'#7ad8ff'); v.addColorStop(1,'#6a4af0'); g.fillStyle=v; g.beginPath(); g.arc(410,350,96,0,Math.PI*2); g.fill();
    g.strokeStyle='#ffffff'; g.lineWidth=7; g.lineCap='round'; for(let i=0;i<12;i++){ const a=i/12*Math.PI*2; g.beginPath(); g.moveTo(410+Math.cos(a)*78,350+Math.sin(a)*78); g.lineTo(410+Math.cos(a)*90,350+Math.sin(a)*90); g.stroke(); }
    g.strokeStyle='#2a1a86'; g.lineWidth=11; g.beginPath(); g.moveTo(410,350); g.lineTo(410,292); g.moveTo(410,350); g.lineTo(450,372); g.stroke(); g.fillStyle='#2a1a86'; g.beginPath(); g.arc(410,350,10,0,Math.PI*2); g.fill();
    g.fillStyle='#b8a47a'; [[96,290],[96,350],[96,410],[564,290],[564,350],[564,410]].forEach(p=>g.fillRect(p[0],p[1],160,9)); });
  const urkunde=gruppe(sc,UX,UY,UZ); urkunde.userData.lebendig=true;
  box(urkunde,UB+.3,UH+.3,.1,GOLD,0,0,-.08);
  [-1,1].forEach(v=>[-1,1].forEach(w=>ball(urkunde,.16,GOLD,v*(UB/2+.12),w*(UH/2+.12),-.04)));
  ohneSchatten(urkunde);
  const seite=new THREE.Mesh(new THREE.PlaneGeometry(UB,UH),basis(0xffffff,{map:blatt,fog:false})); seite.position.z=.01; urkunde.add(seite);
  const glanz=schein(sc,'rgba(255,226,140,.5)',UX,UY,UZ-.5,7);
  const funkel=[[-2.95,1.8],[3,1.5],[-3.1,-.8],[3.05,-1.3],[-1.6,2.1],[1.75,2.08]].map(p=>({ p, s:schein(urkunde,'rgba(255,245,190,.95)',p[0],p[1],.15,.6) }));

  /* ---------- Wimpelketten, Ballons, Konfetti ---------- */
  const GIRL=[[-23,13,-11,23,13,-11,1.8],[-23,12.6,6,23,12.6,6,2.4]];
  const NW=34, wimpelGeo=new THREE.CircleGeometry(1,3), wimpelM=menge(sc,wimpelGeo,basis(0xffffff,{side:THREE.DoubleSide}),NW*2), wimpel=[];
  const schnur=gruppe(sc,0,0,0);
  GIRL.forEach((gl,gi)=>{
    const pt=u2=>[gl[0]+(gl[3]-gl[0])*u2,gl[1]+(gl[4]-gl[1])*u2-gl[6]*4*u2*(1-u2),gl[2]+(gl[5]-gl[2])*u2];
    for(let i=0;i<24;i++){ const a=pt(i/24), b=pt((i+1)/24); strich(schnur,a,b,.025,DUNKEL); }
    for(let i=0;i<NW;i++){ const q=pt((i+.5)/NW), idx=gi*NW+i; wimpel.push([q[0],q[1]-.12,q[2]]); wimpelM.setColorAt(idx,FARBE.set(BUNT[(i+gi*2)%BUNT.length])); } });
  fertig(schnur);
  /* Ballonsträuße (stehen an Pilastern und Wänden) */
  const PM=[[-18,0,-14.2],[18,0,-14.2],[-21.5,0,5],[21.5,0,5],[-21.5,0,13],[21.5,0,13]];
  const straeusse=PM.map((p,i)=>{ const g=gruppe(sc,p[0],p[1]+.15,p[2]); g.userData.lebendig=true;
    [[-.4,1.7,0],[.38,1.9,-.1],[0,2.4,.12]].forEach((q,j)=>{ const c=BUNT[(i*2+j)%BUNT.length]; strich(g,[0,0,0],[q[0],q[1]-.34,q[2]],.01,CREME); ball(g,.34,c,q[0],q[1],q[2],1,1.18,1); kegel(g,.07,.1,c,q[0],q[1]-.4,q[2]); });
    fertig(g); return g; });
  const STARTS=[[-10,-9],[10,-9],[-18,0],[18,0],[-13,12],[13,12],[-6,14],[6,14]];
  const NB=24, ballons=menge(sc,new THREE.SphereGeometry(1,12,9),new THREE.MeshLambertMaterial({color:0xffffff,emissive:0x302420}),NB), faden=menge(sc,GEO.box,basis(0xf4ecd6),NB);
  for(let i=0;i<NB;i++) ballons.setColorAt(i,FARBE.set(BUNT[i%BUNT.length]));
  const NK=240, konfetti=menge(sc,new THREE.PlaneGeometry(1,1),basis(0xffffff,{side:THREE.DoubleSide}),NK), kd=[];
  for(let i=0;i<NK;i++){ kd.push({ x:-18+zufall()*36, z:-9+zufall()*22, v:.8+zufall()*.9, ab:zufall()*3.5, p:zufall()*7 }); konfetti.setColorAt(i,FARBE.set(BUNT[i%BUNT.length])); }

  /* ---------- Tauben und Schmetterlinge ---------- */
  const tauben=[0,1,2,3].map(i=>{ const v=ZR.vogel(sc,0,8,0,0,0xf2f2f4,0xe0e0ea); v.g.scale.setScalar(2.4); return v; });
  [[-9,3.4,2,0xff8ad8,0,2],[9,4,3,0xffc21a,2,2.4],[1.5,5.2,1,0x6aa8e0,4,1.8]].forEach(a=>{ const f=ZR.falter(k,a[0],a[1],a[2],a[3],a[4],a[5]); f.scale.setScalar(2.2); });

  /* ---------- Kamera: Urkunde, Zeitkreis, alle Menschen im Bild ---------- */
  const NEIG=.08, CN=Math.cos(NEIG), SN=Math.sin(NEIG), ZIELY=5.4, ZIELZ=-1;
  /* [x,y,z]; viertes Feld: 1 = nur im breiten Bild; Punkte mit |x| über 8 zählen sonst nur im breiten Bild */
  const WICHTIG=[[UX-2.9,UY+1.95,UZ],[UX+2.9,UY+1.95,UZ],[UX-2.9,UY-1.95,UZ],[FX,0,FZ+.6],[FX,5,FZ],[-2,3,8],[-4.2,3,5.2],[3.4,3,5.6],[6.0,3,5.0],[5.2,3,8.2],[-2,0,8.6],[5.2,0,8.9],[0,0,8.6],[8.9,3,6.8,3],[7.8,0,7.3,3],
    [-7.2,2.6,5.6],[-5.2,1.6,6.6],[-4.4,0,ZM+4.3],[4.4,0,ZM+4.3],[0,0,12.6,2]];
  const abstand=(a,tn)=>WICHTIG.filter(p=>p[3]===3||((a>=1.2||Math.abs(p[0])<=8)&&!(p[3]===1&&a<1.2)&&!(p[3]===2&&a>=1.2))).reduce((m,p)=>{ const Y=p[1]-ZIELY, Z=p[2]-ZIELZ, naeher=Y*SN+Z*CN, h=Math.abs(Y*CN-Z*SN);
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
    const fest=weich((t-.6)/1), an=weich(t/2);

    /* Zeitkreis: Wirbel dreht, pulsiert und wechselt zwischen Blau und Violett, Zahnräder laufen */
    const puls=.5+.5*Math.sin(t*2.2);
    scheibeA.rotation.z=-t*.55; scheibeB.rotation.z=t*.9; scheibeA.material.color.setHSL(.62+.1*Math.sin(t*.7),.55,.8+.12*puls); scheibeB.material.opacity=(.25+.25*puls)*an; scheibeA.material.opacity=.4+.55*an;
    const farbe=FARBE.setHSL((t*.07)%1,.85,.6);
    kreisSchein.material.color.copy(farbe); const sg=(10+puls*2.5)*an; kreisSchein.scale.set(sg,sg,1);
    innenRing.material.color.setHSL(.55+.15*Math.sin(t*1.1),.9,.6); plattRand.material.color.setHSL(.58+.12*Math.sin(t*1.3+1),.9,.6);
    kranz.rotation.z=t*.12; rader.forEach((r,i)=>{ r.m.rotation.z=t*r.v+i; });
    for(let i=0;i<NN;i++) knoten.setColorAt(i,FARBE.setHSL((t*.2+i/NN)%1,.9,.55+.2*Math.max(0,Math.sin(t*3-i*.7))));
    if(knoten.instanceColor) knoten.instanceColor.needsUpdate=true;
    licht1.color.setHSL(.55+.1*Math.sin(t*.8),.9,.6); licht1.intensity=(1.3+.5*puls)*an; licht2.color.setHSL(.76+.1*Math.sin(t*.9+1),.9,.6); licht2.intensity=(1+.4*puls)*an;
    fenster.scale.set(1,1.15+.05*puls,.4); spitze.visible=(t%1)<.6;
    /* Funken steigen auf, schrumpfen und gehen aus */
    fd.forEach((f,i)=>{ const q=t-.4-f.p*.1; if(q<0){ setze(funken,i,0,-50,0,0,0,0); return; }
      const u2=((q*f.v*.18+f.p)%1), y=f.y0+u2*9, g=Math.sin(Math.min(1,u2)*Math.PI)*(.07+.05*Math.sin(t*9+f.p));
      setze(funken,i,f.x+Math.sin(t*1.3+f.p)*f.w,y,f.z+Math.cos(t*1.1+f.p)*.3,g,g,g); });
    funken.instanceMatrix.needsUpdate=true; if(funken.instanceColor) funken.instanceColor.needsUpdate=true;
    /* Lichtstrahlen atmen */
    strahlen.forEach((s,i)=>{ s.material.opacity=.75+.25*Math.sin(t*.8+i*1.7); });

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

    /* Gäste winken und hüpfen */
    leute.forEach((e,i)=>{ const f=e.f, vorn=Math.atan2(c.x-e.x,c.z-e.z);
      f.g.rotation.y=vorn+Math.sin(t*.8+e.p)*.14;
      f.kopf.rotation.y=Math.sin(t*.9+e.p)*.2;
      f.g.position.y=Math.abs(Math.sin(t*(3.4+(i%3)*.5)+e.p))*.12*fest;
      f.rumpf.rotation.z=Math.sin(t*3+e.p)*.05*fest;
      f.armR.rotation.z=fest*(2.35+Math.sin(t*6.4+e.p)*.42);
      f.armL.rotation.z=e.art==='beide'?-fest*(2.35+Math.sin(t*6+e.p)*.4):-.08-.12*fest*(1+Math.sin(t*3+e.p)); });
    birneSchein.scale.setScalar(1.3+.4*Math.sin(t*9)); birne.rotation.z=Math.sin(t*6.4)*.1;

    /* Mammutbaby hüpft und schwenkt den Rüssel */
    mam.rotation.y=Math.atan2(-(c.z-6.6),c.x+5.2)-.35+Math.sin(t*.9)*.15; mam.position.y=Math.abs(Math.sin(t*4.2))*.14*fest;
    rue.rotation.z=Math.sin(t*3.6)*.5*fest+.2;

    /* Roboter: hüpft, winkt, blinkt */
    rb.rotation.y=Math.atan2(c.x-5.2,c.z-8.2)+Math.sin(t*1.1)*.2; rb.position.y=Math.abs(Math.sin(t*5))*.16*fest;
    rkopf.rotation.y=Math.sin(t*1.7)*.35; rball.visible=(t%.8)<.5;
    rarme[1].rotation.z=fest*(2.5+Math.sin(t*7)*.4); rarme[0].rotation.z=-fest*(2.2+Math.sin(t*6.2+1)*.4);

    /* Tauben kreisen durch die Halle */
    tauben.forEach((v,i)=>{ const w=t*.5+i*Math.PI/2, rx=11+i*1.3, rz=5.5, x=Math.cos(w)*rx, z=2+Math.sin(w)*rz, y=7.5+Math.sin(w*1.7+i)*1.1, dx=-Math.sin(w)*rx, dz=Math.cos(w)*rz;
      v.g.position.set(x,y,z); v.g.rotation.y=Math.atan2(-dz,dx); v.g.rotation.x=-Math.sin(w)*0; const s=Math.sin(t*14+i*2)*.9; v.fluegel[0].rotation.x=s; v.fluegel[1].rotation.x=-s; });

    /* Wimpel flattern, Ballonsträuße schaukeln, Ballons steigen und schweben unter der Decke, Konfetti fällt */
    wimpel.forEach((q,i)=>setze(wimpelM,i,q[0],q[1],q[2],.42,.5,.42,Math.PI+Math.sin(t*3+i*.8)*.3,0,Math.sin(t*2.1+i)*.08));
    wimpelM.instanceMatrix.needsUpdate=true; if(wimpelM.instanceColor) wimpelM.instanceColor.needsUpdate=true;
    straeusse.forEach((g,i)=>{ g.rotation.z=Math.sin(t*1.4+i*1.7)*.1; g.rotation.x=Math.sin(t*1.1+i)*.05; });
    for(let i=0;i<NB;i++){ const los=1.4+(i%8)*.4+Math.floor(i/8)*1.2, v=t<los?-1:Math.min(1,(t-los)/6.5), st=STARTS[i%8];
      if(v<0){ setze(ballons,i,0,-50,0,0,0,0); setze(faden,i,0,-50,0,0,0,0); continue; }
      const g=Math.min(1,v*9), ziel=10.4+(i%5)*.55, y=1.2+(ziel-1.2)*weich(v)+(v>=1?Math.sin(t*.9+i)*.12:0), x=st[0]+Math.sin(t*.9+i)*.25*Math.min(1,v*3)+(i%3-1)*.7, z=st[1]+(Math.floor(i/8)-1)*1.3;
      setze(ballons,i,x,y,z,.36*g,.43*g,.36*g); setze(faden,i,x,y-.8*g,z,.014*g,.8*g,.014*g,0,0,Math.sin(t*2+i)*.1); }
    ballons.instanceMatrix.needsUpdate=true; faden.instanceMatrix.needsUpdate=true;
    kd.forEach((f,i)=>{ const q=t-.8-f.ab;
      if(q<0){ setze(konfetti,i,0,-50,0,0,0,0); return; }
      const y=13-(q*f.v)%12.97, g=Math.min(1,(y-.03)*3);
      setze(konfetti,i,f.x+Math.sin(t*1.7+f.p)*.2,y,f.z,.13*g,.085*g,.13*g,t*3+f.p,t*2+f.p,f.p); });
    konfetti.instanceMatrix.needsUpdate=true;
    himmelslicht.intensity=.9+.04*fest;
  };
  schritt(0,.016); t0=null;
  return schritt;
};

